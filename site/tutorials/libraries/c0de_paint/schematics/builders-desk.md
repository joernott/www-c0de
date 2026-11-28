---
description: A builder's desk that lists the schematics of Litematica, Create and Axiom in your folder, prints what one needs and which of its blocks the server lacks, and builds it from a chest with those blocks replaced.
---

# The builder's desk

Players share their buildings as schematics: files of Litematica, Create or Axiom that you download and keep in a folder. This program is a desk for them: it lists your schematics on a laptop, tells you what a schematic needs and which of its blocks your server doesn't have, and then builds it from a chest – with the missing blocks replaced by ones you have.

**Functions:** [SCHEMATIC_LIST](/c0de_paint/schematics/schematic_list), [SCHEMATIC_MATERIALS](/c0de_paint/schematics/schematic_materials), [SCHEMATIC_MISSING](/c0de_paint/schematics/schematic_missing), [SCHEMATIC_LOAD](/c0de_paint/schematics/schematic_load) with `replace` and [CANVAS_ITEMS](/c0de_paint/cpaint/canvas_items), with [RENDER_CANVAS](/c0de_paint/cpaint/render_canvas)

::: info What you need

- the mods **c0de** and **c0de paint** 0.2.0 or later – c0de paint also on your own computer, because it reads the files there
- a **trigger block** with a **button** on it, an empty sheet for the program and a **laptop**
- two schematics in the folder `schematics` of your game folder: the <a href="/tutorials/schematics/well.litematic" download>well</a> (a `.litematic` of Litematica) and the <a href="/tutorials/schematics/mill.nbt" download>mill</a> (a `.nbt` of Create, with blocks of Create)
- a **chest** with **9 stone bricks**, **16 oak planks**, **8 stripped spruce logs** and **2 oak logs** for the mill
- a free place of 3 × 3 blocks, 4 high
- no rights: the mill is built from the chest

:::

## Where the schematics come from

Litematica and Create save schematics in the folder `schematics` of the game folder, next to `saves` and `config`; Axiom keeps its blueprints (`.bp`) in a folder of its own, so copy them over. That folder is on your computer. On a server, the server can't see it – so the functions of c0de_paint/schematics ask the **client of the player who runs the process**: the player who pressed the button, or the owner of the trigger block. Your client reads the file and sends it to the server, while the process waits on its CALL line. In single player, both are your computer.

