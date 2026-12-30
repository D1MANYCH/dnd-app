// ============================================================
// app-inventory.js — Инвентарь: предметы, сумки, оружие,
// пресеты, вес снаряжения
// ============================================================

function filterInventory(category, btn) {
currentFilterCategory = category;
document.querySelectorAll(".inventory-filters button").forEach(function(b) { b.classList.remove("active"); });
if (btn) btn.classList.add("active");
renderInventory();
}
// ── Slot system ──
// OSR slot system: все предметы занимают слоты
// weapon: 1h=1, 2h=2 | armor=3 | potion=1/2 | scroll=1 | tool/other=1
var ITEM_SLOTS = { weapon:1, armor:3, potion:0.5, scroll:1, tool:1, material:1, other:1 };
// BUILD-FIX-9 (rev3): местоположение предмета. Влияет на UX-тег и на расчёт слотов
// при «снятом» рюкзаке (только location:"backpack" выпадают из подсчёта/доступа).
var LOCATION_META = {
  backpack: { icon:"🎒", label:"в\u00a0рюкзаке" },
  worn:     { icon:"🧥", label:"на\u00a0теле" },
  wielded:  { icon:"✋", label:"в\u00a0руке" },
  belt:     { icon:"🪪", label:"на\u00a0поясе" },
  outside:  { icon:"🪢", label:"снаружи рюкзака" },
  stored:   { icon:"📦", label:"в\u00a0лагере" }
};
function _isBackpackOff(char) {
  return !!(char && char.equipState && char.equipState.backpackOff);
}
function _isItemActive(char, item) {
  // Предмет «активен» (доступен/занимает слот) если рюкзак надет ИЛИ предмет НЕ из рюкзака.
  if (!_isBackpackOff(char)) return true;
  return (item && item.location && item.location !== "backpack");
}
function toggleBackpackOff() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  if (!char.equipState) char.equipState = { backpackOff: false };
  char.equipState.backpackOff = !char.equipState.backpackOff;
  if (window.AppLog) AppLog.action("inventory", char.equipState.backpackOff ? "рюкзак снят" : "рюкзак надет");
  saveToLocal();
  renderInventory();
}
// РД-10: экипировано = на теле, в руке, на поясе; статус справа в строке
var RD_EQUIP_LOC = { worn:1, wielded:1, belt:1 };
// род по первому слову названия: «Кольчуга — надета», «Латы — надеты»
function rdWornWord(name) {
  var w = String(name || "").trim().split(/\s+/)[0].toLowerCase();
  if (/(ые|ие|ы|и)$/.test(w)) return "Надеты";
  if (/(ая|яя|а|я)$/.test(w)) return "Надета";
  if (/(ое|ее|о|е)$/.test(w)) return "Надето";
  return "Надет";
}
// дробь по-русски: 3 фнт, 0,2 фнт
function fmtDec(x, d) { return String(+(+x).toFixed(d)).replace(".", ","); }
function rdInvStatus(cat, item) {
  var loc = item && item.location;
  if (loc === "worn") return rdWornWord(item.name);
  if (loc === "wielded") return "В руках";
  if (loc === "belt") return "На поясе";
  if (loc === "outside") return "Снаружи";
  if (loc === "stored") return "В лагере";
  return "";
}
var BELT_LABELS = { weapon1:"Оружие 1", weapon2:"Оружие 2", rope:"Верёвка", shield:"Щит" };
var POUCH_STR_REQ = [8, 12, 16, 18]; // СИЛ для каждого мешочка
var POUCH_MAX = 500; // монет в мешочке

function getSlotsTotal(str) {
  // Base 10 slots + 1 per 2 STR above 10, min 6
  var base = 10;
  if (str >= 16) base = 15;
  else if (str >= 13) base = 12;
  else if (str >= 10) base = 10;
  else base = 7;
  return base;
}

function calcUsedSlots(char) {
  var used = 0;
  Object.keys(char.inventory).forEach(function(cat) {
    if (!Array.isArray(char.inventory[cat])) return;
    (char.inventory[cat] || []).forEach(function(item) {
      // BUILD-FIX-9 (rev3): если рюкзак снят, вещи в нём не занимают слотов.
      if (!_isItemActive(char, item)) return;
      var slotsEach = (item.slots !== undefined && item.slots !== null && item.slots !== "")
        ? parseFloat(item.slots)
        : (ITEM_SLOTS[cat] !== undefined ? ITEM_SLOTS[cat] : 1);
      used += slotsEach * (item.qty || 1);
    });
  });
  return used;
}

function updateSlotsDisplay() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var str = rulesStat(char, "str");
  var total = getSlotsTotal(str);
  var used = calcUsedSlots(char);
  var usedEl = $("inv-slots-used");
  var totalEl = $("inv-slots-total");
  var hintEl = $("inv-slots-str-hint");
  var fillEl = $("weight-fill");
  var owEl = $("overweight-warning");
  var owAmt = $("overweight-amount");
  if (usedEl) usedEl.textContent = used % 1 === 0 ? used : used.toFixed(1);
  if (totalEl) totalEl.textContent = total;
  if (hintEl) hintEl.textContent = "СИЛ: " + str;
  if (fillEl) {
    var pct = Math.min(100, (used / total) * 100);
    fillEl.style.width = pct + "%";
    fillEl.className = "inv-weight-fill" + (used > total ? " overweight" : used > total * 0.75 ? " warning" : "");
  }
  if (owEl) {
    if (used > total) {
      owEl.style.display = "flex";
      if (owAmt) owAmt.textContent = (used - total).toFixed(1);
    } else {
      owEl.style.display = "none";
    }
  }
  // update item slot tags
  if (usedEl) usedEl.className = "inv-slots-used" + (used > total ? " inv-slots-over" : "");
  // РД-10: нагрузка строкой под списком (240:158), перегруз — ⚠ и цвет опасности
  var loadEl = $("rd-inv-load");
  if (loadEl) {
    loadEl.textContent = (used > total ? "⚠ " : "") + "Нагрузка: " + (used % 1 === 0 ? used : used.toFixed(1)) + " / " + total + " слотов" + (used > total ? " — перегруз на " + String(+(used - total).toFixed(1)) + ": СИЛ " + str + " даёт только " + total : "");
    loadEl.classList.toggle("over", used > total);
    loadEl.title = "Слоты зависят от\u00a0Силы: СИЛ " + str + " даёт " + total + ". Перегруз — когда занято больше, чем даёт Сила.";
  }
  renderPouches();
  updateAttuneCount();
  }





function renderPouches() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var str = rulesStat(char, "str");
  var container = $("inv-pouches");
  if (!container) return;
  var totalCoins = (parseInt($("coin-cp")?.value, 10)||0) +
    (parseInt($("coin-sp")?.value, 10)||0) +
    (parseInt($("coin-ep")?.value, 10)||0) +
    (parseInt($("coin-gp")?.value, 10)||0) +
    (parseInt($("coin-pp")?.value, 10)||0);
  // РД-10: одна строка под монетами — «Вес: 0.20 фнт · 1 мешочек · до 500 монет»
  var _n = POUCH_STR_REQ.filter(function(r){ return str >= r; }).length;
  var _line = "Вес: " + fmtDec(totalCoins / 50, 2) + " фнт · ";
  _line += _n ? _n + " " + (_n === 1 ? "мешочек" : "мешочка") + " · до " + (_n * POUCH_MAX) + " монет" : "нет мешочков — нужна СИЛ 8+";
  if (totalCoins > _n * POUCH_MAX) _line += " · не унести " + (totalCoins - _n * POUCH_MAX);
  container.innerHTML = '<p class="rd-inv-wt">' + escapeHtml(_line) + '</p>';
  if (typeof rdExchPreview === "function") rdExchPreview();
}

function renderInventory() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const container = $("inventory-list");
if (!container) return;
if (firstLoadSkeleton("inv", "inventory-list", 5, "list", renderInventory)) return;
container.innerHTML = "";
let allItems = [];
Object.keys(char.inventory).forEach(function(category) {
(char.inventory[category] || []).forEach(function(item, index) {
allItems.push({ category: category, index: index, item: item });
});
});
// РД-10: фильтров нет — списки «Экипировано / Рюкзак», экипированное первым
{
  var _eq = allItems.filter(function(d) { return RD_EQUIP_LOC[d.item.location]; });
  var _bp = allItems.filter(function(d) { return !RD_EQUIP_LOC[d.item.location]; });
  allItems = _eq.concat(_bp);
  if (_eq.length) allItems[0].rdHead = "Экипировано";
  if (_bp.length) _bp[0].rdHead = "Рюкзак";
}
if (allItems.length === 0) {
container.innerHTML = "<div class=\"inventory-empty\">" + dndIcoHtml("inbox", 22) + " Нет предметов" + (currentFilterCategory !== "all" ? " в\u00a0этой категории" : "") + "</div>";
updateInventoryWeight();
updateSlotsDisplay();
return;
}
allItems.forEach(function(data, _idx) {
const item = data.item;
const totalWeight = fmtDec(item.weight * (item.qty || 1), 1);
const catName = CATEGORY_NAMES[data.category];
var _slotsEach = (item.slots !== undefined && item.slots !== null && item.slots !== "")
  ? parseFloat(item.slots)
  : (ITEM_SLOTS[data.category] !== undefined ? ITEM_SLOTS[data.category] : 1);
var itemSlots = _slotsEach * (item.qty || 1);
var slotsLabel = itemSlots % 1 !== 0 ? itemSlots.toFixed(1) + " сл." : itemSlots + " сл.";
// BUILD-FIX-9 (rev3): тег местоположения и приглушение если рюкзак снят и предмет в нём
var _locKey = item.location || "";
var _locMeta = LOCATION_META[_locKey];
var _locTagHtml = _locMeta ? '<span class="inv-meta-tag inv-loc-tag" title="' + _locMeta.label + '">' + _locMeta.label + '</span>' : '';
// FIN-6: бейдж настройки для магпредметов (attunable) — «⚙ настроен» / «⚙ не настроен»
var _attuneTagHtml = item.attunable
  ? '<span class="inv-meta-tag inv-attune-tag' + (item.attuned ? ' on' : '') + '" title="Настройка магического предмета">' + (item.attuned ? 'настроен' : 'не\u00a0настроен') + '</span>'
  : '';
var _attuneBtnHtml = item.attunable
  ? '<button class="btn btn-secondary btn-sm inv-attune-btn' + (item.attuned ? ' attuned' : '') + '" onclick="event.stopPropagation(); toggleAttuned(\'' + data.category + '\',' + data.index + ')">' + dndIcoHtml("settings", 13) + ' ' + (item.attuned ? 'Снять настройку' : 'Настроить') + '</button>'
  : '';
// ХБП-6: эффекты предмета; неактивный (не настроен / не надет) — приглушён
var _fxLabel = item.effects ? itemEffectsLabel(item.effects) : "";
var _fxTagHtml = _fxLabel ? "<span class=\"inv-meta-tag inv-fx-tag" + (rulesItemEffectActive(item) ? " on" : "") + "\" title=\"" + (rulesItemEffectActive(item) ? "Эффекты действуют" : (item.attunable ? "Действуют после настройки" : "Действуют, когда предмет надет или в руке")) + "\">" + escapeHtml(_fxLabel) + "</span>" : "";
// FIN-8: заряды предмета — бейдж «⚡ N/M» в мете + счётчик с кнопками ± в actions
var _maxCh = parseInt(item.maxCharges, 10) || 0;
var _curCh = _maxCh > 0 ? Math.max(0, Math.min(_maxCh, parseInt(item.charges, 10) || 0)) : 0;
var _chargesTagHtml = _maxCh > 0
  ? '<span class="inv-meta-tag inv-charges-tag' + (_curCh === 0 ? ' empty' : '') + '" title="Заряды' + (item.recharge === "none" ? " — не\u00a0восстанавливаются" : " — восстанавливаются на\u00a0продолжительном отдыхе") + '">заряды ' + _curCh + ' / ' + _maxCh + '</span>'
  : '';
var _chargesCtrlHtml = _maxCh > 0
  ? '<span class="inv-charges-ctrl">' +
      '<button class="inv-charge-btn" onclick="event.stopPropagation(); adjustItemCharges(\'' + data.category + '\',' + data.index + ',-1)"' + (_curCh <= 0 ? ' disabled' : '') + '>−</button>' +
      '<span class="inv-charges-label">' + dndIcoHtml("zap", 12) + ' ' + _curCh + '/' + _maxCh + '</span>' +
      '<button class="inv-charge-btn" onclick="event.stopPropagation(); adjustItemCharges(\'' + data.category + '\',' + data.index + ',1)"' + (_curCh >= _maxCh ? ' disabled' : '') + '>+</button>' +
    '</span>'
  : '';
var _stowed = (_isBackpackOff(char) && _locKey === "backpack");
const div = document.createElement("div");
div.className = "inv-item list-row rise" + (_stowed ? " inv-item-stowed" : "");
div.style.setProperty("--i", Math.min(_idx, 10)); // Дымка v5: stagger-появление
if (_stowed) div.style.opacity = "0.45";
div.dataset.category = data.category;
div.dataset.index = data.index;
div.innerHTML =
  '<div class="inv-item-main" onclick="toggleInvItem(this)">' +
    '<div class="inv-item-info">' +
      '<div class="inv-item-name">' + escapeHtml(item.name) + (_stowed ? ' <span style="color:var(--muted);font-size:var(--fs-12);">(в\u00a0снятом рюкзаке)</span>' : '') + '</div>' +
      '<div class="inv-item-meta">' +
        '<span class="inv-meta-tag">' + totalWeight + ' фнт</span>' +
        '<span class="inv-meta-tag inv-cat-tag">' + catName + '</span>' +
        '<span class="inv-meta-tag inv-slot-tag">' + slotsLabel + '</span>' +
        _locTagHtml +
        _attuneTagHtml +
        _chargesTagHtml +
        _fxTagHtml +
      '</div>' +
    '</div>' +
    (rdInvStatus(data.category, item)
      ? '<span class="inv-item-qty rd-inv-st">' + rdInvStatus(data.category, item) + '</span>'
      : ((Number(item.qty) || 1) === 1 && item.qty !== 0) ? ''
      : '<span class="inv-item-qty" title="Количество">×' + (item.qty === 0 ? 0 : (Number(item.qty) || 1)) + '</span>') +
    '<span class="inv-drag-handle" title="Перетащите, чтобы переместить предмет">⠿</span>' +
  '</div>' +
  '<div class="inv-item-body">' +
    (item.desc ? '<div class="inv-item-desc">' + escapeHtml(item.desc) + '</div>' : '') +
    '<div class="inv-item-actions">' +
      _chargesCtrlHtml +
      _attuneBtnHtml +
      (QS_ITEM_CATS.indexOf(data.category) !== -1 ? _qsBtnHtml(char, "item", item.qid, '\'item\',\'' + data.category + '\',' + data.index) : '') +
      '<button class="btn btn-secondary btn-sm inv-edit-btn" onclick="event.stopPropagation(); editItemDirect(\'' + data.category + '\',' + data.index + ')">' + dndIcoHtml("edit", 14) + ' Изменить</button>' +
      '<button class="btn btn-danger btn-sm inv-del-btn" onclick="event.stopPropagation(); deleteItemDirect(\'' + data.category + '\',' + data.index + ')">' + dndIcoHtml("trash", 14) + ' Удалить</button>' +
    '</div>' +
  '</div>';
div.setAttribute("draggable", "true");
div.classList.add("inv-draggable");
(function(cat, idx, el) {
  el.addEventListener("dragstart", function(ev) { invDragStart(ev, cat, idx); });
  el.addEventListener("dragover", function(ev) { invDragOver(ev, cat, idx); });
  el.addEventListener("dragleave", function(ev) { invDragLeave(ev, el); });
  el.addEventListener("drop", function(ev) { invDrop(ev); });
  el.addEventListener("dragend", function(ev) { invDragEnd(); });
  el.addEventListener("touchstart", function(ev) { invTouchStart(ev, cat, idx, el); }, { passive: true });
})(data.category, data.index, div);
if (data.rdHead) {
  var _h = document.createElement("h4");
  _h.className = "rd-inv-h";
  _h.textContent = data.rdHead;
  container.appendChild(_h);
}
container.appendChild(div);
});
_invDndInit();
updateInventoryWeight();
updateSlotsDisplay();
renderQuickDock();
// BUILD-FIX-9 (rev3): синхронизируем кнопку «Снять/Надет рюкзак»
var _btn = document.getElementById("inv-backpack-toggle");
if (_btn) {
  var _off = _isBackpackOff(char);
  _btn.innerHTML = (typeof dndIcon === "function" ? '<span class="dico">' + dndIcon("inventory", 16) + "</span> " : "🎒 ") + (_off ? "Рюкзак снят" : "Рюкзак надет");
  // STYLE-8c2: состояние кодирует класс (цвет текста), а не инлайновая заливка
  _btn.classList.toggle("inv-backpack-off", _off);
}
}
function toggleInvItem(mainEl) {
const item = mainEl.closest(".inv-item");
if (!item) return;
item.classList.toggle("expanded");
}
function editItemDirect(category, index) { openItemModal(category, index); }
function deleteItemDirect(category, index) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const item = char.inventory[category] && char.inventory[category][index];
const name = item ? item.name : "предмет";
showConfirmModal(
  "Удалить предмет?",
  "«" + name + "» будет удалён без\u00a0возможности восстановления.",
  function() {
    const c = characters.find(function(ch) { return ch.id === currentId; });
    if (!c) return;
    c.inventory[category].splice(index, 1);
    syncWornArmor(c, item, category, null, category);
    if (item && item.effects) itemEffectsRefresh();
    if (window.AppLog) AppLog.action("inventory", "предмет удалён: " + name, { cat: category });
    saveToLocal();
    renderInventory();
  }
);
}
function updateInventoryWeight() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
let totalWeight = 0;
Object.keys(char.inventory).forEach(function(category) {
(char.inventory[category] || []).forEach(function(item) {
totalWeight += (item.weight || 0) * (item.qty || 1);
});
});
const cp = parseInt(char.coins.cp, 10) || 0;
const sp = parseInt(char.coins.sp, 10) || 0;
const ep = parseInt(char.coins.ep, 10) || 0;
const gp = parseInt(char.coins.gp, 10) || 0;
const pp = parseInt(char.coins.pp, 10) || 0;
const coinWeight = (cp + sp + ep + gp + pp) / 50;
totalWeight += coinWeight;
totalWeight = parseFloat(totalWeight.toFixed(1));
const strMod = rulesStat(char, "str");
const carryCapacity = strMod * 15;
// Update weight display
const totalWeightEl = $("total-weight");
if (totalWeightEl) totalWeightEl.textContent = fmtDec(totalWeight, 1);
const capNumEl = $("carry-capacity-num");
if (capNumEl) capNumEl.textContent = carryCapacity;
// Legacy element for compatibility
const carryCapacityEl = $("carry-capacity");
if (carryCapacityEl) carryCapacityEl.textContent = "Грузоподъёмность: " + carryCapacity + " фнт";
// AUD-8 (L29): полоса и бейдж перегруза — только у модели слотов (updateSlotsDisplay),
// иначе две модели перетирали один индикатор
// Coin weight — подпись «Вес:» обязательна: без неё число читается как сумма
const cwEl = $("coin-weight");
if (cwEl) cwEl.textContent = "Вес: " + fmtDec(coinWeight, 2) + " фнт";
}
// FIN-6: настройка магпредметов (лимит 3). countAttuned — чистая (без DOM/currentId).
function countAttuned(char) {
  if (!char || !char.inventory) return 0;
  var n = 0;
  Object.keys(char.inventory).forEach(function(cat) {
    if (!Array.isArray(char.inventory[cat])) return;
    char.inventory[cat].forEach(function(it) { if (it && it.attuned) n++; });
  });
  return n;
}
// Есть ли у персонажа хоть один attunable-предмет (для показа счётчика/подсказок).
function _hasAttunable(char) {
  if (!char || !char.inventory) return false;
  return Object.keys(char.inventory).some(function(cat) {
    return Array.isArray(char.inventory[cat]) && char.inventory[cat].some(function(it){ return it && it.attunable; });
  });
}
// Переключить настройку предмета. AUD-8 (L30): больше трёх настроиться нельзя (DMG стр.138).
function toggleAttuned(category, index) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var item = char.inventory[category] && char.inventory[category][index];
  if (!item || !item.attunable) return;
  if (!item.attuned) {
    var _attLimit = rulesAttuneLimit(char);
    if (countAttuned(char) >= _attLimit) { showToast("⚠ Уже настроено " + _attLimit + " " + (_attLimit > 4 ? "предметов" : "предмета") + " — сначала снимите настройку с\u00a0одного", "error"); return; }
    item.attuned = true;
    var n = countAttuned(char);
    showToast("⚙ Настроен: " + item.name + " (" + n + "/" + _attLimit + ")", "success");
  } else {
    item.attuned = false;
    showToast("⚙ Настройка снята: " + item.name, "info");
  }
  if (window.AppLog) AppLog.action("inventory", (item.attuned ? "настроен: " : "снята настройка: ") + item.name);
  saveToLocal();
  renderInventory();
  if (item.effects && item.effects.length) itemEffectsRefresh();
  else if (rulesSoulOfArtifice(char) || charClassLevel(char, "Изобретатель") >= 20) calcStats();
}
// Обновить счётчик «⚙ N/3» в шапке вкладки (скрыт, если нет attunable-предметов и настроек).
function updateAttuneCount() {
  var el = document.getElementById("inv-attune-count");
  if (!el) return;
  var char = currentId ? getCurrentChar() : null;
  var n = char ? countAttuned(char) : 0;
  if (!char || (n === 0 && !_hasAttunable(char))) { el.style.display = "none"; return; }
  el.style.display = "";
  el.innerHTML = (typeof dndIcon === "function" ? '<span class="dico">' + dndIcon("settings", 14) + "</span> " : "⚙ ") + n + "/" + rulesAttuneLimit(char);
  el.classList.toggle("over", n > rulesAttuneLimit(char));
}
// FIN-8: изменить заряды предмета на delta (кламп 0..maxCharges). Не трогает qty.
function adjustItemCharges(category, index, delta) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var item = char.inventory[category] && char.inventory[category][index];
  if (!item) return;
  var max = parseInt(item.maxCharges, 10) || 0;
  if (max <= 0) return;
  var cur = Math.max(0, Math.min(max, parseInt(item.charges, 10) || 0));
  var next = Math.max(0, Math.min(max, cur + delta));
  if (next === cur) return;
  item.charges = next;
  if (window.AppLog) AppLog.action("inventory", "заряды: " + item.name + " " + next + "/" + max);
  saveToLocal();
  renderInventory();
}
function openItemModal(category, slotIndex) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
if (!category) category = currentFilterCategory !== "all" ? currentFilterCategory : "weapon";
safeSet("item-category", category);
safeSet("item-slot-index", slotIndex);
safeSet("new-item-category", category);
syncItemArmorFields();
const titleEl = $("item-modal-title");
const nameEl = $("new-item-name");
clearFieldError(nameEl);
const qtyEl = $("new-item-qty");
const weightEl = $("new-item-weight");
const descEl = $("new-item-desc");
if (slotIndex >= 0 && char.inventory[category] && char.inventory[category][slotIndex]) {
const item = char.inventory[category][slotIndex];
if (titleEl) titleEl.textContent = "Редактировать предмет";
if (nameEl) nameEl.value = item.name || "";
if (qtyEl) qtyEl.value = item.qty || 1;
if (weightEl) weightEl.value = item.weight || 0;
const slotsInpEdit = $("new-item-slots");
if (slotsInpEdit) slotsInpEdit.value = (item.slots !== undefined && item.slots !== null) ? item.slots : "";
const locInpEdit = $("new-item-location");
if (locInpEdit) locInpEdit.value = item.location || "";
const attuneInpEdit = $("new-item-attune");
if (attuneInpEdit) attuneInpEdit.checked = !!item.attunable;
// FIN-8: заряды
var _chMaxEd = parseInt(item.maxCharges, 10) || 0;
const chInpEd = $("new-item-charges");
if (chInpEd) chInpEd.value = _chMaxEd > 0 ? (parseInt(item.charges, 10) || 0) : "";
const chMaxInpEd = $("new-item-maxcharges");
if (chMaxInpEd) chMaxInpEd.value = _chMaxEd > 0 ? _chMaxEd : "";
const rechInpEd = $("new-item-recharge");
if (rechInpEd) rechInpEd.value = item.recharge === "none" ? "none" : "dawn";
var _arm = rulesItemArmor(item);
safeSet("new-item-armorbase", _arm.base);
safeSet("new-item-acbonus", _arm.bonus || "");
// Доспех, добавленный из каталога до появления поля, — основа и бонус по имени из каталога
if (category === "armor" && !_arm.base && typeof window.ensureMagicItems === "function") {
  window.ensureMagicItems().then(function () {
    var mi = (window.MAGIC_ITEMS || []).find(function (m) { return m.armorBase && m.name === item.name; });
    if (mi && $("new-item-armorbase") && !$("new-item-armorbase").value) {
      safeSet("new-item-armorbase", mi.armorBase);
      safeSet("new-item-acbonus", mi.acBonus || "");
    }
  }).catch(function () {});
}
itemEffectsRender(item.effects);
if (descEl) descEl.value = item.desc || "";
} else {
if (titleEl) titleEl.textContent = "Добавить предмет";
if (nameEl) nameEl.value = "";
if (qtyEl) qtyEl.value = 1;
if (weightEl) weightEl.value = 0;
const slotsInpNew = $("new-item-slots");
if (slotsInpNew) slotsInpNew.value = "";
const locInpNew = $("new-item-location");
if (locInpNew) locInpNew.value = "";
const attuneInpNew = $("new-item-attune");
if (attuneInpNew) attuneInpNew.checked = false;
// FIN-8: заряды — сброс
const chInpNew = $("new-item-charges");
if (chInpNew) chInpNew.value = "";
const chMaxInpNew = $("new-item-maxcharges");
if (chMaxInpNew) chMaxInpNew.value = "";
const rechInpNew = $("new-item-recharge");
if (rechInpNew) rechInpNew.value = "dawn";
safeSet("new-item-armorbase", "");
safeSet("new-item-acbonus", "");
itemEffectsRender([]);
if (descEl) descEl.value = "";
}
packTargetFill("new-item-target", char.edition === "2024" ? "2024" : "2014", slotIndex >= 0);
const modal = $("item-modal");
if (modal) modal.classList.add("active");
}
function closeItemModal() {
const modal = $("item-modal");
if (modal) modal.classList.remove("active");
}
// Поля «Доспех для КД» в форме предмета — только у категории «Броня».
function syncItemArmorFields() {
var sel = $("new-item-armorbase");
if (sel && sel.options && !sel.options.length && typeof ARMOR_PRESETS !== "undefined") {
  sel.innerHTML = '<option value="">— не\u00a0выбрано —</option>' + ARMOR_PRESETS.filter(function (p) { return p.id !== "none"; }).map(function (p) {
    return '<option value="' + p.id + '">' + escapeHtml(p.name) + ' (КД ' + p.baseAC + ')</option>';
  }).join("") + '<option value="shield">Щит (+2)</option>';
}
var box = $("item-armor-fields");
if (box) box.style.display = ($("new-item-category")?.value === "armor") ? "" : "none";
}
// Надетый доспех или щит из инвентаря ↔ броня на листе (combat.armorId/armorItem, hasShield/shieldItem).
// prev — запись до правки (null у нового), item — после (null при удалении).
function syncWornArmor(char, prev, prevCat, item, cat) {
var c = char.combat;
if (!c) return;
var a = (item && cat === "armor") ? rulesItemArmor(item) : { base: "", bonus: 0 };
var loc = item ? item.location : "";
var wear = !!a.base && a.base !== "shield" && loc === "worn";
var hold = a.base === "shield" && (loc === "worn" || loc === "wielded");
var wasArmor = !!(prev && prevCat === "armor" && c.armorItem && prev.name === c.armorItem);
var wasShield = !!(prev && prevCat === "armor" && c.shieldItem && prev.name === c.shieldItem);
// Правка без смены надетости/основы не перебивает броню, выбранную на листе
var changed = !prev || !item || prevCat !== cat || prev.name !== item.name || prev.location !== loc ||
  prev.armorBase !== item.armorBase || prev.acBonus !== item.acBonus;
if (!wasArmor && !wasShield && !((wear || hold) && changed)) return;
var armorWas = c.armorId + "|" + c.armorItem, shieldWas = !!c.hasShield;
if (wasArmor && !wear) { c.armorId = "none"; c.armorItem = ""; }
if (wasShield && !hold) { c.hasShield = false; c.shieldItem = ""; }
if (wear && (wasArmor || changed)) {
  (char.inventory.armor || []).forEach(function (it) {
    var b = it && rulesItemArmor(it).base;
    if (it !== item && it.location === "worn" && b && b !== "shield") it.location = "backpack";
  });
  c.armorId = a.base;
  c.armorItem = item.name;
}
if (hold && (wasShield || changed)) { c.hasShield = true; c.shieldItem = item.name; }
if (typeof calculateAC === "function") calculateAC();
if (typeof updateStatusBar === "function") updateStatusBar();
if (wear && c.armorId + "|" + c.armorItem !== armorWas && typeof armorWarnToast === "function") armorWarnToast(char);
if (hold && !shieldWas && typeof shieldHandsToast === "function") shieldHandsToast(char);
}
function submitItem() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const category = $("new-item-category")?.value || document.getElementById("item-category")?.value || "weapon";
const origCategory = document.getElementById("item-category")?.value || category;
const _slotRaw = $("item-slot-index")?.value; const slotIndex = (_slotRaw !== undefined && _slotRaw !== "" && _slotRaw !== null) ? parseInt(_slotRaw, 10) : -1;
const name = $("new-item-name")?.value?.trim() || "";
if (!name) { showFieldError("new-item-name", "Введите название предмета"); return; }
const newItem = {
name: name,
qty: parseInt($("new-item-qty")?.value, 10) || 1,
weight: parseFloat($("new-item-weight")?.value) || 0,
slots: $("new-item-slots")?.value !== "" ? parseFloat($("new-item-slots")?.value) : undefined,
location: $("new-item-location")?.value || undefined,
desc: $("new-item-desc")?.value || ""
};
// FIN-6: настройка магпредмета. Чекбокс = attunable; состояние attuned сохраняем
// из старой записи при редактировании (снятие attunable гасит и attuned).
var _prevItem = (slotIndex >= 0 && char.inventory[origCategory]) ? char.inventory[origCategory][slotIndex] : null;
if (_prevItem && _prevItem.qid) newItem.qid = _prevItem.qid; // РД-8: ссылка слота быстрого доступа
if ($("new-item-attune")?.checked) {
newItem.attunable = true;
if (_prevItem && _prevItem.attuned) newItem.attuned = true;
}
// FIN-8: заряды. maxCharges>0 включает механику; charges клампится 0..max
// (пусто → полный запас). recharge "none" отключает восстановление на отдыхе.
var _maxChIn = parseInt($("new-item-maxcharges")?.value, 10) || 0;
if (_maxChIn > 0) {
newItem.maxCharges = _maxChIn;
var _curRaw = $("new-item-charges")?.value;
var _curChIn = (_curRaw !== undefined && _curRaw !== "" && _curRaw !== null) ? (parseInt(_curRaw, 10) || 0) : _maxChIn;
newItem.charges = Math.max(0, Math.min(_maxChIn, _curChIn));
newItem.recharge = ($("new-item-recharge")?.value === "none") ? "none" : "dawn";
}
if (category === "armor") {
var _armBase = $("new-item-armorbase")?.value || "";
var _acBonus = parseInt($("new-item-acbonus")?.value, 10) || 0;
if (_armBase) newItem.armorBase = _armBase;
if (_acBonus) newItem.acBonus = _acBonus;
}
var _fx = itemEffectsRead();
if (_fx.length) newItem.effects = _fx;
var _isEdit = !!(slotIndex >= 0 && char.inventory[origCategory] && char.inventory[origCategory][slotIndex]);
// ХБП-6б: «сохранить в пакет» — запись в пакет, предмет у персонажа становится копией пакета;
// предмет из каталога пакета (или прежняя копия с тем же именем) помнит пакет.
var _iTarget = (!_isEdit && $("new-item-target")) ? $("new-item-target").value : "";
if (_iTarget) {
  var _pe = packItemFromInv(newItem, category);
  var _ir = _pe ? packAddEntry(_iTarget, "items", _pe) : { ok: false, error: "Предмет не сохранён в пакет" };
  if (!_ir.ok) { showToast(_ir.error, "error"); return; }
  newItem.pack = _iTarget;
} else if (_prevItem && _prevItem.pack && _prevItem.name === name) {
  newItem.pack = _prevItem.pack;
} else {
  var _pkI = packItems(char, window.MAGIC_ITEMS).find(function(x) { return x.name === name; });
  if (_pkI) newItem.pack = _pkI.pack;
}
if (!char.inventory[category]) char.inventory[category] = [];
if (slotIndex >= 0 && char.inventory[origCategory] && char.inventory[origCategory][slotIndex]) {
// Редактирование существующего предмета
if (origCategory === category) {
// Категория не менялась — заменяем на месте
char.inventory[category][slotIndex] = newItem;
} else {
// Категория изменилась — удаляем из старой, добавляем в новую
// (раньше предмет дублировался: оставался в старой + копия в новой)
char.inventory[origCategory].splice(slotIndex, 1);
char.inventory[category].push(newItem);
}
} else {
char.inventory[category].push(newItem);
}
syncWornArmor(char, _prevItem, origCategory, newItem, category);
var _fxChanged = (_prevItem && _prevItem.effects) || newItem.effects;
if (window.AppLog) AppLog.action("inventory", (_isEdit ? "предмет изменён: " : "предмет добавлен: ") + name + (_iTarget ? " (+пакет «" + packName(_iTarget) + "»)" : ""), { cat: category, qty: newItem.qty });
if (_iTarget) showToast(escapeHtml(name) + " — сохранено и в пакет «" + escapeHtml(packName(_iTarget)) + "»", "success");
saveToLocal();
closeItemModal();
renderInventory();
if (_fxChanged) itemEffectsRefresh();
}

