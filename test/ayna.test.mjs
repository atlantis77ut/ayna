import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { loadWisdomDirectory, validateWisdomEntries, renderCorpusModule } from '../scripts/build-corpus.mjs';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const { UI_STRINGS } = require('../js/i18n.js');
const { HALLER, HIKMET_CORPUS, localizeQuote } = require('../js/corpus.js');
const CRYPTO = require('../js/crypto.js');
const {
  DEGERLER,
  checkCrisisSignal,
  detectHal,
  getSocraticQuestion,
  getDailyThresholdQuote,
  pickDualEchoes,
  parseGroundedEchoIds,
  generateSocraticQuestion,
  selectGroundedDualEchoes,
  summarizePatterns,
  buildWeeklyCompass,
  mergeVaultBackup
} = require('../js/engine.js');

test('corpus integrity: 49+ entries, unique IDs, tefekkur prompts, all sages present', () => {
  assert.ok(HIKMET_CORPUS.length >= 48, `Expected at least 48 entries, got ${HIKMET_CORPUS.length}`);

  const ids = new Set();
  const authors = new Set();

  for (const item of HIKMET_CORPUS) {
    assert.ok(item.id && !ids.has(item.id), `Duplicate or missing id: ${item.id}`);
    ids.add(item.id);
    assert.ok(item.yazar && item.ekol && item.eser && item.metin, `Missing fields on ${item.id}`);
    assert.ok(item.tefekkur && item.tefekkur.endsWith('?'), `Missing or invalid tefekkur question on ${item.id}`);
    assert.ok(item.aile === 'irfan' || item.aile === 'stoa', `Invalid aile on ${item.id}`);
    assert.ok(Array.isArray(item.haller) && item.haller.length > 0, `Missing haller on ${item.id}`);
    for (const h of item.haller) {
      assert.ok(HALLER[h], `Unknown hal '${h}' on ${item.id}`);
    }
    authors.add(item.yazar);
  }

  const expectedSages = [
    'Yunus Emre', 'Mevlânâ', 'İmam Gazâlî', 'İbn Arabî',
    'Hacı Bektaş-ı Velî', 'Şems-i Tebrîzî', 'Ferîdüddin Attâr',
    'Niyâzî-i Mısrî', 'Sadreddin Konevî', 'Abdülkadir Geylânî',
    'Epiktetos', 'Marcus Aurelius', 'Seneca'
  ];
  for (const sage of expectedSages) {
    assert.ok(authors.has(sage), `Missing expected sage: ${sage}`);
  }
});

test('crypto-agile AES-256-GCM + PBKDF2-SHA512 encryption roundtrip and wrong-password rejection', async () => {
  assert.equal(CRYPTO.isAvailable(), true);

  const sampleVault = {
    entries: [{ id: 'ayna-1', clarity: 'Gönül kırmadan hakkımı savunacağım.', hal: 'ofke' }],
    starredIds: ['yunus-01', 'epiktetos-01'],
    ai: { provider: 'gemini', geminiApiKey: 'test-secret-key' }
  };

  const env1 = await CRYPTO.encryptJson(sampleVault, 'gizli-parola-2026');
  const env2 = await CRYPTO.encryptJson(sampleVault, 'gizli-parola-2026');

  assert.equal(CRYPTO.isEncryptedEnvelope(env1), true);
  assert.equal(env1.v, 2);
  assert.equal(env1.alg, 'AES-256-GCM');
  assert.equal(env1.kdf, 'PBKDF2-SHA512');
  assert.equal(env1.iterations, 600000);
  assert.notEqual(env1.salt, env2.salt, 'Salt must be random per encryption');
  assert.notEqual(env1.iv, env2.iv, 'IV must be random per encryption');
  assert.notEqual(env1.data, env2.data, 'Ciphertext must differ per encryption');

  const decrypted = await CRYPTO.decryptJson(env1, 'gizli-parola-2026');
  assert.deepEqual(decrypted, sampleVault);

  await assert.rejects(() => CRYPTO.decryptJson(env1, 'yanlis-parola'), /Parola hatalı/);
  await assert.rejects(() => CRYPTO.decryptJson({ ...env1, alg: 'AES-128-CBC' }, 'gizli-parola-2026'), /Desteklenmeyen şifreleme/);
  await assert.rejects(() => CRYPTO.encryptJson(sampleVault, '123'), /en az 4 karakter/);
});

