# 4. Yayınlama (deploy)

Bilgisayarındaki uygulamayı sunucuya gönderip `https://...` adresinde herkese açmak.

## Ön koşul

- Sunucu kurulu (`03-oracle-sunucu.md`).
- `.env`'de `DEPLOY_HOST`, `DEPLOY_PATH` ve `DEPLOY_URL` dolu.
- `ssh sunucum` komutu şifre sormadan bağlanıyor.

## Elle yayınlama

```bash
./sync.sh
```

(ya da `npm run deploy`). Script şunları yapar:
1. Tip kontrolü (`tsc`). Kodda hata varsa burada durur ve **hiçbir şey yayınlanmaz**.
2. Web build alır (`dist/` klasörü).
3. `dist/`'i `rsync` ile sunucudaki klasöre kopyalar. Değişmeyen dosyaları tekrar göndermez.
4. Sonunda sitenin adresini yazar.

Siteyi yenile (gerekirse `Ctrl+Shift+R`). Değişiklik orada olmalı.

> `sync.sh` bilgisayarındaki **o anki** hali yayınlar; commit'lenmemiş değişiklikler de gider.

## Otomatik yayınlama (commit = yayın)

`.env`'de `DEPLOY_HOST` doluysa, `master` dalına yaptığın **her commit** arka planda otomatik
yayınlanır (`.hooks/post-commit`). Commit hemen biter, yayın arkada 1-2 dakika sürer. Takip etmek için:

```bash
tail -f .deploy.log
```

`deployed abc1234` yazınca yayında. `DEPLOY FAILED` görürsen logu Claude'a göster.

Otomatik yayını kapatmak istersen `.env`'deki `DEPLOY_HOST=` satırını boşalt. O zaman sadece elle
`./sync.sh` ile yayınlanır.

## Sürüm numarası

Her commit'te `package.json`'daki sürümün son hanesi `master`'daki commit sayısına eşitlenir
(`.hooks/pre-commit`), ör. `0.1.37`. İlk iki haneyi (`0.1`) büyük bir değişiklikte elle artırabilirsin.
Android'in Play Store sürüm kodu da bu sayıdan gelir.

## Sorun çıkarsa

| Belirti | Muhtemel neden |
|---|---|
| `Permission denied (publickey)` | SSH anahtarı / `~/.ssh/config` sorunlu, `03`'ün 4. adımına bak |
| `rsync: command not found` | Bilgisayarında rsync yok: `sudo apt install rsync` |
| Site açılıyor ama boş/eski | Tarayıcı önbelleği: `Ctrl+Shift+R`. Olmazsa `ls ~/site` ile sunucuda dosyalara bak |
| `/hesap` gibi sayfalar yenileyince 404 | nginx ayarı eksik, `server/setup-server.sh`'ı tekrar çalıştır |
| Giriş linki localhost'a gidiyor | Supabase **URL Configuration** ayarı (`02-supabase.md` 5. adım) |
