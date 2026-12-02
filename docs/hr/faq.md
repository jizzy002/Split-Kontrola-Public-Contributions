# Česta pitanja — FAQ (Hrvatski)

[English](../en/faq.md) | **Hrvatski**

## 1. Zašto autobus nedostaje ili prikazuje staru lokaciju?
Split Kontrola prikazuje lokacije uživo iz javnog izvora Prometa Split. Čak i kada piše **Uživo**, GPS odašiljač pojedinog autobusa može kasniti ili privremeno prestati slati podatke.
- Lokacije starije od **45 sekundi** označene su kao **Zastarjelo**.
- **Spremljene (cached)** lokacije prikazuju zadnji poznati položaj dok se veza ponovno uspostavlja.
- Provjeri aktivnu pretragu, filtar **U prometu** / **Sva vozila** ili **Omiljene linije** ako neki autobus nije vidljiv.

## 2. Kako funkcioniraju prijave kontrole karata?
- Prijave su anonimna opažanja putnika, a **ne** neovisna potvrda.
- Moraš biti **u tom autobusu** (provjerava se svježom lokacijom uređaja i lokacijom autobusa mlađom od 30 sekundi), potvrditi dob **16+** i pristati na jednokratnu provjeru lokacije.
- Tvoje koordinate se **nikada** ne spremaju u bazu prijava niti su javno vidljive.
- Prijave automatski istječu nakon **10 minuta** bez novog opažanja, a mogu se označiti i kao sporne ili povući.

## 3. Zašto autobus u garaži nema rutu niti mogućnost prijave?
Kada je zadnja poznata lokacija autobusa unutar **Garaže Hercegovačka**, prikaz aktivne rute i prijave kontrole privremeno su pauzirani dok vozilo ne napusti garažu.

## 4. Kako instalirati Split Kontrolu kao aplikaciju (PWA)?
- **Android / stolni Chrome ili Edge:** Otvori izbornik preglednika (ili ikonu za instalaciju u adresnoj traci) i odaberi **Instaliraj aplikaciju** / **Dodaj na početni zaslon**.
- **iPhone / iPad:** Otvori <https://splitkontrola.aldjan.com> u **Safariju**, dodirni **Dijeli**, zatim **Dodaj na početni zaslon** (ostavi uključeno *Otvori kao web-aplikaciju*).
- Sučelje se učitava i bez veze, ali lokacije autobusa uživo, karte i prijave zahtijevaju internet.

## 5. Prati li me Split Kontrola i koristi li analitičke kolačiće?
Ne koriste se analitički ni reklamni kolačići trećih strana. Postavke jezika i teme ostaju lokalno na uređaju, a za prijave kontrole koristi se samo nužni sigurnosni kolačić u trajanju od 24 sata. Detalji su dostupni na <https://splitkontrola.aldjan.com/privacy>.

## 6. Zašto se ovdje ne mogu prevoditi sekcije `privacy` i `admin`?
Pravila privatnosti (`privacy`) i alati za održavanje (`admin`, `diagnostics`, `overviewAccess`) pod isključivom su kontrolom operatora kako bi pravne informacije bile točne, a interni alati zaštićeni. Prijevodi zajednice automatski koriste engleski (ili hrvatski) za ključeve koji nisu javni.

## 7. Je li Split Kontrola otvorenog koda (open source)?
Ne. Izvorni kod aplikacije Split Kontrola je **zatvorenog koda (sva prava pridržana)**. Ovaj repozitorij je javan za **prijevode zajednice, dokumentaciju, popis promjena i prijave grešaka** pod licencom CC BY 4.0 + CLA.
