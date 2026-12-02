# AGENTS.md — Contributor & AI Agent Instructions

This repository (`jizzy002/Split-Kontrola-Public-Contributions`) is the public community hub for **Split Kontrola** (<https://splitkontrola.aldjan.com>).

## 1. Repository Purpose & Boundaries

This repository hosts **only**:
- Community UI translations (`locales/*.json` + `locales/registry.json`)
- Bilingual user documentation (`docs/en/`, `docs/hr/`, `README.md`, `README.hr.md`)
- Public curated changelog (`CHANGELOG.md`) and GitHub Releases
- Public issue tracker (bug reports, feature requests, translation fixes)

The Split Kontrola application source code is **closed source (all rights reserved)**.
- **NEVER** add application source code, worker scripts, `package.json`, external npm dependencies, or build tooling.
- `scripts/validate-locales.mjs` runs on plain **Node.js 22+** with zero dependencies.

---

## 2. Workflow for Adding or Updating a Translation

1. **Choose a valid ISO 639-1 / BCP 47 code** matching `/^[a-z]{2}(-[A-Z]{2})?$/`:
   - Language-only: lowercase two-letter ISO 639-1 (e.g., `de`, `it`, `sl`, `fr`, `es`, `pl`).
   - Regional variant: lowercase language + hyphen + uppercase ISO 3166-1 alpha-2 country (e.g., `pt-BR`, `zh-CN`).
2. **Copy `locales/en.json` -> `locales/<code>.json`**:
   - Translate **values only**.
   - **Never** rename keys, add unapproved sections, or alter object nesting.
   - Add CLDR plural forms (`_zero`, `_one`, `_two`, `_few`, `_many`, `_other`) only for keys that already support plurals in `locales/en.json` (see `locales/hr.json` for a working example).
3. **Register the language in `locales/registry.json`**:
   - Set `"status": "draft"` (never mark `"complete"` yourself — a maintainer flips `"status": "complete"` after review).
   - Set `"dir"` (`"ltr"` or `"rtl"`), `"name"`, `"nativeName"`, and `"maintainers"` (GitHub username(s) without `@`).
4. **Optional attribution**: You may add your row to `CREDITS.md` (or a maintainer will add it on merge).
5. **Validate locally before opening a PR**:
   ```bash
   node scripts/validate-locales.mjs --self-test
   node scripts/validate-locales.mjs
   ```
   Fix **all** errors before committing.

---

## 3. Hard Rules for AI Agents

- **NEVER edit `locales/en.json` or `locales/hr.json`** — CI rejects PR edits to official reference locales.
- **NEVER edit `.github/workflows/**` or `scripts/**`** in community PRs.
- **NEVER add forbidden sections or dev keys**:
  - Top-level sections `admin`, `diagnostics`, `overviewAccess`, and `privacy` are strictly excluded (`privacy` and `admin` are maintainer-only).
  - Dev-only keys (`vehicle.apiId`, `vehicle.mapMarker`, `vehicle.detailNote`, `reports.manualLocation`, `reports.manualLocationToggle`, `brand.prototype`, `footer.prototype`, `stats.fixture`, `stats.fixtureDetail`, `map.simulatedPositions`) are strictly rejected.
- **Preserve every `{{placeholder}}` token verbatim** (`{{bus}}`, `{{count}}`, `{{distance}}`, `{{filter}}`, `{{id}}`, `{{lines}}`, `{{minutes}}`, `{{name}}`, `{{number}}`, `{{plate}}`, `{{route}}`, `{{time}}`) — never translate or rename text inside `{{...}}`.
- **Follow the glossary and tone** in `docs/en/translation-guide.md` and `docs/hr/translation-guide.md`:
  - UI copy is concise, clear, and **informal** (Croatian uses *ti* rather than *Vi*).
  - Do not introduce `<script`, `javascript:`, `onerror=`, `onload=`, or ASCII control characters.
- **Always disclose AI / machine translation** in the Pull Request description. AI-assisted translations stay `"status": "draft"` until reviewed by a fluent human speaker.
- **Never include personal data** (bus license plates, garage numbers, personal emails, or reporter GPS coordinates) in issues, docs, PRs, or commits.
- **Never add AI/model attribution** (`Co-authored-by`, model names, etc.) to commit messages or `CREDITS.md`.
- **Remind the human contributor** that submitting a PR requires agreeing to the **CC BY 4.0** license and **Contributor License Agreement (CLA)** in `CONTRIBUTING.md`.
