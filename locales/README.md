# Locales & Translation Quickstart / Prijevodi — brzi vodič

## English

### Current Official Locales
- `locales/hr.json` — **Croatian** (primary app language, 308 keys including Croatian `_few` plurals)
- `locales/en.json` — **English** (reference template for community translations, 301 keys)

> **Important:** `en.json` and `hr.json` are synced from the main Split Kontrola app and are **read-only** in community Pull Requests. To suggest a wording fix in Croatian or English, open a **Translation Issue** instead.

### Adding a New Language
1. Pick a valid code matching `/^[a-z]{2}(-[A-Z]{2})?$/` (e.g. `de`, `it`, `sl`, `fr`, `pt-BR`).
2. Copy `locales/en.json` to `locales/<code>.json` (UTF-8 without BOM, 2-space indent).
3. Translate **values only** — keep every key name, object structure, and `{{placeholder}}` intact.
4. Add an entry in `locales/registry.json` with `"status": "draft"`:
   ```json
   {
     "code": "de",
     "name": "German",
     "nativeName": "Deutsch",
     "dir": "ltr",
     "status": "draft",
     "maintainers": ["your-github-username"]
   }
   ```
5. Validate locally with Node.js 22+ (no `npm install` needed):
   ```bash
   node scripts/validate-locales.mjs --self-test
   node scripts/validate-locales.mjs
   ```
6. Open a Pull Request and complete the checklist (including AI/MT disclosure and CLA agreement).

Read the full rules and glossary in [`docs/en/translation-guide.md`](../docs/en/translation-guide.md).

---

## Hrvatski

### Službeni jezici
- `locales/hr.json` — **Hrvatski** (glavni jezik aplikacije, 308 ključeva uključujući hrvatsku množinu `_few`)
- `locales/en.json` — **Engleski** (referentni predložak za nove prijevode, 301 ključ)

> **Važno:** `en.json` i `hr.json` sinkroniziraju se iz glavne aplikacije i **ne smiju se mijenjati** u Pull Requestovima zajednice. Ako uočiš tipfeler ili bolji izraz za hrvatski ili engleski, otvori **Translation Issue**.

### Dodavanje novog jezika
1. Odaberi valjanu ISO oznaku prema uzorku `/^[a-z]{2}(-[A-Z]{2})?$/` (npr. `de`, `it`, `sl`, `pt-BR`).
2. Kopiraj `locales/en.json` u `locales/<code>.json` (UTF-8 bez BOM-a, uvlačenje 2 razmaka).
3. Prevedi **samo vrijednosti** — nazivi ključeva, struktura objekata i `{{placeholder}}` oznake moraju ostati isti.
4. Dodaj jezik u `locales/registry.json` sa `"status": "draft"`.
5. Provjeri lokalno pomoću Node.js 22+ (bez vanjskih paketa):
   ```bash
   node scripts/validate-locales.mjs --self-test
   node scripts/validate-locales.mjs
   ```
6. Otvori Pull Request i ispuni kontrolnu listu (uključujući napomenu o eventualnom AI/strojnom prijevodu i CLA pristanak).

Cijeli vodič i pojmovnik pročitaj u [`docs/hr/translation-guide.md`](../docs/hr/translation-guide.md).
