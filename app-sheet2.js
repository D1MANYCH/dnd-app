// РОСТ-8 (демо): лист персонажа по макету дизайнера (Figma «Заполненный лист»).
// Старый лист остаётся в DOM скрытым (ЛИСТ-4: модель берёт данные из персонажа,
// опыт пишется через sheet2Set).
(function () {
  var pool = {}; // кубы, набранные нажатиями: { грани: количество }
  var AB = [
    { k: "str", n: "Сила", s: "Сил" }, { k: "dex", n: "Ловкость", s: "Лов" },
    { k: "con", n: "Телосложение", s: "Тел" }, { k: "int", n: "Интеллект", s: "Инт" },
    { k: "wis", n: "Мудрость", s: "Мдр" }, { k: "cha", n: "Харизма", s: "Хар" }
  ];
  var SKILL_GROUPS = ["str", "dex", "int", "wis", "cha"];
  var DICE = [2, 4, 6, 8, 10, 12, 20, 100];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fm(n) { return (n >= 0 ? "+" : "−") + Math.abs(n); }
  function abName(k) { for (var i = 0; i < AB.length; i++) if (AB[i].k === k) return AB[i]; return AB[0]; }
  function listText(arr) {
    if (!arr) return "";
    if (!Array.isArray(arr)) return String(arr);
    return arr.map(function (x) { return typeof x === "string" ? x : (x && (x.name || x.label)) || ""; })
      .filter(Boolean).join(", ");
  }


  function ensureNodes() {
    var tab = document.getElementById("tab-sheet");
    if (!tab) return null;
    var root = document.getElementById("sheet2");
    if (!root) {
      root = document.createElement("div");
      root.id = "sheet2";
      tab.insertBefore(root, tab.firstChild);
    }
    // РД-6: блок боя наверху «Боя» и свой блок в правой панели ПК
    var bt = document.getElementById("tab-battle");
    var battle = document.getElementById("rd-battle");
    if (!battle && bt) {
      battle = document.createElement("div");
      battle.id = "rd-battle";
      battle.className = "s2-box";
      var help = bt.querySelector(".tab-help-row");
      bt.insertBefore(battle, help ? help.nextSibling : bt.firstChild);
    }
    var railHost = document.getElementById("app-right-rail");
    var rail = document.getElementById("rd-rail");
    if (!rail && railHost) {
      rail = document.createElement("div");
      rail.id = "rd-rail";
      rail.className = "s2-box";
      railHost.appendChild(rail);
    }
    // РД-11: «Личность» — сведения о персонаже над записями; прихвостни — на «Бой»;
    // заклинательная характеристика — строкой в шапке «Магии»
    var nt = document.getElementById("tab-notes");
    var persona = document.getElementById("rd-persona");
    if (!persona && nt) {
      persona = document.createElement("div");
      persona.id = "rd-persona";
      persona.className = "s2-box";
      var nhelp = nt.querySelector(".tab-help-row");
      nt.insertBefore(persona, nhelp ? nhelp.nextSibling : nt.firstChild);
    }
    var st = document.getElementById("tab-spells");
    var spellHead = document.getElementById("rd-spell-head");
    if (!spellHead && st) {
      spellHead = document.createElement("div");
      spellHead.id = "rd-spell-head";
      spellHead.className = "s2-box";
      var card = document.getElementById("spell-stat-card");
      st.insertBefore(spellHead, card || st.firstChild);
    }
    return { root: root, battle: battle, rail: rail, persona: persona, spellHead: spellHead };
  }

  function render() {
    var nodes = ensureNodes();
    if (!nodes) return;
    var char = (typeof currentId !== "undefined" && currentId) ? getCurrentChar() : null;
    var on = !!char;
    if (nodes.persona) nodes.persona.innerHTML = char ? buildPersona(char) : "";
    if (nodes.spellHead) nodes.spellHead.innerHTML = on ? buildSpellHead(char) : "";
    document.body.classList.toggle("sheet2-on", on);
    var fight = on && turnState(char);
    document.body.classList.toggle("tr-on", !!fight); // раунд и чей ход — в шапке «Моего хода»
    document.body.classList.toggle("hod-on", !!fight && leadOn(char));
    document.body.classList.toggle("hod-solo", !!fight && leadOn(char) && fight.solo);
    var tabEl = document.getElementById("tab-sheet");
    var scr = document.getElementById("screen-character");
    var scrOn = !scr || !scr.classList.contains("hidden");
    document.body.classList.toggle("sheet2-tab", on && scrOn && tabEl.classList.contains("active"));
    nodes.root.style.display = on ? "" : "none";
    [nodes.battle, nodes.rail].forEach(function (n) { if (n) { n.style.display = on ? "" : "none"; if (!on) n.innerHTML = ""; } });
    if (!on) return;
    // перерисовка пересоздаёт кнопку КД — фокус возвращается на неё
    var act = document.activeElement;
    var acHost = act && act.classList.contains("s2-ac") ? act.closest("#rd-rail, #rd-battle, #sheet2") : null;
    // то же для разбора атаки: ромб строки и отметки прибавок
    var atkEl = act && act.closest && act.closest("#rd-battle, #sheet2") && (act.matches(".s2-atk-x") ? ".s2-atk-x[data-wi='" + act.getAttribute("data-wi") + "']" : act.matches(".s2-atkx input") ? ".s2-atkx input[data-x='" + act.getAttribute("data-x") + "']" : "");
    var atkIn = atkEl ? act.closest("#rd-battle, #sheet2") : null;
    // и для экрана хода: свечи и кнопки строк
    var trKey = act && act.closest && act.closest("#rd-battle .tr") ? act.getAttribute("data-k") : "";
    nodes.root.innerHTML = build(char);
    if (nodes.battle) nodes.battle.innerHTML = buildBattle(char);
    var fSel = act && act.id === "rl-formula" ? [act.selectionStart, act.selectionEnd] : null;
    if (nodes.rail) { nodes.rail.innerHTML = buildRail(char); railSync(); }
    if (fSel) { var fEl = document.getElementById("rl-formula"); fEl.focus({ preventScroll: true }); fEl.setSelectionRange(fSel[0], fSel[1]); }
    if (acHost) acHost.querySelector(".s2-ac").focus({ preventScroll: true });
    if (atkIn && (atkIn = atkIn.querySelector(atkEl))) atkIn.focus({ preventScroll: true });
    // шторка КД на телефоне (тап по щиту в шапке) показывает тот же расчёт
    if (trKey) Array.prototype.some.call(nodes.battle.querySelectorAll("[data-k]"), function (b) { if (b.getAttribute("data-k") !== trKey) return false; b.focus({ preventScroll: true }); return true; });
    var acSheet = document.querySelector("#mob-sheet.active .mob-sheet-ac.s2-box");
    if (acSheet) {
      acSheet.innerHTML = acHtml(char);
      document.getElementById("mob-sheet-title").textContent = "Класс доспеха " + rulesAC(char).ac;
    }
    abSheetFill(char);
  }

  var STAT_TABS = [["abil", "Характеристики"], ["skills", "Навыки"], ["feats", "Умения"]];
  var statTab = "abil"; // открытый таб «Характ.» на телефоне; раскладка — в style.css по data-st
  window.sheet2StatTab = function (id) {
    if (id === statTab) return;
    statTab = id;
    var main = document.querySelector("#sheet2 .s2-main");
    if (!main) return;
    main.setAttribute("data-st", id);
    main.querySelectorAll(".s2-stabs .seg").forEach(function (b) {
      var on = b.getAttribute("data-st") === id;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
  };

  function build(c) {
    var lvl = c.level || 1;
    var pb = getProficiencyBonus(lvl);
    var cm = c.combat || {};
    var xp = (typeof charXpNext === "function") ? charXpNext(c) : { need: 0, have: c.exp || 0 };
    var xpPct = xp.need ? Math.min(100, Math.round(100 * (xp.have || 0) / xp.need)) : 100;
    var initial = (c.name || "?").trim().charAt(0).toUpperCase();
    var avaSrc = typeof safeImageSrc === "function" ? safeImageSrc(c.avatar) : "";
    var avaHtml = avaSrc ? "<img src=\"" + esc(avaSrc) + "\" alt=''>" : (typeof getClassIcon === "function" && c.class ? getClassIcon(c.class) : esc(initial));
    var h = [];

    // ── Шапка
    h.push("<div class='s2-body'><div class='s2-head'>");
    h.push("<div class='s2-ava'>" + avaHtml + "</div>");
    h.push("<div><h2 class='s2-name'>" + esc(c.name || "Без\u00a0имени") + "</h2><div class='s2-facts'>");
    // РД-5: класс, мультикласс, билд; раса, предыстория и мировоззрение — на «Личности» (РД-11)
    var multi = isMulticlass(c);
    h.push("<div class='s2-cls'>" + (multi
      ? "<button type='button' class='s2-link' onclick='openProgress()' title='Классы и уровни'>" + esc(getClassLabel(c)) + "</button>"
      : esc(c.class || "—") + (c.subclass ? " · " + esc(c.subclass) : "")) +
      (c.edition === "2024" ? " <small class='s2-ed'>2024</small>" : "") + "</div>");
    var spd = parseInt(cm.speed, 10) || 30;
    if (typeof rulesEffectiveSpeed === "function") spd = rulesEffectiveSpeed(c, spd).speed;
    var bld = c.buildId && window.getBuildById ? window.getBuildById(c.buildId) : null;
    var hacts = [];
    if (c.class && lvl < 20) hacts.push("<button type='button' class='s2-link' onclick='pgAddClass()'>" + (multi ? "+ Ещё класс" : "+ Второй класс") + "</button>");
    var left = sheetTodo(c);
    if (left.length) hacts.push("<button type='button' class='s2-link' onclick='editInCreator()' title='" + esc(left.join("; ")) + "'>Осталось выбрать →</button>");
    if (bld) hacts.push("<button type='button' class='s2-link' onclick='openBuildBadgeMenu()' title='Гайд по билду'>Билд: " + esc(bld.title) + "</button>");
    hacts.push("<button type='button' class='s2-link' onclick='editInCreator()' title='Изменить персонажа в мастере'>Изменить</button>");
    if (hacts.length) h.push("<div class='s2-hacts'>" + hacts.join("") + "</div>");
    h.push("</div></div>");
    // уровень — только текстом, меняется через «Повысить» (П-11)
    h.push("<div class='s2-lvl'><div class='s2-big'>" + lvl + " уровень</div>");
    h.push("<div class='s2-kv'>Опыт <input class='s2-num w' type='number' min='0' inputmode='numeric' value='" + (xp.have || 0) + "' onchange=\"sheet2Set('char-exp',this.value)\" aria-label='Опыт'>" + (xp.need ? " / " + xp.need : "") + "</div>");
    h.push("<div class='s2-xp'><i style='width:" + xpPct + "%'></i></div>");
    // МОБ3-5: главной кнопка становится, только когда опыта хватает
    var luReady = !xp.need || (xp.have || 0) >= xp.need;
    h.push("<button type='button' class='s2-btn" + (luReady ? " s2-glow" : " s2-lu-wait") + "' onclick='openLevelUpModal()'>↑ Повысить</button></div>");
    h.push("</div>");

    h.push("<div class='s2-main' data-st='" + statTab + "'>");

    // ── Строка общих чисел
    var pp = rulesPassivePerception(c, lvl, !!(c.skills && c.skills[3]));
    h.push("<div class='s2-line'><span>Бонус мастерства <b>" + fm(pb) + "</b></span>");
    h.push("<span class='s2-insp'>" + (c.edition === "2024" ? "Героическое вдохновение" : "Вдохновение") + ": <button type='button' class='s2-link' onclick='toggleInspiration()'>" + (c.inspiration ? "есть" : "нет") + "</button></span>");
    h.push("<span>Пассивная Внимательность <b>" + pp + "</b></span>");
    h.push("</div>");

    // телефон, «Характ.»: три таба вместо длинной прокрутки; имя таба заменяет первый заголовок (.s2-tabh)
    h.push("<div class='s2-stabs seg-group' role='tablist' aria-label='Характеристики, навыки и умения'>" + STAT_TABS.map(function (t) {
      return "<button type='button' role='tab' class='seg" + (t[0] === statTab ? " is-active" : "") + "' aria-selected='" + (t[0] === statTab) + "' data-st='" + t[0] + "' onclick=\"sheet2StatTab('" + t[0] + "')\">" + t[1] + "</button>";
    }).join("") + "</div>");

    // ── Характеристики + спасброски
    h.push("<div class='s2-two'><div><h3 class='s2-tabh'>Характеристики</h3><table><tr><th>Хар.</th><th class='n'>Значение</th><th class='n'>Мод.</th></tr>");
    AB.forEach(function (a) {
      var v = rulesStat(c, a.k);
      h.push("<tr class='s2-row' tabindex='0' data-t='Проверка: " + a.n + "' data-v='" + fm(getMod(v)) + "' data-b='" + v + " → " + fm(getMod(v)) + " " + a.s + "' onclick=\"sheet2Roll(this,'rollAbilityCheck','" + a.k + "')\"><td>" + a.n + "</td><td class='n v'>" + v + "</td><td class='n m'>" + fm(getMod(v)) + "</td></tr>");
    });
    h.push("</table></div><div><h3>Спасброски</h3><table><tr><th>Хар.</th><th class='n'>Бонус</th></tr>");
    AB.forEach(function (a) {
      var prof = !!(c.saves && c.saves[a.k]) || rulesClassSaveProf(c, a.k);
      var b = rulesSaveBonus(c, a.k, lvl, prof);
      var tip = fm(rulesStatMod(c, a.k)) + " " + a.s + (prof ? " · " + fm(pb) + " мастерство" : "") + (rulesAuraOfProtection(c) ? " · " + fm(rulesAuraOfProtection(c)) + " аура защиты" : "") +
        rulesItemEffects(c).saveParts.filter(function (p) { return !p.stat || p.stat === a.k; }).map(function (p) { return " · " + fm(p.value) + " " + p.name; }).join("");
      h.push("<tr class='s2-row' tabindex='0' data-t='Спасбросок: " + a.n + "' data-v='" + fm(b) + "' data-b='" + esc(tip) + "' onclick=\"sheet2Roll(this,'rollSavingThrow','" + a.k + "')\"><td>" + (prof ? "<span class='s2-prof'>◆</span>" : "<span class='s2-noprof'>◇</span>") + a.n + "</td><td class='n'>" + fm(b) + "</td></tr>");
    });
    h.push("</table></div><div class='s2-side'>");
    var sideAt = h.length;
    h.push("</div></div>");

    // ── Навыки по характеристикам
    h.push("<h3 class='s2-tabh'>Навыки</h3><div class='s2-skills'>");
    var cRows = typeof charCustomSkillRows === "function" ? charCustomSkillRows(c) : [];
    var groups = SKILL_GROUPS.concat(cRows.some(function (r) { return r.stat === "con"; }) ? ["con"] : []);
    groups.forEach(function (k) {
      var rows = [];
      skills.forEach(function (s, i) {
        if (s.stat !== k) return;
        var prof = !!(c.skills && c.skills[i]);
        var exp = prof && rulesHasExpertise(c, i);
        var b = rulesSkillBonus(c, i, lvl, prof);
        var mod = rulesStatMod(c, k);
        var fx = rulesItemEffects(c), ord = rulesOrderSkillBonus(c, s.name);
        var itm = fx.skillParts.filter(function (p) { return p.skill === s.name; });
        var rest = b - mod - fx.check - ord - itm.reduce(function (n, p) { return n + p.value; }, 0);
        var tip = fm(mod) + " " + abName(k).s + (prof ? " · " + fm(exp ? pb * 2 : pb) + (exp ? " компетентность" : " мастерство") : (rest ? " · " + fm(rest) + " мастер на все руки" : "")) +
          (ord ? " · " + fm(ord) + " от класса" : "") + (fx.check ? " · " + fm(fx.check) + " предметы" : "") +
          itm.map(function (p) { return " · " + fm(p.value) + " " + p.name; }).join("");
        rows.push("<div class='s2-sk s2-row' tabindex='0' data-t='" + esc(s.name) + "' data-v='" + fm(b) + "' data-b='" + esc(tip) + "' onclick=\"sheet2Roll(this,'rollSkillCheck'," + i + ")\"><span>" + (prof ? "<span class='s2-prof'>" + (exp ? "◆◆" : "◆") + "</span>" : "<span class='s2-noprof'>◇</span>") + s.name + "</span><span>" + fm(b) + "</span></div>");
      });
      // ХБП-7: свои навыки пакетов (индекс строки — как в _customSkillRows листа)
      cRows.forEach(function (r, i) {
        if (r.stat !== k) return;
        var e = rulesCustomSkill(c, r.key), prof = !!(e && e.prof), exp = prof && !!e.expert;
        var b = rulesCustomSkillBonus(c, r.key, lvl, r.stat), mod = rulesStatMod(c, k);
        var tip = fm(mod) + " " + abName(k).s + (prof ? " · " + fm(exp ? pb * 2 : pb) + (exp ? " компетентность" : " мастерство") : "") +
          " · пакет «" + r.packName + "»" + (r.off ? " · " + r.off : "") + (r.passive ? " · пассивное " + (10 + b) : "");
        rows.push("<div class='s2-sk s2-row' tabindex='0' data-t='" + esc(r.title) + "' data-v='" + fm(b) + "' data-b='" + esc(tip) + "' onclick=\"sheet2Roll(this,'rollCustomSkill'," + i + ")\"><span>" + (prof ? "<span class='s2-prof'>" + (exp ? "◆◆" : "◆") + "</span>" : "<span class='s2-noprof'>◇</span>") + esc(r.title) + "</span><span>" + fm(b) + "</span></div>");
      });
      h.push("<div class='s2-sg'><h4>" + abName(k).n + "</h4>" + rows.join("") + "</div>");
    });
    h.push("</div>");

    var sideAt0 = h.length;
    // ── Владения
    var pr = c.proficiencies || {};
    var profList = function (lists, labels) {
      var out = [];
      lists.forEach(function (arr) {
        (Array.isArray(arr) ? arr : []).forEach(function (x) {
          var t = typeof x === "string" ? x : (x && (x.name || x.label)) || "";
          t = (labels && labels[t]) || t;
          if (t && out.indexOf(t) === -1) out.push(t);
        });
      });
      return out.join(", ");
    };
    var armLbl = typeof ARMOR_TYPE_LABELS !== "undefined" ? ARMOR_TYPE_LABELS : null;
    var wpnLbl = typeof WEAPON_TYPE_LABELS !== "undefined" ? WEAPON_TYPE_LABELS : null;
    h.push("<div class='s2-profs'><h3>Владения</h3>");
    h.push("<div class='s2-kv'><b>Доспехи:</b> " + esc(profList([pr.armor, pr.armorCustom], armLbl) || "нет") + "</div>");
    h.push("<div class='s2-kv'><b>Оружие:</b> " + esc(profList([pr.weapon, pr.weaponCustom, pr.specificWeapons], wpnLbl) || "нет") + "</div>");
    h.push("<div class='s2-kv'><b>Инструменты:</b> " + esc(listText(pr.tools) || "нет") + "</div>");
    h.push("<div class='s2-kv'><b>Языки:</b> " + esc(listText(pr.languages) || "—") + "</div></div>");

    // ── Умения класса и подкласса: названия, описание — по нажатию
    var fts = classFeatures(c);
    if (fts.length) {
      h.push("<h3 class='s2-tabh'>Умения</h3><div class='s2-feats'>");
      fts.forEach(function (f) {
        var label = f.name;
        var pick = typeof featureChoiceLabel === "function" ? featureChoiceLabel(c, f.cls, f.sub, f.lvl, f.name) : "";
        if (pick) label += ": " + pick;
        h.push("<button type='button' class='s2-link' data-c='" + esc(f.cls) + "' data-s='" + esc(f.sub) + "' data-l='" + f.lvl + "' data-n='" + esc(f.name) + "' onclick='sheet2Feat(this)'>" + esc(label) + "</button>");
      });
      h.push("</div>");
    }
    // ── Полученные черты (char.feats): названия, описание — по нажатию
    var tf = Array.isArray(c.feats) ? c.feats : [];
    if (tf.length) {
      h.push("<h3>Черты</h3><div class='s2-feats'>");
      tf.forEach(function (f, i) {
        h.push("<button type='button' class='s2-link' onclick='sheet2FeatRow(" + i + ")'>" + esc(f.name || f.id) + "</button>");
      });
      h.push("</div>");
    }
    // владения и умения — третья колонка рядом с характеристиками
    var side = h.splice(sideAt0);
    h.splice(sideAt, 0, side.join(""));
    h.push("</div>");

    // ── Правая колонка: хиты и отдых (РД-6: остальное — на «Бое» и в правой панели ПК)
    h.push("<aside>" + hpBlock(c) + restBlock(c) + "</aside></div>");
    return h.join("");
  }

  // ── РД-6: блоки боя — общие для листа, вкладки «Бой» и правой панели ПК
  var acOpenFor = null; // у какого персонажа раскрыт расчёт КД
  function acHtml(c) {
    var ac = rulesAC(c), manual = ac.mode === "manual", h = ["<div class='s2-sum'>"];
    var row = function (n, v) { return "<div class='s2-res'><span>" + n + "</span>" + v + "</div>"; };
    var field = function (v) {
      return "<input class='s2-num' type='number' min='1' inputmode='numeric' value='" + v + "' placeholder='—' onfocus='this.select()' onchange='sheet2AC(this.value,this)' aria-label='Свой класс доспеха'>";
    };
    rulesACParts(c, ac).forEach(function (p, i) {
      h.push(row(esc(stripLeadingEmoji(p.name)), "<b>" + (i ? fm(p.value) : p.value) + "</b>"));
    });
    if (!manual) h.push("<div class='s2-res s2-total'><span>КД</span><b>" + ac.ac + "</b></div>");
    ac.modifiers.forEach(function (m) { if (m.type === "note") h.push("<div class='s2-kv'>" + esc(m.name) + "</div>"); });
    h.push(row("Свой КД", field(manual ? ac.ac : "")));
    if (manual) h.push("<div class='s2-kv'>Доспех, щит и\u00a0эффекты не\u00a0прибавляются.</div><div class='s2-acts'><button type='button' class='s2-link' onclick='sheet2AcAuto(this)'>Вернуть расчёт</button></div>");
    return h.join("") + "</div>";
  }
  window.sheet2AcHtml = acHtml;
  var acFresh = false; // раскрыт только что — строки появляются мягко, при других перерисовках — сразу
  window.sheet2AcToggle = function (btn) {
    acOpenFor = acOpenFor === currentId ? null : currentId;
    acFresh = true;
    acRender(btn);
    acFresh = false;
  };
  // после ввода и «Вернуть расчёт» фокус — на КД той же панели
  function acRender(el) {
    var host = el && el.closest("#rd-rail, #rd-battle, #sheet2");
    render();
    if (host) host.querySelector(".s2-ac").focus({ preventScroll: true });
  }
  window.sheet2AC = function (v, el) { setManualAC(v); acRender(el); };
  window.sheet2AcAuto = function (btn) { restoreAutoAC(); acRender(btn); };

  function hpBlock(c, rail) {
    var lvl = c.level || 1, cm = c.combat || {}, h = [];
    var spd = parseInt(cm.speed, 10) || 30;
    if (typeof rulesEffectiveSpeed === "function") spd = rulesEffectiveSpeed(c, spd).speed;
    var hpMax = (typeof rulesEffectiveHpMax === "function" ? rulesEffectiveHpMax(c) : cm.hpMax) || cm.hpMax || 1;
    var hpCur = cm.hpCurrent || 0;
    var acOpen = acOpenFor === currentId;
    h.push("<div class='s2-trio'><button type='button' class='s2-ac' onclick='sheet2AcToggle(this)' aria-expanded='" + acOpen + "' title='Из\u00a0чего складывается КД'><small>КД" + (cm.armorId === "custom" ? " · свой" : "") + "</small><b" + (acOpen ? " class='is-open'" : "") + ">" + rulesAC(c).ac + "<span class='disc-diamond' aria-hidden='true'></span></b></button><div><small>Инициатива</small><b>" + fm(getInitiativeMod(c, lvl)) + "</b></div><div><small>Скорость</small><b>" + spd + "<small> фт.</small></b></div></div>");
    if (acOpen) h.push("<div class='s2-acx" + (acFresh ? " s2-fresh" : "") + "'>" + acHtml(c) + "</div>");
    if (c.concentration) h.push("<div class='s2-acts'><span class='s2-kv'>Концентрация: <b>" + esc(c.concentration) + "</b></span><button type='button' class='s2-link' onclick='endConcentration()'>Снять</button></div>");
    h.push("<div class='s2-hp'><span>Хиты" + (cm.hpTemp ? " <small style='color:var(--info)'>+" + cm.hpTemp + " врем.</small>" : "") + "</span><span class='s2-big'>" + hpCur + "<small> / " + hpMax + "</small></span></div>");
    if (rail) {
      var share = hpCur / hpMax, tmp = cm.hpTemp || 0, whole = Math.max(hpMax, hpCur + tmp);
      h.push("<div class='s2-hpbar" + (share <= 0.25 ? " low" : share <= 0.5 ? " mid" : "") + "'><i style='width:" + Math.max(0, 100 * hpCur / whole) + "%'></i>" + (tmp ? "<i class='tmp' style='width:" + 100 * tmp / whole + "%'></i>" : "") + "</div>");
    } else h.push("<div class='s2-hpbar'><i style='width:" + Math.max(0, Math.min(100, Math.round(100 * hpCur / hpMax))) + "%'></i></div>");
    if (hpCur <= 0) {
      var ds = c.deathSaves || { successes: [], failures: [] };
      var pips = function (arr, type) {
        var o = "";
        for (var i = 0; i < 3; i++) o += "<button type='button' class='s2-pip" + (arr[i] ? " on" : "") + "' onclick=\"toggleDeathSave('" + type + "'," + i + ")\">" + (arr[i] ? "◆" : "◇") + "</button>";
        return o;
      };
      h.push("<div class='s2-ds'><span><i>Успехи</i> " + pips(ds.successes || [], "success") + "</span><span><i>Провалы</i> " + pips(ds.failures || [], "failure") + "</span></div>");
      h.push("<div class='s2-kv'>Натуральная\u00a01 на\u00a0кости\u00a0— два провала, 20\u00a0— подъём с\u00a01\u00a0хитом.</div>");
      h.push("<div class='s2-acts'>" + (rulesIsDead(c) ? "<span class='s2-state s2-dead'>Персонаж погиб</span>" : rulesIsStable(c) ? "<span class='s2-state'>Стабилизирован</span>"
        : "<button type='button' class='s2-btn' onclick='rollDeathSave()'>Спасбросок от\u00a0смерти</button>") + "</div>");
    }
    if (rail) h.push("<div class='s2-dmg'><div class='s2-hpctl'><button type='button' class='s2-btn' onclick='sheet2HP(this,-1)'>Урон</button><input type='number' min='0' inputmode='numeric' placeholder='0' title='Enter — урон' aria-label='Сколько хитов: Enter — урон' onkeydown=\"if(event.key==='Enter')sheet2HP(this,-1)\"><button type='button' class='s2-btn' onclick='sheet2HP(this,1)'>Лечение</button></div>");
    else h.push("<div class='s2-dmg'><div class='s2-hpctl'><input type='number' min='0' inputmode='numeric' placeholder='урон (Enter) / лечение' title='Enter — урон; лечение — кнопкой «+»' aria-label='Сколько хитов: Enter — урон, лечение — кнопкой плюс' onkeydown=\"if(event.key==='Enter')sheet2HP(this,-1)\">" +
      "<button type='button' class='s2-btn s2-glow' onclick='sheet2HP(this,-1)' title='Урон' aria-label='Урон'>−</button><button type='button' class='s2-btn s2-glow' onclick='sheet2HP(this,1)' title='Лечение' aria-label='Лечение'>+</button></div>");
    h.push("<div class='s2-res'><span>Тип урона</span><select aria-label='Тип урона'><option value=''>без\u00a0типа</option>" +
      DAMAGE_TYPES.map(function (t) { return "<option>" + t + "</option>"; }).join("") + "</select></div>" +
      (hpCur <= 0 && !rulesIsDead(c) ? "<label class='s2-res'><span>Крит: два провала</span><input type='checkbox'></label>" : "") + "</div>");
    h.push("<div class='s2-res'><span>Временные хиты</span><input class='s2-num' type='number' min='0' inputmode='numeric' value='" + (cm.hpTemp || 0) + "' onfocus='this.select()' onchange='sheet2Temp(this.value)' aria-label='Временные хиты'></div>");
    return h.join("");
  }

  function restBlock(c) {
    var lvl = c.level || 1;
    var hdLeft = Math.max(0, lvl - ((c.combat && c.combat.hpDiceSpent) || 0));
    return "<h3>Отдых</h3><div class='s2-acts s2-rest'><button type='button' class='s2-btn' onclick='openRestModal();showShortRestInfo()'>Короткий</button><button type='button' class='s2-btn' onclick='openRestModal();showLongRestInfo()'>Продолжительный</button></div>" +
      "<div class='s2-acts s2-rest'><button type='button' class='s2-btn' onclick='rollHitDieQuick()'" + (hdLeft ? "" : " disabled") + ">Кость хитов</button><span class='s2-kv'>осталось " + hdLeft + " из " + lvl + " (" + esc(rulesHitDiceLabel(c)) + ")</span></div>";
  }

  function dmgBase(wd, m) {
    return /^\d+$/.test(wd) ? String(Math.max(0, parseInt(wd, 10) + (m.damageMod || 0))) : esc(wd || "—") + (m.damageMod ? fm(m.damageMod) : "");
  }
  // Атака строкой: название с бонусом — бросок атаки (режим — всплывашкой у строки), урон — бросок урона
  // t — строка на экране хода: { kind: свеча, off: вся группа закрыта, why: причина у этой строки }
  // БОЙ-2а: остаток боеприпасов под названием оружия; их нет в Сумке — строки нет
  function ammoNote(c, w) {
    var it = rulesAmmoItem(c, w), n = it ? rulesAmmoLeft(it) : 0;
    return it ? "<small class='s2-ammo" + (n ? "" : " is-out") + "'>" + esc(ammoName(it)) + ": " + (n || "кончились") + "</small>" : "";
  }
  function ammoName(it) {
    var s = String(it.name).replace(/\s*\(\d{1,3}(?:\s*шт\.?)?\)\s*$/, "");
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function ammoHtml(c, w, wi) {
    if (!rulesUsesAmmo(w)) return "";
    var list = rulesAmmoItems(c, w), cur = rulesAmmoItem(c, w), last = _ammoLast;
    if (!list.length) return "<h4>Боеприпасы</h4><div class='s2-kv'>В\u00a0Сумке их нет, расход не\u00a0считается. <button type='button' class='s2-link' onclick=\"switchTab('inventory',null)\">Открыть Сумку</button></div>";
    return "<h4>Боеприпасы</h4><div class='s2-res'><span>Из\u00a0Сумки</span><select aria-label='Боеприпасы: " + esc(w.name) + "' onchange='setWeaponAmmo(" + wi + ",this.value)'>" +
      (cur || w.ammo === "none" ? "" : "<option value='' selected>не\u00a0выбраны</option>") +
      list.map(function (it, i) { return "<option value='" + i + "'" + (it === cur ? " selected" : "") + ">" + esc(ammoName(it)) + ", " + rulesAmmoLeft(it) + "</option>"; }).join("") +
      "<option value='none'" + (w.ammo === "none" ? " selected" : "") + ">не\u00a0считать</option></select></div>" +
      (last && last.charId === c.id && last.weapon === w ? "<button type='button' class='s2-link' onclick='ammoReturn()'>Вернуть последний выстрел</button>" : "");
  }
  function atkRow(c, w, wi, lvl, t) {
    // вторая рука: без модификатора характеристики, если нет стиля; урон бросается сразу после атаки
    var off2 = !!t && t.kind === "bonus" && !w.unarmed, m = rulesWeaponMods(c, w, lvl, off2);
    var wd = off2 ? w.damage : rulesWeaponDamage(c, w);
    if (off2) m = Object.assign({}, m, { damageMod: rulesOffhandDamageMod(m.statMod, rulesOffhandStyle(c, w)) + m.magic + m.effectDamage });
    var ts = t && turnState(c), pd = ts && ts.eco.pend, same = !!pd && pd.i === wi && !pd.off === !off2;
    // чем оплачен удар, чей урон покажет строка: сделанный без урона, иначе следующий
    var sd = rulesStrikeDamage(!t || off2 ? "" : same && !pd.d ? pd.by : t.kind === "free" ? (ts && ts.eco.free || {}).feat : t.kind, wd, w.type, m), type = sd.type || "";
    wd = sd.damage;
    var dm = Object.assign({}, m, { damageMod: sd.mod }), dmg = dmgBase(wd, dm);
    if (/^(дробящ|колющ|рубящ)ий$/i.test(type)) dmg += " " + type.toLowerCase().replace(/ий$/, "его");
    var xd = _weaponExtraDice(c, w).dice;
    if (xd) dmg = (dmgBase(wd, dm) + "+" + xd).replace(/^0\+/, ""); // тип урона у костей прибавок свой — в строке его нет
    var open = atkOpen === currentId + "|" + wi;
    var smite = wi >= 0 && typeof _canDivineSmite === "function" && _canDivineSmite(c, w)
      ? "<button type='button' class='s2-link' onclick='openDivineSmite(" + wi + ")' title='Божественная кара'>Кара</button>" : "";
    var dead = t && (t.off || t.why);
    // удар сделан и кончился: урон и Кара к нему ещё живы, повторно — нет
    var noDmg = dead && !(same && !pd.d && pd.out !== "miss") ? " disabled" : "", noSmite = dead && !(same && !pd.s && pd.out !== "miss") ? " disabled" : "";
    return "<div class='s2-atk" + (dead ? " is-off" : "") + "'><button type='button' class='s2-atk-n'" + (t ? " data-k='w:" + wi + "'" : "") + (dead ? " disabled" : "") + " data-t='Атака: " + esc(w.name) + "' data-v='" + fm(m.attack) + "' data-b='урон " + dmg + "' onclick=\"" + (t ? "sheet2Strike(this," + wi + ",'" + t.kind + "')" : "sheet2Roll(this,'rollWeaponAttack'," + wi + ")") + "\" title='Бросок атаки'>" + esc(w.name) + " <b>" + fm(m.attack) + "</b>" + (t && t.why ? "<small class='tr-why'>" + esc(t.why) + "</small>" : t && t.note ? "<small>" + esc(t.note) + "</small>" : "") + ammoNote(c, w) + "</button>" +
      smite.replace(" onclick=", noSmite + " onclick=") + "<button type='button' class='s2-atk-d'" + noDmg + " onclick='" + (off2 ? "rollTWFDamage" : "rollWeaponDamage") + "(" + wi + ")' title='Бросок урона'>" + dmg + "</button>" + (off2 ? "" :
      "<button type='button' class='s2-atk-x" + (open ? " is-open" : "") + "' data-wi='" + wi + "' onclick='sheet2AtkToggle(" + wi + ")' aria-expanded='" + open + "' aria-label='Разбор атаки: " + esc(w.name) + "' title='Из\u00a0чего складывается атака'><span class='disc-diamond' aria-hidden='true'></span></button>") + "</div>" +
      (open && !off2 ? "<div class='s2-atkx" + (atkFresh ? " s2-fresh" : "") + "'>" + atkHtml(c, w, wi, lvl, m) + "</div>" : "");
  }

  // БОЙ-2: разбор атаки — из чего сложились попадание и урон, прибавки с отметками, помехи
  var atkOpen = "", atkFresh = false, atkNew = ""; // «персонаж|номер оружия»; atkNew — только что включённая прибавка
  function atkHtml(c, w, wi, lvl, m) {
    var h = [], wd = rulesWeaponDamage(c, w), xs = rulesWeaponExtras(c, w);
    var twice = rulesArcheryApplies(c, w) && m.attackParts.find(function (p) { return p.item && /стрельба/i.test(p.name); });
    // отметки первыми: ради них разбор и открывают
    var group = function (g, title) {
      var rows = xs.filter(function (x) { return x.group === g; });
      if (rows.length) h.push("<h4>" + title + "</h4>" + rows.map(function (x) { return extraRow(c, w, wi, m, x); }).join(""));
    };
    group("add", "Прибавки");
    group("turn", "Раз в\u00a0ход");
    if (xs.length) h.push("<h4>Расчёт</h4>");
    // слагаемое своей строкой, под чертой — итог, как в расчёте КД
    var part = function (n, v, id) { return "<div class='s2-res s2-part" + (id && id === atkNew ? " s2-fresh" : "") + "'><span>" + n + "</span><b>" + v + "</b></div>"; };
    var mod = function (p) { return part(esc(stripLeadingEmoji(p.name)) + (p.item ? " <small>из\u00a0Сумки</small>" : twice && p.name === "Стрельба" ? " <small>ваш стиль</small>" : ""), fm(p.value), String(p.id || "").replace("extra:", "")); };
    var total = function (n, v) { return "<div class='s2-res s2-total'><span>" + n + "</span><b>" + v + "</b></div>"; };
    h.push(m.attackParts.map(mod).join("") + (w.proficient ? "" : part("Без\u00a0владения", "+0")) + total("Попадание", "к20" + (m.attack ? fm(m.attack) : "")));
    if (twice) h.push("<div class='s2-kv s2-atk-warn'>«" + esc(stripLeadingEmoji(twice.name)) + "» из\u00a0Сумки повторяет ваш боевой стиль: бонус посчитан дважды. <button type='button' class='s2-link' onclick=\"switchTab('inventory',null)\">Открыть Сумку</button></div>");
    var gw = rulesGreatWeaponMode(c, w), dice = xs.filter(function (x) { return x.on && x.dice; });
    h.push("<div class='s2-atk-gap'></div>" + part(w.unarmed ? "Удар" : "Оружие", esc(wd || "—")) +
      (m.statMod ? mod({ name: RULES_STAT_SHORT[m.statKey] || m.statKey, value: m.statMod }) : "") + (m.magic ? mod({ name: "Магическое оружие", value: m.magic }) : "") +
      m.effectParts.filter(function (p) { return !dice.some(function (x) { return x.own && p.id === "extra:" + x.id; }); }).map(mod).join("") + dice.map(function (x) { return part(esc(x.name), "+" + x.dice + (x.own && x.damage ? fm(x.damage) : ""), x.id); }).join("") +
      total("Урон", (dmgBase(wd, m) + dice.map(function (x) { return "+" + x.dice; }).join("")).replace(/^0\+/, "")));
    if (gw) h.push("<div class='s2-kv'>1\u00a0и\u00a02 на\u00a0костях оружия " + (gw === "min3" ? "считаются за\u00a03" : "перебрасываются один раз") + ".</div>");
    var n = rulesAttacksPerAction(c), pact = w.unarmed ? 0 : rulesPactWeaponAttacks(c), slow = Math.max(n, pact) > 1 && rulesWeaponLoading(c, w);
    var sub = slow ? "перезарядка" : pact > n ? "оружием договора\u00a0— " + pact : atkNext(c, n);
    h.push("<div class='s2-atk-gap s2-atk-gap2'></div><div class='s2-res'><span>Атак за\u00a0действие" + (sub ? " <small>" + sub + "</small>" : "") + "</span><b>" + (slow ? 1 : n) + "</b></div>");
    h.push(ammoHtml(c, w, wi));
    var bad = atkHints(c, w);
    if (bad.length) h.push("<h4>Что мешает</h4>" + bad.map(function (t) { return "<div class='s2-kv'>" + esc(t) + "</div>"; }).join(""));
    return h.join("");
  }
  // «2 с 5 ур.» — ближайшее увеличение числа атак, только у одного класса
  function atkNext(c, n) {
    if (isMulticlass(c)) return "";
    for (var l = (c.level || 1) + 1; l <= 20; l++) {
      var k = rulesAttacksPerAction(Object.assign({}, c, { level: l, classes: [{ class: c.class, level: l, subclass: c.subclass || "" }] }));
      if (k > n) return ["", "", "две", "три", "четыре"][k] + " с\u00a0" + l + "\u00a0уровня";
    }
    return "";
  }
  // БОЙ-5: своя прибавка — кости и число вместе, остаток использований
  function ownGain(x) {
    var dmg = (x.dice ? "+" + x.dice : "") + (x.damage ? fm(x.damage) : "");
    return [x.attack ? fm(x.attack) + " к\u00a0атаке" : "", dmg ? dmg + (x.dice && !x.attack ? "" : " к\u00a0урону") : ""].filter(Boolean).join(", ");
  }
  function ownRes(c, a) { return a.max ? resDefs(c).find(function (d) { return d.id === "own_" + a.id; }) : null; }
  function ownLeft(c, a) {
    var r = ownRes(c, a);
    return r ? "осталось " + resParts(c, r, a.max).left + " из\u00a0" + a.max + ", " + crRestoreLabel(r).replace(" ", "\u00a0") : "";
  }
  function ownCond(x) {
    var t = String(x.note || "").trim();
    return t ? t.charAt(0).toUpperCase() + t.slice(1) + (/[.!?…]$/.test(t) ? "" : ".") : "";
  }
  function ownEmpty(r) { return "Кончилось, " + (r.restoreOn === "none" ? "отметки вернёте сами." : "вернёт " + crRestoreLabel(r).replace(/\.$/, "") + "."); }
  function extraRow(c, w, wi, m, x) {
    if (x.own) return "<label class='s2-res s2-own" + (x.empty ? " is-off" : "") + "'><input type='checkbox' data-x='" + esc(x.id) + "'" + (x.on ? " checked" : "") + (x.empty ? " disabled" : "") +
      " onchange=\"sheet2Extra('" + esc(x.id) + "'," + wi + ",this)\"><span>" + esc(x.name) + "</span><b" + (x.on ? " class='on'" : "") + ">" + ownGain(x) + "</b></label>" +
      [ownCond(x), x.empty ? ownEmpty(ownRes(c, x.own)) : ownLeft(c, x.own)].filter(Boolean).map(function (t) { return "<div class='s2-kv s2-atk-note'>" + esc(t) + "</div>"; }).join("");
    var both = x.attack && x.damage;
    var gain = both ? fm(x.attack) + " / " + fm(x.damage) : [x.dice ? "+" + x.dice : "", x.attack ? fm(x.attack) + " к\u00a0атаке" : "", x.damage ? fm(x.damage) + " к\u00a0урону" : ""].filter(Boolean).join(", ");
    var note = (both ? fm(x.attack) + " к\u00a0атаке, " + fm(x.damage) + " к\u00a0урону. " : "") + x.note + (x.spell ? extraLeft(c, x) : "");
    if (x.id === "sneak-attack" && !x.on && c.resources && c.resources.sneak_attack > 0) note = "В\u00a0этот ход уже нанесена. " + note;
    if (x.second) return "<div class='s2-res s2-atk-2nd'><span>" + esc(x.name) + "</span><button type='button' class='s2-link' data-t='" + esc(w.name) + " · вторая цель' data-v='" + fm(m.attack) + "' data-b='" + esc(x.name) + "' onclick=\"sheet2Strike(this," + wi + ",'" + x.id + "')\">Атаковать</button></div><div class='s2-kv s2-atk-note'>" + esc(note) + "</div>";
    return "<label class='s2-res'><input type='checkbox' data-x='" + x.id + "'" + (x.on ? " checked" : "") + (x.spell ? " title='Отметка ячейку не\u00a0тратит'" : "") +
      " onchange=\"sheet2Extra('" + x.id + "'," + wi + ",this)\"><span>" + esc(x.name) + "</span><b" + (x.on ? " class='on'" : "") + ">" + gain + "</b></label><div class='s2-kv s2-atk-note'>" + esc(note) + "</div>";
  }
  // Сколько осталось и когда вернётся: ячейки, магия договора, бесплатные Метки 2024
  function extraLeft(c, x) {
    var sp = c.spells || {}, sl = sp.slots || {}, su = sp.slotsUsed || {}, out = [], pact = sp.pactSlots || 0;
    if (x.id === "hunters_mark" && c.edition === "2024") {
      var defs = getCharResourceDefs(c), res = defs && defs.resources.find(function (r) { return r.id === "favored_enemy"; }), max = res ? getResourceMax(res, c) : 0;
      if (max > 0) out.push("Без\u00a0ячейки: " + Math.max(0, max - ((c.resources && c.resources.favored_enemy) || 0)) + " из\u00a0" + max + ", до\u00a0продолжительного отдыха.");
    }
    var lv = Object.keys(sl).filter(function (k) { return sl[k] > 0; }), all = 0, free = 0;
    lv.forEach(function (k) { all += sl[k]; free += Math.max(0, sl[k] - (su[k] || 0)); });
    if (all) out.push("Ячейки" + (lv.length === 1 ? " " + lv[0] + "\u00a0круга" : "") + ": " + free + " из\u00a0" + all + ", до\u00a0продолжительного отдыха.");
    if (pact) out.push("Ячейки договора: " + Math.max(0, pact - (sp.pactUsed || 0)) + " из\u00a0" + pact + ", до\u00a0короткого отдыха.");
    return out.length ? " " + out.join(" ") : "";
  }
  function atkHints(c, w) {
    var out = [], ranged = rulesWeaponIsRanged(w), is24 = c.edition === "2024", low = String(w.notes || "").toLowerCase();
    var feat = function (id) { return rulesHasFeat(c, id); }, trueRanged = ranged && !(w.thrownMode && rulesWeaponIsThrowable(w));
    var far = trueRanged && feat(is24 ? "f24-sharpshooter" : "sharpshooter");
    if (ranged) {
      if (!(is24 ? far || (feat("f24-crossbow_expert") && /арбалет/i.test(w.name || "")) : feat("crossbow_expert"))) out.push("Дееспособный враг в\u00a05\u00a0фт от\u00a0вас\u00a0— помеха.");
      var r = String(w.range || "").match(/(\d+)\s*\/\s*(\d+)/);
      if (r) out.push((far ? "До\u00a0" + r[2] + "\u00a0фт без\u00a0помехи, дальше стрелять нельзя." : "Дальше " + r[1] + "\u00a0фт\u00a0— помеха, дальше " + r[2] + "\u00a0фт атаковать нельзя."));
    }
    if (/тяж[её]л/.test(low)) {
      if (is24 && rulesStat(c, ranged ? "dex" : "str") < 13) out.push("Тяжёлое оружие: " + (ranged ? "ЛОВ" : "СИЛ") + " ниже 13\u00a0— помеха.");
      if (!is24 && /полурослик|гном|кобольд|(^|[^б])гоблин/i.test(c.race || "")) out.push("Тяжёлое оружие у\u00a0Маленького существа\u00a0— помеха.");
    }
    var now = rollHintText(rulesConditionRollMods(c, "attack", null, { ranged: ranged, stat: rulesWeaponMods(c, w, c.level || 1).statKey }));
    if (now) out.push("Сейчас. " + now + ".");
    return out;
  }
  // перерисовок после нажатия две (своя и отложенная) — мягкое появление держится до второй
  function atkSettle() { setTimeout(function () { atkFresh = false; atkNew = ""; }, 60); }
  window.sheet2AtkToggle = function (wi) {
    var key = currentId + "|" + wi;
    atkOpen = atkOpen === key ? "" : key;
    atkFresh = true;
    render();
    atkSettle();
  };
  window.sheet2Extra = function (id, wi, el) {
    var c = getCurrentChar(), on = el.checked;
    if (!c) return;
    if (on) atkNew = id;
    var down = on && rulesMarkDown(c, id);
    if (down) { delete down.down; saveToLocal(); render(); atkSettle(); return; } // метку перенесли на столе
    if (RULES_SPELL_EXTRAS.some(function (s) { return s[0] === id; })) {
      // концентрация одна: новая отметка снимает прежнюю (Благоволение 2024 — без концентрации)
      var conc = function (x) { return x !== "divine_favor" || c.edition !== "2024"; };
      if (on && conc(id)) RULES_SPELL_EXTRAS.forEach(function (s) {
        if (s[0] !== id && conc(s[0]) && (c.effects || []).indexOf(s[0]) !== -1) toggleEffect(s[0]);
      });
      toggleEffect(id);
    } else {
      if (!c.attackExtras) c.attackExtras = {};
      if (on) c.attackExtras[id] = true; else delete c.attackExtras[id];
      if (id === "sneak-attack" && on && c.resources) c.resources.sneak_attack = 0; // отметили снова — новый ход
      saveToLocal();
      renderWeapons();
      renderClassResources();
    }
    render();
    atkSettle();
  };

  function weaponsBlock(c) {
    var lvl = c.level || 1, h = [];
    var abs = abilities(c), shown = {}, st = turnState(c);
    if (st) { // БОЙ-7: в бою вместо списков — «Мой ход», все запасы строкой ниже
      var perTurn = {};
      resDefs(c).forEach(function (r) { if (r.restoreOn === "turn") perTurn[r.id] = 1; }); // эти строки уже есть в «Раз в ход»
      var all = classResources(c, perTurn, true);
      if (leadOn(c)) return leadBlock(c, st, abs) + abilitiesBlock(c, abs, ["event", "rest", "always"]);
      return turnBlock(c, st, abs) + (all ? "<h3>Запасы</h3>" + all : "") + abilitiesBlock(c, abs, ["event", "rest", "always"]);
    }
    if (typeof BATTLE_DATA !== "undefined" && !BATTLE_DATA.active) h.push(battleStart());
    abs.forEach(function (a) { if (a.res) shown[a.res.id] = 1; if (a.cls) shown["n:" + a.cls.name] = 1; });
    var resRows = classResources(c, shown);
    if (resRows) h.push("<h3>Ресурсы класса</h3>" + resRows);
    h.push("<h3>Оружие</h3>");
    (c.weapons || []).forEach(function (w, wi) { if (w && w.name) h.push(atkRow(c, w, wi, lvl)); });
    if (typeof _unarmedStrike === "function") h.push(atkRow(c, _unarmedStrike(c), UNARMED_WEAPON_INDEX, lvl));
    h.push(weaponActs(c));
    h.push(abilitiesBlock(c, abs));
    return h.join("");
  }

  function turnLink() { return "<div class='s2-acts s2-turn'><button type='button' class='s2-link' onclick=\"openDmRef('acts')\">Что можно в\u00a0свой ход</button></div>"; }
  function diceBlock() {
    var h = ["<h3>Кубы</h3><div class='s2-dice'>"];
    DICE.forEach(function (d) { var n = pool[d] || 0; h.push("<button type='button' class='s2-die" + (n ? " on" : "") + "' onclick='sheet2Die(" + d + ")' aria-pressed='" + (n ? "true" : "false") + "'>" + (n > 1 ? n : "") + "к" + d + "</button>"); });
    var poolF = poolFormula();
    h.push("</div><div class='s2-acts'><button type='button' class='s2-btn s2-glow' onclick='sheet2DiceRoll()'>Бросить " + esc(poolF || "к20") + "</button>" + (poolF ? "<button type='button' class='s2-link' onclick='sheet2DiceClear()'>Сбросить</button>" : "<span class='s2-kv'>нажатия складываются</span>") + "<button type='button' class='s2-link' onclick='openDiceSettings()'>Настройки кубов</button></div>");
    h.push(rollsHtml());
    return h.join("");
  }

  // Ячейки: ромб ◆ — свободна (нажать — потратить), ◇ — потрачена (нажать — вернуть); в заголовке — свободно из всех
  function slotsBlock(c) {
    var sl = (c.spells && c.spells.slots) || {}, su = (c.spells && c.spells.slotsUsed) || {};
    var all = 0, free = 0;
    var rows = Object.keys(sl).filter(function (k) { return sl[k] > 0; }).map(function (k) {
      var left = Math.max(0, sl[k] - (su[k] || 0));
      all += sl[k]; free += left;
      var p = "";
      for (var i = 0; i < sl[k]; i++) {
        var on = i < left;
        p += "<button type='button' class='s2-pip" + (on ? " on" : "") + "' onclick='sheet2Slot(" + k + "," + (on ? 1 : -1) + ")' title='" + (on ? "Потратить" : "Вернуть") + "'>" + (on ? "◆" : "◇") + "</button>";
      }
      return "<div class='s2-res'><span>" + k + " круг <small class='s2-kv'>" + left + "/" + sl[k] + "</small></span><span class='s2-pips'>" + p + "</span></div>";
    });
    return rows.length ? "<h3>Ячейки <small class='s2-kv'>" + free + "/" + all + "</small></h3>" + rows.join("") : "";
  }

  // то же в правой панели: круги в две колонки, номер круга — цифрой
  function railSlots(c) {
    var html = slotsBlock(c);
    return html && html.replace("<h3>Ячейки <small", "<h3><span>Ячейки</span><small").replace("</h3>", "</h3><div class='rl-slots'>")
      .replace(/<span>(\d) круг <small class='s2-kv'>(\d+\/\d+)<\/small><\/span>/g, "<span title='$1 круг: $2'>$1</span>") + "</div>";
  }

  function condBlock(c) {
    var conds = (c.conditions || []).length + (c.effects || []).length;
    return "<h3>Состояния</h3><div class='s2-acts'><span class='s2-kv'>" + (conds ? "активно: " + conds : "нет") + "</span><button type='button' class='s2-link' onclick='toggleConditionsPopup()'>Изменить</button></div>";
  }

  // «Бой»: на телефоне — всё; на ПК при открытой панели хиты, кубы, ячейки и состояния — в ней (.rd-b-rail)
  function buildBattle(c) {
    var hp = "<div class='rd-b-rail'>" + hpBlock(c) + "</div>", lead = turnState(c) && leadOn(c); // ХОД-8: ход первым, хиты под ним
    return (lead ? "" : hp) + weaponsBlock(c) + (lead ? hp : "") +
      "<div class='rd-b-rail'>" + diceBlock() + slotsBlock(c) + condBlock(c) + "</div>";
  }
  var railOpen = false; // ХОД-9: в бою кубы свёрнуты — главная кнопка на экране хода
  window.sheet2RailDice = function () { railOpen = !railOpen; render(); };
  function buildRail(c) {
    var fight = turnState(c) && leadOn(c), dice = "<section class='rl-dice" + (fight ? " is-fight" : "") + "'>" + railDice(c) + "</section>";
    if (fight && !railOpen) dice = "<section class='rl-fold'><button type='button' class='s2-link' data-k='rail-dice' aria-expanded='false' onclick='sheet2RailDice()'>Кубы</button></section>";
    return "<section>" + hpBlock(c, true) + "</section>" + (fight ? "" : dice) +
      [railSlots(c), railConds(), fight ? "" : railRest(c)].map(function (x) { return x ? "<section>" + x + "</section>" : ""; }).join("") + (fight ? dice : "");
  }

  // ── Правая панель ПК: кости картинками, формула полем, «Мои броски»
  var RAIL_DICE = [4, 6, 8, 10, 12, 20, 100, 2]; // первые семь — порядок ленты assets/dice; у к2 своя картинка — монета
  var railF = "", railMode = "normal", railErr = "", railDone = false; // railDone — формула брошена, следующая кость начнёт новую
  function railParse() { return parseDiceFormula((railF.trim() || "к20").replace(/−/g, "-")); }
  function railD20(p) { return p.ok && p.groups.length === 1 && p.groups[0].sides === 20 && p.groups[0].count === 1 && p.groups[0].sign > 0; }
  function railDice(c) {
    var set = _diceImgSet(_getDiceTheme());
    var h = ["<h3><span>Кубы</span><button type='button' class='s2-link' onclick='openDiceSettings()' title='Материал и\u00a0звук кубов'>Вид</button>" + (turnState(c) && leadOn(c) ? "<button type='button' class='s2-link' data-k='rail-dice' aria-expanded='true' onclick='sheet2RailDice()'>Свернуть</button>" : "") + "</h3><div class='s2-dice'>"];
    RAIL_DICE.forEach(function (d, i) {
      h.push("<button type='button' class='rl-die' data-d='" + d + "' onclick='sheet2RailDie(" + d + ")' aria-label='Добавить к" + d + "'>" +
        ("<span class='dice-img' data-dice-set='" + (d === 2 ? "coin" : set) + "' style='--i:" + i + "' aria-hidden='true'></span>") +
        "<span class='rl-n'>к" + d + "</span><b class='rl-cnt' hidden></b></button>");
    });
    h.push("</div><div class='rl-f'><input id='rl-formula' type='text' autocomplete='off' spellcheck='false' maxlength='60' placeholder='Формула: 2к6+3' aria-label='Формула броска' aria-describedby='rl-err' value='" + esc(railF) + "' oninput='sheet2RailInput(this.value)' onkeydown=\"if(event.key==='Enter'){event.preventDefault();sheet2RailRoll()}\">" +
      "<button type='button' class='rl-x' onclick='sheet2RailClear()' aria-label='Очистить формулу' title='Очистить'>✕</button></div><div class='rl-under'><div class='rl-err' id='rl-err' role='alert'></div>");
    h.push("<div class='rl-seg' role='group' aria-label='Режим броска к20'>" + [["dis", "Помеха"], ["adv", "Преимущество"]].map(function (m) {
      return "<button type='button' data-mode='" + m[0] + "' onclick=\"sheet2RailMode('" + m[0] + "')\"" + ">" + m[1] + "</button>";
    }).join("") + "</div></div>");
    h.push("<button type='button' class='s2-btn s2-glow rl-go' onclick='sheet2RailRoll()'></button>");
    h.push(railRolls());
    var mine = Array.isArray(c.savedRolls) ? c.savedRolls : [];
    h.push("<div class='rl-mine'>" + mine.slice(0, 5).map(function (r, i) {
      return "<button type='button' class='rl-row' onclick='savedRollRoll(" + i + ")' title='Бросить'><span>" + esc(r.name) + "</span>" + (r.name === _savedRollLabel(r.formula) ? "" : "<small>" + esc(_savedRollLabel(r.formula)) + "</small>") + "</button>";
    }).join("") + (mine.length > 5 ? "<div class='s2-kv'>ещё " + (mine.length - 5) + " — на\u00a0вкладке «Бой»</div>" : "") +
      "<button type='button' class='s2-link rl-save' onclick='sheet2RailSave()'>Сохранить формулу</button></div>");
    return h.join("");
  }
  // последний бросок крупно, два прежних — строками, остальные — по «Ещё броски»; нажатие возвращает формулу в поле
  var railAll = false;
  function railRolls() {
    var hist = typeof diceHistory !== "undefined" && Array.isArray(diceHistory) ? diceHistory : [];
    return hist.length ? "<div class='s2-rolls'>" + hist.slice(0, railAll ? 10 : 3).map(function (r, i) {
      var v = rollView(r), f = parseDiceFormula(String(v.lbl).replace(/−/g, "-").replace(/^d/, "к")).ok;
      var body = "<span>" + esc(v.lbl) + v.tag + "</span><b>" + esc(r.result) + "</b>";
      return f ? "<button type='button' class='s2-roll" + v.cls + "' data-f='" + esc(String(v.lbl).replace(/^d/, "к")) + "' data-m='" + (v.tag ? r.mode : "normal") + "' onclick='sheet2RailAgain(this)' title='Вернуть формулу в\u00a0поле'>" + body + "</button>" : "<div class='s2-roll" + v.cls + "'>" + body + "</div>";
    }).join("") + (hist.length > 3 ? "<div class='rl-links'><button type='button' class='s2-link rl-more' aria-expanded='" + railAll + "' onclick='sheet2RailMore()'>" + (railAll ? "Свернуть" : "Ещё броски") + "</button>" +
      (railAll ? "<button type='button' class='s2-link' onclick='clearDiceHistory()'>Очистить</button>" : "") + "</div>" : "") + "</div>" : "";
  }
  window.sheet2RailMore = function () {
    railAll = !railAll;
    document.querySelector("#rd-rail .s2-rolls").outerHTML = railRolls();
    document.querySelector("#rd-rail .rl-more").focus({ preventScroll: true });
  };
  // подписи и подсветка по формуле: поле ввода при этом не пересоздаётся
  function railSync() {
    var box = document.querySelector("#rd-rail .rl-dice");
    if (!box) return;
    var p = railParse(), n = {}, empty = !railF.trim();
    if (p.ok && !empty) p.groups.forEach(function (g) { if (g.sign > 0) n[g.sides] = (n[g.sides] || 0) + g.count; });
    box.querySelectorAll(".rl-die").forEach(function (b) {
      var k = n[b.getAttribute("data-d")] || 0, cnt = b.querySelector(".rl-cnt");
      b.classList.toggle("on", k > 0);
      cnt.hidden = k < 2;
      cnt.textContent = "×" + k;
    });
    box.querySelector(".rl-x").hidden = empty;
    box.querySelector(".rl-seg").hidden = !!railErr;
    box.querySelectorAll(".rl-seg button").forEach(function (b) {
      b.disabled = !railD20(p);
      b.title = b.disabled ? "Только для\u00a0броска одной к20" : "";
      b.setAttribute("aria-pressed", !b.disabled && b.getAttribute("data-mode") === railMode);
    });
    var canon = p.ok ? _formulaCanon(p.groups, p.mod) : "";
    box.querySelector(".rl-go").textContent = "Бросить" + (canon && canon.length <= 12 ? " " + canon : "");
    box.querySelector(".rl-save").hidden = empty || !p.ok;
    box.querySelector(".rl-err").textContent = railErr;
    document.getElementById("rl-formula").setAttribute("aria-invalid", railErr ? "true" : "false");
  }
  function railSet(f) {
    railF = f; railErr = ""; railDone = false;
    var el = document.getElementById("rl-formula");
    if (el && el.value !== f) el.value = f;
    railSync();
  }
  window.sheet2RailInput = function (v) { railF = v; railErr = ""; railDone = false; railSync(); };
  window.sheet2RailClear = function () { railSet(""); document.getElementById("rl-formula").focus(); };
  window.sheet2RailMode = function (m) { railMode = railMode === m ? "normal" : m; railSync(); };
  window.sheet2RailAgain = function (b) { railMode = b.getAttribute("data-m"); railSet(b.getAttribute("data-f")); };
  window.sheet2RailDie = function (d) {
    var p = railF.trim() && !railDone ? railParse() : { ok: true, groups: [], mod: 0 };
    if (!p.ok) { railSet(railF.trim() + "к" + d); return; } // «3» → «3к6», «2к6+» → «2к6+к8»
    var g = p.groups.filter(function (x) { return x.sides === d && x.sign > 0; })[0];
    if (g) g.count = Math.min(50, g.count + 1);
    else p.groups.push({ count: 1, sides: d, sign: 1 });
    var f = _formulaCanon(p.groups, p.mod);
    if (f.length <= 60) railSet(f);
  };
  window.sheet2RailRoll = function () {
    var p = railParse();
    if (!p.ok) { railErr = p.error; railSync(); document.getElementById("rl-formula").focus(); return; }
    var f = _formulaCanon(p.groups, p.mod), mode = railMode;
    railMode = "normal"; railErr = ""; railDone = true;
    railSync();
    if (railD20(p)) quickRoll({ sides: 20, mod: p.mod, mode: mode, label: f });
    else rollFormula(f.replace(/−/g, "-"), { label: f, openArena: true, noMin: true });
  };
  window.sheet2RailSave = function () {
    var c = getCurrentChar(), p = railParse();
    if (!c || !p.ok) return;
    if (!Array.isArray(c.savedRolls)) c.savedRolls = [];
    if (c.savedRolls.length >= SAVED_ROLLS_MAX) { showToast("Не\u00a0больше " + SAVED_ROLLS_MAX + " бросков", "info"); return; }
    var name = _formulaCanon(p.groups, p.mod);
    c.savedRolls.push({ id: _savedRollNewId(), name: name, formula: name.replace(/−/g, "-") });
    railSet("");
    saveToLocal();
    renderSavedRolls();
    showToast("«" + name + "» сохранена. Имя можно изменить на\u00a0вкладке «Бой»", "success");
  };
  function railConds() {
    var a = getActiveConditionsForRender(), names = a.baseConditions.concat(a.debuffs, a.buffs).map(function (x) { return stripLeadingEmoji(x.name); });
    if (a.exhLevel) names.unshift("Истощение " + a.exhLevel);
    return "<h3><span>Состояния</span>" + (names.length ? "" : "<small class='s2-kv'>нет</small>") + "<button type='button' class='s2-link' onclick='toggleConditionsPopup()'>Изменить</button></h3>" + (names.length ? "<div class='rl-cond'><span>" + names.map(esc).join(", ") + "</span></div>" : "");
  }
  function railRest(c) {
    var lvl = c.level || 1, left = Math.max(0, lvl - ((c.combat && c.combat.hpDiceSpent) || 0)), die = rulesHitDiceLabel(c);
    return "<h3>Отдых</h3><div class='rl-links rl-rest'><button type='button' class='s2-link' onclick='openRestModal();showShortRestInfo()'>Короткий</button><button type='button' class='s2-link' onclick='openRestModal();showLongRestInfo()'>Продолжительный</button></div>" +
      "<div class='rl-cond'><span>Кости хитов <b>" + left + "</b>/" + lvl + "</span><button type='button' class='s2-link' title='" + esc(die) + "' onclick='rollHitDieQuick()'" + (left ? "" : " disabled") + ">Бросить</button></div>";
  }

  // ── РД-11: «Личность» — раса, предыстория и её умение, мировоззрение, книги
  function buildPersona(c) {
    var h = ["<h3>Личность</h3>"];
    h.push("<div class='s2-kv'><b>Раса:</b> " + esc(c.race || "—") + "</div>");
    h.push("<div class='s2-kv'><b>Предыстория:</b> " + esc(c.background || "—") + "</div>");
    var bf = backgroundFeatureHtml(c);
    if (bf) h.push("<div class='s2-bgf'>" + bf + "</div>");
    h.push("<div class='s2-kv'><b>Мировоззрение:</b> " + esc(c.alignment || "—") + "</div>");
    return h.join("");
  }

  // ── РД-11: шапка «Магии» — характеристика, модификатор, СЛ и атака одной строкой
  function buildSpellHead(c) {
    var lvl = c.level || 1;
    if (typeof rulesSpellStats !== "function") return "";
    var ss = rulesSpellStats(c, lvl);
    var stat = (c.spells && c.spells.stat) || ss.stat || "";
    if (!stat) return "";
    var names = { "ИНТ": "Интеллект", "МУД": "Мудрость", "ХАР": "Харизма" };
    var h = ["<div class='s2-line'><span>Характеристика <b>" + esc(names[stat] || stat) + "</b></span><span>Мод. <b>" + fm(ss.mod) + "</b></span><span>СЛ <b>" + ss.dc + "</b></span><span>Атака <b>" + fm(ss.attack) + "</b></span></div>"];
    var by = isMulticlass(c) && typeof rulesSpellStatsByClass === "function" ? rulesSpellStatsByClass(c, lvl) : [];
    if (by.length > 1) h.push("<div class='s2-kv'>" + by.map(function (r) { return esc(r.cls) + " (" + esc(r.stat) + "): СЛ " + r.dc + " · атака " + fm(r.attack); }).join(" · ") + "</div>");
    return h.join("");
  }

  // Умения класса и подкласса до текущего уровня класса (мультикласс — по каждому)
  function classFeatures(c) {
    if (typeof edData !== "function") return [];
    var ed = edData(c), out = [], seen = {};
    var list = typeof _pgClassList === "function" ? _pgClassList(c) : [{ cls: c.class, level: c.level || 1, sub: c.subclass }];
    list.forEach(function (e) {
      var add = function (table, sub) {
        if (!table) return;
        for (var l = 1; l <= (e.level || 1); l++) {
          (table[l] || []).forEach(function (f) {
            if (!f || !f.name || seen[f.name]) return;
            seen[f.name] = 1;
            out.push({ cls: e.cls, sub: sub || "", lvl: l, name: f.name, desc: f.desc || "" });
          });
        }
      };
      add(ed.CLASS_FEATURES && ed.CLASS_FEATURES[e.cls]);
      if (e.sub) add(ed.SUBCLASS_FEATURES && ed.SUBCLASS_FEATURES[e.sub], e.sub);
    });
    return out;
  }
  window.sheet2Feat = function (b) {
    var cls = b.getAttribute("data-c"), name = b.getAttribute("data-n"), c = getCurrentChar();
    var i = c ? abilities(c).findIndex(function (a) { return a.cls && a.cls.cls === cls && a.cls.name === name && abUsable(a); }) : -1;
    if (i >= 0) openAbilitySheet(i);
    else openFeatureInfo(cls, b.getAttribute("data-s") || null, parseInt(b.getAttribute("data-l"), 10), name);
  };
  window.sheet2FeatRow = function (n) {
    var c = getCurrentChar(), i = c ? abilities(c).findIndex(function (a) { return a.feat === n && abUsable(a); }) : -1;
    if (i >= 0) openAbilitySheet(i); else sheet2TakenFeat(n);
  };
  // Описание полученной черты — в том же окне, что и умения класса
  window.sheet2TakenFeat = function (i) {
    var c = getCurrentChar();
    var f = c && c.feats && c.feats[i];
    if (!f) return;
    var d = typeof getFeatDef === "function" ? getFeatDef(c, f.id) : null;
    if (!d || !d.desc) { if (typeof showToast === "function") showToast("Нет описания этой черты", "warn"); return; }
    var src = ["Черта"];
    if (f.origin) src.push("предыстория");
    else if (f.level) src.push(f.level + " ур.");
    if (d.category && typeof FEAT_CATEGORY_LABELS !== "undefined" && FEAT_CATEGORY_LABELS[d.category]) src.push(FEAT_CATEGORY_LABELS[d.category]);
    infoScreen(c, f.name || d.name, src, d.desc);
  };
  // Описание не из таблиц класса (черта, раса, предыстория) — на том же экране
  function infoScreen(c, name, src, desc, own) {
    desc = String(desc || ""); desc = desc.charAt(0).toUpperCase() + desc.slice(1);
    var title = document.getElementById("fi-title-h");
    if (title) title.textContent = name;
    var ed = c.edition === "2024" ? "2024" : "2014";
    var descHtml = esc(desc);
    if (typeof glossarizeHtml === "function") {
      try { descHtml = glossarizeHtml(descHtml, {}, ed); } catch (e) { descHtml = esc(desc); }
    }
    var body = document.getElementById("fi-body");
    if (body) body.innerHTML = "<p class='ai-mine'>" + src.map(esc).join(" <span class='hp-dot'>·</span> ") + "</p>" + (desc ? "<p class='ai-lead" + (own ? " ai-lead--pre" : "") + "'>" + descHtml + "</p>" : "") + (own ? own.fx + own.acts : "") +
      (typeof _fiRuleNotes === "function" ? _fiRuleNotes(desc, ed) : "");
    if (typeof _glossBindOnce === "function") _glossBindOnce();
    if (currentScreenName() !== "featureinfo") showScreen("featureinfo");
  }
  // БОЙ-5: своё умение на том же экране — с правкой и удалением
  window.sheet2OwnInfo = function (id) {
    var c = getCurrentChar(), a = abilities(c).find(function (x) { return x.own && x.own.id === id; });
    if (!a) return;
    var g = AB_GROUPS.find(function (x) { return x[0] === a.use; }), pk = a.own.pack && PACKS.find(function (p) { return p.id === a.own.pack; });
    infoScreen(c, a.name, [pk ? "Пакет «" + pk.name + "»" : "Своё умение", g[1], abLimit(c, a).replace(/(короткий|продолжительный) отдых/, "$1\u00a0отдых")].filter(Boolean), a.own.desc, {
      fx: [["Прибавка", a.own.effect ? rulesOwnEffectText(a.own.effect) : ""], ["Сколько осталось", ownLeft(c, a.own).replace("осталось ", "")]].map(function (s) {
        return s[1] ? "<div class='ai-block'><div class='ai-block-title'>" + s[0] + "</div><p>" + esc(s[1]) + "</p></div>" : "";
      }).join(""),
      acts: "<div class='ai-acts'><button type='button' class='hp-act' onclick=\"openAbilityForm('" + esc(id) + "')\">Изменить</button><button type='button' class='hp-act' onclick=\"deleteAbility('" + esc(id) + "')\">Удалить</button></div>"
    });
  };
  window.sheet2OwnChanged = function (id) {
    render();
    if (currentScreenName() !== "featureinfo") return;
    if (id) sheet2OwnInfo(id); else screenBack();
  };

  // Заряды ресурсов класса: до 8 — ромбами, больше — счётчиком
  // Отметки ресурса и действия под ним: { ctl, acts }
  function resParts(c, r, max) {
    var left = Math.max(0, max - ((c.resources && c.resources[r.id]) || 0));
    var id = esc(r.id), ctl = "", acts = "";
    // PLAY5-3: те же действия, что в строке ресурса на незаблокированном листе
    if (r.slotRecovery || r.pointRecovery) acts = crRecoveryHint();
    if (r.flexibleCasting) acts = crFlexActs(r, c, max - left, left);
    if (r.shortRegain) acts += "<span class='hp-row-hint'>" + esc(crRestoreLabel(r)) + "</span>";
    if (r.id === "wild_shape" && left > 0 && typeof openWildShapePicker === "function") acts += "<button type='button' class='hp-act' onclick='openWildShapePicker()'>Принять облик</button>";
    if (r.portent) {
      ctl = crPortentMeta(c, max - left, max);
      acts = crPortentActs(c);
    } else if (max === 99) {
      ctl = "<span class='s2-cnt'>∞</span>";
    } else if (max <= 8) {
      ctl = "<span class='s2-pips'>";
      for (var i = 0; i < max; i++) ctl += "<button type='button' class='s2-pip" + (i < left ? " on" : "") + "' aria-label='" + esc(crResName(r, c)) + ": осталось " + left + " из\u00a0" + max + ". " + (i < left ? "Потратить" : "Вернуть") + "' onclick=\"toggleResourcePip('" + id + "'," + i + ")\">" + (i < left ? "◆" : "◇") + "</button>";
      ctl += "</span>";
    } else {
      ctl = "<span class='s2-cnt'><button type='button' class='s2-link' onclick=\"spendResource('" + id + "',1)\" aria-label='" + esc(crResName(r, c)) + ": потратить 1'" + (left ? "" : " disabled") + ">−</button>" + left + " / " + max +
        "<button type='button' class='s2-link' onclick=\"spendResource('" + id + "',-1)\" aria-label='" + esc(crResName(r, c)) + ": вернуть 1'" + (left < max ? "" : " disabled") + ">+</button></span>";
    }
    return { ctl: ctl, acts: acts ? "<div class='hp-row-line'>" + acts + "</div>" : "", left: left };
  }
  function resDefs(c) {
    if (typeof getCharResourceDefs !== "function") return [];
    if (typeof initCharResources === "function") initCharResources(c);
    var data = getCharResourceDefs(c);
    return (data && data.resources) || [];
  }
  // Пулы и ресурсы, у которых нет своей строки в «Моих умениях» (очки ци, единицы чародейства)
  function classResources(c, shown, all) {
    return resDefs(c).map(function (r) {
      var max = getResourceMax(r, c);
      if (!max || (r._own && !all) || shown[r.id] || (!crRestoreLabel(r) && shown["n:" + r.name])) return "";
      var p = resParts(c, r, max);
      return "<div class='s2-res'><span>" + esc(crResName(r, c)) + "</span>" + p.ctl + "</div>" + p.acts;
    }).join("");
  }

  // ── БОЙ-3: «Мои умения» — класс, подкласс, раса, черты, предыстория по цене в ходу
  var AB_GROUPS = [["act", "Действие"], ["bonus", "Бонусное действие"], ["react", "Реакция"], ["turn", "Раз в\u00a0ход"], ["event", "По\u00a0событию"], ["rest", "На\u00a0отдыхе и\u00a0вне боя"], ["always", "Всегда работает"]];
  var abOpen = false; // «Всегда работает» развёрнуто
  /** [{ use, name, note, res, cost, open }]; open — аргументы экрана описания */
  function abilities(c) {
    var out = [], defs = resDefs(c), used = {}, is24 = c.edition === "2024";
    classFeatures(c).forEach(function (f) {
      if (f.name === "Увеличение характеристик" || /:\s*\d*к\d+$/.test(f.name) || /\+1$/.test(f.name)) return;
      if (!f.sub && _featIsSubclassPick(c, f.cls, f.lvl, f.name) && charClassSubclass(c, f.cls)) return;
      var mine = featureMine(c, f.cls, f.sub, f.lvl, f.name), pick = featureChoiceLabel(c, f.cls, f.sub, f.lvl, f.name), use = rulesAbilityUse(c, f.name, f.cls, f.sub);
      var ids = featureChoices(c, f.cls, f.name).map(function (it) { return String(it.current || ""); }).join();
      if (!is24 && /giant-killer/.test(ids)) use = "react"; // «Убийца великанов» 2014 — реакция
      if (!is24 && f.name === "Дикий облик" && classFeatures(c).some(function (x) { return x.name === "Боевой дикий облик"; })) use = "bonus"; // круг луны
      if (f.name === "Боевой стиль" && /(^|_|,)(protection|interception)/.test(ids)) use = "react";
      var res = defs.find(function (r) { return !r._own && r._cls === f.cls && (r.name === f.name || r.id === RULES_ABILITY_RES[f.name]) && crRestoreLabel(r) && getResourceMax(r, c) > 0; });
      var from = res ? null : defs.find(function (r) { return !r._own && r._cls === f.cls && (f.name.indexOf(r.name + ": ") === 0 || (RULES_ABILITY_COST[f.name] || []).indexOf(r.name) !== -1); });
      if (res && used[res.id]) { from = res; res = null; }
      if (res) used[res.id] = 1;
      out.push({ use: use, name: f.name + (pick ? ": " + pick : ""), res: res, cost: from ? from.name : "", from: from, cls: f,
        note: mine && mine.pending ? "Выбор ещё не\u00a0сделан." : mine && mine.mine.length ? mine.mine[0] : rulesAbilityNote(c, f.name, f.cls, f.desc) });
    });
    rulesRaceAbilities(c).forEach(function (a) {
      out.push({ use: a.use, name: a.label, note: /^Выбор/.test(a.note) ? a.note : rulesAbilityNote(c, a.name, "", a.note), res: a.max ? defs.find(function (r) { return r.id === a.id; }) : null, info: [a.label, [c.race], a.desc] });
    });
    (Array.isArray(c.feats) ? c.feats : []).forEach(function (f, i) {
      var d = f && typeof getFeatDef === "function" ? getFeatDef(c, f.id || f) : null, u = RULES_FEAT_USE[f && (f.id || f)] || ["always"];
      if (d) out.push({ use: u[0], name: f.name || d.name, note: rulesAbilityNote(c, d.name, "", d.desc), res: u[1] ? defs.find(function (r) { return r.id === "feat_" + d.id; }) : null, feat: i });
    });
    rulesOwnAbilities(c).forEach(function (a) {
      out.push({ use: a.use, name: a.name, note: a.effect ? rulesOwnEffectText(a.effect) : rulesShortNote(a.desc) || "Своё умение.", res: a.max ? defs.find(function (r) { return r.id === "own_" + a.id; }) : null, own: a });
    });
    // ХОД-3: запасы, у которых в таблицах нет своего умения
    defs.forEach(function (r) {
      if (r._own || !(getResourceMax(r, c) > 0) || out.some(function (a) { var o = a.res || a.from; return (o && o.id === r.id) || (!crRestoreLabel(r) && a.cls && a.cls.name === r.name); })) return;
      out.push({ use: RULES_RES_USE[r.id] || (r.restoreOn === "turn" ? "turn" : "event"), name: crResName(r, c), note: RULES_RES_NOTE[r.id] || rulesShortNote(r.desc), res: r, info: [crResName(r, c), [r._cls], r.desc || ""] });
    });
    var bg = ((edData(c).BACKGROUND_SKILLS || {})[c.background] || {}).feature;
    if (bg && bg.name) out.push({ use: "always", name: bg.name, note: rulesShortNote(bg.desc), info: [bg.name, ["Предыстория", c.background], bg.desc] });
    return out;
  }
  function abLimit(c, a) {
    if (!a.res) return a.cost ? "тратит «" + a.cost + "», осталось " + resParts(c, a.from, getResourceMax(a.from, c)).left : "";
    var max = getResourceMax(a.res, c), lbl = crRestoreLabel(a.res);
    return a.res.restoreOn === "turn" || max === 99 ? lbl : (a.res.isPool ? "запас " + max : max + " раз" + (max % 10 > 1 && max % 10 < 5 && max < 11 ? "а" : "")) + (lbl ? ", " + lbl : "");
  }
  function abRow(c, a, i) {
    var p = a.res ? resParts(c, a.res, getResourceMax(a.res, c)) : { ctl: "", acts: "", left: a.from ? resParts(c, a.from, getResourceMax(a.from, c)).left : 1 }, lim = abLimit(c, a);
    return "<div class='s2-ab" + (p.left ? "" : " is-spent") + "'><button type='button' class='s2-ab-n' onclick='sheet2Ability(" + i + ")' title='Полное описание'><b>" + esc(a.name) + "</b>" +
      (a.note ? "<span>" + esc(a.note) + "</span>" : "") + (lim ? "<small>" + esc(lim) + "</small>" : "") + "</button>" + p.ctl + "</div>" + p.acts;
  }
  function abilitiesBlock(c, list, only) {
    var h = [];
    AB_GROUPS.forEach(function (g) {
      if (only && only.indexOf(g[0]) === -1) return;
      var rows = [], rest = [];
      list.forEach(function (a, i) { if (a.use === g[0]) (g[0] === "always" && !a.res && !a.cost && !a.own ? rest : rows).push(abRow(c, a, i)); });
      if (!rows.length && !rest.length) return;
      h.push("<h4>" + g[1] + "</h4>" + rows.join(""));
      if (rest.length) h.push("<details class='s2-ab-more'" + (abOpen ? " open" : "") + " ontoggle='sheet2AbFold(this.open)'><summary><i class='s2-ab-sh'>Показать</i><i class='s2-ab-hd'>Скрыть</i> <span>" + rest.length + "</span></summary>" + rest.join("") + "</details>");
    });
    var add = only ? "" : "<div class='s2-acts'><button type='button' class='s2-link' onclick='openAbilityForm()'>+ Своё умение</button></div>";
    return (h.length ? "<h3 class='s2-ab-h'><span>Мои умения</span>" + turnLink() + "</h3><div class='s2-abs'>" + h.join("") + "</div>" : turnLink()) + add;
  }
  window.sheet2AbFold = function (on) { abOpen = on; };
  window.sheet2Abilities = abilities;
  window.sheet2Ability = function (i) {
    var c = getCurrentChar(), a = c && abilities(c)[i];
    if (a && abUsable(a)) openAbilitySheet(i); else sheet2AbilityInfo(i);
  };
  window.sheet2AbilityInfo = function (i) {
    var c = getCurrentChar(), a = c && abilities(c)[i];
    if (!a) return;
    if (a.own) sheet2OwnInfo(a.own.id);
    else if (a.cls) openFeatureInfo(a.cls.cls, a.cls.sub || null, a.cls.lvl, a.cls.name);
    else if (a.info) infoScreen(c, a.info[0], a.info[1], a.info[2]);
    else sheet2TakenFeat(a.feat);
  };

  // ── ХОД-3: шторка умения — что даст, чего стоит, одна кнопка
  var abSh = null; // открытая шторка: { key, n, other, said }
  function abUsable(a) { return a.use !== "always" || !!(a.res || a.from); }
  function abKey(a) { return (a.cls ? a.cls.cls : a.own ? a.own.id : a.feat != null ? a.feat : a.res ? a.res.id : "") + "|" + a.name; }
  function abDo(c, a) { return a.own ? { k: "tell" } : rulesAbilityDo(c, a.cls ? a.cls.name : a.name, a.cls ? a.cls.cls : ""); }
  function abLevel(c, a) { return (a.cls && charClassLevel(c, a.cls.cls)) || (a.res && a.res._clsLevel) || c.level || 1; }
  // Включённый эффект умения или ""
  function abFx(c, a, d) { var id = (a.res && a.res.effect) || d.fx || ""; return id && (c.effects || []).indexOf(id) !== -1 ? id : ""; }
  function abDie(c, r) { return r ? String(currentDieSize(r, r._clsLevel || c.level || 1)).replace(/^1?/, "") : ""; }
  // Ответ выбирают в шторке: кнопка из списка только открывает её
  function abAsks(d) { return /^(focus|slots|points|flex|slot|meta)$/.test(d.k) || (d.k === "heal" && !d.own); }
  function abSmiteWeapon(c) {
    var ws = c.weapons || [], st = turnState(c), last = st && st.eco.last;
    if (last != null && ws[last] && _canDivineSmite(c, ws[last])) return last;
    return ws.findIndex(function (w) { return w && w.name && _canDivineSmite(c, w); });
  }
  function abRecovery(c, a, d) { return !a.res ? "" : d.k === "slots" ? crSlotRecoveryActs(a.res, c) : crPointRecoveryActs(a.res, c); }
  function abRound(n) { return Math.max(1, Math.min(9, parseInt(n, 10) || 1)); }
  // Варианты внутри шторки: [{ key, name, note, price, cost }] — ячейки или метамагия
  function abPicks(c, a, d) {
    if (d.k === "slot") {
      var list = _castableSlotOptions(c, { level: 1 }).filter(function (o) { return o.type === "slot" || o.type === "pact"; }).map(function (o) {
        return { key: o.type + ":" + o.level, level: o.level, name: (o.type === "pact" ? "Ячейка договора, " : "Ячейка ") + o.level + "\u00a0ур.", price: "свободно " + o.free };
      }), r = d.res && resDefs(c).find(function (x) { return x.id === d.res; }), left = r ? resParts(c, r, getResourceMax(r, c)).left : 0;
      if (left) list.unshift({ key: "res", name: r.name, price: "осталось " + left });
      return list;
    }
    var dict = c.edition === "2024" ? window.SORCERER_METAMAGIC_2024 || {} : SORCERER_METAMAGIC;
    return [].concat(ccGetStored(c, "Чародей", "metamagic") || []).filter(function (k) { return dict[k]; }).map(function (k) {
      var o = dict[k], m = /^\D{0,8}(\d+)\s*(ед|очк)/.exec(o.desc), byLvl = !m, cost = m ? +m[1] : abRound(abSh && abSh.n);
      return { key: k, name: o.name, byLvl: byLvl, cost: cost, note: rulesShortNote(o.desc.replace(/^[^:]*:\s*/, "").replace(/^./, function (x) { return x.toUpperCase(); })),
        price: abCoins(c, cost) };
    });
  }
  function abCoins(c, n) { return n + "\u00a0" + (c.edition === "2024" ? plu(n, "очко", "очка", "очков") : plu(n, "единица", "единицы", "единиц")); }
  function abLack(need, left) { return "Нужно " + need + ", осталось " + left + "."; }
  function abPickRows(c, a, i, d, dead) {
    return abPicks(c, a, d).map(function (o) {
      var why = dead ? "" : o.cost > turnLeft(c, a) ? abLack(o.cost, turnLeft(c, a)) : o.key === "quickened" && turnState(c) ? "Заклинание выбирают под\u00a0свечой «Бонусное», " + (c.edition === "2024" ? "очки" : "единицы") + " спишутся сами." : "", off = dead || why;
      return "<div class='s2-ab tr-ab" + (off ? " is-spent" : "") + "'><div class='s2-ab-n tr-plain'><b>" + esc(o.name) + "</b>" + (o.note ? "<span>" + esc(o.note) + "</span>" : "") +
        (o.byLvl ? "<label class='ab-lvl'>Круг заклинания <input type='number' class='tr-n ab-n' min='1' max='9' value='" + abRound(abSh && abSh.n) + "' inputmode='numeric' onfocus='this.select()' oninput='sheet2AbilityN(this.value)' onchange='this.value=Math.max(1,Math.min(9,parseInt(this.value,10)||1));sheet2AbilityN(this.value)'" + (dead ? " disabled" : "") + "></label>" : "") +
        "<small" + (o.byLvl ? " data-left='" + turnLeft(c, a) + "'" : "") + (why ? " class='tr-why'>" + why : ">" + o.price) + "</small></div>" +
        "<button type='button' class='tr-go' onclick=\"sheet2AbilityPick(" + i + ",'" + o.key + "')\"" + (off ? " disabled" : "") + " aria-label='Применить: " + esc(o.name) + "'>Применить</button></div>";
    }).join("");
  }
  // Сколько хитов ещё можно вернуть себе
  function abRoom(c, d) {
    if (rulesFormOwnHp(c)) return 999;
    var m = c.combat.hpMax || 0;
    return Math.max(0, (d.half ? Math.floor(m / 2) : m) - (c.combat.hpCurrent || 0));
  }
  function abMax(c, a, d) {
    if (d.free) return Math.min(d.free, abRoom(c, d));
    if (d.lump) return Math.min(d.lump * abLevel(c, a), abRoom(c, d));
    return d.cap ? Math.min(turnLeft(c, a), Math.max(1, rulesStatMod(c, "cha"))) : turnLeft(c, a);
  }
  function abWhen(r) {
    if (r.restoreOn === "turn") return "в\u00a0начале вашего хода";
    if (r.restoreOn === "none") return "";
    return "после " + (r.restoreOn === "short" || (r.shortFromLevel && (r._clsLevel || 1) >= r.shortFromLevel) ? "короткого" : "продолжительного") + " отдыха" + (r.restoreShortOne ? ", одно\u00a0— после короткого" : "");
  }
  // Умение-заклинание («Избранный враг» 2024): само заклинание и почему его сейчас не наложить
  function abSpell(c, d) { return (d.k === "mark" && SPELL_DATABASE.find(function (s) { return s.name === d.conc && s.source === (c.edition === "2024" ? "PH24" : "PH14"); })) || null; }
  function abCastWhy(c, d, st) {
    var s = abSpell(c, d);
    return !s ? "" : st ? rulesTurnCastReason(c, st.eco, s, { free: true, own: turnOwn(st) }) : rulesCastBlock(c, s);
  }
  // Почему сейчас нельзя: { gone — потрачено, text }
  function abWhy(c, a, st, d) {
    var block = rulesTurnBlock(c), r = a.res || a.from, left = turnLeft(c, a), t;
    if (block) return { text: block + "." };
    if (a.use === "rest" && st) return { text: "Идёт бой. Пригодится на\u00a0отдыхе." };
    if (d.k === "slots" || d.k === "points") {
      if (abRecovery(c, a, d).indexOf("<button") !== -1) return null;
      if (left) return { text: d.k === "slots" ? "Возвращать нечего: подходящие ячейки целы." : "Возвращать нечего: все очки на\u00a0месте." };
    }
    if (!left && d.k !== "flex") return { gone: 1, text: (a.res && getResourceMax(r, c) === 1 ? "Уже применили." : "«" + (a.from ? a.cost : a.name) + "»: ничего не\u00a0осталось.") + (abWhen(r) ? " Вернётся " + abWhen(r) + "." : " Вернёте отметками на\u00a0вкладке «Бой».") };
    if (st) {
      var key = a.use === "act" ? "action" : a.use === "react" ? "reaction" : a.use === "bonus" ? "bonus" : "";
      if (key && (t = rulesTurnReason(c, st.eco, key, st.mine))) return { gone: !!st.eco[key], text: st.eco[key] && key !== "reaction" && /потрачено/.test(t) ? t + " Вернётся в\u00a0начале вашего хода." : t };
      if (key === "action" && st.eco.hits && !abInstead(a)) return { text: "Действие уже занято Атакой." };
      if (abInstead(a) && (t = rulesTurnHitReason(c, st.eco, { unarmed: true }, null))) return { text: t + "." };
      if (a.use === "turn" && !a.own && !st.mine && rulesTurnOwnOnly(a.name, turnFeat(c, a))) return { text: "Только в\u00a0свой ход." };
      if (d.k !== "focus" && (t = turnAbWhy(c, a, st))) return { gone: /^Уже/.test(t), text: t };
    }
    if (!st && (t = abCastWhy(c, d, null))) return { text: t };
    if (d.k === "pact" && !(c.spells && c.spells.pactUsed)) return { text: "Ячейки договора целы." };
    if (d.k === "slot" && !abPicks(c, a, d).length) return { text: "Нет свободных ячеек." };
    if (d.k === "meta" && !abPicks(c, a, d).length) return { text: "Метамагия не\u00a0выбрана: откройте «Развитие»." };
    if (d.k === "smite") {
      if (abSmiteWeapon(c) < 0) return { text: "Нужно рукопашное оружие." };
      if (!_castableSlotOptions(c, { level: 1 }).some(function (o) { return o.type === "slot" || o.type === "pact"; })) return { text: "Нет свободных ячеек." };
    }
    if (d.k === "heal" && (d.to === "self" || (abSh && !abSh.other)) && !d.lump && !abRoom(c, d)) return { text: "Вы здоровы. Пригодится, когда потеряете хиты." };
    return null;
  }
  function abGain(c, a, d) {
    if (d.own) return "от\u00a0" + (1 + abLevel(c, a)) + " до\u00a0" + (a.res.rollHeal.sides + abLevel(c, a)) + " хитов";
    if (d.free) return "2 × круг заклинания, у\u00a0некромантии 3 × круг";
    if (d.lump) return "до\u00a0" + d.lump * abLevel(c, a) + " хитов на\u00a0всех, каждому не\u00a0выше половины";
    if (d.per) return d.per * abLevel(c, a) + " хитов";
    if (d.monk) { var w = rulesStatMod(c, "wis"), s = parseInt(rulesMartialArtsDie(c, true).split("к")[1], 10); return "от\u00a0" + Math.max(d.min || 0, 1 + w) + " до\u00a0" + Math.max(0, s + w) + " хитов"; }
    return d.die ? "1к" + d.die + " хитов за\u00a0каждую кость" : "столько хитов, сколько возьмёте из\u00a0запаса";
  }
  function abSheetHtml(c, a, i) {
    var d = abDo(c, a), st = turnState(c), r = a.res || a.from, more = "<button type='button' class='s2-link ab-more' onclick='sheet2AbilityMore(" + i + ")'>Подробнее</button>", rows = [];
    // у метамагии варианты и у эффекта «Даст» уже говорят то же самое
    var note = d.k === "meta" ? "<p>Меняете заклинание, которое сейчас накладываете.</p>" : a.note ? "<p>" + esc(a.note) + "</p>" : "";
    if (abSh.said) return "<p class='ab-say'><small>Скажите мастеру</small>«" + esc(abSh.said) + "»</p>" + note + more;
    var fx = abFx(c, a, d);
    var live = fx && r && r.restoreOn !== "turn" && getResourceMax(r, c) !== 99 ? "<small>" + (turnLeft(c, a) ? "В\u00a0запасе ещё " + turnLeft(c, a) + " из\u00a0" + getResourceMax(r, c) : "Это последнее применение") + "</small>" : "";
    if (fx) return "<p class='ab-on'>Сейчас действует" + live + "</p>" + note + "<button type='button' class='s2-btn ab-off' onclick=\"sheet2AbilityOff('" + esc(fx) + "')\">" + esc((a.res && a.res.effectOff) || "Закончить") + "</button>" + more;
    if (d.k === "heal" && abSh.other == null) abSh.other = d.to !== "self" && !d.lump && !abRoom(c, d);
    if (d.k === "effect") note = "";
    var why = abWhy(c, a, st, d), cost = { act: "действие", bonus: "бонусное действие", react: "реакцию" }[a.use];
    // PHB 2024: обмен ячейки на очки действия не требует
    var flex = d.k === "flex" ? abFlexActs(c, a, i, !!why) : "";
    if (why && why.gone) return "<div class='ab-gone tr-p6'><span class='tr-pic' aria-hidden='true'><i class='tr-body'></i><i class='tr-fire'></i></span><p>" + esc(why.text).replace(/\. Вернётся/, ".<br>Вернётся") + "</p></div>" + (flex && "<div class='ab-opts'>" + flex + "</div>") + more;
    if (cost) rows.push(["Стоит", "<span class='ab-cost tr-p1'><span class='tr-pic' aria-hidden='true'><i class='tr-body'></i><i class='tr-fire'></i></span>" + cost + "</span>"]);
    else if (a.use === "turn") rows.push(["Стоит", "ничего, раз в\u00a0ход"]);
    if (d.k === "smite") rows.push(["Стоит", "ячейку заклинания"]);
    if (d.k === "heal" && (!d.pool || d.die)) rows.push(["Вернёт", abGain(c, a, d)]);
    if (d.gain) rows.push(["Даст", d.gain]);
    if (d.k === "roll") rows.push(["Бросок", d.f(c, abLevel(c, a))]);
    else if (d.k !== "heal" && abDie(c, r)) rows.push(["Бросок", "1" + abDie(c, r)]);
    if (d.k === "pact") rows.push(["Вернёт", "ячеек договора: " + Math.min(c.spells.pactUsed || 0, abPact(c, a))]);
    if (d.k === "metab") rows.push(["Вернёт", "все очки и\u00a0" + rulesMartialArtsDie(c, true) + "+" + abLevel(c, a) + " хитов"]);
    if (r) {
      var max = getResourceMax(r, c), left = turnLeft(c, a), when = abWhen(r);
      if (max !== 99 && r.restoreOn !== "turn") rows.push(left === max && a.res && !r.isPool && !r.restoreShortOne && when && !/^(focus|flex)$/.test(d.k)
        ? ["Осталось", max + "\u00a0" + plu(max, "раз", "раза", "раз") + " до\u00a0" + when.replace(/^после /, "")]
        : ["Осталось", (a.from && d.k !== "meta" ? esc(a.cost) + ": " : "") + left + " из\u00a0" + max + (/^(focus|meta|flex)$/.test(d.k) ? c.edition === "2024" || d.k === "focus" ? "\u00a0очков" : "\u00a0единиц" : "") + (when && left < max ? "<small>" + plu(max - left, "вернётся ", "вернутся ", "вернутся ") + when + "</small>" : "")]);
    }
    if (d.k === "heal" && !d.lump && d.to !== "self") rows.push(["Кому", "<span class='ab-who' role='group' aria-label='Кому'>" + [[0, "Себе"], [1, "Другому"]].map(function (o) {
      return "<button type='button' class='s2-link' aria-pressed='" + (!!o[0] === !!abSh.other) + "' onclick='sheet2AbilityWho(" + o[0] + ")'>" + o[1] + "</button>"; }).join("") + "</span>"]);
    var ask = d.k === "tell" && a.res && a.res.isPool;
    if (d.pool || d.lump || d.free || ask) {
      var top = abMax(c, a, d), n = abSh.n == null ? (d.die || ask ? 1 : d.free ? Math.min(2, top) : abSh.other ? Math.min(5, top) : Math.min(top, abRoom(c, d) || top)) : Math.min(top, abSh.n);
      if (top) rows.push([d.lump ? "Себе" : d.die ? "Костей" : "Сколько", "<input type='number' class='tr-n ab-n' min='" + (d.lump ? 0 : 1) + "' max='" + top + "' value='" + n + "' inputmode='numeric' onfocus='this.select()' oninput='sheet2AbilityN(this.value)' aria-label='" + (d.lump ? "Сколько хитов себе" : d.die ? "Сколько костей" : "Сколько хитов") + "'>" + (!d.die && !ask ? " хитов" : top < turnLeft(c, a) ? " не\u00a0больше " + top : "")]);
    }
    if (d.back) note += "<p class='ab-back'>" + d.back + "</p>";
    var html = note + (rows.length ? "<dl>" + rows.map(function (x) { return "<dt>" + x[0] + "</dt><dd>" + x[1] + "</dd>"; }).join("") + "</dl>" : "");
    if (d.k === "focus") return html + "<div class='ab-opts'>" + turnFocus(c, i, st || { eco: {} }, !!why, true) + "</div>" + (why ? "<p class='ab-why'>" + esc(why.text) + "</p>" : "") + more;
    var tail = (why ? "<p class='ab-why'>" + esc(why.text) + "</p>" : "") + more;
    if (d.k === "slot" || d.k === "meta") return html + "<div class='ab-opts'>" + abPickRows(c, a, i, d, !!why) + "</div>" + tail;
    if (d.k === "slots" || d.k === "points") return html + (why ? "" : "<div class='hp-row-line'>" + abRecovery(c, a, d) + "</div>") + tail;
    if (d.k === "flex") return html + "<div class='ab-opts'>" + (flex || (why ? "" : "<span class='hp-row-hint'>Обменивать нечего: свободных ячеек нет, " + (c.edition === "2024" ? "очков" : "единиц") + " не\u00a0хватает.</span>")) + "</div>" + tail;
    if (a.res && a.res.portent) return html + resParts(c, a.res, getResourceMax(a.res, c)).acts + more;
    return html + "<button type='button' class='s2-btn" + (why ? "" : " s2-glow") + "' onclick='sheet2AbilityGo(" + i + ")'" + (why ? " disabled" : "") + ">" + esc(d.btn || (a.res && a.res.effectOn) || "Применить") + "</button>" + (why ? "<p class='ab-why'>" + esc(why.text) + "</p>" : "") + more;
  }
  // Обмен очков чародея: условия те же, что у crFlexActs
  function abFlexActs(c, a, i, shut) {
    var r = a.res, max = getResourceMax(r, c), left = turnLeft(c, a), used = max - left, sp = c.spells || {}, l, get = "", give = "", is24 = c.edition === "2024";
    var row = function (lvl, how, text, btn) {
      return "<div class='s2-ab tr-ab'><div class='s2-ab-n tr-plain'><b>Ячейка " + lvl + "\u00a0уровня</b><small>" + text + "</small></div><button type='button' class='tr-go' onclick=\"sheet2Flex(" + i + ",'" + how + "'," + lvl + ")\" aria-label='" + btn + ": ячейка " + lvl + " уровня'>" + btn + "</button></div>";
    };
    if (!shut) for (l = 1; l <= 5; l++) if (left >= CR_FLEX_COST[l] && !(r.flexMinLevel && (r._clsLevel || c.level || 1) < r.flexMinLevel[l])) get += row(l, "PointsToSlot", abCoins(c, CR_FLEX_COST[l]), "Получить");
    if (used > 0 && (!shut || (is24 && turnState(c) && !rulesTurnBlock(c)))) for (l = 1; l <= 9; l++) {
      if (((sp.slots || {})[l] || 0) - ((sp.slotsUsed || {})[l] || 0) <= 0) continue;
      give += row(l, "SlotToPoints", "вернёт " + (used < l ? used + " вместо " + l + ", больше не\u00a0поместится" : l === 1 && !is24 ? "1\u00a0единицу" : abCoins(c, l)), "Отдать");
    }
    return (get && "<h4>Получить ячейку</h4>" + get) + (give && "<h4>Отдать ячейку" + (is24 ? " · без\u00a0действия" : "") + "</h4>" + give);
  }
  window.sheet2Flex = function (i, how, lvl) {
    var c = getCurrentChar(), a = c && abilities(c)[i], st = c && turnState(c);
    if (!a || !a.res || !a.res.flexibleCasting) return;
    var free = c.edition === "2024" && how === "SlotToPoints";
    if (st && !free) {
      if (rulesTurnReason(c, st.eco, "bonus", st.mine)) return;
      rulesTurnSpend(battleEco(), "bonus");
    }
    if (how === "SlotToPoints") flexSlotToPoints(a.res.id, lvl); else flexPointsToSlot(a.res.id, lvl);
    if (st) turnSaved(free); else render();
  };
  // «Магическая хитрость»: половина ячеек договора вверх, с 20 ур. все (PHB 2024)
  function abPact(c, a) { var n = c.spells.pactSlots || 0; return abLevel(c, a) >= 20 ? n : Math.ceil(n / 2); }
  function openAbilitySheet(i) {
    var c = getCurrentChar(), a = c && abilities(c)[i];
    if (!a) return;
    abSh = { key: abKey(a) };
    openMobSheet(abDo(c, a).k === "meta" ? a.cls.name : a.name, "<div class='s2-box ab-sheet'>" + abSheetHtml(c, a, i) + "</div>");
  }
  window.openAbilitySheet = openAbilitySheet;
  // Лист перерисовался — открытая шторка показывает новые числа
  function abSheetFill(c) {
    var box = document.querySelector("#mob-sheet.active .ab-sheet");
    if (!box || !abSh || box.contains(document.activeElement) && document.activeElement.classList.contains("ab-n")) return;
    var list = abilities(c), i = list.findIndex(function (a) { return abKey(a) === abSh.key; });
    if (i < 0) { closeMobSheet(); return; }
    box.innerHTML = abSheetHtml(c, list[i], i);
  }
  window.sheet2AbilityN = function (v) {
    var c = getCurrentChar(), p = document.querySelector("#mob-sheet .ab-opts small[data-left]"), n, lack;
    if (abSh) abSh.n = Math.max(0, parseInt(v, 10) || 0);
    if (!p || !c) return;
    // цена Удвоенного меняется вместе с кругом
    n = abRound(v); lack = !parseInt(v, 10) || n > +p.getAttribute("data-left");
    p.className = lack ? "tr-why" : "";
    p.textContent = !parseInt(v, 10) ? "Укажите круг." : lack ? abLack(n, p.getAttribute("data-left")) : abCoins(c, n);
    p.closest(".s2-ab").classList.toggle("is-spent", lack);
    p.closest(".s2-ab").querySelector(".tr-go").disabled = lack;
  };
  window.sheet2AbilityWho = function (v) {
    if (!abSh) return;
    abSh.other = !!v; abSh.n = null;
    abSheetFill(getCurrentChar());
    var b = document.querySelector("#mob-sheet .ab-who [aria-pressed='true']");
    if (b) b.focus();
  };
  // «Подробнее» → «Назад»: шторка открывается снова на том же экране
  var abBack = null; // { id персонажа, экран, key }
  window.sheet2AbilityMore = function (i) {
    var from = { id: currentId, screen: currentScreenName(), key: abSh && abSh.key };
    closeMobSheet(); sheet2AbilityInfo(i);
    abBack = currentScreenName() === "featureinfo" && from.screen !== "featureinfo" ? from : null;
  };
  var abShow = window.showScreen;
  if (typeof abShow === "function") window.showScreen = function (name) {
    var b = abBack, out = abShow.apply(this, arguments);
    if (b && name !== "featureinfo") {
      abBack = null;
      if (name === b.screen && currentId === b.id) setTimeout(function () {
        var c = getCurrentChar(), i = c && currentScreenName() === b.screen ? abilities(c).findIndex(function (a) { return abKey(a) === b.key; }) : -1;
        if (i >= 0) openAbilitySheet(i);
      }, 0);
    }
    return out;
  };
  // id — эффект или ресурс с эффектом
  window.sheet2AbilityOff = function (id) {
    var c = getCurrentChar();
    closeMobSheet();
    var held = c && c.concentration && (c.activeSpellEffects || []).some(function (x) { return x.spellName === c.concentration && (x.effectIds || []).indexOf(id) !== -1; });
    if (held) endConcentration();
    else if (c && (c.effects || []).indexOf(id) !== -1) toggleEffect(id); else resourceEffectOff(id);
    render();
  };
  window.sheet2AbilityPick = function (i, key) {
    var input = document.querySelector("#mob-sheet .ab-n"), n = input ? input.value : abSh && abSh.n;
    closeMobSheet();
    sheet2TurnUse(i, null, { pick: key, n: n });
  };
  window.sheet2AbilityGo = function (i) {
    var c = getCurrentChar(), a = c && abilities(c)[i];
    if (!a || !abSh) return;
    var d = abDo(c, a), r = a.res, o = { n: abSh.n, other: !!abSh.other }, input = document.querySelector("#mob-sheet .ab-n");
    if (input) o.n = parseInt(input.value, 10) || 0;
    // бросок и выбор облика открываются поверх листа: шторка их закрыла бы
    var stay = d.k === "tell" && !abDie(c, r || a.from) && !(r && r.effect);
    if (!stay) closeMobSheet();
    sheet2TurnUse(i, null, o);
    if (stay) { abSh.said = abPhrase(a); abSheetFill(getCurrentChar()); }
  };
  function abPhrase(a) { var d = abDo(getCurrentChar(), a); return d.k === "tell" && d.say || "Использую умение „" + a.name + "“."; }
  function abSay(text) { showToast("Скажите мастеру: «" + text + "»", "info"); }
  function abHeal(c, a, d, r, o) {
    if (d.own) { toggleResourcePip(r.id, 0); return; } // бросок и лечение — в самом ресурсе
    var n = Math.max(d.lump ? 0 : 1, Math.min(abMax(c, a, d), parseInt(o.n, 10) || 0)), wis = rulesStatMod(c, "wis");
    if (r) spendResource(r.id, d.pool ? n : 1);
    if (d.lump) {
      var rest = d.lump * abLevel(c, a) - n;
      if (n) quickHP(n, a.name);
      if (rest) abSay("Возвращаю раненым рядом " + rest + " " + plu(rest, "хит", "хита", "хитов") + ", каждому не\u00a0выше половины.");
      return;
    }
    if (d.per) n = d.per * abLevel(c, a);
    var give = function (x) { x = Math.max(d.min || 0, x); if (o.other) abSay("Лечу союзника: " + x + " " + plu(x, "хит", "хита", "хитов") + "."); else if (x) quickHP(x, a.name); };
    var f = d.die ? n + "к" + d.die : d.monk ? rulesMartialArtsDie(c, true) + (wis ? (wis > 0 ? "+" : "") + wis : "") : "";
    if (!f) give(n); else rollFormula(f, { label: a.name, openArena: true, onResult: function (res) { give(res.total); } });
  }
  // Облик принят в свой ход: тратится бонусное, если оно подходит, иначе действие
  window.sheet2FormPaid = function (c) {
    var st = turnState(c), eco;
    if (!st || !st.mine) return;
    eco = battleEco();
    var bonus = c.edition === "2024" || classFeatures(c).some(function (f) { return f.name === "Боевой дикий облик"; });
    rulesTurnSpend(eco, bonus && (!eco.bonus || c.edition === "2024") ? "bonus" : "action");
    turnSaved();
  };

  // ── БОЙ-7: «Мой ход» — три свечи и то, на что их можно потратить
  var TURN = [["action", "Действие", "act"], ["bonus", "Бонусное", "bonus"], ["reaction", "Реакция", "react"]];
  // Прибавки «раз в ход» и умения, которые они заменяют в списке
  var TURN_EXTRA = { "sneak-attack": "Скрытая атака", "colossus-slayer": "Добыча охотника", "horde-breaker": "Добыча охотника", "divine-strike": "Божественный удар" };
  // Навыки общих действий; у «2024|имя» свой набор
  var TURN_SKILLS = { "Засада": ["Скрытность"], "Поиск": ["Внимательность", "Анализ"], "Захват": ["Атлетика"], "Толчок": ["Атлетика"],
    "2024|Поиск": ["Внимательность", "Проницательность", "Медицина", "Выживание"], "2024|Захват": [], "2024|Толчок": [],
    "2024|Изучение": ["Магия", "История", "Анализ", "Природа", "Религия"], "2024|Влияние": ["Убеждение", "Обман", "Запугивание", "Выступление", "Уход"] };
  var turnSel = "", turnAt = "", turnOpen = "", turnPhase = {}, turnHold = false, turnAll = {}, onPick = null;

  function plu(n, a, b, d) { return n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? b : d; }
  /** null — боя нет или свой персонаж в нём не участвует */
  function turnState(c) {
    if (typeof BATTLE_DATA === "undefined" || !BATTLE_DATA.active) return null;
    var ps = BATTLE_DATA.participants || [], me = ps.findIndex(function (p) { return p.type === "self" && p.id === "self_" + c.id; });
    if (me < 0) return null;
    var cur = ps[BATTLE_DATA.currentTurn] || {};
    var wait = (ps.length === 1 && BATTLE_DATA.wait) || "";
    return { mine: me === BATTLE_DATA.currentTurn && !wait, wait: wait, init: ps[me].initiative, solo: ps.length === 1, who: wait ? "кто-то другой" : cur.name || "", round: BATTLE_DATA.round || 1, eco: BATTLE_DATA.economy || {} };
  }
  function battleStart() {
    var on = battleSetupList.filter(function (p) { return p.checked; }), me = on.some(function (p) { return p.type === "self"; }), n = on.length - (me ? 1 : 0);
    var who = !on.length ? "Никто не\u00a0отмечен." : !me ? "Без\u00a0вашего персонажа." : n ? "Вы и\u00a0ещё " + n + "." : "Вы один на\u00a0поле, остальных добавите потом.";
    return "<div class='s2-acts tr-start'><button type='button' class='s2-btn s2-glow' onclick='sheet2BattleStart()'>Начать бой</button><span class='s2-kv'>" + who + "</span></div>";
  }
  function turnCandles(c, st) {
    var now = Date.now();
    return "<div class='tr-candles' role='tablist' aria-label='Свечи хода'>" + TURN.map(function (t) {
      var k = t[0], cold = k !== "reaction" && !st.mine && !rulesTurnBlock(c), ph = cold ? 5 : rulesTurnCandle(c, st.eco, k, st.mine), was = turnPhase[k] || (turnPhase[k] = { ph: ph, at: 0 }), fem = k === "reaction" ? "а" : "о", note;
      // стадия сменилась: огонь загорается или гаснет; сдвиг времени — чтобы перерисовка не начинала сначала
      if (turnHold) ph = was.ph; // бросок ещё на столе — свеча меняется, когда стол закрыт
      cold = ph === 5; // чужой ход: свеча целая, но не зажжена
      if (was.ph !== ph) was = turnPhase[k] = { ph: ph, at: now };
      var moved = !cold && now - was.at < 900;
      var limit = rulesTurnHitLimit(c), left = limit - (st.eco.hits || 0);
      if (rulesTurnBlock(c)) note = "недоступн" + fem;
      else if (k !== "reaction" && !st.mine) note = "не\u00a0ваш ход";
      else if (st.eco[k]) note = "потрачен" + fem;
      else if (k === "action" && st.eco.hits) note = "ещё " + left + " " + plu(left, "удар", "удара", "ударов");
      else if (k === "action" && st.eco.extra) note = "ещё действие";
      else note = "свободн" + fem;
      return "<button type='button' role='tab' class='tr-c tr-p" + (cold ? "1 tr-cold" : ph) + (turnSel === k ? " on" : "") + (moved ? (ph === 6 ? " is-dying" : " is-lighting") : "") + "'" + (moved ? " style='--tr-at:" + (was.at - now) + "ms'" : "") +
        " data-k='c-" + k + "' aria-selected='" + (turnSel === k) + "' onclick=\"turnPick('" + k + "')\"><span class='tr-pic' aria-hidden='true'><i class='tr-light'></i><i class='tr-body'></i><i class='tr-fire'></i></span><b>" + t[1] + "</b><small>" + note + "</small></button>";
    }).join("") + "</div>";
  }
  function turnSpeed(c) {
    if (/^(Персонаж мёртв|0)/.test(rulesTurnBlock(c))) return 0;
    var b = turnBeast(c);
    return (b ? rulesFormSpeed(c, b.speed) : rulesEffectiveSpeed(c, parseInt(c.combat && c.combat.speed, 10) || 30)).speed;
  }
  function turnBeast(c) {
    if (!c.form || typeof wsBeast !== "function") return null;
    var b = wsBeast(c.form.slug);
    if (!b) wsEnsureBeasts();
    return b && b.speed ? b : null;
  }
  // Движение: не свеча — тратится по частям, до и после действия
  function turnMove(c, st) {
    var spd = turnSpeed(c), m = rulesTurnMove(spd, st.eco), n = st.eco.dashes || 0, note = "";
    if (!spd) note = "Двигаться нельзя.";
    else if (!st.mine) note = "В\u00a0свой ход.";
    else if (st.eco.dashAsk) note = "<button type='button' class='s2-link' data-k='mv-dash' onclick='sheet2MoveDash()'>Это был Рывок: +" + spd + "\u00a0фт</button>";
    else if ((c.conditions || []).indexOf("prone") !== -1) note = "Встать\u00a0— " + Math.floor(spd / 2) + "\u00a0фт.";
    else if (n) note = "Рывок" + (n > 1 ? " ×" + n : "") + " учтён.";
    else if (turnBeast(c)) note = "Зверь: ходьба " + wsSpeedText(turnBeast(c).speed) + ".";
    var btn = function (d, dead) { return "<button type='button' class='tr-go' data-k='mv" + d + "' onclick='sheet2Move(" + d + ")'" + (dead ? " disabled" : "") + " aria-label='" + (d > 0 ? "Пройти 5\u00a0футов" : "Вернуть 5\u00a0футов") + "'>" + (d > 0 ? "−5" : "+5") + "</button>"; };
    return "<div class='tr-move'><span><b>Движение</b> <em>" + (st.mine ? m[0] + " из\u00a0" + m[1] : spd) + "\u00a0фт</em>" + (note ? " <small>" + note + "</small>" : "") + "</span>" +
      (st.mine && spd ? btn(5, !m[0]) + btn(-5, !st.eco.moved) : "") + "</div>";
  }
  window.sheet2Move = function (d) {
    var c = getCurrentChar(), eco = battleEco();
    if (!c) return;
    eco.moved = Math.max(0, Math.min(rulesTurnMove(turnSpeed(c), eco)[1], (eco.moved || 0) + d));
    turnSaved(true);
  };
  window.sheet2MoveDash = function () { rulesTurnDash(battleEco(), "bonus"); turnSaved(); };
  window.sheet2TurnItem = function () {
    var eco = battleEco();
    if (!eco.once) eco.once = {};
    if (eco.once.item) delete eco.once.item; else eco.once.item = 1;
    turnSaved(true);
  };
  function turnItem(st, block) {
    var used = !!(st.eco.once && st.eco.once.item);
    return "<div class='s2-ab tr-ab" + (used || block ? " is-spent" : "") + "'><div class='s2-ab-n tr-plain'><b>Предмет</b><span>Бесплатно: достать или\u00a0убрать оружие, открыть дверь, поднять вещь. Второй предмет\u00a0— уже действие.</span>" + (used ? "<small class='tr-why'>Уже применено в\u00a0этот ход.</small>" : "") + "</div>" +
      "<button type='button' class='tr-go' data-k='item' onclick='sheet2TurnItem()'" + (block ? " disabled" : "") + " aria-label='" + (used ? "Вернуть" : "Применить") + ": предмет'>" + (used ? "Вернуть" : "Применить") + "</button></div>";
  }
  function turnLeft(c, a) {
    var r = a.res || a.from;
    return r ? resParts(c, r, getResourceMax(r, c)).left : 1;
  }
  function turnFeat(c, a) { var f = a.feat == null ? "" : c.feats[a.feat]; return (f && f.id) || f || ""; }
  function abInstead(a) { return a.use === "act" && !!a.info && /вместо одной (из )?атак/i.test(String(a.info[2]).replace(/\u00a0/g, " ")); }
  // Ци и Сосредоточенность: каждый приём своей строкой, со своей ценой
  function focusRes(c) { return resDefs(c).find(function (r) { return /^(ki|focus)$/.test(r.id); }); }
  function turnFocus(c, i, st, off, inSheet) {
    var r = focusRes(c), left = r ? resParts(c, r, getResourceMax(r, c)).left : 0;
    return rulesMonkFocus(c).map(function (o, n) {
      var why = off ? "" : o[1] > left ? "Очки кончились, вернёт " + crRestoreLabel(r) + "." : rulesTurnNeed(c, st.eco, o[0], "", function (k) { return _weaponAt(c, k); });
      return "<div class='s2-ab tr-ab" + (off || why ? " is-spent" : "") + "'>" + (inSheet ? "<div class='s2-ab-n tr-plain'>" : "<button type='button' class='s2-ab-n' data-k='i:" + n + ":" + i + "' onclick='sheet2Ability(" + i + ")' title='Полное описание'>") + "<b>" + esc(o[0]) + "</b><span>" + esc(o[2]) + "</span>" +
        "<small" + (why ? " class='tr-why'>" + esc(why) : ">" + (o[1] ? "1\u00a0очко" + (inSheet ? "" : ", осталось " + left) : "Бесплатно")) + "</small>" + (inSheet ? "</div>" : "</button>") + "<button type='button' class='tr-go' data-k='f:" + n + "' onclick='sheet2TurnFocus(" + n + ")'" + (off || why ? " disabled" : "") + " aria-label='Применить: " + esc(o[0]) + "'>Применить</button></div>";
    }).join("");
  }
  window.sheet2TurnFocus = function (n) {
    var c = getCurrentChar(), o = c && rulesMonkFocus(c)[n], st = c && turnState(c), eco = st && battleEco(), r = c && focusRes(c);
    if (!o || (st && eco.bonus)) return;
    if (document.querySelector("#mob-sheet.active .ab-sheet")) closeMobSheet();
    if (st) {
      rulesTurnSpend(eco, "bonus");
      if (o[3]) eco.free = { n: o[3], un: 1 };
      if (rulesDashText(o[2])) { if (/или/.test(o[2])) eco.dashAsk = 1; else rulesTurnDash(eco, "bonus"); }
      turnSaved();
    }
    if (window.AppLog) AppLog.action("battle", "мой ход: " + o[0]);
    if (o[1] && r) spendResource(r.id, 1);
  };
  function turnAbWhy(c, a, st) {
    var left = turnLeft(c, a), once = a.use === "turn" && st.eco.once && st.eco.once["a:" + a.name], perTurn = a.res && a.res.restoreOn === "turn";
    return once || (perTurn && !left) ? "Уже применено в\u00a0этот ход." : st.eco.moved && abDo(c, a).still ? "Вы уже двигались в\u00a0этот ход." : a.use === "turn" && a.own && a.own.effect ? "Нет " + (a.own.effect.range === "ranged" ? "дальнобойного" : "рукопашного") + " оружия." : !left && abDo(c, a).k !== "flex" ? a.own ? ownEmpty(a.res) : "Кончилось, вернёт " + crRestoreLabel(a.res || a.from).replace(/\.$/, "") + "." : a.use === "bonus" && !a.own ? rulesTurnNeed(c, st.eco, a.cls ? a.cls.name : a.name, turnFeat(c, a), function (k) { return _weaponAt(c, k); }) || abCastWhy(c, abDo(c, a), st) : "";
  }
  function turnAbility(c, a, i, st, off) {
    if (a.cls && /^(Ци|Сосредоточенность монаха)$/.test(a.cls.name)) return turnFocus(c, i, st, off);
    var left = turnLeft(c, a), max = a.res ? getResourceMax(a.res, c) : 0, key = "a:" + a.name;
    var perTurn = a.res && a.res.restoreOn === "turn";
    var lim = a.res && !perTurn && max !== 99 ? (a.res.isPool ? "в\u00a0запасе " : "осталось ") + left + " из\u00a0" + max + ", " + crRestoreLabel(a.res) : abLimit(c, a);
    var why = off ? "" : turnAbWhy(c, a, st);
    var dead = !!(off || why), id = "sheet2TurnUse(" + i + ",this)", ctl;
    var fx = abFx(c, a, abDo(c, a)), live = !!fx;
    if (fx) { why = ""; dead = false; ctl = "<button type='button' class='tr-go' data-k='" + esc(key) + "' onclick=\"sheet2AbilityOff('" + esc(fx) + "')\" aria-label='" + esc((a.res && a.res.effectOff) || "Закончить: " + a.name) + "'>Закончить</button>"; }
    else if (a.res && a.res.portent) { var p = resParts(c, a.res, max); ctl = p.ctl; }
    else ctl = (a.res && a.res.isPool && !dead && abDo(c, a).k === "tell" ? "<input type='number' class='tr-n' min='1' max='" + left + "' value='" + Math.min(5, left) + "' inputmode='numeric' onfocus='this.select()' aria-label='Сколько потратить: " + esc(a.name) + "'>" : "") +
      "<button type='button' class='tr-go' data-k='" + esc(key) + "' onclick='" + id + "'" + (dead ? " disabled" : "") + " aria-label='Применить: " + esc(a.name) + "'>Применить</button>";
    return "<div class='s2-ab tr-ab" + (dead ? " is-spent" : "") + "'><button type='button' class='s2-ab-n' data-k='i:" + esc(a.name) + "' onclick='sheet2Ability(" + i + ")' title='Полное описание'><b>" + esc(a.name) + "</b>" +
      (a.note ? "<span>" + esc(lim ? a.note.replace(/\s*\(\d+\s+раз[^)]*\)/, "") : a.note) + "</span>" : "") + (live ? "<small class='ab-live'>Действует</small>" : why ? "<small class='tr-why'>" + esc(why) + "</small>" : lim ? "<small>" + esc(lim) + "</small>" : "") + "</button>" + ctl + "</div>" +
      (a.res && a.res.portent && !dead ? resParts(c, a.res, max).acts : "");
  }
  // Общее действие: строка раскрывается, внутри правило и кнопки, которые тратят свечу
  function turnCommon(c, st, key, name, text, off, why) {
    var is24 = c.edition === "2024", k = key + ":" + name, open = turnOpen === k, dead = !!(off || why), num = "";
    var sk = (is24 && TURN_SKILLS["2024|" + name]) || TURN_SKILLS[name] || [];
    var list = sk.map(function (n) { var i = skills.findIndex(function (s) { return s.name.indexOf(n) === 0; }); return { n: skills[i].name, i: i, v: rulesSkillBonus(c, i, c.level || 1, !!(c.skills && c.skills[i])) }; });
    var best = list.slice().sort(function (a, b) { return b.v - a.v; })[0];
    if (best) num = best.n + " " + fm(best.v);
    if (name === "Рывок") num = "+" + turnSpeed(c) + "\u00a0фт";
    if (is24 && /^(Захват|Толчок)$/.test(name)) num = "СЛ\u00a0" + (8 + (rulesMartialArtsDie(c) ? Math.max(rulesStatMod(c, "str"), rulesStatMod(c, "dex")) : rulesStatMod(c, "str")) + getProficiencyBonus(c.level || 1));
    if (is24 && name === "Засада") num += ", СЛ\u00a015";
    var hit = key === "instead", arg = "'" + key + "','" + esc(name) + "'";
    var btns = list.length ? list.map(function (s) { return "<button type='button' class='s2-btn' data-k='" + esc(k + s.n) + "' data-t='" + esc(name) + "' data-v='" + fm(s.v) + "' data-b='" + s.n + "' onclick=\"sheet2TurnDo(this," + arg + "," + s.i + ")\"" + (dead ? " disabled" : "") + ">" + s.n + " " + fm(s.v) + "</button>"; }).join("")
      : "<button type='button' class='s2-btn' data-k='" + esc(k) + "!' onclick=\"sheet2TurnDo(this," + arg + ")\"" + (dead ? " disabled" : "") + ">" + (hit ? "Потратить удар" : key === "react" ? "Потратить реакцию" : key === "bonus" ? "Потратить бонусное" : "Потратить действие") + "</button>";
    return "<div class='tr-act" + (open ? " is-open" : "") + (dead ? " is-off" : "") + "'><button type='button' class='tr-act-n" + (open ? " is-open" : "") + "' data-k='" + esc(k) + "' aria-expanded='" + open + "' onclick=\"sheet2TurnFold(this.getAttribute('data-k'))\"><b>" + esc(name) + "</b><em>" + esc(num) + "</em><span class='disc-diamond' aria-hidden='true'></span></button>" +
      (open ? "<div class='tr-act-x'><p>" + esc(text) + "</p>" + (why && !off ? "<p class='tr-why'>" + esc(why) + "</p>" : "") + "<div class='s2-acts'>" + btns + "</div></div>" : "") + "</div>";
  }
  function dmText(c, key) {
    return (DM_REF_TEXT[c.edition === "2024" ? "2024" : "2014"] || {})[key] || DM_REF_TEXT["2014"][key] || [];
  }
  function turnWeapons(c) {
    var out = (c.weapons || []).map(function (w, i) { return { w: w, i: i }; }).filter(function (x) { return x.w && x.w.name; });
    if (typeof _unarmedStrike === "function") out.push({ w: _unarmedStrike(c), i: UNARMED_WEAPON_INDEX });
    return out;
  }
  function weaponActs(c) {
    return "<div class='s2-acts'><button type='button' class='s2-link' onclick='openWeaponModal()'>+ Добавить оружие</button>" +
      ((c.weapons || []).length ? "<button type='button' class='s2-link' onclick='sheet2WeaponsEdit()'>" + (document.body.classList.contains("rd-wpn-edit") ? "Скрыть правку" : "Правка и\u00a0мастерство") + "</button>" : "") + "</div>";
  }
  function hasCleave(c, w) { return isWeaponMastered(c, w) && (getWeaponMasteryProp(c, w) || {}).id === "cleave"; }
  function offhand(c, eco, i, light) {
    var w = c.weapons[i], p = isWeaponMastered(c, w) ? getWeaponMasteryProp(c, w) : null;
    return rulesOffhandState(c, eco, i, light.indexOf(i) !== light.lastIndexOf(i), !!p && p.id === "nick");
  }
  // БОЙ-7б: заклинания под своей свечой. quick — «Ускоренное заклинание»: те, что за действие, бонусным
  var SPELL_SAVE = { str: "Силы", dex: "Ловкости", con: "Телосложения", int: "Интеллекта", wis: "Мудрости", cha: "Харизмы" };
  function isFreeOpt(o) { return o.type !== "slot" && o.type !== "pact"; }
  function sumDice(f) { // 8к6+1к6+1к6 → 10к6
    var by = {}, order = [], rest = 0;
    if (!/^[\dк+\-]+$/.test(f)) return f;
    (f.match(/[+-]?[^+-]+/g) || []).forEach(function (p) {
      var m = p.match(/^\+?(\d+)к(\d+)$/);
      if (!m) { rest += parseInt(p, 10) || 0; return; }
      if (!by[m[2]]) { by[m[2]] = 0; order.push(m[2]); }
      by[m[2]] += +m[1];
    });
    return (order.map(function (d) { return by[d] + "к" + d; }).join("+") + (rest ? fm(rest) : "")).replace(/^\+/, "");
  }
  /** Числа заклинания на ячейке lvl: [короткое число, строка] */
  function spellNums(c, s, opt) {
    var d = typeof resolveSpellEffect === "function" ? resolveSpellEffect(s) : null, lvl = opt ? opt.level : s.level || null;
    if (!d) return ["", ""];
    var x = d.damage || d.debuff || {}, atk = castSpellAttackMod(c, s), out = [], f = "";
    if (d.damage) { f = damageFormulaFor(d.damage, s.level || 0, lvl, c.level || 1); if (f && d.damage.addSpellMod) f += fm(castStatMod(c, s)); }
    if (f) out.push("урон " + sumDice(f));
    if (x.save) out.push("спасбросок " + SPELL_SAVE[x.save] + (d.damage && d.damage.halfOnSave ? ", при\u00a0успехе половина" : ""));
    if (d.heal && d.heal.formula) {
      f = scaleFormula(d.heal.formula, d.heal.upcast, s.level || 0, lvl);
      var m = (d.heal.addSpellMod ? castStatMod(c, s) : 0) + rulesHealBonus(c, lvl || 0, !!opt && !isFreeOpt(opt));
      out.push("лечение " + sumDice(f + (m ? fm(m) : "")));
    }
    var t = out.join(", ");
    return [x.attack ? fm(atk) : x.save ? "СЛ\u00a0" + (!isMulticlass(c) && c.spells.dc || 8 + atk) : "", t ? t.charAt(0).toUpperCase() + t.slice(1) + "." : ""];
  }
  function turnOwn(st) { return st.mine && !st.solo; }
  function spellWhy(c, st, s, quick) {
    var opts = s.level ? _castableSlotOptions(c, s) : [];
    return rulesTurnCastReason(c, st.eco, s, { quick: quick, free: !s.level || opts.some(isFreeOpt), own: turnOwn(st) }) || (s.level && !opts.length ? "Нет свободных ячеек." : "");
  }
  // same — причина, общая для всего круга: она уже стоит в его заголовке
  function spellRow(c, st, s, off, quick, same) {
    var opts = s.level ? _castableSlotOptions(c, s) : [], free = !s.level || opts.some(isFreeOpt), why = off ? "" : spellWhy(c, st, s, quick);
    var num = spellNums(c, s, opts[0]), dead = !!(off || why), conc = /концентрац/i.test(s.duration || ""), arg = _spellIdArg(s.id);
    var one = opts.length === 1 && !free ? opts[0] : null;
    var info = [String(s.range || "").replace(/(\d) (?=фт|м)/g, "$1\u00a0"), conc ? (c.concentration === s.name ? "концентрация держится" : "концентрация") : "", s.level && free ? "можно без\u00a0ячейки" : "",
      one && one.level > s.level ? "ячейка " + one.level + "\u00a0уровня" : "", one && one.free === 1 ? "последняя ячейка" : ""].filter(Boolean).join(" · ");
    // есть числа — всё одной строкой, иначе описание и дальность под ним
    var line = num[1] ? num[1].replace(/\.$/, "") + (info ? " · " + info.charAt(0).toLowerCase() + info.slice(1) : "") : rulesShortNote(s.desc);
    var stop = !dead && conc && c.concentration && c.concentration !== s.name ? "Прервёт «" + c.concentration + "»." : "";
    var k = (quick ? "q" : "") + s.id, open = !dead && turnOpen === "cast:" + k;
    return "<div class='s2-ab tr-ab tr-sp" + (dead ? " is-spent" : "") + "'><button type='button' class='s2-ab-n' data-k='si:" + (quick ? "q" : "") + esc(s.id) + "' onclick='sheet2SpellInfo(" + arg + ")' title='Полное описание'><b>" + esc(s.name) + (num[0] ? " <em>" + num[0] + "</em>" : "") + "</b><span>" + esc(line) + "</span>" +
      (info && !num[1] ? "<small>" + esc(info) + "</small>" : "") + (why && !same || stop ? "<small class='tr-why" + (stop ? " tr-stop" : "") + "'>" + esc(stop || why) + "</small>" : "") + "</button>" +
      "<button type='button' class='tr-go' data-k='s:" + (quick ? "q" : "") + esc(s.id) + "' onclick='sheet2Cast(this," + arg + (quick ? ",1" : "") + ")'" + (dead ? " disabled" : opts.length > 1 ? " aria-expanded='" + open + "'" : "") + " data-t='Атака: " + esc(s.name) + "' data-v='" + esc(num[0]) + "' data-b='" + esc(num[1]) + "' aria-label='" + (open ? "Отмена" : "Наложить") + ": " + esc(s.name) + "'>" + (open ? "Отмена" : "Наложить") + "</button></div>" + (open ? slotPick(c, s, quick) : "");
  }
  // Выбор ячейки под строкой заклинания: что даст каждая и сколько их осталось
  var OPT_NAME = { pact: "Договор", arcanum: "Арканум", featfree: "Без\u00a0ячейки", mastery: "Без\u00a0ячейки", signature: "Без\u00a0ячейки" };
  function castNoSlots(c, st, s) {
    var casts = (st.eco.once && st.eco.once.casts) || [];
    return c.edition === "2024" && !(rulesSpellTurnKey(s) === "reaction" && !turnOwn(st)) && casts.some(function (x) { return x.s; });
  }
  function slotPick(c, s, quick) {
    var noSlots = castNoSlots(c, turnState(c), s);
    var opts = _castableSlotOptions(c, s).filter(function (o) { return !noSlots || isFreeOpt(o); });
    var gives = opts.map(function (o) { return spellNums(c, s, o)[1].replace(/, при\u00a0успехе половина|спасбросок [А-Яа-я]+|\.$/gi, "").replace(/^[, ]+|[, ]+$/g, ""); });
    // числа не растут — вместо них один раз текст усиления
    var flat = opts.some(function (o) { return o.level > s.level; }) && gives.every(function (g) { return g === gives[0]; });
    return "<div class='tr-slots' role='group' aria-label='Ячейка: " + esc(s.name) + "'>" + (flat ? "<p>" + esc(s.higherLevel || "Усиления на\u00a0старших ячейках в\u00a0описании нет.") + "</p>" : "") + opts.map(function (o, i) {
      var n = spellNums(c, s, o), what = gives[i];
      return "<button type='button' class='tr-slot' data-k='o:" + (quick ? "q" : "") + esc(s.id) + o.type + o.level + "' data-t='Атака: " + esc(s.name) + "' data-v='" + esc(n[0]) + "' data-b='" + esc(n[1]) + "' onclick='sheet2Cast(this," + _spellIdArg(s.id) + "," + (quick ? 1 : 0) + ",\"" + o.type + "\"," + o.level + ")'>" +
        "<b>" + (OPT_NAME[o.type] ? OPT_NAME[o.type] + (isFreeOpt(o) && o.type !== "arcanum" ? "" : ", " + o.level + "\u00a0уровень") : o.level + "\u00a0уровень") + "</b>" + (what ? "<span>" + esc(what) + "</span>" : "") + (o.free === "∞" ? "" : "<small>осталось " + o.free + "</small>") + "</button>";
    }).join("") + "</div>";
  }
  function slotsLeft(c, lvl) {
    var sp = c.spells, max = (sp.slots || {})[lvl] || 0, out = [];
    if (max) out.push("ячейки: " + Math.max(0, max - ((sp.slotsUsed || {})[lvl] || 0)) + " из\u00a0" + max);
    if (sp.pactSlots && sp.pactLevel >= lvl) out.push("договор " + sp.pactLevel + "\u00a0ур.: " + Math.max(0, sp.pactSlots - (sp.pactUsed || 0)) + " из\u00a0" + sp.pactSlots);
    return out.join(" · ");
  }
  function turnFold(key, n, html) {
    return "<details class='s2-ab-more'" + (turnAll[key] ? " open" : "") + " ontoggle=\"sheet2TurnAll('" + key + "',this.open)\"><summary><i class='s2-ab-sh'>Показать</i><i class='s2-ab-hd'>Скрыть</i> <span>" + n + "</span></summary>" + html + "</details>";
  }
  function quickPts(c) {
    var has = [].concat(ccGetStored(c, "Чародей", "metamagic") || []).indexOf("quickened") !== -1;
    var r = has && resDefs(c).find(function (x) { return x.id === "sorcery_points"; });
    return r ? resParts(c, r, getResourceMax(r, c)).left : -1;
  }
  // Уже наложенное бьёт снова: «Горящий клинок», «Духовное оружие» — на вкладке той свечи, которой платят
  function turnAtNow() { return battleTurnAt(); }
  // Метка и Сглаз без цели: враг упал, на нового ещё не перенесли
  function marksDown(c) { return ["hunters_mark", "hex"].map(function (id) { return (c.effects || []).indexOf(id) !== -1 ? rulesMarkDown(c, id) : null; }).filter(Boolean); }
  function markWhy(c, st, i) { return rulesMarkWait(c, i, turnAtNow()) || rulesTurnGate(c, st.eco, { kind: "repeat", key: "bonus", name: "", mine: st.mine }).why || ""; }
  window.sheet2MarkMove = function (id) {
    var c = getCurrentChar(), st = c && turnState(c), i = st && marksDown(c).find(function (x) { return x.id === id; });
    if (!i || markWhy(c, st, i)) return;
    turnUndo.begin("перенос «" + i.spellName + "»", function () {
      var d = getSpellEffect(i.spellName, i.source);
      delete i.down;
      saveToLocal();
      sheet2TurnMark(c, { kind: "repeat", key: "bonus", name: i.spellName });
      if (window.AppLog) AppLog.action("battle", "«" + i.spellName + "» перенесено на\u00a0нового врага");
      if (d && d.debuff) offerCastDebuffToBattle(i.spellName, d.debuff, { castId: i.id, maxTargets: 1 });
    });
  };
  function markLine(c) {
    var st = turnState(c);
    return st ? marksDown(c).map(function (i) {
      return "<p class='tr-hit tr-mark tr-hit-k'>Враг упал. «" + esc(i.spellName) + "» перенесите на\u00a0нового бонусным действием" + (rulesMarkWait(c, i, turnAtNow()) ? " в\u00a0следующий ход" : "") + ".</p>";
    }).join("") : "";
  }
  function turnRepeats(c, st, key, off) {
    var rows = (key !== "bonus" ? [] : marksDown(c)).map(function (i) {
      var why = off ? "" : markWhy(c, st, i), dead = !!(off || why);
      return "<div class='s2-ab tr-ab tr-sp" + (dead ? " is-spent" : "") + "'><div class='s2-ab-n tr-plain'><b>" + esc(i.spellName) + "</b><span>Цель упала, выберите новую. Ячейка не\u00a0нужна.</span>" + (why ? "<small class='tr-why'>" + esc(why) + "</small>" : "") +
        "</div><button type='button' class='tr-go' data-k='mm:" + i.id + "' onclick='sheet2MarkMove(" + i.id + ")'" + (dead ? " disabled" : "") + " aria-label='Перенести: " + esc(i.spellName) + "'>Перенести</button></div>";
    }).join("") + (c.activeSpellEffects || []).map(function (i) {
      var d = i.repeat && getSpellEffect(i.spellName, i.source), r = d && d.repeat;
      if (!r || rulesRepeatTurnKey(r) !== key) return "";
      var why = off ? "" : rulesTurnGate(c, st.eco, { kind: "repeat", key: key, name: i.spellName, later: r.later, mine: st.mine }).why || "", dead = !!(off || why);
      var s = ((c.spells && c.spells.mySpells) || []).find(function (x) { return x.name === i.spellName; });
      var atk = castSpellAttackMod(c, i.spellName), num = r.attack ? fm(atk) : r.save ? "СЛ\u00a0" + (!isMulticlass(c) && c.spells.dc || 8 + atk) : "", mod = r.addSpellMod ? castStatMod(c, i.spellName) : 0;
      var dmg = "Урон " + sumDice((i.repeatFormula || r.formula) + (mod ? fm(mod) : "")) + (r.save ? ", спасбросок " + SPELL_SAVE[r.save] + (r.halfOnSave ? ", при\u00a0успехе половина" : "") : ""), act = r.attack ? "Атаковать" : "Бросить урон";
      return "<div class='s2-ab tr-ab tr-sp" + (dead ? " is-spent" : "") + "'>" + (s ? "<button type='button' class='s2-ab-n' data-k='ri:" + i.id + "' onclick='sheet2SpellInfo(" + _spellIdArg(s.id) + ")' title='Полное описание'>" : "<div class='s2-ab-n tr-plain'>") +
        "<b>" + esc(i.spellName) + (num ? " <em>" + num + "</em>" : "") + "</b><span>" + esc(dmg) + "</span>" + (why ? "<small class='tr-why'>" + esc(why) + "</small>" : "") + (s ? "</button>" : "</div>") +
        "<button type='button' class='tr-go' data-k='r:" + i.id + "' onclick='sheet2Repeat(this," + i.id + ")'" + (dead ? " disabled" : "") + " data-t='Атака: " + esc(i.spellName) + "' data-v='" + esc(num) + "' data-b='" + esc(dmg) + "' aria-label='" + act + ": " + esc(i.spellName) + "'>" + act + "</button></div>";
    }).join("");
    return rows ? "<h4>Уже наложено</h4>" + rows : "";
  }
  window.sheet2Repeat = function (el, id) { anchor = el; castRepeatDamage(id); anchor = null; };
  function turnSpells(c, st, key, off, quick) {
    var list = ((c.spells && c.spells.mySpells) || []).filter(function (s) { return rulesSpellTurnKey(s) === key && (!s.level || isSpellPrepared(c, s.id)); });
    if (!list.length) return "";
    var by = {}, pts = quick ? quickPts(c) : 0, ptsName = c.edition === "2024" ? "очка чародейства" : "единицы чародейства", shut = off, block = off ? "" : rulesCastBlock(c), h = "";
    if (quick && pts < 2 && !shut) { shut = true; block = block || "Нужно 2\u00a0" + ptsName + ", осталось " + pts + "."; }
    list.forEach(function (s) { var l = s.level || 0; (by[l] = by[l] || []).push(s); });
    Object.keys(by).sort(function (a, b) { return a - b; }).forEach(function (l) {
      var left = +l ? slotsLeft(c, +l) : "", whys = shut || block ? [] : by[l].map(function (s) { return spellWhy(c, st, s, quick); });
      var same = whys.length && whys[0] && whys.every(function (w) { return w === whys[0]; }) ? whys[0] : "";
      var note = same === "Нет свободных ячеек." && left ? "" : same; // «0 из 4» уже в заголовке
      if (!+l && !shut && !block && !quick && !same && by[l].every(function (s) { return rulesCantripSwap(c, st.eco, s); })) note = "Вместо одного удара.";
      h += "<div class='tr-lvl'><b>" + (+l ? l + "\u00a0уровень" : "Заговоры") + "</b>" + (left ? "<span>" + left + "</span>" : "") + "</div>" + (note ? "<p class='tr-why'>" + esc(note) + "</p>" : "") + by[l].map(function (s) { return spellRow(c, st, s, shut || !!block, quick, same); }).join("");
    });
    var live = !shut && !block && list.some(function (s) { return !rulesTurnCastReason(c, st.eco, s, { quick: quick, free: true, own: turnOwn(st) }); });
    return "<h4>" + (quick ? "Ускоренное заклинание" : "Заклинания") + "</h4>" + (quick && !block ? "<p class='s2-kv'>Заклинания за\u00a0действие, но\u00a0бонусным действием\u00a0· 2\u00a0" + ptsName + ", осталось " + pts + ".</p>" : "") + (block ? "<p class='s2-kv'>" + esc(block) + "</p>" : "") +
      (list.length > 2 && (quick || (key !== "reaction" && !live)) ? turnFold(quick ? "quick" : "spell-" + key, list.length, h) : h) + (quick ? "" : MAGIC_LINK);
  }
  var MAGIC_LINK = "<p class='s2-kv tr-magic'><button type='button' class='s2-link' onclick=\"switchTab('spells',null)\">Все заклинания</button>: подготовка, ритуалы, долгие.</p>";
  window.sheet2SpellInfo = function (id) {
    var c = getCurrentChar(), s = c && c.spells.mySpells.find(function (x) { return x.id === id; });
    if (!s) return;
    infoScreen(c, s.name, [s.level ? s.level + "\u00a0уровень" : "заговор", s.school, s.time, s.range, s.duration].filter(Boolean), s.desc + (s.higherLevel ? " На\u00a0больших уровнях: " + s.higherLevel : ""));
  };
  window.sheet2Cast = function (el, id, quick, type, level) {
    var c = getCurrentChar(), s = c && c.spells.mySpells.find(function (x) { return x.id === id; }), st = c && turnState(c);
    if (!s || !st) return;
    var free = !s.level || _castableSlotOptions(c, s).some(isFreeOpt);
    if (rulesTurnReason(c, st.eco, quick ? "bonus" : rulesSpellTurnKey(s), st.mine) || rulesTurnCastReason(c, st.eco, s, { quick: !!quick, free: free, own: turnOwn(st) }) || (quick && quickPts(c) < 2)) return;
    var d = resolveSpellEffect(s), key = "cast:" + (quick ? "q" : "") + id;
    if (!type && turnOpen === key) { sheet2TurnFold(key); return; }
    castSpell(id, {
      quick: !!quick,
      noSlots: castNoSlots(c, st, s),
      slot: type ? { type: type, level: level } : null,
      choose: function () { sheet2TurnFold(key); },
      before: function () { if (d && !d.variants && d.damage && d.damage.attack) anchor = el; }
    });
    anchor = null; // окно режима не открылось — не держать кнопку до чужого броска
  };
  window.sheet2CastNoSlots = function (c, s) { var st = turnState(c); return !!st && castNoSlots(c, st, s); };
  // ХОД-1: сторож хода. true — можно; иначе вопрос, и go(ответ) повторит нажатие
  window.sheet2TurnAllow = function (c, what, go, pass) {
    var st = turnState(c);
    if (!st || pass === "force") return true;
    what.mine = st.mine;
    what.own = turnOwn(st);
    if (what.off) what.state = offhand(c, st.eco, what.index, _twfWeapons(c, (c.inventory && c.inventory.weapon) || []));
    if (what.weapon) what.cleave = hasCleave(c, what.weapon);
    var g = rulesTurnGate(c, st.eco, what), ask = g.ask === pass ? "" : g.ask;
    if (g.by && what.kind === "attack") what.by = g.by;
    if (g.key) what.key = g.key;
    if (!g.why && !ask) return true;
    var el = anchor, again = function (p) { anchor = el; go(p); anchor = null; };
    anchor = onPick = null;
    var q = g.why ? [what.title, g.why, "Всё равно: мастер разрешил", function () { again("force"); }]
      : ask === "react" && what.kind === "cast" ? ["Наложить реакцией?", "Сейчас ходит " + st.who + ". В\u00a0чужой ход так накладывают подготовленное заклинание или\u00a0вместо удара вдогонку.", "Да, реакцией", function () { again("react"); }]
      : ask === "react" ? ["Ударить реакцией?", "Сейчас ходит " + st.who + ". В\u00a0чужой ход можно ударить только реакцией.", "Да, реакцией", function () { again(); }]
      : ask === "own" ? ["Враг убегает от\u00a0вас?", "Сейчас ваш ход, а\u00a0удар вдогонку обычно бывает в\u00a0чужой. Он потратит реакцию.", "Да, реакцией", function () { again("own"); }]
      : [g.used ? "Был ещё один удар?" : "Удар уже был?", (g.used ? g.used + " " : "Броска атаки в\u00a0листе не\u00a0было. ") + "Если вы бросали кубик на\u00a0столе и\u00a0попали, засчитайте удар: " + (what.weapon ? what.weapon.name : what.title) + ".", "Засчитать удар", function () {
        var cur = getCurrentChar();
        if (cur !== c) return;
        turnUndo.begin(what.title + ", урон", function () {
        sheet2TurnMark(c, what.off ? { kind: "offhand", index: what.index, off: 1, state: what.state } : { kind: "attack", index: what.index, weapon: what.weapon, by: g.by });
        again();
        });
      }];
    showConfirmModal(q[0], q[1], q[3], q[2], { danger: false, cancelLabel: "Не\u00a0надо", altLabel: "Бой уже кончился", onAlt: function () { endBattle(); render(); again(); } });
    return false;
  };
  // Сделано: погасить свечу и запомнить удар. pass «force» — мастер разрешил, свечи не трогаем
  window.sheet2TurnMark = function (c, what, pass) {
    var st = turnState(c);
    if (!st) return;
    var eco = battleEco(), free = pass === "force", k = what.kind, key = what.key, by = what.by, p = eco.pend, strike = by === "free" ? (eco.free && eco.free.feat) || "" : by || "";
    var once = function (id) { if (!eco.once) eco.once = {}; eco.once[id] = 1; };
    // урон или Кару взяли, не ответив на вопрос, — значит, попали
    if (p && rulesHitOpen(p) && p.n !== 1 && (k === "repeat" ? key === "hit" && (!p.sp || (what.melee && p.sp.me)) : /^(damage|smite|strike)$/.test(k) && p.i === what.index && (k !== "damage" || !p.off === !what.off))) p.out = "hit";
    if (k === "attack" || k === "offhand") {
      if (!free) rulesTurnStrike(c, eco, { off: k === "offhand", state: what.state, by: by, weapon: what.weapon, index: what.index });
      eco.pend = { i: what.index, off: what.off ? 1 : 0, by: strike };
      if (eco.rip) { eco.pend.rip = eco.rip; delete eco.rip; } // кость «Ответного удара» — только этому удару
      delete eco.say;
    } else if (k === "damage" || k === "smite") {
      if (p && p.i === what.index && (k === "smite" || !p.off === !what.off)) p[k === "damage" ? "d" : "s"] = 1;
    } else if (k === "strike") once("divine-strike");
    else if (k === "repeat" && key === "hit") { if (p && (!p.sp || (what.melee && p.sp.me))) (p.r = p.r || {})[what.name] = 1; }
    else if (free || !key) return;
    else if (key === "hit") rulesTurnHit(c, eco, { unarmed: true }, null);
    else if (k === "item" && what.spell) rulesTurnCast(c, eco, what.spell, "", { scroll: true, key: key, own: what.own, mine: what.mine });
    else rulesTurnSpend(eco, key);
    var candle = !free && (k === "attack" || k === "offhand" || k === "item" || k === "repeat");
    if (candle) turnWait();
    turnSaved(!candle);
  };
  // Чем оплачен удар, к которому бросают урон: у древка и «Прорубания» урон свой
  window.sheet2StrikeBy = function (c, index) {
    var st = turnState(c), p = st && st.eco.pend;
    return p && p.i === index && !p.off ? p.by || "" : "";
  };
  // Кара 2024 — заклинание бонусным действием: "" — можно
  // slot — платим ячейкой, даже если «Удар паладина» (2024) ещё не потрачен
  window.sheet2SmiteWhy = function (c, slot) {
    var st = c.edition === "2024" ? turnState(c) : null, s = { level: 1, time: "1 бонусное действие" };
    return st ? rulesTurnReason(c, st.eco, "bonus", st.mine) || rulesTurnCastReason(c, st.eco, s, { own: turnOwn(st), free: !slot && _smiteFree(c) > 0 }) : "";
  };
  // Наложено откуда угодно (здесь, «Магия», быстрые ячейки): свеча гаснет сама
  window.sheet2SpellDone = function (c, s, slot, turn) {
    var st = turnState(c), quick = !!(turn && turn.quick);
    if (!st || !rulesSpellTurnKey(s) || (turn && turn.force)) return;
    turnOpen = "";
    if (turn && turn.react) {
      rulesTurnSpend(battleEco(), "reaction");
      delete battleEco().ready;
      turnWait();
      return turnSaved();
    }
    rulesTurnCast(c, battleEco(), s, slot && slot.type, { quick: quick, own: turnOwn(st), mine: st.mine });
    turnWait();
    turnSaved();
    if (quick) spendResource("sorcery_points", 2);
  };
  function turnPanel(c, st, abs, off) {
    var h = [], lvl = c.level || 1, eco = st.eco, sel = turnSel, busy = sel === "action" && eco.hits > 0;
    var fist = off ? "" : rulesTurnHitReason(c, eco, { unarmed: true }, null);
    var abil = function (use, dead) {
      var rows = [];
      abs.forEach(function (a, i) { if (a.use === use && a.name !== "Дополнительная атака") rows.push(turnAbility(c, a, i, st, abInstead(a) ? off || !!fist : dead)); });
      return rows.length ? "<h4>Умения</h4>" + rows.join("") : "";
    };
    if (sel !== "reaction") h.push(turnRepeats(c, st, sel, off));
    if (sel === "action") {
      // у полного заклинателя главное — заклинания, у остальных — оружие
      var spells = turnSpells(c, st, "action", off), first = charCasterLevel(c).casters.some(function (x) { return x.type === "full" || x.type === "pact"; }) && rulesTurnHitLimit(c) < 2;
      if (first && spells) h.push(spells, "</div><div>");
      h.push("<h4>Оружие</h4>");
      turnWeapons(c).forEach(function (x) {
        var why = off ? "" : rulesTurnHitReason(c, eco, x.w, x.i), more = (off || why) && st.mine && !rulesTurnBlock(c) ? rulesTurnSpareHit(c, eco, { weapon: x.w, index: x.i, cleave: hasCleave(c, x.w) }) : "";
        // удар сверх Атаки: строка живёт и с погасшей свечой
        if (more === "cleave" || more === "haste") h.push(atkRow(c, x.w, x.i, lvl, { kind: more, note: more === "cleave" ? "«Прорубание»: вторая цель рядом с\u00a0первой." : "Ещё удар от\u00a0«Ускорения»." }));
        else h.push(atkRow(c, x.w, x.i, lvl, { kind: "action", off: !!off, why: why }));
      });
      h.push(dmText(c, "instead").map(function (r) { return turnCommon(c, st, "instead", r[0], r[1], off, fist); }).join(""));
      h.push(abil("act", off || busy), first && spells ? "" : "</div><div>" + spells);
      var common = dmText(c, "act").filter(function (r) { return !/^(Атака|Магия|Сотворение заклинания)$/.test(r[0]); })
        .map(function (r) { return turnCommon(c, st, "act", r[0], r[1], off || busy); });
      // выбрать уже нельзя — список свёрнут
      h.push("<h4>Общие действия</h4>" + (off || busy ? turnFold("act", common.length, common.join("")) : common.join("")));
    } else if (sel === "bonus") {
      var inv = c.inventory && Array.isArray(c.inventory.weapon) ? c.inventory.weapon : [], light = _twfWeapons(c, inv);
      var h1 = [];
      if (eco.free && eco.free.n > 0) h1.push("<h4>Удары умением: ещё " + eco.free.n + "</h4>" + turnWeapons(c).filter(function (x) { return rulesTurnFreeFits(eco, x.w); }).map(function (x) {
        return atkRow(c, x.w, x.i, lvl, { kind: "free", off: !!rulesTurnBlock(c) });
      }).join(""));
      if (light.length > 1) h1.push("<h4>Вторая рука</h4>" + light.filter(function (i, n) { return light.indexOf(i) === n; }).map(function (i) {
        // приём «Выпад» бьёт и без бонусного действия — строка живёт, даже когда свеча погасла
        var o = offhand(c, eco, i, light), shut = !!off && !(o.free && !o.why && st.mine && !rulesTurnBlock(c));
        return atkRow(c, c.weapons[i], i, lvl, { kind: "bonus", off: shut, why: shut ? "" : o.why, note: o.free && !o.why ? "Приём «Выпад»: бонусное действие не\u00a0тратится." : light.indexOf(i) !== light.lastIndexOf(i) ? "Второе такое\u00a0же." : "" });
      }).join(""));
      h.push(h1.join(""), turnSpells(c, st, "bonus", off), quickPts(c) >= 0 ? turnSpells(c, st, "action", off, true) : "", "</div><div>", abil("bonus", off));
      var potion = dmText(c, "bonus").filter(function (r) { return r[0] === "Зелье"; }).map(function (r) { return turnCommon(c, st, "bonus", r[0], r[1], off); }).join("");
      if (potion) h.push("<h4>Предметы</h4>" + potion);
      if (!h.join("").replace("</div><div>", "")) h.push("<p class='s2-kv'>Ваш персонаж пока не\u00a0умеет ничего бонусным действием.</p>");
    } else {
      h.push("<h4>Провоцированная атака</h4>");
      turnWeapons(c).filter(function (x) { return !rulesWeaponIsRanged(x.w); }).forEach(function (x) { h.push(atkRow(c, x.w, x.i, lvl, { kind: "reaction", off: !!off })); });
      h.push("</div><div>", turnSpells(c, st, "reaction", off), abil("react", off));
      var rd = dmText(c, "react").find(function (r) { return r[0] === "Подготовленное действие"; });
      if (rd && eco.ready) h.push("<h4>Подготовка</h4>" + turnCommon(c, st, "react", rd[0], rd[1], off));
    }
    if (((c.spells && c.spells.mySpells) || []).length && h.join("").indexOf(MAGIC_LINK) === -1) h.push(MAGIC_LINK);
    return "<div class='tr-panel' role='tabpanel'><div>" + h.join("") + "</div></div>";
  }
  function turnOnce(c, st, abs) {
    var block = rulesTurnBlock(c), once = st.eco.once || {}, seen = {}, rows = [], skip = {};
    turnWeapons(c).forEach(function (x) { rulesWeaponExtras(c, x.w).forEach(function (e) { if (e.group === "turn" && !seen[e.id]) { seen[e.id] = 1; skip[e.own ? e.id : TURN_EXTRA[e.id]] = 1; rows.push({ e: e }); } }); });
    var html = rows.map(function (r) {
      var e = r.e, last = st.eco.last, w = last == null ? null : _weaponAt(c, last);
      var fits = w && rulesWeaponExtras(c, w).some(function (x) { return x.id === e.id; });
      var toAtk = e.own && !e.dice && !e.damage, why = block ? block + "." : once[e.id] ? "Уже применено в\u00a0этот ход." : e.empty ? ownEmpty(ownRes(c, e.own)) : (e.second || e.id === "divine-strike") && !st.mine ? "Только в\u00a0свой ход." : e.second && !fits ? "Сначала ударьте оружием." : "";
      return "<div class='s2-ab tr-ab" + (why ? " is-spent" : "") + "'>" + (e.own ? "<button type='button' class='s2-ab-n' data-k='i:" + esc(e.name) + "' onclick=\"sheet2OwnInfo('" + esc(e.own.id) + "')\" title='Полное описание'>" : "<div class='s2-ab-n tr-plain'>") + "<b>" + esc(e.name) + (e.own ? " <em>" + ownGain(e) + "</em>" : e.dice ? " <em>+" + e.dice + "</em>" : "") + "</b>" + (e.own ? ownCond(e) ? "<span>" + esc(ownCond(e)) + "</span>" : "" : "<span>" + esc(e.note) + "</span>") + (why ? "<small class='tr-why'>" + esc(why) + "</small>" : e.on ? "<small>Добавится к\u00a0следующе" + (toAtk ? "й атаке" : "му броску урона") + ".</small>" : e.own && ownLeft(c, e.own) ? "<small>" + esc(ownLeft(c, e.own)) + "</small>" : "") + (e.own ? "</button>" : "</div>") +
        (e.second ? "<button type='button' class='tr-go' data-k='e:" + e.id + "' data-t='" + esc(w ? w.name : "") + " · вторая цель' data-v='" + (w ? fm(rulesWeaponMods(c, w, c.level || 1).attack) : "") + "' data-b='" + esc(e.name) + "' onclick=\"sheet2Strike(this," + (last == null ? -1 : last) + ",'" + e.id + "')\"" + (why ? " disabled" : "") + ">Атаковать</button>"
          : "<button type='button' class='tr-go" + (e.on ? " is-on" : "") + "' data-k='e:" + e.id + "' aria-pressed='" + e.on + "' onclick=\"sheet2TurnExtra('" + e.id + "'," + !e.on + ")\"" + (why ? " disabled" : "") + ">" + (e.on ? "Убрать" : toAtk ? "К\u00a0атаке" : e.own && e.attack ? "К\u00a0удару" : "К\u00a0урону") + "</button>") + "</div>";
    }).join("");
    abs.forEach(function (a, i) {
      if (a.use !== "turn" || (a.own ? skip["own:" + a.own.id] : Object.keys(skip).some(function (n) { return a.name.indexOf(n) === 0; }))) return;
      if (!a.own && !st.mine && rulesTurnOwnOnly(a.name, turnFeat(c, a))) return;
      html += turnAbility(c, a, i, st, !!block);
    });
    if (st.mine) html += turnItem(st, !!block);
    return html ? "<div class='tr-once'><h4>Раз в\u00a0ход</h4><div>" + html + "</div></div>" : "";
  }
  // Ход сменился — свечи и раскрытые строки начинают заново
  function turnSync(c, st) {
    var at = st.round + ":" + BATTLE_DATA.currentTurn + (st.wait ? "w" : "") + ":" + c.id;
    if (turnAt === at) return;
    if (turnAt.split(":")[2] !== String(c.id)) turnPhase = {};
    turnAt = at; turnSel = st.mine ? "action" : "reaction"; turnOpen = ""; leadAlt = false;
  }
  function turnBlock(c, st, abs) {
    turnSync(c, st);
    var why = rulesTurnReason(c, st.eco, turnSel, st.mine), left = rulesTurnHitLimit(c) - (st.eco.hits || 0), used = !!st.eco[turnSel];
    var line = why || (turnSel === "action" ? st.eco.hits ? "Идёт Атака." : left > 1 ? "Атака\u00a0— " + left + "\u00a0" + plu(left, "удар", "удара", "ударов") + "." : "Одно на\u00a0ход." : turnSel === "bonus" ? "Одно на\u00a0ход." : "Одна до\u00a0вашего хода.");
    var manual = rulesTurnBlock(c) || (turnSel !== "reaction" && !st.mine) ? "" : "<button type='button' class='s2-link' data-k='mark' onclick=\"toggleBattleEconomy('" + turnSel + "')\">" + (used ? "Зажечь снова" : "Потратить вручную") + "</button>";
    return "<div class='tr'><div class='tr-head" + (st.mine ? "" : " tr-other") + "'><h3 class='tr-t'>" + (st.mine ? "Мой ход" : "<span>Ходит " + esc(st.who) + "</span>") + " <small class='s2-kv'>раунд " + st.round + "</small></h3><button type='button' class='s2-btn" + (st.mine && !st.eco.action && !rulesTurnBlock(c) ? " tr-quiet" : "") + "' data-k='next' onclick='" + (st.wait ? "battleTurnBegin()" : "nextTurn()") + "'>" + (st.wait ? "Мой ход настал" : st.solo ? "Новый ход" : st.mine ? "Закончить ход" : "Дальше") + "</button></div>" +
      undoHtml() + hitHtml(c) + turnMove(c, st) + turnCandles(c, st) + "<div class='tr-line'><span>" + line + "</span>" + manual + "</div>" + turnPanel(c, st, abs, !!why) + turnOnce(c, st, abs) + "<div class='s2-acts'>" + leadLink("sheet2TurnView()", "Веди меня", "view") + "</div></div>";
  }
  // ── ХОД-8: «Ход по порядку» — одно дело на экране, остальное «Потом».
  // BATTLE_DATA.ask = { where, beyond, sub, down } — ответ на «Где враги?»; eco.plan.next — нажатый шаг, пока он не сделан
  var leadNow = null, leadAlt = false; // leadNow — { c, p, k }: показанный совет и номер шага под кнопкой
  var LEAD_COST = { action: "действие", bonus: "бонусное<br>действие", reaction: "реакция" };
  // чем ударить, из чего выстрелить, что метнуть
  var LEAD_WEP = [[/арбалет/i, "арбалетом", "из\u00a0арбалета"], [/лук/i, "луком", "из\u00a0лука"], [/пращ/i, "пращой", "из\u00a0пращи"], [/трезуб/i, "трезубцем", "", "трезубец"], [/меч/i, "мечом", "", "меч"], [/кинжал/i, "кинжалом", "", "кинжал"], [/топор/i, "топором", "", "топор"], [/секир/i, "секирой", "", "секиру"],
    [/рапир/i, "рапирой", "", "рапиру"], [/скимитар/i, "скимитаром", "", "скимитар"], [/сабл/i, "саблей", "", "саблю"], [/булав/i, "булавой", "", "булаву"], [/палиц/i, "палицей", "", "палицу"], [/дубин/i, "дубиной", "", "дубину"], [/молот/i, "молотом", "", "молот"], [/копь/i, "копьём", "", "копьё"], [/дротик/i, "дротиком", "", "дротик"],
    [/посох/i, "посохом", "", "посох"], [/алебард/i, "алебардой", "", "алебарду"], [/глеф/i, "глефой", "", "глефу"], [/моргенштерн/i, "моргенштерном", "", "моргенштерн"], [/кнут/i, "кнутом", "", "кнут"], [/цеп/i, "цепом", "", "цеп"], [/серп/i, "серпом", "", "серп"], [/пика/i, "пикой", "", "пику"]];
  // общие действия: что сделать, что это даст, кнопка, фраза мастеру, навык
  var LEAD_ACT = {
    "Отход": ["Приготовьтесь отойти", "Когда вы\u00a0пойдёте, враг не\u00a0ударит вдогонку.", "Приготовиться", "отхожу осторожно, вдогонку меня не\u00a0бьют"],
    "Уклонение": ["Защищайтесь", "До\u00a0вашего следующего хода по\u00a0вам труднее попасть.", "Защищаться", "уклоняюсь, по\u00a0мне труднее попасть"],
    "Рывок": ["Бегите", "В\u00a0этот ход пройдёте вдвое дальше.", "Бежать", "делаю Рывок"],
    "Помощь": ["Помогите другу", "До\u00a0вашего следующего хода его первая атака по\u00a0врагу рядом с\u00a0вами станет точнее.", "Помочь", "помогаю другу, у\u00a0него преимущество"],
    "Подготовка": ["Приготовьтесь ударить", "Скажите мастеру, чего ждёте. Случится\u00a0— ударите реакцией.", "Приготовиться", "готовлюсь: появится враг\u00a0— ударю"],
    "Первая помощь": ["Перевяжите друга", "Подойдите к\u00a0нему вплотную. Выпадет 10 или\u00a0больше\u00a0— он не\u00a0умрёт.", "", "", "Медицина"],
    "Засада": ["Спрячьтесь", "Мастер скажет, заметили\u00a0ли вас.", "", "", "Скрытность"],
    "Поиск": ["Осмотритесь", "Вдруг враг прячется рядом.", "", "", "Внимательность"],
    "Толчок": ["Толкните врага", "Получится\u00a0— он упадёт или\u00a0отойдёт.", "Толкнуть", "толкаю врага"]
  };
  // «Придумал своё»: что вы делаете простыми словами и какой это навык
  var LEAD_OWN = [["Выломать, сдвинуть, поднять", "Атлетика"], ["Удержаться, проскользнуть", "Акробатика"], ["Обмануть", "Обман"], ["Уговорить", "Убеждение"], ["Напугать", "Запугивание"], ["Подкрасться, спрятаться", "Скрытность"], ["Заметить, услышать", "Внимательность"], ["Стащить, подменить", "Ловкость рук"],
    ["Понять, что задумал враг", "Проницательность"], ["Осмотреть механизм, найти слабое место", "Анализ"], ["Успокоить зверя", "Уход"], ["Узнать волшебство", "Магия"], ["Отвлечь песней или\u00a0танцем", "Выступление"], ["Пройти по\u00a0следам, выжить в\u00a0глуши", "Выживание"], ["Вспомнить о\u00a0богах и\u00a0нежити", "Религия"], ["Вспомнить о\u00a0зверях и\u00a0травах", "Природа"], ["Вспомнить старые истории", "История"], ["Помочь раненому", "Медицина"]];
  function ownSkill(o) { return skills.findIndex(function (s) { return s.name.indexOf(o[1]) === 0; }); }
  var leadMenu = null; // открытый экран «Хочу другое»: { v: list | own | roll, all, at: ход }
  function leadOn(c) { return c.turnView !== "all"; }
  // в меню отвечают на «Что хотите сделать?», поэтому там не приказ, а «ударить», «отойти»
  var LEAD_INF = { "Подойдите": "Подойти", "Ударьте": "Ударить", "Стреляйте": "Стрелять", "Выстрелите": "Выстрелить", "Метните": "Метнуть", "Наложите": "Наложить", "Ускорьте": "Ускорить", "Повторите": "Повторить", "Перенесите": "Перенести", "Примените": "Применить", "Приготовьтесь": "Приготовиться", "Защищайтесь": "Защититься", "Бегите": "Бежать", "Помогите": "Помочь", "Перевяжите": "Перевязать",
    "Спрячьтесь": "Спрятаться", "Осмотритесь": "Осмотреться", "Толкните": "Толкнуть", "Влейте": "Влить", "Выпейте": "Выпить", "Встаньте": "Встать", "Отойдите": "Отойти", "Пошлите": "Послать", "Прикажите": "Приказать" };
  function leadInf(t) {
    var one = function (w) { var up = hitUp(w), v = LEAD_INF[up]; return v ? (up === w ? v : leadLow(v)) : w; };
    return t.replace(/^[А-яЁё]+/, one).replace(/^(Подойти и[\s\u00a0])([а-яё]+)/, function (m, a, w) { return a + one(w); });
  }
  window.sheet2LeadInf = leadInf;
  function leadLow(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function leadKey(c) {
    var e = Object.assign({}, BATTLE_DATA.economy || {}), sp = c.spells || {};
    ["plan", "lead", "made", "say", "roll"].forEach(function (k) { delete e[k]; });
    return JSON.stringify([e, undoUsed(c.resources), c.effects || [], c.concentration || null, undoUsed(sp.slotsUsed), sp.pactUsed || 0]);
  }
  // Итог удара для строки «сделано»; p.sum — урон с добавками, sp.got — урон прошлых лучей
  function leadRes(p) {
    if (!p) return "";
    var n = (p.sum || 0) + ((p.sp && p.sp.got) || 0);
    return n ? n + "\u00a0урона" : p.out === "miss" ? "Мимо" : p.out ? "Попали" : "";
  }
  function leadLast(eco) { return (eco.made || [])[(eco.made || []).length - 1] || null; }
  function leadFold(eco) { var m = leadLast(eco); if (m && m.hit && !m.r) m.r = leadRes(eco.pend); if (eco.pend) eco.pend.old = 1; }
  /** Шаг сделан: приём сдвигается, обстановка и движение меняются */
  function leadApply(c, eco, x) {
    eco.plan = { id: x.id, at: x.at };
    if (x.raw) eco.plan.raw = x.raw;
    eco.lead = x.after;
    if (x.down) delete BATTLE_DATA.ask;
    else if (BATTLE_DATA.ask) BATTLE_DATA.ask.where = x.after.where;
    if (x.go) eco.moved = Math.max(eco.moved || 0, rulesTurnMove(turnSpeed(c), eco)[1]);
    if (x.need) leadSpend(c, x.need, x.n);
    if ((eco.say || "") === x.say0) { if (x.say) eco.say = x.say; else delete eco.say; }
    (eco.made = eco.made || []).push({ k: x.k, t: x.t, hit: eco.pend && !eco.pend.old ? 1 : 0 });
    leadAlt = false; leadMenu = null;
    if (window.AppLog) AppLog.action("battle", "совет " + x.id + ": " + x.t);
  }
  function leadSpend(c, need, n) {
    var a = abilities(c).find(function (y) { return (y.cls ? y.cls.name : y.name) === need; }), r = a && (abDo(c, a).k === "focus" ? focusRes(c) : a.res || a.from);
    if (!r) return;
    if (!c.resources) c.resources = {};
    c.resources[r.id] = Math.min(getResourceMax(r, c), (c.resources[r.id] || 0) + n);
  }
  // Нажатие дошло до дела? Отменённое окно броска ничего не двигает
  function leadSync(c) {
    var eco = BATTLE_DATA.economy, x = eco && eco.plan && eco.plan.next;
    if (!x) return;
    if (x.strike) { if (!eco.pend || eco.pend.old) return; }
    else {
      if (leadKey(c) === eco.plan.was) return;
      var was = JSON.parse(eco.plan.was)[0];
      if (x.k && !!was[x.k] === !!eco[x.k] && (was.hits || 0) === (eco.hits || 0)) return;
    }
    leadApply(c, eco, x);
    saveBattle();
  }
  // Подойти и ударить — одна кнопка; встать нужно раньше броска: лёжа атакуют с помехой
  function leadAt(steps) { return steps.length > 1 && steps[0].do.mv === "in" && !steps[1].do.mv && steps[1].do.pet == null ? 1 : 0; }
  function leadSpell(c, id) { return ((c.spells && c.spells.mySpells) || []).find(function (s) { return s.id === id; }); }
  function leadCast(c, id) { var s = leadSpell(c, id); return (s && resolveSpellEffect(s)) || {}; }
  function leadSkill(c, x) {
    var n = x.do.act;
    return n === "Помощь" && (BATTLE_DATA.ask || {}).down ? "Медицина" : /^(Толчок|Захват)$/.test(n) ? (c.edition === "2024" ? "" : "Атлетика") : (LEAD_ACT[n] || [])[4] || "";
  }
  function leadRepeat(c, id) { return (c.activeSpellEffects || []).find(function (i) { return i.id === id; }) || {}; }
  function leadAgain(x, eco) { return !!(eco && x.do.atk && x.by === "action" && eco.hits > 0 && eco.last === x.do.i); }
  /** Что сделать, словами для новичка */
  function leadTitle(c, x, go, eco) {
    var d = x.do, t = "", w, f;
    if (leadAgain(x, eco)) return d.atk === "ranged" ? "Стреляйте ещё раз" : "Ударьте ещё раз";
    if (d.atk) {
      w = _weaponAt(c, d.i) || {};
      f = LEAD_WEP.find(function (q) { return q[0].test(w.name || ""); });
      if (d.atk === "ranged") t = !rulesWeaponIsThrowable(Object.assign({}, w, { thrownMode: false })) ? "Выстрелите " + (f && f[2] || "во\u00a0врага") : f && f[3] ? "Метните " + f[3] : "Метните оружие";
      else t = (d.atk === "offhand" ? "Ударьте второй рукой" : "Ударьте " + (w.unarmed ? "кулаком" : f ? f[1] : "врага"));
    } else if (d.sp != null) t = (d.quick ? "Ускорьте" : "Наложите") + " «" + (leadSpell(c, d.sp) || { name: "" }).name + "»";
    else if (d.rep != null) t = x.label.replace(/^(\S+): (.*)$/, "$1 «$2»");
    else if (d.ab || d.focus) t = "Примените «" + x.label + "»";
    else if (d.act) t = d.act === "Помощь" && (BATTLE_DATA.ask || {}).down ? LEAD_ACT["Первая помощь"][0] : (LEAD_ACT[d.act] || ["Примените «" + d.act + "»"])[0];
    else if (d.item) t = x.other ? "Влейте другу зелье" : "Выпейте зелье";
    else if (d.mv) t = { stand: "Встаньте", in: "Подойдите к\u00a0врагу", away: "Отойдите от\u00a0врага", cover: "Спрячьтесь за\u00a0укрытие", guard: "Встаньте между другом и\u00a0врагом" }[d.mv];
    else if (d.pet) t = d.pet === "help" ? "Пошлите помощника" : "Прикажите атаковать";
    else t = x.label;
    return go ? "Подойдите и\u00a0" + leadLow(t) : t;
  }
  function leadCells(ft) { var n = Math.floor(ft / 5); return n + "\u00a0" + plu(n, "клетка", "клетки", "клеток") + " (" + ft + "\u00a0" + plu(ft, "фут", "фута", "футов") + ")"; }
  /** Чем и с какими числами */
  function leadNote(c, x, eco) {
    var d = x.do, s, a;
    if (d.atk) return ((_weaponAt(c, d.i) || {}).name || "") + (leadAgain(x, eco) ? ", " + (eco.hits + 1) + "-й удар из\u00a0" + (eco.hits + (d.n || 1)) : d.n > 1 ? ", " + d.n + "\u00a0" + plu(d.n, "удар", "удара", "ударов") : "");
    if (d.sp != null) return (s = leadSpell(c, d.sp)) ? spellNums(c, s, s.level ? _castableSlotOptions(c, s)[0] : null)[1].replace(/\.$/, "") : "";
    if (d.ab) { a = abilities(c)[d.i]; return (a && a.note) || ""; }
    if (d.focus) return (rulesMonkFocus(c).find(function (o) { return o[0] === d.focus; }) || [])[2] || "";
    if (d.act) return (LEAD_ACT[d.act === "Помощь" && (BATTLE_DATA.ask || {}).down ? "Первая помощь" : d.act] || ["", ""])[1];
    if (d.item) return d.name || "";
    if (d.mv === "stand") return "Встать стоит половину движения";
    var fear = (c.conditions || []).indexOf("frightened") !== -1 ? ". К\u00a0тому, кого боитесь, подходить нельзя" : "";
    if (d.mv === "guard") return "Если хватит шагов" + (eco && eco.lead && eco.lead.safe ? "" : ". Уйдёте от\u00a0врага рядом\u00a0— он\u00a0ударит вдогонку") + fear;
    if (d.mv) { var left = rulesTurnMove(turnSpeed(c), eco)[0]; return left ? "Пройти можно: " + leadCells(left) + (d.mv === "in" ? fear : "") : ""; }
    if (d.pet) { var p = (c.companions || [])[d.i] || {}; return (p.name || "Спутник") + (d.pet === "help" ? ": у\u00a0друга преимущество" : p.attack ? ": " + p.attack : ""); }
    return "";
  }
  function leadRolls(c, x) {
    var d = x.do, sp = d.sp != null ? leadCast(c, d.sp) : null;
    return !!(d.atk || d.beast || (d.act && leadSkill(c, x)) || (sp && ((sp.damage && sp.damage.attack) || (sp.debuff && sp.debuff.attack))) || (d.rep != null && !leadRepeat(c, d.rep).down));
  }
  function leadBtn(c, x) {
    var d = x.do;
    return leadRolls(c, x) ? "Бросить кубик" : d.sp != null ? "Наложить" : d.rep != null ? "Перенести" : d.act ? (LEAD_ACT[d.act] || [])[2] || "Применить" : d.item ? (x.other ? "Влить зелье" : "Выпить зелье") : d.mv ? { stand: "Встать", in: "Подойти", away: "Отойти", cover: "Спрятаться", guard: "Встать" }[d.mv] : d.pet ? "Приказать" : "Применить";
  }
  function leadSay(c, x) {
    var d = x.do;
    if (d.act) return leadSkill(c, x) ? "" : /^(Толчок|Захват)$/.test(d.act) ? rulesFailSay("str", 8 + (rulesMartialArtsDie(c) ? Math.max(rulesStatMod(c, "str"), rulesStatMod(c, "dex")) : rulesStatMod(c, "str")) + getProficiencyBonus(c.level || 1), d.act === "Захват" ? "будет схвачен" : "упадёт или\u00a0отойдёт на\u00a05\u00a0футов") : (LEAD_ACT[d.act] || [])[3] || "использую «" + d.act + "»";
    if (d.ab || d.focus) return "использую «" + x.label + "»";
    if (d.item) return x.other ? "вливаю другу зелье" : "пью зелье";
    if (d.mv) return { stand: "встаю", in: "подхожу к\u00a0врагу", away: "отхожу от\u00a0врага", cover: "прячусь за\u00a0укрытие", guard: "встаю между другом и\u00a0врагом" }[d.mv];
    if (d.pet) return leadLow(d.pet === "help" ? "мой помощник мешает врагу, у\u00a0друга преимущество" : "мой спутник атакует: " + (((c.companions || [])[d.i] || {}).name || "спутник"));
    return "";
  }
  // Движение свечи: началось новое дело — огонь загорается, дело сделано — дымок; перерисовка его не повторяет
  var leadSeen = {};
  function leadMove(slot, v, ok) {
    var now = Date.now(), s = leadSeen[slot];
    if (turnHold) return ""; // бросок ещё на столе
    if (!s || s.v !== v) s = leadSeen[slot] = { v: v, at: s && ok(s.v) ? now : 0 };
    return now - s.at < 900 ? (slot === "made" ? " is-dying" : " is-lighting") + "' style='--tr-at:" + (s.at - now) + "ms" : "";
  }
  function leadCandle(ph, k, off, move) {
    return k ? "<span class='hd-c tr-p" + ph + (off ? " off" : "") + (move || "") + "'><span class='tr-pic' aria-hidden='true'><i class='tr-light'></i><i class='tr-body'></i><i class='tr-fire'></i></span><small>" + LEAD_COST[k] + "</small></span>" : "<span class='hd-free'>бесплатно</span>";
  }
  // шаг без цены: свеча действия стоит, но не горит
  function leadNow1(c, eco, by) {
    var v = undoTurn(c) + (by || ""), ph = rulesTurnCandle(c, eco, by || "action", true), h = leadCandle(ph, by || "action", !by, by ? leadMove("now", v, function () { return true; }) : (leadMove("now", v, function () { return false; }), ""));
    return by ? h : h.replace("<small>" + LEAD_COST.action, "<small>бесплатно");
  }
  function leadRow(call, b, s, key) { return "<button type='button' class='hd-row' data-k='" + key + "' onclick=\"" + call + "\"><span><b>" + b + "</b><span>" + s + "</span></span></button>"; }
  function leadLink(call, t, key) { return "<button type='button' class='s2-link' data-k='" + key + "' onclick=\"" + call + "\">" + t + "</button>"; }
  function leadStep(candle, title, lines, btn, links) {
    return "<div class='hd-step now'>" + candle + "<div class='hd-say'><h4>" + title + "</h4>" + lines.filter(Boolean).map(function (l, i) { return "<p" + (i ? " class='dim'" : "") + ">" + l + "</p>"; }).join("") + "</div>" +
      (btn || links ? "<div class='hd-do'>" + (btn || "") + (links ? "<div class='hd-links'>" + links + "</div>" : "") + "</div>" : "") + "</div>";
  }
  function leadMain(call, t, key, quiet) { return "<button type='button' class='s2-btn " + (quiet ? "tr-quiet" : "s2-glow") + "' data-k='" + key + "' onclick=\"" + call + "\">" + t + "</button>"; }
  // Сделанное: один ряд на свечу
  function leadMade(eco, c) {
    var rows = [], list = eco.made || [];
    list.forEach(function (m, i) {
      var r = m.r || (m.hit && i === list.length - 1 ? leadRes(eco.pend) : ""), last = rows[rows.length - 1];
      if (last && last.k === m.k) { if (last.t.indexOf(m.t) === -1) last.t.push(m.t); if (r) last.r.push(r); } else rows.push({ k: m.k, t: [m.t], r: r ? [r] : [] });
    });
    var turn = undoTurn(c), move = leadMove("made", turn + "#" + rows.length, function (v) { return v.split("#")[0] === turn && +v.split("#")[1] < rows.length; });
    return rows.length ? "<div class='hd-made-all'><p class='hd-then'>Сделано</p>" + rows.map(function (m, i) {
      return "<div class='hd-made'>" + leadCandle(6, m.k, false, i === rows.length - 1 ? move : "") + "<div><b>" + esc(m.t.join(", ")) + "</b>" + (m.r.length ? "<span class='s'>" + esc(m.r.join(" · ")) + "</span>" : "") + "</div></div>";
    }).join("") + "</div>" : "";
  }
  function leadWhere(c, ask) {
    var sub = ask && ask.sub, near = turnWeapons(c).find(function (x) { return !x.w.unarmed && !rulesWeaponIsRanged(x.w); }), f = near && LEAD_WEP.find(function (q) { return q[0].test(near.w.name); });
    if (sub) return leadRow("sheet2LeadAsk('surrounded')", "Окружили меня", "Стоят вплотную", "w-sur") + leadRow("sheet2LeadAsk('crowd')", "Стоят кучей", "До\u00a0них надо дойти", "w-cro");
    return leadRow("sheet2LeadAsk('near')", "Рядом", c.form ? "Достану лапой" : f ? "Достану " + f[1] : "Могу дотянуться", "w-near") + leadRow("sheet2LeadAsk('far')", "Далеко", "Надо идти или\u00a0стрелять", "w-far") +
      leadRow("sheet2LeadAsk('many')", "Их много", "Окружили или\u00a0стоят кучей", "w-many") + leadRow("sheet2LeadAsk('none')", "Никого не\u00a0вижу", "Осмотримся", "w-none") + "<div class='hd-last'>" + leadRow("sheet2LeadAsk('down')", "Друг упал", "Сначала поможем ему", "w-down") + "</div>";
  }
  function leadAskRow(ask) {
    var many = ask.sub || /^(surrounded|crowd)$/.test(ask.where), b = function (k, t, on) { return "<button type='button' data-k='a-" + k + "' aria-pressed='" + !!on + "'" + (on ? " class='on'" : "") + " onclick=\"sheet2LeadAsk('" + k + "')\">" + t + "</button>"; };
    return "<div class='hd-ask' role='group' aria-label='Где враг'><b>Враги</b>" + b("near", "рядом", !many && ask.where === "near") + b("far", ask.beyond ? "не\u00a0дойти" : "далеко", !many && ask.where === "far") + b("many", "их\u00a0много", many) + b("none", "не\u00a0видно", !many && ask.where === "none") + "</div>";
  }
  function leadHead(t, st) { return "<div class='hd-head'><h3 class='tr-t'>" + t + "</h3><small>раунд " + st.round + "</small></div>"; }
  function leadFoot(end, down, ask, all) { var u = ask ? null : undoTop(); return "<div class='hd-links hd-end'>" + (u ? "<button type='button' class='s2-link' data-k='undo' aria-label='" + esc("Отменить: " + u.name) + "' onclick='turnUndo.undo()'>Отменить</button>" : "") + (all === false ? "" : leadLink("sheet2TurnView('all')", "Показать всё", "view")) + (down ? leadLink("sheet2LeadAsk('down')", "Друг упал", "down") : "") + (!ask && leadHurt() ? leadLink("sheet2Foe()", "По\u00a0мне бьют", "foe") + leadLink("sheet2Ev('ask')", "Мастер просит бросок", "ev-ask") + (evHurt(getCurrentChar()) ? leadLink("sheet2Ev('heal')", "Меня вылечили", "ev-heal") : "") : "") + (end ? leadLink("endBattle()", "Завершить бой", "over") : "") + "</div>"; }
  // в чужой ход это строка над «Мой ход настал»
  function leadHurt() { var c = getCurrentChar(), st = c && turnState(c); return !!st && st.mine && !rulesIsDead(c); }
  function leadDown(c, st) {
    var ds = c.deathSaves || {}, n = function (a) { return (a || []).filter(Boolean).length; }, dead = rulesIsDead(c), stable = !dead && rulesIsStable(c), done = !!(st.eco.once && st.eco.once.death), end = leadMain("battleTurnEnd()", "Закончить ход", "end");
    if (dead) return leadStep(leadCandle(6, "action"), "Персонаж погиб", ["Спросите мастера, можно\u00a0ли его вернуть."], end);
    if (stable) return leadStep(leadCandle(6, "action"), "Вы без\u00a0сознания", ["Опасность прошла: умереть вы уже не\u00a0можете. Ждите, пока вас вылечат."], end);
    return leadStep(leadCandle(6, "action"), done ? "Вы держитесь" : "Боритесь за\u00a0жизнь", [done ? "Ждите помощи или\u00a0следующего хода." : "Выпадет 10 или\u00a0больше\u00a0— это успех. Три успеха\u00a0— вы спасены, три провала\u00a0— смерть.", "Успехи: " + n(ds.successes) + " из\u00a03. Провалы: " + n(ds.failures) + " из\u00a03."],
      done ? end : leadMain("sheet2LeadDeath()", "Бросить кубик", "death"));
  }
  /** «Хочу другое»: приёмы со сравнением, общие дела и «Придумал своё» */
  function leadRows(c, plan, eco) {
    var rows = [], seen = {}, put = function (o, key, note) {
      var k = leadAt(o.steps), x = o.steps[k], t = leadTitle(c, x, k > 0, eco), low = t.toLowerCase();
      if (seen[low]) return;
      seen[low] = 1;
      rows.push({ t: leadInf(t), s: note(x), o: o, k: key });
    }, k0 = leadAt(plan.steps);
    if (plan.steps[k0]) seen[leadTitle(c, plan.steps[k0], k0 > 0, eco).toLowerCase()] = 1;
    (plan.opts || []).forEach(function (o, i) {
      if (rows.length < 3) put(o, "o-" + i, function (x) {
        if (o.why) return o.why;
        var n = x.do.n || 1, note = x.do.atk ? n + "\u00a0" + (x.do.atk === "ranged" ? plu(n, "выстрел", "выстрела", "выстрелов") : plu(n, "удар", "удара", "ударов")) : rulesShortNote(leadNote(c, x, eco));
        return note.replace(/\.$/, "") + (o.weak == null ? "" : o.weak ? ", но\u00a0урона меньше" : ", урона примерно столько\u00a0же");
      });
    });
    [["dodge", "Защититься", "По\u00a0вам труднее попасть, но\u00a0без\u00a0атаки"], ["help", "Помочь другу", "Его первая атака по\u00a0врагу рядом с\u00a0вами станет точнее"], ["leave", "Уйти от\u00a0врага", "Вдогонку не\u00a0ударят"]].forEach(function (a) {
      var o = (plan.acts || {})[a[0]];
      if (o && !(a[0] === "dodge" && seen["защищайтесь"]) && !(a[0] === "help" && seen["помогите другу"])) rows.push({ t: a[1], s: a[2] + (o.raw[0].do.focus && c.edition !== "2024" ? ", уйдёт очко ци" : ""), o: o, k: a[0] });
    });
    return rows;
  }
  function leadFree(c, eco) { return !rulesTurnReason(c, eco, "action", true) && !eco.hits; }
  // захват заменяет один удар Атаки (PHB 2014 стр. 195, PHB 2024 стр. 349)
  function leadGrab(c, eco) { return /^(near|surrounded)$/.test((BATTLE_DATA.ask || {}).where || "") && !rulesTurnReason(c, eco, "action", true) && !rulesTurnHitReason(c, eco, { unarmed: true }, null); }
  function leadOther(c, st, plan) {
    var eco = st.eco, v = leadMenu.v, back = function (t, call) { return "<div class='hd-head hd-top'><h3 class='tr-t'>" + t + "</h3>" + leadLink(call, v === "list" ? "Назад к\u00a0совету" : "Назад", "back") + "</div>"; };
    if (v === "own") return back("Скажите мастеру, что\u00a0делаете", "sheet2LeadMenu('list')") + "<div class='hd-tell'><p>Например: «Прыгаю на\u00a0люстру и\u00a0падаю на\u00a0врага».</p><p class='hd-then'>Что ответил мастер?</p></div>" +
      leadRow("sheet2LeadOwn()", "Можно", leadFree(c, eco) ? "Делайте. Это ваше действие" : eco.hits && !eco.action ? "Делайте. Идёт Атака, свеча не\u00a0нужна" : "Делайте. Действие уже потрачено, свеча не\u00a0нужна", "own-yes") + leadRow("sheet2LeadMenu('roll')", "Кидай проверку", "Выберем, что\u00a0бросить", "own-roll") + leadRow("sheet2LeadMenu('list')", "Нельзя", "Придумаем другое, вы\u00a0ничего не\u00a0потратили", "own-no") +
      (leadGrab(c, eco) ? "<p class='hd-then hd-flat'>Хотите удержать врага?</p>" + leadRow("sheet2LeadGrab(this)", "Схватить врага", "Вместо одного удара", "own-grab") : "");
    if (v === "roll") return back("Что назвал мастер?", "sheet2LeadMenu('own')") + LEAD_OWN.slice(0, leadMenu.all ? LEAD_OWN.length : 8).map(function (o, i) { return leadRow("sheet2LeadOwn(" + i + ",this)", skills[ownSkill(o)].name, o[0], "own-" + i); }).join("") +
      (leadMenu.all ? "" : "<div class='hd-links hd-end'>" + leadLink("sheet2LeadMenu('roll',1)", "Другие навыки", "own-all") + "</div>");
    leadMenu.rows = leadRows(c, plan, eco);
    return back("Что хотите сделать?", "sheet2LeadMenu()") + leadMenu.rows.map(function (r, i) { return leadRow("sheet2LeadPick(" + i + ")", esc(r.t), esc(r.s), r.k); }).join("") + leadRow("sheet2LeadMenu('own')", "Придумал своё", "Поговорить, обмануть, схватить", "own") +
      "<div class='hd-links hd-end'>" + leadLink("sheet2TurnView('all')", "Показать всё, что\u00a0я\u00a0умею", "view") + "</div>";
  }
  // Проверка навыка: число и фраза мастеру живут до следующего дела
  function leadRolled(r, why) {
    var eco = battleEco(), m = leadLast(eco);
    if (!m) return;
    eco.roll = { at: eco.made.length, m: r.mode === "adv" || r.mode === "dis" ? r.mode : "normal", n: r.natural, t: r.total, b: r.total - r.natural, r1: r.r1 != null ? r.r1 : r.natural, r2: r.r2 != null ? r.r2 : r.k2, why: why || "" };
    m.r = "Вышло " + r.total;
    saveBattle(); render();
  }
  function leadRollHtml(r) {
    var b = Math.abs(r.b);
    return "<div class='hd-master hd-roll'><div class='tr-hit'><b class='tr-hit-n'>" + String(r.t).replace("-", "−") + "</b><p class='tr-hit-k'>" + (r.m === "normal" ? r.n + " на\u00a0кубике" : "На\u00a0кубиках " + r.r1 + " и\u00a0" + r.r2 + ", в\u00a0счёт " + r.n) +
      (r.b > 0 ? " и\u00a0ещё " + b + "\u00a0" + plu(b, "ваше очко", "ваших очка", "ваших очков") : r.b < 0 ? " минус " + b : "") + "</p>" + (r.why ? "<p class='tr-hit-k'>" + esc(r.why) + "</p>" : "") +
      "<span class='tr-hit-k'>Скажите мастеру</span><p class='tr-hit-say'>«" + hitUp(rulesNumWord(r.t)) + ".»</p>" +
      (r.q2 ? "<p class='tr-hit-k'>Что дал мастер?</p><div class='tr-hit-b'>" + hitBtn("Преимущество", "sheet2LeadDie('adv')", "s2-btn tr-quiet") + hitBtn("Помеху", "sheet2LeadDie('dis')", "s2-btn tr-quiet") + "</div><div class='tr-hit-l'>" + hitBtn("Второго кубика нет", "sheet2LeadDie()") + "</div>"
        : "<div class='tr-hit-l'>" + (r.m === "normal" ? hitBtn("Дали второй кубик", "sheet2LeadDie('ask')") : hitBtn(r.m === "adv" ? "Мастер снял преимущество" : "Мастер снял помеху", "sheet2LeadDie('normal')")) + "</div>") + "</div></div>";
  }
  window.sheet2LeadDie = function (mode) {
    var eco = battleEco(), r = eco.roll;
    if (!r || r.at !== (eco.made || []).length) return;
    if (!mode || mode === "ask") { if (mode) r.q2 = 1; else delete r.q2; saveBattle(); render(); return; }
    var set = function () {
      var e = battleEco(), q = e.roll;
      if (!q) return;
      q.m = mode; q.why = ""; delete q.q2;
      q.n = mode === "normal" ? q.r1 : mode === "adv" ? Math.max(q.r1, q.r2) : Math.min(q.r1, q.r2);
      q.t = q.n + q.b;
      if (!q.ask) leadLast(e).r = "Вышло " + q.t;
      saveBattle(); render();
    };
    if (mode === "normal" || r.r2 != null) { turnUndo.begin(mode === "normal" ? "один кубик" : "второй кубик", set); return; }
    turnUndo.begin("второй кубик", function () {
      var step = turnUndo.last(), kept = turnUndo.d20("normal", "second"), v = kept ? kept.r1 : Math.floor(Math.random() * 20) + 1;
      delete r.q2;
      saveBattle(); render();
      var land = function (v1) {
        var q = battleEco().roll, big = document.getElementById("dice-result-big"), info = document.getElementById("dice-result-info");
        if (typeof v1 === "number" && !isNaN(v1)) v = v1;
        if (!q) return;
        q.r2 = v;
        turnUndo.note(step, "second", { r1: v });
        set();
        if (big) big.textContent = q.t;
        if (info) info.textContent = "На\u00a0кубиках " + q.r1 + " и\u00a0" + q.r2 + ", в\u00a0счёт " + q.n;
      };
      if (kept) { setTimeout(turnUndo.live(land), 30); return; }
      openDiceModalForRoll();
      animateDice3d(20, v, land, { qty: 1 });
    });
  };
  function leadHit(c, eco, k) {
    var p = eco.pend;
    if (rulesHitOpen(p)) return "<div class='hd-q'>" + leadCandle(k ? rulesTurnCandle(c, eco, k, true) : 1, k) + hitAsk(c) + "</div>";
    if (eco.roll && eco.roll.at === (eco.made || []).length) return leadRollHtml(eco.roll);
    // фраза прошлого удара уходит, когда после него сделано другое
    return eco.say || !leadLast(eco) || leadLast(eco).hit ? "<div class='hd-master'>" + hitHtml(c) + "</div>" : markLine(c);
  }
  function leadBlock(c, st, abs) {
    leadSync(c);
    st = turnState(c);
    turnSync(c, st);
    var eco = st.eco, ask = BATTLE_DATA.ask, block = rulesTurnBlock(c), wrap = function (h) { return "<div class='tr hd'>" + h + "</div>"; };
    leadNow = null;
    if (eco.foe) return wrap(leadFoe(c, st));
    var ev = eco.ev && !rulesHitOpen(eco.pend) ? leadEvent(c, st) : "";
    if (ev) return wrap(ev);
    if (!st.mine) {
      var init = st.wait === "init", why = rulesTurnReason(c, eco, "reaction", false), n = parseInt(st.init, 10) || 0;
      return wrap(leadHead(st.solo ? init ? "Бой начался" : "Сейчас ходят другие" : "<span>Ходит " + esc(st.who) + "</span>", st) + leadHit(c, eco, "reaction") +
        (init ? "<div class='hd-step now'>" + leadCandle(why ? 6 : 1, "reaction") + "<div class='hd-say'><div class='hd-big'>" + String(n).replace("-", "−") + "</div><p class='dim'>Ваша инициатива: чем больше число, тем раньше ход.</p><p class='dim'>Скажите мастеру</p><q>" + hitUp(rulesNumWord(n)) + "</q></div></div>"
          : leadStep(leadCandle(why ? 6 : 1, "reaction"), "Ждите своего хода", [why ? why : "Что-то случилось? Нажмите, что\u00a0именно."])) +
        (rulesIsDead(c) || rulesHitOpen(eco.pend) ? "" : "<div>" + leadRow("sheet2Foe()", "По\u00a0мне бьют", "Проверим, попал\u00a0ли враг", "foe") + evRows(c, st) + "</div>") +
        "<div class='hd-foot'>" + leadMain(st.solo ? "battleTurnBegin()" : "nextTurn()", st.solo ? "Мой ход настал" : "Дальше", "next") + "</div>" +
        (block ? "" : "<details class='s2-ab-more hd-rest'" + (turnAll.rest ? " open" : "") + " ontoggle=\"sheet2TurnAll('rest',this.open)\"><summary>Другие реакции</summary>" + turnPanel(c, st, abs, !!why) + "</details>") + leadFoot(true));
    }
    var head = leadHead("Ваш ход", st), last = leadLast(eco);
    if (block) return wrap(head + (rulesIsDead(c) || /^0/.test(block) ? leadDown(c, st) : leadStep(leadCandle(6, "action"), "Пропустите ход", [esc(block) + ".", rulesOnlyIncap(c) && turnSpeed(c) ? "Двигаться можно." : ""], leadMain("battleTurnEnd()", "Закончить ход", "end"))) + leadFoot(true));
    var open = rulesHitOpen(eco.pend), hit = leadHit(c, eco, open && last ? last.k : "action");
    if (!open && eco.roll && eco.roll.q2 && eco.roll.at === (eco.made || []).length) return wrap(head + hit + leadFoot(false, false, true)); // «Что дал мастер?» — дальше только после ответа
    if (!open && (!ask || ask.sub || !(ask.where || ask.down))) {
      return wrap(head + (ask && ask.where ? leadAskRow(ask) : "") + (last ? hit : "") + "<div class='hd-side'>" + leadCandle(rulesTurnCandle(c, eco, "action", true), "action") + "<div><h4>" + (ask && ask.sub ? "Где они?" : "Где враги?") + "</h4>" + leadWhere(c, ask) + "</div></div>" + leadMade(eco, c) + (last ? "<div class='hd-foot'>" + leadMain("battleTurnEnd()", "Закончить ход", "end", true) + "</div>" : "") + (ask && ask.sub ? leadFoot(false, true) : leadFoot(true)));
    }
    ask = ask || { where: "near" };
    var plan = sheet2TurnPlan(c, ask), p = leadAlt && plan.alt ? plan.alt : plan, k = leadAt(p.steps), x = p.steps[k];
    if (leadMenu && leadMenu.at === undoTurn(c) && !open) return wrap(leadOther(c, st, plan));
    leadMenu = null;
    leadNow = { c: c.id, p: p, k: k };
    var row = ask.down ? "" : leadAskRow(ask), rest = p.steps.slice(open ? 0 : k + 1);
    var then = rest.length ? "<p class='hd-then'>Потом</p>" + rest.map(function (y) {
      var note = leadNote(c, y, eco);
      return "<div class='hd-step nx'>" + leadCandle(1, y.by, true) + "<div><b>" + esc(leadTitle(c, y)) + "</b>" + (note ? "<span class='s'>" + esc(rulesShortNote(note).replace(/\.$/, "")) + "</span>" : "") + "</div></div>";
    }).join("") : "";
    if (open) return wrap(head + row + hit + then + leadFoot(false, false, true));
    if (!x) {
      var free = !rulesTurnReason(c, eco, "reaction", true);
      return wrap(head + row + hit + leadStep(leadCandle(free ? 1 : 6, "reaction", free), "Всё сделано", [(hit.indexOf("hd-roll") !== -1 ? "Дождитесь ответа, потом скажите" : hit.indexOf("Скажите мастеру") === -1 ? "Скажите мастеру" : "И\u00a0добавьте") + ": «Я\u00a0закончил ход».", free ? "Эта свеча\u00a0— на\u00a0чужой ход: ею\u00a0можно ответить врагу." : "", esc(plan.warn || "")], leadMain("battleTurnEnd()", "Закончить ход", "end"), leadLink("sheet2LeadMenu('list')", "Хочу другое", "other")) + leadMade(eco, c) + leadFoot(true, false, false, false));
    }
    var go = k > 0, note = leadNote(c, x, eco), tactic = !/^(common|end)$/.test(p.id) && !(p.at > 0), lines = [], links = [], hitDone = last && last.hit && eco.pend && eco.pend.out === "hit";
    // фраза приёма повторяет заголовок общего действия — хватит пояснения
    var aid = ask.down && leadSkill(c, x) === "Медицина", said = tactic && !aid && x.do.act !== "Уклонение" && p.say;
    lines.push(said ? esc(p.say) : x.why && !(ask.down && note) ? esc(x.why) : "");
    if (note && !(said && (x.do.ab || ask.down))) lines.push(esc(note.replace(/\.$/, "")) + (x.do.atk ? "" : "."));
    if (aid) lines.push("Есть зелье лечения? Оно надёжнее: друг сразу встанет.");
    if (go) lines.push(leadNote(c, p.steps[0], eco) + ".");
    if (tactic && !aid && (p.rev || p.why) && lines.filter(Boolean).length < 2 && !x.do.ab) lines.push(esc(p.rev || p.why));
    if (plan.warn) lines.push(esc(plan.warn));
    if (!leadAlt && eco.plan && eco.plan.want && !p.at) links.push(leadLink("sheet2LeadPick(-1)", "Вернуть совет", "alt"));
    else if (leadAlt && plan.alt) links.push(leadLink("sheet2LeadAlt()", "Вернуть совет", "alt"));
    else if (plan.alt && !ask.down && !hitDone) { var ak = leadAt(plan.alt.steps), at = leadTitle(c, plan.alt.steps[ak], ak > 0); if (at !== leadTitle(c, x, go)) links.push(leadLink("sheet2LeadAlt()", "Или " + esc(leadLow(at)), "alt")); }
    if (ask.down) links.push(leadLink("sheet2LeadAsk('up')", "Друг уже встал", "up"));
    else if (hitDone) links.push(leadLink("sheet2LeadFell()", "Враг повержен", "fell"));
    if (p.steps[0].do.mv === "in" && !ask.beyond) links.push(leadLink("sheet2LeadBeyond()", "Слишком далеко", "beyond"));
    links.push(leadLink("sheet2LeadMenu('list')", "Хочу другое", "other"));
    return wrap(head + row + hit + leadStep(leadNow1(c, eco, x.by), esc(leadTitle(c, x, go, eco)), lines, leadMain("sheet2Lead(this)", leadBtn(c, x), "go"), links.join("")) + then + leadMade(eco, c) +
      "<div class='hd-foot'>" + leadMain("battleTurnEnd()", "Закончить ход", "end", true) + "</div>" + leadFoot(false, !ask.down, false, false));
  }
  /** На столе после урона: следующий шаг — такой же удар */
  // ── ХОД-10: «По мне бьют». eco.foe = { s: шаг, n: число мастера, d: урон, t: вид урона, by: защита, cut: { name, n }, near, left, max, got, conc }
  // sv — урон без броска атаки. Шаги: num — число, nat — «на кубике было 20?», near — «били вблизи?», guard — отбить, miss — мимо, dmg — урон, cut — уменьшить, end — итог
  var foeBase = null; // последний шаг отмены до этого удара
  var foeIn = {}, foeQuickHP = window.quickHP; // поля до нажатия; урон без своего шага отмены
  function foeAc(c) { return c.form && c.form.ac ? c.form.ac : rulesAC(c).ac; }
  function foeAb(c, re) { var list = abilities(c), i = list.findIndex(function (a) { return re.test(a.name) && turnLeft(c, a) > 0; }); return i < 0 ? null : { i: i, a: list[i] }; }
  function foeSpell(c, st, name) {
    var s = ((c.spells && c.spells.mySpells) || []).find(function (x) { return x.name === name && rulesSpellTurnKey(x) === "reaction" && (!x.level || isSpellPrepared(c, x.id)); });
    if (!s || rulesCastBlock(c, s) || spellWhy(c, st, s)) return null;
    var no = castNoSlots(c, st, s), opts = _castableSlotOptions(c, s).filter(function (o) { return !no || isFreeOpt(o); });
    var o = opts.find(isFreeOpt) || opts.sort(function (a, b) { return a.level - b.level; })[0];
    return o ? { s: s, o: o } : null;
  }
  function foeCast(c, x, el) { anchor = el || null; sheet2Cast(el, x.s.id, 0, x.o.type, x.o.level); }
  function foeCost(x) { return isFreeOpt(x.o) ? "Без\u00a0ячейки" : "Ячейка " + x.o.level + "\u00a0уровня, останется " + (x.o.free - 1); }
  function foeWhy(c, st) { return rulesTurnReason(c, st.eco, "reaction", st.mine); }
  function foeDie(c, id) { var r = resDefs(c).find(function (x) { return x.id === (id || "superiority_dice"); }); return r && resParts(c, r, getResourceMax(r, c)).left > 0 ? abDie(c, r) : ""; }
  function foeGuards(c, st, n) {
    if (foeWhy(c, st)) return [];
    var list = [], blade = !c.form && (c.weapons || []).find(function (w) { return /фехтовальн/i.test(w.notes || "") && (c.edition === "2024" || checkWeaponProficiency(c, w.name)); }), glory = c.edition === "2024" && foeAb(c, /^Славная защита/), sp = foeSpell(c, st, "Щит");
    if (blade && (rulesHasFeat(c, "defensive_duelist") || rulesHasFeat(c, "f24-defensive_duelist"))) list.push({ id: "duel", name: "Оборонительный дуэлянт", plus: getProficiencyBonus(c.level || 1), btn: "Отбить удар", note: "Если били вблизи, а\u00a0у\u00a0вас в\u00a0руке " + blade.name.toLowerCase() });
    if (sp && (c.effects || []).indexOf("shield_spell") === -1) list.push({ id: "shield", name: "Щит", plus: 5, sp: sp, btn: "Наложить «Щит»", note: foeCost(sp) });
    if (glory) list.push({ id: "glory", name: "Славная защита", plus: Math.max(1, rulesStatMod(c, "cha")), res: glory.a.res, btn: "Отбить удар", note: "«Славная защита»: если враг промахнётся, сможете ударить его в\u00a0ответ" });
    return rulesFoeGuards(foeAc(c), n, list);
  }
  // «Оборонительный дуэлянт» 2024 держится до моего хода, но только от ударов вблизи (PHB 2024 стр. 198)
  function foeDuel(c, st, f) { var ac = foeAc(c); return !!st.eco.duel && !f.far && f.n >= ac && f.n < ac + st.eco.duel; }
  function foeHave(c, st) {
    if (foeWhy(c, st)) return {};
    var is24 = c.edition === "2024", stone = foeAb(c, /^Каменная стойкость|: Каменный$/), atk = !st.eco.foe.sv, monk = is24 && !c.form && atk;
    return { uncanny: atk && !!foeAb(c, /Невероятное уклонение/), psi: foeDie(c, "psi_dice"), hunter: is24 && !!foeAb(c, /^Улучшенная защита охотника/), parry: atk && rulesFoeManeuver(c, "parry") ? foeDie(c) : "", missiles: atk && !is24 && !c.form && !!foeAb(c, /^Отражение снарядов/), deflect: monk && !!foeAb(c, /^Отражение атак/), stone: stone, absorb: foeSpell(c, st, "Поглощение стихий") };
  }
  var FOE_CUT = {
    uncanny: ["Невероятное уклонение", "Можно, если видите, кто\u00a0ударил"], parry: ["Парирование", "Можно, если били вблизи. Одна кость превосходства"], missiles: ["Отражение снарядов", "Можно, если стреляли или\u00a0метнули оружие"],
    deflect: ["Отражение атак", ""], stone: ["Каменная стойкость", ""], absorb: ["Поглощение стихий", ""],
    psi: ["Защитное поле", "Одна кость психической энергии"], hunter: ["Улучшенная защита охотника", "До\u00a0конца хода врага"]
  };
  function foeCuts(c, st, f) {
    var have = foeHave(c, st);
    return rulesFoeCuts(c, f.d, f.t, have).map(function (x) {
      x.name = FOE_CUT[x.id][0];
      x.note = [x.half ? "Урон станет " + Math.floor(f.d / 2) : "Снимет " + x.f.replace(/([+-])/, " $1 ").replace("-", "−"), x.id === "absorb" ? foeCost(have.absorb) : x.id === "deflect" && !f.t && charClassLevel(c, "Монах") < 13 ? "Если урон дробящий, колющий или\u00a0рубящий" : FOE_CUT[x.id][1]].filter(Boolean).join(". ");
      return x;
    });
  }
  /** Чем ответить тому, кто ранил: [{ id, name, note, i | wi | sp }] */
  function foeAnswers(c, st, miss) {
    if (foeWhy(c, st)) return [];
    var out = [], blades = c.form ? [] : turnWeapons(c).filter(function (x) { return !rulesWeaponIsRanged(x.w); }), arms = blades.filter(function (x) { return !x.w.unarmed; }), die = foeDie(c);
    var hit = function (id, name, list, note) { list.slice(0, 2).forEach(function (x) { out.push({ id: id, wi: x.i, name: name, note: x.w.name + ". " + note }); }); };
    if (miss) {
      if (rulesFoeManeuver(c, "riposte") && die) hit("riposte", "Ответный удар", arms.length ? arms : blades, "Если били вблизи. Одна кость превосходства");
      return out;
    }
    if (charClassSubclass(c, "Варвар") === "Путь берсерка" && foeAb(c, c.edition === "2024" ? /^Возмездие/ : /^Ответный удар/)) hit("back", "Ударить в\u00a0ответ", (arms.length ? arms : blades).filter(function (x) { return evHurts(c, x.w); }), "Если враг рядом");
    var storm = !st.eco.foe.sv && foeAb(c, /^Гнев бури/), giant = foeAb(c, /: Штормовой$/), sp = foeSpell(c, st, "Адское возмездие"), race = sp ? null : foeAb(c, /^Адское возмездие/);
    if (storm) out.push({ id: "ab", i: storm.i, name: "Гнев бури", note: "Если враг рядом. 2к8 урона молнией или\u00a0громом" });
    if (giant) out.push({ id: "ab", i: giant.i, name: "Гром в\u00a0ответ", note: "Если враг не\u00a0дальше 60\u00a0фт. 1к8 урона звуком" });
    if (sp) out.push({ id: "sp", sp: sp, name: "Адское возмездие", note: "Если видите врага. " + foeCost(sp) });
    if (race) out.push({ id: "ab", i: race.i, name: "Адское возмездие", note: "Если видите врага. Без\u00a0ячейки" });
    return out;
  }
  function foeCanHeal(c) {
    var can = turnCan(c);
    return !!can.heal || ["Второе дыхание", "Наложение рук", "Возложение рук"].some(function (k) { return can.ab[k] && can.ab[k].left > 0; }) ||
      can.casts.some(function (x) { return (x.n || x.free) && !!(resolveSpellEffect(x.s) || {}).heal; });
  }
  function foeHp(c) { var f = rulesFormOwnHp(c) ? c.form : null; return f ? [f.hpCurrent, f.hpMax] : [c.combat.hpCurrent || 0, rulesEffectiveHpMax(c)]; }
  function foeInput(k, v, label, enter) {
    return "<input class='hd-num' type='number' min='0' placeholder='0' inputmode='numeric' data-k='foe-" + k + "' value='" + (foeIn[k] != null ? foeIn[k] : v != null ? v : "") + "' aria-label='" + label + "' oninput=\"sheet2FoeIn('" + k + "',this.value)\" onkeydown=\"if(event.key==='Enter'&amp;&amp;!event.repeat)" + enter + "\">";
  }
  function foeSay(t) { return "Скажите мастеру: «" + t + "»."; }
  function leadFoe(c, st) {
    var f = st.eco.foe, why = foeWhy(c, st), candle = leadCandle(why ? 6 : 1, "reaction"), down = !(foeHp(c)[0] > 0), fall = down && !f.sv, ac = foeAc(c), back = leadLink("sheet2FoeStep('" + (f.s === "cut" ? "dmg" : "num") + "')", "Назад", "foe-back"), h = "", rows = "", u = undoTop();
    if (u === foeBase) u = null; // прошлый удар отменяют на экране хода, а не здесь
    if (f.s === "num") {
      var flash = !why && foeAb(c, /^Защищающая вспышка/);
      h = leadStep(candle, "Какое число назвал мастер?", ["Ваша защита (КД)\u00a0— " + ac + ". Меньше " + ac + "\u00a0— враг промахнулся.", st.eco.duel ? "От\u00a0ударов вблизи до\u00a0вашего хода\u00a0— " + (ac + st.eco.duel) + "." : ""],
        (flash ? "<div class='hd-links hd-pre'>" + leadLink("openAbilitySheet(" + flash.i + ")", "Мастер ещё не\u00a0бросал? Помешайте ему", "foe-flash") + "</div>" : "") + "<div class='hd-in'>" + foeInput("n", f.n, "Число мастера", "sheet2FoeCheck()") + leadMain("sheet2FoeCheck()", "Проверить", "foe-go") + "</div>",
        leadLink("sheet2FoeCheck(1)", "Числа не\u00a0было, просто попал", "foe-any") + leadLink("sheet2FoeCheck(2)", "Урон без\u00a0удара", "foe-sv"));
      back = leadLink("sheet2FoeEnd()", "Меня не\u00a0били", "foe-off");
    } else if (f.s === "nat") {
      h = leadStep(candle, "На\u00a0кубике было 20?", ["Спросите мастера. Двадцатка попадает всегда."],
        "<div class='hd-two'>" + leadMain("sheet2FoeStep('guard')", "Нет", "foe-no", true) + leadMain("sheet2FoeStep('dmg',1)", "Да, 20", "foe-20", true) + "</div>");
    } else if (f.s === "guard" && foeDuel(c, st, f)) {
      h = leadStep(candle, "Били вблизи?", ["Если вблизи, враг промахнулся: ваша защита " + (ac + st.eco.duel) + ", у\u00a0него " + f.n + ".", "«Оборонительный дуэлянт» ещё действует."],
        "<div class='hd-two'>" + leadMain("sheet2FoeDuel(1)", "Вблизи", "foe-near", true) + leadMain("sheet2FoeDuel(0)", "Издалека", "foe-far", true) + "</div>");
    } else if (f.s === "guard") {
      var gs = foeGuards(c, st, f.n), g = gs[0];
      if (!g) { f.s = "dmg"; return leadFoe(c, st); }
      h = leadStep(candle, g.id === "shield" ? "«Щит» вас спасёт" : "Удар можно отбить", ["Защита станет " + (ac + g.plus) + ", а\u00a0у\u00a0врага " + f.n + ".", g.note + "."], leadMain("sheet2FoeGuard('" + g.id + "',this)", g.btn, "foe-g"), leadLink("sheet2FoeStep('dmg')", "Не\u00a0тратить реакцию", "foe-skip"));
      rows = gs.slice(1).map(function (x) { return leadRow("sheet2FoeGuard('" + x.id + "',this)", x.name, x.note, "foe-" + x.id); }).join("");
    } else if (f.s === "miss") {
      rows = foeAnswers(c, st, true).map(function (x) { return leadRow("sheet2FoeAnswer('" + x.id + "',this," + x.wi + ")", x.name, esc(x.note), "foe-a" + x.wi); }).join("");
      h = leadStep(candle, "Мимо!", [foeSay(f.by ? f.by + ", не\u00a0попал" : "Не\u00a0попал"), f.by === "Щит" ? "Защита " + ac + " до\u00a0начала вашего хода." : f.by === "Славная защита" ? "Той же реакцией можете ударить врага оружием, если достаёте." : f.by && st.eco.duel ? "До\u00a0вашего хода так\u00a0же защищены от\u00a0всех ударов вблизи." : ""], leadMain("sheet2FoeEnd()", "Готово", "foe-ok", !!rows), (f.by ? "" : leadLink("sheet2FoeStep('dmg',1)", "На\u00a0кубике было 20", "foe-20")) + leadLink("sheet2FoeEnd(1)", "Ударили ещё раз", "foe-more"));
      if (f.by && !f.held) back = "";
    } else if (f.s === "dmg") {
      var need = rulesFoeTypeMatters(c, foeHave(c, st)) || st.eco.soak || f.ask;
      h = leadStep(candle, "Сколько урона?", [f.nat ? "Двадцатка на\u00a0кубике попадает всегда." : f.sv ? "Урон назовёт мастер, уже после спасброска, если он\u00a0был." : "Враг попал. Урон назовёт мастер.", fall ? "Вы без\u00a0сознания: удар вблизи\u00a0— два провала спасброска, издалека\u00a0— один." : why],
        "<div class='hd-in'>" + foeInput("d", f.d, "Урон", "sheet2FoeDamage(" + (fall ? 1 : 0) + ")") + (fall ? "<div class='hd-two'>" + leadMain("sheet2FoeDamage(1)", "Вблизи", "foe-near") + leadMain("sheet2FoeDamage(0)", "Издалека", "foe-far", true) + "</div>" : leadMain("sheet2FoeDamage(0)", "Дальше", "foe-go")) + "</div>" +
        (need ? "<label class='hd-type'><span>Вид урона</span><select data-k='foe-t' onchange=\"sheet2FoeIn('t',this.value)\"><option value=''>мастер не\u00a0сказал</option>" + DAMAGE_TYPES.map(function (t) { return "<option" + ((foeIn.t != null ? foeIn.t : f.t) === t ? " selected" : "") + ">" + t + "</option>"; }).join("") + "</select></label>" : ""),
        need ? "" : leadLink("sheet2FoeIn('ask',1)", "Вид урона", "foe-type"));
    } else if (f.s === "cut") {
      var cs = foeCuts(c, st, f), x = cs[0];
      if (!x) return "";
      h = leadStep(candle, x.half ? "Уменьшите урон вдвое" : "Уменьшите урон", ["Сейчас " + f.d + " урона. Поможет «" + x.name + "».", x.note + "."], leadMain("sheet2FoeCut('" + x.id + "',this)", x.half ? "Уменьшить" : "Бросить кубик", "foe-c"), leadLink("sheet2FoeCut()", "Просто принять " + f.d, "foe-take"));
      rows = cs.slice(1).map(function (y) { return leadRow("sheet2FoeCut('" + y.id + "',this)", y.name, y.note, "foe-" + y.id); }).join("");
    } else if (f.s === "roll") {
      h = leadStep(candle, "Бросок на\u00a0столе", ["«" + f.cut.name + "» уменьшит урон на\u00a0выпавшее число."]);
      back = "";
    } else {
      var now = foeHp(c), k = f.conc, sum = [], dead = rulesIsDead(c), left = now[0] > 0 ? "Осталось " + now[0] + " из\u00a0" + now[1] : dead ? "Персонаж погиб" : "Вы без\u00a0сознания", tail = "";
      if (f.cut) sum.push(f.d + (f.cut.half ? " пополам" : " − " + f.cut.n) + " («" + f.cut.name + "»)\u00a0= " + f.after);
      if (f.got !== f.after) sum.push(f.got ? (f.got < f.after ? "сопротивление" : "уязвимость") + ": " + f.got : "к\u00a0такому урону вы\u00a0невосприимчивы");
      if (f.temp) sum.push("временные хиты приняли " + f.temp);
      sum = sum.length ? hitUp(sum.join(", ")) + "." : !f.got ? "" : now[0] > 0 && f.was - f.got === now[0] ? "Было " + f.was + ", урон " + f.got + "." : "Урон " + f.got + ".";
      if (k && k.r == null && c.concentration === k.name) {
        h = leadStep(candle, "Удержите заклинание", ["«" + esc(k.name) + "» сорвётся, если выйдет меньше " + k.dc + ".", "Это спасбросок Телосложения. " + left + "."], leadMain("sheet2FoeConc(this)", "Бросить к20", "foe-conc"), leadLink("sheet2FoeConc(this,1)", "Мастер не\u00a0просит", "foe-noconc"));
      } else {
        rows = f.got && now[0] > 0 ? foeAnswers(c, st).map(function (y, i) { return leadRow("sheet2FoeAnswer('" + y.id + "',this," + (y.wi != null ? y.wi : y.i != null ? y.i : 0) + ")", y.name, esc(y.note), "foe-a" + i); }).join("") : "";
        if (now[0] > 0 && f.got && now[0] <= now[1] / 2) tail = foeCanHeal(c) ? st.mine ? "Хитов мало, подумайте о\u00a0лечении." : "Хитов мало: в\u00a0свой ход лечитесь." : now[0] <= now[1] / 4 ? st.mine ? "Хитов мало, лучше отойти." : "Хитов мало: в\u00a0свой ход отойдите." : "";
        var out0 = !(now[0] > 0) && !dead;
        h = leadStep(candle, f.got || !(now[0] > 0) ? left : "Урон не\u00a0прошёл", [out0 ? "В\u00a0свой ход бросите спасбросок от\u00a0смерти. Друзья могут вас вылечить." : "", sum, k && k.r ? "Вышло " + k.r + (k.ok ? ": «" + esc(k.name) + "» держится." : ", нужно " + k.dc + ": «" + esc(k.name) + "» сорвалось.") : "", f.lost ? "«" + esc(f.lost) + "» сорвалось." : "", f.fail ? "Записано провалов спасброска: " + f.fail + "." : "", tail],
          leadMain("sheet2FoeEnd()", "Готово", "foe-ok", !!rows), dead ? "" : leadLink("sheet2FoeEnd(1)", "Ударили ещё раз", "foe-more"));
      }
      back = "";
    }
    return leadHead("По\u00a0вам бьют", st) + h.replace("hd-step now'", "hd-step now hd-foe'") + rows + "<div class='hd-links hd-end'>" + (u ? "<button type='button' class='s2-link' data-k='undo' aria-label='" + esc("Отменить: " + u.name) + "' onclick='turnUndo.undo()'>Отменить</button>" : "") + back + "</div>";
  }
  function foeGet() { var c = getCurrentChar(), st = c && turnState(c); return st && st.eco.foe ? { c: c, st: st, f: battleEco().foe } : null; }
  // второй клик двойного нажатия попал бы в кнопку следующего шага на том же месте
  var foeAt = 0;
  document.addEventListener("click", function (e) {
    if (e.isTrusted && e.detail && Date.now() - foeAt < 400 && e.target.closest && e.target.closest("#rd-battle")) { e.stopPropagation(); e.preventDefault(); }
  }, true);
  function foePaint() {
    foeAt = Date.now();
    saveBattle(); render(); turnShow();
    // с клавиатурой поле ждёт сразу; на телефоне клавиатура закрыла бы вопрос
    var el = document.querySelector("#rd-battle .hd-num");
    if (el && window.matchMedia && matchMedia("(hover: hover)").matches) { el.focus({ preventScroll: true }); if (el.select) el.select(); }
  }
  function foeNum(k, v) {
    var n = parseInt(foeIn[k] != null ? foeIn[k] : v, 10);
    if (n >= 0) return Math.min(n, 999);
    showToast(k === "n" ? "Впишите число, которое назвал мастер" : "Впишите урон, который назвал мастер", "info");
    var el = document.querySelector("#rd-battle .hd-num");
    if (el) el.focus();
    return -1;
  }
  window.sheet2Foe = function () {
    var c = getCurrentChar(), st = c && turnState(c);
    if (!st || rulesIsDead(c) || rulesHitOpen(st.eco.pend)) return;
    foeIn = {}; leadMenu = null; foeBase = undoTop();
    battleEco().foe = { s: "num" };
    foePaint();
  };
  window.sheet2FoeIn = function (k, v) {
    var x = foeGet();
    if (k !== "ask") foeIn[k] = v;
    else if (x) { x.f.ask = 1; foePaint(); }
  };
  window.sheet2FoeStep = function (s, nat) {
    var x = foeGet();
    if (!x || /^(end|roll)$/.test(x.f.s)) return;
    if (nat) x.f.nat = 1; else if (s === "num") { delete x.f.nat; delete x.f.sv; }
    x.f.s = s;
    foePaint();
  };
  window.sheet2FoeCheck = function (any) {
    var x = foeGet(), n = !x ? -1 : any ? 0 : foeNum("n", x.f.n);
    if (n < 0) return;
    ["nat", "by", "far", "held", "sv"].forEach(function (k) { delete x.f[k]; });
    if (any === 2) x.f.sv = 1;
    if (any) { delete x.f.n; foeIn.n = ""; } else x.f.n = n;
    x.f.s = any ? "dmg" : n < foeAc(x.c) ? "miss" : foeGuards(x.c, x.st, n).length || foeDuel(x.c, x.st, x.f) ? "nat" : "dmg";
    if (window.AppLog) AppLog.action("battle", "по\u00a0мне бьют: " + (any === 2 ? "урон без\u00a0удара" : any ? "попал" : n + " против КД " + foeAc(x.c)));
    foePaint();
  };
  window.sheet2FoeDuel = function (near) {
    var x = foeGet();
    if (!x || x.f.s !== "guard" || !foeDuel(x.c, x.st, x.f)) return;
    if (near) { x.f.s = "miss"; x.f.by = "Оборонительный дуэлянт"; x.f.held = 1; } else x.f.far = 1;
    foePaint();
  };
  window.sheet2FoeGuard = function (id, el) {
    var x = foeGet(), g = x && x.f.s === "guard" && foeGuards(x.c, x.st, x.f.n).find(function (y) { return y.id === id; });
    if (!g) return;
    turnUndo.begin(g.name, function () {
      if (g.sp) foeCast(x.c, g.sp, el);
      else {
        rulesTurnSpend(battleEco(), "reaction");
        if (id === "glory") { if (g.res) spendResource(g.res.id, 1); }
        else if (x.c.edition === "2024") battleEco().duel = g.plus;
      }
      var e = battleEco();
      if (e.reaction && e.foe) { e.foe.s = "miss"; e.foe.by = g.name; }
    });
    foePaint();
  };
  // урон записан: хиты, концентрация и реакция — один шаг отмены
  function foeTake(c, f, after) {
    var o = { type: f.t, crit: !!f.near, turn: 1 }, was = foeHp(c)[0], temp = c.combat.hpTemp || 0, conc = c.concentration, fails = function () { return ((c.deathSaves || {}).failures || []).filter(Boolean).length; }, had = fails();
    f.after = after; f.was = was;
    // «Поглощение стихий» держится до моего хода: такой же урон снова вдвое
    if (f.t && battleEco().soak === f.t && !rulesFoeResists(c, f.t)) after = Math.floor(after / 2);
    f.got = rulesDamageAfterDefenses(c, after, f.t);
    f.s = "end";
    if (f.got > 0) foeQuickHP(-after, "Удар врага", o);
    f.temp = Math.max(0, temp - (c.combat.hpTemp || 0));
    if (!(was > 0)) f.fail = Math.max(0, fails() - had);
    if (o.conc) f.conc = o.conc; else if (conc && !c.concentration) f.lost = conc;
    foeIn = {};
    if (typeof renderBattleTracker === "function") renderBattleTracker();
  }
  window.sheet2FoeDamage = function (near) {
    var x = foeGet(), d = x && x.f.s === "dmg" ? foeNum("d", x.f.d) : -1;
    if (d < 0) return;
    x.f.d = d;
    x.f.t = foeIn.t != null ? foeIn.t : x.f.t || "";
    if (near && !(foeHp(x.c)[0] > 0)) x.f.near = 1; else delete x.f.near;
    if (foeCuts(x.c, x.st, x.f).length) x.f.s = "cut";
    else turnUndo.begin("полученный урон " + d, function () { foeTake(x.c, battleEco().foe, d); });
    foePaint();
  };
  window.sheet2FoeCut = function (id, el) {
    var x = foeGet(), f = x && x.f, cut = f && f.s === "cut" && id ? foeCuts(x.c, x.st, f).find(function (y) { return y.id === id; }) : null, c = x && x.c;
    if (!f || f.s !== "cut" || (id && !cut)) return;
    if (!cut) { turnUndo.begin("полученный урон " + f.d, function () { foeTake(c, battleEco().foe, f.d); }); foePaint(); return; }
    turnUndo.begin(cut.name, function () {
      var have = foeHave(c, x.st), e = battleEco();
      if (id === "absorb") { foeCast(c, have.absorb, el); e = battleEco(); if (!e.reaction) return; }
      else rulesTurnSpend(e, "reaction");
      if (id === "parry") spendResource("superiority_dice", 1);
      if (id === "psi") spendResource("psi_dice", 1);
      if (id === "stone" && have.stone.a.res) spendResource(have.stone.a.res.id, 1);
      e.foe.cut = { name: cut.name, half: cut.half ? 1 : 0, n: 0 };
      if (cut.half) { foeTake(c, e.foe, rulesFoeCut(f.d, cut)); if (id === "absorb") battleEco().soak = f.t; return; }
      e.foe.s = "roll";
      saveBattle(); render(); turnWait();
      rollFormula(cut.f, { label: cut.name, openArena: true, onResult: turnUndo.live(function (r) {
        var now = battleEco().foe;
        if (getCurrentChar() !== c || !now || now.s !== "roll") return;
        turnUndo.join(function () { now.cut.n = Math.max(id === "psi" ? 1 : 0, r.total); foeTake(c, now, rulesFoeCut(now.d, cut, now.cut.n)); });
        foePaint();
      }) });
    });
    if (cut.half) foePaint();
  };
  window.sheet2FoeConc = function (el, skip) {
    var x = foeGet(), k = x && x.f.conc;
    if (!k || k.r != null) return;
    if (skip) { turnUndo.begin("концентрация без\u00a0броска", function () { delete battleEco().foe.conc; }); foePaint(); return; }
    turnUndo.begin("спасбросок концентрации", function () {
      var step = turnUndo.last(), c = x.c;
      k.go = 1;
      saveBattle();
      if (step) step.skill = true;
      turnWait();
      quickRoll({ label: "Концентрация СЛ " + k.dc, sides: 20, mod: k.mod, mode: k.mode, onResult: turnUndo.live(function (r) {
        var f = battleEco().foe, q = f && f.conc;
        if (getCurrentChar() !== c || !q || q.r != null) return;
        turnUndo.join(function () {
          q.r = r.total; q.ok = r.total >= q.dc ? 1 : 0;
          if (!q.ok && c.concentration === q.name) endConcentration();
        });
        foePaint();
      }) });
    });
  };
  window.sheet2FoeAnswer = function (id, el, i) {
    var x = foeGet(), c = x && x.c, a = x && /^(end|miss)$/.test(x.f.s) && foeAnswers(c, x.st, x.f.s === "miss").find(function (y) { return y.id === id && (id === "sp" || (y.wi != null ? y.wi : y.i) === i); });
    if (!a) return;
    if (id === "ab") { openAbilitySheet(i); return; } // свечу и запас спишет кнопка в шторке
    turnUndo.begin(a.name, function () {
      delete battleEco().foe;
      if (id === "sp") { foeCast(c, a.sp, el); return; }
      if (id === "riposte") { battleEco().rip = foeDie(c); spendResource("superiority_dice", 1); }
      anchor = el;
      rollWeaponAttack(i, "reaction", x.st.mine ? "own" : undefined);
    });
    saveBattle(); render();
  };
  window.sheet2FoeEnd = function (again) {
    if (!foeGet()) return;
    delete battleEco().foe;
    if (again) sheet2Foe(); else foePaint();
  };

  // ── ХОД-11: остальное чужого хода. eco.ev = { v: run | ask | heal | cast | friend | fall | ready, stat, list, got, was, up } ; ответы реакцией — rulesFoeEvent
  var EV = {
    run: ["Враг убегает от\u00a0меня", "Чем ударите вдогонку?", "Враг уходит, а\u00a0вы его достаёте. Если он\u00a0сначала осторожно отошёл (Отход), бить нельзя."],
    cast: ["Враг колдует", "Помешайте врагу", "Скажите об\u00a0этом мастеру сразу."],
    friend: ["Бьют моего друга", "Помогите другу", "Скажите мастеру раньше, чем он\u00a0продолжит."],
    fall: ["Кто-то падает", "Смягчите падение", ""],
    ready: ["Случилось то, чего я\u00a0ждал", "Что вы\u00a0готовили?", "Это потратит реакцию."]
  };
  var EV_STAT = { str: "Устоять, вырваться, сдвинуть", dex: "Увернуться, удержаться", con: "Стерпеть яд, холод, боль", int: "Вспомнить, разгадать обман ума", wis: "Не\u00a0поддаться чарам, заметить", cha: "Остаться собой, убедить" };
  function evHurt(c) { var h = foeHp(c); return !rulesIsDead(c) && h[0] < h[1]; }
  /** Удар с уроном 0 (голые руки при Силе 8) в чужой ход не предлагаем */
  function evHurts(c, w) { return rulesDiceMean(rulesWeaponDamage(c, w)) + rulesWeaponMods(c, w).damageMod > 0; }
  /** Удары реакцией вблизи: в облике — лучшая атака зверя */
  function evStrikes(c, note) {
    var b = c.form ? turnBeast(c) : null;
    if (c.form) return b && b.attacks && b.attacks.length ? [{ k: "beast", name: b.attacks.slice().sort(function (x, y) { return rulesDiceMean(y.dmg) - rulesDiceMean(x.dmg); })[0].name, note: note || "Удар зверя" }] : [];
    var all = turnWeapons(c).filter(function (x) { return !rulesWeaponIsRanged(Object.assign({}, x.w, { thrownMode: false })) && evHurts(c, x.w); }), arms =all.filter(function (x) { return !x.w.unarmed; });
    return (arms.length ? arms : all).slice(0, 3).map(function (x) { return { k: "hit", i: x.i, name: x.w.name, note: note || "Удар реакцией" }; });
  }
  function evList(c, st, v) {
    if (foeWhy(c, st)) return [];
    if (v === "run") {
      var out = evStrikes(c), war = !c.form && (rulesHasFeat(c, "war_caster") || rulesHasFeat(c, "f24-war_caster"));
      if (war) turnCan(c).spells.filter(function (s) { return !s.reach || /касани/i.test(s.s.range || ""); }).sort(function (a, b) { return b.avg - a.avg; }).slice(0, 2).forEach(function (s) { out.push({ k: "war", id: s.id, name: s.name, note: "Заговор вместо удара, только в\u00a0этого врага" }); });
      return out;
    }
    if (v === "ready") {
      if (!st.eco.ready) return [];
      var list = c.form ? evStrikes(c) : turnWeapons(c).filter(function (x, i, a) { return !x.w.unarmed || a.length === 1; }).filter(function (x) { return evHurts(c, x.w); }).slice(0, 4).map(function (x) { return { k: "hit", i: x.i, name: x.w.name, note: "Удар, который вы\u00a0приготовили" }; });
      if (!c.form && ((c.spells && c.spells.mySpells) || []).length) list.push({ k: "magic", name: "Заклинание", note: "Выберите в\u00a0«Магии». Ячейка уходит при\u00a0подготовке: не\u00a0тратьте её дважды" });
      return list.concat({ k: "other", name: "Другое", note: "Подойти, открыть дверь, дёрнуть рычаг" });
    }
    var abs = abilities(c), sp = {}, res = [];
    Object.keys((RULES_FOE_EVENTS[v] || {}).sp || {}).forEach(function (n) { var x = foeSpell(c, st, n); if (x) sp[n] = x; });
    rulesFoeEvent(c, v, abs.map(function (a) { return { name: a.name, use: a.use, left: a.use === "react" ? turnLeft(c, a) : 0 }; }), Object.keys(sp)).forEach(function (r) {
      if (r.kind === "sp") res.push({ k: "sp", x: sp[r.name], name: r.name, note: r.note + ". " + foeCost(sp[r.name]) });
      else if (r.kind === "ab") res.push({ k: "ab", i: r.i, name: r.name, note: r.note });
      else res = res.concat(evStrikes(c, r.note));
    });
    return res;
  }
  function evRows(c, st) {
    var row = function (v) {
      var list = evList(c, st, v), one = list.length === 1 ? list[0] : null;
      return list.length ? leadRow("sheet2Ev('" + v + "',this)", EV[v][0], esc(v === "run" ? "Можно ударить вдогонку" + (one ? ": " + leadLow(one.name) : "") : v === "ready" ? "Сделаете то, что\u00a0приготовили" : one ? "Поможет «" + one.name + "»" : list.map(function (x) { return x.name; }).filter(function (n, i, a) { return a.indexOf(n) === i; }).slice(0, 2).join(", ")), "ev-" + v) : "";
    };
    var top = ["ready", "run", "friend", "cast"].map(row).filter(Boolean), fall = row("fall");
    // длинный список не влезает на телефон: редкое уходит в строку ссылок
    if (top.length + (fall ? 1 : 0) > 2) return top.join("") + "<div class='hd-links'>" + leadLink("sheet2Ev('ask')", "Мастер просит бросок", "ev-ask") + (evHurt(c) ? leadLink("sheet2Ev('heal')", "Меня вылечили", "ev-heal") : "") + (fall ? leadLink("sheet2Ev('fall',this)", EV.fall[0], "ev-fall") : "") + "</div>";
    return top.join("") + fall + leadRow("sheet2Ev('ask')", "Мастер просит бросок", "Бросим кубик за\u00a0вас", "ev-ask") + (evHurt(c) ? leadRow("sheet2Ev('heal')", "Меня вылечили", "Запишем хиты", "ev-heal") : "");
  }
  function leadEvent(c, st) {
    var eco = st.eco, ev = eco.ev, v = ev.v, why = foeWhy(c, st), candle = leadCandle(why ? 6 : 1, "reaction", v === "ask" || v === "heal"), h = "", rows = "", off = leadLink("sheet2EvEnd()", "Назад", "ev-off");
    if (rulesIsDead(c)) return "";
    if (v === "ask" && ev.done) {
      if (!eco.roll) return "";
      h = leadRollHtml(eco.roll) + (eco.roll.q2 ? "" : "<div class='hd-foot'>" + leadMain("sheet2EvEnd()", "Готово", "ev-ok") + "</div>");
      off = eco.roll.q2 ? "" : leadLink("sheet2Ev('ask')", "Просят ещё бросок", "ev-more");
    } else if (v === "ask" && ev.stat) {
      var a = SAVES_DATA.find(function (s) { return s.key === ev.stat; }), auto = rulesConditionRollMods(c, "save", ev.stat).autoFail;
      h = leadStep(candle, a.name + ": что просит мастер?", ["Спасбросок\u00a0— если с\u00a0вами что-то делают.", "Проверка\u00a0— если делаете вы.", auto.length ? "Спасбросок провален без\u00a0броска: " + esc(auto.map(function (id) { return conditionShortName(c, id); }).join(", ")) + "." : ""],
        "<div class='hd-two'>" + (auto.length ? "" : leadMain("sheet2EvRoll('save',this)", "Спасбросок", "ev-save", true)) + leadMain("sheet2EvRoll('check',this)", "Проверка", "ev-check", true) + "</div>");
      off = leadLink("sheet2Ev('ask')", "Назад", "ev-back");
    } else if (v === "ask" && ev.list) {
      h = leadStep(candle, "Какой навык?", ["Нажмите слово, которое назвал мастер."]);
      rows = LEAD_OWN.map(function (o, i) { return leadRow("sheet2EvRoll(" + i + ",this)", skills[ownSkill(o)].name, o[0], "ev-s" + i); }).join("");
      off = leadLink("sheet2Ev('ask')", "Назад", "ev-back");
    } else if (v === "ask") {
      h = leadStep(candle, "Какое слово назвал мастер?", ["Бросок по\u00a0просьбе мастера ничего не\u00a0тратит."]);
      rows = SAVES_DATA.map(function (s) { return leadRow("sheet2EvStat('" + s.key + "')", s.name, EV_STAT[s.key], "ev-" + s.key); }).join("") + leadRow("sheet2EvStat()", "Другое слово", "Скрытность, Внимательность и\u00a0другие навыки", "ev-list");
    } else if (v === "heal" && ev.got != null) {
      var now = foeHp(c);
      h = leadStep(candle, "Стало " + now[0] + " из\u00a0" + now[1], ["Было " + ev.was + ", прибавилось " + ev.got + ".", ev.got < ev.n ? "Больше " + now[1] + " не\u00a0бывает, лишнее пропало." : "", ev.up ? "Вы\u00a0снова в\u00a0сознании." + ((c.conditions || []).indexOf("prone") !== -1 ? " Вы\u00a0лежите: встаньте в\u00a0свой ход." : "") : ""], leadMain("sheet2EvEnd()", "Готово", "ev-ok"));
      off = "";
    } else if (v === "heal") {
      if (!evHurt(c)) return "";
      var hp = foeHp(c);
      h = leadStep(candle, "На\u00a0сколько вылечили?", ["Сейчас у\u00a0вас " + hp[0] + " из\u00a0" + hp[1] + "."], "<div class='hd-in'>" + foeInput("h", null, "Сколько хитов вернули", "sheet2EvHeal()") + leadMain("sheet2EvHeal()", "Записать", "ev-go") + "</div>");
    } else {
      var list = EV[v] ? evList(c, st, v) : [];
      if (!list.length) return "";
      h = leadStep(candle, EV[v][1], [v === "run" && (rulesHasFeat(c, "sentinel") || rulesHasFeat(c, "f24-sentinel")) ? "Враг уходит, а\u00a0вы его достаёте. У\u00a0вас «Страж»: бить можно, даже если он\u00a0осторожно отошёл (Отход)." : EV[v][2]]);
      rows = list.map(function (x, i) { return leadRow("sheet2EvGo(" + i + ",this)", esc(x.name), esc(x.note), "ev-g" + i); }).join("");
    }
    var u = undoTop();
    return leadHead(EV[v] ? EV[v][0] : v === "ask" ? "Мастер просит бросок" : "Вас вылечили", st) + h + rows + "<div class='hd-links hd-end'>" + (u && u !== foeBase && !(eco.roll && eco.roll.q2) ? "<button type='button' class='s2-link' data-k='undo' aria-label='" + esc("Отменить: " + u.name) + "' onclick='turnUndo.undo()'>Отменить</button>" : "") + off + "</div>";
  }
  function evGet() { var c = getCurrentChar(), st = c && turnState(c); return st && st.eco.ev && !rulesHitOpen(st.eco.pend) ? { c: c, st: st, ev: battleEco().ev } : null; }
  window.sheet2Ev = function (v, el) {
    var c = getCurrentChar(), st = c && turnState(c), eco;
    if (!st || rulesIsDead(c) || rulesHitOpen(st.eco.pend)) return;
    eco = battleEco();
    if (!eco.ev) foeBase = undoTop();
    foeIn = {}; leadMenu = null;
    if (eco.roll && eco.roll.ask) delete eco.roll;
    var list = v === "run" ? evList(c, st, v) : [];
    eco.ev = { v: v };
    if (list.length === 1) { eco.ev.one = 1; return sheet2EvGo(0, el); }
    foePaint();
  };
  window.sheet2EvStat = function (k) {
    var x = evGet();
    if (!x || x.ev.v !== "ask") return;
    if (k) x.ev.stat = k; else x.ev.list = 1;
    foePaint();
  };
  window.sheet2EvEnd = function () {
    var e = battleEco();
    delete e.ev;
    if (e.roll && e.roll.ask) delete e.roll;
    foePaint();
  };
  /** Бросок по просьбе мастера: save | check по ev.stat или номер навыка */
  window.sheet2EvRoll = function (k, el) {
    var x = evGet(), c = x && x.c, key = x && x.ev.stat, live;
    if (!x || x.ev.v !== "ask" || x.ev.done) return;
    var name = typeof k === "number" ? skills[ownSkill(LEAD_OWN[k])].name : (k === "save" ? "Спасбросок: " : "Проверка: ") + SAVES_DATA.find(function (s) { return s.key === key; }).name;
    var o = { auto: true, onResult: function (r, why) {
      if (getCurrentChar() !== c || !live) return;
      live(r, why);
    } };
    anchor = el;
    onPick = function () { turnUndo.begin(name, function () {
      var step = turnUndo.last();
      if (step) step.skill = true;
      live = turnUndo.live(function (r, why) {
        var e = battleEco();
        if (!e.ev || e.ev.v !== "ask") return;
        e.ev.done = 1;
        e.roll = { ask: 1, at: (e.made || []).length, m: r.mode === "adv" || r.mode === "dis" ? r.mode : "normal", n: r.natural, t: r.total, b: r.total - r.natural, r1: r.r1 != null ? r.r1 : r.natural, r2: r.r2 != null ? r.r2 : r.k2, why: why || "" };
        if (window.AppLog) AppLog.action("battle", "мастер просит бросок: " + name + ", вышло " + r.total);
        foePaint();
      });
      turnWait();
    }); };
    if (typeof k === "number") rollSkillCheck(ownSkill(LEAD_OWN[k]), o);
    else if (k === "save") rollSavingThrow(key, o);
    else rollAbilityCheck(key, o);
  };
  window.sheet2EvHeal = function () {
    var x = evGet(), n = x && x.ev.v === "heal" && x.ev.got == null ? parseInt(foeIn.h, 10) : -1;
    if (!x) return;
    if (!(n > 0)) { if (x.ev.got == null) showToast("Впишите, сколько хитов вернули", "info"); return; }
    n = Math.min(n, 999);
    turnUndo.begin("лечение " + n, function () {
      var was = foeHp(x.c)[0], e = battleEco().ev;
      foeQuickHP(n, "Меня вылечили", { turn: 1 });
      e.n = n; e.was = was; e.got = foeHp(x.c)[0] - was;
      if (!(was > 0)) e.up = 1;
      foeIn = {};
      if (typeof renderBattleTracker === "function") renderBattleTracker();
    });
    foePaint();
  };
  window.sheet2EvGo = function (i, el) {
    var x = evGet(), c = x && x.c, v = x && x.ev.v, a = x && EV[v] && evList(c, x.st, v)[i];
    if (!a) return;
    if (x.ev.one) delete battleEco().ev; // «Отменить» вернёт к ожиданию, а не к списку из одной строки
    if (a.k === "ab") { openAbilitySheet(a.i); return; } // свечу и запас спишет кнопка в шторке
    if (a.k === "magic") { delete battleEco().ev; saveBattle(); switchTab("spells", null); return; }
    var say = v === "ready" ? "делаю то, что\u00a0приготовил" : a.k === "sp" ? "накладываю «" + a.name + "»" + (a.name !== "Контрзаклинание" ? "" : c.edition === "2024" ? ", " + rulesFailSay("con", (!isMulticlass(c) && c.spells.dc) || 8 + castSpellAttackMod(c, a.x.s), "заклинание врага срывается, его ячейка цела") : " " + a.x.o.level + "-го\u00a0круга. Если заклинание врага выше, я\u00a0кидаю проверку" + (!isMulticlass(c) && { "ИНТ": " Интеллекта", "МУД": " Мудрости", "ХАР": " Харизмы" }[c.spells.stat] || "") + ": нужно 10\u00a0плюс круг его заклинания") : "";
    if (a.k === "beast") {
      var b = turnBeast(c), best = b.attacks.slice().sort(function (p, q) { return rulesDiceMean(q.dmg) - rulesDiceMean(p.dmg); })[0];
      anchor = null;
      beastRoll(c, [best], 0, 0, function (fn) { turnUndo.begin(a.name, function () { var e = battleEco(); delete e.ev; if (v === "ready") delete e.ready; rulesTurnSpend(e, "reaction"); fn(); }); });
      saveBattle(); render();
      return;
    }
    turnUndo.begin(a.name, function () {
      var e = battleEco();
      delete e.ev;
      if (v === "ready") delete e.ready;
      if (a.k === "sp") { foeCast(c, a.x, el); e = battleEco(); if (e.reaction) e.say = say; return; }
      if (a.k === "other") { rulesTurnSpend(e, "reaction"); e.say = say; return; }
      anchor = el || null;
      if (a.k === "hit" && v !== "ready" && !_weaponAt(c, a.i).unarmed) _weaponAt(c, a.i).thrownMode = false;
      if (a.k === "war") castSpell(a.id, { react: true });
      else rollWeaponAttack(a.i, "reaction", x.st.mine ? "own" : undefined);
      anchor = null;
    });
    saveBattle(); render();
  };

  function leadMore(c) {
    var st = turnState(c), x = st && st.mine && leadOn(c) && leadNow && leadNow.c === c.id && !leadNow.k && leadNow.p.steps[0];
    return x && x.do.atk ? "<div class='tr-hit-b'>" + hitBtn("Ещё удар", "sheet2Lead(this)", "s2-btn") + "</div>" : "";
  }
  window.sheet2TurnView = function (v) {
    var c = getCurrentChar();
    if (!c) return;
    if (v === "all") c.turnView = "all"; else delete c.turnView;
    leadMenu = null;
    saveToLocal(); render();
  };
  window.sheet2LeadAsk = function (w) {
    var a = BATTLE_DATA.ask || {}, eco = battleEco();
    if (w === "many") a = { where: a.where, sub: 1 };
    else if (w === "down") a = { down: 1 };
    else if (w === "up") a = null;
    else a = { where: w };
    if (a) BATTLE_DATA.ask = a; else delete BATTLE_DATA.ask;
    leadMenu = null;
    if (a && !a.sub && eco.lead) delete eco.lead.left; // обстановку назвал игрок: к врагу снова можно идти
    leadAlt = false;
    saveBattle(); render();
  };
  window.sheet2LeadBeyond = function () { if (BATTLE_DATA.ask) BATTLE_DATA.ask.beyond = 1; leadAlt = false; saveBattle(); render(); };
  window.sheet2LeadAlt = function () { leadAlt = !leadAlt; render(); };
  window.sheet2LeadMenu = function (v, all) {
    var c = getCurrentChar();
    leadMenu = v && c ? { v: v, all: all, at: undoTurn(c) } : null;
    render(); turnShow();
  };
  /** Выбрано в «Хочу другое»: приём становится советом, бросок — отдельным нажатием; -1 — вернуть прежний совет */
  window.sheet2LeadPick = function (i) {
    var c = getCurrentChar(), r = leadMenu && leadMenu.rows && leadMenu.rows[i], eco = battleEco();
    if (i < 0) delete eco.plan;
    else if (!c || !r || leadMenu.at !== undoTurn(c)) return;
    else {
      eco.plan = { id: r.o.id, at: 0, want: 1 };
      if (r.o.raw) eco.plan.raw = r.o.raw;
      if (window.AppLog) AppLog.action("battle", "хочу другое: " + r.t);
    }
    leadMenu = null; leadAlt = false;
    saveBattle(); render(); turnShow();
  };
  /** «Придумал своё»: мастер разрешил (i нет) или назвал навык */
  window.sheet2LeadOwn = function (i, el) {
    var c = getCurrentChar(), st = c && turnState(c), o = LEAD_OWN[i];
    if (!st || !st.mine || rulesTurnBlock(c) || rulesHitOpen(st.eco.pend)) return;
    var eco = battleEco(), by = leadFree(c, eco) ? "action" : "", ask = BATTLE_DATA.ask || {}, title = "Придумал своё" + (o ? ": " + skills[ownSkill(o)].name : "");
    var next = { id: "own", at: 0, after: Object.assign({}, eco.lead, { where: ask.where }), k: by, t: o ? skills[ownSkill(o)].name : title, say0: eco.say || "", say: o ? "" : "делаю, что\u00a0придумал" };
    var pay = function () { leadDone(c, title, next, function (e) {
      var step = turnUndo.last();
      if (step && o) step.skill = true;
      if (by) rulesTurnSpend(e, by);
      if (o) turnWait();
    }); };
    if (!o) return pay();
    anchor = el; onPick = pay;
    rollSkillCheck(ownSkill(o), { auto: true, onResult: leadRolled });
  };
  window.sheet2LeadGrab = function (el) {
    var c = getCurrentChar(), st = c && turnState(c), eco = st && st.eco;
    if (!st || !st.mine || rulesTurnBlock(c) || rulesHitOpen(eco.pend) || !leadGrab(c, eco)) return;
    eco = battleEco();
    var x = { do: { act: "Захват" }, by: "action" }, title = "Захват";
    var next = { id: "own", at: 0, after: Object.assign({}, eco.lead, { where: BATTLE_DATA.ask.where }), k: "action", t: title, say0: eco.say || "", say: leadSay(c, x) };
    leadDo(c, x, function (fn) { leadDone(c, title, next, fn); }, el);
  };
  // шаг, который лист делает сам, без окна броска
  function leadDone(c, title, next, fn, stay) {
    turnUndo.begin(title, function () {
      var e = battleEco();
      leadFold(e);
      fn(e);
      leadApply(c, e, next);
      saveToLocal();
      if (!stay) turnSaved();
    });
  }
  window.sheet2LeadFell = function () {
    var st = turnState(getCurrentChar());
    if (st && st.solo) battleMarkDown();
    delete BATTLE_DATA.ask;
    saveBattle(); render();
  };
  window.sheet2LeadDeath = function () {
    var c = getCurrentChar(), eco = battleEco();
    if (!c || (eco.once && eco.once.death)) return;
    (eco.once = eco.once || {}).death = 1;
    rollDeathSave();
    saveBattle(); render();
  };
  /** Нажат шаг, показанный на экране */
  window.sheet2Lead = function (el) {
    var c = getCurrentChar(), st = c && turnState(c), L = leadNow, x = L && L.p.steps[L.k];
    if (!st || !st.mine || !x || L.c !== c.id || rulesTurnBlock(c)) return;
    var p = L.p, d = x.do, eco = battleEco(), more = d.n > 1 ? 1 : 0, own = Math.max(0, Math.min(p.own || 0, L.k + 1 - more - (p.pre || 0))), title = leadTitle(c, x);
    var next = { id: p.id, at: (p.at || 0) + own, after: x.after, go: L.k > 0, k: x.by, t: d.atk ? (_weaponAt(c, d.i) || {}).name || "Удар" : d.sp != null ? (leadSpell(c, d.sp) || {}).name : /^(ab|focus|rep)$/.test(Object.keys(d)[0]) ? x.label : d.act || title, strike: d.atk ? 1 : 0, down: (BATTLE_DATA.ask || {}).down ? 1 : 0, say0: eco.say || "", say: leadSay(c, x) };
    if (p.raw) next.raw = p.raw;
    if (d.ab && x.need) { next.need = x.need; next.n = x.n; }
    var now = function (fn, stay) { leadDone(c, title, next, fn, stay); };
    if (d.mv) return now(function (e) {
      if (d.mv === "stand") { toggleCondition("prone"); e.moved = (e.moved || 0) + Math.floor(turnSpeed(c) / 2); }
      else if (!x.extra) e.moved = rulesTurnMove(turnSpeed(c), e)[1];
    });
    if (d.pet) return now(function (e) {
      if (x.by) rulesTurnSpend(e, x.by);
      if (x.by === "action" && d.pet === "attack" && c.edition !== "2024" && charClassLevel(c, "Следопыт") >= 5) e.free = { n: 1 };
    });
    if (d.item) return leadPotion(c, x, now);
    if (d.act) return leadDo(c, x, now, el);
    if (d.beast) return leadBeast(c, now);
    // остальное делают готовые функции: шаг закроет leadSync, когда свеча погаснет
    leadFold(eco);
    eco.plan = Object.assign({ id: "", at: 0 }, eco.plan, { next: next, was: leadKey(c) });
    if (d.atk) {
      var w = _weaponAt(c, d.i);
      if (w && !w.unarmed && rulesWeaponIsThrowable(Object.assign({}, w, { thrownMode: false }))) w.thrownMode = d.atk === "ranged";
      sheet2Strike(el, d.i, d.atk === "offhand" || x.by === "bonus" ? "bonus" : undefined);
    } else if (d.sp != null) {
      var s = leadSpell(c, d.sp), opts = s && s.level ? _castableSlotOptions(c, s) : [], o = opts.find(isFreeOpt) || opts.slice().sort(function (a, b) { return a.level - b.level; })[0];
      if (d.quick) sheet2Cast(el, d.sp, 1, o && o.type, o && o.level); else sheet2Cast(el, d.sp, 0, o && o.type, o && o.level);
    } else if (d.rep != null) { if (leadRepeat(c, d.rep).down) sheet2MarkMove(d.rep); else sheet2Repeat(el, d.rep); }
    else if (d.ab) sheet2TurnUse(d.i, el);
    else if (d.focus) turnUndo.begin(d.focus, function () {
      sheet2TurnFocus(rulesMonkFocus(c).findIndex(function (o) { return o[0] === d.focus; }));
      var e = battleEco();
      if (e.dashAsk) { if (x.as === "Рывок") rulesTurnDash(e, "bonus"); else delete e.dashAsk; turnSaved(); }
    });
  };
  function leadDo(c, x, now, el) {
    var name = x.do.act, skill = leadSkill(c, x), i = skill ? skills.findIndex(function (s) { return s.name.indexOf(skill) === 0; }) : -1;
    var pay = function () { now(function (e) {
      var step = turnUndo.last();
      if (step && i >= 0) step.skill = true;
      if (x.need) leadSpend(c, x.need, x.n);
      if (/^(Толчок|Захват)$/.test(name) && x.by === "action") rulesTurnHit(c, e, { unarmed: true }, null); else rulesTurnSpend(e, x.by || "action");
      if (name === "Рывок") rulesTurnDash(e, x.by);
      if (name === "Подготовка") e.ready = 1;
      if (name === "Продлить ярость") e.raged = 1;
      if (i >= 0) turnWait();
    }); };
    if (i < 0) return pay();
    anchor = el; onPick = pay;
    rollSkillCheck(i, { auto: true, onResult: leadRolled });
  }
  function leadPotion(c, x, now) {
    var it = ((c.inventory && c.inventory.potion) || []).find(function (q) { return q && q.name === x.do.name && (q.qty == null || parseInt(q.qty, 10) > 0); }), f = it && _qsHealFormula(it);
    if (!it) return;
    now(function () {
      it.qty = (it.qty == null ? 1 : parseInt(it.qty, 10)) - 1;
      turnUndo.item({ item: it });
      sheet2TurnMark(c, { kind: "item", key: x.by, title: it.name });
      renderInventory();
      if (f) rollFormula(f, { label: it.name, openArena: true, onResult: function (r) {
        if (!r || !(r.total > 0)) return;
        if (x.other) sheet2SpellSay(c, "друг вылечен на\u00a0" + r.total + " " + plu(r.total, "хит", "хита", "хитов")); else quickHP(r.total, it.name);
      } });
    });
  }
  // Облик: по броску на каждую атаку зверя, вопрос и урон — как у луча заклинания
  function leadBeast(c, now) {
    var b = turnBeast(c), multi = b && (b.traits || []).some(function (t) { return t.name === "Мультиатака"; });
    if (!b || !b.attacks || !b.attacks.length) return;
    var list = b.attacks.slice();
    if (!multi) list = [list.sort(function (x, y) { return rulesDiceMean(y.dmg) - rulesDiceMean(x.dmg); })[0]];
    beastRoll(c, list, 0, 0, function (fn) { now(function (e) { rulesTurnSpend(e, "action"); e.attacked = 1; fn(); }); });
  }
  function beastRoll(c, list, i, got, run) {
    var a = list[i], hint = rulesConditionRollMods(c, "attack", null, { ranged: false, stat: "str" }), mod = parseInt(String(a.hit).replace("−", "-"), 10) || 0;
    hint.auto = true;
    showRollModePopup(function (mode) {
      run(function () {
        var p = battleEco().pend = { i: "sp", by: "", sp: { n: a.name, f: a.dmg, type: a.dmgType || "", ray: i + 1, of: list.length, bs: list, got: got } }, bonus = mod + hint.penalty;
        delete battleEco().say;
        turnWait();
        quickRoll({ label: a.name + " · атака", sides: 20, mod: bonus, mode: mode, attack: true, quiet: true, onResult: function (r) {
          if (sheet2HitLand(c, p, hitWeapon(c, p), r, bonus, hint)) sheet2HitShow();
        } });
      });
    }, hint);
  }
  // ХОД-2: отмена. Шаг — снимок боевых полей до нажатия; всё, что случилось позже без своего шага
  // (урон заклинания по врагам, потраченная стрела), возвращается вместе с ним. Живёт только в памяти.
  var undoList = [], undoKept = [], undoDepth = 0, undoSeq = 0, undoFor = null;
  function undoTurn(c) { return (BATTLE_DATA.round || 1) + ":" + BATTLE_DATA.currentTurn + ":" + c.id; }
  function undoUsed(o) { var r = {}; Object.keys(o || {}).forEach(function (k) { if (o[k]) r[k] = o[k]; }); return r; }
  // hp — шаг своих хитов: ячейки, ресурсы и ход он не трогает
  function undoData(c, hp) {
    var d = { h: { hpCurrent: c.combat.hpCurrent, hpTemp: c.combat.hpTemp || 0, hpMax: c.combat.hpMax },
      c: { deathSaves: c.deathSaves, conditions: c.conditions || [], concentration: c.concentration || null, concentrationData: c.concentrationData || null, activeSpellEffects: c.activeSpellEffects || [], effects: c.effects || [], form: c.form || null } };
    if (!hp) {
      d.c.resources = undoUsed(c.resources);
      d.c.attackExtras = c.attackExtras || {};
      if (c.spells) d.s = { slotsUsed: undoUsed(c.spells.slotsUsed), pactUsed: c.spells.pactUsed || 0, slots: Object.assign({}, c.spells.slots), slotsExtra: undoUsed(c.spells.slotsExtra) };
    }
    return JSON.stringify(d);
  }
  function undoBattle() {
    var e = BATTLE_DATA.economy;
    return JSON.stringify(Object.assign({}, BATTLE_DATA, { economy: e && Object.keys(e).length ? e : null }));
  }
  // Последний шаг; нажатия, после которых ничего не изменилось, выпадают
  function undoTop() {
    var c = getCurrentChar();
    if (!c || undoFor !== c.id || !turnState(c)) return null;
    while (!undoDepth && undoList.length) {
      var s = undoList[undoList.length - 1];
      if (s.items.length || undoData(c, s.hp) !== s.data || (!s.hp && undoBattle() !== s.battle)) break;
      undoList.pop();
    }
    return undoList[undoList.length - 1] || null;
  }
  var turnUndo = window.turnUndo = {
    begin: function (name, fn, o) {
      var c = getCurrentChar(), hp = !!(o && o.hp);
      if (!c || !turnState(c) || (undoDepth && !hp)) return fn();
      if (undoFor !== c.id) { turnUndo.clear(); undoFor = c.id; }
      var last = undoTop();
      if (!(o && o.merge && last && last.name === name)) {
        undoList.push({ name: name || "последнее действие", hp: hp, data: undoData(c, hp), battle: undoBattle(), turn: undoTurn(c), items: [], dice: [], hist: hpHistory[0],
          crit: [_weaponCritPending, _smiteCritIndex, _strikeCritIndex] });
        if (undoList.length > 10) undoList.shift();
      }
      undoDepth++;
      try { return fn(); } finally { undoDepth--; }
    },
    // продолжение прошлого нажатия: своего шага не заводит
    join: function (fn) { undoDepth++; try { return fn(); } finally { undoDepth--; } },
    clear: function () { undoList = []; undoKept = []; undoFor = null; },
    last: function () { return undoList[undoList.length - 1] || null; },
    top: undoTop,
    // отложенное действие молчит, если его успели отменить
    live: function (fn) { var s = undoSeq; return function () { if (s === undoSeq) return fn.apply(this, arguments); }; },
    item: function (shot) { var s = turnUndo.last(); if (s) s.items.push(shot); },
    // выпавшая к20 переживает отмену: в этом же ходу следующий такой бросок возьмёт её
    note: function (step, tag, d) { if (step) step.dice.push({ tag: tag, r1: d.r1, r2: d.r2 != null ? d.r2 : d.k2 }); },
    d20: function (mode, tag) {
      var c = getCurrentChar();
      if (!c || !undoKept.length || !turnState(c)) return null;
      for (var i = undoKept.length - 1; i >= 0; i--) if (undoKept[i].tag === tag && undoKept[i].turn === undoTurn(c)) break;
      if (i < 0) return null;
      var k = undoKept.splice(i, 1)[0], two = mode === "adv" || mode === "dis";
      var r2 = !two ? null : k.r2 != null ? k.r2 : Math.floor(Math.random() * 20) + 1;
      var n = !two ? k.r1 : mode === "adv" ? Math.max(k.r1, r2) : Math.min(k.r1, r2);
      return { roll: n, r1: k.r1, r2: r2, k2: k.r2, mode: mode || "normal", isCrit: n === 20, isFail: n === 1, kept: true };
    },
    // хиты вернули из тоста: более поздние шаги не должны принести старые
    hpBack: function (step) {
      var i = undoList.indexOf(step), c = getCurrentChar();
      if (i < 0 || !c) return;
      var now = JSON.parse(undoData(c, true));
      undoList.slice(i + 1).forEach(function (s) {
        var d = JSON.parse(s.data);
        d.h = now.h;
        ["deathSaves", "conditions", "form"].forEach(function (k) { if (k in now.c) d.c[k] = now.c[k]; else delete d.c[k]; });
        s.data = JSON.stringify(d);
      });
      undoList.splice(i, 1);
    },
    undo: function () {
      var s = undoTop(), c = getCurrentChar();
      if (!s) { render(); return false; }
      undoList.pop();
      undoSeq++;
      _hpUndoSeq++;
      _attackDamageToken++;
      _qsLastUse = {};
      var d = JSON.parse(s.data), conc = (c.concentration || null) !== d.c.concentration;
      Object.assign(c.combat, d.h);
      if (!("deathSaves" in d.c)) delete c.deathSaves;
      Object.assign(c, d.c);
      if (d.s) Object.assign(c.spells, d.s);
      if (!s.hp || conc) BATTLE_DATA = JSON.parse(s.battle);
      s.items.forEach(function (x) {
        if (x.done) return;
        x.done = true;
        if (_ammoLast === x) _ammoLast = null;
        x.item.qty = (parseInt(x.item.qty, 10) || 0) + 1;
      });
      if (!s.hist || hpHistory.indexOf(s.hist) !== -1) while (hpHistory.length && hpHistory[0] !== s.hist && hpHistory[0].charId === c.id) hpHistory.shift();
      if (s.insp) c.inspiration = true;
      _weaponCritPending = s.crit[0]; _smiteCritIndex = s.crit[1]; _strikeCritIndex = s.crit[2];
      s.dice.slice().reverse().forEach(function (x) { undoKept.push({ tag: x.tag, r1: x.r1, r2: x.r2, turn: s.turn }); });
      if (window.AppLog) AppLog.action("battle", "отменено: " + s.name);
      popCancel = null;
      closePop();
      turnOpen = "";
      turnHold = false;
      if (_diceModalActive()) closeDiceModal();
      saveBattle();
      ["calcStats", "calcSpellStats", "loadDeathSaves", "loadConditions", "loadEffects", "calculateAC", "updateConcentrationDisplay", "renderEffectsGrid", "updateSpellActiveBadges", "renderSpellSlots", "renderMySpells", "renderClassResources", "renderInventory", "renderQuickDock",
        "renderWeapons", "renderWildShape", "renderBattleCastPanels", "updateHPDisplay", "updateStatusBar", "renderBattleTracker"].forEach(function (n) { if (typeof window[n] === "function") window[n](); });
      render();
      showToast("Отменено: " + s.name, "info");
      return true;
    }
  };
  // ХОД-4: к20 лёг — «Скажите мастеру», «Попал / Мимо», урон. Один блок на столе и на экране хода
  window.sheet2Pend = function (c) { var st = c && turnState(c); return (st && st.eco.pend) || null; };
  function hitNow() { var c = getCurrentChar(), p = sheet2Pend(c), w = hitWeapon(c, p); return w ? { c: c, p: p, w: w } : null; }
  // ХОД-5: удар заклинанием — p.sp вместо оружия: n имя, f урон луча, of лучей, ray который, miss половина при промахе, db эффект на цель
  function hitWeapon(c, p) {
    var s = p && p.sp;
    return s ? { sp: s, name: s.n + (s.of > 1 && !s.bs ? ", луч " + s.ray + " из\u00a0" + s.of : ""), damage: s.f, type: s.type || "" } : p ? _weaponAt(c, p.i) : null;
  }
  var hitFly = null; // удар, урон которого сейчас катится
  // урон заклинания обещан, но не брошен (страницу перезагрузили)
  function hitOwes(p) { return !!p.sp && !!p.sp.f && !p.dm && hitFly !== p && (p.out === "hit" || (p.out === "miss" && !!p.ok && !!p.sp.miss)); }
  function hitNext(p) { return !!p.sp && p.sp.ray < p.sp.of && !!p.out && !rulesHitOpen(p) && (!!p.dm || (p.out === "miss" && !p.sp.miss)); }
  // взрыв после атаки («Ледяной кинжал») — попала она или нет
  function hitBurst(p) { return !!p.sp && !!p.sp.bu && hitFly !== p && !!p.out && !rulesHitOpen(p) && !hitOwes(p) && !hitNext(p); }
  function hitGraze(c, w) { return w.sp ? 0 : rulesGrazeDamage(c, w, isWeaponMastered(c, w) && (getWeaponMasteryProp(c, w) || {}).id === "graze"); }
  // ХОД-5в: «Добавить» к попаданию. p.a — уже добавлено или отказались, p.qa — открытый вопрос: sneak | man
  function hitMast(c, w) { return w.sp || w.unarmed || !isWeaponMastered(c, w) ? null : getWeaponMasteryProp(c, w); }
  function hitAdds(c, p, w) {
    if (p.sp || !p.d || !p.dm || hitFly === p || (p.n && p.out !== "hit")) return [];
    var left = function (id) { var r = id === "focus" ? focusRes(c) : resDefs(c).find(function (x) { return x.id === id; }); return r ? resParts(c, r, getResourceMax(r, c)).left : 0; };
    var smite = _canDivineSmite(c, w) && !sheet2SmiteWhy(c) && _smiteOptions(c).length > 0;
    var out = rulesHitAdds(c, battleEco(), w, { smite: smite, left: left }), m = hitMast(c, w), x = m && RULES_HIT_MASTERY[m.id];
    if (x && x.btn && !(p.a && p.a.mast)) out.push({ id: "mast", name: m.name, x: x, cost: "приём оружия" });
    return out;
  }
  function hitAddHtml(c, p, w) {
    var adds = hitAdds(c, p, w), ask = p.qa && adds.find(function (a) { return a.id === p.qa; }), quiet = "s2-btn tr-quiet";
    if (!adds.length) return "";
    if (ask && ask.id === "sneak") return "<p class='tr-hit-k'>Рядом с\u00a0врагом, в\u00a05\u00a0фт, есть ваш друг, который может действовать?</p><div class='tr-hit-b'>" + hitBtn("Да, рядом", "sheet2HitAdd('sneak',1)", quiet) + hitBtn("Нет", "sheet2HitAdd('sneak',0)", quiet) + "</div>";
    if (ask) {
      var names = hitManNames(c);
      return "<p class='tr-hit-k'>Какой приём?</p><div class='tr-hit-b'>" + ask.list.map(function (id) { return hitBtn(esc(names[id] || id), "sheet2HitAdd('man','" + id + "')", quiet); }).join("") + "</div><div class='tr-hit-l'>" + hitBtn("Не\u00a0надо", "sheet2HitAdd('man',0)") + "</div>";
    }
    return "<p class='tr-hit-k'>Добавить</p><div class='tr-hit-b'>" + adds.map(function (a) { return hitBtn(esc(a.name) + (a.dice || a.cost ? " <small>" + (a.dice ? "+" + a.dice : a.cost) + "</small>" : ""), "sheet2HitAdd('" + a.id + "')", quiet); }).join("") + "</div>";
  }
  function hitManNames(c) {
    var out = {};
    ccGetAllChoicesFor(c).forEach(function (it) { if (it.choice.id === "maneuvers") Object.keys(it.choice.optionsDict || {}).forEach(function (k) { out[k] = it.choice.optionsDict[k].name; }); });
    return out;
  }
  window.sheet2HitAdd = function (id, arg) {
    var x = hitNow(), a = x && hitAdds(x.c, x.p, x.w).find(function (y) { return y.id === id; });
    if (!a) return;
    var c = x.c, p = x.p, w = x.w;
    if (id === "smite") { openDivineSmite(p.i); return; } // ячейку спишет выбор
    if (id === "man" && arg == null && a.list.length === 1) arg = a.list[0];
    if (arg == null && (id === "man" || a.ask)) { p.qa = id; sheet2HitShow(); return; }
    if (arg === 0) { delete p.qa; if (id === "sneak") (p.a = p.a || {}).sneak = 1; sheet2HitShow(); return; }
    var man = id === "man" ? RULES_HIT_MANEUVERS[arg] : null, name = man ? hitManNames(c)[arg] || a.name : a.name;
    turnUndo.begin(name, function () {
      delete p.qa;
      delete battleEco().say;
      (p.a = p.a || {})[id] = 1;
      if (id === "stun" || id === "mast") {
        if (id === "stun") {
          spendResource(focusRes(c).id, 1);
          if (c.edition === "2024") battleTurnOnce(["a:Ошеломляющий удар"]);
          p.dm = rulesFailSay("con", rulesHitDC(c, "stun"), c.edition === "2024" ? "ошеломлён до\u00a0начала моего следующего хода, при\u00a0успехе до\u00a0того\u00a0же срока скорость вдвое меньше и\u00a0следующая атака по\u00a0нему с\u00a0преимуществом" : "ошеломлён до\u00a0конца моего следующего хода");
        } else p.dm = a.x.save ? rulesFailSay(a.x.save, rulesHitDC(c, "mast", w), a.x.fail) : a.x.say;
        if (window.AppLog) AppLog.action("combat", name + " «" + w.name + "»");
        sheet2HitShow();
        return;
      }
      var f = a.dice, tail = "";
      if (man) {
        var r = resDefs(c).find(function (y) { return y.id === "superiority_dice"; });
        f = "1" + abDie(c, r);
        spendResource(r.id, 1);
        tail = man.save ? rulesFailSay(man.save, rulesHitDC(c, "man"), man.fail) + (man.big ? ", если он\u00a0не\u00a0больше Большого" : "") : man.say || "";
      } else if (id === "rip") delete p.rip;
      else _weaponExtrasSpent(c, rulesWeaponExtras(c, w).filter(function (y) { return y.id === "sneak-attack"; }));
      var crit = !!p.c && !(man && man.other);
      hitFly = p;
      _diceAskClear();
      saveBattle();
      render();
      rollFormula(crit ? critFormula(f) : f, { label: name + (crit ? " · КРИТ ×2" : ""), openArena: true, onResult: function (res) {
        hitFly = null;
        if (sheet2Pend(c) !== p) return;
        if (!(man && man.other)) p.sum = (p.sum || 0) + res.total;
        p.dm = (man && man.other ? "другому врагу рядом " + rulesDamageSay(res.total, w.type) + ", если мой бросок попадает и\u00a0по\u00a0нему" : "ещё " + rulesDamageSay(res.total, w.type)) + (tail ? ". " + hitUp(tail) : "");
        sheet2HitShow();
        offerCastDamageToBattle(name, res.total, { half: false, say: hitUp(p.dm) });
      } });
    });
  };
  /** Урон Кары лёг: фраза мастеру; "" — удара в\u00a0бою нет */
  window.sheet2HitAddSay = function (c, index, total, type) {
    var p = sheet2Pend(c);
    if (!p || p.i !== index) return "";
    p.dm = (p.d ? "ещё " : "") + rulesDamageSay(total, type);
    p.sum = (p.sum || 0) + total;
    sheet2HitShow();
    return hitUp(p.dm);
  };
  function hitUp(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function hitBtn(label, call, cls) { return "<button type='button' class='" + (cls || "s2-link") + "' onclick=\"" + call + "\">" + label + "</button>"; }
  // ХОД-5б: фраза без вопроса — спасбросок, стрелы, лечение. Живёт до следующего удара
  window.sheet2InTurn = function (c) { return !!(c && turnState(c)); };
  window.sheet2SpellSay = function (c, text) {
    if (!turnState(c)) return "";
    battleEco().say = text;
    sheet2HitShow();
    return hitUp(text);
  };
  function hitHtml(c, desk) {
    var st = turnState(c), s = st && st.eco.say, ask = hitAsk(c, desk);
    if (!s) return ask + (desk ? "" : markLine(c));
    return (desk ? "" : markLine(c)) + (ask.indexOf("tr-hit-b") > 0 ? ask : "") + "<div class='tr-hit is-say'><span class='tr-hit-k'>Скажите мастеру</span><p class='tr-hit-say'>«" + esc(hitUp(s)) + ".»</p></div>";
  }
  function hitAsk(c, desk) {
    var p = sheet2Pend(c), w = hitWeapon(c, p);
    if (!w) return "";
    var stop = desk ? " onclick='event.stopPropagation()'" : "";
    if (!rulesHitOpen(p)) {
      var go = hitOwes(p) ? hitBtn("Бросить урон", "sheet2HitYes()", "s2-btn") : hitNext(p) ? p.sp.bs ? hitBtn("Ещё атака: " + leadLow(p.sp.bs[p.sp.ray].name), "sheet2HitNext()", "s2-btn") : hitBtn("Бросить луч " + (p.sp.ray + 1) + " из\u00a0" + p.sp.of, "sheet2HitNext()", "s2-btn") : hitBurst(p) ? hitBtn("Бросить взрыв", "sheet2HitBurst()", "s2-btn") : "";
      if (!p.dm && !go) return "";
      var more = hitAddHtml(c, p, w) + (desk && !go ? leadMore(c) : "");
      return "<div class='tr-hit" + (go || more ? "'" + stop : " is-say'") + ">" + (p.dm ? "<span class='tr-hit-k'>Скажите мастеру</span><p class='tr-hit-say'>«" + esc(hitUp(p.dm)) + ".»</p>" : p.out === "miss" && !hitOwes(p) ? "<p class='tr-hit-say'>Мимо</p>" : "") +
        (go ? "<div class='tr-hit-b'>" + go + "</div>" : "") + more + "</div>";
    }
    var h = [], b = Math.abs(p.b), one = p.n === 1, max = p.n === 20;
    if (!desk) h.push("<b class='tr-hit-n'>" + String(p.t).replace("-", "−") + "</b>",
      "<p class='tr-hit-k'>" + (p.m === "normal" ? p.n + " на\u00a0кубике" : "На\u00a0кубиках " + p.r1 + " и\u00a0" + p.r2 + ", в\u00a0счёт " + p.n) +
      (p.b > 0 ? " и\u00a0ещё " + b + "\u00a0" + plu(b, "ваше очко", "ваших очка", "ваших очков") : p.b < 0 ? " минус " + b : "") + (p.k ? ". Кубик уже был брошен" : "") + "</p>");
    if (p.sp) h.push("<p class='tr-hit-k'>" + esc(w.name) + "</p>");
    if (p.why) h.push("<p class='tr-hit-k'>" + esc(p.why) + "</p>");
    h.push("<span class='tr-hit-k'>Скажите мастеру</span><p class='tr-hit-say'>«" + (max ? "Двадцать на\u00a0кубике. Крит!" : one ? "Единица на\u00a0кубике. Мимо." : hitUp(rulesNumWord(p.t)) + ". Я\u00a0попадаю?") + "»</p>");
    var top = h.splice(0).join(""); // ХОД-8: число и фраза — рядом со свечой, кнопки под ними
    if (p.q2) h.push("<p class='tr-hit-k'>Что дал мастер?</p><div class='tr-hit-b'>" + hitBtn("Преимущество", "sheet2HitMode('adv')", "s2-btn tr-quiet") + hitBtn("Помеху", "sheet2HitMode('dis')", "s2-btn tr-quiet") + "</div><div class='tr-hit-l'>" + hitBtn("Второго кубика нет", "sheet2HitAsk(0)") + "</div>");
    else {
      if (!max && !one) h.push("<p class='tr-hit-k'>Что ответил мастер?" + (p.c ? " " + p.n + "\u00a0на\u00a0кубике: если попали, это крит." : "") + "</p>");
      var graze = hitGraze(c, w);
      h.push("<div class='tr-hit-b'>" + (max ? hitBtn(w.damage ? "Бросить урон" : "Попал", "sheet2HitYes()", "s2-btn") : (one ? rulesHitRerolls(c, p).map(function (r) { return hitBtn("Перебросить <small>" + r.name + "</small>", "sheet2HitReroll('" + r.id + "')", "s2-btn tr-quiet"); }).join("") : hitBtn("Попал", "sheet2HitYes()", "s2-btn tr-quiet")) + hitBtn("Мимо" + (graze ? " <small>Задевание: " + graze + " урона</small>" : p.sp && p.sp.miss ? " <small>половина урона</small>" : ""), "sheet2HitNo()", "s2-btn tr-quiet")) + "</div>");
      h.push("<div class='tr-hit-l'>" + ((desk || (BATTLE_DATA.active && leadOn(c))) && undoTop() ? hitBtn("Нажал не\u00a0то", "turnUndo.undo()") : "") + (p.m === "normal" ? hitBtn("Дали второй кубик", "sheet2HitAsk(1)") : hitBtn(p.m === "adv" ? "Преимущества нет" : "Помехи нет", "sheet2HitMode('normal')")) + "</div>");
    }
    return "<div class='tr-hit'" + stop + "><div class='tr-hit-m'>" + top + "</div>" + h.join("") + "</div>";
  }
  function hitDesk() { var m = document.getElementById("dice-modal"); return !!m && _diceModalActive() && m.classList.contains("dice-rolling"); }
  /** Показать блок: на столе, если он открыт, иначе на экране хода */
  window.sheet2HitShow = function () {
    var c = getCurrentChar(), box = document.getElementById("dice-ask");
    saveBattle();
    render();
    if (box && hitDesk()) { box.innerHTML = hitHtml(c, true); return; }
    setTimeout(hitSee, 60);
  };
  function hitSee() {
    var el = document.querySelector("#rd-battle .tr-hit");
    if (!el || !el.offsetParent || _diceModalActive()) return;
    var r = el.getBoundingClientRect(), top = parseFloat(document.documentElement.style.getPropertyValue("--tr-top")) || 56;
    if (r.top < top || r.bottom > innerHeight - 72) el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  // Число, подпись и кубики на столе — после второго кубика и переброса
  function hitPaint(w, p) {
    var d = { mode: p.m, roll: p.n, r1: p.r1, r2: p.r2 }, big = document.getElementById("dice-result-big"), info = document.getElementById("dice-result-info"), box = document.getElementById("dice3d-result");
    if (big) big.textContent = p.t;
    if (info) info.textContent = w.name + " · атака" + formatRollModeLabel(d) + " · " + formatDiceInfoStr(d) + _attackBonusTail(p.b, p.t);
    if (box) box.className = "dice3d-result" + (p.n === 20 ? " crit-success" : p.n === 1 ? " crit-fail" : " normal");
    showDualDice(d);
    try { _setSettledDice(20, p.m === "normal" ? [p.n] : [p.r1, p.r2]); } catch (e) {}
    if (window.AppLog) AppLog.action("combat", "атака «" + w.name + "», ещё кубик: " + formatDiceInfoStr(d) + _attackBonusTail(p.b, p.t));
  }
  /** К20 атаки лёг. false — удар уже не тот (бросок обогнали другим) */
  window.sheet2HitLand = function (c, p, w, d, bonus, hint) {
    if (sheet2Pend(c) !== p) return false;
    var two = d.r2 != null ? d.r2 : d.k2;
    p.r1 = d.r1; p.m = d.mode === "adv" || d.mode === "dis" ? d.mode : "normal"; p.b = bonus;
    if (two != null) p.r2 = two;
    if (d.kept) p.k = 1;
    var why = typeof rollHintText === "function" ? rollHintText(hint) : "";
    if (why) p.why = why;
    rulesHitCount(c, p, w);
    return true;
  };
  // Ещё один к20 к тому же удару; после отмены выпадет то же число
  function hitThrow(name, tag, before, done) {
    var x = hitNow();
    if (!x || !rulesHitOpen(x.p)) return;
    turnUndo.begin(x.w.name + ", " + name, function () {
      var step = turnUndo.last(), kept = turnUndo.d20("normal", tag), v = kept ? kept.r1 : Math.floor(Math.random() * 20) + 1;
      before(x, step);
      var land = function (v1) {
        if (typeof v1 === "number" && !isNaN(v1)) v = v1;
        if (sheet2Pend(x.c) !== x.p || x.p.out === "hit" || x.p.ok) return; // уже ответили
        turnUndo.note(step, tag, { r1: v });
        done(x, v);
        hitPaint(x.w, x.p);
        sheet2HitShow();
      };
      if (kept) { setTimeout(turnUndo.live(land), 30); return; }
      openDiceModalForRoll();
      animateDice3d(20, v, land, { qty: 1 });
    });
  }
  window.sheet2HitAsk = function (on) {
    var x = hitNow();
    if (!x || !rulesHitOpen(x.p)) return;
    if (on) x.p.q2 = 1; else delete x.p.q2;
    sheet2HitShow();
  };
  window.sheet2HitMode = function (mode) {
    var x = hitNow();
    if (!x || !rulesHitOpen(x.p)) return;
    var set = function (x) { x.p.m = mode; delete x.p.why; rulesHitCount(x.c, x.p, x.w); };
    if (mode !== "normal" && x.p.r2 == null) {
      // вопрос закрыт до броска: иначе шаг без изменений выпадет из отмены, пока кубик летит
      hitThrow("второй кубик", "second", function (x) { delete x.p.q2; saveBattle(); }, function (x, v) { x.p.r2 = v; set(x); });
      return;
    }
    turnUndo.begin(x.w.name + ", " + (mode === "normal" ? "один кубик" : "второй кубик"), function () { set(x); hitPaint(x.w, x.p); sheet2HitShow(); });
  };
  window.sheet2HitReroll = function (id) {
    var x = hitNow(), r = x && rulesHitRerolls(x.c, x.p).find(function (r) { return r.id === id; });
    if (!r) return;
    hitThrow("переброс", "reroll", function (x, step) {
      (x.p.re = x.p.re || {})[id] = 1;
      if (r.res) spendResource(r.res, 1);
      if (id === "insp") { if (step) step.insp = true; toggleInspiration(); }
      saveBattle();
    }, function (x, v) { rulesHitReroll(x.c, x.p, id, v, x.w); });
  };
  /** Атака заклинанием в бою. false — боя нет, бросок обычный */
  window.sheet2SpellHit = function (c, s) {
    if (!turnState(c)) return false;
    delete battleEco().say;
    battleEco().pend = { i: "sp", by: "", sp: Object.assign({ ray: 1 }, s, hitMelee(c, s.n) ? { me: 1 } : {}) };
    hitCast(c);
    return true;
  };
  function hitMelee(c, name) {
    var s = ((c.spells && c.spells.mySpells) || []).find(function (x) { return x.name === name; });
    return !!s && /рукопашн[а-яё]+ атак[а-яё]+ заклинани/i.test(s.desc || "");
  }
  function hitCast(c) {
    var p = sheet2Pend(c), w = hitWeapon(c, p), hint = castAttackHint(c, p.sp.n);
    hint.auto = true;
    showRollModePopup(function (mode) {
      var bonus = castSpellAttackMod(c, p.sp.n) + hint.penalty;
      saveBattle();
      quickRoll({ label: w.name + " · атака", sides: 20, mod: bonus, mode: mode, attack: true, quiet: true, onResult: function (r) {
        if (sheet2HitLand(c, p, w, r, bonus, hint)) sheet2HitShow();
      } });
    }, hint);
  }
  window.sheet2HitNext = function () {
    var c = getCurrentChar(), p = sheet2Pend(c);
    if (!p || !hitNext(p)) return;
    var got = (p.sp.got || 0) + (p.sum || 0), s = Object.assign({}, p.sp, { ray: p.sp.ray + 1, got: got });
    if (s.bs) return beastRoll(c, s.bs, p.sp.ray, got, function (fn) { turnUndo.begin(s.bs[p.sp.ray].name + ", атака", fn); });
    turnUndo.begin(s.n + ", луч " + s.ray + " из\u00a0" + s.of, function () { sheet2SpellHit(c, s); });
  };
  // Промах: повтора у заклинания не будет; концентрацию снимает игрок
  function hitNoRepeat(c, name) {
    c.activeSpellEffects = (c.activeSpellEffects || []).filter(function (i) {
      if (i.spellName !== name || !i.repeat) return true;
      if (c.concentration !== name) return false;
      delete i.repeat;
      return true;
    });
    saveToLocal();
    renderBattleCastPanels();
  }
  window.sheet2HitBurst = function () {
    var c = getCurrentChar(), p = sheet2Pend(c);
    if (!p || !hitBurst(p)) return;
    var b = p.sp.bu, name = p.sp.n + ", взрыв";
    turnUndo.begin(name, function () {
      delete battleEco().say;
      b.go = 1; // шаг должен отличаться от прежнего, пока кубики летят
      hitFly = p;
      _diceAskClear();
      saveBattle();
      rollFormula(b.f, { label: name, openArena: true, onResult: function (res) {
        hitFly = null;
        if (sheet2Pend(c) !== p) return;
        delete p.sp.bu;
        p.dm = rulesSaveSay(res.total, b.t, b.s, 8 + castSpellAttackMod(c, p.sp.n), false);
        sheet2HitShow();
        offerCastDamageToBattle(name, res.total, { half: false, save: true, say: hitUp(p.dm) });
      } });
    });
  };
  function hitSpellRoll(x) {
    var p = x.p, s = p.sp, half = p.out === "miss", crit = !!p.c && !half, xs = half ? [] : rulesSpellHitExtras(x.c), f = [s.f].concat(xs.map(function (y) { return y.dice; })).join("+");
    hitFly = p;
    _diceAskClear();
    saveBattle();
    render();
    (s.ag ? _agonizingBonus : function (c, n, f, cb) { cb(0); })(x.c, s.n, s.f, function (ab) {
      if (sheet2Pend(x.c) !== p) return;
      rollFormula((crit ? critFormula(f) : f) + (ab > 0 ? "+" + ab : ab ? String(ab) : ""), {
        label: x.w.name + (s.l ? " · " + s.l + " ур." : "") + (s.v ? " · " + s.v : "") + (ab ? " · Мучительный взрыв" : "") + xs.map(function (y) { return " · " + y.name.toLowerCase(); }).join("") + (crit ? " · КРИТ ×2" : "") + (half ? " · половина" : ""),
        openArena: true,
        onResult: function (res) { hitFly = null; sheet2HitDamage(x.c, p, x.w, half ? Math.floor(res.total / 2) : res.total, xs.length ? "" : s.type); }
      });
    });
  }
  window.sheet2HitYes = function () {
    var x = hitNow();
    if (x && hitOwes(x.p)) { hitSpellRoll(x); return; }
    if (!x || !rulesHitOpen(x.p) || x.p.n === 1) return;
    turnUndo.begin(x.w.name + ", " + (x.w.damage ? "урон" : "попал"), function () {
      x.p.out = "hit";
      delete battleEco().say;
      if (!x.w.damage) { x.p.dm = "попал"; closeDiceModal(); sheet2HitShow(); if (x.p.sp && x.p.sp.db) offerCastDebuffToBattle(x.p.sp.n, x.p.sp.db.d, x.p.sp.db.o); }
      else if (x.p.sp) hitSpellRoll(x);
      else if (x.p.off) rollTWFDamage(x.p.i); else rollWeaponDamage(x.p.i);
    });
  };
  window.sheet2HitNo = function () {
    var x = hitNow();
    if (!x || !rulesHitOpen(x.p) || x.p.n === 20) return;
    turnUndo.begin(x.w.name + ", мимо", function () {
      var g = hitGraze(x.c, x.w);
      x.p.out = "miss"; x.p.ok = 1;
      delete battleEco().say;
      delete x.p.q2;
      if (x.p.sp && x.p.sp.end) hitNoRepeat(x.c, x.p.sp.n);
      if (window.AppLog) AppLog.action("combat", "«" + x.w.name + "»: мимо" + (g ? ", «Задевание» " + g : ""));
      if (x.p.sp && x.p.sp.miss) { hitSpellRoll(x); return; }
      if (!g) { if (!hitNext(x.p) && !hitBurst(x.p)) closeDiceModal(); sheet2HitShow(); return; }
      x.p.sum = g;
      x.p.dm = "мимо, но\u00a0«Задевание»: " + rulesDamageSay(g, x.w.type);
      sheet2HitShow();
      offerCastDamageToBattle(x.w.name + ", «Задевание»", g, { half: false, say: hitUp(x.p.dm) });
    });
  };
  /** Урон лёг на стол: фраза мастеру и выбор врага */
  window.sheet2HitDamage = function (c, p, w, total, type) {
    if (sheet2Pend(c) !== p) return;
    p.dm = (p.sp && p.out === "miss" ? "мимо, но\u00a0" : "") + rulesDamageSay(total, type);
    p.sum = total;
    var m = p.out === "miss" ? null : hitMast(c, w), auto = m && RULES_HIT_MASTERY[m.id];
    if (auto && !auto.btn && (!auto.dmg || total > 0)) p.dm += ". " + hitUp(auto.say); // приём срабатывает сам
    sheet2HitShow();
    offerCastDamageToBattle(w.name, total, { half: false, say: hitUp(p.dm) });
  };
  function undoHtml() {
    var s = undoTop();
    return s ? "<div class='tr-undo'><button type='button' class='s2-link' data-k='undo' onclick='turnUndo.undo()'>Отменить: " + esc(s.name) + "</button></div>" : "";
  }
  // Старт: «Мой ход» встаёт под закреплённую шапку, свечи и первые строки видны сразу
  window.sheet2BattleStart = function () {
    startBattle();
    if (BATTLE_DATA.active && BATTLE_DATA.participants.length === 1) { BATTLE_DATA.wait = "init"; saveBattle(); } // ХОД-8: сначала инициатива
    render();
    setTimeout(function () { // после отложенной перерисовки
      var tr = document.querySelector("#rd-battle .tr"), bar = document.getElementById("status-bar");
      if (!tr) return;
      // на ПК полоса состояния скрыта, сверху закреплена другая шапка
      var top = Math.max(0, bar ? bar.getBoundingClientRect().bottom : 0);
      document.elementsFromPoint(innerWidth / 2, 8).forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (/fixed|sticky/.test(getComputedStyle(el).position) && r.height < 200) top = Math.max(top, r.bottom);
      });
      document.documentElement.style.setProperty("--tr-top", top + "px"); // на корне: блок пересоздаётся при перерисовке
      var at = tr.getBoundingClientRect().top;
      if (at >= top && at < innerHeight / 3) return;
      tr.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, 40);
  };
  window.turnPick = function (k) { turnSel = k; turnOpen = ""; render(); };
  window.sheet2TurnFold = function (k) { turnOpen = turnOpen === k ? "" : k; render(); };
  window.sheet2TurnAll = function (key, on) { turnAll[key] = on; };
  function turnSaved(stay) { saveBattle(); renderBattleTracker(); render(); if (!turnHold && !stay) turnShow(); } // stay — свечи не менялись, страницу не двигаем
  // Свечи ушли за край — вернуть их на экран, чтобы трата была видна
  function turnShow() {
    setTimeout(function () {
      var tr = document.querySelector("#rd-battle .tr"), row = tr && tr.querySelector(".tr-pic");
      if (row && row.offsetParent && row.getBoundingClientRect().top < (parseFloat(document.documentElement.style.getPropertyValue("--tr-top")) || 56)) tr.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, 60);
  }
  function turnRelease() { if (!turnHold) return; turnHold = false; render(); if (document.querySelector("#rd-battle .tr-hit")) setTimeout(hitSee, 60); else turnShow(); }
  function turnWait() { turnHold = true; setTimeout(function () { if (!_diceModalActive() && !document.getElementById("s2-pop") && !document.getElementById("roll-mode-popup-overlay")) turnRelease(); }, 600); }
  var origDiceClose = window.closeDiceModal;
  if (typeof origDiceClose === "function") window.closeDiceModal = function () { var r = origDiceClose.apply(this, arguments); turnRelease(); return r; };
  /** Удар с экрана хода: свеча гаснет, когда бросок выбран, а не когда открыто окно режима */
  window.sheet2Strike = function (el, wi, kind) {
    anchor = el;
    if (kind === "bonus" && wi !== UNARMED_WEAPON_INDEX) rollTWFAttack(wi); else rollWeaponAttack(wi, kind);
  };
  window.sheet2TurnExtra = function (id, on) {
    var c = getCurrentChar();
    if (!c) return;
    if (!c.attackExtras) c.attackExtras = {};
    if (on) c.attackExtras[id] = true; else delete c.attackExtras[id];
    saveToLocal();
    render();
  };
  // Общее действие: skill — номер навыка, который сразу бросается
  window.sheet2TurnDo = function (el, key, name, skill) {
    var mark = function () { turnUndo.begin(name, function () {
      var c = getCurrentChar(), eco = battleEco(), step = turnUndo.last();
      if (step && skill != null) step.skill = true;
      if (key === "instead") rulesTurnHit(c, eco, { unarmed: true }, null);
      else rulesTurnSpend(eco, key === "act" ? "action" : key === "react" ? "reaction" : "bonus");
      if (name === "Рывок" && key === "act") rulesTurnDash(eco, "action");
      if (name === "Подготовка") eco.ready = 1;
      if (name === "Подготовленное действие") delete eco.ready;
      turnOpen = "";
      if (skill != null) turnWait();
      if (window.AppLog) AppLog.action("battle", "мой ход: " + name);
      turnSaved();
    }); };
    if (skill == null) return mark();
    anchor = el; onPick = mark;
    rollSkillCheck(skill);
  };
  // Эффект — везде, отметка хода — только в бою; o — ответы шторки { n, other }
  window.sheet2TurnUse = function (i, btn, o) {
    var c = getCurrentChar(), a = c && abilities(c)[i];
    if (!a || !abUsable(a)) return;
    var d = abDo(c, a), st = turnState(c), box = btn && btn.parentNode.querySelector(".tr-n"), r = a.res || a.from;
    if (!o && abAsks(d)) { openAbilitySheet(i); return; }
    if (!turnLeft(c, a) || (a.use === "rest" && st)) return;
    if (d.k === "smite") { var wi = abSmiteWeapon(c); if (wi >= 0) openDivineSmite(wi); return; } // ячейку спишет выбор
    var pick = d.k === "slot" || d.k === "meta" ? abPicks(c, a, d).find(function (x) { return x.key === (o && o.pick); }) : null;
    if (pick && pick.byLvl) pick.cost = abRound(o.n);
    if ((d.k === "slot" || d.k === "meta") && (!pick || pick.cost > turnLeft(c, a))) return;
    if (abFx(c, a, d) || (d.still && st && st.eco.moved)) return;
    if (d.k === "form") { openWildShapePicker(); return; } // заряд и свечу спишет выбор облика
    if (d.k === "strike") { sheet2Strike(btn, UNARMED_WEAPON_INDEX, st ? "bonus" : undefined); return; }
    if (d.k === "mark") { // свечу гасит само наложение
      var ms = abSpell(c, d);
      if (!ms || abCastWhy(c, d, st)) return;
      spendResource(r.id, 1);
      _finishCast(c, ms, { type: "feature", level: ms.level, name: a.name });
      if (!st) render();
      return;
    }
    if (st) { abPay(c, a, battleEco()); (BATTLE_DATA.abAt = BATTLE_DATA.abAt || {})[a.name] = st.round; } // раунд применения — для совета «ещё действует»
    if (a.own && a.own.effect) { if (!c.attackExtras) c.attackExtras = {}; c.attackExtras["own:" + a.own.id] = true; saveToLocal(); }
    if (window.AppLog) AppLog.action("battle", (st ? "мой ход: " : "умение: ") + a.name);
    if (st) turnSaved();
    if (d.k === "heal") abHeal(c, a, d, r, o || {});
    else if (d.k === "roll") {
      if (r) spendResource(r.id, 1); // не отметка: у «Второго дыхания» она лечит
      rollFormula(d.f(c, abLevel(c, a)), { label: a.name, openArena: true, onResult: function (x) { abSay(d.say + x.total + "."); } });
    }
    else if (d.k === "pact") {
      if (!c.spells.pactUsed) return;
      c.spells.pactUsed = Math.max(0, c.spells.pactUsed - abPact(c, a));
      spendResource(r.id, 1); renderSpellSlots();
    }
    else if (d.k === "metab") {
      var fr = focusRes(c);
      if (fr) c.resources[fr.id] = 0;
      spendResource(r.id, 1);
      rollFormula(rulesMartialArtsDie(c, true) + "+" + abLevel(c, a), { label: a.name, openArena: true, onResult: function (x) { quickHP(x.total, a.name); } });
    }
    else if (d.k === "slot") {
      if (pick.key === "res") spendResource(d.res, 1);
      else if (pick.key.indexOf("pact") === 0) c.spells.pactUsed = (c.spells.pactUsed || 0) + 1;
      else { if (!c.spells.slotsUsed) c.spells.slotsUsed = {}; c.spells.slotsUsed[pick.level] = (c.spells.slotsUsed[pick.level] || 0) + 1; }
      saveToLocal(); renderSpellSlots();
      abSay(/: $/.test(d.say) ? d.say + pick.level + "." : d.say);
    }
    else if (d.k === "meta") { spendResource(r.id, pick.cost); abSay("Метамагия: " + pick.name + "."); }
    else if (r && r.restoreOn === "turn" && !st) return; // вне боя ходов нет, отметку некому вернуть
    else if (r && r.isPool) spendResource(r.id, Math.max(1, Math.min(turnLeft(c, a), parseInt(box ? box.value : o && o.n, 10) || 1)));
    else if (r && getResourceMax(r, c) === 99) spendResource(r.id, 1);
    else if (r) toggleResourcePip(r.id, 0);
    if (d.fx && (c.effects || []).indexOf(d.fx) === -1) {
      toggleEffect(d.fx);
      showToast((EFFECTS_DATA.find(function (e) { return e.id === d.fx; }) || a).name + ": включено", "success");
    }
    if (!st) render();
  };
  // Умение глазами движка хода: чем платит и что меняет
  function abTurn(c, a) {
    return { use: a.use, name: a.cls && a.use !== "turn" ? a.cls.name : a.name, feat: turnFeat(c, a), own: !!a.own, instead: abInstead(a), still: !!abDo(c, a).still, speed: turnSpeed(c),
      dash: rulesDashText((a.note || "") + " " + ((a.info && a.info[2]) || "")) };
  }
  function abPay(c, a, eco) { rulesTurnAbPay(c, eco, abTurn(c, a)); }
  // ХОД-6: что персонаж может сейчас — для turnPlan (rules.js)
  function turnCan(c) {
    var fx = c.effects || [], form = !!c.form, b = turnBeast(c), max = rulesFormOwnHp(c) ? c.form.hpMax : rulesEffectiveHpMax(c), cur = rulesFormOwnHp(c) ? c.form.hpCurrent : (c.combat && c.combat.hpCurrent) || 0;
    var out = { hp: max > 0 ? cur / max : 1, speed: turnSpeed(c), form: form, beast: null, weapons: [], offhand: [], spells: [], casts: [], repeats: [], quick: quickPts(c), ab: {}, heal: null, pets: [], ac: turnFoeAc(),
      heavy: ((ARMOR_PRESETS.find(function (p) { return p.id === (c.combat && c.combat.armorId); }) || {}).type || "") === "heavy",
      smite: c.edition === "2024" && charClassLevel(c, "Паладин") >= 2 && _smiteOptions(c).length > 0 };
    var focus = focusRes(c);
    abilities(c).forEach(function (a, i) {
      if (!abUsable(a) || a.own) return;
      var t = abTurn(c, a), d = abDo(c, a), k = t.feat ? "feat:" + t.feat : a.cls ? a.cls.name : a.name, live = abFx(c, a, d);
      if (out.ab[k]) return;
      t.i = i; t.left = turnLeft(c, a); t.live = !!live; t.spell = abSpell(c, d); t.at = (BATTLE_DATA.abAt || {})[a.name] || 0; t.fx = (a.res && a.res.effect) || d.fx || "";
      if (a.res && a.res.restoreOn === "turn" && !t.left) t.left = 0;
      if (d.k === "focus" && focus) t.left = resParts(c, focus, getResourceMax(focus, c)).left;
      out.ab[k] = t;
    });
    if (b && b.attacks && b.attacks.length) {
      var multi = (b.traits || []).find(function (x) { return x.name === "Мультиатака"; });
      out.beast = { text: multi ? "Ударьте: " + b.attacks.map(function (x) { return x.name; }).join(" и\u00a0") : "Ударьте: " + b.attacks.slice().sort(function (x, y) { return rulesDiceMean(y.dmg) - rulesDiceMean(x.dmg); })[0].name };
    }
    if (!form) {
      turnWeapons(c).forEach(function (x) {
        var p = !x.w.unarmed && isWeaponMastered(c, x.w) ? getWeaponMasteryProp(c, x.w) : null, plain = Object.assign({}, x.w, { thrownMode: false }), rng = rulesWeaponIsRanged(plain);
        out.weapons.push({ i: x.i, w: plain, melee: !rng, ranged: rng, thrown: !rng && rulesWeaponIsThrowable(plain), fin: /фехтовальн/i.test(x.w.notes || ""), str: rulesWeaponMods(c, plain).statKey === "str", mast: p ? p.id : "" });
      });
      var light = _twfWeapons(c, (c.inventory && c.inventory.weapon) || []);
      light.forEach(function (i, n) {
        if (light.indexOf(i) !== n) return;
        var p = isWeaponMastered(c, c.weapons[i]) ? getWeaponMasteryProp(c, c.weapons[i]) : null;
        out.offhand.push({ i: i, twin: n !== light.lastIndexOf(i), nick: !!p && p.id === "nick" });
      });
      var pot = ((c.inventory && c.inventory.potion) || []).find(function (it) { return it && /зелье.*(лечени|исцелени)/i.test(it.name || "") && (it.qty == null || parseInt(it.qty, 10) > 0); });
      if (pot) out.heal = { name: pot.name, key: rulesItemTurnKey(c, "potion", pot.name) };
    }
    ((c.spells && c.spells.mySpells) || []).forEach(function (s) {
      var d = !s.level && rulesSpellTurnKey(s) === "action" ? resolveSpellEffect(s) : null, x = d && d.damage;
      if (!x) return;
      var atk = castSpellAttackMod(c, s);
      out.spells.push({ id: s.id, name: s.name, s: s, avg: rulesDiceMean(damageFormulaFor(x, 0, null, c.level || 1)) + (x.addSpellMod ? castStatMod(c, s) : 0),
        atk: x.attack ? atk : null, save: !!x.save, dc: (!isMulticlass(c) && c.spells.dc) || 8 + atk, half: !!x.halfOnSave, reach: /касани|на себя/i.test(s.range || "") });
    });
    // ХОД-7: заклинания с ячейкой, быстрые заговоры и то, что уже наложено
    ((c.spells && c.spells.mySpells) || []).forEach(function (s) {
      var key = rulesSpellTurnKey(s);
      if (!/^(action|bonus)$/.test(key) || (s.level && !isSpellPrepared(c, s.id))) return;
      var opts = s.level ? _castableSlotOptions(c, s) : [], d = resolveSpellEffect(s), x = d && d.damage, atk = castSpellAttackMod(c, s), self = /^на себя \((\d+)/i.exec(s.range || "");
      out.casts.push({ id: s.id, name: s.name, s: s, key: key, lvl: s.level || 0, n: opts.length, free: !s.level || opts.some(isFreeOpt), arcanum: opts.some(function (o) { return o.type === "arcanum"; }), conc: /концентрац/i.test(s.duration || ""),
        reach: !!self && +self[1] <= 15, avg: x ? rulesDiceMean(x.formula) + (x.addSpellMod ? castStatMod(c, s) : 0) : 0, atk: x && x.attack ? atk : null, save: !!(x && x.save), dc: (!isMulticlass(c) && c.spells.dc) || 8 + atk, half: !!(x && x.halfOnSave) });
    });
    marksDown(c).forEach(function (i) { out.repeats.push({ id: i.id, name: i.spellName, mark: 1, why: rulesMarkWait(c, i, turnAtNow()) }); });
    (c.activeSpellEffects || []).forEach(function (i) {
      var d = i.repeat && getSpellEffect(i.spellName, i.source), r = d && d.repeat;
      if (r && rulesRepeatTurnKey(r) === "bonus") out.repeats.push({ id: i.id, name: i.spellName, later: r.later });
    });
    (c.companions || []).forEach(function (p, i) { var how = turnPet(c, p); if (how) out.pets.push({ i: i, name: p.name || "Спутник", by: how[0], does: how[1] }); });
    return out;
  }
  // Чем платит приказ спутнику и что он делает; null — сам не дерётся или его ход ведёт мастер
  function turnPet(c, p) {
    var is24 = c.edition === "2024", has = function (cls, sub) { return (c.classes && c.classes.length ? c.classes : [c]).some(function (e) { return e.class === cls && sub.test(e.subclass || ""); }); };
    if (p.hpCurrent != null && p.hpMax > 0 && !(p.hpCurrent > 0)) return null;
    if (p.type === "familiar") return ["", "help"];
    // нежить «Восставшего трупа» ждёт приказа бонусным действием (PHB 2014 стр. 218, PHB 2024 стр. 270)
    if (p.type === "summoned") return [/скелет|зомби|труп/i.test(p.name || "") ? "bonus" : "", "attack"];
    if (p.type === "beast" && has("Следопыт", /Повелитель зверей/i)) return [is24 ? "bonus" : "action", "attack"];
    return p.type === "construct" && has("Изобретатель", /./) ? ["bonus", "attack"] : null;
  }
  // КД врага — только если он один такой в бою и записан в стат-блоке; иначе 0, и движок берёт обычную для уровня
  function turnFoeAc() {
    var acs = ((typeof BATTLE_DATA !== "undefined" && BATTLE_DATA.participants) || []).filter(function (p) { return p && p.type === "monster" && !(p.hp != null && p.hp <= 0); }).map(function (p) {
      var m = _findPartyMonster(p.id), slug = p.srdSlug || (m && m.srdSlug), srd = slug && typeof window.srdMonsterBySlug === "function" ? window.srdMonsterBySlug(slug) : null;
      return parseInt((m && m.ac) || (srd && srd.ac), 10) || 0;
    });
    return acs.length && acs.every(function (x) { return x === acs[0]; }) ? acs[0] : 0;
  }
  // Совет на ход. Файл приёмов ещё не пришёл или нет сети — работает общий приём из rules.js
  window.sheet2TurnPlan = function (c, ask) {
    var st = turnState(c);
    if (!st) return null;
    if (typeof ensureTurnTactics === "function" && typeof TURN_TACTICS === "undefined") ensureTurnTactics().then(schedule, function () {});
    st.can = turnCan(c);
    return turnPlan(c, st, ask);
  };

  // Последние броски из общей истории — вместо всплывашки «Последний бросок»
  function rollsHtml() {
    var hist = typeof diceHistory !== "undefined" && Array.isArray(diceHistory) ? diceHistory : [];
    if (!hist.length) return "";
    return "<div class='s2-rolls'>" + hist.slice(0, 3).map(function (r) {
      var v = rollView(r);
      return "<div class='s2-roll" + v.cls + "'><span>" + esc(v.lbl) + v.tag + "</span><b>" + esc(r.result) + "</b></div>";
    }).join("") + "</div>";
  }
  function rollView(r) {
    var lbl = r.label ? r.label : (r.mode === "custom" ? (r.formula || "формула") : ("к" + r.sides));
    var cls = "";
    if (r.sides === 20 && r.mode !== "custom") {
      var nat = typeof r.natural === "number" ? r.natural : (r.result - (r.mod || 0));
      cls = nat === 20 ? " crit" : nat === 1 ? " fail" : "";
    }
    var tag = r.mode === "adv" ? " <small>преим.</small>" : r.mode === "dis" ? " <small>помеха</small>" : "";
    return { lbl: lbl, cls: cls, tag: tag };
  }

  // Выбор режима броска — рядом со строкой, а не окном посреди экрана
  var anchor = null;
  window.sheet2Roll = function (el, fn, arg) {
    anchor = el;
    if (typeof window[fn] === "function") window[fn](arg);
  };
  function closePop() {
    var p = document.getElementById("s2-pop");
    if (p) p.remove();
    var a = document.querySelector(".s2-anchor");
    if (a) a.classList.remove("s2-anchor");
    document.removeEventListener("mousedown", outside, true);
    document.removeEventListener("keydown", onKey, true);
  }
  var popCancel = null;
  function dismissPop() { var f = popCancel; popCancel = null; closePop(); if (f) f(); }
  function outside(e) {
    var p = document.getElementById("s2-pop");
    if (!p || p.contains(e.target)) return;
    if (e.target.closest && e.target.closest("[data-k='undo']")) popCancel = null; // нажали «Отменить» — бросок не нужен
    dismissPop();
  }
  function onKey(e) { if (e.key === "Escape") dismissPop(); }
  function openPop(el, cb, hint, onCancel) {
    closePop();
    popCancel = onCancel || null;
    el.classList.add("s2-anchor");
    var p = document.createElement("div");
    p.id = "s2-pop";
    p.setAttribute("role", "dialog");
    var note = typeof rollHintText === "function" ? rollHintText(hint) : "";
    var adv = hint && hint.adv && hint.adv.length, dis = hint && hint.dis && hint.dis.length, sug = dis && !adv;
    p.innerHTML = "<div class='t'><span>" + esc(el.getAttribute("data-t")) + "</span><span>" + esc(el.getAttribute("data-v")) + "</span></div>" +
      "<div class='b'>" + esc(el.getAttribute("data-b") || "") + "</div>" +
      "<div class='r'><button type='button' class='go' data-mode='normal'>Бросить к20</button>" +
      "<button type='button' class='o adv" + (adv && !dis ? " sug" : "") + "' data-mode='adv'>▲ Преим.</button>" +
      "<button type='button' class='o dis" + (sug ? " sug" : "") + "' data-mode='dis'>▼ Помеха</button></div>" +
      (note ? "<div class='n'>" + esc(note) + "</div>" : "");
    p.querySelectorAll("button").forEach(function (b) {
      b.onclick = function () { closePop(); cb(b.getAttribute("data-mode")); };
    });
    document.body.appendChild(p);
    var r = el.getBoundingClientRect(), pw = p.offsetWidth, ph = p.offsetHeight;
    var left = Math.max(8, Math.min(r.left, window.innerWidth - pw - 8));
    var top = r.bottom + 6 + ph > window.innerHeight ? r.top - ph - 6 : r.bottom + 6;
    p.style.left = left + "px";
    p.style.top = Math.max(8, top) + "px";
    p.querySelector(".go").focus();
    setTimeout(function () {
      document.addEventListener("mousedown", outside, true);
      document.addEventListener("keydown", onKey, true);
    }, 0);
  }
  var origPopup = window.showRollModePopup;
  if (typeof origPopup === "function") {
    window.showRollModePopup = function (cb, hint, onCancel) {
      var a = anchor, pick = onPick, go = cb, c = getCurrentChar();
      anchor = onPick = null;
      var once = c && hint ? rulesOnceEffects(c, hint) : [];
      if (pick || once.length) go = function (mode) {
        if (pick) pick();
        cb(mode);
        // «Поток хаоса» берут по желанию: обычный бросок его не тратит
        once = once.filter(function (id) { return !(id === "tides_of_chaos" && mode === "normal" && !hint.dis.length) && (c.effects || []).indexOf(id) !== -1; });
        if (once.length) turnUndo.join(function () { once.forEach(function (id) { toggleEffect(id); }); });
      };
      // ХОД-4: атака в бою летит сразу, известные преимущество и помеха ставятся сами
      if (hint && hint.auto && c && turnState(c)) return go(hint.adv.length && !hint.dis.length ? "adv" : hint.dis.length && !hint.adv.length ? "dis" : "normal");
      if (!a || !document.body.contains(a)) return origPopup.call(this, go, hint, onCancel);
      openPop(a, go, hint, onCancel);
    };
  }
  // строки листа открываются и с клавиатуры
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target && e.target.classList && e.target.classList.contains("s2-row") && e.target.closest("#sheet2, .s2-box")) {
      e.preventDefault();
      e.target.click();
    }
  });

  // правка числа с нового листа (опыт): пишет в персонажа, пересчитывает и сохраняет
  window.sheet2Set = function (id, v) {
    if (!setCharField(id, Math.max(0, parseInt(v, 10) || 0))) return;
    updateChar();
    schedule();
  };
  function poolFormula() {
    return DICE.slice().reverse().filter(function (d) { return pool[d]; })
      .map(function (d) { return pool[d] + "к" + d; }).join("+");
  }
  window.sheet2Die = function (d) { pool[d] = Math.min(20, (pool[d] || 0) + 1); render(); };
  window.sheet2DiceClear = function () { pool = {}; render(); };
  window.sheet2DiceRoll = function () {
    var f = poolFormula() || "1к20";
    pool = {};
    render();
    rollFormula(f, { label: f, openArena: true, noMin: true });
  };
  window.sheet2HP = function (btn, sign) {
    var box = btn.closest(".s2-dmg"), el = box.querySelector("input"), sel = box.querySelector("select");
    var n = parseInt(el.value, 10);
    if (!n || n < 0) return;
    // тип действует на один удар; на лечение не влияет
    var type = sign < 0 ? sel.value : "";
    var critEl = box.querySelector("input[type=checkbox]"), crit = !!(sign < 0 && critEl && critEl.checked);
    el.value = sel.value = "";
    if (critEl) critEl.checked = false;
    if (sign > 0) { quickHP(n); return; }
    var got = rulesDamageAfterDefenses(getCurrentChar(), n, type);
    quickHP(-n, type || crit ? "Урон" + (type ? " (" + type + ")" : "") + (crit ? ", крит" : "") : "", { type: type, crit: crit });
    if (got > 0 && got !== n) showToast("Урон " + n + " → " + got + (got < n ? ": сопротивление" : ": уязвимость"), "info");
  };
  // новые временные хиты заменяют старые, не складываются
  window.sheet2Temp = function (v) { saveTempHP(v); };
  // sign 1 — потратить ячейку, -1 — вернуть (лист зафиксирован: adjustSpellSlots меняет slotsUsed)
  window.sheet2Slot = function (level, sign) { adjustSpellSlots(level, -sign); };
  // старая карточка оружия (правка, удаление, мастерство, второе оружие) — по запросу
  window.sheet2WeaponsEdit = function () { document.body.classList.toggle("rd-wpn-edit"); render(); };

  // ХОД-2: нажатия, которые можно отменить: имя функции → подпись шага
  function undoWho(i) { var p = BATTLE_DATA.participants[i]; return (p && p.name) || "участник"; }
  function undoSpell(id) { var c = getCurrentChar(), s = c && c.spells && (c.spells.mySpells || []).find(function (x) { return x.id === id; }); return s ? "«" + s.name + "»" : ""; }
  function undoWeapon(i) { var c = getCurrentChar(), w = c && _weaponAt(c, i); return w ? w.name : "оружие"; }
  function undoRes(id) { var c = getCurrentChar(), d = c && getCharResourceDefs(c), r = d && d.resources.find(function (x) { return x.id === id; }); return r ? r.name : "запас"; }
  function undoAb(i) { var c = getCurrentChar(), a = c && abilities(c)[i]; return a ? a.name : ""; }
  function undoSay(s) { return function () { return s; }; }
  var UNDO_WRAP = {
    castSpell: undoSpell, _castSpellWithSlot: undoSpell,
    castRepeatDamage: function (id) { var c = getCurrentChar(), x = c && (c.activeSpellEffects || []).find(function (s) { return String(s.id) === String(id); }); return x ? "«" + x.spellName + "», повтор" : ""; },
    rollWeaponDamage: function (i) { return undoWeapon(i) + ", урон"; }, rollTWFDamage: function (i) { return undoWeapon(i) + ", урон"; },
    _divineSmite: undoSay("Божественная кара"), rollDivineStrike: undoSay("Божественный удар"),
    quickSlotUse: function (i) { var c = getCurrentChar(), s = c && _qsList(c)[i], e = s && _qsResolve(c, s); return !e ? "" : s.kind === "item" ? e.item.name : "«" + e.name + "»"; },
    sheet2TurnMark: function (c, w) { return (w.title || (w.weapon && w.weapon.name) || "оружие") + (w.kind === "attack" || w.kind === "offhand" ? ", атака" : ""); },
    sheet2TurnUse: undoAb, sheet2Flex: undoAb, sheet2TurnFocus: function (n) { var c = getCurrentChar(), o = c && rulesMonkFocus(c)[n]; return o ? o[0] : ""; },
    sheet2TurnExtra: undoSay("прибавка к\u00a0атаке"), sheet2TurnItem: undoSay("предмет"), sheet2MoveDash: undoSay("Рывок"), sheet2Move: undoSay("движение"),
    nextTurn: undoSay("конец хода"), battleTurnEnd: undoSay("конец хода"), battleTurnBegin: undoSay("начало хода"), prevTurn: undoSay("шаг назад"), toggleBattleEconomy: undoSay("свеча вручную"),
    adjustBattleHP: function (i) { return undoWho(i) + ", хиты"; }, setBattleHP: function (i) { return undoWho(i) + ", хиты"; }, setBattleHPMax: function (i) { return undoWho(i) + ", максимум хитов"; },
    setBattleInitiative: function (i) { return undoWho(i) + ", инициатива"; }, rerollInitiative: function (i) { return undoWho(i) + ", инициатива"; }, setBattleStatus: function (i) { return undoWho(i) + ", статус"; },
    removeBattleParticipant: function (i) { return undoWho(i) + " убран из\u00a0боя"; }, addBattleMember: undoSay("новый участник"), _addSrdMonsterToBattle: undoSay("новый участник"), _addCatalogMonsterToBattle: undoSay("новый участник"),
    toggleBattleCondition: undoSay("состояние"), adjustBattleExhaustion: undoSay("истощение"), removeBattleDebuff: undoSay("метка на\u00a0цели"),
    toggleCondition: undoSay("состояние"), adjustExhaustion: undoSay("истощение"), toggleEffect: undoSay("эффект"), removeActiveEffect: undoSay("эффект"),
    setConcentration: undoSay("концентрация"), endConcentration: undoSay("конец концентрации"),
    toggleSpellSlot: undoSay("ячейка"), adjustSpellSlots: undoSay("ячейка"), togglePactSlot: undoSay("ячейка договора"), adjustPactSlots: undoSay("ячейка договора"), restoreAllSlots: undoSay("ячейки"),
    spendResource: undoRes, toggleResourcePip: undoRes, resetResource: undoRes, wildShapeAssume: undoSay("облик"), wildShapeExit: undoSay("выход из\u00a0облика")
  };
  var UNDO_HP = {
    quickHP: function (n) { return n < 0 ? "полученный урон " + -n : "лечение " + n; }, setHPAbsolute: undoSay("свои хиты"),
    sheet2Temp: undoSay("временные хиты"), toggleDeathSave: undoSay("спасбросок от\u00a0смерти")
  };
  function undoWrap(map, o) {
    Object.keys(map).forEach(function (n) {
      var orig = window[n];
      if (typeof orig !== "function") return;
      window[n] = function () {
        var me = this, a = arguments;
        return turnUndo.begin(map[n].apply(null, a), function () { return orig.apply(me, a); }, n === "sheet2Move" ? { merge: true } : o);
      };
    });
  }
  undoWrap(UNDO_WRAP);
  undoWrap(UNDO_HP, { hp: true });
  // спасбросок от смерти и кость хитов отменой не перебросить
  ["loadCharacter", "startBattle", "endBattle", "craftEncounterToBattle", "resetResourcesByRest", "rollDeathSave", "rollHitDieQuick"].forEach(function (n) {
    var orig = window[n];
    if (typeof orig === "function") window[n] = function () { turnUndo.clear(); return orig.apply(this, arguments); };
  });

  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    setTimeout(function () { pending = false; try { render(); } catch (e) { console.error("sheet2", e); } }, 0);
  }
  ["showScreen", "calcStats", "updateHPDisplay", "loadCharacter", "loadDeathSaves", "toggleInspiration",
   "applySheetLockUI", "switchTab", "recalculateHP", "calculateAC", "saveToLocal",
   "renderClassResources", "renderDiceHistory", "calcSpellStats", "renderWeapons", "renderBattleSetup", "renderBattleTracker", "renderQuickRollStrip", "setConcentration", "endConcentration", "setDiceTheme", "setTheme", "renderSavedRolls"].forEach(function (name) {
    var orig = window[name];
    if (typeof orig !== "function") return;
    window[name] = function () { var r = orig.apply(this, arguments); schedule(); return r; };
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule);
  else schedule();
})();
