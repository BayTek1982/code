# Stand: Kompass Erfolg – Schumacher und erfolgreiche Menschen der Welt
Zuletzt bearbeitet: 03.12.2026

## Fertig
- Veröffentlicht: https://erfolg.kompassapps.de ist live (GitHub Pages, Repo BayTek1982/erfolg) – von Tekin bestätigt
- Canvas-Schärfe-Fehler, drei Anläufe, jetzt endgültig gelöst und von Tekin bestätigt:
  1. Ursache: feste 360×240-Auflösung wurde per CSS auf die volle Breite hochgezogen → unscharf auf breiten Bildschirmen.
  2. Zwischenlösung (echte Anzeigegröße messen) brachte einen neuen Fehler: Höhe kurz über clientHeight gemessen, bevor die echte Größe gesetzt war → Zeitleiste senkrecht gestaucht.
  3. Endgültig: Canvas misst GAR NICHTS mehr, sondern zeichnet immer fest mit Faktor 8 (2880×1920 bzw. 2880×1200 beim Quiz-Bild) und lässt den Browser per CSS herunterskalieren. Herunterskalieren bleibt immer scharf, unabhängig von Anzeigegröße, Gerät oder einer skalierenden Vorschau. Getestet inkl. künstlichem 1,8-fachem Zoom. Betrifft Lektions-Player und Quiz-Bild.
