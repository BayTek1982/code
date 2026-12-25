# Stand: Kompass Körper (Arbeitstitel)
Zuletzt bearbeitet: 25.12.2026

## Fertig
- 3D-Körper Mann und Frau mit 6 Schichten: Haut, Muskeln, Knochen, Organe, Adern, Nerven. Drehen, zoomen, antippen.
- 399 Beschwerden und Krankheiten mit Ursachen, Selbsthilfe, Vorbeugung, Arzt-Hinweisen, Quellen. Jede außer Haut- und einigen Ganzkörper-Themen zeigt ihre Stelle in 3D.
- Haut-Ansicht: Mann und Frau als drehbare 3D-Personen. Die Canva-Fotos (vorn, hinten; keine echten Personen) liegen auf einem 3D-Körper. Antippen über dieselben Punkte wie auf dem Foto. Ohne 3D erscheint das Foto.
- Frau hat jetzt dieselbe feine Anatomie wie der Mann (Muskeln, Gesicht, Bänder, Nerven). Das alte Frauen-Modell war an Brust, Schulter und Rücken verzerrt und ist ersetzt (Hinweis von Tekin).
- Gesichter: Augenhöhlen geschlossen, Augen scharf nachgemalt (`werkzeug/augen-malen.py`). Brust und Bauch des Mannes nach dem anatomischen Modell geformt (Hinweise von Tekin).
- Lexikon mit 378 Teilen. Suche. 6 Rundgänge. Quiz mit 10 Fragen (16 Wissensfragen im Vorrat).
- 5 animierte Lektionen mit je 7 Schritten: Adern (`film.js`), Nierensteine, Kalkschulter, Schnupfen, Arthrose im Knie (`filme.js`). Texte in `inhalte.js` (LEKTIONEN).
- Für die Webseite vorbereitet: Schrift liegt in der App (kein Google), `sw.js` (startet auch ohne Netz, getestet), `werkzeug/webseite-packen.sh <Ziel>` stellt alle Dateien samt CNAME zusammen.
- Hell, Dunkel, Auto. Getestet in 390, 700, 1100 und 1280 px Breite (Chromium); alle 777 Text-Seiten ohne Fehler.

## Entschieden (mit Grund)
- Adresse mensch.kompassapps.de. Unter koerper.kompassapps.de (Repo `koerper`) liegt die ältere „Bayazit Körper-Schule“ mit 29 Lektionen. Sie bleibt, nicht überschreiben (Wunsch von Tekin).
- Erst Webseite, App Store später (Wunsch von Tekin).
- Außen Canva-Fotos auf 3D-Körper (Wunsch von Tekin: echt aussehen und drehbar), selbst gerechnet, ohne Credits. Innen fertige 3D-Modelle.
- Canva sparsam nutzen: 4 Bilder erzeugt, 4-mal Hintergrund entfernt. Verbrauch steht nur in Canva unter Einstellungen, Abrechnung, KI-Nutzung. Neue Bilder nur nach Absprache.
- Kein Vorlese-Knopf, bis es die Stimme vom PC gibt.

## Offen / als Nächstes
1. Webseite: Dateien liegen im Repo `BayTek1982/mensch` (main), Adresse mensch.kompassapps.de. Tekin muss Pages einschalten (Settings → Pages → main, /root) und danach HTTPS erzwingen. Dann Seite prüfen. Neue Fassung: `CACHE` in `sw.js` hochzählen, `werkzeug/webseite-packen.sh` in den Repo-Ordner, committen, pushen.
2. Nächste Lektionen vorschlagen (z. B. Rücken, Achillessehne, Kopfschmerz, Bluthochdruck, Magen).
3. Vor dem App Store: ärztliche Prüfung der Texte; Lizenz CC BY-SA des 3D-Modells (Mann und Frau) und App-Store-Bedingungen klären; Datenschutzseite.
4. Shorts und Stimme (nur am PC).

## Bekannte Grenzen
- Texte mit KI aus Suchauszügen, nicht aus ganzen Quellseiten. Warnzeichen und Häufigkeit teils allgemeines Fachwissen. Nicht ärztlich geprüft.
- Frau: innen das Mann-Modell, auf ihren Körper verformt (Haut auf etwa 1–2 mm genau). Becken deshalb nicht typisch weiblich. Weibliche Organe eigene Modelle.
- 3D-Person: Seiten (Ohr, Haare, Arm-Außenseite) sind aus Vorder- und Rückfoto ergänzt und beim starken Zoomen etwas verwischt. Kleidung und Körper sind ein Stück.
- Nicht auf echten Handys getestet. Ein Schicht-Wechsel lädt bis zu 10 MB (Muskeln).

## Warten auf Tekin
- Prüft gerade die übrigen Ansichten: Soll noch mehr realistischer werden?
- GitHub Pages im Repo `mensch` einschalten (DNS laut Tekin angelegt, ungeprüft).
- Impressum: Name und Anschrift, falls gewünscht.

## Wo liegt was
- App: `koerper/` · Artefakt: https://claude.ai/artifact/YKNcXxz2UkPaC7ZkBfeGNG (privat)
- Frau innen: `modelle/frau-feld.bin` (`werkzeug/frau-feld.py`), `modelle/frau-organe.glb` (`werkzeug/frau-organe.mjs`). Ausgangsdatei `frau.glb` liegt in der Git-Geschichte (Commit 4191685).
- 3D-Personen: `person/` · bauen: `werkzeug/haut-roh.mjs` → `person-bauen.py` → `person-glb.mjs`
- Fotos: `bilder/` · Canva-Design „Kompass Körper Bilder“ (DAHew85W84g) · Tipp-Punkte in `inhalte.js` (FOTO)
- Rohdaten `daten/beschwerden-*.json`, `daten/anatomie-*.json` → `python3 werkzeug/daten-bauen.py` → `beschwerden.json`, `lexikon.json`, `teile.json`
- 3D bauen: `werkzeug/modell-bauen.py`, `werkzeug/haut-anpassen.mjs` (brauchen die npm-Pakete der Modelle) · Lizenzen `modelle/`
