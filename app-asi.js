// ============================================================
// app-asi.js — Повышение характеристик и черты: модалка выбора (+2/+1+1),
// список и выбор черты, применение (applyASI), список взятых черт
// ============================================================

// ============================================================
// АСИ — модалка выбора характеристик
// ============================================================
var asiSelectedStats = [];
var asiFeatStat = null; // AUD-7 (L8): характеристика, выбранная для черты со stat_choice
var asiPendingPoints = 0; // сколько осталось распределить

var asiCurrentLevel = null; // уровень КЛАССА, для которого применяется АСИ
var asiCurrentClass = null; // LVL-1: класс, давший это АСИ (у мультикласса своё расписание)

// LVL-1: отметка о потраченном АСИ живёт в char.asiUsed[класс] = [уровни класса].
// Класс не передан (старый вызов) — берём первый, как было до мультикласса.
function asiMarkUsed(char, level, className) {
  if (!char || !level) return;
  var cls = className || asiCurrentClass ||
    ((Array.isArray(char.classes) && char.classes.length && char.classes[0]) ? char.classes[0].class : char.class);
  if (!cls) return;
  if (!char.asiUsed || typeof char.asiUsed !== "object" || Array.isArray(char.asiUsed)) char.asiUsed = {};
  if (!Array.isArray(char.asiUsed[cls])) char.asiUsed[cls] = [];
  if (char.asiUsed[cls].indexOf(level) === -1) char.asiUsed[cls].push(level);
  char.asiUsed[cls].sort(function(a, b) { return a - b; });
}

function openASIModalForLevel(level, className) {
  asiCurrentLevel = level;
  asiCurrentClass = className || null;
  openASIModal();
}

/** Черта сверх выборов уровня (дал мастер игры): слот повышения не тратит, требования не держат. */
function openExtraFeatModal() {
  if (!currentId || sheetLockGuard()) return;
  openASIModalForLevel("extra");
  var modal = $("asi-modal");
  if (!modal) return;
  modal.querySelector('input[value="feat"]').checked = true;
  _asiShowStatModes(modal, false);
  modal.querySelector("h4").textContent = "Черта от\u00a0мастера игры";
  updateASIPreview();
}

function openASIModal() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  asiSelectedStats = [];
  asiFeatSelected = null;
  asiFeatStat = null;
  asiFeatQuery = "";
  var modal = $("asi-modal");
  if (!modal) { showToast("Окно не\u00a0открылось — перезагрузите страницу", "error"); return; }

  // Reset radio to plus2
  var r = modal.querySelector('input[value="plus2"]');
  if (r) r.checked = true;
  _asiShowStatModes(modal, true);

  // Show level info in title if level is set
  var title = modal.querySelector("h4");
  if (title) {
    // E24-8: на 19 ур. у 2024-персонажа выбор называется «Эпический дар» (пикер отдаёт epic-черты)
    var isEpic = char.edition === "2024" && typeof asiCurrentLevel === "number" && asiCurrentLevel >= 19;
    title.textContent = asiCurrentLevel
      ? (isEpic ? "Эпический дар · " : "Увеличение характеристик · ") + asiCurrentLevel + " ур."
      : "Увеличение характеристик";
    // PLAY5-6б (PT-506): Эпический дар — это черта; окно сразу в режиме черты,
    // дары первой группой; +2/+1 остаются как черта «Увеличение характеристик»
    var desc = modal.querySelector(".asi-desc");
    if (desc) {
      if (desc.dataset.orig == null) desc.dataset.orig = desc.innerHTML;
      desc.innerHTML = isEpic ? "Выберите <strong>эпический дар</strong> (в начале списка) или&nbsp;другую черту; можно и увеличить характеристики" : desc.dataset.orig;
    }
    if (isEpic) { var fr = modal.querySelector('input[value="feat"]'); if (fr) fr.checked = true; }
  }

  // BUILD-LVL-3: подсказка билда для этого ASI-уровня (использует levelUp[level] — без новых данных).
  var asiHint = $("asi-build-hint");
  if (asiHint) {
    var rec = (typeof getBuildLevelRec === "function") ? getBuildLevelRec(char, asiCurrentLevel) : null;
    if (rec && rec.headline) {
      // PLAY5-6б (PT-381): совет «+2 ТЕЛ», а ТЕЛ уже 20 — подписать, что совет устарел
      var recA = (typeof getBuildRecAsi === "function") ? getBuildRecAsi(char, asiCurrentLevel) : null;
      var recCapped = recA ? Object.keys(recA).filter(function(k) { return (char.stats[k] || 10) >= 20; }) : [];
      asiHint.innerHTML = '<span class="rec-badge">' + dndIcoHtml("bulb", 12) + ' Совет билда</span> <span class="rec-text">' + escapeHtml(rec.headline) + '</span>' +
        (recCapped.length ? ' <span class="rec-why">— ' + escapeHtml(recCapped.map(function(k) { return ({str:"СИЛ",dex:"ЛОВ",con:"ТЕЛ",int:"ИНТ",wis:"МУД",cha:"ХАР"})[k]; }).join(", ")) + ' уже 20, выберите другое</span>'
          : (rec.why ? ' <span class="rec-why">— ' + escapeHtml(rec.why) + '</span>' : ''));
      asiHint.style.display = "";
    } else {
      asiHint.style.display = "none";
      asiHint.innerHTML = "";
    }
  }

  buildASIStatGrid(char);
  updateASIPreview();
  modal.classList.add("active");
}

function closeASIModal() {
  var modal = $("asi-modal");
  if (modal) modal.classList.remove("active");
  asiSelectedStats = [];
  asiFeatSelected = null;
  asiFeatStat = null;
  asiCurrentLevel = null;
  asiCurrentClass = null;
  // BUILD-LVL-4: обновить чек-лист guided level-up, если он открыт
  if (typeof luRefreshChoices === "function") luRefreshChoices();
}

function buildASIStatGrid(char) {
  var grid = $("asi-stat-grid");
  if (!grid) return;
  var statNames = {str:"Сила",dex:"Ловкость",con:"Телосложение",int:"Интеллект",wis:"Мудрость",cha:"Харизма"};
  var statIcons = {str:"💪",dex:"🏃",con:"❤️",int:"🧠",wis:"👁️",cha:"🎭"};
  // BUILD-LVL-6: статы, рекомендованные билдом на этом ASI-уровне (подсветка как у черт).
  var recAsi = (typeof getBuildRecAsi === "function" && char) ? getBuildRecAsi(char, asiCurrentLevel) : null;
  grid.innerHTML = Object.keys(statNames).map(function(k) {
    var val = char.stats[k] || 10;
    var mod = getMod(val);
    var isRec = !!(recAsi && recAsi[k]);
    return '<div class="asi-stat-item' + (isRec ? " is-rec" : "") + '" id="asi-stat-' + k + '" onclick="toggleASIStat(\'' + k + '\')">' +
      (isRec ? '<span class="asi-stat-rec" title="Совет билда: +' + recAsi[k] + '">' + dndIcoHtml("bulb", 11) + '</span>' : '') +
      '<span class="asi-stat-icon">' + (getAbilityIcon(k) || statIcons[k]) + '</span>' +
      '<span class="asi-stat-name">' + statNames[k] + '</span>' +
      '<span class="asi-stat-cur">' + val + ' (' + formatMod(mod) + ')</span>' +
      '<span class="asi-stat-delta" id="asi-delta-' + k + '"></span>' +
    '</div>';
  }).join("");
}

