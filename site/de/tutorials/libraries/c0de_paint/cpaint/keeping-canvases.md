---
description: Ein Tor mit einer hängenden Laterne, mit SAVE_CANVAS als Leinwanddatei gespeichert, die du lesen und ändern kannst, später mit LOAD_CANVAS gebaut – und eine Gartenbank, von Hand im selben Format geschrieben.
---

# Leinwände aufheben

Eine Leinwand lebt nur so lange, wie ihr Programm läuft. Um einen Entwurf zu behalten, speichere ihn: SAVE_CANVAS schreibt ihn in eine Datei, und LOAD_CANVAS liest ihn wieder – in einem anderen Programm, eine Woche später, auf einem anderen Server. Die Datei ist einfacher Text, also kannst du sie lesen, ändern oder einen Entwurf von Hand schreiben.

**Funktionen:** [SAVE_CANVAS](/de/c0de_paint/cpaint/save_canvas) und [LOAD_CANVAS](/de/c0de_paint/cpaint/load_canvas), das [Dateiformat](/de/c0de_paint/cpaint/the-file-format), mit [DRAW_LINE](/de/c0de_paint/cpaint/draw_line), [DRAW_BLOCK](/de/c0de_paint/cpaint/draw_block) und [RENDER_CANVAS](/de/c0de_paint/cpaint/render_canvas)

::: info Was du brauchst

- die Mods **c0de** und **c0de paint** ab 0.2.0 – c0de paint auch auf deinem eigenen Computer, weil die Dateien dort liegen
- einen **Auslöserblock** mit einem **Knopf** darauf und ein leeres Blatt für das Programm
- eine **Truhe** mit **13 Steinziegeln** und **1 Laterne** für das Tor
- für die Bank: einen Texteditor, **3 Eichentreppen** und **2 Fichtenfalltüren**
- einen freien Platz von 5 Blöcken in einer Reihe, 5 hoch
- keine Rechte: Alles wird aus der Truhe gebaut

:::

## Das Tor

<<< @/tutorials/programs/libraries/paint/canvas-files-gate.c0de

## Aufbauen und ausführen

1. Stell den Auslöserblock auf `gate` und `design` ein und drück den Knopf. In der Welt passiert nichts – aber im Ordner `schematics` deines Spielordners liegt jetzt die Datei `gate.canvas`.
2. Stell die Truhe 2 Blöcke westlich des Auslöserblocks auf, mit den Steinziegeln und der Laterne.
3. Stell auf `build` um und drück den Knopf. Das Tor erscheint 2 Blöcke östlich des Auslöserblocks: zwei Pfosten und ein Sturz aus Steinziegeln, mit einer Laterne, die unter dem Sturz hängt.

<!-- screenshot: keeping-canvases-gate | the gate of stone bricks, 5 blocks wide and 5 high, with a lantern hanging from the middle of its lintel, the trigger block 2 blocks west of it and the chest next to the trigger block -->

## Die Datei

Öffne `gate.canvas` in einem Texteditor:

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

Die `palette` listet die Blöcke der Leinwand auf, nummeriert ab 0, mit ihren Zuständen – wie bei `/setblock`. Jede Reihe ist eine Linie von Voxeln entlang der x-Achse: `0 3 0:` beginnt beim Voxel 0, 3, 0, und dann steht jeder Eintrag für ein Voxel weiter östlich: `0` sind Steinziegel, `_` ein ungesetztes Voxel, `1` die Laterne. `0*5` sind fünf Steinziegel in einer Reihe. Das [Dateiformat](/de/c0de_paint/cpaint/the-file-format) hat alle Einzelheiten.

## So funktioniert es

