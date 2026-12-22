// ============================================================
// app-settings.js — Оформление и настройки: тема и акцент, редакция,
// раскладка статов, плотность, масштаб шрифта, стекло, фон, модалка настроек
// ============================================================

// UI-1: тема (Тёмная / Светлая / Системная)
var THEMES = ['dark', 'light', 'auto'];
function _getTheme() {
  try {
    var t = localStorage.getItem('dnd_theme');
    if (THEMES.indexOf(t) !== -1) return t;
  } catch (e) {}
  return 'dark';
}
function _isEffectiveLight(t) {
  if (t === 'light') return true;
  if (t === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) return true;
  return false;
}
// Резолвит 'auto' в фактическое 'dark'/'light' через matchMedia.
// 'light'/'dark' возвращаются как есть.
function _resolveTheme(t) {
  if (t === 'light' || t === 'dark') return t;
  if (t === 'auto') return _isEffectiveLight('auto') ? 'light' : 'dark';
  return 'dark';
}
function _applyTheme(t) {
  // На <html> ставим резолвленную тему ('dark'/'light'), чтобы CSS-правила
  // [data-theme="dark"] / [data-theme="light"] всегда срабатывали корректно
  // независимо от того, как браузер интерпретирует prefers-color-scheme.
  // В localStorage (через setTheme) сохраняется исходный выбор пользователя.
  document.documentElement.setAttribute('data-theme', _resolveTheme(t));
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', _isGot()
    ? (_isEffectiveLight(t) ? '#ebdec3' : '#0d171f')
    : (_isEffectiveLight(t) ? '#e1e4eb' : '#050a14'));
  // Обновить тему кубиков (цвет акцента)
  if (typeof _diceBoxInstance !== 'undefined' && _diceBoxInstance) {
    try { _diceBoxInstance.updateConfig({ themeColor: _getDiceThemeColor() }); } catch(e) {}
  }
}
function setTheme(name) {
  if (THEMES.indexOf(name) === -1) return;
  try { localStorage.setItem('dnd_theme', name); } catch (e) {}
  _applyTheme(name);
  _syncThemeButtons();
}
function _syncThemeButtons() {
  var active = _getTheme();
  document.querySelectorAll('.theme-picker-btn[data-theme-btn]').forEach(function(b) {
    b.classList.toggle('is-active', b.getAttribute('data-theme-btn') === active);
  });
}
document.addEventListener('DOMContentLoaded', _syncThemeButtons);

// UI-2: акцент (8 пресетов)
// РД-2: ember (#f38536) — по умолчанию
var ACCENTS = ['gold','emerald','ruby','amethyst','sapphire','copper','silver','graphite','ember'];
function _getAccent() {
  try {
    var a = localStorage.getItem('dnd_accent');
    if (ACCENTS.indexOf(a) !== -1) return a;
  } catch (e) {}
  return 'ember';
}
// Киноварь — цвет «Готики», пока акцент не выбран: ключа dnd_accent нет, на <html> стоит data-got-acc
function _hasAccent() {
  try { return ACCENTS.indexOf(localStorage.getItem('dnd_accent')) !== -1; } catch (e) { return false; }
}
function _applyAccent(name, own) {
  if (own && !_hasAccent()) document.documentElement.setAttribute('data-got-acc', '');
  else document.documentElement.removeAttribute('data-got-acc');
  if (name === 'gold') document.documentElement.removeAttribute('data-accent');
  else document.documentElement.setAttribute('data-accent', name);
  if (typeof _diceBoxInstance !== 'undefined' && _diceBoxInstance) {
    try { _diceBoxInstance.updateConfig({ themeColor: _getDiceThemeColor() }); } catch(e) {}
  }
}
function setAccent(name) {
  if (name !== 'cinnabar' && ACCENTS.indexOf(name) === -1) return;
  try {
    if (name === 'cinnabar') localStorage.removeItem('dnd_accent');
    else localStorage.setItem('dnd_accent', name);
  } catch (e) {}
  // UI-3: ручной выбор чипа выключает авто-режим
  if (_getAutoAccent()) {
    try { localStorage.setItem('dnd_auto_accent', '0'); } catch (e) {}
    _syncAutoAccentToggle();
  }
  _applyAccent(_getAccent(), true);
  _syncAccentButtons();
}
function _syncAccentButtons() {
  var auto = _getAutoAccent();
  var active = _isGot() && !_hasAccent() ? 'cinnabar' : _getAccent();
  if (auto) {
    var ch = (typeof getCurrentChar === 'function') ? getCurrentChar() : null;
    if (ch && ch.class) active = _accentForClass(ch.class);
  }
  document.querySelectorAll('.accent-chip').forEach(function(b) {
    b.classList.toggle('is-active', b.getAttribute('data-accent-btn') === active);
    b.classList.toggle('is-disabled', auto);
    b.disabled = auto;
  });
}
document.addEventListener('DOMContentLoaded', _syncAccentButtons);

// UI-3: авто-акцент по классу активного персонажа
var CLASS_ACCENT_MAP = {
  "Варвар":     "ruby",
  "Бард":       "copper",
  "Воин":       "silver",
  "Волшебник":  "sapphire",
  "Друид":      "emerald",
  "Жрец":       "gold",
  "Колдун":     "amethyst",
  "Монах":      "copper",
  "Паладин":    "gold",
  "Плут":       "graphite",
  "Следопыт":   "emerald",
  "Чародей":    "ruby",
  "Изобретатель": "copper"
};
function _getAutoAccent() {
  // UI6-1: авто-акцент по классу включён по умолчанию. Явный выбор сохраняем:
  // '1' → вкл, '0' → выкл. Если ключа нет — авто ON только когда пользователь
  // не выбирал акцент вручную (dnd_accent отсутствует); иначе уважаем его выбор.
  try {
    var v = localStorage.getItem('dnd_auto_accent');
    if (v === '1') return true;
    if (v === '0') return false;
    // РД-2 (П-2): без явного выбора авто-акцент выключен
    return false;
  } catch (e) { return false; }
}
function _accentForClass(cls) {
  return CLASS_ACCENT_MAP[cls] || 'gold';
}
function _applyClassAccent(cls) {
  _applyAccent(_accentForClass(cls));
}
function _refreshAccent() {
  if (_getAutoAccent()) {
    var ch = (typeof getCurrentChar === 'function') ? getCurrentChar() : null;
    if (ch && ch.class) { _applyClassAccent(ch.class); _syncAccentButtons(); return; }
  }
  _applyAccent(_getAccent(), true);
  _syncAccentButtons();
}
function setAutoAccent(on) {
  try { localStorage.setItem('dnd_auto_accent', on ? '1' : '0'); } catch (e) {}
  _syncAutoAccentToggle();
  _refreshAccent();
}
function _syncAutoAccentToggle() {
  var active = _getAutoAccent() ? 'on' : 'off';
  document.querySelectorAll('[data-auto-accent-btn]').forEach(function (b) {
    b.classList.toggle('is-active', b.getAttribute('data-auto-accent-btn') === active);
  });
}
document.addEventListener('DOMContentLoaded', function() {
  _syncAutoAccentToggle();
  _refreshAccent();
});

// UI6-3 / E24-0: переключатель редакции правил на главной = редакция ПО УМОЛЧАНИЮ
// для новых персонажей (createNewCharacter читает getEdition()), не глобальный
// режим приложения. Каждый персонаж хранит свою char.edition.
//
// E24-16: бета-гейт снят — редакция 2024 выбирается всеми.
function getEdition() {
  try {
    var e = localStorage.getItem('dnd_edition');
    if (e === '2024') return '2024';
    if (e === '2014') return '2014';
  } catch (e) {}
  return '2014';
}
function setEdition(ed) {
  var val = (ed === '2024') ? '2024' : '2014';
  try { localStorage.setItem('dnd_edition', val); } catch (e) {}
  if (val === '2024' && typeof window.ensureEdition2024 === 'function') window.ensureEdition2024().catch(function () {});
  _syncEditionButtons();
  if (typeof showToast === 'function') {
    showToast('Редакция по\u00a0умолчанию: ' + val, 'success');
  }
}
function _syncEditionButtons() {
  var ed = getEdition();
  var b14 = document.getElementById('edition-btn-2014');
  var b24 = document.getElementById('edition-btn-2024');
  if (b14) b14.classList.toggle('active', ed === '2014');
  if (b24) b24.classList.toggle('active', ed === '2024');
}
document.addEventListener('DOMContentLoaded', _syncEditionButtons);

// UI6-4: раскладка листа характеристик.
//  '2024'    — спасброски/навыки внутри карточек характеристик (вид по умолчанию);
//  'classic' — классическая сетка 6/3 + отдельные аккордеоны спасбросков/навыков.
// Layout-only: схема персонажа и контракт ID не меняются. Один дом для каждой
// строки — initSaves/initSkills рендерят в контейнер по текущему layout
// (_statsRowTarget), при переключении _placeStatRows переносит готовые DOM-узлы
// (состояние чекбоксов/бонусов едет с узлами → reload не нужен).
var STATS_LAYOUTS = ['2024', 'classic'];
function _getStatsLayout() {
  try {
    var v = localStorage.getItem('dnd_stats_layout');
    if (STATS_LAYOUTS.indexOf(v) !== -1) return v;
  } catch (e) {}
  return '2024';
}
function _applyStatsLayout(name) {
  // Атрибут выставляется всегда (оба режима имеют свои правила в CSS).
  document.documentElement.setAttribute('data-stats-layout', name);
}
// STYLE-8a2: вид 2024 — реестр в один столбец, строка характеристики одинакова
// на ПК и на телефоне. Прежняя ветка «≤767px выносим спасброски/навыки в
// legacy-аккордеоны» была нужна двухколоночным карточкам и снята вместе с ними.
function _statsInCards() { return _getStatsLayout() === '2024'; }
// Контейнер-дом для строки спасброска/навыка в текущем layout.
//  kind='save', key=ключ характеристики (str…cha);
//  kind='skill', key=характеристика навыка (skills[i].stat).
function _statsRowTarget(kind, key) {
  if (kind === 'save') {
    if (_statsInCards()) {
      var sslot = document.getElementById('abil-save-slot-' + key);
      if (sslot) return sslot;
    }
    return document.getElementById('saves-grid');
  }
  if (kind === 'skill') {
    if (_statsInCards()) {
      var kslot = document.getElementById('abil-skills-slot-' + key);
      if (kslot) return kslot;
    }
    return document.getElementById('skills-container');
  }
  return null;
}
// Перенос уже отрисованных строк в дом текущего layout (без перерисовки → состояние сохраняется).
function _placeStatRows() {
  if (typeof SAVES_DATA !== 'undefined' && SAVES_DATA && SAVES_DATA.forEach) {
    SAVES_DATA.forEach(function(save) {
      var node = document.getElementById('save-item-' + save.key);
      var target = _statsRowTarget('save', save.key);
      if (node && target && node.parentNode !== target) target.appendChild(node);
    });
  }
  if (typeof skills !== 'undefined' && skills && skills.forEach) {
    skills.forEach(function(skill, i) {
      var node = document.getElementById('skill-row-' + i);
      var target = _statsRowTarget('skill', skill.stat);
      if (node && target && node.parentNode !== target) target.appendChild(node);
    });
  }
  if (typeof _customSkillRows !== 'undefined') {
    _customSkillRows.forEach(function(r, i) {
      var node = document.getElementById('cskill-row-' + i);
      var target = _statsRowTarget('skill', r.stat);
      if (node && target && node.parentNode !== target) target.appendChild(node);
    });
  }
}
function setStatsLayout(name) {
  if (STATS_LAYOUTS.indexOf(name) === -1) return;
  try { localStorage.setItem('dnd_stats_layout', name); } catch (e) {}
  _applyStatsLayout(name);
  _placeStatRows();
  _syncStatsLayoutButtons();
}
function _syncStatsLayoutButtons() {
  var active = _getStatsLayout();
  document.querySelectorAll('.theme-picker-btn[data-stats-layout-btn]').forEach(function(b) {
    b.classList.toggle('is-active', b.getAttribute('data-stats-layout-btn') === active);
  });
}
document.addEventListener('DOMContentLoaded', function() {
  _applyStatsLayout(_getStatsLayout());
  _syncStatsLayoutButtons();
});


