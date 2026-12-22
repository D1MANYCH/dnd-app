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
| 6606–6837 | RACIAL BONUS BAR |
| 6838–6946 | COMPACT STATS GRID |
| 6947–7190 | UI6-4: ЛИСТ ХАРАКТЕРИСТИК — режимы «2024» / «Классический». |
| 7191–7242 | Режим «Классический»: регион эмулирует сетку 6/3, карточки — |
| 7243–7290 | UI-fix: телефон (≤767px) + вид 2024 — компактные карточки в 2 колонки. |
| 7291–7395 | COMPACT SKILLS |
| 7396–7437 | UI5-5: МОБИЛЬНЫЕ ТАЧ-ТАРГЕТЫ (≥44px) |
| 7438–7509 | ACCORDION |
| 7510–7516 | CLASS RESOURCES |
| 7517–7613 | ASI MODAL |
| 7614–7773 | APP VERSION |
| 7774–7783 | COMPANIONS |
| 7784–7833 | FEATS LIST IN ASI |
| 7834–8079 | PROFILES TABS (Чейнджлог) |
| 8080–8155 | TAKEN FEATS |
| 8156–8353 | SW UPDATE MODAL |
| 8354–8399 | УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ |
| 8400–8548 | INVENTORY SLOTS SYSTEM |
| 8549–8744 | HELP / ONBOARDING (HELP-1) — табовый help-центр. |
| 8745–8927 | HELP-3 — Приветствие первого запуска (#welcome-modal) |
| 8928–9077 | HELP-4 — Движок интерактивного тура (подсветка). |
| 9078–9147 | 3D DICE CUBE |
| 9148–9490 | FEAT-LOG: панель журнала сессии (выезжает справа) |
| 9491–9564 | DESKTOP LAYOUT — centered max-width |
| 9565–9589 | INSPIRATION |
| 9590–9629 | CONCENTRATION |
| 9630–10150 | WEAPON CARDS WITH ROLL BUTTONS |
| 10151–10245 | ПОПАП РЕЖИМА БРОСКА (Преимущество / Помеха) |
| 10246–10306 | СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ |
| 10307–10328 | БОЙ ДВУМЯ ОРУЖИЯМИ (Two-Weapon Fighting) |
| 10329–10441 | КЛАССОВЫЕ ВЫБОРЫ — карточки в asi-container |
| 10442–10469 | R6: Ассеты (декор) |
| 10470–11337 | 📝 Вкладка «Записи по персонажу» — фаза N2 |
| 11338–11421 | STYLE-4b: кнопки, которым ширину давал элементный button{width:100%}. |
| 11422–11430 | BUGFIX-6: мобильная вёрстка (≤540px) |
| 11431–11488 | UI-13: доступ к настройкам и усиление back-кнопки |
| 11489–11807 | UI-10. Skeleton-лоадеры + подсветка совпадений поиска |
| 11808–11834 | UI5-6: ПОЛИРОВКА — единый фокус клавиатуры + шевроны аккордеонов |
| 11835–11860 | Светлая тема: цветные акценты, подобранные под тёмный фон и |
| 11861–11943 | Дымка v5: чипы состояний, мини-индикаторы, SVG-иконки |
| 11944–12867 | STYLE-5: одна поверхность для всех карточек-контейнеров. |
| 12868–12914 | MOTION: переходы между экранами и под-меню встречающего экрана. |
| 12915–13010 | STYLE-8a2 · «Лист»: блок характеристик — реестр |
| 13011–13342 | DISC-1 · Ромб раскрытия |
| 13343–13878 | STYLE-8a2 · остальной «Лист» в языке встречающего экрана |
| 13879–13990 | LVL-2 · Экран «Развитие» (#screen-progress) |
| 13991–14135 | LVL-3 · Раздел «Класс и развитие» на листе и дубль ресурсов в «Бою» |
| 14136–14336 | STYLE-8b3: список «Мои заклинания» — рецепт «Сумки» + чип действия |
| 14337–14345 | STYLE-8b3-fix: срезанный ромб |
| 14346–14612 | STYLE-8b3b: два оставшихся блока «Магии» |
| 14613–15073 | STYLE-8d2 · Вкладка «Бой» в языке встречающего экрана |
| 15074–15084 | STYLE-8M-3: ОКНА-ЭКРАНЫ, ДОЗАХОД — «Повышение уровня», «Отдых», |
| 15085–16890 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |
| 16891–17136 | ГОТ-1: оформление «Готика» (проба) — всё под :root[data-got] (ключ dnd_got, атрибут data-got на <html>). |
| 17137–17339 | ГОТ-2: выбор персонажа — колода карт. Гравюры классов (assets/got/cls) |
| 17340–17415 | ГОТ-3: значки — гравюры (assets/got/ico, маски белого штриха). |
| 17416–17509 | ГОТ-4: комнаты разделов |
| 17510–17631 | ГОТ-6: хром и окна |
| 17632–17698 | ГОТ-8: правки хрома по арт-критику ГОТ-7 |
| 17699–17773 | ГОТ-9: свои картинки 16:9 для ПК (главная и комнаты, обе темы) |

## index.html — блоки верхнего уровня (`#id:строки`)

#bgGlass:99-101 #drawer-overlay:102-103 #side-drawer:104-142 #screen-settings:143-243 #header-autohide-row:244-260 #wake-lock-row:261-291 #edition-row:292-336 #install-row:337-347  
#welcome-modal:348-352 #welcome-step-1:353-371 #welcome-step-2:372-406 #header-avatar:407-412 #status-bar:413-416 #status-inspiration:417-417 #status-concentration:418-420 #status-ritual:421-423  
#status-conditions-btn:424-437 #screen-home:438-440 #home-art:441-468 #home-sub-new:469-524 #home-install:525-532 #home-hero:533-533 #home-hero-emblem:534-537 #home-hero-sub:538-538  
#home-hero-chips:539-549 #screen-characters:550-569 #char-select-bar:570-597 #char-hero:598-598 #char-hero-emblem:599-602 #char-hero-sub:603-603 #char-hero-chips:604-604 #char-hero-actions:605-613  
#screen-data:614-630 #backup-panel:631-635 #backup-list:636-637 #sync-row:638-638 #storage-status:639-651 #screen-about:652-655 #app-version-row:656-663 #ptab-info:664-671  
#app-links-row:672-675 #app-legal-note:676-681 #ptab-changelog:682-687 #changelog-list:688-694 #screen-character:695-695 #tab-sheet:696-698 #creation-wizard-banner:699-706 #cw-edition-row:707-716  
#cw-validation:717-719 #basic-locked-bar:720-728 #creation-todo:729-738 #sheet-avatar:739-751 #char-build-badge-wrap:752-766 #char-class-mc:767-791 #char-subclass-rec:792-792 #char-subclass-mc:793-1001  
#char-books:1002-1006 #race-bonus-display:1007-1007 #race-extras-panel:1008-1008 #class-skills-panel:1009-1010 #background-feature-display:1011-1012 #bg-extras-panel:1013-1056 #abilgen-row:1057-1063 #stats-collapse-btn:1064-1071  
#abilities-region:1072-1075 #proficiency-bonus-2024:1076-1077 #insp-card-2024:1078-1087 #abil-col-1:1088-1088 #stat-block-str:1089-1090 #mod-str:1091-1097 #abil-save-slot-str:1098-1098 #abil-skills-slot-str:1099-1101  
#stat-block-dex:1102-1103 #mod-dex:1104-1110 #abil-save-slot-dex:1111-1111 #abil-skills-slot-dex:1112-1114 #stat-block-int:1115-1116 #mod-int:1117-1123 #abil-save-slot-int:1124-1124 #abil-skills-slot-int:1125-1128  
#abil-col-2:1129-1129 #stat-block-con:1130-1131 #mod-con:1132-1138 #abil-save-slot-con:1139-1139 #abil-skills-slot-con:1140-1142 #stat-block-wis:1143-1144 #mod-wis:1145-1151 #abil-save-slot-wis:1152-1152  
#abil-skills-slot-wis:1153-1155 #stat-block-cha:1156-1157 #mod-cha:1158-1164 #abil-save-slot-cha:1165-1165 #abil-skills-slot-cha:1166-1179 #saves-grid:1180-1189 #skills-container:1190-1192 #passive-perception:1193-1212  
#ws-hp-banner:1213-1218 #hp-dmg-row:1219-1228 #hp-dmg-body:1229-1249 #death-saves-section:1250-1281 #hp-armor-body:1282-1324 #hp-hd-body:1325-1338 #hp-rest-body:1339-1366 #class-dev-section:1367-1369  
#cd-head:1370-1370 #cd-res:1371-1371 #cd-attn:1372-1373 #cd-about:1374-1382 #ac-formula:1383-1384 #ac-modifiers:1385-1388 #cond-manage-home:1389-1389 #cond-manage:1390-1395  
#conditions-grid:1396-1403 #injuries-body:1404-1411 #effects-grid:1412-1419 #resistances-container:1420-1430 #prof-card:1431-1434 #armor-prof-container:1435-1438 #weapon-prof-container:1439-1442 #tools-container:1443-1446  
#languages-container:1447-1454 #companions-list-sheet:1455-1466 #tab-progress:1467-1468 #pg-body:1469-1470 #tab-spells:1471-1473 #spell-stat-card:1474-1495 #spell-mod-display:1496-1501 #spell-dc-display:1502-1507  
#spell-attack-display:1508-1513 #spell-stats-by-class:1514-1525 #spell-slots-card:1526-1530 #spell-slots-visual:1531-1537 #concentration-block:1538-1555 #rd-find-spl-wrap:1556-1556 #prep-counter:1557-1557 #my-spells-list:1558-1559  
#rd-slot-strip:1560-1561 #tab-inventory:1562-1565 #rd-find-inv-wrap:1566-1582 #weight-fill:1583-1617 #inventory-list:1618-1622 #inv-coins-card:1623-1627 #rd-exch:1628-1638 #inv-pouches:1639-1695  
#tab-craft:1696-1697 #tab-notes:1698-1724 #notes-subtabs:1725-1726 #notes-main:1727-1728 #taken-feats-section:1729-1733 #taken-feats-list:1734-1737 #tab-party:1738-1747 #my-char-card:1748-1761  
#allies-list:1762-1776 #npcs-list:1777-1792 #monsters-list:1793-1804 #companions-list-world:1805-1815 #tab-battle:1816-1821 #weapons-list:1822-1824 #ws-card:1825-1827 #saved-roll-form:1828-1834  
#saved-roll-err:1835-1836 #saved-rolls-list:1837-1840 #battle-res-card:1841-1842 #battle-res-rows:1843-1844 #battle-setup-screen:1845-1855 #battle-setup-list:1856-1856 #battle-difficulty:1857-1860 #battle-tracker-screen:1861-1865  
#battle-turn-info:1866-1871 #battle-repeat-strip:1872-1872 #battle-tracker-list:1873-1882 #tab-rest:1883-1885 #rest-main-screen:1886-1887 #rest-card-short:1888-1890 #hit-dice-section:1891-1892 #hit-dice-controls-total:1893-1897  
#hit-dice-by-size:1898-1903 #rest-card-long:1904-1906 #rest-food-section:1907-1917 #rest-result-screen:1918-1920 #rest-result-details:1921-1930 #tab-journal:1931-1945 #journal-list:1946-1952 #screen-itemref:1953-1955  
#item-ref-tabs:1956-1961 #item-ref-weight:1962-2000 #item-ref-slots:2001-2032 #screen-dmref:2033-2035 #dm-ref-tabs:2036-2040 #dm-ref-ed:2041-2041 #dm-ref-cond:2042-2042 #dm-ref-combat:2043-2043  
#dm-ref-world:2044-2048 #screen-wiki:2049-2059 #wiki-jumps:2060-2061 #wiki-body:2062-2067 #screen-craft:2068-2070 #craft-root:2071-2075 #screen-wikiclass:2076-2080 #wikiclass-edition-row:2081-2085  
#wikiclass-body:2086-2091 #screen-wikilore:2092-2096 #wikilore-edition-row:2097-2101 #wikilore-body:2102-2107 #screen-help:2108-2129 #help-wiki-row:2130-2131 #help-about:2132-2155 #help-start:2156-2180  
#help-sheet:2181-2204 #help-progress:2205-2250 #help-spells:2251-2267 #help-inventory:2268-2280 #help-battle:2281-2305 #help-party:2306-2322 #help-notes:2323-2331 #help-journal:2332-2340  
#help-planes:2341-2368 #help-dice:2369-2380 #help-edition2024:2381-2420 #help-data:2421-2437 #help-marks:2438-2460 #conc-details-modal:2461-2471 #conc-detail-duration-row:2472-2479 #conc-detail-desc-row:2480-2489  
#add-journal-modal:2490-2513 #add-npc-modal:2514-2543 #add-ally-modal:2544-2581 #screen-monsters:2582-2594 #srd-monster-count:2595-2595 #srd-monster-results:2596-2600 #srd-npc-modal:2601-2610 #srd-npc-count:2611-2611  
#srd-npc-results:2612-2619 #screen-monsterform:2620-2657 #monster-cr-note:2658-2660 #monster-stats:2661-2662 #monster-saves:2663-2664 #monster-attacks:2665-2688 #screen-levelup:2689-2693 #lu-screen-multiclass:2694-2695  
#lu-mc-current-classes:2696-2698 #lu-mc-new-class:2699-2703 #lu-mc-prereq-warn:2704-2704 #lu-mc-subclass-row:2705-2713 #lu-screen-preview:2714-2746 #lu-slots-card:2747-2748 #lu-slots-info:2749-2752 #lu-build-hint:2753-2753  
#lu-features-container:2754-2762 #lu-screen-choices:2763-2764 #lu-choices-body:2765-2771 #lu-screen-result:2772-2773 #lu-result-title:2774-2774 #lu-result-body:2775-2781 #screen-wildshape:2782-2787 #ws-limits:2788-2788  
#ws-results:2789-2793 #screen-conditions:2794-2797 #cond-active:2798-2798 #cond-manage-screen:2799-2803 #screen-hphistory:2804-2806 #hp-history-list:2807-2812 #asi-modal:2813-2817 #asi-build-hint:2818-2832  
#asi-feat-list:2833-2833 #asi-stat-grid:2834-2834 #asi-preview:2835-2843 #class-choice-modal:2844-2859 #dice-modal:2860-2892 #dice-file-hint:2893-2893 #dice3d-result:2894-2905 #dice-result-display:2906-2919  
#dice-pick-hint:2920-2920 #dice-mode-segment:2921-2925 #dice-formula-panel:2926-2943 #dice-fan:2944-2952 #dice-popover-settings:2953-3000 #dice-popover-history:3001-3012 #dice-history:3013-3021 #screen-spellsearch:3022-3024  
#spell-feat-bar:3025-3040 #spell-ver-filter:3041-3047 #spell-class-filter:3048-3080 #class-filter-legend:3081-3082 #spell-search-count:3083-3085 #spell-search-results:3086-3089 #cast-spell-modal:3090-3094 #cast-spell-options:3095-3097  
#add-spell-modal:3098-3137 #new-spell-target-row:3138-3142 #new-spell-class-chips:3143-3189 #new-spell-mech-fields:3190-3194 #new-spell-mech-dmg-row:3195-3214 #new-spell-mech-half-row:3215-3217 #new-spell-mech-mod-row:3218-3228 #subclass-modal:3229-3239  
#subclass-target-row:3240-3241 #subclass-features:3242-3250 #item-modal:3251-3295 #item-armor-fields:3296-3314 #item-effects-rows:3315-3318 #new-item-target-row:3319-3325 #coin-exchange-modal:3326-3364 #exch-preview:3365-3371  
#screen-magiccatalog:3372-3399 #magic-catalog-count:3400-3400 #magic-catalog-list:3401-3404 #screen-gearcatalog:3405-3409 #gear-packs-list:3410-3423 #gear-catalog-count:3424-3424 #gear-catalog-list:3425-3429 #weapon-modal:3430-3433  
#weapon-picker-section:3434-3436 #weapon-filter-chips:3437-3446 #weapon-presets-list:3447-3447 #weapon-pick-bar:3448-3505 #new-weapon-target-row:3506-3512 #rd-quick-dock:3513-3513 #character-tabs:3514-3532 #quick-roll-strip:3533-3538  
#qrs-list:3539-3549 #active-effects-panel:3550-3554 #aef-list:3555-3561 #hp-toast-container:3562-3564 #add-companion-modal:3565-3581 #companion-familiar-row:3582-3602 #mob-sheet:3603-3606 #mob-sheet-list:3607-3610  
#confirm-modal:3611-3624 #avatar-modal:3625-3628 #avatar-modal-preview:3629-3656 #screen-builds:3657-3684 #bp-list:3685-3689 #screen-buildguide:3690-3692 #bg-body:3693-3697 #screen-buildplan:3698-3700  
#bp-plan-body:3701-3705 #screen-abilityinfo:3706-3708 #ai-body:3709-3713 #screen-abilgen:3714-3716 #ag-body:3717-3721 #screen-books:3722-3724 #books-body:3725-3729 #screen-homebrew:3730-3732  
#homebrew-body:3733-3737 #screen-mclayout:3738-3740 #ml-body:3741-3745 #screen-featureinfo:3746-3748 #fi-body:3749-3753 #screen-creator:3754-3756 #cr-progress:3757-3757 #cr-body:3758-3768  
#app-log-panel:3769-3788 #app-log-list:3789-3996 #notes-entry-modal:3997-4045  

## Функции по файлам (`имя:строка`)

**rules.js** (2178 строк, 153 функций)  
getProficiencyBonus:8 getMod:15 formatMod:16 calculateMaxHP:19 _hpClassEntries:28 rulesMaxHPBase:42 rulesHasClass:57 rulesHitDicePool:62 _hdSizesDesc:70 rulesHitDiceSpentBy:76 rulesHitDiceLabel:100 rulesPickHitDice:110 rulesClampHitDice:122 rulesRitualMinutes:134 rulesHitDieHeal:141 rulesSpendHitDice:147 charClassLevel:173 charHasClass:183 charClassLevelOr:193 charAsiSlots:202 charEpicSlots:217 charSubclassPending:235 charXpNext:248 rulesJackOfAllTrades:259 charClassSubclass:264 rulesHasFeat:273 rulesHasFightingStyle:278 rulesHasDraconicResilience:290 rulesHasDazzlingFootwork:295 rulesRemarkableAthlete:300 rulesUntrainedCheckBonus:306 rulesHasExpertise:313 getInitiativeMod:327 rulesAuraOfProtection:347 rulesClassSaveProf:357 rulesAttuneLimit:365 rulesSoulOfArtifice:371 rulesSaveBonus:376 rulesDivineSmiteFormula:386 rulesDivineStrikeDice:395 rulesHealBonus:410 rulesSkillBonus:416 rulesOrderSkillBonus:423 _rulesCheckBonus:430 rulesCustomSkill:439 rulesCustomSkillBonus:444 rulesPassivePerception:453 rulesSpellStats:457 rulesClassNames:474 rulesClassSpellListKey:478 rulesClassUnarmored:483 rulesHasPactCaster:489 rulesClassRitualCaster:495 _spellStatMod:499 rulesSpellStatsByClass:507 rulesWeaponMods:525 rulesMartialArtsDie:553 rulesActiveEffects:563 rulesWeaponIsThrowable:571 rulesWeaponIsRanged:576 rulesEffectDamageBonus:586 rulesEffectResists:601 rulesOffhandDamageMod:607 armorPenalties:616 rulesItemArmor:631 rulesArmorItem:643 rulesItemEffectActive:661 rulesItemEffects:666 rulesStat:702 rulesStatMod:710 _injuryEffectClean:717 injuriesClean:732 rulesInjuries:748 rulesInjuryEffects:750 _rulesItemAcInto:762 rulesAC:768 rulesACParts:948 charCasterLevel:978 classSpellSlotRow:1022 getMulticlassSpellSlots:1035 rulesApplyFeatureStats:1076 rulesRestoreLevelFields:1093 rulesApplySpellSlots:1112 resolvePactSlots:1136 restoreItemCharges:1146 rulesHitDieSides:1163 rulesShortRest:1169 rulesLongRestBlockReason:1204 rulesLongRest:1217 rulesExhaustionLevel:1289 rulesEffectiveHpMax:1295 _dsReset:1302 _dsCount:1303 _dsFill:1304 _condAdd:1305 _condRemove:1306 rulesIsDead:1308 rulesInjuryHpDead:1313 rulesIsStable:1317 rulesRegainFromZero:1322 rulesSetHp:1328 rulesDamageAfterDefenses:1340 rulesApplyDamage:1352 rulesDeathSaveBlockReason:1389 rulesDeathSave:1396 rulesConditionRollMods:1416 rulesSpeedBonus:1450 rulesEffectiveSpeed:1463 rulesArmorStealthDisadv:1490 rulesFeatPrereqMissing:1499 rulesFeatStatChoice:1526 rulesFeatStatOptions:1534 rulesFeatSlotCount:1547 rulesFeatSpellFits:1552 rulesFeatSpellCandidates:1563 rulesFeatSpellLabel:1567 rulesFeatSpellProgress:1572 rulesFeatClassOptions:1597 rulesFeatFreeResId:1610 rulesResetFeatFree:1613 concSaveParams:1624 rulesCrToXp:1667 rulesCrToProf:1673 rulesCrValue:1680 rulesWildShapeLimits:1691 rulesPolymorphLimits:1715 rulesCombatWildShapeHeal:1720 rulesBeastAllowed:1725 rulesFormStart:1732 rulesFormOwnHp:1746 rulesFormDamage:1751 rulesFormHeal:1766 rulesEncounterMultiplier:1773 rulesEncounterDifficulty:1782 rulesClassLangChoice:1808 getCharClassPairs:1813 charEditionMismatch:1827 findLangInCatalog:1835 ensureLanguagesArray:1847 recalcLanguagesFromSources:1863 add:1868 findToolInCatalog:1915 ensureToolsArray:1927 getBackgroundDef:1948 validateBgStatChoice:1984 parseBackgroundToolEntry:2004 recalcToolsFromSources:2019 add:2024 ensureArmorWeaponFields:2089 recalcArmorWeaponFromSources:2102 addArmor:2108 addWeapon:2109 addSpec:2158

**app-asi.js** (969 строк, 45 функций)  
asiMarkUsed:18 openASIModalForLevel:29 openExtraFeatModal:36 openASIModal:47 closeASIModal:104 buildASIStatGrid:116 getASIMode:137 toggleASIStat:142 updateASIPreview:173 getFeatDef:244 _featPickerList:262 buildFeatList:277 filterFeatList:312 _asiFeatPreview:329 _asiFeatBlocked:353 _featStatPickHtml:366 _asiFeatReady:379 selectFeatStat:383 selectFeat:388 asiPruneToLevel:403 _asiUnlockSheet:416 _asiShowStatModes:425 _statGain:436 applyASI:442 renderTakenFeats:612 removeFeat:672 featSkillPick:702 _agBonus:736 _agPbSpent:747 _agBase:753 _agReady:761 openAbilGen:766 _agInit:776 agSetMode:793 agOwn:799 agPb:811 _agSwap:821 agStd:828 agPick:834 agRoll:840 _agCtl:853 owner:867 _agRender:882 agApply:942 _agCommit:950

**app-backup.js** (225 строк, 10 функций)  
_backupLog:28 _backupOpenDb:32 listBackupSnapshots:48 createBackupSnapshot:68 initAutoBackup:111 restoreBackupSnapshot:127 createBackupNow:158 _backupFmtDate:171 toggleBackupPanel:177 renderBackupList:189

**app-builds.js** (1775 строк, 50 функций)  
_withBuilds:7 openBuildPicker:17 setBuildEdition:45 bpRoleLabel:53 renderBuildPicker:61 renderBuildBadge:139 renderEditionBadge:155 openBuildBadgeMenu:168 unlinkBuild:174 _setCharBuildId:184 _stemSet:201 _matchByStems:207 _weaponMatchNames:215 _findWeapon:218 _findArmorPreset:243 placeStartingItem:260 confirmApplyBuild:386 applyBuild:396 _applyBuildCore:419 _pick:923 _finishBuildSheet:1028 _glossNorm:1047 _reEscape:1048 _glossEd:1049 _glossBuild:1050 ingest:1052 _glossIndex:1074 glossarizeHtml:1082 _glossPopoverEl:1096 hideGlossPopover:1108 showGlossPopover:1113 _glossBindOnce:1135 openBuildGuide:1166 gx:1189 _list:1190 getBuildLevelRec:1255 getBuildRecChoiceOption:1264 getBuildRecChoiceIds:1272 getBuildRecFeat:1277 getBuildRecAsi:1287 getBuildRecSubclass:1294 parseAsiFromHeadline:1302 _buildFeatNameMap:1316 parseFeatFromHeadline:1358 parseSpellsFromHeadline:1375 getBuildRecSpellObjs:1621 openBuildPlan:1641 _cpSubclassOf:1694 _cpClassSwitch:1705 openClassPlan:1720

**app-cast-effects.js** (352 строк, 16 функций)  
_revertCastInstanceBody:11 removeCastEffectsForSpell:31 clearAllCastEffects:76 expireCastEffectsByUnits:97 setConcentration:115 openConcDetails:149 closeConcDetails:175 endConcentration:183 updateConcentrationDisplay:196 _aefRemainingLabel:236 _aefRowHtml:251 renderActiveEffectsFab:265 toggleActiveEffectsPanel:285 _aefBindOutside:304 advanceActiveEffects:324 removeActiveEffect:336

**app-combat.js** (3570 строк, 171 функций)  
showRollModePopup:10 rollHintText:39 rollD20WithMode:52 formatRollMode:67 formatRollModeLabel:82 showDualDice:89 formatDiceInfoStr:107 rollSavingThrow:120 rollAbilityCheck:135 rollInitiative:149 rollSkillCheck:160 initSaves:179 autoSelectProficiencies:214 initSkills:257 toggleAbilOpen:285 abilityBreakdown:297 openAbilityInfo:330 toggleExpertise:365 loadExpertise:384 renderCustomSkills:401 _customSkillAt:439 toggleCustomSkill:443 rollCustomSkill:453 updateSkillProfCount:462 updateSkillSources:478 updateClassFeatures:502 calculateAC:517 toggleInspiration:578 updateStatusCounter:591 updateStatusBar:604 updateInspirationLabels:646 updateStatDisplay:663 updateAllStatDisplays:668 adjustStat:672 adjustCoin:695 renderCoinMob:709 openCoinSheet:719 setCoinFromSheet:729 updateCoinTotal:736 openCoinExchange:748 closeCoinExchange:753 previewExchange:757 coinExchangeCalc:785 confirmExchange:790 syncClassSelectOptions:815 updateSubclassOptions:835 updateSubclassRecHint:902 featHpPerLevel:917 featHpFlat:926 recalculateHP:935 updateChar:990 toggleProficiency:1057 calcStats:1080 setSpellStat:1154 calcSpellStats:1165 _toggleNonCasterCards:1220 showSpellCasterCards:1231 onRaceChange:1239 renderBooksRow:1378 openMobSheet:1406 closeMobSheet:1413 mobSheetActs:1415 openBooksSheet:1420 toggleCharBook:1431 populateRaceSelect:1450 _packRaceOptions:1496 _speciesEffective:1509 _renderSpeciesBar:1522 _speciesChoiceOptions:1537 toggleSpeciesChoice:1544 syncSpeciesSpells:1558 rollRandomName:1604 pick:1612 build:1613 _raceSkillAllowance:1629 _raceFlexCount:1639 _raceFlexFits:1645 _raceFlexApply:1652 _setExtrasHtml:1662 renderRaceExtras:1671 toggleHalfElfStat:1842 toggleRaceFlexStat:1868 setRaceVariableTrait:1898 _raceSkillSet:1915 _pickHide:1929 _pickExpandBtn:1933 pickExpand:1936 raceLangGoto:1943 toggleRaceSkill:1951 _classSkillList:1980 _skillsFromOtherSources:1993 _skillsByName:2003 _pickCustomSkills:2010 _skillNameBySi:2014 _skillHas:2020 _skillTakenElsewhere:2030 _classSkillHeld:2045 _classSkillSync:2051 renderClassSkills:2082 toggleClassSkill:2129 openRaceFeatModal:2157 removeRaceFeat:2177 applyBasicLockUI:2212 _cwEditionBusy:2246 syncCwEdition:2251 setDraftEdition:2263 updateLockButtonState:2273 lockBasicInfo:2311 unlockBasicInfo:2332 isSheetLocked:2362 sheetLockGuard:2368 applySheetLockUI:2374 _creationTodo:2403 add:2407 src:2408 scheduleCreationTodo:2504 renderCreationTodo:2509 creationTodoGo:2536 openLockSheet:2548 _creationUiReset:2561 _isMobSheet:2562 renderIdentitySummary:2563 toggleIdentityMore:2582 renderProfSummary:2586 toggleProfCard:2601 openAcSheet:2607 _mobMarkClamp:2620 init:2629 lockSheet:2650 doLock:2654 onBackgroundChange:2670 _bgSkillsOf:2715 _bgUncheckOld:2722 _bgCheckSkills:2730 renderBackgroundFeature:2743 _bgStatShort:2788 populateBackgroundSelect:2791 _bgRevertStatChoice:2822 _bgAppliedStat:2835 _bgApplyStat:2840 setBgStatMode:2852 toggleBgStat:2864 _bgAfterStats:2887 _bgRevertFeatEffects:2898 syncOriginFeat:2923 toggleBgCustom:2959 _toggleBgCustom14:2995 toggleBgSkillPick:3040 _renderBgCustom14:3065 giveBackgroundEquipment:3102 renderBackgroundExtras:3147 _armorFromSelect:3255 renderArmorSelect:3269 onArmorPick:3304 onShieldPick:3318 onArmorChange:3337 onManualAC:3366 setManualAC:3374 _armorAutoValue:3383 restoreAutoAC:3394 onManualMaxHP:3406 calcCoinWeight:3429 getActiveConditionsForRender:3443 toggleConditionsPopup:3472 openConditionsPopup:3477 closeConditionsPopup:3493 renderConditionsPopup:3497 _renderCondActive:3507 addGroup:3544 row:3551 fxRow:3562

**app-conditions.js** (739 строк, 47 функций)  
renderResistances:9 addResistance:58 removeResistance:82 applyDamageResistance:91 conditionShortName:98 _condMatches:121 setConditionsSearch:126 toggleConditionsActiveOnly:127 _condSortSet:135 renderConditionsGrid:138 toggleConditionDesc:192 toggleEffectDesc:200 initConditions:207 getExhaustionLevel:239 adjustExhaustion:246 updateExhaustionDisplay:272 toggleCondition:293 updateConditionsCount:321 loadConditions:330 refreshSaveBonuses:340 _fxMatches:357 setEffectsSearch:362 setEffectsType:363 toggleEffectsActiveOnly:371 renderEffectsGrid:377 initEffects:461 toggleEffect:481 updateEffectsCount:513 loadEffects:522 injuryEffectLabel:531 _injuryTable:539 _injuryTables:541 _injuryTableBy:549 _injuryRowFor:553 _injuryFormHtml:557 renderInjuries:579 _injuriesChanged:610 injuryAdd:619 injuryAddFromTable:629 injuryRollTable:637 injuryAddPick:647 injuryFormTarget:653 injuryFormToggle:657 _injuryFormEffect:664 injuryFormSave:674 injuryRemove:719 injuryDay:728

**app-core.js** (2054 строк, 105 функций)  
$:8 fmtNum:10 getCurrentChar:15 openModal:17 _syncModalOpenFlag:26 closeModal:35 debounce:52 localDateStamp:75 migrateToMulticlass:86 syncClassFields:100 isMulticlass:108 getClassLabel:113 getClassLine:122 checkMulticlassPrereqs:132 check:135 autoFillItemWeight:179 setItemQty:196 _openFromLaunchParams:280 _craftPlural:292 renderCraftHub:293 openCraftScreen:309 _blockSaving:322 _unblockAfterRestore:337 _loadCharsSafe:347 _onStorageChange:362 _charOpenedMap:380 _markCharOpened:383 _charSeenAt:389 _stampCurrentCharUpdated:394 saveToLocal:409 initPersistentStorage:435 _formatStorageBytes:456 updateStorageStatus:464 currentScreenName:526 screenBack:532 _modalVisible:551 _closeOpenModals:554 headerBack:564 _rdScreenOpen:592 _rdWatchClose:597 initRdScreens:610 _screenMotionOk:658 _screenEnter:664 _purgeDraftChars:675 showScreen:688 updateHeaderTitle:799 syncDrawerHeader:853 switchTab:865 _rdSheetView:909 openDrawer:928 closeDrawer:941 showCharacterNav:953 hideCharacterNav:961 isInteractive:981 currentActiveTab:1004 scrolledDown:1069 closeAction:1076 reset:1083 end:1116 createNewCharacter:1136 getClassColor:1159 getClassIcon:1175 gotArtStyle:1183 gotClassArtHtml:1186 getAbilityIcon:1193 getConditionIcon:1208 getConditionChipIcon:1232 getSpellClassIcon:1250 getSchoolSlug:1268 getSchoolIcon:1272 stripLeadingEmoji:1285 formatTimeAgo:1289 setCharSort:1303 setCharSearch:1310 duplicateCharacter:1314 exportOneCharacter:1326 toggleCharSelectMode:1338 _charSelectedList:1347 _updateCharSelectBar:1350 toggleCharSelected:1367 charSelectAll:1371 _charSelectEmptyToast:1376 exportSelectedCharacters:1379 duplicateSelectedCharacters:1386 deleteSelectedCharacters:1401 updateCharCounter:1419 onDragStart:1436 onDragOver:1437 onDrop:1438 renderCharacterList:1449 renderCharPlate:1548 deleteCharacter:1614 showConfirmModal:1628 safeSet:1682 safeSetChecked:1686 loadCharacter:1695 showToast:1891 showFieldError:1911 clearFieldError:1933 toastAddAction:1943 emptyStateHtml:1961 openHPHistory:1972 closeHPHistory:2000 updateVersionBlock:2005 forceAppUpdate:2036

**app-craft-env.js** (815 строк, 119 функций)  
$:12 SV:13 ED:14 day:15 pl:16 trH:17 rests:18 sg:19 encOff:20 E:21 pt:35 empty:36 restLeft:37 pcOf:40 chk:45 dcOf:51 dcWhy:52 chance:53 risk:55 crn:61 img:64 herb:69 trail:74 head:100 grows:104 place:109 sum:123 gotHtml:128 gotTxt:131 cardTxt:132 pick:143 known:150 lootHint:151 lootCh:155 fightHtml:156 cutHtml:163 take:167 toBattle:177 toTracker:186 runHtml:191 road:216 roadSet:234 longRest:241 lineOf:248 start:256 go:263 leave:275 finish:279 M:292 money:298 igAll:299 rar:300 price:301 hd:302 buySum:303 stock:304 item:305 purse:306 setCoins:307 pay:313 gain:314 hagB:322 bagN:328 about:329 waitTxt:335 mkTile:336 tiles:341 seen:345 hagTxt:351 mkBar:352 mkRoll:360 mkTown:368 bar:380 mkBuyBar:385 focusQ:398 mkBuy:399 mkPick:411 sellSum:419 sells:420 mkSellTile:421 mkSell:426 mkSellBar:431 mkDoSell:439 knows:453 orderable:454 dep:455 mkOrd:456 mkOrdBar:468 mkOrdAct:473 mkClick:496 townSet:508 markup:516 seg:526 render:529 inert:562 home:566 open:567 close:579 act:585 FT:613 shown:614 fr:615 dn:616 frLim:617 stTxt:618 nextTxt:626 daysTxt:632 secOf:637 pass:638 tile:646 bagRender:653 sheetBody:665 sheetAct:687 openSheet:703 closeSheet:704 bagOpen:711 bagClose:721 bagMarkup:727 bagBind:738

**app-craft.js** (2493 строк, 261 функций)  
anDef:17 anLoad:18 dpr:25 anT:26 K:62 fmt:63 gp:64 plural:65 rgbOf:66 rgba:67 mixc:68 ease:69 back:70 now:71 rad:72 same:73 defaults:76 loadSV:80 svFor:110 saveSV:125 batchMax:134 batchN:135 isH:136 FT:137 eqNow:138 TU:152 UP:153 HP:154 known:162 learned:163 thinSet:164 recJ:165 parOf:166 catHas:167 curCh:169 condsOf:170 lockWhy:172 bookPlan:178 daysTxt:179 costLine:180 setCoins:184 payBook:190 ownAt:204 hintCap:205 setEd:207 setLevel:208 seeSet:217 hzSee:223 markSeen:224 hzEff:227 hzText:237 ingLine:241 lineEff:242 qLow:248 forecast:249 statusText:259 cellText:275 btn:293 chk:296 markup:297 seg:324 stOf:338 catSec:339 byOrd:340 igImg:344 catImg:350 renderShelf:351 pickIng:368 hexAt:376 edge:381 dpath:386 star:387 tlabel:392 arcText:396 rock:405 poly:420 dot:426 crossMark:427 setCam:433 camTarget:443 geo:448 unitToHex:452 fit:458 paintRim:466 ringMarks:493 paintMap:513 fogCells:543 paintFog:553 drawTex:572 tween:578 wait:590 ripple:591 burst:592 swirl:596 dropIn:601 walkCells:610 bumpFx:622 resetAll:630 eqOk:645 canUse:652 doDrop:659 doStir:684 doWater:695 doStill:706 doSettle:717 settleAt:723 afterAct:731 hzLog:736 hazStep:738 hzToSheet:767 repairKit:775 renderHz:787 pourCtx:800 pourCalc:801 doPour:823 finishSpoiled:832 hzSum:838 payAndGive:845 giveInv:846 refund:859 showResult:865 nbCap:900 nbUsed:901 nbLeft:902 bookEd:903 nbStack:905 nbParse:910 nbPast:917 nbStrip:924 nbFill:929 nbAdd:948 nbTo:949 nbScroll:950 nbCards:951 nbRender:973 nbBtn:1002 nbInert:1008 nbOpen:1012 nbClose:1021 nbIdle:1027 nbGo:1028 nbInit:1064 d20:1110 kitBonus:1111 chips:1112 potById:1113 bagEd:1114 guessText:1115 bookNote:1117 learn:1126 bagPut:1136 probesTxt:1141 dosesOf:1142 identAfterPour:1144 renderProbes:1156 openSheet:1162 closeSheet:1168 say:1173 takeRow:1175 renderSheet:1181 sheetAct:1209 identInit:1236 igS:1253 igEasy:1261 potKn:1262 igCat:1263 igCatKn:1264 kF:1265 kP:1266 igMark:1267 igZ:1268 igSteps:1274 igScan:1276 esc:1293 qDia:1294 bkPots:1295 bkCard:1309 bkCost:1318 autoBtn:1324 bkSay:1331 brewAuto:1332 knTer:1364 mkG:1367 knWhere:1368 knPic:1376 knTile:1377 knList:1378 knMap:1398 knMove:1408 knFresh:1413 knPage:1417 bkRender:1432 bkInert:1440 bkFocus:1444 subClose:1446 bkOpen:1452 bkClose:1461 knBack:1466 bkInit:1467 update:1500 fillRc:1528 rcEsc:1540 rcRow:1541 rcOpen:1546 rcClose:1556 rcInit:1557 fitRc:1567 syncSettings:1574 batchSeg:1580 sgn:1586 bindSettings:1587 liquidFx:1618 shader:1711 glWatch:1719 glOk:1723 liquidGL:1747 fireOk:1784 fireFx:1804 lockFx:1838 targetsFx:1843 hazardFx:1854 zoneFx:1870 trailFx:1887 hintFx:1894 ripplesFx:1908 markerFx:1925 pickFx:1939 txtFx:1944 fallFx:1948 kbInit:1962 kbPath:1966 kbColor:1971 flaskFx:1986 particlesFx:2031 frame:2046 startLoop:2081 cellInfo:2084 bindCanvas:2091 mqOn:2116 bindLayout:2117 bindActions:2134 stDiffNow:2165 stHzNow:2166 stTake:2168 stBrew:2176 stPot:2177 stMarkup:2183 stRender:2203 stInert:2226 stOpen:2230 stClose:2237 bookNeed:2244 stBookUpd:2249 bookPour:2266 stWorld:2288 stDraw:2303 stInit:2344 build:2374 bindChar:2409 warmPics:2424 putInv:2466

**app-creator.js** (1401 строк, 137 функций)  
_crChar:30 _crVisible:34 _crStepIndex:40 openCharOrCreator:46 editInCreator:52 creatorEditLeave:72 _crEditSettle:88 openCreator:103 creatorRender:113 creatorSteps:142 creatorRefresh:152 _crSyncNext:156 creatorHostsPanels:170 creatorSpellRoom:175 _crLockIndex:185 _crRenderFrozen:190 _crGo:195 creatorNext:209 creatorPrev:216 creatorExit:219 creatorManual:222 _crLeaveToSheet:224 _crRenderHosted:241 _crSetField:246 _crValidBase:256 _crSeg:261 _crRenderBase:274 creatorSetEdition:296 creatorSetName:303 creatorRollName:310 creatorSetGender:318 creatorSetLevel:323 _crCard:337 _crSelectOptions:345 _crRaceData:361 _crSpeciesSingles:366 _crValidRace:370 _crRaceMeta:377 _crRaceDesc:391 _crRenderRaceList:397 _crRenderRace:419 creatorRaceSearch:453 creatorPickRace:460 creatorPickSpeciesOpt:467 _crClassMeta:491 _crSubclassOpen:502 _crValidClass:507 _crBuildsFor:513 _crMcRow:521 _crRenderClass:525 creatorPickClass:582 creatorPickSubclass:592 creatorPickBuild:599 _crBgDef:609 _crFeatName:613 _crValidBg:618 _crBgMeta:627 _crRenderBg:639 _crRenderBgStats:661 _crChip:698 creatorPickBg:702 creatorBgStatMode:709 creatorBgStat:710 creatorBgCustomStat:711 creatorBgCustomFeat:712 _crRenderAbil:720 _crAfterAbil:725 _crValidAbil:731 _crLeaveAbil:735 _crHostedOn:763 _crTodo:766 _crValidChoices:770 _crRenderChoices:772 _crHostSlots:777 _crAfterChoices:783 _crMountStep:788 _crMount:798 _crUnmountPanels:809 creatorChoicesSync:822 _crTodoGo:837 _crGoTo:841 _crRenderMastery:851 creatorToggleMastery:863 _crRenderClassChoices:876 _crTargetLevel:894 _crLevelPending:896 _crValidLevels:900 _crRenderLevels:904 _crAfterLevels:912 creatorLevelsSync:928 creatorHpMode:946 creatorLevelUp:948 _crRollLevelHp:961 _crSpellRows:977 _crSpellRow:995 _crValidSpells:999 _crListRoom:1004 _crBuildSpells:1014 push:1018 _crHasSpell:1028 _crRenderSpells:1032 _crRenderMySpells:1060 creatorRemoveSpell:1082 creatorOpenSpells:1091 creatorToggleSpellPrep:1095 creatorAddBuildSpells:1105 _crGearTodo:1131 _crValidGear:1135 _crRenderGear:1137 creatorGearSync:1143 _crBgEquip24:1157 _crNumField:1171 _crHpNote:1178 _crTuneSync:1184 _crRenderTune:1194 _crAfterTune:1226 _crArmorOptions:1232 _crSkillRows:1242 creatorSetHpMax:1251 creatorResetHpMax:1255 creatorSetSpeed:1257 creatorSetSize:1262 creatorSetArmor:1264 creatorSetShield:1265 creatorSetAc:1266 creatorToggleSave:1271 creatorToggleSkill:1276 creatorToggleExpert:1282 _crRenderPersona:1296 creatorSetAlign:1313 creatorSetDeity:1320 creatorPersonaGen:1322 creatorPersonaVariant:1329 put:1338 _crRenderSummary:1351 _crSummaryTodo:1377 _crGoStep:1388

**app-desktop.js** (524 строк, 15 функций)  
syncFromStatusBar:142 syncStrip:201 setRailOpen:212 syncRdToggles:219 _esc:239 _stripEmoji:245 _condIcon:249 setRowExpanded:255 collapseRow:261 renderRrConditions:263 renderRailSlots:309 renderRailConc:351 updateRailHpRow:366 rrApplyHP:381 init:394

**app-dice.js** (1724 строк, 84 функций)  
openDiceModal:6 _prewarmDiceBox:60 openDiceModalForRoll:75 closeDiceModal:82 _diceModalActive:98 showDiceRollOverlay:104 hideDiceRollOverlay:118 toggleDicePopover:126 closeDicePopovers:149 clearDiceHistory:159 _diceHistoryRefresh:175 resetDiceResult:181 _updateDiceHistoryBadge:193 rollCustomFormulaFromMain:206 diceInsertToken:210 diceFormulaBackspace:216 setDiceMode:235 rollDiceWithSelectedMode:242 rollDice:246 _quickRollCompute:341 _quickRollModStr:360 _emitDiceRolled:366 _setDiceSettled:374 _setSettledDice:384 _quickRollRecord:401 _quickRollInfoText:408 _quickRollToastText:415 _rollSrc:433 quickRoll:440 renderQuickRollStrip:501 updateQuickRollStripVisibility:524 dismissQuickRollStrip:540 openDiceRollHistory:545 drawDiceSVG:558 _waitDiceBoxModule:577 _diceLsGet:597 _getAccentColor:605 _getDiceTheme:624 _diceGotDefault:632 _getDiceThemeColor:637 setDiceTheme:641 _syncDiceThemeButtons:647 _getDiceBg:657 setDiceBg:664 _syncDiceBgButtons:670 _diceDbg:680 _initDiceBox:685 _diceFaceValue:780 animateDice3d:802 animateDice2d:1006 buildDie:1032 tick:1100 _applyDiceCritGlow:1123 parseDiceFormula:1144 _formulaCanon:1180 _renderFormulaResult:1192 rollFormula:1228 _rollFormulaFrom:1310 _diceFieldErrOpts:1325 diceFormulaBlur:1331 rollCustomFormula:1341 renderDiceHistory:1344 createParticles:1370 _diceShapeSvg:1404 renderDiceFan:1411 _paintSelectedDie:1430 _diceHeroSvg:1454 _paintDiceMode:1464 selectDie:1479 rollSelectedDie:1498 toggleDiceFormulaPanel:1507 _savedRollFormula:1526 _savedRollsClean:1529 _savedRollNewId:1544 _savedRollLabel:1547 renderSavedRolls:1551 savedRollRoll:1571 savedRollTap:1578 savedRollEdit:1594 savedRollCancel:1611 savedRollSubmit:1616 savedRollDelete:1637 savedRollFromDice:1655 _diceHotkeys:1676

**app-help.js** (1396 строк, 60 функций)  
openHelp:12 openTabHelp:19 closeHelp:27 switchHelpSection:46 getHelpFlag:111 setHelpFlag:115 welcomeGoStep:121 showWelcome:131 closeWelcome:138 welcomeContinue:144 welcomeSkipExperienced:150 welcomeBack:156 welcomeFinish:163 dismissWelcome:196 maybeShowWelcome:199 restartOnboarding:204 _tourWide:241 _ensureTourDom:244 _resolveTarget:285 _tourFirstVisible:300 _tourAnyModalVisible:320 _tourModalOpen:326 _tourStartWhenClear:338 startTour:350 startListTour:363 startSheetTour:367 _tourTyping:379 maybeStartSheetTour:384 startCreatorTour:407 maybeStartCreatorTour:412 _buildCreatorSteps:424 _leaveHelpForTour:435 restartTour:442 startTabTour:471 maybeStartTabTour:490 tourNext:517 tourPrev:522 endTour:528 _showTourStep:538 _setBox:602 _computeTourBoxes:618 snap:620 corner:633 _layoutTourCorners:655 _layoutTour:672 rectOf:689 _onTourKey:815 _onTourReflow:821 _bindTourGlobal:827 _unbindTourGlobal:832 _buildListSteps:843 _buildSheetSteps:893 _buildStatsSteps:1003 _buildProgressSteps:1044 _buildSpellsSteps:1102 _buildInventorySteps:1145 _buildBattleSteps:1191 _buildNotesSteps:1266 _buildPartySteps:1307 _buildJournalSteps:1365

**app-home.js** (289 строк, 16 функций)  
getLastCharacter:22 _homeCantripCount:34 _homeHeroChips:48 _homePlural:68 _homeHeroSig:80 _homeHeroSubtitle:92 renderHomeHero:109 _homeSyncMenu:178 toggleHomeSection:204 homeContinue:221 openDataModal:233 closeDataModal:238 homeExportPdf:248 openAboutModal:262 closeAboutModal:269 _homeSyncContinue:274

**app-hp.js** (2151 строк, 76 функций)  
openRestModal:6 closeRestModal:13 showRestMain:19 showShortRestInfo:34 showLongRestInfo:35 selectRestType:37 _restResNames:54 _restResLine:73 _restSlotsSpent:79 _restRecoveries:86 _restRecoveryHtml:99 _restRefreshRecovery:104 _renderRestPreview:108 _restHasSlots:146 showRestResult:152 adjustHitDice:162 _restHitDiceChosen:174 adjustHitDiceSize:181 updateHitDiceInfo:188 _restCraft:222 confirmRest:242 openLevelUpModal:340 _showMulticlassScreen:371 luPickAnotherClass:416 openMulticlassNewClass:423 confirmMulticlassNewClass:482 _showLevelUpPreview:493 closeLevelUpModal:677 confirmLevelUp:690 _luShowResult:825 luFinishChoices:891 luRefreshChoices:903 luSetSubclass:910 luApplyFeatById:930 luApplyAsi:976 _luFeatChoiceAt:997 _luChoiceOpensAt:1006 _luSub:1012 _ccDefsFor:1016 _luAsiDone:1027 _luBuildFor:1033 luApplyAllRecommendations:1039 _luSpellGainParts:1161 pluralRu:1166 delta:1170 _luResMap:1191 luBuildChoicesScreen:1202 recBadge:1212 luAddRecommendedSpells:1372 luGoToSpellsTab:1400 openLevelDownConfirm:1412 confirmLevelDown:1457 loadDeathSaves:1490 toggleDeathSave:1534 resetDeathSaves:1551 updateHPDisplay:1564 hpToggleRow:1656 hpSetRowOpen:1665 updateHPSummary:1673 updateHPRows:1737 quickHP:1755 setHPAbsolute:1881 addHPHistory:1906 _hpUndoPrepare:1923 _hpUndoConcSnap:1943 _hpUndoConcRestore:1960 undoHPChange:1983 showHPToast:2013 applyCustomHP:2031 saveTempHP:2048 rollHitDieQuick:2062 renderHitDiceIcons:2094 rollDeathSave:2108 _luSlotPart:2140 _luIsPact:2143 _luPactPart:2144

**app-inventory.js** (2594 строк, 145 функций)  
filterInventory:6 _isBackpackOff:26 _isItemActive:29 toggleBackpackOff:34 rdInvStatus:46 getSlotsTotal:59 calcUsedSlots:69 updateSlotsDisplay:85 renderPouches:131 renderInventory:152 toggleInvItem:284 editItemDirect:289 deleteItemDirect:290 updateInventoryWeight:311 countAttuned:346 _hasAttunable:356 toggleAttuned:363 updateAttuneCount:386 adjustItemCharges:397 openItemModal:413 closeItemModal:490 syncItemArmorFields:495 syncWornArmor:507 submitItem:536 itemEffectsClean:626 itemEffectsLabel:648 _itemEffectRowHtml:661 itemEffectsRender:677 itemEffectAddRow:681 _itemEffectSync:685 itemEffectsRead:691 itemEffectsRefresh:700 openMagicCatalog:715 closeMagicCatalog:732 _magicCatalogAll:738 renderMagicCatalog:742 fillFromMagicItem:776 openGearCatalog:830 closeGearCatalog:846 renderGearPacks:851 renderGearCatalog:861 fillFromGearItem:889 addPackToInventory:912 rollTrinket:934 _weaponPresets2024:970 _weaponMasteryGrant:991 getWeaponMasteryLimit:1016 weaponMasteryPending:1020 canMasterWeapon:1025 getWeaponMasteryProp:1034 isWeaponMastered:1041 toggleWeaponMastery:1044 toggleWeaponThrown:1063 _weaponCatalog:1071 renderWeaponPresets:1090 filterWeaponPresets:1157 toggleWeaponFilter:1161 fillWeaponPreset:1168 _resetWeaponForm:1186 openWeaponModal:1208 closeWeaponModal:1218 editWeapon:1226 deleteCustomWeapon:1257 _weaponPresetByName:1283 checkWeaponProficiency:1290 submitWeapon:1318 weaponRowTap:1418 renderWeapons:1432 isLightWeapon:1538 toggleTWFStyle:1543 rollTWFAttack:1551 _weaponDamageRoll:1599 _weaponDmgCaption:1621 _weaponFxTag:1630 rollTWFDamage:1635 _unarmedStrike:1650 _weaponAt:1655 rollWeaponAttack:1659 _attackBonusTail:1721 rollWeaponDamage:1725 _canDivineSmite:1758 openDivineSmite:1762 _divineSmite:1786 rollDivineStrike:1820 removeWeapon:1838 _invDndInit:1872 _invClearIndicators:1901 _invSetIndicator:1910 _invCleanup:1915 _invCancelDrag:1922 _invMoveItem:1930 _invCommitDrop:1947 invDragStart:1968 invDragOver:1978 invDragLeave:1995 invDrop:1999 invDragEnd:2005 invTouchStart:2012 invTouchMove:2028 invTouchEnd:2060 quickSlotsClean:2082 quickSlotIconValid:2099 quickSlotAutoIcon:2105 _qsList:2124 _qsFindItem:2128 _qsFindSpell:2138 _qsResolve:2143 _qsItemQid:2146 _qsQty:2150 _qsConsumable:2154 quickSlotIndex:2160 quickSlotAdd:2166 quickSlotRemove:2176 quickSlotPrune:2183 _qsBusy:2190 quickSlotConsume:2196 _qsHealFormula:2207 quickSlotUse:2213 quickSlotToggle:2239 _qsBtnHtml:2273 quickSlotIconPickFor:2280 quickSlotIconPick:2287 quickSlotIconClose:2324 quickSlotIconSet:2329 quickSlotIconUpload:2342 quickSlotIconEncode:2358 quickDockEdit:2377 quickDockCancel:2378 quickDockHint:2379 quickDockRemoveAt:2383 quickDockReplaceAt:2391 _qsRefreshCards:2402 renderQuickDock:2407 _rdNorm:2460 _rdMatch:2461 _rdFindRows:2466 byPrefix:2471 rdFindRender:2515 rdFindFocus:2527 rdFindBlur:2537 rdFindKey:2543 _rdReveal:2551 rdFindPick:2556 rdExchPreview:2572 rdExchange:2587

**app-io.js** (2610 строк, 157 функций)  
_buildExportPayload:9 exportData:25 _isValidImportedChar:39 _importNum:50 craftClean:53 _sanitizeImportedChar:78 _sanitizeHpEntry:138 _normalizeImportedSpell:147 _isValidImportedSpell:158 _collectCharUserSpells:162 _ingestImportedUserSpells:180 _spellBaseById:226 _unpackSpell:234 _countUnresolvedSpells:256 _unresolvedNote:264 _importTooNew:269 _packSpell:278 _packCharForExport:289 _unpackCharSpells:296 _buildCharEnvelope:302 _buildCharsEnvelope:319 _charExportFileName:345 _downloadText:348 _shareableFile:359 shareOneCharacter:370 copyCharToClipboard:387 pasteCharFromClipboard:400 _extractCharsFromImport:418 _applyRestoreLibs:433 _isLibsOnlyBackup:451 _confirmLibsRestore:455 _applyFullRestore:466 _warnEditionMix:502 run:503 importData:518 importOneCharacter:585 _importOneCharText:602 _consumeLaunchFiles:692 _importLaunchText:725 exportSpells:732 importSpells:741 exportSessionLog:814 _packStr:840 _packSlug:841 customWeaponsClean:845 packItemsClean:869 packSkillsClean:892 _packStatList:911 _packStrList:916 _packLevelInt:921 _packLevelTable:923 _packKnownTable:932 _packResMaxOk:941 _packTools:946 _packArmorList:955 _packWeaponList:956 packClassClean:957 packClassesClean:1052 _packFeet:1064 packRaceClean:1065 packRacesClean:1092 _packRaceToTables:1104 packItemFromInv:1129 packInjuryDie:1139 packInjuriesClean:1140 _packNameList:1158 _normalizePack:1168 _packsClean:1207 _packChars:1216 packsUsage:1218 _packSummary:1229 _packVersionCmp:1244 loadPacks:1252 savePacks:1269 importPackText:1287 _importPackParsed:1292 packCatalogClean:1327 packCatalogState:1341 _packCatalogGet:1346 loadPackCatalog:1353 installCatalogPack:1361 _packsSync:1372 packByCode:1383 packBookCodes:1390 _packLabelName:1396 _edWithPacks:1400 _edWithCustomClasses:1457 isCustomClass:1474 packClassFeaturesParse:1478 packClassFeaturesText:1492 packClassNameTaken:1498 charCustomClassSave:1506 charCustomClassDelete:1520 _edWithCustomRaces:1529 isCustomRace:1548 packRaceNameTaken:1552 charCustomRaceSave:1561 charCustomRaceDelete:1579 _packClassToTables:1592 packWeapons:1646 packItems:1669 _packSpellSuffix:1694 _packIdHash:1695 _packSpellsAll:1700 packSpells:1727 charCustomSkillRows:1735 setCustomSkill:1764 packProfNames:1776 _packStrList:1794 _packStatMap:1798 _packStrMap:1807 packBuildClean:1818 _packBuildsAll:1867 packBuilds:1886 packBuildById:1889 charBuildDraft:1895 packBuildPlanText:1932 packBuildPlanParse:1937 packAddBuild:1952 exportPack:1968 _b64urlFromBytes:1982 _bytesFromB64url:1987 _packStreamBytes:1993 packLinkEncode:1997 packLinkDecode:2003 packLinkUrl:2016 _consumeLaunchPack:2020 packEdit:2035 _packClassRenames:2061 _packRaceRenames:2072 _packRaceMoves:2083 _packClassMoves:2099 _packUpsert:2114 packAddEntry:2118 packName:2127 createPack:2131 deletePack:2144 packTargetFill:2163 charHomebrew:2176 extractCharHomebrew:2199 _charSubclassNames:2221 _charRenameSubclass:2229 _packWeaponFor:2234 _packItemFor:2237 _packItemSync:2242 _charPackUse:2260 _charPacksClean:2331 _charPacksStamp:2343 _charPackParts:2354 _mergePackParts:2365 _syncPackCopies:2385 _importCharPackParts:2456 _packFixClassNames:2550 _packFixRaceNames:2567 _charRenameRace:2581 _charRenameClass:2586 _packFixSubclassNames:2596

**app-log.js** (398 строк, 23 функций)  
now:32 fmtTime:34 safeData:45 push:66 schedulePersist:88 loadPrevious:104 newId:111 lineToText:117 jsonShort:122 appVersion:128 exportText:134 matchFilter:236 rowHtml:245 esc:257 renderAll:262 onNewEntry:274 openPanel:289 closePanel:298 copyAll:304 fallbackCopy:314 downloadAll:324 showPrevious:336 wirePanelButtons:350

**app-migrate.js** (1150 строк, 2 функций)  
migrateCharacter:6 _backfillHomebrewFlag:1142

**app-notes.js** (1561 строк, 79 функций)  
renderNotes:43 _renderNotesSubtabs:62 notesSwitchTab:84 _renderNotesMain:96 _findTab:114 _getSectionVariants:133 onGenderChange:144 _renderSectionsView:174 _renderVariantsPanel:229 _renderMdToolbar:254 notesToggleSection:286 notesToggleVariants:302 notesPickVariant:314 notesRegenerateAll:325 _notesHasBuildVariants:363 _ngRaceKey:372 _notesGenVariants:382 pick:389 join:390 many:391 list:399 notesGenerate:420 _notesSyncGenBtn:455 notesPickRandomVariant:460 _applyVariantToSection:473 _setSectionText:487 _mdToHtml:502 closeLists:514 _countStats:554 _bindSectionInputs:561 _updateStats:574 _notesHotkeys:583 notesMdInsert:598 wrap:607 linePrefix:614 notesTogglePreview:664 notesUpdateSection:683 _syncTakenFeatsLocation:698 _renderEntriesView:711 _renderEntryCard:766 atRefs:774 notesToggleEntryBody:820 notesPinDragStart:834 notesPinDragOver:844 notesPinDragLeave:853 notesPinDrop:858 notesPinDragEnd:868 _notesReorderPinned:877 notesSetTagFilter:905 notesJumpToNpc:911 notesOpenEntryModal:939 notesCloseEntryModal:974 _notesRenderModalTags:979 notesAddModalTag:991 notesModalTagKeydown:1001 notesRemoveModalTag:1005 notesSaveEntryModal:1011 notesDeleteEntry:1059 notesTogglePin:1080 _notesLogJournal:1115 notesSearchInput:1141 notesSearchKeydown:1148 _hlText:1166 _renderSearchResults:1184 notesClearSearch:1263 notesToggleMenu:1274 _notesMenuClose:1289 notesMenuAction:1295 _notesCharName:1310 _notesTriggerDownload:1315 notesExportMd:1323 notesExportJson:1368 _notesSanitizeEntry:1380 _notesFileTooBig:1391 notesHandleImportJson:1399 _notesApplyImport:1420 notesHandleImportMd:1460 notesPrint:1496 _notesFlashSaved:1527

**app-party.js** (2425 строк, 173 функций)  
getMonsterTypeIcon:37 saveParty:59 saveBattle:64 getMonsterIcon:71 getFactionColor:72 getFactionLabel:77 getStatusColor:83 openPartyTab:89 renderMyChar:97 renderAllies:131 _pentLabel:161 _pentOpen:201 _pentClose:221 _pentSave:226 _pentDelete:252 _pentStatus:261 _pentExport:266 _isValidPentry:273 _pentSafeIcon:278 _pentNormalize:283 _pentImport:306 openAddAllyModal:347 openEditAllyModal:348 closeAddAllyModal:349 saveAlly:350 deleteAlly:351 setAllyStatus:352 exportAllies:353 importAllies:354 openAddNPCModal:356 openEditNPCModal:357 closeAddNPCModal:358 saveNPC:359 deleteNPC:360 setNPCStatus:361 exportNPCs:362 importNPCs:363 openAddMonsterModal:365 openEditMonsterModal:366 closeAddMonsterModal:367 saveMonster:368 deleteMonster:369 setMonsterStatus:370 exportMonsters:371 importMonsters:372 _monSigned:379 _monFormFill:380 _monFormStat:396 monsterFormRefresh:397 toggleMonsterSave:413 monsterAddAttackRow:414 _monFormRead:426 _monFormApply:440 monsterSaveBonus:451 monsterStatBlockHtml:456 monsterRoll:482 monsterAttackRoll:486 _monCatalog:497 _monCatalogIndex:503 _monCatalogPut:509 deleteCatalogMonster:519 addMonsterFromCatalog:531 _npcAttColor:551 renderNPCs:557 renderMonsters:598 _openSrdMonsterPickerLazy:653 openSrdMonsterPicker:663 openSrdMonsterPickerForBattle:665 _openSrdMonsterPickerCore:670 closeSrdMonsterPicker:713 setSrdMonsterSearch:718 setSrdMonsterCr:719 setSrdMonsterEdition:720 renderSrdMonsterPicker:722 addMonsterFromSRD:792 openSrdNpcPicker:833 _openSrdNpcPickerCore:842 closeSrdNpcPicker:863 setSrdNpcSearch:865 setSrdNpcAtt:866 renderSrdNpcPicker:868 addNpcFromSRD:899 openBattleTab:929 buildBattleSetupList:942 setBattleSearch:962 toggleBattleSection:963 renderBattleSetup:968 battleEncounterInput:1016 renderBattleDifficulty:1036 toggleBattleCheck:1061 battleDragStart:1066 battleDragOver:1067 battleDrop:1068 battleDragEnd:1076 rollInitiativeValue:1081 sortParticipantsByInitiative:1086 _findPartyMonster:1093 _participantCombatMeta:1103 _makeBattleParticipant:1128 _battleParticipantHP:1141 _addSrdMonsterToBattle:1152 _addCatalogMonsterToBattle:1182 craftEncounterToBattle:1207 _participantStatBlock:1246 startBattle:1254 getParticipantDesc:1276 showTrackerInfo:1299 getSelfStatusFromHP:1343 syncSelfBattleStatus:1360 renderBattleTracker:1370 renderBattleCastPanels:1463 _battleCondList:1505 _battleCondSet:1513 _battleCondMeta:1518 _battleCondDots:1521 openBattleCondPicker:1535 closeBattleCondPicker:1540 _renderBattleCondPicker:1545 toggleBattleCondition:1592 adjustBattleExhaustion:1607 adjustBattleHP:1626 setBattleHP:1640 setBattleHPMax:1671 setBattleInitiative:1682 rerollInitiative:1694 battleRollD20:1706 removeBattleParticipant:1711 setBattleStatus:1729 _battleStatusFromHp:1739 _battleSyncHpStatus:1749 offerCastDamageToBattle:1760 _castDamageTargets:1777 _castDamageAmount:1783 _renderCastDamageModal:1789 setCastDamageHalf:1852 toggleCastDamageTarget:1860 _castDamageHit:1870 applyCastDamageToTarget:1883 applyCastDamageTargets:1893 closeCastDamageModal:1903 _castHealTargets:1912 offerCastHealToBattle:1918 _renderCastHealModal:1926 toggleCastHealTarget:1971 applyCastHealTargets:1978 closeCastHealModal:2000 _castDebuffTargets:2021 offerCastDebuffToBattle:2027 _renderCastDebuffModal:2043 toggleCastDebuffTarget:2099 pickCastDebuffTarget:2109 applyCastDebuffTargets:2118 closeCastDebuffModal:2146 _battleDebuffChips:2155 removeBattleDebuff:2172 removeBattleDebuffsForSpell:2185 clearAllBattleDebuffs:2200 _logTurn:2205 _battleNewRound:2212 nextTurn:2220 _battleEconomyRow:2236 toggleBattleEconomy:2248 resetBattleEconomy:2254 prevTurn:2258 tickCastEffectsRound:2269 endBattle:2297 _dmRefEsc:2371 _dmRefGroup:2375 renderDmRef:2386 t:2390 openDmRef:2406 closeDmRef:2412 switchDmRef:2416

**app-pdf.js** (1052 строк, 33 функций)  
_pdfEnsureFont:8 _pdfNewDoc:19 _hexToRgb:28 _pdfImgToDataUrl:36 _pdfLoadSchoolIcons:61 _pdfDecoBorder:77 _pdfSafeName:111 _pdfFormatMod:115 _pdfRule:118 _pdfSection:126 _pdfNeed:137 _pdfMultiline:147 _pdfFooter:165 _pdfStatsAndCombat:264 _pdfSaves:358 _pdfSkills:386 _pdfOrigin2024:428 _pdfAttacks:458 _pdfSpells:495 _pdfInventory:593 _pdfNotes:648 _scLineH:750 _scColor:752 _spellCardList:758 _spellCardBody:771 _spellCardFit:779 _scClip:793 _scWhiteIcon:799 _scCutMarks:821 _scGeom:836 _scDiamond:878 _scDrawCard:883 _spellCardFaces:972

**app-proficiencies.js** (665 строк, 21 функций)  
profSourceLabel:19 getLanguageChoiceSlots:30 renderLanguages:71 addChoiceLanguage:158 addCustomLanguage:176 removeCustomLanguage:203 getToolChoiceSlots:228 _packProfOptgroup:297 buildToolOptionsHtml:306 renderTools:327 addChoiceTool:400 addCustomTool:417 removeCustomTool:444 renderArmorProf:463 renderWeaponProf:513 addCustomArmorType:577 removeCustomArmorType:593 addCustomWeaponType:605 removeCustomWeaponType:620 addCustomSpecificWeapon:631 removeCustomSpecificWeapon:652

**app-progress.js** (1082 строк, 65 функций)  
_pgArg:19 _pgClassList:24 _pgDisc:42 _pgStatic:54 _pgAttn:60 _pgFeat:65 _pgActRow:72 _pgHeadInner:77 _pgHead:90 _pgAboutRow:96 _pgProfRow:111 _pgAsiRow:129 _pgXpRow:152 _pgSlotRows:165 _pgAttention:206 _pgGrownLast:253 _pgClassRow:266 _pgClasses:310 _pgNext:326 _pgClassWord:380 _pgAvailableClasses:389 _pgActions:402 _pgBuild:420 openProgressTab:433 openProgress:443 pgTabActive:454 pgRefresh:461 pgSetSubclass:469 pgFocusSubclass:484 pgLevelUp:501 pgLevelDown:506 pgAfterLevelModal:512 pgAddClass:523 renderClassDev:537 _pgSheetAboutRow:556 _pgSubclassRows:574 syncClassFieldUI:600 _pgOwnSubclasses:646 pgEditSubclass:656 _subclassRecord:661 _subclassUnlock:666 _subclassClasses:671 _subclassPicked:677 _subclassRepick:682 subclassFormClassChanged:691 subclassAddFeature:697 subclassRemoveFeature:716 openSubclassForm:721 closeSubclassForm:748 _subclassFormDone:753 submitSubclassForm:761 deleteSubclassForm:803 openFeatureInfo:824 _fiRuleNotes:868 _mlTotal:906 _mlMissing:911 openMcLayout:917 mlSetClass:929 mlLevel:937 mlSetSub:946 mlAdd:951 mlRemove:957 _mlRender:963 _mlPruneAsi:1028 mlApply:1039

**app-settings.js** (1679 строк, 137 функций)  
_getTheme:8 _isEffectiveLight:15 _resolveTheme:22 _applyTheme:27 setTheme:42 _syncThemeButtons:48 _getAccent:59 _hasAccent:67 _applyAccent:70 setAccent:79 _syncAccentButtons:93 _getAutoAccent:124 _accentForClass:136 _applyClassAccent:139 _refreshAccent:142 setAutoAccent:150 _syncAutoAccentToggle:155 getEdition:171 setEdition:179 _syncEditionButtons:188 _getStatsLayout:205 _applyStatsLayout:212 _statsInCards:219 _statsRowTarget:223 _placeStatRows:241 setStatsLayout:264 _syncStatsLayoutButtons:271 _getSheetLock:285 setSheetLock:289 _syncSheetLockButtons:294 _wakeLockSupported:305 _getWakeLockOn:306 _applyWakeLock:310 setWakeLock:325 _syncWakeLockButtons:330 _getHeaderAutohideOn:340 setHeaderAutohide:343 _syncHeaderAutohideButtons:348 _getTrackXpOn:356 _applyTrackXp:359 setTrackXp:362 _syncTrackXpButtons:367 _getAttackDamageOn:388 setAttackDamage:391 _syncAttackDamageButtons:395 isEditionSplit:404 setEditionSplit:407 _syncEditionSplitButtons:412 openBooksScreen:422 _bookRowHtml:426 _renderBooksScreen:436 setBookOn:468 setBooksPreset:474 _afterBooksChange:483 _syncBooksSummary:495 hbSetTab:511 hbCatalogLoad:516 hbCatalogInstall:524 _hbCatalogHtml:531 openHomebrewScreen:555 _hbCurrentChar:561 _renderHomebrewScreen:564 _hbSkillFormHtml:632 hbSkillToggle:653 hbSkillSave:659 hbSkillDelete:678 _hbClassSources:698 _hbClassFormHtml:708 hbClassOpen:768 hbClassClose:775 hbClassPick:779 _hbClassRead:786 _hbClassAfterSave:809 hbClassSave:816 hbClassDelete:850 _hbRaceSources:864 _hbRaceFormHtml:874 hbRaceOpen:934 hbRaceClose:942 hbRacePick:946 _hbRaceRead:953 _hbRaceAfterSave:980 hbRaceSave:996 hbRaceDelete:1029 _hbBuildFormHtml:1042 hbBuildOpen:1066 hbBuildClose:1076 hbBuildSave:1080 hbToggleNew:1108 hbCreatePack:1114 hbSetPackOn:1123 hbDeletePack:1127 hbPackLink:1133 hbImportPack:1162 hbImportPackFile:1166 hbExtract:1174 _getStatsCollapsed:1193 _applyStatsCollapsed:1196 toggleStatsCollapsed:1201 _getStoredDensity:1215 _getDefaultDensity:1223 _getDensity:1230 _applyDensity:1233 setDensity:1237 _syncDensityButtons:1243 _onViewportDensityChange:1251 _getFontScale:1269 _applyFontScale:1276 setFontScale:1287 _syncFontScaleUi:1298 _getGlassAlpha:1313 _getGlassBlur:1320 _applyGlassAlpha:1327 _applyGlassBlur:1328 setGlassAlpha:1329 setGlassBlur:1339 _syncGlassUi:1348 _getSpaceMode:1397 _applySpaceBg:1404 _isGot:1424 setGot:1425 _syncGotButtons:1433 _applyGotBg:1452 rnd:1468 setSpaceMode:1488 _syncSpaceButtons:1494 _spaceOnScroll:1513 _applyDymkaIcons:1541 _initAppLinks:1554 openSupportLink:1586 _isStandalone:1598 _isIos:1604 _installMode:1608 _syncInstallUi:1613 installApp:1626 openSettingsModal:1650 closeSettingsModal:1666

**app-sheet2.js** (651 строк, 29 функций)  
esc:15 fm:20 abName:21 listText:22 ensureNodes:30 render:83 build:117 acHtml:270 acRender:294 hpBlock:302 restBlock:334 atkRow:342 weaponsBlock:353 diceBlock:365 slotsBlock:375 condBlock:391 buildBattle:397 buildRail:401 buildPersona:406 buildSpellHead:417 classFeatures:431 classResources:480 rollsHtml:515 closePop:536 outside:544 onKey:545 openPop:546 poolFormula:602 schedule:636

**app-spells.js** (2443 строк, 119 функций)  
toggleSpellStatRow:9 toggleEmptySlotLevels:20 renderSpellSlots:27 rdSlotStripToggle:108 rdSlotMax:112 renderRdSlotStrip:130 togglePactSlot:165 adjustPactSlots:176 syncSpellSlotsFromClass:188 updateSpellSlots:197 toggleSpellSlot:208 adjustSpellSlots:219 restoreAllSlots:230 setSpellVersion:241 _syncSpellVersionLock:252 setSpellClass:261 _charIsThirdCaster:270 _charSpellClassKey:276 _charMaxCastableLevel:287 _defaultSpellVersion:295 toggleSpellOnlyAdded:301 _renderSpellOnlyAdded:305 _spellPrepRoom:317 _spellPrepPending:323 _renderSpellPrepAll:329 prepareAllSpells:336 openSpellSearch:353 markCharOwnClassFilter:380 closeSpellSearch:409 _featPickCtx:420 featAddFixedSpells:435 openFeatSpellPicker:461 _featPickProgressText:478 _renderFeatPickBar:484 featPickSetClass:505 _featPickCandidates:513 _renderFeatPickList:523 addFeatSpell:554 removeFeatSpell:575 _parseSpellClassList:599 _syncNewSpellClassChips:603 toggleNewSpellClass:610 _fillNewSpellDamageTypes:635 _toggleHidden:642 updateNewSpellMechFields:650 _hbFormulaCheck:665 _collectHbEffect:674 _spellIdArg:712 _findHomebrewSpell:718 openAddSpellForm:726 _syncCustomSpellAcrossChars:808 _purgeCustomSpellFromChars:826 deleteCustomSpell:845 _deleteCustomSpellConfirmed:854 closeAddSpellForm:868 submitNewSpell:872 renderSpellSearch:974 spellCompRu:1066 _thirdCasterSchoolWarn:1074 _spellAddIsPrep:1095 addSpell:1103 removeSpell:1142 toggleSpellCard:1157 renderMySpells:1162 _spellActiveBadgeText:1310 _spellActiveBadgeHtml:1314 updateSpellActiveBadges:1317 _prepEntries:1340 _spellPrepEntry:1358 _prepLimit:1363 calcMaxPrepared:1379 _known2014:1386 calcMaxKnownSpells:1402 _knownSpellCount:1408 calcMaxCantrips:1418 isPrepClass:1444 _subclassSpellNames:1450 syncSubclassSpells:1485 spellNeedsPrep:1527 _preparedCount:1543 openSpellCardsMenu:1551 isSpellPrepared:1566 toggleSpellPrepared:1576 renderPrepCounter:1602 _castableSlotOptions:1656 _wizardPick:1681 _spellMasteryFree:1684 _signatureResId:1689 _arcanumResId:1696 castSpell:1706 _castSpellWithSlot:1727 _finishCast:1775 applyCastEffects:1825 _applyCastForm:1862 openCastVariantChooser:1875 pickCastVariant:1914 closeCastVariantChooser:1924 _applyCastSummon:1937 _nextCastInstanceId:1971 _replaceCastInstance:1979 _ensureCastInstance:2009 _applyCastDamage:2029 _rollCastDamage:2056 _startCastRepeat:2126 castRepeatDamage:2140 _applyCastDebuff:2165 castSpellAttackMod:2206 castStatMod:2214 _agonizingBonus:2236 _applyCastHeal:2255 _castHealApply:2279 _applyCastTempHp:2285 applyCastTempHp:2302 _applyCastHpMaxBonus:2316 openCastChooser:2336 closeCastChooser:2357 canCastAsRitual:2370 castRitual:2392 cancelRitual:2431

**app-sync.js** (885 строк, 63 функций)  
_getSyncNotice:24 _getSyncCopy:25 setSyncNotice:26 setSyncCopy:27 _syncPrefButtons:28 _syncConflictText:35 _syncLog:44 _syncEnabled:48 _syncRedirectUri:52 _syncDevice:56 _syncGetAuth:63 _syncSetAuth:70 _syncTokenValid:77 syncSignIn:81 syncSignOut:98 syncTurnOff:109 _syncConsumeHash:132 _driveFetch:168 _driveList:182 _driveFind:189 _driveRead:193 _syncCheckDoc:202 _driveWrite:214 _syncLoadState:231 _syncSaveState:239 _syncRebase:245 pass:248 syncTombstone:263 _syncExpired:271 syncSchedule:277 _syncUserSpells:284 _syncHashes:289 _syncKeepLive:299 _syncNameDupes:319 _syncAskDupes:326 _syncDestructive:337 lost:338 _syncApply:346 _syncFixChar:389 _syncMergeExtra:394 _syncParts:408 _syncPackKey:411 _syncPackMeta:414 _syncPackEntries:416 _syncPackOverlay:430 _syncPackPart:448 _syncPacks:460 _syncRun:503 syncNow:578 syncOverwrite:633 _syncStable:643 _syncHashStr:651 syncHashChar:660 _syncClone:662 _syncUnpackChar:664 _syncPackChar:670 _syncMergeList:678 syncMerge:713 sameChar:734 sameSpell:735 _syncBtn:828 _syncTimeLabel:837 renderSyncRow:844

**app-ui.js** (1600 строк, 99 функций)  
injectSkeletons:12 firstLoadSkeleton:28 highlightMatch:39 renderDeityDatalist:58 openAvatarModal:76 closeAvatarModal:95 handleAvatarFile:98 applyAvatarFromUrl:124 applyAvatar:133 removeAvatar:151 renderSheetAvatar:170 prefersReducedMotion:186 animateCountUp:192 tick:200 _reportError:223 swProgressToast:254 swProgressToastRemove:267 swInstallFailed:271 swWatchFirstInstall:284 swRegister:316 swTelegramBlock:351 swSupportBlock:362 showUpdateModal:374 later:402 onKey:409 checkWhatsNew:419 showWhatsNewModal:431 toggleAccordion:470 initCharResources:490 getResourceMax:499 getCharResourceDefs:532 currentDieSize:562 crRow:574 crRestoreLabel:587 crResourceRow:603 crRecoveryHint:673 crResName:678 crFlexActs:687 _crFlexContext:706 _crFlexDone:716 flexSlotToPoints:723 flexPointsToSlot:737 crPointRecoveryAmount:756 crPointRecoveryActs:761 recoverPointsByResource:767 crPortentRolls:787 crPortentMeta:791 crPortentActs:797 _crPortentContext:803 crRollPortent:813 usePortent:820 crSlotRecoveryBudget:835 crSlotRecoveryActs:839 recoverSlotByResource:854 crFightingStyleName:880 crPassiveNotes:888 rollSneakAttack:895 rollResourceDie:919 crManeuverRows:938 crRowsHtml:957 crSetRows:994 renderClassResources:1009 spendResource:1027 resourceEffectOn:1048 resourceEffectOff:1056 resetResource:1063 toggleResourcePip:1073 resourceRollOnSpend:1098 resetResourcesByRest:1111 getJournal:1161 addJournalEntry:1166 filterJournal:1188 renderJournal:1195 deleteJournalEntry:1231 openAddJournalEntry:1240 closeAddJournalEntry:1245 saveJournalEntry:1248 getCompanions:1268 renderCompanions:1273 companionHP:1318 buildFamiliarFormOptions:1331 onCompanionTypeChange:1343 applyFamiliarForm:1351 openAddCompanionModal:1363 summonFamiliar:1380 openPrefilledCompanionModal:1390 openEditCompanionModal:1401 closeAddCompanionModal:1421 saveCompanion:1424 deleteCompanion:1449 switchProfilesTab:1465 clipChangelogText:1480 expandChangelogItem:1491 clCleanText:1503 renderChangelog:1509 openItemRef:1557 closeItemRef:1563 switchItemRef:1568 _syncHeaderHeight:1586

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

**crafting-rules.js** (830 строк)  
CRAFT_NR:7 CRAFT_DIRS:8 CRAFT_MOV:9 CRAFT_TIERS:11 CRAFT_CORR:13 CRAFT_G:20 CRAFT_ACTS:147 CRAFT_PZ:202 CRAFT_AV:231 CRAFT_REF:486 CRAFT_PACE:595