A schematic is named by its file name, like `"mill.nbt"`: only files directly in the folder `schematics`, no folders, no `/`, `\` or `:`. Nothing outside of the folder can be read. Every player decides whether their client reads files at all: `allowSchematics` in `config/c0de_paint-client.properties`.

## The desk

<<< @/tutorials/programs/libraries/paint/schematics-desk.c0de

## Building and running it

1. Download the two schematics and put them into your folder `schematics`.
2. Place the trigger block with the button 2 blocks west of where the mill should stand, and the chest 2 blocks west of the trigger block.
3. Bind the laptop to `desk` / `list`, set the trigger block to `desk` and `list`, and press the button. The laptop lists your schematics.
4. Switch both to `check` and press the button again. The laptop shows what the mill needs and what the server lacks:

```
mill.nbt needs:
8 create:andesite_casing
1 create:cogwheel
2 create:shaft
16 minecraft:oak_planks
9 minecraft:stone_bricks
Not on this server:
8 create:andesite_casing
1 create:cogwheel
2 create:shaft
```

5. Put the oak logs, planks, stripped spruce logs and stone bricks into the chest, switch the trigger block and the laptop to `build` and press the button. The laptop lists what the mill was built from, and the mill appears 2 blocks east of the trigger block: a floor of stone bricks, walls of planks around a log as its axle, and a ring of stripped spruce on top.

<!-- screenshot: schematics-mill | the little mill of the schematic, 3 × 3 blocks and 4 high: stone bricks at the bottom, oak planks around an oak log, a ring of stripped spruce logs on top with a gap in its middle, the trigger block, the chest and the laptop with the list next to it -->

## How it works

- **[SCHEMATIC_LIST](/c0de_paint/schematics/schematic_list)** gives the names of the schematics in the folder, sorted – the names that the other functions take. Canvas files of [SAVE_CANVAS](/tutorials/libraries/c0de_paint/cpaint/keeping-canvases) are listed too.
- **[SCHEMATIC_MATERIALS](/c0de_paint/schematics/schematic_materials)** counts the items that RENDER_CANVAS would take, by item id. It works on the file and doesn't need a canvas, so it also counts schematics that are too large for one.
- **[SCHEMATIC_MISSING](/c0de_paint/schematics/schematic_missing)** lists the blocks that the server doesn't have: here the blocks of Create, which isn't installed. On a server with Create, the list is empty, and so is the result `missing` of `check`.
- **Replacing.** `replace` is a HASH from block to block, applied while the file is read. The casings become stripped spruce logs, the shafts oak logs. A new block keeps the states of the old one that it has too: the shaft stands upright (`axis` `y`), so the log does as well.
- **Whatever is left out.** `build` asks SCHEMATIC_MISSING again, now with `replace`: what is still missing – the cogwheel – gets the value `""`, which leaves its voxel empty. That way, `build` works with any schematic, even one full of blocks of other mods: everything the server doesn't know is skipped.
- **[SCHEMATIC_LOAD](/c0de_paint/schematics/schematic_load)** reads the schematic into a canvas, its lowest corner at the voxel 0, 0, 0, with the states of the blocks and the data of chests and signs. Schematics of older versions of Minecraft are upgraded on the way. Entities like armor stands are left out; the result `entities` counts them.
- **[CANVAS_ITEMS](/c0de_paint/cpaint/canvas_items)** lists the items that RENDER_CANVAS takes for the canvas – after the replacing, so it is the list for the chest. Unlike CANVAS_MATERIALS, it counts items, not blocks: a double slab takes two slabs, water a water bucket.
- **Building.** RENDER_CANVAS with `input` takes the blocks from the chest, like the shed of [A first canvas](/tutorials/libraries/c0de_paint/cpaint/first-canvas), and checks the chest before the first block. Large schematics are built over many ticks, and the chunks they need are loaded on the way.

## Try it yourself

1. The mill has a hole where its cogwheel was. Put a lantern there instead.

::: details Solution
One more line before the first SCHEMATIC_MISSING: `ASSIGN swap["create:cogwheel"] "lantern" ;`. Now nothing is left over, and the chest needs a lantern too – the laptop lists it.
:::

2. Check the well: what does it need, and is anything missing?

::: details Solution
Put a STRING variable item `file` with `well.litematic` into the trigger block and run `check`. The well needs 17 cobblestone, 8 oak fences and 9 oak planks, and the laptop says "Everything is on this server." – it has only blocks of Minecraft.
:::

3. Press `build` while you are far away, and let a friend press it while you are offline. What happens?

::: details Solution
Far away it works: the file comes from your client wherever you are, and the chunks of the mill are loaded for building. If you are offline, nobody's computer has the file: a friend who presses the button runs the process, so their client is asked – and without the file in their folder, the program crashes with SCHEMATIC_NOT_FOUND. A timer block without a player raises CLIENT_UNAVAILABLE.
:::

## Read more

- The functions of this recipe: [SCHEMATIC_LIST](/c0de_paint/schematics/schematic_list), [SCHEMATIC_MATERIALS](/c0de_paint/schematics/schematic_materials), [SCHEMATIC_MISSING](/c0de_paint/schematics/schematic_missing), [SCHEMATIC_LOAD](/c0de_paint/schematics/schematic_load), [CANVAS_ITEMS](/c0de_paint/cpaint/canvas_items) and [RENDER_CANVAS](/c0de_paint/cpaint/render_canvas)
- [The library c0de_paint/schematics](/c0de_paint/schematics/) and the [errors](/c0de_paint/cpaint/errors) of c0de paint
- [Your own schematics](/tutorials/libraries/c0de_paint/schematics/exporting): canvases as schematics for Litematica, Create and Axiom
- [Keeping canvases](/tutorials/libraries/c0de_paint/cpaint/keeping-canvases): canvases in files of your own
