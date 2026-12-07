# AYNA — Quiet Self-Inquiry & Wisdom Mirror

> *"I am neither a guru nor a sage — only a quiet mirror holding your own words back to you."*

**AYNA** (*Turkish for "Mirror"*) is an **anti-algorithmic, 100% local-first Progressive Web App (PWA)** for quiet daily self-reflection. Built with zero frameworks, zero external requests, and zero tracking.

🌐 **[Try Live Demo](https://atlantis77ut.github.io/ayna/)** · 🇹🇷 **[Türkçe README](./README.tr.md)** · 🤝 **[Contribute Wisdom](./CONTRIBUTING.md)**

![AYNA — Quiet Self-Inquiry & Wisdom Mirror](./assets/social-preview.png)

---

## Why AYNA? (The Anti-Engagement Manifesto)

Most modern software is engineered to capture your attention, flatter your ego, gamify your habits with streaks, and harvest your most intimate thoughts.

AYNA is built on the opposite premise:

1. **Designed to let you leave:** One quiet session a day, at most 3 Socratic questions. No streaks, no badges, no notifications, no infinite scroll. When clarity arrives, AYNA invites you to close the screen and return to your life.
2. **Never flatters, never preaches:** Instead of sycophantic AI replies or dogmatic advice, AYNA holds a calm Socratic mirror to your assumptions, hidden attachments, and next honest step.
3. **Radical privacy by architecture:** There is **no backend**. Every word you write stays strictly on your device, optionally locked with `AES-256-GCM` and `PBKDF2-SHA512` (600,000 iterations).
4. **Zero-hallucination, community-open wisdom:** Every philosophical quote comes from a verified, source-attributed JSON corpus (`data/wisdom/`) — never fabricated by an LLM.

---

## Key Features

* **3-Layer Socratic Mirror (`Reflect` / `Oturum`):** Automatically recognizes the theme of your reflection and walks through three calm layers — *Assumption & Veil*, *Heart & Ego*, and *Stillness & Step*.
* **Verified Wisdom Treasury (`62 Sources`, EN & TR):** Curated, attributed texts from Yunus Emre, Rumi (Mevlânâ), Al-Ghazali, Ibn Arabi, Hacı Bektaş, Shams, Attar, Niyazi Misri, Sadr al-Din al-Qunawi, Abd al-Qadir al-Gilani, and the Stoics (Epictetus, Marcus Aurelius, Seneca) — each paired with a reflection question.
* **Values–Action Compass (7-Day View):** Choose 1–5 core values (Honesty, Stillness, Compassion, Justice, Patience, Inner Freedom, Purpose, Humility) and quietly observe how your daily reflections align with them over the past week.
* **Zero External Network Requests:** Runs on 7 static local files (vanilla JS, HTML, CSS). No external font CDNs, no analytics, no cookies, no trackers.
* **Local-First Encryption & `.ayna` Backups:** Lock your journal locally with Web Crypto API (`AES-256-GCM` + `PBKDF2-SHA512`) and export/restore encrypted `.ayna` or plain JSON backups anytime.
* **Offline-First + Optional AI Engines:** Works completely offline by default. Optionally connect your own **Local Ollama** instance or **Gemini API key** directly from the browser for deeper Socratic inquiry.
* **Bilingual & Dual Theme:** Instant `EN` / `TR` switching and `Ink` (dark) / `Paper` (light) editorial themes.

---

## Zero-Dependency Architecture

AYNA requires **no `npm install`, no bundler, and no build step** to run.

```text
ayna/
├── index.html                   # Semantic single-page PWA shell
├── styles.css                   # Editorial Ink & Paper themes
├── manifest.json                # PWA manifest
├── sw.js                        # Offline Service Worker
├── server.mjs                   # Zero-dependency local dev server (Node 20+)
├── data/
│   └── wisdom/                  # Community-open verified wisdom JSON files + schema.json
├── scripts/
│   └── build-corpus.mjs         # Zero-dependency JSON validator & js/corpus.js generator
├── js/
│   ├── app.js                   # UI state, journal, compass & session flow
│   ├── engine.js                # Offline Socratic engine + optional Ollama / Gemini adapters
│   ├── corpus.js                # Generated from data/wisdom/*.json (works offline & via file://)
│   ├── crypto.js                # Web Crypto AES-256-GCM & PBKDF2-SHA512 vault
│   └── i18n.js                  # EN / TR localization
└── test/
    └── ayna.test.mjs            # Automated test suite (node --test)
```

---

## Run Locally & Test

### Option 1: Open directly
Clone the repository and open `index.html` in any modern browser.

### Option 2: Local static server (recommended for PWA / Service Worker)
Requires Node.js 20+:

```bash
git clone https://github.com/atlantis77ut/ayna.git
cd ayna
node server.mjs
```

Open `http://127.0.0.1:4173` in your browser.

### Validate Wisdom Corpus & Run Tests

```bash
node scripts/build-corpus.mjs --check
node --test test/ayna.test.mjs
```

---

## Privacy & Security Model

* **Zero telemetry:** Verify in your browser's DevTools Network tab — AYNA makes zero third-party network calls.
* **At-rest encryption:** When Journal Lock is enabled, entries are encrypted client-side using **AES-256-GCM** with keys derived via **PBKDF2-SHA512 (600,000 iterations)**. Symmetric 256-bit keys provide strong long-term post-quantum resistance.
* **Optional external calls:** Network requests occur *only* if you explicitly configure Gemini API or a local Ollama endpoint in Settings.

---

## Contributing

AYNA belongs to everyone who seeks clarity over noise. You don't even need to write code to contribute — you can add **verified wisdom entries** to `data/wisdom/`, propose one via **GitHub Issues**, or contribute translations and UX improvements.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the schema and submission steps.

---

## License

Released under the [MIT License](./LICENSE).
