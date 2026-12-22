// ============================================================
// app-core.js — Ядро приложения: хелперы, состояние, навигация,
// персонажи, импорт/экспорт, уведомления
// ============================================================

// ── Хелперы ─────────────────────────────────────────────────
/** Короткий алиас для document.getElementById */
function $(id) { return document.getElementById(id); }
// DS-4.5: числа от 5 цифр — разряды через полупробел U+202F (10 000), четырёхзначные слитно.
function fmtNum(n) {
  var s = String(n);
  return /^-?\d{5,}$/.test(s) ? s.replace(/\B(?=(\d{3})+$)/g, " ") : s;
}
/** Текущий персонаж */
function getCurrentChar() { return characters.find(function(c) { return c.id === currentId; }); }
/** Открыть/закрыть простую модалку по id */
function openModal(id) { var m = $(id); if (m) { m.classList.remove("closing"); m.classList.add("active"); _syncModalOpenFlag(); } }
/**
 * MOTION: маркер body.modal-open. Нужен встречающему экрану: модалки меню
 * («Данные», «Настройки», «О версии») читаются как под-меню, и пока такая
 * открыта, само меню отъезжает влево и притухает (см. style.css).
 * Считаем по DOM, а не счётчиком: модалки открываются и закрываются из
 * десятков мест, счётчик рассинхронизировался бы на первом же закрытии
 * мимо closeModal.
 */
