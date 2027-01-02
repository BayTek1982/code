# Kompass Calisthenics

Training mit dem eigenen Körpergewicht, angepasst an Altersgruppe (16–19 bis 60+), Intensität (leicht, mittel, stark) und Geräte (keine, Klimmzugstange, Barren).

Trainingsarten: Klassisch, Military (Drills im Takt, Fitness-Test mit Stoppuhr), Ausdauer, Statics und Streetlifting (erst nach Bestätigung: ab 18, genug Grundkraft).

- `index.html` – Aufbau und Aussehen
- `daten.js` – Übungen, Übungsleitern, Altersgruppen und Trainings (hier Inhalte ändern)
- `app.js` – Ablauf: Plan, Timer, Figuren, Fortschritt
- `sw.js`, `manifest.webmanifest`, `icons/` – Installation am Handy und Betrieb ohne Internet

Der Fortschritt liegt nur im Browser des Nutzers (localStorage). Service Worker läuft nur auf kompassapps.de und localhost.
Ausprobieren: `python3 -m http.server` in diesem Ordner.
