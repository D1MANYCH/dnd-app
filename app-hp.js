// ============================================================
// app-hp.js — Система ХП: отдых, level up, death saves,
// отображение и управление ХП, кости хитов
// ============================================================

function openRestModal() {
if (!currentId) { showToast("Сначала выберите персонажа!", "warn"); return; }
// ГОТ-9: «Отдых» — вкладка листа, а не экран с «← Назад»
if (typeof currentScreenName === "function" && currentScreenName() !== "character" && typeof showScreen === "function") showScreen("character");
showRestMain();
switchTab("rest", null);
}
function closeRestModal() {
currentRestType = null;
hitDiceToSpend = 0;
hitDiceBySize = {};
showRestMain();
}
function showRestMain() {
const main = $("rest-main-screen");
const result = $("rest-result-screen");
if (main) main.classList.remove("hidden");
if (result) result.classList.add("hidden");
const char = getCurrentChar();
// PHB стр.291: истощение снижает только тот отдых, в котором персонаж поел и попил.
// Спрашиваем, только если истощение есть — иначе флажок в окне ни на что не влияет.
const foodSection = $("rest-food-section");
const foodBox = $("rest-food-drink");
const hasExhaustion = !!(char && char.edition !== "2024" && rulesExhaustionLevel(char) > 0);
if (foodBox) foodBox.checked = true;
if (foodSection) foodSection.classList.toggle("hidden", !hasExhaustion);
selectRestType(currentRestType || "short");
}
function showShortRestInfo() { selectRestType("short"); }
function showLongRestInfo() { selectRestType("long"); }
// МОБ3-2: оба отдыха на одном экране — выбор подсвечивает вариант, кнопка одна
function selectRestType(type) {
currentRestType = type;
const char = getCurrentChar();
// PHB стр.186: на 0 хитов продолжительный отдых не даёт преимуществ — решение принимает
// rules.js; короткий доступен всегда.
const blockReason = char ? rulesLongRestBlockReason(char) : null;
["short", "long"].forEach(function(t) {
  var card = $("rest-card-" + t), pick = $("rest-pick-" + t);
  if (card) card.classList.toggle("is-on", t === type);
  if (pick) pick.setAttribute("aria-checked", t === type ? "true" : "false");
});
const confirmBtn = $("confirm-rest-btn");
if (confirmBtn) { confirmBtn.disabled = type === "long" && !!blockReason; confirmBtn.textContent = type === "long" ? "Отдохнуть 8 часов" : "Отдохнуть 1 час"; }
if (char) _renderRestPreview(char, blockReason);
updateHitDiceInfo();
}
// Ресурсы класса, которые вернёт отдых (та же логика, что в resetResourcesByRest)
function _restResNames(char, type) {
var data = typeof getCharResourceDefs === "function" ? getCharResourceDefs(char) : null;
if (!data || !data.resources) return [];
var out = [];
data.resources.forEach(function(res) {
  var max = getResourceMax(res, char);
  if (res.restoreOn === "turn" || res.restoreOn === "none" || max === 0) return;
  // PLAY5-8 (PT-743/780): «было → станет» по остатку до отдыха
  var used = Math.min(max, (char.resources && char.resources[res.id]) || 0), left = max - used;
  var item = function(gain, tail) {
    if (max === 99 || !used) return { text: res.name + (tail || ""), full: true };
    return { text: res.name + " " + left + " → " + Math.min(max, left + gain) + (tail || ""), full: false };
  };
  if (type === "long" || res.restoreOn === "short" || (res.shortFromLevel && (res._clsLevel || char.level || 1) >= res.shortFromLevel)) out.push(item(used));
  else if (res.shortRegain && (res._clsLevel || char.level || 1) >= res.shortRegain.from) out.push(item(res.shortRegain.amount, " (+" + res.shortRegain.amount + ")"));
  else if (res.restoreShortOne) out.push(item(1, " (1 исп.)"));
});
return out;
}
function _restResLine(list) {
var spent = list.filter(function(r) { return !r.full; }).map(function(r) { return escapeHtml(r.text); });
var full = list.filter(function(r) { return r.full; }).map(function(r) { return escapeHtml(r.text); });
return spent.join(", ") + (full.length ? (spent.length ? "; уже полные: " : "уже полные: ") + full.join(", ") : "");
}
// PLAY5-8 (PT-463): сколько ячеек (с пактом) потрачено до отдыха
function _restSlotsSpent(char) {
var sp = char.spells || {}, n = 0;
for (var i = 1; i <= 9; i++) { if (sp.slots && sp.slots[i]) n += Math.min(sp.slots[i], (sp.slotsUsed && sp.slotsUsed[i]) || 0); }
return n + (sp.pactSlots ? Math.min(sp.pactSlots, sp.pactUsed || 0) : 0);
}
// PLAY5-3 (PT-453/485/779): умения «по окончании короткого отдыха, по выбору игрока» —
// только те, что сейчас могут что-то вернуть
function _restRecoveries(char) {
  var data = typeof getCharResourceDefs === "function" ? getCharResourceDefs(char) : null;
  var out = [];
  ((data && data.resources) || []).forEach(function(res) {
    if ((!res.slotRecovery && !res.pointRecovery) || getResourceMax(res, char) === 0) return;
    var acts = res.slotRecovery ? crSlotRecoveryActs(res, char) : crPointRecoveryActs(res, char);
    if (acts.indexOf("<button") === -1) return;
    var what = res.pointRecovery ? "очки, до\u00a0" + crPointRecoveryAmount(res, char)
      : "ячейки, всего до\u00a0" + (crSlotRecoveryBudget(res) - ((char.resources[res.id] && char.resources[res.id + "_lv"]) || 0)) + " ур.";
    out.push({ res: res, acts: acts, what: what });
  });
  return out;
}
function _restRecoveryHtml(char) {
  return _restRecoveries(char).map(function(r) {
    return "<p>" + dndIcoHtml("sparkle", 12) + " " + escapeHtml(r.res.name) + "</p><div class='hp-row-line'>" + r.acts + "</div>";
  }).join("");
}
function _restRefreshRecovery() {
  var el = $("rest-result-recovery"), char = getCurrentChar();
  if (el && char) el.innerHTML = _restRecoveryHtml(char);
}
function _renderRestPreview(char, blockReason) {
var li = function(ico, text, cls) { return "<li" + (cls ? " class='" + cls + "'" : "") + ">" + dndIcoHtml(ico, 13) + " " + text + "</li>"; };
var sp = char.spells || {};
var hasSlots = false;
for (var i = 1; i <= 9; i++) { if (sp.slots && sp.slots[i]) hasSlots = true; }
var isWarlock = rulesHasPactCaster(char);
var isMulti = !!(char.classes && char.classes.length > 1);
var lvl = char.level || 1;
var spent = char.combat.hpDiceSpent || 0;
var sizes = Object.keys(rulesHitDicePool(char)).map(Number).sort(function(a, b) { return b - a; });
var label = $("hit-dice-label");
if (label) label.textContent = "Кости хитов · к" + sizes.join("/к") + " + ТЕЛ за кость";
// Короткий: ячейки пакта (у колдуна без мультикласса — и обычные), умения на короткий
var s = "";
if (isWarlock && sp.pactSlots) s += li("focus", "Ячейки пакта: " + Math.max(0, sp.pactSlots - (sp.pactUsed || 0)) + " → " + sp.pactSlots);
var recs = _restRecoveries(char);
if (hasSlots) s += (isWarlock && !isMulti) ? li("sparkle", _restSlotsSpent(char) ? "Ячейки заклинаний: все" : "Ячейки заклинаний: уже полные") : (recs.some(function(r) { return r.res.slotRecovery; }) ? "" : li("sparkle", "Ячейки заклинаний не восстанавливаются", "rest-gain-mute"));
recs.forEach(function(r) { s += li("sparkle", escapeHtml(r.res.name) + ": после отдыха можно вернуть " + r.what); });
var shortRes = _restResNames(char, "short");
if (shortRes.length) s += li("zap", "Умения: " + _restResLine(shortRes));
var shortEl = $("rest-gain-short");
if (shortEl) shortEl.innerHTML = s;
// Продолжительный: хиты, кости, ячейки, умения, истощение, временные хиты
var hp = parseInt(char.combat.hpCurrent, 10) || 0, hpMax = parseInt(char.combat.hpMax, 10) || 0;
var hdBack = char.edition === "2024" ? spent : Math.min(spent, Math.max(1, Math.floor(lvl / 2)));
var exh = rulesExhaustionLevel(char);
var l = blockReason ? li("alert", escapeHtml(blockReason), "rest-gain-warn") : "";
l += li("heart", hp >= hpMax ? "Хиты уже полные" : "Хиты: " + hp + " → " + hpMax);
if (char.combat.hpTemp > 0) l += li("shield", "Временные хиты сгорают: " + char.combat.hpTemp);
l += li("dice", hdBack ? "Кости хитов: +" + hdBack + " (" + (lvl - spent) + " → " + (lvl - spent + hdBack) + " из " + lvl + ")" : "Кости хитов: все на месте");
if (hasSlots || sp.pactSlots) { var _spent = _restSlotsSpent(char); l += li("sparkle", _spent ? "Ячейки заклинаний: потрачено " + _spent + " → все" : "Ячейки заклинаний: уже полные"); }
var longRes = _restResNames(char, "long");
if (longRes.length) l += li("zap", "Умения: " + _restResLine(longRes));
if (exh > 0) l += li("dizzy", "Истощение: " + exh + " → " + (exh - 1));
var longEl = $("rest-gain-long");
if (longEl) longEl.innerHTML = l;
}
// PLAY2-7 (PT-087): строка про ячейки — только у заклинателя
function _restHasSlots(char) {
var sp = char.spells || {};
if (sp.pactSlots) return true;
for (var i = 1; i <= 9; i++) { if (sp.slots && sp.slots[i]) return true; }
return false;
}
function showRestResult(title, details) {
const main = $("rest-main-screen");
const result = $("rest-result-screen");
const resultTitle = $("rest-result-title");
const resultDetails = $("rest-result-details");
if (main) main.classList.add("hidden");
if (result) result.classList.remove("hidden");
if (resultTitle) resultTitle.innerHTML = title;
if (resultDetails) resultDetails.innerHTML = details;
}
function adjustHitDice(delta) {
const char = getCurrentChar();
if (!char) return;
const maxHitDice = char.level || 1;
const availableHitDice = maxHitDice - (char.combat.hpDiceSpent || 0);
hitDiceToSpend += delta;
if (hitDiceToSpend < 0) hitDiceToSpend = 0;
if (hitDiceToSpend > availableHitDice) hitDiceToSpend = availableHitDice;
safeSet("hit-dice-to-spend", hitDiceToSpend);
updateHitDiceInfo();
}
// AUD-15 (L1): у мультикласса кости выбираются по размеру, иначе — крупные первыми
function _restHitDiceChosen(char) {
var sizes = Object.keys(rulesHitDicePool(char)).map(Number).sort(function(a, b) { return b - a; });
if (sizes.length <= 1) return rulesPickHitDice(char, hitDiceToSpend);
var out = [];
sizes.forEach(function(d) { for (var i = 0; i < (hitDiceBySize[d] || 0); i++) out.push(d); });
return rulesClampHitDice(char, out);
}
function adjustHitDiceSize(d, delta) {
var char = getCurrentChar();
if (!char) return;
var left = (rulesHitDicePool(char)[d] || 0) - (rulesHitDiceSpentBy(char)[d] || 0);
hitDiceBySize[d] = Math.max(0, Math.min(left, (hitDiceBySize[d] || 0) + delta));
updateHitDiceInfo();
}
function updateHitDiceInfo() {
const char = getCurrentChar();
if (!char) return;
const maxHitDice = char.level || 1;
const availableHitDice = maxHitDice - (char.combat.hpDiceSpent || 0);
const conMod = rulesStatMod(char, "con");
var _pool = rulesHitDicePool(char), _by = rulesHitDiceSpentBy(char);
var _sizes = Object.keys(_pool).map(Number).sort(function(a, b) { return b - a; });
var _multi = _sizes.length > 1;
var _totalEl = $("hit-dice-controls-total"), _bySizeEl = $("hit-dice-by-size");
if (_totalEl) _totalEl.classList.toggle("hidden", _multi);
if (_bySizeEl) {
  _bySizeEl.classList.toggle("hidden", !_multi);
  _bySizeEl.innerHTML = _multi ? _sizes.map(function(d) {
    var left = _pool[d] - (_by[d] || 0);
    return '<div class="hit-dice-controls"><button type="button" class="hit-dice-step" onclick="adjustHitDiceSize(' + d + ', -1)" aria-label="Меньше к' + d + '">−</button>' +
      '<input type="number" value="' + Math.min(hitDiceBySize[d] || 0, left) + '" readonly aria-label="Кости к' + d + '">' +
      '<button type="button" class="hit-dice-step" onclick="adjustHitDiceSize(' + d + ', 1)" aria-label="Больше к' + d + '">+</button>' +
      '<span class="hit-dice-info">к' + d + ' · осталось ' + left + '</span></div>';
  }).join("") : "";
}
var _chosen = _restHitDiceChosen(char);
if (_multi) hitDiceToSpend = _chosen.length;
var totalHeal = 0;
_chosen.forEach(function(d) { totalHeal += rulesHitDieHeal(Math.floor(d / 2) + 1, conMod); });
const availableEl = $("hit-dice-available-rest");
const healEl = $("hit-dice-heal");
if (availableEl) availableEl.textContent = availableHitDice;
// PLAY-1 (PT-039): среднее, не выше недостающих хитов
var hdMissing = Math.max(0, rulesEffectiveHpMax(char) - (char.combat.hpCurrent || 0));
// PLAY2-7 (PT-145): без выбранных костей «≈0 ХП» читалось как итог
if (healEl) healEl.textContent = !_chosen.length ? (hdMissing ? "0 ХП — выберите кости" : "0 ХП — хиты уже полные") : "≈" + Math.min(totalHeal, hdMissing) + " ХП" + (totalHeal > hdMissing ? " (до\u00a0максимума, костей больше, чем нужно)" : "");
}
// АЛХ-9: долгий отдых старит травы Сумки алхимии; правила котла ленивые — догружаем и сохраняем отдельно
function _restCraft(char) {
if (!char || !char.craft || typeof ensureCrafting !== "function") return;
ensureCrafting().then(function () {
  var r = craftLongRest(char.craft, char);
  saveToLocal();
  if (typeof craftUiRefresh === "function") craftUiRefresh();
  var t = [];
  if (r.road) t.push(r.road.got.length ? "в пути нашли: " + r.road.got.map(function (x) { return x.nm + " ×" + x.n; }).join(", ") : r.road.fast ? "быстрым темпом травы не собирали" : "в пути ничего не нашли");
  if (r.wilted.length) t.push("завяло: " + r.wilted.join(", "));
  if (r.spoiled.length) t.push("испортилось и выброшено: " + r.spoiled.join(", "));
  var cur = getCurrentChar();
  if (t.length && cur && cur.id === char.id) showToast("Сумка алхимика — " + t.join("; "), "info");
  var rd = $("rest-result-details");
  if (t.length && rd && !$("rest-result-screen").classList.contains("hidden")) {
    var rp = document.createElement("p"); rp.className = "rest-craft-line"; rp.textContent = "Сумка алхимика — " + t.join("; ") + ".";
    rd.appendChild(rp);
  }
  if (window.AppLog) AppLog.action("craft", "долгий отдых: день " + r.day + (t.length ? ", " + t.join("; ") : ""));
}).catch(function (e) { if (window.AppLog) AppLog.error("craft", "отдых: " + ((e && e.message) || e)); });
}
function confirmRest() {
if (!currentId || !currentRestType) return;
const char = getCurrentChar();
if (!char) return;
let resultTitle = "";
let resultDetails = "";
const oldHp = parseInt(char.combat.hpCurrent, 10);
var _resNames = _restResNames(char, currentRestType);
var _slotsSpent = _restSlotsSpent(char);
var _pactBefore = char.spells && char.spells.pactSlots ? Math.max(0, char.spells.pactSlots - (char.spells.pactUsed || 0)) : 0;
if (currentRestType === "short") {
// AUD-4 (R12): каждая кость бросается своим размером
var _dice = _restHitDiceChosen(char);
var _rolls = _dice.map(function(d) { return Math.floor(Math.random() * d) + 1; });
var _short = rulesShortRest(char, { dice: _dice, rolls: _rolls });
var hpHealed = _short.hpHealed;
var rollLog = _short.rollLog;
var _isWarlock = _short.isWarlock;
if (hpHealed > 0) {
  addHPHistory(oldHp, char.combat.hpCurrent, hpHealed, "Короткий отдых");
  showHPToast(hpHealed);
}
resetResourcesByRest("short");
// CAST-2: короткий отдых (1 час) — раундовые/минутные эффекты кастов истекают,
// часовые и дольше переживают
var _castExpired = (typeof expireCastEffectsByUnits === "function")
  ? expireCastEffectsByUnits(char, ["round", "minute"], "короткий отдых") : [];
resultTitle = dndIcoHtml("check", 16) + " Короткий отдых завершён!";
if (window.AppLog) AppLog.action("hp", "короткий отдых: костей " + hitDiceToSpend + ", +" + hpHealed + " ХП" + (_isWarlock ? ", пакт восстановлен" : "") + (_castExpired.length ? ", истекло эффектов: " + _castExpired.length : ""));
var rollStr = rollLog.length > 0 ? " (" + rollLog.join(", ") + ")" : "";
var warlockStr = _isWarlock && char.spells.pactSlots ? "<p>" + dndIcoHtml("focus", 13) + " Ячейки пакта: " + _pactBefore + " → " + char.spells.pactSlots + "</p>" : "";
var castExpiredStr = _castExpired.length ? "<p>⏳ Истекли эффекты: " + _castExpired.join(", ") + "</p>" : "";
// PLAY2-7 (PT-185): какие ресурсы класса вернул отдых
if (_resNames.length) castExpiredStr = "<p>" + dndIcoHtml("zap", 12) + " Умения: " + _restResLine(_resNames) + "</p>" + castExpiredStr;
resultDetails = "<div class='rest-comparison'><div class='before'>ХП: " + oldHp + "</div><div class='arrow'>→</div><div class='after'>ХП: " + char.combat.hpCurrent + "</div></div><p>" + dndIcoHtml("dice", 12) + " Потрачено костей: " + hitDiceToSpend + rollStr + "</p><p>" + dndIcoHtml("heart", 12) + " Восстановлено ХП: " + hpHealed + "</p><p>" + dndIcoHtml("trend", 12) + " Доступно костей: " + (char.level - char.combat.hpDiceSpent) + "/" + char.level + "</p>" + warlockStr + castExpiredStr + "<div id='rest-result-recovery'>" + _restRecoveryHtml(char) + "</div>";
} else if (currentRestType === "long") {
// PHB стр.186: страховка на случай, если кнопку не погасил showLongRestInfo —
// проверка СТРОГО до clearAllCastEffects, иначе заблокированный отдых уже снял бы эффекты.
var _blockReason = rulesLongRestBlockReason(char);
if (_blockReason) {
  showToast(_blockReason, "warn");
  if (window.AppLog) AppLog.action("hp", "длинный отдых отклонён: 0 хитов");
  return;
}
// CAST-3: откат эффектов кастов СТРОГО до чтения maxHp — «Подмога» мутирует
// hpMax, и реверт обязан пройти раньше, чем hpCurrent = maxHp.
if (typeof clearAllCastEffects === "function") {
  clearAllCastEffects(char);
} else {
  char.activeSpellEffects = [];
  char.concentration = null;
  char.concentrationData = null;
}
// CAST-1/3: эффекты кастов и концентрацию уже снял clearAllCastEffects выше
// (до сброса ХП); оставшиеся РУЧНЫЕ карточки эффектов гасит rulesLongRest.
// PHB стр.291: флажок «поел и попил» показывается только при истощении, в остальных
// случаях его нет в DOM — тогда считаем, что персонаж ел и пил.
var _foodBox = $("rest-food-drink");
var _foodSection = $("rest-food-section");
var _ateAndDrank = (_foodBox && _foodSection && !_foodSection.classList.contains("hidden")) ? _foodBox.checked : true;
char.form = null; // РОСТ-6: долгий отдых завершает облик
var _long = rulesLongRest(char, { foodAndDrink: _ateAndDrank });
const maxHp = _long.hpAfter;
const hitDiceToRestore = _long.hitDiceRestored;
var exhaustionReduced = _long.exhaustionReduced;
var exhaustionHeld = _long.exhaustionHeld;
var chargesRestored = _long.chargesRestored;
resetResourcesByRest("long");
_restCraft(char);
loadConditions();
loadEffects();
addHPHistory(oldHp, maxHp, maxHp - oldHp, "Продолжительный отдых");
if (maxHp - oldHp > 0) showHPToast(maxHp - oldHp);
resultTitle = dndIcoHtml("check", 16) + " Продолжительный отдых завершён!";
if (window.AppLog) AppLog.action("hp", "длинный отдых: ХП " + oldHp + " → " + maxHp + (exhaustionReduced ? ", истощение −1" : "") + (exhaustionHeld ? ", истощение осталось (без\u00a0еды и\u00a0питья)" : "") + (chargesRestored ? ", заряды: " + chargesRestored : ""));
addJournalEntry("rest", "Продолжительный отдых — новая сессия", "Уровень " + (char.level||1) + " · ХП: " + oldHp + " → " + maxHp + " · Ячейки и ресурсы восстановлены");
renderJournal();
var exhaustionNote = exhaustionReduced ? "<p>" + dndIcoHtml("dizzy", 13) + " Истощение снижено на\u00a01 уровень</p>"
  : (exhaustionHeld ? "<p>" + dndIcoHtml("food", 13) + " Истощение осталось прежним: персонаж не\u00a0ел и\u00a0не пил (PHB стр. 291)</p>" : "");
var chargesNote = chargesRestored ? "<p>" + dndIcoHtml("zap", 13) + " Заряды предметов восстановлены: " + chargesRestored + "</p>" : "";
var _portent = crPortentRolls(char);
if (_portent.length) chargesNote += "<p>" + dndIcoHtml("sparkle", 12) + " Знамение: " + _portent.join(", ") + "</p>";
resultDetails = "<div class='rest-comparison'><div class='before'>ХП: " + oldHp + "</div><div class='arrow'>→</div><div class='after'>ХП: " + maxHp + "</div></div>" + (_restHasSlots(char) ? "<p>" + dndIcoHtml("sparkle", 12) + " Ячейки заклинаний: " + (_slotsSpent ? "восстановлено " + _slotsSpent : "были полные") + "</p>" : "") + "<p>" + dndIcoHtml("dice", 12) + " Кости хитов: восстановлено " + hitDiceToRestore + "</p><p>" + dndIcoHtml("trend", 12) + " Доступно костей: " + (char.level - char.combat.hpDiceSpent) + "/" + char.level + "</p>" + (_resNames.length ? "<p>" + dndIcoHtml("zap", 12) + " Умения: " + _restResLine(_resNames) + "</p>" : "") + exhaustionNote + chargesNote;
}
saveToLocal();
// PLAY2-7 (PT-124): loadCharacter открывает «Лист» и скроллит наверх — возвращаем вкладку и место
var _tabEl = document.querySelector(".tab-content.active");
var _sheetY = window._screenScroll ? _screenScroll.character : 0;
loadCharacter(currentId);
if (_tabEl && _tabEl.id !== "tab-sheet") switchTab(_tabEl.id.replace("tab-", ""));
if (window._screenScroll) _screenScroll.character = _sheetY;
showRestResult(resultTitle, resultDetails);
}
// ── Мультикласс: переменная для выбранного класса при level-up ──
var _luMulticlassChoice = null; // {class, subclass, hitDie, isNew}
var _luChoicesCtx = null; // BUILD-LVL-4: контекст guided level-up (для экрана результата после выборов)
var _luSheetUnlocked = false;

