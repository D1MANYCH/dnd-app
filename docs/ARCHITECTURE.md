# Архитектура DnD-Листа

Техническая документация для разработчиков и Claude. Пользовательское описание проекта → [README.md](../README.md).

---

## Структура файлов

```
dnd-app/
├── index.html              — разметка приложения (все экраны и модалки, ~2300 строк)
├── style.css               — все стили (~11100 строк)
│
│   # Данные (статические БД, грузятся как глобалы)
├── version.js              — APP_VERSION, дата и свежие версии журнала (APP_CHANGELOG_RECENT); единственный файл данных, который меняет релиз
├── data.js                 — классы, расы, черты, состояния/эффекты, навыки
├── data-2024.js            — edition-слой редакции 2024 (EDITION_DATA) — ленивый, грузится при переключении редакции (E24-0)
├── spells.js               — база заклинаний D&D 5e: 782 заклинания — 361 PH14 + 399 PH24 (391 = PHB 2024 + 8 из XGE/TCE) (~13300 строк)
├── spell-effects.js        — механика кнопки «Использовать»: 164 ключа SPELL_EFFECTS (CAST)
├── magic-items.js          — магические предметы — ленивый
├── gear-catalog.js         — каталог снаряжения — ленивый
├── import-data.js          — соответствия названий LSS/Foundry (англ. и id) → наши — ленивый (ИМП-1/2)
├── glossary-data.js        — глоссарий терминов для тултипов (UX-4)
├── character-builds.js     — 36 готовых билдов PHB (3 на класс): стат-блоки, гайды 1–20 (~1880 строк)
├── build-notes-data.js     — автозаметки билдов (~1620 строк) — ленивая, грузится при применении билда (PERF-2)
├── class-choices.js        — выборы классов (боевые стили, метамагия, пакты и т.п.)
├── subclass-choices-data.js— выборы подклассов
├── monsters-srd.js         — бестиарий SRD 5e (FEAT-4) — ленивый, грузится при открытии SRD-пикеров отряда (PERF-3)
├── npc-srd.js              — архетипы NPC SRD (FEAT-4) — ленивый, грузится вместе с monsters-srd (PERF-3)
├── beast-forms.js          — звери SRD 5.1 ПО 0…6 для Дикого облика (РОСТ-5) — ленивый, ensureBeastForms()
│
│   # Модули приложения (логика по вкладкам/функциям)
├── rules.js                — чистые расчёты правил без DOM: модификаторы, БМ, владения/экспертиза, КД, ячейки, отдых, концентрация (SETUP-5)
├── app-core.js             — ядро: хелперы, состояние, навигация, персонажи
├── app-migrate.js          — миграции сохранений (migrateCharacter) — отпочковалась от app-core (SETUP-6)
├── app-builds.js           — билды: пикер, applyBuild, гайды 1–20, глоссарий-тултипы (SETUP-6)
├── app-io.js               — экспорт/импорт персонажей и конвертов (SETUP-6)
├── app-import.js           — импорт из Long Story Short и Foundry dnd5e: impReadLss / impReadFoundry → impBuildChar — ленивый, ensureImport() (ИМП-1/2)
├── app-backup.js           — авто-бэкапы в IndexedDB: снапшот экспорт-конверта раз в день/перед импортом, ротация 7 шт. (DATA-2)
├── app-log.js              — лог сессии: кольцевой буфер + корреляционные ID, панель Ctrl+Shift+L, persist в localStorage (FEAT-LOG)
├── app-combat.js           — боевая система: характеристики, спасброски, навыки, КД
├── app-conditions.js       — сопротивления, состояния, истощение, карточки эффектов (SETUP-6)
├── app-cast-effects.js     — эффекты кастов: откат, концентрация, панель и тик длительностей (SETUP-6)
├── app-proficiencies.js    — владения: языки, инструменты, доспехи, оружие (SETUP-6)
├── app-hp.js               — система ХП: отдых, повышение уровня, спасброски от смерти
├── app-inventory.js        — инвентарь: предметы, сумки, оружие, вес снаряжения
├── app-party.js            — группа и трекер боя: союзники, NPC, монстры, инициатива
├── app-spells.js           — заклинания: ячейки, поиск, добавление/удаление
├── app-ui.js               — интерфейс: аватар, аккордеоны, ресурсы класса, компаньоны/фамильяры (FEAT-6)
├── app-dice.js             — броски: модалка, rollDice/quickRoll, 3D/2D-кубики, парсер формул (SETUP-6)
├── app-settings.js         — настройки: тема, акцент, редакция, раскладка, плотность, шрифт, стекло, фон (SETUP-6)
├── app-asi.js              — повышение характеристик и черты (SETUP-6)
├── app-help.js             — справка и интерактивные туры (HELP, Tab Tours)
├── app-notes.js            — записи кампании (notesV2): NPC, квесты, локации, теги, экспорт .md/.json
├── app-desktop.js          — десктоп-раскладка
├── app-pdf.js              — PDF-экспорт листа персонажа (FEAT-3) — ленивый, грузится по первому клику 📄 вместе с vendor/jspdf (PERF-1)
├── app-home.js             — встречающий экран: плашка героя и главное меню
├── app-creator.js          — мастер создания персонажа (МАСТ) — экран поверх листа
├── app-progress.js         — вкладка «Развитие» и экран «Об умении» (LVL-2/6)
├── app-sheet2.js           — новый вид листа по макету дизайнера (РОСТ-8; единственный лист — старая разметка #tab-sheet удалена в ЛИСТ-6, правка — в мастере)
├── app-sync.js             — вход через Google и синхронизация с Диском (SYNC-1/3)
├── app-wildshape.js        — Дикий облик: выбор зверя, плашки облика, стат-блок (РОСТ-6)
├── app-wiki.js             — «Справочник»: хаб разделов и общий поиск (ВИКИ-1)
├── start-equip-2014.js     — стартовое снаряжение 2014: классы, предыстории, богатство (PLAY-3б)
├── notes-gen-data.js       — данные генераторов заметок — ленивый
├── history-stack.js        — стек истории для отмены действий
├── icons.js                — SVG-иконки (window.Icons)
├── bg-space.js             — космос-фон «Дымка» (initSpaceBg: off/calm/lively, light/dark)
├── dice-arena-bg.js        — фон арены 3D-кубиков
├── dev-verify-builds.js    — verifyAllBuilds() — консольный verifier билдов (DevTools)
│
├── manifest.json           — PWA-манифест
├── sw.js                   — Service Worker (офлайн-кеш; CACHE_NAME dnd-sheet-vN)
├── tests.html              — страница проверок правил: грузит data.js + rules.js + tests/rules-cases.js (SETUP-5)
├── icons/                  — icon-192.png, icon-512.png
├── assets/                 — иконки классов/школ/состояний, фоны (webp, ~3.5 МБ)
├── vendor/                 — dice-box (3D-кубики, WebGL) + jspdf (PDF, ленивый стек)
├── tools/                  — bump-version.js, gen-changelog.js, gen-release-log.js, gen-release-post.js, check-invariant.js, check-theme.js, run-tests-hook.js, check-syntax-hook.js, check-sw-hook.js, phb-search.py, spell-book24-extract.py + spell-book24-diff.js (сверка PH24 с книгой 2024: индекс tests/_spell-book24-index.json)
├── .github/workflows/      — tests.yml: CI (headless-тесты + check-invariant + check-theme) на каждый push/PR
└── tests/                  — headless-node.js (Node), runner.html + headless.js (браузер), fixtures.js, rules-cases.js
```

