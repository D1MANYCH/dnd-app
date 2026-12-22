// ============================================================
// app-combat.js — Боевая система: характеристики, спасброски,
// навыки, КД, условия, эффекты, монеты
// ============================================================

// ============================================
// ПОПАП ВЫБОРА РЕЖИМА БРОСКА (Преимущество / Помеха)
// ============================================
// hint — rulesConditionRollMods(): помеха/автопровал/штраф от состояний и истощения (AUD-6)
function showRollModePopup(callback, hint) {
  var existing = document.getElementById("roll-mode-popup-overlay");
  if (existing) existing.remove();
  var overlay = document.createElement("div");
  overlay.id = "roll-mode-popup-overlay";
  overlay.className = "roll-mode-overlay";
  overlay.onclick = function(e) { if (e.target === overlay) overlay.remove(); };
  var popup = document.createElement("div");
  popup.className = "roll-mode-popup";
  popup.innerHTML =
    '<div class="roll-mode-title">Режим броска</div>' +
    '<span class="seg-group">' +
    '<button class="roll-mode-btn roll-mode-normal seg" data-mode="normal">' + dndIcoHtml("dice", 14) + ' Обычный</button>' +
    '<button class="roll-mode-btn roll-mode-adv seg' + (hint && hint.adv && hint.adv.length && !hint.dis.length ? ' roll-mode-suggested' : '') + '" data-mode="adv">' + dndIcoHtml("arrowUp", 14) + ' Преимущество</button>' +
    '<button class="roll-mode-btn roll-mode-dis seg' + (hint && hint.dis.length && !(hint.adv && hint.adv.length) ? ' roll-mode-suggested' : '') + '" data-mode="dis">' + dndIcoHtml("arrowDown", 14) + ' Помеха</button>' +
    '</span>';
  var note = rollHintText(hint);
  if (note) popup.insertAdjacentHTML("beforeend", '<div class="roll-mode-note">' + escapeHtml(note) + '</div>');
  popup.querySelectorAll(".roll-mode-btn").forEach(function(btn) {
    btn.onclick = function() {
      overlay.remove();
      callback(btn.getAttribute("data-mode"));
    };
  });
  overlay.appendChild(popup);
  document.body.appendChild(overlay);
}

// Подпись подсказки: «Помеха: отравлен, истощение 3 · Автопровал: парализован · −4 истощение»
function rollHintText(hint) {
  if (!hint) return "";
  var char = getCurrentChar();
  var names = function(ids) { return ids.map(function(id) { return conditionShortName(char, id); }).join(", "); };
  var parts = [];
  if (hint.autoFail.length) parts.push("Автопровал: " + names(hint.autoFail));
  if (hint.adv && hint.adv.length) parts.push("Преимущество: " + names(hint.adv));
  if (hint.dis.length) parts.push("Помеха: " + names(hint.dis));
  if (hint.penalty) parts.push(hint.penalty + " к\u00a0броску: истощение");
  return parts.join(" · ");
}

// Бросок d20 с поддержкой adv/dis, возвращает {roll, r1, r2, mode, isCrit, isFail}
function rollD20WithMode(mode) {
  var r1 = Math.floor(Math.random() * 20) + 1;
  var r2 = (mode === 'adv' || mode === 'dis') ? Math.floor(Math.random() * 20) + 1 : null;
  var roll;
  if (mode === 'adv') {
    roll = Math.max(r1, r2);
  } else if (mode === 'dis') {
    roll = Math.min(r1, r2);
  } else {
    roll = r1;
  }
  return { roll: roll, r1: r1, r2: r2, mode: mode || 'normal', isCrit: roll === 20, isFail: roll === 1 };
}

// Форматирование строки броска с зачёркнутым отброшенным
function formatRollMode(d, bonus) {
  var total = d.roll + bonus;
  var rollStr = "";
  if (d.mode === 'adv') {
    var kept = d.roll, discarded = (d.roll === d.r1) ? d.r2 : d.r1;
    rollStr = kept + " (~~" + discarded + "~~)";
  } else if (d.mode === 'dis') {
    var kept = d.roll, discarded = (d.roll === d.r1) ? d.r2 : d.r1;
    rollStr = kept + " (~~" + discarded + "~~)";
  } else {
    rollStr = "" + d.roll;
  }
  return rollStr;
}

function formatRollModeLabel(d) {
  if (d.mode === 'adv') return ' с\u00a0преимуществом';
  if (d.mode === 'dis') return ' с\u00a0помехой';
  return '';
}

// Показать/скрыть два кубика при преимуществе/помехе
function showDualDice(d) {
  var dualDisplay = $("dice-dual-display");
  var keptEl = $("dice-dual-kept");
  var discEl = $("dice-dual-discarded");
  if (!dualDisplay) return;
  if (d.mode === 'adv' || d.mode === 'dis') {
    var kept = d.roll;
    var discarded = (d.roll === d.r1) ? d.r2 : d.r1;
    if (keptEl) keptEl.textContent = kept;
    if (discEl) discEl.textContent = discarded;
    dualDisplay.style.display = "flex";
    dualDisplay.className = "dice-dual-display " + (d.mode === 'adv' ? 'dice-dual-adv' : 'dice-dual-dis');
  } else {
    dualDisplay.style.display = "none";
  }
}

// Строка для dice-result-info: показывает оба кубика при adv/dis
function formatDiceInfoStr(d) {
  if (d.mode === 'adv') {
    var kept = d.roll, disc = (d.roll === d.r1) ? d.r2 : d.r1;
    return 'к20: [' + d.r1 + ', ' + d.r2 + '] → ' + kept;
  }
  if (d.mode === 'dis') {
    var kept = d.roll, disc = (d.roll === d.r1) ? d.r2 : d.r1;
    return 'к20: [' + d.r1 + ', ' + d.r2 + '] → ' + kept;
  }
  return 'к20=' + d.roll;
}

// ── Бросок спасброска (UX-5: через quickRoll — реальный 3D + общая история) ──
function rollSavingThrow(saveKey) {
  var char = getCurrentChar();
  if (!char) return;
  var save = SAVES_DATA.find(function(s) { return s.key === saveKey; });
  if (!save) return;
  var hint = rulesConditionRollMods(char, "save", saveKey);
  showRollModePopup(function(mode) {
    // PLAY2-2: тот же расчёт, что на листе (с Аурой защиты)
    var bonus = rulesSaveBonus(char, saveKey, char.level || 1, _saveProf(char, saveKey)) + hint.penalty;
    quickRoll({ label: "Спас. " + save.name, sides: 20, mod: bonus, mode: mode });
  }, hint);
}

// ── Бросок проверки характеристики (UI6-4: клик по крупному модификатору карточки) ──
function rollAbilityCheck(abilKey) {
  var char = getCurrentChar();
  if (!char) return;
  var abil = abilities.find(function(a) { return a.key === abilKey; });
  if (!abil) return;
  var hint = rulesConditionRollMods(char, "check", abilKey);
  showRollModePopup(function(mode) {
    // AUD-8 (L33): «Мастер на все руки» / «Выдающийся атлет» — к проверкам без владения
    var bonus = rulesStatMod(char, abilKey) + rulesUntrainedCheckBonus(char, char.level || 1, abilKey) + rulesItemEffects(char).check + hint.penalty;
    quickRoll({ label: "Проверка " + abil.name, sides: 20, mod: bonus, mode: mode });
  }, hint);
}

// ── Бросок инициативы с листа: к20 + getInitiativeMod (ЛОВ + черты) ──
function rollInitiative() {
  var char = getCurrentChar();
  if (!char) return;
  var hint = rulesConditionRollMods(char, "check", "dex");
  showRollModePopup(function(mode) {
    var bonus = getInitiativeMod(char, char.level || 1) + hint.penalty;
    quickRoll({ label: "Инициатива", sides: 20, mod: bonus, mode: mode });
  }, hint);
}

// ── Бросок проверки навыка ──
function rollSkillCheck(skillIndex) {
  var char = getCurrentChar();
  if (!char) return;
  var skill = skills[skillIndex];
  if (!skill) return;
  var hint = rulesConditionRollMods(char, "check", skill.stat, { skill: skill.name });
  // AUD-8 (L34): доспех с помехой Скрытности — подсказка в окне режима броска
  if (skill && skill.name === "Скрытность" && rulesArmorStealthDisadv(char)) hint.dis.push("armor_stealth");
  showRollModePopup(function(mode) {
    var bonus = rulesSkillBonus(char, skillIndex, char.level || 1, !!(char.skills && char.skills[skillIndex]));
    quickRoll({ label: skill.name, sides: 20, mod: bonus + hint.penalty, mode: mode });
  }, hint);
}

// ============================================
// УЛУЧШЕННЫЕ СПАСБРОСКИ
// ============================================
function initSaves() {
// UI6-4: строка спасброска живёт в карточке характеристики (layout 2024, слот
// #abil-save-slot-{key}) либо в legacy-сетке #saves-grid (classic). Рендерим в дом
// текущего layout через _statsRowTarget; id'шники сохранены, поэтому calcStats /
// loadCharacter / applyBuild находят чекбоксы по id независимо от размещения.
// .save-label-2024 виден только в режиме 2024 (компактная строка без шапки/описания).
SAVES_DATA.forEach(function(save) {
  const ex = document.getElementById("save-item-" + save.key);
  if (ex && ex.remove) ex.remove();
});
const legacyGrid = $("saves-grid");
if (legacyGrid) legacyGrid.innerHTML = "";
SAVES_DATA.forEach(function(save, index) {
const item = document.createElement("div");
item.className = "save-item list-row";
item.id = "save-item-" + save.key;
item.innerHTML = `
<span class="save-label-2024">Спасбросок</span>
<div class="save-header">
<span class="save-icon">${getAbilityIcon(save.key) || escapeHtml(save.icon)}</span>
<span class="save-name">${escapeHtml(save.name)}</span>
</div>
<div class="save-value">
<div class="save-bonus save-bonus-clickable" id="save-bonus-${save.key}" onclick="rollSavingThrow('${save.key}')" title="Бросить спасбросок">+0</div>
<div class="save-proficiency">
<input type="checkbox" id="save-prof-${save.key}" onchange="setCharField(this.id, this.checked); calcStats()">
<label for="save-prof-${save.key}">Владение</label>
</div>
</div>
<div class="save-desc">${escapeHtml(save.desc)}</div>
`;
const target = (typeof _statsRowTarget === "function" ? _statsRowTarget("save", save.key) : null) || legacyGrid;
if (target) target.appendChild(item);
});
}
function autoSelectProficiencies() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const className = char.class || "";
if (!className) return;
if (!char.saves) char.saves = {};

// ── ИСПРАВЛЕНИЕ: сначала СНИМАЕМ все спасброски, затем ставим новые ──────
SAVES_DATA.forEach(function(save) {
  char.saves[save.key] = false;
});

// Ставим спасброски нового класса
if (edData(char).CLASS_SAVE_PROFICIENCIES[className]) {
  edData(char).CLASS_SAVE_PROFICIENCIES[className].forEach(function(saveKey) {
    char.saves[saveKey] = true;
  });
}
// АУД4-3 (C4): спасброски от черт («Устойчивый») не зависят от класса
(char.feats || []).forEach(function(f) {
  if (!f || !f.saveStat) return;
  char.saves[f.saveStat] = true;
});

calcStats();
// Сброс выбора инструментов от старого класса (имя класса в ключе)
if (char.proficiencies && char.proficiencies.toolChoices) {
  Object.keys(char.proficiencies.toolChoices).forEach(function(k) {
    if (k.indexOf("class_") === 0) delete char.proficiencies.toolChoices[k];
  });
}
if (typeof renderLanguages === "function") renderLanguages();
if (typeof renderTools === "function") renderTools();
if (typeof renderArmorProf === "function") renderArmorProf();
if (typeof renderWeaponProf === "function") renderWeaponProf();
calculateAC();
}
function initSkills() {
// UI6-4: навык группируется по своей характеристике внутри карточки (layout 2024,
// слот #abil-skills-slot-{stat}) либо живёт в общем списке #skills-container (classic).
// id="skill-row-N" нужен _placeStatRows() для переноса узла при смене layout.
skills.forEach(function(skill, index) {
  const ex = document.getElementById("skill-row-" + index);
  if (ex && ex.remove) ex.remove();
});
const legacyContainer = $("skills-container");
if (legacyContainer) legacyContainer.innerHTML = "";
skills.forEach(function(skill, index) {
const row = document.createElement("div");
row.className = "skill-row-compact";
row.id = "skill-row-" + index;
row.innerHTML =
  '<input type="checkbox" id="skill-prof-' + index + '" class="skill-cb" onchange="setCharField(this.id, this.checked); calcStats(); updateSkillProfCount()">' +
  '<label for="skill-prof-' + index + '" class="skill-name-compact">' + escapeHtml(skill.name) + '</label>' +
  '<span class="prof-chip-src skill-src" id="skill-src-' + index + '"></span>' +
  '<span class="skill-stat-compact">' + escapeHtml(skill.stat.toUpperCase().slice(0,3)) + '</span>' +
  '<button type="button" class="skill-expertise-btn" id="skill-exp-' + index + '" title="Компетентность (×2 бонус)" onclick="toggleExpertise(' + index + ')">E</button>' +
  '<button type="button" class="skill-bonus-compact skill-bonus-clickable" id="skill-bonus-' + index + '" onclick="rollSkillCheck(' + index + ')" title="Бросить проверку навыка">+0</button>';
const target = (typeof _statsRowTarget === "function" ? _statsRowTarget("skill", skill.stat) : null) || legacyContainer;
if (target) target.appendChild(row);
});
}
// STYLE-8a2: строка характеристики в реестре раскрывает свои навыки и отметку
// владения спасброском. Состояние только в DOM (класс is-open) — в схему
// персонажа не пишется, это вид, а не данные.
function toggleAbilOpen(key) {
var card = document.getElementById("stat-block-" + key);
if (!card) return;
// СОЗД-5: в классической сетке раскрывать нечего — название ведёт на экран характеристики
if (document.documentElement.getAttribute("data-stats-layout") === "classic") { openAbilityInfo(key); return; }
var open = !card.classList.contains("is-open");
card.classList.toggle("is-open", open);
var head = card.querySelector(".abil-card-head");
if (head) head.setAttribute("aria-expanded", open ? "true" : "false");
}
// СОЗД-4: из чего сложено значение. Основа — из генерации (char.abilGen.base),
// бонусы — из полей учёта; расхождение с итогом (ручные правки) — «Прочее».
function abilityBreakdown(char, key) {
  var score = (char.stats && char.stats[key]) || 0;
  var race = (char.appliedRaceBonus && char.appliedRaceBonus[key]) || 0;
  if (Array.isArray(char.raceStatChoice) && char.raceStatChoice.indexOf(key) !== -1) race += 1;
  race += (char.raceFlexStats && char.raceFlexStats[key]) || 0;
  var bg = (char.bgStatChoice && char.bgStatChoice.alloc) ? _bgAppliedStat(char, key) : 0;
  var asi = (char.asiStats && char.asiStats[key]) || 0;
  var feat = (char.featStats && char.featStats[key]) || 0;
  var cls = (char.featureStats && char.featureStats[key]) || 0;
  var known = race + bg + asi + feat + cls;
  var gen = char.abilGen && char.abilGen.base;
  var hasBase = !!(gen && typeof gen[key] === "number");
  var base = hasBase ? gen[key] : score - known;
  var rows = [{ label: "Основа", value: base }];
  if (race) rows.push({ label: "Раса", value: race });
  if (bg) rows.push({ label: "Предыстория", value: bg });
  if (asi) rows.push({ label: "Увеличение характеристик", value: asi });
  if (feat) rows.push({ label: "Черты", value: feat });
  if (cls) rows.push({ label: "Умения класса", value: cls });
  var other = score - base - known;
  if (other) rows.push({ label: "Прочее", value: other });
  // ХБП-6: эффекты предметов — поверх итога, в char.stats не пишутся
  var eff = rulesStat(char, key);
  if (eff !== score) rows.push({ label: "Предметы: " + (rulesItemEffects(char).statFrom[key] || []).join(", "), value: eff - score });
  var how = { pb: "покупка очков", std: "стандартный набор", roll: "броски 4к6" }[hasBase && char.abilGen.mode];
  var note = how ? "Основа — " + how + " до\u00a0бонусов расы и\u00a0предыстории."
    : "Основа — значение без\u00a0известных бонусов: характеристики вводились вручную, а\u00a0не через «Характеристики: покупка очков · набор · 4к6».";
  return { rows: rows, total: eff, note: note };
}

// DISC-2: экран описания характеристики. Текст — ABILITY_INFO (PHB 2014,
// «Использование характеристик»), числа — у текущего персонажа; без персонажа
// экран всё равно открывается, просто без строки со значением.
function openAbilityInfo(key) {
  var info = (typeof ABILITY_INFO !== "undefined") ? ABILITY_INFO[key] : null;
  var abil = abilities.find(function(a) { return a.key === key; });
  if (!info || !abil) return;
  var char = getCurrentChar();
  var title = $("ai-title-h");
  if (title) title.textContent = abil.name;
  var own = skills.filter(function(s) { return s.stat === key; })
                  .map(function(s) { return s.name; });
  var html = '<p class="ai-lead">' + info.lead + "</p>";
  if (char) {
    var score = rulesStat(char, key);
    var mod = getMod(score);
    html += '<p class="ai-mine">' + (char.name || "Персонаж") + " — " + score +
            " · модификатор " + (mod >= 0 ? "+" : "") + mod + "</p>";
    var bd = abilityBreakdown(char, key);
    html += '<div class="ai-block ai-breakdown"><div class="ai-block-title">Из\u00a0чего сложено</div>' +
      bd.rows.map(function(r, i) {
        var v = i === 0 ? String(r.value) : (r.value > 0 ? "+" : "−") + Math.abs(r.value);
        return '<div class="ai-bd-row"><span>' + r.label + '</span><span>' + v + "</span></div>";
      }).join("") +
      '<div class="ai-bd-row ai-bd-total"><span>Итог</span><span>' + bd.total + "</span></div>" +
      '<p class="ai-formula">' + bd.note + "</p></div>";
  }
  html += '<div class="ai-block"><div class="ai-block-title">Проверки</div><p>' + info.checks + "</p>" +
          '<p class="ai-formula">Проверка — d20 + модификатор характеристики; при\u00a0владении навыком прибавляется бонус мастерства, при\u00a0компетентности — удвоенный.</p></div>';
  html += '<div class="ai-block"><div class="ai-block-title">Навыки</div><p>' +
          (own.length ? own.join(" · ") : "Навыков нет — эта характеристика пассивна.") + "</p></div>";
  html += '<div class="ai-block"><div class="ai-block-title">Спасбросок</div><p>' + info.save + "</p></div>";
  html += '<div class="ai-block"><div class="ai-block-title">За\u00a0что ещё отвечает</div><p>' + info.uses + "</p></div>";
  var body = $("ai-body");
  if (body) body.innerHTML = html;
  showScreen("abilityinfo");
}

function toggleExpertise(index) {
if (sheetLockGuard()) return;
var char = getCurrentChar();
if (!char) return;
if (!char.expertiseSkills) char.expertiseSkills = [];
if (!char.skills || !char.skills[index]) {
  showToast("Сначала отметьте владение навыком", "error");
  return;
}
var pos = char.expertiseSkills.indexOf(index);
if (pos === -1) {
  char.expertiseSkills.push(index);
} else {
  char.expertiseSkills.splice(pos, 1);
}
calcStats();
saveToLocal();
}
function loadExpertise() {
var char = getCurrentChar();
if (!char || !char.expertiseSkills) return;
for (var i = 0; i < skills.length; i++) {
  var btn = $("skill-exp-" + i);
  if (btn) {
    if (char.expertiseSkills.indexOf(i) !== -1) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  }
}
}
// ХБП-7: свои навыки пакетов — строки «cskill-row-N» рядом со стандартными; N — индекс в _customSkillRows.
// Перестраиваются только при смене набора (пакет вкл/выкл, другой персонаж), иначе обновляются значения.
var _customSkillRows = [], _customSkillSig = "";
function renderCustomSkills(char, level) {
  var rows = (typeof charCustomSkillRows === "function" && char) ? charCustomSkillRows(char) : [];
  var sig = rows.map(function(r) { return r.key + "|" + r.title + "|" + r.stat + "|" + (r.off || "") + "|" + (r.passive ? 1 : 0); }).join("\n");
  var legacy = $("skills-container");
  if (sig !== _customSkillSig || !document.getElementById("cskill-row-0") !== !rows.length) {
    document.querySelectorAll(".cskill-row").forEach(function(n) { n.remove(); });
    rows.forEach(function(r, i) {
      var row = document.createElement("div");
      row.className = "skill-row-compact cskill-row" + (r.off ? " is-off" : "");
      row.id = "cskill-row-" + i;
      row.title = r.desc || "";
      row.innerHTML =
        '<input type="checkbox" id="cskill-prof-' + i + '" class="skill-cb" onchange="toggleCustomSkill(' + i + ',\'prof\')">' +
        '<label for="cskill-prof-' + i + '" class="skill-name-compact">' + escapeHtml(r.title) + '</label>' +
        '<span class="prof-chip-src skill-src" title="' + escapeHtml("Пакет «" + r.packName + "»" + (r.off ? " · " + r.off : "")) + '">' +
          escapeHtml(r.off || r.packName) + '</span>' +
        '<span class="skill-stat-compact">' + escapeHtml(r.stat.toUpperCase().slice(0, 3)) + '</span>' +
        '<button type="button" class="skill-expertise-btn" id="cskill-exp-' + i + '" title="Компетентность (×2 бонус)" onclick="toggleCustomSkill(' + i + ',\'expert\')">E</button>' +
        '<button type="button" class="skill-bonus-compact skill-bonus-clickable" id="cskill-bonus-' + i + '" onclick="rollCustomSkill(' + i + ')" title="Бросить проверку навыка">+0</button>';
      var target = (typeof _statsRowTarget === "function" ? _statsRowTarget("skill", r.stat) : null) || legacy;
      if (target) target.appendChild(row);
    });
    _customSkillSig = sig;
  }
  _customSkillRows = rows;
  var locked = typeof isSheetLocked === "function" && isSheetLocked(char);
  rows.forEach(function(r, i) {
    var e = rulesCustomSkill(char, r.key), prof = !!(e && e.prof), exp = prof && !!e.expert;
    var cb = $("cskill-prof-" + i), btn = $("cskill-exp-" + i), bonusEl = $("cskill-bonus-" + i);
    if (cb) { cb.checked = prof; cb.disabled = locked; }
    if (btn) btn.classList.toggle("active", exp);
    var b = rulesCustomSkillBonus(char, r.key, level, r.stat);
    if (bonusEl) {
      bonusEl.innerText = formatMod(b);
      bonusEl.title = "Бросить проверку навыка" + (r.passive ? " · пассивное значение " + (10 + b) : "");
    }
  });
}
function _customSkillAt(i) {
  var char = getCurrentChar(), r = _customSkillRows[i];
  return char && r ? { char: char, row: r } : null;
}
function toggleCustomSkill(i, field) {
  var x = _customSkillAt(i);
  if (!x) return;
  var e = rulesCustomSkill(x.char, x.row.key);
  if (sheetLockGuard()) { calcStats(); return; }
  if (field === "expert" && !(e && e.prof)) { showToast("Сначала отметьте владение навыком", "error"); return; }
  setCustomSkill(x.char, x.row, field, !(e && e[field]));
  calcStats();
  updateSkillProfCount();
}
function rollCustomSkill(i) {
  var x = _customSkillAt(i);
  if (!x) return;
  var hint = rulesConditionRollMods(x.char, "check", x.row.stat, { skill: x.row.title });
  showRollModePopup(function(mode) {
    var lvl = x.char.level || 1;
    quickRoll({ label: x.row.title, sides: 20, mod: rulesCustomSkillBonus(x.char, x.row.key, lvl, x.row.stat) + hint.penalty, mode: mode });
  }, hint);
}
function updateSkillProfCount() {
const countEl = $("skills-prof-count");
if (!countEl) return;
var count = 0, char = currentId && getCurrentChar();
for (var i = 0; i < skills.length; i++) {
  if (char && char.skills && char.skills[i]) count++;
}
for (var j = 0; j < _customSkillRows.length; j++) {
  var ce = char && rulesCustomSkill(char, _customSkillRows[j].key);
  if (ce && ce.prof) count++;
}
countEl.textContent = count > 0 ? count + " ✓" : "";
updateSkillSources();
}
// СОЗД-2: метка источника у отмеченного навыка — раса, класс, предыстория; остальное «Своё».
function updateSkillSources() {
var char = currentId && getCurrentChar();
var cls = [];
if (char && char.classSkillChoice) Object.keys(char.classSkillChoice).forEach(function(k) { cls = cls.concat(char.classSkillChoice[k] || []); });
var bg = char ? [].concat(char.bgSkillPicks || [], (char.bgCustom && char.bgCustom.skills) || []) : [];
var bd = char && ((typeof getBackgroundDef === "function") ? getBackgroundDef(char, char.background)
  : ((typeof BACKGROUND_SKILLS !== "undefined") && BACKGROUND_SKILLS[char.background]));
if (bd) bg = bg.concat(Array.isArray(bd) ? bd : (bd.skills || []));
var race = (char && char.raceSkillChoice) || [];
for (var i = 0; i < skills.length; i++) {
  var el = $("skill-src-" + i);
  if (!el) continue;
  var n = skills[i].name, src = [];
  if (char && char.skills && char.skills[i]) {
    if (race.indexOf(n) !== -1) src.push("race");
    if (cls.indexOf(n) !== -1) src.push("class");
    if (bg.indexOf(n) !== -1) src.push("background");
    if (!src.length) src.push("custom");
  }
  el.innerHTML = src.map(function(s) { var v = PROF_SOURCE_LABELS[s]; return dndIcoHtml(v[0], 12) + '<span class="skill-src-t"> ' + v[1] + '</span>'; }).join(" ");
  el.title = src.map(function(s) { return PROF_SOURCE_LABELS[s][1]; }).join(", ");
}
}
function updateClassFeatures() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
if (typeof migrateToMulticlass === "function") migrateToMulticlass(char);
// LVL-2: экран «Развитие» перерисовывается тем же сигналом, что список умений
// на листе — эта функция идёт следом за повышением, откатом, АСИ и выборами.
if (typeof pgRefresh === "function") pgRefresh();
// LVL-3: список умений, кнопки АСИ и карточки классовых выборов уехали с листа
// на экран «Развитие» — здесь остались сводка раздела «Класс и развитие»,
// строки ресурсов (лист + вкладка «Бой») и невыбранное именем.
if (typeof renderClassDev === "function") renderClassDev();
renderClassResources();
}
// 🔧 ИСПРАВЛЕНИЕ: Защита от undefined в calculateAC()
function calculateAC() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const acRes = rulesAC(char);
const ac = acRes.ac;
const formulaParts = acRes.formula;
const modifiers = acRes.modifiers;