function openLevelUpModal() {
if (!currentId) { showToast("Сначала выберите персонажа!", "warn"); return; }
const char = getCurrentChar();
if (!char) return;
migrateToMulticlass(char);
const totalLevel = char.level || 1;
if (totalLevel >= 20) { showToast("Максимальный уровень достигнут!", "warn"); return; }

_luMulticlassChoice = null;
$("lu-screen-result").style.display = "none";
$("lu-screen-choices").style.display = "none";
if ($("lu-mc-switch")) $("lu-mc-switch").style.display = "none";

// PLAY-1 (PT-046): один класс — сразу к предпросмотру, мультикласс по ссылке под кнопкой
if (char.classes && char.classes.length === 1 && char.class) {
  var e0 = char.classes[0];
  var hd0 = e0.hitDie || edData(char).CLASS_HIT_DICE[e0.class] || 8;
  _luMulticlassChoice = { class: e0.class, subclass: e0.subclass, hitDie: hd0, isNew: false, classIndex: 0 };
  _showLevelUpPreview(char, e0.class, hd0, false, e0);
  if ($("lu-mc-switch")) $("lu-mc-switch").style.display = "";
} else if (char.classes && char.classes.length > 0 && char.class) {
  // Мультиклассовый — показываем экран выбора
  _showMulticlassScreen(char);
} else {
  // Нет класса — прямо к стандартному preview
  _showLevelUpPreview(char, char.class, edData(char).CLASS_HIT_DICE[char.class] || 8, false);
}

if (typeof showScreen === "function") showScreen("levelup");
}

function _showMulticlassScreen(char) {
  var mcScreen = $("lu-screen-multiclass");
  $("lu-screen-preview").style.display = "none";
  mcScreen.style.display = "";
  if ($("lu-mc-switch")) $("lu-mc-switch").style.display = "none";

  // Отображаем текущие классы как кнопки
  var container = $("lu-mc-current-classes");
  container.innerHTML = "";
  char.classes.forEach(function(entry, idx) {
    var btn = document.createElement("button");
    btn.className = "lu-mc-class-btn";
    var maxClassLevel = 20 - (char.level - entry.level);
    btn.innerHTML = "<span class='lu-mc-class-name'>" + escapeHtml(entry.class) +
      (entry.subclass ? " (" + escapeHtml(entry.subclass) + ")" : "") +
      "</span><span class='lu-mc-class-level'>ур. " + entry.level +
      " → " + (entry.level + 1) + "</span>";
    if (entry.level >= 20) {
      btn.disabled = true;
      btn.title = "Максимальный уровень класса";
    }
    btn.onclick = function() {
      _luMulticlassChoice = { class: entry.class, subclass: entry.subclass, hitDie: entry.hitDie || edData(char).CLASS_HIT_DICE[entry.class] || 8, isNew: false, classIndex: idx };
      _showLevelUpPreview(char, entry.class, entry.hitDie || edData(char).CLASS_HIT_DICE[entry.class] || 8, false, entry);
    };
    container.appendChild(btn);
  });

  // Сброс блока нового класса
  $("lu-mc-new-class").style.display = "none";
  var sel = $("lu-mc-class-select");
  sel.innerHTML = '<option value="">—</option>';
  var allClasses = rulesClassNames(char);
  var existingClasses = char.classes.map(function(c) { return c.class; });
  allClasses.forEach(function(cls) {
    if (existingClasses.indexOf(cls) === -1 && classInBooks(cls, char)) {
      var opt = document.createElement("option");
      opt.value = cls;
      var chk = (typeof checkMulticlassPrereqs === "function") ? checkMulticlassPrereqs(char, cls) : { ok: true };
      opt.textContent = chk.ok ? cls : cls + " — требования не\u00a0выполнены";
      sel.appendChild(opt);
    }
  });
}

function luPickAnotherClass() {
  var char = getCurrentChar();
  if (!char) return;
  _luMulticlassChoice = null;
  _showMulticlassScreen(char);
}

function openMulticlassNewClass() {
  $("lu-mc-new-class").style.display = "";
  $("lu-mc-class-select").value = "";
  $("lu-mc-prereq-warn").style.display = "none";
  $("lu-mc-subclass-row").style.display = "none";
  $("lu-mc-confirm-new").disabled = true;
  var char = getCurrentChar();
  if (char && typeof _pgAvailableClasses === "function" && !_pgAvailableClasses(char, (char.classes || []).map(function(c) { return { cls: c.class }; })).length) {
    var warnEl = $("lu-mc-prereq-warn");
    warnEl.style.display = "";
    warnEl.innerHTML = dndIcoHtml("alert", 13) + " Сейчас ни\u00a0один класс недоступен: для\u00a0мультикласса нужна характеристика 13 и\u00a0выше — и\u00a0у нового класса, и\u00a0у текущего. Выберите класс в\u00a0списке, чтобы увидеть, чего не\u00a0хватает.";
  }
}

// Обработчик выбора нового класса в мультиклассе
document.addEventListener("DOMContentLoaded", function() {
  var sel = $("lu-mc-class-select");
  if (sel) sel.addEventListener("change", function() {
    var cls = this.value;
    var char = getCurrentChar();
    if (!char || !cls) {
      $("lu-mc-confirm-new").disabled = true;
      $("lu-mc-prereq-warn").style.display = "none";
      $("lu-mc-subclass-row").style.display = "none";
      return;
    }
    // Проверка пререквизитов
    var check = checkMulticlassPrereqs(char, cls);
    var warnEl = $("lu-mc-prereq-warn");
    if (!check.ok) {
      warnEl.style.display = "";
      warnEl.innerHTML = "" + dndIcoHtml("alert", 13) + " Не\u00a0выполнены требования: " + check.missing.join(", ");
      $("lu-mc-confirm-new").disabled = true;
    } else {
      warnEl.style.display = "none";
      $("lu-mc-confirm-new").disabled = false;
    }
    // Подклассы (подкласс выбирается на 1 уровне только у некоторых классов: Жрец, Чародей, Колдун)
    var subRow = $("lu-mc-subclass-row");
    var subSel = $("lu-mc-subclass-select");
    // E24-7: подкласс на 1 уровне — по SUBCLASS_LEVEL редакции (2014: Жрец, Чародей, Колдун; 2024: никто).
    if (edData(char).SUBCLASS_LEVEL[cls] === 1 && edData(char).SUBCLASSES[cls]) {
      subRow.style.display = "";
      subSel.innerHTML = '<option value="">—</option>';
      edData(char).SUBCLASSES[cls].forEach(function(sc) {
        // DOP-3: подклассы вне книг скрыты, у остальных — метка источника.
        if (!subclassInBooks(sc, char)) return;
        var src = subclassSourceShort(sc, char);
        var o = document.createElement("option");
        o.value = sc; o.textContent = src ? sc + " · " + src : sc;
        subSel.appendChild(o);
      });
    } else {
      subRow.style.display = "none";
      subSel.innerHTML = '<option value="">—</option>';
    }
  });
});

function confirmMulticlassNewClass() {
  var cls = $("lu-mc-class-select").value;
  if (!cls) return;
  var char = getCurrentChar();
  if (!char) return;
  var subclass = $("lu-mc-subclass-select") ? $("lu-mc-subclass-select").value : "";
  var hitDie = edData(char).CLASS_HIT_DICE[cls] || 8;
  _luMulticlassChoice = { class: cls, subclass: subclass, hitDie: hitDie, isNew: true };
  _showLevelUpPreview(char, cls, hitDie, true, null);
}