// ЗАМОК-1: замок листа после создания (ключ dnd_sheet_lock, по умолчанию вкл.).
// Выкл. → isSheetLocked() всегда false, кнопки и плашка замка скрыты.
function _getSheetLock() {
  try { return localStorage.getItem('dnd_sheet_lock') !== '0'; } catch (e) {}
  return true;
}
function setSheetLock(on) {
  try { localStorage.setItem('dnd_sheet_lock', on ? '1' : '0'); } catch (e) {}
  _syncSheetLockButtons();
  if (typeof applySheetLockUI === 'function') applySheetLockUI();
}
function _syncSheetLockButtons() {
  var active = _getSheetLock() ? 'on' : 'off';
  document.querySelectorAll('[data-sheet-lock-btn]').forEach(function (b) {
    b.classList.toggle('is-active', b.getAttribute('data-sheet-lock-btn') === active);
  });
}

// PLAY-1: «Не гасить экран» (ключ dnd_wake_lock, по умолчанию выкл.). Браузер снимает
// блокировку, когда вкладка скрыта, — на visibilitychange запрашиваем заново.
// Где Wake Lock API нет, строка настройки скрыта.
var _wakeLock = null;
function _wakeLockSupported() { return !!(navigator.wakeLock && navigator.wakeLock.request); }
function _getWakeLockOn() {
  try { return localStorage.getItem('dnd_wake_lock') === '1'; } catch (e) {}
  return false;
}
function _applyWakeLock() {
  if (!_wakeLockSupported()) return;
  if (_getWakeLockOn() && document.visibilityState === 'visible') {
    if (_wakeLock) return;
    navigator.wakeLock.request('screen').then(function (s) {
      _wakeLock = s;
      s.addEventListener('release', function () { if (_wakeLock === s) _wakeLock = null; });
      if (!_getWakeLockOn()) _applyWakeLock();
    }).catch(function () { _wakeLock = null; });
  } else if (_wakeLock) {
    var s = _wakeLock;
    _wakeLock = null;
    try { s.release(); } catch (e) {}
  }
}
function setWakeLock(on) {
  try { localStorage.setItem('dnd_wake_lock', on ? '1' : '0'); } catch (e) {}
  _syncWakeLockButtons();
  _applyWakeLock();
}
function _syncWakeLockButtons() {
  var row = document.getElementById('wake-lock-row');
  if (row) row.hidden = !_wakeLockSupported();
  var active = _getWakeLockOn() ? 'on' : 'off';
  document.querySelectorAll('[data-wake-lock-btn]').forEach(function (b) {
    b.classList.toggle('is-active', b.getAttribute('data-wake-lock-btn') === active);
  });
}
// MOB-1: «Шапка уезжает при прокрутке» (ключ dnd_header_autohide, по умолчанию выкл.).
// Только мобильная ширина (<1024): вниз — шапка уходит, вверх — возвращается.
function _getHeaderAutohideOn() {
  try { return localStorage.getItem('dnd_header_autohide') === '1'; } catch (e) { return false; }
}
function setHeaderAutohide(on) {
  try { localStorage.setItem('dnd_header_autohide', on ? '1' : '0'); } catch (e) {}
  if (!on) document.body.classList.remove('header-hidden');
  _syncHeaderAutohideButtons();
}
function _syncHeaderAutohideButtons() {
  var active = _getHeaderAutohideOn() ? 'on' : 'off';
  document.querySelectorAll('[data-header-autohide-btn]').forEach(function (b) {
    b.classList.toggle('is-active', b.getAttribute('data-header-autohide-btn') === active);
  });
}
// MOB-5 Н4: «Вести опыт» (ключ dnd_track_xp, по умолчанию вкл.); выкл — игра по вехам,
// поле «Опыт» и строка до следующего уровня скрыты.
function _getTrackXpOn() {
  try { return localStorage.getItem('dnd_track_xp') !== '0'; } catch (e) { return true; }
}
function _applyTrackXp() {
  document.documentElement.classList.toggle('no-xp', !_getTrackXpOn());
}
function setTrackXp(on) {
  try { localStorage.setItem('dnd_track_xp', on ? '1' : '0'); } catch (e) {}
  _applyTrackXp();
  _syncTrackXpButtons();
}
function _syncTrackXpButtons() {
  var active = _getTrackXpOn() ? 'on' : 'off';
  document.querySelectorAll('[data-track-xp-btn]').forEach(function (b) {
    b.classList.toggle('is-active', b.getAttribute('data-track-xp-btn') === active);
  });
}
_applyTrackXp();
var _hdrLastY = 0;
window.addEventListener('scroll', function () {
  var y = window.pageYOffset || document.documentElement.scrollTop || 0;
  var hide = false;
  if (_getHeaderAutohideOn() && window.innerWidth < 1024) {
    var dy = y - _hdrLastY;
    if (Math.abs(dy) < 6) return;
    hide = dy > 0 && y > 60;
  }
  document.body.classList.toggle('header-hidden', hide);
  _hdrLastY = y;
}, { passive: true });
// PLAY-2: «Атака и урон одним нажатием» (ключ dnd_attack_damage, по умолчанию выкл.) —
// после броска атаки оружием сразу бросается урон (rollWeaponAttack, app-inventory.js).
function _getAttackDamageOn() {
  try { return localStorage.getItem('dnd_attack_damage') === '1'; } catch (e) { return false; }
}
function setAttackDamage(on) {
  try { localStorage.setItem('dnd_attack_damage', on ? '1' : '0'); } catch (e) {}
  _syncAttackDamageButtons();
}
function _syncAttackDamageButtons() {
  var active = _getAttackDamageOn() ? 'on' : 'off';
  document.querySelectorAll('[data-attack-damage-btn]').forEach(function (b) {
    b.classList.toggle('is-active', b.getAttribute('data-attack-damage-btn') === active);
  });
}
document.addEventListener('DOMContentLoaded', _syncAttackDamageButtons);
// ED-1: «Разделять редакции» (ключ dnd_edition_split, по умолчанию вкл.) — гримуар
// и пикер билдов показывают только редакцию персонажа / редакцию по умолчанию.
function isEditionSplit() {
  try { return localStorage.getItem('dnd_edition_split') !== '0'; } catch (e) { return true; }
}
function setEditionSplit(on) {
  try { localStorage.setItem('dnd_edition_split', on ? '1' : '0'); } catch (e) {}
  _syncEditionSplitButtons();
  if (typeof renderCharacterList === "function") renderCharacterList();
}
function _syncEditionSplitButtons() {
  var active = isEditionSplit() ? 'on' : 'off';
  document.querySelectorAll('[data-edition-split-btn]').forEach(function (b) {
    b.classList.toggle('is-active', b.getAttribute('data-edition-split-btn') === active);
  });
}
document.addEventListener('DOMContentLoaded', _syncEditionSplitButtons);
// DOP-3: экран «Книги и дополнения» — глобальный выбор книг (ключ dnd_books, data.js).
// Показываются только книги с контентом; авторское (HB) — отдельной строкой.
var BOOK_KIND_TITLES = { core: 'Основные книги', rules: 'Правила и\u00a0расы', setting: 'Сеттинги', adventure: 'Приключения' };
function openBooksScreen() {
  _renderBooksScreen();
  if (typeof showScreen === 'function') showScreen('books');
}
function _bookRowHtml(code, label) {
  var lbl = SOURCE_LABELS[code];
  var on = bookGloballyOn(code);
  return '<div class="theme-picker-row list-row">' +
    '<span class="theme-picker-label">' + escapeHtml(label || lbl.full) + ' <span class="books-short">· ' + escapeHtml(lbl.short) + '</span></span>' +
    '<div class="theme-picker-btns seg-group" role="radiogroup" aria-label="' + escapeHtml(lbl.full) + '">' +
      '<button type="button" class="theme-picker-btn seg' + (on ? ' is-active' : '') + '" onclick="setBookOn(\'' + code + '\',true)">Вкл</button>' +
      '<button type="button" class="theme-picker-btn seg' + (on ? '' : ' is-active') + '" onclick="setBookOn(\'' + code + '\',false)">Выкл</button>' +
    '</div></div>';
}
function _renderBooksScreen() {
  var body = document.getElementById('books-body');
  if (!body) return;
  var codes = booksWithContent();
  var _offNow = booksOff().filter(function (c) { return c !== 'HB' && c.indexOf('HB:') !== 0; });
  var _isAll = _offNow.length === 0;
  var _isPhb = BOOK_CODES.filter(function (c) { return c !== 'HB'; }).every(function (c) { return _offNow.indexOf(c) !== -1; });
  var html = '<div class="theme-picker-row list-row">' +
    '<span class="theme-picker-label">Быстрый выбор</span>' +
    '<div class="theme-picker-btns seg-group">' +
      '<button type="button" class="theme-picker-btn seg' + (_isPhb ? ' is-active' : '') + '" onclick="setBooksPreset(\'phb\')" title="Только Книга игрока: дополнения скрыты">Только PHB</button>' +
      '<button type="button" class="theme-picker-btn seg' + (_isAll ? ' is-active' : '') + '" onclick="setBooksPreset(\'all\')" title="Все официальные книги; авторское не\u00a0меняется">Все официальные</button>' +
    '</div></div>';
  ['core', 'rules', 'setting', 'adventure'].forEach(function (kind) {
    var list = codes.filter(function (c) { return SOURCE_LABELS[c].kind === kind; });
    if (!list.length) return;
    html += '<h3 class="books-group-title">' + BOOK_KIND_TITLES[kind] + '</h3>';
    list.forEach(function (c) { html += _bookRowHtml(c); });
  });
  if (codes.indexOf('HB') !== -1) {
    html += '<h3 class="books-group-title">Авторское</h3>' + _bookRowHtml('HB', 'Подклассы не\u00a0из официальных книг');
  }
  // ХБП-2: пакеты хоумбрю — каждый отдельной книгой
  var packs = typeof PACKS !== 'undefined' ? PACKS : [];
  if (packs.length && typeof packByCode === 'function') {
    packByCode('');
    html += '<h3 class="books-group-title">Пакеты хоумбрю</h3>';
    packs.forEach(function (p) { html += _bookRowHtml('HB:' + p.id, p.name + ' · ' + p.edition); });
  }
  html += '<p class="ag-note">Книги персонажа выбираются в\u00a0листе, ряд «Дополнения». Там показываются только книги, включённые здесь.</p>';
  body.innerHTML = html;
}
function setBookOn(code, on) {
  var off = booksOff().filter(function (c) { return c !== code; });
  if (!on) off.push(code);
  setBooksOff(off);
  _afterBooksChange();
}
function setBooksPreset(which) {
  var hbOff = !bookGloballyOn('HB');
  var off = which === 'phb' ? BOOK_CODES.filter(function (c) { return c !== 'HB'; }) : [];
  if (hbOff) off.push('HB');
  // ХБП-2: пакеты, как и авторское, пресетом не меняются
  booksOff().forEach(function (c) { if (c.indexOf('HB:') === 0) off.push(c); });
  setBooksOff(off);
  _afterBooksChange();
}
function _afterBooksChange() {
  _renderBooksScreen();
  _syncBooksSummary();
  var char = (typeof currentId !== 'undefined' && currentId && typeof getCurrentChar === 'function') ? getCurrentChar() : null;
  if (!char || typeof renderBooksRow !== 'function') return;
  updateSubclassOptions();
  populateRaceSelect(char);
  safeSet('char-race', char.race);
  populateBackgroundSelect(char);
  safeSet('char-background', char.background);
  renderBooksRow();
}
function _syncBooksSummary() {
  var btn = document.getElementById('books-summary-btn');
  if (!btn) return;
  var codes = booksWithContent();
  var _t = codes.filter(bookGloballyOn).length + ' из ' + codes.length;
  btn.textContent = _t + ' ›';
  btn.setAttribute('aria-label', 'Книги и\u00a0дополнения: ' + _t);
}
document.addEventListener('DOMContentLoaded', _syncBooksSummary);
// ХБП-3: экран «Хоумбрю» — пакеты (app-io.js): вкл/выкл как книга HB:<id>, экспорт, удаление,
// импорт, новый пакет и вынос хоумбрю текущего персонажа в пакет.
var _hbNewOpen = false;
// ХБП-11: вкладки «Мои пакеты» / «Каталог»; каталог грузится при первом открытии вкладки.
var _hbTab = 'mine', _hbCatalog = null, _hbCatalogErr = '';
var PACK_SUBMIT_ISSUE_URL = 'https://github.com/D1MANYCH/dnd-app/issues/new?template=pack.yml';
var PACK_SUBMIT_TG_URL = 'https://t.me/dndlistru';
function hbSetTab(tab) {
  _hbTab = tab === 'catalog' ? 'catalog' : 'mine';
  if (_hbTab === 'catalog' && !_hbCatalog) hbCatalogLoad();
  else _renderHomebrewScreen();
}
function hbCatalogLoad() {
  _hbCatalog = 'loading'; _hbCatalogErr = '';
  _renderHomebrewScreen();
  loadPackCatalog().then(function (list) { _hbCatalog = list; }, function () {
    _hbCatalog = null;
    _hbCatalogErr = navigator.onLine === false ? 'Нет сети — каталог откроется, когда появится интернет.' : 'Каталог не загрузился.';
  }).then(function () { if (_hbTab === 'catalog') _renderHomebrewScreen(); });
}
function hbCatalogInstall(id) {
  var e = Array.isArray(_hbCatalog) && _hbCatalog.find(function (x) { return x.id === id; });
  if (!e) return;
  installCatalogPack(e).catch(function (err) {
    showToast(err && err.message && err.message !== 'net' ? err.message : 'Пакет «' + e.name + '» не загрузился — проверьте сеть', 'error');
  });
}
function _hbCatalogHtml(ed) {
  var html = '';
  if (_hbCatalog === 'loading') html += '<p class="ag-note">Загружаем каталог…</p>';
  else if (!Array.isArray(_hbCatalog)) {
    html += '<div class="theme-picker-row list-row"><span class="theme-picker-label">' + escapeHtml(_hbCatalogErr || 'Каталог не загрузился.') + '</span>' +
      '<button type="button" class="hp-act" onclick="hbCatalogLoad()">Повторить</button></div>';
  } else if (!_hbCatalog.length) html += '<p class="ag-note">В каталоге пока пусто.</p>';
  else {
    var list = _hbCatalog.slice().sort(function (a, b) { return (a.edition === ed ? 0 : 1) - (b.edition === ed ? 0 : 1); });
    list.forEach(function (e) {
      var st = packCatalogState(e);
      var meta = [e.author, 'v' + e.packVersion, e.edition, e.summary].filter(Boolean).join(' · ');
      var act = st === 'installed' ? '<span class="books-short">Установлен</span>'
        : '<button type="button" class="hp-act" onclick="hbCatalogInstall(\'' + e.id + '\')">' + (st === 'update' ? 'Обновить' : 'Установить') + '</button>';
      html += '<div class="theme-picker-row list-row hb-pack-row">' +
        '<span class="theme-picker-label">' + escapeHtml(e.name) + ' <span class="books-short">· ' + escapeHtml(meta) + '</span>' +
          (e.description ? '<span class="hb-cat-desc">' + escapeHtml(e.description) + '</span>' : '') + '</span>' + act + '</div>';
    });
  }
  html += '<p class="ag-note">Пакеты каталога проверены вручную. Установленный пакет живёт в этом браузере, как импортированный файл. ' +
    'Прислать свой: <a href="' + PACK_SUBMIT_ISSUE_URL + '" target="_blank" rel="noopener">заявка на GitHub</a> или <a href="' + PACK_SUBMIT_TG_URL + '" target="_blank" rel="noopener">Telegram</a>. ' +
    'Берём только своё или SRD — тексты книг WotC не принимаем.</p>';
  return html;
}
function openHomebrewScreen() {
  _hbNewOpen = false;
  _hbTab = 'mine';
  _renderHomebrewScreen();
  if (typeof showScreen === 'function') showScreen('homebrew');
}
function _hbCurrentChar() {
  return (typeof currentId !== 'undefined' && currentId && typeof getCurrentChar === 'function') ? getCurrentChar() : null;
}
function _renderHomebrewScreen() {
  var body = document.getElementById('homebrew-body');
  if (!body || typeof PACKS === 'undefined') return;
  var char = _hbCurrentChar();
  var ed = char && char.edition === '2024' ? '2024' : '2014';
  var html = '<div class="theme-picker-btns seg-group hb-tabs" role="tablist" aria-label="Хоумбрю">' +
    '<button type="button" role="tab" aria-selected="' + (_hbTab === 'mine') + '" class="theme-picker-btn seg' + (_hbTab === 'mine' ? ' is-active' : '') + '" onclick="hbSetTab(\'mine\')">Мои пакеты</button>' +
    '<button type="button" role="tab" aria-selected="' + (_hbTab === 'catalog') + '" class="theme-picker-btn seg' + (_hbTab === 'catalog' ? ' is-active' : '') + '" onclick="hbSetTab(\'catalog\')">Каталог</button>' +
    '</div>';
  if (_hbTab === 'catalog') { body.innerHTML = html + _hbCatalogHtml(ed); return; }
  html += '<div class="theme-picker-row list-row">' +
    '<span class="theme-picker-label">Пакеты</span>' +
    '<div class="theme-picker-btns seg-group">' +
      '<button type="button" class="theme-picker-btn seg" onclick="hbImportPack()">Импорт пакета</button>' +
      '<button type="button" class="theme-picker-btn seg' + (_hbNewOpen ? ' is-active' : '') + '" onclick="hbToggleNew()">Новый пакет</button>' +
    '</div></div>';
  if (_hbNewOpen) {
    html += '<div class="theme-picker-row list-row hb-new-row">' +
      '<input type="text" id="hb-new-name" maxlength="120" placeholder="Название пакета" aria-label="Название пакета" onkeydown="if(event.key===\'Enter\')hbCreatePack()">' +
      '<select id="hb-new-ed" aria-label="Редакция"><option value="2014"' + (ed === '2014' ? ' selected' : '') + '>2014</option><option value="2024"' + (ed === '2024' ? ' selected' : '') + '>2024</option></select>' +
      '<button type="button" class="hp-act" onclick="hbCreatePack()">Создать</button></div>';
  }
  if (!PACKS.length) {
    html += '<p class="ag-note">Пакетов пока нет. Импортируйте файл от мастера или\u00a0создайте пакет здесь: навык, класс и расу можно добавить формами ниже, а свои заклинания, оружие, подклассы и предметы персонажа — кнопкой «Вынести в пакет» в блоке «Хоумбрю персонажа» (нужен открытый лист).</p>';
  } else {
    if (typeof packByCode === 'function') packByCode('');
    PACKS.forEach(function (p) {
      var code = 'HB:' + p.id, on = bookGloballyOn(code);
      var meta = [p.author, 'v' + p.packVersion, p.edition, _packSummary(p)].filter(Boolean).join(' · ');
      html += '<div class="theme-picker-row list-row hb-pack-row">' +
        '<span class="theme-picker-label">' + escapeHtml(p.name) + ' <span class="books-short">· ' + escapeHtml(meta) + '</span>' +
          '<span class="hb-pack-acts"><button type="button" class="hp-act" onclick="exportPack(\'' + p.id + '\')">Экспорт</button>' +
          '<button type="button" class="hp-act" onclick="hbPackLink(\'' + p.id + '\')">Ссылка</button>' +
          '<button type="button" class="hp-act" onclick="hbDeletePack(\'' + p.id + '\')">Удалить</button></span></span>' +
        '<div class="theme-picker-btns seg-group" role="radiogroup" aria-label="' + escapeHtml(p.name) + '">' +
          '<button type="button" class="theme-picker-btn seg' + (on ? ' is-active' : '') + '" onclick="hbSetPackOn(\'' + p.id + '\',true)">Вкл</button>' +
          '<button type="button" class="theme-picker-btn seg' + (on ? '' : ' is-active') + '" onclick="hbSetPackOn(\'' + p.id + '\',false)">Выкл</button>' +
        '</div></div>';
    });
    html += _hbSkillFormHtml(ed);
    var u = packsUsage();
    html += '<p class="ag-note">Занято ' + Math.ceil(u.packs / 1024) + ' КБ из ' + (PACK_LIMITS.totalChars / 1024 / 1024) + ' МБ. Пакеты живут только в этом браузере — храните файлы экспорта.</p>';
  }
  html += _hbClassFormHtml(char, ed);
  html += _hbRaceFormHtml(char, ed);
  if (char) {
    if (!window.MAGIC_ITEMS && typeof window.ensureMagicItems === 'function') {
      window.ensureMagicItems().then(function () { if (window.MAGIC_ITEMS) _renderHomebrewScreen(); }).catch(function () {});
    }
    var hb = charHomebrew(char), n = hb.classes.length + hb.races.length + hb.subclasses.length + hb.weapons.length + hb.spells.length + hb.items.length;
    html += '<h3 class="books-group-title">Хоумбрю персонажа «' + escapeHtml(char.name || 'Без\u00a0имени') + '»</h3>';
    if (!n) {
      html += '<p class="ag-note">У персонажа нет своих классов, рас, подклассов, оружия в каталоге, своих заклинаний и магпредметов (с настройкой, зарядами или эффектами).</p>';
    } else {
      var opts = '<option value="">в\u00a0новый пакет</option>';
      PACKS.forEach(function (p) { if (p.edition === ed) opts += '<option value="' + p.id + '">в пакет «' + escapeHtml(p.name) + '»</option>'; });
      html += '<div class="theme-picker-row list-row hb-new-row">' +
        '<span class="theme-picker-label">' + [hb.classes.length ? hb.classes.length + ' класс.' : '', hb.races.length ? hb.races.length + ' рас.' : '', hb.subclasses.length ? hb.subclasses.length + ' подкл.' : '', hb.weapons.length ? hb.weapons.length + ' оруж.' : '', hb.spells.length ? hb.spells.length + ' закл.' : '', hb.items.length ? hb.items.length + ' предм.' : ''].filter(Boolean).join(', ') + '</span>' +
        '<select id="hb-extract-target" aria-label="Куда вынести">' + opts + '</select>' +
        '<button type="button" class="hp-act" onclick="hbExtract()">Вынести в пакет</button></div>' +
        '<p class="ag-note">Копия: у персонажа всё остаётся. Пакет редакции ' + ed + '.</p>';
    }
    html += _hbBuildFormHtml(char, ed);
  }
  body.innerHTML = html;
}
// ХБП-7: свой навык в пакет — название, характеристика, пассивная версия, описание; то же имя заменяет запись.
var _hbSkillOpen = false;
function _hbSkillFormHtml(ed) {
  if (!_hbSkillOpen) return '<div class="list-row"><button type="button" class="hp-act" onclick="hbSkillToggle()">Свой навык в пакет</button></div>';
  var stats = '';
  [['str', 'СИЛ'], ['dex', 'ЛОВ'], ['con', 'ТЕЛ'], ['int', 'ИНТ'], ['wis', 'МУД'], ['cha', 'ХАР']].forEach(function (s) {
    stats += '<option value="' + s[0] + '"' + (s[0] === 'int' ? ' selected' : '') + '>' + s[1] + '</option>';
  });
  var opts = '', sel = PACKS.find(function (p) { return p.edition === ed; });
  PACKS.forEach(function (p) { opts += '<option value="' + p.id + '"' + (p === sel ? ' selected' : '') + '>в пакет «' + escapeHtml(p.name) + '» · ' + p.edition + '</option>'; });
  return '<h3 class="books-group-title">Свой навык</h3>' +
    '<div class="theme-picker-row list-row hb-new-row">' +
      '<input type="text" id="hb-skill-name" maxlength="60" placeholder="Название, например Мореходство" aria-label="Название навыка">' +
      '<select id="hb-skill-stat" aria-label="Характеристика">' + stats + '</select></div>' +
    '<div class="list-row hb-new-row"><textarea id="hb-skill-desc" rows="2" maxlength="1000" placeholder="Описание: когда делают проверку" aria-label="Описание навыка"></textarea></div>' +
    '<div class="theme-picker-row list-row hb-new-row">' +
      '<label><input type="checkbox" id="hb-skill-passive"> Пассивная версия</label>' +
      '<select id="hb-skill-target" aria-label="Куда сохранить">' + opts + '</select>' +
      '<button type="button" class="hp-act" onclick="hbSkillSave()">Сохранить навык</button>' +
      '<button type="button" class="hp-act" onclick="hbSkillDelete()">Удалить из пакета</button>' +
      '<button type="button" class="hp-act" onclick="hbSkillToggle()">Отмена</button></div>' +
    '<p class="ag-note">Навык появится на листе у персонажей редакции пакета, пока пакет включён; владение отмечается в строке навыка.</p>';
}
function hbSkillToggle() {
  _hbSkillOpen = !_hbSkillOpen;
  _renderHomebrewScreen();
  var inp = document.getElementById('hb-skill-name');
  if (inp) inp.focus();
}
function hbSkillSave() {
  var val = function (id) { return (document.getElementById(id) || {}).value || ''; };
  var name = val('hb-skill-name').trim(), target = val('hb-skill-target');
  if (!name) { showToast('Введите название навыка', 'warn'); return; }
  var std = (typeof skills !== 'undefined' ? skills : []).some(function (s) { return s.name.toLowerCase() === name.toLowerCase(); });
  if (std) { showToast('Навык «' + name + '» уже есть в книге — выберите другое название', 'warn'); return; }
  var e = packSkillsClean([{ name: name, stat: val('hb-skill-stat'), desc: val('hb-skill-desc'), passive: !!(document.getElementById('hb-skill-passive') || {}).checked }])[0];
  var p = PACKS.find(function (x) { return x.id === target; });
  var old = p && (p.skills || []).find(function (s) { return s.name.toLowerCase() === name.toLowerCase(); });
  if (old) { e.id = old.id; e.name = old.name; }
  else if (p) { var base = e.id, n = 2; while ((p.skills || []).some(function (s) { return s.id === e.id; })) e.id = base + '-' + n++; }
  var r = packAddEntry(target, 'skills', e);
  if (!r.ok) { showToast(r.error, 'error'); return; }
  _hbSkillOpen = false;
  _renderHomebrewScreen();
  if (typeof calcStats === 'function') calcStats();
  showToast('Навык «' + e.name + '» ' + (old ? 'обновлён' : 'сохранён') + ' в пакете «' + packName(target) + '»', 'success');
}
// ХБП-7б: удалить свой навык из пакета по названию; у персонажей с владением остаётся копия с пометкой
function hbSkillDelete() {
  var val = function (id) { return (document.getElementById(id) || {}).value || ''; };
  var name = val('hb-skill-name').trim(), target = val('hb-skill-target');
  var p = PACKS.find(function (x) { return x.id === target; });
  var old = name && p && (p.skills || []).find(function (s) { return s.name.toLowerCase() === name.toLowerCase(); });
  if (!old) { showToast('В пакете нет навыка с таким названием', 'warn'); return; }
  showConfirmModal('Удалить навык?', '«' + old.name + '» будет удалён из пакета «' + p.name + '». У персонажей, которые им владеют, он останется с пометкой «навыка нет в пакете».', function () {
    var r = packEdit(target, function (pk) { pk.skills = pk.skills.filter(function (s) { return s.id !== old.id; }); });
    if (!r.ok) { showToast(r.error, 'error'); return; }
    if (window.AppLog) AppLog.action('packs', 'из пакета ' + target + ' удалён навык: ' + old.name);
    _hbSkillOpen = false;
    _renderHomebrewScreen();
    if (typeof calcStats === 'function') calcStats();
    showToast('Навык «' + old.name + '» удалён из пакета', 'success');
  });
}
// ХБП-10в: свой класс — в пакет редакции или персонажу. Правка берёт запись целиком: поля вне формы
// (ресурсы, выборы, мультикласс, инструменты, свои таблицы ячеек) сохраняются как были.
var _hbClassDraft = null;  // { src: 'char' | id пакета | '', name: прежнее имя, cls: запись }
var HB_CLASS_STATS = [['str', 'СИЛ'], ['dex', 'ЛОВ'], ['con', 'ТЕЛ'], ['int', 'ИНТ'], ['wis', 'МУД'], ['cha', 'ХАР']];
function _hbClassSources(char, ed) {
  var out = [];
  if (char && Array.isArray(char.customClasses)) {
    char.customClasses.forEach(function (c) { if (c && c.name) out.push({ src: 'char', c: c, label: c.name + ' · у персонажа' }); });
  }
  PACKS.forEach(function (p) {
    if (p.edition === ed) (p.classes || []).forEach(function (c) { out.push({ src: p.id, c: c, label: c.name + ' · ' + p.name }); });
  });
  return out;
}
function _hbClassFormHtml(char, ed) {
  var targets = [];
  if (char) targets.push(['char', 'персонажу «' + (char.name || 'Без имени') + '»']);
  PACKS.forEach(function (p) { if (p.edition === ed) targets.push([p.id, 'в пакет «' + p.name + '»']); });
  if (!_hbClassDraft) {
    if (!targets.length) return '';
    return '<div class="list-row"><button type="button" class="hp-act" onclick="hbClassOpen()">Свой класс</button></div>';
  }
  var d = _hbClassDraft, c = d.cls;
  var opt = function (v, label, cur) { return '<option value="' + escapeHtml(String(v)) + '"' + (String(v) === String(cur) ? ' selected' : '') + '>' + escapeHtml(label) + '</option>'; };
  var srcs = _hbClassSources(char, ed), edit = '<option value="">новый класс</option>';
  srcs.forEach(function (s, i) { edit += opt(i, 'править: ' + s.label, d.name && s.src === d.src && s.c.name === d.name ? i : ''); });
  var hd = '', saves = ['', ''], subLv = '', stat = '', list = '', cast = '', prep = '', ud = '', tgt = '';
  [6, 8, 10, 12].forEach(function (n) { hd += opt(n, 'к' + n, c.hitDie); });
  [0, 1].forEach(function (i) { HB_CLASS_STATS.forEach(function (s) { saves[i] += opt(s[0], s[1], c.saves[i]); }); });
  for (var l = 1; l <= 20; l++) subLv += opt(l, 'подкласс на ' + l + ' ур.', c.subclassLevel);
  [['none', 'не заклинатель'], ['full', 'полный заклинатель'], ['half', 'половинный'], ['half-up', 'половинный с 1 ур.'], ['pact', 'магия договора']].forEach(function (x) { cast += opt(x[0], x[1], c.caster); });
  HB_CLASS_STATS.forEach(function (s) { stat += opt(s[0], 'заклинания от ' + s[1], c.spellStat || 'int'); });
  var keys = {}, eds = edData(char && char.edition === ed ? char : { edition: ed });
  Object.keys(eds.CLASS_SPELL_LIST_KEY || {}).forEach(function (n) { var k = eds.CLASS_SPELL_LIST_KEY[n]; if (k && !keys[k] && n !== c.name) keys[k] = n; });
  Object.keys(keys).forEach(function (k) { list += opt(k, 'список: ' + keys[k], c.spellList || ''); });
  [['', 'заклинания известны'], ['mod+level', 'подготовка: мод. + уровень'], ['mod+halfLevel', 'подготовка: мод. + ½ уровня']].forEach(function (x) { prep += opt(x[0], x[1], c.prepare || ''); });
  [['', 'без Защиты без доспехов'], ['monk', 'Защита без доспехов: ЛОВ + МУД'], ['barbarian', 'Защита без доспехов: ЛОВ + ТЕЛ']].forEach(function (x) { ud += opt(x[0], x[1], c.unarmoredDefense || ''); });
  targets.forEach(function (t) { tgt += opt(t[0], t[1], d.src || targets[0][0]); });
  var chk = function (id, val, on, label) { return '<label><input type="checkbox" data-hbc="' + id + '" value="' + escapeHtml(val) + '"' + (on ? ' checked' : '') + '> ' + escapeHtml(label) + '</label>'; };
  var arm = '';
  [['light', 'лёгкие'], ['medium', 'средние'], ['heavy', 'тяжёлые'], ['shield', 'щиты']].forEach(function (a) { arm += chk('armor', a[0], c.armor.indexOf(a[0]) >= 0, a[1]); });
  [['simple', 'простое оружие'], ['martial', 'воинское оружие']].forEach(function (a) { arm += chk('weapons', a[0], c.weapons.indexOf(a[0]) >= 0, a[1]); });
  var sk = '', skCount = '';
  (typeof skills !== 'undefined' ? skills : []).forEach(function (s) { sk += chk('skills', s.name, c.skills.from.indexOf(s.name) >= 0, s.name); });
  for (var n = 0; n <= 6; n++) skCount += opt(n, 'навыков на выбор: ' + n, c.skills.count);
  return '<h3 class="books-group-title">Свой класс</h3>' +
    (srcs.length ? '<div class="theme-picker-row list-row hb-new-row"><select id="hb-class-edit" aria-label="Какой класс" onchange="hbClassPick(this.value)">' + edit + '</select></div>' : '') +
    '<div class="theme-picker-row list-row hb-new-row">' +
      '<input type="text" id="hb-class-name" maxlength="60" placeholder="Название класса" aria-label="Название класса" value="' + escapeHtml(c.name || '') + '">' +
      '<select id="hb-class-hd" aria-label="Кость хитов">' + hd + '</select></div>' +
    '<div class="theme-picker-row list-row hb-new-row"><span class="theme-picker-label">Спасброски</span>' +
      '<select id="hb-class-save1" aria-label="Первый спасбросок">' + saves[0] + '</select>' +
      '<select id="hb-class-save2" aria-label="Второй спасбросок">' + saves[1] + '</select></div>' +
    '<div class="list-row hb-new-row">' + arm + '</div>' +
    '<div class="theme-picker-row list-row hb-new-row"><select id="hb-class-skcount" aria-label="Число навыков">' + skCount + '</select></div>' +
    '<div class="list-row hb-new-row">' + sk + '</div>' +
    '<div class="theme-picker-row list-row hb-new-row">' +
      '<select id="hb-class-sublv" aria-label="Уровень подкласса">' + subLv + '</select>' +
      '<input type="text" id="hb-class-asi" maxlength="40" placeholder="Уровни УХ: 4, 8, 12, 16, 19" aria-label="Уровни увеличения характеристик" value="' + escapeHtml(c.asiLevels.join(', ')) + '"></div>' +
    '<div class="theme-picker-row list-row hb-new-row">' +
      '<select id="hb-class-caster" aria-label="Заклинатель">' + cast + '</select>' +
      '<select id="hb-class-stat" aria-label="Характеристика заклинаний">' + stat + '</select>' +
      '<select id="hb-class-list" aria-label="Список заклинаний">' + list + '</select>' +
      '<select id="hb-class-prep" aria-label="Подготовка заклинаний">' + prep + '</select></div>' +
    '<div class="theme-picker-row list-row hb-new-row"><select id="hb-class-ud" aria-label="Защита без доспехов">' + ud + '</select></div>' +
    '<div class="list-row hb-new-row"><textarea id="hb-class-feats" rows="6" placeholder="Умения, строка на умение: 1: Название — описание" aria-label="Умения по уровням">' + escapeHtml(packClassFeaturesText(c.features)) + '</textarea></div>' +
    '<div class="list-row hb-new-row"><textarea id="hb-class-equip" rows="2" placeholder="Стартовое снаряжение, строка на предмет" aria-label="Стартовое снаряжение">' + escapeHtml(c.equipment.join('\n')) + '</textarea></div>' +
    '<div class="theme-picker-row list-row hb-new-row">' +
      '<select id="hb-class-target" aria-label="Куда сохранить">' + tgt + '</select>' +
      '<button type="button" class="hp-act" onclick="hbClassSave()">Сохранить класс</button>' +
      (d.src === 'char' && d.name ? '<button type="button" class="hp-act" onclick="hbClassDelete()">Удалить у персонажа</button>' : '') +
      '<button type="button" class="hp-act" onclick="hbClassClose()">Отмена</button></div>' +
    '<p class="ag-note">Класс персонажа работает без пакета и едет в его файле. Класс пакета виден всем персонажам редакции ' + ed + ', пока пакет включён. Ресурсы, выборы и мультикласс правятся в файле пакета — форма их не трогает.</p>';
}
function hbClassOpen() {
  _hbClassDraft = { src: '', name: '', cls: packClassClean({ name: 'Новый класс', asiLevels: [4, 8, 12, 16, 19], saves: ['str', 'con'] }) };
  _hbClassDraft.cls.name = '';
  _renderHomebrewScreen();
  var inp = document.getElementById('hb-class-name');
  if (inp) inp.focus();
}
function hbClassClose() {
  _hbClassDraft = null;
  _renderHomebrewScreen();
}
function hbClassPick(v) {
  var char = _hbCurrentChar(), ed = char && char.edition === '2024' ? '2024' : '2014';
  var s = v === '' ? null : _hbClassSources(char, ed)[parseInt(v, 10)];
  if (!s) { hbClassOpen(); return; }
  _hbClassDraft = { src: s.src, name: s.c.name, cls: JSON.parse(JSON.stringify(s.c)) };
  _renderHomebrewScreen();
}
function _hbClassRead() {
  var val = function (id) { return (document.getElementById(id) || {}).value || ''; };
  var checked = function (k) {
    return Array.prototype.map.call(document.querySelectorAll('#homebrew-body input[data-hbc="' + k + '"]:checked'), function (x) { return x.value; });
  };
  var c = JSON.parse(JSON.stringify(_hbClassDraft.cls));
  c.name = val('hb-class-name').trim();
  c.hitDie = parseInt(val('hb-class-hd'), 10);
  c.saves = [val('hb-class-save1'), val('hb-class-save2')].filter(function (s, i, a) { return s && a.indexOf(s) === i; });
  c.armor = checked('armor');
  c.weapons = checked('weapons');
  c.skills = { count: parseInt(val('hb-class-skcount'), 10) || 0, from: checked('skills') };
  c.subclassLevel = parseInt(val('hb-class-sublv'), 10) || 3;
  c.asiLevels = val('hb-class-asi').split(/[^0-9]+/).filter(Boolean).map(Number);
  c.caster = val('hb-class-caster');
  c.spellStat = val('hb-class-stat');
  c.spellList = val('hb-class-list');
  c.prepare = val('hb-class-prep');
  c.unarmoredDefense = val('hb-class-ud');
  c.features = packClassFeaturesParse(val('hb-class-feats'));
  c.equipment = val('hb-class-equip').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
  return c;
}
function _hbClassAfterSave(char) {
  _hbClassDraft = null;
  _renderHomebrewScreen();
  if (char && typeof syncClassSelectOptions === 'function' && typeof currentId !== 'undefined' && currentId === char.id) syncClassSelectOptions(char);
  if (typeof calcStats === 'function') calcStats();
  if (typeof updateClassFeatures === 'function') updateClassFeatures();
}
function hbClassSave() {
  if (!_hbClassDraft) return;
  var char = _hbCurrentChar(), ed = char && char.edition === '2024' ? '2024' : '2014';
  var c = _hbClassRead(), target = (document.getElementById('hb-class-target') || {}).value || '';
  if (!c.name) { showToast('Введите название класса', 'warn'); return; }
  if (!c.saves.length) { showToast('Выберите спасброски', 'warn'); return; }
  var oldName = _hbClassDraft.src === target ? _hbClassDraft.name : '';
  if (target === 'char') {
    if (!char || (typeof sheetLockGuard === 'function' && sheetLockGuard())) return;
    var r = charCustomClassSave(char, c, oldName);
    if (!r.ok) { showToast(r.error, 'warn'); return; }
    saveToLocal();
    if (window.AppLog) AppLog.action('packs', 'свой класс персонажа сохранён: ' + r.entry.name);
    _hbClassAfterSave(char);
    showToast('Класс «' + r.entry.name + '» сохранён у персонажа', 'success');
    return;
  }
  var p = PACKS.find(function (x) { return x.id === target; });
  if (!p) { showToast('Пакет не найден', 'error'); return; }
  if (packClassNameTaken(c.name, p.edition, false)) { showToast('Класс «' + c.name + '» уже есть в книге — выберите другое название', 'warn'); return; }
  var e = packClassClean(c);
  var old = (p.classes || []).find(function (x) { return x.name === (oldName || e.name); });
  if (!oldName && old) { showToast('В пакете уже есть класс «' + e.name + '» — выберите его в «править» или другое название', 'warn'); return; }
  var base = old ? old.id : e.id, n = 2;
  e.id = base;
  while ((p.classes || []).some(function (x) { return x !== old && x.id === e.id; })) e.id = base + '-' + n++;
  if (oldName && oldName !== e.name && (p.classes || []).some(function (x) { return x.name === e.name; })) { showToast('В пакете уже есть класс «' + e.name + '»', 'warn'); return; }
  var res = oldName && oldName !== e.name
    ? packEdit(p.id, function (pk) { var i = pk.classes.findIndex(function (x) { return x.name === oldName; }); if (i >= 0) pk.classes[i] = e; else pk.classes.push(e); })
    : packAddEntry(p.id, 'classes', e);
  if (!res.ok) { showToast(res.error, 'error'); return; }
  _hbClassAfterSave(char);
  showToast('Класс «' + e.name + '» ' + (old ? 'обновлён' : 'сохранён') + ' в пакете «' + packName(p.id) + '»', 'success');
}
function hbClassDelete() {
  var char = _hbCurrentChar();
  if (!char || !_hbClassDraft || _hbClassDraft.src !== 'char') return;
  if (typeof sheetLockGuard === 'function' && sheetLockGuard()) return;
  var r = charCustomClassDelete(char, _hbClassDraft.name);
  if (!r.ok) { showToast(r.error, 'warn'); return; }
  saveToLocal();
  if (window.AppLog) AppLog.action('packs', 'свой класс персонажа удалён: ' + _hbClassDraft.name);
  _hbClassAfterSave(char);
  showToast('Класс удалён у персонажа', 'success');
}
// ХБП-13в: своя раса — персонажу или в пакет редакции. Правка берёт запись целиком: поля вне формы
// (инструменты, +1 на выбор, гибкие характеристики, отдельное оружие) сохраняются как были.
var _hbRaceDraft = null;  // { src: 'char' | id пакета | '', name: прежнее имя, race: запись }
function _hbRaceSources(char, ed) {
  var out = [];
  if (char && Array.isArray(char.customRaces)) {
    char.customRaces.forEach(function (r) { if (r && r.name) out.push({ src: 'char', r: r, label: r.name + ' · у\u00a0персонажа' }); });
  }
  PACKS.forEach(function (p) {
    if (p.edition === ed) (p.races || []).forEach(function (r) { out.push({ src: p.id, r: r, label: r.name + ' · ' + p.name }); });
  });
  return out;
}
function _hbRaceFormHtml(char, ed) {
  var targets = [];
  if (char) targets.push(['char', 'персонажу «' + (char.name || 'Без\u00a0имени') + '»']);
  PACKS.forEach(function (p) { if (p.edition === ed) targets.push([p.id, 'в\u00a0пакет «' + p.name + '»']); });
  if (!_hbRaceDraft) {
    if (!targets.length) return '';
    return '<div class="list-row"><button type="button" class="hp-act" onclick="hbRaceOpen()">' + (ed === '2024' ? 'Свой вид' : 'Своя раса') + '</button></div>';
  }
  var d = _hbRaceDraft, r = d.race, is24 = ed === '2024';
  var opt = function (v, label, cur) { return '<option value="' + escapeHtml(String(v)) + '"' + (String(v) === String(cur) ? ' selected' : '') + '>' + escapeHtml(label) + '</option>'; };
  var chk = function (id, val, on, label) { return '<label><input type="checkbox" data-hbr="' + id + '" value="' + escapeHtml(val) + '"' + (on ? ' checked' : '') + '> ' + escapeHtml(label) + '</label>'; };
  var srcs = _hbRaceSources(char, ed), edit = '<option value="">' + (is24 ? 'новый вид' : 'новая раса') + '</option>';
  srcs.forEach(function (s, i) { edit += opt(i, 'править: ' + s.label, d.name && s.src === d.src && s.r.name === d.name ? i : ''); });
  var size = '', skCount = '', sk = '', fixed = opt('', 'без\u00a0постоянного навыка', r.skills.fixed), tgt = '', lch = '', stats = '', arm = '';
  PACK_RACE_SIZES.forEach(function (s) { size += opt(s, s, r.size); });
  for (var n = 0; n <= 4; n++) skCount += opt(n, 'навыков на\u00a0выбор: ' + n, r.skills.count);
  (typeof skills !== 'undefined' ? skills : []).forEach(function (s) {
    sk += chk('skills', s.name, r.skills.from.indexOf(s.name) >= 0, s.name);
    fixed += opt(s.name, 'навык: ' + s.name, r.skills.fixed);
  });
  targets.forEach(function (t) { tgt += opt(t[0], t[1], d.src || targets[0][0]); });
  if (!is24) {
    for (var c = 0; c <= 5; c++) lch += opt(c, 'языков на\u00a0выбор: ' + c, r.languages.choice);
    HB_CLASS_STATS.forEach(function (s) {
      var o = '';
      for (var v = -3; v <= 3; v++) o += opt(v, s[1] + ' ' + (v > 0 ? '+' + v : v), r.stats[s[0]] || 0);
      stats += '<select id="hb-race-st-' + s[0] + '" aria-label="Бонус ' + s[1] + '">' + o + '</select>';
    });
    [['light', 'лёгкие'], ['medium', 'средние'], ['heavy', 'тяжёлые'], ['shield', 'щиты']].forEach(function (a) { arm += chk('armor', a[0], r.armor.indexOf(a[0]) >= 0, a[1]); });
    [['simple', 'простое оружие'], ['martial', 'воинское оружие']].forEach(function (a) { arm += chk('weapons', a[0], r.weapons.indexOf(a[0]) >= 0, a[1]); });
  }
  var feats = r.features.map(function (f) { return f.name + (f.desc ? ' — ' + f.desc : ''); }).join('\n');
  return '<h3 class="books-group-title">' + (is24 ? 'Свой вид' : 'Своя раса') + '</h3>' +
    (srcs.length ? '<div class="theme-picker-row list-row hb-new-row"><select id="hb-race-edit" aria-label="Какая раса" onchange="hbRacePick(this.value)">' + edit + '</select></div>' : '') +
    '<div class="theme-picker-row list-row hb-new-row">' +
      '<input type="text" id="hb-race-name" maxlength="60" placeholder="Название" aria-label="Название расы" value="' + escapeHtml(r.name || '') + '">' +
      '<select id="hb-race-size" aria-label="Размер">' + size + '</select></div>' +
    '<div class="theme-picker-row list-row hb-new-row">' +
      '<label>Скорость <input type="number" id="hb-race-speed" min="5" max="120" step="5" value="' + r.speed + '" aria-label="Скорость, фт"></label>' +
      '<label>Тёмное зрение <input type="number" id="hb-race-dv" min="0" max="300" step="5" value="' + r.darkvision + '" aria-label="Тёмное зрение, фт"></label></div>' +
    (is24 ? '' :
      '<div class="theme-picker-row list-row hb-new-row"><span class="theme-picker-label">Характеристики</span>' + stats + '</div>' +
      '<div class="theme-picker-row list-row hb-new-row">' +
        '<input type="text" id="hb-race-lang" maxlength="200" placeholder="Языки: Общий, Эльфийский" aria-label="Языки" value="' + escapeHtml(r.languages.fixed.join(', ')) + '">' +
        '<select id="hb-race-lch" aria-label="Языков на\u00a0выбор">' + lch + '</select></div>' +
      '<div class="list-row hb-new-row">' + arm + chk('feat', '1', r.feat, 'черта на\u00a01 уровне') + '</div>' +
      '<div class="theme-picker-row list-row hb-new-row"><select id="hb-race-fixed" aria-label="Постоянный навык">' + fixed + '</select></div>') +
    '<div class="theme-picker-row list-row hb-new-row"><select id="hb-race-skcount" aria-label="Число навыков">' + skCount + '</select></div>' +
    '<div class="list-row hb-new-row">' + sk + '</div>' +
    '<div class="list-row hb-new-row"><textarea id="hb-race-traits" rows="3" maxlength="3000" placeholder="Особенности текстом: сопротивления, врождённые заклинания" aria-label="Особенности">' + escapeHtml(r.traits || '') + '</textarea></div>' +
    '<div class="list-row hb-new-row"><textarea id="hb-race-feats" rows="4" placeholder="Умения, строка на\u00a0умение: Название — описание" aria-label="Умения">' + escapeHtml(feats) + '</textarea></div>' +
    '<div class="theme-picker-row list-row hb-new-row">' +
      '<select id="hb-race-target" aria-label="Куда сохранить">' + tgt + '</select>' +
      '<button type="button" class="hp-act" onclick="hbRaceSave()">Сохранить</button>' +
      (d.src === 'char' && d.name ? '<button type="button" class="hp-act" onclick="hbRaceDelete()">Удалить у\u00a0персонажа</button>' : '') +
      '<button type="button" class="hp-act" onclick="hbRaceClose()">Отмена</button></div>' +
    '<p class="ag-note">' + (is24
      ? 'Вид 2024: характеристики и\u00a0черту даёт предыстория, языки — Общий и\u00a0два на\u00a0выбор, постоянных навыков и\u00a0владений у\u00a0видов нет (PHB24). '
      : '') + 'Раса персонажа работает без\u00a0пакета и\u00a0едет в\u00a0его файле; одноимённую расу пакета она перекрывает. Раса пакета видна всем персонажам редакции ' + ed + ', пока пакет включён.</p>';
}
function hbRaceOpen() {
  _hbRaceDraft = { src: '', name: '', race: packRaceClean({ name: 'Новая раса', languages: { fixed: ['Общий'], choice: 1 } }) };
  _hbRaceDraft.race.name = '';
  delete _hbRaceDraft.race.id;
  _renderHomebrewScreen();
  var inp = document.getElementById('hb-race-name');
  if (inp) inp.focus();
}
function hbRaceClose() {
  _hbRaceDraft = null;
  _renderHomebrewScreen();
}
function hbRacePick(v) {
  var char = _hbCurrentChar(), ed = char && char.edition === '2024' ? '2024' : '2014';
  var s = v === '' ? null : _hbRaceSources(char, ed)[parseInt(v, 10)];
  if (!s) { hbRaceOpen(); return; }
  _hbRaceDraft = { src: s.src, name: s.r.name, race: JSON.parse(JSON.stringify(s.r)) };
  _renderHomebrewScreen();
}
function _hbRaceRead() {
  var el = function (id) { return document.getElementById(id); };
  var val = function (id) { return (el(id) || {}).value || ''; };
  var checked = function (k) {
    return Array.prototype.map.call(document.querySelectorAll('#homebrew-body input[data-hbr="' + k + '"]:checked'), function (x) { return x.value; });
  };
  var r = JSON.parse(JSON.stringify(_hbRaceDraft.race));
  r.name = val('hb-race-name').trim();
  r.size = val('hb-race-size');
  r.speed = parseInt(val('hb-race-speed'), 10) || 30;
  r.darkvision = parseInt(val('hb-race-dv'), 10) || 0;
  r.skills = { fixed: el('hb-race-fixed') ? val('hb-race-fixed') : r.skills.fixed, count: parseInt(val('hb-race-skcount'), 10) || 0, from: checked('skills') };
  if (el('hb-race-lang')) {
    r.stats = {};
    HB_CLASS_STATS.forEach(function (s) { var v = parseInt(val('hb-race-st-' + s[0]), 10) || 0; if (v) r.stats[s[0]] = v; });
    r.languages = { fixed: val('hb-race-lang').split(/[,;]/).map(function (s) { return s.trim(); }).filter(Boolean), choice: parseInt(val('hb-race-lch'), 10) || 0 };
    r.armor = checked('armor');
    r.weapons = checked('weapons');
    r.feat = checked('feat').length > 0;
  }
  r.traits = val('hb-race-traits');
  r.features = val('hb-race-feats').split(/\r?\n/).map(function (line) {
    var i = line.search(/\s[—–-]\s/);
    return { name: (i >= 0 ? line.slice(0, i) : line).trim(), desc: i >= 0 ? line.slice(i + 3).trim() : '' };
  }).filter(function (f) { return f.name; });
  return r;
}
function _hbRaceAfterSave(char) {
  _hbRaceDraft = null;
  _renderHomebrewScreen();
  if (char && typeof currentId !== 'undefined' && currentId === char.id && typeof populateRaceSelect === 'function') {
    populateRaceSelect(char);
    if (typeof safeSet === 'function') {
      safeSet('char-race', char.race);
      if (char.stats) ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(function (k) {
        safeSet('val-' + k, char.stats[k]);
        if (typeof updateStatDisplay === 'function') updateStatDisplay(k);
      });
    }
    if (typeof onRaceChange === 'function') onRaceChange();
  }
  if (typeof calcStats === 'function') calcStats();
}
function hbRaceSave() {
  if (!_hbRaceDraft) return;
  var char = _hbCurrentChar();
  var r = _hbRaceRead(), target = (document.getElementById('hb-race-target') || {}).value || '';
  if (!r.name) { showToast('Введите название', 'warn'); return; }
  var oldName = _hbRaceDraft.src === target ? _hbRaceDraft.name : '';
  if (target === 'char') {
    if (!char || (typeof sheetLockGuard === 'function' && sheetLockGuard())) return;
    var res0 = charCustomRaceSave(char, r, oldName);
    if (!res0.ok) { showToast(res0.error, 'warn'); return; }
    saveToLocal();
    if (window.AppLog) AppLog.action('packs', 'своя раса персонажа сохранена: ' + res0.entry.name);
    _hbRaceAfterSave(char);
    showToast('«' + res0.entry.name + '» сохранена у\u00a0персонажа', 'success');
    return;
  }
  var p = PACKS.find(function (x) { return x.id === target; });
  if (!p) { showToast('Пакет не\u00a0найден', 'error'); return; }
  if (packRaceNameTaken(r.name, p.edition, false)) { showToast('«' + r.name + '» уже есть в\u00a0книге — выберите другое название', 'warn'); return; }
  var e = packRaceClean(r);
  var old = (p.races || []).find(function (x) { return x.name === (oldName || e.name); });
  if (!oldName && old) { showToast('В\u00a0пакете уже есть «' + e.name + '» — выберите её в\u00a0«править» или\u00a0другое название', 'warn'); return; }
  if (oldName && oldName !== e.name && (p.races || []).some(function (x) { return x.name === e.name; })) { showToast('В\u00a0пакете уже есть «' + e.name + '»', 'warn'); return; }
  var base = old ? old.id : e.id, n = 2;
  e.id = base;
  while ((p.races || []).some(function (x) { return x !== old && x.id === e.id; })) e.id = base + '-' + n++;
  var res = oldName && oldName !== e.name
    ? packEdit(p.id, function (pk) { var i = pk.races.findIndex(function (x) { return x.name === oldName; }); if (i >= 0) pk.races[i] = e; else pk.races.push(e); })
    : packAddEntry(p.id, 'races', e);
  if (!res.ok) { showToast(res.error, 'error'); return; }
  _hbRaceAfterSave(char);
  showToast('«' + e.name + '» ' + (old ? 'обновлена' : 'сохранена') + ' в\u00a0пакете «' + packName(p.id) + '»', 'success');
}
function hbRaceDelete() {
  var char = _hbCurrentChar();
  if (!char || !_hbRaceDraft || _hbRaceDraft.src !== 'char') return;
  if (typeof sheetLockGuard === 'function' && sheetLockGuard()) return;
  var r = charCustomRaceDelete(char, _hbRaceDraft.name);
  if (!r.ok) { showToast(r.error, 'warn'); return; }
  saveToLocal();
  if (window.AppLog) AppLog.action('packs', 'своя раса персонажа удалена: ' + _hbRaceDraft.name);
  _hbRaceAfterSave(char);
  showToast('Удалено у\u00a0персонажа', 'success');
}
// ХБП-5: билд из персонажа — черновик (charBuildDraft), название, роль, описание и план по уровням дописываются.
var _hbBuildDraft = null;
function _hbBuildFormHtml(char, ed) {
  if (!char.class) return '<p class="ag-note">Чтобы сделать билд из персонажа, выберите ему класс.</p>';
  if (!_hbBuildDraft || _hbBuildDraft.charId !== char.id) {
    return '<div class="list-row"><button type="button" class="hp-act" onclick="hbBuildOpen()">Сделать билд из этого персонажа</button></div>';
  }
  var d = _hbBuildDraft.build;
  var roles = '';
  PACK_BUILD_ROLES.forEach(function (r) { roles += '<option value="' + r + '"' + (r === d.role ? ' selected' : '') + '>' + escapeHtml(bpRoleLabel(r)) + '</option>'; });
  var opts = '<option value="">в новый пакет</option>';
  PACKS.forEach(function (p) { if (p.edition === ed) opts += '<option value="' + p.id + '">в пакет «' + escapeHtml(p.name) + '»</option>'; });
  var meta = [d.className, d.subclass, d.race, d.background].filter(Boolean).join(' · ');
  return '<h3 class="books-group-title">Билд из персонажа</h3>' +
    '<p class="ag-note">' + escapeHtml(meta) + '. Характеристики без бонусов расы, предыстории и черт; навыки, снаряжение, заклинания и выборы класса — как у персонажа.</p>' +
    '<div class="theme-picker-row list-row hb-new-row">' +
      '<input type="text" id="hb-build-title" maxlength="80" placeholder="Название билда" aria-label="Название билда" value="' + escapeHtml(d.title) + '">' +
      '<select id="hb-build-role" aria-label="Роль">' + roles + '</select></div>' +
    '<div class="list-row hb-new-row"><textarea id="hb-build-summary" rows="2" maxlength="500" placeholder="Коротко: чем билд хорош" aria-label="Описание билда">' + escapeHtml(d.summary) + '</textarea></div>' +
    '<div class="list-row hb-new-row"><textarea id="hb-build-plan" rows="6" placeholder="План по уровням, строка на уровень: 4: +2 СИЛ" aria-label="План по уровням">' + escapeHtml(packBuildPlanText(d.levelUp)) + '</textarea></div>' +
    '<div class="theme-picker-row list-row hb-new-row">' +
      '<select id="hb-build-target" aria-label="Куда сохранить">' + opts + '</select>' +
      '<button type="button" class="hp-act" onclick="hbBuildSave()">Сохранить билд</button>' +
      '<button type="button" class="hp-act" onclick="hbBuildClose()">Отмена</button></div>' +
    '<p class="ag-note">Билд появится в «Создать по билду» и в мастере создания с меткой пакета.</p>';
}
function hbBuildOpen() {
  var char = _hbCurrentChar();
  if (!char) return;
  var b = charBuildDraft(char);
  if (!b) { showToast('Не удалось собрать билд — у персонажа нет класса', 'warn'); return; }
  _hbBuildDraft = { charId: char.id, build: b };
  _renderHomebrewScreen();
  var inp = document.getElementById('hb-build-title');
  if (inp) inp.focus();
}
function hbBuildClose() {
  _hbBuildDraft = null;
  _renderHomebrewScreen();
}
function hbBuildSave() {
  var char = _hbCurrentChar();
  if (!char || !_hbBuildDraft) return;
  var val = function (id) { return (document.getElementById(id) || {}).value || ''; };
  var b = JSON.parse(JSON.stringify(_hbBuildDraft.build));
  b.title = val('hb-build-title').trim();
  if (!b.title) { showToast('Введите название билда', 'warn'); return; }
  b.id = '';
  b.role = val('hb-build-role');
  b.summary = val('hb-build-summary');
  b.levelUp = packBuildPlanParse(val('hb-build-plan'), _hbBuildDraft.build.levelUp);
  var target = val('hb-build-target'), made = false;
  if (!target) {
    var c = createPack('Билды ' + (char.name || 'персонажа'), char.edition === '2024' ? '2024' : '2014');
    if (!c.ok) { showToast(c.error, 'error'); return; }
    target = c.pack.id;
    made = true;
  }
  var r = packAddBuild(target, b);
  if (!r.ok) {
    if (made) savePacks(PACKS.filter(function (p) { return p.id !== target; }));
    showToast(r.error, 'error');
    return;
  }
  _hbBuildDraft = null;
  _renderHomebrewScreen();
  showToast('Билд «' + b.title + '» ' + (r.replaced ? 'обновлён' : 'сохранён') + ' в пакете «' + packName(target) + '»', 'success');
}
function hbToggleNew() {
  _hbNewOpen = !_hbNewOpen;
  _renderHomebrewScreen();
  var inp = document.getElementById('hb-new-name');
  if (inp) inp.focus();
}
function hbCreatePack() {
  var name = (document.getElementById('hb-new-name') || {}).value || '';
  var ed = (document.getElementById('hb-new-ed') || {}).value || '2014';
  var r = createPack(name, ed);
  if (!r.ok) { showToast(r.error, 'warn'); return; }
  _hbNewOpen = false;
  _renderHomebrewScreen();
  showToast('Пакет «' + r.pack.name + '» создан', 'success');
}
function hbSetPackOn(id, on) {
  setBookOn('HB:' + id, on);
  _renderHomebrewScreen();
}
function hbDeletePack(id) {
  var r = deletePack(id);
  if (!r.ok) { showToast(r.error, 'error'); return; }
  _renderHomebrewScreen();
}
// ХБП-8: ссылка ?pack= в буфер обмена; большой пакет — только файлом.
function hbPackLink(id) {
  var p = PACKS.find(function (x) { return x.id === id; });
  if (!p) return;
  var urlP = packLinkEncode(p).then(function (code) {
    if (code.length > PACK_LINK_MAX) throw new Error('big');
    return packLinkUrl(code);
  });
  var cb = navigator.clipboard, copied;
  // Safari теряет жест после await — запись начинаем синхронно, текст отдаём промисом.
  if (cb && typeof cb.write === 'function' && typeof ClipboardItem === 'function') {
    var blobP = urlP.then(function (u) { return new Blob([u], { type: 'text/plain' }); });
    blobP.catch(function () {});
    copied = cb.write([new ClipboardItem({ 'text/plain': blobP })]);
  } else if (cb && typeof cb.writeText === 'function') {
    copied = urlP.then(function (u) { return cb.writeText(u); });
  } else {
    copied = urlP.then(function () { throw new Error('noclip'); });
  }
  copied.then(function () {
    showToast('Ссылка на пакет «' + p.name + '» скопирована. Открывший её получит предложение добавить пакет', 'success');
  }, function () {
    urlP.then(function () {
      showToast(cb ? 'Не удалось скопировать в буфер обмена' : 'Браузер не даёт писать в буфер обмена — отправьте файлом через «Экспорт»', 'error');
    }, function (e) {
      if (e && e.message === 'big') showToast('Пакет «' + p.name + '» слишком большой для ссылки — отправьте файлом через «Экспорт»', 'warn');
      else showToast('Не удалось собрать ссылку — отправьте файлом', 'error');
    });
  });
}
function hbImportPack() {
  var inp = document.getElementById('pack-import-file');
  if (inp) inp.click();
}
function hbImportPackFile(input) {
  var f = input.files && input.files[0];
  input.value = '';
  if (!f) return;
  var rd = new FileReader();
  rd.onload = function () { importPackText(String(rd.result || '')); };
  rd.readAsText(f);
}
function hbExtract() {
  var char = _hbCurrentChar();
  if (!char) return;
  var target = (document.getElementById('hb-extract-target') || {}).value || '';
  if (!target) {
    var c = createPack('Хоумбрю ' + (char.name || 'персонажа'), char.edition === '2024' ? '2024' : '2014');
    if (!c.ok) { showToast(c.error, 'error'); return; }
    target = c.pack.id;
  }
  var r = extractCharHomebrew(char, target);
  if (!r.ok) { showToast(r.error, 'error'); return; }
  _renderHomebrewScreen();
  showToast('В пакет «' + packName(target) + '» скопировано: ' + r.added + (r.skipped ? ', не поместилось: ' + r.skipped : ''), r.skipped ? 'warn' : 'success');
}
document.addEventListener('visibilitychange', _applyWakeLock);
document.addEventListener('DOMContentLoaded', function () { _syncWakeLockButtons(); _applyWakeLock(); });

