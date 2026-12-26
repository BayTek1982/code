# Stand: Kompass Körper (Arbeitstitel)
Zuletzt bearbeitet: 26.12.2026

## Fertig
- 3D-Körper Mann und Frau mit 6 Schichten: Haut, Muskeln, Knochen, Organe, Adern, Nerven. Drehen, zoomen, antippen.
- 430 Beschwerden und Krankheiten mit Ursachen, Selbsthilfe, Vorbeugung, Arzt-Hinweisen, Quellen. Jede außer Haut- und einigen Ganzkörper-Themen zeigt ihre Stelle in 3D.
- Haut-Ansicht: die Canva-Fotos von Mann und Frau (vorn, hinten) mit Schalter „Vorne / Hinten“; wischen dreht um, zwei Finger vergrößern, antippen führt zur Stelle.
- Frau hat jetzt dieselbe feine Anatomie wie der Mann (Muskeln, Gesicht, Bänder, Nerven). Das alte Frauen-Modell war an Brust, Schulter und Rücken verzerrt und ist ersetzt (Hinweis von Tekin).
- Lexikon mit 378 Teilen. Suche. 6 Rundgänge. Quiz mit 10 Fragen (71 Wissensfragen im Vorrat).
- 44 animierte Lektionen mit je 7 Schritten: Adern (`film.js`), Nierensteine, Kalkschulter, Schnupfen, Arthrose im Knie (`filme.js`), Bandscheibe, Bluthochdruck, Kopfschmerz, Achillessehne, Diabetes, Schlaganfall, Schlaf, Impfung, Wundheilung (`filme2.js`), NEU 26.12.: Magen und Sodbrennen, Lunge und Rauchen, Allergie, Zyklus, Herzinfarkt, Hüfte (`filme3.js`), Leber, Schilddrüse, Asthma, Tennisarm, Blase, Demenz (`filme4.js`), Auge, Ohr und Tinnitus, Darm, Karpaltunnel, Osteoporose, Krampfadern (`filme5.js`), Zähne, Gicht, Gallensteine, Prostata (`filme6.js`), Wechseljahre, Psyche, Schwindel, Thrombose (`filme7.js`), Herzschwäche, Rheuma, Haut, Parkinson (`filme8.js`) (Texte aus Such-Auszügen, nicht ärztlich geprüft). Texte in `inhalte.js` (LEKTIONEN).
- Für die Webseite vorbereitet: Schrift liegt in der App (kein Google), `sw.js` (startet auch ohne Netz, getestet), `werkzeug/webseite-packen.sh <Ziel>` stellt alle Dateien samt CNAME zusammen.
- Hell, Dunkel, Auto. Getestet in 390, 700, 1100 und 1280 px Breite (Chromium); alle 777 Text-Seiten ohne Fehler.

- NEU 25.12.: Erste Hilfe (14 Anleitungen, `daten/erste-hilfe.json`, Takt 110/min mit Ton bei der Wiederbelebung), Gesund bleiben (15 Themen, `daten/gesund-*.json`), 16 Übungen mit bewegter Figur (`daten/uebungen.json`, `uebungen.js`), 31 weitere Krankheiten samt Bereich Psyche, Frau/Mann, Krebs, Augen.
- Seiten dazu in `app.js`: HILFE, GESUND, UEBUNGEN, UEBUNG. Verknüpfung Krankheit → Erste Hilfe/Übung/Thema: `DAZU`.
- Geprüft in 320, 390, 700 und 1280 px: alle neuen Seiten und die 9 neuen Lektionen ohne Fehler. Ton des Takts nicht angehört.

- NEU 26.12.: Griffleiste zwischen Körper und Text (Handy, Klapp-Handy hochkant): „Körper groß“ / „Nur Text“ / wischen; `data-modus` zu|gross in `app.js` (modusSetzen). Bereiche als Bild-Kacheln wie in Chart Live, Bilder aus dem eigenen 3D-Modell: `bilder/bereich/*.webp`, neu bauen mit `werkzeug/kacheln-*`.

