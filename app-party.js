// ============================================================
// app-party.js — Система группы и трекер боя: союзники,
// NPC, монстры, инициатива, раунды
// ============================================================

// ============================================================
// ⚔️ ОТРЯД — Соратники, NPC, Монстры
// ============================================================

var PARTY_DATA = { allies: [], monsters: [], npcs: [] };
var BATTLE_DATA = { active: false, participants: [], currentTurn: 0, round: 1 };

var CONDITION_STATUSES = [
  { value: "healthy", label: "💚 Здоров" },
  { value: "wounded", label: "💛 Ранен" },
  { value: "heavy",   label: "🟠 Тяжело ранен" },
  { value: "dying",   label: "❤️ При\u00a0смерти" },
  { value: "dead",    label: "💀 Мёртв" }
];

var MONSTER_TYPE_ICONS = {
  "Зверь":      "🐺",
  "Нежить":     "💀",
  "Демон":      "😈",
  "Дракон":     "🐉",
  "Гуманоид":   "🗡️",
  "Конструкт":  "🤖",
  "Фея":        "🧚",
  "Исчадие":    "👿",
  "Великан":    "🗿",
  "Аберрация":  "🦑",
  "Элементаль": "⚡",
  "Растение":   "🌿",
  "Монстр":     "👾"
};

function getMonsterTypeIcon(type) { return MONSTER_TYPE_ICONS[type] || "👾"; }

(function initParty() {
  // Global fallback load — per-character data is loaded in loadCharacter()
  try {
    var saved = localStorage.getItem("dnd_party");
    if (saved) {
      var parsed = JSON.parse(saved);
      if (!parsed.allies)   parsed.allies   = [];
      if (!parsed.monsters) parsed.monsters = [];
      if (!parsed.npcs)     parsed.npcs     = [];
      PARTY_DATA = parsed;
    }
  } catch(e) { window.__catchLog && window.__catchLog('party:load', e); }
  try {
    var savedBattle = localStorage.getItem("dnd_battle");
    if (savedBattle) BATTLE_DATA = JSON.parse(savedBattle);
    // CAST-2: сохранения до появления счётчика раундов
    if (BATTLE_DATA.round == null) BATTLE_DATA.round = 1;
  } catch(e) { window.__catchLog && window.__catchLog('party:loadBattle', e); }
})();

function saveParty() {
  if (!currentId) { try { localStorage.setItem("dnd_party", JSON.stringify(PARTY_DATA)); } catch(e) { window.__catchLog && window.__catchLog('party:saveNoChar', e); } return; }
  var char = getCurrentChar();
  if (char) { char.party = PARTY_DATA; saveToLocal(); }
}
function saveBattle() {
  if (!currentId) { try { localStorage.setItem("dnd_battle", JSON.stringify(BATTLE_DATA)); } catch(e) { window.__catchLog && window.__catchLog('party:saveBattleNoChar', e); } return; }
  var char = getCurrentChar();
  if (char) { char.battle = BATTLE_DATA; saveToLocal(); }
}

// ─── helpers ─────────────────────────────────────────────────
function getMonsterIcon(type) { return getMonsterTypeIcon(type); }
function getFactionColor(type) {
  if (type === "self" || type === "ally") return "var(--success)";
  if (type === "npc")     return "var(--accent-ink)";
  return "var(--danger)";
}
function getFactionLabel(type) {
  if (type === "self")    return "я";
  if (type === "ally")    return "союзник";
  if (type === "npc")     return "персонаж";
  return "враг";
}
function getStatusColor(status) {
  var map = { healthy:"#4da843", wounded:"#d4a843", heavy:"#e67e22", dying:"#e74c3c", dead:"#7f8c8d" };
  return map[status] || "#4da843";
}

// ─── PARTY TAB ────────────────────────────────────────────────
function openPartyTab() {
  renderMyChar();
  renderAllies();
  renderNPCs();
  renderMonsters();
}

// ─── MY CHAR ─────────────────────────────────────────────────
function renderMyChar() {
  var container = $("my-char-card");
  if (!container) return;
  var char = getCurrentChar();
  if (!char) {
    container.innerHTML = "<div class='party-empty'>Откройте персонажа из\u00a0списка профилей</div>";
    return;
  }
  var icon  = getClassIcon(char.class);
  var color = getClassColor(char.class);
  var hpCurrent = char.combat ? (char.combat.hpCurrent || 0) : 0;
  var hpMax     = char.combat ? (char.combat.hpMax || 0) : 0;
  var hpPct     = hpMax > 0 ? Math.min(100, Math.round(hpCurrent / hpMax * 100)) : 100;
  // STYLE-8e: цвет идёт в свойство целиком, поэтому берётся токеном — литерал
  // #4da843 на белой карточке светлой темы давал контраст 3.0.
  var hpColor   = hpPct > 60 ? "var(--success)" : hpPct > 30 ? "var(--accent-ink)" : "var(--danger)";
  var conds     = (char.conditions && char.conditions.length) ? "" + dndIcoHtml("alert", 13) + " " + char.conditions.length + " статус" : "";
  container.innerHTML =
    '<div class="pcard pcard-self">' +
      '<div class="pcard-icon" style="color:' + color + '">' + icon + '</div>' +
      '<div class="pcard-body">' +
        '<div class="pcard-name">' + escapeHtml(char.name || "Мой персонаж") + '<span class="pcard-self-badge">я</span></div>' +
        '<div class="pcard-sub">' + escapeHtml(getClassLine(char)) + '</div>' +
        '<div class="pcard-badges">' +
          '<span class="pcard-badge" style="color:' + hpColor + ';border-color:color-mix(in srgb, ' + hpColor + ' 45%, transparent)">' + dndIcoHtml("heart", 13) + ' ' + hpCurrent + '/' + hpMax + '</span>' +
          '<span class="pcard-badge">' + dndIcoHtml("shield", 13) + ' ' + (char.combat ? (char.combat.ac||10) : 10) + '</span>' +
          (conds ? '<span class="pcard-badge pcard-badge-warn">' + conds + '</span>' : '') +
          (char.edition === "2024" ? '<span class="pcard-badge" title="Редакция 2024">2024</span>' : '') +
        '</div>' +
      '</div>' +
    '</div>';
}

// ─── ALLIES ──────────────────────────────────────────────────
function renderAllies() {
  var list    = $("allies-list");
  var countEl = $("allies-count");
  if (!list) return;
  if (countEl) countEl.textContent = PARTY_DATA.allies.length > 0 ? PARTY_DATA.allies.length : "";
  if (PARTY_DATA.allies.length === 0) { list.innerHTML = emptyStateHtml("users", "Нет соратников", "Спутники по\u00a0отряду — их хиты и\u00a0состояние.", null, null, "party-empty"); return; }
  list.innerHTML = PARTY_DATA.allies.map(function(a, i) {
    var icon  = getClassIcon(a.cls);
    var color = getClassColor(a.cls);
    return '<div class="pcard">' +
      '<div class="pcard-icon" style="color:' + color + '">' + icon + '</div>' +
      '<div class="pcard-body">' +
        '<div class="pcard-name">' + escapeHtml(a.name) + '</div>' +
        '<div class="pcard-sub">' + escapeHtml((a.cls || "Класс не\u00a0указан") + (a.lvl ? " · " + a.lvl + " ур." : "")) + '</div>' +
        (a.desc ? '<div class="pcard-desc">' + escapeHtml(a.desc) + '</div>' : '') +
        '<div class="pcard-status-row"><select class="pcard-status-sel" onchange="setAllyStatus(' + i + ',this.value)" onclick="event.stopPropagation()">' +
        CONDITION_STATUSES.map(function(s) { return '<option value="' + s.value + '"' + (s.value === (a.status||"healthy") ? " selected" : "") + '>' + s.label + '</option>'; }).join("") +
        '</select></div>' +
      '</div>' +
      '<div class="pcard-actions">' +
        '<button class="pcard-edit-btn" onclick="openEditAllyModal(' + i + ')" title="Редактировать">' + dndIcoHtml("edit", 14) + '</button>' +
        '<button class="pcard-del-btn"  onclick="deleteAlly(' + i + ')" title="Удалить" aria-label="Удалить">' + dndIcoHtml("trash", 14) + '</button>' +
      '</div>' +
    '</div>';
  }).join("");
}

