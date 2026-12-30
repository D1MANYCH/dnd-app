// ============================================================
// app-spells.js — Управление заклинаниями: слоты, поиск,
// добавление/удаление, отображение заклинаний
// ============================================================

// STYLE-8b3b: раскрытие строки заклинательной характеристики. Ромб слева -
// знак «строка раскрывается» (DISC-4), поэтому у строк должно быть что
// раскрывать; текст объяснений лежит в разметке (index.html).
function toggleSpellStatRow(el) {
  if (!el) return;
  // MOB-4 В3: на телефоне три значения в одну строку, пояснение — в шторке
  if (window.matchMedia && window.matchMedia("(max-width: 1023px)").matches && typeof openMobSheet === "function") {
    var lbl = el.querySelector(".sc-stat-label"), body = el.querySelector(".sc-stat-body");
    openMobSheet(lbl ? lbl.textContent : "", '<p class="mob-sheet-text">' + escapeHtml(body ? body.textContent : "") + '</p>');
    return;
  }
  el.classList.toggle("expanded");
}
// MOB-4 В2: на телефоне уровни без ячеек скрыты, строка под списком их показывает
function toggleEmptySlotLevels() {
  var c = $("spell-slots-visual"), b = $("ssl-all-mob");
  if (!c) return;
  var on = c.classList.toggle("ssl-all");
  if (b) b.textContent = on ? "Скрыть уровни без\u00a0ячеек ▴" : "Уровни без\u00a0ячеек ▾";
}

function renderSpellSlots() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const container = $("spell-slots-visual");
if (!container) return;
container.innerHTML = "";
var isSingleWarlock = char.class === "Колдун" && (!Array.isArray(char.classes) || char.classes.length <= 1);
// PLAY2-2 (PT-154): − / + тратят и возвращают ячейку, максимум — по уровню
var sslTitleMinus = "Потратить ячейку";
var sslTitlePlus = "Вернуть ячейку";
// У одноклассового Колдуна обычные ячейки 1..9 пустые — рендерить их бессмысленно
if (!isSingleWarlock) {
  for(let i=1; i<=9; i++) {
    const total = char.spells.slots[i] || 0;
    const used = char.spells.slotsUsed[i] || 0;
    const free = total - used;
    const row = document.createElement("div");
    row.className = "spell-slot-row" + (total === 0 ? " spell-slot-empty" : "");
    var diamHtml = '<div class="ssl-diamonds">';
    if (total === 0) {
      diamHtml += '<span class="ssl-none">нет ячеек</span>';
    } else {
      // Дымка v5: свободные — слева (золотые), потраченные — справа (серые),
      // как в образце. Клик по свободной тратит одну (toggleSpellSlot с
      // index=used → used+1), по потраченной — возвращает одну (index=used-1).
      // Сама toggleSpellSlot не менялась (позиционная семантика, тесты БЛОК 26).
      for (let p = 0; p < total; p++) {
        var isFree = p < free;
        var clickIdx = isFree ? used : used - 1;
        diamHtml += '<div class="spell-diamond' + (isFree ? '' : ' used') + '" data-level="' + i + '" data-idx="' + p + '" title="' + (isFree ? 'Потратить ячейку' : 'Вернуть ячейку') + '" onclick="toggleSpellSlot(' + i + ',' + clickIdx + ')"></div>';
      }
    }
    diamHtml += '</div>';
    row.innerHTML =
      '<div class="ssl-label"><span class="ssl-lvl">' + i + '</span><span class="ssl-ur">ур.</span></div>' +
      diamHtml +
      '<div class="ssl-counter"><span class="ssl-free' + (free === 0 && total > 0 ? ' ssl-exhausted' : '') + '">' + free + '</span><span class="ssl-sep">/</span><span class="ssl-total">' + total + '</span></div>' +
      (total === 0 ? '' : '<div class="ssl-controls"><button class="ssl-btn" title="' + sslTitleMinus + '" onclick="adjustSpellSlots(' + i + ',-1)">−</button><button class="ssl-btn" title="' + sslTitlePlus + '" onclick="adjustSpellSlots(' + i + ',1)">+</button></div>');
    container.appendChild(row);
  }
}
// BUGFIX-1: пакт-ячейки колдуна — отдельная строка (восст. на коротком отдыхе)
var pactTotal = char.spells.pactSlots || 0;
var pactLvl = char.spells.pactLevel || 0;
if (pactTotal > 0 && pactLvl > 0) {
  var pactUsed = char.spells.pactUsed || 0;
  var pactFree = pactTotal - pactUsed;
  var pactRow = document.createElement("div");
  pactRow.className = "spell-slot-row spell-slot-pact";
  var pDiams = '<div class="ssl-diamonds">';
  // Дымка v5: пакт-ячейки — та же схема «свободные слева», клик ±1
  for (var pj = 0; pj < pactTotal; pj++) {
    var pIsFree = pj < pactFree;
    var pClickIdx = pIsFree ? pactUsed : pactUsed - 1;
    pDiams += '<div class="spell-diamond' + (pIsFree ? '' : ' used') + '" title="' + (pIsFree ? 'Потратить ячейку' : 'Вернуть ячейку') + '" onclick="togglePactSlot(' + pClickIdx + ')"></div>';
  }
  pDiams += '</div>';
  pactRow.innerHTML =
    '<div class="ssl-label"><span class="ssl-lvl">' + pactLvl + '</span><span class="ssl-ur">ур.</span><span class="ssl-pact">ПАКТ</span></div>' +
    pDiams +
    '<div class="ssl-counter"><span class="ssl-free' + (pactFree === 0 ? ' ssl-exhausted' : '') + '">' + pactFree + '</span><span class="ssl-sep">/</span><span class="ssl-total">' + pactTotal + '</span></div>' +
    '<div class="ssl-controls"><button class="ssl-btn" title="' + sslTitleMinus + '" onclick="adjustPactSlots(-1)">−</button><button class="ssl-btn" title="' + sslTitlePlus + '" onclick="adjustPactSlots(1)">+</button></div>';
  container.appendChild(pactRow);
}
if (container.children.length === 0) {
  // На случай если у не-колдуна без обычных ячеек ничего нет, и у колдуна 0 пактов
  container.innerHTML = '<div class="spell-slot-row spell-slot-empty"><span class="ssl-none">нет ячеек</span></div>';
}
var sslAll = $("ssl-all-mob");
var sslHas = !!container.querySelector(".spell-slot-row:not(.spell-slot-empty)");
container.classList.toggle("ssl-has", sslHas);
if (sslAll) sslAll.style.display = container.querySelector(".spell-slot-empty .ssl-controls") ? "" : "none";
// Дымка v5: зеркало ячеек в правом rail на ПК
try { if (typeof window.refreshRailSlots === 'function') window.refreshRailSlots(); } catch (e) {}
renderRdSlotStrip(char, isSingleWarlock);
}
// РД-7: полоса ячеек над панелью (телефон). Свёрнута — уровни в одну строку с прокруткой,
// развёрнута — по два уровня в строке; ◆ свободна (нажать — потратить), ◇ потрачена (вернуть).
// «−/+» меняют максимум — только развёрнутой и при открытом листе (ЗАМОК).
var _rdSlotStripOpen = false;
function rdSlotStripToggle() {
  _rdSlotStripOpen = !_rdSlotStripOpen;
  renderSpellSlots();
}
function rdSlotMax(level, delta) {
  var char = getCurrentChar();
  if (!char || sheetLockGuard()) return;
  // Потолок — таблица класса (тот же расчёт, что при смене уровня), считается на копии
  var ref = Object.assign({}, char, { spells: {} });
  rulesApplySpellSlots(ref);
  var cap = level === "pact" ? (ref.spells.pactSlots || 0) : (ref.spells.slots[level] || 0);
  var cur = level === "pact" ? (char.spells.pactSlots || 0) : (char.spells.slots[level] || 0);
  if (delta > 0 && cur + delta > cap) { showToast("По таблице класса ячеек " + (level === "pact" ? "пакта" : level + " уровня") + " — " + cap, "warn"); return; }
  if (level === "pact") {
    char.spells.pactSlots = Math.max(0, Math.min(4, (char.spells.pactSlots || 0) + delta));
    if ((char.spells.pactUsed || 0) > char.spells.pactSlots) char.spells.pactUsed = char.spells.pactSlots;
    saveToLocal();
    renderSpellSlots();
    return;
  }
  updateSpellSlots(level, Math.max(0, Math.min(9, (char.spells.slots[level] || 0) + delta)));
}
function renderRdSlotStrip(char, isSingleWarlock) {
  var box = $("rd-slot-strip");
  if (!box) return;
  var canEdit = _rdSlotStripOpen && !isSheetLocked(char);
  var groups = [], all = 0, free = 0, pactHead = "";
  var group = function(label, total, used, clickFn, maxArg) {
    var left = Math.max(0, total - used), d = "";
    all += total; free += left;
    for (var p = 0; p < total; p++) {
      var on = p < left;
      d += '<button type="button" class="rd-ss-d' + (on ? ' on' : '') + '" onclick="' + clickFn(on ? used : used - 1) + '" title="' + (on ? 'Потратить ячейку' : 'Вернуть ячейку') + '" aria-label="' + label + ': ' + (on ? 'свободна' : 'потрачена') + '"></button>';
    }
    groups.push('<span class="rd-ss-g"><span class="rd-ss-l">' + label + '</span>' + d +
      (canEdit ? '<button type="button" class="rd-ss-m" onclick="rdSlotMax(' + maxArg + ',-1)" title="Меньше ячеек">−</button><button type="button" class="rd-ss-m" onclick="rdSlotMax(' + maxArg + ',1)" title="Больше ячеек">+</button>' : '') +
      '</span>');
  };
  if (!isSingleWarlock) {
    for (var i = 1; i <= 9; i++) {
      var t = char.spells.slots[i] || 0;
      if (!t) continue;
      group(i + "ур.", t, char.spells.slotsUsed[i] || 0, (function(lv) { return function(idx) { return "toggleSpellSlot(" + lv + "," + idx + ")"; }; })(i), i);
    }
  }
  var pt = char.spells.pactSlots || 0, pl = char.spells.pactLevel || 0;
  if (pt > 0 && pl > 0) {
    // PLAY3-6б: пакт не суммируется с обычными ячейками — у него свой счётчик
    var a0 = all, f0 = free;
    group("Пакт " + pl + "ур.", pt, char.spells.pactUsed || 0, function(idx) { return "togglePactSlot(" + idx + ")"; }, "'pact'");
    pactHead = (a0 ? " · " : "") + "пакт " + (free - f0) + "/" + (all - a0);
    all = a0; free = f0;
  }
  box.hidden = !groups.length;
  box.classList.toggle("open", _rdSlotStripOpen);
  box.innerHTML = groups.length ? '<button type="button" class="rd-ss-head" onclick="rdSlotStripToggle()" aria-expanded="' + _rdSlotStripOpen + '">Ячейки <small>' + (all ? free + '/' + all : '') + pactHead + '</small><span class="rd-ss-chev" aria-hidden="true"></span></button><div class="rd-ss-body">' + groups.join("") + '</div>' : "";
}
function togglePactSlot(index) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
if (!char.spells.pactUsed) char.spells.pactUsed = 0;
if (index < char.spells.pactUsed) char.spells.pactUsed = index;
else char.spells.pactUsed = index + 1;
if (window.AppLog) AppLog.action("spells", "ячейки пакта: использовано " + char.spells.pactUsed + "/" + (char.spells.pactSlots || 0));
saveToLocal();
renderSpellSlots();
}
function adjustPactSlots(delta) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
// PLAY2-2 (PT-154): − / + тратят и возвращают ячейку; максимум — от уровня
var pUsed = (char.spells.pactUsed || 0) - delta;
char.spells.pactUsed = Math.max(0, Math.min(char.spells.pactSlots || 0, pUsed));
if (window.AppLog) AppLog.action("spells", "ячейки пакта: использовано " + char.spells.pactUsed + "/" + (char.spells.pactSlots || 0));
saveToLocal();
renderSpellSlots();
}
// AUD-5 (L4): смена класса/уровня/подкласса на листе пересчитывает ячейки по таблице
function syncSpellSlotsFromClass() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
updateChar();
rulesApplySpellSlots(char);
saveToLocal();
renderSpellSlots();
}
function updateSpellSlots(level, value) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
char.spells.slots[level] = parseInt(value, 10) || 0;
if (char.spells.slotsUsed[level] > char.spells.slots[level]) {
char.spells.slotsUsed[level] = char.spells.slots[level];
}
saveToLocal();
renderSpellSlots();
}
function toggleSpellSlot(level, index) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
if (!char.spells.slotsUsed[level]) char.spells.slotsUsed[level] = 0;
if (index < char.spells.slotsUsed[level]) char.spells.slotsUsed[level] = index;
else char.spells.slotsUsed[level] = index + 1;
if (window.AppLog) AppLog.action("spells", "ячейки " + level + " ур.: использовано " + char.spells.slotsUsed[level] + "/" + (char.spells.slots[level] || 0));
saveToLocal();
renderSpellSlots();
}
function adjustSpellSlots(level, delta) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
// PLAY2-2 (PT-154): − / + тратят и возвращают ячейку; максимум — от уровня
var used = (char.spells.slotsUsed[level] || 0) - delta;
char.spells.slotsUsed[level] = Math.max(0, Math.min(char.spells.slots[level] || 0, used));
if (window.AppLog) AppLog.action("spells", "ячейки " + level + " ур.: использовано " + char.spells.slotsUsed[level] + "/" + (char.spells.slots[level] || 0));
saveToLocal();
renderSpellSlots();
}
function restoreAllSlots() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
for(let i=1; i<=9; i++) { char.spells.slotsUsed[i] = 0; }
if (char.spells.pactSlots) char.spells.pactUsed = 0;
if (window.AppLog) AppLog.action("spells", "все ячейки восстановлены");
saveToLocal();
renderSpellSlots();
showToast("Ячейки заклинаний восстановлены!", "success");
}
function setSpellVersion(version, skipRender) {
currentSpellVersion = version;
document.querySelectorAll(".edition-btn").forEach(function(btn) { btn.classList.remove("active"); });
if(version === "all") $("btn-ver-all")?.classList.add("active");
if(version === "PH14") $("btn-ver-ph14")?.classList.add("active");
if(version === "PH24") $("btn-ver-ph24")?.classList.add("active");
[["all", "btn-ver-all"], ["PH14", "btn-ver-ph14"], ["PH24", "btn-ver-ph24"]].forEach(function(p) { var b = $(p[1]); if (b) b.setAttribute("aria-pressed", version === p[0] ? "true" : "false"); });
_syncSpellVersionLock();
if (!skipRender) renderSpellSearch();
}
// ED-1: при разделении редакций кнопки «Все» и чужой редакции скрыты.
function _syncSpellVersionLock() {
var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
var lock = !!char && typeof isEditionSplit === "function" && isEditionSplit();
var own = _defaultSpellVersion(char);
[["all", "btn-ver-all"], ["PH14", "btn-ver-ph14"], ["PH24", "btn-ver-ph24"]].forEach(function(p) {
  var b = $(p[1]);
  if (b) b.hidden = lock && p[0] !== own;
});
}
function setSpellClass(cls) {
currentSpellClass = cls;
document.querySelectorAll("#spell-class-filter .class-filter-btn, #spell-class-filter .class-filter-all").forEach(function(btn) { btn.classList.remove("active"); });
var btnId = "btn-class-" + (cls === "all" ? "all" : cls);
var btn = $(btnId);
if (btn) btn.classList.add("active");
renderSpellSearch();
}
// PLAY3-1а: мистический ловкач / рыцарь берут заклинания из списка волшебника.
function _charIsThirdCaster(char) {
  if (typeof THIRD_CASTER_SUBCLASSES === "undefined" || !char) return false;
  if (char.subclass && THIRD_CASTER_SUBCLASSES.indexOf(char.subclass) !== -1) return true;
  return Array.isArray(char.classes) && char.classes.some(function(c) { return c && THIRD_CASTER_SUBCLASSES.indexOf(c.subclass) !== -1; });
}
// BUILD-LVL: ключ класса заклинаний персонажа (ru→en). Для мультикласса — первый класс-заклинатель.
function _charSpellClassKey(char) {
  if (!char) return null;
  var k = rulesClassSpellListKey(char, char.class);
  if (k) return k;
  if (Array.isArray(char.classes)) {
    for (var i = 0; i < char.classes.length; i++) { k = rulesClassSpellListKey(char, char.classes[i].class); if (k) return k; }
  }
  if (_charIsThirdCaster(char)) return "wizard";
  return null;
}
// BUILD-LVL: высший доступный уровень заклинаний персонажа (по ячейкам/пакту). 0 = некастер/нет ячеек.
function _charMaxCastableLevel(char) {
  if (!char || !char.spells) return 0;
  var m = 0;
  if (char.spells.slots) for (var i = 1; i <= 9; i++) { if ((char.spells.slots[i] || 0) > 0) m = i; }
  if ((char.spells.pactLevel || 0) > m) m = char.spells.pactLevel;
  return m;
}
// E24-2: редакция гримуара по умолчанию — из персонажа (2024 → PH'24, иначе PH'14); без персонажа — «Все».
function _defaultSpellVersion(char) {
  return !char ? "all" : (char.edition === "2024" ? "PH24" : "PH14");
}
// Фильтр «Только выбранные»: показывает заклинания из mySpells, в том числе
// взятые при повышении уровня. Сбрасывается при каждом открытии поиска.
var spellOnlyAdded = false;
function toggleSpellOnlyAdded() {
spellOnlyAdded = !spellOnlyAdded;
renderSpellSearch();
}
function _renderSpellOnlyAdded(char, hide) {
var btn = $("spell-only-added");
if (!btn) return;
var n = (char && char.spells && Array.isArray(char.spells.mySpells)) ? char.spells.mySpells.length : 0;
btn.hidden = hide || n === 0;
btn.setAttribute("aria-pressed", spellOnlyAdded ? "true" : "false");
// PLAY5-7 (PT-556, 669): заговоры и заклинания считаются раздельно
var _my = (char && char.spells && char.spells.mySpells) || [];
var _cn = _my.filter(function(x) { return x && x.level === 0; }).length;
btn.textContent = "Только из «Мои заклинания» · " + n + (_cn > 0 && _cn < n ? " (заговоров " + _cn + ")" : "");
}
// PLAY5-7 (PT-466, 471, 681, 480, 435, 752): подготовить разом все выбранные, пока есть место
function _spellPrepRoom(char) {
  var r = (char._wizStep && typeof _crSpellRow === "function") ? _crSpellRow(char, "prepared") : null;
  if (r) return Math.max(0, r.need - r.have);
  var max = calcMaxPrepared(char);
  return max === null ? 999 : Math.max(0, max - _preparedCount(char));
}
function _spellPrepPending(char) {
  if (!char || !char.spells || !isPrepClass(char)) return [];
  return (char.spells.mySpells || []).filter(function(s) {
    return s && spellNeedsPrep(char, s) && !(char.spells.prepared || []).includes(s.id);
  });
}
function _renderSpellPrepAll(char, hide) {
  var btn = $("spell-prep-all");
  if (!btn) return;
  var left = hide ? [] : _spellPrepPending(char);
  btn.hidden = left.length === 0;
  if (left.length) btn.textContent = "Подготовить все выбранные (" + Math.min(left.length, _spellPrepRoom(char)) + " из " + left.length + ")";
}
function prepareAllSpells() {
  var char = getCurrentChar();
  if (!char) return;
  if (!Array.isArray(char.spells.prepared)) char.spells.prepared = [];
  var room = _spellPrepRoom(char), n = 0;
  _spellPrepPending(char).forEach(function(s) {
    if (n >= room) return;
    char.spells.prepared.push(s.id); n++;
  });
  if (!n) { showToast("Нет места для подготовки — лимит достигнут", "warn"); return; }
  if (window.AppLog) AppLog.action("spells", "подготовлено разом: " + n);
  showToast("Подготовлено: " + n, "info");
  saveToLocal();
  renderSpellSearch();
  renderMySpells();
  if (typeof renderPrepCounter === "function") renderPrepCounter();
}
// lvl — круг для фильтра («0» — заговоры); без него в мастере круг подбирается по недобранному
function openSpellSearch(lvl) {
_featPickIdx = null;
spellOnlyAdded = false;
// STYLE-8M-4: поиск — экран. Открывается с вкладки, из мастера и с экрана повышения уровня.
if (typeof showScreen === "function") showScreen("spellsearch");
if (typeof wikiCrumbs === "function") wikiCrumbs("spellsearch", [{ t: "Справочник", f: openWiki }, { t: "Заклинания" }]);
safeSet("spell-search-input", "");
safeSet("spell-search-level", "");
// BUILD-LVL: по умолчанию сужаем поиск до класса персонажа (чужие классы скрыты до явного выбора).
var _char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
// E24-2: фильтр редакции по умолчанию = редакция персонажа; переключить можно всегда.
setSpellVersion(_defaultSpellVersion(_char), true);
var _afBtn = document.getElementById("btn-class-artificer");
if (_afBtn) _afBtn.style.display = classInBooks("Изобретатель", _char) ? "" : "none";
// PLAY5-7 (PT-653): в мастере — сразу заговоры, а когда они набраны, 1-й круг
if (_char && _char._wizStep && typeof _crSpellRow === "function" && _charMaxCastableLevel(_char) >= 1) {
  var _cr = _crSpellRow(_char, "cantrips");
  safeSet("spell-search-level", lvl || (_cr && _cr.have < _cr.need ? "0" : "1"));
}
var _ownKey = _charSpellClassKey(_char);
if (_ownKey) { setSpellClass(_ownKey); }            // setSpellClass уже вызывает renderSpellSearch
else { currentSpellClass = "all"; renderSpellSearch(); }
markCharOwnClassFilter();
}
// Подсвечивает класс активного персонажа (зелёный) и остальные кастеры (приглушённый красный),
// чтобы новички сразу понимали, какие заклинания им доступны.
function markCharOwnClassFilter() {
  var legend = $("class-filter-legend");
  var btns = document.querySelectorAll('#spell-class-filter .class-filter-btn');
  btns.forEach(function(b){ b.classList.remove('cf-own','cf-foreign'); b.removeAttribute('data-tip'); });
  if (!legend) return;
  var char = (typeof getCurrentChar === 'function') ? getCurrentChar() : null;
  if (!char || !char.class) {
    legend.innerHTML = '<span class="cf-legend-hint">' + dndIcoHtml("bulb", 12) + ' Выберите класс слева, чтобы увидеть только его заклинания</span>';
    return;
  }
  var ruToKey = { "Волшебник":"wizard", "Чародей":"sorcerer", "Колдун":"warlock", "Бард":"bard",
                  "Жрец":"cleric", "Паладин":"paladin", "Друид":"druid", "Следопыт":"ranger", "Изобретатель":"artificer" };
  var ownKey = ruToKey[char.class] || (_charIsThirdCaster(char) ? "wizard" : null);
  btns.forEach(function(b){
    var k = b.getAttribute('data-class');
    if (ownKey && k === ownKey) {
      b.classList.add('cf-own');
      b.setAttribute('data-tip','Ваш класс');
    } else {
      b.classList.add('cf-foreign');
      b.setAttribute('data-tip','Другой класс — заклинания недоступны вашему персонажу');
    }
  });
  if (ownKey) {
    legend.innerHTML = '<span><span class="cf-dot cf-dot-own"></span>ваш класс · <span class="cf-dot cf-dot-foreign"></span>чужие — выучить нельзя</span>';
  } else {
    legend.innerHTML = '<span class="cf-legend-hint">' + dndIcoHtml("bulb", 12) + ' Класс «' + escapeHtml(char.class) + '» не\u00a0использует заклинания этих школ — фильтр для\u00a0справки</span>';
  }
}
function closeSpellSearch() {
var _wasFeat = _featPickIdx !== null;
_featPickIdx = null;
if (_wasFeat && typeof renderTakenFeats === "function") renderTakenFeats();
if (typeof currentScreenName === "function" && currentScreenName() === "spellsearch") screenBack();
// BUILD-LVL-4: обновить чек-лист guided level-up, если он открыт
if (typeof luRefreshChoices === "function") luRefreshChoices();
}
// FSP-1: режим черты у экрана поиска — индекс записи char.feats или null.
// Список сужен правилом черты (spellPick), выбранное идёт копией с меткой grantedBy.
var _featPickIdx = null;
function _featPickCtx() {
  if (_featPickIdx === null) return null;
  var char = getCurrentChar();
  var rec = char && char.feats && char.feats[_featPickIdx];
  var def = (rec && typeof getFeatDef === "function") ? getFeatDef(char, rec.id) : null;
  if (!def || !def.spellPick) return null;
  // FSP-2: черта от предыстории с вариантом («Жрец») — список класса задан сразу
  if (def.spellPick.pickClass && !rec.spellClass && rec.opt) {
    var _co = rulesFeatClassOptions(char, rec, def);
    if (_co.length === 1) rec.spellClass = _co[0];
  }
  return { char: char, rec: rec, def: def, rule: def.spellPick, label: rulesFeatSpellLabel(def, rec) };
}
// FSP-2: фиксированные заклинания черты добавляются сами (запись редакции персонажа).
// Уже добавленное вручную то же заклинание переходит под метку черты. Возвращает число изменённых.
function featAddFixedSpells(char, rec, def) {
  var rule = def && def.spellPick;
  if (!char || !rule || !(rule.fixed || []).length) return 0;
  if (!char.spells) return 0;
  if (!Array.isArray(char.spells.mySpells)) char.spells.mySpells = [];
  var label = rulesFeatSpellLabel(def, rec), src = _defaultSpellVersion(char), n = 0;
  rule.fixed.forEach(function(name) {
    var mine = char.spells.mySpells.filter(function(s) { return s && s.name === name; });
    if (mine.some(function(s) { return s.grantedBy === label; })) return;
    var manual = mine.find(function(s) { return !s.grantedBy; });
    if (manual) {
      manual.grantedBy = label;
      if (rule.fixedFree) manual.featFree = true;
      n++; return;
    }
    if (mine.length) return;
    var db = SPELL_DATABASE.find(function(s) { return s.name === name && String(s.source || "PH14") === src; })
      || SPELL_DATABASE.find(function(s) { return s.name === name; });
    if (!db) return;
    var copy = Object.assign({}, db, { grantedBy: label });
    if (rule.fixedFree) copy.featFree = true;
    char.spells.mySpells.push(copy);
    n++;
  });
  return n;
}
function openFeatSpellPicker(featIdx) {
  _featPickIdx = featIdx;
  var fp = _featPickCtx();
  _featPickIdx = null;
  if (!fp) return;
  // под замком открыт недобранный выбор и повышение уровня
  var pr = rulesFeatSpellProgress(fp.char, fp.rec, fp.def);
  if (pr.have >= pr.need && currentScreenName() !== "levelup" && sheetLockGuard()) return;
  if (featAddFixedSpells(fp.char, fp.rec, fp.def)) {
    saveToLocal();
    renderMySpells();
    if (typeof renderTakenFeats === "function") renderTakenFeats();
  }
  // Только фиксированные (Телепат, Телекинетик) — выбирать нечего
  if (!(fp.rule.slots || []).length) { showToast("Заклинания черты «" + fp.def.name + "» в\u00a0гримуаре", "success"); return; }
  openSpellSearch();
  _featPickIdx = featIdx;
  renderSpellSearch();
}
function _featPickProgressText(fp) {
  var pr = rulesFeatSpellProgress(fp.char, fp.rec, fp.def);
  return pr.slots.map(function(sl) {
    return (sl.level === 0 ? "заговоры" : sl.level + " ур.") + " " + sl.have + "/" + sl.need;
  }).join(" · ");
}
function _renderFeatPickBar(fp) {
  var bar = $("spell-feat-bar");
  var filters = $("spell-class-filter");
  var legend = $("class-filter-legend");
  if (filters) filters.style.display = fp ? "none" : "";
  if (legend) legend.style.display = fp ? "none" : "";
  var ver = $("spell-ver-filter");
  if (ver) ver.style.display = fp ? "none" : "";
  if (!bar) return;
  bar.hidden = !fp;
  if (!fp) { bar.innerHTML = ""; return; }
  var html = '<div class="lu-choice-title">' + escapeHtml(fp.label.replace(/^Черта · /, "")) + ' — ' + escapeHtml(_featPickProgressText(fp)) + '</div>';
  var pr = rulesFeatSpellProgress(fp.char, fp.rec, fp.def);
  if (fp.rule.pickClass && pr.have === 0) {
    html += '<div class="lu-choice-sub">Список класса:</div><div class="rest-actions">' + rulesFeatClassOptions(fp.char, fp.rec, fp.def).map(function(c) {
      var on = fp.rec.spellClass === c;
      return '<button type="button" class="rest-act' + (on ? ' rest-act--primary' : '') + '" onclick="featPickSetClass(\'' + c + '\')">' + escapeHtml(FEAT_SPELL_CLASS_RU[c] || c) + '</button>';
    }).join("") + '</div>';
  }
  bar.innerHTML = html;
}
function featPickSetClass(cls) {
  var fp = _featPickCtx();
  if (!fp || rulesFeatSpellProgress(fp.char, fp.rec, fp.def).have > 0) return;
  if (rulesFeatClassOptions(fp.char, fp.rec, fp.def).indexOf(cls) === -1) return;
  fp.rec.spellClass = cls;
  saveToLocal();
  renderSpellSearch();
}
function _featPickCandidates(fp) {
  var src = _defaultSpellVersion(fp.char);
  var out = [];
  (fp.rule.slots || []).forEach(function(slot) {
    rulesFeatSpellCandidates(fp.rule, slot, fp.rec.spellClass, SPELL_DATABASE, src).forEach(function(s) {
      if (out.indexOf(s) === -1) out.push(s);
    });
  });
  return out;
}
function _renderFeatPickList(fp, search, level, container) {
  container.innerHTML = "";
  var countEl = $("spell-search-count");
  if (fp.rule.pickClass && !fp.rec.spellClass) {
    if (countEl) countEl.textContent = "";
    container.innerHTML = '<p style="color:var(--text-dim); text-align:center; padding: var(--sp-5) 0;">Выберите список класса выше</p>';
    return;
  }
  var mine = fp.char.spells.mySpells || [];
  var _pr = rulesFeatSpellProgress(fp.char, fp.rec, fp.def);
  var list = _featPickCandidates(fp).filter(function(s) {
    return s.name.toLowerCase().includes(search) && (level === "" || String(s.level) === level);
  });
  if (countEl) countEl.textContent = "Найдено: " + list.length;
  if (!list.length) { container.innerHTML = '<p style="color:var(--text-dim); text-align:center;">Не\u00a0найдено</p>'; return; }
  list.forEach(function(spell) {
    var own = mine.find(function(s) { return s.id === spell.id; });
    var isFeat = !!(own && own.grantedBy === fp.label);
    var idArg = _spellIdArg(spell.id);
    var btn = isFeat ? '<button class="btn btn-sm btn-secondary" onclick="removeFeatSpell(' + idArg + ')">Выбрано</button>'
      : own ? '<button class="btn btn-sm btn-secondary" disabled>Уже в\u00a0гримуаре</button>'
      : !(fp.rule.slots || []).some(function(slot, i) { return _pr.slots[i].have < _pr.slots[i].need && rulesFeatSpellFits(spell, slot, fp.rec.spellClass, fp.rule, null); })
        ? '<button class="btn btn-sm btn-secondary" disabled>Лимит черты</button>'
      : '<button class="btn btn-sm btn-text" onclick="addFeatSpell(' + idArg + ')">+ Выбрать</button>';
    var srcRaw = String(spell.source || "PH14");
    var div = document.createElement("div");
    div.className = "spell-item list-row" + (isFeat ? " spell-added" : "");
    div.innerHTML = "<h4>" + highlightMatch(spell.name, search) + " <span class=\"source-badge source-" + srcRaw.toLowerCase().replace(/[^\w-]/g, "") + "\">" + escapeHtml(srcRaw) + "</span></h4><div class=\"spell-meta\"><span>" + (spell.level > 0 ? spell.level + " ур." : "Заговор") + "</span><span>" + escapeHtml(spell.time) + "</span><span>" + escapeHtml(spell.range) + "</span><span>" + escapeHtml(spellCompRu(spell.components)) + "</span></div><p>" + escapeHtml(spell.desc) + "</p><div class=\"spell-item-actions\">" + btn + "</div>";
    container.appendChild(div);
  });
}
function addFeatSpell(spellId) {
  var fp = _featPickCtx();
  if (!fp) return;
  var spell = SPELL_DATABASE.find(function(s) { return s.id === spellId; });
  if (!spell) return;
  if (!Array.isArray(fp.char.spells.mySpells)) fp.char.spells.mySpells = [];
  if (fp.char.spells.mySpells.some(function(s) { return s.id === spellId; })) return;
  var pr = rulesFeatSpellProgress(fp.char, fp.rec, fp.def);
  var room = (fp.rule.slots || []).find(function(slot, i) {
    return pr.slots[i].have < pr.slots[i].need && rulesFeatSpellFits(spell, slot, fp.rec.spellClass, fp.rule, null);
  });
  if (!room) { showToast("Черта больше не\u00a0даёт заклинаний этого уровня", "warn"); return; }
  var copy = Object.assign({}, spell, { grantedBy: fp.label });
  if (room.free) copy.featFree = true; // FSP-2: раз за длинный отдых без ячейки
  fp.char.spells.mySpells.push(copy);
  if (window.AppLog) AppLog.action("spells", "заклинание черты: " + spell.name, { feat: fp.rec.id });
  saveToLocal();
  renderSpellSearch();
  renderMySpells();
  if (typeof renderTakenFeats === "function") renderTakenFeats(); // PLAY7-1 (PT-824): счётчик черты и «Осталось выбрать»
}
function removeFeatSpell(spellId) {
  var fp = _featPickCtx();
  if (!fp) return;
  fp.char.spells.mySpells = (fp.char.spells.mySpells || []).filter(function(s) { return !(s.id === spellId && s.grantedBy === fp.label); });
  saveToLocal();
  renderSpellSearch();
  renderMySpells();
  if (typeof renderTakenFeats === "function") renderTakenFeats();
}
// HB-2: справочники и лимиты формы «Добавить своё».
// Ключи классов — те же, что в SPELL_CLASS_RU (без "both": он не выбирается вручную,
// а проставляется автоматически, когда не отмечен ни один класс).
const NEW_SPELL_CLASS_KEYS = ["wizard", "sorcerer", "warlock", "cleric", "druid", "bard", "paladin", "ranger", "artificer"];
// Порядок и написание — как в SCHOOL_ICON_SLUGS (app-core.js): по этим строкам
// резолвится иконка школы, любое расхождение молча даёт карточку без иконки.
const NEW_SPELL_SCHOOLS = ["ограждение", "воплощение", "вызов", "прорицание", "очарование", "иллюзия", "некромантия", "преобразование"];
// Капы длины: у книжных заклинаний максимум — имя 34, описание 431, «на больших» 124.
// Запас кратный, но конечный — вставленная простыня иначе уезжает в localStorage целиком.
const NEW_SPELL_NAME_MAX = 60;
const NEW_SPELL_DESC_MAX = 2000;
const NEW_SPELL_HIGHER_MAX = 500;

