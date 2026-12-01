#!/usr/bin/env bash
# One-time setup after cloning: shared library, dependencies, .env and git hooks.
#   ./setup.sh
set -euo pipefail
cd "$(dirname "$0")"

for cmd in git node npm; do
  command -v "$cmd" >/dev/null || { echo "HATA: '$cmd' kurulu değil (rehber: docs/01-bilgisayar-kurulumu.md)"; exit 1; }
done

echo "==> msarinc-common (ortak tema/arayüz kütüphanesi) indiriliyor ve derleniyor..."
# A repository created with GitHub's "Use this template" may come without the submodule entry.
if git ls-files --stage msarinc-common | grep -q '^160000'; then
  git submodule update --init
else
  rm -rf msarinc-common
  git submodule add https://github.com/samilarinc/msarinc-common.git msarinc-common
fi
npm run common:build

echo "==> Paketler kuruluyor..."
npm install

if [ ! -f .env ]; then
  cp .env.example .env
  echo "==> .env oluşturuldu. Supabase değerlerini doldur (docs/02-supabase.md)."
fi

echo
echo "Kurulum bitti. Çalıştırmak için:  npm run web"
