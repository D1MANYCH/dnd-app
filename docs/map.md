# Карта кода

Сгенерировано `node tools/gen-map.js` — руками не править, перегенерировать после
крупных правок `style.css`, `index.html` или добавления функций.

Как пользоваться: найти нужный диапазон здесь → `Read` с `offset`/`limit` по нему,
вместо чтения файла целиком или разведочных grep. Сам этот файл тоже читается
диапазонами — оглавление ниже указывает строки внутри map.md.

## Оглавление

| Раздел / файл | Строки в map.md |
|---|---|
| style.css — секции | 66–179 |
| index.html — блоки верхнего уровня (`#id:строки`) | 180–218 |
| Функции по файлам (`имя:строка`) | 219–328 |
|   rules.js | 221–223 |
|   app-asi.js | 224–226 |
|   app-backup.js | 227–229 |
|   app-builds.js | 230–232 |
|   app-cast-effects.js | 233–235 |
|   app-combat.js | 236–238 |
|   app-conditions.js | 239–241 |
|   app-core.js | 242–244 |
|   app-craft-env.js | 245–247 |
|   app-craft.js | 248–250 |
|   app-creator.js | 251–253 |
|   app-desktop.js | 254–256 |
|   app-dice.js | 257–259 |
|   app-help.js | 260–262 |
|   app-home.js | 263–265 |
|   app-hp.js | 266–268 |
|   app-inventory.js | 269–271 |
|   app-io.js | 272–274 |
|   app-log.js | 275–277 |
|   app-migrate.js | 278–280 |
|   app-notes.js | 281–283 |
|   app-party.js | 284–286 |
|   app-pdf.js | 287–289 |
|   app-proficiencies.js | 290–292 |
|   app-progress.js | 293–295 |
|   app-settings.js | 296–298 |
|   app-sheet2.js | 299–301 |
|   app-spells.js | 302–304 |
|   app-sync.js | 305–307 |
|   app-ui.js | 308–310 |
|   app-wiki.js | 311–313 |
|   app-wildshape.js | 314–316 |
|   bg-space.js | 317–319 |
|   dice-arena-bg.js | 320–322 |
|   history-stack.js | 323–325 |
|   icons.js | 326–328 |
| Данные — константы верхнего уровня (`имя:строка`) | 329–360 |
|   version.js | 331–333 |
|   data.js | 334–336 |
|   spells.js | 337–339 |
|   spell-effects.js | 340–342 |
|   start-equip-2014.js | 343–345 |
|   class-choices.js | 346–348 |
|   subclass-choices-data.js | 349–351 |
|   changelog-data.js | 352–354 |
|   crafting-data.js | 355–357 |
|   crafting-rules.js | 358–360 |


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
| 13683–15425 | STYLE-8M-4: ОКНА-ЭКРАНЫ, ДОЗАХОД II — «История здоровья», |
| 15426–15671 | ГОТ-1: оформление «Готика» (проба) — всё под :root[data-got] (ключ dnd_got, атрибут data-got на <html>). |
| 15672–15874 | ГОТ-2: выбор персонажа — колода карт. Гравюры классов (assets/got/cls) |
| 15875–15950 | ГОТ-3: значки — гравюры (assets/got/ico, маски белого штриха). |
| 15951–16044 | ГОТ-4: комнаты разделов |
| 16045–16164 | ГОТ-6: хром и окна |
| 16165–16231 | ГОТ-8: правки хрома по арт-критику ГОТ-7 |
| 16232–16379 | ГОТ-9: свои картинки 16:9 для ПК (главная и комнаты, обе темы) |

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
#cr-body:3004-3013 #app-log-panel:3014-3033 #app-log-list:3034-3241 #notes-entry-modal:3242-3290  

## Функции по файлам (`имя:строка`)

**rules.js** (2184 строк, 153 функций)  
getProficiencyBonus:8 getMod:15 formatMod:16 calculateMaxHP:19 _hpClassEntries:28 rulesMaxHPBase:42 rulesHasClass:57 rulesHitDicePool:62 _hdSizesDesc:70 rulesHitDiceSpentBy:76 rulesHitDiceLabel:100 rulesPickHitDice:110 rulesClampHitDice:122 rulesRitualMinutes:134 rulesHitDieHeal:141 rulesSpendHitDice:147 charClassLevel:173 charHasClass:183 charClassLevelOr:193 charAsiSlots:202 charEpicSlots:217 charSubclassPending:235 charXpNext:248 rulesJackOfAllTrades:259 charClassSubclass:264 rulesHasFeat:273 rulesHasFightingStyle:278 rulesHasDraconicResilience:290 rulesHasDazzlingFootwork:295 rulesRemarkableAthlete:300 rulesUntrainedCheckBonus:306 rulesHasExpertise:313 getInitiativeMod:327 rulesAuraOfProtection:347 rulesClassSaveProf:357 rulesAttuneLimit:365 rulesSoulOfArtifice:371 rulesSaveBonus:376 rulesDivineSmiteFormula:386 rulesDivineStrikeDice:395 rulesHealBonus:410 rulesSkillBonus:416 rulesOrderSkillBonus:424 _rulesCheckBonus:431 rulesCustomSkill:440 rulesCustomSkillBonus:445 rulesPassivePerception:454 rulesSpellStats:458 rulesClassNames:475 rulesClassSpellListKey:479 rulesClassUnarmored:484 rulesHasPactCaster:490 rulesClassRitualCaster:496 _spellStatMod:500 rulesSpellStatsByClass:508 rulesWeaponMods:526 rulesMartialArtsDie:554 rulesActiveEffects:564 rulesWeaponIsThrowable:572 rulesWeaponIsRanged:577 rulesEffectDamageBonus:587 rulesEffectResists:602 rulesOffhandDamageMod:608 armorPenalties:617 rulesItemArmor:632 rulesArmorItem:644 rulesItemEffectActive:663 rulesItemEffects:668 rulesStat:708 rulesStatMod:716 _injuryEffectClean:723 injuriesClean:738 rulesInjuries:754 rulesInjuryEffects:756 _rulesItemAcInto:768 rulesAC:774 rulesACParts:954 charCasterLevel:984 classSpellSlotRow:1028 getMulticlassSpellSlots:1041 rulesApplyFeatureStats:1082 rulesRestoreLevelFields:1099 rulesApplySpellSlots:1118 resolvePactSlots:1142 restoreItemCharges:1152 rulesHitDieSides:1169 rulesShortRest:1175 rulesLongRestBlockReason:1210 rulesLongRest:1223 rulesExhaustionLevel:1295 rulesEffectiveHpMax:1301 _dsReset:1308 _dsCount:1309 _dsFill:1310 _condAdd:1311 _condRemove:1312 rulesIsDead:1314 rulesInjuryHpDead:1319 rulesIsStable:1323 rulesRegainFromZero:1328 rulesSetHp:1334 rulesDamageAfterDefenses:1346 rulesApplyDamage:1358 rulesDeathSaveBlockReason:1395 rulesDeathSave:1402 rulesConditionRollMods:1422 rulesSpeedBonus:1456 rulesEffectiveSpeed:1469 rulesArmorStealthDisadv:1496 rulesFeatPrereqMissing:1505 rulesFeatStatChoice:1532 rulesFeatStatOptions:1540 rulesFeatSlotCount:1553 rulesFeatSpellFits:1558 rulesFeatSpellCandidates:1569 rulesFeatSpellLabel:1573 rulesFeatSpellProgress:1578 rulesFeatClassOptions:1603 rulesFeatFreeResId:1616 rulesResetFeatFree:1619 concSaveParams:1630 rulesCrToXp:1673 rulesCrToProf:1679 rulesCrValue:1686 rulesWildShapeLimits:1697 rulesPolymorphLimits:1721 rulesCombatWildShapeHeal:1726 rulesBeastAllowed:1731 rulesFormStart:1738 rulesFormOwnHp:1752 rulesFormDamage:1757 rulesFormHeal:1772 rulesEncounterMultiplier:1779 rulesEncounterDifficulty:1788 rulesClassLangChoice:1814 getCharClassPairs:1819 charEditionMismatch:1833 findLangInCatalog:1841 ensureLanguagesArray:1853 recalcLanguagesFromSources:1869 add:1874 findToolInCatalog:1921 ensureToolsArray:1933 getBackgroundDef:1954 validateBgStatChoice:1990 parseBackgroundToolEntry:2010 recalcToolsFromSources:2025 add:2030 ensureArmorWeaponFields:2095 recalcArmorWeaponFromSources:2108 addArmor:2114 addWeapon:2115 addSpec:2164