function getASIMode() {
  var r = document.querySelector('input[name="asi-mode"]:checked');
  return r ? r.value : "plus2";
}

function toggleASIStat(statKey) {
  var mode = getASIMode();
  var maxPicks = mode === "plus2" ? 1 : 2;

  var idx = asiSelectedStats.indexOf(statKey);
  // AUD-7 (L26): характеристику выше 20 не поднять (PHB стр. 15)
  var char = getCurrentChar();
  if (idx === -1 && char && (char.stats[statKey] || 10) + (mode === "plus2" ? 2 : 1) > 20) {
    // PLAY2-4 (PT-166): у 19 вместо отказа — режим «+1 к двум» с этой характеристикой
    if (mode === "plus2" && (char.stats[statKey] || 10) + 1 <= 20) {
      var r1 = document.querySelector('input[name="asi-mode"][value="plus1each"]');
      if (r1) r1.checked = true;
      asiSelectedStats = [statKey];
      updateASIPreview();
      showToast("+2 подняло бы выше 20 — выбрано +1, добавьте вторую характеристику", "info");
      return;
    }
    showToast("Характеристику нельзя поднять выше 20", "warn");
    return;
  }
  if (idx > -1) {
    asiSelectedStats.splice(idx, 1);
  } else {
    if (asiSelectedStats.length >= maxPicks) {
      asiSelectedStats.shift(); // remove oldest
    }
    asiSelectedStats.push(statKey);
  }
  updateASIPreview();
}

function updateASIPreview() {
  var mode = getASIMode();
  var preview = $("asi-preview");
  var applyBtn = $("asi-apply-btn");
  var statGrid = $("asi-stat-grid");
  var featListEl = $("asi-feat-list");

  // ── Режим: выбор черты ───────────────────────────────────
  if (mode === "feat") {
    if (statGrid) statGrid.style.display = "none";
    if (featListEl) { featListEl.style.display = "block"; buildFeatList(); }
    _asiFeatPreview();
    return;
  }

  // ── Режим: характеристики ────────────────────────────────
  if (statGrid) statGrid.style.display = "";
  if (featListEl) featListEl.style.display = "none";
  asiFeatSelected = null;

  var maxPicks = mode === "plus2" ? 1 : 2;
  var bonus = mode === "plus2" ? 2 : 1;
  // AUD-7 (L26): при смене режима снять выбор, который ушёл бы выше 20
  var capChar = getCurrentChar();
  if (capChar) asiSelectedStats = asiSelectedStats.filter(function(k) { return (capChar.stats[k] || 10) + bonus <= 20; });

  if (statGrid) {
    statGrid.querySelectorAll(".asi-stat-item").forEach(function(el) {
      el.classList.remove("selected");
      el.classList.toggle("is-capped", !!capChar && (capChar.stats[el.id.replace("asi-stat-","")] || 10) + bonus > 20);
      var deltaEl = $("asi-delta-" + el.id.replace("asi-stat-",""));
      if (deltaEl) deltaEl.textContent = "";
    });
    asiSelectedStats.forEach(function(k) {
      var el = $("asi-stat-" + k);
      if (el) el.classList.add("selected");
      var deltaEl = $("asi-delta-" + k);
      if (deltaEl) deltaEl.textContent = "+" + bonus;
    });
  }

  if (preview) {
    if (asiSelectedStats.length === 0) {
      preview.textContent = "Выберите характеристику";
      preview.className = "asi-preview";
    } else if (asiSelectedStats.length < maxPicks && mode === "plus1each") {
      preview.textContent = "Выберите ещё одну характеристику";
      preview.className = "asi-preview";
    } else {
      var char = getCurrentChar();
      var abbr = {str:"СИЛ",dex:"ЛОВ",con:"ТЕЛ",int:"ИНТ",wis:"МУД",cha:"ХАР"};
      preview.textContent = "✅ " + asiSelectedStats.map(function(k) {
        return abbr[k] + ": " + char.stats[k] + " → " + (char.stats[k] + bonus);
      }).join("   ");
      preview.className = "asi-preview ready";
    }
  }

  var ready = (mode === "plus2" && asiSelectedStats.length === 1) ||
              (mode === "plus1each" && asiSelectedStats.length === 2);
  if (applyBtn) applyBtn.disabled = !ready;
}

// applyASI определена ниже (обрабатывает и стат-режим и черты)

// asiFeatSelected и feat-режим обрабатываются в updateASIPreview ниже
var asiFeatSelected = null;
var asiFeatQuery = ""; // PLAY2-4: строка поиска черт переживает выбор

// E24-3: справочник черт — по редакции персонажа (2024 → FEATS_2024), с фолбэком на
// глобальный 2014-список (черта могла быть взята до появления 2024-набора).
function getFeatDef(char, id) {
  if (!id) return null;
  var list = (typeof edData === "function") ? edData(char).FEATS_DATA
    : (typeof FEATS_DATA !== "undefined" ? FEATS_DATA : []);
  var def = (list || []).find(function(f) { return f.id === id; });
  if (!def && typeof FEATS_DATA !== "undefined" && list !== FEATS_DATA) {
    def = FEATS_DATA.find(function(f) { return f.id === id; });
  }
  return def || null;
}

// E24-3: подписи категорий 2024 в списке взятых черт (general — без подписи).
var FEAT_CATEGORY_LABELS = { origin: "происхождение", style: "боевой стиль", epic: "эпический дар" };

// E24-3: какие черты 2024 предлагает пикер по поводу: обычный АСИ-уровень → general,
// 19+ → epic + general, «раса» → origin. Запись «Улучшение характеристик» (asi) скрыта —
// её представляют режимы +2/+1+1 модалки. origin/style выдаются не отсюда: предыстория
// (E24-5) и CLASS_CHOICES (E24-8+).
function _featPickerList(char) {
  var list = (typeof edData === "function") ? edData(char).FEATS_DATA : FEATS_DATA;
  if (!char || char.edition !== "2024") return list;
  var lvl = asiCurrentLevel;
  var out = list.filter(function(f) {
    if (f.asi) return false;
    if (lvl === "race") return f.category === "origin";
    if (lvl === "extra") return true;
    if (f.category === "general") return true;
    return f.category === "epic" && typeof lvl === "number" && lvl >= 19;
  });
  // PLAY5-6б (PT-506): эпические дары — первой группой
  return out.filter(function(f) { return f.category === "epic"; }).concat(out.filter(function(f) { return f.category !== "epic"; }));
}

