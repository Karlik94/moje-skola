#!/bin/bash
# Sestaví a podepíše docs/moje-skola.apk. Potřebuje Javu a Android SDK (build-tools 35, platform 35).
# SDK=/cesta/k/sdk KEYSTORE=/cesta/moje-skola.jks KEYPASS=heslo ./android/build.sh
# Klíč do repozitáře NEPATŘÍ. Bez stejného klíče nejde appka v mobilu aktualizovat.
set -euo pipefail
cd "$(dirname "$0")/.."; : "${SDK:?}" "${KEYSTORE:?}" "${KEYPASS:?}"; export KEYPASS
BT=$(ls -d "$SDK"/build-tools/*/ | tail -1); JAR=$SDK/platforms/android-35/android.jar; V=$(cat version.txt)
node build.js; O=$(mktemp -d); trap 'rm -rf "$O"' EXIT; mkdir -p "$O/assets/www" "$O/gen" "$O/cls"
cp -r docs/index.html docs/fonts.css docs/fonts docs/icon-192.png docs/icon-512.png docs/manifest.webmanifest "$O/assets/www/"
"$BT/aapt2" compile --dir android/res -o "$O/res.zip"
"$BT/aapt2" link -I "$JAR" --manifest android/AndroidManifest.xml -A "$O/assets" --java "$O/gen" --min-sdk-version 24 --target-sdk-version 35 --version-code "$V" --version-name "1.$V" -o "$O/a.apk" "$O/res.zip"
javac -nowarn --release 11 -encoding UTF-8 -cp "$JAR" -d "$O/cls" $(find android/src "$O/gen" -name '*.java')
"$BT/d8" --release --lib "$JAR" --min-api 24 --output "$O" $(find "$O/cls" -name '*.class')
(cd "$O" && zip -q a.apk classes.dex)
"$BT/zipalign" -f -p 4 "$O/a.apk" "$O/b.apk"
"$BT/apksigner" sign --ks "$KEYSTORE" --ks-pass env:KEYPASS --out docs/moje-skola.apk "$O/b.apk"
rm -f docs/moje-skola.apk.idsig; "$BT/apksigner" verify --print-certs docs/moje-skola.apk | head -2; ls -l docs/moje-skola.apk
