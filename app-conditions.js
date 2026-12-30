// ============================================================
// app-conditions.js — Сопротивления, иммунитеты и уязвимости,
// состояния и истощение, эффекты персонажа
// ============================================================

// ============================================
// СОПРОТИВЛЕНИЯ / ИММУНИТЕТЫ / УЯЗВИМОСТИ
// ============================================
function renderResistances() {
  var container = $("resistances-container");
  if (!container) return;
  var char = getCurrentChar();
  if (!char) { container.innerHTML = ""; return; }
  if (!char.resistances) char.resistances = [];
  if (!char.immunities) char.immunities = [];
  if (!char.vulnerabilities) char.vulnerabilities = [];

  var categories = [
    { key: "resistances", title: "Сопротивление", sub: "½", cssClass: "res", icon: "" + dndIcoHtml("shield", 13) + "" },
    { key: "immunities", title: "Иммунитет", sub: "0", cssClass: "imm", icon: "" + dndIcoHtml("ban", 13) + "" },
    { key: "vulnerabilities", title: "Уязвимость", sub: "×2", cssClass: "vul", icon: "" + dndIcoHtml("alert", 13) + "" }
  ];

  var html = '<div class="resistances-section">';

  // Три категории — бейджи + кнопки добавления для каждой
  categories.forEach(function(cat) {
    var items = char[cat.key] || [];
    html += '<div class="res-row list-row res-row-' + cat.cssClass + '">' +
      '<div class="res-row-label">' + cat.icon + ' ' + cat.title + ' <span class="res-row-mult">' + cat.sub + '</span></div>' +
      '<div class="res-row-content">';
    items.forEach(function(dtype, i) {
      html += '<span class="res-tag res-tag-' + cat.cssClass + '">' +
        escapeHtml(dtype) +
        '<button type="button" class="res-tag-x" aria-label="Убрать" onclick="removeResistance(\'' + cat.key + '\',' + i + ')">✕</button>' +
        '</span>';
    });
    html += '</div></div>';
  });

  // Добавление — одна строка: dropdown + 3 маленькие кнопки
  html += '<div class="res-add">' +
    '<select id="resistance-type-select" class="res-add-select">';
  DAMAGE_TYPES.forEach(function(dt) {
    html += '<option value="' + dt + '">' + dt + '</option>';
  });
  html += '</select>' +
    '<span class="res-add-label">→</span>' +
    '<button class="res-add-btn res-add-btn-res" onclick="addResistance(\'resistances\')" title="Сопротивление (½ урона)">½</button>' +
    '<button class="res-add-btn res-add-btn-imm" onclick="addResistance(\'immunities\')" title="Иммунитет (0 урона)">0</button>' +
    '<button class="res-add-btn res-add-btn-vul" onclick="addResistance(\'vulnerabilities\')" title="Уязвимость (×2 урона)">×2</button>' +
    '</div>';

  html += '</div>';
  container.innerHTML = html;
}

function addResistance(category) {
  var char = getCurrentChar();
  if (!char) return;
  var sel = $("resistance-type-select");
  if (!sel) return;
  var dtype = sel.value;
  if (!char[category]) char[category] = [];
  if (char[category].indexOf(dtype) !== -1) {
    showToast(dtype + " уже добавлен", "error");
    return;
  }
  // Remove from other categories if present
  ["resistances", "immunities", "vulnerabilities"].forEach(function(cat) {
    if (cat !== category && char[cat]) {
      var idx = char[cat].indexOf(dtype);
      if (idx !== -1) char[cat].splice(idx, 1);
    }
  });
  char[category].push(dtype);
  saveToLocal();
  renderResistances();
  showToast(dtype + " добавлен", "success");
}

function removeResistance(category, index) {
  var char = getCurrentChar();
  if (!char || !char[category]) return;
  char[category].splice(index, 1);
  saveToLocal();
  renderResistances();
}

// Применить сопротивление/иммунитет/уязвимость к урону (AUD-6: расчёт — rules.js)
function applyDamageResistance(damage, damageType) {
  var char = getCurrentChar();
  if (!char) return damage;
  return rulesDamageAfterDefenses(char, damage, damageType);
}

// AUD-6: имя состояния без эмодзи по id — для подсказок «почему помеха/скорость»
function conditionShortName(char, id) {
  var m = /^exhaustion_(\d)$/.exec(id);
  if (m) return "истощение " + m[1];
  if (id === "armor_heavy") return "тяжёлый доспех";
  if (id === "armor_stealth") return "доспех";
  if (id === "unarmored_movement") return "движение без доспехов";
  if (id.indexOf("injury:") === 0) {  // ХБП-12а
    var inj = (char && char.injuries || []).find(function(x) { return x.id === id.slice(7); });
    return "травма «" + (inj ? inj.name : id.slice(7)) + "»";
  }
  if (id.indexOf("item:") === 0) return "предмет «" + id.slice(5) + "»";  // МОД-1
  if (id.indexOf("feat:") === 0) {
    var fid = id.slice(5), ft = (typeof getFeatDef === "function") ? getFeatDef(char, fid) : null;
    return ft ? "черта «" + ft.name + "»" : fid;
  }
  var set = (typeof edData === "function") ? edData(char).CONDITIONS : CONDITIONS;
  var c = set.find(function(x) { return x.id === id; });
  // PLAY5-2а: причина может быть эффектом (Ярость — преимущество на проверки СИЛ)
  if (!c && typeof EFFECTS_DATA !== "undefined") c = EFFECTS_DATA.find(function(x) { return x.id === id; });
  return c ? stripLeadingEmoji(c.name).toLowerCase() : id;
}

