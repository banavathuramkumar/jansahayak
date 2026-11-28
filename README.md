# JANSAHAYAK (जनसहायक)

> **Government Benefits. Your Language. Your Voice.**
> Independent assistive project. Not affiliated with any government body.

JANSAHAYAK is a voice-first, multilingual citizen assistant prototype that helps Indian citizens—especially villagers, elderly citizens, tribal communities, and people with limited literacy—discover welfare schemes, check eligibility, understand documents, and prepare applications without paying middlemen.

---

## Quick Start (Keyless Demo Mode)

No API keys and no `.env` file are required.

```bash
docker compose up --build
```

Then open **http://localhost:3000** in your browser.

For local development without Docker:
```bash
cd frontend && npm install && npm run build
cd ..
pip install -r backend/requirements.txt
uvicorn backend.main:app --host 0.0.0.0 --port 3000
```

---

## Honest Language Support Table

| Coverage Tier | Languages | Status |
| :--- | :--- | :--- |
| **Voice + Full UI & Schemes** | English (`en`), Hindi (`hi`), Telugu (`te`), Tamil (`ta`), Kannada (`kn`), Malayalam (`ml`), Bengali (`bn`), Marathi (`mr`) | `voice_full` (browser SpeechRecognition/speechSynthesis with text fallback) |
| **Text Fallback (Scheduled)** | Gujarati, Punjabi, Odia, Assamese, Urdu, Nepali, Maithili, Konkani | `text_only` (falls back to Hindi/English text with visible notice) |
| **Planned (Community Data Needed)** | Sindhi, Kashmiri, Dogri, Bodo, Manipuri, Sanskrit, Santali, Gondi, Kui, Ho, Khasi, Garo, Tulu, Kodava, Bhili | `planned` ("Planned: help us collect data" + nearest major language fallback) |

---

## How to Add a New Language

1. Add an entry to `backend/data/languages.json` with `code`, `english_name`, `native_name`, `script`, `bcp47`, `status`, `strings_file`, and `fallback_code`.
2. Create `backend/data/strings/<code>.json` (copy `en.json` and translate the keys).
3. Optionally add the language key under `names` in `backend/data/schemes.json`.

---

## Architecture

```text
+---------------------------------------------------------------+
|  Browser (React + Vite + Three.js + GSAP + Lenis + @fontsource)|
|  - SpeechRecognition / speechSynthesis (keyless defaults)     |
|  - 3D Hero Orb, Globe, Shield + 2D SVG/CSS fallbacks          |
+------------------------------+--------------------------------+
                               | HTTP / JSON (port 3000)
                               v
+---------------------------------------------------------------+
|  FastAPI Backend (backend/main.py)                            |
|  - /api/languages & /api/languages/detect (Unicode + Hinglish)|
|  - /api/assistant/query (TF-IDF retrieval + provider adapters)|
|  - /api/eligibility/check (JSON-condition rules engine)       |
|  - /api/scanner/analyze (Consent-first, masked IDs)           |
|  - /api/whatsapp/webhook (Meta handshake + local simulator)   |
+------------------------------+--------------------------------+
                               | SQLAlchemy (DATABASE_URL)
                               v
+---------------------------------------------------------------+
|  SQLite (./data/jansahayak.db) — swappable to PostgreSQL      |
+---------------------------------------------------------------+
```

---

## Simulated vs. Real Features

- **Real:** Multilingual UI switching, Unicode + mixed-script (Hinglish/Tenglish/Tanglish) detection, TF-IDF scheme retrieval over 12 seeded schemes, JSON-condition eligibility engine, consent-first identifier masking, SQLite persistence (saved schemes, profile, assisted mode), Meta WhatsApp webhook verification handshake, browser Web Speech API voice I/O.
- **Simulated Demo:** Document OCR extraction (`SIMULATED DEMO`), Application Tracker statuses (`SIMULATED, not connected to any official portal`), WhatsApp message sending when `WHATSAPP_ACCESS_TOKEN` is unset.

## Known Limits

- Browser `SpeechRecognition` support varies by browser and OS (Chrome/Edge support most `*-IN` locales; Firefox/Safari may fall back to the built-in text box).
- Scheme rules in `schemes.json` are illustrative snapshots; citizens must always verify final rules on official government portals.
- Never enter OTPs, UPI PINs, or passwords.
