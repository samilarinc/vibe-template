#!/usr/bin/env bash
# One-time setup after cloning: shared library, dependencies, .env and git hooks.
#   ./setup.sh
set -euo pipefail
cd "$(dirname "$0")"

for cmd in git node npm; do
  command -v "$cmd" >/dev/null || { echo "HATA: '$cmd' kurulu değil (rehber: docs/01-bilgisayar-kurulumu.md)"; exit 1; }
done

echo "==> msarinc-common (ortak tema/arayüz kütüphanesi) indiriliyor ve derleniyor..."
git submodule update --init
npm run common:build

echo "==> Paketler kuruluyor..."
npm install

if [ ! -f .env ]; then
  cp .env.example .env
  echo "==> .env oluşturuldu. Supabase değerlerini doldur (docs/02-supabase.md)."
fi

echo
echo "Kurulum bitti. Çalıştırmak için:  npm run web"
