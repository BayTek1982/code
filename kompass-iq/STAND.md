# Stand: Kompass IQ
Zuletzt bearbeitet: 26.12.2026

## Fertig
- IQ-Test: 30 Aufgaben, 25 Minuten, geschätzter IQ mit Bereich, Stärken und allen Lösungen
- Einzeln üben: Muster, Zahlenreihen, Raumdenken, Sprache, Logik
- Allgemeinwissen: 1.000 Fragen in 23 Themen (Nachlesen, Suche, Quiz, Lernfortschritt je Thema, Frage des Tages)
- Hell / Dunkel / Auto, Fortschritt wird auf dem Gerät gespeichert

## Entschieden (mit Grund)
- Muster, Zahlenreihen und Raumaufgaben werden jedes Mal neu erzeugt, damit man sie nicht auswendig lernt.
- Allgemeinwissen zählt nicht zum IQ, weil es Gelerntes misst.
- IQ = 100 + (Richtige − 17) × 3, begrenzt auf 65 bis 135. Das ist eine Annahme, nicht an vielen Menschen geprüft. Die App sagt das auch.
- Neue Fragen immer ans Ende eines Themas anhängen: Der Lernfortschritt merkt sich Thema und Nummer.
- Bis zum Umzug: Unterordner `iq/` auf der Startseite statt eigener Subdomain, weil dafür kein DNS-Eintrag und kein neues Repo nötig ist.

## Offen / als Nächstes
1. Umzug auf https://iq.kompassapps.de: eigenes Repo `iq` und DNS-Eintrag (CNAME iq → baytek1982.github.io). Danach Kachel auf der Startseite umstellen und `start/iq/` weiterleiten.
2. Weitere Wissensfragen: neue Zeilen in `fragen.js`

## Wo liegt was
- Webseite: https://start.kompassapps.de/iq/ (Repo `start`, Ordner `iq/`, Kachel in dessen `index.html`). Bei Änderungen die Dateien von hier dorthin kopieren.
- `index.html` Oberfläche, `aufgaben.js` Bild- und Zahlenaufgaben, `fragen.js` alle Texte und Fragen
- `ALLGEMEINWISSEN.md` alle 1.000 Fragen und Antworten zum Lesen