- **`draw` zeichnet nur**, wie in [Eine erste Leinwand](/de/tutorials/libraries/c0de_paint/cpaint/first-canvas): drei [DRAW_LINE](/de/c0de_paint/cpaint/draw_line) für die Pfosten und den Sturz und ein [DRAW_BLOCK](/de/c0de_paint/cpaint/draw_block) für die Laterne, deren BLOCK den Zustand `hanging` `true` hat.
- **[SAVE_CANVAS](/de/c0de_paint/cpaint/save_canvas)** schreibt die Leinwand in den Ordner `schematics`, neben die Schematics. Der Name `"gate"` bekommt die Endung: Die Datei heißt `gate.canvas`. Namen sind einfache Dateinamen: keine Ordner, kein `/`, `\` oder `:`.
- **Auf deinem Computer.** Auf einem Server schreibt der Client des Spielers, der den Prozess ausführt, die Datei, und von dort wird sie auch wieder gelesen – wie die Schematics des [Schreibtischs des Baumeisters](/de/tutorials/libraries/c0de_paint/schematics/builders-desk). Jeder Spieler entscheidet, ob sein Client Dateien schreibt: `allowSchematicWrites` in `config/c0de_paint-client.properties`.
- **Nur mit `overwrite`.** Eine vorhandene Datei wird nur mit `overwrite TRUE` ersetzt. Ohne löst SAVE_CANVAS SCHEMATIC_EXISTS aus, damit ein zweites `design` einen Entwurf nicht aus Versehen zerstört.
- **[LOAD_CANVAS](/de/c0de_paint/cpaint/load_canvas)** liest die Datei in eine Leinwand mit denselben Voxeln, Blöcken, Zuständen und Daten. Die Koordinaten bleiben, wie sie waren, also wird das Tor genau so gebaut, wie es gezeichnet wurde.

## Eine Bank von Hand

Eine Leinwanddatei braucht kein Programm. Schreib das in eine Datei `bench.canvas` in deinem Ordner `schematics`:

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

Leg die Treppen und die Falltüren in die Truhe, eine STRING-Variablenkarte `name` mit `bench` in den Auslöserblock und drück `build`. Eine ID ohne Namensraum gehört zu Minecraft, wie überall in c0de paint.

## Probier es selbst

1. Drück `design` ein zweites Mal. Was passiert – und wie speicherst du ein geändertes Tor?

::: details Lösung
Das Programm stürzt mit SCHEMATIC_EXISTS ab: `gate.canvas` ist schon da, und die Datei bleibt, wie sie war. Leg eine BOOLEAN-Variablenkarte `overwrite` mit TRUE in den Auslöserblock, und `design` ersetzt sie.
:::

2. Mach die Bank länger, mit fünf Treppen, ohne das Programm anzufassen.

::: details Lösung
Ändere die Reihe zu `"0 0 0: 0 1*5 2"` und speichere die Datei. Bau die alte Bank ab, leg 5 Treppen und die 2 Falltüren in die Truhe und drück `build` noch einmal: Die Bank ist jetzt 7 Blöcke lang.
:::

3. Schreib `"0 0 0: 0 1*3 3"` in die Bank. Was sagt LOAD_CANVAS?

::: details Lösung
Es löst SCHEMATIC_INVALID aus: Die Palette hat keinen Block 3. Die Meldung nennt die Reihe und den Eintrag, so findest du den Fehler.
:::

## Mehr dazu

- Die Funktionen dieses Rezepts: [SAVE_CANVAS](/de/c0de_paint/cpaint/save_canvas), [LOAD_CANVAS](/de/c0de_paint/cpaint/load_canvas), [DRAW_LINE](/de/c0de_paint/cpaint/draw_line), [DRAW_BLOCK](/de/c0de_paint/cpaint/draw_block) und [RENDER_CANVAS](/de/c0de_paint/cpaint/render_canvas)
- [Das Dateiformat](/de/c0de_paint/cpaint/the-file-format) der Leinwanddateien und die [Fehler](/de/c0de_paint/cpaint/errors) von c0de paint
- [Eigene Schematics](/de/tutorials/libraries/c0de_paint/schematics/exporting): Leinwände für Litematica, Create und Axiom
