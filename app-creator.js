// ============================================
// МАСТ: пошаговый мастер создания персонажа
// ============================================
// Экран поверх листа (как «Повышение уровня»): лист загружен под ним, и мастер
// пишет в персонажа через поля листа и их же обработчики — логику не дублируем.
// Текущий шаг хранится в char._wizStep (id шага): выход и возврат помнят место.
// Стартовый уровень — char._wizLevel; повышения до него — шаг «Уровни».
// Самый дальний пройденный шаг создания — char._wizFar: до него открыт прыжок из «Все шаги».

var CREATOR_STEPS = [
  { id: "base",       title: "Основа",          render: _crRenderBase, valid: _crValidBase, why: function() { return "впишите имя персонажа"; } },
  { id: "race",       title: "Раса",            render: _crRenderRace, valid: _crValidRace, why: function(c) { return c.race ? "выберите вариант расы" : "выберите расу"; } },
  { id: "class",      title: "Класс",           render: _crRenderClass, valid: _crValidClass, why: function(c) {
    var mc = isMulticlass(c) && c.classes.filter(function(x) { return !x.subclass && x.level >= (edData(c).SUBCLASS_LEVEL[x.class] || 3); })[0];
    return mc ? "выберите подкласс — " + mc.class : c.class ? "выберите подкласс" : "выберите класс"; } },
  { id: "background", title: "Предыстория",     render: _crRenderBg, valid: _crValidBg, why: function(c) { return c.background ? "распределите бонусы предыстории" : "выберите предысторию"; } },
  { id: "abilities",  title: "Характеристики",  render: _crRenderAbil, after: _crAfterAbil, valid: _crValidAbil, leave: _crLeaveAbil, why: function() { return "задайте значение каждой из шести характеристик"; } },
  { id: "choices",    title: "Выборы",          render: _crRenderChoices, after: _crAfterChoices, valid: _crValidChoices, why: function(c) { return "осталось пунктов: " + _crTodo(c).length + " — список выше"; } },
  { id: "levels",     title: "Уровни",          render: _crRenderLevels, after: _crAfterLevels, valid: _crValidLevels, skip: function(c) { return _crTargetLevel(c) <= 1; },
    why: function(c) { return (c.level || 1) < _crTargetLevel(c) ? "повысьте уровень до " + _crTargetLevel(c) + "-го" : "сделайте выборы этого уровня"; } },
  { id: "spells",     title: "Заклинания",      render: _crRenderSpells, valid: _crValidSpells, skip: function(c) { return !c._wizEdit && !_crSpellRows(c).length && !_charMaxCastableLevel(c); },
    why: function(c) { return _crSpellRows(c).filter(function(r) { return r.have !== r.need; }).map(function(r) { return r.label.toLowerCase() + " " + r.have + " из " + r.need; }).join("; "); } },
  { id: "gear",       title: "Снаряжение",      render: _crRenderGear, after: creatorGearSync, valid: _crValidGear, why: function(c) { return "выдайте: " + _crGearTodo(c).map(function(r) { return r[0].replace(/<[^>]+>/g, "").toLowerCase(); }).join(", "); } },
  { id: "tune",       title: "Числа и\u00a0владения", render: _crRenderTune, after: _crAfterTune, skip: function(c) { return !c._wizEdit; } },
  { id: "persona",    title: "Личность",        render: _crRenderPersona },
  { id: "summary",    title: "Итог",            render: _crRenderSummary }
];

var _crId = null;

function _crChar() {
  return _crId == null ? null : characters.find(function(c) { return c.id === _crId; }) || null;
}

function _crVisible(char) {
  var r = [];
  for (var i = 0; i < CREATOR_STEPS.length; i++) if (!(CREATOR_STEPS[i].skip && CREATOR_STEPS[i].skip(char))) r.push(i);
  return r;
}

function _crStepAt(id) {
  for (var i = 0; i < CREATOR_STEPS.length; i++) if (CREATOR_STEPS[i].id === id) return i;
  return 0;
}
function _crStepIndex(char) { return _crStepAt(char._wizStep); }

/** Шаг основы, закрытый до «Разблокировать»; имя, пол и портрет на «Основе» меняются всегда. */
function _crFrozen(char, idx) { return !!char.basicLocked && idx <= _crLockIndex(); }

/** Последний шаг, куда можно прыгнуть: при создании — до самого дальнего, но не мимо незаполненного. */
function _crReach(char) {
  if (char._wizEdit) return CREATOR_STEPS.length - 1;
  var cur = _crStepIndex(char), far = Math.max(cur, _crStepAt(char._wizFar)), vis = _crVisible(char);
  for (var k = 0; k < vis.length; k++) {
    var i = vis[k], step = CREATOR_STEPS[i];
    if (i < cur || i >= far || _crFrozen(char, i) || !step.valid) continue;
    // значения характеристик уже записаны прошлой фиксацией основы
    if (step.id === "abilities" && _crAgFor !== char.id && char.basicLockedOnce) continue;
    if (!step.valid(char)) return i;
  }
  return far;
}

/** Открыть персонажа: незавершённый мастер — на его шаге, иначе лист. */
function openCharOrCreator(id) {
  var char = characters.find(function(c) { return c.id === id; });
  if (char && char._wizStep) openCreator(id); else loadCharacter(id);
}

/** «Изменить» на листе: мастер на первом незаполненном шаге вместо старого листа. */
function editInCreator() {
  var char = getCurrentChar();
  if (!char) return;
  if (char._wizStep && !char._wizEdit) { openCreator(char.id); return; } // создание не закончено
  if (basicMissing(char).length) char.basicLocked = false; // в основе пропуск — начинаем с неё
  char._wizEdit = true;
  char._wizStep = "base"; // в мастере недобор заклинаний считает свой шаг, а не «Выборы»
  var from = char.basicLocked ? _crLockIndex() + 1 : 0, vis = _crVisible(char), at = -1;
  for (var k = 0; k < vis.length; k++) {
    var i = vis[k];
    if (i < from) continue;
    if (at < 0) at = i;
    if (CREATOR_STEPS[i].valid && !CREATOR_STEPS[i].valid(char)) { at = i; break; }
  }
  char._wizStep = CREATOR_STEPS[at < 0 ? 0 : at].id;
  _crAgFor = null; // значения генератора — от свежих характеристик, а не от прошлой правки
  char.sheetLocked = false;
  saveToLocal();
  openCreator(char.id);
}

/** Уход с мастера мимо «← Выйти» (системная «Назад»): правка завершается, лист снова зафиксирован. */
function creatorEditLeave(screenName) {
  var char = _crChar();
  if (!char || !char._wizEdit || ["character", "home", "characters"].indexOf(screenName) === -1) return;
  _crEditSettle(char);
  delete char._wizStep;
  delete char._wizEdit;
  char.sheetLocked = true;
  saveToLocal();
  setTimeout(function() {
    if (currentId !== char.id) return;
    applySheetLockUI();
    _crRenderHosted();
  }, 0);
}

/** Правка уходит с шагов основы: дописать характеристики и снова зафиксировать основу, ничего не сбрасывая. */
function _crEditSettle(char) {
  if (char.basicLocked) return;
  if (char._wizStep === "abilities" && _ag && _crAgFor === char.id && !_agCommit(char)) {
    showToast("Характеристики не\u00a0изменены: распределены не\u00a0все значения", "warn");
  }
  _crAgFor = null;
  char.basicLocked = true;
  if (currentId !== char.id) return;
  applySheetLockUI();
  // как lockBasicInfo: черта происхождения, навыки и заклинания новой основы выдаются здесь
  renderRaceExtras();
  renderBackgroundExtras();
  renderClassSkills();
}

function openCreator(id) {
  if (_crId !== id) { _crRaceQuery = ""; _crHpMode = "avg"; }
  _crId = id;
  showScreen("creator");
  creatorRender();
  // Лист грузится под экраном: «creator» в SHEET_FLOW_SCREENS, экран не сменится
  loadCharacter(id);
  if (typeof maybeStartCreatorTour === "function") maybeStartCreatorTour();
}

function creatorRender() {
  var char = _crChar();
  var body = $("cr-body");
  if (!char || !body) return;
  var idx = _crStepIndex(char);
  var step = CREATOR_STEPS[idx];
  if (!char._wizEdit && idx > _crStepAt(char._wizFar)) char._wizFar = step.id;
  var dots = "";
  _crVisible(char).forEach(function(i) {
    dots += '<span class="cr-dot' + (i < idx ? " done" : i === idx ? " current" : "") + '" title="' + escapeHtml(CREATOR_STEPS[i].title) + '"></span>';
  });
  $("cr-progress").innerHTML = '<div class="cr-dots" aria-hidden="true">' + dots + '</div>' +
    '<div class="cr-step-label">Шаг ' + (_crVisible(char).indexOf(idx) + 1) + ' · <b>' + escapeHtml(step.title) + '</b></div>' +
    '<button type="button" class="hp-act cr-steps" onclick="creatorSteps()">Все шаги ▾</button>';
  var frozen = _crFrozen(char, idx);
  var title = $("cr-title");
  if (title) title.textContent = char._wizEdit ? "Изменить персонажа" : "Новый персонаж";
  _crUnmountPanels();
  body.setAttribute("data-step", step.id);
  body.innerHTML = frozen ? _crRenderFrozen(char, step) : step.render ? step.render(char) :
    '<p class="cr-hint">Этот шаг ещё в&nbsp;работе. Пока его можно заполнить на&nbsp;листе — ссылка внизу.</p>';
  _agHost = "ag-body";
  if (!frozen && step.after) step.after(char);
  $("cr-prev").style.visibility = idx > 0 ? "" : "hidden";
  $("cr-next").textContent = idx === CREATOR_STEPS.length - 1 ? "Персонаж готов" : "Далее";
  _crSyncNext();
}

/** Список шагов, чтобы не идти к нужному через «Далее»; при создании непройденные закрыты. */
function creatorSteps() {
  var char = _crChar();
  if (!char) return;
  var vis = _crVisible(char), cur = vis.indexOf(_crStepIndex(char)), reach = _crReach(char);
  openMobSheet("Все шаги", mobSheetActs(vis.map(function(i) { return [CREATOR_STEPS[i].title, "_crGoStep('" + CREATOR_STEPS[i].id + "')"]; })));
  var rows = document.querySelectorAll("#mob-sheet-list .mob-sheet-row");
  if (rows[cur]) rows[cur].setAttribute("aria-current", "step");
  vis.forEach(function(i, k) { if (rows[k] && i > reach) rows[k].disabled = true; });
}

/** Перерисовка снаружи (аватар, смена редакции) — только если мастер на экране. */
function creatorRefresh() {
  if (typeof currentScreenName === "function" && currentScreenName() === "creator") creatorRender();
}

function _crSyncNext() {
  var char = _crChar();
  var btn = $("cr-next");
  if (!char || !btn) return;
  var step = CREATOR_STEPS[_crStepIndex(char)];
  var frozen = _crFrozen(char, _crStepIndex(char));
  // в правке незаполненные выборы не держат: они видны в «Осталось», а основа проверяется
  var gate = !frozen && !(char._wizEdit && _crStepIndex(char) > _crLockIndex());
  btn.disabled = gate && !!(step.valid && !step.valid(char));
  var why = $("cr-why"), text = btn.disabled && step.why ? step.why(char) : "";
  if (why) why.textContent = text ? "Чтобы продолжить: " + text : "";
}

/** Мастер держит панели листа на шаге «Выборы» (снаряжение там не показываем). */
function creatorHostsPanels() {
  return typeof currentScreenName === "function" && currentScreenName() === "creator";
}