// UI-fix: сворачивание секции «Характеристики». Атрибут data-stats-collapsed на <html>;
// по умолчанию развёрнуто. Состояние в localStorage (dnd_stats_collapsed).
function _getStatsCollapsed() {
  try { return localStorage.getItem('dnd_stats_collapsed') === '1'; } catch (e) { return false; }
}
function _applyStatsCollapsed(on) {
  document.documentElement.setAttribute('data-stats-collapsed', on ? '1' : '0');
  var btn = document.getElementById('stats-collapse-btn');
  if (btn) btn.setAttribute('aria-expanded', on ? 'false' : 'true');
}
function toggleStatsCollapsed() {
  var on = !_getStatsCollapsed();
  try { localStorage.setItem('dnd_stats_collapsed', on ? '1' : '0'); } catch (e) {}
  _applyStatsCollapsed(on);
}
document.addEventListener('DOMContentLoaded', function() {
  _applyStatsCollapsed(_getStatsCollapsed());
});

// UI-4: плотность интерфейса (compact / standard / cozy)
var DENSITIES = ['compact','standard','cozy'];
// UI5-5: брейкпоинт «телефон» для авто-плотности (синхронен inline-FOUC в index.html)
var MOBILE_DENSITY_MQ = '(max-width: 640px)';
// Явный выбор пользователя или null, если плотность не задавалась
function _getStoredDensity() {
  try {
    var d = localStorage.getItem('dnd_density');
    if (DENSITIES.indexOf(d) !== -1) return d;
  } catch (e) {}
  return null;
}
// UI5-5: дефолт без явного выбора — compact на телефоне, иначе standard
function _getDefaultDensity() {
  try {
    if (window.matchMedia && window.matchMedia(MOBILE_DENSITY_MQ).matches) return 'compact';
  } catch (e) {}
  return 'standard';
}
// Эффективная плотность = явный выбор, иначе авто-дефолт по вьюпорту
function _getDensity() {
  return _getStoredDensity() || _getDefaultDensity();
}
function _applyDensity(name) {
  if (name === 'standard') document.documentElement.removeAttribute('data-density');
  else document.documentElement.setAttribute('data-density', name);
}
function setDensity(name) {
  if (DENSITIES.indexOf(name) === -1) return;
  try { localStorage.setItem('dnd_density', name); } catch (e) {}
  _applyDensity(name);
  _syncDensityButtons();
}
function _syncDensityButtons() {
  var active = _getDensity();
  document.querySelectorAll('.theme-picker-btn[data-density-btn]').forEach(function(b) {
    b.classList.toggle('is-active', b.getAttribute('data-density-btn') === active);
  });
}
// UI5-5: при смене ширины/повороте пересчитать авто-плотность — но только пока
// пользователь не задал её явно (его выбор всегда важнее вьюпорта).
function _onViewportDensityChange() {
  if (_getStoredDensity()) return;
  _applyDensity(_getDefaultDensity());
  _syncDensityButtons();
}
document.addEventListener('DOMContentLoaded', function() {
  _syncDensityButtons();
  try {
    if (window.matchMedia) {
      var mq = window.matchMedia(MOBILE_DENSITY_MQ);
      if (mq.addEventListener) mq.addEventListener('change', _onViewportDensityChange);
      else if (mq.addListener) mq.addListener(_onViewportDensityChange);
    }
  } catch (e) {}
});