- NEU 26.12. abends: Jedes antippbare 3D-Teil hat eigenen deutschen und lateinischen Namen mit kurzem Text (Seite `#t-<key>`, Funktion TEIL). `daten/teile-texte.json` = 346 kleine Teile mit „Was hilft“; `daten/teile-namen.json` = 928 Teile, die zu einem großen Lexikon-Eintrag gehören (`zu`); `daten/lexikon-hilft.json` = „Was hilft“ für alle 378 Lexikon-Einträge; `daten/beschwerden-nachtrag.json` = Ergänzungen für 44 Beschwerden (überschreibt beim Bauen); `LEKTIONARZT` in `inhalte.js` = Kasten „Was der Arzt tun kann“ unter Lektionen und Rundgängen; `werkzeug/korrektur.json` = berichtigte Zuordnungen im 3D-Modell.
- Geprüft von unabhängigen KI-Agenten (Namen, Medizin in 2 Runden, Lösung je Thema, App bei Mann und Frau). KEINE ärztliche Prüfung.
- Nach dem App-Test behoben: `data-niedrig` (Knopfreihe bei niedriger Fläche), eigenes Layout für Handy quer (max-height 480), Hinweis „gibt es nur beim Mann / bei der Frau“, Finger-Umkreis für Adern und Nerven, Herz auch in der Schicht Organe, Rückenteile beim Mann von hinten, Lexikon merkt sich Suchwort und Stelle, Schilder in Lektionen weichen sich aus (`szene` in `filme.js`).
- Fold 7: Seite ließ sich versehentlich vergrößern, „Frau“ war dann außerhalb. Zoom gesperrt und `visualViewport`-Anpassung in `app.js`.

- NEU 26.12. nachts (Fassung v12): vier neue Bereiche mit Kacheln auf Start und Lernen, Funktion THEMEN in `app.js`, Seiten `#schwanger #kinder #werte #medizin` (je `-<id>`): Schwangerschaft 16 Themen, Kinder 19, Blutwerte 30 (mit Farbbalken `skala`), Medikamente 22. Texte in `daten/{schwanger,kinder,werte,medizin}.json`.
- „Dein Baby wächst“ (`#baby-<woche>`, `baby.js`, `daten/schwanger-wochen.json`): Regler Woche 4 bis 40. Bis Woche 18 Länge Kopf bis Po, ab Woche 20 bis Ferse.
- 32 Übungen (neu: Nacken, Rücken, Beckenboden, Kraft, Atmen). Quellen der 12 neuen Lektionen: `daten/lektionen-quellen.json`. Suche findet auch Lektionen und die neuen Bereiche.
- Zwei getrennte Prüf-Agenten: 85 Korrekturen eingebaut. KEINE ärztliche Prüfung, Quellseiten waren gesperrt (nur Such-Auszüge).

## Entschieden (mit Grund)
- Zu jedem Thema muss eine Lösung stehen, zu jedem Teil deutscher UND lateinischer Name (Wunsch von Tekin). Neue Texte immer von einem getrennten Agenten prüfen lassen.
- Lektionen starten NIE von selbst (Wunsch von Tekin). „Weiter“ spielt nur den einen Schritt, im Lesemodus gar nichts. Knöpfe immer mit echten Finger-Tipps testen (Playwright `hasTouch`, `tap`), nicht nur mit Maus: ein Doppel-Tipp hatte Lektionen geöffnet.
- Kompass-Standard (`kompass-farben.js`, `kompass-start.js`, `vorschau.jpg`) kam aus einer anderen Sitzung direkt ins Repo `mensch` und ist hier übernommen. Vor jedem Hochladen dort `git fetch` und fremde Änderungen zusammenführen.
- Die App beginnt immer mit der Frau, auch wenn zuletzt der Mann gewählt war (Wunsch von Tekin).
- Adresse mensch.kompassapps.de. Unter koerper.kompassapps.de (Repo `koerper`) liegt die ältere „Bayazit Körper-Schule“ mit 29 Lektionen. Sie bleibt, nicht überschreiben (Wunsch von Tekin).
- Erst Webseite, App Store später (Wunsch von Tekin).
- Außen nur Fotos, KEIN 3D: Tekin fand die 3D-Person erschreckend (25.12.). Nicht wieder einbauen. Reste (`person/`, `werkzeug/person-*`, `augen-malen.py`) sind außer `person-frau.glb` (durchsichtige Hülle der Frau) unbenutzt.
- Canva sparsam nutzen: 4 Bilder erzeugt, 4-mal Hintergrund entfernt. Verbrauch steht nur in Canva unter Einstellungen, Abrechnung, KI-Nutzung. Neue Bilder nur nach Absprache.
- Kein Vorlese-Knopf, bis es die Stimme vom PC gibt.