/** Есть ли место под заклинание по лимитам класса; иначе подсказка и отказ (addSpell в мастере). */
function creatorSpellRoom(char, sp) {
  if (char._wizEdit) return true; // правка: мастер игры мог дать заклинание сверх лимита, круга и класса
  var cap = _charMaxCastableLevel(char);
  if (sp.level > 0 && cap && sp.level > cap) { showToast("Заклинания " + sp.level + "-го круга пока недоступны — до " + cap + "-го", "warn"); return false; }
  var c = _crSpellRow(char, "cantrips");
  var room = sp.level > 0 ? _crListRoom(char, sp) : !!(c && c.have < c.need);
  if (!room && sp.level > 0 && _crListRoom(char)) {
    showToast("Осталось место только под заклинания школы «" + rulesSpellbookSize(char).school + "» — их даёт подкласс", "warn");
    return false;
  }
  if (!room) showToast((sp.level > 0 ? "Заклинания" : "Заговоры") + " уже выбраны по лимиту класса — уберите одно, чтобы взять другое", "warn");
  return room;
}

function _crLockIndex() {
  for (var i = 0; i < CREATOR_STEPS.length; i++) if (CREATOR_STEPS[i].id === "abilities") return i;
  return -1;
}

function _crRenderFrozen(char, step) {
  return (step.id === "base" ? _crNameField(char) + _crGenderField(char) + _crAvatarRow(char) + _crBooksRow(char) : "") +
    '<p class="cr-hint">Основа персонажа зафиксирована: ' + (step.id === "base" && !char._wizEdit ? "стартовый уровень, " : "") + 'раса, класс, предыстория и&nbsp;характеристики больше не&nbsp;меняются. Чтобы исправить их, разблокируйте основу.</p>' +
    '<div class="list-row cr-row"><button type="button" class="hp-act" onclick="unlockBasicInfo()">Разблокировать основу →</button></div>';
}

function _crGo(delta) {
  var char = _crChar();
  if (!char) return;
  var idx = _crStepIndex(char) + delta;
  // пустые шаги (уровни на 1-м, заклинания у незаклинателя) проходим насквозь
  while (idx > 0 && idx < CREATOR_STEPS.length && CREATOR_STEPS[idx].skip && CREATOR_STEPS[idx].skip(char)) idx += delta;
  if (idx < 0) return;
  if (idx >= CREATOR_STEPS.length) { _crLeaveToSheet(); return; }
  char._wizStep = CREATOR_STEPS[idx].id;
  saveToLocal();
  creatorRender();
  try { window.scrollTo({ top: 0, left: 0, behavior: "auto" }); } catch (e) {}
}

function creatorNext() {
  if ($("cr-next").disabled) return;
  var char = _crChar();
  var step = char && CREATOR_STEPS[_crStepIndex(char)];
  if (step && step.leave && !_crFrozen(char, _crStepIndex(char)) && step.leave(char) === false) return;
  _crGo(1);
}
function creatorPrev() { _crGo(-1); }

/** «← Выйти»: шаг уже сохранён, черновик без имени вычистит _purgeDraftChars. */
function creatorExit() { if (_crChar() && _crChar()._wizEdit) _crLeaveToSheet(); else screenBack(); }

/** Конец мастера: дальше — запертый лист. */
function _crLeaveToSheet() {
  var char = _crChar();
  if (!char) return;
  if (char._wizEdit) { _crEditSettle(char); delete char._wizEdit; }
  char.sheetLocked = true;
  delete char._wizStep;
  delete char._wizLevel;
  delete char._wizFar;
  saveToLocal();
  showScreen("character");
  applySheetLockUI();
  // PLAY7-1 (PT-798): панели рисовались в мастере без снаряжения — на листе перерисовать
  _crRenderHosted();
  if (typeof maybeStartSheetTour === "function") maybeStartSheetTour();
}

function _crRenderHosted() {
  _CR_HOSTED.forEach(function(h) { if (typeof window[h[2]] === "function") window[h[2]](); });
}

/** Записать значение в персонажа и пересчитать. */
function _crSetField(id, value) {
  setCharField(id, value);
  updateChar();
}

// ── Шаг 1: основа ───────────────────────────────

function _crValidBase(char) {
  var lvl = char._wizLevel == null ? 1 : char._wizLevel;
  return !!(char.name && char.name.trim() && char.name !== DEFAULT_CHARACTER.name) && lvl >= 1 && lvl <= 20;
}

function _crSeg(label, items, cur, onclick, disabledFn) {
  var html = '<div class="theme-picker-row list-row cr-row"><span class="theme-picker-label">' + label + '</span>' +
    '<div class="theme-picker-btns seg-group" role="radiogroup" aria-label="' + label + '">';
  items.forEach(function(it) {
    var on = it[0] === cur;
    var dis = disabledFn && disabledFn(it[0]);
    html += '<button type="button" class="theme-picker-btn seg' + (on ? " active" : "") + '" role="radio" aria-checked="' + on + '"' +
      (dis ? ' disabled title="Редакцию можно сменить, пока не выбраны класс, раса и предыстория"' : "") +
      ' onclick="' + onclick + '(\'' + it[0] + '\')">' + it[1] + '</button>';
  });
  return html + '</div></div>';
}

function _crRenderBase(char) {
  var ed = char.edition === "2024" ? "2024" : "2014";
  var busy = typeof _cwEditionBusy === "function" && _cwEditionBusy(char);
  return '' +
    _crSeg("Редакция правил", [["2014", "2014"], ["2024", "2024"]], ed, "creatorSetEdition",
      function(v) { return busy && v !== ed; }) +
    _crNameField(char) + _crGenderField(char) + _crAvatarRow(char) + _crBooksRow(char) +
    (char._wizEdit ? '<p class="cr-hint">Уровень — ' + (char.level || 1) + '-й. Он растёт кнопкой «Повысить» на&nbsp;листе, исправить его можно на&nbsp;шаге «Класс».</p>' :
    '<div class="cr-field"><label for="cr-level">Стартовый уровень</label>' +
      '<input type="number" id="cr-level" class="field cr-level" min="1" max="20" inputmode="numeric" value="' + (char._wizLevel == null ? 1 : char._wizLevel) + '" oninput="creatorSetLevel(this.value)">' +
      '<div class="cr-hint">Герой создаётся на&nbsp;1-м уровне, затем мастер проведёт повышения до&nbsp;выбранного.</div></div>');
}

function _crNameField(char) {
  var name = char.name === DEFAULT_CHARACTER.name ? "" : (char.name || "");
  return '<div class="cr-field"><label for="cr-name">Имя</label><div class="name-input-row">' +
    '<input type="text" id="cr-name" class="field" maxlength="60" placeholder="Как зовут героя?" value="' + escapeHtml(name) + '" oninput="creatorSetName(this.value)">' +
    '<button type="button" class="icon-btn name-roll-btn" onclick="creatorRollName()" title="Случайное имя" aria-label="Сгенерировать случайное имя"><span data-ico="dice">🎲</span></button>' +
  '</div></div>';
}
function _crGenderField(char) {
  return _crSeg("Пол", [["", "Не&nbsp;указан"], ["м", "Мужской"], ["ж", "Женский"]], char.gender || "", "creatorSetGender");
}
function _crAvatarRow(char) {
  var av = safeImageSrc(char.avatar);
  var avHtml = av ? '<img src="' + escapeHtml(av) + '" alt="Портрет">' : '<img src="assets/avatar-fallback.webp" alt="">';
  return '<div class="list-row cr-row cr-avatar-row"><span class="cr-avatar">' + avHtml + '</span>' +
    '<button type="button" class="hp-act" onclick="openAvatarModal(event)">' + (av ? "Сменить портрет" : "Выбрать портрет") + ' →</button></div>';
}

/** Книги, которые есть смысл переключать: с контентом, включённые в настройках, и пакеты своей редакции. */
function _crBookCodes(char) {
  var ed = char.edition === "2024" ? "2024" : "2014";
  // в 2024 всё из одной книги игрока: дополнения ничего не меняют
  var codes = ed === "2024" ? [] : booksWithContent().filter(bookGloballyOn);
  packByCode(""); // подписи пакетов в SOURCE_LABELS
  return codes.concat(PACKS.filter(function(p) { return p.edition === ed; }).map(function(p) { return "HB:" + p.id; }).filter(bookGloballyOn));
}
function _crBooksText(char) {
  var on = _crBookCodes(char).filter(function(c) { return charHasBook(char, c); }).length;
  return "PHB" + (on ? " + " + on : "");
}
/** При создании книги, как и вся основа, меняются до её фиксации; в «Изменить» — всегда. */
function _crBooksOpen(char) { return !!char._wizEdit || !char.basicLocked; }
function _crBooksRow(char) {
  if (!_crBookCodes(char).length) return "";
  var text = _crBooksText(char);
  return '<div class="list-row cr-row cr-books-row"><span>Книги персонажа</span>' +
    (_crBooksOpen(char) ? '<button type="button" class="hp-act" id="cr-books" onclick="creatorBooks()">' + text + ' →</button>' : '<span class="cr-books-v">' + text + '</span>') + '</div>';
}
function creatorBooks() {
  var char = _crChar();
  if (!char || !_crBooksOpen(char)) return;
  openMobSheet("Книги персонажа", '<p class="mob-sheet-text">Книга игрока включена всегда. Уже выбранное из&nbsp;выключенной книги остаётся у&nbsp;персонажа.</p>' +
    _crBookCodes(char).map(function(code) {
      return '<label class="mob-sheet-row list-row mob-sheet-check"><input type="checkbox"' + (charHasBook(char, code) ? " checked" : "") +
        ' onchange="creatorToggleBook(\'' + code + '\')"><span>' + escapeHtml((SOURCE_LABELS[code] || { full: code }).full) + '</span></label>';
    }).join(""));
}
function creatorToggleBook(code) {
  var char = _crChar();
  if (!char || !_crBooksOpen(char)) return;
  // пакеты включены по умолчанию — у персонажа хранится список выключенных
  var key = code.indexOf("HB:") === 0 ? "packsOff" : "books";
  if (!Array.isArray(char[key])) char[key] = key === "books" ? BOOK_CODES.slice() : [];
  var i = char[key].indexOf(code);
  if (i === -1) char[key].push(code); else char[key].splice(i, 1);
  updateChar();
  saveToLocal();
  var btn = $("cr-books");
  if (btn) btn.textContent = _crBooksText(char) + " →";
}

function creatorSetEdition(ed) {
  var char = _crChar();
  if (!char || typeof setDraftEdition !== "function") return;
  setDraftEdition(ed);
  creatorRender();
}

function creatorSetName(v) {
  var char = _crChar();
  if (char && (char._wizEdit || char.basicLocked) && !v.trim()) return; // пока поле пустое, остаётся прежнее имя
  _crSetField("char-name", v);
  _crSyncNext();
}

function creatorRollName() {
  if (typeof rollRandomName !== "function") return;
  rollRandomName();
  var inp = $("cr-name"), char = getCurrentChar();
  if (inp && char) inp.value = char.name;
  _crSyncNext();
}

function creatorSetGender(g) {
  onGenderChange(g);
  creatorRender();
}

function creatorSetLevel(v) {
  var char = _crChar();
  if (!char) return;
  var n = parseInt(v, 10);
  char._wizLevel = isNaN(n) ? 0 : n;
  if (n >= 1 && n <= 20) saveToLocal();
  _crSyncNext();
}

// ── Карточки выбора ─────────────────────────────

var _CR_STAT_SHORT = { str: "СИЛ", dex: "ЛОВ", con: "ТЕЛ", int: "ИНТ", wis: "МУД", cha: "ХАР" };

/** Карточка: значение уходит через data-v, чтобы кавычки в названиях не ломали onclick. */
function _crCard(value, name, meta, desc, onclick, cls) {
  return '<button type="button" class="cr-card' + (cls ? " " + cls : "") + '" data-v="' + escapeHtml(value) + '" onclick="' + onclick + '(this.dataset.v)">' +
    '<span class="cr-card-name">' + escapeHtml(name) + '</span>' +
    (meta ? '<span class="cr-card-meta">' + meta + '</span>' : "") +
    (desc ? '<span class="cr-card-desc">' + escapeHtml(desc) + '</span>' : "") +
    '</button>';
}