function _syncModalOpenFlag() {
  if (!document.body) return;
  // Три паттерна модалок: .modal, .confirm-modal-overlay и настройки —
  // маркер один на всех, иначе меню отъезжало бы не под каждым под-меню.
  // STYLE-8M-2: .settings-modal из списка убран — настройки стали экраном.
  var open = document.querySelector('.modal.active:not(.closing), .confirm-modal-overlay.active');
  document.body.classList.toggle("modal-open", !!open);
}
/** Дымка v5: закрытие с обратной анимацией ~240ms (класс .closing, см. style.css) */
function closeModal(id) {
  var m = $(id);
  if (!m || !m.classList.contains("active")) return;
  if (m.classList.contains("closing")) return;
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !m.classList.contains("modal")) { m.classList.remove("active"); _syncModalOpenFlag(); return; }
  m.classList.add("closing");
  _syncModalOpenFlag();
  setTimeout(function () { m.classList.remove("active"); m.classList.remove("closing"); _syncModalOpenFlag(); }, 240);
}
/** Debounce — откладывает вызов fn на delay мс после последнего вызова */
function debounce(fn, delay) {
  var timer, pending = null;
  var d = function() {
    pending = arguments;
    clearTimeout(timer);
    timer = setTimeout(function() { var a = pending; pending = null; fn.apply(null, a); }, delay);
  };
  // AUD-2 (S12): немедленно выполнить отложенный вызов, если он есть
  d.flush = function() {
    if (!pending) return;
    clearTimeout(timer);
    var a = pending; pending = null; fn.apply(null, a);
  };
  return d;
}
/** Отложенное сохранение — не чаще одного раза в 300мс */
var saveToLocalDebounced = debounce(function() { saveToLocal(); }, 300);
/** BUGFIX-9: тегированный логгер для catch-блоков. Тихо в проде, видно при window.__DEBUG = true. */
window.__catchLog = function(tag, e) {
  try { if (window.AppLog && AppLog.warn) AppLog.warn('catch', tag + ': ' + ((e && e.message) || e)); } catch (_) {}
  if (window.__DEBUG) { try { console.warn('[' + tag + ']', e); } catch (_) {} }
};
/** AUD-2 (S15): локальная дата ГГГГ-ММ-ДД для имён файлов экспорта */
function localDateStamp(d) {
  d = d || new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
// SPELL_DATABASE — объединение встроенной базы (spells.js) и пользовательских добавлений из localStorage
// SPELLS_BASE определён в spells.js и загружается до app-core.js
var SPELL_DATABASE = (typeof SPELLS_BASE !== 'undefined') ? SPELLS_BASE.slice() : [];
var CLASS_ICONS_MAP = { wizard:"🧙", druid:"🌿", bard:"🎵", cleric:"✝️", paladin:"🛡️", ranger:"🏹", sorcerer:"🔥", warlock:"👁️", artificer:"🔧", both:"✨" };

// ── Мультикласс: миграция и синхронизация ──────────────────────
/** Мигрировать старый формат (char.class/level) → char.classes[] */
function migrateToMulticlass(char) {
  if (char.classes && char.classes.length > 0) return;
  char.classes = [];
  if (char.class) {
    char.classes.push({
      class: char.class,
      level: char.level || 1,
      subclass: char.subclass || "",
      hitDie: edData(char).CLASS_HIT_DICE[char.class] || 8
    });
  }
}

/** Синхронизировать char.class/level/subclass из char.classes[] (обратная совместимость) */
function syncClassFields(char) {
  if (!char.classes || !char.classes.length) return;
  char.class = char.classes[0].class;
  char.subclass = char.classes[0].subclass || "";
  char.level = char.classes.reduce(function(s, c) { return s + c.level; }, 0);
}

/** Проверить, является ли персонаж мультиклассовым */
function isMulticlass(char) {
  return char.classes && char.classes.length > 1;
}

/** Получить строковое описание класса: "Воин 5 / Плут 3" */
function getClassLabel(char) {
  if (!char.classes || char.classes.length <= 1) {
    return char.class || "";
  }
  return char.classes.map(function(c) { return c.class + " " + c.level; }).join(" / ");
}

/** Подпись для карточек и списков. У мультикласса getClassLabel уже несёт уровни
 *  по классам, поэтому подкласс первого класса в строку не идёт — он там врал бы. */
function getClassLine(char) {
  if (!char || !char.class) return "";
  var lvl = char.level || 1;
  if (isMulticlass(char)) return getClassLabel(char) + " · " + lvl + " ур.";
  return char.class + (char.subclass ? " · " + char.subclass : "") + " · " + lvl + " ур.";
}

/** Проверить выполнение требований для мультикласса.
 *  AUD-7 (R8): нужны требования нового класса и КАЖДОГО текущего (PHB стр. 163);
 *  у воина СИЛ 13 можно заменить ЛОВ 13. */
function checkMulticlassPrereqs(char, targetClass) {
  var missing = [];
  var names = {str:"СИЛ",dex:"ЛОВ",con:"ТЕЛ",int:"ИНТ",wis:"МУД",cha:"ХАР"};
  function check(cls, suffix) {
    var reqs = edData(char).MULTICLASS_PREREQUISITES[cls];
    if (!reqs) return;
    Object.keys(reqs).forEach(function(stat) {
      var val = char.stats[stat] || 10;
      if (val >= reqs[stat]) return;
      if (cls === "Воин" && stat === "str" && (char.stats.dex || 10) >= 13) return;
      var msg = (names[stat]||stat) + " " + val + " (нужно " + reqs[stat] + suffix + ")";
      if (missing.indexOf(msg) === -1) missing.push(msg);
    });
  }
  check(targetClass, "");
  var pairs = (typeof getCharClassPairs === "function") ? getCharClassPairs(char) : (char.class ? [{ cls: char.class }] : []);
  pairs.forEach(function(p) { if (p.cls !== targetClass) check(p.cls, " для\u00a0выхода из " + p.cls); });
  return { ok: missing.length === 0, missing: missing };
}

// Стандартные веса предметов D&D 5e для автозаполнения
var ITEM_WEIGHTS = {
  // Оружие
  "кинжал":1,"нож":1,"дротик":0.25,"праща":0,"болт":0.075,"стрела":0.05,
  "короткий меч":2,"длинный меч":3,"рапира":2,"меч":3,"сабля":3,"тесак":2,
  "боевой топор":4,"топор":4,"секира":7,"алебарда":6,"глефа":6,"копьё":3,
  "пика":18,"трезубец":4,"боевой молот":2,"молот":10,"булава":4,"палица":4,
  "моргенштерн":4,"цеп":2,"боевой посох":4,"посох":4,"дубина":2,"жезл":1,
  "лук":2,"короткий лук":2,"длинный лук":2,"арбалет":5,"ручной арбалет":3,
  "тяжёлый арбалет":18,"духовая трубка":1,
  // Броня
  "стёганый доспех":8,"кожаный доспех":10,"проклёпанная кожа":13,
  "кольчужная рубаха":20,"чешуйчатый доспех":45,"кольчуга":55,
  "нагрудник":20,"полукираса":20,"латный доспех":65,
  "щит":6,"небольшой щит":6,
  // Зелья
  "зелье лечения":0.5,"зелье":0.5,"яд":0.5,"масло":1,
  // Приключенческое снаряжение
  "верёвка":10,"верёвка шёлковая":5,"факел":1,"фонарь":2,"масляный фонарь":2,
  "мешок":0.5,"рюкзак":5,"сундук":25,"мешочек":0.1,
  "отмычки":1,"инструменты взломщика":1,"воровской инструмент":1,
  "компонентный мешочек":2,"фокусировка":0,"аркан":0,"святой символ":1,
  "книга заклинаний":3,"гримуар":3,"свиток":0,"пергамент":0,
  "рация":1,"зеркало":0.5,"лупа":0,"подзорная труба":1,
  "паёк":2,"сухой паёк":2,"вода":5,"бурдюк":1,
};

function autoFillItemWeight() {
  const nameEl = $("new-item-name");
  const weightEl = $("new-item-weight");
  if (!nameEl || !weightEl) return;
  const name = nameEl.value.toLowerCase().trim();
  if (!name || parseFloat(weightEl.value) !== 0) return;
  for (const key in ITEM_WEIGHTS) {
    if (name.includes(key) || key.includes(name)) {
      weightEl.value = ITEM_WEIGHTS[key];
      weightEl.style.borderColor = "var(--accent)";
      setTimeout(function(){ weightEl.style.borderColor = ""; }, 1500);
      const hint = $("weight-hint");
      if (hint) { hint.textContent = "✓ автозаполнено"; setTimeout(function(){ hint.textContent=""; }, 2000); }
      return;
    }
  }
}
function setItemQty(n) {
  const el = $("new-item-qty");
  if (el) el.value = n;
}
var characters = [];
var currentId = null;
var currentSpellVersion = "all";
var currentSpellClass = "all";
var currentFilterCategory = "all";
var diceHistory = [];
var currentRestType = null;
var hitDiceToSpend = 0;
var hitDiceBySize = {};
var hpHistory = [];
var abilities = [
{key: "str", name: "Сила"}, {key: "dex", name: "Ловкость"}, {key: "con", name: "Телосложение"},
{key: "int", name: "Интеллект"}, {key: "wis", name: "Мудрость"}, {key: "cha", name: "Харизма"}
];

// PERF-5: старт на DOMContentLoaded, не ждём картинок. Слушатель на window, а не на
// document: событие всплывает до window, поэтому init идёт после всех
// document.addEventListener('DOMContentLoaded') модулей — порядок как при onload.
window.addEventListener("DOMContentLoaded", function() {
try {
const saved = localStorage.getItem("dnd_chars");
const savedSpells = localStorage.getItem("dnd_spells");
const savedHpHistory = localStorage.getItem("dnd_hp_history");
if (saved) characters = _loadCharsSafe(saved);
if (savedSpells) {
  // Пользовательские заклинания (добавленные через UI) — храним отдельно
  // и объединяем с базой, избегая дублей по id
  var userSpells = JSON.parse(savedSpells);
  var baseIds = new Set(SPELL_DATABASE.map(function(s) { return s.id; }));
  var extra = userSpells.filter(function(s) { return !baseIds.has(s.id); });
  // HB-1: бэкфилл легаси — до этой версии признака «своё» не было, а всё, что
  // пережило фильтр по baseIds, по определению создано пользователем.
  extra.forEach(function(s) { if (s) s.homebrew = true; });
  if (extra.length > 0) SPELL_DATABASE = SPELL_DATABASE.concat(extra);
  _backfillHomebrewFlag(characters, new Set(extra.map(function(s) { return s && s.id; })));
}
if (savedHpHistory) hpHistory = JSON.parse(savedHpHistory);
if (typeof loadPacks === "function") loadPacks();
if (typeof _syncRebase === "function") _syncRebase(saved, savedSpells);
} catch(e) { console.error("Ошибка загрузки:", e); _blockSaving("load", e); }
initSaves();
initSkills();
initConditions();
initEffects();
// MENU-8: стартуем на встречающем экране (в разметке он единственный видимый,
// но showScreen ещё и расставляет классы body — от них зависят шапка и сайдбар).
showScreen("home");
renderWeaponPresets();
if (typeof renderDeityDatalist === "function") renderDeityDatalist();
updateVersionBlock(false);
initPersistentStorage();
// DATA-2: авто-снапшот в IndexedDB (app-backup.js), не чаще 1 раза в день
if (!_saveBlocked && typeof initAutoBackup === "function") initAutoBackup();
// E24-0: если есть хоть один 2024-персонаж или дефолт-редакция = 2024 — подгружаем
// данные 2024 (fire-and-forget). Без загрузки 2024-персонаж всё равно рендерится
// (edData падает на фолбэк '2014'), но при бете держим данные наготове.
try {
  var _need24 = (typeof getEdition === "function" && getEdition() === "2024") ||
                (Array.isArray(characters) && characters.some(function(c){ return c && c.edition === "2024"; }));
  if (_need24 && typeof window !== "undefined" && typeof window.ensureEdition2024 === "function") {
    window.ensureEdition2024().catch(function(){ /* фолбэк '2014' в edData */ });
  }
} catch (e) {}
// PERF-4: билды ленивые; если у кого-то из персонажей есть buildId — грузим сразу,
// иначе синхронные подсказки левел-апа (getBuildLevelRec/getBuildRecSubclass) молчат.
try {
  if (Array.isArray(characters) && characters.some(function(c){ return c && c.buildId; }) &&
      typeof window !== "undefined" && typeof window.ensureBuilds === "function") {
    window.ensureBuilds().then(function(){
      if (typeof renderBuildBadge === "function") renderBuildBadge();
    }).catch(function(){});
  }
} catch (e) {}
_openFromLaunchParams();
if (typeof _consumeLaunchFiles === "function") _consumeLaunchFiles();
if (typeof _consumeLaunchPack === "function") _consumeLaunchPack();
});

// INST-1: ярлыки manifest (shortcuts) запускают ./index.html?open=dice|characters.
// Параметр снимаем из адреса, чтобы перезагрузка не открывала окно заново.
function _openFromLaunchParams() {
  var m = /[?&]open=([a-z]+)/.exec(location.search || "");
  if (!m) return;
  try {
    var rest = location.search.replace(/([?&])open=[^&]*&?/, "$1").replace(/[?&]$/, "");
    history.replaceState(history.state, "", location.pathname + rest + location.hash);
  } catch (e) {}
  if (m[1] === "dice" && typeof openDiceModal === "function") openDiceModal();
  else if (m[1] === "characters") showScreen("characters");
}

// АЛХ-ИНТ: вкладка «Ремесло» — карточка алхимии со сводкой из char.craft; остальные ремёсла — позже
function _craftPlural(n, a, b, c) { var m = n % 10, h = n % 100; return n + " " + (m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c); }
function renderCraftHub() {
  var box = $("craft-hub"), ch = getCurrentChar();
  if (!box) return;
  var c = ch && ch.craft, st;
  if (c && typeof c === "object") {
    var herbs = 0, rc = 0, k;
    (Array.isArray(c.inv) ? c.inv : []).forEach(function (it) { herbs += Number(it && it.n) || 0; });
    k = (c.learned || {})[c.ed]; rc = Array.isArray(k) ? k.length : 0;
    st = [_craftPlural(herbs, "трава", "травы", "трав") + " в Сумке", "день " + ((Number(c.day) || 0) + 1), _craftPlural(rc, "рецепт изучен", "рецепта изучено", "рецептов изучено")];
  } else st = ["Котёл ещё не разжигали", "стартовый набор трав ждёт в Сумке"];
  box.innerHTML = "<button type=\"button\" class=\"craft-hub-card\" onclick=\"openCraftScreen()\">" +
    "<span class=\"craft-hub-h\">Алхимия</span>" +
    "<span class=\"craft-hub-sub\">Котёл, травы и зелья: собрать на тропе, сварить, разлить по флаконам — зелья ложатся в Сумку.</span>" +
    "<span class=\"craft-hub-st\">" + st.join(" · ") + "</span><span class=\"craft-hub-go\">Разжечь котёл →</span></button>" +
    "<p class=\"craft-hub-later\"><span>Позже</span>Кузня · Шитьё и кожа · Свитки и чернила</p>";
}
function openCraftScreen() {
  // АЛХ-9: Сумка и Книга лежат в персонаже
  if (!getCurrentChar()) { if (typeof showToast === "function") showToast("Сначала откройте персонажа — алхимия хранится в нём", "warn"); return; }
  showScreen("craft");
  if (typeof ensureCraftUI !== "function") return;
  ensureCraftUI().then(function () { if (typeof openCraft === "function") openCraft(); })
    .catch(function (e) { if (typeof showToast === "function") showToast("Не удалось загрузить алхимию", "error"); if (window.AppLog) AppLog.error("craft", "загрузка экрана: " + ((e && e.message) || e)); });
}

// AUD-2 (S6/S7): запрет записи в localStorage — после сбоя загрузки (иначе
// следующий save перезапишет данные урезанным списком) или после записи из
// другой вкладки (иначе вкладки перетирают друг друга).
var _saveBlocked = null;
function _blockSaving(reason, err) {
  if (_saveBlocked) return;
  _saveBlocked = reason;
  if (window.AppLog) AppLog.error("storage", "сохранение отключено: " + reason + (err ? " — " + ((err && err.message) || err) : ""));
  if (reason === "tab") {
    try { showConfirmModal("Данные изменены в\u00a0другой вкладке",
      "Сохранение в\u00a0этой вкладке отключено, чтобы не\u00a0затереть изменения. Перезагрузить вкладку?",
      function() { window.location.reload(); }, "Перезагрузить", { danger: false, icon: "reset" }); }
    catch (e) { showToast("Данные изменены в\u00a0другой вкладке — перезагрузите страницу", "error"); }
  } else {
    showToast("Ошибка загрузки данных! Сохранение отключено, копия данных — в\u00a0dnd_chars_corrupt. Сделайте экспорт.", "error");
  }
}
// АУД6-2 (D3): полное восстановление заменяет непрочитанные данные — блок после сбоя
// загрузки больше не нужен. Блок «tab» остаётся: там данные на диске целы и новее.
function _unblockAfterRestore() {
  if (_saveBlocked !== "load") return;
  try {
    var rawSpells = localStorage.getItem("dnd_spells");
    if (rawSpells) localStorage.setItem("dnd_spells_corrupt", rawSpells);
  } catch (e) {}
  _saveBlocked = null;
  if (window.AppLog) AppLog.info("storage", "сохранение снова включено: данные восстановлены из\u00a0копии");
}
/** AUD-2 (S6): разбор dnd_chars по одному персонажу; сбой — сырая копия и блок сохранения */
function _loadCharsSafe(raw) {
  var list = null, bad = 0, out = [];
  try { list = JSON.parse(raw); } catch (e) { list = null; }
  if (!Array.isArray(list)) bad = 1;
  else list.forEach(function(c) {
    try { out.push(migrateCharacter(c)); }
    catch (e) { bad++; window.__catchLog("load:char " + (c && c.id), e); }
  });
  if (bad) {
    try { localStorage.setItem("dnd_chars_corrupt", raw); } catch (e) {}
    _blockSaving("load", "не\u00a0прочитано персонажей: " + bad);
  }
  return out;
}
var _STORAGE_KEYS = { dnd_chars: 1, dnd_spells: 1, dnd_hp_history: 1, dnd_packs: 1 };
function _onStorageChange(e) {
  if (!e || !_STORAGE_KEYS[e.key] || _saveBlocked) return;
  if (e.key === "dnd_chars") {
    try { if (e.newValue === JSON.stringify(characters)) return; } catch (_) {}
  }
  _blockSaving("tab");
}
if (typeof window !== "undefined" && window.addEventListener) {
  window.addEventListener("storage", _onStorageChange);
  // AUD-2 (S12): не терять отложенное сохранение при закрытии/сворачивании
  window.addEventListener("pagehide", function() { saveToLocalDebounced.flush(); });
  document.addEventListener("visibilitychange", function() {
    if (document.visibilityState === "hidden") saveToLocalDebounced.flush();
  });
}

// АУД6-1 (D12): когда персонажа открывали на этом устройстве — отдельно от updatedAt, в синхронизацию не идёт.
var CHAR_OPENED_KEY = "dnd_opened";
function _charOpenedMap() {
  try { var m = JSON.parse(localStorage.getItem(CHAR_OPENED_KEY) || "{}"); return m && typeof m === "object" ? m : {}; } catch (e) { return {}; }
}
function _markCharOpened(id) {
  var m = _charOpenedMap(), out = {};
  characters.forEach(function(c) { if (c && m[c.id]) out[c.id] = m[c.id]; });
  out[id] = Date.now();
  try { localStorage.setItem(CHAR_OPENED_KEY, JSON.stringify(out)); } catch (e) {}
}
function _charSeenAt(c, map) { return Math.max(c.updatedAt || c.id || 0, Number((map || _charOpenedMap())[c.id]) || 0); }

// PLAY-3 (PT-035): updatedAt текущего героя — при любом изменении его данных,
// а не только из updateChar/calcStats. Снимок для сравнения снимается в конце loadCharacter.
var _curCharSnap = { id: null, json: "" };
function _stampCurrentCharUpdated() {
var c = getCurrentChar();
if (!c) return;
var u = c.updatedAt, d = c._draft;
c.updatedAt = 0;
delete c._draft;
var json = JSON.stringify(c);
c.updatedAt = u;
if (d) c._draft = d;
if (_curCharSnap.id === c.id && _curCharSnap.json !== json) c.updatedAt = Date.now();
_curCharSnap.id = c.id;
_curCharSnap.json = json;
}

// АУД6-2 (D8): возвращает false, если на диск ничего не попало
function saveToLocal() {
if (_saveBlocked) return false;
try {
_stampCurrentCharUpdated();
localStorage.setItem("dnd_chars", JSON.stringify(characters));
// Сохраняем только заклинания добавленные пользователем (не из базы spells.js)
var baseIds = new Set((typeof SPELLS_BASE !== 'undefined') ? SPELLS_BASE.map(function(s){return s.id;}) : []);
var userSpells = SPELL_DATABASE.filter(function(s){ return !baseIds.has(s.id); });
localStorage.setItem("dnd_spells", JSON.stringify(userSpells));
localStorage.setItem("dnd_hp_history", JSON.stringify(hpHistory));
if (typeof syncSchedule === "function") syncSchedule();
return true;
} catch(e) {
console.error("Ошибка сохранения:", e);
// PERF-5: переполнение хранилища — отдельное сообщение с тем, что делать
var quota = e && (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED" || e.code === 22 || e.code === 1014);
showToast(quota
  ? "Хранилище браузера переполнено — изменения не\u00a0сохранены. Сделайте экспорт персонажей и\u00a0очистите историю хитов или\u00a0журнал."
  : "Ошибка сохранения данных!", "error");
return false;
}
}

// DATA-1: persistent storage — просим браузер не вытеснять localStorage/IndexedDB
// при нехватке места на устройстве (иначе данные могут пропасть без ведома пользователя)
let storagePersisted = null; // null = API недоступен / ответ ещё не получен
function initPersistentStorage() {
try {
if (typeof navigator === "undefined" || !navigator.storage || !navigator.storage.persist) {
  if (window.AppLog) AppLog.info("storage", "persistent storage API недоступен");
  updateStorageStatus();
  return;
}
navigator.storage.persisted()
  .then(function(already) { return already || navigator.storage.persist(); })
  .then(function(granted) {
    storagePersisted = !!granted;
    if (window.AppLog) AppLog.info("storage", granted ? "хранилище защищено от\u00a0вытеснения" : "браузер отказал в\u00a0persistent storage", { persisted: !!granted });
    updateStorageStatus();
  })
  .catch(function(e) {
    if (window.AppLog) AppLog.warn("storage", "persist() ошибка: " + ((e && e.message) || e));
    updateStorageStatus();
  });
} catch(e) { console.error("Ошибка persistent storage:", e); }
}

function _formatStorageBytes(n) {
var mb = n / (1024 * 1024);
if (mb >= 1024) return (mb / 1024).toFixed(1) + " ГБ";
if (mb >= 100) return Math.round(mb) + " МБ";
if (mb >= 1) return mb.toFixed(1) + " МБ";
return Math.max(1, Math.round(n / 1024)) + " КБ";
}

function updateStorageStatus() {
var el = $("storage-status");
if (!el) return;
var parts = [];
if (storagePersisted === true) parts.push("🔒 защищено от\u00a0вытеснения");
else if (storagePersisted === false) parts.push("⚠️ не\u00a0защищено — браузер может стереть при\u00a0нехватке места");
var done = function() {
  if (!parts.length) { el.hidden = true; return; }
  el.textContent = "Хранилище: " + parts.join(" · ");
  el.hidden = false;
};
if (typeof navigator !== "undefined" && navigator.storage && navigator.storage.estimate) {
  navigator.storage.estimate().then(function(est) {
    if (est && est.usage != null && est.quota) {
      parts.push("занято " + _formatStorageBytes(est.usage) + " из " + _formatStorageBytes(est.quota));
    }
    done();
  }).catch(done);
} else {
  done();
}
}

// MENU-8 / STYLE-8M-2: экранов шесть — встречающее меню, выбор персонажа,
// лист и три страницы сервиса. Глубина нужна двум вещам: history-stack пушит
// слой только при движении ВПЕРЁД, а «←» возвращает по стеку переходов.
// Страницы сервиса стоят ГЛУБЖЕ листа: в них заходят и с меню, и с листа
// («Настройки оформления» в сайдбаре), и возврат обязан вести туда, откуда
// пришли, — при равной с листом глубине переход считался бы движением назад.
// STYLE-8M-2b: гайд билда и план развития стоят ещё глубже (4) — в них заходят
// со «Справки»-глубины и с листа, и возврат обязан вести на экран входа.
// LVL-6: «Развитие» стало вкладкой листа и из карты экранов ушло. «Об умении»
// и «План класса» открываются уже из него и остаются экранами глубины 4, чтобы
// «←» возвращал на вкладку «Развитие» (лист — глубина 2, стек это переживает).
var SCREEN_DEPTH = { home: 0, characters: 1, character: 2, data: 3, settings: 3, about: 3,
                     help: 3, wiki: 2.5, craft: 2.5, wikiclass: 3, wikilore: 3, builds: 3, buildguide: 4, buildplan: 4, abilityinfo: 3,
                     featureinfo: 4, levelup: 3, rest: 3, magiccatalog: 3, gearcatalog: 3,
                     hphistory: 3, spellsearch: 3, itemref: 3, dmref: 3, abilgen: 3, mclayout: 3,
                     monsters: 3, monsterform: 3, books: 4, homebrew: 4, wildshape: 3, creator: 2 };
// Экраны-страницы: у них нет своего персонажа, currentId не трогаем — иначе
// «Настройки» с листа выбрасывали бы из персонажа.
var PAGE_SCREENS = ["data", "settings", "about", "help", "wiki", "wikiclass", "wikilore", "builds", "buildguide", "buildplan", "abilityinfo",
                    "featureinfo", "levelup", "rest", "magiccatalog", "gearcatalog",
                    "hphistory", "spellsearch", "itemref", "dmref", "abilgen", "mclayout",
                    "monsters", "monsterform", "books", "homebrew", "wildshape", "creator", "craft"];
var PAGE_TITLES = { data: "Данные", settings: "Настройки", about: "О\u00a0версии",
                    help: "Справочник", wiki: "Справочник", wikiclass: "Классы", wikilore: "Справочник", builds: "Готовые билды",
                    buildguide: "Гайд по\u00a0билду", buildplan: "План развития",
                    featureinfo: "Умение", levelup: "Повышение уровня", rest: "Отдых",
                    magiccatalog: "Каталог магических предметов", gearcatalog: "Каталог снаряжения",
                    hphistory: "История здоровья", spellsearch: "Поиск заклинаний", itemref: "Справка по\u00a0предметам", dmref: "Шпаргалка мастера",
                    abilgen: "Характеристики", mclayout: "Классы и\u00a0уровни",
                    monsters: "Бестиарий", monsterform: "Свой монстр", books: "Книги и\u00a0дополнения", homebrew: "Хоумбрю", wildshape: "Дикий облик",
                    creator: "Новый персонаж", craft: "Алхимия" };
// STYLE-8M-3: повышение уровня и отдых — экраны поверх листа: они зовут
// loadCharacter посреди своего сценария, и лист перерисовывается под ними,
// не переключая экран (иначе результат пропадал бы до кнопки «Готово»).
var SHEET_FLOW_SCREENS = ["levelup", "rest", "creator"];
// Стек экранов, из которых уходили вперёд. Не персистится — в рамках сессии.
var _screenStack = [];

/** Имя видимого экрана (без призрака перехода). */
function currentScreenName() {
  var el = document.querySelector('div[id^="screen-"]:not(.hidden):not(.screen-ghost)');
  return el ? el.id.replace("screen-", "") : null;
}

/** Возврат на экран, из которого пришли; из корня — во встречающее меню. */
function screenBack() {
  // PT-285: в стеке мог остаться сам текущий экран или равный по глубине —
  // такой «возврат» никуда не вёл; срезаем их.
  var _cur = document.querySelector('div[id^="screen-"]:not(.hidden):not(.screen-ghost)');
  var _cn = _cur ? _cur.id.replace("screen-", "") : null;
  while (_cn && _screenStack.length && (SCREEN_DEPTH[_screenStack[_screenStack.length - 1]] || 0) >= (SCREEN_DEPTH[_cn] || 0)) _screenStack.pop();
  showScreen(_screenStack.length ? _screenStack[_screenStack.length - 1] : "home");
}

/**
 * STYLE-8M-2b: закрыть видимые модалки перед уходом на экран-страницу.
 * Модалка `fixed` и осталась бы висеть поверх нового экрана: справка
 * открывается из дайс-модалки, план развития — из окна повышения уровня,
 * гайд билда — сразу после применения билда из пикера.
 * Видимость проверяем по getClientRects: класс .active остаётся и на
 * спрятанных элементах (гоча 8M-2a), а offsetParent у position:fixed
 * (форма предмета) всегда null — по нему видимая модалка читалась бы как
 * скрытая (гоча 8M-3).
 */
function _modalVisible(el) {
  return !!el && el.getClientRects().length > 0;
}
function _closeOpenModals() {
  var m = document.querySelectorAll('.modal.active');
  for (var i = m.length - 1; i >= 0; i--) {
    if (!_modalVisible(m[i])) continue;
    if (typeof closeModal === "function") closeModal(m[i].id);
    else m[i].classList.remove("active");
  }
}

/** Кнопка «←» в шапке — тот же возврат по стеку. */
function headerBack() {
  screenBack();
}

// Escape на странице сервиса возвращает назад — раньше это делал обработчик
// модалки настроек. Модалки поверх страницы ловят Escape своими обработчиками
// и до этого не доходит: у них он вызывается раньше и закрывает верхний слой.
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape" || e.defaultPrevented) return; // Esc уже погасил тур
  // Проверяем именно ВИДИМУЮ модалку: класс .active может остаться на скрытом
  // элементе, и тогда Escape на странице переставал бы работать вовсе.
  var m = document.querySelectorAll('.modal.active, .confirm-modal-overlay.active');
  for (var i = 0; i < m.length; i++) if (_modalVisible(m[i])) return;
  var _cur = currentScreenName();
  if (PAGE_SCREENS.indexOf(_cur) < 0 && _cur !== "characters") return;
  // Escape ≡ «← Назад» самой страницы: у каталогов возврат восстанавливает
  // форму предмета, у повышения уровня — довершает сценарий «Развития».
  var _pb = document.querySelector("#screen-" + _cur + " .page-back");
  if (_pb) _pb.click(); else screenBack();
});