// ── Если выбрана конкретная броня из пресетов ─────────────────────────────
if (acRes.mode === "preset") {
    const acTotalEl = $("ac-total");
    const acFormulaEl = $("ac-formula");
    const combatAcEl = $("combat-ac");
    const acModsEl = $("ac-modifiers");
    if (acTotalEl) acTotalEl.textContent = ac;
    if (acFormulaEl) acFormulaEl.textContent = formulaParts.join(" ");
    if (combatAcEl) combatAcEl.value = ac;
    if (acModsEl) {
      acModsEl.innerHTML = modifiers.map(function(mod) {
        if (mod.type === "note") {
          return "<div class=\"ac-modifier-item note\"><span>" + escapeHtml(mod.name) + "</span><span class=\"ac-modifier-value\">" + dndIcoHtml("alert", 12) + "</span></div>";
        }
        return "<div class=\"ac-modifier-item" + (mod.type === "negative" ? " negative" : "") + "\"><span>" + escapeHtml(mod.name) + "</span><span class=\"ac-modifier-value\">" + (mod.value >= 0 ? "+" : "") + mod.value + "</span></div>";
      }).join("");
    }
    $("status-ac").textContent = ac;
    char.combat.ac = ac;
    if (typeof updateHPSummary === "function") updateHPSummary();
    return;
}

// ── Режим "вручную" — пользователь ввёл КД сам, не пересчитываем ──────────
if (acRes.mode === "manual") {
  var _ct = $("ac-total"); if (_ct) _ct.textContent = ac;
  var _cf = $("ac-formula"); if (_cf) _cf.textContent = formulaParts.join(" ");
  var _ci = $("combat-ac"); if (_ci) _ci.value = ac;
  var _cs = $("status-ac"); if (_cs) _cs.textContent = ac;
  if (typeof updateHPSummary === "function") updateHPSummary();
  return;
}
// Update concentration display
updateConcentrationDisplay();
var _acTotalEl = $("ac-total"); if (_acTotalEl) _acTotalEl.textContent = ac;
var _acFormulaEl = $("ac-formula"); if (_acFormulaEl) _acFormulaEl.textContent = formulaParts.join(" ");
var _combatAcEl = $("combat-ac"); if (_combatAcEl) _combatAcEl.value = ac;
const modifiersContainer = $("ac-modifiers");
if (modifiersContainer) {
modifiersContainer.innerHTML = "";
modifiers.forEach(function(mod) {
const modDiv = document.createElement("div");
modDiv.className = "ac-modifier-item" + (mod.type === "negative" ? " negative" : "");
modDiv.innerHTML = "<span>" + escapeHtml(mod.name) + "</span><span class=\"ac-modifier-value\">" + (mod.value >= 0 ? "+" : "") + mod.value + "</span>";
modifiersContainer.appendChild(modDiv);
});
}
var _statusAcEl = $("status-ac"); if (_statusAcEl) _statusAcEl.textContent = ac;
char.combat.ac = ac;
if (typeof updateHPSummary === "function") updateHPSummary();
}

function toggleInspiration() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
char.inspiration = !char.inspiration;
if (window.AppLog) AppLog.action("combat", char.inspiration ? "вдохновение получено" : "вдохновение использовано");
saveToLocal();
updateStatusBar();
showToast(char.inspiration ? "✨ Вдохновение получено!" : "✨ Вдохновение использовано", char.inspiration ? "success" : "info");
}

// MOB-1: один значок-счётчик в шапке — состояния, эффекты, концентрация и ритуал.
// data-cond — только состояния и эффекты: его читает правая панель десктопа.
function updateStatusCounter(char) {
char = char || getCurrentChar();
var condBtn = $("status-conditions-btn");
if (!condBtn || !char) return;
var totalConditions = (char.conditions ? char.conditions.length : 0) + (char.effects ? char.effects.length : 0);
var rit = $("status-ritual");
var total = totalConditions + (char.concentration ? 1 : 0) + (rit && !rit.classList.contains("hidden") ? 1 : 0);
condBtn.dataset.cond = totalConditions;
var condCount = $("conditions-btn-count");
if (condCount) condCount.textContent = total;
condBtn.classList.toggle("hidden", total === 0);
if (currentScreenName() === "conditions") renderConditionsPopup();
}
function updateStatusBar() {
const statusBar = $("status-bar");
if (!currentId) {
if (statusBar) statusBar.classList.remove("visible");
return;
}
const char = getCurrentChar();
if (!char) return;
if (statusBar) statusBar.classList.add("visible");
$("status-level").textContent = char.level || 1;
const hpCurrent = char.combat.hpCurrent || 0;
const hpMax = char.combat.hpMax || 10;
// PLAY-1 (PT-018): без класса хитов ещё нет
var noClass = !rulesHasClass(char);
$("status-hp-current").textContent = noClass ? "—" : hpCurrent;
$("status-hp-max").textContent = noClass ? "—" : hpMax;
// Динамический цвет ХП
const hpPercent = hpMax > 0 ? Math.round((hpCurrent / hpMax) * 100) : 100;
const statusHpEl = document.querySelector(".status-hp");
if (statusHpEl) {
  statusHpEl.classList.remove("hp-critical", "hp-low", "hp-ok");
  if (hpPercent <= 25) statusHpEl.classList.add("hp-critical");
  else if (hpPercent <= 50) statusHpEl.classList.add("hp-low");
  else statusHpEl.classList.add("hp-ok");
}
updateStatusCounter(char);
// Right-rail (десктоп) — синхронизация баджей состояний
if (typeof window.refreshConditionsRightRail === 'function') {
  window.refreshConditionsRightRail();
}
// Вдохновение
const inspiEl = $("status-inspiration");
if (inspiEl) inspiEl.classList.toggle("active", !!char.inspiration);
// UI6-4: зеркало вдохновения — мини-карточка в листе 2024
const inspCard2024 = $("insp-card-2024");
if (inspCard2024) inspCard2024.classList.toggle("active", !!char.inspiration);
// E24-1: в редакции 2024 «Вдохновение» → «Героическое вдохновение» + правило переброса к20.
updateInspirationLabels(char);
}
// E24-1: подписи/тултипы вдохновения зависят от редакции персонажа.
// 2024 — «Героическое вдохновение»: потратить = перебросить любой кубик (берётся новый результат).
// 2014 — «Вдохновение»: потратить = преимущество на один бросок к20.
function updateInspirationLabels(char) {
  var isE24 = !!(char && char.edition === "2024");
  var name = isE24 ? "Героическое вдохновение" : "Вдохновение";
  var tip = isE24
    ? "Героическое вдохновение — потратьте, чтобы перебросить любой кубик; берётся новый результат"
    : "Вдохновение — потратьте, чтобы получить преимущество на\u00a0один бросок к20";
  var chip = $("status-inspiration");
  if (chip) { chip.title = tip; chip.setAttribute("aria-label", name); var chipLbl = chip.querySelector(".status-lbl"); if (chipLbl) chipLbl.textContent = isE24 ? "Гер. вдохновение" : name; }
  var card = $("insp-card-2024");
  if (card) {
    card.title = tip + " — нажмите, чтобы переключить";
    var lbl = card.querySelector(".abil-mini-label");
    if (lbl) lbl.innerHTML = dndIcoHtml("sparkle", 14) + " " + escapeHtml(name);
  }
  var rr = document.getElementById("rr-insp-mini");
  if (rr) rr.title = name + " (клик — переключить)";
}
function updateStatDisplay(stat) {
  var char = currentId ? getCurrentChar() : null;
  var disp = $("val-display-" + stat);
  if (disp) disp.textContent = (char && char.stats && char.stats[stat]) || "10";
}
function updateAllStatDisplays() {
  ["str","dex","con","int","wis","cha"].forEach(updateStatDisplay);
}

function adjustStat(stat, delta) {
if (sheetLockGuard()) return;
const char = currentId ? getCurrentChar() : null;
if (!char) return;
let value = parseInt(char.stats[stat], 10) || 10;
value += delta;
if (value < 1) value = 1;
if (value > 30) value = 30;
setCharField("val-" + stat, value);
updateStatDisplay(stat);
// Haptic feedback on mobile
if (navigator.vibrate) navigator.vibrate(delta > 0 ? 15 : 8);
if (stat === "str" || stat === "con") {
calcStats();
recalculateHP();
} else {
calcStats();
}
calculateAC();
if (stat === "str") {
  updateSlotsDisplay();
}
}
function adjustCoin(coinType, delta) {
if (!currentId) return;
let value = _coinOf(coinType) + delta;
if (value < 0) value = 0;
setCharField("coin-" + coinType, value);
updateChar();
updateCoinTotal();
var mob = $("coin-mob-" + coinType);
if (mob) mob.value = value;
}
// MOB-4 С1: кошель на телефоне — строка-сводка и шторка с ± и разменом
var COIN_ORDER = [["gp", "Золото", "#c9a040"], ["pp", "Платина", "#9b59b6"], ["sp", "Серебро", "#aaa"], ["ep", "Электрум", "#4a8bc9"], ["cp", "Медь", "#a0522d"]];
/** Сколько у персонажа монет этого вида. */
function _coinOf(k) {
  var char = currentId ? getCurrentChar() : null;
  return parseInt(char && char.coins && char.coins[k], 10) || 0;
}
function renderCoinMob() {
  var row = $("coin-mob");
  if (!row) return;
  var parts = [];
  COIN_ORDER.forEach(function(c) {
    var v = _coinOf(c[0]);
    if (v) parts.push(v + " " + COIN_NAMES[c[0]]);
  });
  row.textContent = (parts.length ? parts.join(" · ") : "Пусто") + " →";
}
function openCoinSheet() {
  openMobSheet("Кошель", COIN_ORDER.map(function(c) {
    var v = _coinOf(c[0]);
    return '<div class="mob-sheet-row list-row mob-coin-row"><span class="inv-coin-dot" style="background:' + c[2] + '"></span>' +
      '<span class="mob-coin-lbl">' + c[1] + '</span>' +
      '<button type="button" class="mob-coin-btn" onclick="adjustCoin(\'' + c[0] + '\',-1)" aria-label="Минус">−</button>' +
      '<input type="number" inputmode="numeric" min="0" id="coin-mob-' + c[0] + '" class="mob-coin-inp" value="' + v + '" oninput="setCoinFromSheet(\'' + c[0] + '\', this.value)">' +
      '<button type="button" class="mob-coin-btn" onclick="adjustCoin(\'' + c[0] + '\',1)" aria-label="Плюс">+</button></div>';
  }).join("") + mobSheetActs([["⇄ Разменять", "openCoinExchange()"]]));
}
function setCoinFromSheet(coinType, val) {
  if (!setCharField("coin-" + coinType, Math.max(0, parseInt(val, 10) || 0))) return;
  updateChar();
  updateCoinTotal();
}
function updateCoinTotal() {
// Авто-конвертация всех монет в золото убрана намеренно: в игре монеты
// не разменять мгновенно (медь в глуши, требование платины и т.п.).
// Кошель показывает только курс обмена (статичная справка + модалка размена).
renderPouches();
renderCoinMob();
}

// Coin rates in CP
var COIN_RATES = { cp: 1, sp: 10, ep: 50, gp: 100, pp: 1000 };
var COIN_NAMES = { cp: "ММ", sp: "СМ", ep: "ЭМ", gp: "ЗМ", pp: "ПМ" };

function openCoinExchange() {
  previewExchange();
  var modal = $("coin-exchange-modal");
  if (modal) modal.classList.add("active");
}
function closeCoinExchange() {
  var modal = $("coin-exchange-modal");
  if (modal) modal.classList.remove("active");
}
function previewExchange() {
  var from = $("exch-from")?.value;
  var to = $("exch-to")?.value;
  var amt = parseInt($("exch-amount")?.value, 10) || 0;
  var preview = $("exch-preview");
  var availEl = $("exch-from-avail");
  if (!from || !to || !preview) return;
  // Show available
  var avail = _coinOf(from);
  if (availEl) availEl.textContent = avail;
  if (from === to) { preview.textContent = "Выберите разные монеты"; preview.className = "coin-exch-preview coin-exch-preview-warn"; return; }
  if (amt <= 0) { preview.textContent = "Введите количество"; preview.className = "coin-exch-preview"; return; }
  var ex = coinExchangeCalc(from, to, amt);
  if (avail < amt) {
    preview.textContent = "⚠️ Недостаточно " + COIN_NAMES[from] + " (есть " + avail + ")";
    preview.className = "coin-exch-preview coin-exch-preview-error";
  } else if (ex.result <= 0) {
    preview.textContent = "Меньше одной " + COIN_NAMES[to];
    preview.className = "coin-exch-preview coin-exch-preview-warn";
  } else if (ex.leftover > 0) {
    preview.textContent = amt + " " + COIN_NAMES[from] + " → " + ex.result + " " + COIN_NAMES[to] + " + " + ex.leftover + " " + COIN_NAMES[from] + " сдача";
    preview.className = "coin-exch-preview coin-exch-preview-warn";
  } else {
    preview.textContent = amt + " " + COIN_NAMES[from] + " → " + ex.result + " " + COIN_NAMES[to];
    preview.className = "coin-exch-preview coin-exch-preview-ok";
  }
}
// AUD-8 (L28): размен считается в медных — целыми, без плавающей точки
function coinExchangeCalc(from, to, amt) {
  var valueCp = amt * COIN_RATES[from];
  var result = Math.floor(valueCp / COIN_RATES[to]);
  return { result: result, leftover: Math.floor((valueCp - result * COIN_RATES[to]) / COIN_RATES[from]) };
}
function confirmExchange() {
  var from = $("exch-from")?.value;
  var to = $("exch-to")?.value;
  var amt = parseInt($("exch-amount")?.value, 10) || 0;
  if (!from || !to || from === to || amt <= 0) { showToast("Проверьте параметры обмена", "warn"); return; }
  var avail = _coinOf(from);
  if (avail < amt) { showToast("Недостаточно " + COIN_NAMES[from], "error"); return; }
  var ex = coinExchangeCalc(from, to, amt);
  var result = ex.result;
  if (result <= 0) { showToast("Нельзя обменять — результат 0", "warn"); return; }
  var leftoverAmt = ex.leftover;
  setCharField("coin-" + from, avail - amt + leftoverAmt);
  setCharField("coin-" + to, _coinOf(to) + result);
  updateChar();
  updateCoinTotal();
  var msg = amt + " " + COIN_NAMES[from] + " → " + result + " " + COIN_NAMES[to];
  if (leftoverAmt > 0) msg += " (сдача: " + leftoverAmt + " " + COIN_NAMES[from] + ")";
  if (window.AppLog) AppLog.action("inventory", "обмен монет: " + msg);
  showToast(msg, "success");
  closeCoinExchange();
}
// ХБП-10б: классы пакетов в <select> — из таблиц редакции (rulesClassNames); встроенные остаются из разметки.
// Класс персонажа, которого в таблицах нет (пакет удалён) или чей пакет выключен, остаётся с пометкой.
function syncClassSelectOptions(char) {
  var sel = $("char-class");
  if (!sel || !sel.options) return;
  var names = rulesClassNames(char), cur = (char ? char.class : sel.value) || "";
  Array.prototype.slice.call(sel.options).forEach(function(o) {
    if (o.dataset.pack && o.value !== cur && names.indexOf(o.value) < 0) sel.removeChild(o);
  });
  var have = {};
  Array.prototype.forEach.call(sel.options, function(o) { have[o.value] = o; });
  names.concat(cur && !have[cur] && names.indexOf(cur) < 0 ? [cur] : []).forEach(function(n) {
    var o = have[n];
    if (!o) { o = new Option(n, n); o.dataset.pack = "1"; sel.appendChild(o); have[n] = o; }
  });
  Array.prototype.forEach.call(sel.options, function(o) {
    if (!o.dataset.pack) return;
    var mark = names.indexOf(o.value) < 0 ? " (пакета нет)" : !classInBooks(o.value, char) ? " (пакет отключён)" : "";
    o.textContent = o.value + mark;
  });
  if (cur && sel.value !== cur && have[cur]) sel.value = cur;
}
function updateSubclassOptions() {
  const classSelect = $("char-class");
  const subclassSelect = $("char-subclass");
  if (!classSelect || !subclassSelect) return;
  syncClassSelectOptions(currentId ? getCurrentChar() : null);
  var _uch = currentId ? getCurrentChar() : null;
  const selectedClass = (_uch && _uch.class) || "";
  const level = Math.max(1, parseInt(_uch && _uch.level, 10) || 1);
  var _ed = edData(_uch);  // E24-7: классовые таблицы по редакции персонажа
  // Классы дополнений: в списке только доступные редакции и книгам персонажа
  Array.prototype.forEach.call(classSelect.options || [], function(o) {
    if (!_ed.CLASS_SOURCE[o.value]) return;
    var off = o.value !== selectedClass && !classInBooks(o.value, _uch);
    o.hidden = off;
    o.disabled = off;
  });
  const unlockLevel = _ed.SUBCLASS_LEVEL[selectedClass] || 3;

  subclassSelect.innerHTML = "";
  subclassSelect.classList.remove("subclass-locked");

  if (!selectedClass || !_ed.SUBCLASSES[selectedClass]) {
    subclassSelect.appendChild(new Option("Сначала выберите класс", ""));
    subclassSelect.disabled = true;
    updateSubclassRecHint();
    return;
  }

  if (level < unlockLevel) {
    // BUILD-FIX-8: подкласс сохраняется в char.subclass (баннер при level-up на 2/3 ур.).
    // Раньше этот блок очищал ch.subclass="" — из-за этого билды теряли подкласс на 1 ур.
    subclassSelect.appendChild(new Option("🔒 Откроется на " + unlockLevel + " уровне", ""));
    subclassSelect.disabled = true;
    subclassSelect.classList.add("subclass-locked");
    updateSubclassRecHint();
    return;
  }

  subclassSelect.disabled = false;
  subclassSelect.appendChild(new Option("Выберите подкласс", ""));
  _ed.SUBCLASSES[selectedClass].forEach(function(subclass) {
    // ED-4: подкласс вне книг персонажа скрыт, уже выбранный остаётся с пометкой.
    var inBooks = subclassInBooks(subclass, _uch);
    if (!inBooks && !(_uch && _uch.subclass === subclass)) return;
    // SUB-0: приписка источника в подписи опции (значение = чистое имя подкласса).
    var src = (typeof subclassSourceShort === "function") ? subclassSourceShort(subclass, _uch) : "";
    var _scCode = _ed.SUBCLASS_SOURCE[subclass];
    var offNote = (typeof _scCode === "string" && _scCode.indexOf("HB:") === 0) ? " · пакет отключён" : " · вне выбранных книг";
    var opt = new Option((src ? subclass + " · " + src : subclass) + (inBooks ? "" : offNote), subclass);
    var full = (typeof subclassSourceFull === "function") ? subclassSourceFull(subclass, _uch) : "";
    if (full) opt.title = full;
    subclassSelect.appendChild(opt);
  });

  if (currentId) {
    var char = getCurrentChar();
    if (char && char.subclass && _ed.SUBCLASSES[selectedClass].indexOf(char.subclass) !== -1) {
      subclassSelect.value = char.subclass;
    }
  }
  updateSubclassRecHint();
}