// ХБП-6: таблица эффектов предмета (rulesItemEffects в rules.js) — строки { kind, value, stat? }.
var ITEM_EFFECT_KINDS = [["ac", "+N к КД"], ["save", "+N к спасброскам"], ["saveOne", "+N к спасброску"], ["check", "+N к проверкам характеристик"], ["skill", "+N к навыку"], ["stat", "Характеристика = N"], ["statAdd", "Характеристика +N (до 20)"],
  ["attack", "+N к атаке оружием"], ["damage", "+N к урону оружием"], ["speed", "+N фт к скорости"]];
var ITEM_EFFECT_STAT_LABELS = { str: "СИЛ", dex: "ЛОВ", con: "ТЕЛ", int: "ИНТ", wis: "МУД", cha: "ХАР" };
// МОД-1: виды со своей характеристикой и с выбором «ближний / дальний бой»
var ITEM_EFFECT_STAT_KINDS = ["stat", "statAdd", "saveOne"];
var ITEM_EFFECT_RANGES = [["", "любым"], ["melee", "рукопашным"], ["ranged", "дальнобойным"]];
function itemEffectsClean(list) {
  if (!Array.isArray(list)) return [];
  var out = [];
  list.forEach(function(e) {
    if (!e || out.length >= 8) return;
    var kind = ITEM_EFFECT_KINDS.some(function(k) { return k[0] === e.kind; }) ? e.kind : "";
    var v = Math.round(Number(e.value)) || 0;
    if (!kind || !v) return;
    var row = { kind: kind };
    if (ITEM_EFFECT_STAT_KINDS.indexOf(kind) !== -1) {
      if (ITEM_EFFECT_STATS.indexOf(e.stat) === -1) return;
      row.stat = e.stat;
      v = kind === "stat" ? Math.max(1, Math.min(30, v)) : kind === "statAdd" ? Math.max(-5, Math.min(10, v)) : Math.max(-5, Math.min(5, v));
    } else if (kind === "skill") {
      if (!skills.some(function(s) { return s.name === e.skill; })) return;
      row.skill = e.skill;
      v = Math.max(-10, Math.min(10, v));
    } else if (kind === "speed") v = Math.max(-30, Math.min(60, v));
    else v = Math.max(-5, Math.min(5, v));
    if ((kind === "attack" || kind === "damage") && (e.range === "melee" || e.range === "ranged")) row.range = e.range;
    row.value = v;
    out.push(row);
  });
  return out;
}
// Подпись эффектов для строки инвентаря: «+1 КД · +1 спасброски · СИЛ 19».
function itemEffectsLabel(list) {
  return itemEffectsClean(list).map(function(e) {
    var sv = (e.value > 0 ? "+" : "") + e.value;
    if (e.kind === "ac") return sv + " КД";
    if (e.kind === "save") return sv + " спасброски";
    if (e.kind === "check") return sv + " проверки";
    if (e.kind === "saveOne") return sv + " спасбросок " + ITEM_EFFECT_STAT_LABELS[e.stat];
    if (e.kind === "skill") return sv + " " + e.skill;
    if (e.kind === "speed") return sv + " фт скорость";
    if (e.kind === "attack" || e.kind === "damage")
      return sv + (e.kind === "attack" ? " атака" : " урон") + (e.range === "melee" ? " вблизи" : e.range === "ranged" ? " издали" : "");
    return ITEM_EFFECT_STAT_LABELS[e.stat] + (e.kind === "stat" ? " " + e.value : " " + sv);
  }).join(" · ");
}
function _itemEffectRowHtml(e) {
  e = e || { kind: "ac", value: 1 };
  var isStat = ITEM_EFFECT_STAT_KINDS.indexOf(e.kind) !== -1, isHit = e.kind === "attack" || e.kind === "damage";
  return "<div class=\"item-charges-row item-effect-row\">" +
    "<select class=\"ie-kind\" onchange=\"_itemEffectSync(this)\" title=\"Эффект\">" + ITEM_EFFECT_KINDS.map(function(k) {
      return "<option value=\"" + k[0] + "\"" + (k[0] === e.kind ? " selected" : "") + ">" + k[1] + "</option>";
    }).join("") + "</select>" +
    "<select class=\"ie-stat\" title=\"Характеристика\"" + (isStat ? "" : " style=\"display:none\"") + ">" + ITEM_EFFECT_STATS.map(function(k) {
      return "<option value=\"" + k + "\"" + (k === e.stat ? " selected" : "") + ">" + ITEM_EFFECT_STAT_LABELS[k] + "</option>";
    }).join("") + "</select>" +
    "<select class=\"ie-skill\" title=\"Навык\"" + (e.kind === "skill" ? "" : " style=\"display:none\"") + ">" + skills.map(function(s) {
      return "<option value=\"" + s.name + "\"" + (s.name === e.skill ? " selected" : "") + ">" + s.name + "</option>";
    }).join("") + "</select>" +
    "<select class=\"ie-range\" title=\"Каким оружием\"" + (isHit ? "" : " style=\"display:none\"") + ">" + ITEM_EFFECT_RANGES.map(function(r) {
      return "<option value=\"" + r[0] + "\"" + (r[0] === (e.range || "") ? " selected" : "") + ">" + r[1] + "</option>";
    }).join("") + "</select>" +
    "<input type=\"number\" class=\"ie-value\" value=\"" + (parseInt(e.value, 10) || 0) + "\" title=\"N\">" +
    "<button type=\"button\" class=\"btn btn-secondary btn-sm\" onclick=\"this.parentNode.remove()\" title=\"Убрать эффект\" aria-label=\"Убрать эффект\">✕</button></div>";
}
function itemEffectsRender(list) {
  var box = $("item-effects-rows");
  if (box) box.innerHTML = itemEffectsClean(list).map(_itemEffectRowHtml).join("");
}
function itemEffectAddRow() {
  var box = $("item-effects-rows");
  if (box) box.insertAdjacentHTML("beforeend", _itemEffectRowHtml());
}
function _itemEffectSync(sel) {
  var st = sel.parentNode.querySelector(".ie-stat");
  if (st) st.style.display = ITEM_EFFECT_STAT_KINDS.indexOf(sel.value) !== -1 ? "" : "none";
  var sk = sel.parentNode.querySelector(".ie-skill");
  if (sk) sk.style.display = sel.value === "skill" ? "" : "none";
  var rg = sel.parentNode.querySelector(".ie-range");
  if (rg) rg.style.display = (sel.value === "attack" || sel.value === "damage") ? "" : "none";
}
function itemEffectsRead() {
  var box = $("item-effects-rows");
  if (!box) return [];
  return itemEffectsClean(Array.prototype.map.call(box.querySelectorAll(".item-effect-row"), function(row) {
    return { kind: row.querySelector(".ie-kind").value, stat: row.querySelector(".ie-stat").value, value: row.querySelector(".ie-value").value,
      skill: (row.querySelector(".ie-skill") || {}).value,
      range: (row.querySelector(".ie-range") || {}).value };
  }));
}
// Эффекты предмета изменились — пересчитать характеристики, спасброски, КД и максимум ХП.
function itemEffectsRefresh() {
  if (typeof calcStats === "function") calcStats();
  if (typeof calculateAC === "function") calculateAC();
  if (typeof recalculateHP === "function") recalculateHP();
  if (typeof updateSlotsDisplay === "function") updateSlotsDisplay();
}

// REQ-4b: пикер магических предметов из каталога (magic-items.js, грузится лениво).
// Тип предмета каталога → категория инвентаря.
var MAGIC_TYPE_TO_CATEGORY = {
  weapon:"weapon", armor:"armor", shield:"armor", potion:"potion", scroll:"scroll",
  ring:"other", rod:"other", staff:"other", wand:"other", wondrous:"other"
};
var MAGIC_RARITY_ORDER = { common:0, uncommon:1, rare:2, very_rare:3, legendary:4, artifact:5 };

