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
- Heavy files load lazily via `loadScript()` at the bottom of `index.html`: `app-pdf` + `vendor/jspdf`, `character-builds`, `build-notes-data`, `changelog-data`, `notes-gen-data`, `beast-forms`, `monsters-srd` + `npc-srd`, `magic-items`, `gear-catalog`, `data-2024`. Their `?v=` tokens live there too.
- New js/css file → wire it in `index.html` (`<script src>` or `loadScript`) + `?v=` token + a line in `FILES_TO_CACHE` (`sw.js`). All three are enforced by `tools/check-invariant.js` in CI; missing any one turns the `tests` job red.

## Hooks (`.claude/settings.json`, the source of truth)
`PostToolUse` on Edit|Write|MultiEdit — five. Blocking (exit 2): `sw.js` edited without a `CACHE_NAME` bump; `APP_VERSION` ↔ `APP_CHANGELOG_RECENT[0].version` mismatch in `version.js`; `node --check` on any `*.js` outside `vendor/`. Warning only: tests on `*.js` edits, `check-theme.js --hook` on `style.css`. `Stop` — uncommitted changes, warning only, mute with `DND_NO_STOP_HINT=1`. Global hooks in `~/.claude/settings.json`: `Stop` session size/handoff (mute `CLAUDE_NO_SESSION_HINT=1`), `PreToolUse` Bash — background commands get `timeout 30m` and empty stdin (`CLAUDE_BG_TIMEOUT`, opt out with `# no-timeout`).