function buildFeatList() {
  var el = $("asi-feat-list");
  if (!el || typeof FEATS_DATA === "undefined") return;
  if (!currentId) return;
  var char = getCurrentChar();
  var takenFeats = char ? (char.feats || []) : [];
  var featList = _featPickerList(char);
  // BUILD-LVL-3: id черты, рекомендованной билдом для текущего ASI-уровня.
  var recFeatId = (typeof getBuildRecFeat === "function" && char) ? getBuildRecFeat(char, asiCurrentLevel) : null;

  el.innerHTML = '<div class="feat-search-wrap"><input type="text" class="feat-search-inp" placeholder="🔍 Поиск черты…" value="' + escapeHtml(asiFeatQuery) + '" oninput="filterFeatList(this.value)"></div>' +
    '<div class="feat-list" id="feat-list-items">' +
    featList.map(function(feat, i) {
      var grpH = '';
      if (feat.category === "epic" && i === 0) grpH = '<div class="feat-group-h">Эпические дары</div>';
      else if (feat.category !== "epic" && i > 0 && featList[i - 1].category === "epic") grpH = '<div class="feat-group-h">Другие черты</div>';
      var taken = !feat.repeatable && takenFeats.some(function(f) { return f.id === feat.id; });
      var prereqMiss = !taken && char && asiCurrentLevel !== "extra" ? rulesFeatPrereqMissing(char, feat) : null;
      var selected = asiFeatSelected === feat.id;
      var isRec = recFeatId && feat.id === recFeatId;
      return grpH + '<div class="feat-item' + (selected ? " selected" : "") + (taken || prereqMiss ? " taken" : "") + (isRec ? " is-rec" : "") + '" onclick="selectFeat(\'' + feat.id + '\')" data-id="' + feat.id + '" data-name="' + escapeHtml(feat.name.toLowerCase()) + '">' +
        '<div class="feat-item-header">' +
          '<span class="feat-item-name">' + escapeHtml(feat.name) + '</span>' +
          (isRec ? '<span class="rec-badge">' + dndIcoHtml("bulb", 12) + ' совет билда</span>' : '') +
          (feat.prereq ? '<span class="feat-prereq">' + escapeHtml(feat.prereq) + (prereqMiss ? ' · не\u00a0выполнено' : '') + '</span>' : '') +
          (taken ? '<span class="feat-taken-badge">Уже взята</span>' : '') +
        '</div>' +
        '<div class="feat-item-desc">' + escapeHtml(feat.desc) + '</div>' +
      '</div>';
    }).join("") +
    '<div class="feat-empty" id="feat-list-empty" style="display:none">Ничего не\u00a0найдено</div>' +
    '</div>';
  if (asiFeatQuery) filterFeatList(asiFeatQuery);
}

function filterFeatList(query) {
  asiFeatQuery = query || "";
  var q = asiFeatQuery.trim().toLowerCase();
  var shown = 0;
  document.querySelectorAll("#feat-list-items .feat-item").forEach(function(el) {
    var name = el.dataset.name || "";
    var on = name.includes(q);
    el.style.display = on ? "" : "none";
    if (on) shown++;
  });
  document.querySelectorAll("#feat-list-items .feat-group-h").forEach(function(el) { el.style.display = q ? "none" : ""; });
  var empty = $("feat-list-empty");
  if (empty) empty.style.display = shown ? "none" : "";
}

// PLAY2-4 (PT-099/103/113/128): плашка «Черта: …» — с выбором характеристики и подписью,
// чего не хватает; список при этом не перерисовывается (прокрутка и поиск на месте)
function _asiFeatPreview() {
  var preview = $("asi-preview");
  var applyBtn = $("asi-apply-btn");
  var ready = _asiFeatReady();
  if (applyBtn) applyBtn.disabled = !ready;
  if (!preview) return;
  var char = getCurrentChar();
  var feat = asiFeatSelected ? getFeatDef(char, asiFeatSelected) : null;
  if (!feat) {
    preview.textContent = "Выберите черту из\u00a0списка";
    preview.className = "asi-preview";
    return;
  }
  // PLAY5-6б (PT-381): фиксированная прибавка упрётся в потолок — сказать до применения
  var capped = (feat.effects || []).filter(function(e) { return e.type === "stat" && (char.stats[e.key] || 10) >= (e.max || 20); })
    .map(function(e) { return ({str:"СИЛ",dex:"ЛОВ",con:"ТЕЛ",int:"ИНТ",wis:"МУД",cha:"ХАР"})[e.key] + " уже " + (char.stats[e.key] || 10) + " — прибавка не сработает"; });
  preview.innerHTML = '<span>' + (ready ? "✅ " : "") + 'Черта: ' + escapeHtml(feat.name) + '</span>' +
    (capped.length ? '<span class="asi-preview-miss">' + escapeHtml(capped.join("; ")) + '</span>' : '') +
    _featStatPickHtml(char, feat) +
    (ready ? '' : '<span class="asi-preview-miss">Выберите характеристику, чтобы применить черту</span>');
  preview.className = "asi-preview" + (ready ? " ready" : "");
}

// AUD-7 (L25): черту нельзя взять повторно (кроме повторяемых) и без выполненного требования
function _asiFeatBlocked(char, feat) {
  if (!char || !feat) return null;
  if (!feat.repeatable && (char.feats || []).some(function(f) { return f.id === feat.id; })) return "Черта уже взята";
  var miss = rulesFeatPrereqMissing(char, feat);
  if (miss && asiCurrentLevel !== "extra") return "Требование не\u00a0выполнено: " + miss;
  var eff = rulesFeatStatChoice(feat);
  if (eff && !rulesFeatStatOptions(char, eff).length) {
    return eff.type === "stat_choice_save" ? "Нет характеристики на\u00a0выбор: у\u00a0подходящих уже есть спасбросок или\u00a0значение " + (eff.max || 20)
      : "Нет характеристики на\u00a0выбор: все подходящие уже " + (eff.max || 20);
  }
  return null;
}
// AUD-7 (L8): выбор характеристики для черты со stat_choice
function _featStatPickHtml(char, feat) {
  var eff = rulesFeatStatChoice(feat);
  if (!eff || !char) return '';
  var abbr = {str:"СИЛ",dex:"ЛОВ",con:"ТЕЛ",int:"ИНТ",wis:"МУД",cha:"ХАР"};
  var opts = rulesFeatStatOptions(char, eff);
  return '<div class="feat-stat-pick"><span class="feat-stat-pick-lbl">+' + eff.value + ' к</span>' +
    eff.keys.map(function(k) {
      var ok = opts.indexOf(k) !== -1;
      return '<button type="button" class="feat-stat-opt' + (asiFeatStat === k ? ' selected' : '') + '" data-k="' + k + '"' +
        (ok ? '' : ' disabled') + ' onclick="event.stopPropagation();selectFeatStat(this.dataset.k)">' +
        abbr[k] + ' ' + (char.stats[k] || 10) + '</button>';
    }).join('') + '</div>';
}
function _asiFeatReady() {
  if (!asiFeatSelected) return false;
  return !rulesFeatStatChoice(getFeatDef(getCurrentChar(), asiFeatSelected)) || !!asiFeatStat;
}
function selectFeatStat(k) {
  asiFeatStat = k;
  _asiFeatPreview();
}