function openMagicCatalog() {
  if (typeof showToast === "function") showToast("Загружаем каталог…", "info");
  var ensure = (typeof window.ensureMagicItems === "function") ? window.ensureMagicItems() : Promise.resolve();
  ensure.then(function () {
    // STYLE-8M-3: каталог — экран; форма предмета закрывается и вернётся из closeMagicCatalog.
    if (typeof _closeOpenModals === "function") _closeOpenModals();
    if (typeof showScreen === "function") showScreen("magiccatalog");
    var s = document.getElementById("magic-catalog-search"); if (s) s.value = "";
    var t = document.getElementById("magic-catalog-type"); if (t) t.value = "";
    var r = document.getElementById("magic-catalog-rarity"); if (r) r.value = "";
    renderMagicCatalog();
    if (s) s.focus();
  }).catch(function (e) {
    if (window.__catchLog) window.__catchLog("magic-catalog:load", e);
    if (typeof showToast === "function") showToast("Не\u00a0удалось загрузить каталог: " + (e && e.message ? e.message : e), "error");
  });
}
function closeMagicCatalog() {
  if (typeof currentScreenName !== "function" || currentScreenName() !== "magiccatalog") return;
  screenBack();
  openModal("item-modal");
}
// ХБП-6б: каталог книг + магпредметы включённых пакетов персонажа (с меткой пакета).
function _magicCatalogAll() {
  var base = window.MAGIC_ITEMS || [];
  return base.concat(packItems(getCurrentChar(), base));
}
function renderMagicCatalog() {
  var items = _magicCatalogAll();
  var q = ((document.getElementById("magic-catalog-search") || {}).value || "").toLowerCase().trim();
  var ft = (document.getElementById("magic-catalog-type") || {}).value || "";
  var fr = (document.getElementById("magic-catalog-rarity") || {}).value || "";
  var R = window.MAGIC_ITEM_RARITY || {}, T = window.MAGIC_ITEM_TYPE || {};
  var filtered = items.filter(function (it) {
    if (ft && it.type !== ft) return false;
    if (fr && it.rarity !== fr) return false;
    if (q && it.name.toLowerCase().indexOf(q) === -1 && (it.nameEn || "").toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
  filtered.sort(function (a, b) {
    var ra = MAGIC_RARITY_ORDER[a.rarity] || 0, rb = MAGIC_RARITY_ORDER[b.rarity] || 0;
    if (ra !== rb) return ra - rb;
    return a.name.localeCompare(b.name, "ru");
  });
  var countEl = document.getElementById("magic-catalog-count");
  if (countEl) countEl.textContent = "Найдено: " + filtered.length + " из " + items.length;
  var listEl = document.getElementById("magic-catalog-list");
  if (!listEl) return;
  if (!filtered.length) { listEl.innerHTML = '<div class="magic-catalog-empty">Ничего не\u00a0найдено</div>'; return; }
  listEl.innerHTML = filtered.map(function (it) {
    var attune = it.attune ? '\u00a0·\u00a0' + dndIcoHtml("settings", 12) + ' настройка' : '';
    var pkL = it.pack && typeof SOURCE_LABELS !== "undefined" ? SOURCE_LABELS["HB:" + it.pack] : null;
    var tail = it.pack ? dndIcoHtml("home", 12) + ' ' + escapeHtml(pkL ? pkL.short : packName(it.pack)) : escapeHtml(it.nameEn || '');
    return '<button type="button" class="magic-catalog-item list-row rarity-' + it.rarity + '" onclick="fillFromMagicItem(\'' + it.id + '\')">' +
      '<div class="mci-top"><span class="mci-name">' + escapeHtml(it.name) + '</span>' +
      '<span class="mci-rarity">' + escapeHtml(R[it.rarity] || it.rarity) + '</span></div>' +
      '<div class="mci-meta">' + escapeHtml(T[it.type] || it.type) + attune + '\u00a0·\u00a0' + tail + '</div>' +
      '<div class="mci-desc">' + escapeHtml(it.desc || '') + '</div>' +
      '</button>';
  }).join("");
}
function fillFromMagicItem(id) {
  var items = _magicCatalogAll();
  var it = null;
  for (var i = 0; i < items.length; i++) { if (items[i].id === id) { it = items[i]; break; } }
  if (!it) return;
  var R = window.MAGIC_ITEM_RARITY || {};
  var nameEl = document.getElementById("new-item-name");
  var wEl = document.getElementById("new-item-weight");
  var dEl = document.getElementById("new-item-desc");
  var cEl = document.getElementById("new-item-category");
  if (nameEl) nameEl.value = it.name;
  if (wEl) wEl.value = (typeof it.weight === "number") ? it.weight : 0;
  if (cEl) cEl.value = MAGIC_TYPE_TO_CATEGORY[it.type] || "other";
  syncItemArmorFields();
  safeSet("new-item-armorbase", it.armorBase || "");
  safeSet("new-item-acbonus", it.acBonus || "");
  // FIN-6: перенос флага настройки из каталога в чекбокс модалки
  var aEl = document.getElementById("new-item-attune");
  if (aEl) aEl.checked = !!it.attune;
  itemEffectsRender(it.effects);
  // FIN-8: перенос зарядов из каталога (палочки/посохи/жезлы) — полный запас
  var _catCh = parseInt(it.charges, 10) || 0;
  var chEl = document.getElementById("new-item-charges");
  var chMaxEl = document.getElementById("new-item-maxcharges");
  var rechEl = document.getElementById("new-item-recharge");
  if (chEl) chEl.value = _catCh > 0 ? _catCh : "";
  if (chMaxEl) chMaxEl.value = _catCh > 0 ? _catCh : "";
  if (rechEl) rechEl.value = (it.recharge === "none") ? "none" : "dawn";
  if (dEl) {
    var meta = (R[it.rarity] || it.rarity) + (it.attune ? ", требует настройки" : "");
    dEl.value = (it.desc || "") + "\n(" + meta + ". " + (it.pack ? "Пакет «" + packName(it.pack) + "»" : (it.nameEn || "")) + ")";
  }
  closeMagicCatalog();
  if (typeof showToast === "function") showToast("Выбрано: " + it.name + " — проверьте и\u00a0сохраните", "success");
}

// FIN-5: пикер обычного снаряжения (gear-catalog.js, грузится лениво) + наборы PHB.
// Наборы (GEAR_PACKS) живут в data.js — доступны сразу, без ленивой загрузки.
var GEAR_CAT_LABELS = { other:"Прочее", tool:"Инструмент", material:"Материал/фокус", potion:"Зелье", weapon:"Оружие", armor:"Броня", scroll:"Свиток", mount:"Ездовое", vehicle:"Транспорт" };
// FIN-9: mount/vehicle нет в ITEM_ICONS — свои иконки для пикера (в инвентарь падают как «Прочее»).
var GEAR_EXTRA_ICONS = { mount:"🐴", vehicle:"🛞" };
// 7 канонических наборов PHB — короткое имя для чипа → точный ключ GEAR_PACKS.
// (ключ "набор исследователя" в UI не показываем — это дубль "набор подземелий";
//  он остаётся в GEAR_PACKS для матчинга startingEquipment старых билдов.)
var GEAR_PACK_DISPLAY = [
  { key:"набор путешественника", name:"Путешественника" },
  { key:"набор подземелий",      name:"Исследователя подземелий" },
  { key:"набор учёного",         name:"Учёного" },
  { key:"набор священника",      name:"Священника" },
  { key:"набор артиста",         name:"Артиста" },
  { key:"набор дипломата",       name:"Дипломата" },
  { key:"набор взломщика",       name:"Взломщика" }
];

function openGearCatalog() {
  if (typeof showToast === "function") showToast("Загружаем каталог…", "info");
  var ensure = (typeof window.ensureGearCatalog === "function") ? window.ensureGearCatalog() : Promise.resolve();
  ensure.then(function () {
    if (typeof _closeOpenModals === "function") _closeOpenModals();
    if (typeof showScreen === "function") showScreen("gearcatalog");
    var s = document.getElementById("gear-catalog-search"); if (s) s.value = "";
    var c = document.getElementById("gear-catalog-cat"); if (c) c.value = "";
    renderGearPacks();
    renderGearCatalog();
    if (s) s.focus();
  }).catch(function (e) {
    if (window.__catchLog) window.__catchLog("gear-catalog:load", e);
    if (typeof showToast === "function") showToast("Не\u00a0удалось загрузить каталог: " + (e && e.message ? e.message : e), "error");
  });
}
function closeGearCatalog() {
  if (typeof currentScreenName !== "function" || currentScreenName() !== "gearcatalog") return;
  screenBack();
  openModal("item-modal");
}
function renderGearPacks() {
  var el = document.getElementById("gear-packs-list");
  if (!el) return;
  var PACKS = window.GEAR_PACKS || {};
  el.innerHTML = GEAR_PACK_DISPLAY.filter(function (p) { return PACKS[p.key]; }).map(function (p) {
    var n = PACKS[p.key].length;
    return '<button type="button" class="btn btn-secondary btn-sm gear-pack-btn" onclick="addPackToInventory(\'' + p.key + '\')">' + dndIcoHtml("inventory", 14) + ' ' +
      escapeHtml(p.name) + ' <span style="opacity:.6">(' + n + ')</span></button>';
  }).join("");
}
function renderGearCatalog() {
  var items = window.GEAR_CATALOG || [];
  var q = ((document.getElementById("gear-catalog-search") || {}).value || "").toLowerCase().trim();
  var fc = (document.getElementById("gear-catalog-cat") || {}).value || "";
  var filtered = items.filter(function (it) {
    if (fc && it.cat !== fc) return false;
    if (q && it.name.toLowerCase().indexOf(q) === -1 && (it.desc || "").toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
  filtered.sort(function (a, b) { return a.name.localeCompare(b.name, "ru"); });
  var countEl = document.getElementById("gear-catalog-count");
  if (countEl) countEl.textContent = "Найдено: " + filtered.length + " из " + items.length;
  var listEl = document.getElementById("gear-catalog-list");
  if (!listEl) return;
  if (!filtered.length) { listEl.innerHTML = '<div class="magic-catalog-empty">Ничего не\u00a0найдено</div>'; return; }
  listEl.innerHTML = filtered.map(function (it) {
    var icon = (typeof ITEM_ICONS !== "undefined" && ITEM_ICONS[it.cat]) ? ITEM_ICONS[it.cat]
             : (GEAR_EXTRA_ICONS[it.cat] || "🎒");
    // FIN-9: вес показываем только если он есть (скакуны/транспорт — weight:0, вес/скорость в desc).
    var costLine = escapeHtml(it.cost || '') + (it.weight ? '\u00a0·\u00a0' + it.weight + ' фнт' : '');
    return '<button type="button" class="magic-catalog-item list-row" onclick="fillFromGearItem(\'' + it.id + '\')">' +
      '<div class="mci-top"><span class="mci-name">' + icon + ' ' + escapeHtml(it.name) + '</span>' +
      '<span class="gci-cat">' + escapeHtml(GEAR_CAT_LABELS[it.cat] || it.cat) + '</span></div>' +
      '<div class="gci-cost">' + costLine + '</div>' +
      '<div class="mci-desc">' + escapeHtml(it.desc || '') + '</div>' +
      '</button>';
  }).join("");
}
function fillFromGearItem(id) {
  var items = window.GEAR_CATALOG || [];
  var it = null;
  for (var i = 0; i < items.length; i++) { if (items[i].id === id) { it = items[i]; break; } }
  if (!it) return;
  var nameEl = document.getElementById("new-item-name");
  var wEl = document.getElementById("new-item-weight");
  var sEl = document.getElementById("new-item-slots");
  var cEl = document.getElementById("new-item-category");
  var dEl = document.getElementById("new-item-desc");
  var locEl = document.getElementById("new-item-location");
  if (nameEl) nameEl.value = it.name;
  if (wEl) wEl.value = (typeof it.weight === "number") ? it.weight : 0;
  if (sEl && typeof it.slots === "number") sEl.value = it.slots;
  if (cEl) cEl.value = (typeof ITEM_ICONS !== "undefined" && ITEM_ICONS[it.cat]) ? it.cat : "other";
  syncItemArmorFields();
  // FIN-9: mount/vehicle предзаполняют «Где лежит» = снаружи рюкзака; прочее — сброс.
  if (locEl) locEl.value = it.location || "";
  if (dEl) dEl.value = (it.desc || "") + (it.cost ? "\n(Цена: " + it.cost + ")" : "");
  closeGearCatalog();
  if (typeof showToast === "function") showToast("Выбрано: " + it.name + " — проверьте и\u00a0сохраните", "success");
}
// Развернуть набор GEAR_PACKS в char.inventory.other (6-элементная структура записи).
function addPackToInventory(key) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var PACKS = window.GEAR_PACKS || {};
  var pack = PACKS[key];
  if (!pack || !pack.length) { if (typeof showToast === "function") showToast("Набор не\u00a0найден", "warn"); return; }
  if (!char.inventory.other) char.inventory.other = [];
  pack.forEach(function (p) {
    char.inventory.other.push({ name: p[0], qty: p[1], weight: p[2], slots: p[3], location: p[4], desc: p[5] });
  });
  var disp = key;
  for (var i = 0; i < GEAR_PACK_DISPLAY.length; i++) { if (GEAR_PACK_DISPLAY[i].key === key) { disp = GEAR_PACK_DISPLAY[i].name; break; } }
  if (window.AppLog) AppLog.action("inventory", "набор добавлен: " + key, { items: pack.length });
  saveToLocal();
  renderInventory();
  if (typeof showToast === "function") showToast("Набор «" + disp + "» добавлен (" + pack.length + " предм.)", "success");
}

// FIN-9: бросок по таблице безделушек PHB (к100) → предмет в инвентарь «Прочее».
// Кнопка «🎲 Безделушка (к100)» на карточке персонажа. TRINKETS_D100 лежит в
// gear-catalog.js (ленивый) — грузим через ensureGearCatalog. 3D-куб не гоняем.
function rollTrinket() {
  if (!currentId) { if (typeof showToast === "function") showToast("Сначала создайте или\u00a0выберите персонажа", "warn"); return; }
  var ensure = (typeof window.ensureGearCatalog === "function") ? window.ensureGearCatalog() : Promise.resolve();
  ensure.then(function () {
    var list = window.TRINKETS_D100 || [];
    if (!list.length) { if (typeof showToast === "function") showToast("Таблица безделушек недоступна", "error"); return; }
    var char = getCurrentChar();
    if (!char) return;
    var roll = Math.floor(Math.random() * 100);   // 0..99 → результат «01»…«100»
    var nn = roll + 1;
    var nnStr = (nn < 10 ? "0" : "") + nn;
    var text = list[roll];
    if (!char.inventory) char.inventory = {};
    if (!char.inventory.other) char.inventory.other = [];
    char.inventory.other.push({ name: text, qty: 1, weight: 0, slots: 0, location: "", desc: "🎲 Безделушка (к100: " + nnStr + ")" });
    if (window.AppLog) AppLog.action("inventory", "безделушка (к100: " + nnStr + ")", { text: text });
    saveToLocal();
    if (typeof renderInventory === "function") renderInventory();
    if (typeof showToast === "function") showToast("🎲 Безделушка: " + text, "success");
  }).catch(function (e) {
    if (window.__catchLog) window.__catchLog("trinket:load", e);
    if (typeof showToast === "function") showToast("Не\u00a0удалось загрузить каталог: " + (e && e.message ? e.message : e), "error");
  });
}

// HB-5: каталог оружия = книжные пресеты + своё оружие персонажа (char.customWeapons).
// Слияние строго НА ЧТЕНИИ: WEAPON_PRESETS остаётся константой на 37 позиций (её длину
// держит тест FIN-2), а хомбрю живёт в персонаже и уезжает вместе с ним в экспорт.
// Книжные идут ПЕРВЫМИ — своё оружие с именем книжного не перехватывает матчинг.
// Признак «своё» проставляется на месте: элемент char.customWeapons по определению
// пользовательский (тот же приём, что _backfillHomebrewFlag у заклинаний, HB-1).
// E24-6: для 2024-персонажа книжные пресеты пропускаются через таблицу 2024:
// w24 (damage/notes/weight) накладывается поверх 2014-записи, removed — выкидывает
// (Сеть), WEAPONS_EXTRA_2024 (мушкет, пистоль) дописываются. Кэш строится один раз,
// но только когда data-2024.js уже загружен — иначе экстра-оружие потерялось бы.
var _WEAPONS_2024_CACHE = null;
function _weaponPresets2024(base) {
if (_WEAPONS_2024_CACHE) return _WEAPONS_2024_CACHE;
var out = [];
base.forEach(function(w) {
  if (w.w24 && w.w24.removed) return;
  if (!w.w24) { out.push(w); return; }
  var c = {};
  Object.keys(w).forEach(function(k) { if (k !== "w24") c[k] = w[k]; });
  Object.keys(w.w24).forEach(function(k) { c[k] = w.w24[k]; });
  out.push(c);
});
if (typeof WEAPONS_EXTRA_2024 === "undefined") return out;
_WEAPONS_2024_CACHE = out.concat(WEAPONS_EXTRA_2024);
return _WEAPONS_2024_CACHE;
}
// E24-6/E24-8: лимит оружия мастерства — столбец «Оружейные приёмы» таблицы класса
// (edData(char).WEAPON_MASTERY: класс → {byLevel: {порог уровня: число}, meleeOnly}).
// При мультиклассе берётся максимум по классам, не сумма: прямой нормы в PHB 2024 нет
// (гл.2 оговаривает только Доп. атаку, заклинания и КД) — решение приложения,
// консервативное. Класс без фичи (или ещё не переведённый) даёт 0: кнопка выбора
// скрыта, бейджи приёмов видны. Возвращает {limit, meleeOnly} по классу-победителю.
function _weaponMasteryGrant(char) {
var none = { limit: 0, meleeOnly: false };
if (!char || char.edition !== "2024") return none;
var table = edData(char).WEAPON_MASTERY;
if (!table) return none;
var pairs = (typeof getCharClassPairs === "function")
  ? getCharClassPairs(char)
  : (char.class ? [{ cls: char.class }] : []);
var best = none;
pairs.forEach(function(p) {
  var row = table[p.cls];
  if (!row || !row.byLevel) return;
  var lvl = (typeof charClassLevel === "function") ? charClassLevel(char, p.cls) : (char.level || 1);
  if (!lvl) lvl = char.level || 1;
  var n = 0;
  Object.keys(row.byLevel).map(Number).sort(function(a, b) { return a - b; }).forEach(function(th) {
    if (lvl >= th) n = row.byLevel[th];
  });
  // Ограничение «только рукопашное» снимается, если столько же приёмов даёт класс без него
  if (n > best.limit || (n === best.limit && best.meleeOnly && !row.meleeOnly)) {
    best = { limit: n, meleeOnly: !!row.meleeOnly };
  }
});
return best;
}
function getWeaponMasteryLimit(char) {
return _weaponMasteryGrant(char).limit;
}
// PLAY2-5: сколько видов оружия для мастерства ещё не выбрано
function weaponMasteryPending(char) {
return Math.max(0, getWeaponMasteryLimit(char) - ((char && char.weaponMastery) || []).length);
}
// E24-8: варвар выбирает приёмы только для рукопашного оружия (стр. 59) — у воина
// ограничения нет. Оружие без пресета (своё) считается рукопашным, если не дальнобойное.
function canMasterWeapon(char, weapon) {
var grant = _weaponMasteryGrant(char);
if (!grant.limit || !weapon) return false;
if (!grant.meleeOnly) return true;
var preset = _weaponPresetByName(weapon.name, char);
var kind = (preset && preset.kind) || weapon.kind || "melee";
return kind !== "ranged";
}
// Приём мастерства оружия персонажа 2024 (запись MASTERY_PROPS_2024) или null.
function getWeaponMasteryProp(char, weapon) {
if (!char || char.edition !== "2024" || !weapon || typeof MASTERY_PROPS_2024 === "undefined") return null;
var preset = _weaponPresetByName(weapon.name, char);
var id = preset && preset.mastery24;
if (!id) return null;
return MASTERY_PROPS_2024.find(function(m) { return m.id === id; }) || null;
}
function isWeaponMastered(char, weapon) {
return !!(char && weapon && Array.isArray(char.weaponMastery) && char.weaponMastery.indexOf(weapon.name) !== -1);
}
function toggleWeaponMastery(index) {
var char = getCurrentChar();
if (!char) return;
var w = char.weapons && char.weapons[index];
if (!w) return;
if (!Array.isArray(char.weaponMastery)) char.weaponMastery = [];
var i = char.weaponMastery.indexOf(w.name);
if ((i !== -1 || !weaponMasteryPending(char)) && typeof sheetLockGuard === "function" && sheetLockGuard()) return;
if (i !== -1) {
  char.weaponMastery.splice(i, 1);
} else {
  var limit = getWeaponMasteryLimit(char);
  if (!canMasterWeapon(char, w)) { showToast("Мастерство оружия: только рукопашное", "warn"); return; }
  if (char.weaponMastery.length >= limit) { showToast("Мастерство оружия: не\u00a0больше " + limit, "warn"); return; }
  char.weaponMastery.push(w.name);
}
saveToLocal();
renderWeapons();
}
function toggleWeaponThrown(index) {
var char = getCurrentChar();
var w = char && char.weapons && char.weapons[index];
if (!w) return;
w.thrownMode = !w.thrownMode;
saveToLocal();
renderWeapons();
}
function toggleWeaponTwoHanded(index) {
var char = getCurrentChar();
var w = char && char.weapons && char.weapons[index];
if (!w) return;
if (char.combat && char.combat.hasShield) { showToast("Вторая рука занята щитом", "warn"); return; }
w.twoHanded = !rulesWeaponTwoHanded(char, w);
if (w.twoHanded) w.thrownMode = false;
saveToLocal();
renderWeapons();
}
function _weaponCatalog(char) {
var base = (typeof WEAPON_PRESETS !== "undefined") ? WEAPON_PRESETS : [];
if (char && char.edition === "2024") base = _weaponPresets2024(base);
// ХБП-2: оружие включённых пакетов — после книжного и своего, при совпадении имени с меткой пакета
var withPacks = function(list) {
  var pw = (typeof packWeapons === "function") ? packWeapons(char, list) : [];
  return pw.length ? list.concat(pw) : list;
};
if (!char || !Array.isArray(char.customWeapons) || !char.customWeapons.length) return withPacks(base);
// Безымянные записи (мусор из чужого импорта) отсекаем — рендер и матчинг идут по name
var hb = char.customWeapons.filter(function(w) { return w && w.name; });
if (!hb.length) return withPacks(base);
hb.forEach(function(w) { if (!w.homebrew) w.homebrew = true; });
return withPacks(base.concat(hb));
}
// FIN-2: пикер оружия — 37 позиций PHB с поиском и чипами
// «Простое/Воинское · Ближнее/Дальнобойное»; показывает урон/свойства/цену/вес.
// HB-5: + группа «Мои» (своё оружие персонажа), чип показывается только когда оно есть.
var _weaponPickFilter = { cat: null, kind: null, src: null, q: "" };
function renderWeaponPresets() {
const container = $("weapon-presets-list");
if (!container) return;
container.innerHTML = "";
var q = (_weaponPickFilter.q || "").toLowerCase();
var shown = 0;
// FIN-2: бейдж владения текущего персонажа прямо в карточке пикера
var _pickChar = currentId ? getCurrentChar() : null;
var catalog = _weaponCatalog(_pickChar);
// HB-5: чип «Мои» без своего оружия ведёт в заведомо пустой список — прячем его
// и снимаем залипший фильтр (иначе после удаления последнего хомбрю в HB-6
// пикер остался бы пустым без единого способа это починить).
var hasHb = catalog.some(function(p) { return p && p.homebrew; });
if (!hasHb) _weaponPickFilter.src = null;
var hbChip = $("weapon-filter-hb"), hbSep = $("weapon-filter-hb-sep");
if (hbChip) hbChip.classList.toggle("hidden", !hasHb);
if (hbSep) hbSep.classList.toggle("hidden", !hasHb);
catalog.forEach(function(preset) {
if (_weaponPickFilter.src === "hb" && !preset.homebrew) return;
if (_weaponPickFilter.cat && preset.category !== _weaponPickFilter.cat) return;
if (_weaponPickFilter.kind && preset.kind !== _weaponPickFilter.kind) return;
if (q) {
  var hay = preset.name.toLowerCase();
  (preset.aliases || []).forEach(function(a) { hay += " " + a.toLowerCase(); });
  if (hay.indexOf(q) < 0) return;
}
const btn = document.createElement("button");
btn.className = "weapon-preset-btn";
var tag = (preset.category === "martial" ? "Воинское" : "Простое") + "\u00a0·\u00a0" + (preset.kind === "ranged" ? "Дальнобойное" : "Ближнее");
var profBadge = "";
if (_pickChar) {
  profBadge = checkWeaponProficiency(_pickChar, preset.name)
    ? ' <span class="wp-prof yes">✓ владение</span>'
    : ' <span class="wp-prof no">без\u00a0владения</span>';
}
var _pkLbl = preset.pack && SOURCE_LABELS["HB:" + preset.pack];
var hbBadge = preset.homebrew ? ' <span class="wp-hb">' + dndIcoHtml("home", 12) + ' ' + (_pkLbl ? escapeHtml(_pkLbl.short) : 'Своё') + '</span>' : "";
// HB-6: у своего оружия — 🗑 «убрать из каталога», прямо в карточке (нельзя вложить
// <button> в <button>: делаем span-действие, клик по нему ловим в onclick по e.target).
var hbDel = preset.homebrew && !preset.pack ? ' <span class="wp-del" role="button" tabindex="0" title="Убрать из каталога" aria-label="Убрать из каталога">' + dndIcoHtml("trash", 13) + '</span>' : "";
var masteryTag = "";
if (_pickChar && _pickChar.edition === "2024" && preset.mastery24 && typeof MASTERY_PROPS_2024 !== "undefined") {
  var mp = MASTERY_PROPS_2024.find(function(m) { return m.id === preset.mastery24; });
  if (mp) masteryTag = "\u00a0·\u00a0" + escapeHtml(mp.name);
}
btn.innerHTML = "<b>" + escapeHtml(preset.name) + "</b> <span class=\"wp-tag\">" + tag + "</span>" + hbBadge + profBadge + hbDel + "<br>" +
  escapeHtml(preset.damage ? preset.damage + " " + (preset.type || "") : "—") +
  (preset.notes ? "\u00a0·\u00a0" + escapeHtml(preset.notes) : "") + masteryTag + "<br>" +
  "<span class=\"wp-meta\">" + escapeHtml(preset.cost || "—") + "\u00a0·\u00a0" + (preset.weight ? preset.weight + " фнт." : "—") + "\u00a0·\u00a0" + escapeHtml(preset.range || "") + "</span>";
btn.onclick = function(e) {
  if (e && e.target && e.target.classList && e.target.classList.contains("wp-del")) {
    e.stopPropagation();
    deleteCustomWeapon(preset.name);
    return;
  }
  fillWeaponPreset(preset);
  container.querySelectorAll(".weapon-preset-btn.selected").forEach(function(b) { b.classList.remove("selected"); });
  btn.classList.add("selected");
  // PLAY-3 (PT-036): кнопка «Добавить» сразу под списком — форма ниже лишь для правки
  var pickName = $("weapon-pick-name"); if (pickName) pickName.textContent = preset.name;
  var pickBar = $("weapon-pick-bar"); if (pickBar) pickBar.classList.remove("hidden");
};
container.appendChild(btn);
shown++;
});
if (!shown) container.innerHTML = '<p class="weapon-presets-empty">Ничего не\u00a0найдено</p>';
}
function filterWeaponPresets() {
_weaponPickFilter.q = ($("weapon-search-inp")?.value || "").trim().toLowerCase();
renderWeaponPresets();
}
function toggleWeaponFilter(group, val) {
_weaponPickFilter[group] = _weaponPickFilter[group] === val ? null : val;
document.querySelectorAll("#weapon-filter-chips .wf-chip").forEach(function(b) {
  b.classList.toggle("active", _weaponPickFilter[b.dataset.fgroup] === b.dataset.fval);
});
renderWeaponPresets();
}
function fillWeaponPreset(preset) {
safeSet("new-weapon-name", preset.name);
safeSet("new-weapon-stat", preset.stat);
safeSet("new-weapon-damage", preset.damage);
safeSet("new-weapon-type", preset.type);
safeSet("new-weapon-range", preset.range);
safeSet("new-weapon-notes", preset.notes);
// HB-6: категория/вид/вес/цена тоже переносим — если пользователь сохранит
// выбранное в свой каталог, данные о владении и весе будут корректными.
safeSet("new-weapon-category", preset.category || "simple");
safeSet("new-weapon-kind", preset.kind || "melee");
safeSet("new-weapon-weight", (preset.weight != null) ? preset.weight : "");
safeSet("new-weapon-cost", preset.cost || "");
// AUD-8 (L10): поле — магический бонус оружия; атака считается в списке сама
safeSet("new-weapon-bonus", preset.magicBonus ? (preset.magicBonus > 0 ? "+" : "") + preset.magicBonus : "");
}
// HB-6: полный сброс формы к режиму «добавить» — чистит все поля, снимает edit-index,
// возвращает заголовок и показывает пикер (правка его прячет). Зовётся из open/close.
function _resetWeaponForm() {
safeSet("new-weapon-name", "");
clearFieldError("new-weapon-name");
safeSet("new-weapon-bonus", "");
safeSet("new-weapon-damage", "");
safeSet("new-weapon-type", "");
safeSet("new-weapon-range", "");
safeSet("new-weapon-notes", "");
safeSet("new-weapon-stat", "str");
safeSet("new-weapon-category", "simple");
safeSet("new-weapon-kind", "melee");
safeSet("new-weapon-weight", "");
safeSet("new-weapon-cost", "");
safeSet("weapon-edit-index", "-1");
safeSetChecked("new-weapon-add-inv", true);
safeSetChecked("new-weapon-save-catalog", false);
packTargetFill("new-weapon-target", (getCurrentChar() || {}).edition === "2024" ? "2024" : "2014", false);
var title = $("weapon-modal-title"); if (title) title.textContent = "Добавить оружие";
var picker = $("weapon-picker-section"); if (picker) picker.classList.remove("hidden");
var pickBar = $("weapon-pick-bar"); if (pickBar) pickBar.classList.add("hidden");
var manLbl = $("weapon-manual-label"); if (manLbl) manLbl.classList.remove("hidden");
}
function openWeaponModal() {
const modal = $("weapon-modal");
if (modal) modal.classList.add("active");
// FIN-2: сброс поиска/чипов при каждом открытии
_weaponPickFilter = { cat: null, kind: null, src: null, q: "" };
safeSet("weapon-search-inp", "");
document.querySelectorAll("#weapon-filter-chips .wf-chip").forEach(function(b) { b.classList.remove("active"); });
_resetWeaponForm();
renderWeaponPresets();
}
function closeWeaponModal() {
const modal = $("weapon-modal");
if (modal) modal.classList.remove("active");
_resetWeaponForm();
}
// HB-6: режим правки строки оружия (char.weapons[index]) — префилл ПОСЛЕ полного
// сброса (урок HB-2/HB-4: неполный сброс тащит поля прошлого черновика). Пикер и
// подпись «или вручную» прячем — правится конкретная запись, а не создаётся новая.
function editWeapon(index) {
if (!currentId) return;
const char = getCurrentChar();
if (!char || !Array.isArray(char.weapons)) return;
var w = char.weapons[index];
if (!w) return;
openWeaponModal();
safeSet("new-weapon-name", w.name || "");
safeSet("new-weapon-stat", w.stat || "str");
safeSet("new-weapon-bonus", w.magicBonus ? (w.magicBonus > 0 ? "+" : "") + w.magicBonus : "");
safeSet("new-weapon-damage", w.damage || "");
safeSet("new-weapon-type", w.type || "");
safeSet("new-weapon-range", w.range || "");
safeSet("new-weapon-notes", w.notes || "");
safeSet("new-weapon-category", w.category || "simple");
safeSet("new-weapon-kind", w.kind || "melee");
safeSet("new-weapon-weight", (w.weight != null) ? w.weight : "");
safeSet("new-weapon-cost", w.cost || "");
safeSet("weapon-edit-index", String(index));
// Если эта запись уже лежит в каталоге — отметим чекбокс, чтобы правка доехала
// и туда (запись в customWeapons идёт по имени, дубля не будет).
var inCat = Array.isArray(char.customWeapons) && char.customWeapons.some(function(cw) { return cw && cw.name === w.name; });
safeSetChecked("new-weapon-save-catalog", inCat);
packTargetFill("new-weapon-target", null, true);
var title = $("weapon-modal-title"); if (title) title.textContent = "Редактировать оружие";
var picker = $("weapon-picker-section"); if (picker) picker.classList.add("hidden");
var manLbl = $("weapon-manual-label"); if (manLbl) manLbl.classList.add("hidden");
}
// HB-6: удаление своего оружия из каталога персонажа (char.customWeapons). НЕ трогает
// уже добавленные в лист записи char.weapons — там своя корзина (removeWeapon).
function deleteCustomWeapon(name) {
if (!currentId) return;
const char = getCurrentChar();
if (!char || !Array.isArray(char.customWeapons)) return;
var idx = char.customWeapons.findIndex(function(w) { return w && w.name === name; });
if (idx < 0) return;
showConfirmModal(
  "Убрать из\u00a0каталога?",
  "«" + name + "» исчезнет из\u00a0вашего каталога оружия. Уже добавленное в\u00a0лист останется.",
  function() {
    const c = getCurrentChar();
    if (!c || !Array.isArray(c.customWeapons)) return;
    var i = c.customWeapons.findIndex(function(w) { return w && w.name === name; });
    if (i < 0) return;
    c.customWeapons.splice(i, 1);
    if (window.AppLog) AppLog.action("inventory", "оружие убрано из\u00a0каталога: " + name);
    saveToLocal();
    renderWeaponPresets();
  }
);
}
// FIN-2: пресет по имени ИЛИ алиасу — старые сейвы хранят дореформенные имена
// («Большой меч», «Сабля», «Дубина», «Посох», «Арбалет лёгкий»…).
// HB-5: второй аргумент — персонаж, чьё своё оружие тоже участвует в матчинге.
// Без него (внешние вызовы) резолвим только по книжному каталогу, как раньше.
function _weaponPresetByName(weaponName, char) {
var lo = String(weaponName || "").toLowerCase();
return _weaponCatalog(char).find(function(p) {
  if (p.name.toLowerCase() === lo) return true;
  return Array.isArray(p.aliases) && p.aliases.some(function(a) { return a.toLowerCase() === lo; });
});
}
function checkWeaponProficiency(char, weaponName) {
if (!char || !char.proficiencies || !char.proficiencies.weapon) return false;
var profs = char.proficiencies.weapon;
// HB-5: своё оружие резолвится в пресет с категорией — до этого оно проваливалось
// в ветку «неизвестное» ниже, и владение простым объявляло владением что угодно.
var preset = _weaponPresetByName(weaponName, char);
if (profs.indexOf("martial") !== -1) return true;
// FIN-2: конкретные владения (раса/класс/custom) — скимитар друида, короткий меч
// монаха, эльфийские мечи/луки; сверяем и с алиасами пресета. Элементы массива
// бывают строками (applyBuild до пересчёта) и объектами {name} (после recalc).
var names = [String(weaponName || "").toLowerCase()];
if (preset) {
  names.push(preset.name.toLowerCase());
  (preset.aliases || []).forEach(function(a) { names.push(a.toLowerCase()); });
}
var specs = char.proficiencies.specificWeapons || [];
var specHit = specs.some(function(s) {
  var n = (typeof s === "string") ? s : (s && s.name) || "";
  return names.indexOf(String(n).toLowerCase()) !== -1;
});
if (specHit) return true;
if (profs.indexOf("simple") !== -1) {
  if (preset && preset.category === "simple") return true;
  if (!preset) return true;
}
if (preset && profs.indexOf(preset.category) !== -1) return true;
return false;
}
function submitWeapon() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const name = $("new-weapon-name")?.value?.trim() || "";
if (!name) { showFieldError("new-weapon-name", "Введите название оружия"); return; }
const stat = $("new-weapon-stat")?.value || "str";
const statName = stat === "str" ? "СИЛ" : "ЛОВ";
const damage = ($("new-weapon-damage")?.value || "").trim();
const type = ($("new-weapon-type")?.value || "").trim();
const range = ($("new-weapon-range")?.value || "").trim();
const notes = ($("new-weapon-notes")?.value || "").trim();
const category = $("new-weapon-category")?.value || "simple";
const kind = $("new-weapon-kind")?.value || "melee";
const weightRaw = ($("new-weapon-weight")?.value || "").trim();
const cost = ($("new-weapon-cost")?.value || "").trim();
// HB-6: урон пустым допустим («Сеть»/«Кнут» без кости), непустой — только валидная
// формула. Иначе бросок урона молча не сработает — тот самый пустой каст из HB-4.
if (damage && typeof parseDiceFormula === "function") {
  var dchk = parseDiceFormula(damage);
  if (!dchk.ok) { showToast("Урон: " + dchk.error, "warn"); return; }
}
// AUD-8 (L10): магический бонус — целое от −3 до +3 либо пусто
var magicRaw = ($("new-weapon-bonus")?.value || "").trim().replace("−", "-");
if (magicRaw && !/^[+-]?[0-3]$/.test(magicRaw)) {
  showToast("Магический бонус: целое от\u00a0−3 до\u00a0+3, напр. «+1»", "warn"); return;
}
var magicBonus = parseInt(magicRaw, 10) || 0;
// Цена — число + монета (мм/см/зм/эм/пм) либо пусто.
if (cost && !/^\d+\s+(мм|см|зм|эм|пм)$/.test(cost)) {
  showToast("Цена: число и\u00a0монета, напр. «10\u00a0зм»", "warn"); return;
}
var weight = weightRaw ? (parseFloat(weightRaw.replace(",", ".")) || 0) : 0;
if (weight < 0) weight = 0;
if (!Array.isArray(char.weapons)) char.weapons = [];
// HB-6: сохранение в каталог идёт ДО расчёта владения — чтобы checkWeaponProficiency
// увидел категорию своего оружия (иначе воинское засчиталось бы простым, баг HB-5).
var saveCatEl = $("new-weapon-save-catalog");
var saveCat = saveCatEl ? !!saveCatEl.checked : false;
if (saveCat) {
  if (!Array.isArray(char.customWeapons)) char.customWeapons = [];
  var catEntry = { name: name, stat: stat, magicBonus: magicBonus,
    damage: damage, type: type, range: range, notes: notes,
    category: category, kind: kind, cost: cost, weight: weight, homebrew: true };
  var wTarget = $("new-weapon-target") ? $("new-weapon-target").value : "";
  if (wTarget) {
    var wr = packAddEntry(wTarget, "weapons", catEntry);
    if (!wr.ok) { showToast(wr.error, "error"); return; }
  } else {
  var ci = char.customWeapons.findIndex(function(w) { return w && w.name === name; });
  if (ci >= 0) char.customWeapons[ci] = catEntry; else char.customWeapons.push(catEntry);
  }
}
var proficient = checkWeaponProficiency(char, name);
var weaponEntry = {
  name: name, stat: stat, statName: statName,
  magicBonus: magicBonus,
  damage: damage, type: type, range: range, notes: notes,
  category: category, kind: kind, weight: weight, cost: cost,   // HB-6: раньше терялись
  proficient: proficient
};
// ХБП-4: оружие из каталога пакета помнит пакет — по нему идут вложение в файл и синхронизация
var _pkW = _weaponCatalog(char).find(function(w) { return w && w.pack && w.name === name; });
if (_pkW) weaponEntry.pack = _pkW.pack;
// HB-6: режим правки — заменяем строку по индексу вместо push (правка без дубля).
var editIdxEl = $("weapon-edit-index");
var editIdx = editIdxEl ? parseInt(editIdxEl.value, 10) : -1;
var isEdit = !isNaN(editIdx) && editIdx >= 0 && !!char.weapons[editIdx];
if (isEdit && char.weapons[editIdx].twoHanded !== undefined) weaponEntry.twoHanded = char.weapons[editIdx].twoHanded;
if (isEdit && char.weapons[editIdx].ammo) weaponEntry.ammo = char.weapons[editIdx].ammo;
if (isEdit) char.weapons[editIdx] = weaponEntry;
else char.weapons.push(weaponEntry);
// FIN-2: коннект с инвентарём — только при ДОБАВЛЕНИИ (в правке повторная запись
// плодила бы дубль/лишний qty). Вес — из формы, иначе из каталога.
var addInvEl = $("new-weapon-add-inv");
var addInv = addInvEl ? !!addInvEl.checked : true;
if (addInv && !isEdit) {
  if (!char.inventory) char.inventory = { weapon:[], armor:[], potion:[], scroll:[], tool:[], material:[], other:[] };
  if (!Array.isArray(char.inventory.weapon)) char.inventory.weapon = [];
  var invList = char.inventory.weapon;
  var existing = invList.find(function(it) { return it && it.name === name; });
  if (existing) {
    existing.qty = (parseInt(existing.qty, 10) || 1) + 1;
  } else {
    var invWeight = weight;
    if (!invWeight) { var wp = _weaponPresetByName(name, char); invWeight = wp ? (wp.weight || 0) : 0; }
    invList.push({
      name: name, qty: 1,
      weight: invWeight,
      location: invList.length === 0 ? "wielded" : "belt",
      desc: (damage ? damage + (type ? " " + type : "") + ". " : "") + (range ? "Дистанция: " + range + ". " : "") + (notes || "")
    });
  }
  if (typeof renderInventory === "function") renderInventory();
}
if (window.AppLog) AppLog.action("inventory", (isEdit ? "оружие изменено: " : "оружие добавлено: ") + name + (proficient ? "" : " (без\u00a0владения)") + (saveCat ? (wTarget ? " (+пакет «" + packName(wTarget) + "»)" : " (+каталог)") : "") + (addInv && !isEdit ? " (+инвентарь)" : ""));
showToast("⚔️ " + escapeHtml(name) + (isEdit ? " — изменено" : " — добавлено") + (saveCat ? (wTarget ? " (в пакет «" + escapeHtml(packName(wTarget)) + "»)" : " (в каталог)") : "") + (addInv && !isEdit ? " (и в инвентарь)" : ""), "success");
saveToLocal();
closeWeaponModal();
renderWeapons();
}
// MOB-5 Б1: на телефоне тап по оружию — шторка вместо значков правки/удаления 22×21.
function weaponRowTap(e, index) {
  if (!(window.matchMedia && window.matchMedia("(max-width: 1023px)").matches)) return;
  if (e && e.target && e.target.closest && e.target.closest("button, a, .gloss")) return;
  var char = currentId ? getCurrentChar() : null;
  var w = char && char.weapons && char.weapons[index];
  if (!w || typeof openMobSheet !== "function") return;
  openMobSheet(w.name, mobSheetActs([
    ["Бросок атаки", "rollWeaponAttack(" + index + ")"],
    ["Бросок урона", "rollWeaponDamage(" + index + ")"]
  ].concat(_canDivineSmite(char, w) ? [["Божественная кара", "openDivineSmite(" + index + ")"]] : []).concat([
    ["Изменить", "editWeapon(" + index + ")"],
    ["Удалить", "removeWeapon(" + index + ")"]
  ])));
}
function renderWeapons() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const container = $("weapons-list");
if (!container) return;
if (!Array.isArray(char.weapons)) char.weapons = [];
container.innerHTML = "";
var invWeapons = (char.inventory && Array.isArray(char.inventory.weapon)) ? char.inventory.weapon : [];
char.weapons.forEach(function(weapon, index) {
const div = document.createElement("div");
div.className = "weapon-row list-row";
// AUD-7 (L22): владение пересчитывается каждый раз — после новых владений (мультикласс, черта)
weapon.proficient = checkWeaponProficiency(char, weapon.name);
// Calculate attack bonus for display
var wmods = rulesWeaponMods(char, weapon, char.level || 1);
var _strikeDice = rulesDivineStrikeDice(char);
var attackBonus = wmods.attack;
var attackStr = (attackBonus >= 0 ? "+" : "") + attackBonus;
var profTag = weapon.proficient ? '' : ' <span class="weapon-no-prof">без\u00a0влад.</span>';
// E24-6: приём мастерства (только 2024) — термин глоссария; «◆» = оружие выбрано
// для мастерства; текст-действие выбора появляется, когда класс даёт лимит и лист открыт.
var masteryHtml = '';
var mprop = getWeaponMasteryProp(char, weapon);
if (mprop) {
  var mOn = isWeaponMastered(char, weapon);
  // PLAY2-5 (PT-071/091): под замком выбор открыт, пока не набран лимит (правило ЗАМОК)
  var mPick = mOn ? !(typeof isSheetLocked === "function" && isSheetLocked(char))
    : canMasterWeapon(char, weapon) && (weaponMasteryPending(char) > 0 || !(typeof isSheetLocked === "function" && isSheetLocked(char)));
  if (typeof _glossBindOnce === "function") _glossBindOnce();
  masteryHtml = ' · <span class="weapon-mastery' + (mOn ? ' is-on' : '') + '">' + (mOn ? '◆ ' : '') +
    glossarizeHtml(escapeHtml(mprop.name), null, "2024") + '</span>' +
    (mPick ? ' <button type="button" class="btn btn-text btn-sm weapon-mastery-btn" onclick="toggleWeaponMastery(' + index + ')">' + (mOn ? 'снять' : 'мастерство') + '</button>' : '');
}
// PLAY2-3 (PT-141): количество — из Сумки («Метательное копьё ×5»)
var invW = invWeapons.find(function(it) { return it && it.name === weapon.name; });
var qtyTag = (invW && (parseInt(invW.qty, 10) || 1) > 1) ? " ×" + parseInt(invW.qty, 10) : "";
// PLAY5-2а: метательное рукопашное — режим «бросок» (дальнобойная атака, без бонуса Ярости 2014)
if (typeof rulesWeaponIsThrowable === "function" && rulesWeaponIsThrowable(weapon)) {
  masteryHtml += ' · <button type="button" class="btn btn-text btn-sm weapon-mastery-btn" aria-pressed="' + (weapon.thrownMode ? 'true' : 'false') + '" onclick="toggleWeaponThrown(' + index + ')">' + (weapon.thrownMode ? '◆ бросок' : 'бросить') + '</button>';
}
// БОЙ-1: универсальное — хват двумя руками (кость урона из свойства, Дуэлянт, большое оружие)
if (rulesVersatileDie(weapon)) {
  var two = rulesWeaponTwoHanded(char, weapon);
  masteryHtml += ' · <button type="button" class="btn btn-text btn-sm weapon-mastery-btn" aria-pressed="' + two + '" onclick="toggleWeaponTwoHanded(' + index + ')">' + (two ? '◆ ' : '') + 'двумя руками</button>';
}
div.innerHTML =
  '<div class="weapon-row-top">' +
    '<div class="weapon-info" onclick="weaponRowTap(event,' + index + ')">' +
      '<span class="weapon-name">' + escapeHtml(weapon.name) + qtyTag + profTag + '</span>' +
      '<span class="weapon-meta">' + _weaponDmgCaption(rulesWeaponDamage(char, weapon), wmods) + ' · атака ' + attackStr + _weaponFxTag(wmods) + masteryHtml + '</span>' +
    '</div>' +
    '<div class="weapon-row-actions">' +
      '<button class="weapon-edit-btn" onclick="editWeapon(' + index + ')" title="Редактировать оружие" aria-label="Редактировать оружие">' + dndIcoHtml("edit", 14) + '</button>' +
      '<button class="weapon-delete-btn" onclick="removeWeapon(' + index + ')" title="Удалить оружие" aria-label="Удалить оружие">' + dndIcoHtml("trash", 14) + '</button>' +
    '</div>' +
  '</div>' +
  '<div class="weapon-roll-row">' +
    '<button class="btn btn-secondary btn-sm weapon-roll-btn weapon-roll-atk" onclick="rollWeaponAttack(' + index + ')">' + dndIcoHtml("dice", 14) + ' Атака</button>' +
    '<button class="btn btn-secondary btn-sm weapon-roll-btn weapon-roll-dmg" onclick="rollWeaponDamage(' + index + ')">' + dndIcoHtml("sword", 14) + ' Урон</button>' +
    (_canDivineSmite(char, weapon) ? '<button class="btn btn-secondary btn-sm weapon-roll-btn weapon-roll-smite" onclick="openDivineSmite(' + index + ')">' + dndIcoHtml("sun", 14) + ' Кара</button>' : '') +
    (_strikeDice ? '<button class="btn btn-secondary btn-sm weapon-roll-btn weapon-roll-smite" onclick="rollDivineStrike(' + index + ')" title="Божественный удар: +' + _strikeDice + ' раз в ход">' + dndIcoHtml("sun", 14) + ' Удар ' + _strikeDice + '</button>' : '') +
  '</div>' +
  (weapon.notes ? '<div class="weapon-notes">' + escapeHtml(weapon.notes) + '</div>' : '');
container.appendChild(div);
});
// PLAY2-3 (PT-079): безоружный удар — всегда последней строкой, без правки и удаления
var ua = _unarmedStrike(char);
var uaMods = rulesWeaponMods(char, ua, char.level || 1);
var uaDiv = document.createElement("div");
uaDiv.className = "weapon-row list-row";
uaDiv.innerHTML =
  '<div class="weapon-row-top">' +
    '<div class="weapon-info">' +
      '<span class="weapon-name">' + ua.name + '</span>' +
      '<span class="weapon-meta">' + _weaponDmgCaption(ua.damage, uaMods) + ' ' + ua.type.toLowerCase() + ' · атака ' + (uaMods.attack >= 0 ? "+" : "") + uaMods.attack + _weaponFxTag(uaMods) + '</span>' +
    '</div>' +
  '</div>' +
  '<div class="weapon-roll-row">' +
    '<button class="btn btn-secondary btn-sm weapon-roll-btn weapon-roll-atk" onclick="rollWeaponAttack(' + UNARMED_WEAPON_INDEX + ')">' + dndIcoHtml("dice", 14) + ' Атака</button>' +
    '<button class="btn btn-secondary btn-sm weapon-roll-btn weapon-roll-dmg" onclick="rollWeaponDamage(' + UNARMED_WEAPON_INDEX + ')">' + dndIcoHtml("sword", 14) + ' Урон</button>' +
  '</div>' +
  (ua.martialArts ? '<div class="weapon-notes">Боевые искусства: ' + (char.edition === "2024" ? 'безоружный удар бонусным действием' : 'после атаки безоружным ударом или монашеским оружием — ещё один безоружный удар бонусным действием') + '</div>' : '');
container.appendChild(uaDiv);
// Two-Weapon Fighting: если 2+ лёгких оружия — показать бонусную атаку
var lightWeapons = _twfWeapons(char, invWeapons);
if (lightWeapons.length >= 2) {
  var twfStyle = rulesTwoWeaponStyle(char);
  var twfDiv = document.createElement("div");
  twfDiv.className = "twf-section";
  var twfChecked = char.twoWeaponFighting ? ' checked' : '';
  twfDiv.innerHTML =
    '<div class="twf-header">' +
      '<span class="twf-title">' + dndIcoHtml("combat", 14) + ' Бой двумя оружиями</span>' +
      (rulesHasFightingStyle(char, "two-weapon") ? '<span class="twf-style-label">Стиль выбран</span>' :
      '<label class="twf-style-label">' +
        '<input type="checkbox" id="twf-style-toggle"' + twfChecked + ' onchange="toggleTWFStyle()">' +
        ' Стиль боя' +
      '</label>') +
    '</div>' +
    '<div class="twf-info">Бонусное действие: атака вторым лёгким оружием' +
      (twfStyle ? '' : ' (без\u00a0мод. характеристики к\u00a0урону)') +
    '</div>' +
    '<div class="twf-buttons">' +
      '<button class="btn btn-secondary btn-sm weapon-roll-btn weapon-roll-twf" onclick="rollTWFAttack(' + lightWeapons[1] + ')">' + dndIcoHtml("sword", 14) + ' Бонусная атака: ' + escapeHtml(char.weapons[lightWeapons[1]].name) + '</button>' +
    '</div>';
  container.appendChild(twfDiv);
}
}

// Номера оружия для второй руки; номер дважды — таких оружий два
function _twfWeapons(char, invWeapons) {
  var out = [];
  (char.weapons || []).forEach(function(w, i) {
    if (rulesOffhandFits(char, w)) out.push(i);
  });
  if (!out.some(function(i) { return rulesOffhandFits(char, char.weapons[i], true); })) return [];
  // БОЙ-1: «Короткий меч ×2» — одна строка, но два оружия; повторный номер — в конце
  return out.concat(out.filter(function(i) {
    var inv = (invWeapons || []).find(function(it) { return it && it.name === char.weapons[i].name; });
    return inv && (parseInt(inv.qty, 10) || 1) > 1;
  }));
}
function isLightWeapon(weapon) {
  if (!weapon || !weapon.notes) return false;
  return weapon.notes.toLowerCase().indexOf("лёгкое") !== -1 || weapon.notes.toLowerCase().indexOf("легкое") !== -1;
}

function toggleTWFStyle() {
  var char = getCurrentChar();
  if (!char) return;
  char.twoWeaponFighting = !char.twoWeaponFighting;
  saveToLocal();
  renderWeapons();
}

// БОЙ-2а: выстрел списывает боеприпас, когда режим броска выбран; вернуть можно из тоста и из разбора атаки
var _ammoLast = null; // { charId, weapon, item } — последний выстрел, пока его не вернули
function _ammoSaved() {
  saveToLocal();
  renderInventory();
  if (typeof renderQuickDock === "function") renderQuickDock();
}
function _weaponAmmoSpent(char, weapon) {
  var r = rulesAmmoSpend(char, weapon);
  if (!r) return;
  if (r.empty) { showToast(r.item.name + ": в\u00a0Сумке не\u00a0осталось", "warn"); return; }
  var shot = _ammoLast = { charId: char.id, weapon: weapon, item: r.item };
  if (window.AppLog) AppLog.action("inventory", "выстрел «" + weapon.name + "»: " + r.item.name + ", осталось " + r.left);
  if (typeof turnUndo !== "undefined") turnUndo.item(shot);
  _ammoSaved();
  showToast(r.item.name + ": осталось " + r.left, "info", { label: "Вернуть", onClick: function() { ammoReturn(shot); } });
}
function ammoReturn(shot) {
  shot = shot || _ammoLast;
  var char = getCurrentChar();
  if (!shot || shot.done || !char || char.id !== shot.charId) return;
  var inv = char.inventory || {};
  if (!Object.keys(inv).some(function(k) { return Array.isArray(inv[k]) && inv[k].indexOf(shot.item) !== -1; })) { showToast("Этого предмета уже нет в\u00a0Сумке", "warn"); return; }
  shot.done = true;
  if (_ammoLast === shot) _ammoLast = null;
  shot.item.qty = (parseInt(shot.item.qty, 10) || 0) + 1;
  if (window.AppLog) AppLog.action("inventory", "выстрел возвращён: " + shot.item.name + ", осталось " + shot.item.qty);
  _ammoSaved();
  showToast(shot.item.name + ": снова " + shot.item.qty, "success");
}
function setWeaponAmmo(index, val) {
  var char = getCurrentChar(), w = char && char.weapons && char.weapons[index];
  if (!w) return;
  if (val === "none") w.ammo = "none";
  else {
    var it = rulesAmmoItems(char, w)[parseInt(val, 10)];
    if (!it) return;
    w.ammo = _qsItemQid(it);
  }
  saveToLocal();
}

// ХОД-1: сторож хода. by — чем платится удар (без него решает сторож), pass — ответ на вопрос («force» — мастер разрешил)
function _turnAllow(char, what, go, pass) { return typeof sheet2TurnAllow !== "function" || sheet2TurnAllow(char, what, go, pass); }
function _turnMark(char, what, pass) { if (typeof sheet2TurnMark === "function") sheet2TurnMark(char, what, pass); }
// ХОД-4: удар этого боя (null — боя нет); к20 лёг — лист спросит «Попал / Мимо»
function _turnPend(char) { return typeof sheet2Pend === "function" ? sheet2Pend(char) : null; }
function _turnHitLand(char, pend, weapon, d, bonus, hint) { return !!pend && sheet2HitLand(char, pend, weapon, d, bonus, hint); }
// крит удара, к которому бросают кости: в бою его помнит сам удар, вне боя — последняя атака
function _turnCrit(char, index, last) { var p = _turnPend(char); return p && p.i === index && p.n ? !!p.c : last; }

// ХОД-2: к20 атаки — новая или та, что выпала до отмены (тогда кубик не летит)
function _attackD20(mode) { return (typeof turnUndo !== "undefined" && turnUndo.d20(mode, "attack")) || rollD20WithMode(mode); }
function _attackToss(d, cb, opts) {
  if (d.kept) { setTimeout(turnUndo.live(cb), 30); return; }
  animateDice3d(20, d.roll, cb, opts);
}
function rollTWFAttack(index, pass) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var weapon = char.weapons[index];
  if (!weapon) return;
  var turnWhat = { kind: "offhand", index: index, off: 1, title: weapon.name };
  if (!_turnAllow(char, turnWhat, function(p) { rollTWFAttack(index, p); }, pass)) return;
  var hint = rulesConditionRollMods(char, "attack", null, { ranged: rulesWeaponIsRanged(weapon), stat: rulesWeaponMods(char, weapon, char.level || 1).statKey });
  hint.auto = true;
  _attackDamageToken++;
  showRollModePopup(function(mode) {
    _turnMark(char, turnWhat, pass);
    var pend = _turnPend(char);
    var attackBonus = rulesWeaponMods(char, weapon, char.level || 1).attack + hint.penalty;
    _weaponAttackExtrasSpent(char, weapon);
    _weaponAmmoSpent(char, weapon);
    var d = _attackD20(mode), step = typeof turnUndo !== "undefined" ? turnUndo.last() : null;
    if (!d.kept) openDiceModalForRoll();
    var qty = (mode === 'adv' || mode === 'dis') ? 2 : 1;
    _attackToss(d, function(v1, v2) {
      if (typeof v1 === 'number' && !isNaN(v1)) {
        if (mode === 'adv' || mode === 'dis') {
          d.r1 = v1;
          d.r2 = (typeof v2 === 'number' && !isNaN(v2)) ? v2 : d.r2;
          d.roll = (mode === 'adv') ? Math.max(d.r1, d.r2) : Math.min(d.r1, d.r2);
        } else {
          d.roll = v1; d.r1 = v1;
        }
        d.isCrit = (d.roll === 20); d.isFail = (d.roll === 1);
      }
      if (typeof turnUndo !== "undefined") turnUndo.note(step, "attack", d);
      var total = d.roll + attackBonus;
      var modeLabel = formatRollModeLabel(d) + (d.kept ? " · кубик уже брошен" : "");
      var msg = "⚔️ Бонусная атака " + escapeHtml(weapon.name) + modeLabel + ": к20=" + d.roll + " + " + attackBonus + " = " + total;
      if (d.isCrit) msg = "🎉 КРИТ! Бонусная атака " + escapeHtml(weapon.name) + ": " + d.roll + " + " + attackBonus + " = " + total;
      if (d.isFail) msg = "💀 ПРОМАХ! Бонусная атака " + escapeHtml(weapon.name) + ": " + d.roll;
      var asked = _turnHitLand(char, pend, weapon, d, attackBonus, hint);
      if (!asked) showToast(msg, d.isCrit ? "success" : d.isFail ? "error" : "info");
      var resultBig = $("dice-result-big");
      var resultInfo = $("dice-result-info");
      var resultBox = $("dice3d-result");
      if (resultBig) resultBig.textContent = total;
      if (resultInfo) resultInfo.textContent = escapeHtml(weapon.name) + " · бонусная атака" + modeLabel + " · " + formatDiceInfoStr(d) + _attackBonusTail(attackBonus, total);
      if (resultBox) resultBox.className = "dice3d-result" + (d.isCrit ? " crit-success" : d.isFail ? " crit-fail" : " normal");
      showDualDice(d);
      if (d.isCrit) createParticles();
      diceHistory.unshift({ sides:20, result:total, mode:d.mode, time: new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}), r1:d.r1, r2:d.r2, label: weapon.name + " бонус.атака", src: (typeof _rollSrc === "function" ? _rollSrc() : undefined) });
      if (diceHistory.length > 10) diceHistory.pop();
      renderDiceHistory();
      if (asked) sheet2HitShow();
      else if (!d.isFail) {
        // пауза, чтобы итог атаки успели увидеть до урона
        var token = ++_attackDamageToken;
        setTimeout(function() { if (token === _attackDamageToken) rollTWFDamage(index, d.isCrit); }, 900);
      }
    }, { qty: qty, mode: mode });
  }, hint);
}

