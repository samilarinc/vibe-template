# 3. Oracle Cloud'da ücretsiz sunucu

Bu rehberin sonunda internette sürekli açık duran, **ücretsiz** bir Ubuntu sunucun olacak ve
uygulaman `https://...` adresinde yayında olacak. Toplam süre yaklaşık 1 saat; çoğu bekleme.

> **Kelimeler**
> - **Sunucu**: internette 7/24 açık duran bir bilgisayar. Senin siten orada durur.
> - **SSH**: kendi bilgisayarından o sunucuya güvenli bağlanıp komut yazmanı sağlayan yöntem.
> - **SSH anahtarı**: şifre yerine kullanılan bir dosya çifti. *Özel anahtar* (`id_ed25519`) senin
>   bilgisayarında kalır, **kimseye verilmez**. *Açık anahtar* (`id_ed25519.pub`) sunucuya verilir.
> - **IP adresi**: sunucunun internetteki numarası, ör. `130.61.12.34`.

Oracle'ın ekranları sık değişir. Buradaki menü adları biraz farklıysa sayfadaki arama kutusuna
(üstte) aradığın şeyin adını yaz, ör. "Instances".

---

## 1. Oracle Cloud hesabı aç

1. https://www.oracle.com/cloud/free/ adresine git, **Start for free** butonuna bas.
2. Ülke: **Turkey**, ad-soyad, e-posta. E-postana gelen linke tıkla.
3. Şifre belirle. **Cloud Account Name** sorulacak: küçük harfle kısa bir ad yaz (ör. `ahmetcloud`).
   Giriş yaparken bunu soracak, bir yere not et.
4. **Home Region** (ana bölge) seç. **Bu seçim sonradan değişmez** ve ücretsiz sunucular sadece
   bu bölgede açılabilir. Türkiye'ye yakın olanlardan birini seç:
   - `Germany Central (Frankfurt)`, `Netherlands Northwest (Amsterdam)`,
     `Italy Northwest (Milan)` veya `France South (Marseille)`.
   - Frankfurt popüler olduğu için bazen "kapasite yok" hatası verir; Amsterdam veya Milan daha
     rahat olabilir.
5. Adres ve telefon bilgileri, ardından **kart doğrulaması**. Kredi kartı ya da banka kartı
   istenir; kartından küçük bir tutar çekilip geri iade edilir. **Para harcanmaz**. Sanal ve ön
   ödemeli kartlar çoğu zaman kabul edilmez. Kart reddedilirse başka bir kartla dene.
6. Hesabın hazırlanması 5-15 dakika sürer, sonra "Your account is ready" e-postası gelir.
7. https://cloud.oracle.com adresinden giriş yap (Cloud Account Name + e-posta + şifre).
   İki adımlı doğrulama (telefonda Oracle Mobile Authenticator) kurmanı isteyebilir. Kur, hesabını korur.

> **Ücretsiz neler var (Always Free)?** ARM işlemcili (Ampere A1) sunucular için toplam 4 işlemci
> çekirdeği + 24 GB RAM, 200 GB disk, ayda 10 TB internet trafiği. Bir web sitesi için fazlasıyla
> yeter. İlk 30 gün ayrıca 300$ deneme kredisi verilir, bitince ücretsiz olanlar çalışmaya devam eder.

---

## 2. Bilgisayarında SSH anahtarı oluştur