// UI-5: масштаб шрифта (0.9..1.3, шаг 0.05)
var FS_SCALE_MIN = 0.9, FS_SCALE_MAX = 1.3, FS_SCALE_DEFAULT = 1.0;
function _getFontScale() {
  try {
    var v = parseFloat(localStorage.getItem('dnd_fs_scale'));
    if (isFinite(v) && v >= FS_SCALE_MIN && v <= FS_SCALE_MAX) return v;
  } catch (e) {}
  return FS_SCALE_DEFAULT;
}
function _applyFontScale(v) {
  // UI-5: zoom применяем к <body>, а не к <html>. На html zoom меняет
  // эффективную ширину вьюпорта (window/zoom) и сдвигает порог
  // десктопного sidebar (1200px) — меню «слетает» при 130%+узком окне.
  // На body zoom масштабирует контент, но медиа-запросы продолжают
  // считаться по реальной ширине окна → layout остаётся стабильным.
  var body = document.body;
  if (!body) return;
  if (v === FS_SCALE_DEFAULT) { body.style.removeProperty('zoom'); document.documentElement.style.removeProperty('--fs-zoom'); }
  else { body.style.zoom = String(v); document.documentElement.style.setProperty('--fs-zoom', String(v)); }
}
function setFontScale(v) {
  v = parseFloat(v);
  if (!isFinite(v)) return;
  // округляем до шага 0.05 и зажимаем в диапазоне
  v = Math.round(v * 20) / 20;
  if (v < FS_SCALE_MIN) v = FS_SCALE_MIN;
  if (v > FS_SCALE_MAX) v = FS_SCALE_MAX;
  try { localStorage.setItem('dnd_fs_scale', String(v)); } catch (e) {}
  _applyFontScale(v);
  _syncFontScaleUi();
}
function _syncFontScaleUi() {
  var v = _getFontScale();
  var slider = document.getElementById('fs-scale-slider');
  var label = document.getElementById('fs-scale-value');
  var pct = Math.round(v * 100);
  if (slider && parseInt(slider.value, 10) !== pct) slider.value = String(pct);
  if (label) label.textContent = pct + '%';
}
document.addEventListener('DOMContentLoaded', _syncFontScaleUi);

