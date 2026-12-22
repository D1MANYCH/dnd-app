# Карта кода

Сгенерировано `node tools/gen-map.js` — руками не править, перегенерировать после
крупных правок `style.css`, `index.html` или добавления функций.

Как пользоваться: найти нужный диапазон здесь → `Read` с `offset`/`limit` по нему,
вместо чтения файла целиком или разведочных grep. Сам этот файл тоже читается
диапазонами — оглавление ниже указывает строки внутри map.md.

## Оглавление

| Раздел / файл | Строки в map.md |
|---|---|
| style.css — секции | 66–179 |
| index.html — блоки верхнего уровня (`#id:строки`) | 180–218 |
| Функции по файлам (`имя:строка`) | 219–328 |
|   rules.js | 221–223 |
|   app-asi.js | 224–226 |
|   app-backup.js | 227–229 |
|   app-builds.js | 230–232 |
|   app-cast-effects.js | 233–235 |
|   app-combat.js | 236–238 |
|   app-conditions.js | 239–241 |
|   app-core.js | 242–244 |
|   app-craft-env.js | 245–247 |
|   app-craft.js | 248–250 |
|   app-creator.js | 251–253 |
|   app-desktop.js | 254–256 |
|   app-dice.js | 257–259 |
|   app-help.js | 260–262 |
|   app-home.js | 263–265 |
|   app-hp.js | 266–268 |
|   app-inventory.js | 269–271 |
|   app-io.js | 272–274 |
|   app-log.js | 275–277 |
|   app-migrate.js | 278–280 |
|   app-notes.js | 281–283 |
|   app-party.js | 284–286 |
|   app-pdf.js | 287–289 |
|   app-proficiencies.js | 290–292 |
|   app-progress.js | 293–295 |
|   app-settings.js | 296–298 |
|   app-sheet2.js | 299–301 |
|   app-spells.js | 302–304 |
|   app-sync.js | 305–307 |
|   app-ui.js | 308–310 |
|   app-wiki.js | 311–313 |
|   app-wildshape.js | 314–316 |
|   bg-space.js | 317–319 |
|   dice-arena-bg.js | 320–322 |
|   history-stack.js | 323–325 |
|   icons.js | 326–328 |
| Данные — константы верхнего уровня (`имя:строка`) | 329–360 |
|   version.js | 331–333 |
|   data.js | 334–336 |
|   spells.js | 337–339 |
|   spell-effects.js | 340–342 |
|   start-equip-2014.js | 343–345 |
|   class-choices.js | 346–348 |
|   subclass-choices-data.js | 349–351 |
|   changelog-data.js | 352–354 |
|   crafting-data.js | 355–357 |
|   crafting-rules.js | 358–360 |


## style.css — секции

