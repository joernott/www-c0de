---
description: Ein Schreibtisch für Baupläne, der die Schematics von Litematica, Create und Axiom in deinem Ordner auflistet, ausgibt, was eine braucht und welche ihrer Blöcke der Server nicht hat, und sie aus einer Truhe baut, mit diesen Blöcken ersetzt.
---

# Der Schreibtisch des Baumeisters

Spieler teilen ihre Gebäude als Schematics: Dateien von Litematica, Create oder Axiom, die du herunterlädst und in einem Ordner aufbewahrst. Dieses Programm ist ein Schreibtisch dafür: Es listet deine Schematics auf einem Laptop auf, sagt dir, was eine Schematic braucht und welche ihrer Blöcke dein Server nicht hat, und baut sie dann aus einer Truhe – mit den fehlenden Blöcken durch solche ersetzt, die du hast.

**Funktionen:** [SCHEMATIC_LIST](/de/c0de_paint/schematics/schematic_list), [SCHEMATIC_MATERIALS](/de/c0de_paint/schematics/schematic_materials), [SCHEMATIC_MISSING](/de/c0de_paint/schematics/schematic_missing), [SCHEMATIC_LOAD](/de/c0de_paint/schematics/schematic_load) mit `replace` und [CANVAS_ITEMS](/de/c0de_paint/cpaint/canvas_items), mit [RENDER_CANVAS](/de/c0de_paint/cpaint/render_canvas)

::: info Was du brauchst

- die Mods **c0de** und **c0de paint** ab 0.2.0 – c0de paint auch auf deinem eigenen Computer, weil es die Dateien dort liest
- einen **Auslöserblock** mit einem **Knopf** darauf, ein leeres Blatt für das Programm und einen **Laptop**
- zwei Schematics im Ordner `schematics` deines Spielordners: den <a href="/tutorials/schematics/well.litematic" download>Brunnen</a> (eine `.litematic` von Litematica) und die <a href="/tutorials/schematics/mill.nbt" download>Mühle</a> (eine `.nbt` von Create, mit Blöcken von Create)
- eine **Truhe** mit **9 Steinziegeln**, **16 Eichenholzbrettern**, **8 entrindeten Fichtenstämmen** und **2 Eichenstämmen** für die Mühle
- einen freien Platz von 3 × 3 Blöcken, 4 hoch
- keine Rechte: Die Mühle wird aus der Truhe gebaut

:::

## Woher die Schematics kommen

Litematica und Create speichern Schematics im Ordner `schematics` des Spielordners, neben `saves` und `config`; Axiom hält seine Blueprints (`.bp`) in einem eigenen Ordner, kopiere sie also hinüber. Dieser Ordner liegt auf deinem Computer. Auf einem Server kann der Server ihn nicht sehen – deshalb fragen die Funktionen von c0de_paint/schematics den **Client des Spielers, der den Prozess ausführt**: den Spieler, der den Knopf gedrückt hat, oder den Besitzer des Auslöserblocks. Dein Client liest die Datei und schickt sie zum Server, während der Prozess auf seiner CALL-Zeile wartet. Im Einzelspieler ist beides dein Computer.

