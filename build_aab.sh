#!/bin/bash
# Builds the signed Android App Bundle (.aab) for Google Play.
set -e
cd "$(dirname "$0")"

grep -qE '^MYAPP_RELEASE_STORE_PASSWORD=.+' .env 2>/dev/null || {
  echo "HATA: .env içinde release imza bilgileri yok (docs/05-android.md). Play debug imzalı paketi reddeder."
  exit 1
}

# android/ is regenerated from app.config.js so versionCode and signing are always current.
npx expo prebuild --platform android --no-clean --no-install
(cd android && ./gradlew bundleRelease --no-daemon)

[ -n "$(git status --porcelain)" ] && echo "UYARI: commit'lenmemiş değişiklik var; sürüm numarası commit sayısından gelir, önce commit'le."
echo "Hazır: android/app/build/outputs/bundle/release/app-release.aab"
