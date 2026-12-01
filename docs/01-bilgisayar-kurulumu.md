# 1. Bilgisayar kurulumu

Bir kere yapılır. Sonunda bilgisayarında Node.js, git, VS Code ve Claude Code olacak, proje de
`http://localhost:8081` adresinde çalışacak.

> **Terminal** = komut yazdığın siyah pencere. Bu rehberdeki `kod kutularını` oraya kopyalayıp
> Enter'a basarsın. Bir komut hata verirse çıktının tamamını Claude'a (ya da kurulum bitmediyse
> claude.ai'ye) yapıştır.

## Windows

Projedeki script'ler Linux komutlarıyla yazıldı. Windows'ta bunları **WSL** (Windows içinde
çalışan Ubuntu) ile çalıştıracağız.

1. Başlat menüsünde **PowerShell**'e sağ tıkla → **Yönetici olarak çalıştır**:
   ```powershell
   wsl --install -d Ubuntu-24.04
   ```
2. Bilgisayarı yeniden başlat. Açılınca **Ubuntu** penceresi açılır (açılmazsa Başlat → "Ubuntu").
   Bir kullanıcı adı ve şifre belirle. Bu şifre `sudo` komutlarında sorulur.
3. Bundan sonra **tüm komutları bu Ubuntu penceresinde** yazacaksın. Aşağıdaki "Linux" adımlarına geç.
4. VS Code'u Windows'a kur: https://code.visualstudio.com. Açıp sol menüdeki Extensions'tan
   **WSL** eklentisini kur. Projeyi açmak için Ubuntu terminalinde proje klasöründe `code .` yaz.

> Projeyi Windows klasörlerine (`/mnt/c/...`) değil, Ubuntu'nun kendi ev klasörüne (`~/`) koy.
> Yoksa her şey çok yavaş çalışır.

## macOS

1. **Terminal** uygulamasını aç (Cmd+Boşluk → "Terminal").
2. Geliştirici araçlarını kur (git dahil): `xcode-select --install`
3. VS Code: https://code.visualstudio.com
4. Aşağıdaki "Node.js" adımından devam et.

## Linux (ve WSL'deki Ubuntu)

```bash
sudo apt update && sudo apt install -y git curl rsync build-essential
```

## Node.js (her sistemde)

Node'u **nvm** ile kur. Böylece `sudo` gerekmez ve sürüm değiştirmek kolay olur:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash
```

Terminali kapatıp yeniden aç, sonra:

```bash
nvm install --lts
node -v    # v22 ya da üstü bir sürüm yazmalı
```

## Git kimliğin

```bash
git config --global user.name "Adın Soyadın"
git config --global user.email "epostan@example.com"
```

## GitHub

1. https://github.com adresinde hesap aç.
2. GitHub CLI'ı kur: https://cli.github.com (Ubuntu/WSL: `sudo apt install gh`, macOS: `brew install gh`).
3. `gh auth login` → GitHub.com → HTTPS → "Login with a web browser". Ekranda çıkan kodu tarayıcıya gir.

## Claude Code

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Terminali yeniden aç, `claude` yaz. İlk açılışta Claude hesabınla (Pro veya Max abonelik) giriş yaptırır.

## Projeyi al ve çalıştır

1. Template'i kendi hesabına kopyala. Sana verilen GitHub linkinde **Use this template** →
   **Create a new repository** (Private seç) yap. Ya da Claude'a "bu template'ten yeni proje aç" de.
2. Kendi reponu bilgisayarına indir (`KULLANICI/PROJE` yerine kendi adlarını yaz):
   ```bash
   cd ~
   gh repo clone KULLANICI/PROJE
   cd PROJE
   ```
3. Kurulum script'i (ortak kütüphaneyi indirir, paketleri kurar, `.env` dosyasını oluşturur):
   ```bash
   ./setup.sh
   ```
4. Çalıştır:
   ```bash
   npm run web
   ```
   Tarayıcıda http://localhost:8081 açılır. Durdurmak için terminalde `Ctrl+C`.

Supabase değerleri girilmeden de uygulama açılır, ama giriş ve notlar çalışmaz. Sırada
`02-supabase.md` var.

5. Claude ile çalışmak için **ikinci bir terminal** aç (ilki `npm run web` ile meşgul), proje
   klasörüne gir ve `claude` yaz. Nasıl çalışılacağı `06-claude-ile-calismak.md`'de.