function _showLevelUpPreview(char, className, hitDie, isNewClass, classEntry) {
  $("lu-screen-multiclass").style.display = "none";
  $("lu-screen-preview").style.display = "";

  var totalLevel = char.level || 1;
  var newTotalLevel = totalLevel + 1;
  var classLevel = isNewClass ? 1 : (classEntry ? classEntry.level + 1 : totalLevel + 1);

  var conMod = rulesStatMod(char, "con");
  // AUD-4 (L1): та же прибавка, что в confirmLevelUp — разница авто-базы на копии классов + черты
  var simBefore = { classes: (char.classes && char.classes.length) ? char.classes : [{ class: char.class, level: totalLevel, subclass: char.subclass }], race: char.race, edition: char.edition, combat: char.combat };
  var simAfter = JSON.parse(JSON.stringify(simBefore));
  if (isNewClass) simAfter.classes.push({ class: className, level: 1, hitDie: hitDie });
  else {
    var simEntry = simAfter.classes.find(function(c) { return c.class === className; }) || simAfter.classes[0];
    simEntry.level = (simEntry.level || totalLevel) + 1;
  }
  var hpGain = rulesMaxHPBase(simAfter, conMod) - rulesMaxHPBase(simBefore, conMod) + (typeof featHpPerLevel === "function" ? featHpPerLevel(char) : 0);
  var currentHP = parseInt(char.combat.hpMax, 10) || 0;
  var newHP = currentHP + hpGain;

  var profOld = getProficiencyBonus(totalLevel);
  var profNew = getProficiencyBonus(newTotalLevel);

  $("lu-from-level").textContent = totalLevel;
  $("lu-to-level").textContent = newTotalLevel;
  $("lu-hp-from").textContent = currentHP;
  $("lu-hp-to").textContent = newHP;
  $("lu-hp-gain").textContent = "+" + hpGain;
  // PLAY2-6 (PT-147/158): кости хитов по классам после повышения — «6к10 + 2к6»
  var _hdPool = {};
  var _hdOrder = [];
  simAfter.classes.forEach(function(c) {
    var d = c.hitDie || edData(char).CLASS_HIT_DICE[c.class] || 8;
    if (!_hdPool[d]) { _hdPool[d] = 0; _hdOrder.push(d); }
    _hdPool[d] += c.level || 0;
  });
  $("lu-hit-die").textContent = _hdOrder.map(function(d) { return _hdPool[d] + "к" + d; }).join(" + ");
  $("lu-dice-count").textContent = "+1к" + hitDie;
  $("lu-prof-old").textContent = "+" + profOld;
  if (profNew !== profOld) {
    $("lu-prof-arrow").style.display = "inline";
    $("lu-prof-new").style.display = "inline";
    $("lu-prof-new").textContent = "+" + profNew;
  } else {
    $("lu-prof-arrow").style.display = "none";
    $("lu-prof-new").style.display = "none";
  }

  // Ячейки заклинаний
  var slotsCard = $("lu-slots-card");
  var slotsInfo = $("lu-slots-info");
  if (!isNewClass && !isMulticlass(char)) {
    // Одноклассовый — таблица класса, у мистиков своя (LVL-2: тот же хелпер,
    // что и в записи ячеек ниже, иначе предпросмотр молчит там, где запись верна)
    var _luSub = char.subclass || "";
    var _luRow = (typeof classSpellSlotRow === "function")
      ? classSpellSlotRow(className, _luSub, newTotalLevel, char)
      : ((edData(char).SPELL_SLOTS_BY_LEVEL[className] && edData(char).SPELL_SLOTS_BY_LEVEL[className][newTotalLevel]) || null);
    if (_luRow) {
      var newSlots = _luRow;
      var oldSlots = ((typeof classSpellSlotRow === "function")
        ? classSpellSlotRow(className, _luSub, totalLevel, char)
        : (edData(char).SPELL_SLOTS_BY_LEVEL[className] && edData(char).SPELL_SLOTS_BY_LEVEL[className][totalLevel])) || [];
      var slotParts = [];
      var _luPact = _luIsPact(char, className);
      for (var i = 1; !_luPact && i <= 9; i++) {
        var n = newSlots[i] || 0;
        var o = oldSlots[i] || 0;
        if (n > 0) slotParts.push(_luSlotPart(i + "ур.", n, o));
      }
      if (_luPact) slotParts = slotParts.concat(_luPactPart(char, totalLevel, newTotalLevel, className));
      if (slotParts.length > 0) {
        slotsCard.style.display = "";
        slotsInfo.innerHTML = slotParts.join("  •  ");
      } else { slotsCard.style.display = "none"; }
    } else { slotsCard.style.display = "none"; }
  } else {
    // Мультикласс — пересчитываем
    var tempClasses = char.classes.map(function(c) { return {class:c.class, level:c.level, subclass:c.subclass}; });
    if (isNewClass) {
      tempClasses.push({class: _luMulticlassChoice.class, level: 1, subclass: _luMulticlassChoice.subclass || ""});
    } else if (_luMulticlassChoice) {
      tempClasses = tempClasses.map(function(c, i) {
        if (i === _luMulticlassChoice.classIndex) return {class:c.class, level:c.level+1, subclass:c.subclass};
        return c;
      });
    }
    var tempChar = {classes: tempClasses, class: char.class, level: newTotalLevel};
    var newSlotsMC = getMulticlassSpellSlots(tempChar);
    var oldSlotsMC = getMulticlassSpellSlots(char);
    var slotPartsMC = [];
    for (var j = 1; j <= 9; j++) {
      var nv = newSlotsMC[j] || 0;
      var ov = oldSlotsMC[j] || 0;
      if (nv > 0) slotPartsMC.push(_luSlotPart(j + "ур.", nv, ov));
    }
    var _wc = "";
    var _wl = function(list) { var w = 0; list.forEach(function(c) { if (_luIsPact(char, c.class)) { w = c.level; _wc = c.class; } }); return w; };
    var _wOld = _wl(char.classes || []), _wNew = _wl(tempClasses);
    slotPartsMC = slotPartsMC.concat(_luPactPart(char, _wOld, _wNew, _wc));
    if (slotPartsMC.length > 0) {
      slotsCard.style.display = "";
      slotsInfo.innerHTML = slotPartsMC.join("  •  ");
    } else { slotsCard.style.display = "none"; }
  }

  // Баннер рекомендации билда
  var hintEl = $("lu-build-hint");
  var buildRec = null;
  if (hintEl) {
    // PLAY5-6б (PT-376, 365, 370, 380, 382): план билда — по уровню класса билда, другой класс — без совета
    var build = _luBuildFor(char, className);
    if (build && typeof window.getBuildRecommendationForLevel === "function") {
      buildRec = window.getBuildRecommendationForLevel(char.buildId, classLevel);
      if (buildRec) {
        var buildTitle = build ? build.title : "";
        // BUILD-LVL-2: следующий шаг (newTotalLevel+1) + ссылка на полный план 1–20.
        var nextRec = window.getBuildRecommendationForLevel(char.buildId, classLevel + 1);
        var nextHtml = (nextRec && nextRec.headline)
          ? "<div class='lu-build-hint-next'>↪ Дальше (" + (isMulticlass(char) ? className + " " : "") + (classLevel + 1) + " ур.): " + escapeHtml(nextRec.headline) + "</div>"
          : "";
        hintEl.innerHTML = "<div class='lu-build-hint-label'>" + dndIcoHtml("bulb", 13) + " Рекомендация билда" + (buildTitle ? " «" + escapeHtml(buildTitle) + "»" : "") + "</div>" +
          "<div class='lu-build-hint-headline'>" + escapeHtml(buildRec.headline) + "</div>" +
          "<div class='lu-build-hint-why'>" + escapeHtml(buildRec.why) + "</div>" +
          nextHtml +
          "<button type='button' class='lu-build-hint-plan' onclick=\"openBuildPlan('" + char.buildId + "')\">" + dndIcoHtml("trend", 13) + " весь план 1–20</button>";
        hintEl.style.display = "";
      } else {
        hintEl.style.display = "none";
        hintEl.innerHTML = "";
      }
    } else {
      hintEl.style.display = "none";
      hintEl.innerHTML = "";
    }
  }

  // Фичи
  var featuresContainer = $("lu-features-container");
  featuresContainer.innerHTML = "";
  if (edData(char).CLASS_FEATURES[className] && edData(char).CLASS_FEATURES[className][classLevel]) {
    edData(char).CLASS_FEATURES[className][classLevel].forEach(function(f) {
      var div = document.createElement("div");
      div.className = "lu-feature-item list-row";
      if (buildRec && buildRec.headline && buildRec.headline.toLowerCase().indexOf(f.name.toLowerCase()) !== -1) {
        div.className += " recommended";
      }
      // PLAY5-6б (PT-536): подкласс здесь только описан — сказать, где выбор
      var subPick = /^Выберите подкласс/i.test(f.desc || "") ? "<div class=\"lu-feature-desc\">Выбор — кнопками на следующем шаге, после «Повысить уровень».</div>" : "";
      div.innerHTML = "<div class=\"lu-feature-name\">" + escapeHtml(f.name) + "</div><div class=\"lu-feature-desc\">" + escapeHtml(f.desc) + "</div>" + subPick;
      featuresContainer.appendChild(div);
    });
  }
  // Фичи подкласса
  var subName = isNewClass ? (_luMulticlassChoice ? _luMulticlassChoice.subclass : "") : (classEntry ? classEntry.subclass : char.subclass);
  if (subName && edData(char).SUBCLASS_FEATURES[subName] && edData(char).SUBCLASS_FEATURES[subName][classLevel]) {
    edData(char).SUBCLASS_FEATURES[subName][classLevel].forEach(function(f) {
      var div = document.createElement("div");
      div.className = "lu-feature-item list-row lu-feature-subclass";
      div.innerHTML = "<span class='subclass-badge'>" + escapeHtml(subName) + "</span><div class=\"lu-feature-name\">" + escapeHtml(f.name) + "</div><div class=\"lu-feature-desc\">" + escapeHtml(f.desc) + "</div>";
      featuresContainer.appendChild(div);
    });
  }

  // Если мультикласс-новый — показать какие владения получает
  if (isNewClass && edData(char).MULTICLASS_PROFICIENCIES[className]) {
    var profs = edData(char).MULTICLASS_PROFICIENCIES[className];
    var profParts = [];
    var _lbl = { light:"лёгкие доспехи", medium:"средние доспехи", heavy:"тяжёлые доспехи", shield:"щиты", simple:"простое оружие", martial:"воинское оружие" };
    var _map = function(arr) { return (arr || []).map(function(k) { return _lbl[k] || k; }); };
    if (profs.armor && profs.armor.length) profParts.push("Броня: " + _map(profs.armor).join(", "));
    var _wp = _map(profs.weapon).concat(profs.specific || []);
    if (_wp.length) profParts.push("Оружие: " + _wp.join(", "));
    if (profs.tools) profParts.push("Инструменты: " + (profs.tools.fixed || []).concat((profs.tools.choices || []).map(function(c) { return c.label; })).join(", "));
    if (profs.skills) profParts.push("Навыки: " + profs.skills + " на\u00a0выбор");
    if (profParts.length > 0) {
      var profDiv = document.createElement("div");
      profDiv.className = "lu-feature-item list-row lu-feature-profs";
      profDiv.innerHTML = "<div class=\"lu-feature-name\">" + dndIcoHtml("shield", 14) + " Новые владения (мультикласс)</div><div class=\"lu-feature-desc\">" + escapeHtml(profParts.join(" · ")) + "</div>";
      featuresContainer.appendChild(profDiv);
    }
  }
}
function closeLevelUpModal() {
if (_luSheetUnlocked) {
  _luSheetUnlocked = false;
  var luCh = getCurrentChar();
  showToast("🔓 Уровень " + (luCh && luCh.level || "") + " — выберите новые заклинания и\u00a0умения, затем нажмите «Персонаж готов»", "info");
}
// STYLE-8M-3: «Повышение уровня» — экран; зовётся и после отката с листа,
// поэтому уходим назад только когда экран действительно открыт.
if (typeof currentScreenName === "function" && currentScreenName() === "levelup") screenBack();
// LVL-2: повышение и откат заканчиваются на листе — если их начали с экрана
// «Развитие», возвращаем туда же.
if (typeof pgAfterLevelModal === "function") pgAfterLevelModal();
}
function confirmLevelUp() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
migrateToMulticlass(char);
const oldLevel = char.level || 1;
if (oldLevel >= 20) { showToast("Максимальный уровень!", "info"); closeLevelUpModal(); return; }
// UI-9: снимок состояния перед мутацией — для одношагового отката
try {
  var _snap = JSON.parse(JSON.stringify(char));
  delete _snap._prevLevelSnapshot; // не вкладываем снимок в снимок
  _snap._snapshotAt = Date.now();
  char._prevLevelSnapshot = _snap;
} catch(e) { console.error("[UI-9] snapshot failed:", e); }
const oldMaxHP = parseInt(char.combat.hpMax, 10) || 0;
const oldProf = getProficiencyBonus(oldLevel);
const conMod = rulesStatMod(char, "con");
var oldHpBase = rulesMaxHPBase(char, conMod);
var oldSlots = Object.assign({}, (char.spells && char.spells.slots) || {});
var oldRes = _luResMap(char);

// Определяем какой класс повышаем
var choice = _luMulticlassChoice;
var className, hitDie, classLevel, isNewClass, subclassName;

if (choice && choice.isNew) {
  // Добавляем новый класс
  className = choice.class;
  hitDie = choice.hitDie;
  subclassName = choice.subclass || "";
  isNewClass = true;
  char.classes.push({ class: className, level: 1, subclass: subclassName, hitDie: hitDie });
  classLevel = 1;
  // AUD-7 (R5): владения нового класса — по таблице мультикласса, из источников
  if (typeof recalcArmorWeaponFromSources === "function") recalcArmorWeaponFromSources(char);
  if (typeof recalcToolsFromSources === "function") recalcToolsFromSources(char);
  if (typeof renderClassSkills === "function") setTimeout(renderClassSkills, 0);
} else if (choice && !choice.isNew && typeof choice.classIndex === "number") {
  // Повышаем существующий класс
  var entry = char.classes[choice.classIndex];
  className = entry.class;
  hitDie = entry.hitDie || edData(char).CLASS_HIT_DICE[className] || 8;
  subclassName = entry.subclass || "";
  entry.level += 1;
  classLevel = entry.level;
  isNewClass = false;
} else {
  // Одноклассовый (без мультикласса)
  className = char.class;
  hitDie = edData(char).CLASS_HIT_DICE[className] || 8;
  subclassName = char.subclass || "";
  isNewClass = false;
  if (char.classes.length > 0) {
    char.classes[0].level = (char.classes[0].level || oldLevel) + 1;
    classLevel = char.classes[0].level;
  } else {
    classLevel = oldLevel + 1;
  }
}

// Синхронизируем поля
syncClassFields(char);
var newTotalLevel = char.level;
// PLAY5-2б: +4 к характеристикам умения 20 ур. — до ХП, рост ТЕЛ даёт прибавку за все уровни
var featStatGains = rulesApplyFeatureStats(char, className, classLevel);

// HP gain
// AUD-4 (L1): прибавка = разница авто-базы (кость, дварф, драконья устойчивость) + черты за уровень
var baseGain = rulesMaxHPBase(char, rulesStatMod(char, "con")) - oldHpBase;
if (parseInt(char.combat.hpMaxManual, 10) > 0) char.combat.hpMaxManual = parseInt(char.combat.hpMaxManual, 10) + baseGain;
var hpGain = baseGain + (typeof featHpPerLevel === "function" ? featHpPerLevel(char) : 0);
var newMaxHP = oldMaxHP + hpGain;
var newProf = getProficiencyBonus(newTotalLevel);