**app-asi.js** (926 строк, 42 функций)  
asiMarkUsed:18 openASIModalForLevel:29 openExtraFeatModal:36 openASIModal:47 closeASIModal:104 buildASIStatGrid:116 getASIMode:137 toggleASIStat:142 updateASIPreview:173 getFeatDef:244 _featPickerList:262 buildFeatList:277 filterFeatList:312 _asiFeatPreview:329 _asiFeatBlocked:353 _featStatPickHtml:366 _asiFeatReady:379 selectFeatStat:383 selectFeat:388 _asiShowStatModes:402 _statGain:413 applyASI:419 renderTakenFeats:581 removeFeat:641 featSkillPick:671 _agBonus:705 _agPbSpent:716 _agBase:722 _agReady:730 _agInit:735 agSetMode:752 agOwn:758 agPb:770 _agSwap:780 agStd:787 agPick:793 agRoll:799 _agCtl:812 owner:826 _agRender:841 agApply:901 _agCommit:909

**app-backup.js** (225 строк, 10 функций)  
_backupLog:28 _backupOpenDb:32 listBackupSnapshots:48 createBackupSnapshot:68 initAutoBackup:111 restoreBackupSnapshot:127 createBackupNow:158 _backupFmtDate:171 toggleBackupPanel:177 renderBackupList:189

**app-builds.js** (1746 строк, 48 функций)  
_withBuilds:7 openBuildPicker:17 setBuildEdition:45 bpRoleLabel:53 renderBuildPicker:61 openBuildBadgeMenu:139 unlinkBuild:145 _setCharBuildId:155 _stemSet:171 _matchByStems:177 _weaponMatchNames:185 _findWeapon:188 _findArmorPreset:213 placeStartingItem:230 confirmApplyBuild:356 applyBuild:366 _applyBuildCore:389 _pick:893 _finishBuildSheet:998 _glossNorm:1018 _reEscape:1019 _glossEd:1020 _glossBuild:1021 ingest:1023 _glossIndex:1045 glossarizeHtml:1053 _glossPopoverEl:1067 hideGlossPopover:1079 showGlossPopover:1084 _glossBindOnce:1106 openBuildGuide:1137 gx:1160 _list:1161 getBuildLevelRec:1226 getBuildRecChoiceOption:1235 getBuildRecChoiceIds:1243 getBuildRecFeat:1248 getBuildRecAsi:1258 getBuildRecSubclass:1265 parseAsiFromHeadline:1273 _buildFeatNameMap:1287 parseFeatFromHeadline:1329 parseSpellsFromHeadline:1346 getBuildRecSpellObjs:1592 openBuildPlan:1612 _cpSubclassOf:1665 _cpClassSwitch:1676 openClassPlan:1691

**app-cast-effects.js** (352 строк, 16 функций)  
_revertCastInstanceBody:11 removeCastEffectsForSpell:31 clearAllCastEffects:76 expireCastEffectsByUnits:97 setConcentration:115 openConcDetails:149 closeConcDetails:175 endConcentration:183 updateConcentrationDisplay:196 _aefRemainingLabel:236 _aefRowHtml:251 renderActiveEffectsFab:265 toggleActiveEffectsPanel:285 _aefBindOutside:304 advanceActiveEffects:324 removeActiveEffect:336

**app-combat.js** (2702 строк, 152 функций)  
showRollModePopup:10 rollHintText:39 rollD20WithMode:52 formatRollMode:67 formatRollModeLabel:82 showDualDice:89 formatDiceInfoStr:107 rollSavingThrow:120 rollAbilityCheck:134 rollInitiative:148 rollSkillCheck:159 autoSelectProficiencies:173 toggleExpertise:212 renderCustomSkills:233 _customSkillAt:236 toggleCustomSkill:240 rollCustomSkill:249 updateClassFeatures:258 calculateAC:272 toggleInspiration:294 updateStatusCounter:307 updateStatusBar:320 updateInspirationLabels:359 adjustCoin:371 _coinOf:384 renderCoinMob:388 openCoinSheet:398 setCoinFromSheet:408 updateCoinTotal:413 openCoinExchange:425 closeCoinExchange:430 previewExchange:434 coinExchangeCalc:462 confirmExchange:467 featHpPerLevel:490 featHpFlat:499 recalculateHP:508 setCharField:573 onClassPick:585 onSubclassPick:593 onRacePick:599 onBackgroundPick:603 subclassOpen:609 _dropForeignSubclass:615 _saveProf:622 updateChar:624 toggleProficiency:673 calcStats:696 setSpellStat:728 calcSpellStats:739 _toggleNonCasterCards:794 showSpellCasterCards:805 onRaceChange:813 openMobSheet:923 closeMobSheet:930 mobSheetActs:932 _packRaceOptions:940 _speciesEffective:953 _speciesChoiceOptions:968 toggleSpeciesChoice:975 syncSpeciesSpells:989 rollRandomName:1035 pick:1042 build:1043 _raceSkillAllowance:1058 _raceFlexCount:1068 _raceFlexFits:1074 _raceFlexApply:1081 _setExtrasHtml:1091 panelNode:1101 renderRaceExtras:1102 toggleHalfElfStat:1272 toggleRaceFlexStat:1296 setRaceVariableTrait:1324 _raceSkillSet:1340 _pickHide:1354 _pickExpandBtn:1358 pickExpand:1361 raceLangGoto:1368 toggleRaceSkill:1376 _classSkillList:1404 _skillsFromOtherSources:1417 _skillsByName:1427 _pickCustomSkills:1434 _skillNameBySi:1438 _skillHas:1444 _skillTakenElsewhere:1454 _classSkillHeld:1469 _classSkillSync:1475 renderClassSkills:1506 toggleClassSkill:1552 openRaceFeatModal:1579 removeRaceFeat:1599 _cwEditionBusy:1633 setDraftEdition:1638 basicMissing:1649 lockBasicInfo:1669 unlockBasicInfo:1688 isSheetLocked:1716 settleSheetLock:1722 sheetLockGuard:1726 applySheetLockUI:1732 _creationTodo:1747 add:1751 src:1752 sheetTodo:1857 scheduleCreationTodo:1862 creationTodoGo:1871 _creationUiReset:1880 _isMobSheet:1881 openAcSheet:1882 onBackgroundChange:1893 _bgSkillsOf:1935 _bgUncheckOld:1942 _bgCheckSkills:1950 backgroundFeatureHtml:1958 _bgStatShort:1991 _bgRevertStatChoice:1994 _bgAppliedStat:2005 _bgApplyStat:2010 setBgStatMode:2020 toggleBgStat:2032 _bgAfterStats:2053 _bgRevertFeatEffects:2064 syncOriginFeat:2089 toggleBgCustom:2125 _toggleBgCustom14:2160 toggleBgSkillPick:2203 _renderBgCustom14:2227 giveBackgroundEquipment:2264 renderBackgroundExtras:2309 _armorValue:2416 _armorSet:2420 _armorInvOptions:2434 onArmorPick:2447 onShieldPick:2461 onArmorChange:2479 onManualAC:2507 setManualAC:2516 _armorAutoValue:2524 restoreAutoAC:2535 onManualMaxHP:2545 calcCoinWeight:2566 getActiveConditionsForRender:2575 toggleConditionsPopup:2604 openConditionsPopup:2609 closeConditionsPopup:2625 renderConditionsPopup:2629 _renderCondActive:2639 addGroup:2676 row:2683 fxRow:2694