// AUD-8 (L11, L12): урон оружия по любой формуле («1к8+2к6»), на крите кости ×2
// (PHB стр.196). extraMod — модификатор характеристики и магический бонус.
var _weaponCritPending = -1;
// gwMode — rulesGreatWeaponMode: замена 1 и 2 на костях, в строке броска «1→5».
// extra — кости прибавок («1к6+1к8»): на крите тоже ×2, замена gwMode их не касается.
// faces — грани со стола по группам костей (чего нет, бросаем сами)
function _weaponDamageRoll(formula, extraMod, crit, gwMode, extra, faces) {
  if (extra) {
    var a = _weaponDamageRoll(formula, extraMod, crit, gwMode, "", faces), b = _weaponDamageRoll(extra, 0, crit, "", "", faces && faces.slice(a.dice.length));
    return { total: Math.max(0, a.raw + b.raw), rollStr: a.rollStr + "+" + b.rollStr, sides: a.sides, qty: a.qty, label: (a.label === "?" ? String(formula) : a.label) + (extraMod ? (extraMod > 0 ? "+" : "") + extraMod : "") + "+" + b.label, dice: a.dice.concat(b.dice) };
  }
  var f = (crit && typeof critFormula === "function") ? critFormula(formula) : String(formula || "");
  var p = (typeof parseDiceFormula === "function") ? parseDiceFormula(f) : { ok: false };
  var sgn = function(v) { return v ? (v > 0 ? "+" : "") + v : ""; };
  if (!p.ok) {
    // FIN-2: фиксированный урон без кости (Духовая трубка: «1»)
    var flat = f.replace(/\s/g, "");
    var base = /^\d+$/.test(flat) ? parseInt(flat, 10) : 0;
    return { total: Math.max(0, base + extraMod), raw: base + extraMod, rollStr: (base ? String(base) + sgn(extraMod) : (sgn(extraMod) || "0")), sides: 6, qty: 1, label: "?", dice: [] };
  }
  var total = p.mod + extraMod, parts = [], sides = p.groups[0].sides, qty = 0, dice = [];
  p.groups.forEach(function(g, gi) {
    var rolls = [], sum = 0, got = (faces && faces[gi]) || [], kept = [];
    for (var i = 0; i < g.count; i++) {
      var v = typeof got[i] === "number" ? got[i] : Math.floor(Math.random() * g.sides) + 1, was = v;
      if (gwMode && g.sign > 0 && v <= 2) v = gwMode === "min3" ? 3 : Math.floor(Math.random() * g.sides) + 1;
      sum += v;
      kept.push(v);
      rolls.push(gwMode && g.sign > 0 && was <= 2 ? was + "→" + v : v);
    }
    total += g.sign * sum;
    dice.push({ qty: g.count, sides: g.sides, rolls: kept });
    parts.push((g.sign < 0 ? "−" : (parts.length ? "+" : "")) + "[" + rolls.join("+") + "]");
    if (g.count > qty) { qty = g.count; sides = g.sides; }
  });
  return { total: Math.max(0, total), raw: total, rollStr: parts.join("") + sgn(p.mod + extraMod), sides: sides, qty: Math.max(1, Math.min(qty, 8)), label: f, dice: dice };
}
// Бросок урона на столе: число берётся с выпавших граней. done(r) — после остановки костей;
// если 3D не ответило, остаётся предрасчёт.
function _damageOnTable(formula, extraMod, crit, gwMode, extra, done) {
  var pre = _weaponDamageRoll(formula, extraMod, crit, gwMode, extra);
  var left = 20, coins = [], groups = [];
  pre.dice.forEach(function(d, i) {
    if (d.sides === 2) { coins = coins.concat(d.rolls); return; }
    var q = d.sides > 100 ? 0 : Math.min(d.qty, left);
    left -= q;
    if (q) groups.push({ qty: q, sides: d.sides, idx: i });
  });
  // без костей («1» у безоружного) на стол ничего не кладём
  var first = groups.length ? groups[0].sides : coins.length ? 2 : 1;
  animateDice3d(first, pre.total, function(v1, v2, vAll, byGroup) {
    var r = pre;
    if (Array.isArray(byGroup)) {
      var faces = pre.dice.map(function(d) { return d.sides === 2 ? d.rolls : null; });
      groups.forEach(function(g, k) { faces[g.idx] = byGroup[k]; });
      r = _weaponDamageRoll(formula, extraMod, crit, gwMode, extra, faces);
    }
    done(r);
    try { _setSettledDice(null, [].concat.apply([], r.dice.map(function(d) { return d.rolls; }))); _setDiceSettled(true); } catch (e) {}
  }, { qty: groups.length ? groups[0].qty : 1, groups: groups.map(function(g) { return { qty: g.qty, sides: g.sides }; }), coins: coins });
}

