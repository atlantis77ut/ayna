// Ayna — Sokratik Muhasebe ve Sıfır-Uydurma Çift Yankı Motoru
// 3 Mod: Çevrimdışı (varsayılan) | Doğrudan Gemini API | Yerel Ollama
// Tüm hikmet yankıları istisnasız doğrulanmış HIKMET_CORPUS ID'lerinden seçilir.

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    const corpus = require('./corpus.js');
    module.exports = factory(corpus);
  } else {
    root.AYNA_ENGINE = factory(root.AYNA_CORPUS);
  }
}(typeof self !== 'undefined' ? self : this, function (corpus) {
  const { HALLER, HIKMET_CORPUS } = corpus;

  function normalizeTr(text) {
    return String(text || '')
      .toLocaleLowerCase('tr-TR')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/İ/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/â/g, 'a')
      .replace(/î/g, 'i')
      .replace(/û/g, 'u');
  }

  const CRISIS_PATTERNS = [
    'intihar', 'kendime zarar', 'yasamak istemiyorum', 'olmek istiyorum',
    'hayatima son', 'kendimi oldur'
  ];

  function checkCrisisSignal(text) {
    const norm = normalizeTr(text);
    return CRISIS_PATTERNS.some((p) => norm.includes(p));
  }

  const HAL_KEYWORDS = {
    ofke: ['ofke', 'kizgin', 'sinir', 'haksiz', 'kirgin', 'nefret', 'tahammul', 'kirdi', 'incitti', 'kiziyorum', 'delir'],
    onay_arayisi: ['takdir', 'onay', 'gorunmez', 'begen', 'ovgu', 'degerli', 'degersiz', 'kiskan', 'statu', 'itibar', 'elalem', 'ne der'],
    kaygi_belirsizlik: ['kaygi', 'korku', 'endise', 'belirsiz', 'yarin', 'gelecek', 'panik', 'stres', 'kontrol', 'ya olursa', 'yetis'],
    kayip_huzun: ['kayip', 'kaybet', 'huzun', 'uzgun', 'yas', 'ozlem', 'bitti', 'ayrilik', 'aglamak', 'kirik', 'yorgun'],
    kibir_haklilik: ['hakli', 'ben hakliyim', 'ego', 'kibir', 'ustun', 'hata kabul', 'yenilgi', 'tartisma', 'inat', 'gurur'],
    kararsizlik: ['karar', 'kararsiz', 'secim', 'yol ayrimi', 'ne yapmali', 'tereddut', 'bocala', 'degistir', 'erte'],
    iliski: ['esim', 'arkadas', 'aile', 'anne', 'baba', 'patron', 'is arkadas', 'sevgili', 'insanlar', 'iletisim', 'anlasami'],
    yalnizlik: ['yalniz', 'kimse anlami', 'bosluk', 'anlamsiz', 'kopuk', 'tek basina', 'yabanci'],
    zan: ['sanirim', 'eminim', 'kesin', 'yargi', 'suphe', 'niyet', 'dusundum', 'aklimdan', 'kuruyorum']
  };

  function detectHal(text) {
    const norm = normalizeTr(text);
    if (!norm.trim()) return 'kendini_bilme';

    let bestHal = 'kendini_bilme';
    let bestScore = 0;

    for (const [hal, keywords] of Object.entries(HAL_KEYWORDS)) {
      let score = 0;
      for (const kw of keywords) {
        if (norm.includes(kw)) score += kw.includes(' ') ? 2 : 1;
      }
      if (score > bestScore) {
        bestScore = score;
        bestHal = hal;
      }
    }
    return bestHal;
  }

  const SOCRATIC_BANK = {
    ofke: [
      'Seni asıl yoran şey yaşanan olayın kendisi mi, yoksa o olaya zihninde yüklediğin hüküm mü?',
      'Bu öfkenin altında incinen şey hakikat mi, yoksa haklı çıkma veya görülme arzun mu?',
      'Öfkenin ateşi biraz dindiğinde, hem hakkını koruyan hem de gönlünü daraltmayan en sakin adım ne olurdu?'
    ],
    onay_arayisi: [
      'Bir anlığına kimsenin seni izlemediğini düşün: Yaptığın ya da yaşadığın şey yine de kıymetli olur muydu?',
      'Kendi değerini başkasının terazisine bıraktığında elinden kayıp giden özgürlük ne?',
      'Başkalarının övgüsünü ya da sessizliğini merkeze almadan, bugün kendi niyetine sadık atabileceğin en sade adım ne?'
    ],
    kaygi_belirsizlik: [
      'Şu an seni daraltan şey gerçekten kapındaki bir olay mı, yoksa zihninin gelecekte kurduğu bir senaryo mu?',
      'Bu durumun hangi parçası gerçekten senin elinde, hangi parçası senin kontrolünün dışında?',
      'Kontrol edemediğini bir anlığına bırakıp yalnızca elinde olana dönsen, bugün atabileceğin tek somut adım ne olur?'
    ],
    kayip_huzun: [
      'Bu hüznün içinde seni en çok acıtan şey gidenin kendisi mi, yoksa ona tutunma biçimin mi?',
      'Bu sarsıntı sende hangi dar kalıbı kırdı ya da sana neyin gerçekten kıymetli olduğunu hatırlattı?',
      'Acıyı bastırmadan ama içinde de kaybolmadan, bugün kendine gösterebileceğin en sade şefkat ne olurdu?'
    ],
    kibir_haklilik: [
      'Burada gerçekten hakikati mi savunuyorsun, yoksa yanıldığını kabul etmek ağır geldiği için mi direniyorsun?',
      'Karşındakinin yerinde olsaydın ve yalnızca onun gördüğü pencereden baksaydın, bu olayda haklılık payı ne olurdu?',
      'Haklı çıkma arzusunu bir kenara bıraktığında geriye kalan en dürüst tavır ne olur?'
    ],
    kararsizlik: [
      'Seni kararsız bırakan şey bilginin eksikliği mi, yoksa yanlış seçim yapma ve pişman olma korkusu mu?',
      'Beş yıl sonraki sakin halin bugüne dönüp baksa, hangi seçeneği korkudan, hangisini dürüstlükten seçtiğini söylerdi?',
      'Mükemmel garantiyi beklemeden, bugün vicdanına en yakın duran ilk küçük adım ne?'
    ],
    iliski: [
      'Karşındaki kişide seni en çok yoran o davranış, kendi içinde de bir yere dokunuyor olabilir mi?',
      'Ondan beklediğin şeyi açıkça dile mi getirdin, yoksa sessizce anlaşılmayı mı umuyorsun?',
      'Gönül yıkmadan ama kendi sınırını da incitmeden söyleyebileceğin en yalın ve dürüst cümle ne olurdu?'
    ],
    yalnizlik: [
      'Şu an aradığın şey kalabalık bir çevre mi, yoksa gerçekten duyulmak ve kendi içinde barışmak mı?',
      'Başkalarından beklediğin o anlayışı ve sabrı son zamanlarda kendine ne kadar gösterdin?',
      'Bugün bu sessizliği bir eksiklik gibi değil bir dinlenme alanı gibi görsen, kendine ilk ne söylerdin?'
    ],
    zan: [
      'Emin olduğun o yorumu bir kenara bırakıp yalnızca çıplak olgulara baksan, elinde kesin olarak ne kalır?',
      'Zihninin bu olaya giydirdiği en karanlık zan, geçmişteki hangi eski kırgınlığın yankısı olabilir?',
      'Kendi kalıbını bir parça esnetip başka bir ihtimale yer açsan, bu meseleye nasıl bakardın?'
    ],
    kendini_bilme: [
      'Şu an yazdığın bu düşüncenin hemen altında duran, henüz adını koymadığın asıl duygu ne?',
      'Günlük gürültü ve başkalarının beklentileri sustuğunda, bu konuda gerçekten neye ihtiyacın var?',
      'Sözün bittiği yerde, bugün kendi hakikatine bir adım daha yaklaşmak için bırakman ya da yapman gereken en sade şey ne?'
    ]
  };

  const STEP_META = [
    { index: 0, title: 'Zan ve Perde', subtitle: 'Algı ile hakikati ayırmak' },
    { index: 1, title: 'Gönül ve Nefs', subtitle: 'Öz ile tutunmayı görmek' },
    { index: 2, title: 'Sükûnet ve Adım', subtitle: 'Gürültü dindiğinde kalan duruş' }
  ];

  function getSocraticQuestion(hal, stepIndex) {
    const bank = SOCRATIC_BANK[hal] || SOCRATIC_BANK.kendini_bilme;
    return bank[Math.min(stepIndex, bank.length - 1)];
  }

  function getDailyThresholdQuote(dateObj) {
    const esikList = HIKMET_CORPUS.filter((q) => q.esik);
    const d = dateObj || new Date();
    const dayIndex = Math.floor(d.getTime() / (1000 * 60 * 60 * 24));
    return esikList[dayIndex % esikList.length];
  }

  function pickDualEchoes(hal, seedNum) {
    const seed = Math.abs(Number(seedNum) || 0);
    const irfanMatches = HIKMET_CORPUS.filter((q) => q.aile === 'irfan' && q.haller.includes(hal));
    const stoaMatches = HIKMET_CORPUS.filter((q) => q.aile === 'stoa' && q.haller.includes(hal));

    const irfanPool = irfanMatches.length > 0
      ? irfanMatches
      : HIKMET_CORPUS.filter((q) => q.aile === 'irfan');
    const stoaPool = stoaMatches.length > 0
      ? stoaMatches
      : HIKMET_CORPUS.filter((q) => q.aile === 'stoa');

    return [irfanPool[seed % irfanPool.length], stoaPool[seed % stoaPool.length]];
  }

  // Sıfır-uydurma doğrulayıcı: Yapay zekâ çıktısından yalnızca HIKMET_CORPUS'ta
  // gerçekten var olan 1 irfan + 1 stoa ID çiftini kabul eder.
  function parseGroundedEchoIds(rawText) {
    if (!rawText || typeof rawText !== 'string') return null;
    const match = rawText.match(/\{[\s\S]*\}/);
    if (!match) return null;

    try {
      const parsed = JSON.parse(match[0]);
      const irfan = HIKMET_CORPUS.find((q) => q.id === parsed.irfanId && q.aile === 'irfan');
      const stoa = HIKMET_CORPUS.find((q) => q.id === parsed.stoaId && q.aile === 'stoa');
      if (irfan && stoa) return [irfan, stoa];
      return null;
    } catch (_) {
      return null;
    }
  }

  function buildSocraticSystemPrompt(stepIndex) {
    const layer = STEP_META[Math.min(stepIndex, 2)];
    return [
      'Sen "Ayna" adında sessiz, pohpohlamayan bir Sokratik muhasebe aynasısın.',
      'Dil tonun Yunus Emre sadeliğinde duru, sakin ve kadim hikmet/muhasebe inceliğinde olsun; yapay Osmanlıca kullanma.',
      'Asla kendini mürşit veya bilge ilan etme; övgü, öğüt, vaaz veya teşhis verme.',
      'Kullanıcının yazdığı somut ayrıntılara dayanarak YALNIZCA tek bir keskin ama nazik Türkçe soru sor.',
      `Bu adımdaki odak: ${layer.title} (${layer.subtitle}).`,
      'Alıntı veya yazar adı uydurma. Yanıtın en fazla 2 cümle ve tek bir soru olsun.'
    ].join(' ');
  }

  async function callProviderText(aiConfig, systemPrompt, turns, timeoutMs) {
    if (!aiConfig || aiConfig.provider === 'offline') return null;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs || 12000);

    try {
      if (aiConfig.provider === 'gemini') {
        if (!aiConfig.geminiApiKey) return null;
        const model = aiConfig.geminiModel || 'gemini-2.5-flash';
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(aiConfig.geminiApiKey)}`;

        const contents = turns.map((t) => ({
          role: t.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: t.content }]
        }));

        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: { temperature: 0.6, maxOutputTokens: 180 }
          }),
          signal: controller.signal
        });
        if (!res.ok) return null;
        const data = await res.json();
        const text = data && data.candidates && data.candidates[0] &&
          data.candidates[0].content && data.candidates[0].content.parts &&
          data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text;
        return text ? text.trim() : null;
      }

      if (aiConfig.provider === 'ollama') {
        if (!aiConfig.ollamaUrl || !aiConfig.ollamaModel) return null;
        const endpoint = aiConfig.ollamaUrl.replace(/\/+$/, '') + '/api/chat';
        const messages = [{ role: 'system', content: systemPrompt }];
        for (const t of turns) {
          messages.push({ role: t.role === 'assistant' ? 'assistant' : 'user', content: t.content });
        }
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model: aiConfig.ollamaModel, messages, stream: false }),
          signal: controller.signal
        });
        if (!res.ok) return null;
        const data = await res.json();
        const text = data && data.message && data.message.content ? data.message.content.trim() : '';
        return text || null;
      }

      return null;
    } catch (_) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function generateSocraticQuestion(aiConfig, hal, turns, stepIndex) {
    if (aiConfig && aiConfig.provider && aiConfig.provider !== 'offline') {
      const prompt = buildSocraticSystemPrompt(stepIndex);
      const reply = await callProviderText(aiConfig, prompt, turns, 12000);
      if (reply) {
        return { question: reply, source: aiConfig.provider };
      }
    }
    return { question: getSocraticQuestion(hal, stepIndex), source: 'offline' };
  }

  async function selectGroundedDualEchoes(aiConfig, hal, turns, seedNum) {
    if (aiConfig && aiConfig.provider && aiConfig.provider !== 'offline') {
      const catalog = HIKMET_CORPUS
        .map((q) => `${q.id} | ${q.aile} | ${q.yazar}: ${q.metin}`)
        .join('\n');
      const userTranscript = turns
        .filter((t) => t.role === 'user')
        .map((t, i) => `${i + 1}) ${t.content}`)
        .join('\n');

      const systemPrompt = [
        'Aşağıdaki doğrulanmış hikmet listesinden kullanıcının içsel hâline en derinden eşlik edecek',
        'TAM OLARAK 1 irfan ve 1 stoa ID seç. Yeni söz yazma, sadece JSON döndür:',
        '{"irfanId": "...", "stoaId": "..."}'
      ].join(' ');

      const userPrompt = `KULLANICI YAZILARI:\n${userTranscript}\n\nHİKMET LİSTESİ:\n${catalog}`;
      const raw = await callProviderText(
        aiConfig,
        systemPrompt,
        [{ role: 'user', content: userPrompt }],
        12000
      );
      const grounded = parseGroundedEchoIds(raw);
      if (grounded) return { echoes: grounded, source: aiConfig.provider };
    }
    return { echoes: pickDualEchoes(hal, seedNum), source: 'offline' };
  }

  async function testAiConnection(aiConfig) {
    if (!aiConfig || aiConfig.provider === 'offline') {
      return { ok: true, message: 'Yerel çevrimdışı motor aktif ve hazır.' };
    }
    const reply = await callProviderText(
      aiConfig,
      'Yalnızca "Hazır." yaz.',
      [{ role: 'user', content: 'Bağlantı testi' }],
      10000
    );
    if (reply) {
      return { ok: true, message: `Bağlantı başarılı (${aiConfig.provider}).` };
    }
    return {
      ok: false,
      message: aiConfig.provider === 'gemini'
        ? 'Gemini bağlantısı kurulamadı. API anahtarını ve model adını kontrol et.'
        : 'Yerel Ollama bağlantısı kurulamadı. Ollama çalışıyor mu ve CORS izinli mi kontrol et.'
    };
  }

  function summarizePatterns(entries, nowMs) {
    if (!Array.isArray(entries) || entries.length === 0) return null;
    const now = nowMs || Date.now();
    const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;
    const recent = entries.filter((e) => new Date(e.createdAt).getTime() >= sevenDaysAgo);
    if (recent.length === 0) return null;

    const counts = {};
    for (const e of recent) {
      const h = e.hal || 'kendini_bilme';
      counts[h] = (counts[h] || 0) + 1;
    }
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const [topHal, topCount] = sorted[0];
    const halMeta = HALLER[topHal] || HALLER.kendini_bilme;

    if (recent.length === 1) {
      return `Son 7 günde 1 tefekkür kaydın var; ağırlıklı tema: ${halMeta.short}.`;
    }
    return `Son 7 günde ${recent.length} kez aynaya baktın; en sık beliren tema ${halMeta.short} (${topCount} kez).`;
  }

  const DEGERLER = {
    durustluk: { id: 'durustluk', label: 'Dürüstlük', relatedHaller: ['zan', 'kibir_haklilik', 'kendini_bilme'] },
    sukunet: { id: 'sukunet', label: 'Sükûnet', relatedHaller: ['ofke', 'kaygi_belirsizlik'] },
    sefkat: { id: 'sefkat', label: 'Şefkat', relatedHaller: ['iliski', 'kayip_huzun', 'ofke'] },
    adalet: { id: 'adalet', label: 'Adalet', relatedHaller: ['ofke', 'iliski', 'kibir_haklilik'] },
    sabir: { id: 'sabir', label: 'Sabır', relatedHaller: ['kaygi_belirsizlik', 'kararsizlik', 'kayip_huzun'] },
    ozgurluk: { id: 'ozgurluk', label: 'İç Özgürlük', relatedHaller: ['onay_arayisi', 'yalnizlik'] },
    uretkenlik: { id: 'uretkenlik', label: 'Üretkenlik', relatedHaller: ['kararsizlik', 'kendini_bilme'] },
    tevazu: { id: 'tevazu', label: 'Tevazu', relatedHaller: ['kibir_haklilik', 'onay_arayisi'] }
  };

  function buildWeeklyCompass(entries, selectedValueIds, nowMs) {
    const activeIds = (Array.isArray(selectedValueIds) && selectedValueIds.length > 0
      ? selectedValueIds
      : ['durustluk', 'sukunet', 'sefkat']
    ).filter((id) => Boolean(DEGERLER[id]));

    const now = nowMs || Date.now();
    const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;
    const recent = (Array.isArray(entries) ? entries : [])
      .filter((e) => new Date(e.createdAt).getTime() >= sevenDaysAgo);

    const counts = {};
    for (const id of activeIds) counts[id] = 0;

    for (const entry of recent) {
      const explicitValues = Array.isArray(entry.values) ? entry.values : [];
      if (explicitValues.length > 0) {
        for (const vid of explicitValues) {
          if (counts[vid] !== undefined) counts[vid] += 1;
        }
      } else {
        // Eski kayıtlarda değer etiketi yoksa hâl üzerinden yumuşak eşleme
        for (const vid of activeIds) {
          if (DEGERLER[vid].relatedHaller.includes(entry.hal)) {
            counts[vid] += 1;
          }
        }
      }
    }

    const items = activeIds.map((id) => ({
      id,
      label: DEGERLER[id].label,
      count: counts[id]
    }));

    const silent = items.filter((i) => i.count === 0);
    const lived = items.filter((i) => i.count > 0).sort((a, b) => b.count - a.count);

    let reflectionPrompt;
    if (recent.length === 0) {
      reflectionPrompt = 'Bu hafta henüz bir muhasebe kaydın yok. Seçtiğin değerlerden hangisi bugün en çok dikkatini bekliyor?';
    } else if (silent.length > 0) {
      reflectionPrompt = `Bu hafta “${silent[0].label}” değerin kayıtlarda sessiz kaldı — bu bir dinginlikten mi, yoksa günün telaşına kapılmaktan mı?`;
    } else {
      reflectionPrompt = `Bu hafta en çok “${lived[0].label}” değerine temas ettin. Sözünle eylemin arasındaki mesafe sana ne söylüyor?`;
    }

    return {
      recentCount: recent.length,
      items,
      mostTouched: lived[0] || null,
      silentValues: silent,
      reflectionPrompt
    };
  }

  function mergeVaultBackup(currentVault, importedPayload) {
    if (!importedPayload || typeof importedPayload !== 'object') {
      throw new Error('Yedek dosyası geçerli bir nesne değil.');
    }

    const incomingEntries = Array.isArray(importedPayload.entries) ? importedPayload.entries : [];
    const existingEntries = Array.isArray(currentVault.entries) ? currentVault.entries : [];

    const byId = new Map();
    for (const e of existingEntries) {
      if (e && e.id) byId.set(e.id, e);
    }
    let addedCount = 0;
    for (const e of incomingEntries) {
      if (e && e.id && typeof e.clarity === 'string' && !byId.has(e.id)) {
        byId.set(e.id, e);
        addedCount += 1;
      }
    }

    const mergedEntries = Array.from(byId.values()).sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );

    const existingStars = Array.isArray(currentVault.starredIds) ? currentVault.starredIds : [];
    const incomingStars = Array.isArray(importedPayload.starredIds) ? importedPayload.starredIds : [];
    const mergedStars = Array.from(new Set([...existingStars, ...incomingStars]));

    const incomingValues = Array.isArray(importedPayload.values)
      ? importedPayload.values.filter((v) => Boolean(DEGERLER[v]))
      : [];
    const mergedValues = incomingValues.length > 0
      ? incomingValues.slice(0, 5)
      : (Array.isArray(currentVault.values) && currentVault.values.length > 0
        ? currentVault.values
        : ['durustluk', 'sukunet', 'sefkat']);

    return {
      entries: mergedEntries,
      starredIds: mergedStars,
      values: mergedValues,
      addedCount
    };
  }

  return {
    HALLER,
    DEGERLER,
    STEP_META,
    normalizeTr,
    checkCrisisSignal,
    detectHal,
    getSocraticQuestion,
    getDailyThresholdQuote,
    pickDualEchoes,
    parseGroundedEchoIds,
    generateSocraticQuestion,
    selectGroundedDualEchoes,
    testAiConnection,
    summarizePatterns,
    buildWeeklyCompass,
    mergeVaultBackup
  };
}));