**app-conditions.js** (738 строк, 47 функций)  
renderResistances:9 addResistance:58 removeResistance:82 applyDamageResistance:91 conditionShortName:98 _condMatches:121 setConditionsSearch:126 toggleConditionsActiveOnly:127 _condSortSet:135 renderConditionsGrid:138 toggleConditionDesc:192 toggleEffectDesc:200 initConditions:207 getExhaustionLevel:239 adjustExhaustion:246 updateExhaustionDisplay:272 toggleCondition:293 updateConditionsCount:321 loadConditions:330 refreshSaveBonuses:340 _fxMatches:356 setEffectsSearch:361 setEffectsType:362 toggleEffectsActiveOnly:370 renderEffectsGrid:376 initEffects:460 toggleEffect:480 updateEffectsCount:512 loadEffects:521 injuryEffectLabel:530 _injuryTable:538 _injuryTables:540 _injuryTableBy:548 _injuryRowFor:552 _injuryFormHtml:556 renderInjuries:578 _injuriesChanged:609 injuryAdd:618 injuryAddFromTable:628 injuryRollTable:636 injuryAddPick:646 injuryFormTarget:652 injuryFormToggle:656 _injuryFormEffect:663 injuryFormSave:673 injuryRemove:718 injuryDay:727

**app-core.js** (1963 строк, 105 функций)  
$:8 fmtNum:10 getCurrentChar:15 openModal:17 _syncModalOpenFlag:26 closeModal:35 debounce:52 localDateStamp:75 migrateToMulticlass:86 syncClassFields:100 isMulticlass:108 getClassLabel:113 getClassLine:122 checkMulticlassPrereqs:132 check:135 autoFillItemWeight:179 setItemQty:196 _openFromLaunchParams:277 _craftPlural:289 renderCraftHub:290 openCraftScreen:307 _blockSaving:320 _unblockAfterRestore:335 _loadCharsSafe:345 _onStorageChange:360 _charOpenedMap:378 _markCharOpened:381 _charSeenAt:387 _stampCurrentCharUpdated:392 saveToLocal:407 initPersistentStorage:433 _formatStorageBytes:454 updateStorageStatus:462 currentScreenName:524 screenBack:530 _modalVisible:549 _closeOpenModals:552 headerBack:562 _rdScreenOpen:590 _rdWatchClose:595 initRdScreens:608 _screenMotionOk:656 _screenEnter:662 _purgeDraftChars:673 showScreen:686 updateHeaderTitle:797 syncDrawerHeader:851 switchTab:863 _rdSheetView:905 openDrawer:910 closeDrawer:922 showCharacterNav:934 hideCharacterNav:942 isInteractive:962 currentActiveTab:985 scrolledDown:1050 closeAction:1057 reset:1064 end:1097 createNewCharacter:1117 getClassColor:1140 getClassIcon:1156 gotArtStyle:1164 gotClassArtHtml:1167 getAbilityIcon:1174 getConditionIcon:1189 getConditionChipIcon:1213 getSpellClassIcon:1231 getSchoolSlug:1249 getSchoolIcon:1253 stripLeadingEmoji:1266 formatTimeAgo:1270 setCharSort:1284 setCharSearch:1291 duplicateCharacter:1295 exportOneCharacter:1307 toggleCharSelectMode:1319 _charSelectedList:1328 _updateCharSelectBar:1331 toggleCharSelected:1348 charSelectAll:1352 _charSelectEmptyToast:1357 exportSelectedCharacters:1360 duplicateSelectedCharacters:1367 deleteSelectedCharacters:1382 updateCharCounter:1400 onDragStart:1417 onDragOver:1418 onDrop:1419 renderCharacterList:1430 renderCharPlate:1529 deleteCharacter:1595 showConfirmModal:1609 safeSet:1663 safeSetChecked:1667 loadCharacter:1676 showToast:1800 showFieldError:1820 clearFieldError:1842 toastAddAction:1852 emptyStateHtml:1870 openHPHistory:1881 closeHPHistory:1909 updateVersionBlock:1914 forceAppUpdate:1945

**app-craft-env.js** (822 строк, 120 функций)  
$:12 SV:13 ED:14 day:15 pl:16 trH:17 rests:18 sg:19 encOff:20 E:21 pt:35 empty:36 restLeft:37 pcOf:40 chk:45 dcOf:51 dcWhy:52 chance:53 risk:55 crn:61 img:64 herb:69 trail:74 head:100 grows:104 place:109 sum:123 gotHtml:128 gotTxt:131 cardTxt:132 pick:143 known:150 lootHint:151 lootCh:155 fightHtml:156 cutHtml:163 take:167 toBattle:177 toTracker:186 runHtml:191 road:216 roadSet:235 longRest:242 lineOf:249 start:257 go:264 leave:276 finish:280 M:293 money:299 igAll:300 rar:301 price:302 hd:303 buySum:304 stock:305 item:306 purse:307 setCoins:308 pay:314 gain:315 hagB:323 bagN:329 about:330 waitTxt:336 mkTile:337 tiles:342 seen:346 hagTxt:352 mkBar:353 mkRoll:361 mkTown:369 bar:381 mkBuyBar:386 focusQ:399 mkBuy:400 mkPick:412 sellSum:420 sells:421 mkSellTile:422 mkSell:427 mkSellBar:432 mkDoSell:440 knows:454 orderable:455 dep:456 mkOrd:457 mkOrdBar:469 mkOrdAct:474 mkClick:497 townSet:509 markup:517 seg:527 render:530 inert:563 home:567 open:568 close:580 act:586 FT:614 shown:615 fr:616 restLose:618 dn:622 frLim:623 stTxt:624 nextTxt:632 daysTxt:638 secOf:643 pass:644 tile:652 bagRender:659 sheetBody:672 sheetAct:694 openSheet:710 closeSheet:711 bagOpen:718 bagClose:728 bagMarkup:734 bagBind:745

