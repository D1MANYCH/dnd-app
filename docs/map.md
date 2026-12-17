# Карта кода

Сгенерировано `node tools/gen-map.js` — руками не править, перегенерировать после
крупных правок `style.css`, `index.html` или добавления функций.

Как пользоваться: найти нужный диапазон здесь → `Read` с `offset`/`limit` по нему,
вместо чтения файла целиком или разведочных grep. Сам этот файл тоже читается
диапазонами — оглавление ниже указывает строки внутри map.md.

## Оглавление

| Раздел / файл | Строки в map.md |
|---|---|
| style.css — секции | 66–175 |
| index.html — блоки верхнего уровня (`#id:строки`) | 176–223 |
| Функции по файлам (`имя:строка`) | 224–333 |
|   rules.js | 226–228 |
|   app-asi.js | 229–231 |
|   app-backup.js | 232–234 |
|   app-builds.js | 235–237 |
|   app-cast-effects.js | 238–240 |
|   app-combat.js | 241–243 |
|   app-conditions.js | 244–246 |
|   app-core.js | 247–249 |
|   app-craft-env.js | 250–252 |
|   app-craft.js | 253–255 |
|   app-creator.js | 256–258 |
|   app-desktop.js | 259–261 |
|   app-dice.js | 262–264 |
|   app-help.js | 265–267 |
|   app-home.js | 268–270 |
|   app-hp.js | 271–273 |
|   app-inventory.js | 274–276 |
|   app-io.js | 277–279 |
|   app-log.js | 280–282 |
|   app-migrate.js | 283–285 |
|   app-notes.js | 286–288 |
|   app-party.js | 289–291 |
|   app-pdf.js | 292–294 |
|   app-proficiencies.js | 295–297 |
|   app-progress.js | 298–300 |
|   app-settings.js | 301–303 |
|   app-sheet2.js | 304–306 |
|   app-spells.js | 307–309 |
|   app-sync.js | 310–312 |
|   app-ui.js | 313–315 |
|   app-wiki.js | 316–318 |
|   app-wildshape.js | 319–321 |
|   bg-space.js | 322–324 |
|   dice-arena-bg.js | 325–327 |
|   history-stack.js | 328–330 |
|   icons.js | 331–333 |
| Данные — константы верхнего уровня (`имя:строка`) | 334–365 |
|   version.js | 336–338 |
|   data.js | 339–341 |
|   spells.js | 342–344 |
|   spell-effects.js | 345–347 |
|   start-equip-2014.js | 348–350 |
|   class-choices.js | 351–353 |
|   subclass-choices-data.js | 354–356 |
|   changelog-data.js | 357–359 |
|   crafting-data.js | 360–362 |
|   crafting-rules.js | 363–365 |


## style.css — секции

