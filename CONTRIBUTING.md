# Contributing to Orbis — 3D World Geography

Thanks for helping make **Orbis** the best open-source geography deck for Anki!

## Adding a New Language (ES, DE, FR, CS, PL, PT, etc.)

1. Copy `src/locales/_template.json` to `src/locales/<lang>.json` (for example `src/locales/de.json`).
2. Translate the country/capital/landmark fields inside `src/locales/<lang>.json`.
3. Check or add your language entry in `src/locales/ui_strings.json` (`en`, `ru`, `es`, `de`, `fr`, `cs` UI dictionaries are already included).
4. Validate and build locally:
   ```bash
   python scripts/validate_data.py
   python scripts/build_deck.py --lang <lang>
   ```
5. Test the generated `dist/Orbis_3D_Geography_Extended_v2.1.0_<LANG>.apkg` in Anki Desktop or AnkiDroid, then open a Pull Request!
