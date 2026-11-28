---
description: A gate with a hanging lantern, saved with SAVE_CANVAS as a canvas file that you can read and change, built later with LOAD_CANVAS – and a garden bench written by hand in the same format.
---

# Keeping canvases

A canvas lives only as long as its program runs. To keep a design, save it: SAVE_CANVAS writes it into a file, and LOAD_CANVAS reads it again – in another program, a week later, on another server. The file is plain text, so you can read it, change it, or write a design by hand.

**Functions:** [SAVE_CANVAS](/c0de_paint/cpaint/save_canvas) and [LOAD_CANVAS](/c0de_paint/cpaint/load_canvas), the [file format](/c0de_paint/cpaint/the-file-format), with [DRAW_LINE](/c0de_paint/cpaint/draw_line), [DRAW_BLOCK](/c0de_paint/cpaint/draw_block) and [RENDER_CANVAS](/c0de_paint/cpaint/render_canvas)

::: info What you need

- the mods **c0de** and **c0de paint** 0.2.0 or later – c0de paint also on your own computer, because the files are kept there
- a **trigger block** with a **button** on it and an empty sheet for the program
- a **chest** with **13 stone bricks** and **1 lantern** for the gate
- for the bench: a text editor, **3 oak stairs** and **2 spruce trapdoors**
- a free place of 5 blocks in a row, 5 high
- no rights: everything is built from the chest

:::

## The gate

<<< @/tutorials/programs/libraries/paint/canvas-files-gate.c0de

## Building and running it

1. Set the trigger block to `gate` and `design`, and press the button. Nothing happens in the world – but the folder `schematics` of your game folder now holds the file `gate.canvas`.
2. Place the chest 2 blocks west of the trigger block, with the stone bricks and the lantern.
3. Switch to `build` and press the button. The gate appears 2 blocks east of the trigger block: two posts and a lintel of stone bricks, with a lantern hanging under the lintel.

<!-- screenshot: keeping-canvases-gate | the gate of stone bricks, 5 blocks wide and 5 high, with a lantern hanging from the middle of its lintel, the trigger block 2 blocks west of it and the chest next to the trigger block -->

## The file

Open `gate.canvas` in a text editor:

```yaml
# A canvas of c0de paint, saved by SAVE_CANVAS and read by LOAD_CANVAS of c0de_paint/cpaint.
# palette: the blocks, numbered from 0.
# rows: "x y z: entries", the voxels from x y z on along the x axis. An entry is the number
#   of a block of the palette or _ for a voxel that isn't set; *n repeats it n times.
format: c0de_paint canvas
version: 1
palette:
  - "minecraft:stone_bricks"
  - "minecraft:lantern[hanging=true]"
rows:
  - "0 0 0: 0 _*3 0"
  - "0 1 0: 0 _*3 0"
  - "0 2 0: 0 _*3 0"
  - "0 3 0: 0 _ 1 _ 0"
  - "0 4 0: 0*5"
```

The `palette` lists the blocks of the canvas, numbered from 0, with their states – like in `/setblock`. Every row is a line of voxels along the x axis: `0 3 0:` starts at the voxel 0, 3, 0, and then each entry stands for one voxel further east: `0` is stone bricks, `_` a voxel that isn't set, `1` the lantern. `0*5` is five stone bricks in a row. The [file format](/c0de_paint/cpaint/the-file-format) has all the details.

## How it works

- **`draw` only draws**, like in [A first canvas](/tutorials/libraries/c0de_paint/cpaint/first-canvas): three [DRAW_LINE](/c0de_paint/cpaint/draw_line)s for the posts and the lintel, and a [DRAW_BLOCK](/c0de_paint/cpaint/draw_block) for the lantern, whose BLOCK has the state `hanging` `true`.
- **[SAVE_CANVAS](/c0de_paint/cpaint/save_canvas)** writes the canvas into the folder `schematics`, next to the schematics. The name `"gate"` gets the extension: the file is `gate.canvas`. Names are plain file names: no folders, no `/`, `\` or `:`.
- **On your computer.** On a server, the file is written by the client of the player who runs the process, and read from there again – like the schematics of the [builder's desk](/tutorials/libraries/c0de_paint/schematics/builders-desk). Every player decides whether their client writes files: `allowSchematicWrites` in `config/c0de_paint-client.properties`.
- **Only with `overwrite`.** A file that exists is only replaced with `overwrite TRUE`. Without it, SAVE_CANVAS raises SCHEMATIC_EXISTS, so a second `design` can't destroy a design by accident.
- **[LOAD_CANVAS](/c0de_paint/cpaint/load_canvas)** reads the file into a canvas with the same voxels, blocks, states and data. The coordinates stay as they were, so the gate is built exactly as it was drawn.

## A bench written by hand

A canvas file doesn't need a program. Write this into a file `bench.canvas` in your folder `schematics`:

```yaml
# A garden bench, written by hand: three oak stairs between two spruce trapdoors as armrests.
format: c0de_paint canvas
version: 1
palette:
  - "spruce_trapdoor[facing=west,half=bottom,open=true]"
  - "oak_stairs[facing=north,half=bottom]"
  - "spruce_trapdoor[facing=east,half=bottom,open=true]"
rows:
  - "0 0 0: 0 1*3 2"
```

Put the stairs and the trapdoors into the chest, a STRING variable item `name` with `bench` into the trigger block, and press `build`. An id without a namespace is one of Minecraft, like everywhere in c0de paint.

## Try it yourself

1. Press `design` a second time. What happens – and how do you save a changed gate?

::: details Solution
The program crashes with SCHEMATIC_EXISTS: `gate.canvas` is there already, and the file stays as it was. Put a BOOLEAN variable item `overwrite` with TRUE into the trigger block, and `design` replaces it.
:::

2. Make the bench longer, with five stairs, without touching the program.

::: details Solution
Change the row to `"0 0 0: 0 1*5 2"` and save the file. Break the old bench, put 5 stairs and the 2 trapdoors into the chest and press `build` again: the bench is 7 blocks long now.
:::

3. Write `"0 0 0: 0 1*3 3"` into the bench. What does LOAD_CANVAS say?

::: details Solution
It raises SCHEMATIC_INVALID: the palette has no block 3. The message names the row and the entry, so you can find the mistake.
:::

## Read more

- The functions of this recipe: [SAVE_CANVAS](/c0de_paint/cpaint/save_canvas), [LOAD_CANVAS](/c0de_paint/cpaint/load_canvas), [DRAW_LINE](/c0de_paint/cpaint/draw_line), [DRAW_BLOCK](/c0de_paint/cpaint/draw_block) and [RENDER_CANVAS](/c0de_paint/cpaint/render_canvas)
- [The file format](/c0de_paint/cpaint/the-file-format) of canvas files and the [errors](/c0de_paint/cpaint/errors) of c0de paint
- [Your own schematics](/tutorials/libraries/c0de_paint/schematics/exporting): canvases for Litematica, Create and Axiom