**app-craft.js** (2568 строк, 268 функций)  
anDef:17 anLoad:18 dpr:25 anT:26 K:62 fmt:63 gp:64 plural:65 rgbOf:66 rgba:67 mixc:68 ease:69 back:70 now:71 rad:72 same:73 defaults:76 loadSV:80 svFor:110 saveSV:125 batchMax:134 batchN:135 isH:136 FT:137 eqNow:138 TU:152 UP:153 HP:154 known:162 learned:163 thinSet:164 recJ:165 parOf:166 catHas:167 curCh:169 condsOf:170 lockWhy:172 bookPlan:178 daysTxt:179 costLine:180 ageList:185 ageLine:189 setCoins:196 payBook:202 ownAt:216 hintCap:217 setEd:219 setLevel:220 seeSet:229 hzSee:235 markSeen:236 hzEff:239 hzText:249 ingLine:253 lineEff:254 qLow:260 forecast:261 statusText:271 cellText:287 btn:305 chk:308 markup:309 seg:336 stOf:350 catSec:351 byOrd:352 igImg:356 catImg:362 renderShelf:363 pickIng:380 hexAt:388 edge:393 dpath:398 star:399 tlabel:404 arcText:408 rock:417 poly:432 dot:438 crossMark:439 setCam:445 camTarget:455 geo:460 unitToHex:464 fit:470 paintRim:478 ringMarks:505 paintMap:525 fogCells:555 paintFog:565 drawTex:584 tween:590 wait:602 ripple:603 burst:604 swirl:608 dropIn:613 walkCells:622 bumpFx:636 resetAll:645 eqOk:660 canUse:667 doDrop:674 doStir:700 doWater:711 doStill:722 doSettle:733 settleAt:739 afterAct:747 hzLog:752 hazStep:754 hzToSheet:783 repairKit:791 renderHz:803 pourCtx:816 pourCalc:817 doPour:839 finishSpoiled:848 hzSum:854 payAndGive:861 giveInv:862 refund:876 showResult:882 nbCap:917 nbUsed:918 nbLeft:919 bookEd:920 nbStack:922 nbParse:927 nbPast:934 nbStrip:941 nbFill:946 nbAdd:965 nbTo:966 nbScroll:967 nbCards:968 nbAhead:991 nbWarn:1012 nbRender:1018 nbBtn:1047 nbInert:1053 nbOpen:1057 nbClose:1066 nbIdle:1072 nbGo:1073 nbInit:1109 d20:1155 kitBonus:1156 chips:1157 potById:1158 bagEd:1159 guessText:1160 bookNote:1162 learn:1171 bagPut:1181 probesTxt:1186 dosesOf:1187 identAfterPour:1189 renderProbes:1201 openSheet:1207 closeSheet:1213 say:1218 takeRow:1220 renderSheet:1226 sheetAct:1254 identInit:1281 igS:1298 igEasy:1306 potKn:1307 igCat:1308 igCatKn:1309 kF:1310 kP:1311 igMark:1312 igZ:1313 igSteps:1319 igScan:1321 esc:1338 qDia:1339 bkPots:1340 bkCard:1354 bkCost:1363 autoBtn:1369 bkSay:1377 brewAuto:1378 knTer:1410 mkG:1413 knWhere:1414 knPic:1422 knTile:1423 knList:1424 knMap:1444 knMove:1454 knFresh:1459 knPage:1463 bkRender:1478 bkInert:1486 bkFocus:1490 navMark:1493 subBack:1503 subLayer:1507 subClose:1519 bkOpen:1525 bkClose:1534 knBack:1539 bkInit:1540 update:1573 fillRc:1602 rcEsc:1614 rcRow:1615 rcOpen:1620 rcClose:1630 rcInit:1631 fitRc:1641 syncSettings:1648 batchSeg:1654 sgn:1660 bindSettings:1661 liquidFx:1692 shader:1785 glWatch:1793 glOk:1797 liquidGL:1821 fireOk:1858 fireFx:1878 lockFx:1912 targetsFx:1917 hazardFx:1928 zoneFx:1944 trailFx:1961 hintFx:1968 ripplesFx:1982 markerFx:1999 pickFx:2013 txtFx:2018 fallFx:2022 kbInit:2036 kbPath:2040 kbColor:2045 flaskFx:2060 particlesFx:2105 frame:2120 startLoop:2155 cellInfo:2158 bindCanvas:2165 mqOn:2190 bindLayout:2191 bindActions:2208 stDiffNow:2239 stHzNow:2240 stTake:2242 stBrew:2250 stPot:2251 stMarkup:2257 stRender:2277 stInert:2300 stOpen:2304 stClose:2311 bookNeed:2318 stBookUpd:2323 bookPour:2340 stWorld:2362 stDraw:2377 stInit:2418 build:2448 bindChar:2483 warmPics:2498 putInv:2541

**app-creator.js** (1577 строк, 159 функций)  
_crChar:31 _crVisible:35 _crStepAt:41 _crStepIndex:45 _crFrozen:48 _crReach:51 openCharOrCreator:65 editInCreator:71 creatorEditLeave:93 _crEditSettle:109 openCreator:124 creatorRender:134 creatorSteps:163 creatorRefresh:174 _crSyncNext:178 creatorHostsPanels:192 creatorSpellRoom:197 _crLockIndex:207 _crRenderFrozen:212 _crGo:218 creatorNext:232 creatorPrev:239 creatorExit:242 _crLeaveToSheet:245 _crRenderHosted:261 _crSetField:266 _crValidBase:273 _crSeg:278 _crRenderBase:291 _crNameField:304 _crGenderField:311 _crAvatarRow:314 _crBookCodes:322 _crBooksText:329 _crBooksOpen:334 _crBooksRow:335 creatorBooks:341 creatorToggleBook:350 creatorSetEdition:364 creatorSetName:371 creatorRollName:378 creatorSetGender:386 creatorSetLevel:391 _crCard:405 _crRaceOptions:421 _crClassOptions:439 _crSubclassOptions:444 _crBgOptions:448 _crArmorList:455 _crRaceData:468 _crSpeciesSingles:473 _crValidRace:477 _crRaceMeta:484 _crRaceDesc:498 _crRenderRaceList:504 _crRenderRace:526 creatorRaceSearch:560 creatorPickRace:567 creatorPickSpeciesOpt:574 _crClassMeta:598 _crSubclassOpen:609 _crValidClass:613 _crBuildsFor:619 _crMcRow:627 _crRenderClass:631 creatorPickClass:685 creatorPickSubclass:695 creatorPickBuild:702 _crBgDef:711 _crFeatName:715 _crValidBg:720 _crBgMeta:729 _crRenderBg:741 _crRenderBgStats:763 _crChip:800 creatorPickBg:804 creatorBgStatMode:811 creatorBgStat:812 creatorBgCustomStat:813 creatorBgCustomFeat:814 _crRenderAbil:822 _crAfterAbil:827 _crValidAbil:833 _crLeaveAbil:837 _crHostedOn:865 _crTodo:868 _crValidChoices:872 _crRenderChoices:874 _crHostSlots:879 _crAfterChoices:885 _crMountStep:890 _crMount:906 _crUnmountPanels:917 creatorChoicesSync:930 _crTodoGo:945 _crGoTo:949 _crRenderMastery:959 creatorToggleMastery:971 _crRenderClassChoices:984 _crTargetLevel:1002 _crLevelPending:1004 _crValidLevels:1008 _crRenderLevels:1012 _crAfterLevels:1020 creatorLevelsSync:1036 creatorHpMode:1054 creatorLevelUp:1056 _crRollLevelHp:1069 _crSpellRows:1085 _crSpellRow:1103 _crValidSpells:1107 _crListRoom:1112 _crBuildSpells:1122 push:1126 _crHasSpell:1136 _crRenderSpells:1140 _crRenderMySpells:1168 creatorRemoveSpell:1190 creatorOpenSpells:1199 creatorToggleSpellPrep:1203 creatorAddBuildSpells:1213 _crGearTodo:1239 _crValidGear:1243 _crRenderGear:1245 creatorGearSync:1251 _crBgEquip24:1265 _crNumField:1279 _crHpNote:1286 _crTuneSync:1292 _crRenderTune:1302 _crSpellTune:1335 _crSlotField:1347 _crSlotCaps:1353 _crSlotsAuto:1358 _crAfterTune:1364 _crArmorOptions:1370 _crSkillRows:1380 creatorSetHpMax:1389 creatorResetHpMax:1393 creatorSetSpeed:1395 creatorSetSize:1400 creatorSetArmor:1402 creatorSetShield:1403 creatorSetAc:1404 creatorSetSpellStat:1409 creatorSetSlots:1415 creatorResetSlots:1431 creatorToggleSave:1440 creatorToggleSkill:1445 creatorToggleExpert:1451 _crRenderPersona:1465 creatorSetAlign:1482 creatorSetDeity:1489 creatorPersonaGen:1491 creatorPersonaVariant:1498 put:1507 _crRenderSummary:1520 _crSummaryTodo:1546 _crGoStep:1557

