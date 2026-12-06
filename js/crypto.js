// Ayna — Kripto-Çevik Yerel Şifreleme Modülü (AES-256-GCM + PBKDF2-SHA512)
// AES-256 ve SHA-512, NIST/NSA CNSA 2.0'a göre kuantum sonrası (post-quantum) dayanıklıdır.
// Parola hiçbir zaman kaydedilmez; yalnızca açık oturum boyunca bellekte tutulur.

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AYNA_CRYPTO = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  const DEFAULT_ALG = 'AES-256-GCM';
  const DEFAULT_KDF = 'PBKDF2-SHA512';
  const DEFAULT_ITERATIONS = 600000;
  const LEGACY_V1_ITERATIONS = 150000;

  const KDF_HASH_MAP = {
    'PBKDF2-SHA512': 'SHA-512',
    'PBKDF2-SHA256': 'SHA-256'
  };

  function getCrypto() {
    if (typeof globalThis !== 'undefined' && globalThis.crypto && globalThis.crypto.subtle) {
      return globalThis.crypto;
    }
    return null;
  }

  function isAvailable() {
    return Boolean(getCrypto());
  }

  function toBase64(bytes) {
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(bytes).toString('base64');
    }
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function fromBase64(b64) {
    if (typeof Buffer !== 'undefined') {
      return new Uint8Array(Buffer.from(b64, 'base64'));
    }
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  async function deriveKey(passphrase, saltBytes, kdfName, iterations) {
    const c = getCrypto();
    if (!c) throw new Error('Web Crypto API bu ortamda kullanılamıyor.');
    const hash = KDF_HASH_MAP[kdfName];
    if (!hash) throw new Error(`Desteklenmeyen KDF algoritması: ${kdfName}`);

    const keyMaterial = await c.subtle.importKey(
      'raw',
      new TextEncoder().encode(passphrase),
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );
    return c.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: saltBytes,
        iterations,
        hash
      },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  function isEncryptedEnvelope(obj) {
    return Boolean(
      obj &&
      typeof obj === 'object' &&
      obj.encrypted === true &&
      typeof obj.salt === 'string' &&
      typeof obj.iv === 'string' &&
      typeof obj.data === 'string'
    );
  }

  async function encryptJson(payload, passphrase) {
    const c = getCrypto();
    if (!c) throw new Error('Web Crypto API bu ortamda kullanılamıyor.');
    if (!passphrase || passphrase.length < 4) {
      throw new Error('Parola en az 4 karakter olmalıdır.');
    }

    const salt = c.getRandomValues(new Uint8Array(16));
    const iv = c.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(passphrase, salt, DEFAULT_KDF, DEFAULT_ITERATIONS);
    const plaintext = new TextEncoder().encode(JSON.stringify(payload));
    const encryptedBuf = await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, plaintext);

    return {
      v: 2,
      encrypted: true,
      alg: DEFAULT_ALG,
      kdf: DEFAULT_KDF,
      iterations: DEFAULT_ITERATIONS,
      salt: toBase64(salt),
      iv: toBase64(iv),
      data: toBase64(new Uint8Array(encryptedBuf))
    };
  }

  async function decryptJson(envelope, passphrase) {
    const c = getCrypto();
    if (!c) throw new Error('Web Crypto API bu ortamda kullanılamıyor.');
    if (!isEncryptedEnvelope(envelope)) {
      throw new Error('Geçersiz şifreli veri formatı.');
    }

    const alg = envelope.alg || DEFAULT_ALG;
    if (alg !== DEFAULT_ALG) {
      throw new Error(`Desteklenmeyen şifreleme algoritması: ${alg}`);
    }

    // v1 (PBKDF2-SHA256 / 150k) geriye dönük uyumluluk + v2 (PBKDF2-SHA512 / 600k)
    const kdf = envelope.kdf || 'PBKDF2-SHA256';
    const iterations = Number(envelope.iterations) || LEGACY_V1_ITERATIONS;

    const salt = fromBase64(envelope.salt);
    const iv = fromBase64(envelope.iv);
    const cipherBytes = fromBase64(envelope.data);
    const key = await deriveKey(passphrase, salt, kdf, iterations);

    try {
      const plainBuf = await c.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipherBytes);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    } catch (_) {
      throw new Error('Parola hatalı veya veri bozulmuş.');
    }
  }

  return {
    DEFAULT_ALG,
    DEFAULT_KDF,
    DEFAULT_ITERATIONS,
    isAvailable,
    isEncryptedEnvelope,
    encryptJson,
    decryptJson
  };
}));
