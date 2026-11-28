// Tests the programs of the tutorials (task 6.5) with the program runner of c0de at the tag in
// sources.yaml, so a new release of c0de that breaks a tutorial fails before it is published.
//
// Every program is a file tutorials/programs/<name>.c0de; <name>.options.yaml next to it sets the
// function, its parameters and the input, <name>.expected.yaml the parts of the report that
// the run must produce (see docs/runner.md of minecraft-c0de). Without expected values, the
// program must be valid and run to its end. Further runs of the same program are cases:
// <name>.<case>.options.yaml with <name>.<case>.expected.yaml. Programs that include c0de/minecraft run until
// they call a function of that library, which needs the game: they expect INVALID_ARGUMENT
// there (since c0de 0.5.0, the runner validates them completely). Programs that include c0de_net need the
// runner library of c0de net; if its release has none, they are skipped. Programs that talk to
// the API of c0de.at run against a test service (test-service.ts), which needs Go; in CI, so do
// the programs that ask Open-Meteo, whose answers it has recorded (task 12.2.1). Programs that
// include c0de_net/mail run against GreenMail (mail-service.ts, task 13.9), which is reset before
// every run; <name>[.<case>].received.yaml lists what the mailboxes hold after it, by user and
// folder, with the parts of every message that matter. Programs that include c0de_paint run with the
// runner library of c0de paint, whose RENDER_CANVAS writes the blocks it would place to a file;
// <name>[.<case>].render.yaml is what that file must hold after the run. They also get a folder of
// schematics of their own, a fresh copy of tutorials/programs/libraries/paint/schematics for every
// run (c0de paint 0.2.0); <name>[.<case>].folder.yaml lists the files the folder must hold after it.
//
// Usage: node scripts/test-programs.ts [--local <source>=<folder>]... [<part of a file name>...]
// (needs Java 21 or newer; --local c0de=../../minecraft-c0de uses the runner of a working copy)
import { spawn } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readConfig } from './import/sources.ts'
import { javaArgs, needs as needsOf, runner as getRunner } from './runner.ts'
import { parse, parseAllDocuments } from 'yaml'
import { startMailService, usesMail, type MailService, type Received } from './mail-service.ts'
import { startTestService, usesApi, usesOpenMeteo, type TestService } from './test-service.ts'

const site = join(dirname(fileURLToPath(import.meta.url)), '..')
export const programsFolder = join(site, 'tutorials', 'programs')
// The schematics that the programs of c0de paint find in their folder
export const schematicsFolder = join(programsFolder, 'libraries', 'paint', 'schematics')

export interface ProgramRun {
  program: string
  case?: string
  options?: string
  expected?: string
  // what the mailboxes of GreenMail hold after the run (c0de_net/mail)
  received?: string
  // the blocks RENDER_CANVAS places (c0de_paint)
  render?: string
  // the files of the folder of schematics after the run (c0de_paint)
  folder?: string
  // The libraries of other mods the program includes (c0de_net/http needs c0de net).
  needs: string[]
}

// plan lists the programs of a folder with their option and expected files.
export function plan(folder: string): ProgramRun[] {
  const runs: ProgramRun[] = []
  for (const name of readdirSync(folder, { recursive: true, encoding: 'utf-8' }).sort()) {
    if (!name.endsWith('.c0de')) continue
    const program = join(folder, name)
    const base = program.slice(0, -'.c0de'.length)
    const text = readFileSync(program, 'utf-8')
    const needs = needsOf(text)
    runs.push({
      program,
      ...(existsSync(`${base}.options.yaml`) && { options: `${base}.options.yaml` }),
      ...(existsSync(`${base}.expected.yaml`) && { expected: `${base}.expected.yaml` }),
      ...(existsSync(`${base}.received.yaml`) && { received: `${base}.received.yaml` }),
      ...(existsSync(`${base}.render.yaml`) && { render: `${base}.render.yaml` }),
      ...(existsSync(`${base}.folder.yaml`) && { folder: `${base}.folder.yaml` }),
      needs,
    })
    const prefix = `${base.slice(base.lastIndexOf(sep) + 1)}.`
    for (const file of readdirSync(dirname(program)).sort()) {
      const match = file.startsWith(prefix)
        ? /^([a-z0-9-]+)\.expected\.yaml$/.exec(file.slice(prefix.length))
        : null
      if (!match) continue
      const options = `${base}.${match[1]}.options.yaml`
      const received = `${base}.${match[1]}.received.yaml`
      const render = `${base}.${match[1]}.render.yaml`
      const folder = `${base}.${match[1]}.folder.yaml`
      runs.push({
        program,
        case: match[1]!,
        ...(existsSync(options) && { options }),
        expected: join(dirname(program), file),
        ...(existsSync(received) && { received }),
        ...(existsSync(render) && { render }),
        ...(existsSync(folder) && { folder }),
        needs,
      })
    }
  }
  return runs
}