// Списки выбора — из таблиц редакции: [{ value, text, group }].
var _CR_CLASS_ORDER = ["Волшебник", "Чародей", "Колдун", "Друид", "Жрец", "Бард", "Паладин", "Следопыт", "Воин", "Монах", "Плут", "Варвар", "Изобретатель"];
var _CR_SIZES = ["Маленький", "Средний", "Большой"];
var _CR_ALIGNMENTS = ["Законно-доброе", "Нейтрально-доброе", "Хаотично-доброе", "Законно-нейтральное", "Истинно-нейтральное",
  "Хаотично-нейтральное", "Законно-злое", "Нейтрально-злое", "Хаотично-злое"];
var _CR_ARMOR_GROUPS = { light: "Лёгкий доспех", medium: "Средний доспех", heavy: "Тяжёлый доспех" };

// Раса вне книг персонажа скрыта, уже выбранная остаётся.
function _crRaceOptions(char) {
  var tbl = edData(char).RACE_DATA || {}, out = [], packs = _packRaceOptions(char, tbl).map(function(x) { return x.name; });
  if (char.edition === "2024") {
    Object.keys(tbl).concat(char.race && !(char.race in tbl) ? [char.race] : []).forEach(function(name) {
      var src = tbl[name] && tbl[name].source;
      if (typeof src === "string" && src.indexOf("HB:") === 0 && packs.indexOf(name) === -1) return;
      out.push({ value: name, group: "" });
    });
    return out;
  }
  RACE_GROUPS_2014.forEach(function(g) {
    g[1].forEach(function(name) {
      if (name === char.race || charHasBook(char, RACE_DATA[name].source)) out.push({ value: name, group: g[0] });
    });
  });
  return out.concat(packs.map(function(name) { return { value: name, group: "Хоумбрю" }; }));
}

function _crClassOptions(char) {
  var names = rulesClassNames(char);
  return _CR_CLASS_ORDER.concat(names.concat(char.class || []).filter(function(n, i, a) { return _CR_CLASS_ORDER.indexOf(n) === -1 && a.indexOf(n) === i; }));
}

function _crSubclassOptions(char) {
  return (edData(char).SUBCLASSES[char.class] || []).filter(function(n) { return n === char.subclass || subclassInBooks(n, char); });
}

function _crBgOptions(char) {
  var tbl = edData(char).BACKGROUND_SKILLS || {};
  return Object.keys(tbl).filter(function(n) {
    return char.edition === "2024" || n === char.background || charHasBook(char, tbl[n].source);
  }).concat(CUSTOM_BACKGROUND_KEY);
}

function _crArmorList(char) {
  var out = ARMOR_PRESETS.map(function(p) {
    return { value: p.id, group: _CR_ARMOR_GROUPS[p.type] || "",
      text: p.id === "none" ? "Без\u00a0доспехов" : p.name + " (КД " + p.baseAC + (p.strReq ? ", СИЛ " + p.strReq : "") + ")" };
  });
  _armorInvOptions(char).forEach(function(o) { out.push({ value: "inv:" + o.name, group: "Из\u00a0инвентаря", text: o.name + " (КД " + o.ac + ")" }); });
  return out.concat({ value: "custom", group: "", text: "Вручную" });
}

// ── Шаг 2: раса ─────────────────────────────────

var _crRaceQuery = "";

function _crRaceData(char, race) {
  var tbl = edData(char).RACE_DATA || {};
  return tbl[race] || null;
}

function _crSpeciesSingles(data) {
  return (data && Array.isArray(data.choices) ? data.choices : []).filter(function(ch) { return ch.type === "single"; });
}

function _crValidRace(char) {
  if (!char.race) return false;
  if (char.edition !== "2024") return true;
  var picks = char.speciesChoices || {};
  return _crSpeciesSingles(_crRaceData(char, char.race)).every(function(ch) { return !!picks[ch.id]; });
}

function _crRaceMeta(char, data) {
  if (!data) return "";
  var parts = [];
  Object.keys(data.stats || {}).forEach(function(k) {
    var v = data.stats[k];
    parts.push((v > 0 ? "+" : "") + v + "&nbsp;" + _CR_STAT_SHORT[k]);
  });
  if (Array.isArray(data.size)) parts.push(data.size.join("/"));
  else if (data.size && data.size !== "Средний") parts.push(escapeHtml(data.size));
  if (data.speed) parts.push(data.speed + "&nbsp;фт");
  if (data.darkvision) parts.push("тёмное зрение " + data.darkvision + "&nbsp;фт");
  return parts.join(" · ");
}

function _crRaceDesc(data) {
  if (!data) return "";
  if (Array.isArray(data.traits)) return data.traits.map(function(t) { return t.name; }).join(" · ");
  return data.traits || "";
}

function _crRenderRaceList(char) {
  var q = _crRaceQuery.trim().toLowerCase();
  var html = "", group = null;
  // PLAY5-6б (PT-600): группы сворачиваются; без поиска открыта только группа выбранной расы
  var close = function() { return group ? '</div></details>' : '</div>'; };
  var opts = _crRaceOptions(char);
  opts.forEach(function(o) {
    var data = _crRaceData(char, o.value);
    if (q && (o.value + " " + o.group + " " + _crRaceDesc(data)).toLowerCase().indexOf(q) === -1) return;
    if (o.group !== group) {
      if (group !== null) html += close();
      group = o.group;
      var isOpen = !!q || opts.some(function(x) { return x.group === group && x.value === char.race; });
      html += (group ? '<details class="cr-race-grp"' + (isOpen ? " open" : "") + '><summary class="cr-group-title">' + escapeHtml(group) + '</summary>' : "") + '<div class="cr-cards">';
    }
    html += _crCard(o.value, o.value, _crRaceMeta(char, data), _crRaceDesc(data), "creatorPickRace",
      o.value === char.race ? "selected" : "");
  });
  if (group !== null) html += close();
  return html || '<p class="cr-hint">Ничего не&nbsp;найдено.</p>';
}

function _crRenderRace(char) {
  var is24 = char.edition === "2024";
  var html = '<p class="cr-hint">' + (is24 ? "Вид даёт размер, скорость и&nbsp;особенности. Характеристики в&nbsp;2024 растут от&nbsp;предыстории." :
    "Раса даёт бонусы к&nbsp;характеристикам, скорость и&nbsp;особенности. Подрасы — отдельные карточки в&nbsp;группе.") + '</p>';
  var data = char.race ? _crRaceData(char, char.race) : null;
  if (data) {
    html += '<div class="cr-picked"><div class="cr-picked-title">' + escapeHtml(char.race) + '</div>' +
      '<div class="cr-card-meta">' + _crRaceMeta(char, data) + '</div>';
    if (Array.isArray(data.traits)) {
      data.traits.forEach(function(t) { html += '<p class="cr-picked-text"><b>' + escapeHtml(t.name) + '.</b> ' + escapeHtml(t.desc) + '</p>'; });
    } else if (data.traits) html += '<p class="cr-picked-text">' + escapeHtml(data.traits) + '</p>';
    html += '</div>';
    var picks = char.speciesChoices || {};
    _crSpeciesSingles(is24 ? data : null).forEach(function(ch) {
      html += '<div class="cr-group-title">' + escapeHtml(ch.name) + '</div><div class="cr-cards">';
      (ch.options || []).forEach(function(op) {
        html += _crCard(ch.id + "|" + op.id, op.name, "", op.desc || "", "creatorPickSpeciesOpt",
          picks[ch.id] === op.id ? "selected" : "");
      });
      html += '</div>';
    });
    var rest = [];
    if (edData(char).RACE_STAT_PICKS[char.race] && !is24) rest.push("+1 к&nbsp;двум характеристикам");
    if (edData(char).RACE_SKILL_PICKS[char.race] && !is24) rest.push("навыки");
    var rl = edData(char).RACE_LANGUAGES && edData(char).RACE_LANGUAGES[char.race];
    if (rl && rl.choice > 0) rest.push("языки");
    if (rest.length) html += '<p class="cr-hint">Остальные выборы расы (' + rest.join(", ") + ') — на&nbsp;шаге «Выборы».</p>';
  }
  html += '<div class="cr-field"><label for="cr-race-q">Поиск</label>' +
    '<input type="search" id="cr-race-q" class="field" placeholder="' + (is24 ? "Название вида" : "Название расы или книги") + '" value="' + escapeHtml(_crRaceQuery) + '" oninput="creatorRaceSearch(this.value)"></div>' +
    '<div id="cr-race-list">' + _crRenderRaceList(char) + '</div>';
  return html;
}

function creatorRaceSearch(v) {
  var char = _crChar();
  _crRaceQuery = v || "";
  var box = $("cr-race-list");
  if (char && box) box.innerHTML = _crRenderRaceList(char);
}

function creatorPickRace(v) {
  var char = _crChar();
  if (!char || char.race === v) return;
  onRacePick(v);
  creatorRender();
}

function creatorPickSpeciesOpt(v) {
  var p = String(v).split("|");
  if (typeof toggleSpeciesChoice === "function") toggleSpeciesChoice(p[0], p[1]);
  creatorRender();
}

// ── Шаг 3: класс ────────────────────────────────

var _CR_CLASS_BLURB = {
  "Варвар": "Свирепый воин: ярость даёт урон и стойкость.",
  "Бард": "Маг-вдохновитель: поддержка союзников, навыки и заклинания.",
  "Воин": "Мастер оружия и доспехов, больше всех атак.",
  "Волшебник": "Учёный маг с самым широким выбором заклинаний.",
  "Друид": "Хранитель природы: стихийная магия и дикий облик.",
  "Жрец": "Проводник божества: лечение, защита и божественная магия.",
  "Изобретатель": "Мастер магических предметов: инфузии, инструменты и\u00a0заклинания на\u00a0Интеллекте.",
  "Колдун": "Маг по договору с покровителем: мистический заряд и воззвания.",
  "Монах": "Боец без доспехов: удары руками, ци и подвижность.",
  "Паладин": "Святой воин в доспехах: божественная кара, лечение и ауры.",
  "Плут": "Ловкач и мастер навыков: скрытая атака и хитрые действия.",
  "Следопыт": "Охотник и разведчик: оружие, выживание и магия природы.",
  "Чародей": "Маг с врождённой силой: меньше заклинаний, зато метамагия."
};

function _crClassMeta(char, cls) {
  var ed = edData(char);
  var hd = ed.CLASS_HIT_DICE && ed.CLASS_HIT_DICE[cls];
  var sv = (ed.CLASS_SAVE_PROFICIENCIES || CLASS_SAVE_PROFICIENCIES)[cls] || [];
  var parts = [];
  if (hd) parts.push("кость хитов к" + hd);
  if (sv.length) parts.push("спасброски " + sv.map(function(k) { return _CR_STAT_SHORT[k]; }).join(", "));
  return parts.join(" · ");
}

/** Подкласс выбирается здесь, только если лист открыл его на 1 уровне. */
function _crSubclassOpen() {
  return subclassOpen(getCurrentChar());
}

function _crValidClass(char) {
  if (!char.class) return false;
  if (isMulticlass(char)) return char.classes.every(function(c) { return c.subclass || c.level < (edData(char).SUBCLASS_LEVEL[c.class] || 3); });
  return !_crSubclassOpen() || !!char.subclass;
}

function _crBuildsFor(char) {
  var ed = char.edition === "2024" ? "2024" : "2014";
  return (window.CHARACTER_BUILDS || []).concat(typeof packBuilds === "function" ? packBuilds() : []).filter(function(b) {
    return b.className === char.class && (b.edition || "2014") === ed;
  });
}

/** Правка: состав классов, уровни и подклассы каждого — экран раскладки (openMcLayout). */
function _crMcRow(char) {
  return '<div class="list-row cr-row"><button type="button" class="hp-act" onclick="openMcLayout()">Классы, уровни и&nbsp;подклассы →</button></div>';
}

