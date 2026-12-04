# Changelog

All notable user-facing changes to **Split Kontrola** (<https://splitkontrola.aldjan.com>) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), with each release tagged using `<appVersion> - <short-sha>`.

---

## [1.0.4] - 243b7df — 2026-12-04

### Changed

- Redesigned Favourite lines in the bus finder as a compact card with star icons, count badge, and rounded quick-select pills.
- Placed the all official Promet Split notices shortcut directly below the timetable link in Settings.

### Fixed

- Centered the freshness status badge vertically alongside the route number in vehicle details.

---

## [1.0.3] - c5bebe1 — 2026-12-03

### Changed

- Remembers dismissing the update banner between visits until a new app version arrives, with a cleaner close button.
- Moved the service notice read toggle inline beside the notices heading and trimmed the settings badge to a compact dot.
- Simplified overlapping bus selection and improved map location and interaction handling.

### Fixed

- Polished mobile settings layout, vehicle card spacing, and map control alignment across small and dark screens.

---

## [1.0.2] - 9a828cb — 2026-12-02

### Added

- In-app **What's new** release notes panel with a direct link to this public changelog and a non-intrusive update hint once unread Promet Split notices are dismissed.

### Changed

- Focused the initial map view on **Split city centre** across desktop and mobile viewports.
- Refined **dark mode** map dimming so street tiles stay light and legible alongside dark UI surfaces.
- Polished map controls, search header, vehicle cards, merged the fleet connection status cleanly into the fleet overview card, and placed **Help** first and **Official travel information** second in the settings menu.

### Fixed

- Kept the nearby-stops zoom indicator visible above map layers and prevented the update hint from overlapping mobile controls or service notices.

---

## [1.0.1] - 3a3f60f — 2026-12-02

### Added

- Edge-cached **Promet Split service notices** with `Today` indicators (`Europe/Zagreb` timezone) and a read-state toggle so today's notice hint on the map can be dismissed or restored.
- Bilingual **Help & Travel Information** drawer (`Help`, `Send feedback`, and `Official travel information` with official Promet timetable links).
- Email-draft feedback helper with optional app version, language, and browser/platform details plus one-click copy fallback.
- **Favourite lines** quick shortcuts on the map and star toggles in the bus finder.

### Changed

- Polished service notice indicators and scrollable settings drawer layout on smaller screens.

---

## [1.0] - 4335ca7 — 2026-12-02

### Added

- Build version indicator in the UI footer and menu.
- Optional **Public transport** map layer in the map background switcher.
- Cached and saved route geometry so previously viewed trips load faster while live trip verification finishes.
- **Support on Ko-fi** link in the menu.
- Primary `splitkontrola.aldjan.com` domain configuration and search/social metadata.

### Changed

- Improved direct-first live bus feed loading and freshness handling.
- Persisted language and light/dark theme preferences locally without requiring an intrusive cookie consent banner.
- Transitioned to the installable **Progressive Web App (PWA)** as the primary mobile experience (legacy native Android prototype archived).

---

## [0.2.6] - 5a8e39f — 2026-11-19

### Changed

- Preserved route stop focus when bus tracking pauses so riders can inspect stops along the trip without the view snapping away.
- Improved visibility of the selected bus marker and mobile map controls.
- Polished mobile privacy controls and verified PWA update prompts.

---

## [0.2.5] - f4bf78c — 2026-11-12

### Changed

- Redesigned the map vehicle drawer for clearer garage number, plate, route, and inspection status display.
- Positioned the follow-bus toggle responsively around the bus pill.
- Refined mobile vehicle tracking controls and settings drawer ordering.

### Fixed

- Fixed route selector arrow spacing in the vehicle finder.

---

## [0.2.4] - 8ff0c13 — 2026-11-12

### Added

- Installable **PWA** support with safe offline UI shell caching and clear iOS/browser installation instructions.

### Changed

- Improved map reliability and bus tracking controls.

### Fixed

- Fixed map state restoration and privacy data deletion compatibility.

---

## [0.2.0 - 0.2.3] - 6a73dee..cae2da8 — 2026-11-12

### Added

- Initial audited **Split Kontrola** live bus map release for Split, Croatia, featuring live vehicle positions, route & stop inspection, and anonymous 10-minute ticket-inspection reports.
- Faster first load via idle fleet snapshot refresh.
- Light and dark themes, first-load navigation polish, and bilingual (`hr` / `en`) showcase and UI.

### Security

- Enforced HTTPS and public endpoint rate limiting.