// PLAY5-8 (PT-520/617): урон в подписи — кость и модификатор без эффектов («1к12 + 5», безоружный «4»)
function _weaponDmgCaption(damage, wm) {
  var f = String(damage || "").trim();
  if (!f) return "—";
  var fx = (wm && wm.effectParts || []).reduce(function(a, p) { return a + (p.value || 0); }, 0);
  var m = (wm ? wm.damageMod || 0 : 0) - fx;
  if (/^\d+$/.test(f)) return String(Math.max(0, parseInt(f, 10) + m));
  return escapeHtml(f) + (m ? (m > 0 ? " + " : " − ") + Math.abs(m) : "");
}
// БОЙ-2: включённые прибавки с костями: { dice: "1к6+1к8", tag: подпись }
function _weaponExtraDice(char, weapon) {
  var all = rulesWeaponExtras(char, weapon).filter(function(x) { return x.on; }), on = all.filter(function(x) { return x.dice; });
  // только к атаке — снимается броском атаки, а не урона
  return { list: all.filter(function(x) { return x.dice || x.damage; }), dice: on.map(function(x) { return x.dice; }).join("+"),
    tag: on.map(function(x) { return " · " + x.name.toLowerCase(); }).join("") };
}
// Прибавки «раз в ход» после броска урона снимаются; Скрытая атака тратит и свой ресурс
function _weaponExtrasSpent(char, list) {
  var turn = list.filter(function(x) { return x.group === "turn"; });
  if (!turn.length) return;
  if (typeof battleTurnOnce === "function") battleTurnOnce(turn.map(function(x) { return x.id; }));
  turn.forEach(function(x) {
    if (char.attackExtras) delete char.attackExtras[x.id];
    if (x.id === "sneak-attack") { if (!char.resources) char.resources = {}; char.resources.sneak_attack = 1; }
    if (x.own && x.own.max) {
      if (!char.resources) char.resources = {};
      char.resources["own_" + x.own.id] = Math.min(x.own.max, (char.resources["own_" + x.own.id] || 0) + 1);
    }
  });
  saveToLocal();
  renderWeapons();
  if (typeof renderClassResources === "function") renderClassResources();
}
// БОЙ-5: своя прибавка «раз в ход» только к атаке уходит с броском атаки
function _weaponAttackExtrasSpent(char, weapon) {
  _weaponExtrasSpent(char, rulesWeaponExtras(char, weapon).filter(function(x) { return x.on && x.own && x.attack && !x.dice && !x.damage; }));
}
// PLAY5-2а: подпись бонуса урона от эффектов — « · урон +2 ярость варвара»
function _weaponFxTag(wm) {
  if (!wm || !wm.effectParts || !wm.effectParts.length) return "";
  return " · урон " + wm.effectParts.map(function(p) { return (p.value < 0 ? "−" : "+") + Math.abs(p.value) + "\u00a0" + stripLeadingEmoji(p.name).toLowerCase(); }).join(", ");
}

