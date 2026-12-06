# AYNA — Sessiz Muhasebe ve Hikmet Aynası

Gürültüyü susturup insanın kendi hakikatine sakin bir ayna tutması için tasarlanmış; **tamamen yerel (local-first)**, reklamsız, bağımlılık karşıtı ve açık kaynaklı bir PWA (Progressive Web App).

## Temel İlkeler
* **Vaaz yok, pohpohlama yok:** Günde tek oturum, 3 katmanlı Sokratik muhasebe (*Zan ve Perde → Gönül ve Nefs → Sükûnet ve Adım*) ve sessiz uğurlama.
* **Sıfır uydurma (Zero-Hallucination) Hikmet Hazinesi:** Yunus Emre, Mevlânâ, İmam Gazâlî, İbn Arabî, Hacı Bektaş-ı Velî, Şems-i Tebrîzî, Ferîdüddin Attâr, Epiktetos, Marcus Aurelius ve Seneca’dan **49 kaynaklı metin** ve her metne özel tefekkür sorusu. Yapay zekâ modu açıkken bile yankılar yalnızca bu doğrulanmış yerel hazineden seçilir.
* **Değer–Eylem Pusulası:** Seçtiğin 1–5 temel değer üzerinden son 7 günün sessiz haftalık muhasebesi.
* **Yerel Mahremiyet ve Kuantum Dayanıklı Simetrik Şifreleme:** Tüm veriler yalnızca cihazında kalır. İsteğe bağlı Defter Kilidi ve taşınabilir `.ayna` yedekleri kripto-çevik **AES-256-GCM + PBKDF2-SHA512 (600.000 iterasyon)** ile şifrelenir.
* **Esnek Sokratik Motor:** Varsayılan olarak %100 çevrimdışı çalışır; isteğe bağlı olarak doğrudan tarayıcıdan kendi **Gemini API anahtarın** veya yerel **Ollama** sunucun bağlanabilir.

## Yerelde Çalıştırma ve Testler
Harici paket kurulumu (`npm install`) gerekmez.

* **Hızlı Deneme:** `index.html` dosyasını doğrudan tarayıcıda açabilirsin.
* **PWA ve Service Worker ile Yerel Sunucu:**
  ```bash
  node server.mjs
  # Tarayıcıda: http://127.0.0.1:4173
  ```
* **Otomatik Testler (Node 20+):**
  ```bash
  node --test test/ayna.test.mjs
  ```

## GitHub Pages ile Ücretsiz HTTPS Yayınlama
Bu depo `.github/workflows/pages.yml` iş akışı ile hazırdır.

1. GitHub’da yeni bir depo oluştur (ör. `ayna`).
2. Bu klasördeki dosyaları deponun `main` dalına yükle (Git ile `git push` veya GitHub web arayüzünden dosya yükleyerek).
3. GitHub deposunda **Settings → Pages → Build and deployment → Source** seçeneğini **GitHub Actions** yap.
4. İş akışı testleri çalıştırıp siteyi otomatik olarak `https://<kullanici-adin>.github.io/ayna/` adresinde yayınlar.
5. Telefonundan bu HTTPS adresini açıp **Ana Ekrana Ekle** diyerek AYNA’yı çevrimdışı çalışan gerçek bir mobil uygulama gibi kurabilirsin.
