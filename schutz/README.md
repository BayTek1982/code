# Kompass Schutz

Betrugs-Checker: Nachricht einfügen, Warnzeichen und nächste Schritte sehen. Läuft ohne Server, ohne Schlüssel und ohne Kosten. Nachrichten verlassen das Gerät nicht und werden nicht gespeichert.

- `index.html` – Oberfläche
- `regeln.js` – Prüf-Logik (Textmuster, Link-Prüfung, Liste echter Firmen-Adressen)
- `test.js` – Beispiele mit erwartetem Ergebnis, Start: `node test.js`
- `sw.js`, `manifest.webmanifest`, `icons/` – Installation am Handy und Betrieb ohne Internet

## Neue Masche aufnehmen

1. Beispiel in `test.js` eintragen, dazu eine ähnliche harmlose Nachricht
2. Regel in `regeln.js` ergänzen (`w` = Gewicht; ab 25 Punkten „Vorsicht“, ab 55 „Starker Verdacht“)
3. `node test.js` muss ohne Fehler durchlaufen

## Grenzen

- Erkennt nur bekannte Muster, vor allem auf Deutsch. Sagt deshalb nie „sicher“.
- Die Firmenliste ist von Hand gepflegt und unvollständig.
- Links werden nicht geöffnet und mit keiner Sperrliste abgeglichen.
- Bildschirmfotos und Anrufe werden nicht geprüft.
