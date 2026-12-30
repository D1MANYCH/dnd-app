// ============================================================
// app-dice.js — Броски кубиков: модалка и история, quickRoll с листа,
// 3D/2D-анимация (@3d-dice/dice-box), парсер формулы 2к6+3
// ============================================================

function openDiceModal() {
const modal = $("dice-modal");
if (modal) {
  modal.classList.remove("hidden", "dice-direct");
  modal.style.display = "";
  modal.classList.add("active");
}
try { renderDiceHistory(); } catch (e) {}
// DICE-UI: веер костей — одноразовая сборка при первом открытии модалки.
try { renderDiceFan(); _paintDiceSet(); } catch (e) {}
// FB-7: подсказка про file:// — 3D-движок dice-box (ES-модуль) не грузится по файловому протоколу
try { var _fh = document.getElementById('dice-file-hint'); if (_fh) _fh.hidden = (location.protocol !== 'file:'); } catch (e) {}
// FIX: DiceBox canvas сохраняет внутренний буфер 300×150 (default) если init
// произошёл до того как контейнер получил реальный размер.
// resizeWorld() лишь регистрирует window.resize listener — он сам не ресайзит.
// Триггерим resize event после показа модалки чтобы сцена подстроилась.
setTimeout(function() {
  try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  // v3.17: подготовка космо-арены (canvas#diceArenaBg) после того как модалка получила размер.
  // PERF: раньше RAF арены крутился всё время, пока открыта модалка, хотя оверлей
  // броска скрыт (opacity 0) — кадры рисовались в никуда. Теперь здесь только
  // размер + один статичный кадр, а цикл поднимает showDiceRollOverlay().
  try {
    if (window.DiceArenaBg) {
      // Бросок с листа открывает модалку и сразу же зовёт showDiceRollOverlay(),
      // который запускает арену. Этот отложенный код приходил позже и глушил
      // её stop()'ом — фон броска терялся именно при броске с листа.
      // Глушим только если оверлей броска ещё не поднят.
      var _rolling = false;
      try { _rolling = !!(modal && modal.classList.contains('dice-rolling')); } catch (e) {}
      var arenaCv = document.getElementById('diceArenaBg');
      if (arenaCv) { window.DiceArenaBg.start(arenaCv); if (!_rolling) window.DiceArenaBg.stop(); }
      // UX-3: применить сохранённый вариант фона арены
      try {
        if (DiceArenaBg.setVariant) DiceArenaBg.setVariant(_getDiceBg());
        if (!_rolling && DiceArenaBg.stop) DiceArenaBg.stop();
      } catch (e) {}
    }
  } catch (e) {}
  // PERF: прогреваем DiceBox заранее — первая инициализация (Babylon + физика +
  // загрузка темы) занимает сотни миллисекунд и раньше приходилась ровно на кадры
  // появления оверлея, отчего вход в бросок шёл рывками.
  try { _initDiceBox().catch(function() {}); } catch (e) {}
}, 60);
// UX-5: пока модалка открыта — лента последних бросков прячется (избыточна).
try { updateQuickRollStripVisibility(); } catch (e) {}
}
// Вход в бросок с листа шёл рывками: quickRoll() открывает модалку и тут же
// кидает, так что первая инициализация DiceBox (Babylon + физика + текстуры темы,
// сотни миллисекунд основного потока) приходится ровно на кадры появления оверлея.
// Греем её заранее, в простое время после первого действия пользователя. На FPS
// это не влияет: dice-box сам глушит render loop, как только кости осели.
var _dicePrewarmed = false;
function _prewarmDiceBox() {
  if (_dicePrewarmed) return;
  _dicePrewarmed = true;
  _diceAudioOn();
  if (location.protocol === 'file:' || (typeof window.DiceBox !== 'function' && typeof window.ensureDiceBox !== 'function')) return;
  var run = function () { try { _initDiceBox().catch(function() {}); } catch (e) {} };
  if (typeof requestIdleCallback === 'function') requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 1200);
}
document.addEventListener('pointerdown', _prewarmDiceBox, { once: true, passive: true });
document.addEventListener('keydown', _prewarmDiceBox, { once: true });

// PLAY2-1: окно открыто броском с листа (атака, урон, проверка) — закрытие
// оверлея результата закрывает его целиком, иначе панель кубиков оставалась
// поверх вкладки и перехватывала следующий клик.
var _diceOpenedByRoll = false;
function openDiceModalForRoll() {
  var was = _diceModalActive();
  openDiceModal();
  if (was) return;
  _diceOpenedByRoll = true;
  var m = $("dice-modal");
  if (m) m.classList.add("dice-direct"); // бросок не с этой кости — она в него не улетает
}
window.openDiceModalForRoll = openDiceModalForRoll;

// ХОД-4: вопрос «Попал / Мимо» на столе живёт до следующего броска или закрытия
function _diceAskClear() { var a = $("dice-ask"); if (a) a.innerHTML = ""; }

function closeDiceModal() {
_diceOpenedByRoll = false;
_diceAskClear();
// v3.17: ставим RAF космо-арены на паузу — экономия CPU/батареи когда модалка закрыта
try { if (window.DiceArenaBg) window.DiceArenaBg.stop(); } catch (e) {}
// v3.18: закрываем поповеры если были открыты
try { closeDicePopovers(); } catch (e) {}
const modal = $("dice-modal");
if (modal) modal.classList.remove("active", "dice-rolling", "dice-settled", "dice-coin");
const display = $("dice-result-display");
if (display) display.classList.remove("crit-success", "crit-fail", "normal");
// UX-5: модалка закрыта — показать ленту последних бросков на листе.
try { updateQuickRollStripVisibility(); } catch (e) {}
}

// UX-3: арена скрыта — видны только кнопки (телефон и ПК). Бросок открывает
// полноэкранный оверлей с 3D-анимацией поверх размытого фона; тап по нему закрывает.
function _diceModalActive() {
  try {
    var m = document.getElementById('dice-modal');
    return !!(m && m.classList.contains('active'));
  } catch (e) { return false; }
}
function showDiceRollOverlay() {
  if (!_diceModalActive()) return;
  var m = document.getElementById('dice-modal');
  if (!m) return;
  if (m.classList.contains('dice-rolling')) return;
  m.classList.add('dice-rolling');
  // Цикл арены поднимаем только на время самого броска (см. openDiceModal).
  try {
    if (window.DiceArenaBg) {
      var cv = document.getElementById('diceArenaBg');
      if (cv) window.DiceArenaBg.start(cv);
    }
  } catch (e) {}
}
function hideDiceRollOverlay() {
  if (_diceOpenedByRoll && _diceModalActive()) { closeDiceModal(); return; }
  var m = document.getElementById('dice-modal');
  if (m) m.classList.remove('dice-rolling', 'dice-settled', 'dice-coin');
  try { if (window.DiceArenaBg) window.DiceArenaBg.stop(); } catch (e) {}
}

// Настройки и история — виды того же окна: встают на место нижней полосы.
// На ПК история и так всегда лежит справа на столе, отдельного вида у неё нет.
function toggleDicePopover(which) {
  var settings = document.getElementById('dice-popover-settings');
  var history = document.getElementById('dice-popover-history');
  if (!settings || !history) return;
  if (which === 'history' && window.matchMedia && matchMedia('(min-width: 1024px)').matches) return;
  settings.hidden = which === 'settings' ? !settings.hidden : true;
  history.hidden = which === 'history' ? !history.hidden : true;
  _syncDiceView();
}
function _syncDiceView() {
  var m = document.getElementById('dice-modal');
  var s = document.getElementById('dice-popover-settings');
  var h = document.getElementById('dice-popover-history');
  var title = document.getElementById('dice-title');
  if (!m || !s || !h) return;
  m.classList.toggle('dice-view-settings', !s.hidden);
  m.classList.toggle('dice-view-history', !h.hidden);
  if (title) title.textContent = !s.hidden ? 'Настройки кубов' : !h.hidden ? 'История бросков' : 'Бросок кубов';
}
// Вход в настройки кубов без броска: с листа и из оверлея результата.
// Если окна кубов до этого не было, «Готово» закрывает его целиком.
var _diceSettingsOnly = false;
function openDiceSettings() {
  var alone = !_diceModalActive() || _diceOpenedByRoll;
  if (!_diceModalActive()) openDiceModal();
  _diceOpenedByRoll = false;
  hideDiceRollOverlay();
  closeDicePopovers();
  _diceSettingsOnly = alone;
  toggleDicePopover('settings');
}
function doneDiceSettings() {
  if (_diceSettingsOnly) closeDiceModal();
  else closeDicePopovers();
}
function closeDicePopovers() {
  _diceSettingsOnly = false;
  var s = document.getElementById('dice-popover-settings');
  var h = document.getElementById('dice-popover-history');
  if (s) s.hidden = true;
  if (h) h.hidden = true;
  _syncDiceView();
}
function clearDiceHistory() {
  // DS-5б: без подтверждения — очищаем сразу, в тосте «Вернуть»
  var arr = null;
  try {
    if (Array.isArray(window.diceHistory)) arr = window.diceHistory;
    else if (typeof diceHistory !== 'undefined' && Array.isArray(diceHistory)) arr = diceHistory;
  } catch (e) {}
  if (!arr || !arr.length) return;
  var saved = arr.slice();
  arr.length = 0;
  _diceHistoryRefresh();
  if (typeof showToast === 'function') showToast('История бросков очищена', 'info', { label: 'Вернуть', onClick: function() {
    Array.prototype.push.apply(arr, saved);
    _diceHistoryRefresh();
  } });
}
function _diceHistoryRefresh() {
  try { if (typeof renderDiceHistory === 'function') renderDiceHistory(); } catch (e) {}
  try { updateQuickRollStripVisibility(); } catch (e) {}
}
// ХОД-12: у каждого героя своя история бросков, до перезагрузки страницы
var _diceHistByChar = {}, _diceHistOwner = '';
function diceHistoryFor(id) {
  if (id === _diceHistOwner) return;
  _diceHistByChar[_diceHistOwner] = diceHistory;
  _diceHistOwner = id;
  diceHistory = _diceHistByChar[id] || [];
  _diceHistoryRefresh();
}
// v3.19: сброс отображённого результата (кнопка «Сброс» в шапке)
function resetDiceResult() {
  var resultBig = document.getElementById('dice-result-big');
  var resultInfo = document.getElementById('dice-result-info');
  var resultBox = document.getElementById('dice3d-result');
  var dual = document.getElementById('dice-dual-display');
  if (resultBig) resultBig.textContent = '—';
  if (resultInfo) resultInfo.textContent = 'Выберите кубик';
  if (resultBox) resultBox.classList.remove('crit-success', 'crit-fail', 'normal', 'pop');
  if (dual) dual.style.display = 'none';
  try { if (window.DiceArenaBg) window.DiceArenaBg.pulse(); } catch (e) {}
}
// UX-2: формула из основного input'а под сеткой — тонкая обёртка над общим обработчиком.
function rollCustomFormulaFromMain() {
  try { _rollFormulaFrom('dice-custom-input-main'); } catch (e) {}
}
// UX-2: быстрые вставки токенов формулы (чипы под полем) в активное/основное поле.
function diceInsertToken(token, targetId) {
  var el = document.getElementById(targetId || 'dice-custom-input-main');
  if (!el) return;
  el.value = (el.value || '') + token;
  try { el.focus(); } catch (e) {}
}
function diceFormulaBackspace(targetId) {
  var el = document.getElementById(targetId || 'dice-custom-input-main');
  if (!el) return;
  el.value = (el.value || '').slice(0, -1);
  try { el.focus(); } catch (e) {}
}
window.diceInsertToken = diceInsertToken;
window.diceFormulaBackspace = diceFormulaBackspace;
function setDiceMode(btn, mode) {
  window.__diceSelectedMode = mode;
  var seg = btn && btn.parentElement;
  if (seg) seg.querySelectorAll(".dice-mode-seg-btn").forEach(function(b){ b.classList.remove("active"); b.setAttribute("aria-checked", "false"); });
  if (btn) { btn.classList.add("active"); btn.setAttribute("aria-checked", "true"); }
  try { _paintDiceMode(); } catch (e) {}
}
function rollDiceWithSelectedMode(sides) {
  var mode = window.__diceSelectedMode || 'normal';
  rollDice(sides, mode === 'normal' ? undefined : mode);
}
function rollDice(sides, mode) {
var _logId = (window.AppLog ? AppLog.newId('roll') : null);
if (window.AppLog) AppLog.action('dice', 'бросок d' + sides + (mode ? ' (' + mode + ')' : '') + ' — старт', { sides: sides, mode: mode || 'normal' }, _logId);
// DICEFIX-2: мгновенная индикация старта. Первый бросок инициализирует DiceBox ~2с,
// без плейсхолдера клик выглядит «не сработавшим» и провоцирует повторный.
var _rbStart = $("dice-result-big");
if (_rbStart) _rbStart.textContent = "…";
var _riStart = $("dice-result-info");
if (_riStart) _riStart.textContent = "Бросок к" + sides + "…";
var _rxStart = $("dice3d-result");
if (_rxStart) _rxStart.classList.remove("crit-success", "crit-fail");
let r1 = Math.floor(Math.random() * sides) + 1;
let r2 = (mode === 'adv' || mode === 'dis') ? Math.floor(Math.random() * sides) + 1 : null;
let result, resultLabel;
if (mode === 'adv') {
  result = Math.max(r1, r2);
  resultLabel = "Преимущество: " + r1 + " и " + r2;
} else if (mode === 'dis') {
  result = Math.min(r1, r2);
  resultLabel = "Помеха: " + r1 + " и " + r2;
} else {
  result = r1;
  resultLabel = "d" + sides;
}
const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
// 3D dice animation (DICE2-3: @3d-dice/dice-box, 2d20 для adv/dis).
// callback получает (v1, v2) — реальные значения из физики. Для adv/dis
// синхронизируем оба кубика с тем, что видит пользователь на столе.
var qty = (mode === 'adv' || mode === 'dis') ? 2 : 1;
animateDice3d(sides, result, function(v1, v2) {
  if (typeof v1 === 'number' && !isNaN(v1)) {
    if (mode === 'adv') {
      r1 = v1;
      r2 = (typeof v2 === 'number' && !isNaN(v2)) ? v2 : r2;
      result = Math.max(r1, r2);
      resultLabel = "Преимущество: " + r1 + " и " + r2;
    } else if (mode === 'dis') {
      r1 = v1;
      r2 = (typeof v2 === 'number' && !isNaN(v2)) ? v2 : r2;
      result = Math.min(r1, r2);
      resultLabel = "Помеха: " + r1 + " и " + r2;
    } else {
      result = v1;
      r1 = v1;
      resultLabel = "d" + sides;
    }
  }
  var resultBig = $("dice-result-big");
  var resultInfo = $("dice-result-info");
  var resultBox = $("dice3d-result");
  // Show dual dice for adv/dis
  if (typeof showDualDice === 'function') {
    showDualDice({ mode: mode || 'normal', roll: result, r1: r1, r2: r2 });
  }
  if (resultBig) resultBig.textContent = result;
  if (window.AppLog) AppLog.action('dice', 'результат d' + sides + ' показан: ' + result, { result: result, r1: r1, r2: r2, mode: mode || 'normal' }, _logId);
  if (resultBox) {
    resultBox.classList.remove("crit-success","crit-fail","normal");
    if (sides === 20 && result === 20) {
      resultBox.classList.add("crit-success");
      if (resultInfo) resultInfo.textContent = "🎉 КРИТИЧЕСКИЙ УСПЕХ!";
      createParticles();
    } else if (sides === 20 && result === 1) {
      resultBox.classList.add("crit-fail");
      if (resultInfo) resultInfo.textContent = "💀 КРИТИЧЕСКИЙ ПРОВАЛ!";
    } else {
      resultBox.classList.add("normal");
      // v3.19: «Кубик: d20» (или с badge mode), компактнее старого «d20 · 13:46»
      if (resultInfo) {
        var modeLabel = mode === 'adv' ? ' ▲' : (mode === 'dis' ? ' ▼' : '');
        var coreLabel = mode === 'adv'
          ? 'Преим.: ' + r1 + ' и ' + r2
          : (mode === 'dis' ? 'Помеха: ' + r1 + ' и ' + r2 : 'Кубик: к' + sides + modeLabel);
        resultInfo.textContent = coreLabel;
      }
    }
    resultBox.classList.add("pop");
    setTimeout(function(){ if(resultBox) resultBox.classList.remove("pop"); }, 400);
  }
  diceHistory.unshift({ sides: sides, result: result, mode: mode || 'normal', time: timestamp, r1: r1, r2: r2, src: 'Кубы' });
  _setSettledDice(sides, (mode === 'adv' || mode === 'dis') ? [r1, r2] : [result]);
  _emitDiceRolled({ sides: sides, result: result, natural: result, mode: mode || 'normal', label: 'd' + sides });
  if (diceHistory.length > 10) diceHistory.pop();
  renderDiceHistory();
}, { qty: qty, mode: mode });
}

