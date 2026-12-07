// AYNA — Doğrulanmış Hikmet Havuzu Doğrulayıcı & Üretici (Sıfır Bağımlılık)
// Kullanım:
//   node scripts/build-corpus.mjs          -> data/wisdom/*.json dosyalarından js/corpus.js üretir
//   node scripts/build-corpus.mjs --check  -> JSON şemasını ve js/corpus.js senkronizasyonunu doğrular

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const WISDOM_DIR = path.join(ROOT, 'data', 'wisdom');
const CORPUS_OUT = path.join(ROOT, 'js', 'corpus.js');

const SKIP_FILES = new Set(['schema.json', 'haller.json']);
const ALLOWED_FIELDS = new Set([
  'id', 'yazar', 'ekol', 'aile', 'eser', 'metin', 'tefekkur', 'en', 'haller', 'esik', 'kaynak_notu', 'katki'
]);
const ALLOWED_EN_FIELDS = new Set(['yazar', 'ekol', 'eser', 'metin', 'tefekkur']);
const VALID_AILE = new Set(['irfan', 'stoa']);
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)+$/;

function isNonEmptyString(val, minLen = 1) {
  return typeof val === 'string' && val.trim().length >= minLen;
}

export function validateWisdomEntries(entries, haller, sourceLabel = 'wisdom') {
  if (!Array.isArray(entries)) {
    throw new Error(`[${sourceLabel}] JSON kök elemanı bir dizi (array) olmalıdır.`);
  }

  const seenIds = new Set();
  for (let i = 0; i < entries.length; i++) {
    const item = entries[i];
    const tag = `${sourceLabel}[${i}]${item && item.id ? ` (${item.id})` : ''}`;

    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new Error(`[${tag}] Her kayıt bir JSON nesnesi olmalıdır.`);
    }

    for (const key of Object.keys(item)) {
      if (!ALLOWED_FIELDS.has(key)) {
        throw new Error(`[${tag}] Desteklenmeyen alan: '${key}'.`);
      }
    }

    if (!isNonEmptyString(item.id, 3) || !ID_PATTERN.test(item.id)) {
      throw new Error(`[${tag}] 'id' küçük harf, rakam ve tire içermelidir (ör. 'yunus-07').`);
    }
    if (seenIds.has(item.id)) {
      throw new Error(`[${tag}] Tekrarlanan id: '${item.id}'.`);
    }
    seenIds.add(item.id);

    for (const field of ['yazar', 'ekol', 'eser']) {
      if (!isNonEmptyString(item[field], 2)) {
        throw new Error(`[${tag}] '${field}' alanı en az 2 karakter olmalıdır.`);
      }
    }
    if (!isNonEmptyString(item.metin, 10) || item.metin.length > 420) {
      throw new Error(`[${tag}] 'metin' 10 ile 420 karakter arasında olmalıdır.`);
    }
    if (!isNonEmptyString(item.tefekkur, 10) || item.tefekkur.length > 260 || !item.tefekkur.trim().endsWith('?')) {
      throw new Error(`[${tag}] 'tefekkur' 10-260 karakter arası olmalı ve '?' ile bitmelidir.`);
    }
    if (!VALID_AILE.has(item.aile)) {
      throw new Error(`[${tag}] 'aile' yalnızca 'irfan' veya 'stoa' olabilir.`);
    }
    if (typeof item.esik !== 'boolean') {
      throw new Error(`[${tag}] 'esik' alanı boolean (true/false) olmalıdır.`);
    }

    if (!item.en || typeof item.en !== 'object' || Array.isArray(item.en)) {
      throw new Error(`[${tag}] 'en' çeviri nesnesi zorunludur.`);
    }
    for (const key of Object.keys(item.en)) {
      if (!ALLOWED_EN_FIELDS.has(key)) {
        throw new Error(`[${tag}] 'en' içinde desteklenmeyen alan: '${key}'.`);
      }
    }
    for (const field of ['yazar', 'ekol', 'eser']) {
      if (!isNonEmptyString(item.en[field], 2)) {
        throw new Error(`[${tag}] 'en.${field}' alanı en az 2 karakter olmalıdır.`);
      }
    }
    if (!isNonEmptyString(item.en.metin, 10) || item.en.metin.length > 420) {
      throw new Error(`[${tag}] 'en.metin' 10 ile 420 karakter arasında olmalıdır.`);
    }
    if (!isNonEmptyString(item.en.tefekkur, 10) || item.en.tefekkur.length > 260 || !item.en.tefekkur.trim().endsWith('?')) {
      throw new Error(`[${tag}] 'en.tefekkur' 10-260 karakter arası olmalı ve '?' ile bitmelidir.`);
    }

    if (!Array.isArray(item.haller) || item.haller.length < 1 || item.haller.length > 4) {
      throw new Error(`[${tag}] 'haller' 1 ile 4 arası geçerli hâl anahtarı içermelidir.`);
    }
    const halSet = new Set();
    for (const h of item.haller) {
      if (!haller[h]) {
        throw new Error(`[${tag}] Bilinmeyen hâl anahtarı: '${h}'.`);
      }
      if (halSet.has(h)) {
        throw new Error(`[${tag}] 'haller' içinde tekrarlanan anahtar: '${h}'.`);
      }
      halSet.add(h);
    }

    if (item.kaynak_notu !== undefined && !isNonEmptyString(item.kaynak_notu, 5)) {
      throw new Error(`[${tag}] 'kaynak_notu' tanımlıysa en az 5 karakter olmalıdır.`);
    }
    if (item.katki !== undefined && !isNonEmptyString(item.katki, 2)) {
      throw new Error(`[${tag}] 'katki' tanımlıysa en az 2 karakter olmalıdır.`);
    }
  }

  return entries;
}

