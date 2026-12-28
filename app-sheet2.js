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
    document.body.classList.toggle("tr-on", on && !!turnState(char)); // раунд и чей ход — в шапке «Моего хода»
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
        h.push("<button type='button' class='s2-link' onclick='sheet2TakenFeat(" + i + ")'>" + esc(f.name || f.id) + "</button>");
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
    var noDmg = dead && !(same && !pd.d) ? " disabled" : "", noSmite = dead && !(same && !pd.s) ? " disabled" : "";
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
  function ownEmpty(r) { return "Кончилось, " + (r.restoreOn === "none" ? "отметки вернёте сами." : "вернёт " + crRestoreLabel(r) + "."); }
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
    var now = rollHintText(rulesConditionRollMods(c, "attack", null, { ranged: ranged }));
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
      return turnBlock(c, st, abs) + (all ? "<h3>Запасы</h3>" + all : "") + abilitiesBlock(c, abs, "always");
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
    return "<div class='rd-b-rail'>" + hpBlock(c) + "</div>" + weaponsBlock(c) +
      "<div class='rd-b-rail'>" + diceBlock() + slotsBlock(c) + condBlock(c) + "</div>";
  }
  function buildRail(c) {
    return "<section>" + hpBlock(c, true) + "</section><section class='rl-dice'>" + railDice(c) + "</section>" +
      [railSlots(c), railConds(), railRest(c)].map(function (x) { return x ? "<section>" + x + "</section>" : ""; }).join("");
  }

  // ── Правая панель ПК: кости картинками, формула полем, «Мои броски»
  var RAIL_DICE = [4, 6, 8, 10, 12, 20, 100, 2]; // первые семь — порядок ленты assets/dice; у к2 своя картинка — монета
  var railF = "", railMode = "normal", railErr = "", railDone = false; // railDone — формула брошена, следующая кость начнёт новую
  function railParse() { return parseDiceFormula((railF.trim() || "к20").replace(/−/g, "-")); }
  function railD20(p) { return p.ok && p.groups.length === 1 && p.groups[0].sides === 20 && p.groups[0].count === 1 && p.groups[0].sign > 0; }
  function railDice(c) {
    var set = _diceImgSet(_getDiceTheme());
    var h = ["<h3><span>Кубы</span><button type='button' class='s2-link' onclick='openDiceSettings()' title='Материал и\u00a0звук кубов'>Вид</button></h3><div class='s2-dice'>"];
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
    openFeatureInfo(b.getAttribute("data-c"), b.getAttribute("data-s") || null, parseInt(b.getAttribute("data-l"), 10), b.getAttribute("data-n"));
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
  var AB_GROUPS = [["act", "Действие"], ["bonus", "Бонусное действие"], ["react", "Реакция"], ["turn", "Раз в\u00a0ход"], ["always", "Всегда работает"]];
  var abOpen = false; // «Всегда работает» развёрнуто
  /** [{ use, name, note, res, cost, open }]; open — аргументы экрана описания */
  function abilities(c) {
    var out = [], defs = resDefs(c), used = {}, is24 = c.edition === "2024";
    classFeatures(c).forEach(function (f) {
      if (f.name === "Увеличение характеристик" || /:\s*\d*к\d+$/.test(f.name) || /\+1$/.test(f.name)) return;
      if (!f.sub && _featIsSubclassPick(c, f.cls, f.lvl, f.name) && charClassSubclass(c, f.cls)) return;
      var mine = featureMine(c, f.cls, f.sub, f.lvl, f.name), pick = featureChoiceLabel(c, f.cls, f.sub, f.lvl, f.name), use = rulesAbilityUse(c, f.name, f.cls);
      var ids = featureChoices(c, f.cls, f.name).map(function (it) { return String(it.current || ""); }).join();
      if (!is24 && /giant-killer/.test(ids)) use = "react"; // «Убийца великанов» 2014 — реакция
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
    var bg = ((edData(c).BACKGROUND_SKILLS || {})[c.background] || {}).feature;
    if (bg && bg.name) out.push({ use: "always", name: bg.name, note: rulesShortNote(bg.desc), info: [bg.name, ["Предыстория", c.background], bg.desc] });
    return out;
  }
  function abLimit(c, a) {
    if (!a.res) return a.cost ? "тратит «" + a.cost + "», осталось " + resParts(c, a.from, getResourceMax(a.from, c)).left : "";
    var max = getResourceMax(a.res, c), lbl = crRestoreLabel(a.res);
    return a.res.restoreOn === "turn" || max === 99 ? lbl : a.res.isPool ? "запас " + max + ", " + lbl : max + " раз" + (max % 10 > 1 && max % 10 < 5 && max < 11 ? "а" : "") + ", " + lbl;
  }
  function abRow(c, a, i) {
    var p = a.res ? resParts(c, a.res, getResourceMax(a.res, c)) : { ctl: "", acts: "", left: a.from ? resParts(c, a.from, getResourceMax(a.from, c)).left : 1 }, lim = abLimit(c, a);
    return "<div class='s2-ab" + (p.left ? "" : " is-spent") + "'><button type='button' class='s2-ab-n' onclick='sheet2Ability(" + i + ")' title='Полное описание'><b>" + esc(a.name) + "</b>" +
      (a.note ? "<span>" + esc(a.note) + "</span>" : "") + (lim ? "<small>" + esc(lim) + "</small>" : "") + "</button>" + p.ctl + "</div>" + p.acts;
  }
  function abilitiesBlock(c, list, only) {
    var h = [];
    AB_GROUPS.forEach(function (g) {
      if (only && g[0] !== only) return;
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
    if (!a) return;
    if (a.own) sheet2OwnInfo(a.own.id);
    else if (a.cls) openFeatureInfo(a.cls.cls, a.cls.sub || null, a.cls.lvl, a.cls.name);
    else if (a.info) infoScreen(c, a.info[0], a.info[1], a.info[2]);
    else sheet2TakenFeat(a.feat);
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
    return { mine: me === BATTLE_DATA.currentTurn, solo: ps.length === 1, who: cur.name || "", round: BATTLE_DATA.round || 1, eco: BATTLE_DATA.economy || {} };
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
  function turnFocus(c, i, st, off) {
    var r = focusRes(c), left = r ? resParts(c, r, getResourceMax(r, c)).left : 0;
    return rulesMonkFocus(c).map(function (o, n) {
      var why = off ? "" : o[1] > left ? "Очки кончились, вернёт " + crRestoreLabel(r) + "." : rulesTurnNeed(c, st.eco, o[0], "", function (k) { return _weaponAt(c, k); });
      return "<div class='s2-ab tr-ab" + (off || why ? " is-spent" : "") + "'><button type='button' class='s2-ab-n' data-k='i:" + n + ":" + i + "' onclick='sheet2Ability(" + i + ")' title='Полное описание'><b>" + esc(o[0]) + "</b><span>" + esc(o[2]) + "</span>" +
        "<small" + (why ? " class='tr-why'>" + esc(why) : ">" + (o[1] ? "1\u00a0очко, осталось " + left : "Бесплатно")) + "</small></button><button type='button' class='tr-go' data-k='f:" + n + "' onclick='sheet2TurnFocus(" + n + ")'" + (off || why ? " disabled" : "") + " aria-label='Применить: " + esc(o[0]) + "'>Применить</button></div>";
    }).join("");
  }
  window.sheet2TurnFocus = function (n) {
    var c = getCurrentChar(), o = c && rulesMonkFocus(c)[n], eco = battleEco(), r = c && focusRes(c);
    if (!o || eco.bonus) return;
    rulesTurnSpend(eco, "bonus");
    if (o[3]) eco.free = { n: o[3], un: 1 };
    if (rulesDashText(o[2])) { if (/или/.test(o[2])) eco.dashAsk = 1; else rulesTurnDash(eco, "bonus"); }
    if (window.AppLog) AppLog.action("battle", "мой ход: " + o[0]);
    turnSaved();
    if (o[1] && r) spendResource(r.id, 1);
  };
  function turnAbility(c, a, i, st, off) {
    if (a.cls && /^(Ци|Сосредоточенность монаха)$/.test(a.cls.name)) return turnFocus(c, i, st, off);
    var left = turnLeft(c, a), max = a.res ? getResourceMax(a.res, c) : 0, key = "a:" + a.name, once = a.use === "turn" && st.eco.once && st.eco.once[key];
    var perTurn = a.res && a.res.restoreOn === "turn";
    var lim = a.res && !perTurn && max !== 99 ? (a.res.isPool ? "в\u00a0запасе " : "осталось ") + left + " из\u00a0" + max + ", " + crRestoreLabel(a.res) : abLimit(c, a);
    var why = off ? "" : once || (perTurn && !left) ? "Уже применено в\u00a0этот ход." : a.use === "turn" && a.own && a.own.effect ? "Нет " + (a.own.effect.range === "ranged" ? "дальнобойного" : "рукопашного") + " оружия." : !left ? a.own ? ownEmpty(a.res) : "Кончилось, вернёт " + crRestoreLabel(a.res || a.from) + "." : a.use === "bonus" && !a.own ? rulesTurnNeed(c, st.eco, a.cls ? a.cls.name : a.name, turnFeat(c, a), function (k) { return _weaponAt(c, k); }) : "";
    var dead = !!(off || why), id = "sheet2TurnUse(" + i + ",this)", ctl;
    if (a.res && a.res.portent) { var p = resParts(c, a.res, max); ctl = p.ctl; }
    else ctl = (a.res && a.res.isPool && !dead ? "<input type='number' class='tr-n' min='1' max='" + left + "' value='" + Math.min(5, left) + "' inputmode='numeric' onfocus='this.select()' aria-label='Сколько потратить: " + esc(a.name) + "'>" : "") +
      "<button type='button' class='tr-go' data-k='" + esc(key) + "' onclick='" + id + "'" + (dead ? " disabled" : "") + " aria-label='Применить: " + esc(a.name) + "'>Применить</button>";
    return "<div class='s2-ab tr-ab" + (dead ? " is-spent" : "") + "'><button type='button' class='s2-ab-n' data-k='i:" + esc(a.name) + "' onclick='sheet2Ability(" + i + ")' title='Полное описание'><b>" + esc(a.name) + "</b>" +
      (a.note ? "<span>" + esc(lim ? a.note.replace(/\s*\(\d+\s+раз[^)]*\)/, "") : a.note) + "</span>" : "") + (why ? "<small class='tr-why'>" + esc(why) + "</small>" : lim ? "<small>" + esc(lim) + "</small>" : "") + "</button>" + ctl + "</div>" +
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
      : [g.used ? "Был ещё один удар?" : "Удар уже был?", (g.used ? "Урон прошлого удара уже брошен. " : "Броска атаки в\u00a0листе не\u00a0было. ") + "Если вы бросали кубик на\u00a0столе и\u00a0попали, засчитайте удар: " + (what.weapon ? what.weapon.name : what.title) + ".", "Засчитать удар", function () {
        var cur = getCurrentChar();
        if (cur !== c) return;
        sheet2TurnMark(c, what.off ? { kind: "offhand", index: what.index, off: 1, state: what.state } : { kind: "attack", index: what.index, weapon: what.weapon, by: g.by });
        again();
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
    if (k === "attack" || k === "offhand") {
      if (free) ;
      else if (k === "offhand") { if (!what.state || !what.state.free) rulesTurnSpend(eco, "bonus"); once("offhand"); }
      else if (by === "action") rulesTurnHit(c, eco, what.weapon, what.index);
      else if (by === "free") { if (eco.free && --eco.free.n <= 0) delete eco.free; }
      else if (by === "bonus" || by === "reaction") rulesTurnSpend(eco, by);
      else {
        once(by);
        // Ускорение — тоже действие Атака: открывает вторую руку и удары умений
        if (by === "haste") { eco.attacked = 1; (eco.struck = eco.struck || {})[what.index] = 1; }
      }
      eco.pend = { i: what.index, off: what.off ? 1 : 0, by: strike };
    } else if (k === "damage" || k === "smite") {
      if (p && p.i === what.index && (k === "smite" || !p.off === !what.off)) p[k === "damage" ? "d" : "s"] = 1;
    } else if (k === "strike") once("divine-strike");
    else if (k === "repeat" && key === "hit") { if (p) (p.r = p.r || {})[what.name] = 1; }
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
  window.sheet2SmiteWhy = function (c) {
    var st = c.edition === "2024" ? turnState(c) : null, s = { level: 1, time: "1 бонусное действие" };
    return st ? rulesTurnReason(c, st.eco, "bonus", st.mine) || rulesTurnCastReason(c, st.eco, s, { own: turnOwn(st) }) : "";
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
  function turnBlock(c, st, abs) {
    var at = st.round + ":" + BATTLE_DATA.currentTurn + ":" + c.id;
    if (turnAt !== at) { if (turnAt.split(":")[2] !== String(c.id)) turnPhase = {}; turnAt = at; turnSel = st.mine ? "action" : "reaction"; turnOpen = ""; }
    var why = rulesTurnReason(c, st.eco, turnSel, st.mine), left = rulesTurnHitLimit(c) - (st.eco.hits || 0), used = !!st.eco[turnSel];
    var line = why || (turnSel === "action" ? st.eco.hits ? "Идёт Атака." : left > 1 ? "Атака\u00a0— " + left + "\u00a0" + plu(left, "удар", "удара", "ударов") + "." : "Одно на\u00a0ход." : turnSel === "bonus" ? "Одно на\u00a0ход." : "Одна до\u00a0вашего хода.");
    var manual = rulesTurnBlock(c) || (turnSel !== "reaction" && !st.mine) ? "" : "<button type='button' class='s2-link' data-k='mark' onclick=\"toggleBattleEconomy('" + turnSel + "')\">" + (used ? "Зажечь снова" : "Потратить вручную") + "</button>";
    return "<div class='tr'><div class='tr-head" + (st.mine ? "" : " tr-other") + "'><h3 class='tr-t'>" + (st.mine ? "Мой ход" : "<span>Ходит " + esc(st.who) + "</span>") + " <small class='s2-kv'>раунд " + st.round + "</small></h3><button type='button' class='s2-btn" + (st.mine && !st.eco.action && !rulesTurnBlock(c) ? " tr-quiet" : "") + "' data-k='next' onclick='nextTurn()'>" + (st.solo ? "Новый ход" : st.mine ? "Закончить ход" : "Дальше") + "</button></div>" +
      turnMove(c, st) + turnCandles(c, st) + "<div class='tr-line'><span>" + line + "</span>" + manual + "</div>" + turnPanel(c, st, abs, !!why) + turnOnce(c, st, abs) + "</div>";
  }
  // Старт: «Мой ход» встаёт под закреплённую шапку, свечи и первые строки видны сразу
  window.sheet2BattleStart = function () {
    startBattle();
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
  function turnRelease() { if (!turnHold) return; turnHold = false; render(); turnShow(); }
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
    var mark = function () {
      var c = getCurrentChar(), eco = battleEco();
      if (key === "instead") rulesTurnHit(c, eco, { unarmed: true }, null);
      else rulesTurnSpend(eco, key === "act" ? "action" : key === "react" ? "reaction" : "bonus");
      if (name === "Рывок" && key === "act") rulesTurnDash(eco, "action");
      if (name === "Подготовка") eco.ready = 1;
      if (name === "Подготовленное действие") delete eco.ready;
      turnOpen = "";
      if (skill != null) turnWait();
      if (window.AppLog) AppLog.action("battle", "мой ход: " + name);
      turnSaved();
    };
    if (skill == null) return mark();
    anchor = el; onPick = mark;
    rollSkillCheck(skill);
  };
  window.sheet2TurnUse = function (i, btn) {
    var c = getCurrentChar(), a = c && abilities(c)[i];
    if (!a || !turnLeft(c, a)) return;
    var eco = battleEco(), box = btn && btn.parentNode.querySelector(".tr-n"), r = a.res || a.from, strike = !a.own && a.name === "Боевые искусства";
    if (strike) { sheet2Strike(btn, UNARMED_WEAPON_INDEX, "bonus"); return; }
    if (a.use === "turn") { if (!eco.once) eco.once = {}; eco.once["a:" + a.name] = 1; }
    else if (abInstead(a)) rulesTurnHit(c, eco, { unarmed: true }, null);
    else rulesTurnSpend(eco, a.use === "act" ? "action" : a.use === "react" ? "reaction" : "bonus");
    if (a.own && a.own.effect) { if (!c.attackExtras) c.attackExtras = {}; c.attackExtras["own:" + a.own.id] = true; saveToLocal(); }
    if (!a.own && /^Всплеск действий/.test(a.name)) rulesTurnSurge(eco);
    if (a.use === "bonus" && rulesDashText((a.note || "") + " " + ((a.info && a.info[2]) || ""))) eco.dashAsk = 1;
    if (!a.own && /^(Боевой священник|Бешенство|Боевая магия|Улучшенная боевая магия)/.test(a.name) && a.use === "bonus") eco.free = { n: 1, melee: a.name.indexOf("Бешенство") === 0 };
    if (!a.own && a.use === "bonus" && rulesFeatStrike(turnFeat(c, a))) eco.free = rulesFeatStrike(turnFeat(c, a));
    if (window.AppLog) AppLog.action("battle", "мой ход: " + a.name);
    turnSaved();
    if (r && r.id === "wild_shape" && a.res && typeof openWildShapePicker === "function") openWildShapePicker(); // заряд спишет выбор облика
    else if (r && r.isPool) spendResource(r.id, Math.max(1, Math.min(turnLeft(c, a), parseInt(box && box.value, 10) || 1)));
    else if (r && getResourceMax(r, c) === 99) spendResource(r.id, 1);
    else if (r) toggleResourcePip(r.id, 0);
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
  function outside(e) { var p = document.getElementById("s2-pop"); if (p && !p.contains(e.target)) dismissPop(); }
  function onKey(e) { if (e.key === "Escape") dismissPop(); }
  function openPop(el, cb, hint, onCancel) {
    closePop();
    popCancel = onCancel || null;
    el.classList.add("s2-anchor");
    var p = document.createElement("div");
    p.id = "s2-pop";
    p.setAttribute("role", "dialog");
    var note = typeof rollHintText === "function" ? rollHintText(hint) : "";
    var sug = hint && hint.dis && hint.dis.length;
    p.innerHTML = "<div class='t'><span>" + esc(el.getAttribute("data-t")) + "</span><span>" + esc(el.getAttribute("data-v")) + "</span></div>" +
      "<div class='b'>" + esc(el.getAttribute("data-b") || "") + "</div>" +
      "<div class='r'><button type='button' class='go' data-mode='normal'>Бросить к20</button>" +
      "<button type='button' class='o adv' data-mode='adv'>▲ Преим.</button>" +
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
      var a = anchor, pick = onPick, go = cb;
      anchor = onPick = null;
      if (pick) go = function (mode) { pick(); cb(mode); };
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