// РД-1: в тестовом режиме редизайна десять форм открываются экраном-страницей.
// Механика окна (классы, история, фокус, свайп) не меняется: в коробку
// добавляется шапка .page-head, заголовок окна переезжает в неё, «← Назад»
// жмёт крестик окна — тот уже зовёт нужную close-функцию.
var RD_SCREEN_MODALS = ["add-spell-modal", "item-modal", "weapon-modal", "add-npc-modal",
                        "add-ally-modal", "add-companion-modal", "srd-npc-modal",
                        "class-choice-modal", "notes-entry-modal", "asi-modal", "subclass-modal"];
function _rdScreenOpen(m) {
  return m.classList.contains("active") || m.classList.contains("open");
}
function initRdScreens() {
  RD_SCREEN_MODALS.forEach(function (id) {
    var m = $(id);
    var box = m && m.firstElementChild;
    if (!box || box.querySelector(".page-head")) return;
    var close = box.querySelector(".modal-close, .notes-modal-close");
    var title = box.querySelector("h3, h4");
    var head = document.createElement("div");
    head.className = "page-head";
    if (title) { title.classList.add("page-title"); head.appendChild(title); }
    var back = document.createElement("button");
    back.type = "button";
    back.className = "page-back";
    back.textContent = "← Назад";
    back.onclick = function () { if (close) close.click(); };
    head.appendChild(back);
    box.insertBefore(head, box.firstChild);
    m.classList.add("rd-screen");
  });
}
// Разметка форм стоит ниже скриптов (notes-entry-modal) — ждём весь DOM.
document.addEventListener("DOMContentLoaded", initRdScreens);
// Escape на экране-форме ≡ «← Назад»; окно подтверждения поверх закрывается первым.
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape" || e.defaultPrevented) return;
  var over = document.querySelectorAll('.modal.active:not(.rd-screen), .confirm-modal-overlay.active:not(.rd-screen)');
  for (var i = 0; i < over.length; i++) if (_modalVisible(over[i])) return;
  var top = null;
  RD_SCREEN_MODALS.forEach(function (id) { var m = $(id); if (m && _rdScreenOpen(m)) top = m; });
  var back = top && top.querySelector(".page-back");
  if (back) { e.preventDefault(); back.click(); }
});

// РЕВ-4: Esc закрывает верхнюю модалку — окно подтверждения и «Добавить предмет»
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape" || e.defaultPrevented || typeof topLayer !== "function") return;
  var t = topLayer();
  if (!t) return;
  var btn = t.id === "confirm-modal" ? $("confirm-modal-cancel")
          : t.id === "item-modal" ? t.querySelector(".modal-close") : null;
  if (btn) { e.preventDefault(); btn.click(); }
});

// ── MOTION: переход между экранами ──────────────────────────────
// Уходящий экран улетает в сторону, входящий приезжает навстречу: вперёд
// (меню → лист) — влево/справа, назад — зеркально.
// Уходящий на время анимации становится fixed-«призраком» по СВОИМ же
// координатам (getBoundingClientRect): два экрана в общем потоке толкали бы
// друг друга и входящий рисовался бы под уходящим. Координаты снимаем до
// смены классов body — они меняют поля (шапка/сайдбар) мгновенно.
var _screenAnimMs = 300;
var _screenGhost = null;
var _screenGhostTimer = null;