// Скрытый CSV-инпут — источник истины по выбранным классам: он переживает
// перерисовку чипов, читается из submitNewSpell без обхода DOM и виден тестам.
function _parseSpellClassList(raw) {
  return String(raw || "").split(",").map(function(s) { return s.trim(); })
    .filter(function(k, i, arr) { return NEW_SPELL_CLASS_KEYS.indexOf(k) !== -1 && arr.indexOf(k) === i; });
}
function _syncNewSpellClassChips(list) {
  var chips = document.querySelectorAll("#new-spell-class-chips .filter-chip");
  if (!chips || !chips.forEach) return;
  chips.forEach(function(b) {
    b.classList.toggle("active", list.indexOf(b.getAttribute("data-class")) !== -1);
  });
}
function toggleNewSpellClass(key) {
  var hidden = $("new-spell-classes");
  if (!hidden || NEW_SPELL_CLASS_KEYS.indexOf(key) === -1) return;
  var list = _parseSpellClassList(hidden.value);
  var i = list.indexOf(key);
  if (i === -1) list.push(key); else list.splice(i, 1);
  hidden.value = list.join(",");
  _syncNewSpellClassChips(list);
}
// HB-4: механика своего заклинания. Конструктор собирает ПОДМНОЖЕСТВО схемы
// дескриптора (spell-effects.js) — damage/heal/tempHp; ветки effects/summon/
// debuff/repeat/variants требуют id карточек EFFECTS_DATA, статблоков и
// кураторских подсказок, которые пользователь ввести не может.
const NEW_SPELL_MECH_KINDS = ["damage", "heal", "tempHp"];
// Ключи спасбросков — те же, что в _SAVE_LABELS каст-пайплайна: по ним резолвится
// подпись «спасбросок ЛОВ, СЛ N» в тосте броска. "attack" стоит в том же селекте,
// но это не спасбросок — в дескрипторе он отдельным полем damage.attack.
const NEW_SPELL_SAVE_KEYS = ["str", "dex", "con", "int", "wis", "cha"];
// Тип урона по умолчанию: у заклинаний он куда чаще стихийный, чем «Дробящий»
// (первый в DAMAGE_TYPES — там порядок от оружейных).
const NEW_SPELL_DMGTYPE_DEFAULT = "Огненный";

