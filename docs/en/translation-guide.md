# Translation Guide (English)

[English](translation-guide.md) | [Hrvatski](../hr/translation-guide.md)

This guide explains the tone, technical rules, and terminology for translating **Split Kontrola**.

---

## 1. Tone & Audience

- **Default language:** Croatian (`hr`) is the primary language of the app; English (`en`) is the reference template for community languages.
- **Informal & direct:** Write naturally for everyday bus riders on mobile screens. In languages with a formal/informal distinction (such as Croatian *ti/Vi*, German *du/Sie*, French *tu/vous*), prefer the **informal** form where natural.
- **Concise:** Buttons, badges, and map drawers have tight mobile widths. Match the length of the English string closely where possible.
- **Cautious around reports:** Inspection report copy deliberately emphasizes that observations are unconfirmed passenger reports, not proof. Preserve that nuance accurately.

---

## 2. Technical Rules

1. **File format:** Valid JSON, UTF-8 **without BOM**, 2-space indentation, trailing newline.
2. **ISO / BCP 47 code:** Filename and `locales/registry.json` `code` must match `/^[a-z]{2}(-[A-Z]{2})?$/` (e.g., `de`, `it`, `sl`, `pt-BR`).
3. **Keys & nesting:** Copy `locales/en.json` and translate **values only**. Never rename keys or alter nesting.
4. **Never edit official locales:** Do not modify `locales/en.json` or `locales/hr.json` in a PR.
5. **Excluded sections (maintainer-only):** Never add `admin`, `diagnostics`, `overviewAccess`, `privacy`, or dev-only keys (`vehicle.apiId`, `brand.prototype`, etc.). The validator rejects them.
6. **Placeholders:** Preserve every `{{token}}` verbatim (do not translate the variable name inside braces):
   - Current tokens: `{{bus}}`, `{{count}}`, `{{distance}}`, `{{filter}}`, `{{id}}`, `{{lines}}`, `{{minutes}}`, `{{name}}`, `{{number}}`, `{{plate}}`, `{{route}}`, `{{time}}`.
   - Example: `"Route {{route}}, bus {{bus}}"` -> `"Linie {{route}}, Bus {{bus}}"`.
7. **CLDR Plural forms:**
   - `en.json` provides `_one` and `_other` suffixes for pluralizable keys (e.g. `map.vehicleCount_one`, `map.vehicleCount_other`, `reports.expires_one`, `reports.expires_other`, `qol.todayHintTitle_one`, `qol.todayHintTitle_other`).
   - If your language needs extra CLDR forms (`_zero`, `_two`, `_few`, `_many`), add them alongside `_one` and `_other` for those same pluralizable bases (see `locales/hr.json` for `_few` examples).
   - Match the placeholders used in the corresponding `en.json` plural form (`qol.todayHintTitle_one` has no `{{count}}`, while `_other` and `_few` include `{{count}}`).
8. **Safety:** Never include HTML `<script` tags, `javascript:`, `onerror=`, `onload=`, or ASCII control characters.

---

## 3. Terminology Glossary (Croatian ↔ English)

| Croatian (`hr`) | English (`en`) | Meaning / Context in Split Kontrola |
|---|---|---|
| **autobus** (short: *bus*) | **bus** | A transit vehicle on a route (`Autobus {{number}}` / `Bus {{number}}`) |
| **linija** | **line** / **route** | Numbered bus service (e.g. Line 17); *linija* in UI lists, *route* for assigned path |
| **stanica** / **stajalište** | **stop** | Bus stop along a route or nearby on the map |
| **vozni red** | **timetable** | Official Promet Split departure schedule |
| **kontrola karata** | **ticket inspection** / **ticket check** | Ticket inspectors checking passes/tickets onboard |
| **garaža** | **garage** / **depot** | Promet Split bus depot (*Garaža Hercegovačka* / *Hercegovačka depot*) |
| **vozni park** | **fleet** | All tracked Promet Split vehicles |
| **ruta** | **route** | Geometry / path of the bus trip on the map |
| **vožnja** | **trip** | An active journey of a vehicle on a route |
| **uživo** | **live** | Real-time feed status and positions |
| **veza** | **connection** | Network / SignalR feed connection status |
| **garažni broj** | **garage number** | Operator vehicle number painted on the bus (not the license plate) |

> **Proper names to keep untranslated:** `Split Kontrola`, `Promet Split`, `Hercegovačka` (adapt the word *depot*/*garaža* around it), `SignalR`, `Ko-fi`.

---

## 4. Review & Status Lifecycle

1. Open your PR with `"status": "draft"` in `locales/registry.json`.
2. If you used AI or machine translation, **disclose it** in the PR description. AI-assisted drafts stay `"draft"` until a fluent human speaker verifies them.
3. Once a locale reaches **100% coverage** (`node scripts/validate-locales.mjs` passes with 0 errors and 0 unintended English fallbacks) and passes review, a maintainer updates `"status": "complete"` and syncs it into the app.
