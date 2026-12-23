# STAND – Kompass Geschichte (23.12.2026)

**Was:** Lern-App Geschichte, Klasse 5–10, eine HTML-Datei, Marke „Kompass Schule“.
**Vorschau (privat):** https://claude.ai/artifact/5ouNxkpqgiRPhGFRBnz5T1
**Webseite:** geschichte.kompassapps.de = Repo BayTek1982/geschichte, Branch main

## Fertig (in diesem Ordner)
- 31 Lektionen in 5 Bereichen: Grundlagen 5, Antike 5, Mittelalter 6, Neuzeit 9, 20. Jahrhundert 6
- Jede Lektion beginnt mit einer gezeichneten Szene (`SZENEN`), danach Schaubilder mit Symbolen
- 130 Quizfragen + Bilderfragen aus den Szenen; Quiz über alles oder je Bereich, Bestwert je Bereich
- Alle 30 Punkte aus der Prüfung vom 23.12. umgesetzt
- Geprüft: 320–1280 px, 6 Farbschemata, offline, keine JS-Fehler

## Offen
- Hochgeladen am 23.12.2026 (Commit 3ab89f6, GitHub meldet Erfolg). Weitere Änderungen erst nach Tekins Ja hochladen.
- Shorts und Vorlese-Stimme: nur am PC (Video-Werkstatt)

## Wichtig für die nächste Sitzung
- Vor jeder Änderung das Webseiten-Repo holen (`git fetch`): dort arbeitet manchmal eine andere Sitzung.
- `kompass-farben.js` ist für alle Kompass-Apps gleich; Anpassungen gehören in die CSS von index.html.
- Neue Lektion: vor `/*NEUE-LEKTIONEN*/` bzw. im passenden Bereich einfügen UND eine Szene mit gleicher id in `SZENEN` anlegen. Der `lead`-Text wird automatisch Schritt 1, die Dauer wird aus der Textlänge berechnet.
- Bilderfragen: `pic:{l,s,x}` – s zählt ohne die Szene, x ersetzt verräterische Beschriftungen.
- Bei jedem Hochladen `VERSION` in sw.js erhöhen.
