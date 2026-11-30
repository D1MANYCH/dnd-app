# Карта кода

Сгенерировано `node tools/gen-map.js` — руками не править, перегенерировать после
крупных правок `style.css`, `index.html` или добавления функций.

Как пользоваться: найти нужный диапазон здесь → `Read` с `offset`/`limit` по нему,
вместо чтения файла целиком или разведочных grep. Сам этот файл тоже читается
диапазонами — оглавление ниже указывает строки внутри map.md.

## Оглавление

| Раздел / файл | Строки в map.md |
|---|---|
| style.css — секции | 62–171 |
| index.html — блоки верхнего уровня (`#id:строки`) | 172–217 |
| Функции по файлам (`имя:строка`) | 218–321 |
|   rules.js | 220–222 |
|   app-asi.js | 223–225 |
|   app-backup.js | 226–228 |
|   app-builds.js | 229–231 |
|   app-cast-effects.js | 232–234 |
|   app-combat.js | 235–237 |
|   app-conditions.js | 238–240 |
|   app-core.js | 241–243 |
|   app-creator.js | 244–246 |
|   app-desktop.js | 247–249 |
|   app-dice.js | 250–252 |
|   app-help.js | 253–255 |
|   app-home.js | 256–258 |
|   app-hp.js | 259–261 |
|   app-inventory.js | 262–264 |
|   app-io.js | 265–267 |
|   app-log.js | 268–270 |
|   app-migrate.js | 271–273 |
|   app-notes.js | 274–276 |
|   app-party.js | 277–279 |
|   app-pdf.js | 280–282 |
|   app-proficiencies.js | 283–285 |
|   app-progress.js | 286–288 |
|   app-settings.js | 289–291 |
|   app-sheet2.js | 292–294 |
|   app-spells.js | 295–297 |
|   app-sync.js | 298–300 |
|   app-ui.js | 301–303 |
|   app-wiki.js | 304–306 |
|   app-wildshape.js | 307–309 |
|   bg-space.js | 310–312 |
|   dice-arena-bg.js | 313–315 |
|   history-stack.js | 316–318 |
|   icons.js | 319–321 |
| Данные — константы верхнего уровня (`имя:строка`) | 322–347 |
|   version.js | 324–326 |
|   data.js | 327–329 |
|   spells.js | 330–332 |
|   spell-effects.js | 333–335 |
|   start-equip-2014.js | 336–338 |
|   class-choices.js | 339–341 |
|   subclass-choices-data.js | 342–344 |
|   changelog-data.js | 345–347 |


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
| 519–669 | Override'ы для блоков с захардкоженным rgba(255,255,255,*) |
| 670–1034 | STYLE-8M-2: СТРАНИЦА-ЭКРАН. |
| 1035–1040 | R2. Базовые компоненты |
| 1041–1168 | UI-2. Кнопки v3 + анимации (общая секция, обе темы) |
| 1169–1314 | UI-3. Desktop/tablet layout (≥1024px) |
| 1315–1501 | UI5-4: ПК — многоколоночная раскладка листа |
| 1502–1584 | /R2 |
| 1585–1752 | ЗАКРЕПЛЁННАЯ ПАНЕЛЬ СТАТУСА (R5: компактная одна строка) |
| 1753–1975 | HEADER (R5: back + name + hamburger) |
| 1976–2038 | КД АВТО-РАСЧЁТ |
| 2039–2102 | ФИЛЬТР-БАР (состояния и эффекты) |
| 2103–2165 | ВРЕМЕННЫЕ ЭФФЕКТЫ |
| 2166–2320 | УСЛОВИЯ |
| 2321–2462 | СПАСБРОСКИ |
| 2463–2590 | CLASS FEATURES |
| 2591–2630 | УБИРАЕМ СТРЕЛКИ |
| 2631–2737 | TAB NAV — 5 tabs + centered FAB dice |
| 2738–2846 | UX-5: лента последних бросков вне модалки |
| 2847–2983 | Плавающий чип активных эффектов заклинаний (char.activeSpellEffects). |
| 2984–3003 | HAMBURGER BUTTON |
| 3004–3046 | SIDE DRAWER |
| 3047–3443 | STYLE-8L: сайдбар в языке встречающего экрана |
| 3444–3491 | MENU-8/9: встречающий экран во всё окно. |
| 3492–3584 | MENU-2: плашка последнего героя. |
| 3585–3761 | MENU-3: меню приключения. |
| 3762–3831 | MENU-11: адаптив встречающего экрана, доступность, спокойное движение. |
| 3832–3832 | INVENTORY |
| 3833–3863 | INVENTORY — WEIGHT BAR |
| 3864–3886 | INVENTORY — BACKPACK HEADER |
| 3887–3927 | INVENTORY — FILTERS |
| 3928–4080 | INVENTORY — ITEM CARDS |
| 4081–4396 | COINS — BIG NUMBER CARD GRID |
| 4397–4698 | MODALS |
| 4699–4707 | DICE |
| 4708–5206 | v3.18: DICE MODAL — новый UX (header tools + 2-col body + popovers) |
| 5207–5938 | OTHER STYLES |
| 5939–6009 | HP DISPLAY BLOCK |
| 6010–6034 | MOBILE OPTIMIZATION |
| 6035–6169 | LEVEL UP (STYLE-8M-3: экран, а не модалка) |
| 6170–6208 | HP TOAST (snackbar) |
| 6209–6242 | HP HISTORY (STYLE-8M-4: экран, а не модалка) |
| 6243–6299 | Confirm Modal |
| 6300–6677 | ⚔️ ОТРЯД & БОЙ |
| 6678–6909 | RACIAL BONUS BAR |
| 6910–7058 | COMPACT STATS GRID |
| 7059–7310 | UI6-4: ЛИСТ ХАРАКТЕРИСТИК — режимы «2024» / «Классический». |
| 7311–7363 | Режим «Классический»: регион эмулирует сетку 6/3, карточки — |
| 7364–7411 | UI-fix: телефон (≤767px) + вид 2024 — компактные карточки в 2 колонки. |
| 7412–7514 | COMPACT SKILLS |
| 7515–7557 | UI5-5: МОБИЛЬНЫЕ ТАЧ-ТАРГЕТЫ (≥44px) |
| 7558–7629 | ACCORDION |
| 7630–7636 | CLASS RESOURCES |
| 7637–7733 | ASI MODAL |
| 7734–7901 | APP VERSION |
| 7902–7911 | COMPANIONS |
| 7912–7961 | FEATS LIST IN ASI |
| 7962–8208 | PROFILES TABS (Чейнджлог) |
| 8209–8284 | TAKEN FEATS |
| 8285–8477 | SW UPDATE MODAL |
| 8478–8529 | УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ |
| 8530–8697 | INVENTORY SLOTS SYSTEM |
| 8698–8902 | HELP / ONBOARDING (HELP-1) — табовый help-центр. |
| 8903–9115 | HELP-3 — Приветствие первого запуска (#welcome-modal) |
| 9116–9271 | HELP-4 — Движок интерактивного тура (подсветка). |
| 9272–9341 | 3D DICE CUBE |
| 9342–9684 | FEAT-LOG: панель журнала сессии (выезжает справа) |
| 9685–9758 | DESKTOP LAYOUT — centered max-width |
| 9759–9782 | INSPIRATION |
| 9783–9822 | CONCENTRATION |
| 9823–10340 | WEAPON CARDS WITH ROLL BUTTONS |
| 10341–10435 | ПОПАП РЕЖИМА БРОСКА (Преимущество / Помеха) |
| 10436–10496 | СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ |
| 10497–10518 | БОЙ ДВУМЯ ОРУЖИЯМИ (Two-Weapon Fighting) |
| 10519–10631 | КЛАССОВЫЕ ВЫБОРЫ — карточки в asi-container |
| 10632–10659 | R6: Ассеты (декор) |
| 10660–11529 | 📝 Вкладка «Записи по персонажу» — фаза N2 |
| 11530–11613 | STYLE-4b: кнопки, которым ширину давал элементный button{width:100%}. |
| 11614–11622 | BUGFIX-6: мобильная вёрстка (≤540px) |
| 11623–11680 | UI-13: доступ к настройкам и усиление back-кнопки |
| 11681–11997 | UI-10. Skeleton-лоадеры + подсветка совпадений поиска |
| 11998–12024 | UI5-6: ПОЛИРОВКА — единый фокус клавиатуры + шевроны аккордеонов |
| 12025–12051 | Светлая тема: цветные акценты, подобранные под тёмный фон и |
| 12052–12134 | Дымка v5: чипы состояний, мини-индикаторы, SVG-иконки |
| 12135–13136 | STYLE-5: одна поверхность для всех карточек-контейнеров. |
| 13137–13192 | MOTION: переходы между экранами и под-меню встречающего экрана. |
| 13193–13288 | STYLE-8a2 · «Лист»: блок характеристик — реестр |
| 13289–13620 | DISC-1 · Ромб раскрытия |
| 13621–14155 | STYLE-8a2 · остальной «Лист» в языке встречающего экрана |
| 14156–14267 | LVL-2 · Экран «Развитие» (#screen-progress) |
| 14268–14412 | LVL-3 · Раздел «Класс и развитие» на листе и дубль ресурсов в «Бою» |
| 14413–14613 | STYLE-8b3: список «Мои заклинания» — рецепт «Сумки» + чип действия |
| 14614–14622 | STYLE-8b3-fix: срезанный ромб |
| 14623–14890 | STYLE-8b3b: два оставшихся блока «Магии» |
| 14891–15351 | STYLE-8d2 · Вкладка «Бой» в языке встречающего экрана |
| 15352–15386 | STYLE-8M-3: ОКНА-ЭКРАНЫ, ДОЗАХОД — «Повышение уровня», «Отдых», |
| 15387–17105 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |

## index.html — блоки верхнего уровня (`#id:строки`)

#bgGlass:94-95 #conditions-popup-overlay:96-96 #conditions-popup:97-101 #conditions-popup-list:102-105 #drawer-overlay:106-107 #side-drawer:108-145 #screen-settings:146-237 #header-autohide-row:238-254  
#wake-lock-row:255-285 #edition-row:286-308 #install-row:309-319 #welcome-modal:320-324 #welcome-step-1:325-343 #welcome-step-2:344-378 #header-avatar:379-384 #status-bar:385-388  
#status-inspiration:389-389 #status-concentration:390-392 #status-ritual:393-395 #status-conditions-btn:396-409 #screen-home:410-412 #home-art:413-440 #home-sub-new:441-496 #home-install:497-504  
#home-hero:505-505 #home-hero-emblem:506-509 #home-hero-sub:510-510 #home-hero-chips:511-521 #screen-characters:522-541 #char-select-bar:542-569 #char-hero:570-570 #char-hero-emblem:571-574  
#char-hero-sub:575-575 #char-hero-chips:576-576 #char-hero-actions:577-585 #screen-data:586-602 #backup-panel:603-607 #backup-list:608-609 #sync-row:610-610 #storage-status:611-622  
#screen-about:623-626 #app-version-row:627-634 #ptab-info:635-642 #app-links-row:643-646 #app-legal-note:647-652 #ptab-changelog:653-658 #changelog-list:659-665 #screen-character:666-666  
#tab-sheet:667-669 #creation-wizard-banner:670-677 #cw-edition-row:678-687 #cw-validation:688-690 #basic-locked-bar:691-700 #creation-todo:701-710 #sheet-avatar:711-723 #char-build-badge-wrap:724-738  
#char-class-mc:739-763 #char-subclass-rec:764-764 #char-subclass-mc:765-973 #char-books:974-978 #race-bonus-display:979-979 #race-extras-panel:980-980 #class-skills-panel:981-982 #background-feature-display:983-984  
#bg-extras-panel:985-1028 #abilgen-row:1029-1035 #stats-collapse-btn:1036-1043 #abilities-region:1044-1047 #proficiency-bonus-2024:1048-1049 #insp-card-2024:1050-1059 #abil-col-1:1060-1060 #stat-block-str:1061-1062  
#mod-str:1063-1069 #abil-save-slot-str:1070-1070 #abil-skills-slot-str:1071-1073 #stat-block-dex:1074-1075 #mod-dex:1076-1082 #abil-save-slot-dex:1083-1083 #abil-skills-slot-dex:1084-1086 #stat-block-int:1087-1088  
#mod-int:1089-1095 #abil-save-slot-int:1096-1096 #abil-skills-slot-int:1097-1100 #abil-col-2:1101-1101 #stat-block-con:1102-1103 #mod-con:1104-1110 #abil-save-slot-con:1111-1111 #abil-skills-slot-con:1112-1114  
#stat-block-wis:1115-1116 #mod-wis:1117-1123 #abil-save-slot-wis:1124-1124 #abil-skills-slot-wis:1125-1127 #stat-block-cha:1128-1129 #mod-cha:1130-1136 #abil-save-slot-cha:1137-1137 #abil-skills-slot-cha:1138-1151  
#saves-grid:1152-1161 #skills-container:1162-1164 #passive-perception:1165-1184 #ws-hp-banner:1185-1190 #hp-dmg-row:1191-1200 #hp-dmg-body:1201-1221 #death-saves-section:1222-1253 #hp-armor-body:1254-1296  
#hp-hd-body:1297-1310 #hp-rest-body:1311-1338 #class-dev-section:1339-1341 #cd-head:1342-1342 #cd-res:1343-1343 #cd-attn:1344-1345 #cd-about:1346-1354 #ac-formula:1355-1356  
#ac-modifiers:1357-1364 #conditions-grid:1365-1372 #effects-grid:1373-1380 #resistances-container:1381-1389 #prof-card:1390-1393 #armor-prof-container:1394-1397 #weapon-prof-container:1398-1401 #tools-container:1402-1405  
#languages-container:1406-1413 #companions-list-sheet:1414-1426 #tab-progress:1427-1428 #pg-body:1429-1430 #tab-spells:1431-1433 #spell-stat-card:1434-1455 #spell-mod-display:1456-1461 #spell-dc-display:1462-1467  
#spell-attack-display:1468-1473 #spell-stats-by-class:1474-1485 #spell-slots-card:1486-1490 #spell-slots-visual:1491-1497 #concentration-block:1498-1515 #rd-find-spl-wrap:1516-1516 #prep-counter:1517-1517 #my-spells-list:1518-1519  
#rd-slot-strip:1520-1521 #tab-inventory:1522-1525 #rd-find-inv-wrap:1526-1542 #weight-fill:1543-1577 #inventory-list:1578-1582 #inv-coins-card:1583-1587 #rd-exch:1588-1598 #inv-pouches:1599-1654  
#tab-notes:1655-1681 #notes-subtabs:1682-1683 #notes-main:1684-1685 #taken-feats-section:1686-1690 #taken-feats-list:1691-1694 #tab-party:1695-1704 #my-char-card:1705-1718 #allies-list:1719-1733  
#npcs-list:1734-1749 #monsters-list:1750-1761 #companions-list-world:1762-1772 #tab-battle:1773-1778 #weapons-list:1779-1781 #ws-card:1782-1784 #saved-roll-form:1785-1791 #saved-roll-err:1792-1793  
#saved-rolls-list:1794-1797 #battle-res-card:1798-1799 #battle-res-rows:1800-1801 #battle-setup-screen:1802-1812 #battle-setup-list:1813-1813 #battle-difficulty:1814-1817 #battle-tracker-screen:1818-1822 #battle-turn-info:1823-1828  
#battle-repeat-strip:1829-1829 #battle-tracker-list:1830-1839 #tab-journal:1840-1854 #journal-list:1855-1861 #screen-itemref:1862-1864 #item-ref-tabs:1865-1870 #item-ref-weight:1871-1909 #item-ref-slots:1910-1941  
#screen-dmref:1942-1944 #dm-ref-tabs:1945-1949 #dm-ref-ed:1950-1950 #dm-ref-cond:1951-1951 #dm-ref-combat:1952-1952 #dm-ref-world:1953-1957 #screen-wiki:1958-1968 #wiki-jumps:1969-1970  
#wiki-body:1971-1976 #screen-wikiclass:1977-1981 #wikiclass-edition-row:1982-1986 #wikiclass-body:1987-1992 #screen-wikilore:1993-1997 #wikilore-edition-row:1998-2002 #wikilore-body:2003-2008 #screen-help:2009-2030  
#help-wiki-row:2031-2032 #help-about:2033-2056 #help-start:2057-2081 #help-sheet:2082-2105 #help-progress:2106-2151 #help-spells:2152-2168 #help-inventory:2169-2181 #help-battle:2182-2206  
#help-party:2207-2223 #help-notes:2224-2232 #help-journal:2233-2241 #help-planes:2242-2269 #help-dice:2270-2281 #help-edition2024:2282-2321 #help-data:2322-2338 #help-marks:2339-2361  
#conc-details-modal:2362-2372 #conc-detail-duration-row:2373-2380 #conc-detail-desc-row:2381-2390 #add-journal-modal:2391-2414 #add-npc-modal:2415-2444 #add-ally-modal:2445-2482 #screen-monsters:2483-2495 #srd-monster-count:2496-2496  
#srd-monster-results:2497-2501 #srd-npc-modal:2502-2511 #srd-npc-count:2512-2512 #srd-npc-results:2513-2520 #screen-monsterform:2521-2558 #monster-cr-note:2559-2561 #monster-stats:2562-2563 #monster-saves:2564-2565  
#monster-attacks:2566-2589 #screen-rest:2590-2592 #rest-main-screen:2593-2594 #rest-card-short:2595-2597 #hit-dice-section:2598-2599 #hit-dice-controls-total:2600-2604 #hit-dice-by-size:2605-2610 #rest-card-long:2611-2613  
#rest-food-section:2614-2624 #rest-result-screen:2625-2627 #rest-result-details:2628-2636 #screen-levelup:2637-2641 #lu-screen-multiclass:2642-2643 #lu-mc-current-classes:2644-2646 #lu-mc-new-class:2647-2651 #lu-mc-prereq-warn:2652-2652  
#lu-mc-subclass-row:2653-2661 #lu-screen-preview:2662-2694 #lu-slots-card:2695-2696 #lu-slots-info:2697-2700 #lu-build-hint:2701-2701 #lu-features-container:2702-2710 #lu-screen-choices:2711-2712 #lu-choices-body:2713-2719  
#lu-screen-result:2720-2721 #lu-result-title:2722-2722 #lu-result-body:2723-2729 #screen-wildshape:2730-2735 #ws-limits:2736-2736 #ws-results:2737-2740 #screen-hphistory:2741-2743 #hp-history-list:2744-2749  
#asi-modal:2750-2754 #asi-build-hint:2755-2769 #asi-feat-list:2770-2770 #asi-stat-grid:2771-2771 #asi-preview:2772-2780 #class-choice-modal:2781-2796 #dice-modal:2797-2829 #dice-file-hint:2830-2830  
#dice3d-result:2831-2842 #dice-result-display:2843-2856 #dice-pick-hint:2857-2857 #dice-mode-segment:2858-2862 #dice-formula-panel:2863-2880 #dice-fan:2881-2889 #dice-popover-settings:2890-2937 #dice-popover-history:2938-2949  
#dice-history:2950-2958 #screen-spellsearch:2959-2961 #spell-feat-bar:2962-2977 #spell-ver-filter:2978-2984 #spell-class-filter:2985-3017 #class-filter-legend:3018-3019 #spell-search-count:3020-3022 #spell-search-results:3023-3026  
#cast-spell-modal:3027-3031 #cast-spell-options:3032-3034 #add-spell-modal:3035-3078 #new-spell-class-chips:3079-3125 #new-spell-mech-fields:3126-3130 #new-spell-mech-dmg-row:3131-3150 #new-spell-mech-half-row:3151-3153 #new-spell-mech-mod-row:3154-3164  
#subclass-modal:3165-3176 #subclass-features:3177-3185 #item-modal:3186-3230 #item-armor-fields:3231-3256 #coin-exchange-modal:3257-3295 #exch-preview:3296-3302 #screen-magiccatalog:3303-3330 #magic-catalog-count:3331-3331  
#magic-catalog-list:3332-3335 #screen-gearcatalog:3336-3340 #gear-packs-list:3341-3354 #gear-catalog-count:3355-3355 #gear-catalog-list:3356-3360 #weapon-modal:3361-3364 #weapon-picker-section:3365-3367 #weapon-filter-chips:3368-3377  
#weapon-presets-list:3378-3378 #weapon-pick-bar:3379-3442 #rd-quick-dock:3443-3443 #character-tabs:3444-3462 #quick-roll-strip:3463-3468 #qrs-list:3469-3479 #active-effects-panel:3480-3484 #aef-list:3485-3491  
#hp-toast-container:3492-3494 #add-companion-modal:3495-3511 #companion-familiar-row:3512-3532 #mob-sheet:3533-3536 #mob-sheet-list:3537-3540 #confirm-modal:3541-3554 #avatar-modal:3555-3558 #avatar-modal-preview:3559-3586  
#screen-builds:3587-3614 #bp-list:3615-3619 #screen-buildguide:3620-3622 #bg-body:3623-3627 #screen-buildplan:3628-3630 #bp-plan-body:3631-3635 #screen-abilityinfo:3636-3638 #ai-body:3639-3643  
#screen-abilgen:3644-3646 #ag-body:3647-3651 #screen-books:3652-3654 #books-body:3655-3659 #screen-mclayout:3660-3662 #ml-body:3663-3667 #screen-featureinfo:3668-3670 #fi-body:3671-3675  
#screen-creator:3676-3678 #cr-progress:3679-3679 #cr-body:3680-3690 #app-log-panel:3691-3710 #app-log-list:3711-3899 #notes-entry-modal:3900-3948  

## Функции по файлам (`имя:строка`)

**rules.js** (1964 строк, 133 функций)  
getProficiencyBonus:8 getMod:15 formatMod:16 calculateMaxHP:19 _hpClassEntries:28 rulesMaxHPBase:42 rulesHasClass:57 rulesHitDicePool:62 _hdSizesDesc:70 rulesHitDiceSpentBy:76 rulesHitDiceLabel:100 rulesPickHitDice:110 rulesClampHitDice:122 rulesRitualMinutes:134 rulesHitDieHeal:141 rulesSpendHitDice:147 charClassLevel:173 charHasClass:183 charClassLevelOr:193 charAsiSlots:202 charEpicSlots:217 charSubclassPending:235 charXpNext:248 rulesJackOfAllTrades:259 charClassSubclass:264 rulesHasFeat:273 rulesHasFightingStyle:278 rulesHasDraconicResilience:290 rulesHasDazzlingFootwork:295 rulesRemarkableAthlete:300 rulesUntrainedCheckBonus:306 rulesHasExpertise:313 getInitiativeMod:327 rulesAuraOfProtection:346 rulesClassSaveProf:356 rulesAttuneLimit:364 rulesSoulOfArtifice:370 rulesSaveBonus:375 rulesDivineSmiteFormula:384 rulesDivineStrikeDice:393 rulesHealBonus:408 rulesSkillBonus:414 rulesPassivePerception:429 rulesSpellStats:433 _spellStatMod:460 rulesSpellStatsByClass:468 rulesWeaponMods:486 rulesMartialArtsDie:505 rulesActiveEffects:515 rulesWeaponIsThrowable:523 rulesWeaponIsRanged:528 rulesEffectDamageBonus:538 rulesEffectResists:553 rulesOffhandDamageMod:559 armorPenalties:568 rulesItemArmor:583 rulesArmorItem:595 rulesAC:606 charCasterLevel:788 classSpellSlotRow:832 getMulticlassSpellSlots:845 rulesApplyFeatureStats:886 rulesRestoreLevelFields:903 rulesApplySpellSlots:922 resolvePactSlots:945 restoreItemCharges:955 rulesHitDieSides:972 rulesShortRest:978 rulesLongRestBlockReason:1013 rulesLongRest:1026 rulesExhaustionLevel:1098 rulesEffectiveHpMax:1104 _dsReset:1109 _dsCount:1110 _dsFill:1111 _condAdd:1112 _condRemove:1113 rulesIsDead:1115 rulesIsStable:1119 rulesRegainFromZero:1124 rulesSetHp:1130 rulesDamageAfterDefenses:1142 rulesApplyDamage:1154 rulesDeathSaveBlockReason:1191 rulesDeathSave:1198 rulesConditionRollMods:1217 rulesSpeedBonus:1242 rulesEffectiveSpeed:1254 rulesArmorStealthDisadv:1277 rulesFeatPrereqMissing:1286 rulesFeatStatChoice:1313 rulesFeatStatOptions:1321 rulesFeatSlotCount:1334 rulesFeatSpellFits:1339 rulesFeatSpellCandidates:1350 rulesFeatSpellLabel:1354 rulesFeatSpellProgress:1359 rulesFeatClassOptions:1384 rulesFeatFreeResId:1397 rulesResetFeatFree:1400 concSaveParams:1411 rulesCrToXp:1453 rulesCrToProf:1459 rulesCrValue:1466 rulesWildShapeLimits:1477 rulesPolymorphLimits:1501 rulesCombatWildShapeHeal:1506 rulesBeastAllowed:1511 rulesFormStart:1518 rulesFormOwnHp:1532 rulesFormDamage:1537 rulesFormHeal:1552 rulesEncounterMultiplier:1559 rulesEncounterDifficulty:1568 rulesClassLangChoice:1594 getCharClassPairs:1599 charEditionMismatch:1613 findLangInCatalog:1621 ensureLanguagesArray:1633 recalcLanguagesFromSources:1649 add:1654 findToolInCatalog:1701 ensureToolsArray:1713 getBackgroundDef:1734 validateBgStatChoice:1770 parseBackgroundToolEntry:1790 recalcToolsFromSources:1805 add:1810 ensureArmorWeaponFields:1875 recalcArmorWeaponFromSources:1888 addArmor:1894 addWeapon:1895 addSpec:1944

**app-asi.js** (930 строк, 43 функций)  
asiMarkUsed:18 openASIModalForLevel:29 openASIModal:35 closeASIModal:92 buildASIStatGrid:104 getASIMode:125 toggleASIStat:130 updateASIPreview:161 getFeatDef:232 _featPickerList:250 buildFeatList:264 filterFeatList:299 _asiFeatPreview:316 _asiFeatBlocked:340 _featStatPickHtml:353 _asiFeatReady:366 selectFeatStat:370 selectFeat:375 asiPruneToLevel:390 _asiUnlockSheet:403 _asiShowStatModes:412 _statGain:423 applyASI:429 renderTakenFeats:597 removeFeat:656 featSkillPick:685 _agBonus:720 _agPbSpent:731 _agBase:737 _agReady:744 openAbilGen:749 _agInit:759 agSetMode:772 agPb:778 _agSwap:788 agStd:795 agPick:801 agRoll:807 _agCtl:820 owner:831 _agRender:846 agApply:903 _agCommit:911

**app-backup.js** (215 строк, 10 функций)  
_backupLog:26 _backupOpenDb:30 listBackupSnapshots:46 createBackupSnapshot:65 initAutoBackup:106 restoreBackupSnapshot:122 createBackupNow:148 _backupFmtDate:161 toggleBackupPanel:167 renderBackupList:179

**app-builds.js** (1769 строк, 49 функций)  
_withBuilds:7 openBuildPicker:17 setBuildEdition:45 bpRoleLabel:53 renderBuildPicker:61 renderBuildBadge:139 renderEditionBadge:155 openBuildBadgeMenu:168 unlinkBuild:174 _setCharBuildId:184 _stemSet:201 _matchByStems:207 _weaponMatchNames:215 _findWeapon:218 _findArmorPreset:243 placeStartingItem:260 confirmApplyBuild:386 applyBuild:396 _applyBuildCore:419 _pick:929 _glossNorm:1041 _reEscape:1042 _glossEd:1043 _glossBuild:1044 ingest:1046 _glossIndex:1068 glossarizeHtml:1076 _glossPopoverEl:1090 hideGlossPopover:1102 showGlossPopover:1107 _glossBindOnce:1129 openBuildGuide:1160 gx:1183 _list:1184 getBuildLevelRec:1249 getBuildRecChoiceOption:1258 getBuildRecChoiceIds:1266 getBuildRecFeat:1271 getBuildRecAsi:1281 getBuildRecSubclass:1288 parseAsiFromHeadline:1296 _buildFeatNameMap:1310 parseFeatFromHeadline:1352 parseSpellsFromHeadline:1369 getBuildRecSpellObjs:1615 openBuildPlan:1635 _cpSubclassOf:1688 _cpClassSwitch:1699 openClassPlan:1714

**app-cast-effects.js** (352 строк, 16 функций)  
_revertCastInstanceBody:11 removeCastEffectsForSpell:31 clearAllCastEffects:76 expireCastEffectsByUnits:97 setConcentration:115 openConcDetails:149 closeConcDetails:175 endConcentration:183 updateConcentrationDisplay:196 _aefRemainingLabel:236 _aefRowHtml:251 renderActiveEffectsFab:265 toggleActiveEffectsPanel:285 _aefBindOutside:304 advanceActiveEffects:324 removeActiveEffect:336

**app-combat.js** (3465 строк, 155 функций)  
showRollModePopup:10 rollHintText:39 rollD20WithMode:52 formatRollMode:67 formatRollModeLabel:82 showDualDice:89 formatDiceInfoStr:107 rollSavingThrow:120 rollAbilityCheck:135 rollInitiative:149 rollSkillCheck:160 initSaves:179 autoSelectProficiencies:214 initSkills:257 toggleAbilOpen:285 abilityBreakdown:297 openAbilityInfo:327 toggleExpertise:362 loadExpertise:381 updateSkillProfCount:395 updateSkillSources:407 updateClassFeatures:431 calculateAC:446 toggleInspiration:507 updateStatusCounter:520 updateStatusBar:534 updateInspirationLabels:576 updateStatDisplay:593 updateAllStatDisplays:598 adjustStat:602 adjustCoin:625 renderCoinMob:639 openCoinSheet:649 setCoinFromSheet:659 updateCoinTotal:666 openCoinExchange:678 closeCoinExchange:683 previewExchange:687 coinExchangeCalc:715 confirmExchange:720 updateSubclassOptions:743 updateSubclassRecHint:809 featHpPerLevel:824 featHpFlat:833 recalculateHP:842 updateChar:897 toggleProficiency:964 calcStats:987 setSpellStat:1061 calcSpellStats:1072 _toggleNonCasterCards:1124 showSpellCasterCards:1135 onRaceChange:1143 renderBooksRow:1278 openMobSheet:1306 closeMobSheet:1313 mobSheetActs:1315 openBooksSheet:1320 toggleCharBook:1331 populateRaceSelect:1350 _speciesEffective:1383 _renderSpeciesBar:1396 _speciesChoiceOptions:1411 toggleSpeciesChoice:1418 syncSpeciesSpells:1432 rollRandomName:1478 pick:1486 build:1487 _raceSkillAllowance:1554 _raceFlexCount:1564 _raceFlexFits:1570 _raceFlexApply:1577 _setExtrasHtml:1587 renderRaceExtras:1596 toggleHalfElfStat:1767 toggleRaceFlexStat:1793 setRaceVariableTrait:1823 _raceSkillSet:1840 _pickHide:1850 _pickExpandBtn:1854 pickExpand:1857 raceLangGoto:1864 toggleRaceSkill:1872 _classSkillList:1901 _skillsFromOtherSources:1914 _skillsByName:1924 _skillTakenElsewhere:1930 _classSkillHeld:1945 _classSkillSync:1951 renderClassSkills:1982 toggleClassSkill:2029 openRaceFeatModal:2057 removeRaceFeat:2077 applyBasicLockUI:2112 _cwEditionBusy:2146 syncCwEdition:2151 setDraftEdition:2163 updateLockButtonState:2173 lockBasicInfo:2211 unlockBasicInfo:2232 isSheetLocked:2262 sheetLockGuard:2268 applySheetLockUI:2274 _creationTodo:2305 add:2309 src:2310 scheduleCreationTodo:2401 renderCreationTodo:2406 creationTodoGo:2433 openLockSheet:2445 _creationUiReset:2458 _isMobSheet:2459 renderIdentitySummary:2460 toggleIdentityMore:2479 renderProfSummary:2483 toggleProfCard:2498 openAcSheet:2504 _mobMarkClamp:2512 init:2521 lockSheet:2542 doLock:2546 unlockSheet:2559 onBackgroundChange:2580 _bgSkillsOf:2625 _bgUncheckOld:2632 _bgCheckSkills:2640 renderBackgroundFeature:2652 _bgStatShort:2697 populateBackgroundSelect:2700 _bgRevertStatChoice:2731 _bgAppliedStat:2744 _bgApplyStat:2749 setBgStatMode:2761 toggleBgStat:2773 _bgAfterStats:2796 _bgRevertFeatEffects:2807 syncOriginFeat:2832 toggleBgCustom:2868 _toggleBgCustom14:2908 toggleBgSkillPick:2955 _renderBgCustom14:2982 giveBackgroundEquipment:3019 renderBackgroundExtras:3064 _armorFromSelect:3172 renderArmorSelect:3184 onArmorPick:3219 onShieldPick:3233 onArmorChange:3252 onManualAC:3281 onManualMaxHP:3288 calcCoinWeight:3311 getActiveConditionsForRender:3325 toggleConditionsPopup:3354 closeConditionsPopup:3366 renderConditionsPopup:3372

**app-conditions.js** (515 строк, 28 функций)  
renderResistances:9 addResistance:58 removeResistance:82 applyDamageResistance:91 conditionShortName:98 _condMatches:116 setConditionsSearch:121 toggleConditionsActiveOnly:122 renderConditionsGrid:128 toggleConditionDesc:181 toggleEffectDesc:189 initConditions:196 getExhaustionLevel:228 adjustExhaustion:235 updateExhaustionDisplay:261 toggleCondition:282 updateConditionsCount:310 loadConditions:319 refreshSaveBonuses:328 _fxMatches:345 setEffectsSearch:350 setEffectsType:351 toggleEffectsActiveOnly:359 renderEffectsGrid:365 initEffects:448 toggleEffect:468 updateEffectsCount:500 loadEffects:509

**app-core.js** (1987 строк, 97 функций)  
$:8 fmtNum:10 getCurrentChar:15 openModal:17 _syncModalOpenFlag:26 closeModal:35 debounce:46 localDateStamp:69 migrateToMulticlass:80 syncClassFields:94 isMulticlass:102 getClassLabel:107 getClassLine:116 checkMulticlassPrereqs:126 check:129 autoFillItemWeight:173 setItemQty:190 _openFromLaunchParams:272 _blockSaving:287 _loadCharsSafe:301 _onStorageChange:316 _stampCurrentCharUpdated:335 saveToLocal:349 initPersistentStorage:373 _formatStorageBytes:394 updateStorageStatus:402 currentScreenName:464 screenBack:470 _modalVisible:489 _closeOpenModals:492 headerBack:502 _rdScreenOpen:530 initRdScreens:533 _screenMotionOk:588 _screenGhostDrop:594 _screenGhostStart:606 _screenEnter:624 _purgeDraftChars:635 showScreen:648 updateHeaderTitle:763 syncDrawerHeader:817 switchTab:829 _rdSheetView:868 openDrawer:887 closeDrawer:900 showCharacterNav:912 hideCharacterNav:920 isInteractive:940 currentActiveTab:963 scrolledDown:1028 closeAction:1035 reset:1042 end:1075 createNewCharacter:1095 getClassColor:1118 getClassIcon:1134 getAbilityIcon:1141 getConditionIcon:1156 getConditionChipIcon:1180 getSpellClassIcon:1198 getSchoolSlug:1215 getSchoolIcon:1219 stripLeadingEmoji:1232 formatTimeAgo:1236 setCharSort:1250 setCharSearch:1257 duplicateCharacter:1261 exportOneCharacter:1273 toggleCharSelectMode:1285 _charSelectedList:1294 _updateCharSelectBar:1297 toggleCharSelected:1314 charSelectAll:1318 _charSelectEmptyToast:1323 exportSelectedCharacters:1326 duplicateSelectedCharacters:1333 deleteSelectedCharacters:1348 updateCharCounter:1366 onDragStart:1383 onDragOver:1384 onDrop:1385 renderCharacterList:1396 renderCharPlate:1490 deleteCharacter:1553 showConfirmModal:1567 safeSet:1621 safeSetChecked:1625 loadCharacter:1634 showToast:1827 showFieldError:1844 clearFieldError:1866 toastAddAction:1876 emptyStateHtml:1894 openHPHistory:1905 closeHPHistory:1933 updateVersionBlock:1938 forceAppUpdate:1969

**app-creator.js** (1149 строк, 111 функций)  
_crChar:27 _crVisible:31 _crStepIndex:37 openCharOrCreator:43 openCreator:48 creatorRender:58 creatorRefresh:82 _crSyncNext:86 creatorHostsPanels:98 creatorSpellRoom:103 _crLockIndex:112 _crRenderFrozen:117 _crGo:122 creatorNext:136 creatorPrev:143 creatorExit:146 creatorManual:149 _crLeaveToSheet:151 _crSetField:165 _crValidBase:175 _crSeg:180 _crRenderBase:193 creatorSetEdition:214 creatorSetName:221 creatorRollName:226 creatorSetGender:234 creatorSetLevel:239 _crCard:253 _crSelectOptions:261 _crRaceData:277 _crSpeciesSingles:282 _crValidRace:286 _crRaceMeta:293 _crRaceDesc:307 _crRenderRaceList:313 _crRenderRace:335 creatorRaceSearch:369 creatorPickRace:376 creatorPickSpeciesOpt:383 _crClassMeta:407 _crSubclassOpen:418 _crValidClass:423 _crBuildsFor:428 _crRenderClass:435 creatorPickClass:479 creatorPickSubclass:489 creatorPickBuild:496 _crBgDef:506 _crFeatName:510 _crValidBg:515 _crBgMeta:524 _crRenderBg:536 _crRenderBgStats:558 _crChip:595 creatorPickBg:599 creatorBgStatMode:606 creatorBgStat:607 creatorBgCustomStat:608 creatorBgCustomFeat:609 _crRenderAbil:617 _crAfterAbil:621 _crValidAbil:627 _crLeaveAbil:631 _crTodo:658 _crValidChoices:662 _crRenderChoices:664 _crAfterChoices:672 _crMount:683 _crUnmountPanels:694 creatorChoicesSync:707 _crTodoGo:722 _crGoTo:726 _crRenderMastery:732 creatorToggleMastery:744 _crRenderClassChoices:757 _crTargetLevel:775 _crLevelPending:777 _crValidLevels:781 _crRenderLevels:785 _crAfterLevels:793 creatorLevelsSync:809 creatorHpMode:822 creatorLevelUp:824 _crRollLevelHp:837 _crSpellRows:853 _crSpellRow:870 _crValidSpells:874 _crListRoom:879 _crBuildSpells:889 push:893 _crHasSpell:903 _crRenderSpells:907 _crRenderMySpells:932 creatorRemoveSpell:954 creatorOpenSpells:963 creatorToggleSpellPrep:967 creatorAddBuildSpells:977 _crGearTodo:1003 _crValidGear:1007 _crRenderGear:1009 creatorGearSync:1015 _crBgEquip24:1029 _crRenderPersona:1049 creatorSetAlign:1066 creatorSetDeity:1073 creatorPersonaGen:1075 creatorPersonaVariant:1082 put:1091 _crRenderSummary:1104 _crSummaryTodo:1130 _crGoStep:1141

**app-desktop.js** (528 строк, 15 функций)  
syncFromStatusBar:144 syncStrip:203 setRailOpen:214 syncRdToggles:221 _esc:241 _stripEmoji:247 _condIcon:251 setRowExpanded:257 collapseRow:263 renderRrConditions:265 renderRailSlots:311 renderRailConc:353 updateRailHpRow:368 rrApplyHP:383 init:396

**app-dice.js** (1717 строк, 83 функций)  
openDiceModal:6 _prewarmDiceBox:60 openDiceModalForRoll:75 closeDiceModal:82 _diceModalActive:98 showDiceRollOverlay:104 hideDiceRollOverlay:118 toggleDicePopover:126 closeDicePopovers:149 clearDiceHistory:159 _diceHistoryRefresh:175 resetDiceResult:181 _updateDiceHistoryBadge:193 rollCustomFormulaFromMain:206 diceInsertToken:210 diceFormulaBackspace:216 setDiceMode:235 rollDiceWithSelectedMode:242 rollDice:246 _quickRollCompute:341 _quickRollModStr:360 _emitDiceRolled:366 _setDiceSettled:374 _setSettledDice:384 _quickRollRecord:401 _quickRollInfoText:408 _quickRollToastText:415 _rollSrc:433 quickRoll:440 renderQuickRollStrip:501 updateQuickRollStripVisibility:524 dismissQuickRollStrip:540 openDiceRollHistory:545 drawDiceSVG:558 _waitDiceBoxModule:577 _diceLsGet:597 _getAccentColor:605 _getDiceTheme:624 _getDiceThemeColor:631 setDiceTheme:634 _syncDiceThemeButtons:640 _getDiceBg:650 setDiceBg:657 _syncDiceBgButtons:663 _diceDbg:673 _initDiceBox:678 _diceFaceValue:773 animateDice3d:795 animateDice2d:999 buildDie:1025 tick:1093 _applyDiceCritGlow:1116 parseDiceFormula:1137 _formulaCanon:1173 _renderFormulaResult:1185 rollFormula:1221 _rollFormulaFrom:1303 _diceFieldErrOpts:1318 diceFormulaBlur:1324 rollCustomFormula:1334 renderDiceHistory:1337 createParticles:1363 _diceShapeSvg:1397 renderDiceFan:1404 _paintSelectedDie:1423 _diceHeroSvg:1447 _paintDiceMode:1457 selectDie:1472 rollSelectedDie:1491 toggleDiceFormulaPanel:1500 _savedRollFormula:1519 _savedRollsClean:1522 _savedRollNewId:1537 _savedRollLabel:1540 renderSavedRolls:1544 savedRollRoll:1564 savedRollTap:1571 savedRollEdit:1587 savedRollCancel:1604 savedRollSubmit:1609 savedRollDelete:1630 savedRollFromDice:1648 _diceHotkeys:1669

**app-help.js** (1396 строк, 60 функций)  
openHelp:12 openTabHelp:19 closeHelp:27 switchHelpSection:46 getHelpFlag:111 setHelpFlag:115 welcomeGoStep:121 showWelcome:131 closeWelcome:138 welcomeContinue:144 welcomeSkipExperienced:150 welcomeBack:156 welcomeFinish:163 dismissWelcome:196 maybeShowWelcome:199 restartOnboarding:204 _tourWide:241 _ensureTourDom:244 _resolveTarget:285 _tourFirstVisible:300 _tourAnyModalVisible:320 _tourModalOpen:326 _tourStartWhenClear:338 startTour:350 startListTour:363 startSheetTour:367 _tourTyping:379 maybeStartSheetTour:384 startCreatorTour:407 maybeStartCreatorTour:412 _buildCreatorSteps:424 _leaveHelpForTour:435 restartTour:442 startTabTour:471 maybeStartTabTour:490 tourNext:517 tourPrev:522 endTour:528 _showTourStep:538 _setBox:602 _computeTourBoxes:618 snap:620 corner:633 _layoutTourCorners:655 _layoutTour:672 rectOf:689 _onTourKey:815 _onTourReflow:821 _bindTourGlobal:827 _unbindTourGlobal:832 _buildListSteps:843 _buildSheetSteps:893 _buildStatsSteps:1003 _buildProgressSteps:1044 _buildSpellsSteps:1102 _buildInventorySteps:1145 _buildBattleSteps:1191 _buildNotesSteps:1266 _buildPartySteps:1307 _buildJournalSteps:1365

**app-home.js** (288 строк, 16 функций)  
getLastCharacter:22 _homeCantripCount:34 _homeHeroChips:48 _homePlural:68 _homeHeroSig:80 _homeHeroSubtitle:92 renderHomeHero:108 _homeSyncMenu:177 toggleHomeSection:203 homeContinue:220 openDataModal:232 closeDataModal:237 homeExportPdf:247 openAboutModal:261 closeAboutModal:268 _homeSyncContinue:273

**app-hp.js** (2122 строк, 74 функций)  
openRestModal:6 closeRestModal:11 showRestMain:18 showShortRestInfo:33 showLongRestInfo:34 selectRestType:36 _restResNames:53 _restResLine:72 _restSlotsSpent:78 _restRecoveries:85 _restRecoveryHtml:98 _restRefreshRecovery:103 _renderRestPreview:107 _restHasSlots:145 showRestResult:151 adjustHitDice:161 _restHitDiceChosen:173 adjustHitDiceSize:180 updateHitDiceInfo:187 confirmRest:220 openLevelUpModal:317 _showMulticlassScreen:348 luPickAnotherClass:393 openMulticlassNewClass:400 confirmMulticlassNewClass:459 _showLevelUpPreview:470 closeLevelUpModal:651 confirmLevelUp:664 _luShowResult:799 luFinishChoices:865 luRefreshChoices:877 luSetSubclass:884 luApplyFeatById:904 luApplyAsi:950 _luFeatChoiceAt:971 _luChoiceOpensAt:980 _luSub:986 _ccDefsFor:990 _luAsiDone:1001 _luBuildFor:1007 luApplyAllRecommendations:1013 _luSpellGainParts:1135 pluralRu:1140 delta:1144 _luResMap:1163 luBuildChoicesScreen:1174 recBadge:1184 luAddRecommendedSpells:1345 luGoToSpellsTab:1373 openLevelDownConfirm:1385 confirmLevelDown:1430 loadDeathSaves:1463 toggleDeathSave:1507 resetDeathSaves:1524 updateHPDisplay:1537 hpToggleRow:1629 hpSetRowOpen:1638 updateHPSummary:1646 updateHPRows:1710 quickHP:1728 setHPAbsolute:1854 addHPHistory:1879 _hpUndoPrepare:1896 _hpUndoConcSnap:1916 _hpUndoConcRestore:1933 undoHPChange:1956 showHPToast:1986 applyCustomHP:2004 saveTempHP:2021 rollHitDieQuick:2035 renderHitDiceIcons:2067 rollDeathSave:2081 _luSlotPart:2112 _luPactPart:2115

**app-inventory.js** (2458 строк, 136 функций)  
filterInventory:6 _isBackpackOff:26 _isItemActive:29 toggleBackpackOff:34 rdInvStatus:46 getSlotsTotal:59 calcUsedSlots:69 updateSlotsDisplay:85 renderPouches:130 renderInventory:151 toggleInvItem:279 editItemDirect:284 deleteItemDirect:285 updateInventoryWeight:305 countAttuned:340 _hasAttunable:350 toggleAttuned:357 updateAttuneCount:379 adjustItemCharges:390 openItemModal:406 closeItemModal:480 syncItemArmorFields:485 syncWornArmor:497 submitItem:526 openMagicCatalog:598 closeMagicCatalog:615 renderMagicCatalog:620 fillFromMagicItem:652 openGearCatalog:705 closeGearCatalog:721 renderGearPacks:726 renderGearCatalog:736 fillFromGearItem:764 addPackToInventory:787 rollTrinket:809 _weaponPresets2024:845 _weaponMasteryGrant:866 getWeaponMasteryLimit:891 weaponMasteryPending:895 canMasterWeapon:900 getWeaponMasteryProp:909 isWeaponMastered:916 toggleWeaponMastery:919 toggleWeaponThrown:938 _weaponCatalog:946 renderWeaponPresets:965 filterWeaponPresets:1032 toggleWeaponFilter:1036 fillWeaponPreset:1043 _resetWeaponForm:1061 openWeaponModal:1082 closeWeaponModal:1092 editWeapon:1100 deleteCustomWeapon:1130 _weaponPresetByName:1156 checkWeaponProficiency:1163 submitWeapon:1191 weaponRowTap:1282 renderWeapons:1296 isLightWeapon:1402 toggleTWFStyle:1407 rollTWFAttack:1415 _weaponDamageRoll:1463 _weaponDmgCaption:1485 _weaponFxTag:1494 rollTWFDamage:1499 _unarmedStrike:1514 _weaponAt:1519 rollWeaponAttack:1523 _attackBonusTail:1585 rollWeaponDamage:1589 _canDivineSmite:1622 openDivineSmite:1626 _divineSmite:1650 rollDivineStrike:1684 removeWeapon:1702 _invDndInit:1736 _invClearIndicators:1765 _invSetIndicator:1774 _invCleanup:1779 _invCancelDrag:1786 _invMoveItem:1794 _invCommitDrop:1811 invDragStart:1832 invDragOver:1842 invDragLeave:1859 invDrop:1863 invDragEnd:1869 invTouchStart:1876 invTouchMove:1892 invTouchEnd:1924 quickSlotsClean:1946 quickSlotIconValid:1963 quickSlotAutoIcon:1969 _qsList:1988 _qsFindItem:1992 _qsFindSpell:2002 _qsResolve:2007 _qsItemQid:2010 _qsQty:2014 _qsConsumable:2018 quickSlotIndex:2024 quickSlotAdd:2030 quickSlotRemove:2040 quickSlotPrune:2047 _qsBusy:2054 quickSlotConsume:2060 _qsHealFormula:2071 quickSlotUse:2077 quickSlotToggle:2103 _qsBtnHtml:2137 quickSlotIconPickFor:2144 quickSlotIconPick:2151 quickSlotIconClose:2188 quickSlotIconSet:2193 quickSlotIconUpload:2206 quickSlotIconEncode:2222 quickDockEdit:2241 quickDockCancel:2242 quickDockHint:2243 quickDockRemoveAt:2247 quickDockReplaceAt:2255 _qsRefreshCards:2266 renderQuickDock:2271 _rdNorm:2324 _rdMatch:2325 _rdFindRows:2330 byPrefix:2335 rdFindRender:2379 rdFindFocus:2391 rdFindBlur:2401 rdFindKey:2407 _rdReveal:2415 rdFindPick:2420 rdExchPreview:2436 rdExchange:2451

**app-io.js** (1084 строк, 63 функций)  
_buildExportPayload:9 exportData:25 _isValidImportedChar:38 _importNum:48 _sanitizeImportedChar:49 _sanitizeHpEntry:105 _normalizeImportedSpell:114 _isValidImportedSpell:125 _collectCharUserSpells:129 _ingestImportedUserSpells:147 _spellBaseById:193 _unpackSpell:201 _countUnresolvedSpells:223 _unresolvedNote:231 _importTooNew:236 _packSpell:245 _packCharForExport:256 _unpackCharSpells:263 _buildCharEnvelope:269 _buildCharsEnvelope:285 _charExportFileName:310 _downloadText:313 _shareableFile:324 shareOneCharacter:335 copyCharToClipboard:352 pasteCharFromClipboard:365 _extractCharsFromImport:383 _applyFullRestore:395 _warnEditionMix:444 run:445 importData:460 importOneCharacter:520 _importOneCharText:537 _consumeLaunchFiles:619 _importLaunchText:652 exportSpells:659 importSpells:668 exportSessionLog:741 _packStr:767 _packSlug:768 customWeaponsClean:772 _packNameList:793 _normalizePack:803 _packsClean:827 _packChars:836 packsUsage:838 _packSummary:849 _packVersionCmp:858 loadPacks:866 savePacks:883 importPackText:900 _importPackParsed:905 _packsSync:938 packByCode:949 packBookCodes:956 _packLabelName:962 _edWithPacks:966 packWeapons:995 _packIdHash:1020 _packSpellsAll:1025 packSpells:1052 packProfNames:1058 exportPack:1073

**app-log.js** (398 строк, 23 функций)  
now:32 fmtTime:34 safeData:45 push:66 schedulePersist:88 loadPrevious:104 newId:111 lineToText:117 jsonShort:122 appVersion:128 exportText:134 matchFilter:236 rowHtml:245 esc:257 renderAll:262 onNewEntry:274 openPanel:289 closePanel:298 copyAll:304 fallbackCopy:314 downloadAll:324 showPrevious:336 wirePanelButtons:350

**app-migrate.js** (1124 строк, 2 функций)  
migrateCharacter:6 _backfillHomebrewFlag:1116

**app-notes.js** (1538 строк, 77 функций)  
renderNotes:43 _renderNotesSubtabs:62 notesSwitchTab:84 _renderNotesMain:96 _findTab:114 _getSectionVariants:133 onGenderChange:144 _renderSectionsView:174 _renderVariantsPanel:229 _renderMdToolbar:254 notesToggleSection:286 notesToggleVariants:302 notesPickVariant:314 notesRegenerateAll:325 _notesHasBuildVariants:363 _ngRaceKey:372 _notesGenVariants:382 pick:389 join:390 many:391 list:399 notesGenerate:420 _notesSyncGenBtn:455 notesPickRandomVariant:460 _applyVariantToSection:473 _setSectionText:487 _mdToHtml:502 closeLists:514 _countStats:554 _bindSectionInputs:561 _updateStats:574 _notesHotkeys:583 notesMdInsert:598 wrap:607 linePrefix:614 notesTogglePreview:664 notesUpdateSection:683 _syncTakenFeatsLocation:698 _renderEntriesView:711 _renderEntryCard:766 notesPinDragStart:813 notesPinDragOver:823 notesPinDragLeave:832 notesPinDrop:837 notesPinDragEnd:847 _notesReorderPinned:856 notesSetTagFilter:884 notesJumpToNpc:890 notesOpenEntryModal:918 notesCloseEntryModal:953 _notesRenderModalTags:958 notesAddModalTag:970 notesModalTagKeydown:980 notesRemoveModalTag:984 notesSaveEntryModal:990 notesDeleteEntry:1038 notesTogglePin:1059 _notesLogJournal:1094 notesSearchInput:1120 notesSearchKeydown:1127 _hlText:1145 _renderSearchResults:1163 notesClearSearch:1242 notesToggleMenu:1253 _notesMenuClose:1266 notesMenuAction:1272 _notesCharName:1287 _notesTriggerDownload:1292 notesExportMd:1300 notesExportJson:1345 _notesSanitizeEntry:1357 _notesFileTooBig:1368 notesHandleImportJson:1376 _notesApplyImport:1397 notesHandleImportMd:1437 notesPrint:1473 _notesFlashSaved:1504

**app-party.js** (2378 строк, 172 функций)  
getMonsterTypeIcon:37 saveParty:59 saveBattle:64 getMonsterIcon:71 getFactionColor:72 getFactionLabel:77 getStatusColor:83 openPartyTab:89 renderMyChar:97 renderAllies:131 _pentLabel:161 _pentOpen:201 _pentClose:214 _pentSave:219 _pentDelete:245 _pentStatus:254 _pentExport:259 _isValidPentry:266 _pentSafeIcon:271 _pentNormalize:276 _pentImport:299 openAddAllyModal:340 openEditAllyModal:341 closeAddAllyModal:342 saveAlly:343 deleteAlly:344 setAllyStatus:345 exportAllies:346 importAllies:347 openAddNPCModal:349 openEditNPCModal:350 closeAddNPCModal:351 saveNPC:352 deleteNPC:353 setNPCStatus:354 exportNPCs:355 importNPCs:356 openAddMonsterModal:358 openEditMonsterModal:359 closeAddMonsterModal:360 saveMonster:361 deleteMonster:362 setMonsterStatus:363 exportMonsters:364 importMonsters:365 _monSigned:372 _monFormFill:373 _monFormStat:389 monsterFormRefresh:390 toggleMonsterSave:406 monsterAddAttackRow:407 _monFormRead:419 _monFormApply:433 monsterSaveBonus:444 monsterStatBlockHtml:449 monsterRoll:475 monsterAttackRoll:479 _monCatalog:490 _monCatalogIndex:496 _monCatalogPut:502 deleteCatalogMonster:512 addMonsterFromCatalog:524 _npcAttColor:544 renderNPCs:550 renderMonsters:591 _openSrdMonsterPickerLazy:646 openSrdMonsterPicker:656 openSrdMonsterPickerForBattle:658 _openSrdMonsterPickerCore:663 closeSrdMonsterPicker:706 setSrdMonsterSearch:711 setSrdMonsterCr:712 setSrdMonsterEdition:713 renderSrdMonsterPicker:715 addMonsterFromSRD:785 openSrdNpcPicker:826 _openSrdNpcPickerCore:835 closeSrdNpcPicker:856 setSrdNpcSearch:858 setSrdNpcAtt:859 renderSrdNpcPicker:861 addNpcFromSRD:892 openBattleTab:922 buildBattleSetupList:935 setBattleSearch:955 toggleBattleSection:956 renderBattleSetup:961 battleEncounterInput:1009 renderBattleDifficulty:1029 toggleBattleCheck:1054 battleDragStart:1059 battleDragOver:1060 battleDrop:1061 battleDragEnd:1069 rollInitiativeValue:1074 sortParticipantsByInitiative:1079 _findPartyMonster:1086 _participantCombatMeta:1096 _makeBattleParticipant:1121 _battleParticipantHP:1134 _addSrdMonsterToBattle:1145 _addCatalogMonsterToBattle:1175 _participantStatBlock:1199 startBattle:1207 getParticipantDesc:1229 showTrackerInfo:1252 getSelfStatusFromHP:1296 syncSelfBattleStatus:1313 renderBattleTracker:1323 renderBattleCastPanels:1416 _battleCondList:1458 _battleCondSet:1466 _battleCondMeta:1471 _battleCondDots:1474 openBattleCondPicker:1488 closeBattleCondPicker:1493 _renderBattleCondPicker:1498 toggleBattleCondition:1545 adjustBattleExhaustion:1560 adjustBattleHP:1579 setBattleHP:1593 setBattleHPMax:1624 setBattleInitiative:1635 rerollInitiative:1647 battleRollD20:1659 removeBattleParticipant:1664 setBattleStatus:1682 _battleStatusFromHp:1692 _battleSyncHpStatus:1702 offerCastDamageToBattle:1713 _castDamageTargets:1730 _castDamageAmount:1736 _renderCastDamageModal:1742 setCastDamageHalf:1805 toggleCastDamageTarget:1813 _castDamageHit:1823 applyCastDamageToTarget:1836 applyCastDamageTargets:1846 closeCastDamageModal:1856 _castHealTargets:1865 offerCastHealToBattle:1871 _renderCastHealModal:1879 toggleCastHealTarget:1924 applyCastHealTargets:1931 closeCastHealModal:1953 _castDebuffTargets:1974 offerCastDebuffToBattle:1980 _renderCastDebuffModal:1996 toggleCastDebuffTarget:2052 pickCastDebuffTarget:2062 applyCastDebuffTargets:2071 closeCastDebuffModal:2099 _battleDebuffChips:2108 removeBattleDebuff:2125 removeBattleDebuffsForSpell:2138 clearAllBattleDebuffs:2153 _logTurn:2158 _battleNewRound:2165 nextTurn:2173 _battleEconomyRow:2189 toggleBattleEconomy:2201 resetBattleEconomy:2207 prevTurn:2211 tickCastEffectsRound:2222 endBattle:2250 _dmRefEsc:2324 _dmRefGroup:2328 renderDmRef:2339 t:2343 openDmRef:2359 closeDmRef:2365 switchDmRef:2369

**app-pdf.js** (1040 строк, 33 функций)  
_pdfEnsureFont:8 _pdfNewDoc:19 _hexToRgb:28 _pdfImgToDataUrl:36 _pdfLoadSchoolIcons:61 _pdfDecoBorder:77 _pdfSafeName:111 _pdfFormatMod:115 _pdfRule:118 _pdfSection:126 _pdfNeed:137 _pdfMultiline:147 _pdfFooter:165 _pdfStatsAndCombat:264 _pdfSaves:358 _pdfSkills:386 _pdfOrigin2024:416 _pdfAttacks:446 _pdfSpells:483 _pdfInventory:581 _pdfNotes:636 _scLineH:738 _scColor:740 _spellCardList:746 _spellCardBody:759 _spellCardFit:767 _scClip:781 _scWhiteIcon:787 _scCutMarks:809 _scGeom:824 _scDiamond:866 _scDrawCard:871 _spellCardFaces:960

**app-proficiencies.js** (665 строк, 21 функций)  
profSourceLabel:19 getLanguageChoiceSlots:30 renderLanguages:71 addChoiceLanguage:158 addCustomLanguage:176 removeCustomLanguage:203 getToolChoiceSlots:228 _packProfOptgroup:297 buildToolOptionsHtml:306 renderTools:327 addChoiceTool:400 addCustomTool:417 removeCustomTool:444 renderArmorProf:463 renderWeaponProf:513 addCustomArmorType:577 removeCustomArmorType:593 addCustomWeaponType:605 removeCustomWeaponType:620 addCustomSpecificWeapon:631 removeCustomSpecificWeapon:652

**app-progress.js** (1071 строк, 65 функций)  
_pgArg:19 _pgClassList:24 _pgDisc:42 _pgStatic:54 _pgAttn:60 _pgFeat:65 _pgActRow:72 _pgHeadInner:77 _pgHead:90 _pgAboutRow:96 _pgProfRow:111 _pgAsiRow:129 _pgXpRow:152 _pgSlotRows:165 _pgAttention:206 _pgGrownLast:253 _pgClassRow:266 _pgClasses:310 _pgNext:326 _pgClassWord:380 _pgAvailableClasses:389 _pgActions:402 _pgBuild:420 openProgressTab:433 openProgress:443 pgTabActive:454 pgRefresh:461 pgSetSubclass:469 pgFocusSubclass:484 pgLevelUp:501 pgLevelDown:506 pgAfterLevelModal:512 pgAddClass:523 renderClassDev:537 _pgSheetAboutRow:556 _pgSubclassRows:574 syncClassFieldUI:600 _pgOwnSubclasses:646 pgEditSubclass:656 _subclassRecord:661 _subclassUnlock:666 _subclassClasses:671 _subclassPicked:677 _subclassRepick:682 subclassFormClassChanged:691 subclassAddFeature:697 subclassRemoveFeature:716 openSubclassForm:721 closeSubclassForm:747 _subclassFormDone:752 submitSubclassForm:760 deleteSubclassForm:794 openFeatureInfo:815 _fiRuleNotes:859 _mlTotal:898 _mlMissing:903 openMcLayout:909 mlSetClass:921 mlLevel:929 mlSetSub:938 mlAdd:943 mlRemove:949 _mlRender:955 _mlPruneAsi:1020 mlApply:1031

**app-settings.js** (907 строк, 90 функций)  
_getTheme:8 _isEffectiveLight:15 _resolveTheme:22 _applyTheme:27 setTheme:40 _syncThemeButtons:46 _getAccent:57 _applyAccent:64 setAccent:71 _syncAccentButtons:82 _getAutoAccent:113 _accentForClass:125 _applyClassAccent:128 _refreshAccent:131 setAutoAccent:139 _syncAutoAccentToggle:144 getEdition:160 setEdition:168 _syncEditionButtons:177 _getStatsLayout:194 _applyStatsLayout:201 _statsInCards:208 _statsRowTarget:212 _placeStatRows:230 setStatsLayout:246 _syncStatsLayoutButtons:253 _getSheetLock:267 setSheetLock:271 _syncSheetLockButtons:276 _wakeLockSupported:287 _getWakeLockOn:288 _applyWakeLock:292 setWakeLock:307 _syncWakeLockButtons:312 _getHeaderAutohideOn:322 setHeaderAutohide:325 _syncHeaderAutohideButtons:330 _getTrackXpOn:338 _applyTrackXp:341 setTrackXp:344 _syncTrackXpButtons:349 _getAttackDamageOn:370 setAttackDamage:373 _syncAttackDamageButtons:377 isEditionSplit:386 setEditionSplit:389 _syncEditionSplitButtons:394 openBooksScreen:404 _bookRowHtml:408 _renderBooksScreen:418 setBookOn:450 setBooksPreset:456 _afterBooksChange:465 _syncBooksSummary:477 _getStatsCollapsed:491 _applyStatsCollapsed:494 toggleStatsCollapsed:499 _getStoredDensity:513 _getDefaultDensity:521 _getDensity:528 _applyDensity:531 setDensity:535 _syncDensityButtons:541 _onViewportDensityChange:549 _getFontScale:567 _applyFontScale:574 setFontScale:585 _syncFontScaleUi:596 _getGlassAlpha:611 _getGlassBlur:618 _applyGlassAlpha:625 _applyGlassBlur:626 setGlassAlpha:627 setGlassBlur:637 _syncGlassUi:646 _getSpaceMode:695 _applySpaceBg:702 setSpaceMode:717 _syncSpaceButtons:723 _spaceOnScroll:742 _applyDymkaIcons:770 _initAppLinks:783 openSupportLink:815 _isStandalone:827 _isIos:833 _installMode:837 _syncInstallUi:842 installApp:855 openSettingsModal:879 closeSettingsModal:894

**app-sheet2.js** (573 строк, 27 функций)  
esc:15 fm:20 abName:21 listText:22 ensureNodes:30 render:83 build:104 hpBlock:239 restBlock:266 atkRow:274 weaponsBlock:285 diceBlock:297 slotsBlock:307 condBlock:323 buildBattle:329 buildRail:333 buildPersona:338 buildSpellHead:349 classFeatures:363 classResources:412 rollsHtml:447 closePop:468 outside:476 onKey:477 openPop:478 poolFormula:534 schedule:558

**app-spells.js** (2346 строк, 117 функций)  
toggleSpellStatRow:9 toggleEmptySlotLevels:20 renderSpellSlots:27 rdSlotStripToggle:108 rdSlotMax:112 renderRdSlotStrip:130 togglePactSlot:165 adjustPactSlots:176 syncSpellSlotsFromClass:188 updateSpellSlots:197 toggleSpellSlot:208 adjustSpellSlots:219 restoreAllSlots:230 setSpellVersion:241 _syncSpellVersionLock:252 setSpellClass:261 _charIsThirdCaster:270 _charSpellClassKey:276 _charMaxCastableLevel:288 _defaultSpellVersion:296 toggleSpellOnlyAdded:302 _renderSpellOnlyAdded:306 _spellPrepRoom:318 _spellPrepPending:324 _renderSpellPrepAll:330 prepareAllSpells:337 openSpellSearch:354 markCharOwnClassFilter:381 closeSpellSearch:410 _featPickCtx:421 featAddFixedSpells:436 openFeatSpellPicker:462 _featPickProgressText:479 _renderFeatPickBar:485 featPickSetClass:506 _featPickCandidates:514 _renderFeatPickList:524 addFeatSpell:555 removeFeatSpell:575 _parseSpellClassList:598 _syncNewSpellClassChips:602 toggleNewSpellClass:609 _fillNewSpellDamageTypes:634 _toggleHidden:641 updateNewSpellMechFields:649 _hbFormulaCheck:664 _collectHbEffect:673 _spellIdArg:711 _findHomebrewSpell:717 openAddSpellForm:725 _syncCustomSpellAcrossChars:804 _purgeCustomSpellFromChars:822 deleteCustomSpell:841 _deleteCustomSpellConfirmed:850 closeAddSpellForm:864 submitNewSpell:868 renderSpellSearch:958 spellCompRu:1042 addSpell:1047 removeSpell:1082 toggleSpellCard:1096 renderMySpells:1101 _spellActiveBadgeText:1249 _spellActiveBadgeHtml:1253 updateSpellActiveBadges:1256 _prepEntries:1279 _spellPrepEntry:1297 _prepLimit:1302 calcMaxPrepared:1318 _known2014:1325 calcMaxKnownSpells:1340 _knownSpellCount:1346 calcMaxCantrips:1356 isPrepClass:1365 _subclassSpellNames:1371 syncSubclassSpells:1404 spellNeedsPrep:1431 _preparedCount:1447 openSpellCardsMenu:1455 isSpellPrepared:1470 toggleSpellPrepared:1480 renderPrepCounter:1506 _castableSlotOptions:1559 _wizardPick:1584 _spellMasteryFree:1587 _signatureResId:1592 _arcanumResId:1599 castSpell:1609 _castSpellWithSlot:1630 _finishCast:1678 applyCastEffects:1728 _applyCastForm:1765 openCastVariantChooser:1778 pickCastVariant:1817 closeCastVariantChooser:1827 _applyCastSummon:1840 _nextCastInstanceId:1874 _replaceCastInstance:1882 _ensureCastInstance:1912 _applyCastDamage:1932 _rollCastDamage:1959 _startCastRepeat:2029 castRepeatDamage:2043 _applyCastDebuff:2068 castSpellAttackMod:2109 castStatMod:2117 _agonizingBonus:2139 _applyCastHeal:2158 _castHealApply:2182 _applyCastTempHp:2188 applyCastTempHp:2205 _applyCastHpMaxBonus:2219 openCastChooser:2239 closeCastChooser:2260 canCastAsRitual:2273 castRitual:2295 cancelRitual:2334

**app-sync.js** (696 строк, 46 функций)  
_syncLog:22 _syncEnabled:26 _syncRedirectUri:30 _syncDevice:34 _syncGetAuth:41 _syncSetAuth:48 _syncTokenValid:55 syncSignIn:59 syncSignOut:76 syncTurnOff:87 _syncConsumeHash:110 _driveFetch:146 _driveList:160 _driveFind:167 _driveRead:171 _syncCheckDoc:180 _driveWrite:190 _syncLoadState:207 _syncSaveState:215 syncTombstone:219 _syncExpired:227 syncSchedule:233 _syncUserSpells:240 _syncHashes:245 _syncKeepLive:255 _syncNameDupes:275 _syncAskDupes:282 _syncDestructive:293 lost:294 _syncApply:302 _syncFixChar:332 _syncMergeExtra:337 _syncRun:348 syncNow:416 syncOverwrite:470 _syncStable:480 _syncHashStr:488 syncHashChar:497 _syncClone:499 _syncUnpackChar:501 _syncPackChar:507 _syncMergeList:513 syncMerge:545 _syncBtn:639 _syncTimeLabel:648 renderSyncRow:655

**app-ui.js** (1574 строк, 98 функций)  
injectSkeletons:12 firstLoadSkeleton:28 highlightMatch:39 renderDeityDatalist:58 openAvatarModal:76 closeAvatarModal:95 handleAvatarFile:98 applyAvatarFromUrl:124 applyAvatar:133 removeAvatar:151 renderSheetAvatar:170 prefersReducedMotion:186 animateCountUp:192 tick:200 _reportError:223 swProgressToast:254 swProgressToastRemove:267 swInstallFailed:271 swWatchFirstInstall:284 swRegister:314 swTelegramBlock:349 swSupportBlock:360 showUpdateModal:372 later:398 onKey:405 checkWhatsNew:415 showWhatsNewModal:427 toggleAccordion:464 initCharResources:484 getResourceMax:493 getCharResourceDefs:514 currentDieSize:544 crRow:556 crRestoreLabel:569 crResourceRow:585 crRecoveryHint:655 crResName:660 crFlexActs:669 _crFlexContext:688 _crFlexDone:698 flexSlotToPoints:705 flexPointsToSlot:719 crPointRecoveryAmount:738 crPointRecoveryActs:743 recoverPointsByResource:749 crPortentRolls:769 crPortentMeta:773 crPortentActs:779 _crPortentContext:785 crRollPortent:795 usePortent:802 crSlotRecoveryBudget:817 crSlotRecoveryActs:821 recoverSlotByResource:836 crPassiveNotes:862 rollSneakAttack:871 rollResourceDie:895 crManeuverRows:914 crRowsHtml:931 crSetRows:968 renderClassResources:983 spendResource:1001 resourceEffectOn:1022 resourceEffectOff:1030 resetResource:1037 toggleResourcePip:1047 resourceRollOnSpend:1072 resetResourcesByRest:1085 getJournal:1135 addJournalEntry:1140 filterJournal:1162 renderJournal:1169 deleteJournalEntry:1205 openAddJournalEntry:1214 closeAddJournalEntry:1219 saveJournalEntry:1222 getCompanions:1242 renderCompanions:1247 companionHP:1292 buildFamiliarFormOptions:1305 onCompanionTypeChange:1317 applyFamiliarForm:1325 openAddCompanionModal:1337 summonFamiliar:1354 openPrefilledCompanionModal:1364 openEditCompanionModal:1375 closeAddCompanionModal:1395 saveCompanion:1398 deleteCompanion:1423 switchProfilesTab:1439 clipChangelogText:1454 expandChangelogItem:1465 clCleanText:1477 renderChangelog:1483 openItemRef:1531 closeItemRef:1537 switchItemRef:1542 _syncHeaderHeight:1560

**app-wiki.js** (856 строк, 71 функций)  
_wikiPlural:33 _wikiLoreCount:37 wikiRegister:64 wikiCrumbs:71 _wikiCrumbGo:94 wikiExit:97 _wikiRecentGet:101 wikiRecentPush:105 _wikiRecentOpen:110 wikiEdition:118 wikiEdData:125 setWikiEdition:127 openWiki:132 _wikiNorm:142 _wikiHelpTabs:145 _wikiHelpHits:159 wikiUpdateHelpLink:180 openWikiLore:200 _wikiRow:202 _wikiGo:211 wikiJump:212 _wikiHubItems:217 renderWiki:226 _wikiClassNames:325 _wikiClassSource:333 _wikiProfList:339 _wikiToolsText:348 openWikiClasses:355 openWikiClass:361 wikiClassBack:371 setWikiClassEdition:375 _wikiCRow:383 _wikiCGo:391 _wikiFact:393 _wikiFeatureRows:400 renderWikiClass:411 _wikiSrcLabel:514 _wikiLoreList:519 _wikiFeatByName:530 _wikiLoreEnsure:537 _wikiLoreOpen:543 openWikiRaces:554 openWikiBackgrounds:555 openWikiFeats:556 wikiLoreBack:558 setWikiLoreEdition:562 _wikiLRow:570 _wikiLGo:578 _wikiStatsText:580 _wikiPara:585 _wikiRaceSource:594 _wikiMeters:598 _wikiRacePage:603 _wikiBgPage:626 _wikiFeatPage:646 renderWikiLore:657 _wikiLoreSearch:697 _wikiCondName:715 _wikiParaBr:718 _wikiCondPage:728 _wikiGlossMap:735 add:737 _wikiGlossPage:750 _wikiAbilPage:756 _wikiOptDict:765 _wikiOptGroup:778 _wikiOptReq:783 _wikiOptPage:793 wikiOpenGloss:805 wikiOpenMyClass:813 _wikiGlossSearch:821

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

**version.js** (193 строк)  
APP_VERSION:9 APP_VERSION_DATE:10 APP_CHANGELOG_RECENT:12

**data.js** (3890 строк)  
_ASI:7 _FEAT:8 SCHEMA_VERSION:29 DAMAGE_TYPES:32 DEFAULT_CHARACTER:39 FAMILIAR_FORMS:129 SAVES_DATA:151 CONDITIONS:160 EFFECTS_DATA:183 CLASS_FEATURES:238 SPELL_PREP_CLASSES:509 CANTRIPS_KNOWN_2014:518 SPELLS_KNOWN_2014:529 SPELL_SLOTS_BY_LEVEL:538 CLASS_HIT_DICE:622 SUBCLASSES:629 SOURCE_LABELS:650 SUBCLASS_SOURCE:677 SUBCLASS_CREDIT:737 BOOK_CODES:756 _booksOffCache:759 CLASS_SOURCE:821 SUBCLASS_LEVEL:837 SUBCLASS_FEATURES:854 WEAPON_PRESETS:1677 ITEM_ICONS:1721 CATEGORY_NAMES:1722 GEAR_PACKS:1731 RACE_DATA:1826 BACKGROUND_SKILLS:2443 BACKGROUND_ALIASES:2522 DEITY_ALIGN_LABELS:2535 DEITIES_DATA:2540 LANGUAGE_CATALOG:2608 RACE_LANGUAGES:2645 CLASS_LANGUAGES:2747 TOOL_CATALOG:2753 RACE_TOOLS:2809 CLASS_TOOLS:2821 SUBCLASS_LANGUAGES:2830 SUBCLASS_TOOLS:2853 RACE_ARMOR:2882 RACE_WEAPONS_SPECIFIC:2888 CLASS_WEAPONS_SPECIFIC:2904 RACE_NAME_POOLS:2917 RACE_NAME_GROUP:2959 SUBCLASS_ARMOR:2974 ARMOR_PRESETS:3010 skills:3027 ABILITY_INFO:3040 CLASS_SKILL_OPTIONS:3080 CLASS_SKILL_COUNT:3096 CLASS_SKILL_MC_COUNT:3097 CLASS_ARMOR_PROFS:3100 CLASS_RESOURCES:3121 ASI_LEVELS:3309 XP_THRESHOLDS:3317 APP_TELEGRAM_URL:3328 APP_BOOSTY_URL:3329 FEATS_DATA:3350 CASTER_TYPE:3676 THIRD_CASTER_SUBCLASSES:3686 THIRD_CASTER_SLOTS:3693 MULTICLASS_SPELL_SLOTS:3704 MULTICLASS_PREREQUISITES:3729 MULTICLASS_PROFICIENCIES:3748 EDITION_DATA:3778

**spells.js** (13819 строк)  
SPELLS_BASE:7

**spell-effects.js** (933 строк)  
SPELL_EFFECTS:71 SPELL_EFFECT_NAMES_PH24:723

**start-equip-2014.js** (433 строк)  
CLASS_START_EQUIP_2014:9 BG_START_EQUIP_2014:76 CLASS_START_EQUIP_2024:123 _START_PICK_LABELS:140 _startSel:183

**class-choices.js** (1000 строк)  
FIGHTING_STYLES:10 SORCERER_METAMAGIC:20 WARLOCK_PACT_BOONS:32 WARLOCK_INVOCATIONS:40 FAVORED_ENEMIES:76 FAVORED_TERRAINS:94 ARTIFICER_INFUSIONS:106 ARTIFICER_REPLICA_ITEMS:125 CLASS_CHOICES:184 CC_REQ_SPELL_NAMES:462 ccModalState:654

**subclass-choices-data.js** (1196 строк)  
BATTLE_MASTER_MANEUVERS:6 HUNTER_PREY:26 HUNTER_DEFENSIVE:32 HUNTER_MULTIATTACK:38 HUNTER_SUPERIOR:43 TOTEM_SPIRIT:50 TOTEM_ASPECT:56 TOTEM_ATTUNEMENT:62 DRACONIC_ANCESTRY:69 ELEMENTAL_DISCIPLINES:83 STORM_HERALD_AURA:103 ARCANE_SHOTS:110 KENSEI_WEAPONS:122 LIVING_WEAPON_DISCIPLINES:134 LIVING_WEAPON_PERFECT_FORM:140 RUNE_KNIGHT_RUNES:148 ARCANA_CANTRIPS:166 ARCANA_MASTERY:167 GIANT_CANTRIPS:178 ARMORER_MODELS:182 SUBCLASS_CHOICES:187 SUBCLASS_RESOURCES:490

**changelog-data.js** (4766 строк)  
APP_CHANGELOG_OLD:5 APP_CHANGELOG:4765

