# Stand: Kompass Geografie
Zuletzt bearbeitet: 23.12.2026

## Fertig
- 29 Lektionen in 5 Bereichen (neu: Kontinente und Ozeane, Deutschlands Landschaften, Globalisierung), siehe PLAN.md
- Große Überarbeitung nach Tekins „bitte alles ändern“ (Punkte 1–26 der Prüfliste): Fehler, Zahlen, Beschriftungen, Lesetempo max. 140 Wörter/min, kräftigere helle Farben
- Player: Vollbild, Handy quer, Tastatur (Leertaste, Pfeile, F), Pause im Hintergrund, am Ende „Nächste Lektion“ und „3 Fragen dazu“
- Quiz: 122 feste Fragen + 40 Bildvarianten + Rechenfragen; für alles, je Bereich (10) und je Lektion (3); läuft nach „Zur Lektion“ weiter
- Schriften liegen auf der eigenen Seite (kein Google), alles offline nutzbar, Datenschutz-Link, Fortschritt zurücksetzen
- Test: alle Schritte hell und dunkel, Text-Überlappung, Quiz, Offline, Kontrast, 4 Breiten, Hoch- und Querformat
- Live: https://geographie.kompassapps.de
## Entschieden (mit Grund)
- Adresse geographie.kompassapps.de (Tekins Wahl), Repo heißt „Geographie-“
- Hell/Dunkel nur noch über 🎨 (kompass-farben.js aus der Startseiten-Sitzung); kein eigener Schalter mehr
- `python3 build.py` baut index.html aus src/ (app.html, l-*.js, karte.js = Kartendaten Natural Earth, bilder.js = Bilderfragen)
- deploy.sh stoppt, wenn die Webseite woanders geändert wurde (.webseite-stand)
- Städtezahlen: UN 2025 (Jakarta größte Stadt); Grenzen der Großlandschaften sind vereinfacht
## Offen / als Nächstes
1. Shorts: 3–5 Lektionen vorschlagen (nur am PC mit Video-Werkstatt), danach Reels und optional Vorlese-Stimme
2. Startseite start.kompassapps.de (anderes Repo): lädt noch Google-Schriften, Datenschutz ist dort nicht verlinkt
3. Kein Impressum gefunden – Tekin klärt, ob eins nötig ist
## Warten auf Tekin
- Rückmeldung nach dem Test am Handy
## Verbrauch bisher (Schätzung, keine Messung möglich)
- 04.12.2026 · Planung, Gerüst, Webseite · Opus 5.5, mittel · ca. 19 % 5-h-Fenster
- 05.12.2026 · 25 Lektionen + Tests · Opus 5.5, mittel · ungefähr ein ganzes 5-h-Fenster
- 23.12.2026 · Prüfung + Überarbeitung + 3 Lektionen · Opus 5.6 · ungefähr ein ganzes 5-h-Fenster
## Wo liegt was
- Quelle: `geografie/` im Repo BayTek1982/code, Branch ccr-9c183a2f-j7wyh8
- Webseite: Repo BayTek1982/Geographie- (main); `bash deploy.sh "Text"` baut, erhöht sw-Version und lädt hoch (Pfad zum Klon in deploy.sh anpassen)
- Artefakt: https://claude.ai/artifact/V8QdVgA1Yg3KMZLc77B7p6 (privat)