// BUILD-LVL-6: хинт рекомендованного подкласса билда у <select id=char-subclass>.
// Показывает «💡 совет билда: <подкласс>» (+ «✓ выбран», если уже выбран). Работает и при
// заблокированном дропдауне (подкласс ещё не открыт по уровню) — игрок видит цель заранее.
function updateSubclassRecHint() {
  var el = $("char-subclass-rec");
  if (!el) return;
  var char = currentId ? getCurrentChar() : null;
  var rec = (char && typeof getBuildRecSubclass === "function") ? getBuildRecSubclass(char) : null;
  if (!rec) { el.style.display = "none"; el.innerHTML = ""; return; }
  var cur = (subclassOpen(char) && char.subclass || "").trim();
  var matched = cur && cur === rec;
  var safe = (typeof escapeHtml === "function") ? escapeHtml(rec) : rec;
  el.innerHTML = '<span class="rec-badge">' + dndIcoHtml("bulb", 12) + ' совет билда</span> <span class="rec-text">' + safe + '</span>' +
    (matched ? ' <span class="subclass-rec-ok">✓ выбран</span>' : '');
  el.style.display = "";
}
// Бонусы максимума от черт («Крепкий» — +2 за уровень): сумма за один уровень
function featHpPerLevel(char) {
var sum = 0;
(char.feats || []).forEach(function(f) {
  var def = (typeof getFeatDef === "function") ? getFeatDef(char, f.id) : null;
  (def && def.effects || []).forEach(function(eff) { if (eff.type === "hp_per_level") sum += eff.value; });
});
return sum;
}
// AUD-13 (E11): плоская прибавка к максимуму («Дар стойкости» 2024 — +40)
function featHpFlat(char) {
var sum = 0;
(char.feats || []).forEach(function(f) {
  var def = (typeof getFeatDef === "function") ? getFeatDef(char, f.id) : null;
  (def && def.effects || []).forEach(function(eff) { if (eff.type === "hp_flat") sum += eff.value; });
});
return sum;
}
// AUD-4 (R3): resetManual — кнопка «Пересчитать» сбрасывает ручной максимум
function recalculateHP(resetManual) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const hpMaxEl = $("hp-max");
const hpDiceEl = $("hp-dice");
const hpDiceAvailableEl = $("hp-dice-available");
const level = parseInt(char.level, 10) || 1;
const conMod = getMod(rulesStat(char, "con", parseInt(char.stats.con, 10) || 10));
const className = char.class || "";
if (resetManual === true) char.combat.hpMaxManual = null;
// AUD-4 (R2): одноклассовый — класс и уровень персонажа, мультикласс — char.classes
var hpSrc = (char.classes && char.classes.length > 1) ? char : { classes: [{ class: className, level: level, subclass: char.subclass }], race: char.race, edition: char.edition, combat: char.combat };
// CAST-3: живые бонусы максимума от кастов («Подмога») — поверх авто-расчёта,
// иначе перезагрузка/переключение персонажа молча съедает бонус, а реверт
// при экспирации уводит hpMax НИЖЕ базы. Инвариант: hpMax = авто-база + бонусы.
var castHpBonus = 0;
(char.activeSpellEffects || []).forEach(function(i) { if (i.hpMaxBonus) castHpBonus += i.hpMaxBonus; });
// E24-5: бонусы черт к максимуму («Крепкий» — +2 за уровень) — тоже поверх авто-базы,
// иначе любой пересчёт (смена ТЕЛ, уровень, выдача черты происхождения) стирал их.
var featHpBonus = featHpPerLevel(char) * level + featHpFlat(char);
var manualBase = parseInt(char.combat.hpMaxManual, 10);
var hpBase = manualBase > 0 ? manualBase : rulesMaxHPBase(hpSrc, conMod);
const newMaxHP = hpBase + castHpBonus + featHpBonus;
if (hpMaxEl) hpMaxEl.value = newMaxHP;
// Also update the visible manual field (only if not actively editing it)
const hpMaxManualEl = $("hp-max-manual");
if (hpMaxManualEl && document.activeElement !== hpMaxManualEl) hpMaxManualEl.value = newMaxHP;
var hdLabel = rulesHitDiceLabel(hpSrc);
rulesHitDiceSpentBy(hpSrc);
if (hpDiceEl) hpDiceEl.value = hdLabel;
if (hpDiceAvailableEl) hpDiceAvailableEl.value = (level - (char.combat.hpDiceSpent || 0)) + "/" + level;
var oldMaxHP = parseInt(char.combat.hpMax, 10) || 0;
char.combat.hpMax = newMaxHP;
char.combat.hpDice = hdLabel;
// PLAY-1: максимум вырос (ТЕЛ из ASI, черта) — текущие растут на ту же разницу.
// Пока поле ТЕЛ/уровня в фокусе, промежуточные значения при наборе не в счёт.
var typing = document.activeElement && ["val-con", "char-level", "hp-max-manual"].indexOf(document.activeElement.id) !== -1;
if (!typing && oldMaxHP > 0 && newMaxHP > oldMaxHP && char.combat.hpCurrent > 0) {
char.combat.hpCurrent = Math.min(char.combat.hpCurrent + newMaxHP - oldMaxHP, newMaxHP);
safeSet("hp-current", char.combat.hpCurrent);
}
if (char.combat.hpCurrent > newMaxHP) {
char.combat.hpCurrent = newMaxHP;
safeSet("hp-current", newMaxHP);
}
saveToLocal();
updateStatusBar();
updateHPDisplay();
}

// ЛИСТ-4: истина — персонаж; поля листа и мастера пишут в него отсюда, из полей ничего не читается.
var CHAR_FIELD_GROUPS = {
  "val": function(char, key, v) { char.stats[key] = parseInt(v, 10) || 10; },
  "save-prof": function(char, key, v) {
    // PLAY5-1б: владение от умения класса (Алмазная душа, Скользкий ум) в char.saves не пишется
    if (!rulesClassSaveProf(char, key)) { char.saves = char.saves || {}; char.saves[key] = !!v; }
  },
  "skill-prof": function(char, key, v) { char.skills = char.skills || {}; char.skills[key] = !!v; },
  "coin": function(char, key, v) { char.coins = char.coins || {}; char.coins[key] = parseInt(v, 10) || 0; }
};
var CHAR_FIELDS = {
  "char-name": function(char, v) { char.name = v; },
  "char-level": function(char, v) { char.level = parseInt(v, 10) || 1; },
  "char-exp": function(char, v) { char.exp = parseInt(v, 10) || 0; },
  "char-class": function(char, v) { char.class = v; },
  "char-subclass": function(char, v) { char.subclass = v; },
  "char-race": function(char, v) { char.race = v; },
  "char-gender": function(char, v) { char.gender = v; },
  "char-background": function(char, v) { char.background = v; },
  "char-alignment": function(char, v) { char.alignment = v; },
  "char-deity": function(char, v) { char.deity = v; },
  "char-size": function(char, v) { char.size = v || "Средний"; },
  "char-speed": function(char, v) { char.speed = v; },
  "combat-speed": function(char, v) { char.combat.speed = v; },
  "spell-stat": function(char, v) { if (v) char.spells.stat = v; }
};
/** Записать значение в текущего персонажа по id поля листа; само поле, если оно есть, показывает записанное. */
function setCharField(id, v) {
  var char = currentId ? getCurrentChar() : null;
  if (!char) return false;
  var m = /^(val|save-prof|skill-prof|coin)-(.+)$/.exec(id);
  if (CHAR_FIELDS[id]) CHAR_FIELDS[id](char, v == null ? "" : String(v));
  else if (m) CHAR_FIELD_GROUPS[m[1]](char, m[2], v);
  else return false;
  var el = $(id);
  // поле, в котором печатают, не трогаем: иначе прыгает курсор и пропадает пустое значение
  if (el && el !== document.activeElement) { if (typeof v === "boolean") el.checked = v; else el.value = v; }
  return true;
}
// Цепочки пересчёта после выбора основы — общие для полей листа и мастера.
function onLevelInput(v) {
  setCharField("char-level", v);
  updateChar(); calcStats(); syncSpellSlotsFromClass(); recalculateHP(); updateSubclassOptions(); updateClassFeatures(); updateLockButtonState();
}
function onClassPick(v) {
  var char = currentId ? getCurrentChar() : null, changed = !!char && (char.class || "") !== (v || "");
  setCharField("char-class", v);
  if (changed) _dropForeignSubclass(char, true);
  updateChar(); updateSubclassOptions(); syncSpellSlotsFromClass(); recalculateHP(); autoSelectProficiencies(); updateClassFeatures(); calculateAC(); updateLockButtonState();
  renderClassSkills();
  if (typeof _refreshAccent === "function") _refreshAccent();
}
function onSubclassPick(v) {
  setCharField("char-subclass", v);
  updateChar(); syncSpellSlotsFromClass(); updateClassFeatures(); updateLockButtonState(); updateSubclassRecHint();
  ["renderLanguages", "renderTools", "renderArmorProf", "renderWeaponProf"].forEach(function(f) { if (typeof window[f] === "function") window[f](); });
  calculateAC();
}
function onRacePick(v) {
  setCharField("char-race", v);
  updateChar(); onRaceChange(); updateLockButtonState();
}
function onBackgroundPick(v) {
  var char = currentId ? getCurrentChar() : null, prev = char ? char.background || "" : null;
  setCharField("char-background", v);
  updateChar(); onBackgroundChange(prev); updateLockButtonState();
}
/** Подкласс уже выбирают: у класса есть подклассы и уровень дорос. */
function subclassOpen(char) {
  var ed = edData(char);
  return !!(char && char.class && ed.SUBCLASSES[char.class] && (char.level || 1) >= (ed.SUBCLASS_LEVEL[char.class] || 3));
}
// Подкласс прежнего класса снимается; подкласс, которого нет ни в одной таблице (пакет удалён),
// остаётся у персонажа, пока ему не сменят класс (picked).
function _dropForeignSubclass(char, picked) {
  if (!char.subclass || !subclassOpen(char)) return;
  var all = edData(char).SUBCLASSES;
  if (all[char.class].indexOf(char.subclass) !== -1) return;
  if (picked || Object.keys(all).some(function(cls) { return all[cls].indexOf(char.subclass) !== -1; })) char.subclass = "";
}
/** Владение спасброском: отмеченное или от умения класса. */
function _saveProf(char, key) { return !!(char.saves && char.saves[key]) || !!rulesClassSaveProf(char, key); }

function updateChar() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
char.name = char.name || "";
char.level = parseInt(char.level, 10) || 1;
char.exp = parseInt(char.exp, 10) || 0;
char.class = char.class || "";
_dropForeignSubclass(char);
// Синхронизируем char.classes[0] с основой (только если не мультикласс)
if (typeof migrateToMulticlass === "function") migrateToMulticlass(char);
if (!char.classes || char.classes.length === 0) {
  char.classes = [{class: char.class, level: char.level, subclass: char.subclass, hitDie: edData(char).CLASS_HIT_DICE[char.class] || 8}];
} else if (char.classes.length === 1) {
  // Одноклассовый — первый класс повторяет основу
  char.classes[0].class = char.class;
  char.classes[0].subclass = char.subclass;
  char.classes[0].level = char.level;
  char.classes[0].hitDie = edData(char).CLASS_HIT_DICE[char.class] || 8;
} else {
  // Мультикласс — обновляем только подкласс primary (класс и уровень управляются level-up UI)
  char.classes[0].class = char.class;
  char.classes[0].subclass = char.subclass;
  // Принудительная синхронизация level из суммы
  if (typeof syncClassFields === "function") syncClassFields(char);
}
["race", "gender", "background", "alignment", "deity"].forEach(function(k) { char[k] = char[k] || ""; });
char.size = char.size || "Средний";
char.speed = char.speed || "30 фт";
renderIdentitySummary();
char.combat.ac = parseInt(char.combat.ac, 10) || 10;
_armorSet(char, _armorValue(char));
char.combat.hasShield = !!char.combat.hasShield;
char.combat.hpCurrent = parseInt(char.combat.hpCurrent, 10) || 0;
char.combat.hpTemp = Math.max(0, parseInt(char.combat.hpTemp, 10) || 0);
char.combat.speed = char.combat.speed || "30 фт";
// Языки и инструменты управляются через renderLanguages/renderTools — не переопределяем
if (!char.coins) char.coins = {};
["cp", "sp", "ep", "gp", "pp"].forEach(function(k) { char.coins[k] = parseInt(char.coins[k], 10) || 0; });
calcCoinWeight();
// Заметки/особенности/внешность/магпредметы живут в notesV2.sections
// (управляются notesUpdateSection в app-notes.js) — здесь не дублируются.
calcSpellStats();
const char2 = getCurrentChar();
if (char2) char2.updatedAt = Date.now();
saveToLocalDebounced();
updateHeaderTitle();
updateStatusBar();
updateHPDisplay();
}
function toggleProficiency(type, value, checkbox) {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
if (type === "armor") {
if (!char.proficiencies.armor) char.proficiencies.armor = [];
if (checkbox.checked) {
if (!char.proficiencies.armor.includes(value)) char.proficiencies.armor.push(value);
} else {
const index = char.proficiencies.armor.indexOf(value);
if (index > -1) char.proficiencies.armor.splice(index, 1);
}
} else if (type === "weapon") {
if (!char.proficiencies.weapon) char.proficiencies.weapon = [];
if (checkbox.checked) {
if (!char.proficiencies.weapon.includes(value)) char.proficiencies.weapon.push(value);
} else {
const index = char.proficiencies.weapon.indexOf(value);
if (index > -1) char.proficiencies.weapon.splice(index, 1);
}
}
saveToLocal();
}
function calcStats() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const level = parseInt(char.level, 10) || 1;
const proficiencyBonus = getProficiencyBonus(level);
const profBonusEl = $("proficiency-bonus");
if (profBonusEl) profBonusEl.innerText = "+" + proficiencyBonus;
// UI6-4: зеркало бонуса мастерства — мини-карточка в листе 2024
const profBonusEl2024 = $("proficiency-bonus-2024");
if (profBonusEl2024) profBonusEl2024.innerText = "+" + proficiencyBonus;
const stats = ["str", "dex", "con", "int", "wis", "cha"];
if (!char.stats) char.stats = {};
stats.forEach(function(s) {
const val = parseInt(char.stats[s], 10) || 10;
char.stats[s] = val;
const effVal = rulesStat(char, s, val);
const mod = getMod(effVal);
const modEl = $("mod-" + s);
if (modEl) { modEl.innerText = formatMod(mod); modEl.title = effVal !== val ? "С предметами: " + effVal : ""; }
});
var initBonus = getInitiativeMod(char, level);
const initEl = $("combat-init");
if (initEl) initEl.value = formatMod(initBonus);
if (!char.saves) char.saves = {};
SAVES_DATA.forEach(function(save) {
// PLAY5-1б: владение от умения класса (Алмазная душа, Скользкий ум) — отмечено, в char.saves не пишется
const prof = _saveProf(char, save.key);
if (!rulesClassSaveProf(char, save.key)) char.saves[save.key] = prof;
const checkbox = $("save-prof-" + save.key);
if (checkbox) checkbox.checked = prof;
const bonusEl = $("save-bonus-" + save.key);
if (bonusEl) bonusEl.innerText = formatMod(rulesSaveBonus(char, save.key, level, prof));
const item = $("save-item-" + save.key);
if (item) item.classList.toggle("proficient", prof);
});
if (!char.expertiseSkills) char.expertiseSkills = [];
if (!char.skills) char.skills = {};
skills.forEach(function(skill, index) {
const prof = !!char.skills[index];
var hasExpertise = rulesHasExpertise(char, index);
if (!prof && hasExpertise) {
  char.expertiseSkills.splice(char.expertiseSkills.indexOf(index), 1);
  hasExpertise = false;
}
char.skills[index] = prof;
const checkbox = $("skill-prof-" + index);
if (checkbox) checkbox.checked = prof;
const bonusEl = $("skill-bonus-" + index);
if (bonusEl) bonusEl.innerText = formatMod(rulesSkillBonus(char, index, level, prof));
const expBtn = $("skill-exp-" + index);
if (expBtn) expBtn.classList.toggle("active", hasExpertise);
});
renderCustomSkills(char, level);
let passivePerception = rulesPassivePerception(char, level, !!char.skills[3]);
const passiveEl = $("passive-perception");
if (passiveEl) passiveEl.innerText = passivePerception;
// UI6-4: зеркало пассивной внимательности — футер карточки МУД в листе 2024
const passiveEl2024 = $("passive-perception-2024");
if (passiveEl2024) passiveEl2024.innerText = passivePerception;
calcSpellStats();
// АУД6-1 (D12): updatedAt ставит saveToLocal и только при изменении данных — calcStats идёт и при открытии листа
saveToLocal();
}
function setSpellStat(stat) {
if (sheetLockGuard()) return;
const char = getCurrentChar();
if (!char) return;
char.spells.stat = stat;
// sync hidden select if needed
const sel = $("spell-stat");
if (sel) sel.value = stat;
saveToLocal();
calcSpellStats();
}
function calcSpellStats() {
if (!currentId) return;
const char = getCurrentChar();
if (!char) return;
const level = parseInt(char.level, 10) || 1;
// BUILD-FIX-7: миграция старых en-lowercase значений в ru-uppercase.
// Покрывает сейвы, созданные до фикса applyBuild, плюс случайные несоответствия.
const _statMigrate = { "int":"ИНТ", "wis":"МУД", "cha":"ХАР" };
if (char.spells && _statMigrate[char.spells.stat]) {
char.spells.stat = _statMigrate[char.spells.stat];
const _sel = $("spell-stat"); if (_sel) _sel.value = char.spells.stat;
}
const spellStats = rulesSpellStats(char, level);
const stat = char.spells.stat || spellStats.stat || "";
const statMod = spellStats.mod;
const dc = spellStats.dc;
const attack = spellStats.attack;
safeSet("spell-dc", dc);
safeSet("spell-attack", formatMod(attack));
safeSet("spell-mod", formatMod(statMod));
// Update visual displays
var modEl = $("spell-mod-display");
var dcEl = $("spell-dc-display");
var atkEl = $("spell-attack-display");
if (modEl) modEl.textContent = stat ? formatMod(statMod) : "—";
if (dcEl) dcEl.textContent = stat ? dc : "—";
if (atkEl) atkEl.textContent = stat ? formatMod(attack) : "—";
// AUD-5 (R17): у мультикласса — СЛ и атака по каждому классу-заклинателю
var byClsEl = $("spell-stats-by-class");
if (byClsEl) {
  var byCls = (isMulticlass(char) && typeof rulesSpellStatsByClass === "function") ? rulesSpellStatsByClass(char, level) : [];
  byClsEl.style.display = byCls.length > 1 ? "" : "none";
  byClsEl.textContent = byCls.length > 1 ? byCls.map(function(r) { return r.cls + " (" + r.stat + "): СЛ " + r.dc + " · атака " + formatMod(r.attack); }).join("  ·  ") : "";
  // PLAY7-2 (PT-822): у мультикласса с разными характеристиками — только строка по классам, без пустых «—»
  var _scCard = $("spell-stat-card");
  if (_scCard) [".sc-stat-selector", ".sc-stats-row"].forEach(function(q) { var e = _scCard.querySelector(q); if (e) e.style.display = (!stat && byCls.length > 1) ? "none" : ""; });
}
// Highlight active stat button
var _scMap = { int: "ИНТ", wis: "МУД", cha: "ХАР" };
["int","wis","cha"].forEach(function(s) {
  var btn = $("sc-btn-" + s);
  if (!btn) return;
  btn.classList.toggle("active", stat === _scMap[s]);
  btn.setAttribute("aria-pressed", stat === _scMap[s] ? "true" : "false");
});
char.spells.dc = dc;
char.spells.attack = attack;
char.spells.mod = statMod;
_toggleNonCasterCards(char, stat);
saveToLocal();
}

// PLAY-3 (PT-010): у героя без магии (нет характеристики, ячеек и заклинаний)
// вместо пустых карточек «—» — пояснение; кнопка в нём возвращает карточки.
var _spellCardsForced = null;
function _toggleNonCasterCards(char, stat) {
var sp = char.spells || {};
var hasSlots = (sp.pactSlots || 0) > 0;
for (var i = 1; i <= 9 && !hasSlots; i++) if ((sp.slots && sp.slots[i]) > 0) hasSlots = true;
var nonCaster = !stat && !hasSlots && !(sp.mySpells && sp.mySpells.length) && _spellCardsForced !== char.id;
var note = $("spells-noncaster-note");
if (note) note.hidden = !nonCaster;
["spell-stat-card", "spell-slots-card"].forEach(function(id) {
  var el = $(id); if (el) el.style.display = nonCaster ? "none" : "";
});
}
function showSpellCasterCards() {
_spellCardsForced = currentId;
calcSpellStats();
}

// ============================================
// РАСА: отображение бонусов
// ============================================
function onRaceChange() {
  var displayEl = $("race-bonus-display");
  var _rch = currentId ? getCurrentChar() : null;
  if (!_rch) { if (displayEl) displayEl.style.display = "none"; return; }
  var race = _rch.race || "";
  var _rtbl = (typeof edData === "function") ? edData(_rch).RACE_DATA : ((typeof RACE_DATA !== "undefined") ? RACE_DATA : {});
  var data = _rtbl[race];
  var is24 = !!(_rch && _rch.edition === "2024");
  var raceChanged = false;

  // === Применяем расовые бонусы к характеристикам ===
  // Делаем это только когда раса реально сменилась (или при миграции
  // старого персонажа без поля appliedRace). На обычной загрузке
  // appliedRace === race, поэтому бонусы не применяются повторно.
  if (currentId) {
    var charApply = getCurrentChar();
    if (charApply) {
      var appliedRace = charApply.appliedRace;
      if (appliedRace !== race) {
        raceChanged = true;
        // 1) Откатываем ранее применённые расовые бонусы
        var prev = charApply.appliedRaceBonus || {};
        Object.keys(prev).forEach(function(k) {
          charApply.stats[k] = Math.max(1, (charApply.stats[k] || 10) - prev[k]);
        });
        // 2) Если меняем расу с Полуэльфа — откатываем его +1/+1 выбор
        if (edData(charApply).RACE_STAT_PICKS[appliedRace] && Array.isArray(charApply.raceStatChoice) && charApply.raceStatChoice.length) {
          charApply.raceStatChoice.forEach(function(k) {
            charApply.stats[k] = Math.max(1, (charApply.stats[k] || 10) - 1);
          });
          charApply.raceStatChoice = [];
        }
        if (charApply.raceFlexStats && Object.keys(charApply.raceFlexStats).length) _raceFlexApply(charApply, {});
        charApply.raceVariableTrait = "";
        if (Array.isArray(charApply.raceSkillChoice) && charApply.raceSkillChoice.length) {
          charApply.raceSkillChoice.forEach(function(n) { _raceSkillSet(charApply, n, false); });
          charApply.raceSkillChoice = [];
        }
        if (charApply.edition !== "2024") {
          var oldFx = edData(charApply).RACE_FIXED_SKILLS[appliedRace], newFx = edData(charApply).RACE_FIXED_SKILLS[race];
          if (oldFx && oldFx !== newFx && !_skillTakenElsewhere(charApply, oldFx, "race")) _raceSkillSet(charApply, oldFx, false);
          if (newFx) _raceSkillSet(charApply, newFx, true);
        }
        // 3) Применяем бонусы новой расы
        var applied = {};
        if (data && data.stats) {
          Object.keys(data.stats).forEach(function(k) {
            var v = data.stats[k];
            charApply.stats[k] = Math.max(1, Math.min(30, (charApply.stats[k] || 10) + v));
            applied[k] = v;
          });
        }
        charApply.appliedRaceBonus = applied;
        charApply.appliedRace = race;
        // 4) Синхронизируем поля ввода и дисплеи модификаторов
        ["str","dex","con","int","wis","cha"].forEach(function(k) {
          safeSet("val-" + k, charApply.stats[k]);
          if (typeof updateStatDisplay === "function") updateStatDisplay(k);
        });
        if (typeof calcStats === "function") calcStats();
        if (typeof recalculateHP === "function") recalculateHP();
        if (typeof calculateAC === "function") calculateAC();
      }
    }
  }
  // === /применение расовых бонусов ===

  if (!data) { if (displayEl) displayEl.style.display = "none"; return; }
  var eff = is24 ? _speciesEffective(_rch, data) : data;
  if (!displayEl) { /* сводки расы на экране нет */ }
  else if (is24) {
    displayEl.innerHTML = _renderSpeciesBar(race, data, eff);
  } else {
  var statNames = {str:"СИЛ",dex:"ЛОВ",con:"ТЕЛ",int:"ИНТ",wis:"МУД",cha:"ХАР"};
  var bonuses = Object.keys(data.stats || {}).map(function(k) {
    var v = data.stats[k];
    return '<span class="race-bonus-badge">' + (v > 0 ? "+" : "") + v + " " + statNames[k] + '</span>';
  }).join("");
  var speedBadge = data.speed !== 30
    ? '<span class="race-bonus-badge race-speed">' + data.speed + ' фт</span>'
    : '<span class="race-bonus-badge race-speed">30\u00a0фт</span>';
  displayEl.innerHTML =
    '<span class="race-bonus-label">' + dndIcoHtml("zap", 12) + ' ' + escapeHtml(race) + ':</span>' + bonuses + speedBadge +
    '<span class="race-bonus-traits">' + escapeHtml(data.traits) + '</span>';
  }
  if (displayEl) displayEl.style.display = "flex";

  // Обновляем ОБА поля скорости — только когда скорость расы сменилась: своё число переживает загрузку
  var speedChar = currentId ? getCurrentChar() : null;
  var speedKeep = !!(speedChar && !raceChanged && speedChar.appliedSpeed === eff.speed && speedChar.combat.speed);
  var speedVal = speedKeep ? speedChar.combat.speed : eff.speed + " фт";
  var charSpeedEl  = $("char-speed");
  var combatSpeedEl = $("combat-speed");
  if (charSpeedEl)   charSpeedEl.value  = speedVal;
  if (combatSpeedEl) combatSpeedEl.value = speedVal;

  if (currentId) {
    var char = getCurrentChar();
    if (char) {
      char.speed        = speedVal;
      char.combat.speed = speedVal;
      char.appliedSpeed = eff.speed;
      // E24-4: фиксированный размер вида (у аасимара/человека/тифлинга выбор — не трогаем)
      if (is24 && typeof data.size === "string" && (raceChanged || char.appliedSize !== data.size)) {
        char.appliedSize = data.size; // как appliedSpeed: свой размер переживает загрузку
        char.size = data.size;
        safeSet("char-size", data.size);
      }
      if (raceChanged) {
        if (is24) char.speciesChoices = {};
        // Очистить расовый выбор языков и инструментов — раса сменилась
        if (char.proficiencies && char.proficiencies.languageChoices) {
          char.proficiencies.languageChoices.race = [];
        }
        if (char.proficiencies && char.proficiencies.toolChoices) {
          Object.keys(char.proficiencies.toolChoices).forEach(function(k) {
            if (k.indexOf("race_") === 0) delete char.proficiencies.toolChoices[k];
          });
        }
        // заклинания прежнего вида снимаем сразу, не дожидаясь фиксации основы
        if (is24) syncSpeciesSpells(char);
      }
      saveToLocal();
    }
  }
  if (typeof renderRaceExtras === "function") renderRaceExtras();
  if (typeof renderLanguages === "function") renderLanguages();
  if (typeof renderTools === "function") renderTools();
  if (typeof renderArmorProf === "function") renderArmorProf();
  if (typeof renderWeaponProf === "function") renderWeaponProf();
  if (typeof calculateAC === "function") calculateAC();
}