// args returns the arguments of the runner for a program.
export function args(run: ProgramRun): string[] {
  return [
    ...(run.options ? ['--options', run.options] : []),
    ...(run.expected ? ['--expected', run.expected] : []),
    run.program,
  ]
}

// Mailboxes are the messages of some folders of some users: user -> folder -> messages, each
// with the parts that matter.
export type Mailboxes = Record<string, Record<string, Partial<Received>[]>>

// compareMailboxes returns the differences between the expected and the actual mailboxes: every
// folder must have as many messages as expected, and every given part must be equal.
export async function compareMailboxes(
  expected: Mailboxes,
  read: (user: string, folder: string) => Promise<Received[]>,
): Promise<string[]> {
  const problems: string[] = []
  for (const [user, folders] of Object.entries(expected)) {
    for (const [folder, messages] of Object.entries(folders)) {
      const actual = await read(user, folder)
      if (actual.length !== messages.length) {
        problems.push(
          `${user} ${folder}: ${actual.length} messages instead of ${messages.length}: ${JSON.stringify(actual)}`,
        )
        continue
      }
      messages.forEach((message, i) => {
        for (const [key, value] of Object.entries(message)) {
          const got = actual[i]![key as keyof Received]
          if (JSON.stringify(got) !== JSON.stringify(value)) {
            problems.push(
              `${user} ${folder} message ${i + 1}: ${key} is ${JSON.stringify(got)}, not ${JSON.stringify(value)}`,
            )
          }
        }
      })
    }
  }
  return problems
}

// compareRender returns the differences between the expected and the actual blocks of
// RENDER_CANVAS: both files are YAML documents, one per call, and must hold the same values (the
// formatting doesn't matter, so Prettier may format the expected files).
export function compareRender(expected: string, actual: string): string[] {
  const documents = (text: string): unknown[] =>
    parseAllDocuments(text).map((document) => document.toJS() as unknown)
  const want = documents(expected)
  const got = documents(actual)
  if (want.length !== got.length) {
    return [`render: ${got.length} calls of RENDER_CANVAS instead of ${want.length}`]
  }
  const problems: string[] = []
  want.forEach((document, i) => {
    const a = JSON.stringify(document)
    const b = JSON.stringify(got[i])
    if (a === b) return
    let at = 0
    while (at < a.length && a[at] === b[at]) at++
    const from = Math.max(0, at - 40)
    problems.push(
      `render call ${i + 1}: expected …${a.slice(from, at + 40)}…, got …${b.slice(from, at + 40)}…`,
    )
  })
  return problems
}

// java runs java and returns its exit code and output.
function java(args: string[]): Promise<{ status: number | null; stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn('java', args)
    let stdout = ''
    let stderr = ''
    child.stdout.on('data', (data: Buffer) => (stdout += data.toString('utf-8')))
    child.stderr.on('data', (data: Buffer) => (stderr += data.toString('utf-8')))
    child.on('error', reject)
    child.on('close', (status) => resolve({ status, stdout, stderr }))
  })
}

// compareFolder returns the differences between the files the folder of schematics must hold
// after a run and the files it holds.
export function compareFolder(expected: string[], actual: string[]): string[] {
  const want = [...expected].sort()
  const got = [...actual].sort()
  return want.join('\n') === got.join('\n')
    ? []
    : [`folder: expected the files ${want.join(', ')}, found ${got.join(', ')}`]
}

// parseArgs splits the arguments into the programs to run (parts of their paths) and the local
// working copies (--local <source>=<folder>, like the import), whose runners replace the ones of
// the releases, e.g. to test the programs against a version of c0de before its release.
export function parseArgs(args: string[]): { selected: string[]; local: Map<string, string> } {
  const selected: string[] = []
  const local = new Map<string, string>()
  for (let i = 0; i < args.length; i++) {
    if (args[i] !== '--local') {
      selected.push(args[i]!)
      continue
    }
    const match = /^([^=]+)=(.+)$/.exec(args[++i] ?? '')
    if (!match)
      throw new Error('usage: test-programs.ts [--local <source>=<folder>]... [program]...')
    local.set(match[1]!, resolve(match[2]!))
  }
  return { selected, local }
}