char.combat.hpMax = newMaxHP;
char.combat.hpCurrent = Math.min(char.combat.hpCurrent + hpGain, newMaxHP);
char.combat.hpDice = rulesHitDiceLabel(char);
rulesHitDiceSpentBy(char);
char.deathSaves = { successes: [false, false, false], failures: [false, false, false] };

// Ячейки заклинаний (AUD-5: потраченные не восстанавливаются повышением)
rulesApplySpellSlots(char);

var luWasLocked = !!char.sheetLocked && typeof isSheetLocked === "function" && isSheetLocked(char);
char.sheetLocked = false;
if (luWasLocked) _luSheetUnlocked = true;
saveToLocal();
loadCharacter(currentId);
updateClassFeatures();
renderClassResources();
renderSpellSlots();
var classLabel = isMulticlass(char) ? getClassLabel(char) : className;
if (window.AppLog) AppLog.action("character", "уровень → " + newTotalLevel + " (" + classLabel + ")", { hp: oldMaxHP + "→" + newMaxHP, prof: newProf });
addJournalEntry("levelup", "Достигнут " + newTotalLevel + " уровень! (" + classLabel + ")", "ХП: " + oldMaxHP + " → " + newMaxHP + " · Бонус мастерства: +" + newProf);
var _fsNames = {str:"Сила",dex:"Ловкость",con:"Телосложение",int:"Интеллект",wis:"Мудрость",cha:"Харизма"};
var _fsText = featStatGains.map(function(g) { return _fsNames[g.key] + " " + g.before + " → " + g.after; }).join(" · ");
if (_fsText) addJournalEntry("stat", "📈 " + featStatGains[0].feature + ": " + _fsText);
renderJournal();

var resultLines = ["" + dndIcoHtml("heart", 13) + " ХП: " + oldMaxHP + " → " + newMaxHP + " (+" + hpGain + ")", "" + dndIcoHtml("dice", 13) + " Костей хитов: " + newTotalLevel];
if (isMulticlass(char)) resultLines.push("" + dndIcoHtml("sheet", 13) + " " + getClassLabel(char));
if (newProf !== oldProf) resultLines.push("" + dndIcoHtml("zap", 13) + " Бонус мастерства: +" + oldProf + " → +" + newProf);
if (edData(char).CLASS_FEATURES[className] && edData(char).CLASS_FEATURES[className][classLevel]) {
  var names = edData(char).CLASS_FEATURES[className][classLevel].map(function(f) { return f.name; });
  resultLines.push("" + dndIcoHtml("sparkle", 13) + " Новые умения: " + names.join(", "));
}
if (_fsText) resultLines.push("" + dndIcoHtml("zap", 13) + " " + escapeHtml(featStatGains[0].feature + ": " + _fsText));
if (subclassName && edData(char).SUBCLASS_FEATURES[subclassName] && edData(char).SUBCLASS_FEATURES[subclassName][classLevel]) {
  var subNames = edData(char).SUBCLASS_FEATURES[subclassName][classLevel].map(function(f) { return f.name; });
  resultLines.push("" + dndIcoHtml("focus", 13) + " " + escapeHtml(subclassName) + ": " + escapeHtml(subNames.join(", ")));
}
if (isNewClass) resultLines.push("" + dndIcoHtml("plus", 13) + " Новый класс: " + className);

// BUILD-LVL-4: сохраняем контекст и решаем — показать экран выборов или сразу результат.
_luChoicesCtx = {
  newTotalLevel: newTotalLevel, className: className, classLevel: classLevel,
  subclassName: subclassName, isNewClass: isNewClass, resultLines: resultLines,
  hpFrom: oldMaxHP, hpGain: hpGain,
  oldSlots: oldSlots, oldRes: oldRes, luWasLocked: luWasLocked,
  resultTitle: classLabel + " · Уровень " + newTotalLevel + "!"
};
_luMulticlassChoice = null;

$("lu-screen-multiclass").style.display = "none";
$("lu-screen-preview").style.display = "none";
var _luHasChoices = luBuildChoicesScreen();
if (_luHasChoices) {
  $("lu-screen-choices").style.display = "";
  $("lu-screen-result").style.display = "none";
} else {
  _luShowResult();
}
}

// BUILD-LVL-4: финальный экран результата повышения (из _luChoicesCtx).
function _luShowResult() {
  var ctx = _luChoicesCtx || { resultLines: [], resultTitle: "Уровень повышен!" };
  var lines = (ctx.resultLines || []).slice();
  // BUILD-LVL-4: подкласс мог быть выбран во время guided-шага → добавить его фичи в итог.
  var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
  var ctxSub = char ? _luSub(char, ctx.className) : "";
  if (char && ctxSub && !ctx.subclassName && ctx.classLevel &&
      edData(char).SUBCLASS_FEATURES[ctxSub] &&
      edData(char).SUBCLASS_FEATURES[ctxSub][ctx.classLevel]) {
    var sn = edData(char).SUBCLASS_FEATURES[ctxSub][ctx.classLevel].map(function(f){ return f.name; });
    lines.push("" + dndIcoHtml("focus", 13) + " " + escapeHtml(ctxSub) + ": " + escapeHtml(sn.join(", ")));
  }
  // PLAY-1 (PT-043/052): черта или ТЕЛ из выборов уровня меняют максимум — итог по факту
  var hpNow = char ? parseInt(char.combat.hpMax, 10) || 0 : 0;
  if (char && ctx.hpFrom != null && lines.length && hpNow !== ctx.hpFrom + ctx.hpGain) {
    var hpExtra = hpNow - ctx.hpFrom - ctx.hpGain;
    lines[0] = "" + dndIcoHtml("heart", 13) + " ХП: " + ctx.hpFrom + " → " + hpNow + " (+" + ctx.hpGain + " за\u00a0уровень, " +
      (hpExtra > 0 ? "+" : "") + hpExtra + " от\u00a0черты и\u00a0характеристик)";
  }
  if (char && ctx.hpFrom != null && hpNow !== ctx.hpFrom + ctx.hpGain) {
    var jr = (typeof getJournal === "function") ? getJournal(char) : [];
    for (var ji = 0; ji < jr.length && ji < 5; ji++) {
      if (jr[ji].type === "levelup" && jr[ji].level === ctx.newTotalLevel && /^Достигнут /.test(jr[ji].text)) {
        jr[ji].details = String(jr[ji].details || "").replace(/ХП: \d+ → \d+/, "ХП: " + ctx.hpFrom + " → " + hpNow);
        saveToLocal();
        if (typeof renderJournal === "function") renderJournal();
        break;
      }
    }
    if (window.AppLog) AppLog.action("character", "уровень → " + ctx.newTotalLevel + ": максимум ХП после выборов", { hp: ctx.hpFrom + "→" + hpNow });
  }
  if (char && ctx.className) {
    var sl = (char.spells && char.spells.slots) || {}, slParts = [];
    for (var si = 1; ctx.oldSlots && si <= 9; si++) {
      var slNew = parseInt(sl[si], 10) || 0, slOld = parseInt(ctx.oldSlots[si], 10) || 0;
      if (slNew > slOld) slParts.push(si + " ур.: " + slOld + " → " + slNew);
    }
    if (slParts.length) lines.push("" + dndIcoHtml("spells", 13) + " Ячейки заклинаний: " + slParts.join(" · "));
    var rsThird = (ctxSub && ctx.classLevel >= 3 && typeof THIRD_CASTER_SUBCLASSES !== "undefined" && THIRD_CASTER_SUBCLASSES.indexOf(ctxSub) !== -1) ? ctxSub : null;
    var rsGain = _luSpellGainParts(char, rsThird || ctx.className, ctx.classLevel);
    if (rsGain.length) lines.push("" + dndIcoHtml("spells", 13) + " Заклинания: " + escapeHtml(rsGain.join(" · ")));
    var nowRes = _luResMap(char);
    Object.keys(nowRes).forEach(function(k) {
      var o = ctx.oldRes && ctx.oldRes[k], n = nowRes[k], p = [];
      if (!o || !o.max) return;
      if (n.max > o.max) p.push(o.max + " → " + (n.max === 99 ? "без ограничений" : n.max));
      if (n.die && o.die && n.die !== o.die) p.push("кость " + o.die + " → " + n.die);
      if (p.length) lines.push("" + dndIcoHtml("zap", 13) + " " + escapeHtml(n.name) + ": " + escapeHtml(p.join(", ")));
    });
    var wmLeft = (typeof weaponMasteryPending === "function") ? weaponMasteryPending(char) : 0;
    if (wmLeft > 0) lines.push("" + dndIcoHtml("target", 13) + " Мастерство оружия: осталось выбрать " + wmLeft + " — вкладка «Бой»");
  }
  if (ctx.luWasLocked) lines.push("" + dndIcoHtml("lock", 13) + " Лист открыт — выберите новые заклинания и умения, затем нажмите «Персонаж готов»");
  $("lu-screen-choices").style.display = "none";
  $("lu-screen-multiclass").style.display = "none";
  $("lu-screen-preview").style.display = "none";
  $("lu-screen-result").style.display = "";
  if ($("lu-result-title")) $("lu-result-title").textContent = ctx.resultTitle;
  if ($("lu-result-body")) {
    $("lu-result-body").innerHTML = lines.map(function(l) {
      return "<div class=\"lu-result-line\">" + l + "</div>";
    }).join("");
  }
}

// BUILD-LVL-4: завершить экран выборов → показать результат.
function luFinishChoices(force) {
  if (force !== true && _luChoicesOpen.length) {
    showConfirmModal("Не всё выбрано", "Осталось выбрать: " + _luChoicesOpen.join("; ") + ". Выбор можно сделать и позже — он останется в списке «Осталось выбрать» на листе.",
      function() { luFinishChoices(true); }, "Всё равно продолжить", { danger: false });
    return;
  }
  var char = getCurrentChar();
  if (char) { saveToLocal(); loadCharacter(currentId); if (typeof updateClassFeatures === "function") updateClassFeatures(); }
  _luShowResult();
}

// BUILD-LVL-4: перерисовать экран выборов (вызывается из под-пикеров после применения).
function luRefreshChoices() {
  var screen = $("lu-screen-choices");
  if (!screen || screen.style.display === "none") return;
  luBuildChoicesScreen();
}

// BUILD-LVL-4: инлайн-установка подкласса с экрана выборов.
function luSetSubclass(name) {
  var char = getCurrentChar();
  if (!char || !_luChoicesCtx) return;
  if (Array.isArray(char.classes) && char.classes.length) {
    var idx = 0;
    for (var i = 0; i < char.classes.length; i++) { if (char.classes[i].class === _luChoicesCtx.className) { idx = i; break; } }
    char.classes[idx].subclass = name;
    syncClassFields(char);
  } else {
    char.subclass = name;
  }
  rulesApplySpellSlots(char);
  saveToLocal();
  loadCharacter(currentId);
  if (typeof updateClassFeatures === "function") updateClassFeatures();
  if (typeof showToast === "function") showToast("Подкласс: " + name, "success");
  luBuildChoicesScreen();
}

// BUILD-LVL-4: применить черту по id (эффекты + запись), без модалки. Возвращает имя или null.
function luApplyFeatById(char, featId, level, statPick) {
  // E24-3: справочник по редакции персонажа (getFeatDef, app-asi.js); фолбэк — глобальный 2014
  var feat = (typeof getFeatDef === "function") ? getFeatDef(char, featId)
    : (typeof FEATS_DATA !== "undefined" ? FEATS_DATA.find(function(f){ return f.id === featId; }) : null);
  if (!feat) return null;
  if (!char.feats) char.feats = [];
  if (!feat.repeatable && char.feats.some(function(f){ return f.id === featId; })) return null; // уже взята (повторяемые 2024 — можно снова)
  if (rulesFeatPrereqMissing(char, feat)) return null; // AUD-7 (L25): требование не выполнено
  var saveStat = null;
  (feat.effects || []).forEach(function(eff){
    var cap = eff.max || 20; // E24-3: потолок характеристики (эпические дары — 30)
    if (eff.type === "stat") {
      char.stats[eff.key] = Math.max(char.stats[eff.key] || 10, Math.min(cap, (char.stats[eff.key] || 10) + eff.value));
    } else if (eff.type === "stat_choice" || eff.type === "stat_choice_save") {
      // AUD-7 (L8): выбранная характеристика; без выбора — первая допустимая
      var opts = rulesFeatStatOptions(char, eff);
      var picked = opts.indexOf(statPick) !== -1 ? statPick : opts[0];
      if (picked) {
        char.stats[picked] = Math.max(char.stats[picked] || 10, Math.min(cap, (char.stats[picked] || 10) + eff.value));
        if (eff.type === "stat_choice_save") { if (!char.saves) char.saves = {}; char.saves[picked] = true; saveStat = picked; }
      }
    } else if (eff.type === "armor") {
      if (!char.proficiencies.armor) char.proficiencies.armor = [];
      if (char.proficiencies.armor.indexOf(eff.value) === -1) char.proficiencies.armor.push(eff.value);
    } else if (eff.type === "hp_per_level" || eff.type === "hp_flat") {
      var bonus = eff.type === "hp_flat" ? eff.value : eff.value * (char.level || 1);
      char.combat.hpMax = (char.combat.hpMax || 10) + bonus;
      char.combat.hpCurrent = Math.min(char.combat.hpCurrent + bonus, char.combat.hpMax);
    } else if (eff.type === "initiative_bonus") {
      if (!char.bonuses) char.bonuses = {};
      char.bonuses.initiative = (char.bonuses.initiative || 0) + eff.value;
    } else if (eff.type === "initiative_prof") {
      if (!char.bonuses) char.bonuses = {};
      char.bonuses.initiativeProf = true;
    } else if (eff.type === "weapon") {
      if (!char.proficiencies.weapon) char.proficiencies.weapon = [];
      if (char.proficiencies.weapon.indexOf(eff.value) === -1) char.proficiencies.weapon.push(eff.value);
    }
  });
  char.feats.push(saveStat ? { id: feat.id, name: feat.name, level: level, saveStat: saveStat } : { id: feat.id, name: feat.name, level: level });
  // FSP-2: фиксированные заклинания черты — сразу в гримуар
  if (feat.spellPick && typeof featAddFixedSpells === "function") featAddFixedSpells(char, char.feats[char.feats.length - 1], feat);
  return feat.name;
}

// BUILD-LVL-4: применить ASI из плана билда (asi:{str:2} или {str:1,con:1}). Возвращает описание или null.
function luApplyAsi(char, asi) {
  if (!asi || typeof asi !== "object") return null;
  var names = {str:"СИЛ",dex:"ЛОВ",con:"ТЕЛ",int:"ИНТ",wis:"МУД",cha:"ХАР"};
  var parts = [];
  Object.keys(asi).forEach(function(k){
    if (!names[k]) return;
    var inc = asi[k] || 0;
    var before = char.stats[k] || 10;
    char.stats[k] = Math.min(20, before + inc);
    if (char.stats[k] !== before) parts.push(names[k] + " +" + (char.stats[k] - before));
  });
  return parts.length ? parts.join(", ") : null;
}

// SDR-2: объединённый список выборов класса и подкласса для уровень-апа.
// Манёвры Боевого мастера и подобные живут в SUBCLASS_CHOICES[char.subclass];
// хранилище выбора в обоих случаях по имени класса (cn) — как в ccGetStored/ccSetStored.
// E24-8: уровень с выбором «характеристики или черта». В 2014 это всегда фича
// «Увеличение характеристик», в 2024 к ней добавляется «Эпический дар» на 19 ур.
// (у него свой набор черт в пикере — категория epic, _featPickerList).
// Возвращает "asi" | "epic" | null; путь применения у обоих один (applyASI).
function _luFeatChoiceAt(char, cn, clvl) {
  var row = edData(char).CLASS_FEATURES[cn] && edData(char).CLASS_FEATURES[cn][clvl];
  if (!Array.isArray(row)) return null;
  if (row.some(function(f){ return f && f.name === "Увеличение характеристик"; })) return "asi";
  if (row.some(function(f){ return f && f.name === "Эпический дар"; })) return "epic";
  return null;
}