function selectFeat(id) {
  if (asiFeatSelected !== id) {
    var blocked = _asiFeatBlocked(getCurrentChar(), getFeatDef(getCurrentChar(), id));
    if (blocked) { showToast(blocked, "warn"); return; }
  }
  asiFeatSelected = asiFeatSelected === id ? null : id;
  asiFeatStat = null;
  document.querySelectorAll("#feat-list-items .feat-item").forEach(function(el) {
    el.classList.toggle("selected", el.dataset.id === asiFeatSelected);
  });
  _asiFeatPreview();
}

// PLAY2-4 (PT-125): уровень понижен полем на незафиксированном листе — отметки АСИ
// выше нового уровня снимаются (как _mlPruneAsi у мультикласса)
function asiPruneToLevel() {
  var char = getCurrentChar();
  if (!char || !char.class || (char.classes && char.classes.length > 1)) return;
  var used = char.asiUsed && !Array.isArray(char.asiUsed) ? char.asiUsed[char.class] : null;
  if (!Array.isArray(used)) return;
  var lvl = char.level || 1;
  var kept = used.filter(function(l) { return typeof l !== "number" || l <= lvl; });
  if (kept.length === used.length) return;
  char.asiUsed[char.class] = kept;
  saveToLocal();
  updateClassFeatures();
}

function _asiUnlockSheet(char) {
  if (!char || !char.sheetLocked) return;
  var wasLocked = typeof isSheetLocked === "function" && isSheetLocked(char);
  char.sheetLocked = false;
  if (typeof applySheetLockUI === "function") applySheetLockUI();
  if (wasLocked) showToast("🔓 Лист открыт — выберите новые заклинания и\u00a0умения, затем нажмите «Персонаж готов»", "info");
}

// Режимы «+2 к одной» / «+1 к двум» окна УХ: скрыты для расовой черты.
function _asiShowStatModes(modal, show) {
  ["plus2", "plus1each"].forEach(function(v) {
    var inp = modal && modal.querySelector('input[name="asi-mode"][value="' + v + '"]');
    var row = inp && inp.closest(".asi-radio-row");
    if (row) row.style.display = show ? "" : "none";
  });
  var desc = modal && modal.querySelector(".asi-desc");
  if (desc) desc.style.display = show ? "" : "none";
}

// СОЗД-4: учёт фактического прироста (с потолком) для разбивки характеристики
function _statGain(char, field, k, d) {
  if (!d) return;
  if (!char[field] || typeof char[field] !== "object") char[field] = {};
  char[field][k] = (char[field][k] || 0) + d;
}

