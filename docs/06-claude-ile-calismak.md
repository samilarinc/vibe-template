# 6. Claude ile çalışmak (vibe coding)

Kod yazmayı bilmen gerekmiyor. Ne istediğini anlatırsın, Claude yazar, sen tarayıcıda bakıp
"oldu / olmadı" dersin. Bu projede `CLAUDE.md` dosyası var; Claude projeyi ve kuralları oradan
öğreniyor. O dosyayı silme.

## Günlük akış

1. Terminal 1: `npm run web` (uygulama http://localhost:8081'de açık kalsın).
2. Terminal 2: proje klasöründe `claude`.
3. Ne istediğini yaz. Değişiklik kaydedilince tarayıcı kendiliğinden yenilenir.
4. Beğendiysen: **"commit'le"** de. Claude değişikliği git'e kaydeder; `DEPLOY_HOST` doluysa site
   de otomatik güncellenir.
5. Beğenmediysen: "geri al" ya da "son commit'e dön" de.

## İyi istek nasıl yazılır?

| Zayıf | Güçlü |
|---|---|
| "Güzel bir ana sayfa yap" | "Ana sayfanın en üstüne büyük bir başlık ve altına 3 kart koy: Tarifler, Favoriler, Ayarlar. Kartlar telefonda alt alta, bilgisayarda yan yana dursun." |
| "Hata var düzelt" | "Notlar sayfasında Ekle'ye basınca kırmızı 'permission denied' yazısı çıkıyor." (+ ekran görüntüsü) |
| "Kullanıcılar ürün ekleyebilsin" | "Giriş yapan herkes ürün ekleyebilsin: ad, fiyat, fotoğraf. Herkes tüm ürünleri görsün ama sadece kendi eklediğini silebilsin." |

İpuçları:
- **Bir seferde bir iş.** Büyük bir özelliği adım adım iste, her adımı dene, çalışıyorsa commit'le.
- **Ekran görüntüsü yapıştır.** Claude Code'a görüntüyü sürükleyip bırakabilir ya da yapıştırabilirsin.
- **Hata mesajını aynen kopyala.** Tarayıcıda `F12` → **Console** sekmesindeki kırmızı yazılar çok işe yarar.
- Büyük işlerde önce **plan** iste: "önce nasıl yapacağını anlat, kod yazma". `Shift+Tab` ile plan moduna geçebilirsin.
- Konu tamamen değişince `/clear` yaz; Claude eski konuşmayı unutur ve daha net çalışır.
- Anlamadığın bir şey olursa sor: "bunu teknik olmayan birine anlatır gibi açıkla".

## Git = kayıt noktaları

Git, oyunlardaki "kayıt noktası" gibidir. Her commit bir kayıt noktası. Bir şey bozulursa en son
çalışan noktaya dönebilirsin. Ne kadar sık commit'lersen o kadar güvendesin.

- "Son commit'ten beri ne değişti?" → Claude `git diff`'e bakıp anlatır.
- "Her şeyi son commit'e geri al" → çalışmayan denemeleri silmek için.
- "GitHub'a gönder" (push) → kodun yedeği GitHub'da da durur.

## Claude'un yapamadıkları (senin yapman gerekenler)

- **Supabase SQL Editor'da SQL çalıştırmak.** Claude yeni tablo için `supabase/migrations/` altına
  dosya yazar, sen kopyalayıp çalıştırırsın (`02-supabase.md`).
- **Web sitelerinde hesap açmak, kart girmek, şifre belirlemek** (Oracle, Supabase, Google, Play Console).
- **Şifreleri ve anahtarları** `.env` dosyasına sen yazarsın. Claude'a şifre yapıştırma; gerekirse
  "`.env`'e yazdım" demen yeter.

## Dikkat

- `.env`, `*.keystore` ve şifreler asla git'e girmez. Claude'un bunları commit'lediğini görürsen durdur.
- `msarinc-common/` klasörü başka birinin ortak kütüphanesi. İçini değiştirme. Orada bir şey lazımsa
  uygulama tarafında çöz ya da kütüphanenin sahibine sor.
- Claude bir komut çalıştırmadan önce izin ister. Ne yaptığını anlamadıysan "bu komut ne yapıyor?" diye sor.