// Опции типа урона — из DAMAGE_TYPES (data.js), а не из разметки: второй список
// тех же строк разъехался бы с первым молча. Наполняется при каждом открытии
// формы — 13 опций дешевле, чем ветка «уже наполнено».
function _fillNewSpellDamageTypes() {
  var sel = $("new-spell-mech-dmgtype");
  if (!sel || typeof DAMAGE_TYPES === "undefined") return;
  sel.innerHTML = DAMAGE_TYPES.map(function(t) {
    return '<option value="' + escapeHtml(t) + '">' + escapeHtml(t) + '</option>';
  }).join("");
}
function _toggleHidden(id, hide) {
  var el = $(id);
  if (el && el.classList) el.classList.toggle("hidden", !!hide);
}
// Показ полей по выбранному виду механики. У лечения нет ни типа урона, ни
// спасброска; у временных ХП вдобавок нет модификатора характеристики
// (_applyCastTempHp его не читает — видимый чекбокс был бы обещанием, которое
// приложение не выполнит). «Половина при успехе» осмысленна только со спасброском.
function updateNewSpellMechFields() {
  var kind = ($("new-spell-mech-kind") || {}).value || "none";
  var save = ($("new-spell-mech-save") || {}).value || "";
  var isDamage = kind === "damage";
  _toggleHidden("new-spell-mech-fields", NEW_SPELL_MECH_KINDS.indexOf(kind) === -1);
  _toggleHidden("new-spell-mech-dmg-row", !isDamage);
  _toggleHidden("new-spell-mech-half-row", !isDamage || !save || save === "attack");
  _toggleHidden("new-spell-mech-mod-row", kind === "tempHp");
}
// Формула годится, если её примет бросалка (parseDiceFormula) либо — для лечения
// и врем. ХП — если это плоское значение без кубиков: _applyCastHeal и
// _applyCastTempHp применяют такое сразу, через flatFormulaTotal (так работает
// книжное «Полное исцеление»). Урону плоское запрещено: _rollCastDamage идёт
// только через rollFormula, и «12» молча не бросилось бы — ровно тот баг с
// потраченной впустую ячейкой, который чинит фаза.
function _hbFormulaCheck(formula, allowFlat) {
  var p = (typeof parseDiceFormula === "function") ? parseDiceFormula(formula) : { ok: true };
  if (p.ok) return null;
  if (allowFlat && typeof flatFormulaTotal === "function" && flatFormulaTotal(formula) != null) return null;
  return p.error;
}
// Сборка дескриптора из формы: {ok:true, effect:null|{...}} либо {ok:false, error}.
// Текст ошибки берётся у parseDiceFormula — автор видит ту же подсказку, что и в
// бросалке. Вид «Нет» → effect:null, поле hbEffect не пишется вовсе.
function _collectHbEffect() {
  var kind = ($("new-spell-mech-kind") || {}).value || "none";
  if (NEW_SPELL_MECH_KINDS.indexOf(kind) === -1) return { ok: true, effect: null };
  var formula = String(($("new-spell-mech-formula") || {}).value || "").trim();
  var upcast = String(($("new-spell-mech-upcast") || {}).value || "").trim();
  if (!formula) return { ok: false, error: "Механика выбрана — укажите формулу (пример: 6к8)" };
  var allowFlat = kind !== "damage";
  var err = _hbFormulaCheck(formula, allowFlat);
  if (err) return { ok: false, error: "Формула: " + err };
  if (upcast) {
    // Апкаст сам по себе не бросается — он КОНКАТЕНИРУЕТСЯ в формулу (scaleFormula),
    // поэтому плоская прибавка «5» законна: так устроена «Ложная жизнь» в книжной
    // таблице. Проверяем ровно то, что получит каст, — формулу с одним шагом апкаста.
    var scaled = (typeof scaleFormula === "function") ? scaleFormula(formula, upcast, 1, 2) : formula;
    var uerr = _hbFormulaCheck(scaled, allowFlat);
    if (uerr) return { ok: false, error: "«За\u00a0уровень ячейки выше»: " + uerr };
  }
  var body = { formula: formula };
  if (upcast) body.upcast = upcast;
  if (kind === "damage") {
    var dt = String(($("new-spell-mech-dmgtype") || {}).value || "").trim();
    if (dt && typeof DAMAGE_TYPES !== "undefined" && DAMAGE_TYPES.indexOf(dt) !== -1) body.dmgType = dt;
    var save = String(($("new-spell-mech-save") || {}).value || "").trim();
    if (save === "attack") body.attack = true;
    else if (NEW_SPELL_SAVE_KEYS.indexOf(save) !== -1) {
      body.save = save;
      if (($("new-spell-mech-half") || {}).checked) body.halfOnSave = true;
    }
  }
  if (kind !== "tempHp" && ($("new-spell-mech-mod") || {}).checked) body.addSpellMod = true;
  var effect = {};
  effect[kind] = body;
  return { ok: true, effect: effect };
}
// HB-3: id хомбрю обычно число (Date.now()), но у легаси-импорта встречается строка
// («user-hb1»). В инлайн-onclick число подставляется как есть, строка — в кавычках;
// всё, кроме букв/цифр/дефиса/подчёркивания, срезается: битый id даст не-совпадение
// (кнопка тихо ничего не сделает), а не сломанный обработчик.
function _spellIdArg(id) {
  if (typeof id === "number") return String(id);
  return "'" + String(id).replace(/[^\w\-]/g, "") + "'";
}
// HB-3: правится только своё. Резолв по String(id) — edit-id из скрытого инпута
// всегда строка, а в базе id бывает и числом, и строкой.
function _findHomebrewSpell(rawId) {
  if (rawId === undefined || rawId === null || rawId === "") return null;
  var key = String(rawId);
  return SPELL_DATABASE.find(function(s) {
    return s && s.homebrew && String(s.id) === key;
  }) || null;
}
// HB-3: аргумент — id редактируемого хомбрю; без него форма открывается на создание.
function openAddSpellForm(spellId) {
const modal = $("add-spell-modal");
if (modal) modal.classList.add("active");
// HB-2: форма выросла с 3 полей до 12 — сбрасываем все. Раньше чистились только
// имя/описание/«на больших», и прошлый черновик (уровень, школа, время, дистанция)
// молча уезжал в следующее заклинание.
safeSet("new-spell-edit-id", "");
var _spCh = getCurrentChar();
packTargetFill("new-spell-target", _spCh ? (_spCh.edition === "2024" ? "2024" : "2014") : null, false);
safeSet("new-spell-name", "");
safeSet("new-spell-level", "0");
safeSet("new-spell-school", "воплощение");
safeSet("new-spell-source", "PH14");
safeSet("new-spell-classes", "");
safeSet("new-spell-time", "1 действие");
safeSet("new-spell-range", "60 фт");
safeSet("new-spell-components", "V,S");
safeSet("new-spell-duration", "Мгновенно");
safeSet("new-spell-desc", "");
safeSet("new-spell-higher", "");
_syncNewSpellClassChips([]);
// HB-4: механика — часть того же полного сброса (находка HB-2: недочищенное поле
// уезжает в следующее заклинание, а здесь это молча подаренный чужой урон).
_fillNewSpellDamageTypes();
safeSet("new-spell-mech-kind", "none");
safeSet("new-spell-mech-formula", "");
safeSet("new-spell-mech-upcast", "");
safeSet("new-spell-mech-dmgtype", NEW_SPELL_DMGTYPE_DEFAULT);
safeSet("new-spell-mech-save", "");
safeSetChecked("new-spell-mech-half", false);
safeSetChecked("new-spell-mech-mod", false);
updateNewSpellMechFields();
var titleEl = $("add-spell-modal-title");
if (titleEl) titleEl.textContent = "Добавить заклинание";
// HB-3: префилл идёт СТРОГО после полного сброса — иначе непереписанные поля
// (см. находку HB-2) донесут до формы остатки прошлого черновика.
var spell = _findHomebrewSpell(spellId);
if (!spell) return;
if (titleEl) titleEl.textContent = "Редактировать заклинание";
safeSet("new-spell-edit-id", String(spell.id));
packTargetFill("new-spell-target", null, true);
safeSet("new-spell-name", spell.name || "");
safeSet("new-spell-level", String(spell.level || 0));
// Школа/источник — только из известного набора: чужое значение оставило бы
// селект на первом option и молча подменило школу при сохранении.
safeSet("new-spell-school", NEW_SPELL_SCHOOLS.indexOf(spell.school) !== -1 ? spell.school : "воплощение");
safeSet("new-spell-source", spell.source === "PH24" ? "PH24" : "PH14");
var classes = _parseSpellClassList(
  (Array.isArray(spell.classes) ? spell.classes : [spell.class]).join(",")
);
safeSet("new-spell-classes", classes.join(","));
_syncNewSpellClassChips(classes);
safeSet("new-spell-time", spell.time || "1 действие");
safeSet("new-spell-range", spell.range || "60 фт");
safeSet("new-spell-components", spell.components || "V,S");
safeSet("new-spell-duration", spell.duration || "Мгновенно");
safeSet("new-spell-desc", spell.desc || "");
safeSet("new-spell-higher", spell.higherLevel || "");
// HB-4: механику префиллим обязательно. submitNewSpell всегда переписывает
// hbEffect по форме, поэтому непрефилленное поле означало бы, что правка одного
// только имени молча сносит весь дескриптор.
var mech = spell.hbEffect || null;
var mKind = "none";
if (mech) NEW_SPELL_MECH_KINDS.forEach(function(k) { if (mech[k] && mKind === "none") mKind = k; });
if (mKind !== "none") {
  var body = mech[mKind] || {};
  safeSet("new-spell-mech-kind", mKind);
  safeSet("new-spell-mech-formula", body.formula || "");
  safeSet("new-spell-mech-upcast", body.upcast || "");
  // Чужой тип урона оставил бы селект на первом option и молча подменил тип при
  // сохранении — та же логика, что у школы выше.
  if (typeof DAMAGE_TYPES !== "undefined" && DAMAGE_TYPES.indexOf(body.dmgType) !== -1)
    safeSet("new-spell-mech-dmgtype", body.dmgType);
  safeSet("new-spell-mech-save", body.attack ? "attack" : (body.save || ""));
  safeSetChecked("new-spell-mech-half", !!body.halfOnSave);
  safeSetChecked("new-spell-mech-mod", !!body.addSpellMod);
  updateNewSpellMechFields();
}
}
// HB-3: разнос правки по спискам персонажей. mySpells держит КОПИИ (JSON-раунд-трип
// через dnd_chars рвёт ссылку из addSpell) — без этого прохода в поиске новое имя,
// а в списке персонажа старое. Механика та же, что у _backfillHomebrewFlag (HB-1).
function _syncCustomSpellAcrossChars(spell) {
  if (!spell || typeof characters === "undefined" || !Array.isArray(characters)) return 0;
  var touched = 0;
  characters.forEach(function(c) {
    var list = c && c.spells && c.spells.mySpells;
    if (!Array.isArray(list)) return;
    list.forEach(function(s, i) {
      if (!s || s.id !== spell.id) return;
      // Свежая копия, а не ссылка: так рантайм ведёт себя ровно как после
      // перезагрузки, где localStorage всё равно раздаст копии.
      list[i] = JSON.parse(JSON.stringify(spell));
      touched++;
    });
  });
  return touched;
}
// HB-3: удаление хомбрю из всех списков персонажей. prepared хранит id — оставленный
// там сирота считался бы подготовленным заклинанием в счётчике.
function _purgeCustomSpellFromChars(id) {
  if (typeof characters === "undefined" || !Array.isArray(characters)) return 0;
  var touched = 0;
  characters.forEach(function(c) {
    if (!c || !c.spells) return;
    if (Array.isArray(c.spells.mySpells)) {
      var before = c.spells.mySpells.length;
      c.spells.mySpells = c.spells.mySpells.filter(function(s) { return !s || s.id !== id; });
      if (c.spells.mySpells.length !== before) touched++;
    }
    if (Array.isArray(c.spells.prepared)) {
      c.spells.prepared = c.spells.prepared.filter(function(pid) { return pid !== id; });
    }
  });
  return touched;
}
// HB-3: удаление своего заклинания из базы. Гард на homebrew — книжные 719 записей
// не удаляются ничем: они переживают перезагрузку (SPELLS_BASE), и «удаление»
// выглядело бы как молча откатившееся действие.
function deleteCustomSpell(id) {
  var spell = _findHomebrewSpell(id);
  if (!spell) return;
  showConfirmModal(
    "Удалить своё заклинание?",
    "«" + spell.name + "» исчезнет из\u00a0базы и\u00a0из списков всех персонажей. Отменить нельзя.",
    function() { _deleteCustomSpellConfirmed(spell.id); }
  );
}
function _deleteCustomSpellConfirmed(id) {
  var spell = _findHomebrewSpell(id);
  if (!spell) return;
  var idx = SPELL_DATABASE.indexOf(spell);
  // splice, а не пересборка массива: SPELL_DATABASE держат по ссылке и app-core,
  // и тесты — переприсваивание оставило бы их со старой копией базы.
  if (idx !== -1) SPELL_DATABASE.splice(idx, 1);
  var touched = _purgeCustomSpellFromChars(spell.id);
  if (window.AppLog) AppLog.action("spells", "своё заклинание удалено: " + spell.name, { id: spell.id, chars: touched });
  saveToLocal();
  showToast("Заклинание удалено", "success");
  renderSpellSearch();
  renderMySpells();
}
function closeAddSpellForm() {
const modal = $("add-spell-modal");
if (modal) modal.classList.remove("active");
}
function submitNewSpell() {
const name = $("new-spell-name")?.value?.trim() || "";
const desc = $("new-spell-desc")?.value?.trim() || "";
const higher = $("new-spell-higher")?.value?.trim() || "";
if (!name || !desc) { showToast("Название и\u00a0описание обязательны!", "warn"); return; }
// HB-2: капы длины. maxlength на инпуте не спасает — в textarea его нет, а вставка
// через DevTools/импорт вообще минует разметку.
if (name.length > NEW_SPELL_NAME_MAX) { showToast("Название длиннее " + NEW_SPELL_NAME_MAX + " символов", "warn"); return; }
if (desc.length > NEW_SPELL_DESC_MAX) { showToast("Описание длиннее " + NEW_SPELL_DESC_MAX + " символов", "warn"); return; }
if (higher.length > NEW_SPELL_HIGHER_MAX) { showToast("«На\u00a0больших уровнях» длиннее " + NEW_SPELL_HIGHER_MAX + " символов", "warn"); return; }
// Ни один класс не отмечен → "both": заклинание видно под любым фильтром,
// как книжные без привязки. Блокировать сохранение из-за этого не за что.
var classes = _parseSpellClassList($("new-spell-classes")?.value);
if (!classes.length) classes = ["both"];
var school = $("new-spell-school")?.value || "";
if (NEW_SPELL_SCHOOLS.indexOf(school) === -1) school = "воплощение";
// HB-4: механика собирается ДО payload. Невалидная формула отменяет сохранение
// целиком: записать заклинание с половиной дескриптора хуже, чем не записать —
// каст молча не состоялся бы, а ячейка уже сгорела бы (ровно баг, который чинит фаза).
var mech = _collectHbEffect();
if (!mech.ok) { showToast(mech.error, "warn"); return; }
// HB-3: непустое скрытое поле = режим правки. Если запись за это время исчезла
// (удалили во второй вкладке), молча создать дубль хуже, чем сказать вслух.
var editRaw = $("new-spell-edit-id")?.value || "";
var editing = editRaw ? _findHomebrewSpell(editRaw) : null;
var lostEdit = !!editRaw && !editing;
// Совпадение имени не ломает базу (резолв по id), но в поиске записи неразличимы,
// а resolveSpellEffect (HB-4) уведёт каст по хомбрю-ветке — предупреждаем.
// Саму редактируемую запись из сверки исключаем: иначе сохранение без правки
// имени всегда ругалось бы на «дубль» самого себя.
var isDupName = SPELL_DATABASE.some(function(s) {
  return s && s !== editing && s.name && s.name.toLowerCase() === name.toLowerCase();
});
const payload = {
name: name,
level: parseInt($("new-spell-level")?.value, 10) || 0,
// classes — то, что читают renderSpellSearch/renderMySpells; class остаётся
// для легаси-веток, которые ещё берут одиночное поле.
classes: classes,
class: classes[0],
source: $("new-spell-source")?.value || "PH14",
// HB-1: признак «своё» — отдельное булево. source остаётся PH14/PH24 (редакция,
// под которую написан хомбрю): на нём висят matchesVersion, sourceRu и
// source.toLowerCase() в рендерах.
homebrew: true,
school: school,
time: $("new-spell-time")?.value || "1 действие",
range: $("new-spell-range")?.value || "60 фт",
components: $("new-spell-components")?.value || "V,S",
duration: $("new-spell-duration")?.value || "Мгновенно",
desc: desc,
higherLevel: higher
};
// HB-4: поле пишется, только когда механика выбрана. По его наличию
// resolveSpellEffect решает, идти инлайн-веткой или штатной (таблица по имени),
// поэтому пустой hbEffect у заклинания «без механики» лежать не должен.
if (mech.effect) payload.hbEffect = mech.effect;
if (editing) {
  // Правка по месту, с сохранением id: на него завязаны mySpells, prepared
  // и addSpell/removeSpell. Пересоздание записи осиротило бы все три.
  Object.keys(payload).forEach(function(k) { editing[k] = payload[k]; });
  // Снятая механика обязана ИСЧЕЗНУТЬ: payload её просто не содержит, а копирование
  // по ключам оставило бы прежний hbEffect жить дальше — «выключил урон, сохранил,
  // а он всё ещё бьёт».
  if (!payload.hbEffect) delete editing.hbEffect;
  var touched = _syncCustomSpellAcrossChars(editing);
  if (window.AppLog) AppLog.action("spells", "своё заклинание изменено: " + editing.name, { id: editing.id, chars: touched });
  saveToLocal();
  closeAddSpellForm();
  if (isDupName) showToast("Сохранено, но\u00a0заклинание с\u00a0таким именем уже есть", "warn");
  else showToast("Заклинание обновлено!", "success");
  renderSpellSearch();
  renderMySpells();
  return;
}
// Date.now() один на миллисекунду: два быстрых сохранения подряд (или сохранение
// поверх импортированного хомбрю) дали бы одинаковый id, а addSpell/removeSpell/
// isSpellPrepared резолвят заклинание строго по нему — второе стало бы призраком.
var spTarget = $("new-spell-target") ? $("new-spell-target").value : "";
if (spTarget) {
  payload.id = Date.now();
  var _pkT = PACKS.find(function(p) { return p.id === spTarget; });
  while (_pkT && _pkT.spells.some(function(s) { return s && s.id === payload.id && s.name !== payload.name; })) payload.id++;
  var pr = packAddEntry(spTarget, "spells", payload);
  if (!pr.ok) { showToast(pr.error, "error"); return; }
  closeAddSpellForm();
  showToast("Заклинание сохранено в\u00a0пакет «" + packName(spTarget) + "»", "success");
  renderSpellSearch();
  return;
}
var id = Date.now();
while (SPELL_DATABASE.some(function(s) { return s && s.id === id; })) id++;
payload.id = id;
SPELL_DATABASE.push(payload);
if (window.AppLog) AppLog.action("spells", "своё заклинание создано: " + payload.name, { level: payload.level, school: payload.school, classes: classes.join(",") });
saveToLocal();
closeAddSpellForm();
if (lostEdit) showToast("Исходное заклинание не\u00a0найдено — сохранено как новое", "warn");
else if (isDupName) showToast("Добавлено, но\u00a0заклинание с\u00a0таким именем уже есть", "warn");
else showToast("Заклинание добавлено!", "success");
renderSpellSearch();
}
function renderSpellSearch() {
const search = ($("spell-search-input")?.value || "").toLowerCase();
const level = $("spell-search-level")?.value || "";
const container = $("spell-search-results");
if (!container) return;
if (firstLoadSkeleton("spell", "spell-search-results", 6, "list", renderSpellSearch)) return;
const char = getCurrentChar();
var _fp = _featPickCtx();
_renderFeatPickBar(_fp);
_renderSpellOnlyAdded(char, !!_fp);
_renderSpellPrepAll(char, !!_fp);
if (_fp) { _renderFeatPickList(_fp, search, level, container); return; }
// BUILD-LVL: по умолчанию (без явно выбранного уровня) прячем заклинания выше доступного персонажу уровня.
const maxCastable = _charMaxCastableLevel(char);
const splitVersion = (char && typeof isEditionSplit === "function" && isEditionSplit()) ? _defaultSpellVersion(char) : null;
var addedIds = {};
((char && char.spells && char.spells.mySpells) || []).forEach(function(s) { addedIds[s.id] = 1; });
var _pool = (typeof packSpells === "function") ? SPELL_DATABASE.concat(packSpells(char)) : SPELL_DATABASE;  // ХБП-2
let filtered = _pool.filter(function(spell) {
const matchesSearch = spell.name.toLowerCase().includes(search);
const matchesLevel = level === "" || spell.level.toString() === level;
const matchesVersion = splitVersion ? (spell.homebrew || String(spell.source || "PH14") === splitVersion)
  : (currentSpellVersion === "all" || spell.source === currentSpellVersion);
const spellClasses = Array.isArray(spell.classes) ? spell.classes : [spell.class || "both"];
const matchesClass = currentSpellClass === "all" || spellClasses.includes("both") || spellClasses.includes(currentSpellClass);
const matchesCap = !(level === "" && maxCastable > 0 && spell.level > maxCastable);
const matchesAdded = !spellOnlyAdded || !!addedIds[spell.id];
return matchesSearch && matchesLevel && matchesVersion && matchesClass && matchesCap && matchesAdded;
});
container.innerHTML = "";
var countEl = $("spell-search-count");
if (countEl) countEl.textContent = "Найдено: " + filtered.length;
// PLAY5-7 (PT-571): в списке кругов — только доступные персонажу
var _lvlSel = $("spell-search-level");
if (_lvlSel && _lvlSel.options) Array.prototype.forEach.call(_lvlSel.options, function(o) {
  var v = o.value === "" ? -1 : +o.value;
  o.hidden = maxCastable > 0 && v > maxCastable && o.value !== level;
});
if (filtered.length === 0) {
// PLAY5-7 (PT-684): при пустой выдаче подсказать про фильтр класса
var _hintCls = currentSpellClass !== "all" ? " Включён фильтр класса — выберите «Все» или\u00a0другой класс." : "";
container.innerHTML = '<p style="color:var(--text-dim); text-align:center;">Не\u00a0найдено.' + _hintCls + '</p>';
return;
}

if (!spellOnlyAdded && !search.trim() && level === "" && (currentSpellVersion === "all" || currentSpellVersion === _defaultSpellVersion(char)) && currentSpellClass === "all") {
container.innerHTML = '<p style="color:var(--text-dim); text-align:center; padding: var(--sp-5) 0;">' + dndIcoHtml("search", 20) + ' Введите название или\u00a0выберите класс/уровень</p>';
return;
}

var LIMIT = 80;
var shown = filtered.slice(0, LIMIT);
// PLAY7-2 (PT-802): лимит заговоров виден на кнопке, а не только тостом
var _cFull = null;
if (char && char.spells && !char._wizStep) {
  var _cMx = calcMaxCantrips(char);
  var _cHv = (char.spells.mySpells || []).filter(function(s) { return s && s.level === 0 && !s.grantedBy; }).length;
  if (_cMx !== null && _cHv >= _cMx) _cFull = _cHv + "/" + _cMx;
}
shown.forEach(function(spell) {
const _cLim = !!_cFull && spell.level === 0;
const isAdded = char?.spells?.mySpells && char.spells.mySpells.some(function(s) { return s.id === spell.id; });
const spellClassArr = Array.isArray(spell.classes) ? spell.classes : [spell.class || "both"];
const primaryClass = spellClassArr.length === 1 ? spellClassArr[0] : (spellClassArr.includes(currentSpellClass) ? currentSpellClass : spellClassArr[0]);
const classBadge = "class-" + (primaryClass || "both");
const classText = spellClassArr.length > 1 ? spellClassArr.map(function(c){return getSpellClassIcon(c);}).join("") : getSpellClassIcon(primaryClass);
// HB-1: source может отсутствовать у импортированной записи — без фолбэка
// toLowerCase() роняет весь рендер поиска.
const srcRaw = String(spell.source || "PH14");
var _pkLbl = spell.pack && SOURCE_LABELS["HB:" + spell.pack];
const hbBadge = spell.homebrew ? " <span class=\"source-badge hb-badge\" title=\"" + (_pkLbl ? escapeHtml(_pkLbl.full) : "Ваше заклинание") + "\">" + dndIcoHtml("home", 12) + " " + (_pkLbl ? escapeHtml(_pkLbl.short) : "Своё") + "</span>" : "";
// HB-3: своё заклинание правится и удаляется прямо из базы — карточка поиска
// и есть вид на базу. У книжных кнопок нет: они переживают перезагрузку из
// SPELLS_BASE, и «удаление» выглядело бы как молча откатившееся действие.
var idArg = _spellIdArg(spell.id);
var hbActions = spell.homebrew && !spell.pack
  ?"<button class=\"btn btn-text btn-sm spell-edit-btn\" onclick=\"openAddSpellForm(" + idArg + ")\">" + dndIcoHtml("edit", 13) + " Изменить</button>" +
    "<button class=\"btn btn-danger btn-sm spell-remove-btn\" title=\"Удалить своё заклинание — исчезнет у\u00a0всех персонажей\" onclick=\"deleteCustomSpell(" + idArg + ")\">" + dndIcoHtml("trash", 13) + " Удалить</button>"
  : "";
var div = document.createElement("div");
div.className = "spell-item list-row" + (isAdded ? " spell-added" : "");
div.innerHTML = "<h4>" + highlightMatch(spell.name, search) + " <span class=\"source-badge source-" + srcRaw.toLowerCase().replace(/[^\w-]/g, "") + "\">" + escapeHtml(srcRaw) + "</span>" + hbBadge + " <span class=\"class-badge " + classBadge + "\">" + classText + "</span></h4><div class=\"spell-meta\"><span>" + (spell.level > 0 ? spell.level + " ур." : "Заговор") + "</span><span>" + escapeHtml(spell.time) + "</span><span>" + escapeHtml(spell.range) + "</span><span>" + escapeHtml(spellCompRu(spell.components)) + "</span></div><p>" + escapeHtml(spell.desc) + "</p>" + (spell.higherLevel ? "<p class=\"spell-higher\">" + escapeHtml(spell.higherLevel) + "</p>" : "") + "<div class=\"spell-item-actions\"><button class=\"" + (isAdded ? "secondary spell-added-btn" : (_cLim ? "secondary" : "small")) + "\" onclick=\"" + (isAdded ? "removeSpell(" + idArg + ")" : "addSpell(" + idArg + ")") + "\">" + (isAdded ? "✓ Выбрано" : (_cLim ? "Заговоры " + _cFull + " — лимит" : "+ Добавить")) + "</button>" + hbActions + "</div>";
container.appendChild(div);
});
if (filtered.length > LIMIT) {
var more = document.createElement("p");
more.style.cssText = "text-align:center;color:var(--text-dim);padding:var(--sp-3) 0;";
more.textContent = "Показано " + LIMIT + " из " + filtered.length + " — уточните поиск";
container.appendChild(more);
}
}
// МОБ3-3: в данных компоненты латиницей «V,S,M(…)» — на экран «В, С, М (…)»
function spellCompRu(c) {
  c = String(c || "");
  var i = c.indexOf("("), head = i < 0 ? c : c.slice(0, i), tail = i < 0 ? "" : " " + c.slice(i);
  return head.split(",").map(function(t) { t = t.trim(); return { V: "В", S: "С", M: "М" }[t] || t; }).filter(Boolean).join(", ") + tail;
}
// PLAY7-2 (PT-827): 2014 — мистик берёт заклинания своих двух школ; любой школы — одно с 3 ур.
// и по одному на 8, 14, 20 ур. (PHB стр. 75, 98). В 2024 школ нет. Предупреждение, не блок.
var _THIRD_CASTER_SCHOOLS = { "Мистический ловкач": ["иллюзия", "очарование"], "Мистический рыцарь": ["воплощение", "ограждение"] };
/** Школы мистика 2014: { sub, ok — свои школы, free — сколько можно чужих, off — взятые чужие } или null. */
function _thirdCasterSchools(char) {
  if (!char || char.edition === "2024") return null;
  var list = (Array.isArray(char.classes) && char.classes.length) ? char.classes : [{ class: char.class, level: char.level || 0, subclass: char.subclass }];
  var sub = null, lv = 0;
  for (var i = 0; i < list.length; i++) {
    if (!list[i]) continue;
    if (list[i].class === "Волшебник") return null; // список волшебника и так свой — не различить
    if (_THIRD_CASTER_SCHOOLS[list[i].subclass]) { sub = list[i].subclass; lv = list[i].level || 0; }
  }
  if (!sub) return null;
  var ok = _THIRD_CASTER_SCHOOLS[sub];
  var free = 1 + (lv >= 8 ? 1 : 0) + (lv >= 14 ? 1 : 0) + (lv >= 20 ? 1 : 0);
  var off = ((char.spells && char.spells.mySpells) || []).filter(function(s) {
    return s && s.level > 0 && !s.grantedBy && s.school && ok.indexOf(s.school) === -1;
  });
  return { sub: sub, ok: ok, free: free, off: off };
}
function _thirdCasterSchoolWarn(char, spell) {
  if (!spell || !(spell.level > 0) || spell.grantedBy || !spell.school) return null;
  var t = _thirdCasterSchools(char);
  if (!t || t.ok.indexOf(spell.school) !== -1) return null;
  var ok = t.ok, free = t.free, off = t.off.filter(function(s) { return s.id !== spell.id; }).length;
  if (off < free) return null;
  return "«" + spell.name + "» — школа «" + spell.school + "». " + t.sub + " изучает заклинания школ «" + ok[0] + "» и «" + ok[1] + "»; любой школы — " + free + " (за 3, 8, 14, 20\u00a0ур.), уже взято " + off;
}
// Жрец, друид, паладин и следопыт готовят из всего списка класса: добавить такое заклинание —
// это подготовка (игровое), а не новое известное заклинание.
function _spellAddIsPrep(char, spell) {
  if (!(spell.level > 0) || spell.level > _charMaxCastableLevel(char)) return false;
  var sc = Array.isArray(spell.classes) ? spell.classes : [spell.class || "both"];
  return _prepEntries(char).some(function(e) {
    if (["Жрец", "Друид", "Паладин", "Следопыт", "Изобретатель"].indexOf(e.cls) === -1) return false;
    return sc.indexOf("both") !== -1 || sc.indexOf(edData(char).CLASS_SPELL_LIST_KEY[e.cls]) !== -1;
  });
}
function addSpell(spellId) {
const char = getCurrentChar();
if (!char) return;
var spell = SPELL_DATABASE.find(function(s) { return s.id === spellId; });
if (!spell && typeof packSpells === "function") spell = packSpells(char).find(function(s) { return s.id === spellId; });  // ХБП-2
if (!spell) return;
if (!_spellAddIsPrep(char, spell) && sheetLockGuard()) return;
if (!char.spells.mySpells) char.spells.mySpells = [];
if (!char.spells.mySpells.some(function(s) { return s.id === spellId; })) {
if (char._wizStep && typeof creatorSpellRoom === "function" && !creatorSpellRoom(char, spell)) return; // мастер: лимиты класса
if (!char._wizStep && spell.level === 0) {
  var _cMax = calcMaxCantrips(char);
  var _cHave = char.spells.mySpells.filter(function(s) { return s && s.level === 0 && !s.grantedBy; }).length;
  if (_cMax !== null && _cHave >= _cMax) { showToast("Достигнут лимит заговоров (" + _cMax + ")", "warn"); return; }
}
char.spells.mySpells.push(spell);
if (spell.pack && typeof _charPacksStamp === "function") _charPacksStamp(char);  // ХБП-4
// PLAY5-7 (PT-473): чужой список — предупреждение (Тайны магии и т. п. разрешают), не блок
var _ownCls = (typeof _charSpellClassKey === "function") ? _charSpellClassKey(char) : null;
var _spCls = Array.isArray(spell.classes) ? spell.classes : [spell.class || "both"];
if (_ownCls && !spell.homebrew && _spCls.indexOf("both") === -1 && _spCls.indexOf(_ownCls) === -1 && !char._wizStep) showToast("«" + spell.name + "» не из списка вашего класса — берите, только если умение это позволяет", "warn");
// PLAY5-7 (PT-546, 516, 531, 558, 667): в мастере выбранное сразу подготавливается, пока есть место
if (char._wizStep && spellNeedsPrep(char, spell) && typeof _crSpellRow === "function") {
  var _pr = _crSpellRow(char, "prepared");
  if (!Array.isArray(char.spells.prepared)) char.spells.prepared = [];
  if (_pr && _pr.have < _pr.need && char.spells.prepared.indexOf(spell.id) === -1) char.spells.prepared.push(spell.id);
}
var _schW = _thirdCasterSchoolWarn(char, spell);
if (_schW) showToast(_schW, "warn");
// E24-2: запись другой редакции — предупреждение, не блок (смешанные гримуары штатны).
if (spell.source === "PH14" && char.edition === "2024") showToast("Это версия 2014 — у\u00a0персонажа редакция 2024", "warn");
if (window.AppLog) AppLog.action("spells", "заклинание добавлено: " + spell.name, { id: spell.id, level: spell.level });
// PLAY3-5 (PT-350, 321): добавление ≠ подготовка
if (!char._wizStep && spellNeedsPrep(char, spell)) showToast("«" + spell.name + "» добавлено. Чтобы накладывать — нажмите «Подготовить»", "info");
saveToLocal();
renderSpellSearch();
renderMySpells();
}
}
function removeSpell(spellId) {
if (sheetLockGuard()) return;
const char = getCurrentChar();
if (!char) return;
if (!char.spells.mySpells) return;
var _rm = char.spells.mySpells.find(function(s) { return s.id === spellId; });
if (_rm && _rm.grantedBy && String(_rm.grantedBy).indexOf("Черта · ") === 0) { showToast("Заклинание даёт " + _rm.grantedBy + " — меняется в\u00a0выборе заклинаний черты", "info"); return; }
if (_rm && _rm.grantedBy) { showToast("Заклинание даёт " + _rm.grantedBy + " — снимается сменой вида или\u00a0его выбора", "info"); return; }
char.spells.mySpells = char.spells.mySpells.filter(function(s) { return s.id !== spellId; });
if (Array.isArray(char.spells.prepared)) char.spells.prepared = char.spells.prepared.filter(function(id) { return id !== spellId; });
if (window.AppLog) AppLog.action("spells", "заклинание удалено" + (_rm ? ": " + _rm.name : ""), { id: spellId });
saveToLocal();
renderSpellSearch();
renderMySpells();
}
function toggleSpellCard(header) {
  var card = header.closest(".my-spell-item");
  if (!card) return;
  card.classList.toggle("expanded");
}
function renderMySpells() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
syncSubclassSpells(char);
const container = $("my-spells-list");
if (!container) return;
renderPrepCounter();
if (typeof renderQuickDock === "function") renderQuickDock();
if (!char.spells.mySpells || char.spells.mySpells.length === 0) {
container.innerHTML = '<p style="color:var(--text-dim); text-align:center; padding: var(--sp-5) 0;">' + dndIcoHtml("inbox", 22) + ' Нет заклинаний — найдите в поле выше или откройте «Каталог»</p>';
return;
}
// CAST-6: живые экземпляры каста по имени заклинания — бейдж «Активно · ⏳N рд»
var activeCast = {};
(char.activeSpellEffects || []).forEach(function(inst) { activeCast[inst.spellName] = inst; });
var alwaysPrep = _subclassSpellNames(char);
const byLevel = {};
char.spells.mySpells.forEach(function(spell) {
const lvl = spell.level;
if (!byLevel[lvl]) byLevel[lvl] = [];
byLevel[lvl].push(spell);
});
container.innerHTML = "";
Object.keys(byLevel).sort(function(a,b){return a-b;}).forEach(function(level) {
const levelTitle = level == 0 ? "Заговоры" : "Заклинания " + level + " ур.";
const count = byLevel[level].length;
const groupDiv = document.createElement("div");
groupDiv.className = "spell-level-group";
groupDiv.innerHTML = '<div class="spell-group-header"><span class="spell-group-title">' + escapeHtml(levelTitle) + '</span><span class="spell-group-count">' + count + '</span></div>';
container.appendChild(groupDiv);
byLevel[level].forEach(function(spell, _idx) {
const spellClassArr2 = Array.isArray(spell.classes) ? spell.classes : [spell.class || "both"];
// Больше 4 классов не влезают на телефоне и вытесняют название — первые 3 + счётчик «+N».
// Полный список имён — в строке таксономии раскрытой карточки.
var classIcons;
if (spellClassArr2.length > 4) {
  classIcons = spellClassArr2.slice(0, 3).map(function(c){ return getSpellClassIcon(c); }).join("") +
    '<span class="class-icons-more">+' + (spellClassArr2.length - 3) + '</span>';
} else {
  classIcons = spellClassArr2.map(function(c){ return getSpellClassIcon(c); }).join("");
}
const srcRaw = String(spell.source || "PH14"); // HB-1: у импортированной записи source может отсутствовать
const sourceClass = "source-" + srcRaw.toLowerCase().replace(/[^\w-]/g, "");
const isForeignEd = !spell.homebrew && typeof isEditionSplit === "function" && isEditionSplit() && srcRaw !== _defaultSpellVersion(char);
const schoolName = spell.school || "";
// Подписи для новичков: школа/классы/источник текстом в раскрытой карточке.
var classNamesRu = spellClassArr2.map(function(c){
  return (typeof SPELL_CLASS_RU !== "undefined" && SPELL_CLASS_RU[c]) || c;
}).join(", ");
var schoolRu = schoolName ? schoolName.charAt(0).toUpperCase() + schoolName.slice(1) : "";
var sourceRu = srcRaw === "PH14" ? "Книга игрока 2014" : (srcRaw === "PH24" ? "Книга игрока 2024" : srcRaw);
// STYLE-8b3: компоненты и длительность переехали сюда из свёрнутой строки —
// в ней они переносили признаки на вторую линию, а место рядом заняло
// действие «Использовать». Ничего не потеряно: раскрытие показывает всё.
var taxonomyLine = '<div class="spell-card-taxonomy">' +
  (schoolRu ? '<span>' + dndIcoHtml("grad", 12) + ' Школа: <b>' + escapeHtml(schoolRu) + '</b></span>' : '') +
  (spell.components ? '<span>' + dndIcoHtml("flask", 12) + ' Компоненты: <b>' + escapeHtml(spellCompRu(spell.components)) + '</b></span>' : '') +
  (spell.duration ? '<span>⏱ Длительность: <b>' + escapeHtml(spell.duration) + '</b></span>' : '') +
  '<span>' + dndIcoHtml("user", 12) + ' Классы: <b>' + escapeHtml(classNamesRu) + '</b></span>' +
  (sourceRu ? '<span>' + dndIcoHtml("book", 12) + ' <b>' + escapeHtml(sourceRu) + '</b></span>' : '') +
  '</div>';
var isRitual = !!(spell.time && spell.time.includes("(ритуал)"));
var canCastRitual = isRitual && canCastAsRitual(char, spell);
var isFamiliarSpell = /фамильяр/i.test(spell.name || "");
// STYLE-8b3: признаки — текст через точку (её ставит CSS). Школа идёт первой
// и красится цветом своей школы — это ДАННЫЕ, ровно как категория вещи в
// «Сумке», а не украшение.
var metaParts = [];
if (schoolRu) metaParts.push('<span class="spell-meta-school">' + escapeHtml(schoolRu.toLowerCase()) + '</span>');
if (spell.time) metaParts.push('<span>' + escapeHtml(spell.time) + '</span>');
if (spell.range) metaParts.push('<span>' + escapeHtml(spell.range) + '</span>');
if (spell.grantedBy) metaParts.push('<span>' + escapeHtml(spell.grantedBy) + '</span>'); // E24-4: источник — вид
if (_spellMasteryFree(char, spell)) metaParts.push('<span>без\u00a0ячейки</span>'); // PLAY5-3
var _sigId = _signatureResId(char, spell);
if (_sigId) metaParts.push('<span>' + ((char.resources && char.resources[_sigId]) ? 'раз за\u00a0отдых · потрачено' : 'раз за\u00a0отдых без\u00a0ячейки') + '</span>');
var _ffId = rulesFeatFreeResId(spell);
if (_ffId && (spell.level || 0) > 0) metaParts.push('<span>' + ((char.resources && char.resources[_ffId]) ? '1/день без\u00a0ячейки · потрачено' : '1/день без\u00a0ячейки') + '</span>'); // FSP-2
var prepClass = isPrepClass(char);
var prepared = isSpellPrepared(char, spell.id);
var isCantrip = spell.level === 0;
var needsPrep = prepClass && spellNeedsPrep(char, spell);
if (prepClass && !isCantrip && !spell.grantedBy && alwaysPrep[spell.name]) metaParts.push('<span>всегда подготовлено</span>'); // AUD-5 (L9)
var cardClass = "my-spell-item";
if (prepClass && !isCantrip && !prepared) cardClass += " spell-unprepared";
var card = document.createElement("div");
card.className = cardClass + " rise";
card.style.setProperty("--i", Math.min(_idx, 10)); // Дымка v5: stagger-появление
card.dataset.spellId = spell.id;
card.dataset.spellName = spell.name; // CAST-6: ключ для updateSpellActiveBadges
// STYLE-8b3: слаг школы красит ромб строки (см. #tab-spells .my-spell-item в
// конце style.css). Токены --school-* уже есть во всех трёх темах.
card.dataset.school = getSchoolSlug(schoolName) || '';
// Главное действие видно в свёрнутой строке — иначе новый игрок его не найдёт.
// У неподготовленного заклинания главное другое: сначала подготовить.
var _leadHtml = (prepClass && !isCantrip && !prepared)
  ? '<button class="btn btn-secondary btn-sm spell-lead-btn spell-lead-prep" onclick="event.stopPropagation();toggleSpellPrepared(' + _spellIdArg(spell.id) + ')">Подготовить</button>'
  : '<button class="btn btn-secondary btn-sm spell-lead-btn" onclick="event.stopPropagation();castSpell(' + _spellIdArg(spell.id) + ')">Использовать</button>';
card.innerHTML =
  '<div class="spell-card-header" onclick="toggleSpellCard(this)">' +
    '<div class="spell-card-title">' +
      '<span class="spell-card-arrow" aria-hidden="true"></span>' +
      '<span class="spell-card-name">' + escapeHtml(spell.name) + '</span>' +
      (isRitual ? '<span class="ritual-badge" title="Ритуал"><span class="ritual-badge-text">· ритуал</span></span>' : '') +
      (isForeignEd ? '<span class="spell-foreign-ed">· редакция ' + escapeHtml(srcRaw) + '</span>' : '') +
      (activeCast[spell.name] ? _spellActiveBadgeHtml(activeCast[spell.name]) : '') +
    '</div>' +
    '<div class="spell-card-badges">' +
      '<span class="source-badge ' + sourceClass + (isForeignEd ? ' source-foreign" title="Другая редакция — у\u00a0персонажа ' + (char.edition === "2024" ? "2024" : "2014") : '') + '">' + escapeHtml(srcRaw) + '</span>' +
      (spell.homebrew ? '<span class="source-badge hb-badge" title="Ваше заклинание">' + dndIcoHtml("home", 12) + ' Своё</span>' : '') +
      (schoolName ? '<span class="school-badge school-' + getSchoolSlug(schoolName) + '">' + getSchoolIcon(schoolName) + '<span class="school-badge-text">' + escapeHtml(schoolName) + '</span></span>' : '') +
      '<span class="class-icons-row">' + classIcons + '</span>' +
    '</div>' +
    _leadHtml +
  '</div>' +
  '<div class="spell-card-meta">' + metaParts.join("") + '</div>' +
  '<div class="spell-card-body">' +
    taxonomyLine +
    (spell.desc ? '<div class="spell-full-desc">' + escapeHtml(spell.desc) + '</div>' : '') +
    (spell.higherLevel ? '<div class="spell-higher">' + dndIcoHtml("trend", 13) + ' На\u00a0больших уровнях: ' + escapeHtml(spell.higherLevel) + '</div>' : '') +
    '<div class="spell-card-actions">' +
    // HB-3: id через _spellIdArg — у легаси-импорта он бывает строкой, и «голая»
    // подстановка давала битый идентификатор в onclick (кнопка роняла SyntaxError).
    // «Использовать» переехало в саму строку (_leadHtml), здесь его больше нет —
    // две одинаковые кнопки на карточке читались бы как разные действия.

    (spell.duration && spell.duration.toLowerCase().includes('концентрац') ? '<button class="btn btn-secondary btn-sm spell-conc-btn" onclick="setConcentration(this.dataset.name)" data-name="' + escapeHtml(spell.name) + '">' + dndIcoHtml("focus", 13) + ' Концентрация</button>' : '') +
    (canCastRitual ? '<button class="btn btn-secondary btn-sm spell-ritual-btn" onclick="castRitual(\'' + escapeHtml(spell.name).replace(/'/g,"&#39;") + '\', ' + rulesRitualMinutes(spell.time) + ')">' + dndIcoHtml("history", 13) + ' Ритуал</button>' : '') +
    (needsPrep ? '<button class="btn btn-secondary btn-sm spell-prep-btn' + (prepared ? ' spell-prep-active' : '') + '" onclick="toggleSpellPrepared(' + _spellIdArg(spell.id) + ')">' + (prepared ? 'Снять подготовку' : '○ Подготовить') + '</button>' : '') +
    (isFamiliarSpell ? '<button class="btn btn-secondary btn-sm spell-summon-btn" onclick="summonFamiliar()">' + dndIcoHtml("wolf", 13) + ' Призвать фамильяра</button>' : '') +
    // HB-3: правка своего заклинания прямо из списка. Удаления из базы здесь нет
    // намеренно — рядом уже стоит «🗑 Удалить», и две корзины с разным смыслом
    // на одной карточке читаются как одна. Удаление насовсем живёт в поиске.
    (typeof _qsBtnHtml === "function" ? _qsBtnHtml(char, "spell", spell.id, '\'spell\',' + _spellIdArg(spell.id) + ',null') : '') +
    (spell.homebrew ? '<button class="btn btn-text btn-sm spell-edit-btn" onclick="openAddSpellForm(' + _spellIdArg(spell.id) + ')">' + dndIcoHtml("edit", 13) + ' Изменить</button>' : '') +
    '<button class="btn btn-danger btn-sm spell-remove-btn" title="Убрать из\u00a0списка персонажа" onclick="removeSpell(' + _spellIdArg(spell.id) + ')">' + dndIcoHtml("trash", 13) + ' Удалить</button>' +
    '</div>' +
  '</div>';
groupDiv.appendChild(card);
});
});
}
// CAST-6: бейдж «Активно · ⏳N рд» в заголовке карточки заклинания с живым
// экземпляром каста (char.activeSpellEffects). Полный рендер списка ставит
// бейджи сам (activeCast в renderMySpells); точечные изменения — каст, снятие,
// тик раундов — обновляет updateSpellActiveBadges НА МЕСТЕ, не перерисовывая
// список (раскрытая карточка не схлопывается под пальцами).
// CAST-8a: выбранный вариант каста (inst.variantName) — между «Активно» и остатком.
function _spellActiveBadgeText(inst) {
  return "✨ Активно" + (inst.variantName ? " · " + inst.variantName : "") +
    (inst.roundsLeft != null ? " · ⏳" + inst.roundsLeft + " рд" : "");
}
function _spellActiveBadgeHtml(inst) {
  return '<span class="spell-active-badge">' + escapeHtml(_spellActiveBadgeText(inst)) + '</span>';
}
function updateSpellActiveBadges() {
  var container = $("my-spells-list");
  if (!container || typeof container.querySelectorAll !== "function") return;
  var char = (typeof currentId !== "undefined" && currentId) ? getCurrentChar() : null;
  var activeCast = {};
  ((char && char.activeSpellEffects) || []).forEach(function(inst) { activeCast[inst.spellName] = inst; });
  Array.prototype.forEach.call(container.querySelectorAll(".my-spell-item"), function(card) {
    var inst = activeCast[card.dataset ? card.dataset.spellName : null];
    var badge = card.querySelector(".spell-active-badge");
    if (!inst) { if (badge) badge.remove(); return; }
    if (badge) { badge.textContent = _spellActiveBadgeText(inst); return; }
    var title = card.querySelector(".spell-card-title");
    if (title) title.insertAdjacentHTML("beforeend", _spellActiveBadgeHtml(inst));
  });
  // Плавающий чип активных эффектов ловит каст/снятие/тик через этот же вызов.
  if (typeof renderActiveEffectsFab === "function") renderActiveEffectsFab();
}
// ── Подготовка заклинаний ────────────────────────────────────
// E24-2: таблица prepared-классов по редакции персонажа. 2014 — 4 класса с формулой
// «мод + уровень» / «мод + ½ уровня»; 2024 — все 8 заклинателей, лимит и число
// заговоров из таблицы класса (массивы prepared/cantrips, индекс = уровень − 1).
// AUD-5 (R14): готовящие классы персонажа — каждый со своим уровнем В КЛАССЕ
// (PHB: «уровень жреца», не сумма уровней). 2014: паладин 1 ур. ещё не заклинатель.
function _prepEntries(char) {
  var out = [];
  if (!char) return out;
  var table = (typeof edData === "function") ? edData(char).SPELL_PREP_CLASSES : SPELL_PREP_CLASSES;
  var list = (Array.isArray(char.classes) && char.classes.length) ? char.classes
    : (char.class ? [{ class: char.class, level: char.level, subclass: char.subclass }] : []);
  list.forEach(function(c) {
    if (!c || !c.class || !table) return;
    var key = table[c.class] ? c.class : (c.subclass && table[c.subclass] ? c.subclass : null);
    if (!key) return;
    var lv = Math.max(1, Math.min(20, c.level || char.level || 1));
    if (char.edition !== "2024" && edData(char).CASTER_TYPE[c.class] === "half" && lv < 2) return;
    if (key !== c.class && lv < 3) return;
    out.push({ cls: key, level: lv, prep: table[key] });
  });
  return out;
}