// UI4-glass: прозрачность (alpha 0.30..1.00) и размытие (blur 0..24px)
// поверхностей. Применяются как inline CSS-переменные на documentElement
// (--glass-alpha / --glass-blur), перебивают значения из :root в style.css.
var GLASS_A_MIN = 0.30, GLASS_A_MAX = 1.00, GLASS_A_DEFAULT = 0.66; /* THEME-3: 0.60→0.66, синхронно с --glass-alpha в style.css */
var GLASS_B_MIN = 0, GLASS_B_MAX = 24, GLASS_B_DEFAULT = 18;
function _getGlassAlpha() {
  try {
    var v = parseFloat(localStorage.getItem('dnd_glass_alpha'));
    if (isFinite(v) && v >= GLASS_A_MIN && v <= GLASS_A_MAX) return v;
  } catch (e) {}
  return GLASS_A_DEFAULT;
}
function _getGlassBlur() {
  try {
    var v = parseInt(localStorage.getItem('dnd_glass_blur'), 10);
    if (isFinite(v) && v >= GLASS_B_MIN && v <= GLASS_B_MAX) return v;
  } catch (e) {}
  return GLASS_B_DEFAULT;
}
function _applyGlassAlpha(v) { document.documentElement.style.setProperty('--glass-alpha', String(v)); }
function _applyGlassBlur(v) { document.documentElement.style.setProperty('--glass-blur', v + 'px'); }
function setGlassAlpha(v) {
  v = parseFloat(v);
  if (!isFinite(v)) return;
  v = Math.round(v * 100) / 100; // шаг 0.01 (слайдер в %)
  if (v < GLASS_A_MIN) v = GLASS_A_MIN;
  if (v > GLASS_A_MAX) v = GLASS_A_MAX;
  try { localStorage.setItem('dnd_glass_alpha', String(v)); } catch (e) {}
  _applyGlassAlpha(v);
  _syncGlassUi();
}
function setGlassBlur(v) {
  v = parseInt(v, 10);
  if (!isFinite(v)) return;
  if (v < GLASS_B_MIN) v = GLASS_B_MIN;
  if (v > GLASS_B_MAX) v = GLASS_B_MAX;
  try { localStorage.setItem('dnd_glass_blur', String(v)); } catch (e) {}
  _applyGlassBlur(v);
  _syncGlassUi();
}
function _syncGlassUi() {
  var a = _getGlassAlpha(), b = _getGlassBlur();
  var as = document.getElementById('glass-alpha-slider');
  var av = document.getElementById('glass-alpha-value');
  var bs = document.getElementById('glass-blur-slider');
  var bv = document.getElementById('glass-blur-value');
  var apct = Math.round(a * 100);
  if (as && parseInt(as.value, 10) !== apct) as.value = String(apct);
  if (av) av.textContent = apct + '%';
  if (bs && parseInt(bs.value, 10) !== b) bs.value = String(b);
  if (bv) bv.textContent = b + 'px';
}
document.addEventListener('DOMContentLoaded', function () {
  _applyGlassAlpha(_getGlassAlpha());
  _applyGlassBlur(_getGlassBlur());
  _syncGlassUi();
  // UI5-5: на время перетаскивания слайдеров «стекла» —
  //  (1) отключаем CSS-transition на всех поверхностях (класс на <html>): иначе смена
  //      --glass-alpha/--glass-blur ~60×/сек ре-триггерит background/backdrop-transition
  //      на десятках карточек → «погоня»/тряска (особенно непрозрачность);
  //  (2) паузим анимированный фон #bgCanvas, чтобы backdrop-filter не пересчитывался
  //      поверх движущегося фона (мерцание/тряска размытия).
  // Возобновляем по отпусканию/потере фокуса.
  var _glassStart = function () {
    document.documentElement.classList.add('glass-adjusting');
    if (window.__spaceBg && __spaceBg.pause) __spaceBg.pause();
  };
  var _glassEnd = function () {
    document.documentElement.classList.remove('glass-adjusting');
    if (window.__spaceBg && __spaceBg.resume) __spaceBg.resume();
  };
  ['glass-alpha-slider', 'glass-blur-slider'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('pointerdown', _glassStart);
    el.addEventListener('pointerup', _glassEnd);
    el.addEventListener('pointercancel', _glassEnd);
    el.addEventListener('blur', _glassEnd);
    el.addEventListener('touchstart', _glassStart, { passive: true });
    el.addEventListener('touchend', _glassEnd);
  });
});