// PLAY-1 (PT-054): выбор появляется на уровне открытия и там, где растёт число опций (манёвры 7/10/15)
function _luChoiceOpensAt(cc, clvl) {
  if (cc.minLevel === clvl) return true;
  return (cc.type === "multi" || cc.type === "spells") && cc.minLevel < clvl && typeof ccCount === "function" && ccCount(cc, clvl) > ccCount(cc, clvl - 1);
}

// PLAY3-6а: подкласс того класса, который повышается (мультикласс), а не первого.
function _luSub(char, cn) {
  return (typeof charClassSubclass === "function" && cn && char && Array.isArray(char.classes) && char.classes.length > 1) ? charClassSubclass(char, cn) : ((char && char.subclass) || "");
}

function _ccDefsFor(cn, char) {
  var defs = [];
  if (edData(char).CLASS_CHOICES[cn]) defs = defs.concat(edData(char).CLASS_CHOICES[cn]);
  if (char && _luSub(char, cn) && edData(char).SUBCLASS_CHOICES[_luSub(char, cn)]) {
    defs = defs.concat(edData(char).SUBCLASS_CHOICES[_luSub(char, cn)]);
  }
  return defs;
}

// LVL-1: потрачено ли АСИ — ключ теперь класс + уровень КЛАССА (char.asiUsed),
// а не суммарный уровень персонажа: у каждого класса своё расписание АСИ.
function _luAsiDone(char, cn, clvl) {
  return !!(char && char.asiUsed && Array.isArray(char.asiUsed[cn]) && char.asiUsed[cn].indexOf(clvl) >= 0);
}

// PLAY5-6б (PT-365, 376): план билда расписан по уровню своего класса — при повышении
// другого класса мультикласса советы билда не показываются.
function _luBuildFor(char, cn) {
  var b = (char && char.buildId && window.getBuildById) ? window.getBuildById(char.buildId) : null;
  return (b && (!b.className || b.className === cn)) ? b : null;
}

// BUILD-LVL-4: применить ВСЕ рекомендации билда для текущего уровня разом.
function luApplyAllRecommendations() {
  var char = getCurrentChar();
  var ctx = _luChoicesCtx;
  if (!char || !ctx) return;
  var b = _luBuildFor(char, ctx.className);
  if (!b) { if (typeof showToast === "function") showToast("Нет билда — нечего применять", "warn"); return; }
  var cn = ctx.className, clvl = ctx.classLevel, newLevel = ctx.newTotalLevel;
  var rec = (b.levelUp && b.levelUp[clvl]) ? b.levelUp[clvl] : null;
  var applied = [];

  // 1) Подкласс
  var subMinLevel = null;
  if (edData(char).SUBCLASSES[cn]) {
    edData(char).SUBCLASSES[cn].forEach(function(s){
      if (edData(char).SUBCLASS_FEATURES[s]) {
        var mn = Math.min.apply(null, Object.keys(edData(char).SUBCLASS_FEATURES[s]).map(Number));
        if (subMinLevel === null || mn < subMinLevel) subMinLevel = mn;
      }
    });
  }
  if (subMinLevel === clvl && !_luSub(char, cn) && b.subclass) {
    if (!(Array.isArray(char.classes) && char.classes.length > 1)) char.subclass = b.subclass;
    if (Array.isArray(char.classes) && char.classes.length) {
      var idx = 0;
      for (var i = 0; i < char.classes.length; i++) { if (char.classes[i].class === cn) { idx = i; break; } }
      char.classes[idx].subclass = b.subclass;
    }
    applied.push("подкласс: " + b.subclass);
  }

  // 2) ASI / черта
  var isAsiLevel = !!_luFeatChoiceAt(char, cn, clvl);
  if (isAsiLevel) {
    // LVL-1: АСИ отмечается по классу и его уровню, а не по суммарному уровню
    var asiDone = _luAsiDone(char, cn, clvl);
    if (!asiDone && rec) {
      var did = null;
      // приоритет: явный feat → явный asi → парсинг headline (feat → asi)
      var featId = rec.feat || (typeof parseFeatFromHeadline === "function" ? parseFeatFromHeadline(rec.headline) : null);
      var asiObj = rec.asi || (typeof parseAsiFromHeadline === "function" ? parseAsiFromHeadline(rec.headline) : null);
      if (featId) { var fn = luApplyFeatById(char, featId, newLevel); if (fn) did = "черта «" + fn + "»"; }
      else if (asiObj) { var ad = luApplyAsi(char, asiObj); if (ad) did = "характеристики (" + ad + ")"; }
      if (did) {
        if (typeof asiMarkUsed === "function") asiMarkUsed(char, clvl, cn);
        applied.push(did);
      }
    }
  }

  // 3) Классовые/подклассовые выборы, рекомендованные билдом и открытые на этом уровне (single + multi)
  // SDR-2: помимо CLASS_CHOICES учитываем SUBCLASS_CHOICES[char.subclass] (манёвры Боевого мастера и т.п.).
  if (b.recommendedChoices) {
    _ccDefsFor(cn, char).forEach(function(cc){
      if (!_luChoiceOpensAt(cc, clvl)) return;
      var recIds = getBuildRecChoiceIds(char, cc.id);
      if (!recIds.length) return;
      var stored = char.classChoices && char.classChoices[cn] && char.classChoices[cn][cc.id];
      if (cc.type === "single") {
        if (stored) return;
        var recId = recIds[0];
        if (typeof ccSetStored === "function") ccSetStored(char, cn, cc.id, recId);
        else { char.classChoices = char.classChoices || {}; char.classChoices[cn] = char.classChoices[cn] || {}; char.classChoices[cn][cc.id] = recId; }
        var nm = (cc.optionsDict && cc.optionsDict[recId]) ? cc.optionsDict[recId].name : recId;
        applied.push(cc.name + ": " + nm);
      } else if (cc.type === "multi") {
        var count = (typeof ccCount === "function") ? ccCount(cc, clvl) : recIds.length;
        var arr = Array.isArray(stored) ? stored.slice() : [];
        if (arr.length >= count) return;
        // фильтр доступности (уровень/пакт/req); для skills-пула годятся любые навыки
        var avail = (cc.pool !== "skills" && typeof ccAvailableOptions === "function") ? ccAvailableOptions(cc, char, cn) : null;
        var addedNames = [];
        recIds.forEach(function(rid){
          if (arr.length >= count || arr.indexOf(rid) !== -1) return;
          if (avail && avail.indexOf(rid) === -1) return;
          arr.push(rid);
          addedNames.push((cc.optionsDict && cc.optionsDict[rid]) ? cc.optionsDict[rid].name : rid);
        });
        if (!addedNames.length) return;
        if (typeof ccSetStored === "function") ccSetStored(char, cn, cc.id, arr);
        else { char.classChoices = char.classChoices || {}; char.classChoices[cn] = char.classChoices[cn] || {}; char.classChoices[cn][cc.id] = arr; }
        applied.push(cc.name + ": " + addedNames.join(", "));
      }
    });
  }

  // 4) Заклинания из плана (явный spellsAdd или парсинг headline — через getBuildRecSpellObjs)
  if (typeof getBuildRecSpellObjs === "function") {
    var recSpellObjs = getBuildRecSpellObjs(b, clvl);
    if (recSpellObjs.length) {
      if (!char.spells) char.spells = {};
      if (!Array.isArray(char.spells.mySpells)) char.spells.mySpells = [];
      var addedSpells = [];
      recSpellObjs.forEach(function(sp){
        if (!char.spells.mySpells.some(function(x){ return x.id === sp.id || x.name === sp.name; })) {
          char.spells.mySpells.push(sp);
          addedSpells.push(sp.name);
        }
      });
      if (addedSpells.length) applied.push("заклинания: " + addedSpells.join(", "));
    }
  }

  if (!applied.length) {
    if (typeof showToast === "function") showToast("Рекомендации уже применены или\u00a0нечего применять", "info");
    return;
  }
  saveToLocal();
  loadCharacter(currentId);
  if (typeof calcStats === "function") calcStats();
  if (typeof recalculateHP === "function") recalculateHP();
  if (typeof calculateAC === "function") calculateAC();
  if (typeof updateClassFeatures === "function") updateClassFeatures();
  if (typeof renderSpellSlots === "function") renderSpellSlots();
  addJournalEntry("levelup", "Авто-применены рекомендации билда (ур. " + newLevel + ")", applied.join(" · "));
  if (typeof renderJournal === "function") renderJournal();
  if (typeof showToast === "function") showToast("✅ Применено: " + applied.join(", "), "success");
  luBuildChoicesScreen();
}

// BUILD-LVL-4: построить экран выборов нового уровня. Возвращает true, если есть что выбирать.
// PLAY2-6 (PT-163/151/159/170): что даёт новый уровень класса по таблице — заговоры,
// известные заклинания (2014), лимит подготовки, заклинания в книгу волшебника.
function _luSpellGainParts(char, cn, clvl) {
  var parts = [];
  if (!char || !cn || !clvl) return parts;
  var is24 = char.edition === "2024";
  var prep = (edData(char).SPELL_PREP_CLASSES || {})[cn];
  function pluralRu(n, one, few, many) {
    var m10 = n % 10, m100 = n % 100;
    return (m10 === 1 && m100 !== 11) ? one : (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) ? few : many;
  }
  function delta(arr) { return arr ? (arr[clvl - 1] || 0) - (clvl > 1 ? (arr[clvl - 2] || 0) : 0) : 0; }
  var own = (edData(char).CLASS_KNOWN || {})[cn] || {};  // ХБП-10б: класс пакета
  var sTab = is24 ? null : ((typeof SPELLS_KNOWN_2014 !== "undefined" && SPELLS_KNOWN_2014[cn]) || own.spells);
  var cTab = is24 ? (prep && prep.cantrips) : ((typeof CANTRIPS_KNOWN_2014 !== "undefined" && CANTRIPS_KNOWN_2014[cn]) || own.cantrips);
  var dc = delta(cTab);
  if (dc > 0) parts.push("+" + dc + " " + pluralRu(dc, "заговор", "заговора", "заговоров") + " (всего " + cTab[clvl - 1] + ")");
  if (sTab) {
    var dk = delta(sTab);
    if (dk > 0) parts.push("+" + dk + " " + pluralRu(dk, "известное заклинание", "известных заклинания", "известных заклинаний") + " (всего " + sTab[clvl - 1] + ")");
  }
  if (prep && typeof _prepLimit === "function") {
    var half14 = !is24 && edData(char).CASTER_TYPE[cn] === "half";
    var lNew = (half14 && clvl < 2) ? 0 : _prepLimit(char, { cls: cn, level: clvl, prep: prep });
    var lOld = (clvl < 2 || (half14 && clvl - 1 < 2)) ? 0 : _prepLimit(char, { cls: cn, level: clvl - 1, prep: prep });
    if (lNew > lOld) parts.push("подготовка: до " + lNew + " " + pluralRu(lNew, "заклинания", "заклинаний", "заклинаний") + " (+" + (lNew - lOld) + ")");
  }
  if (cn === "Волшебник" && clvl > 1) parts.push("+2 заклинания в книгу");
  return parts;
}

var _luChoicesOpen = [];
function _luResMap(char) {
  var out = {};
  var defs = (typeof getCharResourceDefs === "function") ? getCharResourceDefs(char) : null;
  ((defs && defs.resources) || []).forEach(function(r) {
    out[(r._cls || "") + "|" + (r.id || r.name)] = { name: r.name, max: getResourceMax(r, char), die: (typeof currentDieSize === "function") ? currentDieSize(r, r._clsLevel) : "" };
  });
  var maDie = rulesMartialArtsDie(char, true);
  if (maDie) out["Монах|martial_arts"] = { name: "Боевые искусства", max: 1, die: maDie.replace(/^1/, "") };
  return out;
}