// ============================================
// E24-4: ВИДЫ 2024 — селект, панель, выборы, заклинания вида
// ============================================
var _raceSelect2014Html = null;

// ED-4: «Дополнения» персонажа — чипы книг; PHB всегда, под замком основы не меняются.
function renderBooksRow() {
  var box = $("char-books");
  var char = currentId ? getCurrentChar() : null;
  if (!box || !char) return;
  var locked = !!char.basicLocked;
  // DOP-3: только книги с контентом и включённые на экране «Книги и дополнения».
  var codes = booksWithContent().filter(bookGloballyOn);
  if (typeof packBookCodes === "function") codes = codes.concat(packBookCodes(char));  // ХБП-2
  // На зафиксированной основе — только подключённые книги, без выключенных.
  var shown = locked ? codes.filter(function(c) { return charHasBook(char, c); }) : codes;
  box.innerHTML = shown.map(function(code) {
    var lbl = SOURCE_LABELS[code] || { short: code, full: code };
    return '<button type="button" class="book-btn chip' + (charHasBook(char, code) ? ' active' : '') + '"' +
      (locked ? ' disabled' : '') + ' title="' + escapeHtml(lbl.full) + '" onclick="toggleCharBook(\'' + code + '\')">' +
      escapeHtml(lbl.short) + '</button>';
  }).join("");
  var mob = $("char-books-mob");
  if (mob) {
    var on = codes.filter(function(c) { return c !== "PHB" && c !== "PH24" && charHasBook(char, c); });
    mob.disabled = locked;
    mob.textContent = locked
      ? "Книги · " + ["PHB"].concat(on.map(function(c) { return (SOURCE_LABELS[c] || { short: c }).short; })).join(", ")
      : "Книги · PHB" + (on.length ? " + " + on.length : "") + " →";
  }
  var col = box.closest && box.closest(".col");
  if (col) { col.classList.toggle("basic-field-locked", locked); col.style.display = codes.length ? "" : "none"; }
}
// MOB-2: общая шторка коротких меню листа (#mob-sheet; на ≤767 .modal выезжает снизу).
function openMobSheet(title, html) {
  var t = $("mob-sheet-title"), list = $("mob-sheet-list");
  if (!list) return;
  if (t) t.textContent = title;
  list.innerHTML = html;
  openModal("mob-sheet");
}
function closeMobSheet() { closeModal("mob-sheet"); }
// items: [[подпись, вызов], ...] → строки-действия, шторка закрывается до вызова.
function mobSheetActs(items) {
  return items.map(function(it) {
    return '<button type="button" class="mob-sheet-row list-row" onclick="closeMobSheet();' + it[1] + '">' + escapeHtml(it[0]) + '</button>';
  }).join("");
}
function openBooksSheet() {
  var char = currentId ? getCurrentChar() : null;
  if (!char || char.basicLocked) return;
  var codes = booksWithContent().filter(bookGloballyOn).filter(function(c) { return c !== "PHB" && c !== "PH24"; });
  if (typeof packBookCodes === "function") codes = codes.concat(packBookCodes(char));  // ХБП-2
  openMobSheet("Книги персонажа", codes.map(function(code) {
    var lbl = SOURCE_LABELS[code] || { short: code, full: code };
    return '<label class="mob-sheet-row list-row mob-sheet-check"><input type="checkbox"' + (charHasBook(char, code) ? ' checked' : '') +
      ' onchange="toggleCharBook(\'' + code + '\')"><span>' + escapeHtml(lbl.full) + '</span></label>';
  }).join(""));
}
function toggleCharBook(code) {
  var char = currentId ? getCurrentChar() : null;
  if (!char || char.basicLocked) return;
  // ХБП-2: пакеты включены по умолчанию — у персонажа хранится список выключенных
  var key = code.indexOf("HB:") === 0 ? "packsOff" : "books";
  if (!Array.isArray(char[key])) char[key] = key === "books" ? BOOK_CODES.slice() : [];
  var i = char[key].indexOf(code);
  if (i === -1) char[key].push(code); else char[key].splice(i, 1);
  updateSubclassOptions();
  populateRaceSelect(char);
  safeSet("char-race", char.race);
  populateBackgroundSelect(char);
  safeSet("char-background", char.background);
  renderBooksRow();
  if (typeof updateChar === "function") updateChar();
}

// Селект расы: для 2024-персонажа — 10 видов из edData(char).RACE_DATA, для 2014 —
// исходная разметка index.html (кэшируется при первом вызове).
function populateRaceSelect(char) {
  var sel = $("char-race");
  if (!sel) return;
  if (_raceSelect2014Html === null) _raceSelect2014Html = sel.innerHTML;
  var is24 = !!(char && char.edition === "2024" && typeof edData === "function");
  if (!is24) {
    if (sel.dataset.edition === "2024" || sel.dataset.books) { sel.innerHTML = _raceSelect2014Html; delete sel.dataset.edition; delete sel.dataset.books; }
    // ED-4: раса вне книг персонажа скрыта, уже выбранная остаётся с пометкой.
    Array.prototype.slice.call(sel.options || []).forEach(function(o) {
      var d = o.value && RACE_DATA[o.value];
      if (!d || charHasBook(char, d.source)) return;
      sel.dataset.books = "1";
      if (char && char.race === o.value) o.textContent += " · вне выбранных книг";
      else o.remove();
    });
    Array.prototype.slice.call(sel.querySelectorAll("optgroup")).forEach(function(g) { if (!g.children.length) g.remove(); });
    var po = _packRaceOptions(char, edData(char).RACE_DATA || {});
    if (po.length) {
      var grp = document.createElement("optgroup");
      grp.label = "📦 Хоумбрю";
      po.forEach(function(x) { grp.appendChild(new Option(x.name + x.mark, x.name)); });
      sel.appendChild(grp);
      sel.dataset.books = "1";
    }
    return;
  }
  var tbl = edData(char).RACE_DATA || {};
  var html = '<option value="">Выберите вид</option>';
  var marks = {};
  _packRaceOptions(char, tbl).forEach(function(x) { marks[x.name] = x.mark; });
  Object.keys(tbl).concat(char.race && !(char.race in tbl) ? [char.race] : []).forEach(function(name) {
    var src = tbl[name] && tbl[name].source;
    if (typeof src === "string" && src.indexOf("HB:") === 0 && !(name in marks)) return;
    if (!tbl[name]) { html += '<option value="' + escapeHtml(name) + '">' + escapeHtml(name + (marks[name] || "")) + '</option>'; return; }
    var d = tbl[name];
    var hint = [];
    if (Array.isArray(d.size)) hint.push(d.size.join("/"));
    else if (d.size && d.size !== "Средний") hint.push(d.size);
    if (d.speed && d.speed !== 30) hint.push(d.speed + " фт");
    html += '<option value="' + escapeHtml(name) + '">' + escapeHtml(name + (marks[name] || "")) + (hint.length ? " (" + escapeHtml(hint.join(", ")) + ")" : "") + '</option>';
  });
  sel.innerHTML = html;
  sel.dataset.edition = "2024";
}
// ХБП-13б: расы пакетов из таблиц редакции. Выключенный пакет прячет расу, уже выбранная остаётся
// с пометкой; выбранная раса, которой нет в таблицах (пакет удалён), — «(пакета нет)».
function _packRaceOptions(char, tbl) {
  var cur = (char && char.race) || "", out = [];
  Object.keys(tbl).forEach(function(name) {
    var src = tbl[name] && tbl[name].source;
    if (typeof src !== "string" || (src !== "HB" && src.indexOf("HB:") !== 0)) return;
    var on = src === "HB" || charHasBook(char, src);  // ХБП-13в: своя раса персонажа видна всегда
    if (on || name === cur) out.push({ name: name, mark: on ? "" : " (пакет отключён)" });
  });
  if (cur && !(cur in tbl)) out.push({ name: cur, mark: char && Array.isArray(char.packs) && char.packs.length ? " (пакета нет)" : "" });
  return out;
}

// Скорость и тёмное зрение вида с учётом выбранной опции (лесной эльф 35 фт, дроу 120 фт).
function _speciesEffective(char, data) {
  var out = { speed: data.speed, darkvision: data.darkvision || 0 };
  var picks = (char && char.speciesChoices) || {};
  (data.choices || []).forEach(function(ch) {
    if (ch.type !== "single") return;
    var opt = (ch.options || []).find(function(o) { return o.id === picks[ch.id]; });
    if (!opt) return;
    if (opt.speed) out.speed = opt.speed;
    if (opt.darkvision) out.darkvision = opt.darkvision;
  });
  return out;
}

function _renderSpeciesBar(race, data, eff) {
  var sizeTxt = Array.isArray(data.size) ? data.size.join(" или ") : (data.size || "Средний");
  var badges = '<span class="race-bonus-badge">' + escapeHtml(sizeTxt) + '</span>' +
    '<span class="race-bonus-badge race-speed">' + eff.speed + ' фт</span>' +
    (eff.darkvision ? '<span class="race-bonus-badge race-speed">Тёмное зрение ' + eff.darkvision + ' фт</span>' : '');
  // СОЗД-6: у данных 2014 (фолбэк, пока data-2024 не загружен) traits — строка, а не массив
  var traits = Array.isArray(data.traits) ? data.traits.map(function(t) {
    return '<div class="race-trait-row"><span class="race-trait-name">' + escapeHtml(t.name) + '</span> — ' + escapeHtml(t.desc) + '</div>';
  }).join("") : (data.traits ? '<div class="race-trait-row">' + escapeHtml(String(data.traits)) + '</div>' : "");
  return '<span class="race-bonus-label">' + dndIcoHtml("zap", 12) + ' ' + escapeHtml(race) + ':</span>' + badges +
    '<div class="race-bonus-traits">' + traits + '</div>';
}

var SPECIES_STAT_SHORT = { int: "ИНТ", wis: "МУД", cha: "ХАР" };

function _speciesChoiceOptions(ch) {
  if (ch.type === "stat") {
    return (ch.keys || []).map(function(k) { return { id: k, name: SPECIES_STAT_SHORT[k] || k }; });
  }
  return ch.options || [];
}

function toggleSpeciesChoice(choiceId, optId) {
  if (!currentId) return;
  if (sheetLockGuard()) return;
  var char = getCurrentChar();
  if (!char) return;
  if (!char.speciesChoices) char.speciesChoices = {};
  char.speciesChoices[choiceId] = (char.speciesChoices[choiceId] === optId) ? "" : optId;
  saveToLocal();
  // onRaceChange пересчитает скорость/тёмное зрение и вызовет renderRaceExtras → syncSpeciesSpells
  onRaceChange();
}

// Заклинания вида (базовые + от выбранной опции) в гримуаре: добавляются копией записи
// PH24 с меткой grantedBy, снимаются при смене вида/опции, растут с уровнем (minLevel).
function syncSpeciesSpells(char) {
  if (!char || char.edition !== "2024" || typeof edData !== "function" || typeof SPELL_DATABASE === "undefined") return false;
  if (typeof EDITION_DATA === "undefined" || !EDITION_DATA["2024"]) return false; // АУД4-3 (R4): до загрузки data-2024 виды неизвестны
  if (!char.spells) return false;
  if (!Array.isArray(char.spells.mySpells)) char.spells.mySpells = [];
  var data = edData(char).RACE_DATA[char.race];
  var want = [];
  if (data) {
    var picks = char.speciesChoices || {};
    var lists = [data.spells || []];
    (data.choices || []).forEach(function(ch) {
      var opt = (ch.options || []).find(function(o) { return o.id === picks[ch.id]; });
      if (opt && opt.spells) lists.push(opt.spells);
    });
    lists.forEach(function(arr) {
      arr.forEach(function(sp) {
        if ((sp.minLevel || 1) <= (char.level || 1)) want.push(sp.name);
      });
    });
  }
  var label = "Вид · " + (char.race || "");
  var changed = false;
  var before = char.spells.mySpells.length;
  char.spells.mySpells = char.spells.mySpells.filter(function(s) {
    return !s.grantedBy || String(s.grantedBy).indexOf("Вид · ") !== 0 || (s.grantedBy === label && want.indexOf(s.name) !== -1);
  });
  if (char.spells.mySpells.length !== before) changed = true;
  want.forEach(function(name) {
    if (char.spells.mySpells.some(function(s) { return s.name === name; })) return;
    var src = SPELL_DATABASE.find(function(s) { return s.name === name && s.source === "PH24"; }) ||
              SPELL_DATABASE.find(function(s) { return s.name === name; });
    if (!src) return;
    var copy = Object.assign({}, src, { grantedBy: label });
    char.spells.mySpells.push(copy);
    changed = true;
  });
  if (changed) {
    if (typeof saveToLocal === "function") saveToLocal();
    if (typeof renderMySpells === "function") renderMySpells();
  }
  return changed;
}

// ============================================
// FEAT-2: генератор случайных имён по расе
// ============================================
function rollRandomName() {
  var char = currentId ? getCurrentChar() : null;
  if (!char) return;
  var race = char.race || "";
  var group = (typeof RACE_NAME_GROUP !== "undefined" && RACE_NAME_GROUP[race]) || "human";
  var pools = (typeof RACE_NAME_POOLS !== "undefined") && RACE_NAME_POOLS[group];
  if (!pools || !pools.first || !pools.first.length) return;
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function build() {
    var n = pick(pools.first);
    if (pools.last && pools.last.length) n += " " + pick(pools.last);
    return n;
  }
  var prev = (char.name || "").trim();
  var name = build();
  // Не повторять предыдущее имя при повторном клике (если пул позволяет)
  var guard = 0;
  while (name === prev && guard < 12) { name = build(); guard++; }
  setCharField("char-name", name);
  if (typeof updateChar === "function") updateChar();
  if (typeof updateLockButtonState === "function") updateLockButtonState();
  if (typeof showToast === "function") showToast("🎲 " + name, "success");
}

function _raceSkillAllowance(char, race) {
  if (!char) return 0;
  if (char.edition === "2024") {
    var sp24 = (typeof edData === "function") && edData(char).RACE_DATA && edData(char).RACE_DATA[race];
    return (sp24 && sp24.skillPicks) || 0;
  }
  if (RACE_VARIABLE_TRAIT[race]) return char.raceVariableTrait === "skill" ? 1 : 0;
  return edData(char).RACE_SKILL_PICKS[race] || 0;
}

function _raceFlexCount(m) {
  var c = { two: 0, one: 0 };
  Object.keys(m || {}).forEach(function(k) { if (m[k] === 2) c.two++; else if (m[k] === 1) c.one++; });
  return c;
}
// done=false — частичный выбор, укладывающийся в один из шаблонов; done=true — шаблон заполнен
function _raceFlexFits(m, modes, done) {
  var c = _raceFlexCount(m);
  return (modes || []).some(function(p) {
    var t = (p.match(/2/g) || []).length, o = (p.match(/1/g) || []).length;
    return done ? (c.two === t && c.one === o) : (c.two <= t && c.one <= o);
  });
}
function _raceFlexApply(char, next) {
  var cur = char.raceFlexStats || {};
  ["str","dex","con","int","wis","cha"].forEach(function(k) {
    var d = (next[k] || 0) - (cur[k] || 0);
    if (d) char.stats[k] = Math.max(1, Math.min(30, (char.stats[k] || 10) + d));
  });
  char.raceFlexStats = next;
}

// Перерисовка панели выборов без потери фокуса: кнопка с тем же onclick снова в фокусе
function _setExtrasHtml(panel, html) {
  var a = document.activeElement;
  var key = (a && panel.contains(a)) ? a.getAttribute("onclick") : null;
  panel.innerHTML = html;
  if (!key) return;
  var btns = panel.querySelectorAll("button");
  for (var i = 0; i < btns.length; i++) if (btns[i].getAttribute("onclick") === key) { btns[i].focus(); return; }
}

/** Панель выборов. Её рендер ещё и приводит в порядок данные персонажа, поэтому без места на странице он работает вхолостую, а не пропускается. */
function panelNode(id) { return $(id) || document.createElement("div"); }
function renderRaceExtras() {
  scheduleCreationTodo();
  var panel = panelNode("race-extras-panel");
  if (!currentId) { panel.style.display = "none"; return; }
  var char = getCurrentChar();
  if (!char) { panel.style.display = "none"; return; }
  var race = char.race || "";
  // Расовые выборы открываются только после фиксации основы — до неё только подсказка, что они будут
  if (!char.basicLocked) {
    var pending = [];
    if ((char.edition === "2024" ? RACE_BONUS_FEATS_2024 : edData(char).RACE_BONUS_FEATS)[race]) pending.push("расовая черта");
    if (edData(char).RACE_STAT_PICKS[race] && char.edition !== "2024") pending.push("+1 к\u00a0двум характеристикам");
    if (edData(char).RACE_FLEX_STATS[race] && char.edition !== "2024") pending.push("характеристики на\u00a0выбор");
    if (RACE_VARIABLE_TRAIT[race] && char.edition !== "2024") pending.push("тёмное зрение или\u00a0навык");
    if (edData(char).RACE_SKILL_PICKS[race] && char.edition !== "2024") pending.push(edData(char).RACE_SKILL_PICKS[race] > 1 ? "навыки на\u00a0выбор" : "навык на\u00a0выбор");
    var rl0 = (typeof edData === "function") && edData(char).RACE_LANGUAGES && edData(char).RACE_LANGUAGES[race];
    if (rl0 && rl0.choice > 0) pending.push(char.edition === "2024" ? "языки персонажа (" + rl0.choice + " на выбор, не от вида)" : rl0.choice > 1 ? rl0.choice + " языка на\u00a0выбор" : "язык на\u00a0выбор");
    if (char.edition === "2024" && typeof edData === "function") {
      var sp0 = edData(char).RACE_DATA[race];
      if (sp0 && Array.isArray(sp0.choices)) sp0.choices.forEach(function(ch) { pending.push(ch.name.toLowerCase()); });
    }
    if (pending.length) {
      panel.innerHTML = '<div class="race-extras-hint">' + dndIcoHtml("lock", 13) + ' ' + escapeHtml(race) + ': ' +
        escapeHtml(pending.join(", ")) + ' — выбор появится здесь после «Сохранить и\u00a0зафиксировать основу».</div>';
      panel.style.display = "flex";
    } else { panel.style.display = "none"; panel.innerHTML = ""; }
    return;
  }
  var html = "";

  // Человек (вариант), в 2024 — человек: 1 расовая черта
  var featAllowance = (char.edition === "2024" ? RACE_BONUS_FEATS_2024 : edData(char).RACE_BONUS_FEATS)[race] || 0;
  if (featAllowance > 0) {
    if (!Array.isArray(char.raceFeats)) char.raceFeats = [];
    var taken = char.raceFeats.length;
    var remaining = featAllowance - taken;
    html += '<div class="race-extras-title">' + dndIcoHtml("target", 14) + ' Расовая черта (' + escapeHtml(race) + ')</div>';
    var takenList = char.raceFeats.map(function(f, i) {
      return '<span class="race-bonus-badge">' + escapeHtml(f.name) +
        ' <button type="button" class="race-bonus-x" onclick="removeRaceFeat(' + i + ')" title="Убрать" aria-label="Убрать">✕</button></span>';
    }).join("");
    html += '<div class="race-extras-row">' + takenList +
      (remaining > 0
        ? '<button class="btn btn-text btn-sm race-extras-btn" onclick="openRaceFeatModal()">+ Выбрать черту</button>'
        : '<span class="btn btn-text btn-sm race-extras-btn done">' + dndIcoHtml("check", 13) + ' Черта получена</span>') +
      '</div>';
    if (remaining > 0) html += '<div class="race-extras-warn">Расовая черта не\u00a0выбрана — нажмите «+ Выбрать черту».</div>';
  }

  // Полуэльф: +1 к двум характеристикам (кроме ХАР); Человек (вариант): +1 к двум любым
  if (edData(char).RACE_STAT_PICKS[race] && char.edition !== "2024") {
    if (!Array.isArray(char.raceStatChoice)) char.raceStatChoice = [];
    var statLabels = {str:"СИЛ",dex:"ЛОВ",con:"ТЕЛ",int:"ИНТ",wis:"МУД",cha:"ХАР"};
    var chosen = char.raceStatChoice;
    html += '<div class="race-extras-title">' + dndIcoHtml("trend", 14) + ' ' + escapeHtml(race) + ': +1 к\u00a0двум характеристикам' + (race.indexOf("Полуэльф") === 0 ? ' (кроме ХАР)' : '') + '</div>';
    html += '<div class="race-extras-row">';
    var stHide = _pickHide("racestat", chosen.length >= 2);
    edData(char).RACE_STAT_PICKS[race].forEach(function(k) {
      var sel = chosen.indexOf(k) !== -1;
      if (stHide && !sel) return;
      html += '<button type="button" class="race-extras-stat-pick' + (sel ? " selected" : "") +
        '" onclick="toggleHalfElfStat(\'' + k + '\')">' + statLabels[k] + '</button>';
    });
    if (stHide) html += _pickExpandBtn("racestat");
    html += '<span style="margin-left:auto;color:var(--text-dim);font-size:var(--fs-14);">' +
      'Выбрано: ' + chosen.length + '/2</span>';
    html += '</div>';
  }

  // DOP-2: гибкое происхождение — +2/+1 или +1/+1/+1 (VRGR), +2 к одной (Своё происхождение)
  var flexModes = char.edition !== "2024" ? edData(char).RACE_FLEX_STATS[race] : null;
  if (flexModes) {
    var flex = char.raceFlexStats || {};
    var fLabels = {str:"СИЛ",dex:"ЛОВ",con:"ТЕЛ",int:"ИНТ",wis:"МУД",cha:"ХАР"};
    var hasOne = flexModes.some(function(p) { return p.indexOf("1") !== -1; });
    var hasTwo = flexModes.some(function(p) { return p.indexOf("2") !== -1; });
    var fixedSt = (edData(char).RACE_DATA[race] && edData(char).RACE_DATA[race].stats) || {};
    html += '<div class="race-extras-title">' + dndIcoHtml("trend", 14) + ' ' + escapeHtml(race) + ': ' +
      (!hasTwo ? '+1 к\u00a0одной другой характеристике' : hasOne ? '+2 к\u00a0одной характеристике и\u00a0+1 к\u00a0другой или\u00a0+1 к\u00a0трём разным' : '+2 к\u00a0одной характеристике') + '</div>';
    [2, 1].forEach(function(v) {
      if (v === 1 && !hasOne) return;
      if (v === 2 && !hasTwo) return;
      html += '<div class="race-extras-row"><span style="min-width:2em;color:var(--text-dim);">+' + v + '</span>';
      Object.keys(fLabels).forEach(function(k) {
        if (fixedSt[k]) return;
        html += '<button type="button" class="race-extras-stat-pick' + (flex[k] === v ? " selected" : "") +
          '" onclick="toggleRaceFlexStat(\'' + k + '\',' + v + ')">' + fLabels[k] + '</button>';
      });
      html += '</div>';
    });
    if (!_raceFlexFits(flex, flexModes, true)) html += '<div class="race-extras-warn">Прибавки к\u00a0характеристикам не\u00a0выбраны полностью.</div>';
  }
  if (RACE_VARIABLE_TRAIT[race] && char.edition !== "2024") {
    var vt = char.raceVariableTrait || "";
    html += '<div class="race-extras-title">' + dndIcoHtml("target", 14) + ' ' + escapeHtml(race) + ': выборочная особенность</div>';
    html += '<div class="race-extras-row">' +
      '<button type="button" class="race-extras-stat-pick' + (vt === "darkvision" ? " selected" : "") + '" onclick="setRaceVariableTrait(\'darkvision\')">Тёмное зрение 60\u00a0фт</button>' +
      '<button type="button" class="race-extras-stat-pick' + (vt === "skill" ? " selected" : "") + '" onclick="setRaceVariableTrait(\'skill\')">Владение навыком</button>' +
      '</div>';
    if (!vt) html += '<div class="race-extras-warn">Выборочная особенность не\u00a0выбрана.</div>';
  }

  // FB-3: Человек (вариант) — владение 1 навыком на выбор, Полуэльф — 2
  var skillAllowance = _raceSkillAllowance(char, race);
  if (skillAllowance > 0) {
    if (!Array.isArray(char.raceSkillChoice)) char.raceSkillChoice = [];
    var skChosen = char.raceSkillChoice;
    html += '<div class="race-extras-title">' + dndIcoHtml("target", 14) + ' ' + escapeHtml(race) + ': ' +
      (skillAllowance > 1 ? 'владение ' + skillAllowance + ' навыками на\u00a0выбор' : 'владение навыком на\u00a0выбор') + '</div>';
    html += '<div class="race-extras-row">';
    var skHide = _pickHide("race", skChosen.length >= skillAllowance);
    _skillsByName(char).forEach(function(s) {
      var si = s.si;
      if (edData(char).RACE_SKILL_FROM[race] && edData(char).RACE_SKILL_FROM[race].indexOf(s.name) === -1) return;
      var sel = skChosen.indexOf(s.name) !== -1;
      if (skHide && !sel) return;
      var busy = !sel && _skillTakenElsewhere(char, s.name, "race");
      html += '<button type="button" class="race-extras-stat-pick' + (sel ? " selected" : "") + '"' +
        (busy ? ' disabled title="Уже есть от\u00a0класса или\u00a0предыстории"' : '') +
        ' onclick="toggleRaceSkill(' + si + ')">' + escapeHtml(s.name) + '</button>';
    });
    if (skHide) html += _pickExpandBtn("race");
    html += '<span style="margin-left:auto;color:var(--text-dim);font-size:var(--fs-14);">' +
      'Выбрано: ' + skChosen.length + '/' + skillAllowance + '</span>';
    html += '</div>';
    if (skChosen.length < skillAllowance) html += '<div class="race-extras-warn">Расовый навык не\u00a0выбран — отметьте его в\u00a0списке выше.</div>';
  }

  // FB-4: язык расы на выбор — сам выбор в блоке «Языки»
  var rl = (typeof edData === "function") && edData(char).RACE_LANGUAGES && edData(char).RACE_LANGUAGES[race];
  if (rl && rl.choice > 0) {
    var lnPicks = ((char.proficiencies && char.proficiencies.languageChoices && char.proficiencies.languageChoices.race) || []).slice(0, rl.choice);
    html += '<div class="race-extras-title">' + dndIcoHtml("scroll", 14) + ' ' + (char.edition === "2024" ? 'Языки персонажа: ' : escapeHtml(race) + ': ') +
      (rl.choice > 1 ? rl.choice + ' языка на\u00a0выбор' : 'язык на\u00a0выбор') + '</div>';
    html += '<div class="race-extras-row">' + lnPicks.map(function(n) { return '<span class="race-bonus-badge">' + escapeHtml(n) + '</span>'; }).join("") +
      '<button class="btn btn-text btn-sm race-extras-btn" onclick="raceLangGoto()">К\u00a0языкам →</button></div>';
    if (lnPicks.length < rl.choice) html += '<div class="race-extras-warn">' + (char.edition === "2024" ? "Язык" : "Расовый язык") + ' не\u00a0выбран — выберите его в\u00a0блоке «Языки».</div>';
  }

  // E24-4: видовые выборы 2024 (родословная, происхождение, характеристика заклинаний)
  if (char.edition === "2024" && typeof edData === "function") {
    var sp = edData(char).RACE_DATA[race];
    if (sp && Array.isArray(sp.choices)) {
      if (!char.speciesChoices) char.speciesChoices = {};
      sp.choices.forEach(function(ch) {
        var cur = char.speciesChoices[ch.id] || "";
        var opts = _speciesChoiceOptions(ch);
        html += '<div class="race-extras-title">' + dndIcoHtml("target", 14) + ' ' + escapeHtml(ch.name) + '</div>';
        html += '<div class="race-extras-row">';
        opts.forEach(function(o) {
          html += '<button type="button" class="race-extras-stat-pick' + (cur === o.id ? " selected" : "") +
            '" onclick="toggleSpeciesChoice(\'' + ch.id + '\',\'' + o.id + '\')">' + escapeHtml(o.name) + '</button>';
        });
        html += '</div>';
        var curOpt = opts.find(function(o) { return o.id === cur; });
        if (curOpt && curOpt.desc) html += '<div class="race-trait-row">' + escapeHtml(curOpt.desc) + '</div>';
      });
    }
    syncSpeciesSpells(char);
  }

  if (html) {
    _setExtrasHtml(panel, html);
    panel.style.display = "flex";
  } else {
    panel.style.display = "none";
    panel.innerHTML = "";
  }
}

