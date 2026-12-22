# Kompass Verkehr

Aktuelle Staus, Unfälle, Sperrungen und Baustellen auf deutschen Autobahnen.

- `index.html` im Browser öffnen, fertig. Online: https://verkehr.kompassapps.de (dort auch als App installierbar). Kein Server, kein API-Schlüssel.
- Datenquelle: offene Schnittstelle der Autobahn GmbH (`https://verkehr.autobahn.de/o/autobahn/`), nur Autobahnen.
- „Ganz Deutschland“ zeigt die Verkehrswarnungen aller Autobahnen. Sperrungen und Baustellen erscheinen, wenn eine Autobahn gewählt ist.
- Neue Daten alle 5 Minuten, solange die Seite sichtbar ist.
- Als Claude-Artefakt läuft die App nicht, weil Artefakte keine fremden Server abfragen dürfen.
- Der Kartenumriss stammt aus Natural Earth (gemeinfrei).