function _crRenderClass(char) {
  if (char._wizEdit && isMulticlass(char)) {
    return '<p class="cr-hint">Первый класс — начальный: он даёт спасброски и&nbsp;полные владения.</p><div class="hp-rows">' +
      char.classes.map(function(c) {
        var at = edData(char).SUBCLASS_LEVEL[c.class] || 3;
        return '<div class="hp-row list-row hp-row--static cr-sum-row cr-mc-row"><span class="cr-sum-k">' + escapeHtml(c.class) + ' ' + c.level + '</span><span class="cr-sum-v' + (!c.subclass && c.level >= at ? " is-miss" : "") + '">' +
          escapeHtml(c.subclass || (c.level >= at ? "подкласс не\u00a0выбран" : "подкласс с\u00a0" + at + "\u00a0уровня класса")) + '</span></div>';
      }).join("") + '</div>' + _crMcRow(char);
  }
  var html = '<p class="cr-hint">Класс задаёт хиты, владения, спасброски и&nbsp;то, чем герой занят в&nbsp;бою.</p><div class="cr-cards">';
  _crClassOptions(char).forEach(function(c) {
    if (!classInBooks(c, char) && c !== char.class) return;
    var src = edData(char).CLASS_SOURCE[c], lbl = src && src.indexOf("HB:") === 0 && SOURCE_LABELS[src];
    html += _crCard(c, c, _crClassMeta(char, c), _CR_CLASS_BLURB[c] || (lbl ? lbl.full : ""), "creatorPickClass",
      c === char.class ? "selected" : "");
  });
  html += '</div>';
  if (!char.class) return html;
  if (char._wizEdit) html += _crMcRow(char);

  html += '<div class="list-row cr-row"><button type="button" class="hp-act" onclick="openClassPlan()">План класса 1–20 →</button></div>';

  var rec = typeof getBuildRecSubclass === "function" ? getBuildRecSubclass(char) : null;
  var unlock = edData(char).SUBCLASS_LEVEL[char.class] || 3;
  html += '<div class="cr-group-title">Подкласс</div>';
  if (_crSubclassOpen()) {
    html += '<div class="cr-cards">';
    _crSubclassOptions(char).forEach(function(n) {
      var cls = (n === char.subclass ? "selected" : "") + (n === rec ? " is-rec" : "");
      html += _crCard(n, n, n === rec ? '<span class="cr-rec">совет билда</span>' : "", "", "creatorPickSubclass", cls);
    });
    html += '</div>';
  } else {
    var lvl = char._wizLevel || 1;
    html += '<p class="cr-hint">Подкласс открывается на&nbsp;' + unlock + '&nbsp;уровне' +
      (lvl >= unlock ? " — мастер предложит его на&nbsp;шаге «Уровни»" : "") +
      (rec ? '. Совет билда: <b>' + escapeHtml(rec) + '</b>' : "") + '.</p>';
  }

  html += '<div class="cr-group-title">Готовый билд</div>';
  if (!window.CHARACTER_BUILDS) {
    if (typeof _withBuilds === "function") _withBuilds(creatorRefresh);
    return html + '<p class="cr-hint">Загружаю билды…</p>';
  }
  var builds = _crBuildsFor(char);
  if (!builds.length) return html + '<p class="cr-hint">Для этого класса билдов пока нет.</p>';
  html += '<p class="cr-hint">Билд необязателен: он подскажет подкласс, характеристики, черты и&nbsp;заклинания на&nbsp;следующих шагах.</p><div class="cr-cards">';
  builds.forEach(function(b) {
    var meta = [b.subclass, b.race, b.background, b.pack ? "пакет «" + b.packName + "»" : ""].filter(Boolean).map(escapeHtml).join(" · ");
    html += _crCard(b.id, b.title, meta, b.summary || "", "creatorPickBuild", char.buildId === b.id ? "selected" : "");
  });
  return html + '</div>';
}

function creatorPickClass(v) {
  var char = _crChar();
  if (!char || char.class === v) return;
  onClassPick(v);
  // билд другого класса больше не подсказывает
  var b = char.buildId && window.getBuildById && window.getBuildById(char.buildId);
  if (b && b.className !== v && typeof _setCharBuildId === "function") _setCharBuildId(char, null);
  creatorRender();
}

function creatorPickSubclass(v) {
  var char = _crChar();
  if (!char) return;
  onSubclassPick(char.subclass === v ? "" : v);
  creatorRender();
}

function creatorPickBuild(id) {
  var char = _crChar();
  if (!char || typeof _setCharBuildId !== "function") return;
  _setCharBuildId(char, char.buildId === id ? null : id);
  creatorRender();
}

// ── Шаг 4: предыстория ──────────────────────────

function _crBgDef(char, bg) {
  return typeof getBackgroundDef === "function" ? getBackgroundDef(char, bg) : null;
}

function _crFeatName(char, id) {
  var d = id && typeof getFeatDef === "function" ? getFeatDef(char, id) : null;
  return d ? d.name : "";
}

function _crValidBg(char) {
  if (!char.background) return false;
  if (char.edition !== "2024") return true;
  var def = _crBgDef(char);
  if (!def) return false;
  if (def.custom && (def.abilities.length < 3 || !def.featId)) return false;
  return (def.abilities || []).length !== 3 || validateBgStatChoice(def, char.bgStatChoice).complete;
}

function _crBgMeta(char, name) {
  if (name === CUSTOM_BACKGROUND_KEY) return char.edition === "2024" ? "три характеристики, два навыка и&nbsp;черта на&nbsp;выбор" : "умение любой предыстории, два навыка на&nbsp;выбор";
  var d = _crBgDef(char, name);
  if (!d) return "";
  var parts = [];
  if (d.abilities && d.abilities.length) parts.push(d.abilities.map(function(k) { return _CR_STAT_SHORT[k]; }).join("/"));
  if (d.featId) parts.push("черта: " + escapeHtml(_crFeatName(char, d.featId) + (d.featOpt ? " (" + d.featOpt + ")" : "")));
  if (d.skills && d.skills.length) parts.push(escapeHtml(d.skills.join(", ")));
  if (d.skillChoice) parts.push("навыки на&nbsp;выбор");
  return parts.join(" · ");
}

function _crRenderBg(char) {
  var is24 = char.edition === "2024";
  var html = '<p class="cr-hint">' + (is24 ? "Предыстория даёт +2/+1 к&nbsp;характеристикам, черту происхождения, навыки и&nbsp;снаряжение." :
    "Предыстория даёт навыки, инструменты, языки и&nbsp;особое умение.") + '</p>';
  var def = char.background ? _crBgDef(char) : null;
  if (def) {
    html += '<div class="cr-picked"><div class="cr-picked-title">' + escapeHtml(def.custom ? "Своя предыстория" : char.background) + '</div>' +
      '<div class="cr-card-meta">' + _crBgMeta(char, char.background) + '</div>';
    if (def.feature && def.feature.name) html += '<p class="cr-picked-text"><b>' + escapeHtml(def.feature.name) + '.</b> ' + escapeHtml(def.feature.desc || "") + '</p>';
    html += '</div>';
    if (is24) html += _crRenderBgStats(char, def);
    if (!is24 || def.custom || def.skillChoice) html += '<p class="cr-hint">Навыки, инструменты и&nbsp;языки на&nbsp;выбор — на&nbsp;шаге «Выборы».</p>';
  }
  html += '<div class="cr-cards">';
  _crBgOptions(char).forEach(function(n) {
    var title = n === CUSTOM_BACKGROUND_KEY ? "Своя предыстория" : n;
    html += _crCard(n, title, _crBgMeta(char, n), "", "creatorPickBg", n === char.background ? "selected" : "");
  });
  return html + '</div>';
}

/** 2024: три характеристики «своей» предыстории, распределение +2/+1 и черта происхождения. */
function _crRenderBgStats(char, def) {
  var html = "";
  if (def.custom) {
    html += '<div class="cr-group-title">Характеристики своей предыстории (' + def.abilities.length + '/3)</div><div class="race-extras-row cr-chips">';
    AG_KEYS.forEach(function(k) {
      html += _crChip(k, _CR_STAT_SHORT[k], def.abilities.indexOf(k) !== -1, "creatorBgCustomStat");
    });
    html += '</div>';
  }
  if (def.abilities.length === 3) {
    var bsc = char.bgStatChoice || { mode: "2+1", alloc: {} };
    var alloc = bsc.alloc || {};
    html += '<div class="cr-group-title">Прибавки к&nbsp;характеристикам</div><div class="race-extras-row cr-chips">' +
      _crChip("2+1", "+2 / +1", bsc.mode !== "1+1+1", "creatorBgStatMode") +
      _crChip("1+1+1", "+1 / +1 / +1", bsc.mode === "1+1+1", "creatorBgStatMode") + '</div>';
    if (bsc.mode !== "1+1+1") {
      html += '<div class="race-extras-row cr-chips">';
      def.abilities.forEach(function(k) {
        html += _crChip(k, _CR_STAT_SHORT[k] + (alloc[k] ? " +" + alloc[k] : ""), !!alloc[k], "creatorBgStat");
      });
      html += '</div><p class="cr-hint">Первая выбранная получает +2, вторая — +1.</p>';
    }
  }
  html += '<div class="cr-group-title">Черта происхождения</div>';
  if (def.custom) {
    html += '<div class="cr-cards">';
    (edData(char).FEATS_DATA || []).filter(function(f) { return f.category === "origin"; }).forEach(function(f) {
      html += _crCard(f.id, f.name, "", f.desc || "", "creatorBgCustomFeat", def.featId === f.id ? "selected" : "");
    });
    html += '</div>';
  } else {
    html += '<p class="cr-hint"><b>' + escapeHtml(_crFeatName(char, def.featId) + (def.featOpt ? " (" + def.featOpt + ")" : "")) +
      '</b> — выдаётся вместе с&nbsp;предысторией после шага «Характеристики».</p>';
  }
  return html;
}

function _crChip(value, label, on, onclick, fixed) {
  return '<button type="button" class="race-extras-stat-pick' + (on ? " selected" : "") + '" data-v="' + escapeHtml(value) + '"' + (fixed ? ' disabled title="' + fixed + '"' : "") + ' onclick="' + onclick + '(this.dataset.v)">' + label + '</button>';
}

function creatorPickBg(v) {
  var char = _crChar();
  if (!char || char.background === v) return;
  onBackgroundPick(v);
  creatorRender();
}

function creatorBgStatMode(m) { if (typeof setBgStatMode === "function") setBgStatMode(m); creatorRender(); }
function creatorBgStat(k) { if (typeof toggleBgStat === "function") toggleBgStat(k); creatorRender(); }
function creatorBgCustomStat(k) { if (typeof toggleBgCustom === "function") toggleBgCustom("abilities", k); creatorRender(); }
function creatorBgCustomFeat(id) { if (typeof toggleBgCustom === "function") toggleBgCustom("featId", id); creatorRender(); }

// ── Шаг 5: характеристики ───────────────────────
// Тот же генератор, что окно «Способ генерации» (app-asi.js), только в теле мастера.
// «Далее» записывает значения и фиксирует основу — как кнопка на листе.

var _crAgFor = null;

function _crRenderAbil(char) {
  if (char._wizEdit) return '<p class="cr-hint">Прибавки от&nbsp;расы, предыстории, черт и&nbsp;повышений уже в&nbsp;столбце «Бонус» и&nbsp;не&nbsp;теряются. Меняется только основа.</p><div id="cr-ag"></div>';
  return '<p class="cr-hint">После этого шага основа персонажа фиксируется: раса, класс, предыстория и&nbsp;характеристики больше не&nbsp;меняются.</p><div id="cr-ag"></div>';
}

function _crAfterAbil(char) {
  if (_crAgFor !== char.id || !_ag) { _agInit(char); _crAgFor = char.id; }
  _agHost = "cr-ag";
  _agRender();
}

function _crValidAbil() {
  return !!(_ag && _crAgFor === _crId && _agReady());
}

function _crLeaveAbil(char) {
  if (!_agCommit(char)) return false;
  _crAgFor = null;
  lockBasicInfo();
  if (!char.basicLocked) {
    var miss = basicMissing(char);
    showToast(miss.length ? "⚠ Не\u00a0заполнено: " + miss.join(", ") : "Основа не\u00a0заполнена", "warn");
    return false;
  }
  return true;
}

