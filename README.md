# Vibe Template

Claude ile uygulama yapmak için hazır başlangıç projesi. Aynı kod **web sitesi** ve
**Android uygulaması** olarak çalışır. Kullanıcı girişi ve veriler **Supabase**'de, web sitesi
senin **ücretsiz Oracle Cloud sunucunda** yayınlanır.

İçinde hazır olarak gelenler:
- Aydınlık / karanlık tema
- E-posta (ve isteğe bağlı Google) ile giriş
- Supabase'e kayıt yapan örnek bir "Notlarım" ekranı
- Tek komutla yayınlama

## Rehberler — sırayla

| | Ne | Süre |
|---|---|---|
| 1 | [Bilgisayar kurulumu](docs/01-bilgisayar-kurulumu.md): Node, git, VS Code, Claude Code, projeyi çalıştırma | 30-60 dk |
| 2 | [Supabase](docs/02-supabase.md): veritabanı ve giriş | 15 dk |
| 3 | [Oracle Cloud sunucu](docs/03-oracle-sunucu.md): hesap, ücretsiz Ubuntu sunucu, SSH, alan adı, HTTPS | ~1 saat |
| 4 | [Yayınlama](docs/04-yayinlama.md): siteyi canlıya almak | 5 dk |
| 5 | [Android](docs/05-android.md) (isteğe bağlı): telefonda deneme, Play Store | — |
| 6 | [Claude ile çalışmak](docs/06-claude-ile-calismak.md): nasıl istek yazılır, git, dikkat edilecekler | okuma |

## Kısa yol (kurulum bittikten sonra)

```bash
./setup.sh       # ilk sefer
npm run web      # http://localhost:8081
claude           # ikinci terminalde: ne istediğini anlat
./sync.sh        # yayınla (ya da master'a commit at, otomatik yayınlanır)
```

## Teknik özet

Expo + React Native (+ react-native-web), TypeScript, React Navigation, i18next, Supabase,
[msarinc-common](https://github.com/samilarinc/msarinc-common) (submodule). Web build'i
`expo export` ile alınır, `rsync` ile nginx'in servis ettiği klasöre kopyalanır. Ayrıntılar `CLAUDE.md`'de.