function toggleHalfElfStat(key) {
  if (!currentId || sheetLockGuard()) return;
  var char = getCurrentChar();
  if (!char) return;
  if (!Array.isArray(char.raceStatChoice)) char.raceStatChoice = [];
  var idx = char.raceStatChoice.indexOf(key);
  if (idx !== -1) {
    char.raceStatChoice.splice(idx, 1);
    char.stats[key] = Math.max(1, (char.stats[key] || 10) - 1);
  } else {
    if (char.raceStatChoice.length >= 2) {
      showToast("Уже выбрано 2 характеристики. Снимите одну.", "warning");
      return;
    }
    char.raceStatChoice.push(key);
    char.stats[key] = Math.min(20, (char.stats[key] || 10) + 1);
  }
  safeSet("val-" + key, char.stats[key]);
  if (typeof updateStatDisplay === "function") updateStatDisplay(key);
  saveToLocal();
  calcStats();
  recalculateHP();
  calculateAC();
  renderRaceExtras();
}

function toggleRaceFlexStat(key, val) {
  if (!currentId || sheetLockGuard()) return;
  var char = getCurrentChar();
  if (!char) return;
  var modes = edData(char).RACE_FLEX_STATS[char.race];
  if (!modes) return;
  var cur = char.raceFlexStats || {}, next = {};
  Object.keys(cur).forEach(function(k) { next[k] = cur[k]; });
  if (next[key] === val) delete next[key];
  else {
    if (modes.join() === "1") Object.keys(next).forEach(function(k) { delete next[k]; });
    if (val === 2) Object.keys(next).forEach(function(k) { if (next[k] === 2) delete next[k]; });
    next[key] = val;
  }
  if (!_raceFlexFits(next, modes, false)) {
    showToast(modes.length > 1 ? "Можно +2 к\u00a0одной и\u00a0+1 к\u00a0другой или\u00a0+1 к\u00a0трём разным. Снимите лишнее." : "Только +2 к\u00a0одной характеристике.", "warning");
    return;
  }
  _raceFlexApply(char, next);
  ["str","dex","con","int","wis","cha"].forEach(function(k) {
    safeSet("val-" + k, char.stats[k]);
    if (typeof updateStatDisplay === "function") updateStatDisplay(k);
  });
  saveToLocal();
  calcStats();
  recalculateHP();
  calculateAC();
  renderRaceExtras();
}

function setRaceVariableTrait(v) {
  if (!currentId || sheetLockGuard()) return;
  var char = getCurrentChar();
  if (!char || !RACE_VARIABLE_TRAIT[char.race]) return;
  if (char.raceVariableTrait === v) return;
  if (char.raceVariableTrait === "skill" && Array.isArray(char.raceSkillChoice)) {
    char.raceSkillChoice.forEach(function(n) { _raceSkillSet(char, n, false); });
    char.raceSkillChoice = [];
  }
  char.raceVariableTrait = v;
  saveToLocal();
  calcStats();
  if (typeof updateSkillProfCount === "function") updateSkillProfCount();
  renderRaceExtras();
}

// Отметить/снять владение навыком на листе и в char.skills (по имени из skills[])
function _raceSkillSet(char, name, on) {
  var si = skills.findIndex(function(s) { return s.name === name; });
  if (si === -1) {
    var r = char && typeof charCustomSkillRows === "function" && charCustomSkillRows(char).find(function(x) { return x.name === name; });
    if (r) setCustomSkill(char, r, "prof", on);
    return;
  }
  if (!char) return;
  if (!char.skills) char.skills = {};
  char.skills[si] = !!on;
  safeSetChecked("skill-prof-" + si, !!on);
}

// СОЗД-2: набранный выбор навыков сворачивается до выбранных; «Изменить» раскрывает список.
var _pickOpen = {};
function _pickHide(key, full) {
  if (!full) delete _pickOpen[key];
  return full && !_pickOpen[key];
}
function _pickExpandBtn(key) {
  return '<button type="button" class="btn btn-text btn-sm race-extras-btn" onclick="pickExpand(\'' + key + '\')">Изменить</button>';
}
function pickExpand(key) {
  _pickOpen[key] = true;
  renderRaceExtras();
  renderClassSkills();
  renderBackgroundExtras();
}

function raceLangGoto() {
  var box = $("languages-container");
  if (!box) return;
  box.scrollIntoView({ behavior: "smooth", block: "center" });
  var sel = box.querySelector("#lang-choice-race");
  if (sel) setTimeout(function() { sel.focus({ preventScroll: true }); }, 400);
}

function toggleRaceSkill(si) {
  if (!currentId || sheetLockGuard()) return;
  var char = getCurrentChar();
  var name = char && _skillNameBySi(char, si);
  if (!name) return;
  var limit = _raceSkillAllowance(char, char.race);
  if (!limit) return;
  if (!Array.isArray(char.raceSkillChoice)) char.raceSkillChoice = [];
  if (edData(char).RACE_SKILL_FROM[char.race] && edData(char).RACE_SKILL_FROM[char.race].indexOf(name) === -1) return;
  var pos = char.raceSkillChoice.indexOf(name);
  if (pos !== -1) {
    char.raceSkillChoice.splice(pos, 1);
    _raceSkillSet(char, name, false);
  } else {
    if (_skillTakenElsewhere(char, name, "race")) { showToast("Этот навык уже есть — выберите другой.", "warning"); return; }
    if (char.raceSkillChoice.length >= limit) { showToast("Уже выбрано " + limit + ". Снимите один навык.", "warning"); return; }
    char.raceSkillChoice.push(name);
    _raceSkillSet(char, name, true);
  }
  saveToLocal();
  calcStats();
  updateSkillProfCount();
  renderRaceExtras();
  renderClassSkills();
  renderBackgroundExtras();
}

// СОЗД-1: навыки класса. Первый класс даёт CLASS_SKILL_COUNT (по умолчанию 2) из своего списка,
// бард/следопыт/плут вторым классом — CLASS_SKILL_MC_COUNT. Выбор — char.classSkillChoice { класс: [имена] }.
function _classSkillList(char) {
  var cls = (char.classes && char.classes.length) ? char.classes : (char.class ? [{ class: char.class }] : []);
  var opts = (typeof edData === "function" && edData(char).CLASS_SKILL_OPTIONS) || CLASS_SKILL_OPTIONS;
  var out = [];
  cls.forEach(function(c, i) {
    if (!c || !c.class || !opts[c.class]) return;
    var n = i === 0 ? (edData(char).CLASS_SKILL_COUNT[c.class] || 2) : (edData(char).CLASS_SKILL_MC_COUNT[c.class] || 0);
    if (n) out.push({ cls: c.class, count: n, from: opts[c.class], mc: i > 0 });
  });
  return out;
}

// Навыки от расы и предыстории: класс их не выбирает и при снятии не трогает
function _skillsFromOtherSources(char) {
  var out = [].concat(char.raceSkillChoice || [], char.bgSkillPicks || [], (char.bgCustom && char.bgCustom.skills) || []);
  var bd = (typeof getBackgroundDef === "function") ? getBackgroundDef(char, char.background)
    : ((typeof BACKGROUND_SKILLS !== "undefined") && BACKGROUND_SKILLS[char.background]);
  if (bd) out = out.concat(Array.isArray(bd) ? bd : (bd.skills || []));
  if (typeof ccGrantedSkills === "function") out = out.concat(ccGrantedSkills(char));
  return out;
}

// СОЗД-6: навыки в панелях выбора — по алфавиту; si — индекс в skills[]
function _skillsByName(char) {
  var out = skills.map(function(s, si) { return { name: s.name, si: si }; });
  _pickCustomSkills(char).forEach(function(r, i) { out.push({ name: r.name, si: skills.length + i }); });
  return out.sort(function(a, b) { return a.name.localeCompare(b.name, "ru"); });
}
// ХБП-7б: свои навыки в панелях выбора — включённые пакеты, без совпадений имени со стандартными и чужими;
// si ≥ skills.length — индекс в этом списке
function _pickCustomSkills(char) {
  if (!char || typeof charCustomSkillRows !== "function") return [];
  return charCustomSkillRows(char).filter(function(r) { return !r.off && r.title === r.name; });
}
function _skillNameBySi(char, si) {
  if (si < skills.length) return skills[si] ? skills[si].name : "";
  var r = _pickCustomSkills(char)[si - skills.length];
  return r ? r.name : "";
}
// Владеет ли персонаж навыком (стандартным или своим) по имени
function _skillHas(char, name) {
  if (!char || !name) return false;
  var si = skills.findIndex(function(s) { return s.name === name; });
  if (si !== -1) return !!(char.skills && char.skills[si]);
  var r = typeof charCustomSkillRows === "function" && charCustomSkillRows(char).find(function(x) { return x.name === name; });
  var e = r && rulesCustomSkill(char, r.key);
  return !!(e && e.prof);
}

// СОЗД-5: навык уже дан другим источником (except — "race" | "bg"): второй раз его не выбрать
function _skillTakenElsewhere(char, name, except) {
  if (except !== "race" && (char.raceSkillChoice || []).indexOf(name) !== -1) return true;
  if (except !== "race" && char.edition !== "2024" && edData(char).RACE_FIXED_SKILLS[char.race] === name) return true;
  if (except !== "feat" && (char.feats || []).some(function(f) { return (f.skillPicks || []).indexOf(name) !== -1; })) return true;
  if (except !== "bg") {
    var bg = [].concat(char.bgSkillPicks || [], (char.bgCustom && char.bgCustom.skills) || []);
    var bd = (typeof getBackgroundDef === "function") ? getBackgroundDef(char, char.background)
      : ((typeof BACKGROUND_SKILLS !== "undefined") && BACKGROUND_SKILLS[char.background]);
    if (bd) bg = bg.concat(Array.isArray(bd) ? bd : (bd.skills || []));
    if (bg.indexOf(name) !== -1) return true;
  }
  if (except !== "cc" && typeof ccGrantedSkills === "function" && ccGrantedSkills(char).indexOf(name) !== -1) return true;
  return _classSkillHeld(char.classSkillChoice, name);
}

function _classSkillHeld(map, name, exceptCls) {
  return Object.keys(map || {}).some(function(k) { return k !== exceptCls && (map[k] || []).indexOf(name) !== -1; });
}

// Приводит char.classSkillChoice к текущим классам. Старый персонаж (поля ещё нет) — уже отмеченные
// навыки из списка класса, не взятые от расы/предыстории, считаются выбором класса.
function _classSkillSync(char) {
  var list = _classSkillList(char);
  var prev = char.classSkillChoice;
  var other = _skillsFromOtherSources(char);
  var next = {};
  var changed = !prev;
  list.forEach(function(e) {
    var picks;
    if (prev && Array.isArray(prev[e.cls])) {
      picks = prev[e.cls].filter(function(n) { return e.from.indexOf(n) !== -1; });
    } else if (!prev) {
      picks = skills.filter(function(s, si) {
        return char.skills && char.skills[si] && e.from.indexOf(s.name) !== -1 &&
          other.indexOf(s.name) === -1 && !_classSkillHeld(next, s.name);
      }).map(function(s) { return s.name; });
    } else picks = [];
    next[e.cls] = picks.slice(0, e.count);
    if (prev && (!prev[e.cls] || prev[e.cls].length !== next[e.cls].length)) changed = true;
  });
  if (prev) Object.keys(prev).forEach(function(k) {
    (prev[k] || []).forEach(function(n) {
      if ((next[k] || []).indexOf(n) !== -1) return;
      changed = true;
      if (other.indexOf(n) === -1 && !_classSkillHeld(next, n)) _raceSkillSet(char, n, false);
    });
  });
  char.classSkillChoice = next;
  if (changed && prev) { saveToLocal(); calcStats(); updateSkillProfCount(); }
  return list;
}

function renderClassSkills() {
  scheduleCreationTodo();
  var panel = panelNode("class-skills-panel");
  var char = currentId && getCurrentChar();
  if (!char) { panel.style.display = "none"; return; }
  var list = char.basicLocked ? _classSkillSync(char) : _classSkillList(char);
  if (!list.length) { panel.style.display = "none"; panel.innerHTML = ""; return; }
  var html = "";
  if (!char.basicLocked) {
    html = '<div class="race-extras-hint">' + dndIcoHtml("lock", 13) + ' ' + list.map(function(e) {
      return escapeHtml(e.cls) + ': ' + e.count + (e.count > 1 ? ' навыка' : ' навык') + ' класса на\u00a0выбор';
    }).join(", ") + ' — выбор появится здесь после «Сохранить и\u00a0зафиксировать основу».</div>';
    panel.innerHTML = html;
    panel.style.display = "flex";
    return;
  }
  var other = _skillsFromOtherSources(char);
  list.forEach(function(e, ci) {
    var picks = char.classSkillChoice[e.cls] || [];
    html += '<div class="race-extras-title">' + dndIcoHtml("target", 14) + ' ' + escapeHtml(e.cls) +
      (e.mc ? ' (второй класс)' : '') + ': ' + e.count + (e.count > 1 ? ' навыка' : ' навык') + ' класса на\u00a0выбор</div>';
    html += '<div class="race-extras-row">';
    var hide = _pickHide("cls" + ci, picks.length >= e.count);
    _skillsByName(char).forEach(function(s) {
      var si = s.si;
      if (e.from.indexOf(s.name) === -1) return;
      var sel = picks.indexOf(s.name) !== -1;
      if (hide && !sel) return;
      var busy = !sel && (other.indexOf(s.name) !== -1 || _classSkillHeld(char.classSkillChoice, s.name, e.cls));
      html += '<button type="button" class="race-extras-stat-pick' + (sel ? " selected" : "") + '"' +
        (busy ? ' disabled title="Уже есть от\u00a0расы, предыстории или\u00a0другого класса"' : '') +
        ' onclick="toggleClassSkill(' + ci + ',' + si + ')">' + escapeHtml(s.name) + '</button>';
    });
    if (hide) html += _pickExpandBtn("cls" + ci);
    html += '<span style="margin-left:auto;color:var(--text-dim);font-size:var(--fs-14);">Выбрано: ' + picks.length + '/' + e.count + '</span>';
    html += '</div>';
    if (picks.length < e.count) html += '<div class="race-extras-warn">Навыки класса выбраны не\u00a0все — осталось ' + (e.count - picks.length) + '.</div>';
  });
  // в мастере снаряжение выдаёт свой шаг, в выборах его не дублируем
  var _noEq = typeof creatorHostsPanels === "function" && creatorHostsPanels();
  if (!_noEq && typeof renderClassEquip14 === "function") html += renderClassEquip14(char);
  if (!_noEq && typeof renderClassEquip24 === "function") html += renderClassEquip24(char);
  _setExtrasHtml(panel, html);
  panel.style.display = "flex";
}

function toggleClassSkill(ci, si) {
  if (!currentId || sheetLockGuard()) return;
  var char = getCurrentChar();
  var name = char && _skillNameBySi(char, si);
  if (!name) return;
  var e = _classSkillSync(char)[ci];
  if (!e) return;
  if (e.from.indexOf(name) === -1) return;
  var picks = char.classSkillChoice[e.cls];
  var other = _skillsFromOtherSources(char);
  var pos = picks.indexOf(name);
  if (pos !== -1) {
    picks.splice(pos, 1);
    if (other.indexOf(name) === -1) _raceSkillSet(char, name, false);
  } else {
    if (other.indexOf(name) !== -1 || _classSkillHeld(char.classSkillChoice, name, e.cls)) { showToast("Этот навык уже есть — выберите другой.", "warning"); return; }
    if (picks.length >= e.count) { showToast("Уже выбрано " + e.count + ". Снимите один навык.", "warning"); return; }
    picks.push(name);
    _raceSkillSet(char, name, true);
  }
  saveToLocal();
  calcStats();
  updateSkillProfCount();
  renderClassSkills();
  renderRaceExtras();
  renderBackgroundExtras();
}

function openRaceFeatModal() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  if (typeof asiSelectedStats !== "undefined") asiSelectedStats = [];
  asiFeatSelected = null;
  asiCurrentLevel = "race";
  var modal = $("asi-modal");
  if (!modal) { showToast("Окно не\u00a0открылось — перезагрузите страницу", "error"); return; }
  var featRadio = modal.querySelector('input[value="feat"]');
  if (featRadio) featRadio.checked = true;
  // Расовая черта — только черта: +1 к двум у Человека (вариант) выбирается в панели расы
  _asiShowStatModes(modal, false);
  var title = modal.querySelector("h4");
  if (title) title.innerHTML = dndIcoHtml("target", 16) + escapeHtml(" Расовая черта · " + (char.race || ""));
  if (typeof buildASIStatGrid === "function") buildASIStatGrid(char);
  if (typeof updateASIPreview === "function") updateASIPreview();
  modal.classList.add("active");
}

function removeRaceFeat(i) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char || !Array.isArray(char.raceFeats)) return;
  var rf = char.raceFeats[i];
  if (!rf) return;
  var name = rf.name;
  showConfirmModal("Убрать расовую черту?",
    "«" + name + "» будет убрана. Бонусы к\u00a0характеристикам НЕ\u00a0откатятся.",
    function() {
      char.raceFeats.splice(i, 1);
      if (Array.isArray(char.feats)) {
        // FSP: заклинания расовой черты снимаются вместе с ней
        char.feats.forEach(function(f) {
          if (!(f.racial && f.name === name)) return;
          var d = (typeof getFeatDef === "function") ? getFeatDef(char, f.id) : null;
          if (!d || !d.spellPick || !char.spells || !Array.isArray(char.spells.mySpells)) return;
          var lbl = rulesFeatSpellLabel(d, f);
          char.spells.mySpells = char.spells.mySpells.filter(function(s) { return !s || s.grantedBy !== lbl; });
          if (typeof renderMySpells === "function") renderMySpells();
        });
        char.feats = char.feats.filter(function(f) { return !(f.racial && f.name === name); });
      }
      saveToLocal();
      renderRaceExtras();
      if (typeof renderTakenFeats === "function") renderTakenFeats();
    }
  );
}

// ============================================
// МАСТЕР СОЗДАНИЯ ПЕРСОНАЖА — фиксация основы
// ============================================
var BASIC_FIELD_IDS = ["char-name", "char-class", "char-subclass", "char-race", "char-gender", "char-background", "char-level"];

function applyBasicLockUI() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var banner = $("creation-wizard-banner");
  var lockedBar = $("basic-locked-bar");
  var locked = !!char.basicLocked;

  // РД-5 (П-11): после первой фиксации уровень меняется только через «Повысить»
  var lvlOnce = locked || !!char.basicLockedOnce;
  BASIC_FIELD_IDS.forEach(function(id) {
    var el = $(id);
    if (!el) return;
    var off = id === "char-level" ? lvlOnce : locked;
    el.disabled = off;
    var col = el.closest(".col") || el.closest(".sheet-small-field") || el.parentElement;
    if (col) col.classList.toggle("basic-field-locked", off);
  });

  if (banner) banner.style.display = locked ? "none" : "flex";
  if (lockedBar) lockedBar.style.display = locked ? "flex" : "none";
  var agRow = $("abilgen-row");
  if (agRow) agRow.style.display = locked ? "none" : "";
  renderBooksRow();
  if (typeof syncClassFieldUI === "function") syncClassFieldUI(char);

  if (!locked) updateLockButtonState();
  applySheetLockUI();
  _profOpen = null;
  renderIdentitySummary();
  renderProfSummary();
}

