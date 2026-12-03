---
paths:
  - "version.js"
  - "sw.js"
  - "CHANGELOG.md"
  - "changelog-data.js"
  - "docs/RELEASES.md"
---

# Release invariant

Five values change together in one command:

```
APP_VERSION ↔ APP_CHANGELOG_RECENT[0].version (both version.js) ↔ CACHE_NAME (dnd-sheet-vN) ↔ every ?v=vN token in index.html ↔ CHANGELOG.md
```

`/bump <patch|minor|major> "<changelog>" [--type chore|feat|fix]` edits them, then `/preflight`. Mechanics and failure modes — skill `release`.

Releases are described on three levels, all generated from `APP_CHANGELOG` + git: short — `CHANGELOG.md` and the in-app history window; detailed — `docs/RELEASES.md`; full patch — the GitHub `compare/` link. Both generators run from `/bump`; `/relpost` builds the announcement.
