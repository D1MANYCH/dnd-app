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
| index.html — блоки верхнего уровня (`#id:строки`) | 172–218 |
| Функции по файлам (`имя:строка`) | 219–322 |
|   rules.js | 221–223 |
|   app-asi.js | 224–226 |
|   app-backup.js | 227–229 |
|   app-builds.js | 230–232 |
|   app-cast-effects.js | 233–235 |
|   app-combat.js | 236–238 |
|   app-conditions.js | 239–241 |
|   app-core.js | 242–244 |
|   app-creator.js | 245–247 |
|   app-desktop.js | 248–250 |
|   app-dice.js | 251–253 |
|   app-help.js | 254–256 |
|   app-home.js | 257–259 |
|   app-hp.js | 260–262 |
|   app-inventory.js | 263–265 |
|   app-io.js | 266–268 |
|   app-log.js | 269–271 |
|   app-migrate.js | 272–274 |
|   app-notes.js | 275–277 |
|   app-party.js | 278–280 |
|   app-pdf.js | 281–283 |
|   app-proficiencies.js | 284–286 |
|   app-progress.js | 287–289 |
|   app-settings.js | 290–292 |
|   app-sheet2.js | 293–295 |
|   app-spells.js | 296–298 |
|   app-sync.js | 299–301 |
|   app-ui.js | 302–304 |
|   app-wiki.js | 305–307 |
|   app-wildshape.js | 308–310 |
|   bg-space.js | 311–313 |
|   dice-arena-bg.js | 314–316 |
|   history-stack.js | 317–319 |
|   icons.js | 320–322 |
| Данные — константы верхнего уровня (`имя:строка`) | 323–348 |
|   version.js | 325–327 |
|   data.js | 328–330 |
|   spells.js | 331–333 |
|   spell-effects.js | 334–336 |
|   start-equip-2014.js | 337–339 |
|   class-choices.js | 340–342 |
|   subclass-choices-data.js | 343–345 |
|   changelog-data.js | 346–348 |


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
| 1327–1514 | UI5-4: ПК — многоколоночная раскладка листа |
| 1515–1597 | /R2 |
| 1598–1765 | ЗАКРЕПЛЁННАЯ ПАНЕЛЬ СТАТУСА (R5: компактная одна строка) |
| 1766–1988 | HEADER (R5: back + name + hamburger) |
| 1989–2051 | КД АВТО-РАСЧЁТ |
| 2052–2115 | ФИЛЬТР-БАР (состояния и эффекты) |
| 2116–2178 | ВРЕМЕННЫЕ ЭФФЕКТЫ |
| 2179–2333 | УСЛОВИЯ |
| 2334–2475 | СПАСБРОСКИ |
| 2476–2603 | CLASS FEATURES |
| 2604–2643 | УБИРАЕМ СТРЕЛКИ |
| 2644–2750 | TAB NAV — 5 tabs + centered FAB dice |
| 2751–2859 | UX-5: лента последних бросков вне модалки |
| 2860–2995 | Плавающий чип активных эффектов заклинаний (char.activeSpellEffects). |
| 2996–3015 | HAMBURGER BUTTON |
| 3016–3058 | SIDE DRAWER |
| 3059–3438 | STYLE-8L: сайдбар в языке встречающего экрана |
| 3439–3486 | MENU-8/9: встречающий экран во всё окно. |
| 3487–3579 | MENU-2: плашка последнего героя. |
| 3580–3756 | MENU-3: меню приключения. |
| 3757–3826 | MENU-11: адаптив встречающего экрана, доступность, спокойное движение. |
| 3827–3827 | INVENTORY |
| 3828–3858 | INVENTORY — WEIGHT BAR |
| 3859–3881 | INVENTORY — BACKPACK HEADER |
| 3882–3922 | INVENTORY — FILTERS |
| 3923–4081 | INVENTORY — ITEM CARDS |
| 4082–4401 | COINS — BIG NUMBER CARD GRID |
| 4402–4700 | MODALS |
| 4701–4709 | DICE |
| 4710–5208 | v3.18: DICE MODAL — новый UX (header tools + 2-col body + popovers) |
| 5209–5939 | OTHER STYLES |
| 5940–6010 | HP DISPLAY BLOCK |
| 6011–6034 | MOBILE OPTIMIZATION |
| 6035–6169 | LEVEL UP (STYLE-8M-3: экран, а не модалка) |
| 6170–6200 | HP TOAST (snackbar) |
| 6201–6234 | HP HISTORY (STYLE-8M-4: экран, а не модалка) |
| 6235–6291 | Confirm Modal |
| 6292–6669 | ⚔️ ОТРЯД & БОЙ |
| 6670–6901 | RACIAL BONUS BAR |
| 6902–7010 | COMPACT STATS GRID |
| 7011–7254 | UI6-4: ЛИСТ ХАРАКТЕРИСТИК — режимы «2024» / «Классический». |
| 7255–7306 | Режим «Классический»: регион эмулирует сетку 6/3, карточки — |
| 7307–7354 | UI-fix: телефон (≤767px) + вид 2024 — компактные карточки в 2 колонки. |
| 7355–7459 | COMPACT SKILLS |
| 7460–7501 | UI5-5: МОБИЛЬНЫЕ ТАЧ-ТАРГЕТЫ (≥44px) |
| 7502–7573 | ACCORDION |
| 7574–7580 | CLASS RESOURCES |
| 7581–7677 | ASI MODAL |
| 7678–7845 | APP VERSION |
| 7846–7855 | COMPANIONS |
| 7856–7905 | FEATS LIST IN ASI |
| 7906–8151 | PROFILES TABS (Чейнджлог) |
| 8152–8227 | TAKEN FEATS |
| 8228–8420 | SW UPDATE MODAL |
| 8421–8466 | УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ |
| 8467–8615 | INVENTORY SLOTS SYSTEM |
| 8616–8820 | HELP / ONBOARDING (HELP-1) — табовый help-центр. |
| 8821–9003 | HELP-3 — Приветствие первого запуска (#welcome-modal) |
| 9004–9153 | HELP-4 — Движок интерактивного тура (подсветка). |
| 9154–9223 | 3D DICE CUBE |
| 9224–9566 | FEAT-LOG: панель журнала сессии (выезжает справа) |
| 9567–9640 | DESKTOP LAYOUT — centered max-width |
| 9641–9665 | INSPIRATION |
| 9666–9705 | CONCENTRATION |
| 9706–10226 | WEAPON CARDS WITH ROLL BUTTONS |
| 10227–10321 | ПОПАП РЕЖИМА БРОСКА (Преимущество / Помеха) |
| 10322–10382 | СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ |
| 10383–10404 | БОЙ ДВУМЯ ОРУЖИЯМИ (Two-Weapon Fighting) |
| 10405–10517 | КЛАССОВЫЕ ВЫБОРЫ — карточки в asi-container |
| 10518–10545 | R6: Ассеты (декор) |
| 10546–11415 | 📝 Вкладка «Записи по персонажу» — фаза N2 |
| 11416–11499 | STYLE-4b: кнопки, которым ширину давал элементный button{width:100%}. |
| 11500–11508 | BUGFIX-6: мобильная вёрстка (≤540px) |
| 11509–11566 | UI-13: доступ к настройкам и усиление back-кнопки |
| 11567–11885 | UI-10. Skeleton-лоадеры + подсветка совпадений поиска |
| 11886–11912 | UI5-6: ПОЛИРОВКА — единый фокус клавиатуры + шевроны аккордеонов |
| 11913–11938 | Светлая тема: цветные акценты, подобранные под тёмный фон и |
| 11939–12021 | Дымка v5: чипы состояний, мини-индикаторы, SVG-иконки |
| 12022–13024 | STYLE-5: одна поверхность для всех карточек-контейнеров. |
| 13025–13080 | MOTION: переходы между экранами и под-меню встречающего экрана. |
| 13081–13176 | STYLE-8a2 · «Лист»: блок характеристик — реестр |
| 13177–13508 | DISC-1 · Ромб раскрытия |
| 13509–14043 | STYLE-8a2 · остальной «Лист» в языке встречающего экрана |
| 14044–14155 | LVL-2 · Экран «Развитие» (#screen-progress) |
| 14156–14300 | LVL-3 · Раздел «Класс и развитие» на листе и дубль ресурсов в «Бою» |
| 14301–14501 | STYLE-8b3: список «Мои заклинания» — рецепт «Сумки» + чип действия |
| 14502–14510 | STYLE-8b3-fix: срезанный ромб |
| 14511–14777 | STYLE-8b3b: два оставшихся блока «Магии» |
| 14778–15238 | STYLE-8d2 · Вкладка «Бой» в языке встречающего экрана |
| 15239–15273 | STYLE-8M-3: ОКНА-ЭКРАНЫ, ДОЗАХОД — «Повышение уровня», «Отдых», |
| 15274–17008 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |

## index.html — блоки верхнего уровня (`#id:строки`)

#bgGlass:94-95 #conditions-popup-overlay:96-96 #conditions-popup:97-101 #conditions-popup-list:102-105 #drawer-overlay:106-107 #side-drawer:108-145 #screen-settings:146-237 #header-autohide-row:238-254  
#wake-lock-row:255-285 #edition-row:286-315 #install-row:316-326 #welcome-modal:327-331 #welcome-step-1:332-350 #welcome-step-2:351-385 #header-avatar:386-391 #status-bar:392-395  
#status-inspiration:396-396 #status-concentration:397-399 #status-ritual:400-402 #status-conditions-btn:403-416 #screen-home:417-419 #home-art:420-447 #home-sub-new:448-503 #home-install:504-511  
#home-hero:512-512 #home-hero-emblem:513-516 #home-hero-sub:517-517 #home-hero-chips:518-528 #screen-characters:529-548 #char-select-bar:549-576 #char-hero:577-577 #char-hero-emblem:578-581  
#char-hero-sub:582-582 #char-hero-chips:583-583 #char-hero-actions:584-592 #screen-data:593-609 #backup-panel:610-614 #backup-list:615-616 #sync-row:617-617 #storage-status:618-630  
#screen-about:631-634 #app-version-row:635-642 #ptab-info:643-650 #app-links-row:651-654 #app-legal-note:655-660 #ptab-changelog:661-666 #changelog-list:667-673 #screen-character:674-674  
#tab-sheet:675-677 #creation-wizard-banner:678-685 #cw-edition-row:686-695 #cw-validation:696-698 #basic-locked-bar:699-708 #creation-todo:709-718 #sheet-avatar:719-731 #char-build-badge-wrap:732-746  
#char-class-mc:747-771 #char-subclass-rec:772-772 #char-subclass-mc:773-981 #char-books:982-986 #race-bonus-display:987-987 #race-extras-panel:988-988 #class-skills-panel:989-990 #background-feature-display:991-992  
#bg-extras-panel:993-1036 #abilgen-row:1037-1043 #stats-collapse-btn:1044-1051 #abilities-region:1052-1055 #proficiency-bonus-2024:1056-1057 #insp-card-2024:1058-1067 #abil-col-1:1068-1068 #stat-block-str:1069-1070  
#mod-str:1071-1077 #abil-save-slot-str:1078-1078 #abil-skills-slot-str:1079-1081 #stat-block-dex:1082-1083 #mod-dex:1084-1090 #abil-save-slot-dex:1091-1091 #abil-skills-slot-dex:1092-1094 #stat-block-int:1095-1096  
#mod-int:1097-1103 #abil-save-slot-int:1104-1104 #abil-skills-slot-int:1105-1108 #abil-col-2:1109-1109 #stat-block-con:1110-1111 #mod-con:1112-1118 #abil-save-slot-con:1119-1119 #abil-skills-slot-con:1120-1122  
#stat-block-wis:1123-1124 #mod-wis:1125-1131 #abil-save-slot-wis:1132-1132 #abil-skills-slot-wis:1133-1135 #stat-block-cha:1136-1137 #mod-cha:1138-1144 #abil-save-slot-cha:1145-1145 #abil-skills-slot-cha:1146-1159  
#saves-grid:1160-1169 #skills-container:1170-1172 #passive-perception:1173-1192 #ws-hp-banner:1193-1198 #hp-dmg-row:1199-1208 #hp-dmg-body:1209-1229 #death-saves-section:1230-1261 #hp-armor-body:1262-1304  
#hp-hd-body:1305-1318 #hp-rest-body:1319-1346 #class-dev-section:1347-1349 #cd-head:1350-1350 #cd-res:1351-1351 #cd-attn:1352-1353 #cd-about:1354-1362 #ac-formula:1363-1364  
#ac-modifiers:1365-1372 #conditions-grid:1373-1380 #injuries-body:1381-1388 #effects-grid:1389-1396 #resistances-container:1397-1405 #prof-card:1406-1409 #armor-prof-container:1410-1413 #weapon-prof-container:1414-1417  
#tools-container:1418-1421 #languages-container:1422-1429 #companions-list-sheet:1430-1442 #tab-progress:1443-1444 #pg-body:1445-1446 #tab-spells:1447-1449 #spell-stat-card:1450-1471 #spell-mod-display:1472-1477  
#spell-dc-display:1478-1483 #spell-attack-display:1484-1489 #spell-stats-by-class:1490-1501 #spell-slots-card:1502-1506 #spell-slots-visual:1507-1513 #concentration-block:1514-1531 #rd-find-spl-wrap:1532-1532 #prep-counter:1533-1533  
#my-spells-list:1534-1535 #rd-slot-strip:1536-1537 #tab-inventory:1538-1541 #rd-find-inv-wrap:1542-1558 #weight-fill:1559-1593 #inventory-list:1594-1598 #inv-coins-card:1599-1603 #rd-exch:1604-1614  
#inv-pouches:1615-1670 #tab-notes:1671-1697 #notes-subtabs:1698-1699 #notes-main:1700-1701 #taken-feats-section:1702-1706 #taken-feats-list:1707-1710 #tab-party:1711-1720 #my-char-card:1721-1734  
#allies-list:1735-1749 #npcs-list:1750-1765 #monsters-list:1766-1777 #companions-list-world:1778-1788 #tab-battle:1789-1794 #weapons-list:1795-1797 #ws-card:1798-1800 #saved-roll-form:1801-1807  
#saved-roll-err:1808-1809 #saved-rolls-list:1810-1813 #battle-res-card:1814-1815 #battle-res-rows:1816-1817 #battle-setup-screen:1818-1828 #battle-setup-list:1829-1829 #battle-difficulty:1830-1833 #battle-tracker-screen:1834-1838  
#battle-turn-info:1839-1844 #battle-repeat-strip:1845-1845 #battle-tracker-list:1846-1855 #tab-journal:1856-1870 #journal-list:1871-1877 #screen-itemref:1878-1880 #item-ref-tabs:1881-1886 #item-ref-weight:1887-1925  
#item-ref-slots:1926-1957 #screen-dmref:1958-1960 #dm-ref-tabs:1961-1965 #dm-ref-ed:1966-1966 #dm-ref-cond:1967-1967 #dm-ref-combat:1968-1968 #dm-ref-world:1969-1973 #screen-wiki:1974-1984  
#wiki-jumps:1985-1986 #wiki-body:1987-1992 #screen-wikiclass:1993-1997 #wikiclass-edition-row:1998-2002 #wikiclass-body:2003-2008 #screen-wikilore:2009-2013 #wikilore-edition-row:2014-2018 #wikilore-body:2019-2024  
#screen-help:2025-2046 #help-wiki-row:2047-2048 #help-about:2049-2072 #help-start:2073-2097 #help-sheet:2098-2121 #help-progress:2122-2167 #help-spells:2168-2184 #help-inventory:2185-2197  
#help-battle:2198-2222 #help-party:2223-2239 #help-notes:2240-2248 #help-journal:2249-2257 #help-planes:2258-2285 #help-dice:2286-2297 #help-edition2024:2298-2337 #help-data:2338-2354  
#help-marks:2355-2377 #conc-details-modal:2378-2388 #conc-detail-duration-row:2389-2396 #conc-detail-desc-row:2397-2406 #add-journal-modal:2407-2430 #add-npc-modal:2431-2460 #add-ally-modal:2461-2498 #screen-monsters:2499-2511  
#srd-monster-count:2512-2512 #srd-monster-results:2513-2517 #srd-npc-modal:2518-2527 #srd-npc-count:2528-2528 #srd-npc-results:2529-2536 #screen-monsterform:2537-2574 #monster-cr-note:2575-2577 #monster-stats:2578-2579  
#monster-saves:2580-2581 #monster-attacks:2582-2605 #screen-rest:2606-2608 #rest-main-screen:2609-2610 #rest-card-short:2611-2613 #hit-dice-section:2614-2615 #hit-dice-controls-total:2616-2620 #hit-dice-by-size:2621-2626  
#rest-card-long:2627-2629 #rest-food-section:2630-2640 #rest-result-screen:2641-2643 #rest-result-details:2644-2652 #screen-levelup:2653-2657 #lu-screen-multiclass:2658-2659 #lu-mc-current-classes:2660-2662 #lu-mc-new-class:2663-2667  
#lu-mc-prereq-warn:2668-2668 #lu-mc-subclass-row:2669-2677 #lu-screen-preview:2678-2710 #lu-slots-card:2711-2712 #lu-slots-info:2713-2716 #lu-build-hint:2717-2717 #lu-features-container:2718-2726 #lu-screen-choices:2727-2728  
#lu-choices-body:2729-2735 #lu-screen-result:2736-2737 #lu-result-title:2738-2738 #lu-result-body:2739-2745 #screen-wildshape:2746-2751 #ws-limits:2752-2752 #ws-results:2753-2756 #screen-hphistory:2757-2759  
#hp-history-list:2760-2765 #asi-modal:2766-2770 #asi-build-hint:2771-2785 #asi-feat-list:2786-2786 #asi-stat-grid:2787-2787 #asi-preview:2788-2796 #class-choice-modal:2797-2812 #dice-modal:2813-2845  
#dice-file-hint:2846-2846 #dice3d-result:2847-2858 #dice-result-display:2859-2872 #dice-pick-hint:2873-2873 #dice-mode-segment:2874-2878 #dice-formula-panel:2879-2896 #dice-fan:2897-2905 #dice-popover-settings:2906-2953  
#dice-popover-history:2954-2965 #dice-history:2966-2974 #screen-spellsearch:2975-2977 #spell-feat-bar:2978-2993 #spell-ver-filter:2994-3000 #spell-class-filter:3001-3033 #class-filter-legend:3034-3035 #spell-search-count:3036-3038  
#spell-search-results:3039-3042 #cast-spell-modal:3043-3047 #cast-spell-options:3048-3050 #add-spell-modal:3051-3090 #new-spell-target-row:3091-3095 #new-spell-class-chips:3096-3142 #new-spell-mech-fields:3143-3147 #new-spell-mech-dmg-row:3148-3167  
#new-spell-mech-half-row:3168-3170 #new-spell-mech-mod-row:3171-3181 #subclass-modal:3182-3192 #subclass-target-row:3193-3194 #subclass-features:3195-3203 #item-modal:3204-3248 #item-armor-fields:3249-3267 #item-effects-rows:3268-3271  
#new-item-target-row:3272-3278 #coin-exchange-modal:3279-3317 #exch-preview:3318-3324 #screen-magiccatalog:3325-3352 #magic-catalog-count:3353-3353 #magic-catalog-list:3354-3357 #screen-gearcatalog:3358-3362 #gear-packs-list:3363-3376  
#gear-catalog-count:3377-3377 #gear-catalog-list:3378-3382 #weapon-modal:3383-3386 #weapon-picker-section:3387-3389 #weapon-filter-chips:3390-3399 #weapon-presets-list:3400-3400 #weapon-pick-bar:3401-3458 #new-weapon-target-row:3459-3465  
#rd-quick-dock:3466-3466 #character-tabs:3467-3485 #quick-roll-strip:3486-3491 #qrs-list:3492-3502 #active-effects-panel:3503-3507 #aef-list:3508-3514 #hp-toast-container:3515-3517 #add-companion-modal:3518-3534  
#companion-familiar-row:3535-3555 #mob-sheet:3556-3559 #mob-sheet-list:3560-3563 #confirm-modal:3564-3577 #avatar-modal:3578-3581 #avatar-modal-preview:3582-3609 #screen-builds:3610-3637 #bp-list:3638-3642  
#screen-buildguide:3643-3645 #bg-body:3646-3650 #screen-buildplan:3651-3653 #bp-plan-body:3654-3658 #screen-abilityinfo:3659-3661 #ai-body:3662-3666 #screen-abilgen:3667-3669 #ag-body:3670-3674  
#screen-books:3675-3677 #books-body:3678-3682 #screen-homebrew:3683-3685 #homebrew-body:3686-3690 #screen-mclayout:3691-3693 #ml-body:3694-3698 #screen-featureinfo:3699-3701 #fi-body:3702-3706  
#screen-creator:3707-3709 #cr-progress:3710-3710 #cr-body:3711-3721 #app-log-panel:3722-3741 #app-log-list:3742-3930 #notes-entry-modal:3931-3979  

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

**app-core.js** (1994 строк, 97 функций)  
$:8 fmtNum:10 getCurrentChar:15 openModal:17 _syncModalOpenFlag:26 closeModal:35 debounce:46 localDateStamp:69 migrateToMulticlass:80 syncClassFields:94 isMulticlass:102 getClassLabel:107 getClassLine:116 checkMulticlassPrereqs:126 check:129 autoFillItemWeight:173 setItemQty:190 _openFromLaunchParams:273 _blockSaving:288 _loadCharsSafe:302 _onStorageChange:317 _stampCurrentCharUpdated:336 saveToLocal:350 initPersistentStorage:374 _formatStorageBytes:395 updateStorageStatus:403 currentScreenName:465 screenBack:471 _modalVisible:490 _closeOpenModals:493 headerBack:503 _rdScreenOpen:531 initRdScreens:534 _screenMotionOk:589 _screenGhostDrop:595 _screenGhostStart:607 _screenEnter:625 _purgeDraftChars:636 showScreen:649 updateHeaderTitle:764 syncDrawerHeader:818 switchTab:830 _rdSheetView:869 openDrawer:888 closeDrawer:901 showCharacterNav:913 hideCharacterNav:921 isInteractive:941 currentActiveTab:964 scrolledDown:1029 closeAction:1036 reset:1043 end:1076 createNewCharacter:1096 getClassColor:1119 getClassIcon:1135 getAbilityIcon:1142 getConditionIcon:1157 getConditionChipIcon:1181 getSpellClassIcon:1199 getSchoolSlug:1216 getSchoolIcon:1220 stripLeadingEmoji:1233 formatTimeAgo:1237 setCharSort:1251 setCharSearch:1258 duplicateCharacter:1262 exportOneCharacter:1274 toggleCharSelectMode:1286 _charSelectedList:1295 _updateCharSelectBar:1298 toggleCharSelected:1315 charSelectAll:1319 _charSelectEmptyToast:1324 exportSelectedCharacters:1327 duplicateSelectedCharacters:1334 deleteSelectedCharacters:1349 updateCharCounter:1367 onDragStart:1384 onDragOver:1385 onDrop:1386 renderCharacterList:1397 renderCharPlate:1492 deleteCharacter:1555 showConfirmModal:1569 safeSet:1623 safeSetChecked:1627 loadCharacter:1636 showToast:1831 showFieldError:1851 clearFieldError:1873 toastAddAction:1883 emptyStateHtml:1901 openHPHistory:1912 closeHPHistory:1940 updateVersionBlock:1945 forceAppUpdate:1976

**app-creator.js** (1167 строк, 111 функций)  
_crChar:27 _crVisible:31 _crStepIndex:37 openCharOrCreator:43 openCreator:48 creatorRender:58 creatorRefresh:82 _crSyncNext:86 creatorHostsPanels:98 creatorSpellRoom:103 _crLockIndex:112 _crRenderFrozen:117 _crGo:122 creatorNext:136 creatorPrev:143 creatorExit:146 creatorManual:149 _crLeaveToSheet:151 _crSetField:167 _crValidBase:177 _crSeg:182 _crRenderBase:195 creatorSetEdition:216 creatorSetName:223 creatorRollName:228 creatorSetGender:236 creatorSetLevel:241 _crCard:255 _crSelectOptions:263 _crRaceData:279 _crSpeciesSingles:284 _crValidRace:288 _crRaceMeta:295 _crRaceDesc:309 _crRenderRaceList:315 _crRenderRace:337 creatorRaceSearch:371 creatorPickRace:378 creatorPickSpeciesOpt:385 _crClassMeta:409 _crSubclassOpen:420 _crValidClass:425 _crBuildsFor:430 _crRenderClass:437 creatorPickClass:485 creatorPickSubclass:495 creatorPickBuild:502 _crBgDef:512 _crFeatName:516 _crValidBg:521 _crBgMeta:530 _crRenderBg:542 _crRenderBgStats:564 _crChip:601 creatorPickBg:605 creatorBgStatMode:612 creatorBgStat:613 creatorBgCustomStat:614 creatorBgCustomFeat:615 _crRenderAbil:623 _crAfterAbil:627 _crValidAbil:633 _crLeaveAbil:637 _crTodo:664 _crValidChoices:668 _crRenderChoices:670 _crAfterChoices:678 _crMount:689 _crUnmountPanels:700 creatorChoicesSync:713 _crTodoGo:728 _crGoTo:732 _crRenderMastery:742 creatorToggleMastery:754 _crRenderClassChoices:767 _crTargetLevel:785 _crLevelPending:787 _crValidLevels:791 _crRenderLevels:795 _crAfterLevels:803 creatorLevelsSync:819 creatorHpMode:837 creatorLevelUp:839 _crRollLevelHp:852 _crSpellRows:868 _crSpellRow:886 _crValidSpells:890 _crListRoom:895 _crBuildSpells:905 push:909 _crHasSpell:919 _crRenderSpells:923 _crRenderMySpells:950 creatorRemoveSpell:972 creatorOpenSpells:981 creatorToggleSpellPrep:985 creatorAddBuildSpells:995 _crGearTodo:1021 _crValidGear:1025 _crRenderGear:1027 creatorGearSync:1033 _crBgEquip24:1047 _crRenderPersona:1067 creatorSetAlign:1084 creatorSetDeity:1091 creatorPersonaGen:1093 creatorPersonaVariant:1100 put:1109 _crRenderSummary:1122 _crSummaryTodo:1148 _crGoStep:1159

**app-desktop.js** (528 строк, 15 функций)  
syncFromStatusBar:144 syncStrip:203 setRailOpen:214 syncRdToggles:221 _esc:241 _stripEmoji:247 _condIcon:251 setRowExpanded:257 collapseRow:263 renderRrConditions:265 renderRailSlots:311 renderRailConc:353 updateRailHpRow:368 rrApplyHP:383 init:396

**app-dice.js** (1717 строк, 83 функций)  
openDiceModal:6 _prewarmDiceBox:60 openDiceModalForRoll:75 closeDiceModal:82 _diceModalActive:98 showDiceRollOverlay:104 hideDiceRollOverlay:118 toggleDicePopover:126 closeDicePopovers:149 clearDiceHistory:159 _diceHistoryRefresh:175 resetDiceResult:181 _updateDiceHistoryBadge:193 rollCustomFormulaFromMain:206 diceInsertToken:210 diceFormulaBackspace:216 setDiceMode:235 rollDiceWithSelectedMode:242 rollDice:246 _quickRollCompute:341 _quickRollModStr:360 _emitDiceRolled:366 _setDiceSettled:374 _setSettledDice:384 _quickRollRecord:401 _quickRollInfoText:408 _quickRollToastText:415 _rollSrc:433 quickRoll:440 renderQuickRollStrip:501 updateQuickRollStripVisibility:524 dismissQuickRollStrip:540 openDiceRollHistory:545 drawDiceSVG:558 _waitDiceBoxModule:577 _diceLsGet:597 _getAccentColor:605 _getDiceTheme:624 _getDiceThemeColor:631 setDiceTheme:634 _syncDiceThemeButtons:640 _getDiceBg:650 setDiceBg:657 _syncDiceBgButtons:663 _diceDbg:673 _initDiceBox:678 _diceFaceValue:773 animateDice3d:795 animateDice2d:999 buildDie:1025 tick:1093 _applyDiceCritGlow:1116 parseDiceFormula:1137 _formulaCanon:1173 _renderFormulaResult:1185 rollFormula:1221 _rollFormulaFrom:1303 _diceFieldErrOpts:1318 diceFormulaBlur:1324 rollCustomFormula:1334 renderDiceHistory:1337 createParticles:1363 _diceShapeSvg:1397 renderDiceFan:1404 _paintSelectedDie:1423 _diceHeroSvg:1447 _paintDiceMode:1457 selectDie:1472 rollSelectedDie:1491 toggleDiceFormulaPanel:1500 _savedRollFormula:1519 _savedRollsClean:1522 _savedRollNewId:1537 _savedRollLabel:1540 renderSavedRolls:1544 savedRollRoll:1564 savedRollTap:1571 savedRollEdit:1587 savedRollCancel:1604 savedRollSubmit:1609 savedRollDelete:1630 savedRollFromDice:1648 _diceHotkeys:1669

**app-help.js** (1396 строк, 60 функций)  
openHelp:12 openTabHelp:19 closeHelp:27 switchHelpSection:46 getHelpFlag:111 setHelpFlag:115 welcomeGoStep:121 showWelcome:131 closeWelcome:138 welcomeContinue:144 welcomeSkipExperienced:150 welcomeBack:156 welcomeFinish:163 dismissWelcome:196 maybeShowWelcome:199 restartOnboarding:204 _tourWide:241 _ensureTourDom:244 _resolveTarget:285 _tourFirstVisible:300 _tourAnyModalVisible:320 _tourModalOpen:326 _tourStartWhenClear:338 startTour:350 startListTour:363 startSheetTour:367 _tourTyping:379 maybeStartSheetTour:384 startCreatorTour:407 maybeStartCreatorTour:412 _buildCreatorSteps:424 _leaveHelpForTour:435 restartTour:442 startTabTour:471 maybeStartTabTour:490 tourNext:517 tourPrev:522 endTour:528 _showTourStep:538 _setBox:602 _computeTourBoxes:618 snap:620 corner:633 _layoutTourCorners:655 _layoutTour:672 rectOf:689 _onTourKey:815 _onTourReflow:821 _bindTourGlobal:827 _unbindTourGlobal:832 _buildListSteps:843 _buildSheetSteps:893 _buildStatsSteps:1003 _buildProgressSteps:1044 _buildSpellsSteps:1102 _buildInventorySteps:1145 _buildBattleSteps:1191 _buildNotesSteps:1266 _buildPartySteps:1307 _buildJournalSteps:1365

**app-home.js** (289 строк, 16 функций)  
getLastCharacter:22 _homeCantripCount:34 _homeHeroChips:48 _homePlural:68 _homeHeroSig:80 _homeHeroSubtitle:92 renderHomeHero:109 _homeSyncMenu:178 toggleHomeSection:204 homeContinue:221 openDataModal:233 closeDataModal:238 homeExportPdf:248 openAboutModal:262 closeAboutModal:269 _homeSyncContinue:274

**app-hp.js** (2127 строк, 75 функций)  
openRestModal:6 closeRestModal:11 showRestMain:18 showShortRestInfo:33 showLongRestInfo:34 selectRestType:36 _restResNames:53 _restResLine:72 _restSlotsSpent:78 _restRecoveries:85 _restRecoveryHtml:98 _restRefreshRecovery:103 _renderRestPreview:107 _restHasSlots:145 showRestResult:151 adjustHitDice:161 _restHitDiceChosen:173 adjustHitDiceSize:180 updateHitDiceInfo:187 confirmRest:220 openLevelUpModal:317 _showMulticlassScreen:348 luPickAnotherClass:393 openMulticlassNewClass:400 confirmMulticlassNewClass:459 _showLevelUpPreview:470 closeLevelUpModal:654 confirmLevelUp:667 _luShowResult:802 luFinishChoices:868 luRefreshChoices:880 luSetSubclass:887 luApplyFeatById:907 luApplyAsi:953 _luFeatChoiceAt:974 _luChoiceOpensAt:983 _luSub:989 _ccDefsFor:993 _luAsiDone:1004 _luBuildFor:1010 luApplyAllRecommendations:1016 _luSpellGainParts:1138 pluralRu:1143 delta:1147 _luResMap:1168 luBuildChoicesScreen:1179 recBadge:1189 luAddRecommendedSpells:1349 luGoToSpellsTab:1377 openLevelDownConfirm:1389 confirmLevelDown:1434 loadDeathSaves:1467 toggleDeathSave:1511 resetDeathSaves:1528 updateHPDisplay:1541 hpToggleRow:1633 hpSetRowOpen:1642 updateHPSummary:1650 updateHPRows:1714 quickHP:1732 setHPAbsolute:1858 addHPHistory:1883 _hpUndoPrepare:1900 _hpUndoConcSnap:1920 _hpUndoConcRestore:1937 undoHPChange:1960 showHPToast:1990 applyCustomHP:2008 saveTempHP:2025 rollHitDieQuick:2039 renderHitDiceIcons:2071 rollDeathSave:2085 _luSlotPart:2116 _luIsPact:2119 _luPactPart:2120

**app-inventory.js** (2594 строк, 145 функций)  
filterInventory:6 _isBackpackOff:26 _isItemActive:29 toggleBackpackOff:34 rdInvStatus:46 getSlotsTotal:59 calcUsedSlots:69 updateSlotsDisplay:85 renderPouches:131 renderInventory:152 toggleInvItem:284 editItemDirect:289 deleteItemDirect:290 updateInventoryWeight:311 countAttuned:346 _hasAttunable:356 toggleAttuned:363 updateAttuneCount:386 adjustItemCharges:397 openItemModal:413 closeItemModal:490 syncItemArmorFields:495 syncWornArmor:507 submitItem:536 itemEffectsClean:626 itemEffectsLabel:648 _itemEffectRowHtml:661 itemEffectsRender:677 itemEffectAddRow:681 _itemEffectSync:685 itemEffectsRead:691 itemEffectsRefresh:700 openMagicCatalog:715 closeMagicCatalog:732 _magicCatalogAll:738 renderMagicCatalog:742 fillFromMagicItem:776 openGearCatalog:830 closeGearCatalog:846 renderGearPacks:851 renderGearCatalog:861 fillFromGearItem:889 addPackToInventory:912 rollTrinket:934 _weaponPresets2024:970 _weaponMasteryGrant:991 getWeaponMasteryLimit:1016 weaponMasteryPending:1020 canMasterWeapon:1025 getWeaponMasteryProp:1034 isWeaponMastered:1041 toggleWeaponMastery:1044 toggleWeaponThrown:1063 _weaponCatalog:1071 renderWeaponPresets:1090 filterWeaponPresets:1157 toggleWeaponFilter:1161 fillWeaponPreset:1168 _resetWeaponForm:1186 openWeaponModal:1208 closeWeaponModal:1218 editWeapon:1226 deleteCustomWeapon:1257 _weaponPresetByName:1283 checkWeaponProficiency:1290 submitWeapon:1318 weaponRowTap:1418 renderWeapons:1432 isLightWeapon:1538 toggleTWFStyle:1543 rollTWFAttack:1551 _weaponDamageRoll:1599 _weaponDmgCaption:1621 _weaponFxTag:1630 rollTWFDamage:1635 _unarmedStrike:1650 _weaponAt:1655 rollWeaponAttack:1659 _attackBonusTail:1721 rollWeaponDamage:1725 _canDivineSmite:1758 openDivineSmite:1762 _divineSmite:1786 rollDivineStrike:1820 removeWeapon:1838 _invDndInit:1872 _invClearIndicators:1901 _invSetIndicator:1910 _invCleanup:1915 _invCancelDrag:1922 _invMoveItem:1930 _invCommitDrop:1947 invDragStart:1968 invDragOver:1978 invDragLeave:1995 invDrop:1999 invDragEnd:2005 invTouchStart:2012 invTouchMove:2028 invTouchEnd:2060 quickSlotsClean:2082 quickSlotIconValid:2099 quickSlotAutoIcon:2105 _qsList:2124 _qsFindItem:2128 _qsFindSpell:2138 _qsResolve:2143 _qsItemQid:2146 _qsQty:2150 _qsConsumable:2154 quickSlotIndex:2160 quickSlotAdd:2166 quickSlotRemove:2176 quickSlotPrune:2183 _qsBusy:2190 quickSlotConsume:2196 _qsHealFormula:2207 quickSlotUse:2213 quickSlotToggle:2239 _qsBtnHtml:2273 quickSlotIconPickFor:2280 quickSlotIconPick:2287 quickSlotIconClose:2324 quickSlotIconSet:2329 quickSlotIconUpload:2342 quickSlotIconEncode:2358 quickDockEdit:2377 quickDockCancel:2378 quickDockHint:2379 quickDockRemoveAt:2383 quickDockReplaceAt:2391 _qsRefreshCards:2402 renderQuickDock:2407 _rdNorm:2460 _rdMatch:2461 _rdFindRows:2466 byPrefix:2471 rdFindRender:2515 rdFindFocus:2527 rdFindBlur:2537 rdFindKey:2543 _rdReveal:2551 rdFindPick:2556 rdExchPreview:2572 rdExchange:2587

**app-io.js** (2543 строк, 153 функций)  
_buildExportPayload:9 exportData:25 _isValidImportedChar:39 _importNum:49 _sanitizeImportedChar:50 _sanitizeHpEntry:109 _normalizeImportedSpell:118 _isValidImportedSpell:129 _collectCharUserSpells:133 _ingestImportedUserSpells:151 _spellBaseById:197 _unpackSpell:205 _countUnresolvedSpells:227 _unresolvedNote:235 _importTooNew:240 _packSpell:249 _packCharForExport:260 _unpackCharSpells:267 _buildCharEnvelope:273 _buildCharsEnvelope:290 _charExportFileName:316 _downloadText:319 _shareableFile:330 shareOneCharacter:341 copyCharToClipboard:358 pasteCharFromClipboard:371 _extractCharsFromImport:389 _applyFullRestore:401 _warnEditionMix:450 run:451 importData:466 importOneCharacter:526 _importOneCharText:543 _consumeLaunchFiles:626 _importLaunchText:659 exportSpells:666 importSpells:675 exportSessionLog:748 _packStr:774 _packSlug:775 customWeaponsClean:779 packItemsClean:803 packSkillsClean:826 _packStatList:845 _packStrList:850 _packLevelInt:855 _packLevelTable:857 _packKnownTable:866 _packResMaxOk:875 _packTools:880 _packArmorList:889 _packWeaponList:890 packClassClean:891 packClassesClean:986 _packFeet:998 packRaceClean:999 packRacesClean:1026 _packRaceToTables:1038 packItemFromInv:1063 packInjuryDie:1073 packInjuriesClean:1074 _packNameList:1092 _normalizePack:1102 _packsClean:1141 _packChars:1150 packsUsage:1152 _packSummary:1163 _packVersionCmp:1178 loadPacks:1186 savePacks:1203 importPackText:1220 _importPackParsed:1225 packCatalogClean:1260 packCatalogState:1274 _packCatalogGet:1279 loadPackCatalog:1286 installCatalogPack:1294 _packsSync:1305 packByCode:1316 packBookCodes:1323 _packLabelName:1329 _edWithPacks:1333 _edWithCustomClasses:1390 isCustomClass:1407 packClassFeaturesParse:1411 packClassFeaturesText:1425 packClassNameTaken:1431 charCustomClassSave:1439 charCustomClassDelete:1453 _edWithCustomRaces:1462 isCustomRace:1481 packRaceNameTaken:1485 charCustomRaceSave:1494 charCustomRaceDelete:1512 _packClassToTables:1525 packWeapons:1579 packItems:1602 _packSpellSuffix:1627 _packIdHash:1628 _packSpellsAll:1633 packSpells:1660 charCustomSkillRows:1668 setCustomSkill:1697 packProfNames:1709 _packStrList:1727 _packStatMap:1731 _packStrMap:1740 packBuildClean:1751 _packBuildsAll:1800 packBuilds:1819 packBuildById:1822 charBuildDraft:1828 packBuildPlanText:1865 packBuildPlanParse:1870 packAddBuild:1885 exportPack:1901 _b64urlFromBytes:1915 _bytesFromB64url:1920 _packStreamBytes:1926 packLinkEncode:1930 packLinkDecode:1936 packLinkUrl:1949 _consumeLaunchPack:1953 packEdit:1968 _packClassRenames:1994 _packRaceRenames:2005 _packRaceMoves:2016 _packClassMoves:2032 _packUpsert:2047 packAddEntry:2051 packName:2060 createPack:2064 deletePack:2077 packTargetFill:2096 charHomebrew:2109 extractCharHomebrew:2132 _charSubclassNames:2154 _charRenameSubclass:2162 _packWeaponFor:2167 _packItemFor:2170 _packItemSync:2175 _charPackUse:2193 _charPacksClean:2264 _charPacksStamp:2276 _charPackParts:2287 _mergePackParts:2298 _syncPackCopies:2318 _importCharPackParts:2389 _packFixClassNames:2483 _packFixRaceNames:2500 _charRenameRace:2514 _charRenameClass:2519 _packFixSubclassNames:2529

**app-log.js** (398 строк, 23 функций)  
now:32 fmtTime:34 safeData:45 push:66 schedulePersist:88 loadPrevious:104 newId:111 lineToText:117 jsonShort:122 appVersion:128 exportText:134 matchFilter:236 rowHtml:245 esc:257 renderAll:262 onNewEntry:274 openPanel:289 closePanel:298 copyAll:304 fallbackCopy:314 downloadAll:324 showPrevious:336 wirePanelButtons:350

**app-migrate.js** (1139 строк, 2 функций)  
migrateCharacter:6 _backfillHomebrewFlag:1131

**app-notes.js** (1559 строк, 79 функций)  
renderNotes:43 _renderNotesSubtabs:62 notesSwitchTab:84 _renderNotesMain:96 _findTab:114 _getSectionVariants:133 onGenderChange:144 _renderSectionsView:174 _renderVariantsPanel:229 _renderMdToolbar:254 notesToggleSection:286 notesToggleVariants:302 notesPickVariant:314 notesRegenerateAll:325 _notesHasBuildVariants:363 _ngRaceKey:372 _notesGenVariants:382 pick:389 join:390 many:391 list:399 notesGenerate:420 _notesSyncGenBtn:455 notesPickRandomVariant:460 _applyVariantToSection:473 _setSectionText:487 _mdToHtml:502 closeLists:514 _countStats:554 _bindSectionInputs:561 _updateStats:574 _notesHotkeys:583 notesMdInsert:598 wrap:607 linePrefix:614 notesTogglePreview:664 notesUpdateSection:683 _syncTakenFeatsLocation:698 _renderEntriesView:711 _renderEntryCard:766 atRefs:774 notesToggleEntryBody:820 notesPinDragStart:834 notesPinDragOver:844 notesPinDragLeave:853 notesPinDrop:858 notesPinDragEnd:868 _notesReorderPinned:877 notesSetTagFilter:905 notesJumpToNpc:911 notesOpenEntryModal:939 notesCloseEntryModal:974 _notesRenderModalTags:979 notesAddModalTag:991 notesModalTagKeydown:1001 notesRemoveModalTag:1005 notesSaveEntryModal:1011 notesDeleteEntry:1059 notesTogglePin:1080 _notesLogJournal:1115 notesSearchInput:1141 notesSearchKeydown:1148 _hlText:1166 _renderSearchResults:1184 notesClearSearch:1263 notesToggleMenu:1274 _notesMenuClose:1287 notesMenuAction:1293 _notesCharName:1308 _notesTriggerDownload:1313 notesExportMd:1321 notesExportJson:1366 _notesSanitizeEntry:1378 _notesFileTooBig:1389 notesHandleImportJson:1397 _notesApplyImport:1418 notesHandleImportMd:1458 notesPrint:1494 _notesFlashSaved:1525

**app-party.js** (2385 строк, 172 функций)  
getMonsterTypeIcon:37 saveParty:59 saveBattle:64 getMonsterIcon:71 getFactionColor:72 getFactionLabel:77 getStatusColor:83 openPartyTab:89 renderMyChar:97 renderAllies:131 _pentLabel:161 _pentOpen:201 _pentClose:221 _pentSave:226 _pentDelete:252 _pentStatus:261 _pentExport:266 _isValidPentry:273 _pentSafeIcon:278 _pentNormalize:283 _pentImport:306 openAddAllyModal:347 openEditAllyModal:348 closeAddAllyModal:349 saveAlly:350 deleteAlly:351 setAllyStatus:352 exportAllies:353 importAllies:354 openAddNPCModal:356 openEditNPCModal:357 closeAddNPCModal:358 saveNPC:359 deleteNPC:360 setNPCStatus:361 exportNPCs:362 importNPCs:363 openAddMonsterModal:365 openEditMonsterModal:366 closeAddMonsterModal:367 saveMonster:368 deleteMonster:369 setMonsterStatus:370 exportMonsters:371 importMonsters:372 _monSigned:379 _monFormFill:380 _monFormStat:396 monsterFormRefresh:397 toggleMonsterSave:413 monsterAddAttackRow:414 _monFormRead:426 _monFormApply:440 monsterSaveBonus:451 monsterStatBlockHtml:456 monsterRoll:482 monsterAttackRoll:486 _monCatalog:497 _monCatalogIndex:503 _monCatalogPut:509 deleteCatalogMonster:519 addMonsterFromCatalog:531 _npcAttColor:551 renderNPCs:557 renderMonsters:598 _openSrdMonsterPickerLazy:653 openSrdMonsterPicker:663 openSrdMonsterPickerForBattle:665 _openSrdMonsterPickerCore:670 closeSrdMonsterPicker:713 setSrdMonsterSearch:718 setSrdMonsterCr:719 setSrdMonsterEdition:720 renderSrdMonsterPicker:722 addMonsterFromSRD:792 openSrdNpcPicker:833 _openSrdNpcPickerCore:842 closeSrdNpcPicker:863 setSrdNpcSearch:865 setSrdNpcAtt:866 renderSrdNpcPicker:868 addNpcFromSRD:899 openBattleTab:929 buildBattleSetupList:942 setBattleSearch:962 toggleBattleSection:963 renderBattleSetup:968 battleEncounterInput:1016 renderBattleDifficulty:1036 toggleBattleCheck:1061 battleDragStart:1066 battleDragOver:1067 battleDrop:1068 battleDragEnd:1076 rollInitiativeValue:1081 sortParticipantsByInitiative:1086 _findPartyMonster:1093 _participantCombatMeta:1103 _makeBattleParticipant:1128 _battleParticipantHP:1141 _addSrdMonsterToBattle:1152 _addCatalogMonsterToBattle:1182 _participantStatBlock:1206 startBattle:1214 getParticipantDesc:1236 showTrackerInfo:1259 getSelfStatusFromHP:1303 syncSelfBattleStatus:1320 renderBattleTracker:1330 renderBattleCastPanels:1423 _battleCondList:1465 _battleCondSet:1473 _battleCondMeta:1478 _battleCondDots:1481 openBattleCondPicker:1495 closeBattleCondPicker:1500 _renderBattleCondPicker:1505 toggleBattleCondition:1552 adjustBattleExhaustion:1567 adjustBattleHP:1586 setBattleHP:1600 setBattleHPMax:1631 setBattleInitiative:1642 rerollInitiative:1654 battleRollD20:1666 removeBattleParticipant:1671 setBattleStatus:1689 _battleStatusFromHp:1699 _battleSyncHpStatus:1709 offerCastDamageToBattle:1720 _castDamageTargets:1737 _castDamageAmount:1743 _renderCastDamageModal:1749 setCastDamageHalf:1812 toggleCastDamageTarget:1820 _castDamageHit:1830 applyCastDamageToTarget:1843 applyCastDamageTargets:1853 closeCastDamageModal:1863 _castHealTargets:1872 offerCastHealToBattle:1878 _renderCastHealModal:1886 toggleCastHealTarget:1931 applyCastHealTargets:1938 closeCastHealModal:1960 _castDebuffTargets:1981 offerCastDebuffToBattle:1987 _renderCastDebuffModal:2003 toggleCastDebuffTarget:2059 pickCastDebuffTarget:2069 applyCastDebuffTargets:2078 closeCastDebuffModal:2106 _battleDebuffChips:2115 removeBattleDebuff:2132 removeBattleDebuffsForSpell:2145 clearAllBattleDebuffs:2160 _logTurn:2165 _battleNewRound:2172 nextTurn:2180 _battleEconomyRow:2196 toggleBattleEconomy:2208 resetBattleEconomy:2214 prevTurn:2218 tickCastEffectsRound:2229 endBattle:2257 _dmRefEsc:2331 _dmRefGroup:2335 renderDmRef:2346 t:2350 openDmRef:2366 closeDmRef:2372 switchDmRef:2376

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

**app-wiki.js** (857 строк, 71 функций)  
_wikiPlural:33 _wikiLoreCount:37 wikiRegister:64 wikiCrumbs:71 _wikiCrumbGo:94 wikiExit:97 _wikiRecentGet:101 wikiRecentPush:105 _wikiRecentOpen:110 wikiEdition:118 wikiEdData:125 setWikiEdition:127 openWiki:132 _wikiNorm:142 _wikiHelpTabs:145 _wikiHelpHits:159 wikiUpdateHelpLink:180 openWikiLore:200 _wikiRow:202 _wikiGo:211 wikiJump:212 _wikiHubItems:217 renderWiki:226 _wikiClassNames:325 _wikiClassSource:334 _wikiProfList:340 _wikiToolsText:349 openWikiClasses:356 openWikiClass:362 wikiClassBack:372 setWikiClassEdition:376 _wikiCRow:384 _wikiCGo:392 _wikiFact:394 _wikiFeatureRows:401 renderWikiClass:412 _wikiSrcLabel:515 _wikiLoreList:520 _wikiFeatByName:531 _wikiLoreEnsure:538 _wikiLoreOpen:544 openWikiRaces:555 openWikiBackgrounds:556 openWikiFeats:557 wikiLoreBack:559 setWikiLoreEdition:563 _wikiLRow:571 _wikiLGo:579 _wikiStatsText:581 _wikiPara:586 _wikiRaceSource:595 _wikiMeters:599 _wikiRacePage:604 _wikiBgPage:627 _wikiFeatPage:647 renderWikiLore:658 _wikiLoreSearch:698 _wikiCondName:716 _wikiParaBr:719 _wikiCondPage:729 _wikiGlossMap:736 add:738 _wikiGlossPage:751 _wikiAbilPage:757 _wikiOptDict:766 _wikiOptGroup:779 _wikiOptReq:784 _wikiOptPage:794 wikiOpenGloss:806 wikiOpenMyClass:814 _wikiGlossSearch:822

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

**version.js** (190 строк)  
APP_VERSION:9 APP_VERSION_DATE:10 APP_CHANGELOG_RECENT:12

**data.js** (4007 строк)  
_ASI:7 _FEAT:8 SCHEMA_VERSION:29 DAMAGE_TYPES:32 DEFAULT_CHARACTER:39 FAMILIAR_FORMS:133 SAVES_DATA:155 INJURY_TABLE_2014:167 CONDITIONS:188 EFFECTS_DATA:211 CLASS_FEATURES:266 SPELL_PREP_CLASSES:537 CANTRIPS_KNOWN_2014:546 SPELLS_KNOWN_2014:557 SPELL_SLOTS_BY_LEVEL:566 CLASS_HIT_DICE:650 SUBCLASSES:657 SOURCE_LABELS:678 SUBCLASS_SOURCE:705 SUBCLASS_CREDIT:765 BOOK_CODES:784 _booksOffCache:787 CLASS_SPELL_STAT:850 CLASS_SPELL_LIST_KEY:855 CLASS_SOURCE:861 SUBCLASS_LEVEL:878 SUBCLASS_FEATURES:895 WEAPON_PRESETS:1718 ITEM_ICONS:1762 CATEGORY_NAMES:1763 GEAR_PACKS:1772 RACE_DATA:1867 BACKGROUND_SKILLS:2484 BACKGROUND_ALIASES:2563 DEITY_ALIGN_LABELS:2576 DEITIES_DATA:2581 LANGUAGE_CATALOG:2649 RACE_LANGUAGES:2686 CLASS_LANGUAGES:2788 TOOL_CATALOG:2794 RACE_TOOLS:2850 CLASS_TOOLS:2862 SUBCLASS_LANGUAGES:2871 SUBCLASS_TOOLS:2894 RACE_ARMOR:2923 RACE_WEAPONS_SPECIFIC:2929 RACE_BONUS_FEATS:2945 RACE_BONUS_FEATS_2024:2946 RACE_STAT_PICKS:2947 RACE_SKILL_PICKS:2955 RACE_SKILL_FROM:2958 RACE_FLEX_STATS:2969 RACE_VARIABLE_TRAIT:2983 RACE_FIXED_SKILLS:2985 CLASS_WEAPONS_SPECIFIC:2996 RACE_NAME_POOLS:3009 RACE_NAME_GROUP:3051 SUBCLASS_ARMOR:3066 ARMOR_PRESETS:3102 skills:3119 ABILITY_INFO:3132 CLASS_SKILL_OPTIONS:3172 CLASS_SKILL_COUNT:3188 CLASS_SKILL_MC_COUNT:3189 CLASS_ARMOR_PROFS:3192 CLASS_RESOURCES:3213 ASI_LEVELS:3401 XP_THRESHOLDS:3409 APP_TELEGRAM_URL:3420 APP_BOOSTY_URL:3421 FEATS_DATA:3442 CASTER_TYPE:3768 THIRD_CASTER_SUBCLASSES:3778 THIRD_CASTER_SLOTS:3785 MULTICLASS_SPELL_SLOTS:3796 MULTICLASS_PREREQUISITES:3821 MULTICLASS_PROFICIENCIES:3840 EDITION_DATA:3870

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

