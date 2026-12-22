// ============================================================
// app-dice.js — Броски кубиков: модалка и история, quickRoll с листа,
// 3D/2D-анимация (@3d-dice/dice-box), парсер формулы 2к6+3
// ============================================================

function openDiceModal() {
const modal = $("dice-modal");
if (modal) {
  modal.classList.remove("hidden");
  modal.style.display = "";
  modal.classList.add("active");
}
// v3.19: обновить бейдж количества записей в истории
try { _updateDiceHistoryBadge(); } catch (e) {}
// DICE-UI: веер костей — одноразовая сборка при первом открытии модалки.
try { renderDiceFan(); } catch (e) {}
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
  if (!was) _diceOpenedByRoll = true;
}
window.openDiceModalForRoll = openDiceModalForRoll;

function closeDiceModal() {
_diceOpenedByRoll = false;
// v3.17: ставим RAF космо-арены на паузу — экономия CPU/батареи когда модалка закрыта
try { if (window.DiceArenaBg) window.DiceArenaBg.stop(); } catch (e) {}
// v3.18: закрываем поповеры если были открыты
try { closeDicePopovers(); } catch (e) {}
const modal = $("dice-modal");
if (modal) modal.classList.remove("active", "dice-rolling", "dice-settled");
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
  if (m) m.classList.remove('dice-rolling', 'dice-settled');
  try { if (window.DiceArenaBg) window.DiceArenaBg.stop(); } catch (e) {}
}

