# Proje: Vibe Template

Expo / React Native ile yazılmış bir uygulama iskeleti. Aynı kod web'de (asıl hedef) ve Android'de
çalışır. Veri ve giriş Supabase'de, web sürümü kullanıcının kendi Oracle Cloud sunucusunda (nginx)
yayınlanır.

## Kiminle çalışıyorsun — önce bunu oku

Bu projenin sahibi **yazılımcı değil**. Kodu sen yazıyorsun, o tarayıcıda bakıp karar veriyor.
Bu yüzden:

- **Türkçe ve sade konuş.** Teknik terim kullanman gerekirse bir cümleyle ne olduğunu açıkla.
  Kod parçası göstermek yerine "ne değişti, ekranda ne göreceksin" anlat.
- **İşi kendin yap.** Komutları sen çalıştır, dosyaları sen düzenle. Kullanıcıya "şu dosyayı aç,
  şu satırı değiştir" deme; sadece senin yapamadığın işleri iste (aşağıda).
- **Teknik seçimi ona bırakma.** Makul bir varsayılan seç, ne seçtiğini bir cümleyle söyle. Sadece
  ürünle ilgili kararları sor (ne görünsün, kim ne yapabilsin).
- **Küçük adımlarla ilerle.** Her değişiklikten sonra `npm run typecheck` çalıştır, sonra
  kullanıcıya tarayıcıda (http://localhost:8081) neye bakacağını söyle. Çalıştığını onaylayınca
  commit öner.
- **Emin olmadığın bir şeyi "oldu" diye bildirme.** Tip kontrolü ya da build başarısızsa söyle.
- Geri dönüşü zor işlerden önce (veri silen SQL, `git reset`, `--force`, sunucuda `rm`) ne
  olacağını açıkla ve onay al.

### Senin yapamadıkların (kullanıcıdan iste, adım adım tarif et)

- Supabase SQL Editor'da migration çalıştırmak (`docs/02-supabase.md` 3. adım).
- Supabase / Oracle / Google / Play Console panellerinde ayar yapmak, hesap açmak.
- `.env`'e şifre ve anahtar yazmak. Kullanıcıdan şifreyi sohbete yapıştırmasını **isteme**;
  hangi satıra ne yazacağını söyle.

## Komutlar

```
./setup.sh           # ilk kurulum: submodule + msarinc-common build + npm install + .env
npm run web          # geliştirme sunucusu, http://localhost:8081 (kullanıcının açık tuttuğu terminal)
npm run typecheck    # tip kontrolü — her değişiklikten sonra
npm run build:web    # web build -> dist/
./sync.sh            # typecheck + build + rsync ile sunucuya (npm run deploy)
./run_android.sh debug|release   # Android build + USB'deki telefona kur
./build_aab.sh       # Play Store için imzalı .aab
```

## Dizin yapısı

```
App.tsx                  — kök: ThemeProvider (msarinc-common) > AuthProvider > AppNavigator
app.config.js            — uygulama adı, slug, Android paket adı (en üstteki 3 sabit), imza plugin'i
src/
  navigation/types.ts    — ekran listesi ve parametreleri
  navigation/AppNavigator.tsx — ekranların kaydı ve web adresleri (linking: Notes -> /notlar)
  screens/               — her ekran bir dosya (HomeScreen, NotesScreen, AccountScreen)
  components/            — ortak parçalar: TopBar, Screen (kaydırılan sayfa gövdesi), Button, TextField
  contexts/AuthContext.tsx — giriş yapmış kullanıcı (useAuth())
  services/              — Supabase ile konuşan her şey: supabase.ts (tek client), auth.ts, notes.ts
  types/                 — paylaşılan tipler
  theme/palettes.json    — TÜM renkler burada (light / dark / lights-out)
  locales/tr.json        — ekrandaki TÜM yazılar burada
  i18n.ts
supabase/migrations/     — veritabanı şeması, sıralı SQL dosyaları (0001_notes.sql, ...)
server/setup-server.sh   — Oracle Ubuntu sunucusunu bir kerede kuran script (nginx, https, firewall)
docs/                    — kullanıcıya yönelik adım adım rehberler (01-06)
msarinc-common/          — git submodule: ortak tema, arayüz, Supabase yardımcıları. DEĞİŞTİRME.
.hooks/                  — pre-commit (sürüm numarası), post-commit (master'da otomatik deploy)
```

## Kurallar

- **Yazılar `src/locales/tr.json`'da**, ekranda `t('anahtar')` ile kullanılır. Koda Türkçe metin gömme.
- **Renkler `useTheme().colors`'tan** gelir (`primary`, `text`, `textMuted`, `surface`, `border`,
  `background`, `danger`, `white`). Koda `#hex` renk yazma; yeni renk gerekiyorsa
  `palettes.json`'un üç temasına da ekle. Boşluk ve köşe için `SPACING` / `RADIUS` (`@msarinc/ui`).
- Stiller dosyanın sonunda `getStyles(colors)` + `StyleSheet.create` ile (mevcut ekranlara bak).
- İkonlar `lucide-react-native`'den.
- Sadece React Native bileşenleri (`View`, `Text`, `Pressable`...) kullan; `div` gibi HTML etiketleri
  Android'de çalışmaz. Sadece web'de çalışan bir şey gerekiyorsa `Platform.OS === 'web'` ile ayır.