**app-desktop.js** (517 строк, 15 функций)  
syncFromStatusBar:142 syncStrip:201 setRailOpen:212 syncRdToggles:219 _esc:239 _stripEmoji:245 _condIcon:249 setRowExpanded:255 collapseRow:261 renderRrConditions:263 renderRailSlots:309 renderRailConc:351 updateRailHpRow:365 rrApplyHP:380 init:392

**app-dice.js** (2076 строк, 108 функций)  
openDiceModal:6 _prewarmDiceBox:59 openDiceModalForRoll:75 closeDiceModal:82 _diceModalActive:98 showDiceRollOverlay:104 hideDiceRollOverlay:118 toggleDicePopover:127 _syncDiceView:136 openDiceSettings:149 doneDiceSettings:158 closeDicePopovers:162 clearDiceHistory:170 _diceHistoryRefresh:186 resetDiceResult:191 rollCustomFormulaFromMain:203 diceInsertToken:207 diceFormulaBackspace:213 setDiceMode:221 rollDiceWithSelectedMode:228 rollDice:232 _quickRollCompute:326 _quickRollModStr:345 _emitDiceRolled:351 _setDiceSettled:359 _setSettledDice:369 _quickRollRecord:386 _quickRollInfoText:393 _quickRollToastText:400 _rollSrc:418 quickRoll:425 renderQuickRollStrip:485 updateQuickRollStripVisibility:508 dismissQuickRollStrip:524 openDiceRollHistory:529 drawDiceSVG:541 _waitDiceBoxModule:560 _diceLsGet:580 _getAccentColor:588 _getDiceTheme:611 _diceGotDefault:619 _getDiceThemeColor:624 setDiceTheme:628 _syncDiceThemeButtons:635 _getDiceSoundLevel:661 _getDiceSound:668 setDiceSound:669 _syncDiceSoundButtons:675 _diceAudioOn:683 _diceRoomBuffer:720 _loadDiceSound:732 _playDiceClip:744 _playDiceHit:772 _playDiceKnocks:777 _diceImpact:785 _getDiceBg:821 setDiceBg:828 _syncDiceBgButtons:834 _diceDbg:844 _fitDiceCanvas:851 _initDiceBox:860 _diceFaceValue:944 _dieProxy:957 _dieProxyValue:969 _finishActiveRoll:975 _coinModal:992 _coinClear:997 _coinPose:1006 _coinToss:1017 animateDice3d:1095 animateDice2d:1318 buildDie:1345 tick:1414 _applyDiceCritGlow:1437 parseDiceFormula:1463 _formulaCanon:1499 _renderFormulaResult:1511 rollFormula:1547 _rollFormulaFrom:1641 _diceFieldErrOpts:1656 diceFormulaBlur:1662 renderDiceHistory:1671 createParticles:1701 _diceImgSet:1728 _paintDiceImg:1732 _paintDiceBig:1739 _paintDiceSet:1754 renderDiceFan:1764 _paintSelectedDie:1782 _paintDiceMode:1803 selectDie:1821 _diceFormulaOpen:1834 pickFanDie:1838 rollSelectedDie:1848 toggleDiceFormulaPanel:1859 _savedRollFormula:1878 _savedRollsClean:1881 _savedRollNewId:1896 _savedRollLabel:1899 renderSavedRolls:1903 savedRollRoll:1923 savedRollTap:1930 savedRollEdit:1946 savedRollCancel:1963 savedRollSubmit:1968 savedRollDelete:1989 savedRollFromDice:2007 _diceHotkeys:2028

**app-help.js** (1367 строк, 60 функций)  
openHelp:12 openTabHelp:19 closeHelp:27 switchHelpSection:46 getHelpFlag:111 setHelpFlag:115 welcomeGoStep:121 showWelcome:131 closeWelcome:138 welcomeContinue:144 welcomeSkipExperienced:150 welcomeBack:156 welcomeFinish:163 dismissWelcome:196 maybeShowWelcome:199 restartOnboarding:204 _tourWide:241 _ensureTourDom:244 _resolveTarget:285 _tourFirstVisible:300 _tourAnyModalVisible:320 _tourModalOpen:326 _tourStartWhenClear:338 startTour:350 startListTour:363 startSheetTour:367 _tourTyping:379 maybeStartSheetTour:384 startCreatorTour:407 maybeStartCreatorTour:412 _buildCreatorSteps:424 _leaveHelpForTour:434 restartTour:441 startTabTour:470 maybeStartTabTour:489 tourNext:516 tourPrev:521 endTour:527 _showTourStep:537 _setBox:601 _computeTourBoxes:617 snap:619 corner:632 _layoutTourCorners:654 _layoutTour:671 rectOf:688 _onTourKey:814 _onTourReflow:820 _bindTourGlobal:826 _unbindTourGlobal:831 _buildListSteps:842 _buildSheetSteps:892 _buildStatsSteps:974 _buildProgressSteps:1015 _buildSpellsSteps:1073 _buildInventorySteps:1116 _buildBattleSteps:1162 _buildNotesSteps:1237 _buildPartySteps:1278 _buildJournalSteps:1336

**app-home.js** (289 строк, 16 функций)  
getLastCharacter:22 _homeCantripCount:34 _homeHeroChips:48 _homePlural:68 _homeHeroSig:80 _homeHeroSubtitle:92 renderHomeHero:109 _homeSyncMenu:178 toggleHomeSection:204 homeContinue:221 openDataModal:233 closeDataModal:238 homeExportPdf:248 openAboutModal:262 closeAboutModal:269 _homeSyncContinue:274

**app-hp.js** (1896 строк, 72 функций)  
openRestModal:8 closeRestModal:16 showRestMain:25 rulesRestNote:43 showShortRestInfo:48 showLongRestInfo:49 selectRestType:51 _restResNames:68 _restResLine:87 _restSlotsSpent:93 _restRecoveries:100 _restRecoveryHtml:113 _restRefreshRecovery:118 _renderRestPreview:122 _restHasSlots:160 showRestResult:166 adjustHitDice:176 _restHitDiceChosen:188 adjustHitDiceSize:195 updateHitDiceInfo:202 _restCraft:236 confirmRest:256 openLevelUpModal:353 _showMulticlassScreen:384 luPickAnotherClass:429 openMulticlassNewClass:436 confirmMulticlassNewClass:495 _showLevelUpPreview:506 closeLevelUpModal:690 confirmLevelUp:698 _luShowResult:830 luFinishChoices:897 luRefreshChoices:909 luSetSubclass:916 luApplyFeatById:936 luApplyAsi:982 _luFeatChoiceAt:1003 _luChoiceOpensAt:1012 _luSub:1018 _ccDefsFor:1022 _luAsiDone:1033 _luBuildFor:1039 luApplyAllRecommendations:1045 _luSpellGainParts:1167 pluralRu:1172 delta:1176 _luResMap:1197 luBuildChoicesScreen:1208 recBadge:1218 luAddRecommendedSpells:1378 luPickSpells:1406 openLevelDownConfirm:1419 confirmLevelDown:1464 loadDeathSaves:1497 toggleDeathSave:1506 updateHPDisplay:1526 hpToggleRow:1542 hpSetRowOpen:1550 quickHP:1560 setHPAbsolute:1670 addHPHistory:1694 _hpUndoPrepare:1711 _hpUndoConcSnap:1731 _hpUndoConcRestore:1748 undoHPChange:1771 showHPToast:1799 saveTempHP:1820 rollHitDieQuick:1833 rollDeathSave:1858 _luSlotPart:1885 _luIsPact:1888 _luPactPart:1889

