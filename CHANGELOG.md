# Changelog

## 1.2.2

- Add pre-commit JavaScript validation and automatic patch version bump across `@version`, embedded `DATA.version` and `VERSION` fallback.
- Add pre-push ScriptCat synchronization, GitHub Actions validation/sync workflow, and an encrypted repository secret for the API key.
- Verified end-to-end: local commit auto-bumped 1.2.1 to 1.2.2; pushing synced ScriptCat script 9646; invalid JavaScript is blocked.

## 1.2.1

- Add real game favicon metadata for ScriptCat store icon.
- First ScriptCat release with native script menu, complete rune/badge catalog, and anti-flicker fixes.

## 1.2.0

- Complete Simplified Chinese userscript for Viking Realms (Tampermonkey / ScriptCat).
- Native userscript menu language switch; no in-page overlay button.
- Generalized anti-flicker shadow layer for innerHTML, textContent, title and getAttribute.
- Full Rune catalog, building names/descriptions, quests, collection deeds, notification templates and Barrow mode hardening.
- Current build: 2,698 exact entries + 647 active dynamic patterns.