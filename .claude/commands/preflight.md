---
disable-model-invocation: true
description: Check release readiness — the fast CI steps locally (syntax, tests, invariant, themes, typography)
---
Запусти параллельно (это быстрые шаги `.github/workflows/tests.yml`; `verify-builds-ci` остаётся в CI):
1. `git ls-files '*.js' ':!:vendor/**' | xargs -n1 node --check` (Bash) — только упавшие файлы.
2. `node tests/headless-node.js` — итог одной строкой.
3. `node tools/check-invariant.js` — сверка `APP_VERSION` ↔ `APP_CHANGELOG_RECENT[0].version` ↔ `CACHE_NAME` ↔ `?v=` ↔ `CHANGELOG.md`; расхождения — списком.
4. `node tools/check-theme.js` — темы и контраст.
5. `node tools/check-typo.js` — типографика видимых строк; при падении добавь вывод `node tools/check-typo.js --report`.

Итог: `[preflight] OK` или нумерованный список проблем.
