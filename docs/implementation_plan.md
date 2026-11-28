# Implementation plan

This plan implements the [concept](concept.md) of the website c0de.at in sprints. Each sprint has a goal, numbered tasks and a result that can be demonstrated. The rules are the same as in [c0de](https://github.com/joernott/minecraft-c0de/blob/main/docs/implementation_plan.md).

## Principles

  - **The binary is the website.** From sprint 1 on, every result is shown in the static binary and in the container, not only in the development server of VitePress.
  - **The mods' documentation is the single source.** Nothing imported is edited by hand. If a page looks wrong because of its Markdown, the fix goes to the mod repository; if it looks wrong because of the import or the theme, the fix goes here.
  - **Thin server.** Caddy does the work. The own Go code is limited to embedding the site and the configuration, and from sprint 9 on to the small API for the tutorials and the version check.
  - **No external resources.** Fonts, scripts, images and the search index are part of the site from the first page on.
  - **Desktop first, two languages from the start.** Every feature is built for desktop browsers and in English and German.
  - **Every sprint ends with a working website.** CI is green, and the result of the sprint can be shown in the browser.

## Branching and commits

  - `sprint-0` contains the concept and this plan and shares its commit with `main`.
  - Every sprint n gets a branch `sprint-n`, created from the tip of `sprint-(n-1)`. It contains exactly the commits of that sprint.
  - Commit messages start with the task they close: `Task 1.3: Serve the embedded site with Caddy`. A commit that closes several tasks names all of them.
  - A defect found in a later sprint is fixed on the branch of the sprint that found it; the commit message names the sprint whose work it corrects.
  - At the end of a sprint, the branch is merged into `main` once CI is green.
  - Every prompt is logged in [zz_prompts.md](zz_prompts.md).

## Tracking

  - Completed tasks are marked with ✅ in the column "Done" of their sprint table. A sprint is marked as done in the sprint overview when all of its tasks are done.
  - If an additional task turns out to be necessary to complete a task, it is added below that task with the next level number: an additional task for 1.1 becomes 1.1.1, a second one 1.1.2, an additional task for 1.1.1 becomes 1.1.1.1.

## Definition of done

A task is done when
  - it works in the static binary and in the container, not only in the development server,
  - the texts it adds to the theme and to the own pages exist in English and German,
  - tests cover it: Go tests for the server, Vitest for the import and the theme logic, Playwright for what is visible in the browser (run on the development VM),
  - CI is green,
  - the concept is updated if the implementation required a decision that the concept doesn't cover yet.

## Sprint overview

| Sprint | Goal | Result | Done |
|---|---|---|:---:|
| 0 | Concept and plan | Reviewed concept, implementation plan, development environment plan | ✅ |
| 1 | Project skeleton | A placeholder page is served by the static binary and the container on the VM; CI builds everything | ✅ |
| 2 | The ring binder | The theme with rings, pages and two levels of tabs works in desktop browsers, in light and dark mode, in English and German, with placeholder content | ✅ |
| 3 | Documentation import | The documentation of c0de and c0de net is on the site, with navigation, code highlighting and search | ✅ |
| 4 | Home page and site content | Home page, legal pages, metadata for search engines, in English and German | ✅ |
| 5 | Production and release 0.1.0 | c0de.at is online with certificates from Let's Encrypt | ✅ |
| 6 | Tutorials: pages and the path for programmers | The tutorials have their own tab, tested programs, and the path "c0de for programmers" | ✅ |
| 7 | Tutorials: learning to program | The path for beginners, with screenshots |  |
| 8 | Programs in 3D | Example programs can be turned and zoomed as 3D models, built from the block models of c0de | ✅ |
| 9 | Tutorials: libraries in practice | The API for the tutorials and the version check, and the recipes of all libraries | ✅ |
| 10 | c0de 0.5.0 | The site shows the documentation of c0de 0.5.0, and the programs of the tutorials are tested with its runner | ✅ |
| 11 | c0de net 0.3.0 | The site shows the documentation of c0de net 0.3.0, and the recipes compare errors with its constants | ✅ |
| 12 | CurseForge | The mods can be downloaded from CurseForge as well as from Modrinth | ✅ |
| 13 | c0de 0.6.0 and c0de net 0.4.0 | The site shows c0de 0.6.0 (security, the vault, block data, MOVE_ITEMS with filters, COMMAND, regular expressions, handbooks without Patchouli) and c0de net 0.4.0, with recipes for every new function (released as 0.9.0 with c0de 0.6.2 and c0de net 0.4.0, the library c0de_net/mail and its recipes) | ✅ |
| 14 | Fonts without layout shifts | The pages don't jump when the web fonts arrive late |  |
| 15 | c0de 0.7.1 and c0de paint 0.1.0 | The site shows c0de 0.7.1 with the library types and the library c0de_paint/cpaint with its handbook, recipes tested with its runner library, and screenshots  (released as 0.10.0 with c0de 0.7.1, c0de net 0.4.0 and c0de paint 0.1.0, and the download of the programs) | ✅ |
| 16 | c0de 0.7.2 and c0de paint 0.2.0 | The site shows c0de 0.7.2 and c0de paint 0.2.0: the new library c0de_paint/schematics in its own tab, the canvas files of c0de_paint/cpaint, recipes for both tested with the runner library |  |

## Sprint 0: Concept and plan

| Task | Description | Done |
|---|---|:---:|
| 0.1 | Review the concept (`docs/concept.md`, `docs/concept_review.md`). | ✅ |
| 0.2 | Write the implementation plan (this document). | ✅ |
| 0.3 | Answer the open questions of the review (see [Decisions](#decisions)) and update the concept. Add the license. | ✅ |
| 0.4 | Write the development environment plan (`docs/development_environment.md`): Windows workstation, development VM, GitHub Actions, versions of Go, Node.js, Caddy and VitePress. | ✅ |

## Sprint 1: Project skeleton

**Goal:** the static binary serves a placeholder page built with VitePress, Vue.js and Tailwind CSS. The container runs it on the VM, and CI builds and tests every push.

| Task | Description | Done |
|---|---|:---:|
| 1.1 | Repository layout (`site/` for the frontend, `cmd/c0de-www/` and `internal/` for the server, `e2e/` for Playwright, `contrib/` for containers, systemd and the VM, `scripts/`), README with build instructions, `.editorconfig`, `.gitattributes`, `.gitignore`, `.nvmrc` (Node.js 26), `scripts/check-whitespace.sh`. | ✅ |
| 1.2 | VitePress project in `site/` with TypeScript (6.0, because typescript-eslint doesn't support 7.0 yet), Tailwind CSS 4 through PostCSS and an empty custom theme that replaces the default theme; locales `en` (root) and `de` (`/de/`); placeholder home page in both languages; ESLint, Prettier and `vue-tsc`; Vitest. | ✅ |
| 1.3 | Go module `github.com/joernott/www-c0de`: `c0de-www` is Caddy with its standard modules plus the module `caddy.fs.embedded` that serves the embedded site (`go:embed` of `internal/site/dist`, where VitePress builds it) as Caddy file system, and the embedded Caddyfile template. Settings from environment variables: domain, data folder, TLS mode (`acme`, `internal`, `off`), ports, bind address. Go tests start the server on free ports and fetch pages over HTTP and HTTPS. | ✅ |
| 1.4 | `Makefile` for the VM and CI: `site`, `binary` (`CGO_ENABLED=0`, `-trimpath`, version from Git tags in `c0de-www version`), `image`, `run`, `e2e`, `test`, `lint`, `clean`. The build checks that the binary is static. On Windows, the same steps run with npm and Go directly (see the development environment). | ✅ |
| 1.5 | `Containerfile` (stages Node.js → Go → `scratch` with CA certificates, unprivileged user listening on 8080/8443, which are published as 80/443 and 443/udp, volume `/data`) and `make run` for the VM with TLS mode `internal`. The image is built and run with Podman and Docker. | ✅ |
| 1.6 | GitHub Actions workflow `build.yml`: whitespace check, lint, Vitest, Go tests (Linux and Windows), site, binary and image (not pushed). Renovate for npm, Go modules, container images and GitHub Actions. | ✅ |
| 1.7 | Development VM: `contrib/setup_dev_vm.sh` installs Node.js 26 into `/opt/node-v26` (`contrib/vm-env.sh`), Podman and the Playwright browsers, without changing the Go and Node.js of doenerstag (Go 1.27.3 comes through the `toolchain` line of `go.mod`); clone in `~/src/www-c0de` with `receive.denyCurrentBranch = updateInstead`. Run it on the VM. | ✅ |
| 1.7.1 | Use Docker instead of Podman on the VM (decision of 2026-11-10): `make image`, `make run` and the setup script use Docker; the web server keeps Podman. | ✅ |
| 1.8 | Playwright setup with a first end-to-end test against the container on the VM (page loads over HTTPS, HTTP redirects to HTTPS); workflow `e2e.yml` runs it in CI. | ✅ |

## Sprint 2: The ring binder

**Goal:** the custom theme shows the open ring binder with rings, pages and two levels of tabs, in desktop browsers, in light and dark mode and in English and German, with placeholder content for every tab.

| Task | Description | Done |
|---|---|:---:|
| 2.1 | Design tokens in Tailwind: colors of desk, paper, rings, the c0de tab and the library tabs with their lighter chapter shades, for light and dark mode; fonts (self-hosted), spacing. Logo and favicon from the c0de logo. | ✅ |
| 2.2 | Layout component: desk, binder spine with rings and punch holes (SVG, hidden from screen readers), page area. | ✅ |
| 2.3 | Main tabs from a navigation configuration: house tab, c0de tab, one tab per library, each in its color, with text labels. | ✅ |
| 2.4 | Chapter tabs: the chapter tabs of the selected main tab appear below it and push the following main tabs down; the current chapter tab is drawn in front of the page edge; the c0de chapter tabs show the guide chapters, a gap and the handbooks with a book symbol. | ✅ |
| 2.5 | Scrolling the tabs: when they don't fit beside the page, the column scrolls with the mouse wheel and with arrow buttons at both ends; the house tab stays on top; the selected tab is scrolled into view. Playwright tests with many tabs and low windows. | ✅ |
| 2.6 | Page content: typography for headings, paragraphs, lists, tables, images and code blocks; anchors on headings; contents list at the top of a page; previous/next chapter at the bottom. | ✅ |
| 2.7 | Light and dark mode following the operating system, with CSS only; reduced motion. | ✅ |
| 2.8 | Languages: language switch to the same page in the other language, all texts of the theme in English and German, `lang` attribute and `hreflang` links. | ✅ |
| 2.9 | Smaller screens: simple layout without rings, tabs as a menu above the page. | ✅ |
| 2.10 | 404 page in the ring binder style and in the language of the URL, footer with the links to the legal pages. | ✅ |
| 2.11 | Accessibility: landmarks, keyboard navigation (including the tab column), focus styles, contrast in both modes; Playwright tests with axe-core and screenshots at several desktop window sizes, light and dark. | ✅ |

## Sprint 3: Documentation import

**Goal:** the guide and all handbooks of c0de and c0de net are on the site, at the URLs of the concept, generated from the mod repositories at their release tags.

| Task | Description | Done |
|---|---|:---:|
| 3.1 | `sources.yaml` with repository, tag, files and libraries of each source. `scripts/import-docs` fetches each source at its tag (shallow clone into a cache folder) or, for development, reads a local working copy (`--local ../minecraft-c0de`). The output in `site/` is not committed. | ✅ |
| 3.2 | Page mapping and link rewriting: file, `##` or `###` section → chapter page and URL, links between imported files within a language, anchors, links to files that are not imported (→ GitHub at the tag), images copied with the pages. The import fails on a link it cannot resolve. Vitest with fixtures. | ✅ |
| 3.2.1 | Images get their width and height from the PNG header, so a page doesn't shift while they load and the browser scrolls to the right anchor after a click. | ✅ |
| 3.3 | Split the functions handbook: built-in functions and input/output stay one chapter under `/c0de/`; the sections c0de/math, c0de/strings, c0de/time and c0de/minecraft become the folders of the libraries (`/c0de/math/` …) with an overview page from the introduction of the section and one page per function (`/c0de/math/abs`); links to a function (`functions.md#abs`) are rewritten to its page. | ✅ |
| 3.4 | Import the c0de net handbook to `/c0de_net/http/`: overview page, then the chapters Getting started, one per function and type, Errors and Examples. The library folders are derived from the library names in `sources.yaml`, so further mods need no change of the import. | ✅ |
| 3.5 | Navigation from the import: main tabs, chapter tabs and their order, contents lists, previous/next; front matter with title, description and mod version of every page. | ✅ |
| 3.6 | Translations: the import reads the translated documentation of every source (`docs/<language>/…`, or the layout the mods choose); a page without translation is published in English under the translated URL with a note. Tested with a fixture that has a partial German translation. | ✅ |
| 3.7 | Shiki grammar and theme for ` ```c0de ` code blocks in the colors of the blocks (taken from the block textures of c0de), for light and dark mode. | ✅ |
| 3.8 | Full-text search with the local search of VitePress, one index per language, styled for the ring binder. | ✅ |
| 3.9 | Link check of the built site in CI (all internal links and anchors resolve in every language, no external resources are loaded). | ✅ |
| 3.10 | Updating the sources: Renovate opens a pull request with the new tag when c0de or c0de net is released. | ✅ |
| 3.11 | Review of all imported pages in the browser; defects in the Markdown are fixed in the mod repositories, defects of the import or theme here. | ✅ |

## Sprint 4: Home page and site content

**Goal:** the site has a home page and everything a public website needs besides the documentation, in English and German.

| Task | Description | Done |
|---|---|:---:|
| 4.1 | Home page: what c0de is, screenshot, example program, links to Modrinth and GitHub with the current versions of both mods, overview of the chapters. | ✅ |
| 4.2 | Legal notice of Jörn Ott (address, phone, c0de@c0de.at); privacy policy describing the access log (full IP address, time, request with its headers, TLS, answer; kept for three months for operation and security) and the absence of cookies and tracking. | ✅ |
| 4.3 | Search engines: page titles and descriptions, canonical URLs, `hreflang` alternates, `sitemap.xml`, `robots.txt`, Open Graph image. | ✅ |
| 4.4 | Lighthouse check of performance, accessibility, best practices and SEO in CI, with minimum scores. | ✅ |

## Sprint 5: Production and release 0.1.0

**Goal:** c0de.at is online, served by the container with certificates from Let's Encrypt.

| Task | Description | Done |
|---|---|:---:|
| 5.1 | Production Caddyfile: redirects (HTTP → HTTPS, `www.c0de.at` → `c0de.at`), precompressed files (created in the site build), cache headers, security headers (HSTS, Content-Security-Policy without `unsafe-inline`, X-Content-Type-Options, Referrer-Policy, Permissions-Policy). Go tests for every header and redirect. | ✅ |
| 5.2 | Access log in `/data/log` with exactly the fields the privacy policy names (full IP address and port, time, request and its headers without cookies and passwords, TLS, status, size, duration), rotated daily and compressed, files older than three months deleted. If Caddy's log rolling can't rotate by time, the rotation is done by a separate mechanism, documented in the concept. | ✅ |
| 5.3 | ACME test on the VM: Pebble (the test server of Let's Encrypt) in `compose.yaml`; the container gets a certificate from it, keeps it in `/data` across restarts and renews it. | ✅ |
| 5.4 | Hardening of the container: the process runs unprivileged and listens on high ports, which Podman publishes as 80/tcp, 443/tcp and 443/udp; read-only root file system, health check, memory limit. | ✅ |
| 5.5 | Release workflow `release.yml`: on a tag `v*`, the `linux/amd64` binary with checksum becomes a GitHub release, the image is pushed to `ghcr.io/joernott/www-c0de` with the tags of the version and `latest`. | ✅ |
| 5.6 | Systemd unit `contrib/systemd/container-c0de.service`: pulls `ghcr.io/joernott/www-c0de:latest` with Podman, then runs the container with the volume `/data` and publishes the ports on a configurable IP address. The container settings are tested with Docker on the development VM; the operator adapts the web server to Podman. | ✅ |
| 5.7 | Web server: dedicated IPv4 address for c0de.at, unit installed as `container-c0de`, firewall for 80/tcp, 443/tcp and 443/udp on that address, A records for `c0de.at` and `www.c0de.at` (no AAAA). (Done differently, 2026-11-10: the site runs behind the existing nginx reverse proxy of the web server, which has the certificates; see 5.7.1.) | ✅ |
| 5.7.1 | Plain HTTP behind the reverse proxy of the web server, which does the TLS: flags `--httponly` (`C0DE_TLS=off`) and `--trusted-proxies` (`C0DE_TRUSTED_PROXIES`); the access log takes the client address from `X-Forwarded-For` of the trusted proxies, read from the right. | ✅ |
| 5.8 | Release 0.1.0: tag, restart `container-c0de`, check the certificate, the redirects and the headers from outside (SSL Labs, securityheaders.com) and the pages in the browser. (Released 0.1.0 and 0.2.0; checked 2026-11-10: Let\'s Encrypt certificate for both names, TLS 1.2/1.3 only, all headers of the server, Lighthouse 100 everywhere, 45 of 47 end-to-end tests (the other two are the 301 and the Server header of nginx). Open on the proxy: see docs/operations.md, "Checks after going live".) | ✅ |
| 5.9 | Documentation: README, development environment, `docs/operations.md` (deploying by restarting the service, going back to an earlier version, updating the documentation after a mod release, backing up `/data`, moving the site to another host). | ✅ |

## Sprint 6: Tutorials: pages and the path for programmers

**Goal:** the tutorials have their own main tab under `/tutorials/`, every program of a tutorial is tested against the c0de version of `sources.yaml`, and the path "c0de for programmers" is complete in English and German. The lessons are planned in [Tutorials](tutorials.md).

| Task | Description | Done |
|---|---|:---:|
| 6.1 | Write the concept of the tutorials: audience, structure, format of the pages, languages, use of screenshots and example programs, how tutorials are tested against new versions of c0de. | ✅ |
| 6.1.1 | Plan the lessons of the three paths (learning to program, c0de for programmers, libraries in practice) in `docs/tutorials.md`, with the format of a lesson, the coverage of every library function and the open questions T1–T7. | ✅ |
| 6.1.2 | Answers to T1–T7 (2026-11-11, see [Decisions](#decisions)): the documentation sprints of the mods (c0de sprint 14, c0de net sprint 6) are added to their plans; the 3D views become sprint 8 here, the API and the version check sprint 9. | ✅ |
| 6.2 | Plan the remaining tasks of this sprint and the sprints 7 to 9. | ✅ |
| 6.3 | The main tab "Tutorials" in its own color with the overview page `/tutorials/` (the three paths, who they are for, and the world they assume: single player, creative, cheats on); its chapter tabs are the three paths, and for "Libraries in practice" one tab per library. Lessons are pages of their path: the tab of the path stays selected, and the previous and next links turn the lessons. English and German. Vitest for the navigation, Playwright. | ✅ |
| 6.4 | The parts of a lesson: a box "What you need" (with a mark for lessons that need an operator), exercises with folded solutions (`<details>`), "Read more". Programs are files in `site/tutorials/programs/` and are included into the pages, so page and test use the same text. | ✅ |
| 6.5 | Test of the tutorial programs: a script runs every program of `site/tutorials/programs/` with the runner of c0de (c0de task 14.1) at the tag of `sources.yaml` and compares its results with the `.expected.yaml` beside it; programs with c0de/minecraft are validated only. Runs in CI. Until the runner is released, the programs are checked by hand in the game. | ✅ |
| 6.5.1 | `sources.yaml` imports c0de v0.4.0, the first release with the program runner; it also brings the German translation of the c0de documentation, so the German pages of c0de are no longer marked as untranslated (end-to-end tests adjusted). | ✅ |
| 6.6 | Path 2, lessons 2.1–2.4: c0de in ten minutes, types and values, expressions and statements, control flow. English and German. | ✅ |
| 6.7 | Path 2, lessons 2.5–2.8: functions and libraries, collections and structs, errors, programs in the world. English and German. | ✅ |
| 6.8 | Path 2, lessons 2.9–2.11: screens and I/O, data and the network, the cheat sheet. English and German. | ✅ |
| 6.8.1 | `sources.yaml` imports c0de net v0.2.0 with its German handbook and its runner library, so the whole German site is translated and the c0de_net programs of the tutorials are tested too. The end-to-end test of an untranslated page is gone with the last untranslated page; the import's unit tests still cover them. | ✅ |
| 6.9 | Review of the path in the binary and the container (Playwright, Lighthouse, link check), and the gaps found in the mod as tasks in its plan (T7). Release 0.3.0 on 2026-11-11, live on c0de.at (live end-to-end tests: 56 of 58, the 2 known differences of nginx). | ✅ |

## Sprint 7: Tutorials: learning to program

**Goal:** the path "Learning to program" is complete in English and German, with screenshots of the programs and their results.

| Task | Description | Done |
|---|---|:---:|
| 7.1 | Screenshots: conventions (window size, resource pack, WebP, width and height), the list `site/tutorials/screenshots.yaml` of every screenshot with the world and the position it shows, so they can be taken again after visual changes of the mod. | ✅ |
| 7.1.1 | The screenshots, taken in the game as `docs/tutorials.md` ("Screenshots") describes: the lessons mark 37 places (`<!-- screenshot: id | … -->`), `npm run screenshots` lists them in `site/tutorials/screenshots.yaml`, and a file `site/public/tutorials/screenshots/<id>.webp` makes the page show it. Taken by the operator. Done on 2026-11-14 with task 12.3: all 63 screenshots, released with 0.8.0. | ✅ |
| 7.2 | Lessons 1.0–1.6: before you start (with the world the tutorials assume), the first program, colors, variables, calculating, parameters and results, asking the player. English and German, with screenshots. | ✅ |
| 7.3 | Lessons 1.7–1.10: decisions, counting loops, loops with a condition, functions. | ✅ |
| 7.4 | Lessons 1.11–1.14: lists, tables and own types, errors, libraries. | ✅ |
| 7.5 | Lessons 1.15–1.17: the projects "Guess the number" and "The guarded door", where to go next. | ✅ |
| 7.6 | Review with somebody who hasn't programmed before, if possible; Playwright, Lighthouse, link check. Release. (Released with sprint 8 as 0.4.0 on 2026-11-12; the review is 7.6.1.) | ✅ |
| 7.6.1 | The review with somebody who hasn't programmed before, after the screenshots (7.1.1): the path was released without both, together with sprint 8 as 0.4.0, the pages work without the screenshots. |  |

## Sprint 8: Programs in 3D

**Goal:** example programs can be seen as they look on the sheet in the game, as 3D models that the reader turns and zooms. Needs the block models of c0de (c0de tasks 14.7 and 14.8).

| Task | Description | Done |
|---|---|:---:|
| 8.1 | `<model-viewer>` (npm package, hosted on the site): loaded only on pages with a model, allowed by the Content-Security-Policy without `unsafe-eval`, works with the keyboard, respects "reduce motion", light and dark mode. | ✅ |
| 8.2 | The import downloads `c0de-models-<version>.zip` of the tag in `sources.yaml` (or reads it from a local build). | ✅ |
| 8.3 | A build step turns a program in the text notation into a scene: the sheet with its floor, the cursor rail and the line numbers, and every block at its place, as one GLB file per program. The texts of LABEL, LITERAL, OPERATOR and COMMENT blocks are shown as labels when the reader points at a block. Vitest. | ✅ |
| 8.4 | A switch "3D / text" at every program of the tutorials; the screenshot of 7.1 is the fallback without WebGL or JavaScript and the poster while the model loads. Outputs (screens, chat) stay screenshots. | ✅ |
| 8.5 | The same views for the complete programs of the imported guide and handbooks. | ✅ |
| 8.6 | Size and speed: models compressed, loaded lazily; Lighthouse stays at 100. Release. (Release 0.4.0 on 2026-11-12, live on c0de.at: live end-to-end tests 60 of 62, the 2 known differences of nginx; Lighthouse 100 on all 10 pages.) | ✅ |
| 8.6.1 | The tutorial pages lost points in Lighthouse (layout shift 0.17 to 0.2, since sprint 6): the text moved when the web fonts arrived. The Latin fonts are preloaded now (`transformHead`); the layout shift is 0, all pages checked by Lighthouse CI are at 100, also a lesson with programs in 3D. The scenes are compressed (Brotli: 10 KiB on average, 18 KiB at most), `<model-viewer>` loads only when the reader switches to 3D and its model only when it is in view. | ✅ |

## Sprint 9: Tutorials: libraries in practice

**Goal:** the recipes of all libraries are on the site, and the recipes of c0de net talk to real services: a public weather API and a small API of c0de.at itself, which also tells programs the latest version of c0de.

| Task | Description | Done |
|---|---|:---:|
| 9.0 | The 3D views show the texts on the blocks like the game: the names of LABEL blocks, the values of LITERAL blocks (black) and the languages of TAG blocks (white), on the top of the block, readable from the south, at most 80 % of its width. The game's font can't be published; the glyphs come from GNU Unifont (OFL 1.1), which Minecraft uses for the characters its own font doesn't have. Vitest. (Found by the operator in 0.4.0.) | ✅ |
| 9.1 | API for the tutorials, a Caddy module of this repository: `/api/tutorial/echo` answers every method (also HEAD, OPTIONS and TRACE) with the request it got; `/api/tutorial/todo` is a shared to-do list (GET, POST, PUT, PATCH, DELETE) in memory, limited in size and number of requests, emptied every day. Go tests. (`internal/api`: at most 100 entries of 100 characters, 60 requests a minute per client, emptied at 00:00 UTC; nginx answers TRACE itself with 405, see docs/operations.md.) | ✅ |
| 9.2 | Version check: `/api/version` answers the latest released versions of c0de and c0de net as JSON, read from the GitHub releases of minecraft-c0de and minecraft-c0de-net (the list `/releases`, not `/releases/latest`, which skips the pre-releases that all versions are so far) and cached for an hour; when GitHub can't be reached, it answers the last known versions. Go tests. (`{"c0de": "0.4.0", "c0de_net": "0.2.0"}`, the highest version of the releases that aren't drafts; after a failure GitHub is asked again after 5 minutes.) | ✅ |
| 9.3 | The privacy policy describes the API (the requests come from the computers of the players and are logged like every request; the to-do list keeps what players send for at most one day). English and German. (Also: since 0.4.0 the browser keeps the view of the programs that the reader chose, `c0de-program-view`; the policy said it stored nothing.) | ✅ |
| 9.4 | Recipes 3.1–3.6 (c0de/math) and 3.7–3.11 (c0de/strings). English and German.  ✅ |
| 9.5 | Recipes 3.12–3.15 (c0de/time) and 3.16–3.23 (c0de/minecraft).  ✅ |
| 9.6 | Recipes 3.24–3.29 (c0de_net/http), against Open-Meteo and the API of 9.1 and 9.2.  ✅ |
| 9.6.1 | The tests of the recipes run against a test service instead of the site that is online, so they neither depend on it nor change its data (the plan of c0de net 6.1 expects it): `make test-programs` starts the server of this repository with the internal certificate authority of Caddy for c0de.at and a fake GitHub, and the runner sends its HTTPS requests through a proxy that connects c0de.at to it (`site/scripts/test-service.ts`). The API answers JSON without a line break at the end, which programs would print as an empty line. | ✅ |
| 9.7 | Coverage check: the build fails if a function of a library handbook has no recipe in the coverage table of the tutorials; the handbook page of every function links to its recipes ("Used in the tutorials").  (The import reads the links of the recipes to the handbook pages: `addRecipes` in `scripts/import/tutorials.ts`.) | ✅ |
| 9.8 | Review, Playwright, Lighthouse, link check. Release. (Reviewed on 2026-11-12 on the VM: 125 end-to-end tests passed, 8 skipped (3D in Firefox, the API in Firefox), Lighthouse 100 on 11 pages, link check 343 pages without errors, 261 program runs; the gaps found in the mods are c0de tasks 15.8 to 15.10 and c0de net sprint 7. Released as 0.5.0 on 2026-11-12; live checks: 65 end-to-end tests passed, the 2 that fail behind nginx by design failed, Lighthouse assertions passed on 11 pages, the API answers.) | ✅ |

## Sprint 10: c0de 0.5.0

**Goal:** the site shows c0de 0.5.0, the release that fixed what the recipes of sprint 9 found in c0de (c0de sprint 15), and its program runner tests the programs of the tutorials, including those that use c0de/minecraft.

| Task | Description | Done |
|---|---|:---:|
| 10.1 | `sources.yaml` imports c0de at `v0.5.0`: its documentation and the block models of the release. The new handbook pages of 0.5.0, the constant PI and the types POSITION, ENTITY and ITEM_STACK of c0de/minecraft, are linked from the recipes that use them (Drawing a circle and Ramps and angles, Watching and Sorting), so the coverage check of 9.7 passes. | ✅ |
| 10.2 | The runner of 0.5.0 validates programs that use c0de/minecraft completely and runs them until they call a function of the library. Their expected files say so: `valid: true`, and where they stop with INVALID_ARGUMENT (34 programs). Two programs stop earlier: the reward games wait for INPUT, and the home automation recipe can't reach its hub. | ✅ |
| 10.3 | The texts of the tutorials follow 0.5.0: PRINT shows a BOOLEAN as `TRUE` or `FALSE` (Making decisions), and the examples of the version check show 0.5.0 (Staying up to date, Network errors, Types). English and German. | ✅ |
| 10.4 | Review on the VM: Playwright, Lighthouse, link check, program runs. Release. (Reviewed on 2026-11-13 on the VM: 126 end-to-end tests passed, 8 skipped (3D in Firefox, the API in Firefox), Lighthouse assertions passed on 11 pages, the link check of the build found no errors, 111 unit tests, 261 program runs with c0de 0.5.0. Released as 0.6.0 on 2026-11-13; live checks: 65 end-to-end tests passed, the 2 that fail behind nginx by design failed, Lighthouse assertions passed on 11 pages, the API answers.) | ✅ |

## Sprint 11: c0de net 0.3.0

**Goal:** the site shows c0de net 0.3.0, the release that answered the questions of the recipes of sprint 9 (c0de net sprint 7): its errors are constants of c0de_net/http, and its handbook explains the endpoint and builds JSON with TO_JSON.

| Task | Description | Done |
|---|---|:---:|
| 11.1 | `sources.yaml` imports c0de net at `v0.3.0`, its documentation and its runner library. The version check answers 0.3.0 for c0de net; the recipes Staying up to date and When the network fails and their expected files say so. | ✅ |
| 11.2 | The programs of the recipes compare `problem.code` with the constants `c0de_net/http/HTTP_STATUS` to `c0de_net/http/RESPONSE_TOO_LARGE` instead of the numbers 1000 to 1005 (Checking a website, When the network fails); the texts say that the names are constants. English and German. | ✅ |
| 11.3 | Review on the VM: Playwright, Lighthouse, link check, program runs. Release. (Reviewed on 2026-11-13 on the VM: 126 end-to-end tests passed, 8 skipped (3D in Firefox, the API in Firefox), Lighthouse assertions passed on 11 pages, the link check of the build found no errors, 111 unit tests, 261 program runs with the runner library of c0de net 0.3.0. Released as 0.7.0 on 2026-11-13; the first release run failed because GitHub answered the version check of the end-to-end tests with its rate limit (task 12.2), the second passed. Live checks: 65 end-to-end tests passed, the 2 that fail behind nginx by design failed, Lighthouse assertions passed on 11 pages, the API answers c0de net 0.3.0.) | ✅ |

## Sprint 12: CurseForge

**Goal:** c0de and c0de net are on CurseForge since their releases 0.5.0 and 0.3.0 (c0de task 15.11, c0de net task 7.4), and the site links to both download sites.

| Task | Description | Done |
|---|---|:---:|
| 12.1 | The landing page links every mod to its CurseForge project next to its Modrinth project: `sources.yaml` has the CurseForge project of each mod (c0de 1800913, c0de net 1800920; the links use the slugs of the projects on curseforge.com), and the mod list of the home page shows both links, in English and German. The slugs are `c0de` and `c0de-net`; the links go to `https://www.curseforge.com/minecraft/mc-mods/<slug>`. The legal notice and the privacy policy name CurseForge with GitHub and Modrinth among the linked sites. | ✅ |
| 12.2 | The end-to-end tests of the version check don't depend on the rate limit of GitHub. Without a token, GitHub allows 60 requests an hour from an address, and CI runners share addresses: the first release run of 0.7.0 failed because `/api/version` answered 503. The server sends an optional token, `C0DE_GITHUB_TOKEN`, to GitHub; it reads it from the environment, not from the Caddyfile, so it is never part of the configuration. `e2e.yml` and `release.yml` pass their `GITHUB_TOKEN` to the container through the environment of the step. | ✅ |
| 12.2.1 | The tests of the recipes that ask Open-Meteo (Weather, Checking a website) don't depend on Open-Meteo answering the runners of GitHub: on 2026-11-13 it didn't answer them within 10 seconds, also on a rerun, while it answered the VM at once. In CI the test service answers for Open-Meteo with recorded answers, like it does for c0de.at (9.6.1); the review on the VM still asks Open-Meteo itself. (`test-service.ts` starts a fake Open-Meteo when `CI` is `true`, with a certificate of its own for `api.open-meteo.com` and `geocoding-api.open-meteo.com` in the trust store of Java; the proxy connects both hosts to it. It answers the requests of the recipes from `scripts/open-meteo.json`, recorded on 2026-11-14: the city search finds Vienna and nothing else, and the forecast holds only the fields a request asks for, as Open-Meteo answers it. Checked on the VM with `CI=true`: the five runs of the Open-Meteo recipes pass and show the recorded values; CI passed with them on 2026-11-14.) | ✅ |
| 12.3 | The screenshots of 7.1.1, with the release of this sprint. A to-do list `docs/screenshots.md` names every screenshot with its page, its program and the code of the program, and `docs/screenshots.yaml` has the same as data. A world on the 1.21.1 Fabric test server on the VM has all those programs on their sheets: sheet 0 stays empty, and an empty sheet lies between two programs, so no screenshot shows parts of another program. North of every sheet stands the same set of devices: a trigger block with a stone button, a debug trigger block with a laptop, a timer block with a lever that is on (so the timer doesn't run), an I/O block, a disk drive and a gray shulker box with a stack each of variable, constant and literal items and a disk, and behind them a display wall of 4 × 3 display blocks framed by iron blocks. The world is built by a datapack function made from the programs. (`npm run screenshot-world` and `contrib/screenshots/`: `SheetBlocks.java` places the blocks like the disk with the classes of the runner; the datapack builds one sheet after the other, `check` counts the blocks that aren't dark green, and `activate/<file>` chooses which of the programs with the same name, `sign` and `stacks`, is valid. Built on 2026-11-14 on the 1.21.1 Fabric server with c0de 0.5.0 and c0de net 0.3.0 in a new world: 63 screenshots, 42 programs on the sheets 2 to 84, all of them dark green except the bugs of the lesson Errors and the second and third programs of each name. The old world is kept as `world-before-screenshots` in the volume, and the volume and the old mods are backed up in `~/backups` on the VM.) The screenshots themselves are taken by the operator. Taken on 2026-11-14: all 63 are in `site/public/tutorials/screenshots/`, scaled to 1280 pixels and saved as WebP with quality 85 (with `cwebp` on the VM); the generator ticks a screenshot in the to-do list when its file exists. | ✅ |
| 12.4 | The boxes "What you need" match what the pages build: the operator found that game-time lists the blocks of both examples without saying which belong to which, and that automatic-doors lists a trigger block that the door doesn't use. All 57 pages with a box, English and German: every block, device and item a page uses is in its box, nothing else, and where a page has several examples or exercises that need different things, the box says which are for which. Changed on 33 pages; the gaps found in the instructions themselves are 12.4.1. | ✅ |
| 12.4.1 | Gaps in the instructions found in the review of 12.4, English and German. Examples that don't say how to run them (program, function, items): expressions (`divide`), types (conversions), control-flow (going through a hash), checking ("What a server allows"), todo-list (the uninitialized items of steps 4 to 7, exercise 1), weather (exercise 1), game-time (exercise 2), data (exercise 1 binds no screen). Steps that leave open what happens to a block: building (the chest of the wall and the chest of the tower stand at the same place), rewards (the trigger block of the spawner: moved or a new one), dice ("INT or FIX?": which trigger block), clock (the lever is never placed), errors (bug 3 inserts lines without saying how). Smaller: data says four uninitialized items where three are enough; distance step 2 needs a friend to work; calendar no longer offers the laptop, which the text never used; the wrench is in some boxes and not in others. Fixed on 2026-11-14: the examples say which program, function and items to use; the tower is built on free ground with the trigger block, button and chest moved there, because it would stand on the wall; the spawner gets a second trigger block, because exercise 1 needs the first; dice uses the same trigger block; clock places the lever; errors inserts the lines with the hammer and moves the division with the pliers; data needs three uninitialized items and binds a screen in exercise 1; distance has the friend walk away; todo-list says that a result takes the place of a parameter item; every box of the programmer path lists the wrench. | ✅ |
| 12.5 | Review on the VM: Playwright, Lighthouse, link check, program runs. Release. (Reviewed on 2026-11-14 on the VM: 126 end-to-end tests passed, 8 skipped (3D in Firefox, the API in Firefox), Lighthouse assertions passed on 11 pages, the link check of the build found no errors, 111 unit tests, 261 program runs; CI passed. Released as 0.8.0 on 2026-11-14 and deployed; live on c0de.at: 65 end-to-end tests passed, 2 failed as expected behind nginx (security headers, the redirect to HTTPS), Lighthouse assertions passed on 11 pages, /api/version answers c0de 0.5.0 and c0de net 0.3.0.) | ✅ |

## Sprint 13: c0de 0.6.x and c0de net 0.4.0

**Goal:** the site shows c0de 0.6.0 (c0de sprint 16) and 0.6.1 (c0de sprint 17, handbooks of other mods): the library c0de/security and the vault, the SECRET statement, hidden input and items, sensitive values, the data of blocks in GET_BLOCK and PLACE_BLOCK, MOVE_ITEMS with filters, COMMAND, REGEX_MATCH and REGEX_REPLACE, and the handbooks that are red binders of c0de instead of Patchouli books. Every new function has a recipe. c0de net 0.4.0 (c0de net sprint 8) follows with the library c0de_net/mail, which gets its tab and recipes, and a mail server in the test service; the release of the site waits for it. Planned on 2026-11-15, extended on 2026-11-16 with c0de 0.6.1 and the mail library (tasks 13.7 to 13.10; the review became 13.11).

| Task | Description | Done |
|---|---|:---:|
| 13.1 | The site is built against c0de 0.6.0. Until the user has released it (tag `v0.6.0`), the import and the tests of the programs use the working copy of c0de at the commit of the release (`main`, 9f7f151): `--local c0de=…` of the import, and the same option for `npm run test-programs`, which so far only knew the runners of the releases. Then `sources.yaml` imports c0de at `v0.6.0`: its documentation, the block models (the new SECRET block) and its runner.  Done on 2026-11-15: `sources.yaml` imports c0de at `v0.6.0`; 300 of 300 programs pass with its runner, and the import retries renaming its download on Windows, where a virus scanner still reading the unpacked files made it fail. | ✅ |
| 13.2 | The library c0de/security gets its tab (`lib6`), like the other libraries: its functions are pages of their own, `reference/functions.md` leaves it out of the handbook tab, and the description of c0de on the landing page names it. Done on 2026-11-15: the import of the working copy shows the tab with the seven functions. | ✅ |
| 13.3 | Recipes for REGEX_MATCH and REGEX_REPLACE in c0de/strings. English and German; the programs and their expected files are tested with the runner of 0.6.0. Done on 2026-11-15: Checking input (a sign-up desk), 4 runs. Found: the example of REGEX_REPLACE in the reference and the concept of c0de 0.6.0 writes `"\3.\2.\1"`, which the text notation reads as `3.2.1`; it needs `"\\3.\\2.\\1"` (reported to c0de). | ✅ |
| 13.4 | A recipe for COMMAND in c0de/minecraft, and the recipes use the new parameters where they help: the data of blocks in GET_BLOCK and PLACE_BLOCK (copying a sign), MOVE_ITEMS with `filter`. English and German. Done on 2026-11-15: Server commands, Copying signs and chests, a filter exercise in Sorting, which also follows the rights of 0.6.0; 16 runs. | ✅ |
| 13.5 | Recipes for c0de/security (SET_SECRET, DELETE_SECRET, HAS_SECRET, CREATE_VAULT, OPEN_VAULT, HAS_VAULT, IS_VAULT_OPEN): a password door with a SECRET and hidden input, and a vault that keeps a key for good. English and German; the programs run with the vault of the runner (`vault` in the options). Done on 2026-11-15: the chapter c0de/security with A password door and Keeping keys; 25 runs. | ✅ |
| 13.6 | The texts of the site follow 0.6.0: the handbooks are red binders of c0de, not Patchouli books (Next steps, the screenshot of the handbook), the examples of the version check show 0.6.0, and c0de is a beta. English and German.  Done on 2026-11-15; the screenshot of the version check still shows 0.5.0. | ✅ |
| 13.7 | c0de 0.6.1 (c0de sprint 17): `sources.yaml` imports c0de at `v0.6.1` (once its release is published; until then `--local` with the tag, d99d2b8), and all programs pass with its runner. The texts follow it: the handbooks are binders of c0de that other mods ship too (the binder of c0de net has a teal label and its own recipe; Next steps and the handbook page say so), and the documentation fixes of 0.6.1 arrive with the import (c0de task 17.5, among them the example of REGEX_REPLACE with `"\\3.\\2.\\1"` that 13.3 reported). English and German; the screenshot of the version check shows 0.6.1.  Done on 2026-11-16: `sources.yaml` imports c0de at `v0.6.1`, 300 of 300 programs pass with its runner (the version check and its texts show 0.6.1), and Next steps names the binders of other mods, with the one of c0de net (which comes with c0de net 0.4.0, 13.8). The screenshot is taken in 13.11. | ✅ |
| 13.8 | c0de net 0.4.0 (c0de net sprint 8): `sources.yaml` imports c0de net at `v0.4.0` with its runner library (it contains Angus Mail). The handbook of c0de net now has a chapter c0de_net/mail: the import splits it like c0de_net/http, so c0de_net/mail gets its own tab with the types SMTP_SERVER, IMAP_SERVER, MAIL and MAILBOX, the twelve functions and the errors MAIL_DISABLED, AUTHENTICATION_FAILED, MAIL_REJECTED and MAIL_LIMIT (PERMISSION_DENIED is an error of c0de). The pages of c0de net drop Patchouli (the handbook is a binder of c0de), and the description of c0de net on the landing page names mail. The version check and the recipes of c0de_net/http run with 0.4.0. English and German.  Done on 2026-11-16: c0de net v0.4.0 in `sources.yaml`; the tab c0de_net/mail (colour lib7) has the types and the twelve functions, and its overview links to the getting started, the errors and the examples of c0de net, which both libraries share and which stay in the tab c0de_net/http; the description of c0de net names mail; the version check and the network errors show c0de net 0.4.0 (en and de, screenshots.yaml). | ✅ |
| 13.9 | A mail server for the tests of the recipes: the test service (9.6.1) starts a GreenMail server (SMTP and IMAP, the standalone jar, Java is there for the runner) with test users and prepared messages, so the recipes of c0de_net/mail run in CI and on the VM without a real mail provider. To decide: how the programs reach it, since mail connections don't go through the HTTP proxy of the test service: the recipes take the server (and the password) as parameters, as players configure them anyway, and the test passes the address of GreenMail; or the runner resolves the hosts of the recipes to it. TLS: GreenMail offers SMTPS and IMAPS with its own certificate, so the tests use `tls` with `skip_ssl_validation`, or the certificate goes into the trust store like the one of the fake Open-Meteo (12.2.1). The expected files hold the messages GreenMail received.  Done on 2026-11-16: `site/scripts/mail-service.ts` starts GreenMail standalone 2.1.15 (Maven Central, cached in `.cache/greenmail`) on the fixed test ports of 127.0.0.1 (SMTPS 3465, IMAPS 3993, plain IMAP 3143 for filling), with its own certificate for 127.0.0.1 in the trust store of the runner, so the recipes use `tls` without skip_ssl_validation. Decided: the recipes take server and port as parameters (variable items), the password comes from the vault (SECRET mailPassword), and the options files name GreenMail. Before every run of a mail program, GreenMail is reset and the mailboxes are filled over IMAP (APPEND) with prepared folders and messages; `<name>[.<case>].received.yaml` lists what the mailboxes hold after the run, with flags. GreenMail's FROM search only matches whole addresses and finds nothing combined with other criteria, so the recipes search by subject. On Windows, GreenMail is started with the java of java.home, as the launcher of javapath would survive kill(). | ✅ |
| 13.10 | Recipes for c0de_net/mail, a new chapter under Libraries (`site/tutorials/libraries/c0de_net/mail/`), English and German, each with exercises and tested programs; the coverage check requires all twelve functions. Proposed: **Mail from the farm** (SMTP_SEND: to, cc and bcc, reply_to, the Message-ID; the password from a SECRET or the vault of c0de/security, sensitive values; MAIL_LIMIT and the minute limit), **The order desk** (IMAP_SELECT with the variable by reference, IMAP_SEARCH with criteria like `UNSEEN SUBJECT order`, IMAP_FETCH with and without text, IMAP_STORE with `\Seen` and `\Flagged`, written `"\\Seen"` in the text notation, IMAP_MOVE), **Tidying the mailbox** (IMAP_LIST with patterns, IMAP_CREATE, IMAP_RENAME, IMAP_DELETE, IMAP_STATUS, IMAP_STORE with `\Deleted` and IMAP_EXPUNGE), and **When mail fails** (the errors: AUTHENTICATION_FAILED with app passwords, MAIL_REJECTED, PERMISSION_DENIED for port 25, MAIL_DISABLED, REQUEST_FAILED, and what the server settings mean). Every recipe explains that the client of the player connects to the mail server, like for HTTP. Screenshots of the programs in the world (screenshots.yaml).  Done on 2026-11-16: the chapter c0de_net/mail with Mail from the farm, The order desk, Tidying the mailbox and When mail fails (en and de, docs/tutorials.md 3.30–3.33), 6 programs with 14 runs against GreenMail, among them the exercises with bcc and MAIL_REJECTED; the import finds every function of c0de_net/mail in a recipe. Screenshots: 4 marks (farm-mail-laptop, order-desk-laptop, tidy-mailbox-laptop, mail-errors-laptop), to be taken in 13.11. | ✅ |
| 13.11 | Review on the VM: Playwright, Lighthouse, link check, program runs; the 8 missing screenshots and the screenshot of the version check (13.6) are taken in the game. Release, when the user asks for it (after c0de 0.6.1 and c0de net 0.4.0).  Reviewed on 2026-11-18 on the VM (sprint-13 at 406a1e5, c0de 0.6.2, c0de net 0.4.0): 126 end-to-end tests passed, 8 skipped (3D in Firefox, the API in Firefox), the Lighthouse assertions passed on 11 pages, 314 of 314 program runs; locally 121 unit tests and the link check of the build without errors. All 12 missing screenshots were taken on 2026-11-17 and 2026-11-18, the version check again with c0de 0.6.2 and c0de net 0.4.0: 74 screenshots, none missing. Released as 0.9.0 on 2026-11-18 and deployed; live on c0de.at: 122 end-to-end tests passed, 4 failed as expected behind nginx (security headers, the redirect to HTTPS, in Chromium and Firefox), /api/version answers c0de 0.6.2 and c0de net 0.4.0. Lighthouse: the performance of 2 to 3 of the 11 pages was below 90 (82 to 89) in two runs, because the tutorial pages shift by about 0.17 (CLS) when the web fonts arrive after the first paint (`font-display: swap` of @fontsource, the narrower Source Sans 3 wraps the text anew); the same image in the container on the VM has no shift, where the fonts arrive before the first paint. Next sprint. | ✅ |
| 13.11.1 | The sheets of the screenshot world stay where they are. The to-do list of 13.3–13.5 gave the sheets anew in the order of the pages, so 18 programs that were built on 2026-11-14 had wrong sheet numbers (from checking input on), and the 5 new programs had sheets that the world doesn't have. `contrib/screenshots/world.yaml` keeps the sheet of every program and the order of the to-do list, from the world built on 2026-11-14 (42 programs on the sheets 2 to 84); new programs get the next free sheets after the last one (now 86 to 102: checking input, copying signs, server commands, the door with a password, keeping keys and the four mail recipes), new screenshots come at the end of `docs/screenshots.md`, and `function c0de_screenshots:build_new` builds only the sheets that aren't built yet (`--built` records them). Done on 2026-11-17. | ✅ |
| 13.11.2 | The mail recipes can be built in the game. The dialog of a literal takes what is typed as it is, so a text can't hold a line break: Mail from the farm and When mail fails build it with CHR 10 of c0de/strings, and the recipes say what to type in the dialog for `\Flagged` and quotes. A line of Mail from the farm was wider than a sheet (the runner doesn't check that); it is split, and `screenshot-world.ts` refuses such lines. The 9 new sheets (86 to 102) were built on 2026-11-17 with `build_new`, all without invalid blocks. Lessons: a sheet that is placed again unchanged isn't validated again (clear it first), and chunks of the c0de dimension that stay force-loaded can hang the server in the natural spawning (watchdog after 380 s); the force-loads of the debugging are removed. | ✅ |
| 13.11.3 | The timer blocks of the new sheets ran their programs: a sheet that is placed again sets its timer block over itself, unpowered, and the lever, which is already there, doesn't tell it again. The place functions now remove lever and timer first, so the timer block is new and takes the signal of the lever. Sheets 96 to 102 were placed again on 2026-11-17; their timers are paused. | ✅ |
| 13.11.4 | Lines that fit on a sheet: the code area ends at x = 28 (24 blocks), not at the edge of the sheet. The runner of c0de 0.6.2 reports longer lines (c0de task 18.4); the expression of `worthRetrying` in When the network fails reached x = 29 and continues on a continuation line now, and `screenshot-world.ts` refuses blocks past x = 28. Done on 2026-11-17. | ✅ |
| 13.12 | c0de 0.6.2 (c0de sprint 18: the wrench leads to the program of a trigger block or to where the player left the dimension, the password dialog of the vault, the runner reports lines wider than a sheet, line breaks with CHR 10): `sources.yaml` imports c0de at `v0.6.2`; the version texts of the version check, the network errors and the types say 0.6.2. Done on 2026-11-18: 314 of 314 program runs with the runner of 0.6.2, 121 unit tests, the link check of the build without errors. The screenshot of the version check shows older versions; it is taken again with 13.11. | ✅ |

## Sprint 14: Fonts without layout shifts

**Goal:** the pages don't jump when the web fonts arrive after the first paint. Found in the live check of 0.9.0 (task 13.11): the tutorial pages of c0de.at shift by about 0.17 (CLS), so 2 to 3 of the 11 pages of Lighthouse fall below the performance of 90. Planned on 2026-11-18; not started yet.

| Task | Description | Done |
|---|---|:---:|
| 14.1 | The web fonts Source Sans 3 and JetBrains Mono are declared with `font-display: optional` instead of the `swap` of @fontsource: the theme gets its own `@font-face` rules for the files of the packages, which stay preloaded. A font that is there in time is used; one that is late leaves that page view in the fallback font, without a shift, and the next page has it from the cache. Checked with the layout shifts of the tutorial pages in Chromium against a server with a delay (like c0de.at) and Lighthouse; the end-to-end tests check that the pages use Source Sans 3. |  |
| 14.2 | Review on the VM and live: Playwright, Lighthouse (all 11 pages at 90 or better against c0de.at), link check. Release 0.9.1, when the user asks for it. |  |

## Sprint 15: c0de 0.7.1 and c0de paint 0.1.0

**Goal:** the site shows c0de 0.7.1 (c0de sprints 19 and 20: the library types, TYPE and `typename`, constants that stay constants in trigger blocks, red line numbers for arguments of a wrong type) and the new mod c0de paint 0.1.0 with its library c0de_paint/cpaint: its handbook in English and German, recipes whose programs are tested with its runner library, and screenshots. Planned on 2026-11-22 (c0de paint task 8.4); sprint 14 stays planned and can follow or come first. Until the user has released c0de paint (tag `v0.1.0`), the import and the tests use its working copy (`--local c0de_paint=…`).

| Task | Description | Done |
|---|---|:---:|
| 15.1 | c0de 0.7.1: `sources.yaml` imports c0de at `v0.7.1`; all programs pass with its runner; the version texts (version check, network errors, types) say 0.7.1. The new pages and sections of the library types (TYPE, `typename`) arrive with the import; the texts of the tutorials follow where they describe types, constants in trigger blocks or the validation. English and German.   Done on 2026-11-22: `sources.yaml` imports c0de at `v0.7.1` (260 pages, 201 scenes with the models of 0.7.1); 314 of 314 program runs with its runner, and its new check of argument types marks none of them; the version texts say 0.7.1. No tutorial text contradicts 0.7.1: the token of the home automation is a constant item in a trigger block with a lever, which 0.7.1 keeps for every run. | ✅ |
| 15.2 | c0de paint as a source: `sources.yaml` gets `c0de_paint` (repository `joernott/minecraft-c0de-paint`, Modrinth `zuHwh3ir`, CurseForge `c0de-paint`, description in English and German); the landing page, the downloads and the version check (`/api/version`) name it.   Done on 2026-11-22: c0de paint in `sources.yaml` (tag `v0.1.0`, released on 2026-11-22; the CurseForge slug `c0de-paint` is assumed); the home page lists the three mods ("All mods run on …"); `/api/version` answers `c0de_paint` (Go test); the end-to-end tests expect three mods, ten main tabs and eleven chapters of the tutorials. | ✅ |
| 15.3 | The tab c0de_paint/cpaint (a new colour `lib8` in light and dark mode): the import splits `reference/paint.md` into the overview, Getting started, one page per type, style, drawing function, canvas operation and rendering function (the `###` sections of several `##` sections; the import learns `functions` of a section), Errors and Examples, with the pictures of the handbook, in English and German. Vitest with a fixture.   Done on 2026-11-22: the import knows libraries that are a whole file (`library` without `section`: the overview takes the text before the first `##`) and `functions` of another section (`{ functions: true, section: … }`), listed on the overview under the heading of their section; Vitest with the fixture `book`. The tab `c0de_paint/cpaint` (magenta `lib8`) has 37 pages of functions and types besides Getting started, Errors and Examples, in English and German. | ✅ |
| 15.4 | The runner library of c0de paint: `runner.ts` downloads `c0de-paint-runner-<version>.jar` (or takes `runner/build/libs` of a working copy), programs that include `c0de_paint/` get it on the class path, and `test-programs` compares `c0de-paint-render.yaml` (the blocks RENDER_CANVAS placed, layer by layer) with an expected file `<name>[.<case>].render.yaml`.   Done on 2026-11-22: `runner.ts` knows the runner libraries of c0de net and c0de paint from one table; `test-programs` passes `-Dc0depaint.render` and compares the YAML documents of `<name>[.<case>].render.yaml` by value, so Prettier may format them. 343 of 343 program runs with c0de 0.7.1, c0de net 0.4.0 and c0de paint 0.1.0 (the released runner libraries). | ✅ |
| 15.5 | Recipes for c0de_paint/cpaint, a new chapter under Libraries (`site/tutorials/libraries/c0de_paint/cpaint/`), English and German, with exercises and tested programs; the coverage check requires all functions. Proposed: **A first canvas** (CANVAS, STYLE_SOLID, DRAW_BOX, RENDER_CANVAS with the blocks from a chest, CANVAS_COUNT and CANVAS_MATERIALS), **Shapes in any plane** (POINT, DRAW_BLOCK, DRAW_LINE, DRAW_RECTANGLE, DRAW_POLYGON, DRAW_ELLIPSE, DRAW_ARC, DRAW_SPIRAL: a spiral staircase), **Styles** (STYLE_NONE, STYLE_EMPTY, STYLE_RANDOM, STYLE_GRADIENT, STYLE_PATTERN, INVENTORY_BLOCKS, the states of blocks), **Bodies** (DRAW_ELLIPSOID, DRAW_CYLINDER, DRAW_CONE, DRAW_PYRAMID, the Platonic solids: a lighthouse), **Shaping canvases** (CANVAS_MIN, CANVAS_MAX, CANVAS_GET, CANVAS_CLEAR, CANVAS_CROP, CANVAS_MOVE, CANVAS_REPLACE, CANVAS_MERGE, CANVAS_SCALE, CANVAS_ROTATE, CANVAS_MIRROR: a street of houses) and **Copying a building** (CANVAS_FROM_WORLD, which the runner refuses: the recipe explains it with a program that is shown but not run, like the network-only parts of c0de net).   Done on 2026-11-22: six recipes in English and German with 24 programs and 29 runs, 22 of them with the expected blocks of RENDER_CANVAS: A first canvas (a garden shed from a chest, the list of its blocks), Shapes in any plane (a round window, an arched gate, a star, a spiral staircase), Styles (a wall of mixed bricks, a sunset of wool, a chequered floor, a palette from a chest), Bodies (a lighthouse, the Platonic solids, topiary), Shaping canvases (a street of houses from one house) and Copying a building (a copy machine with input, tools and output; CANVAS_FROM_WORLD and INVENTORY_BLOCKS crash in the runner, as expected). 12 screenshot marks (the sunset got its own on 2026-11-23). The 3D views of programs with TYPE needed the model of `c0de:type_library_block`: the runners up to c0de 0.7.1 name it `c0de:type_type_block` (fixed in c0de task 21.2; `scene.ts` maps the name until then). Found in c0de paint while writing (for its next version): random blocks from a chest that is also `input` can raise ITEM_MISSING; CANVAS_REPLACE drops the states of blocks; mirrored doors need an explicit `hinge`; the German sentence on CANVAS_CLEAR is garbled; circles of some radii are not mirror-symmetric; edges of small bodies stick out of their faces. | ✅ |
| 15.6 | Screenshots of the recipes and of the handbook of c0de paint in the game: marks in `screenshots.yaml`, the screenshot world gets c0de paint and the new sheets (`build_new`).   Done on 2026-11-23: the sheets 104 to 126 built on the Fabric test server (the timer block no longer set to the program; the sunset got a screenshot of its own); the user took the 13 screenshots, converted to WebP with `cwebp -q 85 -resize 1280 0` on the VM. The pictures of the handbook of c0de paint belong to its task 8.1.1. | ✅ |
| 15.7 | Review on the VM: Playwright, Lighthouse, link check, program runs; the screenshots are taken in the game. Release, when the user asks for it (after c0de paint 0.1.0).   Reviewed on 2026-11-22 on the VM (sprint-15 at 396d92c): 129 unit tests, lint, 343 of 343 program runs, 126 end-to-end tests passed and 8 skipped (3D and the API in Firefox), the Lighthouse assertions passed; CI green. Open: the 13 missing screenshots (all of c0de paint, 15.6) and the release.  Done on 2026-11-24 (sprint-15 at 2cb3b47): 130 unit tests, lint, 343 of 343 program runs, 128 end-to-end tests passed and 8 skipped, the Lighthouse assertions passed; CI green. Released as 0.10.0. | ✅ |
| 15.8 | Download of the programs: next to the switch Text/3D, a link downloads the program as the YAML file of the c0de disk (`<name>.yaml`, as the disk drive saves it to the folder `c0de` of the client); the import writes `<hash>.yaml` next to the scene (`ProgramFiles.java` with the classes of the runner). Unit test of `programView`, end-to-end test of the download.    Done on 2026-11-24: 224 of 225 programs have a file (the program of the lesson Errors has errors on purpose and no download); the Java stage of the image is a JDK now, because the JRE cannot run a source file. | ✅ |

## Sprint 16: c0de 0.7.2 and c0de paint 0.2.0

**Goal:** the site shows c0de 0.7.2 (long programs on several disks) and c0de paint 0.2.0 (c0de paint sprint 9): the BLOCK element `data`, CANVAS_ITEMS, the canvas files SAVE_CANVAS and LOAD_CANVAS, and the new library c0de_paint/schematics, which reads schematics of Litematica, Create and Axiom, lists the items to build them and the blocks a server lacks, and exports canvases. Requested by the user on 2026-11-28 ("wait until the c0de-paint changes are done and incorporate their documentation as well"; the tag v0.2.0 was pushed the same day). Until the release workflow of c0de paint has attached its runner library, the tests use its working copy (`--local c0de_paint=…`).

| Task | Description | Done |
|---|---|:---:|
| 16.1 | Sources: c0de at `v0.7.2`, c0de paint at `v0.2.0`; its description on the home page in English and German names schematics; the version texts say 0.7.2; all programs pass with the new runners. |  |
| 16.2 | The tab c0de_paint/schematics (a new colour `lib9` in light and dark mode) with the functions of the section Schematics; its overview links to Getting started, Errors and Examples of the tab c0de_paint/cpaint, which they share (like c0de_net/mail). The tab c0de_paint/cpaint gets the section Canvas files. English and German; the end-to-end tests expect the new tab. |  |
| 16.3 | Recipes: **Schematics** (SCHEMATIC_LIST, SCHEMATIC_MATERIALS, SCHEMATIC_MISSING, SCHEMATIC_LOAD with `replace`, EXPORT_SCHEMATIC) and **Keeping canvases** (SAVE_CANVAS, LOAD_CANVAS, the file format), English and German, with exercises; the programs run with the runner library of c0de paint and a folder of test schematics (`-Dc0depaint.schematics`, a fresh copy per run). The recipes of cpaint follow the changes of 0.2.0 where they touch them (BLOCK `data`, CANVAS_ITEMS, the default `canvasMax` 255). The coverage check requires all functions. |  |
| 16.4 | Review on the VM: unit tests, lint, program runs, Playwright, Lighthouse, link check; CI green. Release when the user asks for it. |  |

## Risks

| Risk | Mitigation |
|---|---|
| The Caddy API for file system modules changes between versions. | The module is small and covered by Go tests; Renovate updates of Caddy run the whole test suite. |
| VitePress inserts inline scripts, which a strict Content-Security-Policy blocks. | The custom theme doesn't use the appearance switch of VitePress (dark mode is CSS only); remaining inline scripts are allowed with hashes generated at build time (task 5.1). |
| The Markdown of the mods uses constructs that look right on GitHub and in Patchouli, but not on the site. | Task 3.11 reviews every page; the import fails on unresolved links (3.2) and the link check runs in CI (3.9). |
| The dynamic tab column becomes hard to use with many libraries and chapters (c0de/minecraft alone has 22 function tabs). | Only the chapters of the selected main tab are shown (2.4), the column scrolls (2.5), Playwright tests with many tabs and low windows (2.5, 2.11). |
| The German site shows English documentation where a mod isn't translated. | Every untranslated page says so (3.6). Since c0de 0.4.0 and c0de net 0.2.0, their documentation is translated into German. |
| A lost `/data` volume or repeated tests against the production endpoint hit the rate limits of Let's Encrypt. | ACME is tested against Pebble (5.3); the volume is documented and backed up (5.9). |
| An unprivileged process can't bind to ports 80 and 443 in a `scratch` image. | The process listens on high ports, which Podman (running as root on the server) publishes as 80 and 443 (5.4). |
| `latest` is pulled on every restart, so a broken release goes live on the next restart of the service. | Releases only after CI and the end-to-end tests on the VM are green; the previous version stays on ghcr.io and can be started by its tag (5.9). |
| Three months of access logs with full IP addresses fill the volume. | The logs are compressed when rotated and deleted after three months (5.2). |
| The website shows documentation that doesn't match the version players have installed. | The import uses release tags only (3.1); the version of every mod is shown on its pages. |
| A new release of c0de breaks programs of the tutorials. | Every tutorial program runs with the runner of the release in `sources.yaml` (6.5), so the Renovate pull request of the new tag fails. |
| `<model-viewer>` needs more than the Content-Security-Policy allows (e.g. `blob:` URLs for textures). | Task 8.1 tests it with the policy of the server first; only the needed sources are added, for the pages with models. |
| The public API of the tutorials is abused or fills the memory. | Limits on size and requests, no data kept longer than a day, nothing but the to-do list stored (9.1). |

## Decisions

Answers to the open questions of the [concept review](concept_review.md) (task 0.3).

| Question | Decision |
|---|---|
| Q1 Library URLs | The folder of a library is its full name: `/c0de/minecraft/`, `/c0de_net/http/` (2026-11-10). Libraries of further mods are added the same way. |
| Q2 Tabs | Main tabs for home, the language and every library are always visible. The chapter tabs of the selected main tab appear below it. There is no limit to the number of tabs; the tab column scrolls (2026-11-10). |
| Q2.1 Chapters of a library | One chapter tab per function, plus the other sections of the source (e.g. Getting started, Errors, Examples); the main tab shows the library's overview page (2026-11-10). |
| Q3 Frontend | VitePress with Vue.js and Tailwind CSS (2026-11-10). |
| Q4 Documentation version | The latest release of each mod (2026-11-10). Renovate proposes the new tag. |
| Q5 Hosting | The operator's own Linux web server, amd64 only. The systemd service `container-c0de` runs the container with Podman and pulls the latest image before starting it; restarting it deploys a new version. The site must be able to move to another Linux container or VM (2026-11-10). |
| Q5.1 Ports | c0de.at gets a dedicated IP address on the server, on which ports 80 and 443 are free (2026-11-10). |
| Q5.1a Podman | Podman runs as root on the server, not rootless (2026-11-10). |
| Reverse proxy | c0de.at runs behind the existing reverse proxy of the web server, which does the TLS; the server serves plain HTTP (`--httponly`) and stores its data in /data/c0de/data (2026-11-10). |
| Containers on the VM | Docker, not Podman; the operator handles Podman on the web server (2026-11-10). |
| Q5.2 DNS | The operator runs the DNS server; IPv4 only for now (2026-11-10). |
| Q6 License | BSD 3-Clause, like the mods ([LICENSE](../LICENSE)) (2026-11-10). |
| Q7 Legal notice and logs | Operator Jörn Ott, legal notice data from www.ott-consult.de. Access logs are kept (2026-11-10). |
| Q7.1 Log retention | Rotated daily, kept for three months, with the full IP addresses (2026-11-10). |
| Legal notice | Jörn Ott personally, Hauptstr. 2, 53604 Bad Honnef, phone +49 2224 9408-73, e-mail c0de@c0de.at; no tax or VAT numbers (2026-11-10). |
| Q8 Color scheme | Light and dark mode (2026-11-10). |
| Q9 Small screens | Desktop browsers first (2026-11-10). |
| Q10 Languages | English and German at the start; more languages when translated documentation is provided in the mod repositories (2026-11-10). |
| Q10.1 Translations | The German translations of the documentation are planned in the mod repositories themselves; the site imports them (2026-11-10). |
| Q11 Colors | As proposed: the c0de tab in the green of the greenbar paper, distinct colors for the libraries with enough contrast in both modes (2026-11-10). |
| Q12 Home page | As proposed: what c0de is, a screenshot, an example program, links to Modrinth and GitHub with the current versions, an overview of the chapters (2026-11-10). |
| T1 Navigation of the tutorials | The main tab "Tutorials" leads to an overview; its chapter tabs are the three paths (and one per library in "Libraries in practice"); lessons are turned with the previous and next links (2026-11-11). |
| T2 Names of the paths | "Learning to program" / "Programmieren lernen", "c0de for programmers" / "c0de für Programmierer", "Libraries in practice" / "Bibliotheken in der Praxis" (2026-11-11). |
| T3 Testing the tutorials | The programs are files tested with a runner that c0de and c0de net attach to their releases; both mods get a sprint "Documentation" for it, which also translates their documentation into German (2026-11-11). |
| T4 Screenshots and 3D | c0de exports every block as a 3D model; the site shows example programs as 3D models with `<model-viewer>`. Screenshots stay as the fallback and for outputs (2026-11-11). |
| T5 Services for c0de net | A public weather API without a key and a small API of c0de.at for the REST recipes; c0de.at also answers the latest version of c0de from its GitHub releases (2026-11-11). |
| T6 World of the tutorials | Single player, creative, cheats on; stated on the overview of the tutorials and in "Before you start", and lessons that need an operator are marked (2026-11-11). |
| T7 Gaps in the mod | Every recipe is checked against the handbook; a missing function becomes a task in the mod's plan (2026-11-11). |