function _spellPrepEntry(char) {
  var e = _prepEntries(char);
  return e.length ? e[0].prep : null;
}

function _prepLimit(char, e) {
  var prep = e.prep, level = e.level;
  if (prep.prepared) return prep.prepared[level - 1];
  var statKey = prep.stat; // "wis", "cha", "int"
  var statVal = char.stats ? rulesStat(char, statKey) : 10;
  var mod = Math.floor((statVal - 10) / 2);
  var max;
  if (prep.formula === "mod+halfLevel") {
    max = mod + Math.floor(level / 2);
  } else {
    max = mod + level;
  }
  return Math.max(1, max);
}

// Мультикласс: сумма лимитов готовящих классов (упрощение — класс-источник заклинания не хранится).
function calcMaxPrepared(char) {
  var e = _prepEntries(char);
  if (!e.length) return null;
  return e.reduce(function(sum, x) { return sum + _prepLimit(char, x); }, 0);
}

// AUD-9 (C38): сумма по таблице класса PHB 2014 для всех классов персонажа; null — ни один класс не в таблице.
function _known2014(char, table, key) {
  if (!char || char.edition === "2024" || !table) return null;
  var list = (Array.isArray(char.classes) && char.classes.length) ? char.classes
    : (char.class ? [{ class: char.class, level: char.level, subclass: char.subclass }] : []);
  var sum = null;
  list.forEach(function(c) {
    var own = key && c && edData(char).CLASS_KNOWN && edData(char).CLASS_KNOWN[c.class];  // ХБП-10б: класс пакета
    var row = c ? (table[c.class] || (c.subclass ? table[c.subclass] : null) || (own && own[key])) : null;
    if (!row) return;
    var lv = Math.max(1, Math.min(20, c.level || char.level || 1));
    sum = (sum || 0) + row[lv - 1];
  });
  return sum;
}