// ============================================================
// UX-5: универсальная «кидалка» с листа (характеристики, спасброски,
// навыки) — d20(+мод) поверх animateDice3d + общий diceHistory с подписью.
// Чистые помощники (_quickRoll*) тестируются в headless без DOM.
// ============================================================
// Натуральный бросок с учётом режима + итог с модификатором.
// adv/dis: берём больший/меньший из r1/r2; крит/провал — по НАТУРАЛЬНОМУ d20.
function _quickRollCompute(sides, mod, mode, r1, r2) {
  sides = sides || 20; mod = mod || 0;
  var natural, discarded = null;
  if ((mode === 'adv' || mode === 'dis') && typeof r2 === 'number' && !isNaN(r2)) {
    natural = (mode === 'adv') ? Math.max(r1, r2) : Math.min(r1, r2);
    discarded = (natural === r1) ? r2 : r1;
  } else {
    natural = r1;
  }
  return {
    natural: natural,
    total: natural + mod,
    discarded: discarded,
    isCrit: sides === 20 && natural === 20,
    isFail: sides === 20 && natural === 1,
    mode: (mode === 'adv' || mode === 'dis') ? mode : 'normal'
  };
}
// Подпись модификатора: «+3» / «−1» / '' (со «шпациями» для читаемости).
function _quickRollModStr(mod) {
  if (!mod) return '';
  return mod > 0 ? ' + ' + mod : ' − ' + Math.abs(mod);
}
// STYLE-8R3: единое событие о готовом броске — правый рельс показывает по нему
// число в строке. В try/catch: ошибка потребителя не должна ронять бросок.
function _emitDiceRolled(rec) {
  try { window.dispatchEvent(new CustomEvent('dice:rolled', { detail: rec })); } catch (e) {}
  try { _setDiceSettled(true); } catch (e) {}
}

// Класс «результат готов» на модалке: по нему CSS подводит осевшие кости
// к камере (как в Baldur's Gate 3). Снимается на старте следующего броска
// и при закрытии оверлея.
function _setDiceSettled(on) {
  var m = document.getElementById('dice-modal');
  if (!m) return;
  if (on && !m.classList.contains('dice-rolling')) return;
  m.classList.toggle('dice-settled', !!on);
  if (!on) _setSettledDice(null, null);
}

// Кости в 3D ложатся кучей и могут закрывать друг друга — физика на то и физика.
// После остановки выкладываем выпавшее рядом перед сценой, в порядке броска.
function _setSettledDice(sides, values) {
  var row = document.getElementById('dice-settled-row');
  if (!row) return;
  if (!values || !values.length) { row.innerHTML = ''; return; }
  var html = '';
  for (var i = 0; i < values.length; i++) {
    var v = values[i];
    if (typeof v !== 'number' || isNaN(v)) continue;
    var cls = 'dice-settled-die';
    if (sides === 20 && v === sides) cls += ' is-crit';
    else if (sides === 20 && v === 1) cls += ' is-fail';
    html += '<span class="' + cls + '" style="--d-i:' + i + '">' + v + '</span>';
  }
  row.innerHTML = html;
}

// Запись для общего diceHistory (renderDiceHistory покажет label вместо «d20»).
function _quickRollRecord(label, sides, mod, comp, r1, r2, time) {
  return {
    sides: sides, result: comp.total, mode: comp.mode, time: time,
    r1: r1, r2: r2, label: label, mod: mod, natural: comp.natural
  };
}
// Текст для #dice-result-info: «Ловкость · 17 + 3 = 20» (+ откинутый при adv/dis).
function _quickRollInfoText(label, comp, mod) {
  var modeTag = comp.mode === 'adv' ? ' ▲' : comp.mode === 'dis' ? ' ▼' : '';
  var rollPart = (comp.discarded != null) ? (comp.natural + ' (' + comp.discarded + ')') : String(comp.natural);
  var tail = (mod || comp.discarded != null) ? ' = ' + comp.total : '';
  return label + modeTag + ' · ' + rollPart + _quickRollModStr(mod) + tail;
}
// Текст тоста с эмодзи крита/провала.
function _quickRollToastText(label, comp, mod) {
  var modeTag = comp.mode === 'adv' ? ' ▲' : comp.mode === 'dis' ? ' ▼' : '';
  if (comp.isCrit) return '🎉 КРИТ! ' + label + ': ' + comp.natural + _quickRollModStr(mod) + ' = ' + comp.total;
  if (comp.isFail) return '💀 ПРОВАЛ! ' + label + ': ' + comp.natural + _quickRollModStr(mod) + ' = ' + comp.total;
  var rollPart = (comp.discarded != null) ? (comp.natural + ' (' + comp.discarded + ')') : String(comp.natural);
  return '🎲 ' + label + modeTag + ': ' + rollPart + _quickRollModStr(mod) + ' = ' + comp.total;
}
window._quickRollCompute = _quickRollCompute;
window._quickRollRecord = _quickRollRecord;

// UX-5: лента последних бросков вне модалки. _qrsDismissed — пользователь скрыл
// её крестиком (сбрасывается на новом quickRoll). Объявлено до quickRoll (var-hoist).
var _qrsDismissed = false;

// Универсальный быстрый бросок d20(+мод): открывает арену, кидает 3D, пишет
// в общий diceHistory с подписью, показывает тост. opts: {label, sides=20, mod=0, mode}.
// Где сделан бросок — вкладка персонажа; запоминается до открытия арены
var _ROLL_SRC_TABS = { sheet: 'Лист', progress: 'Развитие', spells: 'Магия', inventory: 'Сумка', notes: 'Записи', party: 'Мир', battle: 'Бой', journal: 'Журнал' };
function _rollSrc() {
  var scr = document.getElementById('screen-character');
  if (scr && scr.classList.contains('hidden')) return '';
  var t = document.querySelector('.tab-content.active');
  return t ? (_ROLL_SRC_TABS[t.id.replace('tab-', '')] || '') : '';
}
window._rollSrc = _rollSrc;
function quickRoll(opts) {
  opts = opts || {};
  var src = opts.src || _rollSrc();
  var sides = opts.sides || 20;
  var mod = opts.mod || 0;
  var mode = (opts.mode === 'adv' || opts.mode === 'dis') ? opts.mode : 'normal';
  var label = opts.label || ('d' + sides);
  // ХОД-2: после отмены к20 остаётся той же
  var step = typeof turnUndo !== "undefined" && sides === 20 ? turnUndo.last() : null;
  var tag = step && step.skill ? label : opts.attack ? "attack" : "", kept = tag && typeof turnUndo !== "undefined" ? turnUndo.d20(mode, tag) : null;
  if (step) step.skill = false;
  if (kept) label += " · кубик уже брошен";
  var openArena = opts.openArena !== false && !kept;
  if (openArena) { try { openDiceModalForRoll(); selectDie(sides); } catch (e) {} } // PLAY7-3 (PT-816): в окне — та же кость, что брошена
  _qrsDismissed = false;
  var r1 = Math.floor(Math.random() * sides) + 1;
  var r2 = (mode === 'adv' || mode === 'dis') ? Math.floor(Math.random() * sides) + 1 : null;
  if (kept) { r1 = kept.r1; r2 = kept.r2; }
  var pre = _quickRollCompute(sides, mod, mode, r1, r2);
  var qty = (mode === 'adv' || mode === 'dis') ? 2 : 1;
  var time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  var _logId = (window.AppLog ? AppLog.newId('roll') : null);
  if (window.AppLog) AppLog.action('dice', label + ' — старт (d' + sides + (mod ? (mod > 0 ? '+' : '') + mod : '') + ', ' + mode + ')', { sides: sides, mod: mod, mode: mode }, _logId);
  var _rb = $("dice-result-big"); if (_rb) _rb.textContent = '…';
  var _ri = $("dice-result-info"); if (_ri) _ri.textContent = 'Бросок ' + label + '…';
  var _rx = $("dice3d-result"); if (_rx) _rx.classList.remove('crit-success', 'crit-fail');
  var toss = kept ? function(s, n, cb) { setTimeout(turnUndo.live(cb), 30); } : animateDice3d;
  toss(sides, pre.natural, function(v1, v2) {
    var rr1 = r1, rr2 = r2;
    if (typeof v1 === 'number' && !isNaN(v1)) {
      rr1 = v1;
      if ((mode === 'adv' || mode === 'dis') && typeof v2 === 'number' && !isNaN(v2)) rr2 = v2;
    }
    var comp = _quickRollCompute(sides, mod, mode, rr1, rr2);
    if (tag && step) turnUndo.note(step, tag, { r1: rr1, r2: rr2, k2: kept ? kept.k2 : null });
    var resultBig = $("dice-result-big");
    var resultInfo = $("dice-result-info");
    var resultBox = $("dice3d-result");
    if (resultBig) resultBig.textContent = comp.total;
    if (resultBox) {
      resultBox.classList.remove('crit-success', 'crit-fail', 'normal');
      resultBox.classList.add(comp.isCrit ? 'crit-success' : comp.isFail ? 'crit-fail' : 'normal', 'pop');
      setTimeout(function() { if (resultBox) resultBox.classList.remove('pop'); }, 400);
    }
    if (resultInfo) resultInfo.textContent = _quickRollInfoText(label, comp, mod);
    if (comp.isCrit) { try { createParticles(); } catch (e) {} }
    if (typeof showDualDice === 'function') {
      try { showDualDice({ mode: mode, roll: comp.natural, r1: rr1, r2: rr2 }); } catch (e) {}
    }
    comp.r1 = rr1; comp.r2 = rr2; comp.kept = !!kept; comp.k2 = kept ? kept.k2 : null;
    if (!opts.quiet) try { showToast(_quickRollToastText(label, comp, mod), comp.isCrit ? 'success' : comp.isFail ? 'error' : 'info'); } catch (e) {}
    var rec = _quickRollRecord(label, sides, mod, comp, rr1, rr2, time);
    if (src) rec.src = src;
    diceHistory.unshift(rec);
    _setSettledDice(sides, (comp.mode === 'adv' || comp.mode === 'dis') ? [rr1, rr2] : [comp.natural]);
    _emitDiceRolled({ sides: sides, result: comp.total, natural: comp.natural, mode: comp.mode, label: label });
    if (diceHistory.length > 10) diceHistory.pop();
    try { renderDiceHistory(); } catch (e) {}
      try { renderQuickRollStrip(); } catch (e) {}
    if (window.AppLog) AppLog.action('dice', label + ' = ' + comp.total + (comp.isCrit ? ' (крит)' : comp.isFail ? ' (провал)' : ''), { total: comp.total, natural: comp.natural }, _logId);
    // FIN-7: колбэк с готовым результатом (после записи в историю). Изолирован
    // в try/catch — ошибка потребителя (напр. спасбросок концентрации) не должна
    // ронять отрисовку броска.
    if (typeof opts.onResult === 'function') { try { opts.onResult(comp); } catch (e) {} }
  }, { qty: qty, mode: mode });
}
window.quickRoll = quickRoll;