function applyASI() {
  var mode = getASIMode();
  if (mode !== "feat" && (asiCurrentLevel === "race" || asiCurrentLevel === "extra")) return;
  if (mode !== "feat") {
    // stat mode
    if (!currentId || asiSelectedStats.length === 0) return;
    var char = getCurrentChar();
    if (!char) return;
    var bonus = mode === "plus2" ? 2 : 1;
    var statNames2 = {str:"Сила",dex:"Ловкость",con:"Телосложение",int:"Интеллект",wis:"Мудрость",cha:"Харизма"};
    asiSelectedStats.forEach(function(k) {
      var before = char.stats[k] || 10;
      char.stats[k] = Math.max(before, Math.min(20, before + bonus));
      _statGain(char, "asiStats", k, char.stats[k] - before);
      safeSet("val-" + k, char.stats[k]);
      updateStatDisplay(k);
    });
    var msg = "📈 Увеличение характеристик" + (asiCurrentLevel ? " (" + asiCurrentLevel + " ур.)" : "") + ": " + asiSelectedStats.map(function(k) { return statNames2[k] + " +" + bonus; }).join(", ");
    // Mark ASI level as used
    asiMarkUsed(char, asiCurrentLevel);
    asiCurrentLevel = null;
    asiCurrentClass = null;
    addJournalEntry("stat", msg);
    _asiUnlockSheet(char);
    saveToLocal(); calcStats(); recalculateHP(); calculateAC();
    if (typeof renderWeapons === "function") renderWeapons();
    closeASIModal();
    updateClassFeatures();
    showHPToast(0, msg);
    renderJournal();
    return;
  }

  if (!asiFeatSelected || !currentId) return;
  var char = getCurrentChar();
  if (!char) return;

  var feat = getFeatDef(char, asiFeatSelected);
  if (!feat) return;
  var blocked = _asiFeatBlocked(char, feat);
  if (blocked) { showToast(blocked, "warn"); return; }

  if (!char.feats) char.feats = [];

  // Apply effects
  var statNames = {str:"Сила",dex:"Ловкость",con:"Телосложение",int:"Интеллект",wis:"Мудрость",cha:"Харизма"};
  var appliedDesc = [];
  var saveStat = null;

  (feat.effects || []).forEach(function(eff) {
    // E24-3: eff.max — потолок характеристики (эпические дары 2024 — 30), по умолчанию 20
    var cap = eff.max || 20;
    if (eff.type === "stat") {
      var before = char.stats[eff.key] || 10;
      char.stats[eff.key] = Math.max(before, Math.min(cap, before + eff.value));
      _statGain(char, "featStats", eff.key, char.stats[eff.key] - before);
      safeSet("val-" + eff.key, char.stats[eff.key]);
      updateStatDisplay(eff.key);
      appliedDesc.push(char.stats[eff.key] > before ? "+" + (char.stats[eff.key] - before) + " " + statNames[eff.key]
        : statNames[eff.key] + " уже " + before + " — без прибавки");
    }
    else if (eff.type === "stat_choice" || eff.type === "stat_choice_save") {
      // AUD-7 (L8): характеристика из выбора в окне черты
      var picked = rulesFeatStatOptions(char, eff).indexOf(asiFeatStat) !== -1 ? asiFeatStat : null;
      if (picked) {
        var beforeP = char.stats[picked] || 10;
        char.stats[picked] = Math.max(beforeP, Math.min(cap, beforeP + eff.value));
        _statGain(char, "featStats", picked, char.stats[picked] - beforeP);
        safeSet("val-" + picked, char.stats[picked]);
        updateStatDisplay(picked);
        appliedDesc.push("+" + eff.value + " " + statNames[picked]);
        if (eff.type === "stat_choice_save") {
          if (!char.saves) char.saves = {};
          char.saves[picked] = true;
          saveStat = picked;
          safeSetChecked("save-prof-" + picked, true);
        }
      }
    }
    else if (eff.type === "armor") {
      if (!char.proficiencies.armor) char.proficiencies.armor = [];
      if (!char.proficiencies.armor.includes(eff.value)) {
        char.proficiencies.armor.push(eff.value);
        var armorLabel = (typeof ARMOR_TYPE_LABELS !== "undefined" && ARMOR_TYPE_LABELS[eff.value]) ? ARMOR_TYPE_LABELS[eff.value] : eff.value;
        appliedDesc.push("Владение: " + armorLabel);
      }
    }
    else if (eff.type === "hp_per_level" || eff.type === "hp_flat") {
      // Крепкий — +2 ХП за уровень ретроактивно
      var bonus = eff.type === "hp_flat" ? eff.value : eff.value * (char.level || 1);
      char.combat.hpMax = (char.combat.hpMax || 10) + bonus;
      char.combat.hpCurrent = Math.min(char.combat.hpCurrent + bonus, char.combat.hpMax);
      appliedDesc.push("+" + bonus + " ХП" + (eff.type === "hp_flat" ? "" : " (×" + (char.level||1) + " ур.)"));
    }
    else if (eff.type === "initiative_bonus") {
      if (!char.bonuses) char.bonuses = {};
      char.bonuses.initiative = (char.bonuses.initiative || 0) + eff.value;
      appliedDesc.push("+" + eff.value + " к Инициативе");
    }
    else if (eff.type === "initiative_prof") {
      // E24-3: Бдительный 2024 — БМ к инициативе, считает getInitiativeMod (rules.js)
      if (!char.bonuses) char.bonuses = {};
      char.bonuses.initiativeProf = true;
      appliedDesc.push("БМ к Инициативе");
    }
    else if (eff.type === "weapon") {
      // E24-3: Владение воинским оружием — источник «черта» в recalcArmorWeaponFromSources
      if (!char.proficiencies.weapon) char.proficiencies.weapon = [];
      if (!char.proficiencies.weapon.includes(eff.value)) {
        char.proficiencies.weapon.push(eff.value);
        var weaponLabel = (typeof WEAPON_TYPE_LABELS !== "undefined" && WEAPON_TYPE_LABELS[eff.value]) ? WEAPON_TYPE_LABELS[eff.value] : eff.value;
        appliedDesc.push("Владение: " + weaponLabel + " оружие");
      }
    }
  });

  // Record feat — расовая черта помечается отдельно
  var isRaceFeat = (asiCurrentLevel === "race");
  var featRecord = { id: feat.id, name: feat.name, level: char.level };
  if (saveStat) featRecord.saveStat = saveStat; // АУД4-3 (C4): спасбросок «Устойчивого» переживает смену класса
  if (isRaceFeat) {
    featRecord.racial = true;
    featRecord.level = "раса";
    if (!Array.isArray(char.raceFeats)) char.raceFeats = [];
    char.raceFeats.push({ id: feat.id, name: feat.name });
  }
  var isExtraFeat = asiCurrentLevel === "extra";
  if (isExtraFeat) { featRecord.extra = true; delete featRecord.level; }
  char.feats.push(featRecord);
  // FSP-2: фиксированные заклинания черты (Туманный шаг, Обнаружение мыслей) — сразу в гримуар
  if (feat.spellPick && typeof featAddFixedSpells === "function" && featAddFixedSpells(char, featRecord, feat)) {
    if (typeof renderMySpells === "function") renderMySpells();
  }

  _asiUnlockSheet(char);
  saveToLocal();
  calcStats();
  recalculateHP();
  calculateAC();
  updateHPDisplay();
  // FIN-1: черты — источник владения бронёй (recalcArmorWeaponFromSources), обновить панель
  if (typeof renderArmorProf === "function") renderArmorProf();
  if (typeof renderWeaponProf === "function") renderWeaponProf();

  // Journal entry
  addJournalEntry("feat", "Черта: " + feat.name, appliedDesc.length > 0 ? "Применено: " + appliedDesc.join(", ") : feat.desc.slice(0, 80));

  // Расовые черты НЕ занимают слот ASI
  if (!isRaceFeat && !isExtraFeat) asiMarkUsed(char, asiCurrentLevel);
  asiCurrentLevel = null;
  asiCurrentClass = null;
  closeASIModal();
  asiFeatSelected = null;
  // FSP: при окне выбора заклинаний тост не показываем — он перекрывал окно на телефоне
  var _askSpells = !!(feat.spellPick && (feat.spellPick.slots || []).length && typeof openFeatSpellPicker === "function");
  if (!_askSpells) showHPToast(0, "🎯 Черта «" + feat.name + "» получена!" + (appliedDesc.length ? " " + appliedDesc.join(", ") : ""));
  renderJournal();
  renderTakenFeats();
  if (typeof renderRaceExtras === "function") renderRaceExtras();
  updateClassFeatures();
  // FSP-1: черта со spellPick — сразу предложить выбор заклинаний
  if (_askSpells) {
    var _fi = char.feats.length - 1;
    showConfirmModal("Черта «" + feat.name + "» получена", (appliedDesc.length ? "Применено: " + appliedDesc.join(", ") + ". " : "") + "Черта даёт заклинания. Выбрать сейчас?", function() { openFeatSpellPicker(_fi); }, "Выбрать");
  }
}

