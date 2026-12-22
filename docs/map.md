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
| 183–254 | MENU-1: главный экран — плашка героя, меню приключения, слот под арт |
| 255–299 | UI-4. Плотность интерфейса (compact / standard / cozy) |
| 300–424 | UI-1. Светлая тема v3 — адаптив + атмосферный фон |
| 425–521 | UI-2. Пресеты акцента (8 цветов) |
| 522–673 | Override'ы для блоков с захардкоженным rgba(255,255,255,*) |
| 674–1031 | STYLE-8M-2: СТРАНИЦА-ЭКРАН. |
| 1032–1037 | R2. Базовые компоненты |
| 1038–1165 | UI-2. Кнопки v3 + анимации (общая секция, обе темы) |
| 1166–1311 | UI-3. Desktop/tablet layout (≥1024px) |
| 1312–1500 | UI5-4: ПК — многоколоночная раскладка листа |
| 1501–1583 | /R2 |
| 1584–1701 | ЗАКРЕПЛЁННАЯ ПАНЕЛЬ СТАТУСА (R5: компактная одна строка) |
| 1702–1924 | HEADER (R5: back + name + hamburger) |
| 1925–1987 | КД АВТО-РАСЧЁТ |
| 1988–2051 | ФИЛЬТР-БАР (состояния и эффекты) |
| 2052–2114 | ВРЕМЕННЫЕ ЭФФЕКТЫ |
| 2115–2269 | УСЛОВИЯ |
| 2270–2411 | СПАСБРОСКИ |
| 2412–2539 | CLASS FEATURES |
| 2540–2579 | УБИРАЕМ СТРЕЛКИ |
| 2580–2686 | TAB NAV — 5 tabs + centered FAB dice |
| 2687–2795 | UX-5: лента последних бросков вне модалки |
| 2796–2931 | Плавающий чип активных эффектов заклинаний (char.activeSpellEffects). |
| 2932–2951 | HAMBURGER BUTTON |
| 2952–2994 | SIDE DRAWER |
| 2995–3374 | STYLE-8L: сайдбар в языке встречающего экрана |
| 3375–3422 | MENU-8/9: встречающий экран во всё окно. |
| 3423–3515 | MENU-2: плашка последнего героя. |
| 3516–3692 | MENU-3: меню приключения. |
| 3693–3762 | MENU-11: адаптив встречающего экрана, доступность, спокойное движение. |
| 3763–3763 | INVENTORY |
| 3764–3794 | INVENTORY — WEIGHT BAR |
| 3795–3817 | INVENTORY — BACKPACK HEADER |
| 3818–3858 | INVENTORY — FILTERS |
| 3859–4017 | INVENTORY — ITEM CARDS |
| 4018–4337 | COINS — BIG NUMBER CARD GRID |
| 4338–4636 | MODALS |
| 4637–4645 | DICE |
| 4646–5144 | v3.18: DICE MODAL — новый UX (header tools + 2-col body + popovers) |
| 5145–5875 | OTHER STYLES |
| 5876–5946 | HP DISPLAY BLOCK |
| 5947–5970 | MOBILE OPTIMIZATION |
| 5971–6105 | LEVEL UP (STYLE-8M-3: экран, а не модалка) |
| 6106–6136 | HP TOAST (snackbar) |
| 6137–6170 | HP HISTORY (STYLE-8M-4: экран, а не модалка) |
| 6171–6227 | Confirm Modal |
| 6228–6605 | ⚔️ ОТРЯД & БОЙ |
| 6606–6832 | RACIAL BONUS BAR |
| 6833–6941 | COMPACT STATS GRID |
| 6942–7185 | UI6-4: ЛИСТ ХАРАКТЕРИСТИК — режимы «2024» / «Классический». |
| 7186–7237 | Режим «Классический»: регион эмулирует сетку 6/3, карточки — |
| 7238–7285 | UI-fix: телефон (≤767px) + вид 2024 — компактные карточки в 2 колонки. |
| 7286–7390 | COMPACT SKILLS |
| 7391–7432 | UI5-5: МОБИЛЬНЫЕ ТАЧ-ТАРГЕТЫ (≥44px) |
| 7433–7504 | ACCORDION |
| 7505–7511 | CLASS RESOURCES |
| 7512–7608 | ASI MODAL |
| 7609–7768 | APP VERSION |
| 7769–7778 | COMPANIONS |
| 7779–7828 | FEATS LIST IN ASI |
| 7829–8074 | PROFILES TABS (Чейнджлог) |
| 8075–8150 | TAKEN FEATS |
| 8151–8348 | SW UPDATE MODAL |
| 8349–8394 | УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ |
| 8395–8543 | INVENTORY SLOTS SYSTEM |
| 8544–8739 | HELP / ONBOARDING (HELP-1) — табовый help-центр. |
| 8740–8922 | HELP-3 — Приветствие первого запуска (#welcome-modal) |
| 8923–9072 | HELP-4 — Движок интерактивного тура (подсветка). |
| 9073–9142 | 3D DICE CUBE |
| 9143–9485 | FEAT-LOG: панель журнала сессии (выезжает справа) |
| 9486–9559 | DESKTOP LAYOUT — centered max-width |
| 9560–9584 | INSPIRATION |
| 9585–9624 | CONCENTRATION |
| 9625–10145 | WEAPON CARDS WITH ROLL BUTTONS |
| 10146–10240 | ПОПАП РЕЖИМА БРОСКА (Преимущество / Помеха) |
| 10241–10301 | СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ |
| 10302–10323 | БОЙ ДВУМЯ ОРУЖИЯМИ (Two-Weapon Fighting) |
| 10324–10436 | КЛАССОВЫЕ ВЫБОРЫ — карточки в asi-container |
| 10437–10464 | R6: Ассеты (декор) |
| 10465–11332 | 📝 Вкладка «Записи по персонажу» — фаза N2 |
| 11333–11416 | STYLE-4b: кнопки, которым ширину давал элементный button{width:100%}. |
| 11417–11425 | BUGFIX-6: мобильная вёрстка (≤540px) |
| 11426–11483 | UI-13: доступ к настройкам и усиление back-кнопки |
| 11484–11802 | UI-10. Skeleton-лоадеры + подсветка совпадений поиска |
| 11803–11829 | UI5-6: ПОЛИРОВКА — единый фокус клавиатуры + шевроны аккордеонов |
| 11830–11855 | Светлая тема: цветные акценты, подобранные под тёмный фон и |
| 11856–11938 | Дымка v5: чипы состояний, мини-индикаторы, SVG-иконки |
| 11939–12862 | STYLE-5: одна поверхность для всех карточек-контейнеров. |
| 12863–12909 | MOTION: переходы между экранами и под-меню встречающего экрана. |
| 12910–13005 | STYLE-8a2 · «Лист»: блок характеристик — реестр |
| 13006–13337 | DISC-1 · Ромб раскрытия |
| 13338–13873 | STYLE-8a2 · остальной «Лист» в языке встречающего экрана |
| 13874–13985 | LVL-2 · Экран «Развитие» (#screen-progress) |
| 13986–14130 | LVL-3 · Раздел «Класс и развитие» на листе и дубль ресурсов в «Бою» |
| 14131–14331 | STYLE-8b3: список «Мои заклинания» — рецепт «Сумки» + чип действия |
| 14332–14340 | STYLE-8b3-fix: срезанный ромб |
| 14341–14607 | STYLE-8b3b: два оставшихся блока «Магии» |
| 14608–15068 | STYLE-8d2 · Вкладка «Бой» в языке встречающего экрана |
| 15069–15079 | STYLE-8M-3: ОКНА-ЭКРАНЫ, ДОЗАХОД — «Повышение уровня», «Отдых», |
| 15080–16883 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |
| 16884–17129 | ГОТ-1: оформление «Готика» (проба) — всё под :root[data-got] (ключ dnd_got, атрибут data-got на <html>). |
| 17130–17332 | ГОТ-2: выбор персонажа — колода карт. Гравюры классов (assets/got/cls) |
| 17333–17408 | ГОТ-3: значки — гравюры (assets/got/ico, маски белого штриха). |
| 17409–17502 | ГОТ-4: комнаты разделов |
| 17503–17624 | ГОТ-6: хром и окна |
| 17625–17691 | ГОТ-8: правки хрома по арт-критику ГОТ-7 |
| 17692–17766 | ГОТ-9: свои картинки 16:9 для ПК (главная и комнаты, обе темы) |

## index.html — блоки верхнего уровня (`#id:строки`)

#bgGlass:99-101 #drawer-overlay:102-103 #side-drawer:104-142 #screen-settings:143-243 #header-autohide-row:244-252 #wake-lock-row:253-283 #edition-row:284-328 #install-row:329-339  
#welcome-modal:340-344 #welcome-step-1:345-363 #welcome-step-2:364-398 #header-avatar:399-404 #status-bar:405-408 #status-inspiration:409-409 #status-concentration:410-412 #status-ritual:413-415  
#status-conditions-btn:416-429 #screen-home:430-432 #home-art:433-460 #home-sub-new:461-516 #home-install:517-524 #home-hero:525-525 #home-hero-emblem:526-529 #home-hero-sub:530-530  
#home-hero-chips:531-541 #screen-characters:542-561 #char-select-bar:562-589 #char-hero:590-590 #char-hero-emblem:591-594 #char-hero-sub:595-595 #char-hero-chips:596-596 #char-hero-actions:597-605  
#screen-data:606-622 #backup-panel:623-627 #backup-list:628-629 #sync-row:630-630 #storage-status:631-643 #screen-about:644-647 #app-version-row:648-655 #ptab-info:656-663  
#app-links-row:664-667 #app-legal-note:668-673 #ptab-changelog:674-679 #changelog-list:680-686 #screen-character:687-687 #tab-sheet:688-690 #creation-wizard-banner:691-698 #cw-edition-row:699-708  
#cw-validation:709-711 #basic-locked-bar:712-717 #creation-todo:718-727 #sheet-avatar:728-740 #char-build-badge-wrap:741-755 #char-class-mc:756-780 #char-subclass-rec:781-781 #char-subclass-mc:782-990  
#char-books:991-995 #race-bonus-display:996-996 #race-extras-panel:997-997 #class-skills-panel:998-999 #background-feature-display:1000-1001 #bg-extras-panel:1002-1045 #abilgen-row:1046-1052 #stats-collapse-btn:1053-1060  
#abilities-region:1061-1064 #proficiency-bonus-2024:1065-1066 #insp-card-2024:1067-1076 #abil-col-1:1077-1077 #stat-block-str:1078-1079 #mod-str:1080-1086 #abil-save-slot-str:1087-1087 #abil-skills-slot-str:1088-1090  
#stat-block-dex:1091-1092 #mod-dex:1093-1099 #abil-save-slot-dex:1100-1100 #abil-skills-slot-dex:1101-1103 #stat-block-int:1104-1105 #mod-int:1106-1112 #abil-save-slot-int:1113-1113 #abil-skills-slot-int:1114-1117  
#abil-col-2:1118-1118 #stat-block-con:1119-1120 #mod-con:1121-1127 #abil-save-slot-con:1128-1128 #abil-skills-slot-con:1129-1131 #stat-block-wis:1132-1133 #mod-wis:1134-1140 #abil-save-slot-wis:1141-1141  
#abil-skills-slot-wis:1142-1144 #stat-block-cha:1145-1146 #mod-cha:1147-1153 #abil-save-slot-cha:1154-1154 #abil-skills-slot-cha:1155-1168 #saves-grid:1169-1178 #skills-container:1179-1181 #passive-perception:1182-1201  
#ws-hp-banner:1202-1207 #hp-dmg-row:1208-1217 #hp-dmg-body:1218-1238 #death-saves-section:1239-1270 #hp-armor-body:1271-1313 #hp-hd-body:1314-1327 #hp-rest-body:1328-1355 #class-dev-section:1356-1358  
#cd-head:1359-1359 #cd-res:1360-1360 #cd-attn:1361-1362 #cd-about:1363-1371 #ac-formula:1372-1373 #ac-modifiers:1374-1377 #cond-manage-home:1378-1378 #cond-manage:1379-1384  
#conditions-grid:1385-1392 #injuries-body:1393-1400 #effects-grid:1401-1408 #resistances-container:1409-1419 #prof-card:1420-1423 #armor-prof-container:1424-1427 #weapon-prof-container:1428-1431 #tools-container:1432-1435  
#languages-container:1436-1443 #companions-list-sheet:1444-1455 #tab-progress:1456-1457 #pg-body:1458-1459 #tab-spells:1460-1462 #spell-stat-card:1463-1484 #spell-mod-display:1485-1490 #spell-dc-display:1491-1496  
#spell-attack-display:1497-1502 #spell-stats-by-class:1503-1514 #spell-slots-card:1515-1519 #spell-slots-visual:1520-1526 #concentration-block:1527-1544 #rd-find-spl-wrap:1545-1545 #prep-counter:1546-1546 #my-spells-list:1547-1548  
#rd-slot-strip:1549-1550 #tab-inventory:1551-1554 #rd-find-inv-wrap:1555-1571 #weight-fill:1572-1606 #inventory-list:1607-1611 #inv-coins-card:1612-1616 #rd-exch:1617-1627 #inv-pouches:1628-1684  
#tab-craft:1685-1686 #tab-notes:1687-1713 #notes-subtabs:1714-1715 #notes-main:1716-1717 #taken-feats-section:1718-1722 #taken-feats-list:1723-1726 #tab-party:1727-1736 #my-char-card:1737-1750  
#allies-list:1751-1765 #npcs-list:1766-1781 #monsters-list:1782-1793 #companions-list-world:1794-1804 #tab-battle:1805-1810 #weapons-list:1811-1813 #ws-card:1814-1816 #saved-roll-form:1817-1823  
#saved-roll-err:1824-1825 #saved-rolls-list:1826-1829 #battle-res-card:1830-1831 #battle-res-rows:1832-1833 #battle-setup-screen:1834-1844 #battle-setup-list:1845-1845 #battle-difficulty:1846-1849 #battle-tracker-screen:1850-1854  
#battle-turn-info:1855-1860 #battle-repeat-strip:1861-1861 #battle-tracker-list:1862-1871 #tab-rest:1872-1874 #rest-main-screen:1875-1876 #rest-card-short:1877-1879 #hit-dice-section:1880-1881 #hit-dice-controls-total:1882-1886  
#hit-dice-by-size:1887-1892 #rest-card-long:1893-1895 #rest-food-section:1896-1906 #rest-result-screen:1907-1909 #rest-result-details:1910-1919 #tab-journal:1920-1934 #journal-list:1935-1941 #screen-itemref:1942-1944  
#item-ref-tabs:1945-1950 #item-ref-weight:1951-1989 #item-ref-slots:1990-2021 #screen-dmref:2022-2024 #dm-ref-tabs:2025-2029 #dm-ref-ed:2030-2030 #dm-ref-cond:2031-2031 #dm-ref-combat:2032-2032  
#dm-ref-world:2033-2037 #screen-wiki:2038-2048 #wiki-jumps:2049-2050 #wiki-body:2051-2056 #screen-craft:2057-2059 #craft-root:2060-2064 #screen-wikiclass:2065-2069 #wikiclass-edition-row:2070-2074  
#wikiclass-body:2075-2080 #screen-wikilore:2081-2085 #wikilore-edition-row:2086-2090 #wikilore-body:2091-2096 #screen-help:2097-2118 #help-wiki-row:2119-2120 #help-about:2121-2144 #help-start:2145-2169  
#help-sheet:2170-2193 #help-progress:2194-2239 #help-spells:2240-2256 #help-inventory:2257-2269 #help-battle:2270-2294 #help-party:2295-2311 #help-notes:2312-2320 #help-journal:2321-2329  
#help-planes:2330-2357 #help-dice:2358-2369 #help-edition2024:2370-2409 #help-data:2410-2426 #help-marks:2427-2449 #conc-details-modal:2450-2460 #conc-detail-duration-row:2461-2468 #conc-detail-desc-row:2469-2478  
#add-journal-modal:2479-2502 #add-npc-modal:2503-2532 #add-ally-modal:2533-2570 #screen-monsters:2571-2583 #srd-monster-count:2584-2584 #srd-monster-results:2585-2589 #srd-npc-modal:2590-2599 #srd-npc-count:2600-2600  
#srd-npc-results:2601-2608 #screen-monsterform:2609-2646 #monster-cr-note:2647-2649 #monster-stats:2650-2651 #monster-saves:2652-2653 #monster-attacks:2654-2677 #screen-levelup:2678-2682 #lu-screen-multiclass:2683-2684  
#lu-mc-current-classes:2685-2687 #lu-mc-new-class:2688-2692 #lu-mc-prereq-warn:2693-2693 #lu-mc-subclass-row:2694-2702 #lu-screen-preview:2703-2735 #lu-slots-card:2736-2737 #lu-slots-info:2738-2741 #lu-build-hint:2742-2742  
#lu-features-container:2743-2751 #lu-screen-choices:2752-2753 #lu-choices-body:2754-2760 #lu-screen-result:2761-2762 #lu-result-title:2763-2763 #lu-result-body:2764-2770 #screen-wildshape:2771-2776 #ws-limits:2777-2777  
#ws-results:2778-2782 #screen-conditions:2783-2786 #cond-active:2787-2787 #cond-manage-screen:2788-2792 #screen-hphistory:2793-2795 #hp-history-list:2796-2801 #asi-modal:2802-2806 #asi-build-hint:2807-2821  
#asi-feat-list:2822-2822 #asi-stat-grid:2823-2823 #asi-preview:2824-2832 #class-choice-modal:2833-2848 #dice-modal:2849-2881 #dice-file-hint:2882-2882 #dice3d-result:2883-2894 #dice-result-display:2895-2908  
#dice-pick-hint:2909-2909 #dice-mode-segment:2910-2914 #dice-formula-panel:2915-2932 #dice-fan:2933-2941 #dice-popover-settings:2942-2989 #dice-popover-history:2990-3001 #dice-history:3002-3010 #screen-spellsearch:3011-3013  
#spell-feat-bar:3014-3029 #spell-ver-filter:3030-3036 #spell-class-filter:3037-3069 #class-filter-legend:3070-3071 #spell-search-count:3072-3074 #spell-search-results:3075-3078 #cast-spell-modal:3079-3083 #cast-spell-options:3084-3086  
#add-spell-modal:3087-3126 #new-spell-target-row:3127-3131 #new-spell-class-chips:3132-3178 #new-spell-mech-fields:3179-3183 #new-spell-mech-dmg-row:3184-3203 #new-spell-mech-half-row:3204-3206 #new-spell-mech-mod-row:3207-3217 #subclass-modal:3218-3228  
#subclass-target-row:3229-3230 #subclass-features:3231-3239 #item-modal:3240-3284 #item-armor-fields:3285-3303 #item-effects-rows:3304-3307 #new-item-target-row:3308-3314 #coin-exchange-modal:3315-3353 #exch-preview:3354-3360  
#screen-magiccatalog:3361-3388 #magic-catalog-count:3389-3389 #magic-catalog-list:3390-3393 #screen-gearcatalog:3394-3398 #gear-packs-list:3399-3412 #gear-catalog-count:3413-3413 #gear-catalog-list:3414-3418 #weapon-modal:3419-3422  
#weapon-picker-section:3423-3425 #weapon-filter-chips:3426-3435 #weapon-presets-list:3436-3436 #weapon-pick-bar:3437-3494 #new-weapon-target-row:3495-3501 #rd-quick-dock:3502-3502 #character-tabs:3503-3521 #quick-roll-strip:3522-3527  
#qrs-list:3528-3538 #active-effects-panel:3539-3543 #aef-list:3544-3550 #hp-toast-container:3551-3553 #add-companion-modal:3554-3570 #companion-familiar-row:3571-3591 #mob-sheet:3592-3595 #mob-sheet-list:3596-3599  
#confirm-modal:3600-3613 #avatar-modal:3614-3617 #avatar-modal-preview:3618-3645 #screen-builds:3646-3673 #bp-list:3674-3678 #screen-buildguide:3679-3681 #bg-body:3682-3686 #screen-buildplan:3687-3689  
#bp-plan-body:3690-3694 #screen-abilityinfo:3695-3697 #ai-body:3698-3702 #screen-abilgen:3703-3705 #ag-body:3706-3710 #screen-books:3711-3713 #books-body:3714-3718 #screen-homebrew:3719-3721  
#homebrew-body:3722-3726 #screen-mclayout:3727-3729 #ml-body:3730-3734 #screen-featureinfo:3735-3737 #fi-body:3738-3742 #screen-creator:3743-3745 #cr-progress:3746-3746 #cr-body:3747-3756  
#app-log-panel:3757-3776 #app-log-list:3777-3984 #notes-entry-modal:3985-4033  

## Функции по файлам (`имя:строка`)

**rules.js** (2178 строк, 153 функций)  
getProficiencyBonus:8 getMod:15 formatMod:16 calculateMaxHP:19 _hpClassEntries:28 rulesMaxHPBase:42 rulesHasClass:57 rulesHitDicePool:62 _hdSizesDesc:70 rulesHitDiceSpentBy:76 rulesHitDiceLabel:100 rulesPickHitDice:110 rulesClampHitDice:122 rulesRitualMinutes:134 rulesHitDieHeal:141 rulesSpendHitDice:147 charClassLevel:173 charHasClass:183 charClassLevelOr:193 charAsiSlots:202 charEpicSlots:217 charSubclassPending:235 charXpNext:248 rulesJackOfAllTrades:259 charClassSubclass:264 rulesHasFeat:273 rulesHasFightingStyle:278 rulesHasDraconicResilience:290 rulesHasDazzlingFootwork:295 rulesRemarkableAthlete:300 rulesUntrainedCheckBonus:306 rulesHasExpertise:313 getInitiativeMod:327 rulesAuraOfProtection:347 rulesClassSaveProf:357 rulesAttuneLimit:365 rulesSoulOfArtifice:371 rulesSaveBonus:376 rulesDivineSmiteFormula:386 rulesDivineStrikeDice:395 rulesHealBonus:410 rulesSkillBonus:416 rulesOrderSkillBonus:423 _rulesCheckBonus:430 rulesCustomSkill:439 rulesCustomSkillBonus:444 rulesPassivePerception:453 rulesSpellStats:457 rulesClassNames:474 rulesClassSpellListKey:478 rulesClassUnarmored:483 rulesHasPactCaster:489 rulesClassRitualCaster:495 _spellStatMod:499 rulesSpellStatsByClass:507 rulesWeaponMods:525 rulesMartialArtsDie:553 rulesActiveEffects:563 rulesWeaponIsThrowable:571 rulesWeaponIsRanged:576 rulesEffectDamageBonus:586 rulesEffectResists:601 rulesOffhandDamageMod:607 armorPenalties:616 rulesItemArmor:631 rulesArmorItem:643 rulesItemEffectActive:661 rulesItemEffects:666 rulesStat:702 rulesStatMod:710 _injuryEffectClean:717 injuriesClean:732 rulesInjuries:748 rulesInjuryEffects:750 _rulesItemAcInto:762 rulesAC:768 rulesACParts:948 charCasterLevel:978 classSpellSlotRow:1022 getMulticlassSpellSlots:1035 rulesApplyFeatureStats:1076 rulesRestoreLevelFields:1093 rulesApplySpellSlots:1112 resolvePactSlots:1136 restoreItemCharges:1146 rulesHitDieSides:1163 rulesShortRest:1169 rulesLongRestBlockReason:1204 rulesLongRest:1217 rulesExhaustionLevel:1289 rulesEffectiveHpMax:1295 _dsReset:1302 _dsCount:1303 _dsFill:1304 _condAdd:1305 _condRemove:1306 rulesIsDead:1308 rulesInjuryHpDead:1313 rulesIsStable:1317 rulesRegainFromZero:1322 rulesSetHp:1328 rulesDamageAfterDefenses:1340 rulesApplyDamage:1352 rulesDeathSaveBlockReason:1389 rulesDeathSave:1396 rulesConditionRollMods:1416 rulesSpeedBonus:1450 rulesEffectiveSpeed:1463 rulesArmorStealthDisadv:1490 rulesFeatPrereqMissing:1499 rulesFeatStatChoice:1526 rulesFeatStatOptions:1534 rulesFeatSlotCount:1547 rulesFeatSpellFits:1552 rulesFeatSpellCandidates:1563 rulesFeatSpellLabel:1567 rulesFeatSpellProgress:1572 rulesFeatClassOptions:1597 rulesFeatFreeResId:1610 rulesResetFeatFree:1613 concSaveParams:1624 rulesCrToXp:1667 rulesCrToProf:1673 rulesCrValue:1680 rulesWildShapeLimits:1691 rulesPolymorphLimits:1715 rulesCombatWildShapeHeal:1720 rulesBeastAllowed:1725 rulesFormStart:1732 rulesFormOwnHp:1746 rulesFormDamage:1751 rulesFormHeal:1766 rulesEncounterMultiplier:1773 rulesEncounterDifficulty:1782 rulesClassLangChoice:1808 getCharClassPairs:1813 charEditionMismatch:1827 findLangInCatalog:1835 ensureLanguagesArray:1847 recalcLanguagesFromSources:1863 add:1868 findToolInCatalog:1915 ensureToolsArray:1927 getBackgroundDef:1948 validateBgStatChoice:1984 parseBackgroundToolEntry:2004 recalcToolsFromSources:2019 add:2024 ensureArmorWeaponFields:2089 recalcArmorWeaponFromSources:2102 addArmor:2108 addWeapon:2109 addSpec:2158

**app-asi.js** (961 строк, 44 функций)  
asiMarkUsed:18 openASIModalForLevel:29 openExtraFeatModal:36 openASIModal:47 closeASIModal:104 buildASIStatGrid:116 getASIMode:137 toggleASIStat:142 updateASIPreview:173 getFeatDef:244 _featPickerList:262 buildFeatList:277 filterFeatList:312 _asiFeatPreview:329 _asiFeatBlocked:353 _featStatPickHtml:366 _asiFeatReady:379 selectFeatStat:383 selectFeat:388 asiPruneToLevel:403 _asiShowStatModes:417 _statGain:428 applyASI:434 renderTakenFeats:603 removeFeat:663 featSkillPick:693 _agBonus:728 _agPbSpent:739 _agBase:745 _agReady:753 openAbilGen:758 _agInit:768 agSetMode:785 agOwn:791 agPb:803 _agSwap:813 agStd:820 agPick:826 agRoll:832 _agCtl:845 owner:859 _agRender:874 agApply:934 _agCommit:942

**app-backup.js** (225 строк, 10 функций)  
_backupLog:28 _backupOpenDb:32 listBackupSnapshots:48 createBackupSnapshot:68 initAutoBackup:111 restoreBackupSnapshot:127 createBackupNow:158 _backupFmtDate:171 toggleBackupPanel:177 renderBackupList:189

**app-builds.js** (1776 строк, 50 функций)  
_withBuilds:7 openBuildPicker:17 setBuildEdition:45 bpRoleLabel:53 renderBuildPicker:61 renderBuildBadge:139 renderEditionBadge:155 openBuildBadgeMenu:168 unlinkBuild:174 _setCharBuildId:184 _stemSet:201 _matchByStems:207 _weaponMatchNames:215 _findWeapon:218 _findArmorPreset:243 placeStartingItem:260 confirmApplyBuild:386 applyBuild:396 _applyBuildCore:419 _pick:923 _finishBuildSheet:1028 _glossNorm:1048 _reEscape:1049 _glossEd:1050 _glossBuild:1051 ingest:1053 _glossIndex:1075 glossarizeHtml:1083 _glossPopoverEl:1097 hideGlossPopover:1109 showGlossPopover:1114 _glossBindOnce:1136 openBuildGuide:1167 gx:1190 _list:1191 getBuildLevelRec:1256 getBuildRecChoiceOption:1265 getBuildRecChoiceIds:1273 getBuildRecFeat:1278 getBuildRecAsi:1288 getBuildRecSubclass:1295 parseAsiFromHeadline:1303 _buildFeatNameMap:1317 parseFeatFromHeadline:1359 parseSpellsFromHeadline:1376 getBuildRecSpellObjs:1622 openBuildPlan:1642 _cpSubclassOf:1695 _cpClassSwitch:1706 openClassPlan:1721

**app-cast-effects.js** (352 строк, 16 функций)  
_revertCastInstanceBody:11 removeCastEffectsForSpell:31 clearAllCastEffects:76 expireCastEffectsByUnits:97 setConcentration:115 openConcDetails:149 closeConcDetails:175 endConcentration:183 updateConcentrationDisplay:196 _aefRemainingLabel:236 _aefRowHtml:251 renderActiveEffectsFab:265 toggleActiveEffectsPanel:285 _aefBindOutside:304 advanceActiveEffects:324 removeActiveEffect:336

**app-combat.js** (3574 строк, 185 функций)  
showRollModePopup:10 rollHintText:39 rollD20WithMode:52 formatRollMode:67 formatRollModeLabel:82 showDualDice:89 formatDiceInfoStr:107 rollSavingThrow:120 rollAbilityCheck:134 rollInitiative:148 rollSkillCheck:159 initSaves:176 autoSelectProficiencies:211 initSkills:249 toggleAbilOpen:277 abilityBreakdown:289 openAbilityInfo:322 toggleExpertise:357 loadExpertise:375 renderCustomSkills:392 _customSkillAt:430 toggleCustomSkill:434 rollCustomSkill:444 updateSkillProfCount:453 updateSkillSources:468 updateClassFeatures:491 calculateAC:506 toggleInspiration:567 updateStatusCounter:580 updateStatusBar:593 updateInspirationLabels:635 updateStatDisplay:652 updateAllStatDisplays:657 adjustStat:661 adjustCoin:684 _coinOf:697 renderCoinMob:701 openCoinSheet:711 setCoinFromSheet:721 updateCoinTotal:726 openCoinExchange:738 closeCoinExchange:743 previewExchange:747 coinExchangeCalc:775 confirmExchange:780 syncClassSelectOptions:803 updateSubclassOptions:823 updateSubclassRecHint:889 featHpPerLevel:903 featHpFlat:912 recalculateHP:921 setCharField:999 onLevelInput:1012 onClassPick:1016 onSubclassPick:1024 onRacePick:1030 onBackgroundPick:1034 subclassOpen:1040 _dropForeignSubclass:1046 _saveProf:1053 updateChar:1055 toggleProficiency:1105 calcStats:1128 setSpellStat:1192 calcSpellStats:1203 _toggleNonCasterCards:1258 showSpellCasterCards:1269 onRaceChange:1277 renderBooksRow:1416 openMobSheet:1444 closeMobSheet:1451 mobSheetActs:1453 openBooksSheet:1458 toggleCharBook:1469 populateRaceSelect:1488 _packRaceOptions:1534 _speciesEffective:1547 _renderSpeciesBar:1560 _speciesChoiceOptions:1575 toggleSpeciesChoice:1582 syncSpeciesSpells:1596 rollRandomName:1642 pick:1649 build:1650 _raceSkillAllowance:1666 _raceFlexCount:1676 _raceFlexFits:1682 _raceFlexApply:1689 _setExtrasHtml:1699 panelNode:1709 renderRaceExtras:1710 toggleHalfElfStat:1880 toggleRaceFlexStat:1906 setRaceVariableTrait:1936 _raceSkillSet:1953 _pickHide:1968 _pickExpandBtn:1972 pickExpand:1975 raceLangGoto:1982 toggleRaceSkill:1990 _classSkillList:2019 _skillsFromOtherSources:2032 _skillsByName:2042 _pickCustomSkills:2049 _skillNameBySi:2053 _skillHas:2059 _skillTakenElsewhere:2069 _classSkillHeld:2084 _classSkillSync:2090 renderClassSkills:2121 toggleClassSkill:2167 openRaceFeatModal:2195 removeRaceFeat:2215 applyBasicLockUI:2250 _cwEditionBusy:2284 syncCwEdition:2289 setDraftEdition:2301 updateLockButtonState:2311 basicMissing:2321 lockBasicInfo:2341 unlockBasicInfo:2361 isSheetLocked:2391 settleSheetLock:2397 sheetLockGuard:2401 applySheetLockUI:2407 _creationTodo:2431 add:2435 src:2436 sheetTodo:2541 scheduleCreationTodo:2546 renderCreationTodo:2551 creationTodoGo:2574 _creationUiReset:2590 _isMobSheet:2591 renderIdentitySummary:2592 toggleIdentityMore:2611 renderProfSummary:2615 toggleProfCard:2630 openAcSheet:2636 _mobMarkClamp:2649 init:2658 onBackgroundChange:2682 _bgSkillsOf:2726 _bgUncheckOld:2733 _bgCheckSkills:2741 backgroundFeatureHtml:2749 renderBackgroundFeature:2776 _bgStatShort:2789 populateBackgroundSelect:2792 _bgRevertStatChoice:2823 _bgAppliedStat:2836 _bgApplyStat:2841 setBgStatMode:2853 toggleBgStat:2865 _bgAfterStats:2888 _bgRevertFeatEffects:2899 syncOriginFeat:2924 toggleBgCustom:2960 _toggleBgCustom14:2996 toggleBgSkillPick:3041 _renderBgCustom14:3066 giveBackgroundEquipment:3103 renderBackgroundExtras:3148 _armorValue:3255 _armorSet:3259 _armorInvOptions:3273 renderArmorSelect:3285 onArmorPick:3311 onShieldPick:3326 onArmorChange:3346 onManualAC:3374 setManualAC:3384 _armorAutoValue:3393 restoreAutoAC:3404 onManualMaxHP:3415 calcCoinWeight:3438 getActiveConditionsForRender:3447 toggleConditionsPopup:3476 openConditionsPopup:3481 closeConditionsPopup:3497 renderConditionsPopup:3501 _renderCondActive:3511 addGroup:3548 row:3555 fxRow:3566

**app-conditions.js** (738 строк, 47 функций)  
renderResistances:9 addResistance:58 removeResistance:82 applyDamageResistance:91 conditionShortName:98 _condMatches:121 setConditionsSearch:126 toggleConditionsActiveOnly:127 _condSortSet:135 renderConditionsGrid:138 toggleConditionDesc:192 toggleEffectDesc:200 initConditions:207 getExhaustionLevel:239 adjustExhaustion:246 updateExhaustionDisplay:272 toggleCondition:293 updateConditionsCount:321 loadConditions:330 refreshSaveBonuses:340 _fxMatches:356 setEffectsSearch:361 setEffectsType:362 toggleEffectsActiveOnly:370 renderEffectsGrid:376 initEffects:460 toggleEffect:480 updateEffectsCount:512 loadEffects:521 injuryEffectLabel:530 _injuryTable:538 _injuryTables:540 _injuryTableBy:548 _injuryRowFor:552 _injuryFormHtml:556 renderInjuries:578 _injuriesChanged:609 injuryAdd:618 injuryAddFromTable:628 injuryRollTable:636 injuryAddPick:646 injuryFormTarget:652 injuryFormToggle:656 _injuryFormEffect:663 injuryFormSave:673 injuryRemove:718 injuryDay:727

**app-core.js** (2054 строк, 105 функций)  
$:8 fmtNum:10 getCurrentChar:15 openModal:17 _syncModalOpenFlag:26 closeModal:35 debounce:52 localDateStamp:75 migrateToMulticlass:86 syncClassFields:100 isMulticlass:108 getClassLabel:113 getClassLine:122 checkMulticlassPrereqs:132 check:135 autoFillItemWeight:179 setItemQty:196 _openFromLaunchParams:280 _craftPlural:292 renderCraftHub:293 openCraftScreen:309 _blockSaving:322 _unblockAfterRestore:337 _loadCharsSafe:347 _onStorageChange:362 _charOpenedMap:380 _markCharOpened:383 _charSeenAt:389 _stampCurrentCharUpdated:394 saveToLocal:409 initPersistentStorage:435 _formatStorageBytes:456 updateStorageStatus:464 currentScreenName:526 screenBack:532 _modalVisible:551 _closeOpenModals:554 headerBack:564 _rdScreenOpen:592 _rdWatchClose:597 initRdScreens:610 _screenMotionOk:658 _screenEnter:664 _purgeDraftChars:675 showScreen:688 updateHeaderTitle:799 syncDrawerHeader:853 switchTab:865 _rdSheetView:909 openDrawer:928 closeDrawer:940 showCharacterNav:952 hideCharacterNav:960 isInteractive:980 currentActiveTab:1003 scrolledDown:1068 closeAction:1075 reset:1082 end:1115 createNewCharacter:1135 getClassColor:1158 getClassIcon:1174 gotArtStyle:1182 gotClassArtHtml:1185 getAbilityIcon:1192 getConditionIcon:1207 getConditionChipIcon:1231 getSpellClassIcon:1249 getSchoolSlug:1267 getSchoolIcon:1271 stripLeadingEmoji:1284 formatTimeAgo:1288 setCharSort:1302 setCharSearch:1309 duplicateCharacter:1313 exportOneCharacter:1325 toggleCharSelectMode:1337 _charSelectedList:1346 _updateCharSelectBar:1349 toggleCharSelected:1366 charSelectAll:1370 _charSelectEmptyToast:1375 exportSelectedCharacters:1378 duplicateSelectedCharacters:1385 deleteSelectedCharacters:1400 updateCharCounter:1418 onDragStart:1435 onDragOver:1436 onDrop:1437 renderCharacterList:1448 renderCharPlate:1547 deleteCharacter:1613 showConfirmModal:1627 safeSet:1681 safeSetChecked:1685 loadCharacter:1694 showToast:1891 showFieldError:1911 clearFieldError:1933 toastAddAction:1943 emptyStateHtml:1961 openHPHistory:1972 closeHPHistory:2000 updateVersionBlock:2005 forceAppUpdate:2036

**app-craft-env.js** (815 строк, 119 функций)  
$:12 SV:13 ED:14 day:15 pl:16 trH:17 rests:18 sg:19 encOff:20 E:21 pt:35 empty:36 restLeft:37 pcOf:40 chk:45 dcOf:51 dcWhy:52 chance:53 risk:55 crn:61 img:64 herb:69 trail:74 head:100 grows:104 place:109 sum:123 gotHtml:128 gotTxt:131 cardTxt:132 pick:143 known:150 lootHint:151 lootCh:155 fightHtml:156 cutHtml:163 take:167 toBattle:177 toTracker:186 runHtml:191 road:216 roadSet:234 longRest:241 lineOf:248 start:256 go:263 leave:275 finish:279 M:292 money:298 igAll:299 rar:300 price:301 hd:302 buySum:303 stock:304 item:305 purse:306 setCoins:307 pay:313 gain:314 hagB:322 bagN:328 about:329 waitTxt:335 mkTile:336 tiles:341 seen:345 hagTxt:351 mkBar:352 mkRoll:360 mkTown:368 bar:380 mkBuyBar:385 focusQ:398 mkBuy:399 mkPick:411 sellSum:419 sells:420 mkSellTile:421 mkSell:426 mkSellBar:431 mkDoSell:439 knows:453 orderable:454 dep:455 mkOrd:456 mkOrdBar:468 mkOrdAct:473 mkClick:496 townSet:508 markup:516 seg:526 render:529 inert:562 home:566 open:567 close:579 act:585 FT:613 shown:614 fr:615 dn:616 frLim:617 stTxt:618 nextTxt:626 daysTxt:632 secOf:637 pass:638 tile:646 bagRender:653 sheetBody:665 sheetAct:687 openSheet:703 closeSheet:704 bagOpen:711 bagClose:721 bagMarkup:727 bagBind:738

**app-craft.js** (2493 строк, 261 функций)  
anDef:17 anLoad:18 dpr:25 anT:26 K:62 fmt:63 gp:64 plural:65 rgbOf:66 rgba:67 mixc:68 ease:69 back:70 now:71 rad:72 same:73 defaults:76 loadSV:80 svFor:110 saveSV:125 batchMax:134 batchN:135 isH:136 FT:137 eqNow:138 TU:152 UP:153 HP:154 known:162 learned:163 thinSet:164 recJ:165 parOf:166 catHas:167 curCh:169 condsOf:170 lockWhy:172 bookPlan:178 daysTxt:179 costLine:180 setCoins:184 payBook:190 ownAt:204 hintCap:205 setEd:207 setLevel:208 seeSet:217 hzSee:223 markSeen:224 hzEff:227 hzText:237 ingLine:241 lineEff:242 qLow:248 forecast:249 statusText:259 cellText:275 btn:293 chk:296 markup:297 seg:324 stOf:338 catSec:339 byOrd:340 igImg:344 catImg:350 renderShelf:351 pickIng:368 hexAt:376 edge:381 dpath:386 star:387 tlabel:392 arcText:396 rock:405 poly:420 dot:426 crossMark:427 setCam:433 camTarget:443 geo:448 unitToHex:452 fit:458 paintRim:466 ringMarks:493 paintMap:513 fogCells:543 paintFog:553 drawTex:572 tween:578 wait:590 ripple:591 burst:592 swirl:596 dropIn:601 walkCells:610 bumpFx:622 resetAll:630 eqOk:645 canUse:652 doDrop:659 doStir:684 doWater:695 doStill:706 doSettle:717 settleAt:723 afterAct:731 hzLog:736 hazStep:738 hzToSheet:767 repairKit:775 renderHz:787 pourCtx:800 pourCalc:801 doPour:823 finishSpoiled:832 hzSum:838 payAndGive:845 giveInv:846 refund:859 showResult:865 nbCap:900 nbUsed:901 nbLeft:902 bookEd:903 nbStack:905 nbParse:910 nbPast:917 nbStrip:924 nbFill:929 nbAdd:948 nbTo:949 nbScroll:950 nbCards:951 nbRender:973 nbBtn:1002 nbInert:1008 nbOpen:1012 nbClose:1021 nbIdle:1027 nbGo:1028 nbInit:1064 d20:1110 kitBonus:1111 chips:1112 potById:1113 bagEd:1114 guessText:1115 bookNote:1117 learn:1126 bagPut:1136 probesTxt:1141 dosesOf:1142 identAfterPour:1144 renderProbes:1156 openSheet:1162 closeSheet:1168 say:1173 takeRow:1175 renderSheet:1181 sheetAct:1209 identInit:1236 igS:1253 igEasy:1261 potKn:1262 igCat:1263 igCatKn:1264 kF:1265 kP:1266 igMark:1267 igZ:1268 igSteps:1274 igScan:1276 esc:1293 qDia:1294 bkPots:1295 bkCard:1309 bkCost:1318 autoBtn:1324 bkSay:1331 brewAuto:1332 knTer:1364 mkG:1367 knWhere:1368 knPic:1376 knTile:1377 knList:1378 knMap:1398 knMove:1408 knFresh:1413 knPage:1417 bkRender:1432 bkInert:1440 bkFocus:1444 subClose:1446 bkOpen:1452 bkClose:1461 knBack:1466 bkInit:1467 update:1500 fillRc:1528 rcEsc:1540 rcRow:1541 rcOpen:1546 rcClose:1556 rcInit:1557 fitRc:1567 syncSettings:1574 batchSeg:1580 sgn:1586 bindSettings:1587 liquidFx:1618 shader:1711 glWatch:1719 glOk:1723 liquidGL:1747 fireOk:1784 fireFx:1804 lockFx:1838 targetsFx:1843 hazardFx:1854 zoneFx:1870 trailFx:1887 hintFx:1894 ripplesFx:1908 markerFx:1925 pickFx:1939 txtFx:1944 fallFx:1948 kbInit:1962 kbPath:1966 kbColor:1971 flaskFx:1986 particlesFx:2031 frame:2046 startLoop:2081 cellInfo:2084 bindCanvas:2091 mqOn:2116 bindLayout:2117 bindActions:2134 stDiffNow:2165 stHzNow:2166 stTake:2168 stBrew:2176 stPot:2177 stMarkup:2183 stRender:2203 stInert:2226 stOpen:2230 stClose:2237 bookNeed:2244 stBookUpd:2249 bookPour:2266 stWorld:2288 stDraw:2303 stInit:2344 build:2374 bindChar:2409 warmPics:2424 putInv:2466

**app-creator.js** (1437 строк, 140 функций)  
_crChar:30 _crVisible:34 _crStepIndex:40 openCharOrCreator:46 editInCreator:52 creatorEditLeave:74 _crEditSettle:90 openCreator:105 creatorRender:115 creatorSteps:143 creatorRefresh:153 _crSyncNext:157 creatorHostsPanels:171 creatorSpellRoom:176 _crLockIndex:186 _crRenderFrozen:191 _crGo:196 creatorNext:210 creatorPrev:217 creatorExit:220 _crLeaveToSheet:223 _crRenderHosted:238 _crSetField:243 _crValidBase:250 _crSeg:255 _crRenderBase:268 creatorSetEdition:290 creatorSetName:297 creatorRollName:305 creatorSetGender:313 creatorSetLevel:318 _crCard:332 _crRaceOptions:348 _crClassOptions:366 _crSubclassOptions:371 _crBgOptions:375 _crArmorList:382 _crRaceData:395 _crSpeciesSingles:400 _crValidRace:404 _crRaceMeta:411 _crRaceDesc:425 _crRenderRaceList:431 _crRenderRace:453 creatorRaceSearch:487 creatorPickRace:494 creatorPickSpeciesOpt:501 _crClassMeta:525 _crSubclassOpen:536 _crValidClass:540 _crBuildsFor:546 _crMcRow:554 _crRenderClass:558 creatorPickClass:612 creatorPickSubclass:622 creatorPickBuild:629 _crBgDef:639 _crFeatName:643 _crValidBg:648 _crBgMeta:657 _crRenderBg:669 _crRenderBgStats:691 _crChip:728 creatorPickBg:732 creatorBgStatMode:739 creatorBgStat:740 creatorBgCustomStat:741 creatorBgCustomFeat:742 _crRenderAbil:750 _crAfterAbil:755 _crValidAbil:761 _crLeaveAbil:765 _crHostedOn:793 _crTodo:796 _crValidChoices:800 _crRenderChoices:802 _crHostSlots:807 _crAfterChoices:813 _crMountStep:818 _crMount:834 _crUnmountPanels:845 creatorChoicesSync:858 _crTodoGo:873 _crGoTo:877 _crRenderMastery:887 creatorToggleMastery:899 _crRenderClassChoices:912 _crTargetLevel:930 _crLevelPending:932 _crValidLevels:936 _crRenderLevels:940 _crAfterLevels:948 creatorLevelsSync:964 creatorHpMode:982 creatorLevelUp:984 _crRollLevelHp:997 _crSpellRows:1013 _crSpellRow:1031 _crValidSpells:1035 _crListRoom:1040 _crBuildSpells:1050 push:1054 _crHasSpell:1064 _crRenderSpells:1068 _crRenderMySpells:1096 creatorRemoveSpell:1118 creatorOpenSpells:1127 creatorToggleSpellPrep:1131 creatorAddBuildSpells:1141 _crGearTodo:1167 _crValidGear:1171 _crRenderGear:1173 creatorGearSync:1179 _crBgEquip24:1193 _crNumField:1207 _crHpNote:1214 _crTuneSync:1220 _crRenderTune:1230 _crAfterTune:1262 _crArmorOptions:1268 _crSkillRows:1278 creatorSetHpMax:1287 creatorResetHpMax:1291 creatorSetSpeed:1293 creatorSetSize:1298 creatorSetArmor:1300 creatorSetShield:1301 creatorSetAc:1302 creatorToggleSave:1307 creatorToggleSkill:1312 creatorToggleExpert:1318 _crRenderPersona:1332 creatorSetAlign:1349 creatorSetDeity:1356 creatorPersonaGen:1358 creatorPersonaVariant:1365 put:1374 _crRenderSummary:1387 _crSummaryTodo:1413 _crGoStep:1424

**app-desktop.js** (524 строк, 15 функций)  
syncFromStatusBar:142 syncStrip:201 setRailOpen:212 syncRdToggles:219 _esc:239 _stripEmoji:245 _condIcon:249 setRowExpanded:255 collapseRow:261 renderRrConditions:263 renderRailSlots:309 renderRailConc:351 updateRailHpRow:366 rrApplyHP:381 init:394

**app-dice.js** (1724 строк, 84 функций)  
openDiceModal:6 _prewarmDiceBox:60 openDiceModalForRoll:75 closeDiceModal:82 _diceModalActive:98 showDiceRollOverlay:104 hideDiceRollOverlay:118 toggleDicePopover:126 closeDicePopovers:149 clearDiceHistory:159 _diceHistoryRefresh:175 resetDiceResult:181 _updateDiceHistoryBadge:193 rollCustomFormulaFromMain:206 diceInsertToken:210 diceFormulaBackspace:216 setDiceMode:235 rollDiceWithSelectedMode:242 rollDice:246 _quickRollCompute:341 _quickRollModStr:360 _emitDiceRolled:366 _setDiceSettled:374 _setSettledDice:384 _quickRollRecord:401 _quickRollInfoText:408 _quickRollToastText:415 _rollSrc:433 quickRoll:440 renderQuickRollStrip:501 updateQuickRollStripVisibility:524 dismissQuickRollStrip:540 openDiceRollHistory:545 drawDiceSVG:558 _waitDiceBoxModule:577 _diceLsGet:597 _getAccentColor:605 _getDiceTheme:624 _diceGotDefault:632 _getDiceThemeColor:637 setDiceTheme:641 _syncDiceThemeButtons:647 _getDiceBg:657 setDiceBg:664 _syncDiceBgButtons:670 _diceDbg:680 _initDiceBox:685 _diceFaceValue:780 animateDice3d:802 animateDice2d:1006 buildDie:1032 tick:1100 _applyDiceCritGlow:1123 parseDiceFormula:1144 _formulaCanon:1180 _renderFormulaResult:1192 rollFormula:1228 _rollFormulaFrom:1310 _diceFieldErrOpts:1325 diceFormulaBlur:1331 rollCustomFormula:1341 renderDiceHistory:1344 createParticles:1370 _diceShapeSvg:1404 renderDiceFan:1411 _paintSelectedDie:1430 _diceHeroSvg:1454 _paintDiceMode:1464 selectDie:1479 rollSelectedDie:1498 toggleDiceFormulaPanel:1507 _savedRollFormula:1526 _savedRollsClean:1529 _savedRollNewId:1544 _savedRollLabel:1547 renderSavedRolls:1551 savedRollRoll:1571 savedRollTap:1578 savedRollEdit:1594 savedRollCancel:1611 savedRollSubmit:1616 savedRollDelete:1637 savedRollFromDice:1655 _diceHotkeys:1676

**app-help.js** (1394 строк, 60 функций)  
openHelp:12 openTabHelp:19 closeHelp:27 switchHelpSection:46 getHelpFlag:111 setHelpFlag:115 welcomeGoStep:121 showWelcome:131 closeWelcome:138 welcomeContinue:144 welcomeSkipExperienced:150 welcomeBack:156 welcomeFinish:163 dismissWelcome:196 maybeShowWelcome:199 restartOnboarding:204 _tourWide:241 _ensureTourDom:244 _resolveTarget:285 _tourFirstVisible:300 _tourAnyModalVisible:320 _tourModalOpen:326 _tourStartWhenClear:338 startTour:350 startListTour:363 startSheetTour:367 _tourTyping:379 maybeStartSheetTour:384 startCreatorTour:407 maybeStartCreatorTour:412 _buildCreatorSteps:424 _leaveHelpForTour:434 restartTour:441 startTabTour:470 maybeStartTabTour:489 tourNext:516 tourPrev:521 endTour:527 _showTourStep:537 _setBox:601 _computeTourBoxes:617 snap:619 corner:632 _layoutTourCorners:654 _layoutTour:671 rectOf:688 _onTourKey:814 _onTourReflow:820 _bindTourGlobal:826 _unbindTourGlobal:831 _buildListSteps:842 _buildSheetSteps:892 _buildStatsSteps:1001 _buildProgressSteps:1042 _buildSpellsSteps:1100 _buildInventorySteps:1143 _buildBattleSteps:1189 _buildNotesSteps:1264 _buildPartySteps:1305 _buildJournalSteps:1363

**app-home.js** (289 строк, 16 функций)  
getLastCharacter:22 _homeCantripCount:34 _homeHeroChips:48 _homePlural:68 _homeHeroSig:80 _homeHeroSubtitle:92 renderHomeHero:109 _homeSyncMenu:178 toggleHomeSection:204 homeContinue:221 openDataModal:233 closeDataModal:238 homeExportPdf:248 openAboutModal:262 closeAboutModal:269 _homeSyncContinue:274

**app-hp.js** (2142 строк, 76 функций)  
openRestModal:6 closeRestModal:13 showRestMain:19 showShortRestInfo:34 showLongRestInfo:35 selectRestType:37 _restResNames:54 _restResLine:73 _restSlotsSpent:79 _restRecoveries:86 _restRecoveryHtml:99 _restRefreshRecovery:104 _renderRestPreview:108 _restHasSlots:146 showRestResult:152 adjustHitDice:162 _restHitDiceChosen:174 adjustHitDiceSize:181 updateHitDiceInfo:188 _restCraft:222 confirmRest:242 openLevelUpModal:339 _showMulticlassScreen:370 luPickAnotherClass:415 openMulticlassNewClass:422 confirmMulticlassNewClass:481 _showLevelUpPreview:492 closeLevelUpModal:676 confirmLevelUp:684 _luShowResult:816 luFinishChoices:883 luRefreshChoices:895 luSetSubclass:902 luApplyFeatById:922 luApplyAsi:968 _luFeatChoiceAt:989 _luChoiceOpensAt:998 _luSub:1004 _ccDefsFor:1008 _luAsiDone:1019 _luBuildFor:1025 luApplyAllRecommendations:1031 _luSpellGainParts:1153 pluralRu:1158 delta:1162 _luResMap:1183 luBuildChoicesScreen:1194 recBadge:1204 luAddRecommendedSpells:1364 luPickSpells:1392 openLevelDownConfirm:1405 confirmLevelDown:1450 loadDeathSaves:1483 toggleDeathSave:1527 resetDeathSaves:1544 updateHPDisplay:1557 hpToggleRow:1649 hpSetRowOpen:1658 updateHPSummary:1666 updateHPRows:1728 quickHP:1746 setHPAbsolute:1872 addHPHistory:1897 _hpUndoPrepare:1914 _hpUndoConcSnap:1934 _hpUndoConcRestore:1951 undoHPChange:1974 showHPToast:2004 applyCustomHP:2022 saveTempHP:2039 rollHitDieQuick:2053 renderHitDiceIcons:2085 rollDeathSave:2099 _luSlotPart:2131 _luIsPact:2134 _luPactPart:2135

**app-inventory.js** (2592 строк, 145 функций)  
filterInventory:6 _isBackpackOff:26 _isItemActive:29 toggleBackpackOff:34 rdInvStatus:46 getSlotsTotal:59 calcUsedSlots:69 updateSlotsDisplay:85 renderPouches:131 renderInventory:152 toggleInvItem:284 editItemDirect:289 deleteItemDirect:290 updateInventoryWeight:311 countAttuned:346 _hasAttunable:356 toggleAttuned:363 updateAttuneCount:386 adjustItemCharges:397 openItemModal:413 closeItemModal:490 syncItemArmorFields:495 syncWornArmor:507 submitItem:536 itemEffectsClean:626 itemEffectsLabel:648 _itemEffectRowHtml:661 itemEffectsRender:677 itemEffectAddRow:681 _itemEffectSync:685 itemEffectsRead:691 itemEffectsRefresh:700 openMagicCatalog:715 closeMagicCatalog:732 _magicCatalogAll:738 renderMagicCatalog:742 fillFromMagicItem:776 openGearCatalog:830 closeGearCatalog:846 renderGearPacks:851 renderGearCatalog:861 fillFromGearItem:889 addPackToInventory:912 rollTrinket:934 _weaponPresets2024:970 _weaponMasteryGrant:991 getWeaponMasteryLimit:1016 weaponMasteryPending:1020 canMasterWeapon:1025 getWeaponMasteryProp:1034 isWeaponMastered:1041 toggleWeaponMastery:1044 toggleWeaponThrown:1063 _weaponCatalog:1071 renderWeaponPresets:1090 filterWeaponPresets:1157 toggleWeaponFilter:1161 fillWeaponPreset:1168 _resetWeaponForm:1186 openWeaponModal:1208 closeWeaponModal:1218 editWeapon:1226 deleteCustomWeapon:1256 _weaponPresetByName:1281 checkWeaponProficiency:1288 submitWeapon:1316 weaponRowTap:1416 renderWeapons:1430 isLightWeapon:1536 toggleTWFStyle:1541 rollTWFAttack:1549 _weaponDamageRoll:1597 _weaponDmgCaption:1619 _weaponFxTag:1628 rollTWFDamage:1633 _unarmedStrike:1648 _weaponAt:1653 rollWeaponAttack:1657 _attackBonusTail:1719 rollWeaponDamage:1723 _canDivineSmite:1756 openDivineSmite:1760 _divineSmite:1784 rollDivineStrike:1818 removeWeapon:1836 _invDndInit:1870 _invClearIndicators:1899 _invSetIndicator:1908 _invCleanup:1913 _invCancelDrag:1920 _invMoveItem:1928 _invCommitDrop:1945 invDragStart:1966 invDragOver:1976 invDragLeave:1993 invDrop:1997 invDragEnd:2003 invTouchStart:2010 invTouchMove:2026 invTouchEnd:2058 quickSlotsClean:2080 quickSlotIconValid:2097 quickSlotAutoIcon:2103 _qsList:2122 _qsFindItem:2126 _qsFindSpell:2136 _qsResolve:2141 _qsItemQid:2144 _qsQty:2148 _qsConsumable:2152 quickSlotIndex:2158 quickSlotAdd:2164 quickSlotRemove:2174 quickSlotPrune:2181 _qsBusy:2188 quickSlotConsume:2194 _qsHealFormula:2205 quickSlotUse:2211 quickSlotToggle:2237 _qsBtnHtml:2271 quickSlotIconPickFor:2278 quickSlotIconPick:2285 quickSlotIconClose:2322 quickSlotIconSet:2327 quickSlotIconUpload:2340 quickSlotIconEncode:2356 quickDockEdit:2375 quickDockCancel:2376 quickDockHint:2377 quickDockRemoveAt:2381 quickDockReplaceAt:2389 _qsRefreshCards:2400 renderQuickDock:2405 _rdNorm:2458 _rdMatch:2459 _rdFindRows:2464 byPrefix:2469 rdFindRender:2513 rdFindFocus:2525 rdFindBlur:2535 rdFindKey:2541 _rdReveal:2549 rdFindPick:2554 rdExchPreview:2570 rdExchange:2585

**app-io.js** (2610 строк, 157 функций)  
_buildExportPayload:9 exportData:25 _isValidImportedChar:39 _importNum:50 craftClean:53 _sanitizeImportedChar:78 _sanitizeHpEntry:138 _normalizeImportedSpell:147 _isValidImportedSpell:158 _collectCharUserSpells:162 _ingestImportedUserSpells:180 _spellBaseById:226 _unpackSpell:234 _countUnresolvedSpells:256 _unresolvedNote:264 _importTooNew:269 _packSpell:278 _packCharForExport:289 _unpackCharSpells:296 _buildCharEnvelope:302 _buildCharsEnvelope:319 _charExportFileName:345 _downloadText:348 _shareableFile:359 shareOneCharacter:370 copyCharToClipboard:387 pasteCharFromClipboard:400 _extractCharsFromImport:418 _applyRestoreLibs:433 _isLibsOnlyBackup:451 _confirmLibsRestore:455 _applyFullRestore:466 _warnEditionMix:502 run:503 importData:518 importOneCharacter:585 _importOneCharText:602 _consumeLaunchFiles:692 _importLaunchText:725 exportSpells:732 importSpells:741 exportSessionLog:814 _packStr:840 _packSlug:841 customWeaponsClean:845 packItemsClean:869 packSkillsClean:892 _packStatList:911 _packStrList:916 _packLevelInt:921 _packLevelTable:923 _packKnownTable:932 _packResMaxOk:941 _packTools:946 _packArmorList:955 _packWeaponList:956 packClassClean:957 packClassesClean:1052 _packFeet:1064 packRaceClean:1065 packRacesClean:1092 _packRaceToTables:1104 packItemFromInv:1129 packInjuryDie:1139 packInjuriesClean:1140 _packNameList:1158 _normalizePack:1168 _packsClean:1207 _packChars:1216 packsUsage:1218 _packSummary:1229 _packVersionCmp:1244 loadPacks:1252 savePacks:1269 importPackText:1287 _importPackParsed:1292 packCatalogClean:1327 packCatalogState:1341 _packCatalogGet:1346 loadPackCatalog:1353 installCatalogPack:1361 _packsSync:1372 packByCode:1383 packBookCodes:1390 _packLabelName:1396 _edWithPacks:1400 _edWithCustomClasses:1457 isCustomClass:1474 packClassFeaturesParse:1478 packClassFeaturesText:1492 packClassNameTaken:1498 charCustomClassSave:1506 charCustomClassDelete:1520 _edWithCustomRaces:1529 isCustomRace:1548 packRaceNameTaken:1552 charCustomRaceSave:1561 charCustomRaceDelete:1579 _packClassToTables:1592 packWeapons:1646 packItems:1669 _packSpellSuffix:1694 _packIdHash:1695 _packSpellsAll:1700 packSpells:1727 charCustomSkillRows:1735 setCustomSkill:1764 packProfNames:1776 _packStrList:1794 _packStatMap:1798 _packStrMap:1807 packBuildClean:1818 _packBuildsAll:1867 packBuilds:1886 packBuildById:1889 charBuildDraft:1895 packBuildPlanText:1932 packBuildPlanParse:1937 packAddBuild:1952 exportPack:1968 _b64urlFromBytes:1982 _bytesFromB64url:1987 _packStreamBytes:1993 packLinkEncode:1997 packLinkDecode:2003 packLinkUrl:2016 _consumeLaunchPack:2020 packEdit:2035 _packClassRenames:2061 _packRaceRenames:2072 _packRaceMoves:2083 _packClassMoves:2099 _packUpsert:2114 packAddEntry:2118 packName:2127 createPack:2131 deletePack:2144 packTargetFill:2163 charHomebrew:2176 extractCharHomebrew:2199 _charSubclassNames:2221 _charRenameSubclass:2229 _packWeaponFor:2234 _packItemFor:2237 _packItemSync:2242 _charPackUse:2260 _charPacksClean:2331 _charPacksStamp:2343 _charPackParts:2354 _mergePackParts:2365 _syncPackCopies:2385 _importCharPackParts:2456 _packFixClassNames:2550 _packFixRaceNames:2567 _charRenameRace:2581 _charRenameClass:2586 _packFixSubclassNames:2596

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

**app-progress.js** (1080 строк, 65 функций)  
_pgArg:19 _pgClassList:24 _pgDisc:42 _pgStatic:54 _pgAttn:60 _pgFeat:65 _pgActRow:72 _pgHeadInner:77 _pgHead:90 _pgAboutRow:96 _pgProfRow:111 _pgAsiRow:129 _pgXpRow:152 _pgSlotRows:165 _pgAttention:206 _pgGrownLast:253 _pgClassRow:266 _pgClasses:310 _pgNext:326 _pgClassWord:380 _pgAvailableClasses:389 _pgActions:402 _pgBuild:420 openProgressTab:433 openProgress:443 pgTabActive:454 pgRefresh:461 pgSetSubclass:469 pgFocusSubclass:484 pgLevelUp:501 pgLevelDown:506 pgAfterLevelModal:512 pgAddClass:523 renderClassDev:537 _pgSheetAboutRow:556 _pgSubclassRows:574 syncClassFieldUI:600 _pgOwnSubclasses:645 pgEditSubclass:655 _subclassRecord:659 _subclassUnlock:664 _subclassClasses:669 _subclassPicked:675 _subclassRepick:680 subclassFormClassChanged:689 subclassAddFeature:695 subclassRemoveFeature:714 openSubclassForm:719 closeSubclassForm:746 _subclassFormDone:751 submitSubclassForm:759 deleteSubclassForm:801 openFeatureInfo:822 _fiRuleNotes:866 _mlTotal:904 _mlMissing:909 openMcLayout:915 mlSetClass:927 mlLevel:935 mlSetSub:944 mlAdd:949 mlRemove:955 _mlRender:961 _mlPruneAsi:1026 mlApply:1037

**app-settings.js** (1658 строк, 134 функций)  
_getTheme:8 _isEffectiveLight:15 _resolveTheme:22 _applyTheme:27 setTheme:42 _syncThemeButtons:48 _getAccent:59 _hasAccent:67 _applyAccent:70 setAccent:79 _syncAccentButtons:93 _getAutoAccent:124 _accentForClass:136 _applyClassAccent:139 _refreshAccent:142 setAutoAccent:150 _syncAutoAccentToggle:155 getEdition:171 setEdition:179 _syncEditionButtons:188 _getStatsLayout:205 _applyStatsLayout:212 _statsInCards:219 _statsRowTarget:223 _placeStatRows:241 setStatsLayout:264 _syncStatsLayoutButtons:271 _wakeLockSupported:287 _getWakeLockOn:288 _applyWakeLock:292 setWakeLock:307 _syncWakeLockButtons:312 _getHeaderAutohideOn:322 setHeaderAutohide:325 _syncHeaderAutohideButtons:330 _getTrackXpOn:338 _applyTrackXp:341 setTrackXp:344 _syncTrackXpButtons:349 _getAttackDamageOn:370 setAttackDamage:373 _syncAttackDamageButtons:377 isEditionSplit:386 setEditionSplit:389 _syncEditionSplitButtons:394 openBooksScreen:404 _bookRowHtml:408 _renderBooksScreen:418 setBookOn:450 setBooksPreset:456 _afterBooksChange:465 _syncBooksSummary:477 hbSetTab:493 hbCatalogLoad:498 hbCatalogInstall:506 _hbCatalogHtml:513 openHomebrewScreen:537 _hbCurrentChar:543 _renderHomebrewScreen:546 _hbSkillFormHtml:614 hbSkillToggle:635 hbSkillSave:641 hbSkillDelete:660 _hbClassSources:680 _hbClassFormHtml:690 hbClassOpen:750 hbClassClose:757 hbClassPick:761 _hbClassRead:768 _hbClassAfterSave:791 hbClassSave:798 hbClassDelete:832 _hbRaceSources:845 _hbRaceFormHtml:855 hbRaceOpen:915 hbRaceClose:923 hbRacePick:927 _hbRaceRead:934 _hbRaceAfterSave:961 hbRaceSave:977 hbRaceDelete:1010 _hbBuildFormHtml:1022 hbBuildOpen:1046 hbBuildClose:1056 hbBuildSave:1060 hbToggleNew:1088 hbCreatePack:1094 hbSetPackOn:1103 hbDeletePack:1107 hbPackLink:1113 hbImportPack:1142 hbImportPackFile:1146 hbExtract:1154 _getStatsCollapsed:1173 _applyStatsCollapsed:1176 toggleStatsCollapsed:1181 _getStoredDensity:1195 _getDefaultDensity:1203 _getDensity:1210 _applyDensity:1213 setDensity:1217 _syncDensityButtons:1223 _onViewportDensityChange:1231 _getFontScale:1249 _applyFontScale:1256 setFontScale:1267 _syncFontScaleUi:1278 _getGlassAlpha:1293 _getGlassBlur:1300 _applyGlassAlpha:1307 _applyGlassBlur:1308 setGlassAlpha:1309 setGlassBlur:1319 _syncGlassUi:1328 _getSpaceMode:1377 _applySpaceBg:1384 _isGot:1404 setGot:1405 _syncGotButtons:1413 _applyGotBg:1432 rnd:1448 setSpaceMode:1468 _syncSpaceButtons:1474 _spaceOnScroll:1493 _applyDymkaIcons:1521 _initAppLinks:1534 openSupportLink:1566 _isStandalone:1578 _isIos:1584 _installMode:1588 _syncInstallUi:1593 installApp:1606 openSettingsModal:1630 closeSettingsModal:1645

**app-sheet2.js** (645 строк, 29 функций)  
esc:14 fm:19 abName:20 listText:21 ensureNodes:29 render:82 build:115 acHtml:268 acRender:292 hpBlock:300 restBlock:332 atkRow:340 weaponsBlock:351 diceBlock:363 slotsBlock:373 condBlock:389 buildBattle:395 buildRail:399 buildPersona:404 buildSpellHead:415 classFeatures:429 classResources:478 rollsHtml:513 closePop:534 outside:542 onKey:543 openPop:544 poolFormula:596 schedule:630

**app-spells.js** (2444 строк, 119 функций)  
toggleSpellStatRow:9 toggleEmptySlotLevels:20 renderSpellSlots:27 rdSlotStripToggle:108 rdSlotMax:112 renderRdSlotStrip:130 togglePactSlot:165 adjustPactSlots:176 syncSpellSlotsFromClass:188 updateSpellSlots:197 toggleSpellSlot:208 adjustSpellSlots:219 restoreAllSlots:230 setSpellVersion:241 _syncSpellVersionLock:252 setSpellClass:261 _charIsThirdCaster:270 _charSpellClassKey:276 _charMaxCastableLevel:287 _defaultSpellVersion:295 toggleSpellOnlyAdded:301 _renderSpellOnlyAdded:305 _spellPrepRoom:317 _spellPrepPending:323 _renderSpellPrepAll:329 prepareAllSpells:336 openSpellSearch:353 markCharOwnClassFilter:379 closeSpellSearch:408 _featPickCtx:419 featAddFixedSpells:434 openFeatSpellPicker:460 _featPickProgressText:479 _renderFeatPickBar:485 featPickSetClass:506 _featPickCandidates:514 _renderFeatPickList:524 addFeatSpell:555 removeFeatSpell:576 _parseSpellClassList:600 _syncNewSpellClassChips:604 toggleNewSpellClass:611 _fillNewSpellDamageTypes:636 _toggleHidden:643 updateNewSpellMechFields:651 _hbFormulaCheck:666 _collectHbEffect:675 _spellIdArg:713 _findHomebrewSpell:719 openAddSpellForm:727 _syncCustomSpellAcrossChars:809 _purgeCustomSpellFromChars:827 deleteCustomSpell:846 _deleteCustomSpellConfirmed:855 closeAddSpellForm:869 submitNewSpell:873 renderSpellSearch:975 spellCompRu:1067 _thirdCasterSchoolWarn:1075 _spellAddIsPrep:1096 addSpell:1104 removeSpell:1143 toggleSpellCard:1158 renderMySpells:1163 _spellActiveBadgeText:1311 _spellActiveBadgeHtml:1315 updateSpellActiveBadges:1318 _prepEntries:1341 _spellPrepEntry:1359 _prepLimit:1364 calcMaxPrepared:1380 _known2014:1387 calcMaxKnownSpells:1403 _knownSpellCount:1409 calcMaxCantrips:1419 isPrepClass:1445 _subclassSpellNames:1451 syncSubclassSpells:1486 spellNeedsPrep:1528 _preparedCount:1544 openSpellCardsMenu:1552 isSpellPrepared:1567 toggleSpellPrepared:1577 renderPrepCounter:1603 _castableSlotOptions:1657 _wizardPick:1682 _spellMasteryFree:1685 _signatureResId:1690 _arcanumResId:1697 castSpell:1707 _castSpellWithSlot:1728 _finishCast:1776 applyCastEffects:1826 _applyCastForm:1863 openCastVariantChooser:1876 pickCastVariant:1915 closeCastVariantChooser:1925 _applyCastSummon:1938 _nextCastInstanceId:1972 _replaceCastInstance:1980 _ensureCastInstance:2010 _applyCastDamage:2030 _rollCastDamage:2057 _startCastRepeat:2127 castRepeatDamage:2141 _applyCastDebuff:2166 castSpellAttackMod:2207 castStatMod:2215 _agonizingBonus:2237 _applyCastHeal:2256 _castHealApply:2280 _applyCastTempHp:2286 applyCastTempHp:2303 _applyCastHpMaxBonus:2317 openCastChooser:2337 closeCastChooser:2358 canCastAsRitual:2371 castRitual:2393 cancelRitual:2432

**app-sync.js** (885 строк, 63 функций)  
_getSyncNotice:24 _getSyncCopy:25 setSyncNotice:26 setSyncCopy:27 _syncPrefButtons:28 _syncConflictText:35 _syncLog:44 _syncEnabled:48 _syncRedirectUri:52 _syncDevice:56 _syncGetAuth:63 _syncSetAuth:70 _syncTokenValid:77 syncSignIn:81 syncSignOut:98 syncTurnOff:109 _syncConsumeHash:132 _driveFetch:168 _driveList:182 _driveFind:189 _driveRead:193 _syncCheckDoc:202 _driveWrite:214 _syncLoadState:231 _syncSaveState:239 _syncRebase:245 pass:248 syncTombstone:263 _syncExpired:271 syncSchedule:277 _syncUserSpells:284 _syncHashes:289 _syncKeepLive:299 _syncNameDupes:319 _syncAskDupes:326 _syncDestructive:337 lost:338 _syncApply:346 _syncFixChar:389 _syncMergeExtra:394 _syncParts:408 _syncPackKey:411 _syncPackMeta:414 _syncPackEntries:416 _syncPackOverlay:430 _syncPackPart:448 _syncPacks:460 _syncRun:503 syncNow:578 syncOverwrite:633 _syncStable:643 _syncHashStr:651 syncHashChar:660 _syncClone:662 _syncUnpackChar:664 _syncPackChar:670 _syncMergeList:678 syncMerge:713 sameChar:734 sameSpell:735 _syncBtn:828 _syncTimeLabel:837 renderSyncRow:844

**app-ui.js** (1605 строк, 99 функций)  
injectSkeletons:12 firstLoadSkeleton:28 highlightMatch:39 renderDeityDatalist:58 openAvatarModal:81 closeAvatarModal:100 handleAvatarFile:103 applyAvatarFromUrl:129 applyAvatar:138 removeAvatar:156 renderSheetAvatar:175 prefersReducedMotion:191 animateCountUp:197 tick:205 _reportError:228 swProgressToast:259 swProgressToastRemove:272 swInstallFailed:276 swWatchFirstInstall:289 swRegister:321 swTelegramBlock:356 swSupportBlock:367 showUpdateModal:379 later:407 onKey:414 checkWhatsNew:424 showWhatsNewModal:436 toggleAccordion:475 initCharResources:495 getResourceMax:504 getCharResourceDefs:537 currentDieSize:567 crRow:579 crRestoreLabel:592 crResourceRow:608 crRecoveryHint:678 crResName:683 crFlexActs:692 _crFlexContext:711 _crFlexDone:721 flexSlotToPoints:728 flexPointsToSlot:742 crPointRecoveryAmount:761 crPointRecoveryActs:766 recoverPointsByResource:772 crPortentRolls:792 crPortentMeta:796 crPortentActs:802 _crPortentContext:808 crRollPortent:818 usePortent:825 crSlotRecoveryBudget:840 crSlotRecoveryActs:844 recoverSlotByResource:859 crFightingStyleName:885 crPassiveNotes:893 rollSneakAttack:900 rollResourceDie:924 crManeuverRows:943 crRowsHtml:962 crSetRows:999 renderClassResources:1014 spendResource:1032 resourceEffectOn:1053 resourceEffectOff:1061 resetResource:1068 toggleResourcePip:1078 resourceRollOnSpend:1103 resetResourcesByRest:1116 getJournal:1166 addJournalEntry:1171 filterJournal:1193 renderJournal:1200 deleteJournalEntry:1236 openAddJournalEntry:1245 closeAddJournalEntry:1250 saveJournalEntry:1253 getCompanions:1273 renderCompanions:1278 companionHP:1323 buildFamiliarFormOptions:1336 onCompanionTypeChange:1348 applyFamiliarForm:1356 openAddCompanionModal:1368 summonFamiliar:1385 openPrefilledCompanionModal:1395 openEditCompanionModal:1406 closeAddCompanionModal:1426 saveCompanion:1429 deleteCompanion:1454 switchProfilesTab:1470 clipChangelogText:1485 expandChangelogItem:1496 clCleanText:1508 renderChangelog:1514 openItemRef:1562 closeItemRef:1568 switchItemRef:1573 _syncHeaderHeight:1591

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

**version.js** (302 строк)  
APP_VERSION:9 APP_VERSION_DATE:10 APP_CHANGELOG_RECENT:12

**data.js** (4032 строк)  
_ASI:7 _FEAT:8 SCHEMA_VERSION:29 DAMAGE_TYPES:32 DEFAULT_CHARACTER:39 FAMILIAR_FORMS:134 SAVES_DATA:156 INJURY_TABLE_2014:168 CONDITIONS:189 EFFECTS_DATA:212 CLASS_FEATURES:267 SPELL_PREP_CLASSES:538 CANTRIPS_KNOWN_2014:547 SPELLS_KNOWN_2014:558 SPELL_SLOTS_BY_LEVEL:567 CLASS_HIT_DICE:651 SUBCLASSES:658 SOURCE_LABELS:679 SUBCLASS_SOURCE:706 SUBCLASS_CREDIT:766 BOOK_CODES:785 _booksOffCache:788 CLASS_SPELL_STAT:851 CLASS_SPELL_LIST_KEY:856 CLASS_SOURCE:862 SUBCLASS_LEVEL:879 SUBCLASS_FEATURES:896 WEAPON_PRESETS:1719 ITEM_ICONS:1763 CATEGORY_NAMES:1764 GEAR_PACKS:1773 RACE_GROUPS_2014:1869 RACE_DATA:1892 BACKGROUND_SKILLS:2509 BACKGROUND_ALIASES:2588 DEITY_ALIGN_LABELS:2601 DEITIES_DATA:2606 LANGUAGE_CATALOG:2674 RACE_LANGUAGES:2711 CLASS_LANGUAGES:2813 TOOL_CATALOG:2819 RACE_TOOLS:2875 CLASS_TOOLS:2887 SUBCLASS_LANGUAGES:2896 SUBCLASS_TOOLS:2919 RACE_ARMOR:2948 RACE_WEAPONS_SPECIFIC:2954 RACE_BONUS_FEATS:2970 RACE_BONUS_FEATS_2024:2971 RACE_STAT_PICKS:2972 RACE_SKILL_PICKS:2980 RACE_SKILL_FROM:2983 RACE_FLEX_STATS:2994 RACE_VARIABLE_TRAIT:3008 RACE_FIXED_SKILLS:3010 CLASS_WEAPONS_SPECIFIC:3021 RACE_NAME_POOLS:3034 RACE_NAME_GROUP:3076 SUBCLASS_ARMOR:3091 ARMOR_PRESETS:3127 skills:3144 ABILITY_INFO:3157 CLASS_SKILL_OPTIONS:3197 CLASS_SKILL_COUNT:3213 CLASS_SKILL_MC_COUNT:3214 CLASS_ARMOR_PROFS:3217 CLASS_RESOURCES:3238 ASI_LEVELS:3426 XP_THRESHOLDS:3434 APP_TELEGRAM_URL:3445 APP_BOOSTY_URL:3446 FEATS_DATA:3467 CASTER_TYPE:3793 THIRD_CASTER_SUBCLASSES:3803 THIRD_CASTER_SLOTS:3810 MULTICLASS_SPELL_SLOTS:3821 MULTICLASS_PREREQUISITES:3846 MULTICLASS_PROFICIENCIES:3865 EDITION_DATA:3895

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

**crafting-rules.js** (830 строк)  
CRAFT_NR:7 CRAFT_DIRS:8 CRAFT_MOV:9 CRAFT_TIERS:11 CRAFT_CORR:13 CRAFT_G:20 CRAFT_ACTS:147 CRAFT_PZ:202 CRAFT_AV:231 CRAFT_REF:486 CRAFT_PACE:595