// UX-5: рендер чипов ленты из общего diceHistory (последние 4 броска).
function renderQuickRollStrip() {
  var list = document.getElementById('qrs-list');
  if (!list) return;
  var hist = (Array.isArray(window.diceHistory) ? window.diceHistory : (typeof diceHistory !== 'undefined' ? diceHistory : []));
  var items = hist.slice(0, 4);
  if (!items.length) { list.innerHTML = ''; return; }
  list.innerHTML = items.map(function(r) {
    var modeTag = r.mode === 'adv' ? '▲' : r.mode === 'dis' ? '▼' : '';
    var lbl = r.label ? r.label : (r.mode === 'custom' ? (r.formula || 'формула') : ('d' + r.sides));
    var critCls = '';
    if (r.sides === 20 && r.mode !== 'custom') {
      var nat = (typeof r.natural === 'number') ? r.natural : (r.result - (r.mod || 0));
      if (nat === 20) critCls = ' qrs-crit';
      else if (nat === 1) critCls = ' qrs-fail';
    }
    return '<button type="button" class="qrs-chip' + critCls + '" onclick="openDiceRollHistory()" title="Открыть историю бросков">' +
             '<span class="qrs-chip-label">' + escapeHtml(lbl) + (modeTag ? ' ' + modeTag : '') +
               (r.src ? '<small class="qrs-chip-src">' + escapeHtml(r.src) + '</small>' : '') + '</span>' +
             '<span class="qrs-chip-val">' + escapeHtml(String(r.result)) + '</span>' +
           '</button>';
  }).join('');
}
// Показ/скрытие ленты: видна только когда модалка закрыта, есть история и не скрыта вручную.
function updateQuickRollStripVisibility() {
  var strip = document.getElementById('quick-roll-strip');
  if (!strip) return;
  var hist = (Array.isArray(window.diceHistory) ? window.diceHistory : (typeof diceHistory !== 'undefined' ? diceHistory : []));
  var show = !_diceModalActive() && !_qrsDismissed && hist.length > 0;
  document.body.classList.toggle('qrs-on', show);
  if (show) {
    renderQuickRollStrip();
    strip.hidden = false;
    void strip.offsetWidth; // форс reflow → CSS-переход opacity 0→1 (надёжнее rAF в фоне)
    strip.classList.add('qrs-visible');
  } else {
    strip.classList.remove('qrs-visible');
    setTimeout(function() { if (strip && !strip.classList.contains('qrs-visible')) strip.hidden = true; }, 260);
  }
}
function dismissQuickRollStrip() {
  _qrsDismissed = true;
  updateQuickRollStripVisibility();
}
// Тап по чипу ленты — открыть модалку и поповер истории.
function openDiceRollHistory() {
  try { openDiceModal(); closeDicePopovers(); toggleDicePopover('history'); } catch (e) {}
}
window.renderQuickRollStrip = renderQuickRollStrip;
window.updateQuickRollStripVisibility = updateQuickRollStripVisibility;
window.dismissQuickRollStrip = dismissQuickRollStrip;
window.openDiceRollHistory = openDiceRollHistory;

// [DICE2-4] legacy DICE_3D / POLY_GEOM / FACE_ORIENTATIONS / diceFaceColor /
// drawDiceSVG / buildDiceMesh / _computePolyOrientations / getFinalOrientation
// удалены — рендер теперь полностью выполняется @3d-dice/dice-box через animateDice3d() ниже.

function drawDiceSVG() { /* DICE2-4: no-op (совместимость с app-combat.js/app-inventory.js) */ }

// ============================================================
// DICE2-2: интеграция @3d-dice/dice-box (WebGL 3D-кубики)
// ============================================================
// Инициализация DiceBox ленивая (при первом броске), чтобы не грузить
// Babylon+Ammo на старте приложения. Экземпляр хранится в _diceBoxInstance.
var _diceBoxInstance = null;
var _diceBoxInitPromise = null;
// Счётчик подряд идущих soft-таймаутов. Сбрасывается на успешном резолве roll().
// Инстанс DiceBox убиваем только после 3-х подряд — иначе можно случайно
// прибить живой box на медленном броске и оставить пустой стол.
var _diceBoxConsecutiveTimeouts = 0;
// DICEFIX-1: текущий незавершённый 3D-бросок ({done, sides, result, callback, timer}).
// Библиотека не умеет параллельные roll() — roll() внутри делает clear() и стирает
// коллекцию предыдущего броска, его завершение уже никогда не репортится. Поэтому
// в полёте максимум один бросок: новый мгновенно финализирует старый.
var _dice3dActiveRoll = null;

function _waitDiceBoxModule() {
  if (typeof window.DiceBox === 'function') return Promise.resolve();
  if (typeof window.ensureDiceBox === 'function') return window.ensureDiceBox();
  return new Promise(function(resolve) {
    var onReady = function() {
      window.removeEventListener('dicebox:ready', onReady);
      resolve();
    };
    window.addEventListener('dicebox:ready', onReady);
    // На случай если событие уже отстрелило до подписки
    if (typeof window.DiceBox === 'function') {
      window.removeEventListener('dicebox:ready', onReady);
      resolve();
    }
  });
}