> Порядок подключения скриптов задан в `index.html` (низ файла). Все модули — обычные (не-ES-module) скрипты, экспонирующие функции в глобальную область; исключение — `vendor/dice-box` (ES-модуль, оборачивается в `window.DiceBox`).

> **Ленивая загрузка** — инлайн-загрузчик в низу `index.html`: `loadScript(src)` с мемоизацией промиса per-src (упавший src сбрасывается → ретрай при следующем вызове). Через него грузятся три блока: PDF-стек ~600 КБ (`vendor/jspdf/jspdf.umd.min.js` + `roboto-base64.js` + `app-pdf.js`) по первому клику 📄 — заглушка `window.exportCharacterPDF` подменяется настоящей функцией (PERF-1); `build-notes-data.js` ~530 КБ через `ensureBuildNotes()`, который вызывается из `applyBuild` (app-core.js) и после загрузки зовёт `attachBuildNotes()` (PERF-2); и бестиарий `monsters-srd.js` + `npc-srd.js` ~61 КБ через `ensureBestiary()`, который вызывается из SRD-пикеров вкладки отряда (app-party.js) (PERF-3). Тем же загрузчиком идут `magic-items.js`, `gear-catalog.js` и `data-2024.js`. `?v=`-токены ленивых URL живут прямо в `index.html` — их бампает `tools/bump-version.js` вместе с остальными. Все блоки остаются в `FILES_TO_CACHE` sw.js, офлайн работает.