// ── Шаг 6: выборы ───────────────────────────────
// Панели выборов листа переезжают в тело мастера и возвращаются на лист при уходе
// с шага: их обработчики ищут узлы по id, поэтому работают где угодно.
// Что осталось — _creationTodo; снаряжение выдаёт шаг «Снаряжение» (МАСТ-6).

var _CR_HOSTED = [
  ["race-extras-panel", "Раса", "renderRaceExtras"],
  ["class-skills-panel", "Класс", "renderClassSkills"],
  ["bg-extras-panel", "Предыстория", "renderBackgroundExtras"],
  ["tools-container", "Инструменты", "renderTools"],
  ["languages-container", "Языки", "renderLanguages"],
  ["taken-feats-section", "Черты", "renderTakenFeats"],
  ["armor-prof-container", "Владение доспехами", "renderArmorProf", "tune"],
  ["weapon-prof-container", "Владение оружием", "renderWeaponProf", "tune"]
];
/** Панели листа для шага: четвёртое поле — id шага, без него «Выборы». */
function _crHostedOn(step) { return _CR_HOSTED.filter(function(h) { return (h[3] || "choices") === step; }); }
var _CR_LATER = /^(Стартовое снаряжение|Снаряжение предыстории)/;

function _crTodo(char) {
  return _creationTodo(char).filter(function(r) { return !_CR_LATER.test(r[2]); });
}

function _crValidChoices(char) { return !_crTodo(char).length; }

function _crRenderChoices(char) {
  var html = '<p class="cr-hint">Выборы расы, класса и&nbsp;предыстории. «Далее» откроется, когда список «Осталось выбрать» опустеет.</p><div id="cr-todo"></div>';
  return html + _crHostSlots("choices") + (char._wizEdit ? '<div class="cr-host"><button type="button" class="hp-act" onclick="openExtraFeatModal()">Добавить черту от&nbsp;мастера игры →</button></div>' : "") + '<div id="cr-wm"></div><div id="cr-cc"></div>';
}

function _crHostSlots(step) {
  return _crHostedOn(step).map(function(h) {
    return '<div class="cr-host" data-cr-host="' + h[0] + '"><div class="cr-group-title">' + h[1] + '</div></div>';
  }).join("");
}

function _crAfterChoices() {
  _crMountStep("choices");
  creatorChoicesSync();
}

function _crMountStep(step) {
  _crHostedOn(step).forEach(function(h) {
    var el = $(h[0]), host = document.querySelector('[data-cr-host="' + h[0] + '"]');
    if (!host) return;
    if (el) _crMount(el, host);
    else {
      el = document.createElement("div");
      el.id = h[0];
      el.className = /-container$/.test(h[0]) ? "prof-categorized-body" : "race-extras-panel";
      host.appendChild(el);
    }
    if (typeof window[h[2]] === "function") window[h[2]]();
  });
}

/** Перенести узел листа в мастер; его место на листе держит скрытый маркер. */
function _crMount(el, host) {
  if (!el._crSlot) {
    var slot = document.createElement("span");
    slot.hidden = true;
    el.parentNode.insertBefore(slot, el);
    el._crSlot = slot;
  }
  host.appendChild(el);
}

/** Вернуть панели на лист — перед перерисовкой мастера и при смене экрана. */
function _crUnmountPanels() {
  _CR_HOSTED.map(function(h) { return h[0]; }).concat(["lu-choices-body"]).forEach(function(id) {
    var el = $(id);
    if (!el || !el._crSlot) return;
    el._crSlot.parentNode.insertBefore(el, el._crSlot);
    el._crSlot.remove();
    el._crSlot = null;
    // экран выборов «Повышения» открыт только на время шага «Уровни»
    if (id === "lu-choices-body" && $("lu-screen-choices")) $("lu-screen-choices").style.display = "none";
  });
}

/** Список, мастерство и классовые выборы шага; зовётся из renderCreationTodo после любой правки. */
function creatorChoicesSync() {
  var char = _crChar(), box = $("cr-todo");
  if (!char || !box || char.id !== currentId) return;
  var rows = _crTodo(char);
  box.innerHTML = '<div class="pg-grp">' + (rows.length ? "Осталось выбрать" : "Всё выбрано") + '</div>' +
    (rows.length ? '<div class="hp-rows">' + rows.map(function(r) { return _pgAttn(r[0], "Выбрать →", _crTodoGo(r[1])); }).join("") + '</div>' : "");
  _CR_HOSTED.forEach(function(h) {
    var el = $(h[0]), host = el && el.parentNode;
    if (host && host.hasAttribute && host.hasAttribute("data-cr-host")) host.style.display = el.style.display === "none" ? "none" : "";
  });
  $("cr-wm").innerHTML = _crRenderMastery(char);
  $("cr-cc").innerHTML = _crRenderClassChoices(char);
  _crSyncNext();
}