function luBuildChoicesScreen() {
  var char = getCurrentChar();
  var ctx = _luChoicesCtx;
  var body = $("lu-choices-body");
  _luChoicesOpen = [];
  if (!char || !ctx || !body) return false;
  var open = _luChoicesOpen;
  var b = _luBuildFor(char, ctx.className);
  var cn = ctx.className, clvl = ctx.classLevel, newLevel = ctx.newTotalLevel;
  var blocks = [];
  function recBadge(text) { return '<span class="rec-badge">' + dndIcoHtml("bulb", 12) + ' ' + escapeHtml(text) + '</span>'; }

  // 1) ВЫБОР ПОДКЛАССА — если открывается на этом уровне класса.
  var subMinLevel = null;
  if (edData(char).SUBCLASSES[cn]) {
    edData(char).SUBCLASSES[cn].forEach(function(s){
      if (edData(char).SUBCLASS_FEATURES[s]) {
        var mn = Math.min.apply(null, Object.keys(edData(char).SUBCLASS_FEATURES[s]).map(Number));
        if (subMinLevel === null || mn < subMinLevel) subMinLevel = mn;
      }
    });
  }
  if (subMinLevel === clvl && !_luSub(char, cn)) {
    var recSub = b ? b.subclass : null;
    open.push("Подкласс");
    var optsHtml = edData(char).SUBCLASSES[cn].filter(function(s){ return subclassInBooks(s, char); }).map(function(s){
      var isRec = (s === recSub);
      // SUB-0: приписка источника подкласса на кнопке выбора level-up.
      var src = (typeof subclassSourceShort === "function") ? subclassSourceShort(s, char) : "";
      var srcHtml = src ? ' <span class="lu-src-tag">' + escapeHtml(src) + '</span>' : '';
      return '<button class="lu-choice-opt' + (isRec ? ' is-rec' : '') + '" onclick="luSetSubclass(\'' + _pgArg(s) + '\')">' +
        escapeHtml(s) + srcHtml + (isRec ? ' ' + recBadge('совет') : '') + '</button>';
    }).join("");
    blocks.push('<div class="lu-choice-block"><div class="lu-choice-title">' + dndIcoHtml("focus", 14) + ' Выбор подкласса</div>' +
      (recSub ? '<div class="lu-choice-sub">Билд советует: <b style="color:var(--magic)">' + escapeHtml(recSub) + '</b></div>' : '') +
      '<div class="lu-choice-opts">' + optsHtml + '</div></div>');
  } else if (_luSub(char, cn) && subMinLevel === clvl) {
    blocks.push('<div class="lu-choice-block done"><div class="lu-choice-title">' + dndIcoHtml("focus", 14) + ' Подкласс: ' + escapeHtml(_luSub(char, cn)) + ' ✓</div></div>');
  }

  // 2) ASI / ЧЕРТА — «Увеличение характеристик», в 2024 на 19 ур. «Эпический дар».
  var featKind = _luFeatChoiceAt(char, cn, clvl);
  if (featKind) {
    var asiDone = _luAsiDone(char, cn, clvl);
    var recAsi = (b && b.levelUp && b.levelUp[clvl]) ? b.levelUp[clvl] : null;
    if (!asiDone) open.push(featKind === "epic" ? "Эпический дар" : "Увеличение характеристик или черта");
    blocks.push('<div class="lu-choice-block' + (asiDone ? ' done' : '') + '">' +
      '<div class="lu-choice-title">' + dndIcoHtml("trend", 14) + (featKind === "epic" ? ' Эпический дар' : ' Увеличение характеристик или\u00a0черта') + (asiDone ? ' ✓' : '') + '</div>' +
      (recAsi && recAsi.headline ? '<div class="lu-choice-sub">' + recBadge('Совет') + ' ' + escapeHtml(recAsi.headline) + '</div>' : '') +
      (asiDone ? '' : '<button class="lu-choice-launch" onclick="openASIModalForLevel(' + clvl + ', \'' + cn.replace(/'/g,"\\'") + '\')">Выбрать →</button>') +
      '</div>');
  }

  // 3) КЛАССОВЫЕ/ПОДКЛАССОВЫЕ ВЫБОРЫ, открывающиеся на этом уровне (стиль боя, манёвры и т.п.).
  if (_ccDefsFor(cn, char).length) {                       // SDR-2: + SUBCLASS_CHOICES[char.subclass]
    _ccDefsFor(cn, char).forEach(function(cc){
      if (!_luChoiceOpensAt(cc, clvl)) return;
      var stored = char.classChoices && char.classChoices[cn] && char.classChoices[cn][cc.id];
      var ccN = (typeof ccCount === "function") ? ccCount(cc, clvl) : 1;
      var has = cc.type === "single" ? !!stored : (Array.isArray(stored) && stored.length >= ccN);
      var recIds = (b && typeof getBuildRecChoiceIds === "function") ? getBuildRecChoiceIds(char, cc.id) : [];
      var recNm = recIds.length ? recIds.map(function(rid){ return (cc.optionsDict && cc.optionsDict[rid]) ? cc.optionsDict[rid].name : rid; }).join(", ") : null;
      if (!has) open.push(cc.name);
      var ccCnt = (cc.type === "multi" || cc.type === "spells") ? ' ' + (Array.isArray(stored) ? stored.length : 0) + '/' + ccN : '';
      blocks.push('<div class="lu-choice-block' + (has ? ' done' : '') + '">' +
        '<div class="lu-choice-title">' + escapeHtml(cc.name) + ccCnt + (has ? ' ✓' : '') + '</div>' +
        (recNm ? '<div class="lu-choice-sub">' + recBadge(recNm) + '</div>' : '') +
        (has ? '' : '<button class="lu-choice-launch" onclick="openClassChoiceModal(\'' + cn.replace(/'/g,"\\'") + '\',\'' + cc.id + '\')">Выбрать →</button>') +
        '</div>');
    });
  }

  // FSP-1: черта этого уровня со spellPick — строка выбора её заклинаний
  (char.feats || []).forEach(function(fr, fi) {
    if (fr.level !== newLevel) return;
    var fd = (typeof getFeatDef === "function") ? getFeatDef(char, fr.id) : null;
    if (!fd || !fd.spellPick) return;
    var fpr = rulesFeatSpellProgress(char, fr, fd);
    var fdone = fpr.need > 0 && fpr.have >= fpr.need;
    if (!fdone) open.push("Заклинания черты «" + fd.name + "»");
    blocks.push('<div class="lu-choice-block' + (fdone ? ' done' : '') + '">' +
      '<div class="lu-choice-title">Заклинания черты «' + escapeHtml(fd.name) + '» ' + fpr.have + '/' + fpr.need + (fdone ? ' ✓' : '') + '</div>' +
      '<button class="lu-choice-launch" onclick="openFeatSpellPicker(' + fi + ')">Выбрать →</button>' +
      '</div>');
  });

  // 4) ЗАКЛИНАНИЯ — если класс-заклинатель. Два пути:
  //    (1) рекомендации билда + кнопка их добавить; (2) добавить самому → вкладка «Заклинания».
  var luSub = (typeof charClassSubclass === "function") ? charClassSubclass(char, cn) : char.subclass;
  var luThird = (typeof THIRD_CASTER_SUBCLASSES !== "undefined" && THIRD_CASTER_SUBCLASSES.indexOf(luSub) !== -1) ? luSub : null;
  if (rulesClassSpellListKey(char, cn) || (luThird && clvl >= 3)) {
    var recSpellObjs = (b && typeof getBuildRecSpellObjs === "function") ? getBuildRecSpellObjs(b, clvl) : [];
    var mySp = (char.spells && Array.isArray(char.spells.mySpells)) ? char.spells.mySpells : [];
    var spParts = ['<div class="lu-choice-title">' + dndIcoHtml("spells", 14) + ' Заклинания</div>'];
    var gain = _luSpellGainParts(char, luThird || cn, clvl);
    spParts.push('<div class="lu-choice-sub">' + (gain.length ? escapeHtml(gain.join(" · ")) : "Новых заклинаний на этом уровне нет") + '</div>');
    var kMax = (typeof calcMaxKnownSpells === "function") ? calcMaxKnownSpells(char) : null;
    var cMax = (typeof calcMaxCantrips === "function") ? calcMaxCantrips(char) : null;
    var spCnt = [], spNeed = false;
    if (kMax) {
      var kHave = _knownSpellCount(char);
      spCnt.push("Известно " + kHave + "/" + kMax);
      if (kHave < kMax) spNeed = true;
    }
    if (cMax) {
      var cHave = mySp.filter(function(s) { return s && s.level === 0 && !s.grantedBy; }).length;
      spCnt.push("Заговоры " + cHave + "/" + cMax);
      if (cHave < cMax) spNeed = true;
    }
    // PLAY5-6б (PT-586): подготовка не обязательна (меняется после долгого отдыха), но счётчик напоминает
    var pMax = (typeof calcMaxPrepared === "function") ? calcMaxPrepared(char) : null;
    if (pMax && char.spells && typeof _preparedCount === "function") spCnt.push("Подготовлено " + _preparedCount(char) + "/" + pMax);
    if (spCnt.length) spParts.push('<div class="lu-choice-sub">' + spCnt.join(" · ") + '</div>');
    if (spNeed) open.push("Заклинания");
    if (recSpellObjs.length) {
      var allAdded = recSpellObjs.every(function(sp){ return mySp.some(function(x){ return x.id === sp.id || x.name === sp.name; }); });
      spParts.push('<div class="lu-choice-sub">' + recBadge('Советуют') + ' ' + escapeHtml(recSpellObjs.map(function(s){ return s.name; }).join(", ")) + '</div>');
      spParts.push('<button class="lu-choice-launch"' + (allAdded ? ' disabled' : '') + ' onclick="luAddRecommendedSpells()">' +
        (allAdded ? '✓ Рекомендованные добавлены' : '✨ Добавить рекомендованные') + '</button>');
      spParts.push('<button class="lu-choice-alt" onclick="luGoToSpellsTab()">Добавить самому — вкладка «Заклинания» →</button>');
    } else if (gain.length) {
      spParts.push('<button class="lu-choice-launch" onclick="luGoToSpellsTab()">Выбрать — вкладка «Заклинания» →</button>');
    }
    if (!recSpellObjs.length && !gain.length) spParts.push('<button class="lu-choice-alt" onclick="luGoToSpellsTab()">Добавить самому — вкладка «Заклинания» →</button>');
    blocks.push('<div class="lu-choice-block lu-choice-spells">' + spParts.join("") + '</div>');
  }

  // BUILD-LVL-4: кнопка «применить рекомендации билда разом» — если есть билд и незакрытые рек-выборы.
  var hasOpenRec = false;
  if (b) {
    var asiOpen = !!_luFeatChoiceAt(char, cn, clvl) &&
      !_luAsiDone(char, cn, clvl) &&
      !!(b.levelUp && b.levelUp[clvl] && (b.levelUp[clvl].feat || b.levelUp[clvl].asi ||
         (typeof parseAsiFromHeadline === "function" && parseAsiFromHeadline(b.levelUp[clvl].headline)) ||
         (typeof parseFeatFromHeadline === "function" && parseFeatFromHeadline(b.levelUp[clvl].headline))));
    var subOpen = (subMinLevel === clvl && !_luSub(char, cn) && !!b.subclass);
    var ccOpen = false;
    if (b.recommendedChoices) {                            // SDR-2: + SUBCLASS_CHOICES[char.subclass]
      ccOpen = _ccDefsFor(cn, char).some(function(cc){
        if (!_luChoiceOpensAt(cc, clvl)) return false;
        var recIds = getBuildRecChoiceIds(char, cc.id);
        if (!recIds.length) return false;
        var st = char.classChoices && char.classChoices[cn] && char.classChoices[cn][cc.id];
        if (cc.type === "single") return !st;
        if (cc.type === "multi") {
          var cnt = (typeof ccCount === "function") ? ccCount(cc, clvl) : recIds.length;
          var arr = Array.isArray(st) ? st : [];
          return arr.length < cnt;
        }
        return false;
      });
    }
    var spOpen = false;
    if (typeof getBuildRecSpellObjs === "function") {
      var _recSp = getBuildRecSpellObjs(b, clvl);
      var _mine = (char.spells && Array.isArray(char.spells.mySpells)) ? char.spells.mySpells : [];
      spOpen = _recSp.some(function(sp){ return !_mine.some(function(x){ return x.id === sp.id || x.name === sp.name; }); });
    }
    hasOpenRec = asiOpen || subOpen || ccOpen || spOpen;
  }
  var applyAllHtml = hasOpenRec
    ? '<button class="btn btn-text lu-apply-all-btn" onclick="luApplyAllRecommendations()">' + dndIcoHtml("sparkle", 14) + ' Применить рекомендации билда разом</button>'
    : "";

  body.innerHTML = applyAllHtml + blocks.join("");
  if (typeof creatorLevelsSync === "function") creatorLevelsSync(); // МАСТ-5: шаг «Уровни» мастера
  return blocks.length > 0;
}

// BUILD-LVL: добавить рекомендованные билдом заклинания текущего уровня в лист (по кнопке, без авто-закрепления).
function luAddRecommendedSpells() {
  var char = getCurrentChar();
  var ctx = _luChoicesCtx;
  if (!char || !ctx) return;
  var b = _luBuildFor(char, ctx.className);
  var objs = (b && typeof getBuildRecSpellObjs === "function") ? getBuildRecSpellObjs(b, ctx.classLevel) : [];
  if (!objs.length) return;
  if (!char.spells) char.spells = {};
  if (!Array.isArray(char.spells.mySpells)) char.spells.mySpells = [];
  var added = [];
  objs.forEach(function(sp){
    if (!char.spells.mySpells.some(function(x){ return x.id === sp.id || x.name === sp.name; })) {
      char.spells.mySpells.push(sp);
      added.push(sp.name);
    }
  });
  if (added.length) {
    saveToLocal();
    if (typeof renderMySpells === "function") renderMySpells();
    if (typeof renderPrepCounter === "function") renderPrepCounter();
    if (typeof showToast === "function") showToast("Добавлены заклинания: " + added.join(", "), "success");
  } else if (typeof showToast === "function") {
    showToast("Эти заклинания уже добавлены", "info");
  }
  luBuildChoicesScreen();
}

// BUILD-LVL: закрыть окно повышения и перейти на вкладку «Заклинания» с открытым поиском (отфильтрован по классу/уровню).
function luGoToSpellsTab() {
  if (typeof closeLevelUpModal === "function") closeLevelUpModal();
  if (typeof switchTab === "function") switchTab("spells", null);
  if (typeof openSpellSearch === "function") openSpellSearch();
}

// ============================================
// UI-9: Откат последнего повышения уровня (одношаговый undo)
// LVL-7: кнопка отката ушла с листа на вкладку «Развитие» — её показывает
// _pgActions() по тому же условию (level > 1 и есть снимок), а отдельная
// updateLevelDownVisibility() стала не нужна.
// ============================================
function openLevelDownConfirm() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char || !char._prevLevelSnapshot) {
    showToast("Нет снимка для\u00a0отката", "warn");
    return;
  }
  var snap = char._prevLevelSnapshot;
  var oldLvl = snap.level || 1;
  var curLvl = char.level || oldLvl;
  var oldMax = (snap.combat && parseInt(snap.combat.hpMax, 10)) || 0;
  var curMax = (char.combat && parseInt(char.combat.hpMax, 10)) || 0;
  // Список того, что будет утеряно
  var lostLines = [];
  lostLines.push("Уровень: " + curLvl + " → " + oldLvl);
  if (curMax !== oldMax) lostLines.push("ХП макс: " + curMax + " → " + oldMax);
  // Фичи класса на текущем classLevel
  try {
    var cn = char.class;
    var clvl = char.level;
    if (Array.isArray(char.classes) && char.classes.length > 0) {
      // берём последний изменившийся класс (тот, где level из snapshot отличается)
      var diffEntry = null;
      var snapClasses = Array.isArray(snap.classes) ? snap.classes : [];
      for (var i = 0; i < char.classes.length; i++) {
        var prev = snapClasses[i] && snapClasses[i].level;
        if ((prev || 0) < char.classes[i].level) { diffEntry = char.classes[i]; break; }
      }
      if (!diffEntry && char.classes.length > snapClasses.length) {
        diffEntry = char.classes[char.classes.length - 1]; // новый мультикласс
      }
      if (diffEntry) { cn = diffEntry.class; clvl = diffEntry.level; }
    }
    if (edData(char).CLASS_FEATURES[cn] && edData(char).CLASS_FEATURES[cn][clvl]) {
      var names = edData(char).CLASS_FEATURES[cn][clvl].map(function(f){ return f.name; });
      if (names.length) lostLines.push("Умения " + cn + " " + clvl + " ур.: " + names.join(", "));
    }
  } catch(e) { console.error("[UI-9] features diff failed:", e); }
  var text = "Будет утеряно:\n• " + lostLines.join("\n• ") +
    "\n\nИнвентарь, монеты, заметки, журнал, текущие хиты и\u00a0потраченные ячейки не\u00a0меняются.";
  showConfirmModal("Откатить последнее повышение?", text, function() {
    confirmLevelDown();
  });
}

function confirmLevelDown() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char || !char._prevLevelSnapshot) {
    showToast("Нет снимка для\u00a0отката", "warn");
    return;
  }
  var snap = char._prevLevelSnapshot;
  var idx = characters.findIndex(function(c){ return c.id === currentId; });
  if (idx === -1) return;
  var fromLvl = char.level || 1;
  // AUD-14 (L7): из снимка возвращаются только поля уровня; ХП, инвентарь,
  // монеты, заметки и журнал остаются текущими.
  rulesRestoreLevelFields(char, snap);
  var restored = char;
  saveToLocal();
  loadCharacter(currentId);
  updateClassFeatures();
  renderClassResources();
  renderSpellSlots();
  if (window.AppLog) AppLog.action("character", "откат уровня: " + fromLvl + " → " + (restored.level||1));
  addJournalEntry("levelup", "Откат уровня: " + fromLvl + " → " + (restored.level||1),
    "Уровень, классы, характеристики, черты и\u00a0выборы возвращены к\u00a0снимку перед последним повышением");
  renderJournal();
  showToast("Уровень откатан: " + fromLvl + " → " + (restored.level||1), "success");
  closeLevelUpModal();
}

// ============================================
// СПАСБРОСКИ СМЕРТИ — ID синхронизированы с index.html
// ds-s0, ds-s1, ds-s2 — успехи
// ds-f0, ds-f1, ds-f2 — провалы
// ============================================
function loadDeathSaves() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
if (!char.deathSaves) {
char.deathSaves = { successes: [false, false, false], failures: [false, false, false] };
}
for (let i = 0; i < 3; i++) {
const sEl = $("ds-s" + i);
const fEl = $("ds-f" + i);
if (sEl) {
sEl.classList.toggle("ds-filled-s", !!char.deathSaves.successes[i]);
const si = sEl.querySelector(".ds-icon");
if (si) si.textContent = char.deathSaves.successes[i] ? "✓" : "";
}
if (fEl) {
fEl.classList.toggle("ds-filled-f", !!char.deathSaves.failures[i]);
const fi = fEl.querySelector(".ds-icon");
if (fi) fi.textContent = char.deathSaves.failures[i] ? "✕" : "";
}
}
// Обновить статус
const successes = char.deathSaves.successes.filter(Boolean).length;
const failures = char.deathSaves.failures.filter(Boolean).length;
const statusEl = $("ds-status");
if (statusEl) {
statusEl.className = "ds-status";
if (rulesIsDead(char)) {
statusEl.textContent = "💀 Персонаж погиб";
statusEl.classList.add("ds-dead");
} else if (successes >= 3) {
statusEl.textContent = "✅ Стабилизирован";
statusEl.classList.add("ds-stable");
} else if (failures >= 3) {
statusEl.textContent = "💀 Персонаж погиб";
statusEl.classList.add("ds-dead");
} else {
statusEl.textContent = "⚠️ При\u00a0смерти (" + successes + "/3 успехов, " + failures + "/3 провалов)";
}
}
const dsRollBtn = $("ds-roll-btn");
if (dsRollBtn) dsRollBtn.disabled = !!rulesDeathSaveBlockReason(char);
}