// DICE2-5: тема кубиков. Приоритет: пользовательский diceColor (localStorage) →
// --accent → fallback. Изменение цвета применяется к новым броскам сразу.
// AUD-2 (W7): ключи костей с префиксом dnd_; старый ключ без префикса переносится
function _diceLsGet(name) {
  var v = localStorage.getItem('dnd_' + name);
  if (v === null) {
    v = localStorage.getItem(name);
    if (v !== null) { localStorage.setItem('dnd_' + name, v); localStorage.removeItem(name); }
  }
  return v;
}
function _getAccentColor() {
  try {
    var custom = _diceLsGet('diceColor');
    if (custom && /^#[0-9a-f]{6}$/i.test(custom)) return custom;
  } catch (e) {}
  try {
    var v = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    if (v && /^#[0-9a-f]{3,8}$/i.test(v)) return v;
  } catch (e) {}
  return '#d4a843';
}

var DICE_THEMES = ['steel','rock','wooden','smooth','bone','obsidian','bronze'];
// Все темы — запечённые текстуры (материал «standard»), themeColor движок не применяет
var DICE_THEME_COLORS = {
  steel: '#c0c5ca',
  rock: '#b7aca1',
  wooden: '#b78a55',
  smooth: '#3a6ea5',
  bone: '#d8cbb0',
  obsidian: '#2a2a33',
  bronze: '#a07a3c'
};
function _getDiceTheme() {
  try {
    var t = _diceLsGet('diceTheme');
    if (t && DICE_THEMES.indexOf(t) !== -1) return t;
  } catch (e) {}
  return _diceGotDefault() ? 'rock' : 'steel';
}
// ГОТ-6: в «Готике», пока тема кубиков не выбрана, — матовая слоновая кость
function _diceGotDefault() {
  var t = null;
  try { t = _diceLsGet('diceTheme'); } catch (e) {}
  return !t && document.documentElement.hasAttribute('data-got');
}
function _getDiceThemeColor() {
  if (_diceImgSet(_getDiceTheme()) !== _getDiceTheme()) return document.documentElement.getAttribute('data-theme') === 'light' ? '#6e5a42' : '#d8cbb0';
  return DICE_THEME_COLORS[_getDiceTheme()] || '#c0c5ca';
}
function setDiceTheme(name) {
  if (DICE_THEMES.indexOf(name) === -1) return;
  try { localStorage.setItem('dnd_diceTheme', name); localStorage.removeItem('diceTheme'); } catch (e) {}
  _syncDiceThemeButtons();
  _paintDiceSet(true);
  if (_diceBoxInstance) _diceBoxInstance.updateConfig({ theme: _diceImgSet(name), themeColor: _getDiceThemeColor() });
}
function _syncDiceThemeButtons() {
  var active = _getDiceTheme();
  document.querySelectorAll('[data-dice-theme]').forEach(function(b) {
    b.classList.toggle('is-active', b.getAttribute('data-dice-theme') === active);
    b.setAttribute('aria-pressed', String(b.getAttribute('data-dice-theme') === active));
  });
}
document.addEventListener('DOMContentLoaded', _syncDiceThemeButtons);

// Звуки кубов — нарезка живой записи: кости на деревянном столе (assets/dice-sounds/SOURCES.md).
// Стук идёт по настоящим ударам кости: vendor/dice-box/world.onscreen.js на каждом кадре
// физики зовёт _diceTrackImpact. Файл грузится только при включённом звуке.
// Уровень в dnd_diceSound: '0' выкл (по умолчанию), 'low', '1' — обычно, 'high'.
var DICE_SOUND_LEVELS = { '0': 0, 'low': 0.35, '1': 0.7, 'high': 1.25 };
// Куски hits.wav, [начало, длина] в секундах: land — падение с дробью отскоков, hard — одиночный удар, roll — перекат.
var DICE_SOUND_URL = 'assets/dice-sounds/hits.wav';
var DICE_SOUND_CLIPS = {
  hard: [[0, 0.049], [0.059, 0.077], [0.146, 0.065], [0.221, 0.07], [0.301, 0.064], [0.375, 0.06], [0.445, 0.049]],
  roll: [[0.504, 0.061], [0.575, 0.073], [0.658, 0.109], [0.777, 0.119], [0.906, 0.094], [1.01, 0.129], [1.149, 0.119], [1.278, 0.149], [1.437, 0.059], [1.506, 0.094]],
  land: [[1.61, 0.299], [1.919, 0.259], [2.188, 0.359], [2.557, 0.309], [2.876, 0.349], [3.235, 0.369], [3.614, 0.399]]
};
// Крупная кость звучит ниже мелкой.
var DICE_SOUND_PITCH = { 2: 1.3, 4: 1.1, 6: 1.05, 8: 1.03, 10: 1, 12: 0.96, 20: 0.92, 100: 0.92 };
var _diceSoundSides = 20;
var _diceSoundLast = {};
var _diceAudio = null; // { ctx, out, buf, wait: [функции до загрузки файла] }
function _getDiceSoundLevel() {
  try {
    var v = _diceLsGet('diceSound');
    if (v && DICE_SOUND_LEVELS.hasOwnProperty(v)) return v;
  } catch (e) {}
  return '0';
}
function _getDiceSound() { return _getDiceSoundLevel() !== '0'; }
function setDiceSound(level) {
  if (!DICE_SOUND_LEVELS.hasOwnProperty(level)) return;
  try { localStorage.setItem('dnd_diceSound', level); localStorage.removeItem('diceSound'); } catch (e) {}
  _syncDiceSoundButtons();
  _playDiceKnocks();
}
function _syncDiceSoundButtons() {
  var level = _getDiceSoundLevel();
  document.querySelectorAll('[data-dice-sound]').forEach(function(b) {
    b.classList.toggle('is-active', b.getAttribute('data-dice-sound') === level);
  });
}
document.addEventListener('DOMContentLoaded', _syncDiceSoundButtons);
// Контекст создаётся только при включённом звуке; вызывать из нажатия — иначе браузер держит его на паузе.
function _diceAudioOn() {
  if (!_getDiceSound()) return null;
  try {
    if (!_diceAudio) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      var ctx = new AC();
      var out = ctx.createGain();
      var comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      // тело столешницы: в записи микрофон у костей, низа почти нет
      var body = ctx.createBiquadFilter();
      body.type = 'lowshelf';
      body.frequency.value = 260;
      body.gain.value = 6;
      out.connect(body);
      body.connect(comp);
      // тихий отзвук комнаты поверх сухой записи
      var room = ctx.createConvolver(), wet = ctx.createGain();
      room.buffer = _diceRoomBuffer(ctx);
      wet.gain.value = 0.3;
      body.connect(room);
      room.connect(wet);
      wet.connect(comp);
      comp.connect(ctx.destination);
      _diceAudio = { ctx: ctx, out: out, buf: null, wait: [] };
      _loadDiceSound(_diceAudio);
    }
    _diceAudio.out.gain.value = DICE_SOUND_LEVELS[_getDiceSoundLevel()];
    if (_diceAudio.ctx.state !== 'running') {
      var p = _diceAudio.ctx.resume();
      if (p && typeof p.catch === 'function') p.catch(function() {});
    }
    return _diceAudio;
  } catch (e) { return null; }
}
function _diceRoomBuffer(ctx) {
  var sr = ctx.sampleRate, n = Math.floor(sr * 0.3);
  var buf = ctx.createBuffer(2, n, sr);
  for (var ch = 0; ch < 2; ch++) {
    var d = buf.getChannelData(ch), lp = 0;
    for (var i = Math.floor(sr * 0.006); i < n; i++) {
      lp += 0.3 * ((Math.random() * 2 - 1) - lp);
      d[i] = lp * Math.exp(-i / (sr * 0.055));
    }
  }
  return buf;
}
function _loadDiceSound(a) {
  fetch(DICE_SOUND_URL).then(function(r) {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.arrayBuffer();
  }).then(function(data) {
    return new Promise(function(ok, fail) { a.ctx.decodeAudioData(data, ok, fail); });
  }).then(function(buf) {
    a.buf = buf;
    a.wait.splice(0).forEach(function(f) { f(); });
  }).catch(function() { if (_diceAudio === a) _diceAudio = null; }); // следующий бросок попробует снова
}
// pan −1…1: где кость на столе
function _playDiceClip(kind, gain, cutoff, pan) {
  var a = _diceAudioOn();
  if (!a || !a.buf) return;
  try {
    var set = DICE_SOUND_CLIPS[kind];
    var n = Math.floor(Math.random() * (set.length - 1));
    if (n >= _diceSoundLast[kind]) n++; // один и тот же кусок дважды подряд не звучит
    _diceSoundLast[kind] = n;
    var clip = set[n];
    var src = a.ctx.createBufferSource(), lp = a.ctx.createBiquadFilter(), g = a.ctx.createGain();
    src.buffer = a.buf;
    src.playbackRate.value = (DICE_SOUND_PITCH[_diceSoundSides] || 1) * (0.96 + Math.random() * 0.08);
    lp.type = 'lowpass';
    lp.frequency.value = cutoff;
    g.gain.value = gain;
    src.connect(lp);
    lp.connect(g);
    var last = g;
    if (pan && a.ctx.createStereoPanner) {
      last = a.ctx.createStereoPanner();
      last.pan.value = Math.max(-0.6, Math.min(0.6, pan));
      g.connect(last);
    }
    last.connect(a.out);
    src.start(0, clip[0], clip[1]);
  } catch (e) {}
}
// strength 0…1: слабый удар тише и глуше
function _playDiceHit(strength, first, pan) {
  var s = Math.max(0, Math.min(1, strength));
  _playDiceClip(first ? 'land' : s > 0.35 ? 'hard' : 'roll', Math.pow(s, 0.45) * (first ? 1 : 0.8), 5000 + 13000 * s, pan);
}
// Бросок целиком — там, где физики нет: плоский кубик и проба в настройках.
function _playDiceKnocks() {
  var a = _diceAudioOn();
  if (!a) return;
  if (a.buf) _playDiceClip('land', 0.9, 18000);
  else a.wait = [function() { _playDiceClip('land', 0.9, 18000); }];
}
// Чистая функция: сила удара (0…1) по двум соседним кадрам физики, 0 — удара нет.
// st — память одной кости, now — мс, x/y/z — её положение (y — высота).
function _diceImpact(st, now, x, y, z) {
  var dt = (now - st.t) / 1000, hit = 0;
  if (st.t !== undefined && dt <= 0) return 0;
  if (st.t === undefined || dt > 0.25) {
    st.fall = st.vx = st.vz = 0;
  } else {
    dt = Math.max(dt, 0.008);
    var vx = (x - st.x) / dt, vy = (y - st.y) / dt, vz = (z - st.z) / dt;
    var was = Math.sqrt(st.vx * st.vx + st.vz * st.vz), is = Math.sqrt(vx * vx + vz * vz);
    st.fall = Math.min(st.fall, vy);
    // падение погашено у стола
    if (st.fall < -0.2 && vy > st.fall * 0.5 && y < 2) { hit = -st.fall / 12; st.fall = 0; }
    // резкая смена направления — борт или другая кость
    else if (was > 1 && is > 0.5 && (st.vx * vx + st.vz * vz) / (was * is) < 0.85) hit = Math.min(0.6, was / 14);
    st.vx = vx;
    st.vz = vz;
  }
  st.t = now; st.x = x; st.y = y; st.z = z;
  if (!hit || now - (st.last || -1e9) < 55) return 0;
  st.last = now;
  return Math.min(1, hit);
}
var _diceTracks = {};
window._diceTrackImpact = function(id, x, y, z) {
  if (!_getDiceSound()) return;
  var st = _diceTracks[id] || (_diceTracks[id] = {}), now = performance.now();
  var s = _diceImpact(st, now, x, y, z);
  // дробь падения уже содержит мелкие отскоки — слабые удары под ней не дублируем
  if (!s || (st.landed && now - st.landed < 200 && s < 0.35)) return;
  var first = !st.landed && s > 0.35 && y < 2;
  if (first) st.landed = now;
  _playDiceHit(s, first, x / 10);
};

// UX-3: вариант фона арены (cosmos/aurora/starfield), персист рядом с diceTheme.
var DICE_BGS = ['cosmos', 'aurora', 'starfield'];
function _getDiceBg() {
  try {
    var b = _diceLsGet('diceBg');
    if (b && DICE_BGS.indexOf(b) !== -1) return b;
  } catch (e) {}
  return 'cosmos';
}
function setDiceBg(name) {
  if (DICE_BGS.indexOf(name) === -1) return;
  try { localStorage.setItem('dnd_diceBg', name); localStorage.removeItem('diceBg'); } catch (e) {}
  _syncDiceBgButtons();
  try { if (window.DiceArenaBg && DiceArenaBg.setVariant) DiceArenaBg.setVariant(name); } catch (e) {}
}
function _syncDiceBgButtons() {
  var active = _getDiceBg();
  document.querySelectorAll('[data-dice-bg]').forEach(function(b) {
    b.classList.toggle('is-active', b.getAttribute('data-dice-bg') === active);
  });
}
document.addEventListener('DOMContentLoaded', _syncDiceBgButtons);

// FIN-11: диагностические логи дайса шумели в консоли прода. Прячем за флаг —
// window.DND_DEBUG или localStorage 'dnd_debug_dice'==='1' (для отладки бросков).
function _diceDbg() {
  try { return !!window.DND_DEBUG || localStorage.getItem('dnd_debug_dice') === '1'; }
  catch (e) { return false; }
}

// Выравнивает буфер WebGL под видимый размер холста. Размер на экране 0×0 (модалка
// скрыта) не трогаем. dice-box пересчитывает сцену только по событию resize окна.
function _fitDiceCanvas(box) {
  try {
    var cv = box && box.canvas;
    if (!cv || !cv.clientWidth || !cv.clientHeight) return;
    if (cv.width === cv.clientWidth && cv.height === cv.clientHeight) return;
    window.dispatchEvent(new Event('resize'));
  } catch (e) {}
}

function _initDiceBox() {
  if (_diceBoxInstance) {
    // Recovery: если canvas DiceBox был удалён из DOM (напр. прошлый 2D-fallback
    // когда-то делал innerHTML='') — инстанс мёртв, onRollComplete не сработает.
    // Сбрасываем и пересоздаём, иначе все 3D-броски залипают в 2D навсегда.
    var _cv = _diceBoxInstance.canvas;
    var _cont = document.getElementById('dsvg-container');
    if (_cv && _cont && _cv.isConnected && _cont.contains(_cv)) {
      return Promise.resolve(_diceBoxInstance);
    }
    _diceBoxInstance = null;
    _diceBoxInitPromise = null;
  }
  if (_diceBoxInitPromise) return _diceBoxInitPromise;

  _diceBoxInitPromise = (async function() {
    await _waitDiceBoxModule();
    // assetPath строим от каталога приложения — корректно работает и в корне домена,
    // и в подпапке (GitHub Pages). В dice-box путь собирается как origin+assetPath.
    var basePath = location.pathname.replace(/[^/]*$/, '');
    // PERF: на слабой машине тени — самая дорогая часть кадра WebGL (второй проход
    // сцены в shadow map). Тариф берём у арены (DiceArenaBg.isLowFx): слабое железо
    // определяется до первого броска, адаптивная деградация — после.
    var _lowFx = false;
    try { _lowFx = !!(window.DiceArenaBg && DiceArenaBg.isLowFx && DiceArenaBg.isLowFx()); } catch (e) {}
    var box = new window.DiceBox({
      container: '#dsvg-container',
      assetPath: basePath + 'vendor/dice-box/assets/',
      origin: location.origin,
      theme: _diceImgSet(_getDiceTheme()),
      themeColor: _getDiceThemeColor(),
      // Поле арены расширено до 560px, но при scale 16 кость всё равно занимала
      // полэкрана. Подлёт по готовому результату (.dice-settled) возвращает ей размер.
      scale: 5,
      // Кости спавнятся через setTimeout(i * config.delay) — при дефолтных 10мс
      // вторая появлялась практически в той же точке и кости пронизывали друг друга
      // (видно на преимуществе/помехе). Разносим броски во времени.
      delay: 240,
      // FB-7: физика в ОСНОВНОМ потоке (не OffscreenCanvas-воркер). Дефолтный
      // offscreen-воркер на части окружений (напр. GitHub Pages) не рапортует
      // оседание костей → onRollComplete не зовётся → таймаут 10с на КАЖДЫЙ бросок
      // (видно в логах прода). onscreen-режим (world.onscreen.js) надёжнее.
      offscreen: false,
      enableShadows: !_lowFx,
      shadowTransparency: 0.7,
      lightIntensity: 1
    });
    await box.init();
    _diceBoxInstance = box;
    // FIX: после init() canvas может остаться 300×150 если контейнер ещё
    // не имел размера. resizeWorld() регистрирует resize listener — сами
    // триггерим его, чтобы внутренний WebGL-буфер выровнялся под container.
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    // Если контейнер в момент init всё ещё свёрнут (модалка/оверлей в CSS-переходе)
    // — буфер остаётся 0×0 и кость будет невидима. Повторяем ресайз после
    // завершения переходов (~320мс), когда размеры уже настоящие.
    setTimeout(function () { _fitDiceCanvas(box); }, 320);
    try { if (_diceDbg()) console.log('[DiceBox] init OK', { buf: (box.canvas ? box.canvas.width + 'x' + box.canvas.height : 'none'), css: (box.canvas ? box.canvas.clientWidth + 'x' + box.canvas.clientHeight : 'none'), theme: _getDiceTheme() }); } catch (e) {}
    // Обработчик потери WebGL-контекста: типичная причина «после N бросков 3D
    // ломается» — драйвер/браузер дропают контекст. Помечаем инстанс на
    // пересоздание, следующий _initDiceBox() поднимет чистый.
    try {
      if (box.canvas && !box.canvas.__lossHandlerAttached) {
        box.canvas.__lossHandlerAttached = true;
        box.canvas.addEventListener('webglcontextlost', function(e) {
          try { e.preventDefault(); } catch(_){}
          console.warn('[DiceBox] WebGL context lost — пересоздаём инстанс');
          try { if (box.canvas && box.canvas.parentNode) box.canvas.parentNode.removeChild(box.canvas); } catch(_){}
          _diceBoxInstance = null;
          _diceBoxInitPromise = null;
        }, { once: true });
      }
    } catch (e) {}
    return box;
  })().catch(function(err) {
    console.error('[DiceBox] Ошибка инициализации:', err);
    _diceBoxInitPromise = null;
    throw err;
  });
  return _diceBoxInitPromise;
}

// Значение кости от dice-box, если оно возможно для её граней (1…N; у d100 — 0…100),
// иначе undefined.
function _diceFaceValue(r, sides) {
  var v = r && r.value;
  var s = (r && typeof r.sides === 'number') ? r.sides : sides;
  if (typeof v !== 'number' || v % 1 !== 0) return undefined;
  if (s === 100) return (v >= 0 && v <= 100) ? v : undefined;
  return (v >= 1 && (!(s > 0) || v <= s)) ? v : undefined;
}
window._diceFaceValue = _diceFaceValue;

// Кость, которой нет в dice-box (к3, к7…), катится на настоящей: sides — что лежит на столе,
// k — сколько её граней приходится на одну нужную (к3 на к6: 1–2 → 1). Грань больше N*k
// не в счёт (к7 на к8: выпала 8). Больше к100 кости нет — null.
var DICE_BOX_SIDES = [4, 6, 8, 10, 12, 20, 100];
function _dieProxy(n) {
  if (!(n > 1) || n > 100) return null;
  var i, s;
  for (i = 0; i < DICE_BOX_SIDES.length; i++) {
    s = DICE_BOX_SIDES[i];
    if (s % n === 0) return { sides: s, k: s / n };
  }
  for (i = 0; DICE_BOX_SIDES[i] < n; i++) {}
  s = DICE_BOX_SIDES[i];
  return { sides: s, k: Math.floor(s / n) };
}
// Значение к-n по кости со стола; undefined — грань не распознана или нужен переброс.
function _dieProxyValue(r, n) {
  if (DICE_BOX_SIDES.indexOf(n) !== -1) return _diceFaceValue(r, n);
  var p = _dieProxy(n), v = p ? _diceFaceValue(r, p.sides) : undefined;
  return (v >= 1 && v <= n * p.k) ? Math.ceil(v / p.k) : undefined;
}

function _finishActiveRoll() {
  if (_dice3dActiveRoll && !_dice3dActiveRoll.done) {
    var prev = _dice3dActiveRoll;
    prev.done = true;
    clearTimeout(prev.timer);
    try { if (_diceDbg()) console.log('[DiceBox] бросок прерван новым (sides=' + prev.sides + ')'); } catch (e) {}
    _applyDiceCritGlow(prev.sides, prev.result);
    try { prev.callback(); } catch (e) {}
  }
}

// Монета (к2): в dice-box такой кости нет, поэтому полёт — кадры рендера assets/dice/coin-spin.webp
// (24 штуки через 15°, сетка 6×4; 0 — дракон, «2»; 12 — череп, «1»), в покое — coin-1/coin-2.webp;
// когда монет несколько — ещё coin-1b…2c.webp, та же монета под другим углом.
// alone — в броске только монеты; иначе они ложатся сбоку от 3D-костей.
var COIN_MAX = 10;
var _coinRun = null;
function _coinModal(on) {
  var m = document.getElementById('dice-modal');
  if (m) m.classList.toggle('dice-coin', !!on);
}
// Новый бросок поверх летящей монеты: прежний сразу отдаёт свой результат.
function _coinClear() {
  var run = _coinRun;
  _coinRun = null;
  _coinModal(false);
  document.querySelectorAll('.coin-layer').forEach(function(el) { el.remove(); });
  if (run && !run.done) { run.done = true; try { run.callback(); } catch (e) {} }
}
// Подскок, два отскока, покой: [длительность мс, высота, угол в начале, угол в конце]
var COIN_PHASES = [[1050, 1, -1440, -26], [260, 0.2, -26, 14], [170, 0.06, 14, -7], [130, 0, -7, 0]];
function _coinPose(t) {
  for (var i = 0; i < COIN_PHASES.length; i++) {
    var p = COIN_PHASES[i];
    if (t < p[0]) {
      var u = Math.max(0, t / p[0]);
      return { z: p[1] * 4 * u * (1 - u), a: p[2] + (p[3] - p[2]) * (i ? u : u * (1.35 - 0.35 * u)), phase: i, x: i ? 0 : 1 - u };
    }
    t -= p[0];
  }
  return { z: 0, a: 0, phase: COIN_PHASES.length, x: 0 };
}
function _coinToss(values, alone, callback) {
  var box = document.getElementById('dsvg-container');
  var run = { done: false, callback: callback || function() {} };
  _coinRun = run;
  var end = function() { if (run.done) return; run.done = true; try { run.callback(); } catch (e) {} };
  _coinModal(alone);
  if (!box) { end(); return; }
  box.querySelectorAll('.dice2d-svg').forEach(function(el) { el.remove(); });
  var shown = values.slice(0, COIN_MAX);
  var layer = document.createElement('div');
  layer.className = 'coin-layer' + (alone ? '' : ' is-side');
  layer.setAttribute('data-n', shown.length > 3 ? 'many' : shown.length > 1 ? 'few' : 'one');
  // одиночная — крупный кадр; в россыпи у каждой свой поворот, сдвиг и высота полёта
  var looks = shown.map(function(v, i) {
    var k = shown.length > 1 ? (i + Math.floor(Math.random() * 2)) % 3 : 0;
    var r = function(a) { return shown.length > 1 ? (Math.random() * 2 - 1) * a : 0; };
    return { src: 'assets/dice/coin-' + (v === 2 ? 2 : 1) + ['', 'b', 'c'][k] + '.webp', yaw: [0, -25, 25][k], x: r(6), y: r(8), h: 1 + r(0.14) };
  });
  layer.innerHTML = looks.map(function(l) {
    return '<span class="coin" style="translate:' + l.x + '% ' + l.y + '%"><i class="coin-shadow"></i><i class="coin-spin"></i><i class="coin-still" style="background-image:url(' + l.src + ')"></i></span>';
  }).join('');
  box.appendChild(layer);
  var coins = Array.prototype.slice.call(layer.children);
  if (prefersReducedMotion()) {
    coins.forEach(function(c) { c.classList.add('is-still'); });
    _playDiceKnocks();
    setTimeout(end, 30);
    return;
  }
  var started = false;
  var start = function() {
    if (started || _coinRun !== run) return;
    started = true;
    layer.classList.add('is-on');
    var t0 = performance.now(), landed = 0;
    var tick = function(now) {
      if (_coinRun !== run) return;
      var left = 0;
      coins.forEach(function(c, i) {
        var p = _coinPose(now - t0 - i * 90);
        var f = ((Math.round((p.a + (shown[i] === 2 ? 0 : 180)) / 15) % 24) + 24) % 24, z = p.z * looks[i].h;
        c.children[0].style.transform = 'translate(' + (z * 26 - p.x * 40) + '%,' + (z * 18 + p.x * 30) + '%) scale(' + (1 + z * 0.25) + ')';
        c.children[0].style.opacity = 1 - p.z * 0.7;
        c.children[1].style.backgroundPosition = (f % 6) * 20 + '% ' + Math.floor(f / 6) * 100 / 3 + '%';
        c.children[1].style.transform = 'translate(' + (-p.x * 40) + '%,' + (p.x * 30 - z * 46) + '%) scale(' + (1 + z * 0.35) + ') rotate(' + looks[i].yaw + 'deg)';
        c.children[1].style.opacity = Math.min(1, Math.max(0, (now - t0 - i * 90) / 90));
        if (p.phase > 0 && landed === i) { landed++; if (i < 3) _playDiceKnocks(); }
        if (p.phase >= COIN_PHASES.length) c.classList.add('is-still'); else left++;
      });
      if (left) requestAnimationFrame(tick); else end();
    };
    requestAnimationFrame(tick);
  };
  // кадры ещё не в кеше — ждём их, но не дольше полутора секунд
  var wait = 1 + shown.length, one = function() { if (!--wait) start(); };
  ['assets/dice/coin-spin.webp'].concat(looks.map(function(l) { return l.src; })).forEach(function(src) {
    var img = new Image();
    img.onload = img.onerror = one;
    img.src = src;
  });
  setTimeout(start, 1500);
  // вкладка в фоне: кадры стоят, а результат нужен
  setTimeout(end, 5000 + shown.length * 90);
}

// DICE2-3: callback принимает (actualValue, actualValue2) — второе значение не-undefined
// только при qty=2 (adv/dis). UI синхронизирует оба числа с физикой.
// dice-box поддерживает d4/d6/d8/d10/d12/d20/d100. В notation указываем qty×sides.
//
// FALLBACK-СТРАТЕГИЯ:
// 1. Если prefers-reduced-motion → callback() мгновенно
// 2. Если window.DiceBox недоступен (file:// без HTTP-сервера) или init() упал →
//    animateDice2d() — SVG-анимация подбрасывания. Это РЕАЛЬНЫЙ fallback (3D нет).
// 3. Если 3D-инстанс есть, но физика подвисла >8с (типично: потерянный WebGL-контекст
//    или зависший Babylon worker после нескольких бросков) → НЕ показываем плоский
//    2D-кубик (визуально хуже + сбивает с толку «было 3D — стало плоско»). Просто
//    отдаём precomputed-результат в UI и форсим пересоздание DiceBox к следующему
//    броску — так деградация не накапливается.
function animateDice3d(sides, result, callback, opts) {
  if (typeof turnUndo !== "undefined") callback = turnUndo.live(callback); // ХОД-2: бросок отменённого действия молчит
  var qty = (opts && opts.qty) ? opts.qty : 1;
  var reduced = prefersReducedMotion();
  _coinClear();
  _diceAskClear();
  // UX-3: открыть полноэкранный оверлей с броском (телефон и ПК)
  try { _setDiceSettled(false); } catch (e) {}
  _diceTracks = {};
  var proxy = _dieProxy(sides);
  _diceSoundSides = proxy ? proxy.sides : sides;
  _diceAudioOn();
  try { showDiceRollOverlay(); } catch (e) {}
  // v3.17: импульс космо-арены (shockwave + ускорение орбит на 1с)
  try { if (window.DiceArenaBg) window.DiceArenaBg.pulse(); } catch (e) {}
  if (sides === 2) {
    _finishActiveRoll();
    if (_diceBoxInstance && typeof _diceBoxInstance.hide === 'function') { try { _diceBoxInstance.hide(); } catch (e) {} }
    _coinToss((opts && opts.coins) || [result], true, callback);
    return;
  }
  // к200 и подобные: такой кости нет и подменить нечем — сразу результат
  if (!proxy && !(opts && opts.groups && opts.groups.length)) {
    _finishActiveRoll();
    if (_diceBoxInstance && typeof _diceBoxInstance.hide === 'function') { try { _diceBoxInstance.hide(); } catch (e) {} }
    if (opts && opts.coins && opts.coins.length) { _coinToss(opts.coins, true, callback); return; }
    _playDiceKnocks();
    setTimeout(function() { callback(); }, 30);
    return;
  }
  if (opts && opts.coins && opts.coins.length) _coinToss(opts.coins, false);
  if (reduced) {
    _playDiceKnocks();
    setTimeout(function() { callback(); }, 30);
    return;
  }
  // Если 3D-модуль вообще не загружен (file:// без HTTP-сервера) — сразу 2D-fallback
  // PERF-5: модуль ленивый — первый бросок ждёт его (_initDiceBox), но не дольше 4 с
  var lateBox = typeof window.DiceBox !== 'function';
  if (lateBox && (typeof window.ensureDiceBox !== 'function' || location.protocol === 'file:')) {
    animateDice2d(sides, result, callback, opts);
    return;
  }
  // DICEFIX-1: interrupt-семантика. Новый бросок, пока предыдущий ещё катится,
  // мгновенно финализирует его precomputed-результатом (callback без аргументов —
  // rollDice() оставит свои r1/r2). Ждать смысла нет: roll() библиотеки всё равно
  // сотрёт и кость, и коллекцию предыдущего, результата от физики уже не будет.
  _finishActiveRoll();
  var roll = { done: false, sides: sides, result: result, callback: callback, timer: null };
  _dice3dActiveRoll = roll;
  // soft-таймаут: физика обычно укладывается в 3-5с, но иногда d20 катится до 9-10с
  // (отскоки от стенок, баланс на ребре). НЕ показываем 2D-кубик и НЕ удаляем canvas:
  // кость может ещё доехать сама и появится на столе. Просто отдаём precomputed-
  // результат в UI и считаем подряд идущие таймауты — только после 3-х подряд
  // действительно убиваем инстанс (значит box реально мёртв: зомби-worker и т.п.).
  roll.timer = setTimeout(function() {
    if (roll.done) return;
    roll.done = true;
    // clear()/пересоздание — только если бросок всё ещё текущий: иначе можно стереть
    // кость уже катящегося следующего броска и получить каскад таймаутов.
    if (_dice3dActiveRoll === roll) {
      _dice3dActiveRoll = null;
      _diceBoxConsecutiveTimeouts++;
      if (_diceBoxConsecutiveTimeouts >= 3) {
        console.warn('[DiceBox] 3 таймаута подряд — пересоздаём инстанс');
        _diceBoxConsecutiveTimeouts = 0;
        try {
          var oldCv = _diceBoxInstance && _diceBoxInstance.canvas;
          if (oldCv && oldCv.parentNode) oldCv.parentNode.removeChild(oldCv);
        } catch (e) {}
        _diceBoxInstance = null;
        _diceBoxInitPromise = null;
      } else {
        // Буфер WebGL 0×0 = сцена создана при свёрнутом контейнере или после потери
        // контекста: кость гарантированно невидима, «доедет» ей некуда. Ждать
        // 3 таймаута бессмысленно — пересоздаём инстанс сразу (жалоба «кубика нет»).
        var _deadBuf = false;
        try {
          var _bc = _diceBoxInstance && _diceBoxInstance.canvas;
          _deadBuf = !!(_bc && (_bc.width === 0 || _bc.height === 0));
        } catch (e) {}
        if (_deadBuf) {
          console.warn('[DiceBox] roll timeout 10s + буфер 0×0 — пересоздаём инстанс');
          _diceBoxConsecutiveTimeouts = 0;
          try {
            var _oldCv = _diceBoxInstance && _diceBoxInstance.canvas;
            if (_oldCv && _oldCv.parentNode) _oldCv.parentNode.removeChild(_oldCv);
          } catch (e) {}
          _diceBoxInstance = null;
          _diceBoxInitPromise = null;
        } else {
          console.warn('[DiceBox] roll timeout 10s (n=' + _diceBoxConsecutiveTimeouts + '); canvas сохранён, кость доедет');
          // Чистим возможные «улетевшие» кости из физики, чтобы они не висели в фоне
          // и не мешали следующему броску. Сам инстанс/canvas НЕ трогаем.
          try { if (_diceBoxInstance && typeof _diceBoxInstance.clear === 'function') _diceBoxInstance.clear(); } catch (e) {}
        }
      }
    }
    // UI всё равно получает результат: precomputed `result` для одиночного броска,
    // для adv/dis пробрасываем undefined — rollDice() оставит свои r1/r2.
    // 3D-only (решение юзера — без 2D-фолбэка). Таймаут: отдаём результат в UI,
    // кость может ещё доехать сама; инстанс пересоздаётся выше при 3 таймаутах подряд.
    console.warn('[DiceBox] roll timeout 10s (sides=' + sides + ') — результат без\u00a03D-кости');
    _applyDiceCritGlow(sides, result);
    try { callback(); } catch (e) {}
  }, 10000);
  if (lateBox) setTimeout(function() {
    if (roll.done || typeof window.DiceBox === 'function') return;
    roll.done = true;
    clearTimeout(roll.timer);
    if (_dice3dActiveRoll === roll) _dice3dActiveRoll = null;
    animateDice2d(sides, result, callback, opts);
  }, 4000);
  _initDiceBox().then(function(box) {
    // Бросок прервали, пока DiceBox инициализировался — кость не спавним вообще.
    // Раньше тут была гонка «два куба»: clear() нового броска успевал отработать
    // до асинхронного спавна кости старого, и обе оказывались на столе.
    if (roll.done) return;
    // Убираем 2D-SVG от прошлого fallback и сбрасываем inline-стили контейнера,
    // которые мог выставить animateDice2d (display:flex/gap), затем показываем canvas.
    var cont = document.getElementById('dsvg-container');
    if (cont) {
      cont.querySelectorAll('.dice2d-svg').forEach(function(el){ el.remove(); });
      cont.style.display = '';
      cont.style.gap = '';
      cont.style.justifyContent = '';
      cont.style.alignItems = '';
    }
    if (typeof box.show === 'function') { try { box.show(); } catch(e) {} }
    // Буфер WebGL мог остаться от другого размера арены (0×0 при свёрнутой модалке,
    // узкий рядом с 2D-костью) — тогда кость невидима или сплющена.
    _fitDiceCanvas(box);
    // Ресайз мог не примениться (оверлей ещё в transition) — добиваем после него.
    setTimeout(function () { _fitDiceCanvas(box); }, 320);
    // DICEFIX-1: промис roll() резолвится результатами ИМЕННО этого броска
    // ([{value, sides, ...}]) — в отличие от box.onRollComplete, который
    // перезаписывался каждым новым броском и терял ранние. Явный clear() перед
    // roll() не нужен — roll() чистит стол сам. Промис прерванного броска не
    // резолвится никогда (коллекцию стёр clear() следующего) — guard по roll.done.
    // Синхронный throw из roll() (тема ещё не загружена) уходит во внешний
    // .catch → animateDice2d.
    // РОСТ-17: формула катит все свои группы разом (opts.groups), остальное — одну
    var wanted = (opts && opts.groups) ? opts.groups : [{ qty: qty, sides: sides }];
    var notation = wanted.map(function (g) { return { qty: g.qty, sides: (_dieProxy(g.sides) || g).sides }; });
    var wantedSides = function (r) { return (r && wanted[r.groupId]) ? wanted[r.groupId].sides : sides; };
    var faceValue = function (r) { return _dieProxyValue(r, wantedSides(r)); };
    // К7 на к8 легла восьмёркой: перебросить одну кость dice-box не может (reroll/add поверх
    // лежащих виснут), поэтому число перевыбираем сами и отдаём грань — её покажут в строке.
    var extra = [];
    var faceOrPick = function (r) {
      var n = wantedSides(r), v = faceValue(r);
      if (v !== undefined || DICE_BOX_SIDES.indexOf(n) !== -1) return v;
      extra.push({ sides: n, face: r && r.value });
      return Math.floor(Math.random() * n) + 1;
    };
    // физика не сообщает об ударах (старый world.onscreen.js в кеше браузера) — готовая дробь
    setTimeout(function() {
      if (_dice3dActiveRoll === roll && !roll.done && !Object.keys(_diceTracks).length) _playDiceKnocks();
    }, 700);
    box.roll(notation, { theme: _diceImgSet(_getDiceTheme()), themeColor: _getDiceThemeColor() }).then(function(rolls) {
      if (roll.done) return;
      roll.done = true;
      clearTimeout(roll.timer);
      if (_dice3dActiveRoll === roll) _dice3dActiveRoll = null;
      _diceBoxConsecutiveTimeouts = 0;
      var v1, v2, vAll, byGroup;
      try {
        // PLAY2-1: грань, которую физика не распознала, библиотека отдаёт как 0 —
        // такое значение не берём, потребитель останется на precomputed.
        // DICE-UI: третьим аргументом отдаём ВСЕ значения физики. Сигнатура
        // callback(v1, v2) сохранена — на неё завязан app-inventory.js.
        vAll = (rolls || []).map(faceOrPick);
        v1 = vAll[0];
        v2 = vAll[1];
        // по группам броска: groupId после clear() в roll() идёт с нуля по порядку нотации
        if (opts && opts.groups) {
          byGroup = opts.groups.map(function () { return []; });
          (rolls || []).forEach(function (r, i) { if (r && byGroup[r.groupId]) byGroup[r.groupId].push(vAll[i]); });
        }
      } catch (e) { v1 = undefined; v2 = undefined; vAll = undefined; byGroup = undefined; }
      // 3D-only: поведение НЕ меняем (никакого 2D-фолбэка) — только диагностика.
      // Если кость пропала, этот лог покажет значение, размеры canvas (буфер vs CSS),
      // подключён ли он к DOM и не потерян ли WebGL-контекст — чтобы починить точечно.
      var diag = {};
      try {
        var cnv = box.canvas;
        if (cnv) {
          diag.buf = cnv.width + 'x' + cnv.height;
          diag.css = cnv.clientWidth + 'x' + cnv.clientHeight;
          diag.connected = cnv.isConnected;
          var gl = cnv.getContext('webgl2') || cnv.getContext('webgl');
          diag.contextLost = gl ? gl.isContextLost() : 'no-gl';
        } else { diag.canvas = 'none'; }
      } catch (e) { diag.err = e.message; }
      try { if (_diceDbg()) console.log('[DiceBox] roll resolved', { sides: sides, qty: qty, v1: v1, v2: v2, diag: diag }); } catch (e) {}
      _applyDiceCritGlow(sides, v1, v2, opts && opts.mode);
      callback(v1, v2, vAll, byGroup, extra);
    }).catch(function(err) {
      // Промис roll() может отвалиться внутри библиотеки (тема не догрузилась,
      // потерянный контекст — в проде видели «Cannot read properties of undefined
      // (reading 'setValue')»). Без этой ветки бросок висел до 10-секундного
      // таймаута, а наверх уходил unhandled rejection с тостом ошибки.
      if (roll.done) return;
      roll.done = true;
      clearTimeout(roll.timer);
      if (_dice3dActiveRoll === roll) _dice3dActiveRoll = null;
      console.warn('[DiceBox] roll rejected — отдаём precomputed:', err && err.message ? err.message : err);
      // Инстанс после такой ошибки считаем мёртвым: следующий бросок поднимет чистый.
      try {
        var _cv2 = _diceBoxInstance && _diceBoxInstance.canvas;
        if (_cv2 && _cv2.parentNode) _cv2.parentNode.removeChild(_cv2);
      } catch (e) {}
      _diceBoxInstance = null;
      _diceBoxInitPromise = null;
      _applyDiceCritGlow(sides, result);
      try { callback(); } catch (e) {}
    });
  }).catch(function() {
    if (roll.done) return;
    roll.done = true;
    clearTimeout(roll.timer);
    if (_dice3dActiveRoll === roll) _dice3dActiveRoll = null;
    animateDice2d(sides, result, callback, opts);
  });
}

// 2D-fallback анимация подбрасывания через SVG (без WebAssembly).
// Работает в любом контексте — file://, HTTP, PWA-standalone.
// Кубик представлен как многоугольник: d4=треугольник, d6=квадрат, d8=октагон,
// d10=декагон, d12=додекагон, d20=шестиугольник (символично), d100=октагон.
function animateDice2d(sides, result, callback, opts) {
  // у формулы result — сумма группы: рисуем её одним кубиком, иначе к сумме прибавится вторая кость
  var qty = (opts && opts.qty && !opts.groups) ? opts.qty : 1;
  // UX-3: открыть полноэкранный оверлей и для 2D-fallback (телефон и ПК)
  try { showDiceRollOverlay(); } catch (e) {}
  // v3.17: импульс космо-арены и для 2D-fallback — единое UX
  try { if (window.DiceArenaBg) window.DiceArenaBg.pulse(); } catch (e) {}
  var container = document.getElementById('dsvg-container');
  if (!container) { try { callback(); } catch(e){} return; }
  // ВАЖНО: не делать innerHTML='' — это удалит WebGL-canvas DiceBox из DOM,
  // после чего все последующие 3D-броски залипают в 2D навсегда.
  // Удаляем только прежние 2D-SVG, а canvas DiceBox прячем через hide().
  Array.prototype.slice.call(container.children).forEach(function(ch) {
    if (ch.tagName && ch.tagName.toLowerCase() === 'canvas') return;
    container.removeChild(ch);
  });
  if (_diceBoxInstance && typeof _diceBoxInstance.hide === 'function') {
    try { _diceBoxInstance.hide(); } catch(e) {}
  }

  // Второй бросок если qty=2 (для adv/dis)
  var result2 = (qty === 2) ? Math.floor(Math.random() * sides) + 1 : null;

  var SHAPES = { 4: 3, 6: 4, 8: 8, 10: 10, 12: 12, 20: 6, 100: 8 };
  var n = SHAPES[sides] || 6;

  var NS = 'http://www.w3.org/2000/svg';
  function buildDie(label) {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '-55 -55 110 110');
    svg.setAttribute('class', 'dice2d-svg');
    var g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'dice2d-g');
    var radius = 44;
    var pts = [];
    for (var i = 0; i < n; i++) {
      var ang = (i * 2 * Math.PI / n) - Math.PI / 2;
      pts.push((radius * Math.cos(ang)).toFixed(1) + ',' + (radius * Math.sin(ang)).toFixed(1));
    }
    var poly = document.createElementNS(NS, 'polygon');
    poly.setAttribute('points', pts.join(' '));
    poly.setAttribute('fill', 'url(#dice2d-grad)');
    poly.setAttribute('stroke', '#1a1410');
    poly.setAttribute('stroke-width', '3');
    poly.setAttribute('stroke-linejoin', 'round');
    g.appendChild(poly);
    var text = document.createElementNS(NS, 'text');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'central');
    text.setAttribute('y', '3');
    text.setAttribute('font-size', '34');
    text.setAttribute('font-weight', '800');
    text.setAttribute('fill', '#1a1410');
    text.setAttribute('class', 'dice2d-text');
    text.textContent = String(label);
    g.appendChild(text);

    // Градиент через <defs>
    var defs = document.createElementNS(NS, 'defs');
    var grad = document.createElementNS(NS, 'linearGradient');
    grad.setAttribute('id', 'dice2d-grad');
    grad.setAttribute('x1', '0'); grad.setAttribute('y1', '0');
    grad.setAttribute('x2', '0'); grad.setAttribute('y2', '1');
    var s1 = document.createElementNS(NS, 'stop');
    s1.setAttribute('offset', '0%'); s1.setAttribute('stop-color', '#f4d484');
    var s2 = document.createElementNS(NS, 'stop');
    s2.setAttribute('offset', '100%'); s2.setAttribute('stop-color', '#c79941');
    grad.appendChild(s1); grad.appendChild(s2);
    defs.appendChild(grad);
    svg.appendChild(defs);
    svg.appendChild(g);
    return svg;
  }

  // Для adv/dis рисуем два кубика рядом
  if (qty === 2) {
    container.style.display = 'flex';
    container.style.gap = '8px';
    container.style.justifyContent = 'center';
    container.style.alignItems = 'center';
    var d1 = buildDie(result);
    var d2 = buildDie(result2);
    d1.style.flex = '1';
    d2.style.flex = '1';
    container.appendChild(d1);
    container.appendChild(d2);
  } else {
    container.style.display = '';
    container.appendChild(buildDie(result));
  }

  // Запускаем анимацию через requestAnimationFrame
  var duration = 900;
  _playDiceKnocks();
  var t0 = performance.now();
  var gs = container.querySelectorAll('.dice2d-g');
  function tick(now) {
    var t = Math.min(1, (now - t0) / duration);
    // ease-out cubic
    var k = 1 - Math.pow(1 - t, 3);
    var rot = k * 720;            // 2 полных оборота
    var scale = 0.4 + k * 0.6;    // 0.4 → 1.0
    var opacity = Math.min(1, t * 3);
    gs.forEach(function(g) {
      g.setAttribute('transform', 'rotate(' + rot.toFixed(1) + ') scale(' + scale.toFixed(2) + ')');
      g.style.opacity = opacity;
    });
    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      _applyDiceCritGlow(sides, result, result2, opts && opts.mode);
      try { callback(result, result2); } catch(e) {}
    }
  }
  requestAnimationFrame(tick);
}
window.animateDice2d = animateDice2d;