/** Уважает системную настройку «меньше движения». */
function _screenMotionOk() {
  try { return !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  catch (e) { return false; }
}

/** Убрать призрака и вернуть элементу его обычное состояние. */
function _screenGhostDrop() {
  if (_screenGhostTimer) { clearTimeout(_screenGhostTimer); _screenGhostTimer = null; }
  var g = _screenGhost;
  _screenGhost = null;
  if (!g) return;
  g.classList.remove("screen-ghost", "screen-leave-fwd", "screen-leave-back");
  if (g.__screenCss) { g.setAttribute("style", g.__screenCss); } else { g.removeAttribute("style"); }
  g.__screenCss = null;
  g.classList.add("hidden");
}

/** Заморозить уходящий экран на месте и отправить его за край. */
function _screenGhostStart(el, back) {
  _screenGhostDrop();                       // быстрый повторный переход — старого призрака долой
  var r = el.getBoundingClientRect();
  if (!r.width || !r.height) return;
  el.__screenCss = el.getAttribute("style");
  el.classList.remove("hidden");
  el.style.position = "fixed";
  el.style.top = r.top + "px";
  el.style.left = r.left + "px";
  el.style.width = r.width + "px";
  el.style.height = r.height + "px";
  el.style.margin = "0";
  el.classList.add("screen-ghost", back ? "screen-leave-back" : "screen-leave-fwd");
  _screenGhost = el;
  _screenGhostTimer = setTimeout(_screenGhostDrop, _screenAnimMs);
}

/** Въезд входящего экрана. Класс снимается сам — иначе он не перезапустится. */
function _screenEnter(el, back) {
  if (!el) return;
  var cls = back ? "screen-enter-back" : "screen-enter-fwd";
  el.classList.remove("screen-enter-fwd", "screen-enter-back");
  void el.offsetWidth;                      // перезапуск анимации при повторном входе
  el.classList.add(cls);
  setTimeout(function () { el.classList.remove(cls); }, _screenAnimMs);
}

// PLAY-3 (PT-017): пустой «Новый Герой», которого ни разу не правили,
// не остаётся в списке после выхода в меню или к списку персонажей.
function _purgeDraftChars() {
var drafts = characters.filter(function(c) { return c && c._draft; });
if (!drafts.length) return;
drafts.forEach(function(d) {
  // Пересчёты при открытии листа меняют данные сами, поэтому «тронут» = имя, раса или класс
  if (d.name !== DEFAULT_CHARACTER.name || d.race || d.class || (d.classes && d.classes.length)) { delete d._draft; return; }
  characters = characters.filter(function(c) { return c !== d; });
  if (typeof syncTombstone === "function") syncTombstone(d.id);
  if (currentId === d.id) currentId = null;
});
saveToLocal();
}

function showScreen(screenName) {
if (screenName !== "creator" && typeof _crUnmountPanels === "function") _crUnmountPanels();
if (screenName !== "creator" && currentScreenName() === "creator" && typeof creatorEditLeave === "function") creatorEditLeave(screenName);
// МАСТ-6: возврат в мастер (из поиска заклинаний и т.п.) — шаг перерисовывается по свежим данным
if (screenName === "creator" && currentScreenName() !== "creator" && typeof creatorRender === "function") setTimeout(creatorRender, 0);
if (screenName === "home" || screenName === "characters") _purgeDraftChars();
const homeScreen = $("screen-home");
const charactersScreen = $("screen-characters");
const characterScreen = $("screen-character");
const characterTabs = $("character-tabs");
const statusBar = $("status-bar");
const hamburger = $("nav-hamburger");
const headerBack = $("header-back");

// Кто уходит и в какую сторону — считаем ДО того, как экраны спрятаны.
if (typeof _screenScroll === "undefined") window._screenScroll = {};
var _leavingEl = document.querySelector('div[id^="screen-"]:not(.hidden):not(.screen-ghost)');
if (_leavingEl) _screenScroll[_leavingEl.id.replace("screen-", "")] = window.pageYOffset || document.documentElement.scrollTop || 0;
var _leaving = document.querySelector('div[id^="screen-"]:not(.hidden):not(.screen-ghost)');
var _fromName = _leaving ? _leaving.id.replace("screen-", "") : null;
var _back = false;
if (_leaving) {
  if (_fromName === screenName || !_screenMotionOk()) _leaving = null;
  else _back = (SCREEN_DEPTH[screenName] || 0) < (SCREEN_DEPTH[_fromName] || 0);
}

// Стек возврата: вперёд — запоминаем, откуда ушли; назад — срезаем до цели.
// Переход на РАВНОЙ глубине (одна страница сервиса сменила другую) стек не
// трогает: иначе он обнулялся бы и «←» уводил в меню вместо экрана входа.
if (_fromName && _fromName !== screenName) {
  var _dTo = SCREEN_DEPTH[screenName] || 0, _dFrom = SCREEN_DEPTH[_fromName] || 0;
  if (_dTo > _dFrom) {
    _screenStack.push(_fromName);
  } else if (_dTo < _dFrom) {
    var _si = _screenStack.lastIndexOf(screenName);
    _screenStack.length = _si >= 0 ? _si : 0;
  }
}

// Замер только пока экран на виду: у display:none размеры нулевые.
if (_leaving) _screenGhostStart(_leaving, _back);

var _all = document.querySelectorAll('div[id^="screen-"]');
for (var _i = 0; _i < _all.length; _i++) _all[_i].classList.add("hidden");
// Три строки выше спрятали бы и призрака — возвращаем его на время полёта.
if (_screenGhost) _screenGhost.classList.remove("hidden");
if (characterTabs) characterTabs.classList.add("hidden");
if (statusBar) statusBar.classList.remove("visible");
if (hamburger) hamburger.classList.add("hidden");
if (headerBack) headerBack.classList.add("hidden");

// Маркер для CSS: без выбранного персонажа скрываем right-rail и табы
// в сайдбаре (они всё равно ничего не делают), оставляя переключатель темы.
document.body.classList.toggle("no-character", screenName !== "character");
// Встречающий экран занимает всё окно — на нём прячется и шапка.
document.body.classList.toggle("screen-home", screenName === "home");
// Экран выбора персонажа тоже читается как меню — шапка и сайдбар на нём
// скрыты, возврат несёт строка «← Назад» внутри страницы.
document.body.classList.toggle("screen-page", PAGE_SCREENS.indexOf(screenName) >= 0 || screenName === "characters");

if (PAGE_SCREENS.indexOf(screenName) >= 0) {
// Страница сервиса: персонаж не сбрасывается — на неё заходят и с листа.
var pageEl = $("screen-" + screenName);
if (pageEl) pageEl.classList.remove("hidden");
if (headerBack) headerBack.classList.remove("hidden");
closeDrawer();
updateHeaderTitle();
try {
  // PT-023: возврат на страницу сервиса — на прежнее место, вход вперёд — наверх
  var _restoreY = (_fromName && (SCREEN_DEPTH[screenName] || 0) < (SCREEN_DEPTH[_fromName] || 0)) ? (_screenScroll[screenName] || 0) : 0;
  window.scrollTo({ top: _restoreY, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = _restoreY;
  if (document.body) document.body.scrollTop = _restoreY;
} catch(e) { window.__catchLog && window.__catchLog('core:showScreen-scroll', e); }
} else if (screenName === "home" || screenName === "characters") {
if (screenName === "home" && homeScreen) homeScreen.classList.remove("hidden");
if (screenName === "characters") {
  if (charactersScreen) charactersScreen.classList.remove("hidden");
  if (headerBack) headerBack.classList.remove("hidden");
}
closeDrawer();
currentId = null;
// UI6-1: вне листа нет активного персонажа — возвращаем акцент к ручному
// выбору/золоту (иначе после удаления активного персонажа или выхода
// висел бы классовый цвет предыдущего).
if (typeof _refreshAccent === 'function') _refreshAccent();
updateHeaderTitle();
renderCharacterList();
updateStorageStatus();
// Нет активного персонажа — прячем плавающий чип активных эффектов.
if (typeof renderActiveEffectsFab === "function") renderActiveEffectsFab();
// Возврат к списку/меню всегда скроллит наверх (кнопка «←» и браузерный
// Back через history-stack оба приходят сюда).
try {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  if (document.body) document.body.scrollTop = 0;
  if (charactersScreen) charactersScreen.scrollTop = 0;
} catch(e) { window.__catchLog && window.__catchLog('core:showScreen-scroll', e); }
} else {
if (characterScreen) characterScreen.classList.remove("hidden");
if (characterTabs) characterTabs.classList.remove("hidden");
if (hamburger) hamburger.classList.remove("hidden");
if (headerBack) headerBack.classList.remove("hidden");
updateHeaderTitle();
updateStatusBar();
// PLAY2-7 (PT-124): возврат на лист со страницы сервиса — на прежнее место
if (_fromName && (SCREEN_DEPTH[screenName] || 0) < (SCREEN_DEPTH[_fromName] || 0) && _screenScroll[screenName]) {
  try { window.scrollTo({ top: _screenScroll[screenName], left: 0, behavior: "auto" }); } catch(e) { window.__catchLog && window.__catchLog('core:showScreen-scroll', e); }
}
}

if (_leaving) {
  _screenEnter($("screen-" + screenName), _back);
}
}
function updateHeaderTitle() {
var avatarEl = $("header-avatar");
var subtitleEl = $("header-subtitle");
var AVATAR_FALLBACK_HTML = '<img class="header-avatar-fallback" src="assets/avatar-fallback.webp" alt="">';
// STYLE-8M-2: на странице сервиса в шапке стоит её название — персонаж при
// этом может быть открыт (в «Настройки» заходят и с листа).
var _page = currentScreenName();
if (PAGE_TITLES[_page]) {
  $("header-title").textContent = PAGE_TITLES[_page];
  if (avatarEl) avatarEl.innerHTML = AVATAR_FALLBACK_HTML;
  if (subtitleEl) subtitleEl.textContent = "";
  return;
}
if (!currentId) {
  // MENU-8: шапка вне листа видна только на экране выбора персонажа —
  // на встречающем она скрыта (body.screen-home), поэтому заголовок именно про выбор.
  $("header-title").textContent = "Выбор персонажа";
  if (avatarEl) avatarEl.innerHTML = AVATAR_FALLBACK_HTML;
  if (subtitleEl) subtitleEl.textContent = "";
  syncDrawerHeader("Выбор персонажа", null);
  return;
}
var char = getCurrentChar();
if (char && char.name) {
  $("header-title").textContent = escapeHtml(char.name);
} else {
  $("header-title").textContent = "Мой Персонаж D&D 5e";
}
if (avatarEl) {
  if (char && safeImageSrc(char.avatar)) {
    avatarEl.innerHTML = "<img src=\"" + escapeHtml(safeImageSrc(char.avatar)) + "\" alt=\"\">";
  } else if (char && char.class) {
    avatarEl.innerHTML = getClassIcon(char.class);
  } else {
    avatarEl.innerHTML = AVATAR_FALLBACK_HTML;
  }
}
if (subtitleEl && char) {
  // LVL-3: в шапке стоял char.class — то есть ПЕРВЫЙ класс. У Плут 2 / Монах 2
  // второго класса не было видно нигде на экране, с этого и началась жалоба.
  var parts = [];
  var _cls = getClassLabel(char);
  if (_cls) parts.push(_cls);
  if (char.race) parts.push(char.race);
  subtitleEl.textContent = parts.join(" · ");
} else if (subtitleEl) {
  subtitleEl.textContent = "";
}
// STYLE-8L: шапка сайдбара повторяет шапку приложения. Синка только в
// openDrawer() не хватало: на ПК ≥1200 сайдбар статичен и не открывается,
// там вечно висело «Персонаж».
syncDrawerHeader(char && char.name ? char.name : "Персонаж", char);
}
// Имя и «класс · раса» в шапке сайдбара. char может быть null (экран выбора).
function syncDrawerHeader(name, char) {
var nameEl = $("drawer-char-name");
var subEl = $("drawer-char-sub");
if (nameEl) nameEl.textContent = name;
if (subEl) {
  var parts = [];
  var cls = char ? getClassLabel(char) : "";
  if (cls) parts.push(cls);
  if (char && char.race) parts.push(char.race);
  subEl.textContent = parts.join(" · ");
}
}
function switchTab(tabName, btnEl) {
  if (window.AppLog) AppLog.action('nav', 'вкладка → ' + tabName);
  // UI-6: тактильная отдача при переключении вкладок
  try { if (navigator.vibrate) navigator.vibrate(10); } catch(e) { window.__catchLog && window.__catchLog('core:switchTab-vibrate', e); }
  // РД-3: «Главная» и «Характ.» — две половины #tab-sheet, кнопки панели — .rd-tab
  var _btnTab = tabName;
  if (tabName === "stats") tabName = "sheet";
  if (tabName === "sheet") _rdSheetView(_btnTab === "stats" ? "stats" : "main");
  document.querySelectorAll(".tab-content").forEach(function(tab) { tab.classList.remove("active"); });
  document.querySelectorAll(".tab-btn").forEach(function(btn) { btn.classList.remove("active"); });
  var tabElement = $("tab-" + tabName);
  if (tabElement) tabElement.classList.add("active");
  // Highlight tab btn
  var activeBtn = btnEl ? btnEl.closest(".tab-btn") : document.querySelector(".tab-btn.rd-tab[data-tab='" + _btnTab + "']");
  if (activeBtn) activeBtn.classList.add("active");
  // Highlight drawer item
  document.querySelectorAll(".drawer-item").forEach(function(el) { el.classList.remove("drawer-item-active"); });
  var drawerItem = document.querySelector(".drawer-item[data-drawer-tab='" + tabName + "']");
  if (drawerItem) drawerItem.classList.add("drawer-item-active");
  var _hb = $("nav-hamburger");
  if (_hb) _hb.classList.toggle("is-on", !activeBtn && !!drawerItem);
  try {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    if (tabElement) tabElement.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  } catch(e) { window.__catchLog && window.__catchLog('core:switchTab-scroll', e); }
  if (tabName === "progress") { if (typeof openProgressTab === "function") openProgressTab(); }
  if (tabName === "party")   { openPartyTab(); }
  if (tabName === "battle")  { openBattleTab(); }
  if (tabName === "journal") { renderJournal(); }
  if (tabName === "craft")   { renderCraftHub(); }
  if (tabName === "notes")   { if (typeof renderNotes === "function") renderNotes(); }
  // TOUR-1: авто-старт интерактивного тура при первом заходе на вкладку (sheet/прочее — no-op).
  if (typeof maybeStartTabTour === "function") maybeStartTabTour(_btnTab);
}

// РД-3: блоки старого листа, которые живут на «Характ.»; остальное — «Главная».
// Демо-лист (#sheet2) делится CSS по data-rd-view. Деление действует только на телефоне (style.css).
var RD_STATS_BLOCKS = "#stats-collapse-btn, #abilities-region, .legacy-saves-card, .legacy-skills-card, #prof-card";
function _rdSheetView(view) {
  var tab = $("tab-sheet");
  if (!tab) return;
  tab.setAttribute("data-rd-view", view);
  tab.querySelectorAll(".rd-off").forEach(function(el) { el.classList.remove("rd-off"); });
  if (view !== "stats") {
    tab.querySelectorAll(RD_STATS_BLOCKS).forEach(function(el) { el.classList.add("rd-off"); });
    return;
  }
  (function walk(node) {
    for (var i = 0; i < node.children.length; i++) {
      var el = node.children[i];
      if (el.id === "sheet2" || el.matches(RD_STATS_BLOCKS)) continue;
      if (el.querySelector(RD_STATS_BLOCKS)) walk(el);
      else el.classList.add("rd-off");
    }
  })(tab);
}

function openDrawer() {
  var drawer = $("side-drawer");
  var overlay = $("drawer-overlay");
  if (drawer) drawer.classList.remove("hidden");
  if (overlay) overlay.classList.remove("hidden");
  // Sync char name (поле листа могли править прямо сейчас — оно свежее модели)
  var nameEl = $("char-name");
  syncDrawerHeader((nameEl && nameEl.value) || "Персонаж", getCurrentChar());
  setTimeout(function() {
    if (drawer) drawer.classList.add("open");
    if (overlay) overlay.classList.add("open");
  }, 10);
}
function closeDrawer() {
  var drawer = $("side-drawer");
  var overlay = $("drawer-overlay");
  if (drawer) drawer.classList.remove("open");
  if (overlay) overlay.classList.remove("open");
  setTimeout(function() {
    if (drawer) drawer.classList.add("hidden");
    if (overlay) overlay.classList.add("hidden");
  }, 300);
}

// Show hamburger when character is loaded
function showCharacterNav() {
  var hamburger = $("nav-hamburger");
  var tabs = $("character-tabs");
  var back = $("header-back");
  if (hamburger) hamburger.classList.remove("hidden");
  if (tabs) tabs.classList.remove("hidden");
  if (back) back.classList.remove("hidden");
}
function hideCharacterNav() {
  var hamburger = $("nav-hamburger");
  var tabs = $("character-tabs");
  var back = $("header-back");
  if (hamburger) hamburger.classList.add("hidden");
  if (tabs) tabs.classList.add("hidden");
  if (back) back.classList.add("hidden");
}

// UI-6: Свайпы — горизонтальные жесты между вкладками + edge-swipe для drawer.
// Порядок вкладок в нижней панели: sheet → spells → inventory → battle.
(function() {
  var SWIPE_TABS = ["sheet", "stats", "spells", "inventory", "battle", "notes"];
  var TAB_THRESHOLD = 60;   // px по X для смены вкладки
  var Y_TOLERANCE   = 50;   // px по Y — иначе считаем вертикальным скроллом
  var EDGE_ZONE     = 24;   // px от правого края — зона активации drawer
  var DRAWER_THRESHOLD = 50;

  var startX = 0, startY = 0, startTarget = null, startTime = 0;

  function isInteractive(el) {
    if (!el) return false;
    var tag = (el.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || tag === "button") return true;
    if (el.isContentEditable) return true;
    var node = el;
    while (node && node !== document.body) {
      if (node.classList) {
        if (node.classList.contains("fs-scale-slider")) return true;
        if (node.classList.contains("modal")) return true;
        if (node.classList.contains("side-drawer")) return true;
      }
      try {
        var cs = window.getComputedStyle(node);
        if ((cs.overflowX === "auto" || cs.overflowX === "scroll") && node.scrollWidth > node.clientWidth + 2) {
          return true;
        }
      } catch(e) { window.__catchLog && window.__catchLog('core:isScrollableX', e); }
      node = node.parentNode;
    }
    return false;
  }

  function currentActiveTab() {
    var btn = document.querySelector(".tab-btn.active");
    return btn ? btn.getAttribute("data-tab") : null;
  }

  document.addEventListener("touchstart", function(e) {
    if (!e.touches || e.touches.length !== 1) { startTarget = null; return; }
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    startTarget = e.target;
    startTime = Date.now();
  }, { passive: true });

  document.addEventListener("touchend", function(e) {
    if (!startTarget) return;
    var endX = e.changedTouches[0].clientX;
    var endY = e.changedTouches[0].clientY;
    var dx = endX - startX;
    var dy = endY - startY;
    var dt = Date.now() - startTime;
    var target = startTarget;
    startTarget = null;

    var drawer = $("side-drawer");
    var charScreen = $("screen-character");
    if (!drawer || !charScreen || charScreen.classList.contains("hidden") || !currentId) return;
    if (Math.abs(dy) > Y_TOLERANCE) return;
    if (Math.abs(dx) < DRAWER_THRESHOLD) return;
    if (dt > 600) return;

    // 1) Edge-swipe от правого края → открыть drawer (свайп влево)
    var vw = window.innerWidth || document.documentElement.clientWidth;
    if (startX >= vw - EDGE_ZONE && dx < -DRAWER_THRESHOLD && !drawer.classList.contains("open")) {
      openDrawer();
      return;
    }
    // 2) Закрыть открытый drawer свайпом вправо
    if (drawer.classList.contains("open") && dx > DRAWER_THRESHOLD) {
      closeDrawer();
      return;
    }
    if (drawer.classList.contains("open")) return;

    // 3) Свайпы между вкладками — только когда касание стартовало внутри .tab-content
    if (isInteractive(target)) return;
    var inTabContent = target.closest && target.closest(".tab-content");
    if (!inTabContent) return;
    if (Math.abs(dx) < TAB_THRESHOLD) return;

    var current = currentActiveTab();
    var tabs = SWIPE_TABS;
    var idx = tabs.indexOf(current);
    if (idx < 0) return;
    var nextIdx = dx < 0 ? idx + 1 : idx - 1;
    if (nextIdx < 0 || nextIdx >= tabs.length) return;
    switchTab(tabs[nextIdx], null);
  }, { passive: true });
})();

// Шторка (модалка на телефоне) закрывается свайпом вниз — если её содержимое
// прокручено к началу. Закрываем тем же, что и крестик, иначе — closeModal.
(function() {
  var SHEET_SEL = ".modal.active .modal-content, .confirm-modal-box, .conc-details-box, .notes-modal";
  var sheet = null, startX = 0, startY = 0, startTime = 0, dy = 0, engaged = false;

  function scrolledDown(el) {
    for (var n = el; n && n !== document.body; n = n.parentNode) {
      if (n.scrollTop > 0) return true;
      if (n === sheet) break;
    }
    return false;
  }
  function closeAction(s) {
    var btn = s.querySelector('.modal-close, [aria-label="Закрыть"]');
    if (btn) return function() { btn.click(); };
    var ov = s.closest(".modal");
    if (ov && ov.id) return function() { closeModal(ov.id); };
    return null;
  }
  function reset(s) { s.style.transition = ""; s.style.transform = ""; }

  document.addEventListener("touchstart", function(e) {
    sheet = null;
    if (!e.touches || e.touches.length !== 1) return;
    if (!window.matchMedia || !matchMedia("(max-width: 767px)").matches) return;
    var t = e.target;
    if (!t.closest || t.closest("textarea, input[type=range]")) return;
    var s = t.closest(SHEET_SEL);
    if (!s || s.classList.contains("closing")) return;
    sheet = s;
    if (scrolledDown(t)) { sheet = null; return; }
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    startTime = Date.now();
    dy = 0; engaged = false;
  }, { passive: true });

  document.addEventListener("touchmove", function(e) {
    if (!sheet) return;
    var mx = e.touches[0].clientX - startX;
    var my = e.touches[0].clientY - startY;
    if (!engaged) {
      if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
      if (my <= 0 || Math.abs(mx) > my) { sheet = null; return; }
      engaged = true;
      sheet.style.transition = "none";
    }
    dy = Math.max(0, my);
    sheet.style.transform = "translateY(" + dy + "px)";
    if (e.cancelable) e.preventDefault();
  }, { passive: false });

  function end() {
    var s = sheet;
    sheet = null;
    if (!s || !engaged) return;
    var v = dy / Math.max(1, Date.now() - startTime);
    var act = closeAction(s);
    if (act && (dy > Math.min(120, s.offsetHeight * 0.25) || (v > 0.5 && dy > 40))) {
      s.style.transition = "transform .2s ease-out";
      s.style.transform = "translateY(100%)";
      setTimeout(function() { act(); setTimeout(function() { reset(s); }, 300); }, 200);
      return;
    }
    s.style.transition = "transform .2s ease-out";
    s.style.transform = "";
    setTimeout(function() { s.style.transition = ""; }, 220);
  }
  document.addEventListener("touchend", end, { passive: true });
  document.addEventListener("touchcancel", end, { passive: true });
})();

function createNewCharacter() {
// Глубокое копирование дефолтного шаблона — безопасно, без мутации оригинала
const newChar = JSON.parse(JSON.stringify(DEFAULT_CHARACTER));
newChar.id = Date.now();
newChar.schemaVersion = (typeof SCHEMA_VERSION !== 'undefined') ? SCHEMA_VERSION : 2;
// E24-0: новый персонаж наследует редакцию по умолчанию с тумблера главной.
newChar.edition = (typeof getEdition === 'function') ? getEdition() : '2014';
newChar._draft = true; // PLAY-3: пустой черновик, см. _purgeDraftChars
newChar._wizStep = "base"; // МАСТ-1: новый персонаж открывается мастером
// Инициализируем ячейки заклинаний
for (let i = 1; i <= 9; i++) {
  newChar.spells.slots[i] = 0;
  newChar.spells.slotsUsed[i] = 0;
}
characters.push(newChar);
saveToLocal();
// СОЗД-5: данные 2024 подгружаются до открытия листа, иначе выбор расы падает
if (newChar.edition === '2024' && typeof window.ensureEdition2024 === 'function' && !window.__edition2024Loaded) {
  window.ensureEdition2024().then(function() { openCreator(newChar.id); }, function() { openCreator(newChar.id); });
  return;
}
openCreator(newChar.id);
}
function getClassColor(cls) {
const colors = {
  "Варвар": "#c0392b", "Бард": "#8e44ad", "Жрец": "#f39c12",
  "Друид": "#27ae60", "Воин": "#2980b9", "Монах": "#16a085",
  "Паладин": "#d4ac0d", "Следопыт": "#1e8449", "Плут": "#6c3483",
  "Чародей": "#e74c3c", "Колдун": "#4a235a", "Волшебник": "#1a5276",
  "Изобретатель": "#b9770e"
};
return colors[cls] || "#c9a227";
}
const CLASS_ICON_SLUGS = {
  "Варвар": "barbarian", "Бард": "bard", "Жрец": "cleric",
  "Друид": "druid", "Воин": "fighter", "Монах": "monk",
  "Паладин": "paladin", "Следопыт": "ranger", "Плут": "rogue",
  "Чародей": "sorcerer", "Колдун": "warlock", "Волшебник": "wizard"
};
function getClassIcon(cls) {
  const slug = CLASS_ICON_SLUGS[cls];
  if (!slug) return '<img class="class-icon-fallback-img" src="assets/avatar-fallback.webp" alt="" aria-hidden="true">';
  return '<img class="class-icon-svg" src="assets/classes/' + slug + '.webp" loading="lazy" alt="" aria-hidden="true">';
}
// ГОТ-2: гравюра класса для колоды героев — маска (белый штрих на прозрачном), цвет даёт тема;
// *-l.webp — тот же рисунок тушью для светлой. Нет гравюры класса (свой класс) — странник.
var GOT_CLASS_ART = { artificer:1, barbarian:1, bard:1, cleric:1, druid:1, fighter:1, monk:1, paladin:1, ranger:1, rogue:1, sorcerer:1, warlock:1, wizard:1 };
function gotArtStyle(slug) {
  return '--art:url(assets/got/cls/' + slug + '.webp);--art-l:url(assets/got/cls/' + slug + '-l.webp)';
}
function gotClassArtHtml(char, cls) {
  var slug = char.class === "Изобретатель" ? "artificer" : CLASS_ICON_SLUGS[char.class];
  if (!slug || !GOT_CLASS_ART[slug]) slug = "wanderer";
  return '<span class="' + cls + '" style="' + gotArtStyle(slug) + '" aria-hidden="true"></span>';
}
// 'con' переименован в 'constitution.png' — Windows резервирует CON как имя DOS-устройства.
const ABILITY_ICON_FILES = {str:'str', dex:'dex', con:'constitution', int:'int', wis:'wis', cha:'cha'};
function getAbilityIcon(key) {
  var file = ABILITY_ICON_FILES[key];
  if (!file) return '';
  return '<img class="ability-icon-svg" src="assets/abilities/' + file + '.webp" alt="" aria-hidden="true">';
}
// Состояния: id → имя PNG-файла в assets/conditions/. У истощения 6 разных иконок по уровню.
const CONDITION_ICON_SLUGS = {
  blinded:'blinded', charmed:'charmed', deafened:'deafened', frightened:'frightened',
  grappled:'grappled', incapacitated:'incapacitated', invisible:'invisible',
  paralyzed:'paralyzed', petrified:'petrified', poisoned:'poisoned', prone:'prone',
  restrained:'restrained', stunned:'stunned', unconscious:'unconscious',
  exhaustion_1:'exhaustion_1', exhaustion_2:'exhaustion_2', exhaustion_3:'exhaustion_3',
  exhaustion_4:'exhaustion_4', exhaustion_5:'exhaustion_5', exhaustion_6:'exhaustion_6',
  exhaustion:'exhaustion_1'
};
function getConditionIcon(id) {
  var slug = CONDITION_ICON_SLUGS[id];
  if (!slug) return '';
  return '<img class="condition-icon-svg" src="assets/conditions/' + slug + '.webp" alt="" aria-hidden="true">';
}
// Дымка v5: компактная линейная SVG-иконка состояния (чипы/бейджи/трекер боя).
// Карточки состояний на листе оставляют крупные webp-иллюстрации (getConditionIcon).
const DYMKA_CONDITION_META = {
  blinded:       { ico: 'eyeOff', color: 'var(--text-dim)' },
  charmed:       { ico: 'charm',  color: 'var(--charm)' },
  deafened:      { ico: 'x',      color: 'var(--text-dim)' },
  frightened:    { ico: 'ghost',  color: 'var(--magic)' },
  grappled:      { ico: 'lock',   color: 'var(--danger)' },
  incapacitated: { ico: 'alert',  color: 'var(--danger)' },
  invisible:     { ico: 'dashed', color: 'var(--text-mute)' },
  paralyzed:     { ico: 'zapOff', color: 'var(--divin)' },
  petrified:     { ico: 'shield', color: 'var(--text-mute)' },
  poisoned:      { ico: 'flask',  color: 'var(--necro)' },
  prone:         { ico: 'fall',   color: 'var(--danger)' },
  restrained:    { ico: 'lock',   color: 'var(--necro)' },
  stunned:       { ico: 'dizzy',  color: 'var(--magic)' },
  unconscious:   { ico: 'moon',   color: 'var(--text-mute)' },
  exhaustion:    { ico: 'drop',   color: 'var(--danger)' }
};
function getConditionChipIcon(id, size) {
  var key = String(id || '').indexOf('exhaustion') === 0 ? 'exhaustion' : id;
  var meta = DYMKA_CONDITION_META[key];
  if (!meta || typeof dndIcon !== 'function') return getConditionIcon(id);
  return '<span class="cond-ico" style="color:' + meta.color + '">' + dndIcon(meta.ico, size || 15) + '</span>';
}
// Иконка класса для бейджа в заклинании: ключ CLASS_ICONS_MAP → PNG в assets/classes/
// "both" не имеет файла → fallback на emoji-звезду.
const SPELL_CLASS_ICON_SLUGS = {
  wizard: 'wizard', druid: 'druid', bard: 'bard', cleric: 'cleric',
  paladin: 'paladin', ranger: 'ranger', sorcerer: 'sorcerer', warlock: 'warlock'
};
// Русские имена классов для подписей к иконкам заклинаний (тултипы, строка в карточке).
const SPELL_CLASS_RU = {
  wizard: 'Волшебник', druid: 'Друид', bard: 'Бард', cleric: 'Жрец',
  paladin: 'Паладин', ranger: 'Следопыт', sorcerer: 'Чародей', warlock: 'Колдун',
  artificer: 'Изобретатель', both: 'Все классы'
};
function getSpellClassIcon(key) {
  var ru = SPELL_CLASS_RU[key] || '';
  var slug = SPELL_CLASS_ICON_SLUGS[key];
  if (key === 'artificer' && document.documentElement.hasAttribute('data-got')) return '<img class="spell-class-icon gi-artificer" src="assets/avatar-fallback.webp" title="' + ru + '" alt="' + ru + '">';
  if (!slug) return '<span class="spell-class-emoji"' + (ru ? ' title="' + ru + '"' : '') + ' aria-hidden="true">' + (CLASS_ICONS_MAP[key] || '✨') + '</span>';
  return '<img class="spell-class-icon" src="assets/classes/' + slug + '.webp" loading="lazy" title="' + ru + '" alt="' + ru + '">';
}
// Школы магии: RU → slug файла в assets/schools/*.webp
const SCHOOL_ICON_SLUGS = {
  "ограждение": "abjuration",
  "воплощение": "evocation",
  "вызов": "conjuration",
  "прорицание": "divination",
  "очарование": "enchantment",
  "иллюзия": "illusion",
  "некромантия": "necromancy",
  "преобразование": "transmutation"
};
function getSchoolSlug(school) {
  if (!school) return '';
  return SCHOOL_ICON_SLUGS[String(school).toLowerCase().trim()] || '';
}
function getSchoolIcon(school) {
  var slug = getSchoolSlug(school);
  if (!slug) return '';
  var ru = String(school).trim();
  ru = ru.charAt(0).toUpperCase() + ru.slice(1);
  // Дымка v5: линейная SVG-иконка школы, тонированная цветом из SCHOOL_META
  var meta = (typeof SCHOOL_META !== 'undefined') ? SCHOOL_META[ru] : null;
  if (meta && typeof dndIcon === 'function' && !document.documentElement.hasAttribute('data-got')) {
    return '<span class="school-icon-svg" style="color:' + meta.color + '" title="Школа: ' + ru + '">' + dndIcon(meta.ico, 16) + '</span>';
  }
  return '<img class="school-icon-svg" src="assets/schools/' + slug + '.webp?v=6" title="Школа: ' + ru + '" alt="' + ru + '">';
}
// Удаляет ведущий emoji (и пробел) из имени состояния — для отображения рядом с SVG-иконкой
function stripLeadingEmoji(name) {
  if (!name) return '';
  return String(name).replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}\uFE0F\u200D]+\s*/u, '');
}
function formatTimeAgo(ts) {
if (!ts) return "";
const diff = Date.now() - ts;
const m = Math.floor(diff / 60000);
const h = Math.floor(diff / 3600000);
const d = Math.floor(diff / 86400000);
if (m < 1) return "только что";
if (m < 60) return m + " мин. назад";
if (h < 24) return h + " ч. назад";
if (d < 7) return d + " д. назад";
return new Date(ts).toLocaleDateString("ru-RU", {day:"numeric", month:"short"});
}
var charSearchQuery = "";
var charSortMode = "updated";
function setCharSort(mode) {
charSortMode = mode;
document.querySelectorAll(".sort-btn").forEach(function(b) { b.classList.remove("active"); });
var btn = $("sort-btn-" + mode);
if (btn) btn.classList.add("active");
renderCharacterList();
}
function setCharSearch(val) {
charSearchQuery = val.toLowerCase().trim();
renderCharacterList();
}
function duplicateCharacter(id, event) {
event.stopPropagation();
const orig = characters.find(function(c) { return c.id === id; });
if (!orig) return;
const copy = JSON.parse(JSON.stringify(orig));
copy.id = Date.now();
copy.name = (orig.name || "Без\u00a0имени") + " (копия)";
copy.updatedAt = Date.now();
characters.push(copy);
saveToLocal();
renderCharacterList();
}
function exportOneCharacter(id, event) {
event.stopPropagation();
var char = characters.find(function(c) { return c.id === id; });
if (!char) return;
// SHARE-1: конверт (история ХП, свои заклинания, ссылки на книжные) — app-io.js.
_downloadText(_buildCharEnvelope(char), _charExportFileName(char));
}
// Режим выделения на экране «Ваши персонажи»: клик по строке отмечает героя,
// панель над списком работает с отмеченными (выгрузить, дублировать, удалить).
var charSelectMode = false;
var charSelected = {};
var _charVisibleIds = [];
function toggleCharSelectMode(on) {
charSelectMode = (typeof on === "boolean") ? on : !charSelectMode;
charSelected = {};
var t = $("char-select-toggle");
if (t) { t.textContent = charSelectMode ? "Готово" : "Выбрать"; t.setAttribute("aria-pressed", charSelectMode ? "true" : "false"); }
var bar = $("char-select-bar");
if (bar) bar.hidden = !charSelectMode;
renderCharacterList();
}
function _charSelectedList() {
return characters.filter(function(c) { return charSelected[c.id]; });
}
function _updateCharSelectBar() {
var n = _charSelectedList().length;
var cnt = $("char-select-count");
if (cnt) cnt.textContent = "Выбрано: " + n;
var all = $("char-select-all");
if (all) {
  var allOn = _charVisibleIds.length > 0 && _charVisibleIds.every(function(id) { return charSelected[id]; });
  all.textContent = allOn ? "Снять все" : "Все";
}
var rows = document.querySelectorAll("#character-list .home-menu-item[data-char-id]");
for (var i = 0; i < rows.length; i++) {
  var on = !!charSelected[rows[i].getAttribute("data-char-id")];
  rows[i].classList.toggle("is-selected", on);
  if (charSelectMode) rows[i].setAttribute("aria-pressed", on ? "true" : "false");
  else rows[i].removeAttribute("aria-pressed");
}
}
function toggleCharSelected(id) {
if (charSelected[id]) delete charSelected[id]; else charSelected[id] = true;
_updateCharSelectBar();
}
function charSelectAll() {
var allOn = _charVisibleIds.length > 0 && _charVisibleIds.every(function(id) { return charSelected[id]; });
_charVisibleIds.forEach(function(id) { if (allOn) delete charSelected[id]; else charSelected[id] = true; });
_updateCharSelectBar();
}
function _charSelectEmptyToast() {
if (typeof showToast === "function") showToast("Сначала отметьте персонажей в списке", "warn");
}
function exportSelectedCharacters() {
var list = _charSelectedList();
if (!list.length) return _charSelectEmptyToast();
if (list.length === 1) return _downloadText(_buildCharEnvelope(list[0]), _charExportFileName(list[0]));
var d = new Date();
_downloadText(_buildCharsEnvelope(list), "персонажи_" + list.length + "_" + d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") + ".json");
}
function duplicateSelectedCharacters() {
var list = _charSelectedList();
if (!list.length) return _charSelectEmptyToast();
var base = Date.now();
list.forEach(function(orig, i) {
  var copy = JSON.parse(JSON.stringify(orig));
  copy.id = base + i;
  copy.name = (orig.name || "Без имени") + " (копия)";
  copy.updatedAt = base + i;
  characters.push(copy);
});
charSelected = {};
saveToLocal();
renderCharacterList();
}
function deleteSelectedCharacters() {
var list = _charSelectedList();
if (!list.length) return _charSelectEmptyToast();
var names = list.slice(0, 3).map(function(c) { return "«" + (c.name || "Без имени") + "»"; }).join(", ") +
  (list.length > 3 ? " и ещё " + (list.length - 3) : "");
showConfirmModal(
  list.length === 1 ? "Удалить персонажа?" : "Удалить персонажей: " + list.length + "?",
  names + " — удаление без возможности восстановления. Сохранить копию можно кнопкой «Выгрузить».",
  function() {
    characters = characters.filter(function(c) { return !charSelected[c.id]; });
    list.forEach(function(c) { if (typeof syncTombstone === "function") syncTombstone(c.id); });
    charSelected = {};
    saveToLocal();
    if (!characters.length) toggleCharSelectMode(false); else renderCharacterList();
  },
  list.length === 1 ? "Удалить" : "Удалить " + list.length
);
}
function updateCharCounter() {
var el = $("char-count");
if (!el) return;
var total = characters.length;
var filtered2 = characters.filter(function(c) {
  if (!charSearchQuery) return true;
  return (c.name || "").toLowerCase().includes(charSearchQuery) ||
         (c.class || "").toLowerCase().includes(charSearchQuery) ||
         (c.race || "").toLowerCase().includes(charSearchQuery);
});
if (charSearchQuery && filtered2.length !== total) {
  el.textContent = filtered2.length + " из " + total;
} else {
  el.textContent = total > 0 ? total + " шт." : "";
}
}
var dragSrcId = null;
function onDragStart(e, id) { dragSrcId = id; e.dataTransfer.effectAllowed = "move"; }
function onDragOver(e) { e.preventDefault(); e.dataTransfer.dropEffect = "move"; }
function onDrop(e, targetId) {
e.preventDefault();
if (dragSrcId === targetId) return;
var srcIdx = characters.findIndex(function(c) { return c.id === dragSrcId; });
var tgtIdx = characters.findIndex(function(c) { return c.id === targetId; });
if (srcIdx < 0 || tgtIdx < 0) return;
var moved = characters.splice(srcIdx, 1)[0];
characters.splice(tgtIdx, 0, moved);
saveToLocal();
renderCharacterList();
}
function renderCharacterList() {
// MENU-2: плашка героя живёт над списком и обязана обновляться вместе с ним.
// Вызов стоит ПЕРВОЙ строкой намеренно: ниже два ранних return (нет контейнера
// и пустая выборка), а плашке рисоваться нужно и в этих случаях.
// От лишних перерисовок (например, на каждый символ в поиске) защищает
// сигнатура внутри самой renderHomeHero.
if (typeof renderHomeHero === "function") renderHomeHero();
const list = $("character-list");
if (!list) return;
list.innerHTML = "";
_charPlateId = null;   // список перерисован — плашку рисуем заново даже для того же героя
updateCharCounter();
var filtered = characters.filter(function(c) {
  if (!charSearchQuery) return true;
  return (c.name || "").toLowerCase().includes(charSearchQuery) ||
         (c.class || "").toLowerCase().includes(charSearchQuery) ||
         (c.race || "").toLowerCase().includes(charSearchQuery);
});
var opened = _charOpenedMap();
filtered = filtered.slice().sort(function(a, b) {
  if (charSortMode === "name") return (a.name || "").localeCompare(b.name || "", "ru");
  if (charSortMode === "level") return (b.level || 1) - (a.level || 1);
  if (charSortMode === "class") return (a.class || "").localeCompare(b.class || "", "ru");
  return _charSeenAt(b, opened) - _charSeenAt(a, opened);
});
if (filtered.length === 0) {
  list.innerHTML = characters.length === 0
    ? "<li class=\"empty-list\"><span class=\"got-empty-art\" aria-hidden=\"true\"><i style=\"" + gotArtStyle("fighter") + "\"></i><i style=\"" + gotArtStyle("wizard") + "\"></i><i style=\"" + gotArtStyle("rogue") + "\"></i></span>" +
      "<span class=\"got-hide\">" + dndIcoHtml("inbox", 22) + " Список пуст. Создайте персонажа!</span>" +
      "<span class=\"got-only got-empty-text\"><b>Колода пуста</b>Выберите ремесло первого героя: воин, волшебник, плут — или любой из двенадцати</span></li>"
    : "<li class=\"empty-list\">" + dndIcoHtml("search", 22) + " Ничего не\u00a0найдено</li>";
  _charVisibleIds = [];
  _updateCharSelectBar();
  renderCharPlate(null);
  return;
}
// STYLE-8M-2: персонаж — строка меню, как на встречающем экране: ромб цвета
// класса + имя + «класс · N ур.» справа. Подробности (хиты, КД, состояния,
// действия) переехали в плашку справа, чтобы строка осталась строкой.
// ED-2: при разделении редакций — значок редакции в строке и группы 2014/2024.
var edSplit = typeof isEditionSplit === "function" && isEditionSplit();
var edGroups = false;
if (edSplit) {
  var ed14 = filtered.filter(function(c) { return c.edition !== "2024"; });
  var ed24 = filtered.filter(function(c) { return c.edition === "2024"; });
  edGroups = ed14.length > 0 && ed24.length > 0;
  filtered = ed14.concat(ed24);
}
var _lastEd = null;
_charVisibleIds = filtered.map(function(c) { return String(c.id); });
filtered.forEach(function(char, _idx) {
var charEd = char.edition === "2024" ? "2024" : "2014";
if (edGroups && charEd !== _lastEd) {
  var gli = document.createElement("li");
  gli.className = "char-ed-group";
  gli.textContent = "Редакция " + charEd;
  list.appendChild(gli);
}
_lastEd = charEd;
const li = document.createElement("li");
li.className = "home-menu-row char-menu-row rise";
li.style.setProperty("--i", Math.min(_idx, 10)); // Дымка v5: stagger-появление (кап 10)
li.draggable = !charSelectMode;
li.addEventListener("dragstart", function(e) { onDragStart(e, char.id); li.style.opacity = "0.5"; });
li.addEventListener("dragend", function() { li.style.opacity = "1"; });
li.addEventListener("dragover", onDragOver);
li.addEventListener("drop", function(e) { onDrop(e, char.id); });
li.style.setProperty("--home-accent", getClassColor(char.class));
var btn = document.createElement("button");
btn.type = "button";
btn.className = "home-menu-item list-row";
btn.setAttribute("data-char-id", char.id);
btn.onclick = function() {
  if (charSelectMode) { toggleCharSelected(String(char.id)); renderCharPlate(char); return; }
  openCharOrCreator(char.id);
};
// Плашка следует за курсором и фокусом — на клавиатуре список читается так же.
btn.addEventListener("mouseenter", function() { renderCharPlate(char); });
btn.addEventListener("focus", function() { renderCharPlate(char); });
btn.innerHTML = gotClassArtHtml(char, "got-card-art") +
  "<span class=\"home-bullet\" aria-hidden=\"true\"></span>" +
  "<span class=\"home-menu-label\">" + escapeHtml(char.name || "Без\u00a0имени") + "</span>" +
  "<span class=\"home-menu-hint\">" +
    escapeHtml((char.classes && char.classes.length > 1 ? getClassLabel(char) : char.class) || "класс не\u00a0указан") +
    " · " + (char.level || 1) + " ур." +
    (edSplit ? " · " + charEd : "") +
    (char._wizStep ? " · не закончен" : "") +
  "</span>";
li.appendChild(btn);
list.appendChild(li);
});
// По умолчанию в плашке — первый в текущей сортировке (при «Изменён» это
// последний изменённый герой, как «Последний герой» на встречающем экране).
renderCharPlate(filtered[0]);
_updateCharSelectBar();
}

/** Плашка героя на экране выбора: эмблема, имя, сводка, чипы и действия. */
var _charPlateId = null;
function renderCharPlate(char) {
var hero = $("char-hero");
if (!hero) return;
if (char && _charPlateId === char.id) return;
_charPlateId = char ? char.id : null;
var _rows = document.querySelectorAll("#character-list .home-menu-item[data-char-id]");
for (var _ri = 0; _ri < _rows.length; _ri++) {
  _rows[_ri].classList.toggle("is-plate", _rows[_ri].getAttribute("data-char-id") === String(_charPlateId));
}
var emblem = $("char-hero-emblem");
var capEl = $("char-hero-cap");
var nameEl = $("char-hero-name");
var subEl = $("char-hero-sub");
var chipEl = $("char-hero-chips");
var actEl = $("char-hero-actions");
hero.classList.toggle("is-empty", !char);
if (!char) {
  hero.style.removeProperty("--home-accent");
  if (emblem) emblem.innerHTML = "<img class=\"home-hero-img\" src=\"assets/avatar-fallback.webp\" alt=\"\" aria-hidden=\"true\">";
  if (capEl) { capEl.textContent = ""; capEl.hidden = true; }
  if (nameEl) nameEl.textContent = "Героев пока нет";
  if (subEl) subEl.textContent = "Создайте первого — с\u00a0нуля или\u00a0по готовому билду";
  if (chipEl) chipEl.innerHTML = "";
  if (actEl) actEl.innerHTML = "";
  return;
}
if (typeof getClassColor === "function" && char.class) {
  hero.style.setProperty("--home-accent", getClassColor(char.class));
} else {
  hero.style.removeProperty("--home-accent");
}
if (emblem) {
  if (safeImageSrc(char.avatar)) {
    emblem.innerHTML = "<img class=\"home-hero-img\" src=\"" + escapeHtml(safeImageSrc(char.avatar)) + "\" alt=\"\" aria-hidden=\"true\">";
  } else if (char.class && typeof getClassIcon === "function") {
    emblem.innerHTML = "<span class=\"home-hero-img\">" + getClassIcon(char.class) + "</span>";
  } else {
    emblem.innerHTML = "<img class=\"home-hero-img\" src=\"assets/avatar-fallback.webp\" alt=\"\" aria-hidden=\"true\">";
  }
  emblem.innerHTML += gotClassArtHtml(char, "got-hero-art");
}
if (capEl) {
  capEl.textContent = char.edition === "2024" ? "Редакция 2024" : "";
  capEl.hidden = char.edition !== "2024";
}
if (nameEl) nameEl.textContent = char.name || "Без\u00a0имени";
if (subEl) subEl.textContent = (typeof _homeHeroSubtitle === "function") ? _homeHeroSubtitle(char) : (char.class || "");
if (chipEl && typeof _homeHeroChips === "function") {
  chipEl.innerHTML = _homeHeroChips(char).map(function(c) {
    return "<span class=\"home-chip\" aria-label=\"" + escapeHtml(c.aria) + "\">" +
           "<i class=\"home-chip-ico\" aria-hidden=\"true\">" + c.ico + "</i>" +
           escapeHtml(c.text) + "</span>";
  }).join("");
}
if (actEl) {
  actEl.innerHTML =
    "<button type=\"button\" class=\"char-hero-go\" data-id=\"" + escapeHtml(char.id) + "\" onclick=\"openCharOrCreator(Number(this.dataset.id))\">" + (char._wizStep ? "Продолжить создание" : "Продолжить") + "</button>" +
    "<button type=\"button\" class=\"char-hero-act\" data-id=\"" + escapeHtml(char.id) + "\" onclick=\"exportOneCharacter(Number(this.dataset.id), event)\">" + dndIcoHtml("download", 14) + " Выгрузить</button>" +
    (typeof navigator.canShare === "function"
      ? "<button type=\"button\" class=\"char-hero-act\" data-id=\"" + escapeHtml(char.id) + "\" onclick=\"shareOneCharacter(Number(this.dataset.id), event)\">" + dndIcoHtml("upload", 14) + " Отправить</button>"
      : "") +
    "<button type=\"button\" class=\"char-hero-act\" data-id=\"" + escapeHtml(char.id) + "\" onclick=\"exportCharacterPDF(Number(this.dataset.id), event)\">" + dndIcoHtml("file", 14) + " PDF</button>" +
    "<button type=\"button\" class=\"char-hero-act\" data-id=\"" + escapeHtml(char.id) + "\" onclick=\"duplicateCharacter(Number(this.dataset.id), event)\">⧉ Дублировать</button>" +
    "<button type=\"button\" class=\"char-hero-act char-hero-act-del\" data-id=\"" + escapeHtml(char.id) + "\" onclick=\"event.stopPropagation(); deleteCharacter(Number(this.dataset.id))\">✕ Удалить</button>";
}
}
function deleteCharacter(id) {
var char = characters.find(function(c) { return c.id === id; });
var name = char ? (char.name || "этого персонажа") : "этого персонажа";
showConfirmModal(
  "Удалить персонажа?",
  "«" + name + "» будет удалён без\u00a0возможности восстановления.",
  function() {
    characters = characters.filter(function(c) { return c.id !== id; });
    if (typeof syncTombstone === "function") syncTombstone(id);
    saveToLocal();
    renderCharacterList();
  }
);
}
function showConfirmModal(title, text, onConfirm, confirmLabel, opts) {
var modal = $("confirm-modal");
var titleEl = $("confirm-modal-title");
var textEl = $("confirm-modal-text");
var confirmBtn = $("confirm-modal-ok");
var cancelBtn = $("confirm-modal-cancel");
if (!modal || !confirmBtn || !cancelBtn) return;
if (titleEl) titleEl.textContent = title;
if (textEl) textEl.textContent = text;
// Модалка общая с удалениями: по умолчанию деструктивный «🗑️ Удалить».
// Иконку и стиль OK-кнопки сбрасываем на каждый показ, чтобы не-деструктивные
// вызовы (4-й арг confirmLabel + opts.danger/icon, напр. FB-1 «Разблокировать»)
// не «протекали» в последующие.
var iconEl = modal.querySelector(".confirm-modal-icon");
if (iconEl) iconEl.innerHTML = dndIcoHtml((opts && opts.icon) || "trash", 28);
modal.classList.add("active");
var newConfirm = confirmBtn.cloneNode(true);
newConfirm.textContent = confirmLabel || "Удалить";
newConfirm.classList.toggle("confirm-btn-ok--danger", !(opts && opts.danger === false));
confirmBtn.parentNode.replaceChild(newConfirm, confirmBtn);
var newCancel = cancelBtn.cloneNode(true);
cancelBtn.parentNode.replaceChild(newCancel, cancelBtn);
// AUD-2 (S8): необязательная третья кнопка (opts.altLabel + opts.onAlt)
var oldAlt = modal.querySelector(".confirm-modal-alt");
if (oldAlt) oldAlt.remove();
if (opts && opts.altLabel && typeof opts.onAlt === "function") {
  var altBtn = document.createElement("button");
  altBtn.className = "confirm-btn-cancel confirm-modal-alt";
  altBtn.textContent = opts.altLabel;
  altBtn.addEventListener("click", function() { modal.classList.remove("active"); opts.onAlt(); });
  newConfirm.parentNode.insertBefore(altBtn, newConfirm);
}
$("confirm-modal-ok").addEventListener("click", function() {
  modal.classList.remove("active");
  onConfirm();
});
$("confirm-modal-cancel").addEventListener("click", function() {
  modal.classList.remove("active");
  if (opts && typeof opts.onCancel === "function") opts.onCancel();
});
// РЕВ-2: один постоянный обработчик фона, читающий opts текущего окна
_confirmModalOpts = opts;
if (!modal._bgBound) {
  modal._bgBound = true;
  modal.addEventListener("click", function(e) {
    if (e.target !== modal || !modal.classList.contains("active")) return;
    var o = _confirmModalOpts;
    _confirmModalOpts = null;
    modal.classList.remove("active");
    if (o && typeof o.onCancel === "function") o.onCancel();
  });
}
}
var _confirmModalOpts = null;
function safeSet(id, value) {
const el = $(id);
if (el) el.value = value;
}
function safeSetChecked(id, checked) {
const el = $(id);
if (el) el.checked = checked;
}

// ============================================
// 🔧 ИСПРАВЛЕНИЕ: Подкласс сохраняется + hpCurrent как число
// ============================================
var _loadCharWait24 = null;
function loadCharacter(id) {
if (window.AppLog) AppLog.action('character', 'загрузка персонажа', { id: id });
// BUGFIX-8: чистим pending-таймеры из других модулей, чтобы они не «дострелили»
// в контексте нового персонажа (notes-поиск, индикатор сохранения, ритуал).
try {
  if (typeof window !== 'undefined') {
    if (window._notesSearchTimer) { clearTimeout(window._notesSearchTimer); window._notesSearchTimer = null; }
    if (window._notesSaveTimer)   { clearTimeout(window._notesSaveTimer);   window._notesSaveTimer   = null; }
    if (window._ritualTimer) {
      clearInterval(window._ritualTimer);
      window._ritualTimer = null;
      var _rit = (typeof document !== 'undefined') ? document.getElementById('status-ritual') : null;
      if (_rit && _rit.classList) _rit.classList.add('hidden');
    }
  }
} catch (e) { if (typeof console !== 'undefined') console.error('[loadCharacter] clear-timers:', e); }
// АУД4-3 (C6): 2024-персонаж открывается после загрузки data-2024.js, иначе лист строится по таблицам 2014
var _ch24 = characters.find(function(c) { return c.id === id; });
if (_ch24 && _ch24.edition === '2024' && typeof EDITION_DATA !== 'undefined' && !EDITION_DATA['2024'] &&
    typeof window !== 'undefined' && typeof window.ensureEdition2024 === 'function' && _loadCharWait24 !== id) {
  _loadCharWait24 = id;
  var _go24 = function() { if (_loadCharWait24 === id) loadCharacter(id); };
  window.ensureEdition2024().then(_go24, _go24);
  return;
}
_loadCharWait24 = null;
if (id !== currentId && typeof _creationUiReset === 'function') _creationUiReset(); // АУД4-3 (C9)
currentId = id;
const char = characters.find(function(c) { return c.id === id; });
if (!char) return;
_markCharOpened(id);
// UI6-1: акцент следует за классом загружаемого персонажа (авто-режим).
// Раньше переключение персонажей оставляло акцент от предыдущего —
// _refreshAccent звался только onchange класса и на DOMContentLoaded.
if (typeof _refreshAccent === 'function') _refreshAccent();

// Load per-character party data
if (char.party) {
  PARTY_DATA = char.party;
  if (!PARTY_DATA.allies)   PARTY_DATA.allies   = [];
  if (!PARTY_DATA.monsters) PARTY_DATA.monsters = [];
  if (!PARTY_DATA.npcs)     PARTY_DATA.npcs     = [];
} else {
  PARTY_DATA = { allies: [], monsters: [], npcs: [] };
}

// Load per-character battle data
if (char.battle) {
  BATTLE_DATA = char.battle;
  // CAST-2: сохранения до появления счётчика раундов
  if (BATTLE_DATA.round == null) BATTLE_DATA.round = 1;
} else {
  BATTLE_DATA = { active: false, participants: [], currentTurn: 0, round: 1 };
}
// Миграция к мультиклассу
migrateToMulticlass(char);
const savedSubclass = char.subclass || "";
safeSet("char-name", char.name);
safeSet("char-level", char.level);
safeSet("char-exp", char.exp || 0);
if ($("char-class")) $("char-class").value = "";
if (typeof syncClassSelectOptions === "function") syncClassSelectOptions(char);  // ХБП-10б: классы пакетов
safeSet("char-class", char.class);
updateSubclassOptions();
safeSet("char-subclass", savedSubclass);
if (typeof populateRaceSelect === "function") populateRaceSelect(char); // E24-4: виды 2024 / расы 2014
safeSet("char-race", char.race);
safeSet("char-gender", char.gender || "");
if (typeof populateBackgroundSelect === "function") populateBackgroundSelect(char); // E24-5: предыстории 2024 / 2014
safeSet("char-background", char.background || "");
if (typeof renderBooksRow === "function") renderBooksRow();
if (typeof renderBuildBadge === "function") renderBuildBadge();
if (typeof renderEditionBadge === "function") renderEditionBadge();
safeSet("char-alignment", char.alignment || "");
safeSet("char-deity", char.deity || "");
safeSet("char-size", char.size || "Средний");
safeSet("char-speed", char.speed || "30 фт");
safeSet("val-str", char.stats.str);
safeSet("val-dex", char.stats.dex);
safeSet("val-con", char.stats.con);
safeSet("val-int", char.stats.int);
safeSet("val-wis", char.stats.wis);
safeSet("val-cha", char.stats.cha);
safeSet("combat-ac", char.combat.ac);
safeSet("hp-max", char.combat.hpMax);
safeSet("hp-current", char.combat.hpCurrent);
safeSet("hp-temp", char.combat.hpTemp);
safeSet("hp-dice", char.combat.hpDice);
safeSet("hp-dice-spent", char.combat.hpDiceSpent || 0);
safeSet("combat-speed", char.combat.speed || "30 фт");
// Языки и инструменты рендерятся через renderLanguages()/renderTools() ниже
safeSet("coin-cp", char.coins.cp);
safeSet("coin-sp", char.coins.sp);
safeSet("coin-ep", char.coins.ep);
safeSet("coin-gp", char.coins.gp);
safeSet("coin-pp", char.coins.pp);
safeSet("spell-stat", char.spells.stat || "");
// Sync spell stat button highlight
const _statVal = char.spells.stat || (typeof rulesSpellStats === "function" ? rulesSpellStats(char, char.level || 1).stat : "") || "";
["int","wis","cha"].forEach(function(s){ var b=$("sc-btn-"+s); if(b) b.classList.remove("active"); });
if(_statVal==="ИНТ" && $("sc-btn-int")) $("sc-btn-int").classList.add("active");
if(_statVal==="МУД" && $("sc-btn-wis")) $("sc-btn-wis").classList.add("active");
if(_statVal==="ХАР" && $("sc-btn-cha")) $("sc-btn-cha").classList.add("active");
// Доспехи и оружие рендерятся через renderArmorProf()/renderWeaponProf() ниже
// СОЗД-5: отметки прошлого персонажа не переходят в следующего
document.querySelectorAll('input[id^="save-prof-"], input[id^="skill-prof-"]').forEach(function(cb) { cb.checked = false; });
if(char.saves) {
Object.keys(char.saves).forEach(function(key) {
safeSetChecked("save-prof-" + key, char.saves[key]);
});
}
["str", "dex", "con", "int", "wis", "cha"].forEach(function(key) { if (rulesClassSaveProf(char, key)) safeSetChecked("save-prof-" + key, true); });
if(char.skills) {
Object.keys(char.skills).forEach(function(key) {
safeSetChecked("skill-prof-" + key, char.skills[key]);
});
}
calcStats();
loadExpertise();
updateSkillProfCount();
// Рендер языков и инструментов (категории + источники)
if (typeof renderLanguages === "function") renderLanguages();
if (typeof renderTools === "function") renderTools();
if (typeof renderArmorProf === "function") renderArmorProf();
if (typeof renderWeaponProf === "function") renderWeaponProf();
calcCoinWeight();
calcSpellStats();
recalculateHP();
loadConditions();
loadEffects();
updateClassFeatures();
renderClassResources();
// Restore armor select
var armorId = char.combat.armorId || "none";
safeSetChecked("char-shield", char.combat.hasShield || false);
if (typeof renderArmorSelect === "function") renderArmorSelect(char); else safeSet("char-armor", armorId);
if (armorId !== "custom") { setTimeout(onArmorChange, 0); }
calculateAC();
// Restore HP max manual field
var hpMaxEl = $("hp-max-manual");
if (hpMaxEl) hpMaxEl.value = char.combat.hpMax || "";
// Show race bonuses + расовые доп. выборы
setTimeout(function() {
  onRaceChange();
  if (typeof renderRaceExtras === "function") renderRaceExtras();
  if (typeof renderBackgroundFeature === "function") renderBackgroundFeature(); // FIN-4: умение предыстории
  if (typeof renderBackgroundExtras === "function") renderBackgroundExtras(); // E24-5: панель предыстории 2024
  if (typeof renderClassSkills === "function") renderClassSkills();
}, 0);
// Обновить состояние селектора подкласса (с учётом текущего уровня)
setTimeout(updateSubclassOptions, 0);
// Применить блокировку основной информации (мастер создания)
if (typeof applyBasicLockUI === "function") applyBasicLockUI();
setTimeout(function() { if (typeof applyBasicLockUI === "function") applyBasicLockUI(); }, 0);
renderWeapons();
if (typeof renderSavedRolls === "function") renderSavedRolls();
updateAllStatDisplays();
renderSpellSlots();
renderMySpells();
renderInventory();
updateCoinTotal();
updateSlotsDisplay();
updateStatusBar();
updateConcentrationDisplay();
updateHPDisplay();
loadDeathSaves();
renderCompanions();
renderJournal();
renderTakenFeats();
renderResistances();
// Re-render party and battle with character-specific data
renderMyChar();
renderAllies();
renderNPCs();
renderMonsters();
renderSheetAvatar();
if (SHEET_FLOW_SCREENS.indexOf(currentScreenName()) < 0 && !(typeof _syncApplying !== "undefined" && _syncApplying)) showScreen("character");
// Вход в персонажа всегда открывает «Лист персонажа». switchTab()
// централизованно сбрасывает .active у tab-content, кнопок нижнего
// таб-бара И пунктов сайдбара/drawer (.drawer-item-active), плюс
// скроллит наверх. Раньше тут была ручная копия логики, которая не
// трогала .drawer-item → на desktop/tablet сайдбар подсвечивал прошлую
// вкладку (напр. «Заклинания»), хотя контент показывал лист персонажа.
try { localStorage.removeItem("dnd_last_tab"); } catch(e) { window.__catchLog && window.__catchLog('core:loadCharacter-clearLastTab', e); }
switchTab("sheet");
_curCharSnap.id = null;
_stampCurrentCharUpdated();
// HELP-4: первый вход в любого персонажа запускает тур по листу (если ещё не пройден).
if (typeof maybeStartSheetTour === 'function') maybeStartSheetTour();
}


// ============================================================
// УНИВЕРСАЛЬНЫЕ TOAST-УВЕДОМЛЕНИЯ (замена alert)
// type: 'success' | 'error' | 'warn' | 'info'
// ============================================================
function showToast(msg, type, action) {
  var container = $("hp-toast-container");
  if (!container) return;
  var t = type || "info";
  var toast = document.createElement("div");
  toast.className = "hp-toast app-toast app-toast-" + t;
  // UNI-4: тип тоста — залитый ромб цвета типа; ведущий эмодзи из текста вызова снимаем
  var text = String(msg).replace(/^(?:[ℹ←-⯿☀-➿〰〽️‍]|[\uD83C-\uDBFF][\uDC00-\uDFFF])+\s*/, "");
  for (var di = 0; di < container.children.length; di++) {
    if (!action && !container.children[di].querySelector(".app-toast-act") && container.children[di].textContent === text) return;
  }
  toast.innerHTML = "<span class='app-toast-mark' aria-hidden='true'></span><span>" + escapeHtml(text) + "</span>";
  var life = toastAddAction(toast, action, 2700);
  container.appendChild(toast);
  toast._fadeTimer   = setTimeout(function() { toast.classList.add("hp-toast-fade"); }, life - 500);
  toast._removeTimer = setTimeout(function() { if (toast.parentNode) toast.remove(); }, life);
}

// DS-5.6: ошибка поля — подпись под полем вместо тоста, снимается при первом вводе.
// opts.el — готовый блок ошибки; opts.after — после какого узла вставить новый (по умолчанию после поля).
function showFieldError(input, msg, opts) {
  if (typeof input === "string") input = document.getElementById(input);
  if (!input) return;
  opts = opts || {};
  var el = opts.el || input._fieldErrEl;
  if (!el) {
    el = document.createElement("div");
    el.className = "field-err";
    el.id = (input.id || "field") + "-err";
    el.setAttribute("role", "alert");
    (opts.after || input).insertAdjacentElement("afterend", el);
  }
  input._fieldErrEl = el;
  el.textContent = msg;
  input.setAttribute("aria-invalid", "true");
  if (el.id) input.setAttribute("aria-describedby", el.id);
  if (!input._fieldErrBound) {
    input._fieldErrBound = true;
    input.addEventListener("input", function() { clearFieldError(input); });
  }
  if (!opts.noFocus) { try { input.focus(); } catch (e) {} }
}
function clearFieldError(input) {
  if (typeof input === "string") input = document.getElementById(input);
  if (!input || !input._fieldErrEl) return;
  input._fieldErrEl.textContent = "";
  input.removeAttribute("aria-invalid");
  if (input.getAttribute("aria-describedby") === input._fieldErrEl.id) input.removeAttribute("aria-describedby");
}

// PLAY-1: необязательное действие тоста { label, onClick } — текстовая кнопка справа
// (напр. «Отменить»). С действием тост живёт дольше. Возвращает время жизни, мс.
function toastAddAction(toast, action, life) {
  if (!action || typeof action.onClick !== "function") return life;
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "app-toast-act";
  btn.textContent = action.label || "Отменить";
  btn.addEventListener("click", function() {
    clearTimeout(toast._fadeTimer); clearTimeout(toast._removeTimer);
    if (toast.parentNode) toast.remove();
    action.onClick();
  });
  toast.classList.add("app-toast--act");
  toast.appendChild(btn);
  return Math.max(life, 6000);
}

// UNI-4: единое пустое состояние — SVG + строка serif + подсказка + текстовое действие.
// extraCls сохраняет старый класс контейнера (party-empty и т. п.) для точечных правил.
function emptyStateHtml(ico, title, hint, actLabel, actOnclick, extraCls) {
  return '<div class="empty-state' + (extraCls ? ' ' + extraCls : '') + '">' +
    '<span class="empty-state-ico" aria-hidden="true">' + dndIcoHtml(ico || "inbox", 22) + '</span>' +
    '<div class="empty-state-body">' +
      '<div class="empty-state-title">' + escapeHtml(title) + '</div>' +
      (hint ? '<div class="empty-state-hint">' + escapeHtml(hint) + '</div>' : '') +
      (actLabel ? '<button type="button" class="empty-state-act" onclick="' + actOnclick + '">' + escapeHtml(actLabel) + '</button>' : '') +
    '</div>' +
  '</div>';
}

function openHPHistory() {
const list = $("hp-history-list");
if (!list) return;
// История только текущего персонажа. Унаследованные записи без charId
// (созданы до v3.15.3) показываем как общие — их немного и они быстро
// вытесняются (глобальный лимит лога — 30).
var rows = hpHistory.filter(function(e) {
  return e && (e.charId === currentId || e.charId == null);
});
if (rows.length === 0) {
list.innerHTML = "<div class=\"hph-empty\">История пуста</div>";
} else {
list.innerHTML = rows.map(function(e) {
const cls = e.delta > 0 ? "hph-heal" : "hph-dmg";
const sign = e.delta > 0 ? "+" : "";
return "<div class=\"hph-row list-row " + (e.delta > 0 ? "hph-row--heal" : "hph-row--dmg") + "\">" +
"<span class=\"hph-time\">" + escapeHtml(e.time) + "</span>" +
"<span class=\"hph-source\">" + escapeHtml(e.source) + "</span>" +
"<span class=\"hph-nums\">" + escapeHtml(e.from) + " → " + escapeHtml(e.to) + "</span>" +
"<span class=\"hph-delta " + cls + "\">" + sign + escapeHtml(e.delta) + "</span>" +
"</div>";
}).join("");
}
// STYLE-8M-4: история — экран; «Очистить» зовёт openHPHistory повторно,
// showScreen на том же экране только перерисует список.
if (typeof showScreen === "function") showScreen("hphistory");
}

function closeHPHistory() {
if (typeof currentScreenName === "function" && currentScreenName() === "hphistory") screenBack();
}

// ── Блок статуса версии ──
function updateVersionBlock(hasUpdate, worker) {
  if (hasUpdate && worker) window._swUpdateWorker = worker;
  if (!hasUpdate && window._swUpdateWorker) { hasUpdate = true; worker = window._swUpdateWorker; }
  var row = $('app-version-row');
  var badge = $('app-version-badge');
  var status = $('app-version-status');
  var ver = (typeof APP_VERSION !== 'undefined') ? APP_VERSION : '?';
  if (!row || !badge || !status) return;
  badge.textContent = 'v' + ver;
  if (hasUpdate) {
    row.classList.add('has-update');
    var latest = (typeof APP_CHANGELOG_RECENT !== 'undefined' && APP_CHANGELOG_RECENT.length > 0) ? APP_CHANGELOG_RECENT[0] : null;
    var count = latest ? latest.changes.length : 0;
    status.innerHTML = 'Доступно обновление' + (count ? ' (' + count + ' ' + (count % 10 === 1 && count % 100 !== 11 ? 'изменение' : (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 12 || count % 100 > 14)) ? 'изменения' : 'изменений') + ')' : '') + ' <button class="btn btn-primary btn-sm app-version-update-btn" id="version-install-btn">Установить</button>';
    var btn = $('version-install-btn');
    if (btn && worker) {
      btn.addEventListener('click', function() {
        btn.textContent = 'Обновляем…';
        btn.disabled = true;
        worker.postMessage({ type: 'SKIP_WAITING' });
      });
    }
  } else {
    row.classList.remove('has-update');
    status.innerHTML = '<span class="version-ok">Актуальная версия ✓</span> <button class="btn btn-text btn-sm app-version-force-btn" id="version-force-btn" title="Если новая версия не приходит: сбросить кэш приложения и загрузить заново. Персонажи не удаляются">Обновить принудительно</button>';
    var fbtn = $('version-force-btn');
    if (fbtn) fbtn.addEventListener('click', function() { forceAppUpdate(fbtn); });
  }
}

// Принудительное обновление: кэш Service Worker сбрасывается, данные в localStorage не трогаются
function forceAppUpdate(btn) {
  if (btn) { btn.textContent = 'Обновляем…'; btn.disabled = true; }
  if (window.AppLog) AppLog.action("app", "принудительное обновление");
  var reload = function() { location.reload(); };
  var tasks = [];
  if ('serviceWorker' in navigator) {
    tasks.push(navigator.serviceWorker.getRegistrations().then(function(regs) {
      return Promise.all(regs.map(function(r) { return r.unregister(); }));
    }));
  }
  if (window.caches && caches.keys) {
    tasks.push(caches.keys().then(function(keys) {
      return Promise.all(keys.map(function(k) { return caches.delete(k); }));
    }));
  }
  Promise.all(tasks).then(reload, reload);
}

