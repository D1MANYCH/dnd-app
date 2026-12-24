# Карта кода

Сгенерировано `node tools/gen-map.js` — руками не править, перегенерировать после
крупных правок `style.css`, `index.html` или добавления функций.

Как пользоваться: найти нужный диапазон здесь → `Read` с `offset`/`limit` по нему,
вместо чтения файла целиком или разведочных grep. Сам этот файл тоже читается
диапазонами — оглавление ниже указывает строки внутри map.md.

## Оглавление

| Раздел / файл | Строки в map.md |
|---|---|
| style.css — секции | 68–181 |
| index.html — блоки верхнего уровня (`#id:строки`) | 182–220 |
| Функции по файлам (`имя:строка`) | 221–333 |
|   rules.js | 223–225 |
|   app-asi.js | 226–228 |
|   app-backup.js | 229–231 |
|   app-builds.js | 232–234 |
|   app-cast-effects.js | 235–237 |
|   app-combat.js | 238–240 |
|   app-conditions.js | 241–243 |
|   app-core.js | 244–246 |
|   app-craft-env.js | 247–249 |
|   app-craft.js | 250–252 |
|   app-creator.js | 253–255 |
|   app-desktop.js | 256–258 |
|   app-dice.js | 259–261 |
|   app-help.js | 262–264 |
|   app-home.js | 265–267 |
|   app-hp.js | 268–270 |
|   app-import.js | 271–273 |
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
| Данные — константы верхнего уровня (`имя:строка`) | 334–368 |
|   version.js | 336–338 |
|   data.js | 339–341 |
|   spells.js | 342–344 |
|   spell-effects.js | 345–347 |
|   start-equip-2014.js | 348–350 |
|   class-choices.js | 351–353 |
|   subclass-choices-data.js | 354–356 |
|   changelog-data.js | 357–359 |
|   import-data.js | 360–362 |
|   crafting-data.js | 363–365 |
|   crafting-rules.js | 366–368 |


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
| 3676–3835 | INVENTORY — ITEM CARDS |
| 3836–4155 | COINS — BIG NUMBER CARD GRID |
| 4156–4451 | MODALS |
| 4452–4460 | DICE |
| 4461–4799 | v3.18: DICE MODAL — новый UX (header tools + 2-col body + popovers) |
| 4800–5521 | OTHER STYLES |
| 5522–5549 | HP DISPLAY BLOCK |
| 5550–5569 | MOBILE OPTIMIZATION |
| 5570–5704 | LEVEL UP (STYLE-8M-3: экран, а не модалка) |
| 5705–5735 | HP TOAST (snackbar) |
| 5736–5769 | HP HISTORY (STYLE-8M-4: экран, а не модалка) |
| 5770–5826 | Confirm Modal |
| 5827–6204 | ⚔️ ОТРЯД & БОЙ |
| 6205–6335 | RACIAL BONUS BAR |
| 6336–6470 | COMPACT STATS GRID |
| 6471–6474 | Режим «Классический»: регион эмулирует сетку 6/3, карточки — |
| 6475–6494 | UI-fix: телефон (≤767px) + вид 2024 — компактные карточки в 2 колонки. |
| 6495–6507 | COMPACT SKILLS |
| 6508–6534 | UI5-5: МОБИЛЬНЫЕ ТАЧ-ТАРГЕТЫ (≥44px) |
| 6535–6606 | ACCORDION |
| 6607–6613 | CLASS RESOURCES |
| 6614–6710 | ASI MODAL |
| 6711–6870 | APP VERSION |
| 6871–6880 | COMPANIONS |
| 6881–6930 | FEATS LIST IN ASI |
| 6931–7176 | PROFILES TABS (Чейнджлог) |
| 7177–7252 | TAKEN FEATS |
| 7253–7450 | SW UPDATE MODAL |
| 7451–7496 | УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ |
| 7497–7645 | INVENTORY SLOTS SYSTEM |
| 7646–7841 | HELP / ONBOARDING (HELP-1) — табовый help-центр. |
| 7842–8024 | HELP-3 — Приветствие первого запуска (#welcome-modal) |
| 8025–8174 | HELP-4 — Движок интерактивного тура (подсветка). |
| 8175–8244 | 3D DICE CUBE |
| 8245–8551 | FEAT-LOG: панель журнала сессии (выезжает справа) |
| 8552–8625 | DESKTOP LAYOUT — centered max-width |
| 8626–8650 | INSPIRATION |
| 8651–8690 | CONCENTRATION |
| 8691–9146 | WEAPON CARDS WITH ROLL BUTTONS |
| 9147–9221 | ПОПАП РЕЖИМА БРОСКА (Преимущество / Помеха) |
| 9222–9282 | СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ |
| 9283–9304 | БОЙ ДВУМЯ ОРУЖИЯМИ (Two-Weapon Fighting) |
| 9305–9417 | КЛАССОВЫЕ ВЫБОРЫ — карточки в asi-container |
| 9418–9445 | R6: Ассеты (декор) |
| 9446–10308 | 📝 Вкладка «Записи по персонажу» — фаза N2 |
| 10309–10384 | STYLE-4b: кнопки, которым ширину давал элементный button{width:100%}. |
| 10385–10393 | BUGFIX-6: мобильная вёрстка (≤540px) |
| 10394–10451 | UI-13: доступ к настройкам и усиление back-кнопки |
| 10452–10770 | UI-10. Skeleton-лоадеры + подсветка совпадений поиска |
| 10771–10797 | UI5-6: ПОЛИРОВКА — единый фокус клавиатуры + шевроны аккордеонов |
| 10798–10822 | Светлая тема: цветные акценты, подобранные под тёмный фон и |
| 10823–10905 | Дымка v5: чипы состояний, мини-индикаторы, SVG-иконки |
| 10906–11827 | STYLE-5: одна поверхность для всех карточек-контейнеров. |
| 11828–11874 | MOTION: переходы между экранами и под-меню встречающего экрана. |
| 11875–11886 | STYLE-8a2 · «Лист»: блок характеристик — реестр |
| 11887–12007 | DISC-1 · Ромб раскрытия |
| 12008–12356 | STYLE-8a2 · остальной «Лист» в языке встречающего экрана |
| 12357–12457 | LVL-2 · Экран «Развитие» (#screen-progress) |
| 12458–12570 | LVL-3 · Раздел «Класс и развитие» на листе и дубль ресурсов в «Бою» |
| 12571–12771 | STYLE-8b3: список «Мои заклинания» — рецепт «Сумки» + чип действия |
| 12772–12780 | STYLE-8b3-fix: срезанный ромб |
| 12781–13043 | STYLE-8b3b: два оставшихся блока «Магии» |
| 13044–13671 | STYLE-8d2 · Вкладка «Бой» в языке встречающего экрана |
| 13672–13682 | STYLE-8M-3: ОКНА-ЭКРАНЫ, ДОЗАХОД — «Повышение уровня», «Отдых», |
| 13683–15437 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |
| 15438–15683 | ГОТ-1: оформление «Готика» (проба) — всё под :root[data-got] (ключ dnd_got, атрибут data-got на <html>). |
| 15684–15886 | ГОТ-2: выбор персонажа — колода карт. Гравюры классов (assets/got/cls) |
| 15887–15962 | ГОТ-3: значки — гравюры (assets/got/ico, маски белого штриха). |
| 15963–16056 | ГОТ-4: комнаты разделов |
| 16057–16176 | ГОТ-6: хром и окна |
| 16177–16243 | ГОТ-8: правки хрома по арт-критику ГОТ-7 |
| 16244–16391 | ГОТ-9: свои картинки 16:9 для ПК (главная и комнаты, обе темы) |

## index.html — блоки верхнего уровня (`#id:строки`)

#bgGlass:94-96 #drawer-overlay:97-98 #side-drawer:99-137 #screen-settings:138-231 #header-autohide-row:232-240 #wake-lock-row:241-301 #edition-row:302-346 #install-row:347-357  
#welcome-modal:358-362 #welcome-step-1:363-381 #welcome-step-2:382-416 #header-avatar:417-422 #status-bar:423-426 #status-inspiration:427-427 #status-concentration:428-430 #status-ritual:431-433  
#status-conditions-btn:434-447 #screen-home:448-450 #home-art:451-478 #home-sub-new:479-534 #home-install:535-542 #home-hero:543-543 #home-hero-emblem:544-547 #home-hero-sub:548-548  
#home-hero-chips:549-559 #screen-characters:560-579 #char-select-bar:580-607 #char-hero:608-608 #char-hero-emblem:609-612 #char-hero-sub:613-613 #char-hero-chips:614-614 #char-hero-actions:615-623  
#screen-data:624-640 #backup-panel:641-645 #backup-list:646-647 #sync-row:648-648 #storage-status:649-661 #screen-about:662-665 #app-version-row:666-673 #ptab-info:674-681  
#app-links-row:682-685 #app-legal-note:686-691 #ptab-changelog:692-697 #changelog-list:698-704 #screen-character:705-705 #tab-sheet:706-711 #tab-progress:712-713 #pg-body:714-715  
#tab-spells:716-718 #spell-stat-card:719-740 #spell-mod-display:741-746 #spell-dc-display:747-752 #spell-attack-display:753-758 #spell-stats-by-class:759-770 #spell-slots-card:771-775 #spell-slots-visual:776-782  
#concentration-block:783-800 #rd-find-spl-wrap:801-801 #prep-counter:802-802 #my-spells-list:803-804 #rd-slot-strip:805-806 #tab-inventory:807-810 #rd-find-inv-wrap:811-827 #weight-fill:828-862  
#inventory-list:863-867 #inv-coins-card:868-872 #rd-exch:873-883 #inv-pouches:884-940 #tab-craft:941-942 #tab-notes:943-969 #notes-subtabs:970-971 #notes-main:972-973  
#taken-feats-section:974-978 #taken-feats-list:979-982 #tab-party:983-992 #my-char-card:993-1006 #allies-list:1007-1021 #npcs-list:1022-1037 #monsters-list:1038-1049 #companions-list-world:1050-1060  
#tab-battle:1061-1067 #companions-list-sheet:1068-1075 #weapons-list:1076-1078 #ws-card:1079-1081 #saved-roll-form:1082-1088 #saved-roll-err:1089-1090 #saved-rolls-list:1091-1094 #battle-res-card:1095-1096  
#battle-res-rows:1097-1098 #battle-setup-screen:1099-1109 #battle-setup-list:1110-1110 #battle-difficulty:1111-1114 #battle-tracker-screen:1115-1119 #battle-turn-info:1120-1125 #battle-repeat-strip:1126-1126 #battle-tracker-list:1127-1136  
#tab-rest:1137-1139 #rest-main-screen:1140-1141 #rest-card-short:1142-1144 #hit-dice-section:1145-1146 #hit-dice-controls-total:1147-1151 #hit-dice-by-size:1152-1157 #rest-card-long:1158-1160 #rest-food-section:1161-1171  
#rest-result-screen:1172-1174 #rest-result-details:1175-1184 #tab-journal:1185-1199 #journal-list:1200-1206 #screen-itemref:1207-1209 #item-ref-tabs:1210-1215 #item-ref-weight:1216-1254 #item-ref-slots:1255-1286  
#screen-dmref:1287-1289 #dm-ref-tabs:1290-1294 #dm-ref-ed:1295-1295 #dm-ref-cond:1296-1296 #dm-ref-combat:1297-1297 #dm-ref-world:1298-1302 #screen-wiki:1303-1313 #wiki-jumps:1314-1315  
#wiki-body:1316-1321 #screen-craft:1322-1324 #craft-root:1325-1329 #screen-wikiclass:1330-1334 #wikiclass-edition-row:1335-1339 #wikiclass-body:1340-1345 #screen-wikilore:1346-1350 #wikilore-edition-row:1351-1355  
#wikilore-body:1356-1361 #screen-help:1362-1383 #help-wiki-row:1384-1385 #help-about:1386-1409 #help-start:1410-1434 #help-sheet:1435-1458 #help-progress:1459-1504 #help-spells:1505-1521  
#help-inventory:1522-1534 #help-battle:1535-1559 #help-party:1560-1576 #help-notes:1577-1585 #help-journal:1586-1594 #help-planes:1595-1622 #help-dice:1623-1634 #help-edition2024:1635-1674  
#help-data:1675-1691 #help-marks:1692-1714 #conc-details-modal:1715-1725 #conc-detail-duration-row:1726-1733 #conc-detail-desc-row:1734-1743 #add-journal-modal:1744-1767 #add-npc-modal:1768-1797 #add-ally-modal:1798-1835  
#screen-monsters:1836-1848 #srd-monster-count:1849-1849 #srd-monster-results:1850-1854 #srd-npc-modal:1855-1864 #srd-npc-count:1865-1865 #srd-npc-results:1866-1873 #screen-monsterform:1874-1911 #monster-cr-note:1912-1914  
#monster-stats:1915-1916 #monster-saves:1917-1918 #monster-attacks:1919-1942 #screen-levelup:1943-1947 #lu-screen-multiclass:1948-1949 #lu-mc-current-classes:1950-1952 #lu-mc-new-class:1953-1957 #lu-mc-prereq-warn:1958-1958  
#lu-mc-subclass-row:1959-1967 #lu-screen-preview:1968-2000 #lu-slots-card:2001-2002 #lu-slots-info:2003-2006 #lu-build-hint:2007-2007 #lu-features-container:2008-2016 #lu-screen-choices:2017-2018 #lu-choices-body:2019-2025  
#lu-screen-result:2026-2027 #lu-result-title:2028-2028 #lu-result-body:2029-2035 #screen-wildshape:2036-2041 #ws-limits:2042-2042 #ws-results:2043-2047 #screen-conditions:2048-2051 #cond-active:2052-2052  
#cond-manage-screen:2053-2053 #cond-manage:2054-2059 #conditions-grid:2060-2067 #injuries-body:2068-2075 #effects-grid:2076-2083 #resistances-container:2084-2092 #screen-hphistory:2093-2095 #hp-history-list:2096-2101  
#asi-modal:2102-2106 #asi-build-hint:2107-2121 #asi-feat-list:2122-2122 #asi-stat-grid:2123-2123 #asi-preview:2124-2132 #class-choice-modal:2133-2148 #dice-modal:2149-2171 #dice-file-hint:2172-2172  
#dice3d-result:2173-2184 #dice-result-display:2185-2194 #dice-pick-hint:2195-2196 #dice-mode-segment:2197-2201 #dice-formula-panel:2202-2213 #dice-fan:2214-2224 #dice-popover-settings:2225-2255 #dice-popover-history:2256-2267  
#screen-spellsearch:2268-2270 #spell-feat-bar:2271-2286 #spell-ver-filter:2287-2293 #spell-class-filter:2294-2326 #class-filter-legend:2327-2328 #spell-search-count:2329-2331 #spell-search-results:2332-2335 #cast-spell-modal:2336-2340  
#cast-spell-options:2341-2343 #add-spell-modal:2344-2383 #new-spell-target-row:2384-2388 #new-spell-class-chips:2389-2435 #new-spell-mech-fields:2436-2440 #new-spell-mech-dmg-row:2441-2460 #new-spell-mech-half-row:2461-2463 #new-spell-mech-mod-row:2464-2474  
#subclass-modal:2475-2485 #subclass-target-row:2486-2487 #subclass-features:2488-2496 #item-modal:2497-2541 #item-armor-fields:2542-2560 #item-effects-rows:2561-2564 #new-item-target-row:2565-2571 #coin-exchange-modal:2572-2610  
#exch-preview:2611-2617 #screen-magiccatalog:2618-2645 #magic-catalog-count:2646-2646 #magic-catalog-list:2647-2650 #screen-gearcatalog:2651-2655 #gear-packs-list:2656-2669 #gear-catalog-count:2670-2670 #gear-catalog-list:2671-2675  
#weapon-modal:2676-2679 #weapon-picker-section:2680-2682 #weapon-filter-chips:2683-2692 #weapon-presets-list:2693-2693 #weapon-pick-bar:2694-2751 #new-weapon-target-row:2752-2758 #rd-quick-dock:2759-2759 #character-tabs:2760-2778  
#quick-roll-strip:2779-2784 #qrs-list:2785-2795 #active-effects-panel:2796-2800 #aef-list:2801-2807 #hp-toast-container:2808-2810 #add-companion-modal:2811-2827 #companion-familiar-row:2828-2848 #mob-sheet:2849-2852  
#mob-sheet-list:2853-2856 #confirm-modal:2857-2870 #avatar-modal:2871-2874 #avatar-modal-preview:2875-2902 #screen-builds:2903-2930 #bp-list:2931-2935 #screen-buildguide:2936-2938 #bg-body:2939-2943  
#screen-buildplan:2944-2946 #bp-plan-body:2947-2951 #screen-abilityinfo:2952-2954 #ai-body:2955-2959 #screen-abilgen:2960-2962 #ag-body:2963-2967 #screen-books:2968-2970 #books-body:2971-2975  
#screen-homebrew:2976-2978 #homebrew-body:2979-2983 #screen-mclayout:2984-2986 #ml-body:2987-2991 #screen-featureinfo:2992-2994 #fi-body:2995-2999 #screen-creator:3000-3002 #cr-progress:3003-3003  
#cr-body:3004-3013 #app-log-panel:3014-3033 #app-log-list:3034-3246 #notes-entry-modal:3247-3295  

## Функции по файлам (`имя:строка`)

**rules.js** (2204 строк, 155 функций)  
getProficiencyBonus:8 getMod:15 formatMod:16 calculateMaxHP:19 _hpClassEntries:28 rulesMaxHPBase:42 rulesHasClass:57 rulesHitDicePool:62 _hdSizesDesc:70 rulesHitDiceSpentBy:76 rulesHitDiceLabel:100 rulesPickHitDice:110 rulesClampHitDice:122 rulesRitualMinutes:134 rulesHitDieHeal:141 rulesSpendHitDice:147 charClassLevel:173 charHasClass:183 charClassLevelOr:193 rulesSneakDice:201 charAsiSlots:205 charEpicSlots:220 charSubclassPending:238 charXpNext:251 rulesJackOfAllTrades:262 charClassSubclass:267 rulesHasFeat:276 rulesHasFightingStyle:282 rulesSpellbookSize:302 rulesHasDraconicResilience:310 rulesHasDazzlingFootwork:315 rulesRemarkableAthlete:320 rulesUntrainedCheckBonus:326 rulesHasExpertise:333 getInitiativeMod:347 rulesAuraOfProtection:367 rulesClassSaveProf:377 rulesAttuneLimit:385 rulesSoulOfArtifice:391 rulesSaveBonus:396 rulesDivineSmiteFormula:406 rulesDivineStrikeDice:415 rulesHealBonus:430 rulesSkillBonus:436 rulesOrderSkillBonus:444 _rulesCheckBonus:451 rulesCustomSkill:460 rulesCustomSkillBonus:465 rulesPassivePerception:474 rulesSpellStats:478 rulesClassNames:495 rulesClassSpellListKey:499 rulesClassUnarmored:504 rulesHasPactCaster:510 rulesClassRitualCaster:516 _spellStatMod:520 rulesSpellStatsByClass:528 rulesWeaponMods:546 rulesMartialArtsDie:574 rulesActiveEffects:584 rulesWeaponIsThrowable:592 rulesWeaponIsRanged:597 rulesEffectDamageBonus:607 rulesEffectResists:622 rulesOffhandDamageMod:628 armorPenalties:637 rulesItemArmor:652 rulesArmorItem:664 rulesItemEffectActive:683 rulesItemEffects:688 rulesStat:728 rulesStatMod:736 _injuryEffectClean:743 injuriesClean:758 rulesInjuries:774 rulesInjuryEffects:776 _rulesItemAcInto:788 rulesAC:794 rulesACParts:974 charCasterLevel:1004 classSpellSlotRow:1048 getMulticlassSpellSlots:1061 rulesApplyFeatureStats:1102 rulesRestoreLevelFields:1119 rulesApplySpellSlots:1138 resolvePactSlots:1162 restoreItemCharges:1172 rulesHitDieSides:1189 rulesShortRest:1195 rulesLongRestBlockReason:1230 rulesLongRest:1243 rulesExhaustionLevel:1315 rulesEffectiveHpMax:1321 _dsReset:1328 _dsCount:1329 _dsFill:1330 _condAdd:1331 _condRemove:1332 rulesIsDead:1334 rulesInjuryHpDead:1339 rulesIsStable:1343 rulesRegainFromZero:1348 rulesSetHp:1354 rulesDamageAfterDefenses:1366 rulesApplyDamage:1378 rulesDeathSaveBlockReason:1415 rulesDeathSave:1422 rulesConditionRollMods:1442 rulesSpeedBonus:1476 rulesEffectiveSpeed:1489 rulesArmorStealthDisadv:1516 rulesFeatPrereqMissing:1525 rulesFeatStatChoice:1552 rulesFeatStatOptions:1560 rulesFeatSlotCount:1573 rulesFeatSpellFits:1578 rulesFeatSpellCandidates:1589 rulesFeatSpellLabel:1593 rulesFeatSpellProgress:1598 rulesFeatClassOptions:1623 rulesFeatFreeResId:1636 rulesResetFeatFree:1639 concSaveParams:1650 rulesCrToXp:1693 rulesCrToProf:1699 rulesCrValue:1706 rulesWildShapeLimits:1717 rulesPolymorphLimits:1741 rulesCombatWildShapeHeal:1746 rulesBeastAllowed:1751 rulesFormStart:1758 rulesFormOwnHp:1772 rulesFormDamage:1777 rulesFormHeal:1792 rulesEncounterMultiplier:1799 rulesEncounterDifficulty:1808 rulesClassLangChoice:1834 getCharClassPairs:1839 charEditionMismatch:1853 findLangInCatalog:1861 ensureLanguagesArray:1873 recalcLanguagesFromSources:1889 add:1894 findToolInCatalog:1941 ensureToolsArray:1953 getBackgroundDef:1974 validateBgStatChoice:2010 parseBackgroundToolEntry:2030 recalcToolsFromSources:2045 add:2050 ensureArmorWeaponFields:2115 recalcArmorWeaponFromSources:2128 addArmor:2134 addWeapon:2135 addSpec:2184

**app-asi.js** (929 строк, 42 функций)  
asiMarkUsed:18 openASIModalForLevel:29 openExtraFeatModal:36 openASIModal:47 closeASIModal:104 buildASIStatGrid:116 getASIMode:137 toggleASIStat:142 updateASIPreview:173 getFeatDef:244 _featPickerList:262 buildFeatList:277 filterFeatList:312 _asiFeatPreview:329 _asiFeatBlocked:353 _featStatPickHtml:366 _asiFeatReady:379 selectFeatStat:383 selectFeat:388 _asiShowStatModes:402 _statGain:416 applyASI:422 renderTakenFeats:584 removeFeat:644 featSkillPick:674 _agBonus:708 _agPbSpent:719 _agBase:725 _agReady:733 _agInit:738 agSetMode:755 agOwn:761 agPb:773 _agSwap:783 agStd:790 agPick:796 agRoll:802 _agCtl:815 owner:829 _agRender:844 agApply:904 _agCommit:912

**app-backup.js** (225 строк, 10 функций)  
_backupLog:28 _backupOpenDb:32 listBackupSnapshots:48 createBackupSnapshot:68 initAutoBackup:111 restoreBackupSnapshot:127 createBackupNow:158 _backupFmtDate:171 toggleBackupPanel:177 renderBackupList:189

**app-builds.js** (1746 строк, 48 функций)  
_withBuilds:7 openBuildPicker:17 setBuildEdition:45 bpRoleLabel:53 renderBuildPicker:61 openBuildBadgeMenu:139 unlinkBuild:145 _setCharBuildId:155 _stemSet:171 _matchByStems:177 _weaponMatchNames:185 _findWeapon:188 _findArmorPreset:213 placeStartingItem:230 confirmApplyBuild:356 applyBuild:366 _applyBuildCore:389 _pick:893 _finishBuildSheet:998 _glossNorm:1018 _reEscape:1019 _glossEd:1020 _glossBuild:1021 ingest:1023 _glossIndex:1045 glossarizeHtml:1053 _glossPopoverEl:1067 hideGlossPopover:1079 showGlossPopover:1084 _glossBindOnce:1106 openBuildGuide:1137 gx:1160 _list:1161 getBuildLevelRec:1226 getBuildRecChoiceOption:1235 getBuildRecChoiceIds:1243 getBuildRecFeat:1248 getBuildRecAsi:1258 getBuildRecSubclass:1265 parseAsiFromHeadline:1273 _buildFeatNameMap:1287 parseFeatFromHeadline:1329 parseSpellsFromHeadline:1346 getBuildRecSpellObjs:1592 openBuildPlan:1612 _cpSubclassOf:1665 _cpClassSwitch:1676 openClassPlan:1691

**app-cast-effects.js** (352 строк, 16 функций)  
_revertCastInstanceBody:11 removeCastEffectsForSpell:31 clearAllCastEffects:76 expireCastEffectsByUnits:97 setConcentration:115 openConcDetails:149 closeConcDetails:175 endConcentration:183 updateConcentrationDisplay:196 _aefRemainingLabel:236 _aefRowHtml:251 renderActiveEffectsFab:265 toggleActiveEffectsPanel:285 _aefBindOutside:304 advanceActiveEffects:324 removeActiveEffect:336

**app-combat.js** (2710 строк, 154 функций)  
showRollModePopup:10 rollHintText:39 rollD20WithMode:52 formatRollMode:67 formatRollModeLabel:82 showDualDice:89 formatDiceInfoStr:107 rollSavingThrow:120 rollAbilityCheck:134 rollInitiative:148 rollSkillCheck:159 autoSelectProficiencies:173 toggleExpertise:212 renderCustomSkills:233 _customSkillAt:236 toggleCustomSkill:240 rollCustomSkill:249 updateClassFeatures:258 calculateAC:272 toggleInspiration:294 updateStatusCounter:307 updateStatusBar:320 updateInspirationLabels:359 adjustCoin:371 _coinOf:384 renderCoinMob:388 openCoinSheet:398 setCoinFromSheet:408 updateCoinTotal:413 openCoinExchange:425 closeCoinExchange:430 previewExchange:434 coinExchangeCalc:462 confirmExchange:467 featHpPerLevel:490 featHpFlat:499 recalculateHP:508 setCharField:573 onClassPick:585 onSubclassPick:593 onRacePick:599 onBackgroundPick:603 subclassOpen:609 _dropForeignSubclass:615 _saveProf:622 updateChar:624 toggleProficiency:673 calcStats:696 setSpellStat:728 calcSpellStats:739 _toggleNonCasterCards:794 showSpellCasterCards:805 onRaceChange:813 openMobSheet:923 closeMobSheet:930 mobSheetActs:932 _packRaceOptions:940 _speciesEffective:953 _speciesChoiceOptions:968 toggleSpeciesChoice:975 syncSpeciesSpells:989 rollRandomName:1035 pick:1042 build:1043 _raceSkillAllowance:1058 _raceFlexCount:1068 _raceFlexFits:1074 _raceFlexApply:1081 _setExtrasHtml:1091 panelNode:1101 renderRaceExtras:1102 toggleHalfElfStat:1272 toggleRaceFlexStat:1296 setRaceVariableTrait:1324 _raceSkillSet:1340 _pickHide:1354 _pickExpandBtn:1358 pickExpand:1361 raceLangGoto:1368 toggleRaceSkill:1376 _classSkillList:1404 _skillsFromOtherSources:1417 _skillsByName:1427 _pickCustomSkills:1434 _skillNameBySi:1438 _skillHas:1444 _skillTakenElsewhere:1454 _classSkillHeld:1469 _classSkillSync:1475 renderClassSkills:1506 toggleClassSkill:1552 openRaceFeatModal:1579 removeRaceFeat:1599 _cwEditionBusy:1633 setDraftEdition:1638 basicMissing:1649 lockBasicInfo:1669 unlockBasicInfo:1688 isSheetLocked:1716 settleSheetLock:1722 sheetLockGuard:1726 applySheetLockUI:1732 _creationTodo:1747 add:1751 src:1752 sheetTodo:1857 scheduleCreationTodo:1862 creationTodoGo:1871 _creationUiReset:1880 _isMobSheet:1881 openAcSheet:1882 onBackgroundChange:1893 _bgSkillsOf:1935 _bgUncheckOld:1942 _bgCheckSkills:1950 backgroundFeatureHtml:1958 _bgStatShort:1991 _bgRevertStatChoice:1994 _bgAppliedStat:2005 _bgApplyStat:2010 setBgStatMode:2020 toggleBgStat:2032 _bgAfterStats:2053 _bgRevertFeatEffects:2064 syncOriginFeat:2089 toggleBgCustom:2125 _toggleBgCustom14:2160 toggleBgSkillPick:2203 _renderBgCustom14:2227 giveBackgroundEquipment:2264 renderBackgroundExtras:2309 _armorValue:2416 _armorSet:2420 _armorInvOptions:2434 onArmorPick:2447 onShieldPick:2461 armorWarnToast:2480 shieldHandsToast:2491 onArmorChange:2499 onManualAC:2515 setManualAC:2524 _armorAutoValue:2532 restoreAutoAC:2543 onManualMaxHP:2553 calcCoinWeight:2574 getActiveConditionsForRender:2583 toggleConditionsPopup:2612 openConditionsPopup:2617 closeConditionsPopup:2633 renderConditionsPopup:2637 _renderCondActive:2647 addGroup:2684 row:2691 fxRow:2702

**app-conditions.js** (738 строк, 47 функций)  
renderResistances:9 addResistance:58 removeResistance:82 applyDamageResistance:91 conditionShortName:98 _condMatches:121 setConditionsSearch:126 toggleConditionsActiveOnly:127 _condSortSet:135 renderConditionsGrid:138 toggleConditionDesc:192 toggleEffectDesc:200 initConditions:207 getExhaustionLevel:239 adjustExhaustion:246 updateExhaustionDisplay:272 toggleCondition:293 updateConditionsCount:321 loadConditions:330 refreshSaveBonuses:340 _fxMatches:356 setEffectsSearch:361 setEffectsType:362 toggleEffectsActiveOnly:370 renderEffectsGrid:376 initEffects:460 toggleEffect:480 updateEffectsCount:512 loadEffects:521 injuryEffectLabel:530 _injuryTable:538 _injuryTables:540 _injuryTableBy:548 _injuryRowFor:552 _injuryFormHtml:556 renderInjuries:578 _injuriesChanged:609 injuryAdd:618 injuryAddFromTable:628 injuryRollTable:636 injuryAddPick:646 injuryFormTarget:652 injuryFormToggle:656 _injuryFormEffect:663 injuryFormSave:673 injuryRemove:718 injuryDay:727

**app-core.js** (1963 строк, 105 функций)  
$:8 fmtNum:10 getCurrentChar:15 openModal:17 _syncModalOpenFlag:26 closeModal:35 debounce:52 localDateStamp:75 migrateToMulticlass:86 syncClassFields:100 isMulticlass:108 getClassLabel:113 getClassLine:122 checkMulticlassPrereqs:132 check:135 autoFillItemWeight:179 setItemQty:196 _openFromLaunchParams:277 _craftPlural:289 renderCraftHub:290 openCraftScreen:307 _blockSaving:320 _unblockAfterRestore:335 _loadCharsSafe:345 _onStorageChange:360 _charOpenedMap:378 _markCharOpened:381 _charSeenAt:387 _stampCurrentCharUpdated:392 saveToLocal:407 initPersistentStorage:433 _formatStorageBytes:454 updateStorageStatus:462 currentScreenName:524 screenBack:530 _modalVisible:549 _closeOpenModals:552 headerBack:562 _rdScreenOpen:590 _rdWatchClose:595 initRdScreens:608 _screenMotionOk:656 _screenEnter:662 _purgeDraftChars:673 showScreen:686 updateHeaderTitle:797 syncDrawerHeader:851 switchTab:863 _rdSheetView:905 openDrawer:910 closeDrawer:922 showCharacterNav:934 hideCharacterNav:942 isInteractive:962 currentActiveTab:985 scrolledDown:1050 closeAction:1057 reset:1064 end:1097 createNewCharacter:1117 getClassColor:1140 getClassIcon:1156 gotArtStyle:1164 gotClassArtHtml:1167 getAbilityIcon:1174 getConditionIcon:1189 getConditionChipIcon:1213 getSpellClassIcon:1231 getSchoolSlug:1249 getSchoolIcon:1253 stripLeadingEmoji:1266 formatTimeAgo:1270 setCharSort:1284 setCharSearch:1291 duplicateCharacter:1295 exportOneCharacter:1307 toggleCharSelectMode:1319 _charSelectedList:1328 _updateCharSelectBar:1331 toggleCharSelected:1348 charSelectAll:1352 _charSelectEmptyToast:1357 exportSelectedCharacters:1360 duplicateSelectedCharacters:1367 deleteSelectedCharacters:1382 updateCharCounter:1400 onDragStart:1417 onDragOver:1418 onDrop:1419 renderCharacterList:1430 renderCharPlate:1529 deleteCharacter:1595 showConfirmModal:1609 safeSet:1663 safeSetChecked:1667 loadCharacter:1676 showToast:1800 showFieldError:1820 clearFieldError:1842 toastAddAction:1852 emptyStateHtml:1870 openHPHistory:1881 closeHPHistory:1909 updateVersionBlock:1914 forceAppUpdate:1945

**app-craft-env.js** (836 строк, 123 функций)  
$:14 SV:15 ED:16 day:17 pl:18 trH:19 rests:20 sg:21 encOff:22 E:23 pt:37 empty:38 restLeft:39 pcOf:42 chk:47 dcOf:53 dcWhy:54 chance:55 risk:57 crn:63 img:66 herb:71 trail:76 head:102 grows:106 place:111 sum:125 gotHtml:130 gotTxt:133 cardTxt:134 pick:145 xpTxt:150 known:152 lootHint:153 lootCh:158 lootWhat:159 fightHtml:160 cutHtml:167 take:171 toBattle:183 fight:189 toTracker:200 runHtml:205 road:230 roadSet:249 longRest:256 lineOf:263 start:271 go:278 leave:290 finish:294 M:307 money:313 igAll:314 rar:315 price:316 hd:317 buySum:318 stock:319 item:320 purse:321 setCoins:322 pay:328 gain:329 hagB:337 bagN:343 about:344 waitTxt:350 mkTile:351 tiles:356 seen:360 hagTxt:366 mkBar:367 mkRoll:375 mkTown:383 bar:395 mkBuyBar:400 focusQ:413 mkBuy:414 mkPick:426 sellSum:434 sells:435 mkSellTile:436 mkSell:441 mkSellBar:446 mkDoSell:454 knows:468 orderable:469 dep:470 mkOrd:471 mkOrdBar:483 mkOrdAct:488 mkClick:511 townSet:523 markup:531 seg:541 render:544 inert:577 home:581 open:582 close:594 act:600 FT:628 shown:629 fr:630 restLose:632 dn:636 frLim:637 stTxt:638 nextTxt:646 daysTxt:652 secOf:657 pass:658 tile:666 bagRender:673 sheetBody:686 sheetAct:708 openSheet:724 closeSheet:725 bagOpen:732 bagClose:742 bagMarkup:748 bagBind:759

**app-craft.js** (2622 строк, 278 функций)  
anDef:17 anLoad:18 dpr:25 anT:26 lvText:31 K:62 fmt:63 gp:64 plural:65 rgbOf:66 rgba:67 mixc:68 ease:69 back:70 now:71 rad:72 same:73 defaults:76 loadSV:80 svFor:110 saveSV:125 batchMax:134 batchN:135 isH:136 FT:137 eqNow:138 TU:152 UP:153 HP:154 known:162 learned:163 thinSet:164 recJ:165 parOf:166 catHas:167 curCh:169 condsOf:170 lockWhy:172 bookPlan:178 daysTxt:179 costLine:180 ageList:185 ageLine:189 setCoins:196 payBook:202 ownAt:216 hintCap:217 setEd:219 setLevel:220 seeSet:229 hzSee:235 markSeen:236 hzEff:239 hzText:249 ingLine:253 lineEff:254 qLow:260 forecast:261 statusText:273 cellText:289 btn:307 chk:310 markup:311 seg:338 stOf:352 catSec:353 byOrd:354 igImg:358 catImg:364 renderShelf:365 pickIng:382 hexAt:390 edge:395 dpath:400 star:401 tlabel:406 arcText:410 rock:419 poly:434 dot:440 crossMark:441 setCam:447 camTarget:457 geo:462 unitToHex:466 fit:472 paintRim:480 ringMarks:507 paintMap:527 fogCells:557 paintFog:567 drawTex:586 tween:592 wait:604 ripple:605 burst:606 swirl:610 dropIn:615 walkCells:624 bumpFx:638 brewClear:647 brewKeep:655 brewDrop:662 brewResume:664 brewStart:682 askReset:684 resetAll:690 eqOk:702 canUse:709 doDrop:717 doStir:744 doWater:755 doStill:766 doSettle:777 settleAt:783 afterAct:791 hzLog:796 evText:798 hazStep:814 hzToSheet:834 repairKit:842 renderHz:854 pourCtx:867 pourCalc:868 doPour:890 finishSpoiled:899 hzSum:905 payAndGive:912 giveInv:913 refund:927 showResult:933 nbCap:968 nbUsed:969 nbLeft:970 bookEd:971 nbStack:973 nbParse:978 nbPast:985 nbStrip:992 nbFill:997 nbAdd:1016 nbTo:1017 nbScroll:1018 nbCards:1019 nbAhead:1042 nbWarn:1063 nbRender:1069 nbBtn:1098 nbInert:1104 nbOpen:1108 nbClose:1117 nbIdle:1123 nbGo:1124 nbInit:1160 d20:1206 kitBonus:1207 chips:1208 potById:1209 bagEd:1210 guessText:1211 bookNote:1213 learn:1222 bagPut:1232 probesTxt:1237 dosesOf:1238 identAfterPour:1240 renderProbes:1252 openSheet:1258 closeSheet:1264 say:1269 takeRow:1271 renderSheet:1277 sheetAct:1305 identInit:1332 igS:1349 igEasy:1357 potKn:1358 igCat:1359 igCatKn:1360 kF:1361 kP:1362 igMark:1363 igZ:1364 igSteps:1370 igScan:1372 esc:1389 qDia:1390 bkPots:1391 bkCard:1405 bkCost:1414 autoBtn:1420 bkSay:1428 brewAuto:1429 knTer:1461 mkG:1464 knWhere:1465 knPic:1473 knTile:1474 knList:1475 knMap:1495 knMove:1505 knFresh:1510 knPage:1514 bkRender:1529 bkInert:1537 bkFocus:1541 navMark:1544 subBack:1554 subLayer:1558 subClose:1570 bkOpen:1576 bkClose:1585 knBack:1590 bkInit:1591 update:1624 fillRc:1653 rcEsc:1665 rcRow:1666 rcOpen:1671 rcClose:1681 rcInit:1682 fitRc:1692 syncSettings:1699 batchSeg:1704 sgn:1710 pcLine:1711 bindSettings:1716 liquidFx:1746 shader:1839 glWatch:1847 glOk:1851 liquidGL:1875 fireOk:1912 fireFx:1932 lockFx:1966 targetsFx:1971 hazardFx:1982 zoneFx:1998 trailFx:2015 hintFx:2022 ripplesFx:2036 markerFx:2053 pickFx:2067 txtFx:2072 fallFx:2076 kbInit:2090 kbPath:2094 kbColor:2099 flaskFx:2114 particlesFx:2159 frame:2174 startLoop:2209 cellInfo:2212 bindCanvas:2219 mqOn:2244 bindLayout:2245 bindActions:2262 stdText:2288 stDiffNow:2293 stHzNow:2294 stTake:2296 stBrew:2304 stPot:2305 stMarkup:2311 stRender:2331 stInert:2354 stOpen:2358 stClose:2365 bookNeed:2372 stBookUpd:2377 bookPour:2394 stWorld:2416 stDraw:2431 stInit:2472 build:2502 bindChar:2537 warmPics:2552 putInv:2595

**app-creator.js** (1596 строк, 159 функций)  
_crChar:31 _crVisible:35 _crStepAt:41 _crStepIndex:45 _crFrozen:48 _crReach:51 openCharOrCreator:65 editInCreator:71 creatorEditLeave:93 _crEditSettle:109 openCreator:124 creatorRender:134 creatorSteps:163 creatorRefresh:174 _crSyncNext:178 creatorHostsPanels:192 creatorSpellRoom:197 _crLockIndex:211 _crRenderFrozen:216 _crGo:222 creatorNext:236 creatorPrev:243 creatorExit:246 _crLeaveToSheet:249 _crRenderHosted:265 _crSetField:270 _crValidBase:277 _crSeg:282 _crRenderBase:295 _crNameField:308 _crGenderField:315 _crAvatarRow:318 _crBookCodes:326 _crBooksText:333 _crBooksOpen:338 _crBooksRow:339 creatorBooks:345 creatorToggleBook:354 creatorSetEdition:368 creatorSetName:375 creatorRollName:382 creatorSetGender:390 creatorSetLevel:395 _crCard:409 _crRaceOptions:425 _crClassOptions:443 _crSubclassOptions:448 _crBgOptions:452 _crArmorList:459 _crRaceData:472 _crSpeciesSingles:477 _crValidRace:481 _crRaceMeta:488 _crRaceDesc:502 _crRenderRaceList:508 _crRenderRace:530 creatorRaceSearch:564 creatorPickRace:571 creatorPickSpeciesOpt:578 _crClassMeta:602 _crSubclassOpen:613 _crValidClass:617 _crBuildsFor:623 _crMcRow:631 _crRenderClass:635 creatorPickClass:689 creatorPickSubclass:699 creatorPickBuild:706 _crBgDef:715 _crFeatName:719 _crValidBg:724 _crBgMeta:733 _crRenderBg:745 _crRenderBgStats:767 _crChip:804 creatorPickBg:808 creatorBgStatMode:815 creatorBgStat:816 creatorBgCustomStat:817 creatorBgCustomFeat:818 _crRenderAbil:826 _crAfterAbil:831 _crValidAbil:837 _crLeaveAbil:841 _crHostedOn:869 _crTodo:872 _crValidChoices:876 _crRenderChoices:878 _crHostSlots:883 _crAfterChoices:889 _crMountStep:894 _crMount:910 _crUnmountPanels:921 creatorChoicesSync:934 _crTodoGo:949 _crGoTo:953 _crRenderMastery:963 creatorToggleMastery:975 _crRenderClassChoices:988 _crTargetLevel:1006 _crLevelPending:1008 _crValidLevels:1012 _crRenderLevels:1016 _crAfterLevels:1024 creatorLevelsSync:1040 creatorHpMode:1058 creatorLevelUp:1060 _crRollLevelHp:1073 _crSpellRows:1089 _crSpellRow:1117 _crValidSpells:1121 _crListRoom:1127 _crBuildSpells:1138 push:1142 _crHasSpell:1152 _crRenderSpells:1156 _crRenderMySpells:1184 creatorRemoveSpell:1209 creatorOpenSpells:1218 creatorToggleSpellPrep:1222 creatorAddBuildSpells:1232 _crGearTodo:1258 _crValidGear:1262 _crRenderGear:1264 creatorGearSync:1270 _crBgEquip24:1284 _crNumField:1298 _crHpNote:1305 _crTuneSync:1311 _crRenderTune:1321 _crSpellTune:1354 _crSlotField:1366 _crSlotCaps:1372 _crSlotsAuto:1377 _crAfterTune:1383 _crArmorOptions:1389 _crSkillRows:1399 creatorSetHpMax:1408 creatorResetHpMax:1412 creatorSetSpeed:1414 creatorSetSize:1419 creatorSetArmor:1421 creatorSetShield:1422 creatorSetAc:1423 creatorSetSpellStat:1428 creatorSetSlots:1434 creatorResetSlots:1450 creatorToggleSave:1459 creatorToggleSkill:1464 creatorToggleExpert:1470 _crRenderPersona:1484 creatorSetAlign:1501 creatorSetDeity:1508 creatorPersonaGen:1510 creatorPersonaVariant:1517 put:1526 _crRenderSummary:1539 _crSummaryTodo:1565 _crGoStep:1576

**app-desktop.js** (517 строк, 15 функций)  
syncFromStatusBar:142 syncStrip:201 setRailOpen:212 syncRdToggles:219 _esc:239 _stripEmoji:245 _condIcon:249 setRowExpanded:255 collapseRow:261 renderRrConditions:263 renderRailSlots:309 renderRailConc:351 updateRailHpRow:365 rrApplyHP:380 init:392

**app-dice.js** (2076 строк, 108 функций)  
openDiceModal:6 _prewarmDiceBox:59 openDiceModalForRoll:75 closeDiceModal:82 _diceModalActive:98 showDiceRollOverlay:104 hideDiceRollOverlay:118 toggleDicePopover:127 _syncDiceView:136 openDiceSettings:149 doneDiceSettings:158 closeDicePopovers:162 clearDiceHistory:170 _diceHistoryRefresh:186 resetDiceResult:191 rollCustomFormulaFromMain:203 diceInsertToken:207 diceFormulaBackspace:213 setDiceMode:221 rollDiceWithSelectedMode:228 rollDice:232 _quickRollCompute:326 _quickRollModStr:345 _emitDiceRolled:351 _setDiceSettled:359 _setSettledDice:369 _quickRollRecord:386 _quickRollInfoText:393 _quickRollToastText:400 _rollSrc:418 quickRoll:425 renderQuickRollStrip:485 updateQuickRollStripVisibility:508 dismissQuickRollStrip:524 openDiceRollHistory:529 drawDiceSVG:541 _waitDiceBoxModule:560 _diceLsGet:580 _getAccentColor:588 _getDiceTheme:611 _diceGotDefault:619 _getDiceThemeColor:624 setDiceTheme:628 _syncDiceThemeButtons:635 _getDiceSoundLevel:661 _getDiceSound:668 setDiceSound:669 _syncDiceSoundButtons:675 _diceAudioOn:683 _diceRoomBuffer:720 _loadDiceSound:732 _playDiceClip:744 _playDiceHit:772 _playDiceKnocks:777 _diceImpact:785 _getDiceBg:821 setDiceBg:828 _syncDiceBgButtons:834 _diceDbg:844 _fitDiceCanvas:851 _initDiceBox:860 _diceFaceValue:944 _dieProxy:957 _dieProxyValue:969 _finishActiveRoll:975 _coinModal:992 _coinClear:997 _coinPose:1006 _coinToss:1017 animateDice3d:1095 animateDice2d:1318 buildDie:1345 tick:1414 _applyDiceCritGlow:1437 parseDiceFormula:1463 _formulaCanon:1499 _renderFormulaResult:1511 rollFormula:1547 _rollFormulaFrom:1641 _diceFieldErrOpts:1656 diceFormulaBlur:1662 renderDiceHistory:1671 createParticles:1701 _diceImgSet:1728 _paintDiceImg:1732 _paintDiceBig:1739 _paintDiceSet:1754 renderDiceFan:1764 _paintSelectedDie:1782 _paintDiceMode:1803 selectDie:1821 _diceFormulaOpen:1834 pickFanDie:1838 rollSelectedDie:1848 toggleDiceFormulaPanel:1859 _savedRollFormula:1878 _savedRollsClean:1881 _savedRollNewId:1896 _savedRollLabel:1899 renderSavedRolls:1903 savedRollRoll:1923 savedRollTap:1930 savedRollEdit:1946 savedRollCancel:1963 savedRollSubmit:1968 savedRollDelete:1989 savedRollFromDice:2007 _diceHotkeys:2028

**app-help.js** (1367 строк, 60 функций)  
openHelp:12 openTabHelp:19 closeHelp:27 switchHelpSection:46 getHelpFlag:111 setHelpFlag:115 welcomeGoStep:121 showWelcome:131 closeWelcome:138 welcomeContinue:144 welcomeSkipExperienced:150 welcomeBack:156 welcomeFinish:163 dismissWelcome:196 maybeShowWelcome:199 restartOnboarding:204 _tourWide:241 _ensureTourDom:244 _resolveTarget:285 _tourFirstVisible:300 _tourAnyModalVisible:320 _tourModalOpen:326 _tourStartWhenClear:338 startTour:350 startListTour:363 startSheetTour:367 _tourTyping:379 maybeStartSheetTour:384 startCreatorTour:407 maybeStartCreatorTour:412 _buildCreatorSteps:424 _leaveHelpForTour:434 restartTour:441 startTabTour:470 maybeStartTabTour:489 tourNext:516 tourPrev:521 endTour:527 _showTourStep:537 _setBox:601 _computeTourBoxes:617 snap:619 corner:632 _layoutTourCorners:654 _layoutTour:671 rectOf:688 _onTourKey:814 _onTourReflow:820 _bindTourGlobal:826 _unbindTourGlobal:831 _buildListSteps:842 _buildSheetSteps:892 _buildStatsSteps:974 _buildProgressSteps:1015 _buildSpellsSteps:1073 _buildInventorySteps:1116 _buildBattleSteps:1162 _buildNotesSteps:1237 _buildPartySteps:1278 _buildJournalSteps:1336

**app-home.js** (289 строк, 16 функций)  
getLastCharacter:22 _homeCantripCount:34 _homeHeroChips:48 _homePlural:68 _homeHeroSig:80 _homeHeroSubtitle:92 renderHomeHero:109 _homeSyncMenu:178 toggleHomeSection:204 homeContinue:221 openDataModal:233 closeDataModal:238 homeExportPdf:248 openAboutModal:262 closeAboutModal:269 _homeSyncContinue:274

**app-hp.js** (1908 строк, 72 функций)  
openRestModal:8 closeRestModal:16 showRestMain:25 rulesRestNote:43 showShortRestInfo:48 showLongRestInfo:49 selectRestType:51 _restResNames:68 _restResLine:87 _restSlotsSpent:93 _restRecoveries:100 _restRecoveryHtml:113 _restRefreshRecovery:118 _renderRestPreview:122 _restHasSlots:160 showRestResult:166 adjustHitDice:176 _restHitDiceChosen:188 adjustHitDiceSize:195 updateHitDiceInfo:202 _restCraft:236 confirmRest:256 openLevelUpModal:353 _showMulticlassScreen:384 luPickAnotherClass:429 openMulticlassNewClass:436 confirmMulticlassNewClass:495 _showLevelUpPreview:506 closeLevelUpModal:697 confirmLevelUp:705 _luShowResult:837 luFinishChoices:904 luRefreshChoices:916 luSetSubclass:923 luApplyFeatById:943 luApplyAsi:989 _luFeatChoiceAt:1010 _luChoiceOpensAt:1019 _luSub:1025 _ccDefsFor:1029 _luAsiDone:1040 _luBuildFor:1046 luApplyAllRecommendations:1052 _luSpellGainParts:1174 pluralRu:1179 delta:1183 _luResMap:1208 luBuildChoicesScreen:1219 recBadge:1229 luAddRecommendedSpells:1389 luPickSpells:1417 openLevelDownConfirm:1430 confirmLevelDown:1475 loadDeathSaves:1508 toggleDeathSave:1517 updateHPDisplay:1537 hpToggleRow:1554 hpSetRowOpen:1562 quickHP:1572 setHPAbsolute:1682 addHPHistory:1706 _hpUndoPrepare:1723 _hpUndoConcSnap:1743 _hpUndoConcRestore:1760 undoHPChange:1783 showHPToast:1811 saveTempHP:1832 rollHitDieQuick:1845 rollDeathSave:1870 _luSlotPart:1897 _luIsPact:1900 _luPactPart:1901

**app-import.js** (779 строк, 31 функций)  
impNorm:21 impKey:22 impStr:23 impVal:24 impInt:25 impObj:26 impList:27 impFormula:29 impHtmlText:38 impDocText:44 impTokens:60 impFindIn:61 impSubclass:77 impParseClasses:98 _impSpells:120 impFindSpell:140 impBareName:161 impArmorId:162 impWeaponPreset:170 impPlaceItem:176 impSplitItems:228 impWeaponEntry:246 impDice:256 impDmgType:260 impAlignment:265 _impBlank:276 impReadLss:284 impReadFoundry:445 impBuildChar:567 impRead:777 importForeignChar:778

**app-inventory.js** (2614 строк, 147 функций)  
filterInventory:6 _isBackpackOff:26 _isItemActive:29 toggleBackpackOff:34 rdWornWord:47 fmtDec:55 rdInvStatus:56 getSlotsTotal:69 calcUsedSlots:79 updateSlotsDisplay:95 renderPouches:141 renderInventory:162 toggleInvItem:294 editItemDirect:299 deleteItemDirect:300 updateInventoryWeight:321 countAttuned:356 _hasAttunable:366 toggleAttuned:373 updateAttuneCount:396 adjustItemCharges:407 openItemModal:423 closeItemModal:500 syncItemArmorFields:505 syncWornArmor:517 submitItem:547 itemEffectsClean:637 itemEffectsLabel:663 _itemEffectRowHtml:677 itemEffectsRender:696 itemEffectAddRow:700 _itemEffectSync:704 itemEffectsRead:712 itemEffectsRefresh:722 openMagicCatalog:737 closeMagicCatalog:754 _magicCatalogAll:760 renderMagicCatalog:764 fillFromMagicItem:798 openGearCatalog:852 closeGearCatalog:868 renderGearPacks:873 renderGearCatalog:883 fillFromGearItem:911 addPackToInventory:934 rollTrinket:956 _weaponPresets2024:992 _weaponMasteryGrant:1013 getWeaponMasteryLimit:1038 weaponMasteryPending:1042 canMasterWeapon:1047 getWeaponMasteryProp:1056 isWeaponMastered:1063 toggleWeaponMastery:1066 toggleWeaponThrown:1085 _weaponCatalog:1093 renderWeaponPresets:1112 filterWeaponPresets:1179 toggleWeaponFilter:1183 fillWeaponPreset:1190 _resetWeaponForm:1208 openWeaponModal:1230 closeWeaponModal:1240 editWeapon:1248 deleteCustomWeapon:1278 _weaponPresetByName:1303 checkWeaponProficiency:1310 submitWeapon:1338 weaponRowTap:1438 renderWeapons:1452 isLightWeapon:1558 toggleTWFStyle:1563 rollTWFAttack:1571 _weaponDamageRoll:1619 _weaponDmgCaption:1641 _weaponFxTag:1650 rollTWFDamage:1655 _unarmedStrike:1670 _weaponAt:1675 rollWeaponAttack:1679 _attackBonusTail:1741 rollWeaponDamage:1745 _canDivineSmite:1778 openDivineSmite:1782 _divineSmite:1806 rollDivineStrike:1840 removeWeapon:1858 _invDndInit:1892 _invClearIndicators:1921 _invSetIndicator:1930 _invCleanup:1935 _invCancelDrag:1942 _invMoveItem:1950 _invCommitDrop:1967 invDragStart:1988 invDragOver:1998 invDragLeave:2015 invDrop:2019 invDragEnd:2025 invTouchStart:2032 invTouchMove:2048 invTouchEnd:2080 quickSlotsClean:2102 quickSlotIconValid:2119 quickSlotAutoIcon:2125 _qsList:2144 _qsFindItem:2148 _qsFindSpell:2158 _qsResolve:2163 _qsItemQid:2166 _qsQty:2170 _qsConsumable:2174 quickSlotIndex:2180 quickSlotAdd:2186 quickSlotRemove:2196 quickSlotPrune:2203 _qsBusy:2210 quickSlotConsume:2216 _qsHealFormula:2227 quickSlotUse:2233 quickSlotToggle:2259 _qsBtnHtml:2293 quickSlotIconPickFor:2300 quickSlotIconPick:2307 quickSlotIconClose:2344 quickSlotIconSet:2349 quickSlotIconUpload:2362 quickSlotIconEncode:2378 quickDockEdit:2397 quickDockCancel:2398 quickDockHint:2399 quickDockRemoveAt:2403 quickDockReplaceAt:2411 _qsRefreshCards:2422 renderQuickDock:2427 _rdNorm:2480 _rdMatch:2481 _rdFindRows:2486 byPrefix:2491 rdFindRender:2535 rdFindFocus:2547 rdFindBlur:2557 rdFindKey:2563 _rdReveal:2571 rdFindPick:2576 rdExchPreview:2592 rdExchange:2607

**app-io.js** (2635 строк, 159 функций)  
_buildExportPayload:9 exportData:25 _isValidImportedChar:39 _importNum:50 craftClean:53 _sanitizeImportedChar:78 _sanitizeHpEntry:138 _normalizeImportedSpell:147 _isValidImportedSpell:158 _collectCharUserSpells:162 _ingestImportedUserSpells:180 _spellBaseById:226 _unpackSpell:234 _countUnresolvedSpells:256 _unresolvedNote:264 _importTooNew:269 _packSpell:278 _packCharForExport:289 _unpackCharSpells:296 _buildCharEnvelope:302 _buildCharsEnvelope:319 _charExportFileName:345 _downloadText:348 _shareableFile:359 shareOneCharacter:370 copyCharToClipboard:387 pasteCharFromClipboard:400 _extractCharsFromImport:418 _applyRestoreLibs:433 _isLibsOnlyBackup:451 _confirmLibsRestore:455 _applyFullRestore:466 _warnEditionMix:502 run:503 importData:518 importOneCharacter:587 _importOneCharText:604 _foreignKind:618 _importForeign:627 _importOneCharParsed:642 _consumeLaunchFiles:724 _importLaunchText:757 exportSpells:764 importSpells:773 exportSessionLog:846 _packStr:872 _packSlug:873 customWeaponsClean:877 packItemsClean:901 packSkillsClean:924 _packStatList:943 _packStrList:948 _packLevelInt:953 _packLevelTable:955 _packKnownTable:964 _packResMaxOk:973 _packTools:978 _packArmorList:987 _packWeaponList:988 packClassClean:989 packClassesClean:1084 _packFeet:1096 packRaceClean:1097 packRacesClean:1124 _packRaceToTables:1136 packItemFromInv:1161 packInjuryDie:1171 packInjuriesClean:1172 _packNameList:1190 _normalizePack:1200 _packsClean:1239 _packChars:1248 packsUsage:1250 _packSummary:1261 _packVersionCmp:1276 loadPacks:1284 savePacks:1301 importPackText:1319 _importPackParsed:1324 packCatalogClean:1359 packCatalogState:1373 _packCatalogGet:1378 loadPackCatalog:1385 installCatalogPack:1393 _packsSync:1404 packByCode:1415 _packLabelName:1421 _edWithPacks:1425 _edWithCustomClasses:1482 isCustomClass:1499 packClassFeaturesParse:1503 packClassFeaturesText:1517 packClassNameTaken:1523 charCustomClassSave:1531 charCustomClassDelete:1545 _edWithCustomRaces:1554 isCustomRace:1573 packRaceNameTaken:1577 charCustomRaceSave:1586 charCustomRaceDelete:1604 _packClassToTables:1617 packWeapons:1671 packItems:1694 _packSpellSuffix:1719 _packIdHash:1720 _packSpellsAll:1725 packSpells:1752 charCustomSkillRows:1760 setCustomSkill:1789 packProfNames:1801 _packStrList:1819 _packStatMap:1823 _packStrMap:1832 packBuildClean:1843 _packBuildsAll:1892 packBuilds:1911 packBuildById:1914 charBuildDraft:1920 packBuildPlanText:1957 packBuildPlanParse:1962 packAddBuild:1977 exportPack:1993 _b64urlFromBytes:2007 _bytesFromB64url:2012 _packStreamBytes:2018 packLinkEncode:2022 packLinkDecode:2028 packLinkUrl:2041 _consumeLaunchPack:2045 packEdit:2060 _packClassRenames:2086 _packRaceRenames:2097 _packRaceMoves:2108 _packClassMoves:2124 _packUpsert:2139 packAddEntry:2143 packName:2152 createPack:2156 deletePack:2169 packTargetFill:2188 charHomebrew:2201 extractCharHomebrew:2224 _charSubclassNames:2246 _charRenameSubclass:2254 _packWeaponFor:2259 _packItemFor:2262 _packItemSync:2267 _charPackUse:2285 _charPacksClean:2356 _charPacksStamp:2368 _charPackParts:2379 _mergePackParts:2390 _syncPackCopies:2410 _importCharPackParts:2481 _packFixClassNames:2575 _packFixRaceNames:2592 _charRenameRace:2606 _charRenameClass:2611 _packFixSubclassNames:2621

**app-log.js** (398 строк, 23 функций)  
now:32 fmtTime:34 safeData:45 push:66 schedulePersist:88 loadPrevious:104 newId:111 lineToText:117 jsonShort:122 appVersion:128 exportText:134 matchFilter:236 rowHtml:245 esc:257 renderAll:262 onNewEntry:274 openPanel:289 closePanel:298 copyAll:304 fallbackCopy:314 downloadAll:324 showPrevious:336 wirePanelButtons:350

**app-migrate.js** (1155 строк, 2 функций)  
migrateCharacter:6 _backfillHomebrewFlag:1147

**app-notes.js** (1570 строк, 80 функций)  
renderNotes:43 _renderNotesSubtabs:62 notesSwitchTab:84 _renderNotesMain:96 _findTab:114 _getSectionVariants:133 onGenderChange:144 _renderSectionsView:174 _renderVariantsPanel:229 _renderMdToolbar:254 _notesMetaText:287 notesToggleSection:292 notesToggleVariants:311 notesPickVariant:323 notesRegenerateAll:334 _notesHasBuildVariants:372 _ngRaceKey:381 _notesGenVariants:391 pick:398 join:399 many:400 list:408 notesGenerate:429 _notesSyncGenBtn:464 notesPickRandomVariant:469 _applyVariantToSection:482 _setSectionText:496 _mdToHtml:511 closeLists:523 _countStats:563 _bindSectionInputs:570 _updateStats:583 _notesHotkeys:592 notesMdInsert:607 wrap:616 linePrefix:623 notesTogglePreview:673 notesUpdateSection:692 _syncTakenFeatsLocation:707 _renderEntriesView:720 _renderEntryCard:775 atRefs:783 notesToggleEntryBody:829 notesPinDragStart:843 notesPinDragOver:853 notesPinDragLeave:862 notesPinDrop:867 notesPinDragEnd:877 _notesReorderPinned:886 notesSetTagFilter:914 notesJumpToNpc:920 notesOpenEntryModal:948 notesCloseEntryModal:983 _notesRenderModalTags:988 notesAddModalTag:1000 notesModalTagKeydown:1010 notesRemoveModalTag:1014 notesSaveEntryModal:1020 notesDeleteEntry:1068 notesTogglePin:1089 _notesLogJournal:1124 notesSearchInput:1150 notesSearchKeydown:1157 _hlText:1175 _renderSearchResults:1193 notesClearSearch:1272 notesToggleMenu:1283 _notesMenuClose:1298 notesMenuAction:1304 _notesCharName:1319 _notesTriggerDownload:1324 notesExportMd:1332 notesExportJson:1377 _notesSanitizeEntry:1389 _notesFileTooBig:1400 notesHandleImportJson:1408 _notesApplyImport:1429 notesHandleImportMd:1469 notesPrint:1505 _notesFlashSaved:1536

**app-party.js** (2444 строк, 175 функций)  
getMonsterTypeIcon:37 saveParty:59 saveBattle:64 getMonsterIcon:71 getFactionColor:72 getFactionLabel:77 getStatusColor:83 openPartyTab:89 renderMyChar:97 renderAllies:131 _pentLabel:161 _pentOpen:201 _pentClose:221 _pentSave:226 _pentDelete:253 _pentStatus:262 _pentExport:267 _isValidPentry:274 _pentSafeIcon:279 _pentNormalize:284 _pentImport:307 openAddAllyModal:348 openEditAllyModal:349 closeAddAllyModal:350 saveAlly:351 deleteAlly:352 setAllyStatus:353 exportAllies:354 importAllies:355 openAddNPCModal:357 openEditNPCModal:358 closeAddNPCModal:359 saveNPC:360 deleteNPC:361 setNPCStatus:362 exportNPCs:363 importNPCs:364 openAddMonsterModal:366 openEditMonsterModal:367 closeAddMonsterModal:368 saveMonster:369 deleteMonster:370 setMonsterStatus:371 exportMonsters:372 importMonsters:373 _monSigned:380 _monFormFill:381 _monFormStat:397 monsterFormRefresh:398 toggleMonsterSave:414 monsterAddAttackRow:415 _monFormRead:427 _monFormApply:441 monsterSaveBonus:452 monsterStatBlockHtml:457 monsterRoll:483 monsterAttackRoll:487 _monCatalog:498 _monCatalogIndex:504 _monCatalogPut:510 deleteCatalogMonster:520 addMonsterFromCatalog:532 _npcAttColor:552 renderNPCs:558 renderMonsters:599 _openSrdMonsterPickerLazy:654 openSrdMonsterPicker:664 openSrdMonsterPickerForBattle:666 _openSrdMonsterPickerCore:671 closeSrdMonsterPicker:713 setSrdMonsterSearch:718 setSrdMonsterCr:719 setSrdMonsterEdition:720 renderSrdMonsterPicker:722 addMonsterFromSRD:791 openSrdNpcPicker:832 _openSrdNpcPickerCore:841 closeSrdNpcPicker:862 setSrdNpcSearch:864 setSrdNpcAtt:865 renderSrdNpcPicker:867 addNpcFromSRD:898 openBattleTab:928 buildBattleSetupList:941 setBattleSearch:961 toggleBattleSection:962 renderBattleSetup:967 battleEncounterInput:1015 renderBattleDifficulty:1035 toggleBattleCheck:1060 battleDragStart:1065 battleDragOver:1066 battleDrop:1067 battleDragEnd:1075 rollInitiativeValue:1080 sortParticipantsByInitiative:1085 _findPartyMonster:1092 _participantCombatMeta:1102 _makeBattleParticipant:1128 _battleParticipantHP:1141 _addSrdMonsterToBattle:1152 _addCatalogMonsterToBattle:1183 craftFindCreature:1209 craftEncounterToBattle:1229 load:1230 _participantStatBlock:1265 startBattle:1273 getParticipantDesc:1295 showTrackerInfo:1318 getSelfStatusFromHP:1362 syncSelfBattleStatus:1379 renderBattleTracker:1389 renderBattleCastPanels:1482 _battleCondList:1524 _battleCondSet:1532 _battleCondMeta:1537 _battleCondDots:1540 openBattleCondPicker:1554 closeBattleCondPicker:1559 _renderBattleCondPicker:1564 toggleBattleCondition:1611 adjustBattleExhaustion:1626 adjustBattleHP:1645 setBattleHP:1659 setBattleHPMax:1690 setBattleInitiative:1701 rerollInitiative:1713 battleRollD20:1725 removeBattleParticipant:1730 setBattleStatus:1748 _battleStatusFromHp:1758 _battleSyncHpStatus:1768 offerCastDamageToBattle:1779 _castDamageTargets:1796 _castDamageAmount:1802 _renderCastDamageModal:1808 setCastDamageHalf:1871 toggleCastDamageTarget:1879 _castDamageHit:1889 applyCastDamageToTarget:1902 applyCastDamageTargets:1912 closeCastDamageModal:1922 _castHealTargets:1931 offerCastHealToBattle:1937 _renderCastHealModal:1945 toggleCastHealTarget:1990 applyCastHealTargets:1997 closeCastHealModal:2019 _castDebuffTargets:2040 offerCastDebuffToBattle:2046 _renderCastDebuffModal:2062 toggleCastDebuffTarget:2118 pickCastDebuffTarget:2128 applyCastDebuffTargets:2137 closeCastDebuffModal:2165 _battleDebuffChips:2174 removeBattleDebuff:2191 removeBattleDebuffsForSpell:2204 clearAllBattleDebuffs:2219 _logTurn:2224 _battleNewRound:2231 nextTurn:2239 _battleEconomyRow:2255 toggleBattleEconomy:2267 resetBattleEconomy:2273 prevTurn:2277 tickCastEffectsRound:2288 endBattle:2316 _dmRefEsc:2390 _dmRefGroup:2394 renderDmRef:2405 t:2409 openDmRef:2425 closeDmRef:2431 switchDmRef:2435

**app-pdf.js** (1052 строк, 33 функций)  
_pdfEnsureFont:8 _pdfNewDoc:19 _hexToRgb:28 _pdfImgToDataUrl:36 _pdfLoadSchoolIcons:61 _pdfDecoBorder:77 _pdfSafeName:111 _pdfFormatMod:115 _pdfRule:118 _pdfSection:126 _pdfNeed:137 _pdfMultiline:147 _pdfFooter:165 _pdfStatsAndCombat:264 _pdfSaves:358 _pdfSkills:386 _pdfOrigin2024:428 _pdfAttacks:458 _pdfSpells:495 _pdfInventory:593 _pdfNotes:648 _scLineH:750 _scColor:752 _spellCardList:758 _spellCardBody:771 _spellCardFit:779 _scClip:793 _scWhiteIcon:799 _scCutMarks:821 _scGeom:836 _scDiamond:878 _scDrawCard:883 _spellCardFaces:972

**app-proficiencies.js** (661 строк, 21 функций)  
profSourceLabel:19 getLanguageChoiceSlots:30 renderLanguages:71 addChoiceLanguage:157 addCustomLanguage:175 removeCustomLanguage:202 getToolChoiceSlots:227 _packProfOptgroup:296 buildToolOptionsHtml:305 renderTools:326 addChoiceTool:398 addCustomTool:415 removeCustomTool:442 renderArmorProf:461 renderWeaponProf:510 addCustomArmorType:573 removeCustomArmorType:589 addCustomWeaponType:601 removeCustomWeaponType:616 addCustomSpecificWeapon:627 removeCustomSpecificWeapon:648

**app-progress.js** (985 строк, 61 функций)  
_pgArg:19 _pgClassList:24 _pgDisc:42 _pgStatic:54 _pgAttn:60 _pgFeat:65 _pgActRow:72 _pgHeadInner:77 _pgHead:90 _pgAboutRow:96 _pgProfRow:111 _pgAsiRow:129 _pgXpRow:152 _pgSlotRows:165 _pgAttention:206 _pgGrownLast:253 _pgClassRow:266 _pgClasses:310 _pgNext:326 _pgClassWord:384 _pgAvailableClasses:393 _pgActions:406 _pgBuild:424 openProgressTab:437 openProgress:447 pgTabActive:458 pgRefresh:465 pgSetSubclass:473 pgFocusSubclass:488 pgLevelUp:505 pgLevelDown:510 pgAfterLevelModal:516 pgAddClass:527 _pgOwnSubclasses:552 pgEditSubclass:562 _subclassRecord:566 _subclassUnlock:571 _subclassClasses:576 _subclassPicked:582 _subclassRepick:587 subclassFormClassChanged:596 subclassAddFeature:602 subclassRemoveFeature:621 openSubclassForm:626 closeSubclassForm:653 _subclassFormDone:658 submitSubclassForm:666 deleteSubclassForm:708 openFeatureInfo:729 _fiRuleNotes:773 _mlTotal:811 _mlMissing:816 openMcLayout:822 mlSetClass:834 mlLevel:842 mlSetSub:851 mlAdd:856 mlRemove:862 _mlRender:868 _mlPruneAsi:933 mlApply:944

**app-settings.js** (1536 строк, 124 функций)  
_getTheme:8 _isEffectiveLight:15 _resolveTheme:22 _applyTheme:27 setTheme:42 _syncThemeButtons:48 _getAccent:59 _hasAccent:67 _applyAccent:70 setAccent:79 _syncAccentButtons:93 _getAutoAccent:124 _accentForClass:136 _applyClassAccent:139 _refreshAccent:142 setAutoAccent:150 _syncAutoAccentToggle:155 getEdition:171 setEdition:179 _syncEditionButtons:188 _wakeLockSupported:201 _getWakeLockOn:202 _applyWakeLock:206 setWakeLock:221 _syncWakeLockButtons:226 _getHeaderAutohideOn:236 setHeaderAutohide:239 _syncHeaderAutohideButtons:244 _getTrackXpOn:252 _applyTrackXp:255 setTrackXp:258 _syncTrackXpButtons:263 _getAttackDamageOn:284 setAttackDamage:287 _syncAttackDamageButtons:291 isEditionSplit:300 setEditionSplit:303 _syncEditionSplitButtons:308 openBooksScreen:318 _bookRowHtml:322 _renderBooksScreen:332 setBookOn:364 setBooksPreset:370 _afterBooksChange:379 _syncBooksSummary:383 hbSetTab:399 hbCatalogLoad:404 hbCatalogInstall:412 _hbCatalogHtml:419 openHomebrewScreen:443 _hbCurrentChar:449 _renderHomebrewScreen:452 _hbSkillFormHtml:520 hbSkillToggle:541 hbSkillSave:547 hbSkillDelete:566 _hbClassSources:586 _hbClassFormHtml:596 hbClassOpen:656 hbClassClose:663 hbClassPick:667 _hbClassRead:674 _hbClassAfterSave:697 hbClassSave:703 hbClassDelete:737 _hbRaceSources:750 _hbRaceFormHtml:760 hbRaceOpen:820 hbRaceClose:828 hbRacePick:832 _hbRaceRead:839 _hbRaceAfterSave:866 hbRaceSave:874 hbRaceDelete:907 _hbBuildFormHtml:919 hbBuildOpen:943 hbBuildClose:953 hbBuildSave:957 hbToggleNew:985 hbCreatePack:991 hbSetPackOn:1000 hbDeletePack:1004 hbPackLink:1010 hbImportPack:1039 hbImportPackFile:1043 hbExtract:1051 _getStoredDensity:1073 _getDefaultDensity:1081 _getDensity:1088 _applyDensity:1091 setDensity:1095 _syncDensityButtons:1101 _onViewportDensityChange:1109 _getFontScale:1127 _applyFontScale:1134 setFontScale:1145 _syncFontScaleUi:1156 _getGlassAlpha:1171 _getGlassBlur:1178 _applyGlassAlpha:1185 _applyGlassBlur:1186 setGlassAlpha:1187 setGlassBlur:1197 _syncGlassUi:1206 _getSpaceMode:1255 _applySpaceBg:1262 _isGot:1282 setGot:1283 _syncGotButtons:1291 _applyGotBg:1310 rnd:1326 setSpaceMode:1346 _syncSpaceButtons:1352 _spaceOnScroll:1371 _applyDymkaIcons:1399 _initAppLinks:1412 openSupportLink:1444 _isStandalone:1456 _isIos:1462 _installMode:1466 _syncInstallUi:1471 installApp:1484 openSettingsModal:1508 closeSettingsModal:1523

**app-sheet2.js** (781 строк, 39 функций)  
esc:14 fm:19 abName:20 listText:21 ensureNodes:29 render:79 build:111 acHtml:269 acRender:293 hpBlock:301 restBlock:337 atkRow:345 weaponsBlock:356 diceBlock:368 slotsBlock:378 railSlots:395 condBlock:401 buildBattle:407 buildRail:411 railParse:419 railD20:420 railDice:421 railRolls:445 railSync:460 railSet:484 railConds:524 railRest:529 buildPersona:536 buildSpellHead:547 classFeatures:561 classResources:610 rollsHtml:645 rollView:653 closePop:670 outside:678 onKey:679 openPop:680 poolFormula:732 schedule:766

**app-spells.js** (2452 строк, 120 функций)  
toggleSpellStatRow:9 toggleEmptySlotLevels:20 renderSpellSlots:27 rdSlotStripToggle:108 rdSlotMax:112 renderRdSlotStrip:130 togglePactSlot:165 adjustPactSlots:176 syncSpellSlotsFromClass:188 updateSpellSlots:197 toggleSpellSlot:208 adjustSpellSlots:219 restoreAllSlots:230 setSpellVersion:241 _syncSpellVersionLock:252 setSpellClass:261 _charIsThirdCaster:270 _charSpellClassKey:276 _charMaxCastableLevel:287 _defaultSpellVersion:295 toggleSpellOnlyAdded:301 _renderSpellOnlyAdded:305 _spellPrepRoom:317 _spellPrepPending:323 _renderSpellPrepAll:329 prepareAllSpells:336 openSpellSearch:354 markCharOwnClassFilter:380 closeSpellSearch:409 _featPickCtx:420 featAddFixedSpells:435 openFeatSpellPicker:461 _featPickProgressText:480 _renderFeatPickBar:486 featPickSetClass:507 _featPickCandidates:515 _renderFeatPickList:525 addFeatSpell:556 removeFeatSpell:577 _parseSpellClassList:601 _syncNewSpellClassChips:605 toggleNewSpellClass:612 _fillNewSpellDamageTypes:637 _toggleHidden:644 updateNewSpellMechFields:652 _hbFormulaCheck:667 _collectHbEffect:676 _spellIdArg:714 _findHomebrewSpell:720 openAddSpellForm:728 _syncCustomSpellAcrossChars:810 _purgeCustomSpellFromChars:828 deleteCustomSpell:847 _deleteCustomSpellConfirmed:856 closeAddSpellForm:870 submitNewSpell:874 renderSpellSearch:976 spellCompRu:1068 _thirdCasterSchools:1077 _thirdCasterSchoolWarn:1094 _spellAddIsPrep:1104 addSpell:1112 removeSpell:1151 toggleSpellCard:1166 renderMySpells:1171 _spellActiveBadgeText:1319 _spellActiveBadgeHtml:1323 updateSpellActiveBadges:1326 _prepEntries:1349 _spellPrepEntry:1367 _prepLimit:1372 calcMaxPrepared:1388 _known2014:1395 calcMaxKnownSpells:1411 _knownSpellCount:1417 calcMaxCantrips:1427 isPrepClass:1453 _subclassSpellNames:1459 syncSubclassSpells:1494 spellNeedsPrep:1536 _preparedCount:1552 openSpellCardsMenu:1560 isSpellPrepared:1575 toggleSpellPrepared:1585 renderPrepCounter:1611 _castableSlotOptions:1665 _wizardPick:1690 _spellMasteryFree:1693 _signatureResId:1698 _arcanumResId:1705 castSpell:1715 _castSpellWithSlot:1736 _finishCast:1784 applyCastEffects:1834 _applyCastForm:1871 openCastVariantChooser:1884 pickCastVariant:1923 closeCastVariantChooser:1933 _applyCastSummon:1946 _nextCastInstanceId:1980 _replaceCastInstance:1988 _ensureCastInstance:2018 _applyCastDamage:2038 _rollCastDamage:2065 _startCastRepeat:2135 castRepeatDamage:2149 _applyCastDebuff:2174 castSpellAttackMod:2215 castStatMod:2223 _agonizingBonus:2245 _applyCastHeal:2264 _castHealApply:2288 _applyCastTempHp:2294 applyCastTempHp:2311 _applyCastHpMaxBonus:2325 openCastChooser:2345 closeCastChooser:2366 canCastAsRitual:2379 castRitual:2401 cancelRitual:2440

**app-sync.js** (1049 строк, 75 функций)  
_getSyncNotice:34 _getSyncCopy:35 setSyncNotice:36 setSyncCopy:37 _syncPrefButtons:38 _syncConflictText:45 _syncLog:54 _syncEnabled:58 _syncRedirectUri:62 _syncDevice:66 _syncGetAuth:73 _syncSetAuth:80 _syncTokenValid:87 _syncSignedIn:92 _syncServerCall:97 _syncEnsureAuth:115 same:120 done:135 _syncRandom:140 syncSignIn:146 _syncGoGoogle:161 go:177 syncSignOut:192 syncTurnOff:200 _syncConsumeHash:227 _syncSignedUp:271 _driveFetch:291 _driveList:313 _driveFind:320 _driveRead:324 _syncCheckDoc:333 _driveWrite:345 _syncLoadState:362 _syncSaveState:370 _syncRebase:376 pass:379 syncTombstone:394 _syncExpired:402 syncSchedule:408 _syncFilesMark:415 _syncPoll:421 idle:422 _syncUserSpells:438 _syncHashes:443 _syncKeepLive:453 _syncNameDupes:473 _syncAskDupes:480 _syncDestructive:491 lost:492 _syncApply:500 _syncFixChar:543 _syncMergeExtra:548 _syncParts:562 _syncPackKey:565 _syncPackMeta:568 _syncPackEntries:570 _syncPackOverlay:584 _syncPackPart:602 _syncPacks:614 _syncRun:657 syncNow:734 syncOverwrite:792 _syncStable:802 _syncHashStr:810 syncHashChar:819 _syncClone:821 _syncUnpackChar:823 _syncPackChar:829 _syncMergeList:837 syncMerge:872 sameChar:893 sameSpell:894 _syncBtn:987 _syncTimeLabel:996 renderSyncRow:1003

**app-ui.js** (1586 строк, 98 функций)  
injectSkeletons:12 firstLoadSkeleton:28 highlightMatch:39 renderDeityDatalist:58 openAvatarModal:81 closeAvatarModal:100 handleAvatarFile:103 applyAvatarFromUrl:129 applyAvatar:138 removeAvatar:155 prefersReducedMotion:175 animateCountUp:181 tick:189 _reportError:212 swProgressToast:243 swProgressToastRemove:256 swInstallFailed:260 swWatchFirstInstall:273 swRegister:305 swTelegramBlock:340 swSupportBlock:351 showUpdateModal:363 later:391 onKey:398 checkWhatsNew:408 showWhatsNewModal:420 toggleAccordion:459 initCharResources:479 getResourceMax:488 getCharResourceDefs:521 currentDieSize:551 crRow:563 crRestoreLabel:576 crResourceRow:592 crRecoveryHint:662 crResName:667 crFlexActs:676 _crFlexContext:695 _crFlexDone:705 flexSlotToPoints:712 flexPointsToSlot:726 crPointRecoveryAmount:745 crPointRecoveryActs:750 recoverPointsByResource:756 crPortentRolls:776 crPortentMeta:780 crPortentActs:786 _crPortentContext:792 crRollPortent:802 usePortent:809 crSlotRecoveryBudget:824 crSlotRecoveryActs:828 recoverSlotByResource:843 crFightingStyleName:869 crPassiveNotes:877 rollSneakAttack:884 rollResourceDie:908 crManeuverRows:927 crRowsHtml:946 crSetRows:983 renderClassResources:998 spendResource:1013 resourceEffectOn:1034 resourceEffectOff:1042 resetResource:1049 toggleResourcePip:1059 resourceRollOnSpend:1084 resetResourcesByRest:1097 getJournal:1147 addJournalEntry:1152 filterJournal:1174 renderJournal:1181 deleteJournalEntry:1217 openAddJournalEntry:1226 closeAddJournalEntry:1231 saveJournalEntry:1234 getCompanions:1254 renderCompanions:1259 companionHP:1304 buildFamiliarFormOptions:1317 onCompanionTypeChange:1329 applyFamiliarForm:1337 openAddCompanionModal:1349 summonFamiliar:1366 openPrefilledCompanionModal:1376 openEditCompanionModal:1387 closeAddCompanionModal:1407 saveCompanion:1410 deleteCompanion:1435 switchProfilesTab:1451 clipChangelogText:1466 expandChangelogItem:1477 clCleanText:1489 renderChangelog:1495 openItemRef:1543 closeItemRef:1549 switchItemRef:1554 _syncHeaderHeight:1572

**app-wiki.js** (862 строк, 72 функций)  
_wikiPlural:33 _wikiLoreCount:37 wikiRegister:64 wikiCrumbs:71 _wikiCrumbGo:95 _wikiFromCreator:98 wikiExit:101 _wikiRecentGet:106 wikiRecentPush:110 _wikiRecentOpen:115 wikiEdition:123 wikiEdData:130 setWikiEdition:132 openWiki:137 _wikiNorm:147 _wikiHelpTabs:150 _wikiHelpHits:164 wikiUpdateHelpLink:185 openWikiLore:205 _wikiRow:207 _wikiGo:216 wikiJump:217 _wikiHubItems:222 renderWiki:231 _wikiClassNames:330 _wikiClassSource:339 _wikiProfList:345 _wikiToolsText:354 openWikiClasses:361 openWikiClass:367 wikiClassBack:377 setWikiClassEdition:381 _wikiCRow:389 _wikiCGo:397 _wikiFact:399 _wikiFeatureRows:406 renderWikiClass:417 _wikiSrcLabel:520 _wikiLoreList:525 _wikiFeatByName:536 _wikiLoreEnsure:543 _wikiLoreOpen:549 openWikiRaces:560 openWikiBackgrounds:561 openWikiFeats:562 wikiLoreBack:564 setWikiLoreEdition:568 _wikiLRow:576 _wikiLGo:584 _wikiStatsText:586 _wikiPara:591 _wikiRaceSource:600 _wikiMeters:604 _wikiRacePage:609 _wikiBgPage:632 _wikiFeatPage:652 renderWikiLore:663 _wikiLoreSearch:703 _wikiCondName:721 _wikiParaBr:724 _wikiCondPage:734 _wikiGlossMap:741 add:743 _wikiGlossPage:756 _wikiAbilPage:762 _wikiOptDict:771 _wikiOptGroup:784 _wikiOptReq:789 _wikiOptPage:799 wikiOpenGloss:811 wikiOpenMyClass:819 _wikiGlossSearch:827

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

**version.js** (227 строк)  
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

**changelog-data.js** (5105 строк)  
APP_CHANGELOG_OLD:5 APP_CHANGELOG:5104

**import-data.js** (505 строк)  
IMPORT_SPELLS:9 IMPORT_CLASSES:435 IMPORT_SUBCLASSES:438 IMPORT_RACES:467 IMPORT_BACKGROUNDS:477 IMPORT_WEAPONS:486 IMPORT_ARMOR:490 IMPORT_GEAR:492 IMPORT_LANGS:497 IMPORT_TOOLS:499 IMPORT_DMG:504

**crafting-data.js** (243 строк)  
CRAFT_SECT:6 CRAFT_SDESC:7 CRAFT_QN:8 CRAFT_RINGN:9 CRAFT_DIFFN:10 CRAFT_ING:15 CRAFT_POT:30 CRAFT_KNOWN0:101 CRAFT_BOOKM:104 CRAFT_BOOKP:108 CRAFT_TOOL:110 CRAFT_LAYOUT:113 CRAFT_HARDB:118 CRAFT_HZ0:131 CRAFT_HZN:132 CRAFT_HZ:133 CRAFT_POTS:142 CRAFT_FRESH:145 CRAFT_SALT_DAYS:146 CRAFT_IDENT_DC:149 CRAFT_INVIS:151 CRAFT_EFF24:154 CRAFT_EFF:158 CRAFT_START:168 CRAFT_TER:173 CRAFT_AB:215 CRAFT_DZ:216 CRAFT_DZI:217 CRAFT_XP:218 CRAFT_MED:219 CRAFT_ATT:220 CRAFT_FROM:223 CRAFT_GIFT:229 CRAFT_MARKET:232 CRAFT_HAGGLE:242

**crafting-rules.js** (871 строк)  
CRAFT_NR:7 CRAFT_DIRS:8 CRAFT_MOV:9 CRAFT_TIERS:11 CRAFT_CORR:13 CRAFT_G:20 CRAFT_ACTS:147 CRAFT_PZ:202 CRAFT_AV:231 CRAFT_REF:527 CRAFT_PACE:636