test('parseGroundedEchoIds enforces zero-hallucination against HIKMET_CORPUS', () => {
  const valid = parseGroundedEchoIds('```json\n{"irfanId": "gazali-03", "stoaId": "epiktetos-03"}\n```');
  assert.ok(valid && valid.length === 2);
  assert.equal(valid[0].id, 'gazali-03');
  assert.equal(valid[1].id, 'epiktetos-03');

  // Uydurma ID reddedilmeli
  assert.equal(parseGroundedEchoIds('{"irfanId": "uydurma-99", "stoaId": "epiktetos-03"}'), null);
  // Yanlış aile eşleşmesi reddedilmeli
  assert.equal(parseGroundedEchoIds('{"irfanId": "epiktetos-01", "stoaId": "yunus-01"}'), null);
  // Bozuk metin reddedilmeli
  assert.equal(parseGroundedEchoIds('sadece düz metin'), null);
});

test('pickDualEchoes and async Socratic flows work cleanly offline and fallback safely', async () => {
  for (const hal of Object.keys(HALLER)) {
    const echoes = pickDualEchoes(hal, 0);
    assert.equal(echoes.length, 2);
    assert.equal(echoes[0].aile, 'irfan');
    assert.equal(echoes[1].aile, 'stoa');
  }

  const offlineQ = await generateSocraticQuestion({ provider: 'offline' }, 'ofke', [], 0);
  assert.equal(offlineQ.source, 'offline');
  assert.ok(offlineQ.question.length > 10);

  // Eksik anahtarlı gemini ayarı sessizce çevrimdışı motora düşmeli
  const fallbackQ = await generateSocraticQuestion({ provider: 'gemini', geminiApiKey: '' }, 'onay_arayisi', [], 1);
  assert.equal(fallbackQ.source, 'offline');
  assert.ok(fallbackQ.question.length > 10);

  const fallbackEchoes = await selectGroundedDualEchoes({ provider: 'gemini', geminiApiKey: '' }, 'onay_arayisi', [], 2);
  assert.equal(fallbackEchoes.source, 'offline');
  assert.equal(fallbackEchoes.echoes.length, 2);
});

test('detectHal, crisis safety, threshold quote, and 7-day pattern summary', () => {
  assert.equal(detectHal('İş yerinde çok emek verdim ama takdir edilmedim, görünmez hissediyorum.'), 'onay_arayisi');
  assert.equal(detectHal('Çok öfkeliyim, bana büyük haksızlık yapıldı ve kırgınım.'), 'ofke');
  assert.equal(detectHal('Gelecek çok belirsiz, yarın ne olacak diye kaygı duyuyorum.'), 'kaygi_belirsizlik');

  assert.equal(checkCrisisSignal('Artık yaşamak istemiyorum'), true);
  assert.equal(checkCrisisSignal('Bugün biraz yorgun ve kırgınım'), false);

  const threshold = getDailyThresholdQuote(new Date('2026-12-06T12:00:00Z'));
  assert.ok(threshold && threshold.esik === true);

  const now = new Date('2026-12-06T12:00:00Z').getTime();
  const summary = summarizePatterns([
    { hal: 'onay_arayisi', createdAt: '2026-12-05T10:00:00Z' },
    { hal: 'onay_arayisi', createdAt: '2026-12-04T10:00:00Z' },
    { hal: 'ofke', createdAt: '2026-11-01T10:00:00Z' }
  ], now);
  assert.ok(summary.includes('2 kez aynaya baktın'));
});

test('PWA manifest and static assets exist and manifest is valid JSON', () => {
  const manifestPath = path.join(ROOT, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.short_name, 'AYNA');
  assert.equal(manifest.display, 'standalone');
  assert.ok(fs.existsSync(path.join(ROOT, 'sw.js')));
  assert.ok(fs.existsSync(path.join(ROOT, 'icon.svg')));
  assert.ok(fs.existsSync(path.join(ROOT, 'server.mjs')));
});

