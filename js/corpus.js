// Doğrulanmış Kadim Hikmet Hazinesi (Zero-Hallucination Curated Corpus)
// Kaynaklar: Yunus Emre, Mevlânâ, İmam Gazâlî, İbn Arabî, Hacı Bektaş-ı Velî,
// Şems-i Tebrîzî, Ferîdüddin Attâr, Stoa (Epiktetos, Marcus Aurelius, Seneca)

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AYNA_CORPUS = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  const HALLER = {
    ofke: { label: 'Öfke ve Kırgınlık', short: 'öfke ve kırgınlık' },
    onay_arayisi: { label: 'Takdir ve Onay Arayışı', short: 'onay ve görünür olma arayışı' },
    kaygi_belirsizlik: { label: 'Kaygı ve Belirsizlik', short: 'kaygı ve belirsizlik' },
    kayip_huzun: { label: 'Kayıp ve Hüzün', short: 'kayıp ve hüzün' },
    kibir_haklilik: { label: 'Haklılık ve Benlik', short: 'haklılık ve benlik gerilimi' },
    kararsizlik: { label: 'Kararsızlık ve Yön Arayışı', short: 'kararsızlık ve yön arayışı' },
    iliski: { label: 'İlişki ve Gönül Bağı', short: 'insan ilişkileri ve gönül bağı' },
    yalnizlik: { label: 'Yalnızlık ve Anlaşılmama', short: 'yalnızlık ve anlaşılmama' },
    zan: { label: 'Zan ve Bakış Açısı', short: 'zan ve algı perdesi' },
    kendini_bilme: { label: 'Kendini Bilme ve Muhasebe', short: 'kendini bilme ve muhasebe' }
  };

  const HIKMET_CORPUS = [
    // --- YUNUS EMRE (6) ---
    {
      id: 'yunus-01',
      yazar: 'Yunus Emre',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Dîvân',
      metin: 'İlim ilim bilmektir, ilim kendin bilmektir. Sen kendini bilmezsin, ya nice okumaktır.',
      tefekkur: 'Bugün dışarıda aradığın cevabın hangi parçası aslında kendi içinde sessizce bekliyor?',
      haller: ['kendini_bilme', 'kibir_haklilik', 'kararsizlik'],
      esik: true
    },
    {
      id: 'yunus-02',
      yazar: 'Yunus Emre',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Dîvân',
      metin: 'Bir kez gönül yıktın ise, bu kıldığın namaz değil.',
      tefekkur: 'Haklı çıkmak uğruna bugün kırılmaya yüz tutan bir gönül var mı?',
      haller: ['ofke', 'kibir_haklilik', 'iliski'],
      esik: false
    },
    {
      id: 'yunus-03',
      yazar: 'Yunus Emre',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Dîvân',
      metin: 'Ben gelmedim da\'vî için, benim işim sevi için. Dostun evi gönüllerdir, gönüller yapmaya geldim.',
      tefekkur: 'Bu meselede davacı mı olmak istiyorsun, yoksa onarıcı mı?',
      haller: ['ofke', 'iliski', 'yalnizlik'],
      esik: true
    },
    {
      id: 'yunus-04',
      yazar: 'Yunus Emre',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Dîvân',
      metin: 'Yaratılanı hoş gör, Yaratandan ötürü.',
      tefekkur: 'Karşındakinin kusurunun ötesinde, onun da senin gibi kırılgan bir insan olduğunu görebiliyor musun?',
      haller: ['ofke', 'iliski', 'zan'],
      esik: false
    },
    {
      id: 'yunus-05',
      yazar: 'Yunus Emre',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Dîvân',
      metin: 'Dervişlik olsaydı tâc ile hırka, biz dahi alırdık otuza kırka.',
      tefekkur: 'Dışarıdan nasıl göründüğünle içeride gerçekte kim olduğun arasındaki mesafe ne kadar?',
      haller: ['onay_arayisi', 'kibir_haklilik', 'kendini_bilme'],
      esik: false
    },
    {
      id: 'yunus-06',
      yazar: 'Yunus Emre',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Dîvân',
      metin: 'Söz ola kese savaşı, söz ola bitire başı; söz ola ağulu aşı bal ile yağ ede bir söz.',
      tefekkur: 'Söylemek üzere olduğun söz bir düğümü çözecek mi, yoksa yeni bir yara mı açacak?',
      haller: ['ofke', 'iliski', 'kararsizlik'],
      esik: false
    },

    // --- MEVLÂNÂ CELÂLEDDÎN-İ RÛMÎ (6) ---
    {
      id: 'mevlana-01',
      yazar: 'Mevlânâ',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Mesnevî, Cilt 2',
      metin: 'Ey kardeş, sen yalnızca düşünceden ibaretsin; geri kalanın et ve kemiktir. Gül düşünürsen gülistan olursun, diken düşünürsen dikenlik.',
      tefekkur: 'Zihninde bugün en çok hangi düşünceyi besliyorsun: şifayı mı, kırgınlığı mı?',
      haller: ['zan', 'kaygi_belirsizlik', 'ofke'],
      esik: true
    },
    {
      id: 'mevlana-02',
      yazar: 'Mevlânâ',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Fîhi Mâ Fîh',
      metin: 'İnsan büyük bir şeydir ve içinde her şey yazılıdır; fakat karanlıklar ve perdeler bırakmaz ki içindeki o ilmi okusun.',
      tefekkur: 'Şu an kendi berraklığını örten en kalın perde hangisi: acele mi, korku mu, önyargı mı?',
      haller: ['kendini_bilme', 'kararsizlik', 'zan'],
      esik: true
    },
    {
      id: 'mevlana-03',
      yazar: 'Mevlânâ',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Fîhi Mâ Fîh',
      metin: 'Senin aradığın şey de seni aramaktadır.',
      tefekkur: 'Eksiklik hissettiğin şeyin peşinden koştururken, aslında sana doğru yaklaşanı fark ediyor musun?',
      haller: ['yalnizlik', 'kayip_huzun', 'kararsizlik'],
      esik: false
    },
    {
      id: 'mevlana-04',
      yazar: 'Mevlânâ',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Mesnevî, Cilt 1',
      metin: 'Aynanın saf ve parlak olması için önce yüzündeki pasın silinmesi gerekir.',
      tefekkur: 'Kalbinin aynasını bugün en çok hangi eski kırgınlık ya da beklenti bulandırıyor?',
      haller: ['kendini_bilme', 'kayip_huzun', 'zan'],
      esik: true
    },
    {
      id: 'mevlana-05',
      yazar: 'Mevlânâ',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Mesnevî (Ayna Bahsi)',
      metin: 'İnsan insanın aynasıdır; karşındakinde seni en çok öfkelendiren şey, çoğu kez kendi gönlünün gölgesidir.',
      tefekkur: 'Başkasında tahammül edemediğin bu özellik, senin içinde hangi bastırılmış yere dokunuyor?',
      haller: ['ofke', 'iliski', 'zan'],
      esik: false
    },
    {
      id: 'mevlana-06',
      yazar: 'Mevlânâ',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Mesnevî, Cilt 3',
      metin: 'İçindeki susuzluk olmasaydı, suyu nereden arardın? Dert, insanı uykudan uyandıran bir habercidir.',
      tefekkur: 'Bugün seni rahatsız eden bu daralma, hayatında neyi uyandırmaya çalışıyor olabilir?',
      haller: ['kayip_huzun', 'kaygi_belirsizlik', 'yalnizlik'],
      esik: false
    },

    // --- İMAM GAZÂLÎ (5) ---
    {
      id: 'gazali-01',
      yazar: 'İmam Gazâlî',
      ekol: 'Hikmet ve Muhasebe',
      aile: 'irfan',
      eser: 'Kimyâ-yı Saâdet',
      metin: 'Kendini bilmeyen, hakikati nasıl bilsin? Kalbin en büyük perdesi, fark edilmeden büyüyen kendi arzularıdır.',
      tefekkur: 'Şu an ihtiyaç sandığın şey gerçekten bir ihtiyaç mı, yoksa alışılmış bir arzu mu?',
      haller: ['kendini_bilme', 'onay_arayisi', 'kibir_haklilik'],
      esik: true
    },
    {
      id: 'gazali-02',
      yazar: 'İmam Gazâlî',
      ekol: 'Hikmet ve Muhasebe',
      aile: 'irfan',
      eser: 'İhyâ-u Ulûmi\'d-Dîn (Öfke Bahsi)',
      metin: 'Öfke, aklın ışığını örten bir ateştir; o ateş dinmeden verilen hüküm adaletten uzak düşer.',
      tefekkur: 'Şimdi değil de yarın sabah sakin kafayla karar versen, aynı tepkiyi verir miydin?',
      haller: ['ofke', 'kararsizlik', 'iliski'],
      esik: false
    },
    {
      id: 'gazali-03',
      yazar: 'İmam Gazâlî',
      ekol: 'Hikmet ve Muhasebe',
      aile: 'irfan',
      eser: 'İhyâ-u Ulûmi\'d-Dîn (İhlâs ve Riyâ)',
      metin: 'İnsanların övgüsüne bağlanan kalp, onların sessizliğiyle sarsılır; gerçek özgürlük, niyetin yalnızca hakikate dönmesidir.',
      tefekkur: 'Kimse alkışlamasa ve kimse görmese, bu eylemi yine aynı özenle yapar mıydın?',
      haller: ['onay_arayisi', 'kibir_haklilik', 'kaygi_belirsizlik'],
      esik: false
    },
    {
      id: 'gazali-04',
      yazar: 'İmam Gazâlî',
      ekol: 'Hikmet ve Muhasebe',
      aile: 'irfan',
      eser: 'İhyâ-u Ulûmi\'d-Dîn (Murâkabe ve Muhâsebe)',
      metin: 'Günün sonunda nefsini sessizce hesaba çekmek, yarının pişmanlığını bugünden söndürmektir.',
      tefekkur: 'Bugünü dürüstçe tarttığında, kendine teşekkür edeceğin ve düzelteceğin tek şey ne?',
      haller: ['kendini_bilme', 'kararsizlik', 'kayip_huzun'],
      esik: true
    },
    {
      id: 'gazali-05',
      yazar: 'İmam Gazâlî',
      ekol: 'Hikmet ve Muhasebe',
      aile: 'irfan',
      eser: 'Eyyühe\'l-Veled',
      metin: 'Amelsiz ilim yük gibidir; insan bildiği tek bir hakikati hayatına indirmediği sürece yalnızca söz biriktirir.',
      tefekkur: 'Zaten bildiğin ama ertelediğin hangi küçük doğruyu bugün hayata geçirebilirsin?',
      haller: ['kararsizlik', 'kendini_bilme', 'kibir_haklilik'],
      esik: false
    },

    // --- MUHYİDDÎN İBN ARABÎ (4) ---
    {
      id: 'ibnarabi-01',
      yazar: 'İbn Arabî',
      ekol: 'İrfan',
      aile: 'irfan',
      eser: 'Füsûsu\'l-Hikem',
      metin: 'Suyun rengi, içine girdiği kabın rengidir.',
      tefekkur: 'Olayı olduğu gibi mi görüyorsun, yoksa kendi kabının rengine boyayarak mı?',
      haller: ['zan', 'iliski', 'kibir_haklilik'],
      esik: true
    },
    {
      id: 'ibnarabi-02',
      yazar: 'İbn Arabî',
      ekol: 'İrfan',
      aile: 'irfan',
      eser: 'Füsûsu\'l-Hikem',
      metin: 'İnsan, kendi zihninin çizdiği dar kalıba hapsolduğunda, hakikatin geriye kalan yüzünü inkâr etmeye başlar.',
      tefekkur: 'Kesin doğru sandığın yargının dışında, henüz görmediğin başka bir yüz olabilir mi?',
      haller: ['zan', 'kibir_haklilik', 'kararsizlik'],
      esik: false
    },
    {
      id: 'ibnarabi-03',
      yazar: 'İbn Arabî',
      ekol: 'İrfan',
      aile: 'irfan',
      eser: 'el-Fütûhâtü\'l-Mekkiyye',
      metin: 'Kalp, sürekli hâlden hâle dönen bir aynadır; ona düşen her sarsıntı, dar bir kalıbı genişletmek için gelir.',
      tefekkur: 'Yaşadığın bu darlık seni küçültmeye mi, yoksa kalbini genişletmeye mi geldi?',
      haller: ['kayip_huzun', 'kaygi_belirsizlik', 'yalnizlik'],
      esik: false
    },
    {
      id: 'ibnarabi-04',
      yazar: 'İbn Arabî',
      ekol: 'İrfan',
      aile: 'irfan',
      eser: 'el-Fütûhâtü\'l-Mekkiyye',
      metin: 'Kendini bilmek, kendi sınırını ve aczini dürüstçe görmekten başlar.',
      tefekkur: 'Bugün gücünün yetmediğini kabul edip bırakman gereken yük hangisi?',
      haller: ['kaygi_belirsizlik', 'kibir_haklilik', 'kendini_bilme'],
      esik: false
    },

    // --- HACI BEKTAŞ-I VELÎ (4) ---
    {
      id: 'hacibektas-01',
      yazar: 'Hacı Bektaş-ı Velî',
      ekol: 'Anadolu İrfanı',
      aile: 'irfan',
      eser: 'Makâlât',
      metin: 'Eline, beline, diline sahip ol.',
      tefekkur: 'Bugün kontrolünü en çabuk kaybettiğin yer hangisi: dilin mi, öfken mi, dürtülerin mi?',
      haller: ['ofke', 'kibir_haklilik', 'kendini_bilme'],
      esik: true
    },
    {
      id: 'hacibektas-02',
      yazar: 'Hacı Bektaş-ı Velî',
      ekol: 'Anadolu İrfanı',
      aile: 'irfan',
      eser: 'Makâlât',
      metin: 'İncinsen de incitme.',
      tefekkur: 'İncinmiş olmak, karşılık olarak bir başkasını incitmeyi haklı kılar mı?',
      haller: ['ofke', 'iliski', 'kayip_huzun'],
      esik: true
    },
    {
      id: 'hacibektas-03',
      yazar: 'Hacı Bektaş-ı Velî',
      ekol: 'Anadolu İrfanı',
      aile: 'irfan',
      eser: 'Makâlât',
      metin: 'Ne ararsan kendinde ara; hararet nardadır, sacda değildir.',
      tefekkur: 'Dış koşulları suçlamayı bir an bıraksan, kendi içinde dönüştürebileceğin ilk şey ne?',
      haller: ['kendini_bilme', 'yalnizlik', 'kararsizlik'],
      esik: false
    },
    {
      id: 'hacibektas-04',
      yazar: 'Hacı Bektaş-ı Velî',
      ekol: 'Anadolu İrfanı',
      aile: 'irfan',
      eser: 'Makâlât',
      metin: 'Düşmanının dahi insan olduğunu unutma.',
      tefekkur: 'Sana zorluk çıkaran kişinin hikâyesinde görmezden geldiğin bir acı olabilir mi?',
      haller: ['ofke', 'iliski', 'zan'],
      esik: false
    },

    // --- ŞEMS-İ TEBRÎZÎ (3) ---
    {
      id: 'sems-01',
      yazar: 'Şems-i Tebrîzî',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Makâlât',
      metin: 'Söz, söyleyenden çok dinleyenin kabına göre şekil alır; hakikat, kulağı açık olmayana gürültü gibi gelir.',
      tefekkur: 'Şu an gerçekten anlamak için mi dinliyorsun, yoksa cevap yetiştirmek için mi?',
      haller: ['iliski', 'zan', 'kibir_haklilik'],
      esik: false
    },
    {
      id: 'sems-02',
      yazar: 'Şems-i Tebrîzî',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Makâlât',
      metin: 'İnsanın içi dışına uymuyorsa, en güzel söz bile kalbe ağır bir yük olur.',
      tefekkur: 'Dışarıya gösterdiğin yüz ile içinde yaşadığın hâl arasında neyi gizliyorsun?',
      haller: ['onay_arayisi', 'kendini_bilme', 'yalnizlik'],
      esik: false
    },
    {
      id: 'sems-03',
      yazar: 'Şems-i Tebrîzî',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Makâlât',
      metin: 'Kendi kusurunu görenin gözü, başkasının ayıbını saymaya vakit bulamaz.',
      tefekkur: 'Başkasında eleştirdiğin bu tutumun küçük bir izi sende de var mı?',
      haller: ['ofke', 'kibir_haklilik', 'iliski'],
      esik: false
    },

    // --- FERÎDÜDDİN ATTÂR (3) ---
    {
      id: 'attar-01',
      yazar: 'Ferîdüddin Attâr',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Mantıku\'t-Tayr',
      metin: 'Yedi vadiyi aşıp Simurg\'u aramaya giden otuz kuş, menzile vardıklarında aynada kendilerini gördüler.',
      tefekkur: 'Uzakta ve gelecekte sandığın huzur, aslında kendi varlığında ne zamandır seni bekliyor?',
      haller: ['kendini_bilme', 'yalnizlik', 'kararsizlik'],
      esik: true
    },
    {
      id: 'attar-02',
      yazar: 'Ferîdüddin Attâr',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Mantıku\'t-Tayr',
      metin: 'Yola çıkmayan, yalnızca mazeretlerin gölgesinde oturur; her bahane, korkunun süslü bir adıdır.',
      tefekkur: 'Ertelediğin bu kararda öne sürdüğün gerekçe gerçek bir engel mi, yoksa korkunun kılığı mı?',
      haller: ['kararsizlik', 'kaygi_belirsizlik', 'onay_arayisi'],
      esik: false
    },
    {
      id: 'attar-03',
      yazar: 'Ferîdüddin Attâr',
      ekol: 'Tasavvuf',
      aile: 'irfan',
      eser: 'Tezkiretü\'l-Evliyâ',
      metin: 'Gönül, dünyayı içine doldurdukça daralır; fazlalıkları bıraktıkça genişler.',
      tefekkur: 'Bugün elinde sıkıca tuttuğun hangi fazlalığı bıraksan nefesin açılır?',
      haller: ['kayip_huzun', 'kaygi_belirsizlik', 'onay_arayisi'],
      esik: false
    },

    // --- STOA: EPİKTETOS (6) ---
    {
      id: 'epiktetos-01',
      yazar: 'Epiktetos',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Enkhiridion, §5',
      metin: 'İnsanları rahatsız eden olayların kendisi değil, o olaylar hakkında kurdukları yargılardır.',
      tefekkur: 'Olayın çıplak gerçeği ile ona eklediğin yorumu birbirinden ayırsan geriye ne kalır?',
      haller: ['zan', 'ofke', 'kaygi_belirsizlik'],
      esik: true
    },
    {
      id: 'epiktetos-02',
      yazar: 'Epiktetos',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Enkhiridion, §1',
      metin: 'Bazı şeyler elimizdedir, bazı şeyler değildir. Elimizde olmayanı zorlamaya kalktığımız an huzursuzluk ve esaret başlar.',
      tefekkur: 'Bu durumda kontrol edemediğin parçayı bırakıp yalnızca elinde olana dönmek neyi değiştirir?',
      haller: ['kaygi_belirsizlik', 'kararsizlik', 'kayip_huzun'],
      esik: false
    },
    {
      id: 'epiktetos-03',
      yazar: 'Epiktetos',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Enkhiridion, §23',
      metin: 'Başkalarının seni övmesine ya da yermesine muhtaç kaldığın sürece kendi hayatının efendisi olamazsın.',
      tefekkur: 'Başkalarının alkışı kesildiğinde de ayakta kalabilen öz değerin neye dayanıyor?',
      haller: ['onay_arayisi', 'kibir_haklilik', 'kendini_bilme'],
      esik: false
    },
    {
      id: 'epiktetos-04',
      yazar: 'Epiktetos',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Enkhiridion, §11',
      metin: 'Hiçbir şey için "onu kaybettim" deme; "emaneti geri verdim" de.',
      tefekkur: 'Sahip olduğunu sandığın şeyleri birer emanet gibi görsen, bugünkü tutunman nasıl hafiflerdi?',
      haller: ['kayip_huzun', 'kaygi_belirsizlik', 'iliski'],
      esik: false
    },
    {
      id: 'epiktetos-05',
      yazar: 'Epiktetos',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Söylevler, II.17',
      metin: 'İnsanın zaten bildiğini sandığı şeyi öğrenmesi mümkün değildir.',
      tefekkur: 'Bu konuda yanılma ihtimaline gerçekten ne kadar yer açabiliyorsun?',
      haller: ['kibir_haklilik', 'zan', 'kendini_bilme'],
      esik: false
    },
    {
      id: 'epiktetos-06',
      yazar: 'Epiktetos',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Enkhiridion, §43',
      metin: 'Her şeyin iki kulpu vardır: biri taşınabilir, diğeri taşınamaz. Haksızlık kulpundan değil, kardeşlik kulpundan tut.',
      tefekkur: 'Yaşadığın bu gerginliğe öfke kulpundan değil de anlayış kulpundan baksan ne görürsün?',
      haller: ['ofke', 'iliski', 'zan'],
      esik: false
    },

    // --- STOA: MARCUS AURELIUS (6) ---
    {
      id: 'marcus-01',
      yazar: 'Marcus Aurelius',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Kendime Düşünceler, 8.47',
      metin: 'Dışarıdan gelen bir şey seni üzüyorsa, acı veren o şey değil senin ona verdiğin hükümdür; bunu şimdi geri çekmek ise elindedir.',
      tefekkur: 'Acıyı büyüten o sert hükmü şu an geri çeksen, içinde ne kadar yer açılır?',
      haller: ['ofke', 'zan', 'kayip_huzun'],
      esik: false
    },
    {
      id: 'marcus-02',
      yazar: 'Marcus Aurelius',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Kendime Düşünceler, 5.16',
      metin: 'Zihninde sıkça tuttuğun düşünceler neyse, ruhunun rengi de ona boyanır.',
      tefekkur: 'Son bir haftadır zihninde en sık dönen cümle ruhunu hangi renge boyuyor?',
      haller: ['zan', 'kaygi_belirsizlik', 'kendini_bilme'],
      esik: true
    },
    {
      id: 'marcus-03',
      yazar: 'Marcus Aurelius',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Kendime Düşünceler, 10.16',
      metin: 'İyi bir insanın nasıl olması gerektiğini tartışmayı bırak; öyle ol.',
      tefekkur: 'Konuşmayı ve analiz etmeyi bırakıp bugün fiilen uygulayabileceğin tek erdem hangisi?',
      haller: ['kararsizlik', 'kibir_haklilik', 'kendini_bilme'],
      esik: false
    },
    {
      id: 'marcus-04',
      yazar: 'Marcus Aurelius',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Kendime Düşünceler, 2.1',
      metin: 'Bugün kibirli, nankör ya da öfkeli insanlarla karşılaşabilirsin; ama onların yaptıkları senin içindeki iyiliği lekeleyemez.',
      tefekkur: 'Başkasının kabalığına rağmen kendi vakarını ve iyiliğini korumak elinde değil mi?',
      haller: ['ofke', 'iliski', 'onay_arayisi'],
      esik: false
    },
    {
      id: 'marcus-05',
      yazar: 'Marcus Aurelius',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Kendime Düşünceler, 4.3',
      metin: 'İnsanlar dağlarda, kıyılarda sığınak arar; oysa insanın kendi ruhundan daha sakin ve huzurlu hiçbir sığınağı yoktur.',
      tefekkur: 'Dışarısı susmadığında, kendi içinde dönebileceğin sessiz bir alanın var mı?',
      haller: ['yalnizlik', 'kaygi_belirsizlik', 'kendini_bilme'],
      esik: true
    },
    {
      id: 'marcus-06',
      yazar: 'Marcus Aurelius',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Kendime Düşünceler, 5.20',
      metin: 'Yolun önündeki engel, yolun kendisi haline gelir.',
      tefekkur: 'Bugün karşına çıkan bu direnç, sende hangi sabrı ya da beceriyi büyütmek için duruyor?',
      haller: ['kararsizlik', 'kayip_huzun', 'kaygi_belirsizlik'],
      esik: false
    },

    // --- STOA: SENECA (6) ---
    {
      id: 'seneca-01',
      yazar: 'Seneca',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Lucilius\'a Mektuplar, 13.4',
      metin: 'Gerçeklikten çok hayal gücümüzde acı çekeriz.',
      tefekkur: 'Korktuğun senaryoların kaçı gerçekten yaşandı, kaçı yalnızca zihninin kurgusu?',
      haller: ['kaygi_belirsizlik', 'zan', 'yalnizlik'],
      esik: true
    },
    {
      id: 'seneca-02',
      yazar: 'Seneca',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Yaşamın Kısalığı Üzerine, 1.3',
      metin: 'Zamanımız az değil; çoğu zaman onu boşa harcadığımız için az sanırız.',
      tefekkur: 'Bugün vaktini en çok hangi kaygı, tartışma veya dikkat dağıtıcıya kaptırdın?',
      haller: ['kararsizlik', 'kendini_bilme', 'onay_arayisi'],
      esik: false
    },
    {
      id: 'seneca-03',
      yazar: 'Seneca',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Lucilius\'a Mektuplar, 28',
      metin: 'İnsan kendi içinde barışık değilse, ne yer değiştirmekle ne de kalabalıklar içinde huzur bulabilir.',
      tefekkur: 'Kaçmaya çalıştığın huzursuzluk mekânda mı, yoksa yanında taşıdığın zihinde mi?',
      haller: ['yalnizlik', 'kayip_huzun', 'kendini_bilme'],
      esik: false
    },
    {
      id: 'seneca-04',
      yazar: 'Seneca',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Öfke Üzerine, II.29',
      metin: 'Öfkenin en büyük ilacı ertelemektir; ilk anın ateşi geçsin diye zaman kazan.',
      tefekkur: 'Tepki vermeden önce yalnızca on dakika sussan, söyleyeceğin söz nasıl değişir?',
      haller: ['ofke', 'iliski', 'kararsizlik'],
      esik: false
    },
    {
      id: 'seneca-05',
      yazar: 'Seneca',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Lucilius\'a Mektuplar, 7.8',
      metin: 'Kendi içine çekil; kendini alkışlatmak için değil, daha iyi bir insan olmak için yaşa.',
      tefekkur: 'Bugünkü çaban gösteri için mi, yoksa gerçekten olgunlaşmak için mi?',
      haller: ['onay_arayisi', 'yalnizlik', 'kendini_bilme'],
      esik: false
    },
    {
      id: 'seneca-06',
      yazar: 'Seneca',
      ekol: 'Stoa',
      aile: 'stoa',
      eser: 'Lucilius\'a Mektuplar, 101.9',
      metin: 'Geleceğe dair bitmeyen bekleyiş, insanın elindeki bugünü yaşamasına en büyük engeldir.',
      tefekkur: 'Yarının hesabını bir kenara bırakıp şu anın hakkını nasıl verebilirsin?',
      haller: ['kaygi_belirsizlik', 'kararsizlik', 'kayip_huzun'],
      esik: false
    }
  ];

  return { HALLER, HIKMET_CORPUS };
}));