## Offen / als Nächstes
1. Webseite ist ONLINE und geprüft: https://mensch.kompassapps.de (Repo `BayTek1982/mensch`, main). Neue Fassung: `CACHE` in `sw.js` hochzählen, `werkzeug/webseite-packen.sh` in den Repo-Ordner, committen, pushen; dauert ein paar Minuten.
2. Weitere Lektionen und Übungen nur auf Wunsch.
3. Erste-Hilfe-Zahlen und die 7 Giftnotruf-Nummern an den Originalseiten prüfen (DRK, GRC, BVL waren hier gesperrt). Mammografie ab 45: laut Suchauszug ab 1.8.2027.
   Später neu prüfen (Stand Ende 2026): Hautkrebs-Früherkennung ab 35, U10 (Start Mitte 2027), Impfplan, Kosten der Abnehmspritzen. Quelle für „Gesäß dehnen“ zeigt nur eine ähnliche Übung.
4. Vor dem App Store: ärztliche Prüfung der Texte; Lizenz CC BY-SA des 3D-Modells (Mann und Frau) und App-Store-Bedingungen klären; Datenschutzseite.
5. Instagram-Konto „Kompass Körper“ (Wunsch von Tekin 26.12.). Erstes Reel „Zahn“: Bild und Musik fertig in `reels/zahn/`, Tekin gefällt es. Es fehlt die Stimme, nur am PC, siehe `reels/zahn/ANLEITUNG.md`. Danach Vorschlag: Adern, Herzinfarkt, Bandscheibe, Nierenstein, Baby. Vor dem Start Impressum klären.

## Bekannte Grenzen
- Texte mit KI aus Suchauszügen, nicht aus ganzen Quellseiten. Warnzeichen und Häufigkeit teils allgemeines Fachwissen. Nicht ärztlich geprüft.
- Frau: innen das Mann-Modell, auf ihren Körper verformt (Haut auf etwa 1–2 mm genau). Becken deshalb nicht typisch weiblich. Weibliche Organe eigene Modelle.
- Nicht auf echten Handys getestet. Ein Schicht-Wechsel lädt bis zu 10 MB (Muskeln).

## Warten auf Tekin
- Prüft gerade die übrigen Ansichten: Soll noch mehr realistischer werden?
- GitHub: Haken „Enforce HTTPS“ setzen.
- Impressum: Name und Anschrift, falls gewünscht.

## Wo liegt was
- App: `koerper/` · Artefakt: https://claude.ai/artifact/YKNcXxz2UkPaC7ZkBfeGNG (privat)
- Frau innen: `modelle/frau-feld.bin` (`werkzeug/frau-feld.py`), `modelle/frau-organe.glb` (`werkzeug/frau-organe.mjs`). Ausgangsdatei `frau.glb` liegt in der Git-Geschichte (Commit 4191685).
- 3D-Personen: `person/` · bauen: `werkzeug/haut-roh.mjs` → `person-bauen.py` → `person-glb.mjs`
- Fotos: `bilder/` · Canva-Design „Kompass Körper Bilder“ (DAHew85W84g) · Tipp-Punkte in `inhalte.js` (FOTO)
- Rohdaten `daten/beschwerden-*.json`, `daten/anatomie-*.json` → `python3 werkzeug/daten-bauen.py` → `beschwerden.json`, `lexikon.json`, `teile.json`
- 3D bauen: `werkzeug/modell-bauen.py`, `werkzeug/haut-anpassen.mjs` (brauchen die npm-Pakete der Modelle) · Lizenzen `modelle/`