// Лимит известных заклинаний 2014 (бард, чародей, колдун, следопыт); 2024 — null.
function calcMaxKnownSpells(char) {
  return (typeof SPELLS_KNOWN_2014 !== "undefined") ? _known2014(char, SPELLS_KNOWN_2014, "spells") : null;
}

// Известные заклинания 1+ уровня. Таинственный арканум (6–9 ур., по одному на 11/13/15/17 ур.
// колдуна) в лимит не входит: из счёта вычитается до стольких заклинаний 6+ уровня (PHB стр. 108).
function _knownSpellCount(char) {
  var wl = (typeof charClassLevel === "function") ? charClassLevel(char, "Колдун")
    : (char.class === "Колдун" ? char.level : 0);
  var arcana = [11, 13, 15, 17].filter(function(l) { return (wl || 0) >= l; }).length;
  var all = (char.spells.mySpells || []).filter(function(s) { return s && (s.level || 0) > 0 && !s.grantedBy; });
  var high = all.filter(function(s) { return s.level >= 6; }).length;
  return all.length - Math.min(high, arcana);
}

// Лимит известных заговоров по таблице класса (2024 — SPELL_PREP_2024, 2014 — CANTRIPS_KNOWN_2014).
function calcMaxCantrips(char) {
  if (char && char.edition !== "2024") {
    var base = (typeof CANTRIPS_KNOWN_2014 !== "undefined") ? _known2014(char, CANTRIPS_KNOWN_2014, "cantrips") : null;
    if (base === null) return null;
    // 2014: бонусный заговор подкласса вне лимита — Послушник природы (PHB стр. 63),
    // Дополнительный заговор круга земли (стр. 68), Улучшенная малая иллюзия (стр. 116)
    var bonus = { "Домен природы": ["Жрец", 1], "Круг земли": ["Друид", 2], "Школа иллюзии": ["Волшебник", 2] };
    var cl = (Array.isArray(char.classes) && char.classes.length) ? char.classes
      : [{ class: char.class, level: char.level, subclass: char.subclass }];
    cl.forEach(function(c) {
      var b = c && bonus[c.subclass];
      if (b && c.class === b[0] && (c.level || char.level || 1) >= b[1]) base++;
    });
    return base;
  }
  var e = _prepEntries(char).filter(function(x) { return x.prep.cantrips; });
  if (!e.length) return null;
  var extra = 0;
  if (char.classChoices && char.edition === "2024") {
    // 2024: Чудотворец (Жрец) и Заклинатель (Друид) — ещё 1 заговор
    if (charClassLevel(char, "Жрец") && (char.classChoices["Жрец"] || {})["divine-order"] === "thaumaturge") extra++;
    if (charClassLevel(char, "Друид") && (char.classChoices["Друид"] || {})["primal-order"] === "magician") extra++;
  }
  return extra + e.reduce(function(sum, x) { return sum + x.prep.cantrips[x.level - 1]; }, 0);
}

function isPrepClass(char) {
  return _prepEntries(char).length > 0;
}

// AUD-5 (L9): открытые по уровню класса заклинания подкласса (домен, клятва, круг,
// покровитель) — всегда подготовлены и в лимит не входят (PHB стр. 58, 85, 108).
function _subclassSpellNames(char) {
  var out = {};
  if (!char || typeof edData !== "function") return out;
  var list = (Array.isArray(char.classes) && char.classes.length) ? char.classes
    : [{ class: char.class, level: char.level, subclass: char.subclass }];
  var prepTable = edData(char).SPELL_PREP_CLASSES || {};
  list.forEach(function(c) {
    // Покровитель колдуна 2014 лишь расширяет список (PHB стр. 109) — не «подготовлено»
    if (!c || !c.subclass || !prepTable[c.class]) return;
    // PLAY5-3 (PT-504): Фирменные заклинания, в 2024 и Мастерство заклинателя
    if (c.class === "Волшебник" && (c.level || 1) >= 18) {
      var wp = (char.classChoices && char.classChoices[c.class]) || {};
      if (char.edition === "2024") [wp["spell-mastery-1"], wp["spell-mastery-2"]].forEach(function(n) { if (n) out[n] = true; });
      if ((c.level || 1) >= 20) [wp["signature-1"], wp["signature-2"]].forEach(function(n) { if (n) out[n] = true; });
    }
    // Домен света 2014: дополнительный заговор «Свет» вне лимита заговоров (PHB стр. 63)
    if (c.subclass === "Домен света" && char.edition !== "2024") out["Свет"] = true;
    var def = edData(char).SUBCLASS_RESOURCES[c.subclass];
    var ss = def && def.passive && def.passive.subclassSpells;
    if (!ss || !ss.byLevel) return;
    Object.keys(ss.byLevel).forEach(function(k) {
      if ((c.level || 1) < Number(k)) return;
      ss.byLevel[k].forEach(function(n) { out[String(n).replace(/\s*\([^)]*\)\s*$/, "")] = true; });
    });
    // DOP-1: «Мастерство магии» Домена магии (SCAG) — выбранные заклинания 6–9 уровня тоже заклинания домена
    if (c.subclass === "Домен магии" && (c.level || 1) >= 17) {
      var picks = (char.classChoices && char.classChoices[c.class]) || {};
      [6, 7, 8, 9].forEach(function(l) { if (picks["arcane-mastery-" + l]) out[picks["arcane-mastery-" + l]] = true; });
    }
  });
  return out;
}

// PLAY3-5 (PT-312): открытые заклинания подкласса — в «Мои заклинания» копией с меткой
// grantedBy «Подкласс · …» (вне лимитов), снимаются при смене подкласса/уровня.
function syncSubclassSpells(char) {
  if (!char || !char.spells || typeof SPELL_DATABASE === "undefined") return false;
  if (!Array.isArray(char.spells.mySpells)) char.spells.mySpells = [];
  var want = Object.keys(_subclassSpellNames(char));
  var subs = ((Array.isArray(char.classes) && char.classes.length) ? char.classes : [{ subclass: char.subclass }])
    .map(function(c) { return c && c.subclass; }).filter(Boolean).join(", ");
  var label = "Подкласс · " + subs;
  var before = char.spells.mySpells.length, reverted = false;
  char.spells.mySpells.forEach(function(s) {
    // своё заклинание, ставшее заклинанием подкласса, при снятии подкласса возвращается в свои
    if (s && s.ownPick && s.grantedBy && !(s.grantedBy === label && want.indexOf(s.name) !== -1)) {
      delete s.grantedBy; delete s.ownPick; reverted = true;
    }
  });
  char.spells.mySpells = char.spells.mySpells.filter(function(s) {
    return !s.grantedBy || String(s.grantedBy).indexOf("Подкласс · ") !== 0 || (s.grantedBy === label && want.indexOf(s.name) !== -1);
  });
  var changed = reverted || char.spells.mySpells.length !== before;
  var src = char.edition === "2024" ? "PH24" : "PH14";
  want.forEach(function(name) {
    var own = char.spells.mySpells.filter(function(s) { return s.name === name; })[0];
    if (own) {
      // выбранное заранее заклинание домена переходит в «открытые подклассом»: не занимает слот лимита
      if (!own.grantedBy) {
        own.grantedBy = label; own.ownPick = true;
        if (Array.isArray(char.spells.prepared)) char.spells.prepared = char.spells.prepared.filter(function(id) { return id !== own.id; });
        changed = true;
      }
      return;
    }
    var db = SPELL_DATABASE.find(function(s) { return s.name === name && s.source === src; }) ||
             SPELL_DATABASE.find(function(s) { return s.name === name; });
    if (!db) return;
    char.spells.mySpells.push(Object.assign({}, db, { grantedBy: label }));
    changed = true;
  });
  if (changed) saveToLocal();
  return changed;
}

// Нужна ли заклинанию подготовка. У мультикласса со «знающим» классом (бард, чародей,
// колдун…) заклинание из его списка считается известным, а не подготовленным.
function spellNeedsPrep(char, spell) {
  if (!spell || (spell.level || 0) === 0 || spell.grantedBy) return false;
  if (!isPrepClass(char)) return false;
  if (_subclassSpellNames(char)[spell.name]) return false;
  var table = edData(char).SPELL_PREP_CLASSES || {};
  // Мистики (1/3) исключены: их список — волшебника, иначе волшебник терял бы подготовку.
  var known = charCasterLevel(char).casters.filter(function(c) { return !table[c.cls] && c.type !== "third"; })
    .map(function(c) { return edData(char).CLASS_SPELL_LIST_KEY[c.cls]; });
  if (known.length) {
    var sc = Array.isArray(spell.classes) ? spell.classes : null;
    if (!sc || sc.indexOf("both") !== -1) return false;
    for (var i = 0; i < known.length; i++) if (sc.indexOf(known[i]) !== -1) return false;
  }
  return true;
}

function _preparedCount(char) {
  return (char.spells.prepared || []).filter(function(id) {
    var sp = (char.spells.mySpells || []).find(function(s){ return s.id === id; });
    return sp && spellNeedsPrep(char, sp);
  }).length;
}

