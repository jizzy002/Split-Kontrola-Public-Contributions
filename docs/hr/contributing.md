# Doprinos projektu Split Kontrola (Hrvatski)

[English](../../CONTRIBUTING.md) | **Hrvatski**

Hvala ti što pomažeš unaprijediti **Split Kontrolu** (<https://splitkontrola.aldjan.com>)!

Ovaj javni repozitorij služi za:
1. **Prijevode korisničkog sučelja** (`locales/`)
2. **Dvojezičnu korisničku dokumentaciju** (`docs/en/`, `docs/hr/`)
3. **Javne prijave grešaka, prijedloge značajki i ispravke prijevoda** (putem GitHub Issues)

> **Napomena:** Izvorni kod aplikacije Split Kontrola je **zatvorenog koda (sva prava pridržana)**. Nikada nemoj slati kod aplikacije, poslužiteljsku logiku, `package.json` ni vanjske npm pakete u ovaj repozitorij.

---

## 1. Ugovor o licenci doprinosa (CLA) i licenca

Sav sadržaj u ovom repozitoriju licenciran je pod **Creative Commons Imenovanje 4.0 Međunarodna (CC BY 4.0)** ([`LICENSE`](../../LICENSE)).

Budući da je Split Kontrola aplikacija zatvorenog koda koja ugrađuje odobrene prijevode i pomoćne tekstove, **svaki doprinos podrazumijeva sljedeći pristanak (CLA)**:

> **Slanjem doprinosa (Pull Requesta, prijevoda ili izmjene dokumentacije) potvrđuješ da si autor/ica tog sadržaja (ili imaš pravo poslati ga). Zadržavaš autorska prava na svoj rad i dobivaš priznanje u [`CREDITS.md`](../../CREDITS.md), a Aldjanu daješ trajnu, svjetsku, besplatnu i neopozivu licencu za korištenje, prilagodbu, distribuciju i podlicenciranje tvog doprinosa u aplikaciji Split Kontrola i povezanim uslugama pod bilo kojom licencom, uključujući vlasničke licence.**

---

## 2. Kako poslati prijevod

Prije početka pročitaj [`locales/README.md`](../../locales/README.md) i [`docs/hr/translation-guide.md`](translation-guide.md).

### Koraci
1. **Odaberi valjanu ISO oznaku jezika** prema uzorku `/^[a-z]{2}(-[A-Z]{2})?$/` (npr. `de`, `it`, `sl`, `pt-BR`).
2. **Kopiraj `locales/en.json` u `locales/<code>.json`**:
   - Prevedi isključivo vrijednosti — **nikada ne mijenjaj nazive ključeva ni strukturu objekata**.
   - Sačuvaj sve `{{placeholder}}` oznake točno kako pišu (npr. `{{route}}`, `{{count}}`, `{{bus}}`).
   - Koristi neformalan, kratak i jasan ton za putnike.
3. **Registriraj jezik u `locales/registry.json`**:
   - Postavi `"status": "draft"` (održavatelj postavlja `"complete"` nakon provjere).
   - Unesi `name`, `nativeName`, `dir` (`"ltr"` ili `"rtl"`) i svoje GitHub korisničko ime u `maintainers` (bez znaka `@`).
4. **Provjeri lokalno pomoću Node.js 22+** (bez vanjskih ovisnosti):
   ```bash
   node scripts/validate-locales.mjs --self-test
   node scripts/validate-locales.mjs
   ```
5. **Otvori Pull Request**:
   - Ispuni predložak `.github/PULL_REQUEST_TEMPLATE.md`.
   - **Obavezno navedi ako si koristio/la AI ili strojni prijevod** — takvi prijevodi ostaju `"status": "draft"` dok ih ne pregleda izvorni ili tečni govornik.
   - Kada prijevod dosegne 100% pokrivenosti i prođe provjeru, održavatelj ga označava kao `"complete"` i sinkronizira u aplikaciju.

### Zaštićeni i isključeni ključevi
- **Ne mijenjaj `locales/en.json` ni `locales/hr.json`** u Pull Requestovima — CI automatski odbija takve izmjene.
- **Sekcije isključivo za održavatelja (`privacy`, `admin`, `diagnostics`, `overviewAccess`) i razvojni ključevi** namjerno su izuzeti iz javnog predloška i validator ih odbija. Pravila privatnosti i administracijsko sučelje uređuje isključivo operator aplikacije.

---

## 3. Prijava grešaka i prijedlozi

- Prvo provjeri [`docs/hr/faq.md`](faq.md) i [`docs/hr/report-a-bug.md`](report-a-bug.md).
- Koristi zadane **GitHub predloške za prijave** (prazne prijave su isključene).
- **Pravilo privatnosti:** **Nikada ne objavljuj registracije autobusa, garažne brojeve, osobne podatke ni svoje GPS koordinate.**
- **Sigurnosni propusti:** Nikada ne otvaraj javnu prijavu — pogledaj [`SECURITY.md`](../../SECURITY.md) i piši na **mail@aldjan.com**.