- Veröffentlichungs-Dateien bereit: manifest.json, sw.js (Service Worker, lädt Töne nicht vorab), icons/ (192/512/180 px, Pokal-Symbol), CNAME = erfolg.kompassapps.de
- Plan bestätigt: 6 Bereiche, 30 Lektionen (siehe unten)
- App-Gerüst (index.html): Startseite mit Kacheln, Bereichsseiten, Lektions-Player, Quiz, Hell/Dunkel/Auto, Fortschritt, PC-Seitenleiste mit Suche
- Lektion A1 „Kart fahren in Kerpen“ fertig = Muster für Zeichnungsart „zeitstrahl“ (5 Schritte, 4 Infoboxen, Merksatz, 6 Quizfragen)
- Bereich A komplett: A1–A6 (Kerpen, Spa 1991, Benetton, Ferrari-Aufbau, Rekordjahre, Was wir lernen), 19 Quizfragen, 17 Symbole
- Bereich B komplett: B1–B5 (Ali, Serena Williams, Bolt, Nowitzki, Messi), 15 weitere Quizfragen (jetzt 34), 24 Symbole
- Bereich C komplett: C1–C5 (Curie, Einstein, Bertha Benz, Edison, Karikó), 15 weitere Quizfragen (jetzt 49), 33 Symbole
- Bereich D komplett: D1–D4 (Ford, Chanel, Jobs, Winfrey), 12 weitere Quizfragen (jetzt 61), 41 Symbole; Schattenseiten (Ford, Chanel, Jobs) kurz und sachlich erwähnt
- Bereich E komplett: E1–E4 (Mandela, Malala, Gandhi, King), 12 weitere Quizfragen (jetzt 73), nur bestehende Symbole genutzt
- Bereich F komplett: F1–F6 (Bewusst üben, Aus Rückschlägen lernen, Ziele in Etappen, Das Team dahinter, Gewohnheiten, Lernen wie Zinseszins). Damit ist die App inhaltlich FERTIG: 6 Bereiche, 30 Lektionen, 12 weitere Quizfragen (jetzt 85)
- Gesamttest: alle 30 Lektionen einmal durchgeklickt (Handy, Dunkel), F6 in Hell, PC-Ansicht mit Seitenleiste, 3 Quiz-Durchgänge – ohne Fehler
- Fehler behoben: Lektion startet jetzt beim Öffnen automatisch ab Schritt 1 (vorher stand das Video still und das erste Bild war leer)
- Test Handy 390 px Dunkel + Hell, PC mit Suche, Quiz-Durchlauf, Weiter-Knöpfe A1→A6: ohne Fehler
## Entschieden (mit Grund)
- Kurzname „erfolg“ → erfolg.kompassapps.de (veröffentlicht, läuft)
- Fotos: Tekin möchte Bilder. Nur frei lizenzierte Fotos (Wikimedia Commons) mit Bildzeile, weil die App öffentlich ist. Platz dafür ist eingebaut (Feld „bild“ je Lektion). Zugriff auf Wikimedia hat Tekin für die Cloud-Sitzung bisher abgelehnt → Fotos noch offen
- Weitere Lebensläufe nutzen dieselbe Zeichnungsart „zeitstrahl“ (nur Daten schreiben)
- Schumachers Unfall 2013 nur kurz und respektvoll erwähnen, keine Spekulation zum Gesundheitszustand
## Offen / als Nächstes
1. Fotos einsetzen, sobald Zugriff auf Wikimedia da ist (oder Tekin liefert eigene Bilder)
2. Shorts (YouTube) und Reels (Instagram) aus den Lektionen bauen – braucht Tekins PC
3. Vorlese-Stimme in der App – optional, auf Wunsch, braucht Tekins PC
## Warten auf Tekin
- Keine offene Frage im Moment
- PC wird erst für Shorts und Stimme gebraucht
## Verbrauch bisher
- 01.12.2026 · Plan · Opus, hoch · klein (geschätzt, keine Messung in der Cloud möglich)
- 01.12.2026 · App-Gerüst + Lektion A1 + Test · Opus, hoch · ca. 5–10 % (geschätzt)
- 01.12.2026 · Lektionen A2–A6 + Test · Opus, hoch (Tekin hat nicht umgestellt) · ca. 10–15 % (geschätzt)
- 01.12.2026 · Bereich B + Test · Opus, hoch · ca. 10–15 % (geschätzt)
- 01.12.2026 · Bereich C + Autostart-Fehler + Test · Opus, hoch · ca. 10–15 % (geschätzt)
- 01.12.2026 · Bereich D + Test · Opus, hoch · ca. 10 % (geschätzt). Summe heute geschätzt 45–65 % des 5-Stunden-Fensters
- 01.12.2026 · Bereich E + Test · Sonnet, mittel · ca. 5–10 % (geschätzt, Modell von Tekin umgestellt)
- 01.12.2026 · Bereich F + Gesamttest · Sonnet, mittel · ca. 10 % (geschätzt)
- 01.12.2026 · Veröffentlichungs-Dateien erstellt · Sonnet, mittel · ca. 5 % (geschätzt)
- 03.12.2026 · Veröffentlichen (Repo, Pages) + 3 Anläufe Canvas-Schärfe-Fehler + Tests · Sonnet, mittel · ca. 15–20 % (geschätzt)
## Wo liegt was
- Entwicklungs-Ordner: erfolg/ im Repo BayTek1982/code, Zweig ccr-c4199692-pffp1y
- Veröffentlicht: Repo BayTek1982/erfolg (Branch main), live unter https://erfolg.kompassapps.de (GitHub Pages)
## Lektionsliste
A Michael Schumacher: Kart in Kerpen · Debüt Spa 1991 · Titel mit Benetton 1994/95 · Ferrari-Neuaufbau 1996–99 · Rekordjahre 2000–04 · Was wir von ihm lernen
B Sport-Legenden: Muhammad Ali · Serena Williams · Usain Bolt · Dirk Nowitzki · Lionel Messi
C Erfinder & Forscher: Marie Curie · Albert Einstein · Bertha Benz · Thomas Edison · Katalin Karikó
D Unternehmer: Henry Ford · Coco Chanel · Steve Jobs · Oprah Winfrey
E Mut & Wandel: Nelson Mandela · Malala Yousafzai · Mahatma Gandhi · Martin Luther King
F Erfolgsmuster: Bewusstes Üben · Aus Rückschlägen lernen · Ziele in Etappen · Das Team dahinter · Gewohnheiten · Zinseszins des Lernens
