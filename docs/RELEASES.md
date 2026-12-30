# Подробный лог релизов

Что именно вошло в каждую версию: коммиты, изменённые файлы со счётчиком строк и ссылка на полный дифф на GitHub.
Сгенерировано автоматически из `version.js` + `changelog-data.js` + git-истории (`node tools/gen-release-log.js`) — не редактировать вручную.

Актуальная версия — **v6.7.0**.

📋 [Короткий changelog](../CHANGELOG.md) — то же самое человеческим языком, без технических подробностей.
🎲 [Открыть приложение](https://d1manych.github.io/dnd-app/)

---

<a id="v6.7.0"></a>
## v6.7.0 — 31 декабря 2026

✨ Бой: экран «Ход по порядку». Ход разложен на шаги, у шага свеча с ценой (действие, бонусное, реакция, движение бесплатно), фраза «что делать», строка «почему», одна главная кнопка и «Хочу другое». В начале лист спрашивает, где враги: рядом, далеко, их много, никого не видно. «Веди меня в бою» включено у каждого персонажа и отключается в настройках, прежний вид остаётся.

✨ Бой можно начать и провести в одиночку, без ввода участников. После своего хода — экран ожидания и кнопка «Мой ход настал».

✨ Советы на ход с учётом класса, подкласса, обстановки и уже потраченного, в редакциях 2014 и 2024.

✨ Атака в бою: кубик летит сразу, лист спрашивает «Попал / Мимо», затем бросает урон и даёт фразу для мастера. Единицу можно перебросить, если есть чем; критический удар Чемпиона — с 19, с 15 уровня с 18. К удару добавляются Кара, Скрытая атака, Ошеломляющий удар, приём Мастера боя.

✨ Заклинания в бою: лучи бросаются по одному, стрелы «Волшебной стрелы» раздаются по целям, у каждой цели свой исход спасброска, лечение спрашивает, кому.

✨ «Отменить» последнее действие в бою, до 10 шагов. Выпавшая к20 после отмены остаётся той же.

✨ У умений кнопка «Применить»: цена, что даст в ваших числах, остаток.

✨ Чужой ход: «По мне бьют» («Щит» и другие реакции, урон, концентрация), «Мастер просит бросок», «Вас вылечили», удар вдогонку.

✨ Тур и справка по бою для первого боя. История бросков у каждого героя своя.

✨ Уточнены описания умений подклассов (какое действие тратится), советы в гайдах билдов и заклинания «Горящий клинок», «Мельфова кислотная стрела», «Луч слабости» 2024.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e0d313de...main) · 34 файлов, +6550 −551

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`5cb8ca95`](https://github.com/D1MANYCH/dnd-app/commit/5cb8ca95) chore(tools): удаление временного профиля Chrome с повторами

**Файлы (34):**

- `tests/headless.js` +2309 −5
- `app-sheet2.js` +2094 −72
- `rules.js` +865 −23
- `docs/map.md` +160 −156
- `turn-tactics.js` +240 −0
- `style.css` +216 −12
- `app-party.js` +136 −45
- `index.html` +94 −64
- `app-inventory.js` +83 −38
- `app-spells.js` +66 −18
- `app-help.js` +38 −22
- `sw.js` +28 −26
- `spell-effects.js` +37 −13
- `character-builds.js` +16 −16
- `app-dice.js` +28 −3
- `data.js` +16 −9
- `data-2024.js` +21 −3
- `version.js` +20 −3
- `app-settings.js` +16 −0
- `CHANGELOG.md` +15 −1
- `app-combat.js` +9 −6
- `app-hp.js` +10 −4
- `spells.js` +4 −4
- `subclass-choices-data.js` +8 −0
- `tools/run-tests-hook.js` +5 −2
- `app-cast-effects.js` +2 −2
- `tools/style-snap.js` +2 −2
- `tools/verify-builds-ci.js` +2 −2
- `tests/headless-node.js` +3 −0
- `app-sync.js` +2 −0
- `tests/runner.html` +2 −0
- `app-conditions.js` +1 −0
- `app-core.js` +1 −0
- `app-wildshape.js` +1 −0

</details>

<a id="v6.6.0"></a>
## v6.6.0 — 28 декабря 2026

✨ «Мой ход» в бою: действие, бонусное действие и реакция показаны свечами, под ними — оружие, заклинания, умения и общие действия с вашими числами и ценой. Недоступное закрыто с причиной; движение, предметы и удары «раз в ход» учитываются там же. Бой можно начать одному, противников и союзников добавить позже.

✨ Лист помнит, что уже сделано за ход: лишний удар, второе заклинание, повторный урон или Кара открываются только после вопроса. Кнопка «Всё равно: мастер разрешил» пропускает проверку, вне боя ограничений нет. Правила — по редакции персонажа, 2014 или 2024.

✨ Разбор атаки: из чего сложились попадание и урон, сколько атак за действие, что мешает. Прибавки («Метка охотника», «Порча», «Скрытая атака» и другие) включаются отметкой и входят в бросок урона.

✨ Боевые стили считаются в атаке и уроне: «Стрельба» +2 к атаке, «Дуэлянт» +2 к урону, «Сражение большим оружием» (2014 — переброс 1 и 2, 2024 — 1 и 2 считаются за 3), «Сражение двумя оружиями». Если для стиля заведён предмет с бонусом, уберите его, иначе бонус сложится дважды.

✨ Боеприпасы: выстрел списывает 1 из Сумки, остаток виден под оружием, последний выстрел можно вернуть.

✨ «Мои умения» на вкладке «Бой»: умения класса, расы и черт по группам «Действие», «Бонусное», «Реакция», «Раз в ход», «Всегда работает», с остатком и временем восстановления. Экран умения показывает ваш выбор и ваши числа, правило книги свёрнуто ниже.

✨ Свои умения: название, описание, число использований и отдых, прибавка к атаке или урону. Входят в пакеты и синхронизацию.

✨ Шпаргалка мастера: вкладка «Действия» — что можно сделать в свой ход, расчёт длины и высоты прыжка.

✨ Урон ударом древком («Мастер древкового оружия») — 1к4 дробящего, урон «Прорубания» (2024) — без положительного модификатора характеристики.

✨ Следопыт 2014: «Избранный враг» больше не ресурс, для гуманоидов записываются две расы. Уточнены тексты «Уничтожения нежити», «Фейского присутствия», «Залпа», «Защиты от мультиатаки», добавлен ресурс «Воин богов» Пути Фанатика 2024.

✨ Соратников и персонажей мастера можно перенести от другого своего героя, без файла. Подготовленные и известные заклинания сверх предела помечены «лишних: N».

✨ Кубики: кости не срезаются краем поля, при броске с листа убран лишний к20.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/628aa03e...e0d313de) · 50 файлов, +4437 −606

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`c97648e5`](https://github.com/D1MANYCH/dnd-app/commit/c97648e5) fix(импорт): отчёт без звёздочек, «Духовное оружие» находится
- [`e0d313de`](https://github.com/D1MANYCH/dnd-app/commit/e0d313de) v6.6.0: feat(бой): «Мой ход» со свечами, разбор атаки, свои умения, боеприпасы

**Файлы (50):**

- `app-sheet2.js` +897 −64
- `rules.js` +827 −7
- `tests/headless.js` +674 −3
- `app-progress.js` +324 −2
- `docs/map.md` +155 −154
- `index.html` +180 −128
- `app-inventory.js` +234 −41
- `style.css` +256 −19
- `app-party.js` +207 −33
- `tests/rules-cases.js` +162 −0
- `app-io.js` +87 −11
- `docs/RELEASES.md` +90 −6
- `sw.js` +57 −37
- `app-spells.js` +43 −17
- `app-help.js` +28 −10
- `subclass-choices-data.js` +35 −3
- `app-ui.js` +21 −7
- `data.js` +11 −15
- `version.js` +22 −3
- `app-dice.js` +15 −7
- `vendor/dice-box/world.onscreen.js` +16 −6
- `spell-effects.js` +11 −8
- `CHANGELOG.md` +17 −1
- `class-choices.js` +15 −1
- `data-2024.js` +11 −2
- `app-combat.js` +10 −2
- `vendor/dice-box/dice-box.es.js` +7 −3
- `app-import.js` +3 −3
- `app-settings.js` +3 −3
- `app-migrate.js` +5 −0
- `app-pdf.js` +2 −2
- `app-sync.js` +2 −2
- `app-core.js` +2 −1
- `history-stack.js` +2 −1
- `app-wiki.js` +1 −1
- `app-wildshape.js` +1 −1
- `character-builds.js` +1 −1
- `import-data.js` +1 −1
- `tools/style-snap.js` +1 −0
- `tools/verify-builds-ci.js` +1 −0
- …и ещё 10 файлов — см. полный патч

</details>

<a id="v6.5.0"></a>
## v6.5.0 — 24 декабря 2026

✨ Импорт из Long Story Short и Foundry (D&D 5e): файл персонажа загружается той же кнопкой «Загрузить персонажа». Переносятся класс, раса, предыстория, характеристики, навыки, хиты, КД, снаряжение, атаки, монеты, заклинания, ячейки и тексты. Что проверить вручную — в закреплённой записи «Импорт из …»; эффекты магических предметов и портрет не переносятся.

✨ Вход в Google для синхронизации продлевается сам, а не действует один час. Один раз нужно войти заново. Продление идёт через сервер входа на Cloudflare: персонажи через него не проходят, ключи он не хранит. Если сервер недоступен, остаётся вход на час.

✨ Синхронизация: пока приложение открыто, изменения с других устройств проверяются раз в 45 секунд; «Выйти» действует только на этом устройстве.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7f868f60...628aa03e) · 21 файлов, +2164 −175

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`628aa03e`](https://github.com/D1MANYCH/dnd-app/commit/628aa03e) v6.5.0: feat(импорт, синхронизация): импорт из Long Story Short и Foundry, автопродление входа в Google

**Файлы (21):**

- `app-import.js` +778 −0
- `import-data.js` +504 −0
- `app-sync.js` +200 −36
- `tests/headless.js` +185 −0
- `index.html` +66 −61
- `docs/map.md` +64 −56
- `server/auth/worker.js` +120 −0
- `server/auth/test.mjs` +71 −0
- `docs/RELEASES.md` +49 −6
- `server/auth/README.md` +38 −0
- `app-io.js` +33 −1
- `sw.js` +10 −6
- `version.js` +12 −2
- `server/auth/wrangler.toml` +13 −0
- `CHANGELOG.md` +8 −1
- `privacy.html` +4 −4
- `.claude/rules/code.md` +2 −2
- `docs/ARCHITECTURE.md` +2 −0
- `tests/headless-node.js` +2 −0
- `tests/runner.html` +2 −0
- `.gitignore` +1 −0

</details>

<a id="v6.4.1"></a>
## v6.4.1 — 24 декабря 2026

🐛 Боевые стили: «Оборона» (+1 КД в доспехе) и «Защита» (помеха атакующему) названы по PHB 2014; «Оборона», выбранная через класс в 2024 и вторым стилем Чемпиона, даёт +1 КД.

🐛 Волшебник 2024: школы Оградителя, Прорицателя, Воплотителя и Иллюзиониста дают дополнительные заклинания своей школы в книгу (+2 на 3 уровне и по +1 на 5–17).

🐛 Встречи на сборе трав: у всех существ есть хиты, КД и стат-блок; при идущем бое предлагается начать новый или добавить к текущему; отношение существ объяснено словами; названы навык и Сл добычи.

🐛 Котёл: начатая варка сохраняется после перезагрузки; перед сбросом варки с травами — вопрос; пустой котёл не разлить; тексты настроек учитывают порчу трав и опасные зоны.

🐛 Мастер и повышение уровня: из справочника возврат в мастер; поиск заклинаний открывается на нужном круге; чужие школы мистика помечены; рост кубов Скрытой атаки виден в сводке уровня и в «Развитии».

🐛 Вид: имя персонажа переносится по словам при открытых панелях; «Отдых» обновляется после урона; кнопки журнала не ниже 44 px; подсказка о помехах доспеха только при его смене; Escape закрывает «Все шаги».

🐛 Тексты: «Показатель опасности» (ПО) вместо CR; «Умертвие»; навык «Магия» вместо «Аркана»; «Анализ» в иллюзиях; футы и вес по-русски; вкладка «История» вместо «Предыстория»; уровень союзника 1–20.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/872e8379...7f868f60) · 36 файлов, +1622 −708

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7f868f60`](https://github.com/D1MANYCH/dnd-app/commit/7f868f60) v6.4.1: fix(правила, ремесло): боевые стили, школы волшебника 2024, встречи и котёл, тексты и вид

**Файлы (36):**

- `spells.js` +312 −312
- `monsters-srd.js` +488 −6
- `app-craft.js` +116 −62
- `index.html` +63 −63
- `docs/RELEASES.md` +72 −6
- `tests/headless.js` +74 −2
- `docs/map.md` +37 −37
- `app-party.js` +46 −27
- `sw.js` +31 −31
- `app-craft-env.js` +37 −23
- `app-creator.js` +32 −13
- `character-builds.js` +22 −22
- `app-combat.js` +25 −17
- `data-2024.js` +18 −18
- `rules.js` +24 −4
- `style.css` +20 −8
- `tests/rules-cases.js` +27 −1
- `crafting-rules.js` +27 −0
- `app-spells.js` +17 −9
- `app-inventory.js` +18 −5
- `app-hp.js` +17 −5
- `app-notes.js` +15 −6
- `version.js` +16 −2
- `tests/craft-cases.js` +14 −0
- `CHANGELOG.md` +12 −1
- `data.js` +6 −6
- `app-progress.js` +7 −3
- `app-asi.js` +6 −3
- `app-wiki.js` +6 −2
- `crafting-data.js` +4 −4
- `app-core.js` +3 −3
- `app-help.js` +3 −3
- `class-choices.js` +2 −2
- `app-craft.css` +3 −0
- `beast-forms.js` +1 −1
- `glossary-data.js` +1 −1

</details>

<a id="v6.4.0"></a>
## v6.4.0 — 24 декабря 2026

✨ Эффекты предметов: добавлен «+N к навыку» с выбором любого из 18 навыков. Бонус идёт в навык на листе, в бросок и в пассивную Внимательность, пока предмет надет, в руках или настроен. Раньше бонус предмета можно было задать только сразу ко всем проверкам.

✨ Подсказка у навыка показывает, какой предмет дал бонус. Исправлено: бонус предмета ко всем проверкам и бонус от порядка жреца или друида (2024) подписывались как «мастер на все руки».

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5fa799d1...872e8379) · 12 файлов, +418 −335

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`872e8379`](https://github.com/D1MANYCH/dnd-app/commit/872e8379) v6.4.0: feat(предметы): эффект «+N к навыку», источник бонуса в подсказке навыка

**Файлы (12):**

- `version.js` +11 −170
- `changelog-data.js` +168 −0
- `docs/map.md` +81 −81
- `index.html` +60 −60
- `docs/RELEASES.md` +40 −10
- `sw.js` +9 −9
- `tests/headless.js` +15 −0
- `app-inventory.js` +12 −1
- `rules.js` +8 −2
- `CHANGELOG.md` +7 −1
- `app-sheet2.js` +6 −1
- `style.css` +1 −0

</details>

<a id="v6.3.1"></a>
## v6.3.1 — 24 декабря 2026

🔧 Картинки стали легче: было 39,9 МБ, стало 32,7 МБ. Первая загрузка для работы без сети — 18,7 МБ вместо 20,3. Иконки состояний, характеристик, школ магии и кнопки кубов уменьшены до 192 px, фоны, места и травы Ремесла пережаты. Старая текстура подноса для кубов больше не скачивается

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/93b0a210...5fa799d1) · 162 файлов, +200 −123

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`aba2aecd`](https://github.com/D1MANYCH/dnd-app/commit/aba2aecd) chore(seo): файл подтверждения Google и карта сайта
- [`5fa799d1`](https://github.com/D1MANYCH/dnd-app/commit/5fa799d1) v6.3.1: chore(картинки): пережаты иконки и картинки Ремесла, лишняя текстура убрана из кеша

**Файлы (162):**

- `index.html` +60 −60
- `sw.js` +42 −44
- `docs/RELEASES.md` +73 −12
- `version.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sitemap.xml` +4 −0
- `.github/workflows/pages.yml` +1 −1
- `docs/map.md` +1 −1
- `tests/dice-test.html` +1 −1
- `google30be2e9b8273ddec.html` +1 −0
- `assets/abilities/cha.webp` +0 −0
- `assets/abilities/constitution.webp` +0 −0
- `assets/abilities/dex.webp` +0 −0
- `assets/abilities/int.webp` +0 −0
- `assets/abilities/str.webp` +0 −0
- `assets/abilities/wis.webp` +0 −0
- `assets/conditions/blinded.webp` +0 −0
- `assets/conditions/charmed.webp` +0 −0
- `assets/conditions/deafened.webp` +0 −0
- `assets/conditions/exhaustion_1.webp` +0 −0
- `assets/conditions/exhaustion_2.webp` +0 −0
- `assets/conditions/exhaustion_3.webp` +0 −0
- `assets/conditions/exhaustion_4.webp` +0 −0
- `assets/conditions/exhaustion_5.webp` +0 −0
- `assets/conditions/exhaustion_6.webp` +0 −0
- `assets/conditions/frightened.webp` +0 −0
- `assets/conditions/grappled.webp` +0 −0
- `assets/conditions/incapacitated.webp` +0 −0
- `assets/conditions/invisible.webp` +0 −0
- `assets/conditions/paralyzed.webp` +0 −0
- `assets/conditions/petrified.webp` +0 −0
- `assets/conditions/poisoned.webp` +0 −0
- `assets/conditions/prone.webp` +0 −0
- `assets/conditions/restrained.webp` +0 −0
- `assets/conditions/stunned.webp` +0 −0
- `assets/conditions/unconscious.webp` +0 −0
- `assets/craft/fon-les-pk.webp` +0 −0
- `assets/craft/fon-les.webp` +0 −0
- `assets/craft/fon-pk.webp` +0 −0
- `assets/craft/fon-sumka-pk.webp` +0 −0
- …и ещё 122 файлов — см. полный патч

</details>

<a id="v6.3.0"></a>
## v6.3.0 — 23 декабря 2026

✨ Окно броска кубов — стол во весь экран: выбранная кость лежит на нём и сама служит кнопкой броска, настройки и история открываются в том же окне.

✨ Новые картинки и текстуры у всех семи материалов кубов. Материал выбирается на витрине, где кости лежат кучками.

✨ Звук кубов — запись настоящих костей на деревянном столе, стук совпадает с ударами кости. Громкость: выкл, тихо, обычно, громко; по умолчанию выключен.

✨ к2 — монета: дракон — 2, череп в короне — 1. Раньше при броске к2 стол оставался пустым.

✨ Кости, которых нет в наборе (к3, к5, к7 и другие до к99), катятся на ближайшей подходящей: к3 — на к6, к7 — на к8. Как читать грань, написано в строке результата. Раньше результат появлялся через 10 секунд без кости.

✨ Исправлено: формула с двумя костями, брошенная до загрузки 3D, давала завышенную сумму.

✨ Правая панель на ПК: кости картинками, поле формулы, помеха и преимущество для к20, «Мои броски», «Ещё броски», названия активных состояний, короткий и продолжительный отдых, кости хитов.

✨ Настройки кубов есть и в общих настройках: стиль, звук, фон броска.

✨ Алхимия: системная «Назад» из раздела возвращает к котлу; если вялая трава не сдвинула метку, написано почему; уже загруженные картинки трав остаются без интернета после обновления.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a6fc839f...93b0a210) · 164 файлов, +3278 −1120

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`93b0a210`](https://github.com/D1MANYCH/dnd-app/commit/93b0a210) v6.3.0: feat(кубы, алхимия): стол броска во весь экран, живой звук, монета к2, правая панель ПК

**Файлы (164):**

- `style.css` +460 −437
- `vendor/dice-box/assets/themes/rock-d/smoothDice.json` +707 −0
- `vendor/dice-box/assets/themes/rock-l/smoothDice.json` +707 −0
- `app-dice.js` +492 −180
- `index.html` +160 −184
- `docs/map.md` +111 −111
- `sw.js` +122 −55
- `app-sheet2.js` +153 −16
- `docs/RELEASES.md` +95 −20
- `tests/headless.js` +48 −18
- `vendor/dice-box/assets/themes/steel/theme.config.json` +24 −20
- `vendor/dice-box/assets/themes/rock/theme.config.json` +17 −14
- `vendor/dice-box/assets/themes/smooth/theme.config.json` +16 −11
- `app-craft.js` +22 −3
- `vendor/dice-box/assets/themes/rock-d/theme.config.json` +25 −0
- `vendor/dice-box/assets/themes/rock-l/theme.config.json` +25 −0
- `vendor/dice-box/assets/themes/wooden/theme.config.json` +16 −8
- `version.js` +18 −2
- `assets/dice-sounds/SOURCES.md` +6 −10
- `CHANGELOG.md` +14 −1
- `vendor/dice-box/assets/themes/bone/theme.config.json` +7 −7
- `vendor/dice-box/assets/themes/bronze/theme.config.json` +7 −7
- `vendor/dice-box/assets/themes/obsidian/theme.config.json` +7 −7
- `app-help.js` +3 −3
- `assets/dice/NOTICE.txt` +5 −0
- `app-craft.css` +4 −0
- `app-settings.js` +2 −2
- `tools/check-invariant.js` +2 −2
- `vendor/dice-box/dice-box.es.js` +2 −2
- `vendor/dice-box/world.onscreen.js` +1 −0
- `assets/dice-sounds/crit.ogg` +0 −0
- `assets/dice-sounds/fail.ogg` +0 −0
- `assets/dice-sounds/hits.wav` +0 −0
- `assets/dice-sounds/roll.ogg` +0 −0
- `assets/dice/big/bone-10.webp` +0 −0
- `assets/dice/big/bone-100.webp` +0 −0
- `assets/dice/big/bone-12.webp` +0 −0
- `assets/dice/big/bone-20.webp` +0 −0
- `assets/dice/big/bone-4.webp` +0 −0
- `assets/dice/big/bone-6.webp` +0 −0
- …и ещё 124 файлов — см. полный патч

</details>

<a id="v6.2.0"></a>
## v6.2.0 — 23 декабря 2026

✨ Кубы: три новые темы — «Кость», «Обсидиан», «Старая бронза»; звуки броска, крита и провала, переключатель «Звуки кубов» в настройках кубов, по умолчанию выключены. Исправлено: куб больше не сплющен, если первый бросок сделан до загрузки 3D; при преимуществе и помехе подсветка крита и провала считается по итоговой кости. Алхимия: до варки и до отдыха показано, какие травы завянут и испортятся; «Набор» предупреждает, на каком шаге метка упрётся в осадок или край котла; удар о препятствие назван в строке состояния; сваренное зелье сразу видно в «Сумке»; после отдыха из алхимии «Готово» возвращает в алхимию; номер дня везде одинаковый; открытый раздел отмечен в шапке; котёл на телефоне боком помещается на экран, кнопки разделов крупнее. Отдых: для персонажа 2024 показано правило его редакции — следующий продолжительный отдых не раньше чем через 16 часов.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/89c67312...a6fc839f) · 37 файлов, +2992 −413

<details><summary>Коммиты и файлы</summary>

**Коммиты (6):**

- [`d2fa0dfa`](https://github.com/D1MANYCH/dnd-app/commit/d2fa0dfa) feat(кубы): звуки броска, крита и провала (CC0 Kenney), переключатель в настройках кубов, по умолчанию выключены
- [`4573811a`](https://github.com/D1MANYCH/dnd-app/commit/4573811a) feat(кубы): темы кубов «Кость», «Обсидиан», «Старая бронза» (текстуры Gemini, цифры из атласа меша)
- [`7685edcb`](https://github.com/D1MANYCH/dnd-app/commit/7685edcb) fix(кубы): «Кость» бледнее и матовее — на арене не путается с бронзой
- [`22b713ce`](https://github.com/D1MANYCH/dnd-app/commit/22b713ce) fix(алхимия): АЛХ-ПТ3 — котёл на телефоне боком, зелье сразу в «Сумке», один счёт дней, подпись «Книги»
- [`eb80d162`](https://github.com/D1MANYCH/dnd-app/commit/eb80d162) fix(алхимия): кнопка выбора рецепта на телефоне нажимается во всю строку
- [`a6fc839f`](https://github.com/D1MANYCH/dnd-app/commit/a6fc839f) v6.2.0: feat(кубы, алхимия): темы и звуки кубов, прогноз порчи трав, исправлен сплющенный куб

**Файлы (37):**

- `vendor/dice-box/assets/themes/bone/smoothDice.json` +707 −0
- `vendor/dice-box/assets/themes/bronze/smoothDice.json` +707 −0
- `vendor/dice-box/assets/themes/obsidian/smoothDice.json` +707 −0
- `index.html` +252 −241
- `app-craft.js` +86 −30
- `app-dice.js` +76 −36
- `sw.js` +69 −32
- `docs/RELEASES.md` +69 −8
- `docs/map.md` +38 −38
- `app-craft.css` +46 −6
- `tests/headless.js` +47 −0
- `app-craft-env.js` +20 −13
- `vendor/dice-box/assets/themes/bone/theme.config.json` +25 −0
- `vendor/dice-box/assets/themes/bronze/theme.config.json` +25 −0
- `vendor/dice-box/assets/themes/obsidian/theme.config.json` +25 −0
- `tests/craft-cases.js` +17 −0
- `app-hp.js` +15 −1
- `crafting-rules.js` +14 −0
- `version.js` +11 −3
- `assets/dice-sounds/SOURCES.md` +13 −0
- `.claude/launch.json` +7 −0
- `CHANGELOG.md` +6 −1
- `app-core.js` +3 −2
- `style.css` +5 −0
- `app-inventory.js` +2 −2
- `assets/dice-sounds/crit.ogg` +0 −0
- `assets/dice-sounds/fail.ogg` +0 −0
- `assets/dice-sounds/roll.ogg` +0 −0
- `vendor/dice-box/assets/themes/bone/diffuse.jpg` +0 −0
- `vendor/dice-box/assets/themes/bone/normal.jpg` +0 −0
- `vendor/dice-box/assets/themes/bone/specularity.jpg` +0 −0
- `vendor/dice-box/assets/themes/bronze/diffuse.jpg` +0 −0
- `vendor/dice-box/assets/themes/bronze/normal.jpg` +0 −0
- `vendor/dice-box/assets/themes/bronze/specularity.jpg` +0 −0
- `vendor/dice-box/assets/themes/obsidian/diffuse.jpg` +0 −0
- `vendor/dice-box/assets/themes/obsidian/normal.jpg` +0 −0
- `vendor/dice-box/assets/themes/obsidian/specularity.jpg` +0 −0

</details>

<a id="v6.1.1"></a>
## v6.1.1 — 22 декабря 2026

✨ Книги персонажа снова выбираются в мастере, на шаге «Основа»: при создании — до фиксации основы, в «Изменить» — в любой момент. Раса, класс, подкласс и предыстория из выключенной книги остаются у персонажа, остальное из неё скрыто в списках. Для персонажа 2024 в списке только пакеты хоумбрю его редакции. Подсказки в «Книгах и дополнениях» и в туре «Личности» исправлены.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1b417e5a...89c67312) · 11 файлов, +270 −127

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`485691fa`](https://github.com/D1MANYCH/dnd-app/commit/485691fa) feat(мастер): выбор книг персонажа на шаге «Основа», при создании и в «Изменить»
- [`89c67312`](https://github.com/D1MANYCH/dnd-app/commit/89c67312) v6.1.1: feat(мастер): выбор книг персонажа на шаге «Основа», подсказки «Книг и дополнений» и тура «Личности»

**Файлы (11):**

- `index.html` +60 −60
- `docs/RELEASES.md` +70 −41
- `tests/headless.js` +56 −0
- `app-creator.js` +45 −2
- `docs/map.md` +11 −11
- `sw.js` +8 −8
- `version.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-help.js` +1 −1
- `app-settings.js` +1 −1
- `style.css` +2 −0

</details>

<a id="v6.1.0"></a>
## v6.1.0 — 22 декабря 2026

✨ Лист персонажа теперь один: старый лист и его раскладка «Классический» удалены. Готовый персонаж всегда закрыт от случайных правок, настройки «Замок листа» больше нет.

✨ «Изменить» открывает мастер на готовом персонаже: имя, раса, класс, предыстория, характеристики, выборы, заклинания. Хиты, траты и вещи не сбрасываются.

✨ Новый шаг мастера «Числа и владения»: максимум хитов, скорость, размер, доспех, класс доспеха, спасброски, навыки, компетентность, характеристика заклинаний и число ячеек.

✨ «Все шаги» в мастере работает и при создании: можно вернуться к любому шагу и перейти обратно до самого дальнего пройденного. Имя, пол и портрет меняются и после фиксации основы.

✨ Нажатие на КД показывает, из чего он складывается; там же свой КД и возврат к расчёту.

✨ В блоке хитов: ввод временных хитов, необязательный тип урона с учётом сопротивлений и уязвимостей, крит по герою с 0 хитов (два провала).

✨ «Состояния и эффекты» — отдельный экран вместо окна.

✨ Если что-то не выбрано, на «Главной» стоит «Осталось выбрать →».

✨ Персонаж из готового билда открывается сразу на листе, если всё выбрано.

✨ Черту и заклинание от мастера игры можно добавить через «Изменить».

✨ Своя скорость и размер больше не сбрасываются при открытии персонажа.

✨ Настройки синхронизации: сообщать о замене версии и оставлять копию при правках на двух устройствах.

✨ Алхимия: срок свежести в днях, причина, почему нельзя засушить траву, на ПК нет пустой полосы под котлом.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e46b46cf...1b417e5a) · 40 файлов, +3155 −5726

<details><summary>Коммиты и файлы</summary>

**Коммиты (27):**

- [`d2519999`](https://github.com/D1MANYCH/dnd-app/commit/d2519999) feat(лист): экран «Состояния и эффекты», настройки синхронизации, автобилд сразу на новый лист
- [`85338c68`](https://github.com/D1MANYCH/dnd-app/commit/85338c68) fix(алхимия): Сумка — срок свежести в днях, причина у «Засушить», без лишней «В Сумку»
- [`979b489c`](https://github.com/D1MANYCH/dnd-app/commit/979b489c) feat(лист): правка персонажа только через мастер
- [`9203e9f9`](https://github.com/D1MANYCH/dnd-app/commit/9203e9f9) feat(лист): заклинания и черты от мастера игры — через «Изменить»
- [`a5567f54`](https://github.com/D1MANYCH/dnd-app/commit/a5567f54) fix(лист): выход из поиска заклинаний на лист завершает правку и запирает лист
- [`151343c5`](https://github.com/D1MANYCH/dnd-app/commit/151343c5) feat(лист): расчёт КД под строкой, ввод временных хитов, спасбросок от смерти и тип урона
- [`1578f24e`](https://github.com/D1MANYCH/dnd-app/commit/1578f24e) refactor(лист): характеристики, спасброски, навыки и уровень читаются из персонажа (ЛИСТ-4)
- [`3d651164`](https://github.com/D1MANYCH/dnd-app/commit/3d651164) refactor(лист): хиты и класс доспеха читаются из персонажа (ЛИСТ-4)
- [`607090d4`](https://github.com/D1MANYCH/dnd-app/commit/607090d4) refactor(лист): основа персонажа, монеты и характеристика заклинаний читаются из персонажа (ЛИСТ-4)
- [`b3da8e5b`](https://github.com/D1MANYCH/dnd-app/commit/b3da8e5b) refactor(лист): мастер и пересчёт работают без разметки старого листа (ЛИСТ-4)
- [`8b44e316`](https://github.com/D1MANYCH/dnd-app/commit/8b44e316) feat(лист): готовый персонаж всегда заперт, настройка «Замок листа» убрана (ЛИСТ-5)
- [`dfe26e45`](https://github.com/D1MANYCH/dnd-app/commit/dfe26e45) refactor(лист): экран состояний и карточка прихвостней стоят в своей разметке, не переезжают из старого листа (ЛИСТ-6)
- [`54d01b1d`](https://github.com/D1MANYCH/dnd-app/commit/54d01b1d) feat(мастер): шаг «Числа и владения» правит характеристику заклинаний и ячейки (ЛИСТ-6)
- [`e6ce0aeb`](https://github.com/D1MANYCH/dnd-app/commit/e6ce0aeb) refactor(лист): удалена разметка старого листа #tab-sheet и первые функции, писавшие в её поля (ЛИСТ-6)
- [`649fba40`](https://github.com/D1MANYCH/dnd-app/commit/649fba40) refactor(лист): убраны замок основы, плашки и сводки старого листа (ЛИСТ-6)
- [`1f76cfc0`](https://github.com/D1MANYCH/dnd-app/commit/1f76cfc0) refactor(лист): расчёты не пишут в поля старого листа (ЛИСТ-6)
- [`2d940357`](https://github.com/D1MANYCH/dnd-app/commit/2d940357) refactor(лист): удалены функции, оставшиеся без вызовов после удаления старого листа (ЛИСТ-6)
- [`46d32105`](https://github.com/D1MANYCH/dnd-app/commit/46d32105) refactor(лист): убрана настройка «Классический», туры и проверка билдов не опираются на разметку старого листа (ЛИСТ-6)
- [`41375d53`](https://github.com/D1MANYCH/dnd-app/commit/41375d53) refactor(лист): удалён CSS старого листа и раскладки «Классический» (ЛИСТ-6)
- [`cd46282e`](https://github.com/D1MANYCH/dnd-app/commit/cd46282e) docs(справка): тексты справки и подсказки без старого листа и замка основы (ЛИСТ-6)
- [`52d5b6de`](https://github.com/D1MANYCH/dnd-app/commit/52d5b6de) docs(справка): подсказка выбора расы без кнопки замка основы (ЛИСТ-6)
- [`0e793cad`](https://github.com/D1MANYCH/dnd-app/commit/0e793cad) docs: карта и архитектура без старого листа (ЛИСТ-6)
- [`5d5f4456`](https://github.com/D1MANYCH/dnd-app/commit/5d5f4456) fix(лист): монеты в Сумке снова подставляются при загрузке персонажа (ЛИСТ-6)
- [`12171899`](https://github.com/D1MANYCH/dnd-app/commit/12171899) chore(справка): неразрывные пробелы в переписанных абзацах (ЛИСТ-6)
- [`bbe4106d`](https://github.com/D1MANYCH/dnd-app/commit/bbe4106d) feat(мастер): «Все шаги» при создании персонажа, имя меняется после фиксации основы
- [`fab30c6b`](https://github.com/D1MANYCH/dnd-app/commit/fab30c6b) fix(алхимия): на ПК нет пустой полосы под котлом, плашка броска не закрывает кнопки
- [`1b417e5a`](https://github.com/D1MANYCH/dnd-app/commit/1b417e5a) v6.1.0: feat(лист): единый лист, мастер на готовом персонаже, шаг «Числа и владения», разбор КД, временные хиты

**Файлы (40):**

- `app-combat.js` +445 −1313
- `style.css` +140 −1578
- `docs/map.md` +573 −585
- `index.html` +172 −901
- `tests/headless.js` +783 −223
- `app-creator.js` +472 −141
- `app-hp.js` +22 −290
- `app-settings.js` +4 −146
- `app-progress.js` +13 −111
- `docs/RELEASES.md` +115 −6
- `app-core.js` +14 −106
- `app-sheet2.js` +82 −36
- `app-asi.js` +53 −56
- `sw.js` +33 −33
- `app-help.js` +13 −42
- `app-builds.js` +16 −33
- `app-sync.js` +26 −6
- `app-ui.js` +7 −21
- `data.js` +25 −1
- `rules.js` +23 −1
- `version.js` +22 −2
- `character-builds.js` +6 −16
- `app-conditions.js` +13 −7
- `app-desktop.js` +6 −13
- `app-spells.js` +16 −3
- `CHANGELOG.md` +18 −1
- `app-inventory.js` +7 −11
- `app-craft-env.js` +7 −6
- `app-proficiencies.js` +4 −8
- `dev-verify-builds.js` +4 −8
- `app-notes.js` +5 −5
- `app-io.js` +0 −7
- `history-stack.js` +3 −3
- `app-migrate.js` +5 −0
- `docs/ARCHITECTURE.md` +2 −2
- `tests/headless-node.js` +3 −0
- `app-home.js` +1 −1
- `class-choices.js` +0 −2
- `start-equip-2014.js` +0 −2
- `tests/runner.html` +2 −0

</details>

<a id="v6.0.4"></a>
## v6.0.4 — 22 декабря 2026

🐛 Персонаж изменён на двух устройствах — остаётся версия с более поздней датой изменения, копия «Имя (с устройства)» больше не создаётся. При одинаковых датах остаются обе версии.

🐛 Прежняя версия сохраняется в резервной копии с пометкой «конфликт версий»: хранится 5 последних, ручные и ежедневные копии они не вытесняют.

🐛 Персонаж, принятый с другого устройства при открытом листе, больше не считается изменённым здесь — из-за этого появлялись лишние копии.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3496228b...e46b46cf) · 11 файлов, +234 −100

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`fd6494f4`](https://github.com/D1MANYCH/dnd-app/commit/fd6494f4) chore(tools): bump-version.js делит многострочный текст на пункты списка изменений
- [`e46b46cf`](https://github.com/D1MANYCH/dnd-app/commit/e46b46cf) v6.0.4: fix(синхронизация): при правках на двух устройствах остаётся более новая версия персонажа

**Файлы (11):**

- `index.html` +60 −60
- `tests/headless.js` +52 −0
- `docs/RELEASES.md` +38 −6
- `app-sync.js` +26 −6
- `tools/bump-version.js` +16 −8
- `app-backup.js` +10 −5
- `version.js` +12 −2
- `sw.js` +6 −6
- `docs/map.md` +5 −5
- `CHANGELOG.md` +8 −1
- `.claude/agents/releaser.md` +1 −1

</details>

<a id="v6.0.3"></a>
## v6.0.3 — 22 декабря 2026

🐛 Лист персонажа: состояния, истощение, временные эффекты, травмы и сопротивления к урону снова можно менять. В новом листе эти разделы были скрыты.

🐛 Кнопка «Изменить» в блоке «Состояния» («Бой» и правая панель) открывает окно «Состояния и эффекты» со всеми четырьмя разделами. Раньше там был только список активных.

🐛 Счётчик в блоке «Состояния» учитывает и временные эффекты.

🐛 Окно состояний закрывается по Escape и кнопке «Назад».

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/66b04012...3496228b) · 11 файлов, +417 −324

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`2e79f529`](https://github.com/D1MANYCH/dnd-app/commit/2e79f529) fix(changelog): список изменений v6.0.2 разбит на отдельные пункты
- [`3496228b`](https://github.com/D1MANYCH/dnd-app/commit/3496228b) v6.0.3: fix(лист): выбор состояний, эффектов, травм и сопротивлений на новом листе

**Файлы (11):**

- `docs/map.md` +147 −147
- `index.html` +130 −122
- `docs/RELEASES.md` +51 −10
- `style.css` +22 −14
- `sw.js` +13 −13
- `app-combat.js` +17 −7
- `version.js` +17 −3
- `CHANGELOG.md` +13 −5
- `app-sheet2.js` +4 −1
- `history-stack.js` +2 −1
- `app-help.js` +1 −1

</details>

<a id="v6.0.2"></a>
## v6.0.2 — 22 декабря 2026

🐛 Переходы между экранами: старый экран скрывается сразу, новый проявляется за 240 мс. Раньше оба были видны одновременно и накладывались друг на друга.

🐛 Вкладки листа появляются целиком за 200 мс. Блоки и строки списков больше не выезжают по отдельности с задержкой.

🐛 Формы на весь экран (заклинание, предмет, оружие, запись и другие): при открытии сквозь форму не виден лист, при закрытии лист плавно проявляется.

🐛 Справка: раздел появляется целиком.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e53eb336...66b04012) · 10 файлов, +327 −458

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`66b04012`](https://github.com/D1MANYCH/dnd-app/commit/66b04012) v6.0.2: fix(вид): переходы между экранами и вкладками без наложения кадров

**Файлы (10):**

- `docs/map.md` +135 −135
- `style.css` +25 −184
- `index.html` +61 −62
- `app-core.js` +40 −57
- `docs/RELEASES.md` +36 −6
- `sw.js` +8 −8
- `version.js` +10 −2
- `CHANGELOG.md` +9 −1
- `history-stack.js` +2 −2
- `app-sheet2.js` +1 −1

</details>

<a id="v6.0.1"></a>
## v6.0.1 — 22 декабря 2026

🐛 Исправления 6.0.0. Окно обновления на телефоне: кнопка «Понятно» всегда на экране, прокручивается только список изменений. «Характеристики» на телефоне получили свой фон, раньше он совпадал с «Главной». Настройки алхимии: подписи сложности не налезают друг на друга и на котёл. Синхронизация: обновление приложения и открытие листа больше не создают дублей персонажа, удалённый персонаж не возвращается, вместе с персонажами передаются части пакетов хоумбрю. Импорт и копии: персонажи без класса не теряются, восстановление после сбоя загрузки сохраняется, копия только из заклинаний и пакетов восстанавливается. Ремесло: урон и «Отравлен» от опасных зон идут в лист, возврат сырья — в монеты, починка набора стоит 25 зм и 1 день, партия без рецепта даёт столько проб, на сколько взяты травы, неоплаченное зелье ждёт среди проб, «Стартовая сумка» добавляется к имеющейся. «Готика»: «Акцент по классу» действует сразу, добавлен акцент «Киноварь», повышен контраст мелких подписей.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b0c278ba...e53eb336) · 26 файлов, +1018 −368

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`9f1a509f`](https://github.com/D1MANYCH/dnd-app/commit/9f1a509f) chore(claude): удалена команда carry — дубль глобальной
- [`e53eb336`](https://github.com/D1MANYCH/dnd-app/commit/e53eb336) v6.0.1: fix(приложение): окно обновления на телефоне, фон «Характеристик», синхронизация, копии и ремесло

**Файлы (26):**

- `docs/map.md` +113 −113
- `app-sync.js` +179 −30
- `app-craft.js` +152 −48
- `tests/headless.js` +177 −1
- `index.html` +64 −62
- `app-io.js` +85 −18
- `docs/RELEASES.md` +54 −10
- `app-core.js` +35 −5
- `style.css` +30 −9
- `sw.js` +18 −18
- `crafting-rules.js` +22 −5
- `.claude/commands/carry.md` +0 −23
- `app-settings.js` +16 −7
- `tests/craft-cases.js` +19 −0
- `version.js` +11 −3
- `app-craft.css` +7 −3
- `app-backup.js` +7 −2
- `app-craft-env.js` +7 −2
- `app-home.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-migrate.js` +6 −0
- `app-combat.js` +1 −3
- `app-ui.js` +4 −0
- `privacy.html` +1 −1
- `assets/got/room-stats-d.webp` +0 −0
- `assets/got/room-stats-l.webp` +0 −0

</details>

<a id="v6.0.0"></a>
## v6.0.0 — 21 декабря 2026

✨ Новое оформление «Готика» стало оформлением по умолчанию: шрифт Old Standard TT, палитры тёмной и светлой темы, вместо космоса на фоне — гравюры комнат по разделам (главный экран, Лист, Бой, Магия, Записи, Отряд, Справочник), для ПК отдельные кадры 16:9. В списке персонажей — гравюры классов; медальоны классов, характеристик и школ; гравюры быстрых слотов; кубики цвета слоновой кости. «Космос» можно выбрать в «Настройках оформления». «Отдых» стал вкладкой листа вместо отдельного экрана. «Изменить» на листе открывает мастер «Изменить персонажа» на первом незаполненном шаге.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c3c9cc36...b0c278ba) · 237 файлов, +1558 −385

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`b874fa93`](https://github.com/D1MANYCH/dnd-app/commit/b874fa93) chore(claude): список файлов перенесён из CLAUDE.md в .claude/rules/code.md, разделы о выпуске и процедурах сжаты
- [`b0c278ba`](https://github.com/D1MANYCH/dnd-app/commit/b0c278ba) v6.0.0: feat(вид): оформление «Готика» по умолчанию, вкладка «Отдых», «Изменить» через мастер

**Файлы (237):**

- `style.css` +878 −0
- `docs/map.md` +222 −215
- `index.html` +126 −113
- `docs/RELEASES.md` +69 −5
- `app-settings.js` +72 −1
- `app-craft.css` +49 −1
- `app-creator.js` +38 −2
- `sw.js` +24 −16
- `app-core.js` +23 −4
- `CLAUDE.md` +6 −14
- `version.js` +11 −3
- `app-dice.js` +8 −1
- `.claude/rules/code.md` +8 −0
- `app-hp.js` +4 −3
- `CHANGELOG.md` +6 −1
- `app-ui.js` +3 −1
- `assets/got/ico/NOTICE.txt` +4 −0
- `app-craft.js` +2 −1
- `app-combat.js` +1 −1
- `app-sheet2.js` +1 −1
- `icons.js` +1 −1
- `tools/check-invariant.js` +1 −1
- `vendor/fonts/OFL.txt` +1 −0
- `assets/craft/fon-kniga-l.webp` +0 −0
- `assets/craft/fon-kniga-pk-l.webp` +0 −0
- `assets/craft/fon-kniga-pk.webp` +0 −0
- `assets/craft/fon-kniga.webp` +0 −0
- `assets/craft/fon-les-l.webp` +0 −0
- `assets/craft/fon-les-pk-l.webp` +0 −0
- `assets/craft/fon-pk-l.webp` +0 −0
- `assets/craft/fon-sumka-l.webp` +0 −0
- `assets/craft/fon-sumka-pk-l.webp` +0 −0
- `assets/craft/fon-tel-l.webp` +0 −0
- `assets/got/bg-d4.webp` +0 −0
- `assets/got/bg-l8.webp` +0 −0
- `assets/got/cls/artificer-l.webp` +0 −0
- `assets/got/cls/artificer.webp` +0 −0
- `assets/got/cls/barbarian-l.webp` +0 −0
- `assets/got/cls/barbarian.webp` +0 −0
- `assets/got/cls/bard-l.webp` +0 −0
- …и ещё 197 файлов — см. полный патч

</details>

<a id="v5.22.5"></a>
## v5.22.5 — 17 декабря 2026

🐛 ремесло: котёл алхимии на телефонах и планшетах работает в облегчённом режиме — холст не выше 2× плотности экрана, огонь и жидкость в 1×, до 30 кадров/с, без размытых теней у частиц; на ПК без изменений. Пунктир пути теперь показан для всех ингредиентов на любой сложности, без требования мода и экспертизы

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2868225f...c3c9cc36) · 10 файлов, +144 −103

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c3c9cc36`](https://github.com/D1MANYCH/dnd-app/commit/c3c9cc36) v5.22.5: fix(ремесло): облегчённый котёл алхимии на телефонах и планшетах, пунктир пути для всех ингредиентов

**Файлы (10):**

- `index.html` +60 −60
- `docs/RELEASES.md` +32 −5
- `app-craft.js` +19 −16
- `version.js` +11 −3
- `sw.js` +6 −6
- `docs/map.md` +5 −5
- `CHANGELOG.md` +6 −1
- `crafting-rules.js` +2 −4
- `tests/craft-cases.js` +2 −2
- `tools/typo-baseline.json` +1 −1

</details>

<a id="v5.22.4"></a>
## v5.22.4 — 13 декабря 2026

🐛 Правая панель на ПК: из полоски значков убрана кнопка «« », которая дублировала кнопку «« Панель» в верхней строке. Панель разворачивается и сворачивается кнопкой «« Панель», а также кликом по значкам полоски.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a93a147d...2868225f) · 8 файлов, +117 −80

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2868225f`](https://github.com/D1MANYCH/dnd-app/commit/2868225f) v5.22.4: fix(вид): правая панель на ПК — убрана дублирующая кнопка «« » из полоски значков

**Файлы (8):**

- `index.html` +60 −60
- `docs/RELEASES.md` +31 −5
- `sw.js` +6 −6
- `version.js` +10 −2
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `app-desktop.js` +0 −1
- `style.css` +0 −1

</details>

<a id="v5.22.3"></a>
## v5.22.3 — 13 декабря 2026

🐛 Ремесло: картинки остальных 26 катализаторов перерисованы гравюрой в стиле трав, 576 px вместо 192 — теперь все 37 в одном стиле. Сумка: длинные имена («Ноготь облачного великана», «Ноготь штормового великана») показываются целиком в три строки, метка «катализатор» / «сушёная» / «отборная» стоит сразу под именем, срок свежести — внизу плитки.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4a84120f...a93a147d) · 34 файлов, +145 −82

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`a93a147d`](https://github.com/D1MANYCH/dnd-app/commit/a93a147d) v5.22.3: fix(ремесло): картинки 26 катализаторов в стиле трав, длинные имена в сумке целиком

**Файлы (34):**

- `index.html` +60 −60
- `docs/RELEASES.md` +58 −8
- `sw.js` +6 −6
- `version.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-craft.css` +3 −3
- `app-craft-env.js` +1 −1
- `docs/map.md` +1 −1
- `assets/craft/ig/28.webp` +0 −0
- `assets/craft/ig/29.webp` +0 −0
- `assets/craft/ig/33.webp` +0 −0
- `assets/craft/ig/34.webp` +0 −0
- `assets/craft/ig/35.webp` +0 −0
- `assets/craft/ig/36.webp` +0 −0
- `assets/craft/ig/37.webp` +0 −0
- `assets/craft/ig/41.webp` +0 −0
- `assets/craft/ig/42.webp` +0 −0
- `assets/craft/ig/43.webp` +0 −0
- `assets/craft/ig/44.webp` +0 −0
- `assets/craft/ig/45.webp` +0 −0
- `assets/craft/ig/46.webp` +0 −0
- `assets/craft/ig/48.webp` +0 −0
- `assets/craft/ig/49.webp` +0 −0
- `assets/craft/ig/50.webp` +0 −0
- `assets/craft/ig/51.webp` +0 −0
- `assets/craft/ig/52.webp` +0 −0
- `assets/craft/ig/54.webp` +0 −0
- `assets/craft/ig/55.webp` +0 −0
- `assets/craft/ig/58.webp` +0 −0
- `assets/craft/ig/59.webp` +0 −0
- `assets/craft/ig/61.webp` +0 −0
- `assets/craft/ig/62.webp` +0 −0
- `assets/craft/ig/63.webp` +0 −0
- `assets/craft/ig/64.webp` +0 −0

</details>

<a id="v5.22.2"></a>
## v5.22.2 — 13 декабря 2026

🐛 Правки вида на телефоне и ПК. Настройки: активный вариант в переключателях выделяется без смены ширины, «Показать заново» вместо «Показать обучение заново», варианты из трёх пунктов встают во всю ширину. Меню записей непрозрачное и не уходит за левый край экрана. Справочник: «✕ К персонажу» только в глубине, на корне его заменяет «← Назад». Алхимия на телефоне: рецепт выбирается шторкой снизу, высота экрана учитывает масштаб шрифта, на низком экране полка в один ряд, «← Назад» внутри вкладок ведёт к котлу, переделано меню настроек Окрестностей, катализаторы в Книге показаны картинками, «Стартовая сумка» со строчной. Картинки ремесла пересохранены в лучшем качестве. ПК: подпись класса в левом меню в одну строку — линия под ней на одной высоте с шапкой; убрана лишняя кнопка «Свернуть »» в правой панели, осталась «Панель »».

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/12beefdb...4a84120f) · 98 файлов, +356 −239

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4a84120f`](https://github.com/D1MANYCH/dnd-app/commit/4a84120f) v5.22.2: fix(вид): правки вида на телефоне и ПК — настройки, записи, справочник, алхимия, левое меню и правая панель

**Файлы (98):**

- `docs/map.md` +100 −100
- `index.html` +61 −61
- `docs/RELEASES.md` +65 −39
- `app-craft.css` +52 −12
- `app-craft.js` +42 −6
- `sw.js` +10 −10
- `version.js` +10 −2
- `style.css` +6 −4
- `CHANGELOG.md` +6 −1
- `app-desktop.js` +0 −3
- `app-wiki.js` +2 −1
- `app-notes.js` +2 −0
- `assets/craft/fon-les-pk.webp` +0 −0
- `assets/craft/fon-les.webp` +0 −0
- `assets/craft/fon-pk.webp` +0 −0
- `assets/craft/fon-sumka-pk.webp` +0 −0
- `assets/craft/fon-sumka.webp` +0 −0
- `assets/craft/fon-tel.webp` +0 −0
- `assets/craft/ig/01.webp` +0 −0
- `assets/craft/ig/02.webp` +0 −0
- `assets/craft/ig/03.webp` +0 −0
- `assets/craft/ig/04.webp` +0 −0
- `assets/craft/ig/05.webp` +0 −0
- `assets/craft/ig/06.webp` +0 −0
- `assets/craft/ig/07.webp` +0 −0
- `assets/craft/ig/08.webp` +0 −0
- `assets/craft/ig/09.webp` +0 −0
- `assets/craft/ig/10.webp` +0 −0
- `assets/craft/ig/11.webp` +0 −0
- `assets/craft/ig/12.webp` +0 −0
- `assets/craft/ig/13.webp` +0 −0
- `assets/craft/ig/14.webp` +0 −0
- `assets/craft/ig/15.webp` +0 −0
- `assets/craft/ig/16.webp` +0 −0
- `assets/craft/ig/17.webp` +0 −0
- `assets/craft/ig/18.webp` +0 −0
- `assets/craft/ig/19.webp` +0 −0
- `assets/craft/ig/20.webp` +0 −0
- `assets/craft/ig/21.webp` +0 −0
- `assets/craft/ig/22.webp` +0 −0
- …и ещё 58 файлов — см. полный патч

</details>

<a id="v5.22.1"></a>
## v5.22.1 — 13 декабря 2026

🐛 Ремесло: переходы между вкладками алхимии (Книга, Настройки, Окрестности, Сумка) — открытие вкладки закрывает предыдущую; раньше прошлая вкладка оставалась на экране заблокированной и не отвечала на нажатия.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5961018b...12beefdb) · 8 файлов, +170 −87

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`12beefdb`](https://github.com/D1MANYCH/dnd-app/commit/12beefdb) v5.22.1: fix(ремесло): переходы между вкладками алхимии закрывают предыдущую вкладку

**Файлы (8):**

- `index.html` +60 −60
- `docs/RELEASES.md` +68 −9
- `app-craft.js` +10 −4
- `sw.js` +6 −6
- `version.js` +10 −2
- `docs/map.md` +5 −5
- `CHANGELOG.md` +6 −1
- `app-craft-env.js` +5 −0

</details>

<a id="v5.22.0"></a>
## v5.22.0 — 13 декабря 2026

✨ Ремесло открыто всем: пункт «Ремесло» в боковом меню виден без ?craft=1. У 37 катализаторов появились картинки (Сумка, рынок, тропа, справочник ингредиентов). Места троп получили 40 своих картинок — по одной на каждое название места, в одной тропе картинки не повторяются. При первом открытии Ремесла картинки докачиваются в кэш для работы без сети (кроме режима экономии трафика). В светлой теме экран Ремесла остаётся тёмным: заголовки и шапка больше не сливаются с фоном.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a57c9d66...5961018b) · 102 файлов, +458 −103

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`5961018b`](https://github.com/D1MANYCH/dnd-app/commit/5961018b) v5.22.0: feat(ремесло): Ремесло открыто всем, картинки катализаторов и мест троп, офлайн-докачка, тёмный экран в светлой теме

**Файлы (102):**

- `index.html` +61 −61
- `docs/alch-sheets.md` +111 −0
- `docs/alch-prompts.md` +103 −0
- `docs/RELEASES.md` +67 −6
- `docs/alch-images-brief.md` +54 −0
- `app-craft-env.js` +9 −10
- `app-craft.js` +17 −2
- `sw.js` +8 −8
- `docs/map.md` +7 −7
- `version.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-core.js` +0 −6
- `app-craft.css` +5 −0
- `assets/craft/ig/28.webp` +0 −0
- `assets/craft/ig/29.webp` +0 −0
- `assets/craft/ig/30.webp` +0 −0
- `assets/craft/ig/31.webp` +0 −0
- `assets/craft/ig/32.webp` +0 −0
- `assets/craft/ig/33.webp` +0 −0
- `assets/craft/ig/34.webp` +0 −0
- `assets/craft/ig/35.webp` +0 −0
- `assets/craft/ig/36.webp` +0 −0
- `assets/craft/ig/37.webp` +0 −0
- `assets/craft/ig/38.webp` +0 −0
- `assets/craft/ig/39.webp` +0 −0
- `assets/craft/ig/40.webp` +0 −0
- `assets/craft/ig/41.webp` +0 −0
- `assets/craft/ig/42.webp` +0 −0
- `assets/craft/ig/43.webp` +0 −0
- `assets/craft/ig/44.webp` +0 −0
- `assets/craft/ig/45.webp` +0 −0
- `assets/craft/ig/46.webp` +0 −0
- `assets/craft/ig/47.webp` +0 −0
- `assets/craft/ig/48.webp` +0 −0
- `assets/craft/ig/49.webp` +0 −0
- `assets/craft/ig/50.webp` +0 −0
- `assets/craft/ig/51.webp` +0 −0
- `assets/craft/ig/52.webp` +0 −0
- `assets/craft/ig/53.webp` +0 −0
- `assets/craft/ig/54.webp` +0 −0
- …и ещё 62 файлов — см. полный патч

</details>

<a id="v5.21.1"></a>
## v5.21.1 — 13 декабря 2026

🐛 Ремесло (скрытый выпуск ?craft=1): по итогам слепого теста — хаб перерисовывается после сохранения, нумерация «День N+1» везде, подсказка у сложности «Лёгкий» (травы не портятся), одинаковые травы в Сумке склеиваются, тап-цели не меньше 44 px и заголовок настроек на ширине 360, итог порчи трав выводится на экране результата долгого отдыха.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/73ca2bfe...a57c9d66) · 13 файлов, +157 −101

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`3100da97`](https://github.com/D1MANYCH/dnd-app/commit/3100da97) fix(ci): pages копирует app-craft.css в _site
- [`72ce675e`](https://github.com/D1MANYCH/dnd-app/commit/72ce675e) v5.21.1: fix(ремесло): правки по итогам слепого теста — перерисовка хаба, нумерация дней, подсказка «Лёгкий», склейка трав, тап-цели 44 px, итог порчи трав после долгого отдыха
- [`a57c9d66`](https://github.com/D1MANYCH/dnd-app/commit/a57c9d66) v5.21.1: fix(sw): обновлён хэш app-craft.js в FILE_HASHES

**Файлы (13):**

- `index.html` +60 −60
- `docs/RELEASES.md` +39 −8
- `sw.js` +10 −10
- `app-craft-env.js` +9 −7
- `docs/map.md` +7 −7
- `version.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-craft.css` +5 −1
- `app-hp.js` +5 −0
- `crafting-rules.js` +2 −2
- `app-craft.js` +2 −1
- `.github/workflows/pages.yml` +1 −1
- `tests/craft-cases.js` +1 −1

</details>

<a id="v5.21.0"></a>
## v5.21.0 — 13 декабря 2026

✨ Алхимия (скрытый выпуск, открывается по адресу с ?craft=1): вкладка «Ремесло» в боковом меню, котёл с мини-игрой варки, Сумка трав и Книга рецептов хранятся в персонаже (схема 58); долгий отдых старит травы на 1 день, в режиме «В пути» — бросок сбора; встреча на сборе трав добавляет существ в трекер боя. В справочник предметов добавлены «Эликсир здоровья», «Зелье неуязвимости», «Зелье долголетия», «Любовное зелье».

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b0be653a...73ca2bfe) · 73 файлов, +6083 −190

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`73ca2bfe`](https://github.com/D1MANYCH/dnd-app/commit/73ca2bfe) v5.21.0: feat(алхимия): скрытый выпуск «Ремесло» (?craft=1) — котёл с мини-игрой варки, Сумка трав и Книга рецептов в персонаже (схема 58), старение трав при долгом отдыхе, бросок сбора в режиме «В пути», новые зелья в справочнике

**Файлы (73):**

- `app-craft.js` +2326 −0
- `app-craft.css` +914 −0
- `crafting-rules.js` +814 −0
- `app-craft-env.js` +802 −0
- `tests/craft-cases.js` +505 −0
- `crafting-data.js` +242 −0
- `docs/map.md` +119 −102
- `index.html` +87 −56
- `docs/RELEASES.md` +71 −11
- `app-core.js` +37 −3
- `app-party.js` +40 −0
- `sw.js` +21 −11
- `style.css` +30 −1
- `app-hp.js` +17 −0
- `tests/headless.js` +15 −0
- `version.js` +11 −3
- `.claude/launch.json` +7 −0
- `CHANGELOG.md` +6 −1
- `app-migrate.js` +5 −0
- `magic-items.js` +4 −0
- `data.js` +2 −1
- `tests/headless-node.js` +3 −0
- `tests/runner.html` +3 −0
- `tools/check-invariant.js` +2 −1
- `assets/craft/fon-les-pk.webp` +0 −0
- `assets/craft/fon-les.webp` +0 −0
- `assets/craft/fon-pk.webp` +0 −0
- `assets/craft/fon-sumka-pk.webp` +0 −0
- `assets/craft/fon-sumka.webp` +0 −0
- `assets/craft/fon-tel.webp` +0 −0
- `assets/craft/ig/01.webp` +0 −0
- `assets/craft/ig/02.webp` +0 −0
- `assets/craft/ig/03.webp` +0 −0
- `assets/craft/ig/04.webp` +0 −0
- `assets/craft/ig/05.webp` +0 −0
- `assets/craft/ig/06.webp` +0 −0
- `assets/craft/ig/07.webp` +0 −0
- `assets/craft/ig/08.webp` +0 −0
- `assets/craft/ig/09.webp` +0 −0
- `assets/craft/ig/10.webp` +0 −0
- …и ещё 33 файлов — см. полный патч

</details>

<a id="v5.20.8"></a>
## v5.20.8 — 9 декабря 2026

🐛 Заметки: у записей длиннее 200 символов под превью появилась кнопка «Показать полностью» — полный текст с переносами строк открывается без перехода в редактирование, «Свернуть» возвращает превью.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3975bf4b...b0be653a) · 15 файлов, +224 −127

<details><summary>Коммиты и файлы</summary>

**Коммиты (4):**

- [`354b854b`](https://github.com/D1MANYCH/dnd-app/commit/354b854b) chore(релиз): /preflight повторяет быстрые проверки CI — синтаксис, темы, типографика
- [`2b11f324`](https://github.com/D1MANYCH/dnd-app/commit/2b11f324) chore(claude): правила кода, хуков и релиза вынесены в .claude/rules с загрузкой по путям; CLAUDE.md без повторов
- [`76b7e87b`](https://github.com/D1MANYCH/dnd-app/commit/76b7e87b) chore(ci): Bump anthropics/claude-code-action (#10)
- [`b0be653a`](https://github.com/D1MANYCH/dnd-app/commit/b0be653a) v5.20.8: fix(заметки): кнопка «Показать полностью» у длинных записей — полный текст с переносами строк без перехода в редактирование

**Файлы (15):**

- `index.html` +56 −56
- `docs/RELEASES.md` +42 −5
- `CLAUDE.md` +10 −29
- `docs/map.md` +16 −16
- `app-notes.js` +26 −5
- `.claude/rules/release.md` +20 −0
- `.claude/rules/code.md` +17 −0
- `version.js` +11 −3
- `sw.js` +6 −6
- `.claude/commands/preflight.md` +7 −4
- `CHANGELOG.md` +6 −1
- `.claude/agents/releaser.md` +3 −1
- `.github/workflows/claude-code-review.yml` +1 −1
- `style.css` +2 −0
- `.gitignore` +1 −0

</details>

<a id="v5.20.7"></a>
## v5.20.7 — 3 декабря 2026

🐛 правки по аудиту ВИЗ-3 — шапка листа и сводка переносятся вместо обрезки; плашка «Требуется настройка» на ПК занимает всю ширину вкладки; свёрнутая полоса ячеек на ≤640 px (кнопки 22 px) влезает в экран; «Отношение» у NPC по умолчанию «нейтральный»; «·» склеен неразрывными пробелами с обеих сторон (окно оружия, каталоги, партия, строки «Осталось выбрать»); заголовки «План: …» и раздела справочника без дублирования крошек; подписи «Класс доспеха (авто-расчёт)», «Условия и статусы», «Временные эффекты», «Закрепить»; описание билда «Берсерк-метатель» — черта «Таверный буян»; метки у метки списка магпредметов и кнопки разблокировки контрастнее.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4c2332eb...3975bf4b) · 15 файлов, +270 −208

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3975bf4b`](https://github.com/D1MANYCH/dnd-app/commit/3975bf4b) v5.20.7: fix(визуал): правки по аудиту ВИЗ-3 — шапка листа и сводка переносятся вместо обрезки; плашка «Требуется настройка» на ПК на всю ширину; свёрнутая полоса ячеек ≤640 px влезает в экран; «Отношение» у NPC по умолчанию «нейтральный»; неразрывные пробелы у «·»; заголовки «План: …» и справочника без дублирования крошек; подписи и контраст меток

**Файлы (15):**

- `docs/map.md` +97 −97
- `index.html` +60 −60
- `docs/RELEASES.md` +38 −5
- `sw.js` +13 −13
- `style.css` +20 −4
- `app-inventory.js` +7 −7
- `app-progress.js` +7 −7
- `version.js` +10 −2
- `app-combat.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-party.js` +3 −3
- `app-creator.js` +2 −2
- `app-builds.js` +1 −1
- `app-help.js` +1 −1
- `character-builds.js` +1 −1

</details>

<a id="v5.20.6"></a>
## v5.20.6 — 3 декабря 2026

🐛 неразрывные пробелы в новых строках v5.20.5 — подпись перегруза слотов, тост «Скачать копию», предупреждение о школе заклинаний; починка красного CI предыдущего выпуска

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/295cab4e...4c2332eb) · 10 файлов, +290 −249

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4c2332eb`](https://github.com/D1MANYCH/dnd-app/commit/4c2332eb) v5.20.6: fix(типографика): неразрывные пробелы в новых строках v5.20.5 — починка красного CI предыдущего выпуска

**Файлы (10):**

- `version.js` +10 −173
- `changelog-data.js` +171 −0
- `index.html` +56 −56
- `docs/RELEASES.md` +33 −5
- `sw.js` +8 −8
- `CHANGELOG.md` +6 −1
- `docs/map.md` +3 −3
- `app-inventory.js` +1 −1
- `app-io.js` +1 −1
- `app-spells.js` +1 −1

</details>

<a id="v5.20.5"></a>
## v5.20.5 — 3 декабря 2026

🐛 правки по плейтесту №7 — мастер: панели снаряжения перерисовываются на листе, «Заклинания класса» в списке недоделанного, пометка «не закончен» у героя; заклинания: лимит заговоров виден на кнопке, предупреждение о школе у Мистического ловкача/рыцаря 2014, счётчик подготовки и черты обновляются сразу; ресурсы: короткий отдых восстанавливает ресурсы «за ход», инструмент «Ученика войны» выбирается в потоке уровня, у приёмов Боевого мастера показана СЛ, кость ресурса задаёт кость в окне бросков; пояснение перегруза слотов, тост после «Скачать копию», подсказка пакетов хоумбрю; Акидная стрела/Дальний свет — единицы фт в 2024-тексте

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9a013ef6...295cab4e) · 22 файлов, +250 −122

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`295cab4e`](https://github.com/D1MANYCH/dnd-app/commit/295cab4e) v5.20.5: fix(лист): правки по плейтесту №7 — мастер, заклинания, ресурсы, перегруз слотов, тост «Скачать копию», подсказка пакетов хоумбрю; Акидная стрела/Дальний свет — единицы фт в 2024-тексте

**Файлы (22):**

- `index.html` +56 −56
- `docs/RELEASES.md` +45 −5
- `docs/map.md` +21 −21
- `sw.js` +20 −20
- `app-spells.js` +36 −1
- `class-choices.js` +12 −0
- `version.js` +10 −2
- `app-combat.js` +8 −0
- `app-creator.js` +6 −2
- `app-ui.js` +5 −3
- `CHANGELOG.md` +6 −1
- `data-2024.js` +6 −1
- `subclass-choices-data.js` +6 −1
- `spells.js` +3 −3
- `app-home.js` +2 −1
- `app-inventory.js` +2 −1
- `app-dice.js` +1 −1
- `app-settings.js` +1 −1
- `app-sheet2.js` +1 −1
- `vendor/dice-box/Dice.js` +1 −1
- `app-core.js` +1 −0
- `app-io.js` +1 −0

</details>

<a id="v5.20.4"></a>
## v5.20.4 — 3 декабря 2026

🐛 Чудотворец (Жрец 2024) и Заклинатель (Друид 2024) — +мод. Мудрости (мин. +1) к Магии и Религии / Магии и Природе на листе и в PDF, +1 заговор сверх таблицы; 2014 — +1 к лимиту заговоров у Домена природы, Круга земли (2 ур.) и Школы иллюзии (2 ур.); Домен света 2014 получает «Свет» вне лимита; заранее выбранное заклинание домена становится заклинанием подкласса и не занимает слот, а при смене подкласса возвращается в свои

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2652f488...9a013ef6) · 11 файлов, +256 −87

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9a013ef6`](https://github.com/D1MANYCH/dnd-app/commit/9a013ef6) v5.20.4: fix(заклинания): Чудотворец и Заклинатель 2024 — бонус Мудрости к Магии/Религии/Природе и +1 заговор; 2014 — +1 заговор у Домена природы, Круга земли, Школы иллюзии; «Свет» для Домена света; заклинания домена не занимают слот

**Файлы (11):**

- `index.html` +56 −56
- `tests/headless.js` +83 −0
- `app-spells.js` +39 −5
- `docs/RELEASES.md` +34 −5
- `docs/map.md` +9 −9
- `sw.js` +8 −8
- `version.js` +10 −2
- `rules.js` +9 −1
- `CHANGELOG.md` +6 −1
- `app-creator.js` +1 −0
- `app-pdf.js` +1 −0

</details>

<a id="v5.20.3"></a>
## v5.20.3 — 3 декабря 2026

🐛 Визуальные правки по результатам аудита ВИЗ-1: тосты не переполняют экран и не дублируются подряд, счётчик «N/M» в панели подготовки не рвётся на узком экране, у чипа «Вдохновение» в светлой теме ослаблена непрозрачность, трек слайдера размера шрифта контрастнее (≈3,6:1), подписи «Назад» и кнопки внимания без переноса, подпись персонажа в боковой панели переносится, в окне отдыха при 0 ХП текст «0 ХП — выберите кости».

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3336ec17...2652f488) · 10 файлов, +214 −164

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2652f488`](https://github.com/D1MANYCH/dnd-app/commit/2652f488) v5.20.3: fix(визуал): правки по аудиту ВИЗ-1 — тосты не переполняют экран и не дублируются, счётчик «N/M» подготовки не рвётся, контраст трека слайдера и чипа «Вдохновение», переносы подписей, текст «0 ХП — выберите кости» в окне отдыха

**Файлы (10):**

- `docs/map.md` +81 −81
- `index.html` +56 −56
- `docs/RELEASES.md` +33 −5
- `style.css` +12 −6
- `sw.js` +8 −8
- `version.js` +10 −2
- `app-spells.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-core.js` +3 −0
- `app-hp.js` +1 −1

</details>

<a id="v5.20.2"></a>
## v5.20.2 — 3 декабря 2026

🔧 Чистка CSS: из style.css удалены 45 неиспользуемых правил и 10 неиспользуемых селекторов в общих списках (−5,3 КБ), отчёт docs/css-usage-report.md пересчитан

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c72193b5...3336ec17) · 18 файлов, +203 −4018

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3336ec17`](https://github.com/D1MANYCH/dnd-app/commit/3336ec17) v5.20.2: chore(css): чистка CSS — удалены 45 неиспользуемых правил и 10 неиспользуемых селекторов в общих списках (−5,3 КБ), отчёт css-usage пересчитан

**Файлы (18):**

- `tests/style-kit.html` +0 −627
- `tests/style-flat-magic-battle-mockups.html` +0 −490
- `tests/style-flat-spells-list-mockups.html` +0 −459
- `tests/dice-ui-k2-k5.html` +0 −436
- `tests/dice-modal-mockups.html` +0 −379
- `tests/style-magic-anchored-mockups.html` +0 −359
- `tests/dice-ui-concepts.html` +0 −313
- `tests/style-disclosure-mockups.html` +0 −300
- `tests/style-8r2-mockups.html` +0 −263
- `docs/map.md` +79 −79
- `style.css` +4 −153
- `index.html` +56 −56
- `tools/check-session-size-hook.js` +0 −89
- `docs/RELEASES.md` +41 −5
- `version.js` +11 −3
- `sw.js` +5 −5
- `CHANGELOG.md` +6 −1
- `CLAUDE.md` +1 −1

</details>

<a id="v5.20.1"></a>
## v5.20.1 — 2 декабря 2026

🐛 мастер повышения уровня и окно выбора — изученный вариант (инфузия Изобретателя) снимается только через подтверждение «Заменить …?», снятый отмечен «будет заменено», в счётчике «замена: N»; невыполненный выбор сохраняется при закрытии окна и возвращается при открытии; кнопка «Применить» всегда видна; «Выбрать →» на шаге выборов ставит фокус; в итоге уровня мастера — умения подкласса, выбранного на этом уровне; в «Умениях» листа — выбранный боевой стиль («Боевой стиль: Защита»); у Монаха 2014 на 5 ур. — «Боевые искусства: 1к6»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9fd30329...c72193b5) · 12 файлов, +185 −94

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c72193b5`](https://github.com/D1MANYCH/dnd-app/commit/c72193b5) v5.20.1: fix(мастер): повышение уровня и окно выбора — замена изученного варианта (инфузия Изобретателя) через подтверждение, сохранение невыполненного выбора, кнопка «Применить» всегда видна, умения подкласса в итоге уровня, боевой стиль в «Умениях», у Монаха 2014 на 5 ур. «Боевые искусства: 1к6»

**Файлы (12):**

- `index.html` +56 −56
- `docs/RELEASES.md` +35 −5
- `class-choices.js` +27 −2
- `docs/map.md` +10 −10
- `sw.js` +10 −10
- `app-ui.js` +10 −4
- `app-creator.js` +11 −2
- `version.js` +10 −2
- `app-sheet2.js` +6 −1
- `CHANGELOG.md` +6 −1
- `style.css` +3 −0
- `data.js` +1 −1

</details>

<a id="v5.20.0"></a>
## v5.20.0 — 2 декабря 2026

✨ модификаторы предметов — новые виды эффектов в форме предмета: +N к спасброску одной характеристики (учитывается и в спасброске концентрации), +N к атаке и +N к урону оружием (любым, рукопашным или дальнобойным; к безоружному удару не применяются), +N фт к скорости (скорость не опускается ниже 0); подсказка спасброска в новом листе называет предмет

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/752406a8...9fd30329) · 11 файлов, +199 −97

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9fd30329`](https://github.com/D1MANYCH/dnd-app/commit/9fd30329) v5.20.0: feat(инвентарь): модификаторы предметов — +N к спасброску характеристики (в т.ч. концентрации), +N к атаке и урону оружием, +N фт к скорости; подсказка спасброска называет предмет

**Файлы (11):**

- `index.html` +56 −56
- `docs/RELEASES.md` +34 −5
- `rules.js` +26 −7
- `app-inventory.js` +24 −8
- `tests/headless.js` +23 −0
- `docs/map.md` +9 −9
- `sw.js` +8 −8
- `version.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-sheet2.js` +2 −1
- `app-conditions.js` +1 −0

</details>

<a id="v5.19.1"></a>
## v5.19.1 — 2 декабря 2026

🔧 Витрина: заново сняты скриншоты в README и manifest (лист, билды, гайд, заклинания, кубики, бой; десктоп 1440×900, телефон 390×844), обложка ссылки обновлена — 48 билдов и 782 заклинания вместо 36 и 706; размеры скриншотов в manifest.json исправлены на реальные

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/92c7d2d8...752406a8) · 18 файлов, +128 −79

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`752406a8`](https://github.com/D1MANYCH/dnd-app/commit/752406a8) v5.19.1: chore(витрина): заново сняты скриншоты в README и manifest, обложка ссылки — 48 билдов и 782 заклинания, размеры скриншотов в manifest.json исправлены на реальные

**Файлы (18):**

- `index.html` +56 −56
- `docs/RELEASES.md` +41 −5
- `manifest.json` +6 −6
- `version.js` +10 −2
- `sw.js` +5 −5
- `CHANGELOG.md` +6 −1
- `docs/screenshots/README.md` +3 −3
- `docs/map.md` +1 −1
- `assets/og-cover.png` +0 −0
- `docs/screenshots/01-character-sheet.webp` +0 −0
- `docs/screenshots/02-builds-picker.webp` +0 −0
- `docs/screenshots/03-build-guide.webp` +0 −0
- `docs/screenshots/04-spells.webp` +0 −0
- `docs/screenshots/05-dice.webp` +0 −0
- `docs/screenshots/06-combat.webp` +0 −0
- `docs/screenshots/m01-character-sheet.webp` +0 −0
- `docs/screenshots/m02-builds-picker.webp` +0 −0
- `docs/screenshots/m04-spells.webp` +0 −0

</details>

<a id="v5.19.0"></a>
## v5.19.0 — 2 декабря 2026

✨ свои навыки в выборе навыков — навыки пакетов хоумбрю в панелях расы, класса и предыстории (в том числе «Своя»), в черте «Одарённый» и «Дополнительных навыках» Коллегии знаний; повторно уже имеющийся свой навык не выбрать; свои навыки в PDF после стандартных; кнопка «Удалить из пакета» в форме своего навыка — у владеющих персонажей навык остаётся с пометкой «навыка нет в пакете»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0a9559c7...92c7d2d8) · 14 файлов, +236 −122

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`92c7d2d8`](https://github.com/D1MANYCH/dnd-app/commit/92c7d2d8) v5.19.0: feat(хоумбрю): свои навыки в выборе навыков — навыки пакетов хоумбрю в панелях расы, класса и предыстории, в черте «Одарённый» и «Дополнительных навыках» Коллегии знаний; свои навыки в PDF; кнопка «Удалить из пакета» в форме своего навыка

**Файлы (14):**

- `index.html` +56 −56
- `app-combat.js` +42 −24
- `docs/RELEASES.md` +37 −5
- `docs/map.md` +12 −12
- `sw.js` +11 −11
- `tests/headless.js` +22 −0
- `app-settings.js` +18 −0
- `app-pdf.js` +12 −1
- `version.js` +10 −2
- `class-choices.js` +4 −6
- `CHANGELOG.md` +6 −1
- `app-asi.js` +2 −3
- `subclass-choices-data.js` +3 −0
- `app-io.js` +1 −1

</details>

<a id="v5.18.1"></a>
## v5.18.1 — 2 декабря 2026

🐛 типографика строк травм и своих рас — неразрывные пробелы после коротких предлогов; в форме «Своя травма» кость таблицы пакета меньше диапазона существующей строки больше не стирает её диапазон — выводится предупреждение

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/eb2f30f1...0a9559c7) · 9 файлов, +154 −114

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0a9559c7`](https://github.com/D1MANYCH/dnd-app/commit/0a9559c7) v5.18.1: fix(типографика): неразрывные пробелы после коротких предлогов в строках травм и своих рас; форма «Своя травма» не стирает диапазон строки таблицы пакета, выводится предупреждение

**Файлы (9):**

- `index.html` +56 −56
- `app-conditions.js` +19 −19
- `app-settings.js` +19 −19
- `docs/RELEASES.md` +32 −5
- `sw.js` +7 −7
- `version.js` +10 −2
- `app-io.js` +4 −4
- `CHANGELOG.md` +6 −1
- `docs/map.md` +1 −1

</details>

<a id="v5.18.0"></a>
## v5.18.0 — 2 декабря 2026

✨ травмы и свои расы — блок «Травмы» рядом с состояниями: таблица длительных травм DMG 2014 (к20, 9 строк), бросок и выбор из таблицы, эффекты идут в расчёт (помеха на навык или проверку характеристики, на дальнобойные или рукопашные атаки, скорость −5 фт или вдвое, максимум хитов; гноящаяся рана — максимум хитов −1 за сутки, на 0 — смерть), «Вылечить»; травмы в пакетах хоумбрю (до 50, своя кость таблицы к4…к100 с диапазонами) и форма «Своя травма» с сохранением в пакет; свои расы персонажа — форма на экране «Хоумбрю», расы пакетов в списке расы с пометкой «(пакет отключён)», переименование расы в пакете переносит персонажей и билды; схема персонажа 57; цвет темы PWA #050a14

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ed4a38dd...eb2f30f1) · 17 файлов, +1103 −148

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`eb2f30f1`](https://github.com/D1MANYCH/dnd-app/commit/eb2f30f1) v5.18.0: feat(хоумбрю): травмы и свои расы — блок «Травмы» (длительные травмы DMG 2014, эффекты в расчёте), травмы в пакетах хоумбрю и форма «Своя травма», свои расы персонажа и расы пакетов в списке расы, схема персонажа 57, цвет темы PWA #050a14

**Файлы (17):**

- `app-conditions.js` +216 −0
- `tests/headless.js` +191 −0
- `app-io.js` +177 −11
- `app-settings.js` +183 −3
- `index.html` +64 −56
- `docs/map.md` +46 −46
- `rules.js` +74 −2
- `docs/RELEASES.md` +40 −5
- `app-combat.js` +30 −4
- `data.js` +30 −1
- `sw.js` +14 −14
- `version.js` +10 −2
- `app-migrate.js` +10 −0
- `style.css` +9 −0
- `CHANGELOG.md` +6 −1
- `app-inventory.js` +2 −2
- `manifest.json` +1 −1

</details>

<a id="v5.17.0"></a>
## v5.17.0 — 2 декабря 2026

✨ каталог готовых пакетов — вкладка «Каталог» на экране «Хоумбрю» (установка и обновление пакета в один клик, ссылки на заявку через GitHub и Telegram), два стартовых пакета; свои расы в пакетах хоумбрю (до 30: размер, скорость, тёмное зрение, прибавки и гибкие прибавки, навыки, языки, инструменты, владения, черта, особенности), расовые таблицы читаются по редакции персонажа

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c45577f1...ed4a38dd) · 24 файлов, +782 −270

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ed4a38dd`](https://github.com/D1MANYCH/dnd-app/commit/ed4a38dd) v5.17.0: feat(хоумбрю): каталог готовых пакетов — вкладка «Каталог» на экране «Хоумбрю», два стартовых пакета; свои расы в пакетах хоумбрю (до 30), расовые таблицы читаются по редакции персонажа

**Файлы (24):**

- `docs/map.md` +104 −104
- `app-io.js` +125 −3
- `index.html` +56 −56
- `app-combat.js` +19 −70
- `tools/gen-packs-index.js` +83 −0
- `tests/headless.js` +63 −0
- `data.js` +61 −0
- `app-settings.js` +55 −1
- `docs/RELEASES.md` +47 −5
- `.github/ISSUE_TEMPLATE/pack.yml` +44 −0
- `sw.js` +15 −13
- `packs/index.json` +26 −0
- `packs/vagrant-company.json` +26 −0
- `packs/small-wonders-2024.json` +18 −0
- `rules.js` +6 −6
- `version.js` +10 −2
- `CHANGELOG.md` +6 −1
- `tools/check-invariant.js` +7 −0
- `app-builds.js` +3 −3
- `app-creator.js` +2 −2
- `app-proficiencies.js` +2 −2
- `.github/workflows/pages.yml` +1 −1
- `style.css` +2 −0
- `tools/typo-baseline.json` +1 −1

</details>

<a id="v5.16.1"></a>
## v5.16.1 — 2 декабря 2026

🐛 Хоумбрю: свой класс персонажа с тем же именем, что у класса пакета, теперь перекрывает класс пакета и не помечается «(пакет отключён)»; переименование класса в пакете переносит на новое имя персонажей (класс, выборы класса, ASI, свои подклассы) и подклассы пакета, при совпадении с классом книги — с меткой пакета

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d7500348...c45577f1) · 9 файлов, +191 −81

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c45577f1`](https://github.com/D1MANYCH/dnd-app/commit/c45577f1) v5.16.1: fix(хоумбрю): свой класс с именем класса пакета перекрывает его без метки «(пакет отключён)», переименование класса в пакете переносит персонажей и подклассы на новое имя

**Файлы (9):**

- `index.html` +56 −56
- `app-io.js` +42 −6
- `docs/RELEASES.md` +32 −5
- `tests/headless.js` +34 −0
- `sw.js` +6 −6
- `version.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +3 −3
- `data.js` +2 −2

</details>

<a id="v5.16.0"></a>
## v5.16.0 — 2 декабря 2026

✨ свои классы — класс в пакете хоумбрю (кость хитов, спасброски, владения, навыки, уровни подкласса и УХ, тип заклинателя со своей таблицей ячеек или по образцу, известные заговоры и заклинания, ресурсы с формулами вида «level+wis», выборы, умения по уровням, стартовое снаряжение) и форма «Свой класс» на экране «Хоумбрю»: сохранить персонажу (работает без пакета, едет в файле персонажа) или в пакет, править, удалить у персонажа; классы пакетов в списке класса листа, мастере создания, форме соратника и вики, с пометками «(пакет отключён)»/«(пакета нет)»; при импорте персонажа без пакета класс пакета остаётся у него своим; классы во «Вынести в пакет»; схема персонажа 55

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b6cdb670...d7500348) · 24 файлов, +1031 −190

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`d7500348`](https://github.com/D1MANYCH/dnd-app/commit/d7500348) v5.16.0: feat(хоумбрю): свои классы — класс в пакете хоумбрю и форма «Свой класс» на экране «Хоумбрю», классы пакетов в списке класса, мастере, форме соратника и вики, схема персонажа 55

**Файлы (24):**

- `app-io.js` +380 −15
- `app-settings.js` +171 −3
- `tests/headless.js` +165 −0
- `index.html` +56 −56
- `docs/map.md` +29 −29
- `docs/RELEASES.md` +47 −5
- `sw.js` +20 −20
- `rules.js` +16 −20
- `data.js` +29 −3
- `app-combat.js` +27 −4
- `app-hp.js` +17 −11
- `version.js` +11 −3
- `app-spells.js` +7 −6
- `app-ui.js` +12 −0
- `start-equip-2014.js` +8 −3
- `app-builds.js` +5 −5
- `app-creator.js` +6 −2
- `app-party.js` +7 −0
- `CHANGELOG.md` +6 −1
- `app-migrate.js` +5 −0
- `app-wiki.js` +3 −2
- `app-core.js` +2 −0
- `app-proficiencies.js` +1 −1
- `dev-verify-builds.js` +1 −1

</details>

<a id="v5.15.0"></a>
## v5.15.0 — 1 декабря 2026

✨ хоумбрю: ссылка на пакет — кнопка «Ссылка» на экране «Хоумбрю» копирует адрес ?pack= (пакет сжат, до 6000 символов, больший — только файлом), открывший ссылку получает предложение добавить пакет, как при импорте файла; списки классов берутся из таблиц редакции (мультикласс, раскладка классов, заклинания при повышении, билды); в 2024 у варвара+монаха КД без доспехов — лучший из двух способов (PHB 2024 стр. 42), в 2014 — по первому классу; ритуалы без подготовки — по умению класса

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/302338ed...b6cdb670) · 18 файлов, +365 −169

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b6cdb670`](https://github.com/D1MANYCH/dnd-app/commit/b6cdb670) v5.15.0: feat(хоумбрю): ссылка на пакет ?pack=, списки классов из таблиц редакции, КД без доспехов варвара+монаха в 2024, ритуалы без подготовки по умению класса

**Файлы (18):**

- `index.html` +56 −56
- `tests/headless.js` +66 −0
- `dev-verify-builds.js` +19 −42
- `app-io.js` +55 −0
- `docs/RELEASES.md` +41 −5
- `rules.js` +31 −7
- `docs/map.md` +17 −17
- `app-settings.js` +31 −0
- `sw.js` +13 −13
- `version.js` +10 −2
- `app-builds.js` +2 −8
- `data.js` +5 −5
- `app-progress.js` +4 −5
- `app-spells.js` +4 −5
- `CHANGELOG.md` +6 −1
- `app-hp.js` +2 −3
- `tests/headless-node.js` +2 −0
- `app-core.js` +1 −0

</details>

<a id="v5.14.0"></a>
## v5.14.0 — 1 декабря 2026

✨ хоумбрю: эффекты магических предметов идут в расчёт — таблица «Эффекты» в форме предмета (+N к КД, к спасброскам, к проверкам характеристик, «Характеристика = N», «Характеристика +N до 20»), действуют у настроенного предмета, без настройки — у надетого или в руке, одноимённые не складываются; эффекты у 14 предметов каталога (Кольцо защиты, Перчатки силы огра, Камень удачи и др.); магпредметы в пакетах хоумбрю (до 100) — каталог магпредметов с меткой пакета, «сохранить в пакет» из формы предмета, «Вынести в пакет»; свои навыки в пакетах (до 50) — форма «Свой навык в пакет» на экране «Хоумбрю», строки навыка на листе с владением, компетентностью и броском, владение сохраняется при выключенном пакете

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c4709ce0...302338ed) · 21 файлов, +999 −268

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`302338ed`](https://github.com/D1MANYCH/dnd-app/commit/302338ed) v5.14.0: feat(хоумбрю): эффекты магических предметов идут в расчёт — таблица «Эффекты» в форме предмета (+N к КД, к спасброскам, к проверкам характеристик, «Характеристика = N», «Характеристика +N до 20»), действуют у настроенного предмета, без настройки — у надетого или в руке, одноимённые не складываются; эффекты у 14 предметов каталога; магпредметы в пакетах хоумбрю (до 100); свои навыки в пакетах (до 50)

**Файлы (21):**

- `app-io.js` +198 −10
- `docs/map.md` +87 −87
- `tests/headless.js` +156 −0
- `rules.js` +101 −28
- `app-inventory.js` +117 −9
- `index.html` +60 −56
- `app-combat.js` +79 −6
- `app-settings.js` +61 −4
- `docs/RELEASES.md` +44 −5
- `sw.js` +18 −18
- `magic-items.js` +15 −14
- `app-sheet2.js` +15 −4
- `app-pdf.js` +7 −7
- `version.js` +10 −2
- `app-spells.js` +5 −5
- `app-ui.js` +5 −5
- `style.css` +9 −1
- `app-hp.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-party.js` +1 −1
- `app-progress.js` +1 −1

</details>

<a id="v5.13.0"></a>
## v5.13.0 — 1 декабря 2026

✨ персонаж и пакет: в файл персонажа попадают только нужные ему части пакетов (заклинания, оружие, подкласс, билд) с версией пакета; при импорте без пакета хоумбрю остаётся у персонажа своим, и предлагается «Добавить пакет»; правка или новая версия пакета обновляет копии у персонажей, магический бонус и владение оружием сохраняются. Билды в пакетах (до 30 на пакет): «Сделать билд из этого персонажа» на экране «Хоумбрю» — характеристики без бонусов расы, предыстории и черт, навыки, снаряжение, заклинания, план по уровням; сохранение в новый или существующий пакет; билды пакетов видны в «Создать по билду» и в мастере создания с меткой пакета

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/900f6664...c4709ce0) · 15 файлов, +807 −102

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c4709ce0`](https://github.com/D1MANYCH/dnd-app/commit/c4709ce0) v5.13.0: feat(хоумбрю): пакеты хоумбрю у персонажа и билды в пакетах — в файл персонажа попадают только нужные части пакетов с версией пакета, при импорте без пакета предлагается «Добавить пакет», правка пакета обновляет копии у персонажей; «Сделать билд из этого персонажа» на экране «Хоумбрю» (до 30 билдов на пакет), билды пакетов видны в «Создать по билду» и в мастере создания

**Файлы (15):**

- `app-io.js` +432 −7
- `tests/headless.js` +161 −1
- `index.html` +56 −56
- `app-settings.js` +69 −0
- `docs/RELEASES.md` +38 −5
- `sw.js` +12 −12
- `docs/map.md` +11 −11
- `version.js` +10 −2
- `app-builds.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-creator.js` +2 −2
- `app-inventory.js` +3 −0
- `character-builds.js` +1 −1
- `app-spells.js` +1 −0
- `data.js` +1 −0

</details>

<a id="v5.12.1"></a>
## v5.12.1 — 1 декабря 2026

🐛 неразрывные пробелы в строках экрана «Хоумбрю», формах сохранения в пакет и сообщениях об ошибках пакетов — проверка типографики снова проходит, выпуск 5.12.0 доходит до сайта

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9f8e7d8a...900f6664) · 8 файлов, +123 −84

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`900f6664`](https://github.com/D1MANYCH/dnd-app/commit/900f6664) v5.12.1: fix(хоумбрю): неразрывные пробелы в строках экрана «Хоумбрю», формах сохранения в пакет и сообщениях об ошибках пакетов — проверка типографики снова проходит, выпуск 5.12.0 доходит до сайта

**Файлы (8):**

- `index.html` +58 −58
- `docs/RELEASES.md` +31 −5
- `app-io.js` +8 −8
- `sw.js` +6 −6
- `version.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-settings.js` +3 −3
- `docs/map.md` +1 −1

</details>

<a id="v5.12.0"></a>
## v5.12.0 — 1 декабря 2026

✨ экран «Хоумбрю» в Настройках — список пакетов с Вкл/Выкл, экспортом и удалением (с «Отменить»), импорт файла пакета, создание пакета с выбором редакции; в формах заклинания, оружия (при «Сохранить в мой каталог») и подкласса — выбор «сохранить в пакет» среди пакетов редакции персонажа; «Вынести в пакет» копирует подклассы, оружие каталога и свои заклинания персонажа в новый или выбранный пакет, у персонажа они остаются

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d447c9e3...9f8e7d8a) · 14 файлов, +641 −274

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9f8e7d8a`](https://github.com/D1MANYCH/dnd-app/commit/9f8e7d8a) v5.12.0: feat(хоумбрю): экран «Хоумбрю» в Настройках — список пакетов с Вкл/Выкл, экспортом и удалением (с «Отменить»), импорт файла пакета, создание пакета с выбором редакции; в формах заклинания, оружия (при «Сохранить в мой каталог») и подкласса — выбор «сохранить в пакет» среди пакетов редакции персонажа; «Вынести в пакет» копирует подклассы, оружие каталога и свои заклинания персонажа в новый или выбранный пакет, у персонажа они остаются

**Файлы (14):**

- `docs/map.md` +194 −193
- `index.html` +75 −56
- `app-settings.js` +114 −0
- `app-io.js` +101 −0
- `tests/headless.js` +49 −0
- `docs/RELEASES.md` +37 −5
- `sw.js` +11 −11
- `app-spells.js` +15 −0
- `app-inventory.js` +10 −2
- `version.js` +10 −2
- `app-progress.js` +9 −0
- `style.css` +7 −1
- `CHANGELOG.md` +6 −1
- `app-core.js` +3 −3

</details>

<a id="v5.11.0"></a>
## v5.11.0 — 1 декабря 2026

✨ пакеты хоумбрю — импорт файла формата dnd-sheet-pack (заклинания до 300, оружие до 100, подклассы до 50, языки и инструменты), хранение в отдельном ключе браузера, лимит 1 МБ на пакет и 3 МБ на все; пакет входит в полный бэкап и восстанавливается из него. Каждый пакет — отдельная книга на экране «Книги и дополнения» и в ряду «Дополнения» персонажа; пакет 2014 не виден персонажу 2024. Содержимое пакета появляется в выборе подкласса, поиске заклинаний, каталоге оружия и списках языков/инструментов с меткой пакета; при совпадении имени к записи добавляется название пакета, подкласс выключенного пакета помечается «пакет отключён»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f9e8500c...d447c9e3) · 16 файлов, +799 −121

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`d447c9e3`](https://github.com/D1MANYCH/dnd-app/commit/d447c9e3) v5.11.0: feat(хоумбрю): пакеты хоумбрю — импорт файла формата dnd-sheet-pack (заклинания до 300, оружие до 100, подклассы до 50, языки и инструменты), хранение в отдельном ключе браузера, лимит 1 МБ на пакет и 3 МБ на все; пакет входит в полный бэкап и восстанавливается из него. Каждый пакет — отдельная книга на экране «Книги и дополнения» и в ряду «Дополнения» персонажа; пакет 2014 не виден персонажу 2024. Содержимое пакета появляется в выборе подкласса, поиске заклинаний, каталоге оружия и списках языков/инструментов с меткой пакета; при совпадении имени к записи добавляется название пакета, подкласс выключенного пакета помечается «пакет отключён»

**Файлы (16):**

- `app-io.js` +339 −1
- `tests/headless.js` +236 −1
- `index.html` +56 −56
- `docs/RELEASES.md` +38 −5
- `data.js` +28 −7
- `docs/map.md` +17 −17
- `sw.js` +13 −13
- `app-combat.js` +11 −5
- `app-inventory.js` +11 −5
- `app-proficiencies.js` +13 −0
- `app-spells.js` +8 −5
- `version.js` +10 −2
- `app-settings.js` +10 −1
- `CHANGELOG.md` +6 −1
- `app-core.js` +2 −1
- `app-backup.js` +1 −1

</details>

<a id="v5.10.7"></a>
## v5.10.7 — 1 декабря 2026

🔧 приложение: версия и последние 20–40 записей журнала вынесены в отдельный файл version.js — релиз без правок данных больше не перекачивает data.js; окно «Что нового» и полоса версии читают свежие записи сразу, без догрузки полного журнала; старые версии лежат в архиве и грузятся только при открытии истории

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1a5b150f...f9e8500c) · 29 файлов, +515 −361

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`f9e8500c`](https://github.com/D1MANYCH/dnd-app/commit/f9e8500c) v5.10.7: chore(приложение): версия и последние записи журнала вынесены в version.js — релиз без правок данных не перекачивает data.js; «Что нового» читает свежие записи сразу, старые версии грузятся из архива при открытии истории

**Файлы (29):**

- `version.js` +184 −0
- `changelog-data.js` +4 −164
- `docs/map.md` +74 −46
- `index.html` +56 −55
- `tools/bump-version.js` +52 −18
- `docs/RELEASES.md` +54 −6
- `tools/gen-map.js` +15 −8
- `docs/ARCHITECTURE.md` +14 −4
- `tools/check-invariant.js` +9 −9
- `sw.js` +9 −7
- `tools/gen-changelog.js` +7 −6
- `CHANGELOG.md` +7 −2
- `tools/phb-search.py` +7 −2
- `.claude/skills/release/SKILL.md` +4 −4
- `CLAUDE.md` +4 −4
- `app-ui.js` +1 −6
- `data.js` +0 −6
- `app-core.js` +1 −4
- `.claude/agents/releaser.md` +2 −2
- `tools/gen-release-log.js` +2 −2
- `.claude/commands/preflight.md` +1 −1
- `.claude/settings.json` +1 −1
- `.claude/skills/faza/SKILL.md` +1 −1
- `.github/workflows/claude-code-review.yml` +1 −1
- `README.en.md` +1 −1
- `README.md` +1 −1
- `tests.html` +1 −0
- `tests/headless-node.js` +1 −0
- `tests/runner.html` +1 −0

</details>

<a id="v5.10.6"></a>
## v5.10.6 — 24 ноября 2026

🐛 обучение: карточка не съезжает за экран при масштабе шрифта, длинный текст листается внутри карточки; туры из «Справки» запускаются полностью; окно приветствия ограничено по высоте экрана

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/441d9ddc...1a5b150f) · 9 файлов, +231 −131

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1a5b150f`](https://github.com/D1MANYCH/dnd-app/commit/1a5b150f) v5.10.6: fix(обучение): карточка не съезжает за экран при масштабе шрифта, длинный текст листается внутри карточки; туры из «Справки» запускаются полностью; окно приветствия ограничено по высоте экрана

**Файлы (9):**

- `index.html` +55 −55
- `app-help.js` +71 −17
- `docs/map.md` +35 −35
- `docs/RELEASES.md` +37 −11
- `sw.js` +7 −7
- `style.css` +10 −3
- `changelog-data.js` +9 −1
- `CHANGELOG.md` +6 −1
- `data.js` +1 −1

</details>

<a id="v5.10.5"></a>
## v5.10.5 — 24 ноября 2026

🐛 у зафиксированного персонажа на «Главной» снова есть кнопка «Изменить» — новый лист скрывал её вместе с плашкой замка; подсказка «Лист зафиксирован» и справка указывают, где она находится

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/93f752a0...441d9ddc) · 20 файлов, +298 −159

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`00b4de38`](https://github.com/D1MANYCH/dnd-app/commit/00b4de38) chore(tools): база typo nbsp 308 → 316 — ключи таблицы переименований миграции 54 совпадают с именами spells.js и не видны в интерфейсе
- [`17391904`](https://github.com/D1MANYCH/dnd-app/commit/17391904) chore(dev): /ship переименован в /vypusk, добавлено ревью диффа перед bump
- [`441d9ddc`](https://github.com/D1MANYCH/dnd-app/commit/441d9ddc) v5.10.5: fix(лист): у зафиксированного персонажа на «Главной» снова есть кнопка «Изменить» — новый лист скрывал её вместе с плашкой замка; подсказка «Лист зафиксирован» и справка указывают, где она находится

**Файлы (20):**

- `index.html` +56 −56
- `.claude/commands/vypusk.md` +89 −0
- `.claude/commands/ship.md` +0 −72
- `tools/verify-builds-ci.js` +64 −0
- `docs/RELEASES.md` +46 −5
- `sw.js` +7 −7
- `changelog-data.js` +9 −1
- `CHANGELOG.md` +6 −1
- `CLAUDE.md` +3 −3
- `dev-verify-builds.js` +3 −3
- `.claude/skills/faza/SKILL.md` +2 −2
- `data.js` +2 −2
- `docs/map.md` +2 −2
- `.github/workflows/tests.yml` +3 −0
- `.claude/skills/release/SKILL.md` +1 −1
- `app-combat.js` +1 −1
- `docs/ARCHITECTURE.md` +1 −1
- `tools/check-uncommitted-hook.js` +1 −1
- `tools/typo-baseline.json` +1 −1
- `app-sheet2.js` +1 −0

</details>

<a id="v5.10.4"></a>
## v5.10.4 — 23 ноября 2026

🐛 у жреца 2024 «Домен жизни» и «Домен войны» больше не дают владение доспехами и оружием; 53 заклинания PH24 названы по PHB 2024 («Желание», «Полиморф», «Наставление», «Воскрешение», «Высшее воскрешение», «Меч Морденкайнена»), миграция персонажей (схема 54) переименовывает изученные, подготовленные заклинания и концентрацию

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d5587ff7...93f752a0) · 14 файлов, +321 −174

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`93f752a0`](https://github.com/D1MANYCH/dnd-app/commit/93f752a0) v5.10.4: fix(классы, заклинания): у жреца 2024 «Домен жизни» и «Домен войны» больше не дают владение доспехами и оружием; 53 заклинания PH24 названы по PHB 2024, миграция персонажей (схема 54) переименовывает изученные, подготовленные заклинания и концентрацию

**Файлы (14):**

- `spells.js` +56 −56
- `index.html` +55 −55
- `spell-effects.js` +60 −8
- `docs/RELEASES.md` +37 −5
- `app-migrate.js` +39 −0
- `data-2024.js` +22 −15
- `sw.js` +11 −11
- `tests/headless.js` +7 −6
- `docs/map.md` +6 −6
- `changelog-data.js` +9 −1
- `character-builds.js` +5 −5
- `app-wildshape.js` +5 −2
- `CHANGELOG.md` +6 −1
- `data.js` +3 −3

</details>

<a id="v5.10.3"></a>
## v5.10.3 — 21 ноября 2026

🐛 подклассы 2024 названы по PHB 2024: «Мастер боевых искусств», «Пси-воин», «Путь Фанатика», «Клинок души», «Клятва Мести», «Коллегия Очарования», «Коллегия Знания», регистр как в книге («Путь Берсерка», «Мастер Тени», «Клятва Славы», «Круг Земли» и др.), персонажи 2024 переносятся миграцией; «Путь воина-тотема» → «Путь тотемного воина»; «Мощный заговор» → «Могущественное колдовство»; строка языков в карточках рас 2014; Умиротворение и Исцеление тела по PHB 2014; заклинание «Тайн магии» у барда 2024 добавляется подготовленным; из описаний заклинаний убраны служебные пометки PH24

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c69fe83b...d5587ff7) · 18 файлов, +536 −418

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`d5587ff7`](https://github.com/D1MANYCH/dnd-app/commit/d5587ff7) v5.10.3: fix(названия, тексты): подклассы 2024 названы по PHB 2024, миграция персонажей, «Путь тотемного воина», «Могущественное колдовство», языки в карточках рас 2014, Умиротворение и Исцеление тела по PHB 2014, заклинание «Тайн магии» у барда 2024, убраны пометки PH24

**Файлы (18):**

- `spells.js` +168 −168
- `data-2024.js` +84 −84
- `index.html` +55 −55
- `tests/headless.js` +55 −25
- `data.js` +29 −27
- `character-builds.js` +23 −23
- `docs/RELEASES.md` +40 −5
- `app-migrate.js` +33 −0
- `sw.js` +13 −13
- `docs/map.md` +6 −6
- `changelog-data.js` +9 −1
- `CHANGELOG.md` +6 −1
- `build-notes-data.js` +3 −3
- `class-choices.js` +5 −0
- `rules.js` +2 −2
- `subclass-choices-data.js` +2 −2
- `tests/fixtures.js` +2 −2
- `tests/rules-cases.js` +1 −1

</details>

<a id="v5.10.2"></a>
## v5.10.2 — 21 ноября 2026

🐛 Тексты: во всех описаниях заклинаний «испытание» заменено на «спасбросок»; названия по книгам — «Адское возмездие» у тифлинга, «Первобытный путь», «Мощное колдовство» (Жрец 2024), «Усиленная концентрация», «Сосредоточенность монаха» и «очки сосредоточенности» (Монах 2024), «Магические тайны», «Чистота тела», черта «Подвижный» в билдах; исправлены описания «Гуляющий с духами», «Драконий предок» (убрано сопротивление), «Многогранный ловкач», «Родство со стихией», «Дрожащая ладонь», умения паладина 20 ур.; английские вставки убраны из билдов и воззваний Колдуна; исправлен литерал «00a0» в описании Изобретателя и подпись на шаге «Характеристики» мастера создания

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ba64d8cd...c69fe83b) · 11 файлов, +493 −451

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c69fe83b`](https://github.com/D1MANYCH/dnd-app/commit/c69fe83b) v5.10.2: fix(тексты): «испытание» заменено на «спасбросок» в заклинаниях, названия по книгам (тифлинг, Жрец и Монах 2024, Колдун), исправлены описания умений, черт и билдов, литерал «00a0» у Изобретателя, подпись шага «Характеристики»

**Файлы (11):**

- `spells.js` +290 −290
- `index.html` +55 −55
- `character-builds.js` +31 −31
- `data-2024.js` +24 −24
- `class-choices.js` +23 −23
- `docs/RELEASES.md` +34 −5
- `sw.js` +10 −10
- `data.js` +9 −9
- `changelog-data.js` +9 −1
- `CHANGELOG.md` +6 −1
- `app-creator.js` +2 −2

</details>

<a id="v5.10.1"></a>
## v5.10.1 — 21 ноября 2026

🐛 заклинания: неразрывный пробел в сообщении «Нет места для подготовки — лимит достигнут»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f6bfc7ae...ba64d8cd) · 7 файлов, +109 −70

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ba64d8cd`](https://github.com/D1MANYCH/dnd-app/commit/ba64d8cd) v5.10.1: fix(заклинания): неразрывный пробел в сообщении «Нет места для подготовки — лимит достигнут»

**Файлы (7):**

- `index.html` +55 −55
- `docs/RELEASES.md` +31 −5
- `sw.js` +6 −6
- `changelog-data.js` +9 −1
- `CHANGELOG.md` +6 −1
- `app-spells.js` +1 −1
- `data.js` +1 −1

</details>

<a id="v5.10.0"></a>
## v5.10.0 — 21 ноября 2026

✨ заклинания: кнопка «Подготовить все выбранные (N из M)» в окне поиска заклинаний — готовит разом выбранные заклинания, пока есть место под лимит; в мастере создания поиск открывается на заговорах, а когда они набраны — на 1-м круге. Интерфейс ПК: у полей поиска и выпадающих фильтров «Готовых билдов», каталогов предметов и снаряжения шрифт как в поиске «Выбора персонажа»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/085c110d...f6bfc7ae) · 9 файлов, +166 −82

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`f6bfc7ae`](https://github.com/D1MANYCH/dnd-app/commit/f6bfc7ae) v5.10.0: feat(заклинания, интерфейс ПК): кнопка «Подготовить все выбранные (N из M)» в окне поиска заклинаний, поиск в мастере открывается на заговорах или 1-м круге, шрифт полей поиска и фильтров каталогов как в «Выборе персонажа»

**Файлы (9):**

- `index.html` +56 −55
- `app-spells.js` +43 −0
- `docs/RELEASES.md` +32 −5
- `docs/map.md` +11 −11
- `sw.js` +7 −7
- `changelog-data.js` +9 −1
- `CHANGELOG.md` +6 −1
- `data.js` +1 −1
- `style.css` +1 −1

</details>

<a id="v5.9.1"></a>
## v5.9.1 — 21 ноября 2026

🐛 Служебные экраны на ПК: список версий без внутренней прокрутки, ссылки юридического блока в акцентном цвете, подписи колонок характеристик не слипаются на узком окне, «← Назад» выровнено по колонке; страница конфиденциальности берёт тему и шрифт приложения, ссылка возврата вверху; подпись ячеек в правой панели «N ур.: свободно»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/566e4da6...085c110d) · 10 файлов, +163 −115

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`085c110d`](https://github.com/D1MANYCH/dnd-app/commit/085c110d) v5.9.1: fix(интерфейс ПК, конфиденциальность): служебные экраны на ПК — список версий без внутренней прокрутки, ссылки юридического блока в акцентном цвете, подписи колонок характеристик, выравнивание «← Назад», тема и шрифт страницы конфиденциальности, подпись ячеек «N ур.: свободно»

**Файлы (10):**

- `index.html` +55 −55
- `docs/map.md` +40 −40
- `docs/RELEASES.md` +33 −5
- `sw.js` +7 −7
- `changelog-data.js` +9 −1
- `privacy.html` +7 −1
- `CHANGELOG.md` +6 −1
- `style.css` +4 −3
- `app-desktop.js` +1 −1
- `data.js` +1 −1

</details>

<a id="v5.9.0"></a>
## v5.9.0 — 21 ноября 2026

✨ монах: кость Боевых искусств по уровню (к4…к10, 2014; к6…к12, 2024) в безоружном ударе, лучшая из СИЛ/ЛОВ, не действует с доспехом и щитом; Движение без доспехов и черты на скорость (+10…+30) в итоговой скорости, спасброски монаха 14 ур.; варвар и другие 20 ур.: Дикий/Первобытный чемпион и Тело и разум (+4 к характеристикам, предел 24/25), выборы Дикого сердца; жрец: кнопка «Удар» с Божественным ударом и бонус лечения Домена жизни; подписи урона оружия, разбивка бросков в истории, ромбы ресурсов с счётчиком, итог отдыха; поиск заклинаний: счётчик при пустой выдаче, скрытые недоступные круги, предупреждение о чужом списке, подготовка выбранного заклинания в мастере создания

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8d1bceee...566e4da6) · 23 файлов, +521 −160

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`566e4da6`](https://github.com/D1MANYCH/dnd-app/commit/566e4da6) v5.9.0: feat(монах, 20 ур., жрец, заклинания): кость Боевых искусств и скорость монаха, награды 20 уровня, Божественный удар, разбивка бросков в истории, улучшения поиска заклинаний

**Файлы (23):**

- `index.html` +55 −55
- `tests/headless.js` +98 −2
- `rules.js` +83 −5
- `docs/map.md` +25 −25
- `docs/RELEASES.md` +45 −5
- `app-hp.js` +38 −11
- `app-inventory.js` +39 −5
- `sw.js` +20 −20
- `app-spells.js` +29 −6
- `data-2024.js` +28 −5
- `app-dice.js` +8 −4
- `app-ui.js` +7 −4
- `changelog-data.js` +9 −1
- `app-combat.js` +7 −2
- `style.css` +9 −0
- `CHANGELOG.md` +6 −1
- `character-builds.js` +3 −3
- `data.js` +3 −3
- `app-conditions.js` +5 −0
- `app-core.js` +1 −1
- `app-pdf.js` +1 −1
- `app-sheet2.js` +1 −1
- `app-asi.js` +1 −0

</details>

<a id="v5.8.1"></a>
## v5.8.1 — 18 ноября 2026

🐛 Неразрывные пробелы в подсказках окна черт: «или другую черту», «без прибавки»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/695f81c9...8d1bceee) · 7 файлов, +110 −71

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`8d1bceee`](https://github.com/D1MANYCH/dnd-app/commit/8d1bceee) v5.8.1: fix(черты): неразрывные пробелы в подсказках окна черт («или другую черту», «без прибавки»)

**Файлы (7):**

- `index.html` +55 −55
- `docs/RELEASES.md` +31 −5
- `sw.js` +6 −6
- `changelog-data.js` +9 −1
- `CHANGELOG.md` +6 −1
- `app-asi.js` +2 −2
- `data.js` +1 −1

</details>

<a id="v5.8.0"></a>
## v5.8.0 — 18 ноября 2026

✨ Ярость варвара: кнопки «Войти в ярость» и «Закончить ярость», +2/+3/+4 к урону атак Силой (в 2014 — только рукопашных), сопротивление дробящему, колющему и рубящему урону, подсказка преимущества на проверки и спасброски СИЛ; режим «бросок» у метательного оружия; длительность Ярости в 2024 — до конца следующего хода, до 10 минут. Черты и план билда: эпические дары первой группой, предупреждение, когда прибавка упирается в 20, советы билда у мультикласса — по уровню класса билда, группы рас сворачиваются, подсказка, где выбирается подкласс

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4bc861a3...695f81c9) · 20 файлов, +497 −191

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`695f81c9`](https://github.com/D1MANYCH/dnd-app/commit/695f81c9) v5.8.0: feat(варвар): Ярость — кнопки входа и окончания, бонус к урону, сопротивления, подсказки преимущества СИЛ, режим «бросок» у метательного оружия, длительность Ярости 2024; черты и план билда: эпические дары, предупреждение о потолке 20, советы мультикласса, сворачиваемые группы рас

**Файлы (20):**

- `docs/map.md` +62 −62
- `index.html` +55 −55
- `tests/headless.js` +94 −0
- `rules.js` +52 −3
- `app-hp.js` +31 −18
- `docs/RELEASES.md` +43 −5
- `sw.js` +17 −17
- `app-asi.js` +28 −5
- `app-inventory.js` +22 −4
- `app-ui.js` +24 −2
- `app-creator.js` +8 −4
- `class-choices.js` +8 −3
- `style.css` +11 −0
- `app-builds.js` +8 −2
- `changelog-data.js` +9 −1
- `data.js` +7 −3
- `app-combat.js` +5 −4
- `app-conditions.js` +6 −1
- `CHANGELOG.md` +6 −1
- `data-2024.js` +1 −1

</details>

<a id="v5.7.3"></a>
## v5.7.3 — 18 ноября 2026

🐛 выборы класса: Тайны магии барда 2014, Дополнительные тайны магии Коллегии знаний 2014 и Магические открытия 2024 — выбор заклинаний из списка, круг не выше ячеек барда на его уровне; Коллегия знаний 2014 — 3 навыка на выбор; 2 языка Следопыта 2024 со 2 ур.; недоступные варианты серые с причиной (уровень, договор, заговор «Мистический заряд», «уже есть», «нет владения», «уже взят»); «Применить» — только при нужном числе выбранных; навыки от выборов класса больше не снимаются при смене навыков класса, расы или предыстории

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/49ce6870...4bc861a3) · 16 файлов, +387 −111

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4bc861a3`](https://github.com/D1MANYCH/dnd-app/commit/4bc861a3) v5.7.3: fix(выборы класса): выбор заклинаний для Тайн магии барда и Магических открытий, навыки Коллегии знаний, языки Следопыта, серые недоступные варианты с причиной, навыки выборов класса не снимаются при смене навыков

**Файлы (16):**

- `class-choices.js` +163 −17
- `index.html` +55 −55
- `tests/headless.js` +49 −0
- `docs/RELEASES.md` +38 −6
- `sw.js` +13 −13
- `docs/map.md` +11 −11
- `subclass-choices-data.js` +16 −0
- `changelog-data.js` +9 −1
- `rules.js` +9 −0
- `app-proficiencies.js` +7 −0
- `CHANGELOG.md` +6 −1
- `data-2024.js` +3 −3
- `app-hp.js` +2 −2
- `data.js` +2 −2
- `app-combat.js` +2 −0
- `style.css` +2 −0

</details>

<a id="v5.7.2"></a>
## v5.7.2 — 17 ноября 2026

🐛 Легче загрузка и офлайн-кэш: иконки классов 128 px, без неиспользуемых файлов костей; исправлены разбор битой ссылки входа и закрытие окна подтверждения

🐛 Поиск: подсветка совпадений не ломает символы &, < и кавычки; Esc закрывает окно подтверждения и карточку предмета, фокус переходит в окно

🔧 История версий грузится отдельным файлом при открытии окна (data.js меньше на 487 КБ); на сайт публикуются только файлы приложения

🔧 Политика безопасности контента (CSP), случайный state входа в Google через crypto.getRandomValues, лимит 10 МБ на файл из «Поделиться»; в политике конфиденциальности описана одновременная запись с двух устройств

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4776188f...49ce6870) · 36 файлов, +5180 −5040

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`49ce6870`](https://github.com/D1MANYCH/dnd-app/commit/49ce6870) v5.7.2: fix(ревью): легче загрузка и офлайн-кэш, синхронизация, окно подтверждения, поиск и Esc, ленивая история версий, CSP

**Файлы (36):**

- `changelog-data.js` +4829 −0
- `data.js` +1 −4818
- `index.html` +61 −55
- `docs/map.md` +53 −53
- `sw.js` +27 −60
- `docs/RELEASES.md` +67 −5
- `app-core.js` +27 −7
- `app-ui.js` +21 −7
- `tools/bump-version.js` +13 −10
- `tests/headless.js` +19 −0
- `app-notes.js` +13 −5
- `.github/workflows/pages.yml` +13 −2
- `app-sync.js` +9 −4
- `CHANGELOG.md` +9 −1
- `tools/check-invariant.js` +5 −4
- `dev-verify-builds.js` +3 −2
- `.claude/skills/release/SKILL.md` +2 −2
- `CLAUDE.md` +2 −2
- `tools/gen-changelog.js` +2 −1
- `.claude/settings.json` +1 −1
- `.claude/skills/faza/SKILL.md` +1 −1
- `history-stack.js` +1 −0
- `privacy.html` +1 −0
- `assets/classes/barbarian.webp` +0 −0
- `assets/classes/bard.webp` +0 −0
- `assets/classes/cleric.webp` +0 −0
- `assets/classes/druid.webp` +0 −0
- `assets/classes/fighter.webp` +0 −0
- `assets/classes/monk.webp` +0 −0
- `assets/classes/paladin.webp` +0 −0
- `assets/classes/ranger.webp` +0 −0
- `assets/classes/rogue.webp` +0 −0
- `assets/classes/sorcerer.webp` +0 −0
- `assets/classes/warlock.webp` +0 −0
- `assets/classes/wizard.webp` +0 −0
- `vendor/dice-box/assets/themes/steel/diffuse-dark.jpg` +0 −0

</details>

<a id="v5.7.1"></a>
## v5.7.1 — 17 ноября 2026

🐛 Справочник: неразрывные пробелы в подписях «В игре» и «✕ К персонажу» (проверка типографики в CI)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/dd6400df...4776188f) · 7 файлов, +109 −71

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4776188f`](https://github.com/D1MANYCH/dnd-app/commit/4776188f) v5.7.1: fix(справочник): неразрывные пробелы в подписях «В игре» и «✕ К персонажу» (проверка типографики в CI)

**Файлы (7):**

- `index.html` +54 −54
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `sw.js` +5 −5
- `CHANGELOG.md` +6 −1
- `app-wiki.js` +2 −2
- `docs/map.md` +2 −2

</details>

<a id="v5.7.0"></a>
## v5.7.0 — 17 ноября 2026

✨ Справочник: справка стала частью справочника («← Назад» ведёт в оглавление, заголовок «Справочник › раздел»); хлебные крошки на всех экранах справочника, кнопка «✕ К персонажу», «Правила · Приложение» и «Недавно открытые» (3); оглавление: «Правила» разбиты на подгруппы (Создание персонажа · В игре · Мир), счётчики в подписях строк, поиск и быстрые переходы закреплены сверху, на ПК от 1100px группы в две колонки, клавиши «/», ↑↓, Esc, переключатель редакции 2014/2024 перенесён в строку крошек; кнопка выбора характеристики заклинаний показывает состояние через aria-pressed

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7929fe52...dd6400df) · 15 файлов, +413 −176

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`dd6400df`](https://github.com/D1MANYCH/dnd-app/commit/dd6400df) v5.7.0: feat(справочник): справка внутри справочника, хлебные крошки, подгруппы и счётчики в оглавлении, поиск и быстрые переходы сверху, клавиши /, ↑↓, Esc, aria-pressed у выбора характеристики

**Файлы (15):**

- `app-wiki.js` +159 −8
- `index.html` +67 −70
- `docs/map.md` +56 −56
- `app-help.js` +31 −15
- `docs/RELEASES.md` +36 −4
- `sw.js` +13 −13
- `style.css` +25 −0
- `data.js` +10 −2
- `app-combat.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-progress.js` +2 −2
- `app-core.js` +1 −1
- `app-party.js` +1 −0
- `app-spells.js` +1 −0
- `app-ui.js` +1 −0

</details>

<a id="v5.6.1"></a>
## v5.6.1 — 17 ноября 2026

✨ Справочник: в всплывающем определении термина появилась ссылка «В справочнике →»; поиск по глоссарию идёт по формам слова и тексту определений; рядом с «?» на листе, в Развитии и в Бою добавлены кнопки «Справочник», «Класс в справочнике», «Состояния в справочнике»; исправлены неразрывные пробелы в подписях справочника.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7e81df2f...7929fe52) · 9 файлов, +242 −169

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`b0280dd9`](https://github.com/D1MANYCH/dnd-app/commit/b0280dd9) fix(справочник): неразрывные пробелы в строках справочника — типографика CI
- [`7929fe52`](https://github.com/D1MANYCH/dnd-app/commit/7929fe52) v5.6.1: feat(справочник): ссылка «В справочнике →» в определениях, поиск по формам слов и тексту, кнопки справочника рядом с «?», неразрывные пробелы

**Файлы (9):**

- `docs/map.md` +64 −64
- `index.html` +58 −57
- `app-wiki.js` +49 −21
- `docs/RELEASES.md` +42 −15
- `sw.js` +8 −8
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-builds.js` +4 −1
- `style.css` +1 −0

</details>

<a id="v5.6.0"></a>
## v5.6.0 — 17 ноября 2026

✨ Справочник — новый экран с поиском: классы (умения по уровням, подклассы, владения, требования мультикласса), расы, предыстории, черты, состояния, глоссарий, характеристики, классовые опции; редакции 2014 и 2024, работает без персонажа. Кнопка 🎲 броска инициативы на листе. Исправлены 69 описаний умений классов и подклассов, «Воин богов» зилота — с 3-го уровня; в глоссарий добавлен «Захват». Повышение уровня: проверка выборов, счётчики, панель подтверждения, итог уровня. Короткий отдых не лечит выше уменьшенного максимума ХП. Создание персонажа: языки и инструменты выбираются сразу из списка, в 2024 — только стандартные языки; фокус в наборе характеристик не сбрасывается; стартовый инструмент по умолчанию — тот, которым персонаж уже владеет; навык предыстории можно заменить инструментом.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9bfadfbc...7e81df2f) · 25 файлов, +1521 −343

<details><summary>Коммиты и файлы</summary>

**Коммиты (4):**

- [`da96ee9d`](https://github.com/D1MANYCH/dnd-app/commit/da96ee9d) fix(уровень): PLAY5-5 — проверка выборов, счётчики, панель подтверждения, итог уровня
- [`e20377b9`](https://github.com/D1MANYCH/dnd-app/commit/e20377b9) fix(правила): ПРОП-1 — property-тесты; короткий отдых не лечит выше уменьшенного максимума ХП
- [`68863c69`](https://github.com/D1MANYCH/dnd-app/commit/68863c69) chore(claude): модель фаз Fable → Opus (high), Sonnet — medium
- [`7e81df2f`](https://github.com/D1MANYCH/dnd-app/commit/7e81df2f) v5.6.0: feat(справочник): экран «Справочник» с поиском, бросок инициативы, правки умений, проверка выборов при повышении уровня, улучшения создания персонажа

**Файлы (25):**

- `app-wiki.js` +676 −0
- `docs/map.md` +159 −154
- `tests/property-cases.js` +237 −0
- `index.html` +118 −54
- `data.js` +79 −72
- `app-hp.js` +77 −3
- `docs/RELEASES.md` +54 −6
- `sw.js` +18 −16
- `app-combat.js` +31 −1
- `start-equip-2014.js` +18 −8
- `app-asi.js` +12 −6
- `app-proficiencies.js` +4 −5
- `app-core.js` +4 −4
- `app-progress.js` +4 −3
- `CHANGELOG.md` +6 −1
- `.claude/skills/faza/SKILL.md` +3 −3
- `tests/headless.js` +4 −2
- `app-creator.js` +3 −2
- `glossary-data.js` +4 −0
- `style.css` +4 −0
- `tests/runner.html` +2 −1
- `.claude/commands/phase.md` +1 −1
- `rules.js` +1 −1
- `app-help.js` +1 −0
- `tests/headless-node.js` +1 −0

</details>

<a id="v5.5.3"></a>
## v5.5.3 — 17 ноября 2026

✨ Обновление скачивает только изменённые файлы, остальные берутся из уже сохранённой версии

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/70acbf3b...9bfadfbc) · 9 файлов, +465 −69

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9bfadfbc`](https://github.com/D1MANYCH/dnd-app/commit/9bfadfbc) v5.5.3: feat(обновление): дельта-обновление кэша — скачиваются только изменённые файлы, остальные копируются из прежней версии после сверки SHA-256

**Файлы (9):**

- `sw.js` +212 −5
- `tools/file-hashes.js` +130 −0
- `index.html` +53 −53
- `docs/RELEASES.md` +32 −5
- `data.js` +11 −3
- `tools/check-invariant.js` +10 −0
- `tools/bump-version.js` +9 −0
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2

</details>

<a id="v5.5.2"></a>
## v5.5.2 — 15 ноября 2026

🐛 двойной ромб компетентности «◆◆» в списке навыков больше не налезает на первую букву названия; место под маркер навыка расширено до 2,4em, названия при ◇, ◆ и ◆◆ стоят на одной линии

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9d5478b5...70acbf3b) · 7 файлов, +104 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`70acbf3b`](https://github.com/D1MANYCH/dnd-app/commit/70acbf3b) v5.5.2: fix(лист): двойной ромб компетентности «◆◆» в списке навыков больше не налезает на первую букву названия; место под маркер навыка расширено до 2,4em, названия при ◇, ◆ и ◆◆ стоят на одной линии

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +3 −3
- `sw.js` +1 −1
- `style.css` +1 −0

</details>

<a id="v5.5.1"></a>
## v5.5.1 — 15 ноября 2026

🐛 шапка реестра характеристик выровнена по колонкам — «Значение», «Мод» и «Спасбросок» стоят ровно над числами; колонка спасброска 110 px, числа и подписи по центру, значок кубика не сдвигает число

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9225e745...9d5478b5) · 7 файлов, +119 −83

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9d5478b5`](https://github.com/D1MANYCH/dnd-app/commit/9d5478b5) v5.5.1: fix(лист): шапка реестра характеристик выровнена по колонкам — «Значение», «Мод» и «Спасбросок» стоят ровно над числами; колонка спасброска 110 px, числа и подписи по центру, значок кубика не сдвигает число

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +40 −17
- `style.css` +7 −7
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v5.5.0"></a>
## v5.5.0 — 15 ноября 2026

✨ список персонажей: режим выделения — кнопка «Выбрать» над списком, отметка строк кликом, «Все»/«Снять все»; для отмеченных: выгрузка одним файлом (с историей ХП и своими заклинаниями), дублирование, удаление с подтверждением

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/afe33ac4...9225e745) · 21 файлов, +557 −299

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`61a8c178`](https://github.com/D1MANYCH/dnd-app/commit/61a8c178) chore(claude): аудит настроек — бюджет verifier, модель чата по фазам, работа в main, один релиз в день
- [`9225e745`](https://github.com/D1MANYCH/dnd-app/commit/9225e745) v5.5.0: feat(персонажи): режим выделения в списке — выгрузка, дублирование и удаление нескольких персонажей

**Файлы (21):**

- `docs/map.md` +227 −178
- `index.html` +61 −53
- `app-core.js` +95 −2
- `docs/RELEASES.md` +47 −5
- `.claude/skills/faza/SKILL.md` +22 −8
- `app-io.js` +26 −0
- `tools/gen-map.js` +11 −10
- `CLAUDE.md` +9 −9
- `.claude/agents/verifier.md` +9 −5
- `data.js` +11 −3
- `.claude/agents/releaser.md` +9 −3
- `.claude/skills/release/SKILL.md` +3 −7
- `style.css` +10 −0
- `.claude/commands/preflight.md` +2 −6
- `.claude/commands/relpost.md` +1 −6
- `CHANGELOG.md` +6 −1
- `.claude/settings.json` +3 −1
- `.claude/commands/phase.md` +1 −1
- `.claude/skills/verify-ui/SKILL.md` +2 −0
- `sw.js` +1 −1
- `.claude/agents/relpost.md` +1 −0

</details>

<a id="v5.4.0"></a>
## v5.4.0 — 7 ноября 2026

✨ ресурсы и отдых: Бард 2014 восстанавливает Вдохновение на коротком отдыхе с 5 ур.; Дикий облик 2014 на 20 ур. без лимита; Чародейское восстановление 2014 на 20 ур. возвращает 4 единицы за короткий отдых; добавлены Восстановление магии 2024 и Гибкое колдовство: обмен ячеек и единиц чародейства, созданные сверх максимума ячейки исчезают на долгом отдыхе, единицы сверх максимума при обмене теряются; Магическое и Естественное восстановление выполняются на экране итога короткого отдыха; Знамение бросается автоматически после долгого отдыха, числа видны в итоге и тратятся по одному; выбор заклинаний для Мастерства заклинателя и Фирменных заклинаний; те же действия на заблокированном листе

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bf389be3...afe33ac4) · 16 файлов, +606 −97

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`afe33ac4`](https://github.com/D1MANYCH/dnd-app/commit/afe33ac4) v5.4.0: feat(ресурсы): отдых и ресурсы классов — Вдохновение барда, Дикий облик, Чародейское восстановление, Восстановление магии 2024, Гибкое колдовство, Знамение, выбор заклинаний Мастерства и Фирменных

**Файлы (16):**

- `app-ui.js` +176 −5
- `tests/headless.js` +140 −0
- `index.html` +53 −53
- `app-spells.js` +44 −2
- `docs/RELEASES.md` +38 −5
- `app-hp.js` +31 −2
- `data-2024.js` +28 −4
- `class-choices.js` +29 −0
- `docs/map.md` +13 −13
- `data.js` +18 −6
- `app-sheet2.js` +13 −3
- `rules.js` +7 −1
- `subclass-choices-data.js` +8 −0
- `CHANGELOG.md` +6 −1
- `app-wildshape.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.3.2"></a>
## v5.3.2 — 7 ноября 2026

🐛 установка для работы без интернета не зависает на замершем соединении: файл, по которому 20 секунд не приходят данные, скачивается заново, медленная сеть обрывом не считается

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fba229a4...bf389be3) · 7 файлов, +144 −85

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`21121eb1`](https://github.com/D1MANYCH/dnd-app/commit/21121eb1) fix(офлайн): неразрывные пробелы в сообщениях о сохранении для работы без интернета
- [`bf389be3`](https://github.com/D1MANYCH/dnd-app/commit/bf389be3) v5.3.2: fix(офлайн): установка для работы без интернета не зависает на замершем соединении, файл без данных 20 секунд скачивается заново

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +43 −17
- `sw.js` +27 −7
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-ui.js` +3 −3
- `docs/map.md` +2 −2

</details>

<a id="v5.3.1"></a>
## v5.3.1 — 7 ноября 2026

🐛 офлайн: установка для работы без интернета повторяет сбойные файлы, докачивает прерванную загрузку и пробует снова при появлении сети; при первом входе показаны прогресс и сообщение о готовности

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/30fd9299...fba229a4) · 19 файлов, +249 −88

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`25b07105`](https://github.com/D1MANYCH/dnd-app/commit/25b07105) chore(claude): отключён автовызов редких команд и скиллов
- [`fba229a4`](https://github.com/D1MANYCH/dnd-app/commit/fba229a4) v5.3.1: fix(офлайн): установка для работы без интернета повторяет сбойные файлы, докачивает прерванную загрузку и пробует снова при появлении сети; при первом входе показаны прогресс и сообщение о готовности

**Файлы (19):**

- `index.html` +53 −53
- `app-ui.js` +67 −9
- `sw.js` +50 −9
- `docs/RELEASES.md` +44 −5
- `data.js` +11 −3
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `.claude/skills/faza/SKILL.md` +3 −2
- `.claude/agents/verifier.md` +1 −1
- `.claude/commands/phase.md` +1 −1
- `.claude/commands/bump.md` +1 −0
- `.claude/commands/carry.md` +1 −0
- `.claude/commands/preflight.md` +1 −0
- `.claude/commands/relpost.md` +1 −0
- `.claude/commands/rules.md` +1 −0
- `.claude/commands/test.md` +1 −0
- `.claude/skills/release/SKILL.md` +1 −0
- `.claude/skills/verify-ui/SKILL.md` +1 −0
- `CLAUDE.md` +1 −0

</details>

<a id="v5.3.0"></a>
## v5.3.0 — 4 ноября 2026

✨ свой подкласс в редакции 2024: название, класс, умения по уровням, метка «авторский» в выборе подкласса и на «Развитии», экспорт и импорт; уровень умений от 3, Изобретателя в списке классов нет; название, занятое книжным подклассом, в том числе из 2014, не принимается

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/905c65be...30fd9299) · 8 файлов, +150 −82

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`30fd9299`](https://github.com/D1MANYCH/dnd-app/commit/30fd9299) v5.3.0: feat(подклассы): свой подкласс в редакции 2024: название, класс, умения по уровням, метка «авторский» в выборе подкласса и на «Развитии», экспорт и импорт; уровень умений от 3, Изобретателя в списке классов нет; название, занятое книжным подклассом, в том числе из 2014, не принимается

**Файлы (8):**

- `index.html` +54 −54
- `docs/RELEASES.md` +31 −5
- `tests/headless.js` +27 −5
- `data.js` +15 −6
- `app-progress.js` +12 −6
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v5.2.1"></a>
## v5.2.1 — 4 ноября 2026

🐛 неразрывный пробел в подсказке формы своего подкласса; релиз 5.2.0 выходит на сайт вместе с этой версией

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/cdebe2e4...905c65be) · 6 файлов, +102 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`905c65be`](https://github.com/D1MANYCH/dnd-app/commit/905c65be) v5.2.1: fix(подклассы): неразрывный пробел в подсказке формы своего подкласса; релиз 5.2.0 выходит на сайт вместе с этой версией

**Файлы (6):**

- `index.html` +54 −54
- `docs/RELEASES.md` +29 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v5.2.0"></a>
## v5.2.0 — 4 ноября 2026

✨ свой подкласс в редакции 2014: название, класс, умения по уровням, метка «авторский» в выборе подкласса и на «Развитии», экспорт и импорт; схема 51

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/52e7f870...cdebe2e4) · 14 файлов, +522 −94

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`cdebe2e4`](https://github.com/D1MANYCH/dnd-app/commit/cdebe2e4) v5.2.0: feat(подклассы): свой подкласс в редакции 2014: название, класс, умения по уровням, метка «авторский» в выборе подкласса и на «Развитии», экспорт и импорт; схема 51

**Файлы (14):**

- `app-progress.js` +168 −1
- `tests/headless.js` +136 −1
- `index.html` +74 −53
- `data.js` +58 −3
- `docs/map.md` +24 −24
- `docs/RELEASES.md` +37 −5
- `CHANGELOG.md` +6 −1
- `app-hp.js` +3 −3
- `style.css` +6 −0
- `app-migrate.js` +5 −0
- `history-stack.js` +2 −1
- `app-core.js` +1 −1
- `sw.js` +1 −1
- `app-io.js` +1 −0

</details>

<a id="v5.1.3"></a>
## v5.1.3 — 4 ноября 2026

🐛 Аура защиты не действует без сознания, в редакции 2024 — при любой недееспособности; подписи спасбросков обновляются сразу при смене состояния, падении до 0 ХП, лечении и отмене изменения ХП; на служебных экранах при открытии больше нет горизонтального сдвига страницы

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d99711ad...52e7f870) · 13 файлов, +151 −78

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`52e7f870`](https://github.com/D1MANYCH/dnd-app/commit/52e7f870) v5.1.3: fix(паладин): Аура защиты не действует без сознания, в редакции 2024 — при любой недееспособности; подписи спасбросков обновляются сразу при смене состояния, падении до 0 ХП, лечении и отмене изменения ХП; на служебных экранах при открытии больше нет горизонтального сдвига страницы

**Файлы (13):**

- `index.html` +56 −56
- `docs/RELEASES.md` +36 −5
- `app-conditions.js` +13 −0
- `data.js` +10 −2
- `docs/map.md` +6 −6
- `tests/rules-cases.js` +12 −0
- `CHANGELOG.md` +6 −1
- `rules.js` +5 −1
- `tools/bump-version.js` +2 −2
- `tools/phb-search.py` +2 −2
- `style.css` +1 −1
- `sw.js` +1 −1
- `tools/spell-book24-extract.py` +1 −1

</details>

<a id="v5.1.2"></a>
## v5.1.2 — 4 ноября 2026

🐛 у подкласса «Путь живого оружия» подписаны автор и книга (Exploring Eberron, Кит Бейкер); длинная подпись источника на кнопке выбора подкласса переносится под название

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/cf2c4bb4...d99711ad) · 7 файлов, +111 −91

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`d99711ad`](https://github.com/D1MANYCH/dnd-app/commit/d99711ad) v5.1.2: fix(подклассы): у «Пути живого оружия» подписаны автор и книга (Exploring Eberron, Кит Бейкер); длинная подпись источника на кнопке выбора подкласса переносится под название

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +32 −31
- `data.js` +16 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `style.css` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.1.1"></a>
## v5.1.1 — 4 ноября 2026

🐛 сокращены описания умений «Пути живого оружия»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1901679c...cf2c4bb4) · 7 файлов, +152 −77

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`c96acb40`](https://github.com/D1MANYCH/dnd-app/commit/c96acb40) Merge remote-tracking branch 'origin/main' into claude/quizzical-dirac-caff26
- [`0d08add6`](https://github.com/D1MANYCH/dnd-app/commit/0d08add6) Merge pull request #9 from D1MANYCH/claude/quizzical-dirac-caff26
- [`cf2c4bb4`](https://github.com/D1MANYCH/dnd-app/commit/cf2c4bb4) v5.1.1: fix(монах): сокращены описания умений «Пути живого оружия»

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +68 −6
- `data.js` +14 −6
- `subclass-choices-data.js` +8 −8
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v5.1.0"></a>
## v5.1.0 — 4 ноября 2026

✨ новый класс Изобретатель (Котёл всякой всячины Таши, редакция 2014): заклинания на Интеллекте с 1 уровня, половина уровня с округлением вверх в мультиклассе, инфузии (известно 4–12, предметов 2–6), специальности Алхимик, Артиллерист, Боевой кузнец и Бронник; лимит настройки 4/5/6 на 10/14/18 уровнях, Душа изобретения в спасбросках; в гримуаре 22 новых заклинания из его списка (всего 782), инструменты ремонтника в каталоге; длинный отдых не сбрасывает счётчики без восстановления

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2d555d0f...9f3c8408) · 28 файлов, +1278 −245

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9f3c8408`](https://github.com/D1MANYCH/dnd-app/commit/9f3c8408) v5.1.0: feat(классы): новый класс Изобретатель (Котёл всякой всячины Таши, редакция 2014): заклинания на Интеллекте с 1 уровня, половина уровня с округлением вверх в мультиклассе, инфузии (известно 4–12, предметов 2–6), специальности Алхимик, Артиллерист, Боевой кузнец и Бронник; лимит настройки 4/5/6 на 10/14/18 уровнях, Душа изобретения в спасбросках; в гримуаре 22 новых заклинания из его списка (всего 782), инструменты ремонтника в каталоге; длинный отдых не сбрасывает счётчики без восстановления

**Файлы (28):**

- `spells.js` +562 −73
- `data.js` +122 −13
- `index.html` +61 −57
- `docs/map.md` +57 −57
- `subclass-choices-data.js` +105 −0
- `tests/headless.js` +85 −8
- `class-choices.js` +63 −0
- `tests/rules-cases.js` +63 −0
- `docs/RELEASES.md` +52 −5
- `rules.js` +23 −4
- `notes-gen-data.js` +24 −0
- `app-inventory.js` +6 −4
- `app-spells.js` +6 −4
- `spell-effects.js` +9 −0
- `app-progress.js` +4 −4
- `app-combat.js` +7 −0
- `app-core.js` +4 −3
- `CHANGELOG.md` +6 −1
- `app-hp.js` +3 −3
- `manifest.json` +3 −3
- `app-settings.js` +2 −1
- `app-ui.js` +2 −1
- `start-equip-2014.js` +3 −0
- `app-creator.js` +2 −0
- `app-pdf.js` +1 −1
- `docs/ARCHITECTURE.md` +1 −1
- `README.md` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.35"></a>
## v5.0.35 — 4 ноября 2026

✨ Монах: подкласс «Путь живого оружия» из Exploring Eberron Кита Бейкера с меткой «авторский» — умения на 3, 6, 11 и 17 уровнях, выбор боевой дисциплины и совершенной формы; во вкладке «О приложении» — пометка о неофициальном статусе и атрибуция SRD 5.1

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9f3c8408...1901679c) · 10 файлов, +203 −108

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`97896542`](https://github.com/D1MANYCH/dnd-app/commit/97896542) fix(классы): неразрывные пробелы в описании Изобретателя в мастере
- [`1901679c`](https://github.com/D1MANYCH/dnd-app/commit/1901679c) v5.0.35: feat(монах): подкласс «Путь живого оружия» из Exploring Eberron Кита Бейкера с меткой «авторский» — умения на 3, 6, 11 и 17 уровнях, выбор боевой дисциплины и совершенной формы; во вкладке «О приложении» — пометка о неофициальном статусе и атрибуция SRD 5.1

**Файлы (10):**

- `index.html` +58 −53
- `docs/map.md` +44 −43
- `docs/RELEASES.md` +32 −5
- `subclass-choices-data.js` +36 −0
- `data.js` +21 −4
- `CHANGELOG.md` +6 −1
- `app-creator.js` +1 −1
- `README.en.md` +2 −0
- `README.md` +2 −0
- `sw.js` +1 −1

</details>

<a id="v5.0.34"></a>
## v5.0.34 — 4 ноября 2026

🐛 шапка «← Назад» на служебных экранах без отдельной плашки — фон экрана совпадает с шапкой; подпись синхронизации ярче, «Что хранится» выглядит ссылкой; закрытая форма записи скрыта от скринридера

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/644c1edb...2d555d0f) · 8 файлов, +207 −164

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2d555d0f`](https://github.com/D1MANYCH/dnd-app/commit/2d555d0f) v5.0.34: fix(сервис): шапка «← Назад» на служебных экранах без отдельной плашки — фон экрана совпадает с шапкой; подпись синхронизации ярче, «Что хранится» выглядит ссылкой; закрытая форма записи скрыта от скринридера

**Файлы (8):**

- `docs/map.md` +99 −99
- `index.html` +54 −54
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +4 −1
- `app-notes.js` +2 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.33"></a>
## v5.0.33 — 4 ноября 2026

🐛 неразрывный пробел в подписи «не расходуется» у многоразового предмета быстрого доступа

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/697fdf4d...644c1edb) · 7 файлов, +103 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`644c1edb`](https://github.com/D1MANYCH/dnd-app/commit/644c1edb) v5.0.33: fix(тексты): неразрывный пробел в подписи «не расходуется» у многоразового предмета быстрого доступа

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `app-inventory.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.32"></a>
## v5.0.32 — 4 ноября 2026

🐛 многоразовые предметы — книги, инструменты, фокусы — из слота не списываются: у них нет счётчика, нажатие показывает описание; тратятся зелья, свитки, стопки от 2 штук и расходники по названию (факел, стрелы, рацион, масло, чернила и т. п.)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ddef2814...697fdf4d) · 8 файлов, +126 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`697fdf4d`](https://github.com/D1MANYCH/dnd-app/commit/697fdf4d) v5.0.32: fix(быстрый доступ): многоразовые предметы — книги, инструменты, фокусы — из слота не списываются: у них нет счётчика, нажатие показывает описание; тратятся зелья, свитки, стопки от 2 штук и расходники по названию

**Файлы (8):**

- `index.html` +53 −53
- `docs/RELEASES.md` +31 −5
- `app-inventory.js` +13 −2
- `data.js` +10 −2
- `docs/map.md` +4 −4
- `tests/headless.js` +8 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.31"></a>
## v5.0.31 — 4 ноября 2026

🐛 «← Назад» на страницах сервиса срабатывает с первого клика и закреплён вверху при прокрутке; «Резервные копии» — последняя строка «Данных», список копий раскрывается под ней, раскрытая строка подсвечена; у строк «Данных» разные иконки; на ПК колонка страниц сервиса не шире 1040 px; на телефоне панель кнопок редактора заметок не листается вбок; уведомление пустого быстрого слота называет предмет; светлая тема темнее, подписи меню и героя на «Главной» на 1 px крупнее; сайт объявляет color-scheme, браузер не перекрашивает его сам

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/65d87450...ddef2814) · 10 файлов, +299 −233

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ddef2814`](https://github.com/D1MANYCH/dnd-app/commit/ddef2814) v5.0.31: fix(сервис): «← Назад» срабатывает с первого клика и закреплён вверху; «Резервные копии» — последняя строка «Данных» с раскрывающимся списком; разные иконки строк; колонка сервиса на ПК до 1040 px; панель заметок на телефоне не листается вбок; уведомление пустого слота называет предмет; светлая тема темнее; color-scheme

**Файлы (10):**

- `docs/map.md` +150 −150
- `index.html` +63 −61
- `docs/RELEASES.md` +33 −5
- `style.css` +28 −10
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `app-core.js` +5 −0
- `app-inventory.js` +1 −1
- `app-settings.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.30"></a>
## v5.0.30 — 3 ноября 2026

🐛 телефон в ландшафте (высота до 500 px): нижняя панель вкладок 44 px, иконка и подпись в одну строку; док быстрого доступа и кнопки мастера создания прокручиваются вместе с листом, а не висят поверх; баннер «Заполни основу персонажа» показывается сразу и не сдвигает лист

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/08fdb516...65d87450) · 8 файлов, +117 −67

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`65d87450`](https://github.com/D1MANYCH/dnd-app/commit/65d87450) v5.0.30: fix(телефон): ландшафт (высота до 500 px) — нижняя панель вкладок 44 px, док и кнопки мастера прокручиваются с листом, баннер «Заполни основу персонажа» не сдвигает лист

**Файлы (8):**

- `index.html` +53 −53
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `docs/map.md` +5 −5
- `style.css` +10 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `app-core.js` +1 −0

</details>

<a id="v5.0.29"></a>
## v5.0.29 — 3 ноября 2026

🐛 кнопки мастера создания, «+»/«−» покупки очков и кнопки окна повышения уровня — 44 px, у «+» и «−» один кегль; подсказка «почему нельзя дальше» в мастере — отдельной строкой над кнопками; сегменты-переключатели на узком экране — один ряд равной ширины; подвал окна повышения уровня переносится

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a61841b5...08fdb516) · 7 файлов, +174 −126

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`08fdb516`](https://github.com/D1MANYCH/dnd-app/commit/08fdb516) v5.0.29: fix(телефон): кнопки мастера создания, «+»/«−» покупки очков и кнопки окна повышения уровня — 44 px, у «+» и «−» один кегль; подсказка «почему нельзя дальше» в мастере — отдельной строкой над кнопками; сегменты-переключатели на узком экране — один ряд равной ширины; подвал окна повышения уровня переносится

**Файлы (7):**

- `docs/map.md` +60 −60
- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `style.css` +14 −4
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.28"></a>
## v5.0.28 — 3 ноября 2026

🐛 тексты: черта полуорка называется «Непоколебимость» без английского названия; «Засада» без «(Hide)»; метки книг «Ксанафар», «Таша», «Спеллджаммер»; в генераторе характеристик бонусы расы выбираются на «Главной»; подпись АСИ 2024 — «Либо взять общую черту»; в окне повышения уровня «+N от черты и характеристик»; у безоружного удара подпись «атака: мод. СИЛ +N»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b26e52b9...a61841b5) · 10 файлов, +115 −74

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`a61841b5`](https://github.com/D1MANYCH/dnd-app/commit/a61841b5) v5.0.28: fix(тексты): черта полуорка «Непоколебимость», «Засада» без «(Hide)», метки книг «Ксанафар»/«Таша»/«Спеллджаммер», бонусы расы в генераторе выбираются на «Главной», подпись АСИ 2024 «Либо взять общую черту», в окне повышения уровня «+N от черты и характеристик», подпись безоружного удара «атака: мод. СИЛ +N»

**Файлы (10):**

- `index.html` +53 −53
- `docs/RELEASES.md` +33 −5
- `data.js` +16 −8
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `app-asi.js` +1 −1
- `app-hp.js` +1 −1
- `app-inventory.js` +1 −1
- `data-2024.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.27"></a>
## v5.0.27 — 3 ноября 2026

🐛 неразрывный пробел в подписи фильтра «Только из «Мои заклинания»»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bf09509b...b26e52b9) · 7 файлов, +103 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b26e52b9`](https://github.com/D1MANYCH/dnd-app/commit/b26e52b9) v5.0.27: fix(вид): неразрывный пробел в подписи фильтра «Только из «Мои заклинания»»

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `app-spells.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.26"></a>
## v5.0.26 — 3 ноября 2026

🐛 в мастере «Шаг N из M» считает только непропущенные шаги; при покупке очков «Далее» недоступна, пока остались очки (подсказка «Потратьте все очки — осталось N»); скорость рас везде в метрах с футами в скобках — «9 м (30 фт)», «7,5 м (25 фт)»; в 2024 языки подписаны как «Языки персонажа», а не от вида; фильтр поиска заклинаний назван «Только из «Мои заклинания» · N»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4b193658...bf09509b) · 10 файлов, +209 −161

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`bf09509b`](https://github.com/D1MANYCH/dnd-app/commit/bf09509b) v5.0.26: fix(создание): в мастере «Шаг N из M» считает только непропущенные шаги; при покупке очков «Далее» недоступна, пока остались очки; скорость рас в метрах с футами в скобках; в 2024 языки подписаны как «Языки персонажа»; фильтр поиска заклинаний назван «Только из «Мои заклинания» · N»

**Файлы (10):**

- `data.js` +99 −91
- `index.html` +53 −53
- `docs/RELEASES.md` +33 −5
- `app-creator.js` +7 −1
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `app-combat.js` +3 −3
- `app-asi.js` +2 −1
- `app-spells.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.25"></a>
## v5.0.25 — 3 ноября 2026

🐛 подсказка лимитов подготовки по классам стоит сразу после «Подготовлено», до заговоров; в полосе ячеек пакт колдуна считается отдельно («Ячейки 3/3 · пакт 2/2»); в окне повышения уровня прирост пишется после числа («1ур.: 4 (+1)») и показаны ячейки пакта

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2403ec4f...4b193658) · 8 файлов, +135 −75

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4b193658`](https://github.com/D1MANYCH/dnd-app/commit/4b193658) v5.0.25: fix(магия): подсказка лимитов подготовки по классам стоит сразу после «Подготовлено», до заговоров; пакт колдуна в полосе ячеек считается отдельно; в окне повышения уровня прирост после числа и показаны ячейки пакта

**Файлы (8):**

- `index.html` +53 −53
- `docs/RELEASES.md` +31 −5
- `app-hp.js` +18 −3
- `app-spells.js` +10 −4
- `data.js` +10 −2
- `docs/map.md` +6 −6
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.24"></a>
## v5.0.24 — 3 ноября 2026

🐛 при повышении второго класса предлагается выбор его подкласса (раньше проверялся подкласс первого класса); Коллегия знаний 2024 — выборы «Дополнительное владение» (3 навыка, ставят владение) и «Магические открытия» (2 заклинания); «Источник вдохновения» 2024 — восстановление кости за ячейку без действия

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6195eab0...2403ec4f) · 9 файлов, +157 −82

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2403ec4f`](https://github.com/D1MANYCH/dnd-app/commit/2403ec4f) v5.0.24: fix(мультикласс): при повышении второго класса предлагается выбор его подкласса (раньше проверялся подкласс первого класса); Коллегия знаний 2024 — выборы «Дополнительное владение» (3 навыка, ставят владение) и «Магические открытия» (2 заклинания); «Источник вдохновения» 2024 — восстановление кости за ячейку без действия

**Файлы (9):**

- `index.html` +53 −53
- `docs/RELEASES.md` +32 −5
- `app-hp.js` +19 −13
- `class-choices.js` +16 −1
- `data-2024.js` +15 −1
- `data.js` +10 −2
- `docs/map.md` +5 −5
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.23"></a>
## v5.0.23 — 3 ноября 2026

🐛 бонус атаки и урон заклинаний без выбранной заклинательной характеристики берут лучшую характеристику класса (раньше — только мастерство); «Мучительный взрыв» добавляет мод. Харизмы к урону каждого луча «Мистического заряда» (2024 — к выбранному при первом броске заговору); заклинания подкласса (покровитель, домен, клятва) сами появляются в «Мои заклинания» как всегда подготовленные; после «+ Добавить» — подсказка нажать «Подготовить»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/493a5df9...6195eab0) · 8 файлов, +167 −69

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6195eab0`](https://github.com/D1MANYCH/dnd-app/commit/6195eab0) v5.0.23: fix(магия): бонус атаки и урон заклинаний без выбранной заклинательной характеристики берут лучшую характеристику класса (раньше — только мастерство); «Мучительный взрыв» добавляет мод. Харизмы к урону каждого луча «Мистического заряда» (2024 — к выбранному при первом броске заговору); заклинания подкласса (покровитель, домен, клятва) сами появляются в «Мои заклинания» как всегда подготовленные; после «+ Добавить» — подсказка нажать «Подготовить»

**Файлы (8):**

- `index.html` +53 −53
- `app-spells.js` +59 −1
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `tests/headless.js` +3 −2
- `sw.js` +1 −1

</details>

<a id="v5.0.22"></a>
## v5.0.22 — 3 ноября 2026

🐛 Скрытая атака — ресурс раз в ход с кнопкой «Бросить Nк6» (2014 и 2024); «Удача» на 20 ур. в 2014; строка «Увёртливость» в заметках класса; Скользкий ум даёт владение спасброском Мудрости (2024 — ещё Харизмы); подпись оружия обновляется после повышения характеристики; в окне броска урона видны кубы и итог

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/06728e53...493a5df9) · 12 файлов, +166 −76

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`493a5df9`](https://github.com/D1MANYCH/dnd-app/commit/493a5df9) v5.0.22: fix(плут): Скрытая атака — ресурс раз в ход с кнопкой «Бросить Nк6» (2014 и 2024); «Удача» на 20 ур. в 2014; строка «Увёртливость» в заметках класса; Скользкий ум даёт владение спасброском Мудрости (2024 — ещё Харизмы); подпись оружия обновляется после повышения характеристики; в окне броска урона видны кубы и итог

**Файлы (12):**

- `index.html` +53 −53
- `docs/RELEASES.md` +35 −5
- `app-ui.js` +26 −0
- `data.js` +20 −4
- `docs/map.md` +10 −10
- `CHANGELOG.md` +6 −1
- `rules.js` +7 −0
- `data-2024.js` +5 −1
- `app-inventory.js` +1 −1
- `sw.js` +1 −1
- `app-asi.js` +1 −0
- `app-core.js` +1 −0

</details>

<a id="v5.0.21"></a>
## v5.0.21 — 3 ноября 2026

🐛 неразрывные пробелы в подсказке выбора навыков черты «Одарённый»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f4865dc4...06728e53) · 7 файлов, +103 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`06728e53`](https://github.com/D1MANYCH/dnd-app/commit/06728e53) v5.0.21: fix(вид): неразрывные пробелы в подсказке выбора навыков черты «Одарённый»

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `app-asi.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.20"></a>
## v5.0.20 — 3 ноября 2026

🐛 компетентность из «Выборов класса» удваивает бонус мастерства навыка; плут может выбрать компетентность в воровских инструментах; счётчик повторного выбора компетентности показывает новые и изученные ранее; расы 2014 сразу получают свой навык (эльфы — Внимательность, полуорк — Запугивание и др.); у черты «Одарённый» (2014 и 2024) — выбор трёх навыков

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/78cec173...f4865dc4) · 11 файлов, +182 −74

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`f4865dc4`](https://github.com/D1MANYCH/dnd-app/commit/f4865dc4) v5.0.20: fix(навыки): компетентность из «Выборов класса» удваивает бонус мастерства навыка; плут может выбрать компетентность в воровских инструментах; счётчик повторного выбора компетентности показывает новые и изученные ранее; расы 2014 сразу получают свой навык (эльфы — Внимательность, полуорк — Запугивание и др.); у черты «Одарённый» (2014 и 2024) — выбор трёх навыков

**Файлы (11):**

- `index.html` +53 −53
- `docs/RELEASES.md` +34 −5
- `app-asi.js` +37 −0
- `docs/map.md` +9 −9
- `app-combat.js` +15 −0
- `data.js` +11 −2
- `rules.js` +9 −1
- `CHANGELOG.md` +6 −1
- `class-choices.js` +6 −1
- `data-2024.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.19"></a>
## v5.0.19 — 3 ноября 2026

🐛 в списке восстанавливаемых умений нет умений, которые ещё не открыты на уровне класса, и умений «каждый ход» (Хитрое действие, Невероятное уклонение до 5 ур., Таинственный арканум у колдуна ниже 11 ур.); итог отдыха показывает те же «Умения» и «Ячейки пакта: N → M», что и предпросмотр; кнопка — «Отдохнуть 1 час» / «Отдохнуть 8 часов»; подсказка у костей хитов в 2024 — «все восстанавливаются на продолжительном отдыхе»; в 2024 чип шапки — «Гер. вдохновение»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4841e3e8...78cec173) · 9 файлов, +120 −75

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`78cec173`](https://github.com/D1MANYCH/dnd-app/commit/78cec173) v5.0.19: fix(отдых): в списке восстанавливаемых умений нет неоткрытых и «каждый ход»; итог отдыха совпадает с предпросмотром; кнопки «Отдохнуть 1 час» / «Отдохнуть 8 часов»; подсказка костей хитов и чип «Гер. вдохновение» в 2024

**Файлы (9):**

- `index.html` +54 −54
- `docs/RELEASES.md` +32 −5
- `app-hp.js` +11 −6
- `data.js` +10 −2
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `app-combat.js` +1 −1
- `app-sheet2.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.18"></a>
## v5.0.18 — 3 ноября 2026

🐛 у мистического ловкача и мистического рыцаря на экране выборов при повышении уровня (с 3 уровня класса) появился блок «Заклинания» — прирост заговоров и известных заклинаний (2014) или подготовки (2024) по таблицам подкласса и кнопка перехода во вкладку «Заклинания»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8d609d9e...4841e3e8) · 7 файлов, +108 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4841e3e8`](https://github.com/D1MANYCH/dnd-app/commit/4841e3e8) v5.0.18: fix(повышение): блок «Заклинания» у мистического ловкача и мистического рыцаря на экране выборов при повышении уровня

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `app-hp.js` +4 −2
- `sw.js` +1 −1

</details>

<a id="v5.0.17"></a>
## v5.0.17 — 3 ноября 2026

🐛 мистический ловкач и мистический рыцарь — ячейки заклинаний появляются сразу после выбора подкласса (раньше только после следующего повышения); добавлены лимиты заговоров и известных заклинаний (2014: ловкач 3→4, рыцарь 2→3 заговора, известных 3→13) и подготовки (2024); поиск заклинаний помечает список волшебника как свой

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f231a104...8d609d9e) · 11 файлов, +146 −81

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`8d609d9e`](https://github.com/D1MANYCH/dnd-app/commit/8d609d9e) v5.0.17: fix(магия): мистический ловкач и мистический рыцарь — ячейки заклинаний сразу после выбора подкласса, лимиты заговоров и известных заклинаний (2014) и подготовки (2024); поиск заклинаний помечает список волшебника как свой

**Файлы (11):**

- `index.html` +53 −53
- `docs/RELEASES.md` +34 −5
- `app-spells.js` +18 −7
- `data.js` +16 −4
- `docs/map.md` +8 −8
- `CHANGELOG.md` +6 −1
- `data-2024.js` +5 −1
- `tests/headless.js` +3 −1
- `sw.js` +1 −1
- `app-hp.js` +1 −0
- `app-progress.js` +1 −0

</details>

<a id="v5.0.16"></a>
## v5.0.16 — 3 ноября 2026

🐛 в светлой теме заголовки разделов — в тёмном оттенке акцента (--accent-ink): контраст к фону не ниже 4,5:1 у всех акцентов (рубин 4,43 → 6,10, золото 3,08 → 4,57, изумруд 3,72 → 5,22, серебро 3,94 → 5,78, янтарь 4,03 → 5,70); в тёмной теме без изменений

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/def04fb1...f231a104) · 7 файлов, +104 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`f231a104`](https://github.com/D1MANYCH/dnd-app/commit/f231a104) v5.0.16: fix(вид): в светлой теме заголовки разделов — в тёмном оттенке акцента (--accent-ink), контраст к фону не ниже 4,5:1 у всех акцентов; в тёмной теме без изменений

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `style.css` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.15"></a>
## v5.0.15 — 2 ноября 2026

🐛 персонаж из «Готовых билдов» создаётся с зафиксированной основой — кнопки «Сохранить и зафиксировать основу» на «Главной» больше нет; у 36 билдов 2014 заданы навыки класса (2, у барда и следопыта 3, у плута 4) без повторов с предысторией и расой — панель навыков класса сразу показывает «Выбрано: N/N»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d0093893...def04fb1) · 9 файлов, +168 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`def04fb1`](https://github.com/D1MANYCH/dnd-app/commit/def04fb1) v5.0.15: fix(билды): персонаж из «Готовых билдов» создаётся с зафиксированной основой — кнопки «Сохранить и зафиксировать основу» на «Главной» больше нет; у 36 билдов 2014 заданы навыки класса (2, у барда и следопыта 3, у плута 4) без повторов с предысторией и расой — панель навыков класса сразу показывает «Выбрано: N/N»

**Файлы (9):**

- `index.html` +53 −53
- `docs/RELEASES.md` +32 −5
- `character-builds.js` +36 −0
- `tests/headless.js` +23 −0
- `data.js` +10 −2
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `app-builds.js` +3 −0
- `sw.js` +1 −1

</details>

<a id="v5.0.14"></a>
## v5.0.14 — 2 ноября 2026

🐛 линии под шапкой и над панелью вкладок — в цвет выбранного акцента (было всегда янтарное #f38536); «← Назад» на служебных экранах (Настройки, Отдых, Данные, О версии, справочники) и «← Выйти» в мастере создания — слева от заголовка; на телефоне до 640 px 9 чипов акцента в «Настройках» — сеткой 3×3 по 44 px (было 5 + 4)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7d948441...d0093893) · 7 файлов, +114 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`d0093893`](https://github.com/D1MANYCH/dnd-app/commit/d0093893) v5.0.14: fix(вид): линии под шапкой и над панелью вкладок — в цвет выбранного акцента; «← Назад» и «← Выйти» слева от заголовка; на телефоне чипы акцента сеткой 3×3 по 44 px

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +31 −7
- `data.js` +10 −2
- `style.css` +10 −1
- `CHANGELOG.md` +6 −1
- `docs/map.md` +3 −3
- `sw.js` +1 −1

</details>

<a id="v5.0.13"></a>
## v5.0.13 — 2 ноября 2026

🐛 на ширине 641–1023 px кубы и кнопки атаки и урона на «Бою» — не меньше 44 px, как на телефоне (было 40×40 и высота 30); на ПК шире 1023 px размеры прежние

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/799a68a8...7d948441) · 10 файлов, +125 −67

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`482d1886`](https://github.com/D1MANYCH/dnd-app/commit/482d1886) chore(ci): Dependabot раз в месяц предлагает одним PR обновления действий GitHub Actions
- [`1f4036e0`](https://github.com/D1MANYCH/dnd-app/commit/1f4036e0) chore(ci): Bump the actions group with 2 updates (#8)
- [`7d948441`](https://github.com/D1MANYCH/dnd-app/commit/7d948441) v5.0.13: fix(бой): на ширине 641–1023 px кубы и кнопки атаки и урона на «Бою» — не меньше 44 px, как на телефоне (было 40×40 и высота 30); на ПК шире 1023 px размеры прежние

**Файлы (10):**

- `index.html` +53 −53
- `docs/RELEASES.md` +36 −5
- `data.js` +10 −2
- `.github/dependabot.yml` +11 −0
- `CHANGELOG.md` +6 −1
- `docs/map.md` +3 −3
- `style.css` +3 −0
- `.github/workflows/claude-code-review.yml` +1 −1
- `.github/workflows/tests.yml` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.12"></a>
## v5.0.12 — 2 ноября 2026

🔧 чистка: комментарии о снятом тестовом режиме ?rd=1 (redesign.css, isRedesign) приведены к текущему коду; поведение не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/41631027...799a68a8) · 10 файлов, +111 −70

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`799a68a8`](https://github.com/D1MANYCH/dnd-app/commit/799a68a8) v5.0.12: chore(чистка): комментарии о снятом тестовом режиме ?rd=1 (redesign.css, isRedesign) приведены к текущему коду; поведение не меняется

**Файлы (10):**

- `index.html` +53 −53
- `docs/RELEASES.md` +33 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `style.css` +2 −2
- `tools/style-snap.js` +2 −2
- `app-core.js` +1 −1
- `icons.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.11"></a>
## v5.0.11 — 2 ноября 2026

🔧 лицензии иконок: описания в NOTICE.txt для характеристик, классов, состояний и школ магии приведены к фактическим файлам (WebP вместо SVG/PNG, размеры и прозрачность)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e2525207...41631027) · 12 файлов, +121 −179

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`41631027`](https://github.com/D1MANYCH/dnd-app/commit/41631027) v5.0.11: chore(ассеты): описания NOTICE.txt иконок характеристик, классов, состояний и школ магии приведены к фактическим файлам WebP; путь к находкам плейтеста в playtest-triage; SETUP-PLAN.md перенесён в архив

**Файлы (12):**

- `index.html` +53 −53
- `SETUP-PLAN.md` +0 −101
- `docs/RELEASES.md` +35 −5
- `assets/schools/NOTICE.txt` +9 −9
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `.claude/commands/playtest-triage.md` +1 −1
- `assets/abilities/NOTICE.txt` +1 −1
- `assets/classes/NOTICE.txt` +1 −1
- `assets/conditions/NOTICE.txt` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.10"></a>
## v5.0.10 — 28 октября 2026

🐛 на телефоне на «Бою» КД и хиты числом не повторяют шапку — остались инициатива, скорость, полоса хитов и урон/лечение; урон оружия с типом («3 дробящего», «1к8+2 колющего»), у безоружного удара одно число вместо «1+1»; «Бросить к20» доступна при пустом наборе кубов; на «Личности» текст умения предыстории целиком, строка «Книги» убрана; у свёрнутых записей — первая строка текста или «пусто» вместо счётчика символов

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2b709d84...e2525207) · 9 файлов, +123 −80

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e2525207`](https://github.com/D1MANYCH/dnd-app/commit/e2525207) v5.0.10: fix(бой, личность): на телефоне на «Бою» КД и хиты числом не повторяют шапку — остались инициатива, скорость, полоса хитов и урон/лечение; урон оружия с типом («3 дробящего», «1к8+2 колющего»), у безоружного удара одно число вместо «1+1»; «Бросить к20» доступна при пустом наборе кубов; на «Личности» текст умения предыстории целиком, строка «Книги» убрана; у свёрнутых записей — первая строка текста или «пусто» вместо счётчика символов

**Файлы (9):**

- `index.html` +53 −53
- `docs/RELEASES.md` +32 −5
- `style.css` +12 −4
- `app-sheet2.js` +5 −10
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +3 −3
- `app-notes.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.9"></a>
## v5.0.9 — 28 октября 2026

🐛 на «Главной» кнопка «Повысить» залитая только когда хватает опыта, кнопки отдыха одной ширины, скорость в футах, «нет» у вдохновения без красного; на телефоне строка «Бонус мастерства · Пассивная Внимательность» только на «Характ.», умения и черты списком, заголовки чисел над числами; названия билдов «Договор клинка», «Гулкий клинок» по-русски

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fd933665...2b709d84) · 9 файлов, +134 −72

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2b709d84`](https://github.com/D1MANYCH/dnd-app/commit/2b709d84) v5.0.9: fix(лист): на «Главной» кнопка «Повысить» залитая только когда хватает опыта, кнопки отдыха одной ширины, скорость в футах, «нет» у вдохновения без красного; на телефоне строка «Бонус мастерства · Пассивная Внимательность» только на «Характ.», умения и черты списком, заголовки чисел над числами; названия билдов «Договор клинка», «Гулкий клинок» по-русски

**Файлы (9):**

- `index.html` +53 −53
- `docs/RELEASES.md` +32 −5
- `style.css` +20 −0
- `app-sheet2.js` +7 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +3 −3
- `character-builds.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v5.0.8"></a>
## v5.0.8 — 28 октября 2026

🐛 экран «Мир» с заголовком, пока он открыт — кнопка ☰ подсвечена; «Выгрузить/Загрузить» в разделах спрятаны в меню «···»; в каждом ряду одна залитая кнопка («Архетипы», «＋ Своего» — с рамкой); в пустых списках нет второй «+ Добавить»; «НПС» вместо «NPC», без «SRD» в тексте; монеты в кошеле по убыванию: платина, золото, электрум, серебро, медь, в размене тот же порядок, блок «Размен» под монетами; поле поиска в Сумке мельче (18 вместо 24); кнопка рюкзака — «Рюкзак надет / снят»; в форме предмета «Каталог снаряжения» и «Каталог магических предметов» помещаются, кнопки ×1…×20 44 px, «?» 24 px, флажок «Требует настройки» 20 px в цвет темы

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/db87e5a7...fd933665) · 11 файлов, +201 −134

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`fd933665`](https://github.com/D1MANYCH/dnd-app/commit/fd933665) v5.0.8: fix(мир, сумка): экран «Мир» с заголовком и подсветкой ☰, «Выгрузить/Загрузить» в меню «···», по одной залитой кнопке в ряду, монеты по убыванию, поле поиска в Сумке 18, кнопка «Рюкзак надет / снят», формы предмета с каталогами без переполнения

**Файлы (11):**

- `index.html` +88 −90
- `docs/map.md` +28 −28
- `docs/RELEASES.md` +34 −5
- `style.css` +25 −0
- `data.js` +10 −2
- `app-party.js` +5 −5
- `CHANGELOG.md` +6 −1
- `app-core.js` +2 −0
- `app-inventory.js` +1 −1
- `app-ui.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.7"></a>
## v5.0.7 — 28 октября 2026

🐛 на телефоне названия заклинаний и поле поиска мельче (18 вместо 24), Мод/СЛ/Атака без рамок, пустой блок «Ячейки» скрыт — ячейки в полосе над панелью; убрана кнопка «Продолжительный отдых» в блоке ячеек; «Найти заклинание» → «Каталог»; счётчик «Известно 2/2 · Заговоры 2/2» вместо приписки в скобках; в каталоге поле поиска на всю ширину 44 px, «+ Добавить» 44 px, редакции «PH14/PH24», компоненты «В, С, М» вместо «V,S,M»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e5da610e...db87e5a7) · 8 файлов, +171 −109

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`db87e5a7`](https://github.com/D1MANYCH/dnd-app/commit/db87e5a7) v5.0.7: fix(магия): на телефоне названия заклинаний и поле поиска мельче (18 вместо 24), Мод/СЛ/Атака без рамок, пустой блок «Ячейки» скрыт — ячейки в полосе над панелью; убрана кнопка «Продолжительный отдых» в блоке ячеек; «Найти заклинание» → «Каталог»; счётчик «Известно 2/2 · Заговоры 2/2» вместо приписки в скобках; в каталоге поле поиска на всю ширину 44 px, «+ Добавить» 44 px, редакции «PH14/PH24», компоненты «В, С, М» вместо «V,S,M»

**Файлы (8):**

- `index.html` +56 −57
- `docs/map.md` +30 −30
- `docs/RELEASES.md` +31 −5
- `app-spells.js` +18 −13
- `style.css` +19 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.6"></a>
## v5.0.6 — 28 октября 2026

🐛 Отдых одним экраном: короткий и продолжительный отдых видны сразу, у каждого — что восстановится у этого персонажа (короткий: кости хитов к8 + ТЕЛ с −/+, ячейки пакта, умения на короткий отдых; продолжительный: хиты до максимума, кости хитов +N, ячейки, умения, истощение −1, сгорающие временные хиты), строка правил (не чаще раза в 24 часа, нужен хотя бы 1 хит) и одна кнопка «Отдохнуть» 48 px вместо двух шагов; на ПК — две колонки. Единый термин «продолжительный отдых» вместо «длинный»/«долгий» в интерфейсе, подсказках, глоссарии и Отряде.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9b8bbd49...e5da610e) · 18 файлов, +265 −173

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e5da610e`](https://github.com/D1MANYCH/dnd-app/commit/e5da610e) v5.0.6: fix(отдых): короткий и продолжительный отдых одним экраном с превью восстановления и кнопкой «Отдохнуть», единый термин «продолжительный отдых"

**Файлы (18):**

- `index.html` +73 −74
- `app-hp.js` +70 −51
- `docs/RELEASES.md` +41 −6
- `docs/map.md` +20 −20
- `style.css` +26 −0
- `data.js` +10 −2
- `glossary-data.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-spells.js` +3 −3
- `app-ui.js` +3 −3
- `app-help.js` +2 −2
- `app-inventory.js` +1 −1
- `app-party.js` +1 −1
- `app-sheet2.js` +1 −1
- `app-wildshape.js` +1 −1
- `rules.js` +1 −1
- `sw.js` +1 −1
- `tests/headless.js` +1 −1

</details>

<a id="v5.0.5"></a>
## v5.0.5 — 28 октября 2026

🐛 на телефоне подсветка при наведении больше не залипает после нажатия — правила наведения работают только с мышью; кнопки сведены к трём видам: главная залитая 48 px, второстепенная с рамкой 44 px, ссылка текстом; все цели нажатия на телефоне не меньше 44 px; кнопки «Короткий» и «Длинный» отдых на Главной — с рамкой вместо заливки; пустой «Быстрый доступ» занимает одну строку «＋ Закрепить»; кнопка кубиков стоит в правом краю панели быстрого доступа и не перекрывает числа справа; в шапке подписи «КД» и «Вдохновение»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e0e30946...9b8bbd49) · 9 файлов, +631 −497

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9b8bbd49`](https://github.com/D1MANYCH/dnd-app/commit/9b8bbd49) v5.0.5: fix(интерфейс): на телефоне подсветка при наведении не залипает, кнопки сведены к трём видам, цели нажатия не меньше 44 px, компактный «Быстрый доступ», подписи «КД» и «Вдохновение» в шапке

**Файлы (9):**

- `style.css` +424 −340
- `docs/map.md` +92 −92
- `index.html` +55 −55
- `docs/RELEASES.md` +33 −5
- `data.js` +10 −2
- `app-inventory.js` +9 −0
- `CHANGELOG.md` +6 −1
- `app-combat.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.4"></a>
## v5.0.4 — 28 октября 2026

🐛 заклинатель с одним классом без выбранной заклинательной характеристики теперь берёт её по классу — у колдуна из мастера СЛ и атака заклинаниями считались без модификатора (СЛ 10 и +2 вместо 13 и +5 при Харизме 16–17)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6c8dd435...e0e30946) · 8 файлов, +127 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e0e30946`](https://github.com/D1MANYCH/dnd-app/commit/e0e30946) v5.0.4: fix(магия): заклинатель с одним классом без выбранной заклинательной характеристики берёт её по классу

**Файлы (8):**

- `index.html` +53 −53
- `docs/RELEASES.md` +31 −5
- `tests/rules-cases.js` +22 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `rules.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v5.0.3"></a>
## v5.0.3 — 28 октября 2026

🐛 лимит заговоров в гримуаре, кнопка «Снять подготовку», число ячеек не выше таблицы класса

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e0a28c54...6c8dd435) · 7 файлов, +117 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6c8dd435`](https://github.com/D1MANYCH/dnd-app/commit/6c8dd435) v5.0.3: fix(магия): лимит заговоров в гримуаре, кнопка «Снять подготовку», число ячеек не выше таблицы класса

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `data.js` +11 −3
- `app-spells.js` +12 −1
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v5.0.2"></a>
## v5.0.2 — 25 октября 2026

🐛 Мастер создания на телефоне: действия — видимые кнопки, таблица характеристик помещается в экран, короткая подсказка внизу экрана, крупнее список черт

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/aaa19539...e0a28c54) · 8 файлов, +167 −113

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e0a28c54`](https://github.com/D1MANYCH/dnd-app/commit/e0a28c54) v5.0.2: fix(мастер): на телефоне действия видимыми кнопками, таблица характеристик помещается в экран, короткая подсказка внизу, крупнее список черт

**Файлы (8):**

- `index.html` +53 −53
- `docs/map.md` +43 −43
- `docs/RELEASES.md` +29 −4
- `style.css` +23 −7
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-creator.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v5.0.1"></a>
## v5.0.1 — 25 октября 2026

🐛 Кнопка «↑ Повысить» на телефоне — во всю ширину и выше; на листе новый блок «Черты»: полученные черты с описанием по нажатию

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5bbe0717...aaa19539) · 8 файлов, +164 −91

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`f831a486`](https://github.com/D1MANYCH/dnd-app/commit/f831a486) Merge pull request #7 from D1MANYCH/rd-final
- [`aaa19539`](https://github.com/D1MANYCH/dnd-app/commit/aaa19539) v5.0.1: fix(лист): кнопка «Повысить» на телефоне шире и выше, новый блок «Черты» с описанием по нажатию

**Файлы (8):**

- `index.html` +53 −53
- `docs/RELEASES.md` +57 −31
- `app-sheet2.js` +33 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +3 −3
- `sw.js` +1 −1
- `style.css` +1 −0

</details>

<a id="v5.0.0"></a>
## v5.0.0 — 25 октября 2026

✨ Новый внешний вид для всех: оформление тестового режима редизайна (?rd=1) стало основным, параметр ?rd и старое оформление удалены, акцентный пресет по умолчанию — «Янтарь» (ember), авто-акцент по классу выключен. Создание персонажа — пошаговый мастер на весь экран: основа, раса, класс, предыстория, характеристики, выборы, уровни (стартовый уровень 1–20), снаряжение, заклинания, итог; панель «Далее» внизу пишет, чего не хватает; пустые шаги пропускаются; лимит заклинаний по классу на шаге заклинаний.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3022a599...5bbe0717) · 29 файлов, +2981 −1641

<details><summary>Коммиты и файлы</summary>

**Коммиты (4):**

- [`5338961f`](https://github.com/D1MANYCH/dnd-app/commit/5338961f) chore(редизайн): РД-Ф в работе и мастер создания МАСТ-1…5 — без выпуска версии
- [`8cf579ee`](https://github.com/D1MANYCH/dnd-app/commit/8cf579ee) chore(инструменты): check-theme — токены --rd-* редизайна одинаковы в обеих темах, исключены из паритета dark↔light
- [`b3a9323e`](https://github.com/D1MANYCH/dnd-app/commit/b3a9323e) chore(мастер): неразрывные пробелы после предлогов в текстах мастера создания (check-typo)
- [`5bbe0717`](https://github.com/D1MANYCH/dnd-app/commit/5bbe0717) v5.0.0: feat(редизайн): новый внешний вид стал основным, пошаговый мастер создания персонажа

**Файлы (29):**

- `style.css` +893 −321
- `app-creator.js` +1164 −29
- `redesign.css` +0 −766
- `docs/map.md` +219 −219
- `app-help.js` +197 −41
- `index.html` +82 −76
- `tools/style-snap.js` +142 −0
- `start-equip-2014.js` +67 −2
- `docs/RELEASES.md` +57 −5
- `app-inventory.js` +13 −44
- `app-asi.js` +34 −13
- `app-settings.js` +11 −31
- `app-hp.js` +10 −28
- `app-core.js` +20 −17
- `app-combat.js` +21 −10
- `app-sheet2.js` +7 −19
- `data.js` +10 −2
- `tests/headless.js` +5 −7
- `tools/check-theme.js` +9 −0
- `app-spells.js` +4 −3
- `CHANGELOG.md` +6 −1
- `app-desktop.js` +2 −2
- `sw.js` +2 −2
- `app-home.js` +1 −1
- `history-stack.js` +1 −1
- `icons.js` +1 −1
- `app-dice.js` +1 −0
- `app-notes.js` +1 −0
- `app-ui.js` +1 −0

</details>

<a id="v4.47.22"></a>
## v4.47.22 — 25 октября 2026

🔧 тестовый режим (?rd=1): РД-15 — приёмка режима: контраст кнопок в светлой теме для пресетов «Золото» и «Янтарь», видимые линии главной в светлой, красная «Очистить» в журнале сессии, «−» в тосте ХП, отклик кнопки кубов на наведение; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/46b3b7ad...3022a599) · 9 файлов, +121 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3022a599`](https://github.com/D1MANYCH/dnd-app/commit/3022a599) v4.47.22: chore(стили): РД-15 — приёмка тестового режима (?rd=1): контраст кнопок в светлой теме для пресетов «Золото» и «Янтарь», видимые линии главной в светлой, красная «Очистить» в журнале сессии, «−» в тосте ХП, отклик кнопки кубов на наведение; вид без режима не меняется

**Файлы (9):**

- `index.html` +53 −53
- `docs/RELEASES.md` +32 −5
- `redesign.css` +13 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +3 −3
- `docs/map.md` +2 −2
- `app-hp.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.47.21"></a>
## v4.47.21 — 25 октября 2026

🔧 РД-14 — иконки вместо эмодзи в тестовом режиме редизайна (?rd=1): эмодзи в интерфейсе и данных (кнопки, меню, журнал, тосты, состояния, монстры, классовые выборы) заменяются линейными иконками со штрихом 1.5 размером около строки; в списках выбора, подсказках и подписях для экранных дикторов эмодзи убираются; введённый пользователем текст не меняется; значок кубика у бонусов навыков и спасбросков — векторный; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/198e8880...46b3b7ad) · 8 файлов, +285 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`46b3b7ad`](https://github.com/D1MANYCH/dnd-app/commit/46b3b7ad) v4.47.21: chore(стили): РД-14 — иконки вместо эмодзи в тестовом режиме редизайна (?rd=1); вид без режима не меняется

**Файлы (8):**

- `icons.js` +159 −0
- `index.html` +53 −53
- `docs/RELEASES.md` +31 −5
- `redesign.css` +22 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.47.20"></a>
## v4.47.20 — 24 октября 2026

🔧 тестовый режим редизайна (?rd=1): РД-13 — статус-бар, кнопка кубов, меню ☰, журнал сессии, попап преимущества, расовые бонусы, классовые выборы, ASI, приветствие и тур без коробок, подложек, свечений и масштаба; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0e30c5c7...198e8880) · 7 файлов, +186 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`198e8880`](https://github.com/D1MANYCH/dnd-app/commit/198e8880) v4.47.20: chore(стили): РД-13 — статус-бар, кнопка кубов, меню ☰, журнал сессии, попап преимущества, расовые бонусы, классовые выборы, ASI, приветствие и тур в тестовом режиме редизайна (?rd=1) без коробок, подложек, свечений и масштаба; вид без режима не меняется

**Файлы (7):**

- `index.html` +53 −53
- `redesign.css` +83 −0
- `docs/RELEASES.md` +30 −5
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.47.19"></a>
## v4.47.19 — 23 октября 2026

🔧 стили: РД-12 — карточки выбора в тестовом режиме редизайна (?rd=1): черты и плитки характеристик в окне повышения — фон, рамка и скругление 4, выбранная — полоса 3 px слева, ромб и название акцентом, совет билда — рамка цвета магии, недоступная — пунктир; в разборе КД цвет бонуса и штрафа — полосой слева вместо заливки; активные эффекты и заглушки загрузки — скругление 4; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1d9bb6b9...0e30c5c7) · 7 файлов, +125 −64

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0e30c5c7`](https://github.com/D1MANYCH/dnd-app/commit/0e30c5c7) v4.47.19: chore(стили): РД-12 — карточки выбора в тестовом режиме редизайна (?rd=1): черты и плитки характеристик в окне повышения — фон, рамка и скругление 4, выбранная — полоса 3 px слева, ромб и название акцентом, совет билда — рамка цвета магии, недоступная — пунктир; в разборе КД цвет бонуса и статуса — полосой слева вместо заливки; активные эффекты и заглушки загрузки — скругление 4; вид без режима не меняется

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `redesign.css` +23 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.47.18"></a>
## v4.47.18 — 23 октября 2026

🔧 РД-11 — «Личность» и разнос блоков в тестовом режиме редизайна (?rd=1): на «Личности» сверху раса, предыстория с умением, мировоззрение и книги; с шапки «Главной» убрана строка расы и предыстории, при невыбранном в развитии — ссылка «Осталось выбрать →»; прихвостни перенесены с листа на «Бой»; на «Магии» вместо карточки заклинательной характеристики — строка «Характеристика · Мод. · СЛ · Атака» (у мультикласса — по классам), карточка возвращается при снятой фиксации; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/18030323...1d9bb6b9) · 8 файлов, +176 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1d9bb6b9`](https://github.com/D1MANYCH/dnd-app/commit/1d9bb6b9) v4.47.18: chore(стили): РД-11 — «Личность» и разнос блоков в тестовом режиме редизайна (?rd=1): раса, предыстория, мировоззрение и книги на «Личности»; прихвостни на «Бой»; на «Магии» строка заклинательной характеристики вместо карточки; вид без режима не меняется

**Файлы (8):**

- `index.html` +53 −53
- `app-sheet2.js` +60 −4
- `docs/RELEASES.md` +31 −5
- `redesign.css` +13 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.47.17"></a>
## v4.47.17 — 23 октября 2026

🔧 РД-10 — Сумка и поиск в тестовом режиме редизайна (?rd=1): поле «найти или создать» вверху Сумки и Магии — ищет среди своих предметов, каталога снаряжения и магических предметов / своих заклинаний и всей базы заклинаний, при отсутствии точного совпадения первая строка «Создать «…»» открывает форму с этим названием; список Сумки разделён на «Экипировано» и «Рюкзак», справа статус «Надет / В руках / На поясе», «×N» только при количестве не 1; под списком «Нагрузка: n / m слотов», при перегрузе — ⚠; кошелёк — монеты строкой «название · − число +» с кнопками 44×44, строка веса «Вес: … фнт · мешочки · до … монет»; блок «Размен» с полями «Отдаю / Получаю» и кнопкой «Разменять»; на ПК от 1280 px Сумка в две колонки; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3b9d09cd...18030323) · 8 файлов, +393 −96

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`18030323`](https://github.com/D1MANYCH/dnd-app/commit/18030323) v4.47.17: chore(стили): РД-10 — Сумка и поиск в тестовом режиме редизайна (?rd=1): поиск «найти или создать», Экипировано/Рюкзак, нагрузка, кошелёк и размен, две колонки на ПК

**Файлы (8):**

- `app-inventory.js` +185 −2
- `index.html` +67 −54
- `docs/map.md` +32 −31
- `redesign.css` +61 −0
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.47.16"></a>
## v4.47.16 — 23 октября 2026

🐛 стили: РД-9 — вёрстка в тестовом режиме редизайна (?rd=1): таблицы «Характеристики» и «Спасброски» не налезают друг на друга на ширине около 1080 — колонки переносятся, когда не помещаются; на ПК док быстрого доступа — сетка 2×2, иконка слева, название в две строки

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bccba3c6...3b9d09cd) · 7 файлов, +109 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3b9d09cd`](https://github.com/D1MANYCH/dnd-app/commit/3b9d09cd) v4.47.16: fix(стили): РД-9 — вёрстка в тестовом режиме редизайна (?rd=1): таблицы «Характеристики» и «Спасброски» не налезают друг на друга на ширине около 1080, на ПК док быстрого доступа — сетка 2×2

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `redesign.css` +7 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.47.15"></a>
## v4.47.15 — 23 октября 2026

🐛 стили: РД-9 — неразрывные пробелы в подсказках окна «Иконка слота» и сообщениях о загрузке своей картинки

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b57bc74b...bccba3c6) · 7 файлов, +107 −69

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`bccba3c6`](https://github.com/D1MANYCH/dnd-app/commit/bccba3c6) v4.47.15: fix(стили): РД-9 — неразрывные пробелы в подсказках окна «Иконка слота» и сообщениях о загрузке своей картинки

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `app-inventory.js` +5 −5
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.47.14"></a>
## v4.47.14 — 23 октября 2026

🔧 стили: РД-9 — иконки слотов быстрого доступа в тестовом режиме редизайна (?rd=1): 8 пресетов для заклинаний (огонь, лёд, молния, лечение, защита, стрелы, тьма, природа) и 12 для расходников (зелье лечения, зелье, яд, эликсир, святая вода, алхимический огонь, масло, свиток, трава, самоцвет, рацион, факел) — векторные, двухтонные, на плитке со свечением в цвет пресета; без выбора иконка подбирается по названию, категории предмета или школе заклинания; кнопка «Иконка слота» в карточке закреплённого предмета или заклинания открывает окно с двумя сетками, «Загрузить свою» и «По умолчанию»; своя картинка обрезается до квадрата 96×96 и сжимается до 10 КБ, хранится в слоте персонажа, сохраняется после перезагрузки и в бэкапе; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2a942bbb...b57bc74b) · 10 файлов, +342 −73

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b57bc74b`](https://github.com/D1MANYCH/dnd-app/commit/b57bc74b) v4.47.14: chore(стили): РД-9 — иконки слотов быстрого доступа в тестовом режиме редизайна (?rd=1): 8 пресетов для заклинаний и 12 для расходников, векторные, двухтонные, на плитке со свечением; без выбора иконка подбирается по названию, категории или школе; кнопка «Иконка слота» открывает окно с двумя сетками, «Загрузить свою» и «По умолчанию»; своя картинка 96×96 до 10 КБ хранится в слоте персонажа и в бэкапе; вид без режима не меняется

**Файлы (10):**

- `app-inventory.js` +139 −7
- `index.html` +53 −53
- `icons.js` +47 −0
- `docs/RELEASES.md` +33 −5
- `tests/headless.js` +26 −0
- `redesign.css` +23 −0
- `data.js` +10 −2
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.47.13"></a>
## v4.47.13 — 23 октября 2026

🐛 РД-8 — неразрывный пробел в двух подсказках быстрого доступа

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7de88e0a...2a942bbb) · 7 файлов, +103 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2a942bbb`](https://github.com/D1MANYCH/dnd-app/commit/2a942bbb) v4.47.13: fix(стили): РД-8 — неразрывный пробел в двух подсказках быстрого доступа

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +29 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-inventory.js` +2 −2
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.47.12"></a>
## v4.47.12 — 23 октября 2026

🔧 РД-8 — быстрый доступ в тестовом режиме редизайна (?rd=1): док из 4 общих слотов для расходников, заклинаний и заговоров в золотой рамке над нижней панелью на всех вкладках телефона, на ПК — внизу правой панели; «В быстрый доступ» / «Убрать из быстрого доступа» в карточках предмета (зелье, свиток, материал, прочее) и заклинания; при 4 из 4 — «Быстрый доступ заполнен», замена только выбором слота, без автозамены; «Изменить» убирает слот, предмет и заклинание остаются; зелье лечения из слота — −1 количество, бросок 2к4+2 и прибавка к хитам, повтор нажатия быстрее 0,7 с не списывает второй раз; закончился — слот гаснет со счётчиком 0, в Сумке «×0» вместо «×1»; заклинание из слота — обычное «Сотворить»; новое поле персонажа quickSlots (схема 50), сохраняется в бэкапе и импорте; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/297152fc...7de88e0a) · 12 файлов, +472 −79

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7de88e0a`](https://github.com/D1MANYCH/dnd-app/commit/7de88e0a) v4.47.12: chore(стили): РД-8 — быстрый доступ в тестовом режиме редизайна (?rd=1): док из 4 общих слотов для расходников, заклинаний и заговоров в золотой рамке над нижней панелью на всех вкладках телефона, на ПК — внизу правой панели; «В быстрый доступ» / «Убрать из быстрого доступа» в карточках предмета (зелье, свиток, материал, прочее) и заклинания; при 4 из 4 — «Быстрый доступ заполнен», замена только выбором слота, без автозамены; «Изменить» убирает слот, предмет и заклинание остаются; зелье лечения из слота — −1 количество, бросок 2к4+2 и прибавка к хитам, повтор нажатия быстрее 0,7 с не списывает второй раз; закончился — слот гаснет со счётчиком 0, в Сумке «×0» вместо «×1»; заклинание из слота — обычное «Сотворить»; новое поле персонажа quickSlots (схема 50), сохраняется в бэкапе и импорте; вид без режима не меняется

**Файлы (12):**

- `app-inventory.js` +235 −1
- `index.html` +55 −53
- `tests/headless.js` +72 −0
- `docs/RELEASES.md` +36 −5
- `redesign.css` +31 −0
- `docs/map.md` +15 −15
- `data.js` +12 −3
- `CHANGELOG.md` +6 −1
- `app-migrate.js` +5 −0
- `app-io.js` +2 −0
- `app-spells.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v4.47.11"></a>
## v4.47.11 — 23 октября 2026

🔧 РД-7 — магия в тестовом режиме редизайна (?rd=1): заклинания строкой — имя 24, под ним школа цветом · время · дистанция, шеврон раскрытия справа, группы «Заклинания N ур.»; на телефоне ячейки — полосой в золотой рамке над нижней панелью, по умолчанию свёрнута (уровни в одну строку), по нажатию — по два уровня в строке; ячейки ромбами: ◆ свободна, ◇ потрачена, нажатие тратит или возвращает; пакт-ячейки отдельной группой; «−/+» максимума — только в раскрытой полосе при незафиксированном листе; на ПК ячейки ромбами в прежнем блоке; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1b0ef655...297152fc) · 8 файлов, +227 −91

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`297152fc`](https://github.com/D1MANYCH/dnd-app/commit/297152fc) v4.47.11: chore(стили): РД-7 — магия в тестовом режиме редизайна (?rd=1): заклинания строкой — имя 24, под ним школа цветом · время · дистанция, шеврон раскрытия справа, группы «Заклинания N ур.»; на телефоне ячейки — полосой в золотой рамке над нижней панелью, по умолчанию свёрнута (уровни в одну строку), по нажатию — по два уровня в строке; ячейки ромбами: ◆ свободна, ◇ потрачена, нажатие тратит или возвращает; пакт-ячейки отдельной группой; «−/+» максимума — только в раскрытой полосе при незафиксированном листе; на ПК ячейки ромбами в прежнем блоке; вид без режима не меняется

**Файлы (8):**

- `index.html` +54 −53
- `docs/map.md` +28 −28
- `app-spells.js` +51 −1
- `redesign.css` +46 −0
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.47.10"></a>
## v4.47.10 — 23 октября 2026

🔧 РД-2: кегли в тестовом режиме редизайна (?rd=1) крупнее — основной текст 18, подписи 14, заголовки и числа пропорционально (шкала 14 · 18 · 20 · 28 · 36 · 44), плотность в режиме кегли не меняет; на телефоне статус-бар шапки — второй строкой под именем, имя персонажа больше не обрезается; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/777b1da6...1b0ef655) · 7 файлов, +121 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1b0ef655`](https://github.com/D1MANYCH/dnd-app/commit/1b0ef655) v4.47.10: chore(стили): РД-2 — кегли в тестовом режиме редизайна (?rd=1): основной текст 18, подписи 14, шкала 14 · 18 · 20 · 28 · 36 · 44; на телефоне статус-бар шапки второй строкой, имя не обрезается; вид без режима не меняется

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `redesign.css` +19 −2
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.47.9"></a>
## v4.47.9 — 23 октября 2026

🔧 РД-6: неразрывный пробел в строке «Правка и мастерство»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/681517b0...777b1da6) · 7 файлов, +103 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`777b1da6`](https://github.com/D1MANYCH/dnd-app/commit/777b1da6) v4.47.9: chore(стили): РД-6 — неразрывный пробел в строке «Правка и мастерство»

**Файлы (7):**

- `index.html` +53 −53
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `app-sheet2.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.47.8"></a>
## v4.47.8 — 23 октября 2026

🔧 РД-6 — бой в тестовом режиме редизайна (?rd=1): на «Главной» телефона — хиты (число 40, полоса 2 px, «−»/«+» со свечением) и отдых с костью хитов; на «Бое» — ресурсы класса, оружие строками (название — бросок атаки с выбором режима у строки, урон — бросок урона), «Безоружный удар», кубы чипами к2…к100 с «Бросить», «Ячейки n/m», состояния; старая карточка оружия — по ссылке «Правка и мастерство»; на ПК хиты, отдых, кубы, ячейки и состояния — в правой панели на всех вкладках; «Последний бросок» — одной строкой; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c5d15f77...681517b0) · 8 файлов, +336 −212

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`681517b0`](https://github.com/D1MANYCH/dnd-app/commit/681517b0) v4.47.8: chore(стили): РД-6 — бой в тестовом режиме редизайна (?rd=1): хиты и отдых на «Главной», ресурсы, оружие строками, кубы чипами, ячейки и состояния на «Бое»; на ПК — в правой панели; вид без режима не меняется

**Файлы (8):**

- `redesign.css` +136 −104
- `app-sheet2.js` +97 −44
- `index.html` +53 −53
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.47.7"></a>
## v4.47.7 — 23 октября 2026

🔧 РД-5 — лист в тестовом режиме редизайна (?rd=1): шапка — имя, класс и подкласс, строка «раса · предыстория · мировоззрение», ссылки «+ Второй класс» и «Билд: …», уровень только текстом с «Повысить»; строка — бонус мастерства, вдохновение, пассивная Внимательность; концентрация — в правой колонке; владение в спасбросках и навыках — ромб ◆, без владения — ◇, флажки владения старого листа — ромбами; «Характ.» в одну колонку до 1023 px; после первой фиксации основы уровень меняется только через «Повысить», даже если основу разблокировали (char.basicLockedOnce); вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/82a2df2d...c5d15f77) · 9 файлов, +150 −86

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c5d15f77`](https://github.com/D1MANYCH/dnd-app/commit/c5d15f77) v4.47.7: chore(стили): РД-5 — лист в тестовом режиме редизайна (?rd=1): шапка — имя, класс и подкласс, строка «раса · предыстория · мировоззрение», ссылки «+ Второй класс» и «Билд: …», уровень только текстом с «Повысить»; строка — бонус мастерства, вдохновение, пассивная Внимательность; концентрация — в правой колонке; владение в спасбросках и навыках — ромб ◆, без владения — ◇, флажки владения старого листа — ромбами; «Характ.» в одну колонку до 1023 px; после первой фиксации основы уровень меняется только через «Повысить», даже если основу разблокировали (char.basicLockedOnce); вид без режима не меняется

**Файлы (9):**

- `index.html` +53 −53
- `docs/RELEASES.md` +32 −5
- `app-sheet2.js` +18 −14
- `redesign.css` +17 −3
- `app-combat.js` +9 −3
- `data.js` +10 −2
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.47.6"></a>
## v4.47.6 — 23 октября 2026

🔧 РД-4 — каркас ПК в тестовом режиме редизайна (?rd=1): меню слева 264 и правая панель 264 закреплены, шапка 56 с линией и тенью; меню сворачивается в полосу иконок 64, панель — в полосу 48, выбор запоминается, без выбора на 1024–1279 обе свёрнуты; пункт меню — полоса, ромб, иконка и подпись 24, «Записи» в режиме — «Личность»; старые правила ПК с !important в режиме не действуют; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2af58788...82a2df2d) · 9 файлов, +277 −128

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`82a2df2d`](https://github.com/D1MANYCH/dnd-app/commit/82a2df2d) v4.47.6: chore(стили): РД-4 — каркас ПК в тестовом режиме редизайна (?rd=1): меню слева 264 и правая панель 264 закреплены, шапка 56 с линией и тенью; меню сворачивается в полосу иконок 64, панель — в полосу 48, выбор запоминается, без выбора на 1024–1279 обе свёрнуты; пункт меню — полоса, ромб, иконка и подпись 24, «Записи» в режиме — «Личность»; старые правила ПК с !important в режиме не действуют; вид без режима не меняется

**Файлы (9):**

- `index.html` +56 −54
- `docs/map.md` +44 −44
- `redesign.css` +69 −3
- `app-desktop.js` +41 −0
- `docs/RELEASES.md` +32 −5
- `style.css` +18 −18
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.47.5"></a>
## v4.47.5 — 23 октября 2026

🔧 РД-3 — каркас телефона в тестовом режиме редизайна (?rd=1): шапка 56 с линией и тенью, нижняя панель из 6 вкладок (Главная, Характ., Магия, Сумка, Бой, Личность) высотой 72, «Главная» и «Характ.» делят лист, кнопка кубов над панелью, место под док; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b2ec4106...2af58788) · 10 файлов, +191 −78

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2af58788`](https://github.com/D1MANYCH/dnd-app/commit/2af58788) v4.47.5: chore(стили): РД-3 — каркас телефона в тестовом режиме редизайна (?rd=1): шапка 56 с линией и тенью, нижняя панель из 6 вкладок (Главная, Характ., Магия, Сумка, Бой, Личность) высотой 72, «Главная» и «Характ.» делят лист, кнопка кубов над панелью, место под док; вид без режима не меняется

**Файлы (10):**

- `index.html` +60 −53
- `docs/RELEASES.md` +33 −5
- `app-core.js` +32 −4
- `redesign.css` +32 −0
- `docs/map.md` +11 −11
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `tests/headless.js` +4 −1
- `app-combat.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v4.47.4"></a>
## v4.47.4 — 23 октября 2026

🔧 РД-2 — основа редизайна в тестовом режиме (?rd=1): шрифт EB Garamond во всём режиме, кегли 16 и 40, сетка телефона, токены линий, теней и золотого свечения; акцент «Янтарь» (#f38536, в светлой теме #c4561a) по умолчанию в режиме, авто-акцент в режиме выключен; переключатель «Новый лист (демо)» включает режим редизайна, стили демо-листа перенесены в redesign.css; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/017dced0...b2ec4106) · 10 файлов, +445 −369

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b2ec4106`](https://github.com/D1MANYCH/dnd-app/commit/b2ec4106) v4.47.4: chore(стили): РД-2 — основа редизайна в тестовом режиме (?rd=1): EB Garamond, кегли 16 и 40, сетка телефона, токены, акцент «Янтарь»; переключатель «Новый лист (демо)» включает режим; вид без режима не меняется

**Файлы (10):**

- `docs/map.md` +141 −141
- `redesign.css` +167 −0
- `app-sheet2.js` +2 −154
- `index.html` +62 −58
- `docs/RELEASES.md` +33 −5
- `app-settings.js` +12 −7
- `data.js` +10 −2
- `style.css` +11 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.47.3"></a>
## v4.47.3 — 23 октября 2026

🔧 РД-1 — в тестовом режиме редизайна (?rd=1) десять форм открываются экраном-страницей: добавление заклинания, предмета, оружия, персонажа, соратника, прихвостня, архетипы NPC, классовый выбор, запись заметок и увеличение характеристик; вместо крестика — шапка с заголовком и «← Назад», Escape и свайп вниз возвращают, браузерный «Назад» закрывает форму; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6517177c...017dced0) · 9 файлов, +200 −67

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`017dced0`](https://github.com/D1MANYCH/dnd-app/commit/017dced0) v4.47.3: chore(стили): РД-1 — десять форм в тестовом режиме редизайна (?rd=1) открываются экраном-страницей с шапкой «← Назад»; вид без режима не меняется

**Файлы (9):**

- `index.html` +53 −53
- `app-core.js` +44 −0
- `docs/RELEASES.md` +32 −5
- `redesign.css` +36 −0
- `data.js` +11 −3
- `history-stack.js` +13 −0
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.47.2"></a>
## v4.47.2 — 22 октября 2026

🔧 DS-7а — тестовый режим редизайна (?rd=1): окна .modal, окна подтверждения (включая собранные в JS), концентрация и запись заметок приведены к одной рамке — на ПК до 480 px, отступ --sp-5, шапка и подвал без полос, текст влево; на телефоне шторка во всю ширину с ручкой; окно кубов не тронуто. Тост ХП собирается как общий тост: ромб цвета (лечение — зелёный, урон — красный), число крупно, подпись приглушённо, «Отменить» сохранена; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/04ebbc94...6517177c) · 8 файлов, +194 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6517177c`](https://github.com/D1MANYCH/dnd-app/commit/6517177c) v4.47.2: chore(стили): DS-7а — окна, подтверждения и тост ХП в тестовом режиме редизайна (?rd=1); вид без режима не меняется

**Файлы (8):**

- `index.html` +53 −53
- `redesign.css` +77 −0
- `docs/RELEASES.md` +31 −5
- `app-hp.js` +12 −0
- `data.js` +10 −2
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.47.1"></a>
## v4.47.1 — 22 октября 2026

🔧 DS-6г3 — тестовый режим редизайна и чистка стилей: новый файл redesign.css (правила только под html.rd), режим включается ссылкой ?rd=1 и запоминается, ?rd=0 выключает, для разметки — функция isRedesign(); у my-spell-item, spell-slot-row, notes-variant-item и dice-theme-row из базовых правил сняты фон, рамка, радиус, тень и отступы, перебитые правилами вкладок, удалён неиспользуемый .home-edition-row; вид без режима не меняется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7629b438...04ebbc94) · 8 файлов, +230 −229

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`04ebbc94`](https://github.com/D1MANYCH/dnd-app/commit/04ebbc94) v4.47.1: chore(стили): DS-6г3 — тестовый режим редизайна (redesign.css, ?rd=1) и чистка стилей четырёх списков; вид без режима не меняется

**Файлы (8):**

- `docs/map.md` +117 −117
- `index.html` +58 −52
- `style.css` +1 −51
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `redesign.css` +5 −0
- `sw.js` +2 −1

</details>

<a id="v4.47.0"></a>
## v4.47.0 — 22 октября 2026

✨ поиск заклинаний: у выбранных заклинаний название и отметка «✓ Выбрано» зелёным, без приглушения; чип «Только выбранные · N» оставляет в списке только заклинания персонажа, в том числе взятые при повышении уровня; отметка «ваш класс» в легенде и у иконки класса — пустое кольцо; лист: в реестре характеристик 2024 «Телосложение» больше не переносит колонку спасброска на вторую строку, в узкой колонке (до 440 px) имя 14 px и колонки уже; окно подтверждения: длинная кнопка («Всё равно зафиксировать») переносится, «Отменить» не вылезает за край; демо-лист: уровень показан текстом, менять его можно только через «Повысить»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1cca7258...7629b438) · 9 файлов, +235 −143

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7629b438`](https://github.com/D1MANYCH/dnd-app/commit/7629b438) v4.47.0: feat(интерфейс): поиск заклинаний — выбранные зелёным, чип «Только выбранные», отметка «ваш класс» пустым кольцом; реестр характеристик 2024 без переноса колонки спасброска; длинная кнопка окна подтверждения переносится; в демо-листе уровень текстом, менять только через «Повысить»

**Файлы (9):**

- `docs/map.md` +73 −73
- `index.html` +53 −52
- `style.css` +36 −5
- `docs/RELEASES.md` +32 −5
- `app-spells.js` +23 −3
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-sheet2.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.46.12"></a>
## v4.46.12 — 22 октября 2026

🔧 стили: DS-6г2 — строки списков по макету: новый базовый класс .list-row (текст 18, высота от 56, шаг 8, без разделителей) на 34 классах меню и списков — главное меню, шторка, меню ПК, заметки, мобильные меню, трекер боя, история ХП, справка, заклинания, каталог предметов, умения уровня, выбор темы, монстры SRD, состояния, эффекты, планы билдов, расстановка боя, метки, концентрация, спасброски, оружие, мультикласс, ASI, копии, история бросков, журнал, ресурсы, смена формы, изменения версии, «О приложении», инвентарь; у строк сняты собственные высоты, вертикальные отступы, линии-разделители и мелкий шрифт названий; ромбы-маркеры подтянуты под новый отступ

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/304d5c54...1cca7258) · 24 файлов, +464 −456

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1cca7258`](https://github.com/D1MANYCH/dnd-app/commit/1cca7258) v4.46.12: chore(стили): DS-6г2 — строки списков по макету: новый базовый класс .list-row (текст 18, высота от 56, шаг 8, без разделителей) на 34 классах меню и списков; у строк сняты собственные высоты, вертикальные отступы, линии-разделители и мелкий шрифт названий; ромбы-маркеры подтянуты под новый отступ

**Файлы (24):**

- `index.html` +161 −161
- `style.css` +89 −136
- `docs/map.md` +96 −96
- `docs/RELEASES.md` +47 −5
- `app-desktop.js` +8 −8
- `app-party.js` +6 −6
- `data.js` +10 −2
- `app-inventory.js` +5 −5
- `app-combat.js` +4 −4
- `app-progress.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-conditions.js` +3 −3
- `app-dice.js` +3 −3
- `app-hp.js` +3 −3
- `app-spells.js` +3 −3
- `app-ui.js` +3 −3
- `app-asi.js` +2 −2
- `app-builds.js` +2 −2
- `app-core.js` +2 −2
- `app-log.js` +2 −2
- `app-settings.js` +2 −2
- `app-backup.js` +1 −1
- `app-wildshape.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.46.11"></a>
## v4.46.11 — 22 октября 2026

🐛 на телефоне окна-шторки закрываются свайпом вниз — шторка следует за пальцем, закрывается при протяжке больше 120 px (или четверти высоты) или быстром свайпе, иначе возвращается; если содержимое прокручено, свайп его не закрывает; действует для модалок, окон подтверждения, заметок и деталей концентрации

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/69a2134b...304d5c54) · 7 файлов, +176 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`304d5c54`](https://github.com/D1MANYCH/dnd-app/commit/304d5c54) v4.46.11: fix(интерфейс): на телефоне окна-шторки закрываются свайпом вниз — шторка следует за пальцем, закрывается при протяжке больше 120 px (или четверти высоты) или быстром свайпе, иначе возвращается; если содержимое прокручено, свайп его не закрывает; действует для модалок, окон подтверждения, заметок и деталей концентрации

**Файлы (7):**

- `index.html` +52 −52
- `app-core.js` +73 −0
- `docs/RELEASES.md` +30 −6
- `data.js` +10 −2
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.46.10"></a>
## v4.46.10 — 22 октября 2026

🔧 DS-6г1: поля ввода по макету — одно базовое правило для input/select/textarea и .field: нижняя линия --home-rule вместо рамки, без заливки и радиуса, шрифт 18, фокус — линия --accent, ошибка — линия --danger; у select отступ под шеврон; класс .flat-field, блок исключений DS-3б и плоский блок окон-форм удалены, у 26 полей сняты собственные рамки и заливки, токены --field-text-bg/--field-focus-* удалены

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/69959e62...69a2134b) · 12 файлов, +283 −482

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`69a2134b`](https://github.com/D1MANYCH/dnd-app/commit/69a2134b) v4.46.10: chore(стили): DS-6г1 — поля ввода по макету: одно базовое правило для input/select/textarea и .field, нижняя линия вместо рамки, фокус и ошибка линией, удалены .flat-field, блок исключений DS-3б и плоский блок окон-форм, у 26 полей сняты собственные рамки и заливки, токены --field-text-bg/--field-focus-* удалены

**Файлы (12):**

- `style.css` +35 −278
- `docs/map.md` +102 −102
- `index.html` +74 −74
- `docs/RELEASES.md` +36 −5
- `app-proficiencies.js` +9 −9
- `data.js` +11 −3
- `app-party.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-progress.js` +3 −3
- `app-asi.js` +1 −1
- `app-desktop.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.46.9"></a>
## v4.46.9 — 19 октября 2026

🔧 DS-6в — переключатели и фильтры на общих классах .seg/.chip: сегменты (тема и другие настройки, экран «Книги», режим к20, редакция в поиске заклинаний и билдах, заклинательная характеристика, сортировка героев, генератор характеристик, окно режима броска) — капсула, выбранный вариант залит цветом действия, высота 32 на ПК и 44 на телефоне; чипы (фильтры журнала, книги персонажа, стиль кубиков, фон арены) — капсула с рамкой, выбранный выделен акцентом; точки-разделители убраны, старые стили 11 классов удалены

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e7f7524e...69959e62) · 10 файлов, +362 −591

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`69959e62`](https://github.com/D1MANYCH/dnd-app/commit/69959e62) v4.46.9: chore(стили): DS-6в — переключатели и фильтры на общих классах .seg/.chip, сегменты и чипы по макету, точки-разделители убраны, старые стили 11 классов удалены

**Файлы (10):**

- `style.css` +72 −344
- `index.html` +126 −126
- `docs/map.md` +100 −100
- `docs/RELEASES.md` +33 −5
- `app-settings.js` +6 −6
- `data.js` +10 −2
- `app-combat.js` +6 −4
- `CHANGELOG.md` +6 −1
- `app-asi.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.46.8"></a>
## v4.46.8 — 19 октября 2026

🔧 DS-6б — кнопки по ролям: 53 класса кнопок переведены на .btn-варианты (основная, с обводкой, опасная, текстовая), новый вариант .btn-text-danger для «Завершить» боя, удалены неиспользуемые .dice-btn, .dice-reset-btn, .spell-cast-btn, .home-edition-btn; поиск заклинаний: фильтр класса снова подсвечивает только выбранный класс, редакция перенесена в строку поиска, «Все» стоит первой плиткой, группы магии подписаны цветом источника, свой и чужой класс отмечены точкой у иконки

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6446081b...e7f7524e) · 18 файлов, +471 −1282

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e7f7524e`](https://github.com/D1MANYCH/dnd-app/commit/e7f7524e) v4.46.8: chore(стили): DS-6б — кнопки по ролям на .btn-вариантах, новый .btn-text-danger, удалены неиспользуемые классы кнопок; поиск заклинаний: фильтр класса, редакция в строке поиска, «Все» первой плиткой, цвет источника у групп магии

**Файлы (18):**

- `style.css` +135 −990
- `index.html` +126 −132
- `docs/map.md` +105 −105
- `docs/RELEASES.md` +41 −5
- `app-spells.js` +14 −13
- `app-inventory.js` +11 −11
- `app-combat.js` +8 −8
- `data.js` +10 −2
- `start-equip-2014.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-core.js` +2 −2
- `app-help.js` +2 −2
- `app-ui.js` +2 −2
- `app-backup.js` +1 −1
- `app-hp.js` +1 −1
- `app-party.js` +1 −1
- `app-sync.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.46.7"></a>
## v4.46.7 — 19 октября 2026

🔧 DS-6а — кнопки по макету: .btn — шрифт 18 полужирный, высота 40 на ПК и 48 на телефоне, основная кнопка — заливка --action, наведение и нажатие меняют только цвет (без градиента, теней и уменьшения); новый вариант .btn-text — текстовое действие; глобальное правило button сведено к сбросу, свечение и уменьшение при наведении сняты у всех кнопок; старые классы button.secondary/danger/success/info/small удалены, кнопки экрана «Данные», форм заклинания, предмета и оружия, обмена монет, окна аватара, записи и выбора заклинаний черты переведены на .btn-варианты

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f8dff12a...6446081b) · 8 файлов, +263 −292

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6446081b`](https://github.com/D1MANYCH/dnd-app/commit/6446081b) v4.46.7: chore(стили): DS-6а — кнопки по макету: .btn (шрифт 18 полужирный, высота 40 на ПК и 48 на телефоне, основная — заливка --action, без градиента, теней и уменьшения), новый .btn-text, глобальное правило button сведено к сбросу, старые button.secondary/danger/success/info/small удалены, кнопки экранов и окон переведены на .btn-варианты

**Файлы (8):**

- `docs/map.md` +95 −95
- `index.html` +75 −75
- `style.css` +41 −109
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `app-spells.js` +4 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.46.6"></a>
## v4.46.6 — 19 октября 2026

🔧 DS-3г: палитра сведена к базовым цветам — 185 цветовых токенов в style.css → 44. Цвета школ магии, классов, редкостей, источников владений, категорий снаряжения и журнала слиты в --danger/--success/--warn/--info/--magic/--divin/--charm/--accent-ink; оттенки — color-mix от них. Новый --on-status: текст на цветных заливках (кнопки подтверждения, ✓/✗ преимущества, бейдж рекомендации, сопротивления) в тёмной теме тёмный. Светлая тема: --warn #975e0e, --info #2b6cb7, --necro #5d732f, --divin #1b7777, --charm #b04473 — контраст ≥ 4.5:1 на фоне. check-theme: 218 пар контраста.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/84ff01d8...f8dff12a) · 14 файлов, +516 −619

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`f8dff12a`](https://github.com/D1MANYCH/dnd-app/commit/f8dff12a) v4.46.6: chore(стили): DS-3г — палитра сведена к базовым цветам, 185 цветовых токенов → 44, новый --on-status, контраст светлой темы ≥ 4.5:1

**Файлы (14):**

- `style.css` +278 −421
- `docs/map.md` +106 −106
- `index.html` +52 −52
- `docs/RELEASES.md` +37 −5
- `tools/theme-contrast-pairs.json` +17 −18
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-party.js` +3 −3
- `app-ui.js` +2 −2
- `tests/tour-fixture.html` +2 −2
- `tools/check-theme.js` +0 −4
- `app-hp.js` +1 −1
- `app-sheet2.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.46.5"></a>
## v4.46.5 — 19 октября 2026

🐛 роли билдов по-русски — «Урон», «Защитник», «Поддержка», «Контроль», «Универсал», без цветной подсветки, фильтр «Роль» без эмодзи; клик по карточке билда открывает окно подтверждения со сводкой (класс, подкласс, раса, предыстория) и кнопками «Создать», «Гайд»; в «Резервных копиях» кнопка «Восстановить» видна без наведения, кнопка раздела отмечает раскрытие и прокручивает к списку; в окнах истории версий и обновления не показываются внутренние коды этапов и префиксы коммитов; в «Выборе персонажа» строка героя, показанного в плашке, отмечена рельсой и залитым ромбом

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/167ced37...84ff01d8) · 11 файлов, +268 −193

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`84ff01d8`](https://github.com/D1MANYCH/dnd-app/commit/84ff01d8) v4.46.5: fix(билды): роли билдов по-русски, окно подтверждения при клике по карточке билда, кнопка «Восстановить» видна без наведения, без внутренних кодов в истории версий, рельса у выбранного героя

**Файлы (11):**

- `docs/map.md` +105 −105
- `index.html` +58 −58
- `docs/RELEASES.md` +34 −5
- `app-builds.js` +20 −6
- `style.css` +9 −11
- `app-ui.js` +14 −2
- `data.js` +10 −2
- `app-backup.js` +6 −2
- `CHANGELOG.md` +6 −1
- `app-core.js` +5 −0
- `sw.js` +1 −1

</details>

<a id="v4.46.4"></a>
## v4.46.4 — 19 октября 2026

🐛 неразрывные пробелы в подсказке «Редакцию можно сменить, пока не выбраны класс, раса и предыстория»; выпуск v4.46.3 не попал на сайт из-за проверки типографики — эта версия доставляет его изменения

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/37a58942...167ced37) · 7 файлов, +102 −64

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`167ced37`](https://github.com/D1MANYCH/dnd-app/commit/167ced37) v4.46.4: fix(создание): неразрывные пробелы в подсказке редакции; выпуск v4.46.3 не попал на сайт из-за проверки типографики — эта версия доставляет его изменения

**Файлы (7):**

- `index.html` +52 −52
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `app-combat.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.46.3"></a>
## v4.46.3 — 19 октября 2026

🐛 в мастере создания строка «Редакция правил 2014 · 2024» — меняется, пока не выбраны класс, раса и предыстория; подпись «Несколько классов — например, Воин 3 / Плут 2»; окно «Доступно обновление» после «Позже» не появляется до конца сессии вкладки и закрывается по Esc, «1 изменение» вместо «1 изменений»; варианты в окнах выбора класса выбираются с клавиатуры (Tab, Enter, Пробел); окно «Увеличение характеристик» не меняет высоту при выборе; заголовки «Основа / Бонус / Итог» покупки очков стоят над своими столбцами; у монстров первая кнопка «Из бестиария», вторая «Своего», список «Тип существа» больше не белый

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/58e8b2cc...37a58942) · 12 файлов, +270 −162

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`37a58942`](https://github.com/D1MANYCH/dnd-app/commit/37a58942) v4.46.3: fix(создание): мастер создания, окно обновления, выбор класса с клавиатуры, покупка очков, монстры (подробно в CHANGELOG.md)

**Файлы (12):**

- `docs/map.md` +88 −88
- `index.html` +63 −55
- `docs/RELEASES.md` +35 −5
- `app-combat.js` +28 −0
- `app-ui.js` +14 −2
- `style.css` +11 −4
- `class-choices.js` +11 −2
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-asi.js` +2 −1
- `app-core.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.46.2"></a>
## v4.46.2 — 19 октября 2026

🐛 строка «Ячейки заклинаний восстановлены» только у заклинателей; «Снимаются большинство условий» заменено на «Истощение снижается на 1 уровень»; убрана строка «Сбрасываются потраченные кости хитов», противоречившая «до половины уровня»; до выбора костей хитов вместо «≈0 ХП» — «выберите кости»; итог короткого отдыха перечисляет восстановленные ресурсы класса; после отдыха и при возврате со страниц сервиса лист остаётся на прежней вкладке и месте прокрутки; «Чародейство»: максимум очков — уровень чародея, а не персонажа

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3cabec2b...58e8b2cc) · 9 файлов, +139 −76

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`58e8b2cc`](https://github.com/D1MANYCH/dnd-app/commit/58e8b2cc) v4.46.2: fix(отдых): строка «Ячейки заклинаний восстановлены» только у заклинателей, «Истощение снижается на 1 уровень», «выберите кости» до выбора костей хитов, итог короткого отдыха перечисляет ресурсы класса, лист остаётся на прежней вкладке и прокрутке, «Чародейство»: максимум очков — уровень чародея

**Файлы (9):**

- `index.html` +52 −52
- `docs/RELEASES.md` +32 −5
- `app-hp.js` +19 −4
- `data.js` +12 −4
- `docs/map.md` +8 −8
- `CHANGELOG.md` +6 −1
- `app-ui.js` +5 −1
- `app-core.js` +4 −0
- `sw.js` +1 −1

</details>

<a id="v4.46.1"></a>
## v4.46.1 — 19 октября 2026

🐛 Неразрывный пробел в подписи «+2 заклинания в книгу» мастера повышения; выпуск v4.46.0 не попал на сайт из-за проверки типографики — эта версия доставляет его изменения

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5de23c47...3cabec2b) · 7 файлов, +102 −64

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3cabec2b`](https://github.com/D1MANYCH/dnd-app/commit/3cabec2b) v4.46.1: fix(уровень): неразрывный пробел в подписи «+2 заклинания в книгу» мастера повышения; выпуск v4.46.0 не попал на сайт из-за проверки типографики — эта версия доставляет его изменения

**Файлы (7):**

- `index.html` +52 −52
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `app-hp.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.46.0"></a>
## v4.46.0 — 19 октября 2026

✨ Повышение уровня: кости хитов по классам, число новых заговоров и заклинаний на шаге «Заклинания», счётчик известных у мультикласса

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0f60d340...5de23c47) · 8 файлов, +161 −74

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`5de23c47`](https://github.com/D1MANYCH/dnd-app/commit/5de23c47) v4.46.0: feat(уровень): кости хитов по классам, число новых заговоров и заклинаний на шаге «Заклинания», счётчик известных у мультикласса

**Файлы (8):**

- `index.html` +53 −53
- `app-hp.js` +45 −5
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `docs/map.md` +6 −6
- `app-spells.js` +9 −1
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.45.4"></a>
## v4.45.4 — 19 октября 2026

🐛 выборы Воина 2024 — строка «Мастерство оружия · осталось N» в «Осталось выбрать» (3/4/5/6 видов на 1/4/10/16 ур.) и выбор мастерства при закрытом листе, пока лимит не набран; «Умелость» Человека 2024 — владение 1 навыком на выбор; «Ученик войны» Боевого мастера 2024 — навык из списка воина; незаполненные слоты инструментов и языков доступны при закрытом листе (и в 2014); метка уровня выбора подкласса — уровень получения («Дополнительный боевой стиль · Чемпион 7 ур.»); заголовок окна манёвров — «Манёвры · Боевой мастер»; после закрытия листа у оружия скрывается «снять»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ed308a5b...0f60d340) · 14 файлов, +181 −84

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0f60d340`](https://github.com/D1MANYCH/dnd-app/commit/0f60d340) v4.45.4: fix(выборы): Воин 2024 — «Мастерство оружия» в «Осталось выбрать» и выбор при закрытом листе, «Умелость» Человека, «Ученик войны», пустые слоты инструментов и языков при закрытом листе, метка уровня подкласса, заголовок манёвров, скрыта «снять» у оружия

**Файлы (14):**

- `index.html` +52 −52
- `docs/RELEASES.md` +37 −5
- `docs/map.md` +11 −11
- `class-choices.js` +17 −1
- `app-combat.js` +11 −2
- `data.js` +10 −2
- `app-inventory.js` +8 −3
- `app-progress.js` +10 −1
- `data-2024.js` +9 −2
- `CHANGELOG.md` +6 −1
- `app-proficiencies.js` +4 −2
- `tests/headless.js` +4 −0
- `style.css` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.45.3"></a>
## v4.45.3 — 19 октября 2026

🐛 черты: выбор характеристики у черты перенесён в плашку «Черта: …» рядом с «Применить», с подписью, чего не хватает; список черт при выборе не перерисовывается — прокрутка и строка поиска остаются; при пустой выдаче поиска — «Ничего не найдено»; в режиме «+2» характеристика со значением 19 переключает окно на «+1 к двум» вместо отказа; запись в журнале и тост — «Увеличение характеристик (N ур.)» вместо «АСИ (ур.N)»; понижение уровня полем на незафиксированном листе снимает отметки увеличения характеристик выше нового уровня

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4b69503d...ed308a5b) · 8 файлов, +220 −142

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ed308a5b`](https://github.com/D1MANYCH/dnd-app/commit/ed308a5b) v4.45.3: fix(черты): выбор характеристики у черты в плашке «Черта: …», список черт не перерисовывается при выборе, «Ничего не найдено» при пустом поиске, «+2» при значении 19 переключается на «+1 к двум», запись «Увеличение характеристик (N ур.)», понижение уровня снимает отметки увеличения выше нового уровня

**Файлы (8):**

- `index.html` +53 −53
- `app-asi.js` +66 −32
- `docs/map.md` +48 −48
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +5 −0
- `sw.js` +1 −1

</details>

<a id="v4.45.2"></a>
## v4.45.2 — 19 октября 2026

🐛 бой: трата заряда «Второго дыхания» бросает 1к10 + уровень воина и лечит персонажа на итог; трата кости превосходства (и костей психической энергии, «Лечащего света») бросает кость текущего размера; на «Бою» всегда есть строка «Безоружный удар» — 1 + СИЛ дробящий, с чертой «Драчун» 1к4 + СИЛ; оружие из снаряжения предыстории 2024 попадает и в Сумку, и на «Бой»; вес стартового оружия берётся из списка оружия вместо 0; у оружия на «Бою» показано количество из Сумки («Метательное копьё ×5»)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/167b9b40...4b69503d) · 11 файлов, +170 −81

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4b69503d`](https://github.com/D1MANYCH/dnd-app/commit/4b69503d) v4.45.2: fix(бой): Второе дыхание и кости превосходства бросают кубы, строка «Безоружный удар», оружие предыстории 2024 в Сумке и на «Бою», вес и количество оружия

**Файлы (11):**

- `index.html` +52 −52
- `app-inventory.js` +36 −7
- `docs/RELEASES.md` +34 −5
- `app-ui.js` +16 −0
- `docs/map.md` +8 −8
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `app-combat.js` +4 −2
- `app-builds.js` +1 −1
- `data-2024.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.45.1"></a>
## v4.45.1 — 19 октября 2026

🐛 неразрывный пробел в подписи «Цель — нежить или исчадие» окна Божественной кары; выпуск v4.45.0 не попал на сайт из-за проверки типографики — эта версия доставляет его изменения

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/33c0f879...167b9b40) · 7 файлов, +102 −64

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`167b9b40`](https://github.com/D1MANYCH/dnd-app/commit/167b9b40) v4.45.1: fix(паладин): неразрывный пробел в подписи «Цель — нежить или исчадие» окна Божественной кары; выпуск v4.45.0 не попал на сайт из-за проверки типографики — эта версия доставляет его изменения

**Файлы (7):**

- `index.html` +52 −52
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `app-inventory.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.45.0"></a>
## v4.45.0 — 19 октября 2026

✨ Божественная кара — кнопка «Кара» у оружия ближнего боя Паладина 2+ ур.: выбор ячейки любого класса (и пакт-ячейки), 2к8 излучением +1к8 за уровень ячейки выше 1-го (в 2014 максимум 5к8), флажок «нежить или исчадие» +1к8, на крите последней атаки кости ×2; Божественная кара 2024 из гримуара спрашивает про исчадие/нежить (+1к8); Аура защиты: Паладин 6+ ур. добавляет мод. ХАР (мин. +1) ко всем спасброскам — на листе, в броске, на листе 2 и в PDF; «−/+» у ячеек заклинаний всегда тратят и возвращают ячейку, максимум — по уровню; у мультикласса без выбранной заклинательной характеристики показываются модификатор, СЛ и атака, если характеристика у всех классов одна

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/eb67ea79...33c0f879) · 16 файлов, +317 −166

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`33c0f879`](https://github.com/D1MANYCH/dnd-app/commit/33c0f879) v4.45.0: feat(паладин): Божественная кара с выбором ячейки и нежитью/исчадием, Аура защиты к спасброскам, «−/+» у ячеек заклинаний, СЛ и атака у мультикласса с общей характеристикой

**Файлы (16):**

- `index.html` +52 −52
- `docs/map.md` +40 −40
- `app-inventory.js` +69 −2
- `app-spells.js` +27 −43
- `docs/RELEASES.md` +39 −5
- `tests/rules-cases.js` +32 −0
- `rules.js` +22 −1
- `tests/headless.js` +7 −11
- `data.js` +11 −3
- `app-combat.js` +3 −4
- `CHANGELOG.md` +6 −1
- `app-pdf.js` +2 −1
- `spell-effects.js` +2 −1
- `style.css` +3 −0
- `app-sheet2.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.44.18"></a>
## v4.44.18 — 18 октября 2026

🐛 бросок к20 больше не показывает 0, когда 3D-кубик лёг на нераспознанную грань — берётся заранее брошенное значение 1…20 (то же для остальных костей); окно кубиков, открытое атакой, уроном или проверкой с листа, закрывается вместе с оверлеем результата и больше не перекрывает вкладку «Бой» и не перехватывает следующий клик «Урон»; окно кубиков закрывается по Escape и клику по фону; в оверлее и журнале атаки виден итог «к20=N + бонус = итог», пока кубик катится — «…»; пустая карточка «Последний бросок» больше не висит невидимой на всех экранах и скрывается после очистки истории; у крестика окна заметок, кнопки добавления тега и основных кнопок расширена зона нажатия

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8830f89f...eb67ea79) · 10 файлов, +265 −161

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`eb67ea79`](https://github.com/D1MANYCH/dnd-app/commit/eb67ea79) v4.44.18: fix(кубики): к20 не показывает 0 на нераспознанной грани, окно кубиков закрывается с оверлеем, по Escape и клику по фону; итог атаки «к20=N + бонус = итог»; пустая карточка «Последний бросок» скрыта; шире зона нажатия у крестика заметок, добавления тега и основных кнопок

**Файлы (10):**

- `docs/map.md` +85 −85
- `index.html` +52 −52
- `app-dice.js` +49 −6
- `docs/RELEASES.md` +31 −4
- `app-inventory.js` +16 −7
- `data.js` +11 −3
- `tests/headless.js` +10 −0
- `CHANGELOG.md` +6 −1
- `style.css` +4 −2
- `sw.js` +1 −1

</details>

<a id="v4.44.17"></a>
## v4.44.17 — 17 октября 2026

🐛 Правки по ревью PR #6: после ошибки в поле формулы кубиков нажатие «Бросить» или «Сохранить» в Safari и iOS больше не показывает ошибку из-за ухода из поля; при снятии ошибки с поля убирается aria-describedby; в «Стартовом снаряжении» неразрывные пробелы в подписях «на выбор», «А также:» и подсказке «Вместо снаряжения…»; fmtNum перенесён из rules.js в app-core.js; токен --hit вынесен в блок токенов :root; check-typo проверяет также history-stack.js и start-equip-2014.js (имена предметов в таблицах снаряжения на неразрывные пробелы не проверяются); tests/shots/ добавлена в .gitignore

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7a9a1479...8830f89f) · 15 файлов, +250 −194

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`52146088`](https://github.com/D1MANYCH/dnd-app/commit/52146088) Merge pull request #6 from D1MANYCH/claude/design-system-extraction-ddcnef
- [`8830f89f`](https://github.com/D1MANYCH/dnd-app/commit/8830f89f) v4.44.17: fix(ревью): правки по ревью PR #6 — ошибка формулы кубиков не показывается при нажатии «Бросить»/«Сохранить» в Safari и iOS; aria-describedby снимается вместе с ошибкой; неразрывные пробелы в «Стартовом снаряжении»; fmtNum перенесён в app-core.js; токен --hit в блоке токенов :root; check-typo проверяет history-stack.js и start-equip-2014.js; tests/shots/ в .gitignore

**Файлы (15):**

- `docs/map.md` +108 −108
- `index.html` +52 −52
- `docs/RELEASES.md` +40 −11
- `data.js` +10 −2
- `tests/headless.js` +9 −0
- `tools/check-typo.js` +7 −2
- `CHANGELOG.md` +6 −1
- `tests/rules-cases.js` +0 −7
- `app-core.js` +6 −0
- `start-equip-2014.js` +3 −3
- `app-dice.js` +4 −1
- `rules.js` +0 −5
- `style.css` +2 −1
- `.gitignore` +2 −0
- `sw.js` +1 −1

</details>

<a id="v4.44.16"></a>
## v4.44.16 — 17 октября 2026

🐛 «Вернуть» после замены секции вариантом больше не записывает текст в другого персонажа, если персонажа сменили, пока висит тост; сбой при импорте заметок из JSON теперь показывает тост с ошибкой вместо молчаливого отказа

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5a9240e2...7a9a1479) · 9 файлов, +157 −98

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7a9a1479`](https://github.com/D1MANYCH/dnd-app/commit/7a9a1479) v4.44.16: fix(заметки): «Вернуть» после замены секции вариантом больше не записывает текст в другого персонажа, если персонажа сменили, пока висит тост; сбой при импорте заметок из JSON теперь показывает тост с ошибкой вместо молчаливого отказа

**Файлы (9):**

- `index.html` +52 −52
- `app-notes.js` +38 −30
- `docs/RELEASES.md` +35 −8
- `data.js` +10 −2
- `.claude/commands/ship.md` +8 −0
- `docs/map.md` +4 −4
- `CHANGELOG.md` +6 −1
- `.claude/agents/releaser.md` +3 −0
- `sw.js` +1 −1

</details>

<a id="v4.44.15"></a>
## v4.44.15 — 17 октября 2026

🔧 DS-3в: в правилах style.css не осталось цветовых литералов — 78 устаревших запасных значений var(--x, #цвет) убраны, цвета акцента, опасности, успеха, текста на акценте, затемнения, фона и рамок берутся из токенов темы, полупрозрачные оттенки — через color-mix; цвета редкости, классов, источников владений, журнала, двуручного боя и печати вынесены в ~45 токенов; светлая тема и пресеты акцента теперь действуют на эти места; текст на зелёных кнопках в тёмной теме тёмный (--on-success); база хардкодов check-theme 328 → 0

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ac2550cc...5a9240e2) · 8 файлов, +518 −444

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`5a9240e2`](https://github.com/D1MANYCH/dnd-app/commit/5a9240e2) v4.44.15: chore(стили): DS-3в: в правилах style.css не осталось цветовых литералов — 78 устаревших запасных значений var(--x, #цвет) убраны, цвета акцента, опасности, успеха, текста на акценте, затемнения, фона и рамок берутся из токенов темы, полупрозрачные оттенки — через color-mix; цвета редкости, классов, источников владений, журнала, двуручного боя и печати вынесены в ~45 токенов; светлая тема и пресеты акцента теперь действуют на эти места; текст на зелёных кнопках в тёмной теме тёмный (--on-success); база хардкодов check-theme 328 → 0

**Файлы (8):**

- `style.css` +309 −274
- `docs/map.md` +102 −102
- `index.html` +52 −52
- `docs/RELEASES.md` +37 −11
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v4.44.14"></a>
## v4.44.14 — 17 октября 2026

🔧 DS-5г: ошибки форм — подпись под полем и красная рамка вместо тоста, поле получает фокус, ошибка снимается при первом вводе (название предмета и оружия, имя NPC, союзника, монстра и прихвостня, событие журнала, ссылка на аватар); формула броска в окне кубиков и в «Моих бросках» проверяется при уходе из поля, пустая — только при броске; веер кубиков и режим «Обычный / Преимущество / Помеха» размечены как радиокнопки, фильтры журнала и редакции гримуара — как переключатели (aria-pressed)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/af2a6b0a...ac2550cc) · 13 файлов, +306 −199

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ac2550cc`](https://github.com/D1MANYCH/dnd-app/commit/ac2550cc) v4.44.14: chore(стили): DS-5г: ошибки форм — подпись под полем и красная рамка вместо тоста, поле получает фокус, ошибка снимается при первом вводе (название предмета и оружия, имя NPC, союзника, монстра и прихвостня, событие журнала, ссылка на аватар); формула броска в окне кубиков и в «Моих бросках» проверяется при уходе из поля, пустая — только при броске; веер кубиков и режим «Обычный / Преимущество / Помеха» размечены как радиокнопки, фильтры журнала и редакции гримуара — как переключатели (aria-pressed)

**Файлы (13):**

- `docs/map.md` +102 −102
- `index.html` +68 −68
- `docs/RELEASES.md` +40 −9
- `app-core.js` +31 −0
- `app-dice.js` +22 −6
- `app-ui.js` +10 −7
- `data.js` +10 −2
- `style.css` +9 −0
- `CHANGELOG.md` +6 −1
- `app-inventory.js` +4 −2
- `app-party.js` +2 −1
- `sw.js` +1 −1
- `app-spells.js` +1 −0

</details>

<a id="v4.44.13"></a>
## v4.44.13 — 17 октября 2026

🔧 DS-5в: цели нажатия и действия без наведения — у мелких кнопок (± характеристик, правка и удаление в «Партии», трекер боя, истощение, ячейки заклинаний и др.) область нажатия не меньше 40 px на ПК и 48 px на сенсорном экране (токен --hit), вид кнопок прежний; подпись «Сменить» под аватаром видна всегда; на сенсорных экранах действия строк не приглушены; в «Партии» стрелки ↓/↑ заменены на «Выгрузить» / «Загрузить»; недоступная кнопка броска кости хитов называет причину

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ebce3522...af2a6b0a) · 8 файлов, +174 −109

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`af2a6b0a`](https://github.com/D1MANYCH/dnd-app/commit/af2a6b0a) v4.44.13: chore(стили): DS-5в: цели нажатия не меньше 40 px на ПК и 48 px на сенсорном экране (токен --hit), подпись «Сменить» под аватаром видна всегда, действия строк на сенсорных экранах не приглушены, в «Партии» «Выгрузить» / «Загрузить» вместо стрелок, недоступная кнопка броска кости хитов называет причину

**Файлы (8):**

- `index.html` +58 −58
- `docs/map.md` +31 −31
- `docs/RELEASES.md` +37 −11
- `style.css` +26 −4
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-hp.js` +5 −1
- `sw.js` +1 −1

</details>

<a id="v4.44.12"></a>
## v4.44.12 — 17 октября 2026

🔧 DS-5б: системные окна confirm/alert заменены на окна приложения — очистка истории бросков, отвязка билда, удаление записи заметок, перегенерация секций и замена секции вариантом выполняются сразу, в тосте кнопка «Вернуть»; импорт заметок и золото вместо стартового снаряжения спрашивают в шторке, кнопка называет действие («Импортировать», «Бросить 5к4 × 10 зм»); ошибка импорта JSON — тост с подсказкой; выход по «Назад» на главном экране — повторным нажатием в течение 2,5 с

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c992c197...ebce3522) · 11 файлов, +192 −99

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ebce3522`](https://github.com/D1MANYCH/dnd-app/commit/ebce3522) v4.44.12: chore(стили): DS-5б: системные окна confirm/alert заменены на окна приложения — очистка истории бросков, отвязка билда, удаление записи заметок, перегенерация секций и замена секции вариантом выполняются сразу, в тосте кнопка «Вернуть»; импорт заметок и золото вместо стартового снаряжения спрашивают в шторке, кнопка называет действие («Импортировать», «Бросить 5к4 × 10 зм»); ошибка импорта JSON — тост с подсказкой; выход по «Назад» на главном экране — повторным нажатием в течение 2,5 с

**Файлы (11):**

- `index.html` +52 −52
- `app-notes.js` +40 −17
- `docs/RELEASES.md` +36 −7
- `app-dice.js` +14 −3
- `docs/map.md` +8 −8
- `app-builds.js` +10 −4
- `data.js` +10 −2
- `history-stack.js` +8 −3
- `start-equip-2014.js` +7 −1
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.44.11"></a>
## v4.44.11 — 17 октября 2026

🔧 DS-5а: состояния кнопок — подсветка при наведении, фокусе и нажатии включается сразу и гаснет за 200 мс (--t1 140 → 200); недоступные кнопки и списки одного вида: прозрачность 0.45 (токен --dis-op), приглушённый цвет, курсор not-allowed, без отклика на наведение (9 hover-правил, в том числе общее button:hover); высота .btn следует --control-h и плотности, поле имени и кнопка кубика, поиск и кнопки в шапке заметок одной высоты

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/af760d95...c992c197) · 7 файлов, +255 −205

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c992c197`](https://github.com/D1MANYCH/dnd-app/commit/c992c197) v4.44.11: chore(стили): DS-5а: состояния кнопок — подсветка при наведении, фокусе и нажатии включается сразу и гаснет за 200 мс (--t1 140 → 200); недоступные кнопки и списки одного вида: прозрачность 0.45 (токен --dis-op), приглушённый цвет, курсор not-allowed, без отклика на наведение (9 hover-правил, в том числе общее button:hover); высота .btn следует --control-h и плотности, поле имени и кнопка кубика, поиск и кнопки в шапке заметок одной высоты

**Файлы (7):**

- `docs/map.md` +106 −106
- `index.html` +52 −52
- `style.css` +44 −32
- `docs/RELEASES.md` +36 −11
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.44.10"></a>
## v4.44.10 — 17 октября 2026

🔧 DS-4в: подписи кнопок — команды глаголом: «Отмена» → «Отменить» (11 кнопок), «Импорт» / «Экспорт» → «Загрузить» / «Выгрузить» (персонаж, заклинания, записи .md/.json), «Печать / PDF» → «Сохранить в PDF», «Сброс» → «Сбросить», «Отлично» → «Понятно» в окне обновления, «Прошлая» → «Прошлая сессия» в логах; ошибки чтения файла, сборки PDF и открытия окна теперь говорят, что делать дальше

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6c7c7c89...af760d95) · 13 файлов, +146 −102

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`af760d95`](https://github.com/D1MANYCH/dnd-app/commit/af760d95) v4.44.10: chore(стили): DS-4в: подписи кнопок — команды глаголом (Отменить, Загрузить / Выгрузить, Сохранить в PDF, Сбросить, Понятно), ошибки говорят, что делать дальше

**Файлы (13):**

- `index.html` +73 −73
- `docs/RELEASES.md` +42 −11
- `data.js` +10 −2
- `app-io.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-pdf.js` +2 −2
- `app-ui.js` +2 −2
- `docs/map.md` +2 −2
- `app-asi.js` +1 −1
- `app-combat.js` +1 −1
- `app-core.js` +1 −1
- `app-party.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.44.9"></a>
## v4.44.9 — 17 октября 2026

🔧 DS-4б: неразрывные пробелы в текстах интерфейса из JS — 938 мест в 25 модулях app-*.js (после коротких предлогов и союзов, между числом и единицей), записаны как \u00a0; имена заклинаний, ключи, сравниваемые строки, данные персонажа, журнал и PDF не тронуты; check-typo читает \uXXXX, база nbsp 1246 → 308

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9f45ae42...6c7c7c89) · 33 файлов, +719 −655

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6c7c7c89`](https://github.com/D1MANYCH/dnd-app/commit/6c7c7c89) v4.44.9: chore(стили): DS-4б: неразрывные пробелы в текстах интерфейса из JS — 938 мест в 25 модулях app-*.js, check-typo читает \uXXXX, база nbsp 1246 → 308

**Файлы (33):**

- `app-party.js` +78 −78
- `app-help.js` +76 −76
- `app-combat.js` +62 −62
- `app-progress.js` +53 −53
- `index.html` +52 −52
- `app-spells.js` +46 −46
- `docs/RELEASES.md` +62 −12
- `app-inventory.js` +36 −36
- `app-hp.js` +32 −32
- `app-io.js` +30 −30
- `app-sync.js` +24 −24
- `app-core.js` +22 −22
- `app-notes.js` +19 −19
- `app-asi.js` +16 −16
- `app-builds.js` +15 −15
- `app-wildshape.js` +15 −15
- `app-ui.js` +13 −13
- `app-backup.js` +10 −10
- `app-dice.js` +10 −10
- `app-settings.js` +6 −6
- `data.js` +10 −2
- `app-cast-effects.js` +5 −5
- `tests/headless.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-conditions.js` +3 −3
- `app-home.js` +3 −3
- `app-log.js` +2 −2
- `app-proficiencies.js` +2 −2
- `app-sheet2.js` +2 −2
- `docs/map.md` +2 −2
- `sw.js` +1 −1
- `tools/typo-baseline.json` +1 −1
- `tools/check-typo.js` +1 −0

</details>

<a id="v4.44.8"></a>
## v4.44.8 — 17 октября 2026

🔧 DS-4а: типографика — многоточия «...» заменены на «…» (24 места), неразрывные пробелы после коротких предлогов и союзов и между числом и единицей во всём тексте index.html (770 мест), табличные цифры в статах, хитах, слотах, монетах, весе и бонусах, опыт от 10 000 с разрядами через полупробел (вкладка развития, сложность боя); исправлены веса начертаний EB Garamond 600/700 в @font-face; новый CI-чек tools/check-typo.js

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ac2fa069...9f45ae42) · 17 файлов, +822 −573

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9f45ae42`](https://github.com/D1MANYCH/dnd-app/commit/9f45ae42) v4.44.8: chore(стили): DS-4а: типографика — многоточия «...» заменены на «…», неразрывные пробелы после предлогов и между числом и единицей в index.html, табличные цифры, разряды через полупробел, веса EB Garamond 600/700, новый CI-чек check-typo

**Файлы (17):**

- `index.html` +447 −447
- `docs/map.md` +94 −94
- `tools/check-typo.js` +175 −0
- `docs/RELEASES.md` +47 −12
- `style.css` +11 −6
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `tests/rules-cases.js` +7 −0
- `tools/typo-baseline.json` +7 −0
- `app-party.js` +3 −3
- `app-progress.js` +3 −3
- `rules.js` +5 −0
- `app-core.js` +2 −2
- `.github/workflows/tests.yml` +2 −0
- `app-asi.js` +1 −1
- `app-ui.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.44.7"></a>
## v4.44.7 — 17 октября 2026

🔧 DS-3а/б: в светлой теме больше нет перебивок цвета — удалены мёртвые правила темы «auto», светлые перебивки в style.css и app-sheet2.js заменены ~120 парными токенами для светлой и тёмной темы, текстовые поля используют общий токен --field-text-bg, :focus-visible работает и в тёмной теме; check-theme: 3 проверки, база хардкодов 328/0

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5868ed0f...ac2fa069) · 10 файлов, +484 −678

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ac2fa069`](https://github.com/D1MANYCH/dnd-app/commit/ac2fa069) v4.44.7: chore(стили): DS-3а/б: в светлой теме больше нет перебивок цвета — удалены мёртвые правила темы «auto», светлые перебивки в style.css и app-sheet2.js заменены ~120 парными токенами для светлой и тёмной темы, текстовые поля используют общий токен --field-text-bg, :focus-visible работает и в тёмной теме; check-theme: 3 проверки, база хардкодов 328/0

**Файлы (10):**

- `style.css` +257 −462
- `docs/map.md` +106 −109
- `index.html` +52 −52
- `docs/RELEASES.md` +40 −11
- `tools/check-theme.js` +8 −35
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `tools/theme-baseline.json` +2 −2
- `app-sheet2.js` +1 −2
- `sw.js` +1 −1

</details>

<a id="v4.44.6"></a>
## v4.44.6 — 16 октября 2026

🔧 DS-2в: отступы padding/margin/gap приведены к шкале макета 4 / 8 / 12 / 16 / 24 / 32 px — 1430 литералов 3–40 px заменены на токены --sp-1…6 (ничьи вверх: 6 → 8, 10 → 12, 14 → 16, 20 → 24), теперь все отступы следуют плотности «компактно» / «просторно»; 0–2 px, больше 40 px, em и отрицательные значения не тронуты

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/827b4f8d...5868ed0f) · 12 файлов, +1160 −1117

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`5868ed0f`](https://github.com/D1MANYCH/dnd-app/commit/5868ed0f) v4.44.6: chore(стили): DS-2в: отступы padding/margin/gap приведены к шкале макета 4 / 8 / 12 / 16 / 24 / 32 px, 1430 литералов заменены на токены --sp-1…6, отступы следуют плотности «компактно» / «просторно»

**Файлы (12):**

- `style.css` +987 −987
- `index.html` +61 −61
- `app-sheet2.js` +44 −44
- `docs/RELEASES.md` +41 −11
- `data.js` +10 −2
- `app-spells.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-ui.js` +2 −2
- `docs/map.md` +2 −2
- `app-combat.js` +1 −1
- `app-hp.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.44.5"></a>
## v4.44.5 — 16 октября 2026

🔧 DS-2б: размеры шрифта приведены к шкале макета 12 / 14 / 18 / 24 / 32 px (631 значение в стилях, разметке и скриптах), основной текст 16 → 18 px, заголовки h1/h2/h3 — 32/24/18, токены --fs-11/13/16/22/28 удалены, плотность «компактно» 12/14/14/18, «просторно» 14/14/18/24

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ed396d7b...827b4f8d) · 13 файлов, +864 −821

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`827b4f8d`](https://github.com/D1MANYCH/dnd-app/commit/827b4f8d) v4.44.5: chore(стили): DS-2б: размеры шрифта приведены к шкале макета 12 / 14 / 18 / 24 / 32 px, основной текст 16 → 18 px, заголовки h1/h2/h3 — 32/24/18, токены --fs-11/13/16/22/28 удалены, плотность «компактно» 12/14/14/18, «просторно» 14/14/18/24

**Файлы (13):**

- `style.css` +598 −599
- `docs/map.md` +109 −109
- `index.html` +60 −60
- `app-sheet2.js` +27 −27
- `docs/RELEASES.md` +39 −8
- `app-combat.js` +6 −6
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-ui.js` +3 −3
- `app-hp.js` +2 −2
- `app-notes.js` +2 −2
- `app-inventory.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.44.4"></a>
## v4.44.4 — 16 октября 2026

🔧 DS-2а: начертания шрифта сведены к четырём токенам --fw-regular/medium/semibold/bold (400/500/600/700; 800, 900 и bold → 700, 650 → 600, 450 и normal → 400), токены радиусов --r-sm/md/lg/xl удалены, все скругления приведены к шкале макета: 4px — кнопки, поля, ячейки; 8px — модалки, шторки, тосты, попапы; pill — переключатели

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b97bf339...ed396d7b) · 7 файлов, +881 −842

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ed396d7b`](https://github.com/D1MANYCH/dnd-app/commit/ed396d7b) v4.44.4: chore(стили): DS-2а: начертания шрифта сведены к четырём токенам --fw-*, токены радиусов --r-* удалены, скругления приведены к шкале макета (4px / 8px / pill)

**Файлы (7):**

- `style.css` +668 −666
- `docs/map.md` +109 −109
- `index.html` +52 −52
- `docs/RELEASES.md` +35 −11
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.44.3"></a>
## v4.44.3 — 16 октября 2026

🔧 DS-1: старые алиасы цветов заменены прямыми токенами; слои z-index сведены в шкалу --z-* (9 уровней), 206 длительностей переходов — в --t1/--t2/--t3 (140/240/420 мс); объявлены токены макета --action, --nav, --fs-24, --fs-32, --r-4, --r-8; подключён локальный шрифт EB Garamond 400/600/700 (латиница и кириллица), пока не применён; подписи в каталоге предметов и снаряжения, где размер шрифта был не задан, получили 12 px

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4f302f02...b97bf339) · 21 файлов, +1244 −1088

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`39168354`](https://github.com/D1MANYCH/dnd-app/commit/39168354) chore(dev): бюджет verifier — maxTurns 45, не больше 6 пунктов проверки, итог на ~38-м ходе
- [`b97bf339`](https://github.com/D1MANYCH/dnd-app/commit/b97bf339) v4.44.3: chore(стили): DS-1: старые алиасы цветов заменены прямыми токенами, z-index и длительности переходов сведены в шкалы --z-*/--t1-3, объявлены токены макета, подключён локальный EB Garamond

**Файлы (21):**

- `style.css` +979 −979
- `index.html` +63 −63
- `vendor/fonts/OFL.txt` +93 −0
- `docs/RELEASES.md` +52 −12
- `docs/map.md` +11 −11
- `app-party.js` +8 −8
- `app-spells.js` +6 −6
- `data.js` +10 −2
- `sw.js` +7 −1
- `CHANGELOG.md` +6 −1
- `.claude/agents/verifier.md` +4 −0
- `app-inventory.js` +2 −2
- `app-combat.js` +1 −1
- `app-core.js` +1 −1
- `app-ui.js` +1 −1
- `vendor/fonts/eb-garamond-cyrillic-400-normal.woff2` +0 −0
- `vendor/fonts/eb-garamond-cyrillic-600-normal.woff2` +0 −0
- `vendor/fonts/eb-garamond-cyrillic-700-normal.woff2` +0 −0
- `vendor/fonts/eb-garamond-latin-400-normal.woff2` +0 −0
- `vendor/fonts/eb-garamond-latin-600-normal.woff2` +0 −0
- `vendor/fonts/eb-garamond-latin-700-normal.woff2` +0 −0

</details>

<a id="v4.44.2"></a>
## v4.44.2 — 16 октября 2026

🐛 PLAY-5: строка «Книги и дополнения» в настройках кликабельна целиком и показывает «N из M ›» с доступным именем, на экране книг подсвечен активный пресет, «Вкл/Выкл» не переносятся, экран в одну колонку; возврат на страницу сервиса восстанавливает прокрутку; Esc закрывает журнал сессии; Esc до появления тура отменяет его, тур не стартует поверх поля ввода; в боковом меню группа «Действия» с «Отдых» и «Повысить уровень»; подписи доступности у вкладок, гамбургера и закрытия меню

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a4771c84...4f302f02) · 11 файлов, +312 −225

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4f302f02`](https://github.com/D1MANYCH/dnd-app/commit/4f302f02) v4.44.2: fix(лист): PLAY-5: строка «Книги и дополнения» в настройках кликабельна целиком и показывает «N из M ›», на экране книг подсвечен активный пресет, возврат на страницу сервиса восстанавливает прокрутку, Esc закрывает журнал сессии и отменяет тур, в боковом меню группа «Действия» с «Отдых» и «Повысить уровень», подписи доступности у вкладок, гамбургера и закрытия меню

**Файлы (11):**

- `docs/map.md` +143 −143
- `index.html` +64 −61
- `docs/RELEASES.md` +38 −9
- `app-help.js` +19 −0
- `data.js` +11 −3
- `app-core.js` +8 −3
- `app-settings.js` +8 −3
- `app-log.js` +9 −0
- `CHANGELOG.md` +6 −1
- `style.css` +5 −1
- `sw.js` +1 −1

</details>

<a id="v4.44.1"></a>
## v4.44.1 — 15 октября 2026

🐛 PLAY-4: мобильная вёрстка — кнопки выбора в настройках, «← Назад», кнопки синхронизации и «Что хранится» не меньше 44 px по высоте и ширине, ползунки в настройках выше (32 px), подпись строки настроек сжимается и переносится, а переключатель Вкл/Выкл остаётся в её строке, статус «Синхронизация · Google Диск» на всю ширину, закрытая форма «Запись» скрыта от фокуса и скринридера

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/24fde549...a4771c84) · 7 файлов, +225 −167

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`a4771c84`](https://github.com/D1MANYCH/dnd-app/commit/a4771c84) v4.44.1: fix(лист): PLAY-4: мобильная вёрстка настроек и синхронизации — цели касания не меньше 44 px, ползунки 32 px, подпись строки настроек переносится, закрытая форма «Запись» скрыта от фокуса

**Файлы (7):**

- `docs/map.md` +98 −98
- `index.html` +52 −52
- `docs/RELEASES.md` +37 −12
- `style.css` +21 −1
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.44.0"></a>
## v4.44.0 — 15 октября 2026

✨ PLAY-3б: стартовое снаряжение 2014 — после фиксации основы в панели класса выбор снаряжения 12 классов PHB (варианты а/б/в, оружие и инструменты на выбор), в панели предыстории — снаряжение 13 предысторий PHB, разновидностей, SCAG и «Преследуемого» с монетами; вместо снаряжения класса и предыстории — начальное золото по классу броском (PHB стр. 143); выданный доспех надевается, щит берётся в руку, КД пересчитывается; пункты «Стартовое снаряжение» и «Снаряжение предыстории» в «Осталось выбрать»; одинаковое оружие из билдов складывается в одну строку с количеством

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7a7c0203...24fde549) · 13 файлов, +682 −194

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`24fde549`](https://github.com/D1MANYCH/dnd-app/commit/24fde549) v4.44.0: feat(лист): PLAY-3б: стартовое снаряжение 2014 — выбор снаряжения класса и предыстории после фиксации основы, начальное золото броском, выданный доспех надевается, щит берётся в руку, пункты в «Осталось выбрать», одинаковое оружие из билдов складывается в одну строку

**Файлы (13):**

- `start-equip-2014.js` +348 −0
- `app-builds.js` +131 −118
- `index.html` +52 −51
- `tests/headless.js` +60 −0
- `docs/RELEASES.md` +43 −11
- `docs/map.md` +9 −9
- `data.js` +12 −3
- `app-combat.js` +9 −0
- `app-migrate.js` +8 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +2 −1
- `tests/headless-node.js` +1 −0
- `tests/runner.html` +1 −0

</details>

<a id="v4.43.3"></a>
## v4.43.3 — 15 октября 2026

🐛 PLAY-3: строки «Уровень» и «Вдохновение» в правой панели разделены — клик по уровню больше не даёт вдохновение; «Продолжить» ведёт к последнему изменённому герою (отметка «изменён» ставится при любой правке); пустой «Новый Герой» без имени, расы и класса не остаётся в списке после выхода, Esc на «Ваши персонажи» возвращает в меню; в окне оружия кнопка «Добавить» сразу под списком; у героя без заклинаний вкладка «Магия» показывает пояснение вместо пустых карточек; в «Развитии» подписи «можно взять: N классов» и «Откатить до уровня N»; в покупке очков крупные кнопки −/+ и итог в виде «9 (−1)»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a0af2ea8...7a7c0203) · 13 файлов, +303 −174

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7a7c0203`](https://github.com/D1MANYCH/dnd-app/commit/7a7c0203) v4.43.3: fix(лист): PLAY-3: строки «Уровень» и «Вдохновение» в правой панели разделены, «Продолжить» ведёт к последнему изменённому герою, пустой «Новый Герой» не остаётся в списке, Esc на «Ваши персонажи» возвращает в меню, «Добавить» в окне оружия под списком, пояснение на вкладке «Магия» без заклинаний, подписи в «Развитии», крупные −/+ в покупке очков

**Файлы (13):**

- `docs/map.md` +101 −101
- `index.html` +55 −53
- `docs/RELEASES.md` +42 −11
- `app-core.js` +38 −1
- `app-combat.js` +20 −0
- `app-desktop.js` +11 −1
- `app-progress.js` +10 −2
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-inventory.js` +4 −0
- `style.css` +4 −0
- `app-asi.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.43.2"></a>
## v4.43.2 — 15 октября 2026

🐛 лист: PLAY-2: выбор приёмов Боевого мастера подписан подклассом («Приёмы · Боевой мастер N ур.»), термин «приёмы» по книге 2014 вместо «манёвры»; выученные приёмы — отдельной строкой с описаниями на листе и на вкладке «Бой»; кнопка «Бросить к8/к10/к12» тратит одну кость превосходства и бросает её; клик по заполненному ромбу ресурса тратит один заряд, по пустому — возвращает один, подсказка в раскрытии; в окне выбора приёмов метки «изучено ранее» и «новое»; в пассивных умениях — выбранный боевой стиль вместо «выбрать при создании»; без двойного префикса у инструментов Боевого мастера и Вдохновителя; тост «Выбор сохранён: …»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3ffceaf2...a0af2ea8) · 11 файлов, +183 −91

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`a0af2ea8`](https://github.com/D1MANYCH/dnd-app/commit/a0af2ea8) v4.43.2: fix(лист): PLAY-2: приёмы Боевого мастера (подпись подклассом, термин по книге 2014, строка с описаниями на листе и в «Бое»), кость превосходства при броске, ромбы ресурсов тратят и возвращают по одному заряду, метки «изучено ранее»/«новое», боевой стиль в пассивных умениях, тост «Выбор сохранён»

**Файлы (11):**

- `index.html` +51 −51
- `app-ui.js` +53 −9
- `docs/RELEASES.md` +40 −12
- `data.js` +13 −5
- `class-choices.js` +11 −4
- `docs/map.md` +5 −5
- `CHANGELOG.md` +6 −1
- `app-combat.js` +1 −1
- `app-progress.js` +1 −1
- `subclass-choices-data.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.43.1"></a>
## v4.43.1 — 15 октября 2026

🐛 PLAY-1: хиты, повышение уровня и ASI по итогам плейтеста — после «Сохранить и зафиксировать основу» новый герой получает полные хиты; рост максимума от ТЕЛ (ASI) или черты поднимает и текущие хиты на ту же разницу; итог повышения уровня показывает реальный максимум с прибавкой от черты и характеристик; у героя без класса хиты и кость хитов показаны как «—»; на коротком отдыхе подпись «восстановит ≈N ХП» не выше недостающих хитов и предупреждает о лишних костях; одноклассовый герой сразу попадает в предпросмотр повышения, мультикласс — ссылкой «Другой класс (мультикласс)»; новые манёвры Боевого мастера на 7, 10 и 15 ур. предлагаются в окне повышения уровня

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2b595650...3ffceaf2) · 12 файлов, +222 −101

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`d874756f`](https://github.com/D1MANYCH/dnd-app/commit/d874756f) chore(claude): слепой плейтест — команда /playtest-triage для разбора находок в фазы, подсказка /playtest smoke в хвостах /ship после крупных правок интерфейса
- [`3ffceaf2`](https://github.com/D1MANYCH/dnd-app/commit/3ffceaf2) v4.43.1: fix(лист): PLAY-1: полные хиты после фиксации основы, рост максимума от ТЕЛ и черт поднимает текущие хиты, итог повышения уровня, «—» без класса, подпись короткого отдыха, предпросмотр повышения, манёвры Боевого мастера

**Файлы (12):**

- `index.html` +53 −52
- `app-hp.js` +45 −9
- `docs/RELEASES.md` +43 −11
- `docs/map.md` +20 −20
- `app-combat.js` +16 −2
- `.claude/commands/playtest-triage.md` +16 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `rules.js` +6 −0
- `.claude/commands/ship.md` +4 −1
- `app-desktop.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.43.0"></a>
## v4.43.0 — 12 октября 2026

✨ РОСТ-17: формула бросает в 3D все свои кубы (до 20 на столе), числа каждой группы берутся с упавших костей, под результатом — все выпавшие значения; в истории бросков и в ленте «Последний бросок» указано место броска (вкладка или «Кубы»); лента «Последний бросок» вернулась на лист с демо, строки без плашек; демо нового листа: клик в правой панели не прокручивает её наверх, длинная формула в истории переносится, при возврате к персонажам лист не остаётся поверх меню

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8f4b5bb3...2b595650) · 10 файлов, +281 −210

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2b595650`](https://github.com/D1MANYCH/dnd-app/commit/2b595650) v4.43.0: feat(кубы): РОСТ-17: формула бросает в 3D все свои кубы, место броска в истории и ленте, правки демо нового листа

**Файлы (10):**

- `docs/map.md` +83 −83
- `index.html` +51 −51
- `style.css` +28 −39
- `app-dice.js` +48 −14
- `docs/RELEASES.md` +38 −10
- `app-sheet2.js` +13 −6
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-inventory.js` +3 −3
- `sw.js` +1 −1

</details>

<a id="v4.42.0"></a>
## v4.42.0 — 12 октября 2026

✨ РОСТ-8: демо нового листа включается в «Настройки → Вид → Новый лист (демо)» (в разработке, страница перезагружается); правая колонка демо — закреплённая боковая панель с хитами, отдыхом, атаками, кубами и последними бросками; выбор режима броска открывается у строки; заряды класса и ячейки ромбами; характеристики, спасброски и владения в три колонки, навыки в три колонки; панель не съезжает после повышения уровня; формула набранных кубов отдельной строкой; плашки преимущества не остаются от прошлого броска; в истории бросков «к20» вместо «d20»; тонкие полосы прокрутки в цвет темы; скруглённые нижние углы окон настроек и истории кубов; кнопки «Лист характеристик» не теряют выделение при открытии настроек

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a2f75519...8f4b5bb3) · 10 файлов, +530 −240

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`8f4b5bb3`](https://github.com/D1MANYCH/dnd-app/commit/8f4b5bb3) v4.42.0: feat(лист): РОСТ-8: демо нового листа в «Настройки → Вид», закреплённая правая панель, три колонки характеристик и навыков, ромбы зарядов и ячеек, правки истории бросков и окон

**Файлы (10):**

- `docs/map.md` +142 −142
- `app-sheet2.js` +240 −31
- `index.html` +58 −51
- `docs/RELEASES.md` +38 −10
- `app-settings.js` +21 −1
- `data.js` +10 −2
- `style.css` +11 −0
- `CHANGELOG.md` +6 −1
- `app-dice.js` +3 −1
- `sw.js` +1 −1

</details>

<a id="v4.41.2"></a>
## v4.41.2 — 12 октября 2026

🐛 PDF: в таблице «Атаки и оружие» шапка больше не налезает на первую строку; демо нового листа: поле уровня в шапке ужато по цифре, без оранжевой рамки и подложки при фокусе

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4899e2ef...a2f75519) · 8 файлов, +108 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`a2f75519`](https://github.com/D1MANYCH/dnd-app/commit/a2f75519) v4.41.2: fix(лист): PDF: в таблице «Атаки и оружие» шапка больше не налезает на первую строку; демо нового листа: поле уровня в шапке ужато по цифре, без оранжевой рамки и подложки при фокусе

**Файлы (8):**

- `index.html` +51 −51
- `docs/RELEASES.md` +34 −8
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `app-sheet2.js` +2 −1
- `app-pdf.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.41.1"></a>
## v4.41.1 — 11 октября 2026

🐛 РОСТ-8б: демо нового листа (?sheet2=1) по отзыву дизайнера — правая колонка 264 px в общей сетке рядом с шапкой; заголовки и метки владения цветом текста, синий цвет действия #35A6F2 только у действий; в таблицах характеристик и спасбросков одна линия под заголовком, без линий между строками; «Короткий» и «Длинный» отдых — кнопки; кубы — кнопки сеткой 3×N, нажатие добавляет куб того же вида («2к6»), «Бросить» кидает набор формулой, «Сбросить» очищает; уровень и опыт редактируются прямо в шапке листа

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8553236f...4899e2ef) · 8 файлов, +270 −91

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4899e2ef`](https://github.com/D1MANYCH/dnd-app/commit/4899e2ef) v4.41.1: fix(лист): РОСТ-8б: демо нового листа по отзыву дизайнера — правая колонка, цвета заголовков и действий, линии таблиц, кнопки отдыха и кубов, уровень и опыт в шапке

**Файлы (8):**

- `docs/sheet2-tokens.md` +107 −0
- `index.html` +51 −51
- `app-sheet2.js` +55 −21
- `docs/RELEASES.md` +38 −13
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.41.0"></a>
## v4.41.0 — 11 октября 2026

✨ РОСТ-7: «Превращение» на себя для 2014 и 2024 — после каста экран выбора зверя с ПО не выше уровня персонажа (полёт и плавание разрешены), закрыть экран — каст на другую цель; характеристики, спасброски и бонус мастерства — зверя; 2014 — свои хиты облика, остаток урона переходит на персонажа; 2024 — временные хиты равны хитам зверя, при их потере облик спадает; облик снимается с концом концентрации, выходом, при 0 хитов и из трекера боя, вместе с ним заканчивается заклинание; Круг луны 2014 — в Диком облике ячейка заклинания восстанавливает облику 1к8 хитов за круг ячейки

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fc2cf9a0...8553236f) · 19 файлов, +1037 −95

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`acb9b9cc`](https://github.com/D1MANYCH/dnd-app/commit/acb9b9cc) chore(лицензия): код приложения под GNU AGPL-3.0 — файл LICENSE и раздел о лицензии в README (игровые материалы SRD и WotC под лицензию не подпадают)
- [`8553236f`](https://github.com/D1MANYCH/dnd-app/commit/8553236f) v4.41.0: feat(дикий облик): РОСТ-7: «Превращение» на себя для 2014 и 2024 — выбор зверя после каста, характеристики и хиты зверя, облик снимается с концом концентрации, выходом, при 0 хитов и из трекера боя; Круг луны 2014 — ячейка восстанавливает облику 1к8 хитов за круг

**Файлы (19):**

- `LICENSE` +661 −0
- `app-wildshape.js` +97 −7
- `index.html` +52 −52
- `docs/RELEASES.md` +50 −11
- `tests/rules-cases.js` +46 −0
- `tests/headless.js` +38 −1
- `docs/map.md` +13 −13
- `rules.js` +19 −4
- `app-hp.js` +12 −1
- `data.js` +10 −2
- `app-spells.js` +9 −0
- `app-party.js` +6 −1
- `CHANGELOG.md` +6 −1
- `README.en.md` +6 −0
- `README.md` +6 −0
- `app-cast-effects.js` +2 −0
- `app-io.js` +1 −1
- `spell-effects.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v4.40.0"></a>
## v4.40.0 — 11 октября 2026

✨ РОСТ-6: Дикий облик для друида 2014 и 2024 — карточка на вкладке «Бой» с ограничениями по уровню и кругу (ПО, полёт и плавание, длительность, действие, заряды), экран выбора зверя с поиском, принятие и смена облика с тратой заряда, отказ при нуле зарядов; стат-блок облика с телесными характеристиками зверя, своими Инт/Мдр/Хар и владениями, броски атак; плашка облика в блоке хитов и в правой панели; 2014 — урон снимает хиты облика, остаток переходит на персонажа, «Отменить» возвращает облик; 2024 — известные облики (выучить/забыть), временные хиты при входе, КД не ниже 13 + Мдр; облик спадает при 0 хитов и снимается долгим отдыхом; хиты облика и стат-блок «!» в трекере боя; облик сохраняется при экспорте и импорте; версия схемы персонажа 48

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/adacf036...fc2cf9a0) · 18 файлов, +680 −136

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`fc2cf9a0`](https://github.com/D1MANYCH/dnd-app/commit/fc2cf9a0) v4.40.0: feat(дикий облик): РОСТ-6: Дикий облик для друида 2014 и 2024 — карточка на вкладке «Бой» с ограничениями по уровню и кругу (ПО, полёт и плавание, длительность, действие, заряды), экран выбора зверя с поиском, принятие и смена облика с тратой заряда, отказ при нуле зарядов; стат-блок облика с телесными характеристиками зверя, своими Инт/Мдр/Хар и владениями, броски атак; плашка облика в блоке хитов и в правой панели; 2014 — урон снимает хиты облика, остаток переходит на персонажа, «Отменить» возвращает облик; 2024 — известные облики (выучить/забыть), временные хиты при входе, КД не ниже 13 + Мдр; облик спадает при 0 хитов и снимается долгим отдыхом; хиты облика и стат-блок «!» в трекере боя; облик сохраняется при экспорте и импорте; версия схемы персонажа 48

**Файлы (18):**

- `app-wildshape.js` +228 −0
- `docs/map.md` +63 −62
- `index.html` +66 −50
- `tests/rules-cases.js` +78 −0
- `tests/headless.js` +58 −0
- `docs/RELEASES.md` +47 −5
- `rules.js` +51 −1
- `app-hp.js` +22 −3
- `app-party.js` +18 −6
- `data.js` +13 −3
- `app-io.js` +10 −0
- `CHANGELOG.md` +6 −1
- `app-core.js` +3 −3
- `app-migrate.js` +6 −0
- `style.css` +6 −0
- `sw.js` +2 −1
- `app-desktop.js` +1 −1
- `app-ui.js` +2 −0

</details>

<a id="v4.39.1"></a>
## v4.39.1 — 11 октября 2026

🐛 РОСТ-8: демо нового листа (?sheet2=1) на ПК занимает всю ширину вкладки вместо узкой колонки — имя больше не переносится по буквам, блоки не накладываются; на вкладке «Лист» с демо скрыта правая панель, дублировавшая хиты, КД и ячейки; выровнены колонки спасбросков и навыков и отступ названий с владением и без; «Кость хитов» и остаток костей в одной строке; в шапке демо — аватар или иконка класса вместо буквы

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1af21316...adacf036) · 7 файлов, +116 −67

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`adacf036`](https://github.com/D1MANYCH/dnd-app/commit/adacf036) v4.39.1: fix(лист): РОСТ-8: демо нового листа на ПК занимает всю ширину вкладки, скрыта дублирующая правая панель, выровнены колонки спасбросков и навыков, аватар или иконка класса в шапке

**Файлы (7):**

- `index.html` +50 −50
- `docs/RELEASES.md` +30 −5
- `app-sheet2.js` +17 −6
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `docs/map.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.39.0"></a>
## v4.39.0 — 11 октября 2026

✨ РОСТ-8: демо нового листа персонажа по макету дизайнера — включается адресом ?sheet2=1 (запоминается, ?sheet2=0 выключает), показывается только у зафиксированного листа; переключатель «Показать старый/новый»; шапка, характеристики, спасброски, навыки по характеристикам с владением и компетентностью, владения, КД/инициатива/скорость, хиты с уроном и лечением, спасброски от смерти при 0 хитов, короткий и долгий отдых, кость хитов, атаки, кубы, трата и возврат ячеек заклинаний, состояния; на ширине до 760 px — одна колонка

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7f1b92cb...1af21316) · 7 файлов, +423 −62

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1af21316`](https://github.com/D1MANYCH/dnd-app/commit/1af21316) v4.39.0: feat(лист): РОСТ-8: демо нового листа персонажа по макету дизайнера — включается адресом ?sheet2=1 (запоминается, ?sheet2=0 выключает), показывается только у зафиксированного листа; переключатель «Показать старый/новый»; шапка, характеристики, спасброски, навыки по характеристикам с владением и компетентностью, владения, КД/инициатива/скорость, хиты с уроном и лечением, спасброски от смерти при 0 хитов, короткий и долгий отдых, кость хитов, атаки, кубы, трата и возврат ячеек заклинаний, состояния; на ширине до 760 px — одна колонка

**Файлы (7):**

- `app-sheet2.js` +321 −0
- `index.html` +50 −49
- `docs/RELEASES.md` +30 −5
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `docs/map.md` +3 −3
- `sw.js` +2 −1

</details>

<a id="v4.38.1"></a>
## v4.38.1 — 10 октября 2026

✨ РОСТ-5: звери для Дикого облика — 87 зверей SRD 5.1 с показателем опасности от 0 до 6 (КД, хиты, скорости, характеристики, навыки, чувства, особенности, атаки с бонусом и уроном), файл загружается по требованию; расчёт ограничений Дикого облика по уровню друида: 2014 — ПО ¼/½/1 без плавания до 4 ур. и без полёта до 8 ур., Круг луны — бонусным действием, ПО 1, с 6 ур. уровень/3; 2024 — 4/6/8 известных обликов, полёт с 8 ур., временные хиты = уровень друида, Круг луны — ПО уровень/3, КД не ниже 13 + мод. Мудрости, временные хиты ×3; длительность — половина уровня друида в часах

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fa9dcd03...7f1b92cb) · 13 файлов, +1349 −62

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7f1b92cb`](https://github.com/D1MANYCH/dnd-app/commit/7f1b92cb) v4.38.1: feat(дикий облик): РОСТ-5: звери SRD для Дикого облика (87 зверей, загрузка по требованию) и расчёт ограничений облика по уровню друида для 2014 и 2024

**Файлы (13):**

- `beast-forms.js` +1093 −0
- `index.html` +53 −48
- `tests/rules-cases.js` +66 −0
- `docs/RELEASES.md` +36 −5
- `tests/headless.js` +41 −0
- `rules.js` +34 −0
- `data.js` +10 −2
- `docs/map.md` +5 −5
- `CHANGELOG.md` +6 −1
- `sw.js` +2 −1
- `docs/ARCHITECTURE.md` +1 −0
- `tests/headless-node.js` +1 −0
- `tests/runner.html` +1 −0

</details>

<a id="v4.38.0"></a>
## v4.38.0 — 10 октября 2026

✨ РОСТ-4: карточки заклинаний для печати — PDF A4, 9 карт 63×88 мм на листе с метками реза; кнопка «Карточки» на вкладке «Магия» и «Карточки заклинаний» на экране «Данные»; набор на выбор — подготовленные и заговоры или все известные; шапка в цвете школы с кругом, иконкой школы и метками К (концентрация) и Р (ритуал), свойства сеткой 2×2, описание подгоняется от 9 до 6 pt, свои заклинания длиннее 700 символов переносятся на карту-продолжение; режим «Экономить чернила» без цветных шапок; в PDF листа персонажа снова рисуется легенда школ магии с иконками

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/78de197f...fa9dcd03) · 11 файлов, +520 −115

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`fa9dcd03`](https://github.com/D1MANYCH/dnd-app/commit/fa9dcd03) v4.38.0: feat(печать): РОСТ-4: карточки заклинаний для печати — PDF A4, 9 карт 63×88 мм с метками реза; кнопка «Карточки» на вкладке «Магия» и на экране «Данные»; набор на выбор, шапка в цвете школы, режим «Экономить чернила»; в PDF листа персонажа снова рисуется легенда школ магии

**Файлы (11):**

- `app-pdf.js` +317 −17
- `index.html` +62 −48
- `docs/map.md` +41 −41
- `docs/RELEASES.md` +34 −5
- `tests/headless.js` +31 −0
- `app-spells.js` +16 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tests/headless-node.js` +1 −0
- `tests/runner.html` +1 −0

</details>

<a id="v4.37.0"></a>
## v4.37.0 — 10 октября 2026

✨ РОСТ-3: «Мои броски» на вкладке «Бой» — до 20 сохранённых формул кубиков с названием; нажатие на строку бросает формулу, на телефоне действия открываются в шторке; правка и удаление с подтверждением; в окне кубиков ссылка «Сохранить в мои броски» под формулой; импорт отбрасывает пустые записи и нечитаемые формулы; версия схемы персонажа 47

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b0071248...78de197f) · 12 файлов, +366 −90

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`78de197f`](https://github.com/D1MANYCH/dnd-app/commit/78de197f) v4.37.0: feat(бой): РОСТ-3: «Мои броски» — до 20 сохранённых формул кубиков с названием на вкладке «Бой», сохранение из окна кубиков, правка и удаление с подтверждением, импорт отбрасывает пустые записи и нечитаемые формулы; версия схемы персонажа 47

**Файлы (12):**

- `app-dice.js` +149 −0
- `index.html` +62 −48
- `docs/map.md` +32 −32
- `docs/RELEASES.md` +35 −5
- `tests/headless.js` +38 −0
- `style.css` +23 −0
- `data.js` +12 −3
- `CHANGELOG.md` +6 −1
- `app-migrate.js` +5 −0
- `app-io.js` +2 −0
- `sw.js` +1 −1
- `app-core.js` +1 −0

</details>

<a id="v4.36.7"></a>
## v4.36.7 — 10 октября 2026

🐛 АУД4-5: дварф 2024 получает +1 хит за каждый уровень («Дварфийская выдержка»); персонажи 2024 больше не получают расовые инструменты, доспехи и оружие из правил 2014 (дварф, эльф); «Мастер на все руки» 2024 прибавляет половину бонуса мастерства к инициативе, но не вместе с бонусом мастерства от «Бдительного»; смена черты происхождения не снимает бонус «Бдительного» к инициативе, если он взят ещё раз

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8df2c340...b0071248) · 10 файлов, +164 −76

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b0071248`](https://github.com/D1MANYCH/dnd-app/commit/b0071248) v4.36.7: fix(правила 2024): АУД4-5: дварф 2024 получает +1 хит за каждый уровень («Дварфийская выдержка»); персонажи 2024 больше не получают расовые инструменты, доспехи и оружие из правил 2014 (дварф, эльф); «Мастер на все руки» 2024 прибавляет половину бонуса мастерства к инициативе, но не вместе с бонусом мастерства от «Бдительного»; смена черты происхождения не снимает бонус «Бдительного» к инициативе, если он взят ещё раз

**Файлы (10):**

- `index.html` +48 −48
- `tests/rules-cases.js` +42 −3
- `docs/RELEASES.md` +33 −5
- `rules.js` +10 −7
- `data.js` +11 −3
- `docs/map.md` +6 −6
- `app-combat.js` +6 −1
- `CHANGELOG.md` +6 −1
- `app-proficiencies.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.36.6"></a>
## v4.36.6 — 9 октября 2026

🐛 АУД4-4: кость хитов на 0 ХП приводит в сознание и сбрасывает спасброски от смерти; число в поле ХП своего персонажа в трекере боя ставит ХП напрямую, без временных ХП (0 — без сознания и конец концентрации); «Отменить» после урона возвращает сорванную концентрацию и её эффекты; если убран участник, ходивший последним, начинается новый раунд; «Назад» и снова «Вперёд» через границу раунда не уменьшают длительность эффектов второй раз; импорт отряда присваивает записям id, не принимает иконки с разметкой и приводит характеристики к числам; правка ХП участника боя обновляет его статус; при равной инициативе раньше ходит участник с большим модификатором Ловкости; одноимённые участники в начале боя нумеруются

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1d4d715f...8df2c340) · 11 файлов, +367 −84

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`8df2c340`](https://github.com/D1MANYCH/dnd-app/commit/8df2c340) v4.36.6: fix(бой): АУД4-4: кость хитов на 0 ХП приводит в сознание и сбрасывает спасброски от смерти; ХП в трекере боя ставятся напрямую; отмена урона возвращает концентрацию; новый раунд при удалении последнего ходившего; переход по границе раунда не удваивает уменьшение эффектов; безопасный импорт отряда; статус по правке ХП; порядок по модификатору Ловкости; нумерация одноимённых участников

**Файлы (11):**

- `index.html` +48 −48
- `app-party.js` +71 −15
- `app-hp.js` +74 −1
- `tests/headless.js` +74 −0
- `docs/RELEASES.md` +35 −8
- `tests/rules-cases.js` +26 −0
- `docs/map.md` +8 −8
- `rules.js` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.36.5"></a>
## v4.36.5 — 9 октября 2026

🐛 АУД4-3: генерация характеристик больше не стирает прибавки от увеличений характеристик и черт и недоступна после фиксации основы; смена предыстории снимает навыки прежней, если их не даёт раса или класс; спасбросок от «Устойчивого» сохраняется при смене класса (у старых персонажей характеристика определяется миграцией, если однозначна); увеличение характеристик и черты не понижают значение выше потолка; черта без доступной характеристики объясняет, почему её нельзя взять; персонаж 2024 открывается после загрузки данных редакции, заклинания вида до неё не удаляются; новая раскладка классов снимает отметки увеличений характеристик убранных классов и уровней; раскрытие панелей выбора не переносится на другого персонажа; «Осталось выбрать» считает навыки класса по текущим классам

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f80188cc...1d4d715f) · 16 файлов, +529 −282

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`fd3d4ccb`](https://github.com/D1MANYCH/dnd-app/commit/fd3d4ccb) chore(dev): экономия токенов: карта docs/map.md пересчитывается при каждом /bump и обновлена; проверка verifier — одна на фазу; хук размера сессии перенесён в глобальные (~/.claude/hooks)
- [`1d4d715f`](https://github.com/D1MANYCH/dnd-app/commit/1d4d715f) v4.36.5: fix(создание): АУД4-3: генерация характеристик больше не стирает прибавки от увеличений характеристик и черт и недоступна после фиксации основы; смена предыстории снимает навыки прежней, если их не даёт раса или класс; спасбросок от «Устойчивого» сохраняется при смене класса (у старых персонажей характеристика определяется миграцией, если однозначна); увеличение характеристик и черты не понижают значение выше потолка; черта без доступной характеристики объясняет, почему её нельзя взять; персонаж 2024 открывается после загрузки данных редакции, заклинания вида до неё не удаляются; новая раскладка классов снимает отметки увеличений характеристик убранных классов и уровней; раскрытие панелей выбора не переносится на другого персонажа; «Осталось выбрать» считает навыки класса по текущим классам

**Файлы (16):**

- `docs/map.md` +206 −204
- `tests/headless.js` +113 −0
- `index.html` +49 −49
- `docs/RELEASES.md` +41 −5
- `app-combat.js` +28 −2
- `app-asi.js` +17 −5
- `app-migrate.js` +14 −0
- `app-progress.js` +14 −0
- `data.js` +11 −3
- `app-core.js` +12 −0
- `app-hp.js` +5 −4
- `tools/bump-version.js` +9 −0
- `CHANGELOG.md` +6 −1
- `CLAUDE.md` +3 −3
- `.claude/settings.json` +0 −5
- `sw.js` +1 −1

</details>

<a id="v4.36.4"></a>
## v4.36.4 — 9 октября 2026

🐛 АУД4-2: синхронизация с Google Диском: нераспознанный или повреждённый файл на Диске больше не перезаписывается — статус «Файл на Диске повреждён» и кнопка «Перезаписать файл на Диске» с подтверждением; файл от более новой версии приложения не трогается; если на Диске оказалось два файла, второй вливается в старший и удаляется; если перед заменой или удалением данных не удалось сделать резервную копию, синхронизация останавливается; по истечении входа — статус «Нужно войти снова» и одно уведомление; своё заклинание, изменённое на двух устройствах, сохраняется в обеих версиях (копия «(с устройства)»); правка, сделанная во время синхронизации, больше не затирает изменения с другого устройства; вопрос об одноимённых персонажах больше не блокирует синхронизацию; персонаж, удалённый на другом устройстве больше 90 дней назад, не возвращается; удаления, сделанные при выключенной синхронизации, учитываются при включении; снимки «перед синхронизацией» хранятся отдельно (3) и не вытесняют ручные и ежедневные

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/890213de...f80188cc) · 9 файлов, +461 −143

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`f80188cc`](https://github.com/D1MANYCH/dnd-app/commit/f80188cc) v4.36.4: fix(синхронизация): АУД4-2: файл на Диске не перезаписывается при повреждении или более новой версии, дубль файла вливается и удаляется, остановка без резервной копии, статус «Нужно войти снова», конфликт своих заклинаний сохраняет обе версии, правки во время синхронизации не затирают чужие, удаления учитываются, снимки «перед синхронизацией» хранятся отдельно

**Файлы (9):**

- `app-sync.js` +188 −78
- `tests/headless.js` +157 −3
- `index.html` +48 −48
- `docs/RELEASES.md` +32 −5
- `tests/headless-node.js` +14 −0
- `data.js` +10 −2
- `app-backup.js` +5 −5
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.36.3"></a>
## v4.36.3 — 9 октября 2026

🐛 АУД4-1: импорт и миграции: персонаж, на котором миграция падает, пропускается и попадает в счётчик пропущенных, остальные загружаются; если не прочитан ни один — текущие данные не меняются; заклинание из файла, которого нет в этой версии, сохраняется как есть (на листе — «Неизвестное заклинание #id», тост с числом таких заклинаний) и больше не стирается на других устройствах; файл из более новой версии приложения не импортируется; при импорте характеристики приводятся к 1–30, монеты и опыт — к неотрицательным числам, редакция — к 2014 или 2024, имя и прочие короткие поля — до 200 символов; «Заменить всё» файлом без истории ХП очищает историю; полный бэкап хранит и восстанавливает выключенные книги; пустой или битый массив в данных персонажа заменяется значением по умолчанию; подготовленные заклинания из билда у персонажа 2024 привязываются к версии PH24; скачивание файла персонажа освобождает память; «Поделиться» без поддержки кеша показывает ошибку, файл из «Поделиться» удаляется после разбора

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/381c864f...890213de) · 9 файлов, +276 −80

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`890213de`](https://github.com/D1MANYCH/dnd-app/commit/890213de) v4.36.3: fix(импорт): АУД4-1: импорт и миграции устойчивы к битым данным и более новым файлам; неизвестные заклинания сохраняются, значения при импорте нормализуются, полный бэкап хранит выключенные книги, «Заменить всё» очищает историю ХП

**Файлы (9):**

- `app-io.js` +94 −13
- `index.html` +48 −48
- `tests/headless.js` +67 −1
- `docs/RELEASES.md` +32 −5
- `app-migrate.js` +14 −6
- `data.js` +12 −4
- `CHANGELOG.md` +6 −1
- `app-backup.js` +2 −1
- `sw.js` +1 −1

</details>

<a id="v4.36.2"></a>
## v4.36.2 — 8 октября 2026

✨ СОЗД-6: в конце блока «Осталось выбрать» — строка «Персонаж готов →», на телефоне при заполненных выборах — «Всё выбрано» с той же кнопкой; на телефоне карточка личности и «Владения» раскрываются сами, пока в них есть незаполненный выбор; на экране характеристики — пояснение, откуда «Основа»; «+1 к двум характеристикам» после выбора сворачивается с кнопкой «Изменить»; навыки в панелях расы и класса по алфавиту; покупка очков у нового персонажа начинается с 8; описание полуэльфа — «Универсальность навыков» вместо «Способности к языкам»; персонаж 2024 до загрузки данных редакции больше не вызывает ошибку при выборе расы

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/32479cc0...381c864f) · 7 файлов, +138 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`381c864f`](https://github.com/D1MANYCH/dnd-app/commit/381c864f) v4.36.2: feat(создание): СОЗД-6: в конце блока «Осталось выбрать» — строка «Персонаж готов →», на телефоне при заполненных выборах — «Всё выбрано» с той же кнопкой; на телефоне карточка личности и «Владения» раскрываются сами, пока в них есть незаполненный выбор; на экране характеристики — пояснение, откуда «Основа»; «+1 к двум характеристикам» после выбора сворачивается с кнопкой «Изменить»; навыки в панелях расы и класса по алфавиту; покупка очков у нового персонажа начинается с 8; описание полуэльфа — «Универсальность навыков» вместо «Способности к языкам»; персонаж 2024 до загрузки данных редакции больше не вызывает ошибку при выборе расы

**Файлы (7):**

- `index.html` +48 −48
- `app-combat.js` +39 −9
- `docs/RELEASES.md` +30 −5
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `app-asi.js` +3 −1
- `sw.js` +1 −1

</details>

<a id="v4.36.1"></a>
## v4.36.1 — 8 октября 2026

🐛 СОЗД-5: новый персонаж «С нуля» больше не получает отметки навыков и спасбросков от ранее открытого; в панелях навыков расы и предыстории навык, уже данный классом, расой или предысторией, недоступен (зачёркнут), как в панели класса; в классической раскладке характеристик нажатие на название открывает экран характеристики с разбивкой; при переключении редакции по умолчанию на 2024 данные редакции загружаются сразу, новый персонаж 2024 открывается после загрузки; компетентность выбирается только из навыков, которыми персонаж владеет

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/beb2305d...32479cc0) · 11 файлов, +160 −62

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`32479cc0`](https://github.com/D1MANYCH/dnd-app/commit/32479cc0) v4.36.1: fix(создание): СОЗД-5: новый персонаж «С нуля» больше не получает отметки навыков и спасбросков от ранее открытого; в панелях навыков расы и предыстории навык, уже данный классом, расой или предысторией, недоступен (зачёркнут), как в панели класса; в классической раскладке характеристик нажатие на название открывает экран характеристики с разбивкой; при переключении редакции по умолчанию на 2024 данные редакции загружаются сразу, новый персонаж 2024 открывается после загрузки; компетентность выбирается только из навыков, которыми персонаж владеет

**Файлы (11):**

- `index.html` +48 −48
- `docs/RELEASES.md` +34 −5
- `app-combat.js` +29 −4
- `data.js` +10 −2
- `tests/headless.js` +12 −0
- `app-core.js` +7 −0
- `CHANGELOG.md` +6 −1
- `class-choices.js` +6 −1
- `style.css` +6 −0
- `sw.js` +1 −1
- `app-settings.js` +1 −0

</details>

<a id="v4.36.0"></a>
## v4.36.0 — 8 октября 2026

✨ СОЗД-4: на экране описания характеристики — блок «Из чего сложено»: основа (из покупки очков / стандартного набора / 4к6), раса, предыстория (2024), увеличение характеристик, черты и итог; расхождение с итогом (ручные правки) — строка «Прочее»; прирост от увеличения характеристик и черт теперь учитывается отдельно (с потолком 20), у ранее взятых он попадает в основу или «Прочее»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/38f760d1...beb2305d) · 9 файлов, +168 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`beb2305d`](https://github.com/D1MANYCH/dnd-app/commit/beb2305d) v4.36.0: feat(создание): СОЗД-4: на экране описания характеристики — блок «Из чего сложено»: основа, раса, предыстория (2024), увеличение характеристик, черты и итог; расхождение с итогом — строка «Прочее»; прирост от увеличения характеристик и черт учитывается отдельно (с потолком 20)

**Файлы (9):**

- `index.html` +48 −48
- `docs/RELEASES.md` +32 −5
- `app-combat.js` +31 −0
- `app-asi.js` +16 −3
- `tests/headless.js` +14 −0
- `data.js` +10 −2
- `style.css` +10 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.35.1"></a>
## v4.35.1 — 8 октября 2026

🐛 персонаж из готового билда: заклинания, подготовленные при создании, теперь отмечены «Подготовлено» на вкладке «Магия» и в PDF; у сохранённых персонажей отметки восстанавливаются при загрузке

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2e7d472d...38f760d1) · 9 файлов, +157 −67

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`38f760d1`](https://github.com/D1MANYCH/dnd-app/commit/38f760d1) v4.35.1: fix(заклинания): персонаж из готового билда: заклинания, подготовленные при создании, теперь отмечены «Подготовлено» на вкладке «Магия» и в PDF; у сохранённых персонажей отметки восстанавливаются при загрузке

**Файлы (9):**

- `index.html` +48 −48
- `tests/headless.js` +34 −5
- `docs/RELEASES.md` +32 −5
- `app-migrate.js` +20 −0
- `data.js` +11 −3
- `app-builds.js` +4 −3
- `CHANGELOG.md` +6 −1
- `app-pdf.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.35.0"></a>
## v4.35.0 — 8 октября 2026

✨ СОЗД-3: на листе после фиксации основы — блок «Осталось выбрать»: незаполненные навыки расы, класса и предыстории, прибавки расы к характеристикам, расовая черта, языки, инструменты и выборы класса (компетентность, боевой стиль и т.п.); у каждого пункта «Выбрать →» ведёт к месту выбора, на телефоне раскрывая свёрнутую карточку и «Владения»; когда выбирать нечего, блок скрыт. «Персонаж готов» при незаполненных выборах показывает список и кнопку «Всё равно зафиксировать»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0472c88b...2e7d472d) · 9 файлов, +217 −61

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2e7d472d`](https://github.com/D1MANYCH/dnd-app/commit/2e7d472d) v4.35.0: feat(создание): СОЗД-3: блок «Осталось выбрать» на листе после фиксации основы (навыки, прибавки расы, черта, языки, инструменты, выборы класса), «Выбрать →» ведёт к месту выбора; «Персонаж готов» при незаполненных выборах показывает список и кнопку «Всё равно зафиксировать»

**Файлы (9):**

- `app-combat.js` +105 −4
- `index.html` +49 −48
- `docs/RELEASES.md` +32 −5
- `data.js` +10 −2
- `style.css` +11 −0
- `CHANGELOG.md` +6 −1
- `app-proficiencies.js` +2 −0
- `sw.js` +1 −1
- `class-choices.js` +1 −0

</details>

<a id="v4.34.0"></a>
## v4.34.0 — 8 октября 2026

✨ СОЗД-2: у отмеченного навыка на листе — метка источника: «Раса», «Класс», «Предыст.» или «Своё» (на экране уже 600 px — только значок, название в подсказке); в панели навыков предыстории на выбор (SCAG/VRGR) — счётчик «Выбрано: N/M» и предупреждение при недоборе; набранный выбор навыков расы, класса и предыстории сворачивается до выбранных с кнопкой «Изменить»; прибавки полуэльфа нельзя менять на зафиксированном листе; счётчик навыков заполняется сразу при открытии персонажа

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fe86080b...0472c88b) · 8 файлов, +156 −62

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0472c88b`](https://github.com/D1MANYCH/dnd-app/commit/0472c88b) v4.34.0: feat(создание): СОЗД-2: у отмеченного навыка на листе — метка источника: «Раса», «Класс», «Предыст.» или «Своё» (на экране уже 600 px — только значок, название в подсказке); в панели навыков предыстории на выбор (SCAG/VRGR) — счётчик «Выбрано: N/M» и предупреждение при недоборе; набранный выбор навыков расы, класса и предыстории сворачивается до выбранных с кнопкой «Изменить»; прибавки полуэльфа нельзя менять на зафиксированном листе; счётчик навыков заполняется сразу при открытии персонажа

**Файлы (8):**

- `index.html` +48 −48
- `app-combat.js` +56 −2
- `docs/RELEASES.md` +31 −8
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +3 −0
- `sw.js` +1 −1
- `app-core.js` +1 −0

</details>

<a id="v4.33.1"></a>
## v4.33.1 — 8 октября 2026

🔧 скриншоты приложения пересняты на текущей версии — 6 для компьютера (1920×1080) и 3 для телефона (1170×2532), в manifest.json обновлены размеры снимков для окна установки; README на русском переписан под v4.32: две редакции 2014/2024, 48 готовых билдов, 760 заклинаний, кнопка «Использовать», замок листа, синхронизация через Google Диск, ссылка на Boosty

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0203cc88...fe86080b) · 17 файлов, +132 −90

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`fe86080b`](https://github.com/D1MANYCH/dnd-app/commit/fe86080b) v4.33.1: chore(docs): скриншоты приложения пересняты на текущей версии (6 для компьютера, 3 для телефона), размеры снимков в manifest.json, README на русском переписан под v4.32

**Файлы (17):**

- `index.html` +48 −48
- `docs/RELEASES.md` +43 −11
- `README.md` +18 −21
- `data.js` +10 −2
- `docs/screenshots/README.md` +4 −4
- `CHANGELOG.md` +6 −1
- `manifest.json` +2 −2
- `sw.js` +1 −1
- `docs/screenshots/01-character-sheet.webp` +0 −0
- `docs/screenshots/02-builds-picker.webp` +0 −0
- `docs/screenshots/03-build-guide.webp` +0 −0
- `docs/screenshots/04-spells.webp` +0 −0
- `docs/screenshots/05-dice.webp` +0 −0
- `docs/screenshots/06-combat.webp` +0 −0
- `docs/screenshots/m01-character-sheet.webp` +0 −0
- `docs/screenshots/m02-builds-picker.webp` +0 −0
- `docs/screenshots/m04-spells.webp` +0 −0

</details>

<a id="v4.33.0"></a>
## v4.33.0 — 8 октября 2026

✨ СОЗД-1: панель «Навыки класса» на листе под панелью расы — после фиксации основы класс выбирает навыки из своего списка: бард и следопыт 3, плут 4, остальные 2; бард, следопыт и плут вторым классом — 1. Счётчик «Выбрано N/M», лимит, предупреждение при недоборе; навыки от расы и предыстории недоступны для выбора. У существующих персонажей уже отмеченные навыки из списка класса засчитываются как выбор. У волшебника редакции 2024 в списке навыков добавлена «Природа» (PHB 2024, стр. 77)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b9df6985...0203cc88) · 12 файлов, +328 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`15ad1e0b`](https://github.com/D1MANYCH/dnd-app/commit/15ad1e0b) chore(docs): английский README (README.en.md) и ссылка на него из README.md
- [`0203cc88`](https://github.com/D1MANYCH/dnd-app/commit/0203cc88) v4.33.0: feat(создание): СОЗД-1: панель «Навыки класса» на листе — выбор навыков класса после фиксации основы, счётчик «Выбрано N/M», лимиты по классам; у волшебника 2024 в списке навыков добавлена «Природа»

**Файлы (12):**

- `app-combat.js` +133 −0
- `index.html` +50 −49
- `README.en.md` +61 −0
- `docs/RELEASES.md` +42 −5
- `tests/headless.js` +16 −0
- `data.js` +13 −2
- `CHANGELOG.md` +6 −1
- `data-2024.js` +3 −1
- `README.md` +1 −1
- `sw.js` +1 −1
- `app-core.js` +1 −0
- `app-hp.js` +1 −0

</details>

<a id="v4.32.2"></a>
## v4.32.2 — 8 октября 2026

🐛 страница privacy.html получила иконку приложения во вкладке браузера (icons/icon-192.png), раньше вкладка была без иконки

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/07c0c9ea...b9df6985) · 6 файлов, +95 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b9df6985`](https://github.com/D1MANYCH/dnd-app/commit/b9df6985) v4.32.2: fix(privacy): страница privacy.html получила иконку приложения во вкладке браузера (icons/icon-192.png), раньше вкладка была без иконки

**Файлы (6):**

- `index.html` +48 −48
- `docs/RELEASES.md` +29 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `privacy.html` +1 −0

</details>

<a id="v4.32.1"></a>
## v4.32.1 — 8 октября 2026

🐛 строка «Синхронизация» на экране «Данные»: между кнопками «Синхронизировать сейчас», «Выйти», «Выключить и удалить с Диска» и ссылкой «Что хранится» промежуток 12 px вместо слитного ряда; ссылка «Что хранится» приглушённым цветом статуса; на узком экране кнопки переносятся на вторую строку

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/06f0091b...07c0c9ea) · 7 файлов, +100 −58

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`07c0c9ea`](https://github.com/D1MANYCH/dnd-app/commit/07c0c9ea) v4.32.1: fix(sync): промежуток 12 px между кнопками и ссылкой в строке «Синхронизация» на экране «Данные», ссылка «Что хранится» приглушённым цветом статуса, на узком экране кнопки переносятся на вторую строку

**Файлы (7):**

- `index.html` +48 −48
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +4 −0
- `app-sync.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.32.0"></a>
## v4.32.0 — 8 октября 2026

✨ SYNC-4: синхронизация через Google Диск доступна всем без ?sync=1 — строка «Синхронизация» на экране «Данные», включается входом через Google; кнопка «Выключить и удалить с Диска» удаляет файл синхронизации и отменяет вход; страница privacy.html — что хранится и как удалить; блок «Синхронизация» в справке, раздел «Данные»; если файла на Диске нет, слияние начинается с пустой базы и не удаляет свои заклинания на других устройствах

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e6d3a92b...06f0091b) · 7 файлов, +195 −67

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`06f0091b`](https://github.com/D1MANYCH/dnd-app/commit/06f0091b) v4.32.0: feat(sync): SYNC-4: синхронизация через Google Диск доступна всем без ?sync=1 — строка «Синхронизация» на экране «Данные», включается входом через Google; кнопка «Выключить и удалить с Диска» удаляет файл синхронизации и отменяет вход; страница privacy.html — что хранится и как удалить; блок «Синхронизация» в справке, раздел «Данные»; если файла на Диске нет, слияние начинается с пустой базы и не удаляет свои заклинания на других устройствах

**Файлы (7):**

- `index.html` +54 −50
- `privacy.html` +63 −0
- `app-sync.js` +31 −8
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.31.10"></a>
## v4.31.10 — 8 октября 2026

✨ SYNC-3: живая синхронизация персонажей и своих заклинаний с файлом dnd-sync.json на Google Диске (пока только по адресу с ?sync=1) — при старте, через 5 с после сохранения, при сворачивании и возврате во вкладку, при появлении сети и по кнопке «Синхронизировать сейчас»; удаление персонажа доходит до других устройств; правка с обеих сторон — копия «Имя (с устройства)»; при первой синхронизации одноимённых персонажей — выбор «Объединить / Оставить оба»; перед применением — резервная копия «перед синхронизацией»; статус на экране «Данные»; 2 теста

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/29ec7d89...e6d3a92b) · 9 файлов, +349 −89

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e6d3a92b`](https://github.com/D1MANYCH/dnd-app/commit/e6d3a92b) v4.31.10: feat(sync): SYNC-3: живая синхронизация персонажей и своих заклинаний с файлом dnd-sync.json на Google Диске (пока только по ?sync=1) — при старте, после сохранения, при сворачивании, появлении сети и по кнопке; удаления доходят до других устройств; конфликт — копия «Имя (с устройства)»; резервная копия перед применением; статус на экране «Данные»; 2 теста

**Файлы (9):**

- `app-sync.js` +226 −30
- `index.html` +48 −48
- `docs/RELEASES.md` +32 −5
- `tests/headless.js` +17 −0
- `data.js` +10 −2
- `app-core.js` +7 −1
- `CHANGELOG.md` +6 −1
- `app-backup.js` +2 −1
- `sw.js` +1 −1

</details>

<a id="v4.31.9"></a>
## v4.31.9 — 8 октября 2026

✨ SYNC-2: движок слияния для синхронизации — функции syncHashChar и syncMerge в app-sync.js: персонаж сравнивается по хешу с базой прошлой синхронизации; изменён на обоих устройствах — остаются оба, второй как «Имя (с устройства)»; удаление передаётся надгробием (хранится 90 дней), правка побеждает удаление; свои заклинания сливаются по id. В интерфейсе пока не подключён; 11 тестов (блок 67)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6075fd09...29ec7d89) · 9 файлов, +370 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`29ec7d89`](https://github.com/D1MANYCH/dnd-app/commit/29ec7d89) v4.31.9: feat(sync): SYNC-2: движок слияния для синхронизации — syncHashChar и syncMerge в app-sync.js (хеш с базой прошлой синхронизации, надгробия удалений на 90 дней, слияние своих заклинаний по id), в интерфейсе пока не подключён; 11 тестов

**Файлы (9):**

- `app-sync.js` +149 −0
- `tests/headless.js` +120 −0
- `index.html` +48 −48
- `docs/RELEASES.md` +32 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tests/headless-node.js` +2 −0
- `tests/runner.html` +2 −0

</details>

<a id="v4.31.8"></a>
## v4.31.8 — 8 октября 2026

✨ SYNC-1: вход через Google и пробная запись в скрытую папку приложения на Google Диске — строка «Синхронизация» на экране «Данные», видна только по адресу с ?sync=1; Service Worker пропускает запросы к Google мимо своего кеша

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/10b2d8ed...6075fd09) · 6 файлов, +309 −56

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6075fd09`](https://github.com/D1MANYCH/dnd-app/commit/6075fd09) v4.31.8: feat(sync): SYNC-1: вход через Google и пробная запись в скрытую папку приложения на Google Диске — строка «Синхронизация» на экране «Данные», видна только по адресу с ?sync=1; Service Worker пропускает запросы к Google мимо своего кеша

**Файлы (6):**

- `app-sync.js` +212 −0
- `index.html` +49 −47
- `docs/RELEASES.md` +29 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +3 −1

</details>

<a id="v4.31.7"></a>
## v4.31.7 — 8 октября 2026

🐛 ПК-6: от 1600 px лист в три колонки (вид характеристик 2024) — карточка личности на две колонки, характеристики в третьей, «Здоровье и Бой» и «Владения» под личностью; правая панель по высоте содержимого, строка «Концентрация» с переходом к подробностям, кубы и ячейки раскрыты сразу

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1ffc5e46...10b2d8ed) · 8 файлов, +153 −56

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`10b2d8ed`](https://github.com/D1MANYCH/dnd-app/commit/10b2d8ed) v4.31.7: fix(ui): ПК-6: от 1600 px лист в три колонки (вид характеристик 2024) — карточка личности на две колонки, характеристики в третьей, «Здоровье и Бой» и «Владения» под личностью; правая панель по высоте содержимого, строка «Концентрация» с переходом к подробностям, кубы и ячейки раскрыты сразу

**Файлы (8):**

- `index.html` +47 −47
- `docs/RELEASES.md` +31 −5
- `app-desktop.js` +31 −0
- `style.css` +26 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `app-cast-effects.js` +1 −0

</details>

<a id="v4.31.6"></a>
## v4.31.6 — 8 октября 2026

🐛 ПК-5: на десктопе после фиксации основы карточка личности — строка-сводка с «Подробнее ▾», аватар, имя, уровень и опыт остаются; в «Магии» уровни без ячеек свёрнуты в строку «Уровни без ячеек ▾»; кошель — пять монет в ряд (274 → 106 px); оружие — одной строкой (118 → 84 px); одиночный участник «Отряда» во всю ширину; подсказка в пустом разделе «Записей»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/09500dff...1ffc5e46) · 7 файлов, +138 −58

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1ffc5e46`](https://github.com/D1MANYCH/dnd-app/commit/1ffc5e46) v4.31.6: fix(ui): ПК-5: на десктопе после фиксации основы карточка личности — строка-сводка с «Подробнее ▾», аватар, имя, уровень и опыт остаются; в «Магии» уровни без ячеек свёрнуты в строку «Уровни без ячеек ▾»; кошель — пять монет в ряд (274 → 106 px); оружие — одной строкой (118 → 84 px); одиночный участник «Отряда» во всю ширину; подсказка в пустом разделе «Записей»

**Файлы (7):**

- `index.html` +47 −47
- `style.css` +42 −0
- `docs/RELEASES.md` +30 −5
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `app-notes.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.31.5"></a>
## v4.31.5 — 6 октября 2026

🐛 ПК: колонка вкладок, «Прогресса» и страниц одной ширины — свободное место между сайдбаром и правой панелью, до 1400 px (1089 px на 1440, 1297 px на 1920); на 1200–1599 px правая панель свёрнута в полосу иконок 48 px (хиты, d20, КД, уровень, ячейки, состояния), раскрывается по клику и запоминает состояние; настройки в две колонки

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/94591275...09500dff) · 7 файлов, +222 −69

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`09500dff`](https://github.com/D1MANYCH/dnd-app/commit/09500dff) v4.31.5: fix(ui): ПК-4: колонка вкладок, «Прогресса» и страниц одной ширины до 1400 px; на 1200–1599 px правая панель — полоса иконок 48 px, раскрывается по клику; настройки в две колонки

**Файлы (7):**

- `index.html` +47 −47
- `style.css` +76 −10
- `app-desktop.js` +52 −3
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.31.4"></a>
## v4.31.4 — 6 октября 2026

🐛 ПК: кнопки на десктопе трёх видов — «+ Добавить…», «Найти заклинание», «Атака/Урон», «+ Добавить оружие» одним текстовым стилем 13 px высотой 28 px без рамок и скруглений; бейдж билда и статус союзника — текстом без рамки; ± ячеек и монет, ✕ оружия, импорт/экспорт отряда — цели 28×28; стат-блоки «Магии» и поле значения характеристики без коробок; свой чекбокс 18 px с ромбом в выборе участников боя; заголовок окна кубов 18 px

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/16ce151d...94591275) · 6 файлов, +204 −56

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`94591275`](https://github.com/D1MANYCH/dnd-app/commit/94591275) v4.31.4: fix(ui): ПК: кнопки на десктопе трёх видов, бейдж и статус текстом, цели 28×28, стат-блоки «Магии» без коробок, свой чекбокс с ромбом в выборе участников боя, заголовок окна кубов 18 px

**Файлы (6):**

- `style.css` +111 −0
- `index.html` +47 −47
- `docs/RELEASES.md` +29 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.31.3"></a>
## v4.31.3 — 6 октября 2026

🐛 ПК: шрифты на десктопе (от 1200 px) по шкале 11/12/13/14/16/18/22/28 вместо дробных размеров; заголовки разделов — 16 px (были 16,8 и 18,72), заголовок страницы — 18; все подписи капсом — 12 px с одним межбуквенным интервалом; текст справки и «О версии» — 14 px; метка источника — 11 px; КД и хиты — 28 px. Мобильный вид без изменений

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e41d4812...16ce151d) · 6 файлов, +170 −56

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`16ce151d`](https://github.com/D1MANYCH/dnd-app/commit/16ce151d) v4.31.3: fix(ui): ПК: шрифты на десктопе по шкале 11/12/13/14/16/18/22/28, заголовки разделов 16 px, подписи капсом 12 px, текст справки 14 px, КД и хиты 28 px

**Файлы (6):**

- `index.html` +47 −47
- `style.css` +77 −0
- `docs/RELEASES.md` +29 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.31.2"></a>
## v4.31.2 — 6 октября 2026

🐛 ПК: шапка на десктопе — от боковой панели до края окна, без вылета на 240 px, содержимое по левому краю колонки; полоса прокрутки зарезервирована (scrollbar-gutter), ширина контента не прыгает при смене вкладок; кнопки и поля ввода — шрифтом страницы вместо Arial (было 51 узел); «Обновить принудительно» — 12 px; карточка личности: «Класс» и «Раса» в одной строке, «+ Второй класс», «Дополнения» и панель расы — на всю ширину; книги: у подключённой «✓», у неподключённой «+», на зафиксированной основе показываются только подключённые

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/97fc49c8...e41d4812) · 7 файлов, +127 −62

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e41d4812`](https://github.com/D1MANYCH/dnd-app/commit/e41d4812) v4.31.2: fix(ui): ПК: шапка на десктопе от боковой панели до края окна, scrollbar-gutter, кнопки и поля шрифтом страницы, карточка личности и книги

**Файлы (7):**

- `index.html` +47 −47
- `docs/RELEASES.md` +30 −5
- `style.css` +29 −4
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `app-combat.js` +3 −1
- `sw.js` +1 −1

</details>

<a id="v4.31.1"></a>
## v4.31.1 — 3 октября 2026

🐛 кнопка «Обновить принудительно» в «О версии»: подпись была почти не видна (контраст 1,4 в обеих темах) — теперь текстовая кнопка без фона, контраст ≥ 5

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9ae62da0...97fc49c8) · 6 файлов, +96 −59

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`97fc49c8`](https://github.com/D1MANYCH/dnd-app/commit/97fc49c8) v4.31.1: fix(ui): кнопка «Обновить принудительно» в «О версии»: контраст подписи 1,4 → ≥ 5, текстовая кнопка без фона

**Файлы (6):**

- `index.html` +47 −47
- `docs/RELEASES.md` +29 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +3 −3
- `sw.js` +1 −1

</details>

<a id="v4.31.0"></a>
## v4.31.0 — 3 октября 2026

✨ ячейки заклинаний: на зафиксированном листе кнопки − и + тратят и возвращают ячейку (как тап по ромбу), максимум ячеек не меняется и считается по уровню; на открытом листе − и + по-прежнему правят максимум; то же для ячеек пакта колдуна; подсказки на кнопках называют действие; «О версии» — кнопка «Обновить принудительно» рядом с «Актуальная версия ✓»: сбрасывает кэш приложения и Service Worker и перезагружает страницу, персонажи и настройки не удаляются

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f7565963...9ae62da0) · 9 файлов, +167 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9ae62da0`](https://github.com/D1MANYCH/dnd-app/commit/9ae62da0) v4.31.0: feat(ui): ячейки заклинаний: на зафиксированном листе − и + тратят и возвращают ячейку, максимум считается по уровню; то же для ячеек пакта; кнопка «Обновить принудительно» в «О версии»

**Файлы (9):**

- `index.html` +47 −47
- `docs/RELEASES.md` +32 −5
- `app-spells.js` +22 −2
- `app-core.js` +22 −1
- `data.js` +11 −3
- `tests/headless.js` +14 −0
- `style.css` +12 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.30.0"></a>
## v4.30.0 — 2 октября 2026

✨ мобильные «Бой», «Настройки» и «Справка»: тап по оружию — шторка «Бросок атаки / Бросок урона / Изменить / Удалить» вместо значков 22×21; «Ресурсы класса» на телефоне — только во вкладке «Бой», на листе не дублируются; «Выбор участников» открывается строкой «⚔ Начать бой →»; настройки разбиты на группы «Вид», «Игра», «Книги и данные» (группы и на десктопе), кнопки, чипы акцента и сброс шкал — 44 px; вкладки справки — одна строка с прокруткой; новая настройка «Вести опыт» (по умолчанию вкл.; выкл — поле «Опыт» и строка опыта в «Развитии» скрыты)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3909dae4...f7565963) · 11 файлов, +206 −89

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`f7565963`](https://github.com/D1MANYCH/dnd-app/commit/f7565963) v4.30.0: feat(ui): мобильные «Бой», «Настройки» и «Справка»: тап по оружию — шторка «Бросок атаки / Бросок урона / Изменить / Удалить» вместо значков 22×21; «Ресурсы класса» на телефоне — только во вкладке «Бой», на листе не дублируются; «Выбор участников» открывается строкой «⚔ Начать бой →»; настройки разбиты на группы «Вид», «Игра», «Книги и данные» (группы и на десктопе), кнопки, чипы акцента и сброс шкал — 44 px; вкладки справки — одна строка с прокруткой; новая настройка «Вести опыт» (по умолчанию вкл.; выкл — поле «Опыт» и строка опыта в «Развитии» скрыты)

**Файлы (11):**

- `index.html` +91 −78
- `docs/RELEASES.md` +34 −5
- `style.css` +25 −0
- `app-settings.js` +21 −0
- `app-inventory.js` +15 −1
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-help.js` +1 −1
- `sw.js` +1 −1
- `app-party.js` +1 −0
- `app-progress.js` +1 −0

</details>

<a id="v4.29.0"></a>
## v4.29.0 — 2 октября 2026

✨ мобильные «Магия» и «Сумка»: кнопки − и + у ячеек заклинаний — 44×44 вместо 9×15; видны только уровни с ячейками, остальные — по строке «Уровни без ячеек ▾»; модификатор, СЛ и бонус атаки — одна строка «Мод · СЛ · Атака» (59 px вместо ~198), пояснение — шторкой по тапу; кошель — строка-сводка «12 ЗМ · 3 СМ →» вместо пяти строк монет (427 px), в шторке ± 44×44, поле ввода и «⇄ Разменять». Десктоп без изменений

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4d8b85f5...3909dae4) · 8 файлов, +183 −59

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3909dae4`](https://github.com/D1MANYCH/dnd-app/commit/3909dae4) v4.29.0: feat(ui): мобильные «Магия» и «Сумка»: кнопки − и + у ячеек заклинаний — 44×44 вместо 9×15; видны только уровни с ячейками, остальные — по строке «Уровни без ячеек ▾»; модификатор, СЛ и бонус атаки — одна строка «Мод · СЛ · Атака» (59 px вместо ~198), пояснение — шторкой по тапу; кошель — строка-сводка «12 ЗМ · 3 СМ →» вместо пяти строк монет (427 px), в шторке ± 44×44, поле ввода и «⇄ Разменять». Десктоп без изменений

**Файлы (8):**

- `index.html` +52 −50
- `docs/RELEASES.md` +31 −5
- `style.css` +34 −0
- `app-combat.js` +32 −0
- `app-spells.js` +17 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.28.0"></a>
## v4.28.0 — 2 октября 2026

✨ мобильный лист после фиксации основы: карточка персонажа — сводка в две строки (класс · подкласс · уровень; раса · предыстория · мировоззрение) и «Подробнее ▾», характеристики поднялись с 1540 до ~350 px; тексты расы и предыстории — две строки и «ещё ▾»; «Владения» свёрнуты, в заголовке «Доспехи N · Оружие N · Инстр. N · Языки N»; расчёт КД убран с листа — шторка по тапу на 🛡 в шапке; кнопки ± характеристик, заголовки характеристик и пресеты урона — высота 44 px. Десктоп без изменений

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/efffb746...4d8b85f5) · 7 файлов, +221 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4d8b85f5`](https://github.com/D1MANYCH/dnd-app/commit/4d8b85f5) v4.28.0: feat(ui): мобильный лист после фиксации основы: карточка персонажа — сводка в две строки (класс · подкласс · уровень; раса · предыстория · мировоззрение) и «Подробнее ▾», характеристики поднялись с 1540 до ~350 px; тексты расы и предыстории — две строки и «ещё ▾»; «Владения» свёрнуты, в заголовке «Доспехи N · Оружие N · Инстр. N · Языки N»; расчёт КД убран с листа — шторка по тапу на 🛡 в шапке; кнопки ± характеристик, заголовки характеристик и пресеты урона — высота 44 px. Десктоп без изменений

**Файлы (7):**

- `index.html` +51 −50
- `app-combat.js` +91 −0
- `docs/RELEASES.md` +30 −5
- `style.css` +32 −1
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.27.0"></a>
## v4.27.0 — 2 октября 2026

✨ мобильная основа листа: «Дополнения» — строка «Книги · PHB + N →» со шторкой-чеклистом, после фиксации основы — список книг текстом; баннер создания короче (145 px вместо ~260): без подсказки, «Характеристики →» и «Несколько классов →» в одну строку, повтор кнопки характеристик под полями убран; плашка замка — одна строка, по тапу шторка «Персонаж готов» / «Изменить основу» / «Изменить лист»; значок билда — «Билд: … ▾» со шторкой Гайд / План 1–20 / Отвязать; вместо «План класса», «+ Второй класс» и «Развитие →» — одна строка «Развитие · класс уровень →» после фиксации основы. Десктоп без изменений

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6b13f2a7...efffb746) · 10 файлов, +212 −62

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`efffb746`](https://github.com/D1MANYCH/dnd-app/commit/efffb746) v4.27.0: feat(ui): мобильная основа листа: «Дополнения» — строка «Книги · PHB + N →» со шторкой-чеклистом, после фиксации основы — список книг текстом; баннер создания короче (145 px вместо ~260): без подсказки, «Характеристики →» и «Несколько классов →» в одну строку, повтор кнопки характеристик под полями убран; плашка замка — одна строка, по тапу шторка «Персонаж готов» / «Изменить основу» / «Изменить лист»; значок билда — «Билд: … ▾» со шторкой Гайд / План 1–20 / Отвязать; вместо «План класса», «+ Второй класс» и «Развитие →» — одна строка «Развитие · класс уровень →» после фиксации основы. Десктоп без изменений

**Файлы (10):**

- `index.html` +64 −52
- `style.css` +43 −0
- `app-combat.js` +42 −0
- `docs/RELEASES.md` +33 −5
- `data.js` +10 −2
- `app-builds.js` +7 −0
- `CHANGELOG.md` +6 −1
- `app-progress.js` +5 −0
- `app-help.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.26.0"></a>
## v4.26.0 — 2 октября 2026

✨ мобильная шапка в одну строку (53 px вместо 101–135): ← · имя · хиты · КД · вдохновение · счётчик · меню; аватар, подзаголовок и значок уровня убраны; концентрация и ритуал входят в общий счётчик, в его окне — группы «Концентрация» (Подробнее) и «Ритуал» (таймер, Отменить); кнопки ← и ≡ 44×44; строка «? Справка» на вкладках убрана, «Справка» в меню открывает раздел текущей вкладки; пункты меню названы как нижние вкладки — Лист, Магия, Сумка; настройка «Шапка уезжает при прокрутке» (по умолчанию выкл.)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ae8aed4c...6b13f2a7) · 12 файлов, +256 −84

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6b13f2a7`](https://github.com/D1MANYCH/dnd-app/commit/6b13f2a7) v4.26.0: feat(ui): мобильная шапка в одну строку (53 px вместо 101–135): ← · имя · хиты · КД · вдохновение · счётчик · меню; аватар, подзаголовок и значок уровня убраны; концентрация и ритуал входят в общий счётчик, в его окне — группы «Концентрация» (Подробнее) и «Ритуал» (таймер, Отменить); кнопки ← и ≡ 44×44; строка «? Справка» на вкладках убрана, «Справка» в меню открывает раздел текущей вкладки; пункты меню названы как нижние вкладки — Лист, Магия, Сумка; настройка «Шапка уезжает при прокрутке» (по умолчанию выкл.)

**Файлы (12):**

- `index.html` +63 −55
- `style.css` +56 −4
- `app-combat.js` +41 −13
- `docs/RELEASES.md` +35 −5
- `app-settings.js` +29 −0
- `data.js` +10 −2
- `app-help.js` +9 −1
- `CHANGELOG.md` +6 −1
- `app-spells.js` +4 −0
- `app-desktop.js` +1 −2
- `sw.js` +1 −1
- `app-cast-effects.js` +1 −0

</details>

<a id="v4.25.7"></a>
## v4.25.7 — 2 октября 2026

✨ races: четырнадцать рас 2014 из малых книг — «Дикий мир за Ведьминым Светом»: Фея (полёт, Магия фей), Харенгон; «Стриксхейвен»: Совлин (полёт, тёмное зрение 120 фт); «Сага о Копье»: Кендер (1 навык из Проницательность, Анализ, Ловкость рук, Скрытность, Выживание); Spelljammer: Астральный эльф, Автогном (КД 13 + ЛОВ без доспеха, 2 инструмента на выбор), Гифф, Хадози, Плазмоид, Три-крин (КД 13 + ЛОВ без доспеха) — у всех десяти +2 и +1 или +1 к трём на выбор; Тортл (+2 СИЛ +1 МУД, КД 17 в доспехе и без, щит прибавляется), Грунг (+2 ЛОВ +1 ТЕЛ, 25 фт), Локатах (+2 СИЛ +1 ЛОВ, КД 12 + ЛОВ без доспеха или вместо надетого, если тот даёт меньше), Вердан (+2 ХАР +1 ТЕЛ, языки Общий, Гоблинский и ещё один); в списке рас — группы «Ведьмин Свет», «Стриксхейвен», «Сага о Копье», «Spelljammer», «Малые книги», без своих книг расы скрыты; новый язык Грунгский. Всего рас 2014 — 97

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d3607a70...ae8aed4c) · 8 файлов, +292 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ae8aed4c`](https://github.com/D1MANYCH/dnd-app/commit/ae8aed4c) v4.25.7: feat(races): четырнадцать рас 2014 из малых книг — Фея, Харенгон («Дикий мир за Ведьминым Светом»), Совлин («Стриксхейвен»), Кендер («Сага о Копье»), Астральный эльф, Автогном, Гифф, Хадози, Плазмоид, Три-крин (Spelljammer), Тортл, Грунг, Локатах, Вердан; в списке рас — группы «Ведьмин Свет», «Стриксхейвен», «Сага о Копье», «Spelljammer», «Малые книги», без своих книг расы скрыты; новый язык Грунгский. Всего рас 2014 — 97

**Файлы (8):**

- `data.js` +124 −6
- `index.html` +71 −47
- `docs/RELEASES.md` +31 −5
- `tests/headless.js` +32 −3
- `rules.js` +19 −0
- `app-combat.js` +8 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.25.6"></a>
## v4.25.6 — 2 октября 2026

✨ races: четырнадцать рас 2014 из сеттингов — «Путеводитель гильдмастера по Равнике»: Кентавр (+2 СИЛ +1 МУД, 40 фт, 1 навык из Уход за животными, Медицина, Природа, Выживание), Локсодон (+2 ТЕЛ +1 МУД, природный доспех — КД 12 + мод. ТЕЛ без доспеха или вместо надетого, если тот даёт меньше, щит прибавляется), Минотавр (+2 СИЛ +1 ТЕЛ, Запугивание или Убеждение), Гибрид Симиков (+2 ТЕЛ и +1 к одной другой на выбор, язык Эльфийский или Ведалкенский), Ведалкен (+2 ИНТ +1 МУД, 1 навык из списка и 1 инструмент на выбор); «Мифические одиссеи Тероса»: Леонинец (+2 ТЕЛ +1 СИЛ, 35 фт, 1 навык из Атлетика, Запугивание, Внимательность, Выживание), Сатир (+2 ХАР +1 ЛОВ, 35 фт, музыкальный инструмент на выбор); «Путеводитель исследователя по Уайлдмаунту»: Бледный эльф (+2 ЛОВ +1 МУД), Полурослик Лотосовой лощины (+2 ЛОВ +1 МУД), Драконорождённый драконокровный (+2 ИНТ +1 ХАР) и равенит (+2 СИЛ +1 ТЕЛ); «Сокровищница драконов Физбана»: хроматический, металлический и самоцветный драконорождённые (+2 и +1 или +1 к трём на выбор, оружие дыхания 1к10 вместо одной атаки, число раз — бонус мастерства); в списке рас — группы «Равника», «Терос», «Уайлдмаунт», «Сокровищница Физбана», без своих книг расы скрыты; новые языки Локсодонский, Минотаврский, Ведалкенский, Леонинский. Всего рас 2014 — 83

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6fae601d...d3607a70) · 8 файлов, +280 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`d3607a70`](https://github.com/D1MANYCH/dnd-app/commit/d3607a70) v4.25.6: feat(races): четырнадцать рас 2014 из сеттингов — Равника (Кентавр, Локсодон, Минотавр, Гибрид Симиков, Ведалкен), Терос (Леонинец, Сатир), Уайлдмаунт (Бледный эльф, Полурослик Лотосовой лощины, драконорождённые драконокровный и равенит), Сокровищница Физбана (хроматический, металлический и самоцветный драконорождённые); в списке рас — группы «Равника», «Терос», «Уайлдмаунт», «Сокровищница Физбана», без своих книг расы скрыты; новые языки Локсодонский, Минотаврский, Ведалкенский, Леонинский. Всего рас 2014 — 83

**Файлы (8):**

- `data.js` +129 −8
- `index.html` +69 −47
- `docs/RELEASES.md` +31 −5
- `tests/headless.js` +23 −3
- `app-combat.js` +11 −3
- `rules.js` +10 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.25.5"></a>
## v4.25.5 — 2 октября 2026

✨ races: семь рас 2014 из «Эберрон: Восход после Последней войны» — Чейнджлинг (+2 ХАР и +1 к одной другой на выбор, 2 навыка из списка Запугивание, Обман, Проницательность, Убеждение, 2 языка на выбор), Калаштар (+2 МУД +1 ХАР, язык Квори), четыре Шифтера — зверошкур (+2 ТЕЛ +1 СИЛ), длиннозуб (+2 СИЛ +1 ЛОВ), быстроног (+2 ЛОВ +1 ХАР), дикий охотник (+2 МУД +1 ЛОВ), Кованый (+2 ТЕЛ и +1 к одной другой на выбор, +1 к КД от Встроенной защиты в доспехе и без, 1 навык и 1 инструмент на выбор); в списке рас — группа «Эберрон», без книги Eberron расы скрыты; новый язык Квори. Всего рас 2014 — 69

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/64031ea1...6fae601d) · 8 файлов, +200 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6fae601d`](https://github.com/D1MANYCH/dnd-app/commit/6fae601d) v4.25.5: feat(races): семь рас 2014 из «Эберрон: Восход после Последней войны» — Чейнджлинг (+2 ХАР и +1 к одной другой на выбор, 2 навыка из списка Запугивание, Обман, Проницательность, Убеждение, 2 языка на выбор), Калаштар (+2 МУД +1 ХАР, язык Квори), четыре Шифтера — зверошкур (+2 ТЕЛ +1 СИЛ), длиннозуб (+2 СИЛ +1 ЛОВ), быстроног (+2 ЛОВ +1 ХАР), дикий охотник (+2 МУД +1 ЛОВ), Кованый (+2 ТЕЛ и +1 к одной другой на выбор, +1 к КД от Встроенной защиты в доспехе и без, 1 навык и 1 инструмент на выбор); в списке рас — группа «Эберрон», без книги Eberron расы скрыты; новый язык Квори. Всего рас 2014 — 69

**Файлы (8):**

- `index.html` +56 −47
- `data.js` +66 −5
- `docs/RELEASES.md` +31 −5
- `tests/headless.js` +21 −3
- `app-combat.js` +12 −4
- `CHANGELOG.md` +6 −1
- `rules.js` +7 −0
- `sw.js` +1 −1

</details>

<a id="v4.25.4"></a>
## v4.25.4 — 2 октября 2026

✨ races: тринадцать вариантов рас 2014 — восемь тифлингов из «Тома врагов Морденкайнена» (Вельзевул, Диспатер, Фьёрна, Гласия, Левистус, Маммон, Мефистофель, Зариэль; +2 ХАР и +1 по наследию, заговор, заклинания на 3 и 5 уровне), из SCAG — Призрачный полурослик (+2 ЛОВ +1 МУД, бесшумная речь) и четыре полуэльфа: лесного, лунного или солнечного, дроу и водного происхождения (+1 к двум характеристикам кроме ХАР, вместо двух навыков — наследие по происхождению); в списке рас — группа «Побережье Мечей», тифлинги в группе «Том врагов Морденкайнена», без книг MTF и SCAG варианты скрыты. Всего рас 2014 — 62

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4fd5180e...64031ea1) · 7 файлов, +232 −63

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`64031ea1`](https://github.com/D1MANYCH/dnd-app/commit/64031ea1) v4.25.4: feat(races): тринадцать вариантов рас 2014 — восемь тифлингов из «Тома врагов Морденкайнена» (Вельзевул, Диспатер, Фьёрна, Гласия, Левистус, Маммон, Мефистофель, Зариэль), из SCAG — Призрачный полурослик и четыре полуэльфа (лесного, лунного или солнечного, дроу и водного происхождения); в списке рас — группа «Побережье Мечей», без книг MTF и SCAG варианты скрыты. Всего рас 2014 — 62

**Файлы (7):**

- `data.js` +107 −6
- `index.html` +62 −47
- `docs/RELEASES.md` +30 −5
- `tests/headless.js` +21 −2
- `CHANGELOG.md` +6 −1
- `app-combat.js` +5 −1
- `sw.js` +1 −1

</details>

<a id="v4.25.3"></a>
## v4.25.3 — 2 октября 2026

✨ races: двенадцать рас 2014 из «Стихийное зло: Компаньон игрока» и «Тома врагов Морденкайнена» — Ааракокра, Генази воздуха, Генази земли, Генази огня, Генази воды, Глубинный гном, Эладрин, Морской эльф, Шадар-кай, Дуэргар, Гитьянки, Гитцерай; в списке рас — группы «Стихийное зло» и «Том врагов Морденкайнена», без книг EEPC и MTF расы скрыты; новые языки Гитский и Ааракокра; Гитьянки владеет лёгкими и средними доспехами, коротким, длинным и двуручным мечом и выбирает 1 навык; Морской эльф владеет копьём, трезубцем, лёгким арбалетом и сетью; Дуэргар — дварфское оружие и инструменты, скорость 25 фт. Всего рас 2014 — 49

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/83a17ba8...4fd5180e) · 7 файлов, +234 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4fd5180e`](https://github.com/D1MANYCH/dnd-app/commit/4fd5180e) v4.25.3: feat(races): двенадцать рас 2014 из «Стихийное зло: Компаньон игрока» и «Тома врагов Морденкайнена» — Ааракокра, Генази воздуха, Генази земли, Генази огня, Генази воды, Глубинный гном, Эладрин, Морской эльф, Шадар-кай, Дуэргар, Гитьянки, Гитцерай; в списке рас — группы «Стихийное зло» и «Том врагов Морденкайнена», без книг EEPC и MTF расы скрыты; новые языки Гитский и Ааракокра; Гитьянки владеет лёгкими и средними доспехами, коротким, длинным и двуручным мечом и выбирает 1 навык; Морской эльф владеет копьём, трезубцем, лёгким арбалетом и сетью; Дуэргар — дварфское оружие и инструменты, скорость 25 фт. Всего рас 2014 — 49

**Файлы (7):**

- `data.js` +111 −10
- `index.html` +63 −47
- `docs/RELEASES.md` +30 −5
- `tests/headless.js` +22 −3
- `CHANGELOG.md` +6 −1
- `app-combat.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.25.2"></a>
## v4.25.2 — 2 октября 2026

✨ races: одиннадцать рас 2014 из «Путеводителя Воло по монстрам» — Фирболг, Кенку, Людоящер, Табакси, Тритон, Багбир, Гоблин, Хобгоблин, Кобольд, Орк, Юань-ти чистокровный; в списке рас — группа «Путеводитель Воло», без книги Volo расы скрыты; штрафы −2 СИЛ у Кобольда и −2 ИНТ у Орка; Кенку и Людоящер выбирают 2 навыка из своего списка; природный доспех Людоящера — КД 13 + мод. ЛОВ без доспеха или вместо надетого, если тот даёт меньше, щит прибавляется; Хобгоблин владеет лёгкими доспехами. Всего рас 2014 — 37

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a28ee327...83a17ba8) · 8 файлов, +230 −61

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`83a17ba8`](https://github.com/D1MANYCH/dnd-app/commit/83a17ba8) v4.25.2: feat(races): одиннадцать рас 2014 из «Путеводителя Воло по монстрам» — Фирболг, Кенку, Людоящер, Табакси, Тритон, Багбир, Гоблин, Хобгоблин, Кобольд, Орк, Юань-ти чистокровный; в списке рас — группа «Путеводитель Воло», без книги Volo расы скрыты; штрафы −2 СИЛ у Кобольда и −2 ИНТ у Орка; Кенку и Людоящер выбирают 2 навыка из своего списка; природный доспех Людоящера — КД 13 + мод. ЛОВ без доспеха или вместо надетого, если тот даёт меньше, щит прибавляется; Хобгоблин владеет лёгкими доспехами. Всего рас 2014 — 37

**Файлы (8):**

- `index.html` +60 −47
- `data.js` +92 −4
- `docs/RELEASES.md` +31 −5
- `tests/headless.js` +24 −2
- `app-combat.js` +8 −1
- `rules.js` +8 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.25.1"></a>
## v4.25.1 — 2 октября 2026

✨ Семь подклассов из дополнений: Путь великана (варвар, «Бигби представляет: Слава великанов»), Путь восходящего дракона (монах) и Наездник на дрейке (следопыт) — «Сокровищница драконов Физбана», Рыцарь Эха (воин), Магия хронургии и Магия гравитургии (волшебник) — «Путеводитель исследователя по Уайлдмаунту», Лунное чародейство (чародей, «Сага о Копье: Тень Королевы драконов») — умения по уровням; счётчики: Раскрыть потенциал и Поглотить потенциал по модификатору Телосложения, Кратковременный стазис и Агрессивное притяжение по модификатору Интеллекта, Дыхание дракона, Расправленные крылья, Лунные дары и Рефлективное сопротивление по бонусу мастерства, Хроно-сдвиг 2 раза, Эхо-мученик и Сжатие магии до короткого отдыха; лунные заклинания по трём фазам луны у Лунного чародейства; выбор заговора (Искусство друидов или Чудотворство) у Пути великана; языки Великаний и Драконий. Выключенная книга скрывает свои подклассы. Всего подклассов в приложении 116.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/66db3e18...a28ee327) · 8 файлов, +308 −63

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`a28ee327`](https://github.com/D1MANYCH/dnd-app/commit/a28ee327) v4.25.1: feat(subclasses): Семь подклассов из дополнений: Путь великана (варвар, «Бигби представляет: Слава великанов»), Путь восходящего дракона (монах) и Наездник на дрейке (следопыт) — «Сокровищница драконов Физбана», Рыцарь Эха (воин), Магия хронургии и Магия гравитургии (волшебник) — «Путеводитель исследователя по Уайлдмаунту», Лунное чародейство (чародей, «Сага о Копье: Тень Королевы драконов») — умения по уровням; счётчики: Раскрыть потенциал и Поглотить потенциал по модификатору Телосложения, Кратковременный стазис и Агрессивное притяжение по модификатору Интеллекта, Дыхание дракона, Расправленные крылья, Лунные дары и Рефлективное сопротивление по бонусу мастерства, Хроно-сдвиг 2 раза, Эхо-мученик и Сжатие магии до короткого отдыха; лунные заклинания по трём фазам луны у Лунного чародейства; выбор заговора (Искусство друидов или Чудотворство) у Пути великана; языки Великаний и Драконий. Выключенная книга скрывает свои подклассы. Всего подклассов в приложении 116.

**Файлы (8):**

- `subclass-choices-data.js` +141 −0
- `index.html` +47 −47
- `data.js` +79 −8
- `docs/RELEASES.md` +31 −5
- `CHANGELOG.md` +6 −1
- `app-ui.js` +2 −0
- `sw.js` +1 −1
- `tests/headless.js` +1 −1

</details>

<a id="v4.25.0"></a>
## v4.25.0 — 2 октября 2026

✨ экран «Книги и дополнения» в настройках — книги сгруппированы (основные, правила и расы, сеттинги, приключения, авторское), у каждой Вкл/Выкл, пресеты «Только PHB» и «Все официальные»; выключенная книга скрывает свои расы, подклассы и предыстории у всех персонажей, ряд «Дополнения» в листе показывает только включённые; зарегистрированы коды книг для следующих дополнений (MTF, EEPC, Fizban, Bigby, Eberron, Равника, Терос, Уайлдмаунт, Стриксхейвен, Spelljammer и др.), у сохранённых персонажей они включены; в раскладке классов и окне мультикласса подклассы фильтруются по книгам и подписаны источником

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ff17a43c...66db3e18) · 13 файлов, +299 −77

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`66db3e18`](https://github.com/D1MANYCH/dnd-app/commit/66db3e18) v4.25.0: feat(books): экран «Книги и дополнения» в настройках — книги сгруппированы (основные, правила и расы, сеттинги, приключения, авторское), у каждой Вкл/Выкл, пресеты «Только PHB» и «Все официальные»; выключенная книга скрывает свои расы, подклассы и предыстории у всех персонажей, ряд «Дополнения» в листе показывает только включённые; зарегистрированы коды книг для следующих дополнений (MTF, EEPC, Fizban, Bigby, Eberron, Равника, Терос, Уайлдмаунт, Стриксхейвен, Spelljammer и др.), у сохранённых персонажей они включены; в раскладке классов и окне мультикласса подклассы фильтруются по книгам и подписаны источником

**Файлы (13):**

- `index.html` +62 −47
- `data.js` +67 −14
- `app-settings.js` +71 −0
- `docs/RELEASES.md` +36 −5
- `tests/headless.js` +18 −2
- `style.css` +12 −0
- `app-migrate.js` +11 −0
- `CHANGELOG.md` +6 −1
- `app-combat.js` +4 −2
- `app-core.js` +3 −3
- `app-hp.js` +4 −1
- `app-progress.js` +4 −1
- `sw.js` +1 −1

</details>

<a id="v4.24.0"></a>
## v4.24.0 — 2 октября 2026

✨ races: расы 2014 из дополнений — «Своё происхождение» (Котёл Таши: +2 к одной характеристике на выбор, черта, тёмное зрение 60 фт или навык, язык на выбор) и линии Ван Рихтена «Дампир» (35 фт), «Ведьмовская кровь», «Возрождённый» (+2 и +1 или +1 к трём разным характеристикам на выбор, 2 навыка, язык на выбор); прибавки выбираются в панели расы после фиксации основы и снимаются при смене расы; в списке рас появился «Тифлинг (Кровь Дьявола)»; без книг Tasha's и VRGR новые расы скрыты. Всего рас 2014 — 26

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/921f276e...ff17a43c) · 8 файлов, +286 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ff17a43c`](https://github.com/D1MANYCH/dnd-app/commit/ff17a43c) v4.24.0: feat(races): расы 2014 из дополнений — «Своё происхождение» (Котёл Таши) и линии Ван Рихтена «Дампир», «Ведьмовская кровь», «Возрождённый»; прибавки выбираются в панели расы после фиксации основы и снимаются при смене расы; в списке рас появился «Тифлинг (Кровь Дьявола)»; без книг Tasha's и VRGR новые расы скрыты. Всего рас 2014 — 26

**Файлы (8):**

- `app-combat.js` +118 −4
- `index.html` +54 −47
- `data.js` +44 −4
- `docs/RELEASES.md` +31 −5
- `tests/headless.js` +31 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `app-asi.js` +1 −0

</details>

<a id="v4.23.2"></a>
## v4.23.2 — 2 октября 2026

✨ Три подкласса из дополнений: Коллегия духов (бард, «Путеводитель Ван Рихтена по Равенлофту»), Нежить (колдун, «Путеводитель Ван Рихтена по Равенлофту»), Домен магии (жрец, «Путеводитель по Побережью Мечей») — умения по уровням; расширенный список заклинаний у Нежити и заклинания домена у Домена магии; счётчик «Ужасающий облик» по бонусу мастерства, восстанавливается после длинного отдыха; у Домена магии выбор 2 заговоров волшебника на 1 уровне и по одному заклинанию волшебника 6, 7, 8 и 9 уровня на 17 («Мастерство магии») — выбранные заклинания всегда подготовлены и не входят в лимит подготовки. Всего подклассов в приложении 109.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b608cac9...921f276e) · 7 файлов, +217 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`921f276e`](https://github.com/D1MANYCH/dnd-app/commit/921f276e) v4.23.2: feat(subclasses): три подкласса из дополнений — Коллегия духов (бард), Нежить (колдун), Домен магии (жрец); умения по уровням, расширенные списки и заклинания домена, счётчик «Ужасающий облик», выбор заклинаний волшебника у Домена магии (всегда подготовлены, вне лимита). Всего подклассов 109

**Файлы (7):**

- `index.html` +47 −47
- `subclass-choices-data.js` +90 −0
- `data.js` +38 −6
- `docs/RELEASES.md` +30 −5
- `CHANGELOG.md` +6 −1
- `app-spells.js` +5 −0
- `sw.js` +1 −1

</details>

<a id="v4.23.1"></a>
## v4.23.1 — 1 октября 2026

✨ Поддержка на Boosty: в главном меню после «О версии» — пункт «Поддержать проект» (открывает страницу Boosty в браузере), во вкладке «Изменения» экрана «О приложении» — ссылка «Поддержать на Boosty ↗» рядом с «Полный лог изменений»; обе показываются, только если задана ссылка Boosty

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/33cff5d7...b608cac9) · 7 файлов, +119 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b608cac9`](https://github.com/D1MANYCH/dnd-app/commit/b608cac9) v4.23.1: feat(support): пункт «Поддержать проект» в главном меню и ссылка «Поддержать на Boosty ↗» во вкладке «Изменения» экрана «О приложении»; показываются, только если задана ссылка Boosty

**Файлы (7):**

- `index.html` +57 −48
- `docs/RELEASES.md` +30 −5
- `app-settings.js` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `style.css` +1 −0

</details>

<a id="v4.23.0"></a>
## v4.23.0 — 1 октября 2026

✨ Поддержка на Boosty: в экране «О приложении» появилась строка «Поддержать на Boosty» (ссылка boosty.to/d1manych/donate), в окне «Что нового» после установки обновления — такая же строка под блоком Telegram-канала; в окне «Доступно обновление» её нет. Приложение остаётся бесплатным, платных функций нет

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/81a82e71...33cff5d7) · 6 файлов, +107 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`33cff5d7`](https://github.com/D1MANYCH/dnd-app/commit/33cff5d7) v4.23.0: feat(support): строка «Поддержать на Boosty» в экране «О приложении» и в окне «Что нового» после обновления (в «Доступно обновление» её нет)

**Файлы (6):**

- `index.html` +47 −47
- `docs/RELEASES.md` +29 −5
- `data.js` +11 −3
- `app-ui.js` +13 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.22.1"></a>
## v4.22.1 — 1 октября 2026

🔧 Экран «О приложении»: убрана так и не включённая кнопка разового доната (константа APP_DONATE_URL), кнопка Boosty переименована в «Поддержать на Boosty» и по-прежнему скрыта, пока не задана ссылка APP_BOOSTY_URL

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1bb58eb4...81a82e71) · 6 файлов, +95 −61

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`81a82e71`](https://github.com/D1MANYCH/dnd-app/commit/81a82e71) v4.22.1: chore(about): экран «О приложении» — убрана невключённая кнопка разового доната (APP_DONATE_URL), кнопка Boosty переименована в «Поддержать на Boosty» и скрыта, пока не задана APP_BOOSTY_URL

**Файлы (6):**

- `index.html` +48 −49
- `docs/RELEASES.md` +29 −5
- `data.js` +11 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `app-settings.js` +0 −1

</details>

<a id="v4.22.0"></a>
## v4.22.0 — 1 октября 2026

✨ выбор монстра и форма своего монстра — экраны вместо окон: «Из SRD» на вкладке «Отряд» и «＋ Монстр» в трекере боя открывают экран «Бестиарий SRD 5e», список монстров прокручивается вместе со страницей; «Добавить монстра» и карандаш открывают экран формы с «Отмена · Сохранить» внизу; вместо ✕ и «Закрыть» — «← Назад», Escape и кнопка «Назад» браузера возвращают на лист

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5d873896...1bb58eb4) · 9 файлов, +308 −260

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1bb58eb4`](https://github.com/D1MANYCH/dnd-app/commit/1bb58eb4) v4.22.0: feat(style): выбор монстра и форма своего монстра — экраны вместо окон

**Файлы (9):**

- `docs/map.md` +183 −181
- `index.html` +55 −60
- `docs/RELEASES.md` +32 −5
- `app-party.js` +13 −4
- `data.js` +10 −2
- `app-core.js` +6 −3
- `CHANGELOG.md` +6 −1
- `style.css` +2 −3
- `sw.js` +1 −1

</details>

<a id="v4.21.4"></a>
## v4.21.4 — 1 октября 2026

🐛 панели расовых выборов и предыстории — варианты (характеристики, навыки, инструменты, режим +2/+1) словами через «·» вместо пилюль, стали кнопками и доступны с клавиатуры, фокус после выбора остаётся на месте; «+ Выбрать черту», «К языкам →», «Вариант А/Б» — текстовые действия; окна монстра: описание в «!» без рамки, «+» состояния в трекере без пунктира, «Стат-блок (опц.)» с ромбом вместо треугольника; убраны эмодзи во вкладках «Записей», в бейдже билда, в кнопках «+ Тип» и «+ Оружие», у НПС и монстров на экране сбора боя — ромб цвета стороны

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2d004347...5d873896) · 12 файлов, +191 −137

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`5d873896`](https://github.com/D1MANYCH/dnd-app/commit/5d873896) v4.21.4: fix(style): панели расовых выборов и предыстории — варианты (характеристики, навыки, инструменты, режим +2/+1) словами через «·» вместо пилюль, стали кнопками и доступны с клавиатуры, фокус после выбора остаётся на месте; «+ Выбрать черту», «К языкам →», «Вариант А/Б» — текстовые действия; окна монстра: описание в «!» без рамки, «+» состояния в трекере без пунктира, «Стат-блок (опц.)» с ромбом вместо треугольника; убраны эмодзи во вкладках «Записей», в бейдже билда, в кнопках «+ Тип» и «+ Оружие», у НПС и монстров на экране сбора боя — ромб цвета стороны

**Файлы (12):**

- `index.html` +47 −47
- `style.css` +44 −41
- `app-combat.js` +40 −30
- `docs/RELEASES.md` +35 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-builds.js` +2 −4
- `app-proficiencies.js` +3 −3
- `app-notes.js` +1 −1
- `app-party.js` +1 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v4.21.3"></a>
## v4.21.3 — 1 октября 2026

🐛 легаси-элементы переведены на плоский язык: селекты окна «Характеристики» и раскладки «Классы и уровни» — нижняя линия вместо рамки и заливки; кнопки ± характеристик и уровней — без рамки и фона; «Безделушка (к100)», «Характеристики», «Справка» на вкладках и «Шпаргалка мастера» — текстовые действия вместо пилюль; «Дополнения» персонажа — книги словами через «·», включённые подчёркнуты; в поиске заклинаний при «Разделять редакции» убрана лишняя «·» перед единственной кнопкой редакции

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/05ee26e5...2d004347) · 7 файлов, +165 −110

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2d004347`](https://github.com/D1MANYCH/dnd-app/commit/2d004347) v4.21.3: fix(style): легаси-элементы переведены на плоский язык: селекты окна «Характеристики» и раскладки «Классы и уровни» — нижняя линия вместо рамки и заливки; кнопки ± характеристик и уровней — без рамки и фона; «Безделушка (к100)», «Характеристики», «Справка» на вкладках и «Шпаргалка мастера» — текстовые действия вместо пилюль; «Дополнения» персонажа — книги словами через «·», включённые подчёркнуты; в поиске заклинаний при «Разделять редакции» убрана лишняя «·» перед единственной кнопкой редакции

**Файлы (7):**

- `style.css` +68 −51
- `index.html` +48 −48
- `docs/RELEASES.md` +30 −5
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `app-combat.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.21.2"></a>
## v4.21.2 — 30 сентября 2026

🐛 черты с заклинаниями: снятие расовой черты (✕ в панели расы, Человек (вариант)) снимает и её заклинания — раньше они оставались в гримуаре; после взятия черты с выбором заклинаний вместо тоста «Черта получена», который на телефоне перекрывал окно, — окно «Черта «…» получена» с применёнными бонусами и вопросом «Выбрать сейчас?»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3f3aea08...05ee26e5) · 8 файлов, +123 −59

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`05ee26e5`](https://github.com/D1MANYCH/dnd-app/commit/05ee26e5) v4.21.2: fix(feats): черты с заклинаниями: снятие расовой черты (✕ в панели расы, Человек (вариант)) снимает и её заклинания — раньше они оставались в гримуаре; после взятия черты с выбором заклинаний вместо тоста «Черта получена», который на телефоне перекрывал окно, — окно «Черта «…» получена» с применёнными бонусами и вопросом «Выбрать сейчас?»

**Файлы (8):**

- `index.html` +47 −47
- `docs/RELEASES.md` +31 −5
- `tests/headless.js` +14 −0
- `data.js` +10 −2
- `app-combat.js` +9 −0
- `app-asi.js` +5 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.21.1"></a>
## v4.21.1 — 30 сентября 2026

🐛 видимый фокус с клавиатуры — поля ввода, селекты, строки главного меню, заголовки разделов заметок и кнопки окна кубиков при переходе по Tab показывают контур 2px (контраст ≥3:1 в обеих темах) вместо едва заметного свечения; новый токен --focus-ring, его пары контраста проверяются в CI

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6539df3b...3f3aea08) · 7 файлов, +106 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3f3aea08`](https://github.com/D1MANYCH/dnd-app/commit/3f3aea08) v4.21.1: fix(style): видимый фокус с клавиатуры — поля ввода, селекты, строки главного меню, заголовки разделов заметок и кнопки окна кубиков при переходе по Tab показывают контур 2px (контраст ≥3:1 в обеих темах) вместо едва заметного свечения; новый токен --focus-ring, его пары контраста проверяются в CI

**Файлы (7):**

- `index.html` +47 −47
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `style.css` +10 −1
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tools/theme-contrast-pairs.json` +2 −0

</details>

<a id="v4.21.0"></a>
## v4.21.0 — 30 сентября 2026

✨ черты с заклинаниями 2024 — Посвящённый в магию, Затронутый феями, Затронутый тенью, Ритуальный заклинатель (число заклинаний = бонус мастерства), Телекинетик, Телепат: выбор заклинаний после взятия черты; Туманный шаг, Невидимость, Волшебная рука и Обнаружение мыслей добавляются в гримуар сами; повторный Посвящённый в магию не даёт уже выбранный список, вариант от предыстории задаёт список сразу; заклинания черт, которые можно наложить без ячейки, — вариант «Без ячейки» в выборе ячейки раз за длинный отдых, пометка «1/день без ячейки» в гримуаре (и у Посвящённого в магию 2014); при смене предыстории заклинания прежней черты происхождения снимаются

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/54f0bb93...6539df3b) · 13 файлов, +282 −63

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6539df3b`](https://github.com/D1MANYCH/dnd-app/commit/6539df3b) v4.21.0: feat(feats): черты с заклинаниями 2024 — Посвящённый в магию, Затронутый феями, Затронутый тенью, Ритуальный заклинатель, Телекинетик, Телепат: выбор заклинаний после взятия черты, автодобавление Туманного шага, Невидимости, Волшебной руки и Обнаружения мыслей; вариант «Без ячейки» раз за длинный отдых и пометка «1/день без ячейки» в гримуаре; при смене предыстории заклинания прежней черты происхождения снимаются

**Файлы (13):**

- `index.html` +47 −47
- `app-spells.js` +66 −5
- `tests/headless.js` +62 −0
- `docs/RELEASES.md` +36 −5
- `rules.js` +28 −0
- `data.js` +10 −2
- `app-combat.js` +7 −0
- `app-ui.js` +6 −1
- `CHANGELOG.md` +6 −1
- `app-asi.js` +5 −1
- `data-2024.js` +6 −0
- `app-hp.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v4.20.0"></a>
## v4.20.0 — 30 сентября 2026

✨ черты с заклинаниями 2014 — Посвящённый в магию, Ритуальный заклинатель, Меткие заклинания: после взятия черты предлагается выбрать заклинания; поиск открывается суженным под черту — выбор списка класса, заговоры и 1 уровень, ритуалы, белый список атакующих заговоров — со счётчиком «заговоры 2/2 · 1 ур. 1/1»; выбранное попадает в гримуар с меткой «Черта · …», не считается в лимит класса и снимается вместе с чертой; кнопка «Заклинания N/M» на карточке черты и строка на экране повышения уровня; заклинания вида 2024 больше не стирают заклинания черт

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0391e30b...54f0bb93) · 11 файлов, +378 −58

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`54f0bb93`](https://github.com/D1MANYCH/dnd-app/commit/54f0bb93) v4.20.0: feat(feats): черты с заклинаниями 2014 — Посвящённый в магию, Ритуальный заклинатель, Меткие заклинания: выбор заклинаний после взятия черты, суженный поиск со счётчиком, метка «Черта · …» в гримуаре, кнопка «Заклинания N/M» на карточке черты; заклинания вида 2024 больше не стирают заклинания черт

**Файлы (11):**

- `app-spells.js` +125 −0
- `index.html` +48 −47
- `tests/headless.js` +70 −0
- `rules.js` +47 −0
- `docs/RELEASES.md` +34 −5
- `app-asi.js` +20 −1
- `data.js` +13 −2
- `app-hp.js` +13 −0
- `CHANGELOG.md` +6 −1
- `app-combat.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.19.1"></a>
## v4.19.1 — 30 сентября 2026

🐛 Человек (вариант): выбор «+1 к двум характеристикам» в панели расы сразу пересчитывает максимум ХП и КД — раньше ТЕЛ росло, а ХП оставались прежними до перезагрузки; у персонажей, которым до 4.18.1 прибавка «+1 к двум» или «+2 к одной» была выдана через окно «Расовая черта», она снимается при загрузке по записи журнала, запись помечается «отменено» (schemaVersion 43)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6de83b19...0391e30b) · 8 файлов, +135 −58

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0391e30b`](https://github.com/D1MANYCH/dnd-app/commit/0391e30b) v4.19.1: fix(race): Человек (вариант): выбор «+1 к двум характеристикам» в панели расы сразу пересчитывает максимум ХП и КД — раньше ТЕЛ росло, а ХП оставались прежними до перезагрузки; у персонажей, которым до 4.18.1 прибавка «+1 к двум» или «+2 к одной» была выдана через окно «Расовая черта», она снимается при загрузке по записи журнала, запись помечается «отменено» (schemaVersion 43)

**Файлы (8):**

- `index.html` +47 −47
- `docs/RELEASES.md` +31 −5
- `app-migrate.js` +22 −0
- `tests/headless.js` +15 −1
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `app-combat.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v4.19.0"></a>
## v4.19.0 — 30 сентября 2026

✨ надетый доспех из инвентаря меняет КД: у брони в форме предмета поля «Доспех для КД» — основа и магический бонус; из каталога магических предметов заполняются сами (эльфийская кольчуга — кольчужная рубаха +1, латы дварфов — латы +2, доспех из драконьей чешуи — чешуйчатый +1, демонический доспех — латы +1, красивый проклёпанный доспех — клёпаный кожаный +1, щиты +1…+3); доспех «на теле» надевается на листе, прежний надетый уходит в рюкзак, снятый или удалённый — «Без доспехов»; в выборе брони на листе группа «Из инвентаря», выбор из неё надевает предмет; щит из инвентаря включается чекбоксом «Щит» и даёт +2 и свой бонус; у доспеха, добавленного из каталога раньше, основа и бонус подставляются при открытии на редактирование

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6208aecd...6de83b19) · 11 файлов, +328 −83

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6de83b19`](https://github.com/D1MANYCH/dnd-app/commit/6de83b19) v4.19.0: feat(armor): надетый доспех из инвентаря меняет КД: у брони в форме предмета поля «Доспех для КД» — основа и магический бонус; из каталога магических предметов заполняются сами; доспех «на теле» надевается на листе, прежний надетый уходит в рюкзак, снятый или удалённый — «Без доспехов»; в выборе брони на листе группа «Из инвентаря»; щит из инвентаря включается чекбоксом «Щит» и даёт +2 и свой бонус

**Файлы (11):**

- `index.html` +57 −50
- `app-combat.js` +84 −3
- `app-inventory.js` +70 −0
- `rules.js` +35 −6
- `docs/RELEASES.md` +34 −5
- `magic-items.js` +14 −14
- `tests/rules-cases.js` +16 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-core.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.18.1"></a>
## v4.18.1 — 30 сентября 2026

🐛 Окно «Расовая черта» у Человека (вариант) предлагает только черту: режимы «+2 к одной» и «+1 к двум» в нём скрыты. Раньше +1 к двум характеристикам можно было выбрать и в окне, и чипами в панели расы — бонус прибавлялся дважды, а выбранный в окне не откатывался при смене расы. Обычное окно увеличения характеристик на уровнях без изменений

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c700b295...6208aecd) · 7 файлов, +109 −56

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6208aecd`](https://github.com/D1MANYCH/dnd-app/commit/6208aecd) v4.18.1: fix(race): окно «Расовая черта» у Человека (вариант) предлагает только черту, +1 к двум характеристикам больше не прибавляется дважды

**Файлы (7):**

- `index.html` +47 −47
- `docs/RELEASES.md` +30 −5
- `app-asi.js` +13 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-combat.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v4.18.0"></a>
## v4.18.0 — 30 сентября 2026

✨ Предыстории 2014: разновидности из Книги игрока — Шпион, Гладиатор, Гильдейский купец, Рыцарь (умение «Слуги»), Пират (умение «Дурная репутация»); 12 предысторий Путеводителя по Побережью Мечей и разновидность «Сыщик» — показываются при включённой книге SCAG; навыки на выбор у Учёного-затворника, Представителя фракции, Наследника, Рыцаря ордена и Городского охотника за головами — в панели предыстории, инструменты «игровой набор или музыкальный инструмент» и подобные — в блоке инструментов; «Своя предыстория» по правилам Книги игрока: умение любой предыстории, 2 навыка, инструменты и языки в сумме не больше двух; новая книга VRGR (Путеводитель Ван Рихтена по Равенлофту) в «Дополнениях» с предысторией «Преследуемый» (умение «Сердце тьмы»), у сохранённых персонажей включена (schemaVersion 42)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/34b90ca6...c700b295) · 11 файлов, +389 −74

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c700b295`](https://github.com/D1MANYCH/dnd-app/commit/c700b295) v4.18.0: feat(backgrounds): предыстории 2014 — разновидности из Книги игрока, 12 предысторий SCAG и «Сыщик», навыки на выбор, «Своя предыстория» по Книге игрока, книга VRGR с предысторией «Преследуемый» (schemaVersion 42)

**Файлы (11):**

- `app-combat.js` +151 −4
- `index.html` +73 −47
- `data.js` +57 −6
- `docs/RELEASES.md` +34 −5
- `tests/headless.js` +33 −4
- `rules.js` +24 −1
- `tests/rules-cases.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-migrate.js` +5 −0
- `app-proficiencies.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.17.3"></a>
## v4.17.3 — 30 сентября 2026

🐛 контраст текста не ниже 4.5:1 в обеих темах: в светлой читаются сложность встречи, заголовки секций боя, номера и имена в трекере, «Следующий ▶», имя героя на главной, слово «ритуал», тип участника в окне описания, наведение на действия в окне кубиков; цвета фракций в трекере берутся из темы, у текущего хода номер — цветом текста; неподготовленное заклинание отмечено приглушённым именем вместо полупрозрачной строки; в тёмной теме плейсхолдеры полей и текстовые действия в окнах монстра при акцентах медь, изумруд, рубин, аметист, сапфир, графит; в проверку тем добавлено 7 пар контраста

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/50320c48...34b90ca6) · 9 файлов, +146 −88

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`34b90ca6`](https://github.com/D1MANYCH/dnd-app/commit/34b90ca6) v4.17.3: fix(ui): контраст текста не ниже 4.5:1 в обеих темах: в светлой читаются сложность встречи, заголовки секций боя, номера и имена в трекере, «Следующий ▶», имя героя на главной, слово «ритуал», тип участника в окне описания, наведение на действия в окне кубиков; цвета фракций в трекере берутся из темы, у текущего хода номер — цветом текста; неподготовленное заклинание отмечено приглушённым именем вместо полупрозрачной строки; в тёмной теме плейсхолдеры полей и текстовые действия в окнах монстра при акцентах медь, изумруд, рубин, аметист, сапфир, графит; в проверку тем добавлено 7 пар контраста

**Файлы (9):**

- `index.html` +47 −47
- `style.css` +33 −23
- `docs/RELEASES.md` +32 −5
- `data.js` +10 −2
- `app-party.js` +5 −6
- `tools/theme-contrast-pairs.json` +10 −1
- `CHANGELOG.md` +6 −1
- `tools/theme-baseline.json` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.17.2"></a>
## v4.17.2 — 30 сентября 2026

🐛 в светлой теме видны «Выбрано: n/m», «не распределено» и «не выбрана» в панелях расы и предыстории 2024, кнопка выполненного выбора и подписи полей после «Персонаж готов»; у заклинания чужой редакции в «Моих заклинаниях» рядом с именем написано «· редакция PH14/PH24»; форма своего монстра на ПК прокручивается, заголовок и «Сохранить» не уходят за экран; в выборе монстра поиск на всю строку, «Мои монстры» не обрезается; строка «Не гасить экран» скрыта, если браузер не поддерживает Wake Lock; на ширине 375 пипсы ресурсов класса больше не расширяют страницу

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c06e1128...50320c48) · 8 файлов, +116 −67

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`50320c48`](https://github.com/D1MANYCH/dnd-app/commit/50320c48) v4.17.2: fix(ui): в светлой теме видны «Выбрано: n/m», «не распределено» и «не выбрана» в панелях расы и предыстории 2024, кнопка выполненного выбора и подписи полей после «Персонаж готов»; у заклинания чужой редакции в «Моих заклинаниях» рядом с именем написано «· редакция PH14/PH24»; форма своего монстра на ПК прокручивается, заголовок и «Сохранить» не уходят за экран; в выборе монстра поиск на всю строку, «Мои монстры» не обрезается; строка «Не гасить экран» скрыта, если браузер не поддерживает Wake Lock; на ширине 375 пипсы ресурсов класса больше не расширяют страницу

**Файлы (8):**

- `index.html` +47 −47
- `docs/RELEASES.md` +31 −5
- `style.css` +15 −6
- `data.js` +11 −3
- `app-combat.js` +4 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `app-spells.js` +1 −0

</details>

<a id="v4.17.1"></a>
## v4.17.1 — 29 сентября 2026

🐛 Фокус в окнах для клавиатуры и экранного диктора: при открытии окна, боковой шторки, окна кубиков или страницы сервиса фокус переходит внутрь, Tab и Shift+Tab ходят по кругу внутри верхнего окна, при закрытии (✕, кнопка «Назад» браузера, «← Назад») фокус возвращается на кнопку, которая окно открыла; кнопка «Назад» браузера теперь возвращает на предыдущий экран и со страниц истории ХП, поиска заклинаний, справочника предметов, шпаргалки мастера, генерации характеристик и раскладки мультикласса

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/92e577f9...c06e1128) · 6 файлов, +198 −64

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c06e1128`](https://github.com/D1MANYCH/dnd-app/commit/c06e1128) v4.17.1: fix(ui): фокус в окнах для клавиатуры и экранного диктора; кнопка «Назад» браузера возвращает на предыдущий экран со страниц сервисов

**Файлы (6):**

- `history-stack.js` +105 −8
- `index.html` +47 −47
- `docs/RELEASES.md` +29 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.17.0"></a>
## v4.17.0 — 29 сентября 2026

✨ «Шпаргалка мастера» во вкладке «Мир»: экран с вкладками «Состояния», «Бой», «Мир» — состояния и 6 степеней истощения, укрытие (половинное +2, на три четверти +5, полное), падение (1к6 за 3 м, максимум 20к6) и удушье, типовые СЛ от 5 до 30, освещение и зрение (тусклый свет, тьма, тёмное, слепое и истинное зрение), темп путешествия и форсированный марш; тексты по редакции персонажа: для 2024 — падение в воду, удушье через истощение, эффекты темпа без форсированного марша

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c6981bbb...92e577f9) · 8 файлов, +243 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`92e577f9`](https://github.com/D1MANYCH/dnd-app/commit/92e577f9) v4.17.0: feat(battle): «Шпаргалка мастера» во вкладке «Мир»: экран с вкладками «Состояния», «Бой», «Мир» — состояния и 6 степеней истощения, укрытие (половинное +2, на три четверти +5, полное), падение (1к6 за 3 м, максимум 20к6) и удушье, типовые СЛ от 5 до 30, освещение и зрение (тусклый свет, тьма, тёмное, слепое и истинное зрение), темп путешествия и форсированный марш; тексты по редакции персонажа: для 2024 — падение в воду, удушье через истощение, эффекты темпа без форсированного марша

**Файлы (8):**

- `app-party.js` +117 −0
- `index.html` +68 −48
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +7 −0
- `app-core.js` +3 −3
- `sw.js` +1 −1

</details>

<a id="v4.16.0"></a>
## v4.16.0 — 29 сентября 2026

✨ «Дополнения» у персонажа: в листе после расы и предыстории — книги XGtE, Tasha's, SCAG, DMG, Volo, авторский (Книга игрока всегда включена); выключенная книга убирает свои подклассы из выбора в листе, при повышении уровня и в плане мультикласса, а без книги Воло из списка рас 2014 уходят Голиаф и Аасимар; уже выбранные подкласс или раса остаются с пометкой «вне выбранных книг»; после «Персонаж готов» книги не меняются; у сохранённых персонажей все книги включены (schemaVersion 41); у рас 2014 указан источник: Голиаф и Аасимар — Путеводитель Воло по монстрам, Тифлинг (Кровь Дьявола) — SCAG

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e56afa0d...c6981bbb) · 11 файлов, +198 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c6981bbb`](https://github.com/D1MANYCH/dnd-app/commit/c6981bbb) v4.16.0: feat(settings): «Дополнения» у персонажа: в листе после расы и предыстории — книги XGtE, Tasha's, SCAG, DMG, Volo, авторский (Книга игрока всегда включена); выключенная книга убирает свои подклассы из выбора в листе, при повышении уровня и в плане мультикласса, а без книги Воло из списка рас 2014 уходят Голиаф и Аасимар; уже выбранные подкласс или раса остаются с пометкой «вне выбранных книг»; после «Персонаж готов» книги не меняются; у сохранённых персонажей все книги включены (schemaVersion 41); у рас 2014 указан источник: Голиаф и Аасимар — Путеводитель Воло по монстрам, Тифлинг (Кровь Дьявола) — SCAG

**Файлы (11):**

- `index.html` +54 −47
- `app-combat.js` +42 −2
- `docs/RELEASES.md` +34 −5
- `data.js` +27 −3
- `tests/headless.js` +26 −0
- `CHANGELOG.md` +6 −1
- `app-migrate.js` +5 −0
- `app-hp.js` +1 −1
- `sw.js` +1 −1
- `app-core.js` +1 −0
- `app-progress.js` +1 −0

</details>

<a id="v4.15.0"></a>
## v4.15.0 — 29 сентября 2026

✨ «Разделять редакции» в списке персонажей и бестиарии: у каждого персонажа в строке списка — редакция « · 2014» или « · 2024», при персонажах обеих редакций список разбит на группы «Редакция 2014» и «Редакция 2024»; переключение настройки сразу перестраивает список; в окне выбора монстра SRD у персонажа 2014 фильтр сразу стоит на PHB'14; при выключенной настройке всё как раньше

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1511d1d0...e56afa0d) · 9 файлов, +130 −56

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e56afa0d`](https://github.com/D1MANYCH/dnd-app/commit/e56afa0d) v4.15.0: feat(settings): «Разделять редакции» в списке персонажей и бестиарии: у каждого персонажа в строке списка — редакция « · 2014» или « · 2024», при персонажах обеих редакций список разбит на группы «Редакция 2014» и «Редакция 2024»; переключение настройки сразу перестраивает список; в окне выбора монстра SRD у персонажа 2014 фильтр сразу стоит на PHB'14; при выключенной настройке всё как раньше

**Файлы (9):**

- `index.html` +47 −47
- `docs/RELEASES.md` +32 −5
- `app-core.js` +19 −0
- `data.js` +10 −2
- `app-party.js` +7 −0
- `CHANGELOG.md` +6 −1
- `style.css` +7 −0
- `sw.js` +1 −1
- `app-settings.js` +1 −0

</details>

<a id="v4.14.0"></a>
## v4.14.0 — 29 сентября 2026

✨ настройка «Разделять редакции» (по умолчанию включена): в гримуаре — только заклинания редакции персонажа, кнопки «Все» и чужой редакции скрыты, свои заклинания видны всегда; в «Моих заклинаниях» заклинание другой редакции помечено зачёркнутым бейджем с подсказкой; в пикере готовых билдов — только билды редакции по умолчанию, переключатель 2014/2024 скрыт; при выключенной настройке всё как раньше

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b2f72f6c...1511d1d0) · 10 файлов, +162 −59

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1511d1d0`](https://github.com/D1MANYCH/dnd-app/commit/1511d1d0) v4.14.0: feat(settings): настройка «Разделять редакции» (по умолчанию включена): в гримуаре — только заклинания редакции персонажа, кнопки «Все» и чужой редакции скрыты, свои заклинания видны всегда; в «Моих заклинаниях» заклинание другой редакции помечено зачёркнутым бейджем с подсказкой; в пикере готовых билдов — только билды редакции по умолчанию, переключатель 2014/2024 скрыт; при выключенной настройке всё как раньше

**Файлы (10):**

- `index.html` +55 −47
- `docs/RELEASES.md` +33 −5
- `app-spells.js` +16 −2
- `app-settings.js` +17 −0
- `tests/headless.js` +16 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-builds.js` +5 −1
- `style.css` +3 −0
- `sw.js` +1 −1

</details>

<a id="v4.13.0"></a>
## v4.13.0 — 29 сентября 2026

✨ свой монстр со стат-блоком: в форме монстра — характеристики с модификаторами, спасброски с бонусом мастерства по CR, атаки (бонус попадания, формула и вид урона); под CR — бонус мастерства и опыт, опыт идёт в расчёт сложности встречи, инициатива берёт Ловкость из стат-блока; в бою в окне «!» — проверки, спасброски и атаки, нажатие бросает d20 или урон по формуле; каталог «Мои монстры» хранится в персонаже и уходит с экспортом: отметка «Сохранить в «Мои монстры»» в форме, в окне выбора монстра свои стоят сверху с пометкой «моё», фильтр «Мои монстры», добавление в отряд или сразу в бой, удаление из каталога

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/779835c8...b2f72f6c) · 9 файлов, +424 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b2f72f6c`](https://github.com/D1MANYCH/dnd-app/commit/b2f72f6c) v4.13.0: feat(battle): свой монстр со стат-блоком: в форме монстра — характеристики с модификаторами, спасброски с бонусом мастерства по CR, атаки (бонус попадания, формула и вид урона); под CR — бонус мастерства и опыт, опыт идёт в расчёт сложности встречи, инициатива берёт Ловкость из стат-блока; в бою в окне «!» — проверки, спасброски и атаки, нажатие бросает d20 или урон по формуле; каталог «Мои монстры» хранится в персонаже и уходит с экспортом: отметка «Сохранить в «Мои монстры»» в форме, в окне выбора монстра свои стоят сверху с пометкой «моё», фильтр «Мои монстры», добавление в отряд или сразу в бой, удаление из каталога

**Файлы (9):**

- `app-party.js` +252 −8
- `index.html` +60 −48
- `style.css` +46 −0
- `docs/RELEASES.md` +32 −5
- `data.js` +11 −2
- `tests/rules-cases.js` +9 −0
- `CHANGELOG.md` +6 −1
- `rules.js` +7 −0
- `sw.js` +1 −1

</details>

<a id="v4.12.0"></a>
## v4.12.0 — 29 сентября 2026

✨ приём файла персонажа: установленное приложение на Android появляется в меню «Поделиться» для файлов .json — файл из Telegram или почты открывает окно «Импорт персонажа»; на ПК (Chrome, Edge) в установленном приложении .json открывается двойным кликом; в окне импорта одного персонажа показывается его имя

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/19333cb1...779835c8) · 8 файлов, +166 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`779835c8`](https://github.com/D1MANYCH/dnd-app/commit/779835c8) v4.12.0: feat(share): приём файла персонажа: установленное приложение на Android появляется в меню «Поделиться» для файлов .json — файл из Telegram или почты открывает окно «Импорт персонажа»; на ПК (Chrome, Edge) в установленном приложении .json открывается двойным кликом; в окне импорта одного персонажа показывается его имя

**Файлы (8):**

- `index.html` +47 −47
- `app-io.js` +43 −1
- `docs/RELEASES.md` +31 −5
- `sw.js` +17 −1
- `data.js` +10 −2
- `manifest.json` +11 −0
- `CHANGELOG.md` +6 −1
- `app-core.js` +1 −0

</details>

<a id="v4.11.0"></a>
## v4.11.0 — 29 сентября 2026

✨ в трекере боя под своим персонажем — отметки «Действие · Бонусное · Реакция»: нажатие отмечает потраченное (зачёркнуто), повторное возвращает, «Сбросить» возвращает все; когда ход снова доходит до своего персонажа, отметки сбрасываются сами; в настройках — «Атака и урон одним нажатием»: после броска атаки оружием через секунду бросается урон, при естественной 1 урона нет, при естественной 20 кости урона удваиваются; в «Справке» → «Бой» — два блока об этом

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/406d72a0...19333cb1) · 9 файлов, +180 −56

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`19333cb1`](https://github.com/D1MANYCH/dnd-app/commit/19333cb1) v4.11.0: feat(battle): в трекере боя под своим персонажем — отметки «Действие · Бонусное · Реакция»: нажатие отмечает потраченное (зачёркнуто), повторное возвращает, «Сбросить» возвращает все; когда ход снова доходит до своего персонажа, отметки сбрасываются сами; в настройках — «Атака и урон одним нажатием»: после броска атаки оружием через секунду бросается урон, при естественной 1 урона нет, при естественной 20 кости урона удваиваются; в «Справке» → «Бой» — два блока об этом

**Файлы (9):**

- `index.html` +63 −47
- `docs/RELEASES.md` +32 −5
- `app-party.js` +33 −0
- `app-settings.js` +17 −0
- `data.js` +10 −2
- `app-inventory.js` +9 −0
- `style.css` +9 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.10.3"></a>
## v4.10.3 — 29 сентября 2026

🐛 язык расы на выбор виден в панели расовых выборов в «Основном»: до фиксации основы — в подсказке («язык на выбор», у видов 2024 — «2 языка на выбор»), после — строка с выбранными языками, кнопка «К языкам →» к блоку «Языки» и напоминание «Расовый язык не выбран»; в «Справке» → «Лист» блок «Расовые выборы» дополнен языком

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/00be5f85...406d72a0) · 7 файлов, +118 −58

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`406d72a0`](https://github.com/D1MANYCH/dnd-app/commit/406d72a0) v4.10.3: fix(race-extras): язык расы на выбор виден в панели расовых выборов в «Основном»: до фиксации основы — в подсказке («язык на выбор», у видов 2024 — «2 языка на выбор»), после — строка с выбранными языками, кнопка «К языкам →» к блоку «Языки» и напоминание «Расовый язык не выбран»; в «Справке» → «Лист» блок «Расовые выборы» дополнен языком

**Файлы (7):**

- `index.html` +49 −49
- `docs/RELEASES.md` +30 −5
- `app-combat.js` +21 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `app-proficiencies.js` +1 −0

</details>

<a id="v4.10.2"></a>
## v4.10.2 — 29 сентября 2026

✨ в «Записях» у 16 готовых билдов жреца, друида, чародея и волшебника (включая билды редакции 2024) — по 6 вариантов в каждом разделе: внешность, личность, идеалы, привязанности, слабости, сюжетные крючки и предыстория (было 3–4); все тексты этих билдов выводятся в формах по полу персонажа; проверка билдов требует не меньше 5 вариантов в разделе (было 3)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4e554838...00be5f85) · 8 файлов, +648 −373

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`00be5f85`](https://github.com/D1MANYCH/dnd-app/commit/00be5f85) v4.10.2: feat(notes): в «Записях» у 16 готовых билдов жреца, друида, чародея и волшебника (включая билды редакции 2024) — по 6 вариантов в каждом разделе: внешность, личность, идеалы, привязанности, слабости, сюжетные крючки и предыстория (было 3–4); все тексты этих билдов выводятся в формах по полу персонажа; проверка билдов требует не меньше 5 вариантов в разделе (было 3)

**Файлы (8):**

- `build-notes-data.js` +548 −312
- `index.html` +47 −47
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `tests/headless.js` +3 −3
- `dev-verify-builds.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.10.1"></a>
## v4.10.1 — 29 сентября 2026

✨ в «Записях» у 16 готовых билдов плута, монаха, барда и колдуна (включая билды редакции 2024) — по 6 вариантов в каждом разделе: внешность, личность, идеалы, привязанности, слабости, сюжетные крючки и предыстория (было 3–4); все тексты этих билдов выводятся в формах по полу персонажа

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0b4749ba...4e554838) · 7 файлов, +649 −375

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4e554838`](https://github.com/D1MANYCH/dnd-app/commit/4e554838) v4.10.1: feat(notes): в «Записях» у 16 готовых билдов плута, монаха, барда и колдуна (включая билды редакции 2024) — по 6 вариантов в каждом разделе: внешность, личность, идеалы, привязанности, слабости, сюжетные крючки и предыстория (было 3–4); все тексты этих билдов выводятся в формах по полу персонажа

**Файлы (7):**

- `build-notes-data.js` +552 −316
- `index.html` +47 −47
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `tests/headless.js` +3 −3
- `sw.js` +1 −1

</details>

<a id="v4.10.0"></a>
## v4.10.0 — 29 сентября 2026

✨ race-skills: владение навыками на выбор от расы: у «Человек (вариант)» — 1 навык, у полуэльфа («Разносторонность») — 2; выбор из 18 навыков в «Основном» после фиксации основы, до выбора — напоминание «Расовый навык не выбран»; выбранный навык отмечается владением на листе и попадает в PDF, при смене расы выбор снимается; схема персонажа 40

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ab651210...0b4749ba) · 8 файлов, +168 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0b4749ba`](https://github.com/D1MANYCH/dnd-app/commit/0b4749ba) v4.10.0: feat(race-skills): владение навыками на выбор от расы: у «Человек (вариант)» — 1 навык, у полуэльфа («Разносторонность») — 2; выбор из 18 навыков в «Основном» после фиксации основы, до выбора — напоминание «Расовый навык не выбран»; выбранный навык отмечается владением на листе и попадает в PDF, при смене расы выбор снимается; схема персонажа 40

**Файлы (8):**

- `index.html` +47 −47
- `app-combat.js` +57 −0
- `docs/RELEASES.md` +31 −5
- `data.js` +12 −3
- `tests/headless.js` +9 −0
- `CHANGELOG.md` +6 −1
- `app-migrate.js` +5 −0
- `sw.js` +1 −1

</details>

<a id="v4.9.1"></a>
## v4.9.1 — 29 сентября 2026

🐛 в «Основном» у рас с выбором при создании — человек (вариант), полуэльф, человек 2024 и виды 2024 с родословной или наследием — до фиксации основы под полем «Раса» видна подсказка, что именно выбирается (расовая черта, +1 к двум характеристикам, родословная) и что выбор откроется после «Сохранить и зафиксировать основу»; после фиксации, пока расовая черта не взята, под кнопкой «+ Выбрать черту» висит напоминание «Расовая черта не выбрана»; в «Справке» → «Лист» — блок «Расовые выборы: черта и характеристики»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/57cff9eb...ab651210) · 7 файлов, +117 −58

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ab651210`](https://github.com/D1MANYCH/dnd-app/commit/ab651210) v4.9.1: fix(race-extras): подсказка о расовом выборе (черта, характеристики, родословная) в «Основном» до фиксации основы и напоминание «Расовая черта не выбрана» после; в «Справке» → «Лист» — блок «Расовые выборы: черта и характеристики»

**Файлы (7):**

- `index.html` +51 −47
- `docs/RELEASES.md` +30 −5
- `app-combat.js` +17 −2
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +2 −0
- `sw.js` +1 −1

</details>

<a id="v4.9.0"></a>
## v4.9.0 — 29 сентября 2026

✨ окно «Классы и уровни» — до фиксации основы раскладка классов вроде «Воин 3 / Плут 2» задаётся сразу, без пошагового повышения: строки «класс · уровень · подкласс», сумма уровней до 20, первый класс в списке — начальный (спасброски и полные владения); хиты по среднему, кости хитов, ячейки и владения пересчитываются по раскладке; требование мультикласса (характеристика 13) показывается предупреждением, не запретом — для NPC и домашних правил; вход — кнопка «Несколько классов» в баннере создания, а также «+ Второй класс (мультикласс)» и «Добавить класс» до фиксации; после фиксации — прежнее повышение уровня; проверка перед фиксацией основы требует подкласс по уровню каждого класса, а не по сумме

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/21acb8e3...57cff9eb) · 10 файлов, +325 −64

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`57cff9eb`](https://github.com/D1MANYCH/dnd-app/commit/57cff9eb) v4.9.0: feat(multiclass): окно «Классы и уровни» — раскладка классов вроде «Воин 3 / Плут 2» задаётся сразу до фиксации основы; требование мультикласса — предупреждением; проверка подкласса по уровню каждого класса

**Файлы (10):**

- `app-progress.js` +172 −2
- `index.html` +57 −47
- `docs/RELEASES.md` +32 −5
- `tests/headless.js` +21 −0
- `style.css` +14 −1
- `data.js` +10 −2
- `app-combat.js` +9 −2
- `CHANGELOG.md` +6 −1
- `app-core.js` +3 −3
- `sw.js` +1 −1

</details>

<a id="v4.8.1"></a>
## v4.8.1 — 29 сентября 2026

✨ в «Записях» у 16 готовых билдов воина, варвара, паладина и следопыта (включая билды редакции 2024) — по 6 вариантов в каждом разделе: внешность, личность, идеалы, привязанности, слабости, сюжетные крючки и предыстория (было 3–4); все тексты этих билдов выводятся в формах по полу персонажа, в том числе прежние варианты, написанные только в женском роде

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ae5ef35e...21acb8e3) · 9 файлов, +656 −360

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`21acb8e3`](https://github.com/D1MANYCH/dnd-app/commit/21acb8e3) v4.8.1: feat(notes): в «Записях» у 16 готовых билдов воина, варвара, паладина и следопыта (включая билды редакции 2024) — по 6 вариантов в каждом разделе: внешность, личность, идеалы, привязанности, слабости, сюжетные крючки и предыстория (было 3–4); все тексты этих билдов выводятся в формах по полу персонажа, в том числе прежние варианты, написанные только в женском роде

**Файлы (9):**

- `build-notes-data.js` +536 −300
- `index.html` +47 −47
- `docs/RELEASES.md` +33 −9
- `tests/headless.js` +21 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tests/headless-node.js` +1 −0
- `tests/runner.html` +1 −0

</details>

<a id="v4.8.0"></a>
## v4.8.0 — 29 сентября 2026

✨ в «Основном» до фиксации основы и в баннере создания персонажа — окно «Характеристики» с тремя способами по PHB: покупка очков (27 очков, значения 8–15, стоимость 14 — 7 очков, 15 — 9, счётчик оставшихся очков), стандартный набор 15, 14, 13, 12, 10, 8 и бросок 4к6 × 6 с отбрасыванием меньшего кубика; основа считается без бонусов расы и предыстории 2024, бонусы показаны отдельной колонкой и прибавляются сверху без задвоения; в наборе и броске выбор занятого значения меняет характеристики местами, «Применить» доступна, когда распределены все шесть; выбранный способ, броски и распределение сохраняются у персонажа; после фиксации основы строка скрывается

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2d1dbbf0...ae5ef35e) · 9 файлов, +332 −59

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ae5ef35e`](https://github.com/D1MANYCH/dnd-app/commit/ae5ef35e) v4.8.0: feat(abilities): окно «Характеристики» в «Основном» и в баннере создания — покупка очков (27), стандартный набор 15/14/13/12/10/8 и бросок 4к6 × 6; бонусы расы и предыстории 2024 отдельной колонкой без задвоения; способ, броски и распределение сохраняются у персонажа

**Файлы (9):**

- `app-asi.js` +187 −0
- `index.html` +60 −47
- `docs/RELEASES.md` +36 −5
- `style.css` +26 −0
- `data.js` +10 −2
- `app-core.js` +4 −3
- `CHANGELOG.md` +6 −1
- `app-combat.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v4.7.1"></a>
## v4.7.1 — 29 сентября 2026

🐛 мультикласс проще найти: в «Основном» под полем «Класс» — кнопка «+ Второй класс (мультикласс) →» (у мультикласса — «+ Ещё класс (мультикласс) →»), она работает и при зафиксированной основе и сразу открывает выбор нового класса; во вкладке «Развитие» кнопка «Добавить класс (мультикласс) →» видна всегда, а не только при выполненных требованиях; в окне нового класса классы с невыполненными требованиями подписаны «— требования не выполнены», а если ни один класс недоступен, сразу видно объяснение про характеристику 13; в «Справке» → «Развитие» — блок «Как взять второй класс»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/31470c4e...2d1dbbf0) · 8 файлов, +121 −62

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2d1dbbf0`](https://github.com/D1MANYCH/dnd-app/commit/2d1dbbf0) v4.7.1: fix(app-progress): мультикласс проще найти: в «Основном» под полем «Класс» — кнопка «+ Второй класс (мультикласс) →» (у мультикласса — «+ Ещё класс (мультикласс) →»), работает и при зафиксированной основе и сразу открывает выбор нового класса; во вкладке «Развитие» кнопка «Добавить класс (мультикласс) →» видна всегда; в окне нового класса классы с невыполненными требованиями подписаны «— требования не выполнены», а если ни один недоступен, видно объяснение про характеристику 13; в «Справке» → «Развитие» — блок «Как взять второй класс»

**Файлы (8):**

- `index.html` +54 −48
- `docs/RELEASES.md` +31 −5
- `app-progress.js` +10 −4
- `data.js` +10 −2
- `app-hp.js` +8 −1
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `style.css` +1 −0

</details>

<a id="v4.7.0"></a>
## v4.7.0 — 29 сентября 2026

✨ во вкладке «Записи» — кнопка «Сгенерировать» для персонажа без готового билда: предыстория, внешность, личность, идеалы, привязанности и слабости собираются по расе, классу и предыстории персонажа (13 рас, 12 классов, предыстории 2014 и 2024 сведены к 13 темам), в формах по полу; в каждом разделе — 6 вариантов под 🎲, пустые разделы заполняются, свой текст не меняется; предыстория — три абзаца: происхождение, перелом, призвание и нынешняя цель; данные генератора (~60 КБ) загружаются при первом нажатии; смена пола теперь переписывает сгенерированные тексты и у персонажа без билда

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ccd9b236...31470c4e) · 11 файлов, +1381 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`31470c4e`](https://github.com/D1MANYCH/dnd-app/commit/31470c4e) v4.7.0: feat(notes): во вкладке «Записи» — кнопка «Сгенерировать» для персонажа без готового билда: предыстория, внешность, личность, идеалы, привязанности и слабости собираются по расе, классу и предыстории персонажа (13 рас, 12 классов, предыстории 2014 и 2024 сведены к 13 темам), в формах по полу; в каждом разделе — 6 вариантов под 🎲, пустые разделы заполняются, свой текст не меняется; предыстория — три абзаца: происхождение, перелом, призвание и нынешняя цель; данные генератора (~60 КБ) загружаются при первом нажатии; смена пола теперь переписывает сгенерированные тексты и у персонажа без билда

**Файлы (11):**

- `notes-gen-data.js` +1141 −0
- `app-notes.js` +110 −3
- `index.html` +52 −46
- `docs/RELEASES.md` +34 −5
- `tests/headless.js` +22 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `character-builds.js` +0 −6
- `sw.js` +2 −1
- `tests/headless-node.js` +2 −1
- `tests/runner.html` +1 −0

</details>

<a id="v4.6.0"></a>
## v4.6.0 — 28 сентября 2026

✨ в «Основном» — поле «Пол» (не указан / мужской / женский), блокируется вместе с расой при фиксации основы; тексты «Записей» из готовых билдов поддерживают родовые формы и выводятся по полу персонажа, пустое поле — мужские формы; при смене пола разделы, где стоит вариант билда без правок, переписываются в нужных формах, свой текст не меняется; при создании персонажа по билду варианты внешности, характера, идеалов, привязанностей, слабостей и предыстории выбираются случайно, а не одинаково для одного и того же билда

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1a9a7bc5...ccd9b236) · 12 файлов, +174 −61

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ccd9b236`](https://github.com/D1MANYCH/dnd-app/commit/ccd9b236) v4.6.0: feat(notes): в «Основном» — поле «Пол» (не указан / мужской / женский), блокируется вместе с расой при фиксации основы; тексты «Записей» из готовых билдов поддерживают родовые формы и выводятся по полу персонажа, пустое поле — мужские формы; при смене пола разделы, где стоит вариант билда без правок, переписываются в нужных формах, свой текст не меняется; при создании персонажа по билду варианты внешности, характера, идеалов, привязанностей, слабостей и предыстории выбираются случайно, а не одинаково для одного и того же билда

**Файлы (12):**

- `index.html` +54 −46
- `docs/RELEASES.md` +35 −5
- `app-notes.js` +29 −1
- `tests/headless.js` +17 −0
- `data.js` +12 −3
- `app-builds.js` +6 −3
- `CHANGELOG.md` +6 −1
- `character-builds.js` +6 −0
- `app-migrate.js` +5 −0
- `app-combat.js` +2 −1
- `sw.js` +1 −1
- `app-core.js` +1 −0

</details>

<a id="v4.5.1"></a>
## v4.5.1 — 28 сентября 2026

🐛 в «Записях» у персонажа, созданного по готовому билду, раздел «Предыстория» заполняется одной из готовых предысторий билда вместо описания билда; описание, роль, сложность и план развития 1–5 уровней теперь в записи журнала «Билд: …», сюжетные крючки — отдельной записью во вкладке «Зацепки»; кнопка 🎲 у «Предыстории» переключает варианты без вопроса о замене текста; если у билда нет своих текстов внешности и характера, разделы остаются пустыми вместо заготовок-подсказок

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fafd40d7...1a9a7bc5) · 6 файлов, +123 −83

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1a9a7bc5`](https://github.com/D1MANYCH/dnd-app/commit/1a9a7bc5) v4.5.1: fix(app-builds): в «Записях» у персонажа, созданного по готовому билду, раздел «Предыстория» заполняется одной из готовых предысторий билда вместо описания билда; описание, роль, сложность и план развития 1–5 уровней теперь в записи журнала «Билд: …», сюжетные крючки — отдельной записью во вкладке «Зацепки»; кнопка 🎲 у «Предыстории» переключает варианты без вопроса о замене текста; если у билда нет своих текстов внешности и характера, разделы остаются пустыми вместо заготовок-подсказок

**Файлы (6):**

- `index.html` +46 −46
- `app-builds.js` +31 −28
- `docs/RELEASES.md` +29 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.5.0"></a>
## v4.5.0 — 28 сентября 2026

✨ на экране сбора боя — строка сложности встречи по «Книге мастера» 2014: «Сложная · 750 / 800 XP» — скорректированный опыт врагов и следующий порог, ниже — опыт × множитель за число врагов и пороги отряда; уровни берутся у вашего героя и союзников, NPC не учитываются, враг без показателя опасности даёт 0 опыта, но входит в множитель; в окне союзника — поле «Уровень», если не указано — считается как у вашего героя; в трекере боя состояния и истощение можно отмечать у монстров, NPC и союзников: нажатие на значки у имени открывает список, у своего героя отметки меняются и на листе

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6797dcbf...fafd40d7) · 10 файлов, +430 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`fafd40d7`](https://github.com/D1MANYCH/dnd-app/commit/fafd40d7) v4.5.0: feat(dm): на экране сбора боя — строка сложности встречи по «Книге мастера» 2014: «Сложная · 750 / 800 XP» — скорректированный опыт врагов и следующий порог, ниже — опыт × множитель за число врагов и пороги отряда; уровни берутся у вашего героя и союзников, NPC не учитываются, враг без показателя опасности даёт 0 опыта, но входит в множитель; в окне союзника — поле «Уровень», если не указано — считается как у вашего героя; в трекере боя состояния и истощение можно отмечать у монстров, NPC и союзников: нажатие на значки у имени открывает список, у своего героя отметки меняются и на листе

**Файлы (10):**

- `app-party.js` +169 −13
- `index.html` +49 −46
- `rules.js` +55 −0
- `tests/headless.js` +39 −0
- `docs/RELEASES.md` +33 −5
- `tests/rules-cases.js` +38 −0
- `style.css` +30 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.4.1"></a>
## v4.4.1 — 28 сентября 2026

🐛 модуль 3D-кубиков (~200 КБ) больше не загружается при запуске приложения — он подгружается при первом нажатии или открытии окна «Бросок кубиков», а пока не загрузился, кость бросается в 2D; приложение запускается сразу после разбора страницы, не дожидаясь картинок — первая отрисовка на медленном телефоне раньше примерно на 1 с при первом запуске и на 36 мс при повторных; когда хранилище браузера переполнено, вместо «Ошибка сохранения данных!» показывается «Хранилище браузера переполнено — изменения не сохранены. Сделайте экспорт персонажей и очистите историю хитов или журнал.»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2011a141...6797dcbf) · 8 файлов, +130 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6797dcbf`](https://github.com/D1MANYCH/dnd-app/commit/6797dcbf) v4.4.1: fix(perf): модуль 3D-кубиков (~200 КБ) больше не загружается при запуске приложения — он подгружается при первом нажатии или открытии окна «Бросок кубиков», а пока не загрузился, кость бросается в 2D; приложение запускается сразу после разбора страницы, не дожидаясь картинок — первая отрисовка на медленном телефоне раньше примерно на 1 с при первом запуске и на 36 мс при повторных; когда хранилище браузера переполнено, вместо «Ошибка сохранения данных!» показывается «Хранилище браузера переполнено — изменения не сохранены. Сделайте экспорт персонажей и очистите историю хитов или журнал.»

**Файлы (8):**

- `index.html` +59 −49
- `docs/RELEASES.md` +31 −5
- `app-core.js` +13 −3
- `data.js` +10 −2
- `app-dice.js` +8 −3
- `CHANGELOG.md` +6 −1
- `app-help.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v4.4.0"></a>
## v4.4.0 — 28 сентября 2026

✨ на плашке героя — кнопка «Отправить»: файл персонажа уходит через системное меню «Поделиться» (Telegram, почта), где его нет — файл скачивается; на экране «Данные» — «Скопировать персонажа» и «Вставить из буфера» для переноса между устройствами без файла, персонаж добавляется к текущим; файл персонажа стал примерно вдвое меньше: книжные заклинания записываются ссылкой на базу, свои — целиком; файлы прошлых версий импортируются как раньше

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/49edc177...2011a141) · 8 файлов, +274 −87

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2011a141`](https://github.com/D1MANYCH/dnd-app/commit/2011a141) v4.4.0: feat(share): на плашке героя — кнопка «Отправить»: файл персонажа уходит через системное меню «Поделиться» (Telegram, почта), где его нет — файл скачивается; на экране «Данные» — «Скопировать персонажа» и «Вставить из буфера» для переноса между устройствами без файла, персонаж добавляется к текущим; файл персонажа стал примерно вдвое меньше: книжные заклинания записываются ссылкой на базу, свои — целиком; файлы прошлых версий импортируются как раньше

**Файлы (8):**

- `app-io.js` +141 −11
- `index.html` +48 −46
- `docs/RELEASES.md` +31 −5
- `tests/headless.js` +32 −0
- `app-core.js` +5 −21
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.3.0"></a>
## v4.3.0 — 28 сентября 2026

✨ в настройках — «Не гасить экран»: пока приложение открыто, экран телефона не гаснет, после сворачивания блокировка включается снова; на устройствах без такой возможности строки нет; после урона и лечения в уведомлении есть кнопка «Отменить» — она возвращает хиты, временные хиты, спасброски от смерти и состояния и убирает запись из истории хитов, а если открылось окно «Концентрация под угрозой», закрывает его; отменить можно только последнее изменение; урон, который целиком поглотили временные хиты, теперь показывается уведомлением с остатком временных хитов; уведомления показываются поверх окна подтверждения

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/42e5c9d5...49edc177) · 10 файлов, +286 −67

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`49edc177`](https://github.com/D1MANYCH/dnd-app/commit/49edc177) v4.3.0: feat(play): в настройках — «Не гасить экран»: пока приложение открыто, экран телефона не гаснет, после сворачивания блокировка включается снова; на устройствах без такой возможности строки нет; после урона и лечения в уведомлении есть кнопка «Отменить» — она возвращает хиты, временные хиты, спасброски от смерти и состояния и убирает запись из истории хитов, а если открылось окно «Концентрация под угрозой», закрывает его; отменить можно только последнее изменение; урон, который целиком поглотили временные хиты, теперь показывается уведомлением с остатком временных хитов; уведомления показываются поверх окна подтверждения

**Файлы (10):**

- `index.html` +54 −46
- `app-hp.js` +65 −8
- `tests/headless.js` +45 −0
- `app-settings.js` +41 −0
- `docs/RELEASES.md` +33 −5
- `app-core.js` +22 −3
- `data.js` +10 −2
- `style.css` +9 −1
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.2.1"></a>
## v4.2.1 — 28 сентября 2026

🐛 на главной и на экране выбора персонажа длинное имя героя на ПК переносится на вторую строку и больше не заходит за разделительную линию колонки; на телефоне больше не всплывает уведомление «Ошибка: ResizeObserver loop completed with undelivered notifications» — это служебное предупреждение браузера, на работу приложения оно не влияет

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e18a9202...42e5c9d5) · 7 файлов, +96 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`42e5c9d5`](https://github.com/D1MANYCH/dnd-app/commit/42e5c9d5) v4.2.1: fix(ui): на главной и на экране выбора персонажа длинное имя героя на ПК переносится на вторую строку и больше не заходит за разделительную линию колонки; на телефоне больше не всплывает уведомление «Ошибка: ResizeObserver loop completed with undelivered notifications» — это служебное предупреждение браузера, на работу приложения оно не влияет

**Файлы (7):**

- `index.html` +46 −46
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +2 −2
- `sw.js` +1 −1
- `app-ui.js` +1 −0

</details>

<a id="v4.2.0"></a>
## v4.2.0 — 28 сентября 2026

✨ установка приложения: на домашнем экране под меню и в «Настройках» — строка «Установить приложение», если браузер разрешает установку (Chrome, Edge, Android); на iPhone и iPad вместо кнопки подсказка «Поделиться → На экран «Домой»»; в установленном приложении строка скрыта; manifest: ориентация экрана любая вместо только портретной, отдельные иконки под круглую маску Android, иконка 180×180 для iPhone, три скриншота для телефона, ярлыки «Бросок кубиков» и «Персонажи» по долгому нажатию на иконку, в описании 48 билдов и 760 заклинаний вместо 36 и 719

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0ea3654c...e18a9202) · 17 файлов, +267 −76

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e18a9202`](https://github.com/D1MANYCH/dnd-app/commit/e18a9202) v4.2.0: feat(pwa): установка приложения на домашний экран

**Файлы (17):**

- `index.html` +63 −52
- `manifest.json` +46 −11
- `app-settings.js` +54 −0
- `docs/RELEASES.md` +40 −5
- `style.css` +26 −4
- `app-core.js` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +5 −1
- `docs/screenshots/README.md` +3 −0
- `docs/screenshots/m01-character-sheet.webp` +0 −0
- `docs/screenshots/m02-builds-picker.webp` +0 −0
- `docs/screenshots/m04-spells.webp` +0 −0
- `icons/apple-touch-icon.png` +0 −0
- `icons/icon-96.png` +0 −0
- `icons/icon-maskable-192.png` +0 −0
- `icons/icon-maskable-512.png` +0 −0

</details>

<a id="v4.1.0"></a>
## v4.1.0 — 28 сентября 2026

✨ окно «Бросок кубиков» на ПК управляется с клавиатуры: Пробел или Enter бросает выбранную кость, клавиши 1–7 выбирают кость (к4, к6, к8, к10, к12, к20, к100); клавиши не срабатывают при вводе в поле формулы, при открытых настройках и истории бросков; кнопка, на которую перешли клавишей Tab, по Enter и Пробелу нажимается сама; на экранах от 1024px под строкой костей — подсказка «Пробел — бросить · 1–7 — кость»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/810e0bde...0ea3654c) · 7 файлов, +137 −55

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0ea3654c`](https://github.com/D1MANYCH/dnd-app/commit/0ea3654c) v4.1.0: feat(ui): окно «Бросок кубиков» на ПК управляется с клавиатуры: Пробел или Enter бросает выбранную кость, клавиши 1–7 выбирают кость (к4, к6, к8, к10, к12, к20, к100); клавиши не срабатывают при вводе в поле формулы, при открытых настройках и истории бросков; кнопка, на которую перешли клавишей Tab, по Enter и Пробелу нажимается сама; на экранах от 1024px под строкой костей — подсказка «Пробел — бросить · 1–7 — кость»

**Файлы (7):**

- `index.html` +47 −46
- `docs/RELEASES.md` +30 −5
- `app-dice.js` +32 −0
- `data.js` +10 −2
- `style.css` +11 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.0.7"></a>
## v4.0.7 — 28 сентября 2026

🐛 окно «Бросок кубиков» в новом виде: выбранная кость крупно и сама бросает — отдельной кнопки «Бросить» нет; остальные кости одной ровной строкой вместо дуги, подписи «к4…к100», у к4, к8, к10 и к12 новые значки, выбранная отмечена ромбом; режим к20 — строкой «Обычный · Преимущество · Помеха», при преимуществе и помехе за костью видна вторая к20; шапка — ромб и заголовок слева, история, настройки и ✕ справа, «Справка по кубикам» перенесена в настройки; «Формула» — текстом под строкой костей; кнопка «Сбросить результат» убрана; 3D-бросок не менялся

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/607596e0...810e0bde) · 7 файлов, +331 −257

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`810e0bde`](https://github.com/D1MANYCH/dnd-app/commit/810e0bde) v4.0.7: fix(ui): окно «Бросок кубиков» в новом виде: выбранная кость крупно и сама бросает — отдельной кнопки «Бросить» нет; остальные кости одной ровной строкой вместо дуги, подписи «к4…к100», у к4, к8, к10 и к12 новые значки, выбранная отмечена ромбом; режим к20 — строкой «Обычный · Преимущество · Помеха», при преимуществе и помехе за костью видна вторая к20; шапка — ромб и заголовок слева, история, настройки и ✕ справа, «Справка по кубикам» перенесена в настройки; «Формула» — текстом под строкой костей; кнопка «Сбросить результат» убрана; 3D-бросок не менялся

**Файлы (7):**

- `style.css` +165 −144
- `index.html` +72 −84
- `app-dice.js` +46 −19
- `docs/RELEASES.md` +30 −5
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.0.6"></a>
## v4.0.6 — 27 сентября 2026

🐛 каталоги магических предметов и снаряжения снова открываются — с v4.0.1 их скрывало окно размена монет, у которого не закрывался тег; на ПК «Готовые билды», поиск заклинаний и оба каталога — колонка 1120px и список в две колонки, текстовые экраны остались в колонке 680px; фильтр «Редакция» у билдов — «2014 · N» и «2024 · N» вместо выпадающего списка, выбранная подчёркнута, число учитывает класс, роль и поиск

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9f35c29d...607596e0) · 7 файлов, +166 −74

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`607596e0`](https://github.com/D1MANYCH/dnd-app/commit/607596e0) v4.0.6: fix(ui): каталоги магических предметов и снаряжения снова открываются — с v4.0.1 их скрывало окно размена монет, у которого не закрывался тег; на ПК «Готовые билды», поиск заклинаний и оба каталога — колонка 1120px и список в две колонки, текстовые экраны остались в колонке 680px; фильтр «Редакция» у билдов — «2014 · N» и «2024 · N» вместо выпадающего списка, выбранная подчёркнута, число учитывает класс, роль и поиск

**Файлы (7):**

- `index.html` +55 −58
- `style.css` +41 −0
- `docs/RELEASES.md` +30 −5
- `app-builds.js` +22 −6
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v4.0.5"></a>
## v4.0.5 — 26 сентября 2026

🐛 пикеры — плоскими строками с ромбом: в бестиарии SRD и архетипах NPC убраны эмодзи, данные строки текстом через «·», «+ Добавить» — текстом; в выборе оружия ромб цвета оружия (залит у выбранного), «владение» и «Своё» — текстом вместо пилюль; в выборе целей дебаффа — ромб цвета фракции вместо эмодзи, у отмеченной цели залит; в классовом выборе при повышении уровня эмодзи заменён ромбом, после выбора ромб залит

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/855ada75...9f35c29d) · 9 файлов, +214 −152

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9f35c29d`](https://github.com/D1MANYCH/dnd-app/commit/9f35c29d) v4.0.5: fix(ui): пикеры — плоскими строками с ромбом: в бестиарии SRD и архетипах NPC убраны эмодзи, данные строки текстом через «·», «+ Добавить» — текстом; в выборе оружия ромб цвета оружия (залит у выбранного), «владение» и «Своё» — текстом вместо пилюль; в выборе целей дебаффа — ромб цвета фракции вместо эмодзи, у отмеченной цели залит; в классовом выборе при повышении уровня эмодзи заменён ромбом, после выбора ромб залит

**Файлы (9):**

- `style.css` +113 −88
- `index.html` +46 −46
- `docs/RELEASES.md` +32 −5
- `data.js` +10 −2
- `app-party.js` +4 −7
- `CHANGELOG.md` +6 −1
- `app-hp.js` +1 −1
- `class-choices.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.0.4"></a>
## v4.0.4 — 26 сентября 2026

🐛 «Использовать» у заклинаний — подчёркнутым текстом, «Подготовить» — приглушённым текстом вместо залитых чипов; ритуал, бонусы и черты вида, «План» и «Отвязать» у билда — текстом через «·» вместо пилюль; заголовки секций «Мира» — ромб и шрифт с засечками; фильтры журнала — словами без иконок, у строк журнала убраны эмодзи; поиск персонажей плоский в обеих темах; из заголовка окна выбора класса убран эмодзи

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9cd7b7ad...855ada75) · 9 файлов, +170 −119

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`855ada75`](https://github.com/D1MANYCH/dnd-app/commit/855ada75) v4.0.4: fix(ui): «Использовать» у заклинаний — подчёркнутым текстом, «Подготовить» — приглушённым текстом вместо залитых чипов; ритуал, бонусы и черты вида, «План» и «Отвязать» у билда — текстом через «·» вместо пилюль; заголовки секций «Мира» — ромб и шрифт с засечками; фильтры журнала — словами без иконок, у строк журнала убраны эмодзи; поиск персонажей плоский в обеих темах; из заголовка окна выбора класса убран эмодзи

**Файлы (9):**

- `index.html` +55 −55
- `style.css` +62 −48
- `docs/RELEASES.md` +32 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-spells.js` +3 −3
- `app-ui.js` +0 −3
- `class-choices.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.0.3"></a>
## v4.0.3 — 26 сентября 2026

🐛 тосты без эмодзи — тип отмечен цветным ромбом на нейтральной плашке; единое пустое состояние (иконка, заголовок, подсказка, текстовое действие) в журнале, отряде, прихвостнях и заметках; кнопки удаления в строках — SVG-корзина вместо ✕ и 🗑, у заметок — звезда, карандаш, корзина; из заголовка окна повышения характеристик убран эмодзи

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/38b69fa4...9cd7b7ad) · 13 файлов, +177 −90

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9cd7b7ad`](https://github.com/D1MANYCH/dnd-app/commit/9cd7b7ad) v4.0.3: fix(ui): тосты без эмодзи — тип отмечен цветным ромбом на нейтральной плашке; единое пустое состояние (иконка, заголовок, подсказка, текстовое действие) в журнале, отряде, прихвостнях и заметках; кнопки удаления в строках — SVG-корзина вместо ✕ и 🗑, у заметок — звезда, карандаш, корзина; из заголовка окна повышения характеристик убран эмодзи

**Файлы (13):**

- `index.html` +46 −46
- `style.css` +38 −5
- `docs/RELEASES.md` +36 −5
- `app-core.js` +16 −2
- `app-notes.js` +5 −11
- `app-party.js` +8 −8
- `data.js` +10 −2
- `app-ui.js` +6 −4
- `CHANGELOG.md` +6 −1
- `app-asi.js` +3 −3
- `app-inventory.js` +1 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v4.0.2"></a>
## v4.0.2 — 26 сентября 2026

🐛 Короткие формы приведены к одному виду: на телефоне открываются шторкой снизу, на ПК — по центру. Шапка — ромб и заголовок с засечками, у всех окон крестик ✕ в зоне 44px (добавлен в 15 окон, где его не было). Подвал — «Отмена» текстом и одна залитая кнопка: «Сохранить» и «Добавить» больше не красные, красная остаётся только у удаления. Поля в формах плоские с нижней линией в обеих темах. Цели урона и лечения заклинания на «Бое» — плоские строки с ромбом.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6e5a82e0...38b69fa4) · 10 файлов, +536 −286

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`38b69fa4`](https://github.com/D1MANYCH/dnd-app/commit/38b69fa4) v4.0.2: fix(ui): единый вид коротких форм — шторка/центр, крестик 44px, плоские поля

**Файлы (10):**

- `docs/map.md` +174 −173
- `style.css` +244 −50
- `index.html` +56 −46
- `docs/RELEASES.md` +33 −6
- `app-party.js` +9 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-spells.js` +2 −1
- `app-core.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v4.0.1"></a>
## v4.0.1 — 26 сентября 2026

🐛 Вёрстка: окно «Размен монет» на телефоне открывается в пределах экрана — раньше уходило ниже нижнего края; панель журнала сессии получила размытие фона, как у бокового меню, — текст листа сквозь неё больше не проступает; длинные имена в трекере боя переносятся на вторую строку вместо обрезки многоточием; в форме предмета на экранах до 480 px выбор восстановления зарядов стоит отдельной строкой и не обрезается

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d5d738d7...6e5a82e0) · 8 файлов, +470 −110

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`a31b71bc`](https://github.com/D1MANYCH/dnd-app/commit/a31b71bc) chore(tests): матрица снимков shot-matrix.mjs и починка фикстуры аудита тем
- [`6e5a82e0`](https://github.com/D1MANYCH/dnd-app/commit/6e5a82e0) v4.0.1: fix(ui): размен монет, журнал сессии, имена в трекере боя, форма предмета

**Файлы (8):**

- `tests/shot-matrix.mjs` +308 −0
- `index.html` +91 −91
- `docs/RELEASES.md` +33 −5
- `style.css` +16 −8
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `tests/theme-audit-fixture.html` +4 −1
- `sw.js` +1 −1

</details>

<a id="v4.0.0"></a>
## v4.0.0 — 25 сентября 2026

✨ Редакция 2024 открыта для всех: переключатель 2014/2024 на главной задаёт редакцию новых персонажей, уже созданные сохраняют свою; фильтр «Редакция» в списке готовых билдов виден всегда (12 билдов 2024, 36 билдов 2014); в PDF у персонажа 2024 — пометка «Редакция 2024», «Героическое вдохновение», раздел «Происхождение (2024)» (вид, предыстория с прибавками характеристик, черта происхождения, оружие мастерства) и приём мастерства в таблице атак; бейдж «2024» у своего персонажа во вкладке «Партия»; в «Справке» → «Редакция 2024» — перечень того, что поддерживается; в туре по листу — шаг о панели происхождения 2024

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2bb603e9...d5d738d7) · 13 файлов, +175 −114

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`d5d738d7`](https://github.com/D1MANYCH/dnd-app/commit/d5d738d7) v4.0.0: feat(2024): Редакция 2024 открыта для всех

**Файлы (13):**

- `index.html` +59 −49
- `app-pdf.js` +40 −2
- `docs/RELEASES.md` +36 −5
- `app-settings.js` +3 −26
- `tests/headless.js` +4 −14
- `app-builds.js` +4 −9
- `data.js` +10 −2
- `app-help.js` +11 −0
- `CHANGELOG.md` +6 −1
- `style.css` +0 −3
- `app-core.js` +0 −2
- `sw.js` +1 −1
- `app-party.js` +1 −0

</details>

<a id="v3.111.0"></a>
## v3.111.0 — 25 сентября 2026

✨ Билды 2024: 12 готовых билдов по «Книге игрока 2024», по одному на класс (Чемпион, Путь берсерка, Вор, Мастер открытой ладони, Домен жизни, Клятва преданности, Круг луны, Охотник, Воплотитель, Драконья кровь, Покровитель Исчадие, Коллегия знаний) — вид и предыстория 2024, +2/+1 к характеристикам от предыстории, выборы вида, мастерство оружия, заклинания 1 уровня по таблице подготовки, план 1–20 с чертами и эпическим даром на 19 уровне; в «Готовых билдах» фильтр «Редакция» (при включённой бете 2024, по умолчанию — редакция на главной); билд создаёт персонажа своей редакции, 36 прежних билдов остаются в 2014; «Драконья устойчивость» чародея в 2024 действует с 3 уровня (+3 хита, далее +1 за уровень, КД 10 + ЛОВ + ХАР)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6b1e0289...2bb603e9) · 11 файлов, +1455 −102

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2bb603e9`](https://github.com/D1MANYCH/dnd-app/commit/2bb603e9) v3.111.0: feat(2024): Билды 2024 — 12 готовых билдов, по одному на класс

**Файлы (11):**

- `character-builds.js` +538 −0
- `build-notes-data.js` +469 −0
- `tests/headless.js` +168 −11
- `dev-verify-builds.js` +116 −22
- `index.html` +53 −46
- `app-builds.js` +57 −12
- `docs/RELEASES.md` +34 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `rules.js` +3 −2
- `sw.js` +1 −1

</details>

<a id="v3.110.0"></a>
## v3.110.0 — 25 сентября 2026

✨ Мультикласс 2024: требования — 13 в основной характеристике нового и каждого текущего класса по «Книге игрока 2024»; владения при мультиклассе по описаниям классов — воин, паладин и следопыт получают только воинское оружие (без простого), друид — лёгкие доспехи и щиты без средних, колдун — только лёгкие доспехи, монах — ничего; при импорте персонажа с подклассом не из его редакции показывается предупреждение; эпический дар на 19 уровне проверен у всех 12 классов 2024

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/94f2e690...6b1e0289) · 9 файлов, +253 −56

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6b1e0289`](https://github.com/D1MANYCH/dnd-app/commit/6b1e0289) v3.110.0: feat(2024): Мультикласс 2024 — требования по характеристикам и владения

**Файлы (9):**

- `tests/headless.js` +96 −0
- `index.html` +46 −46
- `docs/RELEASES.md` +32 −5
- `data-2024.js` +32 −1
- `app-io.js` +20 −0
- `data.js` +10 −2
- `rules.js` +10 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.109.0"></a>
## v3.109.0 — 25 сентября 2026

✨ Классы 2024 — Колдун и Бард: умения всех 20 уровней по таблицам «Книги игрока 2024», по 4 подкласса на 3 уровне (Покровитель Архифея, Покровитель Небожитель, Покровитель Исчадие, Покровитель Великий Древний; Коллегия танца, Коллегия гламура, Коллегия знаний, Коллегия доблести); у колдуна «Таинственные воззвания» с 1 уровня — 1/3/5/6/7/8/9/10 на 1/2/5/7/9/12/15/18 уровне из 28, договоры клинка, цепи и гримуара стали воззваниями, требования воззваний показаны в списке выбора; «Магическая хитрость» раз до долгого отдыха со 2 уровня, «Связь с покровителем» с 9, «Таинственный арканум» на 11/13/15/17; у барда «Вдохновение барда» по модификатору Харизмы (с 5 уровня восстанавливается и коротким отдыхом), «Компетентность» в 2 навыках на 2 уровне и ещё в 2 на 9, владение только простым оружием; заклинания покровителей на 3/5/7/9 уровне, счётчики «Шаги фей», «Лечащий свет», «Удача темнейшего», «Мантия величия» и другие; КД без доспехов и щита у Коллегии танца = 10 + ЛОВ + ХАР

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/83fbee8b...94f2e690) · 9 файлов, +539 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`94f2e690`](https://github.com/D1MANYCH/dnd-app/commit/94f2e690) v3.109.0: feat(2024): Классы 2024 — Колдун и Бард: умения всех 20 уровней по таблицам «Книги игрока 2024», по 4 подкласса на 3 уровне (Покровитель Архифея, Покровитель Небожитель, Покровитель Исчадие, Покровитель Великий Древний; Коллегия танца, Коллегия гламура, Коллегия знаний, Коллегия доблести); у колдуна «Таинственные воззвания» с 1 уровня — 1/3/5/6/7/8/9/10 на 1/2/5/7/9/12/15/18 уровне из 28, договоры клинка, цепи и гримуара стали воззваниями, требования воззваний показаны в списке выбора; «Магическая хитрость» раз до долгого отдыха со 2 уровня, «Связь с покровителем» с 9, «Таинственный арканум» на 11/13/15/17; у барда «Вдохновение барда» по модификатору Харизмы (с 5 уровня восстанавливается и коротким отдыхом), «Компетентность» в 2 навыках на 2 уровне и ещё в 2 на 9, владение только простым оружием; заклинания покровителей на 3/5/7/9 уровне, счётчики «Шаги фей», «Лечащий свет», «Удача темнейшего», «Мантия величия» и другие; КД без доспехов и щита у Коллегии танца = 10 + ЛОВ + ХАР

**Файлы (9):**

- `data-2024.js` +303 −6
- `tests/headless.js` +131 −4
- `index.html` +46 −46
- `docs/RELEASES.md` +32 −5
- `data.js` +10 −2
- `rules.js` +9 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `class-choices.js` +1 −0

</details>

<a id="v3.108.0"></a>
## v3.108.0 — 25 сентября 2026

✨ Классы 2024 — Волшебник и Чародей: умения всех 20 уровней по таблицам «Книги игрока 2024», по 4 подкласса на 3 уровне (Оградитель, Прорицатель, Воплотитель, Иллюзионист; Аберрантный разум, Заводная душа, Драконья кровь, Дикая магия); у волшебника «Магическое восстановление» раз до долгого отдыха (ячейки суммой кругов до половины уровня, не выше 5-го), «Учёный» — компетентность в одном из 6 навыков на 2 уровне, «Запоминание заклинания» на 5; у чародея «Врождённое чародейство» 2 раза до долгого отдыха с 1 уровня, «Очки чародейства» по уровню чародея с 2, «Метамагия» с 2 уровня — 2/4/6 варианта на 2/10/17 уровне из 10, «Восстановление магии» с 5; у Аберрантного разума, Заводной души и Драконьей крови заклинания подкласса на 3/5/7/9 уровне, у Драконьей крови выбор «Родства со стихией» на 6; КД без доспехов «Драконьей устойчивости» 2024 = 10 + ЛОВ + ХАР (в 2014 — 13 + ЛОВ)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/987d8161...83fbee8b) · 8 файлов, +497 −67

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`83fbee8b`](https://github.com/D1MANYCH/dnd-app/commit/83fbee8b) v3.108.0: feat(2024): Классы 2024 — Волшебник и Чародей: умения всех 20 уровней по таблицам «Книги игрока 2024», по 4 подкласса на 3 уровне (Оградитель, Прорицатель, Воплотитель, Иллюзионист; Аберрантный разум, Заводная душа, Драконья кровь, Дикая магия); у волшебника «Магическое восстановление» раз до долгого отдыха (ячейки суммой кругов до половины уровня, не выше 5-го), «Учёный» — компетентность в одном из 6 навыков на 2 уровне, «Запоминание заклинания» на 5; у чародея «Врождённое чародейство» 2 раза до долгого отдыха с 1 уровня, «Очки чародейства» по уровню чародея с 2, «Метамагия» с 2 уровня — 2/4/6 варианта на 2/10/17 уровне из 10, «Восстановление магии» с 5; у Аберрантного разума, Заводной души и Драконьей крови заклинания подкласса на 3/5/7/9 уровне, у Драконьей крови выбор «Родства со стихией» на 6; КД без доспехов «Драконьей устойчивости» 2024 = 10 + ЛОВ + ХАР (в 2014 — 13 + ЛОВ)

**Файлы (8):**

- `data-2024.js` +271 −5
- `tests/headless.js` +124 −4
- `index.html` +46 −46
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `rules.js` +8 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.107.0"></a>
## v3.107.0 — 25 сентября 2026

✨ Классы 2024 — Друид и Следопыт: умения всех 20 уровней по таблицам «Книги игрока 2024», по 4 подкласса на 3 уровне (Круг земли, Круг луны, Круг моря, Круг звёзд; Повелитель зверей, Фейский странник, Сумрачный охотник, Охотник) с заклинаниями подкласса; у друида «Первобытный порядок» на 1 уровне, «Дикий облик» 2/3/4 на 2/6/17 уровне (1 использование восстанавливается на коротком отдыхе, все — на долгом), «Дикое возрождение» с 5, «Стихийная ярость» на 7; у Круга земли выбор типа земли и два счётчика «Естественного восстановления», у Круга звёзд счётчики «Звёздная карта» и «Космическое знамение»; у следопыта «Избранный враг» (бесплатная «Метка охотника») 2→6 раз по таблице, 2 оружейных приёма, стиль боя с «Друидическим воином», «Компетентность» в 1 навыке на 2 уровне и ещё в 2 на 9, «Неутомимость» и «Покров природы» по модификатору Мудрости, кость «Метки охотника» к10 на 20 уровне; у Охотника выбор «Добычи охотника» и оборонительной тактики, у Повелителя зверей — первобытного спутника

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/dc121c03...987d8161) · 7 файлов, +561 −62

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`987d8161`](https://github.com/D1MANYCH/dnd-app/commit/987d8161) v3.107.0: feat(2024): классы 2024 — Друид и Следопыт: умения всех 20 уровней по таблицам «Книги игрока 2024», по 4 подкласса на 3 уровне (Круг земли, Круг луны, Круг моря, Круг звёзд; Повелитель зверей, Фейский странник, Сумрачный охотник, Охотник) с заклинаниями подкласса; у друида «Первобытный порядок» на 1 уровне, «Дикий облик» 2/3/4 на 2/6/17 уровне (1 использование восстанавливается на коротком отдыхе, все — на долгом), «Дикое возрождение» с 5, «Стихийная ярость» на 7; у Круга земли выбор типа земли и два счётчика «Естественного восстановления», у Круга звёзд счётчики «Звёздная карта» и «Космическое знамение»; у следопыта «Избранный враг» (бесплатная «Метка охотника») 2→6 раз по таблице, 2 оружейных приёма, стиль боя с «Друидическим воином», «Компетентность» в 1 навыке на 2 уровне и ещё в 2 на 9, «Неутомимость» и «Покров природы» по модификатору Мудрости, кость «Метки охотника» к10 на 20 уровне; у Охотника выбор «Добычи охотника» и оборонительной тактики, у Повелителя зверей — первобытного спутника

**Файлы (7):**

- `data-2024.js` +341 −6
- `tests/headless.js` +127 −1
- `index.html` +46 −46
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.106.0"></a>
## v3.106.0 — 25 сентября 2026

✨ Классы 2024 — Жрец и Паладин: умения всех 20 уровней по таблицам «Книги игрока 2024», по 4 подкласса на 3 уровне (Домен жизни, Домен света, Домен обмана, Домен войны; Клятва преданности, Клятва славы, Клятва древних, Клятва возмездия) с заклинаниями подкласса; у жреца «Божественный порядок» на 1 уровне, «Божественный канал» 2/3/4 на 2/6/18 уровне, «Благословенные удары» на 7, «Божественное вмешательство» с 10; у паладина «Наложение рук» 5 × уровень, 2 оружейных приёма, стиль боя с «Благословенным воином», «Божественный канал» 2/3 на 3/11 уровне, бесплатные «Удар паладина» и «Верный скакун» раз до долгого отдыха; канал восстанавливает 1 использование на коротком отдыхе, все — на долгом; счётчики «Боевой священник», «Защищающая вспышка» (с 6 уровня восстанавливается и коротким отдыхом), «Корона света», «Славная защита», «Бессмертный страж» и умения клятв 20 уровня

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4327effc...dc121c03) · 8 файлов, +569 −64

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`dc121c03`](https://github.com/D1MANYCH/dnd-app/commit/dc121c03) v3.106.0: feat(2024): классы 2024 — Жрец и Паладин: умения всех 20 уровней по таблицам «Книги игрока 2024», по 4 подкласса на 3 уровне (Домен жизни, Домен света, Домен обмана, Домен войны; Клятва преданности, Клятва славы, Клятва древних, Клятва возмездия) с заклинаниями подкласса; у жреца «Божественный порядок» на 1 уровне, «Божественный канал» 2/3/4 на 2/6/18 уровне, «Благословенные удары» на 7, «Божественное вмешательство» с 10; у паладина «Наложение рук» 5 × уровень, 2 оружейных приёма, стиль боя с «Благословенным воином», «Божественный канал» 2/3 на 3/11 уровне, бесплатные «Удар паладина» и «Верный скакун» раз до долгого отдыха; канал восстанавливает 1 использование на коротком отдыхе, все — на долгом; счётчики «Боевой священник», «Защищающая вспышка» (с 6 уровня восстанавливается и коротким отдыхом), «Корона света», «Славная защита», «Бессмертный страж» и умения клятв 20 уровня

**Файлы (8):**

- `data-2024.js` +355 −6
- `tests/headless.js` +118 −1
- `index.html` +46 −46
- `docs/RELEASES.md` +30 −6
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-ui.js` +3 −1
- `sw.js` +1 −1

</details>

<a id="v3.105.0"></a>
## v3.105.0 — 25 сентября 2026

✨ Классы 2024 — Плут и Монах: умения всех 20 уровней по таблицам «Книги игрока 2024», по 4 подкласса на 3 уровне (Вор, Убийца, Мистический ловкач, Душеклинок; Мастер милосердия, Мастер тени, Мастер стихий, Мастер открытой ладони); у плута увеличение характеристик на 4, 8, 10, 12 и 16 уровнях, эпический дар на 19, «Удача» на 20, 2 оружейных приёма, владение воинским оружием с фехтовальным или лёгким свойством, навыки без Выступления; у монаха «Очки духа» по уровню с 2 уровня (восстанавливаются после короткого отдыха), «Необычный метаболизм» раз до долгого отдыха, воинское оружие со свойством лёгкое; кости психической энергии Душеклинка к6→к12

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/92b9c42d...4327effc) · 7 файлов, +361 −72

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`dc7c6d6e`](https://github.com/D1MANYCH/dnd-app/commit/dc7c6d6e) chore(docs): v3.104.14 — формулировка записи о ритуалах и костях хитов в истории изменений
- [`4327effc`](https://github.com/D1MANYCH/dnd-app/commit/4327effc) v3.105.0: feat(2024): классы 2024 — Плут и Монах: умения всех 20 уровней по таблицам «Книги игрока 2024», по 4 подкласса на 3 уровне (Вор, Убийца, Мистический ловкач, Душеклинок; Мастер милосердия, Мастер тени, Мастер стихий, Мастер открытой ладони); у плута увеличение характеристик на 4, 8, 10, 12 и 16 уровнях, эпический дар на 19, «Удача» на 20, 2 оружейных приёма, владение воинским оружием с фехтовальным или лёгким свойством, навыки без Выступления; у монаха «Очки духа» по уровню с 2 уровня (восстанавливаются после короткого отдыха), «Необычный метаболизм» раз до долгого отдыха, воинское оружие со свойством лёгкое; кости психической энергии Душеклинка к6→к12

**Файлы (7):**

- `data-2024.js` +171 −12
- `index.html` +46 −46
- `tests/headless.js` +90 −1
- `docs/RELEASES.md` +34 −6
- `data.js` +12 −4
- `CHANGELOG.md` +7 −2
- `sw.js` +1 −1

</details>

<a id="v3.104.14"></a>
## v3.104.14 — 24 сентября 2026

🐛 ритуал накладывается на 10 минут дольше обычного (заклинание на 1 действие — 10 минут, на 1 минуту — 11, на 10 минут — 20, на 1 час — 70); колдун с «Договором цепи» (редакция 2014) может накладывать «Поиск фамильяра» как ритуал; на коротком отдыхе персонаж с несколькими классами выбирает, какие кости хитов тратить: у каждого размера (к10, к8, к6…) свой счётчик, потратить больше оставшихся нельзя

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ba10975f...92b9c42d) · 11 файлов, +188 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`92b9c42d`](https://github.com/D1MANYCH/dnd-app/commit/92b9c42d) v3.104.14: fix(rules): ритуал длится время накладывания + 10 минут (заклинание на 1 действие — 10 мин, на 1 минуту — 11, на 10 минут — 20, на 1 час — 70); колдун 2014 с «Договором цепи» может сотворить «Поиск фамильяра» ритуалом; на коротком отдыхе у мультикласса кости хитов выбираются по размеру — отдельный счётчик для к10, к8, к6 и т. д., больше оставшихся не выбрать

**Файлы (11):**

- `index.html` +48 −47
- `app-hp.js` +37 −3
- `docs/RELEASES.md` +34 −5
- `rules.js` +20 −1
- `app-spells.js` +10 −6
- `tests/rules-cases.js` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `tests/headless.js` +7 −0
- `sw.js` +1 −1
- `app-core.js` +1 −0

</details>

<a id="v3.104.13"></a>
## v3.104.13 — 24 сентября 2026

🐛 откат уровня возвращает только уровень, классы, характеристики, черты, выборы и максимум хитов — инвентарь, монеты, заметки, журнал, текущие хиты и потраченные ячейки остаются; лечащие заклинания в бою предлагают выбрать цели — себя и участников с хитами, можно несколько; урон заклинания в бою наносится нескольким целям, при спасброске с половиной у каждой цели свой исход — провал или успех; поле «Уровень» на листе сохраняет значение и пересчитывает максимум хитов; подтверждение импорта — кнопка «Импортировать» вместо «Удалить», полная замена — «Заменить всё»; строка блокировки листа переносится на ширине 375px, «Изменить основу» не обрезается

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ff75c882...ba10975f) · 12 файлов, +353 −94

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ba10975f`](https://github.com/D1MANYCH/dnd-app/commit/ba10975f) v3.104.13: fix(ui): откат уровня возвращает только уровень, классы, характеристики, черты, выборы и максимум хитов — инвентарь, монеты, заметки, журнал, текущие хиты и потраченные ячейки остаются; лечащие заклинания в бою предлагают выбрать цели — себя и участников с хитами, можно несколько; урон заклинания в бою наносится нескольким целям, при спасброске с половиной у каждой цели свой исход — провал или успех; поле «Уровень» на листе сохраняет значение и пересчитывает максимум хитов; подтверждение импорта — кнопка «Импортировать» вместо «Удалить», полная замена — «Заменить всё»; строка блокировки листа переносится на ширине 375px, «Изменить основу» не обрезается

**Файлы (12):**

- `app-party.js` +158 −17
- `index.html` +47 −47
- `tests/headless.js` +44 −0
- `docs/RELEASES.md` +35 −5
- `app-hp.js` +11 −14
- `rules.js` +23 −0
- `data.js` +10 −2
- `app-spells.js` +8 −2
- `style.css` +7 −2
- `CHANGELOG.md` +6 −1
- `app-io.js` +3 −3
- `sw.js` +1 −1

</details>

<a id="v3.104.12"></a>
## v3.104.12 — 24 сентября 2026

🐛 редакция 2024 по книге — длинный отдых возвращает все кости хитов и снимает 1 степень истощения без условия «ел и пил» (флажок еды в 2024 не показывается); «Боевой заклинатель» 2024 даёт преимущество на концентрацию, СЛ концентрации не выше 30; «Мастер на все руки» и «Выдающийся атлет» в 2024 не дают бонус к инициативе; «Нанесение ран» PH24 — спасбросок ТЕЛ, половина при успехе; «Божественное оружие» PH24 — +1к8 за каждый уровень ячейки выше 2-го; «Сглаз» PH24 — 4 часа на ячейке 2 уровня; эльф — «Обострённые чувства»; «Дар стойкости» +40 к максимуму хитов; текст черты «Использование двух оружий» по книге; снятие бонуса предыстории возвращает характеристику к исходному значению, если бонус упёрся в 20

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ed850d37...ff75c882) · 14 файлов, +220 −79

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ff75c882`](https://github.com/D1MANYCH/dnd-app/commit/ff75c882) v3.104.12: fix(2024): редакция 2024 по книге — длинный отдых возвращает все кости хитов и снимает 1 степень истощения без условия «ел и пил» (флажок еды в 2024 не показывается); «Боевой заклинатель» 2024 даёт преимущество на концентрацию, СЛ концентрации не выше 30; «Мастер на все руки» и «Выдающийся атлет» в 2024 не дают бонус к инициативе; «Нанесение ран» PH24 — спасбросок ТЕЛ, половина при успехе; «Божественное оружие» PH24 — +1к8 за каждый уровень ячейки выше 2-го; «Сглаз» PH24 — 4 часа на ячейке 2 уровня; эльф — «Обострённые чувства»; «Дар стойкости» +40 к максимуму хитов; текст черты «Использование двух оружий» по книге; снятие бонуса предыстории возвращает характеристику к исходному значению, если бонус упёрся в 20

**Файлы (14):**

- `index.html` +46 −46
- `docs/RELEASES.md` +37 −5
- `tests/headless.js` +33 −1
- `tests/rules-cases.js` +30 −0
- `app-combat.js` +24 −4
- `rules.js` +12 −5
- `data.js` +11 −2
- `spell-effects.js` +7 −2
- `app-hp.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-asi.js` +3 −3
- `spells.js` +3 −3
- `data-2024.js` +3 −2
- `sw.js` +1 −1

</details>

<a id="v3.104.11"></a>
## v3.104.11 — 24 сентября 2026

🐛 готовые билды и предметы по книгам — все 36 билдов укладываются в 27 очков покупки (11 билдов было 29–31); прибавки характеристик в плане развития считаются от значения с расовым бонусом, перелёт за 20 уходит во вторую ключевую характеристику, подписи «было→стало» исправлены; чародеи без «Указания» («Луч холода», «Защита от оружия»), следопыт — «Град шипов» вместо «Волны грома», Мистический рыцарь — 2 заговора и 3 заклинания без «Громовой кары», жрец бури — «Чудотворство» вместо «Удара грома», друиды — 2 заговора на 1 уровне; персонаж из билда начинает с полными ХП с учётом расового бонуса ТЕЛ и холмового дварфа; Медальон защиты от яда без настройки; Жезл хранителя договора восстанавливает ячейку действием раз до длинного отдыха; Жезл бдительности — преимущество на Внимательность и инициативу; посохи леса, силы и магов — +2 к атакам заклинаниями, не к Сл; Эльфийская кольчуга — кольчужная рубаха +1 КД; молодой синий дракон — рытьё 20 фт; Specter назван «Спектр»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0a53b519...ed850d37) · 11 файлов, +341 −234

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ed850d37`](https://github.com/D1MANYCH/dnd-app/commit/ed850d37) v3.104.11: fix(builds): готовые билды и предметы по книгам — все 36 билдов укладываются в 27 очков покупки (11 билдов было 29–31); прибавки характеристик в плане развития считаются от значения с расовым бонусом, перелёт за 20 уходит во вторую ключевую характеристику, подписи «было→стало» исправлены; чародеи без «Указания» («Луч холода», «Защита от оружия»), следопыт — «Град шипов» вместо «Волны грома», Мистический рыцарь — 2 заговора и 3 заклинания без «Громовой кары», жрец бури — «Чудотворство» вместо «Удара грома», друиды — 2 заговора на 1 уровне; персонаж из билда начинает с полными ХП с учётом расового бонуса ТЕЛ и холмового дварфа; Медальон защиты от яда без настройки; Жезл хранителя договора восстанавливает ячейку действием раз до длинного отдыха; Жезл бдительности — преимущество на Внимательность и инициативу; посохи леса, силы и магов — +2 к атакам заклинаниями, не к Сл; Эльфийская кольчуга — кольчужная рубаха +1 КД; молодой синий дракон — рытьё 20 фт; Specter назван «Спектр»

**Файлы (11):**

- `character-builds.js` +163 −163
- `index.html` +46 −46
- `tests/headless.js` +49 −0
- `docs/RELEASES.md` +34 −5
- `magic-items.js` +9 −9
- `dev-verify-builds.js` +10 −5
- `data.js` +10 −2
- `app-builds.js` +11 −0
- `CHANGELOG.md` +6 −1
- `monsters-srd.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.104.10"></a>
## v3.104.10 — 24 сентября 2026

🐛 заклинания и эффекты по книгам — «Направленный снаряд» с броском атаки; «Цепкая лоза» PH14 без урона, PH24 — атака 4к8 без апкаста урона; апкаст «Призыва заграждения», Гневной, Громовой, Ослепляющей, Оглушающей кары и «Голода Хадара» только в PH24, «Призыв заграждения» PH24 — 5к8 силовым полем; «Демиплан» — только соматический компонент, 1 час без концентрации, «Божественное благоволение» PH24 — без концентрации; «Воспламеняющая туча» — концентрация до 1 минуты; «Распад» — апкаст +3к6; школы: «Предосторожность» PH14 — воплощение, «Находчивость» PH14 — преобразование, PH24 — очарование; «Неудержимая пляска Отто» — без чародея; «Оживление вещей» — полная таблица размеров; «Паутина» опутывает, «Полёт» по окончании — падение; материальные компоненты по книге (расходуются ли, перо колибри у «Предвидения», самоцвет у «Планарных уз»); «Открывание» — только вербальный, «Слово Силы: исцеление» PH14 — В, С; карточка «Зеркальное изображение» — к20: 6+/8+/11+ при 3/2/1 копиях, в PH24 — к6 за копию; «Падение пёрышком» без апкаста, «Охранные руны» +1к8 за уровень, «Подчинение чудовища» — 8 часов на 9-м уровне, «Слабоумие» PH14 — 4к6 психического, «Врата» и «Движение почвы» без испытаний; дистанции «Цунами», «Древесного пути», «Порыва ветра» и стоимость компонентов «Проекции» и «Великолепного особняка»; расширенные списки заклинаний «Котла Таши» внесены полностью — 58 пар класс–заклинание в PH14; призывы PH24 — эффект 10 минут (у «Призыва небожителя» — 1 час)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8012e6b6...0a53b519) · 8 файлов, +362 −187

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0a53b519`](https://github.com/D1MANYCH/dnd-app/commit/0a53b519) v3.104.10: fix(spells): заклинания и эффекты по книгам — «Направленный снаряд» с броском атаки; «Цепкая лоза» PH14 без урона, PH24 — атака 4к8 без апкаста урона; апкаст «Призыва заграждения», Гневной, Громовой, Ослепляющей, Оглушающей кары и «Голода Хадара» только в PH24, «Призыв заграждения» PH24 — 5к8 силовым полем; «Демиплан» — только соматический компонент, 1 час без концентрации, «Божественное благоволение» PH24 — без концентрации; «Воспламеняющая туча» — концентрация до 1 минуты; «Распад» — апкаст +3к6; школы: «Предосторожность» PH14 — воплощение, «Находчивость» PH14 — преобразование, PH24 — очарование; «Неудержимая пляска Отто» — без чародея; «Оживление вещей» — полная таблица размеров; «Паутина» опутывает, «Полёт» по окончании — падение; материальные компоненты по книге (расходуются ли, перо колибри у «Предвидения», самоцвет у «Планарных уз»); «Открывание» — только вербальный, «Слово Силы: исцеление» PH14 — В, С; карточка «Зеркальное изображение» — к20: 6+/8+/11+ при 3/2/1 копиях, в PH24 — к6 за копию; «Падение пёрышком» без апкаста, «Охранные руны» +1к8 за уровень, «Подчинение чудовища» — 8 часов на 9-м уровне, «Слабоумие» PH14 — 4к6 психического, «Врата» и «Движение почвы» без испытаний; дистанции «Цунами», «Древесного пути», «Порыва ветра» и стоимость компонентов «Проекции» и «Великолепного особняка»; расширенные списки заклинаний «Котла Таши» внесены полностью — 58 пар класс–заклинание в PH14; призывы PH24 — эффект 10 минут (у «Призыва небожителя» — 1 час)

**Файлы (8):**

- `spells.js` +161 −105
- `index.html` +46 −46
- `tests/headless.js` +66 −1
- `spell-effects.js` +40 −25
- `docs/RELEASES.md` +31 −5
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.104.9"></a>
## v3.104.9 — 24 сентября 2026

🐛 раса и подклассы TCE по книгам — человек: обычный получает +1 ко всем характеристикам без черты, новая раса «Человек (вариант)» — +1 к двум характеристикам на выбор, навык и черта (в 2024 черта у человека остаётся); драконорождённый: оружие дыхания 2к6 → 5к6 на 1/6/11/16 ур., конус 15 фт или линия 5×30 фт, 1 раз до отдыха; эльф — владение Внимательностью; у холмового дварфа убрано преимущество на спасброски Мудрости; каменный гном — «Знания ремесленника» (×2 БМ к Истории о магических, алхимических и технологических предметах) и «Жестянщик»; голиаф — Атлетика, «Мощное телосложение», «Рождённый в горах»; окаменение без автокрита вблизи; короткий отдых в глоссарии — кости хитов тратятся, возвращаются на длинном; умения подклассов «Котла Таши» по книге: Фантом, Путь дикой магии, Круг спор, Круг звёзд, Круг пламени, Договор с Гением, Клятва смотрителя, Фейский странник

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/59761b4c...8012e6b6) · 8 файлов, +195 −110

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`8012e6b6`](https://github.com/D1MANYCH/dnd-app/commit/8012e6b6) v3.104.9: fix(races): раса и подклассы TCE по книгам — человек: обычный получает +1 ко всем характеристикам без черты, новая раса «Человек (вариант)» — +1 к двум характеристикам на выбор, навык и черта (в 2024 черта у человека остаётся); драконорождённый: оружие дыхания 2к6 → 5к6 на 1/6/11/16 ур., конус 15 фт или линия 5×30 фт, 1 раз до отдыха; эльф — владение Внимательностью; у холмового дварфа убрано преимущество на спасброски Мудрости; каменный гном — «Знания ремесленника» (×2 БМ к Истории о магических, алхимических и технологических предметах) и «Жестянщик»; голиаф — Атлетика, «Мощное телосложение», «Рождённый в горах»; окаменение без автокрита вблизи; короткий отдых в глоссарии — кости хитов тратятся, возвращаются на длинном; умения подклассов «Котла Таши» по книге: Фантом, Путь дикой магии, Круг спор, Круг звёзд, Круг пламени, Договор с Гением, Клятва смотрителя, Фейский странник

**Файлы (8):**

- `data.js` +57 −43
- `index.html` +47 −46
- `tests/headless.js` +36 −2
- `docs/RELEASES.md` +31 −5
- `app-combat.js` +16 −11
- `CHANGELOG.md` +6 −1
- `glossary-data.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.104.8"></a>
## v3.104.8 — 23 сентября 2026

🐛 контент классов PHB 2014 — воин: на 17 ур. Всплеск действий (2) и Упорный (3), на 20 — четыре атаки; варвар: бонус ярости +4 с 16 ур., на 17 — Сильный критический удар (3 кости) и 6 яростей; заглушки «Особенность школы/домена/круга/коллегии/клятвы/происхождения/пути» остались только на уровнях умений подкласса; избранный враг 1/2/3 на 1/6/14 ур., местность — 1/2/3 на 1/6/10; тексты по книге: Божественная кара (до 5к8, +1к8 нежити и исчадиям) и Улучшенная кара, Божественное чувство (60 фт, до конца следующего хода), Непреклонная ярость (СЛ 10, +5 за повтор), Мастерство заклинателя без лимита, Фирменное заклинание после короткого отдыха, Дикий облик действием (Круг луны — бонусным), Контрочарование действием, приёмы и кости Мастера боевых искусств, Исчадие (Благословение и Удача Темнейшего, Бросок сквозь ад), Домен света (Улучшенная вспышка, Корона света), Святой нимб, Клятва древних (Гнев природы, Древний чемпион), Неумолимый мститель, Тропами земли, Умиротворение, Дикая магия (Поток хаоса, Подчинение удачи ±1к4); «Цепи Карцери» без лимита в день, «Потусторонний прыжок» с 9 ур.; у колдуна 3 ур. убрана лишняя строка про 2 ячейки; скорость монаха в футах; навыки волшебника, друида и следопыта по книге; Ученик войны — только ремесленные инструменты; новые ресурсы «Упорный» воина и «Божественный канал» паладина; «Магическое» и «Естественное восстановление» (Круг земли) восстанавливают ячейки кнопками — до ½ уровня класса, не выше 5-го; счётчик известных заклинаний и заговоров по таблицам 2014 (бард, чародей, колдун, следопыт; заговоры всех заклинателей), арканум колдуна в лимит не входит; термины глоссария совпадают с названиями умений (Компетентность, Скрытая атака, Всплеск действий, Вдохновение барда, Ци)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1f1b89b4...59761b4c) · 12 файлов, +359 −152

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`59761b4c`](https://github.com/D1MANYCH/dnd-app/commit/59761b4c) v3.104.8: fix(classes): контент классов PHB 2014 — воин: на 17 ур. Всплеск действий (2) и Упорный (3), на 20 — четыре атаки; варвар: бонус ярости +4 с 16 ур., на 17 — Сильный критический удар (3 кости) и 6 яростей; заглушки «Особенность школы/домена/круга/коллегии/клятвы/происхождения/пути» остались только на уровнях умений подкласса; избранный враг 1/2/3 на 1/6/14 ур., местность — 1/2/3 на 1/6/10; тексты по книге: Божественная кара (до 5к8, +1к8 нежити и исчадиям) и Улучшенная кара, Божественное чувство (60 фт, до конца следующего хода), Непреклонная ярость (СЛ 10, +5 за повтор), Мастерство заклинателя без лимита, Фирменное заклинание после короткого отдыха, Дикий облик действием (Круг луны — бонусным), Контрочарование действием, приёмы и кости Мастера боевых искусств, Исчадие (Благословение и Удача Темнейшего, Бросок сквозь ад), Домен света (Улучшенная вспышка, Корона света), Святой нимб, Клятва древних (Гнев природы, Древний чемпион), Неумолимый мститель, Тропами земли, Умиротворение, Дикая магия (Поток хаоса, Подчинение удачи ±1к4); «Цепи Карцери» без лимита в день, «Потусторонний прыжок» с 9 ур.; у колдуна 3 ур. убрана лишняя строка про 2 ячейки; скорость монаха в футах; навыки волшебника, друида и следопыта по книге; Ученик войны — только ремесленные инструменты; новые ресурсы «Упорный» воина и «Божественный канал» паладина; «Магическое» и «Естественное восстановление» (Круг земли) восстанавливают ячейки кнопками — до ½ уровня класса, не выше 5-го; счётчик известных заклинаний и заговоров по таблицам 2014 (бард, чародей, колдун, следопыт; заговоры всех заклинателей), арканум колдуна в лимит не входит; термины глоссария совпадают с названиями умений (Компетентность, Скрытая атака, Всплеск действий, Вдохновение барда, Ци)

**Файлы (12):**

- `data.js` +82 −82
- `index.html` +46 −46
- `tests/headless.js` +70 −1
- `app-spells.js` +51 −6
- `app-ui.js` +48 −0
- `docs/RELEASES.md` +35 −5
- `glossary-data.js` +6 −6
- `subclass-choices-data.js` +10 −0
- `CHANGELOG.md` +6 −1
- `class-choices.js` +3 −3
- `app-combat.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.104.7"></a>
## v3.104.7 — 23 сентября 2026

🐛 КД и бой — тяжёлый доспех не учитывает ЛОВ (латы при ЛОВ 8 — КД 18); боевой стиль «Защита» даёт +1 КД в доспехе (в 2024 — черта «Оборона»); «Драконья устойчивость» чародея — КД 13 + ЛОВ; без доспехов берётся лучший способ КД (варвар, монах, драконья чешуя, «Доспех мага»), а не первый; «Внимательный» +5 к пассивной Внимательности; «Выдающийся атлет» Чемпиона — половина БМ с округлением вверх к проверкам СИЛ, ЛОВ и ТЕЛ без владения и к инициативе, с «Мастером на все руки» не складывается; проверки характеристик учитывают оба умения; поле «Бонус атаки» оружия стало «Магический бонус» (−3…+3) — идёт к атаке и урону; урон оружия считает любую формулу («1к8+2к6»), после критического попадания кости урона удваиваются; фехтовальное оружие берёт лучшую из СИЛ и ЛОВ; атака второй рукой без стиля сохраняет отрицательный модификатор; тяжёлый доспех при СИЛ ниже требования снижает скорость в шапке на 10 фт (кроме дварфа), Скрытность в нём — с подсказкой помехи; щит при двуручном оружии в руках — предупреждение; настроиться больше чем на 3 предмета нельзя; размен монет считается в медных (30 ММ → 3 СМ); индикатор нагрузки показывает только слоты; формула кубиков: больше 50 кубиков, «0к6» и грань больше 1000 — ошибка, своя формула может дать итог ниже 1, урон и лечение — не ниже 0

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1a4e80dd...1f1b89b4) · 13 файлов, +412 −232

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1f1b89b4`](https://github.com/D1MANYCH/dnd-app/commit/1f1b89b4) v3.104.7: fix(combat): КД и бой — тяжёлый доспех не учитывает ЛОВ (латы при ЛОВ 8 — КД 18); боевой стиль «Защита» даёт +1 КД в доспехе (в 2024 — черта «Оборона»); «Драконья устойчивость» чародея — КД 13 + ЛОВ; без доспехов берётся лучший способ КД (варвар, монах, драконья чешуя, «Доспех мага»), а не первый; «Внимательный» +5 к пассивной Внимательности; «Выдающийся атлет» Чемпиона — половина БМ с округлением вверх к проверкам СИЛ, ЛОВ и ТЕЛ без владения и к инициативе, с «Мастером на все руки» не складывается; проверки характеристик учитывают оба умения; поле «Бонус атаки» оружия стало «Магический бонус» (−3…+3) — идёт к атаке и урону; урон оружия считает любую формулу («1к8+2к6»), после критического попадания кости урона удваиваются; фехтовальное оружие берёт лучшую из СИЛ и ЛОВ; атака второй рукой без стиля сохраняет отрицательный модификатор; тяжёлый доспех при СИЛ ниже требования снижает скорость в шапке на 10 фт (кроме дварфа), Скрытность в нём — с подсказкой помехи; щит при двуручном оружии в руках — предупреждение; настроиться больше чем на 3 предмета нельзя; размен монет считается в медных (30 ММ → 3 СМ); индикатор нагрузки показывает только слоты; формула кубиков: больше 50 кубиков, «0к6» и грань больше 1000 — ошибка, своя формула может дать итог ниже 1, урон и лечение — не ниже 0

**Файлы (13):**

- `app-inventory.js` +63 −105
- `rules.js` +112 −22
- `index.html` +47 −47
- `tests/rules-cases.js` +70 −0
- `app-combat.js` +32 −29
- `docs/RELEASES.md` +35 −5
- `tests/headless.js` +20 −9
- `app-dice.js` +9 −7
- `data.js` +10 −2
- `app-pdf.js` +5 −4
- `CHANGELOG.md` +6 −1
- `app-conditions.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.104.6"></a>
## v3.104.6 — 23 сентября 2026

🐛 мультикласс и черты — второй и следующие классы дают только владения из таблицы мультикласса (волшебник → воин без тяжёлых доспехов; плут — лёгкие доспехи, навык и воровские инструменты вместо мечей; бард — один музыкальный инструмент), окно повышения показывает эти владения; друид, чародей и волшебник (2014) владеют только оружием из списка класса, в 2024 — всем простым; «Домен жизни» даёт тяжёлые доспехи; требования мультикласса проверяются у всех текущих классов (воин — СИЛ или ЛОВ 13); подкласс второго класса больше не перезаписывает подкласс первого; в черте с выбором характеристики её выбирает игрок, «Устойчивый» не предлагает характеристику с уже имеющимся спасброском; уже взятую черту и черту с невыполненным требованием выбрать нельзя; прибавку выше 20 выбрать нельзя; владение оружием пересчитывается при каждом показе

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5ce48f94...1a4e80dd) · 15 файлов, +434 −185

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`bc8ca5e7`](https://github.com/D1MANYCH/dnd-app/commit/bc8ca5e7) fix(style): подсказка режима броска без цветового литерала
- [`1a4e80dd`](https://github.com/D1MANYCH/dnd-app/commit/1a4e80dd) v3.104.6: fix(multiclass): мультикласс и черты — второй и следующие классы дают только владения из таблицы мультикласса (волшебник → воин без тяжёлых доспехов; плут — лёгкие доспехи, навык и воровские инструменты вместо мечей; бард — один музыкальный инструмент), окно повышения показывает эти владения; друид, чародей и волшебник (2014) владеют только оружием из списка класса, в 2024 — всем простым; «Домен жизни» даёт тяжёлые доспехи; требования мультикласса проверяются у всех текущих классов (воин — СИЛ или ЛОВ 13); подкласс второго класса больше не перезаписывает подкласс первого; в черте с выбором характеристики её выбирает игрок, «Устойчивый» не предлагает характеристику с уже имеющимся спасброском; уже взятую черту и черту с невыполненным требованием выбрать нельзя; прибавку выше 20 выбрать нельзя; владение оружием пересчитывается при каждом показе

**Файлы (15):**

- `tests/headless.js` +126 −33
- `index.html` +46 −46
- `rules.js` +60 −11
- `app-asi.js` +60 −6
- `data.js` +36 −20
- `app-core.js` +14 −37
- `docs/RELEASES.md` +40 −5
- `app-hp.js` +17 −14
- `data-2024.js` +10 −1
- `style.css` +9 −1
- `app-proficiencies.js` +5 −3
- `CHANGELOG.md` +6 −1
- `app-inventory.js` +2 −4
- `app-builds.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.104.5"></a>
## v3.104.5 — 23 сентября 2026

🐛 0 ХП и состояния — урон на 0 ХП даёт провал спасброска от смерти (критическое попадание — два), урон не меньше максимума ХП убивает сразу, при падении до 0 ставится «Без сознания», лечение снимает его и сбрасывает отметки; погибшего лечение не поднимает; нат. 20 на спасброске от смерти даёт 1 ХП и сбрасывает отметки; бросок заблокирован при ХП больше 0, после смерти и стабилизации; «Я» в трекере боя при 0 ХП — «при смерти», «мёртв» только после трёх провалов или истощения 6; у урона выбирается тип — применяются сопротивление, иммунитет и уязвимость (сначала сопротивление, затем уязвимость), окаменение даёт сопротивление любому урону; недееспособность, паралич, ошеломление, окаменение и «без сознания» прерывают концентрацию; окно режима броска подсказывает помеху и автопровал от состояний и истощения, в 2024 — штраф −2 за степень истощения; скорость в шапке учитывает состояния и истощение; истощение 4+ (2014) уменьшает максимум ХП вдвое, 6 — смерть

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/39daba2d...5ce48f94) · 14 файлов, +500 −133

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`5ce48f94`](https://github.com/D1MANYCH/dnd-app/commit/5ce48f94) v3.104.5: fix(hp): 0 ХП и состояния — урон на 0 ХП даёт провал спасброска от смерти (критическое попадание — два), урон не меньше максимума ХП убивает сразу, при падении до 0 ставится «Без сознания», лечение снимает его и сбрасывает отметки; погибшего лечение не поднимает; нат. 20 на спасброске от смерти даёт 1 ХП и сбрасывает отметки; бросок заблокирован при ХП больше 0, после смерти и стабилизации; «Я» в трекере боя при 0 ХП — «при смерти», «мёртв» только после трёх провалов или истощения 6; у урона выбирается тип — применяются сопротивление, иммунитет и уязвимость (сначала сопротивление, затем уязвимость), окаменение даёт сопротивление любому урону; недееспособность, паралич, ошеломление, окаменение и «без сознания» прерывают концентрацию; окно режима броска подсказывает помеху и автопровал от состояний и истощения, в 2024 — штраф −2 за степень истощения; скорость в шапке учитывает состояния и истощение; истощение 4+ (2014) уменьшает максимум ХП вдвое, 6 — смерть

**Файлы (14):**

- `rules.js` +143 −1
- `app-hp.js` +77 −55
- `tests/rules-cases.js` +108 −0
- `index.html` +53 −48
- `docs/RELEASES.md` +37 −5
- `app-combat.js` +26 −8
- `app-conditions.js` +22 −5
- `data.js` +10 −2
- `app-inventory.js` +6 −4
- `CHANGELOG.md` +6 −1
- `tests/headless.js` +5 −2
- `app-party.js` +3 −1
- `style.css` +3 −0
- `sw.js` +1 −1

</details>

<a id="v3.104.4"></a>
## v3.104.4 — 23 сентября 2026

🐛 Ячейки и заклинательство: новый персонаж получает ячейки по таблице класса при выборе класса, уровня и подкласса; повышение уровня больше не восстанавливает потраченные ячейки — они обрезаются до нового максимума; в мультиклассе 2014 паладин и следопыт 1 уровня не считаются заклинателями, в 2024 их уровни делятся пополам с округлением вверх; паладин и следопыт 2024 получают 2 ячейки 1 круга на 1 уровне; лимит подготовки у мультикласса — сумма лимитов готовящих классов, заклинания из списка «знающего» класса (бард, чародей, колдун, следопыт) не требуют подготовки; СЛ и бонус атаки показываются по каждому классу, каст берёт лучшую характеристику из классов со списком заклинания; заклинания домена, клятвы и круга всегда подготовлены и не входят в лимит; таинственный арканум колдуна — каст 6–9 круга без ячейки раз за длинный отдых; ритуалы доступны всем подходящим классам мультикласса (жрец и друид — только подготовленные, в 2024 — любой заклинатель), по завершении ставятся концентрация и эффекты; исправлена кнопка «Ритуал», выводившая код

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e6ff924b...39daba2d) · 11 файлов, +462 −155

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`39daba2d`](https://github.com/D1MANYCH/dnd-app/commit/39daba2d) v3.104.4: fix(spells): ячейки и заклинательство — расчёт по таблице класса, мультикласс, ритуалы, арканум

**Файлы (11):**

- `app-spells.js` +174 −45
- `tests/headless.js` +96 −4
- `index.html` +50 −49
- `rules.js` +64 −1
- `docs/RELEASES.md` +37 −9
- `app-hp.js` +2 −42
- `data-2024.js` +15 −1
- `data.js` +10 −2
- `app-combat.js` +7 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.104.3"></a>
## v3.104.3 — 23 сентября 2026

🐛 хиты и кости хитов — максимум ХП считается по каждому классу мультикласса (первый класс — полная кость, остальные — среднее своей кости); ручной максимум ХП сохраняется при загрузке, «Пересчитать» возвращает авто-расчёт; кости хитов учитываются по размеру (у мультикласса тратятся и возвращаются сначала крупные), подпись вида «1к10 + 2к6»; прибавка при повышении уровня больше не уходит в минус с «Крепким»; потраченные кости не возвращаются при правке листа; холмовой дварф +1 ХП за уровень, «Драконья кровь» +1 ХП за уровень чародея; быстрый бросок кости и короткий отдых считают лечение одной формулой (бросок + ТЕЛ, минимум 0), история ХП показывает реальное лечение; временные ХП не ниже 0; схема персонажа 38 (hpMaxManual, hpDiceSpentBy)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e9ee72b4...e6ff924b) · 16 файлов, +503 −144

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`91050525`](https://github.com/D1MANYCH/dnd-app/commit/91050525) chore(ci): AUD-3 — деплой pages только после зелёного tests, node --check всех js, права и пины экшенов по SHA, проверки законности в verifyAllBuilds
- [`e6ff924b`](https://github.com/D1MANYCH/dnd-app/commit/e6ff924b) v3.104.3: fix(hp): хиты и кости хитов — максимум ХП считается по каждому классу мультикласса (первый класс — полная кость, остальные — среднее своей кости); ручной максимум ХП сохраняется при загрузке, «Пересчитать» возвращает авто-расчёт; кости хитов учитываются по размеру (у мультикласса тратятся и возвращаются сначала крупные), подпись вида «1к10 + 2к6»; прибавка при повышении уровня больше не уходит в минус с «Крепким»; потраченные кости не возвращаются при правке листа; холмовой дварф +1 ХП за уровень, «Драконья кровь» +1 ХП за уровень чародея; быстрый бросок кости и короткий отдых считают лечение одной формулой (бросок + ТЕЛ, минимум 0), история ХП показывает реальное лечение; временные ХП не ниже 0; схема персонажа 38 (hpMaxManual, hpDiceSpentBy)

**Файлы (16):**

- `rules.js` +120 −15
- `index.html` +47 −47
- `app-hp.js` +29 −39
- `tests/rules-cases.js` +64 −0
- `tests/headless.js` +58 −2
- `dev-verify-builds.js` +54 −0
- `docs/RELEASES.md` +41 −5
- `app-combat.js` +27 −12
- `.github/workflows/pages.yml` +16 −5
- `.github/workflows/claude-code-review.yml` +6 −10
- `data.js` +12 −4
- `app-migrate.js` +12 −0
- `.github/workflows/tests.yml` +9 −2
- `CHANGELOG.md` +6 −1
- `CLAUDE.md` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.104.2"></a>
## v3.104.2 — 23 сентября 2026

🐛 целостность данных и офлайн — персонажи загружаются по одному, при сбое сохранение отключается, сырая копия в dnd_chars_corrupt; запись из другой вкладки отключает сохранение и предлагает перезагрузку; импорт соратников/NPC/монстров спрашивает «Добавить/Заменить» со снимком перед заменой; импорт заметок с лимитом 10 МБ и проверкой типов; предупреждение о данных из более новой версии; отложенное сохранение сбрасывается при закрытии вкладки; даты в именах файлов экспорта по локальному времени; SW: без перезагрузки на первом визите, index.html только для навигации, установка срывается при недокачанном коде, в прекеше 42 картинки assets/ и 4 темы костей, удаляются только кеши dnd-sheet-*; ключи костей с префиксом dnd_; инвариант проверяет пути прекеша и картинки assets/

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/954daaf7...e9ee72b4) · 14 файлов, +401 −88

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e9ee72b4`](https://github.com/D1MANYCH/dnd-app/commit/e9ee72b4) v3.104.2: fix(data): целостность данных и офлайн — персонажи загружаются по одному, при сбое сохранение отключается, сырая копия в dnd_chars_corrupt; запись из другой вкладки отключает сохранение и предлагает перезагрузку; импорт соратников/NPC/монстров спрашивает «Добавить/Заменить» со снимком перед заменой; импорт заметок с лимитом 10 МБ и проверкой типов; предупреждение о данных из более новой версии; отложенное сохранение сбрасывается при закрытии вкладки; даты в именах файлов экспорта по локальному времени; SW: без перезагрузки на первом визите, index.html только для навигации, установка срывается при недокачанном коде, в прекеше 42 картинки assets/ и 4 темы костей, удаляются только кеши dnd-sheet-*; ключи костей с префиксом dnd_; инвариант проверяет пути прекеша и картинки assets/

**Файлы (14):**

- `index.html` +46 −46
- `app-core.js` +83 −8
- `sw.js` +82 −8
- `tests/headless.js` +57 −0
- `docs/RELEASES.md` +37 −5
- `app-party.js` +17 −6
- `app-notes.js` +16 −5
- `tools/check-invariant.js` +21 −0
- `app-dice.js` +14 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-migrate.js` +6 −0
- `app-io.js` +2 −2
- `app-ui.js` +4 −0

</details>

<a id="v3.104.1"></a>
## v3.104.1 — 23 сентября 2026

🐛 безопасность импорта — аватар только base64-картинка или ссылка https, приведение типов импортированного персонажа (имя, класс, прихвостни, журнал, количество предметов, источник заклинания, записи заметок, история ХП), непригодный или повторяющийся id персонажа заменяется, id записей заметок, теги и названия своих владений передаются в обработчики через data-атрибуты, текст всплывающего сообщения ХП экранируется

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e4e8bce7...954daaf7) · 15 файлов, +262 −102

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`954daaf7`](https://github.com/D1MANYCH/dnd-app/commit/954daaf7) v3.104.1: fix(import): безопасность импорта персонажа

**Файлы (15):**

- `index.html` +46 −46
- `app-io.js` +51 −6
- `tests/headless.js` +49 −0
- `docs/RELEASES.md` +38 −5
- `app-notes.js` +22 −11
- `app-core.js` +11 −11
- `data.js` +18 −2
- `app-ui.js` +10 −9
- `app-spells.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-home.js` +2 −2
- `app-proficiencies.js` +2 −2
- `app-hp.js` +1 −1
- `app-inventory.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.104.0"></a>
## v3.104.0 — 23 сентября 2026

✨ Классы 2024 — Воин и Варвар: умения всех 20 уровней по таблицам «Книги игрока 2024», по 4 подкласса на класс на 3 уровне (Боевой мастер, Чемпион, Мистический рыцарь, Псионический воин; Путь берсерка, Путь дикого сердца, Путь мирового древа, Путь зилота) с пометкой источника «PHB 2024»; ресурсы по таблицам класса — ярость 2…6 с уроном +2/+3/+4, второе дыхание 2/3/4, всплеск действий, упорный, кости превосходства и кости психической энергии; ярость, второе дыхание и кости психической энергии возвращают одно использование за короткий отдых; боевой стиль воина выбирается из десяти черт боевого стиля 2024, манёвры боевого мастера — 3/5/7/9 из двадцати, аспект диких земель у пути дикого сердца; мастерство оружия ограничено столбцом «Оружейные приёмы» таблицы класса (воин 3→6, варвар 2→4, варвар — только рукопашное оружие), при мультиклассе берётся больший лимит; на 19 уровне вместо увеличения характеристик предлагается эпический дар — строка на вкладке «Развитие» и в предпросмотре повышения уровня; у воина 2024 в списке классовых навыков появилось Убеждение. Всё под бета-флагом редакции 2024; классы 2014 не изменились.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/54877db5...e4e8bce7) · 16 файлов, +822 −100

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e4e8bce7`](https://github.com/D1MANYCH/dnd-app/commit/e4e8bce7) v3.104.0: feat(classes): классы 2024 — Воин и Варвар, подклассы, ресурсы, мастерство оружия, эпический дар

**Файлы (16):**

- `data-2024.js` +308 −2
- `tests/headless.js` +274 −5
- `index.html` +46 −46
- `app-inventory.js` +45 −5
- `docs/RELEASES.md` +39 −5
- `class-choices.js` +24 −11
- `app-hp.js` +18 −9
- `rules.js` +19 −0
- `data.js` +13 −3
- `docs/map.md` +8 −8
- `app-progress.js` +8 −0
- `docs/ARCHITECTURE.md` +5 −3
- `CHANGELOG.md` +6 −1
- `app-ui.js` +5 −0
- `app-asi.js` +3 −1
- `sw.js` +1 −1

</details>

<a id="v3.103.1"></a>
## v3.103.1 — 18 сентября 2026

🔧 Мост классовых таблиц (E24-7): все обращения к CLASS_FEATURES, SUBCLASS_FEATURES, SUBCLASSES, SUBCLASS_LEVEL, CLASS_RESOURCES, CLASS_CHOICES, SUBCLASS_CHOICES, ASI_LEVELS, CASTER_TYPE, CLASS_HIT_DICE, SPELL_SLOTS_BY_LEVEL, MULTICLASS_* в app-hp, app-progress, app-builds, app-combat, app-core, app-ui, app-proficiencies и rules.js идут через edData(char); в registry добавлены SUBCLASS_SOURCE, SUBCLASS_RESOURCES, SUBCLASS_ARMOR, SUBCLASS_TOOLS, SUBCLASS_LANGUAGES; _mergeByClass в data-2024.js; секция «Edition-слой» в ARCHITECTURE.md. Поведение 2014 не меняется, тесты 800.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ec3a81f0...54877db5) · 17 файлов, +452 −248

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`54877db5`](https://github.com/D1MANYCH/dnd-app/commit/54877db5) v3.103.1: chore(edition): мост классовых таблиц E24-7 — edData вместо глобалов, registry +5, _mergeByClass

**Файлы (17):**

- `docs/map.md` +71 −71
- `app-hp.js` +55 −55
- `tests/headless.js` +103 −0
- `index.html` +46 −46
- `docs/RELEASES.md` +40 −5
- `rules.js` +16 −16
- `app-progress.js` +16 −14
- `data.js` +23 −7
- `docs/ARCHITECTURE.md` +25 −0
- `app-combat.js` +13 −10
- `app-builds.js` +11 −11
- `data-2024.js` +17 −1
- `app-proficiencies.js` +4 −4
- `app-core.js` +3 −4
- `CHANGELOG.md` +6 −1
- `app-ui.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.103.0"></a>
## v3.103.0 — 18 сентября 2026

✨ Мастерство оружия 2024 — приём мастерства у каждого из 37 видов оружия (8 приёмов: Прорубание, Задевание, Выпад, Толкание, Изнурение, Замедление, Опрокидывание, Подавление), бейдж приёма с расшифровкой в строке оружия вкладки «Бой» у персонажа редакции 2024, каталог оружия 2024 (трезубец 1к8, длинное копьё 1к10, боевая кирка универсальная, мушкет и пистоль, без сети), термины приёмов в глоссарии, поле выбранного мастерства в персонаже (схема 37)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7e43a300...ec3a81f0) · 11 файлов, +409 −101

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ec3a81f0`](https://github.com/D1MANYCH/dnd-app/commit/ec3a81f0) v3.103.0: feat(weapons): мастерство оружия 2024 — приёмы 37 видов оружия, каталог 2024, глоссарий приёмов, схема 37

**Файлы (11):**

- `tests/headless.js` +132 −3
- `data.js` +54 −40
- `index.html` +46 −46
- `app-inventory.js` +75 −2
- `docs/RELEASES.md` +34 −5
- `data-2024.js` +29 −2
- `glossary-data.js` +21 −1
- `CHANGELOG.md` +6 −1
- `app-migrate.js` +6 −0
- `style.css` +5 −0
- `sw.js` +1 −1

</details>

<a id="v3.102.0"></a>
## v3.102.0 — 18 сентября 2026

✨ Предыстории 2024 — 16 предысторий PHB 2024 (характеристики, черта происхождения, навыки, инструмент, стартовое снаряжение А/Б), распределение +2/+1 или +1/+1/+1 из характеристик предыстории, черта происхождения выдаётся автоматически и следует за предысторией, своя предыстория (3 характеристики, 2 навыка, черта). Бонус черты «Крепкий» к максимуму хитов больше не теряется при пересчёте.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3c4ce38c...7e43a300) · 13 файлов, +750 −80

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7e43a300`](https://github.com/D1MANYCH/dnd-app/commit/7e43a300) v3.102.0: feat(backgrounds): предыстории 2024 — 16 предысторий PHB 2024, характеристики от предыстории, черта происхождения, своя предыстория

**Файлы (13):**

- `app-combat.js` +350 −11
- `tests/headless.js` +145 −0
- `index.html` +48 −46
- `data-2024.js` +79 −2
- `rules.js` +47 −4
- `docs/RELEASES.md` +36 −5
- `data.js` +14 −3
- `app-migrate.js` +11 −0
- `app-asi.js` +7 −3
- `app-proficiencies.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-core.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.101.0"></a>
## v3.101.0 — 18 сентября 2026

✨ виды 2024 — 10 видов PHB 2024 (аасимар, гном, голиаф, дварф, драконорождённый, орк, полурослик, тифлинг, человек, эльф) как override RACE_DATA у персонажей редакции 2024: без бонусов к характеристикам, размер/скорость/тёмное зрение и черты списком на панели расы; видовые выборы чипами после фиксации основы — родословная эльфа (дроу: тёмное зрение 120 фт, лесной: 35 фт) и гнома, наследие тифлинга, происхождение драконорождённого ×10 и голиафа ×6, характеристика заклинаний вида; заклинания вида (22, PH24) сами появляются в гримуаре с меткой «Вид · …» по уровню 1/3/5, всегда подготовлены и не входят в лимит; языки 2024 — Общий + 2 на выбор у любого вида; селект расы у 2024-персонажа показывает виды, у 2014 — прежние 21 расу; попутно: выбор языков расы больше не сбрасывается при каждой загрузке персонажа (терялся у человека, полуэльфа и высшего эльфа 2014)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9f485523...3c4ce38c) · 14 файлов, +758 −139

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3c4ce38c`](https://github.com/D1MANYCH/dnd-app/commit/3c4ce38c) v3.101.0: feat(species): виды 2024 — 10 видов PHB 2024 без бонусов характеристик, видовые выборы, заклинания вида в гримуаре

**Файлы (14):**

- `data-2024.js` +202 −2
- `tests/headless.js` +199 −0
- `app-combat.js` +173 −10
- `docs/map.md` +65 −65
- `index.html` +46 −46
- `docs/RELEASES.md` +37 −5
- `data.js` +13 −4
- `app-spells.js` +6 −1
- `CHANGELOG.md` +6 −1
- `app-proficiencies.js` +3 −2
- `rules.js` +3 −2
- `style.css` +3 −0
- `sw.js` +1 −1
- `app-core.js` +1 −0

</details>

<a id="v3.100.0"></a>
## v3.100.0 — 14 сентября 2026

✨ E24-3 (черты 2024): FEATS_2024 в data-2024.js — 75 черт по гл. 5 PHB 2024: 10 происхождения, 43 общие, 10 боевых стилей, 12 эпических даров; у 2024-персонажа edData(char).FEATS_DATA отдаёт только их (id с префиксом f24-, набор 2014 из 42 черт не тронут). Поля category / minLevel (общие — 4, эпические — 19) / prereq / repeatable (Одарённый, Посвящённый в магию, Стихийный адепт, Улучшение характеристик). Пикер черт в модалке АСИ у 2024-персонажа показывает общие черты (без «Улучшения характеристик» — его представляют режимы +2 и +1/+1), с 19 уровня — ещё и эпические дары; повторяемые черты не помечаются «Уже взята». В списке взятых черт — подпись категории (происхождение / боевой стиль / эпический дар). Новые типы эффектов в обоих применителях (applyASI, luApplyFeatById): initiative_prof — бонус мастерства к инициативе («Бдительный» 2024, считает getInitiativeMod), weapon — владение категорией оружия («Владение воинским оружием», источник «черта» в пересчёте владений), max — потолок характеристики (эпические дары — до 30). Тесты 767 (БЛОК 54).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bafcac26...9f485523) · 11 файлов, +671 −87

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9f485523`](https://github.com/D1MANYCH/dnd-app/commit/9f485523) v3.100.0: feat(feats): черты 2024 — 75 черт PHB 2024, пикер по категориям, эффекты initiative_prof/weapon/max

**Файлы (11):**

- `data-2024.js` +288 −2
- `tests/headless.js` +186 −1
- `index.html` +46 −46
- `app-asi.js` +64 −12
- `docs/RELEASES.md` +35 −6
- `app-hp.js` +14 −6
- `data.js` +15 −3
- `docs/map.md` +8 −8
- `rules.js` +8 −1
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.99.0"></a>
## v3.99.0 — 14 сентября 2026

✨ E24-2 (заклинания 2024): база PH24 доведена до книги — 41 запись добавлена (id 726–766: Божественная кара, Расщепление разума, Погребальный звон, Раскат грома, Слово сияния, Ледяной кинжал, Волшебная бодрость, Дыхание дракона, Пронзание разума, Синаптический разряд, Удар стального ветра, Величественное присутствие Йоланды, Сияющий шторм Джалларзи, Бурлящий котёл Таши, серия «Призыв духа …» ×9 и 18 версий 2024 для заклинаний, которые были только в PH14), всего 399 PH24 = 391 книги + 8 из XGE/TCE; у 13 записей школа исправлена по книге 2024; списки классов расширены у 45 записей. Подготовка заклинаний 2024: SPELL_PREP_2024 — все 8 заклинателей готовят по таблицам классов (лимит и число заговоров из таблицы, не по формуле), SPELL_PREP_CLASSES в edition-registry; calcMaxPrepared/isPrepClass через edData(char); при мультиклассе лимит считается по уровню в классе (PHB 2024 стр. 43) — для 2014 тоже. Счётчик «Подготовлено» у 2024-персонажа показывает «таблица класса · заговоров N/M». Поиск заклинаний открывается с фильтром редакции персонажа (PH'24 для 2024, PH'14 для 2014); добавление записи 2014 персонажу 2024 — предупреждение тостом. spell-effects.js: 13 дескрипторов урона для новых заклинаний. Инструменты сверки с книгой: tools/spell-book24-extract.py + tools/spell-book24-diff.js. Тесты 754 (БЛОК 53).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ffe6543f...bafcac26) · 16 файлов, +7713 −142

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`bafcac26`](https://github.com/D1MANYCH/dnd-app/commit/bafcac26) v3.99.0: feat(spells): заклинания 2024 — база PH24 391 + prepared-модель по таблицам классов

**Файлы (16):**

- `tests/_spell-book24-index.json` +6138 −0
- `spells.js` +815 −59
- `tools/spell-book24-diff.js` +236 −0
- `tools/spell-book24-extract.py` +159 −0
- `tests/headless.js` +134 −2
- `index.html` +46 −46
- `app-spells.js` +54 −10
- `docs/RELEASES.md` +39 −5
- `data-2024.js` +35 −6
- `spell-effects.js` +27 −1
- `data.js` +12 −3
- `docs/map.md` +6 −6
- `CHANGELOG.md` +6 −1
- `docs/ARCHITECTURE.md` +2 −2
- `.gitignore` +3 −0
- `sw.js` +1 −1

</details>

<a id="v3.98.0"></a>
## v3.98.0 — 14 сентября 2026

✨ Замок листа: под замок добавлены правка параметров предметов и оружия и личный каталог оружия (сохранение и удаление); добавление и удаление предметов открыто. При повышении уровня и при увеличении характеристик или взятии черты замок снимается сам — на экране результата и в подсказке предлагается выбрать новые заклинания и умения и снова нажать «Персонаж готов». Справка «Лист» и обучение дополнены шагом «Персонаж готов».

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3ee2767a...ffe6543f) · 13 файлов, +330 −173

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ffe6543f`](https://github.com/D1MANYCH/dnd-app/commit/ffe6543f) v3.98.0: feat(sheet): замок листа — снаряжение под замком, авто-снятие при повышении уровня

**Файлы (13):**

- `docs/map.md` +111 −111
- `index.html` +50 −50
- `tests/headless.js` +77 −0
- `docs/RELEASES.md` +36 −5
- `data.js` +10 −2
- `app-asi.js` +10 −0
- `app-hp.js` +10 −0
- `app-help.js` +9 −0
- `CHANGELOG.md` +6 −1
- `style.css` +5 −0
- `app-combat.js` +2 −2
- `app-inventory.js` +3 −1
- `sw.js` +1 −1

</details>

<a id="v3.97.0"></a>
## v3.97.0 — 14 сентября 2026

✨ Замок листа: под замок добавлены заклинательная характеристика, удаление известных заклинаний и взятых черт; кнопки удаления скрыты, пока лист зафиксирован. Ожидающие выборы (подкласс, увеличение характеристик, выборы класса) остаются доступны.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5fe6c866...3ee2767a) · 10 файлов, +165 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3ee2767a`](https://github.com/D1MANYCH/dnd-app/commit/3ee2767a) v3.97.0: feat(sheet): замок листа — заклинательная характеристика, удаление заклинаний и черт закрыты до повышения уровня

**Файлы (10):**

- `index.html` +46 −46
- `tests/headless.js` +54 −0
- `docs/RELEASES.md` +33 −5
- `data.js` +11 −3
- `app-combat.js` +7 −4
- `CHANGELOG.md` +6 −1
- `style.css` +5 −0
- `sw.js` +1 −1
- `app-asi.js` +1 −0
- `app-spells.js` +1 −0

</details>

<a id="v3.96.0"></a>
## v3.96.0 — 13 сентября 2026

✨ Замок листа: после кнопки «Персонаж готов» на вкладке «Лист» закрываются для правок характеристики, спасброски, навыки и экспертиза, владения (языки, инструменты, доспехи, оружие), максимум хитов, скорость и размер — в игре они меняются только при повышении уровня. Открыть лист снова — кнопка «Изменить» в плашке сверху, закрыть — снова «Персонаж готов». Настройки → «Замок листа» (вкл. по умолчанию) отключает механизм целиком. Персонажи с зафиксированной основой получают замок при миграции (схема 35). Три новых теста (739).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2e28b9f4...5fe6c866) · 11 файлов, +277 −58

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`5fe6c866`](https://github.com/D1MANYCH/dnd-app/commit/5fe6c866) v3.96.0: feat(sheet): замок листа — характеристики, владения и максимум хитов закрыты до повышения уровня

**Файлы (11):**

- `index.html` +62 −48
- `app-combat.js` +76 −0
- `docs/RELEASES.md` +34 −5
- `tests/headless.js` +31 −0
- `app-settings.js` +19 −0
- `style.css` +17 −0
- `data.js` +12 −3
- `app-proficiencies.js` +12 −0
- `app-migrate.js` +7 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.95.1"></a>
## v3.95.1 — 13 сентября 2026

🔧 character-builds.js (200 КБ) грузится лениво через ensureBuilds() — при открытии пикера билдов, гайда, плана, применении билда или сразу на старте, если у персонажа есть buildId; стартовый парсинг меньше на один файл. esc() в журнале приложения экранирует кавычки через escapeHtml().

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0ec66fb5...2e28b9f4) · 9 файлов, +138 −58

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2e28b9f4`](https://github.com/D1MANYCH/dnd-app/commit/2e28b9f4) v3.95.1: chore(perf): ленивый character-builds.js и esc() через escapeHtml

**Файлы (9):**

- `index.html` +51 −47
- `docs/RELEASES.md` +32 −5
- `app-builds.js` +16 −0
- `data.js` +10 −2
- `dev-verify-builds.js` +10 −1
- `app-core.js` +10 −0
- `CHANGELOG.md` +6 −1
- `app-log.js` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.95.0"></a>
## v3.95.0 — 13 сентября 2026

✨ Окна-экраны, дозаход: история здоровья, поиск заклинаний и справка по весу и слотам переведены в язык главного меню — без оболочки модалки, возврат «← Назад», Escape и кнопка «Назад» браузера. Записи истории — строки с ромбом цвета события, фильтр классов в поиске без коробок (редакция и «Все классы» — текстом через «·», активный класс — подчёркиванием), результаты — плоские строки, действия текстовые. Справка по предметам открывается из формы предмета и возвращает в неё с заполненными полями. Удалено мёртвое окно просмотра предмета. Свой/чужой класс в светлой теме переведены на читаемый контраст (4.35 → 5.26 / 5.09).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/898e9aa0...0ec66fb5) · 14 файлов, +568 −660

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0ec66fb5`](https://github.com/D1MANYCH/dnd-app/commit/0ec66fb5) v3.95.0: feat(style): окна-экраны — история здоровья, поиск заклинаний и справка по предметам

**Файлы (14):**

- `style.css` +271 −320
- `docs/map.md` +123 −124
- `index.html` +86 −125
- `app-inventory.js` +0 −54
- `docs/RELEASES.md` +37 −5
- `app-core.js` +11 −10
- `app-ui.js` +9 −7
- `data.js` +11 −3
- `app-spells.js` +5 −5
- `CHANGELOG.md` +6 −1
- `history-stack.js` +2 −3
- `tests/theme-audit-fixture.html` +4 −0
- `tools/theme-baseline.json` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.94.0"></a>
## v3.94.0 — 12 сентября 2026

✨ Повышение уровня, отдых и каталоги предметов стали экранами в языке главного меню: без оболочки модалки, возврат — «← Назад», Escape и кнопка «Назад» браузера. Сводка повышения, умения, варианты выбора, кости хитов и строки каталогов — плоские строки с ромбом, фильтры каталогов — на плоских полях, действия текстовые. Форма предмета после выбора из каталога возвращается с заполненными полями. Браузерный «Назад» с экранов «Об умении» и «Умение» больше не уводит из приложения.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/22b5f61b...898e9aa0) · 12 файлов, +717 −581

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`898e9aa0`](https://github.com/D1MANYCH/dnd-app/commit/898e9aa0) v3.94.0: feat(style): окна-экраны — повышение уровня, отдых и каталоги предметов

**Файлы (12):**

- `style.css` +390 −302
- `docs/map.md` +129 −128
- `index.html` +94 −111
- `docs/RELEASES.md` +36 −7
- `app-core.js` +24 −9
- `app-inventory.js` +13 −10
- `app-hp.js` +7 −8
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `history-stack.js` +3 −2
- `tests/theme-audit-fixture.html` +4 −0
- `sw.js` +1 −1

</details>

<a id="v3.93.1"></a>
## v3.93.1 — 12 сентября 2026

✨ Лист персонажа: классический режим характеристик без коробок — шесть ячеек стоят на одной волосяной линии, спасброски и навыки в аккордеонах — плоскими строками, пассивная внимательность — строкой «подпись · значение». Удалена мёртвая базовая коробка участника «Мира» (.pcard). Имя владеемого спасброска в светлой теме переведено на читаемый акцент (контраст 4.43 → 4.57).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a6ca31a2...22b5f61b) · 9 файлов, +352 −110

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`153e807a`](https://github.com/D1MANYCH/dnd-app/commit/153e807a) chore(tools): отчёт по записи в кеш и цена сессии в Stop-хуке
- [`22b5f61b`](https://github.com/D1MANYCH/dnd-app/commit/22b5f61b) v3.93.1: feat(style): классический режим характеристик без коробок

**Файлы (9):**

- `tools/cache-write-report.js` +203 −0
- `index.html` +46 −46
- `style.css` +29 −51
- `docs/RELEASES.md` +34 −5
- `tools/check-session-size-hook.js` +20 −2
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `CLAUDE.md` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.93.0"></a>
## v3.93.0 — 5 сентября 2026

✨ Броски кубиков: модалка переделана в выбор кости — выбранная кость крупно, остальные шесть веером снизу, формула под отдельной кнопкой, преимущество и помеха видны только у d20. После остановки кости выезжают к камере и выстраиваются в ряд в порядке броска, под результатом появляется ряд выпавших значений. Кости уменьшены (scale 16 → 5), поле арены расширено до 820×620 и стало полноэкранным: transform у модалки делал её containing block и схлопывал арену до 423×595, из-за чего кости срезало краем кадра. В формуле с тремя и более костями разбивка показывала предрасчитанные числа вместо выпавших. Фон арены больше не гаснет при броске с листа, две кости на преимуществе и помехе больше не накладываются (delay 240). Правый рельс на ПК: у строки броска глиф d20 и результат последнего броска. Фон приложения рисуется 30 кадров в секунду вместо 60 и замирает на время прокрутки.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6095a883...a6ca31a2) · 16 файлов, +2224 −152

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`a6ca31a2`](https://github.com/D1MANYCH/dnd-app/commit/a6ca31a2) v3.93.0: feat(dice): модалка бросков переделана в выбор кости, арена расширена и оптимизирован фон

**Файлы (16):**

- `style.css` +479 −6
- `tests/dice-ui-k2-k5.html` +436 −0
- `tests/dice-modal-mockups.html` +379 −0
- `tests/dice-ui-concepts.html` +313 −0
- `app-dice.js` +214 −11
- `vendor/dice-box/world.onscreen.js` +193 −3
- `index.html` +78 −107
- `docs/RELEASES.md` +39 −5
- `app-desktop.js` +30 −8
- `bg-space.js` +27 −6
- `app-settings.js` +16 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1
- `icons.js` +1 −0

</details>

<a id="v3.92.1"></a>
## v3.92.1 — 4 сентября 2026

✨ Вкладка «Мир» доведена до общего вида: у глифов участников убрана круглая подложка, из шапок пяти разделов убран ведущий значок, заголовок раздела выровнен по левому краю вкладки. Удалены перекрытые объявления карточки раздела и контурных кнопок добавления.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6bf257b0...6095a883) · 8 файлов, +114 −102

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6095a883`](https://github.com/D1MANYCH/dnd-app/commit/6095a883) v3.92.1: feat(style): вкладка «Мир» — глифы без подложки, шапки разделов без значка

**Файлы (8):**

- `index.html` +46 −51
- `style.css` +16 −38
- `docs/RELEASES.md` +31 −5
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `app-party.js` +2 −2
- `app-ui.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.92.0"></a>
## v3.92.0 — 3 сентября 2026

✨ Вкладка «Бой» переоформлена в строки: карточки оружия, ресурсов класса, сбора участников и трекера без коробок, заголовки разделов на волосяной линии, ромб раздела цвета фракции, поля инициативы и хитов с нижней линией вместо рамок, кнопки трекера и чипы раунда — текстом; залитой осталась одна кнопка на экран. Убраны шесть перебивок светлой темы, светлых !important 102 → 90.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/63fb4d39...6bf257b0) · 9 файлов, +375 −246

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6bf257b0`](https://github.com/D1MANYCH/dnd-app/commit/6bf257b0) v3.92.0: feat(style): вкладка «Бой» переоформлена в строки без коробок

**Файлы (9):**

- `style.css` +182 −93
- `docs/map.md` +80 −79
- `index.html` +49 −50
- `docs/RELEASES.md` +32 −5
- `app-party.js` +12 −12
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `tools/theme-baseline.json` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.91.2"></a>
## v3.91.2 — 2 сентября 2026

✨ Шесть подклассов из «Руководства мастера» и «Путеводителя по Побережью Мечей»: Домен смерти (жрец), Путь бушующего в бою (варвар), Рыцарь Пурпурного дракона (воин), Путь долгой смерти (монах), Клятва короны (паладин), Бессмертный (колдун) — фичи по уровням, заклинания подкласса у домена смерти, клятвы короны и бессмертного, владение воинским оружием у домена смерти. Всего подклассов в приложении 106.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8441b5ad...63fb4d39) · 6 файлов, +186 −67

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`63fb4d39`](https://github.com/D1MANYCH/dnd-app/commit/63fb4d39) v3.91.2: feat(subclasses): Шесть подклассов из «Руководства мастера» и «Путеводителя по Побережью Мечей»: Домен смерти (жрец), Путь бушующего в бою (варвар), Рыцарь Пурпурного дракона (воин), Путь долгой смерти (монах), Клятва короны (паладин), Бессмертный (колдун) — фичи по уровням, заклинания подкласса у домена смерти, клятвы короны и бессмертного, владение воинским оружием у домена смерти. Всего подклассов в приложении 106.

**Файлы (6):**

- `index.html` +46 −46
- `data.js` +67 −9
- `docs/RELEASES.md` +33 −10
- `subclass-choices-data.js` +33 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.91.1"></a>
## v3.91.1 — 2 сентября 2026

✨ Девять подклассов из «Котла всякой всячины Таши»: Путь астрального Я (монах), Клятва славы (паладин), Повелитель роя (следопыт), Душеклинок (плут), Аберрантный разум и Часовая душа (чародей), Глубинный (колдун), Певец меча и Орден переписчиков (волшебник) — фичи по уровням, заклинания подкласса у клятвы славы, глубинного, аберрантного разума и часовой души, лёгкие доспехи у певца меча. Всего подклассов в приложении 100.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a317cf4e...8441b5ad) · 12 файлов, +755 −85

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`e3212abd`](https://github.com/D1MANYCH/dnd-app/commit/e3212abd) chore(claude): контекстная гигиена — лимит сессии в правилах и Stop-хуке, карта кода docs/map.md, проверка превью через verifier
- [`8441b5ad`](https://github.com/D1MANYCH/dnd-app/commit/8441b5ad) v3.91.1: feat(subclasses): Девять подклассов из «Котла всякой всячины Таши»: Путь астрального Я (монах), Клятва славы (паладин), Повелитель роя (следопыт), Душеклинок (плут), Аберрантный разум и Часовая душа (чародей), Глубинный (колдун), Певец меча и Орден переписчиков (волшебник) — фичи по уровням, заклинания подкласса у клятвы славы, глубинного, аберрантного разума и часовой души, лёгкие доспехи у певца меча. Всего подклассов в приложении 100.

**Файлы (12):**

- `docs/map.md` +259 −0
- `tools/gen-map.js` +164 −0
- `data.js` +88 −10
- `index.html` +46 −46
- `docs/RELEASES.md` +56 −25
- `tools/check-session-size-hook.js` +71 −0
- `subclass-choices-data.js` +44 −0
- `CLAUDE.md` +7 −2
- `.claude/skills/verify-ui/SKILL.md` +8 −0
- `CHANGELOG.md` +6 −1
- `.claude/settings.json` +5 −0
- `sw.js` +1 −1

</details>

<a id="v3.91.0"></a>
## v3.91.0 — 30 августа 2026

✨ Вкладка «Магия» переоформлена в строки: действие «Использовать» (у неподготовленного заклинания — «Подготовить») переехало в саму строку, ромб строки красится цветом школы, признаки идут текстом через точку — школа, время, дистанция. Компоненты и длительность показывает раскрытие карточки, блоки заклинательной характеристики раскрываются пояснением формулы, коробки списка заклинаний и ячеек сняты.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7389db02...a317cf4e) · 31 файлов, +2202 −301

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`517b86b6`](https://github.com/D1MANYCH/dnd-app/commit/517b86b6) chore(claude): контекстная гигиена — сжатие служебных файлов и агент verifier
- [`a317cf4e`](https://github.com/D1MANYCH/dnd-app/commit/a317cf4e) v3.91.0: feat(spells): вкладка «Магия» переоформлена в строки — действие в строке, ромб цвета школы, признаки через точку, раскрытие у заклинательной характеристики

**Файлы (31):**

- `style.css` +520 −15
- `tests/style-flat-magic-battle-mockups.html` +490 −0
- `tests/style-flat-spells-list-mockups.html` +459 −0
- `tests/style-magic-anchored-mockups.html` +359 −0
- `.claude/skills/verify-ui/SKILL.md` +70 −148
- `CLAUDE.md` +57 −56
- `index.html` +63 −50
- `docs/RELEASES.md` +56 −5
- `.claude/agents/verifier.md` +40 −0
- `app-spells.js` +31 −5
- `.claude/commands/carry.md` +22 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `.claude/agents/content.md` +1 −1
- `.claude/agents/dnd-rules.md` +1 −1
- `.claude/agents/releaser.md` +1 −1
- `.claude/agents/relpost.md` +1 −1
- `.claude/commands/bump.md` +1 −1
- `.claude/commands/done.md` +1 −1
- `.claude/commands/phase.md` +1 −1
- `.claude/commands/preflight.md` +1 −1
- `.claude/commands/relpost.md` +1 −1
- `.claude/commands/rules.md` +1 −1
- `.claude/commands/ship.md` +1 −1
- `.claude/commands/test.md` +1 −1
- `.claude/skills/add-content/SKILL.md` +1 −1
- `.claude/skills/dice-3d/SKILL.md` +1 −1
- `.claude/skills/faza/SKILL.md` +1 −1
- `.claude/skills/release/SKILL.md` +1 −1
- `.claude/skills/tours/SKILL.md` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.90.0"></a>
## v3.90.0 — 14 августа 2026

✨ Развитие персонажа переехало из полноэкранного раздела в пятую вкладку нижней навигации; повышение уровня и откат ушли с листа туда же, рядом с ними встала кнопка «Добавить класс» — прежде единственный вход в мультикласс был спрятан в свёрнутой строке внизу раздела. У мультикласса на листе поля «Уровень» и «Подкласс» заменены сводками: поле уровня оставалось редактируемым и расходилось с суммой уровней классов, а список подклассов знал только первый класс; подпись персонажа в «Мире» теперь показывает все классы. Ромб раскрытия у второстепенных строк перестал быть пустым: пустой знак по легенде означает «продолжения нет», хотя такие строки раскрываются.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c06de3a4...7389db02) · 14 файлов, +510 −184

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7389db02`](https://github.com/D1MANYCH/dnd-app/commit/7389db02) v3.90.0: feat(progress): развитие персонажа переехало в нижнюю навигацию, мультикласс на листе показывает сводки, ромб раскрытия у второстепенных строк

**Файлы (14):**

- `tests/headless.js` +213 −0
- `app-progress.js` +108 −33
- `index.html` +68 −65
- `app-help.js` +11 −53
- `docs/RELEASES.md` +37 −5
- `style.css` +29 −1
- `app-core.js` +17 −7
- `app-hp.js` +3 −10
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `tests/theme-audit-fixture.html` +2 −3
- `app-party.js` +2 −2
- `app-ui.js` +3 −1
- `sw.js` +1 −1

</details>

<a id="v3.89.1"></a>
## v3.89.1 — 14 августа 2026

🐛 пункты меню «⋯» на вкладке «Записи» не нажимались — анимация появления вкладки вешает на шапку transform, тот создаёт стековый контекст и запирает в нём z-index выпадающего меню, из-за чего под-табы и карточки секций рисовались поверх меню и перехватывали клики; шапке задан свой слой (position: relative, z-index 30), все пять пунктов снова кликабельны

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7ba975ed...c06de3a4) · 6 файлов, +98 −55

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c06de3a4`](https://github.com/D1MANYCH/dnd-app/commit/c06de3a4) v3.89.1: fix(записи): пункты меню «⋯» на вкладке «Записи» не нажимались — анимация появления вкладки вешает на шапку transform, тот создаёт стековый контекст и запирает в нём z-index выпадающего меню, из-за чего под-табы и карточки секций рисовались поверх меню и перехватывали клики; шапке задан свой слой (position: relative, z-index 30), все пять пунктов снова кликабельны

**Файлы (6):**

- `index.html` +46 −46
- `docs/RELEASES.md` +29 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +6 −0
- `sw.js` +1 −1

</details>

<a id="v3.89.0"></a>
## v3.89.0 — 14 августа 2026

✨ обучение по развитию персонажа: в справке появился раздел «Развитие» из семи блоков — уровень персонажа против уровня класса с примером Плут 2 / Монах 2, бонус мастерства от +2 до +6 по уровню персонажа, уровень открытия подкласса у каждого класса свой (1 у жреца, чародея и колдуна, 2 у друида и волшебника, 3 у остальных девяти), требование характеристики 13 на вход в класс и на выход из него, ячейки заклинаний мультикласса по общему пулу с примером «Волшебник 3 / Жрец 2 даёт ячейки заклинателя 5 уровня» и отдельным счётом ячеек договора колдуна, расписание увеличений характеристик (4, 8, 12, 16 и 19 уровни класса, у плута ещё 10, у воина 6 и 14) и кости хитов со средним значением прибавки; кнопка «?» ведёт в статью из шапки экрана «Развитие» и из раздела «Класс и развитие» на листе; на экране добавлены две строки-раскрытия — «Бонус мастерства» с текущим значением и следующим порогом роста и «Увеличение характеристик» с расписанием каждого класса и счётчиком использованных, на листе — раскрытие «Что это значит» про уровень, бонус мастерства и кость хитов; экран «Развитие» получил тур из восьми шагов с авто-стартом при первом открытии и повтором из справки, у незаклинателя шаг про ячейки выпадает сам; описание классового умения на экране «Об умении» подсвечивает термины глоссария с поповерами и дополняется блоком «По правилам 2014» с определениями до трёх встреченных терминов; исправлено: тур экрана не запускался вовсе, так как проверка помех считала помехой сам экран-страницу, а запуск тура из справки без открытого персонажа давал две карточки без целей

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7d134c6f...7ba975ed) · 7 файлов, +384 −68

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7ba975ed`](https://github.com/D1MANYCH/dnd-app/commit/7ba975ed) v3.89.0: feat(progress): обучение по развитию персонажа в справке и туре экрана «Развитие»

**Файлы (7):**

- `index.html` +92 −46
- `app-progress.js` +123 −8
- `app-help.js` +122 −5
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.88.0"></a>
## v3.88.0 — 14 августа 2026

✨ раздел «Класс и развитие» на листе: кнопка повышения уровня, карточки ресурсов класса и аккордеон «Классовые умения» были тремя блоками подряд — стали одним разделом строками, где шапка говорит «Плут 2 / Монах 2 · 4 уровень · мастерство +2 · 2к8 + 2к8», ресурсы идут строками с ромбами-пипсами при максимуме до 6 зарядов, числом «остаток / максимум» при большем, шагом «− 5» у пула «Наложения рук» и знаком «∞» у Ярости 20 уровня, а несделанные выборы названы именем — «Боевой стиль · Воин 1 ур.», «Подкласс · Варвар 3 ур.», «Увеличение характеристик · Варвар 4 ур.» — вместо счётчика; трата заряда идёт тапом по ромбу прямо из свёрнутой строки, описание, класс-источник и восстановление живут в раскрытии, залитых кнопок «Использовать» и «Сброс» не осталось; список классовых умений уехал на экран «Развитие» целиком, внизу раздела три текстовых действия «Повысить уровень», «Развитие» и «Откатить»; ресурсы класса продублированы на вкладке «Бой» — рендер общий с листом, одна разметка в двух местах; размер кости превосходства считается по уровню класса, а не по суммарному (Воин 3 / Плут 7 даёт к8, прежде давал к10); в шапке приложения и сайдбаре у мультикласса стоит полный состав классов, а поле «Класс» на листе при мультиклассе стало строкой со входом в «Развитие»; высота раздела на ширине 390 пикселей 342 против прежних 569, тач-цели 44 пикселя; ратчет хардкодов темы 537 → 514, !important 102 без роста

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/235242fd...7d134c6f) · 10 файлов, +378 −573

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7d134c6f`](https://github.com/D1MANYCH/dnd-app/commit/7d134c6f) v3.88.0: feat(sheet): раздел «Класс и развитие» переоформлен в строки — ресурсы-пипсы, некапсулированные выборы, дубль на «Бой», кость превосходства по уровню класса

**Файлы (10):**

- `style.css` +83 −310
- `app-ui.js` +123 −84
- `index.html` +70 −66
- `app-combat.js` +4 −97
- `app-progress.js` +41 −4
- `docs/RELEASES.md` +33 −5
- `data.js` +11 −3
- `app-core.js` +6 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.87.0"></a>
## v3.87.0 — 13 августа 2026

✨ меню «⋯» на вкладке «Записи» красилось в несуществующий токен --bg-card — фон получался полностью прозрачным, сквозь пункты просвечивали под-табы, а глобальное правило button добавляло каждому пункту 12 пикселей отступа снизу и рвало список; меню переведено на общий рецепт поповера (--surface-pop, размытие --pop-blur, блик --glass-hi), пунктам задан нулевой отступ и высота 40 пикселей, высота меню 291 → 231 пиксель; тот же мёртвый токен убран у липкой кнопки превью редактора на телефоне; на экране «Данные» появилась кнопка «Печать / PDF» — печатает лист открытого героя, а если с главного экрана никто не открыт, то последнего правленого

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b1253a65...235242fd) · 7 файлов, +133 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`235242fd`](https://github.com/D1MANYCH/dnd-app/commit/235242fd) v3.87.0: feat(ui): фикс поповера «Записи» и кнопка печати PDF на «Данных»

**Файлы (7):**

- `index.html` +47 −46
- `docs/RELEASES.md` +30 −5
- `style.css` +18 −4
- `app-home.js` +20 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.86.0"></a>
## v3.86.0 — 10 августа 2026

✨ развитие персонажа переехало в полноэкранный раздел «Развитие»: класс — строка с раскрытием, поэтому высота экрана не растёт с уровнем; шапка «Плут 3 / Монах 2 · 5 уровень · мастерство +3 · 3к8 + 2к8», раскрытие «Что это значит» про уровень класса против уровня персонажа, строка опыта с порогом следующего уровня (только когда опыт больше нуля), строка «Ячейки заклинаний» с правилом мультикласса, секция «Осталось выбрать» с непотраченными увеличениями характеристик, невыбранными подклассами и классовыми выборами — её нет вовсе, когда выбирать нечего, секция «Классы» с умениями по уровням своего класса и выбором подкласса на месте, секция «Дальше» с умениями следующего уровня, приростом хитов и добавлением класса с проверкой требований; тап по умению открывает экран «Об умении» с полным описанием; «План класса 1–20» строится для выбранного класса и ставит «ты здесь» на уровень класса, а не на суммарный — у Плут 2 / Монах 2 метка вставала на 4 уровень плута, где архетип уже позади, при мультиклассе над планом появился переключатель классов; ячейки заклинаний: если «Использование заклинаний» есть только у одного класса из нескольких, работает его собственная таблица — у Паладин 5 / Воин 3 это 4 ячейки первого круга и 2 второго вместо 3 по общему пулу, заведена таблица ячеек мистического рыцаря и мистического ловкача (PHB стр. 75 и 98), без неё одноклассовый мистик не получал ячеек вовсе; тестов 689 → 697

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2964ee52...b1253a65) · 16 файлов, +928 −103

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b1253a65`](https://github.com/D1MANYCH/dnd-app/commit/b1253a65) v3.86.0: feat(progress): развитие персонажа переехало в полноэкранный раздел «Развитие»

**Файлы (16):**

- `app-progress.js` +441 −0
- `index.html` +64 −45
- `rules.js` +69 −24
- `style.css` +92 −0
- `tests/rules-cases.js` +85 −0
- `app-builds.js` +44 −12
- `docs/RELEASES.md` +39 −5
- `app-hp.js` +26 −9
- `data.js` +24 −2
- `tests/theme-audit-fixture.html` +22 −1
- `app-core.js` +8 −3
- `CHANGELOG.md` +6 −1
- `app-combat.js` +3 −0
- `sw.js` +2 −1
- `tests/runner.html` +2 −0
- `tests/headless-node.js` +1 −0

</details>

<a id="v3.85.0"></a>
## v3.85.0 — 10 августа 2026

🐛 мультикласс считался по первому классу: почти весь расчёт брал char.class (всегда первый класс) и char.level (сумму уровней), теперь уровень класса и уровень персонажа разведены; ресурсы второго класса не появлялись вовсе — у Плут 2 / Монах 2 не было очков ци, у Воин 1 / Варвар 4 не было ярости, а лимиты считались по суммарному уровню, из-за чего «Наложение рук» Паладина 2 давало пул 25 хитов вместо 10, теперь каждый ресурс считается по уровню своего класса и пассивные блоки выводятся по каждому классу; увеличение характеристик бралось по расписанию первого класса против суммарного уровня и всплывало на уровнях, которых класс не заработал — расписания переехали в общую таблицу ASI_LEVELS, отметка о потраченном АСИ хранится по классу и его уровню в char.asiUsed, схема персонажа 33 → 34 с миграцией старых отметок и записью в журнал того, что разложить не удалось; безбронная защита Варвара и Монаха, «Мастер на все руки» и прибавка Барда к инициативе работали, только если класс стоял первым — теперь из любой позиции; по «Книге Игрока» 2014 исправлено ещё два расхождения: монах со щитом получал и безбронную защиту, и бонус щита, хотя со щитом умение не действует вовсе (стр. 77), у варвара щит разрешён (стр. 48), а при связке Варвар + Монах действует умение класса, взятого первым (стр. 164); добавлена таблица порогов опыта 1–20 (стр. 15) и расчёт остатка до следующего уровня; тестов 665 → 689

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7e402b80...2964ee52) · 15 файлов, +1300 −126

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2964ee52`](https://github.com/D1MANYCH/dnd-app/commit/2964ee52) v3.85.0: fix(rules): мультикласс считался по первому классу — уровень класса и уровень персонажа разведены, ресурсы и АСИ по каждому классу отдельно

**Файлы (15):**

- `tests/style-progress-mockups.html` +704 −0
- `tests/rules-cases.js` +159 −0
- `tests/headless.js` +96 −4
- `rules.js` +90 −4
- `index.html` +45 −45
- `app-ui.js` +49 −31
- `docs/RELEASES.md` +38 −5
- `app-combat.js` +22 −15
- `app-asi.js` +22 −10
- `app-migrate.js` +32 −0
- `data.js` +23 −4
- `app-hp.js` +12 −6
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `class-choices.js` +1 −0

</details>

<a id="v3.84.0"></a>
## v3.84.0 — 8 августа 2026

✨ блок хитов в правом рельсе переоформлен из коробок в строку: четыре контурные кнопки −5, −1, +1 и +5, поле ввода с рамкой и заливкой и две залитые кнопки «− Урон» и «+ Лечение» занимали весь блок — теперь это одна строка с ромбом раскрытия, пресеты 1, 5, 10 и 20 стоят в свёрнутой строке и применяют урон сразу, а поле и текстовые действия «Нанести» и «Вылечить» живут в раскрытии; строка раскрывается сама, пока текущие хиты меньше максимума, уважает ручное сворачивание до полного здоровья и при нуле хитов становится «Лечение» без пресетов — те же правила, что у раздела «Здоровье и Бой» на листе, классы пресетов, поля и действий общие с ним; полоса хитов уменьшена с капсулы 8 пикселей с закруглением до волосяной линии 2 пикселя, трёхцветный градиент заливки заменён сплошным цветом с порогами на четверти и половине; высота блока в свёрнутом виде 131 пиксель, тач-цели 44 пикселя; коробочных элементов на листе не осталось вовсе; ратчет хардкодов темы 537 и !important 102 без роста

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b7f729d4...7e402b80) · 7 файлов, +160 −98

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7e402b80`](https://github.com/D1MANYCH/dnd-app/commit/7e402b80) v3.84.0: feat(hp): блок хитов в правом рельсе переоформлен из коробок в строку: четыре контурные кнопки −5, −1, +1 и +5, поле ввода с рамкой и заливкой и две залитые кнопки «− Урон» и «+ Лечение» занимали весь блок — теперь это одна строка с ромбом раскрытия, пресеты 1, 5, 10 и 20 стоят в свёрнутой строке и применяют урон сразу, а поле и текстовые действия «Нанести» и «Вылечить» живут в раскрытии; строка раскрывается сама, пока текущие хиты меньше максимума, уважает ручное сворачивание до полного здоровья и при нуле хитов становится «Лечение» без пресетов — те же правила, что у раздела «Здоровье и Бой» на листе, классы пресетов, поля и действий общие с ним; полоса хитов уменьшена с капсулы 8 пикселей с закруглением до волосяной линии 2 пикселя, трёхцветный градиент заливки заменён сплошным цветом с порогами на четверти и половине; высота блока в свёрнутом виде 131 пиксель, тач-цели 44 пикселя; коробочных элементов на листе не осталось вовсе; ратчет хардкодов темы 537 и !important 102 без роста

**Файлы (7):**

- `index.html` +45 −45
- `app-desktop.js` +48 −12
- `style.css` +20 −32
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.83.0"></a>
## v3.83.0 — 8 августа 2026

✨ раздел «Здоровье и Бой» переоформлен из коробок в строки: селектор брони, три поля КД, инициативы и скорости, дисплей хитов с полями максимума и временных, две зеркальные панели «Урон» и «Лечение» с восемью пресетами и блок костей хитов занимали около 980 пикселей высоты — теперь это шапка «текущие / максимум» со сводкой боя через точку-разделитель, полоса хитов уменьшена с капсулы до волосяной линии и четыре строки с ромбом раскрытия: урон, броня, кости хитов, отдых; пресеты 1, 5, 10 и 20 стоят в свёрнутой строке урона и применяют урон сразу, лечение, временные хиты и максимум живут в раскрытии с одним общим полем ввода вместо двух; строка урона раскрывается сама, пока текущие хиты меньше максимума, и уважает ручное сворачивание до полного здоровья; при нуле хитов строка становится «Лечение» без пресетов, а спасброски от смерти переехали из отдельной карточки внутрь раздела на её место, их отметки стали ромбами вместо квадратов 40 пикселей; кости хитов показаны ромбами-пипсами прямо в свёрнутой строке, отдых и история хитов — текстовыми действиями в раскрытии; высота раздела на ширине 390 пикселей 431 против прежних 980, тач-цели 44 пикселя; ратчет хардкодов темы 581 → 537, !important 106 → 102

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bb483a6f...b7f729d4) · 11 файлов, +1133 −677

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b7f729d4`](https://github.com/D1MANYCH/dnd-app/commit/b7f729d4) v3.83.0: feat(hp): раздел «Здоровье и Бой» переоформлен из коробок в строки: селектор брони, три поля КД, инициативы и скорости, дисплей хитов с полями максимума и временных, две зеркальные панели «Урон» и «Лечение» с восемью пресетами и блок костей хитов занимали около 980 пикселей высоты — теперь это шапка «текущие / максимум» со сводкой боя через точку-разделитель, полоса хитов уменьшена с капсулы до волосяной линии и четыре строки с ромбом раскрытия: урон, броня, кости хитов, отдых; пресеты 1, 5, 10 и 20 стоят в свёрнутой строке урона и применяют урон сразу, лечение, временные хиты и максимум живут в раскрытии с одним общим полем ввода вместо двух; строка урона раскрывается сама, пока текущие хиты меньше максимума, и уважает ручное сворачивание до полного здоровья; при нуле хитов строка становится «Лечение» без пресетов, а спасброски от смерти переехали из отдельной карточки внутрь раздела на её место, их отметки стали ромбами вместо квадратов 40 пикселей; кости хитов показаны ромбами-пипсами прямо в свёрнутой строке, отдых и история хитов — текстовыми действиями в раскрытии; высота раздела на ширине 390 пикселей 431 против прежних 980, тач-цели 44 пикселя; ратчет хардкодов темы 581 → 537, !important 106 → 102

**Файлы (11):**

- `style.css` +227 −499
- `tests/style-hp-mockups.html` +594 −0
- `index.html` +155 −152
- `app-hp.js` +98 −14
- `docs/RELEASES.md` +34 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `tests/theme-audit-fixture.html` +3 −1
- `tools/theme-baseline.json` +2 −2
- `app-combat.js` +3 −0
- `sw.js` +1 −1

</details>

<a id="v3.82.0"></a>
## v3.82.0 — 8 августа 2026

🐛 починены знаки раскрытия и попадание пальцем: у трёх разделов листа — «Условия и Статусы», «Временные Эффекты», «Сопротивления к урону» — заголовок стоял у правого края, а ромб у левого, потому что от прежней стрелки осталась разгонка краёв; ромб и заголовок снова рядом, сам знак увеличен с 6 до 9 пикселей и переведён на общий рецепт с половинной заливкой вместо полной; строчные знаки выросли с 7 до 8 пикселей, шестипиксельные в правом рельсе и в окне «О версии» — до 8; в состояниях и временных эффектах раскрытие описания и наложение больше не делят одно касание: описание раскрывает вся строка высотой 44 пикселя, а наложение переехало на отдельное действие «Наложить» / «Снять» («Включить» / «Выключить» у эффектов) с такой же зоной 44 пикселя, шапки разделов тоже 44; временные эффекты переоформлены из плиток 160 пикселей с заливками в строки, тип показан словом «Бафф» или «Дебафф» цветом вместо залитой плашки, описание и длительность ушли в раскрытие; на телефоне список состояний стоял в две колонки и действие переносилось под название — теперь одна колонка до 1100 пикселей; ратчет хардкодов темы 571 → 567.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/37c113c6...bb483a6f) · 8 файлов, +231 −132

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`bb483a6f`](https://github.com/D1MANYCH/dnd-app/commit/bb483a6f) v3.82.0: fix(theme): починены знаки раскрытия и попадание пальцем: у трёх разделов листа — «Условия и Статусы», «Временные Эффекты», «Сопротивления к урону» — заголовок стоял у правого края, а ромб у левого, потому что от прежней стрелки осталась разгонка краёв; ромб и заголовок снова рядом, сам знак увеличен с 6 до 9 пикселей и переведён на общий рецепт с половинной заливкой вместо полной; строчные знаки выросли с 7 до 8 пикселей, шестипиксельные в правом рельсе и в окне «О версии» — до 8; в состояниях и временных эффектах раскрытие описания и наложение больше не делят одно касание: описание раскрывает вся строка высотой 44 пикселя, а наложение переехало на отдельное действие «Наложить» / «Снять» («Включить» / «Выключить» у эффектов) с такой же зоной 44 пикселя, шапки разделов тоже 44; временные эффекты переоформлены из плиток 160 пикселей с заливками в строки, тип показан словом «Бафф» или «Дебафф» цветом вместо залитой плашки, описание и длительность ушли в раскрытие; на телефоне список состояний стоял в две колонки и действие переносилось под название — теперь одна колонка до 1100 пикселей; ратчет хардкодов темы 571 → 567.

**Файлы (8):**

- `style.css` +98 −64
- `index.html` +45 −45
- `app-conditions.js` +39 −13
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v3.81.0"></a>
## v3.81.0 — 8 августа 2026

✨ состояния переоформлены из плиток в список строк: картинка 88×88 в каждой плитке убрана, коробки с заливкой заменены строками с волосяным разделителем, наложенное состояние показано цветом названия и словом «наложено» справа вместо залитой подложки; описание раскрывается ромбом слева, кнопка «Подробнее» в рамке убрана вместе с обрезкой текста по четырём строкам, клик по самой строке по-прежнему накладывает и снимает состояние; от 1100 пикселей список раскладывается в две колонки; наложенные состояния в правом рельсе, всплывающем списке и строке статуса стали словами цветом категории через точку-разделитель, счётчик наложенных — числом вместо залитого кружка; иконки состояний остались в блоке истощения; ратчет хардкодов темы 581 → 571, !important 112 → 106.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6b4895ae...37c113c6) · 10 файлов, +190 −186

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`37c113c6`](https://github.com/D1MANYCH/dnd-app/commit/37c113c6) v3.81.0: feat(conditions): состояния переоформлены из плиток в список строк: картинка 88×88 в каждой плитке убрана, коробки с заливкой заменены строками с волосяным разделителем, наложенное состояние показано цветом названия и словом «наложено» справа вместо залитой подложки; описание раскрывается ромбом слева, кнопка «Подробнее» в рамке убрана вместе с обрезкой текста по четырём строкам, клик по самой строке по-прежнему накладывает и снимает состояние; от 1100 пикселей список раскладывается в две колонки; наложенные состояния в правом рельсе, всплывающем списке и строке статуса стали словами цветом категории через точку-разделитель, счётчик наложенных — числом вместо залитого кружка; иконки состояний остались в блоке истощения; ратчет хардкодов темы 581 → 571, !important 112 → 106.

**Файлы (10):**

- `style.css` +80 −105
- `index.html` +45 −45
- `docs/RELEASES.md` +33 −5
- `app-conditions.js` +13 −20
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `tools/theme-baseline.json` +2 −2
- `app-ui.js` +0 −3
- `app-core.js` +0 −2
- `sw.js` +1 −1

</details>

<a id="v3.80.0"></a>
## v3.80.0 — 8 августа 2026

✨ у строк, которые раскрываются, появился общий знак — ромб с закрашенной правой половиной, при раскрытии заливка уходит вниз одним поворотом на 90 градусов; знак заменил разнобой из «▶/▼» в сумке и заклинаниях, «▸/▾» в секциях подготовки боя, надписи «Подробнее» у состояний и «▾» у шапки характеристик, а в правом рельсе и записях полная заливка ромба уступила половинной — целиком закрашенный ромб теперь значит только потраченную ячейку заклинания; в сумке строка вещи носила два ромба сразу (категорийный слева и знак раскрытия справа) — остался один, категорийный, полузакрашенный в цвет категории; поворот ромба на наведении снят, он читался как «уже раскрыто»; у каждой характеристики в раскрытии появилось действие «О характеристике» — отдельный экран с описанием по «Книге Игрока» 2014 (стр. 175–179): что характеристика измеряет, что моделируют её проверки, от чего защищает спасбросок, за что она отвечает помимо проверок, плюс список своих навыков и текущее значение персонажа; в справке добавлен раздел «Условные знаки» с живыми ромбами, в тур по листу — шаг про знак раскрытия; нативные выпадающие списки знака не получают, у них остаётся системный шеврон.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3434da9a...6b4895ae) · 14 файлов, +927 −112

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6b4895ae`](https://github.com/D1MANYCH/dnd-app/commit/6b4895ae) v3.80.0: feat(ui): единый ромб-знак раскрытия во всех вкладках + экран «О характеристике»

**Файлы (14):**

- `tests/style-disclosure-mockups.html` +300 −0
- `tests/style-8r2-mockups.html` +263 −0
- `style.css` +138 −47
- `index.html` +83 −46
- `data.js` +54 −3
- `docs/RELEASES.md` +36 −5
- `app-combat.js` +30 −0
- `app-help.js` +12 −0
- `CHANGELOG.md` +6 −1
- `app-core.js` +2 −2
- `app-spells.js` +1 −3
- `app-inventory.js` +0 −3
- `app-party.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.79.0"></a>
## v3.79.0 — 7 августа 2026

✨ вкладка «Сумка» переоформлена в языке встречающего экрана: карточки слотов, рюкзака и кошелька заменены строками с волосяным разделителем, вещь стала плоской строкой с ромбом категории и признаками через точку-разделитель, количество вынесено правым краем, иконка категории убрана; фильтры категорий из чипов-пилюль стали строкой слов с подчёркиванием активного, полоса нагрузки уменьшена с 8px до волосяной линии, перегруз показан текстом вместо залитой плашки; кошель собран из пяти строк в порядке ценности монет (золото, платина, серебро, электрум, медь), кнопки добавления, правки, удаления, настройки и размена стали текстовыми действиями; на ширине от 1100px список вещей раскладывается в две колонки; ратчет хардкодов темы 584 → 581

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e580f944...3434da9a) · 8 файлов, +496 −314

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`ce0dd15c`](https://github.com/D1MANYCH/dnd-app/commit/ce0dd15c) chore(ci): ручной запуск workflow tests
- [`3434da9a`](https://github.com/D1MANYCH/dnd-app/commit/3434da9a) v3.79.0: feat(inventory): вкладка «Сумка» переоформлена в языке встречающего экрана: карточки слотов, рюкзака и кошелька заменены строками с волосяным разделителем, вещь стала плоской строкой с ромбом категории и признаками через точку-разделитель, количество вынесено правым краем, иконка категории убрана; фильтры категорий из чипов-пилюль стали строкой слов с подчёркиванием активного, полоса нагрузки уменьшена с 8px до волосяной линии, перегруз показан текстом вместо залитой плашки; кошель собран из пяти строк в порядке ценности монет (золото, платина, серебро, электрум, медь), кнопки добавления, правки, удаления, настройки и размена стали текстовыми действиями; на ширине от 1100px список вещей раскладывается в две колонки; ратчет хардкодов темы 584 → 581

**Файлы (8):**

- `style.css` +365 −226
- `index.html` +69 −69
- `docs/RELEASES.md` +33 −5
- `app-inventory.js` +7 −9
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `.github/workflows/tests.yml` +5 −1
- `sw.js` +1 −1

</details>

<a id="v3.78.2"></a>
## v3.78.2 — 7 августа 2026

🐛 цвета школ заклинаний переведены на токены тем: в светлой теме подписи школ на бейджах давали контраст 1.24–2.23 и практически не читались (некромантия 1.34), теперь 5.13–5.17 при сохранённых оттенках, тёмная тема не изменилась; заливки меток источника PH14 и PH24 затемнены под белый текст до 4.6 (было 2.96 и 3.20); восемь школ поставлены под автопроверку контраста в CI, пар стало 118; ратчет хардкодов 608 → 584

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2582177d...e580f944) · 8 файлов, +152 −74

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e580f944`](https://github.com/D1MANYCH/dnd-app/commit/e580f944) v3.78.2: fix(theme): цвета школ заклинаний переведены на токены тем: в светлой теме подписи школ на бейджах давали контраст 1.24–2.23 и практически не читались (некромантия 1.34), теперь 5.13–5.17 при сохранённых оттенках, тёмная тема не изменилась; заливки меток источника PH14 и PH24 затемнены под белый текст до 4.6 (было 2.96 и 3.20); восемь школ поставлены под автопроверку контраста в CI, пар стало 118; ратчет хардкодов 608 → 584

**Файлы (8):**

- `index.html` +45 −45
- `style.css` +48 −18
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `tools/theme-contrast-pairs.json` +10 −0
- `CHANGELOG.md` +6 −1
- `tools/theme-baseline.json` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.78.1"></a>
## v3.78.1 — 7 августа 2026

🐛 в светлой теме снова видны подпись кнопки «Сохранить и зафиксировать основу» и номер шага в баннере создания персонажа: перебивки старого коробочного оформления красили их белым поверх светлого фона (контраст 1.15), теперь оба узла берут цвет плоского рецепта — 6.39 в светлой теме и 4.95 в тёмной, у неактивной кнопки убрана заливка

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/40553edb...2582177d) · 7 файлов, +111 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`92f65091`](https://github.com/D1MANYCH/dnd-app/commit/92f65091) chore(ci): перезапуск CI после v3.78.0
- [`45e1454a`](https://github.com/D1MANYCH/dnd-app/commit/45e1454a) chore(ci): страховка деплоя pages — уникальное имя артефакта и таймаут очереди
- [`2582177d`](https://github.com/D1MANYCH/dnd-app/commit/2582177d) v3.78.1: fix(ui): в светлой теме снова видны подпись кнопки «Сохранить и зафиксировать основу» и номер шага в баннере создания персонажа: перебивки старого коробочного оформления красили их белым поверх светлого фона (контраст 1.15), теперь оба узла берут цвет плоского рецепта — 6.39 в светлой теме и 4.95 в тёмной, у неактивной кнопки убрана заливка

**Файлы (7):**

- `index.html` +45 −45
- `docs/RELEASES.md` +30 −4
- `data.js` +11 −3
- `.github/workflows/pages.yml` +12 −0
- `style.css` +6 −6
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.78.0"></a>
## v3.78.0 — 6 августа 2026

✨ блок характеристик на листе стал реестром: строка «имя · значение · модификатор · спасбросок», навыки и отметка владения спасброском раскрываются кликом по имени, ромб при этом заливается; лист переведён на язык встречающего экрана — карточка основы, «Здоровье и Бой», «Класс доспеха», «Владения» и прихвостни лишились коробок, поля стали строками с нижней линией, отдых, «Нанести»/«Вылечить», пресеты урона, «Бросить кость хитов» и добавление владений стали текстовыми действиями, единственной залитой кнопкой листа осталась «Повысить уровень», чипы владений стали текстом через «·» с цветом источника на токенах; список оружия переехал с листа на вкладку «Бой» и виден и до боя, и в трекере, строка атаки стала плоской, «Атака» и «Урон» — текстовыми действиями; спасброски и навыки теперь живут в строках характеристик на любой ширине, вынос в отдельные аккордеоны на телефоне убран; на 375px лист больше не шире экрана (было +49px с v3.63.0); ратчет хардкодов 637 → 610, светлых !important 117 → 116

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/58d7160b...40553edb) · 10 файлов, +818 −173

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`1f8934bc`](https://github.com/D1MANYCH/dnd-app/commit/1f8934bc) chore(ci): перезапуск деплоя pages
- [`40553edb`](https://github.com/D1MANYCH/dnd-app/commit/40553edb) v3.78.0: feat(ui): блок характеристик на листе стал реестром строк, лист переведён на язык встречающего экрана

**Файлы (10):**

- `style.css` +655 −61
- `index.html` +79 −75
- `docs/RELEASES.md` +36 −5
- `app-settings.js` +4 −19
- `app-proficiencies.js` +9 −9
- `data.js` +10 −2
- `app-combat.js` +11 −0
- `CHANGELOG.md` +6 −1
- `tests/theme-audit-fixture.html` +7 −0
- `sw.js` +1 −1

</details>

<a id="v3.77.0"></a>
## v3.77.0 — 6 августа 2026

✨ строка «Выгрузить логи сессии» на экране «Данные» отдаёт журнал текущей сессии в .txt (в шапке файла версия, время старта, URL и UA), чтобы баг-репорт можно было приложить файлом без панели Ctrl+Shift+L; в шапке выгрузки вместо «v?» пишется реальная версия (APP_VERSION объявлен как const и на window не попадал); аватар плашки последнего героя стал круглым, как на листе персонажа, — произвольная картинка больше не срезается углами ромба, а его нижний угол не наезжает на капитель «Последний герой»; в сайдбаре листа пропала горизонтальная полоса прокрутки, вылезавшая при наведении на пункт (сдвиг 8px при overflow-y:auto давал overflow-x:auto); классы screen-home и no-character стоят прямо в разметке body — в первом кадре больше не мигает раскладка листа (шапка, панель статуса, правый rail) поверх встречающего экрана

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e2b8ac05...58d7160b) · 8 файлов, +154 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`58d7160b`](https://github.com/D1MANYCH/dnd-app/commit/58d7160b) v3.77.0: feat(ui): строка «Выгрузить логи сессии» на экране «Данные» отдаёт журнал текущей сессии в .txt (в шапке файла версия, время старта, URL и UA), чтобы баг-репорт можно было приложить файлом без панели Ctrl+Shift+L; в шапке выгрузки вместо «v?» пишется реальная версия (APP_VERSION объявлен как const и на window не попадал); аватар плашки последнего героя стал круглым, как на листе персонажа, — произвольная картинка больше не срезается углами ромба, а его нижний угол не наезжает на капитель «Последний герой»; в сайдбаре листа пропала горизонтальная полоса прокрутки, вылезавшая при наведении на пункт (сдвиг 8px при overflow-y:auto давал overflow-x:auto); классы screen-home и no-character стоят прямо в разметке body — в первом кадре больше не мигает раскладка листа (шапка, панель статуса, правый rail) поверх встречающего экрана

**Файлы (8):**

- `index.html` +52 −46
- `docs/RELEASES.md` +31 −5
- `style.css` +22 −8
- `app-io.js` +18 −0
- `app-log.js` +14 −2
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.76.0"></a>
## v3.76.0 — 6 августа 2026

✨ окно обновления («Доступно обновление» и «Обновлено») переоформлено в языке встречающего экрана: тёмно-зелёная шапка с эмодзи, зелёная плашка «данные сохранятся», голубая плашка Telegram и залитая кнопка убраны — заголовок получил ромб как у экранов, строки разделены волосяным --home-rule, тип записи changelog кодирует залитый ромб на токене (--success/--danger/--info/--accent/--text-mute) вместо эмодзи с хардкод-цветом, действия «Позже», «Установить обновление» и «Отлично» стали текстовыми подписями на --accent-lo с растущим подчёркиванием при тач-таргете 44px; вход в бросок кубика перестал идти рывками — с оверлея арены снят backdrop-filter blur(10px), который не был виден за непрозрачным космо-канвасом, но пересчитывался каждый кадр появления, теперь переход считает только композитор: opacity 0.34с плюс наплыв scale 1.06→1 за 0.62с, число результата и подсказка догоняют фон с задержкой 0.14–0.2с, при prefers-reduced-motion всё выключено; dpr фона арены считается по площади оверлея (на 1440×900 замер дал 1.21 → 0.51 мс на кадр), RAF арены больше не крутится, пока оверлей броска скрыт, а DiceBox прогревается на открытии модалки, чтобы инициализация Babylon и физики не приходилась на кадры появления; добавлен тариф lowFx — при deviceMemory ≤ 4, hardwareConcurrency ≤ 4 или 24 кадрах подряд дольше 26 мс звёзд ×0.45, пыли 40 → 10, орбиты без базовых колец и хвостов, dpr 1 и 3D-кубик без теней, решение запоминается в localStorage; промис box.roll() получил .catch — сбой внутри библиотеки («Cannot read properties of undefined (reading 'setValue')») больше не вешает бросок на 10-секундный таймаут с тостом ошибки, а сразу отдаёт precomputed-результат и пересоздаёт инстанс; ратчет хардкодов 637 → 618

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ac40aa85...e2b8ac05) · 9 файлов, +495 −253

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e2b8ac05`](https://github.com/D1MANYCH/dnd-app/commit/e2b8ac05) v3.76.0: feat(ui): окно обновления переоформлено в языке встречающего экрана, вход в бросок кубика без рывков (lowFx-тариф, dpr по площади оверлея, прогрев DiceBox, .catch на box.roll()), ратчет хардкодов 637 → 618

**Файлы (9):**

- `style.css` +167 −117
- `dice-arena-bg.js` +170 −60
- `index.html` +45 −45
- `app-dice.js` +46 −5
- `docs/RELEASES.md` +32 −5
- `app-ui.js` +18 −17
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.75.1"></a>
## v3.75.1 — 6 августа 2026

🐛 плоский текст интерфейса (кнопки без заливки, строки меню, фильтры) держался на токене --accent-lo, контраст которого не проверялся ни одним чеком: в светлой теме с золотым акцентом он давал 4.36 при норме WCAG AA 4.5, а в тёмной — 3.76 у графита, 3.77 у рубина, 3.89 у аметиста, 3.94 у меди, 4.37 у изумруда и 4.47 у сапфира; семь значений подняты до 4.60 подбором по худшему из трёх фонов (--bg-0, --bg-1, --home-plate); check-theme.js получил раздел accentPairs — такие пары теперь гоняются по всем восьми пресетам акцента в обеих темах, проверяемых пар 48 → 102; крестик закрытия обучающего тура переведён с × на ✕ вслед за остальными 33; фикстура аудита тем чинена — после того как гайд билда стал экраном, она садилась на него и любой снимок вкладки показывал гайд вместо запрошенного, добавлены параметры &accent= (фиксирует пресет вместо авто-акцента по классу героя) и &screen=home

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/45b0d06b...ac40aa85) · 10 файлов, +164 −70

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ac40aa85`](https://github.com/D1MANYCH/dnd-app/commit/ac40aa85) v3.75.1: fix(theme): контраст --accent-lo по WCAG AA во всех пресетах акцента, accentPairs в check-theme.js, крестик тура ✕, фикс фикстуры аудита тем (&accent=, &screen=home)

**Файлы (10):**

- `index.html` +45 −45
- `docs/RELEASES.md` +33 −5
- `style.css` +13 −12
- `tests/theme-audit-fixture.html` +20 −1
- `tools/check-theme.js` +21 −0
- `data.js` +11 −3
- `tools/theme-contrast-pairs.json` +13 −1
- `CHANGELOG.md` +6 −1
- `app-help.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.75.0"></a>
## v3.75.0 — 3 августа 2026

✨ «Справка», «Готовые билды», «Гайд по билду» и «План развития» перестали быть модалками и стали экранами в языке встречающего меню — с ромбом у заголовка, строкой «← Назад», Escape и браузерным Back; возврат ведёт туда, откуда пришли: справка, открытая с вкладки «Бой», возвращает на «Бой», гайд, открытый из пикера билдов, — в пикер; крестики и кнопки «Отмена»/«Понятно» убраны; билд в пикере стал строкой меню с ромбом цвета класса, ролью справа и характеристиками через точку-разделитель, разделы гайда — плоскими строками с волосяным разделителем, шкала живучести d6–d12 — подписями вместо пилюль, план развития 1–20 кодирует текущий и следующий уровень рельсой слева вместо рамки с подложкой; починен гард обучающих туров: он смотрел на класс скрытой модалки и глушил туры совсем; ратчет хардкодов 662 → 637

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d04fbd4d...45b0d06b) · 12 файлов, +387 −271

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`45b0d06b`](https://github.com/D1MANYCH/dnd-app/commit/45b0d06b) v3.75.0: feat(ui): «Справка», «Готовые билды», «Гайд по билду» и «План развития» перестали быть модалками и стали экранами в языке встречающего меню — с ромбом у заголовка, строкой «← Назад», Escape и браузерным Back; возврат ведёт туда, откуда пришли: справка, открытая с вкладки «Бой», возвращает на «Бой», гайд, открытый из пикера билдов, — в пикер; крестики и кнопки «Отмена»/«Понятно» убраны; билд в пикере стал строкой меню с ромбом цвета класса, ролью справа и характеристиками через точку-разделитель, разделы гайда — плоскими строками с волосяным разделителем, шкала живучести d6–d12 — подписями вместо пилюль, план развития 1–20 кодирует текущий и следующий уровень рельсой слева вместо рамки с подложкой; починен гард обучающих туров: он смотрел на класс скрытой модалки и глушил туры совсем; ратчет хардкодов 662 → 637

**Файлы (12):**

- `style.css` +182 −129
- `index.html` +61 −80
- `app-builds.js` +26 −24
- `app-help.js` +32 −18
- `docs/RELEASES.md` +35 −5
- `app-core.js` +25 −3
- `data.js` +10 −2
- `tests/theme-audit-fixture.html` +4 −5
- `CHANGELOG.md` +6 −1
- `history-stack.js` +3 −1
- `tools/theme-baseline.json` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.74.0"></a>
## v3.74.0 — 3 августа 2026

✨ «Выбор персонажа», «Данные», «Настройки» и «О версии» перестали быть модалками и стали экранами в языке встречающего меню: въезжают и возвращаются так же, как «Продолжить», шапка и сайдбар на них скрыты, назад ведут строка «← Назад», Escape и браузерный Back; экран выбора персонажа собран как главная — герой стал строкой меню с ромбом цвета класса и подписью «класс · N ур.», справа плашка героя под курсором и фокусом с хитами, КД, заговорами и четырьмя действиями (экспорт, PDF, дублирование, удаление), сетка карточек в 2–3 колонки снята; «Настройки», открытые с листа, больше не сбрасывают персонажа и возвращают на лист; блоки и 13 под-табов «Справки» лишились коробок, кнопка тура стала строкой с рельсой; ратчет хардкодов 675 → 662, светлых !important 124 → 117

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bc5d390c...d04fbd4d) · 12 файлов, +700 −636

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`d04fbd4d`](https://github.com/D1MANYCH/dnd-app/commit/d04fbd4d) v3.74.0: feat(ui): «Выбор персонажа», «Данные», «Настройки» и «О версии» перестали быть модалками и стали экранами в языке встречающего меню: въезжают и возвращаются так же, как «Продолжить», шапка и сайдбар на них скрыты, назад ведут строка «← Назад», Escape и браузерный Back; экран выбора персонажа собран как главная — герой стал строкой меню с ромбом цвета класса и подписью «класс · N ур.», справа плашка героя под курсором и фокусом с хитами, КД, заговорами и четырьмя действиями (экспорт, PDF, дублирование, удаление), сетка карточек в 2–3 колонки снята; «Настройки», открытые с листа, больше не сбрасывают персонажа и возвращают на лист; блоки и 13 под-табов «Справки» лишились коробок, кнопка тура стала строкой с рельсой; ратчет хардкодов 675 → 662, светлых !important 124 → 117

**Файлы (12):**

- `style.css` +308 −432
- `app-core.js` +176 −79
- `index.html` +106 −76
- `docs/RELEASES.md` +35 −5
- `app-settings.js` +6 −29
- `tests/theme-audit-fixture.html` +35 −0
- `app-home.js` +9 −8
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `history-stack.js` +5 −2
- `tools/css-usage-report.js` +3 −1
- `sw.js` +1 −1

</details>

<a id="v3.73.0"></a>
## v3.73.0 — 3 августа 2026

✨ три сервисных окна в языке встречающего экрана — «Настройки», «Данные» и «О версии» лишились коробок: строка настройки стала ромбом с serif-подписью слева и выбором справа, варианты выбора превратились в подписи с растущим подчёркиванием без заливки, «Плотность» перестала стоять столбцом; шесть действий «Данных» и панель резервных копий стали плоскими строками, «Восстановить» и «＋ Создать» — текстовыми действиями; в «О версии» под-табы, четыре инфо-факта, внешние ссылки и записи чейнджлога потеряли коробки, бренд-цвета Telegram и Boosty сняты (2.5–3.2 контраста на светлой теме); выбранная редакция правил больше не оставалась неподсвеченной, строки «Данных» держат 44px касания; ратчет хардкодов 712 → 675, светлых !important 137 → 124

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1df36f27...bc5d390c) · 10 файлов, +616 −282

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`bc5d390c`](https://github.com/D1MANYCH/dnd-app/commit/bc5d390c) v3.73.0: feat(ui): три сервисных окна в языке встречающего экрана — «Настройки», «Данные» и «О версии» лишились коробок: строка настройки стала ромбом с serif-подписью слева и выбором справа, варианты выбора превратились в подписи с растущим подчёркиванием без заливки, «Плотность» перестала стоять столбцом; шесть действий «Данных» и панель резервных копий стали плоскими строками, «Восстановить» и «＋ Создать» — текстовыми действиями; в «О версии» под-табы, четыре инфо-факта, внешние ссылки и записи чейнджлога потеряли коробки, бренд-цвета Telegram и Boosty сняты (2.5–3.2 контраста на светлой теме); выбранная редакция правил больше не оставалась неподсвеченной, строки «Данных» держат 44px касания; ратчет хардкодов 712 → 675, светлых !important 137 → 124

**Файлы (10):**

- `style.css` +468 −206
- `index.html` +57 −57
- `docs/RELEASES.md` +33 −5
- `tests/theme-audit-fixture.html` +17 −0
- `.claude/launch.json` +14 −0
- `app-backup.js` +7 −7
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `tools/theme-baseline.json` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.72.0"></a>
## v3.72.0 — 2 августа 2026

✨ вкладка «Журнал» в языке встречающего экрана — карточка-обёртка и записи лишились коробок: тип события кодирует залитый ромб вместо цветной полосы слева, дата и уровень встали значением справа строки, между записями волосяной разделитель; «＋ Событие» и шесть фильтров стали текстовыми подписями с растущим подчёркиванием, активный фильтр без заливки и без рамки; на экранах уже 560px дата уходит под заголовок, иначе название рвалось на три строки; девять цветов типов записей сведены к токенам, ратчет хардкодов 713 → 712

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1a7962c2...1df36f27) · 10 файлов, +288 −110

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1df36f27`](https://github.com/D1MANYCH/dnd-app/commit/1df36f27) v3.72.0: feat(ui): вкладка «Журнал» в языке встречающего экрана — карточка-обёртка и записи лишились коробок: тип события кодирует залитый ромб вместо цветной полосы слева, дата и уровень встали значением справа строки, между записями волосяной разделитель; «＋ Событие» и шесть фильтров стали текстовыми подписями с растущим подчёркиванием, активный фильтр без заливки и без рамки; на экранах уже 560px дата уходит под заголовок, иначе название рвалось на три строки; девять цветов типов записей сведены к токенам, ратчет хардкодов 713 → 712

**Файлы (10):**

- `style.css` +155 −51
- `index.html` +45 −45
- `docs/RELEASES.md` +33 −5
- `tests/theme-audit-fixture.html` +21 −0
- `app-ui.js` +9 −4
- `data.js` +10 −2
- `.claude/launch.json` +7 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v3.71.0"></a>
## v3.71.0 — 2 августа 2026

✨ переходы между экранами: уходящий экран улетает в сторону, входящий приезжает навстречу — вперёд (меню → выбор персонажа → лист) влево/справа, кнопка «←» и браузерный Back зеркально; уходящий экран на время полёта фиксируется по своим прежним координатам, чтобы не толкать входящий; модалки меню «Данные», «Настройки» и «О версии» въезжают справа как под-меню, само меню отъезжает влево и притухает; при системной настройке «меньше движения» переходы не проигрываются

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3a3ea054...1a7962c2) · 9 файлов, +257 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1a7962c2`](https://github.com/D1MANYCH/dnd-app/commit/1a7962c2) v3.71.0: feat(ui): переходы между экранами: уходящий экран улетает в сторону, входящий приезжает навстречу — вперёд (меню → выбор персонажа → лист) влево/вправо, кнопка «←» и браузерный Back зеркально; уходящий экран на время полёта фиксируется по своим прежним координатам, чтобы не толкать входящий; модалки меню «Данные», «Настройки» и «О версии» въезжают справа как под-меню, само меню отъезжает влево и притухает; при системной настройке «меньше движения» переходы не проигрываются

**Файлы (9):**

- `app-core.js` +97 −5
- `index.html` +45 −45
- `style.css` +62 −0
- `docs/RELEASES.md` +32 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-settings.js` +3 −0
- `history-stack.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.70.0"></a>
## v3.70.0 — 2 августа 2026

✨ вкладка «Записи» в языке встречающего экрана — секции предыстории и записи стали плоскими строками без карточек: ромб-маркер вместо шеврона и цветной полосы, закреплённая запись помечена залитым ромбом, значение «N симв.» справа, теги текстом через точку-разделитель; под-табы и MD-тулбар потеряли коробки и получили растущее подчёркивание, поля ввода облегчены, добавлен каскад появления; крупные ромб-марки у имени героя на встречающем экране и в шапке бокового меню сняты; 12 светлых перебивок !important удалены, ратчет хардкодов 815 → 713, !important светлой темы 156 → 137

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c8be4043...3a3ea054) · 9 файлов, +654 −212

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3a3ea054`](https://github.com/D1MANYCH/dnd-app/commit/3a3ea054) v3.70.0: feat(ui): вкладка «Записи» в языке встречающего экрана — секции предыстории и записи стали плоскими строками без карточек: ромб-маркер вместо шеврона и цветной полосы, закреплённая запись помечена залитым ромбом, значение «N симв.» справа, теги текстом через точку-разделитель; под-табы и MD-тулбар потеряли коробки и получили растущее подчёркивание, поля ввода облегчены, добавлен каскад появления; крупные ромб-марки у имени героя на встречающем экране и в шапке бокового меню сняты; 12 светлых перебивок !important удалены, ратчет хардкодов 815 → 713, !important светлой темы 156 → 137

**Файлы (9):**

- `style.css` +535 −151
- `index.html` +45 −47
- `docs/RELEASES.md` +32 −5
- `tests/theme-audit-fixture.html` +18 −0
- `data.js` +10 −2
- `app-notes.js` +5 −3
- `CHANGELOG.md` +6 −1
- `tools/theme-baseline.json` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.69.0"></a>
## v3.69.0 — 2 августа 2026

✨ правый rail в языке встречающего экрана — всегда видны хиты и бросок d20, остальное четыре плоские строки-сводки со значением справа: класс доспеха, уровень, ячейки, состояния; строки раскрываются на месте (кубики d4–d12, полоски ячеек по кругам, бейджи состояний), пять карточек-коробок и мини-чипы КД/уровня/вдохновения сняты, вдохновение стало ромбом строки «Уровень», добавлены ромб-маркер, растущее подчёркивание и каскад появления как в боковом меню; ратчет хардкодов 819 → 815

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/918f4181...c8be4043) · 8 файлов, +362 −154

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c8be4043`](https://github.com/D1MANYCH/dnd-app/commit/c8be4043) v3.69.0: feat(ui): правый rail в языке встречающего экрана — всегда видны хиты и бросок d20, остальное четыре плоские строки-сводки со значением справа: класс доспеха, уровень, ячейки, состояния; строки раскрываются на месте (кубики d4–d12, полоски ячеек по кругам, бейджи состояний), пять карточек-коробок и мини-чипы КД/уровня/вдохновения сняты, вдохновение стало ромбом строки «Уровень», добавлены ромб-маркер, растущее подчёркивание и каскад появления как в боковом меню; ратчет хардкодов 819 → 815

**Файлы (8):**

- `style.css` +180 −59
- `app-desktop.js` +88 −40
- `index.html` +45 −45
- `docs/RELEASES.md` +31 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v3.68.0"></a>
## v3.68.0 — 2 августа 2026

✨ боковое меню в языке встречающего экрана — плоские строки без коробок: ромб-маркер, подпись serif и растущее подчёркивание, группы «Персонаж» / «Кампания» / «Сервис» вместо разделителей, шапка с ромбом и подзаголовком «класс · раса», кнопка настроек без рамки; активный пункт на --accent-lo без подложки (контраст 4.19 → 4.74), высота строки 44px, снят 31 !important; имя персонажа в сайдбаре больше не застревает на «Персонаж» на ПК

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/97724aaf...918f4181) · 8 файлов, +283 −154

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`918f4181`](https://github.com/D1MANYCH/dnd-app/commit/918f4181) v3.68.0: feat(ui): боковое меню в языке встречающего экрана — плоские строки без коробок: ромб-маркер, подпись serif и растущее подчёркивание, группы «Персонаж» / «Кампания» / «Сервис» вместо разделителей, шапка с ромбом и подзаголовком «класс · раса», кнопка настроек без рамки; активный пункт на --accent-lo без подложки (контраст 4.19 → 4.74), высота строки 44px, снят 31 !important; имя персонажа в сайдбаре больше не застревает на «Персонаж» на ПК

**Файлы (8):**

- `style.css` +148 −82
- `index.html` +65 −57
- `docs/RELEASES.md` +31 −5
- `app-core.js` +19 −3
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `tools/theme-baseline.json` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.67.0"></a>
## v3.67.0 — 1 августа 2026

✨ вкладка «Мир» в языке встречающего экрана — разделы и участники стали плоскими строками без карточек и рамок, чипы сведены к тексту через точку-разделитель, тип участника отмечает ромб вместо цветной полосы; на экране от 1100px участники раскладываются в колонки, шапка «Мой персонаж» от 700px разворачивается в строку; текстовые действия переведены на --accent-lo, контраст в светлой теме 3.55 → 5.03; цветовые хардкоды вкладки сведены к токенам

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c51ee90f...97724aaf) · 11 файлов, +394 −120

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`97724aaf`](https://github.com/D1MANYCH/dnd-app/commit/97724aaf) v3.67.0: feat(ui): вкладка «Мир» — плоские строки без карточек и рамок, чипы через точку-разделитель, ромб вместо цветной полосы, колонки от 1100px, строка «Мой персонаж» от 700px, действия на --accent-lo (контраст 3.55 → 5.03), хардкоды на токены

**Файлы (11):**

- `style.css` +258 −54
- `index.html` +45 −45
- `docs/RELEASES.md` +34 −5
- `app-party.js` +10 −8
- `tests/theme-audit-fixture.html` +17 −0
- `data.js` +11 −3
- `.claude/launch.json` +7 −0
- `CHANGELOG.md` +6 −1
- `app-ui.js` +4 −2
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v3.66.0"></a>
## v3.66.0 — 31 июля 2026

✨ единый вид вкладки «Бой» — строки сбора участников, секции и строки трекера на общую подложку, чипы раунда и повторных тиков без заливки, контурная навигация хода, цвета урона/лечения и инициативы на токены темы, каскад появления; заголовки секций сбора больше не теряют контраст в светлой теме

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7084083d...c51ee90f) · 9 файлов, +180 −92

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c51ee90f`](https://github.com/D1MANYCH/dnd-app/commit/c51ee90f) v3.66.0: feat(ui): единый вид вкладки «Бой» — строки сбора участников, секции и строки трекера на общую подложку, чипы раунда и повторных тиков без заливки, контурная навигация хода, цвета урона/лечения и инициативы на токены темы, каскад появления; заголовки секций сбора больше не теряют контраст в светлой теме

**Файлы (9):**

- `style.css` +71 −33
- `index.html` +45 −45
- `docs/RELEASES.md` +32 −5
- `data.js` +10 −2
- `app-party.js` +7 −4
- `.claude/launch.json` +7 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v3.65.0"></a>
## v3.65.0 — 31 июля 2026

✨ единый вид вкладки «Сумка» — вложенные блоки на общую подложку, плоские чипы и контурные фильтры, цвета настройки и зарядов на токены темы, каскад появления; в светлой теме крупная цифра монеты больше не обрамляется рамкой

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fc927aca...7084083d) · 7 файлов, +185 −121

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7084083d`](https://github.com/D1MANYCH/dnd-app/commit/7084083d) v3.65.0: feat(ui): единый вид вкладки «Сумка» — вложенные блоки на общую подложку, плоские чипы и контурные фильтры, цвета настройки и зарядов на токены темы, каскад появления; в светлой теме крупная цифра монеты больше не обрамляется рамкой

**Файлы (7):**

- `style.css` +92 −66
- `index.html` +45 −45
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v3.64.0"></a>
## v3.64.0 — 31 июля 2026

✨ единый вид вкладки «Заклинания» — вложенные блоки на общую подложку, заголовки уровней плоскими строками, цвета концентрации и ритуала на токен темы, каскад появления

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/26dec929...fc927aca) · 7 файлов, +204 −150

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`fc927aca`](https://github.com/D1MANYCH/dnd-app/commit/fc927aca) v3.64.0: feat(ui): единый вид вкладки «Заклинания» — вложенные блоки на общую подложку, заголовки уровней плоскими строками, цвета концентрации и ритуала на токен темы, каскад появления

**Файлы (7):**

- `style.css` +111 −95
- `index.html` +45 −45
- `docs/RELEASES.md` +30 −5
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v3.63.1"></a>
## v3.63.1 — 31 июля 2026

🐛 Характеристики на телефоне: строки спасбросков и навыков внутри карточки больше не растягивают страницу по горизонтали (вылет 49px на 375px, 18px на 320px)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/34ae65cd...26dec929) · 6 файлов, +110 −55

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`26dec929`](https://github.com/D1MANYCH/dnd-app/commit/26dec929) v3.63.1: fix(style): характеристики на телефоне — строки спасбросков и навыков внутри карточки больше не растягивают страницу по горизонтали (вылет 49px на 375px, 18px на 320px)

**Файлы (6):**

- `index.html` +45 −45
- `docs/RELEASES.md` +28 −5
- `style.css` +20 −1
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.63.0"></a>
## v3.63.0 — 31 июля 2026

✨ Вкладка «Лист» приведена к общему виду: блок «Класс Доспеха» и четыре свёрнутых раздела стали такими же карточками, как соседние, вложенные коробки внутри карточек заменены плоскими строками с тонкими разделителями — во «Владениях» их было три одна в другой; панели «Урон» и «Лечение» больше не залиты цветом, у них остался только контур; при переходе на вкладку блоки появляются каскадом

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bc5cd99a...34ae65cd) · 8 файлов, +211 −137

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`4d65ead1`](https://github.com/D1MANYCH/dnd-app/commit/4d65ead1) chore(dev): скилл release описывает ожидание CI и обязательный пост-анонс
- [`34ae65cd`](https://github.com/D1MANYCH/dnd-app/commit/34ae65cd) v3.63.0: feat(ui): единый вид вкладки «Лист» — карточки, плоские строки, каскад

**Файлы (8):**

- `style.css` +104 −79
- `index.html` +45 −45
- `docs/RELEASES.md` +33 −5
- `.claude/skills/release/SKILL.md` +11 −3
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v3.62.0"></a>
## v3.62.0 — 31 июля 2026

✨ Иконки вместо эмодзи в интерфейсе: подписи кнопок, шапки секций, заголовки окон и пустые списки рисуются линейными SVG (набор 99 иконок); у игровых данных — состояний, школ магии, типов монстров — значки прежние. Кнопки спокойнее: вторичные действия контурные, сплошная заливка остаётся у одного действия на экран

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d0a3340f...bc5cd99a) · 26 файлов, +722 −545

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`bc5cd99a`](https://github.com/D1MANYCH/dnd-app/commit/bc5cd99a) v3.62.0: feat(ui): SVG-иконки вместо эмодзи в хроме и спокойная палитра кнопок

**Файлы (26):**

- `index.html` +228 −223
- `style.css` +95 −30
- `app-help.js` +59 −59
- `docs/RELEASES.md` +55 −12
- `app-hp.js` +31 −31
- `app-proficiencies.js` +33 −27
- `app-party.js` +29 −24
- `app-spells.js` +24 −24
- `app-inventory.js` +22 −22
- `icons.js` +39 −0
- `app-combat.js` +19 −19
- `app-ui.js` +19 −19
- `app-builds.js` +14 −14
- `app-core.js` +9 −9
- `app-conditions.js` +7 −7
- `data.js` +11 −3
- `app-desktop.js` +5 −5
- `app-asi.js` +4 −4
- `app-home.js` +4 −4
- `app-notes.js` +4 −4
- `CHANGELOG.md` +6 −1
- `app-backup.js` +1 −1
- `app-cast-effects.js` +1 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1
- `tests/headless-node.js` +1 −0

</details>

<a id="v3.61.0"></a>
## v3.61.0 — 30 июля 2026

✨ Единый стиль интерфейса: serif-заголовки с ромбовидными маркерами вместо эмодзи, облегчённые карточки, одинаковые оболочка и анимация у всех модальных окон, плавное подчёркивание пунктов меню; в светлой теме затемнение под модалками больше не чернит страницу

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1a865611...d0a3340f) · 18 файлов, +1385 −183

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`e25e6d2e`](https://github.com/D1MANYCH/dnd-app/commit/e25e6d2e) chore(dev): агенты releaser/relpost/content, команда /ship и Stop-хук
- [`61aea109`](https://github.com/D1MANYCH/dnd-app/commit/61aea109) chore(dev): /ship разбирает изменения сам, releaser умеет коммит без bump
- [`d0a3340f`](https://github.com/D1MANYCH/dnd-app/commit/d0a3340f) v3.61.0: feat(ui): единый визуальный язык интерфейса

**Файлы (18):**

- `tests/style-kit.html` +627 −0
- `index.html` +112 −112
- `style.css` +168 −21
- `.claude/agents/releaser.md` +102 −4
- `.claude/commands/ship.md` +81 −20
- `tools/check-uncommitted-hook.js` +65 −0
- `.claude/agents/content.md` +64 −0
- `docs/RELEASES.md` +48 −7
- `.claude/agents/relpost.md` +54 −0
- `.claude/skills/faza/SKILL.md` +15 −6
- `CLAUDE.md` +10 −4
- `data.js` +11 −3
- `.claude/settings.json` +11 −0
- `CHANGELOG.md` +6 −1
- `icons.js` +5 −1
- `app-notes.js` +3 −1
- `tools/theme-baseline.json` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.60.0"></a>
## v3.60.0 — 27 июля 2026

✨ Встречающий экран во всё окно: меню Продолжить / Новый персонаж / Выбор персонажа / Данные / Настройки / О версии, список персонажей отдельным экраном

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/cf9b583b...1a865611) · 18 файлов, +1261 −104

<details><summary>Коммиты и файлы</summary>

**Коммиты (5):**

- [`96b3e6f3`](https://github.com/D1MANYCH/dnd-app/commit/96b3e6f3) chore(dev): авторевью пул-реквестов в GitHub Actions
- [`f53c327c`](https://github.com/D1MANYCH/dnd-app/commit/f53c327c) chore(dev): ревьюер PR сам гоняет тесты и инвариант
- [`31f35571`](https://github.com/D1MANYCH/dnd-app/commit/31f35571) chore(dev): инвариант ловит подключения без ?v= и вне FILES_TO_CACHE
- [`d6ca34fb`](https://github.com/D1MANYCH/dnd-app/commit/d6ca34fb) chore(dev): генератор релиз-поста — патч первой ссылкой, без дубля
- [`1a865611`](https://github.com/D1MANYCH/dnd-app/commit/1a865611) v3.60.0: feat(ui): встречающий экран во всё окно

**Файлы (18):**

- `style.css` +371 −0
- `app-home.js` +266 −0
- `index.html` +174 −55
- `.github/workflows/claude-code-review.yml` +107 −3
- `tests/headless.js` +95 −0
- `app-core.js` +60 −12
- `tools/check-invariant.js` +62 −1
- `docs/RELEASES.md` +47 −4
- `app-help.js` +22 −13
- `data.js` +19 −3
- `history-stack.js` +10 −5
- `CHANGELOG.md` +11 −1
- `app-party.js` +7 −0
- `tools/gen-release-post.js` +4 −3
- `CLAUDE.md` +2 −2
- `sw.js` +2 −1
- `.github/workflows/tests.yml` +1 −1
- `tests/headless-node.js` +1 −0

</details>

<a id="v3.59.0"></a>
## v3.59.0 — 27 июля 2026

✨ Новый стартовый экран: плашка последнего героя и меню приключения — продолжить, создать по билду или с нуля, бестиарий, кости, данные

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.58.20"></a>
## v3.58.20 — 26 июля 2026

🐛 Короткий отдых не даёт потратить костей хитов больше, чем осталось в запасе (PHB стр. 186). Истощение снижается длинным отдыхом только если персонаж поел и попил (PHB стр. 291) — в окне отдыха появился флажок, он виден только при истощении.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0803f7c9...cf9b583b) · 10 файлов, +224 −79

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`c5518982`](https://github.com/D1MANYCH/dnd-app/commit/c5518982) chore(docs): точная запись v3.58.19 в подробном логе
- [`cf9b583b`](https://github.com/D1MANYCH/dnd-app/commit/cf9b583b) v3.58.20: fix(rules): короткий отдых по остатку костей, истощение при еде и питье

**Файлы (10):**

- `index.html` +48 −44
- `docs/ARCHITECTURE.md` +37 −15
- `docs/RELEASES.md` +40 −5
- `tests/rules-cases.js` +39 −0
- `rules.js` +19 −4
- `app-hp.js` +19 −3
- `data.js` +10 −2
- `CLAUDE.md` +5 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.58.19"></a>
## v3.58.19 — 26 июля 2026

🐛 Длинный отдых на 0 хитов больше не даёт преимуществ (PHB стр. 186): rulesLongRest возвращает отказ и не меняет персонажа — ХП, кости хитов, ячейки, истощение и спасброски от смерти остаются как были. В окне отдыха кнопка подтверждения гаснет с причиной, в confirmRest продублирована страховка. Короткий отдых не гейтится: требование «хотя бы 1 хит в начале» книга предъявляет только к продолжительному отдыху. Тесты 650 → 653.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9778ee01...0803f7c9) · 13 файлов, +344 −55

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`85dbda8e`](https://github.com/D1MANYCH/dnd-app/commit/85dbda8e) chore(docs): точная запись v3.58.18 в подробном логе
- [`8adba1e7`](https://github.com/D1MANYCH/dnd-app/commit/8adba1e7) chore(dev): сабагент-судья правил dnd-rules + команда /rules
- [`0803f7c9`](https://github.com/D1MANYCH/dnd-app/commit/0803f7c9) v3.58.19: fix(rules): длинный отдых требует хотя бы 1 хит в начале (PHB стр. 186)

**Файлы (13):**

- `.claude/agents/dnd-rules.md` +97 −0
- `index.html` +44 −44
- `tools/phb-search.py` +69 −0
- `tests/rules-cases.js` +38 −0
- `docs/RELEASES.md` +32 −4
- `app-hp.js` +18 −3
- `rules.js` +21 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `.claude/commands/rules.md` +5 −0
- `.claude/skills/faza/SKILL.md` +2 −0
- `sw.js` +1 −1
- `CLAUDE.md` +1 −0

</details>

<a id="v3.58.18"></a>
## v3.58.18 — 26 июля 2026

✨ Вкладка «Изменения»: длинные записи сворачиваются с раскрытием по кнопке «ещё», у каждой версии появилась ссылка на подробный лог релизов — коммиты, изменённые файлы и полный патч

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/88fa813e...9778ee01) · 16 файлов, +8162 −63

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9778ee01`](https://github.com/D1MANYCH/dnd-app/commit/9778ee01) v3.58.18: feat(ui): краткие записи в «Изменениях» + подробный лог релизов

**Файлы (16):**

- `docs/RELEASES.md` +7555 −0
- `tools/gen-release-log.js` +287 −0
- `tools/gen-release-post.js` +98 −0
- `index.html` +48 −44
- `style.css` +55 −0
- `app-ui.js` +38 −7
- `.claude/skills/release/SKILL.md` +19 −4
- `data.js` +10 −2
- `docs/ARCHITECTURE.md` +11 −1
- `tools/bump-version.js` +11 −0
- `.claude/commands/relpost.md` +10 −0
- `CLAUDE.md` +8 −1
- `CHANGELOG.md` +7 −1
- `README.md` +2 −1
- `tools/gen-changelog.js` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.58.17"></a>
## v3.58.17 — 26 июля 2026

🔧 Код разбит на модули: миграции, билды, импорт/экспорт, броски, оформление, АСИ, состояния, эффекты кастов, владения — вынесены из app-core.js, app-ui.js и app-combat.js в 9 отдельных файлов. Поведение не менялось.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/68a088d2...88fa813e) · 18 файлов, +6622 −6424

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`d3d47e42`](https://github.com/D1MANYCH/dnd-app/commit/d3d47e42) chore(tests): браузерный раннер догнал node — 650/650 вместо 468 при 14 красных
- [`88fa813e`](https://github.com/D1MANYCH/dnd-app/commit/88fa813e) v3.58.17: chore(code): дробление app-core/app-ui/app-combat на 9 модулей

**Файлы (18):**

- `app-core.js` +0 −2799
- `app-ui.js` +0 −2179
- `app-builds.js` +1590 −0
- `app-combat.js` +0 −1404
- `app-dice.js` +1134 −0
- `app-migrate.js` +853 −0
- `app-settings.js` +644 −0
- `app-proficiencies.js` +619 −0
- `app-conditions.js` +453 −0
- `app-asi.js` +416 −0
- `app-io.js` +368 −0
- `app-cast-effects.js` +347 −0
- `tests/runner.html` +119 −3
- `index.html` +44 −35
- `data.js` +10 −2
- `sw.js` +10 −1
- `tests/headless-node.js` +9 −0
- `CHANGELOG.md` +6 −1

</details>

<a id="v3.58.16"></a>
## v3.58.16 — 26 июля 2026

🐛 Отдых по книге: у мультикласса с Колдуном короткий отдых возвращает только ячейки пакта, длинный отдых восстанавливает минимум одну кость хитов и гасит временные ХП, кость при отрицательном Телосложении лечит минимум 0. Страница проверок — 49 кейсов, те же проверки идут в тестах

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2475140c...68a088d2) · 10 файлов, +452 −47

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`68a088d2`](https://github.com/D1MANYCH/dnd-app/commit/68a088d2) v3.58.16: fix(rules): отдых по книге + проверки ломавшихся механик

**Файлы (10):**

- `tests/rules-cases.js` +373 −0
- `index.html` +35 −35
- `rules.js` +11 −6
- `data.js` +11 −3
- `tests/headless.js` +10 −0
- `CHANGELOG.md` +6 −1
- `tests/runner.html` +3 −1
- `sw.js` +1 −1
- `tests.html` +1 −0
- `tests/headless-node.js` +1 −0

</details>

<a id="v3.58.15"></a>
## v3.58.15 — 25 июля 2026

🔧 Расчёты правил вынесены в rules.js: модификаторы, бонус мастерства, навыки и экспертиза, КД, инициатива, владения, отдых, ячейки. Добавлена страница проверок tests.html

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c2bb3831...2475140c) · 13 файлов, +1217 −623

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2475140c`](https://github.com/D1MANYCH/dnd-app/commit/2475140c) v3.58.15: chore(rules): фаза 5 — чистые расчёты в rules.js + страница проверок

**Файлы (13):**

- `rules.js` +642 −0
- `app-combat.js` +21 −440
- `tests.html` +266 −0
- `tests/rules-cases.js` +199 −0
- `app-hp.js` +15 −95
- `index.html` +36 −34
- `app-core.js` +0 −50
- `data.js` +20 −2
- `.claude/launch.json` +7 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +2 −1
- `tests/runner.html` +2 −0
- `tests/headless-node.js` +1 −0

</details>

<a id="v3.58.14"></a>
## v3.58.14 — 25 июля 2026

🐛 Инициатива: лист персонажа и трекер боя считают её одинаково. В листе теперь учитывается бонус от черт (например, «Бдительный» +5), в бою — половина бонуса мастерства Барда («Мастер на все руки»). Расчёт один на оба места.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4588f25a...c2bb3831) · 7 файлов, +113 −43

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c2bb3831`](https://github.com/D1MANYCH/dnd-app/commit/c2bb3831) v3.58.14: fix(combat): единый расчёт инициативы для листа и трекера боя

**Файлы (7):**

- `index.html` +34 −34
- `tests/headless.js` +50 −0
- `app-combat.js` +9 −3
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-party.js` +3 −2
- `sw.js` +1 −1

</details>

<a id="v3.58.13"></a>
## v3.58.13 — 25 июля 2026

🐛 Валидатор билдов: убрана вторая копия таблицы алиасов предысторий (ложный warn на 13 билдов в консоли). Единый источник — BACKGROUND_ALIASES в data.js.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8a31c2e7...4588f25a) · 22 файлов, +572 −135

<details><summary>Коммиты и файлы</summary>

**Коммиты (6):**

- [`6d88a44e`](https://github.com/D1MANYCH/dnd-app/commit/6d88a44e) chore(docs): SETUP-PLAN.md — план настройки проекта (фазы 0–8)
- [`3f849853`](https://github.com/D1MANYCH/dnd-app/commit/3f849853) chore(docs): CLAUDE.md 98 → 53 строки + блок «Соглашения по коду»
- [`7ea90cc7`](https://github.com/D1MANYCH/dnd-app/commit/7ea90cc7) chore(hooks): хук node --check + условный sw-guard, конфиг .claude в репо
- [`6cdaac93`](https://github.com/D1MANYCH/dnd-app/commit/6cdaac93) chore(claude): скилл «фаза» — процедура работы над фазой
- [`3adf09fe`](https://github.com/D1MANYCH/dnd-app/commit/3adf09fe) chore(claude): фаза 4 — превью на autoPort:false, находки скриншота в verify-ui
- [`4588f25a`](https://github.com/D1MANYCH/dnd-app/commit/4588f25a) v3.58.13: fix(builds): единая таблица алиасов предысторий BACKGROUND_ALIASES

**Файлы (22):**

- `CLAUDE.md` +32 −77
- `SETUP-PLAN.md` +101 −0
- `.claude/skills/faza/SKILL.md` +78 −0
- `index.html` +34 −34
- `tools/check-sw-hook.js` +58 −0
- `.claude/settings.json` +55 −0
- `tools/check-syntax-hook.js` +53 −0
- `tests/headless.js` +31 −0
- `data.js` +26 −3
- `.claude/templates/phase-plan.md` +24 −0
- `.claude/skills/verify-ui/SKILL.md` +14 −1
- `character-builds.js` +6 −9
- `.claude/launch.json` +13 −1
- `.claude/commands/preflight.md` +12 −0
- `app-core.js` +4 −8
- `CHANGELOG.md` +6 −1
- `.claude/commands/bump.md` +5 −0
- `.claude/commands/done.md` +5 −0
- `.claude/commands/phase.md` +5 −0
- `.gitignore` +5 −0
- `.claude/commands/test.md` +4 −0
- `sw.js` +1 −1

</details>

<a id="v3.58.12"></a>
## v3.58.12 — 24 июля 2026

✨ 9 подклассов Tasha's на полную глубину: Путь зверя (Варвар), Коллегия созидания и Коллегия красноречия (Бард), Домен порядка/мира/сумерек (Жрец), Псионический воин и Рунический рыцарь (Воин), Путь милосердия (Монах) — фичи по уровням, заклинания доменов, выбор рун, метка источника Tasha's

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ba8519f7...8a31c2e7) · 5 файлов, +188 −46

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`8a31c2e7`](https://github.com/D1MANYCH/dnd-app/commit/8a31c2e7) v3.58.12: feat(subclasses): 9 подклассов Tasha's (партия 1) на полную глубину

**Файлы (5):**

- `data.js` +93 −10
- `index.html` +34 −34
- `subclass-choices-data.js` +54 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.58.11"></a>
## v3.58.11 — 24 июля 2026

✨ метка источника подкласса (PHB/дополнение/авторский) в выборе, повышении уровня и плане класса; +20 подклассов из «Всё о Ксанафаре» (XGtE) — фичи по уровням, заклинания и владения

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9faa426b...ba8519f7) · 9 файлов, +420 −54

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ba8519f7`](https://github.com/D1MANYCH/dnd-app/commit/ba8519f7) v3.58.11: feat(subclasses): метка источника подкласса + 20 подклассов XGtE

**Файлы (9):**

- `data.js` +237 −14
- `subclass-choices-data.js` +127 −0
- `index.html` +34 −34
- `app-combat.js` +6 −1
- `CHANGELOG.md` +6 −1
- `app-core.js` +3 −2
- `app-hp.js` +4 −1
- `style.css` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.58.10"></a>
## v3.58.10 — 24 июля 2026

✨ плавающий чип активных эффектов заклинаний на всех вкладках: снятие эффекта (✕) и кнопки хода «Ход» (6с) / «Минута» с тиком длительностей и авто-снятием истёкших; окно «Повышение уровня» прокручивается на телефоне (низ с кнопками больше не обрезается)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1afd2292...9faa426b) · 9 файлов, +326 −43

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9faa426b`](https://github.com/D1MANYCH/dnd-app/commit/9faa426b) v3.58.10: feat(ui): плавающий чип активных эффектов заклинаний (снятие ✕ + кнопки «Ход»/«Минута» с тиком длительностей) + окно «Повышение уровня» прокручивается на телефоне

**Файлы (9):**

- `app-combat.js` +124 −0
- `style.css` +121 −2
- `index.html` +54 −34
- `data.js` +11 −3
- `app-party.js` +5 −2
- `CHANGELOG.md` +6 −1
- `app-core.js` +2 −0
- `app-spells.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.58.9"></a>
## v3.58.9 — 23 июля 2026

✨ HB-7 — экспорт/импорт своих заклинаний: своё заклинание уезжает с персонажем и доливается при импорте в другой профиль (ремап id при коллизии, перепривязка mySpells/prepared); импорт файла заклинаний больше не затирает книжную базу, а доливает только своё; нормализация импорта (кламп уровня 0–9, source по умолчанию PH14)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/849ff1d9...1afd2292) · 6 файлов, +289 −50

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1afd2292`](https://github.com/D1MANYCH/dnd-app/commit/1afd2292) v3.58.9: feat(spells): HB-7 — экспорт/импорт своих заклинаний: перенос с персонажем + долив при импорте (ремап id при коллизии), importSpells не затирает базу

**Файлы (6):**

- `app-core.js` +135 −12
- `tests/headless.js` +103 −0
- `index.html` +34 −34
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.58.8"></a>
## v3.58.8 — 23 июля 2026

✨ HB-6 — конструктор своего оружия: создать/править/удалить, сохранение в свой каталог

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ab34ec4e...849ff1d9) · 7 файлов, +409 −74

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`849ff1d9`](https://github.com/D1MANYCH/dnd-app/commit/849ff1d9) v3.58.8: feat(inventory): HB-6 — конструктор своего оружия: создать/править/удалить, сохранение в свой каталог

**Файлы (7):**

- `app-inventory.js` +150 −34
- `tests/headless.js` +159 −0
- `index.html` +60 −36
- `style.css` +23 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.58.7"></a>
## v3.58.7 — 23 июля 2026

✨ Задел под своё оружие: хранилище в персонаже (схема 33), каталог пикера сливает своё оружие с книжным, фильтр «Мои» и признак «Своё» на карточке; владение своим оружием считается по его категории

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/69b23e3d...ab34ec4e) · 8 файлов, +250 −52

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ab34ec4e`](https://github.com/D1MANYCH/dnd-app/commit/ab34ec4e) v3.58.7: feat(inventory): HB-5 — хранилище своего оружия (схема 33) + каталог на чтении

**Файлы (8):**

- `tests/headless.js` +143 −3
- `index.html` +37 −34
- `app-inventory.js` +39 −8
- `data.js` +13 −4
- `app-core.js` +7 −0
- `CHANGELOG.md` +6 −1
- `style.css` +4 −1
- `sw.js` +1 −1

</details>

<a id="v3.58.6"></a>
## v3.58.6 — 21 июля 2026

✨ HB-4: у своих заклинаний заработала кнопка «Использовать» — урон, лечение и временные ХП с апкастом, типом урона, спасброском или броском атаки

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b282771d...69b23e3d) · 7 файлов, +483 −41

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`69b23e3d`](https://github.com/D1MANYCH/dnd-app/commit/69b23e3d) v3.58.6: feat(spells): HB-4 — рабочее «Использовать» у своих заклинаний

**Файлы (7):**

- `tests/headless.js` +211 −0
- `app-spells.js` +143 −2
- `index.html` +85 −34
- `spell-effects.js` +26 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.58.5"></a>
## v3.58.5 — 20 июля 2026

✨ HB-3 — правка и удаление своих заклинаний

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b6a77251...b282771d) · 7 файлов, +524 −55

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b282771d`](https://github.com/D1MANYCH/dnd-app/commit/b282771d) v3.58.5: feat(spells): HB-3 — правка и удаление своих заклинаний

**Файлы (7):**

- `tests/headless.js` +282 −1
- `app-spells.js` +158 −16
- `index.html` +34 −34
- `style.css` +33 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.58.4"></a>
## v3.58.4 — 20 июля 2026

✨ HB-2: форма своего заклинания — выбор школы и нескольких классов, сброс всех полей, ограничение длины и предупреждение о совпадении имени

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2dbe882b...b6a77251) · 8 файлов, +358 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b6a77251`](https://github.com/D1MANYCH/dnd-app/commit/b6a77251) v3.58.4: feat(spells): HB-2 — школа, классы и валидация в форме своего заклинания

**Файлы (8):**

- `tests/headless.js` +169 −0
- `index.html` +69 −47
- `app-spells.js` +80 −6
- `.claude/skills/verify-ui/SKILL.md` +16 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +7 −0
- `sw.js` +1 −1

</details>

<a id="v3.58.3"></a>
## v3.58.3 — 20 июля 2026

✨ HB-1: свои заклинания помечены бейджем «🏠 Своё» в поиске и в списке персонажа — признак проставляется и ранее созданным; запись без поля source больше не роняет поиск

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ae55d031...2dbe882b) · 8 файлов, +237 −42

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2dbe882b`](https://github.com/D1MANYCH/dnd-app/commit/2dbe882b) v3.58.3: feat(spells): HB-1 — признак «своё» у хомбрю-заклинаний

**Файлы (8):**

- `tests/headless.js` +144 −0
- `index.html` +34 −34
- `app-core.js` +21 −0
- `app-spells.js` +14 −4
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +7 −0
- `sw.js` +1 −1

</details>

<a id="v3.58.2"></a>
## v3.58.2 — 20 июля 2026

🐛 Мета-теги: убран амперсанд из title/og:title/description — часть площадок дважды экранировала его и показывала «D&amp;D» в карточке ссылки

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/34d70744...ae55d031) · 4 файла, +60 −47

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ae55d031`](https://github.com/D1MANYCH/dnd-app/commit/ae55d031) v3.58.2: fix(meta): убран амперсанд из мета-тегов превью

**Файлы (4):**

- `index.html` +42 −42
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.58.1"></a>
## v3.58.1 — 19 июля 2026

🐛 Кошель: показатель веса монет подписан «Вес:» — раньше голое число рядом с монетами читалось как денежная сумма

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/12410380...34d70744) · 7 файлов, +60 −44

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`b091fc29`](https://github.com/D1MANYCH/dnd-app/commit/b091fc29) chore(docs): README — актуализация до v3.58.0
- [`34d70744`](https://github.com/D1MANYCH/dnd-app/commit/34d70744) v3.58.1: fix(inventory): подпись «Вес:» у показателя веса монет

**Файлы (7):**

- `index.html` +35 −35
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `README.md` +4 −2
- `app-inventory.js` +2 −2
- `tests/headless.js` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.58.0"></a>
## v3.58.0 — 19 июля 2026

✨ CAST-11 — добивка дескрипторов: таблица заклинаний 111 → 164 ключа. Кары и райдеры оружия (Гневная/Громовая/Палящая/Клеймящая/Ослепляющая/Оглушающая/Изгоняющая кара, Опутывающий удар, Поглощение стихий, Град шипов, Молниевая стрела, Мантия крестоносца, Стихийное оружие, Источник лунного света, Корона звёзд) — урон бросается кнопкой по попаданию, а не в момент каста. Зоны с повторным тиком (Завеса стрел, Шипы, Голод Хадара, Стена ветров, Эвардовы чёрные щупальца, Нашествие насекомых, Стена клинков, Терновая стена, Запрет, Замедленный огненный шар, Воспламеняющая туча, Смертный ужас). Клинки-конструкты (Горящий клинок, Теневой клинок, Длань Бигби, Меч Морденкайнена, Дуговой клинок). Прямой урон (Призыв заграждения, Охранные руны, Кислотная сфера, Призыв залпа, Разрушительная волна, Отилюков ледяной шар, Ледяная стена, Радужные брызги, Солнечный ожог, Цунами, Слово Силы: смерть в PH24). Заговоры Звёздная искра и Чародейский взрыв (7 вариантов типа урона). Чипы дебаффов: Паутина, Смятение, Воображаемая сила, Усыпление, Заражение, Слабоумие. Призыв Верного пса Морденкайнена. Поля repeat.icon/repeat.label — подпись «⚔️ … · по попаданию» вместо «🔁 … · повтор». Тесты 508.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bfe6469b...12410380) · 8 файлов, +506 −51

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`12410380`](https://github.com/D1MANYCH/dnd-app/commit/12410380) v3.58.0: feat(spells): CAST-11 — добивка дескрипторов, план CAST закрыт

**Файлы (8):**

- `spell-effects.js` +277 −2
- `tests/headless.js` +169 −8
- `index.html` +34 −34
- `data.js` +10 −2
- `app-spells.js` +5 −2
- `CHANGELOG.md` +6 −1
- `app-party.js` +4 −1
- `sw.js` +1 −1

</details>

<a id="v3.57.0"></a>
## v3.57.0 — 19 июля 2026

✨ CAST-10 — дебаффы чипом на участнике трекера боя: слой «эффект на цели» (p.debuffs в BATTLE_DATA) — карточка EFFECTS_DATA вешалась только на себя, теперь участник боя получает чип под строкой ХП; поле debuff в дескрипторе spell-effects.js (id/name/icon/color/save/attack/hint/targets/targetsUpcast) + чистый хелпер debuffTargetCount, 9 ключей (Порча 3 цели +1 за уровень, Сглаз, Огонь фей, Метка охотника, Замедление, Проклятие + новые Луч слабости с броском атаки, Глухота/слепота с выбором варианта, Удержание личности) — таблица 111 ключей; пикер целей (мультивыбор с лимитом от уровня ячейки, одна цель — клик применяет сразу), снятие по концентрации/раундам/отдыху вместе с экземпляром каста и вручную кликом по чипу; остаток ⏳ живёт в экземпляре, второго таймера нет

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/66498cd8...bfe6469b) · 12 файлов, +696 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`bfe6469b`](https://github.com/D1MANYCH/dnd-app/commit/bfe6469b) v3.57.0: feat(spells): CAST-10 — дебаффы чипом на участнике трекера боя

**Файлы (12):**

- `tests/headless.js` +208 −2
- `app-party.js` +204 −0
- `app-spells.js` +83 −10
- `spell-effects.js` +66 −6
- `index.html` +34 −34
- `tests/theme-audit-fixture.html` +43 −0
- `style.css` +36 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-combat.js` +4 −0
- `CLAUDE.md` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.56.0"></a>
## v3.56.0 — 19 июля 2026

✨ CAST-9 — повторные тики урона по ходам: заклинания, бьющие каждый раунд («Ведьмин снаряд», «Раскалённый металл», «Пылающий шар», «Божественное оружие», зоны «Духовные стражи»/«Огненная стена»/«Облако смерти»), получают кнопку повтора в шапке трекера боя; остаток концентрации чипом рядом с «Раунд N»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/64bcd45e...66498cd8) · 11 файлов, +475 −69

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`66498cd8`](https://github.com/D1MANYCH/dnd-app/commit/66498cd8) v3.56.0: feat(spells): CAST-9 — повторные тики урона по ходам и концентрация в шапке боя

**Файлы (11):**

- `tests/headless.js` +209 −1
- `app-spells.js` +75 −11
- `spell-effects.js` +58 −16
- `index.html` +36 −34
- `app-party.js` +44 −0
- `tests/theme-audit-fixture.html` +19 −0
- `data.js` +11 −3
- `style.css` +12 −2
- `CHANGELOG.md` +6 −1
- `app-combat.js` +4 −0
- `sw.js` +1 −1

</details>

<a id="v3.55.0"></a>
## v3.55.0 — 18 июля 2026

✨ CAST-8 — варианты каста и добивка дескрипторов урона: мини-чузер варианта после выбора ячейки у «Защиты от энергии» (тип урона), «Огненного щита» (тёплый/холодный), «Увеличения/уменьшения» (режим), «Проклятия» (эффект) и «Цветного шарика» (тип урона) — выбор пишется в экземпляр каста и виден в бейдже карточки, сетке эффектов и подписи броска урона; +15 дескрипторов урона (Брызги кислоты, Терновый кнут, Сотворение пламени, Цветной шарик, Руки Хадара, Раскалённый металл, Пылающий шар, Мельфова кислотная стрела, Духовные стражи, Огненная стена, Воображаемый убийца, Небесный огонь, Облако смерти, Распад, Солнечный луч) — таблица 107 ключей; тесты 484 (БЛОК 42)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b8115309...64bcd45e) · 11 файлов, +397 −59

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`64bcd45e`](https://github.com/D1MANYCH/dnd-app/commit/64bcd45e) v3.55.0: feat(spells): CAST-8 — варианты каста и добивка дескрипторов урона

**Файлы (11):**

- `tests/headless.js` +159 −0
- `app-spells.js` +83 −13
- `index.html` +34 −34
- `spell-effects.js` +60 −4
- `tests/theme-audit-fixture.html` +22 −0
- `style.css` +14 −0
- `data.js` +10 −2
- `app-combat.js` +7 −3
- `CHANGELOG.md` +6 −1
- `CLAUDE.md` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.54.0"></a>
## v3.54.0 — 18 июля 2026

✨ CAST-7: боевой цикл до конца — бросок атаки заклинанием (флаг attack, d20 + бонус атаки заклинаний, нат. 1 — промах без урона, нат. 20 — удвоение кубов через critFormula; volley — один бросок на мультилучевой залп; 11 заклинаний-атак, «Ядовитые брызги» атака только в PH24) и применение урона к цели трекера боя (пикер участника после броска, минус ХП в BATTLE_DATA + авто-статус wounded/heavy/dying/dead по шкале % ХП, при halfOnSave — переключатель «полный/половина» с живым превью ХП; вне боя бросок остаётся информационным)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bd2ac22e...b8115309) · 11 файлов, +432 −62

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b8115309`](https://github.com/D1MANYCH/dnd-app/commit/b8115309) v3.54.0: feat(spells): CAST-7 — боевой цикл до конца: бросок атаки заклинанием и урон в цель трекера

**Файлы (11):**

- `tests/headless.js` +128 −0
- `app-party.js` +121 −0
- `index.html` +34 −34
- `spell-effects.js` +35 −17
- `app-spells.js` +45 −6
- `style.css` +29 −0
- `tests/theme-audit-fixture.html` +22 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `CLAUDE.md` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.53.0"></a>
## v3.53.0 — 18 июля 2026

✨ CAST-6 — добивка эффектов кастов: +20 карточек EFFECTS_DATA (Щит веры +2 КД через generic-ветку calculateAC, Невидимость, Высшая невидимость, Полёт, Каменная кожа, Защита от энергии, Дубовая кора, Свобода перемещения, Защита от смерти, Огненный щит, Паучье лазание, Тёмное зрение, Видение невидимого, Скороход, Поспешное отступление, Защита от яда, Подводное дыхание, Хождение по воде, Газообразная форма, Увеличение/уменьшение) с маппингом заклинаний в spell-effects.js — таблица 93 ключа; бейдж «Активно · ⏳N рд» на карточке заклинания с живым эффектом каста (ставится при касте, обновляется на месте при тике раундов/снятии/отдыхе без перерисовки списка — updateSpellActiveBadges); spell-effects.js в карте файлов CLAUDE.md

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fda951ef...bd2ac22e) · 11 файлов, +236 −39

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`bd2ac22e`](https://github.com/D1MANYCH/dnd-app/commit/bd2ac22e) v3.53.0: feat(spells): CAST-6 — добивка эффектов кастов: +20 карточек EFFECTS_DATA (Щит веры +2 КД через generic-ветку calculateAC, Невидимость, Высшая невидимость, Полёт, Каменная кожа, Защита от энергии, Дубовая кора, Свобода перемещения, Защита от смерти, Огненный щит, Паучье лазание, Тёмное зрение, Видение невидимого, Скороход, Поспешное отступление, Защита от яда, Подводное дыхание, Хождение по воде, Газообразная форма, Увеличение/уменьшение) с маппингом заклинаний в spell-effects.js — таблица 93 ключа; бейдж «Активно · ⏳N рд» на карточке заклинания с живым эффектом каста (ставится при касте, обновляется на месте при тике раундов/снятии/отдыхе без перерисовки списка — updateSpellActiveBadges); spell-effects.js в карте файлов CLAUDE.md; тесты 469 (БЛОК 40, 5 шт.)

**Файлы (11):**

- `tests/headless.js` +87 −0
- `index.html` +34 −34
- `app-spells.js` +33 −0
- `data.js` +31 −2
- `spell-effects.js` +24 −0
- `style.css` +15 −0
- `CHANGELOG.md` +6 −1
- `CLAUDE.md` +2 −1
- `app-combat.js` +2 −0
- `sw.js` +1 −1
- `app-party.js` +1 −0

</details>

<a id="v3.52.0"></a>
## v3.52.0 — 18 июля 2026

✨ CAST-5 — призывы от кастов: «Использовать» открывает модалку спутника с предзаполнением (openPrefilledCompanionModal), источники — пикер форм фамильяра, SRD-бестиарий с ленивой загрузкой и статичные префиллы с byLevel-оверрайдами по уровню ячейки (buildCompanionPrefill); конец/смена концентрации и экспирация — тост «существо исчезает», спутник из списка не удаляется; +10 заклинаний-призывов: Поиск скакуна («Потусторонний скакун» PH24 — КД 10+N, ХП 5+10×N, урон 1к8+N от ячейки, полёт с 4+), Призрачный скакун, Невидимый слуга, Восставший труп, Призыв животных/лесных обитателей/малых элементалей/элементаля/феи/небожителя; переработанные в PH24 «Призыв …» без модалки (bySource)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6ee3c4fa...fda951ef) · 9 файлов, +341 −47

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`fda951ef`](https://github.com/D1MANYCH/dnd-app/commit/fda951ef) v3.52.0: feat(spells): CAST-5 — призывы от кастов: «Использовать» открывает модалку спутника с предзаполнением (openPrefilledCompanionModal), источники — пикер форм фамильяра, SRD-бестиарий с ленивой загрузкой и статичные префиллы с byLevel-оверрайдами по уровню ячейки (buildCompanionPrefill); конец/смена концентрации и экспирация — тост «существо исчезает», спутник из списка не удаляется; +10 заклинаний-призывов: Поиск скакуна («Потусторонний скакун» PH24 — КД 10+N, ХП 5+10×N, урон 1к8+N от ячейки, полёт с 4+), Призрачный скакун, Невидимый слуга, Восставший труп, Призыв животных/лесных обитателей/малых элементалей/элементаля/феи/небожителя; переработанные в PH24 «Призыв …» без модалки (bySource)

**Файлы (9):**

- `tests/headless.js` +123 −0
- `spell-effects.js` +106 −4
- `index.html` +34 −34
- `app-spells.js` +37 −3
- `app-ui.js` +16 −0
- `data.js` +11 −3
- `app-combat.js` +7 −1
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.51.0"></a>
## v3.51.0 — 17 июля 2026

✨ CAST-4 — броски урона от кастов: «Использовать» бросает формулу урона 3D-кубами с подписью уровня ячейки, заговоры растут по уровню персонажа (тиры 5/11/17), при спасброске — тост «Спасбросок ЛОВ/ТЕЛ/…, СЛ N, половина при успехе»; чистая damageFormulaFor + 33 заклинания урона с расхождениями редакций через bySource (Нанесение ран, Ведьмин снаряд, Леденящее прикосновение, Злая насмешка, Ядовитые брызги PH24)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/65b380a0...6ee3c4fa) · 7 файлов, +232 −40

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6ee3c4fa`](https://github.com/D1MANYCH/dnd-app/commit/6ee3c4fa) v3.51.0: feat(spells): CAST-4 — броски урона от кастов: «Использовать» бросает формулу урона 3D-кубами с подписью уровня ячейки, заговоры растут по уровню персонажа (тиры 5/11/17), при спасброске — тост «Спасбросок ЛОВ/ТЕЛ/…, СЛ N, половина при успехе»; чистая damageFormulaFor + 33 заклинания урона с расхождениями редакций через bySource (Нанесение ран, Ведьмин снаряд, Леденящее прикосновение, Злая насмешка, Ядовитые брызги PH24)

**Файлы (7):**

- `spell-effects.js` +84 −2
- `tests/headless.js` +70 −0
- `index.html` +34 −34
- `app-spells.js` +27 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.50.0"></a>
## v3.50.0 — 17 июля 2026

✨ CAST-3 — лечение и временные ХП от кастов: «Использовать» бросает формулу лечения 3D-кубами (апкаст ячейкой + модификатор заклинательной характеристики, плоские без броска — «Полное исцеление») и применяет к ХП; временные ХП по правилу max («Псевдожизнь», «Доспех Агатиса»), «Подмога» +5/ур. к максимуму и текущим ХП с откатом на длинном отдыхе; 10 заклинаний лечения/врем. ХП с формулами обеих редакций (bySource PH14/PH24); универсальный rollFormula поверх арены

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/34df7d03...65b380a0) · 11 файлов, +481 −84

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`65b380a0`](https://github.com/D1MANYCH/dnd-app/commit/65b380a0) v3.50.0: feat(spells): CAST-3 — лечение и временные ХП от кастов: «Использовать» бросает формулу лечения 3D-кубами (апкаст ячейкой + мод. заклинательной характеристики, плоские без броска — «Полное исцеление»), временные ХП по правилу max («Псевдожизнь», «Доспех Агатиса»), «Подмога» +5/ур. к максимуму и текущим ХП с откатом на длинном отдыхе; 10 заклинаний с формулами обеих редакций (bySource PH14/PH24); rollFormula на window; фикс recalculateHP — живые бонусы максимума поверх авто-расчёта

**Файлы (11):**

- `tests/headless.js` +172 −9
- `app-spells.js` +115 −15
- `index.html` +34 −34
- `app-ui.js` +39 −14
- `app-combat.js` +49 −1
- `spell-effects.js` +37 −3
- `app-hp.js` +11 −4
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `tests/headless-node.js` +7 −0
- `sw.js` +1 −1

</details>

<a id="v3.49.0"></a>
## v3.49.0 — 17 июля 2026

✨ CAST-2 — счётчик раундов боя: бейдж «Раунд N» в трекере, смена круга инициативы тикает длительности кастов (минутные эффекты истекают с тостом и гашением концентрации), короткий отдых снимает раундовые/минутные эффекты — часовые переживают, шаг назад откатывает раунд не ниже 1

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/009e7eca...34df7d03) · 11 файлов, +256 −47

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`34df7d03`](https://github.com/D1MANYCH/dnd-app/commit/34df7d03) v3.49.0: feat(combat): CAST-2 — счётчик раундов боя: бейдж «Раунд N» в трекере, смена круга инициативы тикает длительности кастов (минутные эффекты истекают с гашением концентрации), короткий отдых снимает раундовые/минутные эффекты (часовые переживают), шаг назад откатывает раунд не ниже 1

**Файлы (11):**

- `tests/headless.js` +95 −0
- `index.html` +35 −34
- `app-party.js` +53 −5
- `app-combat.js` +23 −0
- `tests/theme-audit-fixture.html` +20 −0
- `data.js` +11 −3
- `app-hp.js` +7 −2
- `CHANGELOG.md` +6 −1
- `app-core.js` +3 −1
- `style.css` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.48.0"></a>
## v3.48.0 — 16 июля 2026

✨ CAST-1 — заклинания вешают эффекты: «Использовать» применяет карточку эффекта (18 заклинаний: Доспехи мага, Ускорение, Благословение, Сглаз, Замедление и др.) и открывает призыв фамильяра; смена/конец концентрации и длинный отдых снимают свои эффекты; ручное снятие карточки синхронно чистит трекер; в сетке эффектов — остаток «⏳ N рд»; фикс: КД больше не задваивается от «Доспеха мага» без брони (13+ЛОВ+3)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7a3fe577...009e7eca) · 9 файлов, +348 −44

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`009e7eca`](https://github.com/D1MANYCH/dnd-app/commit/009e7eca) v3.48.0: feat(spells): CAST-1 — мост баффов: «Использовать» вешает эффекты (18 заклинаний + фамильяр), снятие по смене/концу концентрации и длинному отдыху, остаток в раундах в сетке эффектов; фикс двойного КД «Доспеха мага» без брони

**Файлы (9):**

- `tests/headless.js` +167 −0
- `index.html` +34 −34
- `app-combat.js` +54 −3
- `app-spells.js` +49 −1
- `spell-effects.js` +23 −2
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-hp.js` +4 −0
- `sw.js` +1 −1

</details>

<a id="v3.47.0"></a>
## v3.47.0 — 16 июля 2026

🔧 CAST-0 — фундамент механики применения заклинаний: таблица spell-effects.js («заклинание → эффект», хелперы формул и длительностей), поле activeSpellEffects у персонажа (схема 32)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0c50b4fd...7a3fe577) · 8 файлов, +256 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`7a3fe577`](https://github.com/D1MANYCH/dnd-app/commit/7a3fe577) v3.47.0: chore(core): CAST-0 — фундамент механики применения заклинаний (spell-effects.js, activeSpellEffects, схема 32)

**Файлы (8):**

- `tests/headless.js` +112 −19
- `spell-effects.js` +82 −0
- `index.html` +34 −33
- `data.js` +12 −3
- `app-core.js` +7 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +2 −1
- `tests/headless-node.js` +1 −0

</details>

<a id="v3.46.0"></a>
## v3.46.0 — 16 июля 2026

✨ Вкладка заклинаний: кнопка «Использовать» — заговор без ячейки, уровневое заклинание тратит ячейку с выбором уровня при апкасте (учёт пакт-ячеек колдуна), для prep-классов только подготовленные, авто-концентрация; фикс: ряд кнопок карточки заклинания переносится на телефоне (кнопка «Подготовить» обрезалась)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ecda84ed...0c50b4fd) · 8 файлов, +302 −40

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0c50b4fd`](https://github.com/D1MANYCH/dnd-app/commit/0c50b4fd) v3.46.0: feat(spells): кнопка «Использовать» в карточке заклинания — трата ячейки с выбором уровня; фикс обрезанных кнопок на телефоне

**Файлы (8):**

- `app-spells.js` +106 −0
- `tests/headless.js` +77 −0
- `index.html` +41 −33
- `style.css` +44 −2
- `tests/theme-audit-fixture.html` +16 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.45.0"></a>
## v3.45.0 — 13 июля 2026

✨ E24-1 — правила и состояния редакции 2024: CONDITIONS_2024 (истощение единым счётчиком −2×степень/−5 фт, смерть на 6; переписаны состояния), вкладка Бой по редакции персонажа, «Героическое вдохновение», глоссарий и справка edition-aware

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c81a19b2...ecda84ed) · 11 файлов, +312 −75

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ecda84ed`](https://github.com/D1MANYCH/dnd-app/commit/ecda84ed) v3.45.0: feat(core): E24-1 — правила и состояния редакции 2024

**Файлы (11):**

- `index.html` +64 −33
- `tests/headless.js` +86 −5
- `app-core.js` +44 −26
- `data-2024.js` +42 −2
- `app-combat.js` +31 −3
- `glossary-data.js` +24 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-party.js` +3 −1
- `app-help.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.44.2"></a>
## v3.44.2 — 13 июля 2026

🐛 Окно последнего броска (лента вне модалки, #quick-roll-strip) переоформлено: вместо безымянной пилюли — карточка с заголовком «Последний бросок», крупным чипом последнего результата (метка + число) и рядом компактных чипов недавних бросков; крит (нат.20) зелёным, провал (нат.1) красным в обеих темах. Фикс: чипы-кнопки наследовали глобальный button{width:100%} и первый растягивался на всю ширину, выталкивая остальные в overflow — добавлен сброс width:auto.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4a8e5d34...c81a19b2) · 5 файлов, +99 −64

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`c81a19b2`](https://github.com/D1MANYCH/dnd-app/commit/c81a19b2) v3.44.2: fix(ui): окно последнего броска — карточка с заголовком «Последний бросок» вместо безымянной пилюли

**Файлы (5):**

- `index.html` +41 −37
- `style.css` +41 −23
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.44.1"></a>
## v3.44.1 — 13 июля 2026

🐛 Свёрнутая карточка заклинания на телефоне: возвращена подпись школы рядом с цветной иконкой (пряталась с UI5-5, но ряд бейджей теперь на отдельной строке под именем — место есть), иконки классов 20→22px, ряд бейджей переносится при переполнении. Модалка кубиков на ПК: 9 чипов формулы (6 костей + 3 оператора) в один ряд равной ширины вместо переноса ⌫ на вторую строку; кнопка × стала кругом 36×36 (был эллипс 40×36 — базовый .modal-close задавал min-width:40px, а dice-правило переопределяло только width). Счётчик «Подготовлено» у паладина: подсказка «ХАР + ½ ур.» вместо «ХАР + ур.» (паладин готовит мод + половину уровня по PHB 2014; сам расчёт был верным).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/efd9aa6f...4a8e5d34) · 6 файлов, +82 −49

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4a8e5d34`](https://github.com/D1MANYCH/dnd-app/commit/4a8e5d34) v3.44.1: fix(ui): подпись школы в свёрнутой карточке заклинания на телефоне; чипы формулы кубиков в один ряд + круглая кнопка × на ПК; подсказка подготовки паладина «½ ур.»

**Файлы (6):**

- `index.html` +33 −33
- `style.css` +27 −10
- `data.js` +10 −2
- `app-spells.js` +5 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.44.0"></a>
## v3.44.0 — 13 июля 2026

✨ E24-0 (фундамент редакции 2024): редакция стала свойством персонажа — char.edition '2014'|'2024'. Реестр EDITION_DATA + резолвер edData(char) с ленивой сборкой набора 2014 (обход порядка загрузки: CLASS_CHOICES/SUBCLASS_CHOICES грузятся после data.js); registerEdition2024() наполняет '2024' в будущих фазах, call-sites переводятся на edData по мере расхождения таблиц. Миграция schema 30→31: существующим персонажам edition='2014'. Тумблер редакции на главной = редакция по умолчанию для новых персонажей; выбор 2024 за dev-флагом localStorage.dnd_e24_beta='1' (без флага кнопка «в разработке»). Бейдж «2024» в списке и шапке листа (только для 2024-персонажей). Скелет data-2024.js (lazy, ensureEdition2024) — в E24-0 '2024' ≡ '2014'. Тесты 411 (БЛОК 32).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/595696ec...efd9aa6f) · 10 файлов, +410 −64

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`efd9aa6f`](https://github.com/D1MANYCH/dnd-app/commit/efd9aa6f) v3.44.0: feat(core): E24-0 — фундамент редакции 2024 (char.edition, EDITION_DATA/edData, тумблер за dev-флагом)

**Файлы (10):**

- `tests/headless.js` +137 −18
- `data.js` +86 −3
- `index.html` +43 −32
- `app-ui.js` +33 −9
- `app-core.js` +40 −0
- `data-2024.js` +39 −0
- `style.css` +23 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +2 −1
- `tests/headless-node.js` +1 −0

</details>

<a id="v3.43.10"></a>
## v3.43.10 — 13 июля 2026

🐛 Дозаполнены панели доп-заклинаний ещё 3 подклассов в SUBCLASS_RESOURCES (источник dnd.su, имена сверены с spells.js PH14): Клятва смотрителя (Tasha's — 3/5/9/13/17), Договор с Гением (Tasha's — общий список + добавки видов Дао/Джинн/Ифрит/Марид по кругам 1–5), Договор с Безгласным (Van Richten's — круги 1–5). Теперь панели заклинаний есть у всех клятв паладина и всех покровителей колдуна.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/93be9459...595696ec) · 192 файлов, +102 −7084

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`9040f3a6`](https://github.com/D1MANYCH/dnd-app/commit/9040f3a6) chore(docs): убрать внутренние рабочие материалы из репозитория и Pages-деплоя
- [`595696ec`](https://github.com/D1MANYCH/dnd-app/commit/595696ec) v3.43.10: fix(content): панели доп-заклинаний ещё 3 подклассов (Смотритель/Гений/Безгласный)

**Файлы (192):**

- `docs/spell-audit/_L3_progress.md` +0 −390
- `docs/marketing/expanded-channels.md` +0 −263
- `docs/marketing/seeding-plan.md` +0 −239
- `docs/marketing/promo/gen_promo.py` +0 −220
- `docs/spell-audit/_L5_progress.md` +0 −218
- `docs/marketing/first-week-posts.md` +0 −209
- `docs/spell-audit/_L2_progress.md` +0 −202
- `docs/naming-audit.md` +0 −170
- `docs/phases/req-5f-mechanical.md` +0 −165
- `docs/spell-audit/L_XEDITION.md` +0 −153
- `docs/phases/req-5e-class-features.md` +0 −147
- `docs/spell-audit/_L1_progress.md` +0 −125
- `docs/marketing/listings-kit.md` +0 −123
- `docs/spell-audit/L0_PH24.md` +0 −116
- `docs/marketing/seeding-targets.md` +0 −115
- `docs/spell-audit/_L7_progress.md` +0 −108
- `docs/spell-audit/L0_PILOT.md` +0 −103
- `docs/spell-audit/L0_PH14.md` +0 −100
- `docs/marketing/promo/preview.html` +0 −98
- `docs/spell-audit/README.md` +0 −98
- `docs/marketing/README.md` +0 −96
- `docs/css-usage-report.md` +0 −92
- `docs/marketing/promo/post-dtf-vc.md` +0 −79
- `docs/phases/req-5b-spells.md` +0 −74
- `docs/marketing/group-content.md` +0 −71
- `docs/spell-audit/L2_PH24.md` +0 −69
- `docs/spell-audit/_L6_progress.md` +0 −66
- `index.html` +32 −32
- `docs/marketing/posts/94-mechanics-wizard.txt` +0 −60
- `docs/spell-audit/L1_PH24.md` +0 −49
- `docs/spell-audit/L2_PH14.md` +0 −49
- `subclass-choices-data.js` +45 −0
- `docs/spell-audit/L4_PH24.md` +0 −43
- `docs/marketing/promo/README.md` +0 −41
- `docs/spell-audit/L1_PH14.md` +0 −41
- `docs/spell-audit/L3_PH24.md` +0 −38
- `docs/spell-audit/L4_PH14.md` +0 −37
- `docs/spell-audit/L5_PH24.md` +0 −36
- `docs/marketing/posts/91-mechanics-rogue.txt` +0 −35
- `docs/marketing/posts/90-mechanics-paladin-ranger.txt` +0 −34
- …и ещё 152 файлов — см. полный патч

</details>

<a id="v3.43.9"></a>
## v3.43.9 — 12 июля 2026

🐛 Плут: «Компетентность» перенесена с 3 на 1 уровень (PHB 2014: экспертиза на 1 и 6) — фича теперь показывается на 1 ур. в «Плане класса» и level-up, синхронно с пикером экспертизы (был minLevel 1). Добавлена панель доп-заклинаний подкласса «Клятва нарушителя» (Отступник, DMG 2014) в SUBCLASS_RESOURCES (5 уровней, эталон PHantom). Косметика: убран дубль «Избранный враг +1» в desc «Исчезновения» Следопыта; поправлены смещённые секц-комментарии в subclass-choices-data.js.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/94ee5dea...93be9459) · 6 файлов, +81 −41

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`fd91ca38`](https://github.com/D1MANYCH/dnd-app/commit/fd91ca38) chore(docs): релиз-пост 130 (v3.43.8 — HP-чип светлой темы по состоянию)
- [`93be9459`](https://github.com/D1MANYCH/dnd-app/commit/93be9459) v3.43.9: fix(ui): классовые умения 2014 — Плут «Компетентность» на 1 ур. + панель заклинаний Клятвы нарушителя

**Файлы (6):**

- `index.html` +32 −32
- `subclass-choices-data.js` +17 −2
- `data.js` +13 −5
- `docs/marketing/posts/130-light-hp-chip-states.txt` +12 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.43.8"></a>
## v3.43.8 — 12 июля 2026

🐛 светлая тема — HP-чип статус-бара отражает состояние ok/low/critical (как тёмная): 3 per-state light-правила вместо плоского красного, low-янтарь #8a6510 (5.07:1 на light bg-1), ok=--success, critical=--danger. Ратчет-базы подняты +5 хардкодов/+6 !important (1025/159) — документированный осадок пост-финала THEME.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4b3cd049...94ee5dea) · 7 файлов, +80 −41

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`f9a39d26`](https://github.com/D1MANYCH/dnd-app/commit/f9a39d26) chore(docs): релиз-пост 129 (v3.43.7 — светлая тема до WCAG 4.5)
- [`94ee5dea`](https://github.com/D1MANYCH/dnd-app/commit/94ee5dea) v3.43.8: fix(ui): светлая тема — HP-чип статус-бара отражает состояние ok/low/critical (как тёмная): три per-state light-правила вместо плоского красного, low-янтарь #8a6510 (5.07:1 на light bg-1), ok=--success (4.78), critical=--danger (4.98). Нужен !important — перебивает нейтральный .status-chip; тёмная база не тронута. Ратчет-базы подняты +5 хардкодов/+6 !important (1025/159) — документированный осадок пост-финала THEME.

**Файлы (7):**

- `index.html` +32 −32
- `style.css` +14 −1
- `data.js` +11 −3
- `docs/marketing/posts/129-light-theme-wcag.txt` +13 −0
- `CHANGELOG.md` +6 −1
- `tools/theme-baseline.json` +3 −3
- `sw.js` +1 −1

</details>

<a id="v3.43.7"></a>
## v3.43.7 — 11 июля 2026

🐛 светлая тема — вторичный текст, семантика и школы магии до контраста WCAG 4.5 (THEME-6, финал плана тем): в light+auto-блоках затемнены --text-mute #898b94→#67686f (2.95→4.8:1 на кремовом фоне), --success #2e8a54→#2a7e4c (4.11→4.84), --necro/--divin/--charm (3.9–4.5→4.8); тон сохранён, тёмная палитра не тронута. Пороги в theme-contrast-pairs.json подняты min→4.5 (сняты minLight/target), все текстовые пары обеих тем ≥4.5; акценты оставлены на large-text AA 3.0 (--on-accent красит крупные метки на заливке). Базлайны хардкодов 1020 цветов / 153 light-!important зафиксированы как документированный осадок; verify-ui пополнен приёмами контраст-пробы и свотч-проверки. План THEME закрыт (6/6).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a05fa68f...4b3cd049) · 9 файлов, +107 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`b0ac9d2f`](https://github.com/D1MANYCH/dnd-app/commit/b0ac9d2f) chore(docs): релиз-пост 128 (v3.43.6 — токенизация фичевых зон)
- [`4b3cd049`](https://github.com/D1MANYCH/dnd-app/commit/4b3cd049) v3.43.7: fix(ui): светлая тема до WCAG 4.5 (THEME-6, финал плана тем) — в light+auto-блоках затемнены --text-mute #898b94→#67686f (2.95→4.8:1 на cream), --success →#2a7e4c (4.11→4.84), --necro/--divin/--charm (3.9–4.5→4.8); тон сохранён, тёмная палитра не тронута. Пороги theme-contrast-pairs.json подняты min→4.5 (сняты minLight/target) — все текстовые пары обеих тем ≥4.5; акценты оставлены на large-text AA 3.0 (--on-accent красит крупные метки на заливке). Базлайны 1020 цветов / 153 light-!important зафиксированы как документированный осадок. verify-ui +3 приёма (контраст-проба через экспорты check-theme.js, свотч-страница надёжнее app для цвет-токенов, live setProperty A/B). План THEME закрыт (6/6).

**Файлы (9):**

- `index.html` +32 −32
- `tools/theme-contrast-pairs.json` +13 −14
- `style.css` +11 −9
- `.claude/skills/verify-ui/SKILL.md` +19 −0
- `docs/marketing/posts/128-tokenize-feature-zones.txt` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tools/theme-baseline.json` +1 −1

</details>

<a id="v3.43.6"></a>
## v3.43.6 — 11 июля 2026

🐛 токенизация фичевых зон (THEME-5) — журнал/заметки (.journal-entry/.notes-entry-card+pinned/.notes-entry-btn/.filter-chip), кластер фильтра классов заклинаний (.class-filter-*/.edition-btn/.version-btn/легенда/свой-чужой), build-picker и гайды билдов (diff-цвета/pro-con/шкала сложности) переведены на компонентные токены --pin-bg/--pin-edge, --cf-wrap/group/btn/legend, --cf-own-*/--cf-foreign-*, --pro-color/--con-color/--diff-1/2/3 в 3 блоках dark/light/auto; яд/болезнь получили светлые варианты (--poison-color/--disease-color), сняты из PARITY_DARK_ONLY; удалены мёртвые light-!important-переопределения. Хардкоды 1081 в 1020, light-!important 193 в 153, ratchet-база опущена. Исправлены битые комментарии THEME-4 (opt и res-tag закрывали комментарий досрочно), из-за которых в v3.43.5 молча выпадали правила select option/optgroup и сопротивлений. Чекер тем 4/4 зелёный, node 399/399

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3bbe1343...a05fa68f) · 9 файлов, +181 −181

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`8f39f9f2`](https://github.com/D1MANYCH/dnd-app/commit/8f39f9f2) chore(docs): релиз-пост 127 (v3.43.5 — токенизация базового хрома)
- [`a05fa68f`](https://github.com/D1MANYCH/dnd-app/commit/a05fa68f) v3.43.6: fix(ui): токенизация фичевых зон (THEME-5) — журнал/заметки (.journal-entry/.notes-entry-card+pinned/.notes-entry-btn/.filter-chip), кластер фильтра классов заклинаний (.class-filter-*/.edition-btn/.version-btn/легенда/свой-чужой), build-picker и гайды билдов (diff-цвета/pro-con/шкала сложности) переведены на компонентные токены --pin-bg/--pin-edge, --cf-wrap/group/btn/legend, --cf-own-*/--cf-foreign-*, --pro-color/--con-color/--diff-1/2/3 в 3 блоках dark/light/auto; яд/болезнь получили светлые варианты (--poison-color/--disease-color), сняты из PARITY_DARK_ONLY; удалены мёртвые light-!important журнала и фильтра классов. Хардкоды 1081→1020, light-!important 193→153, ratchet-база опущена.

**Файлы (9):**

- `style.css` +104 −141
- `index.html` +32 −32
- `docs/marketing/posts/127-tokenize-base-chrome.txt` +14 −0
- `data.js` +10 −2
- `.claude/skills/verify-ui/SKILL.md` +11 −0
- `CHANGELOG.md` +6 −1
- `tools/theme-baseline.json` +2 −2
- `tools/check-theme.js` +1 −2
- `sw.js` +1 −1

</details>

<a id="v3.43.5"></a>
## v3.43.5 — 11 июля 2026

🐛 токенизация базового хрома (THEME-4) — select-попап, сопротивления, пилюли-фильтры (jfilter/notes-pill), строки боя/трекера, чипы главной (sort/edition) переведены на компонентные токены --opt-*/--res-*/--chip-bg/--list-solid*/--accent-fill (заведены в 3 блоках dark/light/auto); удалены ставшие мёртвыми light-!important; хардкоды 1177 в 1081 цветов и 266 в 193 !important; ratchet-база опущена; чекер тем зелёный, node 399/399

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bdc305bb...3bbe1343) · 7 файлов, +158 −233

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`d4d2cf7b`](https://github.com/D1MANYCH/dnd-app/commit/d4d2cf7b) chore(docs): релиз-пост 126 (v3.43.4 — ревизия тёмной темы)
- [`3bbe1343`](https://github.com/D1MANYCH/dnd-app/commit/3bbe1343) v3.43.5: fix(ui): токенизация базового хрома (THEME-4) — select-попап, сопротивления, пилюли-фильтры (jfilter/notes-pill), строки боя/трекера, чипы главной (sort/edition) переведены на компонентные токены --opt-*/--res-*/--chip-bg/--list-solid*/--accent-fill в 3 блоках dark/light/auto; сняты дубли и мёртвые light-!important; хардкоды 1177→1081 цветов и 266→193 !important; ratchet-база опущена; чекер тем зелёный, node 399/399

**Файлы (7):**

- `style.css` +92 −195
- `index.html` +32 −32
- `docs/marketing/posts/126-dark-theme-revision.txt` +15 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `tools/theme-baseline.json` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.43.4"></a>
## v3.43.4 — 11 июля 2026

🐛 Тёмная тема (THEME-3): вторичный текст ярче (--text-dim #c9d2e8, --text-mute #a8b2cb), границы и блик карточек заметнее (0.16/0.10), дефолт непрозрачности стекла 60%→66%; пороги WCAG-чекера ужесточены (minDark), фикстура аудита тем tests/theme-audit-fixture.html

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c9210d7d...bdc305bb) · 10 файлов, +178 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`ba0ff98f`](https://github.com/D1MANYCH/dnd-app/commit/ba0ff98f) chore(docs): релиз-пост 125 (v3.43.3 — автопроверки тем)
- [`bdc305bb`](https://github.com/D1MANYCH/dnd-app/commit/bdc305bb) v3.43.4: fix(ui): тёмная тема (THEME-3) — вторичный текст ярче (--text-dim #c9d2e8, --text-mute #a8b2cb), границы/блик карточек 0.16/0.10, дефолт стекла 60%→66% (style.css+app-ui+index синхронно); пороги WCAG-чекера залочены (minDark); фикстура tests/theme-audit-fixture.html

**Файлы (10):**

- `tests/theme-audit-fixture.html` +80 −0
- `index.html` +35 −35
- `tools/theme-contrast-pairs.json` +19 −19
- `style.css` +9 −6
- `data.js` +10 −2
- `docs/marketing/posts/125-theme-autochecks.txt` +12 −0
- `CHANGELOG.md` +6 −1
- `.claude/skills/verify-ui/SKILL.md` +5 −1
- `app-ui.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.43.3"></a>
## v3.43.3 — 11 июля 2026

🐛 Автопроверки тем: tools/check-theme.js (синхрон light/auto-блоков, паритет dark↔light, WCAG-контраст, ratchet хардкодов) в CI и PostToolUse-hook; фикс дрейфа auto-блока — 8 токенов категорий предметов (--weapon-color…--highlight-color)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f809e372...c9210d7d) · 12 файлов, +810 −40

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`9e57ac32`](https://github.com/D1MANYCH/dnd-app/commit/9e57ac32) chore(docs): релиз-пост 124 (v3.43.2 — фикс подсветки тура)
- [`c9210d7d`](https://github.com/D1MANYCH/dnd-app/commit/c9210d7d) v3.43.3: fix(ui): автопроверки тем — tools/check-theme.js (синхрон light/auto-блоков, паритет dark↔light, WCAG-контраст 48 пар, ratchet хардкодов) в CI; фикс дрейфа auto-блока — 8 токенов категорий предметов

**Файлы (12):**

- `tools/check-theme.js` +678 −0
- `index.html` +32 −32
- `tools/theme-contrast-pairs.json` +34 −0
- `.claude/skills/verify-ui/SKILL.md` +20 −1
- `data.js` +11 −3
- `docs/marketing/posts/124-tour-spotlight-fix.txt` +13 −0
- `CHANGELOG.md` +6 −1
- `CLAUDE.md` +3 −2
- `style.css` +5 −0
- `tools/theme-baseline.json` +5 −0
- `.github/workflows/tests.yml` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.43.2"></a>
## v3.43.2 — 10 июля 2026

🐛 Тур: панели затемнения стыкуются без швов (тёмные полосы на светлой теме), вырез подсветки скруглён угловыми заплатками, затемнение светлой темы 0.55→0.5

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/46135376...f809e372) · 12 файлов, +312 −55

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`f809e372`](https://github.com/D1MANYCH/dnd-app/commit/f809e372) v3.43.2: fix(ui): тур — панели затемнения стыкуются без швов (тёмные полосы на светлой теме), вырез подсветки скруглён угловыми заплатками, затемнение светлой темы 0.55→0.5

**Файлы (12):**

- `app-help.js` +86 −16
- `tests/headless.js` +65 −0
- `index.html` +32 −32
- `tests/tour-fixture.html` +53 −0
- `style.css` +21 −2
- `.claude/skills/tours/SKILL.md` +21 −0
- `.claude/skills/verify-ui/SKILL.md` +14 −1
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tests/runner.html` +2 −0
- `tests/headless-node.js` +1 −0

</details>

<a id="v3.43.1"></a>
## v3.43.1 — 10 июля 2026

🐛 Светлая тема: исправлено окно «Что нового» (оставались цвета тёмной темы), усилено затемнение подсветки в турах обучения, карточка шага тура не уходит за край экрана

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3f7c6653...46135376) · 7 файлов, +98 −39

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`ebcfb8fd`](https://github.com/D1MANYCH/dnd-app/commit/ebcfb8fd) chore(docs): релиз-пост 123 (v3.43.0 — редизайн «Дымка»)
- [`46135376`](https://github.com/D1MANYCH/dnd-app/commit/46135376) v3.43.1: fix(ui): светлая тема — окно «Что нового» на токенах темы, затемнение подсветки туров (--tour-dim 0.55), страховочный кламп карточки шага тура в экран

**Файлы (7):**

- `index.html` +32 −32
- `style.css` +21 −3
- `docs/marketing/posts/123-dymka-redesign.txt` +17 −0
- `data.js` +10 −2
- `app-help.js` +11 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.43.0"></a>
## v3.43.0 — 10 июля 2026

✨ Редизайн «Дымка»: космический фон с настройкой (выкл/тихий/живой), новые темы (глубокий космос / молочное стекло), трёхуровневое стекло, система движения (модалки bottom-sheet на телефоне, stagger-списки, HP-след урона), SVG-иконки школ и состояний вместо эмодзи, обновлённые тур и приветствие, плотный десктоп (rail с ячейками, сетка персонажей до 4 колонок)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/406a8c41...3f7c6653) · 20 файлов, +1487 −936

<details><summary>Коммиты и файлы</summary>

**Коммиты (13):**

- [`b186e777`](https://github.com/D1MANYCH/dnd-app/commit/b186e777) chore(docs): релиз-пост 122 (v3.42.0 — светлая тема, арена, 3D-кость)
- [`ffaf90c1`](https://github.com/D1MANYCH/dnd-app/commit/ffaf90c1) feat(ui): Дымка v5 — новые токены тем (космос тёмная / молочное стекло светлая), система движения t1/t2/t3
- [`f2792e07`](https://github.com/D1MANYCH/dnd-app/commit/f2792e07) feat(ui): Дымка v5 — космос-фон bg-space.js вместо bg-orbits, настройка «Космос на фоне» (выкл/тихий/живой)
- [`73748556`](https://github.com/D1MANYCH/dnd-app/commit/73748556) feat(ui): Дымка v5 — иерархия стекла: хром/карточки(блик)/поповеры (surface-pop+pop-blur), радиусы 18/26/14, primary-кнопки градиентом
- [`3d403499`](https://github.com/D1MANYCH/dnd-app/commit/3d403499) feat(ui): Дымка v5 — система движения: модалки/шторки t3+пружина, bottom-sheet на телефоне, .closing-анимация, stagger-списки, HP-ghost след урона
- [`8de533bc`](https://github.com/D1MANYCH/dnd-app/commit/8de533bc) feat(ui): Дымка v5 — SVG-иконки icons.js: школы магии тонированными бейджами, чипы состояний, cond-dot в трекере боя, навигация/статус-бар без эмодзи
- [`38e2fb9f`](https://github.com/D1MANYCH/dnd-app/commit/38e2fb9f) feat(ui): Дымка v5 — тур: скруглённый ring со свечением, маски внахлёст 1px, перелёт между шагами, коуч с точками-прогрессом; приветствие: марка+фичи → «С чего начнём?» (билд/с нуля/импорт)
- [`ec8ed41f`](https://github.com/D1MANYCH/dnd-app/commit/ec8ed41f) feat(ui): Дымка v5 — плотность ПК: rail 296px (крупное ХП ±1/±5, ячейки полосками, 6 кубиков), сетка персонажей 2/3/4 колонки (620/1000/1560), пропорции листа 8/4, таб-бар «Магия/Сумка»
- [`6b7512cb`](https://github.com/D1MANYCH/dnd-app/commit/6b7512cb) fix(ui): Дымка v5, фидбек: центр космоса по вьюпорту (не по body), яркость орбит +50%, глобальная дымка 1/3 слайдера, ячейки заклинаний в стиле стекла, отступ под строкой редакции, максимум 3 колонки персонажей, лист шире на ≥1600px
- [`29110f94`](https://github.com/D1MANYCH/dnd-app/commit/29110f94) fix(ui): Дымка v5, фидбек 2: детализация космоса ×1.6 (звёзды/пыль/туманности/кометы), тур из приветствия учитывает открытый лист
- [`f27114f9`](https://github.com/D1MANYCH/dnd-app/commit/f27114f9) fix(ui): ячейки заклинаний — свободные всегда золотые (токены --slot-gold, не акцент класса), потраченные — серые бусины; фикс «зеркального» прочтения при цветных акцентах
- [`db696799`](https://github.com/D1MANYCH/dnd-app/commit/db696799) fix(ui): ячейки — круглые золотые бусины слева направо (свободные слева, как в образце), клик тратит/возвращает одну; плашка последнего броска — стекло-поповер с крупным золотым результатом
- [`3f7c6653`](https://github.com/D1MANYCH/dnd-app/commit/3f7c6653) v3.43.0: feat(ui): редизайн «Дымка» — космос-фон с настройкой, тёмная/светлая темы на новых токенах, трёхуровневое стекло, система движения, SVG-иконки школ и состояний, обновлённые тур и приветствие, плотный десктоп

**Файлы (20):**

- `style.css` +538 −228
- `bg-orbits.js` +0 −526
- `bg-space.js` +334 −15
- `index.html` +121 −112
- `icons.js` +142 −0
- `app-help.js` +70 −21
- `app-ui.js` +84 −5
- `app-desktop.js` +70 −4
- `app-core.js` +44 −4
- `app-spells.js` +17 −7
- `docs/marketing/posts/122-light-theme-polish.txt` +16 −0
- `app-party.js` +15 −0
- `data.js` +11 −3
- `app-combat.js` +6 −4
- `CHANGELOG.md` +6 −1
- `app-hp.js` +5 −0
- `app-inventory.js` +3 −2
- `sw.js` +3 −2
- `docs/ARCHITECTURE.md` +1 −1
- `manifest.json` +1 −1

</details>

<a id="v3.42.0"></a>
## v3.42.0 — 9 июля 2026

🐛 светлая тема: бледный/невидимый текст переведён на токены по всем экранам (лист, бой, журнал, черты, заметки, изменения); светлые палитры арены броска (3 фона) — кость и результат читаемы; тёмная подложка под иконки классов; единый стиль карточек секций листа (умения/условия/эффекты/сопротивления); панель предыстории и безделушка во всю ширину; фикс невидимой 3D-кости (WebGL-буфер 0×0 → мгновенное пересоздание); авто-туры ждут закрытия модалок (гайд билда)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/16b3e6a6...406a8c41) · 11 файлов, +405 −169

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`6011da12`](https://github.com/D1MANYCH/dnd-app/commit/6011da12) chore(docs): релиз-пост 121 (v3.41.2 — покрытие автотестами)
- [`406a8c41`](https://github.com/D1MANYCH/dnd-app/commit/406a8c41) v3.42.0: fix(ui): светлая тема — читаемость и единый стиль листа, светлая арена броска, фикс невидимой 3D-кости, авто-туры не стартуют поверх модалок

**Файлы (11):**

- `style.css` +197 −120
- `index.html` +31 −31
- `app-ui.js` +47 −4
- `dice-arena-bg.js` +41 −5
- `app-help.js` +36 −3
- `data.js` +11 −3
- `.claude/skills/verify-ui/SKILL.md` +12 −1
- `docs/marketing/posts/121-headless-test-coverage.txt` +12 −0
- `.claude/skills/tours/SKILL.md` +11 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.41.2"></a>
## v3.41.2 — 8 июля 2026

🔧 тесты: покрытие headless непокрытых модулей — app-log (кольцевой буфер 600, newId, exportText, fmtTime), app-notes (markdown-парсер, реордер закреплённых, CRUD/экспорт заметок), history-stack (слои back-навигации), app-backup (smoke), quickRoll-edge, id участников боя; node 375→394

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/930884c2...16b3e6a6) · 7 файлов, +345 −35

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`07b6cdeb`](https://github.com/D1MANYCH/dnd-app/commit/07b6cdeb) chore(docs): релиз-пост 120 (v3.41.1 — чистка: Мистический ловкач, заметки, логи)
- [`16b3e6a6`](https://github.com/D1MANYCH/dnd-app/commit/16b3e6a6) v3.41.2: chore(test): покрытие headless непокрытых модулей — app-log/app-notes/history-stack/app-backup

**Файлы (7):**

- `tests/headless.js` +258 −0
- `index.html` +31 −31
- `tests/headless-node.js` +26 −0
- `docs/marketing/posts/120-cleanup-rogue-notes.txt` +13 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.41.1"></a>
## v3.41.1 — 8 июля 2026

🐛 чистка: подкласс «Мошенник» (внекнижный дубль) удалён с миграцией сейвов в «Мистический ловкач»; legacy-поля заметок (notes/features/appearance/magicItems) убраны из схемы — единый источник notesV2; диагностические логи дайса скрыты за флагом DND_DEBUG; удалена мёртвая функция getEffectIcon

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4ddaca26...930884c2) · 11 файлов, +229 −134

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`0e0441ab`](https://github.com/D1MANYCH/dnd-app/commit/0e0441ab) chore(docs): релиз-пост 119 (v3.41.0 — божества и планы)
- [`930884c2`](https://github.com/D1MANYCH/dnd-app/commit/930884c2) v3.41.1: fix(core): чистка — миграция «Мошенник»→«Мистический ловкач», legacy notes, debug-логи дайса

**Файлы (11):**

- `tests/headless.js` +105 −15
- `index.html` +31 −39
- `app-core.js` +31 −11
- `app-notes.js` +11 −21
- `data.js` +15 −17
- `app-pdf.js` +4 −21
- `app-ui.js` +10 −3
- `docs/marketing/posts/119-deities-planes.txt` +13 −0
- `app-combat.js` +2 −5
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.41.0"></a>
## v3.41.0 — 7 июля 2026

✨ божества (Приложение Б PHB) — поле «Божество» с подсказками (61 бог: Фаэрун + нечеловеческие) + раздел справки «Планы существования»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/dc0f89db...4ddaca26) · 10 файлов, +269 −35

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`c56cd6cb`](https://github.com/D1MANYCH/dnd-app/commit/c56cd6cb) chore(docs): релиз-пост 118 (v3.40.0 — безделушки к100 и транспорт)
- [`4ddaca26`](https://github.com/D1MANYCH/dnd-app/commit/4ddaca26) v3.41.0: feat(sheet): божества (Приложение Б PHB) + раздел справки «Планы существования»

**Файлы (10):**

- `index.html` +68 −31
- `data.js` +88 −2
- `tests/headless.js` +71 −0
- `app-ui.js` +17 −0
- `docs/marketing/posts/118-trinkets-transport.txt` +14 −0
- `CHANGELOG.md` +6 −1
- `app-core.js` +2 −0
- `sw.js` +1 −1
- `app-combat.js` +1 −0
- `app-pdf.js` +1 −0

</details>

<a id="v3.40.0"></a>
## v3.40.0 — 7 июля 2026

✨ Безделушки к100: кнопка на карточке персонажа бросает по таблице PHB (100 позиций) и кладёт предмет в инвентарь. Каталог снаряжения пополнен транспортом и ездовыми (25 позиций: скакуны, сёдла, повозки, наземные и водные суда).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/40cceb9f...dc0f89db) · 9 файлов, +310 −52

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`f165b9e3`](https://github.com/D1MANYCH/dnd-app/commit/f165b9e3) chore(docs): релиз-пост 117 (v3.39.0 — заряды предметов)
- [`dc0f89db`](https://github.com/D1MANYCH/dnd-app/commit/dc0f89db) v3.40.0: feat(inventory): безделушки к100 + транспорт/ездовые в каталоге снаряжения

**Файлы (9):**

- `gear-catalog.js` +150 −10
- `index.html` +38 −31
- `app-inventory.js` +39 −3
- `tests/headless.js` +33 −4
- `style.css` +19 −0
- `docs/marketing/posts/117-item-charges.txt` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.39.0"></a>
## v3.39.0 — 7 июля 2026

✨ заряды предметов: поля тек./макс. зарядов и режим восстановления в модалке; бейдж «⚡ N/M» и кнопки −/+ в списке; длинный отдых восполняет заряды (кроме «не восст.»); каталог предзаполняет заряды палочек/посохов/жезлов (восстановление полное — упрощение против 1к6+N)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/58f87d3f...40cceb9f) · 11 файлов, +292 −56

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`9f05bf1e`](https://github.com/D1MANYCH/dnd-app/commit/9f05bf1e) chore(docs): релиз-пост 116 (v3.38.0 — спасбросок концентрации при уроне)
- [`40cceb9f`](https://github.com/D1MANYCH/dnd-app/commit/40cceb9f) v3.39.0: feat(inventory): заряды предметов — счётчик ± и восстановление на отдыхе

**Файлы (11):**

- `tests/headless.js` +82 −0
- `index.html` +41 −31
- `app-inventory.js` +65 −0
- `magic-items.js` +20 −18
- `style.css` +29 −1
- `app-hp.js` +23 −2
- `docs/marketing/posts/116-concentration-save.txt` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tests/headless-node.js` +1 −0

</details>

<a id="v3.38.0"></a>
## v3.38.0 — 7 июля 2026

✨ Спасбросок концентрации при уроне: модалка подтверждения + настоящий 3D-бросок (СЛ max(10, урон/2), владение спасом ТЕЛ учитывается, черта «Боевой маг» даёт преимущество); при 0 ХП — авто-срыв без броска

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b69ae35f...58f87d3f) · 8 файлов, +166 −51

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`39916e59`](https://github.com/D1MANYCH/dnd-app/commit/39916e59) chore(docs): релиз-пост 115 (v3.37.0 — настройка магпредметов и лимит 3)
- [`58f87d3f`](https://github.com/D1MANYCH/dnd-app/commit/58f87d3f) v3.38.0: feat(combat): спасбросок концентрации при уроне — модалка + 3D-бросок

**Файлы (8):**

- `app-hp.js` +49 −16
- `index.html` +31 −31
- `tests/headless.js` +52 −0
- `docs/marketing/posts/115-attunement.txt` +13 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-ui.js` +4 −0
- `sw.js` +1 −1

</details>

<a id="v3.37.0"></a>
## v3.37.0 — 7 июля 2026

✨ настройка магпредметов (лимит 3): флаг «требует настройки» у предмета + из каталога, кнопка настройки в списке, счётчик ⚙ N/3 в шапке с предупреждением при превышении

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6a46f5fc...b69ae35f) · 8 файлов, +235 −35

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`2fc898d7`](https://github.com/D1MANYCH/dnd-app/commit/2fc898d7) chore(docs): релиз-пост 114 (v3.36.0 — каталог снаряжения 56 и наборы)
- [`b69ae35f`](https://github.com/D1MANYCH/dnd-app/commit/b69ae35f) v3.37.0: feat(gear): настройка магпредметов (лимит 3)

**Файлы (8):**

- `app-inventory.js` +72 −0
- `tests/headless.js` +67 −0
- `index.html` +33 −31
- `style.css` +33 −0
- `docs/marketing/posts/114-gear-catalog.txt` +13 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.36.0"></a>
## v3.36.0 — 7 июля 2026

✨ Каталог снаряжения: 56 товаров PHB гл.5 (ленивый пикер) + 7 готовых наборов одной кнопкой; наборы вынесены в GEAR_PACKS (data.js)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/46152556...6a46f5fc) · 11 файлов, +476 −123

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`f111d53d`](https://github.com/D1MANYCH/dnd-app/commit/f111d53d) chore(docs): релиз-пост 113 (v3.35.0 — предыстории 13 и умение предыстории)
- [`6a46f5fc`](https://github.com/D1MANYCH/dnd-app/commit/6a46f5fc) v3.36.0: feat(gear): каталог снаряжения 56 товаров PHB гл.5 + 7 наборов одной кнопкой

**Файлы (11):**

- `data.js` +108 −2
- `app-inventory.js` +109 −0
- `app-core.js` +3 −89
- `index.html` +59 −30
- `gear-catalog.js` +86 −0
- `tests/headless.js` +75 −0
- `style.css` +14 −0
- `docs/marketing/posts/113-backgrounds-catalog.txt` +13 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +2 −1
- `tests/headless-node.js` +1 −0

</details>

<a id="v3.35.0"></a>
## v3.35.0 — 7 июля 2026

✨ предыстории 11→13 (+Шарлатан, +Беспризорник по PHB 2014) — умение предыстории (feature) с панелью на листе персонажа; сверка 11 существующих по книге (Солдат +игровой набор, Народный герой +транспорт наземный); Шарлатан выделен из алиаса на Преступника в самостоятельную предысторию (навыки Обман/Ловкость рук, инструменты грим/фальсификатор)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/47cea566...46152556) · 9 файлов, +212 −47

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`28e52d15`](https://github.com/D1MANYCH/dnd-app/commit/28e52d15) chore(docs): релиз-пост 112 (v3.34.0 — каталог доспехов 13 и помехи)
- [`46152556`](https://github.com/D1MANYCH/dnd-app/commit/46152556) v3.35.0: feat(backgrounds): предыстории 11→13 (+Шарлатан, +Беспризорник) — умение предыстории с панелью на листе

**Файлы (9):**

- `tests/headless.js` +69 −0
- `index.html` +34 −30
- `data.js` +40 −14
- `style.css` +26 −0
- `app-combat.js` +17 −0
- `docs/marketing/posts/112-armor-catalog.txt` +14 −0
- `CHANGELOG.md` +6 −1
- `app-core.js` +5 −1
- `sw.js` +1 −1

</details>

<a id="v3.34.0"></a>
## v3.34.0 — 6 июля 2026

✨ каталог доспехов 13 позиций PHB 2014 — +Шкурный (КД12), разделены Колечный доспех (КД14) и Кольчуга (КД16, СИЛ13); поля СИЛ-требование/помеха Скрытности/вес/цена; бейджи помех в расчёте КД; миграция schema 29 (armorId ring→chain_mail, КД16 сохранён); имена по книге (Кираса/Полулаты/Наборный/Латы) с алиасами; пикер сгруппирован по категориям

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fa3f4f27...47cea566) · 24 файлов, +535 −183

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`17ff4a4a`](https://github.com/D1MANYCH/dnd-app/commit/17ff4a4a) chore(docs): релиз-пост 111 (v3.33.0 — каталог оружия 37 и коннект с инвентарём)
- [`634a92a0`](https://github.com/D1MANYCH/dnd-app/commit/634a92a0) chore(docs): актуализация маркетинг-комплекта под v3.33.0 + ревизия каналов
- [`47cea566`](https://github.com/D1MANYCH/dnd-app/commit/47cea566) v3.34.0: feat(armor): каталог доспехов 13 позиций PHB 2014 + помехи + миграция ring→chain_mail

**Файлы (24):**

- `tests/headless.js` +140 −14
- `docs/marketing/expanded-channels.md` +82 −28
- `docs/marketing/listings-kit.md` +74 −21
- `index.html` +43 −35
- `app-core.js` +36 −21
- `data.js` +31 −14
- `app-combat.js` +31 −12
- `docs/marketing/seeding-targets.md` +24 −11
- `docs/marketing/posts/111-weapons-catalog.txt` +16 −0
- `docs/marketing/promo/post-dtf-vc.md` +8 −1
- `docs/marketing/seeding-plan.md` +5 −4
- `README.md` +5 −4
- `style.css` +8 −0
- `CHANGELOG.md` +6 −1
- `docs/marketing/first-week-posts.md` +3 −3
- `docs/marketing/promo/gen_promo.py` +3 −3
- `docs/marketing/promo/preview.html` +4 −2
- `docs/marketing/promo/README.md` +4 −2
- `docs/marketing/posts/seed-vk.txt` +3 −2
- `docs/marketing/posts/01-zachem-sdelal.txt` +2 −2
- `tests/headless-node.js` +4 −0
- `docs/marketing/posts/03-features.txt` +1 −1
- `docs/marketing/posts/seed-tg-chat.txt` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.33.0"></a>
## v3.33.0 — 6 июля 2026

✨ Оружие: единый каталог PHB 2014 — все 37 позиций с ценой/весом/категорией (было 13 в пикере + 21 скрыто для билдов), Секира 1к10→1к12, книжные имена с алиасами старых (Скимитар, Дубинка, Боевой посох, Молот 2к6); пикер оружия с поиском и чипами Простое/Воинское · Ближнее/Дальнобойное; владения по книге: скимитар друида, короткий меч монаха, рапира/длинный меч/ручной арбалет барда и плута; дротики, метательные копья и скимитары билдов теперь ложатся оружием в лист

✨ Оружие связано с инвентарём: добавление кладёт предмет во вкладку Инвентарь (вес из каталога, повтор — стопкой ×N), удаление из списка атак синхронно уменьшает стопку; чекбокс «Добавить и в инвентарь» в окне оружия

✨ В карточках пикера оружия — бейдж владения текущего персонажа (✓ владение / без владения); бонус атаки при выборе пресета считается без бонуса мастерства, если владения нет; блок «❓ Как это работает» в окне оружия — атака, урон, владение, свойства оружия простыми словами

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0f56f0ef...fa3f4f27) · 10 файлов, +553 −124

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`e66ff2b1`](https://github.com/D1MANYCH/dnd-app/commit/e66ff2b1) chore(docs): релиз-пост 110 (v3.32.1 — фикс заклинаний билдов и мобильной вёрстки)
- [`fa3f4f27`](https://github.com/D1MANYCH/dnd-app/commit/fa3f4f27) v3.33.0: feat(weapons): каталог оружия 37 позиций PHB 2014 (цена/вес/алиасы, Секира 1к12), пикер с поиском и фильтрами, коннект с инвентарём, владения по книге (скимитар друида, короткий меч монаха), блок «Как это работает»

**Файлы (10):**

- `tests/headless.js` +184 −0
- `app-inventory.js` +129 −11
- `app-core.js` +47 −63
- `data.js` +69 −16
- `index.html` +49 −30
- `style.css` +47 −2
- `docs/marketing/posts/110-fix-ph24-builds-mobile.txt` +13 −0
- `CHANGELOG.md` +8 −1
- `app-combat.js` +6 −0
- `sw.js` +1 −1

</details>

<a id="v3.32.1"></a>
## v3.32.1 — 5 июля 2026

🐛 Фикс: билды получали PH24-версии заклинаний вместо PHB 2014 (+миграция сохранённых персонажей); фикс фильтров Класс/Роль пикера билдов и обрезанных названий заклинаний на телефоне; подписи школ/классов/источника в карточке заклинания и тултипы на иконках

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4248a1c9...0f56f0ef) · 9 файлов, +239 −72

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`c907b93c`](https://github.com/D1MANYCH/dnd-app/commit/c907b93c) chore(docs): релиз-пост 109 (v3.32.0 — каталог черт 42)
- [`0f56f0ef`](https://github.com/D1MANYCH/dnd-app/commit/0f56f0ef) v3.32.1: fix(spells): билды набирали PH24-версии заклинаний вместо PHB 2014 (+миграция schema 28); фильтры Класс/Роль пикера билдов и названия заклинаний видны на телефоне; подписи школ/классов/источника в карточке и тултипы на иконках

**Файлы (9):**

- `index.html` +47 −43
- `app-core.js` +49 −6
- `tests/headless.js` +40 −14
- `style.css` +50 −2
- `app-spells.js` +22 −2
- `data.js` +11 −3
- `docs/marketing/posts/109-feats-catalog.txt` +13 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.32.0"></a>
## v3.32.0 — 5 июля 2026

✨ Черты: аудит по Книге игрока 2014 — каталог дополнен до всех 42 (добавлены Мастер тяжёлых и средних доспехов, Знаток лёгких и средних доспехов, Посвящённый в магию, Воинский адепт, Отличная память), внекнижная «Мастер магии» удалена; имена и описания приведены к книге (старые имена распознаются); владение доспехами от черт показывается во владениях с пометкой «Черта»; +5 инициативы от «Бдительного» учитывается в авто-инициативе вкладки «Бой»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4981c67d...4248a1c9) · 20 файлов, +681 −200

<details><summary>Коммиты и файлы</summary>

**Коммиты (4):**

- [`383fa39c`](https://github.com/D1MANYCH/dnd-app/commit/383fa39c) chore(docs): релиз-пост 108 (v3.31.1 — фикс туров обучения)
- [`3bf338da`](https://github.com/D1MANYCH/dnd-app/commit/3bf338da) chore(dev): скиллы Claude Code (.claude/skills) — релиз, verify-ui, контент, дайсы, туры + ссылки в CLAUDE.md
- [`61fe0b7e`](https://github.com/D1MANYCH/dnd-app/commit/61fe0b7e) fix(ci): деплой Pages через GitHub Actions (pages.yml) — легаси-пайплайн Jekyll трижды падал 04–05.07; tests.yml: checkout v7, setup-node v6, Node 24
- [`4248a1c9`](https://github.com/D1MANYCH/dnd-app/commit/4248a1c9) v3.32.0: feat(data): черты — полный каталог 42 по PHB 2014 (+7 черт, аудит имён и механик), владения доспехами от черт, бонус «Бдительного» в авто-инициативе боя

**Файлы (20):**

- `data.js` +198 −138
- `tests/headless.js` +107 −0
- `index.html` +30 −30
- `.claude/skills/verify-ui/SKILL.md` +54 −0
- `.claude/skills/release/SKILL.md` +51 −0
- `.claude/skills/add-content/SKILL.md` +44 −0
- `.claude/skills/dice-3d/SKILL.md` +38 −0
- `.claude/skills/tours/SKILL.md` +37 −0
- `.github/workflows/pages.yml` +34 −0
- `app-core.js` +18 −4
- `character-builds.js` +11 −11
- `app-party.js` +12 −8
- `app-combat.js` +12 −1
- `docs/marketing/posts/108-tour-fixes.txt` +12 −0
- `CHANGELOG.md` +6 −1
- `CLAUDE.md` +7 −0
- `.github/workflows/tests.yml` +3 −3
- `app-ui.js` +4 −2
- `.gitignore` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.31.1"></a>
## v3.31.1 — 4 июля 2026

🐛 Обучение: карточка шага тура непрозрачна при низкой непрозрачности фона (пол как у модалок + blur); подсказка больше не ложится на подсветку (размещение под/над/справа/слева + докрутка); шаги «Разделы персонажа» и «Справка по разделу» не выпадают на 1024–1199 и на свежем персонаже

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3b7bf383...4981c67d) · 7 файлов, +139 −49

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`9a13d415`](https://github.com/D1MANYCH/dnd-app/commit/9a13d415) chore(docs): релиз-пост 107 (v3.31.0 — вкладка Бой: авто-инициатива, инлайн-HP, монстры, броски)
- [`4981c67d`](https://github.com/D1MANYCH/dnd-app/commit/4981c67d) v3.31.1: fix(ui): туры обучения — непрозрачная карточка шага, коуч не перекрывает подсветку, шаги не выпадают

**Файлы (7):**

- `app-help.js` +71 −13
- `index.html` +30 −30
- `data.js` +11 −3
- `docs/marketing/posts/107-battle-tab.txt` +14 −0
- `CHANGELOG.md` +6 −1
- `style.css` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.31.0"></a>
## v3.31.0 — 3 июля 2026

✨ вкладка «Бой»: авто-инициатива (d20+модификатор Ловкости, сортировка по убыванию), инлайн-HP (−/+ и тек/макс) для «я» и монстров, добавление монстров из бестиария SRD прямо в бой (дубли получают номер), быстрый бросок d20 из строки участника в общую историю, ручной переброс/правка инициативы

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/03d98b0a...3b7bf383) · 8 файлов, +513 −53

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`e9ce9964`](https://github.com/D1MANYCH/dnd-app/commit/e9ce9964) chore(docs): релиз-пост 106 (v3.30.0 — кидалка с листа: 3D-броски, общая история, лента)
- [`3b7bf383`](https://github.com/D1MANYCH/dnd-app/commit/3b7bf383) v3.31.0: feat(ui): вкладка «Бой» — авто-инициатива, инлайн-HP, монстры из бестиария в бой, быстрый d20 из строки

**Файлы (8):**

- `app-party.js` +258 −14
- `tests/headless.js` +141 −0
- `index.html` +33 −30
- `style.css` +50 −4
- `data.js` +11 −3
- `docs/marketing/posts/106-quick-roll-sheet.txt` +13 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.30.0"></a>
## v3.30.0 — 29 июня 2026

✨ универсальная кидалка с листа — тап по характеристике/спасброску/навыку кидает d20+мод с 3D-анимацией и записью в общую историю с подписью; компактная лента последних бросков вне окна кубиков

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/37834bb7...03d98b0a) · 9 файлов, +387 −108

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`ec131e4b`](https://github.com/D1MANYCH/dnd-app/commit/ec131e4b) chore(docs): релиз-пост 105 (v3.29.0 — гайды билдов: живучесть, сложность, глоссарий)
- [`03d98b0a`](https://github.com/D1MANYCH/dnd-app/commit/03d98b0a) v3.30.0: feat(ui): универсальная кидалка с листа — d20+мод с 3D-анимацией и общей историей

**Файлы (9):**

- `app-ui.js` +174 −1
- `style.css` +94 −0
- `app-combat.js` +4 −73
- `index.html` +37 −30
- `tests/headless.js` +48 −0
- `docs/marketing/posts/105-build-guides-glossary.txt` +13 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.29.0"></a>
## v3.29.0 — 29 июня 2026

✨ гайды билдов: шкала живучести (кость хитов d6→d12) и расшифровка сложности; сильные/слабые стороны переписаны простым языком; глоссарий-тултипы игровых терминов

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ad5ad04b...37834bb7) · 11 файлов, +373 −52

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`8d4a2bc4`](https://github.com/D1MANYCH/dnd-app/commit/8d4a2bc4) chore(docs): релиз-пост 104 (v3.28.74 — полноэкранный бросок кубиков на ПК)
- [`37834bb7`](https://github.com/D1MANYCH/dnd-app/commit/37834bb7) v3.29.0: feat(ui): гайды билдов — шкала живучести, легенда сложности, глоссарий-тултипы

**Файлы (11):**

- `app-core.js` +146 −5
- `glossary-data.js` +69 −0
- `index.html` +31 −29
- `style.css` +46 −0
- `tests/headless.js` +34 −0
- `character-builds.js` +14 −14
- `docs/marketing/posts/104-pc-fullscreen-dice.txt` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +2 −1
- `tests/headless-node.js` +1 −0

</details>

<a id="v3.28.74"></a>
## v3.28.74 — 29 июня 2026

✨ полноэкранный бросок кубиков теперь и на ПК — в окне модалки только кнопки выбора, тап по кубику открывает полноэкранную 3D-анимацию броска поверх размытого фона, тап закрывает (как на телефоне)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fba32fd8...ad5ad04b) · 7 файлов, +177 −180

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`0856d21c`](https://github.com/D1MANYCH/dnd-app/commit/0856d21c) chore(docs): релиз-пост 103 (v3.28.73 — полноэкранный бросок кубиков на телефоне)
- [`ad5ad04b`](https://github.com/D1MANYCH/dnd-app/commit/ad5ad04b) v3.28.74: feat(ui): полноэкранный бросок кубиков и на ПК (только кнопки в окне, бросок — оверлеем)

**Файлы (7):**

- `style.css` +110 −126
- `index.html` +29 −29
- `app-ui.js` +6 −21
- `docs/marketing/posts/103-fullscreen-dice-roll.txt` +15 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.73"></a>
## v3.28.73 — 29 июня 2026

✨ бросок кубиков на телефоне — экран кубиков на весь экран только с кнопками выбора; тап по кубику открывает полноэкранную 3D-анимацию броска поверх размытого фона с крупным результатом, тап по ней закрывает; плавный переход из выбора кубика в бросок (проявление арены на телефоне, «оживание» арены на ПК); 3 варианта фона арены (Космос/Сияние/Звёзды) с переключателем в настройках и сохранением выбора

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fa263b13...fba32fd8) · 8 файлов, +350 −61

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`c27e45ae`](https://github.com/D1MANYCH/dnd-app/commit/c27e45ae) chore(docs): релиз-пост 102 (v3.28.72 — парсер формулы кубиков + чипы)
- [`fba32fd8`](https://github.com/D1MANYCH/dnd-app/commit/fba32fd8) v3.28.73: feat(ui): полноэкранный экран кубиков на телефоне (3D-бросок) + плавный переход в бросок + варианты фона арены

**Файлы (8):**

- `style.css` +156 −3
- `dice-arena-bg.js` +60 −22
- `index.html` +39 −30
- `app-ui.js` +63 −1
- `data.js` +11 −3
- `docs/marketing/posts/102-dice-formula-parser.txt` +14 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.72"></a>
## v3.28.72 — 28 июня 2026

✨ UX-2: своя формула кубиков — парсер термов (NdX/dX/целый мод) с ± и несколькими группами (d20, 2к6+3, 1к8+1к6+2), нормализация к→d, клампы (кубиков ≤50, грань ≥2, итог ≥1); реальный 3D-бросок основной группы вместо вывода только числа; разбивка результата в подписи и запись в историю; быстрые вставки-чипы (к4–к20, +, −, ⌫) под полем формулы и в поповере настроек

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8b35436d...fa263b13) · 8 файлов, +343 −79

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`df9de2c9`](https://github.com/D1MANYCH/dnd-app/commit/df9de2c9) chore(docs): релиз-пост 101 (v3.28.71 — непрозрачность липких поверхностей)
- [`fa263b13`](https://github.com/D1MANYCH/dnd-app/commit/fa263b13) v3.28.72: feat(ui): надёжный парсер своей формулы кубиков + быстрые вставки-чипы

**Файлы (8):**

- `app-ui.js` +153 −45
- `index.html` +54 −30
- `tests/headless.js` +69 −0
- `style.css` +36 −0
- `docs/marketing/posts/101-sticky-surface-opacity.txt` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.71"></a>
## v3.28.71 — 28 июня 2026

🐛 липкие поверхности (шапка/статус-бар/нижняя навигация) не просвечивают контент при низкой непрозрачности — отдельный токен --surface-sticky с полом 0.86 (отвязан от --glass-alpha карточек) + усиленное размытие (--sticky-blur, +4px)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4917705a...8b35436d) · 6 файлов, +83 −60

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`13421d12`](https://github.com/D1MANYCH/dnd-app/commit/13421d12) chore(docs): актуализация чисел в listings-kit (706→719, v3.28.70)
- [`69636dd6`](https://github.com/D1MANYCH/dnd-app/commit/69636dd6) chore(docs): listings-kit — Appscope мёртв (503) → store.app, PWA-секция актуализирована
- [`8b35436d`](https://github.com/D1MANYCH/dnd-app/commit/8b35436d) v3.28.71: fix(ui): липкие поверхности (шапка/статус-бар/нижняя навигация) не просвечивают контент при низкой непрозрачности — отдельный токен --surface-sticky с полом 0.86 (отвязан от --glass-alpha карточек) + усиленное размытие (--sticky-blur, +4px); синхронизированы тёмный/светлый/auto блоки токенов

**Файлы (6):**

- `index.html` +29 −29
- `style.css` +30 −20
- `docs/marketing/listings-kit.md` +7 −7
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.70"></a>
## v3.28.70 — 28 июня 2026

🐛 актуализация счётчика заклинаний 706→719 в meta-описании, og/twitter-тегах и manifest (недокат после REQ-6: +13 заклинаний Следопыта)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3a50f859...4917705a) · 7 файлов, +66 −41

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`79fbd0ce`](https://github.com/D1MANYCH/dnd-app/commit/79fbd0ce) chore(docs): релиз-пост 100 (v3.28.69 — Трек 3 QA: имена заклинаний в билдах)
- [`4917705a`](https://github.com/D1MANYCH/dnd-app/commit/4917705a) v3.28.70: fix(meta): счётчик заклинаний 706→719 в meta-описании, og/twitter-тегах и manifest (недокат после REQ-6: +13 заклинаний Следопыта); README-версия 3.28.63→3.28.70

**Файлы (7):**

- `index.html` +32 −32
- `data.js` +10 −2
- `docs/marketing/posts/100-track3-qa-fixes.txt` +12 −0
- `CHANGELOG.md` +6 −1
- `README.md` +3 −3
- `manifest.json` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.28.69"></a>
## v3.28.69 — 28 июня 2026

🐛 Трек 3 QA — 3 устаревших имени заклинаний в prepared готовых билдов сведены к именам базы (Указующая стрела→Направленный снаряд, Божественная благосклонность→Божественное благоволение, удалён дубль Приручение животных=Дружба с животными) + алиасы для старых сохранёнок; в descе «Договор с Древним» (ур.14) Снятие проклятия→Снятие проклятья

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4356da97...3a50f859) · 7 файлов, +70 −38

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`09ef0ca9`](https://github.com/D1MANYCH/dnd-app/commit/09ef0ca9) chore(docs): релиз-пост 99 (v3.28.68 — исправления уровня/имён заклинаний)
- [`3a50f859`](https://github.com/D1MANYCH/dnd-app/commit/3a50f859) v3.28.69: fix(spells): Трек 3 QA — 3 устаревших имени заклинаний в prepared готовых билдов сведены к именам базы (Указующая стрела→Направленный снаряд, Божественная благосклонность→Божественное благоволение, удалён дубль Приручение животных=Дружба с животными) + алиасы для старых сохранёнок; в descе «Договор с Древним» (ур.14) Снятие проклятия→Снятие проклятья

**Файлы (7):**

- `index.html` +29 −29
- `data.js` +12 −4
- `docs/marketing/posts/99-spell-fixes.txt` +12 −0
- `app-core.js` +7 −0
- `CHANGELOG.md` +6 −1
- `character-builds.js` +3 −3
- `sw.js` +1 −1

</details>

<a id="v3.28.68"></a>
## v3.28.68 — 27 июня 2026

🐛 исправлены флаги REQ-6: уровень «Телепортации» 5→7 (PHB 2014); «Туча кинжалов»→«Облако кинжалов», «Воспламеняющаяся туча»→«Воспламеняющая туча» — недокат имён REQ-5b; миграция сохранёнок schema 27

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/31f547ab...4356da97) · 8 файлов, +129 −55

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`be96520d`](https://github.com/D1MANYCH/dnd-app/commit/be96520d) chore(docs): релиз-пост 98 (v3.28.67 — 13 отсутствовавших заклинаний PHB 2014)
- [`4356da97`](https://github.com/D1MANYCH/dnd-app/commit/4356da97) v3.28.68: fix(spells): закрыты флаги REQ-6 — «Телепортация» 5→7 ур. (PHB 2014); «Туча кинжалов»→«Облако кинжалов», «Воспламеняющаяся туча»→«Воспламеняющая туча» (недокат имён REQ-5b); миграция сохранёнок schema 27

**Файлы (8):**

- `index.html` +29 −29
- `tests/headless.js` +33 −13
- `app-core.js` +28 −1
- `data.js` +11 −3
- `docs/marketing/posts/98-missing-phb-spells.txt` +14 −0
- `spells.js` +7 −7
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.67"></a>
## v3.28.67 — 27 июня 2026

✨ добавлены 13 заклинаний PHB 2014, отсутствовавших в базе — Вызов на дуэль, Град шипов, Опутывающий удар, Животные чувства, Завеса стрел, Поиск ловушек, Молниевая стрела, Вещий сон, Призыв залпа + копии PH14 для Каменной кожи, Огненной стены, Сглаза и Создания прохода (были только PH24)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7289754f...31f547ab) · 16 файлов, +708 −34

<details><summary>Коммиты и файлы</summary>

**Коммиты (4):**

- [`8bf65ed1`](https://github.com/D1MANYCH/dnd-app/commit/8bf65ed1) chore(docs): релиз-пост 97 (v3.28.66 — заклинания подкласса на листе, сверка с PHB 2014)
- [`ed2170f5`](https://github.com/D1MANYCH/dnd-app/commit/ed2170f5) chore(docs): промо-кит DTF/VC (черновик поста, обложка/баннер, генератор gen_promo.py с функцией og())
- [`e6d72e8c`](https://github.com/D1MANYCH/dnd-app/commit/e6d72e8c) chore: не трекать __pycache__/*.pyc (убран случайный байткод из промо-кита)
- [`31f547ab`](https://github.com/D1MANYCH/dnd-app/commit/31f547ab) v3.28.67: feat(spells): добавлены 13 заклинаний PHB 2014, отсутствовавших в базе — Вызов на дуэль, Град шипов, Опутывающий удар, Животные чувства, Завеса стрел, Поиск ловушек, Молниевая стрела, Вещий сон, Призыв залпа + копии PH14 для Каменной кожи, Огненной стены, Сглаза и Создания прохода (были только PH24)

**Файлы (16):**

- `docs/marketing/promo/gen_promo.py` +220 −0
- `spells.js` +219 −1
- `docs/marketing/promo/preview.html` +96 −0
- `docs/marketing/promo/post-dtf-vc.md` +72 −0
- `index.html` +29 −29
- `docs/marketing/promo/README.md` +39 −0
- `docs/marketing/posts/97-subclass-spell-lists.txt` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `.gitignore` +2 −0
- `sw.js` +1 −1
- `docs/marketing/promo/__pycache__/gen_promo.cpython-314.pyc` +0 −0
- `docs/marketing/promo/01-cover.png` +0 −0
- `docs/marketing/promo/02-features.png` +0 −0
- `docs/marketing/promo/avatar.png` +0 −0
- `docs/marketing/promo/vc-banner.png` +0 −0

</details>

<a id="v3.28.66"></a>
## v3.28.66 — 27 июня 2026

✨ Заклинания подкласса (домены жреца, клятвы паладина, договоры колдуна): названия и состав сверены с Книгой Игрока 2014 и теперь отображаются в блоке ресурсов подкласса по уровням

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3bc1d46d...7289754f) · 7 файлов, +139 −95

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`369e909a`](https://github.com/D1MANYCH/dnd-app/commit/369e909a) chore(docs): релиз-пост 96 (v3.28.65 — фикс числа стихийных дисциплин Монаха)
- [`7289754f`](https://github.com/D1MANYCH/dnd-app/commit/7289754f) v3.28.66: feat(subclass): заклинания доменов/клятв/договоров — сверка с PHB 2014 + отображение в блоке ресурсов подкласса по уровням

**Файлы (7):**

- `subclass-choices-data.js` +59 −59
- `index.html` +29 −29
- `app-ui.js` +25 −3
- `data.js` +10 −2
- `docs/marketing/posts/96-monk-four-elements-count.txt` +9 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.65"></a>
## v3.28.65 — 27 июня 2026

🐛 Монах «Путь четырёх стихий»: число выбираемых стихийных дисциплин приведено к книге PHB 2014 — 1/2/3/4 на 3/6/11/17 ур. (Родство со стихией выдаётся отдельной фичей, раньше выбор был на 1 больше)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/efe15b9b...3bc1d46d) · 8 файлов, +137 −36

<details><summary>Коммиты и файлы</summary>

**Коммиты (4):**

- [`ab3cf0ae`](https://github.com/D1MANYCH/dnd-app/commit/ab3cf0ae) chore(docs): актуализация README (версия v3.28.64, статус REQ-5)
- [`5b4a315b`](https://github.com/D1MANYCH/dnd-app/commit/5b4a315b) chore(docs): листинги-кит Трек 4B (GitHub topics, awesome-dnd, alternativeto, PWA-каталоги)
- [`2423177b`](https://github.com/D1MANYCH/dnd-app/commit/2423177b) chore(docs): релиз-пост 95 (v3.28.64 — OG/Twitter-превью ссылки и скриншоты в manifest)
- [`3bc1d46d`](https://github.com/D1MANYCH/dnd-app/commit/3bc1d46d) v3.28.65: fix(mechanics): Монах «Путь четырёх стихий» — выбор стихийных дисциплин 1/2/3/4 по PHB 2014 (Родство со стихией выдаётся отдельно)

**Файлы (8):**

- `docs/marketing/listings-kit.md` +70 −0
- `index.html` +29 −29
- `docs/marketing/posts/95-link-preview-meta.txt` +15 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `subclass-choices-data.js` +4 −1
- `README.md` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.28.64"></a>
## v3.28.64 — 27 июня 2026

✨ OG/Twitter-разметка и meta-описание страницы для превью-карточки при шеринге ссылки; реальные скриншоты приложения в manifest; читаемый заголовок страницы

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/70b86830...efe15b9b) · 8 файлов, +171 −43

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`d36f91c2`](https://github.com/D1MANYCH/dnd-app/commit/d36f91c2) chore(docs): релиз-пост 93 (v3.28.62 — механика умений Чародея и Колдуна по книге PHB 2014, REQ-5f-7)
- [`533b67d6`](https://github.com/D1MANYCH/dnd-app/commit/533b67d6) chore(docs): релиз-пост 94 (v3.28.63 — механика умений Волшебника (8 школ магии) по книге PHB 2014, REQ-5f-8)
- [`efe15b9b`](https://github.com/D1MANYCH/dnd-app/commit/efe15b9b) v3.28.64: feat(seo): OG/Twitter-разметка, meta-описание и OG-картинка для превью ссылки; реальные скриншоты в manifest

**Файлы (8):**

- `index.html` +47 −30
- `docs/marketing/posts/94-mechanics-wizard.txt` +60 −0
- `docs/marketing/posts/93-mechanics-sorcerer-warlock.txt` +29 −0
- `manifest.json` +18 −9
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `assets/og-cover.png` +0 −0

</details>

<a id="v3.28.63"></a>
## v3.28.63 — 27 июня 2026

🐛 механика умений Волшебника (8 школ магии) по книге PHB 2014 (REQ-5f-8)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/89e5dd47...70b86830) · 5 файлов, +90 −64

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`70b86830`](https://github.com/D1MANYCH/dnd-app/commit/70b86830) v3.28.63: fix(mechanics): механика умений Волшебника (8 школ магии) по книге PHB 2014 (REQ-5f-8)

**Файлы (5):**

- `data.js` +40 −32
- `index.html` +29 −29
- `docs/phases/req-5f-mechanical.md` +14 −1
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.62"></a>
## v3.28.62 — 27 июня 2026

🐛 механика умений Чародея и Колдуна по книге PHB 2014 (REQ-5f-7)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/65b88ef1...89e5dd47) · 6 файлов, +93 −44

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`0b89f608`](https://github.com/D1MANYCH/dnd-app/commit/0b89f608) chore(docs): релиз-пост 92 (v3.28.61 — механика умений Монаха по книге PHB 2014, REQ-5f-6)
- [`89e5dd47`](https://github.com/D1MANYCH/dnd-app/commit/89e5dd47) v3.28.62: fix(mechanics): механика умений Чародея и Колдуна по книге PHB 2014 (REQ-5f-7)

**Файлы (6):**

- `index.html` +29 −29
- `docs/marketing/posts/92-mechanics-monk.txt` +33 −0
- `data.js` +15 −11
- `docs/phases/req-5f-mechanical.md` +9 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.61"></a>
## v3.28.61 — 27 июня 2026

🐛 механика умений Монаха по книге PHB 2014 (REQ-5f-6)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4bc09d2d...65b88ef1) · 7 файлов, +99 −48

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`ec05b8e9`](https://github.com/D1MANYCH/dnd-app/commit/ec05b8e9) chore(docs): релиз-пост 91 (v3.28.60 — механика умений Плута по книге PHB 2014, REQ-5f-5)
- [`65b88ef1`](https://github.com/D1MANYCH/dnd-app/commit/65b88ef1) v3.28.61: fix(mechanics): механика умений Монаха по книге PHB 2014 (REQ-5f-6)

**Файлы (7):**

- `index.html` +29 −29
- `docs/marketing/posts/91-mechanics-rogue.txt` +35 −0
- `data.js` +20 −12
- `subclass-choices-data.js` +4 −4
- `CHANGELOG.md` +6 −1
- `docs/phases/req-5f-mechanical.md` +4 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.60"></a>
## v3.28.60 — 26 июня 2026

🐛 механика умений Плута по книге PHB 2014 (REQ-5f-5)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1ca31e3f...4bc09d2d) · 7 файлов, +100 −50

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`ed4215b9`](https://github.com/D1MANYCH/dnd-app/commit/ed4215b9) chore(docs): релиз-пост 90 (v3.28.59 — механика умений Паладина и Следопыта по книге PHB 2014, REQ-5f-4)
- [`4bc09d2d`](https://github.com/D1MANYCH/dnd-app/commit/4bc09d2d) v3.28.60: fix(mechanics): механика умений Плута по книге PHB 2014 (REQ-5f-5)

**Файлы (7):**

- `index.html` +29 −29
- `docs/marketing/posts/90-mechanics-paladin-ranger.txt` +34 −0
- `data.js` +20 −12
- `character-builds.js` +6 −6
- `CHANGELOG.md` +6 −1
- `docs/phases/req-5f-mechanical.md` +4 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.59"></a>
## v3.28.59 — 26 июня 2026

🐛 механика умений Паладина и Следопыта по книге PHB 2014 (REQ-5f-4). Паладин: L3 +«Божественное здоровье» (Divine Health, иммунитет к болезням — отсутствовало); L20 выдуманный «Священный чемпион»→«Особенность клятвы» (у базового паладина капстоуна нет, L20=фича клятвы — Святой нимб/Мстящий ангел/Древний чемпион). Следопыт: descs переписаны под книгу — Первозданная осведомлённость (ячейка заклинания→чувствовать аберраций/небожителей/драконов/элементалей/фей/исчадий/нежить, без числа и местоположения), Маскировка на виду (1 мин камуфляжа из природных материалов + неподвижно +10 к Скрытности, не невидимость), Дикие чувства (атака по невидимым без помехи + чувство невидимых в 9 м), Убийца врагов (раз в ход +мод.МУД к атаке ИЛИ урону по избранному врагу). Убраны фантомные «Особенность архетипа» на L9/13/17 (книга даёт фичи архетипа только 3/7/11/15) + L6 добавлен пропущенный «Исследователь природы +1» + с L18 убран «Многоатакующий защитник» (опция Охотника, не базовая). Охотник: summary-descs L3/L7/L11/L15 приведены к реальным книжным опциям (Сокрушитель орд/Побег от орды/Защита от мультиатаки/Вихревая атака/Увёртливость/Стоять против течения/Невероятное уклонение). Клятва возмездия L3 «Очищение отступника» desc→книжн. (Испуг + скорость 0, не «Увещевание»). Повелитель зверей L7 «Тренировка зверя» desc→книжн. (бонус-действие Рывок/Отход/Уклонение/Помощь когда зверь не атакует + магические атаки). Фичи=отображение по ключу класс/подкласс+уровень → без миграции

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f530d2ff...1ca31e3f) · 5 файлов, +89 −49

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`416b9e7a`](https://github.com/D1MANYCH/dnd-app/commit/416b9e7a) chore(docs): релиз-пост 89 (v3.28.58 — механика умений Друида и Барда по книге PHB 2014, REQ-5f-3)
- [`1ca31e3f`](https://github.com/D1MANYCH/dnd-app/commit/1ca31e3f) v3.28.59: fix(mechanics): механика умений Паладина и Следопыта по книге PHB 2014 (REQ-5f-4)

**Файлы (5):**

- `index.html` +29 −29
- `data.js` +23 −18
- `docs/marketing/posts/89-mechanics-druid-bard.txt` +30 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.58"></a>
## v3.28.58 — 26 июня 2026

🐛 механика умений Друида и Барда по книге PHB 2014 (REQ-5f-3) — Друид: L18 «Речь зверей и растений» (выдумано)→Заклинания зверя (Beast Spells: творить заклинания друида в Диком облике, сомат.+вербал. компоненты, но без материальных); Бард: L5 разделён на «Вдохновение барда: 1к8» + добавлен «Источник вдохновения» (Font of Inspiration: восстановление зарядов Вдохновения и на коротком, и на длинном отдыхе) — раньше слиты в ярлык кубика; Коллегия знаний (Бард): L14 «Непревзойдённый навык» desc исправлен под книгу (потратить кость Вдохновения и прибавить к проверке, решение после броска — вместо выдуманной «замены кубика на минимум без траты»). Круг земли: «Арктика» оставлена для консистентности со Следопытом (книга=тундра). Фичи=отображение по ключу класс/подкласс+уровень → без миграции

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8f6b57bc...f530d2ff) · 5 файлов, +79 −36

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`20c7dc5b`](https://github.com/D1MANYCH/dnd-app/commit/20c7dc5b) chore(docs): релиз-пост 88 (v3.28.57 — механика умений Жреца по книге PHB 2014, REQ-5f-2)
- [`f530d2ff`](https://github.com/D1MANYCH/dnd-app/commit/f530d2ff) v3.28.58: fix(mechanics): механика умений Друида и Барда по книге PHB 2014 (REQ-5f-3)

**Файлы (5):**

- `index.html` +29 −29
- `docs/marketing/posts/88-mechanics-cleric.txt` +30 −0
- `data.js` +13 −5
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.57"></a>
## v3.28.57 — 26 июня 2026

🐛 механика умений Жреца по книге PHB 2014 (REQ-5f-2). База: Уничтожение нежити L11 КО4→КО2, L14 КО4→КО3, +пропущенный L17 КО4; убрана ошибочная базовая фича «Мощный заклинатель» L8 (это доменная фича Знания/Света, не базовая) + чистка garbled passive; ресурс Божественный канал 3/отдых теперь с L18 (был ошибочно с L10). Домен знаний: своп L2↔L6 (книга L2=Знания веков, L6=Чтение мыслей) + plural «Знание»→«Знания» + чистка desc Чтения мыслей. Домен природы: L1 разделён на «Послушник природы» (заговор друида + выбор навыка Уход за животными/Природа/Выживание) и «Бонусное владение» (тяж. броня). Фичи=отображение по ключу класс/подкласс+уровень → без миграции

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c0e8d261...8f6b57bc) · 6 файлов, +92 −43

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`8262428c`](https://github.com/D1MANYCH/dnd-app/commit/8262428c) chore(docs): релиз-пост 87 (v3.28.56 — механика умений Варвара и Воина по книге PHB 2014, старт REQ-5f)
- [`8f6b57bc`](https://github.com/D1MANYCH/dnd-app/commit/8f6b57bc) v3.28.57: fix(mechanics): механика умений Жреца по книге PHB 2014 (REQ-5f-2)

**Файлы (6):**

- `index.html` +29 −29
- `docs/marketing/posts/87-mechanics-barbarian-fighter-subclasses.txt` +33 −0
- `data.js` +19 −11
- `CHANGELOG.md` +6 −1
- `docs/phases/req-5f-mechanical.md` +4 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.56"></a>
## v3.28.56 — 26 июня 2026

🐛 механика умений подклассов по книге PHB 2014 — старт REQ-5f (механический проход). Варвар: L15 Непоколебимость→Непрерывная ярость и L18 Неудержимая сила→Неукротимая мощь (имена+descs под книгу). Мистический рыцарь (Воин): +умение Связь с оружием L3, L3 «3 заговора»→«2 заговора», Мистический заряд→Мистический удар L10 (был desc Всплеска действий → Eldritch Strike: помеха на спас цели), Чародейская защита→Волшебный рывок L15 (выдумана → Arcane Charge: телепорт 9м при Всплеске действий), L18 «2 атаки»→«одна атака». Воин-тотема (Варвар): +умение Искатель духов L3 (ритуалы животные чувства/разговор с животными)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8297cb9c...c0e8d261) · 6 файлов, +219 −40

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`b98cab88`](https://github.com/D1MANYCH/dnd-app/commit/b98cab88) chore(docs): релиз-пост 86 (v3.28.55 — школы магии Волшебника + пути Варвара по книге PHB 2014, финал REQ-5d)
- [`c0e8d261`](https://github.com/D1MANYCH/dnd-app/commit/c0e8d261) v3.28.56: fix(mechanics): механика умений подклассов по книге PHB 2014 (REQ-5f-1, старт механического прохода) — Варвар: Непоколебимость→Непрерывная ярость (L15) и Неудержимая сила→Неукротимая мощь (L18), имена+descs под книгу; Мистический рыцарь (Воин): +умение Связь с оружием (L3), L3 «3 заговора»→«2 заговора», Мистический заряд→Мистический удар (L10, Eldritch Strike: помеха на спас цели вместо desc Всплеска действий), Чародейская защита→Волшебный рывок (L15, Arcane Charge: телепорт 9м при Всплеске действий вместо выдуманной реакции), L18 «2 атаки»→«одна атака»; Воин-тотема (Варвар): +умение Искатель духов (L3, ритуалы животные чувства/разговор с животными). Фичи=отображение по ключу класс/подкласс+уровень → без миграции

**Файлы (6):**

- `docs/phases/req-5f-mechanical.md` +136 −0
- `index.html` +29 −29
- `docs/marketing/posts/86-naming-wizard-barbarian-subclasses.txt` +30 −0
- `data.js` +17 −9
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.55"></a>
## v3.28.55 — 26 июня 2026

🐛 имена умений подклассов Волшебника (8 школ магии) и Варвара (Путь берсерка, Путь воина-тотема) по книге PHB 2014 — финальная партия аудита. Волшебник: таксономия школ сведена к книге (Воплощение=Evocation, Вызов=Conjuration, Ограждение=Abjuration, Очарование=Enchantment; иллюзия/некромантия/преобразование/прорицание совпали), ренейм фич где механика совпала (Построение заклинаний, Усиленное воплощение, Мастер созидания/ограждения/очарования, Усиленное/Ложные воспоминания очарования, Собственная иллюзорность, Неживые рабы, Единение с не-жизнью) + синхрон школ Мистического рыцаря (Воплощения и Ограждения); миграция подкласса schema 26. Варвар: Устрашающее присутствие→Пугающее присутствие, Возмездие→Ответный удар, Дух тотема→Тотемный дух, Духовный странник→Гуляющий с духами, Тотемное воплощение→Гармония тотема (REQ-5d партия 8 — REQ-5d ЗАВЕРШЁН)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9c18758e...8297cb9c) · 9 файлов, +189 −93

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`15401e01`](https://github.com/D1MANYCH/dnd-app/commit/15401e01) chore(docs): релиз-пост 85 (v3.28.54 — имена фич происхождений Чародея и покровителей Колдуна + фикс Великого Древнего по книге PHB 2014)
- [`8297cb9c`](https://github.com/D1MANYCH/dnd-app/commit/8297cb9c) v3.28.55: fix(naming): имена умений подклассов Волшебника (8 школ магии) и Варвара (Берсерк/Воин-тотема) по книге PHB 2014 — финал REQ-5d. Волшебник: таксономия школ сведена к книге (своп ключей воплощение↔вызов, отмена→ограждение, заговаривание→очарование) + миграция schema 26 + ренейм фич + синхрон EK; Варвар: Пугающее присутствие/Ответный удар/Тотемный дух/Гуляющий с духами/Гармония тотема (REQ-5d партия 8)

**Файлы (9):**

- `data.js` +43 −35
- `index.html` +29 −29
- `tests/headless.js` +39 −12
- `app-core.js` +30 −0
- `docs/marketing/posts/85-naming-sorcerer-warlock-subclasses.txt` +26 −0
- `character-builds.js` +8 −8
- `subclass-choices-data.js` +7 −7
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.54"></a>
## v3.28.54 — 26 июня 2026

🐛 имена фич происхождений Чародея (Драконья кровь/Дикая магия) и покровителей Колдуна (Фея/Исчадие); блок Договора с Древним переписан на настоящие умения Великого Древнего по книге PHB 2014 (REQ-5d партия 7)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/16b46532...9c18758e) · 6 файлов, +89 −50

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`f7035c38`](https://github.com/D1MANYCH/dnd-app/commit/f7035c38) chore(docs): релиз-пост 84 (v3.28.53 — имена фич архетипов Плута и традиций Монаха по книге PHB 2014)
- [`9c18758e`](https://github.com/D1MANYCH/dnd-app/commit/9c18758e) v3.28.54: fix(naming): имена фич происхождений Чародея (Драконья кровь/Дикая магия) и покровителей Колдуна (Фея/Исчадие) + блок Договора с Древним переписан на настоящие умения Великого Древнего по книге PHB 2014 (REQ-5d партия 7)

**Файлы (6):**

- `index.html` +29 −29
- `data.js` +26 −18
- `docs/marketing/posts/84-naming-rogue-monk-subclasses.txt` +26 −0
- `CHANGELOG.md` +6 −1
- `subclass-choices-data.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.53"></a>
## v3.28.53 — 26 июня 2026

🐛 имена фич архетипов Плута (Вор/Убийца/Мистический ловкач) и традиций Монаха (Открытая ладонь/Тень/Четыре стихии) + стихийные дисциплины по книге PHB 2014 (REQ-5d партия 6)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6b2e5d4b...16b46532) · 6 файлов, +78 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`16b46532`](https://github.com/D1MANYCH/dnd-app/commit/16b46532) v3.28.53: fix(naming): имена фич архетипов Плута (Вор/Убийца/Мистический ловкач) и традиций Монаха (Открытая ладонь/Тень/Четыре стихии) + стихийные дисциплины по книге PHB 2014 (REQ-5d партия 6)

**Файлы (6):**

- `index.html` +29 −29
- `data.js` +22 −14
- `subclass-choices-data.js` +16 −16
- `character-builds.js` +4 −4
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.52"></a>
## v3.28.52 — 26 июня 2026

🐛 имена фич клятв Паладина (Преданности/Возмездия/Древних) и архетипов Следопыта (Охотник/Повелитель зверей) по книге PHB 2014 (REQ-5d партия 5)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e7d6f01c...6b2e5d4b) · 7 файлов, +95 −58

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`9a8471ce`](https://github.com/D1MANYCH/dnd-app/commit/9a8471ce) chore(docs): релиз-пост 83 (v3.28.51 — имена фич подклассов Друида и Барда по книге PHB 2014)
- [`6b2e5d4b`](https://github.com/D1MANYCH/dnd-app/commit/6b2e5d4b) v3.28.52: fix(naming): имена фич клятв Паладина (Преданности/Возмездия/Древних) и архетипов Следопыта (Охотник/Повелитель зверей) по книге PHB 2014 (REQ-5d партия 5)

**Файлы (7):**

- `index.html` +29 −29
- `data.js` +22 −14
- `docs/marketing/posts/83-naming-druid-bard-subclasses.txt` +24 −0
- `subclass-choices-data.js` +10 −10
- `CHANGELOG.md` +6 −1
- `character-builds.js` +3 −3
- `sw.js` +1 −1

</details>

<a id="v3.28.51"></a>
## v3.28.51 — 26 июня 2026

🐛 имена фич подклассов Друида (Круг Земли/Луны) и Барда (Коллегии Знаний/Доблести) по книге PHB 2014 (REQ-5d партия 4)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/91f7f777...e7d6f01c) · 6 файлов, +85 −48

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`a29cc777`](https://github.com/D1MANYCH/dnd-app/commit/a29cc777) chore(docs): релиз-пост 82 (v3.28.50 — имена фич доменов Жреца по книге PHB 2014)
- [`e7d6f01c`](https://github.com/D1MANYCH/dnd-app/commit/e7d6f01c) v3.28.51: fix(naming): имена фич подклассов Друида (Круг Земли/Луны) и Барда (Коллегии Знаний/Доблести) по книге PHB 2014 (REQ-5d партия 4)

**Файлы (6):**

- `index.html` +29 −29
- `data.js` +23 −15
- `docs/marketing/posts/82-naming-cleric-features.txt` +24 −0
- `CHANGELOG.md` +6 −1
- `character-builds.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.28.50"></a>
## v3.28.50 — 24 июня 2026

🐛 имена фич доменов Жреца (7 PHB-доменов) по книге PHB 2014 (REQ-5d партия 3)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/43157d60...91f7f777) · 6 файлов, +110 −71

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`a1e4943f`](https://github.com/D1MANYCH/dnd-app/commit/a1e4943f) chore(docs): релиз-пост 81 (v3.28.49 — имена базовых умений Колдуна по книге PHB 2014)
- [`91f7f777`](https://github.com/D1MANYCH/dnd-app/commit/91f7f777) v3.28.50: fix(naming): имена фич доменов Жреца (7 PHB-доменов) по книге PHB 2014 (REQ-5d партия 3)

**Файлы (6):**

- `data.js` +38 −30
- `index.html` +29 −29
- `docs/marketing/posts/81-naming-warlock-features.txt` +26 −0
- `character-builds.js` +10 −10
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.49"></a>
## v3.28.49 — 23 июня 2026

🐛 имена базовых умений Колдуна по книге PHB 2014 (REQ-5e партия 7)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/48d6cf97...43157d60) · 9 файлов, +147 −104

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`e0b7e7b1`](https://github.com/D1MANYCH/dnd-app/commit/e0b7e7b1) chore(docs): релиз-пост 80 (v3.28.48 — имена базовых умений Чародея и Волшебника по книге PHB 2014)
- [`43157d60`](https://github.com/D1MANYCH/dnd-app/commit/43157d60) v3.28.49: fix(naming): имена базовых умений Колдуна по книге PHB 2014 (REQ-5e партия 7)

**Файлы (9):**

- `class-choices.js` +34 −34
- `index.html` +29 −29
- `data.js` +24 −16
- `character-builds.js` +17 −17
- `docs/marketing/posts/80-naming-sorcerer-wizard-features.txt` +24 −0
- `docs/phases/req-5e-class-features.md` +11 −5
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `tests/headless.js` +1 −1

</details>

<a id="v3.28.48"></a>
## v3.28.48 — 23 июня 2026

🐛 имена базовых умений Чародея и Волшебника по книге PHB 2014 (REQ-5e партия 6)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6cc1b835...48d6cf97) · 8 файлов, +109 −65

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`63001094`](https://github.com/D1MANYCH/dnd-app/commit/63001094) chore(docs): релиз-пост 79 (v3.28.47 — имена базовых умений Плута и Монаха по книге PHB 2014)
- [`48d6cf97`](https://github.com/D1MANYCH/dnd-app/commit/48d6cf97) v3.28.48: fix(naming): имена базовых умений Чародея и Волшебника по книге PHB 2014 (REQ-5e партия 6)

**Файлы (8):**

- `index.html` +29 −29
- `data.js` +19 −11
- `docs/marketing/posts/79-naming-rogue-monk-features.txt` +24 −0
- `docs/phases/req-5e-class-features.md` +14 −7
- `character-builds.js` +8 −8
- `class-choices.js` +8 −8
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.47"></a>
## v3.28.47 — 23 июня 2026

🐛 имена базовых умений Плута и Монаха по книге PHB 2014 (REQ-5e партия 5)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/020b029c...6cc1b835) · 8 файлов, +115 −66

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`4f1395c4`](https://github.com/D1MANYCH/dnd-app/commit/4f1395c4) chore(docs): релиз-пост 78 (v3.28.46 — имена базовых умений Паладина по книге PHB 2014)
- [`6cc1b835`](https://github.com/D1MANYCH/dnd-app/commit/6cc1b835) v3.28.47: fix(naming): имена базовых умений Плута и Монаха по книге PHB 2014 (REQ-5e партия 5)

**Файлы (8):**

- `index.html` +29 −29
- `data.js` +28 −20
- `docs/phases/req-5e-class-features.md` +21 −9
- `docs/marketing/posts/78-naming-paladin-features.txt` +24 −0
- `character-builds.js` +5 −5
- `CHANGELOG.md` +6 −1
- `class-choices.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.46"></a>
## v3.28.46 — 23 июня 2026

🐛 имена базовых классовых умений Паладина по книге PHB 2014 (REQ-5e партия 4)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f7d33510...020b029c) · 7 файлов, +97 −55

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`ee0f18da`](https://github.com/D1MANYCH/dnd-app/commit/ee0f18da) chore(docs): релиз-пост 77 (v3.28.45 — имена базовых умений Барда и Следопыта по книге PHB 2014)
- [`020b029c`](https://github.com/D1MANYCH/dnd-app/commit/020b029c) v3.28.46: fix(naming): имена базовых классовых умений Паладина по книге PHB 2014 (REQ-5e партия 4)

**Файлы (7):**

- `index.html` +29 −29
- `data.js` +18 −10
- `docs/marketing/posts/77-naming-bard-ranger-features.txt` +25 −0
- `character-builds.js` +9 −9
- `docs/phases/req-5e-class-features.md` +9 −5
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.45"></a>
## v3.28.45 — 22 июня 2026

🐛 имена базовых классовых умений Барда и Следопыта по книге PHB 2014 (REQ-5e партия 3)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/95d4cb2b...f7d33510) · 7 файлов, +110 −71

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`f559f994`](https://github.com/D1MANYCH/dnd-app/commit/f559f994) chore(docs): релиз-пост 76 (v3.28.44 — имена базовых умений Жреца и Друида по книге PHB 2014)
- [`f7d33510`](https://github.com/D1MANYCH/dnd-app/commit/f7d33510) v3.28.45: fix(naming): имена базовых классовых умений Барда и Следопыта по книге PHB 2014 (REQ-5e партия 3)

**Файлы (7):**

- `index.html` +29 −29
- `data.js` +30 −22
- `docs/marketing/posts/76-naming-cleric-druid-features.txt` +23 −0
- `class-choices.js` +11 −11
- `docs/phases/req-5e-class-features.md` +10 −7
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.44"></a>
## v3.28.44 — 22 июня 2026

🐛 имена базовых умений Жреца и Друида по книге PHB 2014 (REQ-5e партия 2)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5c20ef9d...95d4cb2b) · 7 файлов, +108 −69

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`b2ef3109`](https://github.com/D1MANYCH/dnd-app/commit/b2ef3109) chore(docs): релиз-пост 75 (v3.28.43 — имена фич подклассов Воина: Чемпион, Мистический рыцарь)
- [`95d4cb2b`](https://github.com/D1MANYCH/dnd-app/commit/95d4cb2b) v3.28.44: fix(naming): имена базовых умений Жреца и Друида по книге PHB 2014 (REQ-5e партия 2)

**Файлы (7):**

- `index.html` +29 −29
- `character-builds.js` +17 −17
- `data.js` +21 −13
- `docs/marketing/posts/75-naming-fighter-subclasses.txt` +23 −0
- `docs/phases/req-5e-class-features.md` +11 −8
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.43"></a>
## v3.28.43 — 22 июня 2026

🐛 имена фич подклассов Воина (Чемпион, Мистический рыцарь) по книге PHB 2014 (REQ-5d партия 2)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/77b59f71...5c20ef9d) · 7 файлов, +79 −43

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`d7dde074`](https://github.com/D1MANYCH/dnd-app/commit/d7dde074) chore(docs): релиз-пост 74 (v3.28.42 — имена заклинаний уровня 9 по книге PHB 2014)
- [`5c20ef9d`](https://github.com/D1MANYCH/dnd-app/commit/5c20ef9d) v3.28.43: fix(naming): имена фич подклассов Воина (Чемпион, Мистический рыцарь) по книге PHB 2014 (REQ-5d партия 2)

**Файлы (7):**

- `index.html` +29 −29
- `data.js` +16 −8
- `docs/marketing/posts/74-naming-spells-level9.txt` +23 −0
- `CHANGELOG.md` +6 −1
- `character-builds.js` +3 −3
- `subclass-choices-data.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.42"></a>
## v3.28.42 — 22 июня 2026

🐛 имена заклинаний уровня 9 по книге PHB 2014 (REQ-5b партия 10) + единый регистр семьи «Слово Силы»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ffd5698b...77b59f71) · 9 файлов, +190 −76

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`ceefc662`](https://github.com/D1MANYCH/dnd-app/commit/ceefc662) chore(docs): релиз-пост 73 (v3.28.41 — имена заклинаний уровня 8 по книге PHB 2014)
- [`77b59f71`](https://github.com/D1MANYCH/dnd-app/commit/77b59f71) v3.28.42: fix(naming): имена заклинаний уровня 9 по книге PHB 2014 (REQ-5b партия 10)

**Файлы (9):**

- `app-core.js` +65 −6
- `index.html` +29 −29
- `spells.js` +24 −24
- `tests/headless.js` +31 −11
- `docs/marketing/posts/73-naming-spells-level8.txt` +22 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `docs/phases/req-5b-spells.md` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.41"></a>
## v3.28.41 — 22 июня 2026

🐛 имена заклинаний уровня 8 по книге PHB 2014 (REQ-5b партия 9)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c16dfe48...ffd5698b) · 9 файлов, +189 −76

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`863c17b6`](https://github.com/D1MANYCH/dnd-app/commit/863c17b6) chore(docs): релиз-пост 72 (v3.28.40 — имена заклинаний уровня 7 по книге PHB 2014)
- [`ffd5698b`](https://github.com/D1MANYCH/dnd-app/commit/ffd5698b) v3.28.41: fix(naming): имена заклинаний уровня 8 по книге PHB 2014 (REQ-5b партия 9)

**Файлы (9):**

- `app-core.js` +65 −8
- `index.html` +29 −29
- `spells.js` +22 −22
- `tests/headless.js` +30 −10
- `docs/marketing/posts/72-naming-spells-level7.txt` +22 −0
- `data.js` +12 −4
- `CHANGELOG.md` +6 −1
- `docs/phases/req-5b-spells.md` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.40"></a>
## v3.28.40 — 21 июня 2026

🐛 имена заклинаний уровня 7 по книге PHB 2014 (REQ-5b партия 8)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/011c0174...c16dfe48) · 9 файлов, +186 −76

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`17748b1a`](https://github.com/D1MANYCH/dnd-app/commit/17748b1a) chore(docs): релиз-пост 71 (v3.28.39 — имена заклинаний уровня 6 по книге PHB 2014)
- [`c16dfe48`](https://github.com/D1MANYCH/dnd-app/commit/c16dfe48) v3.28.40: fix(naming): имена заклинаний уровня 7 по книге PHB 2014 (REQ-5b партия 8)

**Файлы (9):**

- `app-core.js` +65 −10
- `index.html` +29 −29
- `spells.js` +22 −22
- `tests/headless.js` +28 −9
- `docs/marketing/posts/71-naming-spells-level6.txt` +22 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `docs/phases/req-5b-spells.md` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.39"></a>
## v3.28.39 — 21 июня 2026

🐛 имена заклинаний уровня 6 по книге PHB 2014 (REQ-5b партия 7): 23 переименования (Дезинтеграция→Распад, Цепная молния→Пляшущая молния, Исцеление→Полное исцеление, Вред→Поражение, Стена льда→Ледяная стена, Стена шипов→Терновая стена, Шар неуязвимости→Сфера неуязвимости и др.); миграция сохранёнок schema 22

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ca975b50...011c0174) · 10 файлов, +233 −101

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`cb2e3451`](https://github.com/D1MANYCH/dnd-app/commit/cb2e3451) chore(docs): релиз-пост 70 (v3.28.38 — имена заклинаний уровня 5 по книге PHB 2014)
- [`011c0174`](https://github.com/D1MANYCH/dnd-app/commit/011c0174) v3.28.39: fix(naming): имена заклинаний уровня 6 по книге PHB 2014 (REQ-5b партия 7)

**Файлы (10):**

- `spells.js` +46 −46
- `app-core.js` +82 −4
- `index.html` +29 −29
- `tests/headless.js` +26 −8
- `docs/marketing/posts/70-naming-spells-level5.txt` +22 −0
- `character-builds.js` +8 −8
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `docs/phases/req-5b-spells.md` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.38"></a>
## v3.28.38 — 21 июня 2026

🐛 имена заклинаний уровня 5 по книге PHB 2014 (REQ-5b партия 6)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d9a5bb83...ca975b50) · 12 файлов, +230 −94

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`1952e243`](https://github.com/D1MANYCH/dnd-app/commit/1952e243) chore(docs): релиз-пост 69 (v3.28.37 — имена заклинаний уровня 4 по книге PHB 2014)
- [`ca975b50`](https://github.com/D1MANYCH/dnd-app/commit/ca975b50) v3.28.38: fix(naming): имена заклинаний уровня 5 по книге PHB 2014 (REQ-5b партия 6)

**Файлы (12):**

- `app-core.js` +89 −7
- `spells.js` +41 −41
- `index.html` +29 −29
- `tests/headless.js` +25 −7
- `docs/marketing/posts/69-naming-spells-level4.txt` +22 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `subclass-choices-data.js` +2 −2
- `docs/phases/req-5b-spells.md` +2 −1
- `character-builds.js` +1 −1
- `magic-items.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.37"></a>
## v3.28.37 — 21 июня 2026

🐛 имена заклинаний уровня 4 по книге PHB 2014 (REQ-5b партия 5)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/41212ccf...d9a5bb83) · 12 файлов, +258 −99

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`7d4053bd`](https://github.com/D1MANYCH/dnd-app/commit/7d4053bd) chore(docs): релиз-пост 68 (v3.28.36 — имена заклинаний уровня 3 по книге PHB 2014)
- [`241a8a66`](https://github.com/D1MANYCH/dnd-app/commit/241a8a66) docs(readme): актуализация — фичи, счётчик заклинаний 706, версия v3.28.36, сверка названий
- [`d9a5bb83`](https://github.com/D1MANYCH/dnd-app/commit/d9a5bb83) v3.28.37: fix(naming): имена заклинаний уровня 4 по книге PHB 2014 (REQ-5b партия 5)

**Файлы (12):**

- `app-core.js` +100 −7
- `spells.js` +38 −38
- `index.html` +29 −29
- `tests/headless.js` +23 −6
- `docs/marketing/posts/68-naming-spells-level3.txt` +22 −0
- `README.md` +17 −4
- `data.js` +12 −4
- `character-builds.js` +5 −5
- `CHANGELOG.md` +6 −1
- `subclass-choices-data.js` +3 −3
- `docs/phases/req-5b-spells.md` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.36"></a>
## v3.28.36 — 20 июня 2026

🐛 имена заклинаний уровня 3 по книге PHB 2014 (REQ-5b партия 4)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c902b461...41212ccf) · 10 файлов, +237 −109

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`5a76b4a1`](https://github.com/D1MANYCH/dnd-app/commit/5a76b4a1) chore(docs): релиз-пост 67 (v3.28.35 — имена заклинаний уровня 2 по книге PHB 2014)
- [`41212ccf`](https://github.com/D1MANYCH/dnd-app/commit/41212ccf) v3.28.36: fix(naming): имена заклинаний уровня 3 по книге PHB 2014 (REQ-5b партия 4)

**Файлы (10):**

- `spells.js` +57 −57
- `app-core.js` +79 −4
- `index.html` +29 −29
- `tests/headless.js` +22 −5
- `docs/marketing/posts/67-naming-spells-level2.txt` +22 −0
- `data.js` +14 −6
- `character-builds.js` +5 −5
- `CHANGELOG.md` +6 −1
- `docs/phases/req-5b-spells.md` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.35"></a>
## v3.28.35 — 20 июня 2026

🐛 имена заклинаний уровня 2 по книге PHB 2014 (REQ-5b партия 3)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7fa97121...c902b461) · 11 файлов, +268 −136

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`0d5f22cc`](https://github.com/D1MANYCH/dnd-app/commit/0d5f22cc) chore(docs): релиз-пост 66 (v3.28.34 — имена заклинаний уровня 1 по книге PHB 2014)
- [`c902b461`](https://github.com/D1MANYCH/dnd-app/commit/c902b461) v3.28.35: fix(naming): имена заклинаний уровня 2 по книге PHB 2014 (REQ-5b партия 3)

**Файлы (11):**

- `spells.js` +72 −72
- `app-core.js` +96 −17
- `index.html` +29 −29
- `tests/headless.js` +21 −4
- `docs/marketing/posts/66-naming-spells-level1.txt` +22 −0
- `data.js` +13 −5
- `CHANGELOG.md` +6 −1
- `character-builds.js` +3 −3
- `subclass-choices-data.js` +3 −3
- `docs/phases/req-5b-spells.md` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.34"></a>
## v3.28.34 — 20 июня 2026

🐛 имена 31 заклинания уровня 1 по книге PHB 2014 (REQ-5b партия 2)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8ba9d567...7fa97121) · 11 файлов, +286 −160

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`5b429828`](https://github.com/D1MANYCH/dnd-app/commit/5b429828) chore(docs): релиз-пост 65 (v3.28.33 — имена классовых умений Варвара/Воина по книге PHB 2014)
- [`7fa97121`](https://github.com/D1MANYCH/dnd-app/commit/7fa97121) v3.28.34: fix(naming): имена заклинаний уровня 1 по книге PHB 2014 (REQ-5b партия 2)

**Файлы (11):**

- `spells.js` +62 −62
- `app-core.js` +96 −25
- `character-builds.js` +31 −31
- `index.html` +29 −29
- `docs/marketing/posts/65-naming-class-features.txt` +24 −0
- `tests/headless.js` +20 −3
- `data.js` +14 −6
- `CHANGELOG.md` +6 −1
- `docs/phases/req-5b-spells.md` +2 −1
- `subclass-choices-data.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.33"></a>
## v3.28.33 — 20 июня 2026

🐛 Имена классовых умений Варвара и Воина по книге PHB 2014: Путь дикости, Быстрое передвижение, Дикий инстинкт, Сильный критический удар, Непреклонная ярость, Дикий чемпион; Боевой стиль, Всплеск действий, Упорный. Общие боевые стили Воина/Паладина/Следопыта: Сражение большим оружием, Оборона, Сражение двумя оружиями (REQ-5e партия 1)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/71f19343...8ba9d567) · 9 файлов, +211 −63

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`19cd3e81`](https://github.com/D1MANYCH/dnd-app/commit/19cd3e81) chore(docs): релиз-пост 64 (v3.28.32 — имена манёвров и фич Боевого мастера по книге PHB 2014)
- [`8ba9d567`](https://github.com/D1MANYCH/dnd-app/commit/8ba9d567) v3.28.33: fix(naming): имена классовых умений Варвара/Воина по книге PHB 2014 (REQ-5e партия 1)

**Файлы (9):**

- `docs/phases/req-5e-class-features.md` +112 −0
- `index.html` +29 −29
- `data.js` +30 −22
- `docs/marketing/posts/64-naming-battlemaster.txt` +23 −0
- `class-choices.js` +6 −6
- `CHANGELOG.md` +7 −2
- `character-builds.js` +2 −2
- `sw.js` +1 −1
- `tests/headless.js` +1 −1

</details>

<a id="v3.28.32"></a>
## v3.28.32 — 20 июня 2026

🐛 имена манёвров и фич Боевого мастера по книге PHB 2014 (REQ-5d партия 1)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/73f24476...71f19343) · 7 файлов, +88 −51

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`f07ee697`](https://github.com/D1MANYCH/dnd-app/commit/f07ee697) chore(docs): релиз-пост 63 (v3.28.31 — имена магических предметов по книге DMG 2014)
- [`71f19343`](https://github.com/D1MANYCH/dnd-app/commit/71f19343) v3.28.32: fix(naming): имена манёвров и фич Боевого мастера по книге PHB 2014 (REQ-5d партия 1)

**Файлы (7):**

- `index.html` +29 −29
- `docs/marketing/posts/63-naming-magic-items.txt` +24 −0
- `data.js` +15 −7
- `subclass-choices-data.js` +10 −10
- `CHANGELOG.md` +6 −1
- `character-builds.js` +3 −3
- `sw.js` +1 −1

</details>

<a id="v3.28.31"></a>
## v3.28.31 — 20 июня 2026

🐛 названия каталога магических предметов приведены к книге «Руководство Мастера» (DMG 2014) — 69 переименований из 193: «Вострый меч»→«Меч головоруб», «Палочка X»→«Волшебная палочка X», «Драконобойца»→«Убийца драконов», «Огненный язык»→«Язык пламени», «Камень Иоун»→«Камень Йоун» и др. (REQ-5c)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d5301926...73f24476) · 6 файлов, +138 −103

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`fde4c1f1`](https://github.com/D1MANYCH/dnd-app/commit/fde4c1f1) chore(docs): релиз-пост 62 (v3.28.30 — имена заговоров по книге PHB 2014)
- [`73f24476`](https://github.com/D1MANYCH/dnd-app/commit/73f24476) v3.28.31: fix(naming): имена магических предметов по книге DMG 2014 (REQ-5c)

**Файлы (6):**

- `magic-items.js` +69 −69
- `index.html` +29 −29
- `docs/marketing/posts/62-naming-spells-cantrips.txt` +22 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.30"></a>
## v3.28.30 — 19 июня 2026

🐛 Названия 20 заговоров приведены к книге PHB 2014: «Огненный болт»→«Огненный снаряд», «Престидижитация»→«Фокусы», «Луч мороза»→«Луч холода», «Священный огонь»→«Священное пламя» и др. Сохранённые персонажи мигрируют автоматически (schema 16).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e5b94d7d...d5301926) · 10 файлов, +209 −111

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`2f72438e`](https://github.com/D1MANYCH/dnd-app/commit/2f72438e) chore(docs): релиз-пост 61 (v3.28.29 — выравнивание карточки персонажа)
- [`d5301926`](https://github.com/D1MANYCH/dnd-app/commit/d5301926) v3.28.30: fix(naming): имена заговоров (level 0) по книге PHB 2014 (REQ-5b партия 1)

**Файлы (10):**

- `app-core.js` +87 −24
- `spells.js` +40 −40
- `index.html` +29 −29
- `data.js` +12 −4
- `character-builds.js` +7 −7
- `docs/phases/req-5b-spells.md` +12 −2
- `docs/marketing/posts/61-fix-basics-align.txt` +12 −0
- `CHANGELOG.md` +6 −1
- `tests/headless.js` +3 −3
- `sw.js` +1 −1

</details>

<a id="v3.28.29"></a>
## v3.28.29 — 19 июня 2026

🐛 Выравнивание верхних полей карточки персонажа на ПК (Класс ↔ Раса/Вид): убран сдвиг колонок ~7px из-за кнопки «План класса»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/43a1b97b...e5b94d7d) · 6 файлов, +79 −33

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`863713bc`](https://github.com/D1MANYCH/dnd-app/commit/863713bc) chore(docs): релиз-пост 60 (REQ-5a′ — Дварф по книгам Студии PHantom)
- [`e5b94d7d`](https://github.com/D1MANYCH/dnd-app/commit/e5b94d7d) v3.28.29: fix(ui): выравнивание верхних полей карточки персонажа на ПК (Класс ↔ Раса/Вид)

**Файлы (6):**

- `index.html` +29 −29
- `docs/marketing/posts/60-naming-phantom-dwarf.txt` +20 −0
- `style.css` +13 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.28"></a>
## v3.28.28 — 19 июня 2026

🐛 Названия по книгам 2014 PHantom: раса «Дворф» → «Дварф» (+ Горный/Холмовой), язык «Дворфийский» → «Дварфский». Реконсиляция REQ-5a (книга расходится с dnd.su). Миграция сохранёнок (schema 15).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f0be2bbf...43a1b97b) · 14 файлов, +286 −85

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`692b87c3`](https://github.com/D1MANYCH/dnd-app/commit/692b87c3) chore(docs): релиз-пост 59 + статус аудита названий (REQ-5a, v3.28.24–27)
- [`f6da7697`](https://github.com/D1MANYCH/dnd-app/commit/f6da7697) chore(docs): планы фаз REQ-5b (заклинания) и REQ-5c (маг.предметы)
- [`43a1b97b`](https://github.com/D1MANYCH/dnd-app/commit/43a1b97b) v3.28.28: fix(naming): откат «Дворф»→«Дварф» + язык «Дворфийский»→«Дварфский» под книгу (REQ-5a′)

**Файлы (14):**

- `index.html` +33 −33
- `docs/naming-audit.md` +59 −1
- `docs/phases/req-5b-spells.md` +56 −0
- `data.js` +29 −21
- `build-notes-data.js` +16 −16
- `docs/phases/req-5c-magic-items.md` +30 −0
- `app-core.js` +22 −1
- `docs/marketing/posts/59-naming-dndsu.txt` +23 −0
- `character-builds.js` +4 −4
- `CHANGELOG.md` +6 −1
- `magic-items.js` +3 −3
- `tests/headless.js` +3 −3
- `spells.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.27"></a>
## v3.28.27 — 19 июня 2026

🐛 Названия состояний по dnd.su: прилагательные формы (Ослеплён→Ослеплённый, Испуган→Испуганный, Невидим→Невидимый, Лежащий→Сбитый с ног и др.); id не тронуты, активные состояния сохранёнок не ломаются

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/440ea4f7...f0be2bbf) · 4 файла, +56 −43

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`f0be2bbf`](https://github.com/D1MANYCH/dnd-app/commit/f0be2bbf) v3.28.27: fix(naming): названия состояний по dnd.su (REQ-5a)

**Файлы (4):**

- `index.html` +29 −29
- `data.js` +20 −12
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.26"></a>
## v3.28.26 — 19 июня 2026

🐛 Предыстории по dnd.su: Воин→Солдат, Благородный→Дворянин, Герой народа→Народный герой, Матрос→Моряк, Торговец/Подмастерье→Гильдейский ремесленник; слиты дубли Аколит/Преступник-Шпион/Бродяга. Миграция сохранёнок (schema 14)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/366e733c...440ea4f7) · 6 файлов, +74 −58

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`440ea4f7`](https://github.com/D1MANYCH/dnd-app/commit/440ea4f7) v3.28.26: fix(naming): предыстории по dnd.su + слияние дублей (REQ-5a)

**Файлы (6):**

- `index.html` +34 −38
- `data.js` +18 −12
- `app-core.js` +12 −3
- `CHANGELOG.md` +6 −1
- `tests/headless.js` +3 −3
- `sw.js` +1 −1

</details>

<a id="v3.28.25"></a>
## v3.28.25 — 19 июня 2026

🐛 Названия по dnd.su: раса «Дварф» → «Дворф» (+ Горный/Холмовой), язык «Дварфский» → «Дворфийский». Миграция сохранёнок (schema 13), фикс внутренней нестыковки с фичами классов/каталогом

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/610e1625...366e733c) · 9 файлов, +109 −81

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`366e733c`](https://github.com/D1MANYCH/dnd-app/commit/366e733c) v3.28.25: fix(naming): раса Дворф + язык Дворфийский по dnd.su (REQ-5a)

**Файлы (9):**

- `index.html` +33 −33
- `data.js` +29 −21
- `build-notes-data.js` +16 −16
- `app-core.js` +16 −1
- `character-builds.js` +4 −4
- `CHANGELOG.md` +6 −1
- `tests/headless.js` +3 −3
- `spells.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.24"></a>
## v3.28.24 — 19 июня 2026

🐛 Названия навыков по dnd.su: «Аркана» → «Магия», «Расследование» → «Анализ» (предыстории, классы, билды, описания)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e10d38bf...610e1625) · 9 файлов, +195 −49

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`3dab4d27`](https://github.com/D1MANYCH/dnd-app/commit/3dab4d27) chore(docs): релиз-пост 58 (каталог магических предметов v3.28.22–23)
- [`610e1625`](https://github.com/D1MANYCH/dnd-app/commit/610e1625) v3.28.24: fix(naming): навыки по dnd.su — Аркана→Магия, Расследование→Анализ (REQ-5a)

**Файлы (9):**

- `docs/naming-audit.md` +112 −0
- `index.html` +29 −29
- `data.js` +22 −14
- `docs/marketing/posts/58-magic-items-catalog.txt` +21 −0
- `CHANGELOG.md` +6 −1
- `app-core.js` +2 −2
- `character-builds.js` +1 −1
- `spells.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.23"></a>
## v3.28.23 — 19 июня 2026

✨ Пикер магических предметов в инвентаре: кнопка «Из каталога» в окне предмета → поиск (рус/eng) и фильтры по типу/редкости (193 позиции), выбор заполняет название/вес/категорию/описание

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b4c3e6d4...e10d38bf) · 6 файлов, +204 −33

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e10d38bf`](https://github.com/D1MANYCH/dnd-app/commit/e10d38bf) v3.28.23: feat(inventory): пикер магических предметов из каталога (REQ-4b)

**Файлы (6):**

- `index.html` +64 −29
- `app-inventory.js` +82 −0
- `style.css` +41 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.22"></a>
## v3.28.22 — 19 июня 2026

✨ Каталог магических предметов: датасет magic-items.js (193 позиции DMG, RU+EN названия, редкость/тип/настройка) + ленивая загрузка ensureMagicItems и кэш SW. UI-пикер — следующим патчем

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/11448bb9...b4c3e6d4) · 6 файлов, +320 −32

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`169a4001`](https://github.com/D1MANYCH/dnd-app/commit/169a4001) chore(docs): релиз-пост 57 (монеты/курс обмена, фикс подготовленных заклинаний, план класса v3.28.19–21)
- [`b4c3e6d4`](https://github.com/D1MANYCH/dnd-app/commit/b4c3e6d4) v3.28.22: feat(inventory): каталог магических предметов — датасет + ленивая загрузка (REQ-4a)

**Файлы (6):**

- `magic-items.js` +249 −0
- `index.html` +33 −28
- `docs/marketing/posts/57-coins-rate-prepared-classplan.txt` +20 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +2 −1

</details>

<a id="v3.28.21"></a>
## v3.28.21 — 19 июня 2026

✨ «План класса 1–20»: просмотр особенностей класса и подкласса по уровням для любого персонажа (не только из готового билда), кнопка у поля «Класс»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2e5c14ea...11448bb9) · 6 файлов, +101 −33

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`11448bb9`](https://github.com/D1MANYCH/dnd-app/commit/11448bb9) v3.28.21: feat(ui): «План класса 1–20» для любого персонажа

**Файлы (6):**

- `index.html` +29 −29
- `app-core.js` +51 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +4 −0
- `sw.js` +1 −1

</details>

<a id="v3.28.20"></a>
## v3.28.20 — 19 июня 2026

🐛 Билды: имена подготовленных заклинаний приводятся к названиям из базы (отметка «подготовлено» корректно привязывается к заклинанию)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/18a714c1...2e5c14ea) · 5 файлов, +66 −43

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`2e5c14ea`](https://github.com/D1MANYCH/dnd-app/commit/2e5c14ea) v3.28.20: fix(builds): подготовленные заклинания билда приводятся к именам базы

**Файлы (5):**

- `index.html` +28 −28
- `app-core.js` +21 −11
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.19"></a>
## v3.28.19 — 19 июня 2026

✨ Кошель: убран авто-пересчёт монет в золото (итог =0.00), добавлена справка курса обмена (1 ЗМ = 10 СМ = 100 ММ)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1734cd9b...18a714c1) · 7 файлов, +81 −62

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`745df354`](https://github.com/D1MANYCH/dnd-app/commit/745df354) chore(docs): релиз-пост 56 (оформление характеристик 2024 + значок броска v3.28.18)
- [`18a714c1`](https://github.com/D1MANYCH/dnd-app/commit/18a714c1) v3.28.19: feat(ui): кошель — убран авто-пересчёт монет в золото, добавлена справка курса обмена

**Файлы (7):**

- `index.html` +30 −37
- `style.css` +10 −12
- `docs/marketing/posts/56-stats-2024-layout-dice.txt` +20 −0
- `data.js` +11 −3
- `app-combat.js` +3 −8
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.18"></a>
## v3.28.18 — 18 июня 2026

✨ Вид характеристик 2024: имя характеристики на отдельной строке (длинные имена не наезжают на модификатор), низ колонок выровнен; значок 🎲 на кнопках быстрого броска — у спасбросков рядом с числом, на навыках и модификаторах бейджем в углу.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9758bf17...1734cd9b) · 6 файлов, +142 −48

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`9cdddb00`](https://github.com/D1MANYCH/dnd-app/commit/9cdddb00) chore(docs): релиз-пост 55 (локализация гайдов билдов + план 1–20 v3.28.17)
- [`1734cd9b`](https://github.com/D1MANYCH/dnd-app/commit/1734cd9b) v3.28.18: feat(ui): вид характеристик 2024 — имя на отдельной строке, ровный низ колонок, значок броска на кнопках

**Файлы (6):**

- `style.css` +69 −16
- `index.html` +35 −28
- `docs/marketing/posts/55-build-guides-localization.txt` +21 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.17"></a>
## v3.28.17 — 18 июня 2026

✨ Гайды билдов: русские термины (английские в скобках) и исправленные опечатки; план развития в окне гайда теперь показывается на 1–20 уровнях, убрана дублирующая кнопка «План 1–20»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b37a81ae...9758bf17) · 8 файлов, +480 −444

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`77f2c567`](https://github.com/D1MANYCH/dnd-app/commit/77f2c567) chore(docs): релиз-пост 54 (кости превосходства Боевого мастера v3.28.15–16)
- [`9758bf17`](https://github.com/D1MANYCH/dnd-app/commit/9758bf17) v3.28.17: feat(ui): русские термины в гайдах билдов + план 1–20 в окне гайда

**Файлы (8):**

- `character-builds.js` +403 −403
- `index.html` +28 −29
- `docs/marketing/posts/54-battlemaster-superiority-dice.txt` +21 −0
- `app-core.js` +10 −7
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.16"></a>
## v3.28.16 — 18 июня 2026

✨ SDR-2 — готовый билд «Боевой мастер — лучник» советует и авто-применяет 3 манёвра на 3 уровне (Точная атака, Отвлекающий удар, Опрокидывание); движок советов уровень-апа учитывает SUBCLASS_CHOICES

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a618f151...b37a81ae) · 7 файлов, +105 −44

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b37a81ae`](https://github.com/D1MANYCH/dnd-app/commit/b37a81ae) v3.28.16: feat(ui): SDR-2 — готовый билд Боевого мастера советует 3 манёвра

**Файлы (7):**

- `index.html` +28 −28
- `tests/headless.js` +36 −2
- `app-hp.js` +21 −8
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `character-builds.js` +2 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.15"></a>
## v3.28.15 — 17 июня 2026

✨ SDR-1 — трекер костей превосходства Боевого мастера: счётчик по уровню (4→5→6), размер кости к8/к10/к12, восстановление после короткого отдыха (подключён SUBCLASS_RESOURCES)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/48b6dc53...a618f151) · 12 файлов, +407 −41

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`4f2904ed`](https://github.com/D1MANYCH/dnd-app/commit/4f2904ed) chore(docs): релиз-пост 53 (тур по вкладке «Журнал» v3.28.14)
- [`552aaa84`](https://github.com/D1MANYCH/dnd-app/commit/552aaa84) chore(marketing): расширенный пул каналов + готовые seed-тексты VK/TG
- [`a618f151`](https://github.com/D1MANYCH/dnd-app/commit/a618f151) v3.28.15: feat(ui): SDR-1 — трекер костей превосходства Боевого мастера

**Файлы (12):**

- `docs/marketing/expanded-channels.md` +209 −0
- `index.html` +28 −28
- `app-ui.js` +36 −8
- `tests/headless.js` +38 −0
- `docs/marketing/posts/seed-vk.txt` +25 −0
- `docs/marketing/posts/53-journal-tab-tour.txt` +22 −0
- `docs/marketing/posts/seed-tg-chat.txt` +22 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `style.css` +7 −0
- `docs/marketing/README.md` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.28.14"></a>
## v3.28.14 — 16 июня 2026

✨ TOUR-6 — интерактивный тур по вкладке «Журнал» (авто-старт при первом входе, повтор из «Справки»; запись события через ＋ Событие, фильтры по типам записей) + регистрация вкладки journal в реестре туров

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1d77691a...48b6dc53) · 7 файлов, +122 −33

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`2089b9da`](https://github.com/D1MANYCH/dnd-app/commit/2089b9da) chore(docs): релиз-пост 52 (тур по вкладке «Мир» v3.28.13)
- [`48b6dc53`](https://github.com/D1MANYCH/dnd-app/commit/48b6dc53) v3.28.14: feat(ui): TOUR-6 — интерактивный тур по вкладке «Журнал» (авто-старт при первом входе, повтор из «Справки»; запись события через ＋ Событие, фильтры по типам записей) + регистрация вкладки journal в реестре туров

**Файлы (7):**

- `index.html` +29 −28
- `app-help.js` +47 −1
- `docs/marketing/posts/52-world-tab-tour.txt` +24 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +5 −0
- `sw.js` +1 −1

</details>

<a id="v3.28.13"></a>
## v3.28.13 — 16 июня 2026

✨ TOUR-5 — интерактивный тур по вкладке «Мир» (авто-старт при первом входе, повтор из «Справки»; мой персонаж, блоки существ — соратники/NPC/монстры, переход к бою) + регистрация вкладки party в реестре туров

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/79037e3f...1d77691a) · 7 файлов, +135 −33

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`9d2a5c16`](https://github.com/D1MANYCH/dnd-app/commit/9d2a5c16) chore(docs): релиз-пост 51 (тур по вкладке «Записи» v3.28.12)
- [`1d77691a`](https://github.com/D1MANYCH/dnd-app/commit/1d77691a) v3.28.13: feat(ui): TOUR-5 — интерактивный тур по вкладке «Мир» (авто-старт при первом входе, повтор из «Справки»; мой персонаж, соратники/NPC, монстры, переход к бою) + регистрация вкладки party в реестре туров

**Файлы (7):**

- `app-help.js` +60 −1
- `index.html` +29 −28
- `docs/marketing/posts/51-notes-tab-tour.txt` +22 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +7 −0
- `sw.js` +1 −1

</details>

<a id="v3.28.12"></a>
## v3.28.12 — 16 июня 2026

✨ TOUR-4 — интерактивный тур по вкладке «Записи» (авто-старт при первом входе, повтор из «Справки»; шапка раздела — поиск/добавление записи/🎲 всё/экспорт-импорт, под-табы разделов) + регистрация вкладки notes в реестре туров

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/192794f9...79037e3f) · 7 файлов, +109 −33

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`63bf15d4`](https://github.com/D1MANYCH/dnd-app/commit/63bf15d4) chore(docs): релиз-пост 50 (туры по вкладкам «Инвентарь» и «Бой» v3.28.11)
- [`79037e3f`](https://github.com/D1MANYCH/dnd-app/commit/79037e3f) v3.28.12: feat(ui): TOUR-4 — интерактивный тур по вкладке «Записи» (авто-старт при первом входе, повтор из «Справки»; шапка раздела — поиск/добавление записи/🎲 всё/экспорт-импорт, под-табы разделов) + регистрация вкладки notes в реестре туров

**Файлы (7):**

- `index.html` +29 −28
- `app-help.js` +37 −1
- `docs/marketing/posts/50-inventory-battle-tab-tours.txt` +22 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `style.css` +4 −0
- `sw.js` +1 −1

</details>

<a id="v3.28.11"></a>
## v3.28.11 — 16 июня 2026

✨ TOUR-3 — интерактивный тур по вкладке «Бой» (авто-старт при первом входе, повтор из «Справки»; выбор участников, запуск боя, трекер инициативы) + регистрация вкладки battle в реестре туров

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0bb41dd4...192794f9) · 5 файлов, +80 −33

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`192794f9`](https://github.com/D1MANYCH/dnd-app/commit/192794f9) v3.28.11: feat(ui): TOUR-3 — интерактивный тур по вкладке «Бой» (авто-старт при первом входе, повтор из «Справки»; выбор участников, запуск боя, трекер инициативы) + регистрация вкладки battle в реестре туров

**Файлы (5):**

- `index.html` +29 −28
- `app-help.js` +34 −1
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.10"></a>
## v3.28.10 — 16 июня 2026

✨ TOUR-2 — интерактивный тур по вкладке «Инвентарь» (авто-старт при первом входе, повтор из «Справки»; слоты/переноска, рюкзак с фильтрами, кошель с разменом монет) + регистрация вкладки inventory в реестре туров

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7a6680fa...0bb41dd4) · 6 файлов, +112 −33

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`59eac6c3`](https://github.com/D1MANYCH/dnd-app/commit/59eac6c3) chore(docs): релиз-пост 49 (тур по вкладке «Заклинания» v3.28.9)
- [`0bb41dd4`](https://github.com/D1MANYCH/dnd-app/commit/0bb41dd4) v3.28.10: feat(ui): TOUR-2 — интерактивный тур по вкладке «Инвентарь» (авто-старт при первом входе, повтор из «Справки»; слоты/переноска, рюкзак с фильтрами, кошель с разменом монет) + регистрация вкладки inventory в реестре туров

**Файлы (6):**

- `index.html` +29 −28
- `app-help.js` +42 −1
- `docs/marketing/posts/49-spells-tab-tour.txt` +24 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.9"></a>
## v3.28.9 — 16 июня 2026

✨ интерактивный тур по вкладке «Заклинания» — авто-старт при первом входе (характеристика заклинателя, ячейки, поиск/добавление заклинаний), повтор кнопкой «Пройти тур по разделу» в справке вкладки; общий каркас туров по вкладкам (авто-старт-хук в switchTab, «Показать обучение заново» сбрасывает все флаги онбординга)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1442c0d9...7a6680fa) · 7 файлов, +152 −34

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`80211cd6`](https://github.com/D1MANYCH/dnd-app/commit/80211cd6) chore(docs): релиз-пост 48 (ссылка на Telegram в окнах обновления v3.28.8)
- [`7a6680fa`](https://github.com/D1MANYCH/dnd-app/commit/7a6680fa) v3.28.9: feat(ui): TOUR-1 — интерактивный тур по вкладке «Заклинания» (авто-старт при первом входе, повтор из «Справки»; характеристика заклинателя, ячейки, поиск/добавление) + общий каркас туров по вкладкам (реестр TOUR_TABS, хук в switchTab, «Показать обучение заново» сбрасывает все флаги онбординга)

**Файлы (7):**

- `app-help.js` +92 −2
- `index.html` +29 −28
- `data.js` +10 −2
- `docs/marketing/posts/48-update-window-telegram.txt` +12 −0
- `CHANGELOG.md` +6 −1
- `app-core.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.28.8"></a>
## v3.28.8 — 16 июня 2026

✨ окна обновления («Доступно обновление» и «Обновлено») — добавлена ссылка на Telegram-канал @dndlistru с анонсами обновлений, опросами и новостями

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/112f60bd...1442c0d9) · 6 файлов, +100 −33

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1442c0d9`](https://github.com/D1MANYCH/dnd-app/commit/1442c0d9) v3.28.8: feat(ui): окна обновления («Доступно обновление» и «Обновлено») — добавлена ссылка на Telegram-канал @dndlistru с анонсами обновлений, опросами и новостями

**Файлы (6):**

- `index.html` +28 −28
- `style.css` +41 −0
- `data.js` +11 −3
- `app-ui.js` +13 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.7"></a>
## v3.28.7 — 15 июня 2026

🐛 интерактивный тур: исправлено затемнение фона — на части браузеров и при зуме экран не темнел, подсказки накладывались на светлый интерфейс и подсветка не совпадала с кнопками; затемнение переведено на сплошные панели вокруг подсвеченного элемента

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/cfedfb78...112f60bd) · 7 файлов, +125 −73

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`8002c1c8`](https://github.com/D1MANYCH/dnd-app/commit/8002c1c8) chore(docs): релиз-пост 47 (интерактивный тур v3.28.6)
- [`112f60bd`](https://github.com/D1MANYCH/dnd-app/commit/112f60bd) v3.28.7: fix(ui): затемнение тура — на части браузеров и при зуме box-shadow 9999px не рендерился (экран не темнел, подсказки на светлом фоне, подсветка не совпадала); замена на 4 сплошные панели вокруг подсвеченного элемента + рамка

**Файлы (7):**

- `app-help.js` +41 −26
- `index.html` +28 −28
- `style.css` +16 −15
- `docs/marketing/posts/47-interactive-tour.txt` +23 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.6"></a>
## v3.28.6 — 15 июня 2026

✨ интерактивный тур по интерфейсу: затемнение с подсветкой реальных кнопок и пояснениями, шаги Назад/Далее/Готово со счётчиком; тур по главному экрану (новый персонаж, готовый билд, копии, настройки) и по листу персонажа (разделы, кубики, хиты и класс доспеха); запускается из приветствия, при первом открытии персонажа и кнопкой в справке; для уровня «первый раз в D&D» добавлены пояснения терминов (d20, хиты, КД)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ea1bc4f2...cfedfb78) · 8 файлов, +518 −32

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`b8a832e7`](https://github.com/D1MANYCH/dnd-app/commit/b8a832e7) chore(docs): релиз-пост 46 (приветствие первого запуска v3.28.5)
- [`cfedfb78`](https://github.com/D1MANYCH/dnd-app/commit/cfedfb78) v3.28.6: feat(ui): интерактивный тур по интерфейсу — затемнение с подсветкой реальных кнопок и пояснениями (Назад/Далее/Готово, счётчик); туры по главному экрану и листу персонажа; запуск из приветствия, при первом открытии персонажа и из справки; для новичков пояснения терминов (d20, хиты, КД)

**Файлы (8):**

- `app-help.js` +315 −0
- `style.css` +131 −0
- `index.html` +29 −28
- `docs/marketing/posts/46-welcome-onboarding.txt` +24 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `app-core.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.28.5"></a>
## v3.28.5 — 15 июня 2026

✨ приветствие первого запуска — на старте выбор уровня знакомства с D&D (новичок / знаю игру); новичку краткий разбор «что такое D&D» со ссылкой на правила; «Показать обучение заново» в настройках

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0ee24085...ea1bc4f2) · 7 файлов, +411 −32

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`982afd7d`](https://github.com/D1MANYCH/dnd-app/commit/982afd7d) chore(docs): релиз-пост 45 (контекстная справка v3.28.4)
- [`ea1bc4f2`](https://github.com/D1MANYCH/dnd-app/commit/ea1bc4f2) v3.28.5: feat(ui): приветствие первого запуска — на старте выбор уровня знакомства с D&D (новичок / знаю игру); новичку краткий разбор «что такое D&D» со ссылкой на правила; «Показать обучение заново» в настройках

**Файлы (7):**

- `style.css` +166 −0
- `index.html` +96 −28
- `app-help.js` +108 −0
- `docs/marketing/posts/45-help-context-buttons.txt` +24 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.4"></a>
## v3.28.4 — 15 июня 2026

✨ контекстная справка: кнопка «❓ Справка» в каждой вкладке (лист, заклинания, инвентарь, бой, записи, мир, журнал) и в окне кубиков открывает help-центр на нужном разделе; на листе кнопка перенесена в строку «Основа персонажа», кнопка «Изменить» сделана компактнее

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3ebaf42f...0ee24085) · 6 файлов, +128 −33

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`9f7f9c90`](https://github.com/D1MANYCH/dnd-app/commit/9f7f9c90) chore(docs): релиз-пост 44 (раскладка характеристик 2024 v3.28.3)
- [`0ee24085`](https://github.com/D1MANYCH/dnd-app/commit/0ee24085) v3.28.4: feat(ui): контекстная справка — кнопка «❓ Справка» в каждой вкладке и окне кубиков открывает help-центр на нужном разделе; на листе кнопка в строке «Основа персонажа», «Изменить» компактнее

**Файлы (6):**

- `index.html` +46 −29
- `style.css` +51 −0
- `docs/marketing/posts/44-stats-2024-layout.txt` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.3"></a>
## v3.28.3 — 15 июня 2026

🐛 характеристики 2024 — шапка карточки в одну строку (имя + модификатор + значение), колонки выровнены по высоте (masonry), пассивная внимательность отдельной строкой под колонками; убрано пустое пространство снизу

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/acbbf0e6...3ebaf42f) · 6 файлов, +130 −63

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`fbbd690b`](https://github.com/D1MANYCH/dnd-app/commit/fbbd690b) chore(docs): релиз-пост 43 (справочный центр v3.28.2)
- [`3ebaf42f`](https://github.com/D1MANYCH/dnd-app/commit/3ebaf42f) v3.28.3: fix(ui): характеристики 2024 — шапка карточки в одну строку (имя + модификатор + значение), выровненные колонки (masonry), пассивная внимательность отдельной строкой; убрано пустое пространство снизу

**Файлы (6):**

- `index.html` +47 −49
- `style.css` +40 −10
- `docs/marketing/posts/43-help-center.txt` +26 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.2"></a>
## v3.28.2 — 15 июня 2026

✨ справочный центр: пункт «❓ Справка» в боковом меню открывает модалку с разделами по вкладкам (что такое D&D, с чего начать, лист, заклинания, инвентарь, бой, мир, записи, журнал, кубики, данные)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/348878d6...acbbf0e6) · 7 файлов, +404 −32

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`101c4f2d`](https://github.com/D1MANYCH/dnd-app/commit/101c4f2d) chore(docs): релиз-пост 42 (карточки персонажей v3.28.1)
- [`acbbf0e6`](https://github.com/D1MANYCH/dnd-app/commit/acbbf0e6) v3.28.2: feat(ui): справочный центр — пункт «❓ Справка» в боковом меню открывает модалку с разделами по вкладкам (что такое D&D, с чего начать, лист, заклинания, инвентарь, бой, мир, записи, журнал, кубики, данные)

**Файлы (7):**

- `index.html` +212 −27
- `style.css` +112 −0
- `app-help.js` +47 −0
- `data.js` +11 −3
- `docs/marketing/posts/42-character-card-layout.txt` +14 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +2 −1

</details>

<a id="v3.28.1"></a>
## v3.28.1 — 14 июня 2026

🐛 карточки персонажей: имя на всю ширину первой строкой (видно полностью), кнопки вынесены в отдельный нижний ряд, одинаковая высота соседних карточек в сетке, мировоззрение показывается всегда (плейсхолдер «не выбрано»), предыстория — отдельной строкой при наличии

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1c81d36b...348878d6) · 7 файлов, +102 −40

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`a66c3217`](https://github.com/D1MANYCH/dnd-app/commit/a66c3217) chore(docs): релиз-пост 41 (сворачиваемые характеристики + фиксы v3.28.0)
- [`348878d6`](https://github.com/D1MANYCH/dnd-app/commit/348878d6) v3.28.1: fix(ui): карточки персонажей — имя на всю ширину первой строкой, кнопки отдельным нижним рядом, одинаковая высота соседних карточек, мировоззрение всегда видно (плейсхолдер «не выбрано»), предыстория строкой при наличии

**Файлы (7):**

- `index.html` +27 −27
- `style.css` +33 −2
- `docs/marketing/posts/41-stats-collapse-fixes.txt` +17 −0
- `app-core.js` +8 −7
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.28.0"></a>
## v3.28.0 — 14 июня 2026

✨ Характеристики: сворачиваемая секция (кнопка-стрелка, состояние запоминается) + на телефоне компактные карточки в 2 колонки, навыки/спасброски вынесены в отдельные секции; фикс: текст кнопок-чипов (сортировка/редакция/фильтры) не пропадает при наведении

🐛 Выравнивание: элементы характеристик по центру строк (значок экспертизы «E» больше не уезжает вверх); в окне кубиков × и «Бросить» выровнены по центру

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/87d9638a...1c81d36b) · 7 файлов, +150 −37

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`4200c6c9`](https://github.com/D1MANYCH/dnd-app/commit/4200c6c9) chore(docs): релиз-пост 40 (исправления вёрстки v3.27.2)
- [`1c81d36b`](https://github.com/D1MANYCH/dnd-app/commit/1c81d36b) v3.28.0: feat(ui): сворачиваемые характеристики + 2 колонки на телефоне; фиксы наведения кнопок-чипов и выравнивания (экспертиза «E», × и «Бросить» в окне кубиков)

**Файлы (7):**

- `index.html` +29 −28
- `style.css` +48 −2
- `app-ui.js` +40 −3
- `docs/marketing/posts/40-ui-fixes.txt` +14 −0
- `data.js` +11 −2
- `CHANGELOG.md` +7 −1
- `sw.js` +1 −1

</details>

<a id="v3.27.2"></a>
## v3.27.2 — 14 июня 2026

🐛 Полировка UI: разделитель списка персонажей и кнопок на главной; полные имена персонажей (перенос строк); выпадающие списки в тон теме; поля основы и мировоззрения не обрезаются (один столбец); статус-бар не перекрывает шапку на малых экранах

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ca95c54e...87d9638a) · 7 файлов, +121 −55

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`dea50b6e`](https://github.com/D1MANYCH/dnd-app/commit/dea50b6e) chore(docs): релиз-пост 39 (полировка интерфейса v3.27.1)
- [`87d9638a`](https://github.com/D1MANYCH/dnd-app/commit/87d9638a) v3.27.2: fix(ui): полировка вёрстки — полные имена персонажей, читаемые поля основы/мировоззрения, тематические выпадающие списки, статус-бар не перекрывает шапку, разделитель на главной

**Файлы (7):**

- `index.html` +48 −46
- `style.css` +24 −5
- `app-ui.js` +19 −0
- `docs/marketing/posts/39-ui-polish.txt` +13 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.27.1"></a>
## v3.27.1 — 14 июня 2026

✨ UI6-6 — полировка вкладок: плоские поверхности и спокойные ховеры на остатках (заклинания/инвентарь/бой/заметки/отряд/журнал/создание), модалках, дайс-модалке и right-rail; мягче тени модалок/дроверов; убран глянец полосы ХП

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b1f011a8...ca95c54e) · 6 файлов, +151 −129

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`5dcb507b`](https://github.com/D1MANYCH/dnd-app/commit/5dcb507b) chore(docs): релиз-пост 38 (fantasy-modern рефреш v3.27.0)
- [`ca95c54e`](https://github.com/D1MANYCH/dnd-app/commit/ca95c54e) v3.27.1: feat(ui): UI6-6 — полировка остатков вкладок/модалок/right-rail (плоские поверхности, спокойные ховеры, мягче тени, убран глянец полосы ХП)

**Файлы (6):**

- `style.css` +91 −97
- `index.html` +27 −27
- `docs/marketing/posts/38-fantasy-modern-refresh.txt` +15 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.27.0"></a>
## v3.27.0 — 13 июня 2026

✨ UI6-5 — fantasy-modern: мягче тени (меньше alpha, blur ≤24px), единый ease без «прыжка», кнопки и карточки без глянцевых градиентов и подскоков при наведении

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4e778bec...b1f011a8) · 6 файлов, +105 −79

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`76d37685`](https://github.com/D1MANYCH/dnd-app/commit/76d37685) chore(docs): релиз-пост 37 (лист характеристик 2024 v3.26.0)
- [`b1f011a8`](https://github.com/D1MANYCH/dnd-app/commit/b1f011a8) v3.27.0: feat(ui): UI6-5 — fantasy-modern рефреш токенов (плоские кнопки/карточки, мягче тени, спокойнее анимации)

**Файлы (6):**

- `style.css` +46 −48
- `index.html` +27 −27
- `docs/marketing/posts/37-stats-2024-cards.txt` +15 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.26.0"></a>
## v3.26.0 — 13 июня 2026

✨ UI6-4 — лист характеристик в стиле 2024: спасброски и навыки сгруппированы в карточках характеристик (вид по умолчанию), тумблер «Классический» в настройках

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d3711e81...4e778bec) · 9 файлов, +597 −163

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`e715b132`](https://github.com/D1MANYCH/dnd-app/commit/e715b132) chore(docs): релиз-пост 36 (переключатель редакции 2014/2024 v3.25.11)
- [`4e778bec`](https://github.com/D1MANYCH/dnd-app/commit/4e778bec) v3.26.0: feat(ui): UI6-4 — лист характеристик в стиле 2024 (компактные карточки + тумблер «Классический»)

**Файлы (9):**

- `style.css` +243 −73
- `index.html` +117 −77
- `app-combat.js` +70 −8
- `app-ui.js` +75 −0
- `tests/headless.js` +61 −1
- `docs/marketing/posts/36-edition-switcher.txt` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.25.11"></a>
## v3.25.11 — 13 июня 2026

✨ UI6-3: переключатель редакции 2014/2024 на главном экране (2024 — заглушка «в разработке»)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a2bf634d...d3711e81) · 7 файлов, +159 −31

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`19180168`](https://github.com/D1MANYCH/dnd-app/commit/19180168) chore(docs): релиз-пост 35 (главный экран — сетка на десктопе v3.25.10)
- [`d3711e81`](https://github.com/D1MANYCH/dnd-app/commit/d3711e81) v3.25.11: feat(ui): UI6-3 — переключатель редакции 2014/2024 на главном экране (2024 — заглушка «в разработке»)

**Файлы (7):**

- `style.css` +67 −0
- `index.html` +32 −27
- `app-ui.js` +29 −0
- `docs/marketing/posts/35-desktop-home-grid.txt` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.25.10"></a>
## v3.25.10 — 13 июня 2026

✨ UI6-2: главный экран — основные действия и утилиты в адаптивную сетку, список персонажей в 2 колонки на десктопе (≥768px); на телефоне всё стопкой

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8cf3447a...a2bf634d) · 5 файлов, +69 −31

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`a2bf634d`](https://github.com/D1MANYCH/dnd-app/commit/a2bf634d) v3.25.10: feat(ui): UI6-2 — главный экран: действия и список персонажей в адаптивную сетку на десктопе (≥768px)

**Файлы (5):**

- `index.html` +31 −27
- `style.css` +21 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.25.9"></a>
## v3.25.9 — 13 июня 2026

🔧 Удалён счётчик Яндекс.Метрики

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7af2fc2f...8cf3447a) · 5 файлов, +69 −44

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`f7cdb478`](https://github.com/D1MANYCH/dnd-app/commit/f7cdb478) chore(docs): релиз-пост 34 (фикс авто-акцента v3.25.8 + план интерфейса)
- [`8cf3447a`](https://github.com/D1MANYCH/dnd-app/commit/8cf3447a) v3.25.9: chore(analytics): удалён счётчик Яндекс.Метрики

**Файлы (5):**

- `index.html` +27 −40
- `docs/marketing/posts/34-accent-fix-and-roadmap.txt` +25 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.25.8"></a>
## v3.25.8 — 13 июня 2026

🐛 авто-акцент по классу: обновляется при переключении персонажей и возврате на главную; включён по умолчанию (ручной выбор акцента сохраняется); app-ui.js подключён к node-тестам, +9 проверок (БЛОК 13), 225/225

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b73158c7...7af2fc2f) · 9 файлов, +150 −34

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`d7474f7c`](https://github.com/D1MANYCH/dnd-app/commit/d7474f7c) chore(docs): релиз-пост 33 (счётчик Метрики)
- [`7af2fc2f`](https://github.com/D1MANYCH/dnd-app/commit/7af2fc2f) v3.25.8: fix(ui): UI6-1 — авто-акцент по классу обновляется при переключении персонажей + ON по умолчанию

**Файлы (9):**

- `tests/headless.js` +56 −1
- `index.html` +27 −27
- `tests/headless-node.js` +21 −1
- `data.js` +10 −2
- `docs/marketing/posts/33-yandex-metrika.txt` +12 −0
- `app-ui.js` +9 −1
- `app-core.js` +8 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.25.7"></a>
## v3.25.7 — 13 июня 2026

🔧 Добавлен счётчик Яндекс.Метрики (статистика посещений)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/093ccbf7...b73158c7) · 6 файлов, +90 −32

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`d87e303f`](https://github.com/D1MANYCH/dnd-app/commit/d87e303f) chore(docs): релиз-пост 31 (логи действий по вкладкам)
- [`dffa790c`](https://github.com/D1MANYCH/dnd-app/commit/dffa790c) chore(docs): релиз-пост 32 (итоги серии v3.25.3–3.25.6)
- [`b73158c7`](https://github.com/D1MANYCH/dnd-app/commit/b73158c7) v3.25.7: chore(analytics): счётчик Яндекс.Метрики — статистика посещений (id 109811248) в index.html

**Файлы (6):**

- `index.html` +40 −27
- `docs/marketing/posts/31-module-action-logs.txt` +17 −0
- `docs/marketing/posts/32-series-recap.txt` +15 −0
- `data.js` +11 −3
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.25.6"></a>
## v3.25.6 — 12 июня 2026

✨ FEAT-LOG-2: явные логи действий (AppLog) в модулях combat/hp/inventory/spells/notes/party — категории combat, hp, character, inventory, spells, notes, party, battle в панели Ctrl+Shift+L

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/964a1113...093ccbf7) · 11 файлов, +135 −36

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`1f3d3ec5`](https://github.com/D1MANYCH/dnd-app/commit/1f3d3ec5) chore(docs): релиз-пост 30 (чистка CSS)
- [`093ccbf7`](https://github.com/D1MANYCH/dnd-app/commit/093ccbf7) v3.25.6: feat(log): FEAT-LOG-2 — явные логи действий в combat/hp/inventory/spells/notes/party: 56 вызовов AppLog, категории combat/hp/character/inventory/spells/notes/party/battle в панели Ctrl+Shift+L

**Файлы (11):**

- `index.html` +27 −27
- `app-party.js` +29 −5
- `app-spells.js` +17 −0
- `data.js` +10 −2
- `app-inventory.js` +11 −0
- `docs/marketing/posts/30-css-cleanup.txt` +11 −0
- `app-combat.js` +9 −0
- `app-hp.js` +9 −0
- `CHANGELOG.md` +6 −1
- `app-notes.js` +5 −0
- `sw.js` +1 −1

</details>

<a id="v3.25.5"></a>
## v3.25.5 — 12 июня 2026

🔧 OPT-7 — чистка мёртвого CSS по отчёту OPT-6: −155 правил и 2 keyframes (~18 КБ, −641 строка), фикс битого комментария light-темы (терялся focus ring)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0e1fa6c7...964a1113) · 8 файлов, +946 −987

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`edf5d161`](https://github.com/D1MANYCH/dnd-app/commit/edf5d161) chore(docs): релиз-пост 29 (фикс 3D-кубиков)
- [`5e208181`](https://github.com/D1MANYCH/dnd-app/commit/5e208181) chore(tools): OPT-6 — отчёт использования CSS (tools/css-usage-report.js + docs/css-usage-report.md)
- [`964a1113`](https://github.com/D1MANYCH/dnd-app/commit/964a1113) v3.25.5: chore(css): OPT-7 — чистка мёртвого CSS по отчёту OPT-6: −155 правил и 2 keyframes (~18 КБ, −641 строка), фикс битого комментария light-темы (терялся focus ring)

**Файлы (8):**

- `docs/css-usage-report.md` +407 −315
- `style.css` +6 −641
- `tools/css-usage-report.js` +477 −0
- `index.html` +27 −27
- `data.js` +10 −2
- `docs/marketing/posts/29-dice-roll-race-fix.txt` +12 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.25.4"></a>
## v3.25.4 — 12 июня 2026

🐛 Кубики: быстрые повторные броски больше не теряются — новый бросок мгновенно показывает результат предыдущего; устранены каскад таймаутов 10с и двойной куб d20; индикация «…» на время броска

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bb110283...0e1fa6c7) · 9 файлов, +468 −77

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`5c53eed5`](https://github.com/D1MANYCH/dnd-app/commit/5c53eed5) chore(docs): релиз-пост 28 (ленивый SRD-бестиарий)
- [`8e44521d`](https://github.com/D1MANYCH/dnd-app/commit/8e44521d) chore(tests): TEST-3 — app-spells и app-party в обоих раннерах, тесты 203→216
- [`0e1fa6c7`](https://github.com/D1MANYCH/dnd-app/commit/0e1fa6c7) v3.25.4: fix(dice): сериализация 3D-бросков — новый бросок прерывает предыдущий, устранены каскад таймаутов 10с и двойной d20, индикация «…» на время броска

**Файлы (9):**

- `tests/headless.js` +313 −1
- `app-ui.js` +83 −42
- `index.html` +27 −27
- `data.js` +11 −3
- `docs/marketing/posts/28-lazy-srd-bestiary.txt` +11 −0
- `tests/headless-node.js` +9 −1
- `tests/runner.html` +7 −1
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.25.3"></a>
## v3.25.3 — 11 июня 2026

🔧 Ленивая загрузка SRD-бестиария: monsters-srd.js + npc-srd.js (~61 КБ) грузятся при открытии пикеров отряда, а не при старте

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/50bcee79...bb110283) · 10 файлов, +144 −94

<details><summary>Коммиты и файлы</summary>

**Коммиты (4):**

- [`3520e4fb`](https://github.com/D1MANYCH/dnd-app/commit/3520e4fb) chore(docs): релиз-пост 26 (ленивые заметки билдов)
- [`0436d132`](https://github.com/D1MANYCH/dnd-app/commit/0436d132) chore(docs): DOCS-1 — актуализация CLAUDE.md и ARCHITECTURE.md
- [`e82ecab1`](https://github.com/D1MANYCH/dnd-app/commit/e82ecab1) chore(docs): релиз-пост 27 (актуализация документации)
- [`bb110283`](https://github.com/D1MANYCH/dnd-app/commit/bb110283) v3.25.3: chore(perf): PERF-3 — ленивый SRD-бестиарий (~61 КБ) при открытии пикеров

**Файлы (10):**

- `index.html` +38 −29
- `docs/ARCHITECTURE.md` +33 −16
- `docs/ui-v3-plan.md` +0 −43
- `app-party.js` +23 −0
- `docs/marketing/posts/27-docs-refresh.txt` +14 −0
- `data.js` +10 −2
- `docs/marketing/posts/26-lazy-build-notes.txt` +11 −0
- `CLAUDE.md` +8 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.25.2"></a>
## v3.25.2 — 11 июня 2026

🔧 PERF-2: заметки билдов (build-notes-data.js, ~530 КБ) грузятся лениво при применении билда — быстрее холодный старт

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1f861741...50bcee79) · 14 файлов, +549 −37

<details><summary>Коммиты и файлы</summary>

**Коммиты (5):**

- [`7bfbf148`](https://github.com/D1MANYCH/dnd-app/commit/7bfbf148) test(data): round-trip импорт/экспорт + миграции + инвентарь (БЛОКИ 9b/10) + снапшот localStorage в раннере (TEST-2)
- [`8954e55d`](https://github.com/D1MANYCH/dnd-app/commit/8954e55d) chore(docs): релиз-пост 24 (автотесты импорта/экспорта и инвентаря)
- [`d472554d`](https://github.com/D1MANYCH/dnd-app/commit/d472554d) chore(ci): GitHub Action на тесты + проверка инварианта релиза (TOOL-3)
- [`9a211d15`](https://github.com/D1MANYCH/dnd-app/commit/9a211d15) chore(docs): релиз-пост 25 (CI на GitHub Actions)
- [`50bcee79`](https://github.com/D1MANYCH/dnd-app/commit/50bcee79) v3.25.2: chore(perf): PERF-2 — ленивые заметки билдов (~530 КБ) при применении

**Файлы (14):**

- `tests/headless.js` +308 −1
- `tools/check-invariant.js` +104 −0
- `index.html` +38 −28
- `.github/workflows/tests.yml` +19 −0
- `docs/marketing/posts/24-import-export-inventory-tests.txt` +17 −0
- `data.js` +11 −3
- `docs/marketing/posts/25-ci-github-actions.txt` +14 −0
- `app-core.js` +11 −0
- `dev-verify-builds.js` +8 −0
- `CHANGELOG.md` +6 −1
- `character-builds.js` +5 −2
- `tests/headless-node.js` +5 −1
- `sw.js` +1 −1
- `tests/runner.html` +2 −0

</details>

<a id="v3.25.1"></a>
## v3.25.1 — 10 июня 2026

🐛 Импорт бэкапа больше не ломает список персонажей, если у персонажа в файле нет боевых полей (combat/stats и др.) — недостающее достраивается значениями по умолчанию

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9c61a015...1f861741) · 7 файлов, +134 −31

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`ded81313`](https://github.com/D1MANYCH/dnd-app/commit/ded81313) chore(docs): релиз-пост v3.25.0 (бэкапы, защита хранилища, быстрый старт)
- [`1f861741`](https://github.com/D1MANYCH/dnd-app/commit/1f861741) v3.25.1: fix(data): импорт персонажа без combat/stats не роняет список персонажей

**Файлы (7):**

- `tests/headless.js` +55 −0
- `index.html` +27 −27
- `app-core.js` +21 −0
- `docs/marketing/posts/23-backups-storage-fast-start.txt` +14 −0
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.25.0"></a>
## v3.25.0 — 10 июня 2026

✨ DATA-2: авто-резервные копии в IndexedDB — ежедневный снапшот, снапшот перед импортом и ручная кнопка (хранятся 7 последних, восстановление списком на экране персонажей); пользовательские заклинания теперь входят в полный бэкап (exportData/importData)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/48a99414...9c61a015) · 6 файлов, +306 −48

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9c61a015`](https://github.com/D1MANYCH/dnd-app/commit/9c61a015) v3.25.0: feat(data): DATA-2 — авто-бэкап в IndexedDB + userSpells в конверте экспорта

**Файлы (6):**

- `app-backup.js` +208 −0
- `app-core.js` +45 −18
- `index.html` +35 −26
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +2 −1

</details>

<a id="v3.24.35"></a>
## v3.24.35 — 10 июня 2026

✨ DATA-1: защита данных от вытеснения браузером (navigator.storage.persist) + индикатор хранилища на экране персонажей (статус и занятый объём)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/332920d8...48a99414) · 5 файлов, +102 −30

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`48a99414`](https://github.com/D1MANYCH/dnd-app/commit/48a99414) v3.24.35: feat(data): DATA-1 — persistent storage + индикатор хранилища

**Файлы (5):**

- `app-core.js` +58 −0
- `index.html` +27 −26
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.24.34"></a>
## v3.24.34 — 10 июня 2026

🔧 PERF-1: PDF-стек (jsPDF + Roboto + app-pdf, ~600 КБ) грузится лениво по первому клику 📄 — быстрее холодный старт

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/84b0c347...332920d8) · 7 файлов, +203 −32

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`7e67f65b`](https://github.com/D1MANYCH/dnd-app/commit/7e67f65b) chore(docs): релиз-пост v3.24.33 (заклинания при повышении уровня + фильтр поиска)
- [`0e70a7e2`](https://github.com/D1MANYCH/dnd-app/commit/0e70a7e2) chore(marketing): список конкретных сообществ для посева (со ссылками)
- [`332920d8`](https://github.com/D1MANYCH/dnd-app/commit/332920d8) v3.24.34: chore(perf): PERF-1 — ленивый PDF-стек (~600 КБ) по первому клику

**Файлы (7):**

- `docs/marketing/seeding-targets.md` +102 −0
- `index.html` +68 −27
- `data.js` +11 −3
- `docs/marketing/posts/22-levelup-spells-search-filter.txt` +14 −0
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1
- `docs/marketing/README.md` +1 −0

</details>

<a id="v3.24.33"></a>
## v3.24.33 — 8 июня 2026

🐛 Окно повышения уровня: убран встроенный поиск заклинаний — теперь рекомендации билда с кнопкой добавить + кнопка перехода на вкладку «Заклинания». Поиск заклинаний по умолчанию ограничен классом персонажа и не показывает уровни выше доступного

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f942dbe1...84b0c347) · 7 файлов, +116 −129

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`84b0c347`](https://github.com/D1MANYCH/dnd-app/commit/84b0c347) v3.24.33: fix(ui): окно повышения уровня — два пути для заклинаний + фильтр поиска

**Файлы (7):**

- `app-hp.js` +40 −88
- `index.html` +26 −26
- `app-spells.js` +28 −2
- `style.css` +5 −9
- `data.js` +10 −2
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.24.32"></a>
## v3.24.32 — 8 июня 2026

🐛 Повышение уровня: рекомендации заклинаний — если билд не указывает конкретные, предлагаются заклинания нужного уровня из списка класса (с фильтром по школе); 3 flavor-имени в билдах теперь резолвятся

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4b5b0634...f942dbe1) · 8 файлов, +163 −36

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`1cd3c2ff`](https://github.com/D1MANYCH/dnd-app/commit/1cd3c2ff) chore(docs): релиз-пост v3.24.31 (полировка UI: брейкпоинты/фокус/шевроны)
- [`f942dbe1`](https://github.com/D1MANYCH/dnd-app/commit/f942dbe1) v3.24.32: fix(ui): рекомендации заклинаний при ап-левеле — фолбэк по классу

**Файлы (8):**

- `app-hp.js` +94 −5
- `index.html` +26 −26
- `data.js` +10 −2
- `docs/marketing/posts/21-ui-polish-breakpoints.txt` +12 −0
- `style.css` +9 −0
- `CHANGELOG.md` +6 −1
- `app-core.js` +5 −1
- `sw.js` +1 −1

</details>

<a id="v3.24.31"></a>
## v3.24.31 — 8 июня 2026

🐛 UI5-6: консолидация мобильных брейкпоинтов (единый порог 640), единый :focus-visible для клавиатурной навигации, плавная анимация шевронов аккордеонов

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/54a22513...4b5b0634) · 7 файлов, +96 −43

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`b29b2564`](https://github.com/D1MANYCH/dnd-app/commit/b29b2564) chore(docs): релиз-пост v3.24.30 (мобильные правки)
- [`4b5b0634`](https://github.com/D1MANYCH/dnd-app/commit/4b5b0634) v3.24.31: fix(ui): UI5-6 — брейкпоинты, :focus-visible, шевроны аккордеонов

**Файлы (7):**

- `index.html` +26 −26
- `style.css` +36 −9
- `data.js` +11 −3
- `docs/marketing/posts/20-mobile-polish.txt` +14 −0
- `CHANGELOG.md` +6 −1
- `app-ui.js` +2 −3
- `sw.js` +1 −1

</details>

<a id="v3.24.30"></a>
## v3.24.30 — 7 июня 2026

🐛 Фон перестаёт трястись при перетаскивании слайдеров непрозрачности и размытия фона — на время перетаскивания отключаются CSS-переходы поверхностей и ставится на паузу анимированный фон (раньше частая смена значений ре-триггерила переходы и пересчёт размытия → дрожание интерфейса)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3ec4f046...54a22513) · 7 файлов, +92 −31

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`54a22513`](https://github.com/D1MANYCH/dnd-app/commit/54a22513) v3.24.30: fix(ui): фон не трясётся при перетаскивании слайдеров непрозрачности/размытия

**Файлы (7):**

- `index.html` +26 −26
- `app-ui.js` +25 −0
- `CHANGELOG.md` +13 −1
- `data.js` +10 −2
- `style.css` +11 −0
- `bg-orbits.js` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.24.29"></a>
## v3.24.29 — 7 июня 2026

✨ UI5-5: мобильная разгрузка — на телефоне (≤640px) дефолт компактной плотности при отсутствии явного выбора пользователя; тач-таргеты листа ≥44px (чекбоксы и броски навыков/спасбросков, ± характеристик, HP-пресеты, истощение, вложенные аккордеоны)

🐛 Окно броска кубиков на телефоне больше не обрезается снизу — все 6 кубиков, поле формулы и кнопка сброса помещаются без прокрутки (уменьшены арена и кнопки, max-height 92vh)

🐛 Заклинания на телефоне: название больше не сжимается до одной буквы — текст школы скрыт (остаётся цветная иконка), название получает место

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9743a27d...3ec4f046) · 34 файлов, +484 −77

<details><summary>Коммиты и файлы</summary>

**Коммиты (5):**

- [`86f1ec19`](https://github.com/D1MANYCH/dnd-app/commit/86f1ec19) chore(docs): CHANGELOG.md v3.24.23–v3.24.28 + релиз-пост 19
- [`5317c56d`](https://github.com/D1MANYCH/dnd-app/commit/5317c56d) chore(marketing): обновить ссылку на чат с invite на @DnDSocialru
- [`b906cff3`](https://github.com/D1MANYCH/dnd-app/commit/b906cff3) feat(tools): автогенерация CHANGELOG.md встроена в bump-version
- [`d4b3de86`](https://github.com/D1MANYCH/dnd-app/commit/d4b3de86) chore(marketing): план посева Этапа 1 (VK, TG-чаты, Discord, форумы)
- [`3ec4f046`](https://github.com/D1MANYCH/dnd-app/commit/3ec4f046) v3.24.29: feat(ui): UI5-5 мобильная разгрузка + фиксы дайс-модалки и имён заклинаний

**Файлы (34):**

- `docs/marketing/seeding-plan.md` +238 −0
- `style.css` +59 −2
- `index.html` +30 −27
- `app-ui.js` +32 −2
- `CHANGELOG.md` +31 −1
- `tools/bump-version.js` +15 −3
- `tools/gen-changelog.js` +14 −3
- `data.js` +13 −3
- `docs/marketing/posts/19-pc-two-column-sheet.txt` +15 −1
- `docs/marketing/first-week-posts.md` +6 −6
- `CLAUDE.md` +5 −4
- `docs/marketing/README.md` +4 −3
- `docs/marketing/posts/01-zachem-sdelal.txt` +1 −1
- `docs/marketing/posts/02-changelog.txt` +1 −1
- `docs/marketing/posts/03-features.txt` +1 −1
- `docs/marketing/posts/04-poll.txt` +1 −1
- `docs/marketing/posts/05-vs-dndbeyond.txt` +1 −1
- `docs/marketing/posts/06-stabilizaciya.txt` +1 −1
- `docs/marketing/posts/07-pdf-export.txt` +1 −1
- `docs/marketing/posts/08-srd-bestiary.txt` +1 −1
- `docs/marketing/posts/09-familiars.txt` +1 −1
- `docs/marketing/posts/10-offline-cleanup.txt` +1 −1
- `docs/marketing/posts/11-build-autoleveling.txt` +1 −1
- `docs/marketing/posts/12-spell-recommendations.txt` +1 −1
- `docs/marketing/posts/13-spell-audit-l2.txt` +1 −1
- `docs/marketing/posts/14-spell-audit-l3-l6.txt` +1 −1
- `docs/marketing/posts/15-spell-audit-l7-l9-final.txt` +1 −1
- `docs/marketing/posts/16-build-rec-choices.txt` +1 −1
- `docs/marketing/posts/17-build-asi-subclass-hints.txt` +1 −1
- `docs/marketing/posts/18-session-log.txt` +1 −1
- `docs/marketing/posts/archive/06-stabilizaciya-personal.txt` +1 −1
- `docs/marketing/posts/archive/07-pdf-export-personal.txt` +1 −1
- `docs/marketing/posts/archive/08-srd-bestiary-personal.txt` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.24.28"></a>
## v3.24.28 — 6 июня 2026

🐛 UI5-4: компактная карточка личности на ПК — поля класс/подкласс/раса/предыстория/мировоззрение в 2 колонки (шапка и блок расы во всю ширину), высота карточки ~на треть меньше

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6888d9d1...9743a27d) · 4 файла, +171 −70

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9743a27d`](https://github.com/D1MANYCH/dnd-app/commit/9743a27d) v3.24.28: feat(ui): UI5-3 отступы листа + UI5-4 ПК-многоколоночная раскладка

**Файлы (4):**

- `style.css` +83 −38
- `index.html` +45 −29
- `data.js` +42 −2
- `sw.js` +1 −1

</details>

<a id="v3.24.27"></a>
## v3.24.27 — 6 июня 2026

🐛 UI5-4: баланс ПК-колонок листа — классовые ресурсы/умения в левую колонку (выровнял высоты ~Δ250px), правая = владения/прихвостни/оружие; Урон/Лечение — адаптивная сетка (2-в-ряд где влезает, иначе в столбик, не обрезаются)

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.24.26"></a>
## v3.24.26 — 6 июня 2026

🐛 UI5-4 фикс по ревью: широкие карточки листа (характеристики/спасброски/навыки) во всю ширину над колонками; спасброски/урон-лечение перестроены на адаптивные сетки — больше не обрезаются в узкой колонке; навыки плотнее (3 колонки)

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.24.25"></a>
## v3.24.25 — 6 июня 2026

✨ UI5-4 — ПК-многоколоночная раскладка листа персонажа: карточки в 2 колонки на широких экранах (стабильные flex-колонки, мобайл без изменений), полноширинные кнопки больше не растягиваются на весь экран

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.24.24"></a>
## v3.24.24 — 6 июня 2026

✨ UI5-3 — отступы и ритм листа персонажа на токены --sp-*/--r-* (плотность-aware): .card/.field-блоки, сетки навыков/спасбросков/состояний/характеристик, AC-секция, фильтр-бар, заголовки секций

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.24.23"></a>
## v3.24.23 — 6 июня 2026

✨ UI5-2: поля ввода листа на дизайн-систему .field (единая высота --control-h, плотность-aware) — 14 инпутов/селектов; радиус HP-полей → токен --r-sm; кнопка 🎲 имени и поле одной высоты

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/45f6b536...6888d9d1) · 6 файлов, +104 −52

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`97894c9b`](https://github.com/D1MANYCH/dnd-app/commit/97894c9b) chore(docs): CHANGELOG.md v3.24.16–v3.24.22 + релиз-пост 18 (журнал сессии)
- [`6888d9d1`](https://github.com/D1MANYCH/dnd-app/commit/6888d9d1) v3.24.23: feat(ui): UI5-2 — поля ввода листа на дизайн-систему .field

**Файлы (6):**

- `index.html` +40 −40
- `CHANGELOG.md` +27 −1
- `style.css` +11 −7
- `data.js` +11 −3
- `docs/marketing/posts/18-session-log.txt` +14 −0
- `sw.js` +1 −1

</details>

<a id="v3.24.22"></a>
## v3.24.22 — 5 июня 2026

✨ система логирования сессии — журнал «действие → что после» с авто-перехватом (клики/console/ошибки) + явные логи с корреляц. ID (кубики/навигация/персонаж); панель просмотра (Ctrl+Shift+L или дровер «Логи сессии») с фильтром по категории/уровню, «Скопировать всё»/«Скачать», persist последней сессии в localStorage (переживает перезагрузку)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/bf7e7ccf...45f6b536) · 7 файлов, +516 −28

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`45f6b536`](https://github.com/D1MANYCH/dnd-app/commit/45f6b536) v3.24.22: feat(log): система логирования сессии — авто-перехват + явные логи + панель просмотра

**Файлы (7):**

- `app-log.js` +375 −0
- `index.html` +51 −25
- `style.css` +73 −0
- `data.js` +10 −2
- `app-ui.js` +3 −0
- `sw.js` +2 −1
- `app-core.js` +2 −0

</details>

<a id="v3.24.21"></a>
## v3.24.21 — 5 июня 2026

🐛 3D-кубики снова работают на сервере/проде — физика dice-box переведена в основной поток (offscreen:false). Дефолтный OffscreenCanvas-воркер не рапортовал оседание костей → onRollComplete не вызывался → таймаут 10с на каждый бросок; добавлена страховка от нулевого (0×0) буфера canvas

✨ подсказка в окне кубиков при запуске по file:// — 3D-движок (ES-модуль) блокируется CORS на файловом протоколе, доступны только плоские; для 3D запускать через сервер (localhost) или на сайте

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/72fff6c2...bf7e7ccf) · 14 файлов, +628 −100

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`1b111d2c`](https://github.com/D1MANYCH/dnd-app/commit/1b111d2c) chore(docs): CHANGELOG.md v3.24.12–v3.24.13 + релиз-посты 16–17
- [`faac4180`](https://github.com/D1MANYCH/dnd-app/commit/faac4180) test(builds): автолевелинг — регресс-тесты (BLOCK 8) + dev-verify симуляция 1→20 (BUILD-LVL-7)
- [`bf7e7ccf`](https://github.com/D1MANYCH/dnd-app/commit/bf7e7ccf) v3.24.21: fix(dice) 3D-кубики onscreen + UI5 фиксы листа персонажа

**Файлы (14):**

- `tests/headless.js` +193 −1
- `style.css` +121 −51
- `dev-verify-builds.js` +112 −1
- `index.html` +38 −37
- `data.js` +36 −3
- `app-ui.js` +37 −0
- `app-combat.js` +30 −3
- `docs/marketing/posts/16-build-rec-choices.txt` +14 −0
- `app-core.js` +11 −1
- `CHANGELOG.md` +11 −1
- `docs/marketing/posts/17-build-asi-subclass-hints.txt` +12 −0
- `tests/headless-node.js` +8 −0
- `tests/runner.html` +4 −1
- `sw.js` +1 −1

</details>

<a id="v3.24.16"></a>
## v3.24.16 — 5 июня 2026

🐛 UI5-FB добор: бросок навыка — «+N» стала попадаемым чипом (48×36 ПК / 52×40 моб; регресс от FB-5 width:auto, была 30px → «нельзя кинуть»); секция «Владения» — кнопки «Добавить»/«×» по контенту на ПК (не во всю ширину), на телефоне «Добавить» широкие

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.24.15"></a>
## v3.24.15 — 5 июня 2026

🐛 UI5-FB: фиксы листа по ревью — модалка разблокировки основы (кнопка «Разблокировать», не-деструктивный стиль); карточки состояний (иконка крупно по центру сверху, равная высота, сворачивание длинных описаний line-clamp + «Подробнее»); смягчены цвета активных категорий состояний; выровнены кнопки ±истощения; раскладка навыков (адаптивные колонки, порядок, выравнивание); инлайн-пилюли ряда бейджа билда + комфортная кнопка «План»

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.24.14"></a>
## v3.24.14 — 4 июня 2026

✨ единый стиль кнопок на листе персонажа: акционные кнопки переведены на систему .btn (повышение/откат уровня, отдых, урон/лечение, бросок кости хитов, спасброски смерти, история ХП, добавить оружие/прихвостня) — единые высота/радиус/отступы; добавлен токен --control-h

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.24.13"></a>
## v3.24.13 — 4 июня 2026

✨ подсветка рекомендованных билдом характеристик в ASI-модалке + хинт рекомендованного подкласса у селектора (BUILD-LVL-6)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c2081274...72fff6c2) · 7 файлов, +93 −30

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`72fff6c2`](https://github.com/D1MANYCH/dnd-app/commit/72fff6c2) v3.24.13: feat(builds): подсветка рекомендованных характеристик в ASI-модалке + хинт подкласса автобилда (BUILD-LVL-6)

**Файлы (7):**

- `index.html` +27 −26
- `app-combat.js` +21 −0
- `app-core.js` +15 −0
- `style.css` +14 −0
- `data.js` +10 −2
- `app-ui.js` +5 −1
- `sw.js` +1 −1

</details>

<a id="v3.24.12"></a>
## v3.24.12 — 4 июня 2026

✨ Автобилды: рекомендованные классовые выборы для 18 билдов (стиль боя, метамагия, пактный дар+воззвания, экспертиза) — подсветка совета в guided level-up, модалке выбора и карточках; «применить рекомендации разом» поддерживает multi-выборы с учётом лимита и доступности.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4ca806da...c2081274) · 9 файлов, +159 −57

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`876fb0a5`](https://github.com/D1MANYCH/dnd-app/commit/876fb0a5) chore(docs): CHANGELOG.md v3.24.10–v3.24.11 + релиз-пост 15
- [`c2081274`](https://github.com/D1MANYCH/dnd-app/commit/c2081274) v3.24.12: feat(builds): рекомендованные классовые выборы автобилдов (BUILD-LVL-5)

**Файлы (9):**

- `app-hp.js` +43 −14
- `index.html` +25 −25
- `class-choices.js` +16 −10
- `app-core.js` +19 −3
- `character-builds.js` +18 −0
- `docs/marketing/posts/15-spell-audit-l7-l9-final.txt` +15 −0
- `data.js` +11 −3
- `CHANGELOG.md` +11 −1
- `sw.js` +1 −1

</details>

<a id="v3.24.11"></a>
## v3.24.11 — 3 июня 2026

🐛 кросс-редакционная сверка PH14↔PH24 (SPELL-AUDIT-6): коллизия имён «Порча» (Bane) / «Сглаз» (Hex) разрешена; классы 2024 для Предзнаменования, Прорицания, Усиления способности

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d6b98263...4ca806da) · 9 файлов, +408 −37

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`4ca806da`](https://github.com/D1MANYCH/dnd-app/commit/4ca806da) v3.24.11: fix(spells) кросс-редакционная сверка PH14↔PH24 (SPELL-AUDIT-6)

**Файлы (9):**

- `docs/spell-audit/L_XEDITION.md` +153 −0
- `tools/spell-xedition.js` +138 −0
- `docs/spell-audit/_L6_progress.md` +66 −0
- `index.html` +25 −25
- `spells.js` +9 −6
- `data.js` +10 −2
- `app-core.js` +4 −1
- `character-builds.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.24.10"></a>
## v3.24.10 — 3 июня 2026

🐛 Сверка заклинаний ур.7–9 (PH14+PH24) с dnd.su: 31 правка + удалён дубль Prismatic Spray (#611). Школы: Forcecage→воплощение, Power Word Kill→очарование. Опознан Shapechange (#691/#707). Реворки 2024: Conjure Celestial, Power Word Heal/Stun, Befuddlement, Дуговой клинок 4к12. Power Word Fortify 120 врем.хитов.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/81ab6c9a...d6b98263) · 14 файлов, +349 −97

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`728b5aa5`](https://github.com/D1MANYCH/dnd-app/commit/728b5aa5) chore(docs): CHANGELOG.md v3.24.8–v3.24.9 + релиз-пост 14
- [`d6b98263`](https://github.com/D1MANYCH/dnd-app/commit/d6b98263) v3.24.10: fix(spells) сверка заклинаний ур.7–9 с dnd.su (SPELL-AUDIT-5)

**Файлы (14):**

- `spells.js` +45 −66
- `docs/spell-audit/_L7_progress.md` +108 −0
- `index.html` +25 −25
- `docs/spell-audit/L7_PH24.md` +23 −0
- `docs/spell-audit/L9_PH14.md` +23 −0
- `docs/spell-audit/L7_PH14.md` +22 −0
- `docs/spell-audit/L9_PH24.md` +20 −0
- `docs/spell-audit/L8_PH24.md` +17 −0
- `docs/spell-audit/L8_PH14.md` +16 −0
- `app-core.js` +13 −2
- `docs/marketing/posts/14-spell-audit-l3-l6.txt` +15 −0
- `CHANGELOG.md` +11 −1
- `data.js` +10 −2
- `sw.js` +1 −1

</details>

<a id="v3.24.9"></a>
## v3.24.9 — 3 июня 2026

🐛 Сверка заклинаний 5–6 уровней с dnd.su (PHB 2014/2024): 55 правок данных. Школы Высшего восстановления, Изгоняющего удара, Массового лечения ран, Исцеления → ограждение. Реворки 2024: Болезнь (11к8 + отравление), Призыв элементаля, Оживление предметов, Призыв феи. Дезинтеграция — испытание Ловкости вместо атаки; Цепная молния 10к8; Вред 14к6. Удалены 2 дубля «Истинного видения» (= True Seeing 6 ур.). База: 709→707 заклинаний.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4eb48888...81ab6c9a) · 17 файлов, +1164 −287

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`660fe8f3`](https://github.com/D1MANYCH/dnd-app/commit/660fe8f3) chore(docs): CHANGELOG.md v3.24.5–v3.24.7 + релиз-пост 13
- [`81ab6c9a`](https://github.com/D1MANYCH/dnd-app/commit/81ab6c9a) v3.24.9: fix(spells) сверка заклинаний ур.3–6 с dnd.su (SPELL-AUDIT-3..4)

**Файлы (17):**

- `spells.js` +188 −255
- `docs/spell-audit/_L3_progress.md` +390 −0
- `docs/spell-audit/_L5_progress.md` +218 −0
- `index.html` +25 −25
- `docs/spell-audit/L4_PH24.md` +43 −0
- `docs/spell-audit/L3_PH24.md` +38 −0
- `docs/spell-audit/L4_PH14.md` +37 −0
- `docs/spell-audit/L5_PH24.md` +36 −0
- `docs/spell-audit/L3_PH14.md` +34 −0
- `docs/spell-audit/L5_PH14.md` +33 −0
- `docs/spell-audit/L6_PH24.md` +30 −0
- `docs/spell-audit/L6_PH14.md` +29 −0
- `data.js` +19 −3
- `CHANGELOG.md` +16 −1
- `docs/marketing/posts/13-spell-audit-l2.txt` +16 −0
- `app-core.js` +11 −2
- `sw.js` +1 −1

</details>

<a id="v3.24.8"></a>
## v3.24.8 — 3 июня 2026

🐛 сверка заклинаний ур.3–4 с dnd.su (SPELL-AUDIT-3): 81 правка (PH14 39, PH24 42); удалён дубль «Знамя крестоносца», «Ледяная буря»→«Метель» (Sleet Storm); школа «Оживления» → некромантия

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.24.7"></a>
## v3.24.7 — 2 июня 2026

🐛 Сверка заклинаний 2 уровня с dnd.su (обе редакции): исправлены школы, механика описаний, компоненты и единицы измерения у 58 заклинаний

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/721e18a1...4eb48888) · 12 файлов, +747 −174

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`be73f475`](https://github.com/D1MANYCH/dnd-app/commit/be73f475) chore(tools): bump-version.js — semver-сравнение в checkRemote
- [`4eb48888`](https://github.com/D1MANYCH/dnd-app/commit/4eb48888) v3.24.7: fix(spells) сверка заклинаний ур.1–2 с dnd.su (SPELL-AUDIT-2)

**Файлы (12):**

- `spells.js` +126 −143
- `docs/spell-audit/_L2_progress.md` +202 −0
- `docs/spell-audit/_L1_progress.md` +125 −0
- `docs/spell-audit/L2_PH24.md` +69 −0
- `index.html` +25 −25
- `docs/spell-audit/L1_PH24.md` +49 −0
- `docs/spell-audit/L2_PH14.md` +49 −0
- `docs/spell-audit/L1_PH14.md` +41 −0
- `app-core.js` +32 −1
- `data.js` +19 −3
- `tools/bump-version.js` +9 −1
- `sw.js` +1 −1

</details>

<a id="v3.24.6"></a>
## v3.24.6 — 1 июня 2026

🐛 Сверка заклинаний 1 уровня с dnd.su (обе редакции): исправлены школы, длительности, компоненты и механика (Лечение ран, Цветная россыпь, Ведьмин болт, Порча, Сон, Громовая кара и др.); удалён дубль Color Spray; добавлены алиасы имён

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.24.5"></a>
## v3.24.5 — 1 июня 2026

🐛 Сверка заговоров (уровень 0, 57 шт.) с dnd.su по обеим редакциям: исправлены школы, длительности, компоненты, классы и механика описаний у 31 заговора PH14/PH24; добавлены алиасы имён dnd.su

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/dc81e73e...721e18a1) · 13 файлов, +1192 −506

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`0b69e001`](https://github.com/D1MANYCH/dnd-app/commit/0b69e001) chore(docs): CHANGELOG.md v3.24.4 + релиз-пост 12 (рекомендации заклинаний)
- [`c1878264`](https://github.com/D1MANYCH/dnd-app/commit/c1878264) chore(spell-audit): SPELL-AUDIT-0 — харнесс аудита заклинаний + пилот
- [`721e18a1`](https://github.com/D1MANYCH/dnd-app/commit/721e18a1) v3.24.5: fix(spells) сверка заговоров ур.0 с dnd.su — 31 правка + 17 алиасов

**Файлы (13):**

- `docs/spell-audit/L0_PH14.md` +512 −412
- `tools/spell-audit.js` +198 −0
- `spells.js` +59 −59
- `docs/spell-audit/L0_PH24.md` +116 −0
- `docs/spell-audit/L0_PILOT.md` +103 −0
- `docs/spell-audit/README.md` +98 −0
- `index.html` +25 −25
- `tests/_spell-url-map.json` +41 −5
- `docs/marketing/posts/12-spell-recommendations.txt` +13 −0
- `data.js` +10 −2
- `app-core.js` +10 −1
- `CHANGELOG.md` +6 −1
- `sw.js` +1 −1

</details>

<a id="v3.24.4"></a>
## v3.24.4 — 1 июня 2026

✨ Рекомендации заклинаний по уровням: в пошаговом повышении и в кнопке «применить рекомендации разом» готовые билды теперь подсказывают и добавляют конкретные заклинания нового уровня — распознаются прямо из плана развития.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8e209097...dc81e73e) · 7 файлов, +141 −52

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`3261898e`](https://github.com/D1MANYCH/dnd-app/commit/3261898e) chore(docs): CHANGELOG.md v3.24.2–3 + релиз-пост 11 (автолевелинг билдов)
- [`dc81e73e`](https://github.com/D1MANYCH/dnd-app/commit/dc81e73e) v3.24.4: feat(builds) рекомендации заклинаний по уровням из плана развития

**Файлы (7):**

- `app-core.js` +56 −1
- `index.html` +25 −25
- `app-hp.js` +20 −21
- `CHANGELOG.md` +14 −1
- `data.js` +11 −3
- `docs/marketing/posts/11-build-autoleveling.txt` +14 −0
- `sw.js` +1 −1

</details>

<a id="v3.24.3"></a>
## v3.24.3 — 31 мая 2026

✨ Кнопка «Применить рекомендации билда разом» теперь работает для всех билдов: характеристики и черты распознаются прямо из плана развития (без ручной разметки данных).

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/088d0076...8e209097) · 6 файлов, +110 −36

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`8e209097`](https://github.com/D1MANYCH/dnd-app/commit/8e209097) v3.24.3: feat(builds) кнопка «применить рекомендации разом» для всех билдов

**Файлы (6):**

- `app-core.js` +62 −1
- `index.html` +25 −25
- `data.js` +11 −3
- `app-hp.js` +9 −4
- `character-builds.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.24.2"></a>
## v3.24.2 — 30 мая 2026

✨ Готовые билды: интерактивный план развития 1–20 с подсветкой текущего уровня и подсказкой следующего шага при повышении; исправлены подклассы 5 билдов (показ фич подкласса) и ASI монаха на 10 ур.

✨ Рекомендации билда в точках выбора: фиолетовая подсветка советуемого варианта + баннер-подсказка в модалках выбора класса (стиль боя) и повышения характеристик/черт; воин авто-получает рекомендованный стиль боя на 1 уровне.

✨ Пошаговое повышение уровня (как в Baldur's Gate): после повышения сразу показывается экран всех выборов нового уровня — подкласс, характеристики/черта, классовые опции и заклинания — с подсветкой рекомендаций билда, и только потом итог.

✨ Кнопка «Применить рекомендации билда разом» на экране выбора уровня — автоматически проставляет подкласс, характеристики/черту, классовые опции и заклинания по плану билда одним нажатием.

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/4febde9e...088d0076) · 11 файлов, +761 −51

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`088d0076`](https://github.com/D1MANYCH/dnd-app/commit/088d0076) v3.24.2: feat(builds) автолевелинг — план 1–20, рекомендации, guided level-up

**Файлы (11):**

- `app-hp.js` +336 −10
- `dev-verify-builds.js` +143 −1
- `app-core.js` +106 −0
- `index.html` +51 −25
- `style.css` +55 −0
- `class-choices.js` +22 −3
- `app-ui.js` +21 −1
- `data.js` +15 −4
- `character-builds.js` +9 −6
- `app-spells.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.24.1"></a>
## v3.24.1 — 29 мая 2026

🐛 офлайн-кеш — добавлены 6 пропущенных JS в прекеш (dice-arena-bg, build-notes-data, character-builds, class-choices, subclass-choices-data, app-notes) + ignoreSearch в fetch-обработчике, чтобы версионные ?v= запросы попадали в прекеш (исправлен офлайн-cold-start)

🔧 Чистка: удалены 12 неиспользуемых ассетов (~600 КБ — svg-дубли, легаси tab-картинки, неиспользуемая текстура) и 2 мёртвых CSS-правила

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/402f3393...4febde9e) · 42 файлов, +163 −122

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`82aa9c86`](https://github.com/D1MANYCH/dnd-app/commit/82aa9c86) chore(docs): CHANGELOG.md v3.24.0 + релиз-пост 09 (фамильяры)
- [`4febde9e`](https://github.com/D1MANYCH/dnd-app/commit/4febde9e) v3.24.1: fix(sw) офлайн-кеш + чистка проекта

**Файлы (42):**

- `docs/ARCHITECTURE.md` +37 −16
- `index.html` +25 −25
- `tools/screenshots-to-webp.py` +27 −0
- `CHANGELOG.md` +13 −2
- `docs/screenshots/README.md` +7 −7
- `sw.js` +12 −2
- `data.js` +11 −2
- `docs/marketing/posts/09-familiars.txt` +13 −0
- `docs/marketing/posts/10-offline-cleanup.txt` +13 −0
- `assets/avatar-fallback.svg` +0 −11
- `assets/empty-state.svg` +0 −10
- `assets/bg-body.svg` +0 −9
- `assets/tab-spells.svg` +0 −9
- `README.md` +4 −4
- `assets/tab-sheet.svg` +0 −7
- `assets/tab-battle.svg` +0 −6
- `assets/tab-inventory.svg` +0 −6
- `style.css` +0 −5
- `app-core.js` +1 −1
- `assets/tab-battle.webp` +0 −0
- `assets/tab-inventory.webp` +0 −0
- `assets/tab-sheet.webp` +0 −0
- `assets/tab-spells.webp` +0 −0
- `assets/textures/wood-table.jpg` +0 −0
- `docs/screenshots/01-character-sheet.png` +0 −0
- `docs/screenshots/01-character-sheet.webp` +0 −0
- `docs/screenshots/02-builds-picker.png` +0 −0
- `docs/screenshots/02-builds-picker.webp` +0 −0
- `docs/screenshots/03-build-guide.png` +0 −0
- `docs/screenshots/03-build-guide.webp` +0 −0
- `docs/screenshots/04-spells.png` +0 −0
- `docs/screenshots/04-spells.webp` +0 −0
- `docs/screenshots/05-dice.png` +0 −0
- `docs/screenshots/05-dice.webp` +0 −0
- `docs/screenshots/06-combat.png` +0 −0
- `docs/screenshots/06-combat.webp` +0 −0
- `docs/screenshots/bonus/characters-list.png` +0 −0
- `docs/screenshots/bonus/characters-list.webp` +0 −0
- `docs/screenshots/bonus/combat-setup-simple.png` +0 −0
- `docs/screenshots/bonus/combat-setup-simple.webp` +0 −0
- …и ещё 2 файлов — см. полный патч

</details>

<a id="v3.24.0"></a>
## v3.24.0 — 29 мая 2026

✨ FEAT-6 фамильяры — слот companions в DEFAULT_CHARACTER, 15 SRD-форм фамильяра с автозаполнением статов, кнопка «Призвать фамильяра» на заклинании «Поиск фамильяра»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/447c8e4d...402f3393) · 15 файлов, +1034 −103

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`f88fe715`](https://github.com/D1MANYCH/dnd-app/commit/f88fe715) chore(marketing): пост 08 — SRD-бестиарий и архетипы NPC v3.23.0
- [`cc02ade7`](https://github.com/D1MANYCH/dnd-app/commit/cc02ade7) chore(marketing): нейтральные релиз-посты + автогенерируемый CHANGELOG.md
- [`402f3393`](https://github.com/D1MANYCH/dnd-app/commit/402f3393) v3.24.0: feat(companions): FEAT-6 фамильяры — пресеты форм + призыв из заклинания

**Файлы (15):**

- `CHANGELOG.md` +654 −0
- `tools/gen-changelog.js` +73 −0
- `docs/marketing/posts/08-srd-bestiary.txt` +42 −29
- `index.html` +30 −26
- `app-ui.js` +48 −2
- `data.js` +37 −3
- `docs/marketing/README.md` +35 −2
- `docs/marketing/posts/07-pdf-export.txt` +8 −25
- `docs/marketing/posts/archive/08-srd-bestiary-personal.txt` +33 −0
- `docs/marketing/posts/archive/07-pdf-export-personal.txt` +29 −0
- `docs/marketing/posts/06-stabilizaciya.txt` +9 −15
- `docs/marketing/posts/archive/06-stabilizaciya-personal.txt` +19 −0
- `style.css` +14 −0
- `app-spells.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.23.0"></a>
## v3.23.0 — 28 мая 2026

✨ FEAT-4 SRD-бестиарий — 43 монстра SRD 5e (CR 0..10) и 25 NPC-архетипов в новых пикерах «📚 Из SRD» / «📚 Архетипы»

✨ фильтры пикера монстров по CR и редакции (PHB'14 / PHB'24)

✨ расширены формы — у монстра поля CR/КД/ХП/тактика/редакция, у NPC локация и отношение; на карточках появились бэйджи и блок «Тактика»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/7a46eb2d...447c8e4d) · 8 файлов, +1580 −35

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`5bb439f9`](https://github.com/D1MANYCH/dnd-app/commit/5bb439f9) chore(marketing): пост 07 — PDF-экспорт v3.21.0
- [`447c8e4d`](https://github.com/D1MANYCH/dnd-app/commit/447c8e4d) v3.23.0: feat(party): FEAT-4 SRD-бестиарий и архетипы NPC

**Файлы (8):**

- `monsters-srd.js` +744 −0
- `app-party.js` +262 −5
- `style.css` +216 −0
- `npc-srd.js` +211 −0
- `index.html` +103 −27
- `docs/marketing/posts/07-pdf-export.txt` +29 −0
- `data.js` +12 −2
- `sw.js` +3 −1

</details>

<a id="v3.21.0"></a>
## v3.21.0 — 28 мая 2026

✨ FEAT-3 экспорт листа персонажа в PDF (jsPDF + Roboto)

✨ декор листа — классовая цветовая полоса с аватаром, иконки школ магии, двойная рамка и уголки на каждой странице

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0ad820bf...7a46eb2d) · 9 файлов, +1178 −25

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`3dde110a`](https://github.com/D1MANYCH/dnd-app/commit/3dde110a) chore(docs): добавить текстовый черновик в копилку
- [`7a46eb2d`](https://github.com/D1MANYCH/dnd-app/commit/7a46eb2d) v3.21.0: feat(pdf): FEAT-3 экспорт листа персонажа в PDF + декор

**Файлы (9):**

- `app-pdf.js` +715 −0
- `vendor/jspdf/jspdf.umd.min.js` +398 −0
- `index.html` +24 −20
- `docs/marketing/posts/06-stabilizaciya.txt` +19 −0
- `data.js` +12 −3
- `sw.js` +4 −1
- `app-core.js` +2 −1
- `vendor/jspdf/roboto-base64.js` +3 −0
- `docs/marketing/first-week-posts.md` +1 −0

</details>

<a id="v3.20.0"></a>
## v3.20.0 — 26 мая 2026

🔧 BUGFIX-10: финализация цикла стабилизации — инвариант APP_VERSION↔CACHE_NAME↔?v=vN зафиксирован в CLAUDE.md, remote-conflict guard в bump-version.js

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b3338dd7...0ad820bf) · 5 файлов, +82 −28

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`f3d2cfd8`](https://github.com/D1MANYCH/dnd-app/commit/f3d2cfd8) chore(tools): remote-conflict guard в bump-version.js (BUGFIX-9 follow-up)
- [`0ad820bf`](https://github.com/D1MANYCH/dnd-app/commit/0ad820bf) v3.20.0: chore(stabilization): BUGFIX-10 финализация — инвариант версионирования в CLAUDE.md

**Файлы (5):**

- `index.html` +20 −20
- `tools/bump-version.js` +34 −0
- `CLAUDE.md` +17 −5
- `data.js` +10 −2
- `sw.js` +1 −1

</details>

<a id="v3.19.5"></a>
## v3.19.5 — 26 мая 2026

🐛 BUGFIX-9: тегированные catch через window.__catchLog (тихо в проде, видно при window.__DEBUG=true)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/73e1a96e...b3338dd7) · 18 файлов, +627 −157

<details><summary>Коммиты и файлы</summary>

**Коммиты (7):**

- [`c0ad3d5f`](https://github.com/D1MANYCH/dnd-app/commit/c0ad3d5f) chore(marketing): редакционный план + 5 готовых постов первой недели
- [`6d6a4941`](https://github.com/D1MANYCH/dnd-app/commit/6d6a4941) chore(marketing): сменить позиционирование на «разраб-практик»
- [`0f1c1486`](https://github.com/D1MANYCH/dnd-app/commit/0f1c1486) chore(marketing): убрать множественное число (один автор-игрок)
- [`e14fe586`](https://github.com/D1MANYCH/dnd-app/commit/e14fe586) chore(marketing): «у нас» → «у меня» в Посте 1 (единый личный голос)
- [`97ca506a`](https://github.com/D1MANYCH/dnd-app/commit/97ca506a) chore(marketing): добавить чистые .txt версии 5 постов для копипасты в TG
- [`4c5fa695`](https://github.com/D1MANYCH/dnd-app/commit/4c5fa695) chore(marketing): добавить роль чата-обсуждения (неформальная кухня)
- [`b3338dd7`](https://github.com/D1MANYCH/dnd-app/commit/b3338dd7) v3.19.5: fix(diag): BUGFIX-9 тегированные catch через window.__catchLog

**Файлы (18):**

- `docs/marketing/first-week-posts.md` +310 −102
- `docs/marketing/README.md` +75 −16
- `docs/marketing/group-content.md` +71 −0
- `index.html` +20 −20
- `docs/marketing/posts/02-changelog.txt` +23 −0
- `docs/marketing/posts/03-features.txt` +23 −0
- `docs/marketing/group-pinned.txt` +22 −0
- `docs/marketing/posts/05-vs-dndbeyond.txt` +20 −0
- `docs/marketing/posts/01-zachem-sdelal.txt` +18 −0
- `docs/marketing/posts/04-poll.txt` +16 −0
- `data.js` +11 −3
- `app-core.js` +7 −5
- `app-party.js` +4 −4
- `app-notes.js` +2 −2
- `README.md` +2 −2
- `app-desktop.js` +1 −1
- `app-inventory.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.19.4"></a>
## v3.19.4 — 25 мая 2026

✨ ссылка на TG-канал в разделе «О приложении» (инфраструктура под донат/Boosty готова)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d3d85fb2...73e1a96e) · 26 файлов, +373 −237

<details><summary>Коммиты и файлы</summary>

**Коммиты (6):**

- [`409f5315`](https://github.com/D1MANYCH/dnd-app/commit/409f5315) chore(marketing): README как лендинг, ARCHITECTURE.md, URL-константы
- [`9d714d1a`](https://github.com/D1MANYCH/dnd-app/commit/9d714d1a) chore(marketing): подключить TG-канал @dndlistru
- [`d74bad42`](https://github.com/D1MANYCH/dnd-app/commit/d74bad42) chore(marketing): подготовить структуру docs/screenshots/
- [`94e4e0c5`](https://github.com/D1MANYCH/dnd-app/commit/94e4e0c5) chore(marketing): добавить 6 скриншотов приложения
- [`30ca5348`](https://github.com/D1MANYCH/dnd-app/commit/30ca5348) feat(marketing): добавить 6 скриншотов приложения + активировать таблицу в README
- [`73e1a96e`](https://github.com/D1MANYCH/dnd-app/commit/73e1a96e) v3.19.4: feat(ui): ссылка на TG-канал в разделе «О приложении»

**Файлы (26):**

- `README.md` +52 −212
- `docs/ARCHITECTURE.md` +152 −0
- `docs/screenshots/README.md` +50 −0
- `style.css` +48 −0
- `index.html` +25 −20
- `app-ui.js` +25 −0
- `data.js` +20 −4
- `sw.js` +1 −1
- `"docs/screenshots/\320\241\320\275\320\270\320\274\320\276\320\272 \321\215\320\272\321\200\320\260\320\275\320\260 2026-05-25 215136.png"` +0 −0
- `"docs/screenshots/\320\241\320\275\320\270\320\274\320\276\320\272 \321\215\320\272\321\200\320\260\320\275\320\260 2026-05-25 215207.png"` +0 −0
- `"docs/screenshots/\320\241\320\275\320\270\320\274\320\276\320\272 \321\215\320\272\321\200\320\260\320\275\320\260 2026-05-25 215220.png"` +0 −0
- `"docs/screenshots/\320\241\320\275\320\270\320\274\320\276\320\272 \321\215\320\272\321\200\320\260\320\275\320\260 2026-05-25 215234.png"` +0 −0
- `"docs/screenshots/\320\241\320\275\320\270\320\274\320\276\320\272 \321\215\320\272\321\200\320\260\320\275\320\260 2026-05-25 215256.png"` +0 −0
- `"docs/screenshots/\320\241\320\275\320\270\320\274\320\276\320\272 \321\215\320\272\321\200\320\260\320\275\320\260 2026-05-25 215400.png"` +0 −0
- `"docs/screenshots/\320\241\320\275\320\270\320\274\320\276\320\272 \321\215\320\272\321\200\320\260\320\275\320\260 2026-05-25 215442.png"` +0 −0
- `"docs/screenshots/\320\241\320\275\320\270\320\274\320\276\320\272 \321\215\320\272\321\200\320\260\320\275\320\260 2026-05-25 215553.png"` +0 −0
- `"docs/screenshots/\320\241\320\275\320\270\320\274\320\276\320\272 \321\215\320\272\321\200\320\260\320\275\320\260 2026-05-25 215602.png"` +0 −0
- `docs/screenshots/01-character-sheet.png` +0 −0
- `docs/screenshots/02-builds-picker.png` +0 −0
- `docs/screenshots/03-build-guide.png` +0 −0
- `docs/screenshots/04-spells.png` +0 −0
- `docs/screenshots/05-dice.png` +0 −0
- `docs/screenshots/06-combat.png` +0 −0
- `docs/screenshots/bonus/characters-list.png` +0 −0
- `docs/screenshots/bonus/combat-setup-simple.png` +0 −0
- `docs/screenshots/bonus/combat-setup-with-ally.png` +0 −0

</details>

<a id="v3.19.3"></a>
## v3.19.3 — 24 мая 2026

🐛 BUGFIX-8: clear notesSearch/notesSave/ritual таймеров при loadCharacter — pending-таймеры из других модулей больше не «дострелят» в контексте нового персонажа

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/06aa4ac3...d3d85fb2) · 9 файлов, +285 −37

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`d3a38123`](https://github.com/D1MANYCH/dnd-app/commit/d3a38123) test: TEST-1 расширение headless-shim — DOM-stub, app-core/combat/hp, +2 кейса
- [`d3d85fb2`](https://github.com/D1MANYCH/dnd-app/commit/d3d85fb2) v3.19.3: fix(loadCharacter): BUGFIX-8 clear-all pending-таймеров при смене персонажа

**Файлы (9):**

- `tests/headless-node.js` +128 −11
- `tests/headless.js` +94 −0
- `index.html` +20 −20
- `app-core.js` +14 −0
- `data.js` +11 −3
- `tests/runner.html` +6 −2
- `app-notes.js` +6 −0
- `app-spells.js` +5 −0
- `sw.js` +1 −1

</details>

<a id="v3.19.2"></a>
## v3.19.2 — 23 мая 2026

🐛 parseInt radix 10 во всех app-*.js (BUGFIX-7)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/191391b6...06aa4ac3) · 10 файлов, +122 −92

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`be3d5438`](https://github.com/D1MANYCH/dnd-app/commit/be3d5438) chore(tools): автобамп ?v= токенов js/css в index.html (TOOL-2 пилот)
- [`06aa4ac3`](https://github.com/D1MANYCH/dnd-app/commit/06aa4ac3) v3.19.2: fix(safety): parseInt radix 10 во всех app-*.js (BUGFIX-7)

**Файлы (10):**

- `app-combat.js` +37 −37
- `index.html` +20 −20
- `tools/bump-version.js` +28 −6
- `app-hp.js` +12 −12
- `app-ui.js` +7 −7
- `data.js` +11 −3
- `app-spells.js` +3 −3
- `app-core.js` +2 −2
- `app-party.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.19.1"></a>
## v3.19.1 — 21 мая 2026

🐛 видимая × в шапке + Сброс перенесён в подвал модалки

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/decc4cbf...191391b6) · 6 файлов, +1161 −73

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`191391b6`](https://github.com/D1MANYCH/dnd-app/commit/191391b6) v3.19.1: feat(dice): редизайн модалки броска кубиков — космо-арена + новый UX

**Файлы (6):**

- `style.css` +486 −8
- `dice-arena-bg.js` +360 −0
- `index.html` +151 −60
- `app-ui.js` +120 −1
- `data.js` +43 −3
- `sw.js` +1 −1

</details>

<a id="v3.19.0"></a>
## v3.19.0 — 21 мая 2026

✨ новый визуал — SVG-плитки кубиков, БЫСТРЫЙ БРОСОК d20, бейдж истории, Сброс, кнопка Готово вместо ×

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.18.1"></a>
## v3.18.1 — 20 мая 2026

🐛 компактные dropdown-поповеры (grid 2×2 для стилей) + меньше кнопки d4-d100 на десктопе

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.18.0"></a>
## v3.18.0 — 20 мая 2026

✨ редизайн модалки — двухколоночный layout, gear/history popovers, удалён дубль закрытия

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.17.0"></a>
## v3.17.0 — 20 мая 2026

✨ космическая арена броска — анимированный фон + shockwave

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.16.3"></a>
## v3.16.3 — 20 мая 2026

🐛 canvas сохраняется при soft-таймауте 3D-физики, инстанс DiceBox пересоздаётся только после 3 таймаутов подряд или WebGL context loss; убран ложный 2D-fallback после нескольких роллов

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e030a54b...decc4cbf) · 4 файла, +100 −14

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`decc4cbf`](https://github.com/D1MANYCH/dnd-app/commit/decc4cbf) v3.16.3: fix(dice): 3D-кубик больше не пропадает после нескольких роллов

**Файлы (4):**

- `app-ui.js` +87 −9
- `data.js` +11 −3
- `index.html` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.16.2"></a>
## v3.16.2 — 19 мая 2026

🐛 читаемость карточек готовых билдов в светлой теме

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/2aa4513c...e030a54b) · 4 файла, +47 −4

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e030a54b`](https://github.com/D1MANYCH/dnd-app/commit/e030a54b) v3.16.2: fix(ui): читаемость карточек готовых билдов в светлой теме

**Файлы (4):**

- `style.css` +35 −0
- `data.js` +10 −2
- `index.html` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.16.1"></a>
## v3.16.1 — 19 мая 2026

🐛 светлая тема — читаемость по всем экранам: модалки на пол непрозрачности, убран dark-only хардкод в пикерах/журнале/notes/фильтре заклинаний/трекере боя; чипы-категории и res-теги непрозрачные, полоска ХП видима; кнопка × модалок переделана (была во всю ширину → крупная 40px тач-кнопка), убрана старая «полоска» в модалке броска, аватарка круглая (внутр. кнопка тоже), сегмент режима броска отцентрован, пилюли категорий Записей непрозрачны

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e34bf218...2aa4513c) · 7 файлов, +1109 −259

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`b5c63b36`](https://github.com/D1MANYCH/dnd-app/commit/b5c63b36) feat(ui): UI v4 — орбитальный космо-фон + стекло + светлая тема
- [`2aa4513c`](https://github.com/D1MANYCH/dnd-app/commit/2aa4513c) v3.16.1: fix(ui): светлая тема — читаемость по всем экранам + README/история версий

**Файлы (7):**

- `style.css` +446 −247
- `bg-orbits.js` +521 −0
- `app-ui.js` +59 −0
- `README.md` +36 −4
- `index.html` +33 −3
- `data.js` +11 −3
- `sw.js` +3 −2

</details>

<a id="v3.16.0"></a>
## v3.16.0 — 16 мая 2026

✨ feat(io) — FEAT-2 генератор случайных имён по расе (🎲 у поля имени)

🐛 fix(pwa) — service worker кеширует свежие файлы при обновлении (обход HTTP-кеша)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/efd9e206...e34bf218) · 5 файлов, +117 −8

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e34bf218`](https://github.com/D1MANYCH/dnd-app/commit/e34bf218) v3.16.0: feat(io) — FEAT-2 генератор случайных имён по расе (🎲 у поля имени)

**Файлы (5):**

- `data.js` +69 −2
- `app-combat.js` +28 −0
- `sw.js` +11 −2
- `index.html` +4 −4
- `style.css` +5 −0

</details>

<a id="v3.15.4"></a>
## v3.15.4 — 16 мая 2026

🐛 fix(hp) — модалка «История HP» теперь показывает записи только текущего персонажа (charId-фильтр); унаследованные записи без привязки показываются как общие

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e1728c25...efd9e206) · 3 файла, +19 −5

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`efd9e206`](https://github.com/D1MANYCH/dnd-app/commit/efd9e206) v3.15.4: fix(hp) — модалка «История HP» фильтруется по текущему персонажу

**Файлы (3):**

- `data.js` +10 −2
- `app-core.js` +8 −2
- `sw.js` +1 −1

</details>

<a id="v3.15.3"></a>
## v3.15.3 — 16 мая 2026

✨ feat(io) — FEAT-1 доработка: HP-история теперь привязана к персонажу (charId) и входит в экспорт/импорт — одиночный конверт и полный бэкап «Скачать копию» теперь 100% полные

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a2800d08...e1728c25) · 4 файла, +58 −7

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e1728c25`](https://github.com/D1MANYCH/dnd-app/commit/e1728c25) v3.15.3: feat(io) — FEAT-1 доработка: HP-история привязана к персонажу

**Файлы (4):**

- `app-core.js` +43 −3
- `data.js` +10 −2
- `app-hp.js` +4 −1
- `sw.js` +1 −1

</details>

<a id="v3.15.2"></a>
## v3.15.2 — 16 мая 2026

🐛 fix(notes) — печать/PDF «Записей»: чинит пустой лист (битый #app-селектор → visibility-изоляция) и контент свёрнутых секций (notesPrint раскрывает все .notes-section-body + рендерит превью, restore через renderNotes)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/851ce14e...a2800d08) · 4 файла, +84 −16

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`a2800d08`](https://github.com/D1MANYCH/dnd-app/commit/a2800d08) v3.15.2: fix(notes) — печать/PDF: пустой лист + контент свёрнутых секций

**Файлы (4):**

- `style.css` +50 −10
- `app-notes.js` +23 −3
- `data.js` +10 −2
- `sw.js` +1 −1

</details>

<a id="v3.15.1"></a>
## v3.15.1 — 16 мая 2026

🔧 chore(cleanup) — удалён мёртвый app.js (легаси-монолит, не подключён в index.html)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/00a71807...851ce14e) · 7 файлов, +97 −5912

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`851ce14e`](https://github.com/D1MANYCH/dnd-app/commit/851ce14e) v3.15.1: feat(io) — FEAT-1 импорт/экспорт персонажа (round-trip) + chore(cleanup) удалён мёртвый app.js

**Файлы (7):**

- `app.js` +0 −5900
- `app-core.js` +74 −6
- `data.js` +18 −2
- `CLAUDE.md` +2 −2
- `index.html` +2 −0
- `sw.js` +1 −1
- `README.md` +0 −1

</details>

<a id="v3.15.0"></a>
## v3.15.0 — 16 мая 2026

✨ feat(io) — FEAT-1: не разрушающий импорт персонажа + схема-толерантный round-trip экспорта/импорта (обёртка {characters:[...]} и голый массив)

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.14.0"></a>
## v3.14.0 — 16 мая 2026

✨ UI-12: единые радиусы — off-token border-radius (5/6/7/9/10/13/14/20/50px + .btn-система) приведены к токенам --r-sm/--r-md/--r-pill; 4px-сетка: .level-actions; верифицировано clean на всех 7 вкладках + 10 модалках (dark)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/dd631037...00a71807) · 6 файлов, +262 −191

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`00a71807`](https://github.com/D1MANYCH/dnd-app/commit/00a71807) v3.14.0: feat(ui) — UI-11 анимации + UI-12 единые радиусы

**Файлы (6):**

- `style.css` +204 −184
- `data.js` +19 −3
- `app-ui.js` +21 −0
- `app-hp.js` +14 −0
- `index.html` +3 −3
- `sw.js` +1 −1

</details>

<a id="v3.13.0"></a>
## v3.13.0 — 15 мая 2026

✨ UI-11: анимации и микровзаимодействия — fade+slide при смене вкладок, spring-нажатие кнопок (scale .96), pulse HP-бара при уроне/лечении, count-up числа ХП; reduced-motion учтён

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.12.1"></a>
## v3.12.1 — 15 мая 2026

🐛 возврат к списку персонажей скроллит наверх; вход в персонажа всегда открывает «Лист» и сбрасывает подсветку сайдбара (раньше залипала на прошлой вкладке)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1287f672...dd631037) · 8 файлов, +151 −29

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`dd631037`](https://github.com/D1MANYCH/dnd-app/commit/dd631037) v3.12.1: feat(ui) — skeleton-лоадеры + подсветка поиска (UI-10) + fix(nav)

**Файлы (8):**

- `style.css` +63 −0
- `app-ui.js` +42 −0
- `app-core.js` +19 −20
- `data.js` +18 −2
- `index.html` +5 −5
- `app-spells.js` +2 −1
- `sw.js` +1 −1
- `app-inventory.js` +1 −0

</details>

<a id="v3.12.0"></a>
## v3.12.0 — 15 мая 2026

✨ skeleton-лоадеры списков заклинаний/инвентаря/билдов при первой загрузке + подсветка <mark> совпадений поиска (UI-10)

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.11.2"></a>
## v3.11.2 — 15 мая 2026

🐛 смена категории предмета в модалке больше не дублирует его — предмет удаляется из старой категории и переносится в новую (раньше оставался в обеих)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/105f2695...1287f672) · 5 файлов, +288 −6

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1287f672`](https://github.com/D1MANYCH/dnd-app/commit/1287f672) v3.11.2: feat(inventory) — drag-n-drop предметов (UI-8) + 2 фикса

**Файлы (5):**

- `app-inventory.js` +232 −1
- `data.js` +26 −2
- `style.css` +27 −0
- `index.html` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.11.1"></a>
## v3.11.1 — 15 мая 2026

🐛 перетаскивание больше не меняет категорию предмета (UI-8) — дроп на предмет переставляет только внутри своей категории, смена категории только через кнопки фильтра

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.11.0"></a>
## v3.11.0 — 15 мая 2026

✨ drag-n-drop предметов между слотами и категориями (UI-8) — desktop HTML5 DnD + touch long-press 300ms, плейсхолдер-линия и подсветка цели, Escape — отмена

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.10.8"></a>
## v3.10.8 — 15 мая 2026

🐛 2D-fallback анимация кубиков (SVG polygon + rAF) когда DiceBox недоступен (file:// блокирует ES-module и WebAssembly); тестовая страница tests/dice-test.html с переключателем auto/3D/2D

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0c2a3a27...105f2695) · 6 файлов, +486 −288

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`105f2695`](https://github.com/D1MANYCH/dnd-app/commit/105f2695) v3.10.8: fix(dice) — 2D-fallback анимация кубиков для file://

**Файлы (6):**

- `tests/dice-test.html` +341 −277
- `app-ui.js` +121 −6
- `data.js` +10 −2
- `style.css` +11 −0
- `index.html` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.10.7"></a>
## v3.10.7 — 15 мая 2026

🐛 FIX 3D-кубики: убрана animation dice-sheet-in (opacity застревал в 0 при некоторых условиях рендера); +resize event на open модалки; +отдельный tests/dice-test.html для отладки в будущем

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d1f686c9...0c2a3a27) · 6 файлов, +430 −6

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0c2a3a27`](https://github.com/D1MANYCH/dnd-app/commit/0c2a3a27) v3.10.7: fix(dice) — кубики не видны, opacity застревал в 0 + dice-test

**Файлы (6):**

- `tests/dice-test.html` +405 −0
- `data.js` +10 −2
- `app-ui.js` +11 −0
- `index.html` +2 −2
- `style.css` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.10.6"></a>
## v3.10.6 — 15 мая 2026

🐛 Прозрачный фон у d20-fab.webp (Gemini-картинка шла со светло-серым фоном, прогнал flood-fill из углов в Pillow); убрал иконку из right-rail d20-кнопки на desktop — вернул компактный текстовый btn-primary

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3ac92512...d1f686c9) · 5 файлов, +13 −35

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`d1f686c9`](https://github.com/D1MANYCH/dnd-app/commit/d1f686c9) v3.10.6: fix(ui) — прозрачный фон d20 и текстовая d20 в right-rail

**Файлы (5):**

- `style.css` +1 −31
- `data.js` +10 −2
- `app-desktop.js` +1 −1
- `sw.js` +1 −1
- `assets/d20-fab.webp` +0 −0

</details>

<a id="v3.10.5"></a>
## v3.10.5 — 15 мая 2026

🐛 d20-кнопка в right-rail (desktop) теперь использует картинку d20-fab вместо эмодзи; openDiceModal страхуется от застрявшего .hidden; cache-bust для всех изменённых файлов

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ca9be75e...3ac92512) · 6 файлов, +52 −8

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3ac92512`](https://github.com/D1MANYCH/dnd-app/commit/3ac92512) v3.10.5: fix(ui) — d20-кнопка в desktop right-rail с картинкой d20-fab

**Файлы (6):**

- `style.css` +32 −0
- `data.js` +10 −2
- `app-ui.js` +5 −1
- `index.html` +3 −3
- `app-desktop.js` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.10.4"></a>
## v3.10.4 — 15 мая 2026

🐛 Fallback-аватар теперь используется и в карточках списка персонажей и везде где getClassIcon вызывается для пустого класса — заменена sentinel-эмодзи 🎭 на assets/avatar-fallback.webp

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/0ebef29c...ca9be75e) · 5 файлов, +22 −6

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ca9be75e`](https://github.com/D1MANYCH/dnd-app/commit/ca9be75e) v3.10.4: fix(ui) — fallback-аватар в карточках списка персонажей

**Файлы (5):**

- `data.js` +10 −2
- `style.css` +9 −1
- `app-core.js` +1 −1
- `index.html` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.10.3"></a>
## v3.10.3 — 15 мая 2026

🐛 Заменены ассеты d20-fab.webp (детальный золотой полиэдр) и avatar-fallback.webp (фигура в плаще без Gemini-водяного знака) — сгенерированы через Gemini по новым промтам; FAB-кнопка без тёмного круга, d20 парит со свечением

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/aba11f03...0ebef29c) · 5 файлов, +22 −19

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`0ebef29c`](https://github.com/D1MANYCH/dnd-app/commit/0ebef29c) v3.10.3: fix(assets) — детальный d20 и аватар без водяного знака

**Файлы (5):**

- `style.css` +11 −16
- `data.js` +10 −2
- `sw.js` +1 −1
- `assets/avatar-fallback.webp` +0 −0
- `assets/d20-fab.webp` +0 −0

</details>

<a id="v3.10.2"></a>
## v3.10.2 — 15 мая 2026

🐛 Fallback-аватар (фигура в плаще) вместо эмодзи 🎭 в шапке листа и в превью модалки аватара когда у персонажа нет билда и класса

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f57f8c6f...aba11f03) · 6 файлов, +40 −11

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`aba11f03`](https://github.com/D1MANYCH/dnd-app/commit/aba11f03) v3.10.2: fix(ui) — fallback-аватар вместо эмодзи 🎭

**Файлы (6):**

- `style.css` +15 −0
- `data.js` +10 −2
- `app-ui.js` +7 −4
- `app-core.js` +5 −2
- `index.html` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.10.1"></a>
## v3.10.1 — 15 мая 2026

🐛 Возвращена картинка d20-fab.webp в FAB-кнопке кубика вместо эмодзи 🎲: золотой полиэдр на тёмном круге с акцентной рамкой и свечением

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/d4fc0d03...f57f8c6f) · 4 файла, +31 −10

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`f57f8c6f`](https://github.com/D1MANYCH/dnd-app/commit/f57f8c6f) v3.10.1: fix(ui) — вернул d20-картинку в FAB-кнопку кубика

**Файлы (4):**

- `style.css` +18 −5
- `data.js` +11 −3
- `index.html` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.10.0"></a>
## v3.10.0 — 14 мая 2026

✨ FEAT-5: history-back для PWA — браузерная кнопка Назад закрывает модалки/экраны, на корне confirm Выйти

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/105bdfe1...d4fc0d03) · 4 файла, +158 −3

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`d4fc0d03`](https://github.com/D1MANYCH/dnd-app/commit/d4fc0d03) v3.10.0: feat(pwa) — FEAT-5 history-back для PWA

**Файлы (4):**

- `history-stack.js` +145 −0
- `data.js` +10 −2
- `sw.js` +2 −1
- `index.html` +1 −0

</details>

<a id="v3.9.0"></a>
## v3.9.0 — 14 мая 2026

✨ UI-13: ⚙️ настройки на экране списка персонажей + усиленный header-back на desktop/tablet с подписью «К персонажам»

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/05f7c3f9...105bdfe1) · 4 файла, +82 −3

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`105bdfe1`](https://github.com/D1MANYCH/dnd-app/commit/105bdfe1) v3.9.0: feat(ui) — UI-13 настройки на экране списка + видимая кнопка back

**Файлы (4):**

- `style.css` +70 −0
- `data.js` +10 −2
- `sw.js` +1 −1
- `index.html` +1 −0

</details>

<a id="v3.8.1"></a>
## v3.8.1 — 14 мая 2026

🐛 BUGFIX-6: мобильная вёрстка — имена персонажей не обрезаются, HP-блок Урон/Лечение в один столбец на ≤540px, сетка фильтра классов с flex-wrap и адекватными размерами

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/cadb130f...05f7c3f9) · 3 файла, +55 −3

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`05f7c3f9`](https://github.com/D1MANYCH/dnd-app/commit/05f7c3f9) v3.8.1: fix(ui) — BUGFIX-6 мобильная вёрстка после UI-6

**Файлы (3):**

- `style.css` +44 −0
- `data.js` +10 −2
- `sw.js` +1 −1

</details>

<a id="v3.8.0"></a>
## v3.8.0 — 14 мая 2026

✨ UI-6: мобильная навигация v2 — safe-area, хитбоксы ≥44px, индикатор активной вкладки, тактильная отдача, свайпы между Лист/Заклинания/Инвентарь/Бой, edge-swipe для drawer, усиленный backdrop-blur

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5b6f6d6d...cadb130f) · 6 файлов, +249 −27

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`1244664b`](https://github.com/D1MANYCH/dnd-app/commit/1244664b) chore(plan): UI-5 — закрытие фазы в плане UI v3
- [`cadb130f`](https://github.com/D1MANYCH/dnd-app/commit/cadb130f) v3.8.0: feat(ui) — UI-6 мобильная навигация v2

**Файлы (6):**

- `app.js` +84 −10
- `app-core.js` +80 −10
- `docs/ui-v3-plan.md` +43 −0
- `style.css` +31 −4
- `data.js` +10 −2
- `sw.js` +1 −1

</details>

<a id="v3.7.1"></a>
## v3.7.1 — 14 мая 2026

🐛 адаптив: кнопки заклинаний (Найти/Добавить) на узких экранах ≤540px растягиваются на всю ширину, текст переносится

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/f6b60eba...5b6f6d6d) · 5 файлов, +415 −44

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`5b6f6d6d`](https://github.com/D1MANYCH/dnd-app/commit/5b6f6d6d) v3.7.1: feat(ui) — UI-5 масштаб шрифта 90–130% + настройки в отдельной модалке

**Файлы (5):**

- `style.css` +223 −12
- `index.html` +65 −29
- `app-ui.js` +76 −0
- `data.js` +50 −2
- `sw.js` +1 −1

</details>

<a id="v3.7.0"></a>
## v3.7.0 — 14 мая 2026

✨ UI-5: настройки оформления вынесены в отдельную модалку, drawer короткий

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.6.3"></a>
## v3.6.3 — 14 мая 2026

🐛 UI-5: zoom переехал с html на body, чтобы не сдвигать медиа-запросы (sidebar 1200px)

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.6.2"></a>
## v3.6.2 — 14 мая 2026

🐛 UI-5: drawer overflow-y auto + убрал двойной скейл (--fs-scale + zoom)

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.6.1"></a>
## v3.6.1 — 14 мая 2026

🐛 UI-5: масштаб через zoom на :root — теперь скейлится весь интерфейс, не только drawer

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.6.0"></a>
## v3.6.0 — 14 мая 2026

✨ UI-5: слайдер масштаба шрифта 90–130% (--fs-scale) в drawer

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.5.0"></a>
## v3.5.0 — 14 мая 2026

✨ UI-4 — переключатель плотности (Компактно / Стандарт / Просторно) через --sp-*/--fs-* и data-density

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6684d69c...f6b60eba) · 5 файлов, +104 −8

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`9b474d38`](https://github.com/D1MANYCH/dnd-app/commit/9b474d38) fix(ui): чипы акцента — сетка 4×2 без пустых слотов
- [`f6b60eba`](https://github.com/D1MANYCH/dnd-app/commit/f6b60eba) v3.5.0: feat(ui) — UI-4 переключатель плотности (Компактно/Стандарт/Просторно)

**Файлы (5):**

- `style.css` +51 −3
- `app-ui.js` +27 −0
- `index.html` +15 −2
- `data.js` +10 −2
- `sw.js` +1 −1

</details>

<a id="v3.4.0"></a>
## v3.4.0 — 14 мая 2026

✨ UI-3 — авто-акцент по классу персонажа (12 классов → 8 пресетов)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/400fe590...6684d69c) · 6 файлов, +102 −4

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6684d69c`](https://github.com/D1MANYCH/dnd-app/commit/6684d69c) v3.4.0: feat(ui) — UI-3 авто-акцент по классу персонажа (12 классов → 8 пресетов)

**Файлы (6):**

- `app-ui.js` +58 −0
- `style.css` +26 −0
- `data.js` +10 −2
- `index.html` +5 −1
- `app.js` +2 −0
- `sw.js` +1 −1

</details>

<a id="v3.3.0"></a>
## v3.3.0 — 14 мая 2026

✨ UI-2 — кастомизация акцента (8 пресетов)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8dce83b8...400fe590) · 5 файлов, +195 −5

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`400fe590`](https://github.com/D1MANYCH/dnd-app/commit/400fe590) v3.3.0: feat(ui) — UI-2 кастомизация акцента (8 пресетов)

**Файлы (5):**

- `style.css` +133 −0
- `app-ui.js` +31 −0
- `index.html` +20 −2
- `data.js` +10 −2
- `sw.js` +1 −1

</details>

<a id="v3.2.1"></a>
## v3.2.1 — 14 мая 2026

🐛 UI: кнопка «Назад к персонажам» в шапке на десктопе (sidebar-режим)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/8d2c0764...8dce83b8) · 3 файла, +11 −4

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`8dce83b8`](https://github.com/D1MANYCH/dnd-app/commit/8dce83b8) v3.2.1: fix(ui) — кнопка «Назад к персонажам» в шапке на десктопе

**Файлы (3):**

- `data.js` +10 −2
- `sw.js` +1 −1
- `style.css` +0 −1

</details>

<a id="v3.2.0"></a>
## v3.2.0 — 14 мая 2026

✨ UI-9: кнопка «Откатить уровень» с подтверждением — снимок состояния перед level-up хранится в char._prevLevelSnapshot, одношаговый undo возвращает HP/слоты/фичи/подкласс к предыдущему состоянию

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/31a7d054...8d2c0764) · 6 файлов, +120 −7

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`8d2c0764`](https://github.com/D1MANYCH/dnd-app/commit/8d2c0764) v3.2.0: UI-9 — кнопка «Откатить уровень»

**Файлы (6):**

- `app-hp.js` +95 −0
- `data.js` +11 −3
- `index.html` +6 −3
- `style.css` +6 −0
- `sw.js` +1 −1
- `app-core.js` +1 −0

</details>

<a id="v3.1.10"></a>
## v3.1.10 — 10 мая 2026

🐛 BUGFIX-5: a11y — все <span onclick> переведены в <button> (26 шт), CSS-сброс для button-классов; глобальный onerror+unhandledrejection с toast и троттлингом 1.5с

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/6779a42b...31a7d054) · 7 файлов, +92 −34

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`31a7d054`](https://github.com/D1MANYCH/dnd-app/commit/31a7d054) v3.1.10: BUGFIX-5 — a11y и глобальный onerror-toast

**Файлы (7):**

- `index.html` +18 −18
- `app-ui.js` +30 −1
- `style.css` +21 −0
- `app-combat.js` +9 −9
- `data.js` +11 −3
- `app-notes.js` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.1.9"></a>
## v3.1.9 — 8 мая 2026

🐛 BUGFIX-4: чистка console.log в проде — удалён шумный sync-лог билдов и SW-зарегистрирован, error-catches переведены на console.error

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/57fca5d1...6779a42b) · 6 файлов, +17 −12

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`6779a42b`](https://github.com/D1MANYCH/dnd-app/commit/6779a42b) v3.1.9: BUGFIX-4 — чистка console.log в проде

**Файлы (6):**

- `data.js` +10 −2
- `index.html` +3 −3
- `app-core.js` +2 −2
- `app-ui.js` +1 −2
- `character-builds.js` +0 −2
- `sw.js` +1 −1

</details>

<a id="v3.1.8"></a>
## v3.1.8 — 8 мая 2026

🐛 BUGFIX-3: валидация JSON-импорта — лимит размера 10МБ, проверка формата (массив + shape валидных элементов), confirm-модалка перед заменой, миграция импортированных персонажей через migrateCharacter, подсчёт пропущенных

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/a7164afd...57fca5d1) · 5 файлов, +114 −28

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`57fca5d1`](https://github.com/D1MANYCH/dnd-app/commit/57fca5d1) v3.1.8: BUGFIX-3 — валидация JSON-импорта

**Файлы (5):**

- `app-core.js` +79 −19
- `app-party.js` +22 −4
- `data.js` +10 −2
- `index.html` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.1.7"></a>
## v3.1.7 — 8 мая 2026

🐛 BUGFIX-2: parseInt без radix в app-inventory.js (23 точки) — единая база 10 для парсинга монет, qty, индексов, dice-формул

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ca2e715c...a7164afd) · 4 файла, +35 −27

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`a7164afd`](https://github.com/D1MANYCH/dnd-app/commit/a7164afd) v3.1.7: BUGFIX-2 — parseInt с явной базой 10 в инвентаре

**Файлы (4):**

- `app-inventory.js` +23 −23
- `data.js` +10 −2
- `index.html` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.1.6"></a>
## v3.1.6 — 8 мая 2026

🐛 BUGFIX-1: пакт-ячейки колдуна вынесены в отдельную строку (отдельный счётчик/кнопки), мультикласс с Колдуном теперь корректно показывает обе таблицы

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9375cd73...ca2e715c) · 6 файлов, +157 −39

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`ca2e715c`](https://github.com/D1MANYCH/dnd-app/commit/ca2e715c) v3.1.6: BUGFIX-1 — пакт-ячейки колдуна в отдельной строке

**Файлы (6):**

- `app-spells.js` +73 −22
- `app-hp.js` +30 −9
- `app-core.js` +38 −0
- `data.js` +11 −3
- `index.html` +4 −4
- `sw.js` +1 −1

</details>

<a id="v3.1.5"></a>
## v3.1.5 — 8 мая 2026

🐛 иконки эффектов больше не пытаются грузить .png — папка удалена при OPT-5, было 24 ошибки 404 на каждой загрузке

🐛 адаптив: статичный sidebar только с 1200px; на 1024-1199 (планшет в landscape) — drawer-режим, контент шире на 240px

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5aeecc4f...9375cd73) · 5 файлов, +91 −43

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`9375cd73`](https://github.com/D1MANYCH/dnd-app/commit/9375cd73) v3.1.5: drawer-mode на 1024-1199, фикс 404 для иконок эффектов

**Файлы (5):**

- `style.css` +72 −26
- `app-core.js` +5 −12
- `data.js` +11 −2
- `index.html` +2 −2
- `sw.js` +1 −1

</details>

<a id="v3.1.4"></a>
## v3.1.4 — 8 мая 2026

🐛 сайдбар на ≥1024px зафиксирован 240px — раньше tablet-правило ставило 320px и накладывало на контент

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/3447363b...5aeecc4f) · 4 файла, +26 −9

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`5aeecc4f`](https://github.com/D1MANYCH/dnd-app/commit/5aeecc4f) v3.1.4: сайдбар на десктопе перестал накладываться на контент

**Файлы (4):**

- `style.css` +14 −5
- `data.js` +10 −2
- `index.html` +1 −1
- `sw.js` +1 −1

</details>

<a id="v3.1.3"></a>
## v3.1.3 — 8 мая 2026

🐛 экран выбора персонажа: right-rail и табы сайдбара скрыты — остаётся только переключатель темы

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5dc570b2...3447363b) · 6 файлов, +36 −6

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`3447363b`](https://github.com/D1MANYCH/dnd-app/commit/3447363b) v3.1.3: скрыть боковые панели на экране выбора персонажа

**Файлы (6):**

- `data.js` +10 −2
- `style.css` +12 −0
- `app-desktop.js` +6 −0
- `index.html` +3 −3
- `app-core.js` +4 −0
- `sw.js` +1 −1

</details>

<a id="v3.1.2"></a>
## v3.1.2 — 8 мая 2026

🐛 кубики: 6-секундный fallback при зависшей 3D-физике (file://, GPU-проблемы) — результат показывается всегда

🐛 адаптив: right-rail активен с 1024px — планшет в landscape выглядит как ПК

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/99d2dc69...5dc570b2) · 7 файлов, +295 −79

<details><summary>Коммиты и файлы</summary>

**Коммиты (5):**

- [`81fca053`](https://github.com/D1MANYCH/dnd-app/commit/81fca053) fix(desktop): скрыть status-bar на ≥1200px, AC/Level/Inspiration в right-rail
- [`2a2c31d7`](https://github.com/D1MANYCH/dnd-app/commit/2a2c31d7) fix(desktop): шапка fixed на всю ширину между sidebar и правым краем
- [`dbd7c44a`](https://github.com/D1MANYCH/dnd-app/commit/dbd7c44a) fix(desktop): right-rail в auto-теме следует за OS prefers-color-scheme
- [`fe5e29cb`](https://github.com/D1MANYCH/dnd-app/commit/fe5e29cb) fix(theme): auto-режим резолвит prefers-color-scheme через JS
- [`5dc570b2`](https://github.com/D1MANYCH/dnd-app/commit/5dc570b2) v3.1.2: right-rail dice/conditions UX + tablet support

**Файлы (7):**

- `style.css` +91 −34
- `app-desktop.js` +108 −3
- `app-combat.js` +37 −26
- `app-ui.js` +28 −2
- `data.js` +20 −3
- `index.html` +10 −10
- `sw.js` +1 −1

</details>

<a id="v3.1.1"></a>
## v3.1.1 — 7 мая 2026

🐛 right-rail: 3D-кубы открывают модалку; inline-баджи состояний в карточке

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.1.0"></a>
## v3.1.0 — 7 мая 2026

✨ Light Theme v3: тёплая cream-палитра (#eef2ef) с warm radial gradient и SVG-noise; декоративные золотые «лозы» по краям приложения

✨ Унифицированная система кнопок: .btn-sm/md/lg × .btn-primary/secondary/ghost/danger/success + .btn-pill / .btn-loading; работают через CSS-переменные в обеих темах

✨ Анимации: HP-bar shimmer, hover-lift на карточках/кнопках, toast-in, banner-in, lock-pulse — с уважением prefers-reduced-motion (универсально для всех тем)

✨ Desktop layout (≥1200px): sidebar 240px + main центрирован + right-rail 320px (HP-виджет с кнопками урона/лечения, быстрые броски d4-d20, состояния)

✨ Адаптивные брейкпоинты: tablet 768+ (увеличенные padding и .grid-2), desktop 1200+ (3-колоночный layout, drawer как статический sidebar, tab-nav скрыт)

🔧 Тёмная тема получила обновлённый визуал кнопок и анимации без потери привычного образа (через CSS-переменные)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5e253211...99d2dc69) · 129 файлов, +3821 −690

<details><summary>Коммиты и файлы</summary>

**Коммиты (9):**

- [`4cd2b82a`](https://github.com/D1MANYCH/dnd-app/commit/4cd2b82a) fix(weapons): рендер 3D-кубиков при бросках атаки и урона
- [`8a82d66a`](https://github.com/D1MANYCH/dnd-app/commit/8a82d66a) feat(notes): BUILD-NOTES-6 — расширенные варианты билдов + сворачиваемые секции
- [`9c5a43a8`](https://github.com/D1MANYCH/dnd-app/commit/9c5a43a8) chore(cleanup): remove stale v2.5.0 test reports
- [`44fac68b`](https://github.com/D1MANYCH/dnd-app/commit/44fac68b) chore(assets): OPT-5 — PNG → WebP q=85, ассеты 27 МБ → 5.1 МБ
- [`cadc0e6b`](https://github.com/D1MANYCH/dnd-app/commit/cadc0e6b) chore(dev): DEV-1..4 — оптимизация процесса разработки
- [`ca68a8a2`](https://github.com/D1MANYCH/dnd-app/commit/ca68a8a2) docs(readme): синхронизация changelog v2.6.0..v3.0.1
- [`465c54d4`](https://github.com/D1MANYCH/dnd-app/commit/465c54d4) feat(theme): UI-1 — light v3 палитра, body, лозы, override'ы
- [`ac77f56e`](https://github.com/D1MANYCH/dnd-app/commit/ac77f56e) feat(buttons): UI-2 — унифицированная .btn v3 + .icon-btn + анимации
- [`99d2dc69`](https://github.com/D1MANYCH/dnd-app/commit/99d2dc69) v3.1.0: light theme v3 — adaptive layout, button system, animations

**Файлы (129):**

- `build-notes-data.js` +1624 −0
- `style.css` +1169 −157
- `character-builds.js` +34 −295
- `app-notes.js` +181 −9
- `tools/bump-version.js` +163 −0
- `app-desktop.js` +114 −0
- `app-inventory.js` +64 −46
- `tools/archive-old.js` +83 −0
- `README.md` +37 −34
- `CLAUDE.md` +70 −0
- `tools/run-tests-hook.js` +67 −0
- `tests/reports/final.md` +0 −60
- `index.html` +38 −13
- `tests/reports/run-1.md` +0 −46
- `app-ui.js` +45 −0
- `app-core.js` +29 −14
- `tools/optimize-assets.py` +35 −0
- `data.js` +26 −5
- `dev-verify-builds.js` +30 −0
- `sw.js` +11 −10
- `app-combat.js` +1 −1
- `assets/abilities/cha.png` +0 −0
- `assets/abilities/cha.webp` +0 −0
- `assets/abilities/constitution.png` +0 −0
- `assets/abilities/constitution.webp` +0 −0
- `assets/abilities/dex.png` +0 −0
- `assets/abilities/dex.webp` +0 −0
- `assets/abilities/int.png` +0 −0
- `assets/abilities/int.webp` +0 −0
- `assets/abilities/str.png` +0 −0
- `assets/abilities/str.webp` +0 −0
- `assets/abilities/wis.png` +0 −0
- `assets/abilities/wis.webp` +0 −0
- `assets/avatar-fallback.png` +0 −0
- `assets/avatar-fallback.webp` +0 −0
- `assets/bg-body.png` +0 −0
- `assets/bg-body.webp` +0 −0
- `assets/classes/barbarian.png` +0 −0
- `assets/classes/barbarian.webp` +0 −0
- `assets/classes/bard.png` +0 −0
- …и ещё 89 файлов — см. полный патч

</details>

<a id="v3.0.1"></a>
## v3.0.1 — 7 мая 2026

🔧 OPT-5: ассеты PNG → WebP q=85 (assets/ ~26 МБ → ~5 МБ, экономия 86%); ускорена загрузка preview и кеш SW

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v3.0.0"></a>
## v3.0.0 — 2 мая 2026

✨ Гайды по билдам: модалка «📘 Гайд» автоматически открывается после применения билда — pitch, стиль игры, сильные/слабые стороны, синергия в партии, советы и план развития 1-5

✨ Бейдж «Билд: …» на листе персонажа стал кнопкой 📖 — клик открывает гайд повторно в любой момент

✨ Мини-гайд в карточках пикера билдов: 🎯 цель + 2 плюса (зелёные ✓) и 1 минус (красный ✗) под кратким описанием

✨ BUILD_GUIDES — карта 36 гайдов с полями pitch/playstyle/strengths/weaknesses/synergy/tips для всех билдов PHB 2014

✨ BUILD_NOTES — персонализированные заметки билда (внешность/личность/идеалы/связи/слабости + 2-3 сюжетных крючка), привязанные к расе, классу и предыстории

🐛 Заклинания/заговоры билдов больше не показывают пустые «UNDEFINED УРОВЕНЬ» карточки — applyBuild теперь резолвит имена в объекты SPELL_DATABASE с алиасами PHB→БД (Огненный снаряд→Огненный болт, Указание→Руководство, Рука мага→Волшебная рука и т.д., 17 пар)

🐛 Подкласс билда сохраняется на 1 уровне для locked-классов (Воин/Чародей/Колдун) — раньше затирался пустым значением и не возвращался при level-up

🐛 Расы билдов синхронизированы с <select>-опциями: «Высокий эльф»→«Высший эльф», «Гном леса»→«Лесной гном», «Дракорожд. (красный)»→«Драконорождённый» (×4)

🐛 Поле spell-stat корректно подсвечивается после применения билда — миграция старых en-lowercase значений (int/wis/cha) на ru-uppercase (ИНТ/МУД/ХАР) и sync с DC/atk/sc-btn

🐛 Боевая вкладка после applyBuild при «Без брони» (armorId=none): КД считается как «10 + ЛОВ» с осмысленной формулой; добавлен хинт «🚫 Нет владения никакой бронёй» для волшебников/чародеев

• Инвентарь билдов: каждый предмет получил поле location (🎒 рюкзак / 🧥 надето / ✋ в руке / 🪪 на поясе / 🪢 снаружи / 📦 на хранении) и эмодзи-тег в списке

• Тумблер «🎒 Снят/Надет рюкзак» в шапке инвентаря — снятие исключает предметы из рюкзака из расчёта слотов и приглушает их в списке

• Backstory билда обогащается разделом «## Сюжетные крючки» (2-3 пункта) — готовые зацепки для DM на старте игры

• Иконки 12 классов PHB: золотые PNG в assets/classes/ — варвар, бард, жрец, друид, воин, монах, паладин, следопыт, плут, чародей, колдун, волшебник

• Иконки 6 характеристик и всех 14 состояний PHB + 6 уровней истощения

• Иконки 8 школ магии в карточке заклинания + цветовая кодировка по школе

• Фильтр классов в поиске заклинаний newbie-friendly: PNG-иконки, группировка по источнику магии, зелёная подсветка своего класса, приглушённо-красная — чужих

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/fb9c34a1...5e253211) · 11 файлов, +2284 −221

<details><summary>Коммиты и файлы</summary>

**Коммиты (5):**

- [`a33ec66a`](https://github.com/D1MANYCH/dnd-app/commit/a33ec66a) feat(spells): фильтр классов с PNG-иконками + группировка по источнику магии
- [`ac345a0c`](https://github.com/D1MANYCH/dnd-app/commit/ac345a0c) fix(spells): компактная кнопка Все в фильтре классов (не растягивается)
- [`4f6c2a17`](https://github.com/D1MANYCH/dnd-app/commit/4f6c2a17) feat(spells): newbie-friendly фильтр классов с подсветкой своего/чужих
- [`a7853056`](https://github.com/D1MANYCH/dnd-app/commit/a7853056) feat(spells): редакция как подкатегория + равномерное растяжение групп фильтра
- [`5e253211`](https://github.com/D1MANYCH/dnd-app/commit/5e253211) v3.0.0: гайды по билдам + полировка автобилда (BUILD-FIX-6..12, BUILD-DESC-1..3)

**Файлы (11):**

- `app-core.js` +687 −8
- `character-builds.js` +663 −6
- `style.css` +302 −34
- `app-combat.js` +217 −93
- `index.html` +120 −66
- `dev-verify-builds.js` +172 −0
- `app-inventory.js` +52 −3
- `data.js` +31 −5
- `app-spells.js` +34 −1
- `sw.js` +5 −5
- `.gitignore` +1 −0

</details>

<a id="v2.9.1"></a>
## v2.9.1 — 27 апреля 2026

✨ Иконки 12 классов PHB (ICONS-1): золотые PNG в assets/classes/ — варвар, бард, жрец, друид, воин, монах, паладин, следопыт, плут, чародей, колдун, волшебник

✨ Иконки 6 характеристик (ICONS-2): assets/abilities/ — STR/DEX/CON/INT/WIS/CHA для спасбросков и боевого блока

✨ Иконки состояний (ICONS-3): assets/conditions/ — все 14 состояний PHB + 6 уровней истощения

✨ Иконки 8 школ магии (ICONS-4): золотые PNG в assets/schools/ — ограждение, воплощение, вызов, прорицание, очарование, иллюзия, некромантия, преобразование

• Бейдж школы магии в карточке заклинания: иконка + цветовая кодировка по школе (синий ограждение, оранжевая воплощение, фиолетовая иллюзия, зелёный некромантия и т.д.)

• Иконки классов в бейджах заклинаний: золотые PNG (волшебник, друид, бард, жрец, паладин, следопыт, чародей, колдун) вместо emoji

• Фильтр классов в модалке поиска заклинаний: PNG-иконки + группировка по источнику магии (Тайная / Божественная / Природная) с цветными разделителями

• Фильтр классов newbie-friendly: подписи классов под иконками, зелёная подсветка своего класса, приглушённо-красная — чужих, легенда внизу

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/725e65cf...fb9c34a1) · 60 файлов, +233 −37

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`ba8ac341`](https://github.com/D1MANYCH/dnd-app/commit/ba8ac341) fix(changelog): добавлена пропущенная запись v2.8.0 (3D-кубики)
- [`fb9c34a1`](https://github.com/D1MANYCH/dnd-app/commit/fb9c34a1) v2.9.1: иконки PHB (ICONS-1..4) — классы, характеристики, состояния, школы магии

**Файлы (60):**

- `style.css` +86 −7
- `app-core.js` +69 −6
- `data.js` +26 −4
- `index.html` +7 −7
- `assets/schools/NOTICE.txt` +13 −0
- `app-combat.js` +7 −5
- `sw.js` +9 −1
- `app-spells.js` +3 −3
- `app.js` +2 −2
- `assets/abilities/NOTICE.txt` +3 −0
- `assets/classes/NOTICE.txt` +3 −0
- `assets/conditions/NOTICE.txt` +3 −0
- `app-party.js` +1 −1
- `app-ui.js` +1 −1
- `assets/abilities/cha.png` +0 −0
- `assets/abilities/constitution.png` +0 −0
- `assets/abilities/dex.png` +0 −0
- `assets/abilities/int.png` +0 −0
- `assets/abilities/str.png` +0 −0
- `assets/abilities/wis.png` +0 −0
- `assets/classes/barbarian.png` +0 −0
- `assets/classes/bard.png` +0 −0
- `assets/classes/cleric.png` +0 −0
- `assets/classes/druid.png` +0 −0
- `assets/classes/fighter.png` +0 −0
- `assets/classes/monk.png` +0 −0
- `assets/classes/paladin.png` +0 −0
- `assets/classes/ranger.png` +0 −0
- `assets/classes/rogue.png` +0 −0
- `assets/classes/sorcerer.png` +0 −0
- `assets/classes/warlock.png` +0 −0
- `assets/classes/wizard.png` +0 −0
- `assets/conditions/blinded.png` +0 −0
- `assets/conditions/charmed.png` +0 −0
- `assets/conditions/deafened.png` +0 −0
- `assets/conditions/exhaustion_1.png` +0 −0
- `assets/conditions/exhaustion_2.png` +0 −0
- `assets/conditions/exhaustion_3.png` +0 −0
- `assets/conditions/exhaustion_4.png` +0 −0
- `assets/conditions/exhaustion_5.png` +0 −0
- …и ещё 20 файлов — см. полный патч

</details>

<a id="v2.9.0"></a>
## v2.9.0 — 20 апреля 2026

✨ Готовые билды персонажей (BUILD-1..BUILD-6): 36 билдов — по 3 на каждый из 12 классов PHB 2014

✨ Кнопка «📘 По готовому билду» при создании чара — предзаполняет класс, подкласс, расу, предысторию, статы, снаряжение и заклинания

✨ Баннер-подсказка в модалке повышения уровня: «Рекомендация: {что} — {почему}» с подсветкой рекомендованного выбора

✨ Схема чара v11: поле buildId + миграция старых персонажей

✨ Пикер билдов: фильтры по классу и роли (DPS/Tank/Support/Control/Utility), поиск по названию/классу/подклассу

✨ Бейдж «⚔️ Билд: …» на экране персонажа с тултипом summary и кнопкой «✕ Отвязать»

• Иконки ролей в бейджах и цветовая кодировка сложности билда (1 — зелёный, 2 — оранжевый, 3 — красный)

• A11y пикера: role="dialog", автофокус на поле поиска, ESC закрывает модалку, Enter/Space активирует карточку

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/5c097fb6...725e65cf) · 32 файлов, +4814 −36

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`7d098a28`](https://github.com/D1MANYCH/dnd-app/commit/7d098a28) fix(ui): выравнивание строки цвета кубиков и кнопок модалки записей
- [`76fa4e50`](https://github.com/D1MANYCH/dnd-app/commit/76fa4e50) fix(dice): деревянный поднос, 4 темы кубиков, физика внутри октагона
- [`725e65cf`](https://github.com/D1MANYCH/dnd-app/commit/725e65cf) v2.9.0: готовые билды персонажей (BUILD-1..BUILD-6)

**Файлы (32):**

- `character-builds.js` +1496 −0
- `vendor/dice-box/assets/themes/steel/default.json` +731 −0
- `vendor/dice-box/assets/themes/rock/smoothDice.json` +707 −0
- `vendor/dice-box/assets/themes/smooth/smoothDice.json` +707 −0
- `vendor/dice-box/assets/themes/wooden/smoothDice.json` +707 −0
- `app-core.js` +147 −0
- `style.css` +115 −3
- `index.html` +50 −9
- `app-ui.js` +30 −20
- `app-hp.js` +24 −0
- `data.js` +20 −4
- `vendor/dice-box/assets/themes/rock/theme.config.json` +22 −0
- `vendor/dice-box/assets/themes/steel/theme.config.json` +21 −0
- `vendor/dice-box/assets/themes/smooth/theme.config.json` +20 −0
- `vendor/dice-box/assets/themes/wooden/theme.config.json` +17 −0
- `assets/textures/dice-tray.jpg` +0 −0
- `assets/textures/wood-table.jpg` +0 −0
- `vendor/dice-box/assets/themes/rock/diffuse-dark.png` +0 −0
- `vendor/dice-box/assets/themes/rock/diffuse-light.png` +0 −0
- `vendor/dice-box/assets/themes/rock/normal.png` +0 −0
- `vendor/dice-box/assets/themes/rock/specularity.jpg` +0 −0
- `vendor/dice-box/assets/themes/smooth/diffuse-dark.png` +0 −0
- `vendor/dice-box/assets/themes/smooth/diffuse-light.png` +0 −0
- `vendor/dice-box/assets/themes/smooth/normal.png` +0 −0
- `vendor/dice-box/assets/themes/steel/diffuse-dark.jpg` +0 −0
- `vendor/dice-box/assets/themes/steel/diffuse-dark.png` +0 −0
- `vendor/dice-box/assets/themes/steel/diffuse-light.png` +0 −0
- `vendor/dice-box/assets/themes/steel/normal.png` +0 −0
- `vendor/dice-box/assets/themes/steel/specular.jpg` +0 −0
- `vendor/dice-box/assets/themes/wooden/diffuse.jpg` +0 −0
- `vendor/dice-box/assets/themes/wooden/normal.png` +0 −0
- `vendor/dice-box/assets/themes/wooden/specularity.jpg` +0 −0

</details>

<a id="v2.8.0"></a>
## v2.8.0 — 18 апреля 2026

✨ 3D-кубики: миграция на @3d-dice/dice-box (WebGL) — настоящая физика и реалистичные меши d4/d6/d8/d10/d12/d20/d100 (DICE2-1..5)

✨ Выбор цвета кубиков в настройках + 4 темы (классика, золото, кровь, океан)

✨ Деревянный поднос с октагональным бортиком — кубики ограничены областью броска

🐛 Починен режим d20 с преимуществом/помехой, добавлен скролл к началу при смене вкладки

🐛 Выравнивание строки цвета кубиков и кнопок в модалке записей

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/87b25238...5c097fb6) · 18 файлов, +48609 −720

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`1d45d285`](https://github.com/D1MANYCH/dnd-app/commit/1d45d285) fix: скролл в начало при смене вкладки и починка режима d20 (преим./помеха)
- [`e9286d10`](https://github.com/D1MANYCH/dnd-app/commit/e9286d10) DICE-5a: настоящие 3D-меши для d4/d6/d8
- [`5c097fb6`](https://github.com/D1MANYCH/dnd-app/commit/5c097fb6) v2.8.0: миграция кубиков на @3d-dice/dice-box (DICE2-1..5) + цвет кубиков

**Файлы (18):**

- `vendor/dice-box/Dice.js` +33326 −0
- `vendor/dice-box/world.onscreen.js` +13152 −0
- `vendor/dice-box/assets/themes/default/default.json` +731 −0
- `app-ui.js` +346 −359
- `style.css` +246 −322
- `vendor/dice-box/dice-box.es.js` +505 −0
- `vendor/dice-box/world.offscreen.js` +112 −0
- `vendor/dice-box/world.none.js` +97 −0
- `index.html` +44 −32
- `vendor/dice-box/assets/themes/default/theme.config.json` +20 −0
- `sw.js` +15 −2
- `app-core.js` +13 −3
- `data.js` +2 −2
- `vendor/dice-box/assets/ammo/ammo.wasm.wasm` +0 −0
- `vendor/dice-box/assets/themes/default/diffuse-dark.png` +0 −0
- `vendor/dice-box/assets/themes/default/diffuse-light.png` +0 −0
- `vendor/dice-box/assets/themes/default/normal.png` +0 −0
- `vendor/dice-box/assets/themes/default/specular.jpg` +0 −0

</details>

<a id="v2.7.0"></a>
## v2.7.0 — 17 апреля 2026

✨ Расширение вкладки «📝 Записи» (фазы N1–N6): структурированный «дневник игрока» вместо 4 плоских textarea

✨ Схема notesV2 v10 + миграция старых полей notes/features/appearance/magicItems в sections

✨ Под-табы по типам: Предыстория (8 секций), NPC, Квесты, Локации, Сессии, Зацепки, Свободно

✨ Markdown-тулбар (B/I/H/•/‟/🔗/▦/―), превью 👁, счётчик слов/символов, горячие клавиши Ctrl+S/B/I/K

✨ CRUD карточек-записей: теги-чипы, закрепление ★, сортировка, @-упоминания NPC, фильтр по тегам

✨ Поиск по всем записям с подсветкой совпадений, Enter — переход к следующему

✨ Экспорт .md и .json, импорт .json (слияние), импорт .md (как новая запись), печать с print-CSS

✨ Автособытия в Журнал: создание/обновление/удаление/закреп записей

✨ Drag-n-drop для ручного порядка закреплённых карточек (pinOrder)

• Адаптив: на узких экранах под-табы превращаются в <select>, тулбар — в горизонтальный scroll

• Индикатор «✓ сохранено HH:MM» в шапке вкладки Записи (debounced autosave)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9d2905fb...87b25238) · 5 файлов, +1877 −89

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`0693d50f`](https://github.com/D1MANYCH/dnd-app/commit/0693d50f) fix(ui): стеклянные шапка и таб-бар, возврат 🎲, удалён ватермарк вкладок
- [`87b25238`](https://github.com/D1MANYCH/dnd-app/commit/87b25238) v2.7.0: расширение вкладки «Записи» (фазы N1–N6) — дневник игрока

**Файлы (5):**

- `app-notes.js` +1148 −0
- `style.css` +551 −41
- `index.html` +103 −43
- `data.js` +46 −5
- `app-core.js` +29 −0

</details>

<a id="v2.6.0"></a>
## v2.6.0 — 16 апреля 2026

✨ Редизайн UI (фазы R1–R7): единый минималистичный тёмный стиль на токенах дизайн-системы

✨ Новые токены: палитра --bg-0..3, --accent/-hi/-lo, --overlay, радиусы --r-sm/md/lg/pill, отступы --sp-1..6, тени --sh-1/2/glow

✨ Унифицированные компоненты: .btn (+primary/ghost/danger), .card, .chip, .sheet (модалки)

✨ Плавающий FAB d20 (64px) по центру таб-бара + bottom-sheet панель бросков

✨ Единый тост результата для всех бросков (атаки, спасы, навыки, HD, death save)

• Таб-бар ужат до 4 табов (Лист/Заклинания/Инвентарь/Бой), «Записи/Мир/Журнал» — в drawer

• Компактный status-bar (HP/КД/Ур/условия) и упрощённый хедер

• Полировка: захардкоженные цвета, радиусы и отступы переведены на токены по всем экранам

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/b5407347...9d2905fb) · 22 файлов, +656 −210

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`517bbfd8`](https://github.com/D1MANYCH/dnd-app/commit/517bbfd8) chore: bump APP_VERSION 2.5.0 → 2.5.1
- [`9d2905fb`](https://github.com/D1MANYCH/dnd-app/commit/9d2905fb) v2.6.0: редизайн UI (фазы R1–R7) — единая дизайн-система

**Файлы (22):**

- `style.css` +490 −161
- `index.html` +40 −42
- `data.js` +29 −5
- `app.js` +25 −0
- `assets/avatar-fallback.svg` +11 −0
- `assets/empty-state.svg` +10 −0
- `assets/bg-body.svg` +9 −0
- `assets/tab-spells.svg` +9 −0
- `app-core.js` +7 −0
- `assets/tab-sheet.svg` +7 −0
- `README.md` +6 −1
- `assets/tab-battle.svg` +6 −0
- `assets/tab-inventory.svg` +6 −0
- `sw.js` +1 −1
- `assets/avatar-fallback.png` +0 −0
- `assets/bg-body.png` +0 −0
- `assets/d20-fab.png` +0 −0
- `assets/empty-state.png` +0 −0
- `assets/tab-battle.png` +0 −0
- `assets/tab-inventory.png` +0 −0
- `assets/tab-sheet.png` +0 −0
- `assets/tab-spells.png` +0 −0

</details>

<a id="v2.5.1"></a>
## v2.5.1 — 15 апреля 2026

🐛 Заклинание «Призматический поток»: исправлены классы (Чародей, Волшебник) — раньше было некорректное значение

🐛 Заклинание «Туманный шаг»: школа магии «передвижение» заменена на «вызов» по PHB (обе версии PH14/PH24)

🐛 Changelog синхронизирован — добавлены записи 2.3.0, 2.4.0, 2.5.0, убрана старая метка «new»

• Node-раннер автотестов (tests/headless-node.js) — 122 теста логики без браузера

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/e3eae756...b5407347) · 8 файлов, +228 −11

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`b5407347`](https://github.com/D1MANYCH/dnd-app/commit/b5407347) v2.5.1: автотестовый прогон, фикс данных и версии

**Файлы (8):**

- `tests/headless-node.js` +60 −0
- `tests/reports/final.md` +60 −0
- `tests/reports/run-1.md` +46 −0
- `data.js` +31 −5
- `README.md` +25 −1
- `spells.js` +4 −3
- `sw.js` +1 −1
- `tests/runner.html` +1 −1

</details>

<a id="v2.5.0"></a>
## v2.5.0 — 15 апреля 2026

✨ Подклассовые выборы (фазы A–G): интерактивные опции для Воина (стили боя, маневры), Следопыта, Варвара, Чародея, Монаха (дисциплины 4 стихий) и пассивных подклассов

✨ Уровневые фильтры опций подклассов — выбор открывается только при достижении нужного уровня

✨ Тест-ранер для автоматической проверки логики подклассов, ячеек и выборов (tests/runner.html)

• Покрытие автотестами: 122 кейса по ячейкам, выборам классов/подклассов, фичам и мультиклассу

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ef6f4a8a...e3eae756) · 9 файлов, +955 −50

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`e3eae756`](https://github.com/D1MANYCH/dnd-app/commit/e3eae756) v2.5.0: подклассовые выборы (фазы A–G) + тест-ранер

**Файлы (9):**

- `subclass-choices-data.js` +468 −0
- `class-choices.js` +124 −33
- `tests/headless.js` +138 −0
- `app.js` +93 −16
- `tests/fixtures.js` +67 −0
- `tests/runner.html` +41 −0
- `style.css` +22 −0
- `data.js` +1 −1
- `index.html` +1 −0

</details>

<a id="v2.4.0"></a>
## v2.4.0 — 13 апреля 2026

✨ Интерактивные классовые выборы: стиль боя, маневры Боевого мастера, метамагия Чародея, воззвания и пакты Колдуна, экспертиза Плута/Барда

✨ Унифицированная система ccGetAllChoicesFor — все выборы классов в одной структуре

🐛 Применение расовых бонусов характеристик без сброса при перезагрузке

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1f547ecc...ef6f4a8a) · 5 файлов, +728 −2

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`c2aed35d`](https://github.com/D1MANYCH/dnd-app/commit/c2aed35d) fix: применение расовых бонусов к характеристикам
- [`ef6f4a8a`](https://github.com/D1MANYCH/dnd-app/commit/ef6f4a8a) v2.4.0: интерактивные классовые выборы

**Файлы (5):**

- `class-choices.js` +562 −0
- `style.css` +99 −0
- `app-combat.js` +50 −0
- `index.html` +15 −0
- `data.js` +2 −2

</details>

<a id="v2.3.0"></a>
## v2.3.0 — 12 апреля 2026

✨ Категоризированные владения: отдельные разделы для языков, инструментов, доспехов и оружия

• Владения от класса/расы/мультикласса агрегируются без дубликатов

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/9f498980...1f547ecc) · 6 файлов, +1253 −123

<details><summary>Коммиты и файлы</summary>

**Коммиты (1):**

- [`1f547ecc`](https://github.com/D1MANYCH/dnd-app/commit/1f547ecc) v2.3.0: категоризированные владения — языки, инструменты, доспехи, оружие

**Файлы (6):**

- `app-combat.js` +910 −50
- `data.js` +181 −3
- `style.css` +94 −0
- `app-core.js` +58 −34
- `index.html` +9 −35
- `sw.js` +1 −1

</details>

<a id="v2.2.0"></a>
## v2.2.0 — 11 апреля 2026

✨ Мастер создания персонажа: новые персонажи начинают с шага «фиксация основы» — имя, класс, подкласс, раса, предыстория, уровень; нажатие на «🔒 Сохранить» блокирует поля от случайного изменения

✨ Расовые доп. выборы (Человек: 1 черта, Полуэльф: +1+1) появляются ТОЛЬКО после фиксации основы

✨ Кнопка «Изменить» рядом с зафиксированной основой — разблокировка с подтверждением

• Существующие персонажи автоматически считаются зафиксированными (миграция схемы v6)

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1b1f0d72...9f498980) · 8 файлов, +779 −41

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`2564bd05`](https://github.com/D1MANYCH/dnd-app/commit/2564bd05) chore: bump APP_VERSION to 2.1.0
- [`9f498980`](https://github.com/D1MANYCH/dnd-app/commit/9f498980) v2.2.0: мастер создания персонажа, расовые черты, блокировка подкласса

**Файлы (8):**

- `app.js` +276 −10
- `app-combat.js` +255 −13
- `style.css` +144 −0
- `data.js` +47 −5
- `index.html` +26 −6
- `app-core.js` +17 −2
- `app-ui.js` +13 −4
- `sw.js` +1 −1

</details>

<a id="v2.1.1"></a>
## v2.1.1 — 11 апреля 2026

🐛 Подкласс блокируется до нужного уровня (PHB 2014): Жрец/Чародей/Колдун — 1, Друид/Волшебник — 2, остальные — 3. Показывается плашка «🔒 Откроется на N уровне»

✨ Расовая черта Человека: панель «Расовая черта» под расовым бонусом — кнопка выбирает 1 черту PHB, не занимая слот ASI

✨ Полуэльф: панель выбора +1 к двум характеристикам (кроме ХАР) согласно PHB 2014

🐛 Селект подкласса автоматически обновляется при изменении уровня

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v2.1.0"></a>
## v2.1.0 — 10 апреля 2026

✨ Мультиклассирование (PHB) — добавление второго класса при level-up с проверкой требований характеристик

✨ Таблица ячеек заклинаний для мультикласса (full/half/third caster) с автоматическим расчётом

✨ Подклассы получили механические фичи PHB — все 50+ подклассов с описаниями по уровням

✨ Отдельный экран выбора класса при повышении уровня для мультикласс-персонажей

✨ Дополнительные владения брони/оружия от мультикласса (PHB p.164)

• Карточка персонажа показывает мультикласс-строку: «Воин 5 / Плут 3»

• Фичи подклассов отображаются с золотистой подсветкой и бейджем

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/15235ba5...1b1f0d72) · 8 файлов, +1459 −228

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`0b9960b3`](https://github.com/D1MANYCH/dnd-app/commit/0b9960b3) feat: уникальные 3D-полиэдры и анимации для каждого типа кубика
- [`6d26b9f1`](https://github.com/D1MANYCH/dnd-app/commit/6d26b9f1) chore: bump SW cache v21 для обновления кубиков
- [`1b1f0d72`](https://github.com/D1MANYCH/dnd-app/commit/1b1f0d72) v2.1.0: Фаза 6 — мультиклассирование и фичи подклассов

**Файлы (8):**

- `data.js` +502 −0
- `app-hp.js` +357 −75
- `style.css` +262 −71
- `app-ui.js` +128 −58
- `app-core.js` +127 −1
- `app-combat.js` +59 −9
- `index.html` +22 −12
- `sw.js` +2 −2

</details>

<a id="v2.0.0"></a>
## v2.0.0 — 9 апреля 2026

✨ Преимущество/Помеха — попап выбора режима при бросках атаки, спасбросков и навыков

✨ Клик по бонусу спасброска/навыка — бросок d20 с выбором adv/dis

✨ Отображение двух кубиков при преимуществе/помехе (оставленный + зачёркнутый)

✨ Сопротивления, иммунитеты, уязвимости к 13 типам урона PHB

✨ Бой двумя оружиями — бонусная атака вторым лёгким оружием (PHB)

✨ Боевой стиль «Сражение двумя оружиями» — добавляет мод. к урону бонусной атаки

• 3D CSS кубик с вращением куба и динамической подсветкой граней

• Улучшенная анимация броска: 3D вращение, замедление, glow при приземлении

• Градиенты и блики на SVG кубиках для объёмного вида

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/902b2a65...15235ba5) · 9 файлов, +911 −130

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`7ea682f7`](https://github.com/D1MANYCH/dnd-app/commit/7ea682f7) fix: добавлен APP_CHANGELOG для v1.8.0 и v1.9.0
- [`15235ba5`](https://github.com/D1MANYCH/dnd-app/commit/15235ba5) v2.0.0: Фаза 5 — боевые броски, сопротивления, бой двумя оружиями

**Файлы (9):**

- `style.css` +276 −30
- `app-combat.js` +264 −2
- `app-inventory.js` +136 −30
- `app.js` +64 −32
- `app-ui.js` +66 −12
- `data.js` +57 −5
- `index.html` +39 −18
- `app-core.js` +8 −0
- `sw.js` +1 −1

</details>

<a id="v1.9.0"></a>
## v1.9.0 — 9 апреля 2026

✨ Подготовка заклинаний: Жрец/Друид (МУД+ур.), Паладин (ХАР+½ур.), Волшебник (ИНТ+ур.)

✨ Счётчик «Подготовлено: X/Y» в разделе «Мои заклинания»

✨ Кнопка подготовки на каждом заклинании 1+ уровня с лимитом

✨ Неподготовленные заклинания визуально приглушены; заговоры всегда доступны

✨ Ритуальное колдовство: таймер 10 мин для Волшебника, Жреца, Друида, Барда

✨ Колдун: бейдж «ПАКТ» на ячейках, восстановление после короткого отдыха

• Попап состояний: группировка с разделением на состояния, баффы, дебаффы

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/ec7051e3...902b2a65) · 9 файлов, +472 −124

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`26da09c8`](https://github.com/D1MANYCH/dnd-app/commit/26da09c8) fix: попап состояний и предыстория при загрузке
- [`5ccc71bf`](https://github.com/D1MANYCH/dnd-app/commit/5ccc71bf) v1.9.0: Колдун + ритуалы (ф.3) и подготовка заклинаний (ф.4)
- [`902b2a65`](https://github.com/D1MANYCH/dnd-app/commit/902b2a65) v1.9.0: обновление версии, SW кэш и changelog

**Файлы (9):**

- `style.css` +163 −9
- `app-spells.js` +124 −2
- `app.js` +58 −53
- `app-combat.js` +54 −53
- `data.js` +32 −6
- `app-core.js` +21 −0
- `README.md` +15 −0
- `index.html` +4 −0
- `sw.js` +1 −1

</details>

<a id="v1.8.0"></a>
## v1.8.0 — 5 апреля 2026

✨ Экспертиза — кнопка «E» рядом с навыком, удваивает бонус мастерства

✨ Мастер на все руки — Бард ур.2+ получает +½ бонуса к непрофильным навыкам

✨ Владение оружием — автоопределение по классу, метка «без влад.»

✨ Спасбросок концентрации — авторолл ТЕЛ при уроне (DC = max(10, урон/2))

✨ Предыстория — заполняет инструменты и языки + авто-применение при загрузке

✨ Истощение — блок с переключателем уровня 0–6, длинный отдых снижает на 1

🐛 Исправления PHB 2014: ячейки, классовые фичи

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/c69d3f57...ec7051e3) · 10 файлов, +1008 −149

<details><summary>Коммиты и файлы</summary>

**Коммиты (4):**

- [`827bd140`](https://github.com/D1MANYCH/dnd-app/commit/827bd140) Обновлена версия на v1.7.1 и кеш SW на v17
- [`95729efc`](https://github.com/D1MANYCH/dnd-app/commit/95729efc) Добавлен changelog для v1.7.1
- [`2d76da90`](https://github.com/D1MANYCH/dnd-app/commit/2d76da90) Улучшена система обновлений: версия на главной, модалы до/после обновления
- [`ec7051e3`](https://github.com/D1MANYCH/dnd-app/commit/ec7051e3) v1.8.0: экспертиза, концентрация, истощение, исправления PHB 2014

**Файлы (10):**

- `app.js` +382 −52
- `app-combat.js` +246 −36
- `style.css` +161 −6
- `data.js` +49 −34
- `app-ui.js` +64 −11
- `app-hp.js` +43 −3
- `app-core.js` +35 −0
- `app-inventory.js` +22 −2
- `index.html` +5 −4
- `sw.js` +1 −1

</details>

<a id="v1.7.1"></a>
## v1.7.1 — 2 апреля 2026

✨ Статус-бар: реорганизация панели — бейджи, переключатели и меню в одну строку на десктопе

✨ Статус-бар: состояния/эффекты вынесены в попап со счётчиком вместо тегов

✨ Статус-бар: Вдохновение и Концентрация — крупные кнопки-переключатели

✨ Шапка: баннер с мини-аватаром, именем и подстрокой (Класс · Раса)

• Кнопка «Назад» — компактная pill-кнопка со стрелкой

• Заголовки секций — золотая полоска слева для визуальной иерархии

• Карточки — gold glow эффект при наведении

🐛 Мобильная адаптация: бейджи на всю ширину, переключатели отдельной строкой

🐛 Header сбрасывается при возврате к списку персонажей

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/1beb5671...c69d3f57) · 8 файлов, +427 −172

<details><summary>Коммиты и файлы</summary>

**Коммиты (3):**

- [`d2dc98dc`](https://github.com/D1MANYCH/dnd-app/commit/d2dc98dc) Добавлен .gitignore, убран .vscode/launch.json из отслеживания
- [`e13eb115`](https://github.com/D1MANYCH/dnd-app/commit/e13eb115) Обновлён README: актуальная структура модулей, 712 заклинаний, v1.7.0
- [`c69d3f57`](https://github.com/D1MANYCH/dnd-app/commit/c69d3f57) v1.7.1: редизайн статус-бара и визуальные улучшения UI

**Файлы (8):**

- `style.css` +172 −44
- `app.js` +85 −28
- `README.md` +45 −41
- `app-combat.js` +60 −24
- `index.html` +33 −15
- `app-core.js` +25 −5
- `.vscode/launch.json` +0 −15
- `.gitignore` +7 −0

</details>

<a id="v1.7.0"></a>
## v1.7.0 — 1 апреля 2026

✨ Рефакторинг: app.js (5000+ строк) разделён на 7 модулей для удобства разработки

🐛 Кошельки: теперь обновляются мгновенно при изменении Силы (STR 8/12/16/18)

🐛 Уровень: добавлено ограничение 20 уровня по PHB 2014

🐛 Класс доспеха: исправлен крэш при расчёте КД

🐛 HP: исправлено отображение NaN при пустом максимуме ХП

🐛 Черты: исправлен крэш при выборе несуществующей черты

🐛 Заклинания: исправлен крэш при удалении заклинания из пустого списка

🐛 Сохранение: ошибки localStorage теперь показываются пользователю

• Стабильность: добавлены проверки безопасности в модалки, статус-бар и систему группы

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/982cd12d...1beb5671) · 20 файлов, +7512 −1329

<details><summary>Коммиты и файлы</summary>

**Коммиты (21):**

- [`f95c6a0c`](https://github.com/D1MANYCH/dnd-app/commit/f95c6a0c) PC style update
- [`c7d9ecf0`](https://github.com/D1MANYCH/dnd-app/commit/c7d9ecf0) Ver. 1.6.1
- [`f61a76cb`](https://github.com/D1MANYCH/dnd-app/commit/f61a76cb) Avatar
- [`7e766f25`](https://github.com/D1MANYCH/dnd-app/commit/7e766f25) Delete images.jpg
- [`0a9adf04`](https://github.com/D1MANYCH/dnd-app/commit/0a9adf04) Undo ver 2.0
- [`d85b5f12`](https://github.com/D1MANYCH/dnd-app/commit/d85b5f12) refactor: замена var на let/const для современного синтаксиса ES6+
- [`f5511bcf`](https://github.com/D1MANYCH/dnd-app/commit/f5511bcf) feat: debounce автосохранение в localStorage (300мс)
- [`eacbb79f`](https://github.com/D1MANYCH/dnd-app/commit/eacbb79f) Title: Release version 2.0.0 with modular architecture and performance optimizations
- [`a099726e`](https://github.com/D1MANYCH/dnd-app/commit/a099726e) Merge pull request #1 from D1MANYCH/bug-checking-for-files-764c9
- [`2b8174be`](https://github.com/D1MANYCH/dnd-app/commit/2b8174be) Merge pull request #2 from D1MANYCH/main
- [`ac0df0f1`](https://github.com/D1MANYCH/dnd-app/commit/ac0df0f1) feat: добавлены модуль состояния, конфиг Jest и автотесты (v2.0.0)
- [`69369e66`](https://github.com/D1MANYCH/dnd-app/commit/69369e66) fix: обновлена версия кэша SW для активации уведомления v2.0.0
- [`cb21b122`](https://github.com/D1MANYCH/dnd-app/commit/cb21b122) Fix: Исправлена синтаксическая ошибка в app.js и обновлена версия на 2.0
- [`2a69d928`](https://github.com/D1MANYCH/dnd-app/commit/2a69d928) Update version to v2.0.0 and cache to v21
- [`b310743a`](https://github.com/D1MANYCH/dnd-app/commit/b310743a) Update APP_VERSION to 2.0.0 and APP_VERSION_DATE to 2026-03-29
- [`1d8a0958`](https://github.com/D1MANYCH/dnd-app/commit/1d8a0958) Update CHANGELOG version 2.0.0 date to 2026-03-29
- [`7e8ea7a7`](https://github.com/D1MANYCH/dnd-app/commit/7e8ea7a7) Force cache update to v22 to load APP_VERSION 2.0.0
- [`b7f0b4bc`](https://github.com/D1MANYCH/dnd-app/commit/b7f0b4bc) Force cache invalidation: add cache-control meta tags and version params to JS files
- [`c28ee696`](https://github.com/D1MANYCH/dnd-app/commit/c28ee696) Merge branch 'main' of https://github.com/D1MANYCH/dnd-app
- [`f9aaf8f6`](https://github.com/D1MANYCH/dnd-app/commit/f9aaf8f6) Ver 1.6.1
- [`1beb5671`](https://github.com/D1MANYCH/dnd-app/commit/1beb5671) v1.7.0: рефакторинг + исправления багов

**Файлы (20):**

- `app.js` +1447 −1086
- `app-ui.js` +1258 −0
- `app-combat.js` +1078 −0
- `app-core.js` +752 −0
- `style.css` +591 −5
- `app-hp.js` +592 −0
- `app-inventory.js` +567 −0
- `app-party.js` +551 −0
- `app-spells.js` +284 −0
- `sw.js` +91 −85
- `index.html` +113 −18
- `state.js` +51 −51
- `CHANGELOG.md` +42 −42
- `data.js` +46 −11
- `app.test.js` +19 −19
- `jest.config.js` +10 −10
- `.vscode/launch.json` +15 −0
- `README.md` +4 −1
- `.gitignore` +1 −1
- `images.jpg` +0 −0

</details>

<a id="v1.6.1"></a>
## v1.6.1 — 25 марта 2026

✨ Статус-бар: индикатор 🔮 [заклинание] рядом с вдохновением при активной концентрации (пульсация, скрыт если нет концентрации)

✨ Детали концентрации: клик по индикатору открывает панель с названием, длительностью из базы и правилом снятия концентрации + кнопка «✕ Завершить»

• Логика концентрации: повторное нажатие на то же заклинание открывает детали; новое заклинание прерывает старое

🐛 Модалка деталей концентрации: исправлено открытие оверлея (используется класс active вместо снятия hidden)

🐛 UI: поднят z-index кнопки/индикатора в статус-баре, чтобы не перекрывалась другими элементами

🐛 endConcentration: поиск данных о заклинании учитывает также пользовательские заклинания (mySpells)

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v1.6.0"></a>
## v1.6.0 — Март 2026

✨ Навигация: центральная FAB-кнопка кубика в таббаре, боковое drawer-меню по свайпу влево или кнопке ☰

✨ Кнопки отдыха: ☕ Короткий и 🛏️ Долгий отдых перенесены в блок ХП на вкладке Лист

✨ Заклинания: карточки сворачиваются/разворачиваются тапом, мета-строка всегда видна

✨ Заклинания: новый дизайн блока характеристик — три кнопки ИНТ/МУД/ХАР вместо dropdown

✨ Ячейки заклинаний: компактные строки вместо сетки карточек, кнопка «Длинный отдых»

✨ Инвентарь: система слотов в стиле OSR (броня=3, оружие=1, зелье=½, свиток=1)

✨ Инвентарь: прогресс-бар загрузки, слоты зависят от СИЛ персонажа

✨ Инвентарь: карточки предметов со сворачиванием, кнопки скрыты внутри

✨ Инвентарь: мешочки для монет — до 4 штук по 500 монет, разблокируются по СИЛ 8/12/16/18

✨ Кошелёк: карточки монет с крупными цифрами, итог в ЗМ, модалка размена между монетами

✨ Справка: кнопка ? рядом с полями веса и слотов открывает таблицы D&D предметов

✨ Кубик: SVG-форма каждого типа кубика (d4=треугольник, d6=квадрат, d8=ромб и т.д.) с анимацией тряски

• Автозаполнение веса предмета по названию — словарь ~80 стандартных предметов D&D

• Форма предмета: кнопки быстрого количества ×1 ×5 ×10 ×20, поле кастомных слотов

🐛 Редактирование первого предмета (index 0) создавало новый вместо обновления

🐛 Вкладки Мир/Бой/Журнал были вне screen-character и оставались видны на главном экране

🐛 Свайп бокового меню не работал на главном экране без персонажа

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/dc3a042b...982cd12d) · 6 файлов, +14105 −2326

<details><summary>Коммиты и файлы</summary>

**Коммиты (2):**

- [`0236dac5`](https://github.com/D1MANYCH/dnd-app/commit/0236dac5) Ver. 1.6.0
- [`982cd12d`](https://github.com/D1MANYCH/dnd-app/commit/982cd12d) v1.6.0

**Файлы (6):**

- `spells.js` +11500 −1769
- `style.css` +1458 −276
- `app.js` +659 −93
- `index.html` +438 −173
- `data.js` +49 −14
- `sw.js` +1 −1

</details>

<a id="v1.5.2"></a>
## v1.5.2 — Март 2026

✨ База заклинаний расширена до 712 заклинаний — PHB 2014 и PHB 2024 полностью

✨ Фильтр классов работает корректно — каждое заклинание привязано к своим классам

• Поиск заклинаний: показывается счётчик результатов и подсказка при открытии

🐛 Исправлено отображение заклинаний в поиске

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v1.5.1"></a>
## v1.5.1 — Март 2026

✨ База заклинаний: 190 заклинаний встроены в приложение — заговоры и заклинания 1–9 уровней (PH14, PH24, XGE)

• Заклинания из базы доступны сразу без импорта — пользовательские добавления сохраняются отдельно

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/compare/272cbe23...dc3a042b) · 9 файлов, +4733 −1180

<details><summary>Коммиты и файлы</summary>

**Коммиты (7):**

- [`018d08d2`](https://github.com/D1MANYCH/dnd-app/commit/018d08d2) New lvlup
- [`4b44cbb3`](https://github.com/D1MANYCH/dnd-app/commit/4b44cbb3) Optimization
- [`b3b66077`](https://github.com/D1MANYCH/dnd-app/commit/b3b66077) Update Icon
- [`0b2d1cea`](https://github.com/D1MANYCH/dnd-app/commit/0b2d1cea) Update icon
- [`7659ba1b`](https://github.com/D1MANYCH/dnd-app/commit/7659ba1b) Debug
- [`65fbba41`](https://github.com/D1MANYCH/dnd-app/commit/65fbba41) Ver 1.5
- [`dc3a042b`](https://github.com/D1MANYCH/dnd-app/commit/dc3a042b) v1.5.1

**Файлы (9):**

- `spells.js` +2670 −0
- `app.js` +1102 −842
- `data.js` +400 −230
- `style.css` +355 −63
- `README.md` +159 −20
- `sw.js` +18 −13
- `index.html` +27 −2
- `icon-192.svg` +0 −8
- `manifest.json` +2 −2

</details>

<a id="v1.5.0"></a>
## v1.5.0 — Март 2026

✨ Обновления приложения: при выходе новой версии появляется экран с описанием изменений и кнопкой установки

✨ Уведомления: все системные сообщения показываются как всплывающие тосты вместо блокирующих окон

• Миграции данных: старые сохранения автоматически обновляются до новой структуры без потери персонажей

• Иконка приложения обновлена на детализированную версию с d20 и рунами

• История ХП теперь сохраняется между сессиями браузера

🐛 Сохранение при вводе текста оптимизировано — больше не тормозит при быстром печатании

🐛 Счётчик навыков теперь корректно работает при любом количестве навыков

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v1.4.0"></a>
## v1.4.0 — Март 2026

✨ Кидалка: кнопки Преимущество и Помеха (2к20, берёт выше/ниже)

✨ Кидалка: произвольная формула — 2к6+3, 4к4, 1к20-1 и любые комбинации

✨ Черты PHB: добавлены Вдохновляющий лидер, Лингвист, Дикий атакующий, Мастер магии

✨ Предыстории: добавлены Аколит, Артист, Матрос, Подмастерье, Преступник/Шпион

• Классовые умения: все 12 классов заполнены полностью по всем уровням 1–20

🐛 Короткий отдых: кости хитов теперь бросаются реально — виден каждый результат

🐛 Колдун: ячейки пакта корректно восстанавливаются на коротком отдыхе

🐛 Спасброски смерти сбрасываются автоматически при лечении из 0 ХП

🐛 АСИ с чертой: уровень теперь корректно помечается как использованный

• Условия и Временные эффекты полностью переработаны по Fantom Studio PH14

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v1.3.0"></a>
## v1.3.0 — Март 2026

✨ Прихвостни — фамильяры, скакуны, призванные существа с ХП и атаками

✨ Журнал персонажа — история сессий, уровней, событий с фильтрами

✨ АСИ с выбором черты — 32 черты PHB по Fantom Studio с авто-эффектами

✨ Версия приложения отображается на экране профилей

🐛 Исправлена кнопка АСИ — теперь корректно активируется при выборе стата или черты

🐛 Модалка прихвостня теперь открывается с любой вкладки

🔍 [Полный патч](https://github.com/D1MANYCH/dnd-app/commit/272cbe23) · 14 файлов, +18996 −8891

<details><summary>Коммиты и файлы</summary>

**Коммиты (52):**

- [`5e5a2f8b`](https://github.com/D1MANYCH/dnd-app/commit/5e5a2f8b) Add files via upload
- [`b9b91cf9`](https://github.com/D1MANYCH/dnd-app/commit/b9b91cf9) Delete README.md
- [`93929a43`](https://github.com/D1MANYCH/dnd-app/commit/93929a43) Delete app.js
- [`263d49ab`](https://github.com/D1MANYCH/dnd-app/commit/263d49ab) Delete data.js
- [`a768a5e3`](https://github.com/D1MANYCH/dnd-app/commit/a768a5e3) Delete files.zip
- [`545c955c`](https://github.com/D1MANYCH/dnd-app/commit/545c955c) Delete index.html
- [`2b3894c9`](https://github.com/D1MANYCH/dnd-app/commit/2b3894c9) Delete manifest.json
- [`85e14993`](https://github.com/D1MANYCH/dnd-app/commit/85e14993) Delete style.css
- [`e3764881`](https://github.com/D1MANYCH/dnd-app/commit/e3764881) Delete sw.js
- [`d39d2605`](https://github.com/D1MANYCH/dnd-app/commit/d39d2605) Delete dnd-app.zip
- [`7c071960`](https://github.com/D1MANYCH/dnd-app/commit/7c071960) Add files via upload
- [`c3ce73ba`](https://github.com/D1MANYCH/dnd-app/commit/c3ce73ba) Add icon-192.svg for application icon
- [`a2e86605`](https://github.com/D1MANYCH/dnd-app/commit/a2e86605) Update print statement from 'Hello' to 'Goodbye'
- [`5968a499`](https://github.com/D1MANYCH/dnd-app/commit/5968a499) Add files via upload
- [`045b3066`](https://github.com/D1MANYCH/dnd-app/commit/045b3066) fix: иконки PNG в manifest.json
- [`1f612990`](https://github.com/D1MANYCH/dnd-app/commit/1f612990) fix: обновить пути иконок на PNG в sw.js
- [`11ad8e03`](https://github.com/D1MANYCH/dnd-app/commit/11ad8e03) Delete icons/icon-192.svg
- [`3761017e`](https://github.com/D1MANYCH/dnd-app/commit/3761017e) Delete icons/icon-512.svg
- [`bfd494ff`](https://github.com/D1MANYCH/dnd-app/commit/bfd494ff) Update manifest.json
- [`cac050a4`](https://github.com/D1MANYCH/dnd-app/commit/cac050a4) Add icons and apple-touch-icon links to index.html
- [`8b017606`](https://github.com/D1MANYCH/dnd-app/commit/8b017606) Update CACHE_NAME to version 2
- [`7ac65dac`](https://github.com/D1MANYCH/dnd-app/commit/7ac65dac) Change apple-mobile-web-app-capable meta tag
- [`504578a8`](https://github.com/D1MANYCH/dnd-app/commit/504578a8) Update icon purposes in manifest.json
- [`2fb80389`](https://github.com/D1MANYCH/dnd-app/commit/2fb80389) Add screenshots to manifest.json
- [`3d0934c3`](https://github.com/D1MANYCH/dnd-app/commit/3d0934c3) Enhance character sheet with HP display and controls
- [`a730b5fc`](https://github.com/D1MANYCH/dnd-app/commit/a730b5fc) Update print statement from 'Hello' to 'Goodbye'
- [`642e2082`](https://github.com/D1MANYCH/dnd-app/commit/642e2082) Update fmt.Println message from 'Hello' to 'Goodbye'
- [`1174a361`](https://github.com/D1MANYCH/dnd-app/commit/1174a361) Update print statement from 'Hello' to 'Goodbye'
- [`e7559100`](https://github.com/D1MANYCH/dnd-app/commit/e7559100) Update service worker cache name to v3
- [`be50a52e`](https://github.com/D1MANYCH/dnd-app/commit/be50a52e) feat: add loadDeathSaves, updateHPDisplay, toggleDeathSave functions
- [`32b023e0`](https://github.com/D1MANYCH/dnd-app/commit/32b023e0) fix: sync death saves IDs and HP display with index.html
- [`bbdee501`](https://github.com/D1MANYCH/dnd-app/commit/bbdee501) fix: add openASIModal function
- [`49021146`](https://github.com/D1MANYCH/dnd-app/commit/49021146) fix: replace style.css with full version (40KB)
- [`de868ef5`](https://github.com/D1MANYCH/dnd-app/commit/de868ef5) Add mobile web app capability meta tag
- [`526e3e1d`](https://github.com/D1MANYCH/dnd-app/commit/526e3e1d) Update cache version and enhance fetch handling
- [`01afc7cb`](https://github.com/D1MANYCH/dnd-app/commit/01afc7cb) Улучшение HP блока и истории
- [`95bb2983`](https://github.com/D1MANYCH/dnd-app/commit/95bb2983) New icon
- [`d8539d6f`](https://github.com/D1MANYCH/dnd-app/commit/d8539d6f) Update sw
- [`7ef449c0`](https://github.com/D1MANYCH/dnd-app/commit/7ef449c0) Site Icon
- [`ff676f38`](https://github.com/D1MANYCH/dnd-app/commit/ff676f38) new update
- [`8e94b971`](https://github.com/D1MANYCH/dnd-app/commit/8e94b971) Delete README.md content
- [`6d861eec`](https://github.com/D1MANYCH/dnd-app/commit/6d861eec) Merge branch 'main' of https://github.com/D1MANYCH/dnd-app
- [`4ac806f7`](https://github.com/D1MANYCH/dnd-app/commit/4ac806f7) characters update
- [`a7212211`](https://github.com/D1MANYCH/dnd-app/commit/a7212211) characters update
- [`68306d08`](https://github.com/D1MANYCH/dnd-app/commit/68306d08) Style update
- [`8aa79d1e`](https://github.com/D1MANYCH/dnd-app/commit/8aa79d1e) Cache update
- [`59ac8218`](https://github.com/D1MANYCH/dnd-app/commit/59ac8218) Update Index
- [`40109c0b`](https://github.com/D1MANYCH/dnd-app/commit/40109c0b) Icon update
- [`cad340db`](https://github.com/D1MANYCH/dnd-app/commit/cad340db) New update
- [`05456d75`](https://github.com/D1MANYCH/dnd-app/commit/05456d75) Fight update
- [`0963022d`](https://github.com/D1MANYCH/dnd-app/commit/0963022d) Update list
- [`272cbe23`](https://github.com/D1MANYCH/dnd-app/commit/272cbe23) v1.3.0

**Файлы (14):**

- `app.js` +7474 −3629
- `style.css` +6558 −2849
- `index.html` +2399 −1051
- `data.js` +2195 −1120
- `README.md` +120 −119
- `sw.js` +141 −74
- `manifest.json` +85 −33
- `icons/icon-192.svg` +8 −8
- `icons/icon-512.svg` +8 −8
- `icon-192.svg` +8 −0
- `dnd-app.zip` +0 −0
- `files.zip` +0 −0
- `icons/icon-192.png` +0 −0
- `icons/icon-512.png` +0 −0

</details>

<a id="v1.2.0"></a>
## v1.2.0 — Март 2026

✨ Трекер классовых ресурсов — Ярость, Ки, Порыв, Наложение рук и др.

✨ Пассивные умения класса отображаются в листе персонажа

✨ Сброс ресурсов автоматически при коротком и длинном отдыхе

✨ Вкладка Журнал добавлена в навигацию

• Данные по Fantom Studio: расы, подрасы, бонусы характеристик

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v1.1.0"></a>
## v1.1.0 — Март 2026

✨ Выбор брони из списка с авто-расчётом КД по типу и ЛОВ

✨ Чекбокс Щит (+2 к КД)

✨ Ручной ввод максимума ХП + кнопка пересчёта по классу/уровню/ТЕЛ

✨ Авто-скорость при смене расы (25/30/35 фт)

✨ Авто-навыки при выборе предыстории

✨ Авто-спасброски и владения при смене класса

✨ Расовые бонусы отображаются плашкой под выбором расы

• Характеристики — компактная сетка 6 колонок, кнопки +/−

• Навыки — двухколоночный компактный список

• Спасброски, Навыки, Условия, Эффекты — аккордеоны (скрыты по умолчанию)

• Бонус мастерства вынесен в шапку секции характеристик

🐛 Смена класса теперь сбрасывает спасброски предыдущего класса

🐛 Хоббит и Полурослик объединены; добавлены все подрасы Fantom Studio

_Релизного коммита нет в истории репозитория — патч недоступен._

<a id="v1.0.0"></a>
## v1.0.0 — Февраль 2026

✨ Лист персонажа D&D 5e — характеристики, навыки, спасброски, КД

✨ Трекер ХП с историей урона и лечения, кости хитов, спасброски смерти

✨ Заклинания — ячейки, книга заклинаний, заклинательная характеристика

✨ Инвентарь с весом, монеты, разбивка по категориям

✨ Вкладка Мир — отряд, NPC, монстры с описаниями

✨ Трекер боя с инициативой, статусами и пипками урона

✨ Повышение уровня с авто-расчётом ХП и ячеек заклинаний

✨ Короткий и длинный отдых с восстановлением ресурсов

✨ Экспорт / импорт данных персонажей, резервные копии

✨ PWA — устанавливается на телефон, работает офлайн

✨ Переводы по Fantom Studio (русский язык)

_Релизного коммита нет в истории репозитория — патч недоступен._
