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
| 519–669 | Override'ы для блоков с захардкоженным rgba(255,255,255,*) |
| 670–1040 | STYLE-8M-2: СТРАНИЦА-ЭКРАН. |
| 1041–1046 | R2. Базовые компоненты |
| 1047–1174 | UI-2. Кнопки v3 + анимации (общая секция, обе темы) |
| 1175–1320 | UI-3. Desktop/tablet layout (≥1024px) |
| 1321–1507 | UI5-4: ПК — многоколоночная раскладка листа |
| 1508–1590 | /R2 |
| 1591–1758 | ЗАКРЕПЛЁННАЯ ПАНЕЛЬ СТАТУСА (R5: компактная одна строка) |
| 1759–1981 | HEADER (R5: back + name + hamburger) |
| 1982–2044 | КД АВТО-РАСЧЁТ |
| 2045–2108 | ФИЛЬТР-БАР (состояния и эффекты) |
| 2109–2171 | ВРЕМЕННЫЕ ЭФФЕКТЫ |
| 2172–2326 | УСЛОВИЯ |
| 2327–2468 | СПАСБРОСКИ |
| 2469–2596 | CLASS FEATURES |
| 2597–2636 | УБИРАЕМ СТРЕЛКИ |
| 2637–2743 | TAB NAV — 5 tabs + centered FAB dice |
| 2744–2852 | UX-5: лента последних бросков вне модалки |
| 2853–2989 | Плавающий чип активных эффектов заклинаний (char.activeSpellEffects). |
| 2990–3009 | HAMBURGER BUTTON |
| 3010–3052 | SIDE DRAWER |
| 3053–3449 | STYLE-8L: сайдбар в языке встречающего экрана |
| 3450–3497 | MENU-8/9: встречающий экран во всё окно. |
| 3498–3590 | MENU-2: плашка последнего героя. |
| 3591–3767 | MENU-3: меню приключения. |
| 3768–3837 | MENU-11: адаптив встречающего экрана, доступность, спокойное движение. |
| 3838–3838 | INVENTORY |
| 3839–3869 | INVENTORY — WEIGHT BAR |
| 3870–3892 | INVENTORY — BACKPACK HEADER |
| 3893–3933 | INVENTORY — FILTERS |
| 3934–4092 | INVENTORY — ITEM CARDS |
| 4093–4408 | COINS — BIG NUMBER CARD GRID |
| 4409–4710 | MODALS |
| 4711–4719 | DICE |
| 4720–5218 | v3.18: DICE MODAL — новый UX (header tools + 2-col body + popovers) |
| 5219–5950 | OTHER STYLES |
| 5951–6021 | HP DISPLAY BLOCK |
| 6022–6046 | MOBILE OPTIMIZATION |
| 6047–6181 | LEVEL UP (STYLE-8M-3: экран, а не модалка) |
| 6182–6220 | HP TOAST (snackbar) |
| 6221–6254 | HP HISTORY (STYLE-8M-4: экран, а не модалка) |
| 6255–6311 | Confirm Modal |
| 6312–6689 | ⚔️ ОТРЯД & БОЙ |
| 6690–6921 | RACIAL BONUS BAR |
| 6922–7070 | COMPACT STATS GRID |
| 7071–7322 | UI6-4: ЛИСТ ХАРАКТЕРИСТИК — режимы «2024» / «Классический». |
| 7323–7375 | Режим «Классический»: регион эмулирует сетку 6/3, карточки — |
| 7376–7423 | UI-fix: телефон (≤767px) + вид 2024 — компактные карточки в 2 колонки. |
| 7424–7528 | COMPACT SKILLS |
| 7529–7571 | UI5-5: МОБИЛЬНЫЕ ТАЧ-ТАРГЕТЫ (≥44px) |
| 7572–7643 | ACCORDION |
| 7644–7650 | CLASS RESOURCES |
| 7651–7747 | ASI MODAL |
| 7748–7915 | APP VERSION |
| 7916–7925 | COMPANIONS |
| 7926–7975 | FEATS LIST IN ASI |
| 7976–8222 | PROFILES TABS (Чейнджлог) |
| 8223–8298 | TAKEN FEATS |
| 8299–8491 | SW UPDATE MODAL |
| 8492–8543 | УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ |
| 8544–8711 | INVENTORY SLOTS SYSTEM |
| 8712–8916 | HELP / ONBOARDING (HELP-1) — табовый help-центр. |
| 8917–9129 | HELP-3 — Приветствие первого запуска (#welcome-modal) |
| 9130–9285 | HELP-4 — Движок интерактивного тура (подсветка). |
| 9286–9355 | 3D DICE CUBE |
| 9356–9698 | FEAT-LOG: панель журнала сессии (выезжает справа) |
| 9699–9772 | DESKTOP LAYOUT — centered max-width |
| 9773–9796 | INSPIRATION |
| 9797–9836 | CONCENTRATION |
| 9837–10354 | WEAPON CARDS WITH ROLL BUTTONS |
| 10355–10449 | ПОПАП РЕЖИМА БРОСКА (Преимущество / Помеха) |
| 10450–10510 | СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ |
| 10511–10532 | БОЙ ДВУМЯ ОРУЖИЯМИ (Two-Weapon Fighting) |
| 10533–10645 | КЛАССОВЫЕ ВЫБОРЫ — карточки в asi-container |
| 10646–10673 | R6: Ассеты (декор) |
| 10674–11543 | 📝 Вкладка «Записи по персонажу» — фаза N2 |
| 11544–11627 | STYLE-4b: кнопки, которым ширину давал элементный button{width:100%}. |
| 11628–11636 | BUGFIX-6: мобильная вёрстка (≤540px) |
| 11637–11694 | UI-13: доступ к настройкам и усиление back-кнопки |
| 11695–12011 | UI-10. Skeleton-лоадеры + подсветка совпадений поиска |
| 12012–12038 | UI5-6: ПОЛИРОВКА — единый фокус клавиатуры + шевроны аккордеонов |
| 12039–12065 | Светлая тема: цветные акценты, подобранные под тёмный фон и |
| 12066–12148 | Дымка v5: чипы состояний, мини-индикаторы, SVG-иконки |
| 12149–13150 | STYLE-5: одна поверхность для всех карточек-контейнеров. |
| 13151–13206 | MOTION: переходы между экранами и под-меню встречающего экрана. |
| 13207–13302 | STYLE-8a2 · «Лист»: блок характеристик — реестр |
| 13303–13634 | DISC-1 · Ромб раскрытия |
| 13635–14169 | STYLE-8a2 · остальной «Лист» в языке встречающего экрана |
| 14170–14281 | LVL-2 · Экран «Развитие» (#screen-progress) |
| 14282–14426 | LVL-3 · Раздел «Класс и развитие» на листе и дубль ресурсов в «Бою» |
| 14427–14627 | STYLE-8b3: список «Мои заклинания» — рецепт «Сумки» + чип действия |
| 14628–14636 | STYLE-8b3-fix: срезанный ромб |
| 14637–14904 | STYLE-8b3b: два оставшихся блока «Магии» |
| 14905–15365 | STYLE-8d2 · Вкладка «Бой» в языке встречающего экрана |
| 15366–15400 | STYLE-8M-3: ОКНА-ЭКРАНЫ, ДОЗАХОД — «Повышение уровня», «Отдых», |
| 15401–17119 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |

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
#ac-modifiers:1365-1372 #conditions-grid:1373-1380 #effects-grid:1381-1388 #resistances-container:1389-1397 #prof-card:1398-1401 #armor-prof-container:1402-1405 #weapon-prof-container:1406-1409 #tools-container:1410-1413  
#languages-container:1414-1421 #companions-list-sheet:1422-1434 #tab-progress:1435-1436 #pg-body:1437-1438 #tab-spells:1439-1441 #spell-stat-card:1442-1463 #spell-mod-display:1464-1469 #spell-dc-display:1470-1475  
#spell-attack-display:1476-1481 #spell-stats-by-class:1482-1493 #spell-slots-card:1494-1498 #spell-slots-visual:1499-1505 #concentration-block:1506-1523 #rd-find-spl-wrap:1524-1524 #prep-counter:1525-1525 #my-spells-list:1526-1527  
#rd-slot-strip:1528-1529 #tab-inventory:1530-1533 #rd-find-inv-wrap:1534-1550 #weight-fill:1551-1585 #inventory-list:1586-1590 #inv-coins-card:1591-1595 #rd-exch:1596-1606 #inv-pouches:1607-1662  
#tab-notes:1663-1689 #notes-subtabs:1690-1691 #notes-main:1692-1693 #taken-feats-section:1694-1698 #taken-feats-list:1699-1702 #tab-party:1703-1712 #my-char-card:1713-1726 #allies-list:1727-1741  
#npcs-list:1742-1757 #monsters-list:1758-1769 #companions-list-world:1770-1780 #tab-battle:1781-1786 #weapons-list:1787-1789 #ws-card:1790-1792 #saved-roll-form:1793-1799 #saved-roll-err:1800-1801  
#saved-rolls-list:1802-1805 #battle-res-card:1806-1807 #battle-res-rows:1808-1809 #battle-setup-screen:1810-1820 #battle-setup-list:1821-1821 #battle-difficulty:1822-1825 #battle-tracker-screen:1826-1830 #battle-turn-info:1831-1836  
#battle-repeat-strip:1837-1837 #battle-tracker-list:1838-1847 #tab-journal:1848-1862 #journal-list:1863-1869 #screen-itemref:1870-1872 #item-ref-tabs:1873-1878 #item-ref-weight:1879-1917 #item-ref-slots:1918-1949  
#screen-dmref:1950-1952 #dm-ref-tabs:1953-1957 #dm-ref-ed:1958-1958 #dm-ref-cond:1959-1959 #dm-ref-combat:1960-1960 #dm-ref-world:1961-1965 #screen-wiki:1966-1976 #wiki-jumps:1977-1978  
#wiki-body:1979-1984 #screen-wikiclass:1985-1989 #wikiclass-edition-row:1990-1994 #wikiclass-body:1995-2000 #screen-wikilore:2001-2005 #wikilore-edition-row:2006-2010 #wikilore-body:2011-2016 #screen-help:2017-2038  
#help-wiki-row:2039-2040 #help-about:2041-2064 #help-start:2065-2089 #help-sheet:2090-2113 #help-progress:2114-2159 #help-spells:2160-2176 #help-inventory:2177-2189 #help-battle:2190-2214  
#help-party:2215-2231 #help-notes:2232-2240 #help-journal:2241-2249 #help-planes:2250-2277 #help-dice:2278-2289 #help-edition2024:2290-2329 #help-data:2330-2346 #help-marks:2347-2369  
#conc-details-modal:2370-2380 #conc-detail-duration-row:2381-2388 #conc-detail-desc-row:2389-2398 #add-journal-modal:2399-2422 #add-npc-modal:2423-2452 #add-ally-modal:2453-2490 #screen-monsters:2491-2503 #srd-monster-count:2504-2504  
#srd-monster-results:2505-2509 #srd-npc-modal:2510-2519 #srd-npc-count:2520-2520 #srd-npc-results:2521-2528 #screen-monsterform:2529-2566 #monster-cr-note:2567-2569 #monster-stats:2570-2571 #monster-saves:2572-2573  
#monster-attacks:2574-2597 #screen-rest:2598-2600 #rest-main-screen:2601-2602 #rest-card-short:2603-2605 #hit-dice-section:2606-2607 #hit-dice-controls-total:2608-2612 #hit-dice-by-size:2613-2618 #rest-card-long:2619-2621  
#rest-food-section:2622-2632 #rest-result-screen:2633-2635 #rest-result-details:2636-2644 #screen-levelup:2645-2649 #lu-screen-multiclass:2650-2651 #lu-mc-current-classes:2652-2654 #lu-mc-new-class:2655-2659 #lu-mc-prereq-warn:2660-2660  
#lu-mc-subclass-row:2661-2669 #lu-screen-preview:2670-2702 #lu-slots-card:2703-2704 #lu-slots-info:2705-2708 #lu-build-hint:2709-2709 #lu-features-container:2710-2718 #lu-screen-choices:2719-2720 #lu-choices-body:2721-2727  
#lu-screen-result:2728-2729 #lu-result-title:2730-2730 #lu-result-body:2731-2737 #screen-wildshape:2738-2743 #ws-limits:2744-2744 #ws-results:2745-2748 #screen-hphistory:2749-2751 #hp-history-list:2752-2757  
#asi-modal:2758-2762 #asi-build-hint:2763-2777 #asi-feat-list:2778-2778 #asi-stat-grid:2779-2779 #asi-preview:2780-2788 #class-choice-modal:2789-2804 #dice-modal:2805-2837 #dice-file-hint:2838-2838  
#dice3d-result:2839-2850 #dice-result-display:2851-2864 #dice-pick-hint:2865-2865 #dice-mode-segment:2866-2870 #dice-formula-panel:2871-2888 #dice-fan:2889-2897 #dice-popover-settings:2898-2945 #dice-popover-history:2946-2957  
#dice-history:2958-2966 #screen-spellsearch:2967-2969 #spell-feat-bar:2970-2985 #spell-ver-filter:2986-2992 #spell-class-filter:2993-3025 #class-filter-legend:3026-3027 #spell-search-count:3028-3030 #spell-search-results:3031-3034  
#cast-spell-modal:3035-3039 #cast-spell-options:3040-3042 #add-spell-modal:3043-3082 #new-spell-target-row:3083-3087 #new-spell-class-chips:3088-3134 #new-spell-mech-fields:3135-3139 #new-spell-mech-dmg-row:3140-3159 #new-spell-mech-half-row:3160-3162  
#new-spell-mech-mod-row:3163-3173 #subclass-modal:3174-3184 #subclass-target-row:3185-3186 #subclass-features:3187-3195 #item-modal:3196-3240 #item-armor-fields:3241-3259 #item-effects-rows:3260-3263 #new-item-target-row:3264-3270  
#coin-exchange-modal:3271-3309 #exch-preview:3310-3316 #screen-magiccatalog:3317-3344 #magic-catalog-count:3345-3345 #magic-catalog-list:3346-3349 #screen-gearcatalog:3350-3354 #gear-packs-list:3355-3368 #gear-catalog-count:3369-3369  
#gear-catalog-list:3370-3374 #weapon-modal:3375-3378 #weapon-picker-section:3379-3381 #weapon-filter-chips:3382-3391 #weapon-presets-list:3392-3392 #weapon-pick-bar:3393-3450 #new-weapon-target-row:3451-3457 #rd-quick-dock:3458-3458  
#character-tabs:3459-3477 #quick-roll-strip:3478-3483 #qrs-list:3484-3494 #active-effects-panel:3495-3499 #aef-list:3500-3506 #hp-toast-container:3507-3509 #add-companion-modal:3510-3526 #companion-familiar-row:3527-3547  
#mob-sheet:3548-3551 #mob-sheet-list:3552-3555 #confirm-modal:3556-3569 #avatar-modal:3570-3573 #avatar-modal-preview:3574-3601 #screen-builds:3602-3629 #bp-list:3630-3634 #screen-buildguide:3635-3637  
#bg-body:3638-3642 #screen-buildplan:3643-3645 #bp-plan-body:3646-3650 #screen-abilityinfo:3651-3653 #ai-body:3654-3658 #screen-abilgen:3659-3661 #ag-body:3662-3666 #screen-books:3667-3669  
#books-body:3670-3674 #screen-homebrew:3675-3677 #homebrew-body:3678-3682 #screen-mclayout:3683-3685 #ml-body:3686-3690 #screen-featureinfo:3691-3693 #fi-body:3694-3698 #screen-creator:3699-3701  
#cr-progress:3702-3702 #cr-body:3703-3713 #app-log-panel:3714-3733 #app-log-list:3734-3922 #notes-entry-modal:3923-3971  

## Функции по файлам (`имя:строка`)

**rules.js** (2061 строк, 145 функций)  
getProficiencyBonus:8 getMod:15 formatMod:16 calculateMaxHP:19 _hpClassEntries:28 rulesMaxHPBase:42 rulesHasClass:57 rulesHitDicePool:62 _hdSizesDesc:70 rulesHitDiceSpentBy:76 rulesHitDiceLabel:100 rulesPickHitDice:110 rulesClampHitDice:122 rulesRitualMinutes:134 rulesHitDieHeal:141 rulesSpendHitDice:147 charClassLevel:173 charHasClass:183 charClassLevelOr:193 charAsiSlots:202 charEpicSlots:217 charSubclassPending:235 charXpNext:248 rulesJackOfAllTrades:259 charClassSubclass:264 rulesHasFeat:273 rulesHasFightingStyle:278 rulesHasDraconicResilience:290 rulesHasDazzlingFootwork:295 rulesRemarkableAthlete:300 rulesUntrainedCheckBonus:306 rulesHasExpertise:313 getInitiativeMod:327 rulesAuraOfProtection:347 rulesClassSaveProf:357 rulesAttuneLimit:365 rulesSoulOfArtifice:371 rulesSaveBonus:376 rulesDivineSmiteFormula:385 rulesDivineStrikeDice:394 rulesHealBonus:409 rulesSkillBonus:415 _rulesCheckBonus:421 rulesCustomSkill:430 rulesCustomSkillBonus:435 rulesPassivePerception:444 rulesSpellStats:448 rulesClassNames:477 rulesClassSpellListKey:481 rulesClassUnarmored:486 rulesClassRitualCaster:491 _spellStatMod:495 rulesSpellStatsByClass:503 rulesWeaponMods:521 rulesMartialArtsDie:541 rulesActiveEffects:551 rulesWeaponIsThrowable:559 rulesWeaponIsRanged:564 rulesEffectDamageBonus:574 rulesEffectResists:589 rulesOffhandDamageMod:595 armorPenalties:604 rulesItemArmor:619 rulesArmorItem:631 rulesItemEffectActive:647 rulesItemEffects:652 rulesStat:681 rulesStatMod:689 _rulesItemAcInto:690 rulesAC:696 charCasterLevel:884 classSpellSlotRow:928 getMulticlassSpellSlots:941 rulesApplyFeatureStats:982 rulesRestoreLevelFields:999 rulesApplySpellSlots:1018 resolvePactSlots:1041 restoreItemCharges:1051 rulesHitDieSides:1068 rulesShortRest:1074 rulesLongRestBlockReason:1109 rulesLongRest:1122 rulesExhaustionLevel:1194 rulesEffectiveHpMax:1200 _dsReset:1205 _dsCount:1206 _dsFill:1207 _condAdd:1208 _condRemove:1209 rulesIsDead:1211 rulesIsStable:1215 rulesRegainFromZero:1220 rulesSetHp:1226 rulesDamageAfterDefenses:1238 rulesApplyDamage:1250 rulesDeathSaveBlockReason:1287 rulesDeathSave:1294 rulesConditionRollMods:1313 rulesSpeedBonus:1338 rulesEffectiveSpeed:1350 rulesArmorStealthDisadv:1373 rulesFeatPrereqMissing:1382 rulesFeatStatChoice:1409 rulesFeatStatOptions:1417 rulesFeatSlotCount:1430 rulesFeatSpellFits:1435 rulesFeatSpellCandidates:1446 rulesFeatSpellLabel:1450 rulesFeatSpellProgress:1455 rulesFeatClassOptions:1480 rulesFeatFreeResId:1493 rulesResetFeatFree:1496 concSaveParams:1507 rulesCrToXp:1550 rulesCrToProf:1556 rulesCrValue:1563 rulesWildShapeLimits:1574 rulesPolymorphLimits:1598 rulesCombatWildShapeHeal:1603 rulesBeastAllowed:1608 rulesFormStart:1615 rulesFormOwnHp:1629 rulesFormDamage:1634 rulesFormHeal:1649 rulesEncounterMultiplier:1656 rulesEncounterDifficulty:1665 rulesClassLangChoice:1691 getCharClassPairs:1696 charEditionMismatch:1710 findLangInCatalog:1718 ensureLanguagesArray:1730 recalcLanguagesFromSources:1746 add:1751 findToolInCatalog:1798 ensureToolsArray:1810 getBackgroundDef:1831 validateBgStatChoice:1867 parseBackgroundToolEntry:1887 recalcToolsFromSources:1902 add:1907 ensureArmorWeaponFields:1972 recalcArmorWeaponFromSources:1985 addArmor:1991 addWeapon:1992 addSpec:2041

**app-asi.js** (930 строк, 43 функций)  
asiMarkUsed:18 openASIModalForLevel:29 openASIModal:35 closeASIModal:92 buildASIStatGrid:104 getASIMode:125 toggleASIStat:130 updateASIPreview:161 getFeatDef:232 _featPickerList:250 buildFeatList:264 filterFeatList:299 _asiFeatPreview:316 _asiFeatBlocked:340 _featStatPickHtml:353 _asiFeatReady:366 selectFeatStat:370 selectFeat:375 asiPruneToLevel:390 _asiUnlockSheet:403 _asiShowStatModes:412 _statGain:423 applyASI:429 renderTakenFeats:597 removeFeat:656 featSkillPick:685 _agBonus:720 _agPbSpent:731 _agBase:737 _agReady:744 openAbilGen:749 _agInit:759 agSetMode:772 agPb:778 _agSwap:788 agStd:795 agPick:801 agRoll:807 _agCtl:820 owner:831 _agRender:846 agApply:903 _agCommit:911

**app-backup.js** (215 строк, 10 функций)  
_backupLog:26 _backupOpenDb:30 listBackupSnapshots:46 createBackupSnapshot:65 initAutoBackup:106 restoreBackupSnapshot:122 createBackupNow:148 _backupFmtDate:161 toggleBackupPanel:167 renderBackupList:179

**app-builds.js** (1763 строк, 49 функций)  
_withBuilds:7 openBuildPicker:17 setBuildEdition:45 bpRoleLabel:53 renderBuildPicker:61 renderBuildBadge:139 renderEditionBadge:155 openBuildBadgeMenu:168 unlinkBuild:174 _setCharBuildId:184 _stemSet:201 _matchByStems:207 _weaponMatchNames:215 _findWeapon:218 _findArmorPreset:243 placeStartingItem:260 confirmApplyBuild:386 applyBuild:396 _applyBuildCore:419 _pick:923 _glossNorm:1035 _reEscape:1036 _glossEd:1037 _glossBuild:1038 ingest:1040 _glossIndex:1062 glossarizeHtml:1070 _glossPopoverEl:1084 hideGlossPopover:1096 showGlossPopover:1101 _glossBindOnce:1123 openBuildGuide:1154 gx:1177 _list:1178 getBuildLevelRec:1243 getBuildRecChoiceOption:1252 getBuildRecChoiceIds:1260 getBuildRecFeat:1265 getBuildRecAsi:1275 getBuildRecSubclass:1282 parseAsiFromHeadline:1290 _buildFeatNameMap:1304 parseFeatFromHeadline:1346 parseSpellsFromHeadline:1363 getBuildRecSpellObjs:1609 openBuildPlan:1629 _cpSubclassOf:1682 _cpClassSwitch:1693 openClassPlan:1708

**app-cast-effects.js** (352 строк, 16 функций)  
_revertCastInstanceBody:11 removeCastEffectsForSpell:31 clearAllCastEffects:76 expireCastEffectsByUnits:97 setConcentration:115 openConcDetails:149 closeConcDetails:175 endConcentration:183 updateConcentrationDisplay:196 _aefRemainingLabel:236 _aefRowHtml:251 renderActiveEffectsFab:265 toggleActiveEffectsPanel:285 _aefBindOutside:304 advanceActiveEffects:324 removeActiveEffect:336

**app-combat.js** (3538 строк, 159 функций)  
showRollModePopup:10 rollHintText:39 rollD20WithMode:52 formatRollMode:67 formatRollModeLabel:82 showDualDice:89 formatDiceInfoStr:107 rollSavingThrow:120 rollAbilityCheck:135 rollInitiative:149 rollSkillCheck:160 initSaves:179 autoSelectProficiencies:214 initSkills:257 toggleAbilOpen:285 abilityBreakdown:297 openAbilityInfo:330 toggleExpertise:365 loadExpertise:384 renderCustomSkills:401 _customSkillAt:439 toggleCustomSkill:443 rollCustomSkill:453 updateSkillProfCount:462 updateSkillSources:478 updateClassFeatures:502 calculateAC:517 toggleInspiration:578 updateStatusCounter:591 updateStatusBar:605 updateInspirationLabels:647 updateStatDisplay:664 updateAllStatDisplays:669 adjustStat:673 adjustCoin:696 renderCoinMob:710 openCoinSheet:720 setCoinFromSheet:730 updateCoinTotal:737 openCoinExchange:749 closeCoinExchange:754 previewExchange:758 coinExchangeCalc:786 confirmExchange:791 updateSubclassOptions:814 updateSubclassRecHint:880 featHpPerLevel:895 featHpFlat:904 recalculateHP:913 updateChar:968 toggleProficiency:1035 calcStats:1058 setSpellStat:1134 calcSpellStats:1145 _toggleNonCasterCards:1197 showSpellCasterCards:1208 onRaceChange:1216 renderBooksRow:1351 openMobSheet:1379 closeMobSheet:1386 mobSheetActs:1388 openBooksSheet:1393 toggleCharBook:1404 populateRaceSelect:1423 _speciesEffective:1456 _renderSpeciesBar:1469 _speciesChoiceOptions:1484 toggleSpeciesChoice:1491 syncSpeciesSpells:1505 rollRandomName:1551 pick:1559 build:1560 _raceSkillAllowance:1627 _raceFlexCount:1637 _raceFlexFits:1643 _raceFlexApply:1650 _setExtrasHtml:1660 renderRaceExtras:1669 toggleHalfElfStat:1840 toggleRaceFlexStat:1866 setRaceVariableTrait:1896 _raceSkillSet:1913 _pickHide:1923 _pickExpandBtn:1927 pickExpand:1930 raceLangGoto:1937 toggleRaceSkill:1945 _classSkillList:1974 _skillsFromOtherSources:1987 _skillsByName:1997 _skillTakenElsewhere:2003 _classSkillHeld:2018 _classSkillSync:2024 renderClassSkills:2055 toggleClassSkill:2102 openRaceFeatModal:2130 removeRaceFeat:2150 applyBasicLockUI:2185 _cwEditionBusy:2219 syncCwEdition:2224 setDraftEdition:2236 updateLockButtonState:2246 lockBasicInfo:2284 unlockBasicInfo:2305 isSheetLocked:2335 sheetLockGuard:2341 applySheetLockUI:2347 _creationTodo:2378 add:2382 src:2383 scheduleCreationTodo:2474 renderCreationTodo:2479 creationTodoGo:2506 openLockSheet:2518 _creationUiReset:2531 _isMobSheet:2532 renderIdentitySummary:2533 toggleIdentityMore:2552 renderProfSummary:2556 toggleProfCard:2571 openAcSheet:2577 _mobMarkClamp:2585 init:2594 lockSheet:2615 doLock:2619 unlockSheet:2632 onBackgroundChange:2653 _bgSkillsOf:2698 _bgUncheckOld:2705 _bgCheckSkills:2713 renderBackgroundFeature:2725 _bgStatShort:2770 populateBackgroundSelect:2773 _bgRevertStatChoice:2804 _bgAppliedStat:2817 _bgApplyStat:2822 setBgStatMode:2834 toggleBgStat:2846 _bgAfterStats:2869 _bgRevertFeatEffects:2880 syncOriginFeat:2905 toggleBgCustom:2941 _toggleBgCustom14:2981 toggleBgSkillPick:3028 _renderBgCustom14:3055 giveBackgroundEquipment:3092 renderBackgroundExtras:3137 _armorFromSelect:3245 renderArmorSelect:3257 onArmorPick:3292 onShieldPick:3306 onArmorChange:3325 onManualAC:3354 onManualMaxHP:3361 calcCoinWeight:3384 getActiveConditionsForRender:3398 toggleConditionsPopup:3427 closeConditionsPopup:3439 renderConditionsPopup:3445

**app-conditions.js** (515 строк, 28 функций)  
renderResistances:9 addResistance:58 removeResistance:82 applyDamageResistance:91 conditionShortName:98 _condMatches:116 setConditionsSearch:121 toggleConditionsActiveOnly:122 renderConditionsGrid:128 toggleConditionDesc:181 toggleEffectDesc:189 initConditions:196 getExhaustionLevel:228 adjustExhaustion:235 updateExhaustionDisplay:261 toggleCondition:282 updateConditionsCount:310 loadConditions:319 refreshSaveBonuses:328 _fxMatches:345 setEffectsSearch:350 setEffectsType:351 toggleEffectsActiveOnly:359 renderEffectsGrid:365 initEffects:448 toggleEffect:468 updateEffectsCount:500 loadEffects:509

**app-core.js** (1988 строк, 97 функций)  
$:8 fmtNum:10 getCurrentChar:15 openModal:17 _syncModalOpenFlag:26 closeModal:35 debounce:46 localDateStamp:69 migrateToMulticlass:80 syncClassFields:94 isMulticlass:102 getClassLabel:107 getClassLine:116 checkMulticlassPrereqs:126 check:129 autoFillItemWeight:173 setItemQty:190 _openFromLaunchParams:273 _blockSaving:288 _loadCharsSafe:302 _onStorageChange:317 _stampCurrentCharUpdated:336 saveToLocal:350 initPersistentStorage:374 _formatStorageBytes:395 updateStorageStatus:403 currentScreenName:465 screenBack:471 _modalVisible:490 _closeOpenModals:493 headerBack:503 _rdScreenOpen:531 initRdScreens:534 _screenMotionOk:589 _screenGhostDrop:595 _screenGhostStart:607 _screenEnter:625 _purgeDraftChars:636 showScreen:649 updateHeaderTitle:764 syncDrawerHeader:818 switchTab:830 _rdSheetView:869 openDrawer:888 closeDrawer:901 showCharacterNav:913 hideCharacterNav:921 isInteractive:941 currentActiveTab:964 scrolledDown:1029 closeAction:1036 reset:1043 end:1076 createNewCharacter:1096 getClassColor:1119 getClassIcon:1135 getAbilityIcon:1142 getConditionIcon:1157 getConditionChipIcon:1181 getSpellClassIcon:1199 getSchoolSlug:1216 getSchoolIcon:1220 stripLeadingEmoji:1233 formatTimeAgo:1237 setCharSort:1251 setCharSearch:1258 duplicateCharacter:1262 exportOneCharacter:1274 toggleCharSelectMode:1286 _charSelectedList:1295 _updateCharSelectBar:1298 toggleCharSelected:1315 charSelectAll:1319 _charSelectEmptyToast:1324 exportSelectedCharacters:1327 duplicateSelectedCharacters:1334 deleteSelectedCharacters:1349 updateCharCounter:1367 onDragStart:1384 onDragOver:1385 onDrop:1386 renderCharacterList:1397 renderCharPlate:1491 deleteCharacter:1554 showConfirmModal:1568 safeSet:1622 safeSetChecked:1626 loadCharacter:1635 showToast:1828 showFieldError:1845 clearFieldError:1867 toastAddAction:1877 emptyStateHtml:1895 openHPHistory:1906 closeHPHistory:1934 updateVersionBlock:1939 forceAppUpdate:1970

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

**app-hp.js** (2121 строк, 74 функций)  
openRestModal:6 closeRestModal:11 showRestMain:18 showShortRestInfo:33 showLongRestInfo:34 selectRestType:36 _restResNames:53 _restResLine:72 _restSlotsSpent:78 _restRecoveries:85 _restRecoveryHtml:98 _restRefreshRecovery:103 _renderRestPreview:107 _restHasSlots:145 showRestResult:151 adjustHitDice:161 _restHitDiceChosen:173 adjustHitDiceSize:180 updateHitDiceInfo:187 confirmRest:220 openLevelUpModal:317 _showMulticlassScreen:348 luPickAnotherClass:393 openMulticlassNewClass:400 confirmMulticlassNewClass:459 _showLevelUpPreview:470 closeLevelUpModal:651 confirmLevelUp:664 _luShowResult:799 luFinishChoices:865 luRefreshChoices:877 luSetSubclass:884 luApplyFeatById:904 luApplyAsi:950 _luFeatChoiceAt:971 _luChoiceOpensAt:980 _luSub:986 _ccDefsFor:990 _luAsiDone:1001 _luBuildFor:1007 luApplyAllRecommendations:1013 _luSpellGainParts:1135 pluralRu:1140 delta:1144 _luResMap:1163 luBuildChoicesScreen:1174 recBadge:1184 luAddRecommendedSpells:1344 luGoToSpellsTab:1372 openLevelDownConfirm:1384 confirmLevelDown:1429 loadDeathSaves:1462 toggleDeathSave:1506 resetDeathSaves:1523 updateHPDisplay:1536 hpToggleRow:1628 hpSetRowOpen:1637 updateHPSummary:1645 updateHPRows:1709 quickHP:1727 setHPAbsolute:1853 addHPHistory:1878 _hpUndoPrepare:1895 _hpUndoConcSnap:1915 _hpUndoConcRestore:1932 undoHPChange:1955 showHPToast:1985 applyCustomHP:2003 saveTempHP:2020 rollHitDieQuick:2034 renderHitDiceIcons:2066 rollDeathSave:2080 _luSlotPart:2111 _luPactPart:2114

**app-inventory.js** (2577 строк, 145 функций)  
filterInventory:6 _isBackpackOff:26 _isItemActive:29 toggleBackpackOff:34 rdInvStatus:46 getSlotsTotal:59 calcUsedSlots:69 updateSlotsDisplay:85 renderPouches:130 renderInventory:151 toggleInvItem:283 editItemDirect:288 deleteItemDirect:289 updateInventoryWeight:310 countAttuned:345 _hasAttunable:355 toggleAttuned:362 updateAttuneCount:385 adjustItemCharges:396 openItemModal:412 closeItemModal:489 syncItemArmorFields:494 syncWornArmor:506 submitItem:535 itemEffectsClean:621 itemEffectsLabel:641 _itemEffectRowHtml:650 itemEffectsRender:663 itemEffectAddRow:667 _itemEffectSync:671 itemEffectsRead:675 itemEffectsRefresh:683 openMagicCatalog:698 closeMagicCatalog:715 _magicCatalogAll:721 renderMagicCatalog:725 fillFromMagicItem:759 openGearCatalog:813 closeGearCatalog:829 renderGearPacks:834 renderGearCatalog:844 fillFromGearItem:872 addPackToInventory:895 rollTrinket:917 _weaponPresets2024:953 _weaponMasteryGrant:974 getWeaponMasteryLimit:999 weaponMasteryPending:1003 canMasterWeapon:1008 getWeaponMasteryProp:1017 isWeaponMastered:1024 toggleWeaponMastery:1027 toggleWeaponThrown:1046 _weaponCatalog:1054 renderWeaponPresets:1073 filterWeaponPresets:1140 toggleWeaponFilter:1144 fillWeaponPreset:1151 _resetWeaponForm:1169 openWeaponModal:1191 closeWeaponModal:1201 editWeapon:1209 deleteCustomWeapon:1240 _weaponPresetByName:1266 checkWeaponProficiency:1273 submitWeapon:1301 weaponRowTap:1401 renderWeapons:1415 isLightWeapon:1521 toggleTWFStyle:1526 rollTWFAttack:1534 _weaponDamageRoll:1582 _weaponDmgCaption:1604 _weaponFxTag:1613 rollTWFDamage:1618 _unarmedStrike:1633 _weaponAt:1638 rollWeaponAttack:1642 _attackBonusTail:1704 rollWeaponDamage:1708 _canDivineSmite:1741 openDivineSmite:1745 _divineSmite:1769 rollDivineStrike:1803 removeWeapon:1821 _invDndInit:1855 _invClearIndicators:1884 _invSetIndicator:1893 _invCleanup:1898 _invCancelDrag:1905 _invMoveItem:1913 _invCommitDrop:1930 invDragStart:1951 invDragOver:1961 invDragLeave:1978 invDrop:1982 invDragEnd:1988 invTouchStart:1995 invTouchMove:2011 invTouchEnd:2043 quickSlotsClean:2065 quickSlotIconValid:2082 quickSlotAutoIcon:2088 _qsList:2107 _qsFindItem:2111 _qsFindSpell:2121 _qsResolve:2126 _qsItemQid:2129 _qsQty:2133 _qsConsumable:2137 quickSlotIndex:2143 quickSlotAdd:2149 quickSlotRemove:2159 quickSlotPrune:2166 _qsBusy:2173 quickSlotConsume:2179 _qsHealFormula:2190 quickSlotUse:2196 quickSlotToggle:2222 _qsBtnHtml:2256 quickSlotIconPickFor:2263 quickSlotIconPick:2270 quickSlotIconClose:2307 quickSlotIconSet:2312 quickSlotIconUpload:2325 quickSlotIconEncode:2341 quickDockEdit:2360 quickDockCancel:2361 quickDockHint:2362 quickDockRemoveAt:2366 quickDockReplaceAt:2374 _qsRefreshCards:2385 renderQuickDock:2390 _rdNorm:2443 _rdMatch:2444 _rdFindRows:2449 byPrefix:2454 rdFindRender:2498 rdFindFocus:2510 rdFindBlur:2520 rdFindKey:2526 _rdReveal:2534 rdFindPick:2539 rdExchPreview:2555 rdExchange:2570

**app-io.js** (1853 строк, 110 функций)  
_buildExportPayload:9 exportData:25 _isValidImportedChar:38 _importNum:48 _sanitizeImportedChar:49 _sanitizeHpEntry:106 _normalizeImportedSpell:115 _isValidImportedSpell:126 _collectCharUserSpells:130 _ingestImportedUserSpells:148 _spellBaseById:194 _unpackSpell:202 _countUnresolvedSpells:224 _unresolvedNote:232 _importTooNew:237 _packSpell:246 _packCharForExport:257 _unpackCharSpells:264 _buildCharEnvelope:270 _buildCharsEnvelope:287 _charExportFileName:313 _downloadText:316 _shareableFile:327 shareOneCharacter:338 copyCharToClipboard:355 pasteCharFromClipboard:368 _extractCharsFromImport:386 _applyFullRestore:398 _warnEditionMix:447 run:448 importData:463 importOneCharacter:523 _importOneCharText:540 _consumeLaunchFiles:623 _importLaunchText:656 exportSpells:663 importSpells:672 exportSessionLog:745 _packStr:771 _packSlug:772 customWeaponsClean:776 packItemsClean:800 packSkillsClean:823 packItemFromInv:839 _packNameList:846 _normalizePack:856 _packsClean:891 _packChars:900 packsUsage:902 _packSummary:913 _packVersionCmp:925 loadPacks:933 savePacks:950 importPackText:967 _importPackParsed:972 _packsSync:1008 packByCode:1019 packBookCodes:1026 _packLabelName:1032 _edWithPacks:1036 packWeapons:1065 packItems:1088 _packSpellSuffix:1113 _packIdHash:1114 _packSpellsAll:1119 packSpells:1146 charCustomSkillRows:1154 setCustomSkill:1183 packProfNames:1195 _packStrList:1213 _packStatMap:1217 _packStrMap:1226 packBuildClean:1237 _packBuildsAll:1286 packBuilds:1305 packBuildById:1308 charBuildDraft:1314 packBuildPlanText:1351 packBuildPlanParse:1356 packAddBuild:1371 exportPack:1387 _b64urlFromBytes:1401 _bytesFromB64url:1406 _packStreamBytes:1412 packLinkEncode:1416 packLinkDecode:1422 packLinkUrl:1435 _consumeLaunchPack:1439 packEdit:1454 _packUpsert:1468 packAddEntry:1472 packName:1481 createPack:1485 deletePack:1498 packTargetFill:1517 charHomebrew:1530 extractCharHomebrew:1551 _charSubclassNames:1573 _charRenameSubclass:1581 _packWeaponFor:1586 _packItemFor:1589 _packItemSync:1594 _charPackUse:1612 _charPacksClean:1664 _charPacksStamp:1676 _charPackParts:1687 _mergePackParts:1697 _syncPackCopies:1717 _importCharPackParts:1771 _packFixSubclassNames:1839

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

**app-progress.js** (1079 строк, 65 функций)  
_pgArg:19 _pgClassList:24 _pgDisc:42 _pgStatic:54 _pgAttn:60 _pgFeat:65 _pgActRow:72 _pgHeadInner:77 _pgHead:90 _pgAboutRow:96 _pgProfRow:111 _pgAsiRow:129 _pgXpRow:152 _pgSlotRows:165 _pgAttention:206 _pgGrownLast:253 _pgClassRow:266 _pgClasses:310 _pgNext:326 _pgClassWord:380 _pgAvailableClasses:389 _pgActions:402 _pgBuild:420 openProgressTab:433 openProgress:443 pgTabActive:454 pgRefresh:461 pgSetSubclass:469 pgFocusSubclass:484 pgLevelUp:501 pgLevelDown:506 pgAfterLevelModal:512 pgAddClass:523 renderClassDev:537 _pgSheetAboutRow:556 _pgSubclassRows:574 syncClassFieldUI:600 _pgOwnSubclasses:646 pgEditSubclass:656 _subclassRecord:661 _subclassUnlock:666 _subclassClasses:671 _subclassPicked:677 _subclassRepick:682 subclassFormClassChanged:691 subclassAddFeature:697 subclassRemoveFeature:716 openSubclassForm:721 closeSubclassForm:748 _subclassFormDone:753 submitSubclassForm:761 deleteSubclassForm:803 openFeatureInfo:824 _fiRuleNotes:868 _mlTotal:906 _mlMissing:911 openMcLayout:917 mlSetClass:929 mlLevel:937 mlSetSub:946 mlAdd:951 mlRemove:957 _mlRender:963 _mlPruneAsi:1028 mlApply:1039

**app-settings.js** (1178 строк, 108 функций)  
_getTheme:8 _isEffectiveLight:15 _resolveTheme:22 _applyTheme:27 setTheme:40 _syncThemeButtons:46 _getAccent:57 _applyAccent:64 setAccent:71 _syncAccentButtons:82 _getAutoAccent:113 _accentForClass:125 _applyClassAccent:128 _refreshAccent:131 setAutoAccent:139 _syncAutoAccentToggle:144 getEdition:160 setEdition:168 _syncEditionButtons:177 _getStatsLayout:194 _applyStatsLayout:201 _statsInCards:208 _statsRowTarget:212 _placeStatRows:230 setStatsLayout:253 _syncStatsLayoutButtons:260 _getSheetLock:274 setSheetLock:278 _syncSheetLockButtons:283 _wakeLockSupported:294 _getWakeLockOn:295 _applyWakeLock:299 setWakeLock:314 _syncWakeLockButtons:319 _getHeaderAutohideOn:329 setHeaderAutohide:332 _syncHeaderAutohideButtons:337 _getTrackXpOn:345 _applyTrackXp:348 setTrackXp:351 _syncTrackXpButtons:356 _getAttackDamageOn:377 setAttackDamage:380 _syncAttackDamageButtons:384 isEditionSplit:393 setEditionSplit:396 _syncEditionSplitButtons:401 openBooksScreen:411 _bookRowHtml:415 _renderBooksScreen:425 setBookOn:457 setBooksPreset:463 _afterBooksChange:472 _syncBooksSummary:484 openHomebrewScreen:496 _hbCurrentChar:501 _renderHomebrewScreen:504 _hbSkillFormHtml:565 hbSkillToggle:585 hbSkillSave:591 _hbBuildFormHtml:611 hbBuildOpen:635 hbBuildClose:645 hbBuildSave:649 hbToggleNew:677 hbCreatePack:683 hbSetPackOn:692 hbDeletePack:696 hbPackLink:702 hbImportPack:731 hbImportPackFile:735 hbExtract:743 _getStatsCollapsed:762 _applyStatsCollapsed:765 toggleStatsCollapsed:770 _getStoredDensity:784 _getDefaultDensity:792 _getDensity:799 _applyDensity:802 setDensity:806 _syncDensityButtons:812 _onViewportDensityChange:820 _getFontScale:838 _applyFontScale:845 setFontScale:856 _syncFontScaleUi:867 _getGlassAlpha:882 _getGlassBlur:889 _applyGlassAlpha:896 _applyGlassBlur:897 setGlassAlpha:898 setGlassBlur:908 _syncGlassUi:917 _getSpaceMode:966 _applySpaceBg:973 setSpaceMode:988 _syncSpaceButtons:994 _spaceOnScroll:1013 _applyDymkaIcons:1041 _initAppLinks:1054 openSupportLink:1086 _isStandalone:1098 _isIos:1104 _installMode:1108 _syncInstallUi:1113 installApp:1126 openSettingsModal:1150 closeSettingsModal:1165

**app-sheet2.js** (584 строк, 27 функций)  
esc:15 fm:20 abName:21 listText:22 ensureNodes:30 render:83 build:104 hpBlock:250 restBlock:277 atkRow:285 weaponsBlock:296 diceBlock:308 slotsBlock:318 condBlock:334 buildBattle:340 buildRail:344 buildPersona:349 buildSpellHead:360 classFeatures:374 classResources:423 rollsHtml:458 closePop:479 outside:487 onKey:488 openPop:489 poolFormula:545 schedule:569

**app-spells.js** (2361 строк, 117 функций)  
toggleSpellStatRow:9 toggleEmptySlotLevels:20 renderSpellSlots:27 rdSlotStripToggle:108 rdSlotMax:112 renderRdSlotStrip:130 togglePactSlot:165 adjustPactSlots:176 syncSpellSlotsFromClass:188 updateSpellSlots:197 toggleSpellSlot:208 adjustSpellSlots:219 restoreAllSlots:230 setSpellVersion:241 _syncSpellVersionLock:252 setSpellClass:261 _charIsThirdCaster:270 _charSpellClassKey:276 _charMaxCastableLevel:287 _defaultSpellVersion:295 toggleSpellOnlyAdded:301 _renderSpellOnlyAdded:305 _spellPrepRoom:317 _spellPrepPending:323 _renderSpellPrepAll:329 prepareAllSpells:336 openSpellSearch:353 markCharOwnClassFilter:380 closeSpellSearch:409 _featPickCtx:420 featAddFixedSpells:435 openFeatSpellPicker:461 _featPickProgressText:478 _renderFeatPickBar:484 featPickSetClass:505 _featPickCandidates:513 _renderFeatPickList:523 addFeatSpell:554 removeFeatSpell:574 _parseSpellClassList:597 _syncNewSpellClassChips:601 toggleNewSpellClass:608 _fillNewSpellDamageTypes:633 _toggleHidden:640 updateNewSpellMechFields:648 _hbFormulaCheck:663 _collectHbEffect:672 _spellIdArg:710 _findHomebrewSpell:716 openAddSpellForm:724 _syncCustomSpellAcrossChars:806 _purgeCustomSpellFromChars:824 deleteCustomSpell:843 _deleteCustomSpellConfirmed:852 closeAddSpellForm:866 submitNewSpell:870 renderSpellSearch:972 spellCompRu:1056 addSpell:1061 removeSpell:1097 toggleSpellCard:1111 renderMySpells:1116 _spellActiveBadgeText:1264 _spellActiveBadgeHtml:1268 updateSpellActiveBadges:1271 _prepEntries:1294 _spellPrepEntry:1312 _prepLimit:1317 calcMaxPrepared:1333 _known2014:1340 calcMaxKnownSpells:1355 _knownSpellCount:1361 calcMaxCantrips:1371 isPrepClass:1380 _subclassSpellNames:1386 syncSubclassSpells:1419 spellNeedsPrep:1446 _preparedCount:1462 openSpellCardsMenu:1470 isSpellPrepared:1485 toggleSpellPrepared:1495 renderPrepCounter:1521 _castableSlotOptions:1574 _wizardPick:1599 _spellMasteryFree:1602 _signatureResId:1607 _arcanumResId:1614 castSpell:1624 _castSpellWithSlot:1645 _finishCast:1693 applyCastEffects:1743 _applyCastForm:1780 openCastVariantChooser:1793 pickCastVariant:1832 closeCastVariantChooser:1842 _applyCastSummon:1855 _nextCastInstanceId:1889 _replaceCastInstance:1897 _ensureCastInstance:1927 _applyCastDamage:1947 _rollCastDamage:1974 _startCastRepeat:2044 castRepeatDamage:2058 _applyCastDebuff:2083 castSpellAttackMod:2124 castStatMod:2132 _agonizingBonus:2154 _applyCastHeal:2173 _castHealApply:2197 _applyCastTempHp:2203 applyCastTempHp:2220 _applyCastHpMaxBonus:2234 openCastChooser:2254 closeCastChooser:2275 canCastAsRitual:2288 castRitual:2310 cancelRitual:2349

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

**version.js** (233 строк)  
APP_VERSION:9 APP_VERSION_DATE:10 APP_CHANGELOG_RECENT:12

**data.js** (3891 строк)  
_ASI:7 _FEAT:8 SCHEMA_VERSION:29 DAMAGE_TYPES:32 DEFAULT_CHARACTER:39 FAMILIAR_FORMS:130 SAVES_DATA:152 CONDITIONS:161 EFFECTS_DATA:184 CLASS_FEATURES:239 SPELL_PREP_CLASSES:510 CANTRIPS_KNOWN_2014:519 SPELLS_KNOWN_2014:530 SPELL_SLOTS_BY_LEVEL:539 CLASS_HIT_DICE:623 SUBCLASSES:630 SOURCE_LABELS:651 SUBCLASS_SOURCE:678 SUBCLASS_CREDIT:738 BOOK_CODES:757 _booksOffCache:760 CLASS_SOURCE:822 SUBCLASS_LEVEL:838 SUBCLASS_FEATURES:855 WEAPON_PRESETS:1678 ITEM_ICONS:1722 CATEGORY_NAMES:1723 GEAR_PACKS:1732 RACE_DATA:1827 BACKGROUND_SKILLS:2444 BACKGROUND_ALIASES:2523 DEITY_ALIGN_LABELS:2536 DEITIES_DATA:2541 LANGUAGE_CATALOG:2609 RACE_LANGUAGES:2646 CLASS_LANGUAGES:2748 TOOL_CATALOG:2754 RACE_TOOLS:2810 CLASS_TOOLS:2822 SUBCLASS_LANGUAGES:2831 SUBCLASS_TOOLS:2854 RACE_ARMOR:2883 RACE_WEAPONS_SPECIFIC:2889 CLASS_WEAPONS_SPECIFIC:2905 RACE_NAME_POOLS:2918 RACE_NAME_GROUP:2960 SUBCLASS_ARMOR:2975 ARMOR_PRESETS:3011 skills:3028 ABILITY_INFO:3041 CLASS_SKILL_OPTIONS:3081 CLASS_SKILL_COUNT:3097 CLASS_SKILL_MC_COUNT:3098 CLASS_ARMOR_PROFS:3101 CLASS_RESOURCES:3122 ASI_LEVELS:3310 XP_THRESHOLDS:3318 APP_TELEGRAM_URL:3329 APP_BOOSTY_URL:3330 FEATS_DATA:3351 CASTER_TYPE:3677 THIRD_CASTER_SUBCLASSES:3687 THIRD_CASTER_SLOTS:3694 MULTICLASS_SPELL_SLOTS:3705 MULTICLASS_PREREQUISITES:3730 MULTICLASS_PROFICIENCIES:3749 EDITION_DATA:3779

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

