# AYNA Hikmet Havuzuna Katkıda Bulun / Contributing to AYNA

AYNA’nın hikmet hazinesi (`data/wisdom/`) tüm insanlığın ortak mirasına açıktır. Kod yazmadan bile doğrulanmış bir hikmet kaynağı ekleyerek katkıda bulunabilirsin.

---

## Temel İlkeler / Core Rules

1. **Yalnızca doğrulanmış kaynaklar (Zero-Hallucination):** Her metnin gerçek bir yazarı ve kontrol edilebilir bir eser/bölüm referansı (`eser`) olmalıdır. Yapay zekâ tarafından uydurulmuş veya kaynağı belirsiz alıntılar kabul edilmez.
2. **Çift dil (TR + EN):** Her kayıt hem Türkçe hem İngilizce metin ve tefekkür sorusu içermelidir.
3. **Vaaz değil, sakin ayna:** `tefekkur` alanı yargılamayan, öğüt vermeyen, `?` ile biten tek bir Sokratik soru olmalıdır.
4. **Sıfır bağımlılık:** Harici paket, CDN veya izleyici eklenmez.

---

## Yeni Hikmet Nasıl Eklenir? / How to Add a Wisdom Entry

### Yöntem 1: Pull Request ile (Önerilen)

1. `data/wisdom/` klasöründe ilgili yazarın JSON dosyasını aç veya yeni bir dosya oluştur (ör. `data/wisdom/09-sadi.json`).
2. `data/wisdom/schema.json` şemasına uygun olarak yeni kaydı ekle:

```json
{
  "id": "sadi-01",
  "yazar": "Sadi-i Şîrâzî",
  "ekol": "Hikmet",
  "aile": "irfan",
  "eser": "Gülistân, 1. Bâb",
  "metin": "İnsanlar bir bedenin uzuvları gibidir; bir uzuv ağrısa diğerleri huzur bulmaz.",
  "tefekkur": "Bugün başkasının yüküne kendi yükün gibi kulak verebildin mi?",
  "en": {
    "yazar": "Saadi Shirazi",
    "ekol": "Classical Wisdom",
    "eser": "Gulistan, Chapter 1",
    "metin": "Human beings are members of a whole; when one limb aches, the others cannot remain at peace.",
    "tefekkur": "Did you listen to another person's burden today as if it were your own?"
  },
  "haller": ["iliski", "kendini_bilme"],
  "esik": false,
  "kaynak_notu": "Gülistân, 1. Bâb, 10. Hikâye",
  "katki": "@github-kullanici-adin"
}
```

3. `js/corpus.js` dosyasını yeniden üret ve testleri çalıştır (Node.js 20+, `npm install` gerekmez):

```bash
node scripts/build-corpus.mjs
node --test test/ayna.test.mjs
```

4. Pull Request aç. GitHub Actions, JSON şemasını ve tüm testleri otomatik olarak doğrulayacaktır.

> **Not:** `aile` alanı Çift Yankı eşleştirmesi için `"irfan"` (gönül/tasavvuf/tefekkür gelenekleri) veya `"stoa"` (felsefi/rasyonel hikmet gelenekleri) olmalıdır. Geçerli `haller` anahtarları `data/wisdom/haller.json` dosyasında listelenir.

### Yöntem 2: Kod Bilmeden (GitHub Issue ile)

Git kullanmak istemiyorsan **Issues → New Issue → Hikmet Kaynağı Önerisi** şablonunu doldurarak doğrulanmış bir alıntı önerebilirsin.