// ============================================================
// ОТОБРАЖЕНИЕ ВЗЯТЫХ ЧЕРТ
// ============================================================
function renderTakenFeats() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;

  if (typeof scheduleCreationTodo === "function") scheduleCreationTodo();
  var section = $("taken-feats-section");
  var list    = $("taken-feats-list");
  var count   = $("taken-feats-count");
  if (!section || !list) return;

  var feats = char.feats || [];
  if (feats.length === 0) {
    section.style.display = "none";
    return;
  }

  section.style.display = "block";
  if (count) count.textContent = feats.length;

  list.innerHTML = feats.map(function(f, i) {
    // Find feat data for description
    var data = getFeatDef(char, f.id);
    var desc = data ? data.desc : "";
    var lvlBadge = f.origin ? '<span class="feat-taken-lvl">предыстория</span>'
      : f.extra ? '<span class="feat-taken-lvl">от&nbsp;мастера</span>'
      : (f.level ? '<span class="feat-taken-lvl">ур. ' + f.level + '</span>' : "");
    // E24-3: пометка категории 2024 (происхождение / боевой стиль / эпический дар)
    var catLabel = data && data.category && FEAT_CATEGORY_LABELS[data.category];
    if (catLabel) lvlBadge += '<span class="feat-taken-lvl">' + catLabel + '</span>';
    // E24-5: черта происхождения от предыстории — без кнопки удаления, следует за предысторией
    var spBtn = "";
    if (data && data.spellPick) {
      var _pr = rulesFeatSpellProgress(char, f, data);
      spBtn = '<button type="button" class="rest-act rest-act--primary" onclick="openFeatSpellPicker(' + i + ')">Заклинания ' + _pr.have + '/' + _pr.need + '</button>';
    }
    // PLAY3-3: «Одарённый» — навыки на выбор; инструменты вписываются во владения вручную
    if (data && data.skillPick) {
      var _sp = f.skillPicks || [];
      for (var k = 0; k < data.skillPick; k++) {
        spBtn += '<select class="feat-skill-pick" aria-label="Навык черты ' + (k + 1) + '" onchange="featSkillPick(' + i + ',' + k + ',this.value)">' +
          '<option value="">— навык или инструмент —</option>' +
          '<option value="@tool"' + (_sp[k] === "@tool" ? ' selected' : '') + '>Инструмент — впишите во владениях</option>' +
          skills.concat(typeof _pickCustomSkills === "function" ? _pickCustomSkills(char) : []).map(function(s) { return '<option' + (_sp[k] === s.name ? ' selected' : '') + '>' + escapeHtml(s.name) + '</option>'; }).join("") +
        '</select>';
      }
    }
    var delBtn = f.origin ? '' : '<button class="feat-taken-del" onclick="removeFeat(' + i + ')" title="Убрать черту" aria-label="Убрать черту">' + dndIcoHtml("trash", 14) + '</button>';
    return '<div class="feat-taken-card">' +
      '<div class="feat-taken-row">' +
        '<span class="feat-taken-icon">' + dndIcoHtml("target", 14) + '</span>' +
        '<span class="feat-taken-name">' + escapeHtml(f.name || f.id) + '</span>' +
        lvlBadge + delBtn +
      '</div>' +
      (desc ? '<div class="feat-taken-desc">' + escapeHtml(desc) + '</div>' : '') +
      spBtn +
    '</div>';
  }).join("");
}

function removeFeat(i) {
  if (!currentId) return;
  if (sheetLockGuard()) return;
  var char = getCurrentChar();
  if (!char || !char.feats) return;
  var name = char.feats[i] ? char.feats[i].name : "черту";
  // E24-5: черта происхождения привязана к предыстории — снимается только сменой предыстории
  if (char.feats[i] && char.feats[i].origin) { showToast("Черта происхождения идёт от\u00a0предыстории — смените предысторию.", "warning"); return; }
  // FSP-1: заклинания черты снимаются вместе с ней
  var _def = getFeatDef(char, char.feats[i].id);
  var _lbl = (_def && _def.spellPick) ? rulesFeatSpellLabel(_def, char.feats[i]) : null;
  var _hasSp = !!(_lbl && char.spells && (char.spells.mySpells || []).some(function(s) { return s && s.grantedBy === _lbl; }));
  showConfirmModal("Убрать черту?",
    "«" + name + "» будет удалена из\u00a0списка." + (_hasSp ? " Заклинания черты будут сняты." : "") + " Бонусы к\u00a0характеристикам НЕ\u00a0откатятся.",
    function() {
      if (_lbl && char.spells && Array.isArray(char.spells.mySpells)) {
        char.spells.mySpells = char.spells.mySpells.filter(function(s) { return !s || s.grantedBy !== _lbl; });
        if (typeof renderMySpells === "function") renderMySpells();
      }
      var _fsp = char.feats[i].skillPicks || [];
      char.feats.splice(i, 1);
      _fsp.forEach(function(n) { if (n && !_skillTakenElsewhere(char, n)) _raceSkillSet(char, n, false); });
      saveToLocal();
      if (((_def && _def.effects) || []).some(function(e) { return e.type.indexOf("hp_") === 0; })) recalculateHP();
      renderTakenFeats();
      if (_fsp.length) { calcStats(); if (typeof updateSkillProfCount === "function") updateSkillProfCount(); }
    }
  );
}

function featSkillPick(i, k, name) {
  if (!currentId || sheetLockGuard()) { renderTakenFeats(); return; }
  var char = getCurrentChar();
  var f = char && char.feats && char.feats[i];
  if (!f) return;
  if (!Array.isArray(f.skillPicks)) f.skillPicks = [];
  var prev = f.skillPicks[k] || "";
  if (name && name !== prev && name !== "@tool") {
    if (f.skillPicks.indexOf(name) !== -1 || _skillHas(char, name)) {
      showToast("Этот навык уже есть — выберите другой.", "warning");
      renderTakenFeats();
      return;
    }
  }
  f.skillPicks[k] = name;
  if (prev && !_skillTakenElsewhere(char, prev)) _raceSkillSet(char, prev, false);
  if (name) _raceSkillSet(char, name, true);
  saveToLocal();
  calcStats();
  if (typeof updateSkillProfCount === "function") updateSkillProfCount();
  renderTakenFeats();
}

// ── Генерация характеристик: покупка очков, стандартный набор, 4к6 (PHB 2014, стр. 13) ──
// Экран считает основу без бонусов расы/предыстории и прибавляет их сверху,
// поэтому уже применённые расовые бонусы не задваиваются.
var AG_KEYS = ["str", "dex", "con", "int", "wis", "cha"];
var AG_NAMES = { str: "Сила", dex: "Ловкость", con: "Телосложение", int: "Интеллект", wis: "Мудрость", cha: "Харизма" };
var AG_PB_COST = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
var AG_PB_POOL = 27;
var AG_STD = [15, 14, 13, 12, 10, 8];
var _ag = null; // { mode: "pb"|"std"|"roll"|"own", pb: {}, std: {}, own: {}, rolls: [{ total, dice }], pick: {} }
var _agHost = "ag-body"; // МАСТ-3: мастер рисует генератор в свой контейнер, без кнопки «Применить»

function _agBonus(char, k) {
  var b = (char.appliedRaceBonus && char.appliedRaceBonus[k]) || 0;
  if (Array.isArray(char.raceStatChoice) && char.raceStatChoice.indexOf(k) !== -1) b += 1;
  b += (char.raceFlexStats && char.raceFlexStats[k]) || 0;
  if (char.bgStatChoice && char.bgStatChoice.alloc && typeof _bgAppliedStat === "function") b += _bgAppliedStat(char, k);
  // АУД4-3 (C1): прибавки от АСИ и черт, применённых в приложении, не стираются генерацией
  b += ((char.asiStats && char.asiStats[k]) || 0) + ((char.featStats && char.featStats[k]) || 0);
  b += (char.featureStats && char.featureStats[k]) || 0;
  return b;
}