**app-inventory.js** (2601 строк, 145 функций)  
filterInventory:6 _isBackpackOff:26 _isItemActive:29 toggleBackpackOff:34 rdInvStatus:46 getSlotsTotal:59 calcUsedSlots:69 updateSlotsDisplay:85 renderPouches:131 renderInventory:152 toggleInvItem:284 editItemDirect:289 deleteItemDirect:290 updateInventoryWeight:311 countAttuned:346 _hasAttunable:356 toggleAttuned:363 updateAttuneCount:386 adjustItemCharges:397 openItemModal:413 closeItemModal:490 syncItemArmorFields:495 syncWornArmor:507 submitItem:534 itemEffectsClean:624 itemEffectsLabel:650 _itemEffectRowHtml:664 itemEffectsRender:683 itemEffectAddRow:687 _itemEffectSync:691 itemEffectsRead:699 itemEffectsRefresh:709 openMagicCatalog:724 closeMagicCatalog:741 _magicCatalogAll:747 renderMagicCatalog:751 fillFromMagicItem:785 openGearCatalog:839 closeGearCatalog:855 renderGearPacks:860 renderGearCatalog:870 fillFromGearItem:898 addPackToInventory:921 rollTrinket:943 _weaponPresets2024:979 _weaponMasteryGrant:1000 getWeaponMasteryLimit:1025 weaponMasteryPending:1029 canMasterWeapon:1034 getWeaponMasteryProp:1043 isWeaponMastered:1050 toggleWeaponMastery:1053 toggleWeaponThrown:1072 _weaponCatalog:1080 renderWeaponPresets:1099 filterWeaponPresets:1166 toggleWeaponFilter:1170 fillWeaponPreset:1177 _resetWeaponForm:1195 openWeaponModal:1217 closeWeaponModal:1227 editWeapon:1235 deleteCustomWeapon:1265 _weaponPresetByName:1290 checkWeaponProficiency:1297 submitWeapon:1325 weaponRowTap:1425 renderWeapons:1439 isLightWeapon:1545 toggleTWFStyle:1550 rollTWFAttack:1558 _weaponDamageRoll:1606 _weaponDmgCaption:1628 _weaponFxTag:1637 rollTWFDamage:1642 _unarmedStrike:1657 _weaponAt:1662 rollWeaponAttack:1666 _attackBonusTail:1728 rollWeaponDamage:1732 _canDivineSmite:1765 openDivineSmite:1769 _divineSmite:1793 rollDivineStrike:1827 removeWeapon:1845 _invDndInit:1879 _invClearIndicators:1908 _invSetIndicator:1917 _invCleanup:1922 _invCancelDrag:1929 _invMoveItem:1937 _invCommitDrop:1954 invDragStart:1975 invDragOver:1985 invDragLeave:2002 invDrop:2006 invDragEnd:2012 invTouchStart:2019 invTouchMove:2035 invTouchEnd:2067 quickSlotsClean:2089 quickSlotIconValid:2106 quickSlotAutoIcon:2112 _qsList:2131 _qsFindItem:2135 _qsFindSpell:2145 _qsResolve:2150 _qsItemQid:2153 _qsQty:2157 _qsConsumable:2161 quickSlotIndex:2167 quickSlotAdd:2173 quickSlotRemove:2183 quickSlotPrune:2190 _qsBusy:2197 quickSlotConsume:2203 _qsHealFormula:2214 quickSlotUse:2220 quickSlotToggle:2246 _qsBtnHtml:2280 quickSlotIconPickFor:2287 quickSlotIconPick:2294 quickSlotIconClose:2331 quickSlotIconSet:2336 quickSlotIconUpload:2349 quickSlotIconEncode:2365 quickDockEdit:2384 quickDockCancel:2385 quickDockHint:2386 quickDockRemoveAt:2390 quickDockReplaceAt:2398 _qsRefreshCards:2409 renderQuickDock:2414 _rdNorm:2467 _rdMatch:2468 _rdFindRows:2473 byPrefix:2478 rdFindRender:2522 rdFindFocus:2534 rdFindBlur:2544 rdFindKey:2550 _rdReveal:2558 rdFindPick:2563 rdExchPreview:2579 rdExchange:2594

**app-io.js** (2603 строк, 156 функций)  
_buildExportPayload:9 exportData:25 _isValidImportedChar:39 _importNum:50 craftClean:53 _sanitizeImportedChar:78 _sanitizeHpEntry:138 _normalizeImportedSpell:147 _isValidImportedSpell:158 _collectCharUserSpells:162 _ingestImportedUserSpells:180 _spellBaseById:226 _unpackSpell:234 _countUnresolvedSpells:256 _unresolvedNote:264 _importTooNew:269 _packSpell:278 _packCharForExport:289 _unpackCharSpells:296 _buildCharEnvelope:302 _buildCharsEnvelope:319 _charExportFileName:345 _downloadText:348 _shareableFile:359 shareOneCharacter:370 copyCharToClipboard:387 pasteCharFromClipboard:400 _extractCharsFromImport:418 _applyRestoreLibs:433 _isLibsOnlyBackup:451 _confirmLibsRestore:455 _applyFullRestore:466 _warnEditionMix:502 run:503 importData:518 importOneCharacter:585 _importOneCharText:602 _consumeLaunchFiles:692 _importLaunchText:725 exportSpells:732 importSpells:741 exportSessionLog:814 _packStr:840 _packSlug:841 customWeaponsClean:845 packItemsClean:869 packSkillsClean:892 _packStatList:911 _packStrList:916 _packLevelInt:921 _packLevelTable:923 _packKnownTable:932 _packResMaxOk:941 _packTools:946 _packArmorList:955 _packWeaponList:956 packClassClean:957 packClassesClean:1052 _packFeet:1064 packRaceClean:1065 packRacesClean:1092 _packRaceToTables:1104 packItemFromInv:1129 packInjuryDie:1139 packInjuriesClean:1140 _packNameList:1158 _normalizePack:1168 _packsClean:1207 _packChars:1216 packsUsage:1218 _packSummary:1229 _packVersionCmp:1244 loadPacks:1252 savePacks:1269 importPackText:1287 _importPackParsed:1292 packCatalogClean:1327 packCatalogState:1341 _packCatalogGet:1346 loadPackCatalog:1353 installCatalogPack:1361 _packsSync:1372 packByCode:1383 _packLabelName:1389 _edWithPacks:1393 _edWithCustomClasses:1450 isCustomClass:1467 packClassFeaturesParse:1471 packClassFeaturesText:1485 packClassNameTaken:1491 charCustomClassSave:1499 charCustomClassDelete:1513 _edWithCustomRaces:1522 isCustomRace:1541 packRaceNameTaken:1545 charCustomRaceSave:1554 charCustomRaceDelete:1572 _packClassToTables:1585 packWeapons:1639 packItems:1662 _packSpellSuffix:1687 _packIdHash:1688 _packSpellsAll:1693 packSpells:1720 charCustomSkillRows:1728 setCustomSkill:1757 packProfNames:1769 _packStrList:1787 _packStatMap:1791 _packStrMap:1800 packBuildClean:1811 _packBuildsAll:1860 packBuilds:1879 packBuildById:1882 charBuildDraft:1888 packBuildPlanText:1925 packBuildPlanParse:1930 packAddBuild:1945 exportPack:1961 _b64urlFromBytes:1975 _bytesFromB64url:1980 _packStreamBytes:1986 packLinkEncode:1990 packLinkDecode:1996 packLinkUrl:2009 _consumeLaunchPack:2013 packEdit:2028 _packClassRenames:2054 _packRaceRenames:2065 _packRaceMoves:2076 _packClassMoves:2092 _packUpsert:2107 packAddEntry:2111 packName:2120 createPack:2124 deletePack:2137 packTargetFill:2156 charHomebrew:2169 extractCharHomebrew:2192 _charSubclassNames:2214 _charRenameSubclass:2222 _packWeaponFor:2227 _packItemFor:2230 _packItemSync:2235 _charPackUse:2253 _charPacksClean:2324 _charPacksStamp:2336 _charPackParts:2347 _mergePackParts:2358 _syncPackCopies:2378 _importCharPackParts:2449 _packFixClassNames:2543 _packFixRaceNames:2560 _charRenameRace:2574 _charRenameClass:2579 _packFixSubclassNames:2589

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