test('buildWeeklyCompass highlights lived vs silent values over last 7 days', () => {
  assert.ok(Object.keys(DEGERLER).length >= 8);
  const now = new Date('2026-12-06T12:00:00Z').getTime();
  const compass = buildWeeklyCompass(
    [
      { id: '1', createdAt: '2026-12-05T10:00:00Z', hal: 'ofke', values: ['sukunet', 'sefkat'] },
      { id: '2', createdAt: '2026-12-04T10:00:00Z', hal: 'ofke', values: ['sukunet'] },
      { id: '3', createdAt: '2026-11-01T10:00:00Z', hal: 'zan', values: ['durustluk'] } // >7 days ago
    ],
    ['durustluk', 'sukunet', 'sefkat'],
    now
  );

  assert.equal(compass.recentCount, 2);
  assert.equal(compass.mostTouched.id, 'sukunet');
  assert.equal(compass.mostTouched.count, 2);
  assert.equal(compass.silentValues.length, 1);
  assert.equal(compass.silentValues[0].id, 'durustluk');
  assert.ok(compass.reflectionPrompt.includes('Dürüstlük'));
});

test('encrypted .ayna backup roundtrip and deduplicated mergeVaultBackup', async () => {
  const backupPayload = {
    format: 'ayna-backup',
    exportedAt: '2026-12-06T20:00:00Z',
    entries: [
      { id: 'e-1', createdAt: '2026-12-05T10:00:00Z', hal: 'ofke', clarity: 'Mevcut kayıt' },
      { id: 'e-2', createdAt: '2026-12-06T11:00:00Z', hal: 'zan', clarity: 'Yedekten gelen yeni kayıt' }
    ],
    starredIds: ['yunus-01', 'marcus-01'],
    values: ['durustluk', 'sabir'],
    customWisdom: [
      { id: 'custom-1', yazar: 'Sadi-i Şîrâzî', ekol: 'Hikmet', eser: 'Gülistân', metin: 'İnsanlar bir bedenin uzuvları gibidir.' },
      { id: 'custom-2', yazar: 'Seneca', ekol: 'Stoa', eser: 'Mektuplar', metin: 'Sakin zihin kendine yeter.' }
    ]
  };

  const encryptedBackup = await CRYPTO.encryptJson(backupPayload, 'yedek-parolasi');
  const decrypted = await CRYPTO.decryptJson(encryptedBackup, 'yedek-parolasi');

  const currentVault = {
    entries: [{ id: 'e-1', createdAt: '2026-12-05T10:00:00Z', hal: 'ofke', clarity: 'Mevcut kayıt' }],
    starredIds: ['yunus-01', 'epiktetos-01'],
    values: ['durustluk', 'sukunet', 'sefkat'],
    customWisdom: [
      { id: 'custom-1', yazar: 'Sadi-i Şîrâzî', ekol: 'Hikmet', eser: 'Gülistân', metin: 'İnsanlar bir bedenin uzuvları gibidir.', custom: true }
    ]
  };

  const merged = mergeVaultBackup(currentVault, decrypted);
  assert.equal(merged.addedCount, 1);
  assert.equal(merged.addedWisdomCount, 1);
  assert.equal(merged.entries.length, 2);
  assert.equal(merged.customWisdom.length, 2);
  assert.equal(merged.entries[0].id, 'e-2'); // newest first
  assert.deepEqual(new Set(merged.starredIds), new Set(['yunus-01', 'epiktetos-01', 'marcus-01']));
  assert.deepEqual(merged.values, ['durustluk', 'sabir']);
});