function rollTWFDamage(index, isCrit, pass) {
  var char = getCurrentChar();
  if (!char) return;
  var weapon = char.weapons[index];
  if (!weapon || !weapon.damage) return;
  var turnWhat = { kind: "damage", index: index, off: 1, title: weapon.name };
  if (!_turnAllow(char, turnWhat, function(p) { rollTWFDamage(index, isCrit, p); }, pass)) return;
  _turnMark(char, turnWhat, pass);
  var wm = rulesWeaponMods(char, weapon, char.level, true);
  var twfStyle = rulesOffhandStyle(char, weapon);
  var addMod = rulesOffhandDamageMod(wm.statMod, twfStyle) + wm.magic + wm.effectDamage;
  var xd = _weaponExtraDice(char, weapon);
  _weaponDamageThrow(char, weapon, { crit: _turnCrit(char, index, !!isCrit), formula: weapon.damage, mod: addMod, type: weapon.type, xd: xd, gw: "", word: "бонусный урон", tag: (twfStyle ? "" : " · без\u00a0мод.") + xd.tag });
}

// PLAY2-3 (PT-079): безоружный удар — 1 + СИЛ дробящий (PHB14 с. 195, PHB24 с. 377),
// у Драчуна 1к4 + СИЛ; владеют все. Индекс −2: −1 занят «нет крита» у _weaponCritPending.
var UNARMED_WEAPON_INDEX = -2;
function _unarmedStrike(char) {
  var brawler = rulesHasFeat(char, "tavern_brawler") || rulesHasFeat(char, "f24-tavern_brawler");
  var ma = rulesMartialArtsDie(char);
  return { name: "Безоружный удар", stat: "str", damage: ma || (brawler ? "1к4" : "1"), type: "Дробящий", kind: "melee", proficient: true, martialArts: !!ma, unarmed: true };
}
function _weaponAt(char, index) {
  return index === UNARMED_WEAPON_INDEX ? _unarmedStrike(char) : (char.weapons || [])[index];
}

function rollWeaponAttack(index, by, pass) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const weapon = _weaponAt(char, index);
if (!weapon) return;
var turnWhat = { kind: "attack", index: index, weapon: weapon, by: by, title: weapon.name };
if (!_turnAllow(char, turnWhat, function(p) { rollWeaponAttack(index, turnWhat.by, p); }, pass)) return;
var hint = rulesConditionRollMods(char, "attack", null, { ranged: rulesWeaponIsRanged(weapon), stat: rulesWeaponMods(char, weapon, char.level || 1).statKey });
hint.auto = true;
_attackDamageToken++;
showRollModePopup(function(mode) {
  _turnMark(char, turnWhat, pass);
  var pend = _turnPend(char);
  var attackBonus = rulesWeaponMods(char, weapon, char.level || 1).attack + hint.penalty;
  _weaponAttackExtrasSpent(char, weapon);
  _weaponAmmoSpent(char, weapon);
  var d = _attackD20(mode), step = typeof turnUndo !== "undefined" ? turnUndo.last() : null;
  if (!d.kept) openDiceModalForRoll();
  var _rb = $("dice-result-big"); if (_rb) _rb.textContent = "…";
  var _ri = $("dice-result-info"); if (_ri) _ri.textContent = escapeHtml(weapon.name) + " · атака…";
  var qty = (mode === 'adv' || mode === 'dis') ? 2 : 1;
  _attackToss(d, function(v1, v2) {
    if (typeof v1 === 'number' && !isNaN(v1)) {
      if (mode === 'adv' || mode === 'dis') {
        d.r1 = v1;
        d.r2 = (typeof v2 === 'number' && !isNaN(v2)) ? v2 : d.r2;
        d.roll = (mode === 'adv') ? Math.max(d.r1, d.r2) : Math.min(d.r1, d.r2);
      } else {
        d.roll = v1; d.r1 = v1;
      }
      d.isCrit = (d.roll === 20); d.isFail = (d.roll === 1);
    }
    if (typeof turnUndo !== "undefined") turnUndo.note(step, "attack", d);
    _weaponCritPending = d.isCrit ? index : -1;
    _smiteCritIndex = _weaponCritPending;
    _strikeCritIndex = _weaponCritPending;
    var total = d.roll + attackBonus;
    var modeLabel = formatRollModeLabel(d) + (d.kept ? " · кубик уже брошен" : "");
    var rollInfo = formatRollMode(d, attackBonus);
    var msg = "⚔️ " + escapeHtml(weapon.name) + modeLabel + ": " + rollInfo + " + " + attackBonus + " = " + total;
    if (d.isCrit) msg = "🎉 КРИТИЧЕСКОЕ ПОПАДАНИЕ! " + escapeHtml(weapon.name) + ": " + d.roll + " + " + attackBonus + " = " + total;
    if (d.isFail) msg = "💀 ПРОМАХ! " + escapeHtml(weapon.name) + ": " + d.roll;
    if (window.AppLog) AppLog.action("combat", "атака «" + weapon.name + "»: " + formatDiceInfoStr(d) + _attackBonusTail(attackBonus, total) + (d.isCrit ? " (крит)" : d.isFail ? " (промах)" : ""), { roll: d.roll, bonus: attackBonus, mode: d.mode });
    var asked = _turnHitLand(char, pend, weapon, d, attackBonus, hint);
    if (!asked) showToast(msg, d.isCrit ? "success" : d.isFail ? "error" : "info");
    var resultBig = $("dice-result-big");
    var resultInfo = $("dice-result-info");
    var resultBox = $("dice3d-result");
    if (resultBig) resultBig.textContent = total;
    if (resultInfo) resultInfo.textContent = escapeHtml(weapon.name) + " · атака" + modeLabel + " · " + formatDiceInfoStr(d) + _attackBonusTail(attackBonus, total);
    if (resultBox) resultBox.className = "dice3d-result" + (d.isCrit ? " crit-success" : d.isFail ? " crit-fail" : " normal");
    showDualDice(d);
    if (d.isCrit) createParticles();
    diceHistory.unshift({ sides:20, result:total, mode:d.mode, time: new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}), r1:d.r1, r2:d.r2, natural:d.roll, mod:attackBonus, label: weapon.name + " атака", src: (typeof _rollSrc === "function" ? _rollSrc() : undefined) });
    if (diceHistory.length > 10) diceHistory.pop();
    renderDiceHistory();
    try { _setSettledDice(20, (d.mode === 'adv' || d.mode === 'dis') ? [d.r1, d.r2] : [d.roll]); } catch (e) {}
    try { _emitDiceRolled({ sides: 20, result: total, natural: d.roll, mode: d.mode, label: weapon.name + " атака" }); } catch (e) {}
    try { renderQuickRollStrip(); } catch (e) {}
    // PLAY-2: «Атака и урон одним нажатием» — урон следом, кроме естественной 1.
    // Пауза, чтобы итог атаки успели увидеть до того, как его сменит урон.
    if (asked) sheet2HitShow();
    else if (_getAttackDamageOn() && !d.isFail) {
      var token = ++_attackDamageToken;
      setTimeout(function() { if (token !== _attackDamageToken) return; if (typeof turnUndo !== "undefined") turnUndo.join(function() { rollWeaponDamage(index); }); else rollWeaponDamage(index); }, 900);
    }
  }, { qty: qty, mode: mode });
}, hint);
}
var _attackDamageToken = 0;
// PLAY2-1: « + 5 = 17» — итог атаки к подписи броска
function _attackBonusTail(bonus, total) {
  return (bonus < 0 ? " − " + (-bonus) : " + " + bonus) + " = " + total;
}

function rollWeaponDamage(index, pass) {
_attackDamageToken++;
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const weapon = _weaponAt(char, index);
if (!weapon || !weapon.damage) return;
var turnWhat = { kind: "damage", index: index, weapon: weapon, title: weapon.name };
if (!_turnAllow(char, turnWhat, function(p) { rollWeaponDamage(index, p); }, pass)) return;
_turnMark(char, turnWhat, pass);
// AUD-8 (L12): крит последней атаки этим оружием удваивает кости урона
var isCrit = _turnCrit(char, index, _weaponCritPending === index);
_weaponCritPending = -1;
var wm = rulesWeaponMods(char, weapon, char.level);
// удар древком и «Прорубание» бьют слабее обычного
var strike = rulesStrikeDamage(typeof sheet2StrikeBy === "function" ? sheet2StrikeBy(char, index) : "", rulesWeaponDamage(char, weapon), weapon.type, wm);
var xd = _weaponExtraDice(char, weapon);
_weaponDamageThrow(char, weapon, { crit: isCrit, formula: strike.damage, mod: strike.mod, type: strike.type, xd: xd, gw: rulesGreatWeaponMode(char, weapon), word: "урон", tag: _weaponFxTag(wm) + xd.tag });
}
// Урон оружия на столе, одной рукой или второй. o: { crit, formula, mod, type, xd, gw, word, tag }
function _weaponDamageThrow(char, weapon, o) {
var pend = _turnPend(char), isCrit = o.crit, dmgFormula = o.formula, xd = o.xd;
var src = typeof _rollSrc === "function" ? _rollSrc() : undefined;
openDiceModalForRoll();
var resultBig = $("dice-result-big");
var resultInfo = $("dice-result-info");
var resultBox = $("dice3d-result");
if (resultBig) resultBig.textContent = "…";
if (resultInfo) resultInfo.textContent = weapon.name + " · " + o.word + "…";
showDualDice({ mode: "normal" }); // два кубика прошлой атаки со стола убираем
if (resultBox) resultBox.className = "dice3d-result normal";
_damageOnTable(dmgFormula, o.mod, isCrit, o.gw, xd.dice, function(r) {
var total = r.total, rollStr = r.rollStr;
if (window.AppLog) AppLog.action("combat", "урон «" + weapon.name + "»: " + total + (isCrit ? " (крит)" : ""), { formula: dmgFormula + (xd.dice ? "+" + xd.dice : ""), detail: rollStr });
if (!pend) showToast("🗡️ " + escapeHtml(weapon.name) + " " + o.word + (isCrit ? " (крит)" : "") + ": " + rollStr + " = " + total, "info");
if (resultBig) resultBig.textContent = total;
if (resultInfo) resultInfo.textContent = escapeHtml(weapon.name) + " · " + o.word + (isCrit ? " (крит)" : "") + " · " + r.label + " · " + r.rollStr + " = " + total + o.tag;
diceHistory.unshift({ sides:r.sides, result:total, mode:"normal", time: new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}), r1:total, r2:null, label: weapon.name + " " + o.word, detail: r.rollStr, src: src });
if (diceHistory.length > 10) diceHistory.pop();
renderDiceHistory();
try { renderQuickRollStrip(); } catch (e) {}
if (pend) sheet2HitDamage(char, pend, weapon, total, xd.dice ? "" : o.type);
});
_weaponExtrasSpent(char, xd.list);
}

// PLAY2-2 (PT-153/167/178): Божественная кара у оружия ближнего боя Паладина 2+ ур.:
// ячейка любого класса (и пакт) → бросок урона; крит последней атаки этим оружием удваивает кости.
var _smiteCritIndex = -1;
function _canDivineSmite(char, weapon) {
  if (!char || !weapon || charClassLevel(char, "Паладин") < 2) return false;
  return weapon.kind !== "ranged" && String(weapon.notes || "").toLowerCase().indexOf("боеприпас") === -1;
}
/** «Удар паладина» 2024 (стр. 130): Кара без ячейки раз за продолжительный отдых */
function _smiteFree(char) {
  if (char.edition !== "2024") return 0;
  var data = getCharResourceDefs(char), r = data && data.resources.find(function(x) { return x.id === "divine_smite_free"; });
  return r ? Math.max(0, getResourceMax(r, char) - ((char.resources || {})[r.id] || 0)) : 0;
}
/** Чем оплатить Кару; ячейка хода уже ушла — остаётся только бесплатная. force — ход не мешает */
function _smiteOptions(char, force) {
  var free = _smiteFree(char), shut = !force && typeof sheet2SmiteWhy === "function" && sheet2SmiteWhy(char, true);
  return (free ? [{ type: "free", level: 1, free: free }] : []).concat(free && shut ? [] : _castableSlotOptions(char, { level: 1 }).filter(function(o) { return o.type === "slot" || o.type === "pact"; }));
}
function openDivineSmite(index, pass) {
  var char = currentId ? getCurrentChar() : null;
  var weapon = char && _weaponAt(char, index);
  if (!weapon) return;
  var opts = _smiteOptions(char, pass === "force");
  if (!opts.length) { showToast("Нет свободных ячеек для Божественной кары", "warn"); return; }
  if (!_turnAllow(char, _smiteWhat(char, index, weapon), function(p) { openDivineSmite(index, p); }, pass)) return;
  var modal = $("cast-spell-modal"), box = $("cast-spell-options");
  if (!modal || !box) return;
  var title = $("cast-spell-title");
  if (title) title.textContent = "Божественная кара";
  var hint = $("cast-spell-hint");
  if (hint) hint.textContent = "Попадание: " + weapon.name + ". 2к8 излучением за ячейку 1-го уровня, +1к8 за каждый уровень выше" +
    (char.edition === "2024" ? "." : " (максимум 5к8).") + " Выберите ячейку.";
  box.innerHTML = '<label class="smite-vs"><input type="checkbox" id="smite-vs-fiend"> Цель — нежить или исчадие (+1к8)</label>';
  opts.forEach(function(o) {
    var b = document.createElement("button");
    b.className = "cast-slot-option";
    b.innerHTML = '<span class="cso-lvl">' + (o.type === "free" ? 'Без\u00a0ячейки' : o.level + ' ур.' + (o.type === "pact" ? ' · ПАКТ' : '')) + '</span>' +
      '<span class="cso-free">' + rulesDivineSmiteFormula(char, o.level, false) + (o.type === "free" ? ' · раз за\u00a0долгий отдых' : ' · свободно: ' + o.free) + '</span>';
    b.onclick = function() { _divineSmite(index, o.type, o.level, pass); };
    box.appendChild(b);
  });
  modal.classList.add("active");
}
function _smiteWhat(char, index, weapon) {
  return { kind: "smite", index: index, weapon: weapon, why: typeof sheet2SmiteWhy === "function" ? sheet2SmiteWhy(char) : "", title: "Божественная кара" };
}
function _divineSmite(index, slotType, level, pass) {
  var char = currentId ? getCurrentChar() : null;
  var weapon = char && _weaponAt(char, index);
  if (!weapon) return;
  var turnWhat = _smiteWhat(char, index, weapon);
  if (!_turnAllow(char, turnWhat, function(p) { _divineSmite(index, slotType, level, p); }, pass)) return;
  var vsEl = $("smite-vs-fiend");
  var vs = !!(vsEl && vsEl.checked);
  var sp = char.spells;
  if (slotType === "free") {
    if (!_smiteFree(char)) { showToast("Кара без\u00a0ячейки уже потрачена", "warn"); return; }
    spendResource("divine_smite_free", 1);
  } else if (slotType === "pact") {
    if ((sp.pactSlots || 0) - (sp.pactUsed || 0) <= 0) { showToast("Нет свободных пакт-ячеек", "warn"); return; }
    sp.pactUsed = (sp.pactUsed || 0) + 1;
  } else {
    if ((sp.slots[level] || 0) - (sp.slotsUsed[level] || 0) <= 0) { showToast("Нет свободных ячеек " + level + " уровня", "warn"); return; }
    sp.slotsUsed[level] = (sp.slotsUsed[level] || 0) + 1;
  }
  _turnMark(char, turnWhat, pass);
  closeCastChooser();
  saveToLocal();
  renderSpellSlots();
  var crit = _turnCrit(char, index, _smiteCritIndex === index);
  _smiteCritIndex = -1;
  var formula = rulesDivineSmiteFormula(char, level, vs);
  if (crit) formula = critFormula(formula);
  var left = slotType === "pact" ? (sp.pactSlots || 0) - (sp.pactUsed || 0) : (sp.slots[level] || 0) - (sp.slotsUsed[level] || 0);
  if (window.AppLog) AppLog.action("combat", "Божественная кара «" + weapon.name + "»: " + (slotType === "free" ? "без\u00a0ячейки" : (slotType === "pact" ? "пакт-ячейка " : "ячейка ") + level + " ур.") + ", " + formula + (vs ? " (нежить/исчадие)" : "") + (crit ? " (крит)" : ""));
  showToast("✨ Божественная кара — " + (slotType === "free" ? "без\u00a0ячейки" : (slotType === "pact" ? "пакт-ячейка " : "ячейка ") + level + " ур. (осталось " + left + ")"), "info");
  rollFormula(formula, {
    label: "✨ Божественная кара · " + level + " ур." + (vs ? " · нежить/исчадие" : "") + (crit ? " · КРИТ ×2" : ""),
    openArena: true,
    onResult: function(res) {
      if (typeof offerCastDamageToBattle === "function") offerCastDamageToBattle("Божественная кара", res.total, { half: false, say: typeof sheet2HitAddSay === "function" ? sheet2HitAddSay(char, index, res.total, "Излучение") : "" });
    }
  });
  // 2024: кара — заклинание бонусным действием, гасит свою свечу и занимает ячейку хода
  if (pass !== "force" && char.edition === "2024" && typeof sheet2SpellDone === "function") sheet2SpellDone(char, { name: "Божественная кара", level: 1, time: "1 бонусное действие" }, { type: slotType, level: level });
}
// PLAY5-8 (PT-538): Божественный удар жреца — доп. кости к попаданию оружием, крит последней атаки удваивает
var _strikeCritIndex = -1;
function rollDivineStrike(index, pass) {
  var char = currentId ? getCurrentChar() : null;
  var weapon = char && _weaponAt(char, index);
  var dice = char && rulesDivineStrikeDice(char);
  if (!weapon || !dice) return;
  var turnWhat = { kind: "strike", index: index, weapon: weapon, title: "Божественный удар" };
  if (!_turnAllow(char, turnWhat, function(p) { rollDivineStrike(index, p); }, pass)) return;
  _turnMark(char, turnWhat, pass);
  var crit = _turnCrit(char, index, _strikeCritIndex === index);
  _strikeCritIndex = -1;
  if (char.attackExtras) delete char.attackExtras["divine-strike"];
  var formula = crit ? critFormula(dice) : dice;
  var kind = char.edition === "2024" ? "некротическая энергия или излучение" : "вид урона — по домену";
  if (window.AppLog) AppLog.action("combat", "Божественный удар «" + weapon.name + "»: " + formula + (crit ? " (крит)" : ""));
  rollFormula(formula, {
    label: "☀️ Божественный удар · " + weapon.name + " · " + kind + (crit ? " · КРИТ ×2" : ""),
    openArena: true,
    onResult: function(res) {
      if (typeof offerCastDamageToBattle === "function") offerCastDamageToBattle("Божественный удар", res.total, { half: false });
    }
  });
}
function removeWeapon(index) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
var _w = char.weapons[index];
char.weapons.splice(index, 1);
// FIN-2: коннект с инвентарём — стопка предмета уменьшается синхронно
var invNote = "";
if (_w && _w.name && char.inventory && Array.isArray(char.inventory.weapon)) {
  var ii = char.inventory.weapon.findIndex(function(it) { return it && it.name === _w.name; });
  if (ii >= 0) {
    var item = char.inventory.weapon[ii];
    var q = parseInt(item.qty, 10) || 1;
    if (q > 1) item.qty = q - 1;
    else char.inventory.weapon.splice(ii, 1);
    invNote = " (и\u00a0из инвентаря)";
    if (typeof renderInventory === "function") renderInventory();
  }
}
if (window.AppLog) AppLog.action("inventory", "оружие удалено" + (_w && _w.name ? ": " + _w.name : "") + invNote);
if (_w && _w.name) showToast("🗑️ " + escapeHtml(_w.name) + " — убрано" + invNote, "info");
saveToLocal();
renderWeapons();
}