---

## Где что добавлять

| Хочу добавить | Файл | Что делать |
|---|---|---|
| Новый класс | `data.js` | `CLASS_FEATURES`, `CLASS_HIT_DICE`, `SUBCLASSES`, `CLASS_SAVE_PROFICIENCIES`, `CLASS_ARMOR_PROFS`, `CLASS_RESOURCES`, `SPELL_SLOTS_BY_LEVEL` |
| Новую расу | `data.js` | `RACE_DATA` + `<option>` в `index.html` секция `char-race` |
| Новое заклинание в базу | `spells.js` | добавить объект в массив `SPELLS_BASE` |
| Новую черту (feat) | `data.js` | массив `FEATS_DATA` |
| Новое состояние/эффект | `data.js` | `CONDITIONS` или `EFFECTS_DATA` |
| Новую вкладку | `index.html` + `app-core.js` | таб-кнопка в `#character-tabs`, блок `#tab-XXX`, функция в `switchTab()` |
| Новую модалку | `index.html` + `app-core.js` | div с классом `modal` или `confirm-modal-overlay`, open/close функции |
| Новый UI-элемент | `index.html` + `style.css` | разметка + стили |
| Уведомление | `app-core.js` | `showToast("текст", "success"/"error"/"warn"/"info")` |

---

## Структура заклинания в spells.js

```js
{
  id: 713,                    // уникальный номер (следующий после последнего)
  name: "Огненный шар",       // название на русском
  level: 3,                   // 0 = заговор, 1–9 = уровень заклинания
  school: "эвокация",         // школа магии
  source: "PH14",             // PH14 | PH24 | XGE | SCAG | EGW
  class: "wizard",            // wizard | druid | both
  time: "1 действие",
  range: "150 фт",
  components: "V,S,M",
  duration: "Мгновенно",
  desc: "Описание заклинания...",
  higherLevel: "На больших уровнях: ..."
}
```

---

## Ключевые функции по модулям

| Функция | Файл | Что делает |
|---|---|---|
| `getCurrentChar()` | `app-core.js` | Возвращает объект текущего персонажа |
| `saveToLocal()` | `app-core.js` | Сохраняет персонажей и заклинания в localStorage |
| `loadCharacter(id)` | `app-core.js` | Загружает персонажа в UI |
| `migrateCharacter(char)` | `app-migrate.js` | Мигрирует старые сохранения до актуальной схемы |
| `showToast(msg, type)` | `app-core.js` | Показывает уведомление (success/error/warn/info) |
| `showConfirmModal(title, text, fn)` | `app-core.js` | Модалка подтверждения с коллбеком |
| `updateChar()` | `app-combat.js` | Считывает поля формы → сохраняет (debounce 300мс) |
| `calcStats()` | `app-combat.js` | Рендер бонусов характеристик поверх ядер `rules.js` |
| `calculateAC()` | `app-combat.js` | Рендер КД поверх `rulesAC(char)` |
| `recalculateHP()` | `app-combat.js` | Пересчитывает макс. ХП (`calculateMaxHP` в `rules.js`) |
| `rulesAC(char)` | `rules.js` | КД без DOM: `{mode, ac, formula[], modifiers[]}` |
| `rulesShortRest(char, opts)` / `rulesLongRest(char, opts)` | `rules.js` | Отдых по книге: мутирует персонажа, возвращает сводку для рендера |
| `concSaveParams(char, dmg)` | `rules.js` | СЛ и модификатор спасброска концентрации |

