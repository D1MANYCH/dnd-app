# Карта кода

Сгенерировано `node tools/gen-map.js` — руками не править, перегенерировать после
крупных правок `style.css`, `index.html` или добавления функций.

Как пользоваться: найти нужный диапазон здесь → `Read` с `offset`/`limit` по нему,
вместо чтения файла целиком или разведочных grep. Сам этот файл тоже читается
диапазонами — оглавление ниже указывает строки внутри map.md.

## Оглавление

| Раздел / файл | Строки в map.md |
|---|---|
| style.css — секции | 66–182 |
| index.html — блоки верхнего уровня (`#id:строки`) | 183–230 |
| Функции по файлам (`имя:строка`) | 231–340 |
|   rules.js | 233–235 |
|   app-asi.js | 236–238 |
|   app-backup.js | 239–241 |
|   app-builds.js | 242–244 |
|   app-cast-effects.js | 245–247 |
|   app-combat.js | 248–250 |
|   app-conditions.js | 251–253 |
|   app-core.js | 254–256 |
|   app-craft-env.js | 257–259 |
|   app-craft.js | 260–262 |
|   app-creator.js | 263–265 |
|   app-desktop.js | 266–268 |
|   app-dice.js | 269–271 |
|   app-help.js | 272–274 |
|   app-home.js | 275–277 |
|   app-hp.js | 278–280 |
|   app-inventory.js | 281–283 |
|   app-io.js | 284–286 |
|   app-log.js | 287–289 |
|   app-migrate.js | 290–292 |
|   app-notes.js | 293–295 |
|   app-party.js | 296–298 |
|   app-pdf.js | 299–301 |
|   app-proficiencies.js | 302–304 |
|   app-progress.js | 305–307 |
|   app-settings.js | 308–310 |
|   app-sheet2.js | 311–313 |
|   app-spells.js | 314–316 |
|   app-sync.js | 317–319 |
|   app-ui.js | 320–322 |
|   app-wiki.js | 323–325 |
|   app-wildshape.js | 326–328 |
|   bg-space.js | 329–331 |
|   dice-arena-bg.js | 332–334 |
|   history-stack.js | 335–337 |
|   icons.js | 338–340 |
| Данные — константы верхнего уровня (`имя:строка`) | 341–372 |
|   version.js | 343–345 |
|   data.js | 346–348 |
|   spells.js | 349–351 |
|   spell-effects.js | 352–354 |
|   start-equip-2014.js | 355–357 |
|   class-choices.js | 358–360 |
|   subclass-choices-data.js | 361–363 |
|   changelog-data.js | 364–366 |
|   crafting-data.js | 367–369 |
|   crafting-rules.js | 370–372 |


## style.css — секции