**app-progress.js** (981 строк, 61 функций)  
_pgArg:19 _pgClassList:24 _pgDisc:42 _pgStatic:54 _pgAttn:60 _pgFeat:65 _pgActRow:72 _pgHeadInner:77 _pgHead:90 _pgAboutRow:96 _pgProfRow:111 _pgAsiRow:129 _pgXpRow:152 _pgSlotRows:165 _pgAttention:206 _pgGrownLast:253 _pgClassRow:266 _pgClasses:310 _pgNext:326 _pgClassWord:380 _pgAvailableClasses:389 _pgActions:402 _pgBuild:420 openProgressTab:433 openProgress:443 pgTabActive:454 pgRefresh:461 pgSetSubclass:469 pgFocusSubclass:484 pgLevelUp:501 pgLevelDown:506 pgAfterLevelModal:512 pgAddClass:523 _pgOwnSubclasses:548 pgEditSubclass:558 _subclassRecord:562 _subclassUnlock:567 _subclassClasses:572 _subclassPicked:578 _subclassRepick:583 subclassFormClassChanged:592 subclassAddFeature:598 subclassRemoveFeature:617 openSubclassForm:622 closeSubclassForm:649 _subclassFormDone:654 submitSubclassForm:662 deleteSubclassForm:704 openFeatureInfo:725 _fiRuleNotes:769 _mlTotal:807 _mlMissing:812 openMcLayout:818 mlSetClass:830 mlLevel:838 mlSetSub:847 mlAdd:852 mlRemove:858 _mlRender:864 _mlPruneAsi:929 mlApply:940

**app-settings.js** (1536 строк, 124 функций)  
_getTheme:8 _isEffectiveLight:15 _resolveTheme:22 _applyTheme:27 setTheme:42 _syncThemeButtons:48 _getAccent:59 _hasAccent:67 _applyAccent:70 setAccent:79 _syncAccentButtons:93 _getAutoAccent:124 _accentForClass:136 _applyClassAccent:139 _refreshAccent:142 setAutoAccent:150 _syncAutoAccentToggle:155 getEdition:171 setEdition:179 _syncEditionButtons:188 _wakeLockSupported:201 _getWakeLockOn:202 _applyWakeLock:206 setWakeLock:221 _syncWakeLockButtons:226 _getHeaderAutohideOn:236 setHeaderAutohide:239 _syncHeaderAutohideButtons:244 _getTrackXpOn:252 _applyTrackXp:255 setTrackXp:258 _syncTrackXpButtons:263 _getAttackDamageOn:284 setAttackDamage:287 _syncAttackDamageButtons:291 isEditionSplit:300 setEditionSplit:303 _syncEditionSplitButtons:308 openBooksScreen:318 _bookRowHtml:322 _renderBooksScreen:332 setBookOn:364 setBooksPreset:370 _afterBooksChange:379 _syncBooksSummary:383 hbSetTab:399 hbCatalogLoad:404 hbCatalogInstall:412 _hbCatalogHtml:419 openHomebrewScreen:443 _hbCurrentChar:449 _renderHomebrewScreen:452 _hbSkillFormHtml:520 hbSkillToggle:541 hbSkillSave:547 hbSkillDelete:566 _hbClassSources:586 _hbClassFormHtml:596 hbClassOpen:656 hbClassClose:663 hbClassPick:667 _hbClassRead:674 _hbClassAfterSave:697 hbClassSave:703 hbClassDelete:737 _hbRaceSources:750 _hbRaceFormHtml:760 hbRaceOpen:820 hbRaceClose:828 hbRacePick:832 _hbRaceRead:839 _hbRaceAfterSave:866 hbRaceSave:874 hbRaceDelete:907 _hbBuildFormHtml:919 hbBuildOpen:943 hbBuildClose:953 hbBuildSave:957 hbToggleNew:985 hbCreatePack:991 hbSetPackOn:1000 hbDeletePack:1004 hbPackLink:1010 hbImportPack:1039 hbImportPackFile:1043 hbExtract:1051 _getStoredDensity:1073 _getDefaultDensity:1081 _getDensity:1088 _applyDensity:1091 setDensity:1095 _syncDensityButtons:1101 _onViewportDensityChange:1109 _getFontScale:1127 _applyFontScale:1134 setFontScale:1145 _syncFontScaleUi:1156 _getGlassAlpha:1171 _getGlassBlur:1178 _applyGlassAlpha:1185 _applyGlassBlur:1186 setGlassAlpha:1187 setGlassBlur:1197 _syncGlassUi:1206 _getSpaceMode:1255 _applySpaceBg:1262 _isGot:1282 setGot:1283 _syncGotButtons:1291 _applyGotBg:1310 rnd:1326 setSpaceMode:1346 _syncSpaceButtons:1352 _spaceOnScroll:1371 _applyDymkaIcons:1399 _initAppLinks:1412 openSupportLink:1444 _isStandalone:1456 _isIos:1462 _installMode:1466 _syncInstallUi:1471 installApp:1484 openSettingsModal:1508 closeSettingsModal:1523

**app-sheet2.js** (781 строк, 39 функций)  
esc:14 fm:19 abName:20 listText:21 ensureNodes:29 render:79 build:111 acHtml:269 acRender:293 hpBlock:301 restBlock:337 atkRow:345 weaponsBlock:356 diceBlock:368 slotsBlock:378 railSlots:395 condBlock:401 buildBattle:407 buildRail:411 railParse:419 railD20:420 railDice:421 railRolls:445 railSync:460 railSet:484 railConds:524 railRest:529 buildPersona:536 buildSpellHead:547 classFeatures:561 classResources:610 rollsHtml:645 rollView:653 closePop:670 outside:678 onKey:679 openPop:680 poolFormula:732 schedule:766