// PLAY2-8 (PT-073/136): редакция выбирается в мастере создания, пока не выбраны класс, раса и предыстория
function _cwEditionBusy(char) {
  return !!(char.class || char.race || char.background ||
    (char.classes && char.classes.some(function(c) { return c && c.class; })));
}

function syncCwEdition(char) {
  var b14 = $("cw-ed-2014"), b24 = $("cw-ed-2024");
  if (!b14 || !b24 || !char) return;
  var is24 = char.edition === "2024";
  var busy = _cwEditionBusy(char);
  b14.classList.toggle("active", !is24); b14.setAttribute("aria-checked", is24 ? "false" : "true");
  b24.classList.toggle("active", is24); b24.setAttribute("aria-checked", is24 ? "true" : "false");
  b14.disabled = busy && is24; b24.disabled = busy && !is24;
  var tip = busy ? "Редакцию можно сменить, пока не выбраны класс, раса и предыстория" : "";
  b14.title = tip; b24.title = tip;
}

function setDraftEdition(ed) {
  var char = getCurrentChar();
  if (!char || char.basicLocked || _cwEditionBusy(char)) return;
  ed = ed === "2024" ? "2024" : "2014";
  if ((char.edition || "2014") === ed) return;
  char.edition = ed;
  saveToLocal();
  loadCharacter(char.id);
}

function updateLockButtonState() {
  syncCwEdition(getCurrentChar());
  var btn = $("cw-lock-btn");
  var msg = $("cw-validation");
  var missing = basicMissing(getCurrentChar());
  if (btn) btn.disabled = missing.length > 0;
  if (msg) msg.textContent = missing.length > 0 ? "⚠ Не\u00a0заполнено: " + missing.join(", ") : "";
}

/** Чего не хватает, чтобы зафиксировать основу: имя, класс, раса, предыстория, уровень, открытый подкласс. */
function basicMissing(char) {
  if (!char) return ["персонаж"];
  var missing = [], lvl = char.level;
  if (!String(char.name || "").trim()) missing.push("имя");
  if (!char.class)  missing.push("класс");
  if (!char.race) missing.push("раса");
  if (!char.background)   missing.push("предыстория");
  if (!(lvl >= 1 && lvl <= 20)) missing.push("уровень");

  // Подкласс обязателен только если уже открыт по уровню
  var _ed = edData(char);  // E24-7: классовые таблицы по редакции персонажа
  if (char.classes && char.classes.length > 1) {
    // FB-1: у мультикласса подкласс открывается по уровню КЛАССА, а не по сумме
    char.classes.forEach(function(c) {
      if (c.level >= (_ed.SUBCLASS_LEVEL[c.class] || 3) && !c.subclass) missing.push("подкласс (" + c.class + ")");
    });
  } else if (char.class && lvl >= (_ed.SUBCLASS_LEVEL[char.class] || 3) && !char.subclass) missing.push("подкласс");
  return missing;
}

function lockBasicInfo() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  updateLockButtonState();
  if (basicMissing(char).length) return;
  char.basicLocked = true;
  char.basicLockedOnce = true;
  // PLAY-1 (PT-001): герой ещё не был в игре (нет записей ХП) — стартует с полными хитами
  var inPlay = typeof hpHistory !== "undefined" && hpHistory.some(function(e) { return e.charId === currentId; });
  if (!inPlay && !char._wizEdit && char.combat && char.combat.hpMax > 0) char.combat.hpCurrent = char.combat.hpMax;
  saveToLocal();
  applyBasicLockUI();
  if (typeof updateHPDisplay === "function") updateHPDisplay();
  renderRaceExtras();
  renderBackgroundExtras();
  renderClassSkills();
  showToast("🔒 Основа персонажа зафиксирована. Теперь можно настраивать детали.", "success");
}

function unlockBasicInfo() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  showConfirmModal(
    "Разблокировать основу?",
    "Имя, класс, подкласс, раса и предыстория снова станут редактируемыми; уровень меняется только через «Повысить»." + " Делайте это только если действительно нужно изменить базовую информацию.",
    function() {
      char.basicLocked = false;
      char.basicLockedOnce = true;
      saveToLocal();
      applyBasicLockUI();
      renderRaceExtras();
      renderBackgroundExtras();
      renderClassSkills();
      showToast("🔓 Основа разблокирована", "info");
      if (typeof creatorRefresh === "function") creatorRefresh();
    },
    "Разблокировать",
    { danger: false, icon: "lock" }
  );
}

// ============================================
// ЗАМОК ЛИСТА (ЗАМОК-1): всё, что меняется только при создании или повышении
// уровня, закрыто, пока char.sheetLocked. Настройка dnd_sheet_lock выключает
// механизм целиком; замок листа требует зафиксированной основы.
// ============================================
var SHEET_LOCK_FIELD_IDS = ["val-str", "val-dex", "val-con", "val-int", "val-wis", "val-cha", "hp-max-manual", "combat-speed", "char-size"];

function isSheetLocked(char) {
  if (typeof _getSheetLock === "function" && !_getSheetLock()) return false;
  if (!char) char = getCurrentChar();
  return !!(char && char.basicLocked && char.sheetLocked);
}

function sheetLockGuard() {
  if (!isSheetLocked()) return false;
  showToast("🔒 Лист зафиксирован — чтобы редактировать, нажмите «Изменить» на\u00a0«Главной»", "info");
  return true;
}

function applySheetLockUI() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var enabled = typeof _getSheetLock !== "function" || _getSheetLock();
  var locked = isSheetLocked(char);
  ["tab-sheet", "tab-spells", "tab-notes", "tab-inventory", "tab-battle", "weapon-modal"].forEach(function(id) {
    var tab = $(id);
    if (tab) tab.classList.toggle("sheet-locked", locked);
  });
  SHEET_LOCK_FIELD_IDS.forEach(function(id) {
    var el = $(id);
    if (el) el.disabled = locked;
  });
  document.querySelectorAll('input[id^="save-prof-"], input[id^="skill-prof-"]').forEach(function(cb) {
    cb.disabled = locked;
  });
  var text = $("basic-locked-text");
  if (text) text.textContent = locked ? "Лист зафиксирован" : "Основа персонажа зафиксирована";
  var readyBtn = $("sheet-lock-btn");
  var basicBtn = $("basic-unlock-btn");
  if (readyBtn) readyBtn.style.display = (enabled && char.basicLocked && !locked) ? "" : "none";
  if (basicBtn) basicBtn.style.display = locked ? "none" : "";
  // PLAY2-5: кнопки мастерства у оружия зависят от замка
  if (typeof renderWeapons === "function") renderWeapons();
  scheduleCreationTodo();
}

// СОЗД-3: «Осталось выбрать» на листе — незаполненные выборы создания. Пункт — [текст, onclick к месту выбора].
function _creationTodo(char) {
  var out = [];
  if (!char || !char.basicLocked) return out;
  var race = char.race || "", bgName = char.background || "", is24 = char.edition === "2024";
  function add(name, note, go) { out.push([escapeHtml(name) + (note ? " <u>·\u00a0" + escapeHtml(note) + "</u>" : ""), go, name + (note ? " (" + note + ")" : "")]); }
  function src(label) { return String(label || "").replace(/<[^>]*>/g, "").trim(); }
  var goRace = "creationTodoGo('race-extras-panel')", goBg = "creationTodoGo('bg-extras-panel')";
  if (((is24 ? RACE_BONUS_FEATS_2024 : edData(char).RACE_BONUS_FEATS)[race] || 0) > (char.raceFeats || []).length) add("Расовая черта", race, goRace);
  if (!is24) {
    if (edData(char).RACE_STAT_PICKS[race] && (char.raceStatChoice || []).length < 2) add("+1 к\u00a0двум характеристикам", race, goRace);
    if (edData(char).RACE_FLEX_STATS[race] && !_raceFlexFits(char.raceFlexStats || {}, edData(char).RACE_FLEX_STATS[race], true)) add("Прибавки к\u00a0характеристикам", race, goRace);
    if (RACE_VARIABLE_TRAIT[race] && !char.raceVariableTrait) add("Выборочная особенность", race, goRace);
  }
  var rs = _raceSkillAllowance(char, race) - (char.raceSkillChoice || []).length;
  if (rs > 0) add("Навыки расы", race + " · осталось " + rs, goRace);
  if (is24 && typeof edData === "function") {
    var sp = edData(char).RACE_DATA[race];
    if (sp && Array.isArray(sp.choices)) sp.choices.forEach(function(ch) {
      if (!(char.speciesChoices && char.speciesChoices[ch.id])) add(ch.name, race, goRace);
    });
  }
  _classSkillSync(char).forEach(function(e) { // АУД4-3 (C10): выбор приведён к текущим классам
    var n = e.count - ((char.classSkillChoice || {})[e.cls] || []).length;
    if (n > 0) add("Навыки класса", e.cls + " · осталось " + n, "creationTodoGo('class-skills-panel')");
  });
  if (!is24) {
    var d14 = (typeof BACKGROUND_SKILLS !== "undefined") && BACKGROUND_SKILLS[bgName];
    var bn = (d14 && d14.skillChoice) ? (d14.skillChoice.count || 1) - (char.bgSkillPicks || []).length : 0;
    if (bn > 0) add("Навыки предыстории", bgName + " · осталось " + bn, goBg);
    if (bgName === CUSTOM_BACKGROUND_KEY) {
      var c14 = char.bgCustom || {};
      var cn = 2 - (c14.skills || []).length;
      if (cn > 0) add("Навыки своей предыстории", "осталось " + cn, goBg);
      if (!c14.featureFrom) add("Умение своей предыстории", "", goBg);
    }
    if (!isSheetLocked(char) && typeof _startClassDef === "function") {
      var sc14 = _startClassDef(char);
      if (sc14 && !char.classEquipGiven) add("Стартовое снаряжение", sc14.cls, "creationTodoGo('class-skills-panel')");
      if (_startBgDef(char) && !char.bgEquipGiven) add("Снаряжение предыстории", bgName, goBg);
    }
  } else if (typeof getBackgroundDef === "function") {
    var def = getBackgroundDef(char);
    if (def) {
      if (def.custom) {
        var c = char.bgCustom || {};
        if ((c.abilities || []).length < 3) add("Характеристики своей предыстории", "", goBg);
        if ((c.skills || []).length < 2) add("Навыки своей предыстории", "", goBg);
      }
      if ((def.abilities || []).length === 3 && typeof validateBgStatChoice === "function" &&
          !validateBgStatChoice(def, char.bgStatChoice).complete) add("Характеристики от\u00a0предыстории", def.custom ? "" : bgName, goBg);
      if (!(char.feats || []).some(function(f) { return f.origin; })) add("Черта происхождения", def.custom ? "" : bgName, goBg);
    }
    if (!isSheetLocked(char) && typeof _startClassDef24 === "function") { // МАСТ-6
      var sc24 = _startClassDef24(char);
      if (sc24 && !char.classEquipGiven) add("Стартовое снаряжение", sc24.cls, "creationTodoGo('class-skills-panel')");
      if (def && def.equipment && !def.custom && !char.bgEquipGiven) add("Снаряжение предыстории", bgName, goBg);
    }
  }
  // PLAY5-6а (PT-725, PT-424): заклинания и навыки черт — в списке выборов
  if (typeof getFeatDef === "function") (char.feats || []).forEach(function(f) {
    var fd = getFeatDef(char, f.id);
    if (!fd) return;
    if (fd.spellPick) {
      var fp = rulesFeatSpellProgress(char, f, fd);
      if (fp.have < fp.need) add("Заклинания черты", (f.name || fd.name) + " · " + fp.have + " из " + fp.need, "creationTodoGo('taken-feats-section')");
    }
    if (fd.skillPick) {
      var fn = fd.skillPick - (f.skillPicks || []).filter(function(n) { return !!n; }).length;
      if (fn > 0) add("Навыки черты", (f.name || fd.name) + " · осталось " + fn, "creationTodoGo('taken-feats-section')");
    }
  });
  var pr = char.proficiencies;
  if (pr && pr.languageChoices && typeof getLanguageChoiceSlots === "function") getLanguageChoiceSlots(char).forEach(function(s) {
    add("Языки", src(s.label) + " · осталось " + s.remaining, "creationTodoGo('languages-container')");
  });
  if (pr && pr.toolChoices && typeof getToolChoiceSlots === "function") getToolChoiceSlots(char).forEach(function(s) {
    add("Инструменты", src(s.label) + " · осталось " + s.remaining, "creationTodoGo('tools-container')");
  });
  // PLAY2-5 (PT-071/091): мастерство оружия 2024 — 3/4/5/6 видов по уровню воина
  var wmN = (typeof weaponMasteryPending === "function") ? weaponMasteryPending(char) : 0;
  if (wmN > 0) add("Мастерство оружия", "осталось " + wmN, "switchTab('battle'); creationTodoGo('weapons-list')");
  // PLAY7-1 (PT-825): заговоры, книга и подготовка класса при создании на листе (в мастере — свой шаг)
  if (!char._wizStep && typeof _crSpellRows === "function" && !(char.classes && char.classes.length > 1)) {
    var spLeft = _crSpellRows(char).filter(function(r) { return r.have < r.need; });
    if (spLeft.length) add("Заклинания класса", spLeft.map(function(r) { return r.label + " " + r.have + "/" + r.need; }).join(" · "), "switchTab('spells', null)");
  }
  if (typeof ccGetAllChoicesFor === "function") ccGetAllChoicesFor(char).forEach(function(it) {
    if (it.isComplete || !it.choice) return;
    var ccLv = it.choice.minLevel || it.classLevel;
    if (it.choice.type === "multi" && typeof ccCount === "function") {
      for (var cl = it.classLevel; cl > ccLv; cl--) {
        if (ccCount(it.choice, cl) > ccCount(it.choice, cl - 1)) { ccLv = cl; break; }
      }
    }
    add(it.choice.name || it.choice.id, (it.subclass || it.className) + " " + ccLv + " ур.",
      "openClassChoiceModal('" + _pgArg(it.className) + "', '" + _pgArg(it.choice.id) + "')");
  });
  return out;
}

var _creationTodoTimer = 0;
function scheduleCreationTodo() {
  if (_creationTodoTimer) return;
  _creationTodoTimer = setTimeout(function() { _creationTodoTimer = 0; renderCreationTodo(); }, 0);
}

function renderCreationTodo() {
  if (typeof creatorChoicesSync === "function") creatorChoicesSync();
  if (typeof creatorGearSync === "function") creatorGearSync();
  var box = $("creation-todo");
  if (!box) return;
  var char = currentId ? getCurrentChar() : null;
  var rows = (char && !isSheetLocked(char)) ? _creationTodo(char) : [];
  // СОЗД-6: «Персонаж готов» — в конце блока; на телефоне кнопка иначе спрятана в шторке замка
  var readyBtn = $("sheet-lock-btn");
  var ready = !!(readyBtn && readyBtn.style.display !== "none");
  var mob = _isMobSheet();
  if (!rows.length && !(ready && mob)) { box.style.display = "none"; box.innerHTML = ""; return; }
  box.innerHTML = '<div class="pg-grp">' + (rows.length ? "Осталось выбрать" : "Всё выбрано") + '</div><div class="hp-rows">' +
    rows.map(function(r) { return _pgAttn(r[0], "Выбрать →", r[1]); }).join("") +
    (ready && mob ? _pgAttn(rows.length ? "Когда закончите" : "Можно закрыть лист до\u00a0повышения уровня", "Персонаж готов →", "lockSheet()") : "") + '</div>';
  box.style.display = "";
  // СОЗД-6: на телефоне карточки с незаполненным выбором раскрываются сами (только раскрытие, без сворачивания)
  if (mob && rows.length) {
    var go = rows.map(function(r) { return r[1]; }).join(" ");
    if (!_idMoreOpen && /race-extras-panel|bg-extras-panel|class-skills-panel/.test(go)) {
      var idPanel = $("race-extras-panel");
      if (idPanel && idPanel.closest(".identity-card")) { _idMoreOpen = true; renderIdentitySummary(); }
    }
    if (_profOpen !== true && /languages-container|tools-container/.test(go)) { _profOpen = true; renderProfSummary(); }
  }
}

function creationTodoGo(id) {
  var el = $(id);
  if (!el) return;
  // РД-3: цель на другой половине листа — переключаем «Главная» ↔ «Характ.»
  if (el.closest(".rd-off")) switchTab(el.closest(RD_STATS_BLOCKS) ? "stats" : "sheet");
  if (el.closest(".identity-card.id-compact")) { _idMoreOpen = true; renderIdentitySummary(); }
  var prof = el.closest("#prof-card");
  if (prof && _isMobSheet() && !prof.classList.contains("prof-open")) { _profOpen = true; renderProfSummary(); }
  el.scrollIntoView({ behavior: "smooth", block: "center" });
}

// MOB-2: на мобиле действия плашки замка — в шторке; набор тот же, что видимые кнопки.
function openLockSheet() {
  var acts = [["sheet-lock-btn", "Персонаж готов", "lockSheet()"], ["basic-unlock-btn", "Изменить основу", "unlockBasicInfo()"]];
  var items = acts.filter(function(a) { var b = $(a[0]); return b && b.style.display !== "none"; })
    .map(function(a) { return [a[1], a[2]]; });
  var t = $("basic-locked-text");
  openMobSheet(t ? t.textContent : "Замок листа", mobSheetActs(items));
}

