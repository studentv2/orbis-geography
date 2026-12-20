# Changelog

## v2.1.0 — Universal 6-Language Localization Engine (EN, RU, EN-RU, DE, ES, FR, CS) (2026-12-20)
- **Universal Multilingual 3D Engine:** Replaced all hardcoded locale branches in `orbis-engine.js` and `orbis-ui.js` with `ORB_ENG_UI` (37 engine keys), `ORB_UI` (226 UI keys), `ORB_GLOBE_LANG`, and a 6-language Architectural Era Timeline date parser supporting BC/AD, Roman numerals, and localized centuries across all editions.
- **4 Complete New Native Editions (`DE`, `ES`, `FR`, `CS`):** Every edition includes 100% native translations of all 25 decks & 9 deck descriptions, 21 templates, 248 country/territory dossiers (population, 153 languages, 160 currencies, 248 peaks, 248 facts, 182 formal names, 78 country notes, 20 capital notes, 167 borders, 143 Flag Duels / 265 diffs), 64 Marine Passports, 38 Continent/Region Passports, 144 Landmark Passports (with 138/138 Era Timeline dates parsed), and native in-globe labels (`DATA_JSON`).
- **Automated Zero-Leak QA:** Every edition audited for 0 English/Cyrillic leaks across decks, templates, note fields, JS UI dictionaries, and SQLite integrity.

## v2.0.4 — Zero-English-Leak Complete Russian Audit (2026-12-19)
- **Full RU UI, Templates & Deck Sweep:** Translated every remaining English string in `Orbis (RU)` — Landmark map footer (`Белая точка — столица...`), Architectural Era header (`Эпоха: Модерн` with zero trailing `Era`), all 9 deck descriptions, Settings skins/voices, Continent/Region/Ocean task pills & teleports (`ЕВР/АЗ/АФР/СА/ЮА/ОК`, `АТЛ/ТИХ/ИНД/АРК/СРЕД/МОРЯ`), Quiz/Pinpoint/Neighbors Blitz HUD & back banners, Flag Draw Studio tools/colors/layouts & Compare tabs, fuzzy typing check verdicts (`Точное совпадение`, `Почти!`, `↓ правильно`), compass directions (`С/СВ/В/...`), coordinates (`° с.ш. / ° в.д.`), and 3D Globe button tooltips.
- **Data Fixes:** Fixed Yemen's hashed flag SVG in `Borders` & `Flag Duel`, translated all 6 `Capital Hint` strings and all 138 Landmark `Coordinates Label` fields.

## v2.0.3 — Complete Native Russian Passports (Countries, Waters, Regions & 144 Landmarks) (2026-12-19)
- **100% Native Russian Country & Territory Passports (`248/248`):** Translated population, 153 languages, 160 currencies, 248 highest peaks, 182 official formal names, 78 country notes, 20 capital notes, 167 border neighbor chip sets, all 143 visual Flag Duels (265 unique differences), Equal-Area Scale comparator (`Масштаб`, `км²`, Russian reference country names), and clickable Landmarks chips.
- **100% Native Russian Marine (`64/64`) & Continent/Region (`38/38`) Passports:** Translated parent basins, strait connections, areas/widths, deepest trenches, salinity labels, bathymetric depth zones (`Солнечная` → `Ультраабиссаль`), coastal/member country chips, and all continent/region stat tables via `src/locales/ru_passports.json`.
- **100% Native Russian Landmark Passports (`144/144`):** Translated construction periods, architectural styles, architects, descriptions, and historical notes for all 138 monuments + 6 architectural styles, plus added Russian Roman-numeral / `до н. э.` parsing and localized labels in the Architectural Era Timeline.

## v2.0.2 — Critical 3D Globe Engine Hotfix (2026-12-19)
- **Fixed broken 3D Globe in `EN` / `RU` / `EN-RU` repo builds:** Fixed an accidental greedy regex in the v2.0.1 export script that had truncated the lower half of `src/engine/orbis-engine.js`.
- **Per-Edition Engine Isolation & Native RU Globe Tooltips:** Scoped `COTWGlobe` version key by `ORB_LOC` (switching between EN and RU editions in the same Anki Desktop session cleanly reloads globe localization), localized capital/landmark/pinpoint tooltips in `RU`, and added minimum engine size + symbol assertions in `scripts/validate_data.py`.

## v2.0.1 — Mobile Overhaul, Continent Geometry Fix & Multi-Language Repo (2026-12-19)
- **Continent & Region Geometry Fix:** Replaced great-circle chord interpolation in `buildSphericalRingVecs` with exact geographic lon/lat densification (`<= 2.5°` steps). Fixed Asian Russia southern Siberia/Primorye/Sakhalin/Chukotka/Severnaya Zemlya clipping, European Russia Franz Josef Land/Kaliningrad/Dagestan/Ural watershed clipping, Turkey Bosphorus/Dardanelles, Kazakhstan Ural River, Oceania Hawaii + envelope, Alaska Western Aleutians, and unified Antarctica click threshold (`-60.5°`).
- **Mobile Layout & 3D Globe Centering:** Added global `box-sizing: border-box`, `overflow-x: hidden`, `aspect-ratio: 1 / 1` on `.cotw-globe`, floored DPR-safe `Globe.prototype.resize` with `orientationchange` handling, centered fullscreen globe stage, automatic 2D map backdrop cleanup, and thumb-friendly mobile controls (`<= 520px`) across both Countries and Landmarks models.
- **Reproducible Multi-Language GitHub Pipeline:** Exported canonical JSON source data, added zero-dependency `scripts/build_deck.py` + `scripts/validate_data.py`, GitHub Actions release workflow, standalone `EN`, `RU`, and `EN-RU` editions, 6-language `ui_strings.json` (`EN/RU/ES/DE/FR/CS`), and 20 optimized WebP screenshots.

## v2.0.0 — Content Expansion, WebP Optimization & Modern DB (2026-12-19)
- **248/248 Country & Territory Dossiers:** Added 53 complete dossiers for all dependencies and disputed states (`195 -> 248`).
- **143 Visual Flag Duels:** Expanded side-by-side look-alike flag comparisons from `43` to `143` countries and territories.
- **Media & Database Optimization:** Converted 86 `ug-map` PNGs to lossless WebP and 315 landmark photos to WebP (including animated WebP for Parthenon restoration), shrinking Extended `.apkg` from `40.53 MB` to `29.43 MB` (`-27%`), removed 10 orphan icons, upgraded to `collection.anki21`, flattened subdecks (`35 -> 25`), and added `Geo::Status::UN-Member-Observer` (195) vs `Geo::Status::Disputed-DeFacto` (10) tags.

## v1.9.1 — Baseline Release
- Interactive 3D Globe with 6 skins, Live Sun & City Lights, Ocean Currents, Flag Drawing Studio, 64 Marine Passports, 195 Sovereign State Dossiers, and 138 Landmarks.
