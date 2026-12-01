#!/usr/bin/env bash
# Builds the web app and copies it to the server (DEPLOY_HOST:DEPLOY_PATH from .env).
#   ./sync.sh   (or: npm run deploy)
# Builds the working tree as it is, so uncommitted edits go live too.
set -euo pipefail
cd "$(dirname "$0")"

[ -f .env ] || { echo "HATA: .env yok. Önce ./setup.sh çalıştır."; exit 1; }
set -a; source .env; set +a
: "${DEPLOY_HOST:?HATA: .env içinde DEPLOY_HOST boş (rehber: docs/03-oracle-sunucu.md)}"
: "${DEPLOY_PATH:?HATA: .env içinde DEPLOY_PATH boş (ör. /home/ubuntu/site/)}"

echo "==> Tip kontrolü..."
npx tsc --noEmit

echo "==> Web build alınıyor..."
npx expo export --platform web

echo "==> dist/ -> $DEPLOY_HOST:$DEPLOY_PATH"
rsync -az --delete dist/ "$DEPLOY_HOST:${DEPLOY_PATH%/}/"

echo "==> Tamam: ${DEPLOY_URL:-$DEPLOY_HOST}"