function _crTodoGo(go) {
  return go.replace("switchTab('battle'); creationTodoGo('weapons-list')", "_crGoTo('cr-wm')").replace(/creationTodoGo\(/g, "_crGoTo(");
}

function _crGoTo(id) {
  var el = $(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  // PLAY6-1 (PT-788): фокус на первый элемент выбора, а не только прокрутка
  var f = el.matches("button, input, select, textarea, [tabindex]") ? el : el.querySelector("button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex='-1'])");
  if (f) f.focus({ preventScroll: true });
}

/** 2024: мастерство — виды оружия, которыми персонаж владеет; оружие в сумке не нужно. */
function _crRenderMastery(char) {
  var limit = typeof getWeaponMasteryLimit === "function" ? getWeaponMasteryLimit(char) : 0;
  if (!limit) return "";
  var cur = char.weaponMastery || [];
  var html = '<div class="cr-group-title">Мастерство оружия (' + cur.length + '/' + limit + ')</div><div class="race-extras-row cr-chips">';
  _weaponCatalog(char).forEach(function(p) {
    if (!p.mastery24 || !canMasterWeapon(char, p) || !checkWeaponProficiency(char, p.name)) return;
    html += _crChip(p.name, escapeHtml(p.name), cur.indexOf(p.name) !== -1, "creatorToggleMastery");
  });
  return html + '</div>';
}

function creatorToggleMastery(name) {
  var char = _crChar();
  if (!char) return;
  if (!Array.isArray(char.weaponMastery)) char.weaponMastery = [];
  var i = char.weaponMastery.indexOf(name);
  if (i !== -1) char.weaponMastery.splice(i, 1);
  else if (weaponMasteryPending(char) > 0) char.weaponMastery.push(name);
  else { showToast("Мастерство оружия: не больше " + getWeaponMasteryLimit(char), "warn"); return; }
  saveToLocal();
  if (typeof renderWeapons === "function") renderWeapons();
  creatorChoicesSync();
}

function _crRenderClassChoices(char) {
  if (typeof ccGetAllChoicesFor !== "function") return "";
  var items = ccGetAllChoicesFor(char).filter(function(it) { return it.choice; });
  if (!items.length) return "";
  return '<div class="cr-group-title">Классовые выборы</div><div class="hp-rows">' + items.map(function(it) {
    var go = "openClassChoiceModal('" + _pgArg(it.className) + "', '" + _pgArg(it.choice.id) + "')";
    return _pgAttn(escapeHtml(it.choice.name || it.choice.id) + (it.isComplete ? " <u>·\u00a0выбрано</u>" : ""), it.isComplete ? "Изменить →" : "Выбрать →", go);
  }).join("") + '</div>';
}

// ── Шаг 7: уровни ───────────────────────────────
// Повышения до стартового уровня — тот же confirmLevelUp, что у «Повысить» на листе,
// по одному уровню; выборы уровня — экран выборов повышения (luBuildChoicesScreen),
// он переезжает в мастер. Заклинания уровня — шаг «Заклинания» (МАСТ-6).

var _crHpMode = "avg";
var _crLuResult = null; // { id, level, lines } — итог последнего повышения

function _crTargetLevel(char) { return Math.max(1, Math.min(20, char._wizLevel || 1)); }

function _crLevelPending() {
  return document.querySelectorAll("#cr-lu .lu-choice-block:not(.done):not(.lu-choice-spells)").length;
}

function _crValidLevels(char) {
  return (char.level || 1) >= _crTargetLevel(char) && !_crLevelPending();
}

function _crRenderLevels(char) {
  if (_crTargetLevel(char) <= 1) return '<p class="cr-hint">Стартовый уровень — 1-й: повышений нет.</p>';
  return '<p class="cr-hint">Герой собран на&nbsp;1-м уровне. Дальше — повышения по&nbsp;одному, как кнопкой «Повысить» на&nbsp;листе, с&nbsp;выборами каждого уровня. Заклинания — на&nbsp;следующем шаге.</p>' +
    _crSeg("Хиты за уровень", [["avg", "Среднее"], ["roll", "Бросок"]], _crHpMode, "creatorHpMode") +
    '<div class="cr-group-title" id="cr-lu-title"></div><div id="cr-lu-result"></div><div id="cr-lu"></div>' +
    '<div class="list-row cr-row"><button type="button" class="hp-act" id="cr-lu-up" onclick="creatorLevelUp()"></button></div>';
}

function _crAfterLevels(char) {
  var lvl = char.level || 1;
  if (_crTargetLevel(char) <= 1) return;
  if (lvl > 1) {
    // после перезагрузки контекста повышения нет — собираем по текущему уровню
    if (!_luChoicesCtx || _luChoicesCtx.newTotalLevel !== lvl || _luChoicesCtx.className !== char.class) {
      _luChoicesCtx = { newTotalLevel: lvl, className: char.class, classLevel: lvl, subclassName: char.subclass || "", resultLines: [] };
    }
    $("lu-screen-choices").style.display = "";
    _crMount($("lu-choices-body"), $("cr-lu"));
    luBuildChoicesScreen();
  }
  creatorLevelsSync();
}

/** Заголовок, итог повышения и кнопка шага; зовётся и из luBuildChoicesScreen после выборов. */
function creatorLevelsSync() {
  var char = _crChar(), btn = $("cr-lu-up");
  if (!char || !btn || char.id !== currentId) return;
  var target = _crTargetLevel(char), lvl = char.level || 1, left = _crLevelPending();
  $("cr-lu-title").textContent = lvl >= target ? "Уровень " + lvl + " — стартовый уровень достигнут" : "Уровень " + lvl + " из " + target;
  var res = _crLuResult && _crLuResult.id === char.id && _crLuResult.level === lvl ? _crLuResult.lines.slice() : [];
  // PLAY6-1 (PT-791): подкласс выбран на этом уровне уже после повышения — его умения в итог (как _luShowResult)
  var sf = char.subclass && edData(char).SUBCLASS_FEATURES[char.subclass];
  if (res.length && _luChoicesCtx && !_luChoicesCtx.subclassName && sf && sf[lvl]) {
    res.push(dndIcoHtml("focus", 13) + " " + escapeHtml(char.subclass) + ": " + escapeHtml(sf[lvl].map(function(f) { return f.name; }).join(", ")));
  }
  $("cr-lu-result").innerHTML = res.map(function(l) { return '<div class="lu-result-line">' + l + '</div>'; }).join("");
  btn.style.display = lvl < target ? "" : "none";
  btn.disabled = left > 0;
  btn.textContent = left ? "Сначала выборы этого уровня" : "Повысить до " + (lvl + 1) + " уровня →";
  _crSyncNext();
}

function creatorHpMode(m) { _crHpMode = m === "roll" ? "roll" : "avg"; creatorRender(); }

function creatorLevelUp() {
  var char = _crChar();
  if (!char || char.id !== currentId || (char.level || 1) >= _crTargetLevel(char) || _crLevelPending()) return;
  _luMulticlassChoice = null;
  confirmLevelUp();
  char = _crChar();
  var lines = (_luChoicesCtx && _luChoicesCtx.resultLines || []).slice();
  if (_crHpMode === "roll") lines[0] = _crRollLevelHp(char, _luChoicesCtx ? _luChoicesCtx.hpFrom : null);
  _crLuResult = { id: char.id, level: char.level, lines: lines };
  creatorRender();
}

/** Бросок кости хитов вместо среднего: разница уходит в ручной максимум (как правка ХП на листе). */
function _crRollLevelHp(char, hpFrom) {
  var die = edData(char).CLASS_HIT_DICE[char.class] || 8;
  var roll = Math.floor(Math.random() * die) + 1;
  var avg = Math.floor(die / 2) + 1;
  var manual = parseInt(char.combat.hpMaxManual, 10);
  char.combat.hpMaxManual = (manual > 0 ? manual : rulesMaxHPBase(char, getMod(char.stats.con))) + roll - avg;
  recalculateHP();
  return dndIcoHtml("heart", 13) + " ХП: " + (hpFrom != null ? hpFrom + " → " : "") + char.combat.hpMax + " (бросок к" + die + ": " + roll + ", среднее было бы " + avg + ")";
}

// ── Шаг 8: заклинания ───────────────────────────
// Лимиты — те же функции, что у счётчика вкладки «Заклинания», на уровне после шага «Уровни».
// Добавление — экран поиска заклинаний (openSpellSearch), подготовка — toggleSpellPrepared.
// Заклинания от вида, черт и подкласса (grantedBy, заклинания подкласса) в лимиты не входят.

/** Строки лимитов: [{ id, label, have, need }]; пусто — классу на этом уровне выбирать нечего. */
function _crSpellRows(char) {
  if (typeof syncSubclassSpells === "function") syncSubclassSpells(char);
  var own = ((char.spells && char.spells.mySpells) || []).filter(function(s) { return s && !s.grantedBy; });
  var rows = [];
  var cMax = calcMaxCantrips(char);
  if (cMax) rows.push({ id: "cantrips", label: "Заговоры", have: own.filter(function(s) { return !(s.level > 0); }).length, need: cMax });
  var kMax = calcMaxKnownSpells(char);
  if (kMax) rows.push({ id: "known", label: "Известные заклинания", have: _knownSpellCount(char), need: kMax });
  if (char.class === "Волшебник") {
    var sub = _subclassSpellNames(char);
    var size = rulesSpellbookSize(char);
    // Мастерство заклинателя и Фирменные заклинания выбирают из самой книги (PHB 2024 стр. 79; 2014 стр. 115)
    var wp = (char.classChoices && char.classChoices["Волшебник"]) || {};
    var fromBook = ["spell-mastery-1", "spell-mastery-2", "signature-1", "signature-2"].map(function(k) { return wp[k]; });
    var book = ((char.spells && char.spells.mySpells) || []).filter(function(s) {
      if (!s || !(s.level > 0)) return false;
      return sub[s.name] ? fromBook.indexOf(s.name) !== -1 : !s.grantedBy;
    });
    var inSchool = book.filter(function(s) { return size.school && s.school === size.school; }).length;
    rows.push({ id: "book", label: "Книга заклинаний", need: size.base + size.bonus, have: book.length,
      otherLeft: size.base - (book.length - inSchool) });
    if (size.bonus) rows.push({ id: "school", label: "Из них школы «" + size.school + "»", need: size.bonus, have: Math.min(inSchool, size.bonus) });
  }
  var pMax = calcMaxPrepared(char);
  if (pMax) rows.push({ id: "prepared", label: "Подготовленные", have: _preparedCount(char), need: pMax });
  return rows;
}

function _crSpellRow(char, id) {
  return _crSpellRows(char).filter(function(r) { return r.id === id; })[0] || null;
}

function _crValidSpells(char) {
  return _crSpellRows(char).every(function(r) { return char._wizEdit ? r.have >= r.need : r.have === r.need; });
}

/** Есть ли место ещё для одного заклинания 1+ круга в списке (известные, книга или список подготовки).
 *  sp — какое именно: у школ 2024 часть книги отведена под свою школу. */
function _crListRoom(char, sp) {
  var r = _crSpellRow(char, "known") || _crSpellRow(char, "book");
  if (r && sp && r.id === "book" && r.otherLeft <= 0 && sp.school !== rulesSpellbookSize(char).school) return false;
  if (r) return r.have < r.need;
  var p = _crSpellRow(char, "prepared");
  if (!p) return true;
  var n = (char.spells.mySpells || []).filter(function(s) { return spellNeedsPrep(char, s); }).length;
  return n < p.need;
}

/** Заклинания билда до текущего уровня: стартовые + советы повышений 2…N. */
function _crBuildSpells(char) {
  var b = char.buildId && window.getBuildById ? window.getBuildById(char.buildId) : null;
  if (!b) return [];
  var out = [], seen = {};
  function push(sp) { if (sp && sp.id != null && !seen[sp.id]) { seen[sp.id] = 1; out.push(sp); } }
  var ss = b.startingSpells || {};
  ["cantrips", "known", "prepared"].forEach(function(k) {
    (ss[k] || []).forEach(function(n) { push(typeof n === "object" ? n : window.resolveSpellByName && window.resolveSpellByName(n, b.edition)); });
  });
  for (var lv = 2; lv <= (char.level || 1); lv++) getBuildRecSpellObjs(b, lv).forEach(push);
  var cap = _charMaxCastableLevel(char);
  return out.filter(function(sp) { return !(sp.level > cap); });
}

function _crHasSpell(char, sp) {
  return (char.spells.mySpells || []).some(function(x) { return x.id === sp.id || x.name === sp.name; });
}

function _crRenderSpells(char) {
  var rows = _crSpellRows(char), cap = _charMaxCastableLevel(char), lvl = char.level || 1;
  if (!rows.length && !cap && !char._wizEdit) {
    return '<p class="cr-hint">На&nbsp;' + lvl + '-м уровне у&nbsp;класса «' + escapeHtml(char.class || "") + '» своих заклинаний нет — шаг можно пропустить. Заклинания от&nbsp;вида и&nbsp;черт уже на&nbsp;листе.</p>';
  }
  var html = rows.length || cap ? '<p class="cr-hint">Заклинания по&nbsp;таблице класса на&nbsp;' + lvl + '-м уровне' + (cap ? ', доступны круги до&nbsp;' + cap + '-го' : '') +
    '. Заклинания от&nbsp;вида, черт и&nbsp;подкласса в&nbsp;счёт не&nbsp;идут.</p>' : "";
  if (char._wizEdit) html += '<p class="cr-hint">Заклинание от&nbsp;мастера игры можно добавить сверх лимита, из&nbsp;любого класса и&nbsp;круга.</p>';
  if (rows.length) {
    // PLAY7-1 (PT-797): готовить нечего — «Отметить ↓» открывает поиск, а не прокручивает к пустому месту
    var canPrep = (char.spells.mySpells || []).some(function(s) { return s && !s.grantedBy && spellNeedsPrep(char, s); });
    html += '<div class="pg-grp">' + (_crValidSpells(char) ? "Всё выбрано" : "Осталось выбрать") + '</div><div class="hp-rows">' + rows.map(function(r) {
      var full = r.have >= r.need, over = r.have > r.need;
      var go = over || (r.id === "prepared" && canPrep) ? "_crGoTo('cr-sp-list')" : "creatorOpenSpells('" + (r.id === "cantrips" ? "0" : "1") + "')";
      return _pgAttn(escapeHtml(r.label) + ' <u>·\u00a0' + r.have + '/' + r.need + (over ? (char._wizEdit ? " · сверх лимита " : " · лишних ") + (r.have - r.need) : full ? " ✓" : "") + '</u>', over ? "Убрать ↓" : full ? "Изменить →" : r.id === "prepared" && canPrep ? "Отметить ↓" : "Выбрать →", go);
    }).join("") + '</div>';
  }
  var rec = _crBuildSpells(char), recLeft = rec.filter(function(sp) { return !_crHasSpell(char, sp); });
  if (rec.length) {
    html += '<div class="cr-group-title">Советы билда</div><p class="cr-hint">' + escapeHtml(rec.map(function(s) { return s.name; }).join(", ")) + '</p>' +
      '<div class="list-row cr-row"><button type="button" class="btn btn-primary cr-rec-btn" onclick="creatorAddBuildSpells()"' + (recLeft.length ? "" : " disabled") + '>' +
      (recLeft.length ? "Взять советы билда (" + recLeft.length + ")" : "Советы билда добавлены") + '</button></div>';
  }
  html += '<div class="list-row cr-row"><button type="button" class="btn btn-secondary cr-rec-btn" onclick="creatorOpenSpells()">' + (char._wizEdit ? 'Добавить заклинание →' : 'Выбрать из&nbsp;списка класса →') + '</button></div>';
  return html + _crRenderMySpells(char);
}

/** Выбранные заклинания по кругам; у готовящих классов чип — переключатель подготовки. */
function _crRenderMySpells(char) {
  var my = (char.spells.mySpells || []).filter(function(s) { return s && !s.grantedBy; });
  if (!my.length) return "";
  var byLvl = {};
  my.forEach(function(s) { var l = s.level || 0; (byLvl[l] = byLvl[l] || []).push(s); });
  var html = '<div id="cr-sp-list"><div class="pg-grp">Вы выбрали</div>', over = _crSpellRows(char).some(function(r) { return r.have > r.need; });
  if (over && !char._wizEdit) html += '<p class="cr-hint">Выбрано больше, чем позволяет класс: уберите лишние.</p>';
  // PLAY8-4 (PT-898): чужих школ больше, чем даёт подкласс, — пометка, не запрет
  var sch = _thirdCasterSchools(char), alien = sch && sch.off.length > sch.free ? sch.off : [];
  if (alien.length) html += '<p class="cr-hint cr-hint--warn">' + escapeHtml(sch.sub) + ' изучает заклинания школ «' + sch.ok[0] + '» и&nbsp;«' + sch.ok[1] + '». Любой другой школы на&nbsp;этом уровне&nbsp;— ' + sch.free + ', выбрано&nbsp;' + alien.length + '. Оставить можно с&nbsp;разрешения мастера игры.</p>';
  Object.keys(byLvl).sort(function(a, b) { return a - b; }).forEach(function(l) {
    html += '<div class="cr-group-title">' + (l === "0" ? "Заговоры" : l + "-й круг") + '</div><div class="hp-rows">';
    byLvl[l].forEach(function(s) {
      var id = escapeHtml(String(s.id)), prep = spellNeedsPrep(char, s), on = prep && isSpellPrepared(char, s.id);
      var meta = [s.school, s.time, s.range].filter(Boolean).map(escapeHtml).join(" · ");
      html += '<div class="list-row cr-sp-row"><div class="cr-sp-main"><span class="cr-sp-name">' + escapeHtml(s.name) + '</span>' +
        (meta ? '<span class="cr-sp-meta">' + meta + '</span>' : "") + (alien.indexOf(s) !== -1 ? '<span class="cr-sp-alien">чужая школа</span>' : "") + '</div>' +
        (prep ? '<button type="button" class="hp-act' + (on ? " cr-sp-on" : "") + '" data-v="' + id + '" onclick="creatorToggleSpellPrep(this.dataset.v)">' + (on ? "◆ Подготовлено" : "◇ Подготовить") + '</button>' : "") +
        '<button type="button" class="hp-act cr-sp-del" aria-label="Убрать ' + escapeHtml(s.name) + '" data-v="' + id + '" onclick="creatorRemoveSpell(this.dataset.v)">Убрать</button></div>';
    });
    html += '</div>';
  });
  return html + '</div>';
}

function creatorRemoveSpell(id) {
  var char = _crChar();
  if (!char || char.id !== currentId) return;
  var sp = (char.spells.mySpells || []).filter(function(s) { return String(s.id) === id; })[0];
  if (!sp) return;
  removeSpell(sp.id);
  creatorRender();
}

function creatorOpenSpells(lvl) {
  if (typeof openSpellSearch === "function") openSpellSearch(lvl);
}

function creatorToggleSpellPrep(id) {
  var char = _crChar();
  if (!char || char.id !== currentId) return;
  var sp = (char.spells.mySpells || []).filter(function(s) { return String(s.id) === id; })[0];
  if (!sp) return;
  toggleSpellPrepared(sp.id);
  creatorRender();
}

/** Добавить советы билда в пределах лимитов; заклинания с подготовкой — сразу подготовленными, пока есть место. */
function creatorAddBuildSpells() {
  var char = _crChar();
  if (!char || char.id !== currentId) return;
  if (!Array.isArray(char.spells.mySpells)) char.spells.mySpells = [];
  if (!Array.isArray(char.spells.prepared)) char.spells.prepared = [];
  var added = [];
  _crBuildSpells(char).forEach(function(sp) {
    if (_crHasSpell(char, sp)) return;
    var c = _crSpellRow(char, "cantrips");
    if (sp.level > 0 ? !_crListRoom(char, sp) : !c || c.have >= c.need) return;
    char.spells.mySpells.push(sp);
    added.push(sp.name);
    var p = _crSpellRow(char, "prepared");
    if (spellNeedsPrep(char, sp) && p && p.have < p.need && char.spells.prepared.indexOf(sp.id) === -1) char.spells.prepared.push(sp.id);
  });
  saveToLocal();
  if (typeof renderMySpells === "function") renderMySpells();
  if (typeof renderPrepCounter === "function") renderPrepCounter();
  showToast(added.length ? "Добавлены заклинания: " + added.join(", ") : "Места под советы билда нет — лимиты заполнены", added.length ? "success" : "info");
  creatorRender();
}

// ── Шаг 9: снаряжение ───────────────────────────
// Блоки выдачи — те же, что на листе (start-equip-2014.js, предыстория 2024 — giveBackgroundEquipment);
// после выдачи лист перерисовывает панели, а renderCreationTodo зовёт creatorGearSync.

function _crGearTodo(char) {
  return _creationTodo(char).filter(function(r) { return _CR_LATER.test(r[2]); });
}

function _crValidGear(char) { return !_crGearTodo(char).length; }

function _crRenderGear() {
  return '<p class="cr-hint">Набор класса и&nbsp;предыстории или&nbsp;золото вместо них. Выданное сразу попадает в&nbsp;«Сумку» и&nbsp;оружие на&nbsp;«Бою», доспех — в&nbsp;КД.</p>' +
    '<div id="cr-gear-todo"></div><div id="cr-gear" class="race-extras-panel" style="display:flex"></div>';
}

/** Блоки выдачи и «Осталось выдать»; зовётся из renderCreationTodo после любой выдачи. */
function creatorGearSync() {
  var char = _crChar(), box = $("cr-gear");
  if (!char || !box || char.id !== currentId) return;
  var html = char.edition === "2024"
    ? (typeof renderClassEquip24 === "function" ? renderClassEquip24(char) : "") + _crBgEquip24(char)
    : (typeof renderClassEquip14 === "function" ? renderClassEquip14(char) : "") + (typeof renderBgEquip14 === "function" ? renderBgEquip14(char) : "");
  box.innerHTML = html || '<span class="race-extras-hint">Стартового снаряжения для&nbsp;этого класса и&nbsp;предыстории нет — вещи добавляются в&nbsp;«Сумке».</span>';
  var left = _crGearTodo(char);
  $("cr-gear-todo").innerHTML = '<div class="pg-grp">' + (left.length ? "Осталось выдать" : "Всё выдано") + '</div>' +
    (left.length ? '<div class="hp-rows">' + left.map(function(r) { return _pgAttn(r[0], "Ниже ↓", "_crGoTo('cr-gear')"); }).join("") + '</div>' : "");
  _crSyncNext();
}

/** 2024: снаряжение предыстории — вариант А (набор + зм) или Б (только зм), как в панели предыстории. */
function _crBgEquip24(char) {
  var def = typeof getBackgroundDef === "function" ? getBackgroundDef(char) : null;
  if (!def || !def.equipment || def.custom) return "";
  var eq = def.equipment;
  var html = '<div class="race-extras-title">' + dndIcoHtml("box", 14) + ' Снаряжение предыстории: ' + escapeHtml(char.background) + '</div><div class="race-extras-row">';
  if (char.bgEquipGiven) return html + '<span class="btn btn-text btn-sm race-extras-btn done">' + dndIcoHtml("check", 13) + ' Снаряжение выдано</span></div>';
  var listA = (eq.a || []).map(function(it) { return it.name + ((it.qty || 1) > 1 ? " ×" + it.qty : ""); }).concat(eq.aGold ? [eq.aGold + " зм"] : []).join(", ");
  return html + '<button class="btn btn-text btn-sm race-extras-btn" onclick="giveBackgroundEquipment(\'a\')">Вариант А: ' + escapeHtml(listA) + '</button>' +
    '<button class="btn btn-text btn-sm race-extras-btn" onclick="giveBackgroundEquipment(\'b\')">Вариант Б: ' + (eq.bGold || 50) + ' зм</button></div>';
}

// ── Шаг «Числа и владения» (только правка) ──────
// Что раньше правилось лишь на незапертом листе. Значения уходят в поля листа и их обработчики.

function _crNumField(id, label, value, onchange, note) {
  return '<div class="cr-field"><label for="' + id + '">' + label + '</label>' +
    '<input type="number" id="' + id + '" class="field cr-level" min="0" inputmode="numeric" value="' + value + '" onchange="' + onchange + '(this.value)">' +
    '<div class="cr-note">' + (note || "") + '</div></div>';
}

// Подписи одной высоты в любом состоянии: сдвиг вёрстки по уходу из поля уводит кнопку из-под пальца.
function _crHpNote(char) {
  return '<div class="cr-hint">Впишите своё число, если кости бросали сами: бонусы черт прибавятся.</div>' +
    '<button type="button" class="hp-act" id="cr-hpmax-reset" onclick="creatorResetHpMax()"' + (parseInt(char.combat.hpMaxManual, 10) > 0 ? "" : " disabled") + '>Пересчитать по&nbsp;классу</button>';
}

/** После числового поля — без перерисовки шага: иначе она съедает нажатие и фокус, которые это поле и закончили. */
function _crTuneSync() {
  var char = _crChar();
  if (!char || !$("cr-hpmax")) return;
  $("cr-hpmax").value = char.combat.hpMax;
  $("cr-speed").value = parseInt(char.combat.speed, 10) || 30;
  $("cr-ac").value = char.combat.ac;
  $("cr-armor").value = _armorValue(char);
  $("cr-hpmax-reset").disabled = !(parseInt(char.combat.hpMaxManual, 10) > 0);
}

function _crRenderTune(char) {
  var cm = char.combat || {};
  var race = _crRaceData(char, char.race);
  var raceSpeed = race ? _speciesEffective(char, race).speed : 0;
  var sizes = _CR_SIZES.map(function(s) { return [s, s]; });
  var fixedSize = char.edition === "2024" && race && typeof race.size === "string" ? race.size : "";
  var html = '<div class="cr-group-title">Хиты и&nbsp;движение</div>' +
    _crNumField("cr-hpmax", "Максимум хитов", cm.hpMax || 1, "creatorSetHpMax", _crHpNote(char)) +
    _crNumField("cr-speed", "Скорость, футы", parseInt(cm.speed, 10) || 30, "creatorSetSpeed", raceSpeed ? '<div class="cr-hint">' + (char.edition === "2024" ? "У&nbsp;вида" : "У&nbsp;расы") + " — " + raceSpeed + '&nbsp;фт.</div>' : "") +
    _crSeg("Размер", sizes, char.size || "Средний", "creatorSetSize") +
    (fixedSize && fixedSize !== char.size ? '<p class="cr-hint">У&nbsp;вида — ' + escapeHtml(fixedSize.toLowerCase()) + '.</p>' : "") +
    '<div class="cr-group-title">Доспех</div><div class="cr-field"><select id="cr-armor" class="field" aria-label="Надетый доспех" onchange="creatorSetArmor(this.value)">' +
      _crArmorOptions(char) + '</select></div>' +
    _crSeg("Щит", [["", "Нет"], ["1", "Есть"]], cm.hasShield ? "1" : "", "creatorSetShield") +
    _crNumField("cr-ac", "Класс доспеха", cm.ac || 10, "creatorSetAc", '<div class="cr-hint">Своё число отключит расчёт по&nbsp;доспеху. Чтобы вернуть его, выберите доспех или&nbsp;«Без&nbsp;доспехов».</div>');

  html += '<div class="cr-group-title">Владение спасбросками</div><div class="race-extras-row cr-chips">';
  AG_KEYS.forEach(function(k) {
    var cls = rulesClassSaveProf(char, k);
    html += _crChip(k, AG_NAMES[k], cls || !!(char.saves && char.saves[k]), "creatorToggleSave", cls ? "Даёт умение класса" : "");
  });
  html += '</div><div class="cr-group-title">Владение навыками</div><div class="race-extras-row cr-chips">';
  var expert = "";
  _crSkillRows(char).forEach(function(s) {
    html += _crChip(s.id, escapeHtml(s.name), s.prof, "creatorToggleSkill");
    if (s.prof) expert += _crChip(s.id, escapeHtml(s.name), s.expert, "creatorToggleExpert");
  });
  html += '</div><div class="cr-group-title">Компетентность — двойной бонус мастерства</div>' +
    (expert ? '<div class="race-extras-row cr-chips">' + expert + '</div>' : '<p class="cr-hint">Сначала отметьте владение навыком.</p>');
  return html + _crSpellTune(char) + _crHostSlots("tune") + '<p class="cr-hint">Инструменты и&nbsp;языки — на&nbsp;шаге «Выборы».</p>';
}

/** Характеристика заклинаний и ячейки: на запертом листе их не изменить, поэтому правятся здесь. */
function _crSpellTune(char) {
  if (!char.spells || !charCasterLevel(char).casters.length) return "";
  var caps = _crSlotCaps(char), sp = char.spells;
  var html = '<div class="cr-group-title">Заклинания</div>' +
    _crSeg("Характеристика", [["ИНТ", "ИНТ"], ["МУД", "МУД"], ["ХАР", "ХАР"]], rulesSpellStats(char, char.level || 1).stat, "creatorSetSpellStat");
  var rows = "";
  for (var i = 1; i <= 9; i++) if ((caps.slots[i] || 0) || (sp.slots[i] || 0)) rows += _crSlotField(i, i + " уровень", sp.slots[i] || 0, caps.slots[i] || 0);
  if ((caps.pactSlots || 0) || (sp.pactSlots || 0)) rows += _crSlotField("pact", "Пакт" + (caps.pactLevel ? " " + caps.pactLevel + " ур." : ""), sp.pactSlots || 0, caps.pactSlots || 0);
  if (!rows) return html;
  return html + '<div class="cr-group-title">Ячейки заклинаний</div>' + rows +
    '<div class="cr-field"><div class="cr-note"><button type="button" class="hp-act" id="cr-slots-reset" onclick="creatorResetSlots()"' + (_crSlotsAuto(char) ? " disabled" : "") + '>Вернуть по&nbsp;таблице класса</button></div></div>';
}
function _crSlotField(key, label, value, cap) {
  return '<div class="cr-field"><label for="cr-slot-' + key + '">' + label + '</label>' +
    '<input type="number" id="cr-slot-' + key + '" class="field cr-level" min="0" max="' + cap + '" inputmode="numeric" value="' + value + '" onchange="creatorSetSlots(\x27' + key + '\x27,this.value)">' +
    '<div class="cr-note"><div class="cr-hint">По&nbsp;таблице класса — ' + cap + '</div></div></div>';
}
/** Ячейки по таблице класса — считаются на копии, как при смене уровня. */
function _crSlotCaps(char) {
  var ref = Object.assign({}, char, { spells: {} });
  rulesApplySpellSlots(ref);
  return ref.spells;
}
function _crSlotsAuto(char) {
  var caps = _crSlotCaps(char), sp = char.spells;
  for (var i = 1; i <= 9; i++) if ((sp.slots[i] || 0) !== (caps.slots[i] || 0)) return false;
  return (sp.pactSlots || 0) === (caps.pactSlots || 0);
}

function _crAfterTune() {
  _crMountStep("tune");
  var char = _crChar(), sel = $("cr-armor");
  if (char && sel) sel.value = _armorValue(char);
}

function _crArmorOptions(char) {
  var html = "", group = "";
  _crArmorList(char).forEach(function(o) {
    if (o.group !== group) { html += (group ? "</optgroup>" : "") + (o.group ? '<optgroup label="' + escapeHtml(o.group) + '">' : ""); group = o.group; }
    html += '<option value="' + escapeHtml(o.value) + '">' + escapeHtml(o.text) + '</option>';
  });
  return html + (group ? "</optgroup>" : "");
}

/** Навыки по алфавиту: стандартные (id — номер) и свои из пакетов (id — «c» + номер строки). */
function _crSkillRows(char) {
  return skills.map(function(s, i) {
    return { id: String(i), name: s.name, prof: !!(char.skills && char.skills[i]), expert: rulesHasExpertise(char, i) };
  }).concat(_customSkillRows.map(function(r, i) {
    var e = rulesCustomSkill(char, r.key);
    return { id: "c" + i, name: r.title, prof: !!(e && e.prof), expert: !!(e && e.expert) };
  })).sort(function(a, b) { return a.name.localeCompare(b.name, "ru"); });
}

function creatorSetHpMax(v) {
  if (parseInt(v, 10) >= 1) onManualMaxHP(v);
  _crTuneSync();
}
function creatorResetHpMax() { recalculateHP(true); creatorRender(); }

function creatorSetSpeed(v) {
  var n = parseInt(v, 10);
  if (n >= 0) { setCharField("char-speed", n + " фт"); setCharField("combat-speed", n + " фт"); updateChar(); }
  _crTuneSync();
}
function creatorSetSize(v) { _crSetField("char-size", v); creatorRender(); }

function creatorSetArmor(v) { onArmorPick(v); updateChar(); onArmorChange(); creatorRender(); }
function creatorSetShield(v) { onShieldPick(!!v); updateChar(); onArmorChange("shield"); creatorRender(); }
function creatorSetAc(v) {
  setManualAC(v);
  _crTuneSync();
}

function creatorSetSpellStat(v) {
  var char = _crChar();
  if (!char || !char.spells) return;
  setSpellStat(v);
  creatorRender();
}
function creatorSetSlots(key, v) {
  var char = _crChar();
  if (!char || !char.spells) return;
  var caps = _crSlotCaps(char), n = Math.max(0, parseInt(v, 10) || 0), sp = char.spells;
  if (key === "pact") {
    sp.pactSlots = Math.min(n, caps.pactSlots || 0);
    if ((sp.pactUsed || 0) > sp.pactSlots) sp.pactUsed = sp.pactSlots;
    saveToLocal();
  } else {
    updateSpellSlots(key, Math.min(n, caps.slots[key] || 0));
  }
  var inp = $("cr-slot-" + key);
  if (inp) inp.value = key === "pact" ? sp.pactSlots : sp.slots[key];
  var rb = $("cr-slots-reset");
  if (rb) rb.disabled = _crSlotsAuto(char);
}
function creatorResetSlots() {
  var char = _crChar();
  if (!char || !char.spells) return;
  rulesApplySpellSlots(char);
  saveToLocal();
  renderSpellSlots();
  creatorRender();
}

function creatorToggleSave(k) {
  var char = getCurrentChar();
  if (char) { setCharField("save-prof-" + k, !_saveProf(char, k)); calcStats(); }
  creatorRender();
}
function creatorToggleSkill(id) {
  var char = getCurrentChar();
  if (id.charAt(0) === "c") toggleCustomSkill(+id.slice(1), "prof");
  else if (char) { setCharField("skill-prof-" + id, !(char.skills && char.skills[id])); calcStats();  }
  creatorRender();
}
function creatorToggleExpert(id) {
  if (id.charAt(0) === "c") toggleCustomSkill(+id.slice(1), "expert"); else toggleExpertise(+id);
  creatorRender();
}

// ── Шаг 10: личность ────────────────────────────
// Мировоззрение и божество — поля листа; тексты — notesV2.sections, как во вкладке «История».
// Генератор — notesGenerate (без билда) или варианты билда (notesRegenerateAll).

var _CR_PERSONA = [
  ["personality", "Черты характера", 3], ["ideals", "Идеалы", 2], ["bonds", "Привязанности", 2],
  ["flaws", "Слабости", 2], ["appearance", "Внешность", 3], ["backstory", "Предыстория", 6]
];

function _crRenderPersona(char) {
  var secs = (char.notesV2 && char.notesV2.sections) || {};
  var html = '<p class="cr-hint">Шаг необязательный: всё правится позже на&nbsp;листе и&nbsp;во&nbsp;вкладке «История». Генератор подберёт тексты по&nbsp;расе, классу и&nbsp;предыстории.</p>' +
    '<div class="cr-group-title">Мировоззрение</div><div class="race-extras-row cr-chips">' +
    _CR_ALIGNMENTS.map(function(a) { return _crChip(a, a, char.alignment === a, "creatorSetAlign"); }).join("") + '</div>' +
    '<div class="cr-field"><label for="cr-deity">Божество</label>' +
      '<input type="text" id="cr-deity" class="field" list="deity-datalist" autocomplete="off" placeholder="Необязательно — например, Мистра" value="' + escapeHtml(char.deity || "") + '" oninput="creatorSetDeity(this.value)"></div>' +
    '<div class="list-row cr-row"><button type="button" class="hp-act" onclick="creatorPersonaGen()">' + dndIcoHtml("dice", 14) + ' Сгенерировать тексты →</button></div>';
  _CR_PERSONA.forEach(function(p) {
    var more = _getSectionVariants(char, p[0]).length > 1;
    html += '<div class="cr-field"><div class="cr-field-head"><label for="cr-ps-' + p[0] + '">' + p[1] + '</label>' +
      (more ? '<button type="button" class="hp-act" onclick="creatorPersonaVariant(\'' + p[0] + '\')">Другой вариант</button>' : "") + '</div>' +
      '<textarea id="cr-ps-' + p[0] + '" class="field" rows="' + p[2] + '" data-section="' + p[0] + '" oninput="notesUpdateSection(this)">' + escapeHtml(secs[p[0]] || "") + '</textarea></div>';
  });
  return html;
}

function creatorSetAlign(v) {
  var char = _crChar();
  if (!char) return;
  _crSetField("char-alignment", char.alignment === v ? "" : v);
  creatorRender();
}

function creatorSetDeity(v) { _crSetField("char-deity", v); }

function creatorPersonaGen() {
  var char = _crChar();
  if (!char || char.id !== currentId) return;
  // без билда генератор асинхронный — мастер перерисует хук creatorRefresh в notesGenerate
  if (_notesHasBuildVariants(char)) { notesRegenerateAll(); creatorRender(); } else notesGenerate();
}

function creatorPersonaVariant(key) {
  var char = _crChar();
  if (!char || char.id !== currentId) return;
  var arr = _getSectionVariants(char, key);
  if (!arr.length) return;
  var secs = char.notesV2.sections = char.notesV2.sections || {};
  var cur = secs[key] || "";
  var pool = arr.filter(function(v) { return v !== cur; });
  if (!pool.length) pool = arr;
  function put(text) {
    secs[key] = text;
    saveToLocal();
    var ta = $("cr-ps-" + key);
    if (ta) ta.value = text;
  }
  put(pool[Math.floor(Math.random() * pool.length)]);
  if (cur.trim() && arr.indexOf(cur) === -1) showToast("Текст заменён вариантом", "info", { label: "Вернуть", onClick: function() { if (_crChar() === char) put(cur); } });
}

// ── Шаг 11: итог ────────────────────────────────
// Сводка и что осталось; «Персонаж готов» открывает запертый лист.

function _crRenderSummary(char) {
  var row = function(k, v) { return '<div class="hp-row list-row hp-row--static cr-sum-row"><span class="cr-sum-k">' + k + '</span><span class="cr-sum-v">' + (v || "—") + '</span></div>'; };
  var stats = ["str", "dex", "con", "int", "wis", "cha"].map(function(k) {
    var v = char.stats[k], m = getMod(v);
    return _CR_STAT_SHORT[k] + "&nbsp;" + v + "&nbsp;(" + (m >= 0 ? "+" : "−") + Math.abs(m) + ")";
  }).join(" · ");
  var spells = ((char.spells && char.spells.mySpells) || []).length;
  var inv = char.inventory || {}, items = 0;
  Object.keys(inv).forEach(function(k) { if (Array.isArray(inv[k])) items += inv[k].length; });
  var html = '<div class="cr-picked"><div class="cr-picked-title">' + escapeHtml(char.name || "") + '</div>' +
    '<p class="cr-picked-text">' + escapeHtml([char.race, char.class + (char.subclass ? " (" + char.subclass + ")" : ""), (char.level || 1) + "-й уровень"].filter(Boolean).join(" · ")) + '</p></div>' +
    '<div class="hp-rows">' +
      row("Редакция", char.edition === "2024" ? "2024" : "2014") +
      row("Предыстория", escapeHtml(char.background || "")) +
      row("Мировоззрение", escapeHtml(char.alignment || "")) +
      row("Хиты · КД", (char.combat.hpMax || 0) + " · " + (char.combat.ac || 10)) +
      row("Характеристики", stats) +
      row("Заклинания · вещи", spells + " · " + items) +
    '</div>';
  var left = _crSummaryTodo(char);
  html += '<div class="pg-grp">' + (left.length ? "Осталось" : "Всё заполнено") + '</div>';
  if (left.length) html += '<div class="hp-rows">' + left.map(function(r) { return _pgAttn(escapeHtml(r[0]), "К&nbsp;шагу →", "_crGoStep('" + r[1] + "')"); }).join("") + '</div>';
  return html + '<p class="cr-hint">«Персонаж готов» откроет лист. Характеристики, владения, заклинания и&nbsp;черты на&nbsp;нём меняются при&nbsp;повышении уровня и&nbsp;кнопкой «Изменить».</p>';
}

/** Что не заполнено: [текст, id шага]. */
function _crSummaryTodo(char) {
  var out = _creationTodo(char).map(function(r) { return [r[2], _CR_LATER.test(r[2]) ? "gear" : "choices"]; });
  if (!_crValidLevels(char)) out.push(["Повышения до " + _crTargetLevel(char) + "-го уровня", "levels"]);
  if (!_crValidSpells(char)) out.push(["Заклинания по лимитам класса", "spells"]);
  var secs = (char.notesV2 && char.notesV2.sections) || {};
  var empty = _CR_PERSONA.filter(function(p) { return !(secs[p[0]] || "").trim(); }).map(function(p) { return p[1].toLowerCase(); });
  if (!char.alignment) empty.unshift("мировоззрение");
  if (empty.length) out.push(["Личность (необязательно): " + empty.join(", "), "persona"]);
  return out;
}

function _crGoStep(id) {
  var char = _crChar();
  if (!char) return;
  if (char._wizEdit) {
    // правка: значения шага «Характеристики» пишутся при уходе, а за основой она снова фиксируется
    if (!char.basicLocked && CREATOR_STEPS.map(function(s) { return s.id; }).indexOf(id) > _crLockIndex()) _crEditSettle(char);
    else if (!char.basicLocked && char._wizStep === "abilities" && id !== "abilities" && _agReady()) _agCommit(char);
  } else if (_crStepAt(id) > _crStepIndex(char)) {
    if (_crStepAt(id) > _crReach(char)) return;
    // прыжок вперёд через «Характеристики» фиксирует основу, как «Далее»
    if (!char.basicLocked && _crStepAt(id) > _crLockIndex()) {
      if (_crAgFor === char.id) { if (!_crLeaveAbil(char)) return; }
      else { lockBasicInfo(); if (!char.basicLocked) return; }
    }
  }
  char._wizStep = id;
  saveToLocal();
  creatorRender();
  try { window.scrollTo({ top: 0, left: 0, behavior: "auto" }); } catch (e) {}
}