---

## Структура персонажа (объект в `characters[]`)

```js
{
  id, name, level, exp, class, subclass, race, background,
  schemaVersion,              // версия схемы для миграций
  stats: { str, dex, con, int, wis, cha },
  combat: { ac, hpMax, hpCurrent, hpTemp, hpDice, hpDiceSpent, speed, armorId, hasShield },
  saves: { str, dex, con, int, wis, cha },      // true/false — владение
  skills: { 0..17 },                             // true/false — владение по индексу
  proficiencies: { armor[], weapon[], tools, languages },
  spells: { slots{}, slotsUsed{}, mySpells[], stat, dc, attack },
  inventory: { weapon[], armor[], potion[], scroll[], tool[], material[], other[] },
  weapons: [],
  coins: { cp, sp, ep, gp, pp },
  conditions: [],    // id условий из CONDITIONS
  effects: [],       // id эффектов из EFFECTS_DATA
  companions: [],
  feats: [],
  asiUsedLevels: [],
  deathSaves: { successes[], failures[] },
  party: { allies[], monsters[], npcs[] },
  battle: { active, participants[], currentTurn },
  journal: [],
  updatedAt,
  notes, features, appearance, magicItems
}
```

---

## Edition-слой (редакции 2014 / 2024)

Редакция — свойство персонажа (`char.edition`, `'2014'` | `'2024'`), не приложения. Тумблер в настройках задаёт только дефолт для новых персонажей. Конвертера 2014→2024 нет.

| Элемент | Где | Что делает |
|---|---|---|
| `EDITION_DATA` | `data.js` (E24-0) | `{ '2014': набор, '2024': набор }` — наборы игровых таблиц по редакции |
| `_buildEdition2014()` / `_ensureEdition2014()` | `data.js` | Собирает набор `'2014'` из глобалов **лениво**, при первом вызове `edData` — `CLASS_CHOICES`/`SUBCLASS_CHOICES` живут в файлах, которые грузятся после `data.js` |
| `edData(char)` | `data.js` | Резолвер: `EDITION_DATA[char.edition]`; нет `char`/`edition`/незарегистрированная `'2024'` → `'2014'` |
| `registerEdition2024(overrides)` | `data.js`, зовётся из `data-2024.js` | `'2024'` = копия `'2014'` + переопределённые ключи; недостающие ключи наследуются |
| `_mergeByClass(base2014, part2024)` | `data-2024.js` (E24-7) | Override классовой таблицы = копия 2014-таблицы с подменёнными классами (для таблиц по имени подкласса — 2014-записи + 2024-записи, при совпадении имени побеждает 2024). Без него `overrides.CLASS_FEATURES = {Воин, Варвар}` оставил бы 2024-волшебника без фич |
| `data-2024.js` | ленивый, `ensureEdition2024()` в `index.html` | Хранит только 2024-таблицы (`*_2024`), собирает `overrides` и регистрирует их; экспортирует `window.EDITION_2024_OVERRIDES` для тестов-мутаторов |

