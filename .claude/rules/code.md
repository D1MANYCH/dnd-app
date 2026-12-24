---
paths:
  - "**/*.js"
  - "index.html"
  - "style.css"
---

# Code conventions

- Modules are plain `<script src>` at the bottom of `index.html` in a **hard order**: `app-log` → `icons` → backgrounds → data → `app-core` → tabs → `app-ui`/`app-notes`/`app-desktop`/`app-help`. The only `type="module"` is the dice-box wrapper.
- Everything is exchanged through globals: top-level `function f()`, no exports. `index.html` holds hundreds of inline handlers (`onclick=`, `oninput=`) calling them by name — wrapping such a file in an IIFE breaks the tab. IIFE only in the self-contained `app-log.js` / `icons.js` / `history-stack.js` / `bg-space.js` / `dice-arena-bg.js`, which publish via `window.X`.
- ES5 style: `var`, almost no arrows or template strings. Match the surrounding code.
- Heavy files load lazily via `loadScript()` at the bottom of `index.html`: `app-pdf` + `vendor/jspdf`, `character-builds`, `build-notes-data`, `changelog-data`, `notes-gen-data`, `beast-forms`, `monsters-srd` + `npc-srd`, `magic-items`, `gear-catalog`, `data-2024`, `import-data` + `app-import`. Their `?v=` tokens live there too.
- New js/css file → wire it in `index.html` (`<script src>` or `loadScript`) + `?v=` token + a line in `FILES_TO_CACHE` (`sw.js`). All three are enforced by `tools/check-invariant.js` in CI; missing any one turns the `tests` job red.

## Hooks (`.claude/settings.json`, the source of truth)
`PostToolUse` on Edit|Write|MultiEdit — five. Blocking (exit 2): `sw.js` edited without a `CACHE_NAME` bump; `APP_VERSION` ↔ `APP_CHANGELOG_RECENT[0].version` mismatch in `version.js`; `node --check` on any `*.js` outside `vendor/`. Warning only: tests on `*.js` edits, `check-theme.js --hook` on `style.css`. `Stop` — uncommitted changes, warning only, mute with `DND_NO_STOP_HINT=1`. Global hooks in `~/.claude/settings.json`: `Stop` session size/handoff (mute `CLAUDE_NO_SESSION_HINT=1`), `PreToolUse` Bash — background commands get `timeout 30m` and empty stdin (`CLAUDE_BG_TIMEOUT`, opt out with `# no-timeout`).

## File map (moved from CLAUDE.md)
- `index.html` — the only page: markup, script order, lazy loader.
- Core: `rules.js` (pure rules math, no DOM — AC, saves, slots, rest, concentration), `app-core.js` (state, navigation, characters) + `app-migrate.js`, `app-builds.js`, `app-io.js`, `app-import.js` (Long Story Short / Foundry import, tables in `import-data.js`).
- Tabs: `app-combat.js` + `app-conditions.js` / `app-cast-effects.js` / `app-proficiencies.js`, `app-hp.js`, `app-inventory.js`, `app-spells.js`, `app-party.js`, `app-notes.js`, `app-ui.js` + `app-dice.js` / `app-settings.js` / `app-asi.js`, `app-desktop.js`, `app-help.js`, `history-stack.js`, `app-backup.js`, `app-log.js`, `app-pdf.js`, `app-home.js`, `app-creator.js` (wizard), `app-progress.js`, `app-sheet2.js` (new sheet view), `app-sync.js`, `app-wildshape.js`, `app-wiki.js`.
- Data: `version.js` (`APP_VERSION`/`APP_VERSION_DATE` + `APP_CHANGELOG_RECENT`, last 20–40 versions, eager; the only data file a release touches), `data.js` (classes/races/feats), `changelog-data.js` (`APP_CHANGELOG_OLD` archive + `APP_CHANGELOG` = recent ⧺ archive, lazy via `ensureChangelog()`; bump moves the tail there in a batch once recent exceeds 40), `data-2024.js`, `spells.js`, `spell-effects.js`, `character-builds.js` + `build-notes-data.js`, `class-choices.js` + `subclass-choices-data.js`, `magic-items.js`, `gear-catalog.js`, `glossary-data.js`, `monsters-srd.js` + `npc-srd.js`, `start-equip-2014.js`, `beast-forms.js`, `notes-gen-data.js`.
- Misc: `icons.js`, `bg-space.js` + `dice-arena-bg.js`, `dev-verify-builds.js` (`verifyAllBuilds()`).
- `tools/` — version, changelog and check scripts + `phb-search.py` (search local rulebook PDFs) + `gen-map.js` (regenerates `docs/map.md`). `tests/` — `headless-node.js`, `runner.html` + `headless.js`, `fixtures.js`, `rules-cases.js`. CI — `.github/workflows/`: `tests.yml` (tests + invariant + themes), `pages.yml` (deploy), `claude-code-review.yml` (PR review in Russian, review only).