test('bilingual TR/EN parity: all UI keys, all 49 corpus EN translations, and English Socratic/compass logic', () => {
  const trKeys = Object.keys(UI_STRINGS.tr).sort();
  const enKeys = Object.keys(UI_STRINGS.en).sort();
  assert.deepEqual(enKeys, trKeys, 'EN and TR UI string keys must match exactly');

  for (const item of HIKMET_CORPUS) {
    assert.ok(item.en && item.en.yazar && item.en.ekol && item.en.eser && item.en.metin, `Missing EN translation on ${item.id}`);
    assert.ok(item.en.tefekkur && item.en.tefekkur.endsWith('?'), `Missing EN tefekkur question on ${item.id}`);
    const loc = localizeQuote(item, 'en');
    assert.equal(loc.metin, item.en.metin);
  }

  assert.equal(detectHal('I feel angry and resentful about how unfair this was.'), 'ofke');
  assert.equal(detectHal('I feel unseen and crave approval and praise at work.'), 'onay_arayisi');
  assert.equal(detectHal('I am anxious and worried about an uncertain future.'), 'kaygi_belirsizlik');
  assert.equal(checkCrisisSignal('I want to die'), true);

  for (const hal of Object.keys(HALLER)) {
    const q0 = getSocraticQuestion(hal, 0, 'en');
    const q1 = getSocraticQuestion(hal, 1, 'en');
    const q2 = getSocraticQuestion(hal, 2, 'en');
    assert.equal(new Set([q0, q1, q2]).size, 3, `Expected 3 distinct EN questions for ${hal}`);
  }

  const now = new Date('2026-12-06T12:00:00Z').getTime();
  const compassEn = buildWeeklyCompass(
    [{ id: '1', createdAt: '2026-12-05T10:00:00Z', hal: 'ofke', values: ['sukunet'] }],
    ['durustluk', 'sukunet'],
    now,
    'en'
  );
  assert.ok(compassEn.reflectionPrompt.includes('Honesty'));

  const summaryEn = summarizePatterns(
    [{ hal: 'onay_arayisi', createdAt: '2026-12-05T10:00:00Z' }],
    now,
    'en'
  );
  assert.ok(summaryEn.includes('seeking approval'));
});

test('open wisdom corpus: JSON files match js/corpus.js and schema validator rejects invalid PR entries', () => {
  const { haller, entries, files } = loadWisdomDirectory(path.join(ROOT, 'data', 'wisdom'));
  assert.ok(files.length >= 8, `Expected at least 8 wisdom JSON files, got ${files.length}`);
  assert.deepEqual(haller, HALLER);
  assert.deepEqual(entries, HIKMET_CORPUS);

  const expectedJs = renderCorpusModule(haller, entries);
  const actualJs = fs.readFileSync(path.join(ROOT, 'js', 'corpus.js'), 'utf8').replace(/\r\n/g, '\n');
  assert.equal(actualJs, expectedJs, 'js/corpus.js must stay in sync with data/wisdom/*.json');

  const validSample = {
    id: 'sadi-01',
    yazar: 'Sadi-i Şîrâzî',
    ekol: 'Hikmet',
    aile: 'irfan',
    eser: 'Gülistân',
    metin: 'İnsanlar bir bedenin uzuvları gibidir; bir uzuv ağrısa diğerleri huzur bulmaz.',
    tefekkur: 'Bugün başkasının derdine kendi derdin gibi kulak verebildin mi?',
    en: {
      yazar: 'Saadi Shirazi',
      ekol: 'Classical Wisdom',
      eser: 'Gulistan',
      metin: 'Human beings are members of a whole; when one limb aches, the others cannot remain at peace.',
      tefekkur: 'Did you listen to another person\'s burden today as if it were your own?'
    },
    haller: ['iliski', 'kendini_bilme'],
    esik: false,
    kaynak_notu: 'Gülistân, 1. Bâb, 10. Hikâye',
    katki: '@ornek'
  };

  assert.doesNotThrow(() => validateWisdomEntries([validSample], haller, 'sample'));
  assert.throws(() => validateWisdomEntries([{ ...validSample, id: 'Bad ID' }], haller), /id/);
  assert.throws(() => validateWisdomEntries([validSample, validSample], haller), /Tekrarlanan id/);
  assert.throws(() => validateWisdomEntries([{ ...validSample, tefekkur: 'Soru işaretsiz cümle.' }], haller), /tefekkur/);
  assert.throws(() => validateWisdomEntries([{ ...validSample, aile: 'diger' }], haller), /aile/);
  assert.throws(() => validateWisdomEntries([{ ...validSample, haller: ['bilinmeyen_hal'] }], haller), /Bilinmeyen hâl/);
  assert.throws(() => validateWisdomEntries([{ ...validSample, extraField: true }], haller), /Desteklenmeyen alan/);
});