// DICE2-5: кратковременный glow контейнера кубиков на крит. d20.
function _applyDiceCritGlow(sides, v1, v2, mode) {
  if (sides !== 20) return;
  // преимущество и помеха: исход — по итоговой кости, а не по любой из двух
  if (typeof v2 === 'number' && (mode === 'adv' || mode === 'dis')) {
    v1 = mode === 'adv' ? Math.max(v1, v2) : Math.min(v1, v2);
    v2 = undefined;
  }
  var el = document.getElementById('dsvg-container');
  if (!el) return;
  el.classList.remove('crit-success', 'crit-fail');
  var hasCrit = (v1 === 20) || (v2 === 20);
  var hasFail = (v1 === 1)  || (v2 === 1);
  if (!hasCrit && !hasFail) return;
  void el.offsetWidth;
  el.classList.add(hasCrit ? 'crit-success' : 'crit-fail');
  setTimeout(function() { el.classList.remove('crit-success', 'crit-fail'); }, 1400);
}

// ============================================================
// UX-2: надёжный парсер формулы кубиков.
// Грамматика: последовательность термов со знаком ±, где терм =
//   NdX | dX (=1dX) | целое-модификатор. Несколько кубиковых групп
//   складываются. Нормализация: к→d, нижний регистр, без пробелов.
// Границы: count 1..50, грань 2..1000, вне них — ошибка. Итог ≥0 — на стадии подсчёта.
// Возврат: { ok:true, groups:[{count,sides,sign}], mod } | { ok:false, error }
// ============================================================
function parseDiceFormula(raw) {
  var s = String(raw == null ? '' : raw).toLowerCase().replace(/к/g, 'd').replace(/\s+/g, '');
  if (!s) return { ok: false, error: 'Введите формулу (пример: 2к6+3)' };
  if (!/^[0-9d+\-]+$/.test(s)) return { ok: false, error: 'Неверный формат (пример: 2к6+3)' };
  if (s[0] !== '+' && s[0] !== '-') s = '+' + s;
  var termRe = /([+-])([^+-]*)/g;
  var m, idx = 0, groups = [], mod = 0, hasDice = false;
  while ((m = termRe.exec(s)) !== null) {
    if (m.index !== idx) return { ok: false, error: 'Неверный формат (пример: 2к6+3)' };
    idx = termRe.lastIndex;
    var sign = m[1] === '-' ? -1 : 1;
    var body = m[2];
    if (body === '') return { ok: false, error: 'Неверный формат (пример: 2к6+3)' };
    var dm = body.match(/^(\d*)d(\d*)$/);
    if (dm) {
      var count = dm[1] === '' ? 1 : parseInt(dm[1], 10);
      var sides = dm[2] === '' ? 0 : parseInt(dm[2], 10);
      if (!sides || sides < 2) return { ok: false, error: 'Грань кубика ≥ 2 (пример: к6, к20)' };
      // AUD-8 (L27): вне границ — ошибка, а не молчаливая подмена («0к6» → 1к6)
      if (count < 1 || count > 50) return { ok: false, error: 'Кубиков от\u00a01 до\u00a050' };
      if (sides > 1000) return { ok: false, error: 'Грань кубика не\u00a0больше 1000' };
      groups.push({ count: count, sides: sides, sign: sign });
      hasDice = true;
    } else if (/^\d+$/.test(body)) {
      mod += sign * parseInt(body, 10);
    } else {
      return { ok: false, error: 'Неверный формат (пример: 2к6+3)' };
    }
  }
  if (idx !== s.length) return { ok: false, error: 'Неверный формат (пример: 2к6+3)' };
  if (!hasDice) return { ok: false, error: 'Нужен хотя бы один кубик (пример: к20+3)' };
  return { ok: true, groups: groups, mod: mod };
}
window.parseDiceFormula = parseDiceFormula;