**app-spells.js** (2444 строк, 119 функций)  
toggleSpellStatRow:9 toggleEmptySlotLevels:20 renderSpellSlots:27 rdSlotStripToggle:108 rdSlotMax:112 renderRdSlotStrip:130 togglePactSlot:165 adjustPactSlots:176 syncSpellSlotsFromClass:188 updateSpellSlots:197 toggleSpellSlot:208 adjustSpellSlots:219 restoreAllSlots:230 setSpellVersion:241 _syncSpellVersionLock:252 setSpellClass:261 _charIsThirdCaster:270 _charSpellClassKey:276 _charMaxCastableLevel:287 _defaultSpellVersion:295 toggleSpellOnlyAdded:301 _renderSpellOnlyAdded:305 _spellPrepRoom:317 _spellPrepPending:323 _renderSpellPrepAll:329 prepareAllSpells:336 openSpellSearch:353 markCharOwnClassFilter:379 closeSpellSearch:408 _featPickCtx:419 featAddFixedSpells:434 openFeatSpellPicker:460 _featPickProgressText:479 _renderFeatPickBar:485 featPickSetClass:506 _featPickCandidates:514 _renderFeatPickList:524 addFeatSpell:555 removeFeatSpell:576 _parseSpellClassList:600 _syncNewSpellClassChips:604 toggleNewSpellClass:611 _fillNewSpellDamageTypes:636 _toggleHidden:643 updateNewSpellMechFields:651 _hbFormulaCheck:666 _collectHbEffect:675 _spellIdArg:713 _findHomebrewSpell:719 openAddSpellForm:727 _syncCustomSpellAcrossChars:809 _purgeCustomSpellFromChars:827 deleteCustomSpell:846 _deleteCustomSpellConfirmed:855 closeAddSpellForm:869 submitNewSpell:873 renderSpellSearch:975 spellCompRu:1067 _thirdCasterSchoolWarn:1075 _spellAddIsPrep:1096 addSpell:1104 removeSpell:1143 toggleSpellCard:1158 renderMySpells:1163 _spellActiveBadgeText:1311 _spellActiveBadgeHtml:1315 updateSpellActiveBadges:1318 _prepEntries:1341 _spellPrepEntry:1359 _prepLimit:1364 calcMaxPrepared:1380 _known2014:1387 calcMaxKnownSpells:1403 _knownSpellCount:1409 calcMaxCantrips:1419 isPrepClass:1445 _subclassSpellNames:1451 syncSubclassSpells:1486 spellNeedsPrep:1528 _preparedCount:1544 openSpellCardsMenu:1552 isSpellPrepared:1567 toggleSpellPrepared:1577 renderPrepCounter:1603 _castableSlotOptions:1657 _wizardPick:1682 _spellMasteryFree:1685 _signatureResId:1690 _arcanumResId:1697 castSpell:1707 _castSpellWithSlot:1728 _finishCast:1776 applyCastEffects:1826 _applyCastForm:1863 openCastVariantChooser:1876 pickCastVariant:1915 closeCastVariantChooser:1925 _applyCastSummon:1938 _nextCastInstanceId:1972 _replaceCastInstance:1980 _ensureCastInstance:2010 _applyCastDamage:2030 _rollCastDamage:2057 _startCastRepeat:2127 castRepeatDamage:2141 _applyCastDebuff:2166 castSpellAttackMod:2207 castStatMod:2215 _agonizingBonus:2237 _applyCastHeal:2256 _castHealApply:2280 _applyCastTempHp:2286 applyCastTempHp:2303 _applyCastHpMaxBonus:2317 openCastChooser:2337 closeCastChooser:2358 canCastAsRitual:2371 castRitual:2393 cancelRitual:2432

**app-sync.js** (885 строк, 63 функций)  
_getSyncNotice:24 _getSyncCopy:25 setSyncNotice:26 setSyncCopy:27 _syncPrefButtons:28 _syncConflictText:35 _syncLog:44 _syncEnabled:48 _syncRedirectUri:52 _syncDevice:56 _syncGetAuth:63 _syncSetAuth:70 _syncTokenValid:77 syncSignIn:81 syncSignOut:98 syncTurnOff:109 _syncConsumeHash:132 _driveFetch:168 _driveList:182 _driveFind:189 _driveRead:193 _syncCheckDoc:202 _driveWrite:214 _syncLoadState:231 _syncSaveState:239 _syncRebase:245 pass:248 syncTombstone:263 _syncExpired:271 syncSchedule:277 _syncUserSpells:284 _syncHashes:289 _syncKeepLive:299 _syncNameDupes:319 _syncAskDupes:326 _syncDestructive:337 lost:338 _syncApply:346 _syncFixChar:389 _syncMergeExtra:394 _syncParts:408 _syncPackKey:411 _syncPackMeta:414 _syncPackEntries:416 _syncPackOverlay:430 _syncPackPart:448 _syncPacks:460 _syncRun:503 syncNow:578 syncOverwrite:633 _syncStable:643 _syncHashStr:651 syncHashChar:660 _syncClone:662 _syncUnpackChar:664 _syncPackChar:670 _syncMergeList:678 syncMerge:713 sameChar:734 sameSpell:735 _syncBtn:828 _syncTimeLabel:837 renderSyncRow:844

**app-ui.js** (1586 строк, 98 функций)  
injectSkeletons:12 firstLoadSkeleton:28 highlightMatch:39 renderDeityDatalist:58 openAvatarModal:81 closeAvatarModal:100 handleAvatarFile:103 applyAvatarFromUrl:129 applyAvatar:138 removeAvatar:155 prefersReducedMotion:175 animateCountUp:181 tick:189 _reportError:212 swProgressToast:243 swProgressToastRemove:256 swInstallFailed:260 swWatchFirstInstall:273 swRegister:305 swTelegramBlock:340 swSupportBlock:351 showUpdateModal:363 later:391 onKey:398 checkWhatsNew:408 showWhatsNewModal:420 toggleAccordion:459 initCharResources:479 getResourceMax:488 getCharResourceDefs:521 currentDieSize:551 crRow:563 crRestoreLabel:576 crResourceRow:592 crRecoveryHint:662 crResName:667 crFlexActs:676 _crFlexContext:695 _crFlexDone:705 flexSlotToPoints:712 flexPointsToSlot:726 crPointRecoveryAmount:745 crPointRecoveryActs:750 recoverPointsByResource:756 crPortentRolls:776 crPortentMeta:780 crPortentActs:786 _crPortentContext:792 crRollPortent:802 usePortent:809 crSlotRecoveryBudget:824 crSlotRecoveryActs:828 recoverSlotByResource:843 crFightingStyleName:869 crPassiveNotes:877 rollSneakAttack:884 rollResourceDie:908 crManeuverRows:927 crRowsHtml:946 crSetRows:983 renderClassResources:998 spendResource:1013 resourceEffectOn:1034 resourceEffectOff:1042 resetResource:1049 toggleResourcePip:1059 resourceRollOnSpend:1084 resetResourcesByRest:1097 getJournal:1147 addJournalEntry:1152 filterJournal:1174 renderJournal:1181 deleteJournalEntry:1217 openAddJournalEntry:1226 closeAddJournalEntry:1231 saveJournalEntry:1234 getCompanions:1254 renderCompanions:1259 companionHP:1304 buildFamiliarFormOptions:1317 onCompanionTypeChange:1329 applyFamiliarForm:1337 openAddCompanionModal:1349 summonFamiliar:1366 openPrefilledCompanionModal:1376 openEditCompanionModal:1387 closeAddCompanionModal:1407 saveCompanion:1410 deleteCompanion:1435 switchProfilesTab:1451 clipChangelogText:1466 expandChangelogItem:1477 clCleanText:1489 renderChangelog:1495 openItemRef:1543 closeItemRef:1549 switchItemRef:1554 _syncHeaderHeight:1572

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

**version.js** (203 строк)  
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

**crafting-data.js** (243 строк)  
CRAFT_SECT:6 CRAFT_SDESC:7 CRAFT_QN:8 CRAFT_RINGN:9 CRAFT_DIFFN:10 CRAFT_ING:15 CRAFT_POT:30 CRAFT_KNOWN0:101 CRAFT_BOOKM:104 CRAFT_BOOKP:108 CRAFT_TOOL:110 CRAFT_LAYOUT:113 CRAFT_HARDB:118 CRAFT_HZ0:131 CRAFT_HZN:132 CRAFT_HZ:133 CRAFT_POTS:142 CRAFT_FRESH:145 CRAFT_SALT_DAYS:146 CRAFT_IDENT_DC:149 CRAFT_INVIS:151 CRAFT_EFF24:154 CRAFT_EFF:158 CRAFT_START:168 CRAFT_TER:173 CRAFT_AB:215 CRAFT_DZ:216 CRAFT_DZI:217 CRAFT_XP:218 CRAFT_MED:219 CRAFT_ATT:220 CRAFT_FROM:223 CRAFT_GIFT:229 CRAFT_MARKET:232 CRAFT_HAGGLE:242

**crafting-rules.js** (844 строк)  
CRAFT_NR:7 CRAFT_DIRS:8 CRAFT_MOV:9 CRAFT_TIERS:11 CRAFT_CORR:13 CRAFT_G:20 CRAFT_ACTS:147 CRAFT_PZ:202 CRAFT_AV:231 CRAFT_REF:500 CRAFT_PACE:609

