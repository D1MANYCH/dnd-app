---
disable-model-invocation: true
name: release
description: Full dnd-app release cycle from a finished code edit to push. Триггеры: «релиз», «выпусти версию», «bump», «закоммить и запушь», and before any commit that touches js or css.
---

# Релиз dnd-app: пошаговая процедура

## Инвариант (пять величин меняются синхронно, вручную не править!)

```
APP_VERSION ↔ APP_CHANGELOG_RECENT[0].version (оба version.js) ↔ CACHE_NAME dnd-sheet-vN (sw.js)
  ↔ все ?v=vN токены js/css в index.html ↔ CHANGELOG.md
```

Если хоть одна величина отстанет — Service Worker отдаст клиентам старый код
(классический симптом: `ReferenceError: <новая функция> is not defined` при живом UI).

## Порядок действий

1. Убедиться, что правка кода закончена и `node tests/headless-node.js` зелёный (или `/test`).
2. **`/bump <patch|minor|major> "<текст changelog>" [--type chore|feat|fix]`** — единственный
   правильный способ поднять версию. Под капотом `tools/bump-version.js` правит version.js, sw.js,
   все `?v=` токены index.html и перегенерирует CHANGELOG.md + docs/RELEASES.md за один проход.
   - Скрипт сам делает `git fetch` и сверяет версии с origin; если origin впереди — упадёт
     с подсказкой `git pull`. Это защита от дубля номера, не ошибка.
   - Никогда не бампить версии руками по файлам — легко получить рассинхрон.
3. **`/preflight`** — тесты + сверка инварианта (`tools/check-invariant.js`).
4. **Коммит — ТОЛЬКО по явному запросу пользователя.** Формат: `vX.Y.Z: тип(scope): описание`
   на русском (типы: feat/fix/chore). Без упоминаний маркетинга/TG-постов в публичных коммитах
   и в APP_CHANGELOG.
5. **Push.** Почти всегда прилетит `! [rejected] non-fast-forward` — пользователь пушит с другого
   места marketing-коммиты (`chore(docs):`, `docs/marketing/**`). Это НЕ коллизия версии:
   - `git fetch origin main`
   - `git log --oneline HEAD..origin/main` — убедиться, что там только docs/marketing
   - `git pull --rebase origin main` → `git push`
   - Merge-коммит не делать.
6. Дождаться CI: `gh run list --limit 2` (оба workflow — `tests` и `pages` — должны быть success).
   `gh` установлен, но **не в PATH**: полный путь `C:\Program Files\GitHub CLI\gh.exe`.
7. **Пост-анонс — обязательный финал релиза, отдавать не дожидаясь просьбы.** Собирает субагент
   `relpost` (`.claude/agents/relpost.md` — единственный источник формата и тона); готовый текст
   показать в чате блоком — публикует пользователь сам.

Тот же финал у `/vypusk` — расхождения между двумя путями быть не должно: релиз считается
законченным, когда есть зелёный CI **и** текст поста.

## Три уровня описания релиза

| Уровень | Где | Чем наполняется |
|---|---|---|
| Короткий | `CHANGELOG.md`, окно «История версий» | `APP_CHANGELOG` (version.js + changelog-data.js) → `tools/gen-changelog.js` |
| Подробный | `docs/RELEASES.md` | `tools/gen-release-log.js`: APP_CHANGELOG + git (коммиты, файлы, +/− строк) |
| Полный патч | ссылка `compare/<пред. релиз>...<этот>` внутри подробного лога | git |

Границей релиза генератор считает коммит с сабжектом `vX.Y.Z: …`. На момент `/bump` такого коммита
ещё нет, поэтому запись свежей версии собирается **по рабочему дереву** (файлы верны, списка коммитов
нет) и уточняется автоматически при следующем `/bump`. Ссылка на патч у последней версии указывает
на `compare/<пред. релиз>...main` — она рабочая, при следующем релизе станет точным диапазоном.
Вручную перегенерировать в любой момент: `node tools/gen-release-log.js` (идемпотентен).

## Хуки, которые сработают по пути

- Правка `sw.js` через Edit/Write → hook напечатает текущий CACHE_NAME и заблокирует (exit 2) —
  напоминание бампить через `/bump`, а не руками. `tools/bump-version.js` работает через node
  и хуки не триггерит.
- Правка `version.js` при `APP_VERSION !== APP_CHANGELOG_RECENT[0].version` → блок (exit 2).
- Любая правка `*.js` → авто-тесты в warn-режиме (не блокирует, но читать вывод).

## Связанные скиллы

- Проверка правки в браузере перед релизом — скилл `verify-ui` (там про ловушку SW-кеша).
