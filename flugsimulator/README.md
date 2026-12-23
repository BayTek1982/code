# Flugsimulator

Ein Cockpit-Flugsimulator für den Browser: Du sitzt als Pilot in einem zweistrahligen Jet,
startest in **Seeblick**, fliegst durch das Tal und landest in **Adlerhorst**.

Läuft komplett im Browser (Desktop mit Tastatur/Maus, Handy und Tablet per Touch) –
ohne Installation, ohne Server. Alle Geräusche werden live erzeugt, es gibt keine Sounddateien.

## Starten

`index.html` im Browser öffnen. Alternativ einen kleinen Webserver im Ordner starten:

```
python3 -m http.server 8000
```

und dann `http://localhost:8000` aufrufen.

## Schwierigkeitsstufen

| Stufe | Was passiert |
|---|---|
| **Leicht** | Normaler Flug bei bestem Wetter. Grüne Tore und Tipps zeigen den Weg, der Flugschutz verhindert Überziehen und zu steile Kurven. |
| **Mittel** | Wolken und Wind. Unterwegs tritt eine zufällige Störung auf (manchmal eine zweite). Checkliste abarbeiten und sicher landen. |
| **Schwer** | Gewitter mit Regen, Böen und Seitenwind. Kurz nach dem Start fällt ein Triebwerk aus oder brennt, danach folgen zwei bis drei weitere Ausfälle. Keine Tore, kaum Flugschutz. |

Mögliche Störungen: Triebwerksausfall, Triebwerksbrand, Vogelschlag, Hydraulikausfall,
Stromausfall, Fahrtmesser-Ausfall, Treibstoffleck, Fahrwerksstörung, blockierte Landeklappen.

Außerdem wählbar: **Ganzer Flug** (Start bis Landung, ca. 8 Minuten) oder **Nur Landeanflug** (ca. 4 Minuten).

## Grafik

Die Landschaft wird beim Start berechnet (Gelände, Felder, Wälder, Orte, Straßen) – es werden keine Bilddateien geladen.
Im Menü lässt sich die Grafik umstellen: **Automatisch**, **Hoch**, **Mittel**, **Niedrig**.
Auf Handys wählt „Automatisch“ die mittlere Stufe; läuft es nicht flüssig, werden Auflösung und Baumdichte von selbst verringert.

## Realismus

- **Flugverhalten:** Bodeneffekt, Schubumkehr und Störklappen nach der Landung, Heckaufsetzer bei zu viel Nase, Klappenschaden und Bruch bei viel zu hoher Fahrt, Zusammenstoß mit Häusern.
- **Instrumente:** Flugvektor, Fahrttrend, Marken für V1/VR/V2/VREF, schattierte Geländekarte.
- **Ansagen:** „80 knots“, „V one“, „Rotate“, Höhen im Anflug, „Minimum“, „Retard“ (ohne englische Stimme auf Deutsch).
- **Wetter:** Regentropfen auf der Scheibe mit Scheibenwischer, nasse Bahn, Landescheinwerfer, beleuchtete Fenster.
- Alle Namen von Orten und Fluggesellschaften sind erfunden.

## Steuerung

| Taste | Funktion |
|---|---|
| Q / E | im Cockpit nach links / rechts schauen (halten) |
| ↓ / ↑ | Steuerhorn ziehen (steigen) / drücken (sinken) |
| ← / → | nach links / rechts rollen |
| W / S | Schub erhöhen / verringern |
| A / D | Seitenruder (am Boden: lenken) |
| G | Fahrwerk |
| F / R | Landeklappen aus- / einfahren |
| Leertaste | Bremsen, nach der Landung mit Schubumkehr |
| V | Ansicht Cockpit / außen / Vorbeiflug |
| 1 / 2 | Feuerlöscher Triebwerk 1 / 2 |
| I | Triebwerk neu starten |
| X | Fahrwerk-Notausfahren |
| N | Notstrom |
| Enter | Warnton quittieren |
| P · M · H | Pause · Ton · Hilfe |

Touch: Im Fenster mit dem Finger ziehen = Steuerhorn. Schubhebel und alle Knöpfe liegen im Cockpit unten.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Seite, Cockpit-Layout, Menüs |
| `js/gfx.js` | Grafik-Grundlagen: Qualitätsstufen, Atmosphäre (Himmel und Dunst), erzeugte Texturen |
| `js/world.js` | Welt-Kern: Höhenmodell, Flughäfen, Route, Abfragen für die Flugphysik |
| `js/world-terrain.js` | Orts- und Straßenplan, gemalte Landschaftstextur, Geländenetz, Wasser |
| `js/world-sky.js` | Himmelskuppel, Sonnenlicht, Wolken mit Schatten, Wetterlagen |
| `js/world-scenery.js` | Wälder, Orte, Flughäfen, Befeuerung, Schattenwurf |
| `js/physics.js` | Flugphysik, Triebwerke, Fahrwerk, Systeme |
| `js/failures.js` | Störungen, Checklisten, Warnsysteme |
| `js/audio.js` | Geräusche und Alarme (Web Audio) |
| `js/panel.js` | Instrumente (Hauptfluganzeige, Navigation, Triebwerke) |
| `js/model.js` | Flugzeugmodell (Außenansicht, abgestellte Maschinen) und räumliches Cockpit |
| `js/main.js` | Spielablauf, Eingabe, Kamera, Auswertung |
| `start.jpg` | Startbild (im Simulator selbst aufgenommen) |
| `manifest.json`, `sw.js`, `icon-*.png`, `apple-touch-icon.png` | Damit sich der Simulator am Handy wie eine App installieren lässt und offline startet |
| `vendor/three.min.js` | 3D-Bibliothek three.js (MIT-Lizenz, siehe `vendor/three.LICENSE.txt`) |