**Таблицы в registry** (22): `CLASS_FEATURES`, `SUBCLASS_FEATURES`, `SPELL_SLOTS_BY_LEVEL`, `BACKGROUND_SKILLS`, `CLASS_HIT_DICE`, `FEATS_DATA`, `CLASS_CHOICES`, `SUBCLASS_CHOICES`, `SUBCLASSES`, `CONDITIONS`, `SUBCLASS_LEVEL`, `ASI_LEVELS`, `XP_THRESHOLDS`, `CLASS_RESOURCES`, `MULTICLASS_PREREQUISITES`, `MULTICLASS_PROFICIENCIES`, `RACE_DATA`, `RACE_LANGUAGES`, `CASTER_TYPE`, `SPELL_PREP_CLASSES`, а также (E24-7) словари по подклассу `SUBCLASS_SOURCE`, `SUBCLASS_RESOURCES`, `SUBCLASS_ARMOR`, `SUBCLASS_TOOLS`, `SUBCLASS_LANGUAGES`. Плюс 2024-only ключи `MASTERY_PROPS`, `WEAPONS_EXTRA`, `WEAPON_MASTERY` (E24-8: класс → {порог уровня: число оружий мастерства}, читает `getWeaponMasteryLimit`, при мультиклассе — максимум).

**Правило call-site.** Таблица читается как `edData(char).X[...]`, не как глобал `X[...]`. После E24-7 так читаются **все классовые таблицы** во всех модулях (`app-hp`, `app-progress`, `app-asi`, `app-proficiencies`, `app-builds`, `app-combat`, `app-core`, `app-ui`, `rules.js`); чистые функции `rules.js` берут `char` параметром (`classSpellSlotRow(cls, sub, level, char)`), `subclassSourceShort(name, char)` — с необязательным `char`. Где `char` нет в скоупе — `edData(currentId ? getCurrentChar() : null)`. Исключение — `app-migrate.js`: миграции старых схем — исторические данные 2014, глобалы там намеренно. Имена подклассов совпадают между редакциями («Чемпион», «Берсерк»…) — словари по имени подкласса читать **только** через `edData`. `class-choices.js` (E24-8) берёт `CLASS_CHOICES`/`SUBCLASS_CHOICES` через `ccTables(char)`.

**Классы 2024 (E24-8…13, по два на фазу).** В `data-2024.js` таблицы `CLASS_FEATURES_2024`, `CLASS_RESOURCES_2024`, `SUBCLASSES_2024`, `SUBCLASS_LEVEL_2024`, `ASI_LEVELS_2024`, `CLASS_CHOICES_2024` (по классу) и `SUBCLASS_FEATURES_2024`, `SUBCLASS_SOURCE_2024` (`'PH24'`), `SUBCLASS_CHOICES_2024`, `SUBCLASS_RESOURCES_2024` (по имени подкласса) уходят в overrides через `_mergeByClass`. Контракт фич: все 20 уровней заполнены; АСИ-уровни — фича **«Увеличение характеристик»** буквально (`_FEAT24()`, сканы `app-hp.js` ищут по имени); 19 у всех — **«Эпический дар»** (`_EPIC24()`, хук пикера — E24-14); «Оружейные приёмы» на 1 ур. у классов с мастерством. Стили боя 2024 — не отдельный пикер, а `CLASS_CHOICES` с `optionsDict = FIGHTING_STYLES_2024` (style-черты `FEATS_2024`). Ресурсы с `restoreShortOne: true` (Ярость, Второе дыхание, кости психической энергии) на коротком отдыхе возвращают одно использование (`resetResourcesByRest`, подпись `crRestoreLabel`). E24-8: Воин + Варвар (8 подклассов).

**Порядок загрузки.** `data.js` → `class-choices.js` → `subclass-choices-data.js` → … → `data-2024.js` (лениво). В `tests/headless-node.js` `data-2024.js` подключён явно после `subclass-choices-data.js` — иначе ленивый снапшот `'2014'` закэширует пустые `CHOICES`. Не звать `edData` на верхнем уровне data-файлов. `window.__pendingEdition2024` — страховка при нарушении порядка.

**Две несвязанные системы «2024»** — не путать при grep: `char.edition` (редакция персонажа), `currentSpellVersion` (фильтр гримуара PH14/PH24, кнопки `.edition-btn`).