export function loadWisdomDirectory(wisdomDir = WISDOM_DIR) {
  const hallerPath = path.join(wisdomDir, 'haller.json');
  const haller = JSON.parse(fs.readFileSync(hallerPath, 'utf8'));

  const files = fs
    .readdirSync(wisdomDir)
    .filter((name) => name.endsWith('.json') && !SKIP_FILES.has(name))
    .sort((a, b) => a.localeCompare(b, 'en'));

  const combined = [];
  for (const file of files) {
    const raw = JSON.parse(fs.readFileSync(path.join(wisdomDir, file), 'utf8'));
    validateWisdomEntries(raw, haller, file);
    combined.push(...raw);
  }

  // Tüm dosyalar genelinde ID benzersizliğini doğrula
  validateWisdomEntries(combined, haller, 'data/wisdom/*');
  return { haller, entries: combined, files };
}

export function renderCorpusModule(haller, entries) {
  const hallerJson = JSON.stringify(haller, null, 2).replace(/\n/g, '\n  ');
  const corpusJson = JSON.stringify(entries, null, 2).replace(/\n/g, '\n  ');

  return [
    '// Doğrulanmış Kadim Hikmet Hazinesi (TR / EN Zero-Hallucination Curated Corpus)',
    '// BU DOSYA OTOMATİK ÜRETİLİR — Doğrudan düzenlemek yerine data/wisdom/*.json dosyalarını',
    '// güncelleyip `node scripts/build-corpus.mjs` komutunu çalıştırın.',
    '',
    '(function (root, factory) {',
    "  if (typeof module === 'object' && module.exports) {",
    '    module.exports = factory();',
    '  } else {',
    '    root.AYNA_CORPUS = factory();',
    '  }',
    "}(typeof self !== 'undefined' ? self : this, function () {",
    `  const HALLER = ${hallerJson};`,
    '',
    `  const HIKMET_CORPUS = ${corpusJson};`,
    '',
    '  function localizeQuote(quote, lang) {',
    '    if (!quote) return null;',
    "    if (lang === 'en' && quote.en) {",
    '      return {',
    '        ...quote,',
    '        yazar: quote.en.yazar,',
    '        ekol: quote.en.ekol,',
    '        eser: quote.en.eser,',
    '        metin: quote.en.metin,',
    '        tefekkur: quote.en.tefekkur',
    '      };',
    '    }',
    '    return quote;',
    '  }',
    '',
    '  function getHalLabel(halKey, lang) {',
    '    const h = HALLER[halKey] || HALLER.kendini_bilme;',
    "    return lang === 'en' ? h.label_en : h.label;",
    '  }',
    '',
    '  function getHalShort(halKey, lang) {',
    '    const h = HALLER[halKey] || HALLER.kendini_bilme;',
    "    return lang === 'en' ? h.short_en : h.short;",
    '  }',
    '',
    '  return { HALLER, HIKMET_CORPUS, localizeQuote, getHalLabel, getHalShort };',
    '}));',
    ''
  ].join('\n');
}

function main() {
  const isCheck = process.argv.includes('--check');
  const { haller, entries, files } = loadWisdomDirectory(WISDOM_DIR);
  const generated = renderCorpusModule(haller, entries);

  if (isCheck) {
    if (!fs.existsSync(CORPUS_OUT)) {
      console.error('js/corpus.js bulunamadı. Üretmek için: node scripts/build-corpus.mjs');
      process.exit(1);
    }
    const current = fs.readFileSync(CORPUS_OUT, 'utf8').replace(/\r\n/g, '\n');
    if (current !== generated) {
      console.error('js/corpus.js ile data/wisdom/*.json senkron değil! Güncellemek için: node scripts/build-corpus.mjs');
      process.exit(1);
    }
    console.log(`OK: ${files.length} hikmet dosyası (${entries.length} kaynak) doğrulandı ve js/corpus.js güncel.`);
    return;
  }

  fs.writeFileSync(CORPUS_OUT, generated, 'utf8');
  console.log(`Üretildi: js/corpus.js (${files.length} dosya, ${entries.length} doğrulanmış hikmet kaynağı).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