// Дымка v5: космос-фон (bg-space.js) на #bgCanvas.
// Режим «Космос на фоне»: off / calm / lively (ключ dnd_space_mode, дефолт lively).
// При смене темы/режима — destroy() и повторный init (следим за data-theme на <html>).
// prefers-reduced-motion → модуль рисует один статичный кадр (motion: false).
var SPACE_MODES = ['off', 'calm', 'lively'];
var _spaceDestroy = null;
function _getSpaceMode() {
  try {
    var m = localStorage.getItem('dnd_space_mode');
    if (SPACE_MODES.indexOf(m) !== -1) return m;
  } catch (e) {}
  return 'lively';
}
function _applySpaceBg() {
  var canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  if (_spaceDestroy) { try { _spaceDestroy(); } catch (e) {} _spaceDestroy = null; }
  var mode = _getSpaceMode();
  _applyGotBg(mode);
  if (_isGot()) { canvas.style.display = 'none'; return; }
  // «Выкл» полностью убирает канвас (не рисуем и не держим последний кадр)
  canvas.style.display = mode === 'off' ? 'none' : '';
  if (mode === 'off' || typeof window.initSpaceBg !== 'function') return;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  _spaceDestroy = window.initSpaceBg(canvas, {
    theme: _resolveTheme(_getTheme()),
    mode: mode,
    motion: !reduced
  });
}
// ГОТ-1: оформление «Готика» (проба) — атрибут data-got на <html> (ключ dnd_got, ставится и в head).
// Фон — гравюра комнаты (#gotBg, вместо космоса), режимы те же: Выкл — только
// картинка, Тихий — пылинки, Живой — пылинки + мерцание свечи (в светлой — луч).
function _isGot() { return document.documentElement.hasAttribute('data-got'); }
function setGot(on) {
  try { localStorage.setItem('dnd_got', on ? '1' : '0'); } catch (e) {}
  if (on) document.documentElement.setAttribute('data-got', ''); else document.documentElement.removeAttribute('data-got');
  _applyTheme(_getTheme());
  _applySpaceBg();
  _syncGotButtons();
  _syncAccentButtons();
}
function _syncGotButtons() {
  var active = _isGot() ? '1' : '0';
  document.querySelectorAll('[data-got-btn]').forEach(function (b) {
    b.classList.toggle('is-active', b.getAttribute('data-got-btn') === active);
  });
}
// Точки света — в процентах кадра гравюры (672×1456): свеча bg-d4, луч bg-l8.
var GOT_CANDLE = [31, 42];
var GOT_BEAM = [[88, 12], [60, 45]];
// ПК: кадр 16:9 (ГОТ-9) — свеча и луч на других местах
var GOT_WIDE_Q = '(min-width: 900px) and (min-aspect-ratio: 1/1)';
var GOT_CANDLE_W = [13, 49];
var GOT_BEAM_W = [[62, 8], [30, 60]];
if (window.matchMedia) {
  var _gotWideMq = matchMedia(GOT_WIDE_Q);
  var _gotWideFn = function () { if (_isGot()) _applyGotBg(_getSpaceMode()); };
  if (_gotWideMq.addEventListener) _gotWideMq.addEventListener('change', _gotWideFn);
  else if (_gotWideMq.addListener) _gotWideMq.addListener(_gotWideFn);
}
function _applyGotBg(mode) {
  var host = document.getElementById('gotBg');
  if (!_isGot()) { if (host) host.parentNode.removeChild(host); return; }
  if (!host) {
    host = document.createElement('div');
    host.id = 'gotBg';
    host.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(host, document.body.firstChild);
  }
  var light = _resolveTheme(_getTheme()) === 'light';
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var live = !reduced && mode !== 'off';
  var n = live ? (mode === 'lively' ? 16 : 8) : 0;
  var wide = window.matchMedia && matchMedia(GOT_WIDE_Q).matches;
  var candle = wide ? GOT_CANDLE_W : GOT_CANDLE, beam = wide ? GOT_BEAM_W : GOT_BEAM;
  var seed = 7;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  var out = '<div class="got-bg-frame">';
  if (live && mode === 'lively') out += light ? '<i class="got-beam"></i>' : '<i class="got-flame"></i>';
  for (var i = 0; i < n; i++) {
    var x, y;
    if (light) {
      var k = rnd();
      x = beam[0][0] + (beam[1][0] - beam[0][0]) * k + (rnd() - 0.5) * 14;
      y = beam[0][1] + (beam[1][1] - beam[0][1]) * k + (rnd() - 0.5) * 5;
    } else {
      x = candle[0] + (rnd() * 26 - 12) * (wide ? 0.4 : 1);
      y = candle[1] - 2 + rnd() * 10;
    }
    out += '<span class="got-mote' + (light ? ' got-mote--down' : '') + '" style="left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) +
      '%;animation-duration:' + ((light ? 9 : 6) + rnd() * 7).toFixed(1) + 's;animation-delay:-' + (rnd() * 12).toFixed(1) + 's"></span>';
  }
  host.innerHTML = out + '</div>';
}
document.addEventListener('DOMContentLoaded', _syncGotButtons);

