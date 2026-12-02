# Frequently Asked Questions (English)

[English](faq.md) | [Hrvatski](../hr/faq.md)

## 1. Why is a bus missing or showing an old position?
Split Kontrola displays live positions from Promet Split's public feed. Even when the app says **Live**, an individual bus's GPS transmitter can lag or stop updating.
- Positions older than **45 seconds** are marked **Stale**.
- **Cached** positions show the last known location while the live feed reconnects.
- Check active search text, **In service** vs **All vehicles**, or **Favourite lines** filters if a bus seems missing.

## 2. How do ticket-inspection reports work?
- Reports are anonymous passenger observations, **not** independent confirmation.
- You must be **onboard** the specific bus (verified against a fresh location check and a vehicle position updated within 30 seconds), confirm you are **16+**, and consent to a one-time location check.
- Your coordinates are **never** stored in the report database or shown publicly.
- Reports expire automatically after **10 minutes** unless another passenger renews them, or can be disputed/withdrawn.

## 3. Why does a bus at the depot have no route or reports?
When a bus's last reported position is inside the **Hercegovačka depot**, active route rendering and inspection reporting are paused until a new position is received outside the depot.

## 4. How do I install Split Kontrola as an app (PWA)?
- **Android / Desktop Chrome or Edge:** Open the browser menu (or address-bar install icon) and select **Install app** / **Add to Home Screen**.
- **iPhone / iPad:** Open <https://splitkontrola.aldjan.com> in **Safari**, tap **Share**, then tap **Add to Home Screen** (keep *Open as Web App* enabled).
- The UI shell loads offline, while live positions, map tiles, and reports require an internet connection.

## 5. Does Split Kontrola track me or use analytics cookies?
No third-party analytics or ad trackers are used. Language and theme preferences stay local, and inspection reporting uses only a strictly necessary 24-hour security cookie when you submit or manage a report. See <https://splitkontrola.aldjan.com/privacy> for full details.

## 6. Why can't I translate the `privacy` or `admin` sections here?
Legal privacy policy notices (`privacy`) and internal operator tools (`admin`, `diagnostics`, `overviewAccess`) are strictly maintainer-controlled so legal disclosures remain accurate and internal tools stay private. Community locales automatically fall back to English (or Croatian) for any non-public keys.

## 7. Is Split Kontrola open source?
No. The Split Kontrola application source code is **closed source (all rights reserved)**. This repository is open for **community translations, documentation, changelogs, and issue tracking** under CC BY 4.0 + CLA.