// ── UI-8: Drag-n-drop инвентаря ──────────────────────────────
// Перетаскивание предметов между слотами/категориями.
// Desktop: HTML5 DnD. Touch: long-press 300ms активация.
// Плейсхолдер-линия «куда упадёт», подсветка цели, Escape — отмена.
var _invDrag = null;     // { cat, idx } — что тащим
var _invDropPos = null;  // { cat, idx, before } | { btn }
var _invTouch = null;    // состояние тач-жеста
var _invDndReady = false;

function _invDndInit() {
  if (_invDndReady) return;
  _invDndReady = true;
  var fc = document.querySelector(".inventory-filters");
  if (fc) {
    fc.addEventListener("dragover", function(ev) {
      if (!_invDrag) return;
      var b = ev.target.closest("button");
      if (!b) return;
      ev.preventDefault();
      _invClearIndicators();
      b.classList.add("inv-cat-target");
      _invDropPos = { btn: b };
    });
    fc.addEventListener("dragleave", function(ev) {
      var b = ev.target.closest("button");
      if (b) b.classList.remove("inv-cat-target");
    });
    fc.addEventListener("drop", function(ev) {
      if (!_invDrag) return;
      ev.preventDefault();
      _invCommitDrop({ cat: _invDrag.cat, idx: _invDrag.idx });
    });
  }
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && (_invDrag || _invTouch)) _invCancelDrag();
  });
}

function _invClearIndicators() {
  document.querySelectorAll(".inv-drop-before,.inv-drop-after").forEach(function(el) {
    el.classList.remove("inv-drop-before", "inv-drop-after");
  });
  document.querySelectorAll(".inventory-filters button.inv-cat-target").forEach(function(b) {
    b.classList.remove("inv-cat-target");
  });
}

function _invSetIndicator(itemEl, before) {
  _invClearIndicators();
  itemEl.classList.add(before ? "inv-drop-before" : "inv-drop-after");
}

function _invCleanup() {
  _invClearIndicators();
  document.querySelectorAll(".inv-item.inv-dragging").forEach(function(el) {
    el.classList.remove("inv-dragging");
  });
}

function _invCancelDrag() {
  _invDrag = null;
  _invDropPos = null;
  if (_invTouch && _invTouch.timer) clearTimeout(_invTouch.timer);
  _invTouch = null;
  _invCleanup();
}

function _invMoveItem(fromCat, fromIdx, toCat, toIdx) {
  var char = getCurrentChar();
  if (!char || !char.inventory) return;
  var src = char.inventory[fromCat];
  if (!src || !src[fromIdx]) return;
  if (fromCat === toCat && (toIdx === fromIdx || toIdx === fromIdx + 1)) return; // no-op
  var moved = src.splice(fromIdx, 1)[0];
  if (!char.inventory[toCat]) char.inventory[toCat] = [];
  if (fromCat === toCat && fromIdx < toIdx) toIdx--;
  if (toIdx < 0) toIdx = 0;
  if (toIdx > char.inventory[toCat].length) toIdx = char.inventory[toCat].length;
  char.inventory[toCat].splice(toIdx, 0, moved);
  if (window.AppLog) AppLog.action("inventory", "предмет перемещён: " + ((moved && moved.name) || "?"), { from: fromCat + ":" + fromIdx, to: toCat + ":" + toIdx });
  saveToLocal();
  renderInventory();
}

function _invCommitDrop(src) {
  var d = _invDropPos;
  _invDrag = null;
  _invDropPos = null;
  _invCleanup();
  if (!d || !src) return;
  if (d.btn) {
    var oc = d.btn.getAttribute("onclick") || "";
    var m = oc.match(/filterInventory\('([^']+)'/);
    if (!m || m[1] === "all") return;
    _invMoveItem(src.cat, src.idx, m[1], 1e9);
    return;
  }
  // Дроп на предмет — только перестановка в пределах своей категории.
  // Смена категории — исключительно через кнопки фильтра (явное действие).
  if (d.cat !== src.cat) return;
  var toIdx = d.before ? d.idx : d.idx + 1;
  _invMoveItem(src.cat, src.idx, d.cat, toIdx);
}

// ── Desktop HTML5 DnD ──
function invDragStart(ev, cat, idx) {
  _invDrag = { cat: cat, idx: idx };
  if (ev.dataTransfer) {
    ev.dataTransfer.effectAllowed = "move";
    try { ev.dataTransfer.setData("text/plain", cat + ":" + idx); } catch (e) { window.__catchLog && window.__catchLog('inv:drag-setData', e); }
  }
  var el = ev.currentTarget;
  if (el && el.classList) el.classList.add("inv-dragging");
}

function invDragOver(ev, cat, idx) {
  if (!_invDrag) return;
  ev.preventDefault();
  if (cat !== _invDrag.cat) {
    if (ev.dataTransfer) ev.dataTransfer.dropEffect = "none";
    _invClearIndicators();
    _invDropPos = null;
    return;
  }
  if (ev.dataTransfer) ev.dataTransfer.dropEffect = "move";
  var el = ev.currentTarget;
  var rect = el.getBoundingClientRect();
  var before = (ev.clientY - rect.top) < rect.height / 2;
  _invSetIndicator(el, before);
  _invDropPos = { cat: cat, idx: idx, before: before };
}

function invDragLeave(ev, el) {
  if (el && el.classList) el.classList.remove("inv-drop-before", "inv-drop-after");
}

function invDrop(ev) {
  ev.preventDefault();
  if (!_invDrag) return;
  _invCommitDrop({ cat: _invDrag.cat, idx: _invDrag.idx });
}

function invDragEnd() {
  _invDrag = null;
  _invDropPos = null;
  _invCleanup();
}

// ── Touch: long-press 300ms ──
function invTouchStart(ev, cat, idx, el) {
  if (ev.target && ev.target.closest("button")) return; // не мешаем кнопкам
  var t = ev.touches[0];
  _invTouch = { cat: cat, idx: idx, el: el, startX: t.clientX, startY: t.clientY, active: false, timer: null };
  _invTouch.timer = setTimeout(function() {
    if (!_invTouch) return;
    _invTouch.active = true;
    _invDrag = { cat: cat, idx: idx };
    el.classList.add("inv-dragging");
    if (navigator.vibrate) navigator.vibrate(15);
  }, 300);
  el.addEventListener("touchmove", invTouchMove, { passive: false });
  el.addEventListener("touchend", invTouchEnd);
  el.addEventListener("touchcancel", invTouchEnd);
}

function invTouchMove(ev) {
  if (!_invTouch) return;
  var t = ev.touches[0];
  if (!_invTouch.active) {
    if (Math.abs(t.clientX - _invTouch.startX) > 10 || Math.abs(t.clientY - _invTouch.startY) > 10) {
      clearTimeout(_invTouch.timer);
      var el0 = _invTouch.el;
      _invTouch = null;
      el0.removeEventListener("touchmove", invTouchMove);
    }
    return;
  }
  ev.preventDefault(); // жест наш — блокируем скролл
  var under = document.elementFromPoint(t.clientX, t.clientY);
  if (!under) return;
  var btn = under.closest(".inventory-filters button");
  if (btn) {
    _invClearIndicators();
    btn.classList.add("inv-cat-target");
    _invDropPos = { btn: btn };
    return;
  }
  var item = under.closest(".inv-item");
  if (item && item.dataset && item.dataset.category !== undefined) {
    if (item.dataset.category !== _invTouch.cat) { _invClearIndicators(); _invDropPos = null; return; }
    var rect = item.getBoundingClientRect();
    var before = (t.clientY - rect.top) < rect.height / 2;
    _invSetIndicator(item, before);
    _invDropPos = { cat: item.dataset.category, idx: parseInt(item.dataset.index, 10), before: before };
  }
}

function invTouchEnd() {
  if (!_invTouch) return;
  clearTimeout(_invTouch.timer);
  var wasActive = _invTouch.active;
  var src = { cat: _invTouch.cat, idx: _invTouch.idx };
  var el = _invTouch.el;
  el.removeEventListener("touchmove", invTouchMove);
  el.removeEventListener("touchend", invTouchEnd);
  el.removeEventListener("touchcancel", invTouchEnd);
  _invTouch = null;
  if (wasActive) _invCommitDrop(src);
}

