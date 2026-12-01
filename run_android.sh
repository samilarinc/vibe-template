#!/bin/bash
# Builds the Android app and installs it on the phone connected with USB (adb).
#   ./run_android.sh debug     test build
#   ./run_android.sh release   signed build (needs the keystore, docs/05-android.md)
set -e

if [ "$1" != "debug" ] && [ "$1" != "release" ]; then
  echo "Kullanım: $0 {debug|release}"
  exit 1
fi
TYPE="$(echo "$1" | sed -E 's/^./\U&/')"

cd "$(dirname "$0")"
# android/ is gitignored and generated from app.config.js.
npx expo prebuild --platform android --no-clean --no-install
(cd android && ./gradlew "assemble$TYPE" --no-daemon)
adb install -r "./android/app/build/outputs/apk/$1/app-$1.apk"
echo "Kuruldu: telefonda uygulamayı aç."
