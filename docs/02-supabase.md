# 2. Supabase (veritabanı ve giriş)

Supabase, uygulamanın verilerini (notlar, kullanıcılar, fotoğraflar...) tutan hazır bir arka uç
servisi. Ücretsiz planı küçük projeler için yeter. Kendi sunucuna veritabanı kurman gerekmez.

## 1. Hesap ve proje

1. https://supabase.com → **Start your project** → GitHub hesabınla giriş yap.
2. **New project**:
   - Name: projenin adı.
   - **Database Password**: *Generate a password* → kopyala ve **bir yere kaydet** (şifre
     yöneticisi, Google Drive'da gizli bir doküman...). Uygulama bu şifreyi kullanmaz, ama sonra lazım olabilir.
   - Region: **Central EU (Frankfurt)** (Türkiye'ye en yakın).
   - Plan: Free.
3. **Create new project**. Hazırlanması 1-2 dakika sürer.

## 2. Anahtarları `.env`'e yaz

1. Sol menü → **Project Settings** (dişli simgesi) → **API Keys** (veya *Data API*).
2. **Project URL** (`https://xxxx.supabase.co`) → `.env`'deki `EXPO_PUBLIC_SUPABASE_URL=` satırına.
3. **anon / public** anahtarı (ya da yeni arayüzde **publishable key**, `sb_publishable_...`) →
   `EXPO_PUBLIC_SUPABASE_ANON_KEY=` satırına.

> Bu anahtar herkese açık olabilir, sitenin içinde zaten görünür. Verileri koruyan şey
> veritabanındaki **RLS kuralları** (aşağıda). **`service_role` / `secret` anahtarını ise asla
> uygulamaya ya da git'e koyma**: o anahtar bütün kuralları atlar.

`.env`'i değiştirdikten sonra çalışan `npm run web`'i durdurup (`Ctrl+C`) tekrar başlat.

## 3. Tabloları oluştur

Örnek "Notlarım" ekranı `notes` tablosunu kullanır. Oluşturmak için:

1. Sol menü → **SQL Editor** → **New query**.
2. Projedeki `supabase/migrations/0001_notes.sql` dosyasının **tamamını** kopyala, yapıştır.
3. **Run**. "Success. No rows returned" görmelisin.

İleride Claude yeni tablo eklediğinde `supabase/migrations/` altına `0002_...sql` gibi yeni bir
dosya yazar ve sana bunu SQL Editor'da çalıştırmanı söyler. **Her dosya bir kez ve sırayla**
çalıştırılır. Hangisini çalıştırdığını unutma; en kolayı her çalıştırdıktan sonra Claude'a
"0002'yi çalıştırdım" demek.

## 4. E-posta ile giriş

Varsayılan olarak açıktır: uygulamada e-postanı yazınca bir giriş linki gelir, linke tıklayınca
giriş yapmış olursun. Hesabı olmayan biri ilk girişte otomatik hesap açar.

> Ücretsiz planda Supabase saatte sadece birkaç giriş e-postası gönderir. Denerken "rate limit"
> hatası alırsan biraz bekle. Gerçek kullanıcılar için **Authentication → Emails → SMTP Settings**
> altından kendi e-posta servisini (ör. Resend, Brevo) bağlayabilirsin.

## 5. Giriş linklerinin dönüş adresleri (ÖNEMLİ)

Linke tıklayınca kullanıcının hangi siteye döneceğini Supabase'e söylemen lazım:

1. **Authentication** → **URL Configuration**.
2. **Site URL**: sitenin adresi, ör. `https://130-61-12-34.sslip.io` (sunucu henüz yoksa
   `http://localhost:8081`).
3. **Redirect URLs** → **Add URL**, şunların hepsini ekle (kendi adreslerinle):
   - `http://localhost:8081/**` (bilgisayarında denerken)
   - `https://130-61-12-34.sslip.io/**` (yayındaki site)
   - `vibe-template://**` (Android uygulaması; `vibe-template` yerine `app.config.js`'deki `SLUG`)

## 6. (İsteğe bağlı) Google ile giriş

Biraz uğraştırır, e-posta ile giriş yeterliyse atla.

1. https://console.cloud.google.com → yeni proje oluştur.
2. **APIs & Services → OAuth consent screen**: External, uygulama adı, e-postan. Kaydet.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID**:
   - Application type: **Web application**.
   - Authorized redirect URIs: Supabase'de **Authentication → Sign In / Providers → Google**
     sayfasında yazan **Callback URL** (`https://xxxx.supabase.co/auth/v1/callback`).
4. Çıkan **Client ID** ve **Client Secret**'ı Supabase'de aynı Google sayfasına yapıştır,
   **Enable**, **Save**.

## Bilmen gerekenler

- **1 hafta hiç kullanılmayan ücretsiz projeler duraklatılır.** Supabase e-posta atar.
  Dashboard'dan **Restore project** ile geri açılır, veri kaybolmaz.
- Ücretsiz plan: 500 MB veritabanı, 1 GB dosya depolama, 2 aktif proje.
- Verilere bakmak/elle düzeltmek için: **Table Editor**.
