# Stadien der ersten Ligen

Web-App mit allen Stadien der ersten Ligen 2026/27, sortiert nach Ländern und Ligen:
Deutschland (Bundesliga), Türkei (Süper Lig), England (Premier League), Spanien (LaLiga), Italien (Serie A), Frankreich (Ligue 1).

- Ordner-Navigation: Land → Liga
- Fotos jedes Stadions (Wikimedia Commons, Urheber und Lizenz im Steckbrief)
- Steckbrief: Kapazität, Baujahr, Alter, Größenrang in der Liga, Spitzname, Großereignisse, Fakt, Links zu Google Maps und Wikipedia
- Suche, Sortierung, Aufsteiger-Filter
- Besuchte Stadien abhaken (Groundhopping, speichert im Browser)

Daten stehen in `index.html` im Array `D` (Stadien), `X` (Spitzname, Großereignisse) und `P` (Fotos).
Weitere Ligen eines Landes kommen in `C` als zusätzlicher Unterordner dazu.

## Fotos nachladen

Die Fotoauswahl steht in `tools/wp.json`. Zum Herunterladen braucht Wikimedia eine Kontaktadresse:
Umgebungsvariable `WIKI_CONTACT` setzen, dann `python3 stadien/tools/photos.py` und danach `python3 stadien/tools/build.py`.