| Строки | Секция |
|---|---|
| 1–19 | style.css — Стили D&D 5e Character Sheet |
| 20–161 | Design tokens (R1) |
| 162–164 | Алиасы старых переменных (совместимость) |
| 165–175 | THEME-4: компонентные токены базового хрома |
| 176–182 | THEME-5: компонентные токены фичевых зон (партия B) |
| 183–255 | MENU-1: главный экран — плашка героя, меню приключения, слот под арт |
| 256–300 | UI-4. Плотность интерфейса (compact / standard / cozy) |
| 301–426 | UI-1. Светлая тема v3 — адаптив + атмосферный фон |
| 427–523 | UI-2. Пресеты акцента (8 цветов) |
| 524–675 | Override'ы для блоков с захардкоженным rgba(255,255,255,*) |
| 676–1051 | STYLE-8M-2: СТРАНИЦА-ЭКРАН. |
| 1052–1057 | R2. Базовые компоненты |
| 1058–1185 | UI-2. Кнопки v3 + анимации (общая секция, обе темы) |
| 1186–1331 | UI-3. Desktop/tablet layout (≥1024px) |
| 1332–1520 | UI5-4: ПК — многоколоночная раскладка листа |
| 1521–1603 | /R2 |
| 1604–1771 | ЗАКРЕПЛЁННАЯ ПАНЕЛЬ СТАТУСА (R5: компактная одна строка) |
| 1772–1994 | HEADER (R5: back + name + hamburger) |
| 1995–2057 | КД АВТО-РАСЧЁТ |
| 2058–2121 | ФИЛЬТР-БАР (состояния и эффекты) |
| 2122–2184 | ВРЕМЕННЫЕ ЭФФЕКТЫ |
| 2185–2339 | УСЛОВИЯ |
| 2340–2481 | СПАСБРОСКИ |
| 2482–2609 | CLASS FEATURES |
| 2610–2649 | УБИРАЕМ СТРЕЛКИ |
| 2650–2756 | TAB NAV — 5 tabs + centered FAB dice |
| 2757–2865 | UX-5: лента последних бросков вне модалки |
| 2866–3001 | Плавающий чип активных эффектов заклинаний (char.activeSpellEffects). |
| 3002–3021 | HAMBURGER BUTTON |
| 3022–3064 | SIDE DRAWER |
| 3065–3444 | STYLE-8L: сайдбар в языке встречающего экрана |
| 3445–3492 | MENU-8/9: встречающий экран во всё окно. |
| 3493–3585 | MENU-2: плашка последнего героя. |
| 3586–3762 | MENU-3: меню приключения. |
| 3763–3832 | MENU-11: адаптив встречающего экрана, доступность, спокойное движение. |
| 3833–3833 | INVENTORY |
| 3834–3864 | INVENTORY — WEIGHT BAR |
| 3865–3887 | INVENTORY — BACKPACK HEADER |
| 3888–3928 | INVENTORY — FILTERS |
| 3929–4087 | INVENTORY — ITEM CARDS |
| 4088–4407 | COINS — BIG NUMBER CARD GRID |
| 4408–4706 | MODALS |
| 4707–4715 | DICE |
| 4716–5214 | v3.18: DICE MODAL — новый UX (header tools + 2-col body + popovers) |
| 5215–5945 | OTHER STYLES |
| 5946–6016 | HP DISPLAY BLOCK |
| 6017–6040 | MOBILE OPTIMIZATION |
| 6041–6175 | LEVEL UP (STYLE-8M-3: экран, а не модалка) |
| 6176–6206 | HP TOAST (snackbar) |
| 6207–6240 | HP HISTORY (STYLE-8M-4: экран, а не модалка) |
| 6241–6297 | Confirm Modal |
| 6298–6675 | ⚔️ ОТРЯД & БОЙ |
| 6676–6907 | RACIAL BONUS BAR |
| 6908–7016 | COMPACT STATS GRID |
| 7017–7260 | UI6-4: ЛИСТ ХАРАКТЕРИСТИК — режимы «2024» / «Классический». |
| 7261–7312 | Режим «Классический»: регион эмулирует сетку 6/3, карточки — |
| 7313–7360 | UI-fix: телефон (≤767px) + вид 2024 — компактные карточки в 2 колонки. |
| 7361–7465 | COMPACT SKILLS |
| 7466–7507 | UI5-5: МОБИЛЬНЫЕ ТАЧ-ТАРГЕТЫ (≥44px) |
| 7508–7579 | ACCORDION |
| 7580–7586 | CLASS RESOURCES |
| 7587–7683 | ASI MODAL |
| 7684–7851 | APP VERSION |
| 7852–7861 | COMPANIONS |
| 7862–7911 | FEATS LIST IN ASI |
| 7912–8157 | PROFILES TABS (Чейнджлог) |
| 8158–8233 | TAKEN FEATS |
| 8234–8426 | SW UPDATE MODAL |
| 8427–8472 | УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ |
| 8473–8621 | INVENTORY SLOTS SYSTEM |
| 8622–8826 | HELP / ONBOARDING (HELP-1) — табовый help-центр. |
| 8827–9009 | HELP-3 — Приветствие первого запуска (#welcome-modal) |
| 9010–9159 | HELP-4 — Движок интерактивного тура (подсветка). |
| 9160–9229 | 3D DICE CUBE |
| 9230–9572 | FEAT-LOG: панель журнала сессии (выезжает справа) |
| 9573–9646 | DESKTOP LAYOUT — centered max-width |
| 9647–9671 | INSPIRATION |
| 9672–9711 | CONCENTRATION |
| 9712–10232 | WEAPON CARDS WITH ROLL BUTTONS |
| 10233–10327 | ПОПАП РЕЖИМА БРОСКА (Преимущество / Помеха) |
| 10328–10388 | СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ |
| 10389–10410 | БОЙ ДВУМЯ ОРУЖИЯМИ (Two-Weapon Fighting) |
| 10411–10523 | КЛАССОВЫЕ ВЫБОРЫ — карточки в asi-container |
| 10524–10551 | R6: Ассеты (декор) |
| 10552–11419 | 📝 Вкладка «Записи по персонажу» — фаза N2 |
| 11420–11503 | STYLE-4b: кнопки, которым ширину давал элементный button{width:100%}. |
| 11504–11512 | BUGFIX-6: мобильная вёрстка (≤540px) |
| 11513–11570 | UI-13: доступ к настройкам и усиление back-кнопки |
| 11571–11889 | UI-10. Skeleton-лоадеры + подсветка совпадений поиска |
| 11890–11916 | UI5-6: ПОЛИРОВКА — единый фокус клавиатуры + шевроны аккордеонов |
| 11917–11942 | Светлая тема: цветные акценты, подобранные под тёмный фон и |
| 11943–12025 | Дымка v5: чипы состояний, мини-индикаторы, SVG-иконки |
| 12026–13028 | STYLE-5: одна поверхность для всех карточек-контейнеров. |
| 13029–13084 | MOTION: переходы между экранами и под-меню встречающего экрана. |
| 13085–13180 | STYLE-8a2 · «Лист»: блок характеристик — реестр |
| 13181–13512 | DISC-1 · Ромб раскрытия |
| 13513–14047 | STYLE-8a2 · остальной «Лист» в языке встречающего экрана |
| 14048–14159 | LVL-2 · Экран «Развитие» (#screen-progress) |
| 14160–14304 | LVL-3 · Раздел «Класс и развитие» на листе и дубль ресурсов в «Бою» |
| 14305–14505 | STYLE-8b3: список «Мои заклинания» — рецепт «Сумки» + чип действия |
| 14506–14514 | STYLE-8b3-fix: срезанный ромб |
| 14515–14781 | STYLE-8b3b: два оставшихся блока «Магии» |
| 14782–15242 | STYLE-8d2 · Вкладка «Бой» в языке встречающего экрана |
| 15243–15277 | STYLE-8M-3: ОКНА-ЭКРАНЫ, ДОЗАХОД — «Повышение уровня», «Отдых», |
| 15278–17043 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |
| 17044–17289 | ГОТ-1: оформление «Готика» (проба) — всё под :root[data-got] (ключ dnd_got, атрибут data-got на <html>). |
| 17290–17492 | ГОТ-2: выбор персонажа — колода карт. Гравюры классов (assets/got/cls) |
| 17493–17568 | ГОТ-3: значки — гравюры (assets/got/ico, маски белого штриха). |
| 17569–17652 | ГОТ-4: комнаты разделов |
| 17653–17774 | ГОТ-6: хром и окна |
| 17775–17841 | ГОТ-8: правки хрома по арт-критику ГОТ-7 |
| 17842–17916 | ГОТ-9: свои картинки 16:9 для ПК (главная и комнаты, обе темы) |

## index.html — блоки верхнего уровня (`#id:строки`)

#bgGlass:98-99 #conditions-popup-overlay:100-100 #conditions-popup:101-105 #conditions-popup-list:106-109 #drawer-overlay:110-111 #side-drawer:112-150 #screen-settings:151-250 #header-autohide-row:251-267  
#wake-lock-row:268-298 #edition-row:299-328 #install-row:329-339 #welcome-modal:340-344 #welcome-step-1:345-363 #welcome-step-2:364-398 #header-avatar:399-404 #status-bar:405-408  
#status-inspiration:409-409 #status-concentration:410-412 #status-ritual:413-415 #status-conditions-btn:416-429 #screen-home:430-432 #home-art:433-460 #home-sub-new:461-516 #home-install:517-524  
#home-hero:525-525 #home-hero-emblem:526-529 #home-hero-sub:530-530 #home-hero-chips:531-541 #screen-characters:542-561 #char-select-bar:562-589 #char-hero:590-590 #char-hero-emblem:591-594  
#char-hero-sub:595-595 #char-hero-chips:596-596 #char-hero-actions:597-605 #screen-data:606-622 #backup-panel:623-627 #backup-list:628-629 #sync-row:630-630 #storage-status:631-643  
#screen-about:644-647 #app-version-row:648-655 #ptab-info:656-663 #app-links-row:664-667 #app-legal-note:668-673 #ptab-changelog:674-679 #changelog-list:680-686 #screen-character:687-687  
#tab-sheet:688-690 #creation-wizard-banner:691-698 #cw-edition-row:699-708 #cw-validation:709-711 #basic-locked-bar:712-721 #creation-todo:722-731 #sheet-avatar:732-744 #char-build-badge-wrap:745-759  
#char-class-mc:760-784 #char-subclass-rec:785-785 #char-subclass-mc:786-994 #char-books:995-999 #race-bonus-display:1000-1000 #race-extras-panel:1001-1001 #class-skills-panel:1002-1003 #background-feature-display:1004-1005  
#bg-extras-panel:1006-1049 #abilgen-row:1050-1056 #stats-collapse-btn:1057-1064 #abilities-region:1065-1068 #proficiency-bonus-2024:1069-1070 #insp-card-2024:1071-1080 #abil-col-1:1081-1081 #stat-block-str:1082-1083  
#mod-str:1084-1090 #abil-save-slot-str:1091-1091 #abil-skills-slot-str:1092-1094 #stat-block-dex:1095-1096 #mod-dex:1097-1103 #abil-save-slot-dex:1104-1104 #abil-skills-slot-dex:1105-1107 #stat-block-int:1108-1109  
#mod-int:1110-1116 #abil-save-slot-int:1117-1117 #abil-skills-slot-int:1118-1121 #abil-col-2:1122-1122 #stat-block-con:1123-1124 #mod-con:1125-1131 #abil-save-slot-con:1132-1132 #abil-skills-slot-con:1133-1135  
#stat-block-wis:1136-1137 #mod-wis:1138-1144 #abil-save-slot-wis:1145-1145 #abil-skills-slot-wis:1146-1148 #stat-block-cha:1149-1150 #mod-cha:1151-1157 #abil-save-slot-cha:1158-1158 #abil-skills-slot-cha:1159-1172  
#saves-grid:1173-1182 #skills-container:1183-1185 #passive-perception:1186-1205 #ws-hp-banner:1206-1211 #hp-dmg-row:1212-1221 #hp-dmg-body:1222-1242 #death-saves-section:1243-1274 #hp-armor-body:1275-1317  
#hp-hd-body:1318-1331 #hp-rest-body:1332-1359 #class-dev-section:1360-1362 #cd-head:1363-1363 #cd-res:1364-1364 #cd-attn:1365-1366 #cd-about:1367-1375 #ac-formula:1376-1377  
#ac-modifiers:1378-1385 #conditions-grid:1386-1393 #injuries-body:1394-1401 #effects-grid:1402-1409 #resistances-container:1410-1418 #prof-card:1419-1422 #armor-prof-container:1423-1426 #weapon-prof-container:1427-1430  
#tools-container:1431-1434 #languages-container:1435-1442 #companions-list-sheet:1443-1455 #tab-progress:1456-1457 #pg-body:1458-1459 #tab-spells:1460-1462 #spell-stat-card:1463-1484 #spell-mod-display:1485-1490  
#spell-dc-display:1491-1496 #spell-attack-display:1497-1502 #spell-stats-by-class:1503-1514 #spell-slots-card:1515-1519 #spell-slots-visual:1520-1526 #concentration-block:1527-1544 #rd-find-spl-wrap:1545-1545 #prep-counter:1546-1546  
#my-spells-list:1547-1548 #rd-slot-strip:1549-1550 #tab-inventory:1551-1554 #rd-find-inv-wrap:1555-1571 #weight-fill:1572-1606 #inventory-list:1607-1611 #inv-coins-card:1612-1616 #rd-exch:1617-1627  
#inv-pouches:1628-1684 #tab-craft:1685-1686 #tab-notes:1687-1713 #notes-subtabs:1714-1715 #notes-main:1716-1717 #taken-feats-section:1718-1722 #taken-feats-list:1723-1726 #tab-party:1727-1736  
#my-char-card:1737-1750 #allies-list:1751-1765 #npcs-list:1766-1781 #monsters-list:1782-1793 #companions-list-world:1794-1804 #tab-battle:1805-1810 #weapons-list:1811-1813 #ws-card:1814-1816  
#saved-roll-form:1817-1823 #saved-roll-err:1824-1825 #saved-rolls-list:1826-1829 #battle-res-card:1830-1831 #battle-res-rows:1832-1833 #battle-setup-screen:1834-1844 #battle-setup-list:1845-1845 #battle-difficulty:1846-1849  
#battle-tracker-screen:1850-1854 #battle-turn-info:1855-1860 #battle-repeat-strip:1861-1861 #battle-tracker-list:1862-1871 #tab-rest:1872-1874 #rest-main-screen:1875-1876 #rest-card-short:1877-1879 #hit-dice-section:1880-1881  
#hit-dice-controls-total:1882-1886 #hit-dice-by-size:1887-1892 #rest-card-long:1893-1895 #rest-food-section:1896-1906 #rest-result-screen:1907-1909 #rest-result-details:1910-1919 #tab-journal:1920-1934 #journal-list:1935-1941  
#screen-itemref:1942-1944 #item-ref-tabs:1945-1950 #item-ref-weight:1951-1989 #item-ref-slots:1990-2021 #screen-dmref:2022-2024 #dm-ref-tabs:2025-2029 #dm-ref-ed:2030-2030 #dm-ref-cond:2031-2031  
#dm-ref-combat:2032-2032 #dm-ref-world:2033-2037 #screen-wiki:2038-2048 #wiki-jumps:2049-2050 #wiki-body:2051-2056 #screen-craft:2057-2059 #craft-root:2060-2064 #screen-wikiclass:2065-2069  
#wikiclass-edition-row:2070-2074 #wikiclass-body:2075-2080 #screen-wikilore:2081-2085 #wikilore-edition-row:2086-2090 #wikilore-body:2091-2096 #screen-help:2097-2118 #help-wiki-row:2119-2120 #help-about:2121-2144  
#help-start:2145-2169 #help-sheet:2170-2193 #help-progress:2194-2239 #help-spells:2240-2256 #help-inventory:2257-2269 #help-battle:2270-2294 #help-party:2295-2311 #help-notes:2312-2320  
#help-journal:2321-2329 #help-planes:2330-2357 #help-dice:2358-2369 #help-edition2024:2370-2409 #help-data:2410-2426 #help-marks:2427-2449 #conc-details-modal:2450-2460 #conc-detail-duration-row:2461-2468  
#conc-detail-desc-row:2469-2478 #add-journal-modal:2479-2502 #add-npc-modal:2503-2532 #add-ally-modal:2533-2570 #screen-monsters:2571-2583 #srd-monster-count:2584-2584 #srd-monster-results:2585-2589 #srd-npc-modal:2590-2599  
#srd-npc-count:2600-2600 #srd-npc-results:2601-2608 #screen-monsterform:2609-2646 #monster-cr-note:2647-2649 #monster-stats:2650-2651 #monster-saves:2652-2653 #monster-attacks:2654-2677 #screen-levelup:2678-2682  
#lu-screen-multiclass:2683-2684 #lu-mc-current-classes:2685-2687 #lu-mc-new-class:2688-2692 #lu-mc-prereq-warn:2693-2693 #lu-mc-subclass-row:2694-2702 #lu-screen-preview:2703-2735 #lu-slots-card:2736-2737 #lu-slots-info:2738-2741  
#lu-build-hint:2742-2742 #lu-features-container:2743-2751 #lu-screen-choices:2752-2753 #lu-choices-body:2754-2760 #lu-screen-result:2761-2762 #lu-result-title:2763-2763 #lu-result-body:2764-2770 #screen-wildshape:2771-2776  
#ws-limits:2777-2777 #ws-results:2778-2781 #screen-hphistory:2782-2784 #hp-history-list:2785-2790 #asi-modal:2791-2795 #asi-build-hint:2796-2810 #asi-feat-list:2811-2811 #asi-stat-grid:2812-2812  
#asi-preview:2813-2821 #class-choice-modal:2822-2837 #dice-modal:2838-2870 #dice-file-hint:2871-2871 #dice3d-result:2872-2883 #dice-result-display:2884-2897 #dice-pick-hint:2898-2898 #dice-mode-segment:2899-2903  
#dice-formula-panel:2904-2921 #dice-fan:2922-2930 #dice-popover-settings:2931-2978 #dice-popover-history:2979-2990 #dice-history:2991-2999 #screen-spellsearch:3000-3002 #spell-feat-bar:3003-3018 #spell-ver-filter:3019-3025  
#spell-class-filter:3026-3058 #class-filter-legend:3059-3060 #spell-search-count:3061-3063 #spell-search-results:3064-3067 #cast-spell-modal:3068-3072 #cast-spell-options:3073-3075 #add-spell-modal:3076-3115 #new-spell-target-row:3116-3120  
#new-spell-class-chips:3121-3167 #new-spell-mech-fields:3168-3172 #new-spell-mech-dmg-row:3173-3192 #new-spell-mech-half-row:3193-3195 #new-spell-mech-mod-row:3196-3206 #subclass-modal:3207-3217 #subclass-target-row:3218-3219 #subclass-features:3220-3228  
#item-modal:3229-3273 #item-armor-fields:3274-3292 #item-effects-rows:3293-3296 #new-item-target-row:3297-3303 #coin-exchange-modal:3304-3342 #exch-preview:3343-3349 #screen-magiccatalog:3350-3377 #magic-catalog-count:3378-3378  
#magic-catalog-list:3379-3382 #screen-gearcatalog:3383-3387 #gear-packs-list:3388-3401 #gear-catalog-count:3402-3402 #gear-catalog-list:3403-3407 #weapon-modal:3408-3411 #weapon-picker-section:3412-3414 #weapon-filter-chips:3415-3424  
#weapon-presets-list:3425-3425 #weapon-pick-bar:3426-3483 #new-weapon-target-row:3484-3490 #rd-quick-dock:3491-3491 #character-tabs:3492-3510 #quick-roll-strip:3511-3516 #qrs-list:3517-3527 #active-effects-panel:3528-3532  
#aef-list:3533-3539 #hp-toast-container:3540-3542 #add-companion-modal:3543-3559 #companion-familiar-row:3560-3580 #mob-sheet:3581-3584 #mob-sheet-list:3585-3588 #confirm-modal:3589-3602 #avatar-modal:3603-3606  
#avatar-modal-preview:3607-3634 #screen-builds:3635-3662 #bp-list:3663-3667 #screen-buildguide:3668-3670 #bg-body:3671-3675 #screen-buildplan:3676-3678 #bp-plan-body:3679-3683 #screen-abilityinfo:3684-3686  
#ai-body:3687-3691 #screen-abilgen:3692-3694 #ag-body:3695-3699 #screen-books:3700-3702 #books-body:3703-3707 #screen-homebrew:3708-3710 #homebrew-body:3711-3715 #screen-mclayout:3716-3718  
#ml-body:3719-3723 #screen-featureinfo:3724-3726 #fi-body:3727-3731 #screen-creator:3732-3734 #cr-progress:3735-3735 #cr-body:3736-3746 #app-log-panel:3747-3766 #app-log-list:3767-3974  
#notes-entry-modal:3975-4023  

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

**app-core.js** (2041 строк, 102 функций)  
$:8 fmtNum:10 getCurrentChar:15 openModal:17 _syncModalOpenFlag:26 closeModal:35 debounce:46 localDateStamp:69 migrateToMulticlass:80 syncClassFields:94 isMulticlass:102 getClassLabel:107 getClassLine:116 checkMulticlassPrereqs:126 check:129 autoFillItemWeight:173 setItemQty:190 _openFromLaunchParams:273 _craftPlural:285 renderCraftHub:286 openCraftScreen:302 _blockSaving:315 _loadCharsSafe:329 _onStorageChange:344 _stampCurrentCharUpdated:363 saveToLocal:377 initPersistentStorage:401 _formatStorageBytes:422 updateStorageStatus:430 currentScreenName:492 screenBack:498 _modalVisible:517 _closeOpenModals:520 headerBack:530 _rdScreenOpen:558 initRdScreens:561 _screenMotionOk:616 _screenGhostDrop:622 _screenGhostStart:634 _screenEnter:652 _purgeDraftChars:663 showScreen:676 updateHeaderTitle:792 syncDrawerHeader:846 switchTab:858 _rdSheetView:898 openDrawer:917 closeDrawer:930 showCharacterNav:942 hideCharacterNav:950 isInteractive:970 currentActiveTab:993 scrolledDown:1058 closeAction:1065 reset:1072 end:1105 createNewCharacter:1125 getClassColor:1148 getClassIcon:1164 gotArtStyle:1172 gotClassArtHtml:1175 getAbilityIcon:1182 getConditionIcon:1197 getConditionChipIcon:1221 getSpellClassIcon:1239 getSchoolSlug:1257 getSchoolIcon:1261 stripLeadingEmoji:1274 formatTimeAgo:1278 setCharSort:1292 setCharSearch:1299 duplicateCharacter:1303 exportOneCharacter:1315 toggleCharSelectMode:1327 _charSelectedList:1336 _updateCharSelectBar:1339 toggleCharSelected:1356 charSelectAll:1360 _charSelectEmptyToast:1365 exportSelectedCharacters:1368 duplicateSelectedCharacters:1375 deleteSelectedCharacters:1390 updateCharCounter:1408 onDragStart:1425 onDragOver:1426 onDrop:1427 renderCharacterList:1438 renderCharPlate:1536 deleteCharacter:1602 showConfirmModal:1616 safeSet:1670 safeSetChecked:1674 loadCharacter:1683 showToast:1878 showFieldError:1898 clearFieldError:1920 toastAddAction:1930 emptyStateHtml:1948 openHPHistory:1959 closeHPHistory:1987 updateVersionBlock:1992 forceAppUpdate:2023

**app-craft-env.js** (809 строк, 118 функций)  
$:12 SV:13 ED:14 day:15 pl:16 trH:17 rests:18 sg:19 encOff:20 E:21 pt:35 empty:36 restLeft:37 pcOf:40 chk:45 dcOf:51 dcWhy:52 chance:53 risk:55 crn:61 img:64 herb:69 trail:74 head:100 grows:104 place:109 sum:123 gotHtml:128 gotTxt:131 cardTxt:132 pick:143 known:150 lootHint:151 lootCh:155 fightHtml:156 cutHtml:163 take:167 toBattle:177 toTracker:186 runHtml:191 road:216 roadSet:234 longRest:241 lineOf:248 start:256 go:263 finish:274 M:287 money:293 igAll:294 rar:295 price:296 hd:297 buySum:298 stock:299 item:300 purse:301 setCoins:302 pay:308 gain:309 hagB:317 bagN:323 about:324 waitTxt:330 mkTile:331 tiles:336 seen:340 hagTxt:346 mkBar:347 mkRoll:355 mkTown:363 bar:375 mkBuyBar:380 focusQ:393 mkBuy:394 mkPick:406 sellSum:414 sells:415 mkSellTile:416 mkSell:421 mkSellBar:426 mkDoSell:434 knows:448 orderable:449 dep:450 mkOrd:451 mkOrdBar:463 mkOrdAct:468 mkClick:491 townSet:503 markup:511 seg:521 render:524 inert:557 home:561 open:562 close:574 act:580 FT:608 shown:609 fr:610 dn:611 frLim:612 stTxt:613 nextTxt:621 daysTxt:627 secOf:632 pass:633 tile:641 bagRender:648 sheetBody:660 sheetAct:681 openSheet:697 closeSheet:698 bagOpen:705 bagClose:715 bagMarkup:721 bagBind:732

**app-craft.js** (2389 строк, 251 функций)  
anDef:17 anLoad:18 dpr:25 anT:26 K:62 fmt:63 gp:64 plural:65 rgbOf:66 rgba:67 mixc:68 ease:69 back:70 now:71 rad:72 same:73 defaults:76 loadSV:80 svFor:106 saveSV:121 batchMax:129 batchN:130 isH:131 FT:132 eqNow:133 TU:147 UP:148 HP:149 known:157 learned:158 thinSet:159 recJ:160 parOf:161 catHas:162 curCh:164 condsOf:165 lockWhy:167 bookPlan:173 daysTxt:174 costLine:175 payBook:180 ownAt:196 hintCap:197 setEd:199 setLevel:200 seeSet:209 hzSee:215 markSeen:216 hzEff:219 hzText:229 ingLine:233 lineEff:234 qLow:240 forecast:241 statusText:251 cellText:267 btn:285 chk:288 markup:289 seg:316 stOf:330 catSec:331 byOrd:332 igImg:336 catImg:342 renderShelf:343 pickIng:360 hexAt:368 edge:373 dpath:378 star:379 tlabel:384 arcText:388 rock:397 poly:412 dot:418 crossMark:419 setCam:425 camTarget:435 geo:440 unitToHex:444 fit:450 paintRim:458 ringMarks:485 paintMap:505 fogCells:535 paintFog:545 drawTex:564 tween:570 wait:582 ripple:583 burst:584 swirl:588 dropIn:593 walkCells:602 bumpFx:614 resetAll:622 eqOk:637 canUse:644 doDrop:651 doStir:676 doWater:687 doStill:698 doSettle:709 settleAt:715 afterAct:723 hzLog:728 hazStep:730 renderHz:757 pourCtx:769 pourCalc:770 doPour:792 finishSpoiled:801 hzSum:807 payAndGive:814 giveInv:815 showResult:827 nbCap:859 nbUsed:860 nbLeft:861 bookEd:862 nbStack:864 nbParse:869 nbPast:876 nbFill:882 nbAdd:900 nbTo:901 nbScroll:902 nbCards:903 nbRender:925 nbBtn:954 nbInert:960 nbOpen:964 nbClose:972 nbIdle:978 nbGo:979 nbInit:1015 d20:1061 kitBonus:1062 chips:1063 potById:1064 bagEd:1065 guessText:1066 bookNote:1068 learn:1076 identAfterPour:1086 renderProbes:1099 openSheet:1105 closeSheet:1111 say:1116 renderSheet:1117 sheetAct:1143 identInit:1164 igS:1181 igEasy:1189 potKn:1190 igCat:1191 igCatKn:1192 kF:1193 kP:1194 igMark:1195 igZ:1196 igSteps:1202 igScan:1204 esc:1221 qDia:1222 bkPots:1223 bkCard:1237 bkCost:1246 autoBtn:1252 bkSay:1258 brewAuto:1259 knTer:1291 mkG:1294 knWhere:1295 knPic:1303 knTile:1304 knList:1305 knMap:1325 knMove:1335 knFresh:1340 knPage:1344 bkRender:1359 bkInert:1367 bkFocus:1371 subClose:1373 bkOpen:1379 bkClose:1388 knBack:1393 bkInit:1394 update:1427 fillRc:1452 rcEsc:1464 rcRow:1465 rcOpen:1470 rcClose:1480 rcInit:1481 fitRc:1491 syncSettings:1498 batchSeg:1504 sgn:1510 bindSettings:1511 liquidFx:1537 shader:1630 glOk:1636 liquidGL:1659 fireOk:1696 fireFx:1715 lockFx:1749 targetsFx:1754 hazardFx:1765 zoneFx:1781 trailFx:1798 hintFx:1805 ripplesFx:1819 markerFx:1836 pickFx:1850 txtFx:1855 fallFx:1859 kbInit:1873 kbPath:1877 kbColor:1882 flaskFx:1897 particlesFx:1942 frame:1957 startLoop:1992 cellInfo:1995 bindCanvas:2002 mqOn:2027 bindLayout:2028 bindActions:2045 stDiffNow:2076 stHzNow:2077 stTake:2079 stBrew:2087 stPot:2088 stMarkup:2094 stRender:2114 stInert:2137 stOpen:2141 stClose:2148 bookNeed:2155 stBookUpd:2160 bookPour:2177 stWorld:2198 stDraw:2213 stInit:2254 build:2284 bindChar:2319 warmPics:2333 putInv:2362

**app-creator.js** (1203 строк, 113 функций)  
_crChar:27 _crVisible:31 _crStepIndex:37 openCharOrCreator:43 editInCreator:49 creatorEditLeave:67 openCreator:78 creatorRender:88 creatorRefresh:115 _crSyncNext:119 creatorHostsPanels:131 creatorSpellRoom:136 _crLockIndex:145 _crRenderFrozen:150 _crGo:155 creatorNext:169 creatorPrev:176 creatorExit:179 creatorManual:182 _crLeaveToSheet:184 _crSetField:203 _crValidBase:213 _crSeg:218 _crRenderBase:231 creatorSetEdition:252 creatorSetName:259 creatorRollName:264 creatorSetGender:272 creatorSetLevel:277 _crCard:291 _crSelectOptions:299 _crRaceData:315 _crSpeciesSingles:320 _crValidRace:324 _crRaceMeta:331 _crRaceDesc:345 _crRenderRaceList:351 _crRenderRace:373 creatorRaceSearch:407 creatorPickRace:414 creatorPickSpeciesOpt:421 _crClassMeta:445 _crSubclassOpen:456 _crValidClass:461 _crBuildsFor:466 _crRenderClass:473 creatorPickClass:521 creatorPickSubclass:531 creatorPickBuild:538 _crBgDef:548 _crFeatName:552 _crValidBg:557 _crBgMeta:566 _crRenderBg:578 _crRenderBgStats:600 _crChip:637 creatorPickBg:641 creatorBgStatMode:648 creatorBgStat:649 creatorBgCustomStat:650 creatorBgCustomFeat:651 _crRenderAbil:659 _crAfterAbil:663 _crValidAbil:669 _crLeaveAbil:673 _crTodo:700 _crValidChoices:704 _crRenderChoices:706 _crAfterChoices:714 _crMount:725 _crUnmountPanels:736 creatorChoicesSync:749 _crTodoGo:764 _crGoTo:768 _crRenderMastery:778 creatorToggleMastery:790 _crRenderClassChoices:803 _crTargetLevel:821 _crLevelPending:823 _crValidLevels:827 _crRenderLevels:831 _crAfterLevels:839 creatorLevelsSync:855 creatorHpMode:873 creatorLevelUp:875 _crRollLevelHp:888 _crSpellRows:904 _crSpellRow:922 _crValidSpells:926 _crListRoom:931 _crBuildSpells:941 push:945 _crHasSpell:955 _crRenderSpells:959 _crRenderMySpells:986 creatorRemoveSpell:1008 creatorOpenSpells:1017 creatorToggleSpellPrep:1021 creatorAddBuildSpells:1031 _crGearTodo:1057 _crValidGear:1061 _crRenderGear:1063 creatorGearSync:1069 _crBgEquip24:1083 _crRenderPersona:1103 creatorSetAlign:1120 creatorSetDeity:1127 creatorPersonaGen:1129 creatorPersonaVariant:1136 put:1145 _crRenderSummary:1158 _crSummaryTodo:1184 _crGoStep:1195

**app-desktop.js** (524 строк, 15 функций)  
syncFromStatusBar:142 syncStrip:201 setRailOpen:212 syncRdToggles:219 _esc:239 _stripEmoji:245 _condIcon:249 setRowExpanded:255 collapseRow:261 renderRrConditions:263 renderRailSlots:309 renderRailConc:351 updateRailHpRow:366 rrApplyHP:381 init:394

**app-dice.js** (1724 строк, 84 функций)  
openDiceModal:6 _prewarmDiceBox:60 openDiceModalForRoll:75 closeDiceModal:82 _diceModalActive:98 showDiceRollOverlay:104 hideDiceRollOverlay:118 toggleDicePopover:126 closeDicePopovers:149 clearDiceHistory:159 _diceHistoryRefresh:175 resetDiceResult:181 _updateDiceHistoryBadge:193 rollCustomFormulaFromMain:206 diceInsertToken:210 diceFormulaBackspace:216 setDiceMode:235 rollDiceWithSelectedMode:242 rollDice:246 _quickRollCompute:341 _quickRollModStr:360 _emitDiceRolled:366 _setDiceSettled:374 _setSettledDice:384 _quickRollRecord:401 _quickRollInfoText:408 _quickRollToastText:415 _rollSrc:433 quickRoll:440 renderQuickRollStrip:501 updateQuickRollStripVisibility:524 dismissQuickRollStrip:540 openDiceRollHistory:545 drawDiceSVG:558 _waitDiceBoxModule:577 _diceLsGet:597 _getAccentColor:605 _getDiceTheme:624 _diceGotDefault:632 _getDiceThemeColor:637 setDiceTheme:641 _syncDiceThemeButtons:647 _getDiceBg:657 setDiceBg:664 _syncDiceBgButtons:670 _diceDbg:680 _initDiceBox:685 _diceFaceValue:780 animateDice3d:802 animateDice2d:1006 buildDie:1032 tick:1100 _applyDiceCritGlow:1123 parseDiceFormula:1144 _formulaCanon:1180 _renderFormulaResult:1192 rollFormula:1228 _rollFormulaFrom:1310 _diceFieldErrOpts:1325 diceFormulaBlur:1331 rollCustomFormula:1341 renderDiceHistory:1344 createParticles:1370 _diceShapeSvg:1404 renderDiceFan:1411 _paintSelectedDie:1430 _diceHeroSvg:1454 _paintDiceMode:1464 selectDie:1479 rollSelectedDie:1498 toggleDiceFormulaPanel:1507 _savedRollFormula:1526 _savedRollsClean:1529 _savedRollNewId:1544 _savedRollLabel:1547 renderSavedRolls:1551 savedRollRoll:1571 savedRollTap:1578 savedRollEdit:1594 savedRollCancel:1611 savedRollSubmit:1616 savedRollDelete:1637 savedRollFromDice:1655 _diceHotkeys:1676

**app-help.js** (1396 строк, 60 функций)  
openHelp:12 openTabHelp:19 closeHelp:27 switchHelpSection:46 getHelpFlag:111 setHelpFlag:115 welcomeGoStep:121 showWelcome:131 closeWelcome:138 welcomeContinue:144 welcomeSkipExperienced:150 welcomeBack:156 welcomeFinish:163 dismissWelcome:196 maybeShowWelcome:199 restartOnboarding:204 _tourWide:241 _ensureTourDom:244 _resolveTarget:285 _tourFirstVisible:300 _tourAnyModalVisible:320 _tourModalOpen:326 _tourStartWhenClear:338 startTour:350 startListTour:363 startSheetTour:367 _tourTyping:379 maybeStartSheetTour:384 startCreatorTour:407 maybeStartCreatorTour:412 _buildCreatorSteps:424 _leaveHelpForTour:435 restartTour:442 startTabTour:471 maybeStartTabTour:490 tourNext:517 tourPrev:522 endTour:528 _showTourStep:538 _setBox:602 _computeTourBoxes:618 snap:620 corner:633 _layoutTourCorners:655 _layoutTour:672 rectOf:689 _onTourKey:815 _onTourReflow:821 _bindTourGlobal:827 _unbindTourGlobal:832 _buildListSteps:843 _buildSheetSteps:893 _buildStatsSteps:1003 _buildProgressSteps:1044 _buildSpellsSteps:1102 _buildInventorySteps:1145 _buildBattleSteps:1191 _buildNotesSteps:1266 _buildPartySteps:1307 _buildJournalSteps:1365

**app-home.js** (289 строк, 16 функций)  
getLastCharacter:22 _homeCantripCount:34 _homeHeroChips:48 _homePlural:68 _homeHeroSig:80 _homeHeroSubtitle:92 renderHomeHero:109 _homeSyncMenu:178 toggleHomeSection:204 homeContinue:221 openDataModal:233 closeDataModal:238 homeExportPdf:248 openAboutModal:262 closeAboutModal:269 _homeSyncContinue:274

**app-hp.js** (2150 строк, 76 функций)  
openRestModal:6 closeRestModal:13 showRestMain:19 showShortRestInfo:34 showLongRestInfo:35 selectRestType:37 _restResNames:54 _restResLine:73 _restSlotsSpent:79 _restRecoveries:86 _restRecoveryHtml:99 _restRefreshRecovery:104 _renderRestPreview:108 _restHasSlots:146 showRestResult:152 adjustHitDice:162 _restHitDiceChosen:174 adjustHitDiceSize:181 updateHitDiceInfo:188 _restCraft:222 confirmRest:242 openLevelUpModal:340 _showMulticlassScreen:371 luPickAnotherClass:416 openMulticlassNewClass:423 confirmMulticlassNewClass:482 _showLevelUpPreview:493 closeLevelUpModal:677 confirmLevelUp:690 _luShowResult:825 luFinishChoices:891 luRefreshChoices:903 luSetSubclass:910 luApplyFeatById:930 luApplyAsi:976 _luFeatChoiceAt:997 _luChoiceOpensAt:1006 _luSub:1012 _ccDefsFor:1016 _luAsiDone:1027 _luBuildFor:1033 luApplyAllRecommendations:1039 _luSpellGainParts:1161 pluralRu:1166 delta:1170 _luResMap:1191 luBuildChoicesScreen:1202 recBadge:1212 luAddRecommendedSpells:1372 luGoToSpellsTab:1400 openLevelDownConfirm:1412 confirmLevelDown:1457 loadDeathSaves:1490 toggleDeathSave:1534 resetDeathSaves:1551 updateHPDisplay:1564 hpToggleRow:1656 hpSetRowOpen:1665 updateHPSummary:1673 updateHPRows:1737 quickHP:1755 setHPAbsolute:1881 addHPHistory:1906 _hpUndoPrepare:1923 _hpUndoConcSnap:1943 _hpUndoConcRestore:1960 undoHPChange:1983 showHPToast:2013 applyCustomHP:2031 saveTempHP:2048 rollHitDieQuick:2062 renderHitDiceIcons:2094 rollDeathSave:2108 _luSlotPart:2139 _luIsPact:2142 _luPactPart:2143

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

**app-settings.js** (1669 строк, 136 функций)  
_getTheme:8 _isEffectiveLight:15 _resolveTheme:22 _applyTheme:27 setTheme:42 _syncThemeButtons:48 _getAccent:59 _applyAccent:66 setAccent:73 _syncAccentButtons:85 _getAutoAccent:116 _accentForClass:128 _applyClassAccent:131 _refreshAccent:134 setAutoAccent:142 _syncAutoAccentToggle:147 getEdition:163 setEdition:171 _syncEditionButtons:180 _getStatsLayout:197 _applyStatsLayout:204 _statsInCards:211 _statsRowTarget:215 _placeStatRows:233 setStatsLayout:256 _syncStatsLayoutButtons:263 _getSheetLock:277 setSheetLock:281 _syncSheetLockButtons:286 _wakeLockSupported:297 _getWakeLockOn:298 _applyWakeLock:302 setWakeLock:317 _syncWakeLockButtons:322 _getHeaderAutohideOn:332 setHeaderAutohide:335 _syncHeaderAutohideButtons:340 _getTrackXpOn:348 _applyTrackXp:351 setTrackXp:354 _syncTrackXpButtons:359 _getAttackDamageOn:380 setAttackDamage:383 _syncAttackDamageButtons:387 isEditionSplit:396 setEditionSplit:399 _syncEditionSplitButtons:404 openBooksScreen:414 _bookRowHtml:418 _renderBooksScreen:428 setBookOn:460 setBooksPreset:466 _afterBooksChange:475 _syncBooksSummary:487 hbSetTab:503 hbCatalogLoad:508 hbCatalogInstall:516 _hbCatalogHtml:523 openHomebrewScreen:547 _hbCurrentChar:553 _renderHomebrewScreen:556 _hbSkillFormHtml:624 hbSkillToggle:645 hbSkillSave:651 hbSkillDelete:670 _hbClassSources:690 _hbClassFormHtml:700 hbClassOpen:760 hbClassClose:767 hbClassPick:771 _hbClassRead:778 _hbClassAfterSave:801 hbClassSave:808 hbClassDelete:842 _hbRaceSources:856 _hbRaceFormHtml:866 hbRaceOpen:926 hbRaceClose:934 hbRacePick:938 _hbRaceRead:945 _hbRaceAfterSave:972 hbRaceSave:988 hbRaceDelete:1021 _hbBuildFormHtml:1034 hbBuildOpen:1058 hbBuildClose:1068 hbBuildSave:1072 hbToggleNew:1100 hbCreatePack:1106 hbSetPackOn:1115 hbDeletePack:1119 hbPackLink:1125 hbImportPack:1154 hbImportPackFile:1158 hbExtract:1166 _getStatsCollapsed:1185 _applyStatsCollapsed:1188 toggleStatsCollapsed:1193 _getStoredDensity:1207 _getDefaultDensity:1215 _getDensity:1222 _applyDensity:1225 setDensity:1229 _syncDensityButtons:1235 _onViewportDensityChange:1243 _getFontScale:1261 _applyFontScale:1268 setFontScale:1279 _syncFontScaleUi:1290 _getGlassAlpha:1305 _getGlassBlur:1312 _applyGlassAlpha:1319 _applyGlassBlur:1320 setGlassAlpha:1321 setGlassBlur:1331 _syncGlassUi:1340 _getSpaceMode:1389 _applySpaceBg:1396 _isGot:1416 setGot:1417 _syncGotButtons:1424 _applyGotBg:1443 rnd:1459 setSpaceMode:1479 _syncSpaceButtons:1485 _spaceOnScroll:1504 _applyDymkaIcons:1532 _initAppLinks:1545 openSupportLink:1577 _isStandalone:1589 _isIos:1595 _installMode:1599 _syncInstallUi:1604 installApp:1617 openSettingsModal:1641 closeSettingsModal:1656

**app-sheet2.js** (590 строк, 27 функций)  
esc:15 fm:20 abName:21 listText:22 ensureNodes:30 render:83 build:104 hpBlock:256 restBlock:283 atkRow:291 weaponsBlock:302 diceBlock:314 slotsBlock:324 condBlock:340 buildBattle:346 buildRail:350 buildPersona:355 buildSpellHead:366 classFeatures:380 classResources:429 rollsHtml:464 closePop:485 outside:493 onKey:494 openPop:495 poolFormula:551 schedule:575

**app-spells.js** (2431 строк, 118 функций)  
toggleSpellStatRow:9 toggleEmptySlotLevels:20 renderSpellSlots:27 rdSlotStripToggle:108 rdSlotMax:112 renderRdSlotStrip:130 togglePactSlot:165 adjustPactSlots:176 syncSpellSlotsFromClass:188 updateSpellSlots:197 toggleSpellSlot:208 adjustSpellSlots:219 restoreAllSlots:230 setSpellVersion:241 _syncSpellVersionLock:252 setSpellClass:261 _charIsThirdCaster:270 _charSpellClassKey:276 _charMaxCastableLevel:287 _defaultSpellVersion:295 toggleSpellOnlyAdded:301 _renderSpellOnlyAdded:305 _spellPrepRoom:317 _spellPrepPending:323 _renderSpellPrepAll:329 prepareAllSpells:336 openSpellSearch:353 markCharOwnClassFilter:380 closeSpellSearch:409 _featPickCtx:420 featAddFixedSpells:435 openFeatSpellPicker:461 _featPickProgressText:478 _renderFeatPickBar:484 featPickSetClass:505 _featPickCandidates:513 _renderFeatPickList:523 addFeatSpell:554 removeFeatSpell:575 _parseSpellClassList:599 _syncNewSpellClassChips:603 toggleNewSpellClass:610 _fillNewSpellDamageTypes:635 _toggleHidden:642 updateNewSpellMechFields:650 _hbFormulaCheck:665 _collectHbEffect:674 _spellIdArg:712 _findHomebrewSpell:718 openAddSpellForm:726 _syncCustomSpellAcrossChars:808 _purgeCustomSpellFromChars:826 deleteCustomSpell:845 _deleteCustomSpellConfirmed:854 closeAddSpellForm:868 submitNewSpell:872 renderSpellSearch:974 spellCompRu:1066 _thirdCasterSchoolWarn:1074 addSpell:1093 removeSpell:1131 toggleSpellCard:1145 renderMySpells:1150 _spellActiveBadgeText:1298 _spellActiveBadgeHtml:1302 updateSpellActiveBadges:1305 _prepEntries:1328 _spellPrepEntry:1346 _prepLimit:1351 calcMaxPrepared:1367 _known2014:1374 calcMaxKnownSpells:1390 _knownSpellCount:1396 calcMaxCantrips:1406 isPrepClass:1432 _subclassSpellNames:1438 syncSubclassSpells:1473 spellNeedsPrep:1515 _preparedCount:1531 openSpellCardsMenu:1539 isSpellPrepared:1554 toggleSpellPrepared:1564 renderPrepCounter:1590 _castableSlotOptions:1644 _wizardPick:1669 _spellMasteryFree:1672 _signatureResId:1677 _arcanumResId:1684 castSpell:1694 _castSpellWithSlot:1715 _finishCast:1763 applyCastEffects:1813 _applyCastForm:1850 openCastVariantChooser:1863 pickCastVariant:1902 closeCastVariantChooser:1912 _applyCastSummon:1925 _nextCastInstanceId:1959 _replaceCastInstance:1967 _ensureCastInstance:1997 _applyCastDamage:2017 _rollCastDamage:2044 _startCastRepeat:2114 castRepeatDamage:2128 _applyCastDebuff:2153 castSpellAttackMod:2194 castStatMod:2202 _agonizingBonus:2224 _applyCastHeal:2243 _castHealApply:2267 _applyCastTempHp:2273 applyCastTempHp:2290 _applyCastHpMaxBonus:2304 openCastChooser:2324 closeCastChooser:2345 canCastAsRitual:2358 castRitual:2380 cancelRitual:2419

**app-sync.js** (696 строк, 46 функций)  
_syncLog:22 _syncEnabled:26 _syncRedirectUri:30 _syncDevice:34 _syncGetAuth:41 _syncSetAuth:48 _syncTokenValid:55 syncSignIn:59 syncSignOut:76 syncTurnOff:87 _syncConsumeHash:110 _driveFetch:146 _driveList:160 _driveFind:167 _driveRead:171 _syncCheckDoc:180 _driveWrite:190 _syncLoadState:207 _syncSaveState:215 syncTombstone:219 _syncExpired:227 syncSchedule:233 _syncUserSpells:240 _syncHashes:245 _syncKeepLive:255 _syncNameDupes:275 _syncAskDupes:282 _syncDestructive:293 lost:294 _syncApply:302 _syncFixChar:332 _syncMergeExtra:337 _syncRun:348 syncNow:416 syncOverwrite:470 _syncStable:480 _syncHashStr:488 syncHashChar:497 _syncClone:499 _syncUnpackChar:501 _syncPackChar:507 _syncMergeList:513 syncMerge:545 _syncBtn:639 _syncTimeLabel:648 renderSyncRow:655

**app-ui.js** (1596 строк, 99 функций)  
injectSkeletons:12 firstLoadSkeleton:28 highlightMatch:39 renderDeityDatalist:58 openAvatarModal:76 closeAvatarModal:95 handleAvatarFile:98 applyAvatarFromUrl:124 applyAvatar:133 removeAvatar:151 renderSheetAvatar:170 prefersReducedMotion:186 animateCountUp:192 tick:200 _reportError:223 swProgressToast:254 swProgressToastRemove:267 swInstallFailed:271 swWatchFirstInstall:284 swRegister:316 swTelegramBlock:351 swSupportBlock:362 showUpdateModal:374 later:400 onKey:407 checkWhatsNew:417 showWhatsNewModal:429 toggleAccordion:466 initCharResources:486 getResourceMax:495 getCharResourceDefs:528 currentDieSize:558 crRow:570 crRestoreLabel:583 crResourceRow:599 crRecoveryHint:669 crResName:674 crFlexActs:683 _crFlexContext:702 _crFlexDone:712 flexSlotToPoints:719 flexPointsToSlot:733 crPointRecoveryAmount:752 crPointRecoveryActs:757 recoverPointsByResource:763 crPortentRolls:783 crPortentMeta:787 crPortentActs:793 _crPortentContext:799 crRollPortent:809 usePortent:816 crSlotRecoveryBudget:831 crSlotRecoveryActs:835 recoverSlotByResource:850 crFightingStyleName:876 crPassiveNotes:884 rollSneakAttack:891 rollResourceDie:915 crManeuverRows:934 crRowsHtml:953 crSetRows:990 renderClassResources:1005 spendResource:1023 resourceEffectOn:1044 resourceEffectOff:1052 resetResource:1059 toggleResourcePip:1069 resourceRollOnSpend:1094 resetResourcesByRest:1107 getJournal:1157 addJournalEntry:1162 filterJournal:1184 renderJournal:1191 deleteJournalEntry:1227 openAddJournalEntry:1236 closeAddJournalEntry:1241 saveJournalEntry:1244 getCompanions:1264 renderCompanions:1269 companionHP:1314 buildFamiliarFormOptions:1327 onCompanionTypeChange:1339 applyFamiliarForm:1347 openAddCompanionModal:1359 summonFamiliar:1376 openPrefilledCompanionModal:1386 openEditCompanionModal:1397 closeAddCompanionModal:1417 saveCompanion:1420 deleteCompanion:1445 switchProfilesTab:1461 clipChangelogText:1476 expandChangelogItem:1487 clCleanText:1499 renderChangelog:1505 openItemRef:1553 closeItemRef:1559 switchItemRef:1564 _syncHeaderHeight:1582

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

**version.js** (262 строк)  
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