| Строки | Секция |
|---|---|
| 1–14 | style.css — Стили D&D 5e Character Sheet |
| 15–156 | Design tokens (R1) |
| 157–159 | Алиасы старых переменных (совместимость) |
| 160–170 | THEME-4: компонентные токены базового хрома |
| 171–177 | THEME-5: компонентные токены фичевых зон (партия B) |
| 178–250 | MENU-1: главный экран — плашка героя, меню приключения, слот под арт |
| 251–295 | UI-4. Плотность интерфейса (compact / standard / cozy) |
| 296–421 | UI-1. Светлая тема v3 — адаптив + атмосферный фон |
| 422–518 | UI-2. Пресеты акцента (8 цветов) |
| 519–670 | Override'ы для блоков с захардкоженным rgba(255,255,255,*) |
| 671–1046 | STYLE-8M-2: СТРАНИЦА-ЭКРАН. |
| 1047–1052 | R2. Базовые компоненты |
| 1053–1180 | UI-2. Кнопки v3 + анимации (общая секция, обе темы) |
| 1181–1326 | UI-3. Desktop/tablet layout (≥1024px) |
| 1327–1515 | UI5-4: ПК — многоколоночная раскладка листа |
| 1516–1598 | /R2 |
| 1599–1766 | ЗАКРЕПЛЁННАЯ ПАНЕЛЬ СТАТУСА (R5: компактная одна строка) |
| 1767–1989 | HEADER (R5: back + name + hamburger) |
| 1990–2052 | КД АВТО-РАСЧЁТ |
| 2053–2116 | ФИЛЬТР-БАР (состояния и эффекты) |
| 2117–2179 | ВРЕМЕННЫЕ ЭФФЕКТЫ |
| 2180–2334 | УСЛОВИЯ |
| 2335–2476 | СПАСБРОСКИ |
| 2477–2604 | CLASS FEATURES |
| 2605–2644 | УБИРАЕМ СТРЕЛКИ |
| 2645–2751 | TAB NAV — 5 tabs + centered FAB dice |
| 2752–2860 | UX-5: лента последних бросков вне модалки |
| 2861–2996 | Плавающий чип активных эффектов заклинаний (char.activeSpellEffects). |
| 2997–3016 | HAMBURGER BUTTON |
| 3017–3059 | SIDE DRAWER |
| 3060–3439 | STYLE-8L: сайдбар в языке встречающего экрана |
| 3440–3487 | MENU-8/9: встречающий экран во всё окно. |
| 3488–3580 | MENU-2: плашка последнего героя. |
| 3581–3757 | MENU-3: меню приключения. |
| 3758–3827 | MENU-11: адаптив встречающего экрана, доступность, спокойное движение. |
| 3828–3828 | INVENTORY |
| 3829–3859 | INVENTORY — WEIGHT BAR |
| 3860–3882 | INVENTORY — BACKPACK HEADER |
| 3883–3923 | INVENTORY — FILTERS |
| 3924–4082 | INVENTORY — ITEM CARDS |
| 4083–4402 | COINS — BIG NUMBER CARD GRID |
| 4403–4701 | MODALS |
| 4702–4710 | DICE |
| 4711–5209 | v3.18: DICE MODAL — новый UX (header tools + 2-col body + popovers) |
| 5210–5940 | OTHER STYLES |
| 5941–6011 | HP DISPLAY BLOCK |
| 6012–6035 | MOBILE OPTIMIZATION |
| 6036–6170 | LEVEL UP (STYLE-8M-3: экран, а не модалка) |
| 6171–6201 | HP TOAST (snackbar) |
| 6202–6235 | HP HISTORY (STYLE-8M-4: экран, а не модалка) |
| 6236–6292 | Confirm Modal |
| 6293–6670 | ⚔️ ОТРЯД & БОЙ |
| 6671–6902 | RACIAL BONUS BAR |
| 6903–7011 | COMPACT STATS GRID |
| 7012–7255 | UI6-4: ЛИСТ ХАРАКТЕРИСТИК — режимы «2024» / «Классический». |
| 7256–7307 | Режим «Классический»: регион эмулирует сетку 6/3, карточки — |
| 7308–7355 | UI-fix: телефон (≤767px) + вид 2024 — компактные карточки в 2 колонки. |
| 7356–7460 | COMPACT SKILLS |
| 7461–7502 | UI5-5: МОБИЛЬНЫЕ ТАЧ-ТАРГЕТЫ (≥44px) |
| 7503–7574 | ACCORDION |
| 7575–7581 | CLASS RESOURCES |
| 7582–7678 | ASI MODAL |
| 7679–7846 | APP VERSION |
| 7847–7856 | COMPANIONS |
| 7857–7906 | FEATS LIST IN ASI |
| 7907–8152 | PROFILES TABS (Чейнджлог) |
| 8153–8228 | TAKEN FEATS |
| 8229–8421 | SW UPDATE MODAL |
| 8422–8467 | УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ |
| 8468–8616 | INVENTORY SLOTS SYSTEM |
| 8617–8821 | HELP / ONBOARDING (HELP-1) — табовый help-центр. |
| 8822–9004 | HELP-3 — Приветствие первого запуска (#welcome-modal) |
| 9005–9154 | HELP-4 — Движок интерактивного тура (подсветка). |
| 9155–9224 | 3D DICE CUBE |
| 9225–9567 | FEAT-LOG: панель журнала сессии (выезжает справа) |
| 9568–9641 | DESKTOP LAYOUT — centered max-width |
| 9642–9666 | INSPIRATION |
| 9667–9706 | CONCENTRATION |
| 9707–10227 | WEAPON CARDS WITH ROLL BUTTONS |
| 10228–10322 | ПОПАП РЕЖИМА БРОСКА (Преимущество / Помеха) |
| 10323–10383 | СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ |
| 10384–10405 | БОЙ ДВУМЯ ОРУЖИЯМИ (Two-Weapon Fighting) |
| 10406–10518 | КЛАССОВЫЕ ВЫБОРЫ — карточки в asi-container |
| 10519–10546 | R6: Ассеты (декор) |
| 10547–11414 | 📝 Вкладка «Записи по персонажу» — фаза N2 |
| 11415–11498 | STYLE-4b: кнопки, которым ширину давал элементный button{width:100%}. |
| 11499–11507 | BUGFIX-6: мобильная вёрстка (≤540px) |
| 11508–11565 | UI-13: доступ к настройкам и усиление back-кнопки |
| 11566–11884 | UI-10. Skeleton-лоадеры + подсветка совпадений поиска |
| 11885–11911 | UI5-6: ПОЛИРОВКА — единый фокус клавиатуры + шевроны аккордеонов |
| 11912–11937 | Светлая тема: цветные акценты, подобранные под тёмный фон и |
| 11938–12020 | Дымка v5: чипы состояний, мини-индикаторы, SVG-иконки |
| 12021–13023 | STYLE-5: одна поверхность для всех карточек-контейнеров. |
| 13024–13079 | MOTION: переходы между экранами и под-меню встречающего экрана. |
| 13080–13175 | STYLE-8a2 · «Лист»: блок характеристик — реестр |
| 13176–13507 | DISC-1 · Ромб раскрытия |
| 13508–14042 | STYLE-8a2 · остальной «Лист» в языке встречающего экрана |
| 14043–14154 | LVL-2 · Экран «Развитие» (#screen-progress) |
| 14155–14299 | LVL-3 · Раздел «Класс и развитие» на листе и дубль ресурсов в «Бою» |
| 14300–14500 | STYLE-8b3: список «Мои заклинания» — рецепт «Сумки» + чип действия |
| 14501–14509 | STYLE-8b3-fix: срезанный ромб |
| 14510–14776 | STYLE-8b3b: два оставшихся блока «Магии» |
| 14777–15237 | STYLE-8d2 · Вкладка «Бой» в языке встречающего экрана |
| 15238–15272 | STYLE-8M-3: ОКНА-ЭКРАНЫ, ДОЗАХОД — «Повышение уровня», «Отдых», |
| 15273–17038 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |

## index.html — блоки верхнего уровня (`#id:строки`)

#bgGlass:94-95 #conditions-popup-overlay:96-96 #conditions-popup:97-101 #conditions-popup-list:102-105 #drawer-overlay:106-107 #side-drawer:108-146 #screen-settings:147-238 #header-autohide-row:239-255  
#wake-lock-row:256-286 #edition-row:287-316 #install-row:317-327 #welcome-modal:328-332 #welcome-step-1:333-351 #welcome-step-2:352-386 #header-avatar:387-392 #status-bar:393-396  
#status-inspiration:397-397 #status-concentration:398-400 #status-ritual:401-403 #status-conditions-btn:404-417 #screen-home:418-420 #home-art:421-448 #home-sub-new:449-504 #home-install:505-512  
#home-hero:513-513 #home-hero-emblem:514-517 #home-hero-sub:518-518 #home-hero-chips:519-529 #screen-characters:530-549 #char-select-bar:550-577 #char-hero:578-578 #char-hero-emblem:579-582  
#char-hero-sub:583-583 #char-hero-chips:584-584 #char-hero-actions:585-593 #screen-data:594-610 #backup-panel:611-615 #backup-list:616-617 #sync-row:618-618 #storage-status:619-631  
#screen-about:632-635 #app-version-row:636-643 #ptab-info:644-651 #app-links-row:652-655 #app-legal-note:656-661 #ptab-changelog:662-667 #changelog-list:668-674 #screen-character:675-675  
#tab-sheet:676-678 #creation-wizard-banner:679-686 #cw-edition-row:687-696 #cw-validation:697-699 #basic-locked-bar:700-709 #creation-todo:710-719 #sheet-avatar:720-732 #char-build-badge-wrap:733-747  
#char-class-mc:748-772 #char-subclass-rec:773-773 #char-subclass-mc:774-982 #char-books:983-987 #race-bonus-display:988-988 #race-extras-panel:989-989 #class-skills-panel:990-991 #background-feature-display:992-993  
#bg-extras-panel:994-1037 #abilgen-row:1038-1044 #stats-collapse-btn:1045-1052 #abilities-region:1053-1056 #proficiency-bonus-2024:1057-1058 #insp-card-2024:1059-1068 #abil-col-1:1069-1069 #stat-block-str:1070-1071  
#mod-str:1072-1078 #abil-save-slot-str:1079-1079 #abil-skills-slot-str:1080-1082 #stat-block-dex:1083-1084 #mod-dex:1085-1091 #abil-save-slot-dex:1092-1092 #abil-skills-slot-dex:1093-1095 #stat-block-int:1096-1097  
#mod-int:1098-1104 #abil-save-slot-int:1105-1105 #abil-skills-slot-int:1106-1109 #abil-col-2:1110-1110 #stat-block-con:1111-1112 #mod-con:1113-1119 #abil-save-slot-con:1120-1120 #abil-skills-slot-con:1121-1123  
#stat-block-wis:1124-1125 #mod-wis:1126-1132 #abil-save-slot-wis:1133-1133 #abil-skills-slot-wis:1134-1136 #stat-block-cha:1137-1138 #mod-cha:1139-1145 #abil-save-slot-cha:1146-1146 #abil-skills-slot-cha:1147-1160  
#saves-grid:1161-1170 #skills-container:1171-1173 #passive-perception:1174-1193 #ws-hp-banner:1194-1199 #hp-dmg-row:1200-1209 #hp-dmg-body:1210-1230 #death-saves-section:1231-1262 #hp-armor-body:1263-1305  
#hp-hd-body:1306-1319 #hp-rest-body:1320-1347 #class-dev-section:1348-1350 #cd-head:1351-1351 #cd-res:1352-1352 #cd-attn:1353-1354 #cd-about:1355-1363 #ac-formula:1364-1365  
#ac-modifiers:1366-1373 #conditions-grid:1374-1381 #injuries-body:1382-1389 #effects-grid:1390-1397 #resistances-container:1398-1406 #prof-card:1407-1410 #armor-prof-container:1411-1414 #weapon-prof-container:1415-1418  
#tools-container:1419-1422 #languages-container:1423-1430 #companions-list-sheet:1431-1443 #tab-progress:1444-1445 #pg-body:1446-1447 #tab-spells:1448-1450 #spell-stat-card:1451-1472 #spell-mod-display:1473-1478  
#spell-dc-display:1479-1484 #spell-attack-display:1485-1490 #spell-stats-by-class:1491-1502 #spell-slots-card:1503-1507 #spell-slots-visual:1508-1514 #concentration-block:1515-1532 #rd-find-spl-wrap:1533-1533 #prep-counter:1534-1534  
#my-spells-list:1535-1536 #rd-slot-strip:1537-1538 #tab-inventory:1539-1542 #rd-find-inv-wrap:1543-1559 #weight-fill:1560-1594 #inventory-list:1595-1599 #inv-coins-card:1600-1604 #rd-exch:1605-1615  
#inv-pouches:1616-1672 #tab-craft:1673-1674 #tab-notes:1675-1701 #notes-subtabs:1702-1703 #notes-main:1704-1705 #taken-feats-section:1706-1710 #taken-feats-list:1711-1714 #tab-party:1715-1724  
#my-char-card:1725-1738 #allies-list:1739-1753 #npcs-list:1754-1769 #monsters-list:1770-1781 #companions-list-world:1782-1792 #tab-battle:1793-1798 #weapons-list:1799-1801 #ws-card:1802-1804  
#saved-roll-form:1805-1811 #saved-roll-err:1812-1813 #saved-rolls-list:1814-1817 #battle-res-card:1818-1819 #battle-res-rows:1820-1821 #battle-setup-screen:1822-1832 #battle-setup-list:1833-1833 #battle-difficulty:1834-1837  
#battle-tracker-screen:1838-1842 #battle-turn-info:1843-1848 #battle-repeat-strip:1849-1849 #battle-tracker-list:1850-1859 #tab-journal:1860-1874 #journal-list:1875-1881 #screen-itemref:1882-1884 #item-ref-tabs:1885-1890  
#item-ref-weight:1891-1929 #item-ref-slots:1930-1961 #screen-dmref:1962-1964 #dm-ref-tabs:1965-1969 #dm-ref-ed:1970-1970 #dm-ref-cond:1971-1971 #dm-ref-combat:1972-1972 #dm-ref-world:1973-1977  
#screen-wiki:1978-1988 #wiki-jumps:1989-1990 #wiki-body:1991-1996 #screen-craft:1997-1999 #craft-root:2000-2004 #screen-wikiclass:2005-2009 #wikiclass-edition-row:2010-2014 #wikiclass-body:2015-2020  
#screen-wikilore:2021-2025 #wikilore-edition-row:2026-2030 #wikilore-body:2031-2036 #screen-help:2037-2058 #help-wiki-row:2059-2060 #help-about:2061-2084 #help-start:2085-2109 #help-sheet:2110-2133  
#help-progress:2134-2179 #help-spells:2180-2196 #help-inventory:2197-2209 #help-battle:2210-2234 #help-party:2235-2251 #help-notes:2252-2260 #help-journal:2261-2269 #help-planes:2270-2297  
#help-dice:2298-2309 #help-edition2024:2310-2349 #help-data:2350-2366 #help-marks:2367-2389 #conc-details-modal:2390-2400 #conc-detail-duration-row:2401-2408 #conc-detail-desc-row:2409-2418 #add-journal-modal:2419-2442  
#add-npc-modal:2443-2472 #add-ally-modal:2473-2510 #screen-monsters:2511-2523 #srd-monster-count:2524-2524 #srd-monster-results:2525-2529 #srd-npc-modal:2530-2539 #srd-npc-count:2540-2540 #srd-npc-results:2541-2548  
#screen-monsterform:2549-2586 #monster-cr-note:2587-2589 #monster-stats:2590-2591 #monster-saves:2592-2593 #monster-attacks:2594-2617 #screen-rest:2618-2620 #rest-main-screen:2621-2622 #rest-card-short:2623-2625  
#hit-dice-section:2626-2627 #hit-dice-controls-total:2628-2632 #hit-dice-by-size:2633-2638 #rest-card-long:2639-2641 #rest-food-section:2642-2652 #rest-result-screen:2653-2655 #rest-result-details:2656-2664 #screen-levelup:2665-2669  
#lu-screen-multiclass:2670-2671 #lu-mc-current-classes:2672-2674 #lu-mc-new-class:2675-2679 #lu-mc-prereq-warn:2680-2680 #lu-mc-subclass-row:2681-2689 #lu-screen-preview:2690-2722 #lu-slots-card:2723-2724 #lu-slots-info:2725-2728  
#lu-build-hint:2729-2729 #lu-features-container:2730-2738 #lu-screen-choices:2739-2740 #lu-choices-body:2741-2747 #lu-screen-result:2748-2749 #lu-result-title:2750-2750 #lu-result-body:2751-2757 #screen-wildshape:2758-2763  
#ws-limits:2764-2764 #ws-results:2765-2768 #screen-hphistory:2769-2771 #hp-history-list:2772-2777 #asi-modal:2778-2782 #asi-build-hint:2783-2797 #asi-feat-list:2798-2798 #asi-stat-grid:2799-2799  
#asi-preview:2800-2808 #class-choice-modal:2809-2824 #dice-modal:2825-2857 #dice-file-hint:2858-2858 #dice3d-result:2859-2870 #dice-result-display:2871-2884 #dice-pick-hint:2885-2885 #dice-mode-segment:2886-2890  
#dice-formula-panel:2891-2908 #dice-fan:2909-2917 #dice-popover-settings:2918-2965 #dice-popover-history:2966-2977 #dice-history:2978-2986 #screen-spellsearch:2987-2989 #spell-feat-bar:2990-3005 #spell-ver-filter:3006-3012  
#spell-class-filter:3013-3045 #class-filter-legend:3046-3047 #spell-search-count:3048-3050 #spell-search-results:3051-3054 #cast-spell-modal:3055-3059 #cast-spell-options:3060-3062 #add-spell-modal:3063-3102 #new-spell-target-row:3103-3107  
#new-spell-class-chips:3108-3154 #new-spell-mech-fields:3155-3159 #new-spell-mech-dmg-row:3160-3179 #new-spell-mech-half-row:3180-3182 #new-spell-mech-mod-row:3183-3193 #subclass-modal:3194-3204 #subclass-target-row:3205-3206 #subclass-features:3207-3215  
#item-modal:3216-3260 #item-armor-fields:3261-3279 #item-effects-rows:3280-3283 #new-item-target-row:3284-3290 #coin-exchange-modal:3291-3329 #exch-preview:3330-3336 #screen-magiccatalog:3337-3364 #magic-catalog-count:3365-3365  
#magic-catalog-list:3366-3369 #screen-gearcatalog:3370-3374 #gear-packs-list:3375-3388 #gear-catalog-count:3389-3389 #gear-catalog-list:3390-3394 #weapon-modal:3395-3398 #weapon-picker-section:3399-3401 #weapon-filter-chips:3402-3411  
#weapon-presets-list:3412-3412 #weapon-pick-bar:3413-3470 #new-weapon-target-row:3471-3477 #rd-quick-dock:3478-3478 #character-tabs:3479-3497 #quick-roll-strip:3498-3503 #qrs-list:3504-3514 #active-effects-panel:3515-3519  
#aef-list:3520-3526 #hp-toast-container:3527-3529 #add-companion-modal:3530-3546 #companion-familiar-row:3547-3567 #mob-sheet:3568-3571 #mob-sheet-list:3572-3575 #confirm-modal:3576-3589 #avatar-modal:3590-3593  
#avatar-modal-preview:3594-3621 #screen-builds:3622-3649 #bp-list:3650-3654 #screen-buildguide:3655-3657 #bg-body:3658-3662 #screen-buildplan:3663-3665 #bp-plan-body:3666-3670 #screen-abilityinfo:3671-3673  
#ai-body:3674-3678 #screen-abilgen:3679-3681 #ag-body:3682-3686 #screen-books:3687-3689 #books-body:3690-3694 #screen-homebrew:3695-3697 #homebrew-body:3698-3702 #screen-mclayout:3703-3705  
#ml-body:3706-3710 #screen-featureinfo:3711-3713 #fi-body:3714-3718 #screen-creator:3719-3721 #cr-progress:3722-3722 #cr-body:3723-3733 #app-log-panel:3734-3753 #app-log-list:3754-3961  
#notes-entry-modal:3962-4010  

## Функции по файлам (`имя:строка`)

**rules.js** (2156 строк, 152 функций)  
getProficiencyBonus:8 getMod:15 formatMod:16 calculateMaxHP:19 _hpClassEntries:28 rulesMaxHPBase:42 rulesHasClass:57 rulesHitDicePool:62 _hdSizesDesc:70 rulesHitDiceSpentBy:76 rulesHitDiceLabel:100 rulesPickHitDice:110 rulesClampHitDice:122 rulesRitualMinutes:134 rulesHitDieHeal:141 rulesSpendHitDice:147 charClassLevel:173 charHasClass:183 charClassLevelOr:193 charAsiSlots:202 charEpicSlots:217 charSubclassPending:235 charXpNext:248 rulesJackOfAllTrades:259 charClassSubclass:264 rulesHasFeat:273 rulesHasFightingStyle:278 rulesHasDraconicResilience:290 rulesHasDazzlingFootwork:295 rulesRemarkableAthlete:300 rulesUntrainedCheckBonus:306 rulesHasExpertise:313 getInitiativeMod:327 rulesAuraOfProtection:347 rulesClassSaveProf:357 rulesAttuneLimit:365 rulesSoulOfArtifice:371 rulesSaveBonus:376 rulesDivineSmiteFormula:386 rulesDivineStrikeDice:395 rulesHealBonus:410 rulesSkillBonus:416 rulesOrderSkillBonus:423 _rulesCheckBonus:430 rulesCustomSkill:439 rulesCustomSkillBonus:444 rulesPassivePerception:453 rulesSpellStats:457 rulesClassNames:474 rulesClassSpellListKey:478 rulesClassUnarmored:483 rulesHasPactCaster:489 rulesClassRitualCaster:495 _spellStatMod:499 rulesSpellStatsByClass:507 rulesWeaponMods:525 rulesMartialArtsDie:553 rulesActiveEffects:563 rulesWeaponIsThrowable:571 rulesWeaponIsRanged:576 rulesEffectDamageBonus:586 rulesEffectResists:601 rulesOffhandDamageMod:607 armorPenalties:616 rulesItemArmor:631 rulesArmorItem:643 rulesItemEffectActive:661 rulesItemEffects:666 rulesStat:702 rulesStatMod:710 _injuryEffectClean:717 injuriesClean:732 rulesInjuries:748 rulesInjuryEffects:750 _rulesItemAcInto:762 rulesAC:768 charCasterLevel:956 classSpellSlotRow:1000 getMulticlassSpellSlots:1013 rulesApplyFeatureStats:1054 rulesRestoreLevelFields:1071 rulesApplySpellSlots:1090 resolvePactSlots:1114 restoreItemCharges:1124 rulesHitDieSides:1141 rulesShortRest:1147 rulesLongRestBlockReason:1182 rulesLongRest:1195 rulesExhaustionLevel:1267 rulesEffectiveHpMax:1273 _dsReset:1280 _dsCount:1281 _dsFill:1282 _condAdd:1283 _condRemove:1284 rulesIsDead:1286 rulesInjuryHpDead:1291 rulesIsStable:1295 rulesRegainFromZero:1300 rulesSetHp:1306 rulesDamageAfterDefenses:1318 rulesApplyDamage:1330 rulesDeathSaveBlockReason:1367 rulesDeathSave:1374 rulesConditionRollMods:1394 rulesSpeedBonus:1428 rulesEffectiveSpeed:1441 rulesArmorStealthDisadv:1468 rulesFeatPrereqMissing:1477 rulesFeatStatChoice:1504 rulesFeatStatOptions:1512 rulesFeatSlotCount:1525 rulesFeatSpellFits:1530 rulesFeatSpellCandidates:1541 rulesFeatSpellLabel:1545 rulesFeatSpellProgress:1550 rulesFeatClassOptions:1575 rulesFeatFreeResId:1588 rulesResetFeatFree:1591 concSaveParams:1602 rulesCrToXp:1645 rulesCrToProf:1651 rulesCrValue:1658 rulesWildShapeLimits:1669 rulesPolymorphLimits:1693 rulesCombatWildShapeHeal:1698 rulesBeastAllowed:1703 rulesFormStart:1710 rulesFormOwnHp:1724 rulesFormDamage:1729 rulesFormHeal:1744 rulesEncounterMultiplier:1751 rulesEncounterDifficulty:1760 rulesClassLangChoice:1786 getCharClassPairs:1791 charEditionMismatch:1805 findLangInCatalog:1813 ensureLanguagesArray:1825 recalcLanguagesFromSources:1841 add:1846 findToolInCatalog:1893 ensureToolsArray:1905 getBackgroundDef:1926 validateBgStatChoice:1962 parseBackgroundToolEntry:1982 recalcToolsFromSources:1997 add:2002 ensureArmorWeaponFields:2067 recalcArmorWeaponFromSources:2080 addArmor:2086 addWeapon:2087 addSpec:2136

**app-asi.js** (929 строк, 43 функций)  
asiMarkUsed:18 openASIModalForLevel:29 openASIModal:35 closeASIModal:92 buildASIStatGrid:104 getASIMode:125 toggleASIStat:130 updateASIPreview:161 getFeatDef:232 _featPickerList:250 buildFeatList:264 filterFeatList:299 _asiFeatPreview:316 _asiFeatBlocked:340 _featStatPickHtml:353 _asiFeatReady:366 selectFeatStat:370 selectFeat:375 asiPruneToLevel:390 _asiUnlockSheet:403 _asiShowStatModes:412 _statGain:423 applyASI:429 renderTakenFeats:597 removeFeat:656 featSkillPick:685 _agBonus:719 _agPbSpent:730 _agBase:736 _agReady:743 openAbilGen:748 _agInit:758 agSetMode:771 agPb:777 _agSwap:787 agStd:794 agPick:800 agRoll:806 _agCtl:819 owner:830 _agRender:845 agApply:902 _agCommit:910

**app-backup.js** (215 строк, 10 функций)  
_backupLog:26 _backupOpenDb:30 listBackupSnapshots:46 createBackupSnapshot:65 initAutoBackup:106 restoreBackupSnapshot:122 createBackupNow:148 _backupFmtDate:161 toggleBackupPanel:167 renderBackupList:179

**app-builds.js** (1763 строк, 49 функций)  
_withBuilds:7 openBuildPicker:17 setBuildEdition:45 bpRoleLabel:53 renderBuildPicker:61 renderBuildBadge:139 renderEditionBadge:155 openBuildBadgeMenu:168 unlinkBuild:174 _setCharBuildId:184 _stemSet:201 _matchByStems:207 _weaponMatchNames:215 _findWeapon:218 _findArmorPreset:243 placeStartingItem:260 confirmApplyBuild:386 applyBuild:396 _applyBuildCore:419 _pick:923 _glossNorm:1035 _reEscape:1036 _glossEd:1037 _glossBuild:1038 ingest:1040 _glossIndex:1062 glossarizeHtml:1070 _glossPopoverEl:1084 hideGlossPopover:1096 showGlossPopover:1101 _glossBindOnce:1123 openBuildGuide:1154 gx:1177 _list:1178 getBuildLevelRec:1243 getBuildRecChoiceOption:1252 getBuildRecChoiceIds:1260 getBuildRecFeat:1265 getBuildRecAsi:1275 getBuildRecSubclass:1282 parseAsiFromHeadline:1290 _buildFeatNameMap:1304 parseFeatFromHeadline:1346 parseSpellsFromHeadline:1363 getBuildRecSpellObjs:1609 openBuildPlan:1629 _cpSubclassOf:1682 _cpClassSwitch:1693 openClassPlan:1708

**app-cast-effects.js** (352 строк, 16 функций)  
_revertCastInstanceBody:11 removeCastEffectsForSpell:31 clearAllCastEffects:76 expireCastEffectsByUnits:97 setConcentration:115 openConcDetails:149 closeConcDetails:175 endConcentration:183 updateConcentrationDisplay:196 _aefRemainingLabel:236 _aefRowHtml:251 renderActiveEffectsFab:265 toggleActiveEffectsPanel:285 _aefBindOutside:304 advanceActiveEffects:324 removeActiveEffect:336

**app-combat.js** (3562 строк, 164 функций)  
showRollModePopup:10 rollHintText:39 rollD20WithMode:52 formatRollMode:67 formatRollModeLabel:82 showDualDice:89 formatDiceInfoStr:107 rollSavingThrow:120 rollAbilityCheck:135 rollInitiative:149 rollSkillCheck:160 initSaves:179 autoSelectProficiencies:214 initSkills:257 toggleAbilOpen:285 abilityBreakdown:297 openAbilityInfo:330 toggleExpertise:365 loadExpertise:384 renderCustomSkills:401 _customSkillAt:439 toggleCustomSkill:443 rollCustomSkill:453 updateSkillProfCount:462 updateSkillSources:478 updateClassFeatures:502 calculateAC:517 toggleInspiration:578 updateStatusCounter:591 updateStatusBar:605 updateInspirationLabels:647 updateStatDisplay:664 updateAllStatDisplays:669 adjustStat:673 adjustCoin:696 renderCoinMob:710 openCoinSheet:720 setCoinFromSheet:730 updateCoinTotal:737 openCoinExchange:749 closeCoinExchange:754 previewExchange:758 coinExchangeCalc:786 confirmExchange:791 syncClassSelectOptions:816 updateSubclassOptions:836 updateSubclassRecHint:903 featHpPerLevel:918 featHpFlat:927 recalculateHP:936 updateChar:991 toggleProficiency:1058 calcStats:1081 setSpellStat:1157 calcSpellStats:1168 _toggleNonCasterCards:1223 showSpellCasterCards:1234 onRaceChange:1242 renderBooksRow:1377 openMobSheet:1405 closeMobSheet:1412 mobSheetActs:1414 openBooksSheet:1419 toggleCharBook:1430 populateRaceSelect:1449 _packRaceOptions:1495 _speciesEffective:1508 _renderSpeciesBar:1521 _speciesChoiceOptions:1536 toggleSpeciesChoice:1543 syncSpeciesSpells:1557 rollRandomName:1603 pick:1611 build:1612 _raceSkillAllowance:1628 _raceFlexCount:1638 _raceFlexFits:1644 _raceFlexApply:1651 _setExtrasHtml:1661 renderRaceExtras:1670 toggleHalfElfStat:1841 toggleRaceFlexStat:1867 setRaceVariableTrait:1897 _raceSkillSet:1914 _pickHide:1928 _pickExpandBtn:1932 pickExpand:1935 raceLangGoto:1942 toggleRaceSkill:1950 _classSkillList:1979 _skillsFromOtherSources:1992 _skillsByName:2002 _pickCustomSkills:2009 _skillNameBySi:2013 _skillHas:2019 _skillTakenElsewhere:2029 _classSkillHeld:2044 _classSkillSync:2050 renderClassSkills:2081 toggleClassSkill:2128 openRaceFeatModal:2156 removeRaceFeat:2176 applyBasicLockUI:2211 _cwEditionBusy:2245 syncCwEdition:2250 setDraftEdition:2262 updateLockButtonState:2272 lockBasicInfo:2310 unlockBasicInfo:2331 isSheetLocked:2361 sheetLockGuard:2367 applySheetLockUI:2373 _creationTodo:2404 add:2408 src:2409 scheduleCreationTodo:2505 renderCreationTodo:2510 creationTodoGo:2537 openLockSheet:2549 _creationUiReset:2562 _isMobSheet:2563 renderIdentitySummary:2564 toggleIdentityMore:2583 renderProfSummary:2587 toggleProfCard:2602 openAcSheet:2608 _mobMarkClamp:2616 init:2625 lockSheet:2646 doLock:2650 unlockSheet:2663 onBackgroundChange:2684 _bgSkillsOf:2729 _bgUncheckOld:2736 _bgCheckSkills:2744 renderBackgroundFeature:2757 _bgStatShort:2802 populateBackgroundSelect:2805 _bgRevertStatChoice:2836 _bgAppliedStat:2849 _bgApplyStat:2854 setBgStatMode:2866 toggleBgStat:2878 _bgAfterStats:2901 _bgRevertFeatEffects:2912 syncOriginFeat:2937 toggleBgCustom:2973 _toggleBgCustom14:3009 toggleBgSkillPick:3054 _renderBgCustom14:3079 giveBackgroundEquipment:3116 renderBackgroundExtras:3161 _armorFromSelect:3269 renderArmorSelect:3281 onArmorPick:3316 onShieldPick:3330 onArmorChange:3349 onManualAC:3378 onManualMaxHP:3385 calcCoinWeight:3408 getActiveConditionsForRender:3422 toggleConditionsPopup:3451 closeConditionsPopup:3463 renderConditionsPopup:3469

**app-conditions.js** (732 строк, 46 функций)  
renderResistances:9 addResistance:58 removeResistance:82 applyDamageResistance:91 conditionShortName:98 _condMatches:121 setConditionsSearch:126 toggleConditionsActiveOnly:127 renderConditionsGrid:133 toggleConditionDesc:186 toggleEffectDesc:194 initConditions:201 getExhaustionLevel:233 adjustExhaustion:240 updateExhaustionDisplay:266 toggleCondition:287 updateConditionsCount:315 loadConditions:324 refreshSaveBonuses:334 _fxMatches:351 setEffectsSearch:356 setEffectsType:357 toggleEffectsActiveOnly:365 renderEffectsGrid:371 initEffects:454 toggleEffect:474 updateEffectsCount:506 loadEffects:515 injuryEffectLabel:524 _injuryTable:532 _injuryTables:534 _injuryTableBy:542 _injuryRowFor:546 _injuryFormHtml:550 renderInjuries:572 _injuriesChanged:603 injuryAdd:612 injuryAddFromTable:622 injuryRollTable:630 injuryAddPick:640 injuryFormTarget:646 injuryFormToggle:650 _injuryFormEffect:657 injuryFormSave:667 injuryRemove:712 injuryDay:721

**app-core.js** (2022 строк, 100 функций)  
$:8 fmtNum:10 getCurrentChar:15 openModal:17 _syncModalOpenFlag:26 closeModal:35 debounce:46 localDateStamp:69 migrateToMulticlass:80 syncClassFields:94 isMulticlass:102 getClassLabel:107 getClassLine:116 checkMulticlassPrereqs:126 check:129 autoFillItemWeight:173 setItemQty:190 _openFromLaunchParams:273 _craftPlural:285 renderCraftHub:286 openCraftScreen:302 _blockSaving:315 _loadCharsSafe:329 _onStorageChange:344 _stampCurrentCharUpdated:363 saveToLocal:377 initPersistentStorage:401 _formatStorageBytes:422 updateStorageStatus:430 currentScreenName:492 screenBack:498 _modalVisible:517 _closeOpenModals:520 headerBack:530 _rdScreenOpen:558 initRdScreens:561 _screenMotionOk:616 _screenGhostDrop:622 _screenGhostStart:634 _screenEnter:652 _purgeDraftChars:663 showScreen:676 updateHeaderTitle:791 syncDrawerHeader:845 switchTab:857 _rdSheetView:897 openDrawer:916 closeDrawer:929 showCharacterNav:941 hideCharacterNav:949 isInteractive:969 currentActiveTab:992 scrolledDown:1057 closeAction:1064 reset:1071 end:1104 createNewCharacter:1124 getClassColor:1147 getClassIcon:1163 getAbilityIcon:1170 getConditionIcon:1185 getConditionChipIcon:1209 getSpellClassIcon:1227 getSchoolSlug:1244 getSchoolIcon:1248 stripLeadingEmoji:1261 formatTimeAgo:1265 setCharSort:1279 setCharSearch:1286 duplicateCharacter:1290 exportOneCharacter:1302 toggleCharSelectMode:1314 _charSelectedList:1323 _updateCharSelectBar:1326 toggleCharSelected:1343 charSelectAll:1347 _charSelectEmptyToast:1352 exportSelectedCharacters:1355 duplicateSelectedCharacters:1362 deleteSelectedCharacters:1377 updateCharCounter:1395 onDragStart:1412 onDragOver:1413 onDrop:1414 renderCharacterList:1425 renderCharPlate:1520 deleteCharacter:1583 showConfirmModal:1597 safeSet:1651 safeSetChecked:1655 loadCharacter:1664 showToast:1859 showFieldError:1879 clearFieldError:1901 toastAddAction:1911 emptyStateHtml:1929 openHPHistory:1940 closeHPHistory:1968 updateVersionBlock:1973 forceAppUpdate:2004

**app-craft-env.js** (809 строк, 118 функций)  
$:12 SV:13 ED:14 day:15 pl:16 trH:17 rests:18 sg:19 encOff:20 E:21 pt:35 empty:36 restLeft:37 pcOf:40 chk:45 dcOf:51 dcWhy:52 chance:53 risk:55 crn:61 img:64 herb:69 trail:74 head:100 grows:104 place:109 sum:123 gotHtml:128 gotTxt:131 cardTxt:132 pick:143 known:150 lootHint:151 lootCh:155 fightHtml:156 cutHtml:163 take:167 toBattle:177 toTracker:186 runHtml:191 road:216 roadSet:234 longRest:241 lineOf:248 start:256 go:263 finish:274 M:287 money:293 igAll:294 rar:295 price:296 hd:297 buySum:298 stock:299 item:300 purse:301 setCoins:302 pay:308 gain:309 hagB:317 bagN:323 about:324 waitTxt:330 mkTile:331 tiles:336 seen:340 hagTxt:346 mkBar:347 mkRoll:355 mkTown:363 bar:375 mkBuyBar:380 focusQ:393 mkBuy:394 mkPick:406 sellSum:414 sells:415 mkSellTile:416 mkSell:421 mkSellBar:426 mkDoSell:434 knows:448 orderable:449 dep:450 mkOrd:451 mkOrdBar:463 mkOrdAct:468 mkClick:491 townSet:503 markup:511 seg:521 render:524 inert:557 home:561 open:562 close:574 act:580 FT:608 shown:609 fr:610 dn:611 frLim:612 stTxt:613 nextTxt:621 daysTxt:627 secOf:632 pass:633 tile:641 bagRender:648 sheetBody:660 sheetAct:681 openSheet:697 closeSheet:698 bagOpen:705 bagClose:715 bagMarkup:721 bagBind:732

**app-craft.js** (2388 строк, 251 функций)  
anDef:17 anLoad:18 dpr:25 anT:26 K:62 fmt:63 gp:64 plural:65 rgbOf:66 rgba:67 mixc:68 ease:69 back:70 now:71 rad:72 same:73 defaults:76 loadSV:80 svFor:106 saveSV:121 batchMax:129 batchN:130 isH:131 FT:132 eqNow:133 TU:147 UP:148 HP:149 known:157 learned:158 thinSet:159 recJ:160 parOf:161 catHas:162 curCh:164 condsOf:165 lockWhy:167 bookPlan:173 daysTxt:174 costLine:175 payBook:180 ownAt:196 hintCap:197 setEd:199 setLevel:200 seeSet:209 hzSee:215 markSeen:216 hzEff:219 hzText:229 ingLine:233 lineEff:234 qLow:240 forecast:241 statusText:251 cellText:267 btn:285 chk:288 markup:289 seg:316 stOf:330 catSec:331 byOrd:332 igImg:336 catImg:342 renderShelf:343 pickIng:360 hexAt:368 edge:373 dpath:378 star:379 tlabel:384 arcText:388 rock:397 poly:412 dot:418 crossMark:419 setCam:425 camTarget:435 geo:440 unitToHex:444 fit:450 paintRim:458 ringMarks:485 paintMap:505 fogCells:535 paintFog:545 drawTex:564 tween:570 wait:582 ripple:583 burst:584 swirl:588 dropIn:593 walkCells:602 bumpFx:614 resetAll:622 eqOk:637 canUse:644 doDrop:651 doStir:676 doWater:687 doStill:698 doSettle:709 settleAt:715 afterAct:723 hzLog:728 hazStep:730 renderHz:757 pourCtx:769 pourCalc:770 doPour:792 finishSpoiled:801 hzSum:807 payAndGive:814 giveInv:815 showResult:827 nbCap:859 nbUsed:860 nbLeft:861 bookEd:862 nbStack:864 nbParse:869 nbPast:876 nbFill:882 nbAdd:900 nbTo:901 nbScroll:902 nbCards:903 nbRender:925 nbBtn:954 nbInert:960 nbOpen:964 nbClose:972 nbIdle:978 nbGo:979 nbInit:1015 d20:1061 kitBonus:1062 chips:1063 potById:1064 bagEd:1065 guessText:1066 bookNote:1068 learn:1076 identAfterPour:1086 renderProbes:1099 openSheet:1105 closeSheet:1111 say:1116 renderSheet:1117 sheetAct:1143 identInit:1164 igS:1181 igEasy:1189 potKn:1190 igCat:1191 igCatKn:1192 kF:1193 kP:1194 igMark:1195 igZ:1196 igSteps:1202 igScan:1204 esc:1221 qDia:1222 bkPots:1223 bkCard:1237 bkCost:1246 autoBtn:1252 bkSay:1258 brewAuto:1259 knTer:1291 mkG:1294 knWhere:1295 knPic:1303 knTile:1304 knList:1305 knMap:1325 knMove:1335 knFresh:1340 knPage:1344 bkRender:1359 bkInert:1367 bkFocus:1371 subClose:1373 bkOpen:1379 bkClose:1388 knBack:1393 bkInit:1394 update:1427 fillRc:1452 rcEsc:1464 rcRow:1465 rcOpen:1470 rcClose:1480 rcInit:1481 fitRc:1491 syncSettings:1498 batchSeg:1504 sgn:1510 bindSettings:1511 liquidFx:1537 shader:1630 glOk:1636 liquidGL:1659 fireOk:1696 fireFx:1715 lockFx:1749 targetsFx:1754 hazardFx:1765 zoneFx:1781 trailFx:1798 hintFx:1805 ripplesFx:1819 markerFx:1836 pickFx:1850 txtFx:1855 fallFx:1859 kbInit:1873 kbPath:1877 kbColor:1882 flaskFx:1897 particlesFx:1942 frame:1957 startLoop:1992 cellInfo:1995 bindCanvas:2002 mqOn:2027 bindLayout:2028 bindActions:2045 stDiffNow:2076 stHzNow:2077 stTake:2079 stBrew:2087 stPot:2088 stMarkup:2094 stRender:2114 stInert:2137 stOpen:2141 stClose:2148 bookNeed:2155 stBookUpd:2160 bookPour:2177 stWorld:2198 stDraw:2213 stInit:2254 build:2284 bindChar:2319 warmPics:2333 putInv:2361

**app-creator.js** (1167 строк, 111 функций)  
_crChar:27 _crVisible:31 _crStepIndex:37 openCharOrCreator:43 openCreator:48 creatorRender:58 creatorRefresh:82 _crSyncNext:86 creatorHostsPanels:98 creatorSpellRoom:103 _crLockIndex:112 _crRenderFrozen:117 _crGo:122 creatorNext:136 creatorPrev:143 creatorExit:146 creatorManual:149 _crLeaveToSheet:151 _crSetField:167 _crValidBase:177 _crSeg:182 _crRenderBase:195 creatorSetEdition:216 creatorSetName:223 creatorRollName:228 creatorSetGender:236 creatorSetLevel:241 _crCard:255 _crSelectOptions:263 _crRaceData:279 _crSpeciesSingles:284 _crValidRace:288 _crRaceMeta:295 _crRaceDesc:309 _crRenderRaceList:315 _crRenderRace:337 creatorRaceSearch:371 creatorPickRace:378 creatorPickSpeciesOpt:385 _crClassMeta:409 _crSubclassOpen:420 _crValidClass:425 _crBuildsFor:430 _crRenderClass:437 creatorPickClass:485 creatorPickSubclass:495 creatorPickBuild:502 _crBgDef:512 _crFeatName:516 _crValidBg:521 _crBgMeta:530 _crRenderBg:542 _crRenderBgStats:564 _crChip:601 creatorPickBg:605 creatorBgStatMode:612 creatorBgStat:613 creatorBgCustomStat:614 creatorBgCustomFeat:615 _crRenderAbil:623 _crAfterAbil:627 _crValidAbil:633 _crLeaveAbil:637 _crTodo:664 _crValidChoices:668 _crRenderChoices:670 _crAfterChoices:678 _crMount:689 _crUnmountPanels:700 creatorChoicesSync:713 _crTodoGo:728 _crGoTo:732 _crRenderMastery:742 creatorToggleMastery:754 _crRenderClassChoices:767 _crTargetLevel:785 _crLevelPending:787 _crValidLevels:791 _crRenderLevels:795 _crAfterLevels:803 creatorLevelsSync:819 creatorHpMode:837 creatorLevelUp:839 _crRollLevelHp:852 _crSpellRows:868 _crSpellRow:886 _crValidSpells:890 _crListRoom:895 _crBuildSpells:905 push:909 _crHasSpell:919 _crRenderSpells:923 _crRenderMySpells:950 creatorRemoveSpell:972 creatorOpenSpells:981 creatorToggleSpellPrep:985 creatorAddBuildSpells:995 _crGearTodo:1021 _crValidGear:1025 _crRenderGear:1027 creatorGearSync:1033 _crBgEquip24:1047 _crRenderPersona:1067 creatorSetAlign:1084 creatorSetDeity:1091 creatorPersonaGen:1093 creatorPersonaVariant:1100 put:1109 _crRenderSummary:1122 _crSummaryTodo:1148 _crGoStep:1159

**app-desktop.js** (524 строк, 15 функций)  
syncFromStatusBar:142 syncStrip:201 setRailOpen:212 syncRdToggles:219 _esc:239 _stripEmoji:245 _condIcon:249 setRowExpanded:255 collapseRow:261 renderRrConditions:263 renderRailSlots:309 renderRailConc:351 updateRailHpRow:366 rrApplyHP:381 init:394

**app-dice.js** (1717 строк, 83 функций)  
openDiceModal:6 _prewarmDiceBox:60 openDiceModalForRoll:75 closeDiceModal:82 _diceModalActive:98 showDiceRollOverlay:104 hideDiceRollOverlay:118 toggleDicePopover:126 closeDicePopovers:149 clearDiceHistory:159 _diceHistoryRefresh:175 resetDiceResult:181 _updateDiceHistoryBadge:193 rollCustomFormulaFromMain:206 diceInsertToken:210 diceFormulaBackspace:216 setDiceMode:235 rollDiceWithSelectedMode:242 rollDice:246 _quickRollCompute:341 _quickRollModStr:360 _emitDiceRolled:366 _setDiceSettled:374 _setSettledDice:384 _quickRollRecord:401 _quickRollInfoText:408 _quickRollToastText:415 _rollSrc:433 quickRoll:440 renderQuickRollStrip:501 updateQuickRollStripVisibility:524 dismissQuickRollStrip:540 openDiceRollHistory:545 drawDiceSVG:558 _waitDiceBoxModule:577 _diceLsGet:597 _getAccentColor:605 _getDiceTheme:624 _getDiceThemeColor:631 setDiceTheme:634 _syncDiceThemeButtons:640 _getDiceBg:650 setDiceBg:657 _syncDiceBgButtons:663 _diceDbg:673 _initDiceBox:678 _diceFaceValue:773 animateDice3d:795 animateDice2d:999 buildDie:1025 tick:1093 _applyDiceCritGlow:1116 parseDiceFormula:1137 _formulaCanon:1173 _renderFormulaResult:1185 rollFormula:1221 _rollFormulaFrom:1303 _diceFieldErrOpts:1318 diceFormulaBlur:1324 rollCustomFormula:1334 renderDiceHistory:1337 createParticles:1363 _diceShapeSvg:1397 renderDiceFan:1404 _paintSelectedDie:1423 _diceHeroSvg:1447 _paintDiceMode:1457 selectDie:1472 rollSelectedDie:1491 toggleDiceFormulaPanel:1500 _savedRollFormula:1519 _savedRollsClean:1522 _savedRollNewId:1537 _savedRollLabel:1540 renderSavedRolls:1544 savedRollRoll:1564 savedRollTap:1571 savedRollEdit:1587 savedRollCancel:1604 savedRollSubmit:1609 savedRollDelete:1630 savedRollFromDice:1648 _diceHotkeys:1669

**app-help.js** (1396 строк, 60 функций)  
openHelp:12 openTabHelp:19 closeHelp:27 switchHelpSection:46 getHelpFlag:111 setHelpFlag:115 welcomeGoStep:121 showWelcome:131 closeWelcome:138 welcomeContinue:144 welcomeSkipExperienced:150 welcomeBack:156 welcomeFinish:163 dismissWelcome:196 maybeShowWelcome:199 restartOnboarding:204 _tourWide:241 _ensureTourDom:244 _resolveTarget:285 _tourFirstVisible:300 _tourAnyModalVisible:320 _tourModalOpen:326 _tourStartWhenClear:338 startTour:350 startListTour:363 startSheetTour:367 _tourTyping:379 maybeStartSheetTour:384 startCreatorTour:407 maybeStartCreatorTour:412 _buildCreatorSteps:424 _leaveHelpForTour:435 restartTour:442 startTabTour:471 maybeStartTabTour:490 tourNext:517 tourPrev:522 endTour:528 _showTourStep:538 _setBox:602 _computeTourBoxes:618 snap:620 corner:633 _layoutTourCorners:655 _layoutTour:672 rectOf:689 _onTourKey:815 _onTourReflow:821 _bindTourGlobal:827 _unbindTourGlobal:832 _buildListSteps:843 _buildSheetSteps:893 _buildStatsSteps:1003 _buildProgressSteps:1044 _buildSpellsSteps:1102 _buildInventorySteps:1145 _buildBattleSteps:1191 _buildNotesSteps:1266 _buildPartySteps:1307 _buildJournalSteps:1365

**app-home.js** (289 строк, 16 функций)  
getLastCharacter:22 _homeCantripCount:34 _homeHeroChips:48 _homePlural:68 _homeHeroSig:80 _homeHeroSubtitle:92 renderHomeHero:109 _homeSyncMenu:178 toggleHomeSection:204 homeContinue:221 openDataModal:233 closeDataModal:238 homeExportPdf:248 openAboutModal:262 closeAboutModal:269 _homeSyncContinue:274

**app-hp.js** (2149 строк, 76 функций)  
openRestModal:6 closeRestModal:11 showRestMain:18 showShortRestInfo:33 showLongRestInfo:34 selectRestType:36 _restResNames:53 _restResLine:72 _restSlotsSpent:78 _restRecoveries:85 _restRecoveryHtml:98 _restRefreshRecovery:103 _renderRestPreview:107 _restHasSlots:145 showRestResult:151 adjustHitDice:161 _restHitDiceChosen:173 adjustHitDiceSize:180 updateHitDiceInfo:187 _restCraft:221 confirmRest:241 openLevelUpModal:339 _showMulticlassScreen:370 luPickAnotherClass:415 openMulticlassNewClass:422 confirmMulticlassNewClass:481 _showLevelUpPreview:492 closeLevelUpModal:676 confirmLevelUp:689 _luShowResult:824 luFinishChoices:890 luRefreshChoices:902 luSetSubclass:909 luApplyFeatById:929 luApplyAsi:975 _luFeatChoiceAt:996 _luChoiceOpensAt:1005 _luSub:1011 _ccDefsFor:1015 _luAsiDone:1026 _luBuildFor:1032 luApplyAllRecommendations:1038 _luSpellGainParts:1160 pluralRu:1165 delta:1169 _luResMap:1190 luBuildChoicesScreen:1201 recBadge:1211 luAddRecommendedSpells:1371 luGoToSpellsTab:1399 openLevelDownConfirm:1411 confirmLevelDown:1456 loadDeathSaves:1489 toggleDeathSave:1533 resetDeathSaves:1550 updateHPDisplay:1563 hpToggleRow:1655 hpSetRowOpen:1664 updateHPSummary:1672 updateHPRows:1736 quickHP:1754 setHPAbsolute:1880 addHPHistory:1905 _hpUndoPrepare:1922 _hpUndoConcSnap:1942 _hpUndoConcRestore:1959 undoHPChange:1982 showHPToast:2012 applyCustomHP:2030 saveTempHP:2047 rollHitDieQuick:2061 renderHitDiceIcons:2093 rollDeathSave:2107 _luSlotPart:2138 _luIsPact:2141 _luPactPart:2142

**app-inventory.js** (2594 строк, 145 функций)  
filterInventory:6 _isBackpackOff:26 _isItemActive:29 toggleBackpackOff:34 rdInvStatus:46 getSlotsTotal:59 calcUsedSlots:69 updateSlotsDisplay:85 renderPouches:131 renderInventory:152 toggleInvItem:284 editItemDirect:289 deleteItemDirect:290 updateInventoryWeight:311 countAttuned:346 _hasAttunable:356 toggleAttuned:363 updateAttuneCount:386 adjustItemCharges:397 openItemModal:413 closeItemModal:490 syncItemArmorFields:495 syncWornArmor:507 submitItem:536 itemEffectsClean:626 itemEffectsLabel:648 _itemEffectRowHtml:661 itemEffectsRender:677 itemEffectAddRow:681 _itemEffectSync:685 itemEffectsRead:691 itemEffectsRefresh:700 openMagicCatalog:715 closeMagicCatalog:732 _magicCatalogAll:738 renderMagicCatalog:742 fillFromMagicItem:776 openGearCatalog:830 closeGearCatalog:846 renderGearPacks:851 renderGearCatalog:861 fillFromGearItem:889 addPackToInventory:912 rollTrinket:934 _weaponPresets2024:970 _weaponMasteryGrant:991 getWeaponMasteryLimit:1016 weaponMasteryPending:1020 canMasterWeapon:1025 getWeaponMasteryProp:1034 isWeaponMastered:1041 toggleWeaponMastery:1044 toggleWeaponThrown:1063 _weaponCatalog:1071 renderWeaponPresets:1090 filterWeaponPresets:1157 toggleWeaponFilter:1161 fillWeaponPreset:1168 _resetWeaponForm:1186 openWeaponModal:1208 closeWeaponModal:1218 editWeapon:1226 deleteCustomWeapon:1257 _weaponPresetByName:1283 checkWeaponProficiency:1290 submitWeapon:1318 weaponRowTap:1418 renderWeapons:1432 isLightWeapon:1538 toggleTWFStyle:1543 rollTWFAttack:1551 _weaponDamageRoll:1599 _weaponDmgCaption:1621 _weaponFxTag:1630 rollTWFDamage:1635 _unarmedStrike:1650 _weaponAt:1655 rollWeaponAttack:1659 _attackBonusTail:1721 rollWeaponDamage:1725 _canDivineSmite:1758 openDivineSmite:1762 _divineSmite:1786 rollDivineStrike:1820 removeWeapon:1838 _invDndInit:1872 _invClearIndicators:1901 _invSetIndicator:1910 _invCleanup:1915 _invCancelDrag:1922 _invMoveItem:1930 _invCommitDrop:1947 invDragStart:1968 invDragOver:1978 invDragLeave:1995 invDrop:1999 invDragEnd:2005 invTouchStart:2012 invTouchMove:2028 invTouchEnd:2060 quickSlotsClean:2082 quickSlotIconValid:2099 quickSlotAutoIcon:2105 _qsList:2124 _qsFindItem:2128 _qsFindSpell:2138 _qsResolve:2143 _qsItemQid:2146 _qsQty:2150 _qsConsumable:2154 quickSlotIndex:2160 quickSlotAdd:2166 quickSlotRemove:2176 quickSlotPrune:2183 _qsBusy:2190 quickSlotConsume:2196 _qsHealFormula:2207 quickSlotUse:2213 quickSlotToggle:2239 _qsBtnHtml:2273 quickSlotIconPickFor:2280 quickSlotIconPick:2287 quickSlotIconClose:2324 quickSlotIconSet:2329 quickSlotIconUpload:2342 quickSlotIconEncode:2358 quickDockEdit:2377 quickDockCancel:2378 quickDockHint:2379 quickDockRemoveAt:2383 quickDockReplaceAt:2391 _qsRefreshCards:2402 renderQuickDock:2407 _rdNorm:2460 _rdMatch:2461 _rdFindRows:2466 byPrefix:2471 rdFindRender:2515 rdFindFocus:2527 rdFindBlur:2537 rdFindKey:2543 _rdReveal:2551 rdFindPick:2556 rdExchPreview:2572 rdExchange:2587

**app-io.js** (2543 строк, 153 функций)  
_buildExportPayload:9 exportData:25 _isValidImportedChar:39 _importNum:49 _sanitizeImportedChar:50 _sanitizeHpEntry:109 _normalizeImportedSpell:118 _isValidImportedSpell:129 _collectCharUserSpells:133 _ingestImportedUserSpells:151 _spellBaseById:197 _unpackSpell:205 _countUnresolvedSpells:227 _unresolvedNote:235 _importTooNew:240 _packSpell:249 _packCharForExport:260 _unpackCharSpells:267 _buildCharEnvelope:273 _buildCharsEnvelope:290 _charExportFileName:316 _downloadText:319 _shareableFile:330 shareOneCharacter:341 copyCharToClipboard:358 pasteCharFromClipboard:371 _extractCharsFromImport:389 _applyFullRestore:401 _warnEditionMix:450 run:451 importData:466 importOneCharacter:526 _importOneCharText:543 _consumeLaunchFiles:626 _importLaunchText:659 exportSpells:666 importSpells:675 exportSessionLog:748 _packStr:774 _packSlug:775 customWeaponsClean:779 packItemsClean:803 packSkillsClean:826 _packStatList:845 _packStrList:850 _packLevelInt:855 _packLevelTable:857 _packKnownTable:866 _packResMaxOk:875 _packTools:880 _packArmorList:889 _packWeaponList:890 packClassClean:891 packClassesClean:986 _packFeet:998 packRaceClean:999 packRacesClean:1026 _packRaceToTables:1038 packItemFromInv:1063 packInjuryDie:1073 packInjuriesClean:1074 _packNameList:1092 _normalizePack:1102 _packsClean:1141 _packChars:1150 packsUsage:1152 _packSummary:1163 _packVersionCmp:1178 loadPacks:1186 savePacks:1203 importPackText:1220 _importPackParsed:1225 packCatalogClean:1260 packCatalogState:1274 _packCatalogGet:1279 loadPackCatalog:1286 installCatalogPack:1294 _packsSync:1305 packByCode:1316 packBookCodes:1323 _packLabelName:1329 _edWithPacks:1333 _edWithCustomClasses:1390 isCustomClass:1407 packClassFeaturesParse:1411 packClassFeaturesText:1425 packClassNameTaken:1431 charCustomClassSave:1439 charCustomClassDelete:1453 _edWithCustomRaces:1462 isCustomRace:1481 packRaceNameTaken:1485 charCustomRaceSave:1494 charCustomRaceDelete:1512 _packClassToTables:1525 packWeapons:1579 packItems:1602 _packSpellSuffix:1627 _packIdHash:1628 _packSpellsAll:1633 packSpells:1660 charCustomSkillRows:1668 setCustomSkill:1697 packProfNames:1709 _packStrList:1727 _packStatMap:1731 _packStrMap:1740 packBuildClean:1751 _packBuildsAll:1800 packBuilds:1819 packBuildById:1822 charBuildDraft:1828 packBuildPlanText:1865 packBuildPlanParse:1870 packAddBuild:1885 exportPack:1901 _b64urlFromBytes:1915 _bytesFromB64url:1920 _packStreamBytes:1926 packLinkEncode:1930 packLinkDecode:1936 packLinkUrl:1949 _consumeLaunchPack:1953 packEdit:1968 _packClassRenames:1994 _packRaceRenames:2005 _packRaceMoves:2016 _packClassMoves:2032 _packUpsert:2047 packAddEntry:2051 packName:2060 createPack:2064 deletePack:2077 packTargetFill:2096 charHomebrew:2109 extractCharHomebrew:2132 _charSubclassNames:2154 _charRenameSubclass:2162 _packWeaponFor:2167 _packItemFor:2170 _packItemSync:2175 _charPackUse:2193 _charPacksClean:2264 _charPacksStamp:2276 _charPackParts:2287 _mergePackParts:2298 _syncPackCopies:2318 _importCharPackParts:2389 _packFixClassNames:2483 _packFixRaceNames:2500 _charRenameRace:2514 _charRenameClass:2519 _packFixSubclassNames:2529

**app-log.js** (398 строк, 23 функций)  
now:32 fmtTime:34 safeData:45 push:66 schedulePersist:88 loadPrevious:104 newId:111 lineToText:117 jsonShort:122 appVersion:128 exportText:134 matchFilter:236 rowHtml:245 esc:257 renderAll:262 onNewEntry:274 openPanel:289 closePanel:298 copyAll:304 fallbackCopy:314 downloadAll:324 showPrevious:336 wirePanelButtons:350

**app-migrate.js** (1144 строк, 2 функций)  
migrateCharacter:6 _backfillHomebrewFlag:1136

**app-notes.js** (1561 строк, 79 функций)  
renderNotes:43 _renderNotesSubtabs:62 notesSwitchTab:84 _renderNotesMain:96 _findTab:114 _getSectionVariants:133 onGenderChange:144 _renderSectionsView:174 _renderVariantsPanel:229 _renderMdToolbar:254 notesToggleSection:286 notesToggleVariants:302 notesPickVariant:314 notesRegenerateAll:325 _notesHasBuildVariants:363 _ngRaceKey:372 _notesGenVariants:382 pick:389 join:390 many:391 list:399 notesGenerate:420 _notesSyncGenBtn:455 notesPickRandomVariant:460 _applyVariantToSection:473 _setSectionText:487 _mdToHtml:502 closeLists:514 _countStats:554 _bindSectionInputs:561 _updateStats:574 _notesHotkeys:583 notesMdInsert:598 wrap:607 linePrefix:614 notesTogglePreview:664 notesUpdateSection:683 _syncTakenFeatsLocation:698 _renderEntriesView:711 _renderEntryCard:766 atRefs:774 notesToggleEntryBody:820 notesPinDragStart:834 notesPinDragOver:844 notesPinDragLeave:853 notesPinDrop:858 notesPinDragEnd:868 _notesReorderPinned:877 notesSetTagFilter:905 notesJumpToNpc:911 notesOpenEntryModal:939 notesCloseEntryModal:974 _notesRenderModalTags:979 notesAddModalTag:991 notesModalTagKeydown:1001 notesRemoveModalTag:1005 notesSaveEntryModal:1011 notesDeleteEntry:1059 notesTogglePin:1080 _notesLogJournal:1115 notesSearchInput:1141 notesSearchKeydown:1148 _hlText:1166 _renderSearchResults:1184 notesClearSearch:1263 notesToggleMenu:1274 _notesMenuClose:1289 notesMenuAction:1295 _notesCharName:1310 _notesTriggerDownload:1315 notesExportMd:1323 notesExportJson:1368 _notesSanitizeEntry:1380 _notesFileTooBig:1391 notesHandleImportJson:1399 _notesApplyImport:1420 notesHandleImportMd:1460 notesPrint:1496 _notesFlashSaved:1527

**app-party.js** (2425 строк, 173 функций)  
getMonsterTypeIcon:37 saveParty:59 saveBattle:64 getMonsterIcon:71 getFactionColor:72 getFactionLabel:77 getStatusColor:83 openPartyTab:89 renderMyChar:97 renderAllies:131 _pentLabel:161 _pentOpen:201 _pentClose:221 _pentSave:226 _pentDelete:252 _pentStatus:261 _pentExport:266 _isValidPentry:273 _pentSafeIcon:278 _pentNormalize:283 _pentImport:306 openAddAllyModal:347 openEditAllyModal:348 closeAddAllyModal:349 saveAlly:350 deleteAlly:351 setAllyStatus:352 exportAllies:353 importAllies:354 openAddNPCModal:356 openEditNPCModal:357 closeAddNPCModal:358 saveNPC:359 deleteNPC:360 setNPCStatus:361 exportNPCs:362 importNPCs:363 openAddMonsterModal:365 openEditMonsterModal:366 closeAddMonsterModal:367 saveMonster:368 deleteMonster:369 setMonsterStatus:370 exportMonsters:371 importMonsters:372 _monSigned:379 _monFormFill:380 _monFormStat:396 monsterFormRefresh:397 toggleMonsterSave:413 monsterAddAttackRow:414 _monFormRead:426 _monFormApply:440 monsterSaveBonus:451 monsterStatBlockHtml:456 monsterRoll:482 monsterAttackRoll:486 _monCatalog:497 _monCatalogIndex:503 _monCatalogPut:509 deleteCatalogMonster:519 addMonsterFromCatalog:531 _npcAttColor:551 renderNPCs:557 renderMonsters:598 _openSrdMonsterPickerLazy:653 openSrdMonsterPicker:663 openSrdMonsterPickerForBattle:665 _openSrdMonsterPickerCore:670 closeSrdMonsterPicker:713 setSrdMonsterSearch:718 setSrdMonsterCr:719 setSrdMonsterEdition:720 renderSrdMonsterPicker:722 addMonsterFromSRD:792 openSrdNpcPicker:833 _openSrdNpcPickerCore:842 closeSrdNpcPicker:863 setSrdNpcSearch:865 setSrdNpcAtt:866 renderSrdNpcPicker:868 addNpcFromSRD:899 openBattleTab:929 buildBattleSetupList:942 setBattleSearch:962 toggleBattleSection:963 renderBattleSetup:968 battleEncounterInput:1016 renderBattleDifficulty:1036 toggleBattleCheck:1061 battleDragStart:1066 battleDragOver:1067 battleDrop:1068 battleDragEnd:1076 rollInitiativeValue:1081 sortParticipantsByInitiative:1086 _findPartyMonster:1093 _participantCombatMeta:1103 _makeBattleParticipant:1128 _battleParticipantHP:1141 _addSrdMonsterToBattle:1152 _addCatalogMonsterToBattle:1182 craftEncounterToBattle:1207 _participantStatBlock:1246 startBattle:1254 getParticipantDesc:1276 showTrackerInfo:1299 getSelfStatusFromHP:1343 syncSelfBattleStatus:1360 renderBattleTracker:1370 renderBattleCastPanels:1463 _battleCondList:1505 _battleCondSet:1513 _battleCondMeta:1518 _battleCondDots:1521 openBattleCondPicker:1535 closeBattleCondPicker:1540 _renderBattleCondPicker:1545 toggleBattleCondition:1592 adjustBattleExhaustion:1607 adjustBattleHP:1626 setBattleHP:1640 setBattleHPMax:1671 setBattleInitiative:1682 rerollInitiative:1694 battleRollD20:1706 removeBattleParticipant:1711 setBattleStatus:1729 _battleStatusFromHp:1739 _battleSyncHpStatus:1749 offerCastDamageToBattle:1760 _castDamageTargets:1777 _castDamageAmount:1783 _renderCastDamageModal:1789 setCastDamageHalf:1852 toggleCastDamageTarget:1860 _castDamageHit:1870 applyCastDamageToTarget:1883 applyCastDamageTargets:1893 closeCastDamageModal:1903 _castHealTargets:1912 offerCastHealToBattle:1918 _renderCastHealModal:1926 toggleCastHealTarget:1971 applyCastHealTargets:1978 closeCastHealModal:2000 _castDebuffTargets:2021 offerCastDebuffToBattle:2027 _renderCastDebuffModal:2043 toggleCastDebuffTarget:2099 pickCastDebuffTarget:2109 applyCastDebuffTargets:2118 closeCastDebuffModal:2146 _battleDebuffChips:2155 removeBattleDebuff:2172 removeBattleDebuffsForSpell:2185 clearAllBattleDebuffs:2200 _logTurn:2205 _battleNewRound:2212 nextTurn:2220 _battleEconomyRow:2236 toggleBattleEconomy:2248 resetBattleEconomy:2254 prevTurn:2258 tickCastEffectsRound:2269 endBattle:2297 _dmRefEsc:2371 _dmRefGroup:2375 renderDmRef:2386 t:2390 openDmRef:2406 closeDmRef:2412 switchDmRef:2416

**app-pdf.js** (1052 строк, 33 функций)  
_pdfEnsureFont:8 _pdfNewDoc:19 _hexToRgb:28 _pdfImgToDataUrl:36 _pdfLoadSchoolIcons:61 _pdfDecoBorder:77 _pdfSafeName:111 _pdfFormatMod:115 _pdfRule:118 _pdfSection:126 _pdfNeed:137 _pdfMultiline:147 _pdfFooter:165 _pdfStatsAndCombat:264 _pdfSaves:358 _pdfSkills:386 _pdfOrigin2024:428 _pdfAttacks:458 _pdfSpells:495 _pdfInventory:593 _pdfNotes:648 _scLineH:750 _scColor:752 _spellCardList:758 _spellCardBody:771 _spellCardFit:779 _scClip:793 _scWhiteIcon:799 _scCutMarks:821 _scGeom:836 _scDiamond:878 _scDrawCard:883 _spellCardFaces:972

**app-proficiencies.js** (665 строк, 21 функций)  
profSourceLabel:19 getLanguageChoiceSlots:30 renderLanguages:71 addChoiceLanguage:158 addCustomLanguage:176 removeCustomLanguage:203 getToolChoiceSlots:228 _packProfOptgroup:297 buildToolOptionsHtml:306 renderTools:327 addChoiceTool:400 addCustomTool:417 removeCustomTool:444 renderArmorProf:463 renderWeaponProf:513 addCustomArmorType:577 removeCustomArmorType:593 addCustomWeaponType:605 removeCustomWeaponType:620 addCustomSpecificWeapon:631 removeCustomSpecificWeapon:652

**app-progress.js** (1079 строк, 65 функций)  
_pgArg:19 _pgClassList:24 _pgDisc:42 _pgStatic:54 _pgAttn:60 _pgFeat:65 _pgActRow:72 _pgHeadInner:77 _pgHead:90 _pgAboutRow:96 _pgProfRow:111 _pgAsiRow:129 _pgXpRow:152 _pgSlotRows:165 _pgAttention:206 _pgGrownLast:253 _pgClassRow:266 _pgClasses:310 _pgNext:326 _pgClassWord:380 _pgAvailableClasses:389 _pgActions:402 _pgBuild:420 openProgressTab:433 openProgress:443 pgTabActive:454 pgRefresh:461 pgSetSubclass:469 pgFocusSubclass:484 pgLevelUp:501 pgLevelDown:506 pgAfterLevelModal:512 pgAddClass:523 renderClassDev:537 _pgSheetAboutRow:556 _pgSubclassRows:574 syncClassFieldUI:600 _pgOwnSubclasses:646 pgEditSubclass:656 _subclassRecord:661 _subclassUnlock:666 _subclassClasses:671 _subclassPicked:677 _subclassRepick:682 subclassFormClassChanged:691 subclassAddFeature:697 subclassRemoveFeature:716 openSubclassForm:721 closeSubclassForm:748 _subclassFormDone:753 submitSubclassForm:761 deleteSubclassForm:803 openFeatureInfo:824 _fiRuleNotes:868 _mlTotal:906 _mlMissing:911 openMcLayout:917 mlSetClass:929 mlLevel:937 mlSetSub:946 mlAdd:951 mlRemove:957 _mlRender:963 _mlPruneAsi:1028 mlApply:1039

**app-settings.js** (1598 строк, 131 функций)  
_getTheme:8 _isEffectiveLight:15 _resolveTheme:22 _applyTheme:27 setTheme:40 _syncThemeButtons:46 _getAccent:57 _applyAccent:64 setAccent:71 _syncAccentButtons:82 _getAutoAccent:113 _accentForClass:125 _applyClassAccent:128 _refreshAccent:131 setAutoAccent:139 _syncAutoAccentToggle:144 getEdition:160 setEdition:168 _syncEditionButtons:177 _getStatsLayout:194 _applyStatsLayout:201 _statsInCards:208 _statsRowTarget:212 _placeStatRows:230 setStatsLayout:253 _syncStatsLayoutButtons:260 _getSheetLock:274 setSheetLock:278 _syncSheetLockButtons:283 _wakeLockSupported:294 _getWakeLockOn:295 _applyWakeLock:299 setWakeLock:314 _syncWakeLockButtons:319 _getHeaderAutohideOn:329 setHeaderAutohide:332 _syncHeaderAutohideButtons:337 _getTrackXpOn:345 _applyTrackXp:348 setTrackXp:351 _syncTrackXpButtons:356 _getAttackDamageOn:377 setAttackDamage:380 _syncAttackDamageButtons:384 isEditionSplit:393 setEditionSplit:396 _syncEditionSplitButtons:401 openBooksScreen:411 _bookRowHtml:415 _renderBooksScreen:425 setBookOn:457 setBooksPreset:463 _afterBooksChange:472 _syncBooksSummary:484 hbSetTab:500 hbCatalogLoad:505 hbCatalogInstall:513 _hbCatalogHtml:520 openHomebrewScreen:544 _hbCurrentChar:550 _renderHomebrewScreen:553 _hbSkillFormHtml:621 hbSkillToggle:642 hbSkillSave:648 hbSkillDelete:667 _hbClassSources:687 _hbClassFormHtml:697 hbClassOpen:757 hbClassClose:764 hbClassPick:768 _hbClassRead:775 _hbClassAfterSave:798 hbClassSave:805 hbClassDelete:839 _hbRaceSources:853 _hbRaceFormHtml:863 hbRaceOpen:923 hbRaceClose:931 hbRacePick:935 _hbRaceRead:942 _hbRaceAfterSave:969 hbRaceSave:985 hbRaceDelete:1018 _hbBuildFormHtml:1031 hbBuildOpen:1055 hbBuildClose:1065 hbBuildSave:1069 hbToggleNew:1097 hbCreatePack:1103 hbSetPackOn:1112 hbDeletePack:1116 hbPackLink:1122 hbImportPack:1151 hbImportPackFile:1155 hbExtract:1163 _getStatsCollapsed:1182 _applyStatsCollapsed:1185 toggleStatsCollapsed:1190 _getStoredDensity:1204 _getDefaultDensity:1212 _getDensity:1219 _applyDensity:1222 setDensity:1226 _syncDensityButtons:1232 _onViewportDensityChange:1240 _getFontScale:1258 _applyFontScale:1265 setFontScale:1276 _syncFontScaleUi:1287 _getGlassAlpha:1302 _getGlassBlur:1309 _applyGlassAlpha:1316 _applyGlassBlur:1317 setGlassAlpha:1318 setGlassBlur:1328 _syncGlassUi:1337 _getSpaceMode:1386 _applySpaceBg:1393 setSpaceMode:1408 _syncSpaceButtons:1414 _spaceOnScroll:1433 _applyDymkaIcons:1461 _initAppLinks:1474 openSupportLink:1506 _isStandalone:1518 _isIos:1524 _installMode:1528 _syncInstallUi:1533 installApp:1546 openSettingsModal:1570 closeSettingsModal:1585

**app-sheet2.js** (590 строк, 27 функций)  
esc:15 fm:20 abName:21 listText:22 ensureNodes:30 render:83 build:104 hpBlock:256 restBlock:283 atkRow:291 weaponsBlock:302 diceBlock:314 slotsBlock:324 condBlock:340 buildBattle:346 buildRail:350 buildPersona:355 buildSpellHead:366 classFeatures:380 classResources:429 rollsHtml:464 closePop:485 outside:493 onKey:494 openPop:495 poolFormula:551 schedule:575

**app-spells.js** (2431 строк, 118 функций)  
toggleSpellStatRow:9 toggleEmptySlotLevels:20 renderSpellSlots:27 rdSlotStripToggle:108 rdSlotMax:112 renderRdSlotStrip:130 togglePactSlot:165 adjustPactSlots:176 syncSpellSlotsFromClass:188 updateSpellSlots:197 toggleSpellSlot:208 adjustSpellSlots:219 restoreAllSlots:230 setSpellVersion:241 _syncSpellVersionLock:252 setSpellClass:261 _charIsThirdCaster:270 _charSpellClassKey:276 _charMaxCastableLevel:287 _defaultSpellVersion:295 toggleSpellOnlyAdded:301 _renderSpellOnlyAdded:305 _spellPrepRoom:317 _spellPrepPending:323 _renderSpellPrepAll:329 prepareAllSpells:336 openSpellSearch:353 markCharOwnClassFilter:380 closeSpellSearch:409 _featPickCtx:420 featAddFixedSpells:435 openFeatSpellPicker:461 _featPickProgressText:478 _renderFeatPickBar:484 featPickSetClass:505 _featPickCandidates:513 _renderFeatPickList:523 addFeatSpell:554 removeFeatSpell:575 _parseSpellClassList:599 _syncNewSpellClassChips:603 toggleNewSpellClass:610 _fillNewSpellDamageTypes:635 _toggleHidden:642 updateNewSpellMechFields:650 _hbFormulaCheck:665 _collectHbEffect:674 _spellIdArg:712 _findHomebrewSpell:718 openAddSpellForm:726 _syncCustomSpellAcrossChars:808 _purgeCustomSpellFromChars:826 deleteCustomSpell:845 _deleteCustomSpellConfirmed:854 closeAddSpellForm:868 submitNewSpell:872 renderSpellSearch:974 spellCompRu:1066 _thirdCasterSchoolWarn:1074 addSpell:1093 removeSpell:1131 toggleSpellCard:1145 renderMySpells:1150 _spellActiveBadgeText:1298 _spellActiveBadgeHtml:1302 updateSpellActiveBadges:1305 _prepEntries:1328 _spellPrepEntry:1346 _prepLimit:1351 calcMaxPrepared:1367 _known2014:1374 calcMaxKnownSpells:1390 _knownSpellCount:1396 calcMaxCantrips:1406 isPrepClass:1432 _subclassSpellNames:1438 syncSubclassSpells:1473 spellNeedsPrep:1515 _preparedCount:1531 openSpellCardsMenu:1539 isSpellPrepared:1554 toggleSpellPrepared:1564 renderPrepCounter:1590 _castableSlotOptions:1644 _wizardPick:1669 _spellMasteryFree:1672 _signatureResId:1677 _arcanumResId:1684 castSpell:1694 _castSpellWithSlot:1715 _finishCast:1763 applyCastEffects:1813 _applyCastForm:1850 openCastVariantChooser:1863 pickCastVariant:1902 closeCastVariantChooser:1912 _applyCastSummon:1925 _nextCastInstanceId:1959 _replaceCastInstance:1967 _ensureCastInstance:1997 _applyCastDamage:2017 _rollCastDamage:2044 _startCastRepeat:2114 castRepeatDamage:2128 _applyCastDebuff:2153 castSpellAttackMod:2194 castStatMod:2202 _agonizingBonus:2224 _applyCastHeal:2243 _castHealApply:2267 _applyCastTempHp:2273 applyCastTempHp:2290 _applyCastHpMaxBonus:2304 openCastChooser:2324 closeCastChooser:2345 canCastAsRitual:2358 castRitual:2380 cancelRitual:2419

**app-sync.js** (696 строк, 46 функций)  
_syncLog:22 _syncEnabled:26 _syncRedirectUri:30 _syncDevice:34 _syncGetAuth:41 _syncSetAuth:48 _syncTokenValid:55 syncSignIn:59 syncSignOut:76 syncTurnOff:87 _syncConsumeHash:110 _driveFetch:146 _driveList:160 _driveFind:167 _driveRead:171 _syncCheckDoc:180 _driveWrite:190 _syncLoadState:207 _syncSaveState:215 syncTombstone:219 _syncExpired:227 syncSchedule:233 _syncUserSpells:240 _syncHashes:245 _syncKeepLive:255 _syncNameDupes:275 _syncAskDupes:282 _syncDestructive:293 lost:294 _syncApply:302 _syncFixChar:332 _syncMergeExtra:337 _syncRun:348 syncNow:416 syncOverwrite:470 _syncStable:480 _syncHashStr:488 syncHashChar:497 _syncClone:499 _syncUnpackChar:501 _syncPackChar:507 _syncMergeList:513 syncMerge:545 _syncBtn:639 _syncTimeLabel:648 renderSyncRow:655

**app-ui.js** (1594 строк, 99 функций)  
injectSkeletons:12 firstLoadSkeleton:28 highlightMatch:39 renderDeityDatalist:58 openAvatarModal:76 closeAvatarModal:95 handleAvatarFile:98 applyAvatarFromUrl:124 applyAvatar:133 removeAvatar:151 renderSheetAvatar:170 prefersReducedMotion:186 animateCountUp:192 tick:200 _reportError:223 swProgressToast:254 swProgressToastRemove:267 swInstallFailed:271 swWatchFirstInstall:284 swRegister:314 swTelegramBlock:349 swSupportBlock:360 showUpdateModal:372 later:398 onKey:405 checkWhatsNew:415 showWhatsNewModal:427 toggleAccordion:464 initCharResources:484 getResourceMax:493 getCharResourceDefs:526 currentDieSize:556 crRow:568 crRestoreLabel:581 crResourceRow:597 crRecoveryHint:667 crResName:672 crFlexActs:681 _crFlexContext:700 _crFlexDone:710 flexSlotToPoints:717 flexPointsToSlot:731 crPointRecoveryAmount:750 crPointRecoveryActs:755 recoverPointsByResource:761 crPortentRolls:781 crPortentMeta:785 crPortentActs:791 _crPortentContext:797 crRollPortent:807 usePortent:814 crSlotRecoveryBudget:829 crSlotRecoveryActs:833 recoverSlotByResource:848 crFightingStyleName:874 crPassiveNotes:882 rollSneakAttack:889 rollResourceDie:913 crManeuverRows:932 crRowsHtml:951 crSetRows:988 renderClassResources:1003 spendResource:1021 resourceEffectOn:1042 resourceEffectOff:1050 resetResource:1057 toggleResourcePip:1067 resourceRollOnSpend:1092 resetResourcesByRest:1105 getJournal:1155 addJournalEntry:1160 filterJournal:1182 renderJournal:1189 deleteJournalEntry:1225 openAddJournalEntry:1234 closeAddJournalEntry:1239 saveJournalEntry:1242 getCompanions:1262 renderCompanions:1267 companionHP:1312 buildFamiliarFormOptions:1325 onCompanionTypeChange:1337 applyFamiliarForm:1345 openAddCompanionModal:1357 summonFamiliar:1374 openPrefilledCompanionModal:1384 openEditCompanionModal:1395 closeAddCompanionModal:1415 saveCompanion:1418 deleteCompanion:1443 switchProfilesTab:1459 clipChangelogText:1474 expandChangelogItem:1485 clCleanText:1497 renderChangelog:1503 openItemRef:1551 closeItemRef:1557 switchItemRef:1562 _syncHeaderHeight:1580

**app-wiki.js** (858 строк, 71 функций)  
_wikiPlural:33 _wikiLoreCount:37 wikiRegister:64 wikiCrumbs:71 _wikiCrumbGo:95 wikiExit:98 _wikiRecentGet:102 wikiRecentPush:106 _wikiRecentOpen:111 wikiEdition:119 wikiEdData:126 setWikiEdition:128 openWiki:133 _wikiNorm:143 _wikiHelpTabs:146 _wikiHelpHits:160 wikiUpdateHelpLink:181 openWikiLore:201 _wikiRow:203 _wikiGo:212 wikiJump:213 _wikiHubItems:218 renderWiki:227 _wikiClassNames:326 _wikiClassSource:335 _wikiProfList:341 _wikiToolsText:350 openWikiClasses:357 openWikiClass:363 wikiClassBack:373 setWikiClassEdition:377 _wikiCRow:385 _wikiCGo:393 _wikiFact:395 _wikiFeatureRows:402 renderWikiClass:413 _wikiSrcLabel:516 _wikiLoreList:521 _wikiFeatByName:532 _wikiLoreEnsure:539 _wikiLoreOpen:545 openWikiRaces:556 openWikiBackgrounds:557 openWikiFeats:558 wikiLoreBack:560 setWikiLoreEdition:564 _wikiLRow:572 _wikiLGo:580 _wikiStatsText:582 _wikiPara:587 _wikiRaceSource:596 _wikiMeters:600 _wikiRacePage:605 _wikiBgPage:628 _wikiFeatPage:648 renderWikiLore:659 _wikiLoreSearch:699 _wikiCondName:717 _wikiParaBr:720 _wikiCondPage:730 _wikiGlossMap:737 add:739 _wikiGlossPage:752 _wikiAbilPage:758 _wikiOptDict:767 _wikiOptGroup:780 _wikiOptReq:785 _wikiOptPage:795 wikiOpenGloss:807 wikiOpenMyClass:815 _wikiGlossSearch:823

**app-wildshape.js** (322 строк, 27 функций)  
wsBeast:12 wsChargesLeft:18 wsSpeedText:27 wsCrText:36 wsLimitsText:40 wildShapeStatBlock:53 wsEnsureBeasts:72 wsFormLine:80 renderWildShape:89 wsSlotHeal:139 wsSlotHealRow:147 wildShapeSlotHeal:154 wsLimits:171 openPolymorphPicker:174 openWildShapePicker:180 wsOpenPicker:186 closeWildShapePicker:194 wsSetSearch:197 wsPickRow:199 wsBtn:204 renderWildShapePicker:208 wildShapeLearn:241 wildShapeForget:249 wildShapeAssume:257 polymorphAssume:275 polymorphEnd:291 wildShapeExit:303

**bg-space.js** (341 строк, 1 функций)  
initSpaceBg:19

**dice-arena-bg.js** (545 строк, 23 функций)  
detectLowFx:42 rememberLowFx:53 invalidateCaches:56 isLightTheme:108 V:111 col:115 running:119 rand:123 initScene:125 effectiveDpr:200 resize:208 getStaticLayer:229 drawGlow:260 drawPlanet:278 render:318 loop:443 start:467 stop:491 teardownObserver:495 pulse:499 setVariant:529 getVariant:539 isLowFx:542

**history-stack.js** (273 строк, 13 функций)  
pushLayer:23 syncCloseLayer:30 isShown:73 focusables:78 zOf:88 topLayer:91 rememberOpener:105 focusInto:111 restoreOpener:127 wrapPair:152 wrapShowScreen:184 wrapGenericModal:211 applyWraps:232

**icons.js** (393 строк, 15 функций)  
dndIcon:152 dndIcoHtml:163 qsIconPreset:233 qsIconHtml:235 _emoBase:279 _isEmoji:280 stripEmoji:281 emojiIconSvg:284 _skipEl:296 _fixText:302 _esc:332 _fixAttrs:333 deEmojiTree:341 _flush:356 startEmojiIcons:361

## Данные — константы верхнего уровня (`имя:строка`)

**version.js** (254 строк)  
APP_VERSION:9 APP_VERSION_DATE:10 APP_CHANGELOG_RECENT:12

**data.js** (4008 строк)  
_ASI:7 _FEAT:8 SCHEMA_VERSION:29 DAMAGE_TYPES:32 DEFAULT_CHARACTER:39 FAMILIAR_FORMS:134 SAVES_DATA:156 INJURY_TABLE_2014:168 CONDITIONS:189 EFFECTS_DATA:212 CLASS_FEATURES:267 SPELL_PREP_CLASSES:538 CANTRIPS_KNOWN_2014:547 SPELLS_KNOWN_2014:558 SPELL_SLOTS_BY_LEVEL:567 CLASS_HIT_DICE:651 SUBCLASSES:658 SOURCE_LABELS:679 SUBCLASS_SOURCE:706 SUBCLASS_CREDIT:766 BOOK_CODES:785 _booksOffCache:788 CLASS_SPELL_STAT:851 CLASS_SPELL_LIST_KEY:856 CLASS_SOURCE:862 SUBCLASS_LEVEL:879 SUBCLASS_FEATURES:896 WEAPON_PRESETS:1719 ITEM_ICONS:1763 CATEGORY_NAMES:1764 GEAR_PACKS:1773 RACE_DATA:1868 BACKGROUND_SKILLS:2485 BACKGROUND_ALIASES:2564 DEITY_ALIGN_LABELS:2577 DEITIES_DATA:2582 LANGUAGE_CATALOG:2650 RACE_LANGUAGES:2687 CLASS_LANGUAGES:2789 TOOL_CATALOG:2795 RACE_TOOLS:2851 CLASS_TOOLS:2863 SUBCLASS_LANGUAGES:2872 SUBCLASS_TOOLS:2895 RACE_ARMOR:2924 RACE_WEAPONS_SPECIFIC:2930 RACE_BONUS_FEATS:2946 RACE_BONUS_FEATS_2024:2947 RACE_STAT_PICKS:2948 RACE_SKILL_PICKS:2956 RACE_SKILL_FROM:2959 RACE_FLEX_STATS:2970 RACE_VARIABLE_TRAIT:2984 RACE_FIXED_SKILLS:2986 CLASS_WEAPONS_SPECIFIC:2997 RACE_NAME_POOLS:3010 RACE_NAME_GROUP:3052 SUBCLASS_ARMOR:3067 ARMOR_PRESETS:3103 skills:3120 ABILITY_INFO:3133 CLASS_SKILL_OPTIONS:3173 CLASS_SKILL_COUNT:3189 CLASS_SKILL_MC_COUNT:3190 CLASS_ARMOR_PROFS:3193 CLASS_RESOURCES:3214 ASI_LEVELS:3402 XP_THRESHOLDS:3410 APP_TELEGRAM_URL:3421 APP_BOOSTY_URL:3422 FEATS_DATA:3443 CASTER_TYPE:3769 THIRD_CASTER_SUBCLASSES:3779 THIRD_CASTER_SLOTS:3786 MULTICLASS_SPELL_SLOTS:3797 MULTICLASS_PREREQUISITES:3822 MULTICLASS_PROFICIENCIES:3841 EDITION_DATA:3871

**spells.js** (13819 строк)  
SPELLS_BASE:7

**spell-effects.js** (933 строк)  
SPELL_EFFECTS:71 SPELL_EFFECT_NAMES_PH24:723

**start-equip-2014.js** (438 строк)  
CLASS_START_EQUIP_2014:9 BG_START_EQUIP_2014:76 CLASS_START_EQUIP_2024:123 _START_PICK_LABELS:140 _startSel:185

**class-choices.js** (1035 строк)  
FIGHTING_STYLES:10 SORCERER_METAMAGIC:20 WARLOCK_PACT_BOONS:32 WARLOCK_INVOCATIONS:40 FAVORED_ENEMIES:76 FAVORED_TERRAINS:94 ARTIFICER_INFUSIONS:106 ARTIFICER_REPLICA_ITEMS:125 CLASS_CHOICES:184 CC_REQ_SPELL_NAMES:466 ccModalState:660 ccDrafts:661

**subclass-choices-data.js** (1204 строк)  
BATTLE_MASTER_MANEUVERS:6 HUNTER_PREY:26 HUNTER_DEFENSIVE:32 HUNTER_MULTIATTACK:38 HUNTER_SUPERIOR:43 TOTEM_SPIRIT:50 TOTEM_ASPECT:56 TOTEM_ATTUNEMENT:62 DRACONIC_ANCESTRY:69 ELEMENTAL_DISCIPLINES:83 STORM_HERALD_AURA:103 ARCANE_SHOTS:110 KENSEI_WEAPONS:122 LIVING_WEAPON_DISCIPLINES:134 LIVING_WEAPON_PERFECT_FORM:140 RUNE_KNIGHT_RUNES:148 ARCANA_CANTRIPS:166 ARCANA_MASTERY:167 GIANT_CANTRIPS:178 ARMORER_MODELS:182 SUBCLASS_CHOICES:187 SUBCLASS_RESOURCES:498

**changelog-data.js** (4937 строк)  
APP_CHANGELOG_OLD:5 APP_CHANGELOG:4936

**crafting-data.js** (243 строк)  
CRAFT_SECT:6 CRAFT_SDESC:7 CRAFT_QN:8 CRAFT_RINGN:9 CRAFT_DIFFN:10 CRAFT_ING:15 CRAFT_POT:30 CRAFT_KNOWN0:101 CRAFT_BOOKM:104 CRAFT_BOOKP:108 CRAFT_TOOL:110 CRAFT_LAYOUT:113 CRAFT_HARDB:118 CRAFT_HZ0:131 CRAFT_HZN:132 CRAFT_HZ:133 CRAFT_POTS:142 CRAFT_FRESH:145 CRAFT_SALT_DAYS:146 CRAFT_IDENT_DC:149 CRAFT_INVIS:151 CRAFT_EFF24:154 CRAFT_EFF:158 CRAFT_START:168 CRAFT_TER:173 CRAFT_AB:215 CRAFT_DZ:216 CRAFT_DZI:217 CRAFT_XP:218 CRAFT_MED:219 CRAFT_ATT:220 CRAFT_FROM:223 CRAFT_GIFT:229 CRAFT_MARKET:232 CRAFT_HAGGLE:242

**crafting-rules.js** (813 строк)  
CRAFT_NR:7 CRAFT_DIRS:8 CRAFT_MOV:9 CRAFT_TIERS:11 CRAFT_CORR:13 CRAFT_G:20 CRAFT_ACTS:147 CRAFT_PZ:202 CRAFT_AV:231 CRAFT_REF:476 CRAFT_PACE:585

