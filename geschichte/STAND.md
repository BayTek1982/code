# Stand: Kompass Geschichte
Zuletzt bearbeitet: 04.12.2026

## Fertig
- Plan: 5 Bereiche, 27 Lektionen (von Tekin bestätigt).
- App-Gerüst (index.html): Startseite mit Bento-Kacheln, Bereichsseiten, Lektions-Player (Abspielen/Pause, Spulen, ½×/1×/2×, Neustart, Schritte), Merksatz, 4 Infoboxen, Quiz (10 Zufallsfragen, auch Bilderfragen und Rechenaufgaben), Hell/Dunkel/Auto, Fortschritt gespeichert, Seitenleiste mit Suche am PC.
- 21 von 27 Lektionen fertig:
  - Bereich 1 Grundlagen & Frühzeit: Was ist Geschichte?, Quellen, Altsteinzeit, Jungsteinzeit, Ägypten
  - Bereich 2 Antike: Athen & Demokratie, Rom: Gründung & Republik, Kaiserreich & Augustus, Limes, Untergang Westroms
  - Bereich 3 Mittelalter: Ständegesellschaft, Lehnswesen, Karl der Große, Burg/Kloster/Stadt, Kreuzzüge
  - Bereich 4 Neuzeit: Buchdruck & Entdeckungen, Reformation, Absolutismus, Französische Revolution, Industrialisierung, Kaiserreich 1871
- Automatische Prüfung aller Schritte (keine Überlappung, nichts über den Rand, kein Text zu lang) bestanden; Stichproben-Bilder angesehen.
- Privates Artefakt aktualisiert (Stand: Bereiche 1–4).
- Hochgeladen ins Repo BayTek1982/geschichte (Branch main): index.html, manifest.json, icon.svg, icon-192.png, icon-512.png, sw.js, CNAME (geschichte.kompassapps.de), .nojekyll. Service Worker nur auf kompassapps.de aktiv.

## Entschieden (mit Grund)
- Zielgruppe Klasse 5–10; Subdomain-Vorschlag geschichte.kompassapps.de.
- Zeichnungen als SVG mit Theme-Farben (schalten bei Hell/Dunkel mit); Schrift in der Zeichnung 13 px, damit am Handy lesbar.
- Gemeinsame Bausteine in index.html: tbox (Kasten), arr (Pfeil), ev (Ereignis am Zeitstrahl), pyr (Pyramide), chain5 (Kette aus 5 Kästen). Neue Lektionen damit bauen.
- Noch fehlende Lektionen stehen mit „BALD“ in der App (Liste PLAN; fertige werden automatisch ausgeblendet, wenn der Titel gleich ist).
- Lektionen starten beim Öffnen automatisch (Wunsch von Tekin, 04.12.2026).
- Halt nach Bereich 4 wegen geschätzter 30-%-Grenze im 5-Stunden-Fenster.

## Offen / als Nächstes
1. Bereich 5 „20. Jahrhundert“ (6 Lektionen): Erster Weltkrieg, Weimarer Republik, NS-Diktatur, Zweiter Weltkrieg & Holocaust, Teilung & Kalter Krieg, Mauerfall & Einheit. Neue Lektionen vor der Zeile /*NEUE-LEKTIONEN*/ einfügen.
2. Danach Gesamttest am Handy (Dunkel und Hell) → Haltepunkt 4 vor dem Veröffentlichen.
3. GitHub Pages einschalten und DNS-Eintrag prüfen (Tekin, siehe Warten auf Tekin). Bei jeder neuen Version: index.html ins Repo geschichte kopieren und VERSION in sw.js erhöhen.
4. Shorts/Reels und Vorlese-Stimme: nur auf Tekins PC (Video-Werkstatt), in dieser Cloud-Sitzung nicht möglich.

## Warten auf Tekin
- GitHub Pages einschalten: https://github.com/BayTek1982/geschichte/settings/pages (Branch main, Ordner /root), Custom domain geschichte.kompassapps.de, danach „Enforce HTTPS“. Claude darf diese Einstellung über die Schnittstelle nicht ändern.
- DNS bei INWX: CNAME geschichte → baytek1982.github.io (falls noch nicht angelegt; von hier nicht prüfbar).
- Ja für Bereich 5 (am besten in einem frischen 5-Stunden-Fenster).

## Verbrauch bisher (nicht messbar, nur geschätzt)
- 04.12.2026 · Plan · Opus 5.5 · unter 3 %
- 04.12.2026 · Gerüst + Lektion 1 + Test · Opus 5.5 · 10–15 %
- 04.12.2026 · Bereiche 1–4 (20 Lektionen) · Opus 5.5 · ca. 40–50 %
- Erfahrungswert: ein Bereich mit 5–6 Lektionen ≈ 10–15 % des 5-Stunden-Fensters.

## Wo liegt was
- Webseite (sobald Pages an ist): https://geschichte.kompassapps.de
- Repo der Webseite: https://github.com/BayTek1982/geschichte
- Artefakt: https://claude.ai/artifact/5ouNxkpqgiRPhGFRBnz5T1 (privat)
- App-Ordner: geschichte/ im Repo BayTek1982/code (Branch ccr-f5c03c2d-tana49)
- Prüf-Skripte lagen nur im Zwischenspeicher dieser Sitzung (nicht gesichert).
