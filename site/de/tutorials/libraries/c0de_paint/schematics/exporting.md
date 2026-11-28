---
description: Ein Turm, in eine Leinwand gezeichnet und mit EXPORT_SCHEMATIC als Schematic von Litematica, Create oder Axiom gespeichert, die diese Mods setzen und Spieler teilen können.
---

# Eigene Schematics

Schematics zu lesen ist die eine Hälfte: Ein Programm kann sie auch schreiben. Dieses Rezept zeichnet einen runden Turm und speichert ihn als Schematic – für Litematica, für Create oder für Axiom, je nachdem, was du benutzt. Die Datei landet in deinem Ordner `schematics`, wo diese Mods sie zum Setzen finden und wo du sie zum Teilen abholen kannst.

**Funktionen:** [EXPORT_SCHEMATIC](/de/c0de_paint/schematics/export_schematic) und [SCHEMATIC_MATERIALS](/de/c0de_paint/schematics/schematic_materials), mit [DRAW_CYLINDER](/de/c0de_paint/cpaint/draw_cylinder)

::: info Was du brauchst

- die Mods **c0de** und **c0de paint** ab 0.2.0, c0de paint auch auf deinem eigenen Computer, und den [Schreibtisch des Baumeisters](/de/tutorials/libraries/c0de_paint/schematics/builders-desk) als Anfang
- einen **Auslöserblock** mit einem **Knopf** darauf, ein leeres Blatt für das Programm und einen **Laptop**
- zum Setzen des Turms: Litematica, Create oder Axiom – c0de paint kann ihn auch mit dem Schreibtisch bauen
- keine Blöcke und keine Rechte: Das Programm schreibt nur eine Datei

:::

## Der Turm

<<< @/tutorials/programs/libraries/paint/schematics-export.c0de

## Ausführen

1. Binde den Laptop an `export` / `export`, stell den Auslöserblock genauso ein und drück den Knopf.
2. Der Laptop zeigt `tower.litematic needs:` und `58 minecraft:stone_bricks`: Das Programm hat seine eigene Datei zurückgelesen.
3. Schau in deinen Ordner `schematics`: Dort liegt `tower.litematic`. Lade sie in Litematica, um sie zu setzen, oder nimm den Schreibtisch: Leg eine STRING-Variablenkarte `file` mit `tower.litematic` in seinen Auslöserblock und drück `build`.

Für Create leg eine STRING-Variablenkarte `format` mit `nbt` in den Auslöserblock: Der Turm wird zu `tower.nbt`, die der Schematic-Tisch von Create liest. Mit `bp` bekommst du `tower.bp`, einen Blueprint für Axiom: Kopiere ihn in den Blueprint-Ordner von Axiom.

<!-- screenshot: schematics-tower | the round tower of stone bricks, 5 blocks across and 6 high, built from its schematic with the builder's desk, the laptop next to the trigger block showing "tower.litematic needs:" and "58 minecraft:stone_bricks" -->

## So funktioniert es

- **Der Turm** ist ein [DRAW_CYLINDER](/de/c0de_paint/cpaint/draw_cylinder) aus Steinziegeln, `r` 2 und 6 hoch. Der Seitenstil bedeckt die ganze Oberfläche des Zylinders – Wand, Boden und Dach –, und STYLE_EMPTY macht das Innere zu Luft.
- **[EXPORT_SCHEMATIC](/de/c0de_paint/schematics/export_schematic)** schreibt die Leinwand als Schematic. Die Endung des Namens wählt das Format: `.litematic`, `.nbt` oder `.bp`. Die unterste Ecke der Leinwand wird die Ecke der Schematic. Die Blöcke behalten ihre Zustände und Daten, und die Datei bekommt die Datenversion des Servers, so dass neuere Minecraft-Versionen sie aktualisieren.
- **Luft und nichts.** Ungesetzte Voxel bleiben in der Schematic leer: Wo sie gesetzt wird, bleibt die Welt, wie sie ist. Luft wird als Luft geschrieben – das Innere des Turms räumt weg, was dort war.
- **Geschrieben wird beim Client.** Wie beim Lesen passiert das Schreiben auf dem Computer des Spielers, der den Prozess ausführt: Der Server schickt die Datei, der Client speichert sie. Jeder Spieler entscheidet, ob sein Client Dateien schreibt: `allowSchematicWrites` in `config/c0de_paint-client.properties`.
- **Nur mit `overwrite`.** Eine vorhandene Datei wird nur mit `overwrite TRUE` ersetzt; ohne löst EXPORT_SCHEMATIC SCHEMATIC_EXISTS aus, damit ein Programm keine Schematic aus Versehen zerstört. Der Turm wird jedes Mal gleich gezeichnet, also überschreibt das Programm ihn.
- **Zurücklesen.** [SCHEMATIC_MATERIALS](/de/c0de_paint/schematics/schematic_materials) liest die neue Datei: Die 58 Steinziegel zeigen, dass alles darin ist.

## Probier es selbst

1. Gib dem Turm eine Tür: eine Öffnung, 1 Block breit und 2 hoch, in seiner Wand auf Bodenhöhe. Wie viele Steinziegel braucht die Schematic jetzt?

::: details Lösung
Zeichne nach dem Zylinder eine Box mit STYLE_EMPTY, von 2, 1, 0 bis 2, 2, 0: Der Mittelpunkt des Zylinders ist 0, 0, 0, also verläuft seine Wand durch `x` 2. Die beiden Voxel werden zu Luft, und der Laptop sagt 56 Steinziegel.
:::

2. Speichere eine Kopie eines Gebäudes aus der Welt als Schematic.

::: details Lösung
[CANVAS_FROM_WORLD](/de/c0de_paint/cpaint/canvas_from_world) liest das Gebäude in eine Leinwand, wie die Kopiermaschine aus [Gebäude kopieren](/de/tutorials/libraries/c0de_paint/cpaint/copying-buildings); EXPORT_SCHEMATIC schreibt diese Leinwand. Schilder behalten ihren Text, Truhen ihren Inhalt.
:::

3. Was passiert mit einem Namen wie `"towers/tower.litematic"`?

::: details Lösung
EXPORT_SCHEMATIC löst INVALID_ARGUMENT aus: Schematics sind nur Dateien direkt im Ordner `schematics`. Namen mit `/`, `\` oder `:` werden abgelehnt, also kann ein Programm nirgendwo sonst auf deinem Computer schreiben.
:::

## Mehr dazu

- Die Funktionen dieses Rezepts: [EXPORT_SCHEMATIC](/de/c0de_paint/schematics/export_schematic), [SCHEMATIC_MATERIALS](/de/c0de_paint/schematics/schematic_materials) und [DRAW_CYLINDER](/de/c0de_paint/cpaint/draw_cylinder)
- [Der Schreibtisch des Baumeisters](/de/tutorials/libraries/c0de_paint/schematics/builders-desk): Schematics lesen und bauen
- [Leinwände aufheben](/de/tutorials/libraries/c0de_paint/cpaint/keeping-canvases): Leinwände in Dateien von c0de paint, die du lesen und ändern kannst
- Die [Fehler](/de/c0de_paint/cpaint/errors) von c0de paint
