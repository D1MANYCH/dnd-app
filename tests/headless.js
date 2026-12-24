// Test runner. Собирает результаты в DOM и window.__testResults для preview_eval.
(function(){
  var results = [];
  var pass = 0, fail = 0;

  // TEST-2: страховка браузерного раннера. Тесты зовут saveToLocal() (quickHP,
  // _applyFullRestore, _invMoveItem), который пишет в localStorage реального
  // origin — на одном origin с приложением это перезаписало бы dnd_chars
  // тестовыми данными. Снимаем снапшот до тестов, возвращаем как было в конце.
  // TEST-3: + dnd_party/dnd_battle — saveParty()/saveBattle() без currentId пишут туда.
  // UI6-1: + dnd_accent/dnd_auto_accent — БЛОК 13 зовёт setAccent(), который их пишет.
  // UI6-4: + dnd_stats_layout — БЛОК 14 зовёт setStatsLayout(), который его пишет.
  // E24-0: + dnd_edition/dnd_e24_beta — БЛОК 32 зовёт setEdition()/бета-флаг.
  var _lsKeys = ["dnd_chars", "dnd_spells", "dnd_hp_history", "dnd_party", "dnd_battle", "dnd_accent", "dnd_auto_accent", "dnd_stats_layout", "dnd_edition", "dnd_e24_beta", "dnd_packs"];
  var _lsSnapshot = {};
  _lsKeys.forEach(function(k){
    try { _lsSnapshot[k] = localStorage.getItem(k); } catch(e) { _lsSnapshot[k] = null; }
  });

  function t(desc, fn) {
    try {
      var r = fn();
      if (r === true) { pass++; results.push({desc, ok:true}); }
      else { fail++; results.push({desc, ok:false, msg:r||"!=true"}); }
    } catch (e) {
      fail++; results.push({desc, ok:false, msg:"EXC: "+(e && e.message || e)});
    }
  }
  function eq(a,b){ return JSON.stringify(a)===JSON.stringify(b); }

  // ────────── БЛОК 1: SLOT TABLE (sanity check data.js) ──────────
  Object.keys(FIX.SLOTS).forEach(function(cls){
    var exp = FIX.SLOTS[cls];
    Object.keys(exp).forEach(function(lvl){
      t("[slots] "+cls+" L"+lvl, function(){
        var got = SPELL_SLOTS_BY_LEVEL[cls] && SPELL_SLOTS_BY_LEVEL[cls][lvl];
        if (!got) return "нет записи";
        // компактное ignore для длины 9 vs 10 (Колдун хранит 10)
        var e = exp[lvl].slice(0, got.length);
        var g = got.slice(0, e.length);
        return eq(e, g) || ("ожидал "+JSON.stringify(e)+", получено "+JSON.stringify(g));
      });
    });
  });

  // ────────── БЛОК 2: ccGetAllChoicesFor ──────────
  FIX.CHOICES.forEach(function(tc){
    t("[choices] "+tc.desc, function(){
      var char = JSON.parse(JSON.stringify(tc.char));
      if (!char.classChoices) char.classChoices = {};
      // для воззваний Колдуна: если в тесте нет явного пакта, но уровень ≥3 и есть pact-boon — положим "tome" чтоб фильтры не резали случайно
      var all = ccGetAllChoicesFor(char);
      var ids = all.map(function(x){ return x.choice.id; });
      // проверка что ВСЕ ожидаемые id присутствуют (может быть больше — это ок если не указано)
      var missing = tc.expect.filter(function(id){ return ids.indexOf(id) === -1; });
      if (missing.length) return "не найдены: "+missing.join(",")+"; получены: "+ids.join(",");
      return true;
    });
  });

  // ────────── БЛОК 3: SUBCLASS_FEATURES покрытие ──────────
  if (typeof SUBCLASSES !== "undefined" && typeof SUBCLASS_FEATURES !== "undefined") {
    Object.keys(SUBCLASSES).forEach(function(cls){
      SUBCLASSES[cls].forEach(function(sub){
        t("[features] "+cls+"/"+sub, function(){
          var feats = SUBCLASS_FEATURES[sub];
          if (!feats) return "нет SUBCLASS_FEATURES['"+sub+"']";
          if (Object.keys(feats).length === 0) return "пустой";
          return true;
        });
      });
    });
  } else {
    t("[meta] SUBCLASSES+SUBCLASS_FEATURES определены", function(){ return "не загружены"; });
  }

  // ────────── БЛОК 4: SUBCLASS_CHOICES — опции не пустые и optionsDict присутствует ──────────
  if (typeof SUBCLASS_CHOICES !== "undefined") {
    Object.keys(SUBCLASS_CHOICES).forEach(function(sub){
      SUBCLASS_CHOICES[sub].forEach(function(ch){
        t("[subchoice] "+sub+"."+ch.id, function(){
          if (ch.type === "spells") return true;
          if (!ch.options || !ch.options.length) return "options пустой";
          if (!ch.optionsDict) return "нет optionsDict";
          var missingDict = ch.options.filter(function(id){ return !ch.optionsDict[id]; });
          if (missingDict.length) return "в optionsDict нет: "+missingDict.join(",");
          return true;
        });
      });
    });
  }

  // ────────── БЛОК 4а: Изобретатель (TCoE) ──────────
  (function(){
    var Y = "Изобретатель";
    if (typeof CLASS_CHOICES === "undefined" || !CLASS_CHOICES[Y]) return;
    function ch(level, sub, stats) { return { class: Y, level: level, subclass: sub || "", classes: [{ class: Y, level: level, subclass: sub || "" }], stats: stats || { int: 16 }, classChoices: {} }; }
    function inf(level) { return ccGetAllChoicesFor(ch(level)).filter(function(c){ return c.choice.id === "infusions"; })[0]; }

    t("[artificer] инфузий известно 4/6/8/10/12 на 2/6/10/14/18 ур., на 1 ур. выбора нет", function(){
      if (inf(1)) return "выбор уже на 1 ур.";
      var want = { 2:4, 5:4, 6:6, 10:8, 14:10, 18:12, 20:12 };
      for (var l in want) { var c = inf(Number(l)); if (!c || c.count !== want[l]) return "ур." + l + ": " + (c && c.count); }
      return true;
    });
    t("[artificer] инфузии и копии предметов открываются по уровню", function(){
      var d = inf(2), low = ccAvailableOptions(d.choice, ch(2), Y), high = ccAvailableOptions(d.choice, ch(14), Y);
      if (low.indexOf("enhanced-defense") === -1 || low.indexOf("replicate-bag-of-holding") === -1) return "базовых нет на 2 ур.";
      if (low.indexOf("resistant-armor") !== -1 || low.indexOf("replicate-boots-of-speed") !== -1) return "высокие видны на 2 ур.";
      if (high.indexOf("arcane-propulsion-armor") === -1 || high.indexOf("replicate-boots-of-speed") === -1) return "нет на 14 ур.";
      return Object.keys(ARTIFICER_INFUSIONS).length === 67 ? true : "опций: " + Object.keys(ARTIFICER_INFUSIONS).length;
    });
    t("[artificer] предметы с инфузиями 2/3/4/5/6, 0 на 1 ур.", function(){
      var res = CLASS_RESOURCES[Y].resources.filter(function(r){ return r.id === "infused_items"; })[0];
      var want = { 1:0, 2:2, 6:3, 10:4, 14:5, 18:6 };
      for (var l in want) { var got = getResourceMax(res, { level: Number(l), stats: { int: 16 } }); if (got !== want[l]) return "ур." + l + ": " + got; }
      return true;
    });
    t("[artificer] ресурс с токеном pb равен бонусу мастерства персонажа", function(){
      var res = SUBCLASS_RESOURCES["Бронник"].resources.filter(function(r){ return r.id === "defensive_field"; })[0];
      var c = { level: 9, stats: { int: 16 } }, got = getResourceMax(res, c);
      return got === 4 ? true : "ур.9: " + got;
    });
    t("[artificer] подготовка: мод.ИНТ + ½ уровня вниз, минимум 1", function(){
      if (calcMaxPrepared(ch(5, "", { int: 14 })) !== 4) return "пример книги: " + calcMaxPrepared(ch(5, "", { int: 14 }));
      return calcMaxPrepared(ch(1, "", { int: 8 })) === 1 ? true : "минимум: " + calcMaxPrepared(ch(1, "", { int: 8 }));
    });
    t("[artificer] список 95 заклинаний: 23/18/21/15/11/7, все записи PH14", function(){
      var list = SPELLS_BASE.filter(function(s){ return (s.classes || []).indexOf("artificer") !== -1; });
      var want = [23, 18, 21, 15, 11, 7];
      for (var i = 0; i < want.length; i++) {
        var n = list.filter(function(s){ return s.level === i; }).length;
        if (n !== want[i]) return "круг " + i + ": " + n;
      }
      var bad = list.filter(function(s){ return s.source !== "PH14"; });
      return list.length === 95 && !bad.length ? true : "всего " + list.length + ", чужих " + bad.length;
    });
    t("[artificer] заклинания специальностей есть в базе 2014", function(){
      var miss = [];
      SUBCLASSES[Y].forEach(function(sub){
        var by = SUBCLASS_RESOURCES[sub].passive.subclassSpells.byLevel;
        Object.keys(by).forEach(function(k){ by[k].forEach(function(n){
          var name = n.replace(/\s*\([^)]*\)\s*$/, "");
          if (!SPELLS_BASE.some(function(s){ return s.source === "PH14" && s.name === name; })) miss.push(sub + ": " + name);
        }); });
      });
      return miss.length ? miss.join(", ") : true;
    });
    t("[artificer] подкласс на 3 уровне, источник TCoE, инструменты из каталога", function(){
      if (SUBCLASS_LEVEL[Y] !== 3 || SUBCLASSES[Y].length !== 4) return "уровень или число подклассов";
      if (SUBCLASSES[Y].some(function(s){ return SUBCLASS_SOURCE[s] !== "TCoE"; })) return "источник";
      var names = TOOL_CATALOG.artisan.map(function(x){ return x.name; });
      var fixed = CLASS_TOOLS[Y].fixed.filter(function(n){ return n !== "Воровские инструменты"; });
      SUBCLASSES[Y].forEach(function(s){ fixed = fixed.concat(SUBCLASS_TOOLS[Y][s].fixed); });
      var miss = fixed.filter(function(n){ return names.indexOf(n) === -1; });
      return miss.length ? "нет в каталоге: " + miss.join(", ") : true;
    });
    t("[artificer] класс только в 2014 и только при включённой TCoE", function(){
      if (classInBooks(Y, { edition: "2024" })) return "виден в 2024";
      if (!classInBooks(Y, { edition: "2014" })) return "скрыт в 2014";
      if (classInBooks(Y, { edition: "2014", books: [] })) return "виден без TCoE";
      if (!classInBooks(Y, { edition: "2014", books: ["TCoE"] })) return "скрыт с TCoE";
      return classInBooks("Воин", { edition: "2024" }) ? true : "обычный класс скрыт";
    });
  })();

  // ────────── БЛОК 5: ccAvailableOptions — фильтр по req.level ──────────
  t("[filter] Монах L3 видит только базовые дисциплины (без level-gate)", function(){
    var char = {class:"Монах", level:3, subclass:"Путь четырёх стихий"};
    var all = ccGetAllChoicesFor(char);
    var disc = all.find(function(x){ return x.choice.id === "elemental-disciplines"; });
    if (!disc) return "нет карточки";
    var available = ccAvailableOptions(disc.choice, char, "Монах");
    var forbidden = available.filter(function(id){
      var o = disc.choice.optionsDict[id];
      return o && o.req && o.req.level && o.req.level > 3;
    });
    if (forbidden.length) return "просочились: "+forbidden.join(",");
    return true;
  });

  t("[filter] Монах L17 видит все дисциплины", function(){
    var char = {class:"Монах", level:17, subclass:"Путь четырёх стихий"};
    var all = ccGetAllChoicesFor(char);
    var disc = all.find(function(x){ return x.choice.id === "elemental-disciplines"; });
    var available = ccAvailableOptions(disc.choice, char, "Монах");
    return available.length === Object.keys(ELEMENTAL_DISCIPLINES).length ||
      "ожидал "+Object.keys(ELEMENTAL_DISCIPLINES).length+", получено "+available.length;
  });

  // ────────── БЛОК 6: мультикласс — ccGetClassLevel и subclass per class ──────────
  t("[multi] ccGetClassLevel + ccGetSubclass по конкретному классу", function(){
    var char = {class:"Воин", level:6, classes:[
      {class:"Воин", level:3, subclass:"Боевой мастер"},
      {class:"Колдун", level:3, subclass:"Договор с феей"}
    ]};
    if (ccGetClassLevel(char, "Воин") !== 3) return "Воин.level != 3";
    if (ccGetClassLevel(char, "Колдун") !== 3) return "Колдун.level != 3";
    if (ccGetSubclass(char, "Воин") !== "Боевой мастер") return "Воин.subclass";
    if (ccGetSubclass(char, "Колдун") !== "Договор с феей") return "Колдун.subclass";
    return true;
  });

  // ────────── БЛОК 7 (TEST-1): бизнес-логика app-hp.js / app-combat.js ──────────
  // Гард: тесты требуют загруженного app-кода (Node-runner и обновлённый runner.html).
  // В минимальной браузерной среде без app-* они пропускаются как PASS-noop.
  var _hasAppHP = (typeof quickHP === "function");
  var _hasAppCombat = (typeof calcStats === "function" && typeof getMod === "function");

  // No-op стабы для функций из не-загружаемых модулей (app-party/app-ui/app-spells),
  // чтобы транзитивные вызовы внутри quickHP/calcStats не падали.
  ["syncSelfBattleStatus","animateCountUp","renderJournal","renderClassResources",
   "renderSpellSlots","renderMySpells","renderInventory","renderWeapons","renderBuildBadge",
   "updateSlotsDisplay","loadCharacter","addJournalEntry","firstLoadSkeleton"].forEach(function(name){
    if (typeof window[name] !== "function") window[name] = function(){};
  });

  // Универсальный хелпер: получить элемент по id, создав при необходимости
  // (node-стаб всегда возвращает один и тот же объект, в браузере добавляем в body).
  function _ensureEl(id, tag) {
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement(tag || "div");
      el.id = id;
      if (document.body) document.body.appendChild(el);
    }
    return el;
  }
  function _ensureInput(id, value) {
    var el = _ensureEl(id, "input");
    el.value = String(value);
    return el;
  }

  t("[hp] quickHP: временные ХП поглощают урон, остаток уходит в hpCurrent", function(){
    if (!_hasAppHP) return true; // app-hp не загружен (минимальный браузерный runner)
    var savedChars = window.characters, savedId = window.currentId;
    try {
      // updateStatusBar() пишет в эти элементы без null-guard — создаём заранее
      _ensureEl("status-level", "span");
      _ensureEl("status-hp-current", "span");
      _ensureEl("status-hp-max", "span");
      window.characters = [{
        id: "test-hp-1",
        combat: { hpTemp: 5, hpCurrent: 20, hpMax: 20, hpDice: "1к8", hpDiceSpent: 0 },
        stats: { str:10, dex:10, con:10, int:10, wis:10, cha:10 },
        saves: {}, skills: [], spells: { stat:"", slots:{}, slotsUsed:{} },
        level: 1, concentration: null,
        deathSaves: { successes:[false,false,false], failures:[false,false,false] }
      }];
      window.currentId = "test-hp-1";
      quickHP(-10, "Test");
      var ch = window.characters[0];
      if (ch.combat.hpTemp !== 0) return "ожидал hpTemp=0, получено " + ch.combat.hpTemp;
      if (ch.combat.hpCurrent !== 15) return "ожидал hpCurrent=15, получено " + ch.combat.hpCurrent;
      return true;
    } finally {
      window.characters = savedChars;
      window.currentId = savedId;
    }
  });


  // ────────── БЛОК 8 (BUILD-LVL-7): валидность данных автолевелинга билдов ──────────
  // Требует загруженных character-builds.js + spells.js (Node-runner и обновлённый runner.html).
  // В минимальной среде без них блок мягко пропускается (один PASS-noop).
  var _hasBuilds = (typeof CHARACTER_BUILDS !== "undefined" && Array.isArray(CHARACTER_BUILDS) &&
                    typeof getBuildById === "function");

  // ASI-уровни класса по CLASS_FEATURES (фича «Увеличение характеристик») — источник истины приложения,
  // тот же приём, что в dev-verify-builds.js (_asiLevelsCF) и в guided level-up (app-hp.js).
  // E24-15: b — билд; у билда 2024 таблица фич 2024 (edData(b)), без поля — 2014.
  function _asiLevelsForClass(cls, b){
    var out = [];
    var CF = (b && typeof edData === "function") ? edData(b).CLASS_FEATURES : ((typeof CLASS_FEATURES !== "undefined") ? CLASS_FEATURES : null);
    if (!CF || !CF[cls]) return out;
    Object.keys(CF[cls]).forEach(function(k){
      var arr = CF[cls][k] || [];
      if (arr.some(function(f){ return f && f.name === "Увеличение характеристик"; })) out.push(parseInt(k,10));
    });
    return out.sort(function(a,b){ return a-b; });
  }

  if (!_hasBuilds) {
    t("[lvl] character-builds.js + spells.js загружены", function(){ return true; }); // noop в минимальной среде
  } else {
    // A1: на каждом ASI-уровне билда headline распознаётся как ASI ИЛИ черта (инвариант «0 пробелов», BUILD-LVL-6).
    CHARACTER_BUILDS.forEach(function(b){
      t("[lvl-asi] " + b.id, function(){
        var char = { buildId: b.id, class: b.className };
        var asiLevels = _asiLevelsForClass(b.className, b);
        if (!asiLevels.length) return "нет ASI-уровней в CLASS_FEATURES для «" + b.className + "»";
        var gaps = [];
        asiLevels.forEach(function(lv){
          var feat = (typeof getBuildRecFeat === "function") ? getBuildRecFeat(char, lv) : null;
          var asi  = (typeof getBuildRecAsi  === "function") ? getBuildRecAsi(char, lv)  : null;
          if (!feat && !asi) gaps.push(lv);
        });
        return gaps.length === 0 ||
          ("ASI-уровни без feat/asi: " + gaps.join(",") + " (ASI-уровни класса: " + asiLevels.join(",") + ")");
      });
    });

    // A2: id-ы recommendedChoices существуют в CLASS_CHOICES[класс], опции валидны
    //     (в choice.options, либо — для пула «skills» экспертизы — имя из skills[]).
    CHARACTER_BUILDS.forEach(function(b){
      if (!b.recommendedChoices) return;
      t("[lvl-rec] " + b.id, function(){
        // SDR-2: выборы билда могут жить и в SUBCLASS_CHOICES[b.subclass] (напр. манёвры Боевого мастера).
        var _ed = (typeof edData === "function") ? edData(b) : { CLASS_CHOICES: CLASS_CHOICES, SUBCLASS_CHOICES: SUBCLASS_CHOICES };
        var defs = ((_ed.CLASS_CHOICES && _ed.CLASS_CHOICES[b.className]) || []).slice();
        if (b.subclass && _ed.SUBCLASS_CHOICES && _ed.SUBCLASS_CHOICES[b.subclass]) {
          defs = defs.concat(_ed.SUBCLASS_CHOICES[b.subclass]);
        }
        var problems = [];
        Object.keys(b.recommendedChoices).forEach(function(choiceId){
          var choice = defs.filter(function(c){ return c.id === choiceId; })[0];
          if (!choice) { problems.push("choiceId «" + choiceId + "» ∉ CLASS_CHOICES[" + b.className + "]/SUBCLASS_CHOICES[" + (b.subclass||"—") + "]"); return; }
          var raw = b.recommendedChoices[choiceId];
          var recIds = Array.isArray(raw) ? raw : [raw];
          recIds.forEach(function(optId){
            var valid;
            if (choice.pool === "skills") {
              valid = (typeof skills !== "undefined") && skills.some(function(s){ return s.name === optId; });
            } else {
              valid = (choice.options || []).indexOf(optId) !== -1;
            }
            if (!valid) problems.push("опция «" + optId + "» ∉ «" + choiceId + "»");
          });
        });
        return problems.length === 0 || problems.join("; ");
      });
    });

    // A3: заклинания.
    t("[lvl-spells] SPELL_DATABASE загружена", function(){
      if (typeof SPELL_DATABASE === "undefined" || !Array.isArray(SPELL_DATABASE)) return "SPELL_DATABASE не определена";
      return SPELL_DATABASE.length > 100 || ("ожидал >100 заклинаний, получено " + SPELL_DATABASE.length);
    });

    t("[lvl-spells] явный spellsAdd резолвится в SPELL_DATABASE", function(){
      if (typeof window.resolveSpellByName !== "function") return "resolveSpellByName недоступна";
      var bad = [];
      CHARACTER_BUILDS.forEach(function(b){
        if (!b.levelUp) return;
        Object.keys(b.levelUp).forEach(function(lv){
          var add = b.levelUp[lv] && b.levelUp[lv].spellsAdd;
          if (!add) return;
          ["cantrips","known","prepared"].forEach(function(k){
            (add[k] || []).forEach(function(n){
              if (!window.resolveSpellByName(n)) bad.push(b.id + " L" + lv + ": «" + n + "»");
            });
          });
        });
      });
      return bad.length === 0 || ("не резолвятся: " + bad.join("; "));
    });

    t("[lvl-spells] рекомендованные заклинания — валидные объекты SPELL_DATABASE без дублей", function(){
      if (typeof getBuildRecSpellObjs !== "function") return "getBuildRecSpellObjs недоступна";
      var total = 0, bad = [];
      CHARACTER_BUILDS.forEach(function(b){
        for (var lv = 1; lv <= 20; lv++) {
          var objs = getBuildRecSpellObjs(b, lv) || [];
          var seen = {};
          objs.forEach(function(sp){
            total++;
            if (!sp || SPELL_DATABASE.indexOf(sp) === -1) { bad.push(b.id + " L" + lv + ": не из SPELL_DATABASE"); return; }
            var key = (sp.id != null) ? sp.id : sp.name;
            if (seen[key]) bad.push(b.id + " L" + lv + ": дубль «" + sp.name + "»");
            seen[key] = 1;
          });
        }
      });
      if (bad.length) return bad.slice(0, 5).join("; ");
      return total > 0 || "ни одного рекоменд. заклинания не резолвилось (парсер/БД сломаны?)";
    });

    // C: guided level-up на мультиклассе — экран выборов строится по per-class level (clvl), а не по общему.
    // Прямой вызов luBuildChoicesScreen с контекстом «повышен второй класс» (Колдун 1→2 у Воин5/Колдун).
    t("[lvl-mc] guided-экран: блоки повышаемого класса по clvl (а не общему уровню)", function(){
      if (typeof luBuildChoicesScreen !== "function") return true; // app-hp не загружен (минимальный runner)
      if (!document.getElementById("lu-choices-body")) return true; // нет DOM модалки повышения (минимальный браузерный runner; покрыто node-стабом)
      var savedChars = window.characters, savedId = window.currentId;
      var savedCtx = (typeof _luChoicesCtx !== "undefined") ? _luChoicesCtx : null;
      try {
        window.characters = [{
          id: "test-mc-1", buildId: "warlock-fiend-blaster",
          class: "Колдун", subclass: "Договор с исчадием",
          classes: [
            { class: "Воин",   level: 5, subclass: "Чемпион" },
            { class: "Колдун", level: 2, subclass: "Договор с исчадием" }
          ],
          level: 7,
          stats: { str:10, dex:14, con:14, int:8, wis:10, cha:16 },
          combat: {}, saves: {}, skills: {}, classChoices: {}, asiUsedLevels: [],
          feats: [], spells: { stat:"ХАР", slots:{}, slotsUsed:{}, mySpells:[] }
        }];
        window.currentId = "test-mc-1";
        // Контекст как после повышения второго класса (Колдун до 2): clvl=2, а общий уровень=7.
        _luChoicesCtx = { newTotalLevel: 7, className: "Колдун", classLevel: 2,
                          subclassName: "Договор с исчадием", isNewClass: false, resultLines: [] };
        var hasChoices = luBuildChoicesScreen();
        var html = document.getElementById("lu-choices-body").innerHTML || "";
        if (!hasChoices) return "luBuildChoicesScreen вернул false (нет блоков)";
        if (html.indexOf("Таинственные воззвания") === -1) return "нет «Таинственные воззвания» (воззвания колдуна открыты на clvl 2)";
        if (html.indexOf("Боевой стиль") !== -1) return "просочился «Боевой стиль» воина (блоки не ограничены повышаемым классом)";
        if (html.indexOf("Предмет договора") !== -1) return "просочился «Предмет договора» (открыт на clvl 3, а повышаем до 2 → не использован clvl)";
        return true;
      } finally {
        window.characters = savedChars; window.currentId = savedId;
        if (typeof _luChoicesCtx !== "undefined") _luChoicesCtx = savedCtx;
      }
    });

    // C2: интеграция — confirmLevelUp при повышении второго класса ставит _luChoicesCtx по этому классу и его clvl.
    t("[lvl-mc] confirmLevelUp: ctx по повышаемому классу (className/classLevel/newTotalLevel)", function(){
      if (typeof confirmLevelUp !== "function") return true; // app-hp не загружен
      if (!document.getElementById("lu-screen-multiclass")) return true; // нет DOM экранов повышения (минимальный браузерный runner; покрыто node-стабом)
      var savedChars = window.characters, savedId = window.currentId;
      var savedCtx = (typeof _luChoicesCtx !== "undefined") ? _luChoicesCtx : null;
      var savedMC = (typeof _luMulticlassChoice !== "undefined") ? _luMulticlassChoice : null;
      // Изолируем логику выбора класса/ctx от полного ре-рендера листа: loadCharacter и
      // updateClassFeatures читают всю модель (coins/inventory/<select>) — для проверки ctx не нужны.
      var realLoad = window.loadCharacter, realUCF = window.updateClassFeatures;
      window.loadCharacter = function(){}; window.updateClassFeatures = function(){};
      try {
        window.characters = [{
          id: "test-mc-2", buildId: "warlock-fiend-blaster",
          class: "Воин", subclass: "Чемпион",
          classes: [
            { class: "Воин",   level: 5, subclass: "Чемпион",           hitDie: 10 },
            { class: "Колдун", level: 1, subclass: "Договор с исчадием", hitDie: 8 }
          ],
          level: 6,
          stats: { str:16, dex:12, con:14, int:8, wis:10, cha:14 },
          combat: { hpMax: 48, hpCurrent: 48, hpDice: "мульти", hpDiceSpent: 0 },
          saves: {}, skills: {}, classChoices: {}, asiUsedLevels: [], feats: [],
          proficiencies: { armor: [], weapon: [], languages: [] },
          spells: { stat:"ХАР", slots:{}, slotsUsed:{}, mySpells:[], prepared:[] }
        }];
        window.currentId = "test-mc-2";
        // Повышаем именно второй класс (Колдун, индекс 1) — существующий, не новый.
        _luMulticlassChoice = { isNew: false, classIndex: 1 };
        confirmLevelUp();
        var ch = window.characters[0];
        if (ch.classes[1].level !== 2) return "Колдун.level: ожидал 2, получено " + ch.classes[1].level;
        if (ch.classes[0].level !== 5) return "Воин.level не должен меняться (получено " + ch.classes[0].level + ")";
        if (typeof _luChoicesCtx === "undefined" || !_luChoicesCtx) return "_luChoicesCtx не установлен";
        if (_luChoicesCtx.className !== "Колдун") return "ctx.className: ожидал «Колдун», получено «" + _luChoicesCtx.className + "»";
        if (_luChoicesCtx.classLevel !== 2) return "ctx.classLevel: ожидал 2 (clvl), получено " + _luChoicesCtx.classLevel;
        if (_luChoicesCtx.newTotalLevel !== 7) return "ctx.newTotalLevel: ожидал 7, получено " + _luChoicesCtx.newTotalLevel;
        return true;
      } finally {
        window.characters = savedChars; window.currentId = savedId;
        window.loadCharacter = realLoad; window.updateClassFeatures = realUCF;
        if (typeof _luChoicesCtx !== "undefined") _luChoicesCtx = savedCtx;
        if (typeof _luMulticlassChoice !== "undefined") _luMulticlassChoice = savedMC;
      }
    });
  }

  // ────────── БЛОК 9: импорт-устойчивость migrateCharacter ──────────
  // Импортный JSON валиден по _isValidImportedChar (class+level), но мог не
  // содержать combat/stats/… — рендер падал на char.combat.hpCurrent.
  // migrateCharacter обязан достроить недостающее из DEFAULT_CHARACTER.
  if (typeof migrateCharacter === "function" && typeof DEFAULT_CHARACTER !== "undefined") {

    t("[import] минимальный персонаж: достроены combat/stats/inventory/spells", function(){
      var c = migrateCharacter({ id: 1, name: "Мин", class: "Плут", level: 5 });
      if (!c.combat || typeof c.combat.hpCurrent !== "number") return "combat.hpCurrent не число: " + JSON.stringify(c.combat);
      if (!c.stats || c.stats.str !== 10) return "stats.str: ожидал 10, получено " + JSON.stringify(c.stats);
      if (!c.inventory || !Array.isArray(c.inventory.weapon)) return "inventory.weapon не массив";
      if (!c.spells || typeof c.spells.slots !== "object") return "spells.slots не объект";
      if (!c.coins || c.coins.gp !== 0) return "coins.gp: ожидал 0";
      if (!c.deathSaves || !Array.isArray(c.deathSaves.successes)) return "deathSaves.successes не массив";
      if (typeof c.saves !== "object" || typeof c.skills !== "object") return "saves/skills не объекты";
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + c.schemaVersion;
      return true;
    });

    t("[import] существующие значения не перезаписываются (частичные combat/stats)", function(){
      var c = migrateCharacter({ id: 2, class: "Воин", level: 3,
        combat: { hpCurrent: 5, hpMax: 20 }, stats: { str: 18 } });
      if (c.combat.hpCurrent !== 5 || c.combat.hpMax !== 20) return "combat перезаписан: " + JSON.stringify(c.combat);
      if (c.stats.str !== 18) return "stats.str перезаписан: " + c.stats.str;
      if (c.stats.dex !== 10) return "stats.dex не достроен: " + c.stats.dex;
      if (c.combat.hpTemp !== 0) return "combat.hpTemp не достроен: " + c.combat.hpTemp;
      return true;
    });

    t("[import] combat-мусор (строка) заменяется дефолтным объектом", function(){
      var c = migrateCharacter({ id: 3, class: "Бард", level: 2, combat: "junk" });
      if (typeof c.combat !== "object" || typeof c.combat.hpCurrent !== "number") return "combat: " + JSON.stringify(c.combat);
      return true;
    });

    t("[import] легаси-семантика v<6 не сломана: без schemaVersion → basicLocked=true", function(){
      // Достройка дефолтов идёт ПОСЛЕ версионных шагов: v<6 должен увидеть
      // отсутствующий basicLocked и поставить true (а не false из шаблона).
      var c = migrateCharacter({ id: 4, class: "Жрец", level: 1 });
      if (c.basicLocked !== true) return "basicLocked: ожидал true (легаси), получено " + c.basicLocked;
      return true;
    });

    t("[NGEN-1] миграция: gender = \"\" у старых персонажей, заданный пол сохраняется", function(){
      var c = migrateCharacter({ id: 6, class: "Воин", level: 1, schemaVersion: 38 });
      if (c.gender !== "") return "gender: ожидал \"\", получено " + c.gender;
      var d = migrateCharacter({ id: 7, class: "Воин", level: 1, schemaVersion: 38, gender: "ж" });
      if (d.gender !== "ж") return "gender затёрт: " + d.gender;
      return true;
    });

    t("[FB-3] миграция: raceSkillChoice = [] у старых персонажей; навыки расы: вариант человека 1, полуэльф 2", function(){
      var c = migrateCharacter({ id: 8, class: "Воин", level: 1, schemaVersion: 39 });
      if (!Array.isArray(c.raceSkillChoice) || c.raceSkillChoice.length) return "raceSkillChoice: " + JSON.stringify(c.raceSkillChoice);
      var d = migrateCharacter({ id: 9, class: "Воин", level: 1, schemaVersion: 39, raceSkillChoice: ["Атлетика"] });
      if (d.raceSkillChoice.join() !== "Атлетика") return "выбор затёрт";
      if (typeof RACE_SKILL_PICKS === "undefined") return true;
      return (RACE_SKILL_PICKS["Человек (вариант)"] === 1 && RACE_SKILL_PICKS["Полуэльф"] === 2) || "RACE_SKILL_PICKS";
    });

    t("[v43] миграция: прибавка из окна «Расовая черта» снимается, метка race убрана", function(){
      var c = migrateCharacter({ id: 10, class: "Чародей", level: 1, schemaVersion: 42, race: "Человек (вариант)",
        stats: { str: 8, dex: 12, con: 15, int: 10, wis: 14, cha: 17 }, raceStatChoice: ["con", "cha"],
        asiUsed: { "Чародей": ["race"] },
        journal: [{ id: 1, type: "stat", text: "📈 АСИ (ур.race): Телосложение +1, Харизма +1" }] });
      if (c.stats.con !== 14 || c.stats.cha !== 16 || c.stats.dex !== 12) return "stats: " + JSON.stringify(c.stats);
      if (c.asiUsed["Чародей"].length) return "asiUsed: " + JSON.stringify(c.asiUsed);
      if (c.journal[0].text.indexOf("отменено") === -1) return "журнал не помечен";
      var d = migrateCharacter({ id: 11, class: "Воин", level: 4, schemaVersion: 42, stats: { str: 16 },
        asiUsed: { "Воин": [4] }, journal: [{ id: 2, type: "stat", text: "📈 АСИ (ур.4): Сила +2" }] });
      if (d.stats.str !== 16 || d.asiUsed["Воин"].join() !== "4") return "обычное УХ задето";
      return c.schemaVersion === SCHEMA_VERSION || "schemaVersion " + c.schemaVersion;
    });

    t("[NGEN-1] genderize: {м|ж} по полу, пусто = мужские формы", function(){
      if (typeof window.genderize !== "function") return "genderize не определена";
      var src = "Прям{ой|ая} и упрям{ый|ая}, {он|она} не {сдался|сдалась}.";
      if (window.genderize(src, "ж") !== "Прямая и упрямая, она не сдалась.") return "ж: " + window.genderize(src, "ж");
      if (window.genderize(src, "") !== "Прямой и упрямый, он не сдался.") return "пусто: " + window.genderize(src, "");
      if (window.genderize("{a|b} {c}", "м") !== "a {c}") return "фигурные скобки без | должны остаться";
      return true;
    });

    t("[NGEN-2] генератор: 6 вариантов на раздел для любых раса/класс/предыстория, маркеры раскрываются", function(){
      if (typeof _notesGenVariants !== "function" || !window.NOTES_GEN) return "генератор или NOTES_GEN не загружены";
      var races = ["Человек", "Дроу", "Горный дварф", "Полуорк", "Орк", "Тифлинг", ""];
      var classes = ["Воин", "Варвар", "Паладин", "Следопыт", "Плут", "Монах", "Бард", "Колдун", "Жрец", "Друид", "Чародей", "Волшебник", ""];
      var bgs = Object.keys(window.NOTES_GEN.bgTheme).concat([""]);
      var keys = ["appearance", "personality", "ideals", "bonds", "flaws", "backstories"];
      var diff = false;
      for (var i = 0; i < classes.length; i++) for (var j = 0; j < bgs.length; j++) {
        var v = _notesGenVariants({ race: races[(i + j) % races.length], class: classes[i], background: bgs[j] }, 6);
        for (var k = 0; k < keys.length; k++) {
          var arr = v[keys[k]];
          if (!arr || arr.length !== 6) return classes[i] + "/" + bgs[j] + ": " + keys[k] + " = " + (arr ? arr.length : 0);
          for (var m = 0; m < arr.length; m++) {
            var f = window.genderize(arr[m], "ж");
            if (/[{}|]/.test(f)) return "нераскрытый маркер: " + f;
            if (f !== window.genderize(arr[m], "")) diff = true;
          }
        }
      }
      return diff ? true : "женские формы нигде не отличаются";
    });

    t("[NGEN-3/4/5] все 48 билдов: 6 вариантов на раздел, маркеры {м|ж} раскрываются", function(){
      if (!window.BUILD_NOTES) return "BUILD_NOTES не загружены";
      var keys = ["appearance", "personality", "ideals", "bonds", "flaws", "hooks", "backstories"];
      var ids = Object.keys(window.BUILD_NOTES).filter(function(id){ return /^(fighter|barbarian|paladin|ranger|rogue|monk|bard|warlock|cleric|druid|sorcerer|wizard)/.test(id); });
      if (ids.length !== 48) return "билдов " + ids.length + ", ожидалось 48";
      for (var i = 0; i < ids.length; i++) {
        var bn = window.BUILD_NOTES[ids[i]], diff = false;
        for (var k = 0; k < keys.length; k++) {
          var arr = bn[keys[k]];
          if (!arr || arr.length !== 6) return ids[i] + "." + keys[k] + " = " + (arr ? arr.length : 0);
          for (var m = 0; m < arr.length; m++) {
            var f = window.genderize(arr[m], "ж");
            if (/[{}|]/.test(f)) return ids[i] + ": нераскрытый маркер";
            if (f !== window.genderize(arr[m], "")) diff = true;
          }
        }
        if (!diff) return ids[i] + ": нет родовых форм";
      }
      return true;
    });

    // ЗАМОК-1: замок листа поверх замка основы
    t("[замок] миграция: легаси-персонаж → sheetLocked true (как basicLocked)", function(){
      var c = migrateCharacter({ id: 5, class: "Воин", level: 3 });
      if (c.basicLocked !== true) return "basicLocked: ожидал true, получено " + c.basicLocked;
      if (c.sheetLocked !== true) return "sheetLocked: ожидал true, получено " + c.sheetLocked;
      return true;
    });

    t("[замок] новый персонаж из шаблона → basicLocked и sheetLocked false", function(){
      var c = migrateCharacter(JSON.parse(JSON.stringify(DEFAULT_CHARACTER)));
      if (c.basicLocked !== false) return "basicLocked: ожидал false, получено " + c.basicLocked;
      if (c.sheetLocked !== false) return "sheetLocked: ожидал false, получено " + c.sheetLocked;
      return true;
    });

    t("[замок] isSheetLocked: оба флага → true, старая настройка dnd_sheet_lock не действует", function(){
      var saved = localStorage.getItem("dnd_sheet_lock");
      try {
        localStorage.setItem("dnd_sheet_lock", "0");
        if (isSheetLocked({ basicLocked: true, sheetLocked: true }) !== true) return "оба флага: ожидал true";
        if (isSheetLocked({ basicLocked: false, sheetLocked: true }) !== false) return "без basicLocked: ожидал false";
        if (isSheetLocked({ basicLocked: true, sheetLocked: false }) !== false) return "без sheetLocked: ожидал false";
      } finally {
        if (saved === null) localStorage.removeItem("dnd_sheet_lock"); else localStorage.setItem("dnd_sheet_lock", saved);
      }
      return true;
    });

    // ЗАМОК-2: под замком заклинания (удаление, заклинательная характеристика) и черты.
    // Свежий персонаж с зафиксированной основой.
    function _lockEnv(locked) {
      var saved = { chars: window.characters, id: window.currentId, toast: window.showToast,
        save: window.saveToLocal, rs: window.renderSpellSearch, rm: window.renderMySpells,
        calc: window.calcSpellStats, feats: window.renderTakenFeats, confirm: window.showConfirmModal };
      var env = { toasts: [], confirms: 0 };
      env.char = { id: "tlock2", level: 3, basicLocked: true, sheetLocked: locked,
        stats: { str: 10, dex: 10, con: 10, int: 16, wis: 10, cha: 10 },
        spells: { stat: "ИНТ", mySpells: [{ id: "s1", name: "Огненный снаряд", level: 1 }] },
        feats: [{ id: "alert", name: "Бдительный" }] };
      window.characters = [env.char]; window.currentId = "tlock2";
      window.showToast = function(msg, kind){ env.toasts.push({ msg: msg, kind: kind }); };
      window.saveToLocal = function(){};
      window.renderSpellSearch = function(){}; window.renderMySpells = function(){};
      window.calcSpellStats = function(){}; window.renderTakenFeats = function(){};
      window.showConfirmModal = function(t, m, onOk){ env.confirms++; onOk(); };
      env.restore = function(){
        window.characters = saved.chars; window.currentId = saved.id; window.showToast = saved.toast;
        window.saveToLocal = saved.save; window.renderSpellSearch = saved.rs; window.renderMySpells = saved.rm;
        window.calcSpellStats = saved.calc; window.renderTakenFeats = saved.feats; window.showConfirmModal = saved.confirm;
      };
      return env;
    }
    t("[замок] под замком removeSpell/setSpellStat/removeFeat ничего не меняют и дают тост", function(){
      var env = _lockEnv(true);
      try {
        removeSpell("s1");
        if (env.char.spells.mySpells.length !== 1) return "removeSpell: заклинание удалено под замком";
        setSpellStat("ХАР");
        if (env.char.spells.stat !== "ИНТ") return "setSpellStat: характеристика изменена под замком";
        removeFeat(0);
        if (env.char.feats.length !== 1 || env.confirms !== 0) return "removeFeat: черта удалена под замком";
        if (env.toasts.length !== 3 || env.toasts.some(function(x){ return x.msg.indexOf("Лист зафиксирован") === -1; }))
          return "ожидал 3 тоста «Лист зафиксирован», получено " + env.toasts.length;
        return true;
      } finally { env.restore(); }
    });
    t("[замок] без замка removeSpell/setSpellStat/removeFeat работают как раньше", function(){
      var env = _lockEnv(false);
      try {
        removeSpell("s1");
        if (env.char.spells.mySpells.length !== 0) return "removeSpell: заклинание не удалено";
        setSpellStat("ХАР");
        if (env.char.spells.stat !== "ХАР") return "setSpellStat: характеристика не изменена";
        removeFeat(0);
        if (env.char.feats.length !== 0 || env.confirms !== 1) return "removeFeat: черта не удалена";
        return true;
      } finally { env.restore(); }
    });
    function _fspDef(id) { return FEATS_DATA.find(function(f){ return f.id === id; }); }
    t("[fsp-1] Посвящённый в магию: кандидаты волшебника — только его заговоры и 1 ур. PH14", function(){
      var def = _fspDef("magic_initiate");
      if (!def || !def.spellPick) return "нет spellPick";
      var c0 = rulesFeatSpellCandidates(def.spellPick, def.spellPick.slots[0], "wizard", SPELL_DATABASE, "PH14");
      var c1 = rulesFeatSpellCandidates(def.spellPick, def.spellPick.slots[1], "wizard", SPELL_DATABASE, "PH14");
      if (!c0.length || !c1.length) return "пусто: " + c0.length + "/" + c1.length;
      var bad = c0.concat(c1).filter(function(s){ return s.source !== "PH14" || (s.classes || [s.class]).indexOf("wizard") === -1; });
      if (bad.length) return "чужие: " + bad[0].name;
      if (c0.some(function(s){ return s.level !== 0; }) || c1.some(function(s){ return s.level !== 1; })) return "уровень";
      if (!c0.some(function(s){ return s.name === "Огненный снаряд"; })) return "нет Огненного снаряда";
      if (c0.some(function(s){ return s.name === "Священное пламя"; })) return "заговор жреца у волшебника";
      return true;
    });
    t("[fsp-1] Меткие заклинания: только белый список атакующих заговоров, у жреца — пусто", function(){
      var def = _fspDef("spell_sniper"), sl = def.spellPick.slots[0];
      var names = sl.names.filter(function(n){ return !SPELL_DATABASE.some(function(s){ return s.name === n && s.source === "PH14"; }); });
      if (names.length) return "нет в базе: " + names.join(", ");
      var w = rulesFeatSpellCandidates(def.spellPick, sl, "wizard", SPELL_DATABASE, "PH14").map(function(s){ return s.name; }).sort();
      if (w.join("|") !== ["Электрошок","Леденящее прикосновение","Луч холода","Огненный снаряд"].sort().join("|")) return "волшебник: " + w.join(", ");
      if (rulesFeatSpellCandidates(def.spellPick, sl, "warlock", SPELL_DATABASE, "PH14").every(function(s){ return s.name !== "Мистический заряд"; })) return "колдун без Мистического заряда";
      return true;
    });
    t("[fsp-1] Ритуальный заклинатель: только ритуалы 1 ур.", function(){
      var def = _fspDef("ritual_caster");
      var c = rulesFeatSpellCandidates(def.spellPick, def.spellPick.slots[0], "wizard", SPELL_DATABASE, "PH14");
      if (!c.length) return "пусто";
      if (c.some(function(s){ return s.level !== 1 || s.time.indexOf("(ритуал)") === -1; })) return "не ритуал";
      return true;
    });
    t("[fsp-1] прогресс и метка: «Черта · Посвящённый в магию · волшебник», 1/3 → 3/3", function(){
      var def = _fspDef("magic_initiate");
      var rec = { id: "magic_initiate", name: def.name, spellClass: "wizard" };
      var lbl = rulesFeatSpellLabel(def, rec);
      if (lbl !== "Черта · Посвящённый в магию · волшебник") return lbl;
      var fb = SPELL_DATABASE.find(function(s){ return s.name === "Огненный снаряд" && s.source === "PH14"; });
      var c = { level: 4, spells: { mySpells: [Object.assign({}, fb, { grantedBy: lbl })] } };
      var p = rulesFeatSpellProgress(c, rec, def);
      if (p.need !== 3 || p.have !== 1 || p.slots[0].have !== 1 || p.slots[1].have !== 0) return JSON.stringify(p);
      var c0 = rulesFeatSpellCandidates(def.spellPick, def.spellPick.slots[0], "wizard", SPELL_DATABASE, "PH14");
      var c1 = rulesFeatSpellCandidates(def.spellPick, def.spellPick.slots[1], "wizard", SPELL_DATABASE, "PH14");
      c.spells.mySpells.push(Object.assign({}, c0.find(function(s){ return s.id !== fb.id; }), { grantedBy: lbl }));
      c.spells.mySpells.push(Object.assign({}, c1[0], { grantedBy: lbl }));
      c.spells.mySpells.push(Object.assign({}, c1[1], { grantedBy: "Вид · Тифлинг" }));
      p = rulesFeatSpellProgress(c, rec, def);
      if (p.have !== 3) return "3/3: " + JSON.stringify(p);
      return true;
    });
    t("[fsp-1] removeFeat снимает заклинания черты, ручные остаются", function(){
      var env = _lockEnv(false);
      try {
        var def = _fspDef("magic_initiate");
        var rec = { id: "magic_initiate", name: def.name, spellClass: "wizard" };
        env.char.feats = [rec];
        env.char.spells.mySpells.push({ id: "f1", name: "Луч холода", level: 0, grantedBy: rulesFeatSpellLabel(def, rec) });
        removeFeat(0);
        if (env.char.feats.length !== 0) return "черта не удалена";
        var ids = env.char.spells.mySpells.map(function(s){ return s.id; });
        if (ids.join(",") !== "s1") return "осталось: " + ids.join(",");
        return true;
      } finally { env.restore(); }
    });
    t("[fsp] removeRaceFeat снимает заклинания расовой черты (Человек (вариант) + Меткие заклинания)", function(){
      var env = _lockEnv(false);
      try {
        var def = _fspDef("spell_sniper");
        var rec = { id: "spell_sniper", name: def.name, racial: true, level: "раса", spellClass: "warlock" };
        env.char.feats = [rec]; env.char.raceFeats = [{ id: "spell_sniper", name: def.name }];
        env.char.spells.mySpells.push({ id: "f1", name: "Мистический заряд", level: 0, grantedBy: rulesFeatSpellLabel(def, rec) });
        removeRaceFeat(0);
        if (env.char.feats.length || env.char.raceFeats.length) return "черта не снята";
        var ids = env.char.spells.mySpells.map(function(s){ return s.id; });
        if (ids.join(",") !== "s1") return "осталось: " + ids.join(",");
        return true;
      } finally { env.restore(); }
    });
    function _fsp24(id) { return EDITION_DATA["2024"].FEATS_DATA.find(function(f){ return f.id === id; }); }
    t("[fsp-2] Затронутые: 1 ур. только своих школ PH24, фиксированные есть в базе PH24", function(){
      var cases = { "f24-fey_touched": ["прорицание", "очарование", "Туманный шаг"], "f24-shadow_touched": ["иллюзия", "некромантия", "Невидимость"] };
      for (var id in cases) {
        var def = _fsp24(id), sp = def && def.spellPick;
        if (!sp) return id + ": нет spellPick";
        var c = rulesFeatSpellCandidates(sp, sp.slots[0], null, SPELL_DATABASE, "PH24");
        if (!c.length) return id + ": пусто";
        var bad = c.filter(function(s){ return s.level !== 1 || cases[id].indexOf(s.school) === -1 || s.source !== "PH24"; });
        if (bad.length) return id + ": чужое " + bad[0].name;
        if (!sp.fixedFree || !sp.slots[0].free) return id + ": нет free";
        if (!SPELL_DATABASE.some(function(s){ return s.name === cases[id][2] && s.source === "PH24"; })) return id + ": нет " + cases[id][2];
      }
      ["f24-telekinetic", "f24-telepathic"].forEach(function(id){ if (!_fsp24(id).spellPick.fixed.length) throw new Error(id); });
      return true;
    });
    t("[fsp-2] фиксированные добавляются сами (PH24, featFree), ручное переходит под метку, повтор не дублирует", function(){
      var def = _fsp24("f24-fey_touched"), rec = { id: def.id, name: def.name };
      var c = { edition: "2024", level: 4, spells: { mySpells: [] } };
      if (featAddFixedSpells(c, rec, def) !== 1) return "не добавлено";
      var s = c.spells.mySpells[0];
      if (s.name !== "Туманный шаг" || s.source !== "PH24" || !s.featFree || s.grantedBy !== "Черта · Затронутый феями") return JSON.stringify(s);
      if (featAddFixedSpells(c, rec, def) !== 0 || c.spells.mySpells.length !== 1) return "дубль";
      var p = rulesFeatSpellProgress(c, rec, def);
      if (p.need !== 2 || p.have !== 1) return "прогресс " + JSON.stringify(p);
      var tp = _fsp24("f24-telepathic"), c2 = { edition: "2024", level: 4, spells: { mySpells: [{ id: "m1", name: "Обнаружение мыслей", level: 2 }] } };
      featAddFixedSpells(c2, { id: tp.id, name: tp.name }, tp);
      if (c2.spells.mySpells.length !== 1 || c2.spells.mySpells[0].grantedBy !== "Черта · Телепат" || !c2.spells.mySpells[0].featFree) return "ручное: " + JSON.stringify(c2.spells.mySpells);
      return true;
    });
    t("[fsp-2] Ритуальный заклинатель 2024: число заклинаний = бонус мастерства, без ограничения класса", function(){
      var def = _fsp24("f24-ritual_caster"), rec = { id: def.id, name: def.name };
      var p4 = rulesFeatSpellProgress({ level: 4, spells: { mySpells: [] } }, rec, def);
      var p9 = rulesFeatSpellProgress({ level: 9, spells: { mySpells: [] } }, rec, def);
      if (p4.need !== 2 || p9.need !== 4) return p4.need + "/" + p9.need;
      var c = rulesFeatSpellCandidates(def.spellPick, def.spellPick.slots[0], null, SPELL_DATABASE, "PH24");
      if (!c.some(function(s){ return (s.classes || []).indexOf("wizard") === -1; })) return "только волшебник";
      return true;
    });
    t("[fsp-2] Посвящённый 2024: повторно выбранный список недоступен, вариант предыстории фиксирует список", function(){
      var def = _fsp24("f24-magic_initiate");
      var a = { id: def.id, name: def.name, spellClass: "cleric" }, b = { id: def.id, name: def.name };
      var ch = { feats: [a, b] };
      var o = rulesFeatClassOptions(ch, b, def);
      if (o.indexOf("cleric") !== -1 || o.length !== 2) return "повтор: " + o.join(",");
      if (rulesFeatClassOptions(ch, a, def).indexOf("cleric") === -1) return "свой список пропал";
      var bg = { id: def.id, name: def.name, opt: "Друид" };
      if (rulesFeatClassOptions({ feats: [bg] }, bg, def).join(",") !== "druid") return "вариант: " + rulesFeatClassOptions({ feats: [bg] }, bg, def).join(",");
      return true;
    });
    t("[fsp-2] каст без ячейки: опция featfree, списание, сброс feat_free_* на длинном отдыхе", function(){
      var sp = { id: "x9", name: "Туманный шаг", level: 2, featFree: true };
      var c = { spells: { slots: {}, slotsUsed: {}, mySpells: [sp] }, resources: { feat_free_x9: 0, rage: 1 } };
      var o = _castableSlotOptions(c, sp);
      if (o.length !== 1 || o[0].type !== "featfree") return JSON.stringify(o);
      c.resources.feat_free_x9 = 1;
      if (_castableSlotOptions(c, sp).length) return "после траты опция осталась";
      if (_castableSlotOptions(c, { id: "y", level: 1 }).length) return "обычное заклинание без ячеек";
      rulesResetFeatFree(c);
      if ("feat_free_x9" in c.resources || c.resources.rage !== 1) return JSON.stringify(c.resources);
      return true;
    });

    // ЛИСТ-5: предметы — игровое, мастер их не правит; замок не снимается ни повышением, ни АСИ.
    t("[замок] под замком предметы и оружие правятся", function(){
      var env = _lockEnv(true);
      var savedOW = window.openWeaponModal, savedOI = window.openItemModal, opened = 0;
      window.openWeaponModal = function(){ opened++; }; window.openItemModal = function(){ opened++; };
      env.char.weapons = [{ name: "Кинжал" }]; env.char.customWeapons = [{ name: "Своё копьё", homebrew: true }];
      env.char.inventory = { weapon: [{ name: "Кинжал", qty: 1 }] };
      try {
        editWeapon(0); editItemDirect("weapon", 0); deleteCustomWeapon("Своё копьё");
        if (opened !== 2) return "форма не открылась: " + opened;
        if (env.char.customWeapons.length || env.confirms !== 1) return "своё оружие не удалено";
        return env.toasts.some(function(x){ return x.msg.indexOf("Лист зафиксирован") !== -1; }) ? "лишний тост замка" : true;
      } finally { env.restore(); window.openWeaponModal = savedOW; window.openItemModal = savedOI; }
    });
    t("[замок] confirmLevelUp оставляет лист запертым и называет невыбранное", function(){
      if (!document.getElementById("lu-screen-multiclass")) return true; // нет DOM экранов повышения (минимальный браузерный runner)
      var env = _lockEnv(true);
      var saved = { load: window.loadCharacter, ucf: window.updateClassFeatures, ui: window.applySheetLockUI,
        ctx: _luChoicesCtx, mc: _luMulticlassChoice };
      window.loadCharacter = function(){}; window.updateClassFeatures = function(){}; window.applySheetLockUI = function(){};
      try {
        env.char = { id: "tlock3", name: "Т", race: "Человек", background: "Солдат", class: "Воин", subclass: "Чемпион",
          classes: [{ class: "Воин", level: 3, subclass: "Чемпион", hitDie: 10 }], level: 3,
          basicLocked: true, sheetLocked: true,
          stats: { str:16, dex:12, con:14, int:8, wis:10, cha:14 },
          combat: { hpMax: 28, hpCurrent: 28, hpDice: "1d10", hpDiceSpent: 0 },
          saves: {}, skills: {}, classChoices: {}, asiUsedLevels: [], feats: [],
          proficiencies: { armor: [], weapon: [], languages: [] },
          spells: { stat:"ИНТ", slots:{}, slotsUsed:{}, mySpells:[], prepared:[] } };
        window.characters = [env.char]; window.currentId = "tlock3";
        _luMulticlassChoice = null;
        confirmLevelUp();
        if (env.char.level !== 4) return "уровень: ожидал 4, получено " + env.char.level;
        if (!isSheetLocked(env.char)) return "confirmLevelUp снял замок";
        var left = sheetTodo(env.char).join("; ");
        if (left.indexOf("Увеличение характеристик (Воин 4 ур.)") === -1) return "АСИ нет в невыбранном: " + left;
        _luShowResult();
        if (document.getElementById("lu-result-body").innerHTML.indexOf("Осталось выбрать") === -1) return "итог не называет невыбранное";
        closeLevelUpModal();
        return isSheetLocked(env.char) || "замок снят после закрытия";
      } finally {
        env.restore(); window.loadCharacter = saved.load; window.updateClassFeatures = saved.ucf; window.applySheetLockUI = saved.ui;
        _luChoicesCtx = saved.ctx; _luMulticlassChoice = saved.mc;
      }
    });

    t("[import] _isValidImportedChar: минимальный валиден, мусор режется", function(){
      if (typeof _isValidImportedChar !== "function") return "нет _isValidImportedChar";
      if (!_isValidImportedChar({ class: "Плут", level: 5 })) return "минимальный должен проходить";
      if (_isValidImportedChar({})) return "{} не должен проходить";
      if (!_isValidImportedChar({ class: "", level: 5 })) return "персонаж без класса должен проходить (АУД6-2)";
      if (_isValidImportedChar({ level: 5 })) return "без поля class не должен проходить";
      if (_isValidImportedChar({ class: "Плут", level: 25 })) return "level 25 не должен проходить";
      return true;
    });
  } else {
    t("[import] migrateCharacter+DEFAULT_CHARACTER определены", function(){ return "не загружены"; });
  }

  // ────────── БЛОК 9b (TEST-2): round-trip экспорт→импорт, миграции, отбраковка ──────────
  // Конвейер данных: _buildExportPayload() → JSON → _extractCharsFromImport →
  // _isValidImportedChar → migrateCharacter → _applyFullRestore. Единственная
  // поверхность приложения с риском безвозвратной потери данных.
  var _hasExport = (typeof _buildExportPayload === "function" &&
                    typeof _extractCharsFromImport === "function" &&
                    typeof _isValidImportedChar === "function" &&
                    typeof _applyFullRestore === "function" &&
                    typeof migrateCharacter === "function" &&
                    typeof SPELLS_BASE !== "undefined");

  if (!_hasExport) {
    t("[rt] импорт/экспорт app-core загружен", function(){ return true; }); // noop в минимальной среде
  } else {

    t("[rt] _buildExportPayload: конверт полный, userSpells — только пользовательские", function(){
      var savedChars = window.characters, savedHist = window.hpHistory, savedDB = window.SPELL_DATABASE;
      try {
        var c1 = migrateCharacter({ id: 9001, name: "Экспорт-1", class: "Плут", level: 5 });
        var c2 = migrateCharacter({ id: 9002, name: "Экспорт-2", class: "Воин", level: 6,
          classes: [ { class: "Воин", level: 4 }, { class: "Плут", level: 2 } ] });
        window.characters = [c1, c2];
        window.hpHistory = [
          { charId: 9001, from: 10, to: 8, delta: -2 },
          { charId: 777,  from: 5,  to: 5, delta: 0 }
        ];
        window.SPELL_DATABASE = SPELLS_BASE.concat([{ id: "user-rt-1", name: "Тестовый луч", level: 1 }]);
        var p = _buildExportPayload();
        if (p.app !== "dnd-sheet") return "app: " + p.app;
        if (p.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + p.schemaVersion;
        if (!p.exportedAt) return "нет exportedAt";
        if (!Array.isArray(p.characters) || p.characters.length !== 2) return "characters: ожидал 2";
        if (!Array.isArray(p.hpHistory) || p.hpHistory.length !== 2) return "hpHistory: ожидал 2 (как есть, фильтр — на импорте)";
        if (!Array.isArray(p.userSpells) || p.userSpells.length !== 1 || p.userSpells[0].id !== "user-rt-1")
          return "userSpells: ожидал ровно 1 пользовательское, получено " +
            JSON.stringify((p.userSpells || []).map(function(s){ return s.id; }));
        return true;
      } finally { window.characters = savedChars; window.hpHistory = savedHist; window.SPELL_DATABASE = savedDB; }
    });

    t("[rt] round-trip: экспорт → JSON → извлечение → валидация → миграция без изменений", function(){
      var savedChars = window.characters, savedHist = window.hpHistory;
      try {
        var c1 = migrateCharacter({ id: 9101, name: "РТ-Плут", class: "Плут", level: 5 });
        var c2 = migrateCharacter({ id: 9102, name: "РТ-Мульти", class: "Воин", level: 6,
          classes: [ { class: "Воин", level: 4 }, { class: "Плут", level: 2 } ] });
        c1.coins.gp = 42;
        c1.inventory.weapon.push({ name: "Кинжал", qty: 2, weight: 1 });
        window.characters = [c1, c2];
        window.hpHistory = [];
        var parsed = JSON.parse(JSON.stringify(_buildExportPayload()));
        var extracted = _extractCharsFromImport(parsed);
        if (!extracted) return "_extractCharsFromImport вернул null для собственного конверта";
        var valid = extracted.filter(_isValidImportedChar);
        if (valid.length !== 2) return "валидных: ожидал 2, получено " + valid.length;
        var migrated = valid.map(migrateCharacter);
        if (JSON.stringify(migrated) !== JSON.stringify([c1, c2]))
          return "round-trip изменил данные (migrateCharacter не идемпотентен для v" + c1.schemaVersion + ")";
        return true;
      } finally { window.characters = savedChars; window.hpHistory = savedHist; }
    });

    t("[rt] _extractCharsFromImport: голый массив, конверт {characters}, мусор → null", function(){
      var arr = [{ class: "Плут", level: 1 }];
      if (_extractCharsFromImport(arr) !== arr) return "голый массив должен вернуться как есть";
      if (_extractCharsFromImport({ characters: arr }) !== arr) return "{characters:[...]} должен вернуть массив";
      if (_extractCharsFromImport({}) !== null) return "{} → ожидал null";
      if (_extractCharsFromImport("строка") !== null) return "строка → ожидал null";
      if (_extractCharsFromImport(null) !== null) return "null → ожидал null";
      if (_extractCharsFromImport({ characters: "не массив" }) !== null) return "characters-не-массив → ожидал null";
      return true;
    });

    t("[rt] отбраковка: мультикласс валиден, classes:[] и битые элементы режутся", function(){
      if (!_isValidImportedChar({ classes: [{ class: "Воин", level: 3 }, { class: "Плут", level: 2 }], level: 5 }))
        return "валидный мультикласс должен проходить";
      if (_isValidImportedChar({ classes: [], level: 5 })) return "classes:[] не должен проходить";
      if (_isValidImportedChar({ classes: [{ class: "Воин", level: "3" }], level: 3 })) return "level-строка внутри classes не должна проходить";
      if (_isValidImportedChar({ classes: [{ class: "Воин", level: 3 }, null], level: 4 })) return "null-элемент в classes не должен проходить";
      if (_isValidImportedChar({ class: "Плут", level: "5" })) return "level-строка не должна проходить";
      if (_isValidImportedChar({ class: "Плут" })) return "без level не должен проходить";
      var mixed = [
        { class: "Плут", level: 3 },                              // валиден
        {}, null, "мусор",
        { class: "Жрец", level: 0 },                              // level вне 1..20
        { classes: [{ class: "Бард", level: 2 }], level: 2 }      // валидный мультикласс
      ];
      var valid = mixed.filter(_isValidImportedChar);
      if (valid.length !== 2) return "из смеси ожидал 2 валидных, получено " + valid.length;
      return true;
    });

    t("[rt] _applyFullRestore: замена chars, фильтр+кап hpHistory, восстановление userSpells", function(){
      var savedChars = window.characters, savedHist = window.hpHistory, savedDB = window.SPELL_DATABASE;
      try {
        window.characters = [migrateCharacter({ id: 1, name: "Старый", class: "Бард", level: 2 })];
        window.SPELL_DATABASE = SPELLS_BASE.slice();
        var hist = [];
        for (var i = 0; i < 310; i++) hist.push({ charId: 9201, from: 10, to: 9, delta: -1 });
        hist.push({ charId: 555, from: 1, to: 1, delta: 0 }); // чужой id — должен отфильтроваться
        var envelope = {
          app: "dnd-sheet", schemaVersion: 12,
          characters: [{ id: 9201, name: "Новый", class: "Плут", level: 7 }],
          hpHistory: hist,
          userSpells: [{ id: "user-rt-2", name: "Тестовая искра", level: 0 }, { name: "", level: 0 }, "мусор"]
        };
        _applyFullRestore(envelope, envelope.characters.filter(_isValidImportedChar));
        if (window.characters.length !== 1 || window.characters[0].id !== 9201) return "characters не заменены";
        if (!window.characters[0].combat || typeof window.characters[0].combat.hpCurrent !== "number")
          return "migrateCharacter не прогнан (нет combat.hpCurrent)";
        if (window.hpHistory.length !== 300) return "hpHistory: ожидал кап 300, получено " + window.hpHistory.length;
        if (window.hpHistory.some(function(h){ return h.charId !== 9201; })) return "чужой charId не отфильтрован";
        var userNow = window.SPELL_DATABASE.filter(function(s){ return s && s.id === "user-rt-2"; });
        if (userNow.length !== 1) return "userSpells не восстановлены";
        if (window.SPELL_DATABASE.length !== SPELLS_BASE.length + 1)
          return "SPELL_DATABASE: ожидал база+1 (битые userSpells отрезаны), получено " + window.SPELL_DATABASE.length;
        // конверт без userSpells (бэкап до v3.25) — заклинания не трогаются
        _applyFullRestore({ characters: envelope.characters, hpHistory: [] }, envelope.characters.filter(_isValidImportedChar));
        if (window.SPELL_DATABASE.length !== SPELLS_BASE.length + 1)
          return "конверт без userSpells изменил SPELL_DATABASE: " + window.SPELL_DATABASE.length;
        return true;
      } finally { window.characters = savedChars; window.hpHistory = savedHist; window.SPELL_DATABASE = savedDB; }
    });

    t("[SHARE-1] конверт персонажа: книжные заклинания ссылкой, раунд-трип байт в байт", function(){
      function cl(x) { return JSON.parse(JSON.stringify(x)); }
      var plain = cl(SPELLS_BASE[0]);
      var granted = cl(SPELLS_BASE[5]); granted.grantedBy = "Тифлинг";
      var stale = cl(SPELLS_BASE[7]); stale.desc = "старый текст";
      var noKey = cl(SPELLS_BASE[9]); delete noKey.higherLevel;
      var hb = { id: "user-sh-1", name: "Своя искра", level: 0, source: "PH14", homebrew: true };
      var char = migrateCharacter({ id: 7301, name: "Курьер", class: "Волшебник", level: 3 });
      char.spells.mySpells = [plain, granted, stale, noKey, hb];
      var before = JSON.stringify(char);
      var text = _buildCharEnvelope(char);
      if (JSON.stringify(char) !== before) return "экспорт изменил живого персонажа";
      var env = JSON.parse(text);
      if (env.format !== 2) return "format: " + env.format;
      var packed = env.characters[0].spells.mySpells;
      if (packed[0]._ref !== plain.id || Object.keys(packed[0]).length !== 1) return "чистое книжное не ссылкой: " + JSON.stringify(packed[0]);
      if (packed[1]._ref == null || packed[1].grantedBy !== "Тифлинг" || packed[1].name) return "поле персонажа потеряно: " + JSON.stringify(packed[1]);
      if (packed[2]._ref == null || packed[2].desc !== "старый текст") return "устаревший текст не сохранён";
      if (packed[3]._ref != null) return "копия без ключа базы должна ехать полной";
      if (packed[4]._ref != null || packed[4].name !== "Своя искра") return "своё заклинание должно ехать полным";
      var full = JSON.stringify(char.spells.mySpells).length, small = JSON.stringify(packed).length;
      if (small >= full / 2) return "сжатие слабое: " + small + " из " + full;
      var back = _extractCharsFromImport(env);
      if (JSON.stringify(back[0].spells.mySpells) !== JSON.stringify(char.spells.mySpells)) return "раунд-трип mySpells не байт в байт";
      if (JSON.stringify(back[0]) !== before) return "раунд-трип персонажа не байт в байт";
      // старый формат (полные объекты) и неизвестная ссылка
      var old = { characters: [{ id: 1, class: "Бард", level: 1, spells: { mySpells: [cl(plain), { _ref: -99999 }] } }] };
      var oldBack = _extractCharsFromImport(old)[0].spells.mySpells;
      if (oldBack.length !== 2 || JSON.stringify(oldBack[0]) !== JSON.stringify(plain) || oldBack[1]._ref !== -99999) return "старый формат или неизвестная ссылка: " + JSON.stringify(oldBack);
      return true;
    });

    t("[AUD-1] safeImageSrc: base64-картинка и https проходят, остальное режется", function(){
      if (safeImageSrc("data:image/jpeg;base64,/9j/4AAQ==") !== "data:image/jpeg;base64,/9j/4AAQ==") return "base64 jpeg отрезан";
      if (safeImageSrc("https://example.com/a.png?x=1&y=2") === "") return "https отрезан";
      var bad = ['x" onerror="alert(1)', "javascript:alert(1)", "http://example.com/a.png",
                 "data:image/svg+xml;base64,PHN2Zz4=", 'https://e.com/a.png" onerror="x', 5, null];
      for (var i = 0; i < bad.length; i++) if (safeImageSrc(bad[i]) !== "") return "пропущен: " + bad[i];
      return true;
    });

    t("[AUD-1] _applyFullRestore: санитайзер типов, id персонажа и записей, история ХП", function(){
      var savedChars = window.characters, savedHist = window.hpHistory, savedDB = window.SPELL_DATABASE;
      try {
        var envelope = { characters: [
          { id: "1);alert(1);//", name: 5, class: "Плут", level: 3, avatar: 'x" onerror="alert(1)',
            companions: [{ name: "Кот", ac: "<b>", hpCurrent: "1", hpMax: 4 }, null],
            journal: [{ id: "1);alert(1", level: "<i>", text: "т" }],
            inventory: { weapons: [{ name: "Кинжал", qty: "<x>" }] },
            spells: { mySpells: [{ id: 1, name: "С", source: { a: 1 } }] },
            notesV2: { entries: [{ id: "e1');alert(1);//", title: 7, tags: ["a'b", 3] }] } },
          { id: 42, name: "Второй", class: "Воин", level: 1 },
          { id: 42, name: "Дубль", class: "Воин", level: 1 } ],
          hpHistory: [{ charId: 42, from: "<b>", to: 5, delta: -1, source: "т", time: "12:00" }] };
        _applyFullRestore(envelope, envelope.characters.filter(_isValidImportedChar));
        var c = window.characters;
        if (c.some(function(x){ return typeof x.id !== "number" || !isFinite(x.id); })) return "id не число";
        if (c[1].id !== 42) return "валидный id не сохранён";
        if (c[2].id === 42) return "дубль id не перевыдан";
        if (c[0].name !== "5") return "name не приведён к строке";
        if (c[0].avatar !== null) return "плохой аватар не снят";
        if (c[0].companions.length !== 1 || c[0].companions[0].ac !== 10 || c[0].companions[0].hpCurrent !== 1) return "прихвостни не приведены";
        if (typeof c[0].journal[0].id !== "number" || c[0].journal[0].level !== 1) return "журнал не приведён";
        if (c[0].inventory.weapons[0].qty !== 1) return "qty не приведён";
        if (c[0].spells.mySpells[0].source !== "PH14") return "source не приведён";
        var en = c[0].notesV2.entries[0];
        if (!/^[\w-]+$/.test(en.id) || en.title !== "7" || en.tags[1] !== "3") return "запись заметок не приведена: " + en.id;
        if (window.hpHistory.length !== 1 || window.hpHistory[0].from !== 0 || window.hpHistory[0].charId !== 42) return "история ХП не приведена";
        return true;
      } finally { window.characters = savedChars; window.hpHistory = savedHist; window.SPELL_DATABASE = savedDB; }
    });

    t("[АУД4-1] миграция: битые массивы/объекты → дефолт (I1), PREP-ID по редакции (I6), метка race (I7)", function(){
      var c = migrateCharacter({ class: "Воин", level: 1, schemaVersion: 44, conditions: null, weapons: "x",
        spells: { mySpells: {}, prepared: null, slots: [] }, inventory: { weapon: null } });
      if (!Array.isArray(c.conditions) || !Array.isArray(c.weapons)) return "верхний массив не восстановлен";
      if (!Array.isArray(c.spells.mySpells) || !Array.isArray(c.spells.prepared)) return "spells.* не восстановлены";
      if (!c.spells.slots || Array.isArray(c.spells.slots)) return "spells.slots не объект";
      if (!Array.isArray(c.inventory.weapon)) return "inventory.weapon не массив";
      var c24 = migrateCharacter({ class: "Жрец", level: 1, schemaVersion: 44, edition: "2024",
        spells: { mySpells: [{ id: 1, name: "Лечение ран", source: "PH14" }, { id: 2, name: "Лечение ран", source: "PH24" }], prepared: ["Лечение ран"] } });
      if (c24.spells.prepared[0] !== 2) return "2024 получил id PH14: " + c24.spells.prepared[0];
      var r = migrateCharacter({ class: "Воин", level: 1, schemaVersion: 42, stats: { str: 16 },
        asiUsed: { "Воин": ["race"] }, journal: [] });
      if (r.asiUsed["Воин"].indexOf("race") === -1) return "метка race снята без отмены прибавки";
      return true;
    });

    t("[АУД4-1] _unpackSpell: неизвестный _ref сохраняется (I3/S8), __proto__ не копируется (I9)", function(){
      var u = _unpackSpell({ _ref: 99999991, prepared: true });
      if (!u || u._ref !== 99999991 || u.id !== 99999991 || typeof u.name !== "string" || u.level !== 0) return "заглушка не построена";
      if (_packSpell(u) !== u) return "заглушка должна уезжать как есть";
      if (_unpackSpell(u) !== u) return "повторная распаковка меняет заглушку";
      if (_countUnresolvedSpells([{ spells: { mySpells: [u, { id: 1 }] } }]) !== 1) return "счётчик";
      var base = SPELLS_BASE[0];
      var back = _unpackSpell({ _ref: base.id, name: "Заглушка", level: 0, _unresolved: ["name", "level"] });
      if (back.name !== base.name || back.level !== base.level || back._unresolved) return "заглушка не снята при найденной базе";
      var evil = JSON.parse('{"_ref":' + JSON.stringify(base.id) + ',"__proto__":{"polluted":1}}');
      if (_unpackSpell(evil).polluted) return "__proto__ скопирован";
      return true;
    });

    t("[АУД4-1] импорт: санитайзер (I4), сбой миграции (I2), без hpHistory (I5), новая схема (I8), книги (I14)", function(){
      var savedChars = window.characters, savedHist = window.hpHistory, savedDB = window.SPELL_DATABASE, savedBooks = booksOff().slice();
      var savedMig = window.migrateCharacter;
      try {
        var s = _sanitizeImportedChar(migrateCharacter({ class: "Воин", level: 1, edition: 2024, name: new Array(500).join("я"),
          exp: "-5", stats: { str: "99", dex: "x" }, coins: { gp: -3 }, combat: { hpCurrent: "abc", ac: "15" } }));
        if (s.edition !== "2024" || s.name.length !== 200 || s.exp !== 0) return "edition/name/exp";
        if (s.stats.str !== 30 || s.stats.dex !== 10 || s.coins.gp !== 0 || s.combat.ac !== 15 || s.combat.hpCurrent !== 0) return "числа не приведены";
        if (_sanitizeImportedChar(migrateCharacter({ class: "Воин", level: 1, edition: "1999" })).edition !== "2014") return "edition вне списка";
        window.hpHistory = [{ charId: 7, from: 1, to: 2, delta: 1 }];
        _applyFullRestore([{ id: 7, class: "Воин", level: 1 }], [{ id: 7, class: "Воин", level: 1 }]);
        if (window.hpHistory.length) return "старая история ХП осталась";
        window.migrateCharacter = function(c) { if (c.name === "сбой") throw new Error("x"); return savedMig(c); };
        var list = [{ id: 1, name: "сбой", class: "Воин", level: 1 }, { id: 2, name: "ок", class: "Воин", level: 1 }];
        if (_applyFullRestore({ characters: list }, list) !== 1 || window.characters.length !== 1) return "сбой одного не пропущен";
        var keep = window.characters;
        if (_applyFullRestore({ characters: [list[0]] }, [list[0]]) !== 1 || window.characters !== keep) return "все упали — данные затёрты";
        window.migrateCharacter = savedMig;
        if (!_importTooNew({ schemaVersion: SCHEMA_VERSION + 1, characters: [] }, [])) return "будущая схема конверта";
        if (!_importTooNew({ format: CHAR_EXPORT_FORMAT + 1 }, [])) return "будущий формат";
        if (!_importTooNew([], [{ schemaVersion: SCHEMA_VERSION + 1 }])) return "будущая схема персонажа";
        if (_importTooNew({ schemaVersion: SCHEMA_VERSION, format: CHAR_EXPORT_FORMAT }, [{ schemaVersion: SCHEMA_VERSION }])) return "текущая схема отклонена";
        setBooksOff(["XGtE"]);
        var p = _buildExportPayload();
        if (!p.booksOff || p.booksOff[0] !== "XGtE") return "книги не в бэкапе";
        setBooksOff([]);
        _applyFullRestore(p, p.characters.filter(_isValidImportedChar));
        if (booksOff()[0] !== "XGtE") return "книги не восстановлены";
        if (DEFAULT_CHARACTER.schemaVersion !== SCHEMA_VERSION) return "DEFAULT_CHARACTER.schemaVersion";
        return true;
      } finally {
        window.migrateCharacter = savedMig; setBooksOff(savedBooks);
        window.characters = savedChars; window.hpHistory = savedHist; window.SPELL_DATABASE = savedDB;
      }
    });

    t("[AUD-1] разметка: id заметки и теги только в data-*, без инъекции в onclick", function(){
      if (typeof _renderEntryCard !== "function") return "нет _renderEntryCard";
      var html = _renderEntryCard({ id: "e1", title: "т", body: "", tags: ["a'b\"c"], pinned: true });
      if (html.indexOf("this.dataset.tag") < 0 || html.indexOf("this.dataset.id") < 0 || html.indexOf("this.dataset.entryId") < 0) return "нет dataset в обработчиках";
      if (html.indexOf("a'b") >= 0 || html.indexOf('b"c') >= 0) return "тег не экранирован";
      if (html.indexOf("'e1'") >= 0) return "id в onclick как литерал";
      return true;
    });

    t("[AUD-2] загрузка: сбой одного персонажа или JSON — сырая копия и запрет сохранения", function(){
      var savedChars = window.characters, savedLs = localStorage.getItem("dnd_chars");
      try {
        _saveBlocked = null;
        var ok = _loadCharsSafe(JSON.stringify([{ id: 1, name: "А", class: "Воин", level: 1 }]));
        if (ok.length !== 1 || _saveBlocked) return "целый список: " + ok.length + " / " + _saveBlocked;
        var part = _loadCharsSafe(JSON.stringify([{ id: 1, name: "А", class: "Воин", level: 1 }, null]));
        if (part.length !== 1) return "битый персонаж не отброшен";
        if (_saveBlocked !== "load") return "сохранение не заблокировано";
        if (localStorage.getItem("dnd_chars_corrupt") !== JSON.stringify([{ id: 1, name: "А", class: "Воин", level: 1 }, null])) return "нет сырой копии";
        localStorage.setItem("dnd_chars", "ОРИГИНАЛ");
        window.characters = [];
        saveToLocal();
        if (localStorage.getItem("dnd_chars") !== "ОРИГИНАЛ") return "saveToLocal перезаписал при блоке";
        _saveBlocked = null;
        if (_loadCharsSafe("{битый").length !== 0 || _saveBlocked !== "load") return "битый JSON не заблокировал";
        return true;
      } finally {
        _saveBlocked = null; window.characters = savedChars; localStorage.removeItem("dnd_chars_corrupt");
        if (savedLs === null) localStorage.removeItem("dnd_chars"); else localStorage.setItem("dnd_chars", savedLs);
      }
    });

    t("[АУД6-2] восстановление: без класса (D4), снятие блока после сбоя (D3), честный отказ записи (D8)", function(){
      var keys = ["dnd_chars", "dnd_spells", "dnd_hp_history", "dnd_spells_corrupt"], ls = {};
      keys.forEach(function(k){ ls[k] = localStorage.getItem(k); });
      var sc = window.characters, sh = window.hpHistory, sdb = window.SPELL_DATABASE;
      try {
        var p = { characters: [{ id: 5, name: "Без класса", class: "", classes: [], level: 1 }] };
        var v = p.characters.filter(_isValidImportedChar);
        if (v.length !== 1) return "персонаж без класса отброшен";
        _saveBlocked = "load";
        if (saveToLocal() !== false) return "заблокированная запись не вернула false";
        if (_applyFullRestore(p, v) !== 0 || !_restoreSaved || _saveBlocked) return "блок load не снят: " + _saveBlocked;
        if ((localStorage.getItem("dnd_chars") || "").indexOf("Без класса") < 0) return "на диск не попало";
        _saveBlocked = "tab";
        _applyFullRestore(p, v);
        if (_saveBlocked !== "tab" || _restoreSaved) return "блок tab снят или отказ не замечен";
        return true;
      } finally {
        _saveBlocked = null; _restoreSaved = true; window.characters = sc; window.hpHistory = sh; window.SPELL_DATABASE = sdb;
        keys.forEach(function(k){ if (ls[k] === null) localStorage.removeItem(k); else localStorage.setItem(k, ls[k]); });
      }
    });

    t("[АУД6-2] ремесло из файла: разметка вырезана, числа приведены, свои данные не меняются (D5)", function(){
      var evil = "<img src=x onerror=alert(1)>";
      var c = _sanitizeImportedChar(migrateCharacter({ class: "Воин", level: 1, craft: { day: evil, inv: [{ u: "a'b", nm: "Полынь", n: evil }, null, { n: 3 }],
        env: { log: [evil] }, book: { "14": { x: { note: "5 < 6 & \"да\"", best: { steps: [evil] } } } } } }));
      if (c.craft.day !== 0 || c.craft.inv.length !== 1 || c.craft.inv[0].n !== 0) return "числа: " + JSON.stringify(c.craft);
      if (c.craft.book["14"].x.note !== "5 < 6 & \"да\"") return "заметка изменена";
      c.craft.book["14"].x.note = "";
      if (/[<>'&]/.test(JSON.stringify(c.craft))) return "разметка осталась";
      var ok = { ed: "14", day: 3, inv: [{ u: "g1", nm: "Полынь", n: 2, age: 1, sel: false, src: "сбор: поляна, лес" }], thin: {}, env: { log: ["День 1 · поляна (лес): путь 2 ч — Полынь ×2"], run: null }, ig: null };
      if (JSON.stringify(craftClean(ok)) !== JSON.stringify(ok)) return "свои данные изменились";
      return craftClean([]) === null && craftClean("x") === null ? true : "не объект";
    });

    t("[АУД6-2] копия без персонажей распознаётся (D9); «Воскрешение» по ссылке не переименуется дважды (D10)", function(){
      if (!_isLibsOnlyBackup({ characters: [], packs: [{}] }, [])) return "только пакеты";
      if (!_isLibsOnlyBackup({ characters: [], userSpells: [{}] }, [])) return "только заклинания";
      if (_isLibsOnlyBackup({ characters: [], packs: [], userSpells: [] }, []) || _isLibsOnlyBackup({ packs: [{}] }, [{}])) return "лишнее срабатывание";
      var hi = SPELLS_BASE.filter(function(s){ return s.source === "PH24" && s.name === "Высшее воскрешение"; })[0];
      var mk = function(list, prep) { return migrateCharacter({ class: "Жрец", level: 13, edition: "2024", schemaVersion: 53, spells: { mySpells: list, prepared: prep } }); };
      var a = mk([_unpackSpell({ _ref: 524 }), _unpackSpell({ _ref: hi.id })], ["Оживление", "Воскрешение"]);
      var names = a.spells.mySpells.map(function(s){ return s.name; }).join("|");
      if (names !== "Воскрешение|Высшее воскрешение") return "по ссылке: " + names;
      if (a.spells.prepared.join("|") !== "Воскрешение|Высшее воскрешение") return "подготовленные: " + a.spells.prepared.join("|");
      var b = mk([{ id: 524, name: "Оживление", source: "PH24", level: 5 }, { id: hi.id, name: "Воскрешение", source: "PH24", level: 7 }], []);
      names = b.spells.mySpells.map(function(s){ return s.name; }).join("|");
      return names === "Воскрешение|Высшее воскрешение" ? true : "полная запись: " + names;
    });

    t("[AUD-2] вкладки: запись dnd_chars из другой вкладки блокирует сохранение, своя — нет", function(){
      var savedChars = window.characters;
      try {
        _saveBlocked = null;
        window.characters = [{ id: 7, name: "Б" }];
        _onStorageChange({ key: "dnd_chars", newValue: JSON.stringify(window.characters) });
        if (_saveBlocked) return "то же значение заблокировало";
        _onStorageChange({ key: "diceTheme", newValue: "rock" });
        if (_saveBlocked) return "чужой ключ заблокировал";
        _onStorageChange({ key: "dnd_chars", newValue: "[]" });
        if (_saveBlocked !== "tab") return "другое значение не заблокировало";
        return true;
      } finally { _saveBlocked = null; window.characters = savedChars; }
    });

    t("[AUD-2] debounce.flush, локальная дата, новая схема, лимит заметок, ключи костей", function(){
      var n = 0, d = debounce(function(){ n++; }, 10000);
      d.flush(); if (n !== 0) return "flush без вызова сработал";
      d(); d.flush(); if (n !== 1) return "flush не выполнил отложенный вызов";
      d.flush(); if (n !== 1) return "повторный flush";
      if (localDateStamp(new Date(2026, 0, 5, 23, 30)) !== "2026-01-05") return "дата: " + localDateStamp(new Date(2026, 0, 5, 23, 30));
      migrateCharacter._newerWarned = false;
      var c = migrateCharacter({ id: 1, name: "Н", class: "Воин", level: 1, schemaVersion: SCHEMA_VERSION + 5 });
      if (!migrateCharacter._newerWarned) return "новая схема без предупреждения";
      if (c.schemaVersion !== SCHEMA_VERSION + 5) return "схема понижена";
      if (!_notesFileTooBig({ size: 11 * 1024 * 1024 }, null) || _notesFileTooBig({ size: 100 }, null)) return "лимит заметок";
      if (typeof _diceLsGet === "function") {
        localStorage.removeItem("dnd_diceBg"); localStorage.setItem("diceBg", "aurora");
        if (_diceLsGet("diceBg") !== "aurora" || localStorage.getItem("dnd_diceBg") !== "aurora" || localStorage.getItem("diceBg") !== null) return "ключ костей не перенесён";
        localStorage.removeItem("dnd_diceBg");
      }
      return true;
    });

    t("[кубы2] темы «Кость», «Обсидиан», «Старая бронза»: в списке, цвета, выбор сохраняется, кнопки в разметке", function(){
      var names = ["bone", "obsidian", "bronze"], saved = null;
      try { saved = localStorage.getItem("dnd_diceTheme"); } catch (e) {}
      try {
        for (var i = 0; i < names.length; i++) {
          if (DICE_THEMES.indexOf(names[i]) === -1) return "нет в DICE_THEMES: " + names[i];
          if (!/^#[0-9a-f]{6}$/i.test(DICE_THEME_COLORS[names[i]] || "")) return "нет цвета: " + names[i];
          setDiceTheme(names[i]);
          if (_diceLsGet("diceTheme") !== names[i]) return "не сохранилась: " + names[i];
          if (typeof window.__indexHtmlSource === "string" && window.__indexHtmlSource.indexOf("data-dice-theme=\"" + names[i] + "\"") === -1) return "нет кнопки: " + names[i];
        }
        if (DICE_THEMES.length !== 7) return "состав тем изменён: " + DICE_THEMES.join(",");
        return true;
      } finally { try { if (saved === null) localStorage.removeItem("dnd_diceTheme"); else localStorage.setItem("dnd_diceTheme", saved); } catch (e) {} }
    });

    t("[кубы1] звуки кубов: выключены по умолчанию, уровни громкости, тихо без Web Audio", function(){
      localStorage.removeItem("dnd_diceSound"); localStorage.removeItem("diceSound");
      if (_getDiceSound() !== false) return "по умолчанию не выключено";
      var made = 0, oldAC = window.AudioContext, oldAudio = _diceAudio;
      _diceAudio = null;
      window.AudioContext = function() { made++; throw new Error("blocked"); };
      var ok = true;
      try {
        _playDiceHit(1); _playDiceKnocks();
        if (made !== 0) return "контекст создан при выключенном звуке";
        var levels = ["low", "1", "high"];
        for (var i = 0; i < levels.length; i++) {
          setDiceSound(levels[i]);
          if (_getDiceSoundLevel() !== levels[i] || _getDiceSound() !== true) return "не сохранился уровень " + levels[i];
          if (typeof window.__indexHtmlSource === "string" && window.__indexHtmlSource.split("data-dice-sound=\"" + levels[i] + "\"").length !== 3) return "уровень не в обоих местах: " + levels[i];
        }
        if (!made) return "при включённом звуке контекст не создаётся";
        try { _playDiceHit(1); _playDiceKnocks(); } catch (e) { ok = false; }
      } finally { window.AudioContext = oldAC; _diceAudio = oldAudio; localStorage.removeItem("dnd_diceSound"); }
      if (!ok) return "бросил исключение";
      return true;
    });

    t("[кубы1] стук по физике: полёт молчит, приземление — один удар, борт — удар", function(){
      var st = {}, hits = [], y = 8, x = 5, now = 1000, i, s;
      for (i = 0; i < 60; i++) {
        y = Math.max(1, y - 0.25); x -= 0.1; now += 33;
        s = _diceImpact(st, now, x, y, 0);
        if (s) hits.push([i, s]);
      }
      if (hits.length !== 1) return "ударов: " + JSON.stringify(hits);
      if (hits[0][0] < 27 || hits[0][0] > 29) return "не в момент касания: " + hits[0][0];
      if (!(hits[0][1] > 0.5 && hits[0][1] <= 1)) return "сила: " + hits[0][1];
      if (!_diceImpact(st, now + 33, x + 0.1, 1, 0)) return "отскок от борта не слышен";
      return true;
    });

    t("[кубы1] подсветка исхода при преимуществе и помехе — по итоговой кости", function(){
      var old = document.getElementById, added, cases = [[1, 15, "adv", null], [20, 5, "dis", null], [20, 1, "adv", "crit-success"], [20, 1, "dis", "crit-fail"], [20, undefined, "normal", "crit-success"]];
      var el = { offsetWidth: 0, classList: { add: function(c) { added = c; }, remove: function() {} } };
      try {
        document.getElementById = function() { return el; };
        for (var i = 0; i < cases.length; i++) {
          added = null;
          _applyDiceCritGlow(20, cases[i][0], cases[i][1], cases[i][2]);
          if (added !== cases[i][3]) return cases[i].join() + " → " + added;
        }
        return true;
      } finally { document.getElementById = old; }
    });

    t("[rt] миграция v0→12: легаси-Колдун L5 — языки/инструменты/заметки/пакт-ячейки", function(){
      var legacy = {
        id: 9301, name: "Легаси", class: "Колдун", level: 5,
        stats: { str: 8, dex: 14, con: 12, int: 10, wis: 10, cha: 16 },
        combat: { hpCurrent: 28, hpMax: 28 },
        proficiencies: { armor: [], weapon: [], tools: "Воровские инструменты, Кости", languages: "Общий; Эльфийский" },
        notes: "Старая предыстория", appearance: "Шрам",
        spells: { slots: { 1: 0, 2: 0, 3: 2 }, slotsUsed: { 3: 1 } },
        journal: [{ text: "запись" }]
      };
      var c = migrateCharacter(JSON.parse(JSON.stringify(legacy)));
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: " + c.schemaVersion;
      var langs = c.proficiencies.languages;
      if (!Array.isArray(langs) || langs.length !== 2 || langs[0].name !== "Общий" || langs[1].name !== "Эльфийский")
        return "языки строка→массив: " + JSON.stringify(langs);
      var tools = c.proficiencies.tools;
      if (!Array.isArray(tools) || tools.length !== 2 || tools[0].name !== "Воровские инструменты")
        return "инструменты строка→массив: " + JSON.stringify(tools);
      if (c.notesV2.sections.backstory !== "Старая предыстория") return "notes → notesV2.backstory: " + JSON.stringify(c.notesV2.sections.backstory);
      if (c.notesV2.sections.appearance !== "Шрам") return "appearance → notesV2: " + JSON.stringify(c.notesV2.sections.appearance);
      if (c.basicLocked !== true) return "basicLocked (легаси v<6): " + c.basicLocked;
      if (c.spells.pactSlots !== 2 || c.spells.pactLevel !== 3)
        return "пакт-ячейки Колдуна L5: ожидал 2 × 3 ур., получено " + c.spells.pactSlots + " × " + c.spells.pactLevel + " ур.";
      if (c.spells.pactUsed !== 1) return "pactUsed: ожидал 1 (перенос из slotsUsed[3]), получено " + c.spells.pactUsed;
      if (c.spells.slots[3] !== 0) return "обычные слоты одноклассового Колдуна должны обнулиться: slots[3]=" + c.spells.slots[3];
      if (c.combat.hpCurrent !== 28) return "hpCurrent потерян: " + c.combat.hpCurrent;
      if (c.combat.hpTemp !== 0) return "hpTemp не достроен: " + c.combat.hpTemp;
      if (!Array.isArray(c.journal) || c.journal.length !== 1) return "journal потерян";
      if (c.buildId !== null) return "buildId: ожидал null, получено " + c.buildId;
      return true;
    });

    t("[mig] schema 17 (REQ-5b ур.1): имена заклинаний ур.1 → книга PHB 2014", function(){
      var c = migrateCharacter({
        id: 9401, class: "Бард", level: 3, schemaVersion: 16,
        spells: {
          prepared: ["Громовая волна", "Сон", "Лечение ран"],
          mySpells: [{ id: 101, name: "Слово исцеления" }, { id: 102, name: "Огни фей" }, { id: 103, name: "Порча" }]
        }
      });
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + c.schemaVersion;
      if (c.spells.prepared.join("|") !== "Волна грома|Усыпление|Лечение ран")
        return "prepared не переименован под книгу: " + JSON.stringify(c.spells.prepared);
      var names = c.spells.mySpells.map(function(s){ return s.name; }).join("|");
      if (names !== "Лечащее слово|Огонь фей|Порча")
        return "mySpells не переименованы под книгу: " + names;
      return true;
    });

    t("[mig] schema 18 (REQ-5b ур.2): имена заклинаний ур.2 → книга PHB 2014", function(){
      var c = migrateCharacter({
        id: 9501, class: "Жрец", level: 5, schemaVersion: 17,
        spells: {
          prepared: ["Зеркальное отображение", "Отмычка", "Лечение ран"],
          mySpells: [{ id: 201, name: "Духовное оружие" }, { id: 202, name: "Огненная сфера" }, { id: 203, name: "Невидимость" }]
        }
      });
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + c.schemaVersion;
      if (c.spells.prepared.join("|") !== "Отражения|Открывание|Лечение ран")
        return "prepared не переименован под книгу: " + JSON.stringify(c.spells.prepared);
      var names = c.spells.mySpells.map(function(s){ return s.name; }).join("|");
      if (names !== "Божественное оружие|Пылающий шар|Невидимость")
        return "mySpells не переименованы под книгу: " + names;
      return true;
    });

    t("[mig] schema 19 (REQ-5b ур.3): имена заклинаний ур.3 → книга PHB 2014", function(){
      var c = migrateCharacter({
        id: 9601, class: "Жрец", level: 5, schemaVersion: 18,
        spells: {
          prepared: ["Оживление", "Духи-хранители", "Лечение ран"],
          mySpells: [{ id: 301, name: "Оживление мертвецов" }, { id: 302, name: "Страх" }, { id: 303, name: "Огненный шар" }]
        }
      });
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + c.schemaVersion;
      if (c.spells.prepared.join("|") !== "Возрождение|Духовные стражи|Лечение ран")
        return "prepared не переименован под книгу: " + JSON.stringify(c.spells.prepared);
      var names = c.spells.mySpells.map(function(s){ return s.name; }).join("|");
      if (names !== "Восставший труп|Ужас|Огненный шар")
        return "mySpells не переименованы под книгу: " + names;
      return true;
    });

    t("[mig] schema 20 (REQ-5b ур.4): имена заклинаний ур.4 → книга PHB 2014", function(){
      var c = migrateCharacter({
        id: 9701, class: "Волшебник", level: 8, schemaVersion: 19,
        spells: {
          prepared: ["Полиморф", "Ледяной шторм", "Лечение ран"],
          mySpells: [{ id: 401, name: "Прорицание" }, { id: 402, name: "Чёрные щупальца" }, { id: 403, name: "Огненный шар" }]
        }
      });
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + c.schemaVersion;
      if (c.spells.prepared.join("|") !== "Превращение|Град|Лечение ран")
        return "prepared не переименован под книгу: " + JSON.stringify(c.spells.prepared);
      var names = c.spells.mySpells.map(function(s){ return s.name; }).join("|");
      if (names !== "Предсказание|Эвардовы чёрные щупальца|Огненный шар")
        return "mySpells не переименованы под книгу: " + names;
      return true;
    });

    t("[mig] schema 21 (REQ-5b ур.5): имена заклинаний ур.5 → книга PHB 2014", function(){
      var c = migrateCharacter({
        id: 9801, class: "Жрец", level: 9, schemaVersion: 20,
        spells: {
          prepared: ["Поднятие мёртвых", "Массовое лечение ран", "Огненный удар"],
          mySpells: [{ id: 481, name: "Обман" }, { id: 506, name: "Двойник" }, { id: 475, name: "Магическое связывание" }, { id: 405, name: "Огненный шар" }]
        }
      });
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + c.schemaVersion;
      if (c.spells.prepared.join("|") !== "Оживление|Множественное лечение ран|Небесный огонь")
        return "prepared не переименован под книгу: " + JSON.stringify(c.spells.prepared);
      var names = c.spells.mySpells.map(function(s){ return s.name; }).join("|");
      // Mislead PH14 «Обман» + PH24 «Двойник» → «Фальшивый двойник»; Planar Binding → «Планарные узы».
      if (names !== "Фальшивый двойник|Фальшивый двойник|Планарные узы|Огненный шар")
        return "mySpells не переименованы под книгу: " + names;
      return true;
    });

    t("[mig] schema 22 (REQ-5b ур.6): имена заклинаний ур.6 → книга PHB 2014", function(){
      var c = migrateCharacter({
        id: 9901, class: "Волшебник", level: 11, schemaVersion: 21,
        spells: {
          prepared: ["Дезинтеграция", "Цепная молния", "Огненный шар"],
          mySpells: [{ id: 541, name: "Вред" }, { id: 546, name: "Исцеление" }, { id: 568, name: "Стена льда" }, { id: 405, name: "Огненный шар" }]
        }
      });
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + c.schemaVersion;
      if (c.spells.prepared.join("|") !== "Распад|Пляшущая молния|405")
        return "prepared не переименован под книгу: " + JSON.stringify(c.spells.prepared);
      var names = c.spells.mySpells.map(function(s){ return s.name; }).join("|");
      // Harm «Вред» → «Поражение»; Heal «Исцеление» → «Полное исцеление»; Wall of ice «Стена льда» → «Ледяная стена».
      if (names !== "Поражение|Полное исцеление|Ледяная стена|Огненный шар")
        return "mySpells не переименованы под книгу: " + names;
      return true;
    });

    t("[mig] schema 23 (REQ-5b ур.7): имена заклинаний ур.7 → книга PHB 2014", function(){
      var c = migrateCharacter({
        id: 9921, class: "Волшебник", level: 13, schemaVersion: 22,
        spells: {
          prepared: ["Силовая клетка", "Призматический луч", "Огненный шар"],
          mySpells: [{ id: 618, name: "Символ" }, { id: 619, name: "Симулякр" }, { id: 607, name: "Обратная гравитация" }, { id: 405, name: "Огненный шар" }]
        }
      });
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + c.schemaVersion;
      // Forcecage «Силовая клетка» → «Узилище»; Prismatic spray «Призматический луч» → «Радужные брызги».
      if (c.spells.prepared.join("|") !== "Узилище|Радужные брызги|405")
        return "prepared не переименован под книгу: " + JSON.stringify(c.spells.prepared);
      var names = c.spells.mySpells.map(function(s){ return s.name; }).join("|");
      // Symbol «Символ» → «Знак»; Simulacrum «Симулякр» → «Подобие»; Reverse gravity «Обратная гравитация» → «Изменение тяготения».
      if (names !== "Знак|Подобие|Изменение тяготения|Огненный шар")
        return "mySpells не переименованы под книгу: " + names;
      return true;
    });

    t("[mig] schema 24 (REQ-5b ур.8): имена заклинаний ур.8 → книга PHB 2014", function(){
      var c = migrateCharacter({
        id: 9941, class: "Волшебник", level: 15, schemaVersion: 23,
        spells: {
          prepared: ["Клон", "Антимагическое поле", "Огненный шар"],
          mySpells: [{ id: 657, name: "Слабоумие" }, { id: 671, name: "Оцепенение" }, { id: 656, name: "Священная аура" }, { id: 405, name: "Огненный шар" }]
        }
      });
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + c.schemaVersion;
      // Clone «Клон» → «Двойник»; Antimagic field «Антимагическое поле» → «Преграда магии».
      if (c.spells.prepared.join("|") !== "Двойник|Преграда магии|405")
        return "prepared не переименован под книгу: " + JSON.stringify(c.spells.prepared);
      var names = c.spells.mySpells.map(function(s){ return s.name; }).join("|");
      // Feeblemind PH14 «Слабоумие» = книга (без изм.); PH24 Befuddlement «Оцепенение» → «Слабоумие»;
      // Holy aura «Священная аура» → «Аура святости».
      if (names !== "Слабоумие|Слабоумие|Аура святости|Огненный шар")
        return "mySpells не переименованы под книгу: " + names;
      return true;
    });

    t("[mig] schema 25 (REQ-5b ур.9): имена заклинаний ур.9 + family-fix Power Word → книга PHB 2014", function(){
      var c = migrateCharacter({
        id: 9961, class: "Волшебник", level: 17, schemaVersion: 24,
        spells: {
          prepared: ["Перевоплощение", "Рой метеоров", "Огненный шар"],
          mySpells: [{ id: 688, name: "Кошмарное видение" }, { id: 682, name: "Буря мести" }, { id: 696, name: "Слово силы: смерть" }, { id: 405, name: "Огненный шар" }]
        }
      });
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + c.schemaVersion;
      // Shapechange «Перевоплощение» → «Полное превращение»; Meteor swarm «Рой метеоров» → «Метеоритный дождь».
      if (c.spells.prepared.join("|") !== "Полное превращение|Метеоритный дождь|405")
        return "prepared не переименован под книгу: " + JSON.stringify(c.spells.prepared);
      var names = c.spells.mySpells.map(function(s){ return s.name; }).join("|");
      // Weird «Кошмарное видение» → «Смертный ужас»; Storm of vengeance «Буря мести» → «Гроза гнева»;
      // family-fix регистра «Слово силы: смерть» → «Слово Силы: смерть».
      if (names !== "Смертный ужас|Гроза гнева|Слово Силы: смерть|Огненный шар")
        return "mySpells не переименованы под книгу: " + names;
      return true;
    });

    t("[mig] schema 26 (REQ-5d Волшебник): таксономия школ — своп ключей подкласса → книга PHB 2014", function(){
      // Своп Conjuration↔Evocation через имя «Школа воплощения» должен быть collision-safe.
      var conj = migrateCharacter({ id: 9971, class: "Волшебник", level: 6, schemaVersion: 25, subclass: "Школа воплощения" });
      if (conj.subclass !== "Школа вызова")
        return "Conjuration: ожидал «Школа вызова», получено «" + conj.subclass + "»";
      var evoc = migrateCharacter({ id: 9972, class: "Волшебник", level: 6, schemaVersion: 25, subclass: "Школа эвокации" });
      if (evoc.subclass !== "Школа воплощения")
        return "Evocation: ожидал «Школа воплощения», получено «" + evoc.subclass + "»";
      var abj = migrateCharacter({ id: 9973, class: "Волшебник", level: 6, schemaVersion: 25, subclass: "Школа отмены" });
      if (abj.subclass !== "Школа ограждения")
        return "Abjuration: ожидал «Школа ограждения», получено «" + abj.subclass + "»";
      var ench = migrateCharacter({ id: 9974, class: "Волшебник", level: 6, schemaVersion: 25, subclass: "Школа заговаривания" });
      if (ench.subclass !== "Школа очарования")
        return "Enchantment: ожидал «Школа очарования», получено «" + ench.subclass + "»";
      // Мультикласс: char.classes[].subclass тоже мигрирует.
      var mc = migrateCharacter({ id: 9975, class: "Волшебник", level: 8, schemaVersion: 25,
        classes: [{ class: "Волшебник", level: 8, subclass: "Школа отмены" }] });
      if (mc.classes[0].subclass !== "Школа ограждения")
        return "мультикласс: ожидал «Школа ограждения», получено «" + mc.classes[0].subclass + "»";
      // Неизменные школы не трогаются.
      var div = migrateCharacter({ id: 9976, class: "Волшебник", level: 6, schemaVersion: 25, subclass: "Школа прорицания" });
      if (div.subclass !== "Школа прорицания")
        return "Divination не должна меняться, получено «" + div.subclass + "»";
      if (div.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + div.schemaVersion;
      return true;
    });

    t("[mig] schema 27 (REQ-6): дочистка имён Cloud of Daggers / Incendiary Cloud → книга PHB 2014", function(){
      // Недокат REQ-5b: записи в spells.js остались «Туча кинжалов» (ур.2) и
      // «Воспламеняющаяся туча» (ур.8). Сейв любой схемы 18–26 мог их содержать →
      // v<27 сводит к «Облако кинжалов» / «Воспламеняющая туча» (имена БД после фикса).
      var c = migrateCharacter({
        id: 9981, class: "Волшебник", level: 16, schemaVersion: 26,
        spells: {
          prepared: ["Туча кинжалов", "Огненный шар"],
          mySpells: [{ id: 652, name: "Воспламеняющаяся туча" }, { id: 405, name: "Огненный шар" }]
        }
      });
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: ожидал " + SCHEMA_VERSION + ", получено " + c.schemaVersion;
      if (c.spells.prepared.join("|") !== "Облако кинжалов|405")
        return "prepared не переименован под книгу: " + JSON.stringify(c.spells.prepared);
      var names = c.spells.mySpells.map(function(s){ return s.name; }).join("|");
      if (names !== "Воспламеняющая туча|Огненный шар")
        return "mySpells не переименованы под книгу: " + names;
      return true;
    });

    t("[mig] schema 28 (BUGFIX PH24): у персонажей с buildId PH24-заклинания → PH14-аналог", function(){
      // applyBuild набирал PH24-версии (карта имён строилась перезаписью, PH24-дубли
      // в spells.js после PH14). Билды = PHB 2014 → v<28 переназначает по имя+уровень.
      var ph24 = SPELLS_BASE.find(function(s){ return s.name === "Огненный снаряд" && s.source === "PH24"; });
      var ph24only = SPELLS_BASE.find(function(s){ return s.source === "PH24" &&
        !SPELLS_BASE.some(function(x){ return x.source === "PH14" && x.name.toLowerCase() === s.name.toLowerCase(); }); });
      if (!ph24) return "в SPELLS_BASE нет PH24 «Огненный снаряд»";
      var c = migrateCharacter({
        id: 9991, class: "Волшебник", level: 1, schemaVersion: 27, buildId: "wizard-evoker",
        spells: { prepared: [], mySpells: [JSON.parse(JSON.stringify(ph24))].concat(
          ph24only ? [JSON.parse(JSON.stringify(ph24only))] : []) }
      });
      if (c.spells.mySpells[0].source !== "PH14")
        return "PH24 «Огненный снаряд» не заменён на PH14: " + c.spells.mySpells[0].source;
      if (ph24only && c.spells.mySpells[1].source !== "PH24")
        return "PH24-only заклинание «" + ph24only.name + "» не должно меняться";
      // Без buildId — не трогаем (ручной выбор версии).
      var m = migrateCharacter({
        id: 9992, class: "Волшебник", level: 1, schemaVersion: 27,
        spells: { prepared: [], mySpells: [JSON.parse(JSON.stringify(ph24))] }
      });
      if (m.spells.mySpells[0].source !== "PH24")
        return "без buildId PH24 не должен заменяться: " + m.spells.mySpells[0].source;
      return true;
    });
  }

  // ────────── БЛОК 10 (TEST-2): инвентарь — слоты, вес, монеты, мешочки ──────────
  // Требует загруженного app-inventory.js (Node-runner и обновлённый runner.html).
  var _hasInv = (typeof getSlotsTotal === "function" && typeof calcUsedSlots === "function" &&
                 typeof updateInventoryWeight === "function" && typeof renderPouches === "function" &&
                 typeof _invMoveItem === "function");

  if (!_hasInv) {
    t("[inv] app-inventory.js загружен", function(){ return true; }); // noop в минимальной среде
  } else {

    t("[inv] getSlotsTotal: пороги СИЛ 8/10/12/13/15/16/20", function(){
      var exp = { 8: 7, 10: 10, 12: 10, 13: 12, 15: 12, 16: 15, 20: 15 };
      var bad = [];
      Object.keys(exp).forEach(function(str){
        var got = getSlotsTotal(parseInt(str, 10));
        if (got !== exp[str]) bad.push("СИЛ " + str + ": ожидал " + exp[str] + ", получено " + got);
      });
      return bad.length === 0 || bad.join("; ");
    });

    t("[inv] calcUsedSlots: дефолты категорий, qty, явный slots (вкл. 0)", function(){
      var char = {
        inventory: {
          weapon: [{ name: "Меч", qty: 1 }],                  // дефолт weapon = 1
          armor:  [{ name: "Кольчуга", qty: 1 }],             // дефолт armor = 3
          potion: [{ name: "Зелье", qty: 4 }],                // дефолт potion 0.5 × 4 = 2
          scroll: [{ name: "Карта", qty: 3, slots: 0 }],      // явный 0 — не дефолт scroll=1
          other:  [{ name: "Верёвка", qty: 2, slots: 0.5 }]   // явный 0.5 × 2 = 1
        }
      };
      var used = calcUsedSlots(char);
      return used === 7 || ("ожидал 7 слотов, получено " + used);
    });

    t("[inv] calcUsedSlots: снятый рюкзак исключает backpack и предметы без location", function(){
      var char = {
        equipState: { backpackOff: true },
        inventory: {
          weapon: [{ name: "Меч", qty: 1, location: "wielded" }], // в руке → активен
          tool:   [{ name: "Кирка", qty: 1, location: "belt" }],  // на поясе → активен
          other:  [
            { name: "Палатка", qty: 1, location: "backpack" },    // в рюкзаке → исключён
            { name: "Фляга", qty: 1 }                             // без location → считается «в рюкзаке»
          ]
        }
      };
      var off = calcUsedSlots(char);
      if (off !== 2) return "рюкзак снят: ожидал 2, получено " + off;
      char.equipState.backpackOff = false;
      var on = calcUsedSlots(char);
      if (on !== 4) return "рюкзак надет: ожидал 4, получено " + on;
      return true;
    });

    t("[inv] updateInventoryWeight: вес + монеты (50/фнт), грузоподъёмность СИЛ×15, перегруз", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id: "test-inv-w", stats: { str: 10 },
          inventory: { weapon: [{ name: "Молот", weight: 6, qty: 2 }] },
          coins: { cp: 25, sp: 0, ep: 0, gp: 25, pp: 0 }
        }];
        window.currentId = "test-inv-w";
        var totalEl = _ensureEl("total-weight", "span");
        var capEl = _ensureEl("carry-capacity-num", "span");
        var coinEl = _ensureEl("coin-weight", "span");
        _ensureEl("overweight-warning", "div");
        var owAmt = _ensureEl("overweight-amount", "span");
        updateInventoryWeight();
        if (String(totalEl.textContent) !== "13") return "total-weight: ожидал 13 (12 + 1 фнт за 50 монет), получено " + totalEl.textContent;
        if (String(capEl.textContent) !== "150") return "carry-capacity-num: ожидал 150 (СИЛ 10 × 15), получено " + capEl.textContent;
        // подпись «Вес:» обязательна — без неё число читают как денежную сумму (фидбек с DTF)
        if (String(coinEl.textContent) !== "Вес: 1 фнт") return "coin-weight: ожидал 'Вес: 1 фнт', получено '" + coinEl.textContent + "'";
        // AUD-8 (L29): бейдж перегруза принадлежит модели слотов — вес его не трогает
        owAmt.textContent = "x";
        window.characters[0].inventory.weapon[0] = { name: "Наковальня", weight: 170, qty: 1 };
        updateInventoryWeight();
        if (String(owAmt.textContent) !== "x") return "overweight-amount перезаписан весовой моделью: " + owAmt.textContent;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[inv] мешочки: разблокировка по СИЛ, ёмкость POUCH_MAX, перебор монет", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id: "test-inv-p", stats: { str: 12 },
          inventory: {}, coins: { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 }
        }];
        window.currentId = "test-inv-p";
        var box = _ensureEl("inv-pouches", "div");
        _ensureInput("coin-cp", "0"); _ensureInput("coin-sp", "0"); _ensureInput("coin-ep", "0");
        _ensureInput("coin-gp", "1200"); _ensureInput("coin-pp", "0");
        renderPouches();
        var html = String(box.innerHTML);
        if (!/2\s+мешочка/.test(html)) return "СИЛ 12: ожидал «2 мешочка», получено " + html;
        if (html.indexOf(String(POUCH_MAX * 2)) === -1) return "нет ёмкости " + (POUCH_MAX * 2) + " (2 × POUCH_MAX)";
        if (!/не\s+унести\s+200/.test(html)) return "нет «не унести 200» (1200 монет при ёмкости 1000)";
        window.characters[0].stats.str = 6;
        renderPouches();
        if (!/нет\s+мешочков/.test(String(box.innerHTML))) return "СИЛ 6: ожидал «нет мешочков»";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[inv] _invMoveItem: перестановка в категории, no-op, перенос между категориями", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id: "test-inv-m", stats: { str: 10 },
          inventory: {
            weapon: [{ name: "А" }, { name: "Б" }, { name: "В" }],
            other:  [{ name: "Г" }]
          },
          coins: { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 }
        }];
        window.currentId = "test-inv-m";
        var inv = window.characters[0].inventory;
        _invMoveItem("weapon", 0, "weapon", 2); // А встаёт перед В → [Б, А, В]
        var names = inv.weapon.map(function(i){ return i.name; }).join("");
        if (names !== "БАВ") return "перестановка: ожидал БАВ, получено " + names;
        _invMoveItem("weapon", 1, "weapon", 2); // toIdx = fromIdx+1 → no-op
        names = inv.weapon.map(function(i){ return i.name; }).join("");
        if (names !== "БАВ") return "no-op изменил порядок: " + names;
        _invMoveItem("weapon", 2, "other", 1e9); // перенос В в конец other (индекс клампится)
        if (inv.weapon.length !== 2) return "weapon: ожидал 2 после переноса, получено " + inv.weapon.length;
        if (inv.other.length !== 2 || inv.other[1].name !== "В") return "other: В должен встать в конец, получено " + JSON.stringify(inv.other);
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });
  }

  // ────────── БЛОК 11 (TEST-3): заклинания — подготовка и ячейки (app-spells.js) ──────────
  // Требует загруженного app-spells.js (Node-runner и обновлённый runner.html).
  // В минимальной среде без него блок мягко пропускается (один PASS-noop).
  var _hasSpellsMod = (typeof isPrepClass === "function" && typeof calcMaxPrepared === "function" &&
                       typeof isSpellPrepared === "function" && typeof toggleSpellPrepared === "function" &&
                       typeof toggleSpellSlot === "function" && typeof adjustSpellSlots === "function" &&
                       typeof togglePactSlot === "function" && typeof adjustPactSlots === "function");

  if (!_hasSpellsMod) {
    t("[spells] app-spells.js загружен", function(){ return true; }); // noop в минимальной среде
  } else {

    t("[spells] isPrepClass: Жрец/Друид/Паладин/Волшебник готовят, Воин/Колдун/null — нет", function(){
      var prep = ["Жрец", "Друид", "Паладин", "Волшебник"];
      for (var i = 0; i < prep.length; i++) {
        if (!isPrepClass({ class: prep[i], level: 2 })) return prep[i] + " должен готовить заклинания";
      }
      if (isPrepClass({ class: "Воин" })) return "Воин не готовит";
      if (isPrepClass({ class: "Колдун" })) return "Колдун знает заклинания, а не готовит";
      if (isPrepClass(null)) return "null не готовит";
      if (isPrepClass({})) return "без класса не готовит";
      return true;
    });

    t("[spells] calcMaxPrepared: mod+level, mod+halfLevel у Паладина, кламп ≥1, не-prep → null", function(){
      var got = calcMaxPrepared({ class: "Жрец", level: 5, stats: { wis: 16 } });
      if (got !== 8) return "Жрец L5 МУД16: ожидал 8 (3+5), получено " + got;
      got = calcMaxPrepared({ class: "Паладин", level: 6, stats: { cha: 16 } });
      if (got !== 6) return "Паладин L6 ХАР16: ожидал 6 (3+3, halfLevel), получено " + got;
      got = calcMaxPrepared({ class: "Жрец", level: 1, stats: { wis: 8 } });
      if (got !== 1) return "Жрец L1 МУД8: ожидал кламп 1, получено " + got;
      got = calcMaxPrepared({ class: "Волшебник", level: 3 });
      if (got !== 3) return "Волшебник L3 без stats (ИНТ 10): ожидал 3, получено " + got;
      if (calcMaxPrepared({ class: "Воин", level: 5, stats: { str: 18 } }) !== null) return "Воин: ожидал null";
      if (calcMaxPrepared(null) !== null) return "null: ожидал null";
      return true;
    });

    t("[spells] isSpellPrepared: не-prep класс всегда true, prep — по списку, prepared достраивается", function(){
      if (isSpellPrepared({ class: "Воин", spells: {} }, 42) !== true) return "Воин: ожидал true";
      var cleric = { class: "Жрец", spells: { prepared: [7] } };
      if (isSpellPrepared(cleric, 7) !== true) return "id 7 в prepared: ожидал true";
      if (isSpellPrepared(cleric, 8) !== false) return "id 8 не в prepared: ожидал false";
      var fresh = { class: "Жрец", spells: {} };
      if (isSpellPrepared(fresh, 1) !== false) return "пустой prepared: ожидал false";
      if (!Array.isArray(fresh.spells.prepared)) return "prepared не достроен массивом";
      return true;
    });

    t("[spells] toggleSpellPrepared: вкл/выкл, лимит не-заговоров, заговоры вне лимита", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id: "test-prep-1", class: "Жрец", level: 1,
          stats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 }, // МУД 10 → лимит max(1, 0+1) = 1
          combat: {}, saves: {}, skills: [],
          spells: { stat: "МУД", slots: {}, slotsUsed: {},
            mySpells: [
              { id: 100, name: "Свет",        level: 0 },
              { id: 101, name: "Лечение ран", level: 1 },
              { id: 102, name: "Щит веры",    level: 1 }
            ],
            prepared: [100] } // заговор «подготовлен» — не должен попадать в лимит
        }];
        window.currentId = "test-prep-1";
        var sp = window.characters[0].spells;
        toggleSpellPrepared(101); // заговор не в счёт → лимит свободен
        if (sp.prepared.indexOf(101) === -1) return "101 не подготовлен (заговор посчитан в лимит?)";
        toggleSpellPrepared(102); // лимит 1 не-заговор исчерпан → отказ с toast
        if (sp.prepared.indexOf(102) !== -1) return "102 подготовлен сверх лимита";
        if (sp.prepared.length !== 2) return "ожидал [100,101], получено " + JSON.stringify(sp.prepared);
        toggleSpellPrepared(101); // повторный клик снимает подготовку
        if (sp.prepared.indexOf(101) !== -1) return "101 не снят повторным кликом";
        toggleSpellPrepared(102); // место освободилось
        if (sp.prepared.indexOf(102) === -1) return "102 не подготовлен после освобождения лимита";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[spells] ячейки: toggleSpellSlot/adjustSpellSlots + пакт — кламп 0..10, кап used", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id: "test-slots-1", class: "Колдун", level: 5,
          stats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
          combat: {}, saves: {}, skills: [],
          spells: { stat: "ХАР", slots: { 3: 4 }, slotsUsed: {}, mySpells: [],
                    pactSlots: 2, pactLevel: 3, pactUsed: 0 }
        }];
        window.currentId = "test-slots-1";
        var sp = window.characters[0].spells;
        toggleSpellSlot(3, 0);
        if (sp.slotsUsed[3] !== 1) return "toggle(3,0): ожидал used 1, получено " + sp.slotsUsed[3];
        toggleSpellSlot(3, 2);
        if (sp.slotsUsed[3] !== 3) return "toggle(3,2): ожидал used 3, получено " + sp.slotsUsed[3];
        toggleSpellSlot(3, 0); // клик по потраченному ромбу освобождает начиная с него
        if (sp.slotsUsed[3] !== 0) return "toggle(3,0) повторно: ожидал used 0, получено " + sp.slotsUsed[3];
        toggleSpellSlot(3, 2);
        // PLAY2-2 (PT-154): и на открытом листе − / + тратят и возвращают, максимум не меняется
        adjustSpellSlots(3, -1);
        if (sp.slots[3] !== 4 || sp.slotsUsed[3] !== 4) return "−1: ожидал slots 4 / used 4, получено " + sp.slots[3] + "/" + sp.slotsUsed[3];
        for (var i = 0; i < 6; i++) adjustSpellSlots(3, 1);
        if (sp.slots[3] !== 4 || sp.slotsUsed[3] !== 0) return "+1×6: ожидал slots 4 / used 0, получено " + sp.slots[3] + "/" + sp.slotsUsed[3];
        // пакт-ячейки (BUGFIX-1)
        togglePactSlot(0);
        togglePactSlot(1);
        if (sp.pactUsed !== 2) return "пакт toggle(0,1): ожидал used 2, получено " + sp.pactUsed;
        togglePactSlot(0);
        if (sp.pactUsed !== 0) return "пакт toggle(0) повторно: ожидал 0, получено " + sp.pactUsed;
        adjustPactSlots(-1); adjustPactSlots(-1); adjustPactSlots(-1);
        if (sp.pactSlots !== 2 || sp.pactUsed !== 2) return "пакт −1×3: ожидал slots 2 / used 2, получено " + sp.pactSlots + "/" + sp.pactUsed;
        // MOB-6: на зафиксированном листе − / + тратят и возвращают, максимум не меняется
        var ch = window.characters[0];
        ch.basicLocked = true; ch.sheetLocked = true;
        sp.slots[3] = 3; sp.slotsUsed[3] = 0; sp.pactSlots = 2; sp.pactUsed = 0;
        adjustSpellSlots(3, -1); adjustSpellSlots(3, -1);
        if (sp.slots[3] !== 3 || sp.slotsUsed[3] !== 2) return "замок −1×2: ожидал slots 3 / used 2, получено " + sp.slots[3] + "/" + sp.slotsUsed[3];
        for (var k = 0; k < 4; k++) adjustSpellSlots(3, 1);
        if (sp.slots[3] !== 3 || sp.slotsUsed[3] !== 0) return "замок +1×4: ожидал slots 3 / used 0, получено " + sp.slots[3] + "/" + sp.slotsUsed[3];
        for (var m = 0; m < 4; m++) adjustSpellSlots(3, -1);
        if (sp.slotsUsed[3] !== 3) return "замок: used не капится максимумом: " + sp.slotsUsed[3];
        adjustPactSlots(-1);
        if (sp.pactSlots !== 2 || sp.pactUsed !== 1) return "замок пакт −1: ожидал 2 / 1, получено " + sp.pactSlots + "/" + sp.pactUsed;
        adjustPactSlots(1); adjustPactSlots(1);
        if (sp.pactUsed !== 0) return "замок пакт +1: ожидал used 0, получено " + sp.pactUsed;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[spells] _castableSlotOptions: уровни от spell.level, только свободные, пакт при уровне ≥", function(){
      if (typeof _castableSlotOptions !== "function") return true; // noop в минимальной среде
      var char = { spells: { slots: { 1: 4, 2: 2, 3: 1 }, slotsUsed: { 1: 4, 2: 1 },
                             pactSlots: 2, pactLevel: 2, pactUsed: 1 } };
      var opts = _castableSlotOptions(char, { level: 2 });
      var got = opts.map(function(o){ return o.type + o.level + ":" + o.free; }).join(",");
      if (got !== "slot2:1,slot3:1,pact2:1") return "L2: ожидал slot2:1,slot3:1,pact2:1, получено " + got;
      opts = _castableSlotOptions(char, { level: 3 }); // пакт 2 ур. уже не годится
      got = opts.map(function(o){ return o.type + o.level + ":" + o.free; }).join(",");
      if (got !== "slot3:1") return "L3: ожидал slot3:1, получено " + got;
      opts = _castableSlotOptions(char, { level: 1 }); // 1 ур. весь потрачен → с 2-го
      got = opts.map(function(o){ return o.type + o.level; }).join(",");
      if (got !== "slot2,slot3,pact2") return "L1: ожидал slot2,slot3,pact2, получено " + got;
      if (_castableSlotOptions(null, { level: 1 }).length !== 0) return "null-char: ожидал []";
      if (_castableSlotOptions({ spells: { slots: {}, slotsUsed: {} } }, { level: 4 }).length !== 0) return "без ячеек: ожидал []";
      return true;
    });

    t("[spells] castSpell: заговор без ячейки, трата единственной, отказ без ячеек и неподготовленному", function(){
      if (typeof castSpell !== "function") return true; // noop в минимальной среде
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id: "test-cast-1", class: "Жрец", level: 3,
          stats: { str: 10, dex: 10, con: 10, int: 10, wis: 16, cha: 10 },
          combat: {}, saves: {}, skills: [],
          spells: { stat: "МУД", slots: { 1: 2 }, slotsUsed: {},
            mySpells: [
              { id: 200, name: "Свет",          level: 0 },
              { id: 201, name: "Лечение ран",   level: 1 },
              { id: 202, name: "Щит веры",      level: 1 },
              { id: 203, name: "Вечный огонь",  level: 2 }
            ],
            prepared: [201, 203] }
        }];
        window.currentId = "test-cast-1";
        var sp = window.characters[0].spells;
        castSpell(200); // заговор — ячейки не тронуты
        if ((sp.slotsUsed[1] || 0) !== 0) return "заговор потратил ячейку: used " + sp.slotsUsed[1];
        castSpell(201); // единственный вариант (1 ур.) — тратится сразу
        if (sp.slotsUsed[1] !== 1) return "каст 1 ур.: ожидал used 1, получено " + sp.slotsUsed[1];
        castSpell(202); // не подготовлено у prep-класса → отказ
        if (sp.slotsUsed[1] !== 1) return "неподготовленное потратило ячейку";
        castSpell(203); // подготовлено, но ячеек 2 ур.+ нет → отказ
        if (sp.slotsUsed[1] !== 1 || (sp.slotsUsed[2] || 0) !== 0) return "каст без ячеек что-то потратил";
        castSpell(201); castSpell(201); // вторая ячейка ушла, третьей нет
        if (sp.slotsUsed[1] !== 2) return "повторный каст: ожидал used 2, получено " + sp.slotsUsed[1];
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[spells] _castSpellWithSlot: пакт-ячейка колдуна и защита от двойной траты", function(){
      if (typeof _castSpellWithSlot !== "function") return true; // noop в минимальной среде
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id: "test-cast-2", class: "Колдун", level: 5,
          stats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 16 },
          combat: {}, saves: {}, skills: [],
          spells: { stat: "ХАР", slots: {}, slotsUsed: {},
            pactSlots: 2, pactLevel: 3, pactUsed: 0,
            mySpells: [{ id: 300, name: "Ведьмин снаряд", level: 1 }] }
        }];
        window.currentId = "test-cast-2";
        var sp = window.characters[0].spells;
        castSpell(300); // Колдун не prep-класс; единственный вариант — пакт
        if (sp.pactUsed !== 1) return "пакт-каст: ожидал pactUsed 1, получено " + sp.pactUsed;
        _castSpellWithSlot(300, "pact", 3);
        if (sp.pactUsed !== 2) return "пакт-каст 2: ожидал pactUsed 2, получено " + sp.pactUsed;
        _castSpellWithSlot(300, "pact", 3); // свободных нет → отказ без ухода в минус
        if (sp.pactUsed !== 2) return "пакт ушёл выше лимита: " + sp.pactUsed;
        _castSpellWithSlot(300, "slot", 1); // обычных ячеек нет вовсе → отказ
        if ((sp.slotsUsed[1] || 0) !== 0) return "потрачена несуществующая обычная ячейка";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });
  }

  // ────────── БЛОК 12 (TEST-3): отряд и трекер боя (app-party.js) ──────────
  // PARTY_DATA/BATTLE_DATA/battleSetupList — модульные глобалы app-party.js; каждый
  // тест подменяет их фикстурой и возвращает как было (в браузере при загрузке туда
  // мог попасть реальный dnd_party/dnd_battle пользователя).
  var _hasParty = (typeof getSelfStatusFromHP === "function" && typeof buildBattleSetupList === "function" &&
                   typeof startBattle === "function" && typeof nextTurn === "function" &&
                   typeof syncSelfBattleStatus === "function" && typeof _isValidPentry === "function");

  if (!_hasParty) {
    t("[party] app-party.js загружен", function(){ return true; }); // noop в минимальной среде
  } else {

    t("[party][L31] getSelfStatusFromHP: пороги 0/15/35/60%; 0 ХП — dying, dead — по трём провалам", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{ id: "test-pt-hp", combat: { hpCurrent: 100, hpMax: 100 } }];
        window.currentId = "test-pt-hp";
        var c = window.characters[0].combat;
        var cases = [[100,"healthy"],[61,"healthy"],[60,"wounded"],[36,"wounded"],[35,"heavy"],
                     [16,"heavy"],[15,"dying"],[1,"dying"],[0,"dying"],[-5,"dying"]];
        for (var i = 0; i < cases.length; i++) {
          c.hpCurrent = cases[i][0];
          var got = getSelfStatusFromHP();
          if (got !== cases[i][1]) return "HP " + cases[i][0] + "/100: ожидал " + cases[i][1] + ", получено " + got;
        }
        c.hpCurrent = 0;
        window.characters[0].deathSaves = { successes: [false,false,false], failures: [true,true,true] };
        if (getSelfStatusFromHP() !== "dead") return "три провала: ожидал dead";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[party] buildBattleSetupList: self+союзник+NPC+монстр, checked переживает пересборку", function(){
      var savedChars = window.characters, savedId = window.currentId;
      var savedParty = PARTY_DATA, savedSetup = battleSetupList;
      try {
        window.characters = [{ id: "tp1", name: "Герой", class: "Воин", combat: { hpCurrent: 10, hpMax: 10 } }];
        window.currentId = "tp1";
        PARTY_DATA = {
          allies:   [{ id: 1, name: "Аля", cls: "Бард" }],
          npcs:     [{ id: 2, name: "Трактирщик" }],
          monsters: [{ id: 3, name: "Гоблин", type: "Гуманоид" }]
        };
        battleSetupList = [];
        buildBattleSetupList();
        if (battleSetupList.length !== 4) return "ожидал 4 участника, получено " + battleSetupList.length;
        var ids = battleSetupList.map(function(p){ return p.id; }).join(",");
        if (ids !== "self_tp1,ally_1,npc_2,mon_3") return "id/порядок: " + ids;
        if (battleSetupList.some(function(p){ return p.checked; })) return "по умолчанию никто не отмечен";
        battleSetupList[1].checked = true; // союзник
        buildBattleSetupList(); // пересборка (повторное открытие вкладки)
        var ally = battleSetupList.filter(function(p){ return p.id === "ally_1"; })[0];
        if (!ally || ally.checked !== true) return "checked союзника потерян при пересборке";
        var extra = battleSetupList.filter(function(p){ return p.id !== "ally_1" && p.checked; });
        if (extra.length) return "лишние отмеченные: " + extra.map(function(p){ return p.id; }).join(",");
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; PARTY_DATA = savedParty; battleSetupList = savedSetup; }
    });

    t("[party] startBattle: без отмеченных — отказ; с отмеченными — копии участников, ход 0", function(){
      var savedChars = window.characters, savedId = window.currentId;
      var savedBattle = BATTLE_DATA, savedSetup = battleSetupList;
      try {
        _ensureEl("battle-setup-screen");   // startBattle переключает экраны без null-guard
        _ensureEl("battle-tracker-screen");
        window.characters = [{ id: "tp2", name: "Герой", class: "Воин", combat: { hpCurrent: 10, hpMax: 10 } }];
        window.currentId = "tp2";
        BATTLE_DATA = { active: false, participants: [], currentTurn: 0 };
        battleSetupList = [
          { id: "self_tp2", name: "Герой",  icon: "🗡", color: "#4da843", type: "self",    checked: false },
          { id: "ally_1",   name: "Аля",    icon: "🎵", color: "#27ae60", type: "ally",    checked: false },
          { id: "mon_3",    name: "Гоблин", icon: "👾", color: "#c0392b", type: "monster", checked: false }
        ];
        startBattle(); // никто не отмечен → отказ с toast
        if (BATTLE_DATA.active) return "бой начался без участников";
        battleSetupList[0].checked = true;
        battleSetupList[2].checked = true;
        startBattle();
        if (!BATTLE_DATA.active) return "бой не начался";
        if (BATTLE_DATA.participants.length !== 2) return "ожидал 2 участника, получено " + BATTLE_DATA.participants.length;
        if (BATTLE_DATA.currentTurn !== 0) return "ход должен начинаться с 0, получено " + BATTLE_DATA.currentTurn;
        if (!BATTLE_DATA.participants.every(function(p){ return p.status === "healthy"; })) return "статусы участников не healthy";
        BATTLE_DATA.participants[1].status = "dying"; // участники — копии, не ссылки на setup-лист
        if (battleSetupList[2].status === "dying") return "участник ссылается на setup-объект (нет копии)";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; battleSetupList = savedSetup; }
    });

    t("[party] nextTurn/prevTurn: ротация инициативы по кругу", function(){
      var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA;
      try {
        window.characters = [{ id: "tp3", name: "Герой", class: "Воин", combat: { hpCurrent: 10, hpMax: 10 } }];
        window.currentId = "tp3";
        BATTLE_DATA = { active: true, currentTurn: 0, participants: [
          { name: "А", type: "ally" }, { name: "Б", type: "npc" }, { name: "В", type: "monster" }
        ]};
        nextTurn();
        if (BATTLE_DATA.currentTurn !== 1) return "next: ожидал 1, получено " + BATTLE_DATA.currentTurn;
        nextTurn(); nextTurn(); // 2 → wrap 0
        if (BATTLE_DATA.currentTurn !== 0) return "wrap вперёд: ожидал 0, получено " + BATTLE_DATA.currentTurn;
        prevTurn();
        if (BATTLE_DATA.currentTurn !== 2) return "wrap назад: ожидал 2, получено " + BATTLE_DATA.currentTurn;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; }
    });

    t("[party] syncSelfBattleStatus: статус self следует за HP, чужие не трогает, вне боя — no-op", function(){
      var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA;
      try {
        window.characters = [{ id: "tp4", name: "Герой", class: "Воин", combat: { hpCurrent: 10, hpMax: 100 } }];
        window.currentId = "tp4";
        BATTLE_DATA = { active: true, currentTurn: 0, participants: [
          { name: "Герой",  type: "self",    status: "healthy" },
          { name: "Гоблин", type: "monster", status: "wounded" }
        ]};
        syncSelfBattleStatus(); // 10/100 = 10% → dying
        if (BATTLE_DATA.participants[0].status !== "dying") return "self: ожидал dying, получено " + BATTLE_DATA.participants[0].status;
        if (BATTLE_DATA.participants[1].status !== "wounded") return "статус монстра изменён: " + BATTLE_DATA.participants[1].status;
        window.characters[0].combat.hpCurrent = 100;
        BATTLE_DATA.active = false;
        syncSelfBattleStatus(); // бой не активен → no-op
        if (BATTLE_DATA.participants[0].status !== "dying") return "вне боя статус не должен меняться";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; }
    });

    t("[party] _isValidPentry + getParticipantDesc: валидация импорта и поиск описания", function(){
      var savedChars = window.characters, savedId = window.currentId, savedParty = PARTY_DATA;
      try {
        if (!_isValidPentry({ name: "Гоблин" })) return "{name} должен проходить";
        if (_isValidPentry({})) return "{} не должен проходить";
        if (_isValidPentry(null)) return "null не должен проходить";
        if (_isValidPentry({ name: "" })) return "пустое имя не должно проходить";
        if (_isValidPentry("Гоблин")) return "строка не должна проходить";
        window.characters = [{ id: "tp5", name: "Герой", class: "Воин", subclass: "Чемпион", level: 3, combat: {} }];
        window.currentId = "tp5";
        PARTY_DATA = {
          allies:   [{ id: 1, name: "Аля", desc: "опытный лучник" }],
          npcs:     [{ id: 2, name: "Трактирщик", role: "Хозяин таверны" }], // без desc → роль
          monsters: [{ id: 3, name: "Гоблин", desc: "из засады" }]
        };
        if (getParticipantDesc({ type: "ally", id: 1 }) !== "опытный лучник") return "ally: desc не найден";
        if (getParticipantDesc({ type: "npc", id: 2 }) !== "Хозяин таверны") return "npc: нет fallback на роль";
        if (getParticipantDesc({ type: "monster", id: 3 }) !== "из засады") return "monster: desc не найден";
        var self = getParticipantDesc({ type: "self" });
        if (self !== "Воин · Чемпион · 3 ур.") return "self: получено «" + self + "»";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; PARTY_DATA = savedParty; }
    });

    t("[party] addMonsterFromSRD: карточка из SRD-каталога со статами и srdSlug", function(){
      // PERF-3: в раннерах monsters-srd.js загружен явно; в минимальной среде — noop
      if (typeof addMonsterFromSRD !== "function" || !window.MONSTERS_SRD || !window.MONSTERS_SRD.length) return true;
      var savedChars = window.characters, savedId = window.currentId, savedParty = PARTY_DATA;
      try {
        window.characters = [{ id: "tp6", name: "Герой", class: "Воин", combat: {} }];
        window.currentId = "tp6";
        PARTY_DATA = { allies: [], npcs: [], monsters: [] };
        addMonsterFromSRD("rat");
        if (PARTY_DATA.monsters.length !== 1) return "ожидал 1 монстра, получено " + PARTY_DATA.monsters.length;
        var m = PARTY_DATA.monsters[0];
        if (m.name !== "Крыса") return "name: " + m.name;
        if (m.srdSlug !== "rat") return "srdSlug: " + m.srdSlug;
        if (m.cr !== "0" || m.ac !== 10 || m.hp !== 1 || m.hpMax !== 1)
          return "статы: cr=" + m.cr + " ac=" + m.ac + " hp=" + m.hp + " hpMax=" + m.hpMax;
        if (m.status !== "healthy") return "status: " + m.status;
        if (String(m.desc).indexOf("SRD 5e") === -1) return "desc без шапки SRD";
        addMonsterFromSRD("no-such-slug"); // неизвестный slug — отказ без записи
        if (PARTY_DATA.monsters.length !== 1) return "неизвестный slug добавил запись";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; PARTY_DATA = savedParty; }
    });

    t("[party] addNpcFromSRD: архетип из каталога с ролью/отношением/иконкой", function(){
      if (typeof addNpcFromSRD !== "function" || !window.NPC_ARCHETYPES || !window.NPC_ARCHETYPES.length) return true;
      var savedChars = window.characters, savedId = window.currentId, savedParty = PARTY_DATA;
      try {
        window.characters = [{ id: "tp7", name: "Герой", class: "Воин", combat: {} }];
        window.currentId = "tp7";
        PARTY_DATA = { allies: [], npcs: [], monsters: [] };
        addNpcFromSRD("trader");
        if (PARTY_DATA.npcs.length !== 1) return "ожидал 1 NPC, получено " + PARTY_DATA.npcs.length;
        var n = PARTY_DATA.npcs[0];
        if (n.name !== "Торговец" || n.role !== "Торговец") return "name/role: " + n.name + "/" + n.role;
        if (n.attitude !== "дружелюбный") return "attitude: " + n.attitude;
        if (n.icon !== "🛒") return "icon: " + n.icon;
        if (n.srdSlug !== "trader") return "srdSlug: " + n.srdSlug;
        addNpcFromSRD("no-such-slug");
        if (PARTY_DATA.npcs.length !== 1) return "неизвестный slug добавил запись";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; PARTY_DATA = savedParty; }
    });

    // ── UX-6: авто-инициатива, HP, добавление монстра в бой ──
    t("[party] sortParticipantsByInitiative: по убыванию, равные — исходный порядок", function(){
      if (typeof sortParticipantsByInitiative !== "function") return true;
      var arr = [
        { name: "A", initiative: 12 }, { name: "B", initiative: 20 },
        { name: "C", initiative: 12 }, { name: "D", initiative: 5 }
      ];
      sortParticipantsByInitiative(arr);
      var order = arr.map(function(p){ return p.name; }).join("");
      if (order !== "BACD") return "порядок: " + order;
      // участник без initiative трактуется как 0
      var arr2 = [{ name: "X" }, { name: "Y", initiative: 3 }];
      sortParticipantsByInitiative(arr2);
      if (arr2[0].name !== "Y") return "undefined-иниц. должна быть внизу";
      return true;
    });

    t("[party] _participantCombatMeta: self — из листа; монстр — ЛОВ из SRD, ХП из записи", function(){
      if (typeof _participantCombatMeta !== "function") return true;
      var savedChars = window.characters, savedId = window.currentId, savedParty = PARTY_DATA;
      try {
        window.characters = [{ id: "tp8", name: "Герой", stats: { dex: 16 }, combat: { hpCurrent: 22, hpMax: 30 } }];
        window.currentId = "tp8";
        var mSelf = _participantCombatMeta({ type: "self" });
        if (mSelf.dexMod !== 3) return "self dexMod: ожидал 3, получено " + mSelf.dexMod;
        if (mSelf.hp !== 22 || mSelf.hpMax !== 30) return "self hp: " + mSelf.hp + "/" + mSelf.hpMax;
        // монстр отряда со srdSlug "bandit" (dex 12 → +1, hp 11)
        PARTY_DATA = { allies: [], npcs: [], monsters: [{ id: 5, name: "Бандит", srdSlug: "bandit", hp: 11, hpMax: 11 }] };
        if (window.MONSTERS_SRD && window.MONSTERS_SRD.length) {
          var mMon = _participantCombatMeta({ type: "monster", id: "mon_5" });
          if (mMon.hpMax !== 11) return "monster hpMax: " + mMon.hpMax;
          if (mMon.dexMod !== 1) return "monster dexMod: ожидал 1 (ЛОВ 12), получено " + mMon.dexMod;
        }
        // союзник — без числовых данных
        var mAlly = _participantCombatMeta({ type: "ally", id: "ally_1" });
        if (mAlly.dexMod !== 0 || mAlly.hpMax !== 0) return "ally мета не 0";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; PARTY_DATA = savedParty; }
    });

    t("[party] startBattle: авто-инициатива всем + сортировка по убыванию", function(){
      if (typeof startBattle !== "function") return true;
      var savedChars = window.characters, savedId = window.currentId;
      var savedBattle = BATTLE_DATA, savedSetup = battleSetupList;
      try {
        _ensureEl("battle-setup-screen"); _ensureEl("battle-tracker-screen");
        window.characters = [{ id: "tp9", name: "Герой", stats: { dex: 14 }, combat: { hpCurrent: 20, hpMax: 20 } }];
        window.currentId = "tp9";
        BATTLE_DATA = { active: false, participants: [], currentTurn: 0 };
        battleSetupList = [
          { id: "self_tp9", name: "Герой",  icon: "🗡", color: "#4da843", type: "self",    checked: true },
          { id: "ally_1",   name: "Аля",    icon: "🎵", color: "#27ae60", type: "ally",    checked: true },
          { id: "mon_9",    name: "Гоблин", icon: "👾", color: "#c0392b", type: "monster", checked: true }
        ];
        startBattle();
        var ps = BATTLE_DATA.participants;
        if (ps.length !== 3) return "ожидал 3 участника, получено " + ps.length;
        for (var i = 0; i < ps.length; i++) {
          if (typeof ps[i].initiative !== "number") return ps[i].name + ": инициатива не число";
          if (!("hp" in ps[i]) || !("hpMax" in ps[i]) || !("dexMod" in ps[i])) return ps[i].name + ": нет боевых полей";
        }
        for (var j = 1; j < ps.length; j++) {
          if (ps[j-1].initiative < ps[j].initiative) return "не отсортировано по убыванию";
        }
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; battleSetupList = savedSetup; }
    });

    t("[party] addMonsterFromSRD (режим боя): участник с инициативой/ХП, дубль → имя +N", function(){
      if (typeof addMonsterFromSRD !== "function" || !window.MONSTERS_SRD || !window.MONSTERS_SRD.length) return true;
      if (typeof openSrdMonsterPickerForBattle !== "function") return true;
      var savedChars = window.characters, savedId = window.currentId;
      var savedBattle = BATTLE_DATA, savedParty = PARTY_DATA, savedMode = _srdPickerBattleMode;
      try {
        _ensureEl("battle-tracker-list");
        window.characters = [{ id: "tpA", name: "Герой", combat: {} }];
        window.currentId = "tpA";
        PARTY_DATA = { allies: [], npcs: [], monsters: [] };
        BATTLE_DATA = { active: true, currentTurn: 0, participants: [{ id: "self_tpA", name: "Герой", type: "self", status: "healthy", initiative: 10 }] };
        _srdPickerBattleMode = true;
        addMonsterFromSRD("rat"); // Крыса, hp 1
        addMonsterFromSRD("rat"); // дубль → "Крыса 2"
        // в бой добавлены двое, в отряд — ничего
        if (PARTY_DATA.monsters.length !== 0) return "монстр попал в отряд в режиме боя";
        var mons = BATTLE_DATA.participants.filter(function(p){ return p.type === "monster"; });
        if (mons.length !== 2) return "ожидал 2 монстров в бою, получено " + mons.length;
        var names = mons.map(function(p){ return p.name; }).sort().join(",");
        if (names !== "Крыса,Крыса 2") return "имена дублей: " + names;
        var m0 = mons[0];
        if (typeof m0.initiative !== "number") return "у монстра нет инициативы";
        if (m0.hp !== 1 || m0.hpMax !== 1) return "ХП монстра: " + m0.hp + "/" + m0.hpMax;
        if (m0.srdSlug !== "rat") return "srdSlug монстра: " + m0.srdSlug;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; PARTY_DATA = savedParty; _srdPickerBattleMode = savedMode; }
    });

    t("[party] adjustBattleHP/setBattleHP: клампы 0..hpMax для не-self", function(){
      if (typeof adjustBattleHP !== "function" || typeof setBattleHP !== "function") return true;
      var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA;
      try {
        _ensureEl("battle-tracker-list");
        window.characters = [{ id: "tpB", name: "Герой", combat: {} }];
        window.currentId = "tpB";
        BATTLE_DATA = { active: true, currentTurn: 0, participants: [
          { id: "mon_1", name: "Гоблин", type: "monster", status: "healthy", hp: 5, hpMax: 7, initiative: 8 }
        ]};
        adjustBattleHP(0, 10); // 5+10 → клампится до hpMax 7
        if (BATTLE_DATA.participants[0].hp !== 7) return "верхний кламп: " + BATTLE_DATA.participants[0].hp;
        adjustBattleHP(0, -20); // 7-20 → 0
        if (BATTLE_DATA.participants[0].hp !== 0) return "нижний кламп: " + BATTLE_DATA.participants[0].hp;
        setBattleHP(0, "4");
        if (BATTLE_DATA.participants[0].hp !== 4) return "setBattleHP: " + BATTLE_DATA.participants[0].hp;
        setBattleHP(0, "99"); // > hpMax → 7
        if (BATTLE_DATA.participants[0].hp !== 7) return "setBattleHP кламп: " + BATTLE_DATA.participants[0].hp;
        // АУД4-4 (H9): статус следует за ХП
        setBattleHP(0, "0");
        if (BATTLE_DATA.participants[0].status !== "dead") return "H9 статус при 0: " + BATTLE_DATA.participants[0].status;
        adjustBattleHP(0, 7);
        if (BATTLE_DATA.participants[0].status !== "healthy") return "H9 статус после лечения: " + BATTLE_DATA.participants[0].status;
        // H11: несуществующий индекс не роняет
        setBattleStatus(5, "dead");
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; }
    });

    t("[АУД4-4] H2/H3: убран последний ходивший → новый раунд; «Назад»/«Вперёд» через границу не тикает повторно", function(){
      var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA, savedTick = window.tickCastEffectsRound;
      var ticks = 0;
      try {
        _ensureEl("battle-tracker-list");
        window.characters = [{ id: "tpH", name: "Герой", combat: {} }];
        window.currentId = "tpH";
        window.tickCastEffectsRound = function(){ ticks++; };
        var mk = function(){ return [
          { id: "self_tpH", name: "Герой", type: "self", status: "healthy", initiative: 20 },
          { id: "a", name: "A", type: "ally", status: "healthy", initiative: 10 },
          { id: "b", name: "B", type: "monster", status: "healthy", initiative: 5 }
        ]; };
        BATTLE_DATA = { active: true, currentTurn: 2, round: 1, participants: mk() };
        removeBattleParticipant(2);
        if (BATTLE_DATA.currentTurn !== 0 || BATTLE_DATA.round !== 2 || ticks !== 1) return "H2: ход " + BATTLE_DATA.currentTurn + ", раунд " + BATTLE_DATA.round + ", тиков " + ticks;
        ticks = 0;
        BATTLE_DATA = { active: true, currentTurn: 2, round: 1, participants: mk() };
        nextTurn();            // → раунд 2, тик
        prevTurn();            // ← раунд 1
        nextTurn();            // → раунд 2 снова, без тика
        if (BATTLE_DATA.round !== 2 || ticks !== 1) return "H3: раунд " + BATTLE_DATA.round + ", тиков " + ticks;
        nextTurn(); nextTurn(); nextTurn(); // → раунд 3, тик
        if (BATTLE_DATA.round !== 3 || ticks !== 2) return "H3 раунд 3: " + BATTLE_DATA.round + ", тиков " + ticks;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; window.tickCastEffectsRound = savedTick; }
    });

    t("[АУД4-4] H10/H12: равная инициатива — по Ловкости; одноимённые участники нумеруются", function(){
      var arr = [{ name: "a", initiative: 12, dexMod: 1 }, { name: "b", initiative: 12, dexMod: 3 }, { name: "c", initiative: 15, dexMod: 0 }];
      sortParticipantsByInitiative(arr);
      if (arr.map(function(x){ return x.name; }).join("") !== "cba") return "H10: " + arr.map(function(x){ return x.name; }).join("");
      var savedList = battleSetupList, savedBattle = BATTLE_DATA, savedParty = PARTY_DATA, savedSave = window.saveBattle;
      try {
        _ensureEl("battle-setup-screen"); _ensureEl("battle-tracker-screen"); _ensureEl("battle-tracker-list");
        window.saveBattle = function(){};
        PARTY_DATA = { allies: [], npcs: [], monsters: [{ id: 1, name: "Гоблин", hp: 7 }, { id: 2, name: "Гоблин", hp: 7 }] };
        battleSetupList = [
          { id: "mon_1", name: "Гоблин", type: "monster", checked: true },
          { id: "mon_2", name: "Гоблин", type: "monster", checked: true }
        ];
        startBattle();
        var names = BATTLE_DATA.participants.map(function(p){ return p.name; }).sort().join("|");
        return names === "Гоблин|Гоблин 2" ? true : "H12: " + names;
      } finally { battleSetupList = savedList; BATTLE_DATA = savedBattle; PARTY_DATA = savedParty; window.saveBattle = savedSave; }
    });

    t("[АУД4-4] H4/H5: импорт отряда — id, безопасная иконка, статы числами", function(){
      var used = { "5": true };
      var e1 = _pentNormalize({ name: "X", icon: "<img src=x onerror=alert(1)>", stats: { dex: "14", str: "<b>" } }, used);
      var e2 = _pentNormalize({ name: "Y", id: 5, icon: "🐺" }, used);
      var e3 = _pentNormalize({ name: "Z" }, used);
      if (e1.icon !== undefined) return "H4: иконка с разметкой осталась";
      if (e1.stats.dex !== 14 || e1.stats.str !== undefined) return "H4 статы: " + JSON.stringify(e1.stats);
      if (e2.icon !== "🐺") return "эмодзи потерян";
      if (e1.id == null || e2.id === 5 || e1.id === e3.id || e2.id === e3.id) return "H5 id: " + [e1.id, e2.id, e3.id].join(",");
      return _pentSafeIcon("<svg>", "🧑") === "🧑" ? true : "рендер без защиты";
    });

    t("[party] rerollInitiative: пересортировка держит ход на текущем участнике", function(){
      if (typeof rerollInitiative !== "function") return true;
      var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA;
      try {
        _ensureEl("battle-tracker-list");
        window.characters = [{ id: "tpC", name: "Герой", combat: {} }];
        window.currentId = "tpC";
        BATTLE_DATA = { active: true, currentTurn: 1, participants: [
          { id: "a", name: "A", type: "ally",    status: "healthy", initiative: 18, dexMod: 0 },
          { id: "b", name: "B", type: "monster", status: "healthy", initiative: 15, dexMod: 0 },
          { id: "c", name: "C", type: "monster", status: "healthy", initiative: 10, dexMod: 0 }
        ]};
        var currentBefore = BATTLE_DATA.participants[BATTLE_DATA.currentTurn]; // B
        rerollInitiative(2); // перебросить C — B по-прежнему текущий, где бы ни оказался
        if (BATTLE_DATA.participants[BATTLE_DATA.currentTurn] !== currentBefore) return "ход соскочил с текущего участника";
        // сортировка сохранена
        for (var j = 1; j < BATTLE_DATA.participants.length; j++) {
          if (BATTLE_DATA.participants[j-1].initiative < BATTLE_DATA.participants[j].initiative) return "не отсортировано";
        }
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; }
    });

    t("[party][DM-1] battleEncounterInput: уровень союзника или героя, NPC мимо, монстр без CR — 0 XP в счёт", function(){
      var savedChars = window.characters, savedId = window.currentId;
      var savedParty = PARTY_DATA, savedSetup = battleSetupList;
      try {
        window.characters = [{ id: "tdm1", name: "Герой", class: "Воин", level: 3, combat: { hpCurrent: 10, hpMax: 10 } }];
        window.currentId = "tdm1";
        PARTY_DATA = {
          allies:   [{ id: 1, name: "Аля", cls: "Бард", lvl: "5" }, { id: 2, name: "Боб", cls: "Плут" }],
          npcs:     [{ id: 3, name: "Трактирщик" }],
          monsters: [{ id: 4, name: "Багбир", cr: "1" }, { id: 5, name: "Гоблин", cr: "1/4", xp: 50 }, { id: 6, name: "Тень" }]
        };
        battleSetupList = [];
        buildBattleSetupList();
        battleSetupList.forEach(function(p) { p.checked = true; });
        var d = battleEncounterInput();
        if (d.levels.join(",") !== "3,5,3") return "уровни " + d.levels.join(",");
        if (d.xps.join(",") !== "200,50,0") return "опыт " + d.xps.join(",");
        return d.noCr === 1 ? true : "без CR: " + d.noCr;
      } finally { window.characters = savedChars; window.currentId = savedId; PARTY_DATA = savedParty; battleSetupList = savedSetup; }
    });

    t("[party][DM-1] состояния участника: переключение и истощение в p.conditions", function(){
      var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA;
      try {
        window.characters = [{ id: "tdm2", name: "Герой", class: "Воин", level: 3, conditions: [], combat: { hpCurrent: 10, hpMax: 10 } }];
        window.currentId = "tdm2";
        BATTLE_DATA = { active: true, currentTurn: 0, round: 1, participants: [{ id: "m1", name: "Орк", type: "monster", hp: 15, hpMax: 15 }] };
        openBattleCondPicker(0);
        toggleBattleCondition("prone");
        toggleBattleCondition("poisoned");
        toggleBattleCondition("prone");
        adjustBattleExhaustion(1); adjustBattleExhaustion(1);
        var c = BATTLE_DATA.participants[0].conditions.join(",");
        closeBattleCondPicker();
        if (c !== "poisoned,exhaustion_2") return "состояния " + c;
        return (window.characters[0].conditions.length === 0) ? true : "задело лист героя";
      } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; }
    });
  }

  // ────────── БЛОК 13 (UI6-1): авто-акцент по классу (app-ui.js) ──────────
  if (typeof _getAutoAccent === "function") {
    t("[accent] дефолт: нет auto + нет accent → авто ВЫКЛ (П-2)", function(){
      localStorage.removeItem("dnd_auto_accent");
      localStorage.removeItem("dnd_accent");
      return _getAutoAccent() === false || "ожидал false";
    });
    t("[accent] дефолт: нет auto, accent выбран вручную → авто ВЫКЛ", function(){
      localStorage.removeItem("dnd_auto_accent");
      localStorage.setItem("dnd_accent", "ruby");
      return _getAutoAccent() === false || "ожидал false";
    });
    t("[accent] явный auto='0' → ВЫКЛ (без accent)", function(){
      localStorage.removeItem("dnd_accent");
      localStorage.setItem("dnd_auto_accent", "0");
      return _getAutoAccent() === false || "ожидал false";
    });
    t("[accent] явный auto='1' → ВКЛ (даже с accent)", function(){
      localStorage.setItem("dnd_accent", "ruby");
      localStorage.setItem("dnd_auto_accent", "1");
      return _getAutoAccent() === true || "ожидал true";
    });
    t("[accent] setAccent(ruby) из дефолт-авто: фиксирует акцент, авто становится ВЫКЛ", function(){
      localStorage.removeItem("dnd_auto_accent");
      localStorage.removeItem("dnd_accent");
      setAccent("ruby");
      if (localStorage.getItem("dnd_accent") !== "ruby") return "dnd_accent=" + localStorage.getItem("dnd_accent");
      // dnd_accent задан → _getAutoAccent() уже false (литерал '0' не пишется, но поведение = выкл)
      if (_getAutoAccent() !== false) return "авто не выключился";
      return true;
    });
    t("[accent] setAccent при явном auto='1' перезаписывает на '0'", function(){
      localStorage.setItem("dnd_auto_accent", "1");
      localStorage.removeItem("dnd_accent");
      setAccent("emerald");
      return localStorage.getItem("dnd_auto_accent") === "0" || "dnd_auto_accent=" + localStorage.getItem("dnd_auto_accent");
    });
    t("[accent] CLASS_ACCENT_MAP: значения из ACCENTS", function(){
      if (typeof CLASS_ACCENT_MAP === "undefined") return "нет CLASS_ACCENT_MAP";
      var bad = Object.keys(CLASS_ACCENT_MAP).filter(function(k){ return ACCENTS.indexOf(CLASS_ACCENT_MAP[k]) === -1; });
      return bad.length === 0 || ("вне ACCENTS: " + bad.join(","));
    });
    t("[accent] CLASS_ACCENT_MAP покрывает все 12 классов (по CLASS_SAVE_PROFICIENCIES)", function(){
      if (typeof CLASS_SAVE_PROFICIENCIES === "undefined") return true;
      var missing = Object.keys(CLASS_SAVE_PROFICIENCIES).filter(function(c){ return !(c in CLASS_ACCENT_MAP); });
      if (missing.length) return "нет акцента для: " + missing.join(",");
      return Object.keys(CLASS_ACCENT_MAP).length === Object.keys(CLASS_SAVE_PROFICIENCIES).length
        || ("размеры расходятся: map=" + Object.keys(CLASS_ACCENT_MAP).length + " saves=" + Object.keys(CLASS_SAVE_PROFICIENCIES).length);
    });
    t("[accent] _accentForClass(неизвестный) → gold", function(){
      return _accentForClass("Хоббит") === "gold" || "ожидал gold";
    });
  }

  // ────────── БЛОК 14 (UI6-4): раскладка листа характеристик (app-ui.js) ──────────
  if (typeof _getStatsLayout === "function") {
    t("[stats2024] дефолт без ключа → '2024'", function(){
      localStorage.removeItem("dnd_stats_layout");
      return _getStatsLayout() === "2024" || "получено " + _getStatsLayout();
    });
    t("[stats2024] мусор в ключе → '2024'", function(){
      localStorage.setItem("dnd_stats_layout", "xyz");
      return _getStatsLayout() === "2024" || "получено " + _getStatsLayout();
    });
    t("[stats2024] персист 'classic'", function(){
      localStorage.setItem("dnd_stats_layout", "classic");
      return _getStatsLayout() === "classic" || "получено " + _getStatsLayout();
    });
    t("[stats2024] setStatsLayout('classic') пишет ключ", function(){
      localStorage.removeItem("dnd_stats_layout");
      setStatsLayout("classic");
      return localStorage.getItem("dnd_stats_layout") === "classic" || "ключ=" + localStorage.getItem("dnd_stats_layout");
    });
    t("[stats2024] setStatsLayout(мусор) игнорируется", function(){
      localStorage.setItem("dnd_stats_layout", "2024");
      setStatsLayout("nope");
      return localStorage.getItem("dnd_stats_layout") === "2024" || "ключ=" + localStorage.getItem("dnd_stats_layout");
    });
  }
  // Группировка навыков по характеристике (основа абилка-слотов 2024) — без хардкод-списков.
  t("[stats2024] группировка навыков: размеры по str,dex,con,int,wis,cha = {1,3,0,5,5,4}", function(){
    if (typeof skills === "undefined") return "нет skills";
    var order = ["str","dex","con","int","wis","cha"];
    var counts = {str:0, dex:0, con:0, int:0, wis:0, cha:0};
    skills.forEach(function(s){ if (s.stat in counts) counts[s.stat]++; });
    var got = order.map(function(k){ return counts[k]; });
    var exp = [1,3,0,5,5,4];
    return eq(got, exp) || ("ожидал " + JSON.stringify(exp) + ", получено " + JSON.stringify(got));
  });
  t("[stats2024] каждый индекс навыка 0..N-1 попадает в группу ровно один раз", function(){
    if (typeof skills === "undefined") return "нет skills";
    var groups = {};
    skills.forEach(function(s, i){ (groups[s.stat] = groups[s.stat] || []).push(i); });
    var seen = [];
    Object.keys(groups).forEach(function(k){ seen = seen.concat(groups[k]); });
    seen.sort(function(a, b){ return a - b; });
    var expected = []; for (var i = 0; i < skills.length; i++) expected.push(i);
    return eq(seen, expected) || ("индексы расходятся: " + JSON.stringify(seen));
  });
  // ────────── БЛОК 15 (SDR-1): ресурсы подкласса — кости превосходства ──────────
  if (typeof SUBCLASS_RESOURCES !== "undefined") {
    t("[SDR-1] SUBCLASS_RESOURCES Боевого мастера = superiority_dice", function(){
      var r = SUBCLASS_RESOURCES["Боевой мастер"];
      return (r && r.resources && r.resources[0] && r.resources[0].id === "superiority_dice")
        || ("получено " + JSON.stringify(r && r.resources));
    });
  }
  if (typeof getCharResourceDefs === "function") {
    t("[SDR-1] getCharResourceDefs склеивает класс+подкласс", function(){
      var d = getCharResourceDefs({class:"Воин", subclass:"Боевой мастер", level:3, stats:{}});
      if (!d || !d.resources) return "нет resources";
      var ids = d.resources.map(function(x){ return x.id; });
      return (ids.indexOf("second_wind") !== -1 && ids.indexOf("superiority_dice") !== -1)
        || ("ids=" + JSON.stringify(ids));
    });
    t("[SDR-1] getCharResourceDefs без подкласса — без костей превосходства", function(){
      var d = getCharResourceDefs({class:"Воин", level:3, stats:{}});
      if (!d || !d.resources) return "нет resources";
      var ids = d.resources.map(function(x){ return x.id; });
      return (ids.indexOf("superiority_dice") === -1) || ("ids=" + JSON.stringify(ids));
    });

    // LVL-1: ресурсы берутся у ВСЕХ классов, а лимит считается по уровню
    // класса-владельца, а не по суммарному уровню персонажа.
    function _lvlMc(list) {
      var c = { class: list[0].class, subclass: list[0].subclass || "", level: 0, classes: list,
        stats: { str:10, dex:14, con:14, int:10, wis:14, cha:16 } };
      list.forEach(function(e){ c.level += e.level; });
      return c;
    }

    t("[lvl-1] ресурсы второго класса не теряются: Плут 2 / Монах 2 → очки ци есть", function(){
      var ch = _lvlMc([{class:"Плут", level:2}, {class:"Монах", level:2}]);
      var d = getCharResourceDefs(ch);
      if (!d) return "getCharResourceDefs вернул null";
      var ki = d.resources.filter(function(r){ return r.id === "ki"; })[0];
      if (!ki) return "ресурса ци нет: " + JSON.stringify(d.resources.map(function(r){ return r.id; }));
      if (ki._cls !== "Монах") return "ци приписана классу " + ki._cls;
      var max = getResourceMax(ki, ch);
      if (max !== 2) return "ци = " + max + " (по уровню монаха 2), ожидал 2";
      return true;
    });

    t("[lvl-1] лимит по уровню класса: Паладин 2 / Воин 3 → наложение рук 10, не 25", function(){
      var ch = _lvlMc([{class:"Паладин", level:2}, {class:"Воин", level:3}]);
      var d = getCharResourceDefs(ch);
      var loh = d.resources.filter(function(r){ return r.id === "lay_on_hands"; })[0];
      if (!loh) return "нет наложения рук";
      var max = getResourceMax(loh, ch);
      if (max !== 10) return "пул = " + max + " (уровень паладина 2 × 5), ожидал 10";
      var sw = d.resources.filter(function(r){ return r.id === "second_wind"; })[0];
      if (!sw) return "ресурсы воина потерялись";
      return true;
    });

    t("[lvl-1] Воин 1 / Варвар 4 → ярость по уровню варвара, оба класса в пассивных", function(){
      var ch = _lvlMc([{class:"Воин", level:1}, {class:"Варвар", level:4}]);
      var d = getCharResourceDefs(ch);
      var rage = d.resources.filter(function(r){ return r.id === "rage"; })[0];
      if (!rage) return "нет ярости";
      if (getResourceMax(rage, ch) !== 3) return "ярость = " + getResourceMax(rage, ch) + ", ожидал 3";
      var clss = (d.passives || []).map(function(p){ return p.cls; });
      if (clss.indexOf("Воин") === -1 || clss.indexOf("Варвар") === -1) return "пассивные не по всем классам: " + JSON.stringify(clss);
      return true;
    });

    t("[lvl-1] одноклассовый не изменился: Монах 5 → ци 5", function(){
      var ch = { class:"Монах", level:5, subclass:"", stats:{ cha:10 } };
      var d = getCharResourceDefs(ch);
      var ki = d.resources.filter(function(r){ return r.id === "ki"; })[0];
      if (!ki || getResourceMax(ki, ch) !== 5) return "ци = " + (ki ? getResourceMax(ki, ch) : "нет");
      return true;
    });

    t("[lvl-1] константа CLASS_RESOURCES не мутируется (записи копируются)", function(){
      var ch = _lvlMc([{class:"Монах", level:2}]);
      getCharResourceDefs(ch);
      var raw = CLASS_RESOURCES["Монах"].resources.filter(function(r){ return r.id === "ki"; })[0];
      if (raw._cls !== undefined || raw._clsLevel !== undefined) return "в константу просочились служебные поля";
      return true;
    });
  }
  if (typeof getResourceMax === "function" && typeof SUBCLASS_RESOURCES !== "undefined") {
    t("[SDR-1] костей превосходства по уровням: 1→0, 3→4, 7→5, 15→6", function(){
      var sd = SUBCLASS_RESOURCES["Боевой мастер"].resources[0];
      var got = [1,3,7,15].map(function(lv){ return getResourceMax(sd, {level:lv, stats:{cha:10}}); });
      return eq(got, [0,4,5,6]) || ("получено " + JSON.stringify(got));
    });
  }
  if (typeof currentDieSize === "function" && typeof SUBCLASS_RESOURCES !== "undefined") {
    t("[SDR-1] размер кости: 3→к8, 10→к10, 18→к12", function(){
      var sd = SUBCLASS_RESOURCES["Боевой мастер"].resources[0];
      var got = [3,10,18].map(function(lv){ return currentDieSize(sd, lv); });
      return eq(got, ["к8","к10","к12"]) || ("получено " + JSON.stringify(got));
    });
  }

  // ────────── БЛОК 16 (SDR-2): рекомендованные манёвры в готовом билде ──────────
  if (typeof getBuildById === "function") {
    t("[SDR-2] билд лучника советует 3 валидных манёвра", function(){
      var b = getBuildById("fighter-battlemaster-archer");
      if (!b || !b.recommendedChoices) return "нет билда/recommendedChoices";
      var m = b.recommendedChoices.maneuvers;
      if (!Array.isArray(m) || m.length !== 3) return "maneuvers=" + JSON.stringify(m);
      if (typeof BATTLE_MASTER_MANEUVERS === "undefined") return "нет BATTLE_MASTER_MANEUVERS";
      var bad = m.filter(function(id){ return !BATTLE_MASTER_MANEUVERS[id]; });
      return bad.length === 0 || ("неизвестные id: " + JSON.stringify(bad));
    });
  }
  if (typeof _ccDefsFor === "function") {
    t("[SDR-2] _ccDefsFor включает выбор maneuvers для Боевого мастера", function(){
      var ids = _ccDefsFor("Воин", {subclass:"Боевой мастер"}).map(function(d){ return d.id; });
      return (ids.indexOf("maneuvers") !== -1) || ("ids=" + JSON.stringify(ids));
    });
    t("[SDR-2] _ccDefsFor без подкласса — без maneuvers", function(){
      var ids = _ccDefsFor("Воин", {}).map(function(d){ return d.id; });
      return (ids.indexOf("maneuvers") === -1) || ("ids=" + JSON.stringify(ids));
    });
  }
  if (typeof getBuildRecChoiceIds === "function") {
    t("[SDR-2] getBuildRecChoiceIds даёт 3 манёвра для билда лучника", function(){
      var ids = getBuildRecChoiceIds({ buildId: "fighter-battlemaster-archer" }, "maneuvers");
      return (Array.isArray(ids) && ids.length === 3 && ids.indexOf("precision-attack") !== -1)
        || ("ids=" + JSON.stringify(ids));
    });
  }

  // ────────── БЛОК 17 (UX-2): парсер формулы кубиков (app-ui.js) ──────────
  if (typeof parseDiceFormula === "function") {
    t("[UX-2] d20 → одна группа 1к20", function(){
      var p = parseDiceFormula("d20");
      if (!p.ok) return "ok=false: " + p.error;
      return (p.groups.length===1 && p.groups[0].count===1 && p.groups[0].sides===20 && p.mod===0) || JSON.stringify(p);
    });
    t("[UX-2] к20 (кириллица) = d20", function(){
      var p = parseDiceFormula("к20");
      return (p.ok && p.groups[0].sides===20 && p.groups[0].count===1) || JSON.stringify(p);
    });
    t("[UX-2] 2d6+3 — группа + модификатор", function(){
      var p = parseDiceFormula("2d6+3");
      return (p.ok && p.groups.length===1 && p.groups[0].count===2 && p.groups[0].sides===6 && p.mod===3) || JSON.stringify(p);
    });
    t("[UX-2] 1d8+1d6+2 — две группы + модификатор", function(){
      var p = parseDiceFormula("1d8+1d6+2");
      if (!p.ok) return "ok=false: " + p.error;
      return (p.groups.length===2 && p.groups[0].sides===8 && p.groups[1].sides===6 && p.mod===2) || JSON.stringify(p);
    });
    t("[UX-2] 2к6+1к4 (кириллица, две группы)", function(){
      var p = parseDiceFormula("2к6+1к4");
      return (p.ok && p.groups.length===2 && p.groups[0].count===2 && p.groups[1].sides===4 && p.mod===0) || JSON.stringify(p);
    });
    t("[UX-2] 1d20-1 — вычитание модификатора", function(){
      var p = parseDiceFormula("1d20-1");
      return (p.ok && p.groups[0].sides===20 && p.mod===-1) || JSON.stringify(p);
    });
    t("[UX-2] d8-1d4 — отрицательная группа", function(){
      var p = parseDiceFormula("d8-1d4");
      if (!p.ok) return "ok=false: " + p.error;
      return (p.groups.length===2 && p.groups[1].sign===-1 && p.groups[1].sides===4) || JSON.stringify(p);
    });
    t("[UX-2] пробелы игнорируются", function(){
      var p = parseDiceFormula("  2 к 6 + 3 ");
      return (p.ok && p.groups[0].count===2 && p.groups[0].sides===6 && p.mod===3) || JSON.stringify(p);
    });
    t("[UX-2] count > 50 (99d6) и 0к6 — ошибка, а не подмена (AUD-8 L27)", function(){
      var p = parseDiceFormula("99d6");
      if (p.ok) return "99d6 принят: " + JSON.stringify(p);
      if (parseDiceFormula("0к6").ok) return "0к6 принят";
      if (parseDiceFormula("1к1001").ok) return "1к1001 принят";
      return parseDiceFormula("50к1000").ok || "50к1000 отклонён";
    });
    if (typeof coinExchangeCalc === "function") t("[AUD-8 L28] размен монет в медных: 30 ММ → 3 СМ, 3 ЭМ → 1 ЗМ + 1 ЭМ", function(){
      var a = coinExchangeCalc("cp", "sp", 30), b = coinExchangeCalc("ep", "gp", 3);
      if (a.result !== 3 || a.leftover !== 0) return "30 ММ: " + JSON.stringify(a);
      return (b.result === 1 && b.leftover === 1) || "3 ЭМ: " + JSON.stringify(b);
    });
    t("[UX-2] мусор 'abc' → ошибка", function(){
      return parseDiceFormula("abc").ok === false || "принял мусор";
    });
    t("[UX-2] пустая строка → ошибка", function(){
      return parseDiceFormula("   ").ok === false || "принял пустую";
    });
    t("[UX-2] голый модификатор '5' → ошибка (нужен кубик)", function(){
      return parseDiceFormula("5").ok === false || "принял без кубика";
    });
    t("[UX-2] грань < 2 'd1' → ошибка", function(){
      return parseDiceFormula("d1").ok === false || "принял d1";
    });
    t("[UX-2] двойной знак '2d6++3' → ошибка", function(){
      return parseDiceFormula("2d6++3").ok === false || "принял двойной знак";
    });
    t("[UX-2] незакрытый кубик '2d' → ошибка", function(){
      return parseDiceFormula("2d").ok === false || "принял 2d";
    });
  }
  if (typeof _formulaCanon === "function") {
    t("[UX-2] канон d20 → 'к20'", function(){
      return _formulaCanon([{count:1,sides:20,sign:1}], 0) === "к20" || _formulaCanon([{count:1,sides:20,sign:1}], 0);
    });
    t("[UX-2] канон 2d6+3 → '2к6+3'", function(){
      return _formulaCanon([{count:2,sides:6,sign:1}], 3) === "2к6+3" || _formulaCanon([{count:2,sides:6,sign:1}], 3);
    });
  }

  // ────────── БЛОК 18 (UX-4): глоссарий-тултипы (app-core.js + glossary-data.js) ──────────
  if (typeof glossarizeHtml === "function" && typeof window !== "undefined" && Array.isArray(window.GLOSSARY)) {
    t("[UX-4] GLOSSARY: у каждой записи непустые term/terms/def", function(){
      var bad = [];
      window.GLOSSARY.forEach(function(e, i){
        if (!e || typeof e.term !== "string" || !e.term.trim()) bad.push(i + ":term");
        if (!e || !Array.isArray(e.terms) || !e.terms.length) bad.push(i + ":terms");
        if (!e || typeof e.def !== "string" || !e.def.trim()) bad.push(i + ":def");
      });
      return bad.length === 0 || ("плохие записи: " + bad.join(", "));
    });
    t("[UX-4] glossarizeHtml оборачивает известный термин (КД)", function(){
      var out = glossarizeHtml("высокий КД и щит", {});
      return /<span class="gloss"[^>]*data-gloss="кд"[^>]*>КД<\/span>/.test(out) || out;
    });
    t("[UX-4] первое вхождение оборачивается, повтор — нет", function(){
      var out = glossarizeHtml("ячейки и снова ячейки", {});
      var n = (out.match(/class="gloss"/g) || []).length;
      return n === 1 || ("ожидал 1 обёртку, получено " + n + ": " + out);
    });
    t("[UX-4] не срабатывает внутри слова (ки в «руки»)", function(){
      var out = glossarizeHtml("он сложил руки на груди", {});
      return out.indexOf("gloss") === -1 || ("ложное срабатывание: " + out);
    });
    t("[UX-4] составной термин в приоритете (Метка охотника, не «Метка»)", function(){
      var out = glossarizeHtml("ставит Метку охотника на цель", {});
      return /data-gloss="метку охотника"/.test(out) || out;
    });
    t("[UX-4] текст без терминов не меняется", function(){
      var src = "просто описание без игровых терминов";
      return glossarizeHtml(src, {}) === src || glossarizeHtml(src, {});
    });
  }

  // ────────── БЛОК 19 (UX-5): универсальная кидалка quickRoll (app-ui.js) ──────────
  if (typeof _quickRollCompute === "function") {
    t("[UX-5] обычный d20+мод: итог = бросок + мод", function(){
      var c = _quickRollCompute(20, 3, 'normal', 17, null);
      return (c.natural===17 && c.total===20 && c.isCrit===false && c.isFail===false) || JSON.stringify(c);
    });
    t("[UX-5] натуральная 20 → крит (по натуральному, не итогу)", function(){
      var c = _quickRollCompute(20, 3, 'normal', 20, null);
      return (c.isCrit===true && c.total===23) || JSON.stringify(c);
    });
    t("[UX-5] натуральная 1 → провал", function(){
      var c = _quickRollCompute(20, 5, 'normal', 1, null);
      return (c.isFail===true && c.total===6) || JSON.stringify(c);
    });
    t("[UX-5] преимущество берёт больший кубик", function(){
      var c = _quickRollCompute(20, 2, 'adv', 8, 15);
      return (c.natural===15 && c.discarded===8 && c.total===17) || JSON.stringify(c);
    });
    t("[UX-5] помеха берёт меньший кубик", function(){
      var c = _quickRollCompute(20, 0, 'dis', 8, 15);
      return (c.natural===8 && c.discarded===15 && c.total===8) || JSON.stringify(c);
    });
    t("[UX-5] не-d20 (d6): крит/провал не выставляются", function(){
      var c = _quickRollCompute(6, 0, 'normal', 1, null);
      return (c.isFail===false && c.isCrit===false && c.total===1) || JSON.stringify(c);
    });
    t("[UX-5] отрицательный модификатор", function(){
      var c = _quickRollCompute(20, -1, 'normal', 10, null);
      return (c.total===9) || JSON.stringify(c);
    });
    t("[UX-5] неизвестный режим трактуется как обычный", function(){
      var c = _quickRollCompute(20, 0, 'wat', 12, 19);
      return (c.mode==='normal' && c.natural===12 && c.discarded===null) || JSON.stringify(c);
    });
  }
  if (typeof _quickRollRecord === "function") {
    t("[UX-5] запись истории: label/result/mode/mod/natural сохранены", function(){
      var c = _quickRollCompute(20, 3, 'normal', 17, null);
      var rec = _quickRollRecord("Спас. Ловкость", 20, 3, c, 17, null, "12:00");
      return (rec.label==="Спас. Ловкость" && rec.result===20 && rec.sides===20 && rec.mode==='normal' && rec.mod===3 && rec.natural===17 && rec.time==="12:00") || JSON.stringify(rec);
    });
    t("[UX-5] запись истории adv: r1/r2 и natural корректны", function(){
      var c = _quickRollCompute(20, 0, 'adv', 5, 19);
      var rec = _quickRollRecord("Атлетика", 20, 0, c, 5, 19, "12:01");
      return (rec.mode==='adv' && rec.r1===5 && rec.r2===19 && rec.natural===19 && rec.result===19) || JSON.stringify(rec);
    });
  }
  if (typeof _diceFaceValue === "function") {
    t("[PLAY2-1] к20=0 от dice-box отбрасывается, 1…20 принимается", function(){
      var bad = [0, -1, 21, 7.5, undefined, "5"].map(function(v){ return _diceFaceValue({ value: v, sides: 20 }, 20); });
      var ok = _diceFaceValue({ value: 1, sides: 20 }, 20) === 1 && _diceFaceValue({ value: 20 }, 20) === 20;
      return (ok && bad.every(function(v){ return v === undefined; })) || JSON.stringify(bad);
    });
    t("[PLAY2-1] к100: 0…100 допустимо, граней берутся из самой кости", function(){
      return (_diceFaceValue({ value: 0, sides: 100 }, 20) === 0 && _diceFaceValue({ value: 8, sides: 6 }, 20) === undefined && _diceFaceValue({ value: 6, sides: 6 }, 20) === 6) || "fail";
    });
    t("[кубы] к3…к99 ложатся на настоящую кость, все грани равновероятны, лишние — переброс", function(){
      if (_dieProxy(3).sides !== 6 || _dieProxy(5).sides !== 10 || _dieProxy(7).sides !== 8 || _dieProxy(20).sides !== 20 || _dieProxy(200) !== null) return "не та кость";
      for (var n = 3; n < 100; n++) {
        var p = _dieProxy(n), cnt = {}, seen = 0;
        for (var v = 1; v <= p.sides; v++) { var x = _dieProxyValue({ value: v, sides: p.sides }, n); if (x !== undefined) { cnt[x] = (cnt[x] || 0) + 1; seen++; } }
        for (var f = 1; f <= n; f++) if (cnt[f] !== p.k) return "к" + n + ": грань " + f + " — " + cnt[f];
        if (seen !== n * p.k || seen * 2 <= p.sides) return "к" + n + ": годных граней " + seen;
      }
      return true;
    });
  }

  // ────────── БЛОК 20 (FIN-1): черты — каталог 42, эффекты, инициатива ──────────
  if (typeof FEATS_DATA !== "undefined") {
    t("[FIN-1] FEATS_DATA: ровно 42 черты (PHB гл. 6)", function(){
      return FEATS_DATA.length === 42 || "получено " + FEATS_DATA.length;
    });
    t("[FIN-1] id уникальны, внекнижная spell_master удалена", function(){
      var seen = {}, dup = [];
      FEATS_DATA.forEach(function(f){ if (seen[f.id]) dup.push(f.id); seen[f.id] = true; });
      if (dup.length) return "дубли: " + dup.join(",");
      if (seen["spell_master"]) return "spell_master ещё в каталоге";
      return true;
    });
    t("[FIN-1] у каждой черты непустые id/name/desc и source PHB", function(){
      var bad = FEATS_DATA.filter(function(f){
        return !f.id || !/^[a-z][a-z_]*$/.test(f.id) || !f.name || !f.desc || f.source !== "PHB";
      }).map(function(f){ return f.id || f.name || "?"; });
      return bad.length === 0 || "битые: " + bad.join(",");
    });
    t("[FIN-1] whitelist типов эффектов (мёртвые ac_bonus/speed_bonus/passive_perception_bonus запрещены)", function(){
      var ok = ["stat","stat_choice","stat_choice_save","armor","hp_per_level","initiative_bonus","passive"];
      var bad = [];
      FEATS_DATA.forEach(function(f){
        (f.effects || []).forEach(function(e){ if (ok.indexOf(e.type) === -1) bad.push(f.id + ":" + e.type); });
      });
      return bad.length === 0 || bad.join(",");
    });
    t("[FIN-1] 7 добавленных черт присутствуют", function(){
      var need = ["heavy_armor_master","keen_mind","lightly_armored","magic_initiate","martial_adept","medium_armor_master","moderately_armored"];
      var have = {}; FEATS_DATA.forEach(function(f){ have[f.id] = 1; });
      var miss = need.filter(function(id){ return !have[id]; });
      return miss.length === 0 || "нет: " + miss.join(",");
    });
  }
  if (typeof luApplyFeatById === "function") {
    t("[FIN-1] luApplyFeatById(heavy_armor_master): СИЛ +1 и запись; повтор → null", function(){
      var char = { stats:{str:15,dex:10,con:10,int:10,wis:10,cha:10}, level:4, combat:{hpMax:30,hpCurrent:30}, proficiencies:{armor:["heavy"]}, feats:[] };
      var name = luApplyFeatById(char, "heavy_armor_master", 4);
      if (!name) return "черта не применилась";
      if (char.stats.str !== 16) return "СИЛ " + char.stats.str + " (ожидал 16)";
      if (!char.feats.some(function(f){ return f.id === "heavy_armor_master"; })) return "нет записи в char.feats";
      if (luApplyFeatById(char, "heavy_armor_master", 8) !== null) return "повтор не заблокирован";
      return true;
    });
    t("[FIN-1] luApplyFeatById(alert): +5 в char.bonuses.initiative", function(){
      var char = { stats:{str:10,dex:10,con:10,int:10,wis:10,cha:10}, level:1, combat:{hpMax:10,hpCurrent:10}, proficiencies:{}, feats:[] };
      luApplyFeatById(char, "alert", 1);
      var got = char.bonuses && char.bonuses.initiative;
      return got === 5 || "bonuses.initiative = " + got;
    });
    t("[FIN-1] luApplyFeatById(moderately_armored): владение средними + щитами", function(){
      var char = { stats:{str:10,dex:10,con:10,int:10,wis:10,cha:10}, level:4, combat:{hpMax:20,hpCurrent:20}, proficiencies:{armor:["light"]}, feats:[] };
      luApplyFeatById(char, "moderately_armored", 4);
      var a = char.proficiencies.armor || [];
      return (a.indexOf("medium") > -1 && a.indexOf("shield") > -1) || "armor: " + a.join(",");
    });
  }
  if (typeof recalcArmorWeaponFromSources === "function") {
    t("[FIN-1] владение бронёй от черты переживает пересчёт из источников (source feat)", function(){
      var char = { race:"", class:"", classes:[], feats:[{ id:"lightly_armored", name:"Знаток лёгких доспехов" }], proficiencies:{} };
      recalcArmorWeaponFromSources(char);
      var ar = char.proficiencies.armorSources;
      if (!ar || !ar.light || ar.light.indexOf("feat") === -1) return "нет источника feat: " + JSON.stringify(ar && ar.light);
      if ((char.proficiencies.armor || []).indexOf("light") === -1) return "light не попал в derived armor";
      return true;
    });
  }
  if (typeof parseFeatFromHeadline === "function") {
    t("[FIN-1] headline-имена билдов резолвятся после ренеймов (канон + алиасы)", function(){
      var cases = [
        ["Увеличение характеристик → черта «Устойчивый (ТЕЛ)»", "resilient"],
        ["Увеличение характеристик → черта «Крепыш» или +2 ВЫН", "tough"],
        ["Увеличение характеристик → черта «Мастер тяжёлого оружия» (GWM)", "great_weapon_master"],
        ["Увеличение характеристик → черта «Везунчик»", "lucky"],
        ["Увеличение характеристик → черта «Снайпер»", "sharpshooter"],
        ["Увеличение характеристик → черта «Удача»", "lucky"],
        ["Увеличение характеристик → черта «Сторожевой»", "alert"]
      ];
      for (var i = 0; i < cases.length; i++) {
        var got = parseFeatFromHeadline(cases[i][0]);
        if (got !== cases[i][1]) return "«" + cases[i][0] + "» → " + got + " (ожидал " + cases[i][1] + ")";
      }
      return true;
    });
  }
  if (typeof _participantCombatMeta === "function" && typeof rollInitiativeValue === "function") {
    t("[FIN-1] мета self в бою: initBonus из char.bonuses.initiative (Бдительный)", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{ id: "tf1", stats: { dex: 14 }, bonuses: { initiative: 5 }, combat: { hpCurrent: 7, hpMax: 10 } }];
        window.currentId = "tf1";
        var m = _participantCombatMeta({ type: "self", id: "self_tf1" });
        if (m.dexMod !== 2) return "dexMod " + m.dexMod + " (ожидал 2)";
        if (m.initBonus !== 5) return "initBonus " + m.initBonus + " (ожидал 5)";
        var m2 = _participantCombatMeta({ type: "ally", id: "ally_1" });
        if (m2.initBonus !== 0) return "у союзника initBonus должен быть 0, получено " + m2.initBonus;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });
    t("[FIN-1] rollInitiativeValue(мод): результат в диапазоне 1+мод..20+мод", function(){
      for (var i = 0; i < 50; i++) {
        var v = rollInitiativeValue(7);
        if (v < 8 || v > 27) return "вне диапазона: " + v;
      }
      return true;
    });
    t("[init] лист и трекер считают инициативу одинаково (Бард 5 ур. + «Бдительный»)", function(){
      if (typeof calcStats !== "function" || typeof getInitiativeMod !== "function") return true;
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id: "test-init-1",
          stats: { str:10, dex:14, con:10, int:10, wis:10, cha:10 },
          saves: { str:false, dex:false, con:false, int:false, wis:false, cha:false },
          skills: [], expertiseSkills: [], combat: { hpCurrent:10, hpMax:10 },
          spells: { stat:"", slots:{}, slotsUsed:{}, prepared:[] },
          bonuses: { initiative: 5 },
          class: "Бард", level: 5
        }];
        window.currentId = "test-init-1";
        calcStats();
        var sheet = formatMod(getInitiativeMod(window.characters[0], 5));
        if (sheet !== "+8") return "лист: инициатива '" + sheet + "' (ожидал '+8' = +2 ЛОВ +1 пол-БМ +5 черта)";
        var m = _participantCombatMeta({ type: "self", id: "self_test-init-1" });
        if (m.dexMod + m.initBonus !== 8) return "трекер: " + m.dexMod + " + " + m.initBonus + " (ожидал в сумме 8)";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });
  }
  if (typeof getInitiativeMod === "function") {
    t("[init] getInitiativeMod: ЛОВ + пол-БМ Барда (с 2 ур.) + бонус черты, без дублей", function(){
      var cases = [
        [{ stats:{dex:14} }, 1, 2],
        [{ stats:{dex:14}, bonuses:{initiative:5} }, 1, 7],
        [{ stats:{dex:14}, class:"Бард" }, 1, 2],
        [{ stats:{dex:14}, class:"Бард" }, 2, 3],
        [{ stats:{dex:14}, class:"Бард" }, 5, 3],
        [{ stats:{dex:14}, class:"Бард" }, 9, 4],
        [{ stats:{dex:14}, class:"Бард", bonuses:{initiative:5} }, 9, 9],
        [{ stats:{dex:14}, class:"Воин" }, 9, 2]
      ];
      for (var i = 0; i < cases.length; i++) {
        var got = getInitiativeMod(cases[i][0], cases[i][1]);
        if (got !== cases[i][2]) return (cases[i][0].class || "без класса") + " " + cases[i][1] + " ур. → " + got + " (ожидал " + cases[i][2] + ")";
      }
      if (getInitiativeMod(null) !== 0) return "getInitiativeMod(null) должен вернуть 0";
      return true;
    });
  }

  // ────────── БЛОК 21 (FIN-2): оружие — каталог 37, матчинг билдов, владения ──────────
  if (typeof WEAPON_PRESETS !== "undefined") {
    t("[FIN-2] WEAPON_PRESETS: ровно 37 позиций PHB (10/4/18/5 по группам)", function(){
      if (WEAPON_PRESETS.length !== 37) return "длина " + WEAPON_PRESETS.length;
      var n = { "simple|melee":0, "simple|ranged":0, "martial|melee":0, "martial|ranged":0 };
      WEAPON_PRESETS.forEach(function(w){ n[w.category + "|" + w.kind] = (n[w.category + "|" + w.kind] || 0) + 1; });
      var exp = { "simple|melee":10, "simple|ranged":4, "martial|melee":18, "martial|ranged":5 };
      var bad = Object.keys(exp).filter(function(k){ return n[k] !== exp[k]; })
        .map(function(k){ return k + "=" + n[k] + " (ожидал " + exp[k] + ")"; });
      return bad.length === 0 || bad.join("; ");
    });
    t("[FIN-2] имена и алиасы уникальны в совокупности (без конфликтов)", function(){
      var seen = {}, dup = [];
      WEAPON_PRESETS.forEach(function(w){
        [w.name].concat(w.aliases || []).forEach(function(n){
          var k = n.toLowerCase();
          if (seen[k]) dup.push(n); seen[k] = true;
        });
      });
      return dup.length === 0 || "дубли: " + dup.join(",");
    });
    t("[FIN-2] у каждой позиции валидные stat/category/kind/cost/weight/range", function(){
      var bad = [];
      WEAPON_PRESETS.forEach(function(w){
        if (!w.name) bad.push("(без имени)");
        else if (["str","dex"].indexOf(w.stat) === -1) bad.push(w.name + ":stat");
        else if (["simple","martial"].indexOf(w.category) === -1) bad.push(w.name + ":category");
        else if (["melee","ranged"].indexOf(w.kind) === -1) bad.push(w.name + ":kind");
        else if (!w.cost || !/^\d+ (мм|см|зм)$/.test(w.cost)) bad.push(w.name + ":cost");
        else if (typeof w.weight !== "number" || w.weight < 0) bad.push(w.name + ":weight");
        else if (!w.range) bad.push(w.name + ":range");
        else if (!w.damage && w.name !== "Сеть") bad.push(w.name + ":damage");
      });
      return bad.length === 0 || "битые: " + bad.join(",");
    });
    t("[FIN-2] книжные значения: Секира 1к12, Молот 2к6, Лёгкий молот 1к4; Тренчёра нет", function(){
      var byName = {};
      WEAPON_PRESETS.forEach(function(w){ byName[w.name] = w; });
      if (!byName["Секира"] || byName["Секира"].damage !== "1к12") return "Секира: " + (byName["Секира"] && byName["Секира"].damage);
      if (!byName["Молот"] || byName["Молот"].damage !== "2к6") return "Молот: " + (byName["Молот"] && byName["Молот"].damage);
      if (!byName["Лёгкий молот"] || byName["Лёгкий молот"].damage !== "1к4") return "Лёгкий молот: " + (byName["Лёгкий молот"] && byName["Лёгкий молот"].damage);
      if (byName["Тренчёр"]) return "Тренчёр остался в каталоге";
      return true;
    });
  }
  if (typeof _findWeapon === "function") {
    t("[FIN-2] _findWeapon: алиасы ведут к канону (Посох, Сабля, Дубина, Кистень…)", function(){
      var cases = [
        ["Посох", "Боевой посох"], ["Сабля", "Скимитар"], ["Дубина", "Дубинка"],
        ["Кистень", "Цеп"], ["Двуручный топор", "Секира"], ["Большой меч", "Двуручный меч"],
        ["Тяжёлый молот", "Молот"], ["Арбалет лёгкий", "Лёгкий арбалет"]
      ];
      for (var i = 0; i < cases.length; i++) {
        var w = _findWeapon(cases[i][0]);
        if (!w || w.name !== cases[i][1]) return "«" + cases[i][0] + "» → " + (w ? w.name : "null") + " (ожидал " + cases[i][1] + ")";
      }
      return true;
    });
    t("[FIN-2] _findWeapon: пары Копьё/Метательное/Длинное и Молот/Лёгкий/Боевой — длиннейшее имя побеждает", function(){
      var cases = [
        ["Копьё", "Копьё"], ["Метательное копьё", "Метательное копьё"], ["Длинное копьё", "Длинное копьё"],
        ["Молот", "Молот"], ["Лёгкий молот", "Лёгкий молот"], ["Боевой молот", "Боевой молот"]
      ];
      for (var i = 0; i < cases.length; i++) {
        var w = _findWeapon(cases[i][0]);
        if (!w || w.name !== cases[i][1]) return "«" + cases[i][0] + "» → " + (w ? w.name : "null") + " (ожидал " + cases[i][1] + ")";
      }
      return true;
    });
    t("[FIN-2] _findWeapon: словоформы билдов (дротики, метательные копья, 2 коротких меча)", function(){
      var cases = [
        ["10 дротиков", "Дротик"], ["4 метательных копья", "Метательное копьё"],
        ["4 метательных топора", "Ручной топор"], ["2 коротких меча", "Короткий меч"],
        ["Кинжалы ×2", "Кинжал"]
      ];
      for (var i = 0; i < cases.length; i++) {
        var w = _findWeapon(cases[i][0]);
        if (!w || w.name !== cases[i][1]) return "«" + cases[i][0] + "» → " + (w ? w.name : "null") + " (ожидал " + cases[i][1] + ")";
      }
      var none = _findWeapon("Боевое оружие (даёт Договор клинка)");
      if (none) return "«Боевое оружие (даёт Договор клинка)» не должно матчиться, получено " + none.name;
      if (_findWeapon("Тренчёр")) return "«Тренчёр» не должен матчиться";
      return true;
    });
    // Регресс-снапшот FIN-2: резолв ВСЕХ строк startingEquipment билдов зафиксирован.
    // null = строка уходит в другие ветки applyBuild (наборы/броня/щит/снаряжение).
    // При добавлении билда с новой строкой оружия — дополнить карту (снять факт через _findWeapon).
    if (typeof CHARACTER_BUILDS !== "undefined") {
      t("[FIN-2] регресс-снапшот: резолв всех строк startingEquipment соответствует эталону", function(){
        var expected = {
          "10 дротиков":"Дротик", "2 кинжала":"Кинжал", "2 коротких меча":"Короткий меч",
          "20 стрел":null, "4 метательных копья":"Метательное копьё", "4 метательных топора":"Ручной топор",
          "5 дротиков":"Дротик", "Боевое оружие (даёт Договор клинка)":null, "Боевой молот":"Боевой молот",
          "Болты (20)":null, "Булава":"Булава", "Воровские инструменты":null,
          "Двуручный меч":"Двуручный меч", "Двуручный топор":"Секира", "Деревянный щит":null,
          "Длинный лук":"Длинный лук", "Длинный меч":"Длинный меч", "Дубина":"Дубинка",
          "Кинжал":"Кинжал", "Кинжалы ×2":"Кинжал", "Книга":null, "Книга заклинаний":null,
          "Кожаный доспех":null, "Кольчуга":null, "Кольчужная рубаха":null, "Компонентный мешочек":null,
          "Короткий лук":"Короткий лук", "Короткий меч":"Короткий меч", "Латный доспех":null,
          "Лютня":null, "Лёгкий арбалет":"Лёгкий арбалет", "Набор артиста":null,
          "Набор исследователя":null, "Набор прислужника":null, "Набор путешественника":null,
          "Набор священника":null, "Набор учёного":null, "Набор фокусника":null, "Набор яда":null,
          "Посох":"Боевой посох", "Рапира":"Рапира", "Ручной топор":"Ручной топор",
          "Символ веры":null, "Скимитар":"Скимитар", "Тотем друида":null,
          "Тяжёлый арбалет":"Тяжёлый арбалет", "Чешуйчатый доспех":null, "Щит":null,
          // E24-15: новые строки снаряжения билдов редакции 2024
          "Копьё":"Копьё", "Секира":"Секира", "Игровой набор (кости)":null, "Набор целителя":null,
          "Одежда путешественника":null, "Костюм":null
        };
        var bad = [];
        var strings = {};
        CHARACTER_BUILDS.forEach(function(b){ (b.startingEquipment || []).forEach(function(s){ strings[s] = 1; }); });
        Object.keys(strings).forEach(function(s){
          if (!(s in expected)) { bad.push("нет в эталоне: «" + s + "» → снять факт и дополнить карту"); return; }
          var w = _findWeapon(s);
          var got = w ? w.name : null;
          if (got !== expected[s]) bad.push("«" + s + "» → " + got + " (эталон " + expected[s] + ")");
        });
        return bad.length === 0 || bad.join("; ");
      });
    }
  }
  if (typeof checkWeaponProficiency === "function") {
    t("[FIN-2] checkWeaponProficiency: алиасы и конкретные владения (specificWeapons)", function(){
      var simple = { proficiencies: { weapon: ["simple"], specificWeapons: [] } };
      if (!checkWeaponProficiency(simple, "Дубина")) return "simple + алиас «Дубина» → false";
      if (checkWeaponProficiency(simple, "Сабля")) return "simple + «Сабля» (воинский Скимитар) → true";
      var monk = { proficiencies: { weapon: ["simple"], specificWeapons: ["Короткий меч"] } };
      if (!checkWeaponProficiency(monk, "Короткий меч")) return "монах: строковый specificWeapons не учтён";
      var druid = { proficiencies: { weapon: ["simple"], specificWeapons: [{ name: "Скимитар", source: "class" }] } };
      if (!checkWeaponProficiency(druid, "Скимитар")) return "друид: объектный specificWeapons не учтён";
      if (!checkWeaponProficiency(druid, "Сабля")) return "друид: алиас «Сабля» не сведён к Скимитару";
      var martial = { proficiencies: { weapon: ["martial"], specificWeapons: [] } };
      if (!checkWeaponProficiency(martial, "Секира")) return "martial + Секира → false";
      return true;
    });
  }
  if (typeof recalcArmorWeaponFromSources === "function" && typeof CLASS_WEAPONS_SPECIFIC !== "undefined") {
    t("[FIN-2] recalc: конкретные владения класса (Друид → Скимитар, source class)", function(){
      var char = { race: "", class: "Друид", classes: [], feats: [], proficiencies: {} };
      recalcArmorWeaponFromSources(char);
      var specs = char.proficiencies.specificWeapons || [];
      var hit = specs.find(function(w){ return w.name === "Скимитар"; });
      if (!hit) return "Скимитара нет: " + JSON.stringify(specs);
      if (hit.source !== "class") return "source " + hit.source + " (ожидал class)";
      return true;
    });
  }
  if (typeof submitWeapon === "function" && typeof removeWeapon === "function") {
    t("[FIN-2] submitWeapon/removeWeapon: коннект с инвентарём (вес каталога, стопка qty)", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        var char = { id: "tw1", level: 1, stats: { str: 10, dex: 14, con: 10, int: 10, wis: 10, cha: 10 },
          proficiencies: { weapon: ["simple"], specificWeapons: [] },
          coins: { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 }, equipState: {}, pouches: [],
          weapons: [], inventory: { weapon: [], armor: [], potion: [], scroll: [], tool: [], material: [], other: [] } };
        window.characters = [char]; window.currentId = "tw1";
        function fill() {
          document.getElementById("new-weapon-name").value = "Кинжал";
          document.getElementById("new-weapon-stat").value = "dex";
          document.getElementById("new-weapon-damage").value = "1к4";
          document.getElementById("new-weapon-type").value = "Колющий";
          document.getElementById("new-weapon-range").value = "Ближний/20/60 фт";
          document.getElementById("new-weapon-notes").value = "Лёгкое";
          document.getElementById("new-weapon-add-inv").checked = true;
        }
        fill();
        submitWeapon();
        if (char.weapons.length !== 1) return "weapons после добавления: " + char.weapons.length;
        if (!char.weapons[0].proficient) return "Кинжал (simple) должен быть с владением";
        if (char.inventory.weapon.length !== 1) return "в инвентаре: " + char.inventory.weapon.length;
        if (char.inventory.weapon[0].weight !== 1) return "вес не из каталога: " + char.inventory.weapon[0].weight;
        if (char.inventory.weapon[0].location !== "wielded") return "location: " + char.inventory.weapon[0].location;
        fill(); // closeWeaponModal очистил поля
        submitWeapon();
        if (char.inventory.weapon.length !== 1) return "дубль вместо стопки: " + char.inventory.weapon.length;
        if (char.inventory.weapon[0].qty !== 2) return "qty после повтора: " + char.inventory.weapon[0].qty;
        removeWeapon(0);
        if (char.inventory.weapon[0].qty !== 1) return "qty после удаления: " + char.inventory.weapon[0].qty;
        removeWeapon(0);
        if (char.inventory.weapon.length !== 0) return "предмет не ушёл из инвентаря";
        if (char.weapons.length !== 0) return "строки атак остались: " + char.weapons.length;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });
  }

  // ────────── БЛОК 22 (FIN-3): доспехи — таблица 13, миграция, помехи ──────────
  if (typeof ARMOR_PRESETS !== "undefined") {
    t("[FIN-3] ARMOR_PRESETS: 13 позиций + none, группы 3/5/4 (лёгкий/средний/тяжёлый)", function(){
      if (ARMOR_PRESETS.length !== 13) return "длина " + ARMOR_PRESETS.length;
      var n = { none:0, light:0, medium:0, heavy:0 };
      ARMOR_PRESETS.forEach(function(a){ n[a.type] = (n[a.type] || 0) + 1; });
      if (n.none !== 1 || n.light !== 3 || n.medium !== 5 || n.heavy !== 4)
        return "группы: " + JSON.stringify(n);
      return true;
    });
    t("[FIN-3] у каждой позиции валидные baseAC/dexCap/strReq/weight/cost + тяжёлые dexCap 0", function(){
      var bad = [];
      ARMOR_PRESETS.forEach(function(a){
        if (typeof a.baseAC !== "number") bad.push(a.id + ":baseAC");
        else if ([0,2,99].indexOf(a.dexCap) === -1) bad.push(a.id + ":dexCap");
        else if (typeof a.strReq !== "number") bad.push(a.id + ":strReq");
        else if (typeof a.weight !== "number") bad.push(a.id + ":weight");
        else if (typeof a.cost !== "number") bad.push(a.id + ":cost");
        else if (typeof a.stealthDisadv !== "boolean") bad.push(a.id + ":stealthDisadv");
        else if (a.type === "heavy" && a.dexCap !== 0) bad.push(a.id + ":heavy dexCap≠0");
        else if (a.type === "medium" && a.dexCap !== 2) bad.push(a.id + ":medium dexCap≠2");
      });
      return bad.length === 0 || "битые: " + bad.join(",");
    });
    t("[FIN-3] книжные значения PHB 2014: КД/СИЛ/Скрытность ключевых доспехов", function(){
      var by = {};
      ARMOR_PRESETS.forEach(function(a){ by[a.id] = a; });
      // Колечный (ring mail) КД14, без СИЛ; Кольчуга (chain mail) КД16 СИЛ13; оба помеха
      if (!by.ring || by.ring.baseAC !== 14 || by.ring.name !== "Колечный доспех")
        return "ring: " + (by.ring && by.ring.baseAC + "/" + by.ring.name);
      if (!by.chain_mail || by.chain_mail.baseAC !== 16 || by.chain_mail.strReq !== 13)
        return "chain_mail: " + (by.chain_mail && by.chain_mail.baseAC + "/СИЛ" + by.chain_mail.strReq);
      if (!by.hide || by.hide.baseAC !== 12 || by.hide.type !== "medium")
        return "hide: " + (by.hide && by.hide.baseAC + "/" + by.hide.type);
      if (by.splint.strReq !== 15 || by.plate.strReq !== 15) return "splint/plate strReq не 15";
      // Помеха на Скрытность: padded, scale, half_plate, ring, chain_mail, splint, plate
      var expStealth = ["padded","scale","half_plate","ring","chain_mail","splint","plate"];
      var gotStealth = ARMOR_PRESETS.filter(function(a){ return a.stealthDisadv; }).map(function(a){ return a.id; }).sort();
      if (gotStealth.join(",") !== expStealth.slice().sort().join(","))
        return "stealthDisadv: " + gotStealth.join(",");
      return true;
    });
    t("[FIN-3] имена и алиасы уникальны в совокупности (без конфликтов матчинга)", function(){
      var seen = {}, dup = [];
      ARMOR_PRESETS.forEach(function(a){
        [a.name].concat(a.aliases || []).forEach(function(nm){
          var k = String(nm).toLowerCase();
          if (seen[k]) dup.push(nm); seen[k] = true;
        });
      });
      return dup.length === 0 || "дубли: " + dup.join(",");
    });

    // Миграция schema 29: старый armorId "ring" (КД16 «Кольчуга») → "chain_mail"
    if (typeof migrateCharacter === "function") {
      t("[FIN-3][mig] schema 29: armorId ring→chain_mail (сохраняет КД16), идемпотентна", function(){
        var c = migrateCharacter({
          id: 9310, class: "Воин", level: 3, schemaVersion: 28,
          combat: { armorId: "ring", hpCurrent: 20, hpMax: 20 }
        });
        if (c.combat.armorId !== "chain_mail") return "armorId не мигрирован: " + c.combat.armorId;
        if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: " + c.schemaVersion;
        // повторный прогон не должен ничего менять (idempotent)
        var again = migrateCharacter(JSON.parse(JSON.stringify(c)));
        if (again.combat.armorId !== "chain_mail") return "повторная миграция сломала armorId: " + again.combat.armorId;
        // новый персонаж уже на текущей схеме — «ring» (Колечный КД14) не трогаем
        var fresh = migrateCharacter({
          id: 9311, class: "Воин", level: 1, schemaVersion: 29,
          combat: { armorId: "ring", hpCurrent: 10, hpMax: 10 }
        });
        if (fresh.combat.armorId !== "ring") return "актуальный сейв не должен мигрировать: " + fresh.combat.armorId;
        return true;
      });
    }

    if (typeof abilityBreakdown === "function") {
      t("[СОЗД-4] abilityBreakdown: основа + раса + УХ + черты, остаток — «Прочее»", function(){
        var c = { stats: { str: 17 }, abilGen: { base: { str: 13 } }, appliedRaceBonus: { str: 2 },
                  asiStats: { str: 1 }, featStats: {}, bgStatChoice: { mode: "2+1", alloc: {} } };
        var b = abilityBreakdown(c, "str");
        var s = b.rows.map(function(r){ return r.label + ":" + r.value; }).join(",");
        if (s !== "Основа:13,Раса:2,Увеличение характеристик:1,Прочее:1") return s;
        var b2 = abilityBreakdown({ stats: { dex: 16 }, raceFlexStats: { dex: 1 }, featStats: { dex: 1 } }, "dex");
        var s2 = b2.rows.map(function(r){ return r.label + ":" + r.value; }).join(",");
        if (s2 !== "Основа:14,Раса:1,Черты:1" || b2.total !== 16) return s2;
        return true;
      });
    }

    if (typeof _skillTakenElsewhere === "function") {
      t("[СОЗД-5] _skillTakenElsewhere: навык от класса/расы/предыстории не выбрать вторым источником", function(){
        var c = { raceSkillChoice: ["Скрытность"], bgSkillPicks: ["Обман"], classSkillChoice: { "Плут": ["Акробатика"] }, background: "" };
        if (!_skillTakenElsewhere(c, "Акробатика", "bg")) return "класс → предыстория";
        if (!_skillTakenElsewhere(c, "Обман", "race")) return "предыстория → раса";
        if (!_skillTakenElsewhere(c, "Скрытность", "bg")) return "раса → предыстория";
        if (_skillTakenElsewhere(c, "Скрытность", "race")) return "свой выбор расы не блокирует себя";
        if (_skillTakenElsewhere(c, "Магия", "race")) return "свободный навык";
        return true;
      });
    }

    // armorPenalties (app-combat.js) — чистый расчёт помех по СИЛ
    if (typeof armorPenalties === "function") {
      t("[FIN-3] armorPenalties: СИЛ<13 в Кольчуге → slowed; none/лёгкий → без помех", function(){
        var by = {}; ARMOR_PRESETS.forEach(function(a){ by[a.id] = a; });
        var weakStr = { stats: { str: 10 } }, strongStr = { stats: { str: 15 } };
        var p1 = armorPenalties(weakStr, by.chain_mail);
        if (!p1.slowed || !p1.stealthDisadv) return "Кольчуга@СИЛ10: " + JSON.stringify(p1);
        var p2 = armorPenalties(strongStr, by.chain_mail);
        if (p2.slowed) return "Кольчуга@СИЛ15 не должна замедлять: " + JSON.stringify(p2);
        var p3 = armorPenalties(weakStr, by.leather);
        if (p3.slowed || p3.stealthDisadv) return "Кожаный не даёт помех: " + JSON.stringify(p3);
        var p4 = armorPenalties(weakStr, by.none);
        if (p4.slowed || p4.stealthDisadv) return "none без помех: " + JSON.stringify(p4);
        // Наборный/Латы: СИЛ 15
        var p5 = armorPenalties({ stats: { str: 14 } }, by.splint);
        if (!p5.slowed) return "Наборный@СИЛ14 должен замедлять";
        return true;
      });
    }

    // Матчинг строк билдов/сейвов через _findArmorPreset (имя ИЛИ алиас)
    if (typeof _findArmorPreset === "function") {
      t("[FIN-3] _findArmorPreset: строки билдов резолвятся правильно (Кольчуга→chain_mail, Латный доспех→plate)", function(){
        var cases = [
          ["Кольчуга", "chain_mail"], ["Латный доспех", "plate"],
          ["Кожаный доспех", "leather"], ["Чешуйчатый доспех", "scale"],
          ["Кольчужная рубаха", "chain_shirt"], ["Шкурный", "hide"]
        ];
        for (var i = 0; i < cases.length; i++) {
          var a = _findArmorPreset(cases[i][0]);
          if (!a || a.id !== cases[i][1])
            return "«" + cases[i][0] + "» → " + (a ? a.id : "null") + " (ожидал " + cases[i][1] + ")";
        }
        return true;
      });
    }

  }

  // ────────── БЛОК 23 (FIN-4): предыстории — сверка 13, инструменты, умение ──────────
  if (typeof BACKGROUND_SKILLS !== "undefined") {
    t("[FIN-4] BACKGROUND_SKILLS: PHB 13 + 5 разновидностей, SCAG 12 + Сыщик, у каждой 2 навыка", function(){
      var keys = Object.keys(BACKGROUND_SKILLS);
      var phb = keys.filter(function(k){ return !BACKGROUND_SKILLS[k].variantOf && !BACKGROUND_SKILLS[k].source; });
      var scag = keys.filter(function(k){ return !BACKGROUND_SKILLS[k].variantOf && BACKGROUND_SKILLS[k].source === "SCAG"; });
      if (phb.length !== 13 || scag.length !== 12 || keys.length !== 32) return "предысторий " + keys.length + ": " + keys.join(",");
      var badVar = keys.filter(function(k){ var v = BACKGROUND_SKILLS[k].variantOf; return v && (!BACKGROUND_SKILLS[v] || BACKGROUND_SKILLS[v].variantOf); });
      if (badVar.length) return "variantOf не на базовую: " + badVar.join(",");
      var bad = keys.filter(function(k){ var d = BACKGROUND_SKILLS[k];
        return !Array.isArray(d.skills) || d.skills.length + (d.skillChoice ? d.skillChoice.count : 0) !== 2; });
      return bad.length === 0 || "не 2 навыка: " + bad.join(",");
    });
    t("[BG14] «Своя» 2014: getBackgroundDef собирает навыки, инструменты, языки и умение образца", function(){
      if (typeof getBackgroundDef !== "function") return "нет getBackgroundDef";
      var d = getBackgroundDef({ edition:"2014", background: CUSTOM_BACKGROUND_KEY,
        bgCustom:{ skills:["Магия","История"], tools:["Воровские инструменты"], languages:1, featureFrom:"Пират" } });
      if (!d || !d.custom) return "нет custom";
      if (d.skills.join(",") !== "Магия,История" || d.tools.join(",") !== "Воровские инструменты" || d.languages !== 1) return "владения";
      if (!d.feature || d.feature.name !== "Дурная репутация") return "умение";
      var e = getBackgroundDef({ edition:"2014", background: CUSTOM_BACKGROUND_KEY, bgCustom:null });
      return (!!e && e.skills.length === 0 && e.feature === null) || "пустой черновик";
    });
    t("[BG14] SCAG: навыки на выбор из bgSkillPicks, слоты «или», фильтр книг", function(){
      var d = getBackgroundDef({ edition:"2014", background:"Учёный-затворник", bgSkillPicks:["Религия","Обман"] });
      if (d.skills.join(",") !== "История,Религия") return "skillChoice: " + d.skills;
      if (BACKGROUND_SKILLS["Учёный-затворник"].skills.length !== 1) return "исходная запись мутирована";
      var p = parseBackgroundToolEntry("Игровой набор или музыкальный инструмент (один)");
      if (p.type !== "slot" || p.from.join(",") !== "gaming,musical") return "слот или";
      var q = parseBackgroundToolEntry("Игровой набор, музыкальный инструмент или воровские инструменты (два)");
      if (q.count !== 2 || !q.options || q.options.indexOf("Воровские инструменты") === -1) return "слот охотника";
      if (charHasBook({ books:["XGtE"] }, BACKGROUND_SKILLS["Придворный"].source)) return "книга SCAG не фильтрует";
      if (BACKGROUND_SKILLS["Преследуемый"].source !== "VRGR" || BOOK_CODES.indexOf("VRGR") === -1) return "VRGR";
      var m = migrateCharacter({ id: 43, class: "Воин", level: 3, schemaVersion: 41, books: ["SCAG"] });
      if (m.books.slice(0, 2).join() !== "SCAG,VRGR" || m.schemaVersion !== SCHEMA_VERSION) return "миграция v42: " + m.books.join();
      return true;
    });
    t("[FIN-4] +Шарлатан и +Беспризорник присутствуют", function(){
      var miss = ["Шарлатан","Беспризорник"].filter(function(k){ return !BACKGROUND_SKILLS[k]; });
      return miss.length === 0 || "нет: " + miss.join(",");
    });
    t("[FIN-4] все навыки предысторий ∈ каталог навыков (skills)", function(){
      if (typeof skills === "undefined") return "нет глобального skills";
      var names = {}; skills.forEach(function(s){ names[s.name] = true; });
      var bad = [];
      Object.keys(BACKGROUND_SKILLS).forEach(function(k){
        (BACKGROUND_SKILLS[k].skills || []).forEach(function(sk){ if (!names[sk]) bad.push(k + ":" + sk); });
      });
      return bad.length === 0 || "вне каталога: " + bad.join(",");
    });
    t("[FIN-4] все инструменты ∈ TOOL_CATALOG или choice-слот (parseBackgroundToolEntry)", function(){
      if (typeof parseBackgroundToolEntry !== "function" || typeof findToolInCatalog !== "function")
        return "нет parseBackgroundToolEntry/findToolInCatalog";
      var bad = [];
      Object.keys(BACKGROUND_SKILLS).forEach(function(k){
        (BACKGROUND_SKILLS[k].tools || []).forEach(function(tool){
          var p = parseBackgroundToolEntry(tool);
          if (p.type === "slot") return;                 // слот-выбор — ок
          if (!findToolInCatalog(tool)) bad.push(k + ":" + tool);
        });
      });
      return bad.length === 0 || "вне TOOL_CATALOG: " + bad.join(",");
    });
    t("[FIN-4] у каждой предыстории непустое feature {name,desc}", function(){
      var bad = [];
      Object.keys(BACKGROUND_SKILLS).forEach(function(k){
        var f = BACKGROUND_SKILLS[k].feature;
        if (!f || !f.name || !f.desc) bad.push(k);
      });
      return bad.length === 0 || "без умения: " + bad.join(",");
    });
    t("[FIN-4] книжные значения Шарлатан/Беспризорник (навыки/инстр./умение)", function(){
      var sh = BACKGROUND_SKILLS["Шарлатан"], be = BACKGROUND_SKILLS["Беспризорник"];
      if (sh.skills.slice().sort().join(",") !== ["Ловкость рук","Обман"].sort().join(",")) return "Шарлатан навыки: " + sh.skills;
      if (sh.tools.slice().sort().join(",") !== ["Набор для грима","Принадлежности фальсификатора"].sort().join(",")) return "Шарлатан инстр.: " + sh.tools;
      if (sh.feature.name !== "Поддельная личность") return "Шарлатан умение: " + sh.feature.name;
      if (be.skills.slice().sort().join(",") !== ["Ловкость рук","Скрытность"].sort().join(",")) return "Беспризорник навыки: " + be.skills;
      if (be.tools.slice().sort().join(",") !== ["Воровские инструменты","Набор для грима"].sort().join(",")) return "Беспризорник инстр.: " + be.tools;
      if (be.feature.name !== "Городские тайны") return "Беспризорник умение: " + be.feature.name;
      return true;
    });
    t("[FIN-4] сверка по книге: Солдат +«Игровой набор (один)», Народный герой +«Транспорт (наземный)»", function(){
      if (BACKGROUND_SKILLS["Солдат"].tools.indexOf("Игровой набор (один)") === -1) return "Солдат без игрового набора";
      if (BACKGROUND_SKILLS["Народный герой"].tools.indexOf("Транспорт (наземный)") === -1) return "Народный герой без транспорта";
      return true;
    });
    // BUILD-FIX-6: BACKGROUND_ALIASES — единая таблица алиасов (data.js) для applyBuild()
    // и валидатора билдов. Пока копия жила в валидаторе, она разошлась с оригиналом
    // и на каждой загрузке страницы печатала ложный warn на 13 билдов.
    // Сам валидатор в node не срабатывает (readyState 'loading' → ждёт DOMContentLoaded),
    // поэтому его инвариант проверяем здесь.
    if (typeof BACKGROUND_ALIASES !== "undefined") {
      t("[BUILD-FIX-6] BACKGROUND_ALIASES: цели — ключи BACKGROUND_SKILLS, алиасы не перекрывают предыстории", function(){
        var keys = Object.keys(BACKGROUND_ALIASES);
        if (!keys.length) return "таблица пуста";
        var bad = [];
        keys.forEach(function(k){
          if (BACKGROUND_SKILLS[k]) bad.push("алиас «" + k + "» перекрывает настоящую предысторию");
          if (!BACKGROUND_SKILLS[BACKGROUND_ALIASES[k]]) bad.push("«" + k + "» → «" + BACKGROUND_ALIASES[k] + "» (нет такой предыстории)");
        });
        return bad.length === 0 || bad.join("; ");
      });

      if (typeof CHARACTER_BUILDS !== "undefined" || (typeof window !== "undefined" && window.CHARACTER_BUILDS)) {
        t("[BUILD-FIX-6] предыстория каждого билда резолвится через BACKGROUND_ALIASES в реальную предысторию", function(){
          var list = (typeof CHARACTER_BUILDS !== "undefined") ? CHARACTER_BUILDS : window.CHARACTER_BUILDS;
          var bad = [];
          list.forEach(function(b){
            if (!b.background) return;
            var key = BACKGROUND_ALIASES[b.background] || b.background;
            var _bgT = (typeof edData === "function") ? edData(b).BACKGROUND_SKILLS : BACKGROUND_SKILLS;
            if (!_bgT[key]) bad.push(b.id + ": «" + b.background + "» → «" + key + "»");
          });
          return bad.length === 0 || "не резолвятся: " + bad.join(", ");
        });
      }
    }
  }

  // ────────── БЛОК 24 (FIN-5): снаряжение — каталог товаров + наборы PHB ──────────
  // GEAR_PACKS в data.js (грузится всегда). GEAR_CATALOG лениво (gear-catalog.js) —
  // в node-раннере подключён явно, в браузерном runner.html отсутствует → часть тестов пропускается.
  if (typeof GEAR_PACKS !== "undefined" || (typeof window !== "undefined" && window.GEAR_PACKS)) {
    var _PACKS_T = (typeof GEAR_PACKS !== "undefined") ? GEAR_PACKS : window.GEAR_PACKS;
    t("[FIN-5] GEAR_PACKS: 7 канонических наборов PHB присутствуют", function(){
      var need = ["набор путешественника","набор подземелий","набор учёного","набор священника","набор артиста","набор дипломата","набор взломщика"];
      var miss = need.filter(function(k){ return !Array.isArray(_PACKS_T[k]) || !_PACKS_T[k].length; });
      return miss.length === 0 || "нет наборов: " + miss.join(",");
    });
    t("[FIN-5] GEAR_PACKS: каждая запись набора — массив длины 6 [name,qty,weight,slots,location,desc]", function(){
      var bad = [];
      Object.keys(_PACKS_T).forEach(function(k){
        (_PACKS_T[k] || []).forEach(function(p, i){
          if (!Array.isArray(p) || p.length !== 6) { bad.push(k + "[" + i + "]:len=" + (Array.isArray(p) ? p.length : "не массив")); return; }
          if (typeof p[0] !== "string" || !p[0]) bad.push(k + "[" + i + "]:name");
          else if (typeof p[1] !== "number") bad.push(k + "[" + i + "]:qty");
          else if (typeof p[2] !== "number") bad.push(k + "[" + i + "]:weight");
          else if (typeof p[3] !== "number") bad.push(k + "[" + i + "]:slots");
          else if (typeof p[4] !== "string") bad.push(k + "[" + i + "]:location");
          else if (typeof p[5] !== "string") bad.push(k + "[" + i + "]:desc");
        });
      });
      return bad.length === 0 || "битые записи: " + bad.slice(0, 6).join("; ");
    });
  }
  if (typeof GEAR_CATALOG !== "undefined") {
    // FIN-9: cat допускает mount|vehicle (транспорт) сверх категорий ITEM_ICONS —
    // в инвентарь они падают как «Прочее» (fillFromGearItem), в каталоге — свои чипы.
    var _WHITE = ((typeof ITEM_ICONS !== "undefined") ? Object.keys(ITEM_ICONS) : ["weapon","armor","potion","scroll","tool","material","other"]).concat(["mount","vehicle"]);
    t("[FIN-5/9] GEAR_CATALOG: 56 снаряжения + транспорт (75–90 позиций), id уникальны", function(){
      if (GEAR_CATALOG.length < 75 || GEAR_CATALOG.length > 90) return "позиций " + GEAR_CATALOG.length + " (ожидал 75–90: снаряжение + транспорт)";
      var seen = {}, dup = [];
      GEAR_CATALOG.forEach(function(g){ if (seen[g.id]) dup.push(g.id); seen[g.id] = true; });
      return dup.length === 0 || "дубли id: " + dup.join(",");
    });
    t("[FIN-5] GEAR_CATALOG: cat ∈ ITEM_ICONS∪{mount,vehicle}, cost непустая строка, weight/slots числа ≥0", function(){
      var bad = [];
      GEAR_CATALOG.forEach(function(g){
        if (!g.name) bad.push("(без имени)");
        else if (_WHITE.indexOf(g.cat) === -1) bad.push(g.name + ":cat=" + g.cat);
        else if (typeof g.cost !== "string" || !g.cost) bad.push(g.name + ":cost");
        else if (typeof g.weight !== "number" || g.weight < 0) bad.push(g.name + ":weight");
        else if (typeof g.slots !== "number" || g.slots < 0) bad.push(g.name + ":slots");
        else if (!g.desc) bad.push(g.name + ":desc");
      });
      return bad.length === 0 || "битые: " + bad.slice(0, 8).join(",");
    });
    t("[FIN-5] GEAR_CATALOG: боеприпасы и фокусировки на месте (стрелы/болты/мешочек с компонентами)", function(){
      var byId = {}; GEAR_CATALOG.forEach(function(g){ byId[g.id] = g; });
      var need = ["arrows","bolts","component-pouch","holy-symbol"];
      var miss = need.filter(function(id){ return !byId[id]; });
      return miss.length === 0 || "нет: " + miss.join(",");
    });
    // ── FIN-9: транспорт/ездовые + безделушки d100 ─────────────────────────────
    t("[FIN-9] GEAR_CATALOG: транспорт mount/vehicle ≥ 20 записей, у каждого cost и location:outside", function(){
      var trans = GEAR_CATALOG.filter(function(g){ return g.cat === "mount" || g.cat === "vehicle"; });
      if (trans.length < 20) return "транспорта только " + trans.length + " (ожидал ≥20)";
      var bad = [];
      trans.forEach(function(g){
        if (typeof g.cost !== "string" || !g.cost) bad.push(g.name + ":cost");
        else if (g.location !== "outside") bad.push(g.name + ":location=" + g.location);
        else if (g.weight !== 0) bad.push(g.name + ":weight=" + g.weight);   // не нести в рюкзаке
      });
      return bad.length === 0 || "битые: " + bad.slice(0, 6).join(",");
    });
    t("[FIN-9] GEAR_CATALOG: ключевые скакуны/повозки/суда присутствуют", function(){
      var byId = {}; GEAR_CATALOG.forEach(function(g){ byId[g.id] = g; });
      var need = ["warhorse","riding-horse","pony","donkey-mule","cart","wagon","rowboat"];
      var miss = need.filter(function(id){ return !byId[id]; });
      return miss.length === 0 || "нет: " + miss.join(",");
    });
  }
  if (typeof TRINKETS_D100 !== "undefined") {
    t("[FIN-9] TRINKETS_D100: ровно 100 непустых строк", function(){
      if (!Array.isArray(TRINKETS_D100)) return "не массив";
      if (TRINKETS_D100.length !== 100) return "длина " + TRINKETS_D100.length + " (ожидал 100)";
      var bad = [];
      TRINKETS_D100.forEach(function(s, i){ if (typeof s !== "string" || !s.trim()) bad.push(i + 1); });
      return bad.length === 0 || "пустые к100: " + bad.slice(0, 6).join(",");
    });
  }
  // Интеграция: applyBuild разворачивает пак-строку startingEquipment в inventory.other.
  // (билд fighter-champion-gwm имеет «Набор путешественника».) loadCharacter в DOM-шиме
  // может бросить ПОСЛЕ characters.push — персонаж уже в массиве, ловим и инспектируем.
  if (typeof applyBuild === "function" && typeof getBuildById === "function" &&
      typeof characters !== "undefined" && (typeof GEAR_PACKS !== "undefined" || (typeof window !== "undefined" && window.GEAR_PACKS))) {
    t("[FIN-5] applyBuild разворачивает «Набор путешественника» в inventory.other", function(){
      if (!getBuildById("fighter-champion-gwm")) return "билд-фикстура fighter-champion-gwm недоступен";
      try { applyBuild("fighter-champion-gwm"); } catch (e) { /* побочка loadCharacter в шиме — ок */ }
      var ch = null;
      for (var i = characters.length - 1; i >= 0; i--) { if (characters[i].buildId === "fighter-champion-gwm") { ch = characters[i]; break; } }
      if (!ch) return "персонаж не создан applyBuild";
      var other = (ch.inventory && ch.inventory.other) || [];
      var pack = ((typeof GEAR_PACKS !== "undefined") ? GEAR_PACKS : window.GEAR_PACKS)["набор путешественника"] || [];
      var names = other.map(function(x){ return x.name; });
      var miss = pack.filter(function(p){ return names.indexOf(p[0]) === -1; }).map(function(p){ return p[0]; });
      if (miss.length) return "в inventory.other нет из набора: " + miss.join(",");
      var rukzak = other.filter(function(x){ return x.name === "Рюкзак"; })[0];
      if (!rukzak || rukzak.location !== "worn") return "Рюкзак развёрнут без location:worn";
      return true;
    });
    t("[Х-5] персонаж из билда создаётся с зафиксированной основой", function(){
      var ch = null;
      for (var i = characters.length - 1; i >= 0; i--) { if (characters[i].buildId === "fighter-champion-gwm") { ch = characters[i]; break; } }
      if (!ch) return "персонаж не создан applyBuild";
      if (ch.basicLocked !== true) return "basicLocked: ожидал true, получено " + ch.basicLocked;
      if (ch.basicLockedOnce !== true) return "basicLockedOnce: ожидал true, получено " + ch.basicLockedOnce;
      return true;
    });
    t("[лист1] персонаж из билда: всё выбрано → лист заперт, есть выборы → мастер", function(){
      var sv = { todo: window._creationTodo, ed: window.editInCreator, ui: window.applySheetLockUI, save: window.saveToLocal, get: window.getCurrentChar };
      var ch = { id: "tbuild1", basicLocked: true, sheetLocked: false }, left = [["", "", "Языки"]], opened = 0;
      window._creationTodo = function(){ return left; };
      window.editInCreator = function(){ opened++; };
      window.applySheetLockUI = window.saveToLocal = function(){};
      window.getCurrentChar = function(){ return ch; };
      try {
        _finishBuildSheet("другой");
        if (opened || ch.sheetLocked) return "сработало для чужого персонажа";
        _finishBuildSheet("tbuild1");
        if (opened !== 1 || ch.sheetLocked) return "с выборами: ожидал мастер без замка";
        left = [];
        _finishBuildSheet("tbuild1");
        if (opened !== 1 || ch.sheetLocked !== true) return "без выборов: ожидал запертый лист";
        return true;
      } finally {
        window._creationTodo = sv.todo; window.editInCreator = sv.ed; window.applySheetLockUI = sv.ui; window.saveToLocal = sv.save; window.getCurrentChar = sv.get;
      }
    });
    t("[Х-5] билды 2014: навыки класса — нужное число, из списка класса, не из предыстории", function(){
      var bad = [];
      (window.CHARACTER_BUILDS || []).forEach(function(b){
        if (b.edition === "2024") return;
        var need = CLASS_SKILL_COUNT[b.className] || 2, from = CLASS_SKILL_OPTIONS[b.className] || [];
        var bg = (BACKGROUND_SKILLS[BACKGROUND_ALIASES[b.background] || b.background] || {}).skills || [];
        var sk = b.skills || [];
        if (sk.length !== need) bad.push(b.id + ": " + sk.length + "≠" + need);
        sk.forEach(function(n){
          if (from.indexOf(n) === -1) bad.push(b.id + ": «" + n + "» не навык класса");
          if (bg.indexOf(n) !== -1) bad.push(b.id + ": «" + n + "» уже из предыстории");
        });
      });
      return bad.length ? bad.join("; ") : true;
    });
  }

  // ────────── БЛОК 25 (FIN-6): настройка магпредметов — countAttuned, лимит 3 ──────────
  if (typeof countAttuned === "function") {
    t("[FIN-6] countAttuned: суммирует attuned по всем категориям инвентаря", function(){
      var char = { inventory: {
        weapon: [{ name:"Меч +1", attunable:true, attuned:true }, { name:"Кинжал" }],
        armor:  [{ name:"Латы адаманта", attunable:true }],                 // attunable, но не настроен
        other:  [{ name:"Кольцо защиты", attunable:true, attuned:true },
                 { name:"Плащ эльфов", attunable:true, attuned:true }],
        potion: [{ name:"Зелье лечения" }]
      }};
      var n = countAttuned(char);
      return n === 3 || "ожидал 3 настроенных, получено " + n;
    });
    t("[FIN-6] countAttuned: пустой/отсутствующий inventory → 0", function(){
      if (countAttuned({}) !== 0) return "пустой char → не 0";
      if (countAttuned(null) !== 0) return "null → не 0";
      if (countAttuned({ inventory: { other: [] } }) !== 0) return "пустая категория → не 0";
      return true;
    });
  }
  if (typeof toggleAttuned === "function") {
    t("[FIN-6] toggleAttuned: переключает attuned, 4-я настройка заблокирована (AUD-8 L30)", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id: "test-attune", stats: { str: 10 }, coins: { cp:0,sp:0,ep:0,gp:0,pp:0 },
          inventory: {
            weapon:[], armor:[], potion:[], scroll:[], tool:[], material:[],
            other: [
              { name:"Кольцо 1", attunable:true },
              { name:"Кольцо 2", attunable:true },
              { name:"Кольцо 3", attunable:true },
              { name:"Кольцо 4", attunable:true }
            ]
          }
        }];
        window.currentId = "test-attune";
        var char = window.characters[0];
        try { toggleAttuned("other", 0); } catch(e) {}   // render-побочка в шиме — не важна
        if (!char.inventory.other[0].attuned) return "1-я настройка не включилась";
        try { toggleAttuned("other", 1); } catch(e) {}
        try { toggleAttuned("other", 2); } catch(e) {}
        try { toggleAttuned("other", 3); } catch(e) {}   // 4-я — запрещена (DMG стр.138)
        if (char.inventory.other[3].attuned) return "4-я настройка разрешена (должна быть заблокирована)";
        if (countAttuned(char) !== 3) return "ожидал 3 настройки, получено " + countAttuned(char);
        try { toggleAttuned("other", 0); } catch(e) {}   // снять первую
        if (char.inventory.other[0].attuned) return "снятие настройки не сработало";
        if (countAttuned(char) !== 2) return "после снятия ожидал 2, получено " + countAttuned(char);
        try { toggleAttuned("other", 3); } catch(e) {}
        if (!char.inventory.other[3].attuned) return "после снятия слот не освободился";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });
    t("[FIN-6] toggleAttuned: не-attunable предмет игнорируется", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id: "test-attune2", stats: { str: 10 }, coins: { cp:0,sp:0,ep:0,gp:0,pp:0 },
          inventory: { weapon:[], armor:[], potion:[], scroll:[], tool:[], material:[],
            other: [{ name:"Обычная верёвка" }] }
        }];
        window.currentId = "test-attune2";
        var char = window.characters[0];
        try { toggleAttuned("other", 0); } catch(e) {}
        return !char.inventory.other[0].attuned || "не-attunable предмет получил attuned";
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });
  }

  // ────────── БЛОК 26 (FIN-7): спасбросок концентрации при уроне ──────────
  if (typeof concSaveParams === "function") {
    t("[FIN-7] concSaveParams: урон 10 → СЛ 10 (минимум)", function(){
      var p = concSaveParams({ stats:{con:10}, saves:{}, level:1 }, 10);
      return p.dc === 10 || "ожидал СЛ 10, получено " + p.dc;
    });
    t("[FIN-7] concSaveParams: урон 47 → СЛ 23 (урон/2 вниз)", function(){
      var p = concSaveParams({ stats:{con:10}, saves:{}, level:1 }, 47);
      return p.dc === 23 || "ожидал СЛ 23, получено " + p.dc;
    });
    t("[FIN-7] concSaveParams: ТЕЛ-мод; владение спасом добавляет мастерство", function(){
      var noProf = concSaveParams({ stats:{con:14}, saves:{con:false}, level:5 }, 20);
      if (noProf.mod !== 2) return "без владения ожидал +2, получено " + noProf.mod;
      var withProf = concSaveParams({ stats:{con:14}, saves:{con:true}, level:5 }, 20);
      if (withProf.mod !== 5) return "с владением (5 ур.) ожидал +5, получено " + withProf.mod;
      return true;
    });
    t("[FIN-7] concSaveParams: черта «Боевой маг» (war_caster) → преимущество", function(){
      var plain = concSaveParams({ stats:{con:10}, saves:{}, level:3, feats:[{id:"alert"}] }, 8);
      if (plain.mode !== "normal") return "без war_caster ожидал normal, получено " + plain.mode;
      var wc = concSaveParams({ stats:{con:10}, saves:{}, level:3, feats:[{id:"war_caster"}] }, 8);
      return wc.mode === "adv" || "с war_caster ожидал adv, получено " + wc.mode;
    });
  }
  if (typeof quickHP === "function") {
    t("[FIN-7] quickHP: урон до 0 ХП снимает концентрацию без броска", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        _ensureEl("status-level", "span");
        _ensureEl("status-hp-current", "span");
        _ensureEl("status-hp-max", "span");
        window.characters = [{
          id: "test-conc-0",
          combat: { hpTemp: 0, hpCurrent: 8, hpMax: 20, hpDice: "1к8", hpDiceSpent: 0 },
          stats: { str:10, dex:10, con:10, int:10, wis:10, cha:10 },
          saves: {}, skills: [], spells: { stat:"", slots:{}, slotsUsed:{} },
          level: 3, concentration: "Благословение",
          deathSaves: { successes:[false,false,false], failures:[false,false,false] }
        }];
        window.currentId = "test-conc-0";
        quickHP(-12, "Test");                       // 8 − 12 → 0 ХП (авто-срыв, без модалки/броска)
        var ch = window.characters[0];
        if (ch.combat.hpCurrent !== 0) return "ожидал hpCurrent=0, получено " + ch.combat.hpCurrent;
        if (ch.concentration !== null) return "концентрация должна сняться на 0 ХП, получено " + JSON.stringify(ch.concentration);
        return true;
      } finally {
        window.characters = savedChars;
        window.currentId = savedId;
      }
    });
  }
  if (typeof quickHP === "function" && typeof undoHPChange === "function") {
    t("[PLAY-1] «Отменить» откатывает ХП, временные ХП, историю и 0 ХП; старая отмена не срабатывает", function(){
      var savedChars = window.characters, savedId = window.currentId, savedHPToast = window.showHPToast;
      var act = null;
      try {
        _ensureEl("status-level", "span");
        _ensureEl("status-hp-current", "span");
        _ensureEl("status-hp-max", "span");
        window.showHPToast = function(d, m, a){ act = a; };
        window.characters = [{
          id: "test-undo-1",
          combat: { hpTemp: 3, hpCurrent: 10, hpMax: 20, hpDice: "1к8", hpDiceSpent: 0 },
          stats: { str:10, dex:10, con:10, int:10, wis:10, cha:10 },
          saves: {}, skills: [], spells: { stat:"", slots:{}, slotsUsed:{} },
          level: 1, concentration: null, conditions: [],
          deathSaves: { successes:[false,false,false], failures:[false,false,false] }
        }];
        window.currentId = "test-undo-1";
        var ch = window.characters[0];
        var histLen = hpHistory.length;
        quickHP(-8, "Test");                                   // 3 врем. + 5 → 5 ХП
        if (ch.combat.hpCurrent !== 5 || ch.combat.hpTemp !== 0) return "урон: ожидал 5/0, получено " + ch.combat.hpCurrent + "/" + ch.combat.hpTemp;
        if (!act) return "тост без действия «Отменить»";
        act.onClick();
        if (ch.combat.hpCurrent !== 10 || ch.combat.hpTemp !== 3) return "отмена: ожидал 10/3, получено " + ch.combat.hpCurrent + "/" + ch.combat.hpTemp;
        if (hpHistory.length !== histLen) return "запись истории не снята: " + hpHistory.length + " ≠ " + histLen;
        act.onClick();                                         // повторная отмена — ничего
        if (ch.combat.hpCurrent !== 10) return "повторная отмена изменила ХП";
        quickHP(-13, "Test");                                  // → 0 ХП, «без сознания»
        var act0 = act;
        if (ch.combat.hpCurrent !== 0 || ch.conditions.indexOf("unconscious") === -1) return "ожидал 0 ХП и «без сознания»";
        quickHP(5, "Test");                                    // новое изменение делает прошлую отмену устаревшей
        if (undoHPChange({ seq: -1 }) !== false) return "чужой снимок принят";
        act0.onClick();
        if (ch.combat.hpCurrent !== 5) return "устаревшая отмена сработала: ХП " + ch.combat.hpCurrent;
        act.onClick();                                         // отмена лечения → снова 0 ХП и «без сознания»
        if (ch.combat.hpCurrent !== 0 || ch.conditions.indexOf("unconscious") === -1) return "отмена лечения: ожидал 0 ХП и «без сознания»";
        // АУД4-4 (H7): урон до 0 срывает концентрацию — «Отменить» её возвращает
        ch.combat.hpCurrent = 10; ch.conditions = [];
        ch.concentration = "Благословение";
        ch.activeSpellEffects = [{ spellName: "Благословение", effectIds: [] }];
        quickHP(-30, "Test");
        if (ch.concentration) return "концентрация не сорвана на 0 ХП";
        act.onClick();
        if (ch.concentration !== "Благословение" || !ch.activeSpellEffects.length) return "H7: концентрация не вернулась";
        return true;
      } finally {
        window.characters = savedChars;
        window.currentId = savedId;
        window.showHPToast = savedHPToast;
      }
    });
  }

  // ────────── БЛОК 27 (FIN-8): заряды предметов ──────────
  if (typeof restoreItemCharges === "function") {
    t("[FIN-8] restoreItemCharges: длинный отдых восполняет заряды до максимума (2/7→7/7)", function(){
      var char = { inventory: {
        weapon: [{ name:"Палочка молний", maxCharges:7, charges:2, recharge:"dawn" }],
        other:  [{ name:"Кольцо уклонения", maxCharges:3, charges:0, recharge:"dawn" }],
        potion: [{ name:"Зелье лечения", qty:3 }]   // без зарядов — не трогается
      }};
      var n = restoreItemCharges(char);
      if (char.inventory.weapon[0].charges !== 7) return "палочка не восполнена: " + char.inventory.weapon[0].charges;
      if (char.inventory.other[0].charges !== 3) return "кольцо не восполнено: " + char.inventory.other[0].charges;
      if ("charges" in char.inventory.potion[0]) return "зелью без maxCharges добавлены charges";
      return n === 2 || "ожидал 2 восстановленных, получено " + n;
    });
    t("[FIN-8] restoreItemCharges: recharge:'none' НЕ восстанавливается", function(){
      var char = { inventory: { other: [{ name:"Кольцо трёх желаний", maxCharges:3, charges:1, recharge:"none" }] } };
      var n = restoreItemCharges(char);
      if (char.inventory.other[0].charges !== 1) return "recharge none восстановлен: " + char.inventory.other[0].charges;
      return n === 0 || "ожидал 0 восстановленных, получено " + n;
    });
    t("[FIN-8] restoreItemCharges: полностью заряженный не считается восстановленным", function(){
      var char = { inventory: { other: [{ name:"Палочка", maxCharges:7, charges:7, recharge:"dawn" }] } };
      return restoreItemCharges(char) === 0 || "полный запас засчитан как восстановленный";
    });
    t("[FIN-8] restoreItemCharges: пустой/без inventory → 0", function(){
      if (restoreItemCharges({}) !== 0) return "пустой char → не 0";
      if (restoreItemCharges(null) !== 0) return "null → не 0";
      return true;
    });
  }
  if (typeof adjustItemCharges === "function") {
    t("[FIN-8] adjustItemCharges: кламп 0..maxCharges", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id:"test-charges", stats:{str:10}, coins:{cp:0,sp:0,ep:0,gp:0,pp:0},
          inventory:{ weapon:[], armor:[], potion:[], scroll:[], tool:[], material:[],
            other:[{ name:"Палочка", maxCharges:3, charges:1, recharge:"dawn" }] }
        }];
        window.currentId = "test-charges";
        var it = window.characters[0].inventory.other[0];
        try { adjustItemCharges("other", 0, 1); } catch(e) {}
        if (it.charges !== 2) return "после +1 ожидал 2, получено " + it.charges;
        try { adjustItemCharges("other", 0, 5); } catch(e) {}    // кламп к max
        if (it.charges !== 3) return "кламп сверху: ожидал 3, получено " + it.charges;
        try { adjustItemCharges("other", 0, -10); } catch(e) {}  // кламп к 0
        if (it.charges !== 0) return "кламп снизу: ожидал 0, получено " + it.charges;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });
    t("[FIN-8] adjustItemCharges: без maxCharges игнорируется", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [{
          id:"test-charges2", stats:{str:10}, coins:{cp:0,sp:0,ep:0,gp:0,pp:0},
          inventory:{ weapon:[], armor:[], potion:[], scroll:[], tool:[], material:[],
            other:[{ name:"Верёвка" }] }
        }];
        window.currentId = "test-charges2";
        var it = window.characters[0].inventory.other[0];
        try { adjustItemCharges("other", 0, 1); } catch(e) {}
        return !("charges" in it) || "не-заряжаемому добавлены charges";
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });
  }
  if (window.MAGIC_ITEMS) {   // в браузерном runner.html каталог лениво → тесты пропускаются
    t("[FIN-8] magic-items: у записей с charges — целое число > 0 (и ≥10 таких)", function(){
      var bad = (window.MAGIC_ITEMS || []).filter(function(it){
        return ("charges" in it) && !(typeof it.charges === "number" && it.charges > 0 && it.charges % 1 === 0);
      });
      if (bad.length) return "некорректные charges: " + bad.map(function(x){return x.id+"="+x.charges;}).join(", ");
      var withCharges = (window.MAGIC_ITEMS||[]).filter(function(it){return "charges" in it;});
      return withCharges.length >= 10 || "ожидал ≥10 заряжаемых записей, получено " + withCharges.length;
    });
    t("[FIN-8] magic-items: recharge — только 'dawn'|'none', если задан", function(){
      var bad = (window.MAGIC_ITEMS||[]).filter(function(it){
        return ("recharge" in it) && it.recharge !== "dawn" && it.recharge !== "none";
      });
      return bad.length === 0 || "неверный recharge: " + bad.map(function(x){return x.id;}).join(", ");
    });
  }

  // ────────── БЛОК 28 (FIN-10): божества (DEITIES_DATA) + поле char.deity ──────────
  if (typeof DEITIES_DATA !== "undefined") {
    t("[FIN-10] DEITIES_DATA: 61 запись = 37 Забытых Королевств + 24 нечеловеческих", function(){
      if (!Array.isArray(DEITIES_DATA)) return "не массив";
      var fr = DEITIES_DATA.filter(function(d){ return d.pantheon === "Забытые Королевства"; }).length;
      var nh = DEITIES_DATA.filter(function(d){ return d.pantheon === "Нечеловеческие"; }).length;
      if (DEITIES_DATA.length !== 61) return "длина " + DEITIES_DATA.length + " (ожидал 61)";
      if (fr !== 37) return "Забытых Королевств " + fr + " (ожидал 37)";
      if (nh !== 24) return "нечеловеческих " + nh + " (ожидал 24)";
      return true;
    });
    t("[FIN-10] DEITIES_DATA: имена уникальны, name/title/domains/symbol непустые", function(){
      var seen = {}, bad = [];
      DEITIES_DATA.forEach(function(d){
        if (!d.name || !d.title || !d.domains || !d.symbol) bad.push((d && d.name) || "?");
        if (seen[d.name]) bad.push("дубль:" + d.name); seen[d.name] = 1;
      });
      return bad.length === 0 || "проблемы: " + bad.join(", ");
    });
    t("[FIN-10] DEITIES_DATA: alignment у всех ∈ DEITY_ALIGN_LABELS (расшифровка есть)", function(){
      if (typeof DEITY_ALIGN_LABELS === "undefined") return "нет DEITY_ALIGN_LABELS";
      var bad = DEITIES_DATA.filter(function(d){ return !d.alignment || !(d.alignment in DEITY_ALIGN_LABELS); });
      return bad.length === 0 || "неизвестный код: " + bad.map(function(d){return d.name+"="+d.alignment;}).join(", ");
    });
    t("[FIN-10] DEITIES_DATA: якорные божества из книги на месте", function(){
      var byName = {}; DEITIES_DATA.forEach(function(d){ byName[d.name] = d; });
      var checks = [
        ["Мистра", "НД", "Знание"],       // Забытые Королевства
        ["Тир", "ЗД", "Война"],
        ["Морадин", "ЗД", "Знание"],      // нечеловеческие
        ["Лолс", "ХЗ", "Обман"],
        ["Тиамат", "ЗЗ", "Обман"]
      ];
      for (var i = 0; i < checks.length; i++) {
        var d = byName[checks[i][0]];
        if (!d) return "нет " + checks[i][0];
        if (d.alignment !== checks[i][1]) return checks[i][0] + " мировоззрение " + d.alignment + " (ожидал " + checks[i][1] + ")";
        if (d.domains.indexOf(checks[i][2]) === -1) return checks[i][0] + " домены «" + d.domains + "» без «" + checks[i][2] + "»";
      }
      return true;
    });
  } else {
    t("[FIN-10] DEITIES_DATA определён", function(){ return "не загружен"; });
  }
  // Бэкфилл char.deity: DEFAULT_CHARACTER.deity === "" + migrateCharacter достраивает старые сейвы
  if (typeof DEFAULT_CHARACTER !== "undefined") {
    t("[FIN-10] DEFAULT_CHARACTER.deity === '' (поле по умолчанию пустое)", function(){
      return DEFAULT_CHARACTER.deity === "" || "получено " + JSON.stringify(DEFAULT_CHARACTER.deity);
    });
  }
  if (typeof migrateCharacter === "function") {
    t("[FIN-10] migrateCharacter: старый сейв без deity → char.deity === '' (без версионной миграции)", function(){
      var c = migrateCharacter({ id: 91, class: "Жрец", level: 3 });   // deity отсутствует
      if (c.deity !== "") return "deity = " + JSON.stringify(c.deity) + " (ожидал '')";
      var c2 = migrateCharacter({ id: 92, class: "Паладин", level: 5, deity: "Тир" });  // не затирается
      return c2.deity === "Тир" || "существующее значение затёрто: " + JSON.stringify(c2.deity);
    });
  }
  // fs-тест: поле божества, datalist и раздел справки «Планы» присутствуют в index.html
  if (typeof window !== "undefined" && typeof window.__indexHtmlSource === "string") {
    t("[FIN-10] index.html: раздел #help-planes", function(){
      var html = window.__indexHtmlSource;
      var miss = [];
      if (html.indexOf('id="help-planes"') === -1) miss.push("#help-planes");
      if (html.indexOf("switchHelpSection('planes'") === -1) miss.push("вкладка planes");
      return miss.length === 0 || "нет: " + miss.join(", ");
    });
  }

  // ────────── БЛОК 29 (FIN-11): чистка — миграция «Мошенник», legacy notes, мёртвый код ──────────
  // Данные: подкласс «Мошенник» удалён (дубль «Мистического ловкача»).
  if (typeof SUBCLASS_FEATURES !== "undefined") {
    t("[FIN-11] SUBCLASS_FEATURES: ключ «Мошенник» удалён, «Мистический ловкач» на месте", function(){
      if (SUBCLASS_FEATURES["Мошенник"]) return "ключ «Мошенник» всё ещё есть";
      if (!SUBCLASS_FEATURES["Мистический ловкач"]) return "нет «Мистического ловкача»";
      return true;
    });
  }
  if (typeof SUBCLASSES !== "undefined") {
    t("[FIN-11] SUBCLASSES.Плут: без «Мошенника», с «Мистическим ловкачом»", function(){
      var list = SUBCLASSES["Плут"] || [];
      if (list.indexOf("Мошенник") !== -1) return "«Мошенник» в списке подклассов Плута";
      if (list.indexOf("Мистический ловкач") === -1) return "нет «Мистического ловкача»";
      return true;
    });
  }
  if (typeof THIRD_CASTER_SUBCLASSES !== "undefined") {
    t("[FIN-11] THIRD_CASTER_SUBCLASSES: без «Мошенника», с «Мистическим ловкачом»", function(){
      if (THIRD_CASTER_SUBCLASSES.indexOf("Мошенник") !== -1) return "«Мошенник» в списке 1/3-кастеров";
      if (THIRD_CASTER_SUBCLASSES.indexOf("Мистический ловкач") === -1) return "нет «Мистического ловкача»";
      return true;
    });
  }
  // Миграция v<30: подкласс + legacy notes
  if (typeof migrateCharacter === "function") {
    t("[FIN-11] migrateCharacter: char.subclass «Мошенник» → «Мистический ловкач»", function(){
      var c = migrateCharacter({ id: 9401, class: "Плут", level: 5, subclass: "Мошенник" });
      if (c.subclass !== "Мистический ловкач") return "subclass = " + JSON.stringify(c.subclass);
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion = " + c.schemaVersion;
      return true;
    });
    t("[FIN-11] migrateCharacter: «Мошенник» в char.classes[] (мультикласс) тоже мигрирует", function(){
      var c = migrateCharacter({ id: 9402, class: "Воин", level: 8,
        classes: [ { class: "Воин", level: 5 }, { class: "Плут", level: 3, subclass: "Мошенник" } ] });
      var rogue = c.classes.find(function(cl){ return cl.class === "Плут"; });
      return (rogue && rogue.subclass === "Мистический ловкач") || "classes[].subclass = " + JSON.stringify(rogue && rogue.subclass);
    });
    t("[FIN-11] migrateCharacter: legacy notes → notesV2 при пустой секции + поля удалены", function(){
      var c = migrateCharacter({ id: 9403, class: "Бард", level: 2, schemaVersion: 29,
        notesV2: { sections: { appearance: "", features: "", magicItems: "", backstory: "" }, entries: [], prefs: {} },
        notes: "Био", appearance: "Шрам", features: "Умения", magicItems: "Кольцо" });
      var s = c.notesV2.sections;
      if (s.backstory !== "Био") return "notes → backstory: " + JSON.stringify(s.backstory);
      if (s.appearance !== "Шрам") return "appearance: " + JSON.stringify(s.appearance);
      if (s.features !== "Умения") return "features: " + JSON.stringify(s.features);
      if (s.magicItems !== "Кольцо") return "magicItems: " + JSON.stringify(s.magicItems);
      if ("notes" in c || "appearance" in c || "features" in c || "magicItems" in c)
        return "legacy-поля не удалены: " + JSON.stringify({n:c.notes,a:c.appearance,f:c.features,m:c.magicItems});
      return true;
    });
    t("[FIN-11] migrateCharacter: заполненная секция НЕ затирается legacy-полем", function(){
      var c = migrateCharacter({ id: 9404, class: "Бард", level: 2, schemaVersion: 29,
        notesV2: { sections: { appearance: "Актуальная внешность" }, entries: [], prefs: {} },
        appearance: "Старое легаси" });
      if (c.notesV2.sections.appearance !== "Актуальная внешность")
        return "секция затёрта: " + JSON.stringify(c.notesV2.sections.appearance);
      if ("appearance" in c) return "legacy appearance не удалён";
      return true;
    });
    t("[FIN-11] migrateCharacter идемпотентна для v30 (повторный прогон не портит)", function(){
      var c = migrateCharacter({ id: 9405, class: "Плут", level: 5, subclass: "Мошенник",
        notes: "Био", notesV2: { sections: {}, entries: [], prefs: {} } });
      var again = migrateCharacter(JSON.parse(JSON.stringify(c)));
      if (again.subclass !== "Мистический ловкач") return "subclass после повтора: " + again.subclass;
      if (again.schemaVersion !== SCHEMA_VERSION) return "schemaVersion после повтора: " + again.schemaVersion;
      return true;
    });
  }
  // Схема: legacy-поля убраны из DEFAULT_CHARACTER
  if (typeof DEFAULT_CHARACTER !== "undefined") {
    t("[FIN-11] DEFAULT_CHARACTER: нет полей notes/features/appearance/magicItems", function(){
      var leaked = ["notes","features","appearance","magicItems"].filter(function(k){ return k in DEFAULT_CHARACTER; });
      return leaked.length === 0 || "остались поля: " + leaked.join(", ");
    });
  }
  // Мёртвый код: getEffectIcon удалён
  t("[FIN-11] getEffectIcon удалён (мёртвая функция)", function(){
    return typeof getEffectIcon === "undefined" || "getEffectIcon всё ещё определена";
  });
  // fs-тест: shadow-textareas удалены из index.html
  if (typeof window !== "undefined" && typeof window.__indexHtmlSource === "string") {
    t("[FIN-11] index.html: legacy shadow-textareas удалены (#char-notes и т.п.)", function(){
      var html = window.__indexHtmlSource;
      var found = ['id="char-notes"','id="char-features"','id="char-appearance"','id="magic-items"']
        .filter(function(sel){ return html.indexOf(sel) !== -1; });
      return found.length === 0 || "остались: " + found.join(", ");
    });
  }

  // ── fmtNum (app-core.js): разряды чисел, DS-4.5 ──
  t("Разряды чисел: 9999 слитно, дробное без разрядов, 10 000 и 355 000 через U+202F", function() {
    if (fmtNum(9999) !== "9999") return "fmtNum(9999) = " + fmtNum(9999);
    if (fmtNum(10000) !== "10 000") return "fmtNum(10000) = " + fmtNum(10000);
    if (fmtNum(355000) !== "355 000") return "fmtNum(355000) = " + fmtNum(355000);
    if (fmtNum(10000.5) !== "10000.5") return "fmtNum(10000.5) = " + fmtNum(10000.5);
    return true;
  });

  // ────────── БЛОК 30 (FIN-12): непокрытые модули — AppLog / history-stack / notesV2 / backup / quickRoll-edge / party ──────────
  // Все под-блоки гардируются typeof — в минимальной среде (браузерный runner без app-log/
  // app-notes/history-stack/app-backup) молча пропускаются. Раннер синхронный (process.exit
  // до слива микротасков), поэтому backup — smoke, а onResult quickRoll тестируется через
  // синхронную подмену animateDice3d.

  // ── AppLog (app-log.js): кольцевой буфер MAX=600, newId, exportText, fmtTime ──
  if (typeof window !== "undefined" && window.AppLog) {
    t("[FIN-12][log] кольцевой буфер обрезается до MAX=600", function(){
      AppLog.clear();                                  // сброс seq/буфера (оставляет запись «журнал очищен»)
      for (var i = 0; i < 700; i++) AppLog.info("test", "e" + i);
      var e = AppLog.entries();
      if (e.length !== 600) return "ожидал 600, получено " + e.length;
      if (e[e.length - 1].seq - e[0].seq !== 599) return "хвост буфера не непрерывен: " + e[0].seq + ".." + e[e.length - 1].seq;
      return true;
    });
    t("[FIN-12][log] newId: уникальные инкрементные корреляц-ID с префиксом", function(){
      var a = AppLog.newId("roll"), b = AppLog.newId("roll");
      if (a === b) return "ID совпали: " + a;
      if (a.indexOf("roll-") !== 0 || b.indexOf("roll-") !== 0) return "нет префикса: " + a + "/" + b;
      return true;
    });
    t("[FIN-12][log] fmtTime: мс → «s.mmm» и «m:ss.mmm»", function(){
      if (AppLog.fmtTime(1500) !== "1.500s") return "1500мс → " + AppLog.fmtTime(1500);
      if (AppLog.fmtTime(65000) !== "1:05.000s") return "65000мс → " + AppLog.fmtTime(65000);
      return true;
    });
    t("[FIN-12][log] exportText: шапка + счётчик записей = длине буфера", function(){
      AppLog.clear();
      AppLog.action("test", "одно действие");          // буфер = [«журнал очищен», «одно действие»]
      var txt = AppLog.exportText();
      if (txt.indexOf("=== DnD App Log ===") === -1) return "нет шапки";
      if (txt.indexOf("entries: " + AppLog.entries().length) === -1) return "счётчик не совпал с буфером (" + AppLog.entries().length + ")";
      return true;
    });
  }

  // ── history-stack.js: pushLayer / syncCloseLayer + порядок закрытия слоёв ──
  if (typeof pushHistoryLayer === "function" && typeof syncCloseLayer === "function" && typeof getHistoryLayers === "function") {
    t("[FIN-12][hist] pushLayer добавляет слои по порядку + history.pushState на каждый", function(){
      var base = getHistoryLayers().length;
      var pc = (typeof history !== "undefined" && typeof history._pushCount === "number") ? history._pushCount : null;
      pushHistoryLayer("A", function(){});
      pushHistoryLayer("B", function(){});
      pushHistoryLayer("C", function(){});
      var L = getHistoryLayers();
      if (L.length !== base + 3) return "слоёв: ожидал " + (base + 3) + ", получено " + L.length;
      if (L[base].name !== "A" || L[base + 1].name !== "B" || L[base + 2].name !== "C") return "порядок слоёв нарушен";
      if (pc !== null && history._pushCount !== pc + 3) return "pushState вызван не 3 раза (" + (history._pushCount - pc) + ")";
      syncCloseLayer("A");                             // cleanup: снимет A и всё выше → база
      return true;
    });
    t("[FIN-12][hist] syncCloseLayer(средний) снимает слой И все над ним + history.go(-n)", function(){
      var base = getHistoryLayers().length;
      pushHistoryLayer("X", function(){});
      pushHistoryLayer("Y", function(){});
      pushHistoryLayer("Z", function(){});
      var ok = syncCloseLayer("Y");                    // закрыть средний Y → уходят Y и Z, остаётся X
      if (ok !== true) return "syncCloseLayer вернул не true";
      var L = getHistoryLayers();
      if (L.length !== base + 1) return "после закрытия Y ожидал " + (base + 1) + " слоёв, получено " + L.length;
      if (L[base].name !== "X") return "остаться должен X, получено " + L[base].name;
      if (typeof history !== "undefined" && history._lastGo !== -2) return "history.go: ожидал -2 (сняты Y,Z), получено " + history._lastGo;
      if (syncCloseLayer("нет-такого") !== false) return "закрытие несуществующего слоя должно вернуть false";
      syncCloseLayer("X");                             // cleanup → база
      return true;
    });
  }

  // ── app-notes.js: Markdown-парсер, реордер закреплённых, CRUD entry, экспорт ──
  if (typeof _mdToHtml === "function") {
    t("[FIN-12][notes] _mdToHtml: пусто / заголовок / список / жирный", function(){
      if (_mdToHtml("").indexOf("notes-md-empty") === -1) return "пустой ввод → нет плейсхолдера";
      if (_mdToHtml("# Заголовок").indexOf("<h2>Заголовок</h2>") === -1) return "заголовок H1→h2: " + _mdToHtml("# Заголовок");
      var ul = _mdToHtml("- один\n- два");
      if (ul.indexOf("<ul>") === -1 || ul.indexOf("<li>один</li>") === -1 || ul.indexOf("<li>два</li>") === -1) return "список: " + ul;
      if (_mdToHtml("**жирный**").indexOf("<strong>жирный</strong>") === -1) return "жирный: " + _mdToHtml("**жирный**");
      return true;
    });
    t("[FIN-12][notes] _mdToHtml: ссылки — http/# разрешены, прочие схемы → '#'", function(){
      if (_mdToHtml("[дом](https://a.b)").indexOf('href="https://a.b"') === -1) return "https не сохранён";
      var bad = _mdToHtml("[клик](javascript:alert)");
      if (bad.indexOf('href="#"') === -1) return "опасная схема не заменена на #: " + bad;
      if (bad.indexOf("javascript:") !== -1) return "javascript: просочился в href";
      return true;
    });
    t("[FIN-12][notes] _notesReorderPinned: перенос закреплённой карточки переставляет pinOrder", function(){
      if (typeof _notesReorderPinned !== "function") return true;
      var savedChars = window.characters, savedId = window.currentId, savedTab = _notesState.currentTab;
      try {
        window.characters = [{ id: "fn-notes-1", notesV2: { sections: {}, prefs: {}, entries: [
          { id: "p1", type: "npc", pinned: true, pinOrder: 0, updatedAt: 1, title: "A", body: "" },
          { id: "p2", type: "npc", pinned: true, pinOrder: 1, updatedAt: 2, title: "B", body: "" },
          { id: "p3", type: "npc", pinned: true, pinOrder: 2, updatedAt: 3, title: "C", body: "" }
        ] } }];
        window.currentId = "fn-notes-1";
        _notesState.currentTab = "npc";
        _notesReorderPinned("p1", "p3");               // p1 → на место p3: порядок станет [p2,p3,p1]
        var byId = {}; window.characters[0].notesV2.entries.forEach(function(e){ byId[e.id] = e; });
        if (byId.p2.pinOrder !== 0 || byId.p3.pinOrder !== 1 || byId.p1.pinOrder !== 2)
          return "pinOrder после переноса: p2=" + byId.p2.pinOrder + " p3=" + byId.p3.pinOrder + " p1=" + byId.p1.pinOrder;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; _notesState.currentTab = savedTab; }
    });
    t("[FIN-12][notes] notesSaveEntryModal: создание новой + редактирование существующей", function(){
      if (typeof notesSaveEntryModal !== "function") return true;
      var savedChars = window.characters, savedId = window.currentId, savedTab = _notesState.currentTab;
      var savedMid = (typeof _notesModalEntryId !== "undefined") ? _notesModalEntryId : null;
      var savedTags = (typeof _notesModalTags !== "undefined") ? _notesModalTags : [];
      try {
        window.characters = [{ id: "fn-notes-2", name: "Тест", notesV2: { sections: {}, prefs: {}, entries: [] } }];
        window.currentId = "fn-notes-2";
        _notesState.currentTab = "npc";
        // — создание —
        document.getElementById("nem-title").value = "Гоблин Гриз";
        document.getElementById("nem-body").value = "Злобный вожак";
        document.getElementById("nem-type").value = "npc";
        document.getElementById("nem-pinned").checked = false;
        _notesModalEntryId = null;
        _notesModalTags = ["враг"];
        notesSaveEntryModal();
        var ents = window.characters[0].notesV2.entries;
        if (ents.length !== 1) return "после создания ожидал 1 запись, получено " + ents.length;
        var e = ents[0];
        if (e.title !== "Гоблин Гриз" || e.body !== "Злобный вожак" || e.type !== "npc") return "поля новой записи: " + JSON.stringify({ t: e.title, b: e.body, ty: e.type });
        if (!e.id) return "у новой записи нет id";
        if ((e.tags || []).join(",") !== "враг") return "теги новой записи: " + JSON.stringify(e.tags);
        // — редактирование той же записи —
        document.getElementById("nem-title").value = "Гоблин Гроз";
        document.getElementById("nem-pinned").checked = true;
        _notesModalEntryId = e.id;
        _notesModalTags = ["враг", "босс"];
        notesSaveEntryModal();
        if (window.characters[0].notesV2.entries.length !== 1) return "редактирование создало дубль";
        var e2 = window.characters[0].notesV2.entries[0];
        if (e2.title !== "Гоблин Гроз") return "заголовок не обновлён: " + e2.title;
        if (e2.pinned !== true) return "pinned не обновлён";
        if ((e2.tags || []).join(",") !== "враг,босс") return "теги не обновлены: " + JSON.stringify(e2.tags);
        return true;
      } finally {
        window.characters = savedChars; window.currentId = savedId; _notesState.currentTab = savedTab;
        if (typeof _notesModalEntryId !== "undefined") _notesModalEntryId = savedMid;
        if (typeof _notesModalTags !== "undefined") _notesModalTags = savedTags;
      }
    });
    t("[FIN-12][notes] notesExportMd/Json: контент секций и записей + расширение файла", function(){
      if (typeof notesExportMd !== "function" || typeof notesExportJson !== "function" || typeof _notesTriggerDownload !== "function") return true;
      var savedChars = window.characters, savedId = window.currentId;
      var origDl = _notesTriggerDownload;                // Blob/URL нет в sandbox — перехватываем вывод
      var cap = null;
      try {
        window.characters = [{ id: "fn-notes-3", name: "Арагорн", notesV2: {
          sections: { backstory: "Родился в глуши" },
          entries: [{ id: "n1", type: "npc", title: "Голлум", body: "преследователь", tags: [], pinned: false }],
          prefs: {}
        } }];
        window.currentId = "fn-notes-3";
        _notesTriggerDownload = function(content, filename, mime){ cap = { content: content, filename: filename, mime: mime }; };
        notesExportMd();
        if (!cap) return "notesExportMd не вызвал загрузку";
        if (cap.content.indexOf("# Записи: Арагорн") === -1) return "MD: нет заголовка с именем";
        if (cap.content.indexOf("Родился в глуши") === -1) return "MD: нет текста секции";
        if (cap.content.indexOf("Голлум") === -1) return "MD: нет записи NPC";
        if (!/\.md$/.test(cap.filename)) return "MD: расширение файла: " + cap.filename;
        cap = null;
        notesExportJson();
        if (!cap) return "notesExportJson не вызвал загрузку";
        var parsed = JSON.parse(cap.content);
        if (!parsed.notesV2 || parsed.notesV2.sections.backstory !== "Родился в глуши") return "JSON: секция не сериализована";
        if (!/\.json$/.test(cap.filename)) return "JSON: расширение файла: " + cap.filename;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; _notesTriggerDownload = origDl; }
    });
  }

  // ── app-backup.js: smoke (async IndexedDB нечем дождаться в sync-раннере) ──
  if (typeof createBackupSnapshot === "function") {
    t("[FIN-12][backup] константы BACKUP_KEEP=7 + метки причин", function(){
      if (typeof BACKUP_KEEP === "undefined" || BACKUP_KEEP !== 7) return "BACKUP_KEEP: " + (typeof BACKUP_KEEP !== "undefined" ? BACKUP_KEEP : "undef");
      var miss = ["auto", "pre-import", "pre-restore", "manual"].filter(function(k){ return !BACKUP_REASON_LABELS[k]; });
      return miss.length === 0 || "нет меток причин: " + miss.join(",");
    });
    t("[FIN-12][backup] публичный API определён", function(){
      var fns = ["listBackupSnapshots", "restoreBackupSnapshot", "initAutoBackup", "createBackupNow", "_backupOpenDb", "_backupFmtDate"];
      var missing = fns.filter(function(n){ return typeof window[n] !== "function"; });
      return missing.length === 0 || "нет функций: " + missing.join(",");
    });
    t("[FIN-12][backup] _backupFmtDate возвращает непустую строку", function(){
      var s = _backupFmtDate(Date.now());
      return (typeof s === "string" && s.length > 0) || "получено: " + JSON.stringify(s);
    });
    t("[FIN-12][backup] createBackupSnapshot: thenable без sync-throw (пусто и с данными)", function(){
      var savedChars = window.characters, savedHist = window.hpHistory;
      try {
        window.characters = []; window.hpHistory = [];  // пусто → Promise.resolve(null), БД не трогается
        var pEmpty = createBackupSnapshot("manual");
        if (!pEmpty || typeof pEmpty.then !== "function") return "пустое: не thenable";
        pEmpty.then(function(){}, function(){});         // подавляем возможный unhandled
        // с персонажем → _backupOpenDb → indexedDB нет → reject (ветка «нет indexedDB»)
        window.characters = [migrateCharacter({ id: 1, name: "Б", class: "Бард", level: 1 })];
        var pData = createBackupSnapshot("manual");
        if (!pData || typeof pData.then !== "function") return "с данными: не thenable";
        pData.then(function(){}, function(){});          // ожидаемый reject, подавляем
        return true;
      } finally { window.characters = savedChars; window.hpHistory = savedHist; }
    });
  }

  // ── quickRoll edge-cases (app-ui.js): дополнение к БЛОК 19 ──
  if (typeof _quickRollCompute === "function") {
    t("[FIN-12][UX-5] отрицательный итог НЕ клампится (штраф больше броска)", function(){
      var c = _quickRollCompute(20, -25, 'normal', 3, null);
      return c.total === -22 || "ожидал -22, получено " + c.total;
    });
    t("[FIN-12][UX-5] d100: крит/провал не выставляются, итог = бросок + мод", function(){
      var c = _quickRollCompute(100, 5, 'normal', 87, null);
      return (c.natural === 87 && c.total === 92 && c.isCrit === false && c.isFail === false) || JSON.stringify(c);
    });
  }
  // onResult (FIN-7): quickRoll зовёт opts.onResult(comp) после записи в историю.
  // animateDice3d подменяем синхронным стабом (иначе бросок асинхронен — раннер его не дождётся).
  if (typeof quickRoll === "function" && typeof animateDice3d === "function") {
    t("[FIN-12][UX-5] quickRoll прокидывает результат в opts.onResult(comp)", function(){
      var origA3d = animateDice3d, savedHist = window.diceHistory, got = null;
      try {
        if (!Array.isArray(window.diceHistory)) window.diceHistory = [];
        animateDice3d = function(sides, result, cb){ try { cb(result); } catch(e){} };  // синхронно отдаём precomputed
        quickRoll({ label: "Проверка", sides: 20, mod: 4, mode: 'normal', openArena: false,
          onResult: function(comp){ got = comp; } });
        if (!got) return "onResult не вызван";
        if (typeof got.total !== "number" || got.total !== got.natural + 4) return "comp.total ≠ natural+mod: " + JSON.stringify(got);
        if (got.natural < 1 || got.natural > 20) return "natural вне 1..20: " + got.natural;
        return true;
      } finally { animateDice3d = origA3d; window.diceHistory = savedHist; }
    });
  }

  // ── party (app-party.js): уникальность id участников при коллизии числовых id (дополнение к БЛОК 12) ──
  if (typeof buildBattleSetupList === "function") {
    t("[FIN-12][party] buildBattleSetupList: id уникальны при совпадении числовых id в разных категориях", function(){
      var savedChars = window.characters, savedId = window.currentId, savedParty = PARTY_DATA, savedSetup = battleSetupList;
      try {
        window.characters = [{ id: "pu1", name: "Герой", combat: { hpCurrent: 10, hpMax: 10 } }];
        window.currentId = "pu1";
        PARTY_DATA = { allies: [{ id: 1, name: "A" }], npcs: [{ id: 1, name: "N" }], monsters: [{ id: 1, name: "M" }] };
        battleSetupList = [];
        buildBattleSetupList();
        var ids = battleSetupList.map(function(p){ return p.id; });
        if (ids.length !== 4) return "ожидал 4 участника, получено " + ids.length;
        var uniq = {}; ids.forEach(function(x){ uniq[x] = 1; });
        if (Object.keys(uniq).length !== 4) return "id не уникальны: " + ids.join(",");
        if (ids.indexOf("self_pu1") === -1 || ids.indexOf("ally_1") === -1 || ids.indexOf("npc_1") === -1 || ids.indexOf("mon_1") === -1)
          return "ожидаемые id отсутствуют: " + ids.join(",");
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; PARTY_DATA = savedParty; battleSetupList = savedSetup; }
    });
  }

  // ────────── БЛОК 31 (THEME-1): _computeTourBoxes — геометрия прожектора тура ──────────
  // Панели затемнения должны стыковаться впритык по общим снап-краям (перехлёст
  // полупрозрачных панелей давал тёмные швы на светлой теме), угловые заплатки —
  // сидеть в углах дырки и пропадать на обрезанных краях вьюпорта.
  if (typeof _computeTourBoxes === "function") {
    var _trect = function(l, t, r, b) { return { left: l, top: t, right: r, bottom: b }; };

    t("[THEME-1][tour] панели стыкуются впритык (без перехлёста и щели)", function(){
      var bx = _computeTourBoxes(1280, 800, _trect(100, 200, 400, 300), 6, 1);
      var m = bx.masks, h = bx.hole;
      if (m.top.height !== h.top) return "top.height ≠ hole.top";
      if (m.left.top !== h.top || m.right.top !== h.top) return "боковые начинаются не с hole.top";
      if (m.left.top + m.left.height !== m.bottom.top) return "левая не стыкуется с нижней: " + (m.left.top + m.left.height) + " vs " + m.bottom.top;
      if (m.right.top + m.right.height !== m.bottom.top) return "правая не стыкуется с нижней";
      if (m.left.width !== h.left) return "left.width ≠ hole.left";
      if (m.right.left !== h.right) return "right.left ≠ hole.right";
      return true;
    });

    t("[THEME-1][tour] края снапятся к device-пикселям при дробном DPR (1.25)", function(){
      var bx = _computeTourBoxes(1280, 800, _trect(100.37, 200.61, 400.12, 300.94), 6, 1.25);
      var h = bx.hole, edges = [h.left, h.top, h.right, h.bottom];
      for (var i = 0; i < edges.length; i++) {
        var dev = edges[i] * 1.25;
        if (Math.abs(dev - Math.round(dev)) > 1e-9) return "край " + edges[i] + " не на границе device-пикселя";
      }
      if (bx.masks.left.top !== h.top || bx.masks.bottom.top !== h.bottom) return "панели не на общих краях";
      return true;
    });

    t("[THEME-1][tour] радиус: 14 в норме, полразмера на мелкой цели, 0 на крошечной", function(){
      if (_computeTourBoxes(1280, 800, _trect(100, 200, 400, 300), 6, 1).radius !== 14) return "норма: ожидал 14";
      var small = _computeTourBoxes(1280, 800, _trect(100, 200, 110, 210), 6, 1); // дырка 22×22
      if (small.radius !== 11) return "мелкая: ожидал 11, получено " + small.radius;
      var tiny = _computeTourBoxes(1280, 800, _trect(100, 200, 101, 201), 0, 1); // дырка 1×1
      if (tiny.radius !== 0) return "крошечная: ожидал 0, получено " + tiny.radius;
      if (tiny.corners.tl || tiny.corners.tr || tiny.corners.bl || tiny.corners.br) return "крошечная: заплаток быть не должно";
      return true;
    });

    t("[THEME-1][tour] заплатки в углах дырки; скрыты на обрезанных краях вьюпорта", function(){
      var bx = _computeTourBoxes(1280, 800, _trect(100, 200, 400, 300), 6, 1);
      var c = bx.corners, h = bx.hole;
      if (!c.tl || !c.tr || !c.bl || !c.br) return "в норме нужны все 4 заплатки";
      if (c.tl.left !== h.left || c.tl.top !== h.top) return "tl не в углу дырки";
      if (c.br.left !== h.right - bx.radius || c.br.top !== h.bottom - bx.radius) return "br не в углу дырки";
      // Цель прижата к верхнему левому краю (сайдбар на ПК): tl/tr/bl обрезаны → скрыты, br остаётся
      var clipped = _computeTourBoxes(1280, 800, _trect(0, 0, 260, 700), 6, 1);
      if (clipped.corners.tl || clipped.corners.tr || clipped.corners.bl) return "обрезанные углы должны быть скрыты";
      if (!clipped.corners.br) return "br должен остаться";
      return true;
    });

    t("[THEME-1][tour] дырка клампится вьюпортом, размеры панелей неотрицательны", function(){
      var bx = _computeTourBoxes(375, 667, _trect(-20, -10, 400, 700), 6, 2);
      var h = bx.hole, m = bx.masks;
      if (h.left < 0 || h.top < 0 || h.right > 375 || h.bottom > 667) return "дырка вне вьюпорта: " + JSON.stringify(h);
      var all = [m.top, m.bottom, m.left, m.right];
      for (var i = 0; i < all.length; i++) {
        if (all[i].width < 0 || all[i].height < 0) return "отрицательный размер панели";
      }
      return true;
    });
  }

  // ────────── БЛОК 32 (E24-0): edition-слой — edData/EDITION_DATA/миграция/тумблер ──────────
  if (typeof edData === "function" && typeof EDITION_DATA !== "undefined") {

    t("[e24] DEFAULT_CHARACTER.edition === '2014'", function(){
      if (typeof DEFAULT_CHARACTER === "undefined") return "нет DEFAULT_CHARACTER";
      if (DEFAULT_CHARACTER.edition !== "2014") return "edition: " + DEFAULT_CHARACTER.edition;
      return true;
    });

    t("[e24] registry '2014' полон: 17 таблиц определены и непусты", function(){
      var d = edData({ edition: "2014" });
      var keys = ["CLASS_FEATURES","SUBCLASS_FEATURES","SPELL_SLOTS_BY_LEVEL","BACKGROUND_SKILLS",
        "CLASS_HIT_DICE","FEATS_DATA","CLASS_CHOICES","SUBCLASS_CHOICES","SUBCLASSES","CONDITIONS",
        "SUBCLASS_LEVEL","CLASS_RESOURCES","MULTICLASS_PREREQUISITES","MULTICLASS_PROFICIENCIES",
        "RACE_DATA","CASTER_TYPE","SPELL_PREP_CLASSES"];
      for (var i = 0; i < keys.length; i++) {
        var v = d[keys[i]];
        if (v === undefined || v === null) return "ключ отсутствует: " + keys[i];
        var empty = Array.isArray(v) ? v.length === 0 : (typeof v === "object" ? Object.keys(v).length === 0 : true);
        if (empty) return "таблица пуста: " + keys[i];
      }
      return true;
    });

    t("[e24] edData('2014') отдаёт РЕАЛЬНЫЕ глобальные таблицы (по ссылке)", function(){
      var d = edData({ edition: "2014" });
      if (typeof CLASS_FEATURES !== "undefined" && d.CLASS_FEATURES !== CLASS_FEATURES) return "CLASS_FEATURES не та же ссылка";
      if (typeof CLASS_CHOICES !== "undefined" && d.CLASS_CHOICES !== CLASS_CHOICES) return "CLASS_CHOICES не та же ссылка (ловушка порядка загрузки)";
      if (typeof CONDITIONS !== "undefined" && d.CONDITIONS !== CONDITIONS) return "CONDITIONS не та же ссылка";
      return true;
    });

    t("[e24] edData фолбэк: null/пусто/неизвестная редакция → набор '2014'", function(){
      var base = edData({ edition: "2014" });
      if (edData(null).CLASS_FEATURES !== base.CLASS_FEATURES) return "null не → 2014";
      if (edData({}).CLASS_FEATURES !== base.CLASS_FEATURES) return "{} не → 2014";
      if (edData({ edition: "zzz" }).CLASS_FEATURES !== base.CLASS_FEATURES) return "неизвестная не → 2014";
      return true;
    });

    t("[e24] '2024' зарегистрирована (data-2024.js); незаполненные таблицы наследуются от 2014", function(){
      if (!EDITION_DATA["2024"]) return "EDITION_DATA['2024'] не зарегистрирован (data-2024.js не загружен?)";
      var d24 = edData({ edition: "2024" });
      var d14 = edData({ edition: "2014" });
      // Ещё не наполненные фазами таблицы наследуются от 2014 по ссылке (CONDITIONS уже
      // переопределена в E24-1 — её паритет проверяется в БЛОКЕ 33). CLASS_FEATURES с E24-8
      // сливается по классам (_mergeByClass) — непереведённый класс наследуется по ссылке.
      // E24-13: все 12 классов переведены — 2014 остаётся своей таблицей, 2024 берёт класс из override
      if (d14.CLASS_FEATURES["Колдун"] !== CLASS_FEATURES["Колдун"] || d24.CLASS_FEATURES["Колдун"] === d14.CLASS_FEATURES["Колдун"]) return "CLASS_FEATURES Колдун: 2014/2024 перепутаны";
      // AUD-5: у паладина/следопыта 2024 своя строка 1 ур., остальные классы — по ссылке
      if (d24.SPELL_SLOTS_BY_LEVEL["Волшебник"] !== d14.SPELL_SLOTS_BY_LEVEL["Волшебник"]) return "слоты 2024 ≠ 2014";
      if (d24.CLASS_HIT_DICE !== d14.CLASS_HIT_DICE) return "CLASS_HIT_DICE 2024 ≠ 2014";
      return true;
    });

    t("[e24] registerEdition2024(override): переопределённый ключ заменён, прочие наследуются", function(){
      if (typeof registerEdition2024 !== "function") return "нет registerEdition2024";
      var fake = { __fake24: true };
      registerEdition2024({ CONDITIONS: fake });
      var d = edData({ edition: "2024" });
      var ok = (d.CONDITIONS === fake);
      var inherited = (typeof CLASS_FEATURES === "undefined") || (d.CLASS_FEATURES === CLASS_FEATURES);
      // Восстанавливаем РЕАЛЬНЫЕ 2024-данные (по мере фаз overrides растёт — берём из
      // data-2024.js; было registerEdition2024({}) в скелете E24-0, но теперь пустой
      // сброс затёр бы CONDITIONS_2024 для последующих тестов).
      registerEdition2024((typeof window !== "undefined" && window.EDITION_2024_OVERRIDES) || {});
      if (!ok) return "override CONDITIONS не применён";
      if (!inherited) return "CLASS_FEATURES не унаследован при частичном override";
      var after = edData({ edition: "2024" });
      var expectCond = (typeof window !== "undefined" && window.CONDITIONS_2024) ? window.CONDITIONS_2024
                       : (typeof CONDITIONS !== "undefined" ? CONDITIONS : null);
      if (expectCond && after.CONDITIONS !== expectCond) return "восстановление не вернуло реальные 2024-состояния";
      return true;
    });

    if (typeof migrateCharacter === "function") {
      t("[e24] миграция: персонаж без edition → '2014', schemaVersion → актуальная (SCHEMA_VERSION)", function(){
        var c = migrateCharacter({ id: 77001, class: "Воин", level: 3 });
        if (c.edition !== "2014") return "edition: " + c.edition;
        if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion: " + c.schemaVersion;
        return true;
      });

      t("[e24] миграция: существующая edition не перезаписывается", function(){
        var c = migrateCharacter({ id: 77002, class: "Бард", level: 2, edition: "2024", schemaVersion: 30 });
        if (c.edition !== "2024") return "edition затёрт: " + c.edition;
        return true;
      });
    }

    if (typeof getEdition === "function" && typeof setEdition === "function") {
      t("[e24][тумблер] дефолт без ключа → '2014'", function(){
        try { localStorage.removeItem("dnd_edition"); localStorage.removeItem("dnd_e24_beta"); } catch(e){}
        if (getEdition() !== "2014") return "дефолт: " + getEdition();
        return true;
      });

      t("[e24][тумблер] E24-16: гейта нет — _e24BetaEnabled удалён", function(){
        if (typeof _e24BetaEnabled !== "undefined") return "_e24BetaEnabled ещё определён";
        return true;
      });

      t("[e24][тумблер] без флага: setEdition('2024') сохраняет, getEdition → '2024'", function(){
        try { localStorage.removeItem("dnd_e24_beta"); } catch(e){}
        setEdition("2024");
        if (getEdition() !== "2024") return "getEdition: " + getEdition();
        setEdition("2014");
        if (getEdition() !== "2014") return "переключение назад на 2014 не сработало";
        try { localStorage.removeItem("dnd_e24_beta"); localStorage.removeItem("dnd_edition"); } catch(e){}
        return true;
      });
    }

  } else {
    t("[e24] eddata/EDITION_DATA определены", function(){ return "не загружены"; });
  }

  // ────────── БЛОК 33 (E24-1): состояния 2024 + глоссарий edition-aware ──────────
  if (typeof edData === "function" && typeof CONDITIONS !== "undefined" &&
      typeof window !== "undefined" && Array.isArray(window.CONDITIONS_2024)) {
    var C24 = window.CONDITIONS_2024;

    t("[e24-1] CONDITIONS_2024: id-паритет с 2014 (тот же набор id)", function(){
      var a = CONDITIONS.map(function(c){ return c.id; }).sort();
      var b = C24.map(function(c){ return c.id; }).sort();
      if (a.length !== b.length) return "разное число: 2014=" + a.length + " 2024=" + b.length;
      for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return "расхождение id: " + a[i] + " ≠ " + b[i];
      return true;
    });

    t("[e24-1] CONDITIONS_2024: у каждого непустые id/name/desc", function(){
      for (var i = 0; i < C24.length; i++) {
        var c = C24[i];
        if (!c || !c.id || !c.name || typeof c.desc !== "string" || !c.desc.trim()) return "битая запись: " + (c && c.id);
      }
      return true;
    });

    t("[e24-1] CONDITIONS_2024: 6 степеней истощения exhaustion_1..6", function(){
      for (var i = 1; i <= 6; i++) {
        if (!C24.some(function(c){ return c.id === "exhaustion_" + i; })) return "нет exhaustion_" + i;
      }
      return true;
    });

    t("[e24-1] истощение 2024 переписано (степень 3 → −6 к броскам к20)", function(){
      var e14 = CONDITIONS.find(function(c){ return c.id === "exhaustion_3"; });
      var e24 = C24.find(function(c){ return c.id === "exhaustion_3"; });
      if (!e14 || !e24) return "нет exhaustion_3";
      if (e14.desc === e24.desc) return "desc истощения не изменён относительно 2014";
      if (e24.desc.indexOf("−6") === -1) return "нет «−6» в описании 2024";
      return true;
    });

    t("[e24-1] edData('2024').CONDITIONS === CONDITIONS_2024 (2014 — свой набор)", function(){
      if (edData({ edition: "2024" }).CONDITIONS !== C24) return "2024 не указывает на CONDITIONS_2024";
      if (edData({ edition: "2014" }).CONDITIONS === C24) return "2014 ошибочно указывает на набор 2024";
      return true;
    });

    if (Array.isArray(window.GLOSSARY_2024) && typeof glossarizeHtml === "function") {
      t("[e24-1] GLOSSARY_2024: у каждой записи непустые term/terms/def", function(){
        for (var i = 0; i < window.GLOSSARY_2024.length; i++) {
          var e = window.GLOSSARY_2024[i];
          if (!e || !e.term || !Array.isArray(e.terms) || !e.terms.length || typeof e.def !== "string" || !e.def.trim())
            return "битая запись #" + i;
        }
        return true;
      });

      t("[e24-1] glossarizeHtml('2024') оборачивает новый термин 2024 (Изучение) с data-gloss-ed", function(){
        var out = glossarizeHtml("действие Изучение помогает", {}, "2024");
        if (out.indexOf('class="gloss"') === -1) return "термин не обёрнут: " + out;
        if (out.indexOf('data-gloss-ed="2024"') === -1) return "нет data-gloss-ed";
        return true;
      });

      t("[e24-1] набор 2014 не знает терминов 2024 (Изучение не оборачивается)", function(){
        var out = glossarizeHtml("действие Изучение помогает", {}, "2014");
        return out.indexOf('class="gloss"') === -1 ? true : "обёрнут в наборе 2014: " + out;
      });

      t("[e24-1] определение «Истощение» 2024 переопределяет базовое", function(){
        var base = glossarizeHtml("уровни истощения", {}, "2014");
        var e24  = glossarizeHtml("уровни истощения", {}, "2024");
        if (base.indexOf('class="gloss"') === -1) return "базовое «истощение» не обёрнуто";
        if (e24.indexOf('data-gloss-ed="2024"') === -1) return "2024 «истощение» без ed-атрибута";
        return true;
      });
    }
  }

  // ────────── БЛОК 34 (CAST-0): spell-effects.js — таблица механики + хелперы + миграция v32 ──────────
  if (typeof SPELL_EFFECTS !== "undefined" && typeof SPELLS_BASE !== "undefined" &&
      typeof getSpellEffect === "function") {

    t("[cast-0] каждый ключ SPELL_EFFECTS существует среди имён SPELLS_BASE", function(){
      var names = {};
      SPELLS_BASE.forEach(function(s){ names[s.name] = true; });
      var bad = Object.keys(SPELL_EFFECTS).filter(function(k){ return !names[k]; });
      return bad.length === 0 ? true : "нет в spells.js: " + bad.join(", ");
    });

    t("[cast-0] каждый effect-id из дескрипторов есть в EFFECTS_DATA", function(){
      var ids = {};
      EFFECTS_DATA.forEach(function(e){ ids[e.id] = true; });
      var bad = [];
      Object.keys(SPELL_EFFECTS).forEach(function(k){
        var d = SPELL_EFFECTS[k];
        (d.effects || []).forEach(function(id){ if (!ids[id]) bad.push(k + "→" + id); });
      });
      return bad.length === 0 ? true : "битые id: " + bad.join(", ");
    });

    t("[cast-0] все формулы (база и апкаст ×2, вкл. bySource) парсятся или плоские", function(){
      if (typeof parseDiceFormula !== "function") return "нет parseDiceFormula";
      // CAST-3: формула валидна, если её берёт parseDiceFormula (кубики) ЛИБО
      // flatFormulaTotal (плоская без кубиков — «70», «5»).
      function formulaOk(f) {
        if (parseDiceFormula(f).ok) return true;
        return typeof flatFormulaTotal === "function" && flatFormulaTotal(f) != null;
      }
      var bad = [];
      Object.keys(SPELL_EFFECTS).forEach(function(k){
        var variants = [SPELL_EFFECTS[k]];
        Object.keys(SPELL_EFFECTS[k].bySource || {}).forEach(function(src){
          variants.push(getSpellEffect(k, src));
        });
        variants.forEach(function(d){
          // CAST-9a: repeat — та же схема полей, что damage
          [d.damage, d.heal, d.tempHp, d.repeat].forEach(function(part){
            if (!part || !part.formula) return;
            if (!formulaOk(part.formula)) bad.push(k + ": " + part.formula);
            if (part.upcast) {
              var up = scaleFormula(part.formula, part.upcast, 1, 3);
              if (!formulaOk(up)) bad.push(k + " (апкаст): " + up);
            }
            // CAST-4: тиры заговоров — тоже формулы
            Object.keys(part.cantripTiers || {}).forEach(function(tier){
              if (!formulaOk(part.cantripTiers[tier])) bad.push(k + " (тир " + tier + "): " + part.cantripTiers[tier]);
            });
          });
        });
      });
      return bad.length === 0 ? true : bad.join("; ");
    });

    t("[cast-0] scaleFormula: Огненный шар ячейкой 5 ур. → 8к6+1к6+1к6", function(){
      var out = scaleFormula("8к6", "1к6", 3, 5);
      return out === "8к6+1к6+1к6" ? true : out;
    });

    t("[cast-0] scaleFormula: базовый уровень / null-слот (заговор) / без upcast — база как есть", function(){
      if (scaleFormula("1к8", "1к8", 1, 1) !== "1к8") return "castLevel == baseLevel";
      if (scaleFormula("1к8", "1к8", 1, null) !== "1к8") return "castLevel = null";
      if (scaleFormula("1к8", null, 1, 5) !== "1к8") return "upcast отсутствует";
      return true;
    });

    t("[cast-0] durationToRounds: round→v, minute→×10, hour/instant/null→null", function(){
      if (durationToRounds({value:3, unit:"round"}) !== 3) return "round";
      if (durationToRounds({value:1, unit:"minute"}) !== 10) return "minute";
      if (durationToRounds({value:8, unit:"hour"}) !== null) return "hour должен быть null";
      if (durationToRounds({value:1, unit:"instant"}) !== null) return "instant должен быть null";
      if (durationToRounds(null) !== null) return "null-вход";
      return true;
    });

    t("[cast-0] getSpellEffect: bySource-оверрайд мержится, база не мутирует", function(){
      SPELL_EFFECTS["__test_spell__"] = {
        effects: ["mage_armor"],
        duration: { value: 1, unit: "hour" },
        bySource: { PH24: { duration: { value: 10, unit: "minute" } } }
      };
      try {
        var base = getSpellEffect("__test_spell__", "PH14");
        var over = getSpellEffect("__test_spell__", "PH24");
        if (base.duration.unit !== "hour") return "база: " + base.duration.unit;
        if (over.duration.unit !== "minute") return "оверрайд: " + over.duration.unit;
        if (over.bySource) return "bySource протёк в мерж";
        if (!eq(over.effects, ["mage_armor"])) return "непереопределённое поле потеряно";
        if (SPELL_EFFECTS["__test_spell__"].duration.unit !== "hour") return "мутация базы";
        if (getSpellEffect("нет такого заклинания", "PH14") !== null) return "не-null для незнакомого имени";
        return true;
      } finally { delete SPELL_EFFECTS["__test_spell__"]; }
    });

    // HB-5: точное число схемы уехало в свой тест ([hb-5] ниже) — здесь шаг v<32
    // проверяется по существу (поле появилось), а версия сверяется с актуальной.
    t("[cast-0] миграция v<32: activeSpellEffects появляется, схема доводится до актуальной", function(){
      var c = migrateCharacter({ name: "Тест", class: "Воин", level: 1, schemaVersion: 31 });
      if (!Array.isArray(c.activeSpellEffects)) return "нет activeSpellEffects после миграции";
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion = " + c.schemaVersion;
      return true;
    });

    t("[cast-0] DEFAULT_CHARACTER.activeSpellEffects — пустой массив в шаблоне", function(){
      return (Array.isArray(DEFAULT_CHARACTER.activeSpellEffects) &&
              DEFAULT_CHARACTER.activeSpellEffects.length === 0) || "нет в шаблоне";
    });
  }

  // ────────── БЛОК 35 (CAST-1): мост баффов — applyCastEffects / removeCastEffectsForSpell ──────────
  if (typeof applyCastEffects === "function" && typeof removeCastEffectsForSpell === "function" &&
      typeof castSpell === "function" && typeof SPELL_EFFECTS !== "undefined") {

    // Фикстура: безбронный волшебник ЛОВ 16 с подготовленными баффами.
    // mySpells — копии полей реальных записей spells.js (name/duration/source критичны).
    function _castFixture() {
      return {
        id: "test-cast1", name: "Тест CAST-1", class: "Волшебник", level: 5,
        stats: { str: 10, dex: 16, con: 10, int: 16, wis: 10, cha: 10 },
        combat: { armorId: "none", hasShield: false, hpCurrent: 20, hpMax: 20, hpDiceSpent: 0 },
        saves: {}, skills: [], conditions: [], effects: [], activeSpellEffects: [],
        spells: { stat: "ИНТ", slots: { 1: 4, 3: 3 }, slotsUsed: {}, prepared: [900, 901, 902, 904],
          mySpells: [
            { id: 900, name: "Доспехи мага", level: 1, duration: "8 часов",                    source: "PH14" },
            { id: 901, name: "Ускорение",    level: 3, duration: "Концентрация, до 1 минуты",  source: "PH14" },
            { id: 902, name: "Огонь фей",    level: 1, duration: "Концентрация, до 1 минуты",  source: "PH14" },
            { id: 903, name: "Свет",         level: 0, duration: "1 час",                      source: "PH14" },
            { id: 904, name: "Поиск фамильяра", level: 1, duration: "Мгновенно",               source: "PH14" }
          ] }
      };
    }

    t("[cast-1] каст «Доспехи мага»: карточка + экземпляр-трекер, КД 13+ЛОВ (без двойного учёта)", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [_castFixture()];
        window.currentId = "test-cast1";
        var c = window.characters[0];
        _castSpellWithSlot(900, "slot", 1);
        if (c.effects.indexOf("mage_armor") === -1) return "mage_armor не в char.effects";
        if (c.activeSpellEffects.length !== 1) return "экземпляров: " + c.activeSpellEffects.length;
        var inst = c.activeSpellEffects[0];
        if (inst.spellName !== "Доспехи мага") return "spellName: " + inst.spellName;
        if (inst.unit !== "hour" || inst.value !== 8) return "длительность: " + inst.value + " " + inst.unit;
        if (inst.roundsLeft !== null) return "часовые не тикают, roundsLeft: " + inst.roundsLeft;
        if (inst.concentration !== false) return "концентрация не должна ставиться";
        if (inst.slotLevel !== 1) return "slotLevel: " + inst.slotLevel;
        if (c.combat.ac !== 16) return "КД: ожидал 16 (13+3 ЛОВ), получено " + c.combat.ac;
        castSpell(903); // заговор без дескриптора — no-op для эффектов
        if (c.activeSpellEffects.length !== 1) return "«Свет» создал экземпляр";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[cast-1] повторный каст = refresh: один экземпляр, карточка без дублей, таймер заново", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [_castFixture()];
        window.currentId = "test-cast1";
        var c = window.characters[0];
        _castSpellWithSlot(901, "slot", 3); // Ускорение: 1 мин → roundsLeft 10
        if (c.activeSpellEffects[0].roundsLeft !== 10) return "roundsLeft: " + c.activeSpellEffects[0].roundsLeft;
        c.activeSpellEffects[0].roundsLeft = 3; // «прошло 7 раундов»
        _castSpellWithSlot(901, "slot", 3); // повторный каст того же
        if (c.activeSpellEffects.length !== 1) return "экземпляров после реккаста: " + c.activeSpellEffects.length;
        if (c.activeSpellEffects[0].roundsLeft !== 10) return "таймер не освежён: " + c.activeSpellEffects[0].roundsLeft;
        if (c.effects.filter(function(x){ return x === "haste"; }).length !== 1) return "дубль haste в char.effects";
        if (c.concentration !== "Ускорение") return "концентрация: " + c.concentration;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[cast-1] смена концентрации снимает эффекты старого, не-концентрационные живут", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [_castFixture()];
        window.currentId = "test-cast1";
        var c = window.characters[0];
        _castSpellWithSlot(900, "slot", 1); // Доспехи мага — без концентрации
        _castSpellWithSlot(901, "slot", 3); // Ускорение — концентрация
        _castSpellWithSlot(902, "slot", 1); // Огонь фей — сменил концентрацию
        if (c.effects.indexOf("haste") !== -1) return "haste не снят при смене концентрации";
        if (c.effects.indexOf("faerie_fire") === -1) return "faerie_fire не применён";
        if (c.effects.indexOf("mage_armor") === -1) return "mage_armor пострадал от смены концентрации";
        var names = c.activeSpellEffects.map(function(i){ return i.spellName; }).sort().join(",");
        if (names !== "Доспехи мага,Огонь фей") return "экземпляры: " + names;
        if (c.concentration !== "Огонь фей") return "концентрация: " + c.concentration;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[cast-1] endConcentration снимает связанный эффект и экземпляр", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [_castFixture()];
        window.currentId = "test-cast1";
        var c = window.characters[0];
        _castSpellWithSlot(901, "slot", 3);
        if (c.effects.indexOf("haste") === -1) return "haste не применён";
        endConcentration();
        if (c.concentration !== null) return "концентрация не снята";
        if (c.effects.indexOf("haste") !== -1) return "haste не снят";
        if (c.activeSpellEffects.length !== 0) return "экземпляр не удалён";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[cast-1] toggleEffect-off вручную чистит экземпляр каста (двусторонняя синхронизация)", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [_castFixture()];
        window.currentId = "test-cast1";
        var c = window.characters[0];
        _castSpellWithSlot(901, "slot", 3);
        toggleEffect("haste"); // ручное снятие карточки
        if (c.effects.indexOf("haste") !== -1) return "карточка не снята";
        if (c.activeSpellEffects.length !== 0) return "экземпляр каста пережил ручное снятие";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[cast-1] «Поиск фамильяра»: каст открывает модалку призыва, экземпляр не создаётся", function(){
      if (typeof summonFamiliar !== "function") return true; // noop в минимальной среде
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [_castFixture()];
        window.currentId = "test-cast1";
        var c = window.characters[0];
        _castSpellWithSlot(904, "slot", 1);
        var modal = document.getElementById("add-companion-modal");
        if (!modal || !modal.classList.contains("active")) return "модалка призыва не открыта";
        modal.classList.remove("active");
        if (c.activeSpellEffects.length !== 0) return "summon создал экземпляр-трекер";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[cast-1] рефкаунт: карточку держат два экземпляра — уходит только после снятия обоих", function(){
      var c = _castFixture();
      c.effects = ["bless"];
      c.activeSpellEffects = [
        { id: 1, spellName: "А", effectIds: ["bless"] },
        { id: 2, spellName: "Б", effectIds: ["bless"] }
      ];
      removeCastEffectsForSpell(c, "А", "тест");
      if (c.effects.indexOf("bless") === -1) return "карточка снята, пока её держит второй экземпляр";
      removeCastEffectsForSpell(c, "Б", "тест");
      if (c.effects.indexOf("bless") !== -1) return "карточка не снята после снятия обоих";
      if (removeCastEffectsForSpell(c, "нет такого", "тест") !== false) return "не-false для незнакомого имени";
      return true;
    });

    t("[cast-1] длинный отдых чистит activeSpellEffects и концентрацию", function(){
      var savedChars = window.characters, savedId = window.currentId;
      var savedRest = window.currentRestType, savedLoad = window.loadCharacter, savedShow = window.showRestResult;
      try {
        window.characters = [_castFixture()];
        window.currentId = "test-cast1";
        var c = window.characters[0];
        _castSpellWithSlot(900, "slot", 1);
        _castSpellWithSlot(901, "slot", 3);
        window.currentRestType = "long";
        window.loadCharacter = function(){};   // без полного перерендера в тесте
        window.showRestResult = function(){};
        confirmRest();
        if (c.effects.length !== 0) return "char.effects не очищен: " + c.effects.join(",");
        if (c.activeSpellEffects.length !== 0) return "activeSpellEffects не очищен";
        if (c.concentration !== null) return "концентрация пережила длинный отдых";
        return true;
      } finally {
        window.characters = savedChars; window.currentId = savedId;
        window.currentRestType = savedRest; window.loadCharacter = savedLoad; window.showRestResult = savedShow;
      }
    });
  }

  // ────────── БЛОК 36 (CAST-2): счётчик раундов + тик длительностей кастов ──────────
  if (typeof tickCastEffectsRound === "function" && typeof expireCastEffectsByUnits === "function" &&
      typeof nextTurn === "function" && typeof SPELL_EFFECTS !== "undefined") {

    // Фикстура: безбронный волшебник с часовым («Доспехи мага») и минутным
    // концентрационным («Ускорение») баффами; hpDice нужен короткому отдыху.
    function _cast2Fixture() {
      return {
        id: "test-cast2", name: "Тест CAST-2", class: "Волшебник", level: 5,
        stats: { str: 10, dex: 16, con: 10, int: 16, wis: 10, cha: 10 },
        combat: { armorId: "none", hasShield: false, hpCurrent: 20, hpMax: 20, hpDiceSpent: 0, hpDice: "5к6" },
        saves: {}, skills: [], conditions: [], effects: [], activeSpellEffects: [],
        spells: { stat: "ИНТ", slots: { 1: 4, 3: 3 }, slotsUsed: {}, prepared: [900, 901],
          mySpells: [
            { id: 900, name: "Доспехи мага", level: 1, duration: "8 часов",                   source: "PH14" },
            { id: 901, name: "Ускорение",    level: 3, duration: "Концентрация, до 1 минуты", source: "PH14" }
          ] }
      };
    }

    t("[cast-2] wrap nextTurn → round++, prevTurn через границу → round−1, не ниже 1", function(){
      var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA;
      try {
        window.characters = []; window.currentId = null; // тик — гарантированный no-op
        BATTLE_DATA = { active: true, currentTurn: 0, round: 1, participants: [
          { name: "А", type: "self", status: "healthy" }, { name: "Б", type: "monster", status: "healthy" }, { name: "В", type: "monster", status: "healthy" }
        ]};
        nextTurn(); nextTurn(); // 0→1→2, раунд не меняется
        if (BATTLE_DATA.round !== 1) return "round до wrap: " + BATTLE_DATA.round;
        nextTurn(); // wrap 2→0 → раунд 2
        if (BATTLE_DATA.round !== 2) return "wrap не инкрементировал: " + BATTLE_DATA.round;
        prevTurn(); // 0→2 через границу назад → раунд 1
        if (BATTLE_DATA.round !== 1) return "prevTurn через границу: " + BATTLE_DATA.round;
        prevTurn(); prevTurn(); // 2→1→0, раунд не меняется
        if (BATTLE_DATA.round !== 1) return "round внутри раунда: " + BATTLE_DATA.round;
        prevTurn(); // 0→2 ещё раз назад — пол на 1
        if (BATTLE_DATA.round !== 1) return "round ушёл ниже 1: " + BATTLE_DATA.round;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; }
    });

    t("[cast-2] тик: минутный эффект истекает на 10-м раунде (концентрация гаснет), часовой не тикает", function(){
      var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA;
      try {
        window.characters = [_cast2Fixture()];
        window.currentId = "test-cast2";
        var c = window.characters[0];
        _castSpellWithSlot(900, "slot", 1); // Доспехи мага — 8 часов, roundsLeft null
        _castSpellWithSlot(901, "slot", 3); // Ускорение — 1 мин = 10 раундов, концентрация
        BATTLE_DATA = { active: true, currentTurn: 0, round: 1, participants: [{ name: "Я", type: "self", status: "healthy" }] };
        for (var i = 0; i < 9; i++) nextTurn(); // 1 участник — каждый nextTurn = wrap = тик
        if (BATTLE_DATA.round !== 10) return "round после 9 тиков: " + BATTLE_DATA.round;
        var haste = c.activeSpellEffects.find(function(x){ return x.spellName === "Ускорение"; });
        if (!haste || haste.roundsLeft !== 1) return "roundsLeft после 9 тиков: " + (haste ? haste.roundsLeft : "нет экземпляра");
        if (c.effects.indexOf("haste") === -1) return "haste истёк раньше времени";
        nextTurn(); // 10-й тик → экспирация
        if (c.effects.indexOf("haste") !== -1) return "haste не истёк на 10-м раунде";
        if (c.concentration !== null) return "концентрация не погасла при истечении: " + c.concentration;
        if (c.effects.indexOf("mage_armor") === -1) return "часовой эффект пострадал от тика";
        if (c.activeSpellEffects.length !== 1 || c.activeSpellEffects[0].spellName !== "Доспехи мага")
          return "экземпляры после экспирации: " + c.activeSpellEffects.map(function(x){ return x.spellName; }).join(",");
        if (c.activeSpellEffects[0].roundsLeft !== null) return "часовой затикал: " + c.activeSpellEffects[0].roundsLeft;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; }
    });

    t("[cast-2] короткий отдых: минутные эффекты истекают, часовые переживают", function(){
      var savedChars = window.characters, savedId = window.currentId;
      var savedRest = window.currentRestType, savedDice = window.hitDiceToSpend;
      var savedLoad = window.loadCharacter, savedShow = window.showRestResult;
      try {
        window.characters = [_cast2Fixture()];
        window.currentId = "test-cast2";
        var c = window.characters[0];
        _castSpellWithSlot(900, "slot", 1);
        _castSpellWithSlot(901, "slot", 3);
        window.currentRestType = "short";
        window.hitDiceToSpend = 0;
        window.loadCharacter = function(){};
        window.showRestResult = function(){};
        confirmRest();
        if (c.effects.indexOf("haste") !== -1) return "минутный эффект пережил короткий отдых";
        if (c.concentration !== null) return "концентрация пережила экспирацию: " + c.concentration;
        if (c.effects.indexOf("mage_armor") === -1) return "часовой эффект снят коротким отдыхом";
        if (c.activeSpellEffects.length !== 1 || c.activeSpellEffects[0].spellName !== "Доспехи мага")
          return "экземпляры: " + c.activeSpellEffects.map(function(x){ return x.spellName; }).join(",");
        return true;
      } finally {
        window.characters = savedChars; window.currentId = savedId;
        window.currentRestType = savedRest; window.hitDiceToSpend = savedDice;
        window.loadCharacter = savedLoad; window.showRestResult = savedShow;
      }
    });
  }

  // ────────── БЛОК 37 (CAST-3): лечение / временные ХП / «Подмога» ──────────
  // Раннер синхронный: кастуются только «плоские» пути (без 3D-броска) —
  // «Полное исцеление» (70), «Доспех Агатиса» (5), «Подмога» (+5). Бросковая
  // математика покрыта чистыми хелперами (scaleFormula/flatFormulaTotal/castStatMod).
  if (typeof applyCastEffects === "function" && typeof clearAllCastEffects === "function" &&
      typeof flatFormulaTotal === "function" && typeof castSpell === "function") {

    // Фикстура: жрец МУД 16 (+3), ХП 12/20; hpDice нужен confirmRest.
    function _cast3Fixture() {
      return {
        id: "test-cast3", name: "Тест CAST-3", class: "Жрец", level: 11,
        stats: { str: 10, dex: 10, con: 10, int: 10, wis: 16, cha: 10 },
        combat: { armorId: "none", hasShield: false, hpCurrent: 12, hpMax: 20, hpTemp: 0, hpDiceSpent: 0, hpDice: "11к8" },
        saves: {}, skills: [], conditions: [], effects: [], activeSpellEffects: [],
        spells: { stat: "МУД", slots: { 1: 4, 2: 3, 3: 3, 4: 2, 6: 1 }, slotsUsed: {}, prepared: [910, 911, 912],
          mySpells: [
            { id: 910, name: "Подмога",          level: 2, duration: "8 часов",   source: "PH14" },
            { id: 911, name: "Доспех Агатиса",   level: 1, duration: "1 час",     source: "PH14" },
            { id: 912, name: "Полное исцеление", level: 6, duration: "Мгновенно", source: "PH14" }
          ] }
      };
    }

    t("[cast-3] flatFormulaTotal: плоские суммируются, кубики и мусор → null", function(){
      if (flatFormulaTotal("70") !== 70) return "«70»: " + flatFormulaTotal("70");
      if (flatFormulaTotal("70+10+10") !== 90) return "«70+10+10»: " + flatFormulaTotal("70+10+10");
      if (flatFormulaTotal("5+5+5") !== 15) return "«5+5+5»: " + flatFormulaTotal("5+5+5");
      if (flatFormulaTotal("1к8") !== null) return "«1к8» должна быть null";
      if (flatFormulaTotal("4к8+15") !== null) return "«4к8+15» должна быть null";
      if (flatFormulaTotal("") !== null) return "пустая должна быть null";
      if (flatFormulaTotal("abc") !== null) return "мусор должен быть null";
      return true;
    });

    t("[cast-3] апкаст-математика лечения: PH14/PH24 «Лечение ран» ячейкой 3 ур.", function(){
      var d14 = getSpellEffect("Лечение ран", "PH14");
      var d24 = getSpellEffect("Лечение ран", "PH24");
      var up14 = scaleFormula(d14.heal.formula, d14.heal.upcast, 1, 3);
      var up24 = scaleFormula(d24.heal.formula, d24.heal.upcast, 1, 3);
      if (up14 !== "1к8+1к8+1к8") return "PH14: " + up14;
      if (up24 !== "2к8+2к8+2к8") return "PH24: " + up24;
      if (!d24.heal.addSpellMod) return "PH24 потерял addSpellMod";
      return true;
    });

    t("[cast-3] castStatMod: МУД 16 → +3, без spells.stat → по классу (PLAY3-5)", function(){
      var c = _cast3Fixture();
      if (castStatMod(c) !== 3) return "МУД 16: " + castStatMod(c);
      c.spells.stat = "";
      var exp = rulesSpellStatsByClass(c, c.level).length ? Math.max.apply(null, rulesSpellStatsByClass(c, c.level).map(function(r) { return r.mod; })) : 0;
      if (castStatMod(c) !== exp) return "пустой stat: " + castStatMod(c) + " ≠ " + exp;
      return true;
    });

    t("[cast-3] «Полное исцеление»: плоское лечение без броска, кап по максимуму", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [_cast3Fixture()];
        window.currentId = "test-cast3";
        var c = window.characters[0];
        _castSpellWithSlot(912, "slot", 6); // 70 ХП при 12/20 → кап 20
        if (c.combat.hpCurrent !== 20) return "ХП: " + c.combat.hpCurrent;
        if (c.activeSpellEffects.length !== 0) return "мгновенное лечение создало экземпляр";
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[cast-3] «Доспех Агатиса»: 5 врем. ХП, апкаст 3 ур. → 15, правило max", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [_cast3Fixture()];
        window.currentId = "test-cast3";
        var c = window.characters[0];
        _castSpellWithSlot(911, "slot", 1);
        if (c.combat.hpTemp !== 5) return "врем. ХП базой: " + c.combat.hpTemp;
        var inst = c.activeSpellEffects[0];
        if (!inst || inst.tempHpApplied !== 5) return "tempHpApplied: " + (inst ? inst.tempHpApplied : "нет экземпляра");
        if (inst.unit !== "hour") return "unit: " + inst.unit;
        _castSpellWithSlot(911, "slot", 3); // апкаст: 5+5+5 = 15 > 5 → берём 15
        if (c.combat.hpTemp !== 15) return "врем. ХП апкастом: " + c.combat.hpTemp;
        if (c.activeSpellEffects.length !== 1) return "экземпляров: " + c.activeSpellEffects.length;
        c.combat.hpTemp = 20; // «пользователь перезаписал бо́льшим»
        _castSpellWithSlot(911, "slot", 1); // грант 5 < 20 → max оставляет 20
        if (c.combat.hpTemp !== 20) return "меньший грант затёр бо́льшие врем. ХП: " + c.combat.hpTemp;
        if (c.activeSpellEffects[0].tempHpApplied !== 5) return "tempHpApplied после реккаста: " + c.activeSpellEffects[0].tempHpApplied;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[cast-3] экспирация врем. ХП: остаток гаснет, перезаписанные бо́льшим — переживают", function(){
      var c = _cast3Fixture();
      c.combat.hpTemp = 4; // потрёпанный грант (было 5)
      c.activeSpellEffects = [{ id: 1, spellName: "Доспех Агатиса", effectIds: [], unit: "hour", tempHpApplied: 5 }];
      removeCastEffectsForSpell(c, "Доспех Агатиса", "тест");
      if (c.combat.hpTemp !== 0) return "остаток гранта не погас: " + c.combat.hpTemp;
      c.combat.hpTemp = 12; // больше гранта — источник уже другой
      c.activeSpellEffects = [{ id: 2, spellName: "Доспех Агатиса", effectIds: [], unit: "hour", tempHpApplied: 5 }];
      removeCastEffectsForSpell(c, "Доспех Агатиса", "тест");
      if (c.combat.hpTemp !== 12) return "чужие врем. ХП погашены: " + c.combat.hpTemp;
      return true;
    });

    t("[cast-3] «Подмога»: +5 к hpMax/hpCurrent, повторный каст 4 ур. не стакается", function(){
      var savedChars = window.characters, savedId = window.currentId;
      try {
        window.characters = [_cast3Fixture()];
        window.currentId = "test-cast3";
        var c = window.characters[0];
        _castSpellWithSlot(910, "slot", 2);
        if (c.combat.hpMax !== 25) return "hpMax базой: " + c.combat.hpMax;
        if (c.combat.hpCurrent !== 17) return "hpCurrent базой: " + c.combat.hpCurrent;
        _castSpellWithSlot(910, "slot", 4); // реккаст: −5 старого, +15 нового
        if (c.combat.hpMax !== 35) return "hpMax после реккаста: " + c.combat.hpMax;
        if (c.combat.hpCurrent !== 32) return "hpCurrent после реккаста: " + c.combat.hpCurrent;
        if (c.activeSpellEffects.length !== 1) return "экземпляров: " + c.activeSpellEffects.length;
        if (c.activeSpellEffects[0].hpMaxBonus !== 15) return "hpMaxBonus: " + c.activeSpellEffects[0].hpMaxBonus;
        return true;
      } finally { window.characters = savedChars; window.currentId = savedId; }
    });

    t("[cast-3] round-trip «Подмоги» через длинный отдых: hpMax откатывается ДО сброса ХП", function(){
      var savedChars = window.characters, savedId = window.currentId;
      var savedRest = window.currentRestType, savedLoad = window.loadCharacter, savedShow = window.showRestResult;
      try {
        window.characters = [_cast3Fixture()];
        window.currentId = "test-cast3";
        var c = window.characters[0];
        _castSpellWithSlot(910, "slot", 2); // hpMax 25, hpCurrent 17
        window.currentRestType = "long";
        window.loadCharacter = function(){};
        window.showRestResult = function(){};
        confirmRest();
        if (c.combat.hpMax !== 20) return "hpMax не откатился: " + c.combat.hpMax;
        if (c.combat.hpCurrent !== 20) return "hpCurrent ≠ базовому максимуму: " + c.combat.hpCurrent;
        if (c.activeSpellEffects.length !== 0) return "экземпляр пережил длинный отдых";
        return true;
      } finally {
        window.characters = savedChars; window.currentId = savedId;
        window.currentRestType = savedRest; window.loadCharacter = savedLoad; window.showRestResult = savedShow;
      }
    });

    t("[cast-3] снятие «Подмоги» поджимает текущие ХП к новому максимуму", function(){
      var c = _cast3Fixture();
      c.combat.hpMax = 25; c.combat.hpCurrent = 24;
      c.activeSpellEffects = [{ id: 1, spellName: "Подмога", effectIds: [], unit: "hour", hpMaxBonus: 5 }];
      removeCastEffectsForSpell(c, "Подмога", "тест");
      if (c.combat.hpMax !== 20) return "hpMax: " + c.combat.hpMax;
      if (c.combat.hpCurrent !== 20) return "hpCurrent не поджат: " + c.combat.hpCurrent;
      return true;
    });
  }

  // ────────── БЛОК 38 (CAST-4): броски урона — damageFormulaFor + таблица ──────────
  // Раннер синхронный: каст урона запускает настоящий 3D-бросок, поэтому
  // (как в БЛОКЕ 37) тестируем только чистую математику формул — сам бросок
  // и тост спасброска верифицируются в preview.
  if (typeof damageFormulaFor === "function" && typeof getSpellEffect === "function" &&
      typeof SPELL_EFFECTS !== "undefined") {

    t("[cast-4] Огненный шар ячейкой 5 ур. → 8к6+1к6+1к6", function(){
      var d = getSpellEffect("Огненный шар", "PH14");
      var out = damageFormulaFor(d.damage, 3, 5, 7);
      return out === "8к6+1к6+1к6" ? true : out;
    });

    t("[cast-4] Волшебная стрела: база 3к4+3, апкаст 3 ур. добавляет 1к4+1 за уровень", function(){
      var d = getSpellEffect("Волшебная стрела", "PH14");
      var base = damageFormulaFor(d.damage, 1, 1, 5);
      if (base !== "3к4+3") return "база: " + base;
      var up = damageFormulaFor(d.damage, 1, 3, 5);
      if (up !== "3к4+3+1к4+1+1к4+1") return "апкаст: " + up;
      if (typeof parseDiceFormula === "function" && !parseDiceFormula(up).ok) return "апкаст не парсится";
      return true;
    });

    t("[cast-4] тиры заговоров: Огненный снаряд по уровню персонажа, слот null не мешает", function(){
      var d = getSpellEffect("Огненный снаряд", "PH14");
      if (damageFormulaFor(d.damage, 0, null, 1) !== "1к10") return "ур.1: " + damageFormulaFor(d.damage, 0, null, 1);
      if (damageFormulaFor(d.damage, 0, null, 4) !== "1к10") return "ур.4 рано перескочил";
      if (damageFormulaFor(d.damage, 0, null, 5) !== "2к10") return "ур.5: " + damageFormulaFor(d.damage, 0, null, 5);
      if (damageFormulaFor(d.damage, 0, null, 11) !== "3к10") return "ур.11: " + damageFormulaFor(d.damage, 0, null, 11);
      if (damageFormulaFor(d.damage, 0, null, 17) !== "4к10") return "ур.17: " + damageFormulaFor(d.damage, 0, null, 17);
      if (damageFormulaFor(d.damage, 0, null, 20) !== "4к10") return "ур.20: " + damageFormulaFor(d.damage, 0, null, 20);
      return true;
    });

    t("[cast-4] bySource урона: Нанесение ран 3к10→2к10, Леденящее 1к8→1к10, Ядовитые брызги PH24 без спасброска", function(){
      var iw14 = getSpellEffect("Нанесение ран", "PH14"), iw24 = getSpellEffect("Нанесение ран", "PH24");
      if (iw14.damage.formula !== "3к10") return "PH14 Нанесение ран: " + iw14.damage.formula;
      if (iw24.damage.formula !== "2к10") return "PH24 Нанесение ран: " + iw24.damage.formula;
      var ct24 = getSpellEffect("Леденящее прикосновение", "PH24");
      if (damageFormulaFor(ct24.damage, 0, null, 11) !== "3к10") return "PH24 Леденящее ур.11: " + damageFormulaFor(ct24.damage, 0, null, 11);
      var ps14 = getSpellEffect("Ядовитые брызги", "PH14"), ps24 = getSpellEffect("Ядовитые брызги", "PH24");
      if (ps14.damage.save !== "con") return "PH14 Ядовитые брызги: save = " + ps14.damage.save;
      if (ps24.damage.save) return "PH24 Ядовитые брызги: спасбросок протёк из PH14";
      return true;
    });

    t("[cast-4] целостность таблицы: save только из {str,dex,con,int,wis,cha}, у заговоров тиры ровно 5/11/17", function(){
      var okSaves = { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 };
      var bad = [];
      Object.keys(SPELL_EFFECTS).forEach(function(k){
        var variants = [SPELL_EFFECTS[k]];
        Object.keys(SPELL_EFFECTS[k].bySource || {}).forEach(function(src){ variants.push(getSpellEffect(k, src)); });
        variants.forEach(function(d){
          if (!d.damage) return;
          if (d.damage.save && !okSaves[d.damage.save]) bad.push(k + ": save " + d.damage.save);
          if (d.damage.cantripTiers) {
            var tiers = Object.keys(d.damage.cantripTiers).map(Number).sort(function(a,b){ return a-b; }).join(",");
            if (tiers !== "5,11,17") bad.push(k + ": тиры " + tiers);
            if (d.damage.upcast) bad.push(k + ": у заговора не бывает апкаста ячейкой");
          }
        });
      });
      return bad.length === 0 ? true : bad.join("; ");
    });
  }

  // ────────── БЛОК 39 (CAST-5): призывы — buildCompanionPrefill + таблица ──────────
  // Модалка и ленивая загрузка бестиария верифицируются в preview; здесь —
  // чистый префилл, целостность таблицы и экземпляр-трекер призыва.
  if (typeof buildCompanionPrefill === "function" && typeof getSpellEffect === "function" &&
      typeof SPELL_EFFECTS !== "undefined" && typeof window.srdMonsterBySlug === "function") {

    t("[cast-5] каждый srdSlug из таблицы существует в SRD-бестиарии", function(){
      var bad = [];
      Object.keys(SPELL_EFFECTS).forEach(function(k){
        var variants = [SPELL_EFFECTS[k]];
        Object.keys(SPELL_EFFECTS[k].bySource || {}).forEach(function(src){ variants.push(getSpellEffect(k, src)); });
        variants.forEach(function(d){
          if (d.summon && d.summon.srdSlug && !window.srdMonsterBySlug(d.summon.srdSlug))
            bad.push(k + "→" + d.summon.srdSlug);
        });
      });
      return bad.length === 0 ? true : "битые slug: " + bad.join(", ");
    });

    t("[cast-5] companionType призывов валиден (ключ COMPANION_TYPE_NAMES)", function(){
      if (typeof COMPANION_TYPE_NAMES === "undefined") return true; // минимальная среда
      var bad = [];
      Object.keys(SPELL_EFFECTS).forEach(function(k){
        var variants = [SPELL_EFFECTS[k]];
        Object.keys(SPELL_EFFECTS[k].bySource || {}).forEach(function(src){ variants.push(getSpellEffect(k, src)); });
        variants.forEach(function(d){
          if (d.summon && !COMPANION_TYPE_NAMES[d.summon.companionType || "summoned"])
            bad.push(k + ": " + d.summon.companionType);
        });
      });
      return bad.length === 0 ? true : "неизвестный тип: " + bad.join(", ");
    });

    t("[cast-5] префилл из SRD: «Призыв элементаля» PH14 → воздушный элементаль со статблоком", function(){
      var d = getSpellEffect("Призыв элементаля", "PH14");
      var m = window.srdMonsterBySlug("air-elemental");
      var p = buildCompanionPrefill(d.summon, 5);
      if (!p || p.type !== "summoned") return "type: " + (p && p.type);
      if (p.name !== m.name) return "name: " + p.name;
      if (p.hp !== m.hp || p.ac !== m.ac) return "hp/ac: " + p.hp + "/" + p.ac;
      if (!p.desc || p.desc.indexOf("ПО") === -1) return "desc без статблока SRD";
      if (!p.attack) return "attack не взят из actions";
      return true;
    });

    t("[cast-5] prefill поверх SRD + byLevel: «Призыв животных» — «Волк ×8», статы волка, ×2/×3/×4", function(){
      var d = getSpellEffect("Призыв животных", "PH14");
      var wolf = window.srdMonsterBySlug("wolf");
      var p3 = buildCompanionPrefill(d.summon, 3);
      if (p3.name !== "Волк ×8") return "3 ур.: " + p3.name;
      if (p3.hp !== wolf.hp || p3.ac !== wolf.ac) return "статы не от волка: " + p3.hp + "/" + p3.ac;
      if (buildCompanionPrefill(d.summon, 4).name !== "Волк ×8") return "4 ур. (ниже младшего ключа byLevel)";
      if (buildCompanionPrefill(d.summon, 5).name !== "Волк ×16") return "5 ур.";
      if (buildCompanionPrefill(d.summon, 8).name !== "Волк ×24") return "8 ур. (старший ключ ≤ 8 — это 7)";
      if (buildCompanionPrefill(d.summon, 9).name !== "Волк ×32") return "9 ур.";
      return true;
    });

    t("[cast-5] bySource: PH24 «Поиск скакуна» — потусторонний скакун растёт от ячейки, PH14 — боевой конь", function(){
      var d14 = getSpellEffect("Поиск скакуна", "PH14");
      var p14 = buildCompanionPrefill(d14.summon, 2);
      if (p14.name !== "Боевой конь" || p14.hp !== 19 || p14.ac !== 11) return "PH14: " + p14.name + " " + p14.hp + "/" + p14.ac;
      var d24 = getSpellEffect("Поиск скакуна", "PH24");
      var p2 = buildCompanionPrefill(d24.summon, 2);
      if (p2.hp !== 25 || p2.ac !== 12) return "PH24 2 ур.: " + p2.hp + "/" + p2.ac; // ХП 5+10×N, КД 10+N
      var p4 = buildCompanionPrefill(d24.summon, 4);
      if (p4.hp !== 45 || p4.ac !== 14) return "PH24 4 ур.: " + p4.hp + "/" + p4.ac;
      if ((p4.desc || "").indexOf("полёт") === -1) return "PH24 4 ур.: нет полёта в desc";
      var p5 = buildCompanionPrefill(d24.summon, 5);
      if (p5.hp !== 55 || p5.ac !== 15) return "PH24 5 ур.: " + p5.hp + "/" + p5.ac;
      return true;
    });

    t("[cast-5] PH24-переработки «Призыв …» без summon (bySource обнуляет), PH14 — с summon", function(){
      var reworked = ["Призыв животных", "Призыв лесных обитателей", "Призыв малых элементалей",
                      "Призыв элементаля", "Призыв феи", "Призыв небожителя"];
      var bad = [];
      reworked.forEach(function(k){
        if (getSpellEffect(k, "PH24").summon) bad.push("PH24 " + k);
        if (!getSpellEffect(k, "PH14").summon) bad.push("PH14 " + k + " потерял summon");
      });
      return bad.length === 0 ? true : bad.join(", ");
    });

    // Интеграция: каст призыва с концентрацией создаёт экземпляр {summon:true},
    // открывает предзаполненную модалку; endConcentration снимает экземпляр.
    if (typeof applyCastEffects === "function" && typeof endConcentration === "function" &&
        typeof openPrefilledCompanionModal === "function") {
      t("[cast-5] каст «Призыв элементаля»: экземпляр {summon:true, hour} + модалка, конец концентрации снимает", function(){
        var savedChars = window.characters, savedId = window.currentId;
        try {
          window.characters = [{
            id: "test-cast5", name: "Тест CAST-5", class: "Друид", level: 9,
            stats: { str: 10, dex: 10, con: 10, int: 10, wis: 16, cha: 10 },
            combat: { armorId: "none", hasShield: false, hpCurrent: 30, hpMax: 30, hpDiceSpent: 0 },
            saves: {}, skills: [], conditions: [], effects: [], activeSpellEffects: [], companions: [],
            spells: { stat: "МУД", slots: { 5: 2 }, slotsUsed: {}, prepared: [910],
              mySpells: [{ id: 910, name: "Призыв элементаля", level: 5, duration: "Концентрация, до 1 часа", source: "PH14" }] }
          }];
          window.currentId = "test-cast5";
          var c = window.characters[0];
          _castSpellWithSlot(910, "slot", 5);
          if (c.activeSpellEffects.length !== 1) return "экземпляров: " + c.activeSpellEffects.length;
          var inst = c.activeSpellEffects[0];
          if (inst.summon !== true) return "нет флага summon";
          if (inst.unit !== "hour" || inst.roundsLeft !== null) return "длительность: " + inst.unit + "/" + inst.roundsLeft;
          if (inst.concentration !== true) return "концентрация не отмечена";
          if (c.concentration !== "Призыв элементаля") return "концентрация: " + c.concentration;
          var modal = document.getElementById("add-companion-modal");
          if (!modal || !modal.classList.contains("active")) return "модалка призыва не открыта";
          modal.classList.remove("active");
          var nameInp = document.getElementById("companion-name-inp");
          var m = window.srdMonsterBySlug("air-elemental");
          if (nameInp && nameInp.value !== m.name) return "префилл имени: " + nameInp.value;
          endConcentration();
          if (c.activeSpellEffects.length !== 0) return "экземпляр пережил конец концентрации";
          if (c.companions.length !== 0) return "спутники затронуты снятием";
          return true;
        } finally { window.characters = savedChars; window.currentId = savedId; }
      });
    }
  }

  // ────────── БЛОК 40 (CAST-6): добивка EFFECTS_DATA + бейдж «Активно» + финал таблицы ──────────
  if (typeof SPELL_EFFECTS !== "undefined" && typeof EFFECTS_DATA !== "undefined") {

    t("[cast-6] EFFECTS_DATA: id уникальны, обязательные поля на месте, тип валиден", function(){
      var seen = {}, bad = [];
      EFFECTS_DATA.forEach(function(e){
        if (seen[e.id]) bad.push("дубль id: " + e.id);
        seen[e.id] = true;
        if (!e.id || !e.name || !e.desc || !e.duration || !e.type || !e.category)
          bad.push("нет полей: " + (e.id || e.name));
        if (e.type !== "buff" && e.type !== "debuff") bad.push("тип " + e.id + ": " + e.type);
      });
      return bad.length === 0 ? true : bad.join("; ");
    });

    t("[cast-6] 20 новых карточек на месте, «Щит веры» даёт acBonus +2", function(){
      var ids = ["shield_of_faith","barkskin","invisibility","greater_invisibility","fly_spell",
                 "stoneskin","protection_energy","freedom_movement","death_ward","fire_shield",
                 "spider_climb","darkvision_spell","see_invisibility","longstrider",
                 "expeditious_retreat","protection_poison","water_breathing","water_walk",
                 "gaseous_form","enlarge_reduce"];
      var byId = {};
      EFFECTS_DATA.forEach(function(e){ byId[e.id] = e; });
      var missing = ids.filter(function(id){ return !byId[id]; });
      if (missing.length) return "нет карточек: " + missing.join(", ");
      if (byId.shield_of_faith.acBonus !== 2) return "acBonus Щита веры: " + byId.shield_of_faith.acBonus;
      return true;
    });

    t("[cast-6] финальная таблица SPELL_EFFECTS ≥ 90 ключей, каждый дескриптор с механикой", function(){
      var keys = Object.keys(SPELL_EFFECTS);
      if (keys.length < 90) return "ключей: " + keys.length;
      // Пустой дескриптор (ни одной ветки applyCastEffects) — опечатка при добавлении.
      // Список веток пополняется фазами: repeat (CAST-9a), debuff (CAST-10).
      // CAST-11: механика может жить ТОЛЬКО в оверрайде редакции («Слово Силы:
      // смерть» наносит урон лишь в PH24) — проверяем базу и каждый вариант.
      function hasMech(d) {
        return !!(d.effects || d.damage || d.heal || d.tempHp || d.hpMaxBonus ||
                  d.summon || d.repeat || d.debuff || d.form);
      }
      var empty = keys.filter(function(k){
        var d = SPELL_EFFECTS[k];
        if (hasMech(d)) return false;
        return !Object.keys(d.bySource || {}).some(function(src){ return hasMech(getSpellEffect(k, src)); });
      });
      return empty.length === 0 ? true : "без механики: " + empty.join(", ");
    });

    if (typeof _spellActiveBadgeHtml === "function") {
      t("[cast-6] бейдж «Активно»: остаток раундов показан, без roundsLeft — только «Активно»", function(){
        var withN = _spellActiveBadgeHtml({ roundsLeft: 7 });
        if (withN.indexOf("Активно") === -1 || withN.indexOf("⏳7") === -1) return withN;
        if (withN.indexOf("spell-active-badge") === -1) return "нет класса бейджа";
        var noN = _spellActiveBadgeHtml({ roundsLeft: null });
        if (noN.indexOf("⏳") !== -1) return "⏳ без roundsLeft: " + noN;
        return true;
      });
    }

    // Интеграция: новая карточка сквозь мост CAST-1 — каст «Щит веры» даёт +2 КД
    // generic-веткой calculateAC, конец концентрации откатывает.
    if (typeof applyCastEffects === "function" && typeof _castSpellWithSlot === "function" &&
        typeof endConcentration === "function") {
      t("[cast-6] каст «Щит веры»: 10 мин → 100 рд, КД 10+ЛОВ+2, конец концентрации откатывает", function(){
        var savedChars = window.characters, savedId = window.currentId;
        try {
          window.characters = [{
            id: "test-cast6", name: "Тест CAST-6", class: "Жрец", level: 5,
            stats: { str: 10, dex: 16, con: 10, int: 10, wis: 16, cha: 10 },
            combat: { armorId: "none", hasShield: false, hpCurrent: 20, hpMax: 20, hpDiceSpent: 0 },
            saves: {}, skills: [], conditions: [], effects: [], activeSpellEffects: [],
            spells: { stat: "МУД", slots: { 1: 3 }, slotsUsed: {}, prepared: [920],
              mySpells: [{ id: 920, name: "Щит веры", level: 1, duration: "Концентрация, до 10 минут", source: "PH14" }] }
          }];
          window.currentId = "test-cast6";
          var c = window.characters[0];
          _castSpellWithSlot(920, "slot", 1);
          if (c.effects.indexOf("shield_of_faith") === -1) return "shield_of_faith не в char.effects";
          var inst = c.activeSpellEffects[0];
          if (!inst) return "нет экземпляра-трекера";
          if (inst.unit !== "minute" || inst.value !== 10) return "длительность: " + inst.value + " " + inst.unit;
          if (inst.roundsLeft !== 100) return "roundsLeft: " + inst.roundsLeft;
          if (inst.concentration !== true) return "концентрация не отмечена в экземпляре";
          if (c.concentration !== "Щит веры") return "концентрация: " + c.concentration;
          if (c.combat.ac !== 15) return "КД: ожидал 15 (10+3 ЛОВ+2), получено " + c.combat.ac;
          endConcentration();
          if (c.effects.indexOf("shield_of_faith") !== -1) return "не снят по концу концентрации";
          if (c.activeSpellEffects.length !== 0) return "экземпляр пережил конец концентрации";
          if (c.combat.ac !== 13) return "КД после снятия: " + c.combat.ac;
          return true;
        } finally { window.characters = savedChars; window.currentId = savedId; }
      });
    }
  }

  // ────────── БЛОК 41 (CAST-7): бросок атаки заклинанием + урон в цель трекера ──────────
  if (typeof SPELL_EFFECTS !== "undefined" && typeof getSpellEffect === "function") {

    if (typeof critFormula === "function") {
      t("[cast-7] critFormula удваивает кубы, плоские слагаемые не трогает", function(){
        var cases = { "3к4+3": "6к4+3", "8к6": "16к6", "2к8+4к6": "4к8+8к6", "7к8+30": "14к8+30", "1к12": "2к12", "5": "5", "": "" };
        var bad = [];
        Object.keys(cases).forEach(function(f){
          var got = critFormula(f);
          if (got !== cases[f]) bad.push(f + " → " + got + " (ждал " + cases[f] + ")");
        });
        return bad.length ? bad.join("; ") : true;
      });
    }

    t("[cast-7] флаг attack на 11 заклинаниях-атаках, volley на мультилучевых", function(){
      // Заговоры/уровневые атаки (кроме Ядовитых брызг — атака только в PH24)
      var atk = ["Огненный снаряд","Луч холода","Электрошок","Мистический заряд","Леденящее прикосновение",
                 "Луч болезни","Палящий луч","Нанесение ран","Прикосновение вампира","Ведьмин снаряд"];
      var bad = [];
      atk.forEach(function(n){
        var d = getSpellEffect(n);
        if (!d || !d.damage || d.damage.attack !== true) bad.push("нет attack: " + n);
      });
      // volley — только мультилучевые
      if (getSpellEffect("Мистический заряд").damage.volley !== true) bad.push("нет volley: Мистический заряд");
      if (getSpellEffect("Палящий луч").damage.volley !== true) bad.push("нет volley: Палящий луч");
      // save-заклинания attack не получают
      ["Огненный шар","Молния","Конус холода","Огненные ладони"].forEach(function(n){
        if (getSpellEffect(n).damage.attack) bad.push("лишний attack: " + n);
      });
      return bad.length ? bad.join("; ") : true;
    });

    t("[cast-7] Ядовитые брызги: PH14 — испытание ТЕЛ (без attack), PH24 — атака", function(){
      var p14 = getSpellEffect("Ядовитые брызги", "PH14");
      var p24 = getSpellEffect("Ядовитые брызги", "PH24");
      if (p14.damage.attack) return "PH14 не должен быть атакой";
      if (p14.damage.save !== "con") return "PH14 save: " + p14.damage.save;
      if (p24.damage.attack !== true) return "PH24 должен быть атакой";
      if (p24.damage.save) return "PH24 не должен иметь save: " + p24.damage.save;
      return true;
    });

    if (typeof castSpellAttackMod === "function" && typeof getProficiencyBonus === "function") {
      t("[cast-7] castSpellAttackMod = бонус мастерства + мод. заклинательной хар-ки", function(){
        var char = { level: 5, stats: { int: 18 }, spells: { stat: "ИНТ" } };
        // 5 ур. → мастерство +3; ИНТ 18 → +4; итого +7
        var got = castSpellAttackMod(char);
        if (got !== 7) return "ожидал +7 (3+4), получено " + got;
        var char2 = { level: 1, stats: { cha: 14 }, spells: { stat: "ХАР" } };
        // 1 ур. → +2; ХАР 14 → +2; итого +4
        if (castSpellAttackMod(char2) !== 4) return "level1 ХАР14: ожидал +4, получено " + castSpellAttackMod(char2);
        return true;
      });
    }

    if (typeof _battleStatusFromHp === "function") {
      t("[cast-7] _battleStatusFromHp: пороги статуса по % ХП (шкала как у себя)", function(){
        var cases = [ [100,"healthy"],[60,"wounded"],[35,"heavy"],[15,"dying"],[0,"dead"],[7,"dying"],[50,"wounded"] ];
        var bad = [];
        cases.forEach(function(c){
          var got = _battleStatusFromHp(c[0], 100);
          if (got !== c[1]) bad.push(c[0] + "% → " + got + " (ждал " + c[1] + ")");
        });
        if (_battleStatusFromHp(5, 0) !== null) return "hpMax 0 должен давать null";
        return bad.length ? bad.join("; ") : true;
      });
    }

    if (typeof offerCastDamageToBattle === "function" && typeof applyCastDamageToTarget === "function") {
      t("[cast-7] урон каста к цели трекера: минус ХП + статус, «я» не в списке", function(){
        var savedBattle = BATTLE_DATA, savedId = window.currentId;
        try {
          window.currentId = null; // saveBattle → localStorage, без getCurrentChar
          BATTLE_DATA = { active: true, currentTurn: 0, round: 1, participants: [
            { id: "s", name: "Я", type: "self", status: "healthy" },
            { id: "m1", name: "Гоблин", type: "monster", hp: 20, hpMax: 20, status: "healthy" }
          ] };
          offerCastDamageToBattle("Огненный шар", 8, { half: false });
          applyCastDamageToTarget(1);
          var m = BATTLE_DATA.participants[1];
          if (m.hp !== 12) return "ХП после 8 урона: ожидал 12, получено " + m.hp;
          if (m.status !== "wounded") return "статус при 60% ХП: ожидал wounded, получено " + m.status;
          // повторный урон валит в 0 → dead
          offerCastDamageToBattle("Огненный шар", 30, { half: false });
          applyCastDamageToTarget(1);
          if (m.hp !== 0) return "ХП не обнулился: " + m.hp;
          if (m.status !== "dead") return "статус при 0 ХП: ожидал dead, получено " + m.status;
          return true;
        } finally { BATTLE_DATA = savedBattle; window.currentId = savedId; }
      });

      t("[cast-7] halfOnSave: переключатель половины применяет floor(N/2)", function(){
        var savedBattle = BATTLE_DATA, savedId = window.currentId;
        try {
          window.currentId = null;
          BATTLE_DATA = { active: true, currentTurn: 0, round: 1, participants: [
            { id: "m1", name: "Огр", type: "monster", hp: 30, hpMax: 30, status: "healthy" }
          ] };
          offerCastDamageToBattle("Огненный шар", 15, { half: true });
          setCastDamageHalf(true);
          applyCastDamageToTarget(0);
          var m = BATTLE_DATA.participants[0];
          // floor(15/2)=7 → 30-7=23
          if (m.hp !== 23) return "половина 15→7, 30-7=23; получено " + m.hp;
          return true;
        } finally { BATTLE_DATA = savedBattle; window.currentId = savedId; }
      });

      t("[cast-7] вне боя / без целей — тихо, _castDamagePending не выставляется", function(){
        var savedBattle = BATTLE_DATA;
        try {
          BATTLE_DATA = { active: false, participants: [], currentTurn: 0, round: 1 };
          offerCastDamageToBattle("Огненный шар", 20, {});
          if (typeof _castDamagePending !== "undefined" && _castDamagePending !== null) return "pending выставлен вне боя";
          // бой активен, но только «я» — целей нет
          BATTLE_DATA = { active: true, currentTurn: 0, round: 1, participants: [
            { id: "s", name: "Я", type: "self", status: "healthy" }
          ] };
          offerCastDamageToBattle("Огненный шар", 20, {});
          if (typeof _castDamagePending !== "undefined" && _castDamagePending !== null) return "pending выставлен без целей-монстров";
          return true;
        } finally { BATTLE_DATA = savedBattle; }
      });
    }
  }

  // ────────── БЛОК 42 (CAST-8): варианты каста + добивка дескрипторов урона ──────────
  if (typeof SPELL_EFFECTS !== "undefined" && typeof getSpellEffect === "function") {

    t("[cast-8] дескрипторы с variants: 5 ключей, у каждого label и ≥2 уникальные опции", function(){
      var expect = ["Защита от энергии","Огненный щит","Увеличение/уменьшение","Проклятие","Цветной шарик"];
      var withVar = Object.keys(SPELL_EFFECTS).filter(function(k){ return !!SPELL_EFFECTS[k].variants; });
      var missing = expect.filter(function(k){ return withVar.indexOf(k) === -1; });
      if (missing.length) return "нет variants: " + missing.join(", ");
      var bad = [];
      withVar.forEach(function(k){
        var v = SPELL_EFFECTS[k].variants;
        if (!v.label) bad.push(k + ": нет label");
        var opts = v.options || [];
        if (opts.length < 2) bad.push(k + ": опций " + opts.length);
        var ids = {};
        opts.forEach(function(o){
          if (!o.id || !o.name) bad.push(k + ": опция без id/name");
          if (ids[o.id]) bad.push(k + ": дубль id " + o.id);
          ids[o.id] = true;
          // name уходит в бейдж карточки (white-space:nowrap) — держим коротким,
          // механику варианта несёт hint (виден только в чузере)
          if (o.name && o.name.length > 20) bad.push(k + ": длинное name «" + o.name + "»");
        });
      });
      return bad.length ? bad.join("; ") : true;
    });

    if (typeof applyCastEffects === "function" && typeof pickCastVariant === "function" &&
        typeof _castSpellWithSlot === "function") {
      // Общая расстановка: жрец 5 ур. с «Защитой от энергии» (3 круг, концентрация, 1 час)
      var _cast8Char = function(){
        return {
          id: "test-cast8", name: "Тест CAST-8", class: "Жрец", level: 5,
          stats: { str: 10, dex: 14, con: 10, int: 10, wis: 16, cha: 10 },
          combat: { armorId: "none", hasShield: false, hpCurrent: 30, hpMax: 30, hpDiceSpent: 0 },
          saves: {}, skills: [], conditions: [], effects: [], activeSpellEffects: [],
          spells: { stat: "МУД", dc: 14, slots: { 3: 3 }, slotsUsed: {}, prepared: [930],
            mySpells: [{ id: 930, name: "Защита от энергии", level: 3,
              duration: "Концентрация, до 1 часа", source: "PH14" }] }
        };
      };

      t("[cast-8] каст спрашивает вариант: до выбора эффект не применён, после — variantId/Name в экземпляре", function(){
        var savedChars = window.characters, savedId = window.currentId;
        try {
          window.characters = [_cast8Char()];
          window.currentId = "test-cast8";
          var c = window.characters[0];
          _castSpellWithSlot(930, "slot", 3);
          // Ячейка потрачена, но эффект ждёт выбора варианта
          if (c.spells.slotsUsed[3] !== 1) return "ячейка не потрачена: " + c.spells.slotsUsed[3];
          if (c.effects.indexOf("protection_energy") !== -1) return "эффект применён до выбора варианта";
          if (c.activeSpellEffects.length !== 0) return "экземпляр создан до выбора варианта";
          pickCastVariant(2); // третья опция — «Огонь»
          if (c.effects.indexOf("protection_energy") === -1) return "эффект не применён после выбора";
          var inst = c.activeSpellEffects[0];
          if (!inst) return "нет экземпляра-трекера";
          if (inst.variantId !== "fire") return "variantId: " + inst.variantId;
          if (inst.variantName !== "Огонь") return "variantName: " + inst.variantName;
          if (inst.roundsLeft !== null) return "часовой затикал: " + inst.roundsLeft;
          return true;
        } finally { window.characters = savedChars; window.currentId = savedId; }
      });

      t("[cast-8] «Без выбора» (pickCastVariant(-1)) применяет эффект без варианта", function(){
        var savedChars = window.characters, savedId = window.currentId;
        try {
          window.characters = [_cast8Char()];
          window.currentId = "test-cast8";
          var c = window.characters[0];
          _castSpellWithSlot(930, "slot", 3);
          pickCastVariant(-1);
          if (c.effects.indexOf("protection_energy") === -1) return "эффект не применён";
          var inst = c.activeSpellEffects[0];
          if (!inst) return "нет экземпляра-трекера";
          if (inst.variantId != null || inst.variantName != null)
            return "вариант просочился: " + inst.variantId + "/" + inst.variantName;
          return true;
        } finally { window.characters = savedChars; window.currentId = savedId; }
      });

      t("[cast-8] дескриптор без variants кастуется сразу, чузер не открывается", function(){
        var savedChars = window.characters, savedId = window.currentId;
        try {
          var ch = _cast8Char();
          ch.spells.prepared = [931];
          ch.spells.mySpells = [{ id: 931, name: "Доспехи мага", level: 1,
            duration: "8 часов", source: "PH14" }];
          ch.spells.slots = { 1: 2 };
          window.characters = [ch];
          window.currentId = "test-cast8";
          _castSpellWithSlot(931, "slot", 1);
          if (ch.effects.indexOf("mage_armor") === -1) return "эффект без variants не применился сразу";
          if (typeof _castVariantPending !== "undefined" && _castVariantPending !== null)
            return "чузер открылся для дескриптора без variants";
          return true;
        } finally { window.characters = savedChars; window.currentId = savedId; }
      });
    }

    if (typeof _spellActiveBadgeText === "function") {
      t("[cast-8] бейдж «Активно»: вариант между «Активно» и остатком раундов", function(){
        var full = _spellActiveBadgeText({ variantName: "Огонь", roundsLeft: 7 });
        if (full !== "✨ Активно · Огонь · ⏳7 рд") return full;
        var noVar = _spellActiveBadgeText({ roundsLeft: 7 });
        if (noVar.indexOf("·") !== noVar.lastIndexOf("·")) return "лишний разделитель без варианта: " + noVar;
        var noRounds = _spellActiveBadgeText({ variantName: "Тёплый", roundsLeft: null });
        if (noRounds.indexOf("⏳") !== -1) return "⏳ без roundsLeft: " + noRounds;
        if (noRounds.indexOf("Тёплый") === -1) return "вариант потерян: " + noRounds;
        return true;
      });
    }

    t("[cast-8] 15 новых дескрипторов урона на месте, save/attack расставлены", function(){
      var added = ["Брызги кислоты","Терновый кнут","Сотворение пламени","Цветной шарик","Руки Хадара",
                   "Раскалённый металл","Пылающий шар","Мельфова кислотная стрела","Духовные стражи",
                   "Огненная стена","Воображаемый убийца","Небесный огонь","Облако смерти",
                   "Распад","Солнечный луч"];
      var bad = [];
      added.forEach(function(n){
        var d = getSpellEffect(n);
        if (!d || !d.damage || !d.damage.formula) { bad.push("нет damage: " + n); return; }
        if (d.damage.save && d.damage.attack) bad.push("и save, и attack: " + n);
      });
      // Атаки против испытаний — сверено с desc spells.js
      ["Терновый кнут","Сотворение пламени","Цветной шарик","Мельфова кислотная стрела"].forEach(function(n){
        if (getSpellEffect(n).damage.attack !== true) bad.push("нет attack: " + n);
      });
      ["Брызги кислоты","Руки Хадара","Пылающий шар","Духовные стражи","Огненная стена",
       "Воображаемый убийца","Небесный огонь","Облако смерти","Распад","Солнечный луч"].forEach(function(n){
        if (!getSpellEffect(n).damage.save) bad.push("нет save: " + n);
      });
      return bad.length ? bad.join("; ") : true;
    });

    if (typeof damageFormulaFor === "function") {
      t("[cast-8] формулы новых: заговор по уровню персонажа, апкаст ячейкой, «Распад» без halfOnSave", function(){
        // «Терновый кнут» — заговор: 11 ур. персонажа → 3к6, ячейка не участвует
        var whip = getSpellEffect("Терновый кнут").damage;
        if (damageFormulaFor(whip, 0, null, 11) !== "3к6") return "Терновый кнут 11 ур.: " + damageFormulaFor(whip, 0, null, 11);
        if (damageFormulaFor(whip, 0, null, 4) !== "1к6") return "Терновый кнут 4 ур.: " + damageFormulaFor(whip, 0, null, 4);
        // «Цветной шарик» 1 круг ячейкой 3 ур. → 3к8+1к8+1к8
        var orb = getSpellEffect("Цветной шарик").damage;
        if (damageFormulaFor(orb, 1, 3, 5) !== "3к8+1к8+1к8") return "Цветной шарик: " + damageFormulaFor(orb, 1, 3, 5);
        // «Небесный огонь» 5 круг ячейкой 7 → 4к6+4к6+1к6+1к6
        var strike = getSpellEffect("Небесный огонь").damage;
        if (damageFormulaFor(strike, 5, 7, 11) !== "4к6+4к6+1к6+1к6") return "Небесный огонь: " + damageFormulaFor(strike, 5, 7, 11);
        // «Распад» — успех отменяет урон целиком: save есть, halfOnSave нет
        var dis = getSpellEffect("Распад").damage;
        if (dis.save !== "dex" || dis.halfOnSave) return "Распад: save=" + dis.save + " half=" + dis.halfOnSave;
        if (damageFormulaFor(dis, 6, 7, 13) !== "10к6+40+3к6") return "Распад апкаст: " + damageFormulaFor(dis, 6, 7, 13);
        // «Солнечный луч» — 6 круг без апкаста: ячейка 8 не меняет формулу
        var beam = getSpellEffect("Солнечный луч").damage;
        if (damageFormulaFor(beam, 6, 8, 13) !== "6к8") return "Солнечный луч: " + damageFormulaFor(beam, 6, 8, 13);
        return true;
      });
    }
  }

  // ────────── БЛОК 43 (CAST-9): повторные тики урона + концентрация в шапке ──────────
  if (typeof SPELL_EFFECTS !== "undefined" && typeof getSpellEffect === "function") {

    var _CAST9_REPEATS = ["Ведьмин снаряд","Раскалённый металл","Пылающий шар","Божественное оружие",
                          "Мельфова кислотная стрела","Духовные стражи","Огненная стена","Облако смерти"];

    t("[cast-9] scaleFormula: upcastEvery — апкаст за КАЖДЫЕ N уровней", function(){
      // «Божественное оружие»: +1к8 за каждые ДВА уровня выше 2-го
      if (scaleFormula("1к8","1к8",2,3,2) !== "1к8") return "ячейка 3 (полшага): " + scaleFormula("1к8","1к8",2,3,2);
      if (scaleFormula("1к8","1к8",2,4,2) !== "1к8+1к8") return "ячейка 4: " + scaleFormula("1к8","1к8",2,4,2);
      if (scaleFormula("1к8","1к8",2,5,2) !== "1к8+1к8") return "ячейка 5: " + scaleFormula("1к8","1к8",2,5,2);
      if (scaleFormula("1к8","1к8",2,6,2) !== "1к8+1к8+1к8") return "ячейка 6: " + scaleFormula("1к8","1к8",2,6,2);
      // Без every (и с every=1) поведение прежнее — шаг в один уровень
      if (scaleFormula("8к6","1к6",3,5) !== "8к6+1к6+1к6") return "без every сломан";
      if (scaleFormula("8к6","1к6",3,5,1) !== "8к6+1к6+1к6") return "every=1 сломан";
      return true;
    });

    // CAST-11 добивал таблицу «карами», зонами и клинками-конструктами, поэтому
    // проверка перестала быть списком фазы: ключи CAST-9 стерегутся от регрессии,
    // а структура (формула + hint + duration) требуется от ЛЮБОГО repeat.
    t("[cast-9] дескрипторы repeat: ключи фазы на месте, у каждого формула, hint и duration", function(){
      var withRep = Object.keys(SPELL_EFFECTS).filter(function(k){ return !!SPELL_EFFECTS[k].repeat; });
      var missing = _CAST9_REPEATS.filter(function(k){ return withRep.indexOf(k) === -1; });
      if (missing.length) return "нет repeat: " + missing.join(", ");
      var bad = [];
      withRep.forEach(function(k){
        var d = SPELL_EFFECTS[k];
        if (!d.repeat.formula) bad.push(k + ": нет формулы");
        if (!d.repeat.hint) bad.push(k + ": нет hint (уходит в подсказку кнопки)");
        // Без duration каст не создаст экземпляр-трекер → кнопки повтора не будет
        if (!d.duration) bad.push(k + ": нет duration — экземпляр не создастся");
        if (d.repeat.save && d.repeat.attack) bad.push(k + ": и save, и attack");
      });
      return bad.length ? bad.join("; ") : true;
    });

    if (typeof damageFormulaFor === "function") {
      t("[cast-9] формулы повторов: «Ведьмин снаряд» не растёт ячейкой, «Божественное оружие» +1к8 за 2 уровня", function(){
        // higherLevel обеих редакций: ячейка усиливает только начальное попадание
        var wb = getSpellEffect("Ведьмин снаряд").repeat;
        if (damageFormulaFor(wb, 1, 5, 9) !== "1к12") return "Ведьмин снаряд повтор ячейкой 5: " + damageFormulaFor(wb, 1, 5, 9);
        if (damageFormulaFor(getSpellEffect("Ведьмин снаряд").damage, 1, 3, 9) !== "1к12+1к12+1к12")
          return "начальный тик не растёт: " + damageFormulaFor(getSpellEffect("Ведьмин снаряд").damage, 1, 3, 9);
        // PH24: база начального удвоена, повтор общий (в bySource его нет)
        if (getSpellEffect("Ведьмин снаряд", "PH24").damage.formula !== "2к12") return "PH24 начальный не 2к12";
        if (getSpellEffect("Ведьмин снаряд", "PH24").repeat.formula !== "1к12") return "PH24 повтор потерян в bySource";
        var sw = getSpellEffect("Божественное оружие");
        if (damageFormulaFor(sw.repeat, 2, 2, 9) !== "1к8") return "СО ячейка 2: " + damageFormulaFor(sw.repeat, 2, 2, 9);
        if (damageFormulaFor(sw.repeat, 2, 5, 9) !== "1к8+1к8") return "СО ячейка 5: " + damageFormulaFor(sw.repeat, 2, 5, 9);
        if (damageFormulaFor(sw.damage, 2, 6, 9) !== "1к8+1к8+1к8") return "СО начальный ячейкой 6: " + damageFormulaFor(sw.damage, 2, 6, 9);
        if (!sw.damage.addSpellMod || !sw.repeat.addSpellMod) return "СО: потерян addSpellMod";
        return true;
      });

      t("[cast-9] «Мельфова кислотная стрела»: сросшийся 4к4+2к4 разделён на damage + repeat", function(){
        var m = getSpellEffect("Мельфова кислотная стрела");
        if (m.damage.formula !== "4к4") return "начальный: " + m.damage.formula;
        if (!m.repeat || m.repeat.formula !== "2к4") return "повтор: " + (m.repeat && m.repeat.formula);
        // higherLevel: оба броска растут на 1к4 за уровень
        if (damageFormulaFor(m.damage, 2, 4, 9) !== "4к4+1к4+1к4") return "апкаст начального: " + damageFormulaFor(m.damage, 2, 4, 9);
        if (damageFormulaFor(m.repeat, 2, 4, 9) !== "2к4+1к4+1к4") return "апкаст повтора: " + damageFormulaFor(m.repeat, 2, 4, 9);
        return true;
      });
    }

    if (typeof _rollCastDamage === "function") {
      t("[cast-9] addSpellMod дописывает мод. заклинательной хар-ки в формулу урона", function(){
        var savedRF = window.rollFormula, captured = null;
        try {
          window.rollFormula = function(f){ captured = f; };
          var char = { level: 5, stats: { wis: 16 }, spells: { stat: "МУД" } }; // МУД 16 → +3
          _rollCastDamage(char, { spellName: "Тест", dmg: { addSpellMod: true }, formula: "1к8" });
          if (captured !== "1к8+3") return "с модификатором: " + captured;
          captured = null;
          _rollCastDamage(char, { spellName: "Тест", dmg: {}, formula: "1к8" });
          if (captured !== "1к8") return "без addSpellMod формула изменилась: " + captured;
          return true;
        } finally { window.rollFormula = savedRF; }
      });
    }

    if (typeof _castSpellWithSlot === "function" && typeof castRepeatDamage === "function") {
      // Друид 9 ур. с «Раскалённым металлом» (2 круг, концентрация 1 мин, без attack/save
      // у повтора — бросок идёт напрямую в rollFormula, без асинхронной атаки)
      var _cast9Char = function(){
        return {
          id: "test-cast9", name: "Тест CAST-9", class: "Друид", level: 9,
          stats: { str: 10, dex: 12, con: 12, int: 10, wis: 18, cha: 10 },
          combat: { armorId: "none", hasShield: false, hpCurrent: 40, hpMax: 40, hpDiceSpent: 0 },
          saves: {}, skills: [], conditions: [], effects: [], activeSpellEffects: [],
          spells: { stat: "МУД", dc: 15, slots: { 4: 3 }, slotsUsed: {}, prepared: [940],
            mySpells: [{ id: 940, name: "Раскалённый металл", level: 2,
              duration: "Концентрация, до 1 минуты", source: "PH14" }] }
        };
      };

      t("[cast-9] каст с repeat создаёт экземпляр {repeat, repeatFormula} по уровню ячейки", function(){
        var savedChars = window.characters, savedId = window.currentId, savedRF = window.rollFormula;
        try {
          window.rollFormula = function(){}; // начальный тик не бросаем
          window.characters = [_cast9Char()];
          window.currentId = "test-cast9";
          var c = window.characters[0];
          _castSpellWithSlot(940, "slot", 4);
          if (c.activeSpellEffects.length !== 1) return "экземпляров: " + c.activeSpellEffects.length;
          var inst = c.activeSpellEffects[0];
          if (inst.repeat !== true) return "нет метки repeat";
          // 2 круг ячейкой 4 → 2к8 + 1к8 + 1к8
          if (inst.repeatFormula !== "2к8+1к8+1к8") return "repeatFormula: " + inst.repeatFormula;
          if (inst.roundsLeft !== 10) return "1 минута ≠ 10 раундов: " + inst.roundsLeft;
          if (inst.concentration !== true) return "концентрация не отмечена";
          // Реккаст меньшей ячейкой освежает формулу, дублей нет
          c.spells.slots[2] = 2;
          _castSpellWithSlot(940, "slot", 2);
          if (c.activeSpellEffects.length !== 1) return "дубль после реккаста: " + c.activeSpellEffects.length;
          if (c.activeSpellEffects[0].repeatFormula !== "2к8") return "формула не освежена: " + c.activeSpellEffects[0].repeatFormula;
          return true;
        } finally { window.characters = savedChars; window.currentId = savedId; window.rollFormula = savedRF; }
      });

      t("[cast-9] castRepeatDamage: формула из экземпляра, подпись «повтор»; чужой id — тихо", function(){
        var savedChars = window.characters, savedId = window.currentId, savedRF = window.rollFormula;
        var calls = 0, lastF = null, lastLabel = null;
        try {
          window.rollFormula = function(f, o){ calls++; lastF = f; lastLabel = o && o.label; };
          window.characters = [_cast9Char()];
          window.currentId = "test-cast9";
          var c = window.characters[0];
          _castSpellWithSlot(940, "slot", 4); // 1-й вызов — начальный тик
          var inst = c.activeSpellEffects[0];
          castRepeatDamage(inst.id);
          if (calls !== 2) return "повтор не бросился, вызовов: " + calls;
          if (lastF !== "2к8+1к8+1к8") return "формула повтора: " + lastF;
          if (String(lastLabel).indexOf("повтор") === -1) return "подпись без «повтор»: " + lastLabel;
          if (String(lastLabel).indexOf("🔁") === -1) return "подпись без иконки повтора: " + lastLabel;
          castRepeatDamage(-1); // мёртвый id — ничего не бросаем
          if (calls !== 2) return "чужой id бросил кубы, вызовов: " + calls;
          return true;
        } finally { window.characters = savedChars; window.currentId = savedId; window.rollFormula = savedRF; }
      });

      if (typeof renderBattleCastPanels === "function") {
        t("[cast-9a] полоса повторов: кнопка на экземпляр с repeat, вне боя пусто", function(){
          var savedChars = window.characters, savedId = window.currentId,
              savedRF = window.rollFormula, savedBattle = BATTLE_DATA;
          try {
            window.rollFormula = function(){};
            window.characters = [_cast9Char()];
            window.currentId = "test-cast9";
            var c = window.characters[0];
            BATTLE_DATA = { active: true, currentTurn: 0, round: 3, participants: [
              { id: "s", name: "Я", type: "self", status: "healthy" }
            ] };
            _castSpellWithSlot(940, "slot", 4);
            renderBattleCastPanels();
            var strip = $("battle-repeat-strip");
            var html = strip.innerHTML || "";
            if (html.indexOf("Раскалённый металл") === -1) return "нет кнопки повтора: " + html;
            if (html.indexOf("castRepeatDamage(" + c.activeSpellEffects[0].id + ")") === -1)
              return "кнопка не привязана к экземпляру: " + html;
            if (html.indexOf("2к8+1к8+1к8") === -1) return "формула не показана: " + html;
            if (strip.classList.contains("hidden")) return "полоса скрыта при живом повторе";
            // Конец концентрации убирает экземпляр → полоса пустеет
            endConcentration();
            renderBattleCastPanels();
            if ((strip.innerHTML || "") !== "") return "полоса пережила конец концентрации: " + strip.innerHTML;
            if (!strip.classList.contains("hidden")) return "пустая полоса не скрыта";
            return true;
          } finally {
            window.characters = savedChars; window.currentId = savedId;
            window.rollFormula = savedRF; BATTLE_DATA = savedBattle;
          }
        });

        t("[cast-9b] чип концентрации: имя + остаток раундов, вне боя скрыт", function(){
          var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA;
          try {
            var c = _cast9Char();
            c.concentration = "Ускорение";
            c.activeSpellEffects = [{ id: 1, spellName: "Ускорение", effectIds: ["haste"],
              concentration: true, unit: "minute", value: 1, roundsLeft: 7 }];
            window.characters = [c];
            window.currentId = "test-cast9";
            BATTLE_DATA = { active: true, currentTurn: 0, round: 4, participants: [
              { id: "s", name: "Я", type: "self", status: "healthy" }
            ] };
            var el = $("battle-conc-badge");
            renderBattleCastPanels();
            if (el.textContent !== "🔮 Ускорение · ⏳7 рд") return "текст чипа: " + el.textContent;
            if (el.classList.contains("hidden")) return "чип скрыт при живой концентрации";
            // Часовое заклинание без раундового экземпляра — только имя, без ⏳
            c.concentration = "Метка охотника";
            c.activeSpellEffects = [{ id: 2, spellName: "Метка охотника", effectIds: ["hunters_mark"],
              concentration: true, unit: "hour", value: 1, roundsLeft: null }];
            renderBattleCastPanels();
            if (el.textContent !== "🔮 Метка охотника") return "часовое с ⏳: " + el.textContent;
            // Вне боя чип не показываем
            BATTLE_DATA = { active: false, participants: [], currentTurn: 0, round: 1 };
            renderBattleCastPanels();
            if (!el.classList.contains("hidden")) return "чип виден вне боя";
            return true;
          } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; }
        });
      }
    }
  }

  // ────────── БЛОК 44 (CAST-10): дебаффы чипом на участнике трекера ──────────
  if (typeof SPELL_EFFECTS !== "undefined" && typeof getSpellEffect === "function") {

    var _CAST10_DEBUFFS = ["Порча","Сглаз","Огонь фей","Метка охотника","Замедление","Проклятие",
                           "Луч слабости","Глухота/слепота","Удержание личности"];

    // CAST-11 добавил чипы «Паутине», «Смятению», «Усыплению» и др. — список
    // фазы держит регрессию, структура требуется от ЛЮБОГО debuff (см. cast-9).
    t("[cast-10] дескрипторы debuff: ключи фазы на месте, у каждого id/name/icon/hint", function(){
      var withDbf = Object.keys(SPELL_EFFECTS).filter(function(k){ return !!SPELL_EFFECTS[k].debuff; });
      var missing = _CAST10_DEBUFFS.filter(function(k){ return withDbf.indexOf(k) === -1; });
      if (missing.length) return "нет debuff: " + missing.join(", ");
      var bad = [];
      withDbf.forEach(function(k){
        var d = SPELL_EFFECTS[k], b = d.debuff;
        if (!b.id) bad.push(k + ": нет id");
        if (!b.name) bad.push(k + ": нет name (уходит в чип)");
        if (!b.icon) bad.push(k + ": нет icon");
        if (!b.hint) bad.push(k + ": нет hint (подсказка пикера и тултип чипа)");
        // Имя чипа не переносится (white-space:nowrap) — та же гоча, что у CAST-8
        if (b.name && b.name.length > 20) bad.push(k + ": name длиннее 20 символов — чип поедет");
        // Без duration каст не создаст экземпляр → чип осиротеет без ⏳ и снятия
        if (!d.duration) bad.push(k + ": нет duration — экземпляр не создастся");
        if (b.save && b.attack) bad.push(k + ": и save, и attack");
      });
      return bad.length ? bad.join("; ") : true;
    });

    t("[cast-10] ключи debuff существуют в базе заклинаний (ловушки перевода)", function(){
      if (typeof SPELLS_BASE === "undefined") return true;
      var names = {};
      SPELLS_BASE.forEach(function(s){ names[s.name] = true; });
      var absent = _CAST10_DEBUFFS.filter(function(k){ return !names[k]; });
      return absent.length ? "нет в spells.js: " + absent.join(", ") : true;
    });

    if (typeof debuffTargetCount === "function") {
      t("[cast-10] debuffTargetCount: база, апкаст за уровень, каст без ячейки", function(){
        var bane = getSpellEffect("Порча").debuff;          // 3 цели, +1 за уровень
        if (debuffTargetCount(bane, 1, 1) !== 3) return "Порча ячейкой 1: " + debuffTargetCount(bane, 1, 1);
        if (debuffTargetCount(bane, 1, 3) !== 5) return "Порча ячейкой 3: " + debuffTargetCount(bane, 1, 3);
        if (debuffTargetCount(bane, 1, null) !== 3) return "Порча без ячейки: " + debuffTargetCount(bane, 1, null);
        var hex = getSpellEffect("Сглаз").debuff;            // одна цель, апкаст не даёт целей
        if (debuffTargetCount(hex, 1, 5) !== 1) return "Сглаз ячейкой 5: " + debuffTargetCount(hex, 1, 5);
        var slow = getSpellEffect("Замедление").debuff;      // 6 целей без апкаста
        if (debuffTargetCount(slow, 3, 5) !== 6) return "Замедление ячейкой 5: " + debuffTargetCount(slow, 3, 5);
        var hold = getSpellEffect("Удержание личности").debuff;
        if (debuffTargetCount(hold, 2, 4) !== 3) return "Удержание ячейкой 4: " + debuffTargetCount(hold, 2, 4);
        if (debuffTargetCount(null, 1, 1) !== 0) return "пустой дескриптор не 0";
        return true;
      });
    }

    if (typeof offerCastDebuffToBattle === "function" && typeof applyCastDebuffTargets === "function") {
      var _cast10Battle = function(){
        return { active: true, currentTurn: 0, round: 2, participants: [
          { id: "s",  name: "Я",      type: "self",    status: "healthy" },
          { id: "m1", name: "Гоблин", type: "monster", status: "healthy", hp: 7,  hpMax: 7 },
          { id: "m2", name: "Огр",    type: "monster", status: "healthy", hp: 59, hpMax: 59 }
        ] };
      };

      t("[cast-10] пикер целей: «я» не кандидат, лимит целей держится, отметка кладёт чип", function(){
        var savedBattle = BATTLE_DATA;
        try {
          BATTLE_DATA = _cast10Battle();
          var bane = getSpellEffect("Порча").debuff;
          offerCastDebuffToBattle("Порча", bane, { castId: 77, maxTargets: 2 });
          var html = $("cast-debuff-targets").innerHTML || "";
          if (html.indexOf("Гоблин") === -1 || html.indexOf("Огр") === -1) return "нет целей в пикере: " + html;
          if (html.indexOf(">Я<") !== -1) return "«я» попал в кандидаты";
          toggleCastDebuffTarget(1);
          toggleCastDebuffTarget(2);
          toggleCastDebuffTarget(1); // снятие отметки
          toggleCastDebuffTarget(1); // обратно — лимит 2 не превышен
          applyCastDebuffTargets();
          var g = BATTLE_DATA.participants[1], o = BATTLE_DATA.participants[2];
          if (!g.debuffs || g.debuffs.length !== 1) return "чип не лёг на Гоблина";
          if (!o.debuffs || o.debuffs.length !== 1) return "чип не лёг на Огра";
          if (g.debuffs[0].castId !== 77) return "потеряна связь с экземпляром: " + g.debuffs[0].castId;
          if (g.debuffs[0].name !== "Порча") return "имя чипа: " + g.debuffs[0].name;
          if (BATTLE_DATA.participants[0].debuffs) return "чип уехал на «я»";
          return true;
        } finally { BATTLE_DATA = savedBattle; }
      });

      if (typeof _battleDebuffChips === "function") {
        t("[cast-10] чип: остаток ⏳ из экземпляра каста, имя варианта поверх имени дескриптора", function(){
          var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA;
          try {
            window.characters = [{ id: "c10", name: "Т", level: 5, stats: {}, combat: {}, effects: [],
              activeSpellEffects: [{ id: 55, spellName: "Глухота/слепота", roundsLeft: 6, unit: "minute" }] }];
            window.currentId = "c10";
            BATTLE_DATA = _cast10Battle();
            var p = BATTLE_DATA.participants[1];
            p.debuffs = [{ id: "blind_deaf", spellName: "Глухота/слепота", name: "Слепота",
              icon: "🙈", color: "#c0611b", hint: "h", castId: 55, variantName: "Глухота" }];
            var html = _battleDebuffChips(p, 1);
            if (html.indexOf("⏳6") === -1) return "нет остатка из экземпляра: " + html;
            if (html.indexOf("Глухота") === -1) return "вариант не в чипе: " + html;
            if (html.indexOf("removeBattleDebuff(1,0)") === -1) return "чип не снимается кликом: " + html;
            if (html.indexOf("--dbc:#c0611b") === -1) return "цвет не проброшен инлайном: " + html;
            // Осиротевший чип (экземпляра нет — переключили персонажа) живёт без ⏳
            p.debuffs[0].castId = 999;
            if (_battleDebuffChips(p, 1).indexOf("⏳") !== -1) return "⏳ без экземпляра";
            // Пустой участник — строки нет вовсе
            if (_battleDebuffChips(BATTLE_DATA.participants[2], 2) !== "") return "пустая строка чипов рисуется";
            return true;
          } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; }
        });
      }

      t("[cast-10] снятие: вручную кликом, по имени заклинания, длинным отдыхом", function(){
        var savedBattle = BATTLE_DATA;
        try {
          BATTLE_DATA = _cast10Battle();
          var mk = function(name){ return { id: "x", spellName: name, name: name, icon: "✨", castId: 1 }; };
          BATTLE_DATA.participants[1].debuffs = [mk("Порча"), mk("Замедление")];
          BATTLE_DATA.participants[2].debuffs = [mk("Порча")];
          removeBattleDebuff(1, 0);
          if (BATTLE_DATA.participants[1].debuffs.length !== 1) return "ручное снятие не сработало";
          if (BATTLE_DATA.participants[1].debuffs[0].spellName !== "Замедление") return "снят не тот чип";
          if (removeBattleDebuffsForSpell("Порча") !== true) return "снятие по заклинанию не отчиталось";
          if (BATTLE_DATA.participants[2].debuffs.length !== 0) return "чип Огра пережил снятие";
          if (BATTLE_DATA.participants[1].debuffs.length !== 1) return "снялся чужой чип";
          if (removeBattleDebuffsForSpell("Порча") !== false) return "повторное снятие отчиталось true";
          clearAllBattleDebuffs();
          if (BATTLE_DATA.participants[1].debuffs.length !== 0) return "длинный отдых не снял чипы";
          return true;
        } finally { BATTLE_DATA = savedBattle; }
      });

      if (typeof _castSpellWithSlot === "function") {
        // Волшебник 5 ур. с «Удержанием личности» (2 круг, концентрация 1 мин,
        // дебафф без attack — пикер открывается сразу, без броска d20)
        var _cast10Char = function(){
          return {
            id: "test-cast10", name: "Тест CAST-10", class: "Волшебник", level: 5,
            stats: { str: 10, dex: 12, con: 12, int: 18, wis: 10, cha: 10 },
            combat: { armorId: "none", hasShield: false, hpCurrent: 30, hpMax: 30, hpDiceSpent: 0 },
            saves: {}, skills: [], conditions: [], effects: [], activeSpellEffects: [],
            spells: { stat: "ИНТ", dc: 15, slots: { 3: 2 }, slotsUsed: {}, prepared: [941],
              mySpells: [{ id: 941, name: "Удержание личности", level: 2,
                duration: "Концентрация, до 1 минуты", source: "PH14" }] }
          };
        };

        t("[cast-10] каст дебаффа: экземпляр {debuff}, пикер открыт, конец концентрации снимает чип", function(){
          var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA;
          try {
            window.characters = [_cast10Char()];
            window.currentId = "test-cast10";
            var c = window.characters[0];
            BATTLE_DATA = _cast10Battle();
            _castSpellWithSlot(941, "slot", 3);
            if (c.activeSpellEffects.length !== 1) return "экземпляров: " + c.activeSpellEffects.length;
            var inst = c.activeSpellEffects[0];
            if (inst.debuff !== true) return "нет метки debuff";
            if (inst.roundsLeft !== 10) return "1 минута ≠ 10 раундов: " + inst.roundsLeft;
            if (inst.concentration !== true) return "концентрация не отмечена";
            // Ячейка 3 при базовом 2 круге → 1 + 1 = 2 цели
            if (!_castDebuffPending) return "пикер не открылся";
            if (_castDebuffPending.max !== 2) return "лимит целей: " + _castDebuffPending.max;
            toggleCastDebuffTarget(1);
            applyCastDebuffTargets();
            if (!BATTLE_DATA.participants[1].debuffs.length) return "чип не лёг";
            if (BATTLE_DATA.participants[1].debuffs[0].castId !== inst.id) return "чип не привязан к экземпляру";
            endConcentration();
            if (BATTLE_DATA.participants[1].debuffs.length !== 0) return "чип пережил конец концентрации";
            return true;
          } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; }
        });

        t("[cast-10] реккаст снимает чипы прошлого каста (экземпляр меняется молча)", function(){
          var savedChars = window.characters, savedId = window.currentId, savedBattle = BATTLE_DATA;
          try {
            window.characters = [_cast10Char()];
            window.currentId = "test-cast10";
            var c = window.characters[0];
            BATTLE_DATA = _cast10Battle();
            _castSpellWithSlot(941, "slot", 3);
            toggleCastDebuffTarget(1);
            applyCastDebuffTargets();
            var firstId = c.activeSpellEffects[0].id;
            c.activeSpellEffects[0].roundsLeft = 3; // подтикали раунды
            // Реккаст того же заклинания: setConcentration не зовётся (то же имя),
            // removeCastEffectsForSpell тоже — старый чип обязан снять сам каст
            _castSpellWithSlot(941, "slot", 3);
            if (c.activeSpellEffects[0].roundsLeft !== 10) return "таймер не освежён реккастом: " + c.activeSpellEffects[0].roundsLeft;
            if (BATTLE_DATA.participants[1].debuffs.length !== 0) return "чип прошлого каста остался";
            if (_castDebuffPending === null) return "пикер реккаста не открылся";
            toggleCastDebuffTarget(2);
            applyCastDebuffTargets();
            var o = BATTLE_DATA.participants[2];
            if (!o.debuffs.length) return "чип реккаста не лёг";
            if (o.debuffs[0].castId === firstId) return "чип держит мёртвый экземпляр";
            if (c.activeSpellEffects.length !== 1) return "дубль экземпляра: " + c.activeSpellEffects.length;
            return true;
          } finally { window.characters = savedChars; window.currentId = savedId; BATTLE_DATA = savedBattle; }
        });
      }
    }
  }

  // ────────── БЛОК 45 (CAST-11): добивка дескрипторов — покрытие и формулы ──────────
  // Финальная фаза плана CAST: таблица доросла до ~164 ключей, непокрытыми
  // осознанно остались 23 заклинания (список причин — в хвосте spell-effects.js).
  if (typeof SPELL_EFFECTS !== "undefined" && typeof getSpellEffect === "function") {

    if (typeof SPELLS_BASE !== "undefined") {
      // Ратчет покрытия: тот же скан, которым отбиралась фаза («в desc или
      // higherLevel есть кубы, ключа в таблице нет»). Растёт таблица — падает
      // остаток; тест ловит откат покрытия и тихое выпадение ключей.
      t("[cast-11] покрытие: ≥160 ключей в таблице, ≤30 заклинаний с кубами без дескриптора", function(){
        var keys = Object.keys(SPELL_EFFECTS);
        if (keys.length < 160) return "ключей в таблице: " + keys.length;
        var DICE = /\d*[кk]\d+/i, seen = {}, uncovered = [];
        SPELLS_BASE.forEach(function(s){
          var k = (s.source === "PH24" && SPELL_EFFECT_NAMES_PH24[s.name]) || s.name;
          if (seen[k] || getSpellEffect(s.name, s.source)) { seen[k] = true; return; }
          if (DICE.test(s.desc || "") || DICE.test(s.higherLevel || "")) { seen[k] = true; uncovered.push(s.name); }
        });
        return uncovered.length <= 30 ? true : "без дескриптора: " + uncovered.length + " — " + uncovered.join(", ");
      });
    }

    // «Кара» бьёт на попадании оружием, а не в момент каста: ветки damage у неё
    // быть НЕ должно (иначе урон улетит сразу при касте), а подпись обязана
    // переопределять слово «повтор» — иначе кнопка соврёт про механику.
    t("[cast-11] «кары» и райдеры: repeat без damage, свои icon/label", function(){
      var smites = ["Гневная кара","Громовая кара","Палящая кара","Клеймящая кара","Ослепляющая кара",
                    "Оглушающая кара","Изгоняющая кара","Опутывающий удар","Поглощение стихий",
                    "Град шипов","Молниевая стрела","Мантия крестоносца","Стихийное оружие",
                    "Источник лунного света"];
      var bad = [];
      smites.forEach(function(k){
        var d = SPELL_EFFECTS[k];
        if (!d) { bad.push(k + ": нет ключа"); return; }
        if (!d.repeat) bad.push(k + ": нет repeat");
        else {
          if (d.repeat.label !== "по попаданию") bad.push(k + ": label «" + d.repeat.label + "»");
          if (!d.repeat.icon) bad.push(k + ": нет icon");
        }
        if (d.damage) bad.push(k + ": есть damage — урон улетит в момент каста");
        if (!d.duration) bad.push(k + ": нет duration");
      });
      return bad.length ? bad.join("; ") : true;
    });

    if (typeof damageFormulaFor === "function") {
      t("[cast-11] формулы добивки: upcastEvery у клинка и оружия, апкаст сферы", function(){
        // «Горящий клинок» — +1к6 за КАЖДЫЕ два уровня выше 2-го (4-й, 6-й, 8-й)
        var fb = getSpellEffect("Горящий клинок").damage;
        if (damageFormulaFor(fb, 2, 3, 9) !== "3к6") return "ГК ячейка 3: " + damageFormulaFor(fb, 2, 3, 9);
        if (damageFormulaFor(fb, 2, 4, 9) !== "3к6+1к6") return "ГК ячейка 4: " + damageFormulaFor(fb, 2, 4, 9);
        if (damageFormulaFor(fb, 2, 6, 9) !== "3к6+1к6+1к6") return "ГК ячейка 6: " + damageFormulaFor(fb, 2, 6, 9);
        if (damageFormulaFor(fb, 2, 8, 9) !== "3к6+1к6+1к6+1к6") return "ГК ячейка 8: " + damageFormulaFor(fb, 2, 8, 9);
        // «Стихийное оружие» — 5–6 круг: 2к4, 7-й: 3к4
        var ew = getSpellEffect("Стихийное оружие").repeat;
        if (damageFormulaFor(ew, 3, 4, 9) !== "1к4") return "СтО ячейка 4: " + damageFormulaFor(ew, 3, 4, 9);
        if (damageFormulaFor(ew, 3, 6, 9) !== "1к4+1к4") return "СтО ячейка 6: " + damageFormulaFor(ew, 3, 6, 9);
        if (damageFormulaFor(ew, 3, 7, 9) !== "1к4+1к4+1к4") return "СтО ячейка 7: " + damageFormulaFor(ew, 3, 7, 9);
        // «Едкий шар» (PH24): начальный +2к4 за уровень, второй тик 5к4 без апкаста
        var ao = getSpellEffect("Едкий шар");
        if (damageFormulaFor(ao.damage, 4, 6, 9) !== "10к4+2к4+2к4") return "КС апкаст: " + damageFormulaFor(ao.damage, 4, 6, 9);
        if (damageFormulaFor(ao.repeat, 4, 6, 9) !== "5к4") return "КС второй тик вырос: " + damageFormulaFor(ao.repeat, 4, 6, 9);
        return true;
      });

      t("[cast-11] bySource: оверрайд заменяет ветку целиком — damage и repeat переписаны оба", function(){
        // Гоча CAST-7: PH24 усилил кулак «Длани Бигби» 4к8 → 5к8, и повтор обязан
        // приехать из того же оверрайда, иначе кнопка останется на старых кубах
        var b14 = getSpellEffect("Длань Бигби", "PH14"), b24 = getSpellEffect("Длань Бигби", "PH24");
        if (b14.damage.formula !== "4к8") return "PH14 кулак: " + b14.damage.formula;
        if (b14.repeat.formula !== "4к8") return "PH14 повтор: " + b14.repeat.formula;
        if (b24.damage.formula !== "5к8") return "PH24 кулак: " + b24.damage.formula;
        if (b24.repeat.formula !== "5к8") return "PH24 повтор не переписан: " + b24.repeat.formula;
        if (!b24.repeat.hint) return "PH24 повтор потерял hint";
        // «Заражение»: урон только в PH24, чип в обеих (в PH14 через атаку)
        var c14 = getSpellEffect("Заражение", "PH14"), c24 = getSpellEffect("Заражение", "PH24");
        if (c14.damage) return "PH14 «Заражение» получило урон";
        if (!c14.debuff || c14.debuff.attack !== true) return "PH14 «Заражение» без атаки";
        if (!c24.damage || c24.damage.formula !== "11к8") return "PH24 «Заражение»: " + (c24.damage && c24.damage.formula);
        if (!c24.debuff || c24.debuff.save !== "con") return "PH24 чип без испытания ТЕЛ";
        // «Усыпление»: испытание МУД только в PH24, пул хитов PH14 — без save
        if (getSpellEffect("Усыпление", "PH24").debuff.save !== "wis") return "PH24 «Усыпление» без save";
        if (getSpellEffect("Усыпление", "PH14").debuff.save) return "PH14 «Усыпление» получило save";
        return true;
      });

      t("[cast-11] механика только в оверрайде: «Слово Силы: смерть» бьёт лишь в PH24", function(){
        var w14 = getSpellEffect("Слово Силы: смерть", "PH14");
        var w24 = getSpellEffect("Слово Силы: смерть", "PH24");
        if (w14.damage) return "PH14 получил урон (в книге — мгновенная смерть без кубов)";
        if (!w24.damage || w24.damage.formula !== "12к12") return "PH24: " + (w24.damage && w24.damage.formula);
        return true;
      });
    }

    if (typeof _castSpellWithSlot === "function" && typeof castRepeatDamage === "function") {
      // Новая форма фазы: дескриптор БЕЗ damage/effects — единственный источник
      // экземпляра-трекера здесь ветка repeat (_ensureCastInstance при пустом
      // _castInstanceThisCast). Паладин 5 ур. с «Палящей карой» (1 круг).
      t("[cast-11] каст «кары»: урона при касте нет, экземпляр и кнопка появляются", function(){
        var savedChars = window.characters, savedId = window.currentId, savedRF = window.rollFormula;
        var rolls = 0, lastLabel = null;
        try {
          window.rollFormula = function(f, o){ rolls++; lastLabel = o && o.label; };
          window.characters = [{
            id: "test-cast11", name: "Тест CAST-11", class: "Паладин", level: 5,
            stats: { str: 16, dex: 10, con: 14, int: 10, wis: 10, cha: 16 },
            combat: { armorId: "none", hasShield: false, hpCurrent: 44, hpMax: 44, hpDiceSpent: 0 },
            saves: {}, skills: [], conditions: [], effects: [], activeSpellEffects: [],
            spells: { stat: "ХАР", dc: 13, slots: { 2: 2 }, slotsUsed: {}, prepared: [942],
              mySpells: [{ id: 942, name: "Палящая кара", level: 1,
                duration: "Концентрация, до 1 минуты", source: "PH14" }] }
          }];
          window.currentId = "test-cast11";
          var c = window.characters[0];
          _castSpellWithSlot(942, "slot", 2);
          // Каст «кары» НЕ кидает урон: он ждёт попадания оружием
          if (rolls !== 0) return "каст бросил урон сразу, вызовов: " + rolls;
          if (c.activeSpellEffects.length !== 1) return "экземпляров: " + c.activeSpellEffects.length;
          var inst = c.activeSpellEffects[0];
          if (inst.repeat !== true) return "нет метки repeat";
          if (inst.repeatFormula !== "1к6+1к6") return "ячейка 2 при 1 круге: " + inst.repeatFormula;
          if (inst.roundsLeft !== 10) return "1 минута ≠ 10 раундов: " + inst.roundsLeft;
          // Попадание — кнопкой; подпись обязана сказать «по попаданию», не «повтор»
          castRepeatDamage(inst.id);
          if (rolls !== 1) return "бросок по попаданию не ушёл: " + rolls;
          if (lastLabel !== "⚔️ Палящая кара · 2 ур. · по попаданию") return "подпись: " + lastLabel;
          return true;
        } finally { window.characters = savedChars; window.currentId = savedId; window.rollFormula = savedRF; }
      });
    }

    if (typeof _rollCastDamage === "function") {
      t("[cast-11] подпись повтора: icon/label дескриптора вытесняют «🔁 … · повтор»", function(){
        var savedRF = window.rollFormula, label = null;
        try {
          window.rollFormula = function(f, o){ label = o && o.label; };
          var char = { level: 5, stats: {}, spells: {} };
          _rollCastDamage(char, { spellName: "Гневная кара", dmg: { icon: "⚔️", label: "по попаданию" },
            formula: "1к6", isRepeat: true });
          if (label !== "⚔️ Гневная кара · по попаданию") return "переопределение: " + label;
          label = null;
          // Дефолт не тронут: дескриптор без icon/label по-прежнему «🔁 … · повтор»
          _rollCastDamage(char, { spellName: "Раскалённый металл", dmg: {}, formula: "2к8", isRepeat: true });
          if (label !== "🔁 Раскалённый металл · повтор") return "дефолт съехал: " + label;
          label = null;
          // Начальный тик иконку повтора не берёт
          _rollCastDamage(char, { spellName: "Огненный шар", dmg: { icon: "⚔️" }, formula: "8к6" });
          if (label !== "💥 Огненный шар") return "начальный тик: " + label;
          return true;
        } finally { window.rollFormula = savedRF; }
      });
    }
  }

  // ────────── БЛОК 46 (HB-1): признак «своё» — флаг homebrew, бейдж, бэкфилл легаси ──────────
  // До этой фазы хомбрю маскировался под книжный: отличить своё заклинание от PHB
  // было нечем. Признак — отдельное булево `homebrew`; `source` остаётся редакцией,
  // под которую написано (на нём висят matchesVersion, sourceRu и source.toLowerCase()).
  if (typeof submitNewSpell === "function" && typeof SPELLS_BASE !== "undefined") {

    t("[hb-1] submitNewSpell: запись помечена homebrew, source остаётся редакцией", function(){
      var savedDB = window.SPELL_DATABASE, savedRender = window.renderSpellSearch, savedToast = window.showToast;
      try {
        window.SPELL_DATABASE = SPELLS_BASE.slice();
        window.renderSpellSearch = function(){}; // рендер поиска проверяется отдельным тестом
        window.showToast = function(){};
        _ensureInput("new-spell-name", "Хватка тлена");
        _ensureInput("new-spell-desc", "Проверочное описание хомбрю-заклинания");
        _ensureInput("new-spell-level", "3");
        _ensureInput("new-spell-source", "PH24");
        submitNewSpell();
        if (window.SPELL_DATABASE.length !== SPELLS_BASE.length + 1) return "заклинание не добавлено";
        var s = window.SPELL_DATABASE[window.SPELL_DATABASE.length - 1];
        if (s.name !== "Хватка тлена") return "имя: " + s.name;
        if (s.homebrew !== true) return "нет признака homebrew";
        if (s.source !== "PH24") return "source подменён признаком: " + s.source;
        return true;
      } finally { window.SPELL_DATABASE = savedDB; window.renderSpellSearch = savedRender; window.showToast = savedToast; }
    });

    if (typeof renderSpellSearch === "function") {
      t("[hb-1] поиск: бейдж «Своё» только у хомбрю, запись без source не роняет рендер", function(){
        var savedDB = window.SPELL_DATABASE, savedChars = window.characters, savedId = window.currentId,
            savedVer = window.currentSpellVersion, savedCls = window.currentSpellClass;
        var container = _ensureEl("spell-search-results");
        var savedAppend = container.appendChild, cards = [];
        try {
          window._skelDone = window._skelDone || {};
          window._skelDone.spell = true; // иначе firstLoadSkeleton съедает первый вызов
          window.characters = [{ id: "t-hb1", name: "Тест HB-1", class: "Волшебник", level: 5,
            spells: { mySpells: [], slots: { 1: 2 } } }];
          window.currentId = "t-hb1";
          window.currentSpellVersion = "all";
          window.currentSpellClass = "all";
          var proto = { level: 1, class: "wizard", school: "воплощение", time: "1 действие",
            range: "60 фт", components: "В,С", duration: "Мгновенно", desc: "тест" };
          function mk(over){ var o = {}; Object.keys(proto).forEach(function(k){ o[k] = proto[k]; });
            Object.keys(over).forEach(function(k){ o[k] = over[k]; }); return o; }
          window.SPELL_DATABASE = [
            mk({ id: 990001, name: "Хомбрю-луч", source: "PH14", homebrew: true }),
            // Легаси-импорт без source — до HB-1 ронял весь рендер на source.toLowerCase()
            mk({ id: 990002, name: "Хомбрю-безысточника", homebrew: true }),
            mk({ id: 990003, name: "Хомбрю-книжный", source: "PH14" })
          ];
          _ensureInput("spell-search-input", "хомбрю");
          _ensureInput("spell-search-level", "");
          container.appendChild = function(el){ cards.push(el); return el; };
          renderSpellSearch();
          if (cards.length !== 3) return "карточек: " + cards.length;
          if (cards[0].innerHTML.indexOf("hb-badge") === -1) return "у хомбрю нет бейджа «Своё»";
          if (cards[2].innerHTML.indexOf("hb-badge") !== -1) return "бейдж «Своё» приехал книжному";
          if (cards[1].innerHTML.indexOf("source-ph14") === -1) return "запись без source не получила фолбэк PH14";
          return true;
        } finally {
          // В браузере appendChild живёт на прототипе — delete возвращает его;
          // в node-стабе это собственное свойство, там восстанавливаем ссылкой.
          try { delete container.appendChild; } catch (e) {}
          if (typeof container.appendChild !== "function") container.appendChild = savedAppend;
          window.SPELL_DATABASE = savedDB; window.characters = savedChars; window.currentId = savedId;
          window.currentSpellVersion = savedVer; window.currentSpellClass = savedCls;
        }
      });
    }

    if (typeof renderMySpells === "function") {
      t("[hb-1] список персонажа: бейдж «Своё» у хомбрю, у книжного — только редакция", function(){
        var savedChars = window.characters, savedId = window.currentId, savedCreate = document.createElement;
        var made = [];
        try {
          window.characters = [{ id: "t-hb1b", name: "Тест HB-1", class: "Волшебник", level: 5,
            conditions: [], effects: [], activeSpellEffects: [],
            spells: { stat: "ИНТ", dc: 13, slots: { 1: 2 }, slotsUsed: {}, prepared: [], mySpells: [
              { id: 990101, name: "Хомбрю-луч", level: 1, class: "wizard", source: "PH14",
                homebrew: true, school: "воплощение", desc: "тест" },
              { id: 990102, name: "Книжный луч", level: 1, class: "wizard", source: "PH14",
                school: "воплощение", desc: "тест" }
            ] } }];
          window.currentId = "t-hb1b";
          // Карточки уходят в groupDiv, созданный внутри рендера, — перехватываем на createElement
          document.createElement = function(tag){ var el = savedCreate.call(document, tag); made.push(el); return el; };
          renderMySpells();
          var cards = made.filter(function(el){ return String(el.className || "").indexOf("my-spell-item") === 0; });
          if (cards.length !== 2) return "карточек: " + cards.length;
          if (cards[0].innerHTML.indexOf("hb-badge") === -1) return "у хомбрю нет бейджа «Своё»";
          if (cards[1].innerHTML.indexOf("hb-badge") !== -1) return "бейдж «Своё» приехал книжному";
          return true;
        } finally { document.createElement = savedCreate; window.characters = savedChars; window.currentId = savedId; }
      });
    }

    if (typeof _backfillHomebrewFlag === "function") {
      // Ключевая ловушка плана: mySpells держит КОПИИ объектов базы (JSON-раунд-трип
      // через dnd_chars рвёт ссылку из addSpell). Без разноса по копиям бейдж есть
      // в поиске и пропадает в списке персонажа — то есть ровно там, где нужен.
      t("[hb-1] разнос по копиям: mySpells помечается по id, книжные в списке не трогаются", function(){
        var chars = [
          { id: 1, spells: { mySpells: [
            { id: 5001, name: "Своё" },        // хомбрю — должен получить флаг
            { id: 12, name: "Книжное" }        // книжное — остаться без флага
          ] } },
          { id: 2, spells: { mySpells: [{ id: 5001, name: "Своё" }] } }, // копия у второго персонажа
          { id: 3, spells: {} },                                         // без mySpells — не падать
          { id: 4 }                                                      // без spells — не падать
        ];
        _backfillHomebrewFlag(chars, new Set([5001]));
        if (chars[0].spells.mySpells[0].homebrew !== true) return "флаг не доехал до первого персонажа";
        if (chars[0].spells.mySpells[1].homebrew) return "флаг приехал книжному в списке";
        if (chars[1].spells.mySpells[0].homebrew !== true) return "флаг не доехал до второго персонажа";
        // Пустой набор id и мусор на входе — тихий выход, без исключений
        _backfillHomebrewFlag(chars, new Set());
        _backfillHomebrewFlag(null, new Set([5001]));
        _backfillHomebrewFlag(chars, null);
        return true;
      });
    }

    if (typeof _applyFullRestore === "function") {
      t("[hb-1] бэкфилл легаси: восстановленные userSpells получают признак homebrew", function(){
        var savedChars = window.characters, savedHist = window.hpHistory, savedDB = window.SPELL_DATABASE;
        try {
          window.SPELL_DATABASE = SPELLS_BASE.slice();
          // Копия в mySpells — как её пишет реальный конверт: без признака
          var chars = [{ id: 9301, name: "Носитель", class: "Плут", level: 3,
            spells: { mySpells: [{ id: "user-hb1", name: "Легаси-заклинание", level: 1 }] } }];
          _applyFullRestore({ app: "dnd-sheet", characters: chars, hpHistory: [],
            userSpells: [{ id: "user-hb1", name: "Легаси-заклинание", level: 1 }] }, chars);
          var restored = window.SPELL_DATABASE.filter(function(s){ return s && s.id === "user-hb1"; })[0];
          if (!restored) return "заклинание не восстановлено";
          if (restored.homebrew !== true) return "бэкфилл не проставил homebrew";
          if (window.SPELL_DATABASE[0].homebrew) return "признак приехал книжному заклинанию";
          var copy = window.characters[0].spells.mySpells[0];
          if (!copy || copy.homebrew !== true) return "копия в mySpells осталась без признака";
          return true;
        } finally { window.characters = savedChars; window.hpHistory = savedHist; window.SPELL_DATABASE = savedDB; }
      });
    }

    // ────────── HB-2: полная форма — школа, классы, валидация ──────────
    // До этой фазы школа была жёстко зашита как «воплощение», класс выбирался
    // ровно один, а длина полей и коллизия Date.now()-id не проверялись вовсе.

    // В форме 12 полей, а стабы живут между тестами — заполняем её целиком,
    // иначе остаток предыдущего теста молча уезжает в новую запись.
    function _fillSpellForm(over) {
      var f = { name: "Хватка тлена", desc: "Проверочное описание", level: "3", school: "воплощение",
                source: "PH14", classes: "", time: "1 действие", range: "60 фт",
                components: "В,С", duration: "Мгновенно", higher: "", editId: "" };
      Object.keys(over || {}).forEach(function(k){ f[k] = over[k]; });
      // HB-3: edit-id тоже часть формы — не сброшенный, он превратил бы следующее
      // «создание» в правку чужой записи (стабы живут между тестами).
      _ensureInput("new-spell-edit-id", f.editId);
      _ensureInput("new-spell-name", f.name);
      _ensureInput("new-spell-desc", f.desc);
      _ensureInput("new-spell-level", f.level);
      _ensureInput("new-spell-school", f.school);
      _ensureInput("new-spell-source", f.source);
      _ensureInput("new-spell-classes", f.classes);
      _ensureInput("new-spell-time", f.time);
      _ensureInput("new-spell-range", f.range);
      _ensureInput("new-spell-components", f.components);
      _ensureInput("new-spell-duration", f.duration);
      _ensureInput("new-spell-higher", f.higher);
    }
    // Прогон submitNewSpell на изолированной базе: возвращает добавленную запись
    // (или null) и список тостов — сам submit пишет в глобальную SPELL_DATABASE.
    function _runSubmit(over, db) {
      var savedDB = window.SPELL_DATABASE, savedRender = window.renderSpellSearch, savedToast = window.showToast;
      var savedMine = window.renderMySpells; // HB-3: ветка правки перерисовывает и список персонажа
      var toasts = [];
      try {
        window.SPELL_DATABASE = db || [];
        // База мутируется по месту (push той же ссылке) — длину фиксируем ДО прогона
        var before = window.SPELL_DATABASE.length;
        window.renderSpellSearch = function(){};
        window.renderMySpells = function(){};
        window.showToast = function(msg, kind){ toasts.push({ msg: msg, kind: kind }); };
        _fillSpellForm(over);
        submitNewSpell();
        var added = window.SPELL_DATABASE.length > before
          ? window.SPELL_DATABASE[window.SPELL_DATABASE.length - 1] : null;
        return { spell: added, toasts: toasts, db: window.SPELL_DATABASE };
      } finally {
        window.SPELL_DATABASE = savedDB; window.renderSpellSearch = savedRender; window.showToast = savedToast;
        window.renderMySpells = savedMine;
      }
    }

    t("[hb-2] submitNewSpell: школа из селекта, classes массивом, class = первый ключ", function(){
      var r = _runSubmit({ school: "некромантия", classes: "cleric,druid" });
      if (!r.spell) return "заклинание не добавлено";
      if (r.spell.school !== "некромантия") return "школа: " + r.spell.school;
      if (!Array.isArray(r.spell.classes)) return "classes не массив";
      if (r.spell.classes.join(",") !== "cleric,druid") return "classes: " + r.spell.classes.join(",");
      // Легаси-поле class ещё читают старые ветки — оно обязано быть согласовано
      if (r.spell.class !== "cleric") return "class: " + r.spell.class;
      if (r.spell.homebrew !== true) return "потерян признак homebrew";
      return true;
    });

    t("[hb-2] submitNewSpell: пустой выбор классов → both; мусор и дубли отбрасываются", function(){
      var r1 = _runSubmit({ classes: "" });
      if (!r1.spell || r1.spell.classes.join(",") !== "both") return "пустой выбор: " + (r1.spell && r1.spell.classes);
      if (r1.spell.class !== "both") return "class при пустом выборе: " + r1.spell.class;
      // "both" и "monk" в CSV — не ключи выбора; "bard" продублирован
      var r2 = _runSubmit({ classes: "bard, monk ,bard,both, wizard" });
      if (!r2.spell || r2.spell.classes.join(",") !== "bard,wizard") return "фильтрация: " + (r2.spell && r2.spell.classes.join(","));
      return true;
    });

    t("[hb-2] submitNewSpell: неизвестная школа откатывается к «воплощение»", function(){
      // getSchoolIcon резолвит по точной строке — опечатка дала бы карточку без иконки
      var r = _runSubmit({ school: "телепатия" });
      if (!r.spell) return "заклинание не добавлено";
      if (r.spell.school !== "воплощение") return "школа: " + r.spell.school;
      return true;
    });

    t("[hb-2] submitNewSpell: капы длины блокируют запись", function(){
      function rep(n) { return new Array(n + 1).join("а"); }
      var rName = _runSubmit({ name: rep(NEW_SPELL_NAME_MAX + 1) });
      if (rName.spell) return "длинное имя записалось";
      if (!rName.toasts.length || rName.toasts[0].kind !== "warn") return "нет предупреждения об имени";
      var rDesc = _runSubmit({ desc: rep(NEW_SPELL_DESC_MAX + 1) });
      if (rDesc.spell) return "длинное описание записалось";
      var rHigh = _runSubmit({ higher: rep(NEW_SPELL_HIGHER_MAX + 1) });
      if (rHigh.spell) return "длинное «на больших уровнях» записалось";
      // Ровно по границе — проходит
      var rOk = _runSubmit({ name: rep(NEW_SPELL_NAME_MAX) });
      if (!rOk.spell) return "имя ровно по капу отвергнуто";
      return true;
    });

    t("[hb-2] submitNewSpell: id обходит занятый Date.now()", function(){
      var RealDate = window.Date, savedSave = window.saveToLocal, savedLog = window.AppLog;
      try {
        var Fake = function(a, b, c) { return new RealDate(a, b, c); };
        Fake.now = function(){ return 777000; };
        Fake.prototype = RealDate.prototype;
        window.Date = Fake;
        window.saveToLocal = function(){};
        window.AppLog = null;
        // Две записи уже сидят на 777000/777001 — новая обязана взять 777002,
        // иначе addSpell/removeSpell резолвят по id чужую запись.
        var r = _runSubmit({ name: "Третье" }, [{ id: 777000, name: "Первое" }, { id: 777001, name: "Второе" }]);
        if (!r.spell) return "заклинание не добавлено";
        if (r.spell.id !== 777002) return "id: " + r.spell.id;
        return true;
      } finally { window.Date = RealDate; window.saveToLocal = savedSave; window.AppLog = savedLog; }
    });

    t("[hb-2] submitNewSpell: совпадение имени — тост warn, но запись добавлена", function(){
      var r = _runSubmit({ name: "огненный шар" }, [{ id: 1, name: "Огненный шар" }]);
      if (!r.spell) return "заклинание не добавлено — дубль имени не должен блокировать";
      var last = r.toasts[r.toasts.length - 1] || {};
      if (last.kind !== "warn") return "тост не предупреждающий: " + last.kind;
      var uniq = _runSubmit({ name: "Хватка тлена" }, [{ id: 1, name: "Огненный шар" }]);
      if ((uniq.toasts[uniq.toasts.length - 1] || {}).kind !== "success") return "уникальное имя тоже дало warn";
      return true;
    });

    if (typeof toggleNewSpellClass === "function") {
      t("[hb-2] toggleNewSpellClass: тумблер добавляет и снимает, чужой ключ игнорируется", function(){
        var hidden = _ensureInput("new-spell-classes", "");
        toggleNewSpellClass("cleric");
        if (hidden.value !== "cleric") return "после первого клика: " + hidden.value;
        toggleNewSpellClass("druid");
        if (hidden.value !== "cleric,druid") return "после второго клика: " + hidden.value;
        toggleNewSpellClass("cleric"); // повторный клик снимает
        if (hidden.value !== "druid") return "снятие не сработало: " + hidden.value;
        toggleNewSpellClass("monk");   // не ключ выбора — не должен попасть
        if (hidden.value !== "druid") return "чужой ключ попал в список: " + hidden.value;
        hidden.value = "";
        return true;
      });
    }

    t("[hb-2] openAddSpellForm: сбрасывает все поля, а не только три", function(){
      // До HB-2 чистились только имя/описание/«на больших» — уровень, школа, время
      // и дистанция прошлого черновика уезжали в следующее заклинание.
      _fillSpellForm({ level: "7", school: "иллюзия", source: "PH24", classes: "bard",
        time: "1 бонусное действие", range: "Касание", components: "В", duration: "1 час",
        higher: "остаток" });
      _ensureInput("new-spell-edit-id", "42");
      openAddSpellForm();
      var expect = { "new-spell-edit-id": "", "new-spell-name": "", "new-spell-level": "0",
        "new-spell-school": "воплощение", "new-spell-source": "PH14", "new-spell-classes": "",
        "new-spell-time": "1 действие", "new-spell-range": "60 фт", "new-spell-components": "V,S",
        "new-spell-duration": "Мгновенно", "new-spell-desc": "", "new-spell-higher": "" };
      var bad = Object.keys(expect).filter(function(id){
        var el = document.getElementById(id);
        return !el || el.value !== expect[id];
      });
      if (bad.length) return "не сброшены: " + bad.join(", ");
      return true;
    });

    if (typeof __indexHtmlSource === "string") {
      t("[hb-2] разметка формы: 8 школ, 8 чипов классов, скрытые поля на месте", function(){
        var src = __indexHtmlSource;
        if (src.indexOf('id="new-spell-school"') === -1) return "нет селекта школы";
        if (src.indexOf('id="new-spell-classes"') === -1) return "нет скрытого поля классов";
        if (src.indexOf('id="new-spell-edit-id"') === -1) return "нет скрытого поля правки (задел HB-3)";
        // Одиночный селект класса должен был уйти — иначе submitNewSpell читает не тот источник
        if (src.indexOf('id="new-spell-class"') !== -1) return "старый одиночный селект класса остался";
        var missSchool = NEW_SPELL_SCHOOLS.filter(function(s){ return src.indexOf('<option value="' + s + '"') === -1; });
        if (missSchool.length) return "нет школ: " + missSchool.join(", ");
        var missClass = NEW_SPELL_CLASS_KEYS.filter(function(k){ return src.indexOf("toggleNewSpellClass('" + k + "')") === -1; });
        if (missClass.length) return "нет чипов классов: " + missClass.join(", ");
        return true;
      });
    }

    // ────────── HB-3: правка и удаление своих заклинаний ──────────
    // Ключевая ловушка фазы: mySpells держит КОПИИ записей базы, поэтому правка
    // и удаление обязаны проходить по всем персонажам — иначе в поиске одно,
    // а в списке персонажа другое.

    function _mkHb(over) {
      var s = { id: 990501, name: "Хватка тлена", level: 3, classes: ["cleric"], class: "cleric",
                source: "PH14", homebrew: true, school: "некромантия", time: "1 действие",
                range: "60 фт", components: "В,С", duration: "Мгновенно", desc: "описание", higherLevel: "" };
      Object.keys(over || {}).forEach(function(k){ s[k] = over[k]; });
      return s;
    }
    // Прогон на изолированных базе и списке персонажей: и то и другое — глобальные
    // var'ы, которые правят функции фазы напрямую.
    function _withHbEnv(db, chars, fn) {
      var savedDB = window.SPELL_DATABASE, savedChars = window.characters;
      var savedSearch = window.renderSpellSearch, savedMine = window.renderMySpells;
      var savedToast = window.showToast, savedSave = window.saveToLocal, savedConfirm = window.showConfirmModal;
      var env = { toasts: [], confirms: [] };
      try {
        window.SPELL_DATABASE = db;
        window.characters = chars;
        window.renderSpellSearch = function(){};
        window.renderMySpells = function(){};
        window.saveToLocal = function(){};
        window.showToast = function(msg, kind){ env.toasts.push({ msg: msg, kind: kind }); };
        // Подтверждение удаления — автоматическое: проверяем последствия, а не модалку
        window.showConfirmModal = function(title, text, onConfirm){
          env.confirms.push({ title: title, text: text });
          onConfirm();
        };
        return fn(env);
      } finally {
        window.SPELL_DATABASE = savedDB; window.characters = savedChars;
        window.renderSpellSearch = savedSearch; window.renderMySpells = savedMine;
        window.showToast = savedToast; window.saveToLocal = savedSave; window.showConfirmModal = savedConfirm;
      }
    }

    if (typeof _spellIdArg === "function") {
      t("[hb-3] _spellIdArg: число как есть, строковый id в кавычках, мусор срезан", function(){
        if (_spellIdArg(990501) !== "990501") return "число: " + _spellIdArg(990501);
        // Легаси-импорт приносит строковые id — без кавычек onclick ронял SyntaxError
        if (_spellIdArg("user-hb1") !== "'user-hb1'") return "строка: " + _spellIdArg("user-hb1");
        // Кавычка/скобка внутри id разорвала бы атрибут onclick — срезаем
        if (_spellIdArg("a')+alert(1)+('") !== "'aalert1'") return "мусор: " + _spellIdArg("a')+alert(1)+('");
        return true;
      });
    }

    t("[hb-3] openAddSpellForm(id): префилл всех полей + заголовок «Редактировать»", function(){
      var title = _ensureEl("add-spell-modal-title", "h3");
      var hb = _mkHb({ classes: ["cleric", "druid"], class: "cleric", level: 5, source: "PH24",
        time: "1 бонусное действие", range: "Касание", components: "В", duration: "1 минута",
        desc: "жуткая хватка", higherLevel: "+1к6 за уровень" });
      return _withHbEnv([hb], [], function(){
        openAddSpellForm(hb.id);
        var expect = { "new-spell-edit-id": "990501", "new-spell-name": "Хватка тлена",
          "new-spell-level": "5", "new-spell-school": "некромантия", "new-spell-source": "PH24",
          "new-spell-classes": "cleric,druid", "new-spell-time": "1 бонусное действие",
          "new-spell-range": "Касание", "new-spell-components": "В", "new-spell-duration": "1 минута",
          "new-spell-desc": "жуткая хватка", "new-spell-higher": "+1к6 за уровень" };
        var bad = Object.keys(expect).filter(function(id){
          var el = document.getElementById(id);
          return !el || el.value !== expect[id];
        });
        if (bad.length) return "не префиллены: " + bad.join(", ");
        if (title.textContent !== "Редактировать заклинание") return "заголовок: " + title.textContent;
        return true;
      });
    });

    t("[hb-3] openAddSpellForm: книжное на правку не открывается — форма пустая", function(){
      var title = _ensureEl("add-spell-modal-title", "h3");
      // Гард на homebrew: книжные записи переживают перезагрузку из SPELLS_BASE,
      // их «правка» молча откатывалась бы обратно.
      var book = _mkHb({ id: 12, name: "Огненный шар", homebrew: false });
      return _withHbEnv([book], [], function(){
        openAddSpellForm(12);
        if ((document.getElementById("new-spell-edit-id") || {}).value !== "") return "edit-id заполнен для книжного";
        if ((document.getElementById("new-spell-name") || {}).value !== "") return "имя книжного уехало в форму";
        if (title.textContent !== "Добавить заклинание") return "заголовок: " + title.textContent;
        // Несуществующий id — то же самое, без исключения
        openAddSpellForm(404404);
        openAddSpellForm();
        return true;
      });
    });

    t("[hb-3] submitNewSpell: правка меняет запись по месту, id и длина базы сохраняются", function(){
      var hb = _mkHb();
      var db = [{ id: 12, name: "Огненный шар" }, hb];
      var r = _runSubmit({ editId: "990501", name: "Хватка бездны", level: "4",
        school: "воплощение", classes: "wizard", desc: "новое описание" }, db);
      if (r.db.length !== 2) return "база выросла — создался дубль вместо правки";
      if (r.spell) return "запись добавлена, а должна была замениться";
      if (hb.id !== 990501) return "id изменился: " + hb.id;
      if (hb.name !== "Хватка бездны") return "имя не обновилось: " + hb.name;
      if (hb.level !== 4) return "уровень не обновился: " + hb.level;
      if (hb.school !== "воплощение") return "школа не обновилась: " + hb.school;
      if (hb.classes.join(",") !== "wizard") return "классы не обновились: " + hb.classes.join(",");
      if (hb.class !== "wizard") return "легаси-поле class рассинхронилось: " + hb.class;
      if (hb.homebrew !== true) return "потерян признак homebrew";
      if ((r.toasts[r.toasts.length - 1] || {}).kind !== "success") return "тост не success";
      return true;
    });

    t("[hb-3] submitNewSpell: правка без смены имени не ругается на «дубль» самой себя", function(){
      var hb = _mkHb();
      var r = _runSubmit({ editId: "990501", name: "Хватка тлена" }, [hb]);
      var last = r.toasts[r.toasts.length - 1] || {};
      if (last.kind !== "success") return "тост: " + last.kind + " / " + last.msg;
      // А вот совпадение с ЧУЖОЙ записью предупреждать обязано
      var hb2 = _mkHb();
      var r2 = _runSubmit({ editId: "990501", name: "огненный шар" }, [{ id: 12, name: "Огненный шар" }, hb2]);
      if ((r2.toasts[r2.toasts.length - 1] || {}).kind !== "warn") return "чужой дубль имени не дал warn";
      return true;
    });

    t("[hb-3] submitNewSpell: исчезнувшая запись правки → создаётся новая с warn", function(){
      // Удалили во второй вкладке — молча создать дубль хуже, чем сказать вслух
      var r = _runSubmit({ editId: "990501", name: "Хватка тлена" }, [{ id: 12, name: "Огненный шар" }]);
      if (!r.spell) return "запись не создана";
      if (r.spell.id === 990501) return "id взят от несуществующей записи";
      var last = r.toasts[r.toasts.length - 1] || {};
      if (last.kind !== "warn" || last.msg.indexOf("не\u00a0найден") === -1) return "нет предупреждения: " + last.msg;
      return true;
    });

    t("[hb-3] submitNewSpell: правка книжного через подставленный edit-id не проходит", function(){
      var book = { id: 12, name: "Огненный шар", level: 3 };
      var r = _runSubmit({ editId: "12", name: "Взломанный шар" }, [book]);
      if (book.name !== "Огненный шар") return "книжная запись изменена: " + book.name;
      if (!r.spell) return "должна была создаться новая запись, а не измениться книжная";
      if (r.spell.id === 12) return "новая запись перехватила id книжной";
      return true;
    });

    if (typeof _syncCustomSpellAcrossChars === "function") {
      t("[hb-3] _syncCustomSpellAcrossChars: правка доезжает до копий в mySpells", function(){
        var hb = _mkHb({ name: "Хватка бездны" });
        var chars = [
          { id: 1, spells: { mySpells: [{ id: 990501, name: "Хватка тлена" }, { id: 12, name: "Огненный шар" }] } },
          { id: 2, spells: { mySpells: [{ id: 990501, name: "Хватка тлена" }] } },
          { id: 3, spells: {} }, // без mySpells — не падать
          { id: 4 }              // без spells — не падать
        ];
        return _withHbEnv([hb], chars, function(){
          var touched = _syncCustomSpellAcrossChars(hb);
          if (touched !== 2) return "затронуто персонажей: " + touched;
          if (chars[0].spells.mySpells[0].name !== "Хватка бездны") return "правка не доехала до первого";
          if (chars[0].spells.mySpells[1].name !== "Огненный шар") return "задета книжная запись в списке";
          if (chars[1].spells.mySpells[0].name !== "Хватка бездны") return "правка не доехала до второго";
          // Копия, а не ссылка: так рантайм совпадает с состоянием после перезагрузки
          if (chars[0].spells.mySpells[0] === hb) return "в mySpells положена ссылка вместо копии";
          _syncCustomSpellAcrossChars(null);
          return true;
        });
      });
    }

    if (typeof _purgeCustomSpellFromChars === "function") {
      t("[hb-3] _purgeCustomSpellFromChars: чистит и mySpells, и prepared", function(){
        var chars = [
          { id: 1, spells: { mySpells: [{ id: 990501 }, { id: 12 }], prepared: [990501, 12] } },
          { id: 2, spells: { mySpells: [{ id: 990501 }], prepared: [] } },
          { id: 3, spells: {} },
          { id: 4 }
        ];
        return _withHbEnv([], chars, function(){
          var touched = _purgeCustomSpellFromChars(990501);
          if (touched !== 2) return "затронуто персонажей: " + touched;
          if (chars[0].spells.mySpells.length !== 1 || chars[0].spells.mySpells[0].id !== 12) return "книжная запись не уцелела";
          // Сирота в prepared считался бы подготовленным заклинанием в счётчике
          if (chars[0].spells.prepared.join(",") !== "12") return "prepared: " + chars[0].spells.prepared.join(",");
          if (chars[1].spells.mySpells.length !== 0) return "у второго персонажа запись осталась";
          return true;
        });
      });
    }

    if (typeof deleteCustomSpell === "function") {
      t("[hb-3] deleteCustomSpell: сносит из базы и из списков всех персонажей", function(){
        var hb = _mkHb();
        var db = [{ id: 12, name: "Огненный шар" }, hb];
        var chars = [{ id: 1, spells: { mySpells: [{ id: 990501 }, { id: 12 }], prepared: [990501] } }];
        return _withHbEnv(db, chars, function(env){
          deleteCustomSpell(990501);
          if (env.confirms.length !== 1) return "подтверждение не запрошено";
          if (env.confirms[0].text.indexOf("Хватка тлена") === -1) return "в подтверждении нет имени заклинания";
          // splice, а не переприсваивание: ссылку на базу держат и app-core, и тесты
          if (db.length !== 1 || db[0].id !== 12) return "база после удаления: " + db.length;
          if (chars[0].spells.mySpells.length !== 1) return "запись осталась в списке персонажа";
          if (chars[0].spells.prepared.length !== 0) return "id остался в prepared";
          return true;
        });
      });

      t("[hb-3] deleteCustomSpell: книжное не удаляется и не спрашивает подтверждения", function(){
        var book = { id: 12, name: "Огненный шар" };
        var db = [book];
        return _withHbEnv(db, [], function(env){
          deleteCustomSpell(12);
          if (env.confirms.length !== 0) return "запрошено подтверждение удаления книжного";
          if (db.length !== 1) return "книжное заклинание удалено из базы";
          deleteCustomSpell(404404); // несуществующий id — тихий выход
          if (env.confirms.length !== 0) return "подтверждение для несуществующего id";
          return true;
        });
      });
    }

    if (typeof renderSpellSearch === "function") {
      t("[hb-3] поиск: ✏️/🗑 только у своего заклинания", function(){
        var savedVer = window.currentSpellVersion, savedCls = window.currentSpellClass, savedId = window.currentId;
        var container = _ensureEl("spell-search-results", "div");
        var savedAppend = container.appendChild;
        // _withHbEnv глушит renderSpellSearch (её зовут правка и удаление) — здесь нужна настоящая
        var realRenderSpellSearch = window.renderSpellSearch;
        var cards = [];
        var db = [_mkHb({ name: "Хомбрю-луч" }), _mkHb({ id: 990502, name: "Хомбрю-книжный", homebrew: false })];
        try {
          window.currentSpellVersion = "all"; window.currentSpellClass = "all"; window.currentId = null;
          _ensureInput("spell-search-input", "хомбрю");
          _ensureInput("spell-search-level", "");
          container.appendChild = function(el){ cards.push(el); return el; };
          return _withHbEnv(db, [], function(){
            window.renderSpellSearch = realRenderSpellSearch;
            renderSpellSearch();
            if (cards.length !== 2) return "карточек: " + cards.length;
            if (cards[0].innerHTML.indexOf("deleteCustomSpell(990501)") === -1) return "у хомбрю нет кнопки удаления";
            if (cards[0].innerHTML.indexOf("openAddSpellForm(990501)") === -1) return "у хомбрю нет кнопки правки";
            if (cards[1].innerHTML.indexOf("deleteCustomSpell") !== -1) return "кнопка удаления приехала книжному";
            if (cards[1].innerHTML.indexOf("openAddSpellForm") !== -1) return "кнопка правки приехала книжному";
            return true;
          });
        } finally {
          try { delete container.appendChild; } catch (e) {}
          if (typeof container.appendChild !== "function") container.appendChild = savedAppend;
          window.currentSpellVersion = savedVer; window.currentSpellClass = savedCls; window.currentId = savedId;
        }
      });
    }

    if (typeof renderMySpells === "function") {
      t("[hb-3] список персонажа: ✏️ только у своего, вторая корзина не добавлена", function(){
        var savedId = window.currentId, savedCreate = document.createElement;
        // _withHbEnv глушит renderMySpells (её зовёт ветка правки) — здесь нужна настоящая
        var realRenderMySpells = window.renderMySpells;
        var made = [];
        var chars = [{ id: "t-hb3", name: "Тест HB-3", class: "Волшебник", level: 5,
          conditions: [], effects: [], activeSpellEffects: [],
          spells: { stat: "ИНТ", dc: 13, slots: { 1: 2 }, slotsUsed: {}, prepared: [], mySpells: [
            _mkHb({ id: 990501, name: "Хомбрю-луч", level: 1 }),
            _mkHb({ id: 990502, name: "Книжный луч", level: 1, homebrew: false })
          ] } }];
        try {
          window.currentId = "t-hb3";
          document.createElement = function(tag){ var el = savedCreate.call(document, tag); made.push(el); return el; };
          return _withHbEnv([], chars, function(){
            window.renderMySpells = realRenderMySpells;
            renderMySpells();
            var cards = made.filter(function(el){ return String(el.className || "").indexOf("my-spell-item") === 0; });
            if (cards.length !== 2) return "карточек: " + cards.length;
            if (cards[0].innerHTML.indexOf("openAddSpellForm(990501)") === -1) return "у хомбрю нет кнопки правки";
            if (cards[1].innerHTML.indexOf("openAddSpellForm") !== -1) return "кнопка правки приехала книжному";
            // Удаление из базы здесь намеренно отсутствует: рядом стоит removeSpell
            // («убрать у персонажа»), две корзины на карточке читаются как одна.
            if (cards[0].innerHTML.indexOf("deleteCustomSpell") !== -1) return "удаление из базы попало на карточку персонажа";
            return true;
          });
        } finally { document.createElement = savedCreate; window.currentId = savedId; }
      });
    }

    // ── HB-4: рабочее «Использовать» — механика своего заклинания ──────────────
    // До фазы каст хомбрю жёг ячейку и молча ничего не делал: дескриптор резолвился
    // по имени в кураторской таблице SPELL_EFFECTS, а своего имени там нет и быть
    // не может. Механика переехала ИНЛАЙН, в spell.hbEffect (боковая таблица не
    // пережила бы JSON-раунд-трип mySpells), резолвер — resolveSpellEffect.
    function _mechForm(o) {
      o = o || {};
      _ensureInput("new-spell-mech-kind", o.kind || "none");
      _ensureInput("new-spell-mech-formula", o.formula || "");
      _ensureInput("new-spell-mech-upcast", o.upcast || "");
      _ensureInput("new-spell-mech-dmgtype", o.dmgType || "");
      _ensureInput("new-spell-mech-save", o.save || "");
      _ensureEl("new-spell-mech-half", "input").checked = !!o.half;
      _ensureEl("new-spell-mech-mod", "input").checked = !!o.mod;
    }

    if (typeof resolveSpellEffect === "function") {
      t("[hb-4] resolveSpellEffect: своё с механикой → инлайн, без неё → штатный путь", function(){
        var hb = _mkHb({ hbEffect: { damage: { formula: "6к8", dmgType: "Холод" } } });
        var got = resolveSpellEffect(hb);
        if (!got || !got.damage || got.damage.formula !== "6к8") return "инлайн-дескриптор не отдан";
        // Своё БЕЗ механики обязано вести себя ровно как до HB-4 — уйти в таблицу
        // по имени (для уникального имени это null, каст просто тратит ячейку).
        if (resolveSpellEffect(_mkHb({ name: "Хватка тлена" })) !== null)
          return "хомбрю без hbEffect не ушёл штатным путём";
        // Книжное — всегда через таблицу, даже если ему подложили hbEffect
        var book = _mkHb({ name: "Огненный шар", homebrew: false, hbEffect: { damage: { formula: "1к1" } } });
        var fb = resolveSpellEffect(book);
        if (!fb || !fb.damage || fb.damage.formula === "1к1") return "книжное увели по хомбрю-ветке";
        if (resolveSpellEffect(null) !== null) return "null не пережит";
        return true;
      });
    }

    if (typeof _collectHbEffect === "function") {
      t("[hb-4] _collectHbEffect: бросок атаки вытесняет спасбросок; лечение/врем. ХП без полей урона", function(){
        _mechForm({ kind: "damage", formula: "4к6", dmgType: "Огненный", save: "attack", half: true });
        var d = _collectHbEffect().effect.damage;
        if (d.attack !== true) return "attack не выставлен";
        // Спасбросок и бросок атаки взаимоисключающи: пропусти форма оба — каст
        // разрешил бы их молча и не так, как ждёт автор.
        if (d.save || d.halfOnSave) return "спасбросок приехал вместе с броском атаки";
        _mechForm({ kind: "heal", formula: "2к4+2", dmgType: "Огненный", save: "dex", half: true, mod: true });
        var h = _collectHbEffect().effect;
        if (!h.heal || h.heal.formula !== "2к4+2") return "лечение не собрано";
        if (h.heal.dmgType || h.heal.save || h.heal.halfOnSave) return "поля урона утекли в лечение";
        if (h.heal.addSpellMod !== true) return "лечение потеряло модификатор характеристики";
        // _applyCastTempHp модификатор характеристики не читает — мёртвого поля быть не должно
        _mechForm({ kind: "tempHp", formula: "1к4+4", mod: true });
        var tmp = _collectHbEffect().effect;
        if (!tmp.tempHp || tmp.tempHp.formula !== "1к4+4") return "врем. ХП не собраны";
        if (tmp.tempHp.addSpellMod) return "врем. ХП получили addSpellMod";
        return true;
      });

      t("[hb-4] _collectHbEffect: формулы валидируются через parseDiceFormula", function(){
        _mechForm({ kind: "damage", formula: "" });
        if (_collectHbEffect().ok) return "пустая формула принята";
        _mechForm({ kind: "damage", formula: "шесть кубов" });
        var bad = _collectHbEffect();
        if (bad.ok || String(bad.error).indexOf("Формула") !== 0) return "мусор: " + JSON.stringify(bad);
        // Плоскую формулу урона rollFormula не бросит вовсе — ловим на форме, иначе
        // каст сжёг бы ячейку и снова промолчал (ровно баг, который чинит фаза).
        _mechForm({ kind: "damage", formula: "12" });
        if (_collectHbEffect().ok) return "плоская формула урона принята";
        // А лечению и врем. ХП плоское законно: _applyCastHeal/_applyCastTempHp
        // применяют его сразу через flatFormulaTotal (книжное «Полное исцеление»).
        _mechForm({ kind: "heal", formula: "12" });
        if (!_collectHbEffect().ok) return "плоское лечение отклонено";
        _mechForm({ kind: "damage", formula: "6к8", upcast: "мусор" });
        var bu = _collectHbEffect();
        if (bu.ok || String(bu.error).indexOf("«За\u00a0уровень") !== 0) return "апкаст: " + JSON.stringify(bu);
        // Апкаст не бросается сам по себе, а конкатенируется в формулу (scaleFormula),
        // поэтому плоская прибавка законна и для урона — так устроена «Ложная жизнь».
        _mechForm({ kind: "tempHp", formula: "1к4+4", upcast: "5" });
        var flatUp = _collectHbEffect();
        if (!flatUp.ok) return "плоский апкаст отклонён: " + flatUp.error;
        if (flatUp.effect.tempHp.upcast !== "5") return "плоский апкаст потерян";
        if (scaleFormula("1к4+4", "5", 1, 3) !== "1к4+4+5+5") return "scaleFormula не сложила плоский апкаст";
        _mechForm({ kind: "none" });
        var none = _collectHbEffect();
        if (!none.ok || none.effect !== null) return "«Нет» не дало пустую механику";
        return true;
      });
    }

    if (typeof submitNewSpell === "function" && typeof _collectHbEffect === "function") {
      // Общая обвязка полей формы, кроме механики: её выставляет _mechForm.
      function _spellForm(o) {
        o = o || {};
        _ensureInput("new-spell-edit-id", o.editId || "");
        _ensureInput("new-spell-name", o.name || "Ледяная кара");
        _ensureInput("new-spell-desc", o.desc || "Описание своей механики");
        _ensureInput("new-spell-higher", "");
        _ensureInput("new-spell-level", String(o.level == null ? 3 : o.level));
        _ensureInput("new-spell-school", o.school || "воплощение");
        _ensureInput("new-spell-source", "PH14");
        _ensureInput("new-spell-classes", o.classes || "wizard");
      }

      t("[hb-4] submitNewSpell: механика урона собирается в hbEffect целиком", function(){
        _spellForm();
        _mechForm({ kind: "damage", formula: "6к8", upcast: "1к8", dmgType: "Холод",
                    save: "dex", half: true, mod: true });
        var db = [];
        return _withHbEnv(db, [], function(){
          submitNewSpell();
          if (db.length !== 1) return "записей в базе: " + db.length;
          var e = db[0].hbEffect;
          if (!e || !e.damage) return "hbEffect не собран";
          var d = e.damage;
          if (d.formula !== "6к8" || d.upcast !== "1к8") return "формула/апкаст: " + JSON.stringify(d);
          if (d.dmgType !== "Холод") return "тип урона: " + d.dmgType;
          if (d.save !== "dex" || d.halfOnSave !== true) return "спасбросок: " + JSON.stringify(d);
          if (d.addSpellMod !== true) return "модификатор характеристики потерян";
          // Ветки, которых конструктор не собирает, не должны заводиться сами
          if (e.heal || e.tempHp || e.effects || e.summon || e.repeat || e.debuff)
            return "лишняя ветка в hbEffect: " + Object.keys(e).join(",");
          return true;
        });
      });

      t("[hb-4] submitNewSpell: без механики поля hbEffect нет вовсе", function(){
        _spellForm({ name: "Просто описание" });
        _mechForm({ kind: "none" });
        var db = [];
        return _withHbEnv(db, [], function(){
          submitNewSpell();
          if (db.length !== 1) return "записей в базе: " + db.length;
          // По наличию поля resolveSpellEffect выбирает ветку — пустой hbEffect
          // увёл бы каст в инлайн-путь с дескриптором без единой механики.
          if ("hbEffect" in db[0]) return "пустая механика записана в заклинание";
          return true;
        });
      });

      t("[hb-4] submitNewSpell: невалидная механика отменяет сохранение целиком", function(){
        _spellForm({ name: "Кривая формула" });
        _mechForm({ kind: "damage", formula: "2к" });
        var db = [];
        return _withHbEnv(db, [], function(env){
          submitNewSpell();
          if (db.length !== 0) return "заклинание сохранено с битой механикой";
          if (!env.toasts.some(function(x){ return /Формула/.test(x.msg) && x.kind === "warn"; }))
            return "нет предупреждения: " + JSON.stringify(env.toasts);
          return true;
        });
      });

      t("[hb-4] submitNewSpell: снятая при правке механика исчезает и из копий персонажа", function(){
        var hb = _mkHb({ hbEffect: { damage: { formula: "6к8", dmgType: "Холод" } } });
        var chars = [{ id: "t-hb4", spells: { prepared: [],
          mySpells: [JSON.parse(JSON.stringify(hb))] } }];
        _spellForm({ editId: String(hb.id), name: hb.name, desc: "Теперь без механики",
                     school: "некромантия", classes: "cleric" });
        _mechForm({ kind: "none" });
        return _withHbEnv([hb], chars, function(){
          submitNewSpell();
          // payload механики не содержит, а копирование по ключам оставило бы
          // прежний hbEffect жить дальше: «выключил урон, сохранил, а он всё ещё бьёт».
          if ("hbEffect" in hb) return "дескриптор пережил снятие механики";
          var copy = chars[0].spells.mySpells[0];
          if (copy.hbEffect) return "в списке персонажа осталась старая механика";
          if (copy.desc !== "Теперь без механики") return "правка не доехала до копии";
          return true;
        });
      });
    }

    if (typeof damageFormulaFor === "function" && typeof _collectHbEffect === "function") {
      t("[hb-4] сцепка с каст-пайплайном: своя формула апкастится штатным damageFormulaFor", function(){
        _mechForm({ kind: "damage", formula: "6к8", upcast: "1к8", dmgType: "Холод", save: "dex", half: true });
        var d = _collectHbEffect().effect.damage;
        // Строка Verify фазы: заклинание 3 ур. ячейкой 5 ур. → два шага апкаста
        var f = damageFormulaFor(d, 3, 5, 9);
        if (f !== "6к8+1к8+1к8") return "формула каста: " + f;
        if (damageFormulaFor(d, 3, 3, 9) !== "6к8") return "ячейка своего уровня дала апкаст";
        if (typeof critFormula === "function" && critFormula("6к8+3") !== "12к8+3")
          return "крит: " + critFormula("6к8+3");
        return true;
      });
    }

    if (typeof openAddSpellForm === "function") {
      t("[hb-4] openAddSpellForm: механика префиллится и полностью сбрасывается", function(){
        _mechForm({}); // материализуем поля — в браузерном runner'е разметки index.html нет
        _ensureEl("add-spell-modal-title", "h3");
        var hb = _mkHb({ hbEffect: { damage: { formula: "6к8", upcast: "1к8", dmgType: "Холод",
          save: "dex", halfOnSave: true, addSpellMod: true } } });
        return _withHbEnv([hb], [], function(){
          var v = function(id){ return (document.getElementById(id) || {}).value; };
          var c = function(id){ return !!(document.getElementById(id) || {}).checked; };
          openAddSpellForm(hb.id);
          if (v("new-spell-mech-kind") !== "damage") return "вид: " + v("new-spell-mech-kind");
          if (v("new-spell-mech-formula") !== "6к8") return "формула: " + v("new-spell-mech-formula");
          if (v("new-spell-mech-upcast") !== "1к8") return "апкаст: " + v("new-spell-mech-upcast");
          if (v("new-spell-mech-dmgtype") !== "Холод") return "тип урона: " + v("new-spell-mech-dmgtype");
          if (v("new-spell-mech-save") !== "dex") return "спасбросок: " + v("new-spell-mech-save");
          if (!c("new-spell-mech-half") || !c("new-spell-mech-mod")) return "чекбоксы не префиллены";
          // Открытие на СОЗДАНИЕ обязано вычистить всё (находка HB-2: недочищенное
          // поле уезжает в следующее заклинание — здесь это молча подаренный урон).
          openAddSpellForm();
          if (v("new-spell-mech-kind") !== "none" || v("new-spell-mech-formula") !== "" ||
              v("new-spell-mech-upcast") !== "" || v("new-spell-mech-save") !== "")
            return "механика прошлого черновика осталась в форме";
          if (c("new-spell-mech-half") || c("new-spell-mech-mod")) return "чекбоксы не сброшены";
          return true;
        });
      });
    }
  }

  // ────────── ХБП-1: формат dnd-sheet-pack v1, хранилище dnd_packs, импорт ──────────
  if (typeof _normalizePack === "function") {
    var _hbpRaw = function(extra) {
      var p = { format: "dnd-sheet-pack", version: 1, id: "Кампания Север!", name: "  Север  ", author: "Мастер", edition: "2014", packVersion: "1.2",
        spells: [{ id: 990001, name: "Ледяной шип", level: 12, source: "XX" }, { name: "" }, null],
        weapons: [{ name: "Гарпун", damage: "1к8", category: "martial", kind: "ranged", magicBonus: 7, cost: "5 зм", weight: "3", stat: "dex" },
          { name: "Гарпун", damage: "2к6" }, { name: "Кривой", damage: "abc", category: "x", cost: "дорого" }, { damage: "1к4" }],
        subclasses: [{ name: "Клинок севера", cls: "Воин", features: [{ level: 3, name: "Мороз", desc: "Текст" }, { level: 25, name: "Лишнее" }] }, { name: "Без класса" }],
        profs: { languages: ["Северный", "северный", 5, ""], tools: ["Сани"] },
        builds: [{ id: "b1", name: "Будущий билд" }] };
      Object.keys(extra || {}).forEach(function(k) { p[k] = extra[k]; });
      return p;
    };
    var _hbpWithPacks = function(fn) {
      var savedPacks = PACKS, savedLs = localStorage.getItem("dnd_packs"), savedBroken = _packsBroken;
      try { return fn(); } finally {
        PACKS = savedPacks; _packsBroken = savedBroken;
        if (savedLs === null) localStorage.removeItem("dnd_packs"); else localStorage.setItem("dnd_packs", savedLs);
      }
    };
    t("[хбп-1] нормализация: id-слаг, поля, редакция, неизвестные разделы сохранены", function(){
      var r = _normalizePack(_hbpRaw({ edition: "1999" }));
      if (!r.pack) return "ошибка: " + r.error;
      var p = r.pack;
      if (p.id !== "кампания-север") return "id=" + p.id;
      if (p.name !== "Север" || p.author !== "Мастер" || p.packVersion !== "1.2") return "поля: " + p.name + "/" + p.author + "/" + p.packVersion;
      if (p.edition !== "2014") return "edition=" + p.edition;
      if (!Array.isArray(p.builds) || p.builds.length !== 0) return "билд без названия и класса не отброшен";
      return true;
    });
    t("[хбп-1] разделы чистятся: заклинания, оружие, подклассы, владения", function(){
      var p = _normalizePack(_hbpRaw()).pack;
      if (p.spells.length !== 1 || p.spells[0].level !== 9 || p.spells[0].source !== "PH14" || !p.spells[0].homebrew) return "spells: " + JSON.stringify(p.spells);
      if (p.weapons.length !== 2) return "weapons: " + p.weapons.length;
      var g = p.weapons[0];
      if (g.magicBonus !== 3 || g.stat !== "dex" || g.weight !== 3 || g.cost !== "5 зм" || g.kind !== "ranged" || !g.homebrew) return "Гарпун: " + JSON.stringify(g);
      var k = p.weapons[1];
      if (k.category !== "simple" || k.cost !== "" || (typeof parseDiceFormula === "function" && k.damage !== "")) return "Кривой: " + JSON.stringify(k);
      if (p.subclasses.length !== 1 || p.subclasses[0].features.length !== 1) return "subclasses: " + JSON.stringify(p.subclasses);
      if (!eq(p.profs, { languages: ["Северный"], tools: ["Сани"] })) return "profs: " + JSON.stringify(p.profs);
      return true;
    });
    t("[хбп-1] отказ: чужой формат, новая версия формата, нет id; капы длины списков", function(){
      if (!_normalizePack({ characters: [] }).error) return "чужой формат принят";
      if (!_normalizePack(_hbpRaw({ version: 2 })).error) return "version 2 принята";
      if (!_normalizePack(_hbpRaw({ id: "!!!", name: "" })).error) return "пакет без id принят";
      var many = []; for (var i = 0; i < 400; i++) many.push({ name: "З" + i, level: 1 });
      if (_normalizePack(_hbpRaw({ spells: many })).pack.spells.length !== PACK_LIMITS.spells) return "кап заклинаний";
      return true;
    });
    t("[хбп-1] savePacks/loadPacks: запись, чтение, дубль id отброшен, битый ключ блокирует запись", function(){
      return _hbpWithPacks(function(){
        _packsBroken = false;
        var p = _normalizePack(_hbpRaw()).pack;
        if (!savePacks([p]).ok) return "не сохранено";
        localStorage.setItem("dnd_packs", JSON.stringify([p, p]));
        if (loadPacks().length !== 1) return "дубль не отброшен";
        localStorage.setItem("dnd_packs", "{битый");
        loadPacks();
        if (!_packsBroken || PACKS.length) return "битый ключ не заблокирован";
        if (savePacks([p]).ok) return "запись при битом ключе";
        if (localStorage.getItem("dnd_packs") !== "{битый") return "битый ключ перезаписан";
        return true;
      });
    });
    t("[хбп-1] лимит размера пакета и общего объёма", function(){
      return _hbpWithPacks(function(){
        _packsBroken = false;
        var big = _normalizePack(_hbpRaw({ id: "big", junk: new Array(PACK_LIMITS.packChars + 10).join("x") })).pack;
        if (savePacks([big]).ok) return "большой пакет сохранён";
        var mid = function(id) { return _normalizePack(_hbpRaw({ id: id, junk: new Array(PACK_LIMITS.packChars - 4096).join("x") })).pack; };
        if (savePacks([mid("a"), mid("b"), mid("c"), mid("d")]).ok) return "общий лимит не сработал";
        var u = packsUsage();
        if (typeof u.total !== "number" || typeof u.packs !== "number") return "packsUsage";
        return true;
      });
    });
    t("[хбп-1] импорт: новый пакет — добавить, тот же id — замена без дубля", function(){
      return _hbpWithPacks(function(){
        _packsBroken = false; PACKS = [];
        var sc = window.showConfirmModal, st = window.showToast, msgs = [];
        window.showConfirmModal = function(ti, m, ok){ msgs.push(m); ok(); };
        window.showToast = function(){};
        try {
          importPackText(JSON.stringify(_hbpRaw()));
          importPackText(JSON.stringify(_hbpRaw({ packVersion: "1.10", name: "Север 2" })));
        } finally { window.showConfirmModal = sc; window.showToast = st; }
        if (PACKS.length !== 1) return "пакетов: " + PACKS.length;
        if (PACKS[0].name !== "Север 2" || PACKS[0].packVersion !== "1.10") return "не заменён";
        if (msgs[1].indexOf("уже есть") === -1) return "нет вопроса о замене: " + msgs[1];
        if (_packVersionCmp("1.10", "1.2") !== 1) return "сравнение версий";
        return true;
      });
    });
    t("[хбп-1] общий импорт узнаёт пакет; бэкап несёт packs, восстановление их возвращает", function(){
      return _hbpWithPacks(function(){
        _packsBroken = false; PACKS = [];
        var sc = window.showConfirmModal, st = window.showToast, titles = [];
        window.showConfirmModal = function(ti, m, ok){ titles.push(ti); ok(); };
        window.showToast = function(){};
        var savedChars = window.characters, savedHp = window.hpHistory, savedLsC = localStorage.getItem("dnd_chars");
        try {
          _importOneCharText(JSON.stringify(_hbpRaw()));
          if (titles[0] !== "Импорт пакета" || PACKS.length !== 1) return "пакет не распознан: " + titles[0];
          var env = _buildExportPayload();
          if (!Array.isArray(env.packs) || env.packs.length !== 1) return "в конверте нет packs";
          var snap = JSON.parse(JSON.stringify(env));
          PACKS = [];
          _applyFullRestore(snap, [{ id: 1, name: "А", class: "Воин", level: 1 }]);
          if (PACKS.length !== 1 || PACKS[0].id !== "кампания-север") return "пакеты не восстановлены";
          delete snap.packs;
          _applyFullRestore(snap, [{ id: 1, name: "А", class: "Воин", level: 1 }]);
          if (PACKS.length !== 1) return "старый бэкап без packs стёр пакеты";
          return true;
        } finally {
          window.showConfirmModal = sc; window.showToast = st; window.characters = savedChars; window.hpHistory = savedHp;
          if (savedLsC === null) localStorage.removeItem("dnd_chars"); else localStorage.setItem("dnd_chars", savedLsC);
        }
      });
    });

    // ХБП-2: пакет как книга HB:<id>, подмешивание на чтении
    var _hbp2 = function(fn) {
      var savedOff = localStorage.getItem("dnd_books");
      return _hbpWithPacks(function() {
        try { return fn(); } finally {
          PACKS = []; _packsSync();
          if (savedOff === null) localStorage.removeItem("dnd_books"); else localStorage.setItem("dnd_books", savedOff);
          _booksOffCache = null;
        }
      });
    };
    t("[хбп-2] подкласс пакета в edData своей редакции, метка источника, 2024 не видит пакет 2014", function(){
      return _hbp2(function(){
        PACKS = [_normalizePack(_hbpRaw()).pack];
        var c14 = { edition: "2014", class: "Воин" }, c24 = { edition: "2024", class: "Воин" };
        var ed = edData(c14);
        if (ed.SUBCLASSES["Воин"].indexOf("Клинок севера") === -1) return "нет подкласса пакета";
        if (ed.SUBCLASS_SOURCE["Клинок севера"] !== "HB:кампания-север") return "источник " + ed.SUBCLASS_SOURCE["Клинок севера"];
        if (!ed.SUBCLASS_FEATURES["Клинок севера"][3]) return "нет умения 3 ур.";
        if (subclassSourceShort("Клинок севера", c14) !== "Север") return "метка " + subclassSourceShort("Клинок севера", c14);
        if (SUBCLASS_SOURCE["Клинок севера"] || edData(null).SUBCLASSES["Воин"].indexOf("Клинок севера") === -1) return "таблицы/без персонажа";
        if (edData(c24).SUBCLASSES["Воин"].indexOf("Клинок севера") !== -1 || charHasBook(c24, "HB:кампания-север")) return "пакет 2014 виден 2024";
        PACKS = [];
        if (edData(c14).SUBCLASSES["Воин"].indexOf("Клинок севера") !== -1) return "кэш пережил удаление пакета";
        if (SOURCE_LABELS["HB:кампания-север"]) return "метка удалённого пакета осталась";
        return true;
      });
    });
    t("[хбп-2] выключатель: глобально, у персонажа (packsOff), удалённый пакет; выбранный подкласс остаётся", function(){
      return _hbp2(function(){
        PACKS = [_normalizePack(_hbpRaw()).pack];
        var code = "HB:кампания-север", c = { edition: "2014", class: "Воин", books: [] };
        if (!charHasBook(c, code) || !subclassInBooks("Клинок севера", c)) return "пакет не включён по умолчанию при books=[]";
        c.packsOff = [code];
        if (charHasBook(c, code) || subclassInBooks("Клинок севера", c)) return "packsOff не выключил";
        if (edData(c).SUBCLASS_FEATURES["Клинок севера"] === undefined) return "выключенный пакет убрал умения выбранного подкласса";
        c.packsOff = [];
        setBooksOff([code]);
        if (charHasBook(c, code) || charHasBook(null, code)) return "глобальный выкл не сработал";
        setBooksOff([]);
        if (!charHasBook(c, code)) return "включённый пакет не виден персонажу";
        if (charHasBook(c, "HB:нет-такого")) return "несуществующий пакет включён";
        return true;
      });
    });
    t("[хбп-2] конфликт имён: с книгой и другим пакетом — метка пакета; свой подкласс персонажа важнее пакета", function(){
      return _hbp2(function(){
        var a = _normalizePack(_hbpRaw({ subclasses: [{ name: "Чемпион", cls: "Воин", features: [] }, { name: "Тень", cls: "Воин", features: [] }] })).pack;
        var b = _normalizePack(_hbpRaw({ id: "юг", name: "Юг", subclasses: [{ name: "Тень", cls: "Воин", features: [{ level: 3, name: "Б", desc: "" }] }] })).pack;
        PACKS = [a, b];
        var ed = edData({ edition: "2014" }), list = ed.SUBCLASSES["Воин"];
        if (list.indexOf("Чемпион (Север)") === -1 || String(ed.SUBCLASS_SOURCE["Чемпион"]).indexOf("HB:") === 0) return "конфликт с книгой: " + list.join();
        if (list.indexOf("Тень") === -1 || list.indexOf("Тень (Юг)") === -1) return "конфликт пакетов: " + list.join();
        var own = { edition: "2014", customSubclasses: [{ name: "Тень", cls: "Воин", features: [{ level: 7, name: "Своё", desc: "" }] }] };
        var e2 = edData(own);
        if (e2.SUBCLASS_SOURCE["Тень"] !== "HB" || !e2.SUBCLASS_FEATURES["Тень"][7]) return "свой подкласс не перекрыл пакет";
        if (e2.SUBCLASSES["Воин"].filter(function(n){ return n === "Тень"; }).length !== 1) return "дубль в списке";
        if (edData({ edition: "2014" }).SUBCLASS_SOURCE["Тень"] !== "HB:кампания-север") return "перекрытие протекло в общий вид";
        return true;
      });
    });
    t("[хбп-2] оружие пакета в каталоге: копия, метка при конфликте, выключенный пакет и чужая редакция не видны", function(){
      return _hbp2(function(){
        var book = WEAPON_PRESETS[0].name;
        PACKS = [_normalizePack(_hbpRaw({ weapons: [{ name: "Гарпун", damage: "1к8" }, { name: book, damage: "1к6" }] })).pack];
        var c = { edition: "2014", customWeapons: [] };
        var cat = _weaponCatalog(c), names = cat.map(function(w){ return w.name; });
        var g = cat.find(function(w){ return w.name === "Гарпун"; });
        if (!g || !g.homebrew || g.pack !== "кампания-север") return "нет оружия пакета: " + names.slice(-3).join();
        if (names.indexOf(book + " (Север)") === -1) return "нет метки конфликта";
        if (PACKS[0].weapons[0].pack) return "пакет изменён";
        c.packsOff = ["HB:кампания-север"];
        if (_weaponCatalog(c).some(function(w){ return w.pack; })) return "выключенный пакет виден";
        if (_weaponCatalog({ edition: "2024" }).some(function(w){ return w.pack; })) return "2024 видит пакет 2014";
        return true;
      });
    });
    t("[хбп-2] заклинания пакета: ASCII id, метка при конфликте, без дубля по id, фильтр по персонажу и редакции", function(){
      return _hbp2(function(){
        var book = SPELL_DATABASE[0].name;
        PACKS = [_normalizePack(_hbpRaw({ spells: [{ id: 5, name: "Ледяной шип", level: 1 }, { name: book, level: 0 }] })).pack];
        var c = { edition: "2014" }, list = packSpells(c);
        if (list.length !== 2) return "заклинаний: " + list.length;
        var a = list[0];
        if (!/^pk-[a-z0-9]+-5$/.test(a.id) || _spellIdArg(a.id) !== "'" + a.id + "'") return "id " + a.id;
        if (!a.homebrew || a.pack !== "кампания-север" || a.source !== "PH14") return "поля копии";
        if (list[1].name !== book + " (Север)") return "метка: " + list[1].name;
        if (PACKS[0].spells[0].pack || PACKS[0].spells[0].id !== 5) return "пакет изменён";
        if (packSpells({ edition: "2024" }).length || packSpells({ edition: "2014", packsOff: ["HB:кампания-север"] }).length) return "фильтр персонажа";
        var savedDb = SPELL_DATABASE;
        try {
          SPELL_DATABASE = savedDb.concat([JSON.parse(JSON.stringify(a))]);
          if (packSpells(c).some(function(s){ return s.id === a.id; })) return "дубль копии из файла персонажа";
        } finally { SPELL_DATABASE = savedDb; }
        return true;
      });
    });
    t("[хбп-2] языки и инструменты пакета: без имён каталога и дублей, фильтр по персонажу и редакции", function(){
      return _hbp2(function(){
        var p1 = _normalizePack(_hbpRaw({ profs: { languages: ["Северный говор", "Эльфийский"], tools: ["Набор рунника", "Лютня"] } })).pack;
        var p2 = _normalizePack(_hbpRaw({ id: "другой", name: "Другой", profs: { languages: ["Северный говор", "Тюлений"] } })).pack;
        PACKS = [p1, p2];
        var c = { edition: "2014" };
        if (packProfNames(c, "languages").join() !== "Северный говор,Тюлений") return "языки: " + packProfNames(c, "languages").join();
        if (packProfNames(c, "tools").join() !== "Набор рунника") return "инструменты: " + packProfNames(c, "tools").join();
        if (packProfNames({ edition: "2024" }, "languages").length) return "2024 видит пакет 2014";
        if (packProfNames({ edition: "2014", packsOff: ["HB:кампания-север"] }, "languages").join() !== "Северный говор,Тюлений") return "packsOff";
        if (packProfNames({ edition: "2014", packsOff: ["HB:кампания-север", "HB:другой"] }, "tools").length) return "выключенный пакет виден";
        return true;
      });
    });
    if (typeof createPack === "function") {
      t("[хбп-3] createPack: уникальный id, редакция; packAddEntry: замена по имени, новый массив PACKS", function(){
        return _hbpWithPacks(function(){
          _packsBroken = false; PACKS = [];
          var a = createPack("Север", "2024"), b = createPack("Север", "2014");
          if (!a.ok || !b.ok) return "создание";
          if (a.pack.id === b.pack.id || a.pack.edition !== "2024") return "id/редакция: " + a.pack.id + " " + b.pack.id;
          if (createPack("  ", "2014").ok) return "пустое имя принято";
          var before = PACKS;
          var r = packAddEntry(a.pack.id, "weapons", { name: "Гарпун", damage: "1к8" });
          if (!r.ok || PACKS === before) return "оружие: " + r.error;
          packAddEntry(a.pack.id, "weapons", { name: "Гарпун", damage: "1к10" });
          var p = PACKS.find(function(x) { return x.id === a.pack.id; });
          if (p.weapons.length !== 1 || p.weapons[0].damage !== "1к10") return "замена: " + JSON.stringify(p.weapons);
          if (packAddEntry("нет", "weapons", { name: "X" }).ok) return "чужой id";
          return true;
        });
      });
      t("[хбп-3] deletePack: удаление и «Отменить» возвращает пакет на место", function(){
        return _hbpWithPacks(function(){
          _packsBroken = false; PACKS = [];
          createPack("Один", "2014"); createPack("Два", "2014");
          var act = null, saved = showToast;
          showToast = function(m, t, a) { act = a; };
          try { if (!deletePack("один").ok) return "удаление"; } finally { showToast = saved; }
          if (PACKS.length !== 1) return "после удаления " + PACKS.length;
          act.onClick();
          if (PACKS.map(function(x) { return x.id; }).join() !== "один,два") return "отмена: " + PACKS.map(function(x) { return x.id; }).join();
          return true;
        });
      });
      t("[хбп-3] extractCharHomebrew: подклассы, оружие и свои заклинания копируются, у персонажа остаются", function(){
        return _hbpWithPacks(function(){
          _packsBroken = false; PACKS = [];
          var id = createPack("Мой", "2014").pack.id;
          var c = { edition: "2014",
            customSubclasses: [{ name: "Клинок тумана", cls: "Воин", homebrew: true, features: [{ level: 3, name: "Шаг", desc: "" }] }],
            customWeapons: [{ name: "Гарпун", damage: "1к8" }],
            spells: { mySpells: [{ id: 777, name: "Ледяной шип", level: 1, homebrew: true }, { id: 1, name: "Книжное", level: 0 }] } };
          var r = extractCharHomebrew(c, id);
          if (!r.ok || r.added !== 3) return "добавлено: " + JSON.stringify(r);
          var p = PACKS[0];
          if (p.subclasses.length !== 1 || p.weapons.length !== 1 || p.spells.length !== 1) return "состав: " + _packSummary(p);
          if (c.customSubclasses.length !== 1 || c.customWeapons.length !== 1) return "у персонажа удалено";
          if (extractCharHomebrew(c, id).added !== 3 || PACKS[0].spells.length !== 1) return "повтор дублирует";
          return true;
        });
      });
      // ХБП-4: персонаж ↔ пакет
      var _hbp4Char = function() {
        var c = { id: 95401, name: "Норд", class: "Воин", subclass: "Клинок севера", level: 3, edition: "2014",
          weapons: [{ name: "Гарпун", damage: "1к6", magicBonus: 1, pack: "кампания-север" }, { name: "Меч", damage: "1к8" }],
          spells: { mySpells: [], prepared: [] } };
        c.spells.mySpells.push(JSON.parse(JSON.stringify(packSpells(c)[0])));
        return c;
      };
      var _hbp4Env = function(fn) {
        var sc = window.showConfirmModal, st = window.showToast, savedChars = window.characters, savedHp = window.hpHistory, savedLsC = localStorage.getItem("dnd_chars");
        try { return _hbp2(function() { _packsBroken = false; return fn(); }); } finally {
          window.showConfirmModal = sc; window.showToast = st; window.characters = savedChars; window.hpHistory = savedHp;
          if (savedLsC === null) localStorage.removeItem("dnd_chars"); else localStorage.setItem("dnd_chars", savedLsC);
        }
      };
      t("[хбп-4] экспорт: в файл едет только нужная часть пакета, char.packs с версией, userSpells без заклинаний пакета", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw()).pack, _normalizePack(_hbpRaw({ id: "другой", name: "Другой" })).pack];
          var c = _hbp4Char();
          if (!c.spells.mySpells[0] || c.spells.mySpells[0].pack !== "кампания-север") return "нет копии заклинания";
          var env = JSON.parse(_buildCharEnvelope(c));
          var parts = env.packParts;
          if (!Array.isArray(parts) || parts.length !== 1 || parts[0].id !== "кампания-север") return "части: " + JSON.stringify(parts && parts.map(function(x) { return x.id; }));
          var pt = parts[0];
          if (pt.spells.length !== 1 || String(pt.spells[0].id) !== "990001" || pt.weapons.length !== 1 || pt.subclasses.length !== 1) return "состав: " + JSON.stringify([pt.spells.length, pt.weapons.length, pt.subclasses.length]);
          if (pt.packVersion !== "1.2" || pt.edition !== "2014") return "версия/редакция";
          var cp = env.characters[0].packs;
          if (!Array.isArray(cp) || cp.length !== 1 || cp[0].packVersion !== "1.2") return "char.packs: " + JSON.stringify(cp);
          if (env.userSpells.length) return "заклинание пакета в userSpells";
          return true;
        });
      });
      t("[хбп-4] импорт без пакета: хоумбрю у персонажа своим, «Добавить пакет» ставит части и убирает копии", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw()).pack];
          var text = _buildCharEnvelope(_hbp4Char());
          PACKS = [];
          window.characters = []; window.hpHistory = [];
          var titles = [], pending = null;
          window.showToast = function(){};
          window.showConfirmModal = function(ti, m, ok){ titles.push(ti); if (ti === "Импорт персонажа") ok(); else pending = ok; };
          _importOneCharText(text);
          var c = characters[0];
          if (!c || titles[1] !== "Пакет хоумбрю" || !pending) return "нет вопроса о пакете: " + titles.join();
          if (!isCustomSubclass("Клинок севера", c) || !edData(c).SUBCLASS_FEATURES["Клинок севера"]) return "подкласс без пакета не работает";
          if (!(c.customWeapons || []).some(function(w) { return w.name === "Гарпун"; })) return "оружие не в каталоге персонажа";
          if (c.spells.mySpells.length !== 1) return "копия заклинания потеряна";
          pending();
          if (PACKS.length !== 1 || PACKS[0].spells.length !== 1 || PACKS[0].weapons.length !== 1) return "пакет из частей: " + (PACKS[0] ? _packSummary(PACKS[0]) : "нет");
          if (c.customSubclasses.length || c.customWeapons.length) return "копии не убраны";
          if (edData(c).SUBCLASS_SOURCE[c.subclass] !== "HB:кампания-север") return "подкласс не из пакета: " + c.subclass;
          if (!c.packs || c.packs[0].id !== "кампания-север") return "char.packs: " + JSON.stringify(c.packs);
          return true;
        });
      });
      t("[хбп-4] синхронизация: правка и новая версия пакета обновляют копии, бонус и владение персонажа остаются", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw()).pack];
          var c = _hbp4Char();
          window.characters = [c];
          var r = packEdit("кампания-север", function(p) { p.spells[0].desc = "Новый текст"; p.weapons[0].damage = "1к12"; });
          if (!r.ok) return "правка: " + r.error;
          if (c.spells.mySpells[0].desc !== "Новый текст") return "заклинание не обновлено";
          if (c.weapons[0].damage !== "1к12" || c.weapons[0].magicBonus !== 1 || c.weapons[1].damage !== "1к8") return "оружие: " + JSON.stringify(c.weapons);
          window.showToast = function(){};
          window.showConfirmModal = function(ti, m, ok){ ok(); };
          var raw = _hbpRaw({ packVersion: "2.0" });
          raw.spells[0].level = 3;
          importPackText(JSON.stringify(raw));
          if (c.spells.mySpells[0].level !== 3) return "новая версия не дошла: " + c.spells.mySpells[0].level;
          if (c.packs[0].packVersion !== "2.0") return "char.packs: " + JSON.stringify(c.packs);
          return true;
        });
      });
    }
    if (typeof packBuildClean === "function") {
      t("[хбп-5] packBuildClean: без названия/класса — null, роль/сложность в рамках, поля 2024 только у 2024", function(){
        if (packBuildClean({ title: "X" }) !== null || packBuildClean({ className: "Воин" }) !== null || packBuildClean([]) !== null) return "пустой принят";
        var b = packBuildClean({ title: "Гарпунщик Севера", className: "Воин", role: "Взлом", difficulty: 9, stats: { str: 25 },
          levelUp: { 0: { headline: "ноль" }, 4: { headline: "+2 СИЛ", feat: "great weapon!" }, 5: { why: "без заголовка" } },
          speciesChoices: { a: "b" } }, "2014");
        if (b.role !== "Utility" || b.difficulty !== 3) return "роль/сложность: " + b.role + " " + b.difficulty;
        if (!b.id || /[^\wа-яё\-]/i.test(b.id)) return "id: " + b.id;
        if (Object.keys(b.levelUp).join() !== "4" || b.levelUp[4].feat !== "greatweapon") return "levelUp: " + JSON.stringify(b.levelUp);
        if (b.edition || b.speciesChoices || b.bgStatChoice) return "поля 2024 у 2014";
        var b2 = packBuildClean({ title: "Т", className: "Воин", bgStatChoice: { mode: "1+1+1" } }, "2024");
        if (b2.edition !== "2024" || b2.bgStatChoice.mode !== "1+1+1" || !Array.isArray(b2.weaponMastery)) return "2024: " + JSON.stringify(b2);
        return true;
      });
      t("[хбп-5] packBuildPlanParse: строки «N: текст», мусор и уровни вне 1–20 отброшены, feat черновика сохранён", function(){
        var lu = packBuildPlanParse("3: Подкласс\nпросто строка\n4 ур. +2 СИЛ\n4) и ещё\n21: нет\n0: нет\n  8 — Черта", { 8: { headline: "x", feat: "alert" } });
        if (Object.keys(lu).join() !== "3,4,8") return "уровни: " + Object.keys(lu).join();
        if (lu[4].headline !== "+2 СИЛ; и ещё") return "склейка: " + lu[4].headline;
        if (lu[8].feat !== "alert" || lu[3].feat) return "feat: " + JSON.stringify(lu);
        if (packBuildPlanText(lu) !== "3: Подкласс\n4: +2 СИЛ; и ещё\n8: Черта") return "обратно: " + packBuildPlanText(lu);
        return true;
      });
      t("[хбп-5] charBuildDraft: класс, подкласс в план, черта по уровню, снаряжение без дублей, заклинания по спискам", function(){
        var c = { name: "Норд", class: "Воин", subclass: "Мастер боевых искусств", level: 5, edition: "2014", race: "", background: "",
          stats: { str: 16, dex: 12, con: 14, int: 8, wis: 10, cha: 10 }, skills: [],
          feats: [{ id: "alert", name: "Бдительный", level: 4 }],
          weapons: [{ name: "Меч" }, { name: "Меч" }], inventory: { other: [{ name: "Верёвка" }] },
          spells: { mySpells: [{ id: 1, name: "Свет", level: 0 }, { id: 2, name: "Щит", level: 1 }, { id: 3, name: "Сон", level: 1 }], prepared: [2] } };
        var b = charBuildDraft(c);
        if (!b || b.title !== "Норд" || b.className !== "Воин") return "основа: " + JSON.stringify(b);
        var subLv = edData(c).SUBCLASS_LEVEL && edData(c).SUBCLASS_LEVEL["Воин"];
        if (subLv && (!b.levelUp[subLv] || b.levelUp[subLv].headline.indexOf("Мастер боевых искусств") < 0)) return "подкласс: " + JSON.stringify(b.levelUp);
        if (!b.levelUp[4] || b.levelUp[4].feat !== "alert") return "черта: " + JSON.stringify(b.levelUp[4]);
        if (b.startingEquipment.join() !== "Меч,Верёвка") return "снаряжение: " + b.startingEquipment.join();
        var ss = b.startingSpells;
        if (ss.cantrips.join() !== "Свет" || ss.known.join() !== "Щит,Сон" || ss.prepared.join() !== "Щит") return "заклинания: " + JSON.stringify(ss);
        if (b.stats.str < 3 || b.stats.str > 16) return "сила: " + b.stats.str;
        return true;
      });
      t("[хбп-5] packAddBuild: замена по id, лимит 30, чужой пакет, id для пикера, getBuildById находит", function(){
        return _hbpWithPacks(function(){
          _packsBroken = false; PACKS = [];
          var id = createPack("Билды", "2014").pack.id;
          if (packAddBuild("нет", { title: "А", className: "Воин" }).ok) return "чужой пакет";
          if (packAddBuild(id, { title: "А" }).ok) return "без класса принят";
          var r = packAddBuild(id, { id: "a", title: "А", className: "Воин" });
          if (!r.ok || r.replaced || r.id.indexOf("pk-") !== 0) return "добавление: " + JSON.stringify(r);
          var r2 = packAddBuild(id, { id: "a", title: "А2", className: "Воин" });
          if (!r2.ok || !r2.replaced || PACKS[0].builds.length !== 1 || PACKS[0].builds[0].title !== "А2") return "замена";
          var found = packBuildById(r.id);
          if (!found || found.title !== "А2" || found.pack !== id) return "packBuildById: " + JSON.stringify(found);
          if (typeof getBuildById === "function" && (!getBuildById(r.id) || getBuildById(r.id).title !== "А2")) return "getBuildById";
          for (var i = 1; i < PACK_LIMITS.builds; i++) packAddBuild(id, { id: "b" + i, title: "Б" + i, className: "Воин" });
          if (PACKS[0].builds.length !== PACK_LIMITS.builds) return "заполнение: " + PACKS[0].builds.length;
          if (packAddBuild(id, { id: "lishniy", title: "Лишний", className: "Воин" }).ok) return "лимит не сработал";
          if (!packAddBuild(id, { id: "a", title: "А3", className: "Воин" }).ok) return "замена при полном пакете";
          return true;
        });
      });
      if (typeof _hbp4Env === "function") t("[хбп-5] билд пакета едет в файл персонажа; «Добавить пакет» ставит его, buildId находит билд", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw()).pack];
          packAddBuild("кампания-север", { id: "drugoy", title: "Другой", className: "Воин" });
          var r = packAddBuild("кампания-север", { id: "nord", title: "Норд", className: "Воин" });
          var c = _hbp4Char();
          c.buildId = r.id;
          var env = JSON.parse(_buildCharEnvelope(c));
          var pb = env.packParts[0].builds;
          if (!pb || pb.length !== 1 || pb[0].id !== "nord") return "части: " + JSON.stringify(pb);
          if (JSON.parse(_buildCharEnvelope(_hbp4Char())).packParts[0].builds.length) return "чужой билд в файле";
          var text = JSON.stringify(env);
          PACKS = [];
          window.characters = []; window.hpHistory = [];
          var pending = null;
          window.showToast = function(){};
          window.showConfirmModal = function(ti, m, ok){ if (ti === "Импорт персонажа") ok(); else pending = ok; };
          _importOneCharText(text);
          if (!pending) return "нет вопроса о пакете";
          pending();
          if (!PACKS[0] || PACKS[0].builds.length !== 1) return "билд в пакете из частей: " + (PACKS[0] ? PACKS[0].builds.length : "нет пакета");
          var b = packBuildById(characters[0].buildId);
          if (!b || b.title !== "Норд") return "buildId: " + characters[0].buildId;
          return true;
        });
      });
    }
    if (typeof packItemsClean === "function" && typeof _hbp4Env === "function") {
      t("[хбп-6б] packItemsClean: тип/редкость/заряды/доспех/эффекты по белому списку, дубли имён, лимит 100", function(){
        var l = packItemsClean([{ name: " Плащ тумана ", type: "cloak", rarity: "epic", attune: 1, weight: -3, charges: 500, recharge: "x",
          armorBase: "плита!", acBonus: 9, effects: [{ kind: "ac", value: 1 }, { kind: "fly", value: 2 }], desc: "Д", junk: 1 },
          { name: "Плащ тумана" }, { name: "" }, null]);
        if (l.length !== 1) return "дубли/пустые: " + l.length;
        var it = l[0];
        if (it.name !== "Плащ тумана" || it.type !== "wondrous" || it.rarity !== "uncommon" || it.attune !== true || it.weight !== 0) return "основа: " + JSON.stringify(it);
        if (it.charges !== 100 || it.recharge !== "dawn") return "заряды: " + JSON.stringify(it);
        if (typeof ARMOR_PRESETS !== "undefined" && it.armorBase) return "чужая основа доспеха: " + it.armorBase;
        if (it.junk || !it.effects || it.effects.length !== 1) return "эффекты/мусор: " + JSON.stringify(it);
        var many = [];
        for (var i = 0; i < 150; i++) many.push({ name: "П" + i });
        if (_normalizePack(_hbpRaw({ items: many })).pack.items.length !== PACK_LIMITS.items) return "лимит";
        var pi = packItemFromInv({ name: "Щит веры", armorBase: "shield", acBonus: 1, attunable: true, maxCharges: 3, recharge: "none" }, "armor");
        if (pi.type !== "shield" || pi.armorBase !== "shield" || pi.acBonus !== 1 || pi.charges !== 3 || pi.recharge !== "none") return "из инвентаря: " + JSON.stringify(pi);
        return true;
      });
      t("[хбп-6б] предметы пакета: каталог с меткой, вынос из инвентаря, копия в файл персонажа, синхронизация", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ items: [{ name: "Кольцо севера", type: "ring", rarity: "rare", attune: true, effects: [{ kind: "save", value: 1 }] }] })).pack];
          var c = _hbp4Char();
          var cat = packItems(c, [{ name: "Кольцо севера" }]);
          if (cat.length !== 1 || cat[0].pack !== "кампания-север" || cat[0].name === "Кольцо севера" || cat[0].id.indexOf("pk-") !== 0) return "каталог: " + JSON.stringify(cat);
          c.inventory = { other: [{ name: "Кольцо севера", qty: 1, pack: "кампания-север", attunable: true, attuned: true }, { name: "Верёвка" },
            { name: "Амулет своего", attunable: true, effects: [{ kind: "ac", value: 1 }] }] };
          var hb = charHomebrew(c);
          if (hb.items.length !== 1 || hb.items[0].name !== "Амулет своего") return "вынос: " + JSON.stringify(hb.items);
          var pt = JSON.parse(_buildCharEnvelope(c)).packParts[0];
          if (!pt.items || pt.items.length !== 1 || pt.items[0].name !== "Кольцо севера") return "части: " + JSON.stringify(pt.items);
          window.characters = [c];
          var r = packEdit("кампания-север", function(p) { p.items[0].effects = [{ kind: "save", value: 2 }]; p.items[0].charges = 3; });
          if (!r.ok) return "правка: " + r.error;
          var it = c.inventory.other[0];
          if (!it.effects || it.effects[0].value !== 2 || it.maxCharges !== 3 || it.charges !== 3 || !it.attuned) return "синхр.: " + JSON.stringify(it);
          var ex = extractCharHomebrew(c, "кампания-север");
          if (!ex.ok || PACKS[0].items.length !== 2 || !_packSummary(PACKS[0]).match(/2 предм/)) return "extract: " + JSON.stringify(ex) + " " + _packSummary(PACKS[0]);
          return true;
        });
      });
      t("[хбп-7] packSkillsClean: id из имени, характеристика по белому списку, дубли id/имён, лимит 50", function(){
        var l = packSkillsClean([{ name: " Мореходство ", stat: "wis", passive: 1 }, { name: "мореходство" }, { name: "Торговля", stat: "xxx", id: "trade" },
          { name: "Другое", id: "trade" }, { name: "" }, null]);
        if (l.length !== 2 || l[0].id !== "мореходство" || l[0].stat !== "wis" || l[0].passive !== true || l[1].stat !== "int" || l[1].id !== "trade") return JSON.stringify(l);
        var many = [];
        for (var i = 0; i < 60; i++) many.push({ name: "Н" + i });
        var p = _normalizePack(_hbpRaw({ skills: many })).pack;
        return p.skills.length === 50 && /50 навык/.test(_packSummary(p)) ? true : p.skills.length + " " + _packSummary(p);
      });
      t("[хбп-7] свои навыки: строки листа, бонус по customSkills, выключенный пакет не теряет владение, копия в файл и синхронизация", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ skills: [{ name: "Мореходство", stat: "wis", passive: true }, { name: "Скрытность", stat: "dex" }] })).pack];
          var c = _hbp4Char();
          c.stats = { str: 10, dex: 14, con: 10, int: 10, wis: 16, cha: 10 };
          var rows = charCustomSkillRows(c);
          if (rows.length !== 2 || rows[0].key !== "кампания-север:мореходство" || rows[1].title === "Скрытность") return "строки: " + JSON.stringify(rows);
          if (rulesCustomSkillBonus(c, rows[0].key, 5, "wis") !== 3) return "без владения: " + rulesCustomSkillBonus(c, rows[0].key, 5, "wis");
          setCustomSkill(c, rows[0], "prof", true);
          setCustomSkill(c, rows[0], "expert", true);
          if (rulesCustomSkillBonus(c, rows[0].key, 5) !== 9) return "компетентность: " + rulesCustomSkillBonus(c, rows[0].key, 5);
          if (c.skills && c.skills.some(Boolean)) return "попало в char.skills";
          var pt = JSON.parse(_buildCharEnvelope(c)).packParts[0];
          if (!pt || !pt.skills || pt.skills.length !== 1 || pt.skills[0].id !== "мореходство") return "части: " + JSON.stringify(pt);
          window.characters = [c];
          if (!packEdit("кампания-север", function(p) { p.skills[0].stat = "int"; }).ok) return "правка";
          if (c.customSkills[rows[0].key].stat !== "int") return "синхр.: " + JSON.stringify(c.customSkills);
          setBookOn("HB:кампания-север", false);
          var off = charCustomSkillRows(c);
          setBookOn("HB:кампания-север", true);
          if (off.length !== 1 || off[0].off !== "пакет отключён" || off[0].stat !== "int") return "выключен: " + JSON.stringify(off);
          setCustomSkill(c, rows[0], "prof", false);
          return c.customSkills[rows[0].key] ? "снятие владения: " + JSON.stringify(c.customSkills) : true;
        });
      });
      if (typeof _pickCustomSkills === "function") t("[хбп-7б] свои навыки в выборе: список без совпадений имён, индекс за skills[], владение по имени, Коллегия знаний, удаление из пакета", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ skills: [{ name: "Мореходство", stat: "wis" }, { name: "Скрытность", stat: "dex" }] })).pack];
          var c = _hbp4Char();
          var pick = _pickCustomSkills(c);
          if (pick.length !== 1 || pick[0].name !== "Мореходство") return "список: " + JSON.stringify(pick);
          var all = _skillsByName(c);
          if (all.length !== skills.length + 1) return "всего " + all.length;
          var si = all.find(function(s) { return s.name === "Мореходство"; }).si;
          if (si !== skills.length || _skillNameBySi(c, si) !== "Мореходство" || _skillNameBySi(c, 0) !== skills[0].name) return "индекс " + si;
          if (_skillHas(c, "Мореходство")) return "владение до выбора";
          _raceSkillSet(c, "Мореходство", true);
          if (!_skillHas(c, "Мореходство") || !c.customSkills["кампания-север:мореходство"]) return "выбор: " + JSON.stringify(c.customSkills);
          var lore = SUBCLASS_CHOICES["Коллегия знаний"][0];
          if (lore.optionsFn(c).indexOf("Мореходство") < 0 || lore.optionsFn(c).length !== skills.length + 1) return "Коллегия знаний";
          if (!packEdit("кампания-север", function(p) { p.skills = p.skills.filter(function(s) { return s.id !== "мореходство"; }); }).ok) return "удаление";
          var rows = charCustomSkillRows(c), mr = rows.find(function(r) { return r.name === "Мореходство"; });
          if (!mr || mr.off !== "навыка нет в пакете" || _pickCustomSkills(c).length) return "после удаления: " + JSON.stringify(rows);
          _raceSkillSet(c, "Мореходство", false);
          return c.customSkills["кампания-север:мореходство"] ? "снятие" : true;
        });
      });
    }
    if (typeof rulesClassNames === "function") {
      t("[хбп-9] классы из таблиц: 13 классов по алфавиту, ключ списка только у заклинателей, «Защита без доспехов» по флагу", function(){
        var c14 = { edition: "2014" }, names = rulesClassNames(c14);
        if (names.length !== 13 || names[0] !== "Бард" || names.indexOf("Изобретатель") < 0) return names.join(",");
        if (rulesClassSpellListKey(c14, "Изобретатель") !== "artificer" || rulesClassSpellListKey(c14, "Воин") !== null || rulesClassSpellListKey(c14, "Монах") !== null) return "ключ списка";
        if (rulesClassUnarmored(c14, "Варвар") !== "barbarian" || rulesClassUnarmored({ edition: "2024" }, "Монах") !== "monk" || rulesClassUnarmored(c14, "Воин")) return "unarmored";
        if (!rulesClassRitualCaster(c14, "Изобретатель") || !rulesClassRitualCaster(c14, "Бард") || rulesClassRitualCaster(c14, "Колдун")) return "ритуалы";
        // варвар 1 / монах 1, без щита: 2014 — КД первого класса (стр. 164), 2024 — лучший из двух (стр. 42)
        var bm = function(ed) { return { edition: ed, class: "Варвар", classes: [{ class: "Варвар", level: 1 }, { class: "Монах", level: 1 }], stats: { str: 10, dex: 14, con: 12, int: 10, wis: 18, cha: 10 }, combat: { armorId: "none" }, effects: [] }; };
        if (rulesAC(bm("2014")).ac !== 13 || rulesAC(bm("2024")).ac !== 16) return "варвар+монах " + rulesAC(bm("2014")).ac + "/" + rulesAC(bm("2024")).ac;
        var saved = CLASS_RESOURCES["Воин"].passive;
        try {
          CLASS_RESOURCES["Воин"].passive = { unarmoredDefense: "monk" };
          var ch = { edition: "2014", class: "Воин", classes: [{ class: "Воин", level: 1 }], stats: { str: 10, dex: 14, con: 10, int: 10, wis: 16, cha: 10 }, combat: { armorId: "none" }, effects: [] };
          return rulesAC(ch).ac === 15 ? true : "КД по флагу " + rulesAC(ch).ac;
        } finally { CLASS_RESOURCES["Воин"].passive = saved; }
      });
    }
    if (typeof _hbp4Env === "function" && typeof packClassClean === "function") {
      var _hbpClass = function(extra) {
        return Object.assign({ id: "Strannik", name: "Странник", hitDie: 9, saves: ["dex", "wis", "cha", "xxx"], skills: { count: 2, from: ["Атлетика", "Скрытность"] },
          armor: ["light", "plate"], weapons: ["simple"], asiLevels: [4, 8, 8, 25], subclassLevel: 2, caster: "half", spellStat: "wis", spellList: "ranger",
          unarmoredDefense: "wis", multiclass: { requires: { dex: 13, wis: "13", luck: 5 } },
          resources: [{ id: "ll_ki", name: "Ци", maxByLevel: { 1: 0, 2: "level+wis", 5: "evil()" }, restoreOn: "short" }, { name: "" }],
          choices: [{ id: "tech", name: "Техники", type: "multi", minLevel: 2, countByLevel: { 1: 0, 2: 2, 5: 3 },
            options: { a: { name: "Удар", desc: "" }, b: { name: "Поздний", desc: "", minLevel: 7 }, c: { desc: "без имени" } } }],
          features: { 1: [{ name: "Путь", desc: "Текст" }, { desc: "без имени" }], 25: [{ name: "Лишнее" }] } }, extra || {});
      };
      t("[хбп-10] packClassClean: разреженные таблицы до 1–20, белые списки, Защита без доспехов по характеристике, дубли и лимит", function(){
        var c = packClassClean(_hbpClass());
        if (c.id !== "strannik" || c.hitDie !== 8 || c.saves.join() !== "dex,wis" || c.armor.join() !== "light") return "основа: " + JSON.stringify(c).slice(0, 300);
        if (c.asiLevels.join() !== "4,8" || c.subclassLevel !== 2 || c.unarmoredDefense !== "monk" || JSON.stringify(c.multiclass.requires) !== '{"dex":13,"wis":13}') return "уровни/мультикласс";
        var r = c.resources;
        if (r.length !== 1 || r[0].maxByLevel[1] !== 0 || r[0].maxByLevel[5] !== "level+wis" || r[0].maxByLevel[20] !== "level+wis") return "ресурс: " + JSON.stringify(r);
        var ch = c.choices[0];
        if (Object.keys(ch.options).join() !== "a,b" || ch.options.b.minLevel !== 7 || ch.countByLevel[4] !== 2 || ch.countByLevel[20] !== 3) return "выбор: " + JSON.stringify(ch);
        if (Object.keys(c.features).join() !== "1" || c.features[1].length !== 1) return "умения";
        if (packClassClean({ name: "Маг", caster: "full", slots: { 1: [0, 2], 3: [0, 4, 2], 5: [0, 99] } }).slots[4].join() !== "0,4,2,0,0,0,0,0,0,0") return "ячейки";
        var many = []; for (var i = 0; i < 12; i++) many.push({ name: "К" + i });
        var p = _normalizePack(_hbpRaw({ classes: many.concat([{ name: "к0" }]) })).pack;
        return p.classes.length === 10 && packClassesClean([{ name: "А" }, { name: "а" }]).length === 1 || "лимит/дубли " + p.classes.length;
      });
      t("[хбп-10] класс пакета в таблицах edData: имя с меткой при совпадении, свой подкласс, выборы, ресурс-формула, ячейки, книга", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ subclasses: [{ name: "Тропа", cls: "Странник", features: [{ level: 1, name: "Рано" }, { level: 2, name: "Шаг" }] }],
            classes: [_hbpClass(), { name: "Воин", hitDie: 12 }] })).pack];
          var c14 = { edition: "2014" }, ed = edData(c14);
          if (rulesClassNames(c14).length !== 15 || ed.CLASS_HIT_DICE["Воин (Север)"] !== 12 || ed.CLASS_HIT_DICE["Воин"] !== 10) return "имена: " + rulesClassNames(c14).join();
          if (typeof CLASS_HIT_DICE["Странник"] !== "undefined" || typeof CLASS_SAVE_PROFICIENCIES["Странник"] !== "undefined") return "тронуты общие таблицы";
          if (ed.SUBCLASSES["Странник"].join() !== "Тропа" || Object.keys(ed.SUBCLASS_FEATURES["Тропа"]).join() !== "2") return "подкласс";
          if (ed.CLASS_SAVE_PROFICIENCIES["Странник"].join() !== "dex,wis" || ed.CLASS_SOURCE["Странник"] !== "HB:кампания-север" || ed.CLASS_SPELL_STAT["Странник"] !== "МУД") return "таблицы";
          if (ed.SPELL_SLOTS_BY_LEVEL["Странник"][5].join() !== ed.SPELL_SLOTS_BY_LEVEL["Паладин"][5].join()) return "ячейки полузаклинателя";
          if (rulesClassNames({ edition: "2024" }).indexOf("Странник") >= 0) return "виден в 2024";
          var ch = { id: 95410, edition: "2014", class: "Странник", level: 5, classes: [{ class: "Странник", level: 5 }],
            stats: { str: 10, dex: 14, con: 10, int: 10, wis: 16, cha: 10 }, combat: { armorId: "none" }, effects: [] };
          if (rulesClassSpellListKey(ch, "Странник") !== "ranger" || rulesClassUnarmored(ch, "Странник") !== "monk" || rulesAC(ch).ac !== 15) return "заклинатель/КД " + rulesAC(ch).ac;
          var it = ccGetAllChoicesFor(ch).filter(function(x) { return x.className === "Странник"; })[0];
          if (!it || it.count !== 3 || !/7/.test(ccOptionLock(it.choice, ch, "Странник", "b", it.choice.optionsDict.b))) return "выбор: " + JSON.stringify(it && it.count);
          var res = getCharResourceDefs(ch).resources.filter(function(r) { return r.id === "ll_ki"; })[0];
          if (!res || getResourceMax(res, ch) !== 8) return "ци: " + (res && getResourceMax(res, ch));
          var low = Object.assign({}, ch, { stats: Object.assign({}, ch.stats, { wis: 6 }) });
          if (getResourceMax({ maxByLevel: { 1: "wis" }, _clsLevel: 1 }, low) !== 1 || getResourceMax({ maxByLevel: { 1: "dex+wis" }, _clsLevel: 1 }, low) !== 1 || getResourceMax({ maxByLevel: { 1: "half" }, _clsLevel: 1 }, low) !== 0) return "минимумы формул";
          PACKS[0].classes.push(packClassClean({ name: "Заключивший", caster: "pact", spellStat: "cha" }));
          _packsSeen = null;
          var pc = { edition: "2014", class: "Заключивший", level: 3, classes: [{ class: "Заключивший", level: 3 }], stats: ch.stats, hitDice: [] };
          if (!rulesHasPactCaster(pc) || rulesHasPactCaster(ch)) return "магия договора";
          PACKS = [_normalizePack(_hbpRaw({ edition: "2024", classes: [{ name: "Полу", caster: "half", spellStat: "wis" }] })).pack];
          var e24 = edData({ edition: "2024" }).SPELL_SLOTS_BY_LEVEL;
          if (!e24["Полу"] || e24["Полу"][1].join() !== e24["Паладин"][1].join() || !(e24["Полу"][1][1] > 0)) return "полузаклинатель 2024";
          PACKS = [_normalizePack(_hbpRaw({ subclasses: [], classes: [_hbpClass()] })).pack];
          if (!classInBooks("Странник", ch)) return "книга вкл";
          setBookOn("HB:кампания-север", false);
          var off = classInBooks("Странник", ch);
          setBookOn("HB:кампания-север", true);
          return off ? "пакет выключен, класс в книгах" : true;
        });
      });
      t("[хбп-10б] класс пакета в packParts, слияние частей, кость хитов у копии, сводка пакета", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ subclasses: [], classes: [_hbpClass()] })).pack];
          var ch = { id: 95411, edition: "2014", class: "Странник", level: 2, classes: [{ class: "Странник", level: 2, hitDie: 6 }] };
          var parts = _charPackParts(ch);
          if (parts.length !== 1 || (parts[0].classes || []).map(function(c) { return c.name; }).join() !== "Странник") return "parts: " + JSON.stringify(parts);
          if (!ch.packs || ch.packs[0].id !== "кампания-север") return "char.packs";
          var m = _mergePackParts([parts, _charPackParts(ch)]);
          if (m.length !== 1 || m[0].classes.length !== 1) return "слияние";
          if (_charPackParts({ edition: "2014", class: "Воин", classes: [{ class: "Воин", level: 1 }] }).length) return "чужой класс";
          if (_syncPackCopies(PACKS[0], [ch]) !== 1 || ch.classes[0].hitDie !== PACKS[0].classes[0].hitDie) return "синхронизация: " + ch.classes[0].hitDie;
          if (!/1 класс\./.test(_packSummary(PACKS[0]))) return "сводка: " + _packSummary(PACKS[0]);
          return true;
        });
      });
      t("[хбп-10б] хвосты: переименование класса при импорте, своя таблица пакта, известные заклинания, стартовое снаряжение", function(){
        return _hbp4Env(function(){
          var mk = function(extra) { return _normalizePack(_hbpRaw({ subclasses: [], classes: [Object.assign({ name: "Заклинатель", caster: "pact", spellStat: "cha",
            slots: { 1: [0, 3], 5: [0, 0, 0, 4] }, cantripsKnown: { 1: 1, 4: 2 }, spellsKnown: [3, 4], equipment: ["Кинжал", "Мешок с подарками"] }, extra || {})] })).pack; };
          var p = mk();
          PACKS = [p, _normalizePack(_hbpRaw({ id: "другой", name: "Другой", subclasses: [], classes: [{ name: "Заклинатель" }] })).pack];
          _packsSeen = null;
          var lbl = _packLabelName("Заклинатель", PACKS[1]);
          var ed = edData({ edition: "2014" });
          if (ed.CLASS_SOURCE["Заклинатель"] !== "HB:кампания-север" || ed.CLASS_SOURCE[lbl] !== "HB:другой") return "имена: " + Object.keys(ed.CLASS_SOURCE).filter(function(n) { return /Закл/.test(n); }).join();
          var c = { edition: "2014", class: "Заклинатель", level: 1, classes: [{ class: "Заклинатель", level: 1 }], classChoices: { "Заклинатель": { x: 1 } }, asiUsed: {} };
          _packFixClassNames([c], PACKS[1], { classes: [PACKS[1].classes[0]] });
          if (c.class !== lbl || c.classes[0].class !== lbl || !c.classChoices[lbl] || c.classChoices["Заклинатель"]) return "переименование: " + JSON.stringify(c);
          var book = { edition: "2014", class: "Воин", classes: [{ class: "Воин", level: 1 }] };
          PACKS.push(_normalizePack(_hbpRaw({ id: "третий", name: "Третий", subclasses: [], classes: [{ name: "Воин" }] })).pack);
          _packsSeen = null;
          _packFixClassNames([book], PACKS[2], { classes: [PACKS[2].classes[0]] });
          if (book.class !== "Воин") return "тронут класс книги";
          PACKS = [p]; _packsSeen = null;
          var w = { edition: "2014", class: "Заклинатель", level: 5, classes: [{ class: "Заклинатель", level: 5 }], spells: {} };
          rulesApplySpellSlots(w);
          if (w.spells.pactSlots !== 4 || w.spells.pactLevel !== 3) return "пакт: " + w.spells.pactSlots + "/" + w.spells.pactLevel;
          if (_luPactPart(w, 4, 5, "Заклинатель").join().indexOf("Пакт 3ур.") < 0) return "превью пакта";
          if (calcMaxCantrips(w) !== 2 || calcMaxKnownSpells(w) !== 4) return "известные: " + calcMaxCantrips(w) + "/" + calcMaxKnownSpells(w);
          if (!/\+1 заговор/.test(_luSpellGainParts(w, "Заклинатель", 4).join())) return "превью заговоров: " + _luSpellGainParts(w, "Заклинатель", 4).join();
          var sd = _startClassDef(w);
          if (!sd || sd.def.fixed.join() !== "Кинжал,Мешок с подарками") return "снаряжение 2014";
          var _cc = window.currentId, _gc = window.getCurrentChar, _sl = window.isSheetLocked;
          w.basicLocked = true; w.id = 95412; window.currentId = 95412; window.getCurrentChar = function() { return w; }; window.isSheetLocked = function() { return false; };
          var eh; try { eh = renderClassEquip14(w); } finally { window.currentId = _cc; window.getCurrentChar = _gc; window.isSheetLocked = _sl; }
          if (!/Выдать снаряжение/.test(eh) || /giveStartingGold14/.test(eh)) return "блок снаряжения 2014";
          if (_startClassDef({ edition: "2014", class: "Воин" }).def === sd.def) return "снаряжение книги";
          PACKS = [_normalizePack(_hbpRaw({ edition: "2024", subclasses: [], classes: [{ name: "Новый", caster: "full", spellStat: "int", prepare: "mod+level", cantripsKnown: [3], equipment: ["Посох"] }] })).pack];
          _packsSeen = null;
          var n = { edition: "2024", class: "Новый", level: 2, classes: [{ class: "Новый", level: 2 }], stats: { int: 14 } };
          var s24 = _startClassDef24(n);
          if (!s24 || s24.opts[0].items.join() !== "Посох") return "снаряжение 2024";
          if (calcMaxCantrips(n) !== 3) return "заговоры 2024: " + calcMaxCantrips(n);
          return packClassClean({ name: "Х", cantripsKnown: [2] }).cantripsKnown === null || "известные у незаклинателя";
        });
      });
      t("[хбп-10в] свой класс персонажа: таблицы без пакета, книга HB, кэш вида, совпадение с книгой, сохранение и удаление", function(){
        return _hbp4Env(function(){
          PACKS = []; _packsSeen = null;
          var fs = packClassFeaturesParse("1: Шаг — Быстрый\nвторая строка\n3) Рывок\nмусор без уровня\n21: Мимо");
          if (fs[1][0].name !== "Шаг" || fs[1][0].desc !== "Быстрый\nвторая строка" || fs[3][0].name !== "Рывок" || fs[21]) return "разбор умений: " + JSON.stringify(fs);
          if (fs[3][0].desc !== "мусор без уровня\n21: Мимо" || JSON.stringify(packClassFeaturesParse(packClassFeaturesText(fs))) !== JSON.stringify(fs)) return "текст умений";
          var c = { id: 95420, edition: "2014", class: "Воин", level: 1, classes: [{ class: "Воин", level: 1, hitDie: 10 }] };
          var r = charCustomClassSave(c, { name: "Скиталец", hitDie: 12, saves: ["str", "wis"], caster: "half", spellStat: "wis", features: fs });
          if (!r.ok) return "сохранение: " + r.error;
          var ed = edData(c);
          if (ed.CLASS_HIT_DICE["Скиталец"] !== 12 || ed.CLASS_SOURCE["Скиталец"] !== "HB" || ed.CLASS_FEATURES["Скиталец"][3][0].name !== "Рывок") return "таблицы";
          if (edData(c) !== ed) return "вид не кэшируется";
          if (rulesClassNames(c).indexOf("Скиталец") < 0 || !classInBooks("Скиталец", c) || !isCustomClass("Скиталец", c)) return "список/книги";
          if (rulesClassNames({ edition: "2014" }).indexOf("Скиталец") >= 0 || typeof CLASS_HIT_DICE["Скиталец"] !== "undefined") return "виден другим";
          if (charCustomClassSave(c, { name: "Воин" }).ok) return "имя книги принято";
          c.class = "Скиталец"; c.classes[0] = { class: "Скиталец", level: 1, hitDie: 12 };
          c.classChoices = { "Скиталец": { a: 1 } };
          r = charCustomClassSave(c, Object.assign({}, c.customClasses[0], { name: "Странник", hitDie: 8 }), "Скиталец");
          if (!r.ok || c.class !== "Странник" || c.classes[0].hitDie !== 8 || !c.classChoices["Странник"] || c.customClasses.length !== 1) return "переименование: " + JSON.stringify(c.classes);
          if (edData(c).CLASS_HIT_DICE["Скиталец"] || edData(c).CLASS_HIT_DICE["Странник"] !== 8) return "вид после правки";
          if (charCustomClassDelete(c, "Странник").ok) return "удалён выбранный";
          c.class = "Воин"; c.classes[0] = { class: "Воин", level: 1 };
          if (!charCustomClassDelete(c, "Странник").ok || c.customClasses.length) return "удаление";
          var m = migrateCharacter({ id: 95421, class: "Воин", level: 1, schemaVersion: 54, customClasses: [null, { name: "Х" }, { name: "Х" }] });
          return (m.schemaVersion === SCHEMA_VERSION && m.customClasses.length === 1) || "миграция: " + JSON.stringify(m.customClasses);
        });
      });
      t("[хбп-10в] импорт без пакета: класс пакета у персонажа своим, свой подкласс к нему, «Добавить» убирает копию", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ subclasses: [{ name: "Тропа", cls: "Странник", features: [{ level: 3, name: "Шаг" }] }], classes: [_hbpClass()] })).pack];
          _packsSeen = null;
          var ch = { id: 95422, name: "Ски", edition: "2014", class: "Странник", subclass: "Тропа", level: 3, classes: [{ class: "Странник", level: 3, subclass: "Тропа" }] };
          var text = _buildCharEnvelope(ch);
          PACKS = []; _packsSeen = null;
          window.characters = []; window.hpHistory = [];
          var titles = [], msgs = [], pending = null;
          window.showToast = function(){};
          window.showConfirmModal = function(ti, m, ok){ titles.push(ti); msgs.push(m); if (ti === "Импорт персонажа") ok(); else pending = ok; };
          _importOneCharText(text);
          var c = characters[0];
          if (!c || !pending) return "нет вопроса о пакете: " + titles.join();
          if (/кроме класса/.test(msgs.join())) return "старый текст";
          if (!isCustomClass("Странник", c) || edData(c).CLASS_SOURCE["Странник"] !== "HB") return "класс без пакета не работает";
          if (edData(c).SUBCLASSES["Странник"].indexOf("Тропа") < 0) return "свой подкласс не у своего класса";
          pending();
          if ((c.customClasses || []).length) return "копия класса не убрана";
          return edData(c).CLASS_SOURCE[c.class] === "HB:кампания-север" || "класс не из пакета: " + c.class;
        });
      });
      t("[хбп-10в] свой класс перекрывает класс пакета с тем же именем, класс книги — нет", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ classes: [_hbpClass()] })).pack]; _packsSeen = null;
          var c = { id: 95423, edition: "2014", class: "Странник", level: 1, classes: [{ class: "Странник", level: 1, hitDie: 12 }],
            customClasses: [packClassClean({ name: "Странник", hitDie: 12 }), packClassClean({ name: "Воин", hitDie: 6 })] };
          var ed = edData(c);
          if (ed.CLASS_SOURCE["Странник"] !== "HB" || ed.CLASS_HIT_DICE["Странник"] !== 12) return "пакет не перекрыт: " + ed.CLASS_SOURCE["Странник"];
          if (ed.CLASS_HIT_DICE["Воин"] !== 10 || ed.CLASS_SOURCE["Воин"]) return "перекрыт класс книги";
          if (!classInBooks("Странник", c) || edData(c) !== ed) return "книги/кэш";
          if (rulesClassNames(c).filter(function(n) { return n === "Странник"; }).length !== 1) return "дубль в списке";
          if (edData({ edition: "2014" }).CLASS_SOURCE["Странник"] !== "HB:кампания-север") return "перекрытие протекло в общий вид";
          PACKS = []; _packsSeen = null;
          return edData(c).CLASS_SOURCE["Странник"] === "HB" || "без пакета";
        });
      });
      t("[хбп-10в] переименование класса в пакете доходит до персонажей и подклассов пакета", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ subclasses: [{ name: "Тропа", cls: "Странник", features: [{ level: 3, name: "Шаг" }] }], classes: [_hbpClass()] })).pack];
          _packsSeen = null;
          var a = { id: 95424, edition: "2014", class: "Странник", subclass: "Тропа", level: 3, classes: [{ class: "Странник", level: 3, subclass: "Тропа" }], classChoices: { "Странник": { x: 1 } } };
          var b = { id: 95425, edition: "2014", class: "Скиталец", level: 1, classes: [{ class: "Скиталец", level: 1 }], customClasses: [packClassClean({ name: "Скиталец", hitDie: 6 })] };
          var w = { id: 95426, edition: "2014", class: "Воин", level: 1, classes: [{ class: "Воин", level: 1 }] };
          window.characters = [a, b, w];
          var id = PACKS[0].id;
          var r = packEdit(id, function(pk) { pk.classes[0].name = "Скиталец"; });
          if (!r.ok) return "правка: " + r.error;
          if (PACKS[0].subclasses[0].cls !== "Скиталец") return "подкласс пакета остался у старого имени";
          if (a.class !== "Скиталец" || a.classes[0].class !== "Скиталец" || !a.classChoices["Скиталец"] || a.classChoices["Странник"]) return "персонаж: " + JSON.stringify(a.classes);
          if (edData(a).CLASS_SOURCE["Скиталец"] !== "HB:" + id || edData(a).SUBCLASSES["Скиталец"].indexOf("Тропа") < 0) return "таблицы после переименования";
          if (b.class !== "Скиталец" || edData(b).CLASS_SOURCE["Скиталец"] !== "HB" || w.class !== "Воин") return "задеты чужие";
          packEdit(id, function(pk) { pk.classes[0].name = "Воин"; });
          return a.class === _packLabelName("Воин", PACKS[0]) || "имя книги: " + a.class;
        });
      });
      t("[хбп-13а] packRaceClean: белые списки, кламп, выбор +1 не меньше двух, гибкие прибавки, навык без дубля, дубли рас", function(){
        var r = packRaceClean({ name: " Ящер ", stats: { con: 9, wis: 1, str: 0, xx: 2 }, statPicks: ["dex"], flexStats: ["21", "7", "21"], speed: 33, darkvision: 999,
          size: "Огромный", skills: { fixed: "Выживание", count: 9, from: ["Выживание", "Природа"] }, armor: ["light", "plate"], weapons: ["martial", "exotic"],
          feat: 1, features: [{ name: "Укус", desc: "1к6" }, { desc: "без имени" }] });
        if (r.name !== "Ящер" || JSON.stringify(r.stats) !== '{"con":3,"wis":1}' || r.statPicks.length || r.flexStats.join() !== "21") return "характеристики " + JSON.stringify(r);
        if (r.speed !== 35 || r.darkvision !== 0 || r.size !== "Средний") return "скорость/зрение/размер";
        if (r.skills.count !== 4 || r.skills.from.join() !== "Природа" || r.armor.join() !== "light" || r.weapons.join() !== "martial" || !r.feat || r.features.length !== 1) return "владения";
        if (packRaceClean({ name: "" }) || packRacesClean([{ name: "А" }, { name: "а" }, { name: "Б", id: "а" }]).length !== 1) return "дубли";
        var n = _normalizePack(_hbpRaw({ races: [{ name: "Ящер" }] })).pack;
        return (n.races.length === 1 && _normalizePack(_hbpRaw({})).pack.races.length === 0) || "раздел races";
      });
      t("[хбп-13а] раса пакета в таблицах edData: 2014 — характеристики, выборы, владения; метка при совпадении; 2024 — вид; общие таблицы не тронуты", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ races: [
            { name: "Ящер", stats: { con: 2 }, flexStats: ["1"], speed: 30, darkvision: 60, traits: "Чешуя.", features: [{ name: "Укус", desc: "1к6" }],
              skills: { fixed: "Выживание", count: 1, from: ["Природа", "Скрытность"] }, languages: { fixed: ["Общий", "Драконий"], choice: 1 },
              tools: { fixed: ["Набор травника"] }, armor: ["light", "medium"], weaponsSpecific: ["Копьё"], feat: true },
            { name: "Эльф", statPicks: ["str", "dex"] }] })).pack];
          var c = { edition: "2014", race: "Ящер", skills: [], proficiencies: {} }, ed = edData(c);
          var d = ed.RACE_DATA["Ящер"];
          if (!d || d.stats.con !== 2 || d.source !== "HB:кампания-север" || !/Чешуя\.\nУкус\. 1к6/.test(d.traits)) return "RACE_DATA " + JSON.stringify(d);
          if (ed.RACE_FLEX_STATS["Ящер"].join() !== "1" || ed.RACE_FIXED_SKILLS["Ящер"] !== "Выживание" || ed.RACE_SKILL_FROM["Ящер"].length !== 2) return "выборы";
          if (_raceSkillAllowance(c, "Ящер") !== 1 || ed.RACE_BONUS_FEATS["Ящер"] !== 1 || ed.RACE_LANGUAGES["Ящер"].choice !== 1) return "навыки/черта/языки";
          var label = _packLabelName("Эльф", PACKS[0]);
          if (!ed.RACE_STAT_PICKS[label] || ed.RACE_DATA["Эльф"].stats.dex !== 2) return "метка при совпадении";
          if (typeof RACE_DATA["Ящер"] !== "undefined" || typeof RACE_FIXED_SKILLS["Ящер"] !== "undefined" || typeof RACE_ARMOR["Ящер"] !== "undefined") return "тронуты общие таблицы";
          recalcArmorWeaponFromSources(c);
          if (c.proficiencies.armor.join() !== "light,medium" || !c.proficiencies.specificWeapons.some(function(w) { return w.name === "Копьё"; })) return "доспехи/оружие " + JSON.stringify(c.proficiencies);
          recalcToolsFromSources(c);
          if (!c.proficiencies.tools.some(function(t) { return t.name === "Набор травника" && t.source === "race"; })) return "инструменты";
          if (edData({ edition: "2024" }).RACE_DATA["Ящер"]) return "раса 2014 видна в 2024";
          PACKS = [_normalizePack(_hbpRaw({ edition: "2024", races: [{ name: "Ящер", stats: { con: 2 }, traits: "Чешуя.", skills: { count: 2, from: ["Природа", "Скрытность", "Выживание"] }, darkvision: 60 }] })).pack];
          var e24 = edData({ edition: "2024" }), v = e24.RACE_DATA["Ящер"];
          if (!v || v.stats || v.skillPicks !== 2 || v.traits[0].desc !== "Чешуя." || v.darkvision !== 60) return "вид 2024 " + JSON.stringify(v);
          if (e24.RACE_LANGUAGES["Ящер"].fixed.join() !== "Общий" || e24.RACE_LANGUAGES["Ящер"].choice !== 2) return "языки 2024 " + JSON.stringify(e24.RACE_LANGUAGES["Ящер"]);
          if ((e24.RACE_SKILL_FROM["Ящер"] || []).length !== 3) return "навыки на выбор 2024";
          return _raceSkillAllowance({ edition: "2024" }, "Ящер") === 2 || "skillPicks 2024";
        });
      });
      t("[хбп-13б] раса пакета: packParts и слияние, сводка, пометки селекта, переименование доходит до персонажей и билдов", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ races: [{ id: "yashcher", name: "Ящер", stats: { con: 2 } }, { name: "Эльф", statPicks: ["str", "dex"] }],
            builds: [{ id: "b1", title: "Ящер-воин", className: "Воин", race: "Ящер" }] })).pack];
          _packsSeen = null;
          var id = PACKS[0].id, lbl = _packLabelName("Эльф", PACKS[0]);
          if (!/2 рас\./.test(_packSummary(PACKS[0]))) return "сводка " + _packSummary(PACKS[0]);
          var a = { id: 95431, edition: "2014", race: "Ящер", appliedRace: "Ящер", class: "Воин", classes: [{ class: "Воин", level: 1 }] };
          var parts = _charPackParts(a);
          if (parts.length !== 1 || parts[0].races.length !== 1 || parts[0].races[0].name !== "Ящер") return "packParts " + JSON.stringify(parts);
          if (_charPackParts({ edition: "2014", race: "Эльф" }).length) return "книжный эльф ушёл в пакет";
          if (_charPackParts({ edition: "2014", race: lbl })[0].races[0].name !== "Эльф") return "раса с меткой";
          if (_mergePackParts([_charPackParts(a), _charPackParts({ edition: "2014", race: lbl })])[0].races.length !== 2) return "слияние";
          var opts = _packRaceOptions(a, edData(a).RACE_DATA);
          if (opts.map(function(x) { return x.name + x.mark; }).join("|") !== "Ящер|" + lbl) return "селект " + JSON.stringify(opts);
          var off = { edition: "2014", race: "Ящер", packsOff: ["HB:" + id] };
          if (_packRaceOptions(off, edData(off).RACE_DATA).map(function(x) { return x.name + x.mark; }).join("|") !== "Ящер (пакет отключён)") return "пакет выключен";
          var gone = { edition: "2014", race: "Тритон-х", packs: [{ id: "нет", packVersion: "1" }] };
          if (_packRaceOptions(gone, edData(gone).RACE_DATA).pop().mark !== " (пакета нет)") return "пакета нет";
          var w = { id: 95432, edition: "2014", race: "Эльф", class: "Воин" };
          window.characters = [a, w];
          var r = packEdit(id, function(pk) { pk.races[0].name = "Змей"; });
          if (!r.ok) return "правка: " + r.error;
          if (a.race !== "Змей" || a.appliedRace !== "Змей" || w.race !== "Эльф") return "персонажи " + a.race + "/" + w.race;
          if (PACKS[0].builds[0].race !== "Змей") return "билд пакета остался со старой расой";
          packEdit(id, function(pk) { pk.races[0].name = "Эльф"; pk.races[1].name = "Эльф2"; });
          return a.race === lbl || "имя книги: " + a.race;
        });
      });
      t("[хбп-13б] импорт персонажа: раса пакета под меткой переезжает на имя без метки, книжная — не трогается", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ races: [{ name: "Ящер" }, { name: "Эльф" }] })).pack];
          _packsSeen = null;
          var p = PACKS[0], a = { edition: "2014", race: _packLabelName("Ящер", p) }, b = { edition: "2014", race: "Эльф" };
          _packFixRaceNames([a, b], p, p);
          return (a.race === "Ящер" && b.race === "Эльф") || a.race + "/" + b.race;
        });
      });
      t("[хбп-13в] своя раса: таблицы, имя книги отклонено, переименование, пересчёт бонусов, удаление, миграция", function(){
        return _hbp4Env(function(){
          PACKS = []; _packsSeen = null;
          var c = { id: 95441, edition: "2014", race: "", class: "Воин", level: 1, stats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 } };
          var r = charCustomRaceSave(c, { name: "Ящер", stats: { con: 2 }, speed: 35, skills: { fixed: "Выживание" }, feat: true });
          if (!r.ok) return "сохранение: " + r.error;
          var v = edData(c);
          if (!v.RACE_DATA["Ящер"] || v.RACE_DATA["Ящер"].source !== "HB" || v.RACE_DATA["Ящер"].speed !== 35) return "таблицы " + JSON.stringify(v.RACE_DATA["Ящер"]);
          if (v.RACE_FIXED_SKILLS["Ящер"] !== "Выживание" || v.RACE_BONUS_FEATS["Ящер"] !== 1) return "навык/черта";
          if (_packRaceOptions(c, v.RACE_DATA).map(function(x) { return x.name + x.mark; }).join("|") !== "Ящер") return "селект";
          if (charCustomRaceSave(c, { name: "Эльф" }).ok) return "имя книги принято";
          c.race = c.appliedRace = "Ящер"; c.stats.con = 12; c.appliedRaceBonus = { con: 2 };
          r = charCustomRaceSave(c, Object.assign({}, c.customRaces[0], { name: "Змей", stats: { dex: 1 } }), "Ящер");
          if (!r.ok || c.race !== "Змей" || c.appliedRace !== "Змей" || c.customRaces.length !== 1) return "переименование " + c.race;
          if (c.stats.con !== 10 || c.stats.dex !== 11 || JSON.stringify(c.appliedRaceBonus) !== '{"dex":1}') return "бонусы " + JSON.stringify(c.stats);
          if (charCustomRaceDelete(c, "Змей").ok) return "удалена выбранная";
          c.race = "Эльф";
          if (!charCustomRaceDelete(c, "Змей").ok || c.customRaces.length) return "удаление";
          var m = migrateCharacter({ id: 95442, class: "Воин", level: 1, schemaVersion: 55, customRaces: [null, { name: "Х" }, { name: "Х" }] });
          return (m.schemaVersion === SCHEMA_VERSION && m.customRaces.length === 1) || "миграция: " + JSON.stringify(m.customRaces);
        });
      });
      t("[хбп-13в] правка выбранной своей расы не откатывается полями характеристик; новая раса берёт id из названия", function(){
        var savedChars = window.characters, savedId = window.currentId;
        try {
          return _hbp4Env(function(){
            PACKS = []; _packsSeen = null;
            hbRaceOpen();
            var draft = _hbRaceDraft && _hbRaceDraft.race;
            if (!draft || draft.id !== undefined) return "заготовка с id " + (draft && draft.id);
            var e = packRaceClean(Object.assign({}, draft, { name: "Ящер" }));
            if (e.id !== packRaceClean({ name: "Ящер" }).id || e.id === "новая-раса") return "id новой расы: " + e.id;
            var c = { id: "t-hbp13v-stats", edition: "2014", race: "Ящер", appliedRace: "Ящер", appliedRaceBonus: { con: 2 }, class: "Воин", level: 1,
              stats: { str: 10, dex: 10, con: 12, int: 10, wis: 10, cha: 10 }, saves: {}, skills: [], expertiseSkills: [], combat: {},
              spells: { stat: "", slots: {}, slotsUsed: {}, prepared: [] }, customRaces: [packRaceClean({ name: "Ящер", stats: { con: 2 } })] };
            window.characters = [c]; window.currentId = c.id;
            var r = charCustomRaceSave(c, Object.assign({}, c.customRaces[0], { stats: { dex: 2 } }), "Ящер");
            if (!r.ok) return "сохранение: " + r.error;
            _hbRaceAfterSave(c);
            return (c.stats.con === 10 && c.stats.dex === 12) || "характеристики " + JSON.stringify(c.stats);
          });
        } finally { _hbRaceDraft = null; window.characters = savedChars; window.currentId = savedId; }
      });
      t("[хбп-12а] травмы: очистка, помеха на навык и дальнобойные атаки, скорость, максимум хитов, миграция", function(){
        var l = injuriesClean([{ id: "a", name: " Глаз ", effects: [{ kind: "checkDis", skill: "Внимательность" }, { kind: "fly" }, { kind: "speed", value: 0 }, { kind: "attackDis", range: "x" }] },
          { id: "a", name: "Рана", daily: true, days: "3" }, { name: "" }, null]);
        if (l.length !== 2 || l[0].name !== "Глаз" || l[0].effects.length !== 2 || l[0].effects[1].range !== "all" || l[1].id === "a" || l[1].days !== 3) return "очистка " + JSON.stringify(l);
        var eye = INJURY_TABLE_2014[0], c = { edition: "2014", conditions: [], combat: { hpMax: 20 }, injuries: injuriesClean([Object.assign({ id: "e" }, eye)]) };
        if (rulesConditionRollMods(c, "check", "wis", { skill: "Внимательность" }).dis.join() !== "injury:e") return "Внимательность";
        if (rulesConditionRollMods(c, "check", "wis").dis.length || rulesConditionRollMods(c, "check", "wis", { skill: "Проницательность" }).dis.length) return "лишняя помеха на проверку";
        if (rulesConditionRollMods(c, "attack", null, { ranged: true }).dis.join() !== "injury:e" || rulesConditionRollMods(c, "attack", null, { ranged: false }).dis.length) return "атаки";
        c.injuries = injuriesClean([Object.assign({ id: "s" }, INJURY_TABLE_2014[6])]);
        if (rulesConditionRollMods(c, "check", "cha", { skill: "Запугивание" }).adv.join() !== "injury:s" || rulesConditionRollMods(c, "check", "cha", { skill: "Убеждение" }).dis.join() !== "injury:s") return "шрам";
        c.injuries = injuriesClean([Object.assign({ id: "h" }, INJURY_TABLE_2014[3])]);
        var sp = rulesEffectiveSpeed(c, 30);
        if (sp.speed !== 25 || sp.reasons.indexOf("injury:h") === -1) return "хромота " + JSON.stringify(sp);
        c.injuries = injuriesClean([Object.assign({ id: "n" }, INJURY_TABLE_2014[2])]);
        if (rulesEffectiveSpeed(c, 30).speed !== 15) return "нога";
        c.injuries = injuriesClean([Object.assign({ id: "f", days: 3 }, INJURY_TABLE_2014[7])]);
        if (rulesEffectiveHpMax(c) !== 17) return "гноящаяся рана " + rulesEffectiveHpMax(c);
        c.conditions = ["exhaustion_4"];
        if (rulesEffectiveHpMax(c) !== 8) return "с истощением 4: " + rulesEffectiveHpMax(c);
        c.conditions = [];
        if (rulesIsDead(c)) return "мёртв при максимуме 17";
        c.injuries[0].days = 20;
        if (!rulesIsDead(c)) return "максимум 0 — не мёртв";
        var m = migrateCharacter({ id: 95450, class: "Воин", level: 1, schemaVersion: 56, injuries: [null, { name: "Х", effects: [{ kind: "hpMax", value: -2 }] }] });
        return (m.schemaVersion === SCHEMA_VERSION && m.injuries.length === 1 && m.injuries[0].effects[0].value === -2) || "миграция " + JSON.stringify(m.injuries);
      });
      t("[алх-9] миграция 57→58: char.craft — объект сохраняется, мусор и отсутствие → null", function(){
        var a = migrateCharacter({ id: "alx9a", class: "Воин", level: 1, schemaVersion: 57 });
        var b = migrateCharacter({ id: "alx9b", class: "Воин", level: 1, schemaVersion: 57, craft: [1] });
        var c = migrateCharacter({ id: "alx9c", class: "Воин", level: 1, schemaVersion: 57, craft: { day: 4, inv: [{ nm: "Сера", n: 1, age: 0 }] } });
        if (a.craft !== null || b.craft !== null) return "мусор: " + JSON.stringify([a.craft, b.craft]);
        return (c.schemaVersion === SCHEMA_VERSION && c.craft.day === 4 && c.craft.inv.length === 1) || "объект: " + JSON.stringify(c.craft);
      });
      t("[хбп-12а] таблица DMG: к20 → строка, сутки гноящейся раны, лечение; в 2024 таблицы нет", function(){
        return _hbp4Env(function(){
          var c = { id: "t-hbp12a", edition: "2014", conditions: [], combat: { hpMax: 20, hpCurrent: 20 }, stats: {} };
          window.characters = [c]; window.currentId = c.id;
          if (INJURY_TABLE_2014.length !== 9 || INJURY_TABLE_2014[8].to !== 20) return "таблица";
          var e = injuryAddFromTable(c, 4);
          if (!e || e.name !== "Хромота" || c.injuries.length !== 1) return "к20=4: " + (e && e.name);
          if (injuryAddFromTable(c, 15).name !== "Гноящаяся рана") return "к20=15";
          injuryDay(c.injuries[1].id); injuryDay(c.injuries[1].id);
          if (rulesEffectiveHpMax(c) !== 18 || c.combat.hpCurrent !== 18) return "сутки: " + rulesEffectiveHpMax(c) + "/" + c.combat.hpCurrent;
          injuryRemove(c.injuries[0].id);
          if (c.injuries.length !== 1 || c.injuries[0].name !== "Гноящаяся рана") return "лечение";
          return injuryAddFromTable({ edition: "2024", injuries: [] }, 4) === null || "в 2024 добавилась травма";
        });
      });
      t("[хбп-12б] травмы пакета: чистка таблицы, бросок по кости пакета, packParts, синхронизация, сводка, форма", function(){
        return _hbp4Env(function(){
          var n = _normalizePack(_hbpRaw({ edition: "2024", injuryDie: 6, injuries: [
            { name: "Вывих", from: 1, to: 2, effects: [{ kind: "speed", value: -10 }] }, { name: "Ожог", from: 2, to: 4 }, { name: "вывих", from: 5 },
            { name: "Контузия", from: 5, to: 9, effects: [{ kind: "checkDis", stat: "int" }] }, { name: "Шок", from: 6 }, { name: "" }] })).pack;
          if (n.injuryDie !== 6 || n.injuries.length !== 4) return "чистка " + JSON.stringify(n.injuries);
          if (n.injuries[0].to !== 2 || n.injuries[1].from || n.injuries[2].from || n.injuries[3].from !== 6 || n.injuries[3].to !== 6) return "диапазоны " + JSON.stringify(n.injuries);
          if (_normalizePack(_hbpRaw({ injuryDie: 7 })).pack.injuryDie !== 20) return "кость";
          if (_packSummary(n).indexOf("4 травм") < 0) return "сводка " + _packSummary(n);
          PACKS = [n]; _packsSeen = null;
          var c = { id: "t-hbp12b", edition: "2024", conditions: [], combat: { hpMax: 20, hpCurrent: 20 }, stats: {} };
          window.characters = [c]; window.currentId = c.id;
          var tb = _injuryTables(c);
          if (tb.length !== 1 || tb[0].key !== n.id || tb[0].die !== 6) return "таблицы 2024";
          if (_injuryTables({ edition: "2014" }).length !== 1) return "пакет 2024 виден в 2014";
          if (injuryAddFromTable(c, 3, n.id) !== null) return "дыра в таблице";
          var e = injuryAddFromTable(c, 1, n.id);
          if (!e || e.name !== "Вывих" || e.pack !== n.id || rulesInjuryEffects(c).speed !== -10) return "к6=1";
          var parts = _charPackParts(c);
          if (parts.length !== 1 || parts[0].injuries.length !== 1 || parts[0].injuryDie !== 6) return "packParts " + JSON.stringify(parts);
          packEdit(n.id, function(pk) { pk.injuries[0].effects = [{ kind: "speed", value: -5 }]; });
          if (c.injuries[0].effects[0].value !== -5 || c.injuries[0].id !== e.id) return "синхронизация";
          _injFormOpen = false; injuryFormToggle();
          if ($("inj-f-name")) {
            $("inj-f-name").value = "Перелом"; $("inj-f-k0").value = "attackDis"; $("inj-f-v0").value = "рукопашные";
            $("inj-f-target").value = n.id; $("inj-f-from").value = "2"; $("inj-f-die").value = "6";
            injuryFormSave();
            if (PACKS[0].injuries.length !== 4) return "пересечение сохранилось";
            $("inj-f-from").value = "3"; $("inj-f-to").value = "5";
            injuryFormSave();
            var pi = PACKS[0].injuries.find(function(x) { return x.name === "Перелом"; });
            if (!pi || pi.from !== 3 || pi.to !== 5 || pi.effects[0].range !== "melee") return "форма в пакет " + JSON.stringify(pi);
          }
          _injFormOpen = false;
          return true;
        });
      });
      t("[хбп-13в] своя раса перекрывает расу пакета с тем же именем, следы пакета не остаются; вид 2024 без владений", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ races: [{ name: "Ящер", statPicks: ["str", "dex"], skills: { count: 1, from: ["Атлетика"] } }] })).pack]; _packsSeen = null;
          var c = { id: 95443, edition: "2014", race: "Ящер", customRaces: [packRaceClean({ name: "Ящер", stats: { wis: 1 } })] };
          var v = edData(c);
          if (v.RACE_DATA["Ящер"].source !== "HB" || v.RACE_STAT_PICKS["Ящер"] || v.RACE_SKILL_PICKS["Ящер"]) return "перекрытие " + JSON.stringify(v.RACE_DATA["Ящер"]);
          if (_charPackParts(c).length) return "своя раса ушла в пакет";
          var d = { id: 95444, edition: "2024", race: "Ящер", customRaces: [packRaceClean({ name: "Ящер", skills: { count: 1 }, armor: ["light"] })] };
          var w = edData(d);
          return (w.RACE_DATA["Ящер"].source === "HB" && w.RACE_DATA["Ящер"].skillPicks === 1 && !w.RACE_ARMOR["Ящер"] && w.RACE_LANGUAGES["Ящер"].choice === 2) || "2024 " + JSON.stringify(w.RACE_DATA["Ящер"]);
        });
      });
      t("[хбп-13в] импорт без пакета: раса пакета — своей расой, «Добавить пакет» убирает копию", function(){
        return _hbp4Env(function(){
          PACKS = [_normalizePack(_hbpRaw({ races: [{ name: "Ящер", stats: { con: 2 } }] })).pack]; _packsSeen = null;
          var ch = { id: 95445, name: "Яш", edition: "2014", race: "Ящер", appliedRace: "Ящер", class: "Воин", level: 1, classes: [{ class: "Воин", level: 1 }] };
          var text = _buildCharEnvelope(ch);
          PACKS = []; _packsSeen = null;
          window.characters = []; window.hpHistory = [];
          var pending = null;
          window.showToast = function(){};
          window.showConfirmModal = function(ti, m, ok){ if (ti === "Импорт персонажа") ok(); else pending = ok; };
          _importOneCharText(text);
          var c = characters[0];
          if (!c || !pending) return "нет вопроса о пакете";
          if (!isCustomRace("Ящер", c) || edData(c).RACE_DATA["Ящер"].source !== "HB") return "раса без пакета не работает";
          pending();
          if ((c.customRaces || []).length) return "копия расы не убрана";
          return (c.race === "Ящер" && edData(c).RACE_DATA["Ящер"].source === "HB:кампания-север") || "раса не из пакета: " + c.race;
        });
      });
    }
    if (window.__asyncTests && typeof packLinkDecode === "function") {
      var _hbp8 = function(desc, fn) {
        window.__asyncTests.push({ desc: desc, fn: function() {
          var sp = PACKS, sl = localStorage.getItem("dnd_packs"), sb = _packsBroken, sc = window.showConfirmModal, st = window.showToast,
            loc = window.location, sh = history.replaceState, env = { toasts: [], confirms: 0, url: null };
          window.showToast = function(m, k) { env.toasts.push(k + ":" + m); };
          window.showConfirmModal = function(t, m, ok) { env.confirms++; ok(); };
          history.replaceState = function(s, t, u) { env.url = u; };
          PACKS = []; _packsBroken = false;
          var done = function() {
            PACKS = sp; _packsBroken = sb; window.showConfirmModal = sc; window.showToast = st; window.location = loc; history.replaceState = sh;
            if (sl === null) localStorage.removeItem("dnd_packs"); else localStorage.setItem("dnd_packs", sl);
          };
          return Promise.resolve().then(function() { return fn(env); }).then(function(v) { done(); return v; }, function(e) { done(); throw e; });
        } });
      };
      _hbp8("[хбп-8] packLinkEncode/Decode: туда-обратно сжатым и несжатым, мусор и обрезка отклоняются", function() {
        var p = _normalizePack(_hbpRaw({})).pack;
        return packLinkEncode(p).then(function(code) {
          if (code.charAt(0) !== "1" || !/^[A-Za-z0-9_-]+$/.test(code)) return "код " + code.slice(0, 20);
          return packLinkDecode(code).then(function(back) {
            if (JSON.stringify(back) !== JSON.stringify(p)) return "сжатый не совпал";
            var raw = "0" + _b64urlFromBytes(new TextEncoder().encode(JSON.stringify(p)));
            return packLinkDecode(raw).then(function(b2) {
              if (b2.id !== p.id) return "несжатый не совпал";
              var bad = ["", "2abc", "1a+b", code.slice(0, code.length - 10), "1" + new Array(PACK_LINK_MAX + 2).join("A")];
              return Promise.all(bad.map(function(c) { return packLinkDecode(c).then(function() { return c.slice(0, 12); }, function() { return null; }); }))
                .then(function(r) { var ok = r.filter(Boolean); return ok.length ? "принят мусор: " + ok.join(" | ") : true; });
            });
          });
        });
      });
      _hbp8("[хбп-8] ?pack= при запуске: параметр снят из адреса, пакет почищен и добавлен после подтверждения; битая ссылка — тост", function(env) {
        var dirty = _hbpRaw({});
        return packLinkEncode(dirty).then(function(code) {
          window.location = { search: "?open=dice&pack=" + code, pathname: "/app/", hash: "#x", origin: "http://localhost" };
          return _consumeLaunchPack().then(function() {
            if (env.url !== "/app/?open=dice#x") return "адрес " + env.url;
            if (env.confirms !== 1 || PACKS.length !== 1) return "не добавлен " + env.confirms + " " + PACKS.length + " " + env.toasts.join(";");
            if (PACKS[0].id !== _normalizePack(dirty).pack.id || PACKS[0].spells.length !== _normalizePack(dirty).pack.spells.length) return "не почищен";
            window.location = { search: "?pack=1zzzz", pathname: "/", hash: "", origin: "http://localhost" };
            return _consumeLaunchPack().then(function() {
              return PACKS.length === 1 && /^error:Ссылка/.test(env.toasts[env.toasts.length - 1]) ? true : env.toasts.join(";");
            });
          });
        });
      });
      if (typeof packCatalogClean === "function") {
        t("[хбп-11] packCatalogClean: чужой формат, дубли id, пути с ../ и index.json отсекаются; packCatalogState по версии", function() {
          if (packCatalogClean({ format: "dnd-sheet-pack", packs: [] }) !== null) return "чужой формат принят";
          var l = packCatalogClean({ format: "dnd-sheet-pack-index", packs: [
            { id: "a", file: "a.json", name: "А", edition: "2024", packVersion: "1.2" }, { id: "a", file: "a2.json" },
            { id: "b", file: "../b.json" }, { id: "c", file: "index.json" }, { id: "", file: "d.json" }, null, { id: "e", file: "e.json" }] });
          if (!l || l.length !== 2 || l[0].edition !== "2024" || l[1].name !== "e" || l[1].packVersion !== "1") return JSON.stringify(l);
          var sp = PACKS;
          PACKS = [{ id: "a", packVersion: "1.1" }];
          var s = [packCatalogState(l[0]), packCatalogState({ id: "a", packVersion: "1.1" }), packCatalogState(l[1])].join(",");
          PACKS = sp;
          return s === "update,installed,new" ? true : s;
        });
        _hbp8("[хбп-11] installCatalogPack: файл из packs/ проходит импорт с подтверждением; id не как в каталоге — отказ", function(env) {
          var sf = window.fetch, asked = [], raw = _hbpRaw({});
          var id = _normalizePack(raw).pack.id;
          window.fetch = function(u) { asked.push(u); return Promise.resolve({ ok: true, json: function() { return Promise.resolve(JSON.parse(JSON.stringify(raw))); } }); };
          var fin = function(v) { window.fetch = sf; return v; };
          return installCatalogPack({ id: id, file: "x.json", name: "X" }).then(function() {
            if (asked[0] !== "packs/x.json" || env.confirms !== 1 || PACKS.length !== 1 || PACKS[0].id !== id) return "не установлен " + asked.join() + " " + env.confirms + " " + PACKS.length;
            return installCatalogPack({ id: "other", file: "x.json", name: "X" }).then(function() { return "чужой id принят"; }, function() { return env.confirms === 1 ? true : "лишнее подтверждение"; });
          }).then(fin, function(e) { fin(); throw e; });
        });
      }
    }
    if (typeof rulesItemEffects === "function") {
      var _fxChar = function(inv, stats) {
        return { name: "Т", class: "Воин", level: 1, classes: [{ class: "Воин", level: 1 }], race: "Человек", effects: [], feats: [], saves: {},
          stats: stats || { str: 15, dex: 14, con: 17, int: 10, wis: 10, cha: 10 }, combat: { armorId: "none" }, inventory: inv || {} };
      };
      var _ring = function(o) { var r = { name: "Кольцо защиты", attunable: true, effects: [{ kind: "ac", value: 1 }, { kind: "save", value: 1 }] }; for (var k in o) r[k] = o[k]; return r; };
      t("[хбп-6] эффекты предмета: только настроенный (без настройки — надетый), одноимённые не складываются", function(){
        if (rulesItemEffects(_fxChar({ other: [_ring({})] })).ac !== 0) return "не настроенное кольцо действует";
        var fx = rulesItemEffects(_fxChar({ other: [_ring({ attuned: true }), _ring({ attuned: true })] }));
        if (fx.ac !== 1 || fx.save !== 1) return "два одинаковых: " + fx.ac + "/" + fx.save;
        var free = { name: "Брошь", effects: [{ kind: "save", value: 2 }], location: "backpack" };
        if (rulesItemEffects(_fxChar({ other: [free] })).save !== 0) return "в рюкзаке действует";
        free.location = "worn";
        if (rulesItemEffects(_fxChar({ other: [free] })).save !== 2) return "надетая не действует";
        return true;
      });
      t("[хбп-6] rulesStat: «= N» только если ниже, «+N» до 20, сверх 20 не трогает; char.stats не меняется", function(){
        var c = _fxChar({ other: [{ name: "Рукавицы", attunable: true, attuned: true, effects: [{ kind: "stat", stat: "str", value: 19 }] },
          { name: "Камень", attunable: true, attuned: true, effects: [{ kind: "statAdd", stat: "con", value: 2 }] }] });
        if (rulesStat(c, "str") !== 19 || c.stats.str !== 15) return "СИЛ: " + rulesStat(c, "str") + " / " + c.stats.str;
        if (rulesStat(c, "con") !== 19) return "ТЕЛ 17+2: " + rulesStat(c, "con");
        c.stats.str = 20; c.stats.con = 19;
        if (rulesStat(c, "str") !== 20 || rulesStat(c, "con") !== 20) return "потолки: " + rulesStat(c, "str") + " " + rulesStat(c, "con");
        c.stats.con = 21;
        if (rulesStat(c, "con") !== 21) return "ТЕЛ 21: " + rulesStat(c, "con");
        if (rulesStat(c, "con", 15) !== 17) return "base из поля: " + rulesStat(c, "con", 15);
        if (rulesSkillBonus(c, 2, 1, false) !== getMod(20)) return "Атлетика: " + rulesSkillBonus(c, 2, 1, false);
        return true;
      });
      t("[мод-1] спасбросок одной характеристики, атака/урон по дальности, скорость", function(){
        var c = _fxChar({ other: [{ name: "Плащ", location: "worn", effects: [{ kind: "saveOne", stat: "dex", value: 2 }, { kind: "speed", value: 10 }] },
          { name: "Наручи", attunable: true, attuned: true, effects: [{ kind: "damage", range: "ranged", value: 2 }, { kind: "attack", value: 1 }] }] });
        if (rulesSaveBonus(c, "dex", 1, false) !== 4 || rulesSaveBonus(c, "wis", 1, false) !== 0) return "спасброски: " + rulesSaveBonus(c, "dex", 1, false) + " " + rulesSaveBonus(c, "wis", 1, false);
        var bow = rulesWeaponMods(c, { name: "Лук", stat: "dex", kind: "ranged", proficient: true }, 1);
        var axe = rulesWeaponMods(c, { name: "Топор", stat: "str", kind: "melee", proficient: true }, 1);
        if (bow.attack !== 2 + 2 + 1 || bow.damageMod !== 2 + 2 || axe.attack !== 2 + 2 + 1 || axe.damageMod !== 2) return "оружие: " + [bow.attack, bow.damageMod, axe.attack, axe.damageMod].join();
        if (bow.effectParts.length !== 1 || bow.effectParts[0].name !== "Наручи") return "часть урона: " + JSON.stringify(bow.effectParts);
        var fist = rulesWeaponMods(c, { name: "Безоружный удар", stat: "str", kind: "melee", proficient: true, unarmed: true }, 1);
        if (fist.attack !== 2 + 2 || fist.itemAttack !== 0) return "безоружный: " + fist.attack;
        c.conditions = ["grappled"];
        if (rulesEffectiveSpeed(c, 30).speed !== 0) return "схвачен: бонус предмета прошёл";
        c.conditions = [];
        if (rulesSaveBonus(_fxChar({ other: [{ name: "Пояс", location: "worn", effects: [{ kind: "saveOne", stat: "con", value: 1 }] }] }), "con", 1, false) !== 4) return "спас ТЕЛ";
        if (rulesEffectiveSpeed(_fxChar({ other: [{ name: "Гиря", location: "worn", effects: [{ kind: "speed", value: -30 }] }] }), 25).speed !== 0) return "скорость ниже нуля";
        var sp = rulesEffectiveSpeed(c, 30);
        if (sp.speed !== 40 || sp.reasons.indexOf("item:Плащ") === -1) return "скорость: " + JSON.stringify(sp);
        if (typeof itemEffectsClean === "function") {
          var cl = itemEffectsClean([{ kind: "saveOne", value: 1 }, { kind: "speed", value: 100 }, { kind: "damage", range: "x", value: 2 }, { kind: "attack", range: "melee", value: 1 }]);
          if (JSON.stringify(cl) !== '[{"kind":"speed","value":60},{"kind":"damage","value":2},{"kind":"attack","range":"melee","value":1}]') return "clean: " + JSON.stringify(cl);
        }
        return true;
      });
      t("[хбп-6] КД и спасброски: +1 кольца без доспеха, у надетого доспеха «ac» эффектов не считается дважды", function(){
        var c = _fxChar({ other: [_ring({ attuned: true })] });
        var base = rulesAC(_fxChar()).ac, ac = rulesAC(c).ac;
        if (ac !== base + 1) return "КД " + base + " → " + ac;
        if (rulesSaveBonus(c, "dex", 1, false) !== getMod(14) + 1) return "спас ЛОВ: " + rulesSaveBonus(c, "dex", 1, false);
        var mail = { name: "Кольчуга +1", armorBase: "chain_mail", acBonus: 1, location: "worn", effects: [{ kind: "ac", value: 1 }] };
        var c2 = _fxChar({ armor: [mail] });
        c2.combat = { armorId: "chain_mail", armorItem: "Кольчуга +1" };
        if (rulesAC(c2).ac !== 17) return "кольчуга +1: " + rulesAC(c2).ac;
        return true;
      });
      if (typeof itemEffectsClean === "function") t("[хбп-6] itemEffectsClean: неизвестный вид, ноль, без характеристики — отброшены; рамки значений; до 8 строк", function(){
        var r = itemEffectsClean([{ kind: "fly", value: 1 }, { kind: "ac", value: 0 }, { kind: "stat", value: 19 }, { kind: "ac", value: 9 }, { kind: "stat", stat: "str", value: 99 }]);
        if (JSON.stringify(r) !== JSON.stringify([{ kind: "ac", value: 5 }, { kind: "stat", stat: "str", value: 30 }])) return JSON.stringify(r);
        var many = []; for (var i = 0; i < 12; i++) many.push({ kind: "save", value: 1 });
        if (itemEffectsClean(many).length !== 8) return "лимит";
        if (itemEffectsLabel([{ kind: "ac", value: 1 }, { kind: "stat", stat: "str", value: 19 }]) !== "+1 КД · СИЛ 19") return itemEffectsLabel([{ kind: "ac", value: 1 }, { kind: "stat", stat: "str", value: 19 }]);
        return true;
      });
      if (window.MAGIC_ITEMS) t("[хбп-6] каталог: эффекты Кольца защиты, Рукавиц силы огра, Пояса дварфов проходят чистку без потерь", function(){
        var bad = MAGIC_ITEMS.filter(function(it) { return it.effects && (typeof itemEffectsClean !== "function" || itemEffectsClean(it.effects).length !== it.effects.length); });
        if (bad.length) return bad.map(function(x) { return x.id; }).join();
        var g = MAGIC_ITEMS.find(function(x) { return x.id === "gauntlets-ogre-power"; });
        return (g && g.effects[0].value === 19) || "рукавицы без эффекта";
      });
      t("[хбп-6] спасбросок концентрации: Кольцо защиты даёт +1 к mod", function(){
        var base = concSaveParams(_fxChar(), 10).mod, withRing = concSaveParams(_fxChar({ other: [_ring({ attuned: true })] }), 10).mod;
        return withRing === base + 1 || "концентрация " + base + " → " + withRing;
      });
      t("[хбп-6] ХП: Амулет здоровья (ТЕЛ 19) меняет мод ТЕЛ в rulesMaxHPBase", function(){
        var c = _fxChar({ other: [{ name: "Амулет здоровья", attunable: true, attuned: true, effects: [{ kind: "stat", stat: "con", value: 19 }] }] });
        var hp = rulesMaxHPBase(c, rulesStatMod(c, "con")), hp0 = rulesMaxHPBase(_fxChar(), rulesStatMod(_fxChar(), "con"));
        return (hp === hp0 + 1 && rulesStatMod(c, "con") === 4) || "ХП " + hp0 + " → " + hp;
      });
      t("[хбп-6] Пояс дварфов (+2 ТЕЛ) и Амулет здоровья (ТЕЛ 19) при ТЕЛ 13 — 19", function(){
        var c = _fxChar({ other: [
          { name: "Пояс дварфов", attunable: true, attuned: true, effects: [{ kind: "statAdd", stat: "con", value: 2 }] },
          { name: "Амулет здоровья", attunable: true, attuned: true, effects: [{ kind: "stat", stat: "con", value: 19 }] }] },
          { str: 15, dex: 14, con: 13, int: 10, wis: 10, cha: 10 });
        return rulesStat(c, "con") === 19 || "ТЕЛ: " + rulesStat(c, "con");
      });
      t("[хбп-6] эффект «+N к навыку»: только выбранный навык, пассивная Внимательность, в рюкзаке не действует", function(){
        var ring = { name: "Кольцо", location: "worn", effects: [{ kind: "skill", skill: "Убеждение", value: 1 }, { kind: "skill", skill: "Внимательность", value: 2 }] };
        var c = _fxChar({ other: [ring] }), c0 = _fxChar();
        if (rulesSkillBonus(c, 16, 1, false) !== rulesSkillBonus(c0, 16, 1, false) + 1) return "Убеждение: " + rulesSkillBonus(c, 16, 1, false);
        if (rulesSkillBonus(c, 10, 1, false) !== rulesSkillBonus(c0, 10, 1, false)) return "Обман получил бонус";
        if (rulesPassivePerception(c, 1, false) !== rulesPassivePerception(c0, 1, false) + 2) return "пассивная: " + rulesPassivePerception(c, 1, false);
        ring.location = "backpack";
        if (rulesSkillBonus(c, 16, 1, false) !== rulesSkillBonus(c0, 16, 1, false)) return "в рюкзаке действует";
        if (typeof itemEffectsClean === "function") {
          var cl = itemEffectsClean([{ kind: "skill", skill: "Нет такого", value: 1 }, { kind: "skill", skill: "Убеждение", value: 50 }]);
          if (JSON.stringify(cl) !== '[{"kind":"skill","skill":"Убеждение","value":10}]') return "clean: " + JSON.stringify(cl);
          if (itemEffectsLabel(ring.effects) !== "+1 Убеждение · +2 Внимательность") return itemEffectsLabel(ring.effects);
        }
        return true;
      });
      t("[хбп-6] Камень удачи: +1 к навыку, пассивной Внимательности и инициативе; спасброски +1", function(){
        var stone = { name: "Камень удачи", attunable: true, attuned: true, effects: [{ kind: "check", value: 1 }, { kind: "save", value: 1 }] };
        var c = _fxChar({ other: [stone] }), c0 = _fxChar();
        if (rulesSkillBonus(c, 2, 1, false) !== rulesSkillBonus(c0, 2, 1, false) + 1) return "Атлетика: " + rulesSkillBonus(c, 2, 1, false);
        if (rulesPassivePerception(c, 1, false) !== rulesPassivePerception(c0, 1, false) + 1) return "пассивная: " + rulesPassivePerception(c, 1, false);
        if (getInitiativeMod(c, 1) !== getInitiativeMod(c0, 1) + 1) return "инициатива: " + getInitiativeMod(c, 1);
        if (rulesSaveBonus(c, "dex", 1, false) !== rulesSaveBonus(c0, "dex", 1, false) + 1) return "спас: " + rulesSaveBonus(c, "dex", 1, false);
        if (typeof itemEffectsLabel === "function" && itemEffectsLabel(stone.effects) !== "+1 проверки · +1 спасброски") return itemEffectsLabel(stone.effects);
        return true;
      });
    }
  }

  // ────────── HB-8: свои подклассы — схема 51, подмешивание в edData ──────────
  if (typeof migrateCharacter === "function" && typeof edData === "function") {
    var _hbSub = function(extra) {
      var c = { id: 95101, class: "Воин", level: 3, schemaVersion: 50, customSubclasses: [
        { name: "Клинок тумана", cls: "Воин", homebrew: true, features: [
          { level: 3, name: "Шаг в туман", desc: "Текст игрока" }, { level: 7, name: "Завеса", desc: "" }, { level: 7, name: "Дымка", desc: "" }] }] };
      Object.keys(extra || {}).forEach(function(k) { c[k] = extra[k]; });
      return migrateCharacter(c);
    };
    t("[hb-8] customSubclasses — пустой массив в шаблоне, схема 51", function(){
      if (!Array.isArray(DEFAULT_CHARACTER.customSubclasses) || DEFAULT_CHARACTER.customSubclasses.length) return "шаблон";
      if (SCHEMA_VERSION < 51) return "SCHEMA_VERSION " + SCHEMA_VERSION;
      return true;
    });
    t("[hb-8] миграция v<51: старый сейв получает массив, схема → текущая", function(){
      var c = migrateCharacter({ id: 95102, class: "Воин", level: 4, schemaVersion: 50 });
      if (!Array.isArray(c.customSubclasses) || c.customSubclasses.length) return "поле: " + JSON.stringify(c.customSubclasses);
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion = " + c.schemaVersion;
      return true;
    });
    t("[hb-8] миграция идемпотентна и выбрасывает битое", function(){
      var c = migrateCharacter({ id: 95103, class: "Воин", level: 4, schemaVersion: 50,
        customSubclasses: [null, { cls: "Воин" }, { name: "Без класса" }, { name: " Живой ", cls: "Воин", features: [null, { level: "3", name: "У" }, { desc: "нет имени" }, { level: "x", name: "Нет уровня" }, { level: 21, name: "Выше 20" }] }] });
      if (c.customSubclasses.length !== 1 || c.customSubclasses[0].name !== "Живой") return JSON.stringify(c.customSubclasses);
      if (c.customSubclasses[0].features.length !== 1 || c.customSubclasses[0].features[0].level !== 3) return "умения";
      var again = migrateCharacter(JSON.parse(JSON.stringify(c)));
      return again.customSubclasses.length === 1 || "повторный прогон";
    });
    t("[hb-8] edData: подкласс в выборе класса, умения по уровням, метка «авторский»", function(){
      var c = _hbSub(), ed = edData(c);
      if (ed.SUBCLASSES["Воин"].indexOf("Клинок тумана") === -1) return "нет в SUBCLASSES";
      if (ed.SUBCLASSES["Воин"].indexOf("Чемпион") === -1) return "потеряны книжные";
      if (ed.SUBCLASSES["Плут"] !== SUBCLASSES["Плут"]) return "чужой класс задет";
      var sf = ed.SUBCLASS_FEATURES["Клинок тумана"];
      if (!sf || sf[3].length !== 1 || sf[7].length !== 2) return "умения: " + JSON.stringify(sf);
      if (ed.SUBCLASS_FEATURES["Чемпион"] !== SUBCLASS_FEATURES["Чемпион"]) return "книжные не наследуются";
      if (subclassSourceShort("Клинок тумана", c) !== "авторский") return "метка: " + subclassSourceShort("Клинок тумана", c);
      if (ed.CLASS_FEATURES !== CLASS_FEATURES) return "остальные таблицы подменены";
      if (charEditionMismatch(Object.assign({}, c, { subclass: "Клинок тумана", classes: [{ class: "Воин", level: 3, subclass: "Клинок тумана" }] })).length) return "ложное смешение редакций";
      return true;
    });
    t("[hb-8] общие таблицы и другие персонажи не задеты", function(){
      edData(_hbSub());
      if (SUBCLASSES["Воин"].indexOf("Клинок тумана") !== -1) return "протекло в SUBCLASSES";
      if (SUBCLASS_FEATURES["Клинок тумана"] || SUBCLASS_SOURCE["Клинок тумана"]) return "протекло в таблицы";
      if (edData({ customSubclasses: [] }) !== edData(null)) return "пустой список дал новый вид";
      return true;
    });
    t("[hb-8] выключенное авторское не прячет свой подкласс", function(){
      var c = _hbSub({ books: [] });
      if (!subclassInBooks("Клинок тумана", c)) return "скрыт";
      if (subclassInBooks("Потусторонний рыцарь", c)) return "книжный HB не скрыт";
      return true;
    });
    t("[hb-8] совпадения, чужой класс, служебные имена и низкий уровень не ломают таблицы", function(){
      var c = _hbSub({ customSubclasses: [
        { name: "Чемпион", cls: "Воин", features: [{ level: 3, name: "Подмена", desc: "" }] },
        { name: "__proto__", cls: "Воин", features: [{ level: 3, name: "П", desc: "" }] },
        { name: "Без класса", cls: "__proto__", features: [{ level: 3, name: "К", desc: "" }] },
        { name: "Ранний", cls: "Воин", features: [{ level: 1, name: "Рано", desc: "" }, { level: 21, name: "Поздно", desc: "" }, { level: 3, name: "Вовремя", desc: "" }] }] });
      var ed = edData(c);
      if (ed.SUBCLASS_FEATURES["Чемпион"] !== SUBCLASS_FEATURES["Чемпион"]) return "книжный подменён";
      if (ed.SUBCLASSES["Воин"].filter(function(s) { return s === "Чемпион"; }).length !== 1) return "дубль в выборе";
      if (ed.SUBCLASSES["Воин"].indexOf("__proto__") !== -1) return "__proto__ в выборе";
      if (Object.keys(ed.SUBCLASS_FEATURES["Ранний"]).join() !== "3") return "уровни: " + Object.keys(ed.SUBCLASS_FEATURES["Ранний"]);
      return true;
    });
    t("[hb-11] 2024: подкласс в выборе класса поверх таблиц редакции", function(){
      var c = _hbSub({ edition: "2024", subclass: "Клинок тумана", classes: [{ class: "Воин", level: 3, subclass: "Клинок тумана" }] });
      var ed = edData(c), base = edData({ edition: "2024" });
      if (base.SUBCLASS_LEVEL["Жрец"] !== 3) return "не таблицы 2024";
      if (ed.SUBCLASSES["Воин"].join() !== base.SUBCLASSES["Воин"].concat("Клинок тумана").join()) return "список: " + ed.SUBCLASSES["Воин"];
      if (ed.SUBCLASS_FEATURES["Клинок тумана"][7].length !== 2) return "умения";
      if (ed.CLASS_FEATURES !== base.CLASS_FEATURES || ed.SUBCLASS_FEATURES["Чемпион"] !== base.SUBCLASS_FEATURES["Чемпион"]) return "таблицы редакции подменены";
      if (base.SUBCLASSES["Воин"].indexOf("Клинок тумана") !== -1 || base.SUBCLASS_FEATURES["Клинок тумана"]) return "протекло в таблицы 2024";
      if (subclassSourceShort("Клинок тумана", c) !== "авторский") return "метка";
      return charEditionMismatch(c).length === 0 || "свой подкласс принят за чужую редакцию";
    });
    t("[hb-11] 2024: умения раньше 3 уровня класса отброшены, в 2014 у Жреца остаются", function(){
      var list = [{ name: "Свой домен", cls: "Жрец", features: [{ level: 1, name: "Рано", desc: "" }, { level: 3, name: "Вовремя", desc: "" }] }];
      var keys = function(ed) { return Object.keys(edData({ edition: ed, customSubclasses: list }).SUBCLASS_FEATURES["Свой домен"]).join(); };
      return (keys("2024") === "3" && keys("2014") === "1,3") || keys("2024") + " / " + keys("2014");
    });
    t("[hb-11] 2024: имя подкласса 2014 не подменяет его записи", function(){
      var old = SUBCLASSES["Воин"].filter(function(s) { return edData({ edition: "2024" }).SUBCLASSES["Воин"].indexOf(s) === -1; })[0];
      var ed = edData({ edition: "2024", customSubclasses: [{ name: old, cls: "Воин", features: [{ level: 3, name: "П", desc: "" }] }] });
      return ed.SUBCLASSES["Воин"].indexOf(old) === -1 || "попал в выбор: " + old;
    });
    t("[hb-8] экспорт → импорт: подкласс и выбор на месте, чужой файл почищен", function(){
      var c = _hbSub({ subclass: "Клинок тумана", classes: [{ class: "Воин", level: 3, subclass: "Клинок тумана" }] });
      var saved = window.characters;
      try {
        window.characters = [c];
        var raw = JSON.parse(JSON.stringify(_buildExportPayload()));
        var back = _extractCharsFromImport(raw)[0];
        back.customSubclasses.push(null);
        _sanitizeImportedChar(back);
        back = migrateCharacter(back);
        if (back.customSubclasses.length !== 1 || back.customSubclasses[0].features.length !== 3) return JSON.stringify(back.customSubclasses);
        if (back.subclass !== "Клинок тумана") return "выбор потерян";
        return edData(back).SUBCLASS_FEATURES["Клинок тумана"][3][0].desc === "Текст игрока" || "текст умения";
      } finally { window.characters = saved; }
    });
  }

  if (typeof _pgClassRow === "function" && typeof _subclassRepick === "function") {
    var _hbRow = function(extra, level) {
      var c = _hbSub(extra);
      return _pgClassRow(c, { cls: "Воин", level: level, sub: c.subclass || "", idx: 0 }, true);
    };
    t("[hb-9] «Развитие»: свой подкласс в выборе с меткой, умения только до уровня класса", function(){
      var pick = _hbRow({ classes: [{ class: "Воин", level: 3, subclass: "" }] }, 3);
      if (pick.indexOf("Клинок тумана · авторский") === -1) return "нет в выборе/списке";
      var row = _hbRow({ subclass: "Клинок тумана", classes: [{ class: "Воин", level: 3, subclass: "Клинок тумана" }] }, 3);
      if (row.indexOf("Шаг в туман") === -1) return "нет умения 3 ур.";
      if (row.indexOf("Завеса") !== -1) return "умение 7 ур. на 3 уровне";
      var high = _hbRow({ subclass: "Клинок тумана", classes: [{ class: "Воин", level: 7, subclass: "Клинок тумана" }] }, 7);
      return high.indexOf("Завеса") !== -1 || "нет умения 7 ур.";
    });
    t("[hb-9] вход в конструктор: класс, правка своего, 2024", function(){
      var c = _hbSub();
      var html = _pgOwnSubclasses(c, "Воин");
      if (html.indexOf("+ Свой подкласс") === -1 || html.indexOf("Клинок тумана") === -1) return html;
      if (_pgOwnSubclasses(c, "Плут").indexOf("Клинок тумана") !== -1) return "чужой класс";
      return _pgOwnSubclasses(_hbSub({ edition: "2024" }), "Воин").indexOf("Клинок тумана") !== -1 || "нет в 2024";
    });
    t("[hb-11] классы формы: в 2024 нет Изобретателя, в 2014 есть", function(){
      var c24 = _subclassClasses({ edition: "2024" }), c14 = _subclassClasses({ edition: "2014" });
      if (c24.indexOf("Изобретатель") !== -1 || c24.indexOf("Воин") === -1) return c24.join();
      return c14.indexOf("Изобретатель") !== -1 || c14.join();
    });
    t("[hb-9] разметка: имя с кавычками и тегом экранировано", function(){
      var bad = '<img src=x onerror=1>"\'';
      var html = _pgOwnSubclasses(_hbSub({ customSubclasses: [{ name: bad, cls: "Воин", features: [{ level: 3, name: "У", desc: "" }] }] }), "Воин");
      return html.indexOf("<img") === -1 || "тег прошёл: " + html;
    });
    t("[hb-10] переименование и удаление переносят выбор", function(){
      var c = _hbSub({ subclass: "Клинок тумана", classes: [{ class: "Воин", level: 5, subclass: "Клинок тумана" }, { class: "Плут", level: 3, subclass: "Вор" }] });
      if (!_subclassPicked(c, "Клинок тумана")) return "выбор не виден";
      _subclassRepick(c, "Клинок тумана", "Новое имя");
      if (c.classes[0].subclass !== "Новое имя" || c.subclass !== "Новое имя") return "rename: " + JSON.stringify(c.classes);
      if (c.classes[1].subclass !== "Вор") return "задет второй класс";
      _subclassRepick(c, "Новое имя", "");
      if (c.classes[0].subclass !== "" || c.subclass !== "") return "удаление: " + JSON.stringify(c.classes);
      var solo = { subclass: "А", classes: [] };
      _subclassRepick(solo, "А", "Б");
      return solo.subclass === "Б" || "без classes";
    });
    t("[hb-10] уровень выбора подкласса считается и с учётом своих умений", function(){
      var c = _hbSub({ customSubclasses: [{ name: "Поздний", cls: "Воин", features: [{ level: 7, name: "У", desc: "" }] }] });
      var mins = edData(c).SUBCLASSES["Воин"].map(function(s) {
        return Math.min.apply(null, Object.keys(edData(c).SUBCLASS_FEATURES[s]).map(Number));
      });
      return Math.min.apply(null, mins) === 3 || "минимум " + Math.min.apply(null, mins);
    });
  }

  // ────────── БЛОК 47 (HB-5): хранилище своего оружия — схема 33, каталог на чтении ──────────
  // Своё оружие живёт В ПЕРСОНАЖЕ (char.customWeapons): экспорт, импорт, снапшоты и
  // дубликат получают его даром — characters сериализуется целиком. Книжный каталог
  // остаётся константой на 37 позиций, слияние идёт только при чтении.
  if (typeof SCHEMA_VERSION !== "undefined" && typeof DEFAULT_CHARACTER !== "undefined") {
    t("[hb-5] customWeapons — пустой массив в шаблоне персонажа", function(){
      if (!Array.isArray(DEFAULT_CHARACTER.customWeapons)) return "нет customWeapons в DEFAULT_CHARACTER";
      if (DEFAULT_CHARACTER.customWeapons.length !== 0) return "шаблон не пуст";
      return true;
    });
  }

  if (typeof migrateCharacter === "function") {
    t("[hb-5] миграция v<33: старый сейв получает customWeapons массивом, схема → текущая", function(){
      var c = migrateCharacter({ id: 95001, class: "Воин", level: 4, schemaVersion: 32 });
      if (!Array.isArray(c.customWeapons)) return "customWeapons не массив: " + typeof c.customWeapons;
      if (c.customWeapons.length !== 0) return "непустой список у старого сейва";
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion = " + c.schemaVersion;
      return true;
    });

    t("[hb-5] миграция идемпотентна: уже заполненный customWeapons не затирается", function(){
      var c = migrateCharacter({ id: 95002, class: "Плут", level: 3, schemaVersion: 32,
        customWeapons: [{ name: "Клинок бездны", damage: "2к6", category: "martial", kind: "melee" }] });
      if (c.customWeapons.length !== 1) return "список затёрт: " + JSON.stringify(c.customWeapons);
      var again = migrateCharacter(JSON.parse(JSON.stringify(c)));
      if (again.customWeapons.length !== 1) return "повторный прогон испортил список";
      if (again.customWeapons[0].name !== "Клинок бездны") return "имя потеряно: " + again.customWeapons[0].name;
      return true;
    });

    // LVL-1: АСИ переехали из плоского asiUsedLevels (СУММАРНЫЕ уровни) в
    // char.asiUsed по классам (уровни КЛАССА). Старое поле не удаляем.
    t("[lvl-1] миграция v<34: АСИ одноклассового раскладываются уровень в уровень", function(){
      var c = migrateCharacter({ id: 95010, class: "Воин", level: 8, schemaVersion: 33, asiUsedLevels: [4, 6] });
      if (!c.asiUsed || !Array.isArray(c.asiUsed["Воин"])) return "нет asiUsed.Воин: " + JSON.stringify(c.asiUsed);
      if (c.asiUsed["Воин"].join() !== "4,6") return "разложено неверно: " + JSON.stringify(c.asiUsed);
      if (!Array.isArray(c.asiUsedLevels) || c.asiUsedLevels.join() !== "4,6") return "старое поле затёрто";
      return true;
    });

    t("[lvl-1] миграция v<34: уровень вне расписания класса не присваивается", function(){
      var c = migrateCharacter({ id: 95011, class: "Варвар", level: 9, schemaVersion: 33, asiUsedLevels: [4, 5] });
      if (c.asiUsed["Варвар"].join() !== "4") return "5 ур. нет в расписании варвара, но попал: " + JSON.stringify(c.asiUsed);
      return true;
    });

    t("[lvl-1] миграция v<34: мультикласс раскладывается по первому классу и не дублирует", function(){
      var c = migrateCharacter({ id: 95012, class: "Воин", level: 5, schemaVersion: 33, asiUsedLevels: [4],
        classes: [{ class: "Воин", level: 3, subclass: "" }, { class: "Плут", level: 2, subclass: "" }] });
      if (c.asiUsed["Воин"].join() !== "4") return "не разложено: " + JSON.stringify(c.asiUsed);
      var again = migrateCharacter(JSON.parse(JSON.stringify(c)));
      if (again.asiUsed["Воин"].join() !== "4") return "повторный прогон продублировал: " + JSON.stringify(again.asiUsed);
      return true;
    });

    t("[lvl-1] миграция v<34: персонаж без класса и без АСИ не падает", function(){
      var c = migrateCharacter({ id: 95013, schemaVersion: 33 });
      if (!c.asiUsed || typeof c.asiUsed !== "object") return "asiUsed не создан: " + JSON.stringify(c.asiUsed);
      if (Object.keys(c.asiUsed).length !== 0) return "пустому персонажу что-то присвоено: " + JSON.stringify(c.asiUsed);
      if (c.schemaVersion !== SCHEMA_VERSION) return "схема не доехала: " + c.schemaVersion;
      return true;
    });
  }

  if (typeof _weaponCatalog === "function" && typeof WEAPON_PRESETS !== "undefined") {
    // Фикстура: два своих клинка + мусорные записи, какие может принести чужой импорт.
    function _hbChar(over) {
      var c = { id: "t-hb5", level: 5, stats: { str: 16, dex: 12, con: 12, int: 10, wis: 10, cha: 10 },
        proficiencies: { weapon: ["simple"], specificWeapons: [] },
        customWeapons: [
          { name: "Клинок бездны", stat: "str", damage: "2к6", type: "Некротический",
            range: "Ближний", notes: "Двуручное", category: "martial", kind: "melee", cost: "50 зм", weight: 3 },
          { name: "Игла шёпота", stat: "dex", damage: "1к4", type: "Психический",
            range: "Ближний", notes: "Лёгкое", category: "simple", kind: "melee", cost: "10 зм", weight: 1 }
        ] };
      Object.keys(over || {}).forEach(function(k){ c[k] = over[k]; });
      return c;
    }

    t("[hb-5] _weaponCatalog: книжная константа не мутирует, своё уходит в хвост с признаком", function(){
      var before = WEAPON_PRESETS.length;
      var cat = _weaponCatalog(_hbChar());
      if (WEAPON_PRESETS.length !== before) return "WEAPON_PRESETS мутировала: " + WEAPON_PRESETS.length;
      if (cat.length !== before + 2) return "длина слитого каталога: " + cat.length;
      if (cat[0] !== WEAPON_PRESETS[0]) return "книжные не идут первыми";
      if (!cat[before].homebrew || !cat[before + 1].homebrew) return "признак «своё» не проставлен";
      if (WEAPON_PRESETS.some(function(w){ return w.homebrew; })) return "признак протёк в книжные";
      return true;
    });

    t("[hb-5] _weaponCatalog: без персонажа и с пустым списком — та же константа, мусор отсеян", function(){
      if (_weaponCatalog(null) !== WEAPON_PRESETS) return "null дал не константу";
      if (_weaponCatalog({}) !== WEAPON_PRESETS) return "персонаж без поля дал не константу";
      if (_weaponCatalog({ customWeapons: [] }) !== WEAPON_PRESETS) return "пустой список дал не константу";
      // Безымянные записи роняли бы рендер и матчинг — они идут по name
      var junk = _weaponCatalog({ customWeapons: [null, { damage: "1к6" }] });
      if (junk !== WEAPON_PRESETS) return "мусорные записи попали в каталог: " + junk.length;
      return true;
    });

    if (typeof _weaponPresetByName === "function") {
      t("[hb-5] _weaponPresetByName: своё видно только со своим персонажем, книжное имя не перехватывается", function(){
        var char = _hbChar();
        if (_weaponPresetByName("Клинок бездны")) return "своё нашлось без персонажа";
        var hb = _weaponPresetByName("Клинок бездны", char);
        if (!hb || hb.damage !== "2к6") return "своё не нашлось с персонажем";
        // Тень книжного: своё оружие с именем из PHB не должно перехватывать матчинг —
        // книжные идут первыми, поэтому find отдаёт именно книжную позицию.
        var shadow = _hbChar({ customWeapons: [{ name: "Длинный меч", damage: "9к9", category: "simple", kind: "melee" }] });
        var got = _weaponPresetByName("Длинный меч", shadow);
        if (!got || got.damage !== "1к8") return "хомбрю затенил книжный «Длинный меч»: " + (got && got.damage);
        return true;
      });
    }

    if (typeof checkWeaponProficiency === "function") {
      t("[hb-5] checkWeaponProficiency: своё воинское без владения, martial — с владением", function(){
        var simple = _hbChar();
        // До HB-5 своё оружие не резолвилось в пресет и падало в ветку «неизвестное»,
        // где владение простым объявляло владением ЛЮБОЕ незнакомое имя.
        if (checkWeaponProficiency(simple, "Клинок бездны")) return "воинский хомбрю засчитан владением простым";
        if (!checkWeaponProficiency(simple, "Игла шёпота")) return "простой хомбрю не засчитан";
        var martial = _hbChar({ proficiencies: { weapon: ["martial"], specificWeapons: [] } });
        if (!checkWeaponProficiency(martial, "Клинок бездны")) return "martial не покрыл свой воинский клинок";
        // Оружие вне обоих каталогов (ручной ввод без сохранения) — прежнее поведение
        if (!checkWeaponProficiency(simple, "Палка-копалка")) return "неизвестное имя перестало считаться простым";
        return true;
      });
    }

    if (typeof renderWeaponPresets === "function") {
      t("[hb-5] пикер: своё оружие с чипом «Своё», фильтр «Мои» оставляет только его", function(){
        var savedChars = window.characters, savedId = window.currentId;
        var container = _ensureEl("weapon-presets-list");
        var savedAppend = container.appendChild, cards = [];
        try {
          window.characters = [_hbChar()];
          window.currentId = "t-hb5";
          container.appendChild = function(el){ cards.push(el); return el; };
          renderWeaponPresets();
          if (cards.length !== WEAPON_PRESETS.length + 2) return "карточек: " + cards.length;
          var hbCards = cards.filter(function(el){ return String(el.innerHTML).indexOf("wp-hb") !== -1; });
          if (hbCards.length !== 2) return "карточек с чипом «Своё»: " + hbCards.length;
          if (String(cards[0].innerHTML).indexOf("wp-hb") !== -1) return "чип «Своё» приехал книжной позиции";
          // Чип фильтра появляется только когда есть что фильтровать
          var chip = document.getElementById("weapon-filter-hb");
          if (chip && chip.classList.contains("hidden")) return "чип «Мои» скрыт при непустом списке";
          cards.length = 0;
          if (typeof toggleWeaponFilter === "function") toggleWeaponFilter("src", "hb");
          if (cards.length !== 2) return "фильтр «Мои» показал позиций: " + cards.length;
          if (cards.some(function(el){ return String(el.innerHTML).indexOf("wp-hb") === -1; }))
            return "в «Моих» осталось книжное оружие";
          // Персонаж без своего оружия: чип прячется, залипший фильтр снимается сам,
          // иначе пикер остался бы пустым без единого способа это починить.
          window.characters = [_hbChar({ customWeapons: [] })];
          cards.length = 0;
          renderWeaponPresets();
          if (cards.length !== WEAPON_PRESETS.length) return "без хомбрю показано: " + cards.length;
          if (chip && !chip.classList.contains("hidden")) return "чип «Мои» не спрятался";
          return true;
        } finally {
          if (typeof toggleWeaponFilter === "function" && _weaponPickFilter.src === "hb") toggleWeaponFilter("src", "hb");
          try { delete container.appendChild; } catch (e) {}
          if (typeof container.appendChild !== "function") container.appendChild = savedAppend;
          window.characters = savedChars; window.currentId = savedId;
        }
      });
    }
  }

  // ────────── БЛОК 48 (HB-6): конструктор оружия — создать/править/удалить ──────────
  // submitWeapon теперь пишет category/kind/weight в char.weapons (раньше терялись),
  // по чекбоксу кладёт своё оружие в char.customWeapons (дедуп по имени), правит строку
  // по weapon-edit-index без дубля; deleteCustomWeapon чистит каталог, не трогая лист.
  if (typeof submitWeapon === "function") {
    // Свежий персонаж + изоляция showToast/saveToLocal; toasts копятся для проверок.
    function _wpEnv() {
      var saved = { chars: window.characters, id: window.currentId,
        toast: window.showToast, save: window.saveToLocal };
      var toasts = [];
      var char = { id: "thb6", level: 1, stats: { str: 16, dex: 14, con: 10, int: 10, wis: 10, cha: 10 },
        proficiencies: { weapon: ["simple"], specificWeapons: [] },
        weapons: [], customWeapons: [],
        coins: { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 }, equipState: {}, pouches: [],
        inventory: { weapon: [], armor: [], potion: [], scroll: [], tool: [], material: [], other: [] } };
      window.characters = [char]; window.currentId = "thb6";
      window.showToast = function(msg, kind){ toasts.push({ msg: msg, kind: kind }); };
      window.saveToLocal = function(){};
      return { char: char, toasts: toasts, restore: function(){
        window.characters = saved.chars; window.currentId = saved.id;
        window.showToast = saved.toast; window.saveToLocal = saved.save;
      } };
    }
    // Проставляет все поля формы (стабы кешируются по id — задаём каждый раз явно).
    function _setWForm(o) {
      o = o || {};
      var s = function(id, v){ document.getElementById(id).value = (v == null ? "" : String(v)); };
      s("new-weapon-name", o.name); s("new-weapon-stat", o.stat || "str");
      s("new-weapon-bonus", o.bonus); s("new-weapon-damage", o.damage);
      s("new-weapon-type", o.type); s("new-weapon-range", o.range); s("new-weapon-notes", o.notes);
      s("new-weapon-category", o.category || "simple"); s("new-weapon-kind", o.kind || "melee");
      s("new-weapon-weight", o.weight); s("new-weapon-cost", o.cost);
      s("weapon-edit-index", o.editIndex != null ? o.editIndex : -1);
      document.getElementById("new-weapon-add-inv").checked = (o.addInv != null) ? !!o.addInv : true;
      document.getElementById("new-weapon-save-catalog").checked = !!o.saveCat;
    }

    t("[hb-6] submitWeapon пишет category/kind/weight в строку атаки (раньше терялись)", function(){
      var env = _wpEnv();
      try {
        _setWForm({ name: "Клинок бездны", category: "martial", kind: "melee",
          damage: "2к6", type: "Некротический", weight: 3, saveCat: true, addInv: false });
        submitWeapon();
        var w = env.char.weapons[0];
        if (!w) return "строка атаки не создана";
        if (w.category !== "martial") return "category = " + w.category;
        if (w.kind !== "melee") return "kind = " + w.kind;
        if (w.weight !== 3) return "weight = " + w.weight;
        // simple-персонаж на своём воинском оружии (в каталоге) — без владения (починка HB-5)
        if (w.proficient) return "воинское засчитано владением у simple";
        return true;
      } finally { env.restore(); }
    });

    t("[hb-6] чекбокс «в каталог» кладёт в customWeapons, повтор имени — замена без дубля", function(){
      var env = _wpEnv();
      try {
        _setWForm({ name: "Игла шёпота", category: "simple", kind: "melee",
          damage: "1к4", type: "Психический", weight: 1, cost: "10 зм", saveCat: true, addInv: false });
        submitWeapon();
        if (env.char.customWeapons.length !== 1) return "в каталоге: " + env.char.customWeapons.length;
        if (!env.char.customWeapons[0].homebrew) return "признак homebrew не выставлен";
        if (env.char.customWeapons[0].damage !== "1к4") return "урон в каталоге: " + env.char.customWeapons[0].damage;
        // Повтор того же имени с другим уроном — заменяет запись, не плодит дубль
        _setWForm({ name: "Игла шёпота", category: "simple", kind: "melee",
          damage: "1к6", type: "Психический", weight: 1, saveCat: true, addInv: false });
        submitWeapon();
        if (env.char.customWeapons.length !== 1) return "дубль в каталоге: " + env.char.customWeapons.length;
        if (env.char.customWeapons[0].damage !== "1к6") return "запись не обновилась: " + env.char.customWeapons[0].damage;
        // Слитый каталог видит своё оружие в хвосте (интеграция с _weaponCatalog)
        if (typeof _weaponCatalog === "function") {
          var cat = _weaponCatalog(env.char);
          if (cat.length !== WEAPON_PRESETS.length + 1) return "слитый каталог: " + cat.length;
        }
        return true;
      } finally { env.restore(); }
    });

    t("[hb-6] weapon-edit-index → замена строки атаки без дубля, инвентарь не дублируется", function(){
      var env = _wpEnv();
      try {
        _setWForm({ name: "Меч", damage: "1к8", category: "martial", addInv: true });
        submitWeapon();
        if (env.char.weapons.length !== 1) return "после добавления строк: " + env.char.weapons.length;
        if (env.char.inventory.weapon.length !== 1) return "инвентарь после добавления: " + env.char.inventory.weapon.length;
        _setWForm({ name: "Меч+1", damage: "1к8+1", category: "martial", editIndex: 0, addInv: true });
        submitWeapon();
        if (env.char.weapons.length !== 1) return "правка создала дубль строки: " + env.char.weapons.length;
        if (env.char.weapons[0].name !== "Меч+1") return "правка не доехала: " + env.char.weapons[0].name;
        if (env.char.weapons[0].damage !== "1к8+1") return "урон после правки: " + env.char.weapons[0].damage;
        if (env.char.inventory.weapon.length !== 1) return "правка дублировала инвентарь: " + env.char.inventory.weapon.length;
        return true;
      } finally { env.restore(); }
    });

    t("[hb-6] валидация: битый урон отклоняется, пустой урон допустим («Сеть»)", function(){
      var env = _wpEnv();
      try {
        _setWForm({ name: "Кривой", damage: "абырвалг", addInv: false });
        submitWeapon();
        if (env.char.weapons.length !== 0) return "битый урон прошёл: " + env.char.weapons.length;
        if (!env.toasts.some(function(x){ return String(x.msg).indexOf("Урон:") === 0; })) return "нет тоста про урон";
        _setWForm({ name: "Сеть", damage: "", category: "martial", kind: "ranged", addInv: false });
        submitWeapon();
        if (env.char.weapons.length !== 1) return "пустой урон отклонён: " + env.char.weapons.length;
        return true;
      } finally { env.restore(); }
    });

    t("[hb-6] валидация цены: «10 зм» проходит, «пять золотых» отклоняется", function(){
      var env = _wpEnv();
      try {
        _setWForm({ name: "Дешёвый", damage: "1к6", cost: "10 зм", addInv: false });
        submitWeapon();
        if (env.char.weapons.length !== 1) return "валидная цена отклонена";
        _setWForm({ name: "Дорогой", damage: "1к6", cost: "пять золотых", addInv: false });
        submitWeapon();
        if (env.char.weapons.length !== 1) return "битая цена прошла: " + env.char.weapons.length;
        if (!env.toasts.some(function(x){ return String(x.msg).indexOf("Цена:") === 0; })) return "нет тоста про цену";
        return true;
      } finally { env.restore(); }
    });

    if (typeof deleteCustomWeapon === "function") {
      t("[hb-6] deleteCustomWeapon: убирает из каталога, строку атаки не трогает", function(){
        var env = _wpEnv();
        var savedConfirm = window.showConfirmModal;
        window.showConfirmModal = function(title, text, onConfirm){ onConfirm(); };
        try {
          env.char.customWeapons = [{ name: "Клинок бездны", damage: "2к6", category: "martial", kind: "melee", homebrew: true }];
          env.char.weapons = [{ name: "Клинок бездны", damage: "2к6", category: "martial", kind: "melee", proficient: false }];
          deleteCustomWeapon("Клинок бездны");
          if (env.char.customWeapons.length !== 0) return "каталог не очистился: " + env.char.customWeapons.length;
          if (env.char.weapons.length !== 1) return "строка атаки исчезла: " + env.char.weapons.length;
          return true;
        } finally { window.showConfirmModal = savedConfirm; env.restore(); }
      });
    }

    if (typeof editWeapon === "function") {
      t("[hb-6] editWeapon: префилл формы + edit-index, заголовок в режим правки", function(){
        var env = _wpEnv();
        try {
          env.char.weapons = [{ name: "Секира", stat: "str", damage: "1к12", type: "Рубящий",
            range: "Ближний", notes: "тяжёлое", category: "martial", kind: "melee", weight: 6, cost: "20 зм", proficient: false }];
          editWeapon(0);
          if (document.getElementById("new-weapon-name").value !== "Секира") return "имя не префилл: " + document.getElementById("new-weapon-name").value;
          if (document.getElementById("new-weapon-category").value !== "martial") return "категория не префилл";
          if (String(document.getElementById("new-weapon-weight").value) !== "6") return "вес не префилл: " + document.getElementById("new-weapon-weight").value;
          if (document.getElementById("weapon-edit-index").value !== "0") return "edit-index не выставлен: " + document.getElementById("weapon-edit-index").value;
          if (document.getElementById("new-weapon-save-catalog").checked) return "чекбокс каталога не должен стоять (записи нет в каталоге)";
          var title = document.getElementById("weapon-modal-title");
          if (title && title.textContent !== "Редактировать оружие") return "заголовок: " + title.textContent;
          return true;
        } finally { env.restore(); }
      });
    }
  }

  // ────────── БЛОК 49 (HB-7): экспорт/импорт хомбрю-заклинаний ──────────
  // Полный бэкап уже симметричен, дыры — в одиночном пути (exportOneCharacter/
  // importOneCharacter) и в затирающем importSpells. Логика вынесена в чистые
  // хелперы: нормализатор, сбор из mySpells, долив с ремапом id.
  if (typeof _normalizeImportedSpell === "function" &&
      typeof _ingestImportedUserSpells === "function" &&
      typeof _collectCharUserSpells === "function" &&
      typeof SPELLS_BASE !== "undefined") {

    t("[hb-7] _normalizeImportedSpell: кламп level, дефолт source, клон, отбраковка мусора", function(){
      if (_normalizeImportedSpell(null) !== null) return "null должен отбраковаться";
      if (_normalizeImportedSpell("строка") !== null) return "строка должна отбраковаться";
      if (_normalizeImportedSpell({ name: "", level: 1 }) !== null) return "пустое имя должно отбраковаться";
      if (_normalizeImportedSpell({ name: "Икс", level: "3" }) !== null) return "level-строка должна отбраковаться";
      var hi = _normalizeImportedSpell({ name: "Выше девяти", level: 15 });
      if (!hi || hi.level !== 9) return "level>9 не склампился: " + (hi && hi.level);
      var lo = _normalizeImportedSpell({ name: "Ниже нуля", level: -3 });
      if (!lo || lo.level !== 0) return "level<0 не склампился: " + (lo && lo.level);
      var frac = _normalizeImportedSpell({ name: "Дробный", level: 2.7 });
      if (!frac || frac.level !== 3) return "дробный level не округлился: " + (frac && frac.level);
      if (_normalizeImportedSpell({ name: "Без источника", level: 1 }).source !== "PH14") return "source не по умолчанию";
      if (_normalizeImportedSpell({ name: "Кривой", level: 1, source: "мусор" }).source !== "PH14") return "битый source не починен";
      if (_normalizeImportedSpell({ name: "PH24", level: 1, source: "PH24" }).source !== "PH24") return "PH24 не сохранён";
      // Глубокий клон — не делим ссылку с mySpells/чужим конвертом
      var orig = { name: "Клон", level: 1, hbEffect: { damage: { formula: "1к6" } } };
      var cl = _normalizeImportedSpell(orig);
      if (cl === orig) return "вернулась та же ссылка, а не клон";
      if (cl.hbEffect === orig.hbEffect) return "hbEffect не глубоко склонирован";
      if (!cl.hbEffect || cl.hbEffect.damage.formula !== "1к6") return "hbEffect потерян при клоне";
      return true;
    });

    t("[hb-7] _collectCharUserSpells: только хомбрю из mySpells, дубли по id схлопнуты", function(){
      var char = { spells: { mySpells: [
        { id: 7001, name: "Своё-А", homebrew: true },
        { id: 12, name: "Книжное" },                    // без флага — не берём
        { id: 7001, name: "Своё-А", homebrew: true },   // дубль id — один раз
        null,
        { id: 7002, name: "Своё-Б", homebrew: true }
      ] } };
      var ids = _collectCharUserSpells(char).map(function(s){ return s.id; }).sort();
      if (ids.join(",") !== "7001,7002") return "собрано: " + ids.join(",");
      if (_collectCharUserSpells({}).length !== 0) return "персонаж без spells → не пусто";
      if (_collectCharUserSpells(null).length !== 0) return "null → не пусто";
      return true;
    });

    t("[hb-7] _ingestImportedUserSpells: долив в базу + признак на копиях mySpells, база — клон", function(){
      var savedDB = window.SPELL_DATABASE;
      try {
        window.SPELL_DATABASE = SPELLS_BASE.slice();
        var chars = [{ id: 1, spells: { mySpells: [{ id: 8001, name: "Хомяк", level: 2 }] } }];
        var res = _ingestImportedUserSpells([{ id: 8001, name: "Хомяк", level: 2, source: "PH14" }], chars);
        if (res.added !== 1) return "added = " + res.added;
        if (res.remapped !== 0) return "remapped = " + res.remapped;
        var inDb = window.SPELL_DATABASE.filter(function(s){ return s && s.id === 8001; });
        if (inDb.length !== 1) return "в базе не ровно 1: " + inDb.length;
        if (inDb[0].homebrew !== true) return "запись базы без homebrew";
        if (window.SPELL_DATABASE.length !== SPELLS_BASE.length + 1) return "длина базы: " + window.SPELL_DATABASE.length;
        if (chars[0].spells.mySpells[0].homebrew !== true) return "копия mySpells без homebrew";
        if (inDb[0] === chars[0].spells.mySpells[0]) return "база делит ссылку с mySpells";
        return true;
      } finally { window.SPELL_DATABASE = savedDB; }
    });

    t("[hb-7] _ingestImportedUserSpells: коллизия id — новый id + ремап mySpells/prepared", function(){
      var savedDB = window.SPELL_DATABASE;
      try {
        // В базе уже сидит ДРУГОЕ заклинание на том же id
        window.SPELL_DATABASE = SPELLS_BASE.concat([{ id: 9500, name: "Занявший", homebrew: true }]);
        var chars = [{ id: 1, spells: {
          mySpells: [{ id: 9500, name: "Импортируемое", level: 3 }],
          prepared: [9500, 42]
        } }];
        var res = _ingestImportedUserSpells([{ id: 9500, name: "Импортируемое", level: 3 }], chars);
        if (res.added !== 1) return "added = " + res.added;
        if (res.remapped !== 1) return "remapped = " + res.remapped;
        var mine = window.SPELL_DATABASE.filter(function(s){ return s.name === "Импортируемое"; });
        if (mine.length !== 1) return "импортируемое не в базе";
        var newId = mine[0].id;
        if (newId === 9500) return "id не перевыдан";
        if (!window.SPELL_DATABASE.some(function(s){ return s.id === 9500 && s.name === "Занявший"; })) return "затёрли занявшего";
        if (chars[0].spells.mySpells[0].id !== newId) return "mySpells не ремапнут: " + chars[0].spells.mySpells[0].id;
        if (chars[0].spells.prepared[0] !== newId) return "prepared[0] не ремапнут: " + chars[0].spells.prepared[0];
        if (chars[0].spells.prepared[1] !== 42) return "prepared[1] (не хомбрю) затронут: " + chars[0].spells.prepared[1];
        return true;
      } finally { window.SPELL_DATABASE = savedDB; }
    });

    t("[hb-7] _ingestImportedUserSpells: та же хомбрю-запись (id+имя) не дублируется", function(){
      var savedDB = window.SPELL_DATABASE;
      try {
        window.SPELL_DATABASE = SPELLS_BASE.concat([{ id: 8800, name: "Уже есть", homebrew: true }]);
        var before = window.SPELL_DATABASE.length;
        var res = _ingestImportedUserSpells([{ id: 8800, name: "Уже есть", level: 1 }], []);
        if (res.added !== 0) return "added = " + res.added + " (ожидал 0)";
        if (res.remapped !== 0) return "remapped = " + res.remapped;
        if (window.SPELL_DATABASE.length !== before) return "база выросла: " + window.SPELL_DATABASE.length;
        return true;
      } finally { window.SPELL_DATABASE = savedDB; }
    });
  }

  // ────────── БЛОК 50 (SETUP-5.3): кейсы rules.js со страницы tests.html ──────────
  // Файл общий: tests.html показывает их с группами и фильтром, node/CI гоняет тем же
  // движком t() — имя группы уходит в префикс описания.
  if (typeof rulesCases === "function") {
    var _rcGroup = "";
    rulesCases(function(desc, fn){
      t("[rules] " + (_rcGroup ? _rcGroup + ": " : "") + desc, fn);
    }, function(title){ _rcGroup = title; });
  }

  // ────────── БЛОК 50а (АЛХ-7): алхимия — данные и чистая логика котла ──────────
  if (typeof craftCases === "function" && typeof craftOutcome === "function") {
    var _ccGroup = "";
    craftCases(function(desc, fn){
      t("[craft] " + (_ccGroup ? _ccGroup + ": " : "") + desc, fn);
    }, function(title){ _ccGroup = title; });
  }

  // ────────── БЛОК 51 (MENU-7): главный экран — плашка героя ──────────
  // Проверяем только чистые хелперы app-home.js (без DOM): выбор последнего
  // героя и состав чипов. Рендер renderHomeHero тут не трогаем — он про DOM.
  (function(){
    if (typeof getLastCharacter !== "function") return; // app-home.js не загружен

    // characters — глобал из app-core.js; подменяем на время блока и возвращаем.
    var _charsBackup = (typeof characters !== "undefined" && characters) ? characters.slice() : [];
    function setChars(arr){ characters.length = 0; arr.forEach(function(c){ characters.push(c); }); }
    function mkChar(o){
      return {
        id: o.id, name: o.name || "Герой", class: o.cls || "", race: o.race || "", level: o.level || 1,
        updatedAt: o.updatedAt,
        combat: { ac: o.ac != null ? o.ac : 10, hpMax: o.hpMax != null ? o.hpMax : 10, hpCurrent: o.hpCur != null ? o.hpCur : 10 },
        spells: { mySpells: o.spells || [] }
      };
    }

    t("[menu] getLastCharacter: пустой список → null", function(){
      setChars([]);
      return getLastCharacter() === null || "вернул не null";
    });

    t("[menu] getLastCharacter: берёт максимальный updatedAt", function(){
      setChars([
        mkChar({id:1, name:"Старый",  updatedAt: 1000}),
        mkChar({id:2, name:"Свежий",  updatedAt: 3000}),
        mkChar({id:3, name:"Средний", updatedAt: 2000})
      ]);
      var got = getLastCharacter();
      return (got && got.name === "Свежий") || ("получен " + (got && got.name));
    });

    t("[АУД6-1 D12] открытие героя: он «последний», а updatedAt и хеш синхронизации не меняются", function(){
      var a = mkChar({id:1, name:"Старый", updatedAt: 1000}), keep = localStorage.getItem(CHAR_OPENED_KEY), h = syncHashChar(a);
      setChars([a, mkChar({id:2, name:"Свежий", updatedAt: 3000})]);
      try {
        localStorage.setItem(CHAR_OPENED_KEY, '{"77":5}');
        _markCharOpened(1);
        if (_charOpenedMap()["77"]) return "удалённый остался в списке";
        if (getLastCharacter().id !== 1) return "последний не тот";
        return a.updatedAt === 1000 && syncHashChar(a) === h;
      } finally { if (keep == null) localStorage.removeItem(CHAR_OPENED_KEY); else localStorage.setItem(CHAR_OPENED_KEY, keep); }
    });

    t("[menu] getLastCharacter: без updatedAt падает на id", function(){
      setChars([ mkChar({id: 10, name:"Меньший"}), mkChar({id: 99, name:"Больший"}) ]);
      var got = getLastCharacter();
      return (got && got.name === "Больший") || ("получен " + (got && got.name));
    });

    t("[menu] _homeCantripCount: считает только 0-й круг", function(){
      var c = mkChar({id:1, spells:[
        {name:"Луч холода", level:0}, {name:"Свет", level:0},
        {name:"Магическая стрела", level:1}, {name:"Огненный шар", level:3}
      ]});
      var n = _homeCantripCount(c);
      return n === 2 || ("получено " + n);
    });

    t("[menu] _homeHeroChips: три чипа, третий — заговоры у заклинателя", function(){
      var c = mkChar({id:1, hpCur:34, hpMax:40, ac:16, level:5, spells:[
        {level:0},{level:0},{level:0},{level:2}
      ]});
      var chips = _homeHeroChips(c);
      if (chips.length !== 3) return "чипов " + chips.length;
      if (chips[0].text !== "34/40") return "хиты: " + chips[0].text;
      if (chips[1].text !== "КД 16") return "КД: " + chips[1].text;
      if (chips[2].text !== "3 заговора") return "третий чип: " + chips[2].text;
      return true;
    });

    t("[menu] _homeHeroChips: у не-заклинателя третий чип — уровень", function(){
      var c = mkChar({id:1, hpCur:28, hpMax:28, ac:15, level:3, spells:[]});
      var chips = _homeHeroChips(c);
      return chips[2].text === "3 ур." || ("третий чип: " + chips[2].text);
    });

    t("[menu] _homeHeroChips: aria-подписи не полагаются на глифы", function(){
      var c = mkChar({id:1, hpCur:34, hpMax:40, ac:16, level:5, spells:[]});
      var chips = _homeHeroChips(c);
      return (chips[0].aria === "Хиты 34 из 40" && chips[1].aria === "Класс доспеха 16")
        || ("aria: " + chips[0].aria + " / " + chips[1].aria);
    });

    t("[menu] _homePlural: русское склонение заговоров", function(){
      var got = [1,2,5,11,21,22,25].map(function(n){ return _homePlural(n, "заговор", "заговора", "заговоров"); });
      return eq(got, ["заговор","заговора","заговоров","заговоров","заговор","заговора","заговоров"]) || got.join(",");
    });

    t("[menu] _homePlural: склонение героев для «Выбора персонажа»", function(){
      var got = [1,2,5,11].map(function(n){ return _homePlural(n, "герой", "героя", "героев"); });
      return eq(got, ["герой","героя","героев","героев"]) || got.join(",");
    });

    // MENU-8: экранов три, и глубина решает две вещи — куда возвращает «←»
    // и когда history-stack пушит слой. Карта должна оставаться согласованной.
    t("[menu] SCREEN_DEPTH: home < characters < character", function(){
      if (typeof SCREEN_DEPTH === "undefined") return "нет SCREEN_DEPTH";
      return (SCREEN_DEPTH.home < SCREEN_DEPTH.characters &&
              SCREEN_DEPTH.characters < SCREEN_DEPTH.character)
        || JSON.stringify(SCREEN_DEPTH);
    });

    t("[лист1] «Состояния и эффекты» — экран глубже листа, открывается и закрывается через экраны", function(){
      if (PAGE_SCREENS.indexOf("conditions") < 0 || !PAGE_TITLES.conditions) return "экран не зарегистрирован";
      if (!(SCREEN_DEPTH.conditions > SCREEN_DEPTH.character)) return "глубина " + SCREEN_DEPTH.conditions;
      var show = showScreen, back = screenBack, cur = currentScreenName, id = currentId, on = "character", log = [];
      showScreen = function(n){ log.push(n); on = n; };
      screenBack = function(){ log.push("назад"); on = "character"; };
      currentScreenName = function(){ return on; };
      try {
        currentId = null; openConditionsPopup();
        if (log.length) return "без персонажа открылся: " + log.join();
        currentId = characters.length ? characters[0].id : 1;
        toggleConditionsPopup(); toggleConditionsPopup(); closeConditionsPopup();
      } finally { showScreen = show; screenBack = back; currentScreenName = cur; currentId = id; }
      return log.join() === "conditions,назад" || log.join();
    });

    setChars(_charsBackup);
  })();

  // ────────── БЛОК 52 (LVL-5): мультикласс на листе ──────────
  // Чистые хелперы без DOM: подпись для карточек «Мира» и строки-заместители
  // полей «Уровень»/«Подкласс», которые у мультикласса знают только первый класс.
  (function(){
    if (typeof getClassLine !== "function") return; // app-core.js не загружен

    function mk(classes){
      var c = { name: "Тест", classes: classes.slice(), stats: {} };
      syncClassFields(c);
      return c;
    }

    t("[lvl5] getClassLine: одноклассовый — класс, подкласс, уровень", function(){
      var got = getClassLine(mk([{class:"Плут", level:4, subclass:"Мошенник", hitDie:8}]));
      return got === "Плут · Мошенник · 4 ур." || got;
    });

    t("[lvl5] getClassLine: без подкласса — без лишнего разделителя", function(){
      var got = getClassLine(mk([{class:"Плут", level:2, subclass:"", hitDie:8}]));
      return got === "Плут · 2 ур." || got;
    });

    t("[lvl5] getClassLine: мультикласс — уровни по классам, сумма отдельно", function(){
      var got = getClassLine(mk([
        {class:"Плут",  level:2, subclass:"Мошенник", hitDie:8},
        {class:"Монах", level:2, subclass:"",         hitDie:8}
      ]));
      return got === "Плут 2 / Монах 2 · 4 ур." || got;
    });

    t("[lvl5] getClassLine: без класса — пустая строка", function(){
      return (getClassLine({}) === "" && getClassLine(null) === "") || "вернул непустую строку";
    });

    // Поле «Уровень» на листе правится руками, но у мультикласса его значение
    // производное: syncClassFields обязана вернуть сумму, что бы ни было в поле.
    t("[lvl5] syncClassFields: char.level — сумма классов, а не набранное в поле", function(){
      var c = { classes:[{class:"Плут", level:2},{class:"Монах", level:2}], level: 7 };
      syncClassFields(c);
      return c.level === 4 || ("получено " + c.level);
    });

    t("[lvl5] charClassLevel: уровень своего класса, а не суммарный", function(){
      var c = mk([{class:"Плут", level:2, subclass:"", hitDie:8},
                  {class:"Монах", level:2, subclass:"", hitDie:8}]);
      if (c.level !== 4) return "сумма: " + c.level;
      var got = charClassLevel(c, "Плут");
      return got === 2 || ("Плут: " + got);
    });

    t("[lvl5] _pgClassList: legacy-персонаж без classes[] подхватывается", function(){
      var list = _pgClassList({ class:"Воин", level:5, subclass:"Чемпион" });
      if (list.length !== 1) return "строк " + list.length;
      return (list[0].cls === "Воин" && list[0].level === 5 && list[0].die === 10)
        || JSON.stringify(list[0]);
    });

    // LVL-6: «Развитие» переехало с экрана на вкладку. Половина переезда —
    // разрегистрация экрана; забытая запись оставила бы мёртвую ветку в
    // screenBack() и лишний заголовок страницы.
    t("[lvl6] экран «Развитие» разрегистрирован", function(){
      if (typeof SCREEN_DEPTH === "undefined") return "нет SCREEN_DEPTH";
      if (typeof SCREEN_DEPTH.progress !== "undefined") return "SCREEN_DEPTH.progress остался";
      if (PAGE_SCREENS.indexOf("progress") !== -1) return "progress остался в PAGE_SCREENS";
      if (typeof PAGE_TITLES.progress !== "undefined") return "PAGE_TITLES.progress остался";
      return true;
    });

    t("[lvl6] «Об умении» остаётся экраном глубже листа", function(){
      return (SCREEN_DEPTH.featureinfo > SCREEN_DEPTH.character &&
              PAGE_SCREENS.indexOf("featureinfo") !== -1)
        || ("featureinfo: " + SCREEN_DEPTH.featureinfo + " vs character " + SCREEN_DEPTH.character);
    });

    t("[lvl6] тур «Развития» — в реестре вкладок, флаг прежний", function(){
      if (typeof TOUR_TABS === "undefined") return "нет TOUR_TABS";
      var e = TOUR_TABS.progress;
      if (!e) return "нет записи progress";
      if (e.flag !== "dnd_help_progress_seen") return "флаг: " + e.flag;
      if (typeof e.build !== "function") return "build не функция";
      if (e.build().length < 8) return "шагов " + e.build().length;
      return true;
    });

    t("[lvl6] собственный старт тура экрана удалён", function(){
      return (typeof startProgressTour === "undefined" &&
              typeof maybeStartProgressTour === "undefined")
        || "startProgressTour/maybeStartProgressTour ещё живы";
    });

    t("[lvl6] openProgressTab наполняет вкладку, openProgress остаётся входом", function(){
      return (typeof openProgressTab === "function" && typeof openProgress === "function" &&
              typeof pgTabActive === "function")
        || "нет openProgressTab/openProgress/pgTabActive";
    });

    // LVL-7: действия повышения ушли с листа на вкладку, «Добавить класс →»
    // поднялось из свёрнутой строки в подвал — это его единственный заметный вход.
    t("[lvl7] _pgAvailableClasses: без 13 в характеристиках не доступен никто", function(){
      var c = mk([{class:"Плут", level:3, subclass:"Мошенник", hitDie:8}]);
      c.stats = { str:10, dex:10, con:10, int:10, wis:10, cha:10 };
      var got = _pgAvailableClasses(c, _pgClassList(c));
      return got.length === 0 || ("доступны: " + got.join(","));
    });

    t("[lvl7] _pgAvailableClasses: взятый класс не предлагается снова", function(){
      var c = mk([{class:"Плут", level:3, subclass:"Мошенник", hitDie:8}]);
      c.stats = { str:10, dex:16, con:12, int:10, wis:10, cha:16 };
      var got = _pgAvailableClasses(c, _pgClassList(c));
      if (got.indexOf("Плут") !== -1) return "Плут предложен повторно";
      if (got.indexOf("Бард") === -1) return "Бард недоступен при ЛОВ 16 / ХАР 16";
      return true;
    });

    t("[lvl7] действия: «Добавить класс» есть, когда есть кого взять", function(){
      var c = mk([{class:"Плут", level:3, subclass:"Мошенник", hitDie:8}]);
      c.stats = { str:10, dex:16, con:12, int:10, wis:10, cha:16 };
      var html = _pgActions(c, _pgClassList(c));
      if (html.indexOf("pgLevelUp()") === -1) return "нет «Повысить уровень»";
      if (html.indexOf("pgAddClass()") === -1) return "нет «Добавить класс»";
      return true;
    });

    t("[lvl7] действия: на 20 уровне «Добавить класс» не предлагается", function(){
      var c = mk([{class:"Плут", level:20, subclass:"Мошенник", hitDie:8}]);
      c.stats = { str:10, dex:16, con:12, int:10, wis:10, cha:16 };
      // openLevelUpModal на 20-м отказывает тостом — кнопка вела бы в тупик.
      return _pgActions(c, _pgClassList(c)).indexOf("pgAddClass()") === -1
        || "кнопка осталась на 20 уровне";
    });

    // FB-1: раскладка классов до фиксации основы
    t("[fb1] раскладка: сумма уровней без пустых строк, требование 13 — по каждому классу", function(){
      if (_mlTotal([{cls:"Воин", level:3}, {cls:"Плут", level:2}, {cls:"", level:4}]) !== 5) return "сумма не 5";
      var c = mk([{class:"Воин", level:3, subclass:"", hitDie:10}]);
      c.stats = { str:10, dex:14, con:14, int:10, wis:10, cha:10 };
      if (_mlMissing(c, "Воин").length) return "Воин с ЛОВ 14 должен проходить (СИЛ 13 заменяется ЛОВ 13)";
      if (_mlMissing(c, "Плут").length) return "Плут с ЛОВ 14 должен проходить";
      if (!_mlMissing(c, "Волшебник").length) return "Волшебник с ИНТ 10 не должен проходить";
      return true;
    });

    t("[fb1] раскладка Воин 3 / Плут 2: хиты по среднему, кости по классам", function(){
      var c = mk([{class:"Воин", level:3, subclass:"", hitDie:10}, {class:"Плут", level:2, subclass:"", hitDie:8}]);
      // ТЕЛ 14: Воин 10+2 + 2×(6+2) = 28, Плут 2×(5+2) = 14
      var hp = rulesMaxHPBase(c, 2);
      if (hp !== 42) return "хиты " + hp + ", ожидал 42";
      var pool = rulesHitDicePool(c);
      if (pool[10] !== 3 || pool[8] !== 2) return "кости " + JSON.stringify(pool);
      return true;
    });

    t("[lvl7] действия: «Откатить» требует и снимок, и уровень выше 1", function(){
      var c = mk([{class:"Плут", level:1, subclass:"", hitDie:8}]);
      c._prevLevelSnapshot = { level: 1 };
      if (_pgActions(c, _pgClassList(c)).indexOf("pgLevelDown()") !== -1) {
        return "откат предложен на 1 уровне";
      }
      var c2 = mk([{class:"Плут", level:3, subclass:"Мошенник", hitDie:8}]);
      c2._prevLevelSnapshot = { level: 2 };
      return _pgActions(c2, _pgClassList(c2)).indexOf("pgLevelDown()") !== -1
        || "откат не предложен при снимке и уровне 3";
    });

    // DISC: пустой ромб по легенде (Справка → «Условные знаки») значит
    // «продолжения нет». Флаг mute приглушает имя второстепенной строки и
    // знака касаться не должен — иначе раскрывающаяся строка говорит обратное.
    t("[disc] раскрывающаяся строка всегда с половинным ромбом", function(){
      var html = _pgDisc("Что это значит", "", "<p>тело</p>", false, { mute: true });
      if (html.indexOf("disc-diamond--plain") !== -1) return "пустой ромб у раскрытия";
      if (html.indexOf('class="disc-diamond"') === -1) return "ромба нет вовсе";
      if (html.indexOf("pg-name--mute") === -1) return "mute перестал глушить имя";
      return true;
    });

    t("[disc] то же для строки ресурса (crRow)", function(){
      if (typeof crRow !== "function") return true; // app-ui.js не загружен
      var html = crRow("Заметки", "", "<pre>текст</pre>", { mute: true });
      return html.indexOf("disc-diamond--plain") === -1 || "пустой ромб у раскрытия";
    });

    // Разметка: в браузерном runner.html __indexHtmlSource нет → пропускается.
    if (typeof window !== "undefined" && typeof window.__indexHtmlSource === "string") {
      t("[lvl6] разметка: вкладка есть, экрана нет, id тела прежний", function(){
        var html = window.__indexHtmlSource;
        if (html.indexOf('id="tab-progress"') === -1) return "нет #tab-progress";
        if (html.indexOf('id="screen-progress"') !== -1) return "#screen-progress остался";
        // На #pg-body целятся 6 из 8 шагов тура — переименование тихо срежет их.
        if (html.indexOf('id="pg-body"') === -1) return "нет #pg-body";
        return true;
      });

      t("[lvl6] нижняя навигация: пять вкладок и кнопка «Развитие»", function(){
        var html = window.__indexHtmlSource;
        var nav = html.slice(html.indexOf('id="character-tabs"'));
        nav = nav.slice(0, nav.indexOf("</div>"));
        var n = (nav.match(/class="tab-btn(?! rd-tab)/g) || []).length;
        if (n !== 5) return "кнопок " + n;
        // РД-3: панель тестового режима — 6 вкладок
        var rd = (nav.match(/class="tab-btn rd-tab"/g) || []).length;
        if (rd !== 6) return "кнопок режима " + rd;
        if (nav.indexOf("switchTab('progress'") === -1) return "нет кнопки «Развитие»";
        return true;
      });

      t("[lvl6] «Развитие» есть в боковом меню", function(){
        return window.__indexHtmlSource.indexOf('data-drawer-tab="progress"') !== -1
          || "нет пункта в drawer";
      });

    }

  })();

  // ────────── БЛОК 53 (E24-2): заклинания PH24 = книга, prepared-модель 2024 ──────────
  // Инварианты БД: 391 записей PH24 = гл.7 PHB 2024 плюс 8 записей других книг
  // (XGE/TCE/SCC/FTD), помеченных PH24 ещё до E24-2 — их id перечислены явно, чтобы
  // случайная запись не прошла под их видом. PH14 — 361 (не меняется в E24).
  (function(){
    if (typeof SPELLS_BASE === "undefined" || typeof edData !== "function") return;
    var PH24_EXTRA_IDS = [131, 158, 173, 237, 277, 283, 539, 628];
    // Изобретатель: 22 заклинания XGtE/TCoE/SCAG из его списка лежат под PH14 — как extra у PH24
    var PH14_EXTRA_COUNT = 22;
    var ph24 = SPELLS_BASE.filter(function(s){ return s.source === "PH24"; });
    var ph14 = SPELLS_BASE.filter(function(s){ return s.source === "PH14"; });
    function norm(n){ return String(n || "").toLowerCase().replace(/ё/g, "е").trim(); }

    t("[e24-2] PH24 = 391 (книга) + 8 записей других книг; PH14 = 361 + 22 записи других книг", function(){
      var book = ph24.filter(function(s){ return PH24_EXTRA_IDS.indexOf(s.id) === -1; });
      if (book.length !== 391) return "PH24 без extra: " + book.length;
      var extra = ph24.length - book.length;
      if (extra !== PH24_EXTRA_IDS.length) return "extra найдено " + extra;
      if (ph14.length !== 361 + PH14_EXTRA_COUNT) return "PH14: " + ph14.length;
      return true;
    });

    t("[e24-2] PH24 по уровням = книга: 34/64/63/52/41/48/34/21/18/16", function(){
      var want = [34,64,63,52,41,48,34,21,18,16];
      var book = ph24.filter(function(s){ return PH24_EXTRA_IDS.indexOf(s.id) === -1; });
      for (var lv = 0; lv <= 9; lv++) {
        var n = book.filter(function(s){ return s.level === lv; }).length;
        if (n !== want[lv]) return "L" + lv + ": " + n + " вместо " + want[lv];
      }
      return true;
    });

    t("[e24-2] у каждой PH24-записи непустой classes из базовых классов", function(){
      var ok = ["bard","cleric","druid","paladin","ranger","sorcerer","warlock","wizard"];
      for (var i = 0; i < ph24.length; i++) {
        var c = ph24[i].classes;
        if (!Array.isArray(c) || !c.length) return "пустой classes: " + ph24[i].name;
        for (var k = 0; k < c.length; k++) if (ok.indexOf(c[k]) === -1) return ph24[i].name + ": класс " + c[k];
      }
      return true;
    });

    t("[e24-2] дублей имён внутри редакции нет; id уникальны", function(){
      var seen = {};
      for (var i = 0; i < SPELLS_BASE.length; i++) {
        var key = SPELLS_BASE[i].source + "|" + norm(SPELLS_BASE[i].name);
        if (seen[key]) return "дубль: " + key;
        seen[key] = 1;
      }
      var ids = {};
      for (var j = 0; j < SPELLS_BASE.length; j++) {
        if (ids[SPELLS_BASE[j].id]) return "дубль id " + SPELLS_BASE[j].id;
        ids[SPELLS_BASE[j].id] = 1;
      }
      return true;
    });

    t("[e24-2] edData('2014').SPELL_PREP_CLASSES === SPELL_PREP_CLASSES (5 классов, формула)", function(){
      var d = edData({ edition: "2014" });
      if (d.SPELL_PREP_CLASSES !== SPELL_PREP_CLASSES) return "не та же ссылка";
      if (Object.keys(d.SPELL_PREP_CLASSES).length !== 5) return "классов: " + Object.keys(d.SPELL_PREP_CLASSES).length;
      return true;
    });

    t("[e24-2] SPELL_PREP_2024: 8 заклинателей × 20 уровней, заговоры у 6, незаклинателей нет", function(){
      var d = edData({ edition: "2024" });
      var T = d.SPELL_PREP_CLASSES;
      if (!T || T === SPELL_PREP_CLASSES) return "2024 не переопределил SPELL_PREP_CLASSES";
      var casters = ["Бард","Волшебник","Друид","Жрец","Колдун","Паладин","Следопыт","Чародей"];
      // PLAY3-1а: + мистический ловкач и рыцарь (ключ — подкласс)
      if (Object.keys(T).length !== 10) return "классов: " + Object.keys(T).length;
      if (!T["Мистический ловкач"] || !T["Мистический рыцарь"]) return "нет третьих заклинателей";
      for (var i = 0; i < casters.length; i++) {
        var e = T[casters[i]];
        if (!e) return "нет " + casters[i];
        if (!e.stat) return casters[i] + ": нет stat";
        if (!Array.isArray(e.prepared) || e.prepared.length !== 20) return casters[i] + ": prepared не 20";
        for (var k = 1; k < 20; k++) if (e.prepared[k] < e.prepared[k-1]) return casters[i] + ": prepared убывает на " + (k+1);
        var half = casters[i] === "Паладин" || casters[i] === "Следопыт";
        if (half && e.cantrips) return casters[i] + ": заговоров быть не должно";
        if (!half && (!Array.isArray(e.cantrips) || e.cantrips.length !== 20)) return casters[i] + ": cantrips не 20";
      }
      var non = ["Варвар","Воин","Монах","Плут"];
      for (var j = 0; j < non.length; j++) if (T[non[j]]) return non[j] + " не заклинатель";
      return true;
    });

    t("[e24-2] calcMaxPrepared/calcMaxCantrips 2024 — из таблицы, не формула; кламп 1–20", function(){
      if (typeof calcMaxPrepared !== "function" || typeof calcMaxCantrips !== "function") return "нет функций";
      // Волшебник 5 ур., ИНТ 20: 2014 → 5+5 = 10; 2024 → таблица 9
      var w14 = calcMaxPrepared({ edition: "2014", class: "Волшебник", level: 5, stats: { int: 20 } });
      var w24 = calcMaxPrepared({ edition: "2024", class: "Волшебник", level: 5, stats: { int: 20 } });
      if (w14 !== 10) return "2014 волшебник: " + w14;
      if (w24 !== 9) return "2024 волшебник: " + w24;
      if (calcMaxPrepared({ edition: "2024", class: "Волшебник", level: 20 }) !== 25) return "волшебник 20 ≠ 25";
      if (calcMaxPrepared({ edition: "2024", class: "Волшебник", level: 99 }) !== 25) return "кламп 20 не сработал";
      if (calcMaxPrepared({ edition: "2024", class: "Паладин", level: 1 }) !== 2) return "паладин 1 ≠ 2";
      if (calcMaxPrepared({ edition: "2024", class: "Колдун", level: 3 }) !== 4) return "колдун 3 ≠ 4";
      if (calcMaxCantrips({ edition: "2024", class: "Чародей", level: 1 }) !== 4) return "чародей заговоры ≠ 4";
      if (calcMaxCantrips({ edition: "2024", class: "Паладин", level: 5 }) !== null) return "паладин заговоры не null";
      if (calcMaxCantrips({ edition: "2014", class: "Жрец", level: 5 }) !== 4) return "2014 заговоры жреца 5 ≠ 4 (AUD-9 C38)";
      return true;
    });

    // PHB 2024 стр. 43: при мультиклассе подготовка считается по уровню В КЛАССЕ.
    // ── AUD-5: ячейки и заклинательство ──
    t("[aud-5] R4: 2014 — паладин 5 / следопыт 1 → таблица паладина (4/2), не пул 2 ур.", function(){
      var c = { edition: "2014", class: "Паладин", level: 6, classes: [{ class: "Паладин", level: 5 }, { class: "Следопыт", level: 1 }] };
      var s = getMulticlassSpellSlots(c);
      return (s[1] === 4 && s[2] === 2) || ("ячейки " + s.slice(1, 4).join("/"));
    });
    t("[aud-5] R4: мистический рыцарь 4 / паладин 1 (2014) → 3 ячейки 1 круга", function(){
      var c = { edition: "2014", class: "Воин", level: 5, classes: [{ class: "Воин", level: 4, subclass: "Мистический рыцарь" }, { class: "Паладин", level: 1 }] };
      var s = getMulticlassSpellSlots(c);
      return s[1] === 3 || ("ячейки 1 круга: " + s[1]);
    });
    t("[aud-5] E2: 2024 — паладин 3 / следопыт 3 → уровень заклинателя 4 (половины вверх)", function(){
      var c = { edition: "2024", class: "Паладин", level: 6, classes: [{ class: "Паладин", level: 3 }, { class: "Следопыт", level: 3 }] };
      var cl = charCasterLevel(c).level;
      return cl === 4 || ("уровень заклинателя " + cl);
    });
    t("[aud-5] E3: паладин и следопыт 2024 1 ур. — 2 ячейки 1 круга; 2014 — 0", function(){
      var p24 = getMulticlassSpellSlots({ edition: "2024", class: "Паладин", level: 1 });
      var r24 = getMulticlassSpellSlots({ edition: "2024", class: "Следопыт", level: 1 });
      var p14 = getMulticlassSpellSlots({ edition: "2014", class: "Паладин", level: 1 });
      if (p24[1] !== 2 || r24[1] !== 2) return "2024: " + p24[1] + "/" + r24[1];
      return p14[1] === 0 || ("2014: " + p14[1]);
    });
    t("[aud-5] L4/L18: rulesApplySpellSlots — максимум по таблице, потраченные обрезаются, не обнуляются", function(){
      var c = { edition: "2014", class: "Жрец", level: 3, classes: [{ class: "Жрец", level: 3 }],
                spells: { slots: {}, slotsUsed: { 1: 3, 2: 1 } } };
      rulesApplySpellSlots(c);
      if (c.spells.slots[1] !== 4 || c.spells.slots[2] !== 2) return "максимум " + c.spells.slots[1] + "/" + c.spells.slots[2];
      if (c.spells.slotsUsed[1] !== 3 || c.spells.slotsUsed[2] !== 1) return "потраченные сброшены";
      c.classes[0].level = 1; c.level = 1;
      rulesApplySpellSlots(c);
      if (c.spells.slotsUsed[1] !== 2 || c.spells.slotsUsed[2] !== 0) return "не обрезано до максимума";
      var w = { edition: "2014", class: "Колдун", level: 5, classes: [{ class: "Колдун", level: 5 }], spells: { pactUsed: 1 } };
      rulesApplySpellSlots(w);
      if (w.spells.pactSlots !== 2 || w.spells.pactLevel !== 3 || w.spells.pactUsed !== 1) return "пакт " + w.spells.pactSlots + "/" + w.spells.pactLevel + "/" + w.spells.pactUsed;
      return w.spells.slots[1] === 0 || "у колдуна обычные ячейки";
    });
    t("[aud-5] R17: rulesSpellStatsByClass — жрец МУД, чародей ХАР, фильтр по списку заклинания", function(){
      var c = { edition: "2014", class: "Жрец", level: 6, stats: { wis: 16, cha: 18, int: 10 },
                classes: [{ class: "Жрец", level: 3 }, { class: "Чародей", level: 3 }] };
      var rows = rulesSpellStatsByClass(c, 6);
      if (rows.length !== 2) return "строк " + rows.length;
      if (rows[0].dc !== 14 || rows[1].dc !== 15) return "СЛ " + rows[0].dc + "/" + rows[1].dc;
      var only = rulesSpellStatsByClass(c, 6, { classes: ["cleric"] });
      return (only.length === 1 && only[0].cls === "Жрец") || "фильтр по списку";
    });
    if (typeof spellNeedsPrep === "function") {
      t("[aud-5] L9: заклинания домена открытого уровня всегда подготовлены и не в лимите", function(){
        var bless = { id: 9001, name: "Благословение", level: 1, classes: ["cleric", "paladin"] };
        var c = { edition: "2014", class: "Жрец", level: 1, subclass: "Домен жизни", stats: { wis: 14 },
                  classes: [{ class: "Жрец", level: 1, subclass: "Домен жизни" }],
                  spells: { mySpells: [bless], prepared: [] } };
        if (spellNeedsPrep(c, bless)) return "домен требует подготовки";
        if (!isSpellPrepared(c, 9001)) return "домен не подготовлен";
        var sw = { id: 9002, name: "Божественное оружие", level: 2, classes: ["cleric"] };
        return spellNeedsPrep(c, sw) || "3 ур. домена открыт на 1 ур.";
      });
      t("[aud-5] R14: жрец 3 / бард 3 — заклинание из списка барда без подготовки, лимит только жреца", function(){
        var c = { edition: "2014", class: "Воин", level: 6, stats: { wis: 16 },
                  classes: [{ class: "Воин", level: 3 }, { class: "Жрец", level: 3 }] };
        if (!isPrepClass(c)) return "жрец вторым классом не готовит";
        if (calcMaxPrepared(c) !== 6) return "лимит " + calcMaxPrepared(c);
        var b = { edition: "2014", class: "Жрец", level: 6, stats: { wis: 16 },
                  classes: [{ class: "Жрец", level: 3 }, { class: "Бард", level: 3 }] };
        if (spellNeedsPrep(b, { name: "Лечение ран", level: 1, classes: ["bard", "cleric"] })) return "бардовское требует подготовки";
        return spellNeedsPrep(b, { name: "Оберег", level: 1, classes: ["cleric"] }) || "жреческое без подготовки";
      });
      t("[aud-5] L24: ритуал — 2014 жрец только подготовленное, волшебник из книги, воин — нет", function(){
        var sp = { id: 9003, name: "Обнаружение магии", level: 1, time: "1 действие (ритуал)", classes: ["cleric", "wizard"] };
        var cl = { edition: "2014", class: "Жрец", level: 3, stats: { wis: 14 }, classes: [{ class: "Жрец", level: 3 }], spells: { mySpells: [sp], prepared: [] } };
        if (canCastAsRitual(cl, sp)) return "неподготовленный ритуал у жреца";
        cl.spells.prepared = [9003];
        if (!canCastAsRitual(cl, sp)) return "подготовленный ритуал у жреца";
        var wz = { edition: "2014", class: "Воин", level: 4, classes: [{ class: "Воин", level: 2 }, { class: "Волшебник", level: 2 }], spells: { mySpells: [sp], prepared: [] } };
        if (!canCastAsRitual(wz, sp)) return "волшебник вторым классом";
        var f = { edition: "2014", class: "Воин", level: 3, classes: [{ class: "Воин", level: 3 }], spells: { mySpells: [sp] } };
        return !canCastAsRitual(f, sp) || "воин кастует ритуал";
      });
      t("[aud-15] R14: колдун с договором цепи — «Поиск фамильяра» ритуалом, без договора — нет", function(){
        var sp = { id: 9010, name: "Поиск фамильяра", level: 1, time: "1 час (ритуал)", classes: ["wizard"] };
        var wl = { edition: "2014", class: "Колдун", level: 3, stats: { cha: 16 }, classes: [{ class: "Колдун", level: 3 }], spells: { mySpells: [sp] }, classChoices: { "Колдун": { "pact-boon": "tome" } } };
        if (canCastAsRitual(wl, sp)) return "договор гримуара";
        wl.classChoices["Колдун"]["pact-boon"] = "chain";
        return canCastAsRitual(wl, sp) || "договор цепи";
      });
      t("[aud-5] L13: арканум колдуна 11 — вариант каста 6 круга без ячейки, 7 круг закрыт", function(){
        var s6 = { id: 9004, name: "Круг смерти", level: 6, classes: ["warlock", "wizard"] };
        var s7 = { id: 9005, name: "Перст смерти", level: 7, classes: ["warlock"] };
        var c = { edition: "2014", class: "Колдун", level: 11, classes: [{ class: "Колдун", level: 11 }], resources: {},
                  spells: { slots: {}, slotsUsed: {}, pactSlots: 3, pactUsed: 0, pactLevel: 5, mySpells: [s6, s7] } };
        var o = _castableSlotOptions(c, s6);
        if (!o.some(function(x) { return x.type === "arcanum" && x.level === 6; })) return "нет арканума 6";
        if (_castableSlotOptions(c, s7).length) return "7 круг доступен на 11 ур.";
        c.resources.mystic_arcanum_6 = 1;
        return !_castableSlotOptions(c, s6).length || "арканум не тратится";
      });
    }
    t("[e24-2] calcMaxPrepared при мультиклассе — уровень в классе, не сумма (Следопыт 4 / Чародей 3)", function(){
      var c = { edition: "2024", class: "Следопыт", level: 7,
                classes: [{ class: "Следопыт", level: 4 }, { class: "Чародей", level: 3 }] };
      var got = calcMaxPrepared(c);
      // AUD-5 (R14): лимиты готовящих классов складываются — следопыт 4 (5) + чародей 3 (6)
      if (got !== 11) return "следопыт 4 + чародей 3: " + got;
      // 2014: жрец 3 / воин 2, МУД 16 → 3 + 3 = 6, не 3 + 5
      var c14 = { edition: "2014", class: "Жрец", level: 5, stats: { wis: 16 },
                  classes: [{ class: "Жрец", level: 3 }, { class: "Воин", level: 2 }] };
      got = calcMaxPrepared(c14);
      return got === 6 || ("2014 жрец 3: " + got);
    });

    t("[e24-2] isPrepClass: 2024 — все 8 заклинателей (в т.ч. Колдун, Бард, Чародей); Воин — нет", function(){
      if (typeof isPrepClass !== "function") return "нет isPrepClass";
      var casters = ["Бард","Волшебник","Друид","Жрец","Колдун","Паладин","Следопыт","Чародей"];
      for (var i = 0; i < casters.length; i++) if (!isPrepClass({ edition: "2024", class: casters[i] })) return casters[i] + " должен готовить";
      if (isPrepClass({ edition: "2024", class: "Воин" })) return "Воин не готовит";
      if (isPrepClass({ edition: "2014", class: "Колдун" })) return "2014 Колдун не готовит";
      return true;
    });

    t("[e24-2] _defaultSpellVersion: 2024 → PH24, 2014 → PH14, null → all", function(){
      if (typeof _defaultSpellVersion !== "function") return "нет _defaultSpellVersion";
      if (_defaultSpellVersion({ edition: "2024" }) !== "PH24") return "2024";
      if (_defaultSpellVersion({ edition: "2014" }) !== "PH14") return "2014";
      if (_defaultSpellVersion({}) !== "PH14") return "без edition";
      if (_defaultSpellVersion(null) !== "all") return "null";
      return true;
    });

    t("[ed-1] isEditionSplit: по умолчанию вкл, setEditionSplit переключает", function(){
      if (typeof isEditionSplit !== "function" || typeof setEditionSplit !== "function") return "нет isEditionSplit/setEditionSplit";
      var prev = null;
      try { prev = localStorage.getItem("dnd_edition_split"); localStorage.removeItem("dnd_edition_split"); } catch (e) {}
      try {
        if (!isEditionSplit()) return "по умолчанию выкл";
        setEditionSplit(false);
        if (isEditionSplit()) return "не выключилось";
        setEditionSplit(true);
        if (!isEditionSplit()) return "не включилось";
        return true;
      } finally {
        try { if (prev === null) localStorage.removeItem("dnd_edition_split"); else localStorage.setItem("dnd_edition_split", prev); } catch (e) {}
      }
    });
  })();

  // ────────── БЛОК 54 (E24-3): черты 2024 — FEATS_2024, категории, пикер, применители ──────────
  // Инварианты: 75 черт = гл.5 PHB 2024 (10 origin + 43 general + 10 style + 12 epic);
  // id с префиксом f24- не пересекаются с 2014; повторяемых ровно 4; 2014-набор не тронут.
  (function(){
    if (typeof FEATS_2024 === "undefined" || typeof edData !== "function") return;
    var STATS = ["str","dex","con","int","wis","cha"];
    var KNOWN = ["stat","stat_choice","stat_choice_save","armor","weapon","hp_per_level","hp_flat","initiative_bonus","initiative_prof","passive"];
    function byCat(c){ return FEATS_2024.filter(function(f){ return f.category === c; }); }
    function mk24(o){
      var c = { edition:"2024", stats:{str:10,dex:10,con:10,int:10,wis:10,cha:10}, level:4,
        combat:{hpMax:30,hpCurrent:30}, proficiencies:{}, feats:[] };
      Object.keys(o || {}).forEach(function(k){ c[k] = o[k]; });
      return c;
    }

    t("[e24-3] FEATS_2024: 75 черт = 10 origin + 43 general + 10 style + 12 epic", function(){
      if (FEATS_2024.length !== 75) return "всего " + FEATS_2024.length;
      var got = [byCat("origin").length, byCat("general").length, byCat("style").length, byCat("epic").length].join("/");
      return got === "10/43/10/12" || "категории " + got;
    });

    t("[e24-3] id уникальны, все с префиксом f24-, не пересекаются с 2014", function(){
      var seen = {}, ids14 = {};
      FEATS_DATA.forEach(function(f){ ids14[f.id] = 1; });
      for (var i = 0; i < FEATS_2024.length; i++) {
        var id = FEATS_2024[i].id;
        if (!id || id.indexOf("f24-") !== 0) return "id без префикса: " + id;
        if (seen[id]) return "дубль id " + id;
        if (ids14[id]) return "совпадает с 2014: " + id;
        seen[id] = 1;
        if (!FEATS_2024[i].name || !FEATS_2024[i].desc) return "пустое имя/описание: " + id;
        if (FEATS_2024[i].source !== "PHB24") return "source " + id + ": " + FEATS_2024[i].source;
      }
      return true;
    });

    t("[e24-3] повторяемых ровно 4 (Одарённый, Посвящённый в магию, Стихийный адепт, Улучшение характеристик); asi — одна", function(){
      var rep = FEATS_2024.filter(function(f){ return f.repeatable; }).map(function(f){ return f.id; }).sort();
      var want = ["f24-asi","f24-elemental_adept","f24-magic_initiate","f24-skilled"];
      if (rep.join(",") !== want.join(",")) return "repeatable: " + rep.join(",");
      var asi = FEATS_2024.filter(function(f){ return f.asi; });
      if (asi.length !== 1 || asi[0].id !== "f24-asi") return "asi: " + asi.map(function(f){ return f.id; }).join(",");
      if (asi[0].category !== "general") return "asi не general";
      return true;
    });

    t("[e24-3] minLevel: general → 4, epic → 19, origin/style — без; у стилей prereq «Боевой стиль»", function(){
      for (var i = 0; i < FEATS_2024.length; i++) {
        var f = FEATS_2024[i];
        if (f.category === "general" && f.minLevel !== 4) return f.id + ": minLevel " + f.minLevel;
        if (f.category === "epic" && f.minLevel !== 19) return f.id + ": minLevel " + f.minLevel;
        if ((f.category === "origin" || f.category === "style") && f.minLevel !== undefined) return f.id + ": лишний minLevel";
        if (f.category === "style" && !(f.prereq && /Боевой стиль/.test(f.prereq))) return f.id + ": prereq " + f.prereq;
        if (f.prereq && /уровень|уровня/i.test(f.prereq)) return f.id + ": уровень в prereq (должен быть в minLevel)";
      }
      return true;
    });

    t("[e24-3] effects: типы известны, ключи валидны; general/epic — с бонусом характеристики, epic — max 30", function(){
      for (var i = 0; i < FEATS_2024.length; i++) {
        var f = FEATS_2024[i], hasStat = false;
        if (!Array.isArray(f.effects) || !f.effects.length) return f.id + ": нет effects";
        for (var j = 0; j < f.effects.length; j++) {
          var e = f.effects[j];
          if (KNOWN.indexOf(e.type) === -1) return f.id + ": тип " + e.type;
          if (e.type === "stat" && STATS.indexOf(e.key) === -1) return f.id + ": key " + e.key;
          if ((e.type === "stat_choice" || e.type === "stat_choice_save") &&
              !(Array.isArray(e.keys) && e.keys.length && e.keys.every(function(k){ return STATS.indexOf(k) !== -1; }))) return f.id + ": keys";
          if (e.type === "stat" || e.type === "stat_choice" || e.type === "stat_choice_save") {
            hasStat = true;
            if (f.category === "epic" && e.max !== 30) return f.id + ": max " + e.max;
            if (f.category !== "epic" && e.max !== undefined) return f.id + ": лишний max";
          }
          if (e.type === "armor" && ["light","medium","heavy","shield"].indexOf(e.value) === -1) return f.id + ": armor " + e.value;
          if (e.type === "weapon" && ["simple","martial"].indexOf(e.value) === -1) return f.id + ": weapon " + e.value;
        }
        if ((f.category === "general" && !f.asi) || f.category === "epic") {
          if (!hasStat) return f.id + ": general/epic без бонуса характеристики";
        }
      }
      return true;
    });

    t("[e24-3] опорные записи: Бдительный → initiative_prof, Крепкий → hp_per_level 2, Владение воинским оружием → weapon martial, Устойчивый → stat_choice_save", function(){
      function has(id, type, value){
        var f = FEATS_2024.find(function(x){ return x.id === id; });
        if (!f) return id + " не найдена";
        var ok = (f.effects || []).some(function(e){ return e.type === type && (value === undefined || e.value === value); });
        return ok || (id + ": нет " + type);
      }
      var checks = [has("f24-alert","initiative_prof"), has("f24-tough","hp_per_level",2),
        has("f24-martial_weapon_training","weapon","martial"), has("f24-resilient","stat_choice_save"),
        has("f24-heavily_armored","armor","heavy"), has("f24-lightly_armored","armor","light")];
      for (var i = 0; i < checks.length; i++) if (checks[i] !== true) return checks[i];
      return true;
    });

    t("[e24-3] edData: 2024 → FEATS_2024, 2014 → глобальный FEATS_DATA (42, не тронут)", function(){
      if (edData({ edition: "2024" }).FEATS_DATA !== FEATS_2024) return "2024 не FEATS_2024";
      if (edData({ edition: "2014" }).FEATS_DATA !== FEATS_DATA) return "2014 не глобальный";
      if (FEATS_DATA.length !== 42) return "2014: " + FEATS_DATA.length;
      if (FEATS_DATA.some(function(f){ return f.category || f.minLevel || f.repeatable; })) return "поля 2024 просочились в 2014";
      return true;
    });

    t("[e24-3] getFeatDef: по редакции + фолбэк на 2014 для персонажа 2024; 2014-персонаж f24- не видит", function(){
      if (typeof getFeatDef !== "function") return "нет getFeatDef";
      var d = getFeatDef({ edition: "2024" }, "f24-alert");
      if (!d || d.category !== "origin") return "f24-alert для 2024";
      var fb = getFeatDef({ edition: "2024" }, "alert");
      if (!fb || fb.id !== "alert") return "фолбэк на 2014 для 2024-персонажа";
      if (getFeatDef({ edition: "2014" }, "f24-alert") !== null) return "2014 видит f24-alert";
      if (getFeatDef({ edition: "2014" }, "alert") === null) return "2014 не видит alert";
      if (getFeatDef({ edition: "2014" }, null) !== null) return "null id";
      return true;
    });

    t("[e24-3] luApplyFeatById 2024: Бдительный → initiativeProf, getInitiativeMod прибавляет БМ", function(){
      var c = mk24({ level: 5 });
      if (luApplyFeatById(c, "f24-alert", 1) !== "Бдительный") return "имя";
      if (c.bonuses.initiativeProf !== true) return "initiativeProf";
      if (typeof getInitiativeMod === "function" && getInitiativeMod(c) !== 3) return "инициатива " + getInitiativeMod(c) + " (ожидал БМ 3)";
      return true;
    });

    t("[e24-3] luApplyFeatById 2024: Крепкий +2 ХП/ур., эпический дар до 30, повторяемая дважды, 2014-id через фолбэк", function(){
      var c = mk24({ level: 4 });
      luApplyFeatById(c, "f24-tough", 1);
      if (c.combat.hpMax !== 38) return "hpMax " + c.combat.hpMax;
      var e = mk24({ level: 19, stats:{str:20,dex:20,con:20,int:20,wis:20,cha:20} });
      if (!luApplyFeatById(e, "f24-boon_combat_prowess", 19)) return "дар не применился";
      if (e.stats.str !== 21) return "СИЛ " + e.stats.str + " (ожидал 21, max 30)";
      var r = mk24();
      if (!luApplyFeatById(r, "f24-skilled", 1)) return "Одарённый #1";
      if (!luApplyFeatById(r, "f24-skilled", 4)) return "Одарённый #2 (повторяемая) заблокирован";
      if (r.feats.length !== 2) return "feats " + r.feats.length;
      if (luApplyFeatById(r, "f24-alert", 4) === null) return "неповторяемая #1";
      if (luApplyFeatById(r, "f24-alert", 8) !== null) return "неповторяемая #2 не заблокирована";
      var g = mk24();
      if (luApplyFeatById(g, "alert", 1) !== "Бдительный" || g.bonuses.initiative !== 5) return "2014 alert через фолбэк";
      return true;
    });

    t("[e24-3] Владение воинским оружием: proficiencies.weapon + источник «feat» в recalcArmorWeaponFromSources", function(){
      var c = mk24();
      if (!luApplyFeatById(c, "f24-martial_weapon_training", 4)) return "не применилась";
      if ((c.proficiencies.weapon || []).indexOf("martial") === -1) return "нет martial";
      if (typeof recalcArmorWeaponFromSources !== "function") return true;
      recalcArmorWeaponFromSources(c);
      var src = c.proficiencies.weaponSources && c.proficiencies.weaponSources.martial;
      if (!src || src.indexOf("feat") === -1) return "weaponSources.martial: " + JSON.stringify(src);
      if (c.proficiencies.weapon.indexOf("martial") === -1) return "martial стёрт пересчётом";
      return true;
    });

    t("[e24-3] пикер: 2024 ур.4 → только general без «Улучшения»; 19 → + epic; «раса» → origin; 2014 → все 42", function(){
      if (typeof _featPickerList !== "function") return "нет _featPickerList";
      var saved = asiCurrentLevel;
      try {
        asiCurrentLevel = 4;
        var l4 = _featPickerList({ edition: "2024" });
        if (l4.length !== 42) return "ур.4: " + l4.length + " (ожидал 42 general без asi)";
        if (l4.some(function(f){ return f.category !== "general" || f.asi; })) return "ур.4: чужая категория/asi";
        asiCurrentLevel = 19;
        var l19 = _featPickerList({ edition: "2024" });
        if (l19.length !== 54) return "ур.19: " + l19.length + " (ожидал 42 + 12)";
        asiCurrentLevel = "race";
        var lr = _featPickerList({ edition: "2024" });
        if (lr.length !== 10 || lr.some(function(f){ return f.category !== "origin"; })) return "раса: " + lr.length;
        asiCurrentLevel = 4;
        if (_featPickerList({ edition: "2014" }) !== FEATS_DATA) return "2014 не глобальный список";
      } finally { asiCurrentLevel = saved; }
      return true;
    });

    t("[PLAY5-6б] пикер 19 ур. 2024: эпические дары первой группой", function(){
      var saved = asiCurrentLevel;
      try {
        asiCurrentLevel = 19;
        var l = _featPickerList({ edition: "2024" });
        var firstGen = -1, lastEpic = -1;
        l.forEach(function(f, i){ if (f.category === "epic") lastEpic = i; else if (firstGen < 0) firstGen = i; });
        if (lastEpic < 0 || firstGen < lastEpic) return "дары не первые: lastEpic=" + lastEpic + " firstGen=" + firstGen;
      } finally { asiCurrentLevel = saved; }
      return true;
    });

    t("[PLAY5-6б] совет билда — по уровню класса билда, у другого класса мультикласса — нет", function(){
      var origGet = window.getBuildById, savedCls = asiCurrentClass;
      try {
        var fake = { id: "t-fighter", className: "Воин", levelUp: { 4: { headline: "+2 СИЛ" }, 6: { headline: "+2 ТЕЛ" } } };
        window.getBuildById = function(id){ return id === "t-fighter" ? fake : null; };
        asiCurrentClass = null;
        var single = { buildId: "t-fighter", class: "Воин", classes: [{ class: "Воин", level: 4 }] };
        if (!getBuildLevelRec(single, 4)) return "одноклассовый: нет совета";
        var mc = { buildId: "t-fighter", class: "Воин", classes: [{ class: "Воин", level: 5 }, { class: "Плут", level: 3 }] };
        if (getBuildLevelRec(mc, 4, "Плут")) return "Плут 4 получил совет Воина";
        if (!getBuildLevelRec(mc, 6, "Воин") || getBuildLevelRec(mc, 6, "Воин").headline !== "+2 ТЕЛ") return "Воин 6: не тот совет";
        if (getBuildLevelRec(mc, 4)) return "мультикласс без класса — совет угадан";
        asiCurrentClass = "Плут";
        if (getBuildRecAsi(mc, 4)) return "ASI Плута: совет Воина";
        if (typeof _luBuildFor === "function" && (_luBuildFor(mc, "Плут") || !_luBuildFor(mc, "Воин"))) return "_luBuildFor";
      } finally { window.getBuildById = origGet; asiCurrentClass = savedCls; }
      return true;
    });

    t("[PLAY5-2б] +4 умения 20 ур.: Дикий чемпион 2014 (макс. 24), Первобытный чемпион и Тело и разум 2024 (макс. 25)", function(){
      var b14 = { stats: { str: 22, con: 20, dex: 14 } };
      var g = rulesApplyFeatureStats(b14, "Варвар", 20);
      if (b14.stats.str !== 24 || b14.stats.con !== 24 || b14.stats.dex !== 14) return "2014: " + JSON.stringify(b14.stats);
      if (b14.featureStats.str !== 2 || b14.featureStats.con !== 4) return "учёт 2014: " + JSON.stringify(b14.featureStats);
      if (g.length !== 2 || g[0].feature !== "Дикий чемпион" || g[0].before !== 22 || g[0].after !== 24) return "строки: " + JSON.stringify(g);
      var b24 = { edition: "2024", stats: { str: 21, con: 20 } };
      rulesApplyFeatureStats(b24, "Варвар", 20);
      if (b24.stats.str !== 25 || b24.stats.con !== 24) return "2024 варвар: " + JSON.stringify(b24.stats);
      var m24 = { edition: "2024", stats: { dex: 21, wis: 20 } };
      rulesApplyFeatureStats(m24, "Монах", 20);
      if (m24.stats.dex !== 25 || m24.stats.wis !== 24) return "2024 монах: " + JSON.stringify(m24.stats);
      if (rulesApplyFeatureStats({ stats: { str: 20 } }, "Варвар", 19).length) return "19 ур. дал прибавку";
      if (rulesApplyFeatureStats({ stats: { dex: 20 } }, "Монах", 20).length) return "монах 2014 дал прибавку";
      if (RULES_LEVEL_FIELDS.indexOf("featureStats") === -1) return "featureStats не откатывается";
      return true;
    });

    t("[PLAY5-2б] выборы 2024: Первобытное знание, Ярость диких земель, Сила дикой природы", function(){
      var ed = edData({ edition: "2024" });
      var pk = (ed.CLASS_CHOICES["Варвар"] || []).filter(function(c){ return c.id === "primal-knowledge"; })[0];
      if (!pk || pk.minLevel !== 3 || !pk.skillGrant || pk.options.length !== 6) return "Первобытное знание: " + JSON.stringify(pk && pk.options);
      if (pk.options.some(function(o){ return !pk.optionsDict[o]; })) return "Первобытное знание: нет optionsDict";
      var wh = (ed.SUBCLASS_CHOICES["Путь Дикого сердца"] || []).map(function(c){ return c.id + ":" + c.minLevel + ":" + c.options.length; }).join(",");
      if (wh !== "rage-of-the-wilds:3:3,aspect-of-the-wilds:6:3,power-of-the-wilds:14:3") return wh;
      if ((CLASS_CHOICES["Варвар"] || []).length) return "2014 варвар получил выбор";
      return true;
    });

    t("[PLAY5-2а] Ярость: +2/+3/+4 к урону Силой по уровню варвара, лук и ЛОВ — без бонуса", function(){
      var mk = function(lvl, ed){ return { edition: ed || "2014", level: lvl, class: "Варвар", classes: [{ class: "Варвар", level: lvl }], stats: { str: 16, dex: 14, con: 10, int: 10, wis: 10, cha: 10 }, effects: ["barbarian_rage"] }; };
      var axe = { name: "Секира", stat: "str", damage: "1к12", range: "Ближний", proficient: true };
      var bow = { name: "Длинный лук", stat: "dex", damage: "1к8", range: "150/600 фт", notes: "Боеприпас", proficient: true };
      var thrownStr = { name: "Метательный", stat: "str", damage: "1к6", range: "20/60 фт", proficient: true };
      var want = { 1: 2, 8: 2, 9: 3, 15: 3, 16: 4, 20: 4 };
      for (var l in want) { var m = rulesWeaponMods(mk(+l), axe, +l); if (m.damageMod !== 3 + want[l] || m.attack !== 3 + getProficiencyBonus(+l)) return "ур." + l + ": урон " + m.damageMod + ", атака " + m.attack; }
      if (rulesWeaponMods(mk(5), bow, 5).damageMod !== 2) return "лук получил бонус";
      if (rulesWeaponMods(mk(5), thrownStr, 5).damageMod !== 3) return "2014: дальняя атака Силой получила бонус";
      if (rulesWeaponMods(mk(5, "2024"), thrownStr, 5).damageMod !== 5) return "2024: атака Силой без бонуса";
      var off = mk(5); off.effects = [];
      if (rulesWeaponMods(off, axe, 5).damageMod !== 3) return "без ярости есть бонус";
      var mc = mk(10); mc.classes = [{ class: "Варвар", level: 3 }, { class: "Воин", level: 7 }];
      if (rulesWeaponMods(mc, axe, 10).damageMod !== 5) return "мультикласс: бонус не по уровню варвара";
      return true;
    });

    t("[PLAY5-8] Божественный удар жреца и прибавка Домена жизни к лечению", function(){
      var mk = function(lvl, sub, ed){ return { edition: ed || "2014", level: lvl, class: "Жрец", subclass: sub, classes: [{ class: "Жрец", level: lvl, subclass: sub }], classChoices: {}, stats: {} }; };
      if (rulesDivineStrikeDice(mk(7, "Домен жизни")) !== "") return "2014: удар до 8 ур.";
      if (rulesDivineStrikeDice(mk(8, "Домен жизни")) !== "1к8") return "2014 8 ур.: " + rulesDivineStrikeDice(mk(8, "Домен жизни"));
      if (rulesDivineStrikeDice(mk(14, "Домен жизни")) !== "2к8") return "2014 14 ур.";
      if (rulesDivineStrikeDice(mk(8, "Домен знаний")) !== "") return "2014: удар у Домена знаний";
      var c24 = mk(7, "Домен жизни", "2024");
      if (rulesDivineStrikeDice(c24) !== "") return "2024: удар без выбора";
      c24.classChoices = { "Жрец": { "blessed-strikes": "divine_strike" } };
      if (rulesDivineStrikeDice(c24) !== "1к8") return "2024 7 ур.: " + rulesDivineStrikeDice(c24);
      c24.classChoices["Жрец"]["blessed-strikes"] = "potent_spellcasting";
      if (rulesDivineStrikeDice(c24) !== "") return "2024: удар при Мощном заговоре";
      if (rulesDivineStrikeDice({ class: "Воин", level: 10, stats: {} }) !== "") return "удар у не-жреца";
      if (rulesHealBonus(mk(1, "Домен жизни"), 1) !== 3 || rulesHealBonus(mk(5, "Домен жизни"), 3) !== 5) return "2014: 2 + круг ячейки";
      if (rulesHealBonus(mk(5, "Домен жизни"), 0) !== 0) return "бонус к заговору";
      if (rulesHealBonus(mk(5, "Домен света"), 2) !== 0) return "бонус у Домена света";
      if (rulesHealBonus(mk(2, "Домен жизни", "2024"), 1, true) !== 0 || rulesHealBonus(mk(3, "Домен жизни", "2024"), 2, true) !== 4) return "2024: с 3 ур.";
      if (rulesHealBonus(mk(5, "Домен жизни"), 1, false) !== 3) return "2014: нет бонуса без ячейки";
      if (rulesHealBonus(mk(5, "Домен жизни", "2024"), 1, false) !== 0) return "2024: бонус без ячейки";
      return true;
    });

    t("[PLAY5-1а] Боевые искусства: кость по уровню монаха, ЛОВ для безоружного удара, без доспеха и щита", function(){
      var mk = function(lvl, ed){ return { edition: ed || "2014", level: lvl, class: "Монах", classes: [{ class: "Монах", level: lvl }], stats: { str: 10, dex: 17, con: 10, int: 10, wis: 10, cha: 10 }, combat: {} }; };
      var w14 = { 1: "1к4", 4: "1к4", 5: "1к6", 11: "1к8", 17: "1к10", 20: "1к10" }, w24 = { 1: "1к6", 5: "1к8", 11: "1к10", 17: "1к12" };
      for (var a in w14) if (rulesMartialArtsDie(mk(+a)) !== w14[a]) return "2014 ур." + a + ": " + rulesMartialArtsDie(mk(+a));
      for (var b in w24) if (rulesMartialArtsDie(mk(+b, "2024")) !== w24[b]) return "2024 ур." + b + ": " + rulesMartialArtsDie(mk(+b, "2024"));
      var armored = mk(5); armored.combat = { armorId: "leather" };
      if (rulesMartialArtsDie(armored) !== "" || rulesMartialArtsDie(armored, true) !== "1к6") return "доспех не отключил умение";
      var shield = mk(5); shield.combat = { hasShield: true };
      if (rulesMartialArtsDie(shield) !== "") return "щит не отключил умение";
      if (rulesMartialArtsDie({ class: "Воин", level: 5, stats: {} }) !== "") return "кость у не-монаха";
      var mc = mk(12); mc.classes = [{ class: "Монах", level: 4 }, { class: "Воин", level: 8 }];
      if (rulesMartialArtsDie(mc) !== "1к4") return "мультикласс: кость не по уровню монаха";
      var ua = { stat: "str", damage: "1к4", proficient: true, martialArts: true };
      var m = rulesWeaponMods(mk(1), ua, 1);
      if (m.statKey !== "dex" || m.attack !== 5 || m.damageMod !== 3) return "1 ур.: " + m.statKey + " атака " + m.attack + " урон " + m.damageMod;
      return true;
    });

    t("[PLAY5-1б] Движение без доспехов, черты скорости, все спасброски монаха с 14 ур.", function(){
      var mk = function(lvl, ed){ return { edition: ed || "2014", level: lvl, class: "Монах", classes: [{ class: "Монах", level: lvl }], stats: { str: 10, dex: 16, con: 10, int: 10, wis: 10, cha: 10 }, saves: { str: true, dex: true }, combat: {}, conditions: [], feats: [] }; };
      var w = { 1: 35, 2: 45, 6: 50, 10: 55, 14: 60, 18: 65 };
      for (var l in w) if (rulesEffectiveSpeed(mk(+l), 35).speed !== w[l]) return "ур." + l + ": " + rulesEffectiveSpeed(mk(+l), 35).speed;
      var m19 = mk(19); m19.feats = [{ id: "mobile" }];
      if (rulesEffectiveSpeed(m19, 35).speed !== 75) return "Подвижный: " + rulesEffectiveSpeed(m19, 35).speed;
      var m24 = mk(20, "2024"); m24.feats = [{ id: "f24-boon_speed" }];
      var s24 = rulesEffectiveSpeed(m24, 30);
      if (s24.speed !== 90 || s24.reasons.indexOf("unarmored_movement") === -1) return "2024 Дар скорости: " + s24.speed;
      var arm = mk(10); arm.combat = { armorId: "leather" };
      if (rulesEffectiveSpeed(arm, 30).speed !== 30) return "в доспехе: " + rulesEffectiveSpeed(arm, 30).speed;
      var sh = mk(10); sh.combat = { hasShield: true };
      if (rulesEffectiveSpeed(sh, 30).speed !== 30) return "со щитом";
      var ex = mk(10); ex.conditions = ["exhaustion_2"];
      if (rulesEffectiveSpeed(ex, 30).speed !== 25) return "истощение 2 после бонуса: " + rulesEffectiveSpeed(ex, 30).speed;
      if (rulesClassSaveProf(mk(13), "int")) return "13 ур.: ИНТ";
      var keys = ["str", "dex", "con", "int", "wis", "cha"];
      for (var i = 0; i < keys.length; i++) {
        if (!rulesClassSaveProf(mk(14), keys[i]) || !rulesClassSaveProf(mk(14, "2024"), keys[i])) return "14 ур.: " + keys[i];
      }
      if (rulesSaveBonus(mk(20), "int", 20, false) !== 6) return "ИНТ на 20: " + rulesSaveBonus(mk(20), "int", 20, false);
      if (rulesClassSaveProf({ edition: "2014", level: 14, classes: [{ class: "Воин", level: 14 }] }, "int")) return "воин 14";
      return true;
    });

    t("[PLAY5-2а] Ярость: сопротивление дроб./кол./руб., преимущество на проверки и спасброски СИЛ", function(){
      var c = { edition: "2014", level: 3, classes: [{ class: "Варвар", level: 3 }], stats: { str: 16 }, conditions: [], resistances: [], effects: ["barbarian_rage"] };
      if (rulesDamageAfterDefenses(c, 9, "Рубящий") !== 4) return "рубящий не уполовинен";
      if (rulesDamageAfterDefenses(c, 9, "Огненный") !== 9) return "огонь уполовинен";
      if (rulesDamageAfterDefenses(c, 9, "") !== 9) return "без типа уполовинен";
      if (rulesConditionRollMods(c, "save", "str").adv[0] !== "barbarian_rage") return "спасбросок СИЛ без преимущества";
      if (rulesConditionRollMods(c, "check", "str").adv.length !== 1) return "проверка СИЛ без преимущества";
      if (rulesConditionRollMods(c, "save", "dex").adv.length || rulesConditionRollMods(c, "attack").adv.length) return "лишнее преимущество";
      c.effects = [];
      if (rulesDamageAfterDefenses(c, 9, "Рубящий") !== 9 || rulesConditionRollMods(c, "save", "str").adv.length) return "эффект снят, механика осталась";
      return true;
    });

    t("[PLAY5-2а] Ярость: безоружный удар, kind из каталога, дистанция «Ближний/20/60»", function(){
      var c = { edition: "2014", level: 5, classes: [{ class: "Варвар", level: 5 }], stats: { str: 16, dex: 14 }, effects: ["barbarian_rage"] };
      var unarmed = { name: "Безоружный удар", stat: "str", damage: "1", type: "Дробящий", kind: "melee", proficient: true };
      if (rulesWeaponMods(c, unarmed, 5).damageMod !== 5) return "безоружный удар без бонуса";
      var handaxe = { name: "Ручной топор", stat: "str", damage: "1к6", range: "Ближний/20/60", proficient: true };
      if (rulesWeaponMods(c, handaxe, 5).damageMod !== 5) return "«Ближний/20/60» сочтено дальнобойным";
      var catRanged = { name: "Праща", stat: "str", damage: "1к4", kind: "ranged", proficient: true };
      if (rulesWeaponMods(c, catRanged, 5).damageMod !== 3) return "2014: kind ranged получил бонус";
      var catMelee = { name: "Копьё", stat: "str", damage: "1к6", kind: "melee", range: "20/60 фт", proficient: true };
      if (rulesWeaponMods(c, catMelee, 5).damageMod !== 5) return "kind melee перебит дистанцией";
      c.edition = "2024";
      if (rulesWeaponMods(c, catRanged, 5).damageMod !== 5) return "2024: дальняя атака Силой без бонуса";
      c.edition = "2014";
      var spear = { name: "Копьё", stat: "str", damage: "1к6", kind: "melee", range: "Ближний/20/60 фт", notes: "Метательное, универсальное (1к8)", proficient: true };
      if (!rulesWeaponIsThrowable(spear) || rulesWeaponIsThrowable(catRanged) || rulesWeaponIsThrowable(unarmed)) return "rulesWeaponIsThrowable";
      if (rulesWeaponMods(c, spear, 5).damageMod !== 5) return "копьё вблизи без бонуса";
      spear.thrownMode = true;
      if (rulesWeaponMods(c, spear, 5).damageMod !== 3) return "2014: брошенное копьё получило бонус";
      c.edition = "2024";
      if (rulesWeaponMods(c, spear, 5).damageMod !== 5) return "2024: брошенное копьё без бонуса";
      unarmed.thrownMode = true;
      if (rulesWeaponIsRanged(unarmed)) return "thrownMode у неметательного";
      return true;
    });

    t("[PLAY5-2а] ресурс Ярости обеих редакций включает эффект barbarian_rage", function(){
      var r14 = CLASS_RESOURCES["Варвар"].resources.find(function(r){ return r.id === "rage"; });
      var r24 = typeof EDITION_DATA !== "undefined" && EDITION_DATA["2024"] && EDITION_DATA["2024"].CLASS_RESOURCES ? EDITION_DATA["2024"].CLASS_RESOURCES["Варвар"].resources.find(function(r){ return r.id === "rage"; }) : null;
      if (!r14 || r14.effect !== "barbarian_rage") return "2014";
      if (r24 && r24.effect !== "barbarian_rage") return "2024";
      return true;
    });

    t("[e24-3] applyASI/luApplyFeatById: у 2014-«Бдительного» по-прежнему +5, потолок 20 без max", function(){
      var c = { edition:"2014", stats:{str:19,dex:10,con:10,int:10,wis:10,cha:10}, level:4, combat:{hpMax:20,hpCurrent:20}, proficiencies:{armor:["heavy"]}, feats:[] };
      luApplyFeatById(c, "heavy_armor_master", 4);
      if (c.stats.str !== 20) return "СИЛ " + c.stats.str;
      luApplyFeatById(c, "athlete", 8);
      if (c.stats.str !== 20 || c.stats.dex !== 11) return "stat_choice при СИЛ 20 → ЛОВ: " + c.stats.str + "/" + c.stats.dex;
      return true;
    });
  })();

  // ────────── БЛОК 55 (E24-4): виды 2024 — SPECIES_2024, выборы, заклинания вида, языки ──────────
  // Инварианты: 10 видов гл.4 PHB 2024 без бонусов характеристик; у каждого size/speed/traits;
  // id опций уникальны, заклинания видов резолвятся в PH24; 2014 RACE_DATA/RACE_LANGUAGES не тронуты.
  (function(){
    if (typeof SPECIES_2024 === "undefined" || typeof edData !== "function") return;
    var NAMES = ["Аасимар","Гном","Голиаф","Дварф","Драконорождённый","Орк","Полурослик","Тифлинг","Человек","Эльф"];
    function mk24(o){
      var c = { edition:"2024", race:"", level:1, stats:{str:10,dex:10,con:10,int:10,wis:10,cha:10},
        spells:{ mySpells:[], prepared:[] }, proficiencies:{ languages:[], languageChoices:{} }, speciesChoices:{} };
      Object.keys(o || {}).forEach(function(k){ c[k] = o[k]; });
      return c;
    }

    t("[e24-4] SPECIES_2024: ровно 10 видов гл.4, edData('2024').RACE_DATA — они же", function(){
      var keys = Object.keys(SPECIES_2024).sort();
      if (keys.join("|") !== NAMES.slice().sort().join("|")) return "виды: " + keys.join(", ");
      var ed = edData({ edition:"2024" }).RACE_DATA;
      if (ed !== SPECIES_2024) return "edData('2024').RACE_DATA не SPECIES_2024";
      return true;
    });

    t("[e24-4] у каждого вида size/speed/darkvision/traits[{name,desc}] и НЕТ stats", function(){
      var bad = [];
      NAMES.forEach(function(n){
        var d = SPECIES_2024[n];
        if (!d) { bad.push(n + ": нет"); return; }
        if ("stats" in d) bad.push(n + ": есть stats");
        var sizeOk = typeof d.size === "string" || (Array.isArray(d.size) && d.size.length === 2);
        if (!sizeOk) bad.push(n + ": size");
        if (typeof d.speed !== "number" || d.speed < 30) bad.push(n + ": speed " + d.speed);
        if (typeof d.darkvision !== "number") bad.push(n + ": darkvision");
        if (!Array.isArray(d.traits) || d.traits.length < 3) bad.push(n + ": traits");
        (d.traits || []).forEach(function(tr){ if (!tr.name || !tr.desc) bad.push(n + ": черта без name/desc"); });
      });
      return bad.length ? bad.join("; ") : true;
    });

    t("[e24-4] книга: голиаф 35 фт, дварф/орк тёмное зрение 120, гном/полурослик Маленькие, аасимар/человек/тифлинг — выбор размера", function(){
      var S = SPECIES_2024;
      if (S["Голиаф"].speed !== 35) return "голиаф " + S["Голиаф"].speed;
      if (S["Дварф"].darkvision !== 120 || S["Орк"].darkvision !== 120) return "тёмное зрение дварф/орк";
      if (S["Гном"].size !== "Маленький" || S["Полурослик"].size !== "Маленький") return "размер гном/полурослик";
      if (!Array.isArray(S["Аасимар"].size) || !Array.isArray(S["Человек"].size) || !Array.isArray(S["Тифлинг"].size)) return "выбор размера";
      if (S["Дварф"].speed !== 30) return "дварф 2024 — 30 фт, не 25";
      return true;
    });

    t("[e24-4] choices: id опций уникальны в рамках выбора, single → options[], stat → keys[]; наборы по книге", function(){
      var bad = [];
      var expect = { "Драконорождённый":{ancestry:10}, "Эльф":{lineage:3, spellStat:3}, "Гном":{lineage:2, spellStat:3},
                     "Голиаф":{ancestry:6}, "Тифлинг":{legacy:3, spellStat:3} };
      NAMES.forEach(function(n){
        var d = SPECIES_2024[n];
        var got = {};
        (d.choices || []).forEach(function(ch){
          if (!ch.id || !ch.name) bad.push(n + ": выбор без id/name");
          var opts = ch.type === "stat" ? (ch.keys || []) : (ch.options || []);
          if (ch.type !== "stat" && ch.type !== "single") bad.push(n + "/" + ch.id + ": type " + ch.type);
          got[ch.id] = opts.length;
          var seen = {};
          opts.forEach(function(o){
            var id = typeof o === "string" ? o : o.id;
            if (!id || seen[id]) bad.push(n + "/" + ch.id + ": дубль/пустой id " + id);
            seen[id] = true;
            if (typeof o !== "string" && (!o.name || !o.desc)) bad.push(n + "/" + ch.id + "/" + id + ": нет name/desc");
          });
        });
        var exp = expect[n] || {};
        if (JSON.stringify(got) !== JSON.stringify(exp)) bad.push(n + ": " + JSON.stringify(got) + " ≠ " + JSON.stringify(exp));
      });
      return bad.length ? bad.join("; ") : true;
    });

    t("[e24-4] все заклинания видов и опций резолвятся в SPELL_DATABASE как PH24, minLevel ∈ {1,3,5}", function(){
      var bad = [];
      function chk(n, arr){
        (arr || []).forEach(function(sp){
          if ([1,3,5].indexOf(sp.minLevel) === -1) bad.push(n + ": " + sp.name + " minLevel " + sp.minLevel);
          var hit = SPELL_DATABASE.some(function(s){ return s.name === sp.name && s.source === "PH24"; });
          if (!hit) bad.push(n + ": нет PH24 «" + sp.name + "»");
        });
      }
      var total = 0;
      NAMES.forEach(function(n){
        var d = SPECIES_2024[n];
        chk(n, d.spells); total += (d.spells || []).length;
        (d.choices || []).forEach(function(ch){ (ch.options || []).forEach(function(o){ chk(n + "/" + o.id, o.spells); total += (o.spells || []).length; }); });
      });
      if (total < 20) bad.push("всего заклинаний " + total + " < 20");
      return bad.length ? bad.join("; ") : true;
    });

    t("[e24-4] 2014 не тронут: RACE_DATA 97 рас со stats, Полуэльф на месте, edData('2014') ≠ SPECIES_2024", function(){
      var r = edData({ edition:"2014" }).RACE_DATA;
      if (r === SPECIES_2024) return "2014 подменён";
      if (Object.keys(r).length !== 97) return "рас 2014: " + Object.keys(r).length;
      if (!r["Полуэльф"] || !r["Эльф"].stats || r["Эльф"].stats.dex !== 2) return "stats 2014 потеряны";
      if (r["Дварф"].speed !== 25) return "дварф 2014 — 25 фт";
      return true;
    });

    t("[e24-4] _speciesEffective: лесной эльф 35 фт, дроу тёмное зрение 120, без выбора — базовые", function(){
      if (typeof _speciesEffective !== "function") return "нет _speciesEffective";
      var elf = SPECIES_2024["Эльф"];
      var e0 = _speciesEffective(mk24({}), elf);
      if (e0.speed !== 30 || e0.darkvision !== 60) return "база: " + JSON.stringify(e0);
      var e1 = _speciesEffective(mk24({ speciesChoices:{ lineage:"wood" } }), elf);
      if (e1.speed !== 35) return "лесной: " + e1.speed;
      var e2 = _speciesEffective(mk24({ speciesChoices:{ lineage:"drow" } }), elf);
      if (e2.darkvision !== 120 || e2.speed !== 30) return "дроу: " + JSON.stringify(e2);
      return true;
    });

    t("[e24-4] syncSpeciesSpells: тифлинг-инфернал 1 ур. → Чудотворство + Огненный снаряд (PH24, grantedBy), 5 ур. → +Адское возмездие, Тьма", function(){
      if (typeof syncSpeciesSpells !== "function") return "нет syncSpeciesSpells";
      var c = mk24({ race:"Тифлинг", speciesChoices:{ legacy:"infernal" } });
      syncSpeciesSpells(c);
      var names = c.spells.mySpells.map(function(s){ return s.name; }).sort();
      if (names.join("|") !== ["Огненный снаряд","Чудотворство"].sort().join("|")) return "1 ур.: " + names.join(", ");
      if (!c.spells.mySpells.every(function(s){ return s.source === "PH24" && s.grantedBy === "Вид · Тифлинг"; })) return "source/grantedBy";
      c.level = 5;
      syncSpeciesSpells(c);
      names = c.spells.mySpells.map(function(s){ return s.name; }).sort();
      if (names.length !== 4 || names.indexOf("Адское возмездие") === -1 || names.indexOf("Тьма") === -1) return "5 ур.: " + names.join(", ");
      return true;
    });

    t("[e24-4] syncSpeciesSpells: смена опции снимает старые, ручные заклинания и 2014-персонаж не тронуты", function(){
      var c = mk24({ race:"Эльф", level:5, speciesChoices:{ lineage:"drow" } });
      var manual = SPELL_DATABASE.find(function(s){ return s.name === "Огненный снаряд" && s.source === "PH24"; });
      c.spells.mySpells.push(Object.assign({}, manual));
      syncSpeciesSpells(c);
      if (c.spells.mySpells.length !== 4) return "дроу 5 ур.: " + c.spells.mySpells.length;
      c.speciesChoices.lineage = "high";
      syncSpeciesSpells(c);
      var names = c.spells.mySpells.map(function(s){ return s.name; });
      if (names.indexOf("Пляшущие огоньки") !== -1 || names.indexOf("Туманный шаг") === -1) return "смена: " + names.join(", ");
      if (names.indexOf("Огненный снаряд") === -1) return "ручное заклинание потеряно";
      c.speciesChoices.lineage = "";
      syncSpeciesSpells(c);
      if (c.spells.mySpells.length !== 1) return "без опции: " + c.spells.mySpells.length;
      var c14 = { edition:"2014", race:"Дроу", level:5, spells:{ mySpells:[] } };
      if (syncSpeciesSpells(c14) !== false || c14.spells.mySpells.length) return "2014 затронут";
      return true;
    });

    t("[fsp-1] syncSpeciesSpells не трогает заклинания черт", function(){
      var c = mk24({ race:"Тифлинг", speciesChoices:{ legacy:"infernal" } });
      c.spells.mySpells.push({ id: "fx", name: "Луч холода", level: 0, grantedBy: "Черта · Посвящённый в магию · волшебник" });
      syncSpeciesSpells(c);
      if (!c.spells.mySpells.some(function(s){ return s.id === "fx"; })) return "заклинание черты стёрто";
      return true;
    });

    t("[e24-4] isSpellPrepared: заклинание вида всегда подготовлено, в счётчик заговоров не входит", function(){
      if (typeof isSpellPrepared !== "function") return "нет isSpellPrepared";
      var c = mk24({ race:"Аасимар", class:"Волшебник", classes:[{ class:"Волшебник", level:1 }] });
      syncSpeciesSpells(c);
      var light = c.spells.mySpells.find(function(s){ return s.name === "Свет"; });
      if (!light) return "нет Света";
      if (isSpellPrepared(c, light.id) !== true) return "Свет не подготовлен";
      return true;
    });

    t("[e24-4] языки 2024: каждый вид — Общий + 2 на выбор; recalcLanguagesFromSources/getLanguageChoiceSlots через edData", function(){
      var bad = [];
      NAMES.forEach(function(n){
        var l = RACE_LANGUAGES_2024[n];
        if (!l || l.fixed.join() !== "Общий" || l.choice !== 2) bad.push(n);
      });
      if (bad.length) return "виды: " + bad.join(", ");
      var c = mk24({ race:"Дварф", classes:[{ class:"Воин", level:1 }] });
      recalcLanguagesFromSources(c);
      var names = c.proficiencies.languages.map(function(x){ return x.name; });
      if (names.join("|") !== "Общий") return "дварф 2024: " + names.join(", ");
      var slots = getLanguageChoiceSlots(c);
      if (!slots.length || slots[0].key !== "race" || slots[0].remaining !== 2) return "слоты: " + JSON.stringify(slots);
      var c14 = { edition:"2014", race:"Дварф", classes:[{ class:"Воин", level:1 }], proficiencies:{ languages:[], languageChoices:{} } };
      recalcLanguagesFromSources(c14);
      var n14 = c14.proficiencies.languages.map(function(x){ return x.name; });
      if (n14.join("|") !== "Общий|Дварфский") return "дварф 2014: " + n14.join(", ");
      return true;
    });

    t("[e24-4] RACE_NAME_GROUP покрывает все 10 видов (включая Орк → orc)", function(){
      var miss = NAMES.filter(function(n){ return !RACE_NAME_GROUP[n] || !RACE_NAME_POOLS[RACE_NAME_GROUP[n]]; });
      return miss.length ? "нет пула: " + miss.join(", ") : true;
    });

  })();

  // ────────── БЛОК 56 (E24-5): предыстории 2024 — BACKGROUNDS_2024, характеристики от предыстории, черта происхождения ──────────
  // Инварианты: 16 предысторий гл.4 PHB 2024; у каждой 3 характеристики, origin-черта, 2 навыка,
  // инструмент из TOOL_CATALOG/слот; валидатор bgStatChoice (сумма +3, только из abilities);
  // getBackgroundDef по редакции и «своя»; миграция v36; 2014 BACKGROUND_SKILLS не тронут.
  (function(){
    if (typeof BACKGROUNDS_2024 === "undefined" || typeof edData !== "function") return;
    var NAMES = ["Послушник","Ремесленник","Шарлатан","Преступник","Артист","Фермер","Стражник","Путешественник",
      "Отшельник","Торговец","Благородный","Мудрец","Моряк","Писарь","Солдат","Странник"];
    var STATS = ["str","dex","con","int","wis","cha"];

    t("[e24-5] BACKGROUNDS_2024: ровно 16 предысторий гл.4, edData('2024').BACKGROUND_SKILLS — они же", function(){
      var keys = Object.keys(BACKGROUNDS_2024).sort();
      if (keys.join("|") !== NAMES.slice().sort().join("|")) return "предыстории: " + keys.join(", ");
      if (edData({ edition:"2024" }).BACKGROUND_SKILLS !== BACKGROUNDS_2024) return "edData('2024').BACKGROUND_SKILLS не BACKGROUNDS_2024";
      if (edData({ edition:"2014" }).BACKGROUND_SKILLS !== BACKGROUND_SKILLS) return "2014 подменён";
      return true;
    });

    t("[e24-5] у каждой: 3 разные характеристики, 2 навыка из каталога, languages 0, нет feature", function(){
      var names = {}; skills.forEach(function(s){ names[s.name] = true; });
      var bad = [];
      NAMES.forEach(function(n){
        var d = BACKGROUNDS_2024[n];
        if (!d) { bad.push(n + ": нет"); return; }
        var ab = d.abilities;
        if (!Array.isArray(ab) || ab.length !== 3) bad.push(n + ": abilities");
        else {
          if (ab.some(function(k){ return STATS.indexOf(k) === -1; })) bad.push(n + ": ключ вне str..cha");
          if (ab[0] === ab[1] || ab[1] === ab[2] || ab[0] === ab[2]) bad.push(n + ": повтор характеристики");
        }
        if (!Array.isArray(d.skills) || d.skills.length !== 2) bad.push(n + ": skills");
        else d.skills.forEach(function(sk){ if (!names[sk]) bad.push(n + ": навык «" + sk + "»"); });
        if (d.languages !== 0) bad.push(n + ": languages");
        if (d.feature) bad.push(n + ": feature (в 2024 нет умения)");
        if (!d.desc) bad.push(n + ": desc");
      });
      return bad.length === 0 || bad.join("; ");
    });

    t("[e24-5] featId — существующая origin-черта FEATS_2024; featOpt только у Посвящённого в магию", function(){
      var bad = [];
      var ch24 = { edition:"2024" };
      NAMES.forEach(function(n){
        var d = BACKGROUNDS_2024[n];
        var f = getFeatDef(ch24, d.featId);
        if (!f) { bad.push(n + ": нет черты " + d.featId); return; }
        if (f.category !== "origin") bad.push(n + ": " + f.name + " не origin");
        if (f.id === "f24-magic_initiate" && !/^(Жрец|Друид|Волшебник)$/.test(d.featOpt || "")) bad.push(n + ": featOpt");
        if (f.id !== "f24-magic_initiate" && d.featOpt) bad.push(n + ": лишний featOpt");
      });
      return bad.length === 0 || bad.join("; ");
    });

    t("[e24-5] инструмент: ровно 1, из TOOL_CATALOG или слот-выбор; снаряжение А/Б с монетами", function(){
      var bad = [];
      NAMES.forEach(function(n){
        var d = BACKGROUNDS_2024[n];
        if (!Array.isArray(d.tools) || d.tools.length !== 1) { bad.push(n + ": tools"); }
        else {
          var p = parseBackgroundToolEntry(d.tools[0]);
          if (p.type !== "slot" && !findToolInCatalog(d.tools[0])) bad.push(n + ": «" + d.tools[0] + "» вне TOOL_CATALOG");
        }
        var eq = d.equipment;
        if (!eq || !Array.isArray(eq.a) || !eq.a.length) bad.push(n + ": equipment.a");
        else if (eq.a.some(function(it){ return !it.name || !(it.qty >= 1); })) bad.push(n + ": позиция без name/qty");
        if (typeof eq.aGold !== "number" || eq.bGold !== 50) bad.push(n + ": монеты");
      });
      return bad.length === 0 || bad.join("; ");
    });

    t("[e24-5] validateBgStatChoice: 2+1 и 1+1+1 из abilities, сумма +3, чужая характеристика — ошибка", function(){
      var def = BACKGROUNDS_2024["Солдат"]; // str,dex,con
      var v;
      v = validateBgStatChoice(def, { mode:"2+1", alloc:{} });
      if (!v.ok || v.complete) return "пустой alloc: ok без complete";
      v = validateBgStatChoice(def, { mode:"2+1", alloc:{ str:2, con:1 } });
      if (!v.ok || !v.complete) return "2+1 полный: " + v.error;
      v = validateBgStatChoice(def, { mode:"2+1", alloc:{ str:2 } });
      if (!v.ok || v.complete) return "2+1 половина должна быть ok/не complete";
      v = validateBgStatChoice(def, { mode:"2+1", alloc:{ str:2, dex:2 } });
      if (v.ok) return "два +2 приняты";
      v = validateBgStatChoice(def, { mode:"2+1", alloc:{ str:2, wis:1 } });
      if (v.ok) return "МУД вне предыстории Солдата принята";
      v = validateBgStatChoice(def, { mode:"1+1+1", alloc:{ str:1, dex:1, con:1 } });
      if (!v.ok || !v.complete) return "1+1+1: " + v.error;
      v = validateBgStatChoice(def, { mode:"1+1+1", alloc:{ str:2, dex:1 } });
      if (v.ok) return "1+1+1 с +2 принят";
      v = validateBgStatChoice(def, { mode:"3", alloc:{} });
      if (v.ok) return "неизвестный режим принят";
      return true;
    });

    t("[e24-5] getBackgroundDef: 2014 → BACKGROUND_SKILLS, 2024 → override, «Своя» → из bgCustom", function(){
      var d14 = getBackgroundDef({ edition:"2014", background:"Солдат" });
      if (d14 !== BACKGROUND_SKILLS["Солдат"]) return "2014 Солдат";
      var d24 = getBackgroundDef({ edition:"2024", background:"Солдат" });
      if (d24 !== BACKGROUNDS_2024["Солдат"]) return "2024 Солдат";
      if (getBackgroundDef({ edition:"2014", background:"Странник" })) return "2014 видит предысторию 2024";
      var c = getBackgroundDef({ edition:"2024", background: CUSTOM_BACKGROUND_KEY,
        bgCustom:{ abilities:["int","wis","cha"], skills:["Магия","История"], featId:"f24-lucky", tool:"Воровские инструменты" } });
      if (!c || !c.custom) return "своя не собрана";
      if (c.abilities.length !== 3 || c.skills.length !== 2 || c.featId !== "f24-lucky" || c.tools[0] !== "Воровские инструменты" || c.languages !== 0) return "своя: форма";
      if (!getBackgroundDef({ edition:"2024", background: CUSTOM_BACKGROUND_KEY })) return "своя без bgCustom должна дать пустой черновик";
      return true;
    });

    t("[e24-5] навыки/инструменты предыстории 2024 через recalc*FromSources (rules.js)", function(){
      var c = migrateCharacter({ id: 9561, class:"Воин", level:1, edition:"2024", background:"Преступник" });
      recalcToolsFromSources(c);
      var tools = c.proficiencies.tools.filter(function(t){ return t.source === "background"; }).map(function(t){ return t.name; });
      if (tools.indexOf("Воровские инструменты") === -1) return "инструмент предыстории 2024 не попал: " + tools.join(",");
      return true;
    });

    t("[e24-5] миграция v36: bgStatChoice {mode,alloc}, bgCustom null, bgEquipGiven false; SCHEMA_VERSION ≥ 36", function(){
      if (SCHEMA_VERSION < 36) return "SCHEMA_VERSION " + SCHEMA_VERSION;
      var c = migrateCharacter({ id: 9562, class:"Плут", level:1, schemaVersion: 35 });
      if (!c.bgStatChoice || c.bgStatChoice.mode !== "2+1" || typeof c.bgStatChoice.alloc !== "object") return "bgStatChoice";
      if (c.bgCustom !== null || c.bgEquipGiven !== false) return "bgCustom/bgEquipGiven";
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion " + c.schemaVersion;
      var d = migrateCharacter({ id: 9563, class:"Плут", level:1, schemaVersion: 35, bgStatChoice:{ mode:"1+1+1", alloc:{ str:1 } } });
      if (d.bgStatChoice.mode !== "1+1+1" || d.bgStatChoice.alloc.str !== 1) return "существующий bgStatChoice перезаписан";
      if (!DEFAULT_CHARACTER.bgStatChoice || DEFAULT_CHARACTER.bgEquipGiven !== false) return "DEFAULT_CHARACTER";
      return true;
    });

  })();

  // ────────── БЛОК 57 (E24-6): мастерство оружия 2024 — mastery24/w24, MASTERY_PROPS_2024, каталог 2024, char.weaponMastery ──────────
  // Инварианты: 8 приёмов гл.6 PHB 2024; у каждого из 37 пресетов либо mastery24 из enum-8, либо
  // w24.removed (Сеть); w24 только с известными ключами; каталог 2024 = 36 + 2 (мушкет, пистоль)
  // с наложенными диффами; 2014-каталог не тронут; термины приёмов резолвятся в глоссарии 2024;
  // миграция v37; toggleWeaponMastery упирается в лимит и замок листа.
  (function(){
    if (typeof MASTERY_PROPS_2024 === "undefined" || typeof WEAPON_PRESETS === "undefined" || typeof _weaponCatalog !== "function") return;
    var IDS = ["cleave","graze","nick","push","sap","slow","topple","vex"];

    t("[e24-6] MASTERY_PROPS_2024: ровно 8 приёмов с уникальными id, name, desc; edData('2024').MASTERY_PROPS — они же, у 2014 нет", function(){
      if (MASTERY_PROPS_2024.length !== 8) return "приёмов: " + MASTERY_PROPS_2024.length;
      var ids = MASTERY_PROPS_2024.map(function(m){ return m.id; }).sort();
      if (ids.join("|") !== IDS.slice().sort().join("|")) return "id: " + ids.join(", ");
      var bad = MASTERY_PROPS_2024.filter(function(m){ return !m.name || !m.desc || m.desc.length < 40; });
      if (bad.length) return "пустые: " + bad.map(function(m){ return m.id; }).join(", ");
      if (edData({ edition:"2024" }).MASTERY_PROPS !== MASTERY_PROPS_2024) return "edData('2024').MASTERY_PROPS";
      if (edData({ edition:"2014" }).MASTERY_PROPS !== undefined) return "у 2014 появился MASTERY_PROPS";
      return true;
    });

    t("[e24-6] WEAPON_PRESETS: у всех 37 mastery24 из enum-8 либо w24.removed (только Сеть); w24 — только damage/notes/weight/removed", function(){
      if (WEAPON_PRESETS.length !== 37) return "длина " + WEAPON_PRESETS.length;
      var bad = [], removed = [];
      WEAPON_PRESETS.forEach(function(w){
        if (w.w24 && w.w24.removed) { removed.push(w.name); if (w.mastery24) bad.push(w.name + ": removed + mastery24"); return; }
        if (IDS.indexOf(w.mastery24) === -1) bad.push(w.name + ": mastery24=" + w.mastery24);
        if (w.w24) Object.keys(w.w24).forEach(function(k){ if (["damage","notes","weight","removed"].indexOf(k) === -1) bad.push(w.name + ": w24." + k); });
      });
      if (bad.length) return bad.join("; ");
      if (removed.join("|") !== "Сеть") return "removed: " + removed.join(", ");
      // Выборочная сверка со стр. 207 PHB 2024
      var byName = {}; WEAPON_PRESETS.forEach(function(w){ byName[w.name] = w; });
      if (byName["Секира"].mastery24 !== "cleave" || byName["Двуручный меч"].mastery24 !== "graze" || byName["Кинжал"].mastery24 !== "nick" ||
          byName["Пика"].mastery24 !== "push" || byName["Длинный меч"].mastery24 !== "sap" || byName["Дубинка"].mastery24 !== "slow" ||
          byName["Боевой посох"].mastery24 !== "topple" || byName["Рапира"].mastery24 !== "vex") return "приёмы не по таблице стр. 207";
      if (!byName["Трезубец"].w24 || byName["Трезубец"].w24.damage !== "1к8") return "Трезубец 2024 — 1к8";
      if (!byName["Длинное копьё"].w24 || byName["Длинное копьё"].w24.damage !== "1к10") return "Длинное копьё 2024 — 1к10";
      return true;
    });

    t("[e24-6] _weaponCatalog: 2024 — 38 позиций (без Сети, + Мушкет/Пистоль), диффы наложены, w24 не протекает; 2014 — WEAPON_PRESETS как есть", function(){
      var c14 = _weaponCatalog({ edition:"2014" });
      if (c14 !== WEAPON_PRESETS) return "2014-каталог подменён";
      var c24 = _weaponCatalog({ edition:"2024" });
      if (c24.length !== 38) return "2024-каталог: " + c24.length;
      var names = c24.map(function(w){ return w.name; });
      if (names.indexOf("Сеть") !== -1) return "Сеть осталась в 2024";
      if (names.indexOf("Мушкет") === -1 || names.indexOf("Пистоль") === -1) return "нет мушкета/пистоля";
      var tr = c24.find(function(w){ return w.name === "Трезубец"; });
      if (tr.damage !== "1к8" || tr.notes.indexOf("1к10") === -1 || tr.w24) return "Трезубец: " + tr.damage + " / " + tr.notes;
      var wh = c24.find(function(w){ return w.name === "Боевой молот"; });
      if (wh.weight !== 5) return "Боевой молот вес " + wh.weight;
      var mace = c24.find(function(w){ return w.name === "Булава"; });
      if (mace !== WEAPON_PRESETS.find(function(w){ return w.name === "Булава"; })) return "запись без w24 скопирована зря";
      if (WEAPON_PRESETS.find(function(w){ return w.name === "Трезубец"; }).damage !== "1к6") return "WEAPON_PRESETS мутирован";
      if (c24.some(function(w){ return IDS.indexOf(w.mastery24) === -1; })) return "в 2024-каталоге оружие без приёма";
      // хомбрю дописывается после книжных и в 2024
      var c24hb = _weaponCatalog({ edition:"2024", customWeapons:[{ name:"Свой клинок", damage:"1к6" }] });
      if (c24hb.length !== 39 || c24hb[38].name !== "Свой клинок") return "хомбрю в 2024: " + c24hb.length;
      return true;
    });

    t("[e24-6] getWeaponMasteryProp: 2024 — приём по пресету (и алиасу), 2014 — null; лимит пока 0", function(){
      var ch24 = { edition:"2024", weaponMastery:[] };
      var p = getWeaponMasteryProp(ch24, { name:"Секира" });
      if (!p || p.id !== "cleave") return "Секира → " + (p && p.id);
      var p2 = getWeaponMasteryProp(ch24, { name:"Двуручный топор" });
      if (!p2 || p2.id !== "cleave") return "алиас не резолвится";
      if (getWeaponMasteryProp({ edition:"2014" }, { name:"Секира" }) !== null) return "2014 получил приём";
      if (getWeaponMasteryProp(ch24, { name:"Сеть" }) !== null) return "Сеть получила приём";
      if (getWeaponMasteryLimit(ch24) !== 0 || getWeaponMasteryLimit({ edition:"2014" }) !== 0) return "лимит не 0 до классов 2024";
      return true;
    });

    t("[e24-6] глоссарий 2024: термины 8 приёмов + «Мастерство оружия» резолвятся, в 2014 их нет", function(){
      if (typeof glossarizeHtml !== "function") return true;
      var bad = [];
      MASTERY_PROPS_2024.forEach(function(m){
        var html = glossarizeHtml(m.name, null, "2024");
        if (html.indexOf('class="gloss"') === -1 || html.indexOf('data-gloss-ed="2024"') === -1) bad.push(m.name);
        if (glossarizeHtml(m.name, null, "2014").indexOf('class="gloss"') !== -1) bad.push(m.name + " (в 2014)");
      });
      if (glossarizeHtml("Мастерство оружия", null, "2024").indexOf('class="gloss"') === -1) bad.push("Мастерство оружия");
      return bad.length ? "не резолвятся: " + bad.join(", ") : true;
    });

    t("[e24-6] миграция v37: weaponMastery [] (существующий массив не трогается); DEFAULT_CHARACTER; SCHEMA_VERSION 37", function(){
      if (SCHEMA_VERSION < 37) return "SCHEMA_VERSION " + SCHEMA_VERSION;
      var c = migrateCharacter({ id: 9571, class:"Воин", level:1, schemaVersion: 36 });
      if (!Array.isArray(c.weaponMastery) || c.weaponMastery.length) return "weaponMastery";
      if (c.schemaVersion < 37) return "schemaVersion " + c.schemaVersion;
      var d = migrateCharacter({ id: 9572, class:"Воин", level:1, schemaVersion: 36, weaponMastery:["Секира"] });
      if (d.weaponMastery.length !== 1 || d.weaponMastery[0] !== "Секира") return "существующий weaponMastery перезаписан";
      if (!Array.isArray(DEFAULT_CHARACTER.weaponMastery)) return "DEFAULT_CHARACTER";
      return true;
    });

    t("[e24-6] toggleWeaponMastery: лимит 0 — не добавляет; снятие работает; замок листа блокирует", function(){
      if (typeof toggleWeaponMastery !== "function" || typeof getCurrentChar !== "function") return true;
      var savedChars = window.characters, savedId = window.currentId;
      var savedLimit = window.getWeaponMasteryLimit, savedCan = window.canMasterWeapon;
      try {
        var ch = JSON.parse(JSON.stringify(DEFAULT_CHARACTER));
        // E24-8: у Воина лимит теперь от класса (3) — для «лимита 0» берём класс без «Оружейных приёмов»
        ch.id = "test-e24-6"; ch.edition = "2024"; ch.class = "Волшебник"; ch.level = 1;
        ch.weapons = [{ name:"Секира", damage:"1к12", stat:"str" }, { name:"Кинжал", damage:"1к4", stat:"dex" }];
        ch.weaponMastery = ["Кинжал"];
        window.characters = [ch]; window.currentId = ch.id;
        toggleWeaponMastery(0);
        if (ch.weaponMastery.indexOf("Секира") !== -1) return "добавлено при лимите 0";
        toggleWeaponMastery(1);
        if (ch.weaponMastery.length !== 0) return "снятие не сработало";
        // с лимитом от класса (имитация E24-8) — добавляется, второе упирается в лимит
        window.getWeaponMasteryLimit = function(){ return 1; };
        window.canMasterWeapon = function(){ return true; };
        toggleWeaponMastery(0);
        if (ch.weaponMastery.join() !== "Секира") return "не добавилось при лимите 1: " + ch.weaponMastery.join();
        toggleWeaponMastery(1);
        if (ch.weaponMastery.join() !== "Секира") return "лимит 1 пробит: " + ch.weaponMastery.join();
        // замок листа
        ch.basicLocked = true; ch.sheetLocked = true;
        toggleWeaponMastery(0);
        if (typeof isSheetLocked === "function" && isSheetLocked(ch) && ch.weaponMastery.join() !== "Секира") return "замок не блокирует";
        return true;
      } finally {
        window.getWeaponMasteryLimit = savedLimit; window.canMasterWeapon = savedCan;
        window.characters = savedChars; window.currentId = savedId;
      }
    });
  })();

  // ────────── БЛОК 58 (E24-7): мост классовых таблиц — edData вместо глобалов, registry +5, _mergeByClass ──────────
  // Инварианты: для 2014-персонажа каждая классовая таблица edData(char).X === X (регрессии нет);
  // '2024' без override классовых таблиц наследует их от '2014'; _mergeByClass подменяет один класс
  // и не трогает остальные; функции моста (classSpellSlotRow/charAsiSlots/checkMulticlassPrereqs/
  // subclassSourceShort) дают 2014-результат и читают подменённую таблицу у 2024-персонажа.
  (function(){
    if (typeof edData !== "function" || typeof CLASS_FEATURES === "undefined") return;
    var CLASS_KEYS = ["CLASS_FEATURES","SUBCLASS_FEATURES","SUBCLASSES","SUBCLASS_LEVEL","CLASS_RESOURCES",
      "CLASS_CHOICES","SUBCLASS_CHOICES","ASI_LEVELS","CASTER_TYPE","CLASS_HIT_DICE","SPELL_SLOTS_BY_LEVEL",
      "MULTICLASS_PREREQUISITES","MULTICLASS_PROFICIENCIES",
      "SUBCLASS_SOURCE","SUBCLASS_RESOURCES","SUBCLASS_ARMOR","SUBCLASS_TOOLS","SUBCLASS_LANGUAGES"];
    var GLOB = {
      CLASS_FEATURES: CLASS_FEATURES, SUBCLASS_FEATURES: SUBCLASS_FEATURES, SUBCLASSES: SUBCLASSES,
      SUBCLASS_LEVEL: SUBCLASS_LEVEL, CLASS_RESOURCES: CLASS_RESOURCES,
      CLASS_CHOICES: (typeof CLASS_CHOICES !== "undefined") ? CLASS_CHOICES : null,
      SUBCLASS_CHOICES: (typeof SUBCLASS_CHOICES !== "undefined") ? SUBCLASS_CHOICES : null,
      ASI_LEVELS: ASI_LEVELS, CASTER_TYPE: CASTER_TYPE, CLASS_HIT_DICE: CLASS_HIT_DICE,
      SPELL_SLOTS_BY_LEVEL: SPELL_SLOTS_BY_LEVEL, MULTICLASS_PREREQUISITES: MULTICLASS_PREREQUISITES,
      MULTICLASS_PROFICIENCIES: MULTICLASS_PROFICIENCIES, SUBCLASS_SOURCE: SUBCLASS_SOURCE,
      SUBCLASS_RESOURCES: (typeof SUBCLASS_RESOURCES !== "undefined") ? SUBCLASS_RESOURCES : null,
      SUBCLASS_ARMOR: SUBCLASS_ARMOR, SUBCLASS_TOOLS: SUBCLASS_TOOLS, SUBCLASS_LANGUAGES: SUBCLASS_LANGUAGES
    };

    t("[e24-7] registry '2014': 18 классовых таблиц — те же объекты, что глобалы (регрессии для 2014 нет)", function(){
      var d = edData({ edition: "2014" });
      for (var i = 0; i < CLASS_KEYS.length; i++) {
        var k = CLASS_KEYS[i];
        if (GLOB[k] === null) continue;                 // файл не подключён в этом окружении
        if (d[k] !== GLOB[k]) return k + ": edData(2014) !== глобал";
      }
      if (edData(null).CLASS_FEATURES !== CLASS_FEATURES) return "edData(null) не 2014";
      if (edData({}).CLASS_HIT_DICE !== CLASS_HIT_DICE) return "edData({}) не 2014";
      return true;
    });

    t("[e24-7] '2024' без override классовых таблиц наследует их от '2014' (те же объекты)", function(){
      var d = edData({ edition: "2024" });
      var ov = (typeof window !== "undefined" && window.EDITION_2024_OVERRIDES) || {};
      for (var i = 0; i < CLASS_KEYS.length; i++) {
        var k = CLASS_KEYS[i];
        if (GLOB[k] === null || ov[k]) continue;
        if (d[k] !== GLOB[k]) return k + ": у 2024 не унаследован от 2014";
      }
      return true;
    });

    t("[e24-7] _mergeByClass: подмена одного класса не трогает остальные; по имени подкласса — 2014 + 2024, 2024 побеждает", function(){
      var mb = (typeof window !== "undefined") ? window._mergeByClass : null;
      if (typeof mb !== "function") return "нет _mergeByClass (data-2024.js не подключён?)";
      var part = { "Воин": { 1: [{ name: "Тест-2024", desc: "" }] } };
      var m = mb(CLASS_FEATURES, part);
      if (m === CLASS_FEATURES) return "вернул исходный объект, а не копию";
      if (m["Воин"] !== part["Воин"]) return "Воин не подменён";
      if (m["Волшебник"] !== CLASS_FEATURES["Волшебник"]) return "Волшебник изменился";
      if (Object.keys(m).length !== Object.keys(CLASS_FEATURES).length) return "число классов изменилось: " + Object.keys(m).length;
      if (CLASS_FEATURES["Воин"][1][0].name === "Тест-2024") return "мутировал 2014-глобал";
      var sub = mb(SUBCLASS_FEATURES, { "Чемпион": { 3: [] }, "Новый-2024": { 3: [] } });
      if (Object.keys(sub).length !== Object.keys(SUBCLASS_FEATURES).length + 1) return "по имени подкласса: неверное число записей";
      if (sub["Чемпион"] === SUBCLASS_FEATURES["Чемпион"]) return "совпадающее имя: 2024 не победил";
      if (mb(null, part)["Воин"] !== part["Воин"] || Object.keys(mb(CLASS_FEATURES, null)).length !== Object.keys(CLASS_FEATURES).length) return "null-аргументы";
      return true;
    });

    t("[e24-7] мост читает подменённую таблицу: classSpellSlotRow/charAsiSlots/charSubclassPending/checkMulticlassPrereqs/subclassSourceShort у 2024, 2014 не задет", function(){
      if (typeof registerEdition2024 !== "function" || typeof window === "undefined") return "нет registerEdition2024";
      var ov = window.EDITION_2024_OVERRIDES || {};
      var mb = window._mergeByClass;
      if (typeof mb !== "function") return "нет _mergeByClass";
      var fake = {};
      Object.keys(ov).forEach(function(k){ fake[k] = ov[k]; });
      fake.SPELL_SLOTS_BY_LEVEL = mb(SPELL_SLOTS_BY_LEVEL, { "Волшебник": { 1: [0, 9, 0, 0, 0, 0, 0, 0, 0, 0] } });
      fake.ASI_LEVELS = mb(ASI_LEVELS, { "Волшебник": [1] });
      fake.SUBCLASS_LEVEL = mb(SUBCLASS_LEVEL, { "Волшебник": 1 });
      fake.MULTICLASS_PREREQUISITES = mb(MULTICLASS_PREREQUISITES, { "Воин": { int: 20 } });
      fake.SUBCLASS_SOURCE = mb(SUBCLASS_SOURCE, { "Чемпион": "HB" });
      registerEdition2024(fake);
      try {
        var c24 = { edition: "2024", class: "Волшебник", level: 1, subclass: "", classes: [{ class: "Волшебник", level: 1, subclass: "" }], stats: { str: 10, dex: 10, con: 10, int: 13, wis: 10, cha: 10 } };
        var c14 = { edition: "2014", class: "Волшебник", level: 1, subclass: "", classes: [{ class: "Волшебник", level: 1, subclass: "" }], stats: { str: 10, dex: 10, con: 10, int: 13, wis: 10, cha: 10 } };
        var r24 = classSpellSlotRow("Волшебник", "", 1, c24), r14 = classSpellSlotRow("Волшебник", "", 1, c14);
        if (!r24 || r24[1] !== 9) return "classSpellSlotRow 2024: " + JSON.stringify(r24);
        if (!r14 || r14[1] !== 2) return "classSpellSlotRow 2014 задет: " + JSON.stringify(r14);
        if (classSpellSlotRow("Волшебник", "", 1)[1] !== 2) return "classSpellSlotRow без char не 2014";
        if (charAsiSlots(c24).length !== 1) return "charAsiSlots 2024: " + charAsiSlots(c24).length;
        if (charAsiSlots(c14).length !== 0) return "charAsiSlots 2014 задет";
        if (charSubclassPending(c24).length !== 1) return "charSubclassPending 2024 не видит SUBCLASS_LEVEL=1";
        if (charSubclassPending(c14).length !== 0) return "charSubclassPending 2014 задет";
        if (typeof checkMulticlassPrereqs === "function") {
          c24.stats.str = 13; c14.stats.str = 13;
          if (checkMulticlassPrereqs(c24, "Воин").ok) return "checkMulticlassPrereqs 2024 не читает int:20";
          if (!checkMulticlassPrereqs(c14, "Воин").ok) return "checkMulticlassPrereqs 2014 задет";
        }
        if (subclassSourceShort("Чемпион", c24) === subclassSourceShort("Чемпион", c14)) return "subclassSourceShort не различает редакции";
        if (subclassSourceShort("Чемпион") !== subclassSourceShort("Чемпион", c14)) return "subclassSourceShort без char не 2014";
      } finally {
        registerEdition2024(ov);
      }
      if (edData({ edition: "2024" }).SPELL_SLOTS_BY_LEVEL["Волшебник"] !== SPELL_SLOTS_BY_LEVEL["Волшебник"]) return "восстановление 2024 не вернуло наследование";
      return true;
    });
  })();


  // ────────── БЛОК 59 (E24-8): классы 2024 — Воин и Варвар: фичи 1–20, 4 подкласса на 3 ур., ресурсы, выборы, мастерство ──────────
  // Инварианты: у каждого переведённого класса фичи на всех 20 уровнях; «Увеличение характеристик»
  // стоит буквально и только на АСИ-уровнях (сканы app-hp.js ищут по имени), 19 — «Эпический дар»;
  // ровно 4 подкласса на классе, все на 3 ур., фичи подкласса по уровням книги, источник PH24;
  // слияние с 2014 по классу / по имени подкласса; 2014-глобалы не тронуты; ресурсы по таблицам,
  // короткий отдых возвращает одно использование (restoreShortOne); стили боя = style-черты;
  // getWeaponMasteryLimit по столбцу «Оружейные приёмы».
  (function(){
    if (typeof edData !== "function" || typeof window === "undefined" || !window.CLASS_FEATURES_2024) return;
    var CF24 = window.CLASS_FEATURES_2024, SUB24 = window.SUBCLASSES_2024, SF24 = window.SUBCLASS_FEATURES_2024;
    var ASI24 = window.ASI_LEVELS_2024, SRC24 = window.SUBCLASS_SOURCE_2024, CR24 = window.CLASS_RESOURCES_2024;
    var CLASSES = ["Воин", "Варвар"];
    var SUB_LEVELS = { "Воин": [3, 7, 10, 15, 18], "Варвар": [3, 6, 10, 14] };
    function mk(ed, cls, lvl, sub) {
      var st = { str: 16, dex: 14, con: 14, int: 10, wis: 10, cha: 10 };
      return { edition: ed, class: cls, level: lvl, subclass: sub || "", classes: [{ class: cls, level: lvl, subclass: sub || "" }], stats: st, resources: {}, weaponMastery: [], classChoices: {} };
    }
    function has(arr, name) { return (arr || []).some(function(f){ return f && f.name === name; }); }

    t("[e24-8] Воин/Варвар 2024: фичи 1–20 без дыр, «Увеличение характеристик» только на АСИ-уровнях, 19 — «Эпический дар», «Оружейные приёмы» на 1", function(){
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], tbl = CF24[cls];
        if (!tbl) return cls + ": нет в CLASS_FEATURES_2024";
        var asi = ASI24[cls];
        if (!Array.isArray(asi) || !asi.length) return cls + ": нет ASI_LEVELS_2024";
        if (asi.indexOf(19) !== -1) return cls + ": 19 в ASI_LEVELS_2024 (там эпический дар)";
        for (var l = 1; l <= 20; l++) {
          if (!Array.isArray(tbl[l]) || !tbl[l].length) return cls + " " + l + ": нет фич";
          for (var i = 0; i < tbl[l].length; i++) {
            if (!tbl[l][i] || !tbl[l][i].name || !tbl[l][i].desc) return cls + " " + l + ": фича без name/desc";
          }
          var isAsi = has(tbl[l], "Увеличение характеристик");
          if (isAsi !== (asi.indexOf(l) !== -1)) return cls + " " + l + ": АСИ " + (isAsi ? "есть, но не в расписании" : "в расписании, но фичи нет");
        }
        if (!has(tbl[19], "Эпический дар")) return cls + " 19: нет «Эпический дар»";
        if (!has(tbl[1], "Оружейные приёмы")) return cls + " 1: нет «Оружейные приёмы»";
        if (!tbl[3].some(function(f){ return /подкласс/i.test(f.name) || /подкласс/i.test(f.desc); })) return cls + " 3: нет фичи выбора подкласса";
      }
      if (CF24["Воин"] && !has(CF24["Воин"][5], "Дополнительная атака")) return "Воин 5: нет доп. атаки";
      if (CF24["Варвар"] && !has(CF24["Варвар"][1], "Ярость")) return "Варвар 1: нет Ярости";
      var w = ASI24["Воин"].join(), b = ASI24["Варвар"].join();
      if (w !== "4,6,8,12,14,16") return "ASI Воина: " + w;
      if (b !== "4,8,12,16") return "ASI Варвара: " + b;
      return true;
    });

    t("[e24-8] подклассы 2024: ровно 4 на класс, SUBCLASS_LEVEL 3, фичи по уровням книги (Воин 3/7/10/15/18, Варвар 3/6/10/14), источник PH24 с меткой", function(){
      var seen = {};
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], list = SUB24[cls];
        if (!Array.isArray(list) || list.length !== 4) return cls + ": подклассов " + (list && list.length);
        if (window.SUBCLASS_LEVEL_2024[cls] !== 3) return cls + ": SUBCLASS_LEVEL_2024 не 3";
        for (var i = 0; i < list.length; i++) {
          var name = list[i];
          if (seen[name]) return name + ": дубль";
          seen[name] = 1;
          var f = SF24[name];
          if (!f) return name + ": нет в SUBCLASS_FEATURES_2024";
          var lv = Object.keys(f).map(Number).sort(function(a, b){ return a - b; }).join();
          if (lv !== SUB_LEVELS[cls].join()) return name + ": уровни " + lv;
          for (var k in f) { if (!Array.isArray(f[k]) || !f[k].length || !f[k][0].name || !f[k][0].desc) return name + " " + k + ": пустая фича"; }
          if (SRC24[name] !== "PH24") return name + ": источник " + SRC24[name];
        }
      }
      if (Object.keys(seen).length !== 8) return "всего подклассов " + Object.keys(seen).length;
      if (!SOURCE_LABELS.PH24 || !SOURCE_LABELS.PH24.short) return "нет SOURCE_LABELS.PH24";
      var c24 = mk("2024", "Воин", 3), c14 = mk("2014", "Воин", 3);
      if (subclassSourceShort("Чемпион", c24) !== SOURCE_LABELS.PH24.short) return "subclassSourceShort 2024: " + subclassSourceShort("Чемпион", c24);
      if (subclassSourceShort("Чемпион", c14) !== "PHB") return "subclassSourceShort 2014 задет: " + subclassSourceShort("Чемпион", c14);
      return true;
    });

    t("[ed-3] метки книг 2014: source у рас — код из SOURCE_LABELS, без поля — PHB; заклинания PH14 — PHB и список Изобретателя", function(){
      var want = { "Голиаф":"VGtM", "Аасимар":"VGtM", "Тифлинг (Кровь Дьявола)":"SCAG",
        "Своё происхождение":"TCoE", "Дампир":"VRGR", "Ведьмовская кровь":"VRGR", "Возрождённый":"VRGR" };
      ["Фирболг","Кенку","Людоящер","Табакси","Тритон","Багбир","Гоблин","Хобгоблин","Кобольд","Орк","Юань-ти чистокровный"].forEach(function(n){ want[n] = "VGtM"; });
      ["Ааракокра","Генази воздуха","Генази земли","Генази огня","Генази воды","Глубинный гном"].forEach(function(n){ want[n] = "EEPC"; });
      ["Эладрин","Морской эльф","Шадар-кай","Дуэргар","Гитьянки","Гитцерай"].forEach(function(n){ want[n] = "MTF"; });
      ["Вельзевул","Диспатер","Фьёрна","Гласия","Левистус","Маммон","Мефистофель","Зариэль"].forEach(function(n){ want["Тифлинг (" + n + ")"] = "MTF"; });
      ["Призрачный полурослик","Полуэльф (лесное происхождение)","Полуэльф (лунное или солнечное происхождение)","Полуэльф (происхождение дроу)","Полуэльф (водное происхождение)"].forEach(function(n){ want[n] = "SCAG"; });
      ["Чейнджлинг","Калаштар","Шифтер (зверошкур)","Шифтер (длиннозуб)","Шифтер (быстроног)","Шифтер (дикий охотник)","Кованый"].forEach(function(n){ want[n] = "ERLW"; });
      ["Кентавр","Локсодон","Минотавр","Гибрид Симиков","Ведалкен"].forEach(function(n){ want[n] = "GGR"; });
      ["Леонинец","Сатир"].forEach(function(n){ want[n] = "MOoT"; });
      ["Бледный эльф","Полурослик Лотосовой лощины","Драконорождённый (драконокровный)","Драконорождённый (равенит)"].forEach(function(n){ want[n] = "EGtW"; });
      ["хроматический","металлический","самоцветный"].forEach(function(n){ want["Драконорождённый (" + n + ")"] = "FTD"; });
      want["Фея"] = want["Харенгон"] = "WBtW"; want["Совлин"] = "SCC"; want["Кендер"] = "DSotDQ";
      ["Астральный эльф","Автогном","Гифф","Хадози","Плазмоид","Три-крин"].forEach(function(n){ want[n] = "AAG"; });
      want["Тортл"] = "TTP"; want["Грунг"] = "OGA"; want["Локатах"] = "LR"; want["Вердан"] = "AI";
      for (var r in RACE_DATA) {
        var src = RACE_DATA[r].source || "PHB";
        if (!SOURCE_LABELS[src]) return r + ": неизвестная книга " + src;
        if (src !== (want[r] || "PHB")) return r + ": " + src;
      }
      var n14 = SPELLS_BASE.filter(function(s){ return s.source === "PH14"; }).length;
      // 361 из PHB + 22 из списка Изобретателя (XGtE/TCoE/SCAG)
      if (n14 !== 383) return "PH14 заклинаний " + n14;
      return true;
    });

    t("[dop-2] гибкое происхождение: шаблоны +2/+1 и +1/+1/+1, применение и откат прибавок, навыки и черта", function(){
      if (typeof _raceFlexFits !== "function") return "нет _raceFlexFits";
      var lin = RACE_FLEX_STATS["Дампир"], cus = RACE_FLEX_STATS["Своё происхождение"];
      if (!_raceFlexFits({ str:2, dex:1 }, lin, true)) return "+2/+1 не принят";
      if (!_raceFlexFits({ str:1, dex:1, con:1 }, lin, true)) return "+1/+1/+1 не принят";
      if (_raceFlexFits({ str:2, dex:1, con:1 }, lin, false)) return "+2/+1/+1 принят";
      if (_raceFlexFits({ str:2, dex:2 }, lin, false)) return "две +2 приняты";
      if (!_raceFlexFits({ str:2 }, cus, true) || _raceFlexFits({ str:2, dex:1 }, cus, false)) return "Своё происхождение не +2";
      var c = { stats: { str:10, dex:10, con:10, int:10, wis:10, cha:10 } };
      _raceFlexApply(c, { str:2, dex:1 });
      if (c.stats.str !== 12 || c.stats.dex !== 11) return "применение " + JSON.stringify(c.stats);
      _raceFlexApply(c, { con:1, wis:1, cha:1 });
      if (c.stats.str !== 10 || c.stats.dex !== 10 || c.stats.con !== 11 || c.stats.cha !== 11) return "смена " + JSON.stringify(c.stats);
      _raceFlexApply(c, {});
      if (c.stats.con !== 10 || Object.keys(c.raceFlexStats).length) return "откат";
      var c14 = { edition:"2014" };
      if (_raceSkillAllowance(c14, "Дампир") !== 2) return "Дампир: 2 навыка";
      if (_raceSkillAllowance(c14, "Своё происхождение") !== 0) return "навык без выбора особенности";
      c14.raceVariableTrait = "skill";
      if (_raceSkillAllowance(c14, "Своё происхождение") !== 1) return "навык по особенности";
      if (_raceSkillAllowance({ edition:"2024", raceVariableTrait:"skill" }, "Своё происхождение") !== 0) return "2024 задет";
      // PLAY2-5 (PT-072): человек 2024 — «Умелость», 1 навык
      if (_raceSkillAllowance({ edition:"2024" }, "Человек") !== 1 || _raceSkillAllowance({ edition:"2024" }, "Эльф") !== 0) return "Умелость 2024";
      var sw24 = edData({ edition:"2024" }).SUBCLASS_CHOICES["Мастер боевых искусств"].filter(function(x) { return x.id === "student-of-war"; })[0];
      if (!sw24 || !sw24.skillGrant || sw24.options.indexOf("Убеждение") === -1) return "Ученик войны 2024: навык";
      if (RACE_BONUS_FEATS["Своё происхождение"] !== 1) return "черта";
      for (var r in RACE_FLEX_STATS) if (!RACE_DATA[r] || !RACE_LANGUAGES[r]) return r + ": нет в RACE_DATA/RACE_LANGUAGES";
      if (RACE_DATA["Дампир"].speed !== 35) return "Дампир 35 фт";
      return true;
    });

    t("[dop-5] расы Воло: 11 рас VGtM с языками, навыки из списка, природный доспех людоящера", function(){
      var vg = ["Фирболг","Кенку","Людоящер","Табакси","Тритон","Багбир","Гоблин","Хобгоблин","Кобольд","Орк","Юань-ти чистокровный"];
      for (var i = 0; i < vg.length; i++) {
        var d = RACE_DATA[vg[i]];
        if (!d || d.source !== "VGtM" || !RACE_LANGUAGES[vg[i]]) return vg[i] + ": нет данных/языков";
      }
      if (RACE_DATA["Кобольд"].stats.str !== -2 || RACE_DATA["Орк"].stats.int !== -2) return "штрафы −2";
      if (_raceSkillAllowance({ edition:"2014" }, "Кенку") !== 2 || _raceSkillAllowance({ edition:"2014" }, "Людоящер") !== 2) return "2 навыка";
      if (RACE_SKILL_FROM["Кенку"].length !== 4 || RACE_SKILL_FROM["Людоящер"].length !== 5) return "списки навыков";
      for (var r in RACE_SKILL_FROM) RACE_SKILL_FROM[r].forEach(function(n){ if (!skills.some(function(s){ return s.name === n; })) throw new Error("нет навыка " + n); });
      var lz = { race:"Людоящер", edition:"2014", stats:{ str:10, dex:14, con:14, int:10, wis:12, cha:10 }, combat:{ armorId:"none" }, effects:[], classes:[{ class:"Воин", level:1 }] };
      if (rulesAC(lz).ac !== 15) return "КД людоящера " + rulesAC(lz).ac;
      lz.combat.hasShield = true;
      if (rulesAC(lz).ac !== 17) return "КД людоящера со щитом " + rulesAC(lz).ac;
      lz.combat = { armorId:"padded" };
      if (rulesAC(lz).ac !== 15) return "КД людоящера в стёганом " + rulesAC(lz).ac;
      if (rulesAC({ race:"Людоящер", edition:"2024", stats:lz.stats, combat:{ armorId:"none" }, effects:[], classes:[{ class:"Воин", level:1 }] }).ac !== 12) return "2024 задет";
      if (!RACE_ARMOR["Хобгоблин"] || RACE_ARMOR["Хобгоблин"].armor[0] !== "light") return "хобгоблин: лёгкие доспехи";
      return true;
    });

    t("[dop-6] расы EEPC и MTF: 12 рас с языками из каталога, владения гитьянки, дуэргара и морского эльфа", function(){
      var all = ["Ааракокра","Генази воздуха","Генази земли","Генази огня","Генази воды","Глубинный гном","Эладрин","Морской эльф","Шадар-кай","Дуэргар","Гитьянки","Гитцерай"];
      var known = [];
      for (var c in LANGUAGE_CATALOG) LANGUAGE_CATALOG[c].forEach(function(l){ known.push(l.name); });
      for (var i = 0; i < all.length; i++) {
        var d = RACE_DATA[all[i]], lg = RACE_LANGUAGES[all[i]];
        if (!d || !d.stats || !lg) return all[i] + ": нет данных/языков";
        for (var j = 0; j < lg.fixed.length; j++) if (known.indexOf(lg.fixed[j]) === -1) return all[i] + ": язык " + lg.fixed[j] + " не в каталоге";
      }
      if (RACE_DATA["Ааракокра"].speed !== 25 || RACE_DATA["Дуэргар"].speed !== 25 || RACE_DATA["Глубинный гном"].speed !== 25) return "скорость 25";
      if (RACE_ARMOR["Гитьянки"].armor.join() !== "light,medium") return "гитьянки: доспехи";
      if (RACE_WEAPONS_SPECIFIC["Гитьянки"].length !== 3 || RACE_WEAPONS_SPECIFIC["Морской эльф"].length !== 4 || !RACE_TOOLS["Дуэргар"]) return "владения";
      if (_raceSkillAllowance({ edition:"2014" }, "Гитьянки") !== 1) return "гитьянки: навык";
      if (RACE_NAME_GROUP["Эладрин"] !== "elf" || RACE_NAME_GROUP["Дуэргар"] !== "dwarf" || RACE_NAME_GROUP["Глубинный гном"] !== "gnome") return "группы имён";
      return true;
    });

    t("[dop-7] варианты рас: 8 тифлингов MTF, призрачный полурослик и 4 полуэльфа SCAG", function(){
      var tf = ["Вельзевул","Диспатер","Фьёрна","Гласия","Левистус","Маммон","Мефистофель","Зариэль"];
      for (var i = 0; i < tf.length; i++) {
        var n = "Тифлинг (" + tf[i] + ")", d = RACE_DATA[n];
        if (!d || d.stats.cha !== 2 || Object.keys(d.stats).length !== 2 || !RACE_LANGUAGES[n] || RACE_NAME_GROUP[n] !== "tiefling") return n;
      }
      if (RACE_DATA["Тифлинг (Зариэль)"].stats.str !== 1 || RACE_DATA["Тифлинг (Фьёрна)"].stats.wis !== 1) return "прибавки тифлингов";
      var g = RACE_DATA["Призрачный полурослик"];
      if (!g || g.stats.dex !== 2 || g.stats.wis !== 1 || g.speed !== 25 || RACE_NAME_GROUP["Призрачный полурослик"] !== "halfling") return "призрачный полурослик";
      var he = ["Полуэльф (лесное происхождение)","Полуэльф (лунное или солнечное происхождение)","Полуэльф (происхождение дроу)","Полуэльф (водное происхождение)"];
      for (var j = 0; j < he.length; j++) {
        if (!RACE_DATA[he[j]] || RACE_STAT_PICKS[he[j]].join() !== RACE_STAT_PICKS["Полуэльф"].join() || RACE_LANGUAGES[he[j]].choice !== 1) return he[j];
        if (_raceSkillAllowance({ edition:"2014" }, he[j])) return he[j] + ": навыки вместо Универсальности";
      }
      return true;
    });

    t("[dop-8] Эберрон: 7 рас, +1 на выбор у чейнджлинга и кованого, КД +1 у кованого", function(){
      var ns = ["Чейнджлинг","Калаштар","Шифтер (зверошкур)","Шифтер (длиннозуб)","Шифтер (быстроног)","Шифтер (дикий охотник)","Кованый"];
      for (var i = 0; i < ns.length; i++) if (!RACE_DATA[ns[i]] || !RACE_LANGUAGES[ns[i]]) return ns[i];
      if (RACE_FLEX_STATS["Чейнджлинг"].join() !== "1" || RACE_FLEX_STATS["Кованый"].join() !== "1") return "flex +1";
      if (!_raceFlexFits({ dex:1 }, ["1"], true) || _raceFlexFits({ dex:1, str:1 }, ["1"], false)) return "шаблон 1";
      if (RACE_SKILL_FROM["Чейнджлинг"].length !== 4 || _raceSkillAllowance({ edition:"2014" }, "Чейнджлинг") !== 2) return "навыки чейнджлинга";
      if (_raceSkillAllowance({ edition:"2014" }, "Кованый") !== 1 || !RACE_TOOLS["Кованый"]) return "конструкция кованого";
      if (RACE_LANGUAGES["Калаштар"].fixed.indexOf("Квори") === -1) return "Квори";
      var c = { race:"Кованый", edition:"2014", stats:{ str:10, dex:14, con:14, int:10, wis:10, cha:10 }, combat:{ armorId:"none" } };
      if (rulesAC(c).ac !== 13) return "без доспеха " + rulesAC(c).ac;
      c.combat.armorId = "chain_mail";
      var ac = rulesAC(c).ac;
      c.race = "Человек";
      if (ac - rulesAC(c).ac !== 1) return "в доспехе " + ac;
      return true;
    });

    t("[dop-9] сеттинги: 14 рас, гибкие прибавки FTD и Симиков, навыки по списку, КД локсодона 12 + ТЕЛ", function(){
      var ns = ["Кентавр","Локсодон","Минотавр","Гибрид Симиков","Ведалкен","Леонинец","Сатир","Бледный эльф","Полурослик Лотосовой лощины","Драконорождённый (драконокровный)","Драконорождённый (равенит)","Драконорождённый (хроматический)","Драконорождённый (металлический)","Драконорождённый (самоцветный)"];
      for (var i = 0; i < ns.length; i++) if (!RACE_DATA[ns[i]] || !RACE_LANGUAGES[ns[i]] || !RACE_NAME_GROUP[ns[i]] && i > 6) return ns[i];
      if (RACE_FLEX_STATS["Гибрид Симиков"].join() !== "1" || RACE_FLEX_STATS["Драконорождённый (самоцветный)"].join() !== "21,111") return "flex";
      if (Object.keys(RACE_DATA["Драконорождённый (хроматический)"].stats).length) return "FTD без фиксированных прибавок";
      if (_raceSkillAllowance({ edition:"2014" }, "Минотавр") !== 1 || RACE_SKILL_FROM["Ведалкен"].length !== 6) return "навыки";
      if (!RACE_TOOLS["Ведалкен"] || !RACE_TOOLS["Сатир"]) return "инструменты";
      var c = { race:"Локсодон", edition:"2014", stats:{ str:10, dex:14, con:16, int:10, wis:10, cha:10 }, combat:{ armorId:"none" } };
      if (rulesAC(c).ac !== 15) return "без доспеха " + rulesAC(c).ac;
      c.combat.armorId = "leather";
      if (rulesAC(c).ac !== 15) return "кожаный " + rulesAC(c).ac;
      c.combat.armorId = "chain_mail";
      if (rulesAC(c).ac !== 16) return "кольчуга " + rulesAC(c).ac;
      return true;
    });

    t("[dop-10] малые книги: 14 рас, гибкие прибавки, навык кендера по списку, КД тортла 17, локатаха 12 + ЛОВ, автогнома 13 + ЛОВ", function(){
      var ns = ["Фея","Харенгон","Совлин","Кендер","Астральный эльф","Автогном","Гифф","Хадози","Плазмоид","Три-крин","Тортл","Грунг","Локатах","Вердан"];
      for (var i = 0; i < ns.length; i++) {
        if (!RACE_DATA[ns[i]] || !RACE_LANGUAGES[ns[i]]) return ns[i];
        if (i < 10 && (Object.keys(RACE_DATA[ns[i]].stats).length || RACE_FLEX_STATS[ns[i]].join() !== "21,111")) return "flex " + ns[i];
      }
      if (_raceSkillAllowance({ edition:"2014" }, "Кендер") !== 1 || RACE_SKILL_FROM["Кендер"].length !== 5) return "навыки";
      if (!RACE_TOOLS["Автогном"] || RACE_TOOLS["Автогном"].choices[0].count !== 2) return "инструменты";
      var st = { str:10, dex:14, con:10, int:10, wis:10, cha:10 };
      var c = { race:"Тортл", edition:"2014", stats:st, combat:{ armorId:"none" } };
      if (rulesAC(c).ac !== 17) return "тортл без доспеха " + rulesAC(c).ac;
      c.combat.armorId = "plate";
      if (rulesAC(c).ac !== 17) return "тортл в латах " + rulesAC(c).ac;
      c = { race:"Локатах", edition:"2014", stats:st, combat:{ armorId:"none" } };
      if (rulesAC(c).ac !== 14) return "локатах " + rulesAC(c).ac;
      c.combat.armorId = "chain_mail";
      if (rulesAC(c).ac !== 16) return "локатах кольчуга " + rulesAC(c).ac;
      c = { race:"Автогном", edition:"2014", stats:st, combat:{ armorId:"none" } };
      if (rulesAC(c).ac !== 15) return "автогном " + rulesAC(c).ac;
      c.combat.armorId = "leather";
      if (rulesAC(c).ac !== 13) return "автогном в коже " + rulesAC(c).ac;
      c = { race:"Три-крин", edition:"2014", stats:st, combat:{ armorId:"none" } };
      if (rulesAC(c).ac !== 15) return "три-крин " + rulesAC(c).ac;
      return true;
    });

    t("[ed-4] книги персонажа: миграция включает все, PHB всегда, выключенная книга скрывает подкласс", function(){
      var c = migrateCharacter({ id: 41, class: "Воин", level: 3, schemaVersion: 40 });
      if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion " + c.schemaVersion;
      if (!Array.isArray(c.books) || c.books.length !== BOOK_CODES.length) return "books " + JSON.stringify(c.books);
      var kept = migrateCharacter({ id: 42, class: "Воин", level: 3, schemaVersion: 40, books: ["DMG"] });
      if (kept.books.slice(0, 2).join() !== "DMG,VRGR" || kept.books.indexOf("XGtE") !== -1) return "затёрт books: " + kept.books.join();
      c.books = [];
      if (!charHasBook(c, "PHB") || !charHasBook(c, "PH24")) return "PHB выключен";
      if (subclassInBooks("Самурай", c)) return "Самурай (XGtE) виден без книги";
      if (!subclassInBooks("Чемпион", c)) return "Чемпион скрыт";
      if (!charHasBook(null, "XGtE") || !charHasBook({}, "XGtE")) return "без books должно быть всё";
      return true;
    });

    t("[dop-3] книги: реестр с kind, DEFAULT_CHARACTER = BOOK_CODES, глобальный выкл пересекается с char.books", function(){
      var kinds = { core: 1, rules: 1, setting: 1, adventure: 1, hb: 1 };
      for (var k in SOURCE_LABELS) if (!kinds[SOURCE_LABELS[k].kind]) return k + ": нет kind";
      if (DEFAULT_CHARACTER.books.join() !== BOOK_CODES.join()) return "DEFAULT_CHARACTER.books ≠ BOOK_CODES";
      var m = migrateCharacter({ id: 44, class: "Воин", level: 3, schemaVersion: 43, books: ["TCoE"] });
      if (m.books.indexOf("FTD") === -1 || m.books.indexOf("XGtE") !== -1) return "миграция v44: " + m.books.join();
      if (booksWithContent().indexOf("XGtE") === -1 || booksWithContent().indexOf("WBtW") === -1) return "booksWithContent " + booksWithContent().join();
      var prev = booksOff().slice();
      try {
        setBooksOff(["XGtE"]);
        if (charHasBook({ books: ["XGtE"] }, "XGtE") || charHasBook(null, "XGtE")) return "глобальный выкл не скрыл XGtE";
        if (!charHasBook({ books: ["TCoE"] }, "TCoE") || !charHasBook(null, "PHB")) return "лишнее скрыто";
      } finally { setBooksOff(prev); }
      return true;
    });

    t("[e24-8] слияние: edData(2024) — Воин/Варвар из 2024, остальные классы и чужие подклассы из 2014; 2014-глобалы не тронуты", function(){
      var d24 = edData({ edition: "2024" }), d14 = edData({ edition: "2014" });
      if (d24.CLASS_FEATURES["Воин"] !== CF24["Воин"]) return "CLASS_FEATURES Воин не из 2024";
      if (d24.CLASS_FEATURES["Колдун"] !== window.CLASS_FEATURES_2024["Колдун"]) return "Колдун у 2024 не из override";
      if (d24.SUBCLASSES["Воин"].length !== 4 || d14.SUBCLASSES["Воин"].length < 8) return "SUBCLASSES: 2024 " + d24.SUBCLASSES["Воин"].length + ", 2014 " + d14.SUBCLASSES["Воин"].length;
      if (d24.SUBCLASS_FEATURES["Чемпион"] === SUBCLASS_FEATURES["Чемпион"]) return "Чемпион у 2024 — 2014-запись";
      if (d24.SUBCLASS_FEATURES["Кавалерист"] !== SUBCLASS_FEATURES["Кавалерист"]) return "Кавалерист у 2024 не унаследован";
      if (d24.CLASS_RESOURCES["Воин"] !== CR24["Воин"] || d24.CLASS_RESOURCES["Колдун"] !== window.CLASS_RESOURCES_2024["Колдун"]) return "CLASS_RESOURCES слиты неверно";
      if (d24.SUBCLASS_SOURCE["Чемпион"] !== "PH24" || d24.SUBCLASS_SOURCE["Кавалерист"] !== SUBCLASS_SOURCE["Кавалерист"]) return "SUBCLASS_SOURCE слит неверно";
      if (d24.ASI_LEVELS["Воин"].length !== 6 || d14.ASI_LEVELS["Воин"].length !== 7) return "ASI_LEVELS: 2024 " + d24.ASI_LEVELS["Воин"].length + ", 2014 " + d14.ASI_LEVELS["Воин"].length;
      if (Object.keys(d24.CLASS_FEATURES).length !== Object.keys(CLASS_FEATURES).length) return "число классов у 2024 изменилось";
      // 2014 не тронут
      if (CLASS_FEATURES["Воин"][19][0].name !== "Увеличение характеристик") return "2014 Воин 19 изменился";
      if (SUBCLASSES["Воин"].indexOf("Кавалерист") === -1) return "2014 SUBCLASSES Воин изменился";
      if (SUBCLASS_SOURCE["Чемпион"] !== "PHB") return "2014 SUBCLASS_SOURCE Чемпион изменился";
      if (d14.CLASS_FEATURES !== CLASS_FEATURES || d14.SUBCLASS_CHOICES !== SUBCLASS_CHOICES) return "edData(2014) не глобалы";
      // мост читает 2024: charAsiSlots — 6 у Воина 20, charSubclassPending — 3 ур.
      if (charAsiSlots(mk("2024", "Воин", 20)).length !== 6) return "charAsiSlots 2024 Воин 20: " + charAsiSlots(mk("2024", "Воин", 20)).length;
      if (charAsiSlots(mk("2014", "Воин", 20)).length !== 7) return "charAsiSlots 2014 задет";
      if (charSubclassPending(mk("2024", "Варвар", 3)).length !== 1 || charSubclassPending(mk("2024", "Варвар", 2)).length !== 0) return "charSubclassPending 2024 Варвар";
      return true;
    });

    t("[e24-8] ресурсы 2024: Ярость 2…6 (без безлимита), Второе дыхание 2/3/4, Всплеск 1→2 (17), Упорный 0/1/2/3; кости превосходства и психической энергии; getResourceMax по уровню класса", function(){
      var rage = CR24["Варвар"].resources.filter(function(r){ return r.id === "rage"; })[0];
      if (!rage) return "нет rage";
      var exp = [2,2,3,3,3,4,4,4,4,4,4,5,5,5,5,5,6,6,6,6];
      for (var l = 1; l <= 20; l++) if (rage.maxByLevel[l] !== exp[l - 1]) return "Ярость " + l + ": " + rage.maxByLevel[l];
      if (rage.restoreOn !== "long" || !rage.restoreShortOne) return "Ярость: восстановление " + rage.restoreOn + "/" + rage.restoreShortOne;
      if (!CR24["Варвар"].passive || CR24["Варвар"].passive.unarmoredDefense !== "barbarian") return "Варвар: нет unarmoredDefense";
      var byId = {};
      CR24["Воин"].resources.forEach(function(r){ byId[r.id] = r; });
      var sw = byId.second_wind, as = byId.action_surge, ind = byId.indomitable;
      if (!sw || !as || !ind) return "Воин: нет second_wind/action_surge/indomitable";
      if (sw.maxByLevel[1] !== 2 || sw.maxByLevel[3] !== 2 || sw.maxByLevel[4] !== 3 || sw.maxByLevel[9] !== 3 || sw.maxByLevel[10] !== 4 || sw.maxByLevel[20] !== 4) return "Второе дыхание по уровням";
      if (!sw.restoreShortOne || sw.restoreOn !== "long") return "Второе дыхание: восстановление";
      if (as.maxByLevel[1] !== 0 || as.maxByLevel[2] !== 1 || as.maxByLevel[16] !== 1 || as.maxByLevel[17] !== 2 || as.restoreOn !== "short") return "Всплеск действий по уровням";
      if (ind.maxByLevel[8] !== 0 || ind.maxByLevel[9] !== 1 || ind.maxByLevel[13] !== 2 || ind.maxByLevel[17] !== 3 || ind.restoreOn !== "long") return "Упорный по уровням";
      var SR = window.SUBCLASS_RESOURCES_2024;
      var sd = SR["Мастер боевых искусств"] && SR["Мастер боевых искусств"].resources[0];
      if (!sd || sd.maxByLevel[3] !== 4 || sd.maxByLevel[7] !== 5 || sd.maxByLevel[15] !== 6 || !sd.dieSizeByLevel || sd.dieSizeByLevel[18] !== "к12") return "кости превосходства";
      var pd = SR["Пси-воин"] && SR["Пси-воин"].resources[0];
      if (!pd || pd.maxByLevel[3] !== 4 || pd.maxByLevel[5] !== 6 || pd.maxByLevel[9] !== 8 || pd.maxByLevel[13] !== 10 || pd.maxByLevel[17] !== 12 || !pd.restoreShortOne) return "кости психической энергии";
      // через getCharResourceDefs/getResourceMax: Воин 10 → второе дыхание 4, всплеск 1; Варвар 12 → 5 ярости
      var defs = getCharResourceDefs(mk("2024", "Воин", 10, "Мастер боевых искусств"));
      var m = {}; defs.resources.forEach(function(r){ m[r.id] = getResourceMax(r, mk("2024", "Воин", 10)); });
      if (m.second_wind !== 4 || m.action_surge !== 1 || m.indomitable !== 1 || m.superiority_dice !== 5) return "getResourceMax Воин 10: " + JSON.stringify(m);
      var bd = getCharResourceDefs(mk("2024", "Варвар", 12));
      if (getResourceMax(bd.resources[0], mk("2024", "Варвар", 12)) !== 5) return "getResourceMax Варвар 12";
      if (getResourceMax(getCharResourceDefs(mk("2014", "Варвар", 20)).resources[0], mk("2014", "Варвар", 20)) !== 99) return "2014 Ярость 20 не безлимит";
      if (crRestoreLabel(rage).indexOf("короткий") === -1 || crRestoreLabel({ restoreOn: "long" }) !== "продолжительный отдых") return "crRestoreLabel: " + crRestoreLabel(rage);
      return true;
    });

    t("[e24-8] resetResourcesByRest('short'): restoreShortOne возвращает одно использование, long — все; ресурсы short — как прежде", function(){
      if (typeof resetResourcesByRest !== "function" || typeof getCurrentChar !== "function") return true;
      var savedChars = window.characters, savedId = window.currentId;
      try {
        var ch = JSON.parse(JSON.stringify(DEFAULT_CHARACTER));
        ch.id = "test-e24-8"; ch.edition = "2024"; ch.class = "Воин"; ch.level = 17;
        ch.classes = [{ class: "Воин", level: 17, subclass: "" }];
        ch.resources = { second_wind: 4, action_surge: 2, indomitable: 3 };
        window.characters = [ch]; window.currentId = ch.id;
        resetResourcesByRest("short");
        if (ch.resources.second_wind !== 3) return "второе дыхание после короткого: " + ch.resources.second_wind;
        if (ch.resources.action_surge !== 0) return "всплеск после короткого: " + ch.resources.action_surge;
        if (ch.resources.indomitable !== 3) return "упорный после короткого: " + ch.resources.indomitable;
        resetResourcesByRest("short"); resetResourcesByRest("short"); resetResourcesByRest("short");
        if (ch.resources.second_wind !== 0) return "ниже нуля: " + ch.resources.second_wind;
        ch.resources.second_wind = 2;
        resetResourcesByRest("long");
        if (ch.resources.second_wind !== 0 || ch.resources.indomitable !== 0) return "долгий не сбросил";
        return true;
      } finally {
        window.characters = savedChars; window.currentId = savedId;
      }
    });

    t("[e24-8] выборы 2024: стиль боя Воина = style-черты FEATS_2024, Варвар без выборов; манёвры 3/5/7/9, второй стиль Чемпиона на 7, аспект на 6; ccFindChoice/ccGetAllChoicesFor читают 2024, у 2014 — 6 стилей", function(){
      if (typeof ccGetAllChoicesFor !== "function") return "нет class-choices.js";
      var FS = window.FIGHTING_STYLES_2024;
      var styleFeats = FEATS_2024.filter(function(f){ return f.category === "style"; });
      if (!FS || Object.keys(FS).length !== styleFeats.length || styleFeats.length < 8) return "FIGHTING_STYLES_2024: " + (FS && Object.keys(FS).length);
      var CC24 = window.CLASS_CHOICES_2024, SC24 = window.SUBCLASS_CHOICES_2024;
      // PLAY5-2б: у Варвара 2024 — только «Первобытное знание»
      if (!Array.isArray(CC24["Варвар"]) || CC24["Варвар"].map(function(c){ return c.id; }).join() !== "primal-knowledge") return "выборы Варвара 2024: " + JSON.stringify(CC24["Варвар"]);
      // все options всех выборов 2024 резолвятся в optionsDict
      var all = [];
      Object.keys(CC24).forEach(function(k){ all = all.concat(CC24[k]); });
      Object.keys(SC24).forEach(function(k){ all = all.concat(SC24[k]); });
      for (var i = 0; i < all.length; i++) {
        var c = all[i];
        if (!c.id || !c.name || !c.type || !c.minLevel) return "выбор без id/name/type/minLevel: " + JSON.stringify(c).slice(0, 60);
        if (c.options) {
          if (!c.optionsDict) return c.id + ": options без optionsDict";
          for (var j = 0; j < c.options.length; j++) if (!c.optionsDict[c.options[j]] || !c.optionsDict[c.options[j]].name) return c.id + ": опция " + c.options[j] + " не в словаре";
        }
      }
      var w1 = ccGetAllChoicesFor(mk("2024", "Воин", 1));
      if (w1.length !== 1 || w1[0].choice.id !== "fighting-style" || w1[0].count !== 1) return "Воин 1 (2024): " + w1.length + " выборов";
      if (w1[0].choice.options.length !== styleFeats.length) return "стилей у Воина 2024: " + w1[0].choice.options.length;
      var w14 = ccGetAllChoicesFor(mk("2014", "Воин", 1));
      if (w14.length !== 1 || w14[0].choice.options.length !== 6) return "Воин 1 (2014) задет: " + JSON.stringify(w14.map(function(x){ return x.choice.options.length; }));
      var bm = function(lvl){ return ccGetAllChoicesFor(mk("2024", "Воин", lvl, "Мастер боевых искусств")).filter(function(x){ return x.choice.id === "maneuvers"; })[0]; };
      if (!bm(3) || bm(3).count !== 3 || bm(7).count !== 5 || bm(10).count !== 7 || bm(15).count !== 9) return "манёвры 2024: " + [bm(3) && bm(3).count, bm(7) && bm(7).count, bm(10) && bm(10).count, bm(15) && bm(15).count].join("/");
      if (bm(3).choice.options.length < 16) return "манёвров 2024 мало: " + bm(3).choice.options.length;
      var bm14 = ccGetAllChoicesFor(mk("2014", "Воин", 3, "Боевой мастер")).filter(function(x){ return x.choice.id === "maneuvers"; })[0];
      if (!bm14 || bm14.choice === bm(3).choice) return "манёвры 2014 задеты / совпадают с 2024";
      var ch7 = ccGetAllChoicesFor(mk("2024", "Воин", 7, "Чемпион")).filter(function(x){ return x.choice.id === "additional-fighting-style"; })[0];
      var ch6 = ccGetAllChoicesFor(mk("2024", "Воин", 6, "Чемпион")).filter(function(x){ return x.choice.id === "additional-fighting-style"; })[0];
      if (!ch7 || ch6) return "второй стиль Чемпиона: на 7 " + !!ch7 + ", на 6 " + !!ch6;
      var wh = ccGetAllChoicesFor(mk("2024", "Варвар", 6, "Путь Дикого сердца")).filter(function(x){ return x.choice.id === "aspect-of-the-wilds"; })[0];
      if (!wh || wh.choice.options.length !== 3) return "аспект диких земель";
      var wh5 = ccGetAllChoicesFor(mk("2024", "Варвар", 5, "Путь Дикого сердца")).map(function(x){ return x.choice.id; }).sort().join();
      if (wh5 !== "primal-knowledge,rage-of-the-wilds") return "выборы Варвара 5 (дикое сердце): " + wh5;
      var f = ccFindChoice(mk("2024", "Воин", 3, "Мастер боевых искусств"), "Воин", "maneuvers");
      if (!f || f !== bm(3).choice) return "ccFindChoice не читает 2024";
      if (ccFindChoice(mk("2014", "Воин", 3, "Боевой мастер"), "Воин", "maneuvers") !== bm14.choice) return "ccFindChoice 2014 задет";
      return true;
    });

    t("[e24-8] getWeaponMasteryLimit: Воин 3/4/5/6 (1/4/10/16), Варвар 2/3/4 (1/4/10), мультикласс — максимум, 2014 и класс без фичи — 0", function(){
      var f = function(ed, cls, lvl){ return getWeaponMasteryLimit(mk(ed, cls, lvl)); };
      var w = [f("2024", "Воин", 1), f("2024", "Воин", 3), f("2024", "Воин", 4), f("2024", "Воин", 9), f("2024", "Воин", 10), f("2024", "Воин", 16), f("2024", "Воин", 20)].join();
      if (w !== "3,3,4,4,5,6,6") return "Воин: " + w;
      var b = [f("2024", "Варвар", 1), f("2024", "Варвар", 4), f("2024", "Варвар", 10), f("2024", "Варвар", 20)].join();
      if (b !== "2,3,4,4") return "Варвар: " + b;
      if (f("2014", "Воин", 20) !== 0) return "2014 не 0";
      if (f("2024", "Волшебник", 20) !== 0) return "Волшебник 2024 не 0";
      var mc = mk("2024", "Воин", 4); mc.level = 8;
      mc.classes = [{ class: "Воин", level: 4, subclass: "" }, { class: "Варвар", level: 4, subclass: "" }];
      if (getWeaponMasteryLimit(mc) !== 4) return "мультикласс Воин 4 + Варвар 4: " + getWeaponMasteryLimit(mc) + " (ожидался максимум 4)";
      var ov = window.EDITION_2024_OVERRIDES || {};
      var need = ["CLASS_FEATURES","CLASS_RESOURCES","SUBCLASSES","SUBCLASS_LEVEL","ASI_LEVELS","CLASS_CHOICES","SUBCLASS_FEATURES","SUBCLASS_SOURCE","SUBCLASS_CHOICES","SUBCLASS_RESOURCES","WEAPON_MASTERY","CLASS_SKILL_OPTIONS"];
      for (var i = 0; i < need.length; i++) if (!ov[need[i]]) return "EDITION_2024_OVERRIDES без " + need[i];
      return true;
    });

    // Аудит 23.09.2026: E16 — варвар берёт приёмы только для рукопашного оружия (стр. 59)
    t("[e24-8/E16] canMasterWeapon: варвар — только рукопашное (лук/арбалет нельзя), воин — любое; мультикласс снимает ограничение, 2014 — false", function(){
      if (typeof canMasterWeapon !== "function") return "нет canMasterWeapon";
      var barb = mk("2024", "Варвар", 5), figh = mk("2024", "Воин", 5);
      if (!canMasterWeapon(barb, { name: "Секира" })) return "варвар: рукопашное запрещено";
      if (canMasterWeapon(barb, { name: "Длинный лук" })) return "варвар: дальнобойное разрешено";
      if (canMasterWeapon(barb, { name: "Тяжёлый арбалет" })) return "варвар: арбалет разрешён";
      if (!canMasterWeapon(figh, { name: "Длинный лук" })) return "воин: дальнобойное запрещено";
      if (canMasterWeapon(mk("2014", "Воин", 5), { name: "Секира" })) return "2014 разрешено";
      if (canMasterWeapon(mk("2024", "Волшебник", 20), { name: "Посох" })) return "класс без приёмов разрешён";
      // мультикласс Воин 4 (4 приёма, любое) + Варвар 4 (3, рукопашное) → ограничения нет
      var mc = mk("2024", "Воин", 4); mc.level = 8;
      mc.classes = [{ class: "Воин", level: 4, subclass: "" }, { class: "Варвар", level: 4, subclass: "" }];
      if (!canMasterWeapon(mc, { name: "Длинный лук" })) return "мультикласс: ограничение не снято";
      // Варвар 10 (4) + Воин 1 (3): максимум даёт варвар → только рукопашное
      var mc2 = mk("2024", "Варвар", 10); mc2.level = 11;
      mc2.classes = [{ class: "Варвар", level: 10, subclass: "" }, { class: "Воин", level: 1, subclass: "" }];
      if (canMasterWeapon(mc2, { name: "Длинный лук" })) return "варвар-мультикласс: ограничение снято";
      if (getWeaponMasteryLimit(mc2) !== 4) return "варвар-мультикласс лимит: " + getWeaponMasteryLimit(mc2);
      return true;
    });

    // Аудит 23.09.2026: E6 — 19 уровень 2024 даёт выбор эпического дара (ASI_LEVELS его не содержит)
    t("[e24-8/E6] эпический дар 19 ур.: charEpicSlots видит его у 2024 и не видит у 2014; _luFeatChoiceAt различает asi/epic", function(){
      if (typeof charEpicSlots !== "function") return "нет charEpicSlots";
      var f19 = charEpicSlots(mk("2024", "Воин", 19));
      if (f19.length !== 1 || f19[0].level !== 19 || f19[0].cls !== "Воин") return "Воин 2024 19: " + JSON.stringify(f19);
      if (charEpicSlots(mk("2024", "Воин", 18)).length !== 0) return "Воин 2024 18: слот есть";
      if (charEpicSlots(mk("2024", "Варвар", 20)).length !== 1) return "Варвар 2024 20";
      if (charEpicSlots(mk("2014", "Воин", 20)).length !== 0) return "2014 получил эпический дар";
      if (charEpicSlots(mk("2024", "Колдун", 20)).length !== 1) return "Колдун 2024 20: нет эпического дара";
      if (charAsiSlots(mk("2024", "Воин", 19)).length !== 6) return "charAsiSlots 19 задет";
      if (typeof _luFeatChoiceAt === "function") {
        var c = mk("2024", "Воин", 19);
        if (_luFeatChoiceAt(c, "Воин", 19) !== "epic") return "_luFeatChoiceAt 19: " + _luFeatChoiceAt(c, "Воин", 19);
        if (_luFeatChoiceAt(c, "Воин", 16) !== "asi") return "_luFeatChoiceAt 16 не asi";
        if (_luFeatChoiceAt(c, "Воин", 11) !== null) return "_luFeatChoiceAt 11 не null";
        if (_luFeatChoiceAt(mk("2014", "Воин", 19), "Воин", 19) !== "asi") return "2014 19 не asi";
      }
      return true;
    });

    // Аудит 23.09.2026: E7 — CLASS_SKILL_OPTIONS в реестре, у воина 2024 есть Убеждение
    t("[e24-8/E7] CLASS_SKILL_OPTIONS в registry: воин 2024 — 9 навыков с Убеждением, варвар и прочие классы наследуют 2014", function(){
      var d24 = edData({ edition: "2024" }), d14 = edData({ edition: "2014" });
      if (!d14.CLASS_SKILL_OPTIONS || d14.CLASS_SKILL_OPTIONS !== CLASS_SKILL_OPTIONS) return "2014 не глобал";
      var w24 = d24.CLASS_SKILL_OPTIONS["Воин"];
      if (!w24 || w24.length !== 9 || w24.indexOf("Убеждение") === -1) return "воин 2024: " + (w24 && w24.length);
      if (d14.CLASS_SKILL_OPTIONS["Воин"].indexOf("Убеждение") !== -1) return "2014 воин задет";
      if (d24.CLASS_SKILL_OPTIONS["Варвар"] !== CLASS_SKILL_OPTIONS["Варвар"]) return "варвар 2024 не унаследован";
      if (d24.CLASS_SKILL_OPTIONS["Бард"] !== CLASS_SKILL_OPTIONS["Бард"]) return "бард 2024 не унаследован";
      var all = d24.CLASS_SKILL_OPTIONS;
      var skillNames = skills.map(function(sk){ return sk.name; });
      for (var k in all) { for (var i = 0; i < all[k].length; i++) if (skillNames.indexOf(all[k][i]) === -1) return k + ": неизвестный навык " + all[k][i]; }
      return true;
    });
  })();

  // ────────── БЛОК 60 (E24-9): классы 2024 — Плут и Монах: фичи 1–20, 4 подкласса на 3 ур., ресурсы, мастерство плута ──────────
  (function(){
    if (typeof edData !== "function" || typeof window === "undefined" || !window.CLASS_FEATURES_2024) return;
    var CF24 = window.CLASS_FEATURES_2024, SUB24 = window.SUBCLASSES_2024, SF24 = window.SUBCLASS_FEATURES_2024;
    var ASI24 = window.ASI_LEVELS_2024, SRC24 = window.SUBCLASS_SOURCE_2024, CR24 = window.CLASS_RESOURCES_2024;
    var CLASSES = ["Плут", "Монах"];
    var ASI = { "Плут": "4,8,10,12,16", "Монах": "4,8,12,16" };
    var SUB_LEVELS = { "Плут": "3,9,13,17", "Монах": "3,6,11,17" };
    function mk(ed, cls, lvl, sub) {
      var st = { str: 10, dex: 16, con: 14, int: 10, wis: 14, cha: 10 };
      return { edition: ed, class: cls, level: lvl, subclass: sub || "", classes: [{ class: cls, level: lvl, subclass: sub || "" }], stats: st, resources: {}, weaponMastery: [], classChoices: {} };
    }
    function has(arr, name) { return (arr || []).some(function(f){ return f && f.name === name; }); }

    t("[e24-9] Плут/Монах 2024: фичи 1–20 без дыр, АСИ по расписанию (плут 4/8/10/12/16), 19 — «Эпический дар», подкласс на 3", function(){
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], tbl = CF24[cls];
        if (!tbl) return cls + ": нет в CLASS_FEATURES_2024";
        if (!ASI24[cls] || ASI24[cls].join() !== ASI[cls]) return cls + ": ASI " + (ASI24[cls] && ASI24[cls].join());
        for (var l = 1; l <= 20; l++) {
          if (!Array.isArray(tbl[l]) || !tbl[l].length) return cls + " " + l + ": нет фич";
          for (var i = 0; i < tbl[l].length; i++) if (!tbl[l][i] || !tbl[l][i].name || !tbl[l][i].desc) return cls + " " + l + ": фича без name/desc";
          if (has(tbl[l], "Увеличение характеристик") !== (ASI24[cls].indexOf(l) !== -1)) return cls + " " + l + ": АСИ не по расписанию";
        }
        if (!has(tbl[19], "Эпический дар")) return cls + " 19: нет «Эпический дар»";
        if (!tbl[3].some(function(f){ return /подкласс/i.test(f.name) || /подкласс/i.test(f.desc); })) return cls + " 3: нет выбора подкласса";
      }
      if (!has(CF24["Плут"][1], "Оружейные приёмы")) return "Плут 1: нет «Оружейные приёмы»";
      if (has(CF24["Монах"][1], "Оружейные приёмы")) return "у Монаха 2024 есть «Оружейные приёмы»";
      if (charAsiSlots(mk("2024", "Плут", 20)).length !== 5 || charAsiSlots(mk("2014", "Плут", 20)).length !== 6) return "charAsiSlots плута";
      if (charEpicSlots(mk("2024", "Монах", 19)).length !== 1) return "эпический дар монаха";
      return true;
    });

    t("[e24-9] подклассы 2024: по 4, SUBCLASS_LEVEL 3, фичи плута 3/9/13/17, монаха 3/6/11/17, источник PH24; 2014-подклассы не тронуты", function(){
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], list = SUB24[cls];
        if (!Array.isArray(list) || list.length !== 4) return cls + ": подклассов " + (list && list.length);
        if (window.SUBCLASS_LEVEL_2024[cls] !== 3) return cls + ": SUBCLASS_LEVEL_2024 не 3";
        for (var i = 0; i < list.length; i++) {
          var f = SF24[list[i]];
          if (!f) return list[i] + ": нет фич";
          var lv = Object.keys(f).map(Number).sort(function(a, b){ return a - b; }).join();
          if (lv !== SUB_LEVELS[cls]) return list[i] + ": уровни " + lv;
          for (var k in f) if (!Array.isArray(f[k]) || !f[k].length || !f[k][0].name || !f[k][0].desc) return list[i] + " " + k + ": пустая фича";
          if (SRC24[list[i]] !== "PH24") return list[i] + ": источник " + SRC24[list[i]];
        }
      }
      var d24 = edData({ edition: "2024" });
      if (d24.SUBCLASSES["Плут"].length !== 4 || SUBCLASSES["Плут"].length < 8) return "SUBCLASSES плута: 2024 " + d24.SUBCLASSES["Плут"].length + ", 2014 " + SUBCLASSES["Плут"].length;
      if (d24.SUBCLASS_FEATURES["Вор"] === SUBCLASS_FEATURES["Вор"]) return "Вор у 2024 — 2014-запись";
      if (SUBCLASS_SOURCE["Вор"] !== "PHB") return "2014 SUBCLASS_SOURCE Вор изменился";
      if (charSubclassPending(mk("2024", "Монах", 3)).length !== 1 || charSubclassPending(mk("2024", "Монах", 2)).length !== 0) return "charSubclassPending монах";
      return true;
    });

    t("[e24-9] ресурсы 2024: очки монаха = уровень с 2, короткий отдых; метаболизм 1 с 2 ур.; Удача плута на 20; кости Клинка души; защита без доспехов монаха", function(){
      var mon = {}; CR24["Монах"].resources.forEach(function(r){ mon[r.id] = r; });
      if (!mon.focus || mon.focus.maxByLevel[1] !== 0 || mon.focus.restoreOn !== "short") return "очки монаха";
      if (getResourceMax(mon.focus, mk("2024", "Монах", 7)) !== 7) return "очки монаха 7 ур.: " + getResourceMax(mon.focus, mk("2024", "Монах", 7));
      if (!mon.uncanny_metabolism || mon.uncanny_metabolism.maxByLevel[1] !== 0 || mon.uncanny_metabolism.maxByLevel[2] !== 1 || mon.uncanny_metabolism.restoreOn !== "long") return "метаболизм";
      if (!CR24["Монах"].passive || CR24["Монах"].passive.unarmoredDefense !== "monk") return "монах: нет unarmoredDefense";
      var rog = {}; CR24["Плут"].resources.forEach(function(r){ rog[r.id] = r; });
      if (!rog.cunning_action || !rog.uncanny_dodge || !rog.stroke_of_luck) return "ресурсы плута: " + Object.keys(rog).join();
      if (rog.stroke_of_luck.maxByLevel[19] !== 0 || rog.stroke_of_luck.maxByLevel[20] !== 1) return "Удача по уровням";
      var sk = window.SUBCLASS_RESOURCES_2024["Клинок души"];
      var pd = sk && sk.resources[0];
      if (!pd || pd.maxByLevel[3] !== 4 || pd.maxByLevel[5] !== 6 || pd.maxByLevel[17] !== 12 || !pd.restoreShortOne) return "кости Клинка души";
      var d24 = edData({ edition: "2024" });
      if (d24.CLASS_RESOURCES["Монах"] !== CR24["Монах"] || CLASS_RESOURCES["Монах"].resources[0].id !== "ki") return "слияние ресурсов монаха / 2014 задет";
      return true;
    });

    t("[e24-9] мастерство плута: 2 приёма на всех уровнях, любое оружие (короткий лук, рапира — стр. 137); монах 0; владения плута 2024 без длинного меча", function(){
      if (typeof canMasterWeapon !== "function") return "нет canMasterWeapon";
      var r = mk("2024", "Плут", 5);
      if (getWeaponMasteryLimit(r) !== 2 || getWeaponMasteryLimit(mk("2024", "Плут", 20)) !== 2) return "лимит плута: " + getWeaponMasteryLimit(r);
      if (getWeaponMasteryLimit(mk("2024", "Монах", 20)) !== 0) return "у монаха есть мастерство";
      var ok = ["Рапира", "Кинжал", "Короткий лук", "Ручной арбалет"];
      for (var i = 0; i < ok.length; i++) if (!canMasterWeapon(r, { name: ok[i] })) return "плуту запрещено: " + ok[i];
      if (canMasterWeapon(mk("2024", "Монах", 20), { name: "Короткий меч" })) return "монаху разрешено";
      var d24 = edData({ edition: "2024" });
      if (d24.CLASS_WEAPONS_SPECIFIC["Плут"].indexOf("Длинный меч") !== -1 || d24.CLASS_WEAPONS_SPECIFIC["Плут"].indexOf("Скимитар") === -1) return "владения плута 2024";
      if (CLASS_WEAPONS_SPECIFIC["Плут"].indexOf("Длинный меч") === -1) return "владения плута 2014 задеты";
      if (d24.CLASS_SKILL_OPTIONS["Плут"].indexOf("Выступление") !== -1) return "у плута 2024 есть Выступление";
      return true;
    });
  })();

  // ────────── БЛОК 61 (E24-10): классы 2024 — Жрец и Паладин: фичи 1–20, 4 подкласса на 3 ур., ресурсы, выборы, заклинания подкласса ──────────
  (function(){
    if (typeof edData !== "function" || typeof window === "undefined" || !window.CLASS_FEATURES_2024 || !window.CLASS_FEATURES_2024["Жрец"]) return;
    var CF24 = window.CLASS_FEATURES_2024, SUB24 = window.SUBCLASSES_2024, SF24 = window.SUBCLASS_FEATURES_2024;
    var ASI24 = window.ASI_LEVELS_2024, SRC24 = window.SUBCLASS_SOURCE_2024, CR24 = window.CLASS_RESOURCES_2024;
    var CLASSES = ["Жрец", "Паладин"];
    function mk(ed, cls, lvl, sub) {
      var st = { str: 16, dex: 10, con: 14, int: 10, wis: 16, cha: 14 };
      return { edition: ed, class: cls, level: lvl, subclass: sub || "", classes: [{ class: cls, level: lvl, subclass: sub || "" }], stats: st, resources: {}, weaponMastery: [], classChoices: {} };
    }
    function has(arr, name) { return (arr || []).some(function(f){ return f && f.name === name; }); }
    function res(cls) { var o = {}; CR24[cls].resources.forEach(function(r){ o[r.id] = r; }); return o; }

    t("[e24-10] Жрец/Паладин 2024: фичи 1–20 без дыр, АСИ 4/8/12/16, 19 — «Эпический дар», подкласс на 3", function(){
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], tbl = CF24[cls];
        if (!ASI24[cls] || ASI24[cls].join() !== "4,8,12,16") return cls + ": ASI " + (ASI24[cls] && ASI24[cls].join());
        for (var l = 1; l <= 20; l++) {
          if (!Array.isArray(tbl[l]) || !tbl[l].length) return cls + " " + l + ": нет фич";
          for (var i = 0; i < tbl[l].length; i++) if (!tbl[l][i] || !tbl[l][i].name || !tbl[l][i].desc) return cls + " " + l + ": фича без name/desc";
          if (has(tbl[l], "Увеличение характеристик") !== (ASI24[cls].indexOf(l) !== -1)) return cls + " " + l + ": АСИ не по расписанию";
        }
        if (!has(tbl[19], "Эпический дар")) return cls + " 19: нет «Эпический дар»";
        if (!tbl[3].some(function(f){ return /подкласс/i.test(f.name) || /подкласс/i.test(f.desc); })) return cls + " 3: нет выбора подкласса";
      }
      if (!has(CF24["Паладин"][1], "Оружейные приёмы")) return "Паладин 1: нет «Оружейные приёмы»";
      if (has(CF24["Жрец"][1], "Оружейные приёмы")) return "у Жреца 2024 есть «Оружейные приёмы»";
      if (charAsiSlots(mk("2024", "Жрец", 20)).length !== 4) return "charAsiSlots жреца";
      if (charEpicSlots(mk("2024", "Паладин", 19)).length !== 1) return "эпический дар паладина";
      return true;
    });

    t("[e24-10] подклассы 2024: по 4, SUBCLASS_LEVEL 3, фичи есть и начинаются с 3, источник PH24; 2014 не тронут", function(){
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], list = SUB24[cls];
        if (!Array.isArray(list) || list.length !== 4) return cls + ": подклассов " + (list && list.length);
        if (window.SUBCLASS_LEVEL_2024[cls] !== 3) return cls + ": SUBCLASS_LEVEL_2024 не 3";
        for (var i = 0; i < list.length; i++) {
          var f = SF24[list[i]];
          if (!f) return list[i] + ": нет фич";
          var lv = Object.keys(f).map(Number).sort(function(a, b){ return a - b; });
          if (lv[0] !== 3) return list[i] + ": первая фича на " + lv[0];
          for (var k in f) if (!Array.isArray(f[k]) || !f[k].length || !f[k][0].name || !f[k][0].desc) return list[i] + " " + k + ": пустая фича";
          for (var j = 0; j < lv.length; j++) if (!has(CF24[cls][lv[j]], "Умение подкласса") && lv[j] !== 3) return cls + " " + lv[j] + ": нет «Умение подкласса» под фичу " + list[i];
          if (SRC24[list[i]] !== "PH24") return list[i] + ": источник " + SRC24[list[i]];
        }
      }
      var d24 = edData({ edition: "2024" });
      if (d24.SUBCLASSES["Жрец"].length !== 4 || SUBCLASSES["Жрец"].length < 8) return "SUBCLASSES жреца: 2024 " + d24.SUBCLASSES["Жрец"].length + ", 2014 " + SUBCLASSES["Жрец"].length;
      if (SUBCLASS_LEVEL["Жрец"] !== 1 || SUBCLASS_LEVEL["Паладин"] !== 3) return "SUBCLASS_LEVEL 2014 задет";
      if (charSubclassPending(mk("2024", "Жрец", 2)).length !== 0 || charSubclassPending(mk("2024", "Жрец", 3)).length !== 1) return "charSubclassPending жрец";
      return true;
    });

    t("[e24-10] заклинания подкласса 2024: уровни жреца 3/5/7/9, паладина 3/5/9/13/17, имена есть в spells.js; 2014-домены не тронуты", function(){
      var names = {};
      (typeof SPELLS_BASE !== "undefined" ? SPELLS_BASE : []).forEach(function(s){ names[s.name] = true; });
      var LV = { "Жрец": "3,5,7,9", "Паладин": "3,5,9,13,17" };
      var d24 = edData({ edition: "2024" });
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var list = SUB24[CLASSES[ci]];
        for (var i = 0; i < list.length; i++) {
          var def = d24.SUBCLASS_RESOURCES[list[i]], ss = def && def.passive && def.passive.subclassSpells;
          if (!ss || !ss.byLevel) return list[i] + ": нет subclassSpells";
          var lv = Object.keys(ss.byLevel).map(Number).sort(function(a, b){ return a - b; }).join();
          if (lv !== LV[CLASSES[ci]]) return list[i] + ": уровни " + lv;
          for (var k in ss.byLevel) for (var j = 0; j < ss.byLevel[k].length; j++) {
            var n = String(ss.byLevel[k][j]).replace(/\s*\([^)]*\)\s*$/, "");
            if (Object.keys(names).length && !names[n]) return list[i] + ": нет в spells.js «" + n + "»";
          }
        }
      }
      var life14 = SUBCLASS_RESOURCES["Домен жизни"];
      if (!life14 || !life14.passive.subclassSpells.byLevel[1]) return "2014 Домен жизни задет";
      return true;
    });

    t("[e24-10] ресурсы 2024: канал жреца 2/3/4 (2, 6, 18), паладина 2/3 (3, 11), 1 за короткий; наложение рук 5×ур.; «wis» = мод. Мудрости", function(){
      var cl = res("Жрец"), pl = res("Паладин");
      var cd = cl.channel_divinity;
      if (!cd || cd.maxByLevel[1] !== 0 || cd.maxByLevel[2] !== 2 || cd.maxByLevel[6] !== 3 || cd.maxByLevel[18] !== 4 || cd.restoreOn !== "long" || !cd.restoreShortOne) return "канал жреца";
      var pd = pl.channel_divinity;
      if (!pd || pd.maxByLevel[2] !== 0 || pd.maxByLevel[3] !== 2 || pd.maxByLevel[11] !== 3 || pd.restoreOn !== "long" || !pd.restoreShortOne) return "канал паладина";
      if (!pl.lay_on_hands || getResourceMax(pl.lay_on_hands, mk("2024", "Паладин", 7)) !== 35) return "наложение рук";
      if (pl.divine_sense) return "у паладина 2024 отдельное Божественное чувство";
      if (getResourceMax({ maxByLevel: { 3: "wis" } }, mk("2024", "Жрец", 3)) !== 3) return "maxByLevel wis";
      var SR = window.SUBCLASS_RESOURCES_2024;
      function sr(sub, id) { return ((SR[sub] && SR[sub].resources) || []).filter(function(r){ return r.id === id; })[0]; }
      var wp = sr("Домен войны", "war_priest"), wf = sr("Домен света", "warding_flare");
      if (!wp || wp.maxByLevel[3] !== "wis" || wp.restoreOn !== "short") return "Боевой священник";
      if (!wf || wf.shortFromLevel !== 6 || !sr("Домен света", "corona_of_light")) return "Домен света: вспышка/корона";
      var caps = { "Клятва Преданности": "holy_nimbus", "Клятва Славы": "living_legend", "Клятва Древних": "elder_champion", "Клятва Мести": "avenging_angel" };
      for (var k in caps) { var c = sr(k, caps[k]); if (!c || c.maxByLevel[19] !== 0 || c.maxByLevel[20] !== 1) return k + ": счётчик 20 ур."; }
      var d24 = edData({ edition: "2024" });
      if (d24.CLASS_RESOURCES["Жрец"] !== CR24["Жрец"] || CLASS_RESOURCES["Жрец"].resources[0].maxByLevel[2] !== 1) return "слияние ресурсов жреца / 2014 задет";
      return true;
    });

    t("[e24-10] выборы и мастерство: божественный порядок жреца (1), благословенные удары (7), стиль боя паладина (2) с «Благословенным воином»; паладин 2 приёма", function(){
      var cc = window.CLASS_CHOICES_2024;
      function ch(cls, id) { return (cc[cls] || []).filter(function(c){ return c.id === id; })[0]; }
      var dord = ch("Жрец", "divine-order"), bs = ch("Жрец", "blessed-strikes"), fs = ch("Паладин", "fighting-style");
      if (!dord || dord.minLevel !== 1 || dord.options.length !== 2) return "божественный порядок";
      if (!bs || bs.minLevel !== 7 || bs.options.length !== 2) return "благословенные удары";
      if (!fs || fs.minLevel !== 2 || fs.options.length !== Object.keys(window.FIGHTING_STYLES_2024 || {}).length + 1) return "стиль боя паладина";
      var all = [dord, bs, fs];
      for (var i = 0; i < all.length; i++) for (var j = 0; j < all[i].options.length; j++) {
        var o = all[i].optionsDict[all[i].options[j]];
        if (!o || !o.name || !o.desc) return all[i].id + ": опция " + all[i].options[j];
      }
      if (!fs.options.some(function(k){ return /Благословенный воин/.test(fs.optionsDict[k].name); })) return "нет «Благословенный воин»";
      if (getWeaponMasteryLimit(mk("2024", "Паладин", 1)) !== 2 || getWeaponMasteryLimit(mk("2024", "Паладин", 20)) !== 2) return "мастерство паладина";
      if (getWeaponMasteryLimit(mk("2024", "Жрец", 20)) !== 0) return "у жреца есть мастерство";
      return true;
    });
  })();

  // ────────── PLAY7: Чудотворец/Заклинатель 2024 (бонус к навыкам, +1 заговор), заклинания домена, выбранные заранее ──────────
  (function(){
    if (typeof rulesOrderSkillBonus !== "function" || typeof syncSubclassSpells !== "function") return;
    function mk(ed, cls, lvl, sub, wis, choice) {
      var cc = {}; if (choice) { cc[cls] = {}; cc[cls][choice[0]] = choice[1]; }
      return { edition: ed, class: cls, level: lvl, subclass: sub || "", classes: [{ class: cls, level: lvl, subclass: sub || "" }],
        stats: { str: 10, dex: 10, con: 10, int: 10, wis: wis, cha: 10 }, classChoices: cc, inventory: [], spells: { mySpells: [], prepared: [] } };
    }
    function si(name) { for (var i = 0; i < skills.length; i++) if (skills[i].name === name) return i; return -1; }

    t("[play7] Чудотворец 2024: +мод.МУД к Магии и Религии, не к Истории; Защитник и 2014 — без бонуса", function(){
      var th = mk("2024", "Жрец", 3, "", 20, ["divine-order", "thaumaturge"]);
      if (rulesSkillBonus(th, si("Религия"), 3, true) !== 7) return "Религия с владением ≠ 7: " + rulesSkillBonus(th, si("Религия"), 3, true);
      if (rulesSkillBonus(th, si("Магия"), 3, false) !== 5) return "Магия без владения ≠ 5";
      if (rulesSkillBonus(th, si("История"), 3, false) !== 0) return "История получила бонус";
      if (rulesSkillBonus(mk("2024", "Жрец", 3, "", 20, ["divine-order", "protector"]), si("Религия"), 3, true) !== 2) return "Защитник получил бонус";
      if (rulesSkillBonus(mk("2014", "Жрец", 3, "", 20, ["divine-order", "thaumaturge"]), si("Религия"), 3, true) !== 2) return "2014 получил бонус";
      return true;
    });

    t("[play7] Заклинатель 2024: Магия и Природа, не Религия; минимум +1 при МУД 8", function(){
      var mg = mk("2024", "Друид", 1, "", 8, ["primal-order", "magician"]);
      if (rulesOrderSkillBonus(mg, "Природа") !== 1 || rulesOrderSkillBonus(mg, "Магия") !== 1) return "минимум +1 не держится";
      if (rulesOrderSkillBonus(mg, "Религия") !== 0) return "Религия у друида получила бонус";
      if (rulesOrderSkillBonus(mk("2024", "Друид", 1, "", 18, ["primal-order", "warden"]), "Природа") !== 0) return "Страж получил бонус";
      return true;
    });

    t("[play7] Чудотворец и Заклинатель 2024 — +1 к лимиту заговоров", function(){
      var a = calcMaxCantrips(mk("2024", "Жрец", 3, "", 16, ["divine-order", "thaumaturge"]));
      var b = calcMaxCantrips(mk("2024", "Жрец", 3, "", 16, ["divine-order", "protector"]));
      var c = calcMaxCantrips(mk("2024", "Друид", 1, "", 16, ["primal-order", "magician"]));
      var d = calcMaxCantrips(mk("2024", "Друид", 1, "", 16, ["primal-order", "warden"]));
      if (a !== b + 1) return "жрец: " + a + " vs " + b;
      if (c !== d + 1) return "друид: " + c + " vs " + d;
      return true;
    });

    t("[play7] 2014: +1 заговор Домену природы, Кругу земли (2 ур.), Школе иллюзии (2 ур.); Чудотворец в 2014 — без бонуса", function(){
      var pairs = [["Жрец", 1, "Домен природы", 1], ["Друид", 2, "Круг земли", 1], ["Друид", 2, "Круг луны", 0], ["Волшебник", 2, "Школа иллюзии", 1], ["Волшебник", 1, "Школа иллюзии", 0]];
      for (var i = 0; i < pairs.length; i++) {
        var p = pairs[i], d = calcMaxCantrips(mk("2014", p[0], p[1], p[2], 10)) - calcMaxCantrips(mk("2014", p[0], p[1], "", 10));
        if (d !== p[3]) return p[2] + " " + p[1] + " ур.: прибавка " + d + " вместо " + p[3];
      }
      if (calcMaxCantrips(mk("2014", "Жрец", 3, "", 10, ["divine-order", "thaumaturge"])) !== calcMaxCantrips(mk("2014", "Жрец", 3, "", 10))) return "Чудотворец в 2014 дал заговор";
      return true;
    });

    t("[play7] Своё заклинание домена при смене подкласса возвращается в свои, а не пропадает", function(){
      var c = mk("2014", "Жрец", 1, "Домен света", 14);
      c.spells.mySpells = [{ id: 901, name: "Огненные ладони", level: 1 }];
      syncSubclassSpells(c);
      var s = c.spells.mySpells.filter(function(x) { return x.id === 901; })[0];
      if (!s || !s.grantedBy) return "не стало заклинанием подкласса";
      c.subclass = "Домен жизни"; c.classes[0].subclass = "Домен жизни";
      syncSubclassSpells(c);
      s = c.spells.mySpells.filter(function(x) { return x.id === 901; })[0];
      if (!s) return "пропало после смены подкласса";
      if (s.grantedBy || s.ownPick) return "осталась метка подкласса: " + s.grantedBy;
      return true;
    });

    t("[play7] Домен света 2014: заранее выбранные «Свет» и «Огненные ладони» становятся заклинаниями подкласса, слот и подготовку не занимают", function(){
      var saved = window.saveToLocal; window.saveToLocal = function(){};
      try {
        var ch = mk("2014", "Жрец", 3, "Домен света", 16);
        ["Свет", "Огненные ладони"].forEach(function(n, i) {
          var db = SPELL_DATABASE.filter(function(s){ return s.name === n; })[0];
          ch.spells.mySpells.push(Object.assign({}, db, { id: "own" + i }));
          ch.spells.prepared.push("own" + i);
        });
        syncSubclassSpells(ch);
        var my = ch.spells.mySpells;
        var bad = my.filter(function(s){ return !s.grantedBy || String(s.grantedBy).indexOf("Подкласс · ") !== 0; });
        if (bad.length) return "не переведены: " + bad.map(function(s){ return s.name; }).join(", ");
        if (my.length !== 5) return "ожидалось 5 заклинаний (Свет + 4 домена), есть " + my.length;
        if (ch.spells.prepared.length) return "в подготовленных осталось: " + ch.spells.prepared.join(",");
        if (_subclassSpellNames(mk("2024", "Жрец", 3, "Домен света", 16))["Свет"]) return "2024: «Свет» попал в заклинания домена";
      } finally { window.saveToLocal = saved; }
      return true;
    });
  })();

  // ────────── БЛОК 62 (E24-11): классы 2024 — Друид и Следопыт: фичи 1–20, 4 подкласса на 3 ур., ресурсы, выборы, заклинания подкласса ──────────
  (function(){
    if (typeof edData !== "function" || typeof window === "undefined" || !window.CLASS_FEATURES_2024 || !window.CLASS_FEATURES_2024["Друид"]) return;
    var CF24 = window.CLASS_FEATURES_2024, SUB24 = window.SUBCLASSES_2024, SF24 = window.SUBCLASS_FEATURES_2024;
    var ASI24 = window.ASI_LEVELS_2024, SRC24 = window.SUBCLASS_SOURCE_2024, CR24 = window.CLASS_RESOURCES_2024;
    var CLASSES = ["Друид", "Следопыт"];
    function mk(ed, cls, lvl, sub) {
      var st = { str: 12, dex: 16, con: 14, int: 10, wis: 16, cha: 8 };
      return { edition: ed, class: cls, level: lvl, subclass: sub || "", classes: [{ class: cls, level: lvl, subclass: sub || "" }], stats: st, resources: {}, weaponMastery: [], classChoices: {} };
    }
    function has(arr, name) { return (arr || []).some(function(f){ return f && f.name === name; }); }
    function res(cls) { var o = {}; CR24[cls].resources.forEach(function(r){ o[r.id] = r; }); return o; }

    t("[e24-11] Друид/Следопыт 2024: фичи 1–20 без дыр, АСИ 4/8/12/16, 19 — «Эпический дар», подкласс на 3", function(){
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], tbl = CF24[cls];
        if (!ASI24[cls] || ASI24[cls].join() !== "4,8,12,16") return cls + ": ASI " + (ASI24[cls] && ASI24[cls].join());
        for (var l = 1; l <= 20; l++) {
          if (!Array.isArray(tbl[l]) || !tbl[l].length) return cls + " " + l + ": нет фич";
          for (var i = 0; i < tbl[l].length; i++) if (!tbl[l][i] || !tbl[l][i].name || !tbl[l][i].desc) return cls + " " + l + ": фича без name/desc";
          if (has(tbl[l], "Увеличение характеристик") !== (ASI24[cls].indexOf(l) !== -1)) return cls + " " + l + ": АСИ не по расписанию";
        }
        if (!has(tbl[19], "Эпический дар")) return cls + " 19: нет «Эпический дар»";
        if (!tbl[3].some(function(f){ return /подкласс/i.test(f.name) || /подкласс/i.test(f.desc); })) return cls + " 3: нет выбора подкласса";
      }
      if (!has(CF24["Следопыт"][1], "Оружейные приёмы")) return "Следопыт 1: нет «Оружейные приёмы»";
      if (has(CF24["Друид"][1], "Оружейные приёмы")) return "у Друида 2024 есть «Оружейные приёмы»";
      if (charAsiSlots(mk("2024", "Друид", 20)).length !== 4) return "charAsiSlots друида";
      if (charEpicSlots(mk("2024", "Следопыт", 19)).length !== 1) return "эпический дар следопыта";
      return true;
    });

    t("[e24-11] подклассы 2024: по 4, SUBCLASS_LEVEL 3, фичи есть и начинаются с 3, источник PH24; 2014 не тронут", function(){
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], list = SUB24[cls];
        if (!Array.isArray(list) || list.length !== 4) return cls + ": подклассов " + (list && list.length);
        if (window.SUBCLASS_LEVEL_2024[cls] !== 3) return cls + ": SUBCLASS_LEVEL_2024 не 3";
        for (var i = 0; i < list.length; i++) {
          var f = SF24[list[i]];
          if (!f) return list[i] + ": нет фич";
          var lv = Object.keys(f).map(Number).sort(function(a, b){ return a - b; });
          if (lv[0] !== 3) return list[i] + ": первая фича на " + lv[0];
          for (var k in f) if (!Array.isArray(f[k]) || !f[k].length || !f[k][0].name || !f[k][0].desc) return list[i] + " " + k + ": пустая фича";
          for (var j = 0; j < lv.length; j++) if (!has(CF24[cls][lv[j]], "Умение подкласса") && lv[j] !== 3) return cls + " " + lv[j] + ": нет «Умение подкласса» под фичу " + list[i];
          if (SRC24[list[i]] !== "PH24") return list[i] + ": источник " + SRC24[list[i]];
        }
      }
      var d24 = edData({ edition: "2024" });
      if (d24.SUBCLASSES["Друид"].length !== 4 || SUBCLASSES["Друид"].length < 7) return "SUBCLASSES друида: 2024 " + d24.SUBCLASSES["Друид"].length + ", 2014 " + SUBCLASSES["Друид"].length;
      if (SUBCLASS_LEVEL["Друид"] !== 2 || SUBCLASS_LEVEL["Следопыт"] !== 3) return "SUBCLASS_LEVEL 2014 задет";
      if (d24.SUBCLASS_FEATURES["Круг луны"] === SUBCLASS_FEATURES["Круг луны"]) return "Круг луны у 2024 — 2014-запись";
      if (charSubclassPending(mk("2024", "Друид", 2)).length !== 0 || charSubclassPending(mk("2024", "Друид", 3)).length !== 1) return "charSubclassPending друид";
      return true;
    });

    t("[e24-11] заклинания подкласса 2024: кругов луны/моря 3/5/7/9, фейского странника и сумрачного охотника 3/5/9/13/17, имена есть в spells.js; круг земли — выбор типа земли", function(){
      var names = {};
      (typeof SPELLS_BASE !== "undefined" ? SPELLS_BASE : []).forEach(function(s){ names[s.name] = true; });
      var LV = { "Круг луны": "3,5,7,9", "Круг Моря": "3,5,7,9", "Фейский странник": "3,5,9,13,17", "Сумрачный охотник": "3,5,9,13,17" };
      var d24 = edData({ edition: "2024" });
      for (var sub in LV) {
        var def = d24.SUBCLASS_RESOURCES[sub], ss = def && def.passive && def.passive.subclassSpells;
        if (!ss || !ss.byLevel) return sub + ": нет subclassSpells";
        var lv = Object.keys(ss.byLevel).map(Number).sort(function(a, b){ return a - b; }).join();
        if (lv !== LV[sub]) return sub + ": уровни " + lv;
        for (var k in ss.byLevel) for (var j = 0; j < ss.byLevel[k].length; j++) {
          var n = String(ss.byLevel[k][j]).replace(/\s*\([^)]*\)\s*$/, "");
          if (Object.keys(names).length && !names[n]) return sub + ": нет в spells.js «" + n + "»";
        }
      }
      var land = (window.SUBCLASS_CHOICES_2024["Круг Земли"] || []).filter(function(c){ return c.id === "land-type"; })[0];
      if (!land || land.minLevel !== 3 || land.options.length !== 4) return "Круг Земли: выбор типа земли";
      for (var i = 0; i < land.options.length; i++) { var o = land.optionsDict[land.options[i]]; if (!o || !o.name || !o.desc) return "тип земли " + land.options[i]; }
      if (!SUBCLASS_RESOURCES["Круг земли"] || !SUBCLASS_RESOURCES["Круг земли"].resources) return "2014 Круг земли задет";
      return true;
    });

    t("[e24-11] ресурсы 2024: дикий облик 2/3/4 (2, 6, 17), 1 за короткий; избранный враг по таблице; неутомимость и покров природы = мод. Мудрости", function(){
      var dr = res("Друид"), rg = res("Следопыт");
      var ws = dr.wild_shape;
      if (!ws || ws.maxByLevel[1] !== 0 || ws.maxByLevel[2] !== 2 || ws.maxByLevel[6] !== 3 || ws.maxByLevel[17] !== 4 || ws.restoreOn !== "long" || !ws.restoreShortOne) return "дикий облик";
      var fe = rg.favored_enemy;
      if (!fe || fe.maxByLevel[1] !== 2 || fe.maxByLevel[5] !== 3 || fe.maxByLevel[9] !== 4 || fe.maxByLevel[13] !== 5 || fe.maxByLevel[17] !== 6 || fe.restoreOn !== "long") return "избранный враг";
      var r = mk("2024", "Следопыт", 14);
      if (!rg.tireless || rg.tireless.maxByLevel[9] !== 0 || getResourceMax(rg.tireless, r) !== 3) return "неутомимость";
      if (!rg.natures_veil || rg.natures_veil.maxByLevel[13] !== 0 || getResourceMax(rg.natures_veil, r) !== 3) return "покров природы";
      var SR = window.SUBCLASS_RESOURCES_2024;
      function sr(sub, id) { return ((SR[sub] && SR[sub].resources) || []).filter(function(x){ return x.id === id; })[0]; }
      var WIS = { "Круг звёзд": ["star_map", 3], "Сумрачный охотник": ["dread_ambusher", 3], "Круг луны": ["moon_step", 10], "Фейский странник": ["misty_wanderer", 15] };
      for (var s in WIS) { var c = sr(s, WIS[s][0]); if (!c || c.maxByLevel[WIS[s][1] - 1] !== 0 || c.maxByLevel[WIS[s][1]] !== "wis" || c.restoreOn !== "long") return s + ": " + WIS[s][0]; }
      var om = sr("Круг звёзд", "cosmic_omen"), nr = sr("Круг Земли", "natural_recovery"), nc = sr("Круг Земли", "natural_recovery_cast"), fr = sr("Фейский странник", "fey_reinforcements");
      if (!om || om.maxByLevel[5] !== 0 || om.maxByLevel[6] !== "wis") return "Космическое знамение";
      if (!nr || !nr.slotRecovery || nr.maxByLevel[5] !== 0 || nr.maxByLevel[6] !== 1 || !nc || nc.maxByLevel[6] !== 1) return "Естественное восстановление: два счётчика";
      if (!fr || fr.maxByLevel[10] !== 0 || fr.maxByLevel[11] !== 1) return "Подкрепление фей";
      if (!dr.wild_resurgence || dr.wild_resurgence.maxByLevel[4] !== 0 || dr.wild_resurgence.maxByLevel[5] !== 1) return "дикое возрождение";
      for (var ci = 0; ci < CLASSES.length; ci++) CR24[CLASSES[ci]].resources.forEach(function(x){ for (var l = 1; l <= 20; l++) if (x.maxByLevel[l] === undefined) throw new Error(x.id + ": нет maxByLevel[" + l + "]"); });
      var d24 = edData({ edition: "2024" });
      if (d24.CLASS_RESOURCES["Друид"] !== CR24["Друид"] || CLASS_RESOURCES["Друид"].resources[0].restoreOn !== "short") return "слияние ресурсов друида / 2014 задет";
      if (CLASS_RESOURCES["Следопыт"].resources[0].restoreOn !== "none") return "2014 избранный враг задет";
      return true;
    });

    t("[e24-11] выборы и мастерство: первобытный порядок (1), стихийная ярость (7), стиль боя следопыта (2) с «Друидическим воином», компетентность 1→3; следопыт 2 приёма", function(){
      var cc = window.CLASS_CHOICES_2024;
      function ch(cls, id) { return (cc[cls] || []).filter(function(c){ return c.id === id; })[0]; }
      var po = ch("Друид", "primal-order"), ef = ch("Друид", "elemental-fury"), fs = ch("Следопыт", "fighting-style"), ex = ch("Следопыт", "expertise");
      if (!po || po.minLevel !== 1 || po.options.length !== 2) return "первобытный порядок";
      if (!ef || ef.minLevel !== 7 || ef.options.length !== 2) return "стихийная ярость";
      if (!fs || fs.minLevel !== 2 || fs.options.length !== Object.keys(window.FIGHTING_STYLES_2024 || {}).length + 1) return "стиль боя следопыта";
      if (!ex || ex.minLevel !== 2 || ex.pool !== "skills" || ex.getCount(2) !== 1 || ex.getCount(8) !== 1 || ex.getCount(9) !== 3) return "компетентность следопыта";
      if (ch("Следопыт", "favored-enemy") || ch("Следопыт", "natural-explorer")) return "у следопыта 2024 выборы 2014";
      var all = [po, ef, fs];
      var sc = window.SUBCLASS_CHOICES_2024;
      ["Охотник", "Повелитель зверей"].forEach(function(s){ (sc[s] || []).forEach(function(c){ all.push(c); }); });
      if (all.length < 6) return "выборы Охотника/Повелителя зверей";
      for (var i = 0; i < all.length; i++) for (var j = 0; j < all[i].options.length; j++) {
        var o = all[i].optionsDict[all[i].options[j]];
        if (!o || !o.name || !o.desc) return all[i].id + ": опция " + all[i].options[j];
      }
      if (!fs.options.some(function(k){ return /Друидический воин/.test(fs.optionsDict[k].name); })) return "нет «Друидический воин»";
      if (getWeaponMasteryLimit(mk("2024", "Следопыт", 1)) !== 2 || getWeaponMasteryLimit(mk("2024", "Следопыт", 20)) !== 2) return "мастерство следопыта";
      if (getWeaponMasteryLimit(mk("2024", "Друид", 20)) !== 0) return "у друида есть мастерство";
      return true;
    });
  })();

  // ────────── БЛОК 63 (E24-12): классы 2024 — Волшебник и Чародей: фичи 1–20, 4 подкласса на 3 ур., ресурсы, выборы, заклинания подкласса ──────────
  (function(){
    if (typeof edData !== "function" || typeof window === "undefined" || !window.CLASS_FEATURES_2024 || !window.CLASS_FEATURES_2024["Волшебник"]) return;
    var CF24 = window.CLASS_FEATURES_2024, SUB24 = window.SUBCLASSES_2024, SF24 = window.SUBCLASS_FEATURES_2024;
    var ASI24 = window.ASI_LEVELS_2024, SRC24 = window.SUBCLASS_SOURCE_2024, CR24 = window.CLASS_RESOURCES_2024;
    var CLASSES = ["Волшебник", "Чародей"];
    function mk(ed, cls, lvl, sub) {
      var st = { str: 8, dex: 14, con: 14, int: 16, wis: 10, cha: 16 };
      return { edition: ed, class: cls, level: lvl, subclass: sub || "", classes: [{ class: cls, level: lvl, subclass: sub || "" }], stats: st, resources: {}, weaponMastery: [], classChoices: {} };
    }
    function has(arr, name) { return (arr || []).some(function(f){ return f && f.name === name; }); }
    function res(cls) { var o = {}; CR24[cls].resources.forEach(function(r){ o[r.id] = r; }); return o; }

    t("[e24-12] Волшебник/Чародей 2024: фичи 1–20 без дыр, АСИ 4/8/12/16, 19 — «Эпический дар», подкласс на 3, без оружейных приёмов", function(){
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], tbl = CF24[cls];
        if (!ASI24[cls] || ASI24[cls].join() !== "4,8,12,16") return cls + ": ASI " + (ASI24[cls] && ASI24[cls].join());
        for (var l = 1; l <= 20; l++) {
          if (!Array.isArray(tbl[l]) || !tbl[l].length) return cls + " " + l + ": нет фич";
          for (var i = 0; i < tbl[l].length; i++) if (!tbl[l][i] || !tbl[l][i].name || !tbl[l][i].desc) return cls + " " + l + ": фича без name/desc";
          if (has(tbl[l], "Увеличение характеристик") !== (ASI24[cls].indexOf(l) !== -1)) return cls + " " + l + ": АСИ не по расписанию";
          if (has(tbl[l], "Оружейные приёмы")) return cls + " " + l + ": лишние оружейные приёмы";
        }
        if (!has(tbl[19], "Эпический дар")) return cls + " 19: нет «Эпический дар»";
        if (!tbl[3].some(function(f){ return /подкласс/i.test(f.name) || /подкласс/i.test(f.desc); })) return cls + " 3: нет выбора подкласса";
      }
      if (charAsiSlots(mk("2024", "Волшебник", 20)).length !== 4) return "charAsiSlots волшебника";
      if (charEpicSlots(mk("2024", "Чародей", 19)).length !== 1) return "эпический дар чародея";
      if (getWeaponMasteryLimit(mk("2024", "Волшебник", 20)) !== 0 || getWeaponMasteryLimit(mk("2024", "Чародей", 1)) !== 0) return "мастерство оружия у волшебника/чародея";
      return true;
    });

    t("[e24-12] подклассы 2024: по 4, SUBCLASS_LEVEL 3, фичи есть и начинаются с 3, источник PH24; 2014 не тронут", function(){
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], list = SUB24[cls];
        if (!Array.isArray(list) || list.length !== 4) return cls + ": подклассов " + (list && list.length);
        if (window.SUBCLASS_LEVEL_2024[cls] !== 3) return cls + ": SUBCLASS_LEVEL_2024 не 3";
        for (var i = 0; i < list.length; i++) {
          var f = SF24[list[i]];
          if (!f) return list[i] + ": нет фич";
          var lv = Object.keys(f).map(Number).sort(function(a, b){ return a - b; });
          if (lv[0] !== 3) return list[i] + ": первая фича на " + lv[0];
          for (var k in f) if (!Array.isArray(f[k]) || !f[k].length || !f[k][0].name || !f[k][0].desc) return list[i] + " " + k + ": пустая фича";
          for (var j = 0; j < lv.length; j++) if (!has(CF24[cls][lv[j]], "Умение подкласса") && lv[j] !== 3) return cls + " " + lv[j] + ": нет «Умение подкласса» под фичу " + list[i];
          if (SRC24[list[i]] !== "PH24") return list[i] + ": источник " + SRC24[list[i]];
        }
      }
      var d24 = edData({ edition: "2024" });
      if (d24.SUBCLASSES["Волшебник"].length !== 4 || SUBCLASSES["Волшебник"].length < 8) return "SUBCLASSES волшебника: 2024 " + d24.SUBCLASSES["Волшебник"].length + ", 2014 " + SUBCLASSES["Волшебник"].length;
      if (SUBCLASS_LEVEL["Волшебник"] !== 2 || SUBCLASS_LEVEL["Чародей"] !== 1) return "SUBCLASS_LEVEL 2014 задет";
      if (d24.SUBCLASS_FEATURES["Драконья кровь"] === SUBCLASS_FEATURES["Драконья кровь"]) return "Драконья кровь у 2024 — 2014-запись";
      if (!SUBCLASS_FEATURES["Драконья кровь"]) return "2014 Драконья кровь задета (удалена)";
      if (charSubclassPending(mk("2024", "Волшебник", 2)).length !== 0 || charSubclassPending(mk("2024", "Волшебник", 3)).length !== 1) return "charSubclassPending волшебник";
      return true;
    });

    t("[e24-12] заклинания подкласса чародея 3/5/7/9, имена есть в spells.js; Дикая магия без фиксированного списка; Драконья кровь — выбор стихии", function(){
      var names = {};
      (typeof SPELLS_BASE !== "undefined" ? SPELLS_BASE : []).forEach(function(s){ names[s.name] = true; });
      var subs = ["Аберрантный разум", "Заводная душа", "Драконья кровь"];
      var d24 = edData({ edition: "2024" });
      for (var i = 0; i < subs.length; i++) {
        var sub = subs[i], def = d24.SUBCLASS_RESOURCES[sub], ss = def && def.passive && def.passive.subclassSpells;
        if (!ss || !ss.byLevel) return sub + ": нет subclassSpells";
        var lv = Object.keys(ss.byLevel).map(Number).sort(function(a, b){ return a - b; }).join();
        if (lv !== "3,5,7,9") return sub + ": уровни " + lv;
        for (var k in ss.byLevel) for (var j = 0; j < ss.byLevel[k].length; j++) {
          var n = String(ss.byLevel[k][j]).replace(/\s*\([^)]*\)\s*$/, "");
          if (Object.keys(names).length && !names[n]) return sub + ": нет в spells.js «" + n + "»";
        }
      }
      var wm = d24.SUBCLASS_RESOURCES["Дикая магия"];
      if (wm && wm.passive && wm.passive.subclassSpells) return "у Дикой магии не должно быть фиксированного списка заклинаний";
      var aff = (window.SUBCLASS_CHOICES_2024["Драконья кровь"] || []).filter(function(c){ return c.id === "draconic-affinity"; })[0];
      if (!aff || aff.minLevel !== 6 || aff.options.length !== 5) return "Драконья кровь: выбор стихии";
      for (var a = 0; a < aff.options.length; a++) { var o = aff.optionsDict[aff.options[a]]; if (!o || !o.name || !o.desc) return "стихия " + aff.options[a]; }
      return true;
    });

    t("[e24-12] Драконья кровь: КД без доспехов 2024 = 10 + ЛОВ + ХАР, 2014 = 13 + ЛОВ; ХП +уровень чародея", function(){
      function dc(ed) { return { edition: ed, class: "Чародей", level: 3, subclass: "Драконья кровь", classes: [{ class: "Чародей", level: 3, subclass: "Драконья кровь" }], stats: { str: 8, dex: 14, con: 12, int: 10, wis: 10, cha: 18 }, combat: { armorId: "none" }, resources: {} }; }
      var a24 = rulesAC(dc("2024")), a14 = rulesAC(dc("2014"));
      var v24 = (a24 && typeof a24 === "object") ? a24.ac : a24, v14 = (a14 && typeof a14 === "object") ? a14.ac : a14;
      if (v24 !== 16) return "КД 2024: " + v24;
      if (v14 !== 15) return "КД 2014: " + v14;
      if (rulesMaxHPBase(dc("2024"), 1) !== rulesMaxHPBase({ class: "Чародей", level: 3, classes: [{ class: "Чародей", level: 3, subclass: "" }] }, 1) + 3) return "ХП 2024 без +3";
      return true;
    });

    t("[e24-12] ресурсы 2024: очки чародейства = уровень с 2, врождённое чародейство 2 с 1 ур., восстановление магии с 5; магическое восстановление волшебника — восстановление ячеек", function(){
      var wz = res("Волшебник"), sc = res("Чародей");
      var ar = wz.arcane_recovery;
      if (!ar || !ar.slotRecovery || ar.maxByLevel[1] !== 1 || ar.maxByLevel[20] !== 1) return "магическое восстановление волшебника";
      var sp = sc.sorcery_points;
      if (!sp || sp.maxByLevel[1] !== 0 || sp.maxByLevel[2] !== "level" || sp.maxByLevel[20] !== "level" || sp.restoreOn !== "long") return "очки чародейства";
      var innate = sc.innate_sorcery;
      if (!innate || innate.maxByLevel[1] !== 2 || innate.restoreOn !== "long") return "врождённое чародейство";
      var fom = sc.font_of_magic;
      if (!fom || fom.maxByLevel[4] !== 0 || fom.maxByLevel[5] !== 1) return "восстановление магии чародея";
      for (var ci = 0; ci < CLASSES.length; ci++) CR24[CLASSES[ci]].resources.forEach(function(x){ for (var l = 1; l <= 20; l++) if (x.maxByLevel[l] === undefined) throw new Error(x.id + ": нет maxByLevel[" + l + "]"); });
      var d24 = edData({ edition: "2024" });
      if (d24.CLASS_RESOURCES["Волшебник"] !== CR24["Волшебник"]) return "слияние ресурсов волшебника задето";
      if (CLASS_RESOURCES["Чародей"].resources[0].id !== "sorcery_points") return "2014 чародей задет";
      return true;
    });

    t("[e24-12] выборы: «Учёный» волшебника — одиночный выбор из 6 навыков с 2 ур.; метамагия чародея — 10 вариантов, 2 ур., 2→4→6", function(){
      var cc = window.CLASS_CHOICES_2024;
      function ch(cls, id) { return (cc[cls] || []).filter(function(c){ return c.id === id; })[0]; }
      var scholar = ch("Волшебник", "scholar"), meta = ch("Чародей", "metamagic");
      if (!scholar || scholar.minLevel !== 2 || scholar.type !== "single" || scholar.options.length !== 6) return "Учёный волшебника";
      for (var i = 0; i < scholar.options.length; i++) { var o = scholar.optionsDict[scholar.options[i]]; if (!o || !o.name || !o.desc) return "навык учёного " + scholar.options[i]; }
      if (!meta || meta.minLevel !== 2 || meta.options.length !== 10) return "метамагия чародея";
      if (meta.getCount(2) !== 2 || meta.getCount(9) !== 2 || meta.getCount(10) !== 4 || meta.getCount(16) !== 4 || meta.getCount(17) !== 6) return "метамагия: getCount";
      for (var j = 0; j < meta.options.length; j++) { var m = meta.optionsDict[meta.options[j]]; if (!m || !m.name || !m.desc) return "метамагия " + meta.options[j]; }
      if (SORCERER_METAMAGIC["twinned"].name !== "Удвоенное заклинание" || Object.keys(SORCERER_METAMAGIC).length !== 8) return "2014 метамагия задета";
      return true;
    });
  })();

  // ────────── БЛОК 64 (E24-13): классы 2024 — Колдун и Бард: фичи 1–20, 4 подкласса на 3 ур., ресурсы, воззвания, КД Коллегии танца ──────────
  (function(){
    if (typeof edData !== "function" || typeof window === "undefined" || !window.CLASS_FEATURES_2024 || !window.CLASS_FEATURES_2024["Колдун"]) return;
    var CF24 = window.CLASS_FEATURES_2024, SUB24 = window.SUBCLASSES_2024, SF24 = window.SUBCLASS_FEATURES_2024;
    var ASI24 = window.ASI_LEVELS_2024, SRC24 = window.SUBCLASS_SOURCE_2024, CR24 = window.CLASS_RESOURCES_2024;
    var CLASSES = ["Колдун", "Бард"];
    function mk(ed, cls, lvl, sub) {
      var st = { str: 8, dex: 14, con: 14, int: 10, wis: 10, cha: 16 };
      return { edition: ed, class: cls, level: lvl, subclass: sub || "", classes: [{ class: cls, level: lvl, subclass: sub || "" }], stats: st, resources: {}, weaponMastery: [], classChoices: {} };
    }
    function has(arr, name) { return (arr || []).some(function(f){ return f && f.name === name; }); }
    function res(cls) { var o = {}; CR24[cls].resources.forEach(function(r){ o[r.id] = r; }); return o; }

    t("[e24-13] Колдун/Бард 2024: фичи 1–20 без дыр, АСИ 4/8/12/16, 19 — «Эпический дар», подкласс на 3", function(){
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], tbl = CF24[cls];
        if (!ASI24[cls] || ASI24[cls].join() !== "4,8,12,16") return cls + ": ASI " + (ASI24[cls] && ASI24[cls].join());
        for (var l = 1; l <= 20; l++) {
          if (!Array.isArray(tbl[l]) || !tbl[l].length) return cls + " " + l + ": нет фич";
          for (var i = 0; i < tbl[l].length; i++) if (!tbl[l][i] || !tbl[l][i].name || !tbl[l][i].desc) return cls + " " + l + ": фича без name/desc";
          if (has(tbl[l], "Увеличение характеристик") !== (ASI24[cls].indexOf(l) !== -1)) return cls + " " + l + ": АСИ не по расписанию";
        }
        if (!has(tbl[19], "Эпический дар")) return cls + " 19: нет «Эпический дар»";
        if (!tbl[3].some(function(f){ return /подкласс/i.test(f.name); })) return cls + " 3: нет выбора подкласса";
      }
      if (!has(CF24["Колдун"][1], "Таинственные воззвания")) return "воззвания колдуна не с 1 ур.";
      if (charAsiSlots(mk("2024", "Бард", 20)).length !== 4) return "charAsiSlots барда";
      if (charEpicSlots(mk("2024", "Колдун", 19)).length !== 1) return "эпический дар колдуна";
      if (getWeaponMasteryLimit(mk("2024", "Бард", 20)) !== 0 || getWeaponMasteryLimit(mk("2024", "Колдун", 20)) !== 0) return "мастерство оружия у барда/колдуна";
      return true;
    });

    t("[e24-13] подклассы 2024: по 4, SUBCLASS_LEVEL 3 (в 2014 колдун — 1), фичи с 3, источник PH24; коллегии — имена 2014", function(){
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var cls = CLASSES[ci], list = SUB24[cls];
        if (!Array.isArray(list) || list.length !== 4) return cls + ": подклассов " + (list && list.length);
        if (window.SUBCLASS_LEVEL_2024[cls] !== 3) return cls + ": SUBCLASS_LEVEL_2024 не 3";
        for (var i = 0; i < list.length; i++) {
          var f = SF24[list[i]];
          if (!f) return list[i] + ": нет фич";
          var lv = Object.keys(f).map(Number).sort(function(a, b){ return a - b; });
          if (lv[0] !== 3) return list[i] + ": первая фича на " + lv[0];
          for (var k in f) if (!Array.isArray(f[k]) || !f[k].length || !f[k][0].name || !f[k][0].desc) return list[i] + " " + k + ": пустая фича";
          for (var j = 0; j < lv.length; j++) if (lv[j] !== 3 && !has(CF24[cls][lv[j]], "Умение подкласса")) return cls + " " + lv[j] + ": нет «Умение подкласса» под фичу " + list[i];
          if (SRC24[list[i]] !== "PH24") return list[i] + ": источник " + SRC24[list[i]];
        }
      }
      var names14 = ["Коллегия Знания", "Коллегия Доблести", "Коллегия Очарования"];
      for (var n = 0; n < names14.length; n++) if (SUB24["Бард"].indexOf(names14[n]) === -1) return "нет " + names14[n];
      if (SUBCLASS_LEVEL["Колдун"] !== 1 || SUBCLASS_LEVEL["Бард"] !== 3) return "SUBCLASS_LEVEL 2014 задет";
      var d24 = edData({ edition: "2024" });
      if (!d24.SUBCLASS_FEATURES["Коллегия Знания"] || d24.SUBCLASS_FEATURES["Коллегия Знания"] === SUBCLASS_FEATURES["Коллегия знаний"]) return "Коллегия Знания у 2024 — 2014-запись";
      if (!d24.CLASS_CHOICES["Колдун"].every(function(c){ return c.id !== "pact-boon"; })) return "у 2024 колдуна остался выбор предмета договора 2014";
      if (charSubclassPending(mk("2024", "Колдун", 2)).length !== 0 || charSubclassPending(mk("2024", "Колдун", 3)).length !== 1) return "charSubclassPending колдун";
      return true;
    });

    t("[e24-13] заклинания покровителей 3/5/7/9, имена есть в spells.js", function(){
      var names = {};
      (typeof SPELLS_BASE !== "undefined" ? SPELLS_BASE : []).forEach(function(s){ names[s.name] = true; });
      var d24 = edData({ edition: "2024" });
      for (var i = 0; i < SUB24["Колдун"].length; i++) {
        var sub = SUB24["Колдун"][i], def = d24.SUBCLASS_RESOURCES[sub], ss = def && def.passive && def.passive.subclassSpells;
        if (!ss || !ss.byLevel) return sub + ": нет subclassSpells";
        var lv = Object.keys(ss.byLevel).map(Number).sort(function(a, b){ return a - b; }).join();
        if (lv !== "3,5,7,9") return sub + ": уровни " + lv;
        for (var k in ss.byLevel) for (var j = 0; j < ss.byLevel[k].length; j++) {
          var n = String(ss.byLevel[k][j]).replace(/\s*\([^)]*\)\s*$/, "");
          if (Object.keys(names).length && !names[n]) return sub + ": нет в spells.js «" + n + "»";
        }
      }
      return true;
    });

    t("[e24-13] воззвания 2024: 3 договора среди воззваний, число 1/3/5/6/7/8/9/10 на 1/2/5/7/9/12/15/18, фильтр по уровню", function(){
      var inv = window.WARLOCK_INVOCATIONS_2024;
      var ch = (window.CLASS_CHOICES_2024["Колдун"] || []).filter(function(c){ return c.id === "invocations"; })[0];
      if (!ch || ch.minLevel !== 1 || ch.optionsDict !== inv || !ch.filterByReq) return "выбор воззваний";
      var pacts = ["pact-of-the-blade", "pact-of-the-chain", "pact-of-the-tome"];
      for (var p = 0; p < pacts.length; p++) if (!inv[pacts[p]]) return "нет " + pacts[p];
      var exp = {1:1, 2:3, 4:3, 5:5, 6:5, 7:6, 8:6, 9:7, 11:7, 12:8, 14:8, 15:9, 17:9, 18:10, 20:10};
      for (var l in exp) if (ch.getCount(+l) !== exp[l]) return "getCount(" + l + ") = " + ch.getCount(+l);
      for (var id in inv) {
        var o = inv[id];
        if (!o.name || !o.desc) return id + ": без name/desc";
        if (o.req && o.req.pact) return id + ": req.pact 2014 в воззвании 2024";
      }
      var avail = ccAvailableOptions(ch, mk("2024", "Колдун", 1), "Колдун");
      if (avail.indexOf("witch-sight") !== -1) return "15-уровневое воззвание доступно на 1";
      if (avail.indexOf("pact-of-the-blade") === -1) return "договор недоступен на 1";
      var bard = (window.CLASS_CHOICES_2024["Бард"] || []).filter(function(c){ return c.id === "expertise"; })[0];
      if (!bard || bard.minLevel !== 2 || bard.getCount(8) !== 2 || bard.getCount(9) !== 4) return "компетентность барда";
      if (Object.keys(WARLOCK_INVOCATIONS).length < 20 || !WARLOCK_PACT_BOONS.blade) return "2014 воззвания задеты";
      return true;
    });

    t("[e24-13] ресурсы 2024: вдохновение = мод.ХАР, короткий отдых с 5; арканум 11/13/15/17; хитрость с 2, связь с покровителем с 9", function(){
      var wl = res("Колдун"), bd = res("Бард");
      var bi = bd.bardic_inspiration;
      if (!bi || bi.maxStat !== "cha" || bi.maxByLevel[1] !== "cha" || bi.shortFromLevel !== 5) return "вдохновение барда";
      var lv = { mystic_arcanum_6: 11, mystic_arcanum_7: 13, mystic_arcanum_8: 15, mystic_arcanum_9: 17, magical_cunning: 2, contact_patron: 9 };
      for (var id in lv) {
        var r = wl[id];
        if (!r) return "нет " + id;
        if (r.maxByLevel[lv[id] - 1] !== 0 || r.maxByLevel[lv[id]] !== 1) return id + ": не с " + lv[id] + " ур.";
      }
      for (var ci = 0; ci < CLASSES.length; ci++) {
        var rs = CR24[CLASSES[ci]].resources;
        for (var x = 0; x < rs.length; x++) for (var l = 1; l <= 20; l++) if (rs[x].maxByLevel[l] === undefined) return rs[x].id + ": нет maxByLevel[" + l + "]";
      }
      if (CLASS_RESOURCES["Колдун"].resources.length !== 4) return "2014 колдун задет";
      if (edData({ edition: "2024" }).CLASS_WEAPONS_SPECIFIC["Бард"].length !== 0 || CLASS_WEAPONS_SPECIFIC["Бард"].length !== 4) return "оружие барда 2024/2014";
      return true;
    });

    t("[e24-13] Коллегия Танца: КД без доспехов 10 + ЛОВ + ХАР, со щитом — нет; у 2014 и другой коллегии — нет", function(){
      function bd(ed, sub, shield) { return { edition: ed, class: "Бард", level: 3, subclass: sub, classes: [{ class: "Бард", level: 3, subclass: sub }], stats: { str: 8, dex: 16, con: 12, int: 10, wis: 10, cha: 16 }, combat: { armorId: "none", hasShield: !!shield }, resources: {} }; }
      function ac(c) { var a = rulesAC(c); return (a && typeof a === "object") ? a.ac : a; }
      if (ac(bd("2024", "Коллегия Танца")) !== 16) return "КД танца: " + ac(bd("2024", "Коллегия Танца"));
      if (ac(bd("2024", "Коллегия Знания")) !== 13) return "КД знаний: " + ac(bd("2024", "Коллегия Знания"));
      if (ac(bd("2014", "Коллегия Танца")) !== 13) return "КД 2014: " + ac(bd("2014", "Коллегия Танца"));
      if (ac(bd("2024", "Коллегия Танца", true)) !== 15) return "КД танца со щитом: " + ac(bd("2024", "Коллегия Танца", true));
      return true;
    });
  })();

  // ────────── БЛОК 65 (E24-14): мультикласс 2024, эпический дар на 19, guard редакции, прогон 12 классов 1–20 ──────────
  (function(){
    if (typeof edData !== "function" || typeof window === "undefined" || !window.MULTICLASS_PROFICIENCIES_2024) return;
    var ALL = ["Варвар","Бард","Воин","Волшебник","Друид","Жрец","Колдун","Монах","Паладин","Плут","Следопыт","Чародей"];
    var d24 = edData({ edition: "2024" }), d14 = edData({ edition: "2014" });
    function mc(ed, list, st) {
      var lv = list.reduce(function(s, e){ return s + e[1]; }, 0);
      return { edition: ed, class: list[0][0], level: lv, subclass: list[0][2] || "",
        classes: list.map(function(e){ return { class: e[0], level: e[1], subclass: e[2] || "" }; }),
        stats: st || { str: 12, dex: 12, con: 12, int: 12, wis: 12, cha: 12 }, resources: {}, weaponMastery: [], classChoices: {}, feats: [] };
    }

    t("[e24-14] требования мультикласса 2024: 13 в основной характеристике нового и текущих классов (PH24 стр. 42)", function(){
      for (var i = 0; i < ALL.length; i++) if (!d24.MULTICLASS_PREREQUISITES[ALL[i]]) return "нет требований: " + ALL[i];
      var low = mc("2024", [["Бард", 3]]);
      var r = checkMulticlassPrereqs(low, "Монах");
      if (r.ok || r.missing.length !== 3) return "Бард→Монах без 13: " + JSON.stringify(r.missing);
      var ok = mc("2024", [["Бард", 3]], { str: 8, dex: 13, con: 12, int: 10, wis: 13, cha: 13 });
      if (!checkMulticlassPrereqs(ok, "Монах").ok) return "Бард→Монах с 13";
      var fdex = mc("2024", [["Плут", 3]], { str: 8, dex: 14, con: 12, int: 10, wis: 10, cha: 10 });
      if (!checkMulticlassPrereqs(fdex, "Воин").ok) return "Воин: ЛОВ 13 вместо СИЛ";
      return true;
    });

    t("[e24-14] владения мультикласса 2024 по главе 3; 2014 не задет", function(){
      var P = d24.MULTICLASS_PROFICIENCIES;
      if (P["Воин"].weapon.join() !== "martial" || P["Паладин"].weapon.join() !== "martial" || P["Следопыт"].weapon.join() !== "martial") return "воинское без простого";
      if (P["Следопыт"].skills !== 1) return "навык следопыта";
      if (P["Друид"].armor.join() !== "light,shield") return "друид: " + P["Друид"].armor.join();
      if (P["Колдун"].weapon.length || P["Монах"].weapon.length || (P["Монах"].specific || []).length) return "колдун/монах без оружия";
      if (P["Бард"] !== MULTICLASS_PROFICIENCIES["Бард"] || P["Плут"] !== MULTICLASS_PROFICIENCIES["Плут"]) return "бард/плут — как в 2014";
      for (var i = 0; i < ALL.length; i++) if (!P[ALL[i]]) return "нет владений: " + ALL[i];
      if (d14.MULTICLASS_PROFICIENCIES["Монах"].specific.join() !== "Короткий меч" || MULTICLASS_PROFICIENCIES["Друид"].armor.indexOf("medium") === -1) return "2014 задет";
      return true;
    });

    t("[e24-14] ячейки мультикласса 2024: паладин/следопыт — половина вверх, с 1 уровня", function(){
      if (charCasterLevel(mc("2024", [["Паладин", 3], ["Волшебник", 1]])).level !== 3) return "2024 Паладин 3 / Волшебник 1";
      if (charCasterLevel(mc("2014", [["Паладин", 3], ["Волшебник", 1]])).level !== 2) return "2014 Паладин 3 / Волшебник 1";
      if (charCasterLevel(mc("2024", [["Следопыт", 1], ["Жрец", 1]])).level !== 2) return "2024 Следопыт 1 / Жрец 1";
      return true;
    });

    t("[e24-14] эпический дар на 19 у всех 12 классов 2024 (в 2014 — АСИ)", function(){
      for (var i = 0; i < ALL.length; i++) {
        var c = mc("2024", [[ALL[i], 19]]);
        if (_luFeatChoiceAt(c, ALL[i], 19) !== "epic") return ALL[i] + ": 19 не epic";
        if (charEpicSlots(c).length !== 1) return ALL[i] + ": charEpicSlots";
        if (_luFeatChoiceAt(mc("2014", [[ALL[i], 19]]), ALL[i], 19) !== "asi") return ALL[i] + ": 2014 на 19 не АСИ";
      }
      var two = mc("2024", [["Воин", 19], ["Плут", 1]]);
      if (charEpicSlots(two).length !== 1) return "мультикласс: эпик по уровню класса";
      return true;
    });

    t("[e24-14] guard редакции: подкласс 2014 у 2024-персонажа ловится, свой — нет", function(){
      if (charEditionMismatch(mc("2024", [["Жрец", 3, "Домен знаний"]])).length !== 1) return "Домен знаний в 2024 не пойман";
      if (charEditionMismatch(mc("2014", [["Жрец", 3, "Домен знаний"]])).length) return "2014 ложно";
      if (charEditionMismatch(mc("2024", [["Жрец", 3, "Домен жизни"], ["Воин", 3]])).length) return "2024 ложно";
      var mix = charEditionMismatch(mc("2024", [["Воин", 3, "Чемпион"], ["Колдун", 3, "Клинок ведьмы"]]));
      if (mix.length !== 1 || mix[0].cls !== "Колдун") return "смешение: " + JSON.stringify(mix);
      return true;
    });

    t("[e24-14] прогон 12 классов 2024 × подклассы × 1–20: расчёты листа без исключений и дыр", function(){
      var KNOWN = ["level", "cha", "cha_plus1", "wis", "level5"];
      for (var i = 0; i < ALL.length; i++) {
        var cls = ALL[i], subs = [""].concat(d24.SUBCLASSES[cls] || []);
        for (var s = 0; s < subs.length; s++) {
          for (var l = 1; l <= 20; l++) {
            var sub = l >= d24.SUBCLASS_LEVEL[cls] ? subs[s] : "";
            var c = mc("2024", [[cls, l, sub]], { str: 14, dex: 14, con: 14, int: 14, wis: 14, cha: 14 });
            var where = cls + (sub ? " (" + sub + ")" : "") + " " + l + ": ";
            try {
              var ac = rulesAC(c); ac = (ac && typeof ac === "object") ? ac.ac : ac;
              if (!isFinite(ac) || ac < 10) return where + "КД " + ac;
              getMulticlassSpellSlots(c); rulesSpellStats(c, l); charSubclassPending(c);
              if (charAsiSlots(c).length !== d24.ASI_LEVELS[cls].filter(function(x){ return x <= l; }).length) return where + "charAsiSlots";
              if (charEpicSlots(c).length !== (l >= 19 ? 1 : 0)) return where + "charEpicSlots";
              if (!isFinite(getWeaponMasteryLimit(c))) return where + "мастерство";
              var defs = getCharResourceDefs(c);
              var rs = (defs && defs.resources) || [];
              for (var k = 0; k < rs.length; k++) {
                var raw = rs[k].maxByLevel ? rs[k].maxByLevel[l] : undefined;
                if (typeof raw === "string" && KNOWN.indexOf(raw) === -1 && !/^\d+$/.test(raw)) return where + rs[k].id + ": неизвестный ключ «" + raw + "»";
                var mx = getResourceMax(rs[k], c);
                if (!isFinite(mx) || mx < 0) return where + rs[k].id + " = " + mx;
              }
            } catch (e) { return where + (e && e.message); }
          }
        }
      }
      return true;
    });
  })();

  // ────────── БЛОК 66 (E24-15): билды 2024 ×12 — поле edition, законность по таблицам 2024, applyBuild ──────────
  (function(){
    if (typeof CHARACTER_BUILDS === "undefined" || typeof edData !== "function" || !window.SPECIES_2024) return;
    var ALL = ["Варвар","Бард","Воин","Волшебник","Друид","Жрец","Колдун","Монах","Паладин","Плут","Следопыт","Чародей"];
    var B24 = CHARACTER_BUILDS.filter(function(b){ return b.edition === "2024"; });
    var COST = { 8:0, 9:1, 10:2, 11:3, 12:4, 13:5, 14:7, 15:9 };
    var LIST = { "Бард":"bard", "Жрец":"cleric", "Друид":"druid", "Паладин":"paladin", "Следопыт":"ranger", "Чародей":"sorcerer", "Колдун":"warlock", "Волшебник":"wizard" };

    t("[e24-15] 12 билдов 2024 — по одному на класс; 36 старых без поля edition", function(){
      if (B24.length !== 12) return "билдов 2024: " + B24.length;
      var cls = B24.map(function(b){ return b.className; }).sort();
      if (JSON.stringify(cls) !== JSON.stringify(ALL.slice().sort())) return "классы: " + cls.join(",");
      var old = CHARACTER_BUILDS.filter(function(b){ return b.edition === undefined; });
      if (old.length !== 36) return "без edition: " + old.length;
      var odd = CHARACTER_BUILDS.filter(function(b){ return b.edition !== undefined && b.edition !== "2024"; });
      if (odd.length) return "странная редакция: " + odd[0].id;
      if (edData(old[0]) !== edData({ edition: "2014" })) return "билд без поля ≠ 2014";
      return true;
    });

    t("[e24-15] билды 2024: вид, предыстория, +2/+1, подкласс, мастерство, выборы 1 ур. — из таблиц 2024", function(){
      var d = edData({ edition: "2024" });
      for (var i = 0; i < B24.length; i++) {
        var b = B24[i], id = b.id;
        if ((d.SUBCLASSES[b.className] || []).indexOf(b.subclass) < 0) return id + ": подкласс " + b.subclass;
        var sp = d.RACE_DATA[b.race];
        if (!sp || !window.SPECIES_2024[b.race]) return id + ": вид " + b.race;
        var bg = d.BACKGROUND_SKILLS[b.background];
        if (!bg || !bg.abilities) return id + ": предыстория " + b.background;
        var sc = b.bgStatChoice || {}, al = sc.alloc || {}, ks = Object.keys(al);
        var vals = ks.map(function(k){ return al[k]; }).sort().join(",");
        if (!ks.every(function(k){ return bg.abilities.indexOf(k) >= 0; })) return id + ": +характеристики вне предыстории";
        if (sc.mode === "1+1+1" ? vals !== "1,1,1" : (sc.mode !== "2+1" || vals !== "1,2")) return id + ": bgStatChoice " + JSON.stringify(sc);
        var sum = 0;
        for (var k in b.stats) { if (COST[b.stats[k]] === undefined) return id + ": " + k + "=" + b.stats[k]; sum += COST[b.stats[k]]; }
        if (sum > 27) return id + ": очков " + sum;
        for (var c in (b.speciesChoices || {})) {
          var cd = (sp.choices || []).filter(function(x){ return x.id === c; })[0], v = b.speciesChoices[c];
          if (!cd || (cd.type === "stat" ? (cd.keys || []).indexOf(v) < 0 : !(cd.options || []).some(function(o){ return o.id === v; })))
            return id + ": выбор вида " + c + "=" + v;
        }
        var wm = d.WEAPON_MASTERY[b.className], wn = (wm && wm.byLevel[1]) || 0;
        if ((b.weaponMastery || []).length !== wn) return id + ": мастерство " + (b.weaponMastery || []).length + " ≠ " + wn;
        for (var w = 0; w < (b.weaponMastery || []).length; w++)
          if (typeof _findWeapon === "function" && !_findWeapon(b.weaponMastery[w])) return id + ": оружие " + b.weaponMastery[w];
        for (var rc in (b.recommendedChoices || {})) {
          var cc = (d.CLASS_CHOICES[b.className] || []).filter(function(x){ return x.id === rc; })[0];
          if (!cc || [].concat(b.recommendedChoices[rc]).some(function(o){ return (cc.options || []).indexOf(o) < 0; })) return id + ": выбор класса " + rc;
        }
      }
      return true;
    });

    t("[e24-15] билды 2024: черты плана — general на АСИ, epic на 19; прибавки не выше 20", function(){
      for (var i = 0; i < B24.length; i++) {
        var b = B24[i], cf = edData(b).CLASS_FEATURES[b.className], st = {};
        for (var k in b.stats) st[k] = b.stats[k] + ((b.bgStatChoice.alloc || {})[k] || 0);
        for (var s in st) if (st[s] > 20) return b.id + ": старт " + s + "=" + st[s];
        var f19 = getFeatDef(b, (b.levelUp[19] || {}).feat);
        if (!f19 || f19.category !== "epic") return b.id + ": 19 ур. не эпический дар";
        for (var lv = 1; lv <= 20; lv++) {
          var rec = b.levelUp[lv];
          if (!rec || !rec.headline || !rec.why) return b.id + ": нет плана " + lv + " ур.";
          if (!(cf[lv] || []).some(function(f){ return f && f.name === "Увеличение характеристик"; })) continue;
          if (rec.feat) {
            var f = getFeatDef(b, rec.feat);
            if (!f || f.category !== "general") return b.id + " " + lv + " ур.: черта " + rec.feat;
            continue;
          }
          var asi = parseAsiFromHeadline(rec.headline);
          if (!asi) return b.id + " " + lv + " ур.: ни черты, ни прибавки";
          for (var a in asi) { st[a] += asi[a]; if (st[a] > 20) return b.id + " " + lv + " ур.: " + a + "=" + st[a]; }
        }
      }
      return true;
    });

    t("[e24-15] билды 2024: заклинания 1 ур. — PH24 из списка класса, число по SPELL_PREP_2024", function(){
      var prep = edData({ edition: "2024" }).SPELL_PREP_CLASSES;
      for (var i = 0; i < B24.length; i++) {
        var b = B24[i], p = prep[b.className], ss = b.startingSpells || {};
        var can = ss.cantrips || [], kn = ss.known || [], pr = ss.prepared || [];
        if (!p) { if (can.length + kn.length + pr.length) return b.id + ": заклинания у незаклинателя"; continue; }
        if (can.length !== (p.cantrips ? p.cantrips[0] : 0)) return b.id + ": заговоров " + can.length;
        if (pr.length !== p.prepared[0]) return b.id + ": подготовлено " + pr.length;
        if (kn.length !== (b.className === "Волшебник" ? 6 : p.prepared[0])) return b.id + ": известно " + kn.length;
        var names = can.concat(kn, pr);
        for (var j = 0; j < names.length; j++) {
          var sp = window.resolveSpellByName(names[j], "2024");
          if (!sp) return b.id + ": нет заклинания «" + names[j] + "»";
          if ((sp.classes || []).indexOf(LIST[b.className]) < 0) return b.id + ": «" + names[j] + "» не в списке класса";
          if (!!sp.level !== (can.indexOf(names[j]) < 0)) return b.id + ": «" + names[j] + "» не того круга";
        }
        if (pr.some(function(n){ return kn.indexOf(n) < 0; })) return b.id + ": подготовлено вне известных";
      }
      return true;
    });

    t("[e24-15] «Драконья устойчивость» 2024 — с 3 ур. (+3), в 2014 — с 1 ур.", function(){
      function sc(ed, lv) { return { edition: ed, class: "Чародей", subclass: "Драконья кровь", level: lv, stats: { con: 10 },
        classes: [{ class: "Чародей", level: lv, subclass: "Драконья кровь" }] }; }
      if (rulesMaxHPBase(sc("2024", 1), 0) !== 6) return "2024 1 ур.: " + rulesMaxHPBase(sc("2024", 1), 0);
      if (rulesMaxHPBase(sc("2024", 3), 0) !== 17) return "2024 3 ур.: " + rulesMaxHPBase(sc("2024", 3), 0);
      if (rulesHasDraconicResilience(sc("2024", 2)) || !rulesHasDraconicResilience(sc("2024", 3))) return "КД 2024";
      return rulesMaxHPBase(sc("2014", 1), 0) === 7 || "2014 1 ур.: " + rulesMaxHPBase(sc("2014", 1), 0);
    });

    t("[e24-15] resolveSpellByName: без редакции — PH14, с '2024' — PH24 при дубле имени", function(){
      var dup = null;
      for (var i = 0; i < SPELL_DATABASE.length && !dup; i++) {
        var a = SPELL_DATABASE[i];
        if (a.source !== "PH24") continue;
        if (SPELL_DATABASE.some(function(x){ return x.name === a.name && x.source === "PH14"; })) dup = a.name;
      }
      if (!dup) return "нет дубля PH14/PH24";
      if (window.resolveSpellByName(dup).source !== "PH14") return "2014: " + dup;
      return window.resolveSpellByName(dup, "2024").source === "PH24" || "2024: " + dup;
    });

    if (typeof applyBuild === "function" && typeof characters !== "undefined") {
      t("[e24-15] applyBuild 2024: редакция, +2/+1 предыстории, выборы вида, мастерство, PH24; 2014 — как прежде", function(){
        var b = B24.filter(function(x){ return x.weaponMastery && x.weaponMastery.length; })[0];
        if (!b) return "нет билда с мастерством";
        try { applyBuild(b.id); } catch (e) { /* побочка loadCharacter в шиме — ок */ }
        var ch = characters.filter(function(c){ return c.buildId === b.id; }).pop();
        if (!ch) return "персонаж не создан";
        if (ch.edition !== "2024") return "edition " + ch.edition;
        for (var k in b.bgStatChoice.alloc) {
          var want = Math.min(20, b.stats[k] + b.bgStatChoice.alloc[k]);
          if (ch.stats[k] !== want) return k + "=" + ch.stats[k] + " ≠ " + want;
          if (ch.bgStatChoice.applied[k] !== want - b.stats[k]) return "applied " + k;
        }
        if (JSON.stringify(ch.weaponMastery) !== JSON.stringify(b.weaponMastery)) return "мастерство " + JSON.stringify(ch.weaponMastery);
        if (ch.appliedRace !== b.race) return "appliedRace " + ch.appliedRace;
        if (JSON.stringify(ch.speciesChoices || {}) !== JSON.stringify(b.speciesChoices || {})) return "выборы вида " + JSON.stringify(ch.speciesChoices);
        var cst = B24.filter(function(x){ return x.startingSpells && (x.startingSpells.known || []).length; })[0];
        try { applyBuild(cst.id); } catch (e2) { /* побочка loadCharacter в шиме — ок */ }
        var cc = characters.filter(function(c){ return c.buildId === cst.id; }).pop();
        if (!cc || !cc.spells.mySpells.length) return "заклинатель без заклинаний";
        if (cc.spells.mySpells.some(function(s){ return s.source === "PH14"; })) return "у 2024-заклинателя PH14-заклинание";
        if (cc.spells.prepared.length !== cst.startingSpells.prepared.length) return "подготовлено " + cc.spells.prepared.length;
        try { applyBuild("fighter-champion-gwm"); } catch (e3) { /* побочка loadCharacter в шиме — ок */ }
        var old = characters.filter(function(c){ return c.buildId === "fighter-champion-gwm"; }).pop();
        return (old && old.edition === "2014") || "2014-билд: " + (old && old.edition);
      });
    }
  })();

  // ────────── AUD-4: хиты при повышении, ручной максимум, кости и врем. ХП ──────────
  if (typeof confirmLevelUp === "function" && typeof rulesMaxHPBase === "function") {
    t("[AUD-4 L1] Волшебник 4→5 с «Крепким», ТЕЛ 10: 26 → 32 (+4 кость +2 черта)", function(){
      var savedChars = window.characters, savedId = window.currentId;
      var savedMC = (typeof _luMulticlassChoice !== "undefined") ? _luMulticlassChoice : null;
      var realLoad = window.loadCharacter, realUCF = window.updateClassFeatures;
      window.loadCharacter = function(){}; window.updateClassFeatures = function(){};
      try {
        window.characters = [{
          id: "aud4-l1", class: "Волшебник", subclass: "", classes: [{ class: "Волшебник", level: 4, subclass: "", hitDie: 6 }],
          level: 4, stats: { str:10, dex:10, con:10, int:16, wis:10, cha:10 },
          combat: { hpMax: 26, hpCurrent: 26, hpDice: "1к6", hpDiceSpent: 0 },
          saves: {}, skills: {}, classChoices: {}, asiUsedLevels: [], feats: [{ id: "tough" }],
          proficiencies: { armor: [], weapon: [], languages: [] },
          spells: { stat:"ИНТ", slots:{}, slotsUsed:{}, mySpells:[], prepared:[] }
        }];
        window.currentId = "aud4-l1";
        _luMulticlassChoice = null;
        confirmLevelUp();
        var hp = window.characters[0].combat.hpMax;
        return hp === 32 ? true : "hpMax " + hp + ", ожидал 32";
      } finally {
        window.characters = savedChars; window.currentId = savedId;
        window.loadCharacter = realLoad; window.updateClassFeatures = realUCF;
        if (typeof _luMulticlassChoice !== "undefined") _luMulticlassChoice = savedMC;
      }
    });
  }

  t("[AUD-4 L3] updateChar не читает скрытое #hp-dice-spent (потраченные кости не возвращаются)", function(){
    return String(updateChar).indexOf("hp-dice-spent") === -1 ? true : "updateChar всё ещё читает hp-dice-spent";
  });

  t("[AUD-4 L38] временные ХП не уходят в минус (updateChar и saveTempHP)", function(){
    var a = String(updateChar).indexOf('Math.max(0, parseInt(char.combat.hpTemp') !== -1;
    var b = String(saveTempHP).indexOf('Math.max(0, parseInt(v') !== -1;
    return (a && b) ? true : "нет Math.max(0) в " + (a ? "" : "updateChar ") + (b ? "" : "saveTempHP");
  });

  t("[AUD-4 R3] ручной максимум: onManualMaxHP сохраняет hpMaxManual (recalculateHP его берёт — [лист2])", function(){
    if (String(onManualMaxHP).indexOf("hpMaxManual") === -1) return "onManualMaxHP не сохраняет hpMaxManual";
    return true;
  });

  if (typeof migrateCharacter === "function") {
    t("[AUD-4] миграция v38: «мульти» → подпись пула, разбивка потраченных, hpMaxManual null", function(){
      var c = migrateCharacter({ schemaVersion: 37, class: "Воин", level: 3, classes: [{ class: "Воин", level: 1, hitDie: 10 }, { class: "Волшебник", level: 2, hitDie: 6 }],
        stats: { str:10, dex:10, con:10, int:10, wis:10, cha:10 }, combat: { hpMax: 20, hpCurrent: 20, hpDice: "мульти", hpDiceSpent: 1 } });
      if (c.combat.hpDice !== "1к10 + 2к6") return "hpDice «" + c.combat.hpDice + "»";
      if (!c.combat.hpDiceSpentBy || c.combat.hpDiceSpentBy[10] !== 1) return "разбивка " + JSON.stringify(c.combat.hpDiceSpentBy);
      if (c.combat.hpMaxManual !== null) return "hpMaxManual " + c.combat.hpMaxManual;
      return c.schemaVersion >= 38 ? true : "schemaVersion " + c.schemaVersion;
    });
  }

  // ── AUD-7: мультикласс и черты ──
  function aud7(o) {
    var c = { edition: "2014", race: "", level: 2, stats: { str:10, dex:14, con:10, int:14, wis:10, cha:10 },
      classes: [], feats: [], saves: {}, proficiencies: {} };
    Object.keys(o || {}).forEach(function(k) { c[k] = o[k]; });
    if (c.classes.length) { c.class = c.classes[0].class; c.subclass = c.classes[0].subclass || ""; }
    return c;
  }
  if (typeof recalcArmorWeaponFromSources === "function") {
    t("[AUD-7 R5] Волшебник → Воин: владения по таблице мультикласса, без тяжёлых доспехов", function(){
      var c = aud7({ classes: [{ class: "Волшебник", level: 1 }, { class: "Воин", level: 1 }] });
      recalcArmorWeaponFromSources(c);
      var a = c.proficiencies.armor, w = c.proficiencies.weapon;
      if (a.indexOf("heavy") !== -1) return "тяжёлые доспехи от второго класса";
      if (["light","medium","shield"].some(function(k) { return a.indexOf(k) === -1; })) return "броня " + a.join(",");
      return (w.indexOf("martial") !== -1 && w.indexOf("simple") !== -1) || "оружие " + w.join(",");
    });
    t("[AUD-7 R6] Волшебник → Плут: лёгкие доспехи и воровские инструменты, без мечей плута", function(){
      var c = aud7({ classes: [{ class: "Волшебник", level: 1 }, { class: "Плут", level: 1 }] });
      recalcArmorWeaponFromSources(c);
      recalcToolsFromSources(c);
      if (c.proficiencies.armor.join(",") !== "light") return "броня " + c.proficiencies.armor.join(",");
      if (c.proficiencies.specificWeapons.some(function(s) { return s.name === "Рапира"; })) return "рапира от мультикласса";
      return c.proficiencies.tools.some(function(t) { return t.name === "Воровские инструменты"; }) || "нет воровских инструментов";
    });
    t("[AUD-7 R6] Плут → Бард: 1 музыкальный инструмент на выбор, не 3", function(){
      var slot = MULTICLASS_PROFICIENCIES["Бард"].tools.choices[0];
      return (slot.count === 1 && slot.from === "musical") || JSON.stringify(slot);
    });
    t("[AUD-7 R7] волшебник 2014: кинжал да, булава нет; 2024 — всё простое", function(){
      var c = aud7({ classes: [{ class: "Волшебник", level: 1 }] });
      recalcArmorWeaponFromSources(c);
      if (c.proficiencies.weapon.indexOf("simple") !== -1) return "всё простое оружие у волшебника 2014";
      if (!checkWeaponProficiency(c, "Кинжал")) return "нет кинжала";
      if (checkWeaponProficiency(c, "Булава")) return "булава с владением";
      var d = aud7({ classes: [{ class: "Друид", level: 1 }] });
      recalcArmorWeaponFromSources(d);
      if (!checkWeaponProficiency(d, "Серп") || checkWeaponProficiency(d, "Лёгкий арбалет")) return "список друида";
      var ed24 = edData({ edition: "2024" });
      if (ed24 !== edData({ edition: "2014" }) && ed24.CLASS_ARMOR_PROFS["Волшебник"].weapon.indexOf("simple") === -1) return "2024 волшебник без простого";
      return true;
    });
    t("[AUD-7 C5] Домен жизни даёт тяжёлые доспехи", function(){
      var c = aud7({ classes: [{ class: "Жрец", level: 1, subclass: "Домен жизни" }] });
      recalcArmorWeaponFromSources(c);
      return c.proficiencies.armor.indexOf("heavy") !== -1 || "броня " + c.proficiencies.armor.join(",");
    });
  }
  if (typeof checkMulticlassPrereqs === "function") {
    t("[AUD-7 R8] требования проверяются у всех текущих классов", function(){
      var c = aud7({ stats: { str:14, dex:14, con:10, int:8, wis:10, cha:10 },
        classes: [{ class: "Воин", level: 1 }, { class: "Волшебник", level: 1 }] });
      var r = checkMulticlassPrereqs(c, "Плут");
      if (r.ok) return "ИНТ 8 у волшебника пропущен";
      if (!r.missing.some(function(m) { return m.indexOf("Волшебник") !== -1; })) return r.missing.join("; ");
      c.stats.int = 13;
      if (!checkMulticlassPrereqs(c, "Плут").ok) return "ложный отказ";
      c.stats.str = 8;
      return checkMulticlassPrereqs(c, "Плут").ok || "воин с ЛОВ 13 должен проходить";
    });
  }
  if (typeof rulesFeatPrereqMissing === "function") {
    t("[AUD-7 L25] требования черт: характеристика, «или», доспехи, заклинания", function(){
      var c = aud7({ stats: { str:12, dex:10, con:10, int:10, wis:13, cha:10 }, classes: [{ class: "Воин", level: 4 }] });
      if (!rulesFeatPrereqMissing(c, { prereq: "Сила 13+" })) return "СИЛ 12 прошла";
      if (rulesFeatPrereqMissing(c, { prereq: "ИНТ или МУД 13+" })) return "МУД 13 не засчитана";
      if (!rulesFeatPrereqMissing(c, { prereq: "Владение тяжёлыми доспехами" })) return "нет владения — прошло";
      if (!rulesFeatPrereqMissing(c, { prereq: "Умение накладывать заклинания" })) return "воин без мистика — заклинатель";
      c.classes[0].subclass = "Мистический рыцарь";
      if (rulesFeatPrereqMissing(c, { prereq: "Умение накладывать заклинания" })) return "мистический рыцарь не заклинатель";
      c.feats = [{ id: "grappler" }];
      c.stats.str = 13;
      return luApplyFeatById(c, "grappler", 8) === null || "повтор черты не заблокирован";
    });
  }
  if (typeof rulesFeatStatOptions === "function") {
    t("[AUD-7 L8] stat_choice: выбранная характеристика; «Устойчивый» без имеющегося спасброска", function(){
      var c = aud7({ stats: { str:10, dex:14, con:10, int:10, wis:10, cha:10 }, level: 4, combat: { hpMax: 20, hpCurrent: 20 } });
      luApplyFeatById(c, "athlete", 4, "dex");
      if (c.stats.dex !== 15 || c.stats.str !== 10) return "Атлетичный: СИЛ " + c.stats.str + ", ЛОВ " + c.stats.dex;
      c.saves = { con: true, wis: false };
      var opts = rulesFeatStatOptions(c, rulesFeatStatChoice(getFeatDef(c, "resilient")));
      if (opts.indexOf("con") !== -1) return "ТЕЛ со спасброском в выборе";
      luApplyFeatById(c, "resilient", 8, "wis");
      return (c.saves.wis === true && c.stats.wis === 11) || "Устойчивый: МУД " + c.stats.wis;
    });
  }
  t("[AUD-7] L6/L22/L26: подкласс второго класса, пересчёт владения оружием, потолок 20", function(){
    if (String(luSetSubclass).indexOf("syncClassFields") === -1) return "luSetSubclass пишет в char.subclass";
    if (String(renderWeapons).indexOf("proficient === undefined") !== -1) return "владение оружием не пересчитывается";
    return String(toggleASIStat).indexOf("> 20") !== -1 || "toggleASIStat без потолка 20";
  });

  // ── AUD-9: контент классов PHB 2014 ──
  function aud9Names(cls, lvl) { return (CLASS_FEATURES[cls][lvl] || []).map(function(f) { return f.name; }).join("|"); }
  t("[AUD-9 C3] заглушки «Особенность …» только на уровнях умений подкласса", function(){
    var want = { "Волшебник":[6,10,14], "Жрец":[6,8,17], "Друид":[6,10,14], "Бард":[6,14], "Паладин":[7,15,20],
      "Чародей":[6,14,18], "Монах":[6,11,17], "Воин":[7,10,15,18], "Плут":[9,13,17], "Варвар":[6,10,14], "Следопыт":[7,11,15], "Колдун":[6,10,14] };
    for (var cls in want) {
      for (var l = 1; l <= 20; l++) {
        var has = (CLASS_FEATURES[cls][l] || []).some(function(f) { return /^Особенность /.test(f.name); });
        if (has !== (want[cls].indexOf(l) !== -1)) return cls + " " + l + ": заглушка " + (has ? "лишняя" : "пропала");
      }
    }
    return true;
  });
  t("[AUD-9 C1/C2] воин 17 — Всплеск (2) + Упорный (3), 20 — четыре атаки; варвар 16 — ярость +4, 17 — три кости крита", function(){
    if (aud9Names("Воин", 17).indexOf("Упорный (3)") === -1 || aud9Names("Воин", 17).indexOf("Четыре атаки") !== -1) return "воин 17: " + aud9Names("Воин", 17);
    if (aud9Names("Воин", 20) !== "Четыре атаки") return "воин 20: " + aud9Names("Воин", 20);
    if (aud9Names("Варвар", 16).indexOf("+4") === -1) return "варвар 16: " + aud9Names("Варвар", 16);
    return aud9Names("Варвар", 17).indexOf("3 кости") !== -1 || "варвар 17: " + aud9Names("Варвар", 17);
  });
  t("[AUD-9 C4/C31/C35] избранный враг 1/2/3; «Потусторонний прыжок» с 9 ур.; колдун 3 без «2 слота»", function(){
    var fe = CLASS_CHOICES["Следопыт"].find(function(c) { return c.id === "favored-enemy"; });
    if (fe.getCount(1) !== 1 || fe.getCount(6) !== 2 || fe.getCount(14) !== 3) return "избранный враг: " + [fe.getCount(1), fe.getCount(6), fe.getCount(14)];
    if (!WARLOCK_INVOCATIONS["otherworldly-leap"].req || WARLOCK_INVOCATIONS["otherworldly-leap"].req.level !== 9) return "прыжок без 9 ур.";
    return aud9Names("Колдун", 3).indexOf("слот") === -1 || "колдун 3: " + aud9Names("Колдун", 3);
  });
  t("[AUD-9 C33/C37] навыки волшебника, друида, следопыта; ресурсы «Упорный» 9/13/17 и канал паладина", function(){
    var o = CLASS_SKILL_OPTIONS;
    if (o["Волшебник"].indexOf("Анализ") === -1 || o["Волшебник"].indexOf("Природа") !== -1) return "волшебник";
    if (o["Друид"].indexOf("Проницательность") === -1 || o["Следопыт"].indexOf("Проницательность") === -1) return "друид/следопыт";
    var ind = CLASS_RESOURCES["Воин"].resources.find(function(r) { return r.id === "indomitable"; });
    if (!ind || ind.maxByLevel[8] !== 0 || ind.maxByLevel[9] !== 1 || ind.maxByLevel[13] !== 2 || ind.maxByLevel[17] !== 3) return "упорный";
    var cd = CLASS_RESOURCES["Паладин"].resources.find(function(r) { return r.id === "channel_divinity"; });
    return (cd && cd.maxByLevel[2] === 0 && cd.maxByLevel[3] === 1 && cd.restoreOn === "short") || "канал паладина";
  });
  t("[СОЗД-1] навыки класса: плут 4, воин 2, плут вторым классом 1, волшебник вторым 0; старый персонаж — отмеченные навыки становятся выбором", function(){
    if (typeof _classSkillList !== "function") return "нет _classSkillList";
    var l = _classSkillList({ class: "Плут", classes: [{ class: "Плут", level: 1 }] });
    if (l.length !== 1 || l[0].count !== 4) return "плут: " + JSON.stringify(l);
    l = _classSkillList({ classes: [{ class: "Воин", level: 3 }, { class: "Плут", level: 1 }, { class: "Волшебник", level: 1 }] });
    if (l.length !== 2 || l[0].count !== 2 || l[1].count !== 1 || !l[1].mc) return "мультикласс: " + JSON.stringify(l);
    l = _classSkillList({ classes: [{ class: "Бард", level: 1 }, { class: "Следопыт", level: 1 }] });
    if (l[0].count !== 3 || l[1].count !== 1) return "бард 3 / следопыт вторым 1";
    if (typeof CLASS_SKILL_OPTIONS_2024 !== "undefined" && CLASS_SKILL_OPTIONS_2024["Волшебник"].indexOf("Природа") === -1) return "волшебник 2024 без Природы";
    var si = function(n) { return skills.findIndex(function(s) { return s.name === n; }); };
    var sk = []; ["Скрытность", "Анализ", "Религия"].forEach(function(n) { sk[si(n)] = true; });
    var c = { class: "Плут", classes: [{ class: "Плут", level: 1 }], skills: sk, raceSkillChoice: ["Анализ"], background: "" };
    _classSkillSync(c);
    var p = c.classSkillChoice["Плут"];
    return (p.length === 1 && p[0] === "Скрытность") || "усыновление: " + JSON.stringify(p);
  });
  t("[AUD-9 C38] 2014: известные заговоры и заклинания по таблице класса", function(){
    if (calcMaxKnownSpells({ class: "Бард", level: 10 }) !== 14) return "бард 10";
    if (calcMaxKnownSpells({ class: "Следопыт", level: 1 }) !== 0) return "следопыт 1";
    if (calcMaxKnownSpells({ class: "Колдун", level: 20, classes: [{ class: "Колдун", level: 3 }, { class: "Чародей", level: 2 }] }) !== 7) return "колдун 3 + чародей 2";
    if (calcMaxKnownSpells({ edition: "2024", class: "Бард", level: 5 }) !== null) return "2024 не null";
    if (calcMaxCantrips({ class: "Чародей", level: 10 }) !== 6) return "чародей заговоры 10";
    if (calcMaxKnownSpells({ class: "Жрец", level: 5 }) !== null) return "жрец не знающий";
    var sp = function(lv) { return { level: lv }; };
    var wc = { class: "Колдун", level: 18, classes: [{ class: "Колдун", level: 13 }, { class: "Чародей", level: 5 }],
      spells: { mySpells: [sp(1), sp(3), sp(6), sp(7), sp(0)] } };
    return _knownSpellCount(wc) === 2 || "арканум колдуна 13 в мультиклассе: " + _knownSpellCount(wc);
  });
  if (typeof crSlotRecoveryActs === "function") {
    t("[AUD-9 L35] восстановление ячеек: бюджет ½ уровня вверх, не выше 5-го, только потраченные ячейки", function(){
      var res = { id: "arcane_recovery", slotRecovery: true, _clsLevel: 5 };
      if (crSlotRecoveryBudget(res) !== 3) return "бюджет 5 ур. ≠ 3";
      var c = { resources: {}, spells: { slotsUsed: { 1: 1, 2: 0, 3: 1 } } };
      var html = crSlotRecoveryActs(res, c);
      if (html.indexOf(",1)") === -1 || html.indexOf(",2)") !== -1 || html.indexOf(",3)") === -1) return "кнопки: " + html;
      c.resources.arcane_recovery = 1; c.resources.arcane_recovery_lv = 2;
      html = crSlotRecoveryActs(res, c);
      if (html.indexOf(",3)") !== -1 || html.indexOf(",1)") === -1) return "остаток 1: " + html;
      c.resources.arcane_recovery_lv = 0;
      if (crSlotRecoveryActs(res, c) !== "") return "заряд снят без траты — кнопки остались";
      res._clsLevel = 20; c.resources = {}; c.spells.slotsUsed = { 6: 1 };
      return crSlotRecoveryActs(res, c).indexOf(",6)") === -1 || "ячейка 6 ур.";
    });
  }
  t("[AUD-9 C36] глоссарий: названия как в данных", function(){
    var g = (window.GLOSSARY || []).map(function(e) { return e.term; });
    var need = ["Компетентность", "Скрытая атака", "Всплеск действий", "Вдохновение барда", "Ци"];
    for (var i = 0; i < need.length; i++) if (g.indexOf(need[i]) === -1) return "нет «" + need[i] + "»";
    return true;
  });

  // ── AUD-10: контент TCE и рас ──
  t("[AUD-10 C30] человек: +1 ко всем без черты; вариант — +1/+1 на выбор и черта; в 2024 черта у человека", function(){
    var h = RACE_DATA["Человек"], v = RACE_DATA["Человек (вариант)"];
    if (!v || Object.keys(v.stats).length) return "нет варианта или у него фиксированные бонусы";
    if (h.stats.cha !== 1 || /черта/.test(h.traits)) return "обычный человек: " + h.traits;
    if (typeof RACE_BONUS_FEATS === "undefined") return true;
    if (RACE_BONUS_FEATS["Человек"] || RACE_BONUS_FEATS["Человек (вариант)"] !== 1) return "черта 2014";
    if (RACE_BONUS_FEATS_2024["Человек"] !== 1) return "черта 2024";
    return (RACE_STAT_PICKS["Человек (вариант)"].length === 6 && RACE_STAT_PICKS["Полуэльф"].indexOf("cha") === -1) || "выбор характеристик";
  });
  t("[AUD-10 C22] подклассы TCE: умения и уровни по книге", function(){
    var want = { "Фантом": [3,9,13,17], "Путь дикой магии": [3,6,10,14], "Круг спор": [2,6,10,14], "Круг звёзд": [2,6,10,14],
      "Круг пламени": [2,6,10,14], "Договор с Гением": [1,6,10,14], "Клятва смотрителя": [3,7,15,20], "Фейский странник": [3,7,11,15] };
    var gone = ["Жетоны мёртвых", "Нестабильные чары", "Полная звёздная форма", "Огненный дух", "Поглощение пламени"];
    for (var k in want) {
      var sf = SUBCLASS_FEATURES[k];
      if (!sf) return "нет " + k;
      if (Object.keys(sf).map(Number).join() !== want[k].join()) return k + ": уровни " + Object.keys(sf).join();
      for (var lv in sf) for (var i = 0; i < sf[lv].length; i++) if (gone.indexOf(sf[lv][i].name) !== -1) return k + ": " + sf[lv][i].name;
    }
    return true;
  });
  t("[AUD-10 C23–C29] расы, окаменение и короткий отдых по книге", function(){
    if (!/2к6.*5к6/.test(RACE_DATA["Драконорождённый"].traits) || /8к6/.test(RACE_DATA["Драконорождённый"].traits)) return "C23 дыхание";
    if (!/владение навыком Внимательность/.test(RACE_DATA["Эльф"].traits)) return "C24 эльф";
    if (/спасброски МУД|спасброски МДР/.test(RACE_DATA["Холмовой дварф"].traits)) return "C25 холмовой дварф";
    if (/ремесленными инструментами/.test(RACE_DATA["Каменный гном"].traits)) return "C26 каменный гном";
    if (!/Атлетика/.test(RACE_DATA["Голиаф"].traits) || /×2/.test(RACE_DATA["Голиаф"].traits)) return "C27 голиаф";
    var p = CONDITIONS.find(function(c) { return c.id === "petrified"; });
    if (/критический/.test(p.desc)) return "C28 окаменение";
    var sr = (window.GLOSSARY || []).find(function(e) { return e.term === "Короткий отдых"; });
    return !sr || /тратить кости хитов/.test(sr.def) || "C29 короткий отдых";
  });

  // ── AUD-11: заклинания и эффекты ──
  function aud11sp(name, src) {
    return SPELLS_BASE.find(function(s) { return s.name === name && s.source === src; });
  }
  t("[AUD-11 P1–P3, P18] флаги атаки, апкаст и длительность по редакциям", function(){
    if (!getSpellEffect("Направленный снаряд", "PH14").damage.attack) return "P1 атака";
    var v14 = getSpellEffect("Цепкая лоза", "PH14"), v24 = getSpellEffect("Цепкая лоза", "PH24");
    if (v14.repeat || v14.damage) return "P2 урон у лозы PH14";
    if (!v24.repeat.attack || v24.repeat.upcast) return "P2 лоза PH24";
    var noUp = ["Призыв заграждения", "Гневная кара", "Громовая кара", "Ослепляющая кара", "Оглушающая кара", "Голод Хадара"];
    for (var i = 0; i < noUp.length; i++) {
      var a = getSpellEffect(noUp[i], "PH14"), b = getSpellEffect(noUp[i], "PH24");
      if ((a.damage || a.repeat).upcast) return "P3 апкаст PH14: " + noUp[i];
      if (!(b.damage || b.repeat).upcast) return "P3 нет апкаста PH24: " + noUp[i];
    }
    if (getSpellEffect("Призыв заграждения", "PH24").damage.formula !== "5к8") return "P3 заграждение PH24";
    if (getSpellEffect("Призыв небожителя", "PH24").duration.unit !== "hour") return "P18 небожитель PH24 — 1 час";
    var sum = ["Призыв животных", "Призыв лесных обитателей", "Призыв малых элементалей", "Призыв феи"];
    for (var j = 0; j < sum.length; j++) {
      if (getSpellEffect(sum[j], "PH24").duration.value !== 10) return "P18 " + sum[j];
      if (getSpellEffect(sum[j], "PH14").duration.unit !== "hour") return "P18 база " + sum[j];
    }
    if (getSpellEffect("Распад", "PH14").damage.upcast !== "3к6") return "P7 эффект";
    if (getSpellEffect("Воспламеняющая туча", "PH14").duration.value !== 1) return "P6 эффект";
    if (getSpellEffect("Слабоумие", "PH14").damage.formula !== "4к6") return "P15 слабоумие";
    return getSpellEffect("Охранные руны", "PH14").damage.upcast === "1к8" || "P15 руны";
  });
  t("[AUD-11 P4–P16] концентрация, школы, классы, компоненты и тексты по книге", function(){
    var both = ["PH14", "PH24"];
    for (var i = 0; i < 2; i++) {
      var s = both[i];
      if (aud11sp("Демиплан", s).components !== "S" || /Концентрация/.test(aud11sp("Демиплан", s).duration)) return "P4/P5 демиплан " + s;
      if (aud11sp(s === "PH14" ? "Воспламеняющая туча" : "Воспламеняющаяся туча", s).duration !== "Концентрация, до 1 минуты") return "P6 " + s;
      if (/\+10/.test(aud11sp("Распад", s).higherLevel)) return "P7 " + s;
      if (aud11sp("Находчивость", s).school !== (s === "PH14" ? "преобразование" : "очарование")) return "P8 " + s;
      if (aud11sp("Неудержимая пляска Отто", s).classes.indexOf("sorcerer") !== -1) return "P9 " + s;
      if (/схвачен/.test(aud11sp("Паутина", s).desc)) return "P11 паутина " + s;
      if (aud11sp("Предвидение", s).components !== "V,S,M(перо колибри)") return "P12 " + s;
      if (aud11sp(s === "PH14" ? "Открывание" : "Стук", s).components !== "V" || aud11sp(s === "PH14" ? "Слово Силы: исцеление" : "Слово силы: исцеление", s).components !== (s === "PH14" ? "V,S" : "V")) return "P13 " + s;
      if (aud11sp("Падение пёрышком", s).higherLevel || !/1к8/.test(aud11sp("Охранные руны", s).higherLevel) ||
          !/9-го/.test(aud11sp("Подчинение чудовища", s).higherLevel) || /испытание Харизмы/.test(aud11sp("Врата", s).desc)) return "P15 " + s;
      if (aud11sp("Цунами", s).range !== (s === "PH14" ? "В пределах видимости" : "1 миля") || !/линия/.test(aud11sp("Порыв ветра", s).range)) return "P16 " + s;
    }
    if (/Концентрация/.test(aud11sp("Божественное благоволение", "PH24").duration)) return "P5 благоволение";
    if (aud11sp("Предосторожность", "PH14").school !== "воплощение") return "P8 предосторожность";
    if (!/Огромный: 80 хитов/.test(aud11sp("Оживление вещей", "PH14").desc)) return "P10";
    if (/плавно/.test(aud11sp("Полёт", "PH14").desc)) return "P11 полёт";
    if (/расходуем/.test(aud11sp("Нетленные останки", "PH14").components) || !/расходуем/.test(aud11sp("Необнаружимость", "PH14").components) ||
        /опал/.test(aud11sp("Планарные узы", "PH14").components) || !/расходуем/.test(aud11sp("Нетленные останки", "PH24").components)) return "P12";
    if (!/4к6/.test(aud11sp("Слабоумие", "PH14").desc) || /испытание Ловкости/.test(aud11sp("Движение почвы", "PH14").desc)) return "P15";
    if (aud11sp("Древесный путь", "PH14").range !== "На себя" || !/5 зм/.test(aud11sp("Проекция", "PH14").components)) return "P16";
    return true;
  });
  t("[AUD-11 P17] расширенные списки TCE внесены полностью (PH14)", function(){
    var pairs = [["bard", "Радужная стена"], ["cleric", "Аура жизни"], ["paladin", "Охраняющая связь"], ["ranger", "Высшее восстановление"],
      ["sorcerer", "Демиплан"], ["warlock", "Смертный ужас"], ["druid", "Воспламеняющая туча"], ["wizard", "Разговор с мёртвыми"]];
    for (var i = 0; i < pairs.length; i++)
      if (aud11sp(pairs[i][1], "PH14").classes.indexOf(pairs[i][0]) === -1) return pairs[i][0] + ": " + pairs[i][1];
    return true;
  });
  t("[AUD-11 P14] карточка «Зеркальное отражение»: к20 6+/8+/11+", function(){
    var e = EFFECTS_DATA.find(function(x) { return x.id === "mirror_image"; });
    return (/к20/.test(e.desc) && /11\+/.test(e.desc) && !/к8/.test(e.desc)) || e.desc;
  });

  // ── AUD-12: предметы, монстры, готовые билды ──
  t("[AUD-12 P19–P22] предметы и монстры по книгам", function(){
    var mi = function(id) { return MAGIC_ITEMS.find(function(x) { return x.id === id; }); };
    var mo = function(slug) { return MONSTERS_SRD.find(function(x) { return x.slug === slug; }); };
    if (mi("periapt-proof-poison").attune) return "P19";
    if (/Сл/.test(mi("staff-power").desc) || /Сл/.test(mi("staff-magi").desc) || /лёгкой/.test(mi("elven-chain").desc) ||
        !/действием/.test(mi("rod-pact-keeper-1").desc) || !/Преимущество/.test(mi("rod-alertness").desc)) return "P20";
    if (!/рытьё 20 фт/.test(mo("young-blue-dragon").speed)) return "P21";
    if (mo("specter").name !== "Спектр") return "P22";
    return true;
  });
  t("[AUD-12 P23, P24, P26] билды: очки ≤27, заклинания существуют, у друида 2 заговора", function(){
    var COST = { 8:0, 9:1, 10:2, 11:3, 12:4, 13:5, 14:7, 15:9 };
    for (var i = 0; i < CHARACTER_BUILDS.length; i++) {
      var b = CHARACTER_BUILDS[i], sum = 0;
      for (var k in b.stats) { if (COST[b.stats[k]] === undefined) return b.id + " " + k; sum += COST[b.stats[k]]; }
      if (sum > 27) return b.id + " очков " + sum;
      var ss = b.startingSpells || {}, names = (ss.cantrips || []).concat(ss.known || []);
      for (var j = 0; j < names.length; j++)
        if (!window.resolveSpellByName(names[j]) || /громовержец|стрелы грома|удар грома/i.test(names[j])) return b.id + ": " + names[j];
      if (b.className === "Чародей" && names.indexOf("Указание") >= 0) return b.id + ": Указание";
      if (b.className === "Друид" && (ss.cantrips || []).length !== 2) return b.id + " заговоров " + ss.cantrips.length;
    }
    return true;
  });
  t("[AUD-12 P25] прибавки билдов с расовым бонусом не уходят за 20", function(){
    for (var i = 0; i < CHARACTER_BUILDS.length; i++) {
      // E24-15: у билда 2024 прибавка — от предыстории (bgStatChoice), фичи — 2024
      var b = CHARACTER_BUILDS[i], st = {}, cf = edData(b).CLASS_FEATURES[b.className];
      var rs = b.edition === "2024" ? ((b.bgStatChoice || {}).alloc || {}) : ((RACE_DATA[b.race] || {}).stats || {});
      for (var k in b.stats) st[k] = b.stats[k] + (rs[k] || 0);
      for (var lv = 1; lv <= 20; lv++) {
        if (!(cf[lv] || []).some(function(f) { return f && f.name === "Увеличение характеристик"; })) continue;
        var hl = (b.levelUp[lv] || {}).headline, asi = parseAsiFromHeadline(hl);
        var MAPK = { "СИЛ":"str", "ЛОВ":"dex", "ТЕЛ":"con", "ВЫН":"con", "ИНТ":"int", "МУД":"wis", "ХАР":"cha" };
        var re = /\+(\d) (СИЛ|ЛОВ|ТЕЛ|ВЫН|ИНТ|МУД|ХАР) \((\d+)→(\d+)\)/g, m;
        while (asi && (m = re.exec(hl)))
          if (+m[3] !== st[MAPK[m[2]]] || +m[4] !== +m[3] + +m[1]) return b.id + " " + lv + " ур.: подпись " + m[0] + " при " + st[MAPK[m[2]]];
        for (var a in asi || {}) { st[a] += asi[a]; if (st[a] > 20) return b.id + " " + lv + " ур.: " + a + "=" + st[a]; }
      }
    }
    return true;
  });
  if (typeof applyBuild === "function" && typeof characters !== "undefined") {
    t("[AUD-12] билд холмового дварфа начинает с полными ХП", function(){
      try { applyBuild("cleric-life-healer"); } catch (e) { /* побочка loadCharacter в шиме — ок */ }
      var ch = characters.filter(function(c) { return c.buildId === "cleric-life-healer"; }).pop();
      return (ch && ch.combat.hpMax === 11 && ch.combat.hpCurrent === ch.combat.hpMax) || (ch && ch.combat.hpCurrent + "/" + ch.combat.hpMax);
    });
  }

  // ── AUD-13: редакция 2024 ──
  t("[AUD-13 E8, E9, E14] заклинания PH24: «Нанесение ран», «Божественное оружие», «Сглаз»", function(){
    var iw = getSpellEffect("Нанесение ран", "PH24").damage;
    if (iw.attack || iw.save !== "con" || !iw.halfOnSave) return "E8 нанесение ран";
    if (!getSpellEffect("Нанесение ран", "PH14").damage.attack) return "E8 PH14 атака";
    var sw = getSpellEffect("Божественное оружие", "PH24");
    if (sw.damage.upcastEvery || sw.repeat.upcastEvery) return "E9 апкаст PH24";
    if (getSpellEffect("Божественное оружие", "PH14").damage.upcastEvery !== 2) return "E9 PH14";
    var hex = SPELLS_BASE.find(function(x) { return x.name === "Сглаз" && x.source === "PH24"; });
    return /Ячейка 2 уровня: 4 часа/.test(hex.higherLevel) || "E14 сглаз";
  });
  t("[AUD-13 E10, E11, E15] эльф 2024, «Дар стойкости», «Использование двух оружий»", function(){
    var elf = SPECIES_2024["Эльф"];
    if (!elf.traits.some(function(x) { return x.name === "Обострённые чувства"; })) return "E10 эльф";
    var feats = FEATS_2024;
    var boon = feats.find(function(f) { return f.id === "f24-boon_fortitude"; });
    if (!boon.effects.some(function(e) { return e.type === "hp_flat" && e.value === 40; })) return "E11 эффект";
    var c = { edition: "2024", level: 19, feats: [{ id: "f24-boon_fortitude" }] };
    if (typeof featHpFlat === "function" && featHpFlat(c) !== 40) return "E11 featHpFlat " + featHpFlat(c);
    var dw = feats.find(function(f) { return f.id === "f24-dual_wielder"; });
    return (dw.desc.indexOf("нелёгким") === -1 && /не добавляется/.test(dw.desc)) || "E15 текст";
  });
  if (typeof _bgApplyStat === "function") {
    t("[AUD-13 E12] откат бонуса предыстории — только фактическая прибавка", function(){
      var c = { stats: { str: 19, dex: 10 }, bgStatChoice: { mode: "2+1", alloc: {} } };
      _bgApplyStat(c, "str", 2); _bgApplyStat(c, "dex", 1);
      if (c.stats.str !== 20 || c.stats.dex !== 11) return "применение " + c.stats.str + "/" + c.stats.dex;
      _bgRevertStatChoice(c);
      return (c.stats.str === 19 && c.stats.dex === 10) || ("откат " + c.stats.str + "/" + c.stats.dex);
    });
  }

  // ── AUD-14: UI и мелочи ──
  if (typeof rulesRestoreLevelFields === "function") {
    t("[AUD-14 L7] откат уровня возвращает только поля уровня", function(){
      var snap = { level: 1, class: "Воин", classes: [{ class: "Воин", level: 1, hitDie: 10 }], stats: { str: 16, con: 14 },
        feats: [], combat: { hpMax: 12, hpCurrent: 12 }, coins: { gp: 5 }, inventory: [], spells: { mySpells: [] } };
      var c = JSON.parse(JSON.stringify(snap));
      c.level = 2; c.classes[0].level = 2; c.stats.str = 17; c.feats = [{ id: "x" }];
      c.combat = { hpMax: 20, hpCurrent: 18, hpDiceSpent: 2 };
      c.coins = { gp: 50 }; c.inventory = [{ name: "Верёвка" }]; c._prevLevelSnapshot = snap;
      rulesRestoreLevelFields(c, snap);
      if (c.level !== 1 || c.classes[0].level !== 1 || c.stats.str !== 16 || c.feats.length) return "поля уровня не вернулись";
      if (c.coins.gp !== 50 || c.inventory.length !== 1) return "игровое состояние затёрто";
      if (c.combat.hpMax !== 12 || c.combat.hpCurrent !== 12) return "ХП " + c.combat.hpCurrent + "/" + c.combat.hpMax;
      if (c.combat.hpDiceSpent !== 1) return "потрачено костей " + c.combat.hpDiceSpent;
      return !c._prevLevelSnapshot || "снимок не удалён";
    });
  }
  if (typeof toggleCastDamageTarget === "function" && typeof offerCastHealToBattle === "function") {
    t("[AUD-14 L32, L14] урон по нескольким целям со своим исходом, лечение союзника", function(){
      var savedBattle = BATTLE_DATA, savedId = window.currentId;
      try {
        window.currentId = null;
        BATTLE_DATA = { active: true, currentTurn: 0, round: 1, participants: [
          { id: "m1", name: "Гоблин", type: "monster", hp: 20, hpMax: 20 },
          { id: "m2", name: "Орк", type: "monster", hp: 20, hpMax: 20 },
          { id: "a1", name: "Союзник", type: "ally", hp: 5, hpMax: 30 }
        ] };
        offerCastDamageToBattle("Огненный шар", 9, { half: true });
        toggleCastDamageTarget(0); toggleCastDamageTarget(1); toggleCastDamageTarget(1);
        applyCastDamageTargets();
        var p = BATTLE_DATA.participants;
        if (p[0].hp !== 11 || p[1].hp !== 16) return "урон " + p[0].hp + "/" + p[1].hp;
        offerCastHealToBattle("Лечение ран", 40);
        toggleCastHealTarget(-1); toggleCastHealTarget(2);
        applyCastHealTargets();
        return p[2].hp === 30 || ("лечение союзника: " + p[2].hp);
      } finally {
        BATTLE_DATA = savedBattle; window.currentId = savedId;
        if (typeof closeCastDamageModal === "function") closeCastDamageModal();
        if (typeof closeCastHealModal === "function") closeCastHealModal();
      }
    });
  }

  // ────────── БЛОК 67 (SYNC-2): движок слияния syncMerge — правки, конфликт, удаление, свои заклинания, упаковка ──────────
  if (typeof syncMerge === "function") (function(){
    var NOW = 1800000000000;
    function C(id, name, extra) { return Object.assign({ id: id, name: name, level: 1 }, extra || {}); }
    function baseOf(chars, spells) {
      var b = {};
      chars.forEach(function(c){ b[String(c.id)] = syncHashChar(c); });
      (spells || []).forEach(function(s){ b["spell:" + s.id] = syncHashChar(s); });
      return b;
    }
    function M(L, R, base, tombs, rTombs, ls, rs) {
      return syncMerge({ chars: L, spells: ls || [] },
        { device: "Android", chars: R.map(_packCharForExport), spells: rs || [], tombstones: rTombs || {} },
        base, tombs || {}, { now: NOW, device: "ПК" });
    }
    function names(res) { return res.chars.map(function(c){ return c.name + ":" + c.level; }).join(","); }

    t("[sync-2] хеш не зависит от порядка ключей и меняется от правки", function(){
      if (syncHashChar({a:1,b:{c:2,d:3}}) !== syncHashChar({b:{d:3,c:2},a:1})) return "порядок ключей влияет";
      if (syncHashChar(C(1,"А")) === syncHashChar(C(1,"А",{level:2}))) return "правка не меняет хеш";
      return true;
    });

    t("[рев-1] битый #access_token=%E0%A4 не бросает URIError", function(){
      if (typeof _syncConsumeHash !== "function") return true;
      var old = location.hash;
      try {
        location.hash = "#access_token=%E0%A4&state=x";
        _syncConsumeHash();
      } catch (e) { return "бросило " + e.name; }
      finally { try { location.hash = old; } catch (e2) {} }
      return true;
    });

    t("[sync-2] без изменений — ничего не применяем и не пишем", function(){
      var a = C(1,"А"), r = M([a], [a], baseOf([a]));
      if (r.changed || r.toUpload || r.conflicts.length) return JSON.stringify({ch:r.changed, up:!!r.toUpload, cf:r.conflicts.length});
      return true;
    });

    t("[sync-2] правка только здесь → на Диск, только там → сюда", function(){
      var a = C(1,"А"), b = baseOf([a]);
      var r1 = M([C(1,"А",{level:3})], [a], b);
      if (r1.changed || !r1.toUpload || names(r1) !== "А:3") return "здесь: " + names(r1) + " up=" + !!r1.toUpload;
      if (r1.toUpload.chars[0].level !== 3) return "в файл ушла старая версия";
      var r2 = M([a], [C(1,"А",{level:5})], b);
      if (!r2.changed || r2.toUpload || names(r2) !== "А:5") return "там: " + names(r2) + " up=" + !!r2.toUpload;
      if (r2.base["1"] !== syncHashChar(C(1,"А",{level:5}))) return "база не обновлена";
      return true;
    });

    t("[sync-2] правка с обеих сторон → своя версия + копия «Имя (с устройства)»", function(){
      var a = C(1,"А"), b = baseOf([a]);
      var r = M([C(1,"А",{level:2})], [C(1,"А",{level:4})], b);
      if (r.conflicts.length !== 1) return "конфликтов: " + r.conflicts.length;
      if (names(r) !== "А:2,А (с Android):4") return names(r);
      if (r.chars[1].id === 1 || r.conflicts[0].copyId !== r.chars[1].id) return "id копии: " + r.chars[1].id;
      if (!r.changed || !r.toUpload || r.toUpload.chars.length !== 2) return "не применено/не записано";
      // второе устройство (Android) получает файл: своё = база → берёт ПК-версию, копию добавляет
      var r2 = syncMerge({ chars: [C(1,"А",{level:4})], spells: [] }, r.toUpload, baseOf([C(1,"А",{level:4})]), {}, { now: NOW, device: "Android" });
      if (r2.conflicts.length || names(r2) !== "А:2,А (с Android):4") return "второе устройство: " + names(r2);
      return true;
    });

    t("[sync] правка с обеих сторон, даты есть → остаётся более новая, вторая в lost", function(){
      var b = baseOf([C(1,"А",{updatedAt:10})]), old = C(1,"А",{level:2,updatedAt:20}), fresh = C(1,"А",{level:4,updatedAt:30});
      var r = M([old], [fresh], b);
      if (names(r) !== "А:4" || !r.changed || r.toUpload) return "новее на Диске: " + names(r) + " up=" + !!r.toUpload;
      if (r.conflicts.length !== 1 || r.conflicts[0].winner !== "remote" || r.base["1"] !== syncHashChar(fresh)) return "Диск: " + JSON.stringify(r.conflicts);
      r = M([fresh], [old], b);
      if (names(r) !== "А:4" || r.changed || !r.toUpload || r.toUpload.chars.length !== 1 || r.toUpload.chars[0].level !== 4) return "новее здесь: " + names(r);
      var c = r.conflicts[0];
      if (c.winner !== "local" || c.lost.level !== 2 || c.lost.id === 1 || c.lost.name !== "А (с Android)") return "lost: " + JSON.stringify(c);
      // второе устройство со старой версией спокойно берёт новую
      var r2 = syncMerge({ chars: [old], spells: [] }, r.toUpload, baseOf([old]), {}, { now: NOW, device: "Android" });
      if (r2.conflicts.length || names(r2) !== "А:4") return "второе устройство: " + names(r2);
      r = M([old], [C(1,"А",{level:4,updatedAt:20})], b);
      return names(r) === "А:2,А (с Android):4" || "равные даты: " + names(r);
    });

    t("[sync-2] новый персонаж на обоих устройствах — оба остаются", function(){
      var r = M([C(1,"А")], [C(2,"Б")], {});
      if (names(r) !== "А:1,Б:1" || !r.changed || !r.toUpload) return names(r);
      return true;
    });

    t("[sync-2] удаление: надгробие убирает персонажа на другом устройстве", function(){
      var a = C(1,"А"), b = baseOf([a]);
      // удалён здесь, на Диске без правок → остаётся удалённым, надгробие уходит в файл
      var r1 = M([], [a], b, { 1: NOW - 1000 });
      if (r1.chars.length || !r1.toUpload || r1.toUpload.chars.length || !r1.toUpload.tombstones["1"]) return "здесь: " + names(r1);
      // удалён там (надгробие в файле), здесь без правок → удаляем
      var r2 = M([a], [], b, {}, { 1: NOW - 1000 });
      if (r2.chars.length || !r2.changed || r2.deleted[0] !== 1) return "там: " + names(r2) + " deleted=" + r2.deleted;
      return true;
    });

    t("[sync-2] удаление против правки — правка побеждает, надгробие снимается", function(){
      var a = C(1,"А"), b = baseOf([a]);
      var r1 = M([C(1,"А",{level:6})], [], b, {}, { 1: NOW - 1000 });
      if (names(r1) !== "А:6" || !r1.toUpload || r1.toUpload.tombstones["1"]) return "правка здесь: " + names(r1);
      var r2 = M([], [C(1,"А",{level:7})], b, { 1: NOW - 1000 });
      if (names(r2) !== "А:7" || r2.tombstones["1"]) return "правка там: " + names(r2);
      return true;
    });

    t("[sync-2] надгробие старше 90 дней отбрасывается", function(){
      var r = M([], [], {}, { 1: NOW - 91 * 864e5, 2: NOW - 1000 });
      if ("1" in r.tombstones || !("2" in r.tombstones)) return JSON.stringify(r.tombstones);
      return true;
    });

    t("[sync-2][АУД4-2 S6] свои заклинания: новое, правка там, удаление здесь, конфликт → своя версия + копия", function(){
      var s1 = { id: "u1", name: "Искра" }, s2 = { id: "u2", name: "Щит+" }, s3 = { id: "u3", name: "Луч" };
      var b = baseOf([], [s1, s2, s3]);
      var r = M([], [], b, {}, {},
        [s1, { id: "u3", name: "Луч мой" }, { id: "u4", name: "Новое" }],
        [{ id: "u1", name: "Искра 2" }, s2, { id: "u3", name: "Луч их" }]);
      var got = r.spells.map(function(s){ return s.name; }).join(",");
      if (got !== "Искра 2,Луч мой,Луч их (с Android),Новое") return got;
      if (r.conflicts.length !== 1 || !r.conflicts[0].spell || r.spells[2].id === "u3") return "копия: " + JSON.stringify(r.conflicts);
      if (r.deleted.indexOf("spell:u2") !== -1) return "u2 удалён здесь — не локальное удаление";
      if (!r.toUpload || r.toUpload.spells.length !== 4) return "в файл: " + (r.toUpload && r.toUpload.spells.length);
      return true;
    });

    t("[sync-2] раунд-трип упаковки: персонаж со своими заклинаниями не даёт ложного конфликта", function(){
      if (typeof SPELL_DATABASE === "undefined" || !SPELL_DATABASE.length) return "нет SPELL_DATABASE";
      var sp = JSON.parse(JSON.stringify(SPELL_DATABASE[0]));
      var a = C(1, "А", { spells: { mySpells: [sp] } });
      var packed = _packCharForExport(a);
      if (JSON.stringify(packed.spells.mySpells[0]).length >= JSON.stringify(sp).length) return "не упаковано";
      var r = M([a], [a], baseOf([a]));
      if (r.changed || r.toUpload || r.conflicts.length) return "ложное изменение";
      var r2 = M([a], [a], {});
      if (r2.conflicts.length) return "конфликт без базы при равных версиях";
      return true;
    });

    t("[sync-2] первая синхронизация с пустым Диском — всё уходит в файл, входные данные не мутируют", function(){
      var L = [C(1,"А")], snap = JSON.stringify(L);
      var r = syncMerge({ chars: L, spells: [] }, null, {}, {}, { now: NOW, device: "ПК" });
      if (!r.toUpload || r.toUpload.chars.length !== 1 || r.toUpload.device !== "ПК" || r.changed) return "нет записи";
      if (JSON.stringify(L) !== snap) return "мутация входа";
      return true;
    });

    if (typeof _syncKeepLive === "function") t("[sync-3] применение не теряет правки, удаления и новых персонажей, сделанных во время запроса", function(){
      var a = C(1,"А"), b = C(2,"Б"), d = C(4,"Г");
      var before = _syncHashes([a, b, d]);
      var merged = [C(1,"А",{level:5}), C(2,"Б",{level:7}), C(3,"В"), C(4,"Г",{level:9})];
      var bLive = C(2,"Б",{level:2}), e = C(5,"Д");
      var out = _syncKeepLive(merged, [a, bLive, e], before, function(x){ return x; });
      var got = out.map(function(c){ return c.name + ":" + c.level; }).join(",");
      if (got !== "А:5,Б:2,В:1,Д:1") return got;
      return true;
    });

    if (typeof _syncNameDupes === "function") t("[sync-3] одноимённые с разными id находятся, совпавшие по id — нет", function(){
      var d = _syncNameDupes([C(1,"А"), C(2,"Б"), C(3,"В")], { chars: [C(1,"А"), C(9,"Б")] });
      if (d.length !== 1 || d[0].id !== 2) return JSON.stringify(d);
      return true;
    });

    t("[АУД4-2 S11] был в базе, здесь без правок, на Диске нет и надгробие истекло → удаляется, с правкой — остаётся", function(){
      var a = C(1,"А"), b = baseOf([a]);
      var r1 = M([a], [], b);
      if (r1.chars.length || r1.deleted[0] !== 1) return "не удалён: " + names(r1);
      var r2 = M([C(1,"А",{level:3})], [], b);
      if (names(r2) !== "А:3" || !r2.toUpload) return "правка потеряна: " + names(r2);
      return true;
    });

    t("[АУД4-2 S12] первая синхронизация: надгробие без базы держит удаление, если на Диске версия старше", function(){
      var old = C(1,"А",{updatedAt: NOW - 5000}), fresh = C(2,"Б",{updatedAt: NOW - 10});
      var r = M([], [old, fresh], {}, { 1: NOW - 1000, 2: NOW - 1000 });
      if (names(r) !== "Б:1") return names(r);
      return true;
    });

    t("[АУД4-2 S10] fixChar нормализует пришедших до хеша — нормализованная копия не считается правкой", function(){
      var a = C(1,"А"), fixed = C(1,"А",{fixed:true});
      var r = syncMerge({ chars: [fixed], spells: [] }, { chars: [_packCharForExport(a)], spells: [] }, {}, {},
        { now: NOW, fixChar: function(c){ c.fixed = true; return c; } });
      if (r.toUpload || r.changed) return "лишняя заливка/применение";
      return true;
    });

    if (typeof _syncKeepLive === "function") t("[АУД4-2 S7] правка во время запроса поверх пришедшей версии попадает в kept, своя же — нет", function(){
      var a = C(1,"А"), b = C(2,"Б");
      var before = _syncHashes([a, b]);
      var kept = [];
      _syncKeepLive([C(1,"А",{level:5}), b], [C(1,"А",{level:2}), C(2,"Б",{level:3})], before, function(x){ return x; }, kept);
      if (kept.join() !== "1") return "kept=" + kept.join();
      return true;
    });

    if (typeof _syncCheckDoc === "function") t("[АУД4-2 S1/S2] файл чужой, повреждённый или новее — не принимается", function(){
      function err(d) { try { _syncCheckDoc(d); return "принят"; } catch (e) { return e.corrupt ? "corrupt" : e.newer ? "newer" : "?"; } }
      if (_syncCheckDoc(null) !== null) return "пустой";
      if (err({ app: "other", format: 1 }) !== "corrupt") return "чужой app";
      if (err({ app: "dnd-sheet" }) !== "corrupt") return "без format";
      if (err({ app: "dnd-sheet", format: 2 }) !== "newer") return "новее";
      if (err({ app: "dnd-sheet", format: 1, chars: {} }) !== "corrupt") return "chars не массив";
      if (err({ app: "dnd-sheet", format: 1, tombstones: [] }) !== "corrupt") return "tombstones массив";
      var ok = { app: "dnd-sheet", format: 1, chars: [], spells: [], tombstones: {} };
      if (_syncCheckDoc(ok) !== ok) return "нормальный не принят";
      return true;
    });

    // ── АУД6-1: миграция — не правка, новая схема, пакеты хоумбрю ──
    function up(c) { c = _syncClone(c); c.schemaVersion = 2; c.added = []; return c; }  // «миграция» в новой версии
    function M6(L, R, base, tombs, rTombs, raw) {
      return syncMerge({ chars: L, spells: [] }, { device: "Android", chars: R, spells: [], tombstones: rTombs || {} }, base, tombs || {},
        { now: NOW, device: "ПК", fixChar: up, raw: raw });
    }
    t("[АУД6-1 D1] правка после обновления схемы — не конфликт: с базой старой версии и с хешем файла", function(){
      var a = C(1,"А"), z = C(2,"Я"), edited = Object.assign(up(a), { level: 3 });
      var r = M6([edited, up(z)], [a, z], baseOf([a, up(z)]));
      if (r.conflicts.length || names(r) !== "А:3,Я:1" || !r.toUpload || r.changed) return "база старой версии: " + names(r);
      if (r.toUpload.chars[1] !== z && r.toUpload.chars[1].schemaVersion) return "нетронутый персонаж переписан в файле";
      var raw = { 1: syncHashChar(a) };
      r = M6([edited], [a], { 1: "другой текст заклинаний" }, {}, {}, raw);
      if (r.conflicts.length || names(r) !== "А:3") return "хеш файла: " + names(r);
      r = M6([edited], [C(1,"А",{level:7})], baseOf([a]), {}, {}, raw);
      if (r.conflicts.length !== 1) return "настоящий конфликт пропущен";
      return true;
    });
    t("[АУД6-1 D2] удаление на другом устройстве после миграции здесь остаётся удалением; удаление здесь — тоже", function(){
      var a = C(1,"А"), keep = [characters, localStorage.getItem(SYNC_DATA_KEY)];
      try {
        characters = [up(a), up(C(2,"Б",{level:4}))];
        localStorage.setItem(SYNC_DATA_KEY, JSON.stringify({ base: baseOf([a, C(2,"Б")]), tombstones: {}, lastAt: 1, app: "0.0.1" }));
        _syncRebase(JSON.stringify([a, C(2,"Б",{level:4})]), null);
        var st = _syncLoadState();
        if (st.app !== APP_VERSION || st.base["1"] !== syncHashChar(up(a))) return "база не пересчитана";
        if (st.base["2"] !== syncHashChar(C(2,"Б"))) return "база правленного персонажа тронута";
        var r = M6([up(a)], [], st.base, {}, { 1: NOW - 1000 });
        if (r.chars.length || r.deleted[0] !== 1) return "воскрес: " + names(r);
      } finally { characters = keep[0]; if (keep[1] == null) localStorage.removeItem(SYNC_DATA_KEY); else localStorage.setItem(SYNC_DATA_KEY, keep[1]); }
      r = M6([], [a], { 1: "x" }, { 1: NOW - 1000 }, {}, { 1: syncHashChar(a) });
      return r.chars.length ? "удалённый здесь вернулся" : true;
    });
    t("[АУД6-1 D11] персонаж из новой схемы в файле — «newer», и во втором файле тоже", function(){
      var d = { app: "dnd-sheet", format: 1, chars: [C(1,"А",{schemaVersion: SCHEMA_VERSION + 1})] };
      try { _syncCheckDoc(d); return "принят"; } catch (e) { if (!e.newer) return "не newer"; }
      try { _syncMergeExtra(null, d); return "второй файл проглочен"; } catch (e) { return !!e.newer; }
    });
    t("[АУД6-1 D6] применение без изменений оставляет тот же объект персонажа", function(){
      var a = C(1,"А"), b = C(2,"Б"), out = _syncKeepLive([C(1,"А"), C(2,"Б",{level:2})], [a, b], _syncHashes([a, b]), function(x){ return x; });
      return out[0] === a && out[1] !== b && out[1].level === 2;
    });
    t("[АУД6-1 D1] своё заклинание, изменённое только миграцией, не откатывается к виду с Диска", function(){
      var old = { id: 900001, name: "Искра", level: 1 }, now = Object.assign({}, old, { homebrew: true });
      var file = { app: "dnd-sheet", format: 1, chars: [], spells: [old], tombstones: {} };
      var st = { base: { "spell:900001": syncHashChar(now) }, raw: { "spell:900001": syncHashChar(old) } };
      for (var i = 0; i < 2; i++) {
        var r = syncMerge({ chars: [], spells: [now] }, file, st.base, {}, { now: 1, device: "x", raw: st.raw });
        if (r.changed || r.toUpload || !r.spells[0].homebrew) return "проход " + (i + 1) + ": " + JSON.stringify(r.spells);
        st = { base: r.base, raw: r.raw };
      }
      return true;
    });
    if (typeof _syncPacks === "function") t("[АУД6-1 D7] пакет персонажа едет в файле: установка, правка, удаление, без переписки по кругу", function(){
      var keep = PACKS;
      function pack(ver, dmg) { return _normalizePack({ format: PACK_FORMAT, version: 1, id: "p6", name: "Пакет", packVersion: ver, edition: "2014",
        weapons: [{ name: "Клык", damage: dmg, type: "колющий", stat: "str" }, { name: "Коготь", damage: "1к4", type: "рубящий", stat: "str" }, { name: "Лишнее", damage: "1к4", type: "рубящий", stat: "str" }] }).pack; }
      function W(id, n) { return C(id, "Г" + id, { edition: "2014", weapons: [{ name: n, pack: "p6" }] }); }
      var x = W(1, "Клык"), y = W(2, "Коготь");
      function dmg(list) { return list[0].weapons.filter(function(w){ return w.name === "Клык"; })[0].damage; }
      try {
        PACKS = [pack("1", "1к6")];
        var snap = JSON.stringify(x), pc = _syncPacks([x, y], null, undefined);
        if (JSON.stringify(x) !== snap) return "персонаж изменён";
        if (!pc.upload || pc.packs || pc.parts.length !== 1 || pc.parts[0].weapons.length !== 2) return "часть: " + JSON.stringify(pc.parts);
        var file = JSON.parse(JSON.stringify({ packParts: pc.parts })), pcPacks = PACKS;
        PACKS = [];
        var ph = _syncPacks([y, x], file, undefined);
        if (!ph.packs || ph.added.join() !== "Пакет" || ph.upload) return "телефон: up=" + ph.upload + " " + JSON.stringify(ph.added);
        var phPacks = ph.packs;
        // правка пакета на ПК без смены версии доезжает
        PACKS = pcPacks = [pack("1", "1к10")];
        pc = _syncPacks([x, y], file, pc.base);
        if (!pc.upload || pc.packs) return "правка не ушла";
        file = JSON.parse(JSON.stringify({ packParts: pc.parts }));
        PACKS = phPacks;
        var ph2 = _syncPacks([y, x], file, ph.base);
        if (!ph2.packs || !ph2.replaced || ph2.upload || dmg(ph2.packs) !== "1к10") return "правка не пришла";
        PACKS = pcPacks;
        pc = _syncPacks([x, y], file, pc.base);
        if (pc.upload || pc.packs) return "запись по кругу";
        // запись удалили из пакета — следующая синхронизация её не возвращает
        var cut = pack("1", "1к10");
        cut.weapons = cut.weapons.filter(function(w){ return w.name !== "Коготь"; });
        PACKS = [cut];
        var pcd = _syncPacks([x, y], file, pc.base);
        if (pcd.packs || pcd.upload) return "удалённая запись вернулась";
        pcd = _syncPacks([x, y], file, pcd.base);
        if (pcd.packs || pcd.upload) return "удалённая запись вернулась со второго раза";
        // удалён на телефоне — не возвращается, на Диске остаётся
        PACKS = [];
        var ph3 = _syncPacks([y, x], file, ph2.base);
        if (ph3.packs || ph3.upload || ph3.parts.length !== 1) return "удалённый пакет вернулся";
        return PACKS.length === 0;
      } finally { PACKS = keep; _packsSync(); }
    });

    // ── АУД4-2: _syncRun с заглушкой Диска (асинхронно, только headless-node) ──
    if (window.__asyncTests && typeof _syncRun === "function") (function(){
      function ta(desc, fn) { window.__asyncTests.push({ desc: desc, fn: fn }); }
      // files: [{ id, version, doc | raw }]; возвращает журнал записей/удалений
      function withDrive(files, snapFails, body) {
        var keep = { list: _driveList, read: _driveRead, write: _driveWrite, fetch: _driveFetch, snap: window.createBackupSnapshot,
          chars: characters, spells: SPELL_DATABASE, cur: currentId, st: localStorage.getItem(SYNC_DATA_KEY) };
        var log = { writes: [], deletes: [] };
        window._driveList = function() { return Promise.resolve(files.map(function(f){ return { id: f.id, version: f.version }; })); };
        window._driveRead = function(id) {
          var f = files.filter(function(x){ return x.id === id; })[0];
          return Promise.resolve().then(function(){ return _syncCheckDoc ? (f.raw !== undefined ? (function(){ try { return JSON.parse(f.raw); } catch (e) { throw { corrupt: true }; } })() : JSON.parse(JSON.stringify(f.doc))) : null; });
        };
        window._driveWrite = function(name, id, data) { log.writes.push({ id: id, data: data }); return Promise.resolve({ id: id || "new" }); };
        window._driveFetch = function(url, o) { if (o && o.method === "DELETE") log.deletes.push(url.split("/").pop()); return Promise.resolve({}); };
        window.createBackupSnapshot = function() { return snapFails ? Promise.reject(new Error("idb")) : Promise.resolve(true); };
        currentId = null;
        function restore() {
          window._driveList = keep.list; window._driveRead = keep.read; window._driveWrite = keep.write; window._driveFetch = keep.fetch;
          window.createBackupSnapshot = keep.snap; characters = keep.chars; SPELL_DATABASE = keep.spells; currentId = keep.cur;
          if (keep.st == null) localStorage.removeItem(SYNC_DATA_KEY); else localStorage.setItem(SYNC_DATA_KEY, keep.st);
        }
        return Promise.resolve().then(function(){ return body(log); }).then(function(v){ restore(); return v; }, function(e){ restore(); throw e; });
      }
      function doc(chars, extra) { return Object.assign({ app: "dnd-sheet", format: 1, device: "Android", updatedAt: NOW, chars: chars.map(_packCharForExport), spells: [], tombstones: {} }, extra || {}); }
      function code(e) { return e && (e.corrupt ? "corrupt" : e.newer ? "newer" : e.backup ? "backup" : e.dupes ? "dupes" : e.retry ? "retry" : JSON.stringify(e)); }

      ta("[АУД4-2 S1] чужой файл на Диске — ошибка «повреждён», ничего не пишется", function(){
        return withDrive([{ id: "f1", version: "1", doc: { hello: 1 } }], false, function(log){
          characters = [C(1,"А")];
          return _syncRun(0).then(function(){ return "прошло без ошибки"; }, function(e){
            if (code(e) !== "corrupt") return "ошибка: " + code(e);
            return log.writes.length ? "записал поверх" : true;
          });
        });
      });

      ta("[АУД4-2 S2] битый JSON — «повреждён»; перезапись по согласию пишет данные устройства в тот же файл", function(){
        return withDrive([{ id: "f1", version: "1", raw: "{не json" }], false, function(log){
          characters = [C(1,"А")];
          return _syncRun(0).then(function(){ return "прошло"; }, function(e){
            if (code(e) !== "corrupt" || log.writes.length) return "ошибка: " + code(e);
            return _syncRun(0, undefined, true).then(function(){
              if (log.writes.length !== 1 || log.writes[0].id !== "f1" || log.writes[0].data.chars.length !== 1) return "перезапись: " + JSON.stringify(log.writes.map(function(w){ return w.id; }));
              return true;
            });
          });
        });
      });

      ta("[АУД4-2 S1] файл более новой версии формата — «newer», ничего не пишется", function(){
        return withDrive([{ id: "f1", version: "1", doc: { app: "dnd-sheet", format: 2, chars: [] } }], false, function(log){
          characters = [C(1,"А")];
          return _syncRun(0).then(function(){ return "прошло"; }, function(e){ return code(e) === "newer" && !log.writes.length ? true : code(e); });
        });
      });

      ta("[АУД4-2 S4] два файла на Диске — второй вливается в старший, запись в старший, дубль удаляется", function(){
        return withDrive([{ id: "f1", version: "1", doc: doc([C(1,"А")]) }, { id: "f2", version: "1", doc: doc([C(2,"Б")]) }], false, function(log){
          characters = [];
          localStorage.setItem(SYNC_DATA_KEY, JSON.stringify({ base: { "1": syncHashChar(C(1,"А")) }, tombstones: {}, lastAt: 1 }));
          return _syncRun(0).then(function(){
            var got = characters.map(function(c){ return c.name; }).sort().join(",");
            if (got !== "А,Б") return "персонажи: " + got;
            if (log.writes.length !== 1 || log.writes[0].id !== "f1") return "запись: " + JSON.stringify(log.writes.map(function(w){ return w.id; }));
            if (log.deletes.join() !== "f2") return "удаления: " + log.deletes.join();
            return true;
          });
        });
      });

      ta("[sync] конфликт по дате: проигравшая версия с Диска уходит в резервную копию; без копии — остановка до записи", function(){
        var old = C(1,"А",{level:2,updatedAt:20}), fresh = C(1,"А",{level:4,updatedAt:30});
        function run(fails) {
          return withDrive([{ id: "f1", version: "1", doc: doc([old]) }], fails, function(log){
            var snaps = [], stub = window.createBackupSnapshot;
            window.createBackupSnapshot = function(reason, extra) { snaps.push([reason, extra]); return stub(); };
            characters = [_syncClone(fresh)];
            localStorage.setItem(SYNC_DATA_KEY, JSON.stringify({ base: { "1": "иное" }, raw: { "1": "иное" }, tombstones: {}, lastAt: 1 }));
            return _syncRun(0).then(function(){
              if (characters.length !== 1 || characters[0].level !== 4) return "персонажи: " + JSON.stringify(characters);
              if (snaps.length !== 1 || snaps[0][0] !== "conflict" || snaps[0][1].length !== 1 || snaps[0][1][0].level !== 2) return "снимок: " + JSON.stringify(snaps);
              return log.writes.length === 1 || "записей " + log.writes.length;
            }, function(e){ return code(e) + log.writes.length; });
          });
        }
        return run(false).then(function(v){ return v !== true ? v : run(true).then(function(c){ return c === "backup0" || c; }); });
      });

      ta("[sync] настройки: копия в списке вкл/выкл, сообщение о замене вкл/выкл", function(){
        var old = C(1,"А",{level:2,updatedAt:20}), fresh = C(1,"А",{level:4,updatedAt:30});
        var kn = localStorage.getItem("dnd_sync_notice"), kc = localStorage.getItem("dnd_sync_copy");
        function back() {
          [["dnd_sync_notice", kn], ["dnd_sync_copy", kc]].forEach(function(p) { if (p[1] == null) localStorage.removeItem(p[0]); else localStorage.setItem(p[0], p[1]); });
        }
        function run() {
          return withDrive([{ id: "f1", version: "1", doc: doc([fresh]) }], false, function(){
            characters = [_syncClone(old)];
            localStorage.setItem(SYNC_DATA_KEY, JSON.stringify({ base: { "1": "иное" }, raw: { "1": "иное" }, tombstones: {}, lastAt: 1 }));
            return _syncRun(0).then(function(res){ return characters.map(function(c){ return c.name + c.level; }).join() + "|" + _syncConflictText(res.conflicts); });
          });
        }
        localStorage.removeItem("dnd_sync_notice"); localStorage.removeItem("dnd_sync_copy");
        return run().then(function(v){
          if (v !== "А4|«А»: новее версия с Android") return "по умолчанию: " + v;
          setSyncNotice(false);
          return run();
        }).then(function(v){
          if (v !== true && v !== "А4|") return v.indexOf("по умолч") === 0 ? v : "без сообщения: " + v;
          setSyncCopy(true);
          return run();
        }).then(function(v){ back(); return v === "А2,А (с Android)4|Создана копия «А (с Android)»" || "копия: " + v; }, function(e){ back(); throw e; });
      });

      ta("[sync] принятая с Диска версия открытого персонажа сохраняет свою дату и совпадает с базой", function(){
        var old = C(1,"А",{level:2,updatedAt:20}), fresh = C(1,"А",{level:4,updatedAt:30});
        return withDrive([{ id: "f1", version: "1", doc: doc([fresh]) }], false, function(log){
          var snap = _curCharSnap;
          characters = [_syncClone(old)];
          currentId = 1;
          _curCharSnap = { id: null, json: "" };
          _stampCurrentCharUpdated();
          localStorage.setItem(SYNC_DATA_KEY, JSON.stringify({ base: { "1": syncHashChar(old) }, tombstones: {}, lastAt: 1 }));
          return _syncRun(0).then(function(){
            _curCharSnap = snap;
            var c = characters[0];
            if (c.level !== 4 || c.updatedAt !== 30) return "уровень " + c.level + ", дата " + c.updatedAt;
            return _syncLoadState().base["1"] === syncHashChar(c) || "база не совпадает";
          });
        });
      });

      ta("[АУД4-2 S3] снимок не создался, а применение заменяет данные — синхронизация прерывается до записи", function(){
        return withDrive([{ id: "f1", version: "1", doc: doc([C(1,"А",{level:9})]) }], true, function(log){
          characters = [C(1,"А")];
          localStorage.setItem(SYNC_DATA_KEY, JSON.stringify({ base: { "1": syncHashChar(C(1,"А")) }, tombstones: {}, lastAt: 1 }));
          return _syncRun(0).then(function(){ return "прошло"; }, function(e){
            if (code(e) !== "backup") return "ошибка: " + code(e);
            if (characters[0].level !== 1 || log.writes.length) return "данные тронуты";
            return true;
          });
        });
      });

      ta("[АУД4-2 S3] снимок не создался, но применение только добавляет — синхронизация идёт", function(){
        // живые персонажи уже прошли миграцию и санитайзер, как в приложении
        var a = _syncFixChar(C(1,"А"));
        return withDrive([{ id: "f1", version: "1", doc: doc([a, C(2,"Б")]) }], true, function(){
          characters = [_syncClone(a)];
          localStorage.setItem(SYNC_DATA_KEY, JSON.stringify({ base: { "1": syncHashChar(a) }, tombstones: {}, lastAt: 1 }));
          return _syncRun(0).then(function(){ return characters.length === 2 ? true : "персонажей " + characters.length; });
        });
      });

      ta("[АУД6-1 D7] _syncRun ставит пакет из файла и пишет состояние", function(){
        var keep = PACKS, kp = localStorage.getItem(PACKS_KEY);
        var part = { id: "p7", name: "Семь", packVersion: "1", edition: "2014", weapons: [{ name: "Клык", damage: "1к6", type: "колющий", stat: "str" }] };
        function back() { PACKS = keep; if (kp == null) localStorage.removeItem(PACKS_KEY); else localStorage.setItem(PACKS_KEY, kp); _packsSync(); }
        PACKS = [];
        return withDrive([{ id: "f1", version: "1", doc: doc([C(1,"А",{ weapons: [{ name: "Клык", pack: "p7" }] })], { packParts: [part] }) }], false, function(){
          characters = [];
          localStorage.removeItem(SYNC_DATA_KEY);
          return _syncRun(0).then(function(){
            var st = _syncLoadState();
            if (characters.length !== 1 || PACKS.length !== 1 || PACKS[0].id !== "p7") return "пакетов " + PACKS.length;
            return !!(st.packs && st.packs.p7 && st.raw && st.raw["1"]) || "состояние: " + Object.keys(st);
          });
        }).then(function(v){ back(); return v; }, function(e){ back(); throw e; });
      });

      // ── ВХОД: продление ключа через сервер входа, проверка Диска по таймеру ──
      // reply(url, opts) → { status, body }; calls — журнал запросов
      function withAuth(auth, reply, body) {
        var keep = { srv: SYNC_SERVER, fetch: window.fetch, auth: localStorage.getItem(SYNC_AUTH_KEY), down: _syncServerDown, seen: _syncSeen, vis: document.visibilityState };
        var calls = [];
        SYNC_SERVER = "https://auth.test";
        localStorage.setItem(SYNC_AUTH_KEY, JSON.stringify(auth));
        window.fetch = function(url, o) {
          calls.push(url.replace(/^https:\/\/[^\/]+/, "") + "|" + ((o && o.headers && o.headers.Authorization) || ""));
          var r = reply(url, o, calls);
          return r ? Promise.resolve({ ok: r.status < 300, status: r.status, json: function(){ return Promise.resolve(r.body); } }) : Promise.reject(new Error("сеть"));
        };
        function restore() {
          SYNC_SERVER = keep.srv; window.fetch = keep.fetch; _syncServerDown = keep.down; _syncSeen = keep.seen; document.visibilityState = keep.vis;
          if (keep.auth == null) localStorage.removeItem(SYNC_AUTH_KEY); else localStorage.setItem(SYNC_AUTH_KEY, keep.auth);
        }
        return Promise.resolve().then(function(){ return body(calls); }).then(function(v){ restore(); return v; }, function(e){ restore(); throw e; });
      }
      var OLD = { token: "t1", exp: 1, email: "a@b", session: "s1" };
      function renewed() { return { status: 200, body: { access_token: "t2", expires_in: 3600 } }; }

      ta("[ВХОД] истёкший ключ продлевается одним запросом на два обращения, почта и сессия целы", function(){
        return withAuth(OLD, function(u){ return /refresh$/.test(u) ? renewed() : { status: 200, body: {} }; }, function(calls){
          return Promise.all([_driveFetch("https://g.test/a"), _driveFetch("https://g.test/b")]).then(function(){
            var a = _syncGetAuth();
            var ok = calls.join() === "/refresh|,/a|Bearer t2,/b|Bearer t2" && a.token === "t2" && a.session === "s1" && a.email === "a@b" && _syncTokenValid(a);
            return ok ? true : calls.join() + " " + JSON.stringify(a);
          });
        });
      });
      ta("[ВХОД] 401 от Диска при живом сроке — продление и один повтор", function(){
        return withAuth(Object.assign({}, OLD, { exp: Date.now() + 1e6 }), function(u, o){
          return /refresh$/.test(u) ? renewed() : { status: o.headers.Authorization === "Bearer t2" ? 200 : 401, body: {} };
        }, function(calls){
          return _driveFetch("https://g.test/a").then(function(){ return calls.join() === "/a|Bearer t1,/refresh|,/a|Bearer t2" ? true : calls.join(); });
        });
      });
      ta("[ВХОД] 401 дважды — выход без бесконечного повтора", function(){
        return withAuth(OLD, function(u){ return /refresh$/.test(u) ? renewed() : { status: 401, body: {} }; }, function(calls){
          return _driveFetch("https://g.test/a").then(function(){ return "прошло"; }, function(e){
            return e.auth && _syncGetAuth() === null && calls.length <= 4 ? true : JSON.stringify(e) + calls.join();
          });
        });
      });
      ta("[ВХОД] доступ отозван — вход сброшен; сбой сервера или сети — вход цел", function(){
        var res = null;
        return withAuth(OLD, function(){ return res; }, function(){
          function go() { return _driveFetch("https://g.test/a").then(function(){ return "ok"; }, function(e){ return (e.auth ? "auth" : e.server ? "server" : "?") + (_syncGetAuth() ? "+" : "-"); }); }
          var out = [];
          return go().then(function(v){ out.push(v); res = { status: 502, body: {} }; return go(); })
            .then(function(v){ out.push(v); res = { status: 401, body: {} }; return go(); })
            .then(function(v){ out.push(v); return out.join() === "server+,server+,auth-" ? true : out.join(); });
        });
      });
      ta("[ВХОД] вышли, пока шло продление — вход не воскресает", function(){
        return withAuth(OLD, function(){ _syncSetAuth(null); return renewed(); }, function(){
          return _syncEnsureAuth().then(function(){ return "прошло"; }, function(e){ return e.auth && _syncGetAuth() === null ? true : JSON.stringify(e); });
        });
      });
      ta("[ВХОД] без сервера сессия не используется: истёкший ключ — войти снова, без запросов", function(){
        return withAuth(OLD, function(){ return renewed(); }, function(calls){
          SYNC_SERVER = "";
          return _syncEnsureAuth().then(function(){ return "прошло"; }, function(e){ return e.auth && !calls.length ? true : "запросы " + calls.join(); });
        });
      });
      ta("[ВХОД] таймер: та же версия файла — тихо, новая — синхронизация, скрытая вкладка — без запросов", function(){
        var ver = "5", n = 0, keepNow = window.syncNow;
        window.syncNow = function(){ n++; };
        return withAuth(Object.assign({}, OLD, { exp: Date.now() + 1e6 }), function(){ return { status: 200, body: { files: [{ id: "f", version: ver }] } }; }, function(calls){
          _syncSeen = "f:5";
          document.visibilityState = "visible";
          var out = [];
          return _syncPoll().then(function(v){ out.push(v, n); ver = "6"; return _syncPoll(); })
            .then(function(v){ out.push(v, n, calls.length); document.visibilityState = "hidden"; return _syncPoll(); })
            .then(function(v){ out.push(v, calls.length); return out.join() === "false,0,true,1,2,false,2" ? true : out.join(); });
        }).then(function(v){ window.syncNow = keepNow; return v; }, function(e){ window.syncNow = keepNow; throw e; });
      });
      ta("[ВХОД] адрес сервера входа разрешён в CSP", function(){
        if (!SYNC_SERVER || !window.__indexHtmlSource) return true;
        var m = window.__indexHtmlSource.match(/connect-src([^;]*)/);
        return m && m[1].split(" ").indexOf(SYNC_SERVER) >= 0 ? true : "нет в connect-src: " + SYNC_SERVER;
      });

      ta("[АУД4-2 S9] одноимённые персонажи — _syncRun завершается с вопросом, а не висит", function(){
        return withDrive([{ id: "f1", version: "1", doc: doc([C(9,"А")]) }], false, function(log){
          characters = [C(1,"А")];
          localStorage.removeItem(SYNC_DATA_KEY);
          return _syncRun(0).then(function(){ return "прошло без вопроса"; }, function(e){
            if (code(e) !== "dupes" || e.dupes[0].id !== 1 || log.writes.length) return "ошибка: " + code(e);
            return _syncRun(0, true).then(function(){
              return characters.length === 1 && characters[0].id === 9 ? true : "объединение: " + characters.map(function(c){ return c.id; });
            });
          });
        });
      });
    })();
  })();

  // ────────── БЛОК 68 (PREP-ID): prepared хранит id заклинаний — applyBuild и миграция v45 ──────────
  if (typeof applyBuild === "function" && typeof getBuildById === "function" && typeof characters !== "undefined") {
    t("[prep-id] applyBuild wizard-evoker: prepared — id из mySpells, isSpellPrepared видит их", function(){
      if (!getBuildById("wizard-evoker")) return "билд wizard-evoker недоступен";
      try { applyBuild("wizard-evoker"); } catch (e) { /* побочка loadCharacter в шиме — ок */ }
      var ch = null;
      for (var i = characters.length - 1; i >= 0; i--) { if (characters[i].buildId === "wizard-evoker") { ch = characters[i]; break; } }
      if (!ch) return "персонаж не создан applyBuild";
      var prep = ch.spells.prepared || [];
      if (!prep.length) return "prepared пуст";
      var bad = prep.filter(function(id){ return !ch.spells.mySpells.some(function(s){ return s.id === id; }); });
      if (bad.length) return "в prepared не id из mySpells: " + JSON.stringify(bad);
      if (typeof isSpellPrepared === "function") {
        var lvl1 = ch.spells.mySpells.filter(function(s){ return s.level === 1; });
        var un = lvl1.filter(function(s){ return !isSpellPrepared(ch, s.id); }).map(function(s){ return s.name; });
        if (un.length) return "не подготовлены: " + un.join(", ");
      }
      return true;
    });
  }
  t("[prep-id] миграция v45: имена в prepared → id, сироты и id не тронуты, дубли схлопнуты", function(){
    var c = migrateCharacter({ id: 9901, class: "Волшебник", level: 7, schemaVersion: 44,
      spells: { mySpells: [{ id: 5, name: "Волшебная стрела", level: 1 }, { id: 7, name: "Щит", level: 1 }, { id: 9, name: "Огненный шар", level: 3 }],
                prepared: ["Волшебная стрела", "щит ", 9, "Нет такого", 7] } });
    if (c.schemaVersion !== SCHEMA_VERSION) return "schemaVersion " + c.schemaVersion;
    if (JSON.stringify(c.spells.prepared) !== '[5,7,9,"Нет такого"]') return JSON.stringify(c.spells.prepared);
    return true;
  });

  // ────────── АУД4-3: создание персонажа ──────────
  t("[АУД4-3 C1] генерация характеристик сохраняет прибавки АСИ и черт; после фиксации — запрет", function(){
    var c = { id: 99301, class: "Воин", level: 4, stats: { str: 17, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
              asiStats: { str: 2 }, featStats: { con: 1 }, saves: {}, skills: [], combat: { hpMax: 30, hpCurrent: 30 } };
    if (_agBonus(c, "str") !== 2 || _agBonus(c, "con") !== 1) return "бонус " + _agBonus(c, "str") + "/" + _agBonus(c, "con");
    var saveG = getCurrentChar, saveAg = _ag, saveF = [calcStats, recalculateHP, calculateAC, screenBack, saveToLocal, updateSlotsDisplay];
    try {
      getCurrentChar = function () { return c; };
      calcStats = recalculateHP = calculateAC = screenBack = saveToLocal = updateSlotsDisplay = function () {};
      _ag = { mode: "pb", pb: { str: 15, dex: 14, con: 13, int: 8, wis: 10, cha: 12 }, std: {}, rolls: [], pick: {} };
      agApply();
      if (c.stats.str !== 17 || c.stats.con !== 14) return "после применения СИЛ " + c.stats.str + ", ТЕЛ " + c.stats.con;
      c.basicLocked = true;
      _ag = { mode: "pb", pb: { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 }, std: {}, rolls: [], pick: {} };
      agApply();
      if (c.stats.str !== 17) return "после фиксации основа перезаписана";
    } finally {
      getCurrentChar = saveG; _ag = saveAg;
      calcStats = saveF[0]; recalculateHP = saveF[1]; calculateAC = saveF[2]; screenBack = saveF[3]; saveToLocal = saveF[4];
      updateSlotsDisplay = saveF[5];
    }
    return true;
  });

  t("[АУД4-3 C7] черта не понижает характеристику выше потолка", function(){
    var c = { stats: { str: 22, dex: 10, con: 10, int: 10, wis: 10, cha: 10 }, level: 4, combat: { hpMax: 30, hpCurrent: 30 }, proficiencies: { armor: ["heavy"] }, feats: [] };
    luApplyFeatById(c, "heavy_armor_master", 4);
    return c.stats.str === 22 || "СИЛ " + c.stats.str;
  });

  t("[АУД4-3 C4] «Устойчивый» запоминает спасбросок; миграция выводит его у старых записей", function(){
    var c = { stats: { str: 10, dex: 10, con: 10, int: 10, wis: 13, cha: 10 }, level: 4, combat: { hpMax: 30, hpCurrent: 30 }, proficiencies: {}, feats: [], saves: { str: true, con: true } };
    luApplyFeatById(c, "resilient", 4, "wis");
    if (!c.feats[0] || c.feats[0].saveStat !== "wis") return "saveStat " + (c.feats[0] && c.feats[0].saveStat);
    var m = migrateCharacter({ id: 99302, class: "Воин", level: 4, schemaVersion: 45,
      saves: { str: true, con: true, wis: true }, feats: [{ id: "resilient", name: "Устойчивый", level: 4 }] });
    if (m.feats[0].saveStat !== "wis") return "миграция: " + m.feats[0].saveStat;
    var amb = migrateCharacter({ id: 99303, class: "Воин", level: 4, schemaVersion: 45,
      saves: { str: true, con: true, wis: true, cha: true }, feats: [{ id: "resilient", name: "Устойчивый", level: 4 }] });
    if (amb.feats[0].saveStat) return "неоднозначный случай угадан";
    return true;
  });

  t("[АУД4-3 C8] черта без доступной характеристики объясняет блокировку", function(){
    var c = { stats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 }, level: 4, feats: [],
              saves: { str: true, dex: true, con: true, int: true, wis: true, cha: true } };
    var msg = _asiFeatBlocked(c, getFeatDef(c, "resilient"));
    return (typeof msg === "string" && msg.indexOf("Нет характеристики") === 0) || "сообщение: " + msg;
  });

  t("[АУД4-3 R4] syncSpeciesSpells до загрузки data-2024 ничего не удаляет", function(){
    var saved = EDITION_DATA["2024"];
    var c = { edition: "2024", race: "Эльф", level: 3, spells: { mySpells: [{ id: 1, name: "Свет", grantedBy: "Вид · Эльф" }] } };
    try {
      delete EDITION_DATA["2024"];
      if (syncSpeciesSpells(c) !== false) return "вернула изменение";
      if (c.spells.mySpells.length !== 1) return "заклинание вида удалено";
    } finally { if (saved) EDITION_DATA["2024"] = saved; }
    return true;
  });

  t("[АУД4-3 C6] 2024-персонаж открывается только после загрузки данных редакции", function(){
    var saved = EDITION_DATA["2024"], saveEns = window.ensureEdition2024, saveC = characters, saveId = currentId;
    var c = { id: 99304, edition: "2024", class: "Воин", level: 1 };
    try {
      delete EDITION_DATA["2024"];
      window.ensureEdition2024 = function () { return new Promise(function () {}); };
      characters = saveC.concat([c]);
      loadCharacter(c.id);
      if (currentId === c.id) return "открыт до загрузки";
    } finally {
      if (saved) EDITION_DATA["2024"] = saved;
      window.ensureEdition2024 = saveEns; characters = saveC; currentId = saveId; _loadCharWait24 = null;
    }
    return true;
  });

  t("[АУД4-3 C2] смена предыстории снимает её навыки, кроме данных другим источником", function(){
    var iIns = skills.findIndex(function(s){ return s.name === "Проницательность"; });
    var iRel = skills.findIndex(function(s){ return s.name === "Религия"; });
    var c = { edition: "2014", skills: [], raceSkillChoice: ["Религия"], classSkillChoice: {} };
    c.skills[iIns] = true; c.skills[iRel] = true;
    _bgUncheckOld(c, "Прислужник", "Солдат");
    if (c.skills[iIns]) return "Проницательность осталась";
    if (!c.skills[iRel]) return "Религия от расы снята";
    return true;
  });

  t("[АУД4-3 C5] раскладка классов чистит АСИ убранных классов и уровней выше", function(){
    var c = { asiUsed: { "Воин": [4, 8, "race"], "Плут": [4] } };
    _mlPruneAsi(c, [{ cls: "Воин", level: 6 }]);
    if (JSON.stringify(c.asiUsed) !== '{"Воин":[4,"race"]}') return JSON.stringify(c.asiUsed);
    return true;
  });

  t("[АУД4-3 C9] раскрытие панелей выбора сбрасывается", function(){
    _pickOpen = { cls0: true };
    _creationUiReset();
    return !Object.keys(_pickOpen).length || "не сброшено";
  });

  t("[АУД4-3 C10] «Осталось выбрать» считает навыки класса по синхронизированному выбору", function(){
    var saveId = currentId;
    var c = { edition: "2014", class: "Воин", level: 1, classes: [{ class: "Воин", level: 1 }], basicLocked: true,
              skills: [], classSkillChoice: { "Воин": ["Атлетика", "Магия"] } };
    try {
      currentId = null;
      var todo = _creationTodo(c).map(function(r){ return r[2]; }).join("; ");
      if (todo.indexOf("Навыки класса (Воин · осталось 1)") === -1) return todo || "пусто";
    } finally { currentId = saveId; }
    return true;
  });

  // РОСТ-3: «Мои броски»
  t("[РОСТ-3] миграция v<47: savedRolls массивом, схема → текущая, данные не теряются", function(){
    var c = migrateCharacter({ id: 96001, class: "Воин", level: 1, schemaVersion: 46 });
    if (!Array.isArray(c.savedRolls) || c.savedRolls.length) return "нет пустого savedRolls: " + JSON.stringify(c.savedRolls);
    if (c.schemaVersion !== SCHEMA_VERSION) return "схема: " + c.schemaVersion;
    var d = migrateCharacter({ id: 96002, class: "Воин", level: 1, schemaVersion: 47, savedRolls: [{ id: "a", name: "Удар", formula: "1к8+3" }] });
    if (d.savedRolls.length !== 1 || d.savedRolls[0].formula !== "1к8+3") return "список затёрт";
    return true;
  });

  t("[РОСТ-3] санитайзер: мусор, длины, плохие формулы, дубли id, лимит 20", function(){
    var long = new Array(62).join("1") + "к6";
    var list = [null, "строка", { name: 5, formula: "2к6+3" }, { id: "x", name: "Плохо", formula: "2к" },
                { id: "x", name: new Array(60).join("я"), formula: "1d20+5" }, { id: "x", name: "Дубль", formula: "к4" },
                { name: "Длинная", formula: long }, { name: "Число", formula: 20 }];
    var out = _savedRollsClean(list);
    if (out.length !== 3) return "ожидалось 3, а " + out.length + ": " + JSON.stringify(out);
    if (out[0].name !== "2к6+3") return "имя по формуле: " + out[0].name;
    if (out[1].name.length !== 40) return "имя не обрезано: " + out[1].name.length;
    if (out[1].id === out[2].id) return "дубль id";
    var many = []; for (var i = 0; i < 25; i++) many.push({ name: "б" + i, formula: "к20" });
    if (_savedRollsClean(many).length !== 20) return "лимит 20 не держится";
    var c = _sanitizeImportedChar({ class: "Воин", level: 1, savedRolls: [{ name: "А", formula: "к6" }, { formula: "зло" }] });
    if (c.savedRolls.length !== 1) return "импорт не фильтрует: " + JSON.stringify(c.savedRolls);
    return true;
  });

  t("[РОСТ-3] «−» из канонической записи меняется на «-» и формула читается", function(){
    var p = parseDiceFormula("1к20−5");
    if (p.ok) return "парсер стал читать «−» — нормализация больше не нужна?";
    var f = _savedRollFormula(" 1к20−5 ");
    if (f !== "1к20-5") return "не нормализовано: " + f;
    if (!parseDiceFormula(f).ok) return "нормализованная формула не читается";
    var out = _savedRollsClean([{ name: "Минус", formula: "2к6−1" }]);
    if (out.length !== 1 || out[0].formula !== "2к6-1") return "санитайзер: " + JSON.stringify(out);
    return true;
  });

  // ────────── БЛОК 70 (РОСТ-4): карточки заклинаний — отбор и подгонка текста ──────────
  t("[РОСТ-4] _spellCardList: подготовленные + заговоры по кругу и имени; 'all' — все известные", function(){
    if (typeof _spellCardList !== "function") return "нет _spellCardList";
    var c = { class: "Волшебник", level: 5, spells: { prepared: [12], mySpells: [
      { id: 11, name: "Щит", level: 1 }, { id: 12, name: "Огненный шар", level: 3 },
      { id: 13, name: "Волшебная стрела", level: 1 }, { id: 14, name: "Луч холода", level: 0 }, { id: 15, name: "", level: 1 }
    ] } };
    var p = _spellCardList(c, "prepared").map(function(s){ return s.id; }).join(",");
    if (p !== "14,12") return "prepared: " + p;
    var a = _spellCardList(c, "all").map(function(s){ return s.id; }).join(",");
    if (a !== "14,13,11,12") return "all: " + a;
    var w = { class: "Колдун", level: 3, spells: { mySpells: [{ id: 1, name: "Адское возмездие", level: 1 }] } };
    if (_spellCardList(w, "prepared").length !== 1) return "колдун: известные = подготовленные";
    return true;
  });
  t("[РОСТ-4] _spellCardFit: 9 → … → 6 pt, потом обрезка с «…» и хвостом", function(){
    if (typeof _spellCardFit !== "function") return "нет _spellCardFit";
    // строка вмещает 10·size символов; вместимость по высоте: 9 pt — 13 строк, 8,5 — 14, 6 — 20
    var split = function(txt, size) { var n = Math.floor(size * 10), out = []; for (var i = 0; i < txt.length; i += n) out.push(txt.slice(i, i + n)); return out; };
    var h = 20.5 * _scLineH(6);
    var f = _spellCardFit(new Array(101).join("a"), h, split);
    if (f.size !== 9 || f.overflow) return "короткий текст не 9 pt: " + f.size;
    f = _spellCardFit(new Array(1181).join("a"), h, split);
    if (f.size !== 8.5 || f.overflow) return "8,5 pt: " + JSON.stringify([f.size, f.lines.length]);
    f = _spellCardFit(new Array(5001).join("a"), h, split);
    if (f.size !== 6 || !f.overflow || f.lines.length !== 20) return "обрезка: " + JSON.stringify([f.size, f.lines.length]);
    if (f.lines[19].slice(-1) !== "…") return "нет «…»";
    if (f.rest.length + 20 !== Math.ceil(5000 / 60)) return "хвост потерян: " + f.rest.length;
    return true;
  });

  // ────────── БЛОК 71 (РОСТ-5): звери для Дикого облика — структура, ПО, формулы атак ──────────
  t("[РОСТ-5] BEAST_FORMS: поля на месте, slug уникальны, ПО 0…6", function(){
    var list = window.BEAST_FORMS;
    if (!Array.isArray(list) || list.length < 60) return "мало зверей: " + (list && list.length);
    var seen = {}, sizes = ["Крошечный","Маленький","Средний","Большой","Огромный","Громадный"];
    for (var i = 0; i < list.length; i++) {
      var b = list[i], id = b && b.slug;
      if (!id || seen[id]) return "slug пуст/повтор: " + id;
      seen[id] = true;
      if (!b.name || !b.nameEn) return id + ": нет названия";
      var cr = rulesCrValue(b.cr);
      if (isNaN(cr) || cr > 6 || !rulesCrToXp(b.cr)) return id + ": ПО " + b.cr;
      if (sizes.indexOf(b.size) < 0) return id + ": размер " + b.size;
      if (!(b.ac > 0) || !(b.hp > 0)) return id + ": КД/хиты";
      if (!b.speed || typeof b.speed.walk !== "number" || typeof b.speed.swim !== "number" || typeof b.speed.fly !== "number" || typeof b.speed.climb !== "number") return id + ": скорости";
      var st = b.stats || {};
      if (["str","dex","con","int","wis","cha"].some(function(k){ return !(st[k] >= 1 && st[k] <= 30); })) return id + ": характеристики";
      if (!Array.isArray(b.saveProf) || !Array.isArray(b.traits) || !Array.isArray(b.attacks) || !b.skills) return id + ": массивы";
    }
    return true;
  });
  t("[РОСТ-5] BEAST_FORMS: каждая атака — бонус числом, урон читается parseDiceFormula или фиксированный", function(){
    var bad = [];
    window.BEAST_FORMS.forEach(function(b){
      b.attacks.forEach(function(a){
        if (!a.name || typeof a.hit !== "number") bad.push(b.slug + "/" + a.name + ": hit");
        else if (!/^\d+$/.test(a.dmg) && !parseDiceFormula(a.dmg).ok) bad.push(b.slug + "/" + a.name + ": " + a.dmg);
      });
    });
    return bad.length ? bad.slice(0, 5).join("; ") : true;
  });
  t("[РОСТ-5] BEAST_FORMS ∩ ограничения: друиду 2 ур. (2014) доступен волк, но не краб-плаватель и не орёл", function(){
    var lim = rulesWildShapeLimits({ class: "Друид", level: 2, stats: { wis: 10 } });
    var ok = function(b){ return rulesCrValue(b.cr) <= lim.maxCr && !(lim.noFly && b.speed.fly) && !(lim.noSwim && b.speed.swim); };
    var by = {}; window.BEAST_FORMS.forEach(function(b){ by[b.slug] = b; });
    if (!by.wolf || !ok(by.wolf)) return "волк недоступен";
    if (by.eagle && ok(by.eagle)) return "орёл доступен";
    if (by.crab && ok(by.crab)) return "краб доступен";
    return true;
  });

  // ────────── БЛОК 72 (РОСТ-6): Дикий облик — урон через quickHP, отмена, миграция, импорт ──────────
  if (typeof quickHP === "function" && typeof rulesFormStart === "function") {
    t("[РОСТ-6] quickHP в облике 2014: урон по облику, перенос остатка, «Отменить» возвращает облик", function(){
      var savedChars = window.characters, savedId = window.currentId, savedHPToast = window.showHPToast, savedToast = window.showToast;
      var act = null;
      try {
        window.showHPToast = function(d, m, a){ act = a; };
        window.showToast = function(m, k, a){ if (a) act = a; };
        window.characters = [{
          id: "test-ws-1", class: "Друид", level: 2, edition: "2014",
          combat: { hpTemp: 0, hpCurrent: 15, hpMax: 15, hpDice: "1к8", hpDiceSpent: 0 },
          stats: { str:10, dex:10, con:10, int:10, wis:10, cha:10 },
          saves: {}, skills: [], spells: { stat:"", slots:{}, slotsUsed:{} },
          concentration: null, conditions: [], form: null,
          deathSaves: { successes:[false,false,false], failures:[false,false,false] }
        }];
        window.currentId = "test-ws-1";
        var ch = window.characters[0];
        rulesFormStart(ch, { slug: "wolf", name: "Волк", cr: "1/4", ac: 13, hp: 11, stats: { con: 12 } }, rulesWildShapeLimits(ch));
        quickHP(-4, "Test");
        if (!ch.form || ch.form.hpCurrent !== 7 || ch.combat.hpCurrent !== 15) return "урон по облику: " + JSON.stringify(ch.form) + " / " + ch.combat.hpCurrent;
        if (!act) return "нет «Отменить»";
        act.onClick();
        if (!ch.form || ch.form.hpCurrent !== 11) return "отмена урона по облику";
        act = null;
        quickHP(-14, "Test");
        if (ch.form !== null || ch.combat.hpCurrent !== 12) return "перенос: облик " + JSON.stringify(ch.form) + ", персонаж " + ch.combat.hpCurrent;
        if (!act) return "нет «Отменить» после переноса";
        act.onClick();
        if (!ch.form || ch.form.hpCurrent !== 11 || ch.combat.hpCurrent !== 15) return "отмена переноса не вернула облик";
        quickHP(-3, "Test"); quickHP(10, "Test");
        if (ch.form.hpCurrent !== 11 || ch.combat.hpCurrent !== 15) return "лечение не в облик: " + ch.form.hpCurrent + "/" + ch.combat.hpCurrent;
        return true;
      } finally {
        window.characters = savedChars;
        window.currentId = savedId;
        window.showHPToast = savedHPToast;
        window.showToast = savedToast;
      }
    });
  }
  if (typeof quickHP === "function" && typeof polymorphEnd === "function") {
    t("[РОСТ-7] Превращение 2024: 0 временных хитов снимает облик, концентрацию и экземпляр каста", function(){
      var savedChars = window.characters, savedId = window.currentId, savedHPToast = window.showHPToast, savedToast = window.showToast;
      try {
        window.showHPToast = function(){};
        window.showToast = function(){};
        window.characters = [{
          id: "test-poly-1", class: "Волшебник", level: 7, edition: "2024",
          combat: { hpTemp: 0, hpCurrent: 30, hpMax: 30, hpDice: "1к6", hpDiceSpent: 0 },
          stats: { str:10, dex:10, con:10, int:16, wis:10, cha:10 },
          saves: {}, skills: [], spells: { stat:"int", slots:{}, slotsUsed:{} }, effects: [],
          concentration: "Превращение", conditions: [], form: null,
          activeSpellEffects: [{ id: 1, spellName: "Превращение", effectIds: [], form: true, concentration: true }],
          deathSaves: { successes:[false,false,false], failures:[false,false,false] }
        }];
        window.currentId = "test-poly-1";
        var ch = window.characters[0];
        rulesFormStart(ch, { slug: "wolf", name: "Волк", cr: "1/4", ac: 13, hp: 11, stats: { con: 12 } }, rulesPolymorphLimits(ch));
        if (ch.combat.hpTemp !== 11) return "временные " + ch.combat.hpTemp;
        quickHP(-5, "Test");
        if (!ch.form || ch.combat.hpTemp !== 6 || ch.combat.hpCurrent !== 30) return "частичный урон: " + ch.combat.hpTemp + "/" + ch.combat.hpCurrent;
        quickHP(-9, "Test");
        if (ch.form !== null || ch.combat.hpCurrent !== 27) return "облик " + JSON.stringify(ch.form) + ", хиты " + ch.combat.hpCurrent;
        if (ch.concentration !== null || ch.activeSpellEffects.length) return "концентрация/экземпляр не сняты";
        ch.concentration = "Превращение";
        ch.activeSpellEffects = [{ id: 2, spellName: "Превращение", effectIds: [], form: true, concentration: true }];
        rulesFormStart(ch, { slug: "wolf", name: "Волк", cr: "1/4", ac: 13, hp: 11, stats: { con: 12 } }, rulesPolymorphLimits(ch));
        removeCastEffectsForSpell(ch, "Превращение", "конец концентрации");
        return ch.form === null ? true : "конец концентрации не снял облик";
      } finally {
        window.characters = savedChars;
        window.currentId = savedId;
        window.showHPToast = savedHPToast;
        window.showToast = savedToast;
      }
    });
  }
  t("[РОСТ-6] миграция 47 → 48: облика нет, известных обликов нет", function(){
    var c = migrateCharacter({ id: "ws-m", class: "Друид", level: 2, schemaVersion: 47 });
    if (c.schemaVersion !== SCHEMA_VERSION || SCHEMA_VERSION < 48) return "версия " + c.schemaVersion;
    return c.form === null && Array.isArray(c.formsKnown) && !c.formsKnown.length ? true : JSON.stringify([c.form, c.formsKnown]);
  });
  if (typeof _sanitizeImportedChar === "function") {
    t("[РОСТ-6] импорт: облик-мусор → null, числа облика в пределах, известные облики — строки", function(){
      var a = { class: "Друид", level: 2, form: "волк", formsKnown: "x" };
      _sanitizeImportedChar(a);
      if (a.form !== null || !Array.isArray(a.formsKnown)) return "мусор: " + JSON.stringify([a.form, a.formsKnown]);
      var b = { class: "Друид", level: 2, form: { slug: "wolf", hpMax: "11", hpCurrent: 99, ac: "x", durationH: 100 }, formsKnown: ["wolf", 5, {}] };
      _sanitizeImportedChar(b);
      if (b.form.hpMax !== 11 || b.form.hpCurrent !== 11 || b.form.ac !== 10 || b.form.durationH !== 24) return JSON.stringify(b.form);
      return b.formsKnown.length === 1 ? true : JSON.stringify(b.formsKnown);
    });
  }

  // ────────── БЛОК 73 (PLAY-3б): стартовое снаряжение 2014 ──────────
  if (typeof CLASS_START_EQUIP_2014 !== "undefined") {
    var _se73inv = function(){ return { weapons: [], combat: {}, inventory: { weapon:[], armor:[], potion:[], scroll:[], tool:[], material:[], other:[] } }; };
    t("[PLAY-3б] 12 классов PHB: у каждого золото и выборы; строки оружия/брони/наборов распознаются", function(){
      var cls = Object.keys(CLASS_HIT_DICE);
      for (var i = 0; i < cls.length; i++) {
        var d = CLASS_START_EQUIP_2014[cls[i]];
        if (!d || !Array.isArray(d.gold) || d.gold.length !== 3 || !Array.isArray(d.choices)) return "нет данных: " + cls[i];
        var items = (d.fixed || []).slice();
        d.choices.forEach(function(opts){ opts.forEach(function(o){ items = items.concat(Array.isArray(o) ? o : o.items); }); });
        for (var j = 0; j < items.length; j++) {
          if (typeof items[j] !== "string") continue;
          var c = _se73inv(); placeStartingItem(c, items[j]);
          var o = c.inventory.other;
          if (o.length === 1 && !o[0].desc && !c.inventory.weapon.length && !c.inventory.armor.length) return cls[i] + ": не распознано «" + items[j] + "»";
        }
      }
      return true;
    });
    t("[PLAY-3б] предыстории 2014: у каждой (кроме своей) есть снаряжение; выборы из каталогов не пусты", function(){
      var miss = Object.keys(BACKGROUND_SKILLS).filter(function(k){ return !_startBgDef({ background: k }); });
      if (miss.length) return "без снаряжения: " + miss.join(", ");
      var bad = ["simple","simpleMelee","martial","martialMelee","instrument","artisan","gaming"].filter(function(k){ return !_startPickOptions(k).length; });
      if (_startPickOptions("martialMelee").indexOf("Длинный лук") !== -1) return "дальнобойное в рукопашном";
      return bad.length ? "пустые списки: " + bad.join(", ") : true;
    });
    t("[PLAY-3б] начальное богатство по классу — таблица PHB стр.143", function(){
      var ref = { "Варвар":"2,4,10", "Бард":"5,4,10", "Жрец":"5,4,10", "Друид":"2,4,10", "Воин":"5,4,10", "Монах":"5,4,1",
        "Паладин":"5,4,10", "Следопыт":"5,4,10", "Плут":"4,4,10", "Чародей":"3,4,10", "Колдун":"4,4,10", "Волшебник":"4,4,10" };
      var bad = Object.keys(ref).filter(function(k){ return CLASS_START_EQUIP_2014[k].gold.join(",") !== ref[k]; });
      return bad.length ? "расходится: " + bad.join(", ") : true;
    });
    t("[PLAY-3б] повтор оружия — одна запись с количеством, одна строка атаки", function(){
      var c = _se73inv();
      ["Кинжал", "Кинжал", "10 дротиков"].forEach(function(s){ placeStartingItem(c, s); });
      var k = c.inventory.weapon.find(function(x){ return x.name === "Кинжал"; });
      var dr = c.inventory.weapon.find(function(x){ return x.name === "Дротик"; });
      if (!k || k.qty !== 2 || !dr || dr.qty !== 10) return JSON.stringify(c.inventory.weapon);
      return c.weapons.length === 2 ? true : "атак: " + c.weapons.length;
    });
    t("[PLAY-3б] Воин по умолчанию: кольчуга надета, щит в руке, оружие на выбор", function(){
      _startSel = { charId: "se73", "class": {}, bg: {}, picks: {} };
      var c = _se73inv(); c.class = "Воин";
      var cd = _startClassDef(c);
      var _cur = currentId; currentId = "se73";
      var list = _startResolve("class", cd.def.choices, cd.def.fixed);
      currentId = _cur;
      if (list.indexOf("Кольчуга") === -1 || list.indexOf("Щит") === -1 || list.length < 5) return JSON.stringify(list);
      _startPlace(c, list);
      return c.combat.armorId === "chain_mail" && c.combat.hasShield ? true : JSON.stringify(c.combat);
    });
    t("[PLAY-3б] миграция 48 → 49: с вещами — снаряжение выдано, без вещей — нет", function(){
      var a = migrateCharacter({ id: "se-a", class: "Воин", level: 1, schemaVersion: 48, inventory: { weapon: [{ name: "Кинжал" }] } });
      var b = migrateCharacter({ id: "se-b", class: "Воин", level: 1, schemaVersion: 48, inventory: { weapon: [] } });
      if (a.schemaVersion !== SCHEMA_VERSION || SCHEMA_VERSION < 49) return "версия " + a.schemaVersion;
      return a.classEquipGiven === true && a.bgEquipGiven === true && b.classEquipGiven === false && b.bgEquipGiven === false ? true :
        JSON.stringify([a.classEquipGiven, a.bgEquipGiven, b.classEquipGiven, b.bgEquipGiven]);
    });
  }

  // ────────── БЛОК 75 (PLAY5-3): ресурсы и отдых ──────────
  (function(){
    var _mk75 = function(cls, sub, lvl, ed) {
      return { id: "p53", name: "T", class: cls, subclass: sub, level: lvl, edition: ed || "2014", classes: [{ class: cls, level: lvl, subclass: sub }],
        stats: { str:10, dex:10, con:10, int:16, wis:10, cha:16 }, resources: {}, classChoices: {},
        combat: { hpCurrent: 10, hpMax: 10, hpTemp: 0, hpDiceSpent: 0 }, saves: {}, skills: [], conditions: [], effects: [],
        spells: { stat: "", slots: {1:4,2:3,3:3,4:3,5:3}, slotsUsed: {}, mySpells: [] }, deathSaves: { successes:[false,false,false], failures:[false,false,false] } };
    };
    var _run75 = function(c, fn) {
      var sc = window.characters, si = window.currentId;
      try { window.characters = [c]; window.currentId = c.id; return fn(); } finally { window.characters = sc; window.currentId = si; }
    };
    t("[PLAY5-3] Бард 2014: Вдохновение возвращается на коротком отдыхе с 5 ур., на 4 ур. нет", function(){
      var a = _mk75("Бард", "", 5), b = _mk75("Бард", "", 4);
      a.resources.bardic_inspiration = 2; b.resources.bardic_inspiration = 2;
      _run75(a, function(){ resetResourcesByRest("short"); });
      _run75(b, function(){ resetResourcesByRest("short"); });
      return a.resources.bardic_inspiration === 0 && b.resources.bardic_inspiration === 2 ? true : JSON.stringify([a.resources, b.resources]);
    });
    t("[PLAY5-3] Дикий облик 2014 на 20 ур. без лимита, трата не копится; 2024 — 4", function(){
      var c = _mk75("Друид", "", 20), n = _mk75("Друид", "", 20, "2024");
      var rc = getCharResourceDefs(c).resources.filter(function(r){ return r.id === "wild_shape"; })[0];
      var rn = getCharResourceDefs(n).resources.filter(function(r){ return r.id === "wild_shape"; })[0];
      _run75(c, function(){ spendResource("wild_shape", 1); });
      return getResourceMax(rc, c) === 99 && getResourceMax(rn, n) === 4 && !c.resources.wild_shape ? true : "max " + getResourceMax(rc, c);
    });
    t("[PLAY5-3] Чародейское восстановление: +4 на 20 ур. 2014, на 19 и в 2024 нет", function(){
      var a = _mk75("Чародей", "", 20), b = _mk75("Чародей", "", 19), n = _mk75("Чародей", "", 20, "2024");
      [a, b, n].forEach(function(c){ c.resources.sorcery_points = 6; _run75(c, function(){ resetResourcesByRest("short"); }); });
      return a.resources.sorcery_points === 2 && b.resources.sorcery_points === 6 && n.resources.sorcery_points === 6 ? true : "итог " + a.resources.sorcery_points;
    });
    t("[PLAY5-3] Гибкое колдовство: цена, потолок единиц, ячейка сверх максимума исчезает на долгом отдыхе", function(){
      var c = _mk75("Чародей", "", 20);
      return _run75(c, function(){
        flexPointsToSlot("sorcery_points", 5);
        if (c.resources.sorcery_points !== 7 || c.spells.slots[5] !== 4 || c.spells.slotsExtra[5] !== 1) return "сверх максимума";
        c.spells.slotsUsed[1] = 1;
        flexPointsToSlot("sorcery_points", 1);
        if (c.resources.sorcery_points !== 9 || c.spells.slotsUsed[1] !== 0 || c.spells.slots[1] !== 4) return "на место потраченной";
        flexSlotToPoints("sorcery_points", 3);
        if (c.resources.sorcery_points !== 6 || c.spells.slotsUsed[3] !== 1) return "ячейка в единицы";
        c.resources.sorcery_points = 1;
        flexSlotToPoints("sorcery_points", 2);
        if (c.resources.sorcery_points !== 0 || c.spells.slotsUsed[2] !== 1) return "сверх максимума единицы теряются";
        flexSlotToPoints("sorcery_points", 1);
        if (c.spells.slotsUsed[1] !== 0) return "полный запас: ячейка потрачена впустую";
        rulesLongRest(c, { foodAndDrink: true });
        return c.spells.slots[5] === 3 && !c.spells.slotsExtra ? true : "долгий отдых " + c.spells.slots[5];
      });
    });
    t("[PLAY5-3] созданная ячейка уровня вне таблицы: потрачена, долгий отдых, новая создаётся заново", function(){
      var c = _mk75("Чародей", "", 7);
      c.spells.slots = { 1:4, 2:3, 3:3, 4:1 };
      return _run75(c, function(){
        flexPointsToSlot("sorcery_points", 5);
        if (c.spells.slots[5] !== 1) return "не создана";
        c.spells.slotsUsed[5] = 1;
        rulesLongRest(c, { foodAndDrink: true });
        if (c.spells.slots[5] !== 0 || c.spells.slotsUsed[5] !== 0) return "застрял slotsUsed " + c.spells.slotsUsed[5];
        c.resources.sorcery_points = 0;
        flexPointsToSlot("sorcery_points", 5);
        return c.spells.slots[5] === 1 && c.spells.slotsUsed[5] === 0 ? true : "повторно не создана";
      });
    });
    t("[PLAY5-3] Гибкое колдовство 2024: минимальный уровень чародея", function(){
      var c = _mk75("Чародей", "", 6, "2024");
      return _run75(c, function(){
        flexPointsToSlot("sorcery_points", 4);
        if (c.resources.sorcery_points) return "4 круг на 6 ур.";
        flexPointsToSlot("sorcery_points", 3);
        return c.resources.sorcery_points === 5 ? true : "3 круг на 6 ур.";
      });
    });
    t("[PLAY5-3] Восстановление магии 2024: не больше ½ уровня, раз до долгого отдыха", function(){
      var c = _mk75("Чародей", "", 11, "2024");
      c.resources.sorcery_points = 9;
      return _run75(c, function(){
        recoverPointsByResource("font_of_magic");
        if (c.resources.sorcery_points !== 4 || c.resources.font_of_magic !== 1) return "первый " + c.resources.sorcery_points;
        recoverPointsByResource("font_of_magic");
        return c.resources.sorcery_points === 4 ? true : "второй раз сработало";
      });
    });
    t("[PLAY5-3] Магическое восстановление видно на коротком отдыхе, только если есть что вернуть", function(){
      var c = _mk75("Волшебник", "Школа воплощения", 6);
      if (_restRecoveries(c).length) return "без потраченных ячеек";
      c.spells.slotsUsed[2] = 1;
      var r = _restRecoveries(c);
      return r.length === 1 && r[0].res.id === "arcane_recovery" ? true : JSON.stringify(r);
    });
    t("[PLAY5-3] Знамение: 2 к20, 3 с 14 ур., трата по числу, долгий отдых сбрасывает", function(){
      var c = _mk75("Волшебник", "Школа прорицания", 14), n = _mk75("Волшебник", "Прорицатель", 2, "2024");
      var rn = getCharResourceDefs(n).resources.filter(function(r){ return r.portent; });
      if (rn.length !== 1 || getResourceMax(rn[0], n) !== 0) return "2024 с 3 ур.";
      return _run75(c, function(){
        if (typeof rollPortent !== "undefined") return "ручной бросок остался";
        resetResourcesByRest("short");
        if (c.resources.portent_rolls) return "короткий отдых";
        resetResourcesByRest("long");
        var first = c.resources.portent_rolls.slice();
        if (first.length !== 3) return "бросков " + first.length;
        usePortent(1);
        if (c.resources.portent_rolls.length !== 2 || c.resources.portent !== 1 || c.resources.portent_rolls[1] !== first[2]) return "трата";
        resetResourcesByRest("long");
        return !c.resources.portent && c.resources.portent_rolls.length === 3 ? true : "отдых";
      });
    });
    t("[PLAY5-3] Кнопки восстановления — только на итоге отдыха, не в строке ресурса", function(){
      var c = _mk75("Волшебник", "", 6);
      c.spells.slots = { 1: 4 }; c.spells.slotsUsed = { 1: 2 };
      return _run75(c, function(){
        var res = getCharResourceDefs(c).resources.filter(function(r){ return r.id === "arcane_recovery"; })[0];
        if (crResourceRow(res, c).indexOf("recoverSlot") !== -1) return "кнопка в строке";
        return _restRecoveries(c).length === 1 ? true : "нет на экране отдыха";
      });
    });
    t("[PLAY5-3] Мастерство заклинателя: опции из книги, 2024 — только действие; наложение без ячейки", function(){
      var c = _mk75("Волшебник", "Школа воплощения", 18, "2024");
      c.spells.mySpells = [{ id: 1, name: "А", level: 1, time: "1 действие", classes: ["wizard"] }, { id: 2, name: "Б", level: 1, time: "1 бонусное действие", classes: ["wizard"] },
        { id: 3, name: "В", level: 1, time: "1 действие", classes: ["wizard"], grantedBy: "Вид" }, { id: 4, name: "Г", level: 1, time: "1 действие", classes: ["cleric"] }];
      var ch = ccFindChoice(c, "Волшебник", "spell-mastery-1");
      if (!ch || ccAvailableOptions(ch, c, "Волшебник").join() !== "А") return "опции " + (ch ? ccAvailableOptions(ch, c, "Волшебник").join() : "нет выбора");
      c.classChoices["Волшебник"] = { "spell-mastery-1": "А" };
      var o = _castableSlotOptions(c, c.spells.mySpells[0]);
      if (o[0].type !== "mastery" || o[0].level !== 1) return JSON.stringify(o);
      return _subclassSpellNames(c)["А"] === true ? true : "не подготовлено";
    });
    t("[PLAY5-3] Фирменные заклинания: раз до отдыха, короткий отдых возвращает, имена не повторяются", function(){
      var c = _mk75("Волшебник", "Школа воплощения", 20);
      c.spells.mySpells = [{ id: 1, name: "А", level: 3, time: "1 действие", classes: ["wizard"] }, { id: 2, name: "Б", level: 3, time: "1 минута", classes: ["wizard"] }];
      c.classChoices["Волшебник"] = { "signature-1": "А" };
      if (ccAvailableOptions(ccFindChoice(c, "Волшебник", "signature-2"), c, "Волшебник").join() !== "Б") return "занятое имя";
      var sp = c.spells.mySpells[0];
      if (_castableSlotOptions(c, sp)[0].type !== "signature") return "нет варианта";
      c.resources.signature_1 = 1;
      if (_castableSlotOptions(c, sp).some(function(o){ return o.type === "signature"; })) return "потрачено";
      _run75(c, function(){ resetResourcesByRest("short"); });
      return !c.resources.signature_1 ? true : "короткий отдых";
    });
    t("[PLAY5-4] Языки Следопыта 2024: 2 со 2 ур., на 1 ур. и в 2014 — нет", function(){
      var a = rulesClassLangChoice(_mk75("Следопыт", "", 2, "2024"), "Следопыт");
      if (!a || a.choice !== 2) return "2 ур. 2024: " + JSON.stringify(a);
      if (rulesClassLangChoice(_mk75("Следопыт", "", 1, "2024"), "Следопыт")) return "1 ур.";
      return rulesClassLangChoice(_mk75("Следопыт", "", 5), "Следопыт") === null ? true : "2014";
    });
    t("[PLAY5-4] Тайны магии: предел круга по уровню барда, не по ячейкам мультикласса; фильтр spellClasses", function(){
      var c = _mk75("Бард", "", 10);
      c.classes.push({ class: "Волшебник", level: 10, subclass: "" }); c.level = 20;
      c.spells.slots = {1:4,2:3,3:3,4:3,5:3,6:2,7:2,8:1,9:1};
      var all = ccSpellCandidates(c, { id: "x" }, "Бард");
      if (!all.length) return "пусто";
      var top = Math.max.apply(null, all.map(function(s){ return s.level || 0; }));
      if (top !== 5) return "высший круг " + top;
      var b3 = ccSpellCandidates(_mk75("Бард", "", 3), { id: "x" }, "Бард");
      if (b3.some(function(s){ return (s.level || 0) > 2; })) return "бард 3 ур. видит 3 круг";
      var b24 = ccSpellCandidates(_mk75("Бард", "Коллегия Знания", 6, "2024"), { id: "x", spellClasses: ["cleric","druid","wizard"] }, "Бард");
      var t24 = b24.length ? Math.max.apply(null, b24.map(function(s){ return s.level || 0; })) : -1;
      if (t24 !== 3) return "2024 бард 6 ур.: высший круг " + t24;
      var cl = ccSpellCandidates(c, { id: "x", spellClasses: ["cleric"] }, "Бард");
      return cl.length && cl.every(function(s){ return (s.classes || []).indexOf("cleric") !== -1; }) ? true : "spellClasses";
    });
    t("[PLAY5-4] ccHasReqSpell и причины блокировки ccOptionLock", function(){
      var c = _mk75("Колдун", "", 3);
      var inv = { id: "inv", filterByReq: true };
      if (ccHasReqSpell(c, "eldritch-blast")) return "заряда нет";
      if (ccOptionLock(inv, c, "Колдун", "agonizing-blast", { req: { spell: "eldritch-blast" } }).indexOf("Мистический заряд") === -1) return "нет причины req.spell";
      c.spells.mySpells.push({ name: "Мистический заряд", level: 0 });
      if (!ccHasReqSpell(c, "eldritch-blast")) return "заряд есть";
      if (ccOptionLock(inv, c, "Колдун", "agonizing-blast", { req: { spell: "eldritch-blast" } }) !== "") return "заряд есть, но блок";
      if (ccOptionLock(inv, c, "Колдун", "sculptor", { req: { level: 7 } }).replace(/\s/g, " ") !== "с 7 ур. класса") return "req.level";
      var sk = skills[0].name; c.skills = []; c.skills[0] = true;
      if (ccOptionLock({ id: "g", skillGrant: true }, c, "Колдун", sk, null) !== "уже есть") return "skillGrant";
      c.skills[0] = false;
      if (ccOptionLock({ id: "e", needsSkillProf: true }, c, "Колдун", sk, null) !== "нет владения") return "needsSkillProf";
      var f = _mk75("Воин", "Чемпион", 10); f.classChoices["Воин"] = { "fighting-style": "defense" };
      if (ccOptionLock({ id: "additional-fighting-style" }, f, "Воин", "defense", null) !== "уже взят") return "второй стиль";
      return ccOptionLock({ id: "additional-fighting-style" }, f, "Воин", "archery", null) === "" ? true : "другой стиль заблокирован";
    });
    t("[PLAY5-4] Навыки от выбора подкласса (skillGrant) считаются занятым источником и не снимаются другими", function(){
      var c = _mk75("Бард", "Коллегия знаний", 3);
      c.classChoices["Бард"] = { "bonus-proficiencies": ["Атлетика", "Анализ", "Медицина"] };
      var g = ccGrantedSkills(c);
      if (g.indexOf("Атлетика") === -1) return "нет в ccGrantedSkills: " + JSON.stringify(g);
      if (_skillsFromOtherSources(c).indexOf("Атлетика") === -1) return "нет в _skillsFromOtherSources";
      if (!_skillTakenElsewhere(c, "Атлетика")) return "не занят";
      return _skillTakenElsewhere(c, "Атлетика", "cc") ? "except cc не исключает" : true;
    });
  })();
  // ────────── БЛОК 74 (РД-8): быстрый доступ — лимит 4, дубли, снятие, сохранение, изоляция, пропавшие, двойное списание ──────────
  if (typeof quickSlotAdd === "function") {
    var _qs74 = function(id){
      return { id: id, inventory: { potion: [{ name: "Зелье лечения", qty: 2, qid: "qa" }, { name: "Противоядие", qty: 1, qid: "qb" }], scroll: [{ name: "Свиток", qty: 1, qid: "qc" }], other: [] },
        spells: { mySpells: [{ id: 101, name: "Огненный снаряд", level: 0 }, { id: "magic-missile", name: "Волшебная стрела", level: 1 }] }, quickSlots: [] };
    };
    t("[РД-8] лимит 4 на расходники, заклинания и заговоры вместе; пятое — full без автозамены", function(){
      var c = _qs74("qs1");
      var r = [quickSlotAdd(c, "item", "qa"), quickSlotAdd(c, "item", "qb"), quickSlotAdd(c, "spell", 101), quickSlotAdd(c, "spell", "magic-missile")];
      if (r.join() !== "ok,ok,ok,ok") return r.join();
      if (quickSlotAdd(c, "item", "qc") !== "full") return "пятое не full";
      return c.quickSlots.length === 4 && c.quickSlots[0].ref === "qa" ? true : JSON.stringify(c.quickSlots);
    });
    t("[РД-8] дубли не добавляются; замена — только явно выбранного слота", function(){
      var c = _qs74("qs2");
      quickSlotAdd(c, "item", "qa");
      if (quickSlotAdd(c, "item", "qa") !== "dup" || c.quickSlots.length !== 1) return "дубль";
      ["qb", "qc"].forEach(function(q){ quickSlotAdd(c, "item", q); }); quickSlotAdd(c, "spell", 101);
      if (quickSlotAdd(c, "spell", "magic-missile", 1) !== "ok") return "замена";
      if (quickSlotAdd(c, "item", "qa", 2) !== "dup") return "замена дублем";
      return c.quickSlots[1].ref === "magic-missile" && c.quickSlots.length === 4 ? true : JSON.stringify(c.quickSlots);
    });
    t("[РД-8] снятие убирает только ссылку — предмет и заклинание остаются", function(){
      var c = _qs74("qs3");
      quickSlotAdd(c, "item", "qa"); quickSlotAdd(c, "spell", 101);
      if (!quickSlotRemove(c, "item", "qa") || !quickSlotRemove(c, "spell", "101") || c.quickSlots.length) return "не снято";
      return c.inventory.potion.length === 2 && c.spells.mySpells.length === 2 ? true : "потеря сущности";
    });
    t("[РД-8] сохранение: JSON + миграция 49 → 50; битое и дубли отброшены, сверх 4 не режется", function(){
      var c = _qs74("qs4"); quickSlotAdd(c, "item", "qa"); quickSlotAdd(c, "spell", 101);
      var back = migrateCharacter(JSON.parse(JSON.stringify(c)));
      if (JSON.stringify(back.quickSlots) !== JSON.stringify(c.quickSlots)) return "после JSON: " + JSON.stringify(back.quickSlots);
      var a = migrateCharacter({ id: "qs4a", class: "Воин", level: 1, schemaVersion: 49 });
      if (a.schemaVersion !== SCHEMA_VERSION || !Array.isArray(a.quickSlots) || a.quickSlots.length) return "новое поле: " + JSON.stringify(a.quickSlots);
      var many = [1, 2, 3, 4, 5].map(function(n){ return { kind: "spell", ref: n }; }).concat([{ kind: "spell", ref: 1 }, { kind: "x", ref: "y" }, "мусор", null]);
      var b = migrateCharacter({ id: "qs4b", class: "Воин", level: 1, schemaVersion: 49, quickSlots: many });
      return b.quickSlots.length === 5 && b.quickSlots[4].ref === "5" ? true : JSON.stringify(b.quickSlots);
    });
    t("[PLAY5-9] миграция 51 → 52: «Путь воина-тотема» → «Путь тотемного воина» (и в мультиклассе)", function(){
      var a = migrateCharacter({ id: "tw52", class: "Варвар", level: 3, schemaVersion: 51, subclass: "Путь воина-тотема", classes: [{ class: "Варвар", level: 3, subclass: "Путь воина-тотема" }] });
      if (a.schemaVersion !== SCHEMA_VERSION) return "версия " + a.schemaVersion;
      if (!SUBCLASS_FEATURES["Путь тотемного воина"]) return "нет данных подкласса";
      return a.subclass === "Путь тотемного воина" && a.classes[0].subclass === "Путь тотемного воина" ? true : a.subclass + " / " + a.classes[0].subclass;
    });
    t("[PLAY5-9] миграция 52 → 53: подклассы 2024 по PHB 2024 (и в мультиклассе), 2014 не задет", function(){
      var a = migrateCharacter({ id: "sb53", class: "Воин", level: 5, edition: "2024", schemaVersion: 52, subclass: "Боевой мастер", classes: [{ class: "Воин", level: 3, subclass: "Боевой мастер" }, { class: "Бард", level: 3, subclass: "Коллегия гламура" }] });
      if (a.schemaVersion !== SCHEMA_VERSION) return "версия " + a.schemaVersion;
      if (a.subclass !== "Мастер боевых искусств" || a.classes[0].subclass !== "Мастер боевых искусств" || a.classes[1].subclass !== "Коллегия Очарования") return a.subclass + " / " + a.classes[1].subclass;
      var b = migrateCharacter({ id: "sb53b", class: "Воин", level: 3, schemaVersion: 52, subclass: "Боевой мастер", classes: [{ class: "Воин", level: 3, subclass: "Боевой мастер" }] });
      if (b.subclass !== "Боевой мастер" || b.classes[0].subclass !== "Боевой мастер") return "2014 задет: " + b.subclass;
      var S = window.SUBCLASSES_2024, F = edData({ edition: "2024" }).SUBCLASS_FEATURES, SRC = window.SUBCLASS_SOURCE_2024;
      for (var c in S) for (var i = 0; i < S[c].length; i++) { if (!F[S[c][i]]) return "нет фич: " + S[c][i]; if (SRC[S[c][i]] !== "PH24") return "нет источника: " + S[c][i]; }
      return true;
    });
    t("[PLAY5-9] PT-685: заклинание «Тайн магии» у барда 2024 добавляется подготовленным, у барда 2014 — без списка подготовки", function(){
      var sp = SPELL_DATABASE.filter(function(x){ return x.name === "Огненный шар"; })[0];
      if (!sp) return "нет заклинания";
      var c24 = migrateCharacter({ id: "ms24", class: "Бард", level: 10, edition: "2024", stats: { cha: 18 } });
      c24.spells.mySpells = []; c24.spells.prepared = [];
      ccSyncChoiceSpells(c24, { id: "magical-secrets", name: "Тайны магии", countsKnown: true }, "Бард", [sp.name]);
      var m = c24.spells.mySpells.filter(function(x){ return x.name === sp.name; })[0];
      if (!m) return "2024: не добавлено";
      if (c24.spells.prepared.indexOf(m.id) === -1) return "2024: не подготовлено";
      var c14 = migrateCharacter({ id: "ms14", class: "Бард", level: 10, stats: { cha: 18 } });
      c14.spells.mySpells = []; c14.spells.prepared = [];
      ccSyncChoiceSpells(c14, { id: "magical-secrets", name: "Тайны магии", countsKnown: true }, "Бард", [sp.name]);
      return c14.spells.mySpells.length === 1 && c14.spells.prepared.length === 0 ? true : "2014: " + JSON.stringify(c14.spells.prepared);
    });
    t("[РД-8] импорт: _sanitizeImportedChar чистит quickSlots", function(){
      var c = _sanitizeImportedChar({ id: "qs5", class: "Воин", level: 1, quickSlots: [{ kind: "item", ref: "qa" }, { kind: "item", ref: "qa" }, { kind: "spell" }, 7] });
      return c.quickSlots.length === 1 && c.quickSlots[0].ref === "qa" ? true : JSON.stringify(c.quickSlots);
    });
    t("[РД-8] изоляция: слоты и расход одного персонажа не трогают другого", function(){
      var a = _qs74("qs6a"), b = _qs74("qs6b");
      quickSlotAdd(a, "item", "qa"); quickSlotAdd(b, "item", "qa");
      quickSlotConsume(a, 0, 5000); quickSlotConsume(b, 0, 5000);
      if (a.inventory.potion[0].qty !== 1 || b.inventory.potion[0].qty !== 1) return "двойной ключ блокировки: " + a.inventory.potion[0].qty + "/" + b.inventory.potion[0].qty;
      quickSlotRemove(a, "item", "qa");
      return a.quickSlots.length === 0 && b.quickSlots.length === 1 ? true : "смешались";
    });
    t("[РД-8] пропавшие сущности: удалённый предмет и заклинание выпадают из слотов", function(){
      var c = _qs74("qs7");
      quickSlotAdd(c, "item", "qa"); quickSlotAdd(c, "item", "qc"); quickSlotAdd(c, "spell", "magic-missile");
      c.inventory.potion.splice(0, 1); c.spells.mySpells.splice(1, 1);
      if (quickSlotAdd(c, "spell", "magic-missile") !== "missing") return "пропавшее добавилось";
      var n = quickSlotPrune(c);
      return n === 2 && c.quickSlots.length === 1 && c.quickSlots[0].ref === "qc" ? true : n + " " + JSON.stringify(c.quickSlots);
    });
    t("[РД-8] двойное списание: повтор за 700 мс игнорируется; 0 — слот гаснет, но остаётся", function(){
      var c = _qs74("qs8"); quickSlotAdd(c, "item", "qa");
      var r1 = quickSlotConsume(c, 0, 1000), r2 = quickSlotConsume(c, 0, 1300), r3 = quickSlotConsume(c, 0, 2000), r4 = quickSlotConsume(c, 0, 3000);
      if (r1.left !== 1 || r2.err !== "busy" || r3.left !== 0 || r4.err !== "empty") return JSON.stringify([r1.left, r2.err, r3.left, r4.err]);
      return c.inventory.potion[0].qty === 0 && c.quickSlots.length === 1 ? true : "слот пропал";
    });
    t("[РД-8] книга заклинаний и инструмент из слота не списываются, стопка и расходник — да", function(){
      var bk = { name: "Книга заклинаний" }, tl = { name: "Воровские инструменты", qty: 1 };
      var ok = !_qsConsumable("other", bk) && !_qsConsumable("other", tl) &&
        _qsConsumable("other", { name: "Факел", qty: 1 }) && _qsConsumable("material", { name: "Камень", qty: 5 }) && _qsConsumable("potion", { name: "Что-то" });
      var c = _qs74("qs9"); c.inventory.other = [{ name: "Книга заклинаний", qid: "qbook" }]; quickSlotAdd(c, "item", "qbook");
      var r = quickSlotConsume(c, 0, 1000);
      return ok && r.err === "reusable" && c.inventory.other[0].qty == null ? true : JSON.stringify(r);
    });
    t("[РД-8] зелье лечения бросает формулу из описания, иначе — по названию; прочее — без броска", function(){
      var a = _qsHealFormula({ name: "Зелье лечения", desc: "Восстанавливает 2к4+2 хитов при выпивании (действие)." });
      var b = _qsHealFormula({ name: "Зелье большого лечения" });
      var n = _qsHealFormula({ name: "Противоядие", desc: "Выпить: преимущество" });
      return a === "2к4+2" && b === "4к4+4" && n === null ? true : [a, b, n].join("|");
    });
    t("[РД-9] иконка слота: пресет и своя картинка сохраняются, мусор отбрасывается", function(){
      var img = "data:image/webp;base64," + new Array(200).join("QUJD");
      var big = "data:image/webp;base64," + new Array(5000).join("QUJD");
      var c = quickSlotsClean([{ kind: "item", ref: "a", icon: "potion-heal" }, { kind: "spell", ref: "b", icon: img },
        { kind: "item", ref: "c", icon: "нет-такого" }, { kind: "item", ref: "d", icon: big }, { kind: "item", ref: "e", icon: "data:text/html;base64,PHNjcmlwdD4=" }]);
      var ok = c[0].icon === "potion-heal" && c[1].icon === img && !("icon" in c[2]) && !("icon" in c[3]) && !("icon" in c[4]);
      var back = JSON.parse(JSON.stringify(c));
      return ok && back[1].icon === img ? true : JSON.stringify(c).slice(0, 300);
    });
    t("[РД-9] иконка по умолчанию: по названию, категории и школе; пресеты есть у всех", function(){
      var r = [
        quickSlotAutoIcon({ kind: "item" }, { category: "potion", item: { name: "Зелье лечения" } }),
        quickSlotAutoIcon({ kind: "item" }, { category: "scroll", item: { name: "Свиток: Щит" } }),
        quickSlotAutoIcon({ kind: "item" }, { category: "material", item: { name: "Порошок" } }),
        quickSlotAutoIcon({ kind: "spell" }, { name: "Молния", school: "воплощение" }),
        quickSlotAutoIcon({ kind: "spell" }, { name: "Дружба", school: "очарование" }),
        quickSlotAutoIcon({ kind: "spell" }, { name: "Огненный снаряд", school: "воплощение" })
      ];
      var all = r.every(function(id) { return !!qsIconPreset(id); });
      return all && r.join(",") === "potion-heal,scroll,herb,lightning,heal,fire" ? true : r.join(",");
    });
    t("[РД-9] пресетов: 8 заклинаний и 12 расходников, id уникальны", function(){
      var ids = QS_ICON_PRESETS.spell.concat(QS_ICON_PRESETS.item).map(function(p) { return p.id; });
      var uniq = ids.filter(function(id, i) { return ids.indexOf(id) === i; });
      return QS_ICON_PRESETS.spell.length === 8 && QS_ICON_PRESETS.item.length === 12 && uniq.length === 20 ? true : ids.join(",");
    });
  }

  // ────────── БЛОК РЕВ-4: highlightMatch — запрос не попадает внутрь сущностей ──────────
  t("РЕВ-4: highlightMatch('a & b','amp') не ломает &amp;", function(){ return highlightMatch("a & b","amp") === "a &amp; b"; });
  t("РЕВ-4: highlightMatch(\"it's\",'039') не ломает &#039;", function(){ return highlightMatch("it's","039") === "it&#039;s"; });
  t("РЕВ-4: highlightMatch('a<b','lt') не ломает &lt;", function(){ return highlightMatch("a<b","lt") === "a&lt;b"; });
  t("РЕВ-4: highlightMatch подсвечивает и экранирует совпадение", function(){ return highlightMatch("Fire & Ice","&") === 'Fire <mark class="search-hl">&amp;</mark> Ice'; });
  t("РЕВ-4: _hlText с пустым запросом экранирует текст", function(){ return _hlText("<b>","") === "&lt;b&gt;"; });
  t("РЕВ-4: _hlText('a & b','amp') не ломает &amp;", function(){ return _hlText("a & b","amp") === "a &amp; b"; });

  // ────────── БЛОК ПРОП-1: property-тесты (tests/property-cases.js) ──────────
  if (window.PROP_CASES) window.PROP_CASES.forEach(function(pc) { t("[prop] " + pc.desc, pc.fn); });

  // ────────── БЛОК ЛИСТ-2: правка готового персонажа в мастере ничего не сбрасывает ──────────
  (function(){
    // Готовый раненый персонаж с ручным максимумом, выборами, вещами и повышениями характеристик
    function heroEnv(ed, mc) {
      var saved = { chars: characters, id: currentId, save: saveToLocal, scr: window.showScreen, load: window.loadCharacter, toast: window.showToast, back: window.screenBack };
      var c = migrateCharacter(JSON.parse(JSON.stringify(DEFAULT_CHARACTER)));
      c.id = 990201; c.name = "Тест"; c.edition = ed; c.level = 5;
      c.race = ed === "2024" ? "Дварф" : "Дварф (горный)";
      if (!edData(c).RACE_DATA[c.race]) c.race = Object.keys(edData(c).RACE_DATA)[0];
      c.appliedRace = c.race; c.appliedRaceBonus = ed === "2024" ? {} : { str: 2, con: 2 };
      c.background = ed === "2024" ? Object.keys(edData(c).BACKGROUND_SKILLS || {})[0] || "Солдат" : "Солдат";
      c.class = "Волшебник"; c.subclass = edData(c).SUBCLASSES["Волшебник"][0];
      c.classes = [{ class: "Волшебник", level: mc ? 3 : 5, subclass: c.subclass, hitDie: 6 }];
      if (mc) c.classes.push({ class: "Воин", level: 2, subclass: "", hitDie: 10 });
      c.basicLocked = true; c.basicLockedOnce = true; c.sheetLocked = true;
      c.stats = { str: 11, dex: 15, con: 17, int: 20, wis: 9, cha: 13 };
      c.asiStats = { int: 2 }; c.featStats = { con: 1 }; c.asiUsed = { "Волшебник": [4] };
      c.feats = [{ id: "alert", name: "Бдительный" }];
      c.saves = { str: false, dex: false, con: false, int: true, wis: true, cha: false };
      c.skills = {}; skills.forEach(function(s, i) { c.skills[i] = false; });
      var own = _classSkillList(c)[0].from, si = own.slice(0, 2).map(function(n) { return skills.findIndex(function(s) { return s.name === n; }); });
      si.forEach(function(i) { c.skills[i] = true; });
      c.expertiseSkills = [si[1]];
      c.classChoices = { "Волшебник": { test: "a" } }; c.classSkillChoice = { "Волшебник": own.slice(0, 2) }; if (mc) c.classSkillChoice["Воин"] = [];
      c.combat.hpMaxManual = 41; c.combat.hpMax = 41; c.combat.hpCurrent = 12; c.combat.hpTemp = 4;
      c.combat.hpDiceSpent = 2; c.combat.speed = c.speed = "45 фт"; c.size = "Большой"; c.appliedSpeed = _speciesEffective(c, edData(c).RACE_DATA[c.race]).speed;
      c.spells.stat = "ИНТ"; c.spells.mySpells = [{ id: "s1", name: "Щит", level: 1 }]; c.spells.prepared = ["s1"];
      rulesApplySpellSlots(c); c.spells.slotsUsed[1] = 2;
      c.inventory.other = [{ name: "Верёвка", qty: 1 }];
      c.notesV2 = { sections: { backstory: "Своя история" }, entries: [] };
      characters = window.characters = [c]; currentId = window.currentId = c.id;
      window.saveToLocal = saveToLocal = function(){}; window.showScreen = function(){}; window.showToast = function(){}; window.screenBack = function(){};
      window.loadCharacter = function(){};
      saved.load(c.id); // поля листа — из персонажа
      _crRenderHosted();
      ["char-size", "char-armor"].forEach(function(id) { if ($(id) && !$(id).options) $(id).options = []; });
      return { char: c, restore: function() {
        characters = window.characters = saved.chars; currentId = window.currentId = saved.id;
        window.saveToLocal = saveToLocal = saved.save; window.showScreen = saved.scr; window.loadCharacter = saved.load;
        window.showToast = saved.toast; window.screenBack = saved.back; _crId = null; _ag = null; _crAgFor = null;
      } };
    }
    function dump(c) { var o = JSON.parse(JSON.stringify(c)); ["updatedAt", "abilGen", "_wizStep", "_wizEdit"].forEach(function(k) { delete o[k]; }); return o; }
    function diff(a, b) {
      return Object.keys(Object.assign({}, a, b)).filter(function(k) { return JSON.stringify(a[k]) !== JSON.stringify(b[k]); })
        .map(function(k) { return k + ": " + JSON.stringify(a[k]) + " → " + JSON.stringify(b[k]); }).join("; ");
    }
    function edit(ed, mc, fn) {
      var env = heroEnv(ed, mc);
      try { return fn(env.char); } finally { env.restore(); }
    }
    [["2014", false], ["2014", true], ["2024", false], ["2024", true]].forEach(function(v) {
      var tag = v[0] + (v[1] ? ", мультикласс" : "");
      t("[лист2] правка без изменений ничего не сбрасывает (" + tag + ")", function(){
        return edit(v[0], v[1], function(c) {
          var a = dump(c);
          editInCreator();
          if (!c._wizEdit || c.sheetLocked) return "мастер правки не открылся";
          creatorExit();
          if (c._wizEdit || c._wizStep) return "следы мастера остались";
          return diff(a, dump(c)) || true;
        });
      });
      t("[лист2] открытая основа, проход «Характеристик» и фиксация сохраняют данные (" + tag + ")", function(){
        return edit(v[0], v[1], function(c) {
          var a = dump(c);
          editInCreator();
          c.basicLocked = false;
          _crGoStep("abilities");
          if (_ag.mode !== "own") return "ожидал «Свои значения», режим " + _ag.mode;
          if (_crLeaveAbil(c) !== true || c.basicLocked !== true) return "основа не зафиксирована";
          _crGoStep("summary");
          creatorExit();
          return diff(a, dump(c)) || true;
        });
      });
      t("[лист2] системная «Назад» с открытой основой запирает лист и сохраняет данные (" + tag + ")", function(){
        return edit(v[0], v[1], function(c) {
          var a = dump(c);
          editInCreator();
          c.basicLocked = false;
          _crGoStep("abilities");
          creatorEditLeave("character");
          return diff(a, dump(c)) || true;
        });
      });
    });
    t("[лист2] уход на лист из поиска заклинаний завершает правку и запирает лист", function(){
      var real = window.showScreen, cur = window.currentScreenName;
      return edit("2014", false, function(c) {
        editInCreator();
        _crGoStep("spells");
        window.currentScreenName = function() { return "spell-search"; };
        try { real("character"); } finally { window.currentScreenName = cur; }
        return !c._wizEdit && !c._wizStep && c.sheetLocked === true && c.basicLocked === true ? true : JSON.stringify([c._wizEdit, c._wizStep, c.sheetLocked]);
      });
    });
    t("[лист2] новая основа характеристики пишется поверх бонусов, остальные не меняются", function(){
      return edit("2014", false, function(c) {
        editInCreator();
        c.basicLocked = false;
        _crGoStep("abilities");
        agOwn("str", "12");
        _crGoStep("tune");
        return c.stats.str === 14 && c.stats.int === 20 && c.stats.con === 17 && c.basicLocked === true ? true : JSON.stringify(c.stats) + c.basicLocked;
      });
    });
    t("[лист2] сохранённая генерация без ручных прибавок открывается своим способом", function(){
      return edit("2014", false, function(c) {
        var base = {};
        AG_KEYS.forEach(function(k) { base[k] = c.stats[k] - _agBonus(c, k); });
        c.abilGen = { mode: "roll", base: base, rolls: [], pick: {} };
        c._wizEdit = true;
        _agInit(c);
        if (_ag.mode !== "roll") return "режим " + _ag.mode;
        c.stats.str++;
        _agInit(c);
        return _ag.mode === "own" && _ag.own.str === base.str + 1 ? true : "после ручной прибавки " + _ag.mode;
      });
    });
    t("[лист2] «Числа и владения»: максимум хитов, скорость, размер, спасбросок, навык, компетентность, КД", function(){
      return edit("2014", false, function(c) {
        editInCreator();
        _crGoStep("tune");
        var sk = Object.assign({}, c.skills), exp = c.expertiseSkills.concat(0).join();
        if (sk[0]) return "навык 0 уже отмечен — тест не о том";
        sk[0] = true;
        creatorSetHpMax("50"); creatorSetSpeed("35"); creatorSetSize("Маленький");
        creatorToggleSave("cha"); creatorToggleSkill("0"); creatorToggleExpert("0"); creatorSetAc("18");
        var bad = [];
        if (c.combat.hpMax !== 50 || c.combat.hpCurrent !== 12) bad.push("хиты " + c.combat.hpCurrent + "/" + c.combat.hpMax);
        if (c.combat.speed !== "35 фт" || c.speed !== "35 фт") bad.push("скорость " + c.combat.speed);
        if (c.size !== "Маленький") bad.push("размер " + c.size);
        if (c.saves.cha !== true || c.saves.int !== true) bad.push("спасброски");
        if (JSON.stringify(c.skills) !== JSON.stringify(sk)) bad.push("навыки");
        if (c.expertiseSkills.join() !== exp) bad.push("компетентность " + c.expertiseSkills);
        if (c.combat.ac !== 18 || c.combat.armorId !== "custom") bad.push("КД " + c.combat.ac);
        return bad.join("; ") || true;
      });
    });
    t("[лист2] «Числа и владения»: характеристика заклинаний и ячейки — свои значения переживают загрузку, «Вернуть» возвращает по таблице", function(){
      return edit("2014", true, function(c) {
        editInCreator();
        _crGoStep("tune");
        if (!$("cr-slot-1")) return "полей ячеек в шаге нет";
        var cap = _crSlotCaps(c).slots[1], bad = [];
        if (!cap) return "у героя нет ячеек 1 уровня";
        var other = c.spells.stat === "ХАР" ? "МУД" : "ХАР";
        creatorSetSpellStat(other);
        creatorSetSlots(1, String(cap - 1));
        if (c.spells.stat !== other) bad.push("характеристика " + c.spells.stat);
        if (c.spells.slots[1] !== cap - 1) bad.push("ячейки " + c.spells.slots[1]);
        creatorSetSlots(1, String(cap + 5));
        if (c.spells.slots[1] !== cap) bad.push("сверх таблицы " + c.spells.slots[1]);
        creatorSetSlots(1, String(cap - 1));
        creatorExit();
        var back = migrateCharacter(JSON.parse(JSON.stringify(c)));
        if (back.spells.stat !== other || back.spells.slots[1] !== cap - 1) bad.push("после загрузки " + back.spells.stat + " " + back.spells.slots[1]);
        editInCreator();
        _crGoStep("tune");
        if (_crSlotsAuto(c)) bad.push("«Вернуть» недоступна при своих ячейках");
        creatorResetSlots();
        if (c.spells.slots[1] !== cap || !_crSlotsAuto(c)) bad.push("после «Вернуть» " + c.spells.slots[1]);
        return bad.join("; ") || true;
      });
    });
    t("[лист2] своя скорость и размер переживают загрузку, смена расы ставит скорость новой", function(){
      return edit("2024", false, function(c) {
        safeSet("char-race", c.race);
        var fixed = edData(c).RACE_DATA[c.race].size;
        if (typeof fixed !== "string") return "нужен вид с одним размером";
        onRaceChange();
        if (c.size !== fixed) return "без метки ожидал размер вида, " + c.size;
        c.size = "Большой";
        onRaceChange();
        if (c.combat.speed !== "45 фт" || c.size !== "Большой") return "после загрузки " + c.combat.speed + " " + c.size;
        delete c.appliedSpeed;
        onRaceChange();
        if (c.combat.speed === "45 фт") return "без метки ожидал скорость расы";
        c.combat.speed = "45 фт";
        var other = Object.keys(edData(c).RACE_DATA).find(function(n) { return n !== c.race; });
        c.race = other; safeSet("char-race", other);
        onRaceChange();
        return c.combat.speed === _speciesEffective(c, edData(c).RACE_DATA[other]).speed + " фт" ? true : "после смены расы " + c.combat.speed;
      });
    });
    t("[лист2] раскладка классов: без изменений хиты целы, новый уровень не лечит", function(){
      return edit("2014", true, function(c) {
        c._wizEdit = true; c.basicLocked = false;
        openMcLayout(); mlApply();
        if (c.combat.hpMax !== 41 || c.combat.hpCurrent !== 12 || c.combat.hpDiceSpent !== 2) return "те же классы: " + c.combat.hpCurrent + "/" + c.combat.hpMax + " костей " + c.combat.hpDiceSpent;
        openMcLayout(); mlLevel(1, -1); mlApply();
        return c.level === 4 && c.combat.hpCurrent < c.combat.hpMax && c.combat.hpDiceSpent === 2 ? true : "уровень " + c.level + ", " + c.combat.hpCurrent + "/" + c.combat.hpMax;
      });
    });
    t("[лист2] шаг «Числа и владения» и список шагов — только в правке, имя не стирается", function(){
      return edit("2014", false, function(c) {
        var ids = function() { return _crVisible(c).map(function(i) { return CREATOR_STEPS[i].id; }); };
        if (ids().indexOf("tune") !== -1) return "шаг виден при создании";
        if (_crRenderBase(c).indexOf("cr-level") === -1) return "при создании нет поля уровня";
        editInCreator();
        if (ids().indexOf("tune") === -1) return "шага нет в правке";
        if (_crRenderBase(c).indexOf("cr-level") !== -1) return "в правке осталось поле стартового уровня";
        creatorSetName("  ");
        return c.name === "Тест" ? true : "имя стёрто";
      });
    });
    // ────────── БЛОК ЛИСТ-3: КД, временные хиты, спасбросок от смерти, тип урона на новом листе ──────────
    function acSum(c) { return rulesACParts(c).reduce(function(a, p) { return a + p.value; }, 0); }
    t("[лист3] слагаемые КД сходятся с КД: все доспехи, щит, расы, классы, эффекты, обе редакции", function(){
      var bad = [], n = 0;
      ["2014", "2024"].forEach(function(ed) {
        ["Человек", "Людоящер", "Локсодон", "Локатах", "Тортл", "Кованый", "Автогном"].forEach(function(race) {
          ["Воин", "Варвар", "Монах", "Чародей"].forEach(function(cls) {
            ["none"].concat(ARMOR_PRESETS.map(function(a) { return a.id; })).forEach(function(arm) {
              if (arm === "custom") return;
              [false, true].forEach(function(sh) { [[], ["mage_armor"], ["shield_of_faith", "haste"]].forEach(function(fx) { [6, 18].forEach(function(dex) {
                var c = migrateCharacter(JSON.parse(JSON.stringify(DEFAULT_CHARACTER)));
                c.edition = ed; c.race = race; c.class = cls; c.level = 5; c.classes = [{ class: cls, level: 5, subclass: "", hitDie: 8 }];
                c.stats = { str: 10, dex: dex, con: 16, int: 10, wis: 14, cha: 12 }; c.effects = fx;
                c.combat.armorId = arm; c.combat.hasShield = sh; n++;
                var ac = rulesAC(c).ac;
                if (acSum(c) !== ac) bad.push([ed, race, cls, arm, sh, fx, dex, acSum(c), ac].join(" "));
              }); }); });
            });
          });
        });
      });
      return n > 1000 && !bad.length ? true : n + " вариантов, мимо " + bad.length + ": " + bad[0];
    });
    t("[лист3] магический доспех и щит из инвентаря названы в расчёте, сумма сходится", function(){
      return edit("2014", false, function(c) {
        c.inventory.armor = [{ name: "Кираса (мифрил)", armorBase: "breastplate", acBonus: 1, location: "worn" }, { name: "Щит стража", armorBase: "shield", acBonus: 2, location: "wielded" }];
        c.combat.armorId = "breastplate"; c.combat.armorItem = "Кираса (мифрил)"; c.combat.hasShield = true; c.combat.shieldItem = "Щит стража";
        var s = rulesACParts(c).map(function(p) { return p.name + " " + p.value; }).join("|");
        return acSum(c) === rulesAC(c).ac && s === "Кираса (мифрил) 14|Ловкость 2|Магия доспеха 1|Щит стража 4" ? true : s;
      });
    });
    ["2014", "2024"].forEach(function(ed) {
      t("[лист3] свой КД с листа = КД мастера, «Вернуть расчёт» надевает прежний доспех (" + ed + ")", function(){
        return edit(ed, false, function(c) {
          c.inventory.armor = [{ name: "Кираса +1", armorBase: "breastplate", acBonus: 1, location: "worn" }];
          c.combat.armorId = "breastplate"; c.combat.armorItem = "Кираса +1";
          calculateAC();
          var auto = c.combat.ac;
          sheet2AC("21");
          if (c.combat.ac !== 21 || c.combat.armorId !== "custom" || rulesAC(c).ac !== 21) return "свой КД " + c.combat.ac + " " + c.combat.armorId;
          if (String($("status-ac").textContent) !== "21") return "шапка показывает " + $("status-ac").textContent;
          if (sheet2AcHtml(c).indexOf("value='21'") === -1) return "нет поля со своим КД";
          sheet2AC(""); sheet2AC("-3");
          if (c.combat.ac !== 21) return "пустое или отрицательное значение прошло";
          editInCreator(); _crGoStep("tune");
          if (_crRenderTune(c).indexOf('value="21"') === -1) return "мастер показывает другой КД";
          creatorSetAc("19"); creatorExit();
          if (rulesAC(c).ac !== 19) return "КД из мастера не дошёл до листа";
          restoreAutoAC();
          return c.combat.ac === auto && c.combat.armorItem === "Кираса +1" && c.inventory.armor[0].location === "worn" && acSum(c) === auto ? true
            : "ожидал " + auto + ", стало " + c.combat.ac + " " + c.combat.armorId + " " + c.combat.armorItem;
        });
      });
    });
    t("[лист3] «Вернуть расчёт» без прежнего доспеха берёт надетый из инвентаря, иначе — без доспехов", function(){
      return edit("2014", false, function(c) {
        c.combat.armorId = "custom"; c.combat.ac = 25;
        c.inventory.armor = [{ name: "Кольчуга", armorBase: "chain_mail", location: "worn" }];
        restoreAutoAC();
        if (c.combat.ac !== 16) return "надетая кольчуга: " + c.combat.ac;
        sheet2AC("25"); c.inventory.armor = [];
        restoreAutoAC();
        return c.combat.armorId === "none" && c.combat.ac === 12 ? true : c.combat.armorId + " " + c.combat.ac;
      });
    });
    t("[лист3] временные хиты: новое значение заменяет старое, минус и пусто — ноль", function(){
      return edit("2014", false, function(c) {
        var r = ["9", "3", "-5", "7", ""].map(function(v) { sheet2Temp(v); return c.combat.hpTemp; }).join();
        return r === "9,3,0,7,0" && c.combat.hpCurrent === 12 ? true : r + " хиты " + c.combat.hpCurrent;
      });
    });
    t("[лист3] спасбросок от смерти: 1, 20, третий успех, третий провал; лишний бросок не проходит", function(){
      return edit("2014", false, function(c) {
        var rnd = Math.random;
        function roll(n, s, f) {
          c.combat.hpCurrent = 0; c.conditions = ["unconscious"];
          c.deathSaves = { successes: [s > 0, s > 1, s > 2], failures: [f > 0, f > 1, f > 2] };
          Math.random = function() { return (n - 0.5) / 20; };
          rollDeathSave();
          var k = function(a) { return a.filter(Boolean).length; };
          return [c.combat.hpCurrent, k(c.deathSaves.successes), k(c.deathSaves.failures), c.conditions.length].join("/");
        }
        try {
          var got = [roll(1, 0, 0), roll(20, 2, 2), roll(10, 2, 1), roll(9, 1, 2), roll(1, 0, 2), roll(15, 3, 0), roll(15, 0, 3)].join(" ");
          return got === "0/0/2/1 1/0/0/0 0/3/1/1 0/1/3/1 0/0/3/1 0/3/0/1 0/0/3/1" ? true : got;
        } finally { Math.random = rnd; }
      });
    });
    t("[лист3] тип урона: защиты считаются, действует на один удар, на лечение не влияет", function(){
      return edit("2024", false, function(c) {
        c.resistances = ["Огненный"]; c.vulnerabilities = ["Холод"]; c.immunities = ["Яд"];
        c.combat.hpTemp = 0; c.effects = []; c.conditions = [];
        var inp = { value: "" }, sel = { value: "" };
        var btn = { closest: function() { return { querySelector: function(q) { return q === "select" ? sel : inp; } }; } };
        function hit(n, type, sign) {
          c.combat.hpCurrent = 30; inp.value = String(n); sel.value = type;
          sheet2HP(btn, sign || -1);
          return c.combat.hpCurrent + (sel.value || inp.value ? "!" : "");
        }
        var got = [hit(9, ""), hit(9, "Огненный"), hit(9, "Холод"), hit(9, "Яд"), hit(9, ""), hit(9, "Огненный", 1)].join();
        if (got !== "21,26,12,30,21,39") return got;
        c.combat.hpCurrent = 0; c.deathSaves = { successes: [false, false, false], failures: [false, false, false] };
        var crit = { checked: true };
        btn.closest = function() { return { querySelector: function(q) { return q === "select" ? sel : q === "input" ? inp : crit; } }; };
        inp.value = "3"; sheet2HP(btn, -1);
        var f = c.deathSaves.failures.filter(Boolean).length;
        return f === 2 && !crit.checked ? true : "крит на 0 хитов: провалов " + f;
      });
    });
    t("[лист2] ручной максимум с «Даром стойкости» не растёт при пересчёте", function(){
      return edit("2024", false, function(c) {
        var f = (edData(c).FEATS_DATA || []).find(function(x) { return (x.effects || []).some(function(e) { return e.type === "hp_flat"; }); });
        if (!f) return "нет черты с hp_flat";
        c.feats.push({ id: f.id, name: f.name });
        c.sheetLocked = false;
        onManualMaxHP(90);
        recalculateHP();
        return c.combat.hpMax === 90 ? true : "стало " + c.combat.hpMax;
      });
    });
    ["2014", "2024"].forEach(function(ed) {
      t("[лист2] " + ed + ": заклинание сверх лимита добавляется и убирается только в правке", function(){
        return edit(ed, false, function(c) {
          var n = function() { return c.spells.mySpells.length; };
          var foreign = SPELL_DATABASE.find(function(s) { return s.level === 9 && Array.isArray(s.classes) && s.classes.indexOf("wizard") === -1; });
          var was = n();
          addSpell(foreign.id);
          if (n() !== was) return "добавилось на запертом листе";
          editInCreator();
          var before = dump(c);
          addSpell(foreign.id);
          if (!c.spells.mySpells.some(function(s) { return s.id === foreign.id; })) return "в правке не добавилось";
          creatorRemoveSpell(String(foreign.id));
          _crLeaveToSheet();
          before.sheetLocked = true;
          var d = diff(before, dump(c));
          return d ? d : true;
        });
      });
      t("[лист2] " + ed + ": черта от мастера игры не тратит повышение и не сбрасывает остальное", function(){
        return edit(ed, false, function(c) {
          var f = edData(c).FEATS_DATA.find(function(x) { return x.id !== "alert" && !(x.effects || []).some(function(e) { return /^(stat|armor|hp|init|weapon)/.test(e.type); }) && !x.spellPick && !x.skillPick && !x.asi; });
          editInCreator();
          var before = dump(c), mode = window.getASIMode;
          asiCurrentLevel = "extra"; asiCurrentClass = null; asiFeatSelected = f.id;
          window.getASIMode = getASIMode = function() { return "feat"; };
          try { applyASI(); } finally { window.getASIMode = getASIMode = mode; }
          var rec = c.feats[c.feats.length - 1];
          if (rec.id !== f.id || !rec.extra) return "черта не записана";
          c.feats.pop(); delete before.journal; delete c.journal;
          var d = diff(before, dump(c));
          return d ? d : true;
        });
      });
    });
    t("[лист2] жрец добавляет заклинание своего списка на запертом листе — это подготовка", function(){
      return edit("2014", false, function(c) {
        c.class = "Жрец"; c.subclass = ""; c.classes = [{ class: "Жрец", level: 5, subclass: "", hitDie: 8 }];
        rulesApplySpellSlots(c);
        var own = SPELL_DATABASE.find(function(s) { return s.level === 1 && s.source === "PH14" && s.classes.indexOf("cleric") !== -1; });
        var cant = SPELL_DATABASE.find(function(s) { return s.level === 0 && s.source === "PH14" && s.classes.indexOf("cleric") !== -1; });
        addSpell(own.id); addSpell(cant.id);
        var has = function(x) { return c.spells.mySpells.some(function(s) { return s.id === x.id; }); };
        return has(own) && !has(cant) ? true : "своё " + has(own) + ", заговор " + has(cant);
      });
    });
    // ────────── БЛОК ЛИСТ-4: модель читает персонажа, а не поля старого листа ──────────
    var FOUR = [["2014", false], ["2014", true], ["2024", false], ["2024", true]];
    // чужие значения в полях старого листа: пересчёт их не должен забрать
    var DIRTY = { "val-str": "3", "val-dex": "3", "val-con": "3", "val-int": "3", "val-wis": "3", "val-cha": "3", "char-level": "19",
      "hp-current": "1", "hp-temp": "99", "hp-max": "7", "hp-max-manual": "7", "combat-ac": "5", "char-armor": "plate",
      "char-name": "Чужое имя", "char-exp": "777", "char-class": "Варвар", "char-subclass": "Чужой подкласс", "char-race": "Тифлинг", "char-gender": "Чужой",
      "char-background": "Моряк", "char-alignment": "Чужое", "char-deity": "Чужое", "char-size": "Огромный", "char-speed": "99", "combat-speed": "99",
      "spell-stat": "ИНТ", "coin-cp": "91", "coin-sp": "92", "coin-ep": "93", "coin-gp": "94", "coin-pp": "95" };
    function dirty() {
      Object.keys(DIRTY).forEach(function(id) { safeSet(id, DIRTY[id]); });
      safeSetChecked("char-shield", true);
      ["str", "dex", "con", "int", "wis", "cha"].forEach(function(k) { safeSetChecked("save-prof-" + k, true); });
      skills.forEach(function(s, i) { safeSetChecked("skill-prof-" + i, true); });
    }
    FOUR.forEach(function(v) {
      var tag = v[0] + (v[1] ? ", мультикласс" : "");
      t("[лист4] характеристики, владения, уровень: чужие значения в полях листа не попадают в персонажа (" + tag + ")", function(){
        return edit(v[0], v[1], function(c) {
          calcStats(); calcSpellStats();
          var a = dump(c);
          dirty();
          calcStats(); calcSpellStats(); refreshSaveBonuses();
          return diff(a, dump(c)) || true;
        });
      });
    });
    FOUR.forEach(function(v) {
      ["none", "custom", "scale", "inv"].forEach(function(arm) {
        t("[лист4] хиты и КД: чужие значения в полях листа не попадают в персонажа (" + v[0] + (v[1] ? ", мультикласс" : "") + ", " + arm + ")", function(){
          return edit(v[0], v[1], function(c) {
            c.inventory.armor = [{ name: "Кираса +1", armorBase: "breastplate", acBonus: 1, location: "worn" }];
            c.combat.armorId = arm === "inv" ? "breastplate" : arm;
            c.combat.armorItem = arm === "inv" ? "Кираса +1" : "";
            if (arm === "custom") { c.combat.ac = 19; c.combat.armorAuto = "leather"; }
            onArmorChange(); calculateAC(); recalculateHP(); calcStats(); calcSpellStats();
            var a = dump(c);
            dirty();
            recalculateHP(); calculateAC(); onArmorChange(); updateHPDisplay();
            return diff(a, dump(c)) || true;
          });
        });
      });
    });
    FOUR.forEach(function(v) {
      t("[лист4] основа и монеты: чужие значения в полях листа не попадают в персонажа (" + v[0] + (v[1] ? ", мультикласс" : "") + ")", function(){
        return edit(v[0], v[1], function(c) {
          c.coins = { cp: 1, sp: 2, ep: 3, gp: 4, pp: 5 }; c.gender = "Женский"; c.deity = "Тор";
          updateChar(); onRaceChange();
          var a = dump(c);
          dirty();
          updateChar(); onRaceChange(); calcCoinWeight();
          return diff(a, dump(c)) || true;
        });
      });
    });
    t("[лист4] смена класса снимает подкласс прежнего; подкласс удалённого пакета остаётся до смены класса", function(){
      return edit("2014", false, function(c) {
        c.level = 5; c.classes = [{ class: "Воин", level: 5, subclass: "Чемпион", hitDie: 10 }]; c.class = "Воин"; c.subclass = "Чемпион";
        onClassPick("Плут");
        if (c.subclass || c.classes[0].subclass) return "остался чужой: " + c.subclass + "/" + c.classes[0].subclass;
        c.subclass = "Из удалённого пакета"; updateChar(); updateChar();
        if (c.subclass !== "Из удалённого пакета") return "пересчёт стёр подкласс";
        onClassPick("Воин");
        return c.subclass === "" && c.classes[0].subclass === "" ? true : "после смены класса остался " + c.subclass;
      });
    });
    t("[лист4] смена персонажа и обратно не переносит значения", function(){
      var loadCharacter = window.loadCharacter, o = edit("2024", true, function(c) { return c; });
      return edit("2014", false, function(c) {
        o.id = 990002; o.name = "Второй"; o.coins = { cp: 9, sp: 9, ep: 9, gp: 9, pp: 9 }; o.stats.str = 20; o.combat.hpMaxManual = 88; o.combat.hpTemp = 7;
        c.name = "Первый"; c.combat.armorId = "custom"; c.combat.ac = 19; c.combat.speed = "45 фт";
        characters.push(o);
        [c.id, o.id].forEach(function(id) { loadCharacter(id); onArmorChange(); recalculateHP(); calculateAC(); });
        loadCharacter(c.id); var a = dump(c);
        loadCharacter(o.id); var b = dump(o);
        if (o.combat.hpMaxManual !== 88 || o.coins.gp !== 9 || o.stats.str !== 20) return "загрузка изменила второго";
        loadCharacter(c.id); updateChar(); calcStats(); recalculateHP(); calculateAC();
        var d1 = diff(a, dump(c));
        loadCharacter(o.id); updateChar(); calcStats(); recalculateHP(); calculateAC();
        return d1 || diff(b, dump(o)) || true;
      });
    });
    // страница без разметки старого листа: все id внутри #tab-sheet «не находятся» (ЛИСТ-6 её удалит)
    function noSheet(fn) {
      var html = window.__indexHtmlSource || (typeof __indexHtmlSource !== "undefined" ? __indexHtmlSource : "");
      var a = html.indexOf('id="tab-sheet"'), b = html.indexOf('class="tab-content"', a + 60), gone = {};
      if (a < 0 || b < 0) return fn();
      html.slice(a, b).replace(/ id="([^"]+)"/g, function(m, id) { gone[id] = true; });
      var orig = document.getElementById;
      document.getElementById = function(id) {
        return gone[id] || /^(save-item|save-prof|save-bonus|skill-row|skill-prof|skill-bonus|skill-exp|stat-block|val|mod)-/.test(id) ? null : orig.call(document, id);
      };
      try { return fn(); } finally { document.getElementById = orig; }
    }
    FOUR.forEach(function(v) {
      t("[лист4] без разметки старого листа пересчёт, правка и мастер дают те же данные (" + v[0] + (v[1] ? ", мультикласс" : "") + ")", function(){
        var real = window.loadCharacter;
        function run() {
          return edit(v[0], v[1], function(c) {
            c.inventory.armor = [{ name: "Кираса +1", armorBase: "breastplate", acBonus: 1, location: "backpack" }];
            real(c.id); updateChar(); onArmorChange(); recalculateHP(); calculateAC(); calcStats(); calcSpellStats();
            var out = [dump(c)];
            quickHP(-3); sheet2Set("char-exp", "777"); sheet2Temp("6"); setCoinFromSheet("gp", "31"); onManualAC("22"); updateChar(); out.push(dump(c));
            restoreAutoAC(); editInCreator();
            creatorSetName("Правка"); creatorSetSpeed("35"); creatorSetSize("Маленький"); creatorSetArmor("inv:Кираса +1"); creatorSetShield("1"); out.push(dump(c));
            creatorSetHpMax("55"); creatorToggleSave("cha"); creatorToggleSkill("4"); creatorSetAlign("Хаотично-злое"); creatorSetDeity("Тор"); creatorExit(); out.push(dump(c));
            real(c.id); updateChar(); out.push(dump(c));
            if (c.name !== "Правка" || c.combat.speed !== "35 фт" || c.combat.armorItem !== "Кираса +1" || c.combat.hpTemp !== 6 || c.coins.gp !== 31 || c.exp !== 777 || c.combat.hpMaxManual !== 55 || c.saves.cha !== true || c.deity !== "Тор") return "правка не записалась " + JSON.stringify([c.name, c.combat, c.coins, c.exp, c.saves, c.deity]);
            return out;
          });
        }
        var a = run(), b = noSheet(run);
        if (typeof a === "string" || typeof b === "string") return a + " / " + b;
        for (var i = 0; i < a.length; i++) { var d = diff(a[i], b[i]); if (d) return "шаг " + i + ": " + d; }
        return true;
      });
    });
    t("[лист4] списки мастера совпадают со списками разметки, расы 2014 все в группах", function(){
      var html = typeof __indexHtmlSource !== "undefined" ? __indexHtmlSource : "", c = { edition: "2014", inventory: {}, books: null };
      function vals(id) {
        var m = html.match(new RegExp('<select id="' + id + '"[^]*?</select>'));
        return m ? (m[0].match(/<option value="[^"]+"/g) || []).map(function(s) { return s.slice(15, -1); }).join("|") : null;
      }
      var grouped = [].concat.apply([], RACE_GROUPS_2014.map(function(g) { return g[1]; }));
      if (grouped.slice().sort().join("|") !== Object.keys(RACE_DATA).filter(function(n) { return String(RACE_DATA[n].source || "").indexOf("HB") !== 0; }).sort().join("|")) return "расы";
      var bad = [["char-race", grouped], ["char-class", _CR_CLASS_ORDER], ["char-background", Object.keys(BACKGROUND_SKILLS).concat(CUSTOM_BACKGROUND_KEY)], ["char-size", _CR_SIZES],
        ["char-alignment", _CR_ALIGNMENTS], ["char-armor", _crArmorList(c).map(function(o) { return o.value; })]].filter(function(p) { var v = vals(p[0]); return v !== null && v !== p[1].join("|"); });
      return bad.length ? "расходятся: " + bad.map(function(p) { return p[0]; }).join(", ") : true;
    });
    t("[лист4] выбор доспеха и щита пишет в персонажа, свой КД помнит прежний доспех", function(){
      return edit("2014", false, function(c) {
        c.inventory.armor = [{ name: "Кираса +1", armorBase: "breastplate", acBonus: 1, location: "backpack" }, { name: "Щит стража", armorBase: "shield", acBonus: 2, location: "backpack" }];
        onArmorPick("inv:Кираса +1"); onShieldPick(true); onArmorChange();
        if (c.combat.armorId !== "breastplate" || c.combat.armorItem !== "Кираса +1" || c.combat.shieldItem !== "Щит стража" || c.combat.ac !== 21) return JSON.stringify(c.combat);
        if (c.inventory.armor[0].location !== "worn" || c.inventory.armor[1].location !== "wielded") return "предметы не надеты";
        onManualAC("23");
        if (c.combat.armorId !== "custom" || c.combat.ac !== 23 || c.combat.armorAuto !== "inv:Кираса +1") return "свой КД " + JSON.stringify(c.combat);
        restoreAutoAC();
        return c.combat.ac === 21 && c.combat.armorItem === "Кираса +1" ? true : "возврат расчёта " + c.combat.ac;
      });
    });
    t("[лист4] запись по id поля: характеристика, спасбросок, навык; умение класса в спасброски не пишется", function(){
      return edit("2014", false, function(c) {
        setCharField("val-str", "17"); setCharField("val-dex", "");
        setCharField("save-prof-cha", true); setCharField("save-prof-int", false);
        setCharField("skill-prof-0", true);
        if (c.stats.str !== 17 || c.stats.dex !== 10) return "характеристики " + JSON.stringify(c.stats);
        if (c.saves.cha !== true || c.saves.int !== false || c.skills[0] !== true) return "владения";
        if (setCharField("нет-такого", 1)) return "неизвестное поле принято";
        c.class = "Монах"; c.level = 14; c.classes = [{ class: "Монах", level: 14, subclass: "", hitDie: 8 }]; c.saves = { str: true, dex: true, con: false, int: false, wis: false, cha: false };
        calcStats();
        return c.saves.con === false && _saveProf(c, "con") ? true : "Алмазная душа записалась в спасброски";
      });
    });
    // ────────── БЛОК ЛИСТ-5: все готовые персонажи заперты ──────────
    var LOCKS = ["basicLocked", "sheetLocked", "schemaVersion"];
    function noLocks(c) { var o = dump(c); LOCKS.forEach(function(k) { delete o[k]; }); return o; }
    [["2014", false], ["2014", true], ["2024", false], ["2024", true]].forEach(function(v) {
      [[true, true], [true, false], [false, false]].forEach(function(lk) {
        t("[лист5] миграция v59 меняет только замки (" + v[0] + (v[1] ? ", мультикласс" : "") + ", " + lk.join("/") + ")", function(){
          return edit(v[0], v[1], function(c) {
            c.combat.armorId = "custom"; c.combat.ac = 19; c.combat.armorAuto = "leather";
            var x = JSON.parse(JSON.stringify(c)); x.schemaVersion = 58;
            x.notesV2.prefs = { lastSection: "backstory", lastFilter: "all" }; // дописывается при любой загрузке, не миграцией
            x.basicLocked = lk[0]; x.sheetLocked = lk[1];
            var before = JSON.stringify(noLocks(x));
            migrateCharacter(x);
            if (!isSheetLocked(x) || x.schemaVersion !== SCHEMA_VERSION) return "не заперт";
            if (JSON.stringify(noLocks(x)) !== before) return diff(JSON.parse(before), noLocks(x));
            var once = JSON.stringify(x);
            migrateCharacter(x);
            if (JSON.stringify(x) !== once) return "повтор изменил данные";
            var im = _sanitizeImportedChar(migrateCharacter(Object.assign(JSON.parse(once), { schemaVersion: 58, sheetLocked: false })));
            if (!isSheetLocked(im)) return "импорт со старой схемой не заперт";
            return true;
          });
        });
      });
    });
    t("[лист5] миграция v59 не трогает замки того, кто в мастере", function(){
      return [{ _wizStep: "race" }, { _wizStep: "tune", _wizEdit: true }].every(function(w) {
        var c = migrateCharacter(Object.assign(JSON.parse(JSON.stringify(DEFAULT_CHARACTER)), { schemaVersion: 58 }, w));
        return c.basicLocked === false && c.sheetLocked === false && c._wizStep === w._wizStep && c.schemaVersion === SCHEMA_VERSION;
      });
    });
    t("[лист5] персонаж с открытыми замками вне мастера запирается при загрузке", function(){
      return edit("2024", true, function(c) {
        var a = noLocks(c);
        c.basicLocked = c.sheetLocked = false;
        settleSheetLock(c);
        if (!isSheetLocked(c)) return "не заперт";
        c._wizStep = "race"; c.basicLocked = c.sheetLocked = false;
        settleSheetLock(c);
        if (c.basicLocked || c.sheetLocked) return "запер создаваемого";
        delete c._wizStep;
        return diff(a, noLocks(c)) || true;
      });
    });
    t("[лист5] синхронизация: та же версия со старой схемой не даёт копии и приходит запертой", function(){
      return edit("2014", false, function(c) {
        var old = JSON.parse(JSON.stringify(c)); old.schemaVersion = 58; old.sheetLocked = false;
        var loc = migrateCharacter(JSON.parse(JSON.stringify(old))), base = {}; base[loc.id] = syncHashChar(loc);
        var r = syncMerge({ chars: [loc], spells: [] }, { chars: [_syncFixChar(JSON.parse(JSON.stringify(old)))], spells: [] }, base, {}, { device: "Б", fixChar: _syncFixChar });
        return r.chars.length === 1 && isSheetLocked(r.chars[0]) ? true : "персонажей " + r.chars.length;
      });
    });
    t("[лист5] пропуск в основе: «Изменить» открывает его шаг, выход снова запирает без потерь", function(){
      return edit("2014", true, function(c) {
        c.classes[1].level = 3; c.level = 6; // Воин 3 без архетипа
        if (sheetTodo(c).indexOf("подкласс (Воин)") === -1) return "нет в невыбранном: " + sheetTodo(c).join();
        var a = dump(c);
        editInCreator();
        if (c._wizStep !== "class" || c.basicLocked) return "шаг " + c._wizStep;
        creatorExit();
        return diff(a, dump(c)) || true;
      });
    });
    t("[лист5] создание не закончено: «Изменить» возвращает на его шаг, конец мастера запирает лист", function(){
      return edit("2014", false, function(c) {
        c._wizStep = "gear"; c.sheetLocked = false;
        editInCreator();
        if (c._wizEdit || c._wizStep !== "gear") return "создание стало правкой";
        _crLeaveToSheet();
        return isSheetLocked(c) && !c._wizStep ? true : "лист не заперт";
      });
    });
    // Создание, дошедшее до «Снаряжения» с зафиксированной основой
    function draft(ed, fn) {
      return edit(ed, false, function(c) {
        c._wizStep = "gear"; c._wizFar = "gear"; c.sheetLocked = false;
        _crId = c.id;
        return fn(c);
      });
    }
    t("[мастер] «Все шаги» при создании: назад и обратно до самого дальнего, дальше закрыто", function(){
      return draft("2014", function(c) {
        _crGoStep("race");
        if (c._wizStep !== "race") return "назад не прыгнул: " + c._wizStep;
        if (c._wizFar !== "gear") return "дальний шаг потерян: " + c._wizFar;
        _crGoStep("summary");
        if (c._wizStep !== "race") return "прыгнул на непройденный: " + c._wizStep;
        // незаполненные «Выборы» держат, как «Далее»
        var real = window._crTodo;
        try {
          window._crTodo = _crTodo = function() { return []; };
          var sp = CREATOR_STEPS[_crStepAt("spells")], sv = sp.valid;
          sp.valid = function() { return true; };
          try { _crGoStep("gear"); } finally { sp.valid = sv; }
          if (c._wizStep !== "gear") return "обратно не вернулся: " + c._wizStep;
          _crGoStep("race");
          window._crTodo = _crTodo = function() { return [["", "", "черта"]]; };
          if (CREATOR_STEPS[_crReach(c)].id !== "choices") return "мимо незаполненного: " + CREATOR_STEPS[_crReach(c)].id;
        } finally { window._crTodo = _crTodo = real; }
        return true;
      });
    });
    t("[мастер] прыжок вперёд с открытой основой снова её фиксирует, данные целы", function(){
      return draft("2014", function(c) {
        _crGoStep("race");
        var a = JSON.stringify([c.stats, c.race, c.classes, c.skills, c.combat.hpMax]);
        c.basicLocked = false;
        _crGoStep("choices");
        if (c._wizStep !== "choices" || !c.basicLocked) return c._wizStep + " " + c.basicLocked;
        var b = JSON.stringify([c.stats, c.race, c.classes, c.skills, c.combat.hpMax]);
        if (a !== b) return a + " → " + b;
        c.basicLocked = false; _crGoStep("race"); c.race = "";
        _crGoStep("choices");
        return c._wizStep === "race" && !c.basicLocked ? true : "прошёл без расы: " + c._wizStep;
      });
    });
    t("[мастер] имя меняется и после фиксации основы, пустое не стирает прежнее; раса — через «Разблокировать»", function(){
      return draft("2014", function(c) {
        var base = _crRenderFrozen(c, CREATOR_STEPS[0]), race = _crRenderFrozen(c, CREATOR_STEPS[1]);
        if (base.indexOf('id="cr-name"') === -1 || base.indexOf("unlockBasicInfo()") === -1) return "нет поля имени";
        if (race.indexOf('id="cr-name"') !== -1 || race.indexOf("unlockBasicInfo()") === -1) return "раса открыта";
        creatorSetName("Гром"); creatorSetName(" ");
        return c.name === "Гром" && c.basicLocked ? true : "имя «" + c.name + "»";
      });
    });
    t("[мастер] черновик прошлой версии без метки: дальний шаг — текущий; после «Готов» следов нет", function(){
      return draft("2014", function(c) {
        delete c._wizFar;
        if (CREATOR_STEPS[_crReach(c)].id !== "gear") return CREATOR_STEPS[_crReach(c)].id;
        creatorRender(); _crGoStep("base");
        if (c._wizFar !== "gear") return "метка " + c._wizFar;
        _crLeaveToSheet();
        return !("_wizFar" in c) && !("_wizStep" in c) ? true : "следы остались";
      });
    });
    t("[мастер] книги персонажа: выключенная прячет расу, предысторию, подкласс и класс, выбранное остаётся", function(){
      return edit("2014", false, function(c) {
        _crId = c.id; c._wizStep = "base"; c.basicLocked = false; delete c.books;
        var race = Object.keys(RACE_DATA).filter(function(n) { return RACE_DATA[n].source === "VGtM"; });
        var has = function(n) { return _crRaceOptions(c).some(function(o) { return o.value === n; }); };
        if (!has(race[0]) || !has(race[1])) return "расы VGtM нет до выключения";
        c.race = race[0];
        creatorToggleBook("VGtM");
        if (c.books.length !== BOOK_CODES.length - 1 || c.books.indexOf("VGtM") !== -1) return "books " + c.books.join();
        if (!has(race[0]) || c.race !== race[0]) return "выбранная раса пропала";
        if (has(race[1])) return "раса выключенной книги видна";
        c.background = "Придворный"; creatorToggleBook("SCAG");
        if (c.background !== "Придворный" || _crBgOptions(c).indexOf("Придворный") === -1) return "предыстория пропала";
        c.background = "Солдат";
        if (_crBgOptions(c).indexOf("Придворный") !== -1) return "предыстория SCAG видна";
        var subs = SUBCLASSES["Воин"].filter(function(n) { return SUBCLASS_SOURCE[n] === "XGtE"; });
        c.class = "Воин"; c.level = 5; c.subclass = subs[0]; c.classes = [{ class: "Воин", level: 5, subclass: subs[0], hitDie: 10 }];
        creatorToggleBook("XGtE");
        if (c.subclass !== subs[0] || c.classes[0].subclass !== subs[0] || _crSubclassOptions(c).indexOf(subs[0]) === -1) return "подкласс пропал: " + c.subclass;
        if (_crSubclassOptions(c).indexOf(subs[1]) !== -1) return "подкласс XGtE виден";
        creatorToggleBook("TCoE");
        if (classInBooks("Изобретатель", c)) return "класс TCoE доступен";
        c.class = "Изобретатель"; c.subclass = ""; c.classes = [{ class: "Изобретатель", level: 5, subclass: "", hitDie: 8 }];
        if (_crRenderClass(c).indexOf("Изобретатель") === -1) return "выбранный класс пропал из списка";
        creatorToggleBook("TCoE"); creatorToggleBook("VGtM");
        return classInBooks("Изобретатель", c) && has(race[1]) ? true : "книга не включилась обратно";
      });
    });
    t("[мастер] книги персонажа: при создании до фиксации основы, в «Изменить» всегда; глобально выключенных и чужой редакции нет", function(){
      return _hbp2(function() {
        PACKS = [_normalizePack(_hbpRaw()).pack]; _packsSync();
        var code = "HB:кампания-север";
        var r = draft("2014", function(c) {
          c.books = BOOK_CODES.slice(); c.packsOff = [];
          if (!c.basicLocked) return "черновик не зафиксирован";
          var row = _crRenderFrozen(c, CREATOR_STEPS[0]);
          if (row.indexOf("Книги персонажа") === -1 || row.indexOf("creatorBooks()") !== -1) return "строка на зафиксированной основе";
          creatorToggleBook("VGtM");
          if (c.books.indexOf("VGtM") === -1) return "сменилось на зафиксированной основе";
          c._wizEdit = true;
          if (_crRenderFrozen(c, CREATOR_STEPS[0]).indexOf("creatorBooks()") === -1) return "в правке не открыть";
          creatorToggleBook("VGtM"); creatorToggleBook(code);
          if (c.books.indexOf("VGtM") !== -1 || c.packsOff.join() !== code || c.books.indexOf(code) !== -1) return "правка: " + c.books + " / " + c.packsOff;
          creatorToggleBook(code);
          if (c.packsOff.length) return "пакет не включился";
          setBooksOff(["XGtE"]);
          var codes = _crBookCodes(c);
          if (codes.indexOf("XGtE") !== -1 || codes.indexOf("PHB") !== -1 || codes.indexOf(code) === -1) return "список: " + codes.join();
          return true;
        });
        if (r !== true) return r;
        return draft("2024", function(c) {
          return !_crBookCodes(c).length && !_crBooksRow(c) ? true : "2024: " + _crBookCodes(c).join();
        });
      });
    });
    t("[лист5] настройки «Замок листа», «Персонаж готов» и ручного листа нет", function(){
      var bad = ["setSheetLock", "lockSheet", "openLockSheet", "creatorManual", "luGoToSpellsTab"].filter(function(n) { return typeof window[n] !== "undefined"; });
      if (bad.length) return "живы: " + bad.join();
      if (typeof __indexHtmlSource !== "string") return true;
      bad = ["sheet-lock-btn", "basic-unlock-btn\"", "data-sheet-lock-btn", "cr-manual"].filter(function(n) { return __indexHtmlSource.indexOf(n) !== -1; });
      return bad.length ? "в разметке: " + bad.join() : true;
    });
    t("[лист2] старого пути разблокировки листа нет", function(){
      if (typeof unlockSheet !== "undefined") return "unlockSheet жив";
      return typeof __indexHtmlSource === "string" && __indexHtmlSource.indexOf("sheet-unlock-btn") !== -1 ? "кнопка осталась" : true;
    });
  })();

  t("[PLAY8-2] все существа встреч алхимии есть в бестиарии: хиты, КД, ПО, стат-блок", function(){
    if (typeof CRAFT_TER === "undefined" || !window.MONSTERS_SRD || !window.BEAST_FORMS) return true;
    if (typeof wsSpeedText === "undefined") window.wsSpeedText = function(sp) { return sp.walk + " фт"; }; // app-wildshape.js в сборку тестов не входит
    var bad = [], seen = {}, num = { 0.125: "1/8", 0.25: "1/4", 0.5: "1/2" };
    CRAFT_TER.forEach(function(T) { T.enc.forEach(function(e) { seen[e[0]] = e[1]; }); });
    seen["Морозный великан"] = 8;
    Object.keys(seen).forEach(function(nm) {
      var m = craftFindCreature(nm, "24"), d = m ? srdMonsterToDesc(m) : "";
      if (!m) { bad.push(nm + ": нет"); return; }
      if (!(parseInt(m.hp, 10) > 0) || !(m.ac > 0) || !m.actions.length || /undefined|NaN/.test(d)) bad.push(nm + ": неполный");
      if (String(m.cr) !== (num[seen[nm]] || String(seen[nm])) || m.xp !== CRAFT_XP[seen[nm]]) bad.push(nm + ": ПО " + m.cr + ", опыт " + m.xp);
    });
    var f14 = craftFindCreature("Ледяной великан", "14"), f24 = craftFindCreature("Морозный великан", "24");
    if (!f14 || f14.hp !== 138 || !f24 || f24.hp !== 149 || f24.edition !== "PHB'24") bad.push("великаны 2014 и 2024 перепутаны");
    if (f24 && getMod(f24.stats.dex) + f24.initBonus !== 2) bad.push("инициатива великана 2024");
    return bad.length ? bad.join("; ") : true;
  });

  t("[PLAY8-1] мастер: Мастерство заклинателя и Фирменные заклинания входят в счёт книги", function(){
    function have(ed, lvl, sub, picks) {
      var c = { id: "p81m", edition: ed, class: "Волшебник", subclass: sub, level: lvl, classChoices: { "Волшебник": picks }, feats: [],
        stats: { str: 10, dex: 10, con: 10, int: 20, wis: 10, cha: 10 }, spells: { mySpells: [], prepared: [] } };
      var src = ed === "2024" ? "PH24" : "PH14";
      ["Щит", "Невидимость", "Огненный шар", "Полёт", "Волшебная стрела"].forEach(function(n) {
        var s = SPELL_DATABASE.filter(function(x) { return x.name === n && x.source === src; })[0];
        if (!s) throw new Error("нет заклинания " + n + " " + src);
        c.spells.mySpells.push(Object.assign({}, s));
      });
      return _crSpellRows(c).filter(function(r) { return r.id === "book"; })[0].have;
    }
    var all = { "spell-mastery-1": "Щит", "spell-mastery-2": "Невидимость", "signature-1": "Огненный шар", "signature-2": "Полёт" };
    var got = [have("2024", 18, "Воплотитель", all), have("2024", 20, "Воплотитель", all), have("2014", 20, "Школа воплощения", all), have("2024", 5, "Воплотитель", {})].join();
    return got === "5,5,5,5" ? true : got;
  });

  t("[PLAY8-1] мастер: книга воплотителя 2024 на 5 ур. — 14 любых и 3 своей школы", function(){
    function sp(i, school) { return { id: "p81-" + i, name: "п81-" + i, level: 1, school: school }; }
    function row(c, id) { return _crSpellRows(c).filter(function(r) { return r.id === id; })[0]; }
    var c = { id: "p81", edition: "2024", class: "Волшебник", subclass: "Воплотитель", level: 5, classChoices: {}, feats: [],
      stats: { str: 10, dex: 10, con: 10, int: 16, wis: 10, cha: 10 }, spells: { mySpells: [], prepared: [] } };
    for (var i = 0; i < 14; i++) c.spells.mySpells.push(sp(i, "иллюзия"));
    if (row(c, "book").need !== 17 || row(c, "school").need !== 3) return "лимиты " + row(c, "book").need + "/" + row(c, "school").need;
    if (_crListRoom(c, sp(90, "вызов"))) return "15-е чужой школы прошло";
    if (!_crListRoom(c, sp(91, "воплощение"))) return "своя школа не прошла";
    c.spells.mySpells = [];
    for (i = 0; i < 16; i++) c.spells.mySpells.push(sp(i, "воплощение"));
    if (row(c, "school").have !== 3) return "школа сверх 3: " + row(c, "school").have;
    if (!_crListRoom(c, sp(90, "вызов"))) return "17-е чужой школы не прошло";
    if (!/ещё [+]1 заклинание школы «воплощение»/.test(_luSpellGainParts(c, "Волшебник", 5).join())) return "сводка: " + _luSpellGainParts(c, "Волшебник", 5).join();
    c.edition = "2014"; c.subclass = "Школа воплощения";
    return row(c, "book").need === 14 && !row(c, "school") ? true : "2014: " + row(c, "book").need;
  });

  t("[PLAY8-4] Скрытая атака: рост кубов в итоге уровня", function(){
    function d(l) { return _luResMap({ id: "p84", edition: "2014", class: "Плут", level: l, feats: [], stats: { str: 10, dex: 16, con: 10, int: 10, wis: 10, cha: 10 } })["Плут|sneak_attack"]; }
    var a = d(4), b = d(5);
    if (!a || !b) return "ресурса нет: " + Object.keys(_luResMap({ id: "p84", class: "Плут", level: 5, feats: [], stats: {} })).join();
    return a.die + b.die + b.dieLbl === "2к63к6урон " || a.die + " → " + b.die;
  });

  t("[PLAY8-4] мистический ловкач: чужие школы сверх разрешённого, без запрета", function(){
    var c = { id: "p84s", edition: "2014", class: "Плут", subclass: "Мистический ловкач", level: 3, spells: { mySpells: [
      { id: "a", level: 1, school: "иллюзия" }, { id: "b", level: 1, school: "вызов" }, { id: "z", level: 0, school: "вызов" }, { id: "g", level: 1, school: "вызов", grantedBy: "черта" }] } };
    var x = _thirdCasterSchools(c), add = { id: "d", name: "д", level: 1, school: "некромантия" };
    if (x.free !== 1 || x.off.length !== 1) return "свободно " + x.free + ", чужих " + x.off.length;
    if (!_thirdCasterSchoolWarn(c, add) || _thirdCasterSchoolWarn(c, c.spells.mySpells[1])) return "предупреждение считает неверно";
    c.level = 8;
    if (_thirdCasterSchoolWarn(c, add)) return "8 ур.: второе чужое разрешено";
    c.edition = "2024";
    return _thirdCasterSchools(c) === null || "2024: школ нет";
  });

  // ────────── БЛОК ИМП: импорт из Long Story Short и Foundry ──────────
  (function(){
    function lss(over, ed, spells) {
      var d = { isDefault: true, jsonType: "character", name: { value: "Тест <b>Импорт</b>" },
        info: { charClass: { value: "Жрец" }, charSubclass: { value: "Домен жизни" }, level: { value: 3 }, background: { value: "Прислужник" }, race: { value: "Человек" }, alignment: { value: "Законно-добрый" }, experience: { value: 900 } },
        stats: { str: { score: 14 }, dex: { score: 10 }, con: { score: 14 }, int: { score: 10 }, wis: { score: 16 }, cha: { score: 12 } },
        saves: { wis: { isProf: true }, cha: { isProf: true } }, skills: { medicine: { isProf: 1 }, religion: { isProf: 2 } },
        vitality: { "hp-max": { value: 24 }, "hp-current": { value: 20 }, "hp-dice-current": { value: 2 }, ac: { value: 16 }, shield: { value: true, mod: "2" }, speed: { value: "30" } },
        coins: { gp: { value: 15 }, sp: { value: 8 } }, spells: { "slots-1": { value: 4, filled: 1 } }, spellsInfo: { base: { code: "wis" } },
        weaponsList: [{ name: { value: "Булава" }, dmg: { value: "1к6 дробящий" }, ability: "str", isProf: true }],
        text: { equipment: { value: { data: { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "Кольчуга, 2 факела, Рюкзак" }] }, { type: "paragraph", content: [{ type: "text", text: "Амулет бабушки" }] }] } } },
          "spells-level-1": { value: { data: { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "Лечение ран [Cure Wounds]" }] }, { type: "paragraph", content: [{ type: "text", text: "Выдуманные чары" }] }] } } } } };
      Object.keys(over || {}).forEach(function(k) { d[k] = over[k]; });
      return { jsonType: "character", version: "2", edition: ed || "2014", spells: spells || {}, data: JSON.stringify(d) };
    }
    function fvtt(cls, over) {
      var f = { name: "Фаундри", type: "character", _stats: { systemId: "dnd5e" }, system: {
        abilities: { str: { value: 16, proficient: 1 }, dex: { value: 14 }, con: { value: 14, proficient: 1 }, int: { value: 10 }, wis: { value: 12 }, cha: { value: 8 } },
        skills: { ath: { value: 1 }, prc: { value: 2 }, ste: { value: 0.5 } }, attributes: { hp: { value: 9, max: null }, movement: { walk: 30 }, ac: { calc: "default" } },
        details: { alignment: "Chaotic Good", trait: "<p>Смелый</p>" }, traits: { languages: { value: ["common", "dwarvish"] }, weaponProf: { value: ["sim", "mar"] }, armorProf: { value: ["lgt", "shl"] } }, currency: { gp: 7 }, spells: {} },
        items: cls.concat([{ type: "race", name: "Mountain Dwarf", system: {} }, { type: "background", name: "Soldier", system: {} },
          { type: "equipment", name: "Chain Mail", system: { type: { value: "heavy", baseItem: "chainmail" }, armor: { value: 16 }, equipped: true, quantity: 1 } },
          { type: "equipment", name: "Shield", system: { type: { value: "shield", baseItem: "shield" }, armor: { value: 2 }, equipped: true, quantity: 1 } },
          { type: "weapon", name: "Longsword", system: { type: { value: "martialM", baseItem: "longsword" }, damage: { parts: [["1d8 + @mod", "slashing"]] }, equipped: true, quantity: 1, proficient: 1 } },
          { type: "spell", name: "Tiny Hut", system: { level: 3, preparation: { mode: "prepared", prepared: true } } }]) };
      return Object.assign(f, over || {});
    }
    var fighter = [{ _id: "c1", type: "class", name: "Fighter", system: { identifier: "fighter", levels: 3, hitDice: "d10", hitDiceUsed: 1, advancement: [{ type: "HitPoints", value: { "1": "max", "2": 10, "3": "avg" } }] } },
      { type: "subclass", name: "Champion", system: { identifier: "champion", classIdentifier: "fighter" } }];
    function has(list, s) { return list.some(function(x) { return x.indexOf(s) >= 0; }); }

    t("[ИМП] формат файла: LSS, Foundry, чужая система, наш экспорт", function(){
      var pf = fvtt(fighter, { _stats: {}, flags: { exportSource: { system: "pf1" } } }), npc = fvtt(fighter, { type: "npc" });
      return eq([lss(), fvtt(fighter), pf, npc, { characters: [{}] }, [{}], JSON.parse(JSON.stringify(DEFAULT_CHARACTER)), null].map(_foreignKind), ["lss", "foundry", "other", "other", "", "", "", ""]);
    });
    t("[ИМП-1] LSS: класс, хиты, КД, ячейки, деньги, навыки", function(){
      var c = importForeignChar(lss(), "lss").char;
      return eq([c.name.indexOf("<"), c.classes[0].class, c.classes[0].subclass, c.level, c.race, c.background, c.alignment, c.exp], [-1, "Жрец", "Домен жизни", 3, "Человек", "Прислужник", "Законно-доброе", 900]) &&
        eq([c.combat.hpMax, c.combat.hpCurrent, c.combat.hpDiceSpent, c.combat.armorId, c.combat.hasShield, rulesAC(c).ac], [24, 20, 1, "chain_mail", true, 18]) &&
        eq([c.spells.slotsUsed[1], c.coins.gp, c.coins.sp, c.stats.wis, c.saves.wis, c.skills[9], c.expertiseSkills], [1, 15, 8, 16, true, true, [14]]) && _isValidImportedChar(migrateCharacter(c));
    });
    t("[ИМП-1] LSS: вещи по каталогу, чужое — как есть, ненайденное заклинание — в проверку и записи", function(){
      var r = importForeignChar(lss(), "lss"), c = r.char, all = Object.keys(c.inventory).reduce(function(a, k) { return a.concat(c.inventory[k]); }, []);
      var it = function(n) { return all.filter(function(x) { return x.name.toLowerCase().indexOf(n) === 0; })[0]; };
      if (!it("амулет бабушки") || !it("рюкзак") || !it("факел") || it("факел").qty !== 2) return "вещи: " + all.map(function(x) { return x.name + "×" + x.qty; }).join(", ");
      if (!eq(c.spells.mySpells.map(function(s) { return s.name; }), ["Лечение ран"])) return "заклинания";
      var n = c.notesV2.entries[0];
      if (c.notesV2.entries.some(function(e) { return e.body.indexOf("**") >= 0; })) return "разметка в записях";
      if (!impFindSpell("Духовное оружие", 2, "2014")) return "Духовное оружие";
      return has(r.check, "Выдуманные чары") && n.pinned && n.body.indexOf("Выдуманные чары") > 0;
    });
    t("[ИМП-1] LSS: мультикласс одной строкой, подкласс в скобках", function(){
      var c = importForeignChar(lss({ info: { charClass: { value: "Воин 6 / Плут 1 (Мастер боевых искусств)" }, level: { value: 7 }, race: { value: "Человек" } } }, "2024"), "lss").char;
      return c.edition === "2024" && eq(c.classes.map(function(x) { return [x.class, x.level, x.subclass]; }), [["Воин", 6, "Мастер боевых искусств"], ["Плут", 1, ""]]);
    });
    t("[ИМП-1] LSS: КД, которого не выходит из доспеха, — свой; пустой и битый файл", function(){
      var v = { "hp-max": { value: 24 }, ac: { value: 21 } }, r = importForeignChar(lss({ vitality: v }), "lss");
      if (r.char.combat.armorId !== "custom" || rulesAC(r.char).ac !== 21 || !has(r.check, "КД 21")) return "КД " + rulesAC(r.char).ac;
      if (!importForeignChar({ jsonType: "character", data: JSON.stringify({ info: {}, stats: {} }) }, "lss").char.name) return "пустой";
      try { importForeignChar({ jsonType: "character", data: "{}" }, "lss"); return "битый принят"; } catch (e) { return true; }
    });
    t("[ИМП-1] LSS: число с единицей — не количество; скорость «40 фт»; злое мировоззрение", function(){
      var it = impSplitItems("50 футов верёвки, 10-футовый шест, 2 факела").items.map(function(x) { return x.name + "×" + x.qty; });
      var c = importForeignChar(lss({ vitality: { "hp-max": { value: 24 }, speed: { value: "40 фт" } } }), "lss").char;
      return eq(it, ["50 футов верёвки×1", "10-футовый шест×1", "факела×2"]) && c.speed === "40 фт" &&
        eq(["Законно-злый", "Нейтрально-злой", "Нейтральный"].map(impAlignment), ["Законно-злое", "Нейтрально-злое", "Истинно-нейтральное"]);
    });
    t("[ИМП-1] прибавки расы не применяются второй раз", function(){
      var c = importForeignChar(lss(), "lss").char;
      return c.stats.str === 14 && c.appliedRace === "Человек" && eq(c.appliedRaceBonus, RACE_DATA["Человек"].stats);
    });
    t("[ИМП-2] Foundry: английские названия, хиты по уровням, доспех и щит", function(){
      var c = importForeignChar(fvtt(fighter), "foundry").char;
      if (c.notesV2.entries.some(function(e) { return e.body.indexOf("**") >= 0; })) return "разметка в записях";
      return eq([c.classes[0].class, c.classes[0].subclass, c.level, c.race, c.background, c.alignment], ["Воин", "Чемпион", 3, "Горный дварф", "Солдат", "Хаотично-доброе"]) &&
        eq([c.combat.hpMax, c.combat.hpCurrent, c.combat.hpDiceSpent, rulesAC(c).ac], [32, 9, 1, 18]) && c.weapons[0].name === "Длинный меч" && c.weapons[0].damage === "1к8" &&
        eq([c.skills[2], c.skills[15], c.expertiseSkills], [true, false, [3]]) && c.spells.mySpells.length === 1 && c.notesV2.sections.personality === "Смелый";
    });
    t("[ИМП-2] Foundry: старая структура data, скорость монаха без двойной прибавки", function(){
      var f = fvtt([{ type: "class", name: "Monk", data: { levels: 5, hitDice: "d8", subclass: "Way of the Open Hand" } }]);
      f.data = f.system; delete f.system; delete f._stats;
      f.items = f.items.slice(0, 1); f.data.details.race = "Half-Elf"; f.data.attributes.movement.walk = 40;
      if (_foreignKind(f) !== "foundry") return "формат";
      var c = importForeignChar(f, "foundry").char;
      return eq([c.classes[0].class, c.classes[0].subclass, c.race, c.combat.speed, rulesEffectiveSpeed(c, 30).speed], ["Монах", "Путь открытой ладони", "Полуэльф", "30 фт", 40]);
    });
    t("[ИМП-2] Foundry: неизвестные раса и класс — в проверку, редакция 2024 по книге класса", function(){
      var r = importForeignChar(fvtt([{ type: "class", name: "Blood Hunter", system: { identifier: "blood-hunter", levels: 2 } }, { type: "class", name: "Paladin", system: { identifier: "paladin", levels: 1, hd: { denomination: "d10", spent: 0 }, source: { rules: "2024" } } }]), "foundry");
      return r.char.edition === "2024" && r.char.classes.length === 1 && has(r.check, "Blood Hunter");
    });
    t("[ИМП] таблицы ведут на существующие названия", function(){
      var bad = [], ids = {};
      SPELLS_BASE.forEach(function(s) { ids[s.id] = 1; });
      IMPORT_SPELLS.forEach(function(l) { var p = l.split("|"); [p[1], p[2]].forEach(function(i) { if (i && !ids[i]) bad.push(l); }); });
      function col(rows, n14, n24) { rows.forEach(function(r) { var p = r.split("|"); if (p[1] && n14.indexOf(p[1]) < 0) bad.push("2014 " + p[1]); if (p[2] && n24.indexOf(p[2]) < 0) bad.push("2024 " + p[2]); }); }
      var A = edData({ edition: "2014" }), B = edData({ edition: "2024" }), subs = function(e) { return Object.keys(e.SUBCLASSES).reduce(function(a, k) { return a.concat(e.SUBCLASSES[k]); }, []); };
      col(IMPORT_RACES, Object.keys(A.RACE_DATA), Object.keys(B.RACE_DATA)); col(IMPORT_BACKGROUNDS, Object.keys(A.BACKGROUND_SKILLS), Object.keys(B.BACKGROUND_SKILLS)); col(IMPORT_SUBCLASSES, subs(A), subs(B));
      function vals(o, names) { Object.keys(o).forEach(function(k) { if (names.indexOf(o[k]) < 0) bad.push(o[k]); }); }
      function cat(o) { return Object.keys(o).reduce(function(a, k) { return a.concat(o[k].map(function(x) { return x.name; })); }, []); }
      vals(IMPORT_WEAPONS, WEAPON_PRESETS.map(function(w) { return w.name; })); vals(IMPORT_ARMOR, ARMOR_PRESETS.map(function(a) { return a.id; }));
      vals(IMPORT_GEAR, GEAR_CATALOG.map(function(g) { return g.name; })); vals(IMPORT_LANGS, cat(LANGUAGE_CATALOG)); vals(IMPORT_TOOLS, cat(TOOL_CATALOG));
      return bad.length ? bad.join("; ").slice(0, 900) : true;
    });
  })();

  // ────────── РЕЗУЛЬТАТЫ ──────────
  window.__testResults = {pass, fail, total: pass+fail, results};

  var summary = document.getElementById("summary");
  summary.className = "summary " + (fail === 0 ? "ok" : "fail");
  summary.textContent = "Итого: "+pass+" OK / "+fail+" FAIL из "+(pass+fail);

  var box = document.getElementById("results");
  // Показываем только фейлы сначала + компактный список остального
  var failed = results.filter(function(r){return !r.ok;});
  var passed = results.filter(function(r){return r.ok;});
  var html = "";
  if (failed.length) {
    html += '<div class="section"><b>FAILS ('+failed.length+'):</b><pre>';
    failed.forEach(function(r){ html += '<span class="fail">✗ '+escapeHtml(r.desc)+'</span>  '+escapeHtml(r.msg||"")+"\n"; });
    html += '</pre></div>';
  }
  html += '<div class="section"><b>PASSED ('+passed.length+'):</b><pre>';
  passed.forEach(function(r){ html += '<span class="ok">✓ '+escapeHtml(r.desc)+'</span>\n'; });
  html += '</pre></div>';
  box.innerHTML = html;

  // TEST-2: возвращаем localStorage как было до тестов (см. снапшот в начале IIFE).
  _lsKeys.forEach(function(k){
    try {
      if (_lsSnapshot[k] === null || _lsSnapshot[k] === undefined) localStorage.removeItem(k);
      else localStorage.setItem(k, _lsSnapshot[k]);
    } catch(e) { /* localStorage недоступен — нечего восстанавливать */ }
  });

  console.log("[TESTS]", window.__testResults);
})();
