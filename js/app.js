// Ayna — Minimalist Yerel PWA, AES-256-GCM Şifreleme ve Akıllı Ayna Akışı

(function () {
  const { HALLER, HIKMET_CORPUS } = window.AYNA_CORPUS;
  const CRYPTO = window.AYNA_CRYPTO;
  const {
    DEGERLER,
    STEP_META,
    checkCrisisSignal,
    detectHal,
    getDailyThresholdQuote,
    generateSocraticQuestion,
    selectGroundedDualEchoes,
    testAiConnection,
    summarizePatterns,
    buildWeeklyCompass,
    mergeVaultBackup
  } = window.AYNA_ENGINE;

  const STORAGE_KEYS = {
    vault: 'ayna_vault_v2',
    legacyEntries: 'ayna_entries_v1',
    prefs: 'ayna_prefs_v2' // Yalnızca tema gibi hassas olmayan arayüz tercihi
  };

  // --- Bellek İçi Kasa (Kilit açıkken yalnızca RAM'de durur) ---
  let activePassphrase = null;
  let isVaultLocked = false;
  let vault = {
    entries: [],
    starredIds: [],
    values: ['durustluk', 'sukunet', 'sefkat'],
    ai: {
      provider: 'offline',
      geminiApiKey: '',
      geminiModel: 'gemini-2.5-flash',
      ollamaUrl: 'http://localhost:11434',
      ollamaModel: 'gemma3:4b'
    }
  };

  let state = {
    hal: 'kendini_bilme',
    stepIndex: 0,
    initialThought: '',
    turns: [],
    echoes: [],
    selectedEchoId: null,
    selectedEntryValues: [],
    clarityRating: null,
    corpusFilter: 'all',
    selectedProviderDraft: 'offline',
    pendingEncryptedImport: null,
    busy: false
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- Tema Tercihi ---
  function loadTheme() {
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE_KEYS.prefs) || '{}');
      return p.theme === 'dark' ? 'dark' : 'light';
    } catch (_) {
      return 'light';
    }
  }

  function saveTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify({ theme }));
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
  }

  function toggleTheme() {
    const next = loadTheme() === 'dark' ? 'light' : 'dark';
    saveTheme(next);
    applyTheme(next);
  }

  // --- Kasa (Vault) Okuma / Yazma & Şifreleme ---
  function normalizeVault(raw) {
    const ai = (raw && raw.ai) || {};
    const validVals = Array.isArray(raw && raw.values)
      ? raw.values.filter((v) => Boolean(DEGERLER[v])).slice(0, 5)
      : [];
    return {
      entries: Array.isArray(raw && raw.entries) ? raw.entries : [],
      starredIds: Array.isArray(raw && raw.starredIds) ? raw.starredIds : [],
      values: validVals.length > 0 ? validVals : ['durustluk', 'sukunet', 'sefkat'],
      ai: {
        provider: ['offline', 'gemini', 'ollama'].includes(ai.provider) ? ai.provider : 'offline',
        geminiApiKey: typeof ai.geminiApiKey === 'string' ? ai.geminiApiKey : '',
        geminiModel: typeof ai.geminiModel === 'string' && ai.geminiModel ? ai.geminiModel : 'gemini-2.5-flash',
        ollamaUrl: typeof ai.ollamaUrl === 'string' && ai.ollamaUrl ? ai.ollamaUrl : 'http://localhost:11434',
        ollamaModel: typeof ai.ollamaModel === 'string' && ai.ollamaModel ? ai.ollamaModel : 'gemma3:4b'
      }
    };
  }

  async function persistVault() {
    if (activePassphrase && CRYPTO.isAvailable()) {
      const envelope = await CRYPTO.encryptJson(vault, activePassphrase);
      localStorage.setItem(STORAGE_KEYS.vault, JSON.stringify(envelope));
    } else {
      localStorage.setItem(STORAGE_KEYS.vault, JSON.stringify(vault));
    }
  }

  function initVaultOnLoad() {
    const rawStr = localStorage.getItem(STORAGE_KEYS.vault);
    if (!rawStr) {
      // Eski v1 kayıtları varsa sessizce taşı
      try {
        const legacy = JSON.parse(localStorage.getItem(STORAGE_KEYS.legacyEntries) || '[]');
        if (Array.isArray(legacy) && legacy.length > 0) {
          vault.entries = legacy;
          localStorage.setItem(STORAGE_KEYS.vault, JSON.stringify(vault));
          localStorage.removeItem(STORAGE_KEYS.legacyEntries);
        }
      } catch (_) { /* yoksay */ }
      updateModeHints();
      return;
    }

    try {
      const parsed = JSON.parse(rawStr);
      if (CRYPTO.isEncryptedEnvelope(parsed)) {
        isVaultLocked = true;
        $('lockOverlay').classList.remove('hidden');
        $('unlockPassInput').focus();
      } else {
        vault = normalizeVault(parsed);
        updateModeHints();
      }
    } catch (_) {
      updateModeHints();
    }
  }

  async function unlockVault() {
    const pass = $('unlockPassInput').value;
    const errEl = $('unlockError');
    errEl.classList.add('hidden');
    if (!pass) return;

    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEYS.vault) || '{}');
      const decrypted = await CRYPTO.decryptJson(raw, pass);
      vault = normalizeVault(decrypted);
      activePassphrase = pass;
      isVaultLocked = false;
      $('unlockPassInput').value = '';
      $('lockOverlay').classList.add('hidden');
      $('quickLockBtn').classList.remove('hidden');
      updateModeHints();
      renderJournal();
      renderCorpus(state.corpusFilter);
      renderSettings();
    } catch (err) {
      errEl.textContent = err.message || 'Parola hatalı.';
      errEl.classList.remove('hidden');
    }
  }

  function lockNow() {
    if (!activePassphrase) return;
    activePassphrase = null;
    isVaultLocked = true;
    vault = normalizeVault({});
    $('quickLockBtn').classList.add('hidden');
    $('unlockError').classList.add('hidden');
    $('unlockPassInput').value = '';
    $('lockOverlay').classList.remove('hidden');
    $('unlockPassInput').focus();
  }

  function updateModeHints() {
    const p = vault.ai.provider;
    const lockTag = activePassphrase ? ' • Şifreli' : '';
    const modeLabel = p === 'gemini'
      ? `Gemini (${vault.ai.geminiModel})`
      : p === 'ollama'
        ? `Yerel Ollama (${vault.ai.ollamaModel})`
        : 'Yerel • Çevrimdışı';
    $('modeStatusHint').textContent = `${modeLabel}${lockTag} • Reklamsız`;
    $('quickLockBtn').classList.toggle('hidden', !activePassphrase);
  }

  // --- Görünüm Geçişleri ---
  function switchView(viewName) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn[data-view]').forEach((b) => b.classList.remove('active'));
    const target = $('view-' + viewName);
    if (target) target.classList.add('active');
    const navBtn = document.querySelector(`.nav-btn[data-view="${viewName}"]`);
    if (navBtn) navBtn.classList.add('active');

    if (viewName === 'journal') renderJournal();
    if (viewName === 'corpus') renderCorpus(state.corpusFilter);
    if (viewName === 'settings') renderSettings();
  }

  function showStage(stageName) {
    ['threshold', 'crisis', 'dialogue', 'clarity', 'farewell'].forEach((s) => {
      $('stage-' + s).classList.toggle('hidden', s !== stageName);
    });
  }

  // --- Favori (İşaretleme) ---
  function isStarred(quoteId) {
    return vault.starredIds.includes(quoteId);
  }

  async function toggleStar(quoteId) {
    if (isStarred(quoteId)) {
      vault.starredIds = vault.starredIds.filter((id) => id !== quoteId);
    } else {
      vault.starredIds.push(quoteId);
    }
    await persistVault();
  }

  // --- Eşik & Oturum Akışı ---
  function initThreshold() {
    const quote = getDailyThresholdQuote();
    $('thresholdQuote').textContent = `“${quote.metin}”`;
    $('thresholdSource').textContent = `— ${quote.yazar}, ${quote.eser}`;
    $('corpusCount').textContent = `${HIKMET_CORPUS.length} kaynak`;
  }

  function renderThread(containerId) {
    const container = $(containerId);
    container.innerHTML = state.turns
      .map((turn) => {
        if (turn.role === 'user') {
          return `<div class="turn-user">${escapeHtml(turn.content)}</div>`;
        }
        return `
          <div class="turn-mirror">
            ${turn.layerTitle ? `<span class="layer-tag">${escapeHtml(turn.layerTitle)}</span>` : ''}
            <p>${escapeHtml(turn.content)}</p>
          </div>
        `;
      })
      .join('');
  }

  async function startSession() {
    const text = $('initialInput').value.trim();
    if (!text || state.busy || isVaultLocked) return;

    if (checkCrisisSignal(text)) {
      showStage('crisis');
      return;
    }

    state.busy = true;
    $('startBtn').disabled = true;
    $('startBtn').textContent = 'Dinliyorum...';

    try {
      state.initialThought = text;
      state.hal = detectHal(text);
      state.stepIndex = 0;
      state.turns = [{ role: 'user', content: text }];
      state.clarityRating = null;

      const { question, source } = await generateSocraticQuestion(vault.ai, state.hal, state.turns, 0);
      const srcNote = source === 'offline' ? '' : ` • ${source}`;
      state.turns.push({
        role: 'assistant',
        content: question,
        layerTitle: `1/3 • ${STEP_META[0].title}${srcNote}`
      });

      const halLabel = (HALLER[state.hal] || HALLER.kendini_bilme).label;
      $('detectedHalBadge').textContent = halLabel;
      $('stepCounter').textContent = 'Adım 1 / 3';
      $('nextStepBtn').textContent = 'Devam Et';
      renderThread('dialogueThread');
      $('answerInput').value = '';
      showStage('dialogue');
      $('answerInput').focus();
    } finally {
      state.busy = false;
      $('startBtn').disabled = false;
      $('startBtn').textContent = 'Aynaya Bak';
    }
  }

  async function advanceStep() {
    const answer = $('answerInput').value.trim();
    if (!answer || state.busy || isVaultLocked) return;

    if (checkCrisisSignal(answer)) {
      showStage('crisis');
      return;
    }

    state.busy = true;
    $('nextStepBtn').disabled = true;
    $('nextStepBtn').textContent = state.stepIndex === 2 ? 'Yankılar seçiliyor...' : 'Düşünüyorum...';

    try {
      state.turns.push({ role: 'user', content: answer });
      state.stepIndex += 1;

      if (state.stepIndex < 3) {
        const { question, source } = await generateSocraticQuestion(vault.ai, state.hal, state.turns, state.stepIndex);
        const srcNote = source === 'offline' ? '' : ` • ${source}`;
        state.turns.push({
          role: 'assistant',
          content: question,
          layerTitle: `${state.stepIndex + 1}/3 • ${STEP_META[state.stepIndex].title}${srcNote}`
        });
        $('stepCounter').textContent = `Adım ${state.stepIndex + 1} / 3`;
        renderThread('dialogueThread');
        $('answerInput').value = '';
        $('answerInput').focus();
      } else {
        await openClarityStage();
      }
    } finally {
      state.busy = false;
      $('nextStepBtn').disabled = false;
      $('nextStepBtn').textContent = state.stepIndex === 2 ? 'Yankılara Geç' : 'Devam Et';
    }
  }

  async function openClarityStage() {
    const seed = vault.entries.length + Date.now();
    const { echoes } = await selectGroundedDualEchoes(vault.ai, state.hal, state.turns, seed);
    state.echoes = echoes;
    state.selectedEchoId = state.echoes[0].id;

    const halLabel = (HALLER[state.hal] || HALLER.kendini_bilme).label;
    $('clarityHalBadge').textContent = halLabel;
    renderThread('summaryThread');
    renderDualEchoes();

    $('clarityInput').value = '';
    state.selectedEntryValues = [];
    renderClarityValueChips();
    document.querySelectorAll('#clarityRating .chip').forEach((c) => c.classList.remove('active'));
    showStage('clarity');
    $('clarityInput').focus();
  }

  function renderClarityValueChips() {
    const wrap = $('clarityValues');
    wrap.innerHTML = vault.values
      .map((vid) => {
        const d = DEGERLER[vid];
        if (!d) return '';
        const active = state.selectedEntryValues.includes(vid) ? 'active' : '';
        return `<button type="button" class="chip ${active}" data-entry-val="${escapeHtml(vid)}">${escapeHtml(d.label)}</button>`;
      })
      .join('');

    wrap.querySelectorAll('[data-entry-val]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const vid = chip.getAttribute('data-entry-val');
        if (state.selectedEntryValues.includes(vid)) {
          state.selectedEntryValues = state.selectedEntryValues.filter((v) => v !== vid);
        } else {
          state.selectedEntryValues.push(vid);
        }
        renderClarityValueChips();
      });
    });
  }

  function renderDualEchoes() {
    const grid = $('dualEchoesGrid');
    grid.innerHTML = state.echoes
      .map((q) => {
        const selected = q.id === state.selectedEchoId ? 'selected' : '';
        const starred = isStarred(q.id);
        return `
          <div class="echo-card ${selected}" data-echo-id="${escapeHtml(q.id)}" role="button" tabindex="0">
            <div>
              <div class="echo-tradition">${escapeHtml(q.ekol)}</div>
              <p class="echo-quote">“${escapeHtml(q.metin)}”</p>
              ${q.tefekkur ? `<p class="tefekkur-note">${escapeHtml(q.tefekkur)}</p>` : ''}
            </div>
            <div class="echo-footer">
              <p class="echo-meta">— ${escapeHtml(q.yazar)}, <em>${escapeHtml(q.eser)}</em></p>
              <button type="button" class="star-btn ${starred ? 'starred' : ''}" data-star-id="${escapeHtml(q.id)}">
                ${starred ? '★ İşaretli' : '☆ İşaretle'}
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    grid.querySelectorAll('.echo-card').forEach((card) => {
      card.addEventListener('click', (ev) => {
        if (ev.target.closest('.star-btn')) return;
        state.selectedEchoId = card.getAttribute('data-echo-id');
        renderDualEchoes();
      });
    });

    grid.querySelectorAll('.star-btn').forEach((btn) => {
      btn.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        await toggleStar(btn.getAttribute('data-star-id'));
        renderDualEchoes();
      });
    });
  }

  async function saveClarityAndFinish() {
    const clarity = $('clarityInput').value.trim();
    if (!clarity) {
      $('clarityInput').focus();
      return;
    }

    const chosenEcho = state.echoes.find((q) => q.id === state.selectedEchoId) || state.echoes[0];
    const entry = {
      id: 'ayna-' + Date.now(),
      createdAt: new Date().toISOString(),
      hal: state.hal,
      initialThought: state.initialThought,
      clarity,
      values: [...state.selectedEntryValues],
      rating: state.clarityRating || 'belirtilmedi',
      echo: chosenEcho
        ? { id: chosenEcho.id, yazar: chosenEcho.yazar, eser: chosenEcho.eser, metin: chosenEcho.metin }
        : null
    };

    vault.entries.unshift(entry);
    await persistVault();

    $('farewellClarityText').textContent = `“${clarity}”`;
    $('farewellEchoText').textContent = chosenEcho
      ? `Yankı: “${chosenEcho.metin}” — ${chosenEcho.yazar}, ${chosenEcho.eser}`
      : '';
    showStage('farewell');
  }

  function resetToThreshold() {
    $('initialInput').value = '';
    $('answerInput').value = '';
    $('clarityInput').value = '';
    $('nextStepBtn').textContent = 'Devam Et';
    showStage('threshold');
  }

  // --- Değer-Eylem Pusulası & Defter ---
  function renderCompass() {
    const compass = buildWeeklyCompass(vault.entries, vault.values);
    $('compassStats').innerHTML = compass.items
      .map((item) => {
        const cls = item.count === 0 ? 'compass-stat silent' : 'compass-stat';
        const suffix = item.count === 0 ? 'sessiz' : `${item.count} temas`;
        return `<span class="${cls}"><strong>${escapeHtml(item.label)}</strong> · ${escapeHtml(suffix)}</span>`;
      })
      .join('');
    $('compassQuestion').textContent = compass.reflectionPrompt;

    const picker = $('valuesPickerGrid');
    picker.innerHTML = Object.values(DEGERLER)
      .map((d) => {
        const active = vault.values.includes(d.id) ? 'active' : '';
        return `<button type="button" class="chip ${active}" data-pick-val="${escapeHtml(d.id)}">${escapeHtml(d.label)}</button>`;
      })
      .join('');

    picker.querySelectorAll('[data-pick-val]').forEach((chip) => {
      chip.addEventListener('click', async () => {
        const vid = chip.getAttribute('data-pick-val');
        if (vault.values.includes(vid)) {
          if (vault.values.length <= 1) return; // En az 1 değer kalsın
          vault.values = vault.values.filter((v) => v !== vid);
        } else {
          if (vault.values.length >= 5) return; // En fazla 5 değer
          vault.values.push(vid);
        }
        await persistVault();
        renderCompass();
      });
    });
  }

  function renderJournal() {
    renderCompass();
    const entries = vault.entries;
    const banner = $('patternBanner');
    const summary = summarizePatterns(entries);

    if (summary) {
      banner.textContent = summary;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }

    const list = $('journalList');
    if (entries.length === 0) {
      list.innerHTML = '<div class="empty-state">Henüz kaydedilmiş bir berraklık cümlen yok. İlk oturumunu tamamladığında burada görünecek.</div>';
      return;
    }

    list.innerHTML = entries
      .map((e) => {
        const dateStr = new Date(e.createdAt).toLocaleDateString('tr-TR', {
          day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });
        const halLabel = (HALLER[e.hal] || HALLER.kendini_bilme).label;
        const valTags = Array.isArray(e.values) && e.values.length > 0
          ? `<div class="entry-values">${e.values.map((v) => DEGERLER[v] ? `<span class="value-tag">${escapeHtml(DEGERLER[v].label)}</span>` : '').join('')}</div>`
          : '';
        return `
          <article class="entry-card">
            <div class="entry-head">
              <span>${escapeHtml(dateStr)}</span>
              <span class="hal-badge">${escapeHtml(halLabel)}</span>
            </div>
            <p class="entry-clarity">“${escapeHtml(e.clarity)}”</p>
            ${valTags}
            ${e.echo ? `<p class="entry-echo">“${escapeHtml(e.echo.metin)}” — ${escapeHtml(e.echo.yazar)} (${escapeHtml(e.echo.eser)})</p>` : ''}
          </article>
        `;
      })
      .join('');
  }

  // --- Hikmet Hazinesi ---
  function renderCorpus(filter) {
    state.corpusFilter = filter || 'all';
    const items = HIKMET_CORPUS.filter((q) => {
      if (state.corpusFilter === 'all') return true;
      if (state.corpusFilter === 'starred') return isStarred(q.id);
      if (state.corpusFilter === 'Stoa') return q.aile === 'stoa';
      return q.yazar === state.corpusFilter;
    });

    const list = $('corpusList');
    if (items.length === 0) {
      list.innerHTML = '<div class="empty-state">Henüz işaretlediğin bir hikmet yankısı yok. Hoşuna giden metinleri ☆ ile işaretleyebilirsin.</div>';
      return;
    }

    list.innerHTML = items
      .map((q) => {
        const starred = isStarred(q.id);
        return `
          <article class="entry-card">
            <div class="entry-head">
              <span>${escapeHtml(q.yazar)} • <em>${escapeHtml(q.eser)}</em></span>
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="hal-badge">${escapeHtml(q.ekol)}</span>
                <button type="button" class="star-btn ${starred ? 'starred' : ''}" data-corpus-star="${escapeHtml(q.id)}">
                  ${starred ? '★ İşaretli' : '☆ İşaretle'}
                </button>
              </div>
            </div>
            <p class="entry-clarity">“${escapeHtml(q.metin)}”</p>
            ${q.tefekkur ? `<p class="tefekkur-note">${escapeHtml(q.tefekkur)}</p>` : ''}
          </article>
        `;
      })
      .join('');

    list.querySelectorAll('[data-corpus-star]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await toggleStar(btn.getAttribute('data-corpus-star'));
        renderCorpus(state.corpusFilter);
      });
    });
  }

  // --- Ayarlar ---
  function selectProviderUi(provider) {
    state.selectedProviderDraft = provider;
    document.querySelectorAll('#providerPills .chip').forEach((c) => {
      c.classList.toggle('active', c.getAttribute('data-provider') === provider);
    });
    $('geminiFields').classList.toggle('hidden', provider !== 'gemini');
    $('ollamaFields').classList.toggle('hidden', provider !== 'ollama');
  }

  function readDraftAiConfig() {
    return {
      provider: state.selectedProviderDraft,
      geminiApiKey: $('geminiApiKey').value.trim(),
      geminiModel: $('geminiModel').value.trim() || 'gemini-2.5-flash',
      ollamaUrl: $('ollamaUrl').value.trim() || 'http://localhost:11434',
      ollamaModel: $('ollamaModel').value.trim() || 'gemma3:4b'
    };
  }

  function renderSettings() {
    selectProviderUi(vault.ai.provider);
    $('geminiApiKey').value = vault.ai.geminiApiKey;
    $('geminiModel').value = vault.ai.geminiModel;
    $('ollamaUrl').value = vault.ai.ollamaUrl;
    $('ollamaModel').value = vault.ai.ollamaModel;
    $('aiStatusMsg').textContent = '';
    $('aiStatusMsg').className = 'prompt-hint';

    const cryptoOk = CRYPTO.isAvailable();
    $('enableLockBox').classList.toggle('hidden', Boolean(activePassphrase) || !cryptoOk);
    $('disableLockBox').classList.toggle('hidden', !activePassphrase);
    $('lockMsg').textContent = '';

    if (!cryptoOk) {
      $('lockStatusDesc').textContent =
        'Web Crypto API bu bağlamda kapalı. Yerel şifrelemeyi kullanmak için uygulamayı "node server.mjs" ile localhost üzerinden açabilirsin.';
    } else if (activePassphrase) {
      $('lockStatusDesc').textContent =
        'Defterin şu an kripto-çevik AES-256-GCM + PBKDF2-SHA512 (kuantum dayanıklı simetrik) ile şifreli. Üst menüdeki 🔒 simgesiyle istediğin an kilitleyebilirsin.';
    } else {
      $('lockStatusDesc').textContent =
        'Parola belirlediğinde Ayna Defteri, işaretli yankılar ve API anahtarın tarayıcıda AES-256-GCM + PBKDF2-SHA512 ile şifrelenir.';
    }
  }

  // --- PWA Service Worker Kaydı (Yalnızca http/https üzerinde) ---
  function registerPwa() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  // --- Olaylar ---
  function bindEvents() {
    document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.getAttribute('data-view')));
    });

    $('brandBtn').addEventListener('click', () => switchView('session'));
    $('themeBtn').addEventListener('click', toggleTheme);
    $('settingsThemeBtn').addEventListener('click', toggleTheme);
    $('quickLockBtn').addEventListener('click', lockNow);

    $('unlockBtn').addEventListener('click', unlockVault);
    $('unlockPassInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') unlockVault();
    });

    $('startBtn').addEventListener('click', startSession);
    $('nextStepBtn').addEventListener('click', advanceStep);
    $('resetSessionBtn').addEventListener('click', resetToThreshold);
    $('crisisBackBtn').addEventListener('click', resetToThreshold);
    $('cancelClarityBtn').addEventListener('click', resetToThreshold);
    $('saveClarityBtn').addEventListener('click', saveClarityAndFinish);
    $('newSessionBtn').addEventListener('click', resetToThreshold);
    $('openJournalAfterBtn').addEventListener('click', () => {
      resetToThreshold();
      switchView('journal');
    });

    document.querySelectorAll('#clarityRating .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#clarityRating .chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        state.clarityRating = chip.getAttribute('data-rating');
      });
    });

    document.querySelectorAll('#corpusFilters .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#corpusFilters .chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderCorpus(chip.getAttribute('data-filter'));
      });
    });

    document.querySelectorAll('#providerPills .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        selectProviderUi(chip.getAttribute('data-provider'));
      });
    });

    $('saveSettingsBtn').addEventListener('click', async () => {
      vault.ai = readDraftAiConfig();
      await persistVault();
      updateModeHints();
      $('aiStatusMsg').className = 'status-ok';
      $('aiStatusMsg').textContent = 'Ayarlar yerel olarak kaydedildi.';
    });

    $('testAiBtn').addEventListener('click', async () => {
      const cfg = readDraftAiConfig();
      $('testAiBtn').disabled = true;
      $('aiStatusMsg').className = 'prompt-hint';
      $('aiStatusMsg').textContent = 'Bağlantı sınanıyor...';
      try {
        const result = await testAiConnection(cfg);
        $('aiStatusMsg').className = result.ok ? 'status-ok' : 'status-err';
        $('aiStatusMsg').textContent = result.message;
      } finally {
        $('testAiBtn').disabled = false;
      }
    });

    $('enableLockBtn').addEventListener('click', async () => {
      const p1 = $('newPassInput').value;
      const p2 = $('confirmPassInput').value;
      const msg = $('lockMsg');

      if (!p1 || p1.length < 4) {
        msg.className = 'status-err';
        msg.textContent = 'Parola en az 4 karakter olmalıdır.';
        return;
      }
      if (p1 !== p2) {
        msg.className = 'status-err';
        msg.textContent = 'Parolalar eşleşmiyor.';
        return;
      }

      try {
        activePassphrase = p1;
        await persistVault();
        $('newPassInput').value = '';
        $('confirmPassInput').value = '';
        updateModeHints();
        renderSettings();
      } catch (err) {
        activePassphrase = null;
        msg.className = 'status-err';
        msg.textContent = err.message || 'Şifreleme başlatılamadı.';
      }
    });

    $('disableLockBtn').addEventListener('click', async () => {
      if (!window.confirm('Yerel şifrelemeyi kaldırıp defteri kilitsiz saklamak istediğine emin misin?')) {
        return;
      }
      activePassphrase = null;
      await persistVault();
      updateModeHints();
      renderSettings();
    });

    function downloadFile(filename, content) {
      const blob = new Blob([content], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }

    function setBackupStatus(text, isError) {
      const el = $('backupStatusMsg');
      el.textContent = text;
      el.className = isError ? 'status-err' : 'status-ok';
    }

    async function applyImportedBackup(payload) {
      const merged = mergeVaultBackup(vault, payload);
      vault.entries = merged.entries;
      vault.starredIds = merged.starredIds;
      vault.values = merged.values;
      await persistVault();
      renderJournal();
      setBackupStatus(`Yedek başarıyla birleştirildi (${merged.addedCount} yeni kayıt eklendi).`, false);
    }

    $('toggleValuesEditorBtn').addEventListener('click', () => {
      $('compassValuesEditor').classList.toggle('hidden');
    });

    $('toggleBackupPanelBtn').addEventListener('click', () => {
      $('backupPanel').classList.toggle('hidden');
      $('backupStatusMsg').textContent = '';
      $('importPassBox').classList.add('hidden');
      state.pendingEncryptedImport = null;
    });

    $('exportEncryptedBtn').addEventListener('click', async () => {
      if (!CRYPTO.isAvailable()) {
        setBackupStatus('Web Crypto API bu bağlamda kapalı; şifreli yedek için localhost veya HTTPS gerekir.', true);
        return;
      }
      const pass = $('backupPassInput').value || activePassphrase;
      if (!pass || pass.length < 4) {
        setBackupStatus('Şifreli yedek için en az 4 karakterlik bir parola gir.', true);
        return;
      }
      try {
        const payload = {
          format: 'ayna-backup',
          exportedAt: new Date().toISOString(),
          entries: vault.entries,
          starredIds: vault.starredIds,
          values: vault.values
        };
        const envelope = await CRYPTO.encryptJson(payload, pass);
        downloadFile(`ayna-yedek-${new Date().toISOString().slice(0, 10)}.ayna`, JSON.stringify(envelope, null, 2));
        $('backupPassInput').value = '';
        setBackupStatus('Şifreli .ayna yedeği oluşturuldu ve indirildi.', false);
      } catch (err) {
        setBackupStatus(err.message || 'Şifreli yedek oluşturulamadı.', true);
      }
    });

    $('exportBtn').addEventListener('click', () => {
      const payload = {
        format: 'ayna-backup',
        exportedAt: new Date().toISOString(),
        entries: vault.entries,
        starredIds: vault.starredIds,
        values: vault.values
      };
      downloadFile(`ayna-defteri-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2));
      setBackupStatus('Düz JSON yedeği indirildi.', false);
    });

    $('importTriggerBtn').addEventListener('click', () => {
      $('importFileInput').value = '';
      $('importFileInput').click();
    });

    $('importFileInput').addEventListener('change', async (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;

      try {
        const text = await file.text();
        const parsed = JSON.parse(text);

        if (CRYPTO.isEncryptedEnvelope(parsed)) {
          state.pendingEncryptedImport = parsed;
          $('importPassInput').value = '';
          $('importPassBox').classList.remove('hidden');
          setBackupStatus('Şifreli .ayna dosyası algılandı. Parolanı girip birleştirebilirsin.', false);
          $('importPassInput').focus();
        } else {
          $('importPassBox').classList.add('hidden');
          state.pendingEncryptedImport = null;
          await applyImportedBackup(parsed);
        }
      } catch (_) {
        setBackupStatus('Dosya okunamadı; geçerli bir .ayna veya .json yedeği seç.', true);
      }
    });

    $('confirmImportBtn').addEventListener('click', async () => {
      if (!state.pendingEncryptedImport) return;
      const pass = $('importPassInput').value;
      if (!pass) return;

      try {
        const decrypted = await CRYPTO.decryptJson(state.pendingEncryptedImport, pass);
        await applyImportedBackup(decrypted);
        state.pendingEncryptedImport = null;
        $('importPassInput').value = '';
        $('importPassBox').classList.add('hidden');
      } catch (err) {
        setBackupStatus(err.message || 'Yedek parolası hatalı.', true);
      }
    });

    $('clearAllBtn').addEventListener('click', async () => {
      if (vault.entries.length === 0) return;
      if (window.confirm('Cihazındaki tüm Ayna Defteri kayıtları kalıcı olarak silinecek. Emin misin?')) {
        vault.entries = [];
        await persistVault();
        renderJournal();
      }
    });
  }

  // --- Başlat ---
  applyTheme(loadTheme());
  initThreshold();
  bindEvents();
  initVaultOnLoad();
  registerPwa();
})();