function setSpaceMode(m) {
  if (SPACE_MODES.indexOf(m) === -1) return;
  try { localStorage.setItem('dnd_space_mode', m); } catch (e) {}
  _applySpaceBg();
  _syncSpaceButtons();
}
function _syncSpaceButtons() {
  var active = _getSpaceMode();
  document.querySelectorAll('[data-space-btn]').forEach(function (b) {
    b.classList.toggle('is-active', b.getAttribute('data-space-btn') === active);
  });
}
// Пауза/возобновление без пересоздания сцены (используется слайдерами «стекла»)
window.__spaceBg = {
  pause: function () { if (_spaceDestroy && _spaceDestroy.pause) _spaceDestroy.pause(); },
  resume: function () { if (_spaceDestroy && _spaceDestroy.resume) _spaceDestroy.resume(); },
  refresh: _applySpaceBg
};

// PERF: на время прокрутки фон замирает. Он position:fixed — его движения во время
// скролла всё равно не разглядеть, а каждый его кадр заставляет композитор
// пересчитать backdrop-filter всех стеклянных поверхностей — ровно в самый
// нагруженный момент. Каптура нужна: scroll не всплывает из вложенных списков.
var _spaceScrollT = 0;
var _spaceScrolling = false;
function _spaceOnScroll() {
  if (!_spaceScrolling) { _spaceScrolling = true; window.__spaceBg.pause(); }
  clearTimeout(_spaceScrollT);
  _spaceScrollT = setTimeout(function () {
    _spaceScrolling = false;
    window.__spaceBg.resume();
  }, 180);
}
window.addEventListener('scroll', _spaceOnScroll, { passive: true, capture: true });
document.addEventListener('DOMContentLoaded', function () {
  _applySpaceBg();
  _syncSpaceButtons();
  // Тема резолвится в data-theme на <html> (включая auto) — пересоздаём сцену под палитру
  try {
    new MutationObserver(function () { _applySpaceBg(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  } catch (e) {}
  try {
    var rm = matchMedia('(prefers-reduced-motion: reduce)');
    var onRm = function () { _applySpaceBg(); };
    if (rm.addEventListener) rm.addEventListener('change', onRm);
    else if (rm.addListener) rm.addListener(onRm);
  } catch (e) {}
});

// Дымка v5: подстановка линейных SVG-иконок (icons.js) в статическую разметку.
// <span data-ico="sheet" data-ico-size="20" data-ico-color="var(--danger)">📋</span>
// Эмодзи внутри — фолбэк, если icons.js не загрузился.
function _applyDymkaIcons(root) {
  if (typeof dndIcon !== 'function') return;
  (root || document).querySelectorAll('[data-ico]').forEach(function (el) {
    var svg = dndIcon(el.getAttribute('data-ico'), parseInt(el.getAttribute('data-ico-size'), 10) || 18);
    if (!svg) return;
    el.innerHTML = svg;
    el.classList.add('dico');
    var c = el.getAttribute('data-ico-color');
    if (c) el.style.color = c;
  });
}
document.addEventListener('DOMContentLoaded', function () { _applyDymkaIcons(); });

function _initAppLinks() {
  var row = document.getElementById('app-links-row');
  if (!row) return;
  var links = [
    { id: 'app-link-tg',     url: (typeof APP_TELEGRAM_URL === 'string' ? APP_TELEGRAM_URL : '') },
    { id: 'app-link-boosty', url: (typeof APP_BOOSTY_URL   === 'string' ? APP_BOOSTY_URL   : '') },
  ];
  var anyShown = false;
  for (var i = 0; i < links.length; i++) {
    var el = document.getElementById(links[i].id);
    if (!el) continue;
    var url = (links[i].url || '').trim();
    if (url) {
      el.href = url;
      el.style.display = '';
      anyShown = true;
    } else {
      el.style.display = 'none';
    }
  }
  row.style.display = anyShown ? '' : 'none';
  // SUP-3: строка меню и ссылка во вкладке «Изменения» — только при заданном URL Boosty
  var boosty = (typeof APP_BOOSTY_URL === 'string') ? APP_BOOSTY_URL.trim() : '';
  var supRow = document.getElementById('home-menu-support-row');
  if (supRow) supRow.style.display = boosty ? '' : 'none';
  var clSup = document.getElementById('cl-support-link');
  if (clSup) {
    if (boosty) clSup.href = boosty;
    clSup.style.display = boosty ? '' : 'none';
  }
}

function openSupportLink() {
  var url = (typeof APP_BOOSTY_URL === 'string') ? APP_BOOSTY_URL.trim() : '';
  if (url) window.open(url, '_blank', 'noopener');
}
document.addEventListener('DOMContentLoaded', _initAppLinks);

// INST-1: своя кнопка «Установить приложение». Chrome/Edge/Android присылают
// beforeinstallprompt — придерживаем его и показываем строку в настройках и на
// домашнем экране. На iPhone/iPad события нет — там вместо кнопки подсказка
// «Поделиться → На экран Домой». В установленном приложении и после
// appinstalled строки скрыты.
var _installPrompt = null;
function _isStandalone() {
  try {
    if (window.matchMedia && matchMedia('(display-mode: standalone)').matches) return true;
  } catch (e) {}
  return window.navigator.standalone === true;
}
function _isIos() {
  var ua = navigator.userAgent || '';
  return /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
function _installMode() {
  if (_isStandalone()) return '';
  if (_installPrompt) return 'prompt';
  return _isIos() ? 'ios' : '';
}
function _syncInstallUi() {
  var mode = _installMode();
  var boxes = [document.getElementById('install-row'), document.getElementById('home-install')];
  for (var i = 0; i < boxes.length; i++) {
    var box = boxes[i];
    if (!box) continue;
    box.hidden = !mode;
    var btn = box.querySelector('[data-install-btn]');
    var hint = box.querySelector('[data-install-ios]');
    if (btn) btn.hidden = (mode !== 'prompt');
    if (hint) hint.hidden = (mode !== 'ios');
  }
}
function installApp() {
  var p = _installPrompt;
  if (!p) return;
  // Событие одноразовое: после prompt() браузер пришлёт новое, если откажутся.
  _installPrompt = null;
  _syncInstallUi();
  try { p.prompt(); } catch (e) {}
}
window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault();
  _installPrompt = e;
  _syncInstallUi();
});
window.addEventListener('appinstalled', function () {
  _installPrompt = null;
  _syncInstallUi();
  if (typeof showToast === 'function') showToast('Приложение установлено', 'success');
});
document.addEventListener('DOMContentLoaded', _syncInstallUi);

// UI-5: модалка настроек оформления (тема/акцент/плотность/масштаб шрифта)
// STYLE-8M-2: настройки стали экраном — открытие и закрытие идут через
// showScreen/screenBack, оверлея и таймеров затухания больше нет. Синхронизацию
// контролов делаем перед показом, как и раньше.
function openSettingsModal() {
  try { _syncFontScaleUi(); } catch (e) {}
  try { _syncGlassUi(); } catch (e) {}
  try { _syncDensityButtons(); } catch (e) {}
  try { if (typeof _syncThemeButtons === 'function') _syncThemeButtons(); } catch (e) {}
  try { if (typeof _syncAccentButtons === 'function') _syncAccentButtons(); } catch (e) {}
  try { if (typeof _syncSpaceButtons === 'function') _syncSpaceButtons(); } catch (e) {}
  try { _syncSheetLockButtons(); } catch (e) {}
  try { _syncWakeLockButtons(); } catch (e) {}
  try { _syncHeaderAutohideButtons(); } catch (e) {}
  try { _syncTrackXpButtons(); } catch (e) {}
  try { _syncPrefButtons(); } catch (e) {}
  try { _syncAttackDamageButtons(); } catch (e) {}
  try { _syncEditionSplitButtons(); } catch (e) {}
  if (typeof showScreen === 'function') showScreen('settings');
}
function closeSettingsModal() {
  if (typeof screenBack === 'function') screenBack();
}

// Реакция на смену системной темы при data-theme="auto"
if (window.matchMedia) {
  try {
    matchMedia('(prefers-color-scheme: light)').addEventListener('change', function() {
      if (_getTheme() === 'auto') _applyTheme('auto');
    });
  } catch(e) {}
}

