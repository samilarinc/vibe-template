#!/usr/bin/env bash
# One-time setup of a fresh Oracle Cloud Ubuntu server for serving the web app:
# updates, firewall (Oracle's Ubuntu image blocks 80/443 in iptables), nginx, the site folder and
# an HTTPS certificate from Let's Encrypt.
#
# Run it FROM YOUR COMPUTER, in the project folder (docs/03-oracle-sunucu.md, step 7):
#   ssh sunucum 'sudo bash -s' -- <domain> <e-mail> [folder] < server/setup-server.sh
# Example:
#   ssh sunucum 'sudo bash -s' -- 130-61-12-34.sslip.io ben@example.com site < server/setup-server.sh
#
# Safe to run again (e.g. after changing the domain).
set -euo pipefail

DOMAIN="${1:?Kullanım: setup-server.sh <alan-adı> <e-posta> [klasör]}"
EMAIL="${2:?Kullanım: setup-server.sh <alan-adı> <e-posta> [klasör]}"
FOLDER="${3:-site}"
SITE_USER="ubuntu"
SITE_DIR="/home/$SITE_USER/$FOLDER"

[ "$(id -u)" -eq 0 ] || { echo "HATA: sudo ile çalıştır."; exit 1; }

echo "==> 1/6 Sistem güncelleniyor (birkaç dakika sürebilir)..."
export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get upgrade -yq
apt-get install -yq nginx certbot python3-certbot-nginx rsync unattended-upgrades iptables-persistent

echo "==> 2/6 Güvenlik güncellemeleri otomatik kurulacak şekilde ayarlanıyor..."
dpkg-reconfigure -f noninteractive unattended-upgrades

echo "==> 3/6 Güvenlik duvarında 80 (http) ve 443 (https) açılıyor..."
# Oracle's Ubuntu image ends the INPUT chain with a REJECT rule; ACCEPT rules must come before it.
for port in 80 443; do
    if ! iptables -C INPUT -p tcp -m state --state NEW --dport "$port" -j ACCEPT 2>/dev/null; then
        reject_line="$(iptables -L INPUT --line-numbers -n | awk '$2 == "REJECT" { print $1; exit }')"
        if [ -n "$reject_line" ]; then
            iptables -I INPUT "$reject_line" -p tcp -m state --state NEW --dport "$port" -j ACCEPT
        else
            iptables -A INPUT -p tcp -m state --state NEW --dport "$port" -j ACCEPT
        fi
    fi
done
netfilter-persistent save

echo "==> 4/6 Site klasörü: $SITE_DIR"
mkdir -p "$SITE_DIR"
[ -f "$SITE_DIR/index.html" ] || echo "<h1>Sunucu hazir. Simdi bilgisayarindan ./sync.sh calistir.</h1>" > "$SITE_DIR/index.html"
chown -R "$SITE_USER:$SITE_USER" "$SITE_DIR"
# nginx (www-data) must be able to pass through the home folder to reach the site.
chmod o+x "/home/$SITE_USER"

echo "==> 5/6 nginx ayarlanıyor..."
cat > "/etc/nginx/sites-available/$FOLDER" <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN;

    root $SITE_DIR;
    index index.html;

    # Built files have a hash in their name, so they can be cached for a long time.
    location /_expo/static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # The app handles its own addresses (/notlar, /hesap...): unknown paths get index.html.
    location / {
        add_header Cache-Control "no-cache";
        try_files \$uri \$uri/ /index.html;
    }

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;
}
EOF
ln -sf "/etc/nginx/sites-available/$FOLDER" "/etc/nginx/sites-enabled/$FOLDER"
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

echo "==> 6/6 HTTPS sertifikası alınıyor ($DOMAIN)..."
if ! certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos -m "$EMAIL" --redirect; then
    echo
    echo "HATA: Sertifika alınamadı. En sık nedenler:"
    echo "  - Oracle'da 80/443 için Ingress Rule eklenmedi (rehber 6. adım)"
    echo "  - Alan adının DNS kaydı henüz bu sunucunun IP'sini göstermiyor (birkaç dakika bekleyip tekrar dene)"
    echo "Site şimdilik http://$DOMAIN adresinde açık."
    exit 1
fi

echo
echo "Bitti: https://$DOMAIN"
echo ".env dosyana şunları yaz:"
echo "  DEPLOY_PATH=$SITE_DIR/"
echo "  DEPLOY_URL=https://$DOMAIN"