var _condFilter = { q: "", activeOnly: false };
function _condMatches(cond, q) {
  if (!q) return true;
  q = q.toLowerCase();
  return (cond.name || "").toLowerCase().indexOf(q) !== -1 || (cond.desc || "").toLowerCase().indexOf(q) !== -1;
}
function setConditionsSearch(v) { _condFilter.q = v || ""; renderConditionsGrid(); }
function toggleConditionsActiveOnly() {
  _condFilter.activeOnly = !_condFilter.activeOnly;
  var btn = $("conditions-active-only");
  if (btn) btn.classList.toggle("active", _condFilter.activeOnly);
  renderConditionsGrid();
}
// ЛИСТ-1: пока открыт экран состояний, строки не переезжают под пальцем — порядок взят на входе
var _condSort = null;
function _condSortSet(kind, activeSet) {
  return _condSort && currentScreenName() === "conditions" ? _condSort[kind] : activeSet;
}
function renderConditionsGrid() {
  const grid = $("conditions-grid");
  if (!grid) return;
  const char = currentId ? getCurrentChar() : null;
  const activeSet = (char && char.conditions) ? char.conditions : [];
  grid.innerHTML = "";
  // E24-1: набор состояний по редакции персонажа (2024 переписал эффекты); фолбэк 2014.
  var condSet = (typeof edData === "function") ? edData(char).CONDITIONS : CONDITIONS;
  var baseConditions = condSet.filter(function(c) { return c.id.indexOf("exhaustion_") === -1; });
  // активные сначала
  var sortSet = _condSortSet("conditions", activeSet);
  baseConditions = baseConditions.slice().sort(function(a, b) {
    var aa = sortSet.indexOf(a.id) !== -1 ? 0 : 1;
    var bb = sortSet.indexOf(b.id) !== -1 ? 0 : 1;
    if (aa !== bb) return aa - bb;
    return stripLeadingEmoji(a.name).localeCompare(stripLeadingEmoji(b.name), 'ru');
  });
  var any = false;
  baseConditions.forEach(function(condition) {
    var isActive = activeSet.indexOf(condition.id) !== -1;
    if (_condFilter.activeOnly && !isActive) return;
    if (!_condMatches(condition, _condFilter.q)) return;
    any = true;
    const item = document.createElement("div");
    item.className = "condition-item list-row" + (condition.type ? " " + condition.type : "") + (isActive ? " active" : "");
    item.id = "condition-" + condition.id;
    // DISC-6: раскрывает ВСЯ строка (в ромб на телефоне не попасть), а наложение
    // переехало на отдельное действие справа — два разных исхода не должны
    // висеть на одном касании.
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.setAttribute("aria-expanded", "false");
    item.onclick = function(e) { toggleConditionDesc(e, item); };
    item.onkeydown = function(e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleConditionDesc(e, item); }
    };
    item.innerHTML =
      "<span class=\"condition-mark disc-diamond\" aria-hidden=\"true\"></span>" +
      "<span class=\"condition-name\">" + escapeHtml(stripLeadingEmoji(condition.name)) + "</span>" +
      "<button type=\"button\" class=\"condition-apply" + (isActive ? " on" : "") + "\"" +
      " onclick=\"event.stopPropagation(); toggleCondition('" + condition.id + "')\">" +
      (isActive ? "Снять" : "Наложить") + "</button>" +
      "<div class=\"condition-desc\">" + escapeHtml(condition.desc) + "</div>";
    grid.appendChild(item);
  });
  if (!any) {
    var empty = document.createElement("div");
    empty.className = "filter-empty";
    empty.textContent = "Ничего не\u00a0найдено";
    grid.appendChild(empty);
  }
}
// Раскрыть/свернуть описание (stopPropagation — клик по строке = toggleCondition).
// DISC-5: знак раскрытия — ромб, надписи «Подробнее»/«Свернуть» больше нет.
function toggleConditionDesc(e, btn) {
  if (e) e.stopPropagation();
  var item = btn.closest(".condition-item");
  if (!item) return;
  var expanded = item.classList.toggle("expanded");
  item.setAttribute("aria-expanded", expanded ? "true" : "false");
}
// DISC-6: то же для временных эффектов
function toggleEffectDesc(e, btn) {
  if (e) e.stopPropagation();
  var item = btn.closest(".effect-item");
  if (!item) return;
  var expanded = item.classList.toggle("expanded");
  item.setAttribute("aria-expanded", expanded ? "true" : "false");
}
function initConditions() {
const grid = $("conditions-grid");
if (!grid) return;
// Панель фильтров (один раз, перед grid)
var host = grid.parentNode;
if (host && !$("conditions-filter-bar")) {
  var bar = document.createElement("div");
  bar.id = "conditions-filter-bar";
  bar.className = "filter-bar";
  bar.innerHTML =
    '<input type="text" class="filter-search" id="conditions-search" placeholder="🔍 Поиск состояния…" oninput="setConditionsSearch(this.value)">' +
    '<button type="button" class="filter-chip" id="conditions-active-only" onclick="toggleConditionsActiveOnly()">Только активные</button>';
  host.insertBefore(bar, grid);
}
renderConditionsGrid();
// Блок истощения — рядом с grid, чтобы перерендер grid его не стирал
if (host && !host.querySelector('.exhaustion-block')) {
  var exhBlock = document.createElement("div");
  exhBlock.className = "exhaustion-block";
  exhBlock.innerHTML =
    '<div class="exhaustion-header">' +
      '<span class="exhaustion-title">' + getConditionIcon('exhaustion') + '<span>Истощение</span></span>' +
      '<div class="exhaustion-controls">' +
        '<button class="exhaustion-btn" onclick="adjustExhaustion(-1)">−</button>' +
        '<span class="exhaustion-level" id="exhaustion-level">0</span>' +
        '<button class="exhaustion-btn" onclick="adjustExhaustion(1)">+</button>' +
      '</div>' +
    '</div>' +
    '<div class="exhaustion-desc" id="exhaustion-desc"></div>';
  host.appendChild(exhBlock);
}
}
function getExhaustionLevel(char) {
if (!char || !char.conditions) return 0;
for (var i = 6; i >= 1; i--) {
  if (char.conditions.indexOf("exhaustion_" + i) !== -1) return i;
}
return 0;
}
function adjustExhaustion(delta) {
if (!currentId) return;
var char = getCurrentChar();
if (!char) return;
if (!char.conditions) char.conditions = [];
var current = getExhaustionLevel(char);
var next = Math.max(0, Math.min(6, current + delta));
// Убираем все уровни истощения
for (var i = 1; i <= 6; i++) {
  var idx = char.conditions.indexOf("exhaustion_" + i);
  if (idx !== -1) char.conditions.splice(idx, 1);
}
// Ставим новый уровень
if (next > 0) char.conditions.push("exhaustion_" + next);
if (window.AppLog && next !== current) AppLog.action("combat", "истощение: " + current + " → " + next);
// AUD-6 (L16): 4+ — максимум ХП вдвое (2014), 6 — смерть
if (char.combat && char.combat.hpCurrent > rulesEffectiveHpMax(char)) char.combat.hpCurrent = rulesEffectiveHpMax(char);
if (next === 6 && current < 6) showToast("💀 Истощение 6 — персонаж погиб", "error");
if (typeof updateHPDisplay === "function") updateHPDisplay();
if (typeof loadDeathSaves === "function") loadDeathSaves();
updateExhaustionDisplay();
updateConditionsCount();
updateStatusBar();
loadConditions();
saveToLocal();
}
function updateExhaustionDisplay() {
var char = getCurrentChar();
var lvl = char ? getExhaustionLevel(char) : 0;
var levelEl = $("exhaustion-level");
var descEl = $("exhaustion-desc");
if (levelEl) {
  levelEl.textContent = lvl;
  levelEl.className = "exhaustion-level" + (lvl > 0 ? " active" : "") + (lvl >= 5 ? " critical" : "");
}
var titleImg = document.querySelector('.exhaustion-title .condition-icon-svg');
if (titleImg) titleImg.src = 'assets/conditions/exhaustion_' + (lvl > 0 ? lvl : 1) + '.webp';
if (descEl) {
  if (lvl === 0) descEl.textContent = "";
  else {
    // E24-1: описание степени истощения — из набора состояний редакции персонажа.
    var _cs = (typeof edData === "function") ? edData(char).CONDITIONS : CONDITIONS;
    var exhCond = _cs.find(function(c) { return c.id === "exhaustion_" + lvl; });
    descEl.textContent = exhCond ? exhCond.desc.replace(/\n/g, " · ").replace(/• /g, "") : "";
  }
}
}
function toggleCondition(conditionId) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
if (!char.conditions) char.conditions = [];
const index = char.conditions.indexOf(conditionId);
const conditionEl = $("condition-" + conditionId);
if (index > -1) {
char.conditions.splice(index, 1);
if (conditionEl) conditionEl.classList.remove("active");
} else {
char.conditions.push(conditionId);
if (conditionEl) conditionEl.classList.add("active");
// AUD-6 (L15): недееспособность прерывает концентрацию (PHB стр.203)
if (char.concentration && CONC_BREAK_CONDITIONS.indexOf(conditionId) !== -1) {
  var _concName = char.concentration;
  endConcentration();
  showToast("💔 Концентрация «" + _concName + "» прервана: " + conditionShortName(char, conditionId), "error");
}
}
if (window.AppLog) AppLog.action("combat", "состояние " + conditionId + (index > -1 ? ": снято" : ": добавлено"));
updateConditionsCount();
updateStatusBar();
calculateAC();
refreshSaveBonuses();
saveToLocal();
if (typeof renderConditionsGrid === "function") renderConditionsGrid();
}
function updateConditionsCount() {
if (!currentId) return;
const char = getCurrentChar();
const countEl = $("conditions-count");
if (!countEl) return;
const count = char.conditions ? char.conditions.length : 0;
countEl.textContent = count;
countEl.style.display = count > 0 ? "inline-block" : "none";
}
function loadConditions() {
if (!currentId) return;
if (typeof renderConditionsGrid === "function") renderConditionsGrid();
renderInjuries();
updateExhaustionDisplay();
updateConditionsCount();
updateStatusBar();
refreshSaveBonuses();
}
// Аура защиты зависит от состояний: подписи спасбросков обновляются без calcStats
function refreshSaveBonuses() {
const char = getCurrentChar();
if (!char || !char.stats) return;
const level = char.level || 1;
SAVES_DATA.forEach(function(save) {
const bonusEl = $("save-bonus-" + save.key);
if (bonusEl) bonusEl.innerText = formatMod(rulesSaveBonus(char, save.key, level, _saveProf(char, save.key)));
});
}
var _fxFilter = { q: "", type: "all", activeOnly: false };
var EFFECT_CATEGORY_LABELS = {
  armor: '🛡️ Броня и\u00a0КД',
  spell: '✨ Заклинания',
  class: '⚡ Классовые умения',
  other: '✨ Прочее'
};
function _fxMatches(fx, q) {
  if (!q) return true;
  q = q.toLowerCase();
  return (fx.name || "").toLowerCase().indexOf(q) !== -1 || (fx.desc || "").toLowerCase().indexOf(q) !== -1;
}
function setEffectsSearch(v) { _fxFilter.q = v || ""; renderEffectsGrid(); }
function setEffectsType(t) {
  _fxFilter.type = t;
  ["all","buff","debuff"].forEach(function(k){
    var el = $("effects-type-" + k);
    if (el) el.classList.toggle("active", k === t);
  });
  renderEffectsGrid();
}
function toggleEffectsActiveOnly() {
  _fxFilter.activeOnly = !_fxFilter.activeOnly;
  var btn = $("effects-active-only");
  if (btn) btn.classList.toggle("active", _fxFilter.activeOnly);
  renderEffectsGrid();
}
function renderEffectsGrid() {
  const grid = $("effects-grid");
  if (!grid) return;
  const char = currentId ? getCurrentChar() : null;
  const activeSet = (char && char.effects) ? char.effects : [];
  // CAST-1: карточкам с живым экземпляром каста показываем остаток в раундах
  // (тикать начнёт трекер боя в CAST-2; часовые длительности не тикают — без остатка)
  // CAST-8a: выбранный при касте вариант («Огонь», «Тёплый щит», …) — той же строкой
  var _castLeft = {}, _castVar = {};
  if (char && char.activeSpellEffects) {
    char.activeSpellEffects.forEach(function(inst) {
      (inst.effectIds || []).forEach(function(id) {
        if (inst.roundsLeft != null) _castLeft[id] = inst.roundsLeft;
        if (inst.variantName) _castVar[id] = inst.variantName;
      });
    });
  }
  grid.innerHTML = "";
  // Сгруппировать
  var groups = { armor: [], spell: [], class: [], other: [] };
  EFFECTS_DATA.forEach(function(fx) {
    if (_fxFilter.type === 'buff' && fx.type !== 'buff') return;
    if (_fxFilter.type === 'debuff' && fx.type !== 'debuff') return;
    if (!_fxMatches(fx, _fxFilter.q)) return;
    var isActive = activeSet.indexOf(fx.id) !== -1;
    if (_fxFilter.activeOnly && !isActive) return;
    var cat = groups[fx.category] ? fx.category : 'other';
    groups[cat].push(fx);
  });
  // Внутри группы: активные сначала, дальше по имени
  var sortSet = _condSortSet("effects", activeSet);
  Object.keys(groups).forEach(function(cat) {
    groups[cat].sort(function(a, b) {
      var aa = sortSet.indexOf(a.id) !== -1 ? 0 : 1;
      var bb = sortSet.indexOf(b.id) !== -1 ? 0 : 1;
      if (aa !== bb) return aa - bb;
      return stripLeadingEmoji(a.name).localeCompare(stripLeadingEmoji(b.name), 'ru');
    });
  });
  var any = false;
  ['armor','spell','class','other'].forEach(function(cat) {
    var list = groups[cat];
    if (!list.length) return;
    any = true;
    var header = document.createElement("div");
    header.className = "effects-group-header";
    header.textContent = EFFECT_CATEGORY_LABELS[cat] + ' · ' + list.length;
    grid.appendChild(header);
    list.forEach(function(effect) {
      var isActive = activeSet.indexOf(effect.id) !== -1;
      var item = document.createElement("div");
      item.className = "effect-item list-row" + (effect.type ? " " + effect.type : "") + (isActive ? " active" : "");
      item.id = "effect-" + effect.id;
      // DISC-6: эффекты собраны так же, как состояния — строка раскрывает
      // описание, включение живёт отдельным действием справа.
      item.setAttribute("role", "button");
      item.setAttribute("tabindex", "0");
      item.setAttribute("aria-expanded", "false");
      item.onclick = function(e) { toggleEffectDesc(e, item); };
      item.onkeydown = function(e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleEffectDesc(e, item); }
      };
      var durText = (char && char.edition === "2024" && effect.duration2024) || effect.duration;
      if (isActive && _castVar[effect.id]) durText += " · " + dndIcoHtml("sparkle", 12) + " " + _castVar[effect.id];
      if (isActive && _castLeft[effect.id] != null) durText += " · ⏳ осталось " + _castLeft[effect.id] + " рд";
      item.innerHTML =
        "<span class=\"effect-mark disc-diamond\" aria-hidden=\"true\"></span>" +
        "<span class=\"effect-name\">" + escapeHtml(effect.name) + "</span>" +
        "<span class=\"effect-type " + effect.type + "\">" + (effect.type === 'buff' ? 'Бафф' : 'Дебафф') + "</span>" +
        "<button type=\"button\" class=\"effect-apply" + (isActive ? " on" : "") + "\"" +
        " onclick=\"event.stopPropagation(); toggleEffect('" + effect.id + "')\">" +
        (isActive ? "Выключить" : "Включить") + "</button>" +
        "<div class=\"effect-desc\">" + escapeHtml(effect.desc) + "</div>" +
        "<div class=\"effect-duration\">" + durText + "</div>";
      grid.appendChild(item);
    });
  });
  if (!any) {
    var empty = document.createElement("div");
    empty.className = "filter-empty";
    empty.textContent = "Ничего не\u00a0найдено";
    grid.appendChild(empty);
  }
}
function initEffects() {
  const grid = $("effects-grid");
  if (!grid) return;
  var host = grid.parentNode;
  if (host && !$("effects-filter-bar")) {
    var bar = document.createElement("div");
    bar.id = "effects-filter-bar";
    bar.className = "filter-bar";
    bar.innerHTML =
      '<input type="text" class="filter-search" id="effects-search" placeholder="🔍 Поиск эффекта…" oninput="setEffectsSearch(this.value)">' +
      '<div class="filter-chip-group">' +
        '<button type="button" class="filter-chip active" id="effects-type-all" onclick="setEffectsType(\'all\')">Все</button>' +
        '<button type="button" class="filter-chip" id="effects-type-buff" onclick="setEffectsType(\'buff\')">' + dndIcoHtml("sparkle", 13) + ' Баффы</button>' +
        '<button type="button" class="filter-chip" id="effects-type-debuff" onclick="setEffectsType(\'debuff\')">' + dndIcoHtml("skull", 13) + ' Дебаффы</button>' +
      '</div>' +
      '<button type="button" class="filter-chip" id="effects-active-only" onclick="toggleEffectsActiveOnly()">Только активные</button>';
    host.insertBefore(bar, grid);
  }
  renderEffectsGrid();
}
function toggleEffect(effectId) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
if (!char.effects) char.effects = [];
const index = char.effects.indexOf(effectId);
const effectEl = $("effect-" + effectId);
if (index > -1) {
char.effects.splice(index, 1);
// CAST-1: ручное снятие карточки убирает и экземпляры каста, которые её держат
// (двусторонняя синхронизация с applyCastEffects)
if (char.activeSpellEffects && char.activeSpellEffects.length) {
  char.activeSpellEffects = char.activeSpellEffects.filter(function(inst) {
    return (inst.effectIds || []).indexOf(effectId) === -1;
  });
}
if (effectEl) effectEl.classList.remove("active");
} else {
char.effects.push(effectId);
if (effectEl) effectEl.classList.add("active");
}
if (window.AppLog) AppLog.action("combat", "эффект " + effectId + (index > -1 ? ": снят" : ": добавлен"));
updateEffectsCount();
updateStatusBar();
calculateAC();
if (effectId === "innate_sorcery") calcSpellStats(); // ХОД-3: СЛ заклинаний +1
saveToLocal();
if (typeof renderEffectsGrid === "function") renderEffectsGrid();
if (typeof updateSpellActiveBadges === "function") updateSpellActiveBadges(); // CAST-6: ручное снятие убрало экземпляры
// PLAY5-2а: бонус урона эффекта — в строках оружия, «активна» — в ресурсах класса
if (typeof renderWeapons === "function") renderWeapons();
if (typeof renderClassResources === "function") renderClassResources();
}
function updateEffectsCount() {
if (!currentId) return;
const char = getCurrentChar();
const countEl = $("effects-count");
if (!countEl) return;
const count = char.effects ? char.effects.length : 0;
countEl.textContent = count;
countEl.style.display = count > 0 ? "inline-block" : "none";
}
function loadEffects() {
if (!currentId) return;
if (typeof renderEffectsGrid === "function") renderEffectsGrid();
updateEffectsCount();
updateStatusBar();
}

