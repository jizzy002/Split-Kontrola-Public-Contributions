# Vodič za prevođenje (Hrvatski)

[English](../en/translation-guide.md) | **Hrvatski**

Ovaj vodič objašnjava ton, tehnička pravila i pojmovnik za prevođenje aplikacije **Split Kontrola**.

---

## 1. Ton i publika

- **Zadani jezik:** Hrvatski (`hr`) je primarni jezik aplikacije; engleski (`en`) služi kao referentni predložak za prijevode zajednice.
- **Neformalno i izravno:** Piši prirodno za putnike u javnom prijevozu na mobilnim zaslonima. U jezicima koji razlikuju formalno i neformalno obraćanje (*ti/Vi*, *du/Sie*, *tu/vous*), prednost ima **neformalno obraćanje** gdje je prirodno.
- **Sažeto:** Gumbi, oznake i paneli na karti imaju ograničen prostor. Drži duljinu teksta blizu izvornika.
- **Oprez kod prijava kontrole:** Tekstovi za prijave naglašavaju da su to nepotvrđena opažanja putnika, a ne neovisna potvrda. Sačuvaj tu nijansu u prijevodu.

---

## 2. Tehnička pravila

1. **Format datoteke:** Valjani JSON, UTF-8 **bez BOM-a**, uvlačenje 2 razmaka, završni novi red.
2. **ISO / BCP 47 oznaka:** Naziv datoteke i polje `code` u `locales/registry.json` moraju odgovarati uzorku `/^[a-z]{2}(-[A-Z]{2})?$/` (npr. `de`, `it`, `sl`, `pt-BR`).
3. **Ključevi i struktura:** Kopiraj `locales/en.json` i prevodi **samo vrijednosti**. Nikada ne mijenjaj ključeve ni ugnježđivanje.
4. **Ne diraj službene prijevode:** Nemoj mijenjati `locales/en.json` ni `locales/hr.json` u Pull Requestu.
5. **Isključene sekcije (samo za održavatelja):** Nikada ne dodaj `admin`, `diagnostics`, `overviewAccess`, `privacy` niti razvojne ključeve (`vehicle.apiId`, `brand.prototype` itd.). Validator će ih odbiti.
6. **Varijable (`{{...}}`):** Svaku oznaku unutar vitičastih zagrada ostavi točno kakva jest:
   - Aktivne oznake: `{{bus}}`, `{{count}}`, `{{distance}}`, `{{filter}}`, `{{id}}`, `{{lines}}`, `{{minutes}}`, `{{name}}`, `{{number}}`, `{{plate}}`, `{{route}}`, `{{time}}`.
   - Primjer: `"Linija {{route}}, autobus {{bus}}"` -> `"Linie {{route}}, Bus {{bus}}"`.
7. **CLDR množina:**
   - `en.json` ima oblike `_one` i `_other` za ključeve s množinom (`map.vehicleCount_one`, `map.vehicleCount_other`, `reports.expires_one`, `reports.expires_other`, `qol.todayHintTitle_one`, `qol.todayHintTitle_other`).
   - Ako ciljni jezik ima dodatne oblike množine (`_zero`, `_two`, `_few`, `_many`), dodaj ih uz `_one` i `_other` (pogledaj `locales/hr.json` kao primjer za `_few`).
   - Uskladi varijable s odgovarajućim engleskim oblikom (`qol.todayHintTitle_one` nema `{{count}}`, dok `_other` i `_few` sadrže `{{count}}`).
8. **Sigurnost:** Zabranjeni su `<script`, `javascript:`, `onerror=`, `onload=` i ASCII kontrolni znakovi.

---

## 3. Pojmovnik (Hrvatski ↔ Engleski)

| Hrvatski (`hr`) | Engleski (`en`) | Značenje / kontekst u Split Kontroli |
|---|---|---|
| **autobus** (kraće: *bus*) | **bus** | Vozilo javnog prijevoza na liniji (`Autobus {{number}}` / `Bus {{number}}`) |
| **linija** | **line** / **route** | Označena autobusna linija (npr. Linija 17); *line* na popisima, *route* za dodijeljenu trasu |
| **stanica** / **stajalište** | **stop** | Autobusno stajalište uz rutu ili na karti |
| **vozni red** | **timetable** | Službeni raspored polazaka Prometa Split |
| **kontrola karata** | **ticket inspection** / **ticket check** | Kontrolori karata u autobusu |
| **garaža** | **garage** / **depot** | Autobusna garaža Prometa Split (*Garaža Hercegovačka* / *Hercegovačka depot*) |
| **vozni park** | **fleet** | Sva praćena vozila Prometa Split |
| **ruta** | **route** | Geometrija i trasa vožnje autobusa na karti |
| **vožnja** | **trip** | Aktivno putovanje vozila na liniji |
| **uživo** | **live** | Prikaz i veza u stvarnom vremenu |
| **veza** | **connection** | Status mrežne / SignalR veze s podacima |
| **garažni broj** | **garage number** | Službeni broj vozila na autobusu (različit od registracije) |

> **Vlastita imena koja se ne prevode:** `Split Kontrola`, `Promet Split`, `Hercegovačka` (prilagodi riječ *garaža*/*depot* uz ime), `SignalR`, `Ko-fi`.

---

## 4. Pregled i status prijevoda

1. Otvori Pull Request sa `"status": "draft"` u `locales/registry.json`.
2. Ako je korišten AI ili strojni prijevod, **jasno to navedi** u opisu Pull Requesta. Takvi prijevodi ostaju `"draft"` dok ih ne pregleda tečni govornik.
3. Nakon 100% pokrivenosti (`node scripts/validate-locales.mjs` prolazi bez grešaka i neželjenih engleskih tekstova) i pregleda, održavatelj mijenja status u `"complete"` i uključuje jezik u aplikaciju.
