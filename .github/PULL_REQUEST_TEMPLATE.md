## Summary / Sažetak

<!-- Describe what you added or updated (e.g. new German translation `de`, documentation typo fix). -->

## Translation Checklist (if editing `locales/`)

- [ ] Locale filename uses a valid ISO 639-1 / BCP 47 code (`^[a-z]{2}(-[A-Z]{2})?$`, e.g. `de.json`, `pt-BR.json`).
- [ ] Added/updated language entry in `locales/registry.json` with `"status": "draft"` (maintainers set `"complete"` after review).
- [ ] `locales/en.json` and `locales/hr.json` were **not** modified.
- [ ] No forbidden sections (`admin`, `diagnostics`, `overviewAccess`, `privacy`) or dev keys were added.
- [ ] Ran `node scripts/validate-locales.mjs` locally with 0 errors.
- [ ] Followed the glossary and informal UI tone in `docs/en/translation-guide.md` / `docs/hr/translation-guide.md`.

## AI / Machine Translation Disclosure

- [ ] No AI or machine translation was used.
- [ ] AI / machine translation was used (disclose tool/model below; PR will stay `"status": "draft"` until reviewed by a human speaker).

Details (if applicable):

## Privacy & Licensing

- [ ] No personal data, bus license plates, garage numbers, or GPS coordinates are included anywhere in this PR.
- [ ] I agree to the **CC BY 4.0** license and **Contributor License Agreement (CLA)** in [CONTRIBUTING.md](CONTRIBUTING.md), and confirm I have the right to submit this contribution.
