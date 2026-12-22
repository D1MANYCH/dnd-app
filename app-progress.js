// ============================================================
// LVL-2/6 · Вкладка «Развитие» (#tab-progress) и экран «Об умении»
// (#screen-featureinfo)
//
// Сборка В2+ из мокапа tests/style-progress-mockups.html: класс — строка с
// раскрытием, поэтому высота не растёт с уровнем. Ни одной коробки:
// строки, действия и ромб раскрытия переиспользуют рецепт «Здоровье и Бой»
// (.hp-row* / .hp-act / .disc-diamond, v3.83.0), своего тут только шапка,
// метки секций и строка умения.
//
// Экран отвечает на жалобу подписчика: уровень КЛАССА и уровень ПЕРСОНАЖА
// разведены и подписаны словами, статус подкласса сказан прямо («архетип
// с 3 ур.»), а не выводится из суммарного уровня.
// ============================================================

// Аргумент inline-обработчика: сначала экранируем для JS, потом для HTML —
// парсер декодирует &#039; до разбора кода, и апостроф в имени умения иначе
// закрыл бы строку.
function _pgArg(s) {
  return escapeHtml(String(s === null || s === undefined ? "" : s).replace(/\\/g, "\\\\").replace(/'/g, "\\'"));
}

/** Классы персонажа единым списком: [{cls, level, sub, die, idx}] */
function _pgClassList(char) {
  var out = [];
  if (!char) return out;
  var die = function(cls, own) {
    return own || edData(char).CLASS_HIT_DICE[cls] || 8;
  };
  if (char.classes && char.classes.length) {
    char.classes.forEach(function(c, i) {
      if (!c || !c.class) return;
      out.push({ cls: c.class, level: c.level || 0, sub: c.subclass || "", die: die(c.class, c.hitDie), idx: i });
    });
  } else if (char.class) {
    out.push({ cls: char.class, level: char.level || 1, sub: char.subclass || "", die: die(char.class), idx: 0 });
  }
  return out;
}

// ── Кирпичи строк ───────────────────────────────────────────
function _pgDisc(name, meta, body, open, opts) {
  opts = opts || {};
  // mute приглушает только ИМЯ строки. Знак трогать нельзя: пустой ромб по
  // легенде (Справка → «Условные знаки») значит «продолжения нет», а строка
  // здесь как раз раскрывается.
  return '<div class="hp-row list-row' + (open ? " is-open" : "") + '"' + (opts.attr || "") + ' onclick="hpToggleRow(this)">' +
    '<span class="disc-diamond"></span>' +
    '<span class="hp-row-name' + (opts.mute ? " pg-name--mute" : "") + '">' + name + '</span>' +
    (meta ? '<span class="hp-row-meta' + (opts.warn ? " pg-meta--warn" : "") + '">' + meta + '</span>' : "") +
    '</div><div class="hp-row-body' + (open ? " is-open" : "") + '">' + body + '</div>';
}

function _pgStatic(name, meta) {
  return '<div class="hp-row list-row hp-row--static"><span class="hp-row-name">' + name + '</span>' +
    (meta ? '<span class="hp-row-meta">' + meta + '</span>' : "") + '</div>';
}

/** Строка «что осталось сделать»: текст слева, текстовое действие справа */
function _pgAttn(text, act, onclick) {
  return '<div class="hp-row list-row hp-row--static"><span class="pg-attn-n">' + text + '</span>' +
    '<button type="button" class="hp-act pg-attn-act" onclick="' + onclick + '">' + act + '</button></div>';
}

function _pgFeat(cls, sub, level, name, isNew) {
  return '<div class="pg-feat' + (isNew ? " pg-feat--new" : "") + '" onclick="openFeatureInfo(\'' +
    _pgArg(cls) + '\', \'' + _pgArg(sub) + '\', ' + level + ', \'' + _pgArg(name) + '\')">' +
    '<span class="pg-feat-lv">' + level + ' ур.</span>' +
    '<span class="pg-feat-n">' + escapeHtml(name) + (sub ? ' <u>·\u00a0' + escapeHtml(sub) + '</u>' : "") + '</span></div>';
}

function _pgActRow(html) { return '<div class="pg-body-acts">' + html + '</div>'; }

// ── Шапка ───────────────────────────────────────────────────
// LVL-3: внутренность шапки нужна и разделу на листе — там обёртка .pg-head
// стоит в разметке (#cd-head), поэтому сборка разведена на две функции.
function _pgHeadInner(char, list) {
  var label = list.length
    ? list.map(function(e) { return escapeHtml(e.cls) + (list.length > 1 ? " " + e.level : ""); }).join(' <i>/</i> ')
    : "Класс не\u00a0выбран";
  var lvl = char.level || 1;
  var prof = (typeof getProficiencyBonus === "function") ? getProficiencyBonus(lvl) : 2;
  var meta = lvl + ' уровень <span class="hp-dot">·</span> мастерство <b>+' + prof + "</b>";
  var dice = list.map(function(e) { return e.level + "к" + e.die; }).join(" + ");
  if (dice) meta += ' <span class="hp-dot">·</span> ' + dice;
  return '<div class="pg-head-cls">' + label + '</div>' +
    '<div class="pg-head-meta">' + meta + '</div>';
}

function _pgHead(char, list) {
  return '<div class="pg-head">' + _pgHeadInner(char, list) + '</div>';
}

// Раскрытие для новичка: главное различие всего раздела — уровень персонажа
// против уровня класса (PHB 2014, «Мультиклассирование», стр. 163–164).
function _pgAboutRow() {
  var body =
    "<p><b>Уровень персонажа</b> — сумма уровней всех классов. От\u00a0него считается бонус мастерства, " +
    "и\u00a0он один на\u00a0все классы.</p>" +
    "<p><b>Уровень класса</b> — сколько уровней взято именно в\u00a0этом классе. От\u00a0него зависят умения, " +
    "заряды и\u00a0уровень, на\u00a0котором открывается подкласс.</p>" +
    "<p>Кость хитов у\u00a0каждого класса своя, поэтому хиты растут той костью, чей класс вы повышаете. " +
    "Прибавка — среднее по\u00a0кости (у\u00a0к10 это 6) плюс модификатор Телосложения; кидать кубик " +
    "не\u00a0обязательно, среднее по\u00a0книге законно.</p>" +
    _pgActRow('<button type="button" class="hp-act" onclick="openHelp(\'progress\')">Подробно в\u00a0справочнике →</button>');
  return _pgDisc("Что это значит", "", body, false, { mute: true });
}

// LVL-4: бонус мастерства — величина, которую мультикласс путает чаще всего:
// он считается от уровня ПЕРСОНАЖА и второй раз за второй класс не даётся.
function _pgProfRow(char) {
  var lvl = char.level || 1;
  var prof = (typeof getProficiencyBonus === "function") ? getProficiencyBonus(lvl) : 2;
  var next = 0, at = 0, steps = [5, 9, 13, 17];
  for (var i = 0; i < steps.length; i++) {
    if (lvl < steps[i]) { at = steps[i]; next = prof + 1; break; }
  }
  var body =
    "<p>Один на\u00a0все классы и\u00a0растёт по\u00a0уровню персонажа: +2 на\u00a01–4, +3 на\u00a05–8, +4 на\u00a09–12, " +
    "+5 на\u00a013–16, +6 на\u00a017–20. Взяв второй класс, второй бонус мастерства вы не\u00a0получаете.</p>" +
    "<p>Прибавляется к\u00a0броскам, которыми персонаж владеет: атаки, спасброски классов, навыки " +
    "и\u00a0инструменты. При\u00a0компетентности он удваивается.</p>" +
    (at ? "<p>Следующий рост — на " + at + " уровне персонажа, до\u00a0+" + next + ".</p>" : "");
  return _pgDisc("Бонус мастерства", "<b>+" + prof + "</b>", body, false, { mute: true });
}

// LVL-4: расписание АСИ у каждого класса своё и считается по уровню КЛАССА —
// именно здесь мультикласс обещает лишние увеличения, если считать по сумме.
function _pgAsiRow(char, list) {
  if (!list.length) return "";
  var table = edData(char).ASI_LEVELS;
  if (!table) return "";
  var lines = list.map(function(e) {
    var sched = table[e.cls] || table["default"] || [];
    var got = sched.filter(function(l) { return e.level >= l; }).length;
    return "<p><b>" + escapeHtml(e.cls) + "</b> — " + sched.join(", ") +
      " уровни класса; заработано " + got + " из " + sched.length + ".</p>";
  }).join("");
  var earned = (typeof charAsiSlots === "function") ? charAsiSlots(char).length : 0;
  var used = 0;
  var map = (char.asiUsed && typeof char.asiUsed === "object" && !Array.isArray(char.asiUsed)) ? char.asiUsed : {};
  Object.keys(map).forEach(function(k) { if (Array.isArray(map[k])) used += map[k].length; });
  var body =
    "<p>Каждое увеличение — это +2 к\u00a0одной характеристике, +1 к\u00a0двум разным либо черта вместо " +
    "прибавки. Выше 20 характеристику поднять нельзя.</p>" + lines +
    "<p>Уровни считаются по\u00a0классу, а\u00a0не по\u00a0сумме: Воин 3 / Плут 2 увеличения «на\u00a04 уровне» не\u00a0получает.</p>";
  var meta = earned ? "<b>" + Math.min(used, earned) + "</b> <i>/ " + earned + "</i> использовано" : "пока нет";
  return _pgDisc("Увеличение характеристик", meta, body, false, { mute: true });
}

// Строка опыта — только при char.exp > 0: партии на вехах порогов не ведут.
function _pgXpRow(char) {
  var exp = parseInt(char.exp, 10) || 0;
  if (exp <= 0 || typeof charXpNext !== "function") return "";
  if (typeof _getTrackXpOn === "function" && !_getTrackXpOn()) return "";
  var x = charXpNext(char);
  if (!x.level) return _pgStatic("Опыт", "<b>" + fmtNum(exp) + "</b> <i>· порогов больше нет</i>");
  var meta = "<b>" + fmtNum(x.have) + '</b> <i>/ ' + fmtNum(x.need) + '</i> <span class="hp-dot">·</span> ' +
    (x.canLevel ? '<span class="pg-meta--warn">можно повысить</span>' : "до " + x.level + " уровня " + fmtNum(x.left));
  return _pgStatic("Опыт", meta);
}

// Ячейки заклинаний. Самое непонятное место мультикласса: уровни классов
// складываются в общий пул (PHB стр. 164), а не дают по своей строке таблицы.
function _pgSlotRows(char) {
  if (typeof charCasterLevel !== "function") return "";
  var cl = charCasterLevel(char);
  if (!cl.casters.length) return "";
  var out = "";
  // Общий пул — только когда «Использование заклинаний» у двух и более классов;
  // пакт-магия Колдуна в этот счёт не входит (PHB стр. 164).
  var casting = cl.casters.filter(function(c) { return c.type !== "pact"; });
  var multi = casting.length > 1;
  var slots = (casting.length && typeof getMulticlassSpellSlots === "function") ? getMulticlassSpellSlots(char) : [];
  var parts = [];
  for (var i = 1; i < slots.length; i++) {
    if (slots[i] > 0) parts.push(i + " круг — <b>" + slots[i] + "</b>");
  }
  // Ячеек нет вовсе (Паладин 1) или весь колдовской ресурс — пакт-магия:
  // строки «Ячейки заклинаний» тогда не должно быть, у Колдуна своя ниже.
  if (parts.length) {
    // Подпись: при одном заклинателе — его класс и его уровень; производное
    // «N ур.» из общего пула тут показывать нельзя, такого числа у книги нет.
    var meta = multi
      ? "как заклинатель " + cl.level + " ур."
      : escapeHtml(casting[0].cls) + " " + casting[0].level + " ур.";
    var body = "<p>" + parts.join(' <span class="hp-dot">·</span> ') + "</p>";
    if (multi) {
      body += "<p>Уровни всех классов-заклинателей складываются в\u00a0один общий пул ячеек: полные заклинатели " +
        "целиком, паладин и\u00a0следопыт — половиной, мистический рыцарь и\u00a0мистический ловкач — третью.</p>" +
        "<p>Заклинания при\u00a0этом готовятся раздельно, каждым классом по\u00a0своему уровню. Ячейка общая — " +
        "потратить её можно на\u00a0любое подготовленное заклинание.</p>";
    }
    out += _pgDisc("Ячейки заклинаний", meta, body, false, { attr: ' data-pg-row="slots"' });
  }
  if (cl.pact) {
    out += _pgDisc("Ячейки договора", escapeHtml(cl.pact.cls) + " " + cl.pact.level + " ур.",
      "<p>Ячейки договора Колдуна не\u00a0смешиваются с\u00a0общим пулом и\u00a0восстанавливаются на\u00a0коротком отдыхе. " +
      "Приложение считает их отдельно — они живут на\u00a0вкладке «Заклинания».</p>", false, { mute: true });
  }
  return out;
}

// ── «Осталось выбрать» ──────────────────────────────────────
// Секции нет вовсе, когда выбирать нечего — ноль пустых состояний.
function _pgAttention(char) {
  var rows = [];
  var earned = (typeof charAsiSlots === "function") ? charAsiSlots(char) : [];
  var used = (char.asiUsed && typeof char.asiUsed === "object" && !Array.isArray(char.asiUsed)) ? char.asiUsed : {};
  earned.forEach(function(slot) {
    var u = used[slot.cls];
    if (Array.isArray(u) && u.indexOf(slot.level) !== -1) return;
    rows.push(_pgAttn("Увеличение характеристик <u>·\u00a0" + escapeHtml(slot.cls) + " " + slot.level + " ур.</u>",
      "Выбрать →", "openASIModalForLevel(" + slot.level + ", '" + _pgArg(slot.cls) + "')"));
  });
  // E24-8: эпический дар 19 ур. (2024) — тот же пикер, ASI_LEVELS его не содержит
  var epic = (typeof charEpicSlots === "function") ? charEpicSlots(char) : [];
  epic.forEach(function(slot) {
    var ue = used[slot.cls];
    if (Array.isArray(ue) && ue.indexOf(slot.level) !== -1) return;
    rows.push(_pgAttn("Эпический дар <u>·\u00a0" + escapeHtml(slot.cls) + " " + slot.level + " ур.</u>",
      "Выбрать →", "openASIModalForLevel(" + slot.level + ", '" + _pgArg(slot.cls) + "')"));
  });
  var pending = (typeof charSubclassPending === "function") ? charSubclassPending(char) : [];
  pending.forEach(function(p) {
    rows.push(_pgAttn("Подкласс <u>·\u00a0" + escapeHtml(p.cls) + " " + p.at + " ур.</u>",
      "Выбрать →", "pgFocusSubclass('" + _pgArg(p.cls) + "')"));
  });
  if (typeof ccGetAllChoicesFor === "function") {
    ccGetAllChoicesFor(char).forEach(function(it) {
      if (it.isComplete || !it.choice) return;
      rows.push(_pgAttn(escapeHtml(it.choice.name || it.choice.id) +
        " <u>·\u00a0" + escapeHtml(it.subclass || it.className) + " " + (it.choice.minLevel || it.classLevel) + " ур.</u>",
        "Выбрать →", "openClassChoiceModal('" + _pgArg(it.className) + "', '" + _pgArg(it.choice.id) + "')"));
    });
  }
  // PLAY2-5: незакрытые инструменты и мастерство оружия — доступны и под замком листа
  var pr = char.proficiencies;
  if (pr && pr.toolChoices && typeof getToolChoiceSlots === "function") getToolChoiceSlots(char).forEach(function(s) {
    rows.push(_pgAttn("Инструменты <u>·\u00a0" + escapeHtml(String(s.label || "").replace(/<[^>]*>/g, "").trim()) + "\u00a0·\u00a0осталось " + s.remaining + "</u>",
      "Выбрать →", "switchTab('sheet'); creationTodoGo('tools-container')"));
  });
  var wmN = (typeof weaponMasteryPending === "function") ? weaponMasteryPending(char) : 0;
  if (wmN > 0) rows.push(_pgAttn("Мастерство оружия <u>·\u00a0осталось " + wmN + "</u>",
    "Выбрать →", "switchTab('battle'); creationTodoGo('weapons-list')"));
  if (!rows.length) return "";
  return '<div class="pg-grp" data-pg-grp="attn">Осталось выбрать</div><div class="hp-rows">' + rows.join("") + "</div>";
}

// ── «Классы» ────────────────────────────────────────────────
/** Класс, выросший последним, — по снимку отката, а не по памяти раскрытия
 *  (память раскрытого состояния в проекте отвергнута на DISC). */
function _pgGrownLast(char, list) {
  var snap = char._prevLevelSnapshot;
  if (!snap) return list.length === 1 ? list[0].cls : "";
  var before = {};
  ((snap.classes && snap.classes.length) ? snap.classes : (snap.class ? [{ class: snap.class, level: snap.level }] : []))
    .forEach(function(c) { if (c && c.class) before[c.class] = c.level || 0; });
  var grown = "";
  list.forEach(function(e) {
    if (e.level > (before[e.cls] || 0)) grown = e.cls;
  });
  return grown;
}

function _pgClassRow(char, e, open) {
  var at = edData(char).SUBCLASS_LEVEL[e.cls] || 0;
  var meta = e.level + " ур.", warn = false;
  if (e.sub) {
    meta += ' <span class="hp-dot">·</span> ' + escapeHtml(e.sub);
  } else if (at && e.level >= at) {
    meta += ' <span class="hp-dot">·</span> подкласс не\u00a0выбран';
    warn = true;
  } else if (at) {
    meta += ' <span class="hp-dot">·</span> подкласс с ' + at + " ур.";
  }

  var body = "";
  var cf = edData(char).CLASS_FEATURES[e.cls] || null;
  var sf = e.sub ? edData(char).SUBCLASS_FEATURES[e.sub] : null;
  for (var l = 1; l <= e.level; l++) {
    var isNew = (l === e.level);
    if (cf && cf[l]) cf[l].forEach(function(f) { body += _pgFeat(e.cls, "", l, f.name, isNew); });
    if (sf && sf[l]) sf[l].forEach(function(f) { body += _pgFeat(e.cls, e.sub, l, f.name, isNew); });
  }
  if (!body) body = '<p class="hp-row-hint">Умений этого класса в\u00a0справочнике пока нет.</p>';

  if (!e.sub && at) {
    if (e.level >= at) {
      var opts = '<option value="">Выберите подкласс</option>';
      var all = edData(char).SUBCLASSES[e.cls] || [];
      all.forEach(function(s) {
        if (!subclassInBooks(s, char)) return;
        var src = (typeof subclassSourceShort === "function") ? subclassSourceShort(s, char) : "";
        opts += '<option value="' + escapeHtml(s) + '">' + escapeHtml(src ? s + " · " + src : s) + "</option>";
      });
      body += '<select class="field pg-sub-select" onchange="pgSetSubclass(' + e.idx + ', this.value)">' +
        opts + "</select>";
    } else {
      body += '<p class="hp-row-hint">Подкласс выбирается на ' + at + " уровне класса — сейчас взято " + e.level +
        ". Суммарный уровень персонажа (" + (char.level || 0) + ") на\u00a0это не\u00a0влияет.</p>";
    }
  }
  body += _pgActRow('<button type="button" class="hp-act" onclick="openClassPlan(\'' + _pgArg(e.cls) + '\')">План класса 1–20 →</button>');
  body += _pgOwnSubclasses(char, e.cls);

  return _pgDisc(escapeHtml(e.cls), meta, body, open, { warn: warn, attr: ' data-pg-cls="' + escapeHtml(e.cls) + '"' });
}

function _pgClasses(char, list) {
  var rows;
  if (!list.length) {
    rows = _pgStatic("Класс не\u00a0выбран", "выберите класс на\u00a0листе");
  } else {
    var grown = _pgGrownLast(char, list);
    rows = list.map(function(e) {
      return _pgClassRow(char, e, list.length === 1 || e.cls === grown);
    }).join("");
  }
  return '<div class="pg-grp" data-pg-grp="classes">Классы</div><div class="hp-rows">' + rows + "</div>";
}

// ── «Дальше» ────────────────────────────────────────────────
// Что даст следующий уровень — ДО нажатия «Повысить»: сейчас это видно только
// начав повышение и увидев превью.
function _pgNext(char, list) {
  if (!list.length) return "";
  var total = char.level || 0;
  if (total >= 20) return "";
  var conMod = char.stats ? rulesStatMod(char, "con") : 0;
  var rows = "";

  list.forEach(function(e) {
    if (e.level >= 20) return;
    var nl = e.level + 1;
    var names = [], body = "";
    var cf = edData(char).CLASS_FEATURES[e.cls] || null;
    var sf = e.sub ? edData(char).SUBCLASS_FEATURES[e.sub] : null;
    var add = function(f) {
      names.push(f.name);
      body += "<p><b>" + escapeHtml(f.name) + "</b> — " + escapeHtml(f.desc || "") + "</p>";
    };
    if (cf && cf[nl]) cf[nl].forEach(add);
    if (sf && sf[nl]) sf[nl].forEach(add);
    // Умение подкласса стоит в таблице класса своим именем («Архетип плута»),
    // поэтому вторым чипом его не дублируем — только поясняем в раскрытии.
    var at = edData(char).SUBCLASS_LEVEL[e.cls] || 0;
    if (at === nl && !e.sub) {
      body += "<p>На\u00a0этом уровне класса впервые выбирается подкласс.</p>";
    }
    var profNow = (typeof getProficiencyBonus === "function") ? getProficiencyBonus(total) : 2;
    var profNext = (typeof getProficiencyBonus === "function") ? getProficiencyBonus(total + 1) : 2;
    if (profNext > profNow) {
      names.push("мастерство +" + profNext);
      body += "<p><b>Бонус мастерства</b> — вырастет до\u00a0+" + profNext + ": он считается от\u00a0уровня персонажа и\u00a0общий для\u00a0всех классов.</p>";
    }
    var avg = Math.floor(e.die / 2) + 1;
    body += '<p class="hp-row-hint">Хиты: +1к' + e.die + " (в\u00a0среднем " + avg + ") + модификатор ТЕЛ (" +
      (conMod >= 0 ? "+" : "") + conMod + "). Приложение прибавляет среднее — по\u00a0книге это законный вариант, " +
      "кубик кидать не\u00a0обязательно.</p>";
    rows += _pgDisc(escapeHtml(e.cls) + " " + nl, names.length ? escapeHtml(names.join(", ")) : "без\u00a0новых умений", body, false);
  });

  if (typeof checkMulticlassPrereqs === "function") {
    var ok = _pgAvailableClasses(char, list);
    var nbody = ok.length
      ? "<p>Требования выполнены: " + escapeHtml(ok.join(", ")) + ".</p>"
      : '<p class="hp-row-hint">Ни\u00a0один класс сейчас недоступен: для\u00a0входа нужна характеристика 13 и\u00a0выше ' +
        "(PHB, «Мультиклассирование»).</p>";
    nbody += "<p>Новый класс начинается с\u00a01 уровня класса: умения 1-го уровня, владения по\u00a0укороченному списку " +
      "мультикласса и\u00a0своя кость хитов.</p>";
    nbody += _pgActRow('<button type="button" class="hp-act" onclick="pgAddClass()">Добавить класс (мультикласс) →</button>');
    rows += _pgDisc("Новый класс (мультикласс)",ok.length ? "можно взять: " + ok.length + " " + _pgClassWord(ok.length) : "требования не\u00a0выполнены", nbody, false, { mute: true });
  }

  return rows ? '<div class="pg-grp" data-pg-grp="next">Дальше</div><div class="hp-rows">' + rows + "</div>" : "";
}

/** PLAY-3 (PT-045): «1 класс», «2 класса», «6 классов». */
function _pgClassWord(n) {
  var m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "класс";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "класса";
  return "классов";
}

/** Классы, доступные для взятия: ещё не взятые и с выполненными требованиями
 *  (PHB, «Мультиклассирование» — характеристика 13 на вход и на выход). */
function _pgAvailableClasses(char, list) {
  var out = [];
  if (typeof checkMulticlassPrereqs !== "function") return out;
  var have = (list || []).map(function(e) { return e.cls; });
  rulesClassNames(char)
    .forEach(function(c) {
      if (have.indexOf(c) !== -1 || !classInBooks(c, char)) return;
      var chk = checkMulticlassPrereqs(char, c);
      if (chk && chk.ok) out.push(c);
    });
  return out;
}

function _pgActions(char, list) {
  var acts = '<button type="button" class="hp-act" onclick="pgLevelUp()">Повысить уровень →</button>';
  // LVL-7: раньше единственный вход в мультикласс был спрятан в свёрнутой
  // строке «Новый класс» внизу — подписчик его попросту не нашёл.
  // Кнопка видна всегда: при невыполненных требованиях окно само скажет, чего не хватает.
  if (list && list.length && (char.level || 0) < 20) {
    acts += '<button type="button" class="hp-act" onclick="pgAddClass()">Добавить класс (мультикласс) →</button>';
  }
  if ((char.level || 0) > 1 && char._prevLevelSnapshot) {
    acts += '<button type="button" class="hp-act" onclick="pgLevelDown()" title="Вернуть уровень ' + ((char.level || 0) - 1) + ' — как было до\u00a0последнего повышения">Откатить до\u00a0уровня ' + ((char.level || 0) - 1) + ' →</button>';
  }
  if (char.buildId) {
    acts += '<button type="button" class="hp-act" onclick="openBuildPlan()">План билда 1–20 →</button>';
  }
  return '<div class="pg-acts">' + acts + "</div>";
}

// ── Сборка и открытие ───────────────────────────────────────
function _pgBuild(char) {
  var list = _pgClassList(char);
  var top = _pgXpRow(char) + _pgAboutRow() + _pgProfRow(char) + _pgAsiRow(char, list) + _pgSlotRows(char);
  return _pgHead(char, list) +
    '<div class="hp-rows">' + top + "</div>" +
    _pgAttention(char) +
    _pgClasses(char, list) +
    _pgNext(char, list) +
    _pgActions(char, list);
}

/** Наполнить вкладку. Зовётся из switchTab при каждом заходе — тап по кнопке
 *  вкладки идёт мимо openProgress(), поэтому сборка живёт здесь. */
function openProgressTab() {
  var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
  if (!char) return;
  if (typeof migrateToMulticlass === "function") migrateToMulticlass(char);
  var body = $("pg-body");
  if (body) body.innerHTML = _pgBuild(char);
}

/** Вход «Развитие →» с листа и из строк-сводок. Тур стартует сам —
 *  через maybeStartTabTour() в конце switchTab. */
function openProgress() {
  var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
  if (!char) {
    if (typeof showToast === "function") showToast("Сначала выберите персонажа", "warn");
    return;
  }
  if (typeof _closeOpenModals === "function") _closeOpenModals();
  if (typeof switchTab === "function") switchTab("progress", null);
}

/** Открыта ли вкладка «Развитие» прямо сейчас. */
function pgTabActive() {
  var tab = $("tab-progress");
  return !!(tab && tab.classList.contains("active"));
}

/** Перерисовать, если вкладка открыта. Зовётся из updateClassFeatures() — она
 *  идёт следом за повышением уровня, откатом, АСИ и классовыми выборами. */
function pgRefresh() {
  if (!pgTabActive()) return;
  var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
  var body = $("pg-body");
  if (char && body) body.innerHTML = _pgBuild(char);
}

// ── Действия экрана ─────────────────────────────────────────
function pgSetSubclass(idx, name) {
  var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
  if (!char || !name || !char.classes || !char.classes[idx]) return;
  char.classes[idx].subclass = name;
  if (typeof syncClassFields === "function") syncClassFields(char);
  if (typeof rulesApplySpellSlots === "function") rulesApplySpellSlots(char);
  if (typeof saveToLocal === "function") saveToLocal();
  if (typeof loadCharacter === "function" && currentId) loadCharacter(currentId);
  if (typeof updateClassFeatures === "function") updateClassFeatures();
  if (typeof showToast === "function") showToast("Подкласс: " + name, "success");
  openProgress();
}

/** Из строки «Осталось выбрать» — раскрыть класс и подвести к выбору подкласса.
 *  LVL-3: та же строка есть на листе, поэтому вкладка сначала открывается. */
function pgFocusSubclass(cls) {
  if (!pgTabActive()) openProgress();
  var body = $("pg-body");
  if (!body) return;
  var row = body.querySelector('.hp-row[data-pg-cls="' + cls + '"]');
  if (!row) return;
  if (typeof hpSetRowOpen === "function") hpSetRowOpen(row, true);
  if (row.scrollIntoView) row.scrollIntoView({ block: "center" });
  var sel = row.nextElementSibling ? row.nextElementSibling.querySelector(".pg-sub-select") : null;
  if (sel && sel.focus) sel.focus();
}

// Повышение и откат общие с листом и заканчиваются на нём: confirmLevelUp зовёт
// loadCharacter, а та переключает вкладку на «Лист». Пришедшего с «Развития»
// возвращаем назад.
var _pgFromProgress = false;

function pgLevelUp() {
  _pgFromProgress = true;
  if (typeof openLevelUpModal === "function") openLevelUpModal();
}

function pgLevelDown() {
  _pgFromProgress = true;
  if (typeof openLevelDownConfirm === "function") openLevelDownConfirm();
}

/** Зовётся из closeLevelUpModal() — конец и повышения, и отката */
function pgAfterLevelModal() {
  if (!_pgFromProgress) return;
  _pgFromProgress = false;
  if (pgTabActive()) {
    pgRefresh();
    return;
  }
  openProgress();
}

/** «Добавить класс →» — сразу к блоку нового класса в модалке повышения */
function pgAddClass() {
  // FB-1: до фиксации основы — раскладка классов сразу, без пошагового повышения
  var _c = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
  if (_c && !_c.basicLocked) { openMcLayout(); return; }
  if (typeof openLevelUpModal !== "function") return;
  _pgFromProgress = true;
  openLevelUpModal();
  if (typeof openMulticlassNewClass === "function") openMulticlassNewClass();
}

// ── LVL-3 · Раздел «Класс и развитие» на листе ──────────────
// Сводка и «Осталось выбрать» — те же кирпичи, что на экране: список умений
// с листа уехал, здесь остаются только сводка, ресурсы (рендерит app-ui.js),
// невыбранное ИМЕНЕМ и текстовые действия.
function renderClassDev() {
  var head = $("cd-head");
  if (!head) return;
  var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
  if (!char) return;
  if (typeof migrateToMulticlass === "function") migrateToMulticlass(char);
  var list = _pgClassList(char);
  head.innerHTML = _pgHeadInner(char, list);
  var attn = $("cd-attn");
  if (attn) attn.innerHTML = _pgAttention(char);
  // LVL-4: то же объяснение, что на экране, но короче — новичку хватает его,
  // не уходя с листа; за подробностями строка ведёт в справку.
  var about = $("cd-about");
  if (about) about.innerHTML = _pgSheetAboutRow(char, list);
  syncClassFieldUI(char);
}

/** Раскрытие «что это значит» в разделе листа: три величины, которые
 *  мультикласс путает чаще всего, — уровень, бонус мастерства, кость хитов. */
function _pgSheetAboutRow(char, list) {
  var lvl = char.level || 1;
  var prof = (typeof getProficiencyBonus === "function") ? getProficiencyBonus(lvl) : 2;
  var multi = list.length > 1;
  var body =
    "<p><b>Уровень персонажа</b> — " + lvl + ", это сумма уровней всех классов. От\u00a0него считается " +
    "бонус мастерства <b>+" + prof + "</b>, один на\u00a0все классы.</p>" +
    "<p><b>Уровень класса</b> — сколько уровней взято в\u00a0этом классе. От\u00a0него зависят умения, " +
    "заряды и\u00a0уровень, на\u00a0котором открывается подкласс" +
    (multi ? ": " + list.map(function(e) { return escapeHtml(e.cls) + " " + e.level; }).join(", ") : "") + ".</p>" +
    "<p>Кость хитов у\u00a0каждого класса своя, поэтому хиты растут костью того класса, чей уровень вы повышаете.</p>" +
    _pgActRow('<button type="button" class="hp-act" onclick="openProgress()">Развитие →</button>' +
      '<button type="button" class="hp-act" onclick="openHelp(\'progress\')">Подробно в\u00a0справочнике →</button>');
  return _pgDisc("Что это значит", "", body, false, { mute: true });
}

/** Подкласс по каждому классу строками: выбранный, ожидающий выбора и ещё
 *  не открытый по уровню класса. */
function _pgSubclassRows(list) {
  var out = "";
  var _ed = edData((typeof getCurrentChar === "function") ? getCurrentChar() : null);  // E24-7
  list.forEach(function(e) {
    var at = _ed.SUBCLASS_LEVEL[e.cls] || 3;
    var val, act, go;
    if (e.sub) {
      val = e.sub; act = "Развитие →"; go = "openProgress()";
    } else if (e.level >= at) {
      val = "не\u00a0выбран"; act = "Выбрать →"; go = "pgFocusSubclass('" + _pgArg(e.cls) + "')";
    } else {
      val = "с " + at + " уровня класса"; act = ""; go = "openProgress()";
    }
    out += '<div class="cd-class-mc" onclick="' + go + '">' +
      "<span>" + escapeHtml(e.cls) + " — " + escapeHtml(val) + "</span>" +
      (act ? '<span class="cd-class-mc-act">' + act + "</span>" : "") +
      "</div>";
  });
  return out;
}

/** Поля «Класс», «Уровень» и «Подкласс» на листе: каждое умеет только первый
 *  класс (а уровень — и вовсе сумма), поэтому у мультикласса они прячутся, и на
 *  их месте встают строки со всеми классами и входом в «Развитие».
 *  Сами поля остаются в разметке — их значения читают updateChar() и calcStats(),
 *  поэтому скрывать можно только через display, но не disabled. */
function syncClassFieldUI(char) {
  var sel = $("char-class"), mc = $("char-class-mc"), lbl = $("char-class-mc-label");
  if (!sel || !mc) return;
  var multi = !!(char && char.classes && char.classes.length > 1);
  sel.style.display = multi ? "none" : "";
  mc.style.display = multi ? "" : "none";
  var addBtn = $("char-add-class");
  if (addBtn) {
    var open = !!(char && !char.basicLocked);
    addBtn.style.display = (char && char.class && (open || (char.level || 1) < 20)) ? "" : "none";
    addBtn.textContent = (multi && open) ? "Классы и\u00a0уровни (мультикласс) →" : multi ? "+ Ещё класс (мультикласс) →" : "+ Второй класс (мультикласс) →";
  }
  if (multi && lbl && typeof getClassLabel === "function") lbl.textContent = getClassLabel(char);
  var pgMob = $("char-progress-mob");
  if (pgMob) {
    pgMob.style.display = (char && char.class && char.basicLocked) ? "" : "none";
    if (char && char.class) pgMob.textContent = "Развитие · " + (multi ? getClassLabel(char) : char.class + " " + (char.level || 1)) + " →";
  }

  var list = multi ? _pgClassList(char) : [];

  var lvlInp = $("char-level"), lvlMc = $("char-level-mc");
  if (lvlInp && lvlMc) {
    lvlInp.style.display = multi ? "none" : "";
    lvlMc.style.display = multi ? "" : "none";
    if (multi) {
      lvlMc.innerHTML = '<span class="cd-level-mc-val">' + (char.level || 1) + "</span>" +
        '<span class="cd-level-mc-hint">сумма классов</span>';
    }
  }

  var subSel = $("char-subclass"), subRec = $("char-subclass-rec"), subMc = $("char-subclass-mc");
  if (subSel && subMc) {
    subSel.style.display = multi ? "none" : "";
    subMc.style.display = multi ? "" : "none";
    if (multi) {
      if (subRec) subRec.style.display = "none";
      subMc.innerHTML = _pgSubclassRows(list);
    }
  }
}

// ── HB-9: свой подкласс ───────────────────────
// Форма-экран по образцу своего оружия. Запись живёт в char.customSubclasses, а в
// выборы подкласса и списки умений попадает через edData (data.js). Замок проверяем
// до открытия: обёртка history-stack кладёт слой истории на любой вызов open.
function _pgOwnSubclasses(char, cls) {
  var html = "";
  customSubclassesClean(char.customSubclasses).forEach(function(s) {
    if (s.cls !== cls) return;
    html += _pgActRow('<button type="button" class="hp-act" aria-label="Править подкласс ' + escapeHtml(s.name) + '" onclick="pgEditSubclass(\'' +
      _pgArg(cls) + '\', \'' + _pgArg(s.name) + '\')">' + escapeHtml(s.name) + " · авторский →</button>");
  });
  return html + _pgActRow('<button type="button" class="hp-act" onclick="pgEditSubclass(\'' + _pgArg(cls) + '\')">+ Свой подкласс →</button>');
}

function pgEditSubclass(cls, name) {
  if (sheetLockGuard()) return;
  openSubclassForm(cls, name);
}

function _subclassRecord(char, name) {
  var list = Array.isArray(char.customSubclasses) ? char.customSubclasses : [];
  return list.filter(function(s) { return s && s.name === name; })[0] || null;
}

function _subclassUnlock(cls) {
  return edData(getCurrentChar()).SUBCLASS_LEVEL[cls] || 1;
}

// Классы формы: edData без своих подклассов — у вида ключи SUBCLASSES в прототипе.
function _subclassClasses(char) {
  return Object.keys(edData({ edition: char.edition }).SUBCLASSES).filter(function(c) {
    return char.edition !== "2024" || classInBooks(c, char);
  });
}

function _subclassPicked(char, name) {
  return char.subclass === name || (Array.isArray(char.classes) && char.classes.some(function(c) { return c && c.subclass === name; }));
}

// Подкласс связан с классом по имени: rename и удаление переносят выбор сами.
function _subclassRepick(char, from, to) {
  if (Array.isArray(char.classes) && char.classes.length) {
    char.classes.forEach(function(c) { if (c && c.subclass === from) c.subclass = to; });
    if (typeof syncClassFields === "function") syncClassFields(char);
  } else if (char.subclass === from) {
    char.subclass = to;
  }
}

function subclassFormClassChanged() {
  var cls = $("subclass-class") ? $("subclass-class").value : "";
  var hint = $("subclass-level-hint");
  if (hint) hint.textContent = "Уровень — это уровень класса: от\u00a0" + _subclassUnlock(cls) + " до\u00a020.";
}

function subclassAddFeature(f) {
  var box = $("subclass-features");
  if (!box) return;
  var levels = box.querySelectorAll(".sub-f-level");
  var last = levels.length ? parseInt(levels[levels.length - 1].value, 10) : 0;
  var cls = $("subclass-class") ? $("subclass-class").value : "";
  var row = document.createElement("div");
  row.className = "sub-form-feat";
  row.innerHTML = '<div class="row"><div class="col sub-form-lv"><label>Уровень</label>' +
    '<input type="number" class="sub-f-level" min="1" max="20" inputmode="numeric" aria-label="Уровень умения"></div>' +
    '<div class="col"><label>Умение</label><input type="text" class="sub-f-name" maxlength="80" aria-label="Название умения"></div></div>' +
    '<label>Описание</label><textarea class="sub-f-desc" rows="4" maxlength="8000" aria-label="Описание умения"></textarea>' +
    '<button type="button" class="hp-act" onclick="subclassRemoveFeature(this)">Убрать умение</button>';
  row.querySelector(".sub-f-level").value = (f && f.level) || last || _subclassUnlock(cls);
  row.querySelector(".sub-f-name").value = (f && f.name) || "";
  row.querySelector(".sub-f-desc").value = (f && f.desc) || "";
  box.appendChild(row);
}

function subclassRemoveFeature(btn) {
  var row = btn && btn.closest(".sub-form-feat");
  if (row) row.remove();
}

function openSubclassForm(cls, name) {
  var char = getCurrentChar();
  if (!char) return;
  var rec = name ? _subclassRecord(char, name) : null;
  safeSet("subclass-edit-name", rec ? rec.name : "");
  safeSet("subclass-name", rec ? rec.name : "");
  var sel = $("subclass-class");
  if (sel) {
    sel.innerHTML = "";
    _subclassClasses(char).forEach(function(c) { sel.appendChild(new Option(c, c)); });
    sel.value = rec ? rec.cls : cls;
    // Выбранный подкласс привязан к классу персонажа — сначала надо снять выбор.
    sel.disabled = !!rec && _subclassPicked(char, rec.name);
  }
  subclassFormClassChanged();
  packTargetFill("subclass-target", char.edition === "2024" ? "2024" : "2014", !!rec);
  var box = $("subclass-features");
  if (box) box.innerHTML = "";
  ((rec && rec.features.length) ? rec.features : [null]).forEach(subclassAddFeature);
  var title = $("subclass-modal-title");
  if (title) title.textContent = rec ? "Править подкласс" : "Свой подкласс";
  var del = $("subclass-delete");
  if (del) del.classList.toggle("hidden", !rec);
  var modal = $("subclass-modal");
  if (modal) modal.classList.add("active");
}

function closeSubclassForm() {
  var modal = $("subclass-modal");
  if (modal) modal.classList.remove("active");
}

function _subclassFormDone(char) {
  closeSubclassForm();
  saveToLocal();
  if (typeof loadCharacter === "function" && currentId) loadCharacter(currentId);
  if (typeof updateClassFeatures === "function") updateClassFeatures();
  openProgress();
}

function submitSubclassForm() {
  var char = getCurrentChar();
  if (!char || sheetLockGuard()) return;
  var oldName = $("subclass-edit-name").value;
  var name = $("subclass-name").value.trim();
  var cls = $("subclass-class").value;
  if (!name) { showFieldError("subclass-name", "Введите название подкласса"); return; }
  if (name !== oldName && name in edData(char).SUBCLASS_FEATURES) {
    showFieldError("subclass-name", "Такое название уже занято другим подклассом, добавьте уточнение");
    return;
  }
  var at = _subclassUnlock(cls), feats = [], bad = "";
  Array.prototype.forEach.call($("subclass-features").querySelectorAll(".sub-form-feat"), function(row) {
    var level = parseInt(row.querySelector(".sub-f-level").value, 10);
    var fname = row.querySelector(".sub-f-name").value.trim();
    var desc = row.querySelector(".sub-f-desc").value.trim();
    if (!fname && !desc) return;
    if (!fname) bad = bad || "Назовите умение: описание без\u00a0названия не\u00a0сохранится";
    else if (!(level >= at && level <= 20)) bad = bad || "Уровень умения «" + fname + "»: от\u00a0" + at + " до\u00a020";
    feats.push({ level: level, name: fname, desc: desc });
  });
  if (bad) { showToast(bad, "warn"); return; }
  if (!feats.length) { showToast("Добавьте хотя бы одно умение", "warn"); return; }
  feats.sort(function(a, b) { return a.level - b.level; });
  var entry = { name: name, cls: cls, features: feats, homebrew: true };
  var target = (!oldName && $("subclass-target")) ? $("subclass-target").value : "";
  if (target) {
    var pr = packAddEntry(target, "subclasses", entry);
    if (!pr.ok) { showToast(pr.error, "error"); return; }
    _subclassFormDone(char);
    showToast("Подкласс сохранён в\u00a0пакет «" + packName(target) + "»", "success");
    return;
  }
  if (!Array.isArray(char.customSubclasses)) char.customSubclasses = [];
  var i = char.customSubclasses.indexOf(_subclassRecord(char, oldName));
  if (i >= 0) char.customSubclasses[i] = entry; else char.customSubclasses.push(entry);
  if (oldName && oldName !== name) _subclassRepick(char, oldName, name);
  if (window.AppLog) AppLog.action("progress", "свой подкласс сохранён: " + name);
  _subclassFormDone(char);
  showToast("Подкласс сохранён: " + name, "success");
}

function deleteSubclassForm() {
  var char = getCurrentChar();
  if (!char || sheetLockGuard()) return;
  var name = $("subclass-edit-name").value;
  var picked = _subclassPicked(char, name);
  showConfirmModal(
    "Удалить подкласс?",
    "«" + name + "» исчезнет у\u00a0этого персонажа." + (picked ? " Выбор подкласса снимется." : ""),
    function() {
      var c = getCurrentChar();
      var i = (c && Array.isArray(c.customSubclasses)) ? c.customSubclasses.indexOf(_subclassRecord(c, name)) : -1;
      if (i < 0) return;
      c.customSubclasses.splice(i, 1);
      _subclassRepick(c, name, "");
      if (window.AppLog) AppLog.action("progress", "свой подкласс удалён: " + name);
      _subclassFormDone(c);
    }
  );
}

// ── Экран «Об умении» ───────────────────────────────────────
function openFeatureInfo(cls, sub, level, name, edOverride) {
  var found = null, src = "";
  // ВИКИ-2: справочник может показывать редакцию, отличную от редакции персонажа
  var _ed = edData(edOverride ? { edition: edOverride } : ((typeof getCurrentChar === "function") ? getCurrentChar() : null));  // E24-7
  var pick = function(table, label) {
    if (found || !table || !table[level]) return;
    table[level].forEach(function(f) {
      if (!found && f.name === name) { found = f; src = label; }
    });
  };
  if (sub) pick(_ed.SUBCLASS_FEATURES[sub], sub);
  pick(_ed.CLASS_FEATURES[cls], cls);
  if (!found) {
    if (typeof showToast === "function") showToast("Нет описания этого умения", "warn");
    return;
  }
  var title = $("fi-title-h");
  if (title) title.textContent = found.name;
  var srcLabel = escapeHtml(src) + " <span class=\"hp-dot\">·</span> " + level + " ур.";
  if (sub && src === sub && typeof subclassSourceShort === "function") {
    var s = subclassSourceShort(sub, (typeof getCurrentChar === "function") ? getCurrentChar() : null);
    if (s) srcLabel += ' <span class="hp-dot">·</span> ' + escapeHtml(s);
  }
  // LVL-4: описание проходит через глоссарий — термины становятся нажимаемыми
  // с поповером, а найденные в тексте объясняются ещё и блоком ниже, чтобы
  // новичку не нужно было догадываться, что слово можно нажать.
  var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
  var ed = edOverride || ((char && char.edition === "2024") ? "2024" : "2014");
  var descEsc = escapeHtml(found.desc || "");
  var descHtml = descEsc;
  if (typeof glossarizeHtml === "function") {
    try { descHtml = glossarizeHtml(descEsc, {}, ed); } catch (e) { descHtml = descEsc; }
  }
  var html = '<p class="ai-mine">' + srcLabel + "</p>" +
    '<p class="ai-lead' + (sub && isCustomSubclass(sub, char) ? " ai-lead--pre" : "") + '">' + descHtml + "</p>" + _fiRuleNotes(found.desc || "", ed);
  var body = $("fi-body");
  if (body) body.innerHTML = html;
  if (typeof _glossBindOnce === "function") _glossBindOnce();
  showScreen("featureinfo");
}

/** Блок «По правилам»: до трёх терминов глоссария, встреченных в описании
 *  умения, с их определениями. Термин ищется по границе слова — «ки» внутри
 *  «броски» сработать не должен. */
function _fiRuleNotes(desc, ed) {
  var list = (typeof window !== "undefined" && Array.isArray(window.GLOSSARY)) ? window.GLOSSARY.slice() : [];
  if (ed === "2024" && typeof window !== "undefined" && Array.isArray(window.GLOSSARY_2024)) {
    list = window.GLOSSARY_2024.concat(list);
  }
  if (!list.length || !desc) return "";
  var text = String(desc).toLowerCase();
  var hits = [], seen = {};
  list.forEach(function(entry) {
    if (hits.length >= 3 || !entry || !entry.terms || seen[entry.term]) return;
    var found = entry.terms.some(function(form) {
      var f = String(form).toLowerCase();
      var at = text.indexOf(f);
      while (at !== -1) {
        var before = at === 0 ? " " : text.charAt(at - 1);
        var after = text.charAt(at + f.length) || " ";
        if (!/[а-яёa-z0-9]/.test(before) && !/[а-яёa-z0-9]/.test(after)) return true;
        at = text.indexOf(f, at + 1);
      }
      return false;
    });
    if (found) { seen[entry.term] = true; hits.push(entry); }
  });
  if (!hits.length) return "";
  return '<div class="ai-block"><div class="ai-block-title">По\u00a0правилам ' + ed + "</div>" +
    hits.map(function(e) {
      return "<p><b>" + escapeHtml(e.term) + "</b> — " + escapeHtml(e.def) + "</p>";
    }).join("") + "</div>";
}

// ── FB-1 · Раскладка классов до фиксации основы (#screen-mclayout) ──
// Игрок создаёт персонажа сразу нужного уровня: «Воин 3 / Плут 2» задаётся
// одним экраном, без пошагового повышения. Хиты, кости, ячейки и владения
// выводятся из char.classes, поэтому экран пишет раскладку и зовёт те же
// пересчёты, что и лист. Требование 13 — предупреждение, не запрет (NPC,
// домашние правила); после фиксации основы остаётся обычное повышение.
var _ml = null; // [{ cls, level, sub }]

function _mlTotal(rows) {
  return rows.reduce(function(s, r) { return s + (r.cls ? r.level : 0); }, 0);
}

/** Чего не хватает классу раскладки по требованиям мультикласса (PHB стр. 163) */
function _mlMissing(char, cls) {
  var probe = { stats: char.stats, edition: char.edition, classes: [], class: "" };
  var chk = checkMulticlassPrereqs(probe, cls);
  return chk.ok ? [] : chk.missing;
}

function openMcLayout() {
  var char = getCurrentChar();
  if (!char) return;
  if (char.basicLocked) { pgAddClass(); return; }
  migrateToMulticlass(char);
  _ml = _pgClassList(char).map(function(e) { return { cls: e.cls, level: e.level || 1, sub: e.sub }; });
  if (!_ml.length) _ml.push({ cls: "", level: 1, sub: "" });
  if (_ml.length === 1) _ml.push({ cls: "", level: 1, sub: "" });
  _mlRender();
  showScreen("mclayout");
}

function mlSetClass(i, v) {
  if (!_ml || !_ml[i]) return;
  _ml[i].cls = v;
  _ml[i].sub = "";
  if (v && _mlTotal(_ml) > 20) _ml[i].level = Math.max(1, _ml[i].level - (_mlTotal(_ml) - 20));
  _mlRender();
}

function mlLevel(i, d) {
  if (!_ml || !_ml[i]) return;
  var nv = _ml[i].level + d;
  if (nv < 1 || nv > 20) return;
  if (d > 0 && _ml[i].cls && _mlTotal(_ml) >= 20) return;
  _ml[i].level = nv;
  _mlRender();
}

function mlSetSub(i, v) {
  if (!_ml || !_ml[i]) return;
  _ml[i].sub = v;
}

function mlAdd() {
  if (!_ml || _ml.length >= rulesClassNames(getCurrentChar()).length) return;
  _ml.push({ cls: "", level: 1, sub: "" });
  _mlRender();
}

function mlRemove(i) {
  if (!_ml || _ml.length <= 1) return;
  _ml.splice(i, 1);
  _mlRender();
}

function _mlRender() {
  var char = getCurrentChar();
  var body = $("ml-body");
  if (!char || !_ml || !body) return;
  var ed = edData(char);
  var total = _mlTotal(_ml);
  var filled = _ml.filter(function(r) { return r.cls; });
  var html = '<p class="ag-lead">Уровни всех классов складываются в\u00a0уровень персонажа — не\u00a0больше 20. ' +
    "Первый класс в\u00a0списке — начальный: он даёт спасброски и\u00a0полные владения, остальные — владения по\u00a0укороченному списку мультикласса.</p>" +
    '<p class="ag-left">Уровень персонажа: ' + total + " из\u00a020</p>";

  _ml.forEach(function(r, i) {
    var taken = _ml.map(function(x, j) { return j === i ? "" : x.cls; });
    var opts = '<option value="">Выберите класс</option>';
    rulesClassNames(getCurrentChar()).forEach(function(c) {
      if (taken.indexOf(c) !== -1 || (c !== r.cls && !classInBooks(c, getCurrentChar()))) return;
      opts += '<option value="' + c + '"' + (r.cls === c ? " selected" : "") + ">" + c + "</option>";
    });
    var canUp = r.level < 20 && (!r.cls || total < 20);
    html += '<div class="ml-row list-row">' +
      '<select class="field ml-cls" onchange="mlSetClass(' + i + ',this.value)">' + opts + "</select>" +
      '<span class="ag-ctl">' +
        '<button type="button" class="stat-btn-sm" onclick="mlLevel(' + i + ',-1)"' + (r.level <= 1 ? " disabled" : "") + ' aria-label="Уменьшить уровень">−</button>' +
        '<span class="ag-val">' + r.level + "</span>" +
        '<button type="button" class="stat-btn-sm" onclick="mlLevel(' + i + ',1)"' + (canUp ? "" : " disabled") + ' aria-label="Увеличить уровень">+</button>' +
      "</span>" +
      (_ml.length > 1 ? '<button type="button" class="hp-act ml-del" onclick="mlRemove(' + i + ')" aria-label="Убрать класс">Убрать</button>' : "<span></span>");
    if (r.cls) {
      var at = ed.SUBCLASS_LEVEL[r.cls] || 0;
      var subs = ed.SUBCLASSES[r.cls] || [];
      if (at && r.level >= at && subs.length) {
        var so = '<option value="">Подкласс — выбрать позже</option>';
        subs.forEach(function(s) {
          // DOP-3: подкласс вне книг скрыт (уже выбранный остаётся), у остальных — метка источника.
          if (!subclassInBooks(s, char) && r.sub !== s) return;
          var src = subclassSourceShort(s, char);
          so += '<option value="' + escapeHtml(s) + '"' + (r.sub === s ? " selected" : "") + ">" + escapeHtml(src ? s + " · " + src : s) + "</option>";
        });
        html += '<select class="field ml-sub" onchange="mlSetSub(' + i + ',this.value)">' + so + "</select>";
      } else if (at) {
        html += '<span class="ag-note ml-sub">Подкласс — с ' + at + " уровня класса</span>";
      }
      var miss = filled.length > 1 ? _mlMissing(char, r.cls) : [];
      if (miss.length) {
        html += '<span class="ag-note ml-sub ml-warn">Требования мультикласса не\u00a0выполнены: ' + escapeHtml(miss.join(", ")) + "</span>";
      }
    }
    html += "</div>";
  });

  if (_ml.length < rulesClassNames(getCurrentChar()).length && total < 20) {
    html += '<div class="ag-foot"><button type="button" class="hp-act" onclick="mlAdd()">+ Ещё класс →</button></div>';
  }
  html += '<p class="ag-note">Хиты считаются по\u00a0среднему: полная кость первого класса на\u00a01 уровне, дальше среднее по\u00a0кости каждого класса плюс модификатор Телосложения. ' +
    "Требования мультикласса (характеристика 13) здесь только подсказка — для\u00a0NPC и\u00a0домашних правил. " +
    "Увеличения характеристик, умения на\u00a0выбор и\u00a0заклинания выбираются после применения — во\u00a0вкладке «Развитие» в\u00a0«Осталось выбрать».</p>";

  var why = !filled.length ? "Выберите хотя бы один класс" : "";
  html += '<div class="ag-foot"><button type="button" class="lu-btn-confirm" onclick="mlApply()"' + (why ? " disabled" : "") + ">Применить</button>" +
    (why ? '<span class="ag-note">' + why + "</span>" : "") + "</div>";
  body.innerHTML = html;
}

// АУД4-3 (C5): отметки АСИ убранных классов и уровней выше нового не остаются
// (навыки убранного класса снимает _classSkillSync при фиксации основы)
function _mlPruneAsi(char, rows) {
  if (!char.asiUsed || typeof char.asiUsed !== "object" || Array.isArray(char.asiUsed)) return;
  var lvlOf = {};
  rows.forEach(function(r) { lvlOf[r.cls] = r.level; });
  Object.keys(char.asiUsed).forEach(function(c) {
    if (!Array.isArray(char.asiUsed[c])) return;
    char.asiUsed[c] = char.asiUsed[c].filter(function(l) { return typeof l !== "number" || (lvlOf[c] && l <= lvlOf[c]); });
    if (!lvlOf[c] && !char.asiUsed[c].length) delete char.asiUsed[c];
  });
}

function mlApply() {
  var char = getCurrentChar();
  if (!char || !_ml || char.basicLocked) return;
  var ed = edData(char);
  var rows = _ml.filter(function(r) { return r.cls; });
  if (!rows.length || _mlTotal(rows) > 20) return;
  var firstChanged = char.class !== rows[0].cls;
  // Правка готового персонажа: раны, потраченные кости и ручной максимум не сбрасываются, пока классы и уровни те же
  var edit = !!char._wizEdit;
  var sig = function(list) { return list.map(function(e) { return (e.cls || e.class) + " " + e.level; }).join("|"); };
  var keepHp = edit && sig(char.classes || []) === sig(rows);
  char.classes = rows.map(function(r) {
    var at = ed.SUBCLASS_LEVEL[r.cls] || 0;
    return { class: r.cls, level: r.level, subclass: (at && r.level >= at) ? (r.sub || "") : "", hitDie: ed.CLASS_HIT_DICE[r.cls] || 8 };
  });
  syncClassFields(char);
  _mlPruneAsi(char, rows);
  // Раскладка задаётся целиком — снимок пошагового отката к ней не относится
  if (!keepHp) delete char._prevLevelSnapshot;
  if (typeof recalcArmorWeaponFromSources === "function") recalcArmorWeaponFromSources(char);
  if (typeof recalcToolsFromSources === "function") recalcToolsFromSources(char);
  if (!edit) { char.combat.hpDiceSpent = 0; delete char.combat.hpDiceSpentBy; }
  rulesApplySpellSlots(char);
  saveToLocal();
  screenBack();
  loadCharacter(currentId);
  if (firstChanged && typeof autoSelectProficiencies === "function") autoSelectProficiencies();
  recalculateHP(!keepHp);
  char = getCurrentChar();
  if (!edit) char.combat.hpCurrent = char.combat.hpMax;
  safeSet("hp-current", char.combat.hpCurrent);
  if (typeof updateHPDisplay === "function") updateHPDisplay();
  if (typeof renderSpellSlots === "function") renderSpellSlots();
  if (typeof updateClassFeatures === "function") updateClassFeatures();
  if (typeof renderClassResources === "function") renderClassResources();
  if (typeof calculateAC === "function") calculateAC();
  if (typeof updateLockButtonState === "function") updateLockButtonState();
  saveToLocal();
  var label = getClassLabel(char) || char.class;
  if (window.AppLog) AppLog.action("character", "раскладка классов: " + label + " (ур. " + char.level + ")");
  showToast("Классы: " + label + " · " + char.level + " ур.", "success");
  _ml = null;
}
