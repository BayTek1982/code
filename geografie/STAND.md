# Stand: Kompass Geografie
Zuletzt bearbeitet: 05.12.2026

## Fertig
- Alle 26 Lektionen in 5 Bereichen (je 5–6 Schritte, Merksatz, 4 Infoboxen), siehe PLAN.md
- Quiz: 108 feste Fragen + Rechen-/Bilderfragen (Richtung, Koordinaten, Maßstab, Zeitzonen, Klimadiagramm); je Runde 10 Fragen, davon bis zu 3 mit Bild
- Lektions-Player: Autostart (läuft nach echter Uhr), Spulen, ½×/1×/2×, Schritte; Hell/Dunkel/Auto; Fortschritt gespeichert; PC-Seitenleiste mit Suche
- Test: jede Lektion, jeder Schritt in Handygröße (dunkel, Stichproben hell) fotografiert und Überlappungen korrigiert; 15 Quiz-Runden ohne Fehler
- Live: https://geographie.kompassapps.de (installierbar, offline-fähig)
## Entschieden (mit Grund)
- Adresse geographie.kompassapps.de (Tekins Wahl), Repo heißt „Geographie-“ (Umbenennen wurde hier blockiert, ist nicht nötig)
- Lektionen liegen in src/l-*.js, App-Gerüst in src/app.html; `python3 build.py` baut index.html (einzige Datei für Artefakt und Webseite)
- „Zurück“-Knopf und kompass-farben.js (🎨) kamen aus einer anderen Sitzung für die Kompass-Startseite und sind übernommen
- Cloud-Sitzung: keine Video-Werkstatt → keine Shorts/Stimme
## Offen / als Nächstes
1. Tekin prüft die App am Handy (besonders Emojis in „Landwirtschaft“ und die Animationen)
2. YouTube-Shorts: 3–5 Lektionen vorschlagen (nur am PC mit Video-Werkstatt)
3. Instagram-Reels, danach optional Vorlese-Stimme (nur am PC)
4. Optional: weitere Lektionen (z. B. Kontinente und Ozeane, Deutschland-Landschaften, Globalisierung)
## Warten auf Tekin
- Rückmeldung zu den 25 neuen Lektionen
## Verbrauch bisher
- 04.12.2026 · Planung · Opus 5.5, mittel · ca. 2 % 5-h-Fenster (Schätzung)
- 04.12.2026 · App-Gerüst + Lektion 1 + Test · Opus 5.5, mittel · ca. 12 % (Schätzung)
- 04.12.2026 · Webseite + Autostart-Fix · Opus 5.5, mittel · ca. 5 % (Schätzung)
- 05.12.2026 · 25 Lektionen + Tests · Opus 5.5, mittel · ungefähr ein ganzes 5-h-Fenster (Schätzung, keine Messung möglich)
## Wo liegt was
- Quelle: `geografie/` im Repo BayTek1982/code, Branch ccr-9c183a2f-j7wyh8 (src/, build.py, deploy.sh)
- Webseite: Repo BayTek1982/Geographie- (main) → https://geographie.kompassapps.de; `bash deploy.sh "Text"` baut, erhöht sw-Version und lädt hoch (Pfad zum Webseiten-Klon in deploy.sh anpassen)
- Artefakt: https://claude.ai/artifact/V8QdVgA1Yg3KMZLc77B7p6 (privat, ohne 🎨-Farben)