// ══ РД-8: быстрый доступ ═══════════════════════════════════════════════════
// char.quickSlots — до 4 закреплений на персонажа, общие для расходников, заклинаний
// и заговоров: [{kind:"item"|"spell", ref}]. Слот — ссылка: у предмета постоянный
// item.qid (ставится при закреплении), у заклинания — id из mySpells; количество не
// копируется. Кончился предмет — слот гаснет со счётчиком 0. Данные — у всех,
// интерфейс (док, кнопки в карточках) — только в режиме редизайна.
var QS_MAX = 4;
var QS_ITEM_CATS = ["potion", "scroll", "material", "other"];
var QS_HEAL = { "зелье лечения": "2к4+2", "зелье большого лечения": "4к4+4", "зелье отличного лечения": "8к4+8", "зелье превосходного лечения": "10к4+20" };
function quickSlotsClean(list) {
  if (!Array.isArray(list)) return [];
  var seen = {};
  return list.filter(function(s) {
    if (!s || typeof s !== "object" || (s.kind !== "item" && s.kind !== "spell") || s.ref == null || s.ref === "") return false;
    var k = s.kind + ":" + String(s.ref);
    if (seen[k]) return false;
    seen[k] = true;
    return true;
  }).map(function(s) {
    var o = { kind: s.kind, ref: String(s.ref) };
    if (quickSlotIconValid(s.icon)) o.icon = s.icon;
    return o;
  });
}
// РД-9: icon — id пресета (icons.js) или своя картинка data:image/…;base64 до ~10 КБ
var QS_ICON_MAX = 13700;
function quickSlotIconValid(icon) {
  if (typeof icon !== "string" || !icon) return false;
  if (icon.indexOf("data:") === 0) return icon.length <= QS_ICON_MAX && /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+\/]+=*$/.test(icon);
  return typeof qsIconPreset === "function" ? !!qsIconPreset(icon) : /^[a-z-]{2,20}$/.test(icon);
}
// иконка по умолчанию — по названию, категории, школе
function quickSlotAutoIcon(s, ent) {
  if (!ent) return "fire";
  if (s.kind === "item") {
    var n = String(ent.item.name || "").toLowerCase();
    if (n.indexOf("лечени") !== -1) return "potion-heal";
    if (n.indexOf("яд") === 0 || n.indexOf(" яд") !== -1) return "poison";
    if (n.indexOf("святая вода") !== -1) return "holy-water";
    if (n.indexOf("алхимическ") !== -1) return "alch-fire";
    if (n.indexOf("масл") !== -1) return "oil";
    if (n.indexOf("факел") !== -1) return "torch";
    if (n.indexOf("рацион") !== -1) return "ration";
    return { potion: "potion-mana", scroll: "scroll", material: "herb" }[ent.category] || "gem";
  }
  var nm = String(ent.name || "").toLowerCase();
  var byName = [[/лечени|исцелени|целительн/, "heal"], [/молни|гром/, "lightning"], [/огн|пламен|жар/, "fire"], [/холод|лёд|лед|мороз|ледян/, "frost"], [/щит|защит|оберег/, "shield"], [/стрел|снаряд/, "arrows"]];
  for (var i = 0; i < byName.length; i++) if (byName[i][0].test(nm)) return byName[i][1];
  var sch = String(ent.school || "").toLowerCase();
  return { "воплощение": "fire", "эвокация": "fire", "ограждение": "shield", "некромантия": "dark", "вызов": "arrows", "иллюзия": "dark", "очарование": "heal", "преобразование": "nature", "прорицание": "lightning" }[sch] || "arrows";
}
function _qsList(char) {
  if (!Array.isArray(char.quickSlots)) char.quickSlots = [];
  return char.quickSlots;
}
function _qsFindItem(char, qid) {
  var inv = char.inventory || {};
  var cats = Object.keys(inv);
  for (var i = 0; i < cats.length; i++) {
    var arr = inv[cats[i]];
    if (!Array.isArray(arr)) continue;
    for (var j = 0; j < arr.length; j++) if (arr[j] && arr[j].qid === qid) return { category: cats[i], index: j, item: arr[j] };
  }
  return null;
}
function _qsFindSpell(char, ref) {
  var list = (char.spells && char.spells.mySpells) || [];
  for (var i = 0; i < list.length; i++) if (list[i] && String(list[i].id) === ref) return list[i];
  return null;
}
function _qsResolve(char, s) {
  return s.kind === "item" ? _qsFindItem(char, s.ref) : _qsFindSpell(char, s.ref);
}
function _qsItemQid(item) {
  if (!item.qid) item.qid = "q" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  return item.qid;
}
function _qsQty(item) { return item.qty == null ? 1 : (Number(item.qty) || 0); }
// Тратится ли предмет из слота: зелья и свитки — всегда; материалы и прочее —
// стопка (×2 и больше) или расходник по названию. Книга, инструмент, фокус — нет.
var QS_CONSUMABLE_RE = /зель|эликсир|свит|масл|кислот|алхимич|святая вода|яд|рацион|па[её]к|еда|факел|свеч|стрел|болт|снаряд|пул[ия]|игл|дротик|мешоч|пергамент|бумаг|чернил|мел|порош|трав|бинт|набор целителя|противояд/i;
function _qsConsumable(category, item) {
  if (!item) return false;
  if (category === "potion" || category === "scroll") return true;
  if (item.qty != null && Number(item.qty) > 1) return true;
  return QS_CONSUMABLE_RE.test(String(item.name || ""));
}
function quickSlotIndex(char, kind, ref) {
  var list = _qsList(char);
  for (var i = 0; i < list.length; i++) if (list[i].kind === kind && list[i].ref === String(ref)) return i;
  return -1;
}
// "ok" | "dup" | "full" | "missing"; replaceIdx — явная замена, когда заполнено
function quickSlotAdd(char, kind, ref, replaceIdx) {
  ref = String(ref);
  var list = _qsList(char);
  if (!_qsResolve(char, { kind: kind, ref: ref })) return "missing";
  if (quickSlotIndex(char, kind, ref) !== -1) return "dup";
  if (replaceIdx != null && replaceIdx >= 0 && replaceIdx < list.length) { list[replaceIdx] = { kind: kind, ref: ref }; return "ok"; }
  if (list.length >= QS_MAX) return "full";
  list.push({ kind: kind, ref: ref });
  return "ok";
}
function quickSlotRemove(char, kind, ref) {
  var i = quickSlotIndex(char, kind, ref);
  if (i === -1) return false;
  _qsList(char).splice(i, 1);
  return true;
}
// убирает ссылки на удалённые предметы и заклинания; возвращает, сколько убрано
function quickSlotPrune(char) {
  var list = _qsList(char), before = list.length;
  char.quickSlots = list.filter(function(s) { return !!_qsResolve(char, s); });
  return before - char.quickSlots.length;
}
// повтор по тому же слоту раньше 700 мс — "busy" (двойное нажатие не списывает дважды)
var _qsLastUse = {};
function _qsBusy(char, ref, now) {
  var key = char.id + ":" + ref;
  if (_qsLastUse[key] && now - _qsLastUse[key] < 700) return true;
  _qsLastUse[key] = now;
  return false;
}
function quickSlotConsume(char, idx, now) {
  var s = _qsList(char)[idx];
  var hit = s && s.kind === "item" ? _qsFindItem(char, s.ref) : null;
  if (!hit) return { err: "missing" };
  if (!_qsConsumable(hit.category, hit.item)) return { err: "reusable", item: hit.item };
  var qty = _qsQty(hit.item);
  if (qty <= 0) return { err: "empty" };
  if (_qsBusy(char, s.ref, now || Date.now())) return { err: "busy" };
  hit.item.qty = qty - 1;
  return { item: hit.item, left: hit.item.qty };
}
function _qsHealFormula(item) {
  var name = String(item.name || "").toLowerCase().trim();
  if (name.indexOf("лечени") === -1) return null;
  var m = /(\d+\s*к\s*\d+(?:\s*\+\s*\d+)?)\s*хит/i.exec(item.desc || "");
  return m ? m[1].replace(/\s+/g, "") : (QS_HEAL[name] || null);
}
// Заклинание свитка по его названию («Свиток: Щит», «Свиток заклинания (Щит)»); не узнали — null
function _scrollSpell(char, name) {
  var m = /^свиток(?:\s+заклинания)?[\s:«"(—–-]+(.+?)[\s»")]*$/i.exec(String(name || "").trim()), src = char.edition === "2024" ? "PH24" : "PH14";
  if (!m) return null;
  var list = SPELL_DATABASE.filter(function(s) { return s.name.toLowerCase() === m[1].toLowerCase(); });
  return list.find(function(s) { return s.source === src; }) || list[0] || null;
}
function quickSlotUse(idx, pass) {
  var char = getCurrentChar();
  if (!char) return;
  if (_qsReplace) { quickDockReplaceAt(idx); return; }
  var s = _qsList(char)[idx];
  if (!s) return;
  if (s.kind === "spell") {
    var sp = _qsFindSpell(char, s.ref);
    if (sp && !_qsBusy(char, s.ref, Date.now())) castSpell(sp.id);
    return;
  }
  var hit = _qsFindItem(char, s.ref), turnWhat = null;
  if (hit && _qsConsumable(hit.category, hit.item) && _qsQty(hit.item) > 0) {
    var scroll = _scrollSpell(char, hit.item.name);
    turnWhat = { kind: "item", spell: scroll, key: rulesItemTurnKey(char, hit.category, hit.item.name, scroll), fast: rulesItemFast(char, hit.category, hit.item.name), title: hit.item.name };
    if (!_turnAllow(char, turnWhat, function(p) { quickSlotUse(idx, p); }, pass)) return;
  }
  var r = quickSlotConsume(char, idx);
  if (r.err === "empty") { var _e = _qsFindItem(char, s.ref); showToast("«" + (_e && _e.item.name || "Предмет") + "»: осталось 0 — укажите количество в Сумке", "warn"); return; }
  if (r.err === "reusable") { var _d = String(r.item.desc || "").trim(); showToast(r.item.name + (_d ? " — " + (_d.length > 120 ? _d.slice(0, 117) + "…" : _d) : " — не расходуется"), "info"); return; }
  if (r.err) return;
  if (typeof turnUndo !== "undefined") turnUndo.item({ item: r.item });
  if (turnWhat) _turnMark(char, turnWhat, pass);
  if (window.AppLog) AppLog.action("inventory", "быстрый доступ: " + r.item.name + ", осталось " + r.left);
  saveToLocal();
  renderInventory();
  var f = _qsHealFormula(r.item);
  if (f && typeof rollFormula === "function") {
    rollFormula(f, { label: r.item.name, openArena: true, onResult: function(res) { if (res && res.total > 0) quickHP(res.total, r.item.name); } });
  } else {
    showToast("Использовано: " + r.item.name + " · осталось " + r.left, "info");
  }
}
// кнопка в карточке: предмет (a — категория, b — индекс) или заклинание (a — id)
function quickSlotToggle(kind, a, b, btn) {
  var char = getCurrentChar();
  if (!char) return;
  var ref;
  if (kind === "item") {
    var it = char.inventory[a] && char.inventory[a][b];
    if (!it) return;
    ref = _qsItemQid(it);
  } else ref = String(a);
  var on;
  if (quickSlotIndex(char, kind, ref) !== -1) {
    quickSlotRemove(char, kind, ref);
    on = false;
    showToast("Убрано из быстрого доступа", "info");
  } else {
    var r = quickSlotAdd(char, kind, ref);
    if (r === "full") {
      _qsEdit = false;
      _qsReplace = { kind: kind, ref: ref };
      saveToLocal();
      renderQuickDock();
      showToast("Быстрый доступ заполнен: " + QS_MAX + " из " + QS_MAX + " — уберите слот или выберите, что заменить", "warn");
      return;
    }
    if (r !== "ok") return;
    on = true;
    showToast("Добавлено в быстрый доступ", "success");
  }
  saveToLocal();
  var icoBtn = btn && btn.nextElementSibling;
  if (icoBtn && icoBtn.classList.contains("rd-qs-ico-btn")) icoBtn.hidden = !on;
  if (btn) btn.textContent = on ?"Убрать из быстрого доступа" : "В быстрый доступ";
  renderQuickDock();
}
function _qsBtnHtml(char, kind, ref, args) {
  var on = ref != null && quickSlotIndex(char, kind, ref) !== -1;
  return '<button class="btn btn-secondary btn-sm rd-qs-btn" onclick="event.stopPropagation(); quickSlotToggle(' + args + ', this)">' + (on ? "Убрать из быстрого доступа" : "В быстрый доступ") + '</button>' +
    '<button class="btn btn-secondary btn-sm rd-qs-ico-btn"' + (on ? '' : ' hidden') + ' onclick="event.stopPropagation(); quickSlotIconPickFor(' + args + ')">Иконка слота</button>';
}
// РД-9: окно выбора иконки — пресеты и своя картинка
var _qsPick = null;
function quickSlotIconPickFor(kind, a, b) {
  var char = getCurrentChar();
  if (!char) return;
  var ref = kind === "item" ? (char.inventory[a] && char.inventory[a][b] && char.inventory[a][b].qid) : String(a);
  var idx = ref ? quickSlotIndex(char, kind, ref) : -1;
  if (idx !== -1) quickSlotIconPick(idx);
}
function quickSlotIconPick(idx) {
  var char = getCurrentChar();
  var s = char && _qsList(char)[idx];
  var ent = s && _qsResolve(char, s);
  if (!ent) return;
  _qsPick = { kind: s.kind, ref: s.ref };
  var m = $("rd-qs-icon-modal");
  if (!m) {
    m = document.createElement("div");
    m.id = "rd-qs-icon-modal";
    m.className = "confirm-modal-overlay rd-qsi-modal";
    m.onclick = function(e) { if (e.target === m) quickSlotIconClose(); };
    document.body.appendChild(m);
  }
  var cur = s.icon || quickSlotAutoIcon(s, ent);
  var name = s.kind === "item" ? ent.item.name : ent.name;
  var grid = function(list) {
    return '<div class="rd-qsi-grid">' + list.map(function(p) {
      return '<button type="button" class="rd-qsi-cell' + (p.id === cur ? ' on' : '') + '" onclick="quickSlotIconSet(\'' + p.id + '\')" title="' + p.name + '" aria-label="' + p.name + '" aria-pressed="' + (p.id === cur) + '">' + qsIconHtml(p.id, 56) + '</button>';
    }).join("") + '</div>';
  };
  var own = cur.indexOf("data:") === 0;
  var first = s.kind === "spell" ? "spell" : "item", second = first === "spell" ? "item" : "spell";
  var title = { spell: "Иконки заклинаний", item: "Иконки расходников" };
  m.innerHTML = '<div class="confirm-modal-box rd-qsi-box" role="dialog" aria-modal="true" aria-labelledby="rd-qsi-title">' +
    '<button type="button" class="modal-close" onclick="quickSlotIconClose()" aria-label="Закрыть">✕</button>' +
    '<h4 id="rd-qsi-title">Иконка слота</h4><p class="rd-qsi-for">' + escapeHtml(name) + '</p>' +
    '<h5>' + title[first] + '</h5>' + grid(QS_ICON_PRESETS[first]) +
    '<h5>' + title[second] + '</h5>' + grid(QS_ICON_PRESETS[second]) +
    '<h5>Загрузить свою</h5>' +
    '<label class="rd-qsi-upload' + (own ? ' on' : '') + '">' + (own ? qsIconHtml(cur, 56) : dndIcoHtml("download", 28)) +
    '<span>' + (own ? "Заменить картинку" : "Загрузить иконку") + '</span><input type="file" accept="image/*" onchange="quickSlotIconUpload(this)"></label>' +
    '<p class="rd-qsi-hint">PNG, JPG или WebP — обрежется до квадрата 96×96 и сожмётся до 10&nbsp;КБ</p>' +
    '<div class="confirm-modal-btns"><button type="button" class="confirm-btn-cancel" onclick="quickSlotIconSet(null)">По умолчанию</button>' +
    '<button type="button" class="confirm-btn-ok" onclick="quickSlotIconClose()">Готово</button></div></div>';
  m.classList.add("active");
}
function quickSlotIconClose() {
  _qsPick = null;
  var m = $("rd-qs-icon-modal");
  if (m) m.classList.remove("active");
}
function quickSlotIconSet(icon) {
  var char = getCurrentChar();
  var p = _qsPick;
  if (!char || !p) return;
  var idx = quickSlotIndex(char, p.kind, p.ref);
  if (idx === -1) { quickSlotIconClose(); return; }
  if (icon && quickSlotIconValid(icon)) char.quickSlots[idx].icon = icon;
  else delete char.quickSlots[idx].icon;
  saveToLocal();
  renderQuickDock();
  quickSlotIconPick(idx);
}
// своя картинка: обрезка по центру в квадрат 96 px, WebP (или JPEG), качество снижается до ≤10 КБ
function quickSlotIconUpload(input) {
  var f = input.files && input.files[0];
  input.value = "";
  if (!f) return;
  if (!/^image\//.test(f.type)) { showToast("Нужна картинка: PNG, JPG или WebP", "warn"); return; }
  var url = URL.createObjectURL(f);
  var img = new Image();
  img.onload = function() {
    URL.revokeObjectURL(url);
    var data = quickSlotIconEncode(img);
    if (!data) { showToast("Не удалось сжать картинку до 10 КБ", "warn"); return; }
    quickSlotIconSet(data);
  };
  img.onerror = function() { URL.revokeObjectURL(url); showToast("Не удалось открыть картинку", "warn"); };
  img.src = url;
}
function quickSlotIconEncode(img) {
  var side = Math.min(img.naturalWidth, img.naturalHeight);
  if (!side) return null;
  var c = document.createElement("canvas");
  c.width = c.height = 96;
  var g = c.getContext("2d");
  g.fillStyle = "#0b1020";
  g.fillRect(0, 0, 96, 96);
  g.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, 96, 96);
  var qs = [0.85, 0.7, 0.55, 0.4, 0.25];
  for (var i = 0; i < qs.length; i++) {
    var d = c.toDataURL("image/webp", qs[i]);
    if (d.indexOf("data:image/webp") !== 0) d = c.toDataURL("image/jpeg", qs[i]);
    if (quickSlotIconValid(d)) return d;
  }
  return null;
}
// Док: 4 ячейки над нижней панелью на всех вкладках (телефон), на ПК — внизу правой панели (Д-4 открыт).
var _qsEdit = false, _qsReplace = null;
function quickDockEdit() { _qsEdit = !_qsEdit; renderQuickDock(); }
function quickDockCancel() { _qsReplace = null; renderQuickDock(); }
function quickDockHint() {
  if (_qsReplace) return;
  showToast("Закрепите расходник в Сумке или заклинание в Магии — кнопка «В быстрый доступ» в карточке", "info");
}
function quickDockRemoveAt(idx) {
  var char = getCurrentChar();
  if (!char || !_qsList(char)[idx]) return;
  char.quickSlots.splice(idx, 1);
  saveToLocal();
  renderQuickDock();
  _qsRefreshCards();
}
function quickDockReplaceAt(idx) {
  var char = getCurrentChar();
  var r = _qsReplace;
  _qsReplace = null;
  if (char && r && quickSlotAdd(char, r.kind, r.ref, idx) === "ok") {
    saveToLocal();
    showToast("Слот заменён", "success");
    _qsRefreshCards();
  }
  renderQuickDock();
}
function _qsRefreshCards() {
  var inv = $("tab-inventory"), sp = $("tab-spells");
  if (inv && inv.classList.contains("active")) renderInventory();
  else if (sp && sp.classList.contains("active") && typeof renderMySpells === "function") renderMySpells();
}
function renderQuickDock() {
  var box = $("rd-quick-dock");
  if (!box) return;
  var char = currentId ? getCurrentChar() : null;
  var on = !!char;
  box.hidden = !on;
  document.documentElement.classList.toggle("rd-dock-on", on);
  document.documentElement.classList.remove("rd-dock-mini");
  box.classList.remove("rd-qd-mini");
  if (!on) return;
  if (quickSlotPrune(char)) saveToLocal();
  var list = char.quickSlots;
  if (!list.length) _qsEdit = false;
  // МОБ3-1: пустой док — одна строка вместо четырёх пустых слотов
  if (!list.length && !_qsReplace) {
    document.documentElement.classList.add("rd-dock-mini");
    box.classList.add("rd-qd-mini");
    box.innerHTML = '<div class="rd-qd-head"><span>Быстрый доступ</span><button type="button" class="rd-qd-link" onclick="quickDockHint()">＋ Закрепить</button></div>';
    return;
  }
  var html = '<div class="rd-qd-head"><span>' + (_qsReplace
    ? "Заполнено " + list.length + " из " + QS_MAX + " — что заменить?"
    : "Быстрый доступ · " + list.length + " из " + QS_MAX) + '</span>';
  if (_qsReplace) html += '<button type="button" class="rd-qd-link" onclick="quickDockCancel()">Отмена</button>';
  else if (list.length) html += '<button type="button" class="rd-qd-link" onclick="quickDockEdit()">' + (_qsEdit ? "Готово" : "Изменить") + '</button>';
  html += '</div><div class="rd-qd-row' + (_qsReplace ? ' replace' : '') + '">';
  for (var i = 0; i < QS_MAX; i++) {
    var s = list[i];
    if (!s) {
      html += '<button type="button" class="rd-qd-slot rd-qd-empty" onclick="quickDockHint()" aria-label="Пустой слот"><span class="rd-qd-plus" aria-hidden="true">+</span></button>';
      continue;
    }
    var ent = _qsResolve(char, s), name, cnt = "", off = false;
    var ico = s.icon || quickSlotAutoIcon(s, ent);
    if (s.kind === "item") {
      name = ent.item.name;
      if (_qsConsumable(ent.category, ent.item)) { var q = _qsQty(ent.item); cnt = String(q); off = q <= 0; }
    } else {
      name = ent.name; cnt = (ent.level || 0) === 0 ? "" : ent.level + " ур.";
    }
    var act = _qsEdit ? "quickDockRemoveAt(" + i + ")" : "quickSlotUse(" + i + ")";
    html += '<button type="button" class="rd-qd-slot' + (off ? ' off' : '') + (_qsEdit ? ' edit' : '') + '" onclick="' + act + '" title="' + escapeHtml(name) + '" aria-label="' + escapeHtml((_qsEdit ? "Убрать: " : "") + name + (off ? " — закончилось" : "")) + '">' +
      qsIconHtml(ico, 26) + '<span class="rd-qd-name">' + escapeHtml(name) + '</span>' +
      (cnt ? '<span class="rd-qd-cnt">' + cnt + '</span>' : '') +
      (_qsEdit ? '<span class="rd-qd-x" aria-hidden="true">✕</span>' : '') + '</button>';
  }
  box.innerHTML = html + '</div>';
}

// ── РД-10: поиск «найти или создать» (Сумка и Магия) и размен строкой ──
// Совпадение (Д-8 открыт, взято допущением): все слова запроса входят в название,
// регистр и ё/е не различаются. Нет точного совпадения — первой строкой «Создать «X»».
var RD_FIND = { inv: [], spl: [] };
function _rdNorm(t) { return String(t || "").toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ").trim(); }
function _rdMatch(words, name, alt) {
  var n = _rdNorm(name) + (alt ? " " + _rdNorm(alt) : "");
  for (var i = 0; i < words.length; i++) if (n.indexOf(words[i]) === -1) return false;
  return true;
}
function _rdFindRows(k, q) {
  var char = getCurrentChar();
  var nq = _rdNorm(q), words = nq.split(" ");
  var own = [], cat = [], exact = false;
  if (!char) return [];
  function byPrefix(a, b) {
    var pa = _rdNorm(a.t).indexOf(nq) === 0 ? 0 : 1, pb = _rdNorm(b.t).indexOf(nq) === 0 ? 0 : 1;
    return pa - pb || a.t.localeCompare(b.t, "ru");
  }
  if (k === "inv") {
    Object.keys(char.inventory || {}).forEach(function(c) {
      if (!Array.isArray(char.inventory[c])) return;
      char.inventory[c].forEach(function(it, i) {
        if (!it || !_rdMatch(words, it.name)) return;
        if (_rdNorm(it.name) === nq) exact = true;
        own.push({ t: it.name, s: rdInvStatus(c, it) || "в\u00a0сумке", own: [c, i] });
      });
    });
    (window.GEAR_CATALOG || []).forEach(function(it) {
      if (!_rdMatch(words, it.name)) return;
      if (_rdNorm(it.name) === nq) exact = true;
      cat.push({ t: it.name, s: GEAR_CAT_LABELS[it.cat] || "снаряжение", gear: it.id });
    });
    var R = window.MAGIC_ITEM_RARITY || {};
    (window.MAGIC_ITEMS || []).forEach(function(it) {
      if (!_rdMatch(words, it.name, it.nameEn)) return;
      if (_rdNorm(it.name) === nq) exact = true;
      cat.push({ t: it.name, s: R[it.rarity] || "магический предмет", magic: it.id });
    });
  } else {
    var added = {};
    ((char.spells && char.spells.mySpells) || []).forEach(function(sp) {
      added[sp.id] = 1;
      if (!_rdMatch(words, sp.name)) return;
      if (_rdNorm(sp.name) === nq) exact = true;
      own.push({ t: sp.name, s: "в\u00a0списке", spellOwn: sp.id });
    });
    (typeof SPELL_DATABASE !== "undefined" ? SPELL_DATABASE : []).forEach(function(sp) {
      if (added[sp.id] || !_rdMatch(words, sp.name)) return;
      if (_rdNorm(sp.name) === nq) exact = true;
      cat.push({ t: sp.name, s: (sp.level > 0 ? sp.level + "\u00a0ур." : "заговор") + " · " + (sp.homebrew ? "своё" : String(sp.source || "PH14")), spell: sp.id });
    });
  }
  own.sort(byPrefix); cat.sort(byPrefix);
  var rows = own.slice(0, 4);
  rows = rows.concat(cat.slice(0, 8 - rows.length));
  if (!exact) rows.unshift({ t: "Создать «" + q + "»", create: q });
  return rows;
}
function rdFindRender(k) {
  var inp = $("rd-find-" + k), list = $("rd-find-" + k + "-list");
  if (!inp || !list) return;
  var q = inp.value.replace(/\s+/g, " ").trim();
  RD_FIND[k] = q ? _rdFindRows(k, q) : [];
  if (!RD_FIND[k].length) { list.hidden = true; list.innerHTML = ""; return; }
  list.innerHTML = RD_FIND[k].map(function(r, i) {
    return '<button type="button" role="option" class="rd-find-row' + (r.create ? " create" : "") + '" onmousedown="event.preventDefault()" onclick="rdFindPick(\'' + k + '\',' + i + ')">' +
      '<span class="rd-find-t">' + escapeHtml(r.t) + '</span>' + (r.s ? '<span class="rd-find-s">' + escapeHtml(r.s) + '</span>' : '') + '</button>';
  }).join("");
  list.hidden = false;
}
function rdFindFocus(k) {
  // каталоги снаряжения и магпредметов ленивые — подгружаем при первом фокусе
  if (k === "inv") {
    var p = [];
    if (!window.GEAR_CATALOG && typeof window.ensureGearCatalog === "function") p.push(window.ensureGearCatalog());
    if (!window.MAGIC_ITEMS && typeof window.ensureMagicItems === "function") p.push(window.ensureMagicItems());
    if (p.length) Promise.all(p).then(function() { rdFindRender(k); }).catch(function(e) { if (window.__catchLog) window.__catchLog("rd-find:load", e); });
  }
  rdFindRender(k);
}
function rdFindBlur(k) {
  setTimeout(function() {
    var list = $("rd-find-" + k + "-list");
    if (list && !list.contains(document.activeElement)) list.hidden = true;
  }, 150);
}
function rdFindKey(ev, k) {
  if (ev.key === "Enter") { ev.preventDefault(); if (RD_FIND[k].length) rdFindPick(k, 0); }
  else if (ev.key === "Escape") { ev.preventDefault(); ev.target.value = ""; rdFindRender(k); }
  else if (ev.key === "ArrowDown") {
    var b = document.querySelector("#rd-find-" + k + "-list .rd-find-row");
    if (b) { ev.preventDefault(); b.focus(); }
  }
}
function _rdReveal(el) {
  if (!el) return;
  el.classList.add("expanded");
  el.scrollIntoView({ block: "center", behavior: "smooth" });
}
function rdFindPick(k, i) {
  var r = RD_FIND[k][i];
  var inp = $("rd-find-" + k), list = $("rd-find-" + k + "-list");
  if (!r) return;
  if (inp) { inp.value = ""; inp.blur(); }
  if (list) { list.hidden = true; list.innerHTML = ""; }
  RD_FIND[k] = [];
  if (r.own) _rdReveal(document.querySelector('#inventory-list .inv-item[data-category="' + r.own[0] + '"][data-index="' + r.own[1] + '"]'));
  else if (r.spellOwn != null) _rdReveal(document.querySelector('#my-spells-list .my-spell-item[data-spell-id="' + String(r.spellOwn).replace(/"/g, '\\"') + '"]'));
  else if (r.gear) { openItemModal(null, -1); fillFromGearItem(r.gear); }
  else if (r.magic) { openItemModal(null, -1); fillFromMagicItem(r.magic); }
  else if (r.spell != null) { addSpell(r.spell); if (typeof showToast === "function" && (getCurrentChar().spells.mySpells || []).some(function(s) { return s.id === r.spell; })) showToast("Добавлено: " + r.t, "success"); }
  else if (r.create && k === "inv") { openItemModal("other", -1); safeSet("new-item-name", r.create); }
  else if (r.create) { openAddSpellForm(); safeSet("new-spell-name", r.create); }
}
// Размен строкой (263:45): считает coinExchangeCalc, проводит прежний confirmExchange
function rdExchPreview() {
  var get = $("rd-exch-get"), note = $("rd-exch-note");
  if (!get || !note || typeof coinExchangeCalc !== "function") return;
  var from = $("rd-exch-from").value, to = $("rd-exch-to").value;
  var amt = parseInt($("rd-exch-amt").value, 10) || 0;
  var avail = _coinOf(from);
  var ex = (from !== to && amt > 0) ? coinExchangeCalc(from, to, amt) : { result: 0, leftover: 0 };
  get.textContent = ex.result;
  var msg = "";
  if (from === to) msg = "Выберите разные монеты";
  else if (amt > avail) msg = "Недостаточно: есть " + avail + "\u00a0" + COIN_NAMES[from];
  else if (amt > 0 && ex.result <= 0) msg = "Меньше одной " + COIN_NAMES[to];
  else if (ex.leftover > 0) msg = "Сдача: " + ex.leftover + "\u00a0" + COIN_NAMES[from];
  note.textContent = msg;
}
function rdExchange() {
  safeSet("exch-from", $("rd-exch-from").value);
  safeSet("exch-to", $("rd-exch-to").value);
  safeSet("exch-amount", $("rd-exch-amt").value);
  confirmExchange();
  rdExchPreview();
}
