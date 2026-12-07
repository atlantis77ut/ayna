// Ayna — İki Dilli (TR / EN) Minimalist Yerel PWA, AES-256-GCM ve Akıllı Ayna

(function () {
  const { getStrings } = window.AYNA_I18N;
  const { HIKMET_CORPUS, localizeQuote, getHalLabel } = window.AYNA_CORPUS;
  const CRYPTO = window.AYNA_CRYPTO;
  const {
    DEGERLER,
    getStepMeta,
    getDegerLabel,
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
    prefs: 'ayna_prefs_v2'
  };

  let activePassphrase = null;
  let isVaultLocked = false;
  let currentLang = 'tr';

  let vault = {
    entries: [],
    starredIds: [],
    values: ['durustluk', 'sukunet', 'sefkat'],
    customWisdom: [],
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
  const t = () => getStrings(currentLang);

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- Tercihler (Tema + Dil) ---
  function loadPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE_KEYS.prefs) || '{}');
      const detected = (navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en';
      return {
        theme: p.theme === 'dark' ? 'dark' : 'light',
        lang: p.lang === 'en' || p.lang === 'tr' ? p.lang : detected
      };
    } catch (_) {
      return { theme: 'light', lang: 'tr' };
    }
  }

  function savePrefs(partial) {
    const next = { ...loadPrefs(), ...partial };
    localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(next));
    return next;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
  }

  function toggleTheme() {
    const next = loadPrefs().theme === 'dark' ? 'light' : 'dark';
    savePrefs({ theme: next });
    applyTheme(next);
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'tr';
    const str = t();
    document.documentElement.setAttribute('lang', currentLang);
    document.title = str.pageTitle;
    $('langBtn').textContent = currentLang === 'tr' ? 'EN' : 'TR';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (typeof str[key] === 'string') el.textContent = str[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (typeof str[key] === 'string') el.setAttribute('placeholder', str[key]);
    });

    initThreshold();
    updateModeHints();
    renderCorpusFilters();
    renderCorpus(state.corpusFilter);
    renderJournal();
    renderSettings();
    if (state.echoes.length > 0) {
      renderDualEchoes();
      renderClarityValueChips();
    }
    if (state.turns.length > 0) {
      $('detectedHalBadge').textContent = getHalLabel(state.hal, currentLang);
      $('clarityHalBadge').textContent = getHalLabel(state.hal, currentLang);
      $('stepCounter').textContent = str.stepLabel(Math.min(state.stepIndex + 1, 3));
      $('nextStepBtn').textContent = state.stepIndex === 2 ? str.toEchoesBtn : str.continueBtn;
    }
  }

  function setLanguage(lang) {
    savePrefs({ lang });
    applyLanguage(lang);
  }

  // --- Kasa (Vault) ---
  function normalizeVault(raw) {
    const ai = (raw && raw.ai) || {};
    const validVals = Array.isArray(raw && raw.values)
      ? raw.values.filter((v) => Boolean(DEGERLER[v])).slice(0, 5)
      : [];
    const validCustom = Array.isArray(raw && raw.customWisdom)
      ? raw.customWisdom.filter((w) => w && w.id && w.yazar && w.eser && w.metin).map((w) => ({ ...w, custom: true }))
      : [];
    return {
      entries: Array.isArray(raw && raw.entries) ? raw.entries : [],
      starredIds: Array.isArray(raw && raw.starredIds) ? raw.starredIds : [],
      values: validVals.length > 0 ? validVals : ['durustluk', 'sukunet', 'sefkat'],
      customWisdom: validCustom,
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
    } catch (_) {
      errEl.textContent = t().wrongPass;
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
    const str = t();
    const p = vault.ai.provider;
    const lockTag = activePassphrase ? str.modeEncrypted : '';
    const modeLabel = p === 'gemini'
      ? `Gemini (${vault.ai.geminiModel})`
      : p === 'ollama'
        ? `Ollama (${vault.ai.ollamaModel})`
        : str.modeOffline;
    $('modeStatusHint').textContent = `${modeLabel}${lockTag}${str.modeAdFree}`;
    $('quickLockBtn').classList.toggle('hidden', !activePassphrase);
  }

  // --- Görünümler ---
  function switchView(viewName) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn[data-view]').forEach((b) => b.classList.remove('active'));
    const target = $('view-' + viewName);
    if (target) target.classList.add('active');
    const navBtn = document.querySelector(`.nav-btn[data-view="${viewName}"]`);
    if (navBtn) navBtn.classList.add('active');

    if (viewName === 'journal') renderJournal();
    if (viewName === 'corpus') {
      renderCorpusFilters();
      renderCorpus(state.corpusFilter);
    }
    if (viewName === 'settings') renderSettings();
  }

  function showStage(stageName) {
    ['threshold', 'crisis', 'dialogue', 'clarity', 'farewell'].forEach((s) => {
      $('stage-' + s).classList.toggle('hidden', s !== stageName);
    });
  }

  // --- Favoriler ---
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

  function getAllWisdom() {
    return [...vault.customWisdom, ...HIKMET_CORPUS];
  }

  function updateCorpusCount() {
    $('corpusCount').textContent = t().corpusCount(getAllWisdom().length);
  }

  // --- Eşik & Oturum ---
  function initThreshold() {
    const quote = localizeQuote(getDailyThresholdQuote(), currentLang);
    $('thresholdQuote').textContent = `“${quote.metin}”`;
    $('thresholdSource').textContent = `— ${quote.yazar}, ${quote.eser}`;
    updateCorpusCount();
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
    if (state.busy || isVaultLocked) return;
    const text = $('initialInput').value.trim();
    if (!text) {
      $('initialError').textContent = t().emptyInitialErr;
      $('initialError').classList.remove('hidden');
      $('initialInput').focus();
      return;
    }
    $('initialError').classList.add('hidden');

    if (checkCrisisSignal(text)) {
      showStage('crisis');
      return;
    }

    const str = t();
    state.busy = true;
    $('startBtn').disabled = true;
    $('startBtn').textContent = str.listeningBtn;

    try {
      state.initialThought = text;
      state.hal = detectHal(text);
      state.stepIndex = 0;
      state.turns = [{ role: 'user', content: text }];
      state.clarityRating = null;

      const { question, source } = await generateSocraticQuestion(vault.ai, state.hal, state.turns, 0, currentLang);
      const layer = getStepMeta(0, currentLang);
      const srcNote = source === 'offline' ? '' : ` • ${source}`;
      state.turns.push({
        role: 'assistant',
        content: question,
        layerTitle: `1/3 • ${layer.title}${srcNote}`
      });

      $('detectedHalBadge').textContent = getHalLabel(state.hal, currentLang);
      $('stepCounter').textContent = str.stepLabel(1);
      $('nextStepBtn').textContent = str.continueBtn;
      renderThread('dialogueThread');
      $('answerInput').value = '';
      showStage('dialogue');
      $('answerInput').focus();
    } finally {
      state.busy = false;
      $('startBtn').disabled = false;
      $('startBtn').textContent = t().startBtn;
    }
  }

  async function advanceStep() {
    const answer = $('answerInput').value.trim();
    if (!answer || state.busy || isVaultLocked) return;

    if (checkCrisisSignal(answer)) {
      showStage('crisis');
      return;
    }

    const str = t();
    state.busy = true;
    $('nextStepBtn').disabled = true;
    $('nextStepBtn').textContent = state.stepIndex === 2 ? str.pickingEchoesBtn : str.thinkingBtn;

    try {
      state.turns.push({ role: 'user', content: answer });
      state.stepIndex += 1;

      if (state.stepIndex < 3) {
        const { question, source } = await generateSocraticQuestion(vault.ai, state.hal, state.turns, state.stepIndex, currentLang);
        const layer = getStepMeta(state.stepIndex, currentLang);
        const srcNote = source === 'offline' ? '' : ` • ${source}`;
        state.turns.push({
          role: 'assistant',
          content: question,
          layerTitle: `${state.stepIndex + 1}/3 • ${layer.title}${srcNote}`
        });
        $('stepCounter').textContent = str.stepLabel(state.stepIndex + 1);
        renderThread('dialogueThread');
        $('answerInput').value = '';
        if ($('answerCard') && typeof $('answerCard').scrollIntoView === 'function') {
          $('answerCard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        $('answerInput').focus();
      } else {
        await openClarityStage();
      }
    } finally {
      state.busy = false;
      $('nextStepBtn').disabled = false;
      $('nextStepBtn').textContent = state.stepIndex === 2 ? t().toEchoesBtn : t().continueBtn;
    }
  }

  async function openClarityStage() {
    const seed = vault.entries.length + Date.now();
    const { echoes } = await selectGroundedDualEchoes(vault.ai, state.hal, state.turns, seed, currentLang);
    state.echoes = echoes;
    state.selectedEchoId = state.echoes[0].id;

    $('clarityHalBadge').textContent = getHalLabel(state.hal, currentLang);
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
        const label = getDegerLabel(vid, currentLang);
        if (!label) return '';
        const active = state.selectedEntryValues.includes(vid) ? 'active' : '';
        return `<button type="button" class="chip ${active}" data-entry-val="${escapeHtml(vid)}">${escapeHtml(label)}</button>`;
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
    const str = t();
    const grid = $('dualEchoesGrid');
    grid.innerHTML = state.echoes
      .map((rawQ) => {
        const q = localizeQuote(rawQ, currentLang);
        const isSelected = q.id === state.selectedEchoId;
        const selected = isSelected ? 'selected' : '';
        const starred = isStarred(q.id);
        return `
          <article class="echo-card ${selected}" data-echo-id="${escapeHtml(q.id)}">
            <button type="button" class="echo-select-btn" data-echo-select="${escapeHtml(q.id)}" aria-pressed="${isSelected ? 'true' : 'false'}">
              <div class="echo-tradition">${escapeHtml(q.ekol)}</div>
              <p class="echo-quote">“${escapeHtml(q.metin)}”</p>
              ${q.tefekkur ? `<p class="tefekkur-note">${escapeHtml(q.tefekkur)}</p>` : ''}
            </button>
            <div class="echo-footer">
              <p class="echo-meta">— ${escapeHtml(q.yazar)}, <em>${escapeHtml(q.eser)}</em></p>
              <button type="button" class="star-btn ${starred ? 'starred' : ''}" data-star-id="${escapeHtml(q.id)}" aria-pressed="${starred ? 'true' : 'false'}">
                ${starred ? str.starredBtn : str.starBtn}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-echo-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedEchoId = btn.getAttribute('data-echo-select');
        renderDualEchoes();
      });
    });

    grid.querySelectorAll('.star-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await toggleStar(btn.getAttribute('data-star-id'));
        renderDualEchoes();
      });
    });
  }

  async function saveClarityAndFinish() {
    const clarity = $('clarityInput').value.trim();
    if (!clarity) {
      $('clarityError').textContent = t().emptyClarityErr;
      $('clarityError').classList.remove('hidden');
      $('clarityInput').focus();
      return;
    }
    $('clarityError').classList.add('hidden');

    const rawEcho = state.echoes.find((q) => q.id === state.selectedEchoId) || state.echoes[0];
    const locEcho = localizeQuote(rawEcho, currentLang);
    const entry = {
      id: 'ayna-' + Date.now(),
      createdAt: new Date().toISOString(),
      hal: state.hal,
      initialThought: state.initialThought,
      turns: state.turns.map((turn) => ({
        role: turn.role,
        content: turn.content,
        layerTitle: turn.layerTitle || ''
      })),
      clarity,
      values: [...state.selectedEntryValues],
      rating: state.clarityRating || 'belirtilmedi',
      echo: rawEcho
        ? { id: rawEcho.id, yazar: locEcho.yazar, eser: locEcho.eser, metin: locEcho.metin }
        : null
    };

    vault.entries.unshift(entry);
    await persistVault();

    $('farewellClarityText').textContent = `“${clarity}”`;
    $('farewellEchoText').textContent = locEcho
      ? `${t().echoPrefix}: “${locEcho.metin}” — ${locEcho.yazar}, ${locEcho.eser}`
      : '';
    showStage('farewell');
  }

  function resetToThreshold() {
    $('initialInput').value = '';
    $('initialError').classList.add('hidden');
    $('answerInput').value = '';
    $('clarityInput').value = '';
    $('clarityError').classList.add('hidden');
    $('nextStepBtn').textContent = t().continueBtn;
    showStage('threshold');
  }

  function hasSessionToday() {
    const today = new Date().toISOString().slice(0, 10);
    return vault.entries.some((e) => typeof e.createdAt === 'string' && e.createdAt.slice(0, 10) === today);
  }

  // --- Değer-Eylem Pusulası & Defter ---
  function renderCompass() {
    const str = t();
    const compass = buildWeeklyCompass(vault.entries, vault.values, Date.now(), currentLang);
    $('compassStats').innerHTML = compass.items
      .map((item) => {
        const cls = item.count === 0 ? 'compass-stat silent' : 'compass-stat';
        const suffix = item.count === 0 ? str.silentWord : str.touchWord(item.count);
        return `<span class="${cls}"><strong>${escapeHtml(item.label)}</strong> · ${escapeHtml(suffix)}</span>`;
      })
      .join('');
    $('compassQuestion').textContent = compass.reflectionPrompt;

    const picker = $('valuesPickerGrid');
    picker.innerHTML = Object.values(DEGERLER)
      .map((d) => {
        const active = vault.values.includes(d.id) ? 'active' : '';
        return `<button type="button" class="chip ${active}" data-pick-val="${escapeHtml(d.id)}">${escapeHtml(getDegerLabel(d.id, currentLang))}</button>`;
      })
      .join('');

    picker.querySelectorAll('[data-pick-val]').forEach((chip) => {
      chip.addEventListener('click', async () => {
        const vid = chip.getAttribute('data-pick-val');
        if (vault.values.includes(vid)) {
          if (vault.values.length <= 1) return;
          vault.values = vault.values.filter((v) => v !== vid);
        } else {
          if (vault.values.length >= 5) return;
          vault.values.push(vid);
        }
        await persistVault();
        renderCompass();
      });
    });
  }

  function renderJournal() {
    renderCompass();
    const str = t();
    const entries = vault.entries;
    const banner = $('patternBanner');
    const summary = summarizePatterns(entries, Date.now(), currentLang);

    if (summary) {
      banner.textContent = summary;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }

    const list = $('journalList');
    if (entries.length === 0) {
      list.innerHTML = `<div class="empty-state">${escapeHtml(str.emptyJournal)}</div>`;
      return;
    }

    const locale = currentLang === 'en' ? 'en-US' : 'tr-TR';
    list.innerHTML = entries
      .map((e) => {
        const dateStr = new Date(e.createdAt).toLocaleDateString(locale, {
          day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });
        const halLabel = getHalLabel(e.hal, currentLang);
        const valTags = Array.isArray(e.values) && e.values.length > 0
          ? `<div class="entry-values">${e.values.map((v) => getDegerLabel(v, currentLang) ? `<span class="value-tag">${escapeHtml(getDegerLabel(v, currentLang))}</span>` : '').join('')}</div>`
          : '';

        let echoHtml = '';
        if (e.echo) {
          const corpusMatch = e.echo.id ? HIKMET_CORPUS.find((q) => q.id === e.echo.id) : null;
          const loc = corpusMatch ? localizeQuote(corpusMatch, currentLang) : e.echo;
          echoHtml = `<p class="entry-echo">“${escapeHtml(loc.metin)}” — ${escapeHtml(loc.yazar)} (${escapeHtml(loc.eser)})</p>`;
        }

        let dialogueHtml = '';
        if (Array.isArray(e.turns) && e.turns.length > 0) {
          const items = e.turns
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
          dialogueHtml = `
            <details class="entry-dialogue">
              <summary>${escapeHtml(str.viewDialogueSummary)}</summary>
              <div class="thread entry-dialogue-thread">${items}</div>
            </details>
          `;
        }

        return `
          <article class="entry-card">
            <div class="entry-head">
              <span>${escapeHtml(dateStr)}</span>
              <span class="hal-badge">${escapeHtml(halLabel)}</span>
            </div>
            <p class="entry-clarity">“${escapeHtml(e.clarity)}”</p>
            ${valTags}
            ${echoHtml}
            ${dialogueHtml}
          </article>
        `;
      })
      .join('');
  }

  // --- Hikmet Hazinesi ---
  const SHORT_AUTHOR_LABELS = {
    'İmam Gazâlî': { tr: 'Gazâlî', en: 'Al-Ghazali' },
    'Hacı Bektaş-ı Velî': { tr: 'Hacı Bektaş', en: 'Haci Bektash' },
    'Şems-i Tebrîzî': { tr: 'Şems', en: 'Shams' },
    'Ferîdüddin Attâr': { tr: 'Attâr', en: 'Attar' },
    'Sadreddin Konevî': { tr: 'Konevî', en: 'Al-Qunawi' },
    'Abdülkadir Geylânî': { tr: 'Geylânî', en: 'Al-Gilani' }
  };

  function renderCorpusFilters() {
    const str = t();
    const filters = [
      { key: 'all', label: str.filterAll },
      { key: 'starred', label: str.filterStarred }
    ];
    if (vault.customWisdom.length > 0) {
      filters.push({ key: 'personal', label: str.filterPersonal });
    }

    const seenAuthors = new Set();
    let hasStoa = false;
    for (const q of HIKMET_CORPUS) {
      if (q.aile === 'stoa') {
        hasStoa = true;
        continue;
      }
      if (seenAuthors.has(q.yazar)) continue;
      seenAuthors.add(q.yazar);
      const short = SHORT_AUTHOR_LABELS[q.yazar];
      const label = short
        ? (currentLang === 'en' ? short.en : short.tr)
        : (currentLang === 'en' && q.en ? q.en.yazar : q.yazar);
      filters.push({ key: q.yazar, label });
    }
    if (hasStoa) {
      filters.push({ key: 'Stoa', label: str.filterStoa });
    }

    if (state.corpusFilter === 'personal' && vault.customWisdom.length === 0) {
      state.corpusFilter = 'all';
    }

    const wrap = $('corpusFilters');
    wrap.innerHTML = filters
      .map((f) => `<button type="button" class="chip ${state.corpusFilter === f.key ? 'active' : ''}" data-filter="${escapeHtml(f.key)}">${escapeHtml(f.label)}</button>`)
      .join('');

    wrap.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.corpusFilter = chip.getAttribute('data-filter');
        renderCorpusFilters();
        renderCorpus(state.corpusFilter);
      });
    });
  }

  function renderCorpus(filter) {
    state.corpusFilter = filter || 'all';
    updateCorpusCount();
    const str = t();
    const items = getAllWisdom().filter((q) => {
      if (state.corpusFilter === 'all') return true;
      if (state.corpusFilter === 'starred') return isStarred(q.id);
      if (state.corpusFilter === 'personal') return Boolean(q.custom);
      if (state.corpusFilter === 'Stoa') return q.aile === 'stoa';
      return q.yazar === state.corpusFilter;
    });

    const list = $('corpusList');
    if (items.length === 0) {
      list.innerHTML = `<div class="empty-state">${escapeHtml(str.emptyStarred)}</div>`;
      return;
    }

    list.innerHTML = items
      .map((rawQ) => {
        const q = rawQ.custom ? rawQ : localizeQuote(rawQ, currentLang);
        const starred = isStarred(q.id);
        const badgeText = q.ekol || str.wisdomPersonalBadge;
        const deleteBtn = rawQ.custom
          ? `<button type="button" class="star-btn" data-corpus-delete="${escapeHtml(q.id)}">${escapeHtml(str.deleteWisdomBtn)}</button>`
          : '';
        return `
          <article class="entry-card">
            <div class="entry-head">
              <span>${escapeHtml(q.yazar)} • <em>${escapeHtml(q.eser)}</em></span>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span class="hal-badge">${escapeHtml(badgeText)}</span>
                <button type="button" class="star-btn ${starred ? 'starred' : ''}" data-corpus-star="${escapeHtml(q.id)}">
                  ${starred ? str.starredBtn : str.starBtn}
                </button>
                ${deleteBtn}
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

    list.querySelectorAll('[data-corpus-delete]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!window.confirm(t().confirmDeleteWisdom)) return;
        const delId = btn.getAttribute('data-corpus-delete');
        vault.customWisdom = vault.customWisdom.filter((w) => w.id !== delId);
        vault.starredIds = vault.starredIds.filter((id) => id !== delId);
        await persistVault();
        renderCorpusFilters();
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
    const str = t();
    document.querySelectorAll('#settingsLangPills .chip').forEach((c) => {
      c.classList.toggle('active', c.getAttribute('data-set-lang') === currentLang);
    });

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
      $('lockStatusDesc').textContent = str.lockDescUnavailable;
    } else if (activePassphrase) {
      $('lockStatusDesc').textContent = str.lockDescOn;
    } else {
      $('lockStatusDesc').textContent = str.lockDescOff;
    }
  }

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
    $('langBtn').addEventListener('click', () => setLanguage(currentLang === 'tr' ? 'en' : 'tr'));
    $('quickLockBtn').addEventListener('click', lockNow);

    document.querySelectorAll('#settingsLangPills .chip').forEach((chip) => {
      chip.addEventListener('click', () => setLanguage(chip.getAttribute('data-set-lang')));
    });

    $('unlockBtn').addEventListener('click', unlockVault);
    $('unlockPassInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') unlockVault();
    });

    $('initialInput').addEventListener('input', () => $('initialError').classList.add('hidden'));
    $('clarityInput').addEventListener('input', () => $('clarityError').classList.add('hidden'));
    $('startBtn').addEventListener('click', startSession);
    $('nextStepBtn').addEventListener('click', advanceStep);
    $('resetSessionBtn').addEventListener('click', resetToThreshold);
    $('crisisBackBtn').addEventListener('click', resetToThreshold);
    $('cancelClarityBtn').addEventListener('click', resetToThreshold);
    $('saveClarityBtn').addEventListener('click', saveClarityAndFinish);
    $('newSessionBtn').addEventListener('click', () => {
      if (hasSessionToday() && !confirm(t().confirmAnotherSession)) return;
      resetToThreshold();
    });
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
      $('aiStatusMsg').textContent = t().settingsSaved;
    });

    $('testAiBtn').addEventListener('click', async () => {
      const cfg = readDraftAiConfig();
      $('testAiBtn').disabled = true;
      $('aiStatusMsg').className = 'prompt-hint';
      $('aiStatusMsg').textContent = t().testingConn;
      try {
        const result = await testAiConnection(cfg, currentLang);
        $('aiStatusMsg').className = result.ok ? 'status-ok' : 'status-err';
        $('aiStatusMsg').textContent = result.message;
      } finally {
        $('testAiBtn').disabled = false;
      }
    });

    $('enableLockBtn').addEventListener('click', async () => {
      const str = t();
      const p1 = $('newPassInput').value;
      const p2 = $('confirmPassInput').value;
      const msg = $('lockMsg');

      if (!p1 || p1.length < 4) {
        msg.className = 'status-err';
        msg.textContent = str.passMinErr;
        return;
      }
      if (p1 !== p2) {
        msg.className = 'status-err';
        msg.textContent = str.passMismatchErr;
        return;
      }

      try {
        activePassphrase = p1;
        await persistVault();
        $('newPassInput').value = '';
        $('confirmPassInput').value = '';
        updateModeHints();
        renderSettings();
      } catch (_) {
        activePassphrase = null;
        msg.className = 'status-err';
        msg.textContent = str.lockInitErr;
      }
    });

    $('disableLockBtn').addEventListener('click', async () => {
      if (!window.confirm(t().confirmDisableLock)) return;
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
      vault.customWisdom = merged.customWisdom;
      await persistVault();
      renderJournal();
      renderCorpusFilters();
      renderCorpus(state.corpusFilter);
      setBackupStatus(t().backupMerged(merged.addedCount), false);
    }

    function resetCustomWisdomForm() {
      $('customWisdomAuthor').value = '';
      $('customWisdomSource').value = '';
      $('customWisdomTradition').value = '';
      $('customWisdomText').value = '';
      $('customWisdomQuestion').value = '';
      $('customWisdomMsg').textContent = '';
      $('customWisdomMsg').className = 'prompt-hint';
    }

    $('toggleAddWisdomBtn').addEventListener('click', () => {
      const panel = $('addWisdomPanel');
      panel.classList.toggle('hidden');
      if (!panel.classList.contains('hidden')) {
        $('customWisdomMsg').textContent = '';
        $('customWisdomAuthor').focus();
      }
    });

    $('cancelCustomWisdomBtn').addEventListener('click', () => {
      resetCustomWisdomForm();
      $('addWisdomPanel').classList.add('hidden');
    });

    $('saveCustomWisdomBtn').addEventListener('click', async () => {
      const str = t();
      const yazar = $('customWisdomAuthor').value.trim();
      const eser = $('customWisdomSource').value.trim();
      const ekol = $('customWisdomTradition').value.trim() || str.wisdomPersonalBadge;
      const metin = $('customWisdomText').value.trim();
      const tefekkur = $('customWisdomQuestion').value.trim();
      const msg = $('customWisdomMsg');

      if (!yazar || !eser || !metin) {
        msg.className = 'status-err';
        msg.textContent = str.wisdomRequiredErr;
        return;
      }

      const item = {
        id: 'custom-' + Date.now(),
        yazar,
        ekol,
        eser,
        metin,
        tefekkur,
        custom: true,
        createdAt: new Date().toISOString()
      };

      vault.customWisdom.unshift(item);
      await persistVault();
      resetCustomWisdomForm();
      msg.className = 'status-ok';
      msg.textContent = str.wisdomAddedOk;
      renderCorpusFilters();
      renderCorpus('personal');
    });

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
      const str = t();
      if (!CRYPTO.isAvailable()) {
        setBackupStatus(str.backupCryptoUnavailable, true);
        return;
      }
      const pass = $('backupPassInput').value || activePassphrase;
      if (!pass || pass.length < 4) {
        setBackupStatus(str.backupPassMinErr, true);
        return;
      }
      try {
        const payload = {
          format: 'ayna-backup',
          exportedAt: new Date().toISOString(),
          entries: vault.entries,
          starredIds: vault.starredIds,
          values: vault.values,
          customWisdom: vault.customWisdom
        };
        const envelope = await CRYPTO.encryptJson(payload, pass);
        downloadFile(`ayna-yedek-${new Date().toISOString().slice(0, 10)}.ayna`, JSON.stringify(envelope, null, 2));
        $('backupPassInput').value = '';
        setBackupStatus(str.backupEncDone, false);
      } catch (err) {
        setBackupStatus(err.message || str.lockInitErr, true);
      }
    });

    $('exportBtn').addEventListener('click', () => {
      const payload = {
        format: 'ayna-backup',
        exportedAt: new Date().toISOString(),
        entries: vault.entries,
        starredIds: vault.starredIds,
        values: vault.values,
        customWisdom: vault.customWisdom
      };
      downloadFile(`ayna-defteri-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2));
      setBackupStatus(t().backupJsonDone, false);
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
          setBackupStatus(t().backupEncDetected, false);
          $('importPassInput').focus();
        } else {
          $('importPassBox').classList.add('hidden');
          state.pendingEncryptedImport = null;
          await applyImportedBackup(parsed);
        }
      } catch (_) {
        setBackupStatus(t().backupReadErr, true);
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
      } catch (_) {
        setBackupStatus(t().backupWrongPass, true);
      }
    });

    $('clearAllBtn').addEventListener('click', async () => {
      if (vault.entries.length === 0) return;
      if (window.confirm(t().confirmClearAll)) {
        vault.entries = [];
        await persistVault();
        renderJournal();
      }
    });
  }

  // --- Başlat ---
  const prefs = loadPrefs();
  applyTheme(prefs.theme);
  bindEvents();
  initVaultOnLoad();
  applyLanguage(prefs.lang);
  registerPwa();
})();