| Строки | Секция |
|---|---|
| 1–19 | style.css — Стили D&D 5e Character Sheet |
| 20–161 | Design tokens (R1) |
| 162–164 | Алиасы старых переменных (совместимость) |
| 165–175 | THEME-4: компонентные токены базового хрома |
| 176–182 | THEME-5: компонентные токены фичевых зон (партия B) |
| 183–254 | MENU-1: главный экран — плашка героя, меню приключения, слот под арт |
| 255–299 | UI-4. Плотность интерфейса (compact / standard / cozy) |
| 300–424 | UI-1. Светлая тема v3 — адаптив + атмосферный фон |
| 425–521 | UI-2. Пресеты акцента (8 цветов) |
| 522–673 | Override'ы для блоков с захардкоженным rgba(255,255,255,*) |
| 674–1031 | STYLE-8M-2: СТРАНИЦА-ЭКРАН. |
| 1032–1037 | R2. Базовые компоненты |
| 1038–1165 | UI-2. Кнопки v3 + анимации (общая секция, обе темы) |
| 1166–1311 | UI-3. Desktop/tablet layout (≥1024px) |
| 1312–1467 | UI5-4: ПК — многоколоночная раскладка листа |
| 1468–1568 | /R2 |
| 1569–1685 | ЗАКРЕПЛЁННАЯ ПАНЕЛЬ СТАТУСА (R5: компактная одна строка) |
| 1686–1908 | HEADER (R5: back + name + hamburger) |
| 1909–1972 | ФИЛЬТР-БАР (состояния и эффекты) |
| 1973–2035 | ВРЕМЕННЫЕ ЭФФЕКТЫ |
| 2036–2259 | УСЛОВИЯ |
| 2260–2387 | CLASS FEATURES |
| 2388–2427 | УБИРАЕМ СТРЕЛКИ |
| 2428–2534 | TAB NAV — 5 tabs + centered FAB dice |
| 2535–2643 | UX-5: лента последних бросков вне модалки |
| 2644–2779 | Плавающий чип активных эффектов заклинаний (char.activeSpellEffects). |
| 2780–2799 | HAMBURGER BUTTON |
| 2800–2842 | SIDE DRAWER |
| 2843–3191 | STYLE-8L: сайдбар в языке встречающего экрана |
| 3192–3239 | MENU-8/9: встречающий экран во всё окно. |
| 3240–3332 | MENU-2: плашка последнего героя. |
| 3333–3509 | MENU-3: меню приключения. |
| 3510–3579 | MENU-11: адаптив встречающего экрана, доступность, спокойное движение. |
| 3580–3580 | INVENTORY |
| 3581–3611 | INVENTORY — WEIGHT BAR |
| 3612–3634 | INVENTORY — BACKPACK HEADER |
| 3635–3675 | INVENTORY — FILTERS |
| 3676–3834 | INVENTORY — ITEM CARDS |
| 3835–4154 | COINS — BIG NUMBER CARD GRID |
| 4155–4450 | MODALS |
| 4451–4459 | DICE |
| 4460–4958 | v3.18: DICE MODAL — новый UX (header tools + 2-col body + popovers) |
| 4959–5680 | OTHER STYLES |
| 5681–5708 | HP DISPLAY BLOCK |
| 5709–5728 | MOBILE OPTIMIZATION |
| 5729–5863 | LEVEL UP (STYLE-8M-3: экран, а не модалка) |
| 5864–5894 | HP TOAST (snackbar) |
| 5895–5928 | HP HISTORY (STYLE-8M-4: экран, а не модалка) |
| 5929–5985 | Confirm Modal |
| 5986–6363 | ⚔️ ОТРЯД & БОЙ |
| 6364–6494 | RACIAL BONUS BAR |
| 6495–6629 | COMPACT STATS GRID |
| 6630–6633 | Режим «Классический»: регион эмулирует сетку 6/3, карточки — |
| 6634–6653 | UI-fix: телефон (≤767px) + вид 2024 — компактные карточки в 2 колонки. |
| 6654–6666 | COMPACT SKILLS |
| 6667–6693 | UI5-5: МОБИЛЬНЫЕ ТАЧ-ТАРГЕТЫ (≥44px) |
| 6694–6765 | ACCORDION |
| 6766–6772 | CLASS RESOURCES |
| 6773–6869 | ASI MODAL |
| 6870–7029 | APP VERSION |
| 7030–7039 | COMPANIONS |
| 7040–7089 | FEATS LIST IN ASI |
| 7090–7335 | PROFILES TABS (Чейнджлог) |
| 7336–7411 | TAKEN FEATS |
| 7412–7609 | SW UPDATE MODAL |
| 7610–7655 | УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ |
| 7656–7804 | INVENTORY SLOTS SYSTEM |
| 7805–8000 | HELP / ONBOARDING (HELP-1) — табовый help-центр. |
| 8001–8183 | HELP-3 — Приветствие первого запуска (#welcome-modal) |
| 8184–8333 | HELP-4 — Движок интерактивного тура (подсветка). |
| 8334–8403 | 3D DICE CUBE |
| 8404–8746 | FEAT-LOG: панель журнала сессии (выезжает справа) |
| 8747–8820 | DESKTOP LAYOUT — centered max-width |
| 8821–8845 | INSPIRATION |
| 8846–8885 | CONCENTRATION |
| 8886–9341 | WEAPON CARDS WITH ROLL BUTTONS |
| 9342–9416 | ПОПАП РЕЖИМА БРОСКА (Преимущество / Помеха) |
| 9417–9477 | СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ |
| 9478–9499 | БОЙ ДВУМЯ ОРУЖИЯМИ (Two-Weapon Fighting) |
| 9500–9612 | КЛАССОВЫЕ ВЫБОРЫ — карточки в asi-container |
| 9613–9640 | R6: Ассеты (декор) |
| 9641–10503 | 📝 Вкладка «Записи по персонажу» — фаза N2 |
| 10504–10579 | STYLE-4b: кнопки, которым ширину давал элементный button{width:100%}. |
| 10580–10588 | BUGFIX-6: мобильная вёрстка (≤540px) |
| 10589–10646 | UI-13: доступ к настройкам и усиление back-кнопки |
| 10647–10965 | UI-10. Skeleton-лоадеры + подсветка совпадений поиска |
| 10966–10992 | UI5-6: ПОЛИРОВКА — единый фокус клавиатуры + шевроны аккордеонов |
| 10993–11017 | Светлая тема: цветные акценты, подобранные под тёмный фон и |
| 11018–11100 | Дымка v5: чипы состояний, мини-индикаторы, SVG-иконки |
| 11101–12022 | STYLE-5: одна поверхность для всех карточек-контейнеров. |
| 12023–12069 | MOTION: переходы между экранами и под-меню встречающего экрана. |
| 12070–12081 | STYLE-8a2 · «Лист»: блок характеристик — реестр |
| 12082–12202 | DISC-1 · Ромб раскрытия |
| 12203–12551 | STYLE-8a2 · остальной «Лист» в языке встречающего экрана |
| 12552–12652 | LVL-2 · Экран «Развитие» (#screen-progress) |
| 12653–12765 | LVL-3 · Раздел «Класс и развитие» на листе и дубль ресурсов в «Бою» |
| 12766–12966 | STYLE-8b3: список «Мои заклинания» — рецепт «Сумки» + чип действия |
| 12967–12975 | STYLE-8b3-fix: срезанный ромб |
| 12976–13238 | STYLE-8b3b: два оставшихся блока «Магии» |
| 13239–13704 | STYLE-8d2 · Вкладка «Бой» в языке встречающего экрана |
| 13705–13715 | STYLE-8M-3: ОКНА-ЭКРАНЫ, ДОЗАХОД — «Повышение уровня», «Отдых», |
| 13716–15472 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |
| 15473–15718 | ГОТ-1: оформление «Готика» (проба) — всё под :root[data-got] (ключ dnd_got, атрибут data-got на <html>). |
| 15719–15921 | ГОТ-2: выбор персонажа — колода карт. Гравюры классов (assets/got/cls) |
| 15922–15997 | ГОТ-3: значки — гравюры (assets/got/ico, маски белого штриха). |
| 15998–16091 | ГОТ-4: комнаты разделов |
| 16092–16213 | ГОТ-6: хром и окна |
| 16214–16280 | ГОТ-8: правки хрома по арт-критику ГОТ-7 |
| 16281–16355 | ГОТ-9: свои картинки 16:9 для ПК (главная и комнаты, обе темы) |

## index.html — блоки верхнего уровня (`#id:строки`)

#bgGlass:94-96 #drawer-overlay:97-98 #side-drawer:99-137 #screen-settings:138-231 #header-autohide-row:232-240 #wake-lock-row:241-271 #edition-row:272-316 #install-row:317-327  
#welcome-modal:328-332 #welcome-step-1:333-351 #welcome-step-2:352-386 #header-avatar:387-392 #status-bar:393-396 #status-inspiration:397-397 #status-concentration:398-400 #status-ritual:401-403  
#status-conditions-btn:404-417 #screen-home:418-420 #home-art:421-448 #home-sub-new:449-504 #home-install:505-512 #home-hero:513-513 #home-hero-emblem:514-517 #home-hero-sub:518-518  
#home-hero-chips:519-529 #screen-characters:530-549 #char-select-bar:550-577 #char-hero:578-578 #char-hero-emblem:579-582 #char-hero-sub:583-583 #char-hero-chips:584-584 #char-hero-actions:585-593  
#screen-data:594-610 #backup-panel:611-615 #backup-list:616-617 #sync-row:618-618 #storage-status:619-631 #screen-about:632-635 #app-version-row:636-643 #ptab-info:644-651  
#app-links-row:652-655 #app-legal-note:656-661 #ptab-changelog:662-667 #changelog-list:668-674 #screen-character:675-675 #tab-sheet:676-681 #tab-progress:682-683 #pg-body:684-685  
#tab-spells:686-688 #spell-stat-card:689-710 #spell-mod-display:711-716 #spell-dc-display:717-722 #spell-attack-display:723-728 #spell-stats-by-class:729-740 #spell-slots-card:741-745 #spell-slots-visual:746-752  
#concentration-block:753-770 #rd-find-spl-wrap:771-771 #prep-counter:772-772 #my-spells-list:773-774 #rd-slot-strip:775-776 #tab-inventory:777-780 #rd-find-inv-wrap:781-797 #weight-fill:798-832  
#inventory-list:833-837 #inv-coins-card:838-842 #rd-exch:843-853 #inv-pouches:854-910 #tab-craft:911-912 #tab-notes:913-939 #notes-subtabs:940-941 #notes-main:942-943  
#taken-feats-section:944-948 #taken-feats-list:949-952 #tab-party:953-962 #my-char-card:963-976 #allies-list:977-991 #npcs-list:992-1007 #monsters-list:1008-1019 #companions-list-world:1020-1030  
#tab-battle:1031-1037 #companions-list-sheet:1038-1045 #weapons-list:1046-1048 #ws-card:1049-1051 #saved-roll-form:1052-1058 #saved-roll-err:1059-1060 #saved-rolls-list:1061-1064 #battle-res-card:1065-1066  
#battle-res-rows:1067-1068 #battle-setup-screen:1069-1079 #battle-setup-list:1080-1080 #battle-difficulty:1081-1084 #battle-tracker-screen:1085-1089 #battle-turn-info:1090-1095 #battle-repeat-strip:1096-1096 #battle-tracker-list:1097-1106  
#tab-rest:1107-1109 #rest-main-screen:1110-1111 #rest-card-short:1112-1114 #hit-dice-section:1115-1116 #hit-dice-controls-total:1117-1121 #hit-dice-by-size:1122-1127 #rest-card-long:1128-1130 #rest-food-section:1131-1141  
#rest-result-screen:1142-1144 #rest-result-details:1145-1154 #tab-journal:1155-1169 #journal-list:1170-1176 #screen-itemref:1177-1179 #item-ref-tabs:1180-1185 #item-ref-weight:1186-1224 #item-ref-slots:1225-1256  
#screen-dmref:1257-1259 #dm-ref-tabs:1260-1264 #dm-ref-ed:1265-1265 #dm-ref-cond:1266-1266 #dm-ref-combat:1267-1267 #dm-ref-world:1268-1272 #screen-wiki:1273-1283 #wiki-jumps:1284-1285  
#wiki-body:1286-1291 #screen-craft:1292-1294 #craft-root:1295-1299 #screen-wikiclass:1300-1304 #wikiclass-edition-row:1305-1309 #wikiclass-body:1310-1315 #screen-wikilore:1316-1320 #wikilore-edition-row:1321-1325  
#wikilore-body:1326-1331 #screen-help:1332-1353 #help-wiki-row:1354-1355 #help-about:1356-1379 #help-start:1380-1404 #help-sheet:1405-1428 #help-progress:1429-1474 #help-spells:1475-1491  
#help-inventory:1492-1504 #help-battle:1505-1529 #help-party:1530-1546 #help-notes:1547-1555 #help-journal:1556-1564 #help-planes:1565-1592 #help-dice:1593-1604 #help-edition2024:1605-1644  
#help-data:1645-1661 #help-marks:1662-1684 #conc-details-modal:1685-1695 #conc-detail-duration-row:1696-1703 #conc-detail-desc-row:1704-1713 #add-journal-modal:1714-1737 #add-npc-modal:1738-1767 #add-ally-modal:1768-1805  
#screen-monsters:1806-1818 #srd-monster-count:1819-1819 #srd-monster-results:1820-1824 #srd-npc-modal:1825-1834 #srd-npc-count:1835-1835 #srd-npc-results:1836-1843 #screen-monsterform:1844-1881 #monster-cr-note:1882-1884  
#monster-stats:1885-1886 #monster-saves:1887-1888 #monster-attacks:1889-1912 #screen-levelup:1913-1917 #lu-screen-multiclass:1918-1919 #lu-mc-current-classes:1920-1922 #lu-mc-new-class:1923-1927 #lu-mc-prereq-warn:1928-1928  
#lu-mc-subclass-row:1929-1937 #lu-screen-preview:1938-1970 #lu-slots-card:1971-1972 #lu-slots-info:1973-1976 #lu-build-hint:1977-1977 #lu-features-container:1978-1986 #lu-screen-choices:1987-1988 #lu-choices-body:1989-1995  
#lu-screen-result:1996-1997 #lu-result-title:1998-1998 #lu-result-body:1999-2005 #screen-wildshape:2006-2011 #ws-limits:2012-2012 #ws-results:2013-2017 #screen-conditions:2018-2021 #cond-active:2022-2022  
#cond-manage-screen:2023-2023 #cond-manage:2024-2029 #conditions-grid:2030-2037 #injuries-body:2038-2045 #effects-grid:2046-2053 #resistances-container:2054-2062 #screen-hphistory:2063-2065 #hp-history-list:2066-2071  
#asi-modal:2072-2076 #asi-build-hint:2077-2091 #asi-feat-list:2092-2092 #asi-stat-grid:2093-2093 #asi-preview:2094-2102 #class-choice-modal:2103-2118 #dice-modal:2119-2151 #dice-file-hint:2152-2152  
#dice3d-result:2153-2164 #dice-result-display:2165-2178 #dice-pick-hint:2179-2179 #dice-mode-segment:2180-2184 #dice-formula-panel:2185-2202 #dice-fan:2203-2211 #dice-popover-settings:2212-2270 #dice-popover-history:2271-2282  
#dice-history:2283-2291 #screen-spellsearch:2292-2294 #spell-feat-bar:2295-2310 #spell-ver-filter:2311-2317 #spell-class-filter:2318-2350 #class-filter-legend:2351-2352 #spell-search-count:2353-2355 #spell-search-results:2356-2359  
#cast-spell-modal:2360-2364 #cast-spell-options:2365-2367 #add-spell-modal:2368-2407 #new-spell-target-row:2408-2412 #new-spell-class-chips:2413-2459 #new-spell-mech-fields:2460-2464 #new-spell-mech-dmg-row:2465-2484 #new-spell-mech-half-row:2485-2487  
#new-spell-mech-mod-row:2488-2498 #subclass-modal:2499-2509 #subclass-target-row:2510-2511 #subclass-features:2512-2520 #item-modal:2521-2565 #item-armor-fields:2566-2584 #item-effects-rows:2585-2588 #new-item-target-row:2589-2595  
#coin-exchange-modal:2596-2634 #exch-preview:2635-2641 #screen-magiccatalog:2642-2669 #magic-catalog-count:2670-2670 #magic-catalog-list:2671-2674 #screen-gearcatalog:2675-2679 #gear-packs-list:2680-2693 #gear-catalog-count:2694-2694  
#gear-catalog-list:2695-2699 #weapon-modal:2700-2703 #weapon-picker-section:2704-2706 #weapon-filter-chips:2707-2716 #weapon-presets-list:2717-2717 #weapon-pick-bar:2718-2775 #new-weapon-target-row:2776-2782 #rd-quick-dock:2783-2783  
#character-tabs:2784-2802 #quick-roll-strip:2803-2808 #qrs-list:2809-2819 #active-effects-panel:2820-2824 #aef-list:2825-2831 #hp-toast-container:2832-2834 #add-companion-modal:2835-2851 #companion-familiar-row:2852-2872  
#mob-sheet:2873-2876 #mob-sheet-list:2877-2880 #confirm-modal:2881-2894 #avatar-modal:2895-2898 #avatar-modal-preview:2899-2926 #screen-builds:2927-2954 #bp-list:2955-2959 #screen-buildguide:2960-2962  
#bg-body:2963-2967 #screen-buildplan:2968-2970 #bp-plan-body:2971-2975 #screen-abilityinfo:2976-2978 #ai-body:2979-2983 #screen-abilgen:2984-2986 #ag-body:2987-2991 #screen-books:2992-2994  
#books-body:2995-2999 #screen-homebrew:3000-3002 #homebrew-body:3003-3007 #screen-mclayout:3008-3010 #ml-body:3011-3015 #screen-featureinfo:3016-3018 #fi-body:3019-3023 #screen-creator:3024-3026  
#cr-progress:3027-3027 #cr-body:3028-3037 #app-log-panel:3038-3057 #app-log-list:3058-3265 #notes-entry-modal:3266-3314  

## Функции по файлам (`имя:строка`)

**rules.js** (2178 строк, 153 функций)  
getProficiencyBonus:8 getMod:15 formatMod:16 calculateMaxHP:19 _hpClassEntries:28 rulesMaxHPBase:42 rulesHasClass:57 rulesHitDicePool:62 _hdSizesDesc:70 rulesHitDiceSpentBy:76 rulesHitDiceLabel:100 rulesPickHitDice:110 rulesClampHitDice:122 rulesRitualMinutes:134 rulesHitDieHeal:141 rulesSpendHitDice:147 charClassLevel:173 charHasClass:183 charClassLevelOr:193 charAsiSlots:202 charEpicSlots:217 charSubclassPending:235 charXpNext:248 rulesJackOfAllTrades:259 charClassSubclass:264 rulesHasFeat:273 rulesHasFightingStyle:278 rulesHasDraconicResilience:290 rulesHasDazzlingFootwork:295 rulesRemarkableAthlete:300 rulesUntrainedCheckBonus:306 rulesHasExpertise:313 getInitiativeMod:327 rulesAuraOfProtection:347 rulesClassSaveProf:357 rulesAttuneLimit:365 rulesSoulOfArtifice:371 rulesSaveBonus:376 rulesDivineSmiteFormula:386 rulesDivineStrikeDice:395 rulesHealBonus:410 rulesSkillBonus:416 rulesOrderSkillBonus:423 _rulesCheckBonus:430 rulesCustomSkill:439 rulesCustomSkillBonus:444 rulesPassivePerception:453 rulesSpellStats:457 rulesClassNames:474 rulesClassSpellListKey:478 rulesClassUnarmored:483 rulesHasPactCaster:489 rulesClassRitualCaster:495 _spellStatMod:499 rulesSpellStatsByClass:507 rulesWeaponMods:525 rulesMartialArtsDie:553 rulesActiveEffects:563 rulesWeaponIsThrowable:571 rulesWeaponIsRanged:576 rulesEffectDamageBonus:586 rulesEffectResists:601 rulesOffhandDamageMod:607 armorPenalties:616 rulesItemArmor:631 rulesArmorItem:643 rulesItemEffectActive:661 rulesItemEffects:666 rulesStat:702 rulesStatMod:710 _injuryEffectClean:717 injuriesClean:732 rulesInjuries:748 rulesInjuryEffects:750 _rulesItemAcInto:762 rulesAC:768 rulesACParts:948 charCasterLevel:978 classSpellSlotRow:1022 getMulticlassSpellSlots:1035 rulesApplyFeatureStats:1076 rulesRestoreLevelFields:1093 rulesApplySpellSlots:1112 resolvePactSlots:1136 restoreItemCharges:1146 rulesHitDieSides:1163 rulesShortRest:1169 rulesLongRestBlockReason:1204 rulesLongRest:1217 rulesExhaustionLevel:1289 rulesEffectiveHpMax:1295 _dsReset:1302 _dsCount:1303 _dsFill:1304 _condAdd:1305 _condRemove:1306 rulesIsDead:1308 rulesInjuryHpDead:1313 rulesIsStable:1317 rulesRegainFromZero:1322 rulesSetHp:1328 rulesDamageAfterDefenses:1340 rulesApplyDamage:1352 rulesDeathSaveBlockReason:1389 rulesDeathSave:1396 rulesConditionRollMods:1416 rulesSpeedBonus:1450 rulesEffectiveSpeed:1463 rulesArmorStealthDisadv:1490 rulesFeatPrereqMissing:1499 rulesFeatStatChoice:1526 rulesFeatStatOptions:1534 rulesFeatSlotCount:1547 rulesFeatSpellFits:1552 rulesFeatSpellCandidates:1563 rulesFeatSpellLabel:1567 rulesFeatSpellProgress:1572 rulesFeatClassOptions:1597 rulesFeatFreeResId:1610 rulesResetFeatFree:1613 concSaveParams:1624 rulesCrToXp:1667 rulesCrToProf:1673 rulesCrValue:1680 rulesWildShapeLimits:1691 rulesPolymorphLimits:1715 rulesCombatWildShapeHeal:1720 rulesBeastAllowed:1725 rulesFormStart:1732 rulesFormOwnHp:1746 rulesFormDamage:1751 rulesFormHeal:1766 rulesEncounterMultiplier:1773 rulesEncounterDifficulty:1782 rulesClassLangChoice:1808 getCharClassPairs:1813 charEditionMismatch:1827 findLangInCatalog:1835 ensureLanguagesArray:1847 recalcLanguagesFromSources:1863 add:1868 findToolInCatalog:1915 ensureToolsArray:1927 getBackgroundDef:1948 validateBgStatChoice:1984 parseBackgroundToolEntry:2004 recalcToolsFromSources:2019 add:2024 ensureArmorWeaponFields:2089 recalcArmorWeaponFromSources:2102 addArmor:2108 addWeapon:2109 addSpec:2158

**app-asi.js** (926 строк, 42 функций)  
asiMarkUsed:18 openASIModalForLevel:29 openExtraFeatModal:36 openASIModal:47 closeASIModal:104 buildASIStatGrid:116 getASIMode:137 toggleASIStat:142 updateASIPreview:173 getFeatDef:244 _featPickerList:262 buildFeatList:277 filterFeatList:312 _asiFeatPreview:329 _asiFeatBlocked:353 _featStatPickHtml:366 _asiFeatReady:379 selectFeatStat:383 selectFeat:388 _asiShowStatModes:402 _statGain:413 applyASI:419 renderTakenFeats:581 removeFeat:641 featSkillPick:671 _agBonus:705 _agPbSpent:716 _agBase:722 _agReady:730 _agInit:735 agSetMode:752 agOwn:758 agPb:770 _agSwap:780 agStd:787 agPick:793 agRoll:799 _agCtl:812 owner:826 _agRender:841 agApply:901 _agCommit:909

**app-backup.js** (225 строк, 10 функций)  
_backupLog:28 _backupOpenDb:32 listBackupSnapshots:48 createBackupSnapshot:68 initAutoBackup:111 restoreBackupSnapshot:127 createBackupNow:158 _backupFmtDate:171 toggleBackupPanel:177 renderBackupList:189

**app-builds.js** (1746 строк, 48 функций)  
_withBuilds:7 openBuildPicker:17 setBuildEdition:45 bpRoleLabel:53 renderBuildPicker:61 openBuildBadgeMenu:139 unlinkBuild:145 _setCharBuildId:155 _stemSet:171 _matchByStems:177 _weaponMatchNames:185 _findWeapon:188 _findArmorPreset:213 placeStartingItem:230 confirmApplyBuild:356 applyBuild:366 _applyBuildCore:389 _pick:893 _finishBuildSheet:998 _glossNorm:1018 _reEscape:1019 _glossEd:1020 _glossBuild:1021 ingest:1023 _glossIndex:1045 glossarizeHtml:1053 _glossPopoverEl:1067 hideGlossPopover:1079 showGlossPopover:1084 _glossBindOnce:1106 openBuildGuide:1137 gx:1160 _list:1161 getBuildLevelRec:1226 getBuildRecChoiceOption:1235 getBuildRecChoiceIds:1243 getBuildRecFeat:1248 getBuildRecAsi:1258 getBuildRecSubclass:1265 parseAsiFromHeadline:1273 _buildFeatNameMap:1287 parseFeatFromHeadline:1329 parseSpellsFromHeadline:1346 getBuildRecSpellObjs:1592 openBuildPlan:1612 _cpSubclassOf:1665 _cpClassSwitch:1676 openClassPlan:1691

**app-cast-effects.js** (352 строк, 16 функций)  
_revertCastInstanceBody:11 removeCastEffectsForSpell:31 clearAllCastEffects:76 expireCastEffectsByUnits:97 setConcentration:115 openConcDetails:149 closeConcDetails:175 endConcentration:183 updateConcentrationDisplay:196 _aefRemainingLabel:236 _aefRowHtml:251 renderActiveEffectsFab:265 toggleActiveEffectsPanel:285 _aefBindOutside:304 advanceActiveEffects:324 removeActiveEffect:336

**app-combat.js** (2702 строк, 152 функций)  
showRollModePopup:10 rollHintText:39 rollD20WithMode:52 formatRollMode:67 formatRollModeLabel:82 showDualDice:89 formatDiceInfoStr:107 rollSavingThrow:120 rollAbilityCheck:134 rollInitiative:148 rollSkillCheck:159 autoSelectProficiencies:173 toggleExpertise:212 renderCustomSkills:233 _customSkillAt:236 toggleCustomSkill:240 rollCustomSkill:249 updateClassFeatures:258 calculateAC:272 toggleInspiration:294 updateStatusCounter:307 updateStatusBar:320 updateInspirationLabels:359 adjustCoin:371 _coinOf:384 renderCoinMob:388 openCoinSheet:398 setCoinFromSheet:408 updateCoinTotal:413 openCoinExchange:425 closeCoinExchange:430 previewExchange:434 coinExchangeCalc:462 confirmExchange:467 featHpPerLevel:490 featHpFlat:499 recalculateHP:508 setCharField:573 onClassPick:585 onSubclassPick:593 onRacePick:599 onBackgroundPick:603 subclassOpen:609 _dropForeignSubclass:615 _saveProf:622 updateChar:624 toggleProficiency:673 calcStats:696 setSpellStat:728 calcSpellStats:739 _toggleNonCasterCards:794 showSpellCasterCards:805 onRaceChange:813 openMobSheet:923 closeMobSheet:930 mobSheetActs:932 _packRaceOptions:940 _speciesEffective:953 _speciesChoiceOptions:968 toggleSpeciesChoice:975 syncSpeciesSpells:989 rollRandomName:1035 pick:1042 build:1043 _raceSkillAllowance:1058 _raceFlexCount:1068 _raceFlexFits:1074 _raceFlexApply:1081 _setExtrasHtml:1091 panelNode:1101 renderRaceExtras:1102 toggleHalfElfStat:1272 toggleRaceFlexStat:1296 setRaceVariableTrait:1324 _raceSkillSet:1340 _pickHide:1354 _pickExpandBtn:1358 pickExpand:1361 raceLangGoto:1368 toggleRaceSkill:1376 _classSkillList:1404 _skillsFromOtherSources:1417 _skillsByName:1427 _pickCustomSkills:1434 _skillNameBySi:1438 _skillHas:1444 _skillTakenElsewhere:1454 _classSkillHeld:1469 _classSkillSync:1475 renderClassSkills:1506 toggleClassSkill:1552 openRaceFeatModal:1579 removeRaceFeat:1599 _cwEditionBusy:1633 setDraftEdition:1638 basicMissing:1649 lockBasicInfo:1669 unlockBasicInfo:1688 isSheetLocked:1716 settleSheetLock:1722 sheetLockGuard:1726 applySheetLockUI:1732 _creationTodo:1747 add:1751 src:1752 sheetTodo:1857 scheduleCreationTodo:1862 creationTodoGo:1871 _creationUiReset:1880 _isMobSheet:1881 openAcSheet:1882 onBackgroundChange:1893 _bgSkillsOf:1935 _bgUncheckOld:1942 _bgCheckSkills:1950 backgroundFeatureHtml:1958 _bgStatShort:1991 _bgRevertStatChoice:1994 _bgAppliedStat:2005 _bgApplyStat:2010 setBgStatMode:2020 toggleBgStat:2032 _bgAfterStats:2053 _bgRevertFeatEffects:2064 syncOriginFeat:2089 toggleBgCustom:2125 _toggleBgCustom14:2160 toggleBgSkillPick:2203 _renderBgCustom14:2227 giveBackgroundEquipment:2264 renderBackgroundExtras:2309 _armorValue:2416 _armorSet:2420 _armorInvOptions:2434 onArmorPick:2447 onShieldPick:2461 onArmorChange:2479 onManualAC:2507 setManualAC:2516 _armorAutoValue:2524 restoreAutoAC:2535 onManualMaxHP:2545 calcCoinWeight:2566 getActiveConditionsForRender:2575 toggleConditionsPopup:2604 openConditionsPopup:2609 closeConditionsPopup:2625 renderConditionsPopup:2629 _renderCondActive:2639 addGroup:2676 row:2683 fxRow:2694

**app-conditions.js** (738 строк, 47 функций)  
renderResistances:9 addResistance:58 removeResistance:82 applyDamageResistance:91 conditionShortName:98 _condMatches:121 setConditionsSearch:126 toggleConditionsActiveOnly:127 _condSortSet:135 renderConditionsGrid:138 toggleConditionDesc:192 toggleEffectDesc:200 initConditions:207 getExhaustionLevel:239 adjustExhaustion:246 updateExhaustionDisplay:272 toggleCondition:293 updateConditionsCount:321 loadConditions:330 refreshSaveBonuses:340 _fxMatches:356 setEffectsSearch:361 setEffectsType:362 toggleEffectsActiveOnly:370 renderEffectsGrid:376 initEffects:460 toggleEffect:480 updateEffectsCount:512 loadEffects:521 injuryEffectLabel:530 _injuryTable:538 _injuryTables:540 _injuryTableBy:548 _injuryRowFor:552 _injuryFormHtml:556 renderInjuries:578 _injuriesChanged:609 injuryAdd:618 injuryAddFromTable:628 injuryRollTable:636 injuryAddPick:646 injuryFormTarget:652 injuryFormToggle:656 _injuryFormEffect:663 injuryFormSave:673 injuryRemove:718 injuryDay:727

**app-core.js** (1963 строк, 105 функций)  
$:8 fmtNum:10 getCurrentChar:15 openModal:17 _syncModalOpenFlag:26 closeModal:35 debounce:52 localDateStamp:75 migrateToMulticlass:86 syncClassFields:100 isMulticlass:108 getClassLabel:113 getClassLine:122 checkMulticlassPrereqs:132 check:135 autoFillItemWeight:179 setItemQty:196 _openFromLaunchParams:277 _craftPlural:289 renderCraftHub:290 openCraftScreen:307 _blockSaving:320 _unblockAfterRestore:335 _loadCharsSafe:345 _onStorageChange:360 _charOpenedMap:378 _markCharOpened:381 _charSeenAt:387 _stampCurrentCharUpdated:392 saveToLocal:407 initPersistentStorage:433 _formatStorageBytes:454 updateStorageStatus:462 currentScreenName:524 screenBack:530 _modalVisible:549 _closeOpenModals:552 headerBack:562 _rdScreenOpen:590 _rdWatchClose:595 initRdScreens:608 _screenMotionOk:656 _screenEnter:662 _purgeDraftChars:673 showScreen:686 updateHeaderTitle:797 syncDrawerHeader:851 switchTab:863 _rdSheetView:905 openDrawer:910 closeDrawer:922 showCharacterNav:934 hideCharacterNav:942 isInteractive:962 currentActiveTab:985 scrolledDown:1050 closeAction:1057 reset:1064 end:1097 createNewCharacter:1117 getClassColor:1140 getClassIcon:1156 gotArtStyle:1164 gotClassArtHtml:1167 getAbilityIcon:1174 getConditionIcon:1189 getConditionChipIcon:1213 getSpellClassIcon:1231 getSchoolSlug:1249 getSchoolIcon:1253 stripLeadingEmoji:1266 formatTimeAgo:1270 setCharSort:1284 setCharSearch:1291 duplicateCharacter:1295 exportOneCharacter:1307 toggleCharSelectMode:1319 _charSelectedList:1328 _updateCharSelectBar:1331 toggleCharSelected:1348 charSelectAll:1352 _charSelectEmptyToast:1357 exportSelectedCharacters:1360 duplicateSelectedCharacters:1367 deleteSelectedCharacters:1382 updateCharCounter:1400 onDragStart:1417 onDragOver:1418 onDrop:1419 renderCharacterList:1430 renderCharPlate:1529 deleteCharacter:1595 showConfirmModal:1609 safeSet:1663 safeSetChecked:1667 loadCharacter:1676 showToast:1800 showFieldError:1820 clearFieldError:1842 toastAddAction:1852 emptyStateHtml:1870 openHPHistory:1881 closeHPHistory:1909 updateVersionBlock:1914 forceAppUpdate:1945

**app-craft-env.js** (822 строк, 120 функций)  
$:12 SV:13 ED:14 day:15 pl:16 trH:17 rests:18 sg:19 encOff:20 E:21 pt:35 empty:36 restLeft:37 pcOf:40 chk:45 dcOf:51 dcWhy:52 chance:53 risk:55 crn:61 img:64 herb:69 trail:74 head:100 grows:104 place:109 sum:123 gotHtml:128 gotTxt:131 cardTxt:132 pick:143 known:150 lootHint:151 lootCh:155 fightHtml:156 cutHtml:163 take:167 toBattle:177 toTracker:186 runHtml:191 road:216 roadSet:235 longRest:242 lineOf:249 start:257 go:264 leave:276 finish:280 M:293 money:299 igAll:300 rar:301 price:302 hd:303 buySum:304 stock:305 item:306 purse:307 setCoins:308 pay:314 gain:315 hagB:323 bagN:329 about:330 waitTxt:336 mkTile:337 tiles:342 seen:346 hagTxt:352 mkBar:353 mkRoll:361 mkTown:369 bar:381 mkBuyBar:386 focusQ:399 mkBuy:400 mkPick:412 sellSum:420 sells:421 mkSellTile:422 mkSell:427 mkSellBar:432 mkDoSell:440 knows:454 orderable:455 dep:456 mkOrd:457 mkOrdBar:469 mkOrdAct:474 mkClick:497 townSet:509 markup:517 seg:527 render:530 inert:563 home:567 open:568 close:580 act:586 FT:614 shown:615 fr:616 restLose:618 dn:622 frLim:623 stTxt:624 nextTxt:632 daysTxt:638 secOf:643 pass:644 tile:652 bagRender:659 sheetBody:672 sheetAct:694 openSheet:710 closeSheet:711 bagOpen:718 bagClose:728 bagMarkup:734 bagBind:745

**app-craft.js** (2549 строк, 266 функций)  
anDef:17 anLoad:18 dpr:25 anT:26 K:62 fmt:63 gp:64 plural:65 rgbOf:66 rgba:67 mixc:68 ease:69 back:70 now:71 rad:72 same:73 defaults:76 loadSV:80 svFor:110 saveSV:125 batchMax:134 batchN:135 isH:136 FT:137 eqNow:138 TU:152 UP:153 HP:154 known:162 learned:163 thinSet:164 recJ:165 parOf:166 catHas:167 curCh:169 condsOf:170 lockWhy:172 bookPlan:178 daysTxt:179 costLine:180 ageList:185 ageLine:189 setCoins:196 payBook:202 ownAt:216 hintCap:217 setEd:219 setLevel:220 seeSet:229 hzSee:235 markSeen:236 hzEff:239 hzText:249 ingLine:253 lineEff:254 qLow:260 forecast:261 statusText:271 cellText:287 btn:305 chk:308 markup:309 seg:336 stOf:350 catSec:351 byOrd:352 igImg:356 catImg:362 renderShelf:363 pickIng:380 hexAt:388 edge:393 dpath:398 star:399 tlabel:404 arcText:408 rock:417 poly:432 dot:438 crossMark:439 setCam:445 camTarget:455 geo:460 unitToHex:464 fit:470 paintRim:478 ringMarks:505 paintMap:525 fogCells:555 paintFog:565 drawTex:584 tween:590 wait:602 ripple:603 burst:604 swirl:608 dropIn:613 walkCells:622 bumpFx:636 resetAll:645 eqOk:660 canUse:667 doDrop:674 doStir:699 doWater:710 doStill:721 doSettle:732 settleAt:738 afterAct:746 hzLog:751 hazStep:753 hzToSheet:782 repairKit:790 renderHz:802 pourCtx:815 pourCalc:816 doPour:838 finishSpoiled:847 hzSum:853 payAndGive:860 giveInv:861 refund:875 showResult:881 nbCap:916 nbUsed:917 nbLeft:918 bookEd:919 nbStack:921 nbParse:926 nbPast:933 nbStrip:940 nbFill:945 nbAdd:964 nbTo:965 nbScroll:966 nbCards:967 nbAhead:990 nbWarn:1011 nbRender:1017 nbBtn:1046 nbInert:1052 nbOpen:1056 nbClose:1065 nbIdle:1071 nbGo:1072 nbInit:1108 d20:1154 kitBonus:1155 chips:1156 potById:1157 bagEd:1158 guessText:1159 bookNote:1161 learn:1170 bagPut:1180 probesTxt:1185 dosesOf:1186 identAfterPour:1188 renderProbes:1200 openSheet:1206 closeSheet:1212 say:1217 takeRow:1219 renderSheet:1225 sheetAct:1253 identInit:1280 igS:1297 igEasy:1305 potKn:1306 igCat:1307 igCatKn:1308 kF:1309 kP:1310 igMark:1311 igZ:1312 igSteps:1318 igScan:1320 esc:1337 qDia:1338 bkPots:1339 bkCard:1353 bkCost:1362 autoBtn:1368 bkSay:1376 brewAuto:1377 knTer:1409 mkG:1412 knWhere:1413 knPic:1421 knTile:1422 knList:1423 knMap:1443 knMove:1453 knFresh:1458 knPage:1462 bkRender:1477 bkInert:1485 bkFocus:1489 navMark:1492 subClose:1501 bkOpen:1507 bkClose:1516 knBack:1521 bkInit:1522 update:1555 fillRc:1584 rcEsc:1596 rcRow:1597 rcOpen:1602 rcClose:1612 rcInit:1613 fitRc:1623 syncSettings:1630 batchSeg:1636 sgn:1642 bindSettings:1643 liquidFx:1674 shader:1767 glWatch:1775 glOk:1779 liquidGL:1803 fireOk:1840 fireFx:1860 lockFx:1894 targetsFx:1899 hazardFx:1910 zoneFx:1926 trailFx:1943 hintFx:1950 ripplesFx:1964 markerFx:1981 pickFx:1995 txtFx:2000 fallFx:2004 kbInit:2018 kbPath:2022 kbColor:2027 flaskFx:2042 particlesFx:2087 frame:2102 startLoop:2137 cellInfo:2140 bindCanvas:2147 mqOn:2172 bindLayout:2173 bindActions:2190 stDiffNow:2221 stHzNow:2222 stTake:2224 stBrew:2232 stPot:2233 stMarkup:2239 stRender:2259 stInert:2282 stOpen:2286 stClose:2293 bookNeed:2300 stBookUpd:2305 bookPour:2322 stWorld:2344 stDraw:2359 stInit:2400 build:2430 bindChar:2465 warmPics:2480 putInv:2522

**app-creator.js** (1577 строк, 159 функций)  
_crChar:31 _crVisible:35 _crStepAt:41 _crStepIndex:45 _crFrozen:48 _crReach:51 openCharOrCreator:65 editInCreator:71 creatorEditLeave:93 _crEditSettle:109 openCreator:124 creatorRender:134 creatorSteps:163 creatorRefresh:174 _crSyncNext:178 creatorHostsPanels:192 creatorSpellRoom:197 _crLockIndex:207 _crRenderFrozen:212 _crGo:218 creatorNext:232 creatorPrev:239 creatorExit:242 _crLeaveToSheet:245 _crRenderHosted:261 _crSetField:266 _crValidBase:273 _crSeg:278 _crRenderBase:291 _crNameField:304 _crGenderField:311 _crAvatarRow:314 _crBookCodes:322 _crBooksText:329 _crBooksOpen:334 _crBooksRow:335 creatorBooks:341 creatorToggleBook:350 creatorSetEdition:364 creatorSetName:371 creatorRollName:378 creatorSetGender:386 creatorSetLevel:391 _crCard:405 _crRaceOptions:421 _crClassOptions:439 _crSubclassOptions:444 _crBgOptions:448 _crArmorList:455 _crRaceData:468 _crSpeciesSingles:473 _crValidRace:477 _crRaceMeta:484 _crRaceDesc:498 _crRenderRaceList:504 _crRenderRace:526 creatorRaceSearch:560 creatorPickRace:567 creatorPickSpeciesOpt:574 _crClassMeta:598 _crSubclassOpen:609 _crValidClass:613 _crBuildsFor:619 _crMcRow:627 _crRenderClass:631 creatorPickClass:685 creatorPickSubclass:695 creatorPickBuild:702 _crBgDef:711 _crFeatName:715 _crValidBg:720 _crBgMeta:729 _crRenderBg:741 _crRenderBgStats:763 _crChip:800 creatorPickBg:804 creatorBgStatMode:811 creatorBgStat:812 creatorBgCustomStat:813 creatorBgCustomFeat:814 _crRenderAbil:822 _crAfterAbil:827 _crValidAbil:833 _crLeaveAbil:837 _crHostedOn:865 _crTodo:868 _crValidChoices:872 _crRenderChoices:874 _crHostSlots:879 _crAfterChoices:885 _crMountStep:890 _crMount:906 _crUnmountPanels:917 creatorChoicesSync:930 _crTodoGo:945 _crGoTo:949 _crRenderMastery:959 creatorToggleMastery:971 _crRenderClassChoices:984 _crTargetLevel:1002 _crLevelPending:1004 _crValidLevels:1008 _crRenderLevels:1012 _crAfterLevels:1020 creatorLevelsSync:1036 creatorHpMode:1054 creatorLevelUp:1056 _crRollLevelHp:1069 _crSpellRows:1085 _crSpellRow:1103 _crValidSpells:1107 _crListRoom:1112 _crBuildSpells:1122 push:1126 _crHasSpell:1136 _crRenderSpells:1140 _crRenderMySpells:1168 creatorRemoveSpell:1190 creatorOpenSpells:1199 creatorToggleSpellPrep:1203 creatorAddBuildSpells:1213 _crGearTodo:1239 _crValidGear:1243 _crRenderGear:1245 creatorGearSync:1251 _crBgEquip24:1265 _crNumField:1279 _crHpNote:1286 _crTuneSync:1292 _crRenderTune:1302 _crSpellTune:1335 _crSlotField:1347 _crSlotCaps:1353 _crSlotsAuto:1358 _crAfterTune:1364 _crArmorOptions:1370 _crSkillRows:1380 creatorSetHpMax:1389 creatorResetHpMax:1393 creatorSetSpeed:1395 creatorSetSize:1400 creatorSetArmor:1402 creatorSetShield:1403 creatorSetAc:1404 creatorSetSpellStat:1409 creatorSetSlots:1415 creatorResetSlots:1431 creatorToggleSave:1440 creatorToggleSkill:1445 creatorToggleExpert:1451 _crRenderPersona:1465 creatorSetAlign:1482 creatorSetDeity:1489 creatorPersonaGen:1491 creatorPersonaVariant:1498 put:1507 _crRenderSummary:1520 _crSummaryTodo:1546 _crGoStep:1557

**app-desktop.js** (517 строк, 15 функций)  
syncFromStatusBar:142 syncStrip:201 setRailOpen:212 syncRdToggles:219 _esc:239 _stripEmoji:245 _condIcon:249 setRowExpanded:255 collapseRow:261 renderRrConditions:263 renderRailSlots:309 renderRailConc:351 updateRailHpRow:365 rrApplyHP:380 init:392

**app-dice.js** (1764 строк, 90 функций)  
openDiceModal:6 _prewarmDiceBox:60 openDiceModalForRoll:75 closeDiceModal:82 _diceModalActive:98 showDiceRollOverlay:104 hideDiceRollOverlay:118 toggleDicePopover:126 closeDicePopovers:149 clearDiceHistory:159 _diceHistoryRefresh:175 resetDiceResult:181 _updateDiceHistoryBadge:193 rollCustomFormulaFromMain:206 diceInsertToken:210 diceFormulaBackspace:216 setDiceMode:235 rollDiceWithSelectedMode:242 rollDice:246 _quickRollCompute:341 _quickRollModStr:360 _emitDiceRolled:366 _setDiceSettled:374 _setSettledDice:384 _quickRollRecord:401 _quickRollInfoText:408 _quickRollToastText:415 _rollSrc:433 quickRoll:440 renderQuickRollStrip:501 updateQuickRollStripVisibility:524 dismissQuickRollStrip:540 openDiceRollHistory:545 drawDiceSVG:558 _waitDiceBoxModule:577 _diceLsGet:597 _getAccentColor:605 _getDiceTheme:628 _diceGotDefault:636 _getDiceThemeColor:641 setDiceTheme:645 _syncDiceThemeButtons:651 _getDiceSound:666 setDiceSound:670 _syncDiceSoundButtons:675 _diceSoundKind:683 playDiceSound:689 _getDiceBg:702 setDiceBg:709 _syncDiceBgButtons:715 _diceDbg:725 _fitDiceCanvas:732 _initDiceBox:741 _diceFaceValue:825 animateDice3d:847 animateDice2d:1040 buildDie:1066 tick:1134 _applyDiceCritGlow:1157 parseDiceFormula:1184 _formulaCanon:1220 _renderFormulaResult:1232 rollFormula:1268 _rollFormulaFrom:1350 _diceFieldErrOpts:1365 diceFormulaBlur:1371 rollCustomFormula:1381 renderDiceHistory:1384 createParticles:1410 _diceShapeSvg:1444 renderDiceFan:1451 _paintSelectedDie:1470 _diceHeroSvg:1494 _paintDiceMode:1504 selectDie:1519 rollSelectedDie:1538 toggleDiceFormulaPanel:1547 _savedRollFormula:1566 _savedRollsClean:1569 _savedRollNewId:1584 _savedRollLabel:1587 renderSavedRolls:1591 savedRollRoll:1611 savedRollTap:1618 savedRollEdit:1634 savedRollCancel:1651 savedRollSubmit:1656 savedRollDelete:1677 savedRollFromDice:1695 _diceHotkeys:1716

**app-help.js** (1367 строк, 60 функций)  
openHelp:12 openTabHelp:19 closeHelp:27 switchHelpSection:46 getHelpFlag:111 setHelpFlag:115 welcomeGoStep:121 showWelcome:131 closeWelcome:138 welcomeContinue:144 welcomeSkipExperienced:150 welcomeBack:156 welcomeFinish:163 dismissWelcome:196 maybeShowWelcome:199 restartOnboarding:204 _tourWide:241 _ensureTourDom:244 _resolveTarget:285 _tourFirstVisible:300 _tourAnyModalVisible:320 _tourModalOpen:326 _tourStartWhenClear:338 startTour:350 startListTour:363 startSheetTour:367 _tourTyping:379 maybeStartSheetTour:384 startCreatorTour:407 maybeStartCreatorTour:412 _buildCreatorSteps:424 _leaveHelpForTour:434 restartTour:441 startTabTour:470 maybeStartTabTour:489 tourNext:516 tourPrev:521 endTour:527 _showTourStep:537 _setBox:601 _computeTourBoxes:617 snap:619 corner:632 _layoutTourCorners:654 _layoutTour:671 rectOf:688 _onTourKey:814 _onTourReflow:820 _bindTourGlobal:826 _unbindTourGlobal:831 _buildListSteps:842 _buildSheetSteps:892 _buildStatsSteps:974 _buildProgressSteps:1015 _buildSpellsSteps:1073 _buildInventorySteps:1116 _buildBattleSteps:1162 _buildNotesSteps:1237 _buildPartySteps:1278 _buildJournalSteps:1336

**app-home.js** (289 строк, 16 функций)  
getLastCharacter:22 _homeCantripCount:34 _homeHeroChips:48 _homePlural:68 _homeHeroSig:80 _homeHeroSubtitle:92 renderHomeHero:109 _homeSyncMenu:178 toggleHomeSection:204 homeContinue:221 openDataModal:233 closeDataModal:238 homeExportPdf:248 openAboutModal:262 closeAboutModal:269 _homeSyncContinue:274

**app-hp.js** (1896 строк, 72 функций)  
openRestModal:8 closeRestModal:16 showRestMain:25 rulesRestNote:43 showShortRestInfo:48 showLongRestInfo:49 selectRestType:51 _restResNames:68 _restResLine:87 _restSlotsSpent:93 _restRecoveries:100 _restRecoveryHtml:113 _restRefreshRecovery:118 _renderRestPreview:122 _restHasSlots:160 showRestResult:166 adjustHitDice:176 _restHitDiceChosen:188 adjustHitDiceSize:195 updateHitDiceInfo:202 _restCraft:236 confirmRest:256 openLevelUpModal:353 _showMulticlassScreen:384 luPickAnotherClass:429 openMulticlassNewClass:436 confirmMulticlassNewClass:495 _showLevelUpPreview:506 closeLevelUpModal:690 confirmLevelUp:698 _luShowResult:830 luFinishChoices:897 luRefreshChoices:909 luSetSubclass:916 luApplyFeatById:936 luApplyAsi:982 _luFeatChoiceAt:1003 _luChoiceOpensAt:1012 _luSub:1018 _ccDefsFor:1022 _luAsiDone:1033 _luBuildFor:1039 luApplyAllRecommendations:1045 _luSpellGainParts:1167 pluralRu:1172 delta:1176 _luResMap:1197 luBuildChoicesScreen:1208 recBadge:1218 luAddRecommendedSpells:1378 luPickSpells:1406 openLevelDownConfirm:1419 confirmLevelDown:1464 loadDeathSaves:1497 toggleDeathSave:1506 updateHPDisplay:1526 hpToggleRow:1542 hpSetRowOpen:1550 quickHP:1560 setHPAbsolute:1670 addHPHistory:1694 _hpUndoPrepare:1711 _hpUndoConcSnap:1731 _hpUndoConcRestore:1748 undoHPChange:1771 showHPToast:1799 saveTempHP:1820 rollHitDieQuick:1833 rollDeathSave:1858 _luSlotPart:1885 _luIsPact:1888 _luPactPart:1889

**app-inventory.js** (2590 строк, 145 функций)  
filterInventory:6 _isBackpackOff:26 _isItemActive:29 toggleBackpackOff:34 rdInvStatus:46 getSlotsTotal:59 calcUsedSlots:69 updateSlotsDisplay:85 renderPouches:131 renderInventory:152 toggleInvItem:284 editItemDirect:289 deleteItemDirect:290 updateInventoryWeight:311 countAttuned:346 _hasAttunable:356 toggleAttuned:363 updateAttuneCount:386 adjustItemCharges:397 openItemModal:413 closeItemModal:490 syncItemArmorFields:495 syncWornArmor:507 submitItem:534 itemEffectsClean:624 itemEffectsLabel:646 _itemEffectRowHtml:659 itemEffectsRender:675 itemEffectAddRow:679 _itemEffectSync:683 itemEffectsRead:689 itemEffectsRefresh:698 openMagicCatalog:713 closeMagicCatalog:730 _magicCatalogAll:736 renderMagicCatalog:740 fillFromMagicItem:774 openGearCatalog:828 closeGearCatalog:844 renderGearPacks:849 renderGearCatalog:859 fillFromGearItem:887 addPackToInventory:910 rollTrinket:932 _weaponPresets2024:968 _weaponMasteryGrant:989 getWeaponMasteryLimit:1014 weaponMasteryPending:1018 canMasterWeapon:1023 getWeaponMasteryProp:1032 isWeaponMastered:1039 toggleWeaponMastery:1042 toggleWeaponThrown:1061 _weaponCatalog:1069 renderWeaponPresets:1088 filterWeaponPresets:1155 toggleWeaponFilter:1159 fillWeaponPreset:1166 _resetWeaponForm:1184 openWeaponModal:1206 closeWeaponModal:1216 editWeapon:1224 deleteCustomWeapon:1254 _weaponPresetByName:1279 checkWeaponProficiency:1286 submitWeapon:1314 weaponRowTap:1414 renderWeapons:1428 isLightWeapon:1534 toggleTWFStyle:1539 rollTWFAttack:1547 _weaponDamageRoll:1595 _weaponDmgCaption:1617 _weaponFxTag:1626 rollTWFDamage:1631 _unarmedStrike:1646 _weaponAt:1651 rollWeaponAttack:1655 _attackBonusTail:1717 rollWeaponDamage:1721 _canDivineSmite:1754 openDivineSmite:1758 _divineSmite:1782 rollDivineStrike:1816 removeWeapon:1834 _invDndInit:1868 _invClearIndicators:1897 _invSetIndicator:1906 _invCleanup:1911 _invCancelDrag:1918 _invMoveItem:1926 _invCommitDrop:1943 invDragStart:1964 invDragOver:1974 invDragLeave:1991 invDrop:1995 invDragEnd:2001 invTouchStart:2008 invTouchMove:2024 invTouchEnd:2056 quickSlotsClean:2078 quickSlotIconValid:2095 quickSlotAutoIcon:2101 _qsList:2120 _qsFindItem:2124 _qsFindSpell:2134 _qsResolve:2139 _qsItemQid:2142 _qsQty:2146 _qsConsumable:2150 quickSlotIndex:2156 quickSlotAdd:2162 quickSlotRemove:2172 quickSlotPrune:2179 _qsBusy:2186 quickSlotConsume:2192 _qsHealFormula:2203 quickSlotUse:2209 quickSlotToggle:2235 _qsBtnHtml:2269 quickSlotIconPickFor:2276 quickSlotIconPick:2283 quickSlotIconClose:2320 quickSlotIconSet:2325 quickSlotIconUpload:2338 quickSlotIconEncode:2354 quickDockEdit:2373 quickDockCancel:2374 quickDockHint:2375 quickDockRemoveAt:2379 quickDockReplaceAt:2387 _qsRefreshCards:2398 renderQuickDock:2403 _rdNorm:2456 _rdMatch:2457 _rdFindRows:2462 byPrefix:2467 rdFindRender:2511 rdFindFocus:2523 rdFindBlur:2533 rdFindKey:2539 _rdReveal:2547 rdFindPick:2552 rdExchPreview:2568 rdExchange:2583

**app-io.js** (2603 строк, 156 функций)  
_buildExportPayload:9 exportData:25 _isValidImportedChar:39 _importNum:50 craftClean:53 _sanitizeImportedChar:78 _sanitizeHpEntry:138 _normalizeImportedSpell:147 _isValidImportedSpell:158 _collectCharUserSpells:162 _ingestImportedUserSpells:180 _spellBaseById:226 _unpackSpell:234 _countUnresolvedSpells:256 _unresolvedNote:264 _importTooNew:269 _packSpell:278 _packCharForExport:289 _unpackCharSpells:296 _buildCharEnvelope:302 _buildCharsEnvelope:319 _charExportFileName:345 _downloadText:348 _shareableFile:359 shareOneCharacter:370 copyCharToClipboard:387 pasteCharFromClipboard:400 _extractCharsFromImport:418 _applyRestoreLibs:433 _isLibsOnlyBackup:451 _confirmLibsRestore:455 _applyFullRestore:466 _warnEditionMix:502 run:503 importData:518 importOneCharacter:585 _importOneCharText:602 _consumeLaunchFiles:692 _importLaunchText:725 exportSpells:732 importSpells:741 exportSessionLog:814 _packStr:840 _packSlug:841 customWeaponsClean:845 packItemsClean:869 packSkillsClean:892 _packStatList:911 _packStrList:916 _packLevelInt:921 _packLevelTable:923 _packKnownTable:932 _packResMaxOk:941 _packTools:946 _packArmorList:955 _packWeaponList:956 packClassClean:957 packClassesClean:1052 _packFeet:1064 packRaceClean:1065 packRacesClean:1092 _packRaceToTables:1104 packItemFromInv:1129 packInjuryDie:1139 packInjuriesClean:1140 _packNameList:1158 _normalizePack:1168 _packsClean:1207 _packChars:1216 packsUsage:1218 _packSummary:1229 _packVersionCmp:1244 loadPacks:1252 savePacks:1269 importPackText:1287 _importPackParsed:1292 packCatalogClean:1327 packCatalogState:1341 _packCatalogGet:1346 loadPackCatalog:1353 installCatalogPack:1361 _packsSync:1372 packByCode:1383 _packLabelName:1389 _edWithPacks:1393 _edWithCustomClasses:1450 isCustomClass:1467 packClassFeaturesParse:1471 packClassFeaturesText:1485 packClassNameTaken:1491 charCustomClassSave:1499 charCustomClassDelete:1513 _edWithCustomRaces:1522 isCustomRace:1541 packRaceNameTaken:1545 charCustomRaceSave:1554 charCustomRaceDelete:1572 _packClassToTables:1585 packWeapons:1639 packItems:1662 _packSpellSuffix:1687 _packIdHash:1688 _packSpellsAll:1693 packSpells:1720 charCustomSkillRows:1728 setCustomSkill:1757 packProfNames:1769 _packStrList:1787 _packStatMap:1791 _packStrMap:1800 packBuildClean:1811 _packBuildsAll:1860 packBuilds:1879 packBuildById:1882 charBuildDraft:1888 packBuildPlanText:1925 packBuildPlanParse:1930 packAddBuild:1945 exportPack:1961 _b64urlFromBytes:1975 _bytesFromB64url:1980 _packStreamBytes:1986 packLinkEncode:1990 packLinkDecode:1996 packLinkUrl:2009 _consumeLaunchPack:2013 packEdit:2028 _packClassRenames:2054 _packRaceRenames:2065 _packRaceMoves:2076 _packClassMoves:2092 _packUpsert:2107 packAddEntry:2111 packName:2120 createPack:2124 deletePack:2137 packTargetFill:2156 charHomebrew:2169 extractCharHomebrew:2192 _charSubclassNames:2214 _charRenameSubclass:2222 _packWeaponFor:2227 _packItemFor:2230 _packItemSync:2235 _charPackUse:2253 _charPacksClean:2324 _charPacksStamp:2336 _charPackParts:2347 _mergePackParts:2358 _syncPackCopies:2378 _importCharPackParts:2449 _packFixClassNames:2543 _packFixRaceNames:2560 _charRenameRace:2574 _charRenameClass:2579 _packFixSubclassNames:2589

**app-log.js** (398 строк, 23 функций)  
now:32 fmtTime:34 safeData:45 push:66 schedulePersist:88 loadPrevious:104 newId:111 lineToText:117 jsonShort:122 appVersion:128 exportText:134 matchFilter:236 rowHtml:245 esc:257 renderAll:262 onNewEntry:274 openPanel:289 closePanel:298 copyAll:304 fallbackCopy:314 downloadAll:324 showPrevious:336 wirePanelButtons:350

**app-migrate.js** (1155 строк, 2 функций)  
migrateCharacter:6 _backfillHomebrewFlag:1147

**app-notes.js** (1561 строк, 79 функций)  
renderNotes:43 _renderNotesSubtabs:62 notesSwitchTab:84 _renderNotesMain:96 _findTab:114 _getSectionVariants:133 onGenderChange:144 _renderSectionsView:174 _renderVariantsPanel:229 _renderMdToolbar:254 notesToggleSection:286 notesToggleVariants:302 notesPickVariant:314 notesRegenerateAll:325 _notesHasBuildVariants:363 _ngRaceKey:372 _notesGenVariants:382 pick:389 join:390 many:391 list:399 notesGenerate:420 _notesSyncGenBtn:455 notesPickRandomVariant:460 _applyVariantToSection:473 _setSectionText:487 _mdToHtml:502 closeLists:514 _countStats:554 _bindSectionInputs:561 _updateStats:574 _notesHotkeys:583 notesMdInsert:598 wrap:607 linePrefix:614 notesTogglePreview:664 notesUpdateSection:683 _syncTakenFeatsLocation:698 _renderEntriesView:711 _renderEntryCard:766 atRefs:774 notesToggleEntryBody:820 notesPinDragStart:834 notesPinDragOver:844 notesPinDragLeave:853 notesPinDrop:858 notesPinDragEnd:868 _notesReorderPinned:877 notesSetTagFilter:905 notesJumpToNpc:911 notesOpenEntryModal:939 notesCloseEntryModal:974 _notesRenderModalTags:979 notesAddModalTag:991 notesModalTagKeydown:1001 notesRemoveModalTag:1005 notesSaveEntryModal:1011 notesDeleteEntry:1059 notesTogglePin:1080 _notesLogJournal:1115 notesSearchInput:1141 notesSearchKeydown:1148 _hlText:1166 _renderSearchResults:1184 notesClearSearch:1263 notesToggleMenu:1274 _notesMenuClose:1289 notesMenuAction:1295 _notesCharName:1310 _notesTriggerDownload:1315 notesExportMd:1323 notesExportJson:1368 _notesSanitizeEntry:1380 _notesFileTooBig:1391 notesHandleImportJson:1399 _notesApplyImport:1420 notesHandleImportMd:1460 notesPrint:1496 _notesFlashSaved:1527

**app-party.js** (2425 строк, 173 функций)  
getMonsterTypeIcon:37 saveParty:59 saveBattle:64 getMonsterIcon:71 getFactionColor:72 getFactionLabel:77 getStatusColor:83 openPartyTab:89 renderMyChar:97 renderAllies:131 _pentLabel:161 _pentOpen:201 _pentClose:221 _pentSave:226 _pentDelete:252 _pentStatus:261 _pentExport:266 _isValidPentry:273 _pentSafeIcon:278 _pentNormalize:283 _pentImport:306 openAddAllyModal:347 openEditAllyModal:348 closeAddAllyModal:349 saveAlly:350 deleteAlly:351 setAllyStatus:352 exportAllies:353 importAllies:354 openAddNPCModal:356 openEditNPCModal:357 closeAddNPCModal:358 saveNPC:359 deleteNPC:360 setNPCStatus:361 exportNPCs:362 importNPCs:363 openAddMonsterModal:365 openEditMonsterModal:366 closeAddMonsterModal:367 saveMonster:368 deleteMonster:369 setMonsterStatus:370 exportMonsters:371 importMonsters:372 _monSigned:379 _monFormFill:380 _monFormStat:396 monsterFormRefresh:397 toggleMonsterSave:413 monsterAddAttackRow:414 _monFormRead:426 _monFormApply:440 monsterSaveBonus:451 monsterStatBlockHtml:456 monsterRoll:482 monsterAttackRoll:486 _monCatalog:497 _monCatalogIndex:503 _monCatalogPut:509 deleteCatalogMonster:519 addMonsterFromCatalog:531 _npcAttColor:551 renderNPCs:557 renderMonsters:598 _openSrdMonsterPickerLazy:653 openSrdMonsterPicker:663 openSrdMonsterPickerForBattle:665 _openSrdMonsterPickerCore:670 closeSrdMonsterPicker:713 setSrdMonsterSearch:718 setSrdMonsterCr:719 setSrdMonsterEdition:720 renderSrdMonsterPicker:722 addMonsterFromSRD:792 openSrdNpcPicker:833 _openSrdNpcPickerCore:842 closeSrdNpcPicker:863 setSrdNpcSearch:865 setSrdNpcAtt:866 renderSrdNpcPicker:868 addNpcFromSRD:899 openBattleTab:929 buildBattleSetupList:942 setBattleSearch:962 toggleBattleSection:963 renderBattleSetup:968 battleEncounterInput:1016 renderBattleDifficulty:1036 toggleBattleCheck:1061 battleDragStart:1066 battleDragOver:1067 battleDrop:1068 battleDragEnd:1076 rollInitiativeValue:1081 sortParticipantsByInitiative:1086 _findPartyMonster:1093 _participantCombatMeta:1103 _makeBattleParticipant:1128 _battleParticipantHP:1141 _addSrdMonsterToBattle:1152 _addCatalogMonsterToBattle:1182 craftEncounterToBattle:1207 _participantStatBlock:1246 startBattle:1254 getParticipantDesc:1276 showTrackerInfo:1299 getSelfStatusFromHP:1343 syncSelfBattleStatus:1360 renderBattleTracker:1370 renderBattleCastPanels:1463 _battleCondList:1505 _battleCondSet:1513 _battleCondMeta:1518 _battleCondDots:1521 openBattleCondPicker:1535 closeBattleCondPicker:1540 _renderBattleCondPicker:1545 toggleBattleCondition:1592 adjustBattleExhaustion:1607 adjustBattleHP:1626 setBattleHP:1640 setBattleHPMax:1671 setBattleInitiative:1682 rerollInitiative:1694 battleRollD20:1706 removeBattleParticipant:1711 setBattleStatus:1729 _battleStatusFromHp:1739 _battleSyncHpStatus:1749 offerCastDamageToBattle:1760 _castDamageTargets:1777 _castDamageAmount:1783 _renderCastDamageModal:1789 setCastDamageHalf:1852 toggleCastDamageTarget:1860 _castDamageHit:1870 applyCastDamageToTarget:1883 applyCastDamageTargets:1893 closeCastDamageModal:1903 _castHealTargets:1912 offerCastHealToBattle:1918 _renderCastHealModal:1926 toggleCastHealTarget:1971 applyCastHealTargets:1978 closeCastHealModal:2000 _castDebuffTargets:2021 offerCastDebuffToBattle:2027 _renderCastDebuffModal:2043 toggleCastDebuffTarget:2099 pickCastDebuffTarget:2109 applyCastDebuffTargets:2118 closeCastDebuffModal:2146 _battleDebuffChips:2155 removeBattleDebuff:2172 removeBattleDebuffsForSpell:2185 clearAllBattleDebuffs:2200 _logTurn:2205 _battleNewRound:2212 nextTurn:2220 _battleEconomyRow:2236 toggleBattleEconomy:2248 resetBattleEconomy:2254 prevTurn:2258 tickCastEffectsRound:2269 endBattle:2297 _dmRefEsc:2371 _dmRefGroup:2375 renderDmRef:2386 t:2390 openDmRef:2406 closeDmRef:2412 switchDmRef:2416

**app-pdf.js** (1052 строк, 33 функций)  
_pdfEnsureFont:8 _pdfNewDoc:19 _hexToRgb:28 _pdfImgToDataUrl:36 _pdfLoadSchoolIcons:61 _pdfDecoBorder:77 _pdfSafeName:111 _pdfFormatMod:115 _pdfRule:118 _pdfSection:126 _pdfNeed:137 _pdfMultiline:147 _pdfFooter:165 _pdfStatsAndCombat:264 _pdfSaves:358 _pdfSkills:386 _pdfOrigin2024:428 _pdfAttacks:458 _pdfSpells:495 _pdfInventory:593 _pdfNotes:648 _scLineH:750 _scColor:752 _spellCardList:758 _spellCardBody:771 _spellCardFit:779 _scClip:793 _scWhiteIcon:799 _scCutMarks:821 _scGeom:836 _scDiamond:878 _scDrawCard:883 _spellCardFaces:972

**app-proficiencies.js** (661 строк, 21 функций)  
profSourceLabel:19 getLanguageChoiceSlots:30 renderLanguages:71 addChoiceLanguage:157 addCustomLanguage:175 removeCustomLanguage:202 getToolChoiceSlots:227 _packProfOptgroup:296 buildToolOptionsHtml:305 renderTools:326 addChoiceTool:398 addCustomTool:415 removeCustomTool:442 renderArmorProf:461 renderWeaponProf:510 addCustomArmorType:573 removeCustomArmorType:589 addCustomWeaponType:601 removeCustomWeaponType:616 addCustomSpecificWeapon:627 removeCustomSpecificWeapon:648

**app-progress.js** (981 строк, 61 функций)  
_pgArg:19 _pgClassList:24 _pgDisc:42 _pgStatic:54 _pgAttn:60 _pgFeat:65 _pgActRow:72 _pgHeadInner:77 _pgHead:90 _pgAboutRow:96 _pgProfRow:111 _pgAsiRow:129 _pgXpRow:152 _pgSlotRows:165 _pgAttention:206 _pgGrownLast:253 _pgClassRow:266 _pgClasses:310 _pgNext:326 _pgClassWord:380 _pgAvailableClasses:389 _pgActions:402 _pgBuild:420 openProgressTab:433 openProgress:443 pgTabActive:454 pgRefresh:461 pgSetSubclass:469 pgFocusSubclass:484 pgLevelUp:501 pgLevelDown:506 pgAfterLevelModal:512 pgAddClass:523 _pgOwnSubclasses:548 pgEditSubclass:558 _subclassRecord:562 _subclassUnlock:567 _subclassClasses:572 _subclassPicked:578 _subclassRepick:583 subclassFormClassChanged:592 subclassAddFeature:598 subclassRemoveFeature:617 openSubclassForm:622 closeSubclassForm:649 _subclassFormDone:654 submitSubclassForm:662 deleteSubclassForm:704 openFeatureInfo:725 _fiRuleNotes:769 _mlTotal:807 _mlMissing:812 openMcLayout:818 mlSetClass:830 mlLevel:838 mlSetSub:847 mlAdd:852 mlRemove:858 _mlRender:864 _mlPruneAsi:929 mlApply:940

**app-settings.js** (1536 строк, 124 функций)  
_getTheme:8 _isEffectiveLight:15 _resolveTheme:22 _applyTheme:27 setTheme:42 _syncThemeButtons:48 _getAccent:59 _hasAccent:67 _applyAccent:70 setAccent:79 _syncAccentButtons:93 _getAutoAccent:124 _accentForClass:136 _applyClassAccent:139 _refreshAccent:142 setAutoAccent:150 _syncAutoAccentToggle:155 getEdition:171 setEdition:179 _syncEditionButtons:188 _wakeLockSupported:201 _getWakeLockOn:202 _applyWakeLock:206 setWakeLock:221 _syncWakeLockButtons:226 _getHeaderAutohideOn:236 setHeaderAutohide:239 _syncHeaderAutohideButtons:244 _getTrackXpOn:252 _applyTrackXp:255 setTrackXp:258 _syncTrackXpButtons:263 _getAttackDamageOn:284 setAttackDamage:287 _syncAttackDamageButtons:291 isEditionSplit:300 setEditionSplit:303 _syncEditionSplitButtons:308 openBooksScreen:318 _bookRowHtml:322 _renderBooksScreen:332 setBookOn:364 setBooksPreset:370 _afterBooksChange:379 _syncBooksSummary:383 hbSetTab:399 hbCatalogLoad:404 hbCatalogInstall:412 _hbCatalogHtml:419 openHomebrewScreen:443 _hbCurrentChar:449 _renderHomebrewScreen:452 _hbSkillFormHtml:520 hbSkillToggle:541 hbSkillSave:547 hbSkillDelete:566 _hbClassSources:586 _hbClassFormHtml:596 hbClassOpen:656 hbClassClose:663 hbClassPick:667 _hbClassRead:674 _hbClassAfterSave:697 hbClassSave:703 hbClassDelete:737 _hbRaceSources:750 _hbRaceFormHtml:760 hbRaceOpen:820 hbRaceClose:828 hbRacePick:832 _hbRaceRead:839 _hbRaceAfterSave:866 hbRaceSave:874 hbRaceDelete:907 _hbBuildFormHtml:919 hbBuildOpen:943 hbBuildClose:953 hbBuildSave:957 hbToggleNew:985 hbCreatePack:991 hbSetPackOn:1000 hbDeletePack:1004 hbPackLink:1010 hbImportPack:1039 hbImportPackFile:1043 hbExtract:1051 _getStoredDensity:1073 _getDefaultDensity:1081 _getDensity:1088 _applyDensity:1091 setDensity:1095 _syncDensityButtons:1101 _onViewportDensityChange:1109 _getFontScale:1127 _applyFontScale:1134 setFontScale:1145 _syncFontScaleUi:1156 _getGlassAlpha:1171 _getGlassBlur:1178 _applyGlassAlpha:1185 _applyGlassBlur:1186 setGlassAlpha:1187 setGlassBlur:1197 _syncGlassUi:1206 _getSpaceMode:1255 _applySpaceBg:1262 _isGot:1282 setGot:1283 _syncGotButtons:1291 _applyGotBg:1310 rnd:1326 setSpaceMode:1346 _syncSpaceButtons:1352 _spaceOnScroll:1371 _applyDymkaIcons:1399 _initAppLinks:1412 openSupportLink:1444 _isStandalone:1456 _isIos:1462 _installMode:1466 _syncInstallUi:1471 installApp:1484 openSettingsModal:1508 closeSettingsModal:1523

**app-sheet2.js** (639 строк, 29 функций)  
esc:14 fm:19 abName:20 listText:21 ensureNodes:29 render:79 build:109 acHtml:262 acRender:286 hpBlock:294 restBlock:326 atkRow:334 weaponsBlock:345 diceBlock:357 slotsBlock:367 condBlock:383 buildBattle:389 buildRail:393 buildPersona:398 buildSpellHead:409 classFeatures:423 classResources:472 rollsHtml:507 closePop:528 outside:536 onKey:537 openPop:538 poolFormula:590 schedule:624

**app-spells.js** (2444 строк, 119 функций)  
toggleSpellStatRow:9 toggleEmptySlotLevels:20 renderSpellSlots:27 rdSlotStripToggle:108 rdSlotMax:112 renderRdSlotStrip:130 togglePactSlot:165 adjustPactSlots:176 syncSpellSlotsFromClass:188 updateSpellSlots:197 toggleSpellSlot:208 adjustSpellSlots:219 restoreAllSlots:230 setSpellVersion:241 _syncSpellVersionLock:252 setSpellClass:261 _charIsThirdCaster:270 _charSpellClassKey:276 _charMaxCastableLevel:287 _defaultSpellVersion:295 toggleSpellOnlyAdded:301 _renderSpellOnlyAdded:305 _spellPrepRoom:317 _spellPrepPending:323 _renderSpellPrepAll:329 prepareAllSpells:336 openSpellSearch:353 markCharOwnClassFilter:379 closeSpellSearch:408 _featPickCtx:419 featAddFixedSpells:434 openFeatSpellPicker:460 _featPickProgressText:479 _renderFeatPickBar:485 featPickSetClass:506 _featPickCandidates:514 _renderFeatPickList:524 addFeatSpell:555 removeFeatSpell:576 _parseSpellClassList:600 _syncNewSpellClassChips:604 toggleNewSpellClass:611 _fillNewSpellDamageTypes:636 _toggleHidden:643 updateNewSpellMechFields:651 _hbFormulaCheck:666 _collectHbEffect:675 _spellIdArg:713 _findHomebrewSpell:719 openAddSpellForm:727 _syncCustomSpellAcrossChars:809 _purgeCustomSpellFromChars:827 deleteCustomSpell:846 _deleteCustomSpellConfirmed:855 closeAddSpellForm:869 submitNewSpell:873 renderSpellSearch:975 spellCompRu:1067 _thirdCasterSchoolWarn:1075 _spellAddIsPrep:1096 addSpell:1104 removeSpell:1143 toggleSpellCard:1158 renderMySpells:1163 _spellActiveBadgeText:1311 _spellActiveBadgeHtml:1315 updateSpellActiveBadges:1318 _prepEntries:1341 _spellPrepEntry:1359 _prepLimit:1364 calcMaxPrepared:1380 _known2014:1387 calcMaxKnownSpells:1403 _knownSpellCount:1409 calcMaxCantrips:1419 isPrepClass:1445 _subclassSpellNames:1451 syncSubclassSpells:1486 spellNeedsPrep:1528 _preparedCount:1544 openSpellCardsMenu:1552 isSpellPrepared:1567 toggleSpellPrepared:1577 renderPrepCounter:1603 _castableSlotOptions:1657 _wizardPick:1682 _spellMasteryFree:1685 _signatureResId:1690 _arcanumResId:1697 castSpell:1707 _castSpellWithSlot:1728 _finishCast:1776 applyCastEffects:1826 _applyCastForm:1863 openCastVariantChooser:1876 pickCastVariant:1915 closeCastVariantChooser:1925 _applyCastSummon:1938 _nextCastInstanceId:1972 _replaceCastInstance:1980 _ensureCastInstance:2010 _applyCastDamage:2030 _rollCastDamage:2057 _startCastRepeat:2127 castRepeatDamage:2141 _applyCastDebuff:2166 castSpellAttackMod:2207 castStatMod:2215 _agonizingBonus:2237 _applyCastHeal:2256 _castHealApply:2280 _applyCastTempHp:2286 applyCastTempHp:2303 _applyCastHpMaxBonus:2317 openCastChooser:2337 closeCastChooser:2358 canCastAsRitual:2371 castRitual:2393 cancelRitual:2432

**app-sync.js** (885 строк, 63 функций)  
_getSyncNotice:24 _getSyncCopy:25 setSyncNotice:26 setSyncCopy:27 _syncPrefButtons:28 _syncConflictText:35 _syncLog:44 _syncEnabled:48 _syncRedirectUri:52 _syncDevice:56 _syncGetAuth:63 _syncSetAuth:70 _syncTokenValid:77 syncSignIn:81 syncSignOut:98 syncTurnOff:109 _syncConsumeHash:132 _driveFetch:168 _driveList:182 _driveFind:189 _driveRead:193 _syncCheckDoc:202 _driveWrite:214 _syncLoadState:231 _syncSaveState:239 _syncRebase:245 pass:248 syncTombstone:263 _syncExpired:271 syncSchedule:277 _syncUserSpells:284 _syncHashes:289 _syncKeepLive:299 _syncNameDupes:319 _syncAskDupes:326 _syncDestructive:337 lost:338 _syncApply:346 _syncFixChar:389 _syncMergeExtra:394 _syncParts:408 _syncPackKey:411 _syncPackMeta:414 _syncPackEntries:416 _syncPackOverlay:430 _syncPackPart:448 _syncPacks:460 _syncRun:503 syncNow:578 syncOverwrite:633 _syncStable:643 _syncHashStr:651 syncHashChar:660 _syncClone:662 _syncUnpackChar:664 _syncPackChar:670 _syncMergeList:678 syncMerge:713 sameChar:734 sameSpell:735 _syncBtn:828 _syncTimeLabel:837 renderSyncRow:844

**app-ui.js** (1586 строк, 98 функций)  
injectSkeletons:12 firstLoadSkeleton:28 highlightMatch:39 renderDeityDatalist:58 openAvatarModal:81 closeAvatarModal:100 handleAvatarFile:103 applyAvatarFromUrl:129 applyAvatar:138 removeAvatar:155 prefersReducedMotion:175 animateCountUp:181 tick:189 _reportError:212 swProgressToast:243 swProgressToastRemove:256 swInstallFailed:260 swWatchFirstInstall:273 swRegister:305 swTelegramBlock:340 swSupportBlock:351 showUpdateModal:363 later:391 onKey:398 checkWhatsNew:408 showWhatsNewModal:420 toggleAccordion:459 initCharResources:479 getResourceMax:488 getCharResourceDefs:521 currentDieSize:551 crRow:563 crRestoreLabel:576 crResourceRow:592 crRecoveryHint:662 crResName:667 crFlexActs:676 _crFlexContext:695 _crFlexDone:705 flexSlotToPoints:712 flexPointsToSlot:726 crPointRecoveryAmount:745 crPointRecoveryActs:750 recoverPointsByResource:756 crPortentRolls:776 crPortentMeta:780 crPortentActs:786 _crPortentContext:792 crRollPortent:802 usePortent:809 crSlotRecoveryBudget:824 crSlotRecoveryActs:828 recoverSlotByResource:843 crFightingStyleName:869 crPassiveNotes:877 rollSneakAttack:884 rollResourceDie:908 crManeuverRows:927 crRowsHtml:946 crSetRows:983 renderClassResources:998 spendResource:1013 resourceEffectOn:1034 resourceEffectOff:1042 resetResource:1049 toggleResourcePip:1059 resourceRollOnSpend:1084 resetResourcesByRest:1097 getJournal:1147 addJournalEntry:1152 filterJournal:1174 renderJournal:1181 deleteJournalEntry:1217 openAddJournalEntry:1226 closeAddJournalEntry:1231 saveJournalEntry:1234 getCompanions:1254 renderCompanions:1259 companionHP:1304 buildFamiliarFormOptions:1317 onCompanionTypeChange:1329 applyFamiliarForm:1337 openAddCompanionModal:1349 summonFamiliar:1366 openPrefilledCompanionModal:1376 openEditCompanionModal:1387 closeAddCompanionModal:1407 saveCompanion:1410 deleteCompanion:1435 switchProfilesTab:1451 clipChangelogText:1466 expandChangelogItem:1477 clCleanText:1489 renderChangelog:1495 openItemRef:1543 closeItemRef:1549 switchItemRef:1554 _syncHeaderHeight:1572

**app-wiki.js** (858 строк, 71 функций)  
_wikiPlural:33 _wikiLoreCount:37 wikiRegister:64 wikiCrumbs:71 _wikiCrumbGo:95 wikiExit:98 _wikiRecentGet:102 wikiRecentPush:106 _wikiRecentOpen:111 wikiEdition:119 wikiEdData:126 setWikiEdition:128 openWiki:133 _wikiNorm:143 _wikiHelpTabs:146 _wikiHelpHits:160 wikiUpdateHelpLink:181 openWikiLore:201 _wikiRow:203 _wikiGo:212 wikiJump:213 _wikiHubItems:218 renderWiki:227 _wikiClassNames:326 _wikiClassSource:335 _wikiProfList:341 _wikiToolsText:350 openWikiClasses:357 openWikiClass:363 wikiClassBack:373 setWikiClassEdition:377 _wikiCRow:385 _wikiCGo:393 _wikiFact:395 _wikiFeatureRows:402 renderWikiClass:413 _wikiSrcLabel:516 _wikiLoreList:521 _wikiFeatByName:532 _wikiLoreEnsure:539 _wikiLoreOpen:545 openWikiRaces:556 openWikiBackgrounds:557 openWikiFeats:558 wikiLoreBack:560 setWikiLoreEdition:564 _wikiLRow:572 _wikiLGo:580 _wikiStatsText:582 _wikiPara:587 _wikiRaceSource:596 _wikiMeters:600 _wikiRacePage:605 _wikiBgPage:628 _wikiFeatPage:648 renderWikiLore:659 _wikiLoreSearch:699 _wikiCondName:717 _wikiParaBr:720 _wikiCondPage:730 _wikiGlossMap:737 add:739 _wikiGlossPage:752 _wikiAbilPage:758 _wikiOptDict:767 _wikiOptGroup:780 _wikiOptReq:785 _wikiOptPage:795 wikiOpenGloss:807 wikiOpenMyClass:815 _wikiGlossSearch:823

**app-wildshape.js** (322 строк, 27 функций)  
wsBeast:12 wsChargesLeft:18 wsSpeedText:27 wsCrText:36 wsLimitsText:40 wildShapeStatBlock:53 wsEnsureBeasts:72 wsFormLine:80 renderWildShape:89 wsSlotHeal:139 wsSlotHealRow:147 wildShapeSlotHeal:154 wsLimits:171 openPolymorphPicker:174 openWildShapePicker:180 wsOpenPicker:186 closeWildShapePicker:194 wsSetSearch:197 wsPickRow:199 wsBtn:204 renderWildShapePicker:208 wildShapeLearn:241 wildShapeForget:249 wildShapeAssume:257 polymorphAssume:275 polymorphEnd:291 wildShapeExit:303

**bg-space.js** (341 строк, 1 функций)  
initSpaceBg:19

**dice-arena-bg.js** (545 строк, 23 функций)  
detectLowFx:42 rememberLowFx:53 invalidateCaches:56 isLightTheme:108 V:111 col:115 running:119 rand:123 initScene:125 effectiveDpr:200 resize:208 getStaticLayer:229 drawGlow:260 drawPlanet:278 render:318 loop:443 start:467 stop:491 teardownObserver:495 pulse:499 setVariant:529 getVariant:539 isLowFx:542

**history-stack.js** (274 строк, 13 функций)  
pushLayer:23 syncCloseLayer:30 isShown:73 focusables:78 zOf:88 topLayer:91 rememberOpener:105 focusInto:111 restoreOpener:127 wrapPair:152 wrapShowScreen:185 wrapGenericModal:212 applyWraps:233

**icons.js** (393 строк, 15 функций)  
dndIcon:152 dndIcoHtml:163 qsIconPreset:233 qsIconHtml:235 _emoBase:279 _isEmoji:280 stripEmoji:281 emojiIconSvg:284 _skipEl:296 _fixText:302 _esc:332 _fixAttrs:333 deEmojiTree:341 _flush:356 startEmojiIcons:361

## Данные — константы верхнего уровня (`имя:строка`)

**version.js** (338 строк)  
APP_VERSION:9 APP_VERSION_DATE:10 APP_CHANGELOG_RECENT:12

**data.js** (4032 строк)  
_ASI:7 _FEAT:8 SCHEMA_VERSION:29 DAMAGE_TYPES:32 DEFAULT_CHARACTER:39 FAMILIAR_FORMS:134 SAVES_DATA:156 INJURY_TABLE_2014:168 CONDITIONS:189 EFFECTS_DATA:212 CLASS_FEATURES:267 SPELL_PREP_CLASSES:538 CANTRIPS_KNOWN_2014:547 SPELLS_KNOWN_2014:558 SPELL_SLOTS_BY_LEVEL:567 CLASS_HIT_DICE:651 SUBCLASSES:658 SOURCE_LABELS:679 SUBCLASS_SOURCE:706 SUBCLASS_CREDIT:766 BOOK_CODES:785 _booksOffCache:788 CLASS_SPELL_STAT:851 CLASS_SPELL_LIST_KEY:856 CLASS_SOURCE:862 SUBCLASS_LEVEL:879 SUBCLASS_FEATURES:896 WEAPON_PRESETS:1719 ITEM_ICONS:1763 CATEGORY_NAMES:1764 GEAR_PACKS:1773 RACE_GROUPS_2014:1869 RACE_DATA:1892 BACKGROUND_SKILLS:2509 BACKGROUND_ALIASES:2588 DEITY_ALIGN_LABELS:2601 DEITIES_DATA:2606 LANGUAGE_CATALOG:2674 RACE_LANGUAGES:2711 CLASS_LANGUAGES:2813 TOOL_CATALOG:2819 RACE_TOOLS:2875 CLASS_TOOLS:2887 SUBCLASS_LANGUAGES:2896 SUBCLASS_TOOLS:2919 RACE_ARMOR:2948 RACE_WEAPONS_SPECIFIC:2954 RACE_BONUS_FEATS:2970 RACE_BONUS_FEATS_2024:2971 RACE_STAT_PICKS:2972 RACE_SKILL_PICKS:2980 RACE_SKILL_FROM:2983 RACE_FLEX_STATS:2994 RACE_VARIABLE_TRAIT:3008 RACE_FIXED_SKILLS:3010 CLASS_WEAPONS_SPECIFIC:3021 RACE_NAME_POOLS:3034 RACE_NAME_GROUP:3076 SUBCLASS_ARMOR:3091 ARMOR_PRESETS:3127 skills:3144 ABILITY_INFO:3157 CLASS_SKILL_OPTIONS:3197 CLASS_SKILL_COUNT:3213 CLASS_SKILL_MC_COUNT:3214 CLASS_ARMOR_PROFS:3217 CLASS_RESOURCES:3238 ASI_LEVELS:3426 XP_THRESHOLDS:3434 APP_TELEGRAM_URL:3445 APP_BOOSTY_URL:3446 FEATS_DATA:3467 CASTER_TYPE:3793 THIRD_CASTER_SUBCLASSES:3803 THIRD_CASTER_SLOTS:3810 MULTICLASS_SPELL_SLOTS:3821 MULTICLASS_PREREQUISITES:3846 MULTICLASS_PROFICIENCIES:3865 EDITION_DATA:3895

**spells.js** (13819 строк)  
SPELLS_BASE:7

**spell-effects.js** (933 строк)  
SPELL_EFFECTS:71 SPELL_EFFECT_NAMES_PH24:723

**start-equip-2014.js** (436 строк)  
CLASS_START_EQUIP_2014:9 BG_START_EQUIP_2014:76 CLASS_START_EQUIP_2024:123 _START_PICK_LABELS:140 _startSel:185

**class-choices.js** (1033 строк)  
FIGHTING_STYLES:10 SORCERER_METAMAGIC:20 WARLOCK_PACT_BOONS:32 WARLOCK_INVOCATIONS:40 FAVORED_ENEMIES:76 FAVORED_TERRAINS:94 ARTIFICER_INFUSIONS:106 ARTIFICER_REPLICA_ITEMS:125 CLASS_CHOICES:184 CC_REQ_SPELL_NAMES:466 ccModalState:660 ccDrafts:661

**subclass-choices-data.js** (1204 строк)  
BATTLE_MASTER_MANEUVERS:6 HUNTER_PREY:26 HUNTER_DEFENSIVE:32 HUNTER_MULTIATTACK:38 HUNTER_SUPERIOR:43 TOTEM_SPIRIT:50 TOTEM_ASPECT:56 TOTEM_ATTUNEMENT:62 DRACONIC_ANCESTRY:69 ELEMENTAL_DISCIPLINES:83 STORM_HERALD_AURA:103 ARCANE_SHOTS:110 KENSEI_WEAPONS:122 LIVING_WEAPON_DISCIPLINES:134 LIVING_WEAPON_PERFECT_FORM:140 RUNE_KNIGHT_RUNES:148 ARCANA_CANTRIPS:166 ARCANA_MASTERY:167 GIANT_CANTRIPS:178 ARMORER_MODELS:182 SUBCLASS_CHOICES:187 SUBCLASS_RESOURCES:498

**changelog-data.js** (4937 строк)  
APP_CHANGELOG_OLD:5 APP_CHANGELOG:4936

**crafting-data.js** (243 строк)  
CRAFT_SECT:6 CRAFT_SDESC:7 CRAFT_QN:8 CRAFT_RINGN:9 CRAFT_DIFFN:10 CRAFT_ING:15 CRAFT_POT:30 CRAFT_KNOWN0:101 CRAFT_BOOKM:104 CRAFT_BOOKP:108 CRAFT_TOOL:110 CRAFT_LAYOUT:113 CRAFT_HARDB:118 CRAFT_HZ0:131 CRAFT_HZN:132 CRAFT_HZ:133 CRAFT_POTS:142 CRAFT_FRESH:145 CRAFT_SALT_DAYS:146 CRAFT_IDENT_DC:149 CRAFT_INVIS:151 CRAFT_EFF24:154 CRAFT_EFF:158 CRAFT_START:168 CRAFT_TER:173 CRAFT_AB:215 CRAFT_DZ:216 CRAFT_DZI:217 CRAFT_XP:218 CRAFT_MED:219 CRAFT_ATT:220 CRAFT_FROM:223 CRAFT_GIFT:229 CRAFT_MARKET:232 CRAFT_HAGGLE:242

**crafting-rules.js** (844 строк)  
CRAFT_NR:7 CRAFT_DIRS:8 CRAFT_MOV:9 CRAFT_TIERS:11 CRAFT_CORR:13 CRAFT_G:20 CRAFT_ACTS:147 CRAFT_PZ:202 CRAFT_AV:231 CRAFT_REF:500 CRAFT_PACE:609