Eine Schematic wird mit ihrem Dateinamen benannt, etwa `"mill.nbt"`: nur Dateien direkt im Ordner `schematics`, keine Ordner, kein `/`, `\` oder `:`. Nichts außerhalb des Ordners kann gelesen werden. Jeder Spieler entscheidet, ob sein Client überhaupt Dateien liest: `allowSchematics` in `config/c0de_paint-client.properties`.

## Der Schreibtisch

<<< @/tutorials/programs/libraries/paint/schematics-desk.c0de

## Aufbauen und ausführen

1. Lade die beiden Schematics herunter und leg sie in deinen Ordner `schematics`.
2. Stell den Auslöserblock mit dem Knopf 2 Blöcke westlich der Stelle auf, an der die Mühle stehen soll, und die Truhe 2 Blöcke westlich des Auslöserblocks.
3. Binde den Laptop an `desk` / `list`, stell den Auslöserblock auf `desk` und `list` ein und drück den Knopf. Der Laptop listet deine Schematics auf.
4. Stell beide auf `check` um und drück den Knopf noch einmal. Der Laptop zeigt, was die Mühle braucht und was dem Server fehlt:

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

5. Leg die Eichenstämme, Bretter, entrindeten Fichtenstämme und Steinziegel in die Truhe, stell Auslöserblock und Laptop auf `build` um und drück den Knopf. Der Laptop listet auf, woraus die Mühle gebaut wurde, und die Mühle erscheint 2 Blöcke östlich des Auslöserblocks: ein Boden aus Steinziegeln, Wände aus Brettern um einen Stamm als Achse und oben ein Ring aus entrindeter Fichte.

<!-- screenshot: schematics-mill | the little mill of the schematic, 3 × 3 blocks and 4 high: stone bricks at the bottom, oak planks around an oak log, a ring of stripped spruce logs on top with a gap in its middle, the trigger block, the chest and the laptop with the list next to it -->

## So funktioniert es

- **[SCHEMATIC_LIST](/de/c0de_paint/schematics/schematic_list)** gibt die Namen der Schematics im Ordner, sortiert – die Namen, die die anderen Funktionen nehmen. Leinwanddateien von [SAVE_CANVAS](/de/tutorials/libraries/c0de_paint/cpaint/keeping-canvases) stehen auch in der Liste.
- **[SCHEMATIC_MATERIALS](/de/c0de_paint/schematics/schematic_materials)** zählt die Gegenstände, die RENDER_CANVAS nehmen würde, nach ihrer ID. Es arbeitet mit der Datei und braucht keine Leinwand, also zählt es auch Schematics, die für eine zu groß sind.
- **[SCHEMATIC_MISSING](/de/c0de_paint/schematics/schematic_missing)** listet die Blöcke auf, die der Server nicht hat: hier die Blöcke von Create, das nicht installiert ist. Auf einem Server mit Create ist die Liste leer, und das Ergebnis `missing` von `check` auch.
- **Ersetzen.** `replace` ist ein HASH von Block zu Block, der beim Lesen der Datei angewendet wird. Die Gehäuse werden zu entrindeten Fichtenstämmen, die Wellen zu Eichenstämmen. Ein neuer Block behält die Zustände des alten, die er auch hat: Die Welle steht aufrecht (`axis` `y`), also auch der Stamm.
- **Was übrig bleibt, fällt weg.** `build` fragt SCHEMATIC_MISSING noch einmal, jetzt mit `replace`: Was dann noch fehlt – das Zahnrad –, bekommt den Wert `""`, der sein Voxel leer lässt. So funktioniert `build` mit jeder Schematic, auch mit einer voller Blöcke anderer Mods: Alles, was der Server nicht kennt, wird übersprungen.
- **[SCHEMATIC_LOAD](/de/c0de_paint/schematics/schematic_load)** liest die Schematic in eine Leinwand, ihre unterste Ecke beim Voxel 0, 0, 0, mit den Zuständen der Blöcke und den Daten von Truhen und Schildern. Schematics älterer Minecraft-Versionen werden unterwegs aktualisiert. Objekte wie Rüstungsständer werden weggelassen; das Ergebnis `entities` zählt sie.
- **[CANVAS_ITEMS](/de/c0de_paint/cpaint/canvas_items)** listet die Gegenstände auf, die RENDER_CANVAS für die Leinwand nimmt – nach dem Ersetzen, also ist es die Liste für die Truhe. Anders als CANVAS_MATERIALS zählt es Gegenstände, nicht Blöcke: Eine doppelte Stufe braucht zwei Stufen, Wasser einen Wassereimer.
- **Bauen.** RENDER_CANVAS mit `input` nimmt die Blöcke aus der Truhe, wie der Schuppen aus [Eine erste Leinwand](/de/tutorials/libraries/c0de_paint/cpaint/first-canvas), und prüft die Truhe vor dem ersten Block. Große Schematics werden über viele Ticks gebaut, und die Chunks, die sie brauchen, werden unterwegs geladen.

## Probier es selbst

1. Die Mühle hat ein Loch, wo ihr Zahnrad war. Setz stattdessen eine Laterne hinein.

::: details Lösung
Eine Zeile mehr vor dem ersten SCHEMATIC_MISSING: `ASSIGN swap["create:cogwheel"] "lantern" ;`. Jetzt bleibt nichts übrig, und die Truhe braucht auch eine Laterne – der Laptop listet sie auf.
:::

2. Prüf den Brunnen: Was braucht er, und fehlt etwas?

::: details Lösung
Leg eine STRING-Variablenkarte `file` mit `well.litematic` in den Auslöserblock und führ `check` aus. Der Brunnen braucht 17 Bruchstein, 8 Eichenzäune und 9 Eichenholzbretter, und der Laptop sagt „Everything is on this server." – er hat nur Blöcke von Minecraft.
:::

3. Drück `build`, während du weit weg bist, und lass einen Freund drücken, während du offline bist. Was passiert?

::: details Lösung
Weit weg funktioniert es: Die Datei kommt von deinem Client, wo immer du bist, und die Chunks der Mühle werden zum Bauen geladen. Wenn du offline bist, hat kein Computer die Datei: Ein Freund, der den Knopf drückt, führt den Prozess aus, also wird sein Client gefragt – und ohne die Datei in seinem Ordner stürzt das Programm mit SCHEMATIC_NOT_FOUND ab. Ein Zeitgeberblock ohne Spieler löst CLIENT_UNAVAILABLE aus.
:::

## Mehr dazu

- Die Funktionen dieses Rezepts: [SCHEMATIC_LIST](/de/c0de_paint/schematics/schematic_list), [SCHEMATIC_MATERIALS](/de/c0de_paint/schematics/schematic_materials), [SCHEMATIC_MISSING](/de/c0de_paint/schematics/schematic_missing), [SCHEMATIC_LOAD](/de/c0de_paint/schematics/schematic_load), [CANVAS_ITEMS](/de/c0de_paint/cpaint/canvas_items) und [RENDER_CANVAS](/de/c0de_paint/cpaint/render_canvas)
- [Die Bibliothek c0de_paint/schematics](/de/c0de_paint/schematics/) und die [Fehler](/de/c0de_paint/cpaint/errors) von c0de paint
- [Eigene Schematics](/de/tutorials/libraries/c0de_paint/schematics/exporting): Leinwände als Schematics für Litematica, Create und Axiom
- [Leinwände aufheben](/de/tutorials/libraries/c0de_paint/cpaint/keeping-canvases): Leinwände in eigenen Dateien