// UX-2: канонизованная подпись формулы (для плейсхолдера и истории), кириллица.
function _formulaCanon(groups, mod) {
  var out = '';
  groups.forEach(function(g, i) {
    var sign = g.sign < 0 ? '−' : (i === 0 ? '' : '+');
    out += sign + (g.count > 1 ? g.count : '') + 'к' + g.sides;
  });
  if (mod) out += (mod < 0 ? '−' : '+') + Math.abs(mod);
  return out;
}

// UX-2: подсчёт суммы по группам + модификатор, разбивка в #dice-result-info.
// rollsByGroup — массив массивов выпавших значений (по группе). Возвращает {total}.
function _renderFormulaResult(groups, rollsByGroup, mod, noMin) {
  var total = 0, parts = [], multi = (groups.length > 1) || (mod !== 0);
  groups.forEach(function(g, i) {
    var rolls = rollsByGroup[i];
    var sum = rolls.reduce(function(a, b){ return a + b; }, 0);
    if (g.count > 1) multi = true;
    total += g.sign * sum;
    var prefix = (i === 0) ? (g.sign < 0 ? '−' : '') : (g.sign < 0 ? ' − ' : ' + ');
    var dieLabel = (g.count > 1 ? g.count : '') + 'к' + g.sides;
    parts.push(prefix + dieLabel + ': ' + rolls.join('+'));
  });
  if (mod !== 0) parts.push((mod < 0 ? ' − ' : ' + ') + Math.abs(mod));
  total += mod;
  // AUD-8 (L27): урон и лечение не ниже 0; своя формула («1к20−5») — как выпало
  if (!noMin) total = Math.max(0, total);
  var resultBig = $("dice-result-big");
  var resultInfo = $("dice-result-info");
  var resultBox = $("dice3d-result");
  if (resultBig) resultBig.textContent = total;
  if (resultInfo) resultInfo.textContent = parts.join('') + (multi ? ' = ' + total : '');
  if (resultBox) {
    resultBox.classList.remove('crit-success', 'crit-fail');
    resultBox.classList.add('normal', 'pop');
    setTimeout(function(){ if (resultBox) resultBox.classList.remove('pop'); }, 400);
  }
  return { total: total, detail: multi ? parts.join('') : '' };
}