// РОСТ-4: выбор набора для карточек; fromHome — экран «Данные» (открытый герой, иначе последний правленый)
function openSpellCardsMenu(fromHome) {
  var char = (typeof getCurrentChar === "function") ? getCurrentChar() : null;
  if (!char && fromHome && typeof getLastCharacter === "function") char = getLastCharacter();
  if (!char) { if (typeof showToast === "function") showToast("Нет персонажа для\u00a0печати", "error"); return; }
  if (typeof window.exportSpellCardsPDF !== "function") { if (typeof showToast === "function") showToast("PDF-модуль недоступен", "error"); return; }
  var id = JSON.stringify(char.id).replace(/"/g, "&quot;");
  var ink = false;
  try { ink = localStorage.getItem("dnd_cards_ink") === "1"; } catch (e) {}
  openMobSheet("Карточки заклинаний · " + (char.name || "персонаж"), mobSheetActs([
    ["Подготовленные и заговоры", "exportSpellCardsPDF('prepared'," + id + ")"],
    ["Все известные", "exportSpellCardsPDF('all'," + id + ")"]
  ]) + '<label class="mob-sheet-row list-row mob-sheet-check"><input type="checkbox"' + (ink ? " checked" : "") +
    ' onchange="try{localStorage.setItem(\'dnd_cards_ink\',this.checked?\'1\':\'0\')}catch(e){}"><span>Экономить чернила (без\u00a0цветных шапок)</span></label>');
}

function isSpellPrepared(char, spellId) {
  if (!isPrepClass(char)) return true; // для не-prep классов все заклинания "подготовлены"
  // E24-4: заклинания от вида всегда подготовлены и в лимит не входят
  var _gr = char.spells.mySpells && char.spells.mySpells.find(function(s){ return s.id === spellId; });
  if (_gr && _gr.grantedBy) return true;
  if (_gr && (_gr.level || 0) > 0 && !spellNeedsPrep(char, _gr)) return true;
  if (!char.spells.prepared) char.spells.prepared = [];
  return char.spells.prepared.includes(spellId);
}

function toggleSpellPrepared(spellId) {
  const char = getCurrentChar();
  if (!char) return;
  if (!char.spells.prepared) char.spells.prepared = [];
  var idx = char.spells.prepared.indexOf(spellId);
  if (idx >= 0) {
    char.spells.prepared.splice(idx, 1);
  } else {
    var max = calcMaxPrepared(char);
    var nonCantripPrepared = _preparedCount(char);
    if (max !== null && nonCantripPrepared >= max) {
      if (window.AppLog) AppLog.warn("spells", "лимит подготовленных заклинаний (" + max + ")");
      showToast("Достигнут лимит подготовленных заклинаний (" + max + ")", "warn");
      return;
    }
    char.spells.prepared.push(spellId);
  }
  if (window.AppLog) {
    var _sp = char.spells.mySpells && char.spells.mySpells.find(function(s){ return s.id === spellId; });
    AppLog.action("spells", (idx >= 0 ? "подготовка снята: " : "подготовлено: ") + (_sp ? _sp.name : spellId));
  }
  saveToLocal();
  renderMySpells();
  renderPrepCounter();
}

function _prepCls(have, max) { return have > max ? " prep-over" : have >= max ? " prep-full" : ""; }
function _prepOver(have, max) { return have > max ? '<span class="prep-hint prep-over">лишних: ' + (have - max) + '</span>' : ""; }

function renderPrepCounter() {
  const char = getCurrentChar();
  _renderSpellPrepAll(char, !!_featPickCtx()); // PLAY7-2 (PT-819): подпись кнопки за счётчиком
  const el = $("prep-counter");
  if (!el) return;
  var cantripMax = char ? calcMaxCantrips(char) : null;
  // МОБ3-3: заговоры — равноправный счётчик, а не приписка в скобках
  var cantripHtml = "";
  if (cantripMax !== null) {
    var cantripHave = (char.spells.mySpells || []).filter(function(s) { return s && s.level === 0 && !s.grantedBy; }).length;
    cantripHtml = '<span class="prep-label">· Заговоры:</span><span class="prep-frac"><span class="prep-count' + _prepCls(cantripHave, cantripMax) + '">' + cantripHave + '</span><span class="prep-sep">/</span><span class="prep-max">' + cantripMax + '</span></span>' + _prepOver(cantripHave, cantripMax) + '';
  }
  if (!char || !isPrepClass(char)) {
    // AUD-9 (C38): «знающие» классы 2014 — счётчик известных заклинаний по таблице класса
    var kMax = char ? calcMaxKnownSpells(char) : null;
    var kHave = kMax !== null ? _knownSpellCount(char) : 0;
    if (kMax === null || (!kMax && !kHave)) {
      el.style.display = "none";
      return;
    }
    el.style.display = "";
    el.innerHTML = '<span class="prep-icon">' + dndIcoHtml("sheet", 13) + '</span><span class="prep-label">Известно:</span><span class="prep-frac"><span class="prep-count' + _prepCls(kHave, kMax) + '">' + kHave + '</span><span class="prep-sep">/</span><span class="prep-max">' + kMax + '</span></span>' + _prepOver(kHave, kMax) + '' + cantripHtml;
    return;
  }
  if (!char.spells.prepared) char.spells.prepared = [];
  var max = calcMaxPrepared(char);
  // Считаем только не-заговоры
  var prepCount = _preparedCount(char);
  var prep = _spellPrepEntry(char);
  var _pe = _prepEntries(char);
  var statName = { wis: "МУД", cha: "ХАР", int: "ИНТ" }[prep.stat] || "";
  // PHB 2014: жрец/друид/волшебник готовят «мод + уровень», паладин — «мод + ½ уровня».
  // PHB 2024: число из таблицы класса; рядом — лимит заговоров, если он есть у класса.
  var hint = "";
  if (_pe.length > 1) {
    hint = "(" + _pe.map(function(x) { return x.cls + " " + _prepLimit(char, x); }).join(" + ") + ")";
  } else if (!prep.prepared) {
    hint = "(" + statName + " + " + (prep.formula === "mod+halfLevel" ? "½ ур." : "ур.") + ")";
  }
  el.style.display = "";
  // PLAY2-6 (PT-157): мультикласс с «знающим» классом (Паладин + Чародей) — ещё и счётчик известных;
  // известными считаются неподготовленные заклинания 1+ круга (класс-источник не хранится)
  var knownHtml = "";
  var kMax2 = calcMaxKnownSpells(char);
  if (kMax2) {
    var kHave2 = Math.max(0, _knownSpellCount(char) - prepCount);
    knownHtml = '<span class="prep-label">· Известно:</span><span class="prep-frac"><span class="prep-count' + _prepCls(kHave2, kMax2) + '">' + kHave2 + '</span><span class="prep-sep">/</span><span class="prep-max">' + kMax2 + '</span></span>' + _prepOver(kHave2, kMax2) + '';
  }
  el.innerHTML = '<span class="prep-icon">' + dndIcoHtml("sheet", 13) + '</span><span class="prep-label">Подготовлено:</span><span class="prep-frac"><span class="prep-count' + _prepCls(prepCount, max) + '">' + prepCount + '</span><span class="prep-sep">/</span><span class="prep-max">' + max + '</span></span>' + _prepOver(prepCount, max) + '' + (hint ? '<span class="prep-hint">' + hint + '</span>' : '') + knownHtml + cantripHtml;
}

// ── Использование заклинания (трата ячейки из карточки) ─────
// Варианты ячеек для каста: обычные уровней spell.level..9 со свободными
// + пакт-ячейки колдуна (их уровень не ниже уровня заклинания).
function _castableSlotOptions(char, spell) {
  var opts = [];
  if (!char || !char.spells || !spell) return opts;
  var minLvl = Math.max(1, spell.level || 0);
  for (var i = minLvl; i <= 9; i++) {
    var free = (char.spells.slots[i] || 0) - (char.spells.slotsUsed[i] || 0);
    if (free > 0) opts.push({ type: "slot", level: i, free: free });
  }
  var pactFree = (char.spells.pactSlots || 0) - (char.spells.pactUsed || 0);
  var pactLvl = char.spells.pactLevel || 0;
  if (pactFree > 0 && pactLvl >= minLvl) opts.push({ type: "pact", level: pactLvl, free: pactFree });
  // AUD-5 (L13): таинственный арканум — заклинание колдуна 6–9 круга раз за длинный отдых без ячейки
  var arcId = _arcanumResId(char, spell);
  if (arcId && !((char.resources && char.resources[arcId]) || 0)) opts.push({ type: "arcanum", level: spell.level, free: 1 });
  // FSP-2: заклинание черты — раз за длинный отдых без ячейки
  var ffId = rulesFeatFreeResId(spell);
  if (ffId && !((char.resources && char.resources[ffId]) || 0)) opts.push({ type: "featfree", level: spell.level, free: 1 });
  // PLAY5-3 (PT-504): Мастерство заклинателя и Фирменные заклинания
  if (_spellMasteryFree(char, spell)) opts.unshift({ type: "mastery", level: spell.level, free: "∞" });
  var sigId = _signatureResId(char, spell);
  if (sigId && !((char.resources && char.resources[sigId]) || 0)) opts.unshift({ type: "signature", level: spell.level, free: 1 });
  return opts;
}

// Порог уровня колдуна для арканума круга N (PHB стр. 108): 6 → 11, 7 → 13, 8 → 15, 9 → 17.
function _wizardPick(char, choiceId) {
  return (char && char.classChoices && char.classChoices["Волшебник"] && char.classChoices["Волшебник"][choiceId]) || null;
}
function _spellMasteryFree(char, spell) {
  var lv = spell ? (spell.level || 0) : 0;
  if ((lv !== 1 && lv !== 2) || !_wizardPick(char, "spell-mastery-" + lv)) return false;
  return charClassLevel(char, "Волшебник") >= 18 && _wizardPick(char, "spell-mastery-" + lv) === spell.name;
}
function _signatureResId(char, spell) {
  if (!spell || spell.level !== 3 || charClassLevel(char, "Волшебник") < 20) return null;
  if (_wizardPick(char, "signature-1") === spell.name) return "signature_1";
  if (_wizardPick(char, "signature-2") === spell.name) return "signature_2";
  return null;
}

function _arcanumResId(char, spell) {
  var lv = spell ? (spell.level || 0) : 0;
  if (lv < 6 || lv > 9) return null;
  var wl = (typeof charClassLevel === "function") ? charClassLevel(char, "Колдун") : 0;
  if (wl < 11 + (lv - 6) * 2) return null;
  var cls = Array.isArray(spell.classes) ? spell.classes : null;
  if (cls && cls.indexOf("warlock") === -1 && cls.indexOf("both") === -1) return null;
  return "mystic_arcanum_" + lv;
}

// turn — наложение с экрана «Мой ход»: { quick, noSlots, slot, choose, before } (БОЙ-7б)
// ХОД-2: отложенное продолжение каста молчит после отмены
function _undoLive(fn) { return typeof turnUndo !== "undefined" ? turnUndo.live(fn) : fn; }
function castSpell(spellId, turn) {
  const char = getCurrentChar();
  if (!char) return;
  var spell = (char.spells.mySpells || []).find(function(s){ return s.id === spellId; });
  if (!spell) return;
  // Заговоры кастуются без ячеек
  // ХОД-1: наложение не с экрана хода — сначала спросить сторожа
  var allowed = function(free) {
    return turn || typeof sheet2TurnAllow !== "function" || sheet2TurnAllow(char, { kind: "cast", spell: spell, free: free, title: spell.name }, function(p) { castSpell(spellId, p === "react" ? { react: true } : { force: true }); });
  };
  if ((spell.level || 0) === 0) { if (allowed(true)) _finishCast(char, spell, null, turn); return; }
  if (isPrepClass(char) && !isSpellPrepared(char, spell.id)) {
    showToast("«" + spell.name + "» не\u00a0подготовлено — сначала нажмите «Подготовить»", "warn");
    return;
  }
  var opts = _castableSlotOptions(char, spell);
  if (turn && turn.noSlots) opts = opts.filter(function(o) { return o.type !== "slot" && o.type !== "pact"; });
  if (turn && turn.slot) opts = opts.filter(function(o) { return o.type === turn.slot.type && o.level === turn.slot.level; });
  if (opts.length === 0) {
    showToast("Нет свободных ячеек " + spell.level + " уровня и\u00a0выше", "warn");
    return;
  }
  if (!allowed(opts.some(function(o) { return o.type !== "slot" && o.type !== "pact"; }))) return;
  // 2024: ячейка в этот ход уже ушла — остаётся наложение без ячейки
  if (!turn && typeof sheet2CastNoSlots === "function" && sheet2CastNoSlots(char, spell)) opts = opts.filter(function(o) { return o.type !== "slot" && o.type !== "pact"; });
  // Единственный вариант — тратим сразу; несколько (апкаст/пакт) — выбор уровня
  if (opts.length === 1) { _castSpellWithSlot(spellId, opts[0].type, opts[0].level, turn); return; }
  if (turn && turn.choose) { turn.choose(); return; } // выбор раскрывается в самой строке
  openCastChooser(spell, opts, turn);
}

function _castSpellWithSlot(spellId, slotType, level, turn) {
  const char = getCurrentChar();
  if (!char) return;
  var spell = (char.spells.mySpells || []).find(function(s){ return s.id === spellId; });
  if (!spell) return;
  if (slotType === "arcanum") {
    var arcId = _arcanumResId(char, spell);
    if (!arcId || (char.resources && char.resources[arcId])) {
      showToast("Арканум " + level + " ур. уже использован до\u00a0продолжительного отдыха", "warn"); return;
    }
    if (!char.resources) char.resources = {};
    char.resources[arcId] = 1;
  } else if (slotType === "featfree") {
    var ffId = rulesFeatFreeResId(spell);
    if (!ffId || (char.resources && char.resources[ffId])) {
      showToast("«" + spell.name + "» без\u00a0ячейки уже наложено до\u00a0продолжительного отдыха", "warn"); return;
    }
    if (!char.resources) char.resources = {};
    char.resources[ffId] = 1;
  } else if (slotType === "mastery") {
    if (!_spellMasteryFree(char, spell)) return;
  } else if (slotType === "signature") {
    var sigId = _signatureResId(char, spell);
    if (!sigId || (char.resources && char.resources[sigId])) {
      showToast("«" + spell.name + "» без\u00a0ячейки уже наложено до\u00a0отдыха", "warn"); return;
    }
    if (!char.resources) char.resources = {};
    char.resources[sigId] = 1;
  } else if (slotType === "pact") {
    if ((char.spells.pactSlots || 0) - (char.spells.pactUsed || 0) <= 0) {
      showToast("Нет свободных пакт-ячеек", "warn"); return;
    }
    char.spells.pactUsed = (char.spells.pactUsed || 0) + 1;
  } else {
    if ((char.spells.slots[level] || 0) - (char.spells.slotsUsed[level] || 0) <= 0) {
      showToast("Нет свободных ячеек " + level + " уровня", "warn"); return;
    }
    char.spells.slotsUsed[level] = (char.spells.slotsUsed[level] || 0) + 1;
  }
  closeCastChooser();
  saveToLocal();
  renderSpellSlots();
  if ((slotType === "arcanum" || slotType === "signature") && typeof renderClassResources === "function") renderClassResources();
  if (slotType === "signature") renderMySpells();
  if (slotType === "featfree") renderMySpells(); // FSP-2: мета «потрачено»
  _finishCast(char, spell, { type: slotType, level: level }, turn);
}

function _finishCast(char, spell, slot, turn) {
  var note;
  if (slot && slot.type === "arcanum") {
    note = " — таинственный арканум " + slot.level + " ур.";
  } else if (slot && slot.type === "featfree") {
    note = " — без\u00a0ячейки (черта, до\u00a0продолжительного отдыха)";
  } else if (slot && slot.type === "mastery") {
    note = " — без\u00a0ячейки (Мастерство заклинателя)";
  } else if (slot && slot.type === "signature") {
    note = " — без\u00a0ячейки (Фирменное заклинание)";
  } else if (slot && slot.type === "feature") {
    note = " — без\u00a0ячейки (" + slot.name + ")";
  } else if (slot && slot.type === "ritual") {
    note = " (ритуал, без\u00a0ячейки)";
  } else if (slot) {
    var freeLeft = slot.type === "pact"
      ? (char.spells.pactSlots || 0) - (char.spells.pactUsed || 0)
      : (char.spells.slots[slot.level] || 0) - (char.spells.slotsUsed[slot.level] || 0);
    note = " — " + (slot.type === "pact" ? "пакт-ячейка" : "ячейка") + " " + slot.level + " ур. (осталось " + freeLeft + ")";
  } else {
    note = " (заговор, без\u00a0ячейки)";
  }
  if (window.AppLog) AppLog.action("spells", "заклинание использовано: " + spell.name + note);
  showToast("✨ «" + spell.name + "»" + note, "success");
  // Заклинание с концентрацией сразу ставит концентрацию (повторный каст того же — не трогаем).
  // Порядок критичен (CAST-1): setConcentration снимет эффекты старого заклинания,
  // applyCastEffects после — добавит новые.
  if (spell.duration && spell.duration.toLowerCase().includes("концентрац") &&
      typeof setConcentration === "function" && char.concentration !== spell.name) {
    setConcentration(spell.name);
  }
  if (turn && turn.before) turn.before();
  applyCastEffects(char, spell, slot);
  if (typeof sheet2SpellDone === "function" && !(slot && slot.type === "ritual")) sheet2SpellDone(char, spell, slot, turn);
}

// CAST-1: мост от каста к механике — дескриптор из SPELL_EFFECTS (spell-effects.js).
// Ветка effects: карточки идут в char.effects (идемпотентно — ручной toggleEffect
// мог включить их раньше), экземпляр-трекер — в char.activeSpellEffects; повторный
// каст того же заклинания заменяет свой экземпляр (refresh таймера, без дублей).
// CAST-3: ветки heal (бросок → quickHP), tempHp (правило max), hpMaxBonus («Подмога»).
// CAST-4: ветка damage — 3D-бросок формулы урона (заговоры по тирам уровня персонажа).
// CAST-5: ветка summon — модалка спутника с предзаполнением (_applyCastSummon).
// CAST-10: ветка debuff — эффект вешается на УЧАСТНИКА трекера боя (чип), а не
// на себя: пикер целей в app-party.js.
// CAST-9a: ветка repeat — заклинание бьёт каждый раунд: экземпляр помечается
// {repeat, repeatFormula}, повтор игрок кидает кнопкой в шапке трекера боя.
// CAST-8a: дескриптор с variants сперва спрашивает вариант (openCastVariantChooser)
// и возвращается сюда с выбором. variant === undefined — «ещё не спрашивали»,
// null — спросили и отменили (применяем без варианта).
// HB-4: резолв идёт через resolveSpellEffect — у своего заклинания дескриптор
// лежит инлайн (spell.hbEffect), у книжного путь прежний (таблица по имени +
// редакции). Единственная правка каст-пайплайна за всю фазу: таблица на 164
// ключа и getSpellEffect не трогаются.
function applyCastEffects(char, spell, slot, variant) {
  var d = (typeof resolveSpellEffect === "function") ? resolveSpellEffect(spell) : null;
  if (!d) return;
  if (d.variants && variant === undefined) { openCastVariantChooser(spell, slot, d); return; }
  _castInstanceThisCast = null; // CAST-10: см. _ensureCastInstance
  var vExtra = variant ? { variantId: variant.id, variantName: variant.name } : null;
  if (d.effects && d.effects.length) {
    if (!char.effects) char.effects = [];
    var names = [];
    d.effects.forEach(function(id) {
      if (char.effects.indexOf(id) === -1) char.effects.push(id);
      var card = (typeof EFFECTS_DATA !== "undefined") &&
        EFFECTS_DATA.find(function(e) { return e.id === id; });
      names.push(card ? card.name : id);
    });
    _replaceCastInstance(char, spell, d, slot, vExtra);
    var vNote = variant ? " · " + variant.name : "";
    if (window.AppLog) AppLog.action("spells", "эффект от\u00a0каста: " + spell.name + " → " + names.join(", ") + vNote);
    showToast("✨ Эффект: " + names.join(", ") + vNote, "info");
    if (typeof calculateAC === "function") calculateAC();
    if (typeof updateEffectsCount === "function") updateEffectsCount();
    if (typeof updateStatusBar === "function") updateStatusBar();
    if (typeof renderEffectsGrid === "function") renderEffectsGrid();
    saveToLocal();
  }
  // «Горящий клинок»: наложение — бонусное действие, атака — отдельное; вне боя кнопки повтора нет, бросок сразу
  var byRepeat = d.damage && d.damage.byRepeat && typeof BATTLE_DATA !== "undefined" && BATTLE_DATA.active;
  if (byRepeat) showToast("«" + spell.name + "» в\u00a0руке. Атака\u00a0— действием, кнопкой «" + (sheet2InTurn(char) ? "Атаковать» в\u00a0«Мой ход»." : spell.name + "» в\u00a0трекере боя."), "info");
  else if (d.damage) _applyCastDamage(char, spell, d, slot, variant);
  if (d.repeat) _startCastRepeat(char, spell, d, slot, variant);
  if (d.debuff) _applyCastDebuff(char, spell, d, slot, variant);
  if (d.heal) _applyCastHeal(char, spell, d, slot);
  if (d.tempHp) _applyCastTempHp(char, spell, d, slot);
  if (d.hpMaxBonus) _applyCastHpMaxBonus(char, spell, d, slot);
  if (d.summon) _applyCastSummon(char, spell, d, slot);
  if (d.form) _applyCastForm(char, spell, d, slot);
}

// РОСТ-7: «Превращение» на себя — экземпляр {form:true} (конец концентрации снимает
// облик, removeCastEffectsForSpell) и экран выбора зверя.
function _applyCastForm(char, spell, d, slot) {
  _replaceCastInstance(char, spell, d, slot, { form: true });
  saveToLocal();
  if (typeof openPolymorphPicker === "function") openPolymorphPicker();
}

// CAST-8a: мини-чузер варианта каста («Защита от энергии» — тип урона, «Огненный
// щит» — тёплый/холодный, «Увеличение/уменьшение» — режим, «Проклятие» — эффект,
// «Цветной шарик» — тип урона). Открывается ПОСЛЕ выбора ячейки: она уже
// потрачена, поэтому отмена не отменяет каст, а применяет его без варианта
// (pickCastVariant(-1)). Модалка строится на лету (паттерн _renderCastDamageModal,
// app-party.js) — index.html не трогаем.
var _castVariantPending = null;
function openCastVariantChooser(spell, slot, d) {
  _castVariantPending = { spell: spell, slot: slot, options: d.variants.options || [] };
  var modal = $("cast-variant-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "cast-variant-modal";
    modal.className = "confirm-modal-overlay";
    modal.innerHTML =
      '<div class="confirm-modal-box cast-variant-box">' +
        '<button type="button" class="modal-close" onclick="pickCastVariant(-1)" aria-label="Закрыть">✕</button>' +
        '<div class="confirm-modal-icon">' + dndIcoHtml("sparkle", 28) + '</div>' +
        '<h4 id="cast-variant-title"></h4>' +
        '<div id="cast-variant-hint" class="cast-variant-hint"></div>' +
        '<div id="cast-variant-options" class="cast-variant-options"></div>' +
        '<div class="confirm-modal-btns">' +
          '<button class="confirm-btn-cancel" onclick="pickCastVariant(-1)">Без\u00a0выбора</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", function(e) { if (e.target === modal) pickCastVariant(-1); });
  }
  var title = $("cast-variant-title");
  if (title) title.textContent = "«" + spell.name + "»";
  var hint = $("cast-variant-hint");
  if (hint) hint.textContent = d.variants.label || "Выберите вариант";
  var box = $("cast-variant-options");
  if (box) {
    // name — короткое (уходит в бейдж карточки), hint — механика варианта
    box.innerHTML = _castVariantPending.options.map(function(o, i) {
      return '<button type="button" class="cast-variant-option" onclick="pickCastVariant(' + i + ')">' +
        '<span class="cvo-name">' + escapeHtml(o.name) + '</span>' +
        (o.hint ? '<span class="cvo-hint">' + escapeHtml(o.hint) + '</span>' : '') +
        '</button>';
    }).join("");
  }
  modal.classList.add("active");
}

// i < 0 — «Без выбора»/клик мимо: каст применяется без варианта (ячейка потрачена).
function pickCastVariant(i) {
  var pend = _castVariantPending;
  closeCastVariantChooser();
  if (!pend) return;
  var char = getCurrentChar();
  if (!char) return;
  var variant = (i >= 0 && pend.options[i]) ? pend.options[i] : null;
  applyCastEffects(char, pend.spell, pend.slot, variant);
}

function closeCastVariantChooser() {
  var modal = $("cast-variant-modal");
  if (modal) modal.classList.remove("active");
  _castVariantPending = null;
}

// CAST-5: призывы — модалка спутника с предзаполнением из дескриптора
// (picker → пикер форм фамильяра, srdSlug → SRD-бестиарий с ленивой загрузкой,
// prefill/byLevel → статичные поля с оверрайдом по уровню ячейки, см.
// buildCompanionPrefill в spell-effects.js). Призыв с duration получает
// экземпляр-трекер {summon:true}: конец/смена концентрации и экспирация
// покажут «существо исчезает» (removeCastEffectsForSpell), сам спутник из
// списка НЕ удаляется — вычёркивает игрок.
function _applyCastSummon(char, spell, d, slot) {
  if (d.duration) {
    _replaceCastInstance(char, spell, d, slot, { summon: true });
    saveToLocal();
  }
  if (d.summon.picker === "familiarForms") {
    if (typeof summonFamiliar === "function") summonFamiliar();
    return;
  }
  var open = function() {
    if (typeof buildCompanionPrefill !== "function" ||
        typeof openPrefilledCompanionModal !== "function") return;
    var prefill = buildCompanionPrefill(d.summon, slot ? slot.level : (spell.level || 0));
    openPrefilledCompanionModal(prefill, "✨ Призыв: " + spell.name);
    if (window.AppLog) AppLog.action("spells", "призыв от\u00a0каста: " + spell.name +
      (prefill && prefill.name ? " → " + prefill.name : ""));
  };
  // PERF-3: SRD-бестиарий ленивый — гарантируем данные до построения префилла
  // (паттерн openSrdMonsterPicker, app-party.js).
  if (d.summon.srdSlug && !window.MONSTERS_SRD && typeof window.ensureBestiary === "function") {
    window.ensureBestiary().catch(function(e) {
      if (window.__catchLog) window.__catchLog("cast:summon-bestiary", e);
      if (typeof showToast === "function") showToast("Бестиарий не\u00a0загрузился — проверьте сеть", "warn");
    }).then(_undoLive(open));
    return;
  }
  open();
}

// CAST-10: id экземпляра — время каста, но строго растущее: на id завязаны
// кнопка повтора (CAST-9a) и чип дебаффа на участнике боя, а два каста в одну
// миллисекунду дали бы одинаковый Date.now() и чип прошлого каста прилип бы к
// новому экземпляру.
var _lastCastInstanceId = 0;
function _nextCastInstanceId() {
  _lastCastInstanceId = Math.max(Date.now(), _lastCastInstanceId + 1);
  return _lastCastInstanceId;
}

// Экземпляр-трекер каста в char.activeSpellEffects: повторный каст того же
// заклинания заменяет свой экземпляр (refresh таймера, без дублей). extra —
// доп. поля экземпляра (tempHpApplied, hpMaxBonus). Возвращает экземпляр.
function _replaceCastInstance(char, spell, d, slot, extra) {
  if (!char.activeSpellEffects) char.activeSpellEffects = [];
  char.activeSpellEffects = char.activeSpellEffects.filter(function(inst) {
    return inst.spellName !== spell.name;
  });
  var inst = {
    id: _nextCastInstanceId(),
    spellName: spell.name,
    source: spell.source || null,
    effectIds: (d.effects || []).slice(),
    slotLevel: slot ? slot.level : null,
    concentration: !!(spell.duration && spell.duration.toLowerCase().includes("концентрац")),
    unit: d.duration ? d.duration.unit : null,
    value: d.duration ? d.duration.value : null,
    roundsLeft: (typeof durationToRounds === "function") ? durationToRounds(d.duration) : null
  };
  if (extra) Object.keys(extra).forEach(function(k) { inst[k] = extra[k]; });
  char.activeSpellEffects.push(inst);
  _castInstanceThisCast = inst;
  updateSpellActiveBadges(); // CAST-6: бейдж «Активно» на карточке заклинания
  return inst;
}

// CAST-10: экземпляр, созданный ТЕКУЩИМ проходом applyCastEffects (сбрасывается
// в его начале, ветки идут синхронно одна за другой). Ветки repeat/debuff
// дописывают поля в общий экземпляр каста, но искать его по имени нельзя:
// у дескриптора без effects/heal своего экземпляра в этом проходе ещё нет, и
// поиск находил бы экземпляр ПРОШЛОГО каста — таймер не обновлялся бы, а чип
// дебаффа прилипал к мёртвому id.
var _castInstanceThisCast = null;
function _ensureCastInstance(char, spell, d, slot, extra) {
  if (_castInstanceThisCast) {
    if (extra) Object.keys(extra).forEach(function(k) { _castInstanceThisCast[k] = extra[k]; });
    return _castInstanceThisCast;
  }
  if (!d.duration) return null; // без длительности трекать нечего
  return _replaceCastInstance(char, spell, d, slot, extra);
}

// CAST-4: урон — формула по типу заклинания (заговор: тиры 5/11/17 по уровню
// персонажа, слот null; уровневое: апкаст ячейкой), 3D-бросок в арене с
// подписью уровня ячейки. При save — тост «спасбросок цели, СЛ заклинателя».
// CAST-7a: attack — сначала d20 + бонус атаки заклинаний (quickRoll): нат. 1 —
// промах, урон не бросается; нат. 20 — кубы урона ×2 (critFormula); volley —
// один бросок атаки на весь залп (упрощение, фиксируется тостом, крит удваивает
// весь залп). CAST-7b: итог броска урона предлагается целям трекера боя
// (offerCastDamageToBattle, app-party.js) — вне боя бросок информационный.
// Экземпляр-трекер не создаётся (урон мгновенный).
// CAST-8a: variant (тип урона «Цветного шарика») уходит в подпись броска.
var _SAVE_LABELS = { str: "СИЛ", dex: "ЛОВ", con: "ТЕЛ", int: "ИНТ", wis: "МУД", cha: "ХАР" };
function _applyCastDamage(char, spell, d, slot, variant) {
  var castLevel = slot ? slot.level : null;
  var formula = (typeof damageFormulaFor === "function")
    ? damageFormulaFor(d.damage, spell.level || 0, castLevel, char.level || 1) : "";
  var go = function(extra) {
    _rollCastDamage(char, {
      spellName: spell.name, dmg: d.damage, formula: extra ? formula + "+" + extra.formula : formula, castLevel: castLevel,
      variantName: extra ? extra.label : (variant ? variant.name : null),
      darts: d.damage.darts ? d.damage.darts + Math.max(0, (castLevel || 0) - (spell.level || 0)) : 0,
      burst: d.damage.burst ? { f: damageFormulaFor(d.damage.burst, spell.level || 0, castLevel, char.level || 1), s: d.damage.burst.save, t: d.damage.burst.type } : null
    });
  };
  // PLAY2-2: доп. урон по типу цели (Божественная кара 2024 — +1к8 исчадию/нежити)
  var vx = d.damage && d.damage.vsExtra;
  if (vx && formula && typeof showConfirmModal === "function") {
    showConfirmModal(spell.name, "Цель — " + vx.label + "? Урон +" + vx.formula + ".",
      function() { go(vx); }, "Да, +" + vx.formula,
      { danger: false, icon: "sun", altLabel: "Нет", onAlt: function() { go(null); }, onCancel: function() { go(null); } });
    return;
  }
  go(null);
}

// Преимущество, помеха и штраф атаки заклинанием
function castAttackHint(char, spellName) {
  var own = ((char.spells && char.spells.mySpells) || []).find(function(s) { return s.name === spellName; });
  // ХОД-3: «Врождённое чародейство» помогает только заклинаниям чародея
  var sorc = rulesSpellStatsByClass(char, char.level || 1, own).some(function(r) { return r.cls === "Чародей"; });
  return rulesConditionRollMods(char, "attack", null, { ranged: !(own && /^касание/i.test(own.range || "")), spell: sorc ? "Чародей" : "—" });
}
// ХОД-5: тип урона для фразы мастеру — из описания, если он там один
var _CAST_TYPES = { "огн": "Огненный", "холод": "Холод", "молни": "Молния", "электрич": "Молния", "гром": "Гром", "звук": "Гром", "кислот": "Кислота", "яд": "Яд", "излуч": "Излучение", "некро": "Некротический", "психич": "Психический", "силов": "Силовой", "колющ": "Колющий", "рубящ": "Рубящий", "дробящ": "Дробящий" };
function _castDamageType(char, spellName) {
  var own = ((char.spells && char.spells.mySpells) || []).find(function(s) { return s.name === spellName; }), got = {};
  var r = Object.keys(_CAST_TYPES).join("|"), re = new RegExp("(?:^|[^а-яё])(" + r + ")[а-яё]*\\s+урон|урон[а-яё]*\\s+(" + r + ")", "gi"), m;
  while ((m = re.exec((own && own.desc) || ""))) got[_CAST_TYPES[(m[1] || m[2]).toLowerCase()]] = 1;
  var k = Object.keys(got);
  return k.length === 1 ? k[0] : "";
}

// CAST-9a: общий путь броска урона — начальный тик (_applyCastDamage) и
// повторный (castRepeatDamage) отличаются только формулой, подписью и
// дескриптором (damage / repeat), схема полей у них одна.
// CAST-9a: addSpellMod — модификатор заклинательной характеристики в урон
// («Божественное оружие»); дописывается в формулу ДО critFormula, поэтому крит
// удваивает кубы, а модификатор оставляет как есть (правило 5e).
function _rollCastDamage(char, o) {
  var formula = o.formula;
  if (!formula || typeof rollFormula !== "function") return;
  var dmg = o.dmg || {};
  if (dmg.addSpellMod) {
    var sm = castStatMod(char, o.spellName);
    if (sm) formula += (sm > 0 ? "+" + sm : String(sm));
  }
  var dc = 0;
  if (dmg.save) {
    var saveName = _SAVE_LABELS[dmg.save] || String(dmg.save).toUpperCase();
    dc = char.spells && char.spells.dc;
    if (!dc || isMulticlass(char)) dc = 8 + castSpellAttackMod(char, o.spellName);
    var saveNote = "спасбросок " + saveName + (dc ? ", СЛ " + dc : "") +
      (dmg.halfOnSave ? " — половина урона при\u00a0успехе" : " — при\u00a0успехе урона нет");
    showToast("🎯 " + saveNote.charAt(0).toUpperCase() + saveNote.slice(1), "info");
    if (window.AppLog) AppLog.action("spells", "«" + o.spellName + "»: " + saveNote);
  }
  // CAST-11: у «кар» и залповых заклинаний повторный тик — не «повтор», а первое
  // попадание оружием / выстрел сферой. Дескриптор repeat может переопределить
  // иконку и слово подписи (icon/label); по умолчанию — «🔁 … · повтор».
  var icon = o.isRepeat ? (dmg.icon || "🔁") : "💥";
  // HB-4: тип урона своего заклинания — в подпись броска. У книжных дескрипторов
  // dmgType нет (тип виден в описании), поэтому подпись им не меняется. Если
  // выбран вариант каста, он тип уже называет — второй раз не дублируем.
  var typeNote = (!o.variantName && dmg.dmgType) ? " · " + dmg.dmgType : "";
  var rollDamage = function(crit) {
    if (o.isRepeat) return rollDamageAg(crit, 0);
    _agonizingBonus(char, o.spellName, formula, function(ab) { rollDamageAg(crit, ab); });
  };
  // ХОД-5б: в бою — фраза мастеру; стрелы делятся между целями
  var turn = typeof sheet2SpellSay === "function" && sheet2InTurn(char), type = o.variantName || dmg.dmgType || _castDamageType(char, o.spellName);
  if (turn && o.darts) {
    rollFormula(dmg.dartEach ? o.darts + "к4+" + o.darts : "1к4+1", {
      label: icon + " " + o.spellName + (o.castLevel ? " · " + o.castLevel + " ур." : "") + (dmg.dartEach ? "" : " · одна кость на\u00a0все стрелы"),
      openArena: true,
      onResult: function(res) {
        var each = [];
        for (var i = 0; i < o.darts; i++) each.push(dmg.dartEach ? res.rolls[i] + 1 : res.total);
        var sum = each.reduce(function(a, b) { return a + b; }, 0);
        offerCastDamageToBattle(o.spellName, sum, { darts: each, say: sheet2SpellSay(char, rulesDartsSay(each, type)) });
      }
    });
    return;
  }
  var rollDamageAg = function(crit, ab) {
    var f = (crit && typeof critFormula === "function") ? critFormula(formula) : formula;
    if (ab) f += (ab > 0 ? "+" + ab : String(ab));
    rollFormula(f, {
      label: icon + " " + o.spellName + (o.castLevel ? " · " + o.castLevel + " ур." : "") +
        (o.variantName ? " · " + o.variantName : "") + typeNote + (ab ? " · Мучительный взрыв" : "") +
        (o.isRepeat ? " · " + (dmg.label || "повтор") : "") + (crit ? " · КРИТ ×2" : ""),
      openArena: true,
      onResult: function(res) {
        if (typeof offerCastDamageToBattle === "function")
          offerCastDamageToBattle(o.spellName, res.total, { half: !!(dmg.save && dmg.halfOnSave), save: !!dmg.save,
            say: turn && dmg.save ? sheet2SpellSay(char, rulesSaveSay(res.total, type, dmg.save, dc, dmg.halfOnSave)) : "" });
      }
    });
  };
  if (dmg.attack && typeof quickRoll === "function") {
    // ХОД-5: в бою — «Попал / Мимо», лучи по одному
    var ray = raySplit(formula, dmg.rays);
    if (typeof sheet2SpellHit === "function" && sheet2SpellHit(char, { n: o.spellName, f: ray.f, of: ray.of, l: o.castLevel || 0, v: o.variantName || "",
      type: o.variantName || dmg.dmgType || _castDamageType(char, o.spellName), miss: dmg.onMiss ? 1 : 0, ag: o.isRepeat ? 0 : 1, end: dmg.missEnds ? 1 : 0, bu: o.burst || null })) return;
    if (dmg.volley) showToast("🏹 Мультилучевое: один бросок атаки на\u00a0весь залп (упрощение)", "info");
    var hint = castAttackHint(char, o.spellName);
    var attack = function(mode) { quickRoll({
      label: "🎯 Атака: " + o.spellName,
      sides: 20,
      mod: castSpellAttackMod(char, o.spellName) + hint.penalty,
      mode: mode,
      attack: true,
      onResult: function(comp) {
        if (comp.isFail) {
          showToast("💨 Натуральная 1 — промах, урон не\u00a0бросается", "warn");
          if (window.AppLog) AppLog.action("spells", "«" + o.spellName + "»: промах (натуральная 1)");
          return;
        }
        // Пауза, чтобы итог атаки успел показаться до старта броска урона
        // (interrupt-семантика animateDice3d мгновенно затёрла бы его).
        setTimeout(_undoLive(function() { rollDamage(comp.isCrit); }), 1100);
      }
    }); };
    // ячейка уже потрачена: закрыли окно без выбора — обычный бросок
    showRollModePopup(attack, hint, function() { attack("normal"); });
    return;
  }
  rollDamage(false);
}

// CAST-9a: заклинание с повторным тиком («Ведьмин снаряд» бонусным действием,
// зоны вроде «Духовных стражей») получает экземпляр-трекер с готовой формулой
// повтора — она посчитана по ячейке и редакции на момент каста и переживает
// перезагрузку. Если экземпляр уже создан веткой effects — дописываем поля в
// него, чтобы не плодить дубли.
function _startCastRepeat(char, spell, d, slot, variant) {
  var castLevel = slot ? slot.level : null;
  var formula = (typeof damageFormulaFor === "function")
    ? damageFormulaFor(d.repeat, spell.level || 0, castLevel, char.level || 1) : d.repeat.formula;
  var extra = { repeat: true, repeatFormula: formula };
  if (variant) { extra.variantId = variant.id; extra.variantName = variant.name; }
  _ensureCastInstance(char, spell, d, slot, extra);
  saveToLocal();
  if (typeof renderBattleCastPanels === "function") renderBattleCastPanels();
}

// CAST-9a: повторный тик по кнопке в шапке трекера боя. Формула — из экземпляра
// (repeatFormula); у экземпляров, созданных до CAST-9, её нет — падаем на базовую
// формулу дескриптора без апкаста.
function castRepeatDamage(instId, pass) {
  var char = getCurrentChar();
  if (!char) return;
  var inst = (char.activeSpellEffects || []).find(function(i) { return String(i.id) === String(instId); });
  if (!inst || !inst.repeat) return;
  var d = (typeof getSpellEffect === "function") ? getSpellEffect(inst.spellName, inst.source) : null;
  if (!d || !d.repeat) return;
  if (typeof sheet2TurnAllow === "function") {
    var what = { kind: "repeat", key: rulesRepeatTurnKey(d.repeat), name: inst.spellName, later: d.repeat.later, melee: d.repeat.melee, title: inst.spellName };
    if (!sheet2TurnAllow(char, what, function(p) { castRepeatDamage(instId, p); }, pass)) return;
    sheet2TurnMark(char, what, pass);
  }
  if (window.AppLog) AppLog.action("spells", "повторный урон: " + inst.spellName);
  _rollCastDamage(char, {
    spellName: inst.spellName, dmg: d.repeat,
    formula: inst.repeatFormula || d.repeat.formula,
    castLevel: inst.slotLevel, variantName: inst.variantName, isRepeat: true
  });
}

// CAST-10: дебафф на цель — весь эффект живёт НЕ на листе, а на участнике
// трекера боя (чип в его строке, p.debuffs в BATTLE_DATA). Экземпляр каста
// у персонажа всё равно нужен: он несёт таймер и связь с концентрацией, по нему
// чип показывает остаток ⏳ и снимается сам (removeCastEffectsForSpell →
// removeBattleDebuffsForSpell). Метка дописывается в экземпляр ТЕКУЩЕГО каста
// (_ensureCastInstance) — дублей не плодим, таймер освежается реккастом.
// Реккаст снимает чипы прошлого каста: _replaceCastInstance меняет экземпляр
// молча, без removeCastEffectsForSpell, — старые чипы осиротели бы.
// Вне боя (или без целей) пикер молчит, как урон в CAST-4: каст уже отчитался
// своим тостом, а помечать в трекере некого.
function _applyCastDebuff(char, spell, d, slot, variant) {
  if (typeof removeBattleDebuffsForSpell === "function") removeBattleDebuffsForSpell(spell.name);
  var dExtra = { debuff: true };
  if (variant) { dExtra.variantId = variant.id; dExtra.variantName = variant.name; }
  var inst = _ensureCastInstance(char, spell, d, slot, dExtra);
  saveToLocal();
  if (typeof offerCastDebuffToBattle !== "function") return;
  var to = {
    castId: inst ? inst.id : null,
    maxTargets: (typeof debuffTargetCount === "function")
      ? debuffTargetCount(d.debuff, spell.level || 0, slot ? slot.level : null) : 1,
    variantName: variant ? variant.name : (inst && inst.variantName) || null
  };
  var open = function() { offerCastDebuffToBattle(spell.name, d.debuff, to); };
  // «Луч слабости» — дальнобойная атака заклинанием: сначала d20, при
  // натуральной 1 цель не помечается вовсе. Экземпляр и концентрацию при
  // промахе НЕ трогаем (заклинание кончилось — игрок снимает концентрацию сам),
  // как и урон в CAST-7a. Пауза 1100 мс — иначе модалка накроет итог броска.
  if (d.debuff.attack && typeof quickRoll === "function") {
    if (typeof sheet2SpellHit === "function" && sheet2SpellHit(char, { n: spell.name, f: "", of: 1, db: { d: d.debuff, o: to } })) return;
    quickRoll({
      label: "🎯 Атака: " + spell.name,
      sides: 20,
      mod: castSpellAttackMod(char, spell),
      attack: true,
      onResult: function(comp) {
        if (comp.isFail) {
          showToast("💨 Натуральная 1 — промах, цель не\u00a0помечена", "warn");
          if (window.AppLog) AppLog.action("spells", "«" + spell.name + "»: промах (натуральная 1)");
          return;
        }
        setTimeout(_undoLive(open), 1100);
      }
    });
    return;
  }
  open();
}

// CAST-7a: бонус атаки заклинаниями — всегда живой расчёт (мастерство + мод
// заклинательной характеристики), как в calcSpellStats (app-combat.js), но без
// чтения DOM: char.spells.attack мог не пересчитаться с прошлого уровня.
function castSpellAttackMod(char, spell) {
  var prof = (typeof getProficiencyBonus === "function") ? getProficiencyBonus(char.level || 1) : 0;
  return prof + castStatMod(char, spell);
}

// CAST-3: модификатор заклинательной характеристики (char.spells.stat — «ИНТ»/«МУД»/«ХАР»).
// AUD-5 (R17): у мультикласса с заклинанием — лучшая характеристика из классов,
// в чьём списке оно есть (упрощение: класс-источник заклинания не хранится).
function castStatMod(char, spell) {
  if (!char || !char.stats || !char.spells) return 0;
  if (typeof spell === "string") spell = (char.spells.mySpells || []).find(function(s) { return s.name === spell; });
  if (spell && typeof isMulticlass === "function" && isMulticlass(char) && typeof rulesSpellStatsByClass === "function") {
    var rows = rulesSpellStatsByClass(char, char.level, spell);
    if (rows.length) return Math.max.apply(null, rows.map(function(r) { return r.mod; }));
  }
  var stat = char.spells.stat || "";
  if (stat === "ИНТ") return rulesStatMod(char, "int");
  if (stat === "МУД") return rulesStatMod(char, "wis");
  if (stat === "ХАР") return rulesStatMod(char, "cha");
  // PLAY3-5 (PT-308, 346): характеристика не выбрана — лучшая из классов-заклинателей
  if (typeof rulesSpellStatsByClass === "function") {
    var all = rulesSpellStatsByClass(char, char.level);
    if (all.length) return Math.max.apply(null, all.map(function(r) { return r.mod; }));
  }
  return 0;
}

// PLAY3-5 (PT-309, 306): «Мучительный взрыв» — +мод. ХАР к урону каждого луча.
// 2014 — только «Мистический заряд»; 2024 — выбранный заговор с уроном (спрашиваем
// при первом броске урона, ответ — classChoices.Колдун["agonizing-cantrip"]).
function _agonizingBonus(char, spellName, formula, cb) {
  var inv = (typeof ccGetStored === "function") ? ccGetStored(char, "Колдун", "invocations") : null;
  if (!Array.isArray(inv) || inv.indexOf("agonizing-blast") === -1) return cb(0);
  var sp = (char.spells.mySpells || []).find(function(s) { return s && s.name === spellName; });
  if (!sp || sp.level !== 0) return cb(0);
  var beams = spellName === "Мистический заряд" ? (parseInt(formula, 10) || 1) : 1;
  var bonus = rulesStatMod(char, "cha") * beams;
  if (char.edition !== "2024") return cb(spellName === "Мистический заряд" ? bonus : 0);
  var target = ccGetStored(char, "Колдун", "agonizing-cantrip");
  if (target) return cb(target === spellName ? bonus : 0);
  showConfirmModal("Мучительный взрыв", "Применять «Мучительный взрыв» (+мод. Харизмы к урону) к заговору «" + spellName + "»? Выбор сохранится.",
    function() { ccSetStored(char, "Колдун", "agonizing-cantrip", spellName); saveToLocal(); cb(bonus); },
    "Да", { danger: false, altLabel: "Нет", onAlt: function() { cb(0); }, onCancel: function() { cb(0); } });
}

// CAST-3: лечение — формула с апкастом (+ мод заклинательной характеристики),
// 3D-бросок в арене, итог уходит в quickHP (кап по hpMax и история — внутри
// него). Плоские формулы без кубиков («Полное исцеление» 70+10/ур.)
// применяются сразу, без броска. Экземпляр-трекер не создаётся (мгновенно).
function _applyCastHeal(char, spell, d, slot) {
  var castLevel = slot ? slot.level : (spell.level || 0);
  var formula = scaleFormula(d.heal.formula, d.heal.upcast, spell.level || 0, castLevel);
  var mod = d.heal.addSpellMod ? castStatMod(char, spell) : 0;
  var fromSlot = !!(slot && (slot.type === "slot" || slot.type === "pact"));
  var lifeBonus = (typeof rulesHealBonus === "function") ? rulesHealBonus(char, castLevel, fromSlot) : 0;
  mod += lifeBonus;
  var flat = (typeof flatFormulaTotal === "function") ? flatFormulaTotal(formula) : null;
  if (flat != null) {
    _castHealApply(Math.max(0, flat + mod), spell.name);
    return;
  }
  if (typeof rollFormula !== "function") return;
  if (mod) formula += (mod > 0 ? "+" + mod : String(mod));
  rollFormula(formula, {
    label: "💚 " + spell.name + (lifeBonus ? " · Домен жизни +" + lifeBonus : ""),
    openArena: true,
    onResult: function(res) {
      _castHealApply(res.total, spell.name);
    }
  });
}

// AUD-14 (L14): в бою — выбор цели лечения (app-party.js), иначе себе.
function _castHealApply(amount, spellName) {
  if (typeof offerCastHealToBattle === "function") offerCastHealToBattle(spellName, amount);
  else if (typeof quickHP === "function") quickHP(amount, spellName);
}

// CAST-3: временные ХП — бросок формулы (плоские — сразу), итог в applyCastTempHp.
function _applyCastTempHp(char, spell, d, slot) {
  var castLevel = slot ? slot.level : (spell.level || 0);
  var formula = scaleFormula(d.tempHp.formula, d.tempHp.upcast, spell.level || 0, castLevel);
  var flat = (typeof flatFormulaTotal === "function") ? flatFormulaTotal(formula) : null;
  if (flat != null) { applyCastTempHp(char, spell, d, slot, flat); return; }
  if (typeof rollFormula !== "function") return;
  rollFormula(formula, {
    label: "🛡 " + spell.name,
    openArena: true,
    onResult: function(res) { applyCastTempHp(char, spell, d, slot, res.total); }
  });
}

// Правило 5e: временные ХП не стакаются — остаётся большее из текущих и новых.
// В экземпляр пишется tempHpApplied = грант ЗАКЛИНАНИЯ (не итог): экспирация
// обнулит hpTemp, только если текущее значение не больше гранта (пользователь
// не перезаписал бо́льшим из другого источника) — см. _revertCastInstanceBody.
function applyCastTempHp(char, spell, d, slot, rolled) {
  var cur = parseInt(char.combat.hpTemp, 10) || 0;
  char.combat.hpTemp = Math.max(cur, rolled);
  _replaceCastInstance(char, spell, d, slot, { tempHpApplied: rolled });
  if (window.AppLog) AppLog.action("spells", "врем. ХП от\u00a0«" + spell.name + "»: " + rolled + (cur > rolled ? " (оставлены прежние " + cur + ")" : ""));
  showToast(cur > rolled ? ("🛡 Прежние врем. ХП больше (" + cur + ") — оставлены") : ("🛡 Временные ХП: " + rolled), "info");
  if (typeof updateHPDisplay === "function") updateHPDisplay();
  saveToLocal();
}

// CAST-3: «Подмога» — +N к максимуму И текущим ХП без броска (N = base +
// perUpcast за каждый уровень ячейки выше базового). Повторный каст не
// стакается: бонус старого экземпляра откатывается перед новым. Реверт при
// экспирации/снятии/длинном отдыхе — _revertCastInstanceBody (app-combat.js).
function _applyCastHpMaxBonus(char, spell, d, slot) {
  var castLevel = slot ? slot.level : (spell.level || 0);
  var over = Math.max(0, castLevel - (spell.level || 0));
  var bonus = (d.hpMaxBonus.base || 0) + (d.hpMaxBonus.perUpcast || 0) * over;
  if (typeof _revertCastInstanceBody === "function") {
    (char.activeSpellEffects || []).forEach(function(inst) {
      if (inst.spellName === spell.name) _revertCastInstanceBody(char, inst);
    });
  }
  var before = parseInt(char.combat.hpCurrent, 10) || 0;
  char.combat.hpMax = (parseInt(char.combat.hpMax, 10) || 0) + bonus;
  char.combat.hpCurrent = before + bonus;
  _replaceCastInstance(char, spell, d, slot, { hpMaxBonus: bonus });
  if (typeof addHPHistory === "function") addHPHistory(before, char.combat.hpCurrent, bonus, spell.name);
  if (window.AppLog) AppLog.action("spells", "«" + spell.name + "»: +" + bonus + " к\u00a0hpMax и\u00a0hpCurrent");
  showToast("💪 +" + bonus + " к\u00a0максимуму и\u00a0текущим ХП («" + spell.name + "»)", "success");
  if (typeof updateHPDisplay === "function") updateHPDisplay();
  saveToLocal();
}

function openCastChooser(spell, opts, turn) {
  var modal = $("cast-spell-modal");
  var box = $("cast-spell-options");
  if (!modal || !box) return;
  var title = $("cast-spell-title");
  if (title) title.textContent = spell.name;
  var hint = $("cast-spell-hint");
  if (hint) hint.textContent = (spell.level > 0 ? spell.level + " уровень. " : "") +
    (spell.higherLevel ? spell.higherLevel : "Выберите, какую ячейку потратить.");
  box.innerHTML = "";
  opts.forEach(function(o) {
    var b = document.createElement("button");
    b.className = "cast-slot-option";
    b.innerHTML = '<span class="cso-lvl">' + o.level + ' ур.' + (o.type === "pact" ? ' · ПАКТ' : (o.type === "arcanum" ? ' · АРКАНУМ' : (o.type === "featfree" || o.type === "mastery" || o.type === "signature" ? ' · БЕЗ\u00a0ЯЧЕЙКИ' : ''))) + '</span>' +
      '<span class="cso-free">свободно: ' + o.free + '</span>';
    b.onclick = function(){ _castSpellWithSlot(spell.id, o.type, o.level, turn); };
    box.appendChild(b);
  });
  modal.classList.add("active");
}

function closeCastChooser() {
  var modal = $("cast-spell-modal");
  if (modal) modal.classList.remove("active");
}

var _ritualTimer = null;
var _ritualEndTime = 0;
// BUGFIX-8: экспонируем на window для clear-all в loadCharacter().
if (typeof window !== 'undefined') window._ritualTimer = null;
// AUD-5 (L24): ритуал — любой класс персонажа с «Ритуальным колдовством», в чьём списке
// есть заклинание. 2014: волшебник — из книги без подготовки; жрец/друид — только
// подготовленное; бард — известное (PHB стр. 201). 2024: любой заклинатель, заклинание
// подготовлено; волшебник — из книги (PH24 «Ритуалы», «Адепт ритуалов»).
function canCastAsRitual(char, spell) {
  if (!char || !spell || !(spell.time && spell.time.indexOf("(ритуал)") !== -1)) return false;
  var is2024 = char.edition === "2024";
  // AUD-15 (R14): договор цепи — «Поиск фамильяра» ритуалом (PHB стр. 108)
  if (!is2024 && spell.name === "Поиск фамильяра" && typeof ccGetStored === "function" && ccGetStored(char, "Колдун", "pact-boon") === "chain") return true;
  var casters = charCasterLevel(char).casters.map(function(c) { return c.cls; });
  var spellCls = Array.isArray(spell.classes) ? spell.classes : null;
  var list = (char.classes && char.classes.length) ? char.classes.map(function(c) { return c && c.class; }) : [char.class];
  var prepTable = edData(char).SPELL_PREP_CLASSES || {};
  for (var i = 0; i < list.length; i++) {
    var cls = list[i];
    if (!cls) continue;
    if (!is2024 && !rulesClassRitualCaster(char, cls)) continue;
    if (is2024 && casters.indexOf(cls) === -1) continue;
    if (spellCls && spellCls.indexOf(edData(char).CLASS_SPELL_LIST_KEY[cls]) === -1 && spellCls.indexOf("both") === -1) continue;
    if (cls === "Волшебник") return true;
    if (!prepTable[cls]) return true;
    if (isSpellPrepared(char, spell.id)) return true;
  }
  return false;
}

function castRitual(spellName, minutes) {
// Если уже идёт ритуал — отменить старый
if (_ritualTimer) cancelRitual(true);
var _ritCharId = currentId;
// AUD-15 (R14): время накладывания + 10 минут
var _ritMin = minutes > 0 ? minutes : 10;
_ritualEndTime = Date.now() + _ritMin * 60 * 1000;
var nameEl = $("status-ritual-name");
var timerEl = $("status-ritual-timer");
var container = $("status-ritual");
if (nameEl) nameEl.textContent = spellName;
if (timerEl) timerEl.textContent = _ritMin + ":00";
if (container) container.classList.remove("hidden");
if (typeof updateStatusCounter === "function") updateStatusCounter();
if (window.AppLog) AppLog.action("spells", "ритуал начат: " + spellName + ", " + _ritMin + " мин");
showToast("🕐 Ритуал: " + spellName + " — " + _ritMin + " мин", "info");
_ritualTimer = setInterval(function() {
  var left = _ritualEndTime - Date.now();
  if (left <= 0) {
    clearInterval(_ritualTimer);
    _ritualTimer = null;
    if (typeof window !== 'undefined') window._ritualTimer = null;
    if (container) container.classList.add("hidden");
    if (typeof updateStatusCounter === "function") updateStatusCounter();
    if (window.AppLog) AppLog.info("spells", "ритуал завершён: " + spellName);
    // AUD-5 (L24): по завершении — концентрация и эффекты заклинания, как при обычном касте
    var _rc = (currentId === _ritCharId) ? getCurrentChar() : null;
    var _rs = _rc && (_rc.spells.mySpells || []).find(function(s) { return s.name === spellName; });
    if (_rs) { saveToLocal(); _finishCast(_rc, _rs, { type: "ritual", level: _rs.level || 1 }); saveToLocal(); }
    else showToast("✅ Ритуал «" + spellName + "» завершён!", "success");
    return;
  }
  var min = Math.floor(left / 60000);
  var sec = Math.floor((left % 60000) / 1000);
  if (timerEl) timerEl.textContent = min + ":" + (sec < 10 ? "0" : "") + sec;
  document.querySelectorAll(".popup-ritual-timer").forEach(function(el) { el.textContent = timerEl ? timerEl.textContent : ""; });
}, 1000);
if (typeof window !== 'undefined') window._ritualTimer = _ritualTimer;
}
function cancelRitual(silent) {
if (_ritualTimer) {
  clearInterval(_ritualTimer);
  _ritualTimer = null;
  if (typeof window !== 'undefined') window._ritualTimer = null;
}
var container = $("status-ritual");
if (container) container.classList.add("hidden");
if (typeof updateStatusCounter === "function") updateStatusCounter();
if (!silent && window.AppLog) AppLog.action("spells", "ритуал отменён");
if (!silent) showToast("🕐 Ритуал отменён", "warn");
}