Kendi bilgisayarında terminali aç (Windows'ta Ubuntu/WSL terminali, bkz. `01-bilgisayar-kurulumu.md`):

```bash
ssh-keygen -t ed25519 -C "oracle-sunucum"
```

- "Enter file in which to save the key" sorusunda **Enter**'a bas (varsayılan yer).
- "passphrase" sorusunda istersen şifre koy, istemezsen iki kere Enter.

Açık anahtarı ekrana yazdır ve **tamamını** kopyala (`ssh-ed25519 AAAA...` diye başlayan tek satır):

```bash
cat ~/.ssh/id_ed25519.pub
```

> Zaten `~/.ssh/id_ed25519` varsa yenisini oluşturma ("Overwrite?" sorusuna `n`), olanı kullan.

---

## 3. Sunucuyu (instance) oluştur

1. Sol üstteki menü (☰) → **Compute** → **Instances** → **Create instance**.
2. **Name**: ör. `sunucum`.
3. **Placement**: olduğu gibi bırak.
4. **Image and shape** bölümü:
   - **Image** → *Change image* → **Ubuntu** → **Canonical Ubuntu 24.04** (adında "Minimal"
     geçmeyeni) → *Select image*.
   - **Shape** → *Change shape* → **Ampere** → **VM.Standard.A1.Flex**.
     OCPU: **2**, Memory: **12 GB** (ücretsiz sınır 4 OCPU / 24 GB, istersen hepsini ver).
     Yanında "Always Free-eligible" yazdığını kontrol et.
5. **Networking**:
   - "Create new virtual cloud network" ve "Create new public subnet" seçili kalsın.
   - **Automatically assign public IPv4 address** açık olsun (ÖNEMLİ).
6. **Add SSH keys** → **Paste public keys** → 2. adımda kopyaladığın satırı yapıştır.
   (Oracle'ın "Generate a key pair for me" seçeneğini kullanma, kendi anahtarın daha kolay.)
7. **Boot volume**: dokunma (varsayılan ~47-50 GB, ücretsiz).
8. **Create**. 1-2 dakikada durum turuncu "Provisioning"den yeşil **Running**'e döner.
9. Sayfadaki **Public IP address** değerini not et (ör. `130.61.12.34`).

### "Out of capacity" hatası alırsan

ARM sunucular ücretsiz olduğu için bazen o bölgede yer kalmıyor. Sırayla dene:
- Placement'ta başka bir **Availability Domain** (AD-2, AD-3) seç.
- Daha küçük iste: 1 OCPU / 6 GB.
- Birkaç saat sonra tekrar dene (gece saatleri genelde daha rahat).
- Ya da 9. adımdaki "Pay As You Go" yükseltmesini yap. Kapasite sorunu çoğu zaman biter.
- Son çare: Shape'te **AMD → VM.Standard.E2.1.Micro** (1 GB RAM, ücretsiz). Statik site
  için yeter.

---

## 4. Sunucuya bağlan

Bilgisayarında SSH için bir kısayol tanımla. `~/.ssh/config` dosyasını aç:

```bash
nano ~/.ssh/config
```

İçine şunu ekle (IP'yi kendininkiyle değiştir), sonra `Ctrl+O`, `Enter`, `Ctrl+X` ile kaydedip çık:

```
Host sunucum
    HostName 130.61.12.34
    User ubuntu
    IdentityFile ~/.ssh/id_ed25519
```

Bağlan:

```bash
ssh sunucum
```

İlk seferde "Are you sure you want to continue connecting?" diye sorar: `yes` yaz.
`ubuntu@sunucum:~$` gibi bir satır görüyorsan sunucunun içindesin. Çıkmak için `exit` yaz.

> Bağlanamıyorsan: IP doğru mu? Sunucu "Running" mi? Anahtarı 3. adımda doğru yapıştırdın mı?
> `ssh -v sunucum` çıktısını Claude'a yapıştır, sorunu bulsun.

---

## 5. Alan adı (domain)

Sitenin bir adı olmalı. İki seçenek var:

**A) Alan adın yoksa (ücretsiz, hemen çalışır):** [sslip.io](https://sslip.io) hizmetini kullan.
IP'deki noktaları tireye çevir, sonuna `.sslip.io` ekle:
`130.61.12.34` → **`130-61-12-34.sslip.io`**. Başka hiçbir şey yapman gerekmez.

**B) Kendi alan adın varsa** (ör. `benimsitem.com`): alan adını aldığın yerin (GoDaddy,
Natro, İsimtescil, Cloudflare...) **DNS** ayarlarına gir ve bir **A kaydı** ekle:

| Tür | Ad (Host) | Değer | TTL |
|---|---|---|---|
| A | `@` (ana alan için) veya `uygulama` (uygulama.benimsitem.com için) | `130.61.12.34` | varsayılan |

Kaydın yayılması 5 dakika ile birkaç saat arası sürer. Kontrol: `ping benimsitem.com` sunucunun
IP'sini göstermeli. Cloudflare kullanıyorsan bulut simgesini gri ("DNS only") yap.

---

## 6. Oracle güvenlik duvarında 80 ve 443'ü aç

Oracle, sunucuya dışarıdan sadece SSH (22) ile girilmesine izin verir. Web sitesi için 80 (http) ve
443 (https) kapılarını açman lazım:

1. Instance sayfasında **Networking** sekmesi (ya da *Primary VNIC* bölümü) → **Subnet** linkine tıkla.
2. **Security** (veya *Security Lists*) → **Default Security List for ...** → **Security rules**
   (veya *Ingress Rules*) → **Add Ingress Rules**.
3. Birinci kural:
   - Source CIDR: `0.0.0.0/0`
   - IP Protocol: `TCP`
   - Destination Port Range: `80`
4. **+ Another Ingress Rule**, ikinci kural aynısı ama Destination Port Range: `443`.
5. **Add Ingress Rules**.

(Sunucunun kendi içindeki güvenlik duvarını bir sonraki adımdaki script açıyor.)

---

## 7. Sunucuyu tek komutla kur

Kendi bilgisayarında, **proje klasöründeyken** şunu çalıştır. Alan adını ve e-postanı kendininkiyle
değiştir:

```bash
ssh sunucum 'sudo bash -s' -- 130-61-12-34.sslip.io senin@epostan.com site < server/setup-server.sh
```

Bu script (`server/setup-server.sh`) sunucuda şunları yapar:
1. Ubuntu'yu günceller, güvenlik güncellemelerini otomatiğe bağlar.
2. Sunucunun kendi güvenlik duvarında 80/443'ü açar (Oracle'ın Ubuntu'su bunları varsayılan olarak kapatıyor).
3. `/home/ubuntu/site` klasörünü oluşturur. Uygulaman bu klasöre gidecek.
4. **nginx** (web sunucusu) kurar ve bu klasörü yayınlayacak şekilde ayarlar.
5. **Let's Encrypt**'ten ücretsiz HTTPS sertifikası alır. Sertifika kendi kendine yenilenir.

5-10 dakika sürer. Sonunda `Bitti: https://...` yazar. O adresi tarayıcıda aç; "Sunucu hazır"
yazısını görmelisin.

Script'in sonunda yazdığı iki satırı projendeki `.env` dosyasına ekle, ayrıca `DEPLOY_HOST`'u yaz:

```
DEPLOY_HOST=sunucum
DEPLOY_PATH=/home/ubuntu/site/
DEPLOY_URL=https://130-61-12-34.sslip.io
```

Şimdi `04-yayinlama.md`'ye geç ve uygulamayı ilk kez yayınla.

> **Supabase'i unutma:** sitenin adresini Supabase'de **Authentication → URL Configuration**
> altına da eklemen gerek, yoksa giriş linkleri çalışmaz (bkz. `02-supabase.md`, 5. adım).

---

## 8. Bir sunucuda birden fazla site

Yeni bir proje için aynı sunucuyu kullanabilirsin. Yeni alan adı ve yeni klasör adıyla script'i
tekrar çalıştır:

```bash
ssh sunucum 'sudo bash -s' -- ikinci.benimsitem.com senin@epostan.com ikinci-site < server/setup-server.sh
```

Yeni projenin `.env`'inde `DEPLOY_PATH=/home/ubuntu/ikinci-site/` olur.

---

## 9. (Önerilir) Hesabı "Pay As You Go"ya yükselt ve bütçe alarmı kur

Ücretsiz (Free Tier) hesaplarda Oracle, **7 gün boyunca neredeyse hiç kullanılmayan** sunucuları
geri alabiliyor (silmeden önce e-posta atar). Küçük bir site bu sınırın altında kalabilir.
**Pay As You Go** hesaplarda bu olmaz ve kapasite sorunu da azalır. **Always Free kaynakların
ücreti yine 0'dır**, sadece ücretsiz sınırın üstüne çıkarsan ödersin.

1. ☰ → **Billing & Cost Management** → **Upgrade and Manage Payment** → **Pay As You Go**.
2. Hemen ardından alarm kur: ☰ → **Billing & Cost Management** → **Budgets** → **Create Budget**.
   Tutar: `1` (USD), alarm eşiği: `%1` (bir kuruş harcansa bile e-posta gelir).
3. Bundan sonra yeni bir şey oluştururken yanında **Always Free-eligible** yazmayan hiçbir şeyi seçme.

---

## Sık kullanılan sunucu komutları

Bunları `ssh sunucum` ile bağlandıktan sonra yazarsın. Emin değilsen Claude'a sor.

| Ne | Komut |
|---|---|
| nginx ayarı doğru mu? | `sudo nginx -t` |
| nginx'i yeniden yükle | `sudo systemctl reload nginx` |
| Son hata kayıtları | `sudo tail -50 /var/log/nginx/error.log` |
| Disk doluluğu | `df -h` |
| Sertifika durumu | `sudo certbot certificates` |
| Sunucuyu yeniden başlat | `sudo reboot` (1-2 dakika sonra tekrar bağlanabilirsin) |
