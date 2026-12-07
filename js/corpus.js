// Doğrulanmış Kadim Hikmet Hazinesi (TR / EN Zero-Hallucination Curated Corpus)
// BU DOSYA OTOMATİK ÜRETİLİR — Doğrudan düzenlemek yerine data/wisdom/*.json dosyalarını
// güncelleyip `node scripts/build-corpus.mjs` komutunu çalıştırın.

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AYNA_CORPUS = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  const HALLER = {
    "ofke": {
      "label": "Öfke ve Kırgınlık",
      "short": "öfke ve kırgınlık",
      "label_en": "Anger & Resentment",
      "short_en": "anger and resentment"
    },
    "onay_arayisi": {
      "label": "Takdir ve Onay Arayışı",
      "short": "onay ve görünür olma arayışı",
      "label_en": "Approval & Recognition",
      "short_en": "seeking approval and recognition"
    },
    "kaygi_belirsizlik": {
      "label": "Kaygı ve Belirsizlik",
      "short": "kaygı ve belirsizlik",
      "label_en": "Anxiety & Uncertainty",
      "short_en": "anxiety and uncertainty"
    },
    "kayip_huzun": {
      "label": "Kayıp ve Hüzün",
      "short": "kayıp ve hüzün",
      "label_en": "Loss & Grief",
      "short_en": "loss and sorrow"
    },
    "kibir_haklilik": {
      "label": "Haklılık ve Benlik",
      "short": "haklılık ve benlik gerilimi",
      "label_en": "Ego & Being Right",
      "short_en": "ego and the need to be right"
    },
    "kararsizlik": {
      "label": "Kararsızlık ve Yön Arayışı",
      "short": "kararsızlık ve yön arayışı",
      "label_en": "Indecision & Direction",
      "short_en": "indecision and seeking direction"
    },
    "iliski": {
      "label": "İlişki ve Gönül Bağı",
      "short": "insan ilişkileri ve gönül bağı",
      "label_en": "Relationships & Bond",
      "short_en": "relationships and human connection"
    },
    "yalnizlik": {
      "label": "Yalnızlık ve Anlaşılmama",
      "short": "yalnızlık ve anlaşılmama",
      "label_en": "Solitude & Feeling Unheard",
      "short_en": "loneliness and feeling unheard"
    },
    "zan": {
      "label": "Zan ve Bakış Açısı",
      "short": "zan ve algı perdesi",
      "label_en": "Assumption & Perception",
      "short_en": "assumptions and perception"
    },
    "kendini_bilme": {
      "label": "Kendini Bilme ve Muhasebe",
      "short": "kendini bilme ve muhasebe",
      "label_en": "Self-Knowledge & Inquiry",
      "short_en": "self-knowledge and quiet inquiry"
    }
  };

  const HIKMET_CORPUS = [
    {
      "id": "yunus-01",
      "yazar": "Yunus Emre",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Dîvân",
      "metin": "İlim ilim bilmektir, ilim kendin bilmektir. Sen kendini bilmezsin, ya nice okumaktır.",
      "tefekkur": "Bugün dışarıda aradığın cevabın hangi parçası aslında kendi içinde sessizce bekliyor?",
      "en": {
        "yazar": "Yunus Emre",
        "ekol": "Sufism",
        "eser": "Divan",
        "metin": "Knowledge is to know truly; knowledge is to know yourself. If you do not know yourself, what is the use of all your reading?",
        "tefekkur": "What part of the answer you are searching for outside is already waiting quietly within you?"
      },
      "haller": [
        "kendini_bilme",
        "kibir_haklilik",
        "kararsizlik"
      ],
      "esik": true
    },
    {
      "id": "yunus-02",
      "yazar": "Yunus Emre",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Dîvân",
      "metin": "Bir kez gönül yıktın ise, bu kıldığın namaz değil.",
      "tefekkur": "Haklı çıkmak uğruna bugün kırılmaya yüz tutan bir gönül var mı?",
      "en": {
        "yazar": "Yunus Emre",
        "ekol": "Sufism",
        "eser": "Divan",
        "metin": "If you have broken even a single heart, the prayer you offer is not true prayer.",
        "tefekkur": "Is a heart close to being bruised today merely for the sake of winning an argument?"
      },
      "haller": [
        "ofke",
        "kibir_haklilik",
        "iliski"
      ],
      "esik": false
    },
    {
      "id": "yunus-03",
      "yazar": "Yunus Emre",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Dîvân",
      "metin": "Ben gelmedim da'vî için, benim işim sevi için. Dostun evi gönüllerdir, gönüller yapmaya geldim.",
      "tefekkur": "Bu meselede davacı mı olmak istiyorsun, yoksa onarıcı mı?",
      "en": {
        "yazar": "Yunus Emre",
        "ekol": "Sufism",
        "eser": "Divan",
        "metin": "I did not come here for contention; my work is love. The Beloved's home is the human heart — I came to mend hearts.",
        "tefekkur": "In this moment, do you want to act as a prosecutor or as a healer?"
      },
      "haller": [
        "ofke",
        "iliski",
        "yalnizlik"
      ],
      "esik": true
    },
    {
      "id": "yunus-04",
      "yazar": "Yunus Emre",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Dîvân",
      "metin": "Yaratılanı hoş gör, Yaratandan ötürü.",
      "tefekkur": "Karşındakinin kusurunun ötesinde, onun da senin gibi kırılgan bir insan olduğunu görebiliyor musun?",
      "en": {
        "yazar": "Yunus Emre",
        "ekol": "Sufism",
        "eser": "Divan",
        "metin": "Look kindly upon what is created, for the sake of the Creator.",
        "tefekkur": "Beyond their flaw, can you see that the other person is as fragile and human as you?"
      },
      "haller": [
        "ofke",
        "iliski",
        "zan"
      ],
      "esik": false
    },
    {
      "id": "yunus-05",
      "yazar": "Yunus Emre",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Dîvân",
      "metin": "Dervişlik olsaydı tâc ile hırka, biz dahi alırdık otuza kırka.",
      "tefekkur": "Dışarıdan nasıl göründüğünle içeride gerçekte kim olduğun arasındaki mesafe ne kadar?",
      "en": {
        "yazar": "Yunus Emre",
        "ekol": "Sufism",
        "eser": "Divan",
        "metin": "If being a dervish were merely a robe and crown, anyone could buy them in the market.",
        "tefekkur": "How wide is the distance between how you appear outside and who you truly are within?"
      },
      "haller": [
        "onay_arayisi",
        "kibir_haklilik",
        "kendini_bilme"
      ],
      "esik": false
    },
    {
      "id": "yunus-06",
      "yazar": "Yunus Emre",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Dîvân",
      "metin": "Söz ola kese savaşı, söz ola bitire başı; söz ola ağulu aşı bal ile yağ ede bir söz.",
      "tefekkur": "Söylemek üzere olduğun söz bir düğümü çözecek mi, yoksa yeni bir yara mı açacak?",
      "en": {
        "yazar": "Yunus Emre",
        "ekol": "Sufism",
        "eser": "Divan",
        "metin": "A word can end a war, a word can cost a head; a single word can turn bitter poison into honey and butter.",
        "tefekkur": "Will the word you are about to speak untie a knot, or open a new wound?"
      },
      "haller": [
        "ofke",
        "iliski",
        "kararsizlik"
      ],
      "esik": false
    },
    {
      "id": "mevlana-01",
      "yazar": "Mevlânâ",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Mesnevî, Cilt 2",
      "metin": "Ey kardeş, sen yalnızca düşünceden ibaretsin; geri kalanın et ve kemiktir. Gül düşünürsen gülistan olursun, diken düşünürsen dikenlik.",
      "tefekkur": "Zihninde bugün en çok hangi düşünceyi besliyorsun: şifayı mı, kırgınlığı mı?",
      "en": {
        "yazar": "Rumi",
        "ekol": "Sufism",
        "eser": "Masnavi, Book II",
        "metin": "O brother, you are your thought alone; the rest is bone and fiber. If your thought is a rose, you are a rose garden; if a thorn, you are fuel for the fire.",
        "tefekkur": "Which thought are you feeding most today — healing or grievance?"
      },
      "haller": [
        "zan",
        "kaygi_belirsizlik",
        "ofke"
      ],
      "esik": true
    },
    {
      "id": "mevlana-02",
      "yazar": "Mevlânâ",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Fîhi Mâ Fîh",
      "metin": "İnsan büyük bir şeydir ve içinde her şey yazılıdır; fakat karanlıklar ve perdeler bırakmaz ki içindeki o ilmi okusun.",
      "tefekkur": "Şu an kendi berraklığını örten en kalın perde hangisi: acele mi, korku mu, önyargı mı?",
      "en": {
        "yazar": "Rumi",
        "ekol": "Sufism",
        "eser": "Fihi Ma Fih (Discourses)",
        "metin": "A human being is a vast text in which everything is written, yet veils and shadows keep us from reading what is already inside.",
        "tefekkur": "Which veil is thickest over your clarity right now — haste, fear, or assumption?"
      },
      "haller": [
        "kendini_bilme",
        "kararsizlik",
        "zan"
      ],
      "esik": true
    },
    {
      "id": "mevlana-03",
      "yazar": "Mevlânâ",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Fîhi Mâ Fîh",
      "metin": "Senin aradığın şey de seni aramaktadır.",
      "tefekkur": "Eksiklik hissettiğin şeyin peşinden koştururken, aslında sana doğru yaklaşanı fark ediyor musun?",
      "en": {
        "yazar": "Rumi",
        "ekol": "Sufism",
        "eser": "Fihi Ma Fih (Discourses)",
        "metin": "What you seek is also seeking you.",
        "tefekkur": "While chasing what feels missing, are you noticing what is already moving toward you?"
      },
      "haller": [
        "yalnizlik",
        "kayip_huzun",
        "kararsizlik"
      ],
      "esik": false
    },
    {
      "id": "mevlana-04",
      "yazar": "Mevlânâ",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Mesnevî, Cilt 1",
      "metin": "Aynanın saf ve parlak olması için önce yüzündeki pasın silinmesi gerekir.",
      "tefekkur": "Kalbinin aynasını bugün en çok hangi eski kırgınlık ya da beklenti bulandırıyor?",
      "en": {
        "yazar": "Rumi",
        "ekol": "Sufism",
        "eser": "Masnavi, Book I",
        "metin": "For a mirror to reflect purely, the rust on its surface must first be polished away.",
        "tefekkur": "What old grievance or expectation is clouding the mirror of your heart today?"
      },
      "haller": [
        "kendini_bilme",
        "kayip_huzun",
        "zan"
      ],
      "esik": true
    },
    {
      "id": "mevlana-05",
      "yazar": "Mevlânâ",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Mesnevî (Ayna Bahsi)",
      "metin": "İnsan insanın aynasıdır; karşındakinde seni en çok öfkelendiren şey, çoğu kez kendi gönlünün gölgesidir.",
      "tefekkur": "Başkasında tahammül edemediğin bu özellik, senin içinde hangi bastırılmış yere dokunuyor?",
      "en": {
        "yazar": "Rumi",
        "ekol": "Sufism",
        "eser": "Masnavi (Mirror Passage)",
        "metin": "One human being is a mirror to another; what angers you most in someone else is often a shadow of your own heart.",
        "tefekkur": "Where inside yourself does this trait you resent in another touch an unexamined nerve?"
      },
      "haller": [
        "ofke",
        "iliski",
        "zan"
      ],
      "esik": false
    },
    {
      "id": "mevlana-06",
      "yazar": "Mevlânâ",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Mesnevî, Cilt 3",
      "metin": "İçindeki susuzluk olmasaydı, suyu nereden arardın? Dert, insanı uykudan uyandıran bir habercidir.",
      "tefekkur": "Bugün seni rahatsız eden bu daralma, hayatında neyi uyandırmaya çalışıyor olabilir?",
      "en": {
        "yazar": "Rumi",
        "ekol": "Sufism",
        "eser": "Masnavi, Book III",
        "metin": "Without thirst inside you, why would you ever look for water? Pain is a messenger that wakes us from sleep.",
        "tefekkur": "What might today's discomfort be trying to awaken in your life?"
      },
      "haller": [
        "kayip_huzun",
        "kaygi_belirsizlik",
        "yalnizlik"
      ],
      "esik": false
    },
    {
      "id": "gazali-01",
      "yazar": "İmam Gazâlî",
      "ekol": "Hikmet ve Muhasebe",
      "aile": "irfan",
      "eser": "Kimyâ-yı Saâdet",
      "metin": "Kendini bilmeyen, hakikati nasıl bilsin? Kalbin en büyük perdesi, fark edilmeden büyüyen kendi arzularıdır.",
      "tefekkur": "Şu an ihtiyaç sandığın şey gerçekten bir ihtiyaç mı, yoksa alışılmış bir arzu mu?",
      "en": {
        "yazar": "Al-Ghazali",
        "ekol": "Wisdom & Self-Audit",
        "eser": "The Alchemy of Happiness",
        "metin": "How can one who does not know themselves know the truth? The heart's thickest veil is its own unexamined desires.",
        "tefekkur": "Is what you feel you need right now a true need, or simply an unexamined craving?"
      },
      "haller": [
        "kendini_bilme",
        "onay_arayisi",
        "kibir_haklilik"
      ],
      "esik": true
    },
    {
      "id": "gazali-02",
      "yazar": "İmam Gazâlî",
      "ekol": "Hikmet ve Muhasebe",
      "aile": "irfan",
      "eser": "İhyâ-u Ulûmi'd-Dîn (Öfke Bahsi)",
      "metin": "Öfke, aklın ışığını örten bir ateştir; o ateş dinmeden verilen hüküm adaletten uzak düşer.",
      "tefekkur": "Şimdi değil de yarın sabah sakin kafayla karar versen, aynı tepkiyi verir miydin?",
      "en": {
        "yazar": "Al-Ghazali",
        "ekol": "Wisdom & Self-Audit",
        "eser": "Ihya Ulum al-Din (On Anger)",
        "metin": "Anger is a fire that blinds the light of reason; any judgment made before the fire cools drifts far from justice.",
        "tefekkur": "If you waited until tomorrow morning with a calm mind, would you respond the same way?"
      },
      "haller": [
        "ofke",
        "kararsizlik",
        "iliski"
      ],
      "esik": false
    },
    {
      "id": "gazali-03",
      "yazar": "İmam Gazâlî",
      "ekol": "Hikmet ve Muhasebe",
      "aile": "irfan",
      "eser": "İhyâ-u Ulûmi'd-Dîn (İhlâs ve Riyâ)",
      "metin": "İnsanların övgüsüne bağlanan kalp, onların sessizliğiyle sarsılır; gerçek özgürlük, niyetin yalnızca hakikate dönmesidir.",
      "tefekkur": "Kimse alkışlamasa ve kimse görmese, bu eylemi yine aynı özenle yapar mıydın?",
      "en": {
        "yazar": "Al-Ghazali",
        "ekol": "Wisdom & Self-Audit",
        "eser": "Ihya Ulum al-Din (On Sincerity)",
        "metin": "A heart tethered to people's praise is shaken by their silence; true freedom begins when intention turns solely toward truth.",
        "tefekkur": "If no one applauded and no one watched, would you still do this with the same care?"
      },
      "haller": [
        "onay_arayisi",
        "kibir_haklilik",
        "kaygi_belirsizlik"
      ],
      "esik": false
    },
    {
      "id": "gazali-04",
      "yazar": "İmam Gazâlî",
      "ekol": "Hikmet ve Muhasebe",
      "aile": "irfan",
      "eser": "İhyâ-u Ulûmi'd-Dîn (Murâkabe ve Muhâsebe)",
      "metin": "Günün sonunda nefsini sessizce hesaba çekmek, yarının pişmanlığını bugünden söndürmektir.",
      "tefekkur": "Bugünü dürüstçe tarttığında, kendine teşekkür edeceğin ve düzelteceğin tek şey ne?",
      "en": {
        "yazar": "Al-Ghazali",
        "ekol": "Wisdom & Self-Audit",
        "eser": "Ihya Ulum al-Din (On Vigilance)",
        "metin": "Holding yourself quietly to account at day's end extinguishes tomorrow's regret today.",
        "tefekkur": "Weighing today honestly, what is one thing to thank yourself for and one thing to mend?"
      },
      "haller": [
        "kendini_bilme",
        "kararsizlik",
        "kayip_huzun"
      ],
      "esik": true
    },
    {
      "id": "gazali-05",
      "yazar": "İmam Gazâlî",
      "ekol": "Hikmet ve Muhasebe",
      "aile": "irfan",
      "eser": "Eyyühe'l-Veled",
      "metin": "Amelsiz ilim yük gibidir; insan bildiği tek bir hakikati hayatına indirmediği sürece yalnızca söz biriktirir.",
      "tefekkur": "Zaten bildiğin ama ertelediğin hangi küçük doğruyu bugün hayata geçirebilirsin?",
      "en": {
        "yazar": "Al-Ghazali",
        "ekol": "Wisdom & Self-Audit",
        "eser": "Letter to a Disciple",
        "metin": "Knowledge without action is mere weight; until you live even one truth you already know, you only collect words.",
        "tefekkur": "What small truth do you already know yet keep postponing in practice?"
      },
      "haller": [
        "kararsizlik",
        "kendini_bilme",
        "kibir_haklilik"
      ],
      "esik": false
    },
    {
      "id": "ibnarabi-01",
      "yazar": "İbn Arabî",
      "ekol": "İrfan",
      "aile": "irfan",
      "eser": "Füsûsu'l-Hikem",
      "metin": "Suyun rengi, içine girdiği kabın rengidir.",
      "tefekkur": "Olayı olduğu gibi mi görüyorsun, yoksa kendi kabının rengine boyayarak mı?",
      "en": {
        "yazar": "Ibn Arabi",
        "ekol": "Contemplative Wisdom",
        "eser": "The Bezels of Wisdom",
        "metin": "The color of water is the color of the vessel that holds it.",
        "tefekkur": "Are you seeing the event as it is, or dyed by the color of your own vessel?"
      },
      "haller": [
        "zan",
        "iliski",
        "kibir_haklilik"
      ],
      "esik": true
    },
    {
      "id": "ibnarabi-02",
      "yazar": "İbn Arabî",
      "ekol": "İrfan",
      "aile": "irfan",
      "eser": "Füsûsu'l-Hikem",
      "metin": "İnsan, kendi zihninin çizdiği dar kalıba hapsolduğunda, hakikatin geriye kalan yüzünü inkâr etmeye başlar.",
      "tefekkur": "Kesin doğru sandığın yargının dışında, henüz görmediğin başka bir yüz olabilir mi?",
      "en": {
        "yazar": "Ibn Arabi",
        "ekol": "Contemplative Wisdom",
        "eser": "The Bezels of Wisdom",
        "metin": "When a person is confined to a single rigid knot of belief, they begin denying every other face of reality.",
        "tefekkur": "Outside the judgment you are certain of, what other face of this situation remains unseen?"
      },
      "haller": [
        "zan",
        "kibir_haklilik",
        "kararsizlik"
      ],
      "esik": false
    },
    {
      "id": "ibnarabi-03",
      "yazar": "İbn Arabî",
      "ekol": "İrfan",
      "aile": "irfan",
      "eser": "el-Fütûhâtü'l-Mekkiyye",
      "metin": "Kalp, sürekli hâlden hâle dönen bir aynadır; ona düşen her sarsıntı, dar bir kalıbı genişletmek için gelir.",
      "tefekkur": "Yaşadığın bu darlık seni küçültmeye mi, yoksa kalbini genişletmeye mi geldi?",
      "en": {
        "yazar": "Ibn Arabi",
        "ekol": "Contemplative Wisdom",
        "eser": "The Meccan Revelations",
        "metin": "The heart is a mirror in constant turning; every tremor that enters it arrives to widen a narrow mold.",
        "tefekkur": "Did this constriction come to shrink you, or to stretch your heart wider?"
      },
      "haller": [
        "kayip_huzun",
        "kaygi_belirsizlik",
        "yalnizlik"
      ],
      "esik": false
    },
    {
      "id": "ibnarabi-04",
      "yazar": "İbn Arabî",
      "ekol": "İrfan",
      "aile": "irfan",
      "eser": "el-Fütûhâtü'l-Mekkiyye",
      "metin": "Kendini bilmek, kendi sınırını ve aczini dürüstçe görmekten başlar.",
      "tefekkur": "Bugün gücünün yetmediğini kabul edip bırakman gereken yük hangisi?",
      "en": {
        "yazar": "Ibn Arabi",
        "ekol": "Contemplative Wisdom",
        "eser": "The Meccan Revelations",
        "metin": "Self-knowledge begins with honestly recognizing your own limits and vulnerability.",
        "tefekkur": "What weight beyond your strength can you honestly acknowledge and set down today?"
      },
      "haller": [
        "kaygi_belirsizlik",
        "kibir_haklilik",
        "kendini_bilme"
      ],
      "esik": false
    },
    {
      "id": "hacibektas-01",
      "yazar": "Hacı Bektaş-ı Velî",
      "ekol": "Anadolu İrfanı",
      "aile": "irfan",
      "eser": "Makâlât",
      "metin": "Eline, beline, diline sahip ol.",
      "tefekkur": "Bugün kontrolünü en çabuk kaybettiğin yer hangisi: dilin mi, öfken mi, dürtülerin mi?",
      "en": {
        "yazar": "Haci Bektash Veli",
        "ekol": "Anatolian Wisdom",
        "eser": "Makalat",
        "metin": "Be master of your hands, your impulses, and your tongue.",
        "tefekkur": "Where do you lose your steadiness fastest today — in your words, your anger, or your impulses?"
      },
      "haller": [
        "ofke",
        "kibir_haklilik",
        "kendini_bilme"
      ],
      "esik": true
    },
    {
      "id": "hacibektas-02",
      "yazar": "Hacı Bektaş-ı Velî",
      "ekol": "Anadolu İrfanı",
      "aile": "irfan",
      "eser": "Makâlât",
      "metin": "İncinsen de incitme.",
      "tefekkur": "İncinmiş olmak, karşılık olarak bir başkasını incitmeyi haklı kılar mı?",
      "en": {
        "yazar": "Haci Bektash Veli",
        "ekol": "Anatolian Wisdom",
        "eser": "Makalat",
        "metin": "Even when you are hurt, do not hurt in return.",
        "tefekkur": "Does having been wounded justify passing that wound along to someone else?"
      },
      "haller": [
        "ofke",
        "iliski",
        "kayip_huzun"
      ],
      "esik": true
    },
    {
      "id": "hacibektas-03",
      "yazar": "Hacı Bektaş-ı Velî",
      "ekol": "Anadolu İrfanı",
      "aile": "irfan",
      "eser": "Makâlât",
      "metin": "Ne ararsan kendinde ara; hararet nardadır, sacda değildir.",
      "tefekkur": "Dış koşulları suçlamayı bir an bıraksan, kendi içinde dönüştürebileceğin ilk şey ne?",
      "en": {
        "yazar": "Haci Bektash Veli",
        "ekol": "Anatolian Wisdom",
        "eser": "Makalat",
        "metin": "Whatever you seek, seek it within yourself; the heat belongs to the fire, not the pan.",
        "tefekkur": "If you paused blaming external circumstances, what is the first thing within you that could shift?"
      },
      "haller": [
        "kendini_bilme",
        "yalnizlik",
        "kararsizlik"
      ],
      "esik": false
    },
    {
      "id": "hacibektas-04",
      "yazar": "Hacı Bektaş-ı Velî",
      "ekol": "Anadolu İrfanı",
      "aile": "irfan",
      "eser": "Makâlât",
      "metin": "Düşmanının dahi insan olduğunu unutma.",
      "tefekkur": "Sana zorluk çıkaran kişinin hikâyesinde görmezden geldiğin bir acı olabilir mi?",
      "en": {
        "yazar": "Haci Bektash Veli",
        "ekol": "Anatolian Wisdom",
        "eser": "Makalat",
        "metin": "Never forget that even your adversary is a human being.",
        "tefekkur": "Could there be an unseen pain in the story of the person troubling you right now?"
      },
      "haller": [
        "ofke",
        "iliski",
        "zan"
      ],
      "esik": false
    },
    {
      "id": "sems-01",
      "yazar": "Şems-i Tebrîzî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Makâlât",
      "metin": "Söz, söyleyenden çok dinleyenin kabına göre şekil alır; hakikat, kulağı açık olmayana gürültü gibi gelir.",
      "tefekkur": "Şu an gerçekten anlamak için mi dinliyorsun, yoksa cevap yetiştirmek için mi?",
      "en": {
        "yazar": "Shams of Tabriz",
        "ekol": "Sufism",
        "eser": "Makalat (Discourses)",
        "metin": "Words take shape less from the speaker than from the listener's vessel; truth sounds like noise to a closed ear.",
        "tefekkur": "Are you listening right now to understand, or merely waiting to reply?"
      },
      "haller": [
        "iliski",
        "zan",
        "kibir_haklilik"
      ],
      "esik": false
    },
    {
      "id": "sems-02",
      "yazar": "Şems-i Tebrîzî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Makâlât",
      "metin": "İnsanın içi dışına uymuyorsa, en güzel söz bile kalbe ağır bir yük olur.",
      "tefekkur": "Dışarıya gösterdiğin yüz ile içinde yaşadığın hâl arasında neyi gizliyorsun?",
      "en": {
        "yazar": "Shams of Tabriz",
        "ekol": "Sufism",
        "eser": "Makalat (Discourses)",
        "metin": "When your outer appearance contradicts your inner state, even the finest words become a heavy weight on the heart.",
        "tefekkur": "What are you hiding between the face you show the world and what you actually feel inside?"
      },
      "haller": [
        "onay_arayisi",
        "kendini_bilme",
        "yalnizlik"
      ],
      "esik": false
    },
    {
      "id": "sems-03",
      "yazar": "Şems-i Tebrîzî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Makâlât",
      "metin": "Kendi kusurunu görenin gözü, başkasının ayıbını saymaya vakit bulamaz.",
      "tefekkur": "Başkasında eleştirdiğin bu tutumun küçük bir izi sende de var mı?",
      "en": {
        "yazar": "Shams of Tabriz",
        "ekol": "Sufism",
        "eser": "Makalat (Discourses)",
        "metin": "The eye that truly sees its own flaws has no spare time to tally the faults of others.",
        "tefekkur": "Is there a quiet trace inside you of the very habit you are criticizing in someone else?"
      },
      "haller": [
        "ofke",
        "kibir_haklilik",
        "iliski"
      ],
      "esik": false
    },
    {
      "id": "attar-01",
      "yazar": "Ferîdüddin Attâr",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Mantıku't-Tayr",
      "metin": "Yedi vadiyi aşıp Simurg'u aramaya giden otuz kuş, menzile vardıklarında aynada kendilerini gördüler.",
      "tefekkur": "Uzakta ve gelecekte sandığın huzur, aslında kendi varlığında ne zamandır seni bekliyor?",
      "en": {
        "yazar": "Farid ud-Din Attar",
        "ekol": "Sufism",
        "eser": "The Conference of the Birds",
        "metin": "After crossing seven valleys in search of the Simurgh, the thirty birds arrived at last and saw themselves in the mirror.",
        "tefekkur": "How long has the peace you imagine in the distant future been waiting inside your own presence?"
      },
      "haller": [
        "kendini_bilme",
        "yalnizlik",
        "kararsizlik"
      ],
      "esik": true
    },
    {
      "id": "attar-02",
      "yazar": "Ferîdüddin Attâr",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Mantıku't-Tayr",
      "metin": "Yola çıkmayan, yalnızca mazeretlerin gölgesinde oturur; her bahane, korkunun süslü bir adıdır.",
      "tefekkur": "Ertelediğin bu kararda öne sürdüğün gerekçe gerçek bir engel mi, yoksa korkunun kılığı mı?",
      "en": {
        "yazar": "Farid ud-Din Attar",
        "ekol": "Sufism",
        "eser": "The Conference of the Birds",
        "metin": "Those who never set out sit only in the shade of excuses; every excuse is fear dressed in fine words.",
        "tefekkur": "In the decision you keep delaying, is your reason a real barrier or fear in disguise?"
      },
      "haller": [
        "kararsizlik",
        "kaygi_belirsizlik",
        "onay_arayisi"
      ],
      "esik": false
    },
    {
      "id": "attar-03",
      "yazar": "Ferîdüddin Attâr",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Tezkiretü'l-Evliyâ",
      "metin": "Gönül, dünyayı içine doldurdukça daralır; fazlalıkları bıraktıkça genişler.",
      "tefekkur": "Bugün elinde sıkıca tuttuğun hangi fazlalığı bıraksan nefesin açılır?",
      "en": {
        "yazar": "Farid ud-Din Attar",
        "ekol": "Sufism",
        "eser": "Memorial of the Friends",
        "metin": "The heart narrows as it hoards the world, and widens as it lets go of excess.",
        "tefekkur": "What unnecessary burden are you gripping tightly that, once released, would let you breathe again?"
      },
      "haller": [
        "kayip_huzun",
        "kaygi_belirsizlik",
        "onay_arayisi"
      ],
      "esik": false
    },
    {
      "id": "epiktetos-01",
      "yazar": "Epiktetos",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Enkhiridion, §5",
      "metin": "İnsanları rahatsız eden olayların kendisi değil, o olaylar hakkında kurdukları yargılardır.",
      "tefekkur": "Olayın çıplak gerçeği ile ona eklediğin yorumu birbirinden ayırsan geriye ne kalır?",
      "en": {
        "yazar": "Epictetus",
        "ekol": "Stoicism",
        "eser": "Enchiridion, §5",
        "metin": "People are disturbed not by events themselves, but by the judgments they form about them.",
        "tefekkur": "If you separated the bare facts from the story you added to them, what would remain?"
      },
      "haller": [
        "zan",
        "ofke",
        "kaygi_belirsizlik"
      ],
      "esik": true
    },
    {
      "id": "epiktetos-02",
      "yazar": "Epiktetos",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Enkhiridion, §1",
      "metin": "Bazı şeyler elimizdedir, bazı şeyler değildir. Elimizde olmayanı zorlamaya kalktığımız an huzursuzluk ve esaret başlar.",
      "tefekkur": "Bu durumda kontrol edemediğin parçayı bırakıp yalnızca elinde olana dönmek neyi değiştirir?",
      "en": {
        "yazar": "Epictetus",
        "ekol": "Stoicism",
        "eser": "Enchiridion, §1",
        "metin": "Some things are within our control and others are not. Suffering begins the moment we try to force what is not ours to control.",
        "tefekkur": "What shifts if you release what is outside your control and tend solely to what is in your hands?"
      },
      "haller": [
        "kaygi_belirsizlik",
        "kararsizlik",
        "kayip_huzun"
      ],
      "esik": false
    },
    {
      "id": "epiktetos-03",
      "yazar": "Epiktetos",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Enkhiridion, §23",
      "metin": "Başkalarının seni övmesine ya da yermesine muhtaç kaldığın sürece kendi hayatının efendisi olamazsın.",
      "tefekkur": "Başkalarının alkışı kesildiğinde de ayakta kalabilen öz değerin neye dayanıyor?",
      "en": {
        "yazar": "Epictetus",
        "ekol": "Stoicism",
        "eser": "Enchiridion, §23",
        "metin": "As long as you depend on others to praise or blame you, you are not the master of your own life.",
        "tefekkur": "What does your self-worth stand on when the applause stops?"
      },
      "haller": [
        "onay_arayisi",
        "kibir_haklilik",
        "kendini_bilme"
      ],
      "esik": false
    },
    {
      "id": "epiktetos-04",
      "yazar": "Epiktetos",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Enkhiridion, §11",
      "metin": "Hiçbir şey için \"onu kaybettim\" deme; \"emaneti geri verdim\" de.",
      "tefekkur": "Sahip olduğunu sandığın şeyleri birer emanet gibi görsen, bugünkü tutunman nasıl hafiflerdi?",
      "en": {
        "yazar": "Epictetus",
        "ekol": "Stoicism",
        "eser": "Enchiridion, §11",
        "metin": "Never say of anything, \"I have lost it,\" but rather, \"I have returned what was entrusted to me.\"",
        "tefekkur": "If you viewed what you hold as a temporary trust rather than a possession, how would your grip soften?"
      },
      "haller": [
        "kayip_huzun",
        "kaygi_belirsizlik",
        "iliski"
      ],
      "esik": false
    },
    {
      "id": "epiktetos-05",
      "yazar": "Epiktetos",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Söylevler, II.17",
      "metin": "İnsanın zaten bildiğini sandığı şeyi öğrenmesi mümkün değildir.",
      "tefekkur": "Bu konuda yanılma ihtimaline gerçekten ne kadar yer açabiliyorsun?",
      "en": {
        "yazar": "Epictetus",
        "ekol": "Stoicism",
        "eser": "Discourses, II.17",
        "metin": "It is impossible for a person to begin learning what they think they already know.",
        "tefekkur": "How much room are you genuinely leaving for the possibility that you might be mistaken?"
      },
      "haller": [
        "kibir_haklilik",
        "zan",
        "kendini_bilme"
      ],
      "esik": false
    },
    {
      "id": "epiktetos-06",
      "yazar": "Epiktetos",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Enkhiridion, §43",
      "metin": "Her şeyin iki kulpu vardır: biri taşınabilir, diğeri taşınamaz. Haksızlık kulpundan değil, kardeşlik kulpundan tut.",
      "tefekkur": "Yaşadığın bu gerginliğe öfke kulpundan değil de anlayış kulpundan baksan ne görürsün?",
      "en": {
        "yazar": "Epictetus",
        "ekol": "Stoicism",
        "eser": "Enchiridion, §43",
        "metin": "Everything has two handles: one by which it can be carried and one by which it cannot. Hold it by the handle of kinship, not grievance.",
        "tefekkur": "What changes if you pick up this tension by the handle of understanding instead of resentment?"
      },
      "haller": [
        "ofke",
        "iliski",
        "zan"
      ],
      "esik": false
    },
    {
      "id": "marcus-01",
      "yazar": "Marcus Aurelius",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Kendime Düşünceler, 8.47",
      "metin": "Dışarıdan gelen bir şey seni üzüyorsa, acı veren o şey değil senin ona verdiğin hükümdür; bunu şimdi geri çekmek ise elindedir.",
      "tefekkur": "Acıyı büyüten o sert hükmü şu an geri çeksen, içinde ne kadar yer açılır?",
      "en": {
        "yazar": "Marcus Aurelius",
        "ekol": "Stoicism",
        "eser": "Meditations, 8.47",
        "metin": "If you are distressed by anything external, the pain is not due to the thing itself, but to your estimate of it — and this you have the power to revoke right now.",
        "tefekkur": "How much inner space opens if you withdraw the harsh verdict amplifying this pain?"
      },
      "haller": [
        "ofke",
        "zan",
        "kayip_huzun"
      ],
      "esik": false
    },
    {
      "id": "marcus-02",
      "yazar": "Marcus Aurelius",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Kendime Düşünceler, 5.16",
      "metin": "Zihninde sıkça tuttuğun düşünceler neyse, ruhunun rengi de ona boyanır.",
      "tefekkur": "Son bir haftadır zihninde en sık dönen cümle ruhunu hangi renge boyuyor?",
      "en": {
        "yazar": "Marcus Aurelius",
        "ekol": "Stoicism",
        "eser": "Meditations, 5.16",
        "metin": "The soul becomes dyed with the color of its habitual thoughts.",
        "tefekkur": "What color has the most repeated thought in your mind dyed your spirit this past week?"
      },
      "haller": [
        "zan",
        "kaygi_belirsizlik",
        "kendini_bilme"
      ],
      "esik": true
    },
    {
      "id": "marcus-03",
      "yazar": "Marcus Aurelius",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Kendime Düşünceler, 10.16",
      "metin": "İyi bir insanın nasıl olması gerektiğini tartışmayı bırak; öyle ol.",
      "tefekkur": "Konuşmayı ve analiz etmeyi bırakıp bugün fiilen uygulayabileceğin tek erdem hangisi?",
      "en": {
        "yazar": "Marcus Aurelius",
        "ekol": "Stoicism",
        "eser": "Meditations, 10.16",
        "metin": "Waste no more time arguing about what a good person should be. Be one.",
        "tefekkur": "Setting analysis aside, what single virtue can you quietly practice in action today?"
      },
      "haller": [
        "kararsizlik",
        "kibir_haklilik",
        "kendini_bilme"
      ],
      "esik": false
    },
    {
      "id": "marcus-04",
      "yazar": "Marcus Aurelius",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Kendime Düşünceler, 2.1",
      "metin": "Bugün kibirli, nankör ya da öfkeli insanlarla karşılaşabilirsin; ama onların yaptıkları senin içindeki iyiliği lekeleyemez.",
      "tefekkur": "Başkasının kabalığına rağmen kendi vakarını ve iyiliğini korumak elinde değil mi?",
      "en": {
        "yazar": "Marcus Aurelius",
        "ekol": "Stoicism",
        "eser": "Meditations, 2.1",
        "metin": "Today you may meet arrogance, ingratitude, or anger — yet none of it can stain your own integrity unless you allow it.",
        "tefekkur": "Even facing someone else's harshness, isn't protecting your own steadiness still in your hands?"
      },
      "haller": [
        "ofke",
        "iliski",
        "onay_arayisi"
      ],
      "esik": false
    },
    {
      "id": "marcus-05",
      "yazar": "Marcus Aurelius",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Kendime Düşünceler, 4.3",
      "metin": "İnsanlar dağlarda, kıyılarda sığınak arar; oysa insanın kendi ruhundan daha sakin ve huzurlu hiçbir sığınağı yoktur.",
      "tefekkur": "Dışarısı susmadığında, kendi içinde dönebileceğin sessiz bir alanın var mı?",
      "en": {
        "yazar": "Marcus Aurelius",
        "ekol": "Stoicism",
        "eser": "Meditations, 4.3",
        "metin": "People seek retreats in the mountains or by the sea, yet nowhere can a person find a quieter refuge than within their own soul.",
        "tefekkur": "When the outer world will not quiet down, where is the still room inside you that you can return to?"
      },
      "haller": [
        "yalnizlik",
        "kaygi_belirsizlik",
        "kendini_bilme"
      ],
      "esik": true
    },
    {
      "id": "marcus-06",
      "yazar": "Marcus Aurelius",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Kendime Düşünceler, 5.20",
      "metin": "Yolun önündeki engel, yolun kendisi haline gelir.",
      "tefekkur": "Bugün karşına çıkan bu direnç, sende hangi sabrı ya da beceriyi büyütmek için duruyor?",
      "en": {
        "yazar": "Marcus Aurelius",
        "ekol": "Stoicism",
        "eser": "Meditations, 5.20",
        "metin": "What stands in the way becomes the way.",
        "tefekkur": "What patience or strength might today's resistance be quietly asking you to grow?"
      },
      "haller": [
        "kararsizlik",
        "kayip_huzun",
        "kaygi_belirsizlik"
      ],
      "esik": false
    },
    {
      "id": "seneca-01",
      "yazar": "Seneca",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Lucilius'a Mektuplar, 13.4",
      "metin": "Gerçeklikten çok hayal gücümüzde acı çekeriz.",
      "tefekkur": "Korktuğun senaryoların kaçı gerçekten yaşandı, kaçı yalnızca zihninin kurgusu?",
      "en": {
        "yazar": "Seneca",
        "ekol": "Stoicism",
        "eser": "Letters to Lucilius, 13.4",
        "metin": "We suffer more often in imagination than in reality.",
        "tefekkur": "How much of what you fear right now has actually happened, and how much is rehearsal in your mind?"
      },
      "haller": [
        "kaygi_belirsizlik",
        "zan",
        "yalnizlik"
      ],
      "esik": true
    },
    {
      "id": "seneca-02",
      "yazar": "Seneca",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Yaşamın Kısalığı Üzerine, 1.3",
      "metin": "Zamanımız az değil; çoğu zaman onu boşa harcadığımız için az sanırız.",
      "tefekkur": "Bugün vaktini en çok hangi kaygı, tartışma veya dikkat dağıtıcıya kaptırdın?",
      "en": {
        "yazar": "Seneca",
        "ekol": "Stoicism",
        "eser": "On the Shortness of Life, 1.3",
        "metin": "It is not that we have a short time to live, but that we waste much of it.",
        "tefekkur": "Which worry, argument, or distraction quietly claimed most of your hours today?"
      },
      "haller": [
        "kararsizlik",
        "kendini_bilme",
        "onay_arayisi"
      ],
      "esik": false
    },
    {
      "id": "seneca-03",
      "yazar": "Seneca",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Lucilius'a Mektuplar, 28",
      "metin": "İnsan kendi içinde barışık değilse, ne yer değiştirmekle ne de kalabalıklar içinde huzur bulabilir.",
      "tefekkur": "Kaçmaya çalıştığın huzursuzluk mekânda mı, yoksa yanında taşıdığın zihinde mi?",
      "en": {
        "yazar": "Seneca",
        "ekol": "Stoicism",
        "eser": "Letters to Lucilius, 28",
        "metin": "Changing places will not bring peace to a mind at war with itself, for you carry yourself wherever you go.",
        "tefekkur": "Does the restlessness you want to escape live in your surroundings, or in the mind you carry?"
      },
      "haller": [
        "yalnizlik",
        "kayip_huzun",
        "kendini_bilme"
      ],
      "esik": false
    },
    {
      "id": "seneca-04",
      "yazar": "Seneca",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Öfke Üzerine, II.29",
      "metin": "Öfkenin en büyük ilacı ertelemektir; ilk anın ateşi geçsin diye zaman kazan.",
      "tefekkur": "Tepki vermeden önce yalnızca on dakika sussan, söyleyeceğin söz nasıl değişir?",
      "en": {
        "yazar": "Seneca",
        "ekol": "Stoicism",
        "eser": "On Anger, II.29",
        "metin": "The greatest remedy for anger is delay — buy time so the first heat can subside.",
        "tefekkur": "If you paused in silence for just ten minutes before answering, how would your words change?"
      },
      "haller": [
        "ofke",
        "iliski",
        "kararsizlik"
      ],
      "esik": false
    },
    {
      "id": "seneca-05",
      "yazar": "Seneca",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Lucilius'a Mektuplar, 7.8",
      "metin": "Kendi içine çekil; kendini alkışlatmak için değil, daha iyi bir insan olmak için yaşa.",
      "tefekkur": "Bugünkü çaban gösteri için mi, yoksa gerçekten olgunlaşmak için mi?",
      "en": {
        "yazar": "Seneca",
        "ekol": "Stoicism",
        "eser": "Letters to Lucilius, 7.8",
        "metin": "Retire into yourself as much as you can; live not to earn applause, but to become a truer person.",
        "tefekkur": "Is your effort today aimed at performance, or at quiet inner growth?"
      },
      "haller": [
        "onay_arayisi",
        "yalnizlik",
        "kendini_bilme"
      ],
      "esik": false
    },
    {
      "id": "seneca-06",
      "yazar": "Seneca",
      "ekol": "Stoa",
      "aile": "stoa",
      "eser": "Lucilius'a Mektuplar, 101.9",
      "metin": "Geleceğe dair bitmeyen bekleyiş, insanın elindeki bugünü yaşamasına en büyük engeldir.",
      "tefekkur": "Yarının hesabını bir kenara bırakıp şu anın hakkını nasıl verebilirsin?",
      "en": {
        "yazar": "Seneca",
        "ekol": "Stoicism",
        "eser": "Letters to Lucilius, 101.9",
        "metin": "The greatest obstacle to living is expectancy, which hangs upon tomorrow and loses today.",
        "tefekkur": "Setting aside tomorrow's scorekeeping, how can you fully meet the hour in front of you?"
      },
      "haller": [
        "kaygi_belirsizlik",
        "kararsizlik",
        "kayip_huzun"
      ],
      "esik": false
    },
    {
      "id": "niyazi-01",
      "yazar": "Niyâzî-i Mısrî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Dîvân",
      "metin": "Halk içre bir âyîneyim, herkes bakar bir ân görür; her ne görür kendi yüzün, ger yahşî ger yamân görür.",
      "tefekkur": "Başkasında seni en çok rahatsız eden şey, kendi aynanda hangi yüzünü yansıtıyor olabilir?",
      "en": {
        "yazar": "Niyazi Misri",
        "ekol": "Sufism",
        "eser": "Divan",
        "metin": "Among people I am a mirror; each looks for a moment and sees only their own face — whether fair or troubled.",
        "tefekkur": "What troubles you most in another person — what reflection of your own face might it be showing you?"
      },
      "haller": [
        "zan",
        "ofke",
        "kendini_bilme"
      ],
      "esik": true,
      "kaynak_notu": "Niyâzî-i Mısrî Dîvânı, 'Halk içre bir âyîneyim' gazeli, 1. beyit."
    },
    {
      "id": "niyazi-02",
      "yazar": "Niyâzî-i Mısrî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Dîvân",
      "metin": "Dermân arardım derdime, derdim bana dermân imiş; bürhân sorardım aslıma, aslım bana bürhân imiş.",
      "tefekkur": "Kaçmaya çalıştığın bu sızı sana neyi göstermek ve olgunlaştırmak için gelmiş olabilir?",
      "en": {
        "yazar": "Niyazi Misri",
        "ekol": "Sufism",
        "eser": "Divan",
        "metin": "I searched for a remedy to my wound, only to find the wound itself was my remedy; I asked for proof of my origin, and my own being was the proof.",
        "tefekkur": "What might this ache you are trying to escape be trying to reveal or ripen within you?"
      },
      "haller": [
        "kayip_huzun",
        "kaygi_belirsizlik",
        "kendini_bilme"
      ],
      "esik": true,
      "kaynak_notu": "Niyâzî-i Mısrî Dîvânı, 'Dermân arardım derdime' gazeli, 1. beyit."
    },
    {
      "id": "niyazi-03",
      "yazar": "Niyâzî-i Mısrî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Dîvân",
      "metin": "Sağ u solum gözler idim, dost yüzünü görsem deyü; ben taşrada arar idim, ol cân içinde cân imiş.",
      "tefekkur": "Dışarıda, başka insanlarda ya da şartlarda aradığın huzurun ne kadarı kendi içinden başlıyor?",
      "en": {
        "yazar": "Niyazi Misri",
        "ekol": "Sufism",
        "eser": "Divan",
        "metin": "I kept scanning left and right hoping to glimpse the Beloved's face; I searched outside, while what I sought was the very life within my life.",
        "tefekkur": "How much of the peace you are searching for in others or in circumstances actually begins within?"
      },
      "haller": [
        "yalnizlik",
        "onay_arayisi",
        "kararsizlik"
      ],
      "esik": false,
      "kaynak_notu": "Niyâzî-i Mısrî Dîvânı, 'Dermân arardım derdime' gazeli, 2. beyit."
    },
    {
      "id": "niyazi-04",
      "yazar": "Niyâzî-i Mısrî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Dîvân",
      "metin": "Ben sanırdım âlem içre bana hiç yâr kalmadı; ben beni terk eyledim, bildim ki ağyâr kalmadı.",
      "tefekkur": "Yalnızlık ya da kırgınlık hissettiğin bu anda, benliğin hangi kabuğunu bırakmak seni hafifletir?",
      "en": {
        "yazar": "Niyazi Misri",
        "ekol": "Sufism",
        "eser": "Divan",
        "metin": "I used to think no true companion remained for me in the world; when I let go of my own ego, I saw no stranger remained.",
        "tefekkur": "In this moment of distance or isolation, what layer of ego could you lay down to feel lighter?"
      },
      "haller": [
        "yalnizlik",
        "kibir_haklilik",
        "iliski"
      ],
      "esik": false,
      "kaynak_notu": "Niyâzî-i Mısrî Dîvânı, 'Ben sanırdım âlem içre' gazeli, 1. beyit."
    },
    {
      "id": "niyazi-05",
      "yazar": "Niyâzî-i Mısrî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Dîvân",
      "metin": "Medh ile zemmi âlemin kıymette bir hardal değil.",
      "tefekkur": "İnsanların övgüsüyle de yergisiyle de sarsılmayan kendi iç ölçün nedir?",
      "en": {
        "yazar": "Niyazi Misri",
        "ekol": "Sufism",
        "eser": "Divan",
        "metin": "The praise and blame of the world together do not weigh a single mustard seed.",
        "tefekkur": "What inner measure of yours remains steady through both applause and criticism?"
      },
      "haller": [
        "onay_arayisi",
        "kibir_haklilik",
        "zan"
      ],
      "esik": false,
      "kaynak_notu": "Niyâzî-i Mısrî Dîvânı, 'Halk içre bir âyîneyim' gazeli, 4. beyit."
    },
    {
      "id": "konevi-01",
      "yazar": "Sadreddin Konevî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "en-Nusûs",
      "metin": "İnsanların zanları, itikatları ve tasavvurları kendi hâllerinden ibarettir; keşif ve basiret dedikleri şey ise çokluk kayıtlarından arındıkları anda gönüllerinin hâlidir.",
      "tefekkur": "Şu an kesin hakikat sandığın bu yargının ne kadarı kendi iç hâlinin bir yansıması?",
      "en": {
        "yazar": "Sadr al-Din al-Qunawi",
        "ekol": "Sufism",
        "eser": "Al-Nusus",
        "metin": "People's assumptions, convictions, and mental images mirror their own inner states; true insight appears only when the heart is cleared of the tangle of multiplicity.",
        "tefekkur": "How much of what you treat as certain truth right now is simply a reflection of your own inner state?"
      },
      "haller": [
        "zan",
        "kibir_haklilik",
        "kendini_bilme"
      ],
      "esik": true,
      "kaynak_notu": "Sadreddin Konevî, en-Nusûs (Tasavvuf Metafiziği), Ekrem Demirli çevirisi."
    },
    {
      "id": "konevi-02",
      "yazar": "Sadreddin Konevî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "en-Nusûs",
      "metin": "Bir şeye dair bilginin gerçekleşmesi ve onu tam olarak bilmek, bilinen şey ile bir olmaya; bir olmak ise bileni bilinenden ayıran perdelerin ortadan kalkmasına bağlıdır.",
      "tefekkur": "Anlamaya çalıştığın bu insanla ya da meseleyle aranda duran en kalın perde nedir?",
      "en": {
        "yazar": "Sadr al-Din al-Qunawi",
        "ekol": "Sufism",
        "eser": "Al-Nusus",
        "metin": "True knowledge of a thing comes through union with what is known; and union comes only when the veils separating the knower from the known fall away.",
        "tefekkur": "What is the thickest veil standing between you and the person or situation you are trying to understand?"
      },
      "haller": [
        "iliski",
        "zan",
        "kendini_bilme"
      ],
      "esik": false,
      "kaynak_notu": "Sadreddin Konevî, en-Nusûs, bilgi ve varlık birliği bölümü."
    },
    {
      "id": "konevi-03",
      "yazar": "Sadreddin Konevî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Miftâhu'l-Gayb",
      "metin": "İnsanın yönelişi ve talebi; bilgisine, itikadına, mizacına ve o an içinde bulunduğu hâle göre şekillenir.",
      "tefekkur": "Bugün ısrarla istediğin bu şey hakiki bir ihtiyaçtan mı, yoksa geçici bir hâlin etkisinden mi doğuyor?",
      "en": {
        "yazar": "Sadr al-Din al-Qunawi",
        "ekol": "Sufism",
        "eser": "Miftah al-Ghayb",
        "metin": "A person's orientation and longing are shaped by their knowledge, convictions, temperament, and the inner state they inhabit.",
        "tefekkur": "Does what you insist on wanting today spring from a genuine need, or from a passing inner mood?"
      },
      "haller": [
        "kararsizlik",
        "onay_arayisi",
        "kaygi_belirsizlik"
      ],
      "esik": false,
      "kaynak_notu": "Sadreddin Konevî, Miftâhu'l-Gayb, talep ve teveccüh bahsi."
    },
    {
      "id": "konevi-04",
      "yazar": "Sadreddin Konevî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "İ'câzü'l-Beyân (Fâtiha Tefsiri)",
      "metin": "Âlem Allah'ın bir kitabıdır; mevcut olan her şey bir harf ya da sûre olarak bu kitapta yerini alır.",
      "tefekkur": "Bugün yaşadığın bu olayı yalnızca bir engel olarak değil, okunmayı bekleyen bir satır gibi görsen ne değişirdi?",
      "en": {
        "yazar": "Sadr al-Din al-Qunawi",
        "ekol": "Sufism",
        "eser": "I'jaz al-Bayan",
        "metin": "The universe is a living book of God; every existing thing holds its place within it as a letter or a chapter.",
        "tefekkur": "If you read today's difficulty not merely as an obstacle, but as a line waiting to be understood, what would shift?"
      },
      "haller": [
        "kayip_huzun",
        "yalnizlik",
        "kendini_bilme"
      ],
      "esik": false,
      "kaynak_notu": "Sadreddin Konevî, İ'câzü'l-Beyân (Fâtiha Tefsiri), âlem ve kitap bahsi."
    },
    {
      "id": "geylani-01",
      "yazar": "Abdülkadir Geylânî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Fütûhu'l-Gayb, 4. Makale",
      "metin": "İhlâs üzere ol! İhlâs, insanların görmesini hâtıra getirmeyip, Yaradan'ın dâimâ gördüğünü unutmamaktır.",
      "tefekkur": "Kimse görmeyecek ve alkışlamayacak olsaydı bile bugün aynı adımı atar mıydın?",
      "en": {
        "yazar": "Abd al-Qadir al-Gilani",
        "ekol": "Sufism",
        "eser": "Futuh al-Ghayb, Discourse 4",
        "metin": "Hold fast to sincerity: sincerity is letting go of whether people are watching, while remembering you are always seen by the Creator.",
        "tefekkur": "If nobody would ever notice or applaud, would you still take this same step today?"
      },
      "haller": [
        "onay_arayisi",
        "kibir_haklilik",
        "kendini_bilme"
      ],
      "esik": true,
      "kaynak_notu": "Abdülkadir Geylânî, Fütûhu'l-Gayb, 4. Makale."
    },
    {
      "id": "geylani-02",
      "yazar": "Abdülkadir Geylânî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "el-Fethu'r-Rabbânî, 6. Meclis",
      "metin": "Kalbin karışmadığı dilin bilgisi hiçtir. Kalbin yaya kaldığı bilgi ile bir adım bile atman kabil olmaz; yol dediğimiz kalp yolculuğudur.",
      "tefekkur": "Dilinin iyi bildiği ama kalbinin henüz teslim olmadığı o hakikat nedir?",
      "en": {
        "yazar": "Abd al-Qadir al-Gilani",
        "ekol": "Sufism",
        "eser": "Al-Fath al-Rabbani, Discourse 6",
        "metin": "Knowledge on the tongue without the heart's presence is nothing; you cannot take a single true step where the heart is left behind — the path is a journey of the heart.",
        "tefekkur": "What truth does your tongue already know well, while your heart has not yet lived it?"
      },
      "haller": [
        "kendini_bilme",
        "kararsizlik",
        "kibir_haklilik"
      ],
      "esik": true,
      "kaynak_notu": "Abdülkadir Geylânî, el-Fethu'r-Rabbânî, 6. Meclis."
    },
    {
      "id": "geylani-03",
      "yazar": "Abdülkadir Geylânî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "Fütûhu'l-Gayb",
      "metin": "Tasavvuf hâldir, söz değildir; insanlara kibirli bilgiyle değil, rıfk, yumuşaklık, güler yüz ve tatlı söz ile muâmele eyle.",
      "tefekkur": "Bu konuşmada haklılığını ispatlamak yerine nezaketle yaklaşsan ne yumuşardı?",
      "en": {
        "yazar": "Abd al-Qadir al-Gilani",
        "ekol": "Sufism",
        "eser": "Futuh al-Ghayb",
        "metin": "Wisdom is a lived state, not mere words; meet people not with harsh displays of knowledge, but with gentleness, kindness, and a warm word.",
        "tefekkur": "In this conversation, what might soften if you led with gentleness instead of proving yourself right?"
      },
      "haller": [
        "ofke",
        "iliski",
        "kibir_haklilik"
      ],
      "esik": false,
      "kaynak_notu": "Abdülkadir Geylânî, Fütûhu'l-Gayb, rıfk ve hâl bahsi."
    },
    {
      "id": "geylani-04",
      "yazar": "Abdülkadir Geylânî",
      "ekol": "Tasavvuf",
      "aile": "irfan",
      "eser": "el-Fethu'r-Rabbânî, 5. Meclis",
      "metin": "'Desinler'i bırak, hakikate yapış; içi düzelmeyen insan önce kendi diline sahip olsun.",
      "tefekkur": "Başkalarının ne diyeceği kaygısını bıraksan şu an hangi sözü tutar, hangi adımı atardın?",
      "en": {
        "yazar": "Abd al-Qadir al-Gilani",
        "ekol": "Sufism",
        "eser": "Al-Fath al-Rabbani, Discourse 5",
        "metin": "Let go of 'what will they say' and hold to truth; whoever has not yet mended their interior should first guard their tongue.",
        "tefekkur": "If you dropped the fear of what others will say, which words would you hold back and which step would you take?"
      },
      "haller": [
        "onay_arayisi",
        "ofke",
        "zan"
      ],
      "esik": false,
      "kaynak_notu": "Abdülkadir Geylânî, el-Fethu'r-Rabbânî, 5. ve 8. Meclis."
    }
  ];

  function localizeQuote(quote, lang) {
    if (!quote) return null;
    if (lang === 'en' && quote.en) {
      return {
        ...quote,
        yazar: quote.en.yazar,
        ekol: quote.en.ekol,
        eser: quote.en.eser,
        metin: quote.en.metin,
        tefekkur: quote.en.tefekkur
      };
    }
    return quote;
  }

  function getHalLabel(halKey, lang) {
    const h = HALLER[halKey] || HALLER.kendini_bilme;
    return lang === 'en' ? h.label_en : h.label;
  }

  function getHalShort(halKey, lang) {
    const h = HALLER[halKey] || HALLER.kendini_bilme;
    return lang === 'en' ? h.short_en : h.short;
  }

  return { HALLER, HIKMET_CORPUS, localizeQuote, getHalLabel, getHalShort };
}));
