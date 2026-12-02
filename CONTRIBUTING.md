# Contributing to Split Kontrola

[English](CONTRIBUTING.md) | [Hrvatski](docs/hr/contributing.md)

Thank you for helping improve **Split Kontrola** (<https://splitkontrola.aldjan.com>)!

This public repository exists for:
1. **UI translations** (`locales/`)
2. **Bilingual documentation** (`docs/en/`, `docs/hr/`)
3. **User-facing bug reports, feature requests, and translation fixes** (via GitHub Issues)

> **Note:** The Split Kontrola application itself is **closed source (all rights reserved)**. Never submit application code, worker logic, `package.json`, or npm dependencies to this repository.

---

## 1. Contributor License Agreement (CLA) & Licensing

All files in this repository are licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)** (see [`LICENSE`](LICENSE)).

Because Split Kontrola is a closed-source product that embeds approved translations and help content, **every contribution requires the following Contributor License Agreement (CLA)**:

> **By submitting a contribution (Pull Request, translation, or documentation edit), you confirm that you wrote it (or have the legal right to submit it). You keep copyright to your work and receive attribution in [`CREDITS.md`](CREDITS.md), and you grant Aldjan a perpetual, worldwide, royalty-free, irrevocable license to use, reproduce, modify, distribute, and sublicense your contribution in the Split Kontrola application and related services under any license, including proprietary licenses.**

---

## 2. How Translation Contributions Work

Read [`locales/README.md`](locales/README.md) and [`docs/en/translation-guide.md`](docs/en/translation-guide.md) before starting.

### Step-by-step
1. **Pick a valid language code** matching `/^[a-z]{2}(-[A-Z]{2})?$/` (ISO 639-1 lowercase, plus optional uppercase ISO 3166-1 alpha-2 region, e.g. `de`, `it`, `sl`, `pt-BR`).
2. **Copy `locales/en.json` to `locales/<code>.json`**:
   - Translate values only — **never rename keys or change object nesting**.
   - Keep every `{{placeholder}}` token verbatim (for example `{{route}}`, `{{count}}`, `{{bus}}`).
   - Use informal, concise rider-friendly phrasing.
3. **Register your language in `locales/registry.json`**:
   - Set `"status": "draft"` (maintainers promote to `"complete"` after review).
   - Provide `name`, `nativeName`, `dir` (`"ltr"` or `"rtl"`), and your GitHub username in `maintainers` (without `@`).
4. **Validate locally with Node.js 22+** (zero dependencies required):
   ```bash
   node scripts/validate-locales.mjs --self-test
   node scripts/validate-locales.mjs
   ```
5. **Open a Pull Request**:
   - Fill out `.github/PULL_REQUEST_TEMPLATE.md`.
   - **Disclose AI or machine translation** if used — AI-assisted translations remain `"status": "draft"` until reviewed by a fluent speaker.
   - Once coverage reaches 100% and a reviewer signs off, a maintainer updates `"status": "complete"` and syncs the locale into Split Kontrola.

### Protected & Excluded Keys
- **Do not edit `locales/en.json` or `locales/hr.json`** in PRs — they are synced from the app and protected by CI.
- **Maintainer-only sections (`privacy`, `admin`, `diagnostics`, `overviewAccess`) and dev keys** are intentionally excluded from `locales/en.json` and rejected by the validator. Legal privacy notices and admin copy are maintained exclusively by the operator.

---

## 3. Reporting Bugs or Requesting Features

- Check [`docs/en/faq.md`](docs/en/faq.md) and [`docs/en/report-a-bug.md`](docs/en/report-a-bug.md) first.
- Use the structured **GitHub Issue Templates** (blank issues are disabled).
- **Privacy rule:** **Never post bus license plates, garage numbers, personal data, or your GPS coordinates** in issues, screenshots, or PRs.
- **Security vulnerabilities:** Do **not** open a public issue — see [`SECURITY.md`](SECURITY.md) and email **mail@aldjan.com**.
