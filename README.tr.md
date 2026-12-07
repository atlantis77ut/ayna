# AYNA — Sessiz Muhasebe ve Hikmet Aynası

> *"Ben bir rehber ya da bilge değilim; yalnızca sözlerini sana geri tutan sessiz bir aynayım."*

**AYNA**, gürültülü algoritmaların ve dikkat sömürüsünün tam karşısında duran; **%100 yerel (local-first), reklamsız, izleyicisiz ve bağımlılıksız** bir açık kaynak Web Uygulamasıdır (PWA).

🌐 **[Canlı Uygulamayı Dene](https://atlantis77ut.github.io/ayna/)** · 🇬🇧 **[English README](./README.md)** · 🤝 **[Hikmet Katkısında Bulun](./CONTRIBUTING.md)**

![AYNA — Sessiz Muhasebe ve Hikmet Aynası](./assets/social-preview.png)

---

## Neden AYNA? (Anti-Bağımlılık Manifestosu)

Bugünün uygulamaları insanı ekranda tutmak, puan/seri (streak) ile bağlamak, egoyu pohpohlamak ve en mahrem düşünceleri sunucularda toplamak üzerine kurulu.

AYNA bunun tam tersi bir ilkeyle tasarlandı:

1. **Ekrandan uğurlayan tasarım:** Günde tek sakin oturum, en fazla 3 Sokratik soru. Bildirim yok, puan yok, seri takibi yok. Berraklık geldiğinde ekranı kapatıp hayata dönmeni ister.
2. **Pohpohlamaz, vaaz vermez:** Övgü veya dogma üretmek yerine; varsayımlarını, gizli beklentilerini ve bir sonraki dürüst adımını görmen için sakin bir Sokratik ayna tutar.
3. **Mimari gereği mutlak mahremiyet:** Sunucu (backend) yoktur. Yazdığın tek bir harf bile cihazından dışarı çıkmaz; istersen `AES-256-GCM` ve `PBKDF2-SHA512` (600.000 tur) ile şifrelenebilir.
4. **Halüsinasyonsuz ve katkıya açık hikmet:** Sunulan her alıntı, `data/wisdom/` altında tutulan doğrulanmış, uydurma olmayan bir hazineden gelir.

---

## Öne Çıkan Özellikler

* **3 Katmanlı Sokratik Oturum (`Oturum`):** Yazdığın cümlenin temasını algılar ve 3 adımda derinleştirir: *Zan ve Perde*, *Gönül ve Nefs*, *Sükûnet ve Adım*.
* **Doğrulanmış Hikmet Hazinesi (62 Kaynak, TR & EN):** Yunus Emre, Mevlânâ, Gazâlî, İbn Arabî, Hacı Bektaş, Şems, Attâr, Niyâzî-i Mısrî, Sadreddin Konevî, Abdülkadir Geylânî ve Stoa (Epiktetos, Marcus Aurelius, Seneca) metinleri — her biri kendi tefekkür sorusuyla.
* **Değer–Eylem Pusulası (Son 7 Gün):** Seçtiğin 1–5 temel değerin haftalık muhasebelerinle ne kadar örtüştüğünü sessizce gösterir.
* **Sıfır Harici Ağ İsteği:** Harici font CDN’i, analitik veya çerez içermez; yalnızca 7 yerel statik dosya ile çevrimdışı çalışır.
* **Şifreli Defter Kilidi & `.ayna` Yedekleme:** Web Crypto API (`AES-256-GCM` + `PBKDF2-SHA512`) ile yerel kilitleme ve şifreli `.ayna` yedek alma/geri yükleme.
* **Esnek Sokratik Motor:** Varsayılan olarak %100 çevrimdışı çalışır; isteyenler Ayarlar’dan kendi **Yerel Ollama** sunucusunu veya **Gemini API** anahtarını doğrudan tarayıcıdan bağlayabilir.
* **Çift Dil & Çift Tema:** Tek tıkla `TR` / `EN` dil geçişi ve `Mürekkep` (koyu) / `Kağıt` (açık) temaları.

---

## Yerelde Çalıştırma ve Testler

Harici paket kurulumu (`npm install`) gerekmez.

* **Hızlı Deneme:** `index.html` dosyasını doğrudan tarayıcıda açabilirsin.
* **PWA ve Service Worker ile Yerel Sunucu (Node.js 20+):**
  ```bash
  node server.mjs
  # Tarayıcıda: http://127.0.0.1:4173
  ```
* **Hikmet Havuzu Doğrulama & Otomatik Testler:**
  ```bash
  node scripts/build-corpus.mjs --check
  node --test test/ayna.test.mjs
  ```

---

## Hikmet Havuzuna Katkıda Bulun

`data/wisdom/` klasöründeki JSON dosyalarına doğrulanmış yeni bir hikmet kaynağı ekleyip `node scripts/build-corpus.mjs` çalıştırarak Pull Request açabilir veya kod yazmadan GitHub Issue üzerinden önerebilirsin. Detaylı rehber için [CONTRIBUTING.md](./CONTRIBUTING.md) dosyasına göz at.

---

## Lisans

[MIT Lisansı](./LICENSE) altında açık kaynak olarak yayımlanmıştır.