// CAST-3: универсальный бросок формулы «2к6+3» — ядро, извлечённое из
// _rollFormulaFrom, доступно другим модулям (лечение/урон кастов).
// Запускает настоящий 3D-бросок основной группы через animateDice3d, на колбэке
// сверяет основную группу с физикой (для ≤2 кубиков) и показывает разбивку.
// opts: { label — подпись в истории/ленте/инфо, openArena — открыть арену кубов,
// onResult(res{total}) — колбэк после записи в историю (изолирован try/catch) }.
// Возвращает результат parseDiceFormula ({ok:false,error} — вызывающий решает,
// что показать). Interrupt-семантику гонок бросков разруливает animateDice3d.
function rollFormula(formula, opts) {
  opts = opts || {};
  var parsed = parseDiceFormula(formula);
  if (!parsed.ok) {
    if (window.AppLog) AppLog.action('dice', 'формула отклонена: ' + parsed.error);
    return parsed;
  }
  var src = opts.src || _rollSrc();
  if (opts.openArena) { try { openDiceModalForRoll(); } catch (e) {} }
  var label = opts.label || null;
  var groups = parsed.groups, mod = parsed.mod;
  var canon = _formulaCanon(groups, mod);
  // Пре-расчёт всех групп (математика — авторитетна; 3D для одной группы — визуал).
  var rollsByGroup = groups.map(function(g) {
    var arr = [];
    for (var i = 0; i < g.count; i++) arr.push(Math.floor(Math.random() * g.sides) + 1);
    return arr;
  });
  // Основная группа для 3D — с наибольшим числом кубиков (тай-брейк: первая).
  // Монета — основная, только если других костей в формуле нет.
  var primaryIdx = 0;
  for (var gi = 1; gi < groups.length; gi++) {
    var was2 = groups[primaryIdx].sides === 2, is2 = groups[gi].sides === 2;
    if (was2 !== is2 ? was2 : groups[gi].count > groups[primaryIdx].count) primaryIdx = gi;
  }
  var primary = groups[primaryIdx];
  if (opts.openArena) { try { selectDie((_dieProxy(primary.sides) || primary).sides); } catch (e) {} } // в окне — та же кость, что брошена
  var precompPrimarySum = rollsByGroup[primaryIdx].reduce(function(a, b){ return a + b; }, 0);
  var timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  var resultBig = $("dice-result-big");
  var resultInfo = $("dice-result-info");
  if (resultBig) resultBig.textContent = '…';
  if (resultInfo) resultInfo.textContent = 'Бросок ' + (label && label !== canon ? label + ' · ' : '') + canon + '…';
  var dualEl = $("dice-dual-display");
  if (dualEl) dualEl.style.display = 'none';
  if (window.AppLog) AppLog.action('dice', 'формула ' + canon + (label ? ' (' + label + ')' : '') + ' — старт', { sides: primary.sides });

  // РОСТ-17: на стол идут все группы формулы, не больше 20 костей всего
  var left3d = 20, coins = [];
  var groups3d = groups.map(function (g, i) {
    if (g.sides === 2) { coins = coins.concat(rollsByGroup[i]); return { qty: 0, sides: 2, idx: i }; }
    var q = g.sides > 100 ? 0 : Math.max(0, Math.min(g.count, left3d));
    left3d -= q;
    return { qty: q, sides: g.sides, idx: i };
  }).filter(function (g) { return g.qty > 0; });
  animateDice3d(primary.sides, precompPrimarySum, function(v1, v2, vAll, byGroup, extra) {
    // Сверка основной группы с физикой. Раньше сверялись только 1 и 2 кубика, а
    // при трёх и больше в разбивке оставались предрасчитанные числа — на столе
    // лежало одно, в тексте стояло другое. Пока кости лежали кучей, этого никто
    // не читал; после подачи лицом к игроку расхождение стало очевидным.
    var okAll = Array.isArray(vAll) && vAll.length === primary.count &&
      vAll.every(function (n) { return typeof n === 'number' && !isNaN(n); });
    if (Array.isArray(byGroup)) {
      groups3d.forEach(function (g3, k) {
        var i = g3.idx, g = groups[i], got = byGroup[k];
        if (Array.isArray(got) && got.length === g.count &&
            got.every(function (n) { return typeof n === 'number' && !isNaN(n); })) rollsByGroup[i] = got.slice();
      });
    } else if (okAll) {
      rollsByGroup[primaryIdx] = vAll.slice();
    } else if (primary.count === 1 && typeof v1 === 'number' && !isNaN(v1)) {
      rollsByGroup[primaryIdx] = [v1];
    } else if (primary.count === 2 && typeof v1 === 'number' && !isNaN(v1) && typeof v2 === 'number' && !isNaN(v2)) {
      rollsByGroup[primaryIdx] = [v1, v2];
    }
    var res = _renderFormulaResult(groups, rollsByGroup, mod, !!opts.noMin);
    _setSettledDice(groups.length === 1 ? primary.sides : null, [].concat.apply([], rollsByGroup));
    try { _setDiceSettled(true); } catch (e) {}
    if (label && label !== canon) {
      var ri = $("dice-result-info");
      if (ri) ri.textContent = label + ' · ' + ri.textContent;
    }
    // на столе к6, а бросали к3 — пишем, как читать грань
    if (Array.isArray(byGroup)) groups.forEach(function (g, i) {
      var p = _dieProxy(g.sides), info = $("dice-result-info");
      if (info && p && p.k > 1 && g.sides > 2 && groups.findIndex(function (x) { return x.sides === g.sides; }) === i)
        info.textContent += ' · к' + g.sides + ' = к' + p.sides + ' ÷ ' + p.k + ', вверх';
      var faces = (extra || []).filter(function (x) { return x.sides === g.sides && x.face > 0; }).map(function (x) { return x.face; });
      if (info && faces.length && groups.findIndex(function (x) { return x.sides === g.sides; }) === i)
        info.textContent += ' · к' + g.sides + ': на кости ' + faces.join(', ') + ' — переброс';
    });
    diceHistory.unshift({ sides: primary.sides, result: res.total, mode: 'custom', formula: canon, label: label || undefined, detail: res.detail || undefined, rolls: [].concat.apply([], rollsByGroup), time: timestamp, src: src || undefined });
    if (diceHistory.length > 10) diceHistory.pop();
    renderDiceHistory();
      if (window.AppLog) AppLog.action('dice', 'формула ' + canon + ' = ' + res.total + (label ? ' (' + label + ')' : ''), { total: res.total });
    res.rolls = [].concat.apply([], rollsByGroup);
    if (typeof opts.onResult === 'function') { try { opts.onResult(res); } catch (e) {} }
  }, { qty: Math.min(primary.count, 10), groups: groups3d.map(function (g) { return { qty: g.qty, sides: g.sides }; }), coins: coins });
  return parsed;
}
window.rollFormula = rollFormula;

// UX-2: обработчик «своей формулы» окна кубов.
// CAST-3: стал обёрткой над rollFormula; на себе — только показ ошибки парсинга.
function _rollFormulaFrom(inputId) {
  var input = document.getElementById(inputId);
  if (!input) return;
  var parsed = rollFormula(input.value, { noMin: true, src: 'Кубы' });
  if (parsed && !parsed.ok) {
    var resultBig = $("dice-result-big");
    var resultInfo = $("dice-result-info");
    if (input.id === "dice-custom-input-main") { showFieldError(input, parsed.error, _diceFieldErrOpts(input)); if (resultInfo) resultInfo.textContent = ""; }
    else if (resultInfo) resultInfo.textContent = parsed.error;
    if (resultBig) resultBig.textContent = '—';
  }
}

// DS-5.6: формулу проверяем при уходе из поля, пустую — только при броске.
// Уход на чипы формулы и кнопки той же формы — не уход, ошибку не показываем.
function _diceFieldErrOpts(input) {
  return input.id === "saved-roll-formula" ? { el: $("saved-roll-err"), noFocus: true } : { after: input.parentElement, noFocus: true };
}
// Safari / iOS не переводят фокус на кнопку при клике — relatedTarget пуст; берём цель pointerdown (≤500 мс назад).
var _dicePtr = { el: null, t: 0 };
document.addEventListener("pointerdown", function(e) { _dicePtr.el = e.target; _dicePtr.t = Date.now(); }, true);
function diceFormulaBlur(input, ev) {
  var to = (ev && ev.relatedTarget) || (Date.now() - _dicePtr.t < 500 ? _dicePtr.el : null);
  if (to && to.closest && to.closest(".dice-formula-panel, .dice-fan, .saved-roll-form")) return;
  var v = (input.value || "").trim();
  if (!v) return;
  var p = parseDiceFormula(input.id === "saved-roll-formula" ? _savedRollFormula(v) : v);
  if (!p.ok) showFieldError(input, p.error, _diceFieldErrOpts(input));
}

function renderDiceHistory() {
const container = $("dice-history");
if (!container) return;
container.innerHTML = "";
diceHistory.forEach(function(record) {
const div = document.createElement("div");
div.className = "dice-history-item list-row";
if (record.sides === 20) {
var nat = record.natural != null ? record.natural : record.result;
if (nat === 20) div.classList.add("crit-success");
else if (nat === 1) div.classList.add("crit-fail");
}
const two = record.mode === 'adv' || record.mode === 'dis';
const modeTag = record.mode === 'adv' ? ' с преимуществом' : record.mode === 'dis' ? ' с помехой' : '';
// UX-5: для бросков с листа (quickRoll) показываем подпись («Спас. Ловкость»),
// иначе — формулу (custom) или «dN».
var label;
if (record.label) label = escapeHtml(record.label) + modeTag;
else if (record.mode === 'custom') label = record.formula || "custom";
else label = "к" + record.sides + modeTag;
// PLAY5-8 (PT-384/605): разбивка «8 + 5» у бросков с модификатором и формула урона
var parts = record.detail ? escapeHtml(record.detail) : (record.natural != null && record.mod ? record.natural + (record.mod < 0 ? " − " + (-record.mod) : " + " + record.mod) : "");
if (record.mode === 'custom' && !record.label && record.rolls) parts = record.detail ? record.rolls.join(", ") : "";
else if (two && record.r2 != null) parts = record.r1 + ", " + record.r2 + (record.mod ? (record.mod < 0 ? " − " + (-record.mod) : " + " + record.mod) : "");
const when = record.time + (record.src && record.src !== "Кубы" ? " · " + escapeHtml(record.src) : "");
div.title = record.time + (record.src && record.src !== "Кубы" ? " · " + record.src : "");
div.innerHTML = "<span>" + label + "</span><small>" + parts + "<i>" + (parts ? " · " : "") + when + "</i></small><span>" + record.result + "</span>";
container.appendChild(div);
});
}
function createParticles() {
const display = $("dice-result-display");
if (!display) return;
for (let i = 0; i < 20; i++) {
const particle = document.createElement("div");
particle.className = "particle";
particle.style.left = (Math.random() * 100) + "%";
particle.style.top = (Math.random() * 100) + "%";
particle.style.animationDelay = (Math.random() * 0.5) + "s";
display.appendChild(particle);
setTimeout(() => particle.remove(), 1000);
}
}


// ============================================================
// DICE-UI «Веер» — выбор кости в модалке броска.
// Модалка только выбирает: сам бросок как и раньше уходит в полноэкранную
// 3D-арену (rollDice / rollDiceWithSelectedMode → animateDice3d).
// ============================================================

// Порядок строки — по числу граней.
var DICE_FAN_ORDER = [4, 6, 8, 10, 12, 20, 100];
var _selectedDie = 20;

// Картинки костей: assets/dice/<набор>.webp — лента из семи костей в порядке DICE_FAN_ORDER.
// В «Готике» камень всегда под тему (см. _getDiceThemeColor) — у этого свои ленты.
function _diceImgSet(theme) {
  if (theme === 'rock' && document.documentElement.hasAttribute('data-got')) return document.documentElement.getAttribute('data-theme') === 'light' ? 'rock-l' : 'rock-d';
  return theme;
}
function _paintDiceImg(el, sides) {
  if (!el) return;
  el.setAttribute('data-dice-set', _diceImgSet(_getDiceTheme()));
  el.style.setProperty('--i', DICE_FAN_ORDER.indexOf(sides));
}
// Большая кость: сразу — из ленты, крупная картинка big/<набор>-<грани>.webp подменяет её после загрузки.
// Без сети остаётся лента. Крупные в прекеш не входят, sw.js кеширует их по мере показа.
function _paintDiceBig(el, sides) {
  if (!el) return;
  _paintDiceImg(el, sides);
  var src = 'assets/dice/big/' + el.getAttribute('data-dice-set') + '-' + sides + '.webp';
  if (el._diceBig === src || typeof Image !== 'function') return;
  el._diceBig = src;
  el.style.background = '';
  var img = new Image();
  img.onload = function() {
    if (el._diceBig === src) el.style.background = 'url("' + src + '") center / 100% 100% no-repeat';
  };
  img.onerror = function() { if (el._diceBig === src) el._diceBig = ''; };
  img.src = src;
}
// Материал сменился (или тема приложения): перекрасить кость на столе и строку.
function _paintDiceSet(swap) {
  var items = document.querySelectorAll('#dice-fan .dice-fan-item');
  for (var i = 0; i < items.length; i++) _paintDiceImg(items[i].querySelector('.dice-img'), DICE_FAN_ORDER[i]);
  document.querySelectorAll('.dice-mat[data-dice-theme="rock"] .dice-img').forEach(function(el) {
    el.setAttribute('data-dice-set', _diceImgSet('rock'));
  });
  _paintSelectedDie(!swap);
}

// Веер собираем один раз при инициализации модалки.
function renderDiceFan() {
  var fan = document.getElementById('dice-fan');
  if (!fan || fan.childElementCount) return;
  var html = '';
  for (var i = 0; i < DICE_FAN_ORDER.length; i++) {
    var s = DICE_FAN_ORDER[i];
    html += '<button type="button" class="dice-fan-item' + (s === _selectedDie ? ' is-sel' : '') + '"' +
      ' role="radio" aria-checked="' + (s === _selectedDie) + '" data-sides="' + s + '"' +
      ' onclick="pickFanDie(' + s + ')" aria-label="Выбрать к' + s + '" title="Клавиша ' + (i + 1) + '">' +
      '<span class="dice-img" aria-hidden="true"></span>' +
      '<span class="dice-fan-label">к' + s + '</span>' +
      '</button>';
  }
  fan.innerHTML = html;
}

// Крупная кость на столе. instant=true — без анимации
// (первая отрисовка), иначе проигрываем «представление» новой кости.
function _paintSelectedDie(instant) {
  var glyph = document.getElementById('dice-pick-glyph');
  var pick = document.getElementById('dice-pick');
  if (glyph) {
    _paintDiceBig(glyph, _selectedDie);
    if (!instant && !prefersReducedMotion()) {
      glyph.classList.remove('is-swap');
      void glyph.offsetWidth;   // рестарт анимации
      glyph.classList.add('is-swap');
    }
  }
  if (pick) pick.setAttribute('aria-label', 'Бросить к' + _selectedDie);
  // Преимущество и помеха есть только у d20 — на остальных костях строку режима
  // прячем через visibility, чтобы окно не прыгало. Выбранный режим не сбрасываем:
  // вернёшься к d20 — он на месте.
  var seg = document.getElementById('dice-mode-segment');
  if (seg) seg.classList.toggle('is-off', _selectedDie !== 20);
  _paintDiceMode();
}

