#!/bin/bash
# Stellt die Dateien für mensch.kompassapps.de zusammen: webseite-packen.sh <Zielordner>
set -e; cd "$(dirname "$0")/.."; Z="$1"; mkdir -p "$Z/daten"
cp -r index.html vorschau.jpg stil.css *.js manifest.webmanifest icons lib schrift bilder modelle "$Z/"
mkdir -p "$Z/person"; cp person/person-frau.glb "$Z/person/"
cp daten/{beschwerden,lexikon,teile,lexikon-quellen,erste-hilfe,gesund-leben,gesund-vorsorge,uebungen,teile-texte,teile-namen,lexikon-hilft,schwanger,schwanger-wochen,kinder,werte,medizin,lektionen-quellen}.json "$Z/daten/"
echo mensch.kompassapps.de > "$Z/CNAME"; touch "$Z/.nojekyll"