function _agPbSpent() {
  var s = 0;
  AG_KEYS.forEach(function(k) { s += AG_PB_COST[_ag.pb[k]] || 0; });
  return s;
}

function _agBase(k) {
  if (_ag.mode === "pb") return _ag.pb[k];
  if (_ag.mode === "own") return _ag.own[k];
  if (_ag.mode === "std") return (_ag.std[k] != null) ? _ag.std[k] : null;
  var i = _ag.pick[k];
  return (i != null && _ag.rolls[i]) ? _ag.rolls[i].total : null;
}

function _agReady() {
  if (_ag.mode === "pb" && _agPbSpent() < AG_PB_POOL) return false;
  return AG_KEYS.every(function(k) { return _agBase(k) != null; });
}

function openAbilGen() {
  var char = getCurrentChar();
  if (!char) return;
  if (char.basicLocked) { showToast("Способ генерации выбирается до\u00a0фиксации основы", "warn"); return; }
  _agHost = "ag-body";
  _agInit(char);
  _agRender();
  showScreen("abilgen");
}

function _agInit(char) {
  var saved = char.abilGen || {};
  _ag = { mode: saved.mode || "pb", pb: {}, std: {}, own: {}, rolls: (saved.rolls || []).slice(), pick: {} };
  var fresh = !saved.mode && AG_KEYS.every(function(k) { return (char.stats[k] || 10) - _agBonus(char, k) === 10; });
  // Правка готового персонажа: сгенерированное разошлось с листом (ручные прибавки, старый персонаж) —
  // открываем текущие значения как есть, иначе «Далее» их сотрёт
  if (char._wizEdit && !(saved.mode && saved.base && AG_KEYS.every(function(k) { return saved.base[k] + _agBonus(char, k) === char.stats[k]; }))) _ag.mode = "own";
  AG_KEYS.forEach(function(k) {
    _ag.own[k] = (char.stats[k] || 10) - _agBonus(char, k);
    // СОЗД-6: первая генерация — покупка очков с 8 (PHB 2014, стр. 13), а не с 10 из пустого листа
    _ag.pb[k] = fresh ? 8 : Math.max(8, Math.min(15, (char.stats[k] || 10) - _agBonus(char, k)));
    if (saved.mode === "std" && saved.base) _ag.std[k] = saved.base[k];
    if (saved.mode === "roll" && saved.pick && saved.pick[k] != null) _ag.pick[k] = saved.pick[k];
  });
  if (_agPbSpent() > AG_PB_POOL) AG_KEYS.forEach(function(k) { _ag.pb[k] = 8; });
}

function agSetMode(m) {
  if (!_ag) return;
  _ag.mode = m;
  _agRender();
}

function agOwn(k, v) {
  if (!_ag) return;
  var n = parseInt(v, 10);
  if (n >= 1 && n <= 30) _ag.own[k] = n;
  // без полной перерисовки: она съела бы переход к следующему полю
  var inp = document.querySelector("#" + _agHost + ' [data-ag="' + k + '"]');
  if (!inp) return;
  var total = _ag.own[k] + _agBonus(getCurrentChar(), k);
  inp.value = _ag.own[k];
  inp.closest(".ag-row").querySelector(".ag-total").textContent = total + " (" + formatMod(getMod(total)).replace("-", "−") + ")";
}

function agPb(k, d) {
  if (!_ag) return;
  var nv = _ag.pb[k] + d;
  if (nv < 8 || nv > 15) return;
  if (_agPbSpent() - AG_PB_COST[_ag.pb[k]] + AG_PB_COST[nv] > AG_PB_POOL) return;
  _ag.pb[k] = nv;
  _agRender();
}

// Выбор значения в «наборе» и «броске»: занятое другой характеристикой меняется местами
function _agSwap(map, k, v) {
  AG_KEYS.forEach(function(j) {
    if (j !== k && v != null && map[j] === v) map[j] = (map[k] != null) ? map[k] : null;
  });
  map[k] = v;
}

function agStd(k, v) {
  if (!_ag) return;
  _agSwap(_ag.std, k, v === "" ? null : parseInt(v, 10));
  _agRender();
}

function agPick(k, v) {
  if (!_ag) return;
  _agSwap(_ag.pick, k, v === "" ? null : parseInt(v, 10));
  _agRender();
}

function agRoll() {
  if (!_ag) return;
  _ag.rolls = [];
  for (var i = 0; i < 6; i++) {
    var dice = [];
    for (var j = 0; j < 4; j++) dice.push(1 + Math.floor(Math.random() * 6));
    var min = Math.min.apply(null, dice);
    _ag.rolls.push({ total: dice.reduce(function(a, b) { return a + b; }, 0) - min, dice: dice });
  }
  _ag.pick = {};
  _agRender();
}

function _agCtl(k) {
  if (_ag.mode === "pb") {
    var v = _ag.pb[k], left = AG_PB_POOL - _agPbSpent();
    var canUp = v < 15 && (AG_PB_COST[v + 1] - AG_PB_COST[v]) <= left;
    return '<button type="button" class="stat-btn-sm" data-ag="' + k + '-" onclick="agPb(\'' + k + '\',-1)"' + (v <= 8 ? " disabled" : "") + ' aria-label="Уменьшить">−</button>' +
      '<span class="ag-val">' + v + "</span>" +
      '<button type="button" class="stat-btn-sm" data-ag="' + k + '+" onclick="agPb(\'' + k + '\',1)"' + (canUp ? "" : " disabled") + ' aria-label="Увеличить">+</button>' +
      '<span class="ag-cost">' + AG_PB_COST[v] + " оч.</span>";
  }
  if (_ag.mode === "own") {
    return '<input type="number" class="field ag-sel" min="1" max="30" inputmode="numeric" data-ag="' + k + '" value="' + _ag.own[k] + '" aria-label="' + AG_NAMES[k] + ', основа" onchange="agOwn(\'' + k + '\',this.value)">';
  }
  var opts = '<option value="">—</option>', cur, fn;
  // занятое другой характеристикой подписано её именем: выбор поменяет их местами
  function owner(map, v) {
    var o = AG_KEYS.filter(function(j) { return j !== k && map[j] === v; })[0];
    return o ? " — сейчас у: " + AG_NAMES[o] : "";
  }
  if (_ag.mode === "std") {
    cur = _ag.std[k]; fn = "agStd";
    AG_STD.forEach(function(n) { opts += '<option value="' + n + '"' + (cur === n ? " selected" : "") + ">" + n + owner(_ag.std, n) + "</option>"; });
  } else {
    cur = _ag.pick[k]; fn = "agPick";
    _ag.rolls.forEach(function(r, i) { opts += '<option value="' + i + '"' + (cur === i ? " selected" : "") + ">" + r.total + owner(_ag.pick, i) + "</option>"; });
  }
  return '<select class="field ag-sel" data-ag="' + k + '" onchange="' + fn + "('" + k + "',this.value)\"" +
    (_ag.mode === "roll" && !_ag.rolls.length ? " disabled" : "") + ">" + opts + "</select>";
}