// ─── PARTY ENTITY MODAL (unified for ally / npc / monster) ───
// STYLE-7c: подписи — пара [иконка, текст]; иконка собирается в момент открытия
// модалки (на верхнем уровне модуля icons.js ещё может быть не загружен).
function _pentLabel(pair) {
  return Array.isArray(pair) ? dndIcoHtml(pair[0], 16) + " " + pair[1] : (pair || "");
}
var _PENT = {
  ally:    { modal:"add-ally-modal",    title:"ally-modal-title",    idx:"ally-edit-index",
             fields: [{id:"ally-name-inp",key:"name"},{id:"ally-class-sel",key:"cls"},{id:"ally-level-inp",key:"lvl"},{id:"ally-desc-inp",key:"desc"}],
             list: function() { return PARTY_DATA.allies; },
             render: function() { renderAllies(); },
             addLabel:["users","Добавить соратника"], editLabel:["edit","Редактировать соратника"],
             delMsg: "Удалить соратника?", delKey:"name" },
  // FEAT-4 расширение: NPC получает location/attitude
  npc:     { modal:"add-npc-modal",     title:"npc-modal-title",     idx:"npc-edit-index",
             fields: [
               {id:"npc-name-inp",     key:"name"},
               {id:"npc-role-inp",     key:"role",     default:"Персонаж"},
               {id:"npc-location-inp", key:"location"},
               {id:"npc-attitude-sel", key:"attitude", default:"нейтральный", init:"нейтральный"},
               {id:"npc-desc-inp",     key:"desc"}
             ],
             list: function() { if (!PARTY_DATA.npcs) PARTY_DATA.npcs = []; return PARTY_DATA.npcs; },
             render: function() { renderNPCs(); },
             addLabel:["user","Добавить персонажа"], editLabel:["edit","Редактировать персонажа"],
             delMsg: "Удалить персонажа?", delKey:"name" },
  // FEAT-4 расширение: монстр получает cr/ac/hp/tactics/edition
  monster: { screen:"monsterform", title:"monster-modal-title", idx:"monster-edit-index",
             fields: [
               {id:"monster-name-inp",    key:"name"},
               {id:"monster-type-sel",    key:"type", default:"Монстр"},
               {id:"monster-cr-inp",      key:"cr"},
               {id:"monster-ac-inp",      key:"ac"},
               {id:"monster-hp-inp",      key:"hp"},
               {id:"monster-edition-sel", key:"edition"},
               {id:"monster-tactics-inp", key:"tactics"},
               {id:"monster-desc-inp",    key:"desc"}
             ],
             list: function() { return PARTY_DATA.monsters; },
             render: function() { renderMonsters(); },
             addLabel:["skull","Добавить монстра"], editLabel:["edit","Редактировать монстра"],
             delMsg: "Удалить монстра?", delKey:"name" }
};
function _pentOpen(type, i) {
  var cfg = _PENT[type]; if (!cfg) return;
  var isEdit = (i !== undefined && i >= 0);
  $(cfg.title).innerHTML = _pentLabel(isEdit ? cfg.editLabel : cfg.addLabel);
  $(cfg.idx).value = isEdit ? i : "-1";
  var item = isEdit ? cfg.list()[i] : null;
  if (type === "ally") {  // ХБП-10б: классы пакетов и уже записанный класс, которого нет в списке
    var sel = $("ally-class-sel"), have = {};
    Array.prototype.forEach.call(sel.options, function(o) { have[o.value] = true; });
    rulesClassNames(currentId ? getCurrentChar() : null).concat(item && item.cls ? [item.cls] : []).forEach(function(c) {
      if (!have[c]) { sel.appendChild(new Option(c, c)); have[c] = true; }
    });
  }
  cfg.fields.forEach(function(f) { $(f.id).value = (item && item[f.key]) || f.init || ""; });
  clearFieldError(cfg.fields[0].id);
  if (type === "monster") _monFormFill(item);
  // STYLE-15: форма своего монстра — экран, а не модалка
  if (cfg.screen) { showScreen(cfg.screen); return; }
  openModal(cfg.modal);
}
function _pentClose(type) {
  var cfg = _PENT[type];
  if (cfg.screen) { if (currentScreenName() === cfg.screen) screenBack(); return; }
  closeModal(cfg.modal);
}
function _pentSave(type) {
  var cfg = _PENT[type];
  var nameField = cfg.fields[0];
  var name = $(nameField.id).value.trim();
  if (!name) { showFieldError(nameField.id, "Введите имя"); return; }
  var list = cfg.list();
  var idx = parseInt($(cfg.idx).value, 10);
  var existing = (idx >= 0 && idx < list.length) ? list[idx] : null;
  var data = { id: existing ? (existing.id || Date.now()) : Date.now(), status: existing ? (existing.status || "healthy") : "healthy" };
  // FEAT-4: сохранить расширенные «скрытые» поля при редактировании (icon/srdSlug/xp/...) — _PENT.fields их не охватывает
  if (existing) {
    ['xp','size','hpMax','hpDice','speed','srdSlug','icon'].forEach(function(k) {
      if (existing[k] !== undefined) data[k] = existing[k];
    });
  }
  cfg.fields.forEach(function(f) {
    var v = ($(f.id).value || "").trim();
    if (!v && f.default) v = f.default;
    if (v) data[f.key] = v;
  });
  if (!data.name) data.name = name;
  if (data.lvl) data.lvl = String(Math.min(20, Math.max(1, parseInt(data.lvl, 10) || 1)));
  if (type === "monster") _monFormApply(data);
  if (idx >= 0) list[idx] = data; else list.push(data);
  if (window.AppLog) AppLog.action("party", ({ ally: "союзник", npc: "NPC", monster: "монстр" }[type] || type) + (idx >= 0 ? " изменён: " : " добавлен: ") + data.name);
  saveParty(); cfg.render(); _pentClose(type);
}
function _pentDelete(type, i) {
  var cfg = _PENT[type];
  var name = cfg.list()[i] ? cfg.list()[i][cfg.delKey] : "запись";
  showConfirmModal(cfg.delMsg, "«"+name+"» будет удалён.", function() {
    cfg.list().splice(i,1);
    if (window.AppLog) AppLog.action("party", "удалён " + type + ": " + name);
    saveParty(); cfg.render();
  });
}
function _pentStatus(type, i, val) {
  _PENT[type].list()[i].status = val;
  if (window.AppLog) AppLog.action("party", "статус " + (_PENT[type].list()[i].name || type) + " → " + val);
  saveParty();
}
function _pentExport(type) {
  if (window.AppLog) AppLog.action("party", "экспорт " + type + " (" + _PENT[type].list().length + ")");
  var a = document.createElement("a");
  a.href = "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(_PENT[type].list(), null, 2));
  a.download = type + "_" + localDateStamp() + ".json"; a.click();
}
// BUGFIX-3: валидация party-импорта (имя обязательно, размер файла лимитирован)
function _isValidPentry(e) {
  return e && typeof e === 'object' && typeof e.name === 'string' && e.name.length > 0;
}
// АУД4-4 (H4): иконка из файла попадает в innerHTML — допускается только короткий
// текст без разметки (эмодзи); иначе — значение по умолчанию.
function _pentSafeIcon(icon, def) {
  if (typeof icon !== "string" || !icon || /[<>&"']/.test(icon) || Array.from(icon).length > 4) return def;
  return icon;
}
// АУД4-4 (H4, H5): запись из файла — уникальный id, безопасная иконка, статы числами
function _pentNormalize(e, used) {
  var id = e.id;
  if ((typeof id !== "number" && typeof id !== "string") || id === "" || used[String(id)]) {
    do { id = Date.now() + Math.floor(Math.random() * 100000); } while (used[String(id)]);
  }
  e.id = id;
  used[String(id)] = true;
  if (e.icon !== undefined) {
    var ic = _pentSafeIcon(e.icon, null);
    if (ic) e.icon = ic; else delete e.icon;
  }
  if (e.stats !== undefined) {
    if (e.stats && typeof e.stats === "object") {
      var st = {};
      ["str", "dex", "con", "int", "wis", "cha"].forEach(function(k) {
        var v = parseInt(e.stats[k], 10);
        if (!isNaN(v)) st[k] = v;
      });
      e.stats = st;
    } else delete e.stats;
  }
  return e;
}
function _pentImport(type, input) {
  var file = input.files[0]; if (!file) return;
  var MAX = (typeof IMPORT_MAX_BYTES !== 'undefined') ? IMPORT_MAX_BYTES : 10 * 1024 * 1024;
  if (file.size > MAX) {
    showToast("Файл слишком большой (макс. " + Math.round(MAX/1024/1024) + " МБ)", "error");
    input.value = "";
    return;
  }
  var reader = new FileReader();
  reader.onload = function(e) {
    var d;
    try { d = JSON.parse(e.target.result); }
    catch(err) { showToast("Файл повреждён или\u00a0это не\u00a0JSON", "error"); input.value = ""; return; }
    if (!Array.isArray(d)) { showToast("Неверный формат: ожидался массив", "error"); input.value = ""; return; }
    var valid = d.filter(_isValidPentry);
    var skipped = d.length - valid.length;
    if (valid.length === 0) { showToast("В\u00a0файле нет валидных записей", "error"); input.value = ""; return; }
    var key = type === "ally" ? "allies" : type+"s";
    var cur = PARTY_DATA[key] || [];
    // AUD-2 (S8): не заменять список молча — спросить «добавить/заменить», перед заменой снимок
    var apply = function(replace) {
      if (replace && cur.length && typeof createBackupSnapshot === "function") createBackupSnapshot("party-import").catch(function(){});
      var used = {};
      if (!replace) cur.forEach(function(x) { if (x && x.id != null) used[String(x.id)] = true; });
      valid.forEach(function(x) { _pentNormalize(x, used); });
      PARTY_DATA[key] = replace ? valid : cur.concat(valid);
      if (window.AppLog) AppLog.action("party", "импорт " + type + (replace ? " (замена)" : " (добавление)") + ": " + valid.length + (skipped > 0 ? " (пропущено " + skipped + ")" : ""));
      saveParty();
      _PENT[type].render();
      showToast("Загружено: " + valid.length + (skipped > 0 ? " (пропущено " + skipped + ")" : ""), "success");
    };
    if (!cur.length) { apply(false); return; }
    showConfirmModal("Импорт: " + valid.length + " из\u00a0файла",
      "В\u00a0списке уже " + cur.length + ". Добавить записи из\u00a0файла к\u00a0ним или\u00a0заменить список целиком?",
      function() { apply(false); }, "Добавить",
      { danger: false, icon: "import", altLabel: "Заменить", onAlt: function() { apply(true); } });
  };
  reader.onerror = function() { showToast("Файл не\u00a0прочитан — выберите его ещё раз", "error"); input.value = ""; };
  reader.readAsText(file); input.value = "";
}
// Обёртки — сохраняем старые имена чтобы не менять index.html
function openAddAllyModal()        { _pentOpen("ally"); }
function openEditAllyModal(i)      { _pentOpen("ally", i); }
function closeAddAllyModal()       { _pentClose("ally"); }
function saveAlly()                { _pentSave("ally"); }
function deleteAlly(i)             { _pentDelete("ally", i); }
function setAllyStatus(i, val)     { _pentStatus("ally", i, val); }
// Партия у каждого персонажа своя: перенести соратников и персонажей мастера от другого героя
function partyFillFrom(menu) {
  var box = menu.querySelector(".party-from");
  box.innerHTML = "";
  if (!menu.open) return;
  characters.forEach(function(c) {
    var p = c.party, n = p ? (p.allies || []).length + (p.npcs || []).length : 0;
    if (c.id === currentId || !n) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "list-row";
    b.textContent = "Взять у\u00a0«" + (c.name || "Без\u00a0имени") + "» (" + n + ")";
    b.onclick = function() { menu.open = false; partyTakeFrom(c.id); };
    box.appendChild(b);
  });
}
function partyTakeFrom(id) {
  var src = characters.find(function(c) { return c.id === id; }), me = getCurrentChar();
  if (!src || !src.party || !me) return;
  var added = 0;
  ["allies", "npcs"].forEach(function(key) {
    var cur = PARTY_DATA[key] || [], used = {}, names = {};
    names[me.name] = true;
    cur.forEach(function(x) { used[String(x.id)] = true; names[x.name] = true; });
    (src.party[key] || []).forEach(function(x) {
      if (!_isValidPentry(x) || names[x.name]) return;
      cur.push(_pentNormalize(JSON.parse(JSON.stringify(x)), used));
      added++;
    });
    PARTY_DATA[key] = cur;
  });
  if (window.AppLog) AppLog.action("party", "перенос из\u00a0другого персонажа: " + added);
  saveParty();
  renderAllies();
  renderNPCs();
  showToast(added ? "Перенесено: " + added : "Все уже есть в\u00a0партии", added ? "success" : "info");
}
function exportAllies()            { _pentExport("ally"); }
function importAllies(input)       { _pentImport("ally", input); }

function openAddNPCModal()         { _pentOpen("npc"); }
function openEditNPCModal(i)       { _pentOpen("npc", i); }
function closeAddNPCModal()        { _pentClose("npc"); }
function saveNPC()                 { _pentSave("npc"); }
function deleteNPC(i)              { _pentDelete("npc", i); }
function setNPCStatus(i, val)      { _pentStatus("npc", i, val); }
function exportNPCs()              { _pentExport("npc"); }
function importNPCs(input)         { _pentImport("npc", input); }

function openAddMonsterModal()     { _pentOpen("monster"); }
function openEditMonsterModal(i)   { _pentOpen("monster", i); }
function closeAddMonsterModal()    { _pentClose("monster"); }
function saveMonster()             { _pentSave("monster"); }
function deleteMonster(i)          { _pentDelete("monster", i); }
function setMonsterStatus(i, val)  { _pentStatus("monster", i, val); }
function exportMonsters()          { _pentExport("monster"); }
function importMonsters(input)     { _pentImport("monster", input); }

// ─── DM-2: стат-блок своего монстра и каталог «Мои монстры» ───
// Стат-блок живёт в записи монстра (stats / saveProf / attacks), каталог —
// в персонаже (char.customMonsters), поэтому уезжает с экспортом и бэкапом.
var MON_ABILS = [["str","СИЛ"],["dex","ЛОВ"],["con","ТЕЛ"],["int","ИНТ"],["wis","МУД"],["cha","ХАР"]];
var _monSaveProf = {};
function _monSigned(n) { return (n >= 0 ? "+" : "−") + Math.abs(n); }
function _monFormFill(item) {
  var st = (item && item.stats) || {};
  $("monster-stats").innerHTML = MON_ABILS.map(function(a) {
    return '<label class="mon-sb-stat"><span>' + a[1] + '</span>' +
      '<input type="number" id="monster-st-' + a[0] + '" inputmode="numeric" min="1" max="30" placeholder="10" value="' + (st[a[0]] || "") + '" oninput="monsterFormRefresh()">' +
      '<em id="monster-st-' + a[0] + '-mod"></em></label>';
  }).join("");
  _monSaveProf = {};
  ((item && item.saveProf) || []).forEach(function(k) { _monSaveProf[k] = true; });
  $("monster-attacks").innerHTML = "";
  ((item && item.attacks) || []).forEach(monsterAddAttackRow);
  var hasSb = !!(item && (item.stats || (item.attacks && item.attacks.length)));
  $("monster-sb").open = hasSb;
  $("monster-to-catalog").checked = !!(item && _monCatalogIndex(item.name) >= 0);
  monsterFormRefresh();
}
function _monFormStat(k) { var v = parseInt(($("monster-st-" + k) || {}).value, 10); return v > 0 ? v : 0; }
function monsterFormRefresh() {
  var cr = ($("monster-cr-inp").value || "").trim();
  var pb = rulesCrToProf(cr);
  var note = $("monster-cr-note");
  if (note) note.textContent = cr ? (pb ? "Бонус мастерства +" + pb + " · " + rulesCrToXp(cr) + " XP" : "ПО не\u00a0из таблицы — опыт не\u00a0посчитать") : "";
  MON_ABILS.forEach(function(a) {
    var m = $("monster-st-" + a[0] + "-mod");
    if (m) m.textContent = _monSigned(getMod(_monFormStat(a[0]) || 10));
  });
  $("monster-saves").innerHTML = MON_ABILS.map(function(a) {
    var on = !!_monSaveProf[a[0]];
    var b = getMod(_monFormStat(a[0]) || 10) + (on ? (pb || 2) : 0);
    return '<button type="button" class="mon-sb-save' + (on ? " is-on" : "") + '" aria-pressed="' + on + '" onclick="toggleMonsterSave(\'' + a[0] + '\')">' +
      a[1].charAt(0) + a[1].slice(1).toLowerCase() + ' ' + _monSigned(b) + '</button>';
  }).join("");
}
function toggleMonsterSave(k) { _monSaveProf[k] = !_monSaveProf[k]; monsterFormRefresh(); }
function monsterAddAttackRow(a) {
  a = a || {};
  var row = document.createElement("div");
  row.className = "mon-sb-attack";
  row.innerHTML =
    '<input type="text" class="mon-at-name" placeholder="Название" value="' + escapeHtml(a.name || "") + '">' +
    '<input type="number" class="mon-at-hit" placeholder="+4" value="' + (a.hit != null && a.hit !== "" ? a.hit : "") + '" aria-label="Бонус атаки">' +
    '<input type="text" class="mon-at-dmg" placeholder="1к6+2" value="' + escapeHtml(a.dmg || "") + '" aria-label="Урон">' +
    '<input type="text" class="mon-at-type" placeholder="рубящий" value="' + escapeHtml(a.dmgType || "") + '" aria-label="Вид урона">' +
    '<button type="button" class="mon-at-del" onclick="this.parentNode.remove()" title="Убрать атаку" aria-label="Убрать атаку">✕</button>';
  $("monster-attacks").appendChild(row);
}
function _monFormRead() {
  var stats = {}, any = false;
  MON_ABILS.forEach(function(a) { var v = _monFormStat(a[0]); if (v) { stats[a[0]] = Math.min(30, v); any = true; } });
  var attacks = [];
  Array.prototype.forEach.call(document.querySelectorAll("#monster-attacks .mon-sb-attack"), function(r) {
    var name = r.querySelector(".mon-at-name").value.trim();
    var dmg = r.querySelector(".mon-at-dmg").value.trim();
    if (!name && !dmg) return;
    var hit = parseInt(r.querySelector(".mon-at-hit").value, 10);
    attacks.push({ name: name || "Атака", hit: isNaN(hit) ? 0 : hit, dmg: dmg, dmgType: r.querySelector(".mon-at-type").value.trim() });
  });
  var saveProf = MON_ABILS.map(function(a) { return a[0]; }).filter(function(k) { return _monSaveProf[k]; });
  return { stats: any ? stats : null, saveProf: saveProf, attacks: attacks };
}
function _monFormApply(data) {
  var sb = _monFormRead();
  if (sb.stats) data.stats = sb.stats;
  if (sb.saveProf.length) data.saveProf = sb.saveProf;
  if (sb.attacks.length) data.attacks = sb.attacks;
  var xp = rulesCrToXp(data.cr);
  if (xp) data.xp = xp; else delete data.xp;
  if (data.hp) data.hpMax = data.hp;
  if ($("monster-to-catalog").checked) _monCatalogPut(data);
}
// Бонус спасброска: мод + БМ по CR, если спасбросок отмечен.
function monsterSaveBonus(m, k) {
  var mod = getMod((m.stats && m.stats[k]) || 10);
  return mod + ((m.saveProf || []).indexOf(k) >= 0 ? (m.profBonus || rulesCrToProf(m.cr) || 2) : 0);
}
// Стат-блок для окна «!» в трекере: проверки, спасброски, атаки — нажатием в бросок.
function monsterStatBlockHtml(m) {
  if (!m || !(m.stats || (m.attacks && m.attacks.length))) return "";
  var h = "";
  if (m.stats) {
    h += '<div class="mon-sbv-title">Проверки</div><div class="mon-sbv-row">' + MON_ABILS.map(function(a) {
      var mod = getMod(m.stats[a[0]] || 10);
      return '<button type="button" class="mon-sbv-btn" onclick="monsterRoll(\'' + a[1] + '\',' + mod + ')">' + a[1] + ' ' + (m.stats[a[0]] || 10) + ' <b>' + _monSigned(mod) + '</b></button>';
    }).join("") + '</div>';
    h += '<div class="mon-sbv-title">Спасброски</div><div class="mon-sbv-row">' + MON_ABILS.map(function(a) {
      var b = monsterSaveBonus(m, a[0]);
      var prof = (m.saveProf || []).indexOf(a[0]) >= 0;
      return '<button type="button" class="mon-sbv-btn' + (prof ? " is-prof" : "") + '" onclick="monsterRoll(\'спасбросок ' + a[1] + '\',' + b + ')">' + a[1] + ' <b>' + _monSigned(b) + '</b></button>';
    }).join("") + '</div>';
  }
  if (m.attacks && m.attacks.length) {
    h += '<div class="mon-sbv-title">Атаки</div>' + m.attacks.map(function(a, ai) {
      return '<div class="mon-sbv-attack">' +
        '<span class="mon-sbv-at-name">' + escapeHtml(a.name) + '</span>' +
        '<button type="button" class="mon-sbv-act" onclick="monsterAttackRoll(' + ai + ',\'hit\')">' + _monSigned(a.hit || 0) + ' попасть</button>' +
        (a.dmg ? '<button type="button" class="mon-sbv-act" onclick="monsterAttackRoll(' + ai + ',\'dmg\')">' + escapeHtml(a.dmg) + (a.dmgType ? ' ' + escapeHtml(a.dmgType) : '') + '</button>' : '') +
      '</div>';
    }).join("");
  }
  return h;
}
var _monSbCurrent = null;
function monsterRoll(what, mod) {
  var name = _monSbCurrent ? _monSbCurrent.name : "Монстр";
  if (typeof quickRoll === "function") quickRoll({ label: name + ": " + what, sides: 20, mod: mod });
}
function monsterAttackRoll(ai, kind) {
  var m = _monSbCurrent; var a = m && m.attacks && m.attacks[ai];
  if (!a) return;
  var label = (m.name || "Монстр") + ": " + a.name;
  if (kind === "hit") { if (typeof quickRoll === "function") quickRoll({ label: label, sides: 20, mod: a.hit || 0 }); return; }
  if (typeof rollFormula !== "function") return;
  var r = rollFormula(a.dmg, { label: label + " — урон", openArena: true });
  if (r && r.ok === false) showToast("Формула урона: " + r.error, "warn");
}

// Каталог «Мои монстры» (char.customMonsters) — шаблоны без боевого состояния.
function _monCatalog() {
  var char = currentId ? getCurrentChar() : null;
  if (!char) return null;
  if (!Array.isArray(char.customMonsters)) char.customMonsters = [];
  return char.customMonsters;
}
function _monCatalogIndex(name) {
  var cat = _monCatalog();
  if (!cat || !name) return -1;
  for (var i = 0; i < cat.length; i++) if (cat[i] && cat[i].name === name) return i;
  return -1;
}
function _monCatalogPut(data) {
  var cat = _monCatalog(); if (!cat) return;
  var tpl = {};
  ["name","type","cr","xp","ac","hp","hpMax","hpDice","speed","size","edition","tactics","desc","stats","saveProf","attacks","srdSlug"].forEach(function(k) {
    if (data[k] !== undefined && data[k] !== "") tpl[k] = JSON.parse(JSON.stringify(data[k]));
  });
  var i = _monCatalogIndex(data.name);
  if (i >= 0) cat[i] = tpl; else cat.push(tpl);
  if (window.AppLog) AppLog.action("party", "«Мои монстры»: " + (i >= 0 ? "обновлён " : "добавлен ") + data.name);
}
function deleteCatalogMonster(i, event) {
  if (event && event.stopPropagation) event.stopPropagation();
  var cat = _monCatalog(); if (!cat || !cat[i]) return;
  var name = cat[i].name;
  showConfirmModal("Убрать из\u00a0«Мои монстры»?", "«" + name + "» пропадёт из\u00a0каталога. Монстры отряда и\u00a0боя не\u00a0изменятся.", function() {
    cat.splice(i, 1);
    if (window.AppLog) AppLog.action("party", "«Мои монстры»: удалён " + name);
    saveToLocal();
    renderSrdMonsterPicker();
  });
}
// Добавить из каталога: в идущий бой (пикер «в бой») или в отряд.
function addMonsterFromCatalog(i, event) {
  if (event && event.stopPropagation) event.stopPropagation();
  var cat = _monCatalog(); var t = cat && cat[i];
  if (!t) return;
  var copy = JSON.parse(JSON.stringify(t));
  if (_srdPickerBattleMode && BATTLE_DATA.active) { _addCatalogMonsterToBattle(copy); return; }
  copy.id = Date.now() + Math.floor(Math.random() * 1000);
  while (PARTY_DATA.monsters.some(function(x) { return x.id === copy.id; })) copy.id = Date.now() + Math.floor(Math.random() * 10000);
  copy.status = "healthy";
  if (copy.hp && !copy.hpMax) copy.hpMax = copy.hp;
  PARTY_DATA.monsters.push(copy);
  if (window.AppLog) AppLog.action("party", "из\u00a0«Мои монстры» добавлен: " + copy.name);
  saveParty();
  renderMonsters();
  showToast("В\u00a0монстрах: " + copy.name, "success");
}


// ─── NPCs ────────────────────────────────────────────────────
// Цвет бейджа отношения для NPC
function _npcAttColor(att) {
  if (att === "дружелюбный") return "var(--success)";
  if (att === "враждебный")  return "var(--danger)";
  if (att === "неизв.")      return "var(--text-dim)";
  return "var(--accent-lo)"; // нейтральный по умолчанию (--slot-gold на белом даёт 3.55)
}
function renderNPCs() {
  var list    = $("npcs-list");
  var countEl = $("npcs-count");
  if (!list) return;
  if (countEl) countEl.textContent = (PARTY_DATA.npcs && PARTY_DATA.npcs.length > 0) ? PARTY_DATA.npcs.length : "";
  if (!PARTY_DATA.npcs || PARTY_DATA.npcs.length === 0) { list.innerHTML = emptyStateHtml("chat", "Нет персонажей", "Встреченные НПС — имя, роль, отношение.", null, null, "party-empty"); return; }
  list.innerHTML = PARTY_DATA.npcs.map(function(n, i) {
    // FEAT-4: бэйджи локации и отношения
    var subBadges = "";
    var att = n.attitude || "";
    if (n.location || att) {
      var attC = _npcAttColor(att);
      var parts = [];
      if (n.location) parts.push('<span class="pcard-npc-badge">' + dndIcoHtml("mapPin", 13) + ' ' + escapeHtml(n.location) + '</span>');
      if (att) parts.push('<span class="pcard-npc-badge" style="color:' + attC + ';border-color:color-mix(in srgb, ' + attC + ' 45%, transparent)">' + escapeHtml(att) + '</span>');
      subBadges = '<div class="pcard-npc-badges">' + parts.join("") + '</div>';
    }
    var icon = _pentSafeIcon(n.icon, "🧑");
    return '<div class="pcard pcard-npc">' +
      '<div class="pcard-icon pcard-icon-npc">' + icon + '</div>' +
      '<div class="pcard-body">' +
        '<div class="pcard-name">' + escapeHtml(n.name) + '</div>' +
        '<div class="pcard-sub">' + escapeHtml(n.role || "Персонаж") + '</div>' +
        subBadges +
        (n.desc ? '<div class="pcard-desc">' + escapeHtml(n.desc) + '</div>' : '') +
        '<div class="pcard-status-row"><select class="pcard-status-sel" onchange="setNPCStatus(' + i + ',this.value)" onclick="event.stopPropagation()">' +
        CONDITION_STATUSES.map(function(s) { return '<option value="' + s.value + '"' + (s.value === (n.status||"healthy") ? " selected" : "") + '>' + s.label + '</option>'; }).join("") +
        '</select></div>' +
      '</div>' +
      '<div class="pcard-actions">' +
        '<button class="pcard-edit-btn" onclick="openEditNPCModal(' + i + ')" title="Редактировать">' + dndIcoHtml("edit", 14) + '</button>' +
        '<button class="pcard-del-btn"  onclick="deleteNPC(' + i + ')" title="Удалить" aria-label="Удалить">' + dndIcoHtml("trash", 14) + '</button>' +
      '</div>' +
    '</div>';
  }).join("");
}




// ─── MONSTERS ─────────────────────────────────────────────────
function renderMonsters() {
  var list    = $("monsters-list");
  var countEl = $("monsters-count");
  if (!list) return;
  if (countEl) countEl.textContent = PARTY_DATA.monsters.length > 0 ? PARTY_DATA.monsters.length : "";
  if (PARTY_DATA.monsters.length === 0) { list.innerHTML = emptyStateHtml("skull", "Нет монстров", "Свой противник или\u00a0готовый из\u00a0бестиария.", null, null, "party-empty"); return; }
  list.innerHTML = PARTY_DATA.monsters.map(function(m, i) {
    var typeIcon = getMonsterTypeIcon(m.type);
    // FEAT-4: бэйджи SRD-карточки (ПО / КД / ХП / редакция), показываем только заполненные
    var srdBadges = "";
    var parts = [];
    if (m.cr)      parts.push('<span class="pcard-srd-badge">ПО ' + escapeHtml(String(m.cr)) + '</span>');
    if (m.ac)      parts.push('<span class="pcard-srd-badge">' + dndIcoHtml("shield", 13) + ' ' + escapeHtml(String(m.ac)) + '</span>');
    if (m.hp)      parts.push('<span class="pcard-srd-badge">' + dndIcoHtml("heart", 13) + ' ' + escapeHtml(String(m.hp)) + '</span>');
    if (m.attacks && m.attacks.length) parts.push('<span class="pcard-srd-badge">' + dndIcoHtml("sword", 13) + ' ' + m.attacks.length + '</span>');
    if (m.edition) parts.push('<span class="pcard-srd-badge pcard-srd-badge-ed">' + escapeHtml(String(m.edition)) + '</span>');
    if (parts.length) srdBadges = '<div class="pcard-srd-badges">' + parts.join("") + '</div>';
    // FEAT-4: тактика отдельным блоком (если есть)
    var tacticsBlock = "";
    if (m.tactics) tacticsBlock = '<div class="pcard-tactics">' + dndIcoHtml("sword", 14) + ' ' + escapeHtml(m.tactics).replace(/\n/g, "<br>") + '</div>';
    // FEAT-4: multi-line desc (SRD-карточка) — рендерим с pre-line + max-height
    var descBlock = "";
    if (m.desc) {
      var safe = escapeHtml(m.desc).replace(/\n/g, "<br>");
      var isSrd = !!m.srdSlug;
      descBlock = '<div class="pcard-desc' + (isSrd ? ' pcard-desc-srd' : '') + '">' + safe + '</div>';
    }
    return '<div class="pcard pcard-monster">' +
      '<div class="pcard-icon pcard-icon-monster">' + typeIcon + '</div>' +
      '<div class="pcard-body">' +
        '<div class="pcard-name">' + escapeHtml(m.name) + '</div>' +
        '<div class="pcard-sub"><span class="pcard-type-badge">' + typeIcon + " " + escapeHtml(m.type || "Монстр") + '</span></div>' +
        srdBadges +
        tacticsBlock +
        descBlock +
        '<div class="pcard-status-row"><select class="pcard-status-sel" onchange="setMonsterStatus(' + i + ',this.value)" onclick="event.stopPropagation()">' +
        CONDITION_STATUSES.map(function(s) { return '<option value="' + s.value + '"' + (s.value === (m.status||"healthy") ? " selected" : "") + '>' + s.label + '</option>'; }).join("") +
        '</select></div>' +
      '</div>' +
      '<div class="pcard-actions">' +
        '<button class="pcard-edit-btn" onclick="openEditMonsterModal(' + i + ')" title="Редактировать">' + dndIcoHtml("edit", 14) + '</button>' +
        '<button class="pcard-del-btn"  onclick="deleteMonster(' + i + ')" title="Удалить" aria-label="Удалить">' + dndIcoHtml("trash", 14) + '</button>' +
      '</div>' +
    '</div>';
  }).join("");
}

// ─── FEAT-4: SRD MONSTER PICKER ──────────────────────────────
var _srdPickerState = { q: "", cr: "", edition: "" };

// PERF-3: monsters-srd.js/npc-srd.js грузятся лениво (ensureBestiary в index.html) —
// гарантируем данные ДО открытия пикера; при ошибке загрузки guard ядра покажет toast.
// UX-6: _srdPickerBattleMode — открыт ли пикер «в бой» (добавляет участника в
// BATTLE_DATA) или «в отряд» (добавляет в PARTY_DATA.monsters, старое поведение).
var _srdPickerBattleMode = false;
function _openSrdMonsterPickerLazy() {
  if (!window.MONSTERS_SRD && typeof window.ensureBestiary === "function") {
    return window.ensureBestiary().catch(function (e) {
      if (window.__catchLog) window.__catchLog("bestiary:lazy-load", e);
      if (typeof showToast === "function") showToast("Бестиарий не\u00a0загрузился — проверьте сеть", "warn");
    }).then(function () { return _openSrdMonsterPickerCore(); });
  }
  return _openSrdMonsterPickerCore();
}
// Пикер «в отряд» (кнопка на вкладке Отряд).
function openSrdMonsterPicker() { _srdPickerBattleMode = false; return _openSrdMonsterPickerLazy(); }
// UX-6: пикер «в бой» (кнопка на трекере) — добавляет монстра прямо в стычку.
function openSrdMonsterPickerForBattle() {
  if (!BATTLE_DATA.active) { showToast("Сначала начните бой", "warn"); return; }
  _srdPickerBattleMode = true;
  return _openSrdMonsterPickerLazy();
}
function _openSrdMonsterPickerCore() {
  if (!window.MONSTERS_SRD || !window.MONSTERS_SRD.length) {
    showToast("Бестиарий не\u00a0загружен", "error");
    return;
  }
  _srdPickerState.q = "";
  _srdPickerState.cr = "";
  _srdPickerState.edition = "";
  var inp = $("srd-monster-search"); if (inp) inp.value = "";
  var sel = $("srd-monster-cr");
  if (sel) {
    if (sel.options.length <= 1) {
      var crs = window.srdAllCRs();
      crs.forEach(function(cr) {
        var opt = document.createElement("option");
        opt.value = cr; opt.textContent = "ПО " + cr;
        sel.appendChild(opt);
      });
    }
    sel.value = "";
  }
  // Фильтр редакции (один раз на сессию).
  var edSel = $("srd-monster-edition");
  if (edSel && edSel.options.length <= 2) {
    ["PHB'14", "PHB'24"].forEach(function(ed) {
      var opt = document.createElement("option");
      opt.value = ed; opt.textContent = ed;
      edSel.appendChild(opt);
    });
    edSel.value = "";
  }
  // ED-2: при разделении редакций у персонажа 2014 — сразу PHB'14
  // (в разделе PHB'24 пока одна запись, поэтому у 2024 фильтр остаётся «Все редакции»).
  var _edChar = typeof getCurrentChar === "function" ? getCurrentChar() : null;
  if (typeof isEditionSplit === "function" && isEditionSplit() && !(_edChar && _edChar.edition === "2024")) {
    _srdPickerState.edition = "PHB'14";
  }
  if (edSel) edSel.value = _srdPickerState.edition;
  renderSrdMonsterPicker();
  showScreen("monsters");
}

function closeSrdMonsterPicker() {
  _srdPickerBattleMode = false;
  if (currentScreenName() === "monsters") screenBack();
}

function setSrdMonsterSearch(val)  { _srdPickerState.q = (val || "").toLowerCase().trim(); renderSrdMonsterPicker(); }
function setSrdMonsterCr(val)      { _srdPickerState.cr = val || ""; renderSrdMonsterPicker(); }
function setSrdMonsterEdition(val) { _srdPickerState.edition = val || ""; renderSrdMonsterPicker(); }

function renderSrdMonsterPicker() {
  var box = $("srd-monster-results"); if (!box) return;
  if (!window.MONSTERS_SRD) return; // PERF-3: данные ещё не загружены
  var q = _srdPickerState.q, cr = _srdPickerState.cr, ed = _srdPickerState.edition;
  // DM-2: «Мои монстры» — сверху списка (или одни при фильтре «Мои монстры»)
  var mine = (_monCatalog() || []).map(function(m, ci) { return { m: m, ci: ci }; }).filter(function(x) {
    if (cr && String(x.m.cr || "") !== cr) return false;
    if (ed && ed !== "mine" && (x.m.edition || "") !== ed) return false;
    return !q || (x.m.name + " " + (x.m.type || "")).toLowerCase().indexOf(q) !== -1;
  });
  var mineHtml = mine.map(function(x) {
    var m = x.m;
    return '<div class="srd-mon-row list-row srd-mon-row-mine" onclick="addMonsterFromCatalog(' + x.ci + ', event)">' +
      '<div class="srd-mon-body">' +
        '<div class="srd-mon-name">' + escapeHtml(m.name) + ' <span class="srd-mon-en">моё</span></div>' +
        '<div class="srd-mon-meta">' +
          (m.cr ? '<span class="srd-mon-badge">ПО ' + escapeHtml(String(m.cr)) + '</span>' : '') +
          (m.ac ? '<span class="srd-mon-badge">' + dndIcoHtml("shield", 13) + ' ' + escapeHtml(String(m.ac)) + '</span>' : '') +
          (m.hp ? '<span class="srd-mon-badge">' + dndIcoHtml("heart", 13) + ' ' + escapeHtml(String(m.hp)) + '</span>' : '') +
          (m.type ? '<span class="srd-mon-badge">' + escapeHtml(m.type) + '</span>' : '') +
          (m.attacks && m.attacks.length ? '<span class="srd-mon-badge">атак: ' + m.attacks.length + '</span>' : '') +
        '</div>' +
      '</div>' +
      '<button class="srd-mon-add" onclick="addMonsterFromCatalog(' + x.ci + ', event)" title="Добавить">+ Добавить</button>' +
      '<button class="srd-mon-del" onclick="deleteCatalogMonster(' + x.ci + ', event)" title="Убрать из\u00a0«Мои монстры»" aria-label="Убрать из\u00a0«Мои монстры»">' + dndIcoHtml("trash", 14) + '</button>' +
    '</div>';
  }).join("");
  if (ed === "mine") {
    var cEl = $("srd-monster-count");
    if (cEl) cEl.textContent = "Найдено: " + mine.length;
    box.innerHTML = mine.length ? mineHtml : emptyStateHtml("skull", "«Мои монстры» пусто", "В\u00a0форме своего монстра отметьте «Сохранить в\u00a0«Мои монстры»».", null, null, "party-empty");
    return;
  }
  var list = window.MONSTERS_SRD.filter(function(m) {
    if (cr && m.cr !== cr) return false;
    if (ed && (m.edition || "") !== ed) return false;
    if (q) {
      var hay = (m.name + " " + (m.nameEn||"") + " " + (m.type||"")).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
  list.sort(function(a, b) {
    var d = window.srdCrNum(a.cr) - window.srdCrNum(b.cr);
    return d !== 0 ? d : a.name.localeCompare(b.name, "ru");
  });
  var countEl = $("srd-monster-count");
  if (countEl) countEl.textContent = "Найдено: " + (list.length + mine.length);
  if (list.length === 0 && !mine.length) {
    box.innerHTML = '<div class="party-empty">Нет монстров под\u00a0фильтр</div>';
    return;
  }
  box.innerHTML = mineHtml + list.map(function(m) {
    return '<div class="srd-mon-row list-row" onclick="addMonsterFromSRD(\'' + m.slug + '\', event)">' +
      '<div class="srd-mon-body">' +
        '<div class="srd-mon-name">' + escapeHtml(m.name) + ' <span class="srd-mon-en">' + escapeHtml(m.nameEn || "") + '</span></div>' +
        '<div class="srd-mon-meta">' +
          '<span class="srd-mon-badge">ПО ' + escapeHtml(m.cr) + '</span>' +
          '<span class="srd-mon-badge">' + dndIcoHtml("shield", 13) + ' ' + m.ac + '</span>' +
          '<span class="srd-mon-badge">' + dndIcoHtml("heart", 13) + ' ' + m.hp + '</span>' +
          '<span class="srd-mon-badge">' + escapeHtml(m.size) + '\u00a0·\u00a0' + escapeHtml(m.type) + '</span>' +
          (m.edition ? '<span class="srd-mon-badge srd-mon-badge-ed">' + escapeHtml(m.edition) + '</span>' : '') +
        '</div>' +
      '</div>' +
      '<button class="srd-mon-add" onclick="addMonsterFromSRD(\'' + m.slug + '\', event)" title="Добавить">+ Добавить</button>' +
    '</div>';
  }).join("");
}

function addMonsterFromSRD(slug, event) {
  if (event && event.stopPropagation) event.stopPropagation();
  // MENU-5: без выбранного персонажа saveParty() пишет в ГЛОБАЛЬНЫЙ
  // localStorage (dnd_party), а не в лист — такой монстр потом «прилипал» бы
  // к первому же открытому герою. Бестиарий с главной работает только на чтение.
  if (!currentId) {
    if (typeof showToast === "function") showToast("Сначала откройте персонажа — отряд хранится в\u00a0его листе", "warn");
    return;
  }
  var m = window.srdMonsterBySlug(slug);
  if (!m) { showToast("Монстр не\u00a0найден", "error"); return; }
  // UX-6: режим боя — добавляем монстра прямо в идущую стычку, модалка остаётся
  // открытой (можно добавить несколько подряд), в отряд не пишем.
  if (_srdPickerBattleMode && BATTLE_DATA.active) {
    _addSrdMonsterToBattle(m);
    return;
  }
  var desc = window.srdMonsterToDesc(m);
  var entry = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name: m.name, type: m.type, desc: desc,
    status: "healthy",
    cr: m.cr, xp: m.xp, size: m.size,
    ac: m.ac, hp: m.hp, hpMax: m.hp, hpDice: m.hpDice, speed: m.speed,
    edition: m.edition || "",
    srdSlug: m.slug
  };
  while (PARTY_DATA.monsters.some(function(x) { return x.id === entry.id; })) {
    entry.id = Date.now() + Math.floor(Math.random() * 10000);
  }
  PARTY_DATA.monsters.push(entry);
  if (window.AppLog) AppLog.action("party", "из\u00a0SRD добавлен монстр: " + m.name, { slug: m.slug, cr: m.cr });
  saveParty();
  renderMonsters();
  showToast("В\u00a0монстрах: " + m.name, "success");
}

// ─── FEAT-4: NPC ARCHETYPE PICKER ────────────────────────────
var _npcPickerState = { q: "", att: "" };

// PERF-3: та же ленивая обёртка, что у openSrdMonsterPicker.
function openSrdNpcPicker() {
  if (!window.NPC_ARCHETYPES && typeof window.ensureBestiary === "function") {
    return window.ensureBestiary().catch(function (e) {
      if (window.__catchLog) window.__catchLog("bestiary:lazy-load", e);
      if (typeof showToast === "function") showToast("Бестиарий не\u00a0загрузился — проверьте сеть", "warn");
    }).then(function () { return _openSrdNpcPickerCore(); });
  }
  return _openSrdNpcPickerCore();
}
function _openSrdNpcPickerCore() {
  if (!window.NPC_ARCHETYPES || !window.NPC_ARCHETYPES.length) {
    showToast("Архетипы НПС не\u00a0загружены", "error");
    return;
  }
  _npcPickerState.q = "";
  _npcPickerState.att = "";
  var inp = $("srd-npc-search"); if (inp) inp.value = "";
  var sel = $("srd-npc-att");
  if (sel && sel.options.length <= 1) {
    window.npcArchAttitudes().forEach(function(a) {
      var opt = document.createElement("option");
      opt.value = a; opt.textContent = a;
      sel.appendChild(opt);
    });
  }
  if (sel) sel.value = "";
  renderSrdNpcPicker();
  openModal("srd-npc-modal");
}

function closeSrdNpcPicker() { closeModal("srd-npc-modal"); }

function setSrdNpcSearch(val) { _npcPickerState.q = (val || "").toLowerCase().trim(); renderSrdNpcPicker(); }
function setSrdNpcAtt(val)    { _npcPickerState.att = val || ""; renderSrdNpcPicker(); }

function renderSrdNpcPicker() {
  var box = $("srd-npc-results"); if (!box) return;
  if (!window.NPC_ARCHETYPES) return; // PERF-3: данные ещё не загружены
  var q = _npcPickerState.q, att = _npcPickerState.att;
  var list = window.NPC_ARCHETYPES.filter(function(a) {
    if (att && (a.attitude || "") !== att) return false;
    if (q) {
      var hay = (a.name + " " + (a.role||"") + " " + (a.location||"")).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
  list.sort(function(a, b) { return a.name.localeCompare(b.name, "ru"); });
  var countEl = $("srd-npc-count");
  if (countEl) countEl.textContent = "Найдено: " + list.length;
  if (list.length === 0) { box.innerHTML = '<div class="party-empty">Нет архетипов под\u00a0фильтр</div>'; return; }
  box.innerHTML = list.map(function(a) {
    var attC = _npcAttColor(a.attitude || "");
    return '<div class="srd-mon-row list-row" onclick="addNpcFromSRD(\'' + a.slug + '\', event)">' +
      '<div class="srd-mon-body">' +
        '<div class="srd-mon-name">' + escapeHtml(a.name) + '</div>' +
        '<div class="srd-mon-meta">' +
          '<span class="srd-mon-badge">' + dndIcoHtml("mapPin", 13) + ' ' + escapeHtml(a.location || "—") + '</span>' +
          '<span class="srd-mon-badge" style="color:' + attC + '">' + escapeHtml(a.attitude || "—") + '</span>' +
        '</div>' +
      '</div>' +
      '<button class="srd-mon-add" onclick="addNpcFromSRD(\'' + a.slug + '\', event)" title="Добавить">+ Добавить</button>' +
    '</div>';
  }).join("");
}

function addNpcFromSRD(slug, event) {
  if (event && event.stopPropagation) event.stopPropagation();
  var a = window.npcArchBySlug(slug);
  if (!a) { showToast("Архетип не\u00a0найден", "error"); return; }
  if (!PARTY_DATA.npcs) PARTY_DATA.npcs = [];
  var entry = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name: a.name, role: a.role, desc: a.desc || "",
    location: a.location || "", attitude: a.attitude || "нейтральный",
    icon: a.icon || "🧑",
    srdSlug: a.slug, status: "healthy"
  };
  while (PARTY_DATA.npcs.some(function(x) { return x.id === entry.id; })) {
    entry.id = Date.now() + Math.floor(Math.random() * 10000);
  }
  PARTY_DATA.npcs.push(entry);
  if (window.AppLog) AppLog.action("party", "из\u00a0SRD добавлен NPC: " + a.name, { slug: a.slug });
  saveParty();
  renderNPCs();
  showToast(a.name + " добавлен", "success");
}




// ─── BATTLE TAB ──────────────────────────────────────────────
var battleSetupList = [];
var battleDragSrcIdx = null;
var battleSectionOpen = { self: true, ally: true, npc: true, monster: true };

function openBattleTab() {
  if (BATTLE_DATA.active) {
    $("battle-setup-screen").classList.add("hidden");
    $("battle-tracker-screen").classList.remove("hidden");
    renderBattleTracker();
  } else {
    $("battle-setup-screen").classList.remove("hidden");
    $("battle-tracker-screen").classList.add("hidden");
    buildBattleSetupList();
    renderBattleSetup();
  }
}

function buildBattleSetupList() {
  var prevChecked = {};
  battleSetupList.forEach(function(p) { prevChecked[p.id] = p.checked; });
  battleSetupList = [];
  var char = getCurrentChar();
  if (char) {
    battleSetupList.push({ id: "self_" + char.id, name: char.name || "Мой персонаж", icon: getClassIcon(char.class), color: "#4da843", type: "self", checked: prevChecked["self_" + char.id] !== false }); // БОЙ-7: свой отмечен сразу
  }
  PARTY_DATA.allies.forEach(function(a) {
    battleSetupList.push({ id: "ally_" + a.id, name: a.name, icon: getClassIcon(a.cls), color: "#27ae60", type: "ally", checked: prevChecked["ally_" + a.id] === true });
  });
  if (PARTY_DATA.npcs) PARTY_DATA.npcs.forEach(function(n) {
    battleSetupList.push({ id: "npc_" + n.id, name: n.name, icon: "🧑", color: "#d4ac0d", type: "npc", checked: prevChecked["npc_" + n.id] === true });
  });
  PARTY_DATA.monsters.forEach(function(m) {
    battleSetupList.push({ id: "mon_" + m.id, name: m.name, icon: getMonsterIcon(m.type), color: "#c0392b", type: "monster", checked: prevChecked["mon_" + m.id] === true });
  });
}

var battleSearchQuery = "";
function setBattleSearch(val) { battleSearchQuery = val.toLowerCase().trim(); renderBattleSetup(); }
function toggleBattleSection(type) {
  battleSectionOpen[type] = !battleSectionOpen[type];
  renderBattleSetup();
}

function renderBattleSetup() {
  var container = $("battle-setup-list");
  if (!container) return;
  renderBattleDifficulty();
  if (battleSetupList.length === 0) {
    container.innerHTML = "<div class='party-empty'>Добавьте участников во\u00a0вкладке Отряд</div>";
    return;
  }
  // STYLE-8d: цвет заголовка секции — токеном темы, а не литералом: старый
  // зелёный #4da843 на светлой подложке давал контраст 2.9. Цвет участника
  // (p.color) остаётся hex: STYLE-8d2 снял диск под глифом, цвет идёт в color.
  var sections = [
    { type: "self",    label: "Я",          color: "var(--success)" },
    { type: "ally",    label: "Союзники",   color: "var(--success)" },
    { type: "npc",     label: "Персонажи",  color: "var(--accent-ink)" },
    { type: "monster", label: "Враги",      color: "var(--danger)" }
  ];
  var q = battleSearchQuery;
  container.innerHTML = sections.map(function(sec) {
    var items = battleSetupList.filter(function(p, i) {
      return p.type === sec.type && (!q || p.name.toLowerCase().includes(q));
    });
    if (items.length === 0) return "";
    var open = battleSectionOpen[sec.type];
    var checkedCount = items.filter(function(p) { return p.checked; }).length;
    var rows = open ? items.map(function(p) {
      var gi = battleSetupList.indexOf(p);
      return '<div class="battle-setup-row list-row' + (p.checked ? " battle-row-checked" : "") + '" id="brow_' + gi + '">' +
        '<label class="battle-check-wrap" onclick="event.stopPropagation()">' +
          '<input type="checkbox" class="battle-checkbox"' + (p.checked ? " checked" : "") + ' onchange="toggleBattleCheck(' + gi + ',this.checked)">' +
        "</label>" +
        '<div class="battle-setup-icon" style="color:' + p.color + '">' + (/^</.test(p.icon) ? p.icon : '<span class="battle-setup-mark"></span>') + "</div>" +
        '<div class="battle-setup-name">' + escapeHtml(p.name) + "</div>" +
      "</div>";
    }).join("") : "";
    return '<div class="battle-section">' +
      '<div class="battle-section-title" style="color:' + sec.color + '" onclick="toggleBattleSection(\'' + sec.type + '\')">' +
        '<span class="battle-section-arrow' + (open ? " is-open" : "") + '" aria-hidden="true"></span>' +
        sec.label + ' <span class="battle-section-count">(' + items.length + (checkedCount > 0 ? ", выбрано: " + checkedCount : "") + ")</span>" +
      "</div>" +
      rows +
    "</div>";
  }).join("");
}

// DM-1: вход расчёта сложности из отмеченных участников. Уровни — «я» и
// союзники (без уровня — уровень героя); NPC не считаются ни за одну сторону;
// опыт монстра — поле xp записи отряда, иначе по CR.
function battleEncounterInput() {
  var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
  var heroLvl = char ? (parseInt(char.level, 10) || 1) : 1;
  var out = { levels: [], xps: [], noCr: 0 };
  battleSetupList.forEach(function(p) {
    if (!p.checked) return;
    if (p.type === "self") out.levels.push(heroLvl);
    else if (p.type === "ally") {
      var a = PARTY_DATA.allies.filter(function(x) { return "ally_" + x.id === p.id; })[0];
      out.levels.push(parseInt(a && a.lvl, 10) || heroLvl);
    } else if (p.type === "monster") {
      var m = _findPartyMonster(p.id);
      var xp = m ? (parseInt(m.xp, 10) || rulesCrToXp(m.cr)) : 0;
      // без CR — 0 XP, но в число монстров для множителя входит (DMG стр. 82)
      out.xps.push(xp);
      if (!xp) out.noCr++;
    }
  });
  return out;
}
function renderBattleDifficulty() {
  var el = $("battle-difficulty");
  if (!el) return;
  var d = battleEncounterInput();
  if (!d.levels.length || !d.xps.length || d.noCr === d.xps.length) {
    el.innerHTML = '<div class="bd-sub">' + (d.noCr && d.levels.length
      ? "У\u00a0отмеченных врагов не\u00a0указан ПО — сложность не\u00a0посчитать"
      : "Отметьте героев и\u00a0врагов — здесь появится сложность встречи") + '</div>';
    return;
  }
  var r = rulesEncounterDifficulty(d.levels, d.xps);
  var t = r.thresholds;
  el.innerHTML =
    '<div class="bd-main" title="Скорректированный опыт врагов' + (r.next ? " / порог «" + r.next.label + "»" : "") + '">' +
      '<span class="bd-mark bd-' + r.level + '" aria-hidden="true"></span>' +
      '<span class="bd-label bd-' + r.level + '">' + r.label + '</span>' +
      ' · ' + fmtNum(r.adjusted) + (r.next ? " / " + fmtNum(r.next.xp) : "") + ' XP' +
    '</div>' +
    '<div class="bd-sub">' +
      'Врагов ' + d.xps.length + ': ' + fmtNum(r.base) + ' XP × ' + String(r.mult).replace(".", ",") +
      ' · пороги ' + fmtNum(t.easy) + ' / ' + fmtNum(t.medium) + ' / ' + fmtNum(t.hard) + ' / ' + fmtNum(t.deadly) +
      (d.noCr ? ' · без\u00a0CR: ' + d.noCr : '') +
    '</div>';
}

function toggleBattleCheck(i, val) {
  if (battleSetupList[i]) battleSetupList[i].checked = val;
  renderBattleSetup();
}

function battleDragStart(e, i) { battleDragSrcIdx = i; e.dataTransfer.effectAllowed = "move"; }
function battleDragOver(e) { e.preventDefault(); }
function battleDrop(e, i) {
  e.preventDefault();
  if (battleDragSrcIdx === null || battleDragSrcIdx === i) return;
  var moved = battleSetupList.splice(battleDragSrcIdx, 1)[0];
  battleSetupList.splice(i, 0, moved);
  battleDragSrcIdx = null;
  renderBattleSetup();
}
function battleDragEnd() { battleDragSrcIdx = null; }

// ── UX-6: авто-инициатива, HP и мета участника боя ──────────────
// Один d20 + модификатор (мод Ловкости; для self ещё + бонус черт, FIN-1).
// Отделён от сортировки, чтобы sort тестировался чисто.
function rollInitiativeValue(dexMod) {
  return Math.floor(Math.random() * 20) + 1 + (dexMod || 0);
}
// Сортировка участников по инициативе (по убыванию). Стабильная (Array.sort в
// современных движках стабилен) — при равенстве сохраняется исходный порядок.
function sortParticipantsByInitiative(arr) {
  if (!Array.isArray(arr)) return arr;
  // АУД4-4 (H10): при равной инициативе раньше ходит тот, у кого выше Ловкость
  arr.sort(function(a, b) { return ((b.initiative || 0) - (a.initiative || 0)) || ((b.dexMod || 0) - (a.dexMod || 0)); });
  return arr;
}
// Найти запись отряда по id участника вида "mon_<id>" (для HP/Ловкости монстра).
function _findPartyMonster(pid) {
  if (!pid || String(pid).indexOf("mon_") !== 0) return null;
  var raw = String(pid).slice(4);
  return PARTY_DATA.monsters.filter(function(m) { return String(m.id) === raw; })[0] || null;
}
// Мета боя участника: мод Ловкости (для инициативы) + текущие/макс ХП.
// self — из листа персонажа (initBonus — надбавки сверх ЛОВ из getInitiativeMod: черты
// вроде «Бдительного» +5, пол-БМ Барда — тот же расчёт, что и поле листа);
// монстр — ХП из записи отряда, Ловкость из SRD по srdSlug;
// союзник/NPC — без числовых ХП/Ловкости (0).
function _participantCombatMeta(p) {
  var dexMod = 0, hp = 0, hpMax = 0, initBonus = 0;
  if (!p) return { dexMod: dexMod, hp: hp, hpMax: hpMax, initBonus: initBonus };
  if (p.type === "self") {
    var char = getCurrentChar();
    if (char) {
      if (char.stats) dexMod = rulesStatMod(char, "dex");
      initBonus = getInitiativeMod(char) - dexMod; // FIN-1
      if (char.combat) { hp = char.combat.hpCurrent || 0; hpMax = char.combat.hpMax || 0; }
    }
  } else if (p.type === "monster") {
    var raw = _findPartyMonster(p.id);
    if (raw) {
      hpMax = parseInt(raw.hpMax != null ? raw.hpMax : raw.hp, 10) || 0;
      hp = hpMax;
      if (raw.stats && raw.stats.dex) dexMod = getMod(raw.stats.dex);
      else if (raw.srdSlug && typeof window.srdMonsterBySlug === "function") {
        var srd = window.srdMonsterBySlug(raw.srdSlug);
        if (srd && srd.stats) dexMod = getMod(srd.stats.dex);
        if (srd) initBonus = srd.initBonus || 0;
      }
    }
  }
  return { dexMod: dexMod, hp: hp, hpMax: hpMax, initBonus: initBonus };
}
// Копия setup-участника, обогащённая боевыми полями (статус/инициатива/ХП).
function _makeBattleParticipant(p) {
  var meta = _participantCombatMeta(p);
  return Object.assign({}, p, {
    status: "healthy",
    dexMod: meta.dexMod,
    initBonus: meta.initBonus,
    hp: meta.hp,
    hpMax: meta.hpMax,
    initiative: rollInitiativeValue(meta.dexMod + meta.initBonus)
  });
}
// ХП участника для рендера: self — живьём из листа (меняется и на вкладке ХП),
// иначе — снимок p.hp/p.hpMax.
function _battleParticipantHP(p) {
  if (p && p.type === "self") {
    var char = getCurrentChar();
    // РОСТ-6: в облике 2014 — хиты зверя
    if (char && rulesFormOwnHp(char)) return { hp: char.form.hpCurrent || 0, hpMax: char.form.hpMax || 0 };
    if (char && char.combat) return { hp: char.combat.hpCurrent || 0, hpMax: char.combat.hpMax || 0 };
    return { hp: 0, hpMax: 0 };
  }
  return { hp: (p && p.hp != null) ? p.hp : 0, hpMax: (p && p.hpMax != null) ? p.hpMax : 0 };
}
// UX-6: добавить SRD-монстра прямо в бой (уникальное имя при дублях, авто-инициатива).
function _addSrdMonsterToBattle(m) {
  var dexMod = (m.stats ? getMod(m.stats.dex) : 0);
  var hpMax = parseInt(m.hp, 10) || 0;
  var dup = BATTLE_DATA.participants.filter(function(p) { return (p.baseName || p.name) === m.name; }).length;
  var name = dup > 0 ? m.name + " " + (dup + 1) : m.name;
  var part = {
    id: "monb_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    baseName: m.name,
    name: name,
    icon: getMonsterTypeIcon(m.type),
    color: "#c0392b",
    type: "monster",
    status: "healthy",
    dexMod: dexMod,
    initBonus: m.initBonus || 0,
    hp: hpMax,
    hpMax: hpMax,
    initiative: rollInitiativeValue(dexMod + (m.initBonus || 0)),
    srdSlug: m.slug,
    desc: (typeof window.srdMonsterToDesc === "function") ? window.srdMonsterToDesc(m) : ""
  };
  var currentP = BATTLE_DATA.participants[BATTLE_DATA.currentTurn];
  BATTLE_DATA.participants.push(part);
  sortParticipantsByInitiative(BATTLE_DATA.participants);
  if (currentP) { var ci = BATTLE_DATA.participants.indexOf(currentP); if (ci >= 0) BATTLE_DATA.currentTurn = ci; }
  if (window.AppLog) AppLog.action("battle", "в\u00a0бой добавлен монстр: " + name + " (иниц. " + part.initiative + ")");
  saveBattle();
  renderBattleTracker();
  showToast("В\u00a0бою: " + name, "success");
}
// DM-2: монстр из «Мои монстры» прямо в бой — стат-блок едет на участнике (p.sb).
function _addCatalogMonsterToBattle(t) {
  var dexMod = (t.stats && t.stats.dex) ? getMod(t.stats.dex) : 0;
  var hpMax = parseInt(t.hpMax != null ? t.hpMax : t.hp, 10) || 0;
  var dup = BATTLE_DATA.participants.filter(function(p) { return (p.baseName || p.name) === t.name; }).length;
  var name = dup > 0 ? t.name + " " + (dup + 1) : t.name;
  var part = {
    id: "monb_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    baseName: t.name, name: name,
    icon: getMonsterTypeIcon(t.type), color: "#c0392b", type: "monster", status: "healthy",
    dexMod: dexMod, hp: hpMax, hpMax: hpMax,
    initiative: rollInitiativeValue(dexMod),
    desc: [t.tactics, t.desc].filter(Boolean).join("\n\n"),
    sb: { name: t.name, cr: t.cr, stats: t.stats, saveProf: t.saveProf, attacks: t.attacks }
  };
  var currentP = BATTLE_DATA.participants[BATTLE_DATA.currentTurn];
  BATTLE_DATA.participants.push(part);
  sortParticipantsByInitiative(BATTLE_DATA.participants);
  if (currentP) { var ci = BATTLE_DATA.participants.indexOf(currentP); if (ci >= 0) BATTLE_DATA.currentTurn = ci; }
  if (window.AppLog) AppLog.action("battle", "в\u00a0бой добавлен монстр: " + name + " (иниц. " + part.initiative + ")");
  saveBattle();
  renderBattleTracker();
  showToast("В\u00a0бою: " + name, "success");
}
// PLAY8-2 (PT-910): имена встреч, которые в бестиарии записаны иначе
var CRAFT_SRD_NAMES = { "Виверна": "Виверн", "Анхег": "Анкхег", "Воздушный элементаль": "Элементаль воздуха" };
/** Существо встречи: запись бестиария, иначе зверь из beast-forms.js в том же виде; null — нет нигде. */
function craftFindCreature(nm, ed) {
  var want = ed === "24" ? "PHB'24" : "PHB'14", key = CRAFT_SRD_NAMES[nm] || nm;
  var L = (window.MONSTERS_SRD || []).filter(function (m) { return m.name === key; });
  if (L.length) return L.filter(function (x) { return x.edition === want; })[0] || L[0];
  var b = (window.BEAST_FORMS || []).filter(function (x) { return x.name === key; })[0];
  if (!b) return null;
  return {
    name: b.name, type: "Зверь", edition: "PHB'14", cr: b.cr, xp: CRAFT_XP_BY_CR[b.cr] || 0, size: b.size,
    ac: b.ac, hp: b.hp, hpDice: b.hpDice, speed: wsSpeedText(b.speed), stats: b.stats,
    skills: Object.keys(b.skills || {}).map(function (k) { return k + " +" + b.skills[k]; }).join(", "),
    senses: b.senses, traits: b.traits,
    actions: (b.attacks || []).map(function (a) {
      return { name: a.name, desc: "+" + a.hit + " к\u00a0попаданию, урон " + a.dmg + " (" + a.dmgType + ")." + (a.desc ? " " + a.desc : "") };
    })
  };
}
var CRAFT_XP_BY_CR = { "0": 10, "1/8": 25, "1/4": 50, "1/2": 100, "1": 200, "2": 450, "3": 700, "4": 1100, "5": 1800, "6": 2300 };
// АЛХ-10г: встреча на сборе трав → трекер боя. Боя нет — начинается новый: я и союзники
// отряда + n существ. Существо из SRD — со стат-блоком, иначе — по имени, хиты задаёт мастер.
// mode "new" — начать новый бой вместо идущего, иначе существа добавляются к нему.
function craftEncounterToBattle(nm, n, ed, note, mode) {
  function load(have, fn) { return !have && typeof fn === "function" ? fn().catch(function () {}) : null; }
  return Promise.all([load(window.MONSTERS_SRD, window.ensureBestiary), load(window.BEAST_FORMS, window.ensureBeastForms)]).then(function () {
    var m = craftFindCreature(nm, ed);
    var fresh = mode === "new" || !BATTLE_DATA.active;
    if (fresh) {
      buildBattleSetupList();
      var ps = battleSetupList.filter(function (p) { return p.type === "self" || p.type === "ally"; }).map(_makeBattleParticipant), seen = {};
      ps.forEach(function (p) { if (p.type === "self") return; p.baseName = p.name; seen[p.name] = (seen[p.name] || 0) + 1; if (seen[p.name] > 1) p.name = p.name + " " + seen[p.name]; });
      BATTLE_DATA = { active: true, participants: ps, currentTurn: 0, round: 1 };
    }
    var currentP = fresh ? null : BATTLE_DATA.participants[BATTLE_DATA.currentTurn], i;
    for (i = 0; i < n; i++) {
      var dexMod = m && m.stats ? getMod(m.stats.dex) : 0, hpMax = m ? parseInt(m.hp, 10) || 0 : 0, ib = m && m.initBonus || 0;
      var dup = BATTLE_DATA.participants.filter(function (p) { return (p.baseName || p.name) === nm; }).length;
      var part = {
        id: "monb_" + Date.now() + "_" + i + "_" + Math.floor(Math.random() * 1000),
        baseName: nm, name: dup > 0 ? nm + " " + (dup + 1) : nm,
        icon: getMonsterTypeIcon(m ? m.type : ""), color: "#c0392b", type: "monster", status: "healthy",
        dexMod: dexMod, initBonus: ib, hp: hpMax, hpMax: hpMax, initiative: rollInitiativeValue(dexMod + ib),
        desc: m && typeof window.srdMonsterToDesc === "function" ? window.srdMonsterToDesc(m) : (note || "")
      };
      if (m) part.srdSlug = m.slug;
      BATTLE_DATA.participants.push(part);
    }
    sortParticipantsByInitiative(BATTLE_DATA.participants);
    if (currentP) { var ci = BATTLE_DATA.participants.indexOf(currentP); if (ci >= 0) BATTLE_DATA.currentTurn = ci; }
    if (window.AppLog) AppLog.action("battle", "встреча алхимии в бой: " + nm + " ×" + n + (fresh ? " (новый бой)" : ""));
    saveBattle();
    var tr = $("battle-tracker-screen");
    if (tr && !tr.classList.contains("hidden")) renderBattleTracker();
    return { srd: !!m, fresh: fresh };
  });
}
window.craftEncounterToBattle = craftEncounterToBattle;
// Стат-блок участника: свой (p.sb) или из записи отряда.
function _participantStatBlock(p) {
  if (p && p.type === "self" && typeof wildShapeStatBlock === "function") return wildShapeStatBlock();
  if (!p || p.type !== "monster") return null;
  if (p.sb) return p.sb;
  var m = _findPartyMonster(p.id) || PARTY_DATA.monsters.filter(function(x) { return x.name === p.name; })[0];
  return (m && (m.stats || (m.attacks && m.attacks.length))) ? m : null;
}

function startBattle() {
  var selected = battleSetupList.filter(function(p) { return p.checked; });
  if (selected.length === 0) { showToast("Выберите участников боя", "warn"); return; }
  var participants = selected.map(_makeBattleParticipant);
  // АУД4-4 (H12): одноимённые участники нумеруются, как при добавлении в бой
  var seen = {};
  participants.forEach(function(p) {
    if (p.type === "self") return;
    p.baseName = p.name;
    seen[p.name] = (seen[p.name] || 0) + 1;
    if (seen[p.name] > 1) p.name = p.name + " " + seen[p.name];
  });
  sortParticipantsByInitiative(participants);
  BATTLE_DATA = { active: true, participants: participants, currentTurn: 0, round: 1 };
  document.body.classList.remove("rd-wpn-edit"); // старые карточки оружия в бою не нужны
  if (window.AppLog) AppLog.action("battle", "бой начат: участников " + selected.length + " (авто-инициатива)");
  saveBattle();
  $("battle-setup-screen").classList.add("hidden");
  $("battle-setup-screen").classList.remove("is-open");
  $("battle-tracker-screen").classList.remove("hidden");
  renderBattleTracker();
}

// БОЙ-7: союзники и противники из «Мира» — и после начала боя
function _battleOutsiders() {
  buildBattleSetupList();
  return battleSetupList.filter(function(p) { return !BATTLE_DATA.participants.some(function(x) { return x.id === p.id; }); });
}
function toggleBattleAdd() {
  var box = $("battle-add-list");
  if (!box) return;
  box.classList.toggle("hidden");
  renderBattleAdd();
}
function renderBattleAdd() {
  var box = $("battle-add-list"), btn = $("battle-add-btn");
  if (!box) return;
  var open = !box.classList.contains("hidden");
  if (btn) btn.setAttribute("aria-expanded", String(open));
  if (!open) return;
  var list = _battleOutsiders();
  box.innerHTML = list.length ? list.map(function(p) {
    return '<button type="button" class="battle-add-row list-row" data-id="' + escapeHtml(p.id) + '" onclick="addBattleMember(this.getAttribute(\'data-id\'))"><span>' + escapeHtml(p.name) + '</span><small>' +
      ({ self: "ваш персонаж", ally: "союзник", npc: "персонаж", monster: "враг" })[p.type] + '</small></button>';
  }).join("") : '<div class="party-empty">Все из\u00a0«Мира» уже в\u00a0бою. Новых союзников и\u00a0врагов заводят там.</div>';
}
function addBattleMember(id) {
  var src = _battleOutsiders().find(function(p) { return p.id === id; });
  if (!src) return;
  var cur = BATTLE_DATA.participants[BATTLE_DATA.currentTurn], p = _makeBattleParticipant(src);
  if (p.type !== "self") {
    p.baseName = p.name;
    var dup = BATTLE_DATA.participants.filter(function(x) { return (x.baseName || x.name) === p.baseName; }).length;
    if (dup) p.name = p.baseName + " " + (dup + 1);
  }
  BATTLE_DATA.participants.push(p);
  sortParticipantsByInitiative(BATTLE_DATA.participants);
  BATTLE_DATA.currentTurn = Math.max(0, BATTLE_DATA.participants.indexOf(cur));
  if (window.AppLog) AppLog.action("battle", "в\u00a0бой добавлен: " + p.name);
  saveBattle(); renderBattleTracker(); renderBattleAdd();
}

function getParticipantDesc(p) {
  // UX-6: у участника, добавленного прямо в бой (монстр из SRD), описание лежит на нём
  if (p && p.desc) return p.desc;
  // Look up description from party data by type and id
  if (p.type === "ally") {
    var a = PARTY_DATA.allies.find(function(x) { return x.id === p.id || x.name === p.name; });
    return a ? a.desc : "";
  }
  if (p.type === "npc") {
    var n = PARTY_DATA.npcs && PARTY_DATA.npcs.find(function(x) { return x.id === p.id || x.name === p.name; });
    return n ? (n.desc || n.role || "") : "";
  }
  if (p.type === "monster") {
    var m = PARTY_DATA.monsters.find(function(x) { return x.id === p.id || x.name === p.name; });
    return m ? m.desc : "";
  }
  if (p.type === "self") {
    var char = getCurrentChar();
    return char ? getClassLine(char) : "";
  }
  return "";
}

function showTrackerInfo(i) {
  var p = BATTLE_DATA.participants[i];
  if (!p) return;
  var desc = getParticipantDesc(p);
  var fcolor = getFactionColor(p.type);
  var modal = $("tracker-info-modal");
  if (!modal) {
    // create on fly
    modal = document.createElement("div");
    modal.id = "tracker-info-modal";
    modal.className = "confirm-modal-overlay";
    modal.innerHTML =
      '<div class="confirm-modal-box tracker-info-box">' +
        '<button type="button" class="modal-close" onclick="$(\'tracker-info-modal\').classList.remove(\'active\')" aria-label="Закрыть">✕</button>' +
        '<div class="tracker-info-icon" id="tinfo-icon"></div>' +
        '<div class="tracker-info-name" id="tinfo-name"></div>' +
        '<div class="tracker-info-type" id="tinfo-type"></div>' +
        '<div class="tracker-info-desc" id="tinfo-desc"></div>' +
        '<div class="mon-sbv" id="tinfo-sb"></div>' +
        '<div class="confirm-modal-btns">' +
          '<button class="confirm-btn-cancel" onclick="$(\'tracker-info-modal\').classList.remove(\'active\')">Закрыть</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", function(e) { if (e.target === modal) modal.classList.remove("active"); });
  }
  $("tinfo-icon").innerHTML = p.icon || "🎭";
  $("tinfo-name").textContent = p.name || "?";
  $("tinfo-type").style.color = fcolor;
  $("tinfo-type").textContent = getFactionLabel(p.type).toUpperCase();
  var descEl = $("tinfo-desc");
  descEl.textContent = desc || "Нет описания.";
  var sb = _participantStatBlock(p);
  _monSbCurrent = sb ? { name: sb.formName || p.name, cr: sb.cr, profBonus: sb.profBonus, stats: sb.stats, saveProf: sb.saveProf, attacks: sb.attacks } : null;
  var sbEl = $("tinfo-sb");
  var formLine = (p.type === "self" && sb && typeof wsFormLine === "function") ? '<div class="ws-banner">' + wsFormLine(getCurrentChar()) + '</div>' : "";
  if (sbEl) sbEl.innerHTML = formLine + monsterStatBlockHtml(_monSbCurrent);
  descEl.textContent = desc || (sb ? "" : "Нет описания.");
  descEl.style.display = desc || !sb ? "block" : "none";
  modal.classList.add("active");
}


// Авто-статус для "я" по % ХП
function getSelfStatusFromHP() {
  var char = getCurrentChar();
  if (!char) return "healthy";
  var own = rulesFormOwnHp(char); // РОСТ-6: в облике 2014 — по хитам зверя
  var hp  = own ? char.form.hpCurrent || 0 : char.combat.hpCurrent || 0;
  var max = own ? char.form.hpMax || 1 : char.combat.hpMax    || 1;
  // AUD-6 (L31): мёртв только по спасброскам/истощению 6; 0 ХП — «при смерти»
  if (rulesIsDead(char)) return "dead";
  if (max <= 0) return "healthy";
  var pct = Math.round(hp / max * 100);
  if (pct <= 0)  return "dying";
  if (pct <= 15) return "dying";
  if (pct <= 35) return "heavy";
  if (pct <= 60) return "wounded";
  return "healthy";
}

function syncSelfBattleStatus() {
  if (!BATTLE_DATA.active) return;
  var newStatus = getSelfStatusFromHP();
  var changed = false;
  BATTLE_DATA.participants.forEach(function(p) {
    if (p.type === "self") { p.status = newStatus; changed = true; }
  });
  if (changed) { saveBattle(); renderBattleTracker(); }
}

function renderBattleTracker() {
  var list = $("battle-tracker-list");
  var turnInfo = $("battle-turn-info");
  if (!list) return;
  // sync self HP status before render
  var selfStatus = getSelfStatusFromHP();
  BATTLE_DATA.participants.forEach(function(p) {
    if (p.type === "self") p.status = selfStatus;
  });
  var current = BATTLE_DATA.participants[BATTLE_DATA.currentTurn];
  if (turnInfo && current) turnInfo.textContent = "Ход " + (BATTLE_DATA.currentTurn + 1) + ": " + (current.name || "?");
  // CAST-2: бейдж номера раунда в шапке трекера
  var roundEl = $("battle-round-badge");
  if (roundEl) roundEl.textContent = "Раунд " + (BATTLE_DATA.round || 1);
  renderBattleCastPanels(); // CAST-9: повторные тики + остаток концентрации
  list.innerHTML = BATTLE_DATA.participants.map(function(p, i) {
    var isCurrent = i === BATTLE_DATA.currentTurn;
    var fcolor = getFactionColor(p.type);
    var isSelf  = p.type === "self";
    var desc    = getParticipantDesc(p);
    // For self — status driven by HP, select is read-only display
    var statusLabel = CONDITION_STATUSES.find(function(s) { return s.value === (p.status || "healthy"); });
    var statusText  = statusLabel ? statusLabel.label : "💚 Здоров";
    var opts = CONDITION_STATUSES.map(function(s) {
      return '<option value="' + s.value + '"' + (s.value === (p.status || "healthy") ? " selected" : "") + ">" + s.label + "</option>";
    }).join("");
    // UX-6: строка инициативы (число редактируется, ⟳ — переброс d20+ЛОВ)
    var initVal = (p.initiative != null) ? p.initiative : 0;
    var initBlock = '<div class="tracker-init" title="Инициатива">' +
      '<input type="number" class="tracker-init-inp" value="' + initVal + '" onchange="setBattleInitiative(' + i + ',this.value)" aria-label="Инициатива">' +
      '<button type="button" class="tracker-init-roll" onclick="rerollInitiative(' + i + ')" title="Перебросить инициативу (d20+ЛОВ)">⟳</button>' +
    '</div>';
    // UX-6: инлайн-ХП (−/+ и тек/макс). Контейнер рендерим всегда (пустым для
    // союзников/NPC без чисел) — фикс. ширина держит статус выровненным по колонке.
    var hp = _battleParticipantHP(p);
    var showHP = isSelf || p.type === "monster" || hp.hpMax > 0;
    var hpBlock = '<div class="tracker-hp' + (showHP ? '' : ' tracker-hp-empty') + '">' +
      (showHP
        ? '<span class="tracker-hp-heart">' + dndIcoHtml("heart", 13) + '</span>' +
          '<button type="button" class="tracker-hp-btn tracker-hp-minus" onclick="adjustBattleHP(' + i + ',-1)" title="−1 ХП">−</button>' +
          '<input type="number" class="tracker-hp-cur" value="' + hp.hp + '" onchange="setBattleHP(' + i + ',this.value)" aria-label="Текущие ХП">' +
          '<span class="tracker-hp-sep">/</span>' +
          '<input type="number" class="tracker-hp-max" value="' + hp.hpMax + '"' + (isSelf ? ' readonly title="Макс. ХП — на\u00a0вкладке ХП"' : ' onchange="setBattleHPMax(' + i + ',this.value)" aria-label="Макс. ХП"') + '>' +
          '<button type="button" class="tracker-hp-btn tracker-hp-plus" onclick="adjustBattleHP(' + i + ',1)" title="+1 ХП">+</button>'
        : '') +
    '</div>';
    // Кнопки-действия по фиксированным слотам: info / d20 / remove. Отсутствующие
    // (нет описания; self не удаляется) заменяются пустым слотом → колонки ровные.
    var infoSlot = (desc || _participantStatBlock(p))
      ? '<button type="button" class="tracker-info-btn" onclick="showTrackerInfo(' + i + ')" title="Описание">!</button>'
      : '<span class="tracker-slot"></span>';
    var removeSlot = isSelf
      ? '<span class="tracker-slot"></span>'
      : '<button type="button" class="tracker-remove-btn" onclick="removeBattleParticipant(' + i + ')" title="Убрать из\u00a0боя" aria-label="Убрать из\u00a0боя">' + dndIcoHtml("trash", 14) + '</button>';
    return '<div class="tracker-row list-row' + (isCurrent ? " tracker-row-active" : "") + (isSelf ? " tracker-row-self" : "") + '">' +
      '<div class="tracker-main">' +
        '<div class="tracker-num" style="color:' + fcolor + '">' + (i + 1) + "</div>" +
        initBlock +
        '<div class="tracker-icon" style="color:' + fcolor + '">' + (p.icon || "🎭") + "</div>" +
        '<div class="tracker-name">' +
          '<span class="tracker-name-text">' + escapeHtml(p.name || "?") + '</span>' +
          _battleCondDots(p, i) +
        "</div>" +
        '<div class="tracker-actions">' +
          infoSlot +
          '<button type="button" class="tracker-roll-btn" onclick="battleRollD20(' + i + ')" title="Бросить d20 (в\u00a0общую историю)">' + dndIcoHtml("dice", 14) + '</button>' +
          removeSlot +
        '</div>' +
      '</div>' +
      '<div class="tracker-sub">' +
        hpBlock +
        (isSelf
          ? '<span class="tracker-self-status">' + statusText + '</span>'
          : '<select class="party-status-sel tracker-status" onchange="setBattleStatus(' + i + ',this.value)">' + opts + "</select>"
        ) +
      '</div>' +
      // CAST-10: чипы дебаффов — отдельной строкой под ХП/статусом. В .tracker-name
      // им места нет: там overflow:hidden и имя с многоточием, чип его съедал бы
      // (та же ловушка, что у чипа концентрации в шапке, CAST-9b). Строки нет
      // вовсе, пока на участнике ничего не висит.
      _battleDebuffChips(p, i) +
    "</div>";
  }).join("");
}

// ── CAST-9: панели шапки трекера, зависящие от состояния кастов ──────────────
// 9a — полоса повторных тиков урона (заклинание бьёт каждый раунд: «Ведьмин
// снаряд» бонусным действием, зоны вроде «Духовных стражей»); 9b — чип остатка
// концентрации рядом с «Раунд N».
// Обновляются ТОЧЕЧНО, отдельно от renderBattleTracker: перерисовка списка
// участников сбрасывает фокус и ввод в полях ХП/инициативы, а концентрация
// меняется и вне боевого цикла (та же причина, что у бейджа заклинания в CAST-6).
function renderBattleCastPanels() {
  var strip = $("battle-repeat-strip");
  var concEl = $("battle-conc-badge");
  if (!strip && !concEl) return;
  var char = (typeof getCurrentChar === "function" && currentId) ? getCurrentChar() : null;
  var insts = (char && char.activeSpellEffects) || [];
  var inBattle = !!BATTLE_DATA.active;
  if (strip) {
    var reps = inBattle ? insts.filter(function(i) {
      if (!i.repeat) return false;
      // повторы за действие и бонусное действие — в «Мой ход», здесь остальные
      var rd = getSpellEffect(i.spellName, i.source);
      return !(typeof sheet2InTurn === "function" && sheet2InTurn(char) && /^(action|bonus)$/.test(rulesRepeatTurnKey(rd && rd.repeat)));
    }) : [];
    strip.innerHTML = reps.map(function(i) {
      var d = (typeof getSpellEffect === "function") ? getSpellEffect(i.spellName, i.source) : null;
      var hint = (d && d.repeat && d.repeat.hint) || "Повторный урон";
      // CAST-11: «кары» и залповые бьют не повтором, а по попаданию — дескриптор
      // может переопределить иконку кнопки (repeat.icon), по умолчанию 🔁.
      var rIcon = (d && d.repeat && d.repeat.icon) || "🔁";
      return '<button type="button" class="btn btn-text btn-sm battle-repeat-btn" onclick="castRepeatDamage(' + i.id + ')"' +
        ' title="' + escapeHtml(i.spellName + " — " + hint) + '">' +
        escapeHtml(rIcon) + ' ' + escapeHtml(i.spellName) +
        (i.repeatFormula ? ' <span class="brb-formula">' + escapeHtml(i.repeatFormula) + '</span>' : '') +
      '</button>';
    }).join("");
    strip.classList.toggle("hidden", !reps.length);
  }
  if (concEl) {
    var name = char && char.concentration;
    if (!name || !inBattle) {
      concEl.classList.add("hidden");
      concEl.textContent = "";
    } else {
      // Остаток берём у экземпляра каста; часовые и без экземпляра (концентрация
      // поставлена кнопкой на карточке) показываются одним именем, без ⏳.
      var ci = insts.find(function(x) { return x.spellName === name && x.roundsLeft != null; });
      concEl.classList.remove("hidden");
      concEl.textContent = "🔮 " + name + (ci ? " · ⏳" + ci.roundsLeft + " рд" : "");
      concEl.title = "Концентрация: " + name + (ci ? " — осталось " + ci.roundsLeft + " раундов" : "") + ". Нажмите для\u00a0деталей";
    }
  }
}

// Дымка v5: мини-иконки активных состояний рядом с именем (.cond-dot).
// DM-1: для «себя» — состояния с листа, у остальных — p.conditions (уезжает в
// saveBattle). Значки — кнопка окна выбора; пока пусто — пунктирный «+».
function _battleCondList(p) {
  if (!p) return [];
  if (p.type === "self") {
    var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
    return (char && char.conditions) || [];
  }
  return p.conditions || [];
}
function _battleCondSet() {
  var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
  // E24-1: имена состояний по редакции персонажа (у 2024 набор тот же по id).
  return (typeof edData === "function" && char) ? edData(char).CONDITIONS : (typeof CONDITIONS !== "undefined" ? CONDITIONS : []);
}
function _battleCondMeta(id) {
  return (typeof DYMKA_CONDITION_META !== "undefined") ? DYMKA_CONDITION_META[String(id).indexOf("exhaustion") === 0 ? "exhaustion" : id] : null;
}
function _battleCondDots(p, i) {
  if (!p || typeof getConditionChipIcon !== "function") return "";
  var list = _battleCondList(p);
  var names = {};
  _battleCondSet().forEach(function(c) { names[c.id] = stripLeadingEmoji(c.name); });
  var inner = list.length ? list.slice(0, 6).map(function(id) {
    var meta = _battleCondMeta(id);
    return '<span class="cond-dot" style="--sc:' + (meta ? meta.color : "var(--accent)") + '" title="' + escapeHtml(names[id] || id) + '">' + getConditionChipIcon(id, 13) + '</span>';
  }).join('') : '<span class="cond-dot cond-dot-add" aria-hidden="true">+</span>';
  return '<button type="button" class="tracker-cond-dots" onclick="openBattleCondPicker(' + i + ')" title="Состояния" aria-label="Состояния: ' + escapeHtml(p.name || "?") + '">' + inner + '</button>';
}

// DM-1: окно выбора состояний участника боя (по образцу окна дебаффов CAST-10).
var _battleCondIdx = -1;
function openBattleCondPicker(i) {
  if (!BATTLE_DATA.participants[i]) return;
  _battleCondIdx = i;
  _renderBattleCondPicker();
}
function closeBattleCondPicker() {
  var modal = $("battle-cond-modal");
  if (modal) modal.classList.remove("active");
  _battleCondIdx = -1;
}
function _renderBattleCondPicker() {
  var p = BATTLE_DATA.participants[_battleCondIdx];
  if (!p) { closeBattleCondPicker(); return; }
  var modal = $("battle-cond-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "battle-cond-modal";
    modal.className = "confirm-modal-overlay";
    modal.innerHTML =
      '<div class="confirm-modal-box cast-debuff-box">' +
        '<button type="button" class="modal-close" onclick="closeBattleCondPicker()" aria-label="Закрыть">✕</button>' +
        '<h4 id="battle-cond-title"></h4>' +
        '<div id="battle-cond-hint" class="cast-debuff-hint"></div>' +
        '<div id="battle-cond-list" class="cast-debuff-targets"></div>' +
        '<div class="confirm-modal-btns">' +
          '<button class="confirm-btn-ok" onclick="closeBattleCondPicker()">Готово</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", function(e) { if (e.target === modal) closeBattleCondPicker(); });
  }
  var list = _battleCondList(p);
  $("battle-cond-title").textContent = "Состояния: " + (p.name || "?");
  $("battle-cond-hint").textContent = p.type === "self"
    ? "Меняются и\u00a0на листе персонажа."
    : "Отметка держится до\u00a0конца боя.";
  var rows = _battleCondSet().filter(function(c) { return String(c.id).indexOf("exhaustion") !== 0; }).map(function(c) {
    var on = list.indexOf(c.id) !== -1;
    var meta = _battleCondMeta(c.id);
    return '<button type="button" class="cast-debuff-target' + (on ? " chosen" : "") + '" onclick="toggleBattleCondition(\'' + c.id + '\')" aria-pressed="' + on + '">' +
      '<span class="cdb-icon" style="--row-c:' + (meta ? meta.color : "var(--accent)") + '" aria-hidden="true"></span>' +
      getConditionChipIcon(c.id, 15) +
      '<span class="cdb-name">' + escapeHtml(stripLeadingEmoji(c.name)) + '</span>' +
    '</button>';
  }).join("");
  var exh = getExhaustionLevel({ conditions: list });
  rows += '<div class="cast-debuff-target battle-cond-exh">' +
    '<span class="cdb-icon" style="--row-c:' + (exh ? "var(--danger)" : "var(--text-mute)") + '"' + (exh ? ' data-on="1"' : '') + ' aria-hidden="true"></span>' +
    getConditionChipIcon("exhaustion_1", 15) +
    '<span class="cdb-name">Истощение</span>' +
    '<button type="button" class="tracker-hp-btn" onclick="adjustBattleExhaustion(-1)" aria-label="Истощение −1">−</button>' +
    '<span class="battle-cond-exh-val">' + exh + '</span>' +
    '<button type="button" class="tracker-hp-btn" onclick="adjustBattleExhaustion(1)" aria-label="Истощение +1">+</button>' +
  '</div>';
  $("battle-cond-list").innerHTML = rows;
  modal.classList.add("active");
}
function toggleBattleCondition(id) {
  var p = BATTLE_DATA.participants[_battleCondIdx];
  if (!p) return;
  if (p.type === "self") {
    if (typeof toggleCondition === "function") toggleCondition(id);
  } else {
    if (!p.conditions) p.conditions = [];
    var k = p.conditions.indexOf(id);
    if (k > -1) p.conditions.splice(k, 1); else p.conditions.push(id);
    if (window.AppLog) AppLog.action("battle", (p.name || "?") + ": состояние " + id + (k > -1 ? " снято" : " добавлено"));
    saveBattle();
  }
  renderBattleTracker();
  _renderBattleCondPicker();
}
function adjustBattleExhaustion(delta) {
  var p = BATTLE_DATA.participants[_battleCondIdx];
  if (!p) return;
  if (p.type === "self") {
    if (typeof adjustExhaustion === "function") adjustExhaustion(delta);
  } else {
    if (!p.conditions) p.conditions = [];
    var cur = getExhaustionLevel({ conditions: p.conditions });
    var next = Math.max(0, Math.min(6, cur + delta));
    p.conditions = p.conditions.filter(function(id) { return String(id).indexOf("exhaustion_") !== 0; });
    if (next > 0) p.conditions.push("exhaustion_" + next);
    if (window.AppLog && next !== cur) AppLog.action("battle", (p.name || "?") + ": истощение " + cur + " → " + next);
    saveBattle();
  }
  renderBattleTracker();
  _renderBattleCondPicker();
}

// ── UX-6: действия в строке трекера (ХП / инициатива / броски / удаление) ──
function adjustBattleHP(i, delta) {
  var p = BATTLE_DATA.participants[i];
  if (!p) return;
  if (p.type === "self") {
    if (typeof quickHP === "function") quickHP(delta, "Бой");
    syncSelfBattleStatus();
  } else {
    p.hp = Math.max(0, (p.hp || 0) + delta);
    if (p.hpMax > 0) p.hp = Math.min(p.hp, p.hpMax);
    _battleSyncHpStatus(p);
    saveBattle();
  }
  renderBattleTracker();
}
function setBattleHP(i, val) {
  var p = BATTLE_DATA.participants[i];
  if (!p) return;
  var n = parseInt(val, 10);
  if (isNaN(n)) n = 0;
  if (n < 0) n = 0;
  if (p.type === "self") {
    var char = getCurrentChar();
    // РОСТ-6: в облике 2014 число — хиты зверя; 0 завершает облик без урона по персонажу
    if (char && rulesFormOwnHp(char)) {
      char.form.hpCurrent = Math.min(n, char.form.hpMax || n);
      if (n <= 0) {
        var polyOff = char.form.kind === "poly";
        char.form = null;
        if (polyOff && typeof polymorphEnd === "function") polymorphEnd(char, "облик спал");
        showToast("🐾 Облик спал", "warn");
      }
      saveToLocal();
      updateHPDisplay();
    }
    // АУД4-4 (H6): число — абсолютное значение, не урон/лечение
    else if (char && char.combat && n !== (char.combat.hpCurrent || 0) && typeof setHPAbsolute === "function") setHPAbsolute(n, "Бой");
    syncSelfBattleStatus();
  } else {
    if (p.hpMax > 0 && n > p.hpMax) n = p.hpMax;
    p.hp = n;
    _battleSyncHpStatus(p);
    saveBattle();
  }
  renderBattleTracker();
}
function setBattleHPMax(i, val) {
  var p = BATTLE_DATA.participants[i];
  if (!p || p.type === "self") { renderBattleTracker(); return; } // макс «я» — с листа
  var n = parseInt(val, 10);
  if (isNaN(n) || n < 0) n = 0;
  p.hpMax = n;
  if (n > 0 && p.hp > n) p.hp = n;
  saveBattle();
  renderBattleTracker();
}
// Ручная правка инициативы: пересортировать, но оставить ход на текущем участнике.
function setBattleInitiative(i, val) {
  var p = BATTLE_DATA.participants[i];
  if (!p) return;
  var n = parseInt(val, 10);
  if (isNaN(n)) n = 0;
  p.initiative = n;
  var currentP = BATTLE_DATA.participants[BATTLE_DATA.currentTurn];
  sortParticipantsByInitiative(BATTLE_DATA.participants);
  if (currentP) { var ci = BATTLE_DATA.participants.indexOf(currentP); if (ci >= 0) BATTLE_DATA.currentTurn = ci; }
  saveBattle();
  renderBattleTracker();
}
function rerollInitiative(i) {
  var p = BATTLE_DATA.participants[i];
  if (!p) return;
  p.initiative = rollInitiativeValue((p.dexMod || 0) + (p.initBonus || 0)); // FIN-1: + бонус черт (Бдительный)
  var currentP = BATTLE_DATA.participants[BATTLE_DATA.currentTurn];
  sortParticipantsByInitiative(BATTLE_DATA.participants);
  if (currentP) { var ci = BATTLE_DATA.participants.indexOf(currentP); if (ci >= 0) BATTLE_DATA.currentTurn = ci; }
  if (window.AppLog) AppLog.action("battle", "инициатива " + (p.name || "?") + " → " + p.initiative);
  saveBattle();
  renderBattleTracker();
}
// Быстрый d20 из строки — реальный 3D-бросок + запись в общую историю (UX-5 quickRoll).
function battleRollD20(i) {
  var p = BATTLE_DATA.participants[i];
  if (!p) return;
  if (typeof quickRoll === "function") quickRoll({ label: p.name || "Бросок", sides: 20, mod: 0 });
}
function removeBattleParticipant(i) {
  var p = BATTLE_DATA.participants[i];
  if (!p) return;
  if (p.type === "self") { showToast("Себя нельзя убрать из\u00a0боя", "warn"); return; }
  var currentP = BATTLE_DATA.participants[BATTLE_DATA.currentTurn];
  BATTLE_DATA.participants.splice(i, 1);
  if (window.AppLog) AppLog.action("battle", "убран из\u00a0боя: " + (p.name || "?"));
  if (BATTLE_DATA.participants.length === 0) { endBattle(); return; }
  // Ход остаётся на текущем участнике (если это был он — на следующего по кругу).
  var ci = (currentP && currentP !== p) ? BATTLE_DATA.participants.indexOf(currentP) : -1;
  BATTLE_DATA.currentTurn = ci >= 0 ? ci : (i % BATTLE_DATA.participants.length);
  // АУД4-4 (H2): убран ходивший последним — ход переходит через границу раунда
  if (ci < 0 && i >= BATTLE_DATA.participants.length) _battleNewRound();
  if (ci < 0) _battleTurnStart();
  saveBattle();
  renderBattleTracker();
}


function setBattleStatus(i, val) {
  var p = BATTLE_DATA.participants[i];
  if (!p) return; // АУД4-4 (H11)
  p.status = val;
  if (window.AppLog) AppLog.action("battle", "статус " + (p.name || "?") + " → " + val);
  saveBattle(); renderBattleTracker();
}

// ── CAST-7b: применение урона каста к цели трекера боя ──────────────────────
// Пороги статуса по % ХП — те же, что getSelfStatusFromHP (единая шкала).
function _battleStatusFromHp(hp, hpMax) {
  if (!hpMax || hpMax <= 0) return null;
  var pct = Math.round((hp / hpMax) * 100);
  if (pct <= 0)  return "dead";
  if (pct <= 15) return "dying";
  if (pct <= 35) return "heavy";
  if (pct <= 60) return "wounded";
  return "healthy";
}
// АУД4-4 (H9): правка ХП участника обновляет статус по той же шкале
function _battleSyncHpStatus(p) {
  var st = _battleStatusFromHp(p.hp || 0, p.hpMax || 0);
  if (st) p.status = st;
  _battleFell(p);
}
// ХОД-5в: упал враг с «Меткой охотника» или «Сглазом» — чип снят, метка ждёт переноса
function _battleFell(p) {
  if ((p.hp || 0) > 0 || !p.debuffs) return;
  p.debuffs = p.debuffs.filter(function(db) {
    if (db.id !== "hunters_mark" && db.id !== "hex") return true;
    battleMarkDown(db.castId);
    return false;
  });
}
/** Чей сейчас ход: «раунд:id» — номер в списке сдвигается, когда павшего убирают */
function battleTurnAt() {
  var p = BATTLE_DATA.participants[BATTLE_DATA.currentTurn];
  return (BATTLE_DATA.round || 1) + ":" + (p && p.id != null ? p.id : BATTLE_DATA.currentTurn);
}
/** Цель метки упала; castId пуст — любая своя метка (врага в списке нет) */
function battleMarkDown(castId) {
  var char = getCurrentChar(), hit = false;
  ((char && char.activeSpellEffects) || []).forEach(function(i) {
    if (castId != null && String(i.id) !== String(castId)) return;
    if (!(i.effectIds || []).some(function(id) { return id === "hunters_mark" || id === "hex"; })) return;
    i.down = battleTurnAt();
    hit = true;
  });
  if (hit) saveToLocal();
  return hit;
}

// Экран выбора цели после броска урона (вызывается из _applyCastDamage,
// app-spells.js). Вне активного боя или без подходящих участников — бросок
// остаётся информационным (тихо выходим). Кандидаты — все не-«я» участники с
// полоской ХП (монстры/союзники/NPC с hpMax). При halfOnSave показываем
// переключатель «полный/половина» — выбранная величина применяется к цели.
var _castDamagePending = null;
function offerCastDamageToBattle(spellName, total, opts) {
  opts = opts || {};
  if (!BATTLE_DATA.active) return;
  var targets = BATTLE_DATA.participants
    .map(function(p, i) { return { p: p, i: i }; })
    .filter(function(x) { return x.p.type !== "self" && (x.p.type === "monster" || (x.p.hpMax || 0) > 0); });
  if (!targets.length) return;
  _castDamagePending = {
    spellName: spellName,
    full: Math.max(0, parseInt(total, 10) || 0),
    half: !!opts.half,
    save: !!(opts.save || opts.half),
    darts: opts.darts || null,
    say: opts.say || "",
    chosen: {}
  };
  if (opts.darts && targets.length === 1) _castDamagePending.chosen[targets[0].i] = opts.darts.length;
  _renderCastDamageModal(targets);
}

function _castDamageTargets() {
  return BATTLE_DATA.participants
    .map(function(p, i) { return { p: p, i: i }; })
    .filter(function(x) { return x.p.type !== "self" && (x.p.type === "monster" || (x.p.hpMax || 0) > 0); });
}

// chosen[i]: true — цель спаслась (половина или ноль), у стрел — их число
function _castDamageAmount(i) {
  var pend = _castDamagePending, v = pend && pend.chosen[i];
  if (!pend) return 0;
  if (!pend.darts) return v ? (pend.half ? Math.floor(pend.full / 2) : 0) : pend.full;
  var from = 0;
  _castDamageKeys().some(function(k) { if (k === +i) return true; from += pend.chosen[k]; return false; });
  return pend.darts.slice(from, from + (v || 0)).reduce(function(a, d) { return a + d; }, 0);
}
function _castDamageKeys() { return Object.keys(_castDamagePending.chosen).map(Number).sort(function(a, b) { return a - b; }); }
function _castDartsLeft() {
  var pend = _castDamagePending;
  return pend.darts.length - _castDamageKeys().reduce(function(a, k) { return a + pend.chosen[k]; }, 0);
}

function _renderCastDamageModal(targets) {
  var modal = $("cast-damage-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "cast-damage-modal";
    modal.className = "confirm-modal-overlay";
    modal.innerHTML =
      '<div class="confirm-modal-box cast-damage-box">' +
        '<button type="button" class="modal-close" onclick="closeCastDamageModal()" aria-label="Закрыть">✕</button>' +
        '<div class="confirm-modal-icon">' + dndIcoHtml("zap", 28) + '</div>' +
        '<div id="cast-damage-say" class="tr-hit is-say"></div>' +
        '<h4 id="cast-damage-title"></h4>' +
        '<p id="cast-damage-hint" class="cast-damage-hint"></p>' +
        '<div id="cast-damage-targets" class="cast-damage-targets"></div>' +
        '<div class="confirm-modal-btns">' +
          '<button class="confirm-btn-cancel" onclick="closeCastDamageModal()">Не\u00a0применять</button>' +
          '<button class="confirm-btn-ok" id="cast-damage-apply" onclick="applyCastDamageTargets()"></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", function(e) { if (e.target === modal) closeCastDamageModal(); });
  }
  var pend = _castDamagePending;
  $("cast-damage-title").textContent = "«" + (pend.spellName || "Заклинание") + "»: кому нанести урон?";
  // Окно закрывает стол с фразой мастеру, поэтому она повторена здесь
  var say = $("cast-damage-say");
  say.style.display = pend.say ? "" : "none";
  say.innerHTML = pend.say ? '<span class="tr-hit-k">Скажите мастеру</span><p class="tr-hit-say">«' + escapeHtml(pend.say) + '.»</p>' : "";
  // ХОД-5б: у каждой цели свой исход спасброска, стрелы раздаются по одной
  var left = pend.darts ? _castDartsLeft() : 0, hint = $("cast-damage-hint");
  hint.style.display = pend.darts || pend.save ? "" : "none";
  hint.textContent = pend.darts ? (left ? "Осталось стрел: " + left : "Все стрелы розданы") : pend.save ? "Отметьте, кого задело. Кто спасся, получит " + (pend.half ? "половину: " + Math.floor(pend.full / 2) : "ноль") : "";
  // AUD-14 (L32): несколько целей (урон по площади) — клик отмечает цель.
  var box = $("cast-damage-targets");
  var n = 0;
  box.innerHTML = targets.map(function(x) {
    var p = x.p;
    var on = pend.chosen.hasOwnProperty(x.i);
    if (on) n++;
    var hp = _battleParticipantHP(p);
    var amt = _castDamageAmount(x.i);
    var after = Math.max(0, (hp.hp || 0) - amt);
    var fcolor = getFactionColor(p.type);
    var row = '<button type="button" class="cast-damage-target' + (on ? " chosen" : "") + '"' + (pend.darts && !left ? " disabled" : "") + (pend.darts ? "" : ' aria-pressed="' + on + '"') + ' onclick="toggleCastDamageTarget(' + x.i + ')">' +
      '<span class="cdt-icon" style="background:color-mix(in srgb, ' + fcolor + ' 13%, transparent);color:' + fcolor + '">' + (p.icon || "🎭") + '</span>' +
      '<span class="cdt-name">' + escapeHtml(p.name || "?") + '</span>' +
      '<span class="cdt-hp">' + (hp.hp || 0) + ' → <b>' + after + '</b> / ' + (hp.hpMax || 0) + '</span>' +
      '<span class="cdt-mark">' + (!on ? "" : pend.darts ? "×" + pend.chosen[x.i] : "✓") + '</span>' +
    '</button>';
    if (pend.save) row += '<button type="button" class="cdt-side' + (pend.chosen[x.i] ? " is-on" : "") + '" aria-pressed="' + !!pend.chosen[x.i] + '" onclick="toggleCastDamageSaved(' + x.i + ')">Спасся</button>';
    if (pend.darts) row += '<button type="button" class="cdt-side" aria-label="Убрать стрелу"' + (on ? "" : " disabled") + ' onclick="toggleCastDamageTarget(' + x.i + ',-1)">−</button>';
    return '<div class="cast-damage-row">' + row + '</div>';
  }).join("");
  var applyBtn = $("cast-damage-apply");
  if (applyBtn) {
    applyBtn.textContent = "Нанести (" + n + ")";
    applyBtn.disabled = !n;
  }
  modal.classList.add("active");
}

function toggleCastDamageTarget(i, step) {
  var pend = _castDamagePending;
  if (!pend) return;
  var ch = pend.chosen;
  if (pend.darts) {
    if (!step && !_castDartsLeft()) return;
    ch[i] = (ch[i] || 0) + (step || 1);
    if (ch[i] <= 0) delete ch[i];
  }
  else if (!ch.hasOwnProperty(i)) ch[i] = false;
  else delete ch[i];
  _renderCastDamageModal(_castDamageTargets());
}

// «Спасся» отмечает и саму цель
function toggleCastDamageSaved(i) {
  var pend = _castDamagePending;
  if (!pend || !pend.save) return;
  pend.chosen[i] = !pend.chosen[i];
  _renderCastDamageModal(_castDamageTargets());
}

function _castDamageHit(i) {
  var p = BATTLE_DATA.participants[i];
  if (!p) return null;
  var amount = _castDamageAmount(i);
  var before = (p.hp != null) ? p.hp : 0;
  p.hp = Math.max(0, before - amount);
  var st = _battleStatusFromHp(p.hp, p.hpMax);
  if (st) p.status = st;
  _battleFell(p);
  if (window.AppLog) AppLog.action("battle", "«" + _castDamagePending.spellName + "»: −" + amount + " ХП " + (p.name || "?") +
    " (" + before + "→" + p.hp + ")" + (p.hp <= 0 ? " — повержен(а)" : ""));
  return (p.name || "Цель") + ": −" + amount + (p.hp <= 0 ? " (повержен!)" : " → " + p.hp);
}

function applyCastDamageToTarget(i) {
  if (!_castDamagePending) { closeCastDamageModal(); return; }
  var line = _castDamageHit(i);
  if (!line) { closeCastDamageModal(); return; }
  showToast("💥 " + line + " ХП", "info");
  closeCastDamageModal();
  saveBattle();
  renderBattleTracker();
}

function applyCastDamageTargets() {
  var pend = _castDamagePending;
  if (!pend) return;
  var lines = Object.keys(pend.chosen).map(function(k) { return _castDamageHit(+k); }).filter(Boolean);
  if (lines.length) showToast("💥 " + lines.join(" · "), "info");
  closeCastDamageModal();
  saveBattle();
  renderBattleTracker();
}

function closeCastDamageModal() {
  var modal = $("cast-damage-modal");
  if (modal) modal.classList.remove("active");
  _castDamagePending = null;
}

// AUD-14 (L14): цель лечения. В бою — выбор «я» и/или участников с полоской ХП
// (массовое лечение — несколько целей), вне боя или без кандидатов — себе.
var _castHealPending = null;
// ХОД-11: врагов не лечат; союзник без записанных хитов остаётся — про него лист скажет фразой
function _castHealTargets() {
  return BATTLE_DATA.participants
    .map(function(p, i) { return { p: p, i: i }; })
    .filter(function(x) { return x.p.type !== "self" && x.p.type !== "monster"; });
}

function offerCastHealToBattle(spellName, total) {
  var amount = Math.max(0, parseInt(total, 10) || 0);
  var targets = BATTLE_DATA.active ? _castHealTargets() : [];
  // ХОД-5б: в бою с листа спрашиваем всегда: лечить могут и того, кого нет в списке
  var turn = typeof sheet2InTurn === "function" && sheet2InTurn(getCurrentChar());
  if (!targets.length && !turn) { if (typeof quickHP === "function") quickHP(amount, spellName); return; }
  _castHealPending = { spellName: spellName, amount: amount, turn: turn, chosen: turn ? {} : { "-1": true } };
  _renderCastHealModal();
}

function _renderCastHealModal() {
  var modal = $("cast-heal-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "cast-heal-modal";
    modal.className = "confirm-modal-overlay";
    modal.innerHTML =
      '<div class="confirm-modal-box cast-damage-box">' +
        '<button type="button" class="modal-close" onclick="closeCastHealModal()" aria-label="Закрыть">✕</button>' +
        '<div class="confirm-modal-icon">' + dndIcoHtml("heart", 28) + '</div>' +
        '<h4 id="cast-heal-title"></h4>' +
        '<div id="cast-heal-targets" class="cast-damage-targets"></div>' +
        '<div class="confirm-modal-btns">' +
          '<button class="confirm-btn-cancel" onclick="closeCastHealModal()">Не\u00a0применять</button>' +
          '<button class="confirm-btn-ok confirm-btn-ok--safe" id="cast-heal-apply" onclick="applyCastHealTargets()"></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", function(e) { if (e.target === modal) closeCastHealModal(); });
  }
  var pend = _castHealPending;
  $("cast-heal-title").textContent = pend.turn ? "«" + pend.spellName + "», лечение " + pend.amount + ". Кому?" : "«" + pend.spellName + "»: кого лечить на " + pend.amount + "?";
  var char = getCurrentChar();
  var rows = [{ i: -1, p: { name: (char && char.name) || "Я", icon: "🧙", type: "self" } }].concat(_castHealTargets());
  if (pend.turn) rows.push({ i: -2, p: { name: "Другому, его нет в\u00a0списке", icon: "🤝", type: "ally" } });
  var n = 0;
  $("cast-heal-targets").innerHTML = rows.map(function(x) {
    var p = x.p;
    var on = pend.chosen.hasOwnProperty(x.i);
    if (on) n++;
    var hp = _battleParticipantHP(p);
    var after = Math.min(hp.hpMax || 0, (hp.hp || 0) + pend.amount);
    var fcolor = getFactionColor(p.type);
    return '<button type="button" class="cast-damage-target' + (on ? " chosen" : "") + '" onclick="toggleCastHealTarget(' + x.i + ')">' +
      '<span class="cdt-icon" style="background:color-mix(in srgb, ' + fcolor + ' 13%, transparent);color:' + fcolor + '">' + (p.icon || "🎭") + '</span>' +
      '<span class="cdt-name">' + escapeHtml(p.name || "?") + '</span>' +
      (x.i === -2 ? "" : x.i >= 0 && !(p.hpMax > 0) ? '<span class="cdt-hp">хиты у\u00a0мастера</span>' : '<span class="cdt-hp">' + (hp.hp || 0) + ' → <b>' + after + '</b> / ' + (hp.hpMax || 0) + '</span>') +
      '<span class="cdt-mark">' + (on ? "✓" : "") + '</span>' +
    '</button>';
  }).join("");
  var applyBtn = $("cast-heal-apply");
  applyBtn.textContent = "Лечить (" + n + ")";
  applyBtn.disabled = !n;
  modal.classList.add("active");
}

function toggleCastHealTarget(i) {
  var pend = _castHealPending;
  if (!pend) return;
  if (pend.chosen.hasOwnProperty(i)) delete pend.chosen[i]; else pend.chosen[i] = true;
  _renderCastHealModal();
}

function applyCastHealTargets() {
  var pend = _castHealPending;
  if (!pend) return;
  var names = [], who = [], said = [];
  Object.keys(pend.chosen).forEach(function(k) {
    var i = +k;
    if (i === -2) { who.push(""); return; }
    if (i === -1) { if (typeof quickHP === "function") quickHP(pend.amount, pend.spellName); return; }
    var p = BATTLE_DATA.participants[i];
    if (!p) return;
    if (!(p.hpMax > 0)) { who.unshift(p.name || "?"); said.push(p.name || "?"); return; }
    var before = p.hp || 0;
    p.hp = Math.min(p.hpMax || 0, before + pend.amount);
    var st = _battleStatusFromHp(p.hp, p.hpMax);
    if (st) p.status = st;
    names.push((p.name || "?") + " → " + p.hp);
    who.unshift(p.name || "?");
    if (window.AppLog) AppLog.action("battle", "«" + pend.spellName + "»: +" + (p.hp - before) + " ХП " + (p.name || "?") + " (" + before + "→" + p.hp + ")");
  });
  if (names.length) showToast("💚 " + names.join(" · "), "success");
  closeCastHealModal();
  saveBattle();
  renderBattleTracker();
  if (pend.turn && who.length) sheet2SpellSay(getCurrentChar(), rulesHealSay(pend.amount, who));
  else if (said.length) showToast("Скажите мастеру: «" + rulesHealSay(pend.amount, said) + "»", "info");
}

function closeCastHealModal() {
  var modal = $("cast-heal-modal");
  if (modal) modal.classList.remove("active");
  _castHealPending = null;
}

// ── CAST-10: дебаффы чипом на участнике трекера ─────────────────────────────
// Слой «эффект на цели»: до CAST-10 каст мог повесить карточку EFFECTS_DATA
// только на СЕБЯ, поэтому «кто под Порчой» игрок держал в голове. Теперь
// участник боя получает p.debuffs — массив чипов; таймер и связь с
// концентрацией живут в экземпляре каста (char.activeSpellEffects), чип держит
// только castId и читает остаток ⏳ живьём. Так тик раундов, конец концентрации
// и отдых снимают чипы сами, без второго таймера.
// p.debuffs уезжает в localStorage вместе с BATTLE_DATA (saveBattle) — схему
// персонажа не трогаем, старые бои просто приходят без поля.
var _castDebuffPending = null;
var _SAVE_LABELS_BATTLE = { str: "СИЛ", dex: "ЛОВ", con: "ТЕЛ", int: "ИНТ", wis: "МУД", cha: "ХАР" };

// Кандидаты — все участники, кроме «я» (дебафф на себя бессмысленен, а карточка
// на листе для этого уже есть). ХП не требуем: пометить можно и союзника/NPC
// без полоски.
function _castDebuffTargets() {
  return BATTLE_DATA.participants
    .map(function(p, i) { return { p: p, i: i }; })
    .filter(function(x) { return x.p.type !== "self"; });
}

function offerCastDebuffToBattle(spellName, dbf, opts) {
  opts = opts || {};
  if (!BATTLE_DATA.active || !dbf) return;
  var targets = _castDebuffTargets();
  if (!targets.length) return;
  _castDebuffPending = {
    spellName: spellName,
    dbf: dbf,
    castId: opts.castId != null ? opts.castId : null,
    variantName: opts.variantName || null,
    max: Math.max(1, parseInt(opts.maxTargets, 10) || 1),
    chosen: []
  };
  _renderCastDebuffModal(targets);
}

function _renderCastDebuffModal(targets) {
  var modal = $("cast-debuff-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "cast-debuff-modal";
    modal.className = "confirm-modal-overlay";
    modal.innerHTML =
      '<div class="confirm-modal-box cast-debuff-box">' +
        '<button type="button" class="modal-close" onclick="closeCastDebuffModal()" aria-label="Закрыть">✕</button>' +
        '<div class="confirm-modal-icon">' + dndIcoHtml("target", 28) + '</div>' +
        '<h4 id="cast-debuff-title"></h4>' +
        '<div id="cast-debuff-hint" class="cast-debuff-hint"></div>' +
        '<div id="cast-debuff-targets" class="cast-debuff-targets"></div>' +
        '<div class="confirm-modal-btns">' +
          '<button class="confirm-btn-cancel" onclick="closeCastDebuffModal()">Не\u00a0отмечать</button>' +
          '<button class="confirm-btn-ok" id="cast-debuff-apply" onclick="applyCastDebuffTargets()"></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", function(e) { if (e.target === modal) closeCastDebuffModal(); });
  }
  var pend = _castDebuffPending;
  var single = pend.max === 1;
  $("cast-debuff-title").textContent = "«" + pend.spellName + "»: на\u00a0кого повесить?";
  var hintEl = $("cast-debuff-hint");
  var saveNote = pend.dbf.save
    ? "Спасбросок " + (_SAVE_LABELS_BATTLE[pend.dbf.save] || String(pend.dbf.save).toUpperCase()) +
      " — отмечайте только провалившихся. "
    : "";
  hintEl.textContent = saveNote + (pend.dbf.hint || "") +
    (single ? "" : " · Целей: до " + pend.max);
  // Одна цель — клик применяет сразу (как пикер урона CAST-7b); несколько —
  // отмечаем переключением и подтверждаем кнопкой.
  var box = $("cast-debuff-targets");
  box.innerHTML = targets.map(function(x) {
    var p = x.p;
    var on = pend.chosen.indexOf(x.i) !== -1;
    var fcolor = getFactionColor(p.type);
    var has = (p.debuffs || []).some(function(db) { return db.spellName === pend.spellName; });
    return '<button type="button" class="cast-debuff-target' + (on ? " chosen" : "") + '"' +
      ' onclick="' + (single ? "pickCastDebuffTarget(" : "toggleCastDebuffTarget(") + x.i + ')">' +
      '<span class="cdb-icon" style="--row-c:' + fcolor + '" aria-hidden="true"></span>' +
      '<span class="cdb-name">' + escapeHtml(p.name || "?") + '</span>' +
      (has ? '<span class="cdb-note">уже отмечен</span>' : '') +
      (single ? '' : '<span class="cdb-mark">' + (on ? "✓" : "") + '</span>') +
    '</button>';
  }).join("");
  var applyBtn = $("cast-debuff-apply");
  if (applyBtn) {
    applyBtn.style.display = single ? "none" : "";
    applyBtn.textContent = "Отметить (" + pend.chosen.length + "/" + pend.max + ")";
    applyBtn.disabled = !pend.chosen.length;
  }
  modal.classList.add("active");
}

function toggleCastDebuffTarget(i) {
  var pend = _castDebuffPending;
  if (!pend) return;
  var at = pend.chosen.indexOf(i);
  if (at !== -1) pend.chosen.splice(at, 1);
  else if (pend.chosen.length < pend.max) pend.chosen.push(i);
  else { showToast("Целей уже " + pend.max + " — снимите отметку с\u00a0другой", "warn"); return; }
  _renderCastDebuffModal(_castDebuffTargets());
}

function pickCastDebuffTarget(i) {
  var pend = _castDebuffPending;
  if (!pend) return;
  pend.chosen = [i];
  applyCastDebuffTargets();
}

// Чип с одним и тем же заклинанием не дублируется: повторная отметка той же
// цели обновляет запись (новый castId — свежий таймер).
function applyCastDebuffTargets() {
  var pend = _castDebuffPending;
  if (!pend || !pend.chosen.length) { closeCastDebuffModal(); return; }
  var names = [];
  pend.chosen.forEach(function(i) {
    var p = BATTLE_DATA.participants[i];
    if (!p) return;
    if (!p.debuffs) p.debuffs = [];
    p.debuffs = p.debuffs.filter(function(db) { return db.spellName !== pend.spellName; });
    p.debuffs.push({
      id: pend.dbf.id || pend.spellName,
      spellName: pend.spellName,
      name: pend.dbf.name || pend.spellName,
      icon: pend.dbf.icon || "✨",
      color: pend.dbf.color || null,
      hint: pend.dbf.hint || "",
      castId: pend.castId,
      variantName: pend.variantName || null
    });
    names.push(p.name || "?");
  });
  if (window.AppLog) AppLog.action("battle", "«" + pend.spellName + "» наложено: " + names.join(", "));
  showToast("🎯 «" + pend.spellName + "» → " + names.join(", "), "success");
  closeCastDebuffModal();
  saveBattle();
  renderBattleTracker();
}

function closeCastDebuffModal() {
  var modal = $("cast-debuff-modal");
  if (modal) modal.classList.remove("active");
  _castDebuffPending = null;
}

// Чипы дебаффов в строке участника. Остаток ⏳ берём у экземпляра каста по
// castId (единственный источник таймера); если персонажа переключили и
// экземпляра нет — чип живёт дальше, но без остатка. Клик снимает чип вручную.
function _battleDebuffChips(p, pi) {
  if (!p || !p.debuffs || !p.debuffs.length) return "";
  var char = (typeof getCurrentChar === "function" && currentId) ? getCurrentChar() : null;
  var insts = (char && char.activeSpellEffects) || [];
  return '<div class="tracker-debuffs">' + p.debuffs.map(function(db, k) {
    var inst = insts.find(function(x) { return db.castId != null && String(x.id) === String(db.castId); });
    var left = (inst && inst.roundsLeft != null) ? " ⏳" + inst.roundsLeft : "";
    var label = db.variantName || db.name || db.spellName;
    var title = db.spellName + (db.hint ? " — " + db.hint : "") + " · нажмите, чтобы снять";
    return '<button type="button" class="debuff-chip"' +
      (db.color ? ' style="--dbc:' + db.color + '"' : '') +
      ' onclick="removeBattleDebuff(' + pi + ',' + k + ')" title="' + escapeHtml(title) + '">' +
      (db.icon || "✨") + " " + escapeHtml(label) + left +
    '</button>';
  }).join("") + '</div>';
}

function removeBattleDebuff(pi, k) {
  var p = BATTLE_DATA.participants[pi];
  if (!p || !p.debuffs || !p.debuffs[k]) return;
  var db = p.debuffs.splice(k, 1)[0];
  if (window.AppLog) AppLog.action("battle", "«" + db.spellName + "» снято с " + (p.name || "?"));
  showToast("✖ «" + db.spellName + "» снято с " + (p.name || "цели"), "info");
  saveBattle();
  renderBattleTracker();
}

// Зовётся из removeCastEffectsForSpell (app-combat.js): конец/смена
// концентрации, истечение раунда, ручное снятие карточки — чипы уходят вместе
// с экземпляром. Возвращает true, если что-то сняли.
function removeBattleDebuffsForSpell(spellName) {
  if (!BATTLE_DATA || !BATTLE_DATA.participants || !BATTLE_DATA.participants.length) return false;
  var touched = false;
  BATTLE_DATA.participants.forEach(function(p) {
    if (!p.debuffs || !p.debuffs.length) return;
    var kept = p.debuffs.filter(function(db) { return db.spellName !== spellName; });
    if (kept.length === p.debuffs.length) return;
    p.debuffs = kept;
    touched = true;
  });
  if (touched) { saveBattle(); renderBattleTracker(); }
  return touched;
}

// Длинный отдых (clearAllCastEffects, app-combat.js) — снимаем всё разом.
function clearAllBattleDebuffs() {
  if (!BATTLE_DATA || !BATTLE_DATA.participants) return;
  BATTLE_DATA.participants.forEach(function(p) { if (p.debuffs) p.debuffs = []; });
  saveBattle();
}
function _logTurn() {
  if (!window.AppLog) return;
  var p = BATTLE_DATA.participants[BATTLE_DATA.currentTurn];
  AppLog.action("battle", "ход → " + ((p && p.name) || "?") + " (" + (BATTLE_DATA.currentTurn + 1) + "/" + BATTLE_DATA.participants.length + ")");
}
// Новый раунд. АУД4-4 (H3): эффекты тикают только в раунде, которого ещё не было
// (после «Назад» через границу повторный переход вперёд их не тикает).
function _battleNewRound() {
  BATTLE_DATA.round = (BATTLE_DATA.round || 1) + 1;
  if (window.AppLog) AppLog.action("battle", "раунд " + BATTLE_DATA.round);
  if (BATTLE_DATA.round > (BATTLE_DATA.maxRound || 1)) {
    BATTLE_DATA.maxRound = BATTLE_DATA.round;
    tickCastEffectsRound();
  }
}
function _battleTurnStart() {
  var cur = BATTLE_DATA.participants[BATTLE_DATA.currentTurn];
  // PLAY-2: ход вернулся к своему персонажу — действие, бонусное и реакция снова доступны.
  // БОЙ-7: «раз в ход» считается по любому ходу (Скрытая атака возможна и реакцией в чужой)
  if (cur && cur.type === "self") BATTLE_DATA.economy = null;
  else if (BATTLE_DATA.economy) { BATTLE_DATA.economy.once = {}; delete BATTLE_DATA.economy.pend; }
  _turnEffectsEnd(cur);
  _turnResourcesBack();
}
// ХОД-3: эффекты умений «до начала» и «до конца вашего хода» (поле turn в EFFECTS_DATA)
function _turnEffectsEnd(cur) {
  var char = getCurrentChar();
  if (!char) return;
  var mine = !!(cur && cur.type === "self" && cur.id === "self_" + char.id);
  rulesActiveEffects(char).forEach(function(e) { if (e.turn && (mine || e.turn === "end")) toggleEffect(e.id); });
}
function nextTurn() {
  _battleTurnFlip();
  BATTLE_DATA.currentTurn = (BATTLE_DATA.currentTurn + 1) % BATTLE_DATA.participants.length;
  // CAST-2: wrap по кругу инициативы = новый раунд → тик длительностей кастов
  if (BATTLE_DATA.currentTurn === 0) _battleNewRound();
  _battleTurnStart();
  _logTurn(); saveBattle(); renderBattleTracker();
}
// ХОД-8: в одиночном бою список участников не знает, чей ход, — BATTLE_DATA.wait: "init" — до первого хода, 1 — ходят другие
function _battleTurnFlip() {
  delete BATTLE_DATA.wait;
  if (BATTLE_DATA.economy) { delete BATTLE_DATA.economy.foe; delete BATTLE_DATA.economy.ev; }
  if (BATTLE_DATA.ask) delete BATTLE_DATA.ask.beyond;
}
function battleTurnBegin() {
  if (BATTLE_DATA.wait !== "init") return nextTurn();
  _battleTurnFlip();
  BATTLE_DATA.economy = null;
  _logTurn(); saveBattle(); renderBattleTracker();
}
function battleTurnEnd() {
  if (BATTLE_DATA.participants.length !== 1) return nextTurn();
  var e = battleEco();
  BATTLE_DATA.wait = 1;
  e.once = {};
  ["pend", "say", "plan", "lead", "made", "foe", "ev", "roll", "rip"].forEach(function(k) { delete e[k]; });
  _turnEffectsEnd(null);
  _turnResourcesBack();
  if (window.AppLog) AppLog.action("battle", "ход закончен, раунд " + (BATTLE_DATA.round || 1));
  saveBattle(); renderBattleTracker();
}
// Ресурсы «каждый ход» (Скрытая атака) возвращаются вместе с отметками
function _turnResourcesBack() {
  var char = getCurrentChar(), defs = char && char.resources && typeof getCharResourceDefs === "function" ? getCharResourceDefs(char) : null;
  if (!defs) return;
  var back = defs.resources.filter(function(r) { return r.restoreOn === "turn" && char.resources[r.id]; });
  back.forEach(function(r) { char.resources[r.id] = 0; });
  if (back.length && typeof renderClassResources === "function") renderClassResources();
}
// Отметки хода; null в BATTLE_DATA — всё свободно
function battleEco() {
  if (!BATTLE_DATA.economy) BATTLE_DATA.economy = {};
  return BATTLE_DATA.economy;
}
function battleTurnOnce(keys) {
  if (!BATTLE_DATA.active) return;
  var e = battleEco();
  if (!e.once) e.once = {};
  keys.forEach(function(k) { e.once[k] = 1; });
  saveBattle();
}
function toggleBattleEconomy(key) {
  var e = battleEco();
  if (e[key]) { rulesTurnRestore(e, key); rulesTurnUncast(e, key); rulesTurnUndash(e, key); } else rulesTurnSpend(e, key);
  saveBattle(); renderBattleTracker();
}
function prevTurn() {
  _battleTurnFlip();
  // CAST-2: шаг назад через границу раунда откатывает счётчик (не ниже 1),
  // но истёкшие эффекты не оживляет и roundsLeft не возвращает
  if (BATTLE_DATA.currentTurn === 0) BATTLE_DATA.round = Math.max(1, (BATTLE_DATA.round || 1) - 1);
  BATTLE_DATA.currentTurn = (BATTLE_DATA.currentTurn - 1 + BATTLE_DATA.participants.length) % BATTLE_DATA.participants.length;
  _logTurn(); saveBattle(); renderBattleTracker();
}
// CAST-2: тик на смене раунда — декремент roundsLeft эффектов каста текущего
// персонажа; на нуле — экспирация (карточки снимает removeCastEffectsForSpell
// с рефкаунтом, концентрация истёкшего заклинания гаснет). Часовые и дольше
// (roundsLeft == null) не тикают — истекают на отдыхе или вручную.
function tickCastEffectsRound(count) {
  // count — сколько раундов пройдёт за раз (кнопка «Минута» = 10). По умолчанию 1
  // (бой зовёт без аргумента на смене раунда — полная обратная совместимость).
  var n = (typeof count === "number" && count > 0) ? Math.floor(count) : 1;
  var char = (typeof getCurrentChar === "function" && currentId) ? getCurrentChar() : null;
  if (!char || !char.activeSpellEffects || !char.activeSpellEffects.length) return;
  var expired = [];
  var ticked = false;
  char.activeSpellEffects.forEach(function(inst) {
    if (inst.roundsLeft == null) return;
    ticked = true;
    inst.roundsLeft -= n;
    if (inst.roundsLeft <= 0) expired.push(inst);
  });
  if (!ticked) return;
  expired.forEach(function(inst) {
    removeCastEffectsForSpell(char, inst.spellName, "длительность истекла");
    if (char.concentration === inst.spellName) {
      char.concentration = null;
      char.concentrationData = null;
      if (typeof updateConcentrationDisplay === "function") updateConcentrationDisplay();
    }
    showToast("⏳ «" + inst.spellName + "» — эффект истёк", "info");
  });
  if (!expired.length && typeof renderEffectsGrid === "function") renderEffectsGrid();
  if (typeof updateSpellActiveBadges === "function") updateSpellActiveBadges(); // CAST-6: остаток ⏳ на карточках
  saveToLocal();
}
function endBattle() {
  if (window.AppLog) AppLog.action("battle", "бой завершён");
  _turnEffectsEnd({ type: "self", id: "self_" + currentId });
  ((getCurrentChar() || {}).activeSpellEffects || []).forEach(function(i) { if (i.down) i.down = 1; }); // раунды нового боя начнутся заново
  BATTLE_DATA = { active: false, participants: [], currentTurn: 0, round: 1 };
  saveBattle();
  $("battle-setup-screen").classList.remove("hidden");
  $("battle-tracker-screen").classList.add("hidden");
  buildBattleSetupList();
  renderBattleSetup();
}


// ── DM-3: шпаргалка мастера — экран-справочник из вкладки «Мир» ──
// Редакция — по персонажу: состояния и истощение берутся из edData(char).CONDITIONS,
// остальные тексты — DM_REF_TEXT['2014'], у '2024' переопределены только отличия.
var DM_REF_TEXT = {
  '2014': {
    act: [
      ["Атака", "Одна атака оружием или\u00a0безоружный удар. С\u00a0дополнительной атакой ударов больше, и\u00a0между ними можно двигаться."],
      ["Сотворение заклинания", "Заклинание со\u00a0временем накладывания «1 действие». Если в\u00a0этот ход вы накладываете заклинание бонусным действием, действием можно сотворить только заговор."],
      ["Рывок", "До\u00a0конца хода у\u00a0вас есть дополнительное перемещение, равное вашей скорости с\u00a0учётом всех изменений."],
      ["Отход", "До\u00a0конца хода ваше перемещение не\u00a0провоцирует атак."],
      ["Уклонение", "До\u00a0начала вашего следующего хода атаки по\u00a0вам идут с\u00a0помехой, если вы видите нападающего, а\u00a0спасброски Ловкости вы делаете с\u00a0преимуществом. Пропадает, если вы недееспособны или\u00a0ваша скорость стала 0."],
      ["Помощь", "Союзник получает преимущество на\u00a0следующую проверку в\u00a0деле, с\u00a0которым вы помогаете. Либо вы отвлекаете врага в\u00a05\u00a0фт от\u00a0себя: первая атака союзника по\u00a0нему идёт с\u00a0преимуществом. Действует до\u00a0начала вашего следующего хода."],
      ["Засада", "Проверка Ловкости (Скрытность) против пассивной Внимательности врагов или\u00a0проверки того, кто вас ищет. Нельзя спрятаться от\u00a0того, кто вас ясно видит. Пока вас не\u00a0видят, ваши атаки идут с\u00a0преимуществом, но\u00a0атака выдаёт ваше место."],
      ["Подготовка", "Назовите условие и\u00a0ответ: действие или\u00a0перемещение до\u00a0вашей скорости. Если условие сработает до\u00a0начала вашего следующего хода, выполните ответ реакцией. Заклинание годится только со\u00a0временем «1 действие»: ячейка тратится сразу, до\u00a0ответа нужна концентрация."],
      ["Поиск", "Проверка Мудрости (Внимательность) или\u00a0Интеллекта (Анализ), чтобы что-то найти."],
      ["Использование предмета", "Для\u00a0предмета, которому нужно действие: выпить зелье, применить набор целителя. Также для\u00a0второго взаимодействия с\u00a0предметом за\u00a0ход."]
    ],
    instead: [
      ["Захват", "Нужна свободная рука, цель не\u00a0больше чем на\u00a0один размер крупнее вас. Ваша Атлетика против Атлетики или\u00a0Акробатики цели, она выбирает сама. При\u00a0успехе её скорость 0, а\u00a0вырываться она может своим действием."],
      ["Толчок", "Цель не\u00a0больше чем на\u00a0один размер крупнее вас. Ваша Атлетика против Атлетики или\u00a0Акробатики цели. При\u00a0успехе вы сбиваете её с\u00a0ног или\u00a0отталкиваете на\u00a05\u00a0фт."]
    ],
    bonus: [
      ["Умение или\u00a0заклинание", "Бонусное действие есть, только если его прямо даёт умение или\u00a0заклинание. Когда им пользоваться в\u00a0свой ход, решаете вы."],
      ["Бой двумя оружиями", "Действием «Атака» вы ударили лёгким рукопашным оружием в\u00a0одной руке: можно атаковать другим лёгким рукопашным оружием из\u00a0второй руки, метательное можно метнуть. Модификатор характеристики к\u00a0этому урону не\u00a0добавляется, если он не\u00a0отрицательный."]
    ],
    react: [
      ["Провоцированная атака", "Враг, которого вы видите, выходит из\u00a0вашей досягаемости: одна рукопашная атака по\u00a0нему. Отход, телепортация и\u00a0перемещение не\u00a0своими силами её не\u00a0вызывают."],
      ["Подготовленное действие", "Сработало условие, которое вы назвали действием «Подготовка». Можно и\u00a0не\u00a0отвечать на\u00a0него."],
      ["Умение или\u00a0заклинание", "Например, «Щит» при\u00a0попадании по\u00a0вам или\u00a0«Падение пёрышком» при\u00a0падении. В\u00a0описании указано, на\u00a0что именно можно ответить."]
    ],
    move: [
      ["Лазание и\u00a0плавание", "Каждый фут стоит ещё один фут перемещения, на\u00a0труднопроходимой местности ещё два. Доплаты нет со\u00a0скоростью лазания или\u00a0плавания либо с\u00a0умением, которое её отменяет."],
      ["Ползание", "Так двигаются, пока лежат ничком. Каждый фут стоит ещё один фут перемещения, на\u00a0труднопроходимой местности ещё два."],
      ["Встать", "Стоит половину вашей скорости, с\u00a0чертой «Атлетичный» 5\u00a0фт. Нельзя, если перемещения осталось меньше или\u00a0скорость 0."]
    ],
    free: [
      ["Упасть ничком", "Не\u00a0тратит ни\u00a0действия, ни\u00a0перемещения."],
      ["Короткая фраза", "Несколько слов или\u00a0жест в\u00a0свой ход."],
      ["Предмет", "Одно взаимодействие за\u00a0ход вместе с\u00a0перемещением или\u00a0действием: достать или\u00a0убрать оружие, открыть дверь, поднять упавшее. Второе уже требует действия."]
    ],
    exhaustNote: "Эффекты степеней складываются. Длинный отдых с\u00a0едой и\u00a0питьём снижает истощение на\u00a01 степень.",
    cover: [
      ["Половинное укрытие", "+2 к\u00a0КД и\u00a0спасброскам Ловкости. Препятствие закрывает не\u00a0меньше половины тела."],
      ["Укрытие на три четверти", "+5 к\u00a0КД и\u00a0спасброскам Ловкости. Препятствие закрывает около трёх четвертей тела."],
      ["Полное укрытие", "Цель полностью закрыта: её нельзя напрямую сделать целью атаки или\u00a0заклинания, но\u00a0может задеть область."]
    ],
    falling: [
      ["Падение", "1к6 дробящего урона за\u00a0каждые 3\u00a0м падения, максимум 20к6. Получивший урон приземляется сбитым с\u00a0ног."]
    ],
    suffocation: [
      ["Задержка дыхания", "1 + модификатор Телосложения минут, минимум 30 секунд."],
      ["Без воздуха", "Существо живёт число раундов, равное модификатору Телосложения (минимум 1). В\u00a0начале следующего хода хиты падают до\u00a00, существо при\u00a0смерти и\u00a0не может восстановить хиты или\u00a0стабилизироваться, пока не\u00a0задышит."]
    ],
    dc: [
      ["Очень лёгкая", "5"], ["Лёгкая", "10"], ["Средняя", "15"],
      ["Сложная", "20"], ["Очень сложная", "25"], ["Практически невозможная", "30"]
    ],
    light: [
      ["Яркий свет", "Обычное зрение."],
      ["Тусклый свет", "Слабо заслонённая местность (как лёгкий туман, умеренная листва): помеха на\u00a0проверки Мудрости (Внимательность), основанные на\u00a0зрении."],
      ["Тьма", "Сильно заслонённая местность (как густой туман, плотная листва): существо в\u00a0ней фактически ослеплено."],
      ["Тёмное зрение", "В\u00a0пределах радиуса тусклый свет — как яркий, тьма — как тусклый свет. Цвета в\u00a0темноте не\u00a0различаются, только оттенки серого."],
      ["Слепое зрение", "В\u00a0пределах радиуса существо воспринимает окружение без\u00a0помощи зрения."],
      ["Истинное зрение", "В\u00a0пределах радиуса видит в\u00a0обычной и\u00a0магической тьме, видит невидимых существ и\u00a0предметы, распознаёт иллюзии и\u00a0истинный облик, видит Эфирный план."]
    ],
    travel: [
      ["Быстрый · 120 м/мин · 4 мили/ч · 30 миль/день", "−5 к\u00a0пассивной Мудрости (Внимательность)."],
      ["Нормальный · 90 м/мин · 3 мили/ч · 24 мили/день", "Без\u00a0особенностей."],
      ["Медленный · 60 м/мин · 2 мили/ч · 18 миль/день", "Можно передвигаться скрытно."],
      ["Форсированный марш", "После 8 часов пути в\u00a0конце каждого часа — спасбросок Телосложения СЛ 10 + 1 за\u00a0каждый час сверх 8; провал — 1 степень истощения."]
    ]
  },
  '2024': {
    act: [
      ["Атака", "Одна атака оружием или\u00a0безоружный удар. С\u00a0каждой атакой этого действия можно достать или\u00a0убрать одно оружие. Если атак несколько, между ними можно двигаться."],
      ["Магия", "Заклинание со\u00a0временем накладывания «действие», магический предмет или\u00a0магическое умение. За\u00a0ход можно потратить ячейку только на\u00a0одно заклинание."],
      ["Рывок", "До\u00a0конца хода у\u00a0вас есть дополнительное перемещение, равное вашей скорости с\u00a0учётом всех изменений."],
      ["Отход", "До\u00a0конца хода ваше перемещение не\u00a0провоцирует атак."],
      ["Уклонение", "До\u00a0начала вашего следующего хода атаки по\u00a0вам идут с\u00a0помехой, если вы видите нападающего, а\u00a0спасброски Ловкости вы делаете с\u00a0преимуществом. Пропадает, если вы недееспособны или\u00a0ваша скорость стала 0."],
      ["Помощь", "Союзник получает преимущество на\u00a0следующую проверку с\u00a0навыком или\u00a0инструментом, которым вы владеете. Либо вы отвлекаете врага в\u00a05\u00a0фт от\u00a0себя: следующая атака союзника по\u00a0нему идёт с\u00a0преимуществом. Действует до\u00a0начала вашего следующего хода."],
      ["Засада", "Проверка Ловкости (Скрытность) СЛ 15. Нужно быть в\u00a0сильно заслонённой местности либо за\u00a0укрытием на\u00a0три четверти или\u00a0полным, и\u00a0вне поля зрения врагов. При\u00a0успехе вы невидимы, пока не\u00a0нашумите, не\u00a0атакуете, не\u00a0сотворите заклинание с\u00a0вербальным компонентом или\u00a0вас не\u00a0найдут."],
      ["Подготовка", "Назовите условие и\u00a0ответ: действие или\u00a0перемещение до\u00a0вашей скорости. Если условие сработает до\u00a0начала вашего следующего хода, выполните ответ реакцией. Заклинание годится только со\u00a0временем «1 действие»: ячейка тратится сразу, до\u00a0ответа нужна концентрация."],
      ["Поиск", "Проверка Мудрости: Внимательность, Проницательность, Медицина или\u00a0Выживание."],
      ["Изучение", "Проверка Интеллекта, чтобы вспомнить или\u00a0понять: Магия, История, Анализ, Природа или\u00a0Религия."],
      ["Влияние", "Вы уговариваете, обманываете, запугиваете или\u00a0развлекаете существо. Если оно колеблется, нужна проверка Харизмы или\u00a0Мудрости (Уход за\u00a0животными), СЛ 15 или\u00a0Интеллект существа, если он выше. После провала так же можно попробовать через 24 часа."],
      ["Использование", "Немагический предмет, которому нужно действие. Также для\u00a0второго взаимодействия с\u00a0предметом за\u00a0ход."]
    ],
    instead: [
      ["Захват", "Это вариант безоружного удара. Нужна свободная рука, цель не\u00a0больше чем на\u00a0один размер крупнее вас. Она делает спасбросок Силы или\u00a0Ловкости на\u00a0выбор, СЛ 8 + ваш модификатор Силы + бонус мастерства. При\u00a0провале она схвачена, её скорость 0. Вырваться можно действием: Атлетика или\u00a0Акробатика против той же СЛ."],
      ["Толчок", "Это вариант безоружного удара, цель не\u00a0больше чем на\u00a0один размер крупнее вас. Спасбросок и\u00a0СЛ те же, что у\u00a0захвата. При\u00a0провале вы сбиваете её с\u00a0ног или\u00a0отталкиваете на\u00a05\u00a0фт."]
    ],
    bonus: [
      ["Умение или\u00a0заклинание", "Бонусное действие есть, только если его прямо даёт умение или\u00a0заклинание. Когда им пользоваться в\u00a0свой ход, решаете вы."],
      ["Зелье", "Выпить зелье самому или\u00a0дать его существу в\u00a05\u00a0фт от\u00a0вас."],
      ["Бой двумя оружиями", "Действием «Атака» вы ударили лёгким оружием: можно ударить другим лёгким оружием. Модификатор характеристики к\u00a0этому урону не\u00a0добавляется, если он не\u00a0отрицательный."]
    ],
    react: [
      ["Провоцированная атака", "Существо, которое вы видите, выходит из\u00a0вашей досягаемости: одна рукопашная атака оружием или\u00a0безоружный удар. Отход, телепортация и\u00a0перемещение не\u00a0своими силами её не\u00a0вызывают."],
      ["Подготовленное действие", "Сработало условие, которое вы назвали действием «Подготовка». Можно и\u00a0не\u00a0отвечать на\u00a0него."],
      ["Умение или\u00a0заклинание", "Например, «Щит» при\u00a0попадании по\u00a0вам или\u00a0«Падение пёрышком» при\u00a0падении. В\u00a0описании указано, на\u00a0что именно можно ответить."]
    ],
    free: [
      ["Упасть ничком", "Не\u00a0тратит ни\u00a0действия, ни\u00a0перемещения. Нельзя, если ваша скорость 0."],
      ["Короткая фраза", "Несколько слов или\u00a0жест в\u00a0свой ход."],
      ["Предмет", "Одно взаимодействие за\u00a0ход вместе с\u00a0перемещением или\u00a0действием: достать или\u00a0убрать оружие, открыть дверь, поднять упавшее. Второе уже требует действия."]
    ],
    light: [
      ["Яркий свет", "Обычное зрение."],
      ["Тусклый свет", "Слабо заслонённая местность (как лёгкий туман, умеренная листва): помеха на\u00a0проверки Мудрости (Внимательность), основанные на\u00a0зрении."],
      ["Тьма", "Сильно заслонённая местность (как густой туман, плотная листва): существо в\u00a0ней фактически ослеплено."],
      ["Тёмное зрение", "В\u00a0пределах радиуса тусклый свет — как яркий, тьма — как тусклый свет. Цвета в\u00a0темноте не\u00a0различаются, только оттенки серого."],
      ["Слепое зрение", "В\u00a0пределах радиуса существо видит всё, что не\u00a0за полным укрытием, даже ослеплённым или\u00a0в тьме, в\u00a0том числе невидимых существ."],
      ["Истинное зрение", "В\u00a0пределах радиуса видит в\u00a0обычной и\u00a0магической тьме, видит невидимых существ и\u00a0предметы, распознаёт иллюзии и\u00a0истинный облик, видит Эфирный план."]
    ],
    exhaustNote: "Продолжительный отдых снимает 1 степень истощения. На\u00a06-й степени существо умирает.",
    falling: [
      ["Падение", "1к6 дробящего урона за\u00a0каждые 3\u00a0м падения, максимум 20к6. Получивший урон приземляется сбитым с\u00a0ног."],
      ["Падение в воду", "Реакцией — проверка Силы (Атлетика) или\u00a0Ловкости (Акробатика) СЛ 15; при\u00a0успехе урон от\u00a0падения уменьшается вдвое."]
    ],
    suffocation: [
      ["Задержка дыхания", "1 + модификатор Телосложения минут, минимум 30 секунд."],
      ["Без воздуха", "В\u00a0конце каждого своего хода существо получает 1 степень истощения. Когда снова может дышать — снимает все степени истощения, полученные от\u00a0удушья."]
    ],
    travel: [
      ["Быстрый · 120 м/мин · 4 мили/ч · 30 миль/день", "Помеха на\u00a0проверки Мудрости (Внимательность или\u00a0Выживание) и\u00a0Ловкости (Скрытность)."],
      ["Нормальный · 90 м/мин · 3 мили/ч · 24 мили/день", "Помеха на\u00a0проверки Ловкости (Скрытность)."],
      ["Медленный · 60 м/мин · 2 мили/ч · 18 миль/день", "Преимущество на\u00a0проверки Мудрости (Внимательность или\u00a0Выживание)."]
    ]
  }
};

function _dmRefEsc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function _dmRefGroup(title, rows, pairs, note) {
  var h = '<div class="item-ref-group"><div class="item-ref-group-title">' + _dmRefEsc(title) + '</div>';
  rows.forEach(function(r) {
    h += '<div class="item-ref-row list-row' + (pairs ? '' : ' dm-ref-row') + '"><span>' + _dmRefEsc(r[0]) +
         '</span><span>' + _dmRefEsc(r[1]) + '</span></div>';
  });
  h += '</div>';
  if (note) h += '<div class="item-ref-note">' + _dmRefEsc(note) + '</div>';
  return h;
}

// БОЙ-4: строка раскрывается нажатием; r[2] — число справа (прыжок)
function _dmRefFold(title, limit, rows) {
  return '<div class="item-ref-group"><div class="item-ref-group-title">' + _dmRefEsc(title) + '</div>' +
    (limit ? '<div class="act-limit">' + _dmRefEsc(limit) + '</div>' : '') +
    rows.map(function(r) {
      return '<details class="act-row"><summary><span>' + _dmRefEsc(r[0]) + '</span>' + (r[2] ? '<b>' + _dmRefEsc(r[2]) + '</b>' : '') +
        '</summary><p>' + _dmRefEsc(r[1]) + '</p></details>';
    }).join("") + '</div>';
}
function _dmRefJump(c) {
  var j = c ? rulesJump(c) : null, ft = "\u00a0фт", cost = " Каждый фут прыжка тратит фут перемещения.";
  if (!j) return [
    ["Прыжок в\u00a0длину", "С\u00a0разбега 10\u00a0фт: столько футов, какова ваша Сила. С\u00a0места вдвое меньше." + cost],
    ["Прыжок в\u00a0высоту", "С\u00a0разбега 10\u00a0фт: 3 + модификатор Силы футов. С\u00a0места вдвое меньше." + cost]
  ];
  var line = function(run, stand) { return "С\u00a0разбега " + j.runUp + ft + " до\u00a0" + run + ft + ", с\u00a0места до\u00a0" + stand + ft + "."; };
  return [
    ["Прыжок в\u00a0длину", line(j.longRun, j.longStand) + cost, j.longRun + ft],
    ["Прыжок в\u00a0высоту", line(j.highRun, j.highStand) + cost, j.highRun + ft]
  ];
}

function renderDmRef() {
  var c = getCurrentChar();
  var ed = (c && c.edition === "2024") ? "2024" : "2014";
  var base = DM_REF_TEXT["2014"], over = DM_REF_TEXT[ed] || {};
  function t(k) { return over[k] || base[k]; }
  var set = (typeof edData === "function") ? edData(c).CONDITIONS : CONDITIONS;
  var conds = [], exh = [];
  (set || []).forEach(function(c) {
    var row = [String(c.name).replace(/^[^А-Яа-яЁё]+/, ""), String(c.desc || "").replace(/•\s*/g, "")];
    if (/^exhaustion_/.test(c.id)) exh.push(row); else conds.push(row);
  });
  var edEl = $("dm-ref-ed");
  if (edEl) edEl.textContent = "Правила редакции " + ed + " — по\u00a0персонажу";
  $("dm-ref-cond").innerHTML = _dmRefGroup("Состояния", conds) + _dmRefGroup("Истощение", exh, false, t("exhaustNote"));
  $("dm-ref-acts").innerHTML = _dmRefFold("Действие", "Одно за\u00a0ход.", t("act")) +
    _dmRefFold("Вместо одной атаки", "Когда действием выбрана Атака.", t("instead")) +
    _dmRefFold("Бонусное действие", "Одно за\u00a0ход.", t("bonus")) +
    _dmRefFold("Реакция", "Одна до\u00a0начала вашего следующего хода.", t("react")) +
    _dmRefFold("Часть движения", "Тратит перемещение, а\u00a0не\u00a0действие.", _dmRefJump(c).concat(t("move"))) +
    _dmRefFold("Бесплатно", "", t("free"));
  $("dm-ref-combat").innerHTML = _dmRefGroup("Укрытие", t("cover")) + _dmRefGroup("Падение", t("falling")) +
                                 _dmRefGroup("Удушье", t("suffocation"));
  $("dm-ref-world").innerHTML = _dmRefGroup("Типовые СЛ", t("dc"), true) + _dmRefGroup("Освещение и\u00a0зрение", t("light")) +
                                _dmRefGroup("Темп путешествия", t("travel"));
}

function openDmRef(tab) {
  if (typeof showScreen === "function") showScreen("dmref");
  if (typeof wikiCrumbs === "function") wikiCrumbs("dmref", [{ t: "Справочник", f: openWiki }, { t: "Шпаргалка мастера" }]);
  renderDmRef();
  switchDmRef(tab || "cond", null);
}
function closeDmRef() {
  if (typeof currentScreenName !== "function" || currentScreenName() !== "dmref") return;
  screenBack();
}
function switchDmRef(tab, btnEl) {
  ["cond", "acts", "combat", "world"].forEach(function(k) {
    var el = $("dm-ref-" + k);
    if (el) el.classList.toggle("hidden", k !== tab);
  });
  document.querySelectorAll("#dm-ref-tabs .help-tab").forEach(function(b) {
    b.classList.toggle("active", btnEl ? b === btnEl : b.getAttribute("data-tab") === tab);
  });
}