// MOB-3: компактный лист на телефоне. После фиксации основы карточка личности —
// сводка в две строки, поля по «Подробнее»; «Владения» свёрнуты со сводкой в заголовке;
// расчёт КД — шторка по тапу на 🛡 в шапке. Десктоп не затронут: всё под @media ≤1023.
var _idMoreOpen = false, _profOpen = null;
// АУД4-3 (C9): раскрытие панелей выбора не переносится на другого персонажа (зовёт loadCharacter)
function _creationUiReset() { _pickOpen = {}; _idMoreOpen = false; _profOpen = null; }
function _isMobSheet() { return !!(window.matchMedia && window.matchMedia("(max-width: 1023px)").matches); }
function renderIdentitySummary() {
  var el = $("id-summary"), card = el && el.closest(".identity-card");
  var char = currentId ? getCurrentChar() : null;
  if (!el || !card || !char) return;
  var locked = !!char.basicLocked;
  card.classList.toggle("id-compact", locked && !_idMoreOpen);
  el.style.display = locked ? "" : "none";
  el.setAttribute("aria-expanded", _idMoreOpen ? "true" : "false");
  if (!locked) return;
  var cls = (char.classes && char.classes.length ? char.classes : [{ class: char.class, level: char.level, subclass: char.subclass }]);
  var l1 = cls.length > 1
    ? cls.map(function(c) { return c.class + " " + c.level; }).join("\u00a0·\u00a0") + "\u00a0·\u00a0" + char.level + " ур."
    : [cls[0].class, cls[0].subclass, char.level + " ур."].filter(Boolean).join("\u00a0·\u00a0");
  var l2 = [char.race, char.background, char.alignment].filter(Boolean).join("\u00a0·\u00a0");
  el.innerHTML = '<span class="id-sum-lines"><span class="id-sum-l1">' + escapeHtml(l1) + '</span>' +
    '<span class="id-sum-l2">' + escapeHtml(l2.replace(/-/g, "\u2011")) + '</span></span>' +
    '<span class="id-sum-more">' + (_idMoreOpen ? "Свернуть ▴" : "Подробнее ▾") + '</span>';
  _mobMarkClamp();
}
function toggleIdentityMore() {
  _idMoreOpen = !_idMoreOpen;
  renderIdentitySummary();
}
function renderProfSummary() {
  var card = $("prof-card"), sum = $("prof-card-sum");
  if (!card || !sum) return;
  var char = currentId ? getCurrentChar() : null;
  var open = _profOpen === null ? !(char && char.basicLocked) : _profOpen;
  card.classList.toggle("prof-open", open);
  var head = card.querySelector(".prof-card-head");
  if (head) head.setAttribute("aria-expanded", open ? "true" : "false");
  var parts = [["armor-prof-container", "Доспехи"], ["weapon-prof-container", "Оружие"], ["tools-container", "Инстр."], ["languages-container", "Языки"]];
  sum.textContent = parts.map(function(p) {
    var box = $(p[0]);
    var n = box ? box.querySelectorAll('.prof-chip:not([data-source="empty"])').length : 0;
    return p[1] + " " + n;
  }).join(" · ") + (open ? " ▴" : " ▾");
}
function toggleProfCard() {
  if (!_isMobSheet()) return;
  var card = $("prof-card");
  _profOpen = !(card && card.classList.contains("prof-open"));
  renderProfSummary();
}
function openAcSheet() {
  if (!_isMobSheet()) return;
  if (isSheetLocked() && window.sheet2AcHtml) {
    var ch = getCurrentChar();
    openMobSheet("Класс доспеха " + rulesAC(ch).ac, "<div class='s2-box mob-sheet-ac'>" + sheet2AcHtml(ch) + "</div>");
    return;
  }
  var total = $("ac-total"), f = $("ac-formula"), m = $("ac-modifiers");
  openMobSheet("Класс доспеха " + (total ? total.textContent : ""),
    '<div class="mob-sheet-ac"><div class="ac-formula">' + escapeHtml(f ? f.textContent : "") + '</div>' +
    '<div class="ac-modifiers">' + (m ? m.innerHTML : "") + '</div></div>');
}
// О6: тексты расы и предыстории — две строки и «ещё»; тап по панели раскрывает.
function _mobMarkClamp() {
  ["race-bonus-display", "background-feature-display"].forEach(function(id) {
    var bar = $(id);
    var txt = bar && bar.querySelector(".race-bonus-traits, .bg-feature-text");
    if (!bar) return;
    bar.classList.toggle("txt-clamped", !!txt && (bar.classList.contains("txt-open") || txt.scrollHeight > txt.clientHeight + 1));
  });
}
(function() {
  function init() {
    if (typeof MutationObserver !== "function") return;
    ["race-bonus-display", "background-feature-display"].forEach(function(id) {
      var bar = $(id);
      if (!bar) return;
      bar.addEventListener("click", function(e) {
        if (!_isMobSheet() || !bar.classList.contains("txt-clamped") || (e.target.closest && e.target.closest("button, a, input, select"))) return;
        bar.classList.toggle("txt-open");
      });
      new MutationObserver(function() { requestAnimationFrame(_mobMarkClamp); })
        .observe(bar, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
    });
    var mo = new MutationObserver(function() { renderProfSummary(); });
    ["armor-prof-container", "weapon-prof-container", "tools-container", "languages-container"].forEach(function(id) {
      var box = $(id);
      if (box) mo.observe(box, { childList: true, subtree: true });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

function lockSheet() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char || !char.basicLocked) return;
  function doLock() {
    char.sheetLocked = true;
    saveToLocal();
    applySheetLockUI();
    showToast("🔒 Лист зафиксирован. Характеристики, владения, заклинания и\u00a0черты откроются при\u00a0повышении уровня или\u00a0по кнопке «Изменить».", "success");
  }
  // СОЗД-3: незаполненные выборы не блокируют, а предупреждают
  var todo = _creationTodo(char).map(function(r) { return r[2]; });
  if (!todo.length) { doLock(); return; }
  showConfirmModal("Не\u00a0всё выбрано", "Осталось выбрать: " + todo.join("; ") + ". Выбор можно сделать и\u00a0позже — по\u00a0кнопке «Изменить».",
    doLock, "Всё равно зафиксировать", { danger: false, icon: "lock" });
}

// ============================================
// ПРЕДЫСТОРИЯ: авто-навыки
// ============================================
function onBackgroundChange(prevBg) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var bg = char.background || "";
  if (prevBg != null && prevBg !== bg) _bgUncheckOld(char, prevBg, bg);
  // Сброс выбора языков от предыстории при смене
  if (char.proficiencies && char.proficiencies.languageChoices) {
    char.proficiencies.languageChoices.background = [];
  }
  char.bgSkillPicks = [];
  // E24-5: смена предыстории 2024 откатывает распределённые от неё характеристики,
  // «своя» предыстория получает пустой черновик (характеристики/навыки/черта выбираются на панели)
  if (char.edition === "2024") {
    _bgRevertStatChoice(char);
    if (bg === CUSTOM_BACKGROUND_KEY && (!char.bgCustom || !Array.isArray(char.bgCustom.abilities))) char.bgCustom = { abilities: [], skills: [], featId: "", tool: "" };
  } else if (bg === CUSTOM_BACKGROUND_KEY && (!char.bgCustom || !Array.isArray(char.bgCustom.tools))) {
    char.bgCustom = { skills: [], tools: [], languages: 0, featureFrom: "" };
  }
  var bgData = (typeof getBackgroundDef === "function") ? getBackgroundDef(char, bg)
    : ((typeof BACKGROUND_SKILLS !== "undefined") && BACKGROUND_SKILLS[bg]);
  if (!bgData) { if (typeof renderLanguages === "function") renderLanguages(); renderBackgroundFeature(); renderBackgroundExtras(); return; }
  // Support both old format (array) and new format (object)
  var skillList = Array.isArray(bgData) ? bgData : (bgData.skills || []);
  _bgCheckSkills(skillList);
  // Сброс выбора инструментов от предыстории при смене
  if (char.proficiencies && char.proficiencies.toolChoices) {
    Object.keys(char.proficiencies.toolChoices).forEach(function(k) {
      if (k.indexOf("bg_") === 0) delete char.proficiencies.toolChoices[k];
    });
  }
  // Инструменты/языки от предыстории — через categorized UI (recalc*FromSources)
  calcStats();
  updateSkillProfCount();
  if (typeof renderLanguages === "function") renderLanguages();
  if (typeof renderTools === "function") renderTools();
  if (typeof renderArmorProf === "function") renderArmorProf();
  if (typeof renderWeaponProf === "function") renderWeaponProf();
  renderBackgroundFeature();
  renderBackgroundExtras();
  renderClassSkills();
}

// АУД4-3 (C2): при смене предыстории снять её навыки, если их не даёт раса, класс или новая предыстория
function _bgSkillsOf(char, name) {
  var d = (typeof getBackgroundDef === "function") ? getBackgroundDef(char, name)
    : ((typeof BACKGROUND_SKILLS !== "undefined") && BACKGROUND_SKILLS[name]);
  var out = d ? (Array.isArray(d) ? d : (d.skills || [])).slice() : [];
  if (name === CUSTOM_BACKGROUND_KEY && char.bgCustom) out = out.concat(char.bgCustom.skills || []);
  return out;
}
function _bgUncheckOld(char, prevBg, bg) {
  var old = _bgSkillsOf(char, prevBg).concat(char.bgSkillPicks || []);
  var keep = _bgSkillsOf(char, bg).concat(char.raceSkillChoice || []);
  Object.keys(char.classSkillChoice || {}).forEach(function(k) { keep = keep.concat(char.classSkillChoice[k] || []); });
  old.forEach(function(n) { if (keep.indexOf(n) === -1) _raceSkillSet(char, n, false); });
}

// Отметить навыки предыстории (чекбоксы листа). Общий для 2014/2024/«своей».
function _bgCheckSkills(skillList) {
  var char = getCurrentChar();
  (skillList || []).forEach(function(skillName) { _raceSkillSet(char, skillName, true); });
}

// FIN-4: панель «умение предыстории» под селектом (образец — race-bonus-display).
// Читает BACKGROUND_SKILLS[bg].feature; вызывается из onBackgroundChange и loadCharacter.
/** Строка под предысторией: умение (2014) или характеристики, черта и снаряжение (2024); пусто, если сказать нечего. */
function backgroundFeatureHtml(char) {
  var bg = (char && char.background) || "";
  var data = (typeof getBackgroundDef === "function") ? getBackgroundDef(char, bg)
    : ((typeof BACKGROUND_SKILLS !== "undefined") && BACKGROUND_SKILLS[bg]);
  // E24-5: у предыстории 2024 нет умения — строка показывает характеристики, черту и снаряжение
  if (char && char.edition === "2024") {
    if (!data) return "";
    var parts = [];
    if (data.custom) parts.push("своя: 3 характеристики, 2 навыка и\u00a0черта происхождения на\u00a0выбор");
    else {
      parts.push((data.abilities || []).map(_bgStatShort).join(" · "));
      var fdef = (typeof getFeatDef === "function") ? getFeatDef(char, data.featId) : null;
      if (fdef) parts.push("черта: " + fdef.name + (data.featOpt ? " (" + data.featOpt + ")" : ""));
      if (data.desc) parts.push(data.desc);
    }
    return '<span class="bg-feature-label">' + dndIcoHtml("scroll", 13) + ' ' + escapeHtml(bg) + '</span>' +
      '<span class="bg-feature-text">' + escapeHtml(parts.join(" · ")) + '</span>';
  }
  var feat = data && data.feature;
  if (data && data.custom && !feat) {
    return '<span class="bg-feature-label">' + dndIcoHtml("scroll", 13) + ' Своя предыстория</span>' +
      '<span class="bg-feature-text">умение любой предыстории, 2 навыка, инструменты и\u00a0языки — в\u00a0сумме не\u00a0больше двух</span>';
  }
  if (!feat || !feat.name) return "";
  return '<span class="bg-feature-label">' + dndIcoHtml("scroll", 13) + ' ' + escapeHtml(feat.name) + '</span>' +
    '<span class="bg-feature-text">' + escapeHtml(feat.desc || "") + '</span>';
}
function renderBackgroundFeature() {
  var el = $("background-feature-display");
  if (!el) return;
  el.innerHTML = backgroundFeatureHtml(currentId ? getCurrentChar() : null);
  el.style.display = el.innerHTML ? "flex" : "none";
}

// ============================================
// E24-5: ПРЕДЫСТОРИИ 2024 — селект, характеристики, черта происхождения,
// стартовое снаряжение, «своя» предыстория
// ============================================
var _bgSelect2014Html = null;
var _BG_STAT_SHORT = { str:"СИЛ", dex:"ЛОВ", con:"ТЕЛ", int:"ИНТ", wis:"МУД", cha:"ХАР" };
function _bgStatShort(k) { return _BG_STAT_SHORT[k] || k; }

// Селект предыстории: 2024 — 16 предысторий edData + «Своя»; 2014 — исходная разметка.
function populateBackgroundSelect(char) {
  var sel = $("char-background");
  if (!sel) return;
  if (_bgSelect2014Html === null) _bgSelect2014Html = sel.innerHTML;
  var is24 = !!(char && char.edition === "2024" && typeof edData === "function");
  if (!is24) {
    if (sel.dataset.edition === "2024" || sel.dataset.books) { sel.innerHTML = _bgSelect2014Html; delete sel.dataset.edition; delete sel.dataset.books; }
    // Предыстория вне книг персонажа скрыта, уже выбранная остаётся с пометкой (как расы).
    Array.prototype.slice.call(sel.options || []).forEach(function(o) {
      var d = o.value && typeof BACKGROUND_SKILLS !== "undefined" && BACKGROUND_SKILLS[o.value];
      if (!d || charHasBook(char, d.source)) return;
      sel.dataset.books = "1";
      if (char && char.background === o.value) o.textContent += " · вне выбранных книг";
      else o.remove();
    });
    Array.prototype.slice.call(sel.querySelectorAll("optgroup")).forEach(function(g) { if (!g.children.length) g.remove(); });
    return;
  }
  var tbl = edData(char).BACKGROUND_SKILLS || {};
  var html = '<option value="">Выберите предысторию</option>';
  Object.keys(tbl).forEach(function(name) {
    var d = tbl[name];
    var hint = (d.abilities || []).map(_bgStatShort).join("/");
    html += '<option value="' + escapeHtml(name) + '">' + escapeHtml(name) + (hint ? " (" + hint + ")" : "") + '</option>';
  });
  html += '<option value="' + CUSTOM_BACKGROUND_KEY + '">Своя предыстория</option>';
  sel.innerHTML = html;
  sel.dataset.edition = "2024";
}

// Откат бонусов от предыстории из char.stats (смена предыстории, смена режима, снятие выбора).
function _bgRevertStatChoice(char) {
  if (!char.bgStatChoice || typeof char.bgStatChoice !== "object") char.bgStatChoice = { mode: "2+1", alloc: {} };
  var alloc = char.bgStatChoice.alloc || {};
  Object.keys(alloc).forEach(function(k) {
    char.stats[k] = Math.max(1, (char.stats[k] || 10) - _bgAppliedStat(char, k));
    safeSet("val-" + k, char.stats[k]);
    if (typeof updateStatDisplay === "function") updateStatDisplay(k);
  });
  char.bgStatChoice.alloc = {};
  char.bgStatChoice.applied = {};
}

// AUD-13 (E12): фактическая прибавка (после потолка 20); у старых персонажей — alloc
function _bgAppliedStat(char, k) {
  var ap = char.bgStatChoice.applied;
  return (ap && typeof ap[k] === "number") ? ap[k] : (char.bgStatChoice.alloc[k] || 0);
}

function _bgApplyStat(char, k, v) {
  char.bgStatChoice.alloc[k] = v;
  var before = char.stats[k] || 10;
  char.stats[k] = Math.min(20, before + v);
  if (!char.bgStatChoice.applied) char.bgStatChoice.applied = {};
  char.bgStatChoice.applied[k] = Math.max(0, char.stats[k] - before);
  safeSet("val-" + k, char.stats[k]);
  if (typeof updateStatDisplay === "function") updateStatDisplay(k);
}

// Переключение режима +2/+1 ↔ +1+1+1. В режиме 1+1+1 все три характеристики
// получают +1 сразу — выбирать нечего.
function setBgStatMode(mode) {
  if (!currentId || sheetLockGuard()) return;
  var char = getCurrentChar();
  var def = char && getBackgroundDef(char);
  if (!def) return;
  _bgRevertStatChoice(char);
  char.bgStatChoice.mode = mode;
  if (mode === "1+1+1" && (def.abilities || []).length === 3) def.abilities.forEach(function(k) { _bgApplyStat(char, k, 1); });
  _bgAfterStats(char);
}

// Клик по характеристике в режиме 2+1: пусто → +2 (если свободно) иначе +1; занято → снять.
function toggleBgStat(k) {
  if (!currentId || sheetLockGuard()) return;
  var char = getCurrentChar();
  var def = char && getBackgroundDef(char);
  if (!def || (def.abilities || []).indexOf(k) === -1) return;
  if (!char.bgStatChoice || typeof char.bgStatChoice !== "object") char.bgStatChoice = { mode: "2+1", alloc: {} };
  if (char.bgStatChoice.mode !== "2+1") return;
  var alloc = char.bgStatChoice.alloc;
  if (alloc[k]) {
    char.stats[k] = Math.max(1, (char.stats[k] || 10) - _bgAppliedStat(char, k));
    safeSet("val-" + k, char.stats[k]);
    if (typeof updateStatDisplay === "function") updateStatDisplay(k);
    delete alloc[k];
    if (char.bgStatChoice.applied) delete char.bgStatChoice.applied[k];
  } else {
    var has2 = Object.keys(alloc).some(function(x) { return alloc[x] === 2; });
    var has1 = Object.keys(alloc).some(function(x) { return alloc[x] === 1; });
    if (has2 && has1) { showToast("Уже распределено +2 и\u00a0+1. Снимите одно.", "warning"); return; }
    _bgApplyStat(char, k, has2 ? 1 : 2);
  }
  _bgAfterStats(char);
}

function _bgAfterStats(char) {
  saveToLocal();
  calcStats();
  if (typeof recalculateHP === "function") recalculateHP();
  if (typeof calculateAC === "function") calculateAC();
  renderBackgroundExtras();
  renderClassSkills();
}

// Откат эффектов черты происхождения при её замене (origin-черты 2024:
// Бдительный — БМ к инициативе, Крепкий — +2 ХП/уровень; остальные пассивны).
function _bgRevertFeatEffects(char, def) {
  (def && def.effects || []).forEach(function(eff) {
    if (eff.type === "hp_per_level") {
      var bonus = eff.value * (char.level || 1);
      char.combat.hpMax = Math.max(1, (char.combat.hpMax || 10) - bonus);
      char.combat.hpCurrent = Math.min(char.combat.hpCurrent, char.combat.hpMax);
    } else if (eff.type === "initiative_prof") {
      // АУД4-5 (R5): «Бдительный» из другого источника (черта уровня) остаётся
      var _n = (char.feats || []).filter(function(f) {
        var d = f && typeof getFeatDef === "function" ? getFeatDef(char, f.id) : null;
        return d && (d.effects || []).some(function(e) { return e.type === "initiative_prof"; });
      }).length;
      if (char.bonuses && _n <= 1) char.bonuses.initiativeProf = false;
    } else if (eff.type === "initiative_bonus") {
      if (char.bonuses) char.bonuses.initiative = (char.bonuses.initiative || 0) - eff.value;
    } else if (eff.type === "armor" || eff.type === "weapon") {
      var list = char.proficiencies && char.proficiencies[eff.type];
      if (Array.isArray(list)) { var i = list.indexOf(eff.value); if (i !== -1) list.splice(i, 1); }
    }
  });
}

// Черта происхождения выдаётся автоматически после фиксации основы и следует за
// предысторией: смена предыстории (или выбор черты у «своей») заменяет её.
// Запись в char.feats помечена origin:true — removeFeat её не трогает.
function syncOriginFeat(char) {
  if (!char || char.edition !== "2024" || !char.basicLocked) return;
  if (!Array.isArray(char.feats)) char.feats = [];
  var def = getBackgroundDef(char);
  var wantId = def ? (def.featId || "") : "";
  var wantOpt = def ? (def.featOpt || "") : "";
  var idx = -1;
  for (var i = 0; i < char.feats.length; i++) if (char.feats[i].origin) { idx = i; break; }
  var cur = idx !== -1 ? char.feats[idx] : null;
  if (cur && cur.id === wantId && (cur.opt || "") === wantOpt) return;
  if (cur) {
    // FSP-2: заклинания прежней черты происхождения уходят вместе с ней
    var _cd = (typeof getFeatDef === "function") ? getFeatDef(char, cur.id) : null;
    if (_cd && _cd.spellPick && char.spells && Array.isArray(char.spells.mySpells)) {
      var _cl = rulesFeatSpellLabel(_cd, cur);
      char.spells.mySpells = char.spells.mySpells.filter(function(s) { return !s || s.grantedBy !== _cl; });
      if (typeof renderMySpells === "function") renderMySpells();
    }
    _bgRevertFeatEffects(char, (typeof getFeatDef === "function") ? getFeatDef(char, cur.id) : null);
    char.feats.splice(idx, 1);
  }
  if (wantId && typeof luApplyFeatById === "function") {
    var name = luApplyFeatById(char, wantId, "предыстория");
    if (name) {
      var rec = char.feats[char.feats.length - 1];
      rec.origin = true;
      if (wantOpt) { rec.opt = wantOpt; rec.name = name + " (" + wantOpt + ")"; }
    }
  }
  saveToLocal();
  if (typeof renderTakenFeats === "function") renderTakenFeats();
  if (typeof recalculateHP === "function") recalculateHP();
  if (typeof updateHPDisplay === "function") updateHPDisplay();
}

// «Своя» предыстория: 3 характеристики, 2 навыка, черта происхождения.
function toggleBgCustom(field, value) {
  if (!currentId || sheetLockGuard()) return;
  var char = getCurrentChar();
  if (!char || char.background !== CUSTOM_BACKGROUND_KEY) return;
  if (char.edition !== "2024") { _toggleBgCustom14(char, field, value); return; }
  if (!char.bgCustom || !Array.isArray(char.bgCustom.abilities)) char.bgCustom = { abilities: [], skills: [], featId: "", tool: "" };
  var c = char.bgCustom;
  if (field === "featId") {
    c.featId = (c.featId === value) ? "" : value;
  } else {
    var limit = field === "abilities" ? 3 : 2;
    if (!Array.isArray(c[field])) c[field] = [];
    var pos = c[field].indexOf(value);
    if (pos !== -1) {
      c[field].splice(pos, 1);
      if (field === "abilities") _bgRevertStatChoice(char);
      if (field === "skills") _raceSkillSet(char, value, false);
    } else {
      if (c[field].length >= limit) { showToast("Уже выбрано " + limit + ". Снимите одно.", "warning"); return; }
      c[field].push(value);
      if (field === "skills") _bgCheckSkills([value]);
    }
    if (field === "abilities" && char.bgStatChoice && char.bgStatChoice.mode === "1+1+1") {
      _bgRevertStatChoice(char);
      if (c.abilities.length === 3) c.abilities.forEach(function(k) { _bgApplyStat(char, k, 1); });
    }
  }
  saveToLocal();
  calcStats();
  if (typeof updateSkillProfCount === "function") updateSkillProfCount();
  renderBackgroundExtras();
  renderClassSkills();
}

// «Собственная предыстория» 2014: умение (featureFrom — ключ предыстории-образца),
// 2 навыка, инструменты + языки в сумме не больше двух.
function _toggleBgCustom14(char, field, value) {
  if (!char.bgCustom || !Array.isArray(char.bgCustom.tools)) char.bgCustom = { skills: [], tools: [], languages: 0, featureFrom: "" };
  var c = char.bgCustom;
  if (!Array.isArray(c.skills)) c.skills = [];
  if (field === "featureFrom") {
    c.featureFrom = (c.featureFrom === value) ? "" : value;
  } else if (field === "skills") {
    var pos = c.skills.indexOf(value);
    if (pos !== -1) {
      c.skills.splice(pos, 1);
      _raceSkillSet(char, value, false);
    } else {
      if (c.skills.length >= 2) { showToast("Уже выбрано 2. Снимите одно.", "warning"); return; }
      c.skills.push(value);
      _bgCheckSkills([value]);
    }
  } else if (field === "tools" || field === "languages") {
    var tools = c.tools.slice(), langs = c.languages || 0;
    if (field === "tools") {
      var tp = tools.indexOf(value);
      if (tp !== -1) tools.splice(tp, 1); else tools.push(value);
    } else {
      langs = (langs === value) ? 0 : value;
    }
    if (tools.length + langs > 2) { showToast("Инструменты и\u00a0языки — в\u00a0сумме не\u00a0больше двух.", "warning"); return; }
    c.tools = tools;
    c.languages = langs;
    if (char.proficiencies && char.proficiencies.toolChoices) {
      Object.keys(char.proficiencies.toolChoices).forEach(function(k) {
        if (k.indexOf("bg_") === 0) delete char.proficiencies.toolChoices[k];
      });
    }
    if (char.proficiencies && char.proficiencies.languageChoices) char.proficiencies.languageChoices.background = [];
  }
  saveToLocal();
  calcStats();
  if (typeof updateSkillProfCount === "function") updateSkillProfCount();
  if (typeof renderTools === "function") renderTools();
  if (typeof renderLanguages === "function") renderLanguages();
  renderBackgroundFeature();
  renderBackgroundExtras();
  renderClassSkills();
}

// SCAG: навык предыстории на выбор (skillChoice) — отметка в листе, лимит count.
function toggleBgSkillPick(name) {
  if (!currentId || sheetLockGuard()) return;
  var char = getCurrentChar();
  var d = char && typeof BACKGROUND_SKILLS !== "undefined" && BACKGROUND_SKILLS[char.background];
  if (!d || !d.skillChoice || d.skillChoice.from.indexOf(name) === -1) return;
  if (!Array.isArray(char.bgSkillPicks)) char.bgSkillPicks = [];
  var pos = char.bgSkillPicks.indexOf(name);
  if (pos !== -1) {
    char.bgSkillPicks.splice(pos, 1);
    _raceSkillSet(char, name, false);
  } else {
    var cnt = d.skillChoice.count || 1;
    if (_skillTakenElsewhere(char, name, "bg")) { showToast("Этот навык уже есть — выберите другой.", "warning"); return; }
    if (char.bgSkillPicks.length >= cnt) { showToast("Уже выбрано " + cnt + ". Снимите одно.", "warning"); return; }
    char.bgSkillPicks.push(name);
    _bgCheckSkills([name]);
  }
  saveToLocal();
  calcStats();
  if (typeof updateSkillProfCount === "function") updateSkillProfCount();
  renderBackgroundExtras();
  renderClassSkills();
  renderRaceExtras();
}

function _renderBgCustom14(char) {
  var c = char.bgCustom || {};
  var picked = Array.isArray(c.skills) ? c.skills : [];
  var tools = Array.isArray(c.tools) ? c.tools : [];
  var langs = c.languages || 0;
  var html = '<div class="race-extras-title">' + dndIcoHtml("scroll", 14) + ' Умение предыстории</div><div class="race-extras-row">';
  var seenFeat = {}, toolOpts = [];
  Object.keys(BACKGROUND_SKILLS).forEach(function(k) {
    var d = BACKGROUND_SKILLS[k];
    if (!charHasBook(char, d.source)) return;
    (d.tools || []).forEach(function(t) { if (toolOpts.indexOf(t) === -1) toolOpts.push(t); });
    if (!d.feature || seenFeat[d.feature.name]) return;
    seenFeat[d.feature.name] = true;
    html += '<button type="button" class="race-extras-stat-pick' + (c.featureFrom === k ? " selected" : "") +
      '" title="' + escapeHtml(k) + '" onclick="toggleBgCustom(\'featureFrom\',\'' + escapeHtml(k) + '\')">' + escapeHtml(d.feature.name) + '</button>';
  });
  html += '</div>';
  html += '<div class="race-extras-title">' + dndIcoHtml("check", 14) + ' Навыки (2)</div><div class="race-extras-row">';
  skills.concat(_pickCustomSkills(char)).forEach(function(sk) {
    html += '<button type="button" class="race-extras-stat-pick' + (picked.indexOf(sk.name) !== -1 ? " selected" : "") +
      '" onclick="toggleBgCustom(\'skills\',\'' + escapeHtml(sk.name) + '\')">' + escapeHtml(sk.name) + '</button>';
  });
  html += '</div>';
  html += '<div class="race-extras-title">' + dndIcoHtml("box", 14) + ' Инструменты и\u00a0языки (' + (tools.length + langs) + '/2)</div><div class="race-extras-row">';
  toolOpts.forEach(function(t) {
    html += '<button type="button" class="race-extras-stat-pick' + (tools.indexOf(t) !== -1 ? " selected" : "") +
      '" onclick="toggleBgCustom(\'tools\',\'' + escapeHtml(t) + '\')">' + escapeHtml(t) + '</button>';
  });
  [1, 2].forEach(function(n) {
    html += '<button type="button" class="race-extras-stat-pick' + (langs === n ? " selected" : "") +
      '" onclick="toggleBgCustom(\'languages\',' + n + ')">' + (n === 1 ? "Язык" : "Два языка") + '</button>';
  });
  html += '</div>';
  return html;
}

// Стартовое снаряжение предыстории: вариант А — предметы + монеты, Б — 50 зм. Один раз.
function giveBackgroundEquipment(variant) {
  if (!currentId || sheetLockGuard()) return;
  var char = getCurrentChar();
  var def = char && getBackgroundDef(char);
  if (!def || char.bgEquipGiven) return;
  var eq = def.equipment || {};
  if (!char.coins) char.coins = { cp:0, sp:0, ep:0, gp:0, pp:0 };
  if (!char.inventory) char.inventory = { weapon:[], armor:[], potion:[], scroll:[], tool:[], material:[], other:[] };
  var given = [];
  if (variant === "a") {
    (eq.a || []).forEach(function(it) {
      var w = (typeof WEAPON_PRESETS !== "undefined") && WEAPON_PRESETS.find(function(x) { return x.name === it.name; });
      if (w) {
        // PLAY2-3 (PT-078): как в 2014 — и в Сумку, и в оружие на «Бою»
        if (!Array.isArray(char.weapons)) char.weapons = [];
        placeStartingItem(char, ((it.qty || 1) > 1 ? it.qty + " " : "") + w.name);
      } else {
        var g = (typeof window !== "undefined" && Array.isArray(window.GEAR_CATALOG))
          ? window.GEAR_CATALOG.find(function(x) { return x.name === it.name; }) : null;
        var cat = (g && char.inventory[g.cat]) ? g.cat : "other";
        char.inventory[cat].push({ name: it.name, qty: it.qty || 1, weight: g ? (g.weight || 0) : 0,
          slots: g ? g.slots : undefined, location: "backpack", desc: g ? (g.desc || "") : "" });
      }
      given.push(it.name + ((it.qty || 1) > 1 ? " ×" + it.qty : ""));
    });
    char.coins.gp = (char.coins.gp || 0) + (eq.aGold || 0);
    if (eq.aGold) given.push(eq.aGold + " зм");
  } else {
    char.coins.gp = (char.coins.gp || 0) + (eq.bGold || 50);
    given.push((eq.bGold || 50) + " зм");
  }
  char.bgEquipGiven = true;
  saveToLocal();
  if (typeof renderInventory === "function") renderInventory();
  if (typeof renderWeapons === "function") renderWeapons();
  if (typeof updateInventoryWeight === "function") updateInventoryWeight();
  safeSet("coin-gp", char.coins.gp);
  if (typeof calcCoinWeight === "function") calcCoinWeight();
  showToast("Снаряжение предыстории: " + given.join(", "), "success");
  renderBackgroundExtras();
  renderClassSkills();
}

// Панель предыстории 2024 под селектом: показывается после фиксации основы
// (как видовые выборы), правки — пока лист не зафиксирован.
function renderBackgroundExtras() {
  scheduleCreationTodo();
  var panel = panelNode("bg-extras-panel");
  var char = currentId ? getCurrentChar() : null;
  if (char && char.edition !== "2024" && char.basicLocked && char.background === CUSTOM_BACKGROUND_KEY) {
    _setExtrasHtml(panel, _renderBgCustom14(char));
    panel.style.display = "flex";
    return;
  }
  var d14 = (char && char.edition !== "2024" && char.basicLocked && typeof BACKGROUND_SKILLS !== "undefined") ? BACKGROUND_SKILLS[char.background] : null;
  if (d14 && d14.skillChoice) {
    var sp = Array.isArray(char.bgSkillPicks) ? char.bgSkillPicks : [];
    var cnt = d14.skillChoice.count || 1;
    var h14 = '<div class="race-extras-title">' + dndIcoHtml("check", 14) + ' Навыки предыстории на\u00a0выбор (' + cnt + ')</div><div class="race-extras-row">';
    var bgHide = _pickHide("bg", sp.length >= cnt);
    d14.skillChoice.from.forEach(function(sn) {
      if (bgHide && sp.indexOf(sn) === -1) return;
      var bgBusy = sp.indexOf(sn) === -1 && _skillTakenElsewhere(char, sn, "bg");
      h14 += '<button type="button" class="race-extras-stat-pick' + (sp.indexOf(sn) !== -1 ? " selected" : "") + '"' +
        (bgBusy ? ' disabled title="Уже есть от\u00a0расы или\u00a0класса"' : '') +
        ' onclick="toggleBgSkillPick(\'' + escapeHtml(sn) + '\')">' + escapeHtml(sn) + '</button>';
    });
    if (bgHide) h14 += _pickExpandBtn("bg");
    h14 += '<span style="margin-left:auto;color:var(--text-dim);font-size:var(--fs-14);">Выбрано: ' + sp.length + '/' + cnt + '</span></div>';
    if (sp.length < cnt) h14 += '<div class="race-extras-warn">Навыки предыстории выбраны не\u00a0все — осталось ' + (cnt - sp.length) + '.</div>';
    if (typeof renderBgEquip14 === "function" && !(typeof creatorHostsPanels === "function" && creatorHostsPanels())) h14 += renderBgEquip14(char);
    _setExtrasHtml(panel, h14);
    panel.style.display = "flex";
    return;
  }
  var eq14 = (char && char.edition !== "2024" && typeof renderBgEquip14 === "function" && !(typeof creatorHostsPanels === "function" && creatorHostsPanels())) ? renderBgEquip14(char) : "";
  if (eq14) { _setExtrasHtml(panel, eq14); panel.style.display = "flex"; return; }
  if (!char || char.edition !== "2024" || !char.basicLocked) { panel.style.display = "none"; panel.innerHTML = ""; return; }
  var def = getBackgroundDef(char);
  if (!def) { panel.style.display = "none"; panel.innerHTML = ""; return; }
  syncOriginFeat(char);
  if (!char.bgStatChoice || typeof char.bgStatChoice !== "object") char.bgStatChoice = { mode: "2+1", alloc: {} };
  var locked = isSheetLocked(char);
  var html = "";

  if (def.custom) {
    var c = (char.bgCustom && Array.isArray(char.bgCustom.abilities)) ? char.bgCustom : { abilities: [], skills: [], featId: "" };
    html += '<div class="race-extras-title">' + dndIcoHtml("trend", 14) + ' Характеристики своей предыстории (3)</div><div class="race-extras-row">';
    Object.keys(_BG_STAT_SHORT).forEach(function(k) {
      html += '<button type="button" class="race-extras-stat-pick' + (c.abilities.indexOf(k) !== -1 ? " selected" : "") +
        '" onclick="toggleBgCustom(\'abilities\',\'' + k + '\')">' + _BG_STAT_SHORT[k] + '</button>';
    });
    html += '</div>';
    html += '<div class="race-extras-title">' + dndIcoHtml("check", 14) + ' Навыки (2)</div><div class="race-extras-row">';
    skills.concat(_pickCustomSkills(char)).forEach(function(sk) {
      html += '<button type="button" class="race-extras-stat-pick' + (c.skills.indexOf(sk.name) !== -1 ? " selected" : "") +
        '" onclick="toggleBgCustom(\'skills\',\'' + escapeHtml(sk.name) + '\')">' + escapeHtml(sk.name) + '</button>';
    });
    html += '</div>';
    html += '<div class="race-extras-title">' + dndIcoHtml("target", 14) + ' Черта происхождения</div><div class="race-extras-row">';
    (edData(char).FEATS_DATA || []).filter(function(f) { return f.category === "origin"; }).forEach(function(f) {
      html += '<button type="button" class="race-extras-stat-pick' + (c.featId === f.id ? " selected" : "") +
        '" onclick="toggleBgCustom(\'featId\',\'' + f.id + '\')">' + escapeHtml(f.name) + '</button>';
    });
    html += '</div>';
  }

  var abilities = def.abilities || [];
  if (abilities.length === 3) {
    var mode = char.bgStatChoice.mode;
    var alloc = char.bgStatChoice.alloc || {};
    var v = (typeof validateBgStatChoice === "function") ? validateBgStatChoice(def, char.bgStatChoice) : { complete: true };
    html += '<div class="race-extras-title">' + dndIcoHtml("trend", 14) + ' Характеристики от\u00a0предыстории</div>';
    html += '<div class="race-extras-row">' +
      '<button type="button" class="race-extras-stat-pick' + (mode === "2+1" ? " selected" : "") + '" onclick="setBgStatMode(\'2+1\')">+2 / +1</button>' +
      '<button type="button" class="race-extras-stat-pick' + (mode === "1+1+1" ? " selected" : "") + '" onclick="setBgStatMode(\'1+1+1\')">+1 / +1 / +1</button>' +
      '</div>';
    html += '<div class="race-extras-row">';
    abilities.forEach(function(k) {
      html += '<button type="button" class="race-extras-stat-pick' + (alloc[k] ? " selected" : "") +
        '" onclick="toggleBgStat(\'' + k + '\')">' + _bgStatShort(k) + (alloc[k] ? " +" + alloc[k] : "") + '</button>';
    });
    html += '<span style="margin-left:auto;color:var(--text-dim);font-size:var(--fs-14);">' +
      (v.complete ? dndIcoHtml("check", 13) + " распределено" : "не\u00a0распределено") + '</span></div>';
  }

  var of = (char.feats || []).find(function(f) { return f.origin; });
  html += '<div class="race-extras-title">' + dndIcoHtml("target", 14) + ' Черта происхождения</div><div class="race-extras-row">' +
    (of ? '<span class="btn btn-text btn-sm race-extras-btn done">' + dndIcoHtml("check", 13) + ' ' + escapeHtml(of.name) + '</span>'
        : '<span style="color:var(--text-dim);font-size:var(--fs-14);">не\u00a0выбрана</span>') + '</div>';

  if (def.equipment && !def.custom && !(typeof creatorHostsPanels === "function" && creatorHostsPanels())) {
    var eq = def.equipment;
    html += '<div class="race-extras-title">' + dndIcoHtml("box", 14) + ' Стартовое снаряжение</div><div class="race-extras-row">';
    if (char.bgEquipGiven) {
      html += '<span class="btn btn-text btn-sm race-extras-btn done">' + dndIcoHtml("check", 13) + ' Снаряжение выдано</span>';
    } else if (!locked) {
      var listA = (eq.a || []).map(function(it) { return it.name + ((it.qty || 1) > 1 ? " ×" + it.qty : ""); }).join(", ");
      html += '<button class="btn btn-text btn-sm race-extras-btn" onclick="giveBackgroundEquipment(\'a\')" title="' + escapeHtml(listA) + '">Вариант А: набор + ' + (eq.aGold || 0) + ' зм</button>' +
        '<button class="btn btn-text btn-sm race-extras-btn" onclick="giveBackgroundEquipment(\'b\')">Вариант Б: ' + (eq.bGold || 50) + ' зм</button>';
    }
    html += '</div>';
  }

  _setExtrasHtml(panel, html);
  panel.style.display = html ? "flex" : "none";
}

// ============================================
// БРОНЯ: авто-расчёт КД по выбору брони
// ============================================
// Значение списка брони ↔ combat.armorId; «inv:<имя>» — доспех из инвентаря (+ armorItem).
function _armorValue(char) {
  var c = char.combat || {}, it = rulesArmorItem(char, c.armorItem, c.armorId);
  return it ? "inv:" + it.name : (c.armorId || "none");
}
function _armorSet(char, v) {
  v = v || "none";
  // ручной КД помнит прежний доспех — для «Вернуть расчёт»
  if (v === "custom" && char.combat.armorId !== "custom") char.combat.armorAuto = char.combat.armorItem ? "inv:" + char.combat.armorItem : (char.combat.armorId || "none");
  if (v.indexOf("inv:") !== 0) { char.combat.armorId = v; char.combat.armorItem = ""; return; }
  var nm = v.slice(4);
  var item = ((char.inventory && char.inventory.armor) || []).find(function(it) { return it && it.name === nm; });
  var base = item ? rulesItemArmor(item).base : "";
  var ok = !!base && base !== "shield";
  char.combat.armorId = ok ? base : "none";
  char.combat.armorItem = ok ? nm : "";
}

/** Доспехи из инвентаря с известной основой: [{ name, ac }]. */
function _armorInvOptions(char) {
  var seen = {};
  return ((char.inventory && char.inventory.armor) || []).map(function(it) {
    if (!it || seen[it.name]) return null;
    var a = rulesItemArmor(it);
    var p = a.base && a.base !== "shield" ? ARMOR_PRESETS.find(function(x) { return x.id === a.base; }) : null;
    if (!p) return null;
    seen[it.name] = true;
    return { name: it.name, ac: p.baseAC + a.bonus };
  }).filter(Boolean);
}
// Селект брони на листе: пресеты + группа «Из инвентаря» (доспехи с известной основой).
function renderArmorSelect(char) {
  var c = char.combat || {};
  var shItem = c.hasShield ? rulesArmorItem(char, c.shieldItem, "shield") : null;
  var lbl = $("char-shield-lbl");
  if (lbl) lbl.textContent = shItem ? shItem.name + " (+" + (2 + rulesItemArmor(shItem).bonus) + ")" : "Щит (+2)";
  var sel = $("char-armor");
  if (!sel || !sel.querySelector || typeof ARMOR_PRESETS === "undefined") { safeSet("char-armor", c.armorId || "none"); return; }
  var old = sel.querySelector("optgroup[data-inv]");
  if (old) old.remove();
  var opts = _armorInvOptions(char);
  if (opts.length) {
    var og = document.createElement("optgroup");
    og.label = "Из\u00a0инвентаря";
    og.setAttribute("data-inv", "1");
    opts.forEach(function(o) {
      var op = document.createElement("option");
      op.value = "inv:" + o.name;
      op.textContent = "🎒 " + o.name + " (КД " + o.ac + ")";
      og.appendChild(op);
    });
    sel.insertBefore(og, sel.querySelector('option[value="custom"]'));
  }
  sel.value = _armorValue(char);
}

// Выбор брони на листе надевает предмет из инвентаря; прежний надетый доспех — в рюкзак.
function onArmorPick(v) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var prev = rulesArmorItem(char, char.combat.armorItem, char.combat.armorId);
  _armorSet(char, v);
  safeSet("char-armor", _armorValue(char));
  var cur = rulesArmorItem(char, char.combat.armorItem, char.combat.armorId);
  if (prev === cur) return;
  if (prev && prev.location === "worn") prev.location = "backpack";
  if (cur) cur.location = "worn";
  if (typeof renderInventory === "function") renderInventory();
}

// Щит на листе: включение берёт щит из инвентаря (+N), выключение убирает его в рюкзак.
function onShieldPick(on) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  on = !!on;
  var cur = rulesArmorItem(char, char.combat.shieldItem, "shield");
  if (!on) {
    if (cur && (cur.location === "worn" || cur.location === "wielded")) cur.location = "backpack";
    char.combat.shieldItem = "";
  } else if (!cur) {
    var list = ((char.inventory && char.inventory.armor) || []).filter(function(it) { return it && rulesItemArmor(it).base === "shield"; });
    cur = list.find(function(it) { return it.location === "worn" || it.location === "wielded"; }) || list[0] || null;
    if (cur) { cur.location = "wielded"; char.combat.shieldItem = cur.name; }
  }
  char.combat.hasShield = on;
  safeSetChecked("char-shield", on);
  renderArmorSelect(char);
  if (typeof renderInventory === "function") renderInventory();
}

function onArmorChange() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  _armorSet(char, _armorValue(char));
  var armorId = char.combat.armorId;
  var hasShield = char.combat.hasShield = !!char.combat.hasShield;
  if (armorId === "custom") { saveToLocal(); return; } // manual mode - don't recalc
  // FIN-3: единый расчёт КД + бейджи помех делает calculateAC (не дублируем формулу).
  calculateAC();
  var preset = (typeof ARMOR_PRESETS !== "undefined") && ARMOR_PRESETS.find(function(a) { return a.id === armorId; });
  if (preset && typeof armorPenalties === "function" && typeof showToast === "function") {
    var pen = armorPenalties(char, preset);
    var warns = [];
    if (pen.slowed) warns.push("СИЛ < " + preset.strReq + " → скорость −10\u00a0фт");
    if (pen.stealthDisadv) warns.push("помеха на\u00a0Скрытность");
    if (warns.length) showToast("⚠️ " + preset.name + ": " + warns.join(", "), "warn");
  }
  // AUD-8 (L34): щит занимает руку — двуручное оружие в руках с ним не держится (PHB стр.147)
  if (hasShield && typeof showToast === "function") {
    var inHand = ((char.inventory && char.inventory.weapon) || []).filter(function(it) { return it && it.location === "wielded"; }).map(function(it) { return it.name; });
    var twoH = (char.weapons || []).find(function(w) { return w && inHand.indexOf(w.name) !== -1 && String(w.notes || "").toLowerCase().indexOf("двуручн") !== -1; });
    if (twoH) showToast("⚠️ Щит и\u00a0двуручное оружие (" + twoH.name + ") вместе не\u00a0держатся — уберите одно из\u00a0рук", "warn");
  }
  saveToLocal();
  updateStatusBar();
}