// v3.18: поповеры в шапке модалки — настройки и история бросков
function toggleDicePopover(which) {
  var settings = document.getElementById('dice-popover-settings');
  var history = document.getElementById('dice-popover-history');
  var sBtn = document.getElementById('dice-settings-btn');
  var hBtn = document.getElementById('dice-history-btn');
  if (!settings || !history) return;
  if (which === 'settings') {
    var wasOpen = !settings.hasAttribute('hidden');
    settings.hidden = wasOpen;
    history.hidden = true;
    if (sBtn) sBtn.classList.toggle('is-active', !wasOpen);
    if (hBtn) hBtn.classList.remove('is-active');
  } else if (which === 'history') {
    var wasOpen = !history.hasAttribute('hidden');
    history.hidden = wasOpen;
    settings.hidden = true;
    if (hBtn) hBtn.classList.toggle('is-active', !wasOpen);
    if (sBtn) sBtn.classList.remove('is-active');
    if (!wasOpen && typeof renderDiceHistory === 'function') {
      try { renderDiceHistory(); } catch (e) {}
    }
  }
}
function closeDicePopovers() {
  var s = document.getElementById('dice-popover-settings');
  var h = document.getElementById('dice-popover-history');
  if (s) s.hidden = true;
  if (h) h.hidden = true;
  var sBtn = document.getElementById('dice-settings-btn');
  var hBtn = document.getElementById('dice-history-btn');
  if (sBtn) sBtn.classList.remove('is-active');
  if (hBtn) hBtn.classList.remove('is-active');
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
  try { _updateDiceHistoryBadge(); } catch (e) {}
  try { updateQuickRollStripVisibility(); } catch (e) {}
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
// v3.19: счётчик-бейдж на иконке истории
function _updateDiceHistoryBadge() {
  var badge = document.getElementById('dice-history-badge');
  if (!badge) return;
  var n = 0;
  try { n = (Array.isArray(window.diceHistory) ? window.diceHistory : (typeof diceHistory !== 'undefined' ? diceHistory : [])).length; } catch (e) {}
  if (n > 0) {
    badge.textContent = n > 99 ? '99+' : String(n);
    badge.hidden = false;
  } else {
    badge.hidden = true;
  }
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
// Клик вне поповера закрывает его (кроме клика по tool-кнопкам, которые сами тогглят)
document.addEventListener('click', function(ev) {
  var modal = document.getElementById('dice-modal');
  if (!modal || !modal.classList.contains('active')) return;
  var popoverOpen = !document.getElementById('dice-popover-settings')?.hasAttribute('hidden')
                 || !document.getElementById('dice-popover-history')?.hasAttribute('hidden');
  if (!popoverOpen) return;
  var t = ev.target;
  if (t.closest && (t.closest('.dice-popover') || t.closest('.dice-tool-btn'))) return;
  closeDicePopovers();
}, true);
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
if (_riStart) _riStart.textContent = "Бросок d" + sides + "…";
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
          : (mode === 'dis' ? 'Помеха: ' + r1 + ' и ' + r2 : 'Кубик: d' + sides + modeLabel);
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
  try { _updateDiceHistoryBadge(); } catch (e) {}
}, { qty: qty });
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
  var openArena = opts.openArena !== false;
  if (openArena) { try { openDiceModalForRoll(); selectDie(sides); } catch (e) {} } // PLAY7-3 (PT-816): в окне — та же кость, что брошена
  _qrsDismissed = false;
  var r1 = Math.floor(Math.random() * sides) + 1;
  var r2 = (mode === 'adv' || mode === 'dis') ? Math.floor(Math.random() * sides) + 1 : null;
  var pre = _quickRollCompute(sides, mod, mode, r1, r2);
  var qty = (mode === 'adv' || mode === 'dis') ? 2 : 1;
  var time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  var _logId = (window.AppLog ? AppLog.newId('roll') : null);
  if (window.AppLog) AppLog.action('dice', label + ' — старт (d' + sides + (mod ? (mod > 0 ? '+' : '') + mod : '') + ', ' + mode + ')', { sides: sides, mod: mod, mode: mode }, _logId);
  var _rb = $("dice-result-big"); if (_rb) _rb.textContent = '…';
  var _ri = $("dice-result-info"); if (_ri) _ri.textContent = 'Бросок ' + label + '…';
  var _rx = $("dice3d-result"); if (_rx) _rx.classList.remove('crit-success', 'crit-fail');
  animateDice3d(sides, pre.natural, function(v1, v2) {
    var rr1 = r1, rr2 = r2;
    if (typeof v1 === 'number' && !isNaN(v1)) {
      rr1 = v1;
      if ((mode === 'adv' || mode === 'dis') && typeof v2 === 'number' && !isNaN(v2)) rr2 = v2;
    }
    var comp = _quickRollCompute(sides, mod, mode, rr1, rr2);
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
    try { showToast(_quickRollToastText(label, comp, mod), comp.isCrit ? 'success' : comp.isFail ? 'error' : 'info'); } catch (e) {}
    var rec = _quickRollRecord(label, sides, mod, comp, rr1, rr2, time);
    if (src) rec.src = src;
    diceHistory.unshift(rec);
    _setSettledDice(sides, (comp.mode === 'adv' || comp.mode === 'dis') ? [rr1, rr2] : [comp.natural]);
    _emitDiceRolled({ sides: sides, result: comp.total, natural: comp.natural, mode: comp.mode, label: label });
    if (diceHistory.length > 10) diceHistory.pop();
    try { renderDiceHistory(); } catch (e) {}
    try { _updateDiceHistoryBadge(); } catch (e) {}
    try { renderQuickRollStrip(); } catch (e) {}
    if (window.AppLog) AppLog.action('dice', label + ' = ' + comp.total + (comp.isCrit ? ' (крит)' : comp.isFail ? ' (провал)' : ''), { total: comp.total, natural: comp.natural }, _logId);
    // FIN-7: колбэк с готовым результатом (после записи в историю). Изолирован
    // в try/catch — ошибка потребителя (напр. спасбросок концентрации) не должна
    // ронять отрисовку броска.
    if (typeof opts.onResult === 'function') { try { opts.onResult(comp); } catch (e) {} }
  }, { qty: qty });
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
  try { openDiceModal(); } catch (e) {}
  try { toggleDicePopover('history'); } catch (e) {}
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
var DICE_THEME_COLORS = {
  steel: '#c0c5ca',
  rock: '#b7aca1',
  wooden: '#b78a55',
  smooth: '#3a6ea5',
  // КУБЫ-2: текстурные темы (материал «standard»), themeColor движком не применяется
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
  if (_diceGotDefault()) return document.documentElement.getAttribute('data-theme') === 'light' ? '#6e5a42' : '#d8cbb0';
  return DICE_THEME_COLORS[_getDiceTheme()] || '#c0c5ca';
}
function setDiceTheme(name) {
  if (DICE_THEMES.indexOf(name) === -1) return;
  try { localStorage.setItem('dnd_diceTheme', name); localStorage.removeItem('diceTheme'); } catch (e) {}
  _syncDiceThemeButtons();
  if (_diceBoxInstance) _diceBoxInstance.updateConfig({ theme: name, themeColor: DICE_THEME_COLORS[name] });
}
function _syncDiceThemeButtons() {
  var active = _getDiceTheme();
  document.querySelectorAll('.dice-theme-btn').forEach(function(b) {
    b.classList.toggle('is-active', b.getAttribute('data-dice-theme') === active);
  });
}
document.addEventListener('DOMContentLoaded', _syncDiceThemeButtons);