function toggleDeathSave(type, index) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
if (!char.deathSaves) {
char.deathSaves = { successes: [false, false, false], failures: [false, false, false] };
}
if (type === "success") {
char.deathSaves.successes[index] = !char.deathSaves.successes[index];
} else {
char.deathSaves.failures[index] = !char.deathSaves.failures[index];
}
if (window.AppLog) AppLog.action("hp", "отметка спасброска смерти: " + (type === "success" ? "успех" : "провал") + " #" + (index + 1));
saveToLocal();
loadDeathSaves();
}

function resetDeathSaves() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
char.deathSaves = { successes: [false, false, false], failures: [false, false, false] };
if (window.AppLog) AppLog.action("hp", "спасброски смерти сброшены");
saveToLocal();
loadDeathSaves();
}

// ============================================
// ОТОБРАЖЕНИЕ ХП — полная синхронизация с index.html
// ============================================
function updateHPDisplay() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const hpCurrent = char.combat.hpCurrent || 0;
const hpMax = char.combat.hpMax || 10;
const hpMaxEff = rulesEffectiveHpMax(char);
const hpTemp = char.combat.hpTemp || 0;
if (typeof renderWildShape === "function") renderWildShape();

// Скрытые поля
safeSet("hp-current", hpCurrent);
safeSet("hp-max", hpMax);
safeSet("hp-temp", hpTemp);

// Видимые элементы отображения ХП
const dispCurrent = $("hp-display-current");
const dispMax = $("hp-max-manual");
if (dispCurrent) {
dispCurrent.textContent = hpCurrent;
dispCurrent.className = "hp-big-num";
const pct = hpMaxEff > 0 ? (hpCurrent / hpMaxEff) * 100 : 0;
if (hpCurrent <= 0) dispCurrent.classList.add("hp-zero");
else if (pct <= 25) dispCurrent.classList.add("hp-low");
else if (pct <= 50) dispCurrent.classList.add("hp-medium");
}
if (dispMax && document.activeElement !== dispMax) dispMax.value = hpMax;
// PLAY-1 (PT-018): без класса хитов ещё нет
var hpNoClass = !rulesHasClass(char);
if (hpNoClass && dispCurrent) dispCurrent.textContent = "—";
if (hpNoClass && dispMax && document.activeElement !== dispMax) dispMax.value = "";

// Полоска ХП
const hpBar = $("hp-bar");
if (hpBar) {
const pct = hpMaxEff > 0 ? Math.max(0, Math.min(100, (hpCurrent / hpMaxEff) * 100)) : 0;
hpBar.style.width = pct + "%";
hpBar.className = "hp-bar";
if (pct === 0) hpBar.classList.add("hp-bar-empty");
else if (pct <= 25) hpBar.classList.add("hp-bar-low");
else if (pct <= 50) hpBar.classList.add("hp-bar-medium");
// Дымка v5: ghost-след идёт к тому же значению медленнее (transition 900ms
// с задержкой 250ms в CSS) — при уроне остаётся красный «хвост», при лечении
// прячется под основной полосой.
const hpGhost = $("hp-bar-ghost");
if (hpGhost) hpGhost.style.width = pct + "%";
}

// Кость хитов в быстром блоке
const hdTypeDisplay = $("hd-type-display");
const hdAvailDisplay = $("hd-avail-display");
if (hdTypeDisplay) hdTypeDisplay.textContent = char.combat.hpDice || "—";
var _hdHint = $("hd-rest-hint");
if (_hdHint) _hdHint.textContent = (char.edition === "2024" ? "Все восстанавливаются на продолжительном отдыхе." : "Половина восстанавливается на продолжительном отдыхе.");
const spent = char.combat.hpDiceSpent || 0;
const total = char.level || 1;
const avail = total - spent;
if (hdAvailDisplay) hdAvailDisplay.textContent = avail + "/" + total;
renderHitDiceIcons(avail, total);
// Кнопка броска кости — заблокировать если 0 ХП или нет костей
const rollHdBtn = $("roll-hd-btn");
if (rollHdBtn) {
  rollHdBtn.disabled = hpCurrent <= 0 || avail <= 0;
  // DS-5в: причина недоступности — в самой подписи, а не только в состоянии
  rollHdBtn.textContent = avail <= 0 ? "Костей хитов не осталось" : hpCurrent <= 0 ? "При 0 хитов кости не бросают" : "Бросить кость хитов";
}

// Секция спасбросков смерти — показываем только при HP = 0
const deathSavesSection = $("death-saves-section");
if (deathSavesSection) {
deathSavesSection.style.display = hpCurrent <= 0 && !hpNoClass ? "block" : "none";
}

// HP2: шапка со сводкой + поведение строк раздела
updateHPSummary();
updateHPRows(hpCurrent, hpMaxEff);

updateStatusBar();
syncSelfBattleStatus();
}

// ============================================
// HP2 · РАЗДЕЛ «ЗДОРОВЬЕ И БОЙ» — строки и шапка
// Раздел собран из плоских строк с ромбом раскрытия (рецепт DISC-1).
// Свёрнутая строка урона несёт пресеты и применяет их сразу — иначе каждый
// удар в бою стоил бы лишнего тапа по раскрытию.
// ============================================

// Пользователь свернул/раскрыл строку урона сам — уважаем его выбор, пока
// герой не вылечится до максимума (тогда автоматика включается заново).
var hpDmgRowManual = false;

function hpToggleRow(rowEl) {
  if (!rowEl) return;
  var open = rowEl.classList.toggle("is-open");
  var body = rowEl.nextElementSibling;
  if (body && body.classList.contains("hp-row-body")) body.classList.toggle("is-open", open);
  if (rowEl.id === "hp-dmg-row") hpDmgRowManual = true;
  return open;
}

function hpSetRowOpen(rowEl, open) {
  if (!rowEl) return;
  rowEl.classList.toggle("is-open", !!open);
  var body = rowEl.nextElementSibling;
  if (body && body.classList.contains("hp-row-body")) body.classList.toggle("is-open", !!open);
}

// Шапка: максимум ХП дробью и сводка боя одной строкой; мета строки брони.
function updateHPSummary() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var hpCurrent = char.combat.hpCurrent || 0;
  var hpMax = char.combat.hpMax || 10;
  var hpTemp = char.combat.hpTemp || 0;
  // AUD-6 (L16): истощение 4+ режет максимум вдвое
  var hpMaxEff = rulesEffectiveHpMax(char);

  var maxEl = $("hp-head-max");
  if (maxEl) {
    maxEl.textContent = rulesHasClass(char) ? hpMaxEff : "—";
    maxEl.title = hpMaxEff < hpMax ? "Истощение: максимум " + hpMax + " уменьшен вдвое" : "";
  }
  var typeSel = $("hp-dmg-type");
  if (typeSel && typeSel.options && typeSel.options.length === 1 && typeof DAMAGE_TYPES !== "undefined") {
    DAMAGE_TYPES.forEach(function(dt) { var o = document.createElement("option"); o.value = dt; o.textContent = dt; typeSel.appendChild(o); });
  }

  var tailEl = $("hp-head-tail");
  if (tailEl) {
    if (rulesIsDead(char)) {
      tailEl.textContent = "погиб";
      tailEl.className = "hp-head-tail hp-head-tail--dying";
    } else if (hpCurrent <= 0) {
      tailEl.textContent = rulesIsStable(char) ? "стабилизирован" : "при\u00a0смерти";
      tailEl.className = "hp-head-tail hp-head-tail--dying";
    } else {
      var parts = [];
      if (hpTemp > 0) parts.push("врем. <b>" + hpTemp + "</b>");
      var acVal = $("combat-ac") ? $("combat-ac").value : char.combat.ac;
      parts.push("КД <b>" + (acVal || 10) + "</b>");
      var initVal = $("combat-init") ? $("combat-init").value : "";
      if (initVal) parts.push("иниц. <b>" + escapeHtml(initVal) + "</b>");
      var speedTxt = char.combat.speed || "30 фт";
      var speedBase = parseInt(speedTxt, 10);
      var sp = isNaN(speedBase) ? null : rulesEffectiveSpeed(char, speedBase);
      if (sp && sp.speed !== speedBase) {
        var spWhy = sp.reasons.map(function(id) { return conditionShortName(char, id); }).join(", ");
        parts.push("<span title=\"" + escapeHtml(spWhy) + "\">" + escapeHtml(speedTxt) + " → <b>" + sp.speed + " фт</b></span>");
      } else parts.push(escapeHtml(speedTxt));
      tailEl.innerHTML = parts.join("<span class=\"hp-dot\">·</span>");
      tailEl.className = "hp-head-tail";
    }
  }

  var armorMeta = $("hp-armor-meta");
  var armorSel = $("char-armor");
  // BUILD-LVL-7: у DOM-стаба тестов нет .options — обращение к нему роняет весь
  // updateHPDisplay, поэтому наличие списка проверяем явно.
  if (armorMeta && armorSel && armorSel.options && armorSel.options.length) {
    // Название доспеха без эмодзи и без «(КД …)» — КД показываем отдельно.
    var label = armorSel.options[armorSel.selectedIndex] ? armorSel.options[armorSel.selectedIndex].text : "";
    label = label.replace(/^[^\wА-Яа-яЁё]+/, "").replace(/\s*\(.*\)\s*$/, "").trim();
    var bits = [label || "Без доспехов"];
    if ($("char-shield") && $("char-shield").checked) bits.push("щит");
    armorMeta.innerHTML = bits.map(escapeHtml).join("<span class=\"hp-dot\">·</span>") +
      "<span class=\"hp-dot\">·</span><b>КД " + ($("combat-ac") ? $("combat-ac").value || 10 : 10) + "</b>";
  }
}

// Строка урона: при 0 ХП становится «Лечение» без пресетов (лечат по своему
// числу), раскрывается сама, пока герой ранен, и уступает место спасброскам.
function updateHPRows(hpCurrent, hpMax) {
  var row = $("hp-dmg-row");
  if (!row) return;
  var dying = hpCurrent <= 0;
  var nameEl = $("hp-dmg-row-name");
  var stepsEl = $("hp-dmg-steps");
  if (nameEl) {
    nameEl.textContent = dying ? "Лечение" : "Урон";
    nameEl.className = "hp-row-name " + (dying ? "hp-row-name--heal" : "hp-row-name--dmg");
  }
  if (stepsEl) stepsEl.style.display = dying ? "none" : "";
  if (hpCurrent >= hpMax) hpDmgRowManual = false;
  if (!hpDmgRowManual) hpSetRowOpen(row, dying || hpCurrent < hpMax);
}

// ============================================
// БЫСТРОЕ ИЗМЕНЕНИЕ ХП
// ============================================
function quickHP(delta, source, opts) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
opts = opts || {};
const hpBefore = char.combat.hpCurrent || 0;
let hpCurrent = hpBefore;
// PLAY-1: снимок для «Отменить» в тосте
const undo = _hpUndoPrepare(char);
// AUD-6 (L2, L5): урон — через сопротивления и правила 0 ХП (rules.js)
let dmgRes = null;
if (delta < 0) {
  const dmgIn = rulesDamageAfterDefenses(char, -delta, opts.type);
  if (dmgIn <= 0) { showToast("🛡️ Иммунитет" + (opts.type ? " к\u00a0урону «" + opts.type + "»" : "") + " — урон 0", "info"); return; }
  delta = -dmgIn;
  // РОСТ-6: облик 2014 принимает урон первым, остаток — по персонажу
  var wasPoly = !!(char.form && char.form.kind === "poly");
  var formHit = rulesFormDamage(char, dmgIn);
  if (formHit.ended) showToast("🐾 Облик спал" + (formHit.overflow ? " — " + formHit.overflow + " урона переходит на\u00a0персонажа" : ""), "warn");
  dmgRes = formHit.overflow > 0 ? rulesApplyDamage(char, formHit.overflow, { crit: !!opts.crit }) : {};
  hpCurrent = char.combat.hpCurrent;
  // РОСТ-7: «Превращение» кончается при 0 хитов облика (2014) или 0 временных хитов (2024)
  if (wasPoly && (!char.form || (char.form.edition === "2024" && !(char.combat.hpTemp > 0)))) {
    if (char.form) showToast("🐾 Облик спал — временные хиты кончились", "warn");
    polymorphEnd(char, "облик спал");
  }
  if (formHit.formDmg && !formHit.ended) showToast("🐾 Облик: −" + formHit.formDmg + " хитов, осталось " + char.form.hpCurrent + "/" + char.form.hpMax, "info", undo.action);
  if (dmgRes.instantDeath) showToast("💀 Мгновенная смерть: урон не\u00a0меньше максимума хитов", "error");
  else if (dmgRes.failuresAdded) showToast("💔 Урон на\u00a00 ХП: " + (dmgRes.failuresAdded > 1 ? "два провала" : "провал") + " спасброска от\u00a0смерти" + (dmgRes.dead ? " — персонаж погиб" : ""), "error", hpBefore === hpCurrent ? undo.action : null);
  else if (dmgRes.droppedToZero) showToast("💤 0 ХП — без\u00a0сознания", "error");
  if (dmgRes.droppedToZero || dmgRes.failuresAdded || dmgRes.instantDeath) {
    loadDeathSaves();
    if (typeof loadConditions === "function") loadConditions();
  }
} else {
  if (delta > 0 && rulesIsDead(char)) { showToast("💀 Персонаж погиб — лечение не\u00a0действует", "error"); return; }
  // РОСТ-6: в облике 2014 лечатся хиты зверя
  if (delta > 0 && rulesFormOwnHp(char)) {
    var formHeal = rulesFormHeal(char, delta);
    showToast("🐾 Облик: +" + formHeal + " хитов, " + char.form.hpCurrent + "/" + char.form.hpMax, "success", undo.action);
    saveToLocal();
    updateHPDisplay();
    return;
  }
  hpCurrent = Math.max(0, Math.min(hpBefore + delta, rulesEffectiveHpMax(char)));
  char.combat.hpCurrent = hpCurrent;
  // лечение с 0 ХП: отметки сбрасываются, «без сознания» снимается
  if (hpBefore <= 0 && hpCurrent > 0) {
    rulesRegainFromZero(char);
    loadDeathSaves();
    if (typeof loadConditions === "function") loadConditions();
  }
}
// РОСТ-6: 0 хитов (без сознания = недееспособен) завершает облик и в 2024
if (char.form && hpCurrent <= 0) {
  var polyZero = char.form.kind === "poly";
  char.form = null;
  if (polyZero) polymorphEnd(char, "0 хитов");
  showToast("🐾 Облик спал — 0 хитов", "warn");
}
const actualDelta = hpCurrent - hpBefore;
safeSet("hp-current", hpCurrent);
safeSet("hp-temp", char.combat.hpTemp);
if (actualDelta !== 0) {
undo.entry = addHPHistory(hpBefore, hpCurrent, actualDelta, source || (delta < 0 ? "Урон" : "Лечение"));
showHPToast(actualDelta, undefined, undo.action);
} else if (delta < 0 && !(formHit && formHit.formDmg) && (char.combat.hpTemp || 0) !== undo.snap.temp) {
showToast("Урон поглотили временные ХП: " + (char.combat.hpTemp || 0) + " осталось", "info", undo.action);
}
// FIN-7: спасбросок концентрации при уроне (PHB: СЛ = max(10, урон/2)).
// 0 ХП — авто-срыв без броска (оставлено). Иначе — модалка подтверждения →
// настоящий 3D-бросок через quickRoll с колбэком onResult (без скрытого Math.random).
if (delta < 0 && char.concentration) {
  var _concDmg = Math.abs(delta);
  if (hpCurrent <= 0) {
    endConcentration();
    showToast("💔 Концентрация потеряна — 0 ХП!", "error");
  } else if (typeof showConfirmModal === "function" && typeof quickRoll === "function") {
    var _cp = concSaveParams(char, _concDmg);
    var _concSpell = char.concentration;
    if (window.AppLog) AppLog.action("combat", "урон " + _concDmg + " → спасбросок концентрации «" + _concSpell + "» СЛ " + _cp.dc);
    undo.concPrompt = true;
    showConfirmModal(
      "Концентрация под угрозой",
      "«" + _concSpell + "»: спасбросок ТЕЛ, СЛ " + _cp.dc + (_cp.mode === "adv" ? " (с\u00a0преимуществом)" : ""),
      function() {
        undo.concPrompt = false;
        quickRoll({
          label: "Концентрация СЛ " + _cp.dc,
          sides: 20,
          mod: _cp.mod,
          mode: _cp.mode,
          onResult: function(comp) {
            if (comp.total < _cp.dc) {
              endConcentration();
              showToast("💔 Концентрация «" + _concSpell + "» потеряна! " + comp.total + " < СЛ " + _cp.dc, "error");
            } else {
              showToast("🔮 Концентрация удержана! " + comp.total + " ≥ СЛ " + _cp.dc, "success");
            }
          }
        });
      },
      "🎲 Бросить спасбросок",
      { danger: false, icon: "focus" }
    );
  }
}
saveToLocal();
updateHPDisplay();
// UI-11: pulse-ring на полосе + count-up числа ХП при фактическом изменении
if (actualDelta !== 0) {
  var hpWrap = document.querySelector(".hp-bar-wrap");
  if (hpWrap) {
    var pulseCls = actualDelta < 0 ? "hp-hit-dmg" : "hp-hit-heal";
    hpWrap.classList.remove("hp-hit-dmg", "hp-hit-heal");
    void hpWrap.offsetWidth; // рестарт анимации
    hpWrap.classList.add(pulseCls);
    setTimeout(function() { hpWrap.classList.remove(pulseCls); }, 550);
  }
  if (typeof animateCountUp === "function") {
    animateCountUp($("hp-display-current"), hpBefore, hpCurrent, 400);
  }
}
}