- Sayfa düzeni hem telefonda (dar) hem bilgisayarda (geniş) düzgün görünmeli; `Screen` bileşeni
  içeriği 720px'te ortalar.
- Import'larda `@/` = `src/`.
- Kod yorumları ve commit mesajları İngilizce; kullanıcıyla konuşma ve ekrandaki yazılar Türkçe.
- Yeni npm paketi gerekiyorsa `npx expo install <paket>` (Expo'ya uygun sürümü seçer).
  Native modül isteyen paketler Expo Go'da çalışmayabilir; eklemeden önce kullanıcıya söyle.

### Yeni ekran eklemek

1. `src/screens/XScreen.tsx` (NotesScreen'i örnek al).
2. `navigation/types.ts`'e ekran adı, `AppNavigator.tsx`'te `Stack.Screen` ve `linking` adresi
   (Türkçe, küçük harf, ör. `ayarlar`).
3. Başlık ve yazılar `tr.json`'a.
4. Ana sayfadan ya da ilgili yerden bir link/kart.

### Veritabanı (Supabase)

- Şema değişikliği = `supabase/migrations/` altına **yeni** sıralı dosya (`0002_products.sql`).
  Eski migration dosyalarını değiştirme; kullanıcı onları zaten çalıştırdı.
- **Her yeni tabloda RLS aç ve policy yaz** (`0001_notes.sql` örneği). RLS'siz tablo ya hiç
  erişilemez ya da herkese açık olur. Kimin neyi okuyup yazabileceğini kullanıcıya sade dille
  doğrula.
- Sahiplik sütunu `user_id uuid not null default auth.uid()`; uygulama göndermez.
- Migration'ı yazdıktan sonra kullanıcıya: "Supabase → SQL Editor → New query, `supabase/migrations/000X_....sql`
  dosyasının tamamını yapıştır → Run" de ve çalıştırdığını onaylamasını bekle.
- Veri erişimi `src/services/<konu>.ts`'de fonksiyonlar halinde; ekranlar Supabase'i doğrudan çağırmaz.
- Uygulamada sadece `anon`/`publishable` anahtar olur. `service_role` anahtarı asla kodda ya da git'te olmaz.
- Dosya/fotoğraf yükleme için Supabase Storage: `@msarinc/supabase`'teki `uploadImage` / `deleteImage`.

### Git ve yayınlama

- Varsayılan dal `master`. `master`'a her commit, `.env`'de `DEPLOY_HOST` doluysa siteyi arka planda
  yayınlar (`.hooks/post-commit` -> `sync.sh`, log: `.deploy.log`). Yani **commit = canlıya çıkmak**;
  çalışmayan kodu commit'leme, commit'ten önce `npm run typecheck`.
- `pre-commit` hook'u `package.json` sürümünün son hanesini commit sayısına eşitler ve
  `package.json`'u commit'e ekler. Bu normal.
- `.env`, `*.keystore`, `credentials/` asla commit'lenmez (`.gitignore`'da). `git add -A` öncesi
  `git status` ile kontrol et.
- Commit mesajı kısa, İngilizce, ne değiştiğini söyler ("Add product list screen").

## Projeyi yeniden adlandırma

Template'ten yeni proje açılınca (kullanıcı "projenin adı X olsun" der):
1. `app.config.js`: `APP_NAME`, `SLUG` (küçük harf-tire), `ANDROID_PACKAGE` (`com.<ad>.<uygulama>`).
2. `package.json` `name` = slug; `src/locales/tr.json` `app.name`.
3. Bu dosyanın başlığı ve ilk paragrafı; `README.md` başlığı.
4. İstersen `src/theme/palettes.json`'da `primary` (marka rengi) ve `assets/` ikonları.
5. Kullanıcıya Supabase Redirect URLs'e `<slug>://**` eklemesini hatırlat.

## msarinc-common

Ortak tema/arayüz kütüphanesi, git submodule (`https://github.com/samilarinc/msarinc-common`).
Paketler `dist/`'ten kullanılır; ilk kurulumda ya da submodule güncellenince `npm run common:build`.
Kullanılanlar: `@msarinc/ui` (ThemeProvider, useTheme, ThemeToggle, HeaderNavButtons, SPACING, RADIUS...),
`@msarinc/supabase` (client, giriş, storage), `@msarinc/i18n-common` (ortak çeviriler, `common:` namespace).
Kütüphanenin kendi `node_modules`'u var; `metro.config.js` tek React/React Native kopyası kullanılsın
diye onları engelliyor. Yeni bir ortak bağımlılık eklenirse aynı listeye eklenmeli.
**Submodule içinde değişiklik yapma**; lazım olan şeyi uygulama tarafında çöz.

## Sunucu

Kurulum `docs/03-oracle-sunucu.md` ve `server/setup-server.sh`. Sunucu Oracle Cloud Always Free,
Ubuntu 24.04, kullanıcı `ubuntu`, SSH takma adı `.env`'deki `DEPLOY_HOST`. Site `DEPLOY_PATH`
klasöründen nginx ile servis edilir, HTTPS certbot ile. nginx ayarı `/etc/nginx/sites-available/<klasör>`,
bilinmeyen yolları `index.html`'e yönlendirir (web adresleri uygulama içinde çözülür).
Sunucuda komut çalıştırman gerekirse `ssh <DEPLOY_HOST> '...'` ile, ne yaptığını önce söyleyerek.
