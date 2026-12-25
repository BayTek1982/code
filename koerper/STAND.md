# Stand: Kompass Körper (Arbeitstitel)
Zuletzt bearbeitet: 25.12.2026

## Fertig
- 3D-Körper Mann und Frau mit 6 Schichten: Haut, Muskeln, Knochen, Organe, Adern, Nerven. Drehen, zoomen, antippen.
- 399 Beschwerden und Krankheiten mit Ursachen, Selbsthilfe, Vorbeugung, Arzt-Hinweisen, Quellen. Jede außer Haut- und einigen Ganzkörper-Themen zeigt ihre Stelle in 3D.
- Lexikon mit 378 Teilen. Suche. 6 Rundgänge. Quiz mit 10 Fragen.
- Erste animierte Lektion: „Warum Adern verstopfen“ (Muster für weitere).
- Hell, Dunkel, Auto. Getestet in 390, 700, 1100 und 1280 px Breite (Chromium); alle 777 Text-Seiten ohne Fehler.

## Entschieden (mit Grund)
- Erst Webseite, App Store später (Wunsch von Tekin).
- 3D statt KI-Fotos: genauer, drehbar, keine Kosten.
- Kein Vorlese-Knopf, bis es die Stimme vom PC gibt.

## Offen / als Nächstes
1. Weitere animierte Lektionen: Nierensteine, Kalkschulter, Schnupfen, Arthrose.
2. Nach Ja von Tekin: auf kompassapps.de veröffentlichen.
3. Vor dem App Store: ärztliche Prüfung der Texte; Lizenz CC BY-SA des Mann-Modells und App-Store-Bedingungen klären; Datenschutzseite.
4. Shorts und Stimme (nur am PC).

## Bekannte Grenzen
- Texte mit KI aus Suchauszügen, nicht aus ganzen Quellseiten. Warnzeichen und Häufigkeit teils allgemeines Fachwissen. Nicht ärztlich geprüft.
- Frau: Muskeln, Knochen, Adern aus angepasstem männlichem Datensatz; kaum Nerven.
- Nicht auf echten Handys getestet. Ein Schicht-Wechsel lädt bis zu 10 MB (Muskeln).

## Warten auf Tekin
- Gefällt das Muster? Soll es auf kompassapps.de?

## Wo liegt was
- App: `koerper/` · Artefakt: https://claude.ai/artifact/YKNcXxz2UkPaC7ZkBfeGNG (privat)
- Rohdaten `daten/beschwerden-*.json`, `daten/anatomie-*.json` → `python3 werkzeug/daten-bauen.py` → `beschwerden.json`, `lexikon.json`, `teile.json`
- 3D bauen: `werkzeug/modell-bauen.py`, `werkzeug/haut-anpassen.mjs` (brauchen die npm-Pakete der Modelle) · Lizenzen `modelle/`