// ХБП-12а: травмы — блок рядом с состояниями. Данные игры: замок листа их не закрывает.
var INJURY_STAT_RU = { str: "СИЛ", dex: "ЛОВ", con: "ТЕЛ", int: "ИНТ", wis: "МУД", cha: "ХАР" };
function injuryEffectLabel(e) {
  if (e.kind === "checkDis" || e.kind === "checkAdv") return (e.kind === "checkDis" ? "помеха: " : "преимущество: ") + (e.skill || "проверки " + INJURY_STAT_RU[e.stat]);
  if (e.kind === "attackDis") return "помеха: " + (e.range === "ranged" ? "дальнобойные атаки" : e.range === "melee" ? "рукопашные атаки" : "атаки");
  if (e.kind === "speed") return "скорость " + (e.value > 0 ? "+" : "−") + Math.abs(e.value) + " фт";
  if (e.kind === "speedHalf") return "скорость вдвое";
  if (e.kind === "hpMax") return "максимум хитов " + (e.value > 0 ? "+" : "−") + Math.abs(e.value);
  return "";
}
function _injuryTable(char) { return char && char.edition !== "2024" && typeof INJURY_TABLE_2014 !== "undefined" ? INJURY_TABLE_2014 : []; }
// ХБП-12б: таблицы травм — DMG (ключ "", только 2014) и включённые у персонажа пакеты его редакции (ключ — id пакета).
function _injuryTables(char) {
  var out = [], dmg = _injuryTable(char);
  if (dmg.length) out.push({ key: "", label: "DMG", die: 20, rows: dmg });
  if (char && typeof PACKS !== "undefined") PACKS.forEach(function(p) {
    if ((p.injuries || []).length && charHasBook(char, "HB:" + p.id)) out.push({ key: p.id, label: "«" + p.name + "»", die: p.injuryDie || 20, rows: p.injuries });
  });
  return out;
}
function _injuryTableBy(char, key) {
  key = key || "";
  return _injuryTables(char).find(function(t) { return t.key === key; }) || null;
}
function _injuryRowFor(t, row) { return row && t && t.key ? Object.assign({}, row, { pack: t.key }) : row; }
var _injFormOpen = false;
var INJURY_FORM_KINDS = [["", "без\u00a0эффекта"], ["checkDis", "помеха на\u00a0проверку"], ["checkAdv", "преимущество на\u00a0проверку"], ["attackDis", "помеха на\u00a0атаки"],
  ["speed", "скорость, фт"], ["speedHalf", "скорость вдвое"], ["hpMax", "максимум хитов"]];