// АУД4-4 (H6): поставить ХП числом (поле ХП «я» в трекере боя)
function setHPAbsolute(n, source) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const undo = _hpUndoPrepare(char);
const r = rulesSetHp(char, n);
const actualDelta = r.hpAfter - r.hpBefore;
if (r.regained || r.droppedToZero) {
  loadDeathSaves();
  if (typeof loadConditions === "function") loadConditions();
}
if (r.droppedToZero) {
  showToast("💤 0 ХП — без\u00a0сознания", "error");
  char.form = null;
  if (char.concentration) { endConcentration(); showToast("💔 Концентрация потеряна — 0 ХП!", "error"); }
}
safeSet("hp-current", r.hpAfter);
if (actualDelta !== 0) {
  undo.entry = addHPHistory(r.hpBefore, r.hpAfter, actualDelta, source || "ХП");
  showHPToast(actualDelta, undefined, undo.action);
}
saveToLocal();
updateHPDisplay();
}

function addHPHistory(from, to, delta, source) {
if (window.AppLog) AppLog.action("hp", (delta > 0 ? "+" : "") + delta + " ХП (" + (source || "?") + "): " + from + " → " + to);
const now = new Date();
const time = now.getHours().toString().padStart(2,"0") + ":" + now.getMinutes().toString().padStart(2,"0");
// FEAT-1 доработка: привязка записи к персонажу — чтобы HP-историю можно
// было выгрузить/восстановить в составе конкретного персонажа.
const entry = { from: from, to: to, delta: delta, source: source, time: time,
  charId: (typeof currentId !== 'undefined' ? currentId : null) };
hpHistory.unshift(entry);
if (hpHistory.length > 30) hpHistory.pop();
return entry;
}

// PLAY-1: отмена последнего урона/лечения из тоста. Снимок — ХП, временные ХП,
// спасброски от смерти и состояния (урон на 0 ХП ставит «без сознания»).
// Действует только самое свежее изменение и только у того же персонажа.
var _hpUndoSeq = 0;
function _hpUndoPrepare(char) {
  var u = {
    seq: ++_hpUndoSeq,
    charId: currentId,
    snap: {
      hp: char.combat.hpCurrent || 0,
      temp: char.combat.hpTemp || 0,
      deathSaves: char.deathSaves ? JSON.parse(JSON.stringify(char.deathSaves)) : char.deathSaves,
      conditions: Array.isArray(char.conditions) ? char.conditions.slice() : char.conditions,
      conc: _hpUndoConcSnap(char),
      form: char.form ? JSON.parse(JSON.stringify(char.form)) : null
    },
    entry: null,
    concPrompt: false
  };
  u.action = { label: "Отменить", onClick: function() { undoHPChange(u); } };
  return u;
}
// АУД4-4 (H7): урон мог сорвать концентрацию — она снимает эффекты каста, бонус
// к максимуму ХП и дебаффы на участниках боя; снимок возвращает всё это.
function _hpUndoConcSnap(char) {
  if (!char.concentration) return null;
  var debuffs = {};
  if (typeof BATTLE_DATA !== "undefined" && BATTLE_DATA && BATTLE_DATA.participants) {
    BATTLE_DATA.participants.forEach(function(p) {
      if (p && p.debuffs) debuffs[p.id] = JSON.parse(JSON.stringify(p.debuffs));
    });
  }
  return {
    name: char.concentration,
    data: char.concentrationData ? JSON.parse(JSON.stringify(char.concentrationData)) : char.concentrationData,
    ase: char.activeSpellEffects ? JSON.parse(JSON.stringify(char.activeSpellEffects)) : char.activeSpellEffects,
    effects: Array.isArray(char.effects) ? char.effects.slice() : char.effects,
    hpMax: char.combat.hpMax,
    debuffs: debuffs
  };
}
function _hpUndoConcRestore(char, c) {
  if (!c || char.concentration === c.name) return;
  char.concentration = c.name;
  char.concentrationData = c.data;
  char.activeSpellEffects = c.ase;
  char.effects = c.effects;
  char.combat.hpMax = c.hpMax;
  var battle = typeof BATTLE_DATA !== "undefined" && BATTLE_DATA && BATTLE_DATA.participants;
  if (battle) {
    BATTLE_DATA.participants.forEach(function(p) {
      if (p && c.debuffs.hasOwnProperty(p.id)) p.debuffs = c.debuffs[p.id];
    });
    if (typeof saveBattle === "function") saveBattle();
  }
  if (typeof updateConcentrationDisplay === "function") updateConcentrationDisplay();
  if (typeof calculateAC === "function") calculateAC();
  if (typeof updateEffectsCount === "function") updateEffectsCount();
  if (typeof updateStatusBar === "function") updateStatusBar();
  if (typeof renderEffectsGrid === "function") renderEffectsGrid();
  if (typeof updateSpellActiveBadges === "function") updateSpellActiveBadges();
  if (typeof renderBattleCastPanels === "function") renderBattleCastPanels();
  if (battle && BATTLE_DATA.active && typeof renderBattleTracker === "function") renderBattleTracker();
}
function undoHPChange(u) {
  if (!u || u.seq !== _hpUndoSeq || currentId !== u.charId) return false;
  var char = getCurrentChar();
  if (!char) return false;
  _hpUndoSeq++;
  char.combat.hpCurrent = u.snap.hp;
  char.combat.hpTemp = u.snap.temp;
  char.deathSaves = u.snap.deathSaves;
  char.conditions = u.snap.conditions;
  char.form = u.snap.form ? JSON.parse(JSON.stringify(u.snap.form)) : null;
  var i = u.entry ? hpHistory.indexOf(u.entry) : -1;
  if (i !== -1) hpHistory.splice(i, 1);
  // непрошенный спасбросок концентрации больше не нужен
  if (u.concPrompt) {
    u.concPrompt = false;
    var cm = $("confirm-modal"), ct = $("confirm-modal-title");
    if (cm && ct && ct.textContent === "Концентрация под угрозой") cm.classList.remove("active");
  }
  _hpUndoConcRestore(char, u.snap.conc);
  if (window.AppLog) AppLog.action("hp", "отмена: ХП " + u.snap.hp + ", временные " + u.snap.temp);
  safeSet("hp-current", u.snap.hp);
  safeSet("hp-temp", u.snap.temp);
  if (typeof loadDeathSaves === "function") loadDeathSaves();
  if (typeof loadConditions === "function") loadConditions();
  saveToLocal();
  updateHPDisplay();
  showToast("Изменение ХП отменено", "info");
  return true;
}

function showHPToast(delta, customMsg, action) {
var container = $("hp-toast-container");
if (!container) return;
var existing = container.querySelector(".hp-toast");
if (existing) { clearTimeout(existing._fadeTimer); clearTimeout(existing._removeTimer); existing.remove(); }
var toast = document.createElement("div");
var heal = customMsg !== undefined || delta > 0;
toast.className = "hp-toast app-toast app-toast-" + (heal ? "success" : "error");
toast.innerHTML = "<span class='app-toast-mark' aria-hidden='true'></span>" + (customMsg !== undefined
  ? "<span>" + escapeHtml(customMsg) + "</span>"
  : "<span class='app-toast-num'>" + (delta > 0 ? "+" : "−") + Math.abs(delta) + " ХП</span><span class='app-toast-sub'>" + (delta > 0 ? "Восстановлено" : "Получено урона") + "</span>");
var rdLife = customMsg !== undefined ? 3000 : toastAddAction(toast, action, 2300);
container.appendChild(toast);
toast._fadeTimer = setTimeout(function() { toast.classList.add("hp-toast-fade"); }, rdLife - 500);
toast._removeTimer = setTimeout(function() { if (toast.parentNode) toast.remove(); }, rdLife);
}


function applyCustomHP(mode) {
const input = $("hp-custom-input");
const val = parseInt(input?.value, 10) || 0;
if (val <= 0) return;
if (mode === "dmg") {
  const type = $("hp-dmg-type")?.value || "";
  const crit = !!$("hp-dmg-crit")?.checked;
  quickHP(-val, "Урон" + (type ? " (" + type + ")" : "") + (crit ? ", крит" : ""), { type: type, crit: crit });
  if ($("hp-dmg-crit")) $("hp-dmg-crit").checked = false;
}
else quickHP(val, "Лечение");
if (input) input.value = "";
}

// HP2: applyHealInput/setHPInput удалены вместе со второй коробкой «Лечение» —
// поле изменения ХП теперь одно (#hp-custom-input), режим задаёт кнопка.

function saveTempHP() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
char.combat.hpTemp = Math.max(0, parseInt($("hp-temp")?.value, 10) || 0);
safeSet("hp-temp", char.combat.hpTemp);
if (window.AppLog) AppLog.action("hp", "временные ХП: " + char.combat.hpTemp);
saveToLocal();
updateHPDisplay();
}

// ============================================
// БРОСОК КОСТИ ХИТОВ (быстрый)
// ============================================
function rollHitDieQuick() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const spent = char.combat.hpDiceSpent || 0;
const total = char.level || 1;
const resultEl = $("hd-result");
if (spent >= total) {
if (resultEl) { resultEl.textContent = "Нет костей!"; }
return;
}
// AUD-4 (L19, R12): та же формула, что на коротком отдыхе; кость — крупнейшая из оставшихся
const dice = rulesPickHitDice(char, 1);
if (!dice.length) { if (resultEl) resultEl.textContent = "Нет костей!"; return; }
const roll = Math.floor(Math.random() * dice[0]) + 1;
const res = rulesSpendHitDice(char, dice, [roll]);
const conMod = res.conMod;
const heal = res.hpHealed;
if (res.hpBefore <= 0 && res.hpAfter > 0) {
  loadDeathSaves();
  if (typeof loadConditions === "function") loadConditions();
}
saveToLocal();
updateHPDisplay();
if (resultEl) {
const conStr = conMod === 0 ? "" : (conMod > 0 ? " +" + conMod : " " + conMod);
resultEl.textContent = roll + conStr + " = +" + heal + " ХП";
addHPHistory(res.hpBefore, char.combat.hpCurrent, heal, "Кость хитов (" + roll + conStr + ")");
showHPToast(heal);
}
}

function renderHitDiceIcons(avail, total) {
const row = $("hd-dice-row");
if (!row) return;
row.innerHTML = "";
const show = Math.min(total, 20);
for (let i = 0; i < show; i++) {
const d = document.createElement("span");
// HP2: пипс — ромб на CSS (как ячейка заклинания), а не символ ◆/◇: в строке
// он стоит рядом с ромбом раскрытия и должен быть с ним одного рисунка.
d.className = "hd-die-icon" + (i < avail ? " hd-die-avail" : " hd-die-spent");
row.appendChild(d);
}
}

function rollDeathSave() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
// AUD-6 (L17, L36): правило — в rules.js; лишний бросок заблокирован
const blocked = rulesDeathSaveBlockReason(char);
if (blocked) { showToast(blocked, "info"); loadDeathSaves(); return; }
const roll = Math.floor(Math.random() * 20) + 1;
const resultEl = $("ds-roll-result");
const res = rulesDeathSave(char, roll);
const isSuccess = res.outcome === "revive" || res.outcome === "success";
let msg = res.outcome === "revive" ? "20 — приходит в\u00a0себя с\u00a01 ХП!"
  : res.outcome === "fail2" ? "1 — 2 провала!"
  : res.outcome === "success" ? roll + " — успех!" : roll + " — провал!";
if (res.stable) msg += " Стабилизирован.";
if (res.dead) msg += " Персонаж погиб.";
if (res.outcome === "revive") {
  updateHPDisplay();
  if (typeof loadConditions === "function") loadConditions();
}
if (window.AppLog) AppLog.action("hp", "бросок спасброска смерти: " + msg, { roll: roll });
if (resultEl) {
resultEl.textContent = msg;
resultEl.className = "ds-roll-result " + (isSuccess ? "ds-result-ok" : "ds-result-fail");
}
if (isSheetLocked(char)) showToast("Спасбросок от\u00a0смерти: " + msg, isSuccess ? "success" : "error");
saveToLocal();
loadDeathSaves();
}


// PLAY3-6б: «1ур.: 4 (+1)» — прирост после числа; пакт колдуна отдельной строкой
function _luSlotPart(label, n, o) {
  return label + ": " + n + (n > o ? " <b>(+" + (n - o) + ")</b>" : "");
}
function _luIsPact(char, cls) { return cls === "Колдун" || edData(char).CASTER_TYPE[cls] === "pact"; }
function _luPactPart(char, oldWl, newWl, cls) {
  var sbl = edData(char).SPELL_SLOTS_BY_LEVEL, table = (cls && sbl[cls]) || sbl["Колдун"];
  if (!table || !newWl || !table[newWl]) return [];
  var np = resolvePactSlots(table[newWl]), op = resolvePactSlots(oldWl ? table[oldWl] : null);
  if (!np.cnt) return [];
  return [_luSlotPart("Пакт " + np.lvl + "ур.", np.cnt, np.lvl === op.lvl ? op.cnt : 0) + (np.lvl > op.lvl && op.lvl ? " <b>(круг ↑)</b>" : "")];
}