function onManualAC(v) {
  var char = currentId ? getCurrentChar() : null;
  if (!char) return;
  char.combat.ac = parseInt(v, 10) || 10;
  _armorSet(char, "custom");
  safeSet("char-armor", "custom");
  updateChar();
}

// Ручной КД — один и тот же для листа и шага мастера «Числа и владения»
function setManualAC(v) {
  var n = parseInt(v, 10);
  if (!currentId || !(n >= 1)) return;
  safeSet("combat-ac", n);
  onManualAC(n);
  calculateAC(); // шапка
  updateStatusBar();
}
// Доспех, к которому вернётся расчёт: прежний, если он ещё есть, иначе надетый из инвентаря
function _armorAutoValue(char) {
  var v = char.combat.armorAuto || "";
  var inv = ((char.inventory && char.inventory.armor) || []).filter(function(it) {
    var b = it && rulesItemArmor(it).base;
    return b && b !== "shield";
  });
  if (v.indexOf("inv:") === 0 ? inv.some(function(it) { return "inv:" + it.name === v; })
    : v === "none" || ARMOR_PRESETS.some(function(a) { return a.id === v && v !== "custom"; })) return v;
  var worn = inv.find(function(it) { return it.location === "worn"; });
  return worn ? "inv:" + worn.name : "none";
}
function restoreAutoAC() {
  var char = currentId ? getCurrentChar() : null;
  if (!char || char.combat.armorId !== "custom") return;
  renderArmorSelect(char);
  onArmorPick(_armorAutoValue(char));
  updateChar();
  calculateAC();
  saveToLocal();
  updateStatusBar();
}

function onManualMaxHP(v) {
  if (!currentId) return;
  if (sheetLockGuard()) return;
  var char = getCurrentChar();
  if (!char) return;
  var val = parseInt(v, 10) || 0;
  if (val < 1) return;
  // AUD-4 (R3): ручная база переживает загрузку; бонусы черт и кастов остаются поверх
  var castB = 0;
  (char.activeSpellEffects || []).forEach(function(i) { if (i.hpMaxBonus) castB += i.hpMaxBonus; });
  char.combat.hpMaxManual = Math.max(1, val - castB - featHpPerLevel(char) * (char.level || 1) - featHpFlat(char));
  char.combat.hpMax = val;
  // also sync hidden field
  safeSet("hp-max", val);
  if (char.combat.hpCurrent > val) {
    char.combat.hpCurrent = val;
    safeSet("hp-current", val);
  }
  saveToLocal();
  updateHPDisplay();
}


function calcCoinWeight() {
const totalCoins = COIN_ORDER.reduce(function(sum, o) { return sum + _coinOf(o[0]); }, 0);
const weight = (totalCoins / 50).toFixed(2);
const coinWeightEl = $("coin-weight");
if (coinWeightEl) coinWeightEl.innerText = "Вес монет: " + weight + " фнт";
updateInventoryWeight();
}

// ── Попап активных состояний ──
function getActiveConditionsForRender() {
  var out = { baseConditions: [], exhLevel: 0, buffs: [], debuffs: [] };
  var char = (typeof getCurrentChar === 'function') ? getCurrentChar() : null;
  if (!char) return out;
  if (char.conditions && typeof CONDITIONS !== 'undefined') {
    // E24-1: резолвим состояния по редакции персонажа (фолбэк 2014).
    var _cs = (typeof edData === 'function') ? edData(char).CONDITIONS : CONDITIONS;
    char.conditions.forEach(function(condId) {
      if (condId.indexOf('exhaustion_') !== -1) {
        var lvl = parseInt(condId.split('_')[1], 10);
        if (lvl > out.exhLevel) out.exhLevel = lvl;
      } else {
        var c = _cs.find(function(x) { return x.id === condId; });
        if (c) out.baseConditions.push(c);
      }
    });
  }
  if (char.effects && typeof EFFECTS_DATA !== 'undefined') {
    char.effects.forEach(function(effectId) {
      var e = EFFECTS_DATA.find(function(x) { return x.id === effectId; });
      if (!e) return;
      if (e.type === 'buff') out.buffs.push(e);
      else out.debuffs.push(e);
    });
  }
  return out;
}
window.getActiveConditionsForRender = getActiveConditionsForRender;

function toggleConditionsPopup() {
  if (currentScreenName() === "conditions") closeConditionsPopup();
  else openConditionsPopup();
}
// ЛИСТ-1: экран «Состояния и эффекты»; на запертом листе здесь же блок правки #cond-manage
function openConditionsPopup() {
  var char = getCurrentChar();
  if (!char) return;
  renderConditionsPopup();
  if (currentScreenName() !== "conditions") {
    _condSort = { conditions: (char.conditions || []).slice(), effects: (char.effects || []).slice() };
    renderConditionsGrid();
    renderEffectsGrid();
  }
  var host = $("cond-manage-screen");
  if (host && !host.querySelector('.accordion-toggle[aria-expanded="true"]')) {
    var first = host.querySelector(".accordion-toggle");
    if (first) toggleAccordion(first);
  }
  showScreen("conditions");
}
function closeConditionsPopup() {
  if (currentScreenName() === "conditions") screenBack();
}
// Перерисовка списка после «Снять»: фокус остаётся на той же позиции, а не падает на body
function renderConditionsPopup() {
  var box = $("cond-active");
  if (!box) return;
  var at = Array.prototype.indexOf.call(box.querySelectorAll("button"), document.activeElement);
  _renderCondActive();
  if (at < 0) return;
  var btns = box.querySelectorAll("button");
  var next = btns[Math.min(at, btns.length - 1)] || document.querySelector("#screen-conditions .page-back");
  if (next) next.focus({ preventScroll: true });
}
function _renderCondActive() {
  var list = $("cond-active");
  if (!list) return;
  list.innerHTML = "";
  var data = getActiveConditionsForRender();
  var baseConditions = data.baseConditions;
  var exhLevel = data.exhLevel;
  var buffs = data.buffs;
  var debuffs = data.debuffs;
  var char = getCurrentChar();
  var concName = char && char.concentration;
  var ritEl = $("status-ritual");
  var ritOn = ritEl && !ritEl.classList.contains("hidden");
  // MOB-1: концентрация и ритуал — первыми строками, с действием
  if (concName) {
    var cGroup = document.createElement("div");
    cGroup.className = "popup-group";
    cGroup.innerHTML = '<div class="popup-group-label">' + dndIcoHtml("focus", 13) + ' Концентрация</div>' +
      '<div class="popup-group-row"><span class="popup-row-name">' + escapeHtml(concName) + '</span>' +
      '<button type="button" class="popup-row-act" onclick="openConcDetails()">Подробнее</button></div>';
    list.appendChild(cGroup);
  }
  if (ritOn) {
    var rGroup = document.createElement("div");
    rGroup.className = "popup-group";
    rGroup.innerHTML = '<div class="popup-group-label">' + dndIcoHtml("history", 13) + ' Ритуал</div>' +
      '<div class="popup-group-row"><span class="popup-row-name">' + escapeHtml($("status-ritual-name").textContent) +
      ' · <span class="popup-ritual-timer">' + escapeHtml($("status-ritual-timer").textContent) + '</span></span>' +
      '<button type="button" class="popup-row-act" onclick="cancelRitual()">Отменить</button></div>';
    list.appendChild(rGroup);
  }
  if (concName || ritOn) { /* есть что показать */ }
  else if (!baseConditions.length && !exhLevel && !buffs.length && !debuffs.length) {
    var injured = char ? rulesInjuries(char).length : 0;
    list.innerHTML = '<p class="ag-note">Нет активных состояний и эффектов' + (injured ? ' · травмы: ' + injured : '') + '</p>';
    return;
  }
  function addGroup(cls, ico, title, rows) {
    if (!rows.length) return;
    var g = document.createElement("div");
    g.className = "popup-group";
    g.innerHTML = '<div class="popup-group-label' + cls + '">' + dndIcoHtml(ico, 13) + ' ' + title + '</div>' + rows.join("");
    list.appendChild(g);
  }
  function row(ico, name, dur, act) {
    return '<div class="popup-group-row">' + ico +
      '<span class="popup-row-name">' + escapeHtml(name) + '</span>' +
      (dur ? '<span class="cond-active-dur">' + escapeHtml(dur) + '</span>' : '') +
      '<button type="button" class="popup-row-act" onclick="' + act + '" aria-label="Снять: ' + escapeHtml(name) + '">Снять</button></div>';
  }
  var condRows = baseConditions.map(function(c) {
    return row(getConditionChipIcon(c.id), stripLeadingEmoji(c.name), "", "toggleCondition('" + c.id + "')");
  });
  if (exhLevel > 0) condRows.push(row(getConditionChipIcon("exhaustion_" + exhLevel),
    "Истощение " + exhLevel + (exhLevel >= 6 ? " — смерть" : "/6"), "", "adjustExhaustion(-" + exhLevel + ")"));
  function fxRow(e) {
    var dur = (char && char.edition === "2024" && e.duration2024) || e.duration;
    return row("", e.name.replace(/^[^0-9A-Za-zА-Яа-яЁё«]+/, ""), dur, "toggleEffect('" + e.id + "')");
  }
  addGroup("", "alert", "Состояния", condRows);
  addGroup(" buff", "sparkle", "Баффы", buffs.map(fxRow));
  addGroup(" debuff", "skull", "Дебаффы", debuffs.map(fxRow));
}