// Преимущество/помеха у d20: за крупной костью встаёт вторая, подсказка меняется.
function _paintDiceMode() {
  var mode = window.__diceSelectedMode || 'normal';
  var two = _selectedDie === 20 && mode !== 'normal';
  var ghost = document.getElementById('dice-pick-ghost');
  var pick = document.getElementById('dice-pick');
  if (pick) pick.classList.toggle('is-two', two);
  if (ghost) {
    if (two) _paintDiceBig(ghost, 20);
    ghost.hidden = !two;
  }
  var hint = document.getElementById('dice-pick-hint');
  if (hint) hint.classList.toggle('is-two', two);
  if (hint) hint.textContent = two
    ? (mode === 'adv' ? 'Два к20, берётся больший' : 'Два к20, берётся меньший')
    : 'Нажмите на\u00a0кость';
}

// Выбор кости в веере. Бросок не запускает — только меняет выбранную.
function selectDie(sides) {
  if (DICE_FAN_ORDER.indexOf(sides) === -1 || sides === _selectedDie) return;
  _selectedDie = sides;
  var items = document.querySelectorAll('#dice-fan .dice-fan-item');
  for (var i = 0; i < items.length; i++) {
    var on = parseInt(items[i].getAttribute('data-sides'), 10) === sides;
    items[i].classList.toggle('is-sel', on);
    items[i].setAttribute('aria-checked', on ? 'true' : 'false');
  }
  _paintSelectedDie(false);
}

// Тап по кости в ряду (и клавиши 1–7): при открытой формуле кость ещё и дописывается в поле.
function _diceFormulaOpen() {
  var p = document.getElementById('dice-formula-panel');
  return !!(p && !p.hidden);
}
function pickFanDie(sides) {
  selectDie(sides);
  if (!_diceFormulaOpen()) return;
  var inp = document.getElementById('dice-custom-input-main');
  diceInsertToken((inp && /[кkd]\d+\s*$/i.test(inp.value) ? '+' : '') + 'к' + sides);
}
window.pickFanDie = pickFanDie;

// Главное действие модалки. Для d20 идём через режим (преимущество/помеха),
// у остальных костей режима нет — обычный бросок.
function rollSelectedDie() {
  var inp = document.getElementById('dice-custom-input-main');
  if (_diceFormulaOpen() && inp && inp.value.trim()) { rollCustomFormulaFromMain(); return; }
  if (_selectedDie === 20 && typeof rollDiceWithSelectedMode === 'function') {
    rollDiceWithSelectedMode(20);
  } else if (typeof rollDice === 'function') {
    rollDice(_selectedDie);
  }
}

// Формула переехала под отдельную кнопку: в покое её на экране нет.
function toggleDiceFormulaPanel() {
  var btn = document.getElementById('dice-formula-toggle');
  var panel = document.getElementById('dice-formula-panel');
  if (!btn || !panel) return;
  var open = panel.hasAttribute('hidden');
  panel.hidden = !open;
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  var m = document.getElementById('dice-modal');
  if (m) m.classList.toggle('dice-formula-open', open);
  if (open) {
    var inp = document.getElementById('dice-custom-input-main');
    if (inp) { try { inp.focus(); } catch (e) {} }
  }
}

// РОСТ-3: «Мои броски» — заготовки формул персонажа (char.savedRolls) на вкладке «Бой».
// Храним исходную строку, но «−» из _formulaCanon меняем на «-»: парсер его не читает.
var SAVED_ROLLS_MAX = 20;
var _savedRollEditIdx = -1;
function _savedRollFormula(s) {
  return String(s == null ? '' : s).replace(/−/g, '-').trim();
}
function _savedRollsClean(list) {
  if (!Array.isArray(list)) return [];
  var out = [], ids = {};
  list.forEach(function(r, i) {
    if (!r || typeof r !== 'object' || out.length >= SAVED_ROLLS_MAX) return;
    var f = typeof r.formula === 'string' ? _savedRollFormula(r.formula) : '';
    if (!f || f.length > 60 || !parseDiceFormula(f).ok) return;
    var n = typeof r.name === 'string' ? r.name.trim().slice(0, 40) : '';
    var id = (typeof r.id === 'string' || typeof r.id === 'number') ? String(r.id).slice(0, 40) : '';
    if (!id || ids[id]) id = 'sr' + Date.now().toString(36) + i;
    ids[id] = 1;
    out.push({ id: id, name: n || f, formula: f });
  });
  return out;
}
function _savedRollNewId() {
  return 'sr' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
}
function _savedRollLabel(formula) {
  var p = parseDiceFormula(formula);
  return p.ok ? _formulaCanon(p.groups, p.mod) : formula;
}
function renderSavedRolls() {
  var box = $("saved-rolls-list");
  if (!box) return;
  var char = currentId ? getCurrentChar() : null;
  var list = char && Array.isArray(char.savedRolls) ? char.savedRolls : [];
  if (!list.length) {
    box.innerHTML = '<div class="hp-row list-row hp-row--static saved-roll-empty">Сохраните формулу, которую бросаете часто, — например, «Скрытая атака · 3к6».</div>';
    return;
  }
  box.innerHTML = list.map(function(r, i) {
    return '<div class="hp-row list-row saved-roll-row" onclick="savedRollTap(event,' + i + ')">' +
      '<span class="disc-diamond"></span>' +
      '<span class="hp-row-name">' + escapeHtml(r.name) + '</span>' +
      '<span class="hp-row-meta">' + escapeHtml(_savedRollLabel(r.formula)) + '</span>' +
      '<span class="saved-roll-acts"><button type="button" class="hp-act" onclick="savedRollEdit(' + i + ')">Изменить</button>' +
      '<span class="hp-dot" aria-hidden="true">·</span>' +
      '<button type="button" class="hp-act hp-act--dmg" onclick="savedRollDelete(' + i + ')">Удалить</button></span>' +
      '</div>';
  }).join('');
}
function savedRollRoll(i) {
  var char = currentId ? getCurrentChar() : null;
  var r = char && Array.isArray(char.savedRolls) && char.savedRolls[i];
  if (!r) return;
  rollFormula(r.formula, { label: r.name, openArena: true, noMin: true });
}
// Тап по строке: на ПК — бросок, на телефоне — шторка (по образцу weaponRowTap).
function savedRollTap(e, i) {
  if (e && e.target && e.target.closest && e.target.closest("button, a, input")) return;
  var char = currentId ? getCurrentChar() : null;
  var r = char && Array.isArray(char.savedRolls) && char.savedRolls[i];
  if (!r) return;
  if (window.matchMedia && window.matchMedia("(max-width: 1023px)").matches && typeof openMobSheet === "function") {
    openMobSheet(r.name, mobSheetActs([
      ["Бросить · " + _savedRollLabel(r.formula), "savedRollRoll(" + i + ")"],
      ["Изменить", "savedRollEdit(" + i + ")"],
      ["Удалить", "savedRollDelete(" + i + ")"]
    ]));
    return;
  }
  savedRollRoll(i);
}
// i = -1 — новый бросок.
function savedRollEdit(i) {
  var char = currentId ? getCurrentChar() : null;
  if (!char) return;
  var list = Array.isArray(char.savedRolls) ? char.savedRolls : [];
  var r = i >= 0 ? list[i] : null;
  if (i >= 0 && !r) return;
  if (!r && list.length >= SAVED_ROLLS_MAX) { showToast("Не\u00a0больше " + SAVED_ROLLS_MAX + " бросков", "info"); return; }
  _savedRollEditIdx = r ? i : -1;
  var form = $("saved-roll-form"), n = $("saved-roll-name"), f = $("saved-roll-formula"), err = $("saved-roll-err");
  if (!form || !n || !f) return;
  n.value = r ? r.name : '';
  f.value = r ? r.formula : '';
  if (err) err.textContent = '';
  f.removeAttribute("aria-invalid");
  form.hidden = false;
  try { n.focus(); } catch (e) {}
}
function savedRollCancel() {
  _savedRollEditIdx = -1;
  var form = $("saved-roll-form");
  if (form) form.hidden = true;
}
function savedRollSubmit() {
  var char = currentId ? getCurrentChar() : null;
  if (!char) return;
  var n = $("saved-roll-name"), f = $("saved-roll-formula"), err = $("saved-roll-err");
  var formula = _savedRollFormula(f ? f.value : '');
  var p = parseDiceFormula(formula);
  var msg = !p.ok ? p.error : (formula.length > 60 ? 'Формула длиннее 60 знаков' : '');
  if (msg) { if (f) showFieldError(f, msg, { el: err }); else if (err) err.textContent = msg; return; }
  var name = (n ? n.value : '').trim().slice(0, 40) || _formulaCanon(p.groups, p.mod);
  if (!Array.isArray(char.savedRolls)) char.savedRolls = [];
  var r = _savedRollEditIdx >= 0 ? char.savedRolls[_savedRollEditIdx] : null;
  if (r) { r.name = name; r.formula = formula; }
  else {
    if (char.savedRolls.length >= SAVED_ROLLS_MAX) { if (err) err.textContent = 'Не\u00a0больше ' + SAVED_ROLLS_MAX + ' бросков'; return; }
    char.savedRolls.push({ id: _savedRollNewId(), name: name, formula: formula });
  }
  if (window.AppLog) AppLog.action('dice', (r ? 'мой бросок изменён: ' : 'мой бросок сохранён: ') + name + ' · ' + formula);
  saveToLocal();
  savedRollCancel();
  renderSavedRolls();
}
function savedRollDelete(i) {
  var char = currentId ? getCurrentChar() : null;
  var r = char && Array.isArray(char.savedRolls) && char.savedRolls[i];
  if (!r) return;
  var id = r.id;
  showConfirmModal("Удалить бросок?", "«" + r.name + "» исчезнет из\u00a0ваших бросков.", function() {
    var c = getCurrentChar();
    if (!c || !Array.isArray(c.savedRolls)) return;
    var k = c.savedRolls.findIndex(function(x) { return x && x.id === id; });
    if (k < 0) return;
    c.savedRolls.splice(k, 1);
    if (window.AppLog) AppLog.action('dice', 'мой бросок удалён: ' + r.name);
    saveToLocal();
    savedRollCancel();
    renderSavedRolls();
  });
}
// Ссылка в панели формулы окна кубиков: сохраняет введённую формулу под её же подписью.
function savedRollFromDice() {
  var inp = document.getElementById('dice-custom-input-main');
  var char = currentId ? getCurrentChar() : null;
  if (!char) { showToast("Сначала откройте персонажа", "info"); return; }
  var formula = _savedRollFormula(inp ? inp.value : '');
  var p = parseDiceFormula(formula);
  if (!p.ok || formula.length > 60) { showToast(p.ok ? 'Формула длиннее 60 знаков' : p.error, "info"); return; }
  if (!Array.isArray(char.savedRolls)) char.savedRolls = [];
  if (char.savedRolls.length >= SAVED_ROLLS_MAX) { showToast("Не\u00a0больше " + SAVED_ROLLS_MAX + " бросков", "info"); return; }
  var name = _formulaCanon(p.groups, p.mod);
  char.savedRolls.push({ id: _savedRollNewId(), name: name, formula: formula });
  if (window.AppLog) AppLog.action('dice', 'мой бросок сохранён из\u00a0окна кубиков: ' + formula);
  saveToLocal();
  renderSavedRolls();
  showToast("«" + name + "» — в\u00a0«Моих бросках» на\u00a0вкладке «Бой»", "success");
}

// DICE-2: горячие клавиши окна на ПК — Пробел/Enter бросают выбранную кость,
// 1–7 выбирают кость в строке. Не мешают полям ввода, поповерам и диалогам поверх.
// Кнопка в фокусе с клавиатуры (Tab) сохраняет своё Enter/Пробел; после клика
// мышью фокус остаётся на кнопке, и там Пробел — уже бросок.
function _diceHotkeys(e) {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!_diceModalActive()) return;
  var t = e.target;
  if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
  var ps = document.getElementById('dice-popover-settings');
  var ph = document.getElementById('dice-popover-history');
  if ((ps && !ps.hidden) || (ph && !ph.hidden)) return;
  var ov = document.querySelectorAll('.confirm-modal-overlay.active');
  for (var i = 0; i < ov.length; i++) if (ov[i].offsetParent !== null) return;
  if (e.key === ' ' || e.key === 'Enter') {
    var ctl = t && t.closest ? t.closest('button, a, [role="button"]') : null;
    if (ctl && !ctl.closest('#dice-fan') && ctl.id !== 'dice-pick') {
      var kb = false;
      try { kb = ctl.matches(':focus-visible'); } catch (err) {}
      if (kb) return;
    }
    e.preventDefault();
    if (!e.repeat) rollSelectedDie();
    return;
  }
  if (/^[1-7]$/.test(e.key)) {
    e.preventDefault();
    pickFanDie(DICE_FAN_ORDER[parseInt(e.key, 10) - 1]);
  }
}
document.addEventListener('keydown', _diceHotkeys);
// PLAY2-1: Escape и клик по фону закрывают окно кубиков (оверлей броска — первым).
document.addEventListener('keydown', function(e) {
  if (e.key !== 'Escape' || e.defaultPrevented || !_diceModalActive()) return;
  var ov = document.querySelectorAll('.confirm-modal-overlay.active, .modal.active:not(#dice-modal)');
  for (var i = 0; i < ov.length; i++) if (ov[i].getClientRects().length) return;
  var ps = document.getElementById('dice-popover-settings');
  var ph = document.getElementById('dice-popover-history');
  if ((ps && !ps.hidden) || (ph && !ph.hidden)) { closeDicePopovers(); return; }
  var m = document.getElementById('dice-modal');
  if (m && m.classList.contains('dice-rolling')) hideDiceRollOverlay();
  else closeDiceModal();
});
(function() {
  var m = document.getElementById('dice-modal');
  if (m) m.addEventListener('click', function(e) { if (e.target === m) closeDiceModal(); });
})();

window.renderDiceFan = renderDiceFan;
window.selectDie = selectDie;
window.rollSelectedDie = rollSelectedDie;
window.toggleDiceFormulaPanel = toggleDiceFormulaPanel;