// КУБЫ-1: звуки кубов (бросок / крит / провал). По умолчанию выключены; выключено — файлы не грузятся.
var DICE_SOUND_FILES = {
  roll: 'assets/dice-sounds/roll.ogg',
  crit: 'assets/dice-sounds/crit.ogg',
  fail: 'assets/dice-sounds/fail.ogg'
};
var _diceSoundCache = {};
function _getDiceSound() {
  try { return _diceLsGet('diceSound') === '1'; } catch (e) {}
  return false;
}
function setDiceSound(on) {
  try { localStorage.setItem('dnd_diceSound', on ? '1' : '0'); localStorage.removeItem('diceSound'); } catch (e) {}
  _syncDiceSoundButtons();
  if (on) playDiceSound('roll');
}
function _syncDiceSoundButtons() {
  var on = _getDiceSound();
  document.querySelectorAll('.dice-sound-btn').forEach(function(b) {
    b.classList.toggle('is-active', (b.getAttribute('data-dice-sound') === '1') === on);
  });
}
document.addEventListener('DOMContentLoaded', _syncDiceSoundButtons);
// Чистая функция: какой звук играть по результату. Крит важнее провала (преимущество 20 и 1).
function _diceSoundKind(sides, v1, v2) {
  if (sides !== 20) return null;
  if (v1 === 20 || v2 === 20) return 'crit';
  if (v1 === 1 || v2 === 1) return 'fail';
  return null;
}
function playDiceSound(kind) {
  try {
    if (!_getDiceSound() || !DICE_SOUND_FILES[kind] || typeof Audio !== 'function') return;
    var a = _diceSoundCache[kind];
    if (!a) { a = _diceSoundCache[kind] = new Audio(DICE_SOUND_FILES[kind]); a.preload = 'auto'; }
    a.currentTime = 0;
    var p = a.play();
    if (p && typeof p.catch === 'function') p.catch(function() {});
  } catch (e) {}
}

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
  document.querySelectorAll('.dice-bg-btn').forEach(function(b) {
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
      theme: _getDiceTheme(),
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
    try {
      if (box.canvas && (box.canvas.width === 0 || box.canvas.height === 0)) {
        setTimeout(function () {
          try {
            if (box.canvas && (box.canvas.width === 0 || box.canvas.height === 0)) {
              window.dispatchEvent(new Event('resize'));
              if (typeof box.resize === 'function') box.resize();
            }
          } catch (e) {}
        }, 320);
      }
    } catch (e) {}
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
  var qty = (opts && opts.qty) ? opts.qty : 1;
  var reduced = prefersReducedMotion();
  // UX-3: открыть полноэкранный оверлей с броском (телефон и ПК)
  try { _setDiceSettled(false); } catch (e) {}
  playDiceSound('roll');
  try { showDiceRollOverlay(); } catch (e) {}
  // v3.17: импульс космо-арены (shockwave + ускорение орбит на 1с)
  try { if (window.DiceArenaBg) window.DiceArenaBg.pulse(); } catch (e) {}
  if (reduced) {
    setTimeout(function() { callback(); }, 30);
    return;
  }
  // Если 3D-модуль вообще не загружен (file:// без HTTP-сервера) — сразу 2D-fallback
  // PERF-5: модуль ленивый — пока грузится, бросок 2D, а загрузка стартует сейчас
  if (typeof window.DiceBox !== 'function') {
    if (typeof window.ensureDiceBox === 'function' && location.protocol !== 'file:') {
      window.ensureDiceBox().catch(function() {});
    }
    animateDice2d(sides, result, callback, opts);
    return;
  }
  // DICEFIX-1: interrupt-семантика. Новый бросок, пока предыдущий ещё катится,
  // мгновенно финализирует его precomputed-результатом (callback без аргументов —
  // rollDice() оставит свои r1/r2). Ждать смысла нет: roll() библиотеки всё равно
  // сотрёт и кость, и коллекцию предыдущего, результата от физики уже не будет.
  if (_dice3dActiveRoll && !_dice3dActiveRoll.done) {
    var prev = _dice3dActiveRoll;
    prev.done = true;
    clearTimeout(prev.timer);
    try { if (_diceDbg()) console.log('[DiceBox] бросок прерван новым (sides=' + prev.sides + ')'); } catch (e) {}
    _applyDiceCritGlow(prev.sides, prev.result);
    try { prev.callback(); } catch (e) {}
  }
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
    // Страховка от 0×0-буфера WebGL: если init случился при ещё не раскрытой модалке,
    // кость отрисуется в нулевой фреймбуфер = невидима. Форсим ресайз под контейнер.
    try {
      if (box.canvas && (box.canvas.width === 0 || box.canvas.height === 0)) {
        window.dispatchEvent(new Event('resize'));
        if (typeof box.resize === 'function') { try { box.resize(); } catch (e) {} }
        // Ресайз мог не примениться (оверлей ещё в transition) — добиваем после него.
        setTimeout(function () {
          try {
            if (box.canvas && (box.canvas.width === 0 || box.canvas.height === 0)) {
              window.dispatchEvent(new Event('resize'));
              if (typeof box.resize === 'function') box.resize();
            }
          } catch (e) {}
        }, 320);
      }
    } catch (e) {}
    // DICEFIX-1: промис roll() резолвится результатами ИМЕННО этого броска
    // ([{value, sides, ...}]) — в отличие от box.onRollComplete, который
    // перезаписывался каждым новым броском и терял ранние. Явный clear() перед
    // roll() не нужен — roll() чистит стол сам. Промис прерванного броска не
    // резолвится никогда (коллекцию стёр clear() следующего) — guard по roll.done.
    // Синхронный throw из roll() (тема ещё не загружена) уходит во внешний
    // .catch → animateDice2d.
    // РОСТ-17: формула катит все свои группы разом (opts.groups), остальное — одну
    var notation = (opts && opts.groups) ? opts.groups : [{ qty: qty, sides: sides }];
    box.roll(notation, { theme: _getDiceTheme(), themeColor: _getDiceThemeColor() }).then(function(rolls) {
      if (roll.done) return;
      roll.done = true;
      clearTimeout(roll.timer);
      if (_dice3dActiveRoll === roll) _dice3dActiveRoll = null;
      _diceBoxConsecutiveTimeouts = 0;
      var v1, v2, vAll, byGroup;
      try {
        // PLAY2-1: грань, которую физика не распознала, библиотека отдаёт как 0 —
        // такое значение не берём, потребитель останется на precomputed.
        v1 = rolls && rolls[0] ? _diceFaceValue(rolls[0], sides) : undefined;
        v2 = rolls && rolls[1] ? _diceFaceValue(rolls[1], sides) : undefined;
        // DICE-UI: третьим аргументом отдаём ВСЕ значения физики. Сигнатура
        // callback(v1, v2) сохранена — на неё завязан app-inventory.js.
        vAll = (rolls || []).map(function (r) { return _diceFaceValue(r, sides); });
        // по группам броска: groupId после clear() в roll() идёт с нуля по порядку нотации
        if (opts && opts.groups) {
          byGroup = opts.groups.map(function () { return []; });
          (rolls || []).forEach(function (r) { if (r && byGroup[r.groupId]) byGroup[r.groupId].push(_diceFaceValue(r, sides)); });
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
      _applyDiceCritGlow(sides, v1, v2);
      callback(v1, v2, vAll, byGroup);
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
  var qty = (opts && opts.qty) ? opts.qty : 1;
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
      _applyDiceCritGlow(sides, result, result2);
      try { callback(result, result2); } catch(e) {}
    }
  }
  requestAnimationFrame(tick);
}
window.animateDice2d = animateDice2d;

// DICE2-5: кратковременный glow контейнера кубиков на крит. d20.
function _applyDiceCritGlow(sides, v1, v2) {
  if (sides !== 20) return;
  playDiceSound(_diceSoundKind(sides, v1, v2));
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
  var primaryIdx = 0;
  for (var gi = 1; gi < groups.length; gi++) {
    if (groups[gi].count > groups[primaryIdx].count) primaryIdx = gi;
  }
  var primary = groups[primaryIdx];
  var precompPrimarySum = rollsByGroup[primaryIdx].reduce(function(a, b){ return a + b; }, 0);
  var timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  var resultBig = $("dice-result-big");
  var resultInfo = $("dice-result-info");
  if (resultBig) resultBig.textContent = '…';
  if (resultInfo) resultInfo.textContent = 'Бросок ' + (label ? label + ' · ' : '') + canon + '…';
  var dualEl = $("dice-dual-display");
  if (dualEl) dualEl.style.display = 'none';
  if (window.AppLog) AppLog.action('dice', 'формула ' + canon + (label ? ' (' + label + ')' : '') + ' — старт', { sides: primary.sides });

  // РОСТ-17: на стол идут все группы формулы, не больше 20 костей всего
  var left3d = 20;
  var groups3d = groups.map(function (g) {
    var q = Math.max(0, Math.min(g.count, left3d));
    left3d -= q;
    return { qty: q, sides: g.sides };
  });
  animateDice3d(primary.sides, precompPrimarySum, function(v1, v2, vAll, byGroup) {
    // Сверка основной группы с физикой. Раньше сверялись только 1 и 2 кубика, а
    // при трёх и больше в разбивке оставались предрасчитанные числа — на столе
    // лежало одно, в тексте стояло другое. Пока кости лежали кучей, этого никто
    // не читал; после подачи лицом к игроку расхождение стало очевидным.
    var okAll = Array.isArray(vAll) && vAll.length === primary.count &&
      vAll.every(function (n) { return typeof n === 'number' && !isNaN(n); });
    if (Array.isArray(byGroup)) {
      groups.forEach(function (g, i) {
        var got = byGroup[i];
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
    if (label) {
      var ri = $("dice-result-info");
      if (ri) ri.textContent = label + ' · ' + ri.textContent;
    }
    diceHistory.unshift({ sides: primary.sides, result: res.total, mode: 'custom', formula: canon, label: label || undefined, detail: res.detail || undefined, time: timestamp, src: src || undefined });
    if (diceHistory.length > 10) diceHistory.pop();
    renderDiceHistory();
    try { _updateDiceHistoryBadge(); } catch (e) {}
    if (window.AppLog) AppLog.action('dice', 'формула ' + canon + ' = ' + res.total + (label ? ' (' + label + ')' : ''), { total: res.total });
    if (typeof opts.onResult === 'function') { try { opts.onResult(res); } catch (e) {} }
  }, { qty: Math.min(primary.count, 10), groups: groups3d.filter(function (g) { return g.qty > 0; }) });
  return parsed;
}
window.rollFormula = rollFormula;

// UX-2: общий обработчик «своей формулы» — оба инпута (main и поповер) зовут его.
// CAST-3: стал обёрткой над rollFormula; на себе — только показ ошибки парсинга.
function _rollFormulaFrom(inputId) {
  var input = document.getElementById(inputId) || document.getElementById('dice-custom-input');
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
  if (to && to.closest && to.closest(".dice-formula-panel, .saved-roll-form")) return;
  var v = (input.value || "").trim();
  if (!v) return;
  var p = parseDiceFormula(input.id === "saved-roll-formula" ? _savedRollFormula(v) : v);
  if (!p.ok) showFieldError(input, p.error, _diceFieldErrOpts(input));
}

// UX-2: поповер-инпут «своя формула» — тот же общий обработчик.
function rollCustomFormula() {
  try { _rollFormulaFrom('dice-custom-input'); } catch (e) {}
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
const modeTag = record.mode === 'adv' ? ' ▲' : record.mode === 'dis' ? ' ▼' : '';
// UX-5: для бросков с листа (quickRoll) показываем подпись («Спас. Ловкость»),
// иначе — формулу (custom) или «dN».
var label;
if (record.label) label = escapeHtml(record.label) + modeTag;
else if (record.mode === 'custom') label = record.formula || "custom";
else label = "к" + record.sides + modeTag;
// PLAY5-8 (PT-384/605): разбивка «8 + 5» у бросков с модификатором и формула урона
var parts = record.detail ? escapeHtml(record.detail) : (record.natural != null && record.mod ? record.natural + (record.mod < 0 ? " − " + (-record.mod) : " + " + record.mod) : "");
if (parts) label += " · " + parts;
div.innerHTML = "<span>" + label + " (" + record.time + (record.src ? " · " + escapeHtml(record.src) : "") + ")</span><span>" + record.result + "</span>";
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
var DICE_FAN_SHAPE = {
  4:   '<polygon points="12,3 22,20 2,20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 3v17" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  6:   '<rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  8:   '<polygon points="12,2 21,12 12,22 3,12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 12h18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  10:  '<polygon points="12,2 21,10 12,22 3,10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 10l9 4 9-4M12 14v8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>',
  12:  '<polygon points="12,2 21,8.5 18.5,20 5.5,20 3,8.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><polygon points="12,7 16,10 14.5,15 9.5,15 8,10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  20:  '<path d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 6.6 17.4 15.9H6.6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
  100: '<polygon points="12,3 22,12 12,21 2,12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.3"/>'
};
var _selectedDie = 20;

function _diceShapeSvg(sides, size) {
  var d = DICE_FAN_SHAPE[sides] || DICE_FAN_SHAPE[20];
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true"' +
         ' style="display:block">' + d + '</svg>';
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
      ' onclick="selectDie(' + s + ')" aria-label="Выбрать к' + s + '">' +
      '<span class="dice-fan-glyph">' + _diceShapeSvg(s, 28) + '</span>' +
      '<span class="dice-fan-label">к' + s + '</span>' +
      '</button>';
  }
  fan.innerHTML = html;
  _paintSelectedDie(true);
}

// Крупная кость сверху + подпись действия. instant=true — без анимации
// (первая отрисовка), иначе проигрываем «представление» новой кости.
function _paintSelectedDie(instant) {
  var glyph = document.getElementById('dice-pick-glyph');
  var label = document.getElementById('dice-pick-label');
  var pick = document.getElementById('dice-pick');
  if (glyph) {
    glyph.innerHTML = _diceHeroSvg(_selectedDie);
    if (!instant && !prefersReducedMotion()) {
      glyph.classList.remove('is-swap');
      void glyph.offsetWidth;   // рестарт анимации
      glyph.classList.add('is-swap');
    }
  }
  if (label) label.textContent = 'к' + _selectedDie;
  if (pick) pick.setAttribute('aria-label', 'Бросить к' + _selectedDie);
  // Преимущество и помеха есть только у d20 — на остальных костях строку режима
  // прячем через visibility, чтобы окно не прыгало. Выбранный режим не сбрасываем:
  // вернёшься к d20 — он на месте.
  var seg = document.getElementById('dice-mode-segment');
  if (seg) seg.classList.toggle('is-off', _selectedDie !== 20);
  _paintDiceMode();
}

// Крупная кость: внешний контур дважды залит фоном окна (--bg-0 и поверх
// --surface-pop, как у .dice-modal-content), чтобы тень второй к20 не просвечивала.
function _diceHeroSvg(sides) {
  var d = DICE_FAN_SHAPE[sides] || DICE_FAN_SHAPE[20];
  var outer = d.match(/^<[^>]*\/>/)[0];
  return '<svg viewBox="0 0 24 24" aria-hidden="true" style="display:block">' +
    outer.replace(/^<(\w+)/, '<$1 class="dice-pick-fill"') +
    outer.replace(/^<(\w+)/, '<$1 class="dice-pick-fill dice-pick-fill-top"') +
    d + '</svg>';
}

// Преимущество/помеха у d20: за крупной костью встаёт вторая, подсказка меняется.
function _paintDiceMode() {
  var mode = window.__diceSelectedMode || 'normal';
  var two = _selectedDie === 20 && mode !== 'normal';
  var ghost = document.getElementById('dice-pick-ghost');
  if (ghost) {
    if (two && !ghost.childElementCount) ghost.innerHTML = _diceShapeSvg(20, 24);
    ghost.hidden = !two;
  }
  var hint = document.getElementById('dice-pick-hint');
  if (hint) hint.textContent = two
    ? (mode === 'adv' ? 'Два к20, берётся больший' : 'Два к20, берётся меньший')
    : 'Нажмите на\u00a0кость, чтобы бросить';
}

// Выбор кости в веере. Бросок не запускает — только меняет выбранную.
function selectDie(sides) {
  if (!DICE_FAN_SHAPE[sides] || sides === _selectedDie) return;
  _selectedDie = sides;
  var items = document.querySelectorAll('#dice-fan .dice-fan-item');
  for (var i = 0; i < items.length; i++) {
    var on = parseInt(items[i].getAttribute('data-sides'), 10) === sides;
    items[i].classList.toggle('is-sel', on);
    items[i].setAttribute('aria-checked', on ? 'true' : 'false');
    if (on && !prefersReducedMotion()) {
      items[i].classList.remove('is-pick');
      void items[i].offsetWidth;
      items[i].classList.add('is-pick');
    }
  }
  _paintSelectedDie(false);
}

// Главное действие модалки. Для d20 идём через режим (преимущество/помеха),
// у остальных костей режима нет — обычный бросок.
function rollSelectedDie() {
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
  btn.classList.toggle('is-open', open);
  btn.textContent = open ? 'Скрыть формулу' : 'Формула';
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
    selectDie(DICE_FAN_ORDER[parseInt(e.key, 10) - 1]);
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