async function main(argv: string[]) {
  const { selected, local } = parseArgs(argv)
  const config = readConfig(join(site, 'sources.yaml'))
  const c0de = config.sources.c0de!
  const runner = await getRunner(config, join(site, '.cache', 'runner'), local)

  const runs = plan(programsFolder).filter(
    (run) =>
      selected.length === 0 || selected.some((s) => run.program.replaceAll('\\', '/').includes(s)),
  )
  // GitHub sets CI; Open-Meteo doesn't always answer its runners (task 12.2.1)
  const fakeOpenMeteo = process.env.CI === 'true'
  const api = new Set(
    runs.filter((run) => {
      const program = readFileSync(run.program, 'utf-8')
      return usesApi(program) || (fakeOpenMeteo && usesOpenMeteo(program))
    }),
  )
  const mailRuns = new Set(runs.filter((run) => usesMail(readFileSync(run.program, 'utf-8'))))
  let mail: MailService | undefined
  let service: TestService | undefined
  if (api.size > 0) {
    const releases = Object.fromEntries(
      Object.values(config.sources).map((source) => [source.repository, source.tag]),
    )
    service = await startTestService(join(site, '..'), releases, fakeOpenMeteo)
  }
  let failed = 0
  let skipped = 0
  try {
    if ([...mailRuns].some((run) => run.needs.every((library) => runner.libraries[library]))) {
      mail = await startMailService(join(site, '.cache', 'greenmail'))
    }
    for (const run of runs) {
      const name = relative(site, run.program) + (run.case ? ` (${run.case})` : '')
      const missing = run.needs.filter((library) => !runner.libraries[library])
      if (missing.length > 0) {
        console.log(`skip  ${name}: no runner library of ${missing.join(', ')} in its release`)
        skipped++
        continue
      }
      const render = join(tmpdir(), `c0de-paint-render-${process.pid}.yaml`)
      rmSync(render, { force: true })
      const paint = run.needs.includes('c0de_paint')
      const schematics = paint ? mkdtempSync(join(tmpdir(), 'c0de-paint-schematics-')) : ''
      if (paint && existsSync(schematicsFolder)) {
        cpSync(schematicsFolder, schematics, { recursive: true })
      }
      const jvm = [
        ...(mailRuns.has(run) ? mail!.jvm : api.has(run) ? service!.jvm : []),
        ...(paint ? [`-Dc0depaint.render=${render}`, `-Dc0depaint.schematics=${schematics}`] : []),
      ]
      if (mailRuns.has(run)) await mail!.reset()
      // not spawnSync: the proxy of the test service runs in this process
      let result = await java(javaArgs(runner, run.needs, args(run), jvm))
      // A public service (the weather of Open-Meteo) sometimes doesn't answer in time: such a
      // run (REQUEST_TIMEOUT, 1004) gets two more tries.
      for (let retry = 1; retry <= 2 && result.status !== 0; retry++) {
        if (!/^\s*code: 1004$/m.test(result.stdout)) break
        console.log(`retry ${name}: no answer in time`)
        await new Promise((resolve) => setTimeout(resolve, 5000 * retry))
        result = await java(javaArgs(runner, run.needs, args(run), jvm))
      }
      if (result.status === 0 && run.received) {
        const expected = parse(readFileSync(run.received, 'utf-8')) as Mailboxes
        const problems = await compareMailboxes(expected, (user, folder) =>
          mail!.received(user, folder),
        )
        if (problems.length > 0) {
          result = { ...result, status: 1, stdout: `${result.stdout}${problems.join('\n')}\n` }
        }
      }
      if (result.status === 0 && run.render) {
        const actual = existsSync(render) ? readFileSync(render, 'utf-8') : ''
        const problems = compareRender(readFileSync(run.render, 'utf-8'), actual)
        if (problems.length > 0) {
          result = { ...result, status: 1, stdout: `${result.stdout}${problems.join('\n')}\n` }
        }
      }
      if (result.status === 0 && run.folder) {
        const expected = parse(readFileSync(run.folder, 'utf-8')) as string[]
        const problems = compareFolder(expected, readdirSync(schematics))
        if (problems.length > 0) {
          result = { ...result, status: 1, stdout: `${result.stdout}${problems.join('\n')}\n` }
        }
      }
      rmSync(render, { force: true })
      if (schematics) rmSync(schematics, { recursive: true, force: true })
      if (result.status === 0) {
        console.log(`ok    ${name}`)
      } else {
        failed++
        console.log(`FAIL  ${name}\n${result.stderr}${result.stdout}`)
      }
    }
  } finally {
    await service?.stop()
    await mail?.stop()
  }
  console.log(
    `${runs.length - failed - skipped} of ${runs.length} programs ok, ${failed} failed, ${skipped} skipped (c0de ${local.has('c0de') ? local.get('c0de') : c0de.tag})`,
  )
  if (failed > 0) process.exit(1)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((error: unknown) => {
    console.error(error)
    process.exit(1)
  })
}
