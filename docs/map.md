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
| 670–1042 | STYLE-8M-2: СТРАНИЦА-ЭКРАН. |
| 1043–1048 | R2. Базовые компоненты |
| 1049–1176 | UI-2. Кнопки v3 + анимации (общая секция, обе темы) |
| 1177–1322 | UI-3. Desktop/tablet layout (≥1024px) |
| 1323–1509 | UI5-4: ПК — многоколоночная раскладка листа |
| 1510–1592 | /R2 |
| 1593–1760 | ЗАКРЕПЛЁННАЯ ПАНЕЛЬ СТАТУСА (R5: компактная одна строка) |
| 1761–1983 | HEADER (R5: back + name + hamburger) |
| 1984–2046 | КД АВТО-РАСЧЁТ |
| 2047–2110 | ФИЛЬТР-БАР (состояния и эффекты) |
| 2111–2173 | ВРЕМЕННЫЕ ЭФФЕКТЫ |
| 2174–2328 | УСЛОВИЯ |
| 2329–2470 | СПАСБРОСКИ |
| 2471–2598 | CLASS FEATURES |
| 2599–2638 | УБИРАЕМ СТРЕЛКИ |
| 2639–2745 | TAB NAV — 5 tabs + centered FAB dice |
| 2746–2854 | UX-5: лента последних бросков вне модалки |
| 2855–2991 | Плавающий чип активных эффектов заклинаний (char.activeSpellEffects). |
| 2992–3011 | HAMBURGER BUTTON |
| 3012–3054 | SIDE DRAWER |
| 3055–3451 | STYLE-8L: сайдбар в языке встречающего экрана |
| 3452–3499 | MENU-8/9: встречающий экран во всё окно. |
| 3500–3592 | MENU-2: плашка последнего героя. |
| 3593–3769 | MENU-3: меню приключения. |
| 3770–3839 | MENU-11: адаптив встречающего экрана, доступность, спокойное движение. |
| 3840–3840 | INVENTORY |
| 3841–3871 | INVENTORY — WEIGHT BAR |
| 3872–3894 | INVENTORY — BACKPACK HEADER |
| 3895–3935 | INVENTORY — FILTERS |
| 3936–4094 | INVENTORY — ITEM CARDS |
| 4095–4410 | COINS — BIG NUMBER CARD GRID |
| 4411–4712 | MODALS |
| 4713–4721 | DICE |
| 4722–5220 | v3.18: DICE MODAL — новый UX (header tools + 2-col body + popovers) |
| 5221–5952 | OTHER STYLES |
| 5953–6023 | HP DISPLAY BLOCK |
| 6024–6048 | MOBILE OPTIMIZATION |
| 6049–6183 | LEVEL UP (STYLE-8M-3: экран, а не модалка) |
| 6184–6222 | HP TOAST (snackbar) |
| 6223–6256 | HP HISTORY (STYLE-8M-4: экран, а не модалка) |
| 6257–6313 | Confirm Modal |
| 6314–6691 | ⚔️ ОТРЯД & БОЙ |
| 6692–6923 | RACIAL BONUS BAR |
| 6924–7072 | COMPACT STATS GRID |
| 7073–7324 | UI6-4: ЛИСТ ХАРАКТЕРИСТИК — режимы «2024» / «Классический». |
| 7325–7377 | Режим «Классический»: регион эмулирует сетку 6/3, карточки — |
| 7378–7425 | UI-fix: телефон (≤767px) + вид 2024 — компактные карточки в 2 колонки. |
| 7426–7530 | COMPACT SKILLS |
| 7531–7573 | UI5-5: МОБИЛЬНЫЕ ТАЧ-ТАРГЕТЫ (≥44px) |
| 7574–7645 | ACCORDION |
| 7646–7652 | CLASS RESOURCES |
| 7653–7749 | ASI MODAL |
| 7750–7917 | APP VERSION |
| 7918–7927 | COMPANIONS |
| 7928–7977 | FEATS LIST IN ASI |
| 7978–8224 | PROFILES TABS (Чейнджлог) |
| 8225–8300 | TAKEN FEATS |
| 8301–8493 | SW UPDATE MODAL |
| 8494–8545 | УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ |
| 8546–8713 | INVENTORY SLOTS SYSTEM |
| 8714–8918 | HELP / ONBOARDING (HELP-1) — табовый help-центр. |
| 8919–9131 | HELP-3 — Приветствие первого запуска (#welcome-modal) |
| 9132–9287 | HELP-4 — Движок интерактивного тура (подсветка). |
| 9288–9357 | 3D DICE CUBE |
| 9358–9700 | FEAT-LOG: панель журнала сессии (выезжает справа) |
| 9701–9774 | DESKTOP LAYOUT — centered max-width |
| 9775–9798 | INSPIRATION |
| 9799–9838 | CONCENTRATION |
| 9839–10356 | WEAPON CARDS WITH ROLL BUTTONS |
| 10357–10451 | ПОПАП РЕЖИМА БРОСКА (Преимущество / Помеха) |
| 10452–10512 | СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ |
| 10513–10534 | БОЙ ДВУМЯ ОРУЖИЯМИ (Two-Weapon Fighting) |
| 10535–10647 | КЛАССОВЫЕ ВЫБОРЫ — карточки в asi-container |
| 10648–10675 | R6: Ассеты (декор) |
| 10676–11545 | 📝 Вкладка «Записи по персонажу» — фаза N2 |
| 11546–11629 | STYLE-4b: кнопки, которым ширину давал элементный button{width:100%}. |
| 11630–11638 | BUGFIX-6: мобильная вёрстка (≤540px) |
| 11639–11696 | UI-13: доступ к настройкам и усиление back-кнопки |
| 11697–12013 | UI-10. Skeleton-лоадеры + подсветка совпадений поиска |
| 12014–12040 | UI5-6: ПОЛИРОВКА — единый фокус клавиатуры + шевроны аккордеонов |
| 12041–12067 | Светлая тема: цветные акценты, подобранные под тёмный фон и |
| 12068–12150 | Дымка v5: чипы состояний, мини-индикаторы, SVG-иконки |
| 12151–13152 | STYLE-5: одна поверхность для всех карточек-контейнеров. |
| 13153–13208 | MOTION: переходы между экранами и под-меню встречающего экрана. |
| 13209–13304 | STYLE-8a2 · «Лист»: блок характеристик — реестр |
| 13305–13636 | DISC-1 · Ромб раскрытия |
| 13637–14171 | STYLE-8a2 · остальной «Лист» в языке встречающего экрана |
| 14172–14283 | LVL-2 · Экран «Развитие» (#screen-progress) |
| 14284–14428 | LVL-3 · Раздел «Класс и развитие» на листе и дубль ресурсов в «Бою» |
| 14429–14629 | STYLE-8b3: список «Мои заклинания» — рецепт «Сумки» + чип действия |
| 14630–14638 | STYLE-8b3-fix: срезанный ромб |
| 14639–14906 | STYLE-8b3b: два оставшихся блока «Магии» |
| 14907–15367 | STYLE-8d2 · Вкладка «Бой» в языке встречающего экрана |
| 15368–15402 | STYLE-8M-3: ОКНА-ЭКРАНЫ, ДОЗАХОД — «Повышение уровня», «Отдых», |
| 15403–17121 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |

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

**rules.js** (2057 строк, 146 функций)  
getProficiencyBonus:8 getMod:15 formatMod:16 calculateMaxHP:19 _hpClassEntries:28 rulesMaxHPBase:42 rulesHasClass:57 rulesHitDicePool:62 _hdSizesDesc:70 rulesHitDiceSpentBy:76 rulesHitDiceLabel:100 rulesPickHitDice:110 rulesClampHitDice:122 rulesRitualMinutes:134 rulesHitDieHeal:141 rulesSpendHitDice:147 charClassLevel:173 charHasClass:183 charClassLevelOr:193 charAsiSlots:202 charEpicSlots:217 charSubclassPending:235 charXpNext:248 rulesJackOfAllTrades:259 charClassSubclass:264 rulesHasFeat:273 rulesHasFightingStyle:278 rulesHasDraconicResilience:290 rulesHasDazzlingFootwork:295 rulesRemarkableAthlete:300 rulesUntrainedCheckBonus:306 rulesHasExpertise:313 getInitiativeMod:327 rulesAuraOfProtection:347 rulesClassSaveProf:357 rulesAttuneLimit:365 rulesSoulOfArtifice:371 rulesSaveBonus:376 rulesDivineSmiteFormula:385 rulesDivineStrikeDice:394 rulesHealBonus:409 rulesSkillBonus:415 _rulesCheckBonus:421 rulesCustomSkill:430 rulesCustomSkillBonus:435 rulesPassivePerception:444 rulesSpellStats:448 rulesClassNames:465 rulesClassSpellListKey:469 rulesClassUnarmored:474 rulesHasPactCaster:480 rulesClassRitualCaster:486 _spellStatMod:490 rulesSpellStatsByClass:498 rulesWeaponMods:516 rulesMartialArtsDie:536 rulesActiveEffects:546 rulesWeaponIsThrowable:554 rulesWeaponIsRanged:559 rulesEffectDamageBonus:569 rulesEffectResists:584 rulesOffhandDamageMod:590 armorPenalties:599 rulesItemArmor:614 rulesArmorItem:626 rulesItemEffectActive:642 rulesItemEffects:647 rulesStat:676 rulesStatMod:684 _rulesItemAcInto:685 rulesAC:691 charCasterLevel:879 classSpellSlotRow:923 getMulticlassSpellSlots:936 rulesApplyFeatureStats:977 rulesRestoreLevelFields:994 rulesApplySpellSlots:1013 resolvePactSlots:1037 restoreItemCharges:1047 rulesHitDieSides:1064 rulesShortRest:1070 rulesLongRestBlockReason:1105 rulesLongRest:1118 rulesExhaustionLevel:1190 rulesEffectiveHpMax:1196 _dsReset:1201 _dsCount:1202 _dsFill:1203 _condAdd:1204 _condRemove:1205 rulesIsDead:1207 rulesIsStable:1211 rulesRegainFromZero:1216 rulesSetHp:1222 rulesDamageAfterDefenses:1234 rulesApplyDamage:1246 rulesDeathSaveBlockReason:1283 rulesDeathSave:1290 rulesConditionRollMods:1309 rulesSpeedBonus:1334 rulesEffectiveSpeed:1346 rulesArmorStealthDisadv:1369 rulesFeatPrereqMissing:1378 rulesFeatStatChoice:1405 rulesFeatStatOptions:1413 rulesFeatSlotCount:1426 rulesFeatSpellFits:1431 rulesFeatSpellCandidates:1442 rulesFeatSpellLabel:1446 rulesFeatSpellProgress:1451 rulesFeatClassOptions:1476 rulesFeatFreeResId:1489 rulesResetFeatFree:1492 concSaveParams:1503 rulesCrToXp:1546 rulesCrToProf:1552 rulesCrValue:1559 rulesWildShapeLimits:1570 rulesPolymorphLimits:1594 rulesCombatWildShapeHeal:1599 rulesBeastAllowed:1604 rulesFormStart:1611 rulesFormOwnHp:1625 rulesFormDamage:1630 rulesFormHeal:1645 rulesEncounterMultiplier:1652 rulesEncounterDifficulty:1661 rulesClassLangChoice:1687 getCharClassPairs:1692 charEditionMismatch:1706 findLangInCatalog:1714 ensureLanguagesArray:1726 recalcLanguagesFromSources:1742 add:1747 findToolInCatalog:1794 ensureToolsArray:1806 getBackgroundDef:1827 validateBgStatChoice:1863 parseBackgroundToolEntry:1883 recalcToolsFromSources:1898 add:1903 ensureArmorWeaponFields:1968 recalcArmorWeaponFromSources:1981 addArmor:1987 addWeapon:1988 addSpec:2037

**app-asi.js** (930 строк, 43 функций)  
asiMarkUsed:18 openASIModalForLevel:29 openASIModal:35 closeASIModal:92 buildASIStatGrid:104 getASIMode:125 toggleASIStat:130 updateASIPreview:161 getFeatDef:232 _featPickerList:250 buildFeatList:264 filterFeatList:299 _asiFeatPreview:316 _asiFeatBlocked:340 _featStatPickHtml:353 _asiFeatReady:366 selectFeatStat:370 selectFeat:375 asiPruneToLevel:390 _asiUnlockSheet:403 _asiShowStatModes:412 _statGain:423 applyASI:429 renderTakenFeats:597 removeFeat:656 featSkillPick:685 _agBonus:720 _agPbSpent:731 _agBase:737 _agReady:744 openAbilGen:749 _agInit:759 agSetMode:772 agPb:778 _agSwap:788 agStd:795 agPick:801 agRoll:807 _agCtl:820 owner:831 _agRender:846 agApply:903 _agCommit:911

**app-backup.js** (215 строк, 10 функций)  
_backupLog:26 _backupOpenDb:30 listBackupSnapshots:46 createBackupSnapshot:65 initAutoBackup:106 restoreBackupSnapshot:122 createBackupNow:148 _backupFmtDate:161 toggleBackupPanel:167 renderBackupList:179

**app-builds.js** (1763 строк, 49 функций)  
_withBuilds:7 openBuildPicker:17 setBuildEdition:45 bpRoleLabel:53 renderBuildPicker:61 renderBuildBadge:139 renderEditionBadge:155 openBuildBadgeMenu:168 unlinkBuild:174 _setCharBuildId:184 _stemSet:201 _matchByStems:207 _weaponMatchNames:215 _findWeapon:218 _findArmorPreset:243 placeStartingItem:260 confirmApplyBuild:386 applyBuild:396 _applyBuildCore:419 _pick:923 _glossNorm:1035 _reEscape:1036 _glossEd:1037 _glossBuild:1038 ingest:1040 _glossIndex:1062 glossarizeHtml:1070 _glossPopoverEl:1084 hideGlossPopover:1096 showGlossPopover:1101 _glossBindOnce:1123 openBuildGuide:1154 gx:1177 _list:1178 getBuildLevelRec:1243 getBuildRecChoiceOption:1252 getBuildRecChoiceIds:1260 getBuildRecFeat:1265 getBuildRecAsi:1275 getBuildRecSubclass:1282 parseAsiFromHeadline:1290 _buildFeatNameMap:1304 parseFeatFromHeadline:1346 parseSpellsFromHeadline:1363 getBuildRecSpellObjs:1609 openBuildPlan:1629 _cpSubclassOf:1682 _cpClassSwitch:1693 openClassPlan:1708

**app-cast-effects.js** (352 строк, 16 функций)  
_revertCastInstanceBody:11 removeCastEffectsForSpell:31 clearAllCastEffects:76 expireCastEffectsByUnits:97 setConcentration:115 openConcDetails:149 closeConcDetails:175 endConcentration:183 updateConcentrationDisplay:196 _aefRemainingLabel:236 _aefRowHtml:251 renderActiveEffectsFab:265 toggleActiveEffectsPanel:285 _aefBindOutside:304 advanceActiveEffects:324 removeActiveEffect:336

**app-combat.js** (3510 строк, 160 функций)  
showRollModePopup:10 rollHintText:39 rollD20WithMode:52 formatRollMode:67 formatRollModeLabel:82 showDualDice:89 formatDiceInfoStr:107 rollSavingThrow:120 rollAbilityCheck:135 rollInitiative:149 rollSkillCheck:160 initSaves:179 autoSelectProficiencies:214 initSkills:257 toggleAbilOpen:285 abilityBreakdown:297 openAbilityInfo:330 toggleExpertise:365 loadExpertise:384 renderCustomSkills:401 _customSkillAt:439 toggleCustomSkill:443 rollCustomSkill:453 updateSkillProfCount:462 updateSkillSources:478 updateClassFeatures:502 calculateAC:517 toggleInspiration:578 updateStatusCounter:591 updateStatusBar:605 updateInspirationLabels:647 updateStatDisplay:664 updateAllStatDisplays:669 adjustStat:673 adjustCoin:696 renderCoinMob:710 openCoinSheet:720 setCoinFromSheet:730 updateCoinTotal:737 openCoinExchange:749 closeCoinExchange:754 previewExchange:758 coinExchangeCalc:786 confirmExchange:791 syncClassSelectOptions:816 updateSubclassOptions:836 updateSubclassRecHint:903 featHpPerLevel:918 featHpFlat:927 recalculateHP:936 updateChar:991 toggleProficiency:1058 calcStats:1081 setSpellStat:1157 calcSpellStats:1168 _toggleNonCasterCards:1220 showSpellCasterCards:1231 onRaceChange:1239 renderBooksRow:1374 openMobSheet:1402 closeMobSheet:1409 mobSheetActs:1411 openBooksSheet:1416 toggleCharBook:1427 populateRaceSelect:1446 _speciesEffective:1479 _renderSpeciesBar:1492 _speciesChoiceOptions:1507 toggleSpeciesChoice:1514 syncSpeciesSpells:1528 rollRandomName:1574 pick:1582 build:1583 _raceSkillAllowance:1599 _raceFlexCount:1609 _raceFlexFits:1615 _raceFlexApply:1622 _setExtrasHtml:1632 renderRaceExtras:1641 toggleHalfElfStat:1812 toggleRaceFlexStat:1838 setRaceVariableTrait:1868 _raceSkillSet:1885 _pickHide:1895 _pickExpandBtn:1899 pickExpand:1902 raceLangGoto:1909 toggleRaceSkill:1917 _classSkillList:1946 _skillsFromOtherSources:1959 _skillsByName:1969 _skillTakenElsewhere:1975 _classSkillHeld:1990 _classSkillSync:1996 renderClassSkills:2027 toggleClassSkill:2074 openRaceFeatModal:2102 removeRaceFeat:2122 applyBasicLockUI:2157 _cwEditionBusy:2191 syncCwEdition:2196 setDraftEdition:2208 updateLockButtonState:2218 lockBasicInfo:2256 unlockBasicInfo:2277 isSheetLocked:2307 sheetLockGuard:2313 applySheetLockUI:2319 _creationTodo:2350 add:2354 src:2355 scheduleCreationTodo:2446 renderCreationTodo:2451 creationTodoGo:2478 openLockSheet:2490 _creationUiReset:2503 _isMobSheet:2504 renderIdentitySummary:2505 toggleIdentityMore:2524 renderProfSummary:2528 toggleProfCard:2543 openAcSheet:2549 _mobMarkClamp:2557 init:2566 lockSheet:2587 doLock:2591 unlockSheet:2604 onBackgroundChange:2625 _bgSkillsOf:2670 _bgUncheckOld:2677 _bgCheckSkills:2685 renderBackgroundFeature:2697 _bgStatShort:2742 populateBackgroundSelect:2745 _bgRevertStatChoice:2776 _bgAppliedStat:2789 _bgApplyStat:2794 setBgStatMode:2806 toggleBgStat:2818 _bgAfterStats:2841 _bgRevertFeatEffects:2852 syncOriginFeat:2877 toggleBgCustom:2913 _toggleBgCustom14:2953 toggleBgSkillPick:3000 _renderBgCustom14:3027 giveBackgroundEquipment:3064 renderBackgroundExtras:3109 _armorFromSelect:3217 renderArmorSelect:3229 onArmorPick:3264 onShieldPick:3278 onArmorChange:3297 onManualAC:3326 onManualMaxHP:3333 calcCoinWeight:3356 getActiveConditionsForRender:3370 toggleConditionsPopup:3399 closeConditionsPopup:3411 renderConditionsPopup:3417

**app-conditions.js** (515 строк, 28 функций)  
renderResistances:9 addResistance:58 removeResistance:82 applyDamageResistance:91 conditionShortName:98 _condMatches:116 setConditionsSearch:121 toggleConditionsActiveOnly:122 renderConditionsGrid:128 toggleConditionDesc:181 toggleEffectDesc:189 initConditions:196 getExhaustionLevel:228 adjustExhaustion:235 updateExhaustionDisplay:261 toggleCondition:282 updateConditionsCount:310 loadConditions:319 refreshSaveBonuses:328 _fxMatches:345 setEffectsSearch:350 setEffectsType:351 toggleEffectsActiveOnly:359 renderEffectsGrid:365 initEffects:448 toggleEffect:468 updateEffectsCount:500 loadEffects:509

**app-core.js** (1990 строк, 97 функций)  
$:8 fmtNum:10 getCurrentChar:15 openModal:17 _syncModalOpenFlag:26 closeModal:35 debounce:46 localDateStamp:69 migrateToMulticlass:80 syncClassFields:94 isMulticlass:102 getClassLabel:107 getClassLine:116 checkMulticlassPrereqs:126 check:129 autoFillItemWeight:173 setItemQty:190 _openFromLaunchParams:273 _blockSaving:288 _loadCharsSafe:302 _onStorageChange:317 _stampCurrentCharUpdated:336 saveToLocal:350 initPersistentStorage:374 _formatStorageBytes:395 updateStorageStatus:403 currentScreenName:465 screenBack:471 _modalVisible:490 _closeOpenModals:493 headerBack:503 _rdScreenOpen:531 initRdScreens:534 _screenMotionOk:589 _screenGhostDrop:595 _screenGhostStart:607 _screenEnter:625 _purgeDraftChars:636 showScreen:649 updateHeaderTitle:764 syncDrawerHeader:818 switchTab:830 _rdSheetView:869 openDrawer:888 closeDrawer:901 showCharacterNav:913 hideCharacterNav:921 isInteractive:941 currentActiveTab:964 scrolledDown:1029 closeAction:1036 reset:1043 end:1076 createNewCharacter:1096 getClassColor:1119 getClassIcon:1135 getAbilityIcon:1142 getConditionIcon:1157 getConditionChipIcon:1181 getSpellClassIcon:1199 getSchoolSlug:1216 getSchoolIcon:1220 stripLeadingEmoji:1233 formatTimeAgo:1237 setCharSort:1251 setCharSearch:1258 duplicateCharacter:1262 exportOneCharacter:1274 toggleCharSelectMode:1286 _charSelectedList:1295 _updateCharSelectBar:1298 toggleCharSelected:1315 charSelectAll:1319 _charSelectEmptyToast:1324 exportSelectedCharacters:1327 duplicateSelectedCharacters:1334 deleteSelectedCharacters:1349 updateCharCounter:1367 onDragStart:1384 onDragOver:1385 onDrop:1386 renderCharacterList:1397 renderCharPlate:1491 deleteCharacter:1554 showConfirmModal:1568 safeSet:1622 safeSetChecked:1626 loadCharacter:1635 showToast:1830 showFieldError:1847 clearFieldError:1869 toastAddAction:1879 emptyStateHtml:1897 openHPHistory:1908 closeHPHistory:1936 updateVersionBlock:1941 forceAppUpdate:1972

**app-creator.js** (1153 строк, 111 функций)  
_crChar:27 _crVisible:31 _crStepIndex:37 openCharOrCreator:43 openCreator:48 creatorRender:58 creatorRefresh:82 _crSyncNext:86 creatorHostsPanels:98 creatorSpellRoom:103 _crLockIndex:112 _crRenderFrozen:117 _crGo:122 creatorNext:136 creatorPrev:143 creatorExit:146 creatorManual:149 _crLeaveToSheet:151 _crSetField:165 _crValidBase:175 _crSeg:180 _crRenderBase:193 creatorSetEdition:214 creatorSetName:221 creatorRollName:226 creatorSetGender:234 creatorSetLevel:239 _crCard:253 _crSelectOptions:261 _crRaceData:277 _crSpeciesSingles:282 _crValidRace:286 _crRaceMeta:293 _crRaceDesc:307 _crRenderRaceList:313 _crRenderRace:335 creatorRaceSearch:369 creatorPickRace:376 creatorPickSpeciesOpt:383 _crClassMeta:407 _crSubclassOpen:418 _crValidClass:423 _crBuildsFor:428 _crRenderClass:435 creatorPickClass:483 creatorPickSubclass:493 creatorPickBuild:500 _crBgDef:510 _crFeatName:514 _crValidBg:519 _crBgMeta:528 _crRenderBg:540 _crRenderBgStats:562 _crChip:599 creatorPickBg:603 creatorBgStatMode:610 creatorBgStat:611 creatorBgCustomStat:612 creatorBgCustomFeat:613 _crRenderAbil:621 _crAfterAbil:625 _crValidAbil:631 _crLeaveAbil:635 _crTodo:662 _crValidChoices:666 _crRenderChoices:668 _crAfterChoices:676 _crMount:687 _crUnmountPanels:698 creatorChoicesSync:711 _crTodoGo:726 _crGoTo:730 _crRenderMastery:736 creatorToggleMastery:748 _crRenderClassChoices:761 _crTargetLevel:779 _crLevelPending:781 _crValidLevels:785 _crRenderLevels:789 _crAfterLevels:797 creatorLevelsSync:813 creatorHpMode:826 creatorLevelUp:828 _crRollLevelHp:841 _crSpellRows:857 _crSpellRow:874 _crValidSpells:878 _crListRoom:883 _crBuildSpells:893 push:897 _crHasSpell:907 _crRenderSpells:911 _crRenderMySpells:936 creatorRemoveSpell:958 creatorOpenSpells:967 creatorToggleSpellPrep:971 creatorAddBuildSpells:981 _crGearTodo:1007 _crValidGear:1011 _crRenderGear:1013 creatorGearSync:1019 _crBgEquip24:1033 _crRenderPersona:1053 creatorSetAlign:1070 creatorSetDeity:1077 creatorPersonaGen:1079 creatorPersonaVariant:1086 put:1095 _crRenderSummary:1108 _crSummaryTodo:1134 _crGoStep:1145

**app-desktop.js** (528 строк, 15 функций)  
syncFromStatusBar:144 syncStrip:203 setRailOpen:214 syncRdToggles:221 _esc:241 _stripEmoji:247 _condIcon:251 setRowExpanded:257 collapseRow:263 renderRrConditions:265 renderRailSlots:311 renderRailConc:353 updateRailHpRow:368 rrApplyHP:383 init:396

**app-dice.js** (1717 строк, 83 функций)  
openDiceModal:6 _prewarmDiceBox:60 openDiceModalForRoll:75 closeDiceModal:82 _diceModalActive:98 showDiceRollOverlay:104 hideDiceRollOverlay:118 toggleDicePopover:126 closeDicePopovers:149 clearDiceHistory:159 _diceHistoryRefresh:175 resetDiceResult:181 _updateDiceHistoryBadge:193 rollCustomFormulaFromMain:206 diceInsertToken:210 diceFormulaBackspace:216 setDiceMode:235 rollDiceWithSelectedMode:242 rollDice:246 _quickRollCompute:341 _quickRollModStr:360 _emitDiceRolled:366 _setDiceSettled:374 _setSettledDice:384 _quickRollRecord:401 _quickRollInfoText:408 _quickRollToastText:415 _rollSrc:433 quickRoll:440 renderQuickRollStrip:501 updateQuickRollStripVisibility:524 dismissQuickRollStrip:540 openDiceRollHistory:545 drawDiceSVG:558 _waitDiceBoxModule:577 _diceLsGet:597 _getAccentColor:605 _getDiceTheme:624 _getDiceThemeColor:631 setDiceTheme:634 _syncDiceThemeButtons:640 _getDiceBg:650 setDiceBg:657 _syncDiceBgButtons:663 _diceDbg:673 _initDiceBox:678 _diceFaceValue:773 animateDice3d:795 animateDice2d:999 buildDie:1025 tick:1093 _applyDiceCritGlow:1116 parseDiceFormula:1137 _formulaCanon:1173 _renderFormulaResult:1185 rollFormula:1221 _rollFormulaFrom:1303 _diceFieldErrOpts:1318 diceFormulaBlur:1324 rollCustomFormula:1334 renderDiceHistory:1337 createParticles:1363 _diceShapeSvg:1397 renderDiceFan:1404 _paintSelectedDie:1423 _diceHeroSvg:1447 _paintDiceMode:1457 selectDie:1472 rollSelectedDie:1491 toggleDiceFormulaPanel:1500 _savedRollFormula:1519 _savedRollsClean:1522 _savedRollNewId:1537 _savedRollLabel:1540 renderSavedRolls:1544 savedRollRoll:1564 savedRollTap:1571 savedRollEdit:1587 savedRollCancel:1604 savedRollSubmit:1609 savedRollDelete:1630 savedRollFromDice:1648 _diceHotkeys:1669

**app-help.js** (1396 строк, 60 функций)  
openHelp:12 openTabHelp:19 closeHelp:27 switchHelpSection:46 getHelpFlag:111 setHelpFlag:115 welcomeGoStep:121 showWelcome:131 closeWelcome:138 welcomeContinue:144 welcomeSkipExperienced:150 welcomeBack:156 welcomeFinish:163 dismissWelcome:196 maybeShowWelcome:199 restartOnboarding:204 _tourWide:241 _ensureTourDom:244 _resolveTarget:285 _tourFirstVisible:300 _tourAnyModalVisible:320 _tourModalOpen:326 _tourStartWhenClear:338 startTour:350 startListTour:363 startSheetTour:367 _tourTyping:379 maybeStartSheetTour:384 startCreatorTour:407 maybeStartCreatorTour:412 _buildCreatorSteps:424 _leaveHelpForTour:435 restartTour:442 startTabTour:471 maybeStartTabTour:490 tourNext:517 tourPrev:522 endTour:528 _showTourStep:538 _setBox:602 _computeTourBoxes:618 snap:620 corner:633 _layoutTourCorners:655 _layoutTour:672 rectOf:689 _onTourKey:815 _onTourReflow:821 _bindTourGlobal:827 _unbindTourGlobal:832 _buildListSteps:843 _buildSheetSteps:893 _buildStatsSteps:1003 _buildProgressSteps:1044 _buildSpellsSteps:1102 _buildInventorySteps:1145 _buildBattleSteps:1191 _buildNotesSteps:1266 _buildPartySteps:1307 _buildJournalSteps:1365

**app-home.js** (288 строк, 16 функций)  
getLastCharacter:22 _homeCantripCount:34 _homeHeroChips:48 _homePlural:68 _homeHeroSig:80 _homeHeroSubtitle:92 renderHomeHero:108 _homeSyncMenu:177 toggleHomeSection:203 homeContinue:220 openDataModal:232 closeDataModal:237 homeExportPdf:247 openAboutModal:261 closeAboutModal:268 _homeSyncContinue:273

**app-hp.js** (2127 строк, 75 функций)  
openRestModal:6 closeRestModal:11 showRestMain:18 showShortRestInfo:33 showLongRestInfo:34 selectRestType:36 _restResNames:53 _restResLine:72 _restSlotsSpent:78 _restRecoveries:85 _restRecoveryHtml:98 _restRefreshRecovery:103 _renderRestPreview:107 _restHasSlots:145 showRestResult:151 adjustHitDice:161 _restHitDiceChosen:173 adjustHitDiceSize:180 updateHitDiceInfo:187 confirmRest:220 openLevelUpModal:317 _showMulticlassScreen:348 luPickAnotherClass:393 openMulticlassNewClass:400 confirmMulticlassNewClass:459 _showLevelUpPreview:470 closeLevelUpModal:654 confirmLevelUp:667 _luShowResult:802 luFinishChoices:868 luRefreshChoices:880 luSetSubclass:887 luApplyFeatById:907 luApplyAsi:953 _luFeatChoiceAt:974 _luChoiceOpensAt:983 _luSub:989 _ccDefsFor:993 _luAsiDone:1004 _luBuildFor:1010 luApplyAllRecommendations:1016 _luSpellGainParts:1138 pluralRu:1143 delta:1147 _luResMap:1168 luBuildChoicesScreen:1179 recBadge:1189 luAddRecommendedSpells:1349 luGoToSpellsTab:1377 openLevelDownConfirm:1389 confirmLevelDown:1434 loadDeathSaves:1467 toggleDeathSave:1511 resetDeathSaves:1528 updateHPDisplay:1541 hpToggleRow:1633 hpSetRowOpen:1642 updateHPSummary:1650 updateHPRows:1714 quickHP:1732 setHPAbsolute:1858 addHPHistory:1883 _hpUndoPrepare:1900 _hpUndoConcSnap:1920 _hpUndoConcRestore:1937 undoHPChange:1960 showHPToast:1990 applyCustomHP:2008 saveTempHP:2025 rollHitDieQuick:2039 renderHitDiceIcons:2071 rollDeathSave:2085 _luSlotPart:2116 _luIsPact:2119 _luPactPart:2120

**app-inventory.js** (2577 строк, 145 функций)  
filterInventory:6 _isBackpackOff:26 _isItemActive:29 toggleBackpackOff:34 rdInvStatus:46 getSlotsTotal:59 calcUsedSlots:69 updateSlotsDisplay:85 renderPouches:130 renderInventory:151 toggleInvItem:283 editItemDirect:288 deleteItemDirect:289 updateInventoryWeight:310 countAttuned:345 _hasAttunable:355 toggleAttuned:362 updateAttuneCount:385 adjustItemCharges:396 openItemModal:412 closeItemModal:489 syncItemArmorFields:494 syncWornArmor:506 submitItem:535 itemEffectsClean:621 itemEffectsLabel:641 _itemEffectRowHtml:650 itemEffectsRender:663 itemEffectAddRow:667 _itemEffectSync:671 itemEffectsRead:675 itemEffectsRefresh:683 openMagicCatalog:698 closeMagicCatalog:715 _magicCatalogAll:721 renderMagicCatalog:725 fillFromMagicItem:759 openGearCatalog:813 closeGearCatalog:829 renderGearPacks:834 renderGearCatalog:844 fillFromGearItem:872 addPackToInventory:895 rollTrinket:917 _weaponPresets2024:953 _weaponMasteryGrant:974 getWeaponMasteryLimit:999 weaponMasteryPending:1003 canMasterWeapon:1008 getWeaponMasteryProp:1017 isWeaponMastered:1024 toggleWeaponMastery:1027 toggleWeaponThrown:1046 _weaponCatalog:1054 renderWeaponPresets:1073 filterWeaponPresets:1140 toggleWeaponFilter:1144 fillWeaponPreset:1151 _resetWeaponForm:1169 openWeaponModal:1191 closeWeaponModal:1201 editWeapon:1209 deleteCustomWeapon:1240 _weaponPresetByName:1266 checkWeaponProficiency:1273 submitWeapon:1301 weaponRowTap:1401 renderWeapons:1415 isLightWeapon:1521 toggleTWFStyle:1526 rollTWFAttack:1534 _weaponDamageRoll:1582 _weaponDmgCaption:1604 _weaponFxTag:1613 rollTWFDamage:1618 _unarmedStrike:1633 _weaponAt:1638 rollWeaponAttack:1642 _attackBonusTail:1704 rollWeaponDamage:1708 _canDivineSmite:1741 openDivineSmite:1745 _divineSmite:1769 rollDivineStrike:1803 removeWeapon:1821 _invDndInit:1855 _invClearIndicators:1884 _invSetIndicator:1893 _invCleanup:1898 _invCancelDrag:1905 _invMoveItem:1913 _invCommitDrop:1930 invDragStart:1951 invDragOver:1961 invDragLeave:1978 invDrop:1982 invDragEnd:1988 invTouchStart:1995 invTouchMove:2011 invTouchEnd:2043 quickSlotsClean:2065 quickSlotIconValid:2082 quickSlotAutoIcon:2088 _qsList:2107 _qsFindItem:2111 _qsFindSpell:2121 _qsResolve:2126 _qsItemQid:2129 _qsQty:2133 _qsConsumable:2137 quickSlotIndex:2143 quickSlotAdd:2149 quickSlotRemove:2159 quickSlotPrune:2166 _qsBusy:2173 quickSlotConsume:2179 _qsHealFormula:2190 quickSlotUse:2196 quickSlotToggle:2222 _qsBtnHtml:2256 quickSlotIconPickFor:2263 quickSlotIconPick:2270 quickSlotIconClose:2307 quickSlotIconSet:2312 quickSlotIconUpload:2325 quickSlotIconEncode:2341 quickDockEdit:2360 quickDockCancel:2361 quickDockHint:2362 quickDockRemoveAt:2366 quickDockReplaceAt:2374 _qsRefreshCards:2385 renderQuickDock:2390 _rdNorm:2443 _rdMatch:2444 _rdFindRows:2449 byPrefix:2454 rdFindRender:2498 rdFindFocus:2510 rdFindBlur:2520 rdFindKey:2526 _rdReveal:2534 rdFindPick:2539 rdExchPreview:2555 rdExchange:2570

**app-io.js** (2376 строк, 142 функций)  
_buildExportPayload:9 exportData:25 _isValidImportedChar:38 _importNum:48 _sanitizeImportedChar:49 _sanitizeHpEntry:107 _normalizeImportedSpell:116 _isValidImportedSpell:127 _collectCharUserSpells:131 _ingestImportedUserSpells:149 _spellBaseById:195 _unpackSpell:203 _countUnresolvedSpells:225 _unresolvedNote:233 _importTooNew:238 _packSpell:247 _packCharForExport:258 _unpackCharSpells:265 _buildCharEnvelope:271 _buildCharsEnvelope:288 _charExportFileName:314 _downloadText:317 _shareableFile:328 shareOneCharacter:339 copyCharToClipboard:356 pasteCharFromClipboard:369 _extractCharsFromImport:387 _applyFullRestore:399 _warnEditionMix:448 run:449 importData:464 importOneCharacter:524 _importOneCharText:541 _consumeLaunchFiles:624 _importLaunchText:657 exportSpells:664 importSpells:673 exportSessionLog:746 _packStr:772 _packSlug:773 customWeaponsClean:777 packItemsClean:801 packSkillsClean:824 _packStatList:843 _packStrList:848 _packLevelInt:853 _packLevelTable:855 _packKnownTable:864 _packResMaxOk:873 _packTools:878 _packArmorList:887 _packWeaponList:888 packClassClean:889 packClassesClean:984 _packFeet:996 packRaceClean:997 packRacesClean:1024 _packRaceToTables:1036 packItemFromInv:1061 _packNameList:1068 _normalizePack:1078 _packsClean:1115 _packChars:1124 packsUsage:1126 _packSummary:1137 _packVersionCmp:1150 loadPacks:1158 savePacks:1175 importPackText:1192 _importPackParsed:1197 packCatalogClean:1232 packCatalogState:1246 _packCatalogGet:1251 loadPackCatalog:1258 installCatalogPack:1266 _packsSync:1277 packByCode:1288 packBookCodes:1295 _packLabelName:1301 _edWithPacks:1305 _edWithCustomClasses:1362 isCustomClass:1379 packClassFeaturesParse:1383 packClassFeaturesText:1397 packClassNameTaken:1403 charCustomClassSave:1411 charCustomClassDelete:1425 _packClassToTables:1439 packWeapons:1493 packItems:1516 _packSpellSuffix:1541 _packIdHash:1542 _packSpellsAll:1547 packSpells:1574 charCustomSkillRows:1582 setCustomSkill:1611 packProfNames:1623 _packStrList:1641 _packStatMap:1645 _packStrMap:1654 packBuildClean:1665 _packBuildsAll:1714 packBuilds:1733 packBuildById:1736 charBuildDraft:1742 packBuildPlanText:1779 packBuildPlanParse:1784 packAddBuild:1799 exportPack:1815 _b64urlFromBytes:1829 _bytesFromB64url:1834 _packStreamBytes:1840 packLinkEncode:1844 packLinkDecode:1850 packLinkUrl:1863 _consumeLaunchPack:1867 packEdit:1882 _packClassRenames:1903 _packClassMoves:1915 _packUpsert:1930 packAddEntry:1934 packName:1943 createPack:1947 deletePack:1960 packTargetFill:1979 charHomebrew:1992 extractCharHomebrew:2014 _charSubclassNames:2036 _charRenameSubclass:2044 _packWeaponFor:2049 _packItemFor:2052 _packItemSync:2057 _charPackUse:2075 _charPacksClean:2139 _charPacksStamp:2151 _charPackParts:2162 _mergePackParts:2173 _syncPackCopies:2193 _importCharPackParts:2253 _packFixClassNames:2336 _charRenameClass:2352 _packFixSubclassNames:2362

**app-log.js** (398 строк, 23 функций)  
now:32 fmtTime:34 safeData:45 push:66 schedulePersist:88 loadPrevious:104 newId:111 lineToText:117 jsonShort:122 appVersion:128 exportText:134 matchFilter:236 rowHtml:245 esc:257 renderAll:262 onNewEntry:274 openPanel:289 closePanel:298 copyAll:304 fallbackCopy:314 downloadAll:324 showPrevious:336 wirePanelButtons:350

**app-migrate.js** (1129 строк, 2 функций)  
migrateCharacter:6 _backfillHomebrewFlag:1121

**app-notes.js** (1538 строк, 77 функций)  
renderNotes:43 _renderNotesSubtabs:62 notesSwitchTab:84 _renderNotesMain:96 _findTab:114 _getSectionVariants:133 onGenderChange:144 _renderSectionsView:174 _renderVariantsPanel:229 _renderMdToolbar:254 notesToggleSection:286 notesToggleVariants:302 notesPickVariant:314 notesRegenerateAll:325 _notesHasBuildVariants:363 _ngRaceKey:372 _notesGenVariants:382 pick:389 join:390 many:391 list:399 notesGenerate:420 _notesSyncGenBtn:455 notesPickRandomVariant:460 _applyVariantToSection:473 _setSectionText:487 _mdToHtml:502 closeLists:514 _countStats:554 _bindSectionInputs:561 _updateStats:574 _notesHotkeys:583 notesMdInsert:598 wrap:607 linePrefix:614 notesTogglePreview:664 notesUpdateSection:683 _syncTakenFeatsLocation:698 _renderEntriesView:711 _renderEntryCard:766 notesPinDragStart:813 notesPinDragOver:823 notesPinDragLeave:832 notesPinDrop:837 notesPinDragEnd:847 _notesReorderPinned:856 notesSetTagFilter:884 notesJumpToNpc:890 notesOpenEntryModal:918 notesCloseEntryModal:953 _notesRenderModalTags:958 notesAddModalTag:970 notesModalTagKeydown:980 notesRemoveModalTag:984 notesSaveEntryModal:990 notesDeleteEntry:1038 notesTogglePin:1059 _notesLogJournal:1094 notesSearchInput:1120 notesSearchKeydown:1127 _hlText:1145 _renderSearchResults:1163 notesClearSearch:1242 notesToggleMenu:1253 _notesMenuClose:1266 notesMenuAction:1272 _notesCharName:1287 _notesTriggerDownload:1292 notesExportMd:1300 notesExportJson:1345 _notesSanitizeEntry:1357 _notesFileTooBig:1368 notesHandleImportJson:1376 _notesApplyImport:1397 notesHandleImportMd:1437 notesPrint:1473 _notesFlashSaved:1504

**app-party.js** (2385 строк, 172 функций)  
getMonsterTypeIcon:37 saveParty:59 saveBattle:64 getMonsterIcon:71 getFactionColor:72 getFactionLabel:77 getStatusColor:83 openPartyTab:89 renderMyChar:97 renderAllies:131 _pentLabel:161 _pentOpen:201 _pentClose:221 _pentSave:226 _pentDelete:252 _pentStatus:261 _pentExport:266 _isValidPentry:273 _pentSafeIcon:278 _pentNormalize:283 _pentImport:306 openAddAllyModal:347 openEditAllyModal:348 closeAddAllyModal:349 saveAlly:350 deleteAlly:351 setAllyStatus:352 exportAllies:353 importAllies:354 openAddNPCModal:356 openEditNPCModal:357 closeAddNPCModal:358 saveNPC:359 deleteNPC:360 setNPCStatus:361 exportNPCs:362 importNPCs:363 openAddMonsterModal:365 openEditMonsterModal:366 closeAddMonsterModal:367 saveMonster:368 deleteMonster:369 setMonsterStatus:370 exportMonsters:371 importMonsters:372 _monSigned:379 _monFormFill:380 _monFormStat:396 monsterFormRefresh:397 toggleMonsterSave:413 monsterAddAttackRow:414 _monFormRead:426 _monFormApply:440 monsterSaveBonus:451 monsterStatBlockHtml:456 monsterRoll:482 monsterAttackRoll:486 _monCatalog:497 _monCatalogIndex:503 _monCatalogPut:509 deleteCatalogMonster:519 addMonsterFromCatalog:531 _npcAttColor:551 renderNPCs:557 renderMonsters:598 _openSrdMonsterPickerLazy:653 openSrdMonsterPicker:663 openSrdMonsterPickerForBattle:665 _openSrdMonsterPickerCore:670 closeSrdMonsterPicker:713 setSrdMonsterSearch:718 setSrdMonsterCr:719 setSrdMonsterEdition:720 renderSrdMonsterPicker:722 addMonsterFromSRD:792 openSrdNpcPicker:833 _openSrdNpcPickerCore:842 closeSrdNpcPicker:863 setSrdNpcSearch:865 setSrdNpcAtt:866 renderSrdNpcPicker:868 addNpcFromSRD:899 openBattleTab:929 buildBattleSetupList:942 setBattleSearch:962 toggleBattleSection:963 renderBattleSetup:968 battleEncounterInput:1016 renderBattleDifficulty:1036 toggleBattleCheck:1061 battleDragStart:1066 battleDragOver:1067 battleDrop:1068 battleDragEnd:1076 rollInitiativeValue:1081 sortParticipantsByInitiative:1086 _findPartyMonster:1093 _participantCombatMeta:1103 _makeBattleParticipant:1128 _battleParticipantHP:1141 _addSrdMonsterToBattle:1152 _addCatalogMonsterToBattle:1182 _participantStatBlock:1206 startBattle:1214 getParticipantDesc:1236 showTrackerInfo:1259 getSelfStatusFromHP:1303 syncSelfBattleStatus:1320 renderBattleTracker:1330 renderBattleCastPanels:1423 _battleCondList:1465 _battleCondSet:1473 _battleCondMeta:1478 _battleCondDots:1481 openBattleCondPicker:1495 closeBattleCondPicker:1500 _renderBattleCondPicker:1505 toggleBattleCondition:1552 adjustBattleExhaustion:1567 adjustBattleHP:1586 setBattleHP:1600 setBattleHPMax:1631 setBattleInitiative:1642 rerollInitiative:1654 battleRollD20:1666 removeBattleParticipant:1671 setBattleStatus:1689 _battleStatusFromHp:1699 _battleSyncHpStatus:1709 offerCastDamageToBattle:1720 _castDamageTargets:1737 _castDamageAmount:1743 _renderCastDamageModal:1749 setCastDamageHalf:1812 toggleCastDamageTarget:1820 _castDamageHit:1830 applyCastDamageToTarget:1843 applyCastDamageTargets:1853 closeCastDamageModal:1863 _castHealTargets:1872 offerCastHealToBattle:1878 _renderCastHealModal:1886 toggleCastHealTarget:1931 applyCastHealTargets:1938 closeCastHealModal:1960 _castDebuffTargets:1981 offerCastDebuffToBattle:1987 _renderCastDebuffModal:2003 toggleCastDebuffTarget:2059 pickCastDebuffTarget:2069 applyCastDebuffTargets:2078 closeCastDebuffModal:2106 _battleDebuffChips:2115 removeBattleDebuff:2132 removeBattleDebuffsForSpell:2145 clearAllBattleDebuffs:2160 _logTurn:2165 _battleNewRound:2172 nextTurn:2180 _battleEconomyRow:2196 toggleBattleEconomy:2208 resetBattleEconomy:2214 prevTurn:2218 tickCastEffectsRound:2229 endBattle:2257 _dmRefEsc:2331 _dmRefGroup:2335 renderDmRef:2346 t:2350 openDmRef:2366 closeDmRef:2372 switchDmRef:2376

**app-pdf.js** (1040 строк, 33 функций)  
_pdfEnsureFont:8 _pdfNewDoc:19 _hexToRgb:28 _pdfImgToDataUrl:36 _pdfLoadSchoolIcons:61 _pdfDecoBorder:77 _pdfSafeName:111 _pdfFormatMod:115 _pdfRule:118 _pdfSection:126 _pdfNeed:137 _pdfMultiline:147 _pdfFooter:165 _pdfStatsAndCombat:264 _pdfSaves:358 _pdfSkills:386 _pdfOrigin2024:416 _pdfAttacks:446 _pdfSpells:483 _pdfInventory:581 _pdfNotes:636 _scLineH:738 _scColor:740 _spellCardList:746 _spellCardBody:759 _spellCardFit:767 _scClip:781 _scWhiteIcon:787 _scCutMarks:809 _scGeom:824 _scDiamond:866 _scDrawCard:871 _spellCardFaces:960

**app-proficiencies.js** (665 строк, 21 функций)  
profSourceLabel:19 getLanguageChoiceSlots:30 renderLanguages:71 addChoiceLanguage:158 addCustomLanguage:176 removeCustomLanguage:203 getToolChoiceSlots:228 _packProfOptgroup:297 buildToolOptionsHtml:306 renderTools:327 addChoiceTool:400 addCustomTool:417 removeCustomTool:444 renderArmorProf:463 renderWeaponProf:513 addCustomArmorType:577 removeCustomArmorType:593 addCustomWeaponType:605 removeCustomWeaponType:620 addCustomSpecificWeapon:631 removeCustomSpecificWeapon:652

**app-progress.js** (1079 строк, 65 функций)  
_pgArg:19 _pgClassList:24 _pgDisc:42 _pgStatic:54 _pgAttn:60 _pgFeat:65 _pgActRow:72 _pgHeadInner:77 _pgHead:90 _pgAboutRow:96 _pgProfRow:111 _pgAsiRow:129 _pgXpRow:152 _pgSlotRows:165 _pgAttention:206 _pgGrownLast:253 _pgClassRow:266 _pgClasses:310 _pgNext:326 _pgClassWord:380 _pgAvailableClasses:389 _pgActions:402 _pgBuild:420 openProgressTab:433 openProgress:443 pgTabActive:454 pgRefresh:461 pgSetSubclass:469 pgFocusSubclass:484 pgLevelUp:501 pgLevelDown:506 pgAfterLevelModal:512 pgAddClass:523 renderClassDev:537 _pgSheetAboutRow:556 _pgSubclassRows:574 syncClassFieldUI:600 _pgOwnSubclasses:646 pgEditSubclass:656 _subclassRecord:661 _subclassUnlock:666 _subclassClasses:671 _subclassPicked:677 _subclassRepick:682 subclassFormClassChanged:691 subclassAddFeature:697 subclassRemoveFeature:716 openSubclassForm:721 closeSubclassForm:748 _subclassFormDone:753 submitSubclassForm:761 deleteSubclassForm:803 openFeatureInfo:824 _fiRuleNotes:868 _mlTotal:906 _mlMissing:911 openMcLayout:917 mlSetClass:929 mlLevel:937 mlSetSub:946 mlAdd:951 mlRemove:957 _mlRender:963 _mlPruneAsi:1028 mlApply:1039

**app-settings.js** (1400 строк, 121 функций)  
_getTheme:8 _isEffectiveLight:15 _resolveTheme:22 _applyTheme:27 setTheme:40 _syncThemeButtons:46 _getAccent:57 _applyAccent:64 setAccent:71 _syncAccentButtons:82 _getAutoAccent:113 _accentForClass:125 _applyClassAccent:128 _refreshAccent:131 setAutoAccent:139 _syncAutoAccentToggle:144 getEdition:160 setEdition:168 _syncEditionButtons:177 _getStatsLayout:194 _applyStatsLayout:201 _statsInCards:208 _statsRowTarget:212 _placeStatRows:230 setStatsLayout:253 _syncStatsLayoutButtons:260 _getSheetLock:274 setSheetLock:278 _syncSheetLockButtons:283 _wakeLockSupported:294 _getWakeLockOn:295 _applyWakeLock:299 setWakeLock:314 _syncWakeLockButtons:319 _getHeaderAutohideOn:329 setHeaderAutohide:332 _syncHeaderAutohideButtons:337 _getTrackXpOn:345 _applyTrackXp:348 setTrackXp:351 _syncTrackXpButtons:356 _getAttackDamageOn:377 setAttackDamage:380 _syncAttackDamageButtons:384 isEditionSplit:393 setEditionSplit:396 _syncEditionSplitButtons:401 openBooksScreen:411 _bookRowHtml:415 _renderBooksScreen:425 setBookOn:457 setBooksPreset:463 _afterBooksChange:472 _syncBooksSummary:484 hbSetTab:500 hbCatalogLoad:505 hbCatalogInstall:513 _hbCatalogHtml:520 openHomebrewScreen:544 _hbCurrentChar:550 _renderHomebrewScreen:553 _hbSkillFormHtml:620 hbSkillToggle:640 hbSkillSave:646 _hbClassSources:668 _hbClassFormHtml:678 hbClassOpen:738 hbClassClose:745 hbClassPick:749 _hbClassRead:756 _hbClassAfterSave:779 hbClassSave:786 hbClassDelete:820 _hbBuildFormHtml:833 hbBuildOpen:857 hbBuildClose:867 hbBuildSave:871 hbToggleNew:899 hbCreatePack:905 hbSetPackOn:914 hbDeletePack:918 hbPackLink:924 hbImportPack:953 hbImportPackFile:957 hbExtract:965 _getStatsCollapsed:984 _applyStatsCollapsed:987 toggleStatsCollapsed:992 _getStoredDensity:1006 _getDefaultDensity:1014 _getDensity:1021 _applyDensity:1024 setDensity:1028 _syncDensityButtons:1034 _onViewportDensityChange:1042 _getFontScale:1060 _applyFontScale:1067 setFontScale:1078 _syncFontScaleUi:1089 _getGlassAlpha:1104 _getGlassBlur:1111 _applyGlassAlpha:1118 _applyGlassBlur:1119 setGlassAlpha:1120 setGlassBlur:1130 _syncGlassUi:1139 _getSpaceMode:1188 _applySpaceBg:1195 setSpaceMode:1210 _syncSpaceButtons:1216 _spaceOnScroll:1235 _applyDymkaIcons:1263 _initAppLinks:1276 openSupportLink:1308 _isStandalone:1320 _isIos:1326 _installMode:1330 _syncInstallUi:1335 installApp:1348 openSettingsModal:1372 closeSettingsModal:1387

**app-sheet2.js** (584 строк, 27 функций)  
esc:15 fm:20 abName:21 listText:22 ensureNodes:30 render:83 build:104 hpBlock:250 restBlock:277 atkRow:285 weaponsBlock:296 diceBlock:308 slotsBlock:318 condBlock:334 buildBattle:340 buildRail:344 buildPersona:349 buildSpellHead:360 classFeatures:374 classResources:423 rollsHtml:458 closePop:479 outside:487 onKey:488 openPop:489 poolFormula:545 schedule:569

**app-spells.js** (2362 строк, 117 функций)  
toggleSpellStatRow:9 toggleEmptySlotLevels:20 renderSpellSlots:27 rdSlotStripToggle:108 rdSlotMax:112 renderRdSlotStrip:130 togglePactSlot:165 adjustPactSlots:176 syncSpellSlotsFromClass:188 updateSpellSlots:197 toggleSpellSlot:208 adjustSpellSlots:219 restoreAllSlots:230 setSpellVersion:241 _syncSpellVersionLock:252 setSpellClass:261 _charIsThirdCaster:270 _charSpellClassKey:276 _charMaxCastableLevel:287 _defaultSpellVersion:295 toggleSpellOnlyAdded:301 _renderSpellOnlyAdded:305 _spellPrepRoom:317 _spellPrepPending:323 _renderSpellPrepAll:329 prepareAllSpells:336 openSpellSearch:353 markCharOwnClassFilter:380 closeSpellSearch:409 _featPickCtx:420 featAddFixedSpells:435 openFeatSpellPicker:461 _featPickProgressText:478 _renderFeatPickBar:484 featPickSetClass:505 _featPickCandidates:513 _renderFeatPickList:523 addFeatSpell:554 removeFeatSpell:574 _parseSpellClassList:597 _syncNewSpellClassChips:601 toggleNewSpellClass:608 _fillNewSpellDamageTypes:633 _toggleHidden:640 updateNewSpellMechFields:648 _hbFormulaCheck:663 _collectHbEffect:672 _spellIdArg:710 _findHomebrewSpell:716 openAddSpellForm:724 _syncCustomSpellAcrossChars:806 _purgeCustomSpellFromChars:824 deleteCustomSpell:843 _deleteCustomSpellConfirmed:852 closeAddSpellForm:866 submitNewSpell:870 renderSpellSearch:972 spellCompRu:1056 addSpell:1061 removeSpell:1097 toggleSpellCard:1111 renderMySpells:1116 _spellActiveBadgeText:1264 _spellActiveBadgeHtml:1268 updateSpellActiveBadges:1271 _prepEntries:1294 _spellPrepEntry:1312 _prepLimit:1317 calcMaxPrepared:1333 _known2014:1340 calcMaxKnownSpells:1356 _knownSpellCount:1362 calcMaxCantrips:1372 isPrepClass:1381 _subclassSpellNames:1387 syncSubclassSpells:1420 spellNeedsPrep:1447 _preparedCount:1463 openSpellCardsMenu:1471 isSpellPrepared:1486 toggleSpellPrepared:1496 renderPrepCounter:1522 _castableSlotOptions:1575 _wizardPick:1600 _spellMasteryFree:1603 _signatureResId:1608 _arcanumResId:1615 castSpell:1625 _castSpellWithSlot:1646 _finishCast:1694 applyCastEffects:1744 _applyCastForm:1781 openCastVariantChooser:1794 pickCastVariant:1833 closeCastVariantChooser:1843 _applyCastSummon:1856 _nextCastInstanceId:1890 _replaceCastInstance:1898 _ensureCastInstance:1928 _applyCastDamage:1948 _rollCastDamage:1975 _startCastRepeat:2045 castRepeatDamage:2059 _applyCastDebuff:2084 castSpellAttackMod:2125 castStatMod:2133 _agonizingBonus:2155 _applyCastHeal:2174 _castHealApply:2198 _applyCastTempHp:2204 applyCastTempHp:2221 _applyCastHpMaxBonus:2235 openCastChooser:2255 closeCastChooser:2276 canCastAsRitual:2289 castRitual:2311 cancelRitual:2350

**app-sync.js** (696 строк, 46 функций)  
_syncLog:22 _syncEnabled:26 _syncRedirectUri:30 _syncDevice:34 _syncGetAuth:41 _syncSetAuth:48 _syncTokenValid:55 syncSignIn:59 syncSignOut:76 syncTurnOff:87 _syncConsumeHash:110 _driveFetch:146 _driveList:160 _driveFind:167 _driveRead:171 _syncCheckDoc:180 _driveWrite:190 _syncLoadState:207 _syncSaveState:215 syncTombstone:219 _syncExpired:227 syncSchedule:233 _syncUserSpells:240 _syncHashes:245 _syncKeepLive:255 _syncNameDupes:275 _syncAskDupes:282 _syncDestructive:293 lost:294 _syncApply:302 _syncFixChar:332 _syncMergeExtra:337 _syncRun:348 syncNow:416 syncOverwrite:470 _syncStable:480 _syncHashStr:488 syncHashChar:497 _syncClone:499 _syncUnpackChar:501 _syncPackChar:507 _syncMergeList:513 syncMerge:545 _syncBtn:639 _syncTimeLabel:648 renderSyncRow:655

**app-ui.js** (1586 строк, 98 функций)  
injectSkeletons:12 firstLoadSkeleton:28 highlightMatch:39 renderDeityDatalist:58 openAvatarModal:76 closeAvatarModal:95 handleAvatarFile:98 applyAvatarFromUrl:124 applyAvatar:133 removeAvatar:151 renderSheetAvatar:170 prefersReducedMotion:186 animateCountUp:192 tick:200 _reportError:223 swProgressToast:254 swProgressToastRemove:267 swInstallFailed:271 swWatchFirstInstall:284 swRegister:314 swTelegramBlock:349 swSupportBlock:360 showUpdateModal:372 later:398 onKey:405 checkWhatsNew:415 showWhatsNewModal:427 toggleAccordion:464 initCharResources:484 getResourceMax:493 getCharResourceDefs:526 currentDieSize:556 crRow:568 crRestoreLabel:581 crResourceRow:597 crRecoveryHint:667 crResName:672 crFlexActs:681 _crFlexContext:700 _crFlexDone:710 flexSlotToPoints:717 flexPointsToSlot:731 crPointRecoveryAmount:750 crPointRecoveryActs:755 recoverPointsByResource:761 crPortentRolls:781 crPortentMeta:785 crPortentActs:791 _crPortentContext:797 crRollPortent:807 usePortent:814 crSlotRecoveryBudget:829 crSlotRecoveryActs:833 recoverSlotByResource:848 crPassiveNotes:874 rollSneakAttack:883 rollResourceDie:907 crManeuverRows:926 crRowsHtml:943 crSetRows:980 renderClassResources:995 spendResource:1013 resourceEffectOn:1034 resourceEffectOff:1042 resetResource:1049 toggleResourcePip:1059 resourceRollOnSpend:1084 resetResourcesByRest:1097 getJournal:1147 addJournalEntry:1152 filterJournal:1174 renderJournal:1181 deleteJournalEntry:1217 openAddJournalEntry:1226 closeAddJournalEntry:1231 saveJournalEntry:1234 getCompanions:1254 renderCompanions:1259 companionHP:1304 buildFamiliarFormOptions:1317 onCompanionTypeChange:1329 applyFamiliarForm:1337 openAddCompanionModal:1349 summonFamiliar:1366 openPrefilledCompanionModal:1376 openEditCompanionModal:1387 closeAddCompanionModal:1407 saveCompanion:1410 deleteCompanion:1435 switchProfilesTab:1451 clipChangelogText:1466 expandChangelogItem:1477 clCleanText:1489 renderChangelog:1495 openItemRef:1543 closeItemRef:1549 switchItemRef:1554 _syncHeaderHeight:1572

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

**version.js** (257 строк)  
APP_VERSION:9 APP_VERSION_DATE:10 APP_CHANGELOG_RECENT:12

**data.js** (3978 строк)  
_ASI:7 _FEAT:8 SCHEMA_VERSION:29 DAMAGE_TYPES:32 DEFAULT_CHARACTER:39 FAMILIAR_FORMS:131 SAVES_DATA:153 CONDITIONS:162 EFFECTS_DATA:185 CLASS_FEATURES:240 SPELL_PREP_CLASSES:511 CANTRIPS_KNOWN_2014:520 SPELLS_KNOWN_2014:531 SPELL_SLOTS_BY_LEVEL:540 CLASS_HIT_DICE:624 SUBCLASSES:631 SOURCE_LABELS:652 SUBCLASS_SOURCE:679 SUBCLASS_CREDIT:739 BOOK_CODES:758 _booksOffCache:761 CLASS_SPELL_STAT:824 CLASS_SPELL_LIST_KEY:829 CLASS_SOURCE:835 SUBCLASS_LEVEL:852 SUBCLASS_FEATURES:869 WEAPON_PRESETS:1692 ITEM_ICONS:1736 CATEGORY_NAMES:1737 GEAR_PACKS:1746 RACE_DATA:1841 BACKGROUND_SKILLS:2458 BACKGROUND_ALIASES:2537 DEITY_ALIGN_LABELS:2550 DEITIES_DATA:2555 LANGUAGE_CATALOG:2623 RACE_LANGUAGES:2660 CLASS_LANGUAGES:2762 TOOL_CATALOG:2768 RACE_TOOLS:2824 CLASS_TOOLS:2836 SUBCLASS_LANGUAGES:2845 SUBCLASS_TOOLS:2868 RACE_ARMOR:2897 RACE_WEAPONS_SPECIFIC:2903 RACE_BONUS_FEATS:2919 RACE_BONUS_FEATS_2024:2920 RACE_STAT_PICKS:2921 RACE_SKILL_PICKS:2929 RACE_SKILL_FROM:2932 RACE_FLEX_STATS:2943 RACE_VARIABLE_TRAIT:2957 RACE_FIXED_SKILLS:2959 CLASS_WEAPONS_SPECIFIC:2970 RACE_NAME_POOLS:2983 RACE_NAME_GROUP:3025 SUBCLASS_ARMOR:3040 ARMOR_PRESETS:3076 skills:3093 ABILITY_INFO:3106 CLASS_SKILL_OPTIONS:3146 CLASS_SKILL_COUNT:3162 CLASS_SKILL_MC_COUNT:3163 CLASS_ARMOR_PROFS:3166 CLASS_RESOURCES:3187 ASI_LEVELS:3375 XP_THRESHOLDS:3383 APP_TELEGRAM_URL:3394 APP_BOOSTY_URL:3395 FEATS_DATA:3416 CASTER_TYPE:3742 THIRD_CASTER_SUBCLASSES:3752 THIRD_CASTER_SLOTS:3759 MULTICLASS_SPELL_SLOTS:3770 MULTICLASS_PREREQUISITES:3795 MULTICLASS_PROFICIENCIES:3814 EDITION_DATA:3844

**spells.js** (13819 строк)  
SPELLS_BASE:7

**spell-effects.js** (933 строк)  
SPELL_EFFECTS:71 SPELL_EFFECT_NAMES_PH24:723

**start-equip-2014.js** (438 строк)  
CLASS_START_EQUIP_2014:9 BG_START_EQUIP_2014:76 CLASS_START_EQUIP_2024:123 _START_PICK_LABELS:140 _startSel:185

**class-choices.js** (1000 строк)  
FIGHTING_STYLES:10 SORCERER_METAMAGIC:20 WARLOCK_PACT_BOONS:32 WARLOCK_INVOCATIONS:40 FAVORED_ENEMIES:76 FAVORED_TERRAINS:94 ARTIFICER_INFUSIONS:106 ARTIFICER_REPLICA_ITEMS:125 CLASS_CHOICES:184 CC_REQ_SPELL_NAMES:462 ccModalState:654

**subclass-choices-data.js** (1196 строк)  
BATTLE_MASTER_MANEUVERS:6 HUNTER_PREY:26 HUNTER_DEFENSIVE:32 HUNTER_MULTIATTACK:38 HUNTER_SUPERIOR:43 TOTEM_SPIRIT:50 TOTEM_ASPECT:56 TOTEM_ATTUNEMENT:62 DRACONIC_ANCESTRY:69 ELEMENTAL_DISCIPLINES:83 STORM_HERALD_AURA:103 ARCANE_SHOTS:110 KENSEI_WEAPONS:122 LIVING_WEAPON_DISCIPLINES:134 LIVING_WEAPON_PERFECT_FORM:140 RUNE_KNIGHT_RUNES:148 ARCANA_CANTRIPS:166 ARCANA_MASTERY:167 GIANT_CANTRIPS:178 ARMORER_MODELS:182 SUBCLASS_CHOICES:187 SUBCLASS_RESOURCES:490

**changelog-data.js** (4766 строк)  
APP_CHANGELOG_OLD:5 APP_CHANGELOG:4765

