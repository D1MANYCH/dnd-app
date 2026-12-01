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
| 3934–4086 | INVENTORY — ITEM CARDS |
| 4087–4402 | COINS — BIG NUMBER CARD GRID |
| 4403–4704 | MODALS |
| 4705–4713 | DICE |
| 4714–5212 | v3.18: DICE MODAL — новый UX (header tools + 2-col body + popovers) |
| 5213–5944 | OTHER STYLES |
| 5945–6015 | HP DISPLAY BLOCK |
| 6016–6040 | MOBILE OPTIMIZATION |
| 6041–6175 | LEVEL UP (STYLE-8M-3: экран, а не модалка) |
| 6176–6214 | HP TOAST (snackbar) |
| 6215–6248 | HP HISTORY (STYLE-8M-4: экран, а не модалка) |
| 6249–6305 | Confirm Modal |
| 6306–6683 | ⚔️ ОТРЯД & БОЙ |
| 6684–6915 | RACIAL BONUS BAR |
| 6916–7064 | COMPACT STATS GRID |
| 7065–7316 | UI6-4: ЛИСТ ХАРАКТЕРИСТИК — режимы «2024» / «Классический». |
| 7317–7369 | Режим «Классический»: регион эмулирует сетку 6/3, карточки — |
| 7370–7417 | UI-fix: телефон (≤767px) + вид 2024 — компактные карточки в 2 колонки. |
| 7418–7520 | COMPACT SKILLS |
| 7521–7563 | UI5-5: МОБИЛЬНЫЕ ТАЧ-ТАРГЕТЫ (≥44px) |
| 7564–7635 | ACCORDION |
| 7636–7642 | CLASS RESOURCES |
| 7643–7739 | ASI MODAL |
| 7740–7907 | APP VERSION |
| 7908–7917 | COMPANIONS |
| 7918–7967 | FEATS LIST IN ASI |
| 7968–8214 | PROFILES TABS (Чейнджлог) |
| 8215–8290 | TAKEN FEATS |
| 8291–8483 | SW UPDATE MODAL |
| 8484–8535 | УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ |
| 8536–8703 | INVENTORY SLOTS SYSTEM |
| 8704–8908 | HELP / ONBOARDING (HELP-1) — табовый help-центр. |
| 8909–9121 | HELP-3 — Приветствие первого запуска (#welcome-modal) |
| 9122–9277 | HELP-4 — Движок интерактивного тура (подсветка). |
| 9278–9347 | 3D DICE CUBE |
| 9348–9690 | FEAT-LOG: панель журнала сессии (выезжает справа) |
| 9691–9764 | DESKTOP LAYOUT — centered max-width |
| 9765–9788 | INSPIRATION |
| 9789–9828 | CONCENTRATION |
| 9829–10346 | WEAPON CARDS WITH ROLL BUTTONS |
| 10347–10441 | ПОПАП РЕЖИМА БРОСКА (Преимущество / Помеха) |
| 10442–10502 | СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ |
| 10503–10524 | БОЙ ДВУМЯ ОРУЖИЯМИ (Two-Weapon Fighting) |
| 10525–10637 | КЛАССОВЫЕ ВЫБОРЫ — карточки в asi-container |
| 10638–10665 | R6: Ассеты (декор) |
| 10666–11535 | 📝 Вкладка «Записи по персонажу» — фаза N2 |
| 11536–11619 | STYLE-4b: кнопки, которым ширину давал элементный button{width:100%}. |
| 11620–11628 | BUGFIX-6: мобильная вёрстка (≤540px) |
| 11629–11686 | UI-13: доступ к настройкам и усиление back-кнопки |
| 11687–12003 | UI-10. Skeleton-лоадеры + подсветка совпадений поиска |
| 12004–12030 | UI5-6: ПОЛИРОВКА — единый фокус клавиатуры + шевроны аккордеонов |
| 12031–12057 | Светлая тема: цветные акценты, подобранные под тёмный фон и |
| 12058–12140 | Дымка v5: чипы состояний, мини-индикаторы, SVG-иконки |
| 12141–13142 | STYLE-5: одна поверхность для всех карточек-контейнеров. |
| 13143–13198 | MOTION: переходы между экранами и под-меню встречающего экрана. |
| 13199–13294 | STYLE-8a2 · «Лист»: блок характеристик — реестр |
| 13295–13626 | DISC-1 · Ромб раскрытия |
| 13627–14161 | STYLE-8a2 · остальной «Лист» в языке встречающего экрана |
| 14162–14273 | LVL-2 · Экран «Развитие» (#screen-progress) |
| 14274–14418 | LVL-3 · Раздел «Класс и развитие» на листе и дубль ресурсов в «Бою» |
| 14419–14619 | STYLE-8b3: список «Мои заклинания» — рецепт «Сумки» + чип действия |
| 14620–14628 | STYLE-8b3-fix: срезанный ромб |
| 14629–14896 | STYLE-8b3b: два оставшихся блока «Магии» |
| 14897–15357 | STYLE-8d2 · Вкладка «Бой» в языке встречающего экрана |
| 15358–15392 | STYLE-8M-3: ОКНА-ЭКРАНЫ, ДОЗАХОД — «Повышение уровня», «Отдых», |
| 15393–17111 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |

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
#new-spell-mech-mod-row:3163-3173 #subclass-modal:3174-3184 #subclass-target-row:3185-3186 #subclass-features:3187-3195 #item-modal:3196-3240 #item-armor-fields:3241-3266 #coin-exchange-modal:3267-3305 #exch-preview:3306-3312  
#screen-magiccatalog:3313-3340 #magic-catalog-count:3341-3341 #magic-catalog-list:3342-3345 #screen-gearcatalog:3346-3350 #gear-packs-list:3351-3364 #gear-catalog-count:3365-3365 #gear-catalog-list:3366-3370 #weapon-modal:3371-3374  
#weapon-picker-section:3375-3377 #weapon-filter-chips:3378-3387 #weapon-presets-list:3388-3388 #weapon-pick-bar:3389-3446 #new-weapon-target-row:3447-3453 #rd-quick-dock:3454-3454 #character-tabs:3455-3473 #quick-roll-strip:3474-3479  
#qrs-list:3480-3490 #active-effects-panel:3491-3495 #aef-list:3496-3502 #hp-toast-container:3503-3505 #add-companion-modal:3506-3522 #companion-familiar-row:3523-3543 #mob-sheet:3544-3547 #mob-sheet-list:3548-3551  
#confirm-modal:3552-3565 #avatar-modal:3566-3569 #avatar-modal-preview:3570-3597 #screen-builds:3598-3625 #bp-list:3626-3630 #screen-buildguide:3631-3633 #bg-body:3634-3638 #screen-buildplan:3639-3641  
#bp-plan-body:3642-3646 #screen-abilityinfo:3647-3649 #ai-body:3650-3654 #screen-abilgen:3655-3657 #ag-body:3658-3662 #screen-books:3663-3665 #books-body:3666-3670 #screen-homebrew:3671-3673  
#homebrew-body:3674-3678 #screen-mclayout:3679-3681 #ml-body:3682-3686 #screen-featureinfo:3687-3689 #fi-body:3690-3694 #screen-creator:3695-3697 #cr-progress:3698-3698 #cr-body:3699-3709  
#app-log-panel:3710-3729 #app-log-list:3730-3918 #notes-entry-modal:3919-3967  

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

**app-inventory.js** (2469 строк, 136 функций)  
filterInventory:6 _isBackpackOff:26 _isItemActive:29 toggleBackpackOff:34 rdInvStatus:46 getSlotsTotal:59 calcUsedSlots:69 updateSlotsDisplay:85 renderPouches:130 renderInventory:151 toggleInvItem:279 editItemDirect:284 deleteItemDirect:285 updateInventoryWeight:305 countAttuned:340 _hasAttunable:350 toggleAttuned:357 updateAttuneCount:379 adjustItemCharges:390 openItemModal:406 closeItemModal:480 syncItemArmorFields:485 syncWornArmor:497 submitItem:526 openMagicCatalog:598 closeMagicCatalog:615 renderMagicCatalog:620 fillFromMagicItem:652 openGearCatalog:705 closeGearCatalog:721 renderGearPacks:726 renderGearCatalog:736 fillFromGearItem:764 addPackToInventory:787 rollTrinket:809 _weaponPresets2024:845 _weaponMasteryGrant:866 getWeaponMasteryLimit:891 weaponMasteryPending:895 canMasterWeapon:900 getWeaponMasteryProp:909 isWeaponMastered:916 toggleWeaponMastery:919 toggleWeaponThrown:938 _weaponCatalog:946 renderWeaponPresets:965 filterWeaponPresets:1032 toggleWeaponFilter:1036 fillWeaponPreset:1043 _resetWeaponForm:1061 openWeaponModal:1083 closeWeaponModal:1093 editWeapon:1101 deleteCustomWeapon:1132 _weaponPresetByName:1158 checkWeaponProficiency:1165 submitWeapon:1193 weaponRowTap:1293 renderWeapons:1307 isLightWeapon:1413 toggleTWFStyle:1418 rollTWFAttack:1426 _weaponDamageRoll:1474 _weaponDmgCaption:1496 _weaponFxTag:1505 rollTWFDamage:1510 _unarmedStrike:1525 _weaponAt:1530 rollWeaponAttack:1534 _attackBonusTail:1596 rollWeaponDamage:1600 _canDivineSmite:1633 openDivineSmite:1637 _divineSmite:1661 rollDivineStrike:1695 removeWeapon:1713 _invDndInit:1747 _invClearIndicators:1776 _invSetIndicator:1785 _invCleanup:1790 _invCancelDrag:1797 _invMoveItem:1805 _invCommitDrop:1822 invDragStart:1843 invDragOver:1853 invDragLeave:1870 invDrop:1874 invDragEnd:1880 invTouchStart:1887 invTouchMove:1903 invTouchEnd:1935 quickSlotsClean:1957 quickSlotIconValid:1974 quickSlotAutoIcon:1980 _qsList:1999 _qsFindItem:2003 _qsFindSpell:2013 _qsResolve:2018 _qsItemQid:2021 _qsQty:2025 _qsConsumable:2029 quickSlotIndex:2035 quickSlotAdd:2041 quickSlotRemove:2051 quickSlotPrune:2058 _qsBusy:2065 quickSlotConsume:2071 _qsHealFormula:2082 quickSlotUse:2088 quickSlotToggle:2114 _qsBtnHtml:2148 quickSlotIconPickFor:2155 quickSlotIconPick:2162 quickSlotIconClose:2199 quickSlotIconSet:2204 quickSlotIconUpload:2217 quickSlotIconEncode:2233 quickDockEdit:2252 quickDockCancel:2253 quickDockHint:2254 quickDockRemoveAt:2258 quickDockReplaceAt:2266 _qsRefreshCards:2277 renderQuickDock:2282 _rdNorm:2335 _rdMatch:2336 _rdFindRows:2341 byPrefix:2346 rdFindRender:2390 rdFindFocus:2402 rdFindBlur:2412 rdFindKey:2418 _rdReveal:2426 rdFindPick:2431 rdExchPreview:2447 rdExchange:2462

**app-io.js** (1610 строк, 95 функций)  
_buildExportPayload:9 exportData:25 _isValidImportedChar:38 _importNum:48 _sanitizeImportedChar:49 _sanitizeHpEntry:106 _normalizeImportedSpell:115 _isValidImportedSpell:126 _collectCharUserSpells:130 _ingestImportedUserSpells:148 _spellBaseById:194 _unpackSpell:202 _countUnresolvedSpells:224 _unresolvedNote:232 _importTooNew:237 _packSpell:246 _packCharForExport:257 _unpackCharSpells:264 _buildCharEnvelope:270 _buildCharsEnvelope:287 _charExportFileName:313 _downloadText:316 _shareableFile:327 shareOneCharacter:338 copyCharToClipboard:355 pasteCharFromClipboard:368 _extractCharsFromImport:386 _applyFullRestore:398 _warnEditionMix:447 run:448 importData:463 importOneCharacter:523 _importOneCharText:540 _consumeLaunchFiles:623 _importLaunchText:656 exportSpells:663 importSpells:672 exportSessionLog:745 _packStr:771 _packSlug:772 customWeaponsClean:776 _packNameList:797 _normalizePack:807 _packsClean:840 _packChars:849 packsUsage:851 _packSummary:862 _packVersionCmp:872 loadPacks:880 savePacks:897 importPackText:914 _importPackParsed:919 _packsSync:955 packByCode:966 packBookCodes:973 _packLabelName:979 _edWithPacks:983 packWeapons:1012 _packSpellSuffix:1037 _packIdHash:1038 _packSpellsAll:1043 packSpells:1070 packProfNames:1076 _packStrList:1094 _packStatMap:1098 _packStrMap:1107 packBuildClean:1118 _packBuildsAll:1167 packBuilds:1186 packBuildById:1189 charBuildDraft:1195 packBuildPlanText:1232 packBuildPlanParse:1237 packAddBuild:1252 exportPack:1268 packEdit:1280 _packUpsert:1294 packAddEntry:1298 packName:1307 createPack:1311 deletePack:1324 packTargetFill:1343 charHomebrew:1354 extractCharHomebrew:1363 _charSubclassNames:1384 _charRenameSubclass:1392 _packWeaponFor:1397 _charPackUse:1401 _charPacksClean:1441 _charPacksStamp:1453 _charPackParts:1464 _mergePackParts:1474 _syncPackCopies:1494 _importCharPackParts:1528 _packFixSubclassNames:1596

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

**app-progress.js** (1080 строк, 65 функций)  
_pgArg:19 _pgClassList:24 _pgDisc:42 _pgStatic:54 _pgAttn:60 _pgFeat:65 _pgActRow:72 _pgHeadInner:77 _pgHead:90 _pgAboutRow:96 _pgProfRow:111 _pgAsiRow:129 _pgXpRow:152 _pgSlotRows:165 _pgAttention:206 _pgGrownLast:253 _pgClassRow:266 _pgClasses:310 _pgNext:326 _pgClassWord:380 _pgAvailableClasses:389 _pgActions:402 _pgBuild:420 openProgressTab:433 openProgress:443 pgTabActive:454 pgRefresh:461 pgSetSubclass:469 pgFocusSubclass:484 pgLevelUp:501 pgLevelDown:506 pgAfterLevelModal:512 pgAddClass:523 renderClassDev:537 _pgSheetAboutRow:556 _pgSubclassRows:574 syncClassFieldUI:600 _pgOwnSubclasses:646 pgEditSubclass:656 _subclassRecord:661 _subclassUnlock:666 _subclassClasses:671 _subclassPicked:677 _subclassRepick:682 subclassFormClassChanged:691 subclassAddFeature:697 subclassRemoveFeature:716 openSubclassForm:721 closeSubclassForm:748 _subclassFormDone:753 submitSubclassForm:761 deleteSubclassForm:803 openFeatureInfo:824 _fiRuleNotes:868 _mlTotal:907 _mlMissing:912 openMcLayout:918 mlSetClass:930 mlLevel:938 mlSetSub:947 mlAdd:952 mlRemove:958 _mlRender:964 _mlPruneAsi:1029 mlApply:1040

**app-settings.js** (1090 строк, 104 функций)  
_getTheme:8 _isEffectiveLight:15 _resolveTheme:22 _applyTheme:27 setTheme:40 _syncThemeButtons:46 _getAccent:57 _applyAccent:64 setAccent:71 _syncAccentButtons:82 _getAutoAccent:113 _accentForClass:125 _applyClassAccent:128 _refreshAccent:131 setAutoAccent:139 _syncAutoAccentToggle:144 getEdition:160 setEdition:168 _syncEditionButtons:177 _getStatsLayout:194 _applyStatsLayout:201 _statsInCards:208 _statsRowTarget:212 _placeStatRows:230 setStatsLayout:246 _syncStatsLayoutButtons:253 _getSheetLock:267 setSheetLock:271 _syncSheetLockButtons:276 _wakeLockSupported:287 _getWakeLockOn:288 _applyWakeLock:292 setWakeLock:307 _syncWakeLockButtons:312 _getHeaderAutohideOn:322 setHeaderAutohide:325 _syncHeaderAutohideButtons:330 _getTrackXpOn:338 _applyTrackXp:341 setTrackXp:344 _syncTrackXpButtons:349 _getAttackDamageOn:370 setAttackDamage:373 _syncAttackDamageButtons:377 isEditionSplit:386 setEditionSplit:389 _syncEditionSplitButtons:394 openBooksScreen:404 _bookRowHtml:408 _renderBooksScreen:418 setBookOn:450 setBooksPreset:456 _afterBooksChange:465 _syncBooksSummary:477 openHomebrewScreen:489 _hbCurrentChar:494 _renderHomebrewScreen:497 _hbBuildFormHtml:553 hbBuildOpen:577 hbBuildClose:587 hbBuildSave:591 hbToggleNew:619 hbCreatePack:625 hbSetPackOn:634 hbDeletePack:638 hbImportPack:643 hbImportPackFile:647 hbExtract:655 _getStatsCollapsed:674 _applyStatsCollapsed:677 toggleStatsCollapsed:682 _getStoredDensity:696 _getDefaultDensity:704 _getDensity:711 _applyDensity:714 setDensity:718 _syncDensityButtons:724 _onViewportDensityChange:732 _getFontScale:750 _applyFontScale:757 setFontScale:768 _syncFontScaleUi:779 _getGlassAlpha:794 _getGlassBlur:801 _applyGlassAlpha:808 _applyGlassBlur:809 setGlassAlpha:810 setGlassBlur:820 _syncGlassUi:829 _getSpaceMode:878 _applySpaceBg:885 setSpaceMode:900 _syncSpaceButtons:906 _spaceOnScroll:925 _applyDymkaIcons:953 _initAppLinks:966 openSupportLink:998 _isStandalone:1010 _isIos:1016 _installMode:1020 _syncInstallUi:1025 installApp:1038 openSettingsModal:1062 closeSettingsModal:1077

**app-sheet2.js** (573 строк, 27 функций)  
esc:15 fm:20 abName:21 listText:22 ensureNodes:30 render:83 build:104 hpBlock:239 restBlock:266 atkRow:274 weaponsBlock:285 diceBlock:297 slotsBlock:307 condBlock:323 buildBattle:329 buildRail:333 buildPersona:338 buildSpellHead:349 classFeatures:363 classResources:412 rollsHtml:447 closePop:468 outside:476 onKey:477 openPop:478 poolFormula:534 schedule:558

**app-spells.js** (2362 строк, 117 функций)  
toggleSpellStatRow:9 toggleEmptySlotLevels:20 renderSpellSlots:27 rdSlotStripToggle:108 rdSlotMax:112 renderRdSlotStrip:130 togglePactSlot:165 adjustPactSlots:176 syncSpellSlotsFromClass:188 updateSpellSlots:197 toggleSpellSlot:208 adjustSpellSlots:219 restoreAllSlots:230 setSpellVersion:241 _syncSpellVersionLock:252 setSpellClass:261 _charIsThirdCaster:270 _charSpellClassKey:276 _charMaxCastableLevel:288 _defaultSpellVersion:296 toggleSpellOnlyAdded:302 _renderSpellOnlyAdded:306 _spellPrepRoom:318 _spellPrepPending:324 _renderSpellPrepAll:330 prepareAllSpells:337 openSpellSearch:354 markCharOwnClassFilter:381 closeSpellSearch:410 _featPickCtx:421 featAddFixedSpells:436 openFeatSpellPicker:462 _featPickProgressText:479 _renderFeatPickBar:485 featPickSetClass:506 _featPickCandidates:514 _renderFeatPickList:524 addFeatSpell:555 removeFeatSpell:575 _parseSpellClassList:598 _syncNewSpellClassChips:602 toggleNewSpellClass:609 _fillNewSpellDamageTypes:634 _toggleHidden:641 updateNewSpellMechFields:649 _hbFormulaCheck:664 _collectHbEffect:673 _spellIdArg:711 _findHomebrewSpell:717 openAddSpellForm:725 _syncCustomSpellAcrossChars:807 _purgeCustomSpellFromChars:825 deleteCustomSpell:844 _deleteCustomSpellConfirmed:853 closeAddSpellForm:867 submitNewSpell:871 renderSpellSearch:973 spellCompRu:1057 addSpell:1062 removeSpell:1098 toggleSpellCard:1112 renderMySpells:1117 _spellActiveBadgeText:1265 _spellActiveBadgeHtml:1269 updateSpellActiveBadges:1272 _prepEntries:1295 _spellPrepEntry:1313 _prepLimit:1318 calcMaxPrepared:1334 _known2014:1341 calcMaxKnownSpells:1356 _knownSpellCount:1362 calcMaxCantrips:1372 isPrepClass:1381 _subclassSpellNames:1387 syncSubclassSpells:1420 spellNeedsPrep:1447 _preparedCount:1463 openSpellCardsMenu:1471 isSpellPrepared:1486 toggleSpellPrepared:1496 renderPrepCounter:1522 _castableSlotOptions:1575 _wizardPick:1600 _spellMasteryFree:1603 _signatureResId:1608 _arcanumResId:1615 castSpell:1625 _castSpellWithSlot:1646 _finishCast:1694 applyCastEffects:1744 _applyCastForm:1781 openCastVariantChooser:1794 pickCastVariant:1833 closeCastVariantChooser:1843 _applyCastSummon:1856 _nextCastInstanceId:1890 _replaceCastInstance:1898 _ensureCastInstance:1928 _applyCastDamage:1948 _rollCastDamage:1975 _startCastRepeat:2045 castRepeatDamage:2059 _applyCastDebuff:2084 castSpellAttackMod:2125 castStatMod:2133 _agonizingBonus:2155 _applyCastHeal:2174 _castHealApply:2198 _applyCastTempHp:2204 applyCastTempHp:2221 _applyCastHpMaxBonus:2235 openCastChooser:2255 closeCastChooser:2276 canCastAsRitual:2289 castRitual:2311 cancelRitual:2350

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

**version.js** (217 строк)  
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