function _injuryFormHtml(char) {
  if (!_injFormOpen) return '<div class="list-row inj-add"><button type="button" class="hp-act" onclick="injuryFormToggle()">Своя травма</button></div>';
  var ed = char.edition === "2024" ? "2024" : "2014", opts = '<option value="">персонажу</option>';
  (typeof PACKS !== "undefined" ? PACKS : []).forEach(function(p) {
    if (p.edition === ed) opts += '<option value="' + escapeHtml(p.id) + '">в пакет «' + escapeHtml(p.name) + '» (к' + (p.injuryDie || 20) + ')</option>';
  });
  var kinds = INJURY_FORM_KINDS.map(function(k) { return '<option value="' + k[0] + '">' + k[1] + '</option>'; }).join("");
  var fx = "";
  for (var k = 0; k < 3; k++) fx += '<div class="list-row inj-add"><select id="inj-f-k' + k + '" aria-label="Эффект ' + (k + 1) + '">' + kinds + '</select>' +
    '<input type="text" id="inj-f-v' + k + '" maxlength="40" placeholder="навык, СИЛ…ХАР, число или\u00a0«дальнобойные»" aria-label="Значение эффекта ' + (k + 1) + '"></div>';
  var dice = (typeof PACK_INJURY_DICE !== "undefined" ? PACK_INJURY_DICE : [20]).map(function(d) { return '<option value="' + d + '"' + (d === 20 ? ' selected' : '') + '>к' + d + '</option>'; }).join("");
  return '<div class="list-row inj-add"><input type="text" id="inj-f-name" maxlength="60" placeholder="Название травмы" aria-label="Название травмы">' +
      '<label><input type="checkbox" id="inj-f-daily"> −1 к\u00a0максимуму хитов за\u00a0сутки</label></div>' +
    '<div class="list-row inj-add"><textarea id="inj-f-desc" rows="2" maxlength="1000" placeholder="Описание: что мешает и\u00a0как вылечить" aria-label="Описание травмы"></textarea></div>' + fx +
    '<div class="list-row inj-add"><select id="inj-f-target" aria-label="Куда сохранить" onchange="injuryFormTarget(this.value)">' + opts + '</select>' +
      '<input type="number" id="inj-f-from" min="1" max="100" placeholder="от" aria-label="Диапазон таблицы: от">' +
      '<input type="number" id="inj-f-to" min="1" max="100" placeholder="до" aria-label="Диапазон таблицы: до">' +
      '<select id="inj-f-die" aria-label="Кость таблицы пакета">' + dice + '</select>' +
      '<button type="button" class="hp-act" onclick="injuryFormSave()">Сохранить травму</button>' +
      '<button type="button" class="hp-act" onclick="injuryFormToggle()">Отмена</button></div>' +
    '<p class="ag-note">В\u00a0пакет: диапазон и\u00a0кость задают строку таблицы пакета (кость — на\u00a0всю таблицу); без\u00a0диапазона травму можно только выбрать из\u00a0списка. То же название заменяет запись пакета.</p>';
}
function renderInjuries() {
  var box = $("injuries-body"), cnt = $("injuries-count");
  var char = getCurrentChar();
  var list = char ? rulesInjuries(char) : [];
  if (cnt) { cnt.textContent = list.length; cnt.style.display = list.length ? "inline-block" : "none"; }
  if (!box) return;
  if (!char) { box.innerHTML = ""; return; }
  var html = list.length ? "" : '<p class="ag-note">Травм нет.</p>';
  list.forEach(function(i) {
    var fx = (i.effects || []).map(injuryEffectLabel).filter(Boolean);
    if (i.daily) fx.push("максимум хитов −" + (i.days || 0) + " (сутки с\u00a0раной: " + (i.days || 0) + ")");
    var id = escapeHtml(JSON.stringify(i.id));
    html += '<div class="list-row inj-row"><div class="inj-main"><span class="inj-name">' + escapeHtml(i.name) + '</span>' +
      (fx.length ? '<span class="inj-fx">' + escapeHtml(fx.join(" · ")) + '</span>' : '') +
      (i.desc ? '<span class="inj-desc">' + escapeHtml(i.desc) + '</span>' : '') + '</div>' +
      '<div class="inj-acts">' + (i.daily ? '<button type="button" class="hp-act" onclick="injuryDay(' + id + ')">Прошли сутки</button>' : '') +
      '<button type="button" class="hp-act" onclick="injuryRemove(' + id + ')">Вылечить</button></div></div>';
  });
  var tables = _injuryTables(char);
  tables.forEach(function(t) {
    var key = escapeHtml(JSON.stringify(t.key)), lbl = escapeHtml(t.label);
    html += '<div class="list-row inj-add">' + (t.rows.some(function(r) { return r.from; }) ? '<button type="button" class="hp-act" onclick="injuryRollTable(' + key + ')">Бросить по\u00a0таблице ' + lbl + ' (к' + t.die + ')</button>' : '') +
      '<select onchange="injuryAddPick(this.value,' + key + ')" aria-label="Травма из\u00a0таблицы ' + lbl + '"><option value="">Выбрать из\u00a0' + (t.key ? lbl : 'таблицы') + '…</option>' +
      t.rows.map(function(r, k) { return '<option value="' + k + '">' + (r.from ? r.from + (r.to !== r.from ? "–" + r.to : "") + ": " : "") + escapeHtml(r.name) + '</option>'; }).join("") +
      '</select></div>';
    if (!t.key) html += '<p class="ag-note">Правило по\u00a0желанию мастера: он решает, когда бросать — например, при\u00a0критическом попадании по\u00a0персонажу, при\u00a00 хитов или\u00a0провале спасброска от\u00a0смерти на\u00a05 и\u00a0больше (DMG, с. 272).</p>';
  });
  if (!tables.length) html += '<p class="ag-note">В\u00a0правилах 2024 таблицы травм нет — её дают пакеты хоумбрю.</p>';
  html += _injuryFormHtml(char);
  box.innerHTML = html;
}
function _injuriesChanged(char, msg) {
  if (char.combat && char.combat.hpCurrent > rulesEffectiveHpMax(char)) char.combat.hpCurrent = rulesEffectiveHpMax(char);
  if (window.AppLog) AppLog.action("combat", msg);
  saveToLocal();
  renderInjuries();
  if (typeof updateHPDisplay === "function") updateHPDisplay();
  updateStatusBar();
}
// Добавить травму из строки таблицы (row — запись таблицы); возвращает запись персонажа.
function injuryAdd(char, row) {
  if (!char || !row) return null;
  if (!Array.isArray(char.injuries)) char.injuries = [];
  if (char.injuries.length >= 30) { showToast("У\u00a0персонажа уже 30 травм", "warn"); return null; }
  var e = injuriesClean([Object.assign({}, row, { id: "inj" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), days: 0 })])[0];
  if (!e) return null;
  char.injuries.push(e);
  _injuriesChanged(char, "травма: " + e.name);
  return e;
}
function injuryAddFromTable(char, n, key) {
  var t = _injuryTableBy(char, key);
  var row = t && t.rows.find(function(r) { return r.from && n >= r.from && n <= r.to; });
  if (t && !row) { showToast("к" + t.die + " = " + n + ": в\u00a0таблице " + t.label + " нет такой строки", "warn"); return null; }
  var e = injuryAdd(char, _injuryRowFor(t, row));
  if (e) showToast("Травма (к" + t.die + " = " + n + "): " + e.name, "warn");
  return e;
}
function injuryRollTable(key) {
  var char = getCurrentChar();
  var t = char && _injuryTableBy(char, key);
  if (!t) return;
  var cid = char.id;
  quickRoll({ label: "Травма (" + (t.key ? t.label : "DMG") + ")", sides: t.die, onResult: function(c) {
    var ch = (characters || []).find(function(x) { return x.id === cid; });
    if (ch) injuryAddFromTable(ch, c.natural, t.key);
  } });
}
function injuryAddPick(v, key) {
  var char = getCurrentChar();
  var t = char && _injuryTableBy(char, key);
  var row = t && v !== "" ? t.rows[parseInt(v, 10)] : null;
  if (row && injuryAdd(char, _injuryRowFor(t, row))) showToast("Травма: " + row.name, "success");
}
function injuryFormTarget(id) {
  var p = id && PACKS.find(function(x) { return x.id === id; }), d = $("inj-f-die");
  if (p && d) d.value = String(p.injuryDie || 20);
}
function injuryFormToggle() {
  _injFormOpen = !_injFormOpen;
  renderInjuries();
  var inp = $("inj-f-name");
  if (inp) inp.focus();
}
// Строка эффекта формы → эффект травмы (null — пусто или не разобрано).
function _injuryFormEffect(kind, v) {
  if (!kind) return null;
  var e = { kind: kind };
  if (kind === "checkDis" || kind === "checkAdv") {
    var st = Object.keys(INJURY_STAT_RU).find(function(k) { return INJURY_STAT_RU[k] === v.toUpperCase(); });
    if (st) e.stat = st; else e.skill = v;
  } else if (kind === "attackDis") e.range = /дальн/i.test(v) ? "ranged" : /рукоп|ближ/i.test(v) ? "melee" : "all";
  else if (kind === "speed" || kind === "hpMax") e.value = parseInt(v.replace("−", "-").replace(/\s+/g, ""), 10);
  return _injuryEffectClean(e);
}
function injuryFormSave() {
  var char = getCurrentChar();
  if (!char) return;
  var val = function(id) { return ($(id) || {}).value || ""; };
  var name = val("inj-f-name").trim();
  if (!name) { showToast("Введите название травмы", "warn"); return; }
  var effects = [];
  for (var k = 0; k < 3; k++) {
    var kind = val("inj-f-k" + k);
    if (!kind) continue;
    var fx = _injuryFormEffect(kind, val("inj-f-v" + k).trim());
    if (!fx) { showToast("Эффект " + (k + 1) + ": укажите навык, характеристику или\u00a0число", "warn"); return; }
    effects.push(fx);
  }
  var row = { name: name, desc: val("inj-f-desc").trim(), effects: effects, daily: !!($("inj-f-daily") || {}).checked };
  var target = val("inj-f-target");
  if (!target) {
    if (!injuryAdd(char, row)) return;
    _injFormOpen = false;
    renderInjuries();
    showToast("Травма: " + name, "success");
    return;
  }
  var p = PACKS.find(function(x) { return x.id === target; });
  if (!p) return;
  var die = packInjuryDie(val("inj-f-die")), from = parseInt(val("inj-f-from"), 10), to = parseInt(val("inj-f-to"), 10) || from;
  if (val("inj-f-from") !== "" && !(from >= 1 && to >= from && to <= die)) { showToast("Диапазон — от\u00a01 до\u00a0" + die + ", «от» не\u00a0больше «до»", "warn"); return; }
  var same = function(x) { return x.name.toLowerCase() === name.toLowerCase(); };
  var hit = from >= 1 && p.injuries.find(function(x) { return !same(x) && x.from && x.to <= die && from <= x.to && to >= x.from; });
  if (hit) { showToast("Диапазон пересекается с\u00a0«" + hit.name + "» (" + hit.from + "–" + hit.to + ")", "warn"); return; }
  var big = p.injuries.find(function(x) { return !same(x) && x.from && x.to > die; });
  if (big) { showToast("Строка «" + big.name + "» (" + big.from + "–" + big.to + ") не\u00a0помещается в\u00a0к" + die + " — выберите кость больше", "warn"); return; }
  if (!p.injuries.some(same) && p.injuries.length >= PACK_LIMITS.injuries) { showToast("В\u00a0пакете уже " + PACK_LIMITS.injuries + " травм", "warn"); return; }
  if (from >= 1) { row.from = from; row.to = to; }
  var old = p.injuries.find(same);
  var r = packEdit(target, function(pk) {
    pk.injuryDie = die;
    var i = pk.injuries.findIndex(same);
    if (i >= 0) { row.id = pk.injuries[i].id; row.name = pk.injuries[i].name; pk.injuries[i] = row; } else pk.injuries.push(row);
  });
  if (!r.ok) { showToast(r.error, "error"); return; }
  _injFormOpen = false;
  renderInjuries();
  showToast("Травма «" + name + "» " + (old ? "обновлена" : "сохранена") + " в\u00a0пакете «" + p.name + "»", "success");
}
function injuryRemove(id) {
  var char = getCurrentChar();
  if (!char) return;
  var i = rulesInjuries(char).find(function(x) { return x.id === id; });
  if (!i) return;
  char.injuries = char.injuries.filter(function(x) { return x !== i; });
  _injuriesChanged(char, "травма вылечена: " + i.name);
  showToast("«" + i.name + "» — вылечено", "success");
}
function injuryDay(id) {
  var char = getCurrentChar();
  var i = char && rulesInjuries(char).find(function(x) { return x.id === id; });
  if (!i || !i.daily) return;
  i.days = Math.min(999, (i.days || 0) + 1);
  _injuriesChanged(char, "травма «" + i.name + "»: сутки " + i.days);
  if (rulesInjuryHpDead(char)) {
    showToast("💀 Максимум хитов упал до\u00a00 — персонаж погиб", "error");
    if (typeof loadDeathSaves === "function") loadDeathSaves();
  }
}
