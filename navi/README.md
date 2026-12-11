# Kompass Navi

Kostenloses Navi unter https://navi.kompassapps.de – Auto, Fahrrad und zu Fuß, mit Sprachansage.

- `index.html` – die ganze App (eine Datei)
- `sw.js`, `manifest.webmanifest`, `icons/` – damit sie sich am Handy als App installieren lässt
- `CNAME` – die eigene Adresse für GitHub Pages

## Woher die Daten kommen (alles ohne Schlüssel und ohne Kosten)

- Karte: OpenFreeMap (OpenStreetMap-Daten), gezeichnet mit MapLibre
- Satellitenbild: Esri
- Routen: OSRM auf dem Server des FOSSGIS e. V. (`routing.openstreetmap.de`)
- Adresssuche: Photon von Komoot, als Ersatz Nominatim
- Orte in der Nähe und feste Blitzer: Overpass (OpenStreetMap)
- Wetter am Ziel und Höhenmeter: Open-Meteo
- Autobahn-Meldungen: Datei `verkehr.json` aus dem Repo `karte` (Autobahn GmbH des Bundes)

## Was noch nicht geht

- Stau in Echtzeit und automatische Umfahrung (bräuchte einen Anbieter mit Schlüssel, z. B. TomTom oder HERE)
- Navigation bei gesperrtem Bildschirm oder im Hintergrund
- Karten und Routen ganz ohne Internet