function _agRender() {
  var char = getCurrentChar();
  var body = $(_agHost);
  if (!char || !_ag || !body) return;
  var inWizard = _agHost !== "ag-body";
  var modes = [["pb", "Покупка очков"], ["std", "Стандартный набор"], ["roll", "Бросок 4к6"]];
  if (char._wizEdit || _ag.mode === "own") modes.unshift(["own", "Свои значения"]);
  var html = '<div class="ag-modes seg-group">' + modes.map(function(m) {
    return '<button type="button" class="edition-btn seg' + (_ag.mode === m[0] ? " active" : "") + '" onclick="agSetMode(\'' + m[0] + '\')">' + m[1] + "</button>";
  }).join("") + "</div>";

  if (_ag.mode === "pb") {
    html += '<p class="ag-lead">27 очков на\u00a0шесть характеристик, каждая от\u00a08 до\u00a015. 8 — бесплатно, до\u00a013 — по\u00a0очку за\u00a0единицу, 14 стоит 7 очков, 15 — 9.</p>' +
      '<p class="ag-left">Осталось очков: ' + (AG_PB_POOL - _agPbSpent()) + " из " + AG_PB_POOL + "</p>";
  } else if (_ag.mode === "own") {
    html += '<p class="ag-lead">Основа без\u00a0бонусов, любое число от\u00a01 до\u00a030.</p>';
  } else if (_ag.mode === "std") {
    html += '<p class="ag-lead">Числа 15, 14, 13, 12, 10 и\u00a08 — каждое ровно одной характеристике. Выбор занятого числа меняет характеристики местами.</p>';
  } else {
    html += '<p class="ag-lead">Шесть раз бросьте 4к6 и\u00a0отбросьте меньший кубик, затем распределите результаты по\u00a0характеристикам.</p>' +
      '<div class="ag-foot"><button type="button" class="hp-act" onclick="agRoll()">' + (_ag.rolls.length ? "Перебросить 4к6 × 6" : "Бросить 4к6 × 6") + " →</button></div>";
    if (_ag.rolls.length) {
      html += '<div class="ag-rolls">' + _ag.rolls.map(function(r, i) {
        var dropped = false;
        var min = Math.min.apply(null, r.dice);
        var used = AG_KEYS.some(function(j) { return _ag.pick[j] === i; });
        return '<span' + (used ? ' class="ag-roll-used" title="Уже распределено"' : "") + "><b>" + r.total + "</b> (" + r.dice.map(function(d) {
          if (!dropped && d === min) { dropped = true; return "<s>" + d + "</s>"; }
          return d;
        }).join(" · ") + ")</span>";
      }).join("") + "</div>";
    }
  }

  html += '<div class="ag-table"><div class="ag-row list-row ag-row--head"><span>Характеристика</span><span>Основа</span><span class="ag-bonus">Бонус</span><span class="ag-total">Итог</span></div>';
  AG_KEYS.forEach(function(k) {
    var base = _agBase(k), b = _agBonus(char, k);
    var total = base != null ? base + b : null;
    html += '<div class="ag-row list-row"><span class="ag-name">' + AG_NAMES[k] + '</span><span class="ag-ctl">' + _agCtl(k) + "</span>" +
      '<span class="ag-bonus">' + (b ? (b > 0 ? "+" : "") + b : "") + "</span>" +
      '<span class="ag-total">' + (total != null ? total + " (" + formatMod(getMod(total)).replace("-", "−") + ")" : "—") + "</span></div>";
  });
  html += "</div>";

  if (_ag.mode !== "own") html += '<p class="ag-note">Бонусы расы' + (char.edition === "2024" ? " и\u00a0предыстории" : "") + " прибавляются сверху, выбираются " + (inWizard ? "на\u00a0прошлых шагах" : "на\u00a0«Главной»") + ".</p>";
  if (_ag.mode !== "own" && (char.level || 1) > 1) html += '<p class="ag-note">Увеличения характеристик и\u00a0черты, применённые в\u00a0приложении, входят в\u00a0«Бонус»; прибавки, поставленные вручную кнопками ±, — нет.</p>';

  var why = "";
  if (!_agReady()) why = _ag.mode === "roll" && !_ag.rolls.length ? "Сначала бросьте кубики" : _ag.mode === "pb" ? "Потратьте все очки — осталось " + (AG_PB_POOL - _agPbSpent()) : "Распределите все шесть значений";
  if (inWizard) html += why ? '<p class="ag-note">' + why + "</p>" : "";
  else html += '<div class="ag-foot"><button type="button" class="lu-btn-confirm" onclick="agApply()"' + (why ? " disabled" : "") + ">Применить</button>" +
    (why ? '<span class="ag-note">' + why + "</span>" : "") + "</div>";
  // PLAY5-6а (PT-478): перерисовка не сбрасывает фокус — набор заполняется с клавиатуры
  var act = document.activeElement;
  var fk = act && body.contains(act) && act.getAttribute("data-ag");
  body.innerHTML = html;
  if (fk) { var fel = body.querySelector('[data-ag="' + fk + '"]'); if (fel) fel.focus(); }
  if (inWizard && typeof _crSyncNext === "function") _crSyncNext();
}

function agApply() {
  var char = getCurrentChar();
  if (!_agCommit(char)) return;
  showToast("Характеристики распределены", "success");
  screenBack();
}

/** Записать сгенерированные характеристики в персонажа (окно генерации и мастер). */
function _agCommit(char) {
  if (!char || !_ag || !_agReady()) return false;
  if (char.basicLocked) { showToast("Способ генерации выбирается до\u00a0фиксации основы", "warn"); return false; }
  var base = {};
  AG_KEYS.forEach(function(k) {
    base[k] = _agBase(k);
    char.stats[k] = Math.max(1, Math.min(30, base[k] + _agBonus(char, k)));
    safeSet("val-" + k, char.stats[k]);
    if (typeof updateStatDisplay === "function") updateStatDisplay(k);
  });
  char.abilGen = { mode: _ag.mode, base: base, rolls: _ag.mode === "roll" ? _ag.rolls : [], pick: _ag.mode === "roll" ? _ag.pick : {} };
  calcStats();
  recalculateHP();
  calculateAC();
  if (typeof updateSlotsDisplay === "function") updateSlotsDisplay();
  saveToLocal();
  return true;
}

