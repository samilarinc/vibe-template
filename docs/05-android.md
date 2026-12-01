# 5. Android (isteğe bağlı)

Aynı kod telefonda gerçek bir uygulama olarak da çalışır. Üç seviye var, kolaydan zora.

## Seviye 1: Expo Go ile telefonda dene (5 dakika)

1. Telefona Play Store'dan **Expo Go** uygulamasını kur.
2. Bilgisayarda `npm start` çalıştır. Terminalde bir QR kod çıkar.
3. Telefon ve bilgisayar **aynı Wi-Fi'de** olmalı. Expo Go'yu açıp QR'ı okut.

Kodda yaptığın değişiklik telefonda anında görünür. Bağlanamazsa `npx expo start --tunnel` dene.

> Expo Go'nun sürümü projedeki Expo sürümüyle uyuşmazsa uyarı verir. O zaman bu yöntem yerine
> Seviye 2'yi kullan.

## Seviye 2: Kendi APK'n (Android Studio gerekir)

1. **Android Studio**'yu kur: https://developer.android.com/studio. İlk açılışta SDK'yı indirir.
   (Windows'ta Android Studio'yu Windows'a kur; WSL'den telefona erişmek ekstra ayar ister.
   Bu adımda takılırsan Claude'a sor.)
2. Telefonda **Geliştirici seçenekleri** → **USB hata ayıklama**'yı aç
   (Ayarlar → Telefon hakkında → Yapım numarasına 7 kez dokun), telefonu USB ile bağla.
3. `./run_android.sh debug`. İlk build 5-15 dakika sürer, sonra uygulama telefona kurulur.

## Seviye 3: Google Play Store'a yükleme

1. **Google Play Console** geliştirici hesabı: https://play.google.com/console (tek seferlik 25$).
   Yeni kişisel hesaplarda yayından önce 12 kişiyle 14 günlük kapalı test şartı var.
2. `app.config.js`'deki `ANDROID_PACKAGE`'ı kendine özgü yap (ör. `com.adsoyad.uygulamam`).
   **Play'e ilk yüklemeden sonra bu ad bir daha değişemez.**
3. İmza anahtarı (keystore) oluştur, proje klasöründe:
   ```bash
   keytool -genkeypair -v -storetype PKCS12 -keystore release.keystore -alias release -keyalg RSA -keysize 2048 -validity 10000
   ```
   Sorduğu şifreyi `.env`'e yaz:
   ```
   MYAPP_RELEASE_STORE_FILE=release.keystore
   MYAPP_RELEASE_KEY_ALIAS=release
   MYAPP_RELEASE_STORE_PASSWORD=<şifre>
   MYAPP_RELEASE_KEY_PASSWORD=<şifre>
   ```
4. **`release.keystore` dosyasını ve şifreyi yedekle** (ör. Google Drive'da özel bir klasör).
   **Kaybedersen uygulamanı Play'de bir daha güncelleyemezsin.** Git'e girmez (`.gitignore`'da).
5. `./build_aab.sh` → çıkan `app-release.aab` dosyasını Play Console'da yeni sürüm olarak yükle.