Тесты: БЛОК 32 (registry, миграция, тумблер), БЛОК 58 (мост: 2014-регрессия, наследование, `_mergeByClass`, функции моста у 2024-персонажа), БЛОК 59 (E24-8: контракт фич/подклассов/ресурсов/выборов Воина и Варвара, `getWeaponMasteryLimit`, `restoreShortOne`); мутирующие `EDITION_DATA['2024']` тесты обязаны восстановить его через `registerEdition2024(window.EDITION_2024_OVERRIDES)`.

---

## Миграции схемы данных

При изменении структуры персонажа (добавление нового поля) нужно:

**1. В `data.js`** — увеличь `SCHEMA_VERSION` на 1:
```js
const SCHEMA_VERSION = 3; // было 2
```

**2. В `app-migrate.js`** — добавь блок миграции в функцию `migrateCharacter()`:
```js
if (v < 3) {
  char.newField = "defaultValue";
  char.schemaVersion = 3;
}
```

**3. В `data.js`** — добавь поле в `DEFAULT_CHARACTER`:
```js
const DEFAULT_CHARACTER = {
  // ...
  newField: "defaultValue",
  schemaVersion: 3,   // обновить и здесь
};
```

> Миграция применяется автоматически при каждой загрузке из localStorage — старые сохранения тихо получат новые поля с дефолтными значениями.

---

## Версионирование

Инвариант релиза — пять величин меняются синхронно: `APP_VERSION` ↔ `APP_CHANGELOG_RECENT[0].version` (version.js) ↔ `CACHE_NAME` `dnd-sheet-vN` (sw.js) ↔ все `?v=vN` токены js/css в index.html ↔ `CHANGELOG.md`.

- Bump — командой `/bump <patch|minor|major> "<changelog>"` (`tools/bump-version.js`), правит всё за один проход; `CHANGELOG.md` генерируется из `APP_CHANGELOG` (`tools/gen-changelog.js`).
- Сверка инварианта — `node tools/check-invariant.js`; гоняется и в CI (`.github/workflows/tests.yml`) на каждый push/PR.
- Детали процесса — CLAUDE.md, раздел «Версионирование».

### Три уровня описания релиза

| Уровень | Файл | Чем наполняется | Для кого |
|---|---|---|---|
| Короткий | `CHANGELOG.md` + окно «История версий» | `APP_CHANGELOG` = свежие из version.js + архив changelog-data.js | игрок |
| Подробный | `docs/RELEASES.md` | `tools/gen-release-log.js`: APP_CHANGELOG + git (коммиты, файлы, +/− строк) | тот, кто хочет деталей |
| Полный патч | ссылка `compare/<пред. релиз>...<этот>` на GitHub | git | тот, кто читает код |

Оба генератора идемпотентны и вызываются из `tools/bump-version.js` — вести руками нечего. Границей релиза считается коммит с сабжектом `vX.Y.Z: …`, поэтому запись свежей версии собирается по рабочему дереву (релизного коммита ещё нет) и уточняется при следующем bump. Краткий пост-анонс релиза со всеми тремя ссылками — `node tools/gen-release-post.js [версия] [--out <slug>]`.

Текущая версия и свежий журнал — [`../version.js`](../version.js); архив журнала — [`../changelog-data.js`](../changelog-data.js) (грузится лениво, bump переносит туда хвост пачкой, когда свежих больше 40).

---

## Тесты

- `node tests/headless-node.js` — headless-тесты логики (слоты, выборы классов, фичи подклассов, билды, импорт/экспорт, инвентарь, правила); сейчас **655/655**.
- `tests/runner.html` — те же тесты в браузере (`tests/headless.js`), фикстуры — `tests/fixtures.js`.
- `tests.html` в корне — только кейсы правил (`tests/rules-cases.js`, файл общий с node-раннером: БЛОК 50 в `headless.js` гоняет их тем же движком). Тёмная тема, фильтр «только упавшие», кнопка сброса Service Worker.
- `verifyAllBuilds()` в DevTools-консоли — verifier билдов (`dev-verify-builds.js`); в CI — `node tools/verify-builds-ci.js` (headless Chrome), текущий результат 48/48 fullPass.
- CI: `.github/workflows/tests.yml` — тесты + `check-invariant.js` на каждый push/PR.
