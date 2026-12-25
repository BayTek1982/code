#!/bin/bash
# Stellt die Dateien für koerper.kompassapps.de zusammen: webseite-packen.sh <Zielordner>
set -e; cd "$(dirname "$0")/.."; Z="$1"; mkdir -p "$Z/daten"
cp -r index.html stil.css *.js manifest.webmanifest icons lib schrift person bilder modelle "$Z/"
cp daten/{beschwerden,lexikon,teile,lexikon-quellen}.json "$Z/daten/"
echo koerper.kompassapps.de > "$Z/CNAME"; touch "$Z/.nojekyll"
