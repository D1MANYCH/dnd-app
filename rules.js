// ============================================================
// rules.js — Чистые расчёты правил D&D 5e: без DOM, без сохранения,
// без бросков. Всё, что зависит только от аргументов и таблиц данных.
// Покрыто проверками: tests/rules-cases.js (браузер — tests.html, node — tests/headless.js)
// ============================================================

// ── Характеристики и мастерство ─────────────────────────────
function getProficiencyBonus(level) {
if (level >= 17) return 6;
if (level >= 13) return 5;
if (level >= 9) return 4;
if (level >= 5) return 3;
return 2;
}
function getMod(val) { return Math.floor((val - 10) / 2); }
function formatMod(val) { return val >= 0 ? "+" + val : "" + val; }

// 🔧 ИСПРАВЛЕНИЕ: Правильный расчёт ХП по правилам D&D 5e
function calculateMaxHP(level, conMod, hitDie) {
if (level < 1) return 0;
const level1HP = hitDie + conMod;
const avgPerLevel = Math.floor(hitDie / 2) + 1;
const additionalHP = (level - 1) * (avgPerLevel + conMod);
return level1HP + additionalHP;
}

// AUD-4: классы для расчёта ХП и костей — char.classes, иначе legacy char.class/level
function _hpClassEntries(char) {
  var ed = (typeof edData === "function") ? edData(char) : null;
  var list = (char.classes && char.classes.length) ? char.classes
    : [{ class: char.class, level: char.level || 1, hitDie: ((char.combat && char.combat.hpDice) || "").match(/[кK](\d+)/)?.[1] }];
  return list.map(function(c) {
    var die = (ed && ed.CLASS_HIT_DICE && ed.CLASS_HIT_DICE[c.class]) || parseInt(c.hitDie, 10) || 8;
    return { class: c.class, level: parseInt(c.level, 10) || 0, subclass: c.subclass || "", hitDie: die };
  });
}

// AUD-4 (R2, R10, R11): авто-база максимума ХП без бонусов черт и кастов.
// PHB стр.15/163: первый класс — полная кость на 1 уровне, дальше среднее + ТЕЛ
// по кости каждого класса. Холмовой дварф: +1 за уровень (PHB стр.20).
// «Драконья устойчивость»: +1 за уровень чародея (PHB стр.102).
function rulesMaxHPBase(char, conMod) {
  var entries = _hpClassEntries(char);
  var total = 0, level = 0;
  entries.forEach(function(c, i) {
    if (c.level < 1) return;
    level += c.level;
    total += (i === 0) ? calculateMaxHP(c.level, conMod, c.hitDie) : c.level * (Math.floor(c.hitDie / 2) + 1 + conMod);
    // E24-15: в 2024 «Драконья устойчивость» — умение 3 ур. (+3, далее +1 за уровень чародея)
    if (c.class === "Чародей" && c.subclass === "Драконья кровь" && (char.edition !== "2024" || c.level >= 3)) total += c.level;
  });
  // АУД4-5 (R1): «Дварфийская выдержка» 2024 — у любого дварфа (PHB24 с.183)
  if (char.race === "Холмовой дварф" || (char.edition === "2024" && char.race === "Дварф")) total += level;
  return total;
}

function rulesHasClass(char) {
  return !!(char && (char.class || (char.classes || []).some(function(c) { return c && c.class; })));
}

// AUD-4 (R12): пул костей хитов по размеру {10:1, 6:2} (PHB стр.163)
function rulesHitDicePool(char) {
  var pool = {};
  _hpClassEntries(char).forEach(function(c) {
    if (c.level > 0) pool[c.hitDie] = (pool[c.hitDie] || 0) + c.level;
  });
  return pool;
}

function _hdSizesDesc(pool) {
  return Object.keys(pool).map(Number).sort(function(a, b) { return b - a; });
}

// Потраченные кости по размеру. Нет разбивки или она расходится с hpDiceSpent
// (старые сохранения) — раскладываем общее число, начиная с крупных костей.
function rulesHitDiceSpentBy(char) {
  var pool = rulesHitDicePool(char);
  var by = char.combat.hpDiceSpentBy;
  var total = Math.max(0, parseInt(char.combat.hpDiceSpent, 10) || 0);
  var out = {}, sum = 0;
  if (by && typeof by === "object") {
    _hdSizesDesc(pool).forEach(function(d) {
      var n = Math.min(pool[d], Math.max(0, parseInt(by[d], 10) || 0));
      if (n) { out[d] = n; sum += n; }
    });
  }
  if (sum !== total) {
    out = {}; sum = 0;
    _hdSizesDesc(pool).forEach(function(d) {
      var n = Math.min(pool[d], total - sum);
      if (n > 0) { out[d] = n; sum += n; }
    });
  }
  char.combat.hpDiceSpentBy = out;
  char.combat.hpDiceSpent = sum;
  return out;
}

// Подпись пула: «1к8» для одного класса, «1к10 + 2к6» для мультикласса
function rulesHitDiceLabel(char) {
  // PLAY-1 (PT-018): без класса кости хитов нет
  if (!rulesHasClass(char)) return "—";
  var pool = rulesHitDicePool(char);
  var sizes = _hdSizesDesc(pool);
  if (sizes.length <= 1) return "1к" + (sizes[0] || 8);
  return sizes.map(function(d) { return pool[d] + "к" + d; }).join(" + ");
}

// Какие кости тратятся следующими (крупные первыми), не больше доступных
function rulesPickHitDice(char, count) {
  var pool = rulesHitDicePool(char);
  var by = rulesHitDiceSpentBy(char);
  var picked = [];
  _hdSizesDesc(pool).forEach(function(d) {
    var left = pool[d] - (by[d] || 0);
    while (left > 0 && picked.length < count) { picked.push(d); left--; }
  });
  return picked;
}

// AUD-15 (L1): ручной выбор — запрошенные размеры костей, не больше оставшихся каждого размера
function rulesClampHitDice(char, dice) {
  var pool = rulesHitDicePool(char);
  var by = rulesHitDiceSpentBy(char);
  var left = {};
  Object.keys(pool).forEach(function(d) { left[d] = pool[d] - (by[d] || 0); });
  return (dice || []).filter(function(d) {
    if (left[d] > 0) { left[d]--; return true; }
    return false;
  });
}

// AUD-15 (R14): ритуал — время накладывания + 10 минут (PHB стр. 202), в минутах
function rulesRitualMinutes(time) {
  var m = String(time || "").match(/(\d+)\s*(минут|час)/);
  var cast = m ? parseInt(m[1], 10) * (m[2] === "час" ? 60 : 1) : 0;
  return cast + 10;
}

// AUD-4 (L19): одна формула кости хитов — бросок + ТЕЛ, не меньше 0 (PHB стр.186)
function rulesHitDieHeal(roll, conMod) {
  return Math.max(0, roll + conMod);
}

// Тратит кости: rolls[i] — бросок кости dice[i] (из rulesPickHitDice).
// Мутирует ХП и потраченные кости, возвращает сводку.
function rulesSpendHitDice(char, dice, rolls) {
  var conMod = rulesStatMod(char, "con");
  var by = rulesHitDiceSpentBy(char);
  var hpBefore = parseInt(char.combat.hpCurrent, 10) || 0;
  var hpHealed = 0, rollLog = [];
  dice.forEach(function(d, i) {
    var r = rolls[i] || 0;
    var t = rulesHitDieHeal(r, conMod);
    hpHealed += t;
    rollLog.push(r + ((conMod >= 0 ? "+" : "") + conMod) + "=" + t);
    by[d] = (by[d] || 0) + 1;
  });
  char.combat.hpDiceSpentBy = by;
  char.combat.hpDiceSpent = (char.combat.hpDiceSpent || 0) + dice.length;
  char.combat.hpCurrent = Math.min(hpBefore + hpHealed, rulesEffectiveHpMax(char));
  // АУД4-4 (H1): выход из 0 ХП — как при лечении (сброс отметок, снятие «без сознания»)
  if (hpBefore <= 0 && char.combat.hpCurrent > 0) rulesRegainFromZero(char);
  return { hpBefore: hpBefore, hpAfter: char.combat.hpCurrent, hpHealed: char.combat.hpCurrent - hpBefore, rollLog: rollLog, conMod: conMod };
}

// ── Классы и мультикласс ────────────────────────────────────
// Мультикласс живёт в char.classes[]; char.class и char.level — legacy-поля,
// где class всегда ПЕРВЫЙ класс, а level — СУММА уровней всех классов.
// Умения, подклассы и заряды зависят от уровня класса, а не от суммарного.

/** Уровень конкретного класса персонажа (0, если класса нет) */
function charClassLevel(char, className) {
  if (!char || !className) return 0;
  if (char.classes && char.classes.length > 0) {
    var entry = char.classes.find(function(c) { return c && c.class === className; });
    return entry ? (entry.level || 0) : 0;
  }
  return char.class === className ? (char.level || 0) : 0;
}

/** Есть ли у персонажа такой класс — без оглядки на его уровень */
function charHasClass(char, className) {
  if (!char || !className) return false;
  if (char.classes && char.classes.length > 0) {
    return char.classes.some(function(c) { return c && c.class === className; });
  }
  return char.class === className;
}

/** Уровень класса с оглядкой на legacy-вызов: у одноклассового переданный
 *  level и есть уровень класса (так зовут тесты и старый код листа). */
function charClassLevelOr(char, className, level) {
  if (!char) return 0;
  if (char.classes && char.classes.length > 0) return charClassLevel(char, className);
  if (char.class !== className) return 0;
  return level || char.level || 0;
}

/** Кубы Скрытой атаки по уровню плута: половина уровня вверх (PHB 2014 стр. 96). */
function rulesSneakDice(level) { return Math.ceil((level || 0) / 2) + "к6"; }

/** Заработанные АСИ по каждому классу: [{cls, level}].
 *  Расписание ASI_LEVELS отсчитывается от уровня КЛАССА (PHB, «Мультиклассирование»). */
function charAsiSlots(char) {
  var out = [];
  if (!char) return out;
  getCharClassPairs(char).forEach(function(p) {
    var lvl = charClassLevel(char, p.cls);
    var sched = edData(char).ASI_LEVELS[p.cls] || edData(char).ASI_LEVELS["default"] || [];
    sched.forEach(function(l) {
      if (l <= lvl) out.push({ cls: p.cls, level: l });
    });
  });
  return out;
}

/** E24-8: уровни эпического дара (2024, 19 ур.) — фича «Эпический дар» в таблице класса.
 *  Отдельно от charAsiSlots: ASI_LEVELS 19 не содержит, а выбор на этом уровне такой же. */
function charEpicSlots(char) {
  var out = [];
  if (!char) return out;
  var CF = edData(char).CLASS_FEATURES;
  getCharClassPairs(char).forEach(function(p) {
    var lvl = charClassLevel(char, p.cls);
    var tbl = CF[p.cls];
    if (!tbl) return;
    for (var l = 1; l <= lvl; l++) {
      if (Array.isArray(tbl[l]) && tbl[l].some(function(f){ return f && f.name === "Эпический дар"; })) {
        out.push({ cls: p.cls, level: l });
      }
    }
  });
  return out;
}

/** Классы, доросшие до выбора подкласса, у которых он не выбран: [{cls, at}] */
function charSubclassPending(char) {
  var out = [];
  if (!char) return out;
  getCharClassPairs(char).forEach(function(p) {
    var at = edData(char).SUBCLASS_LEVEL[p.cls];
    if (!at || p.sub) return;
    if (charClassLevel(char, p.cls) >= at) out.push({ cls: p.cls, at: at });
  });
  return out;
}

/** Порог опыта до следующего уровня (PHB 2014, гл. 1) → {level, need, have, canLevel}.
 *  Показывать строку опыта или нет — решает UI по char.exp, здесь расчёт чистый. */
function charXpNext(char) {
  var have = (char && char.exp) || 0;
  var next = ((char && char.level) || 1) + 1;
  if (typeof XP_THRESHOLDS === "undefined" || next > 20) {
    return { level: null, need: 0, have: have, left: 0, canLevel: false };
  }
  var need = XP_THRESHOLDS[next] || 0;
  return { level: next, need: need, have: have, left: Math.max(0, need - have), canLevel: have >= need };
}

// ── Навыки, спасброски, инициатива ──────────────────────────
function rulesJackOfAllTrades(char, level) {
  return charClassLevelOr(char, "Бард", level) >= 2;
}

/** Подкласс конкретного класса персонажа ("" — нет) */
function charClassSubclass(char, className) {
  if (!char || !className) return "";
  if (char.classes && char.classes.length > 0) {
    var entry = char.classes.find(function(c) { return c && c.class === className; });
    return (entry && entry.subclass) || "";
  }
  return char.class === className ? (char.subclass || "") : "";
}

function rulesHasFeat(char, featId) {
  return !!(char && Array.isArray(char.feats) && char.feats.some(function(f) { return f && (f.id === featId || f === featId); }));
}

/** AUD-8: выбран ли боевой стиль у любого класса (classChoices[класс]["fighting-style"]) или вторым стилем
 *  Чемпиона (PHB 2014 стр. 75 — с 10 ур.; PHB 2024 стр. 71 — с 7 ур.) */
function rulesHasFightingStyle(char, styleId) {
  if (!char) return false;
  // 2024: боевой стиль — черта «f24-style_<id>» (PHB 2024 гл.5); id 2014 — через дефис
  var featId = "f24-style_" + styleId.replace(/-/g, "_");
  if (rulesHasFeat(char, featId)) return true;
  if (!char.classChoices) return false;
  return Object.keys(char.classChoices).some(function(cls) {
    var cc = char.classChoices[cls];
    if (!cc || !charHasClass(char, cls)) return false;
    // PLAY8-1: выбор через класс в 2024 хранит id черты
    function is(v) { return v === styleId || v === featId; }
    if (is(cc["fighting-style"])) return true;
    return cls === "Воин" && is(cc["additional-fighting-style"]) && charClassSubclass(char, cls) === "Чемпион" &&
      charClassLevel(char, cls) >= (char.edition === "2024" ? 7 : 10);
  });
}

// PLAY8-1 (PT-894): «Мастер <школы>» волшебника 2024 — бесплатные заклинания своей школы в книгу (PHB 2024 стр. 84–87)
var WIZARD_SAVANT_SCHOOLS_2024 = { "Оградитель": "ограждение", "Прорицатель": "прорицание", "Воплотитель": "воплощение", "Иллюзионист": "иллюзия" };

/** Книга волшебника: { base — любые заклинания, school — школа подкласса или "", bonus — сверх них, только этой школы } */
function rulesSpellbookSize(char, level) {
  var lv = level || charClassLevel(char, "Волшебник") || 1;
  var school = (char.edition === "2024" && lv >= 3 && WIZARD_SAVANT_SCHOOLS_2024[charClassSubclass(char, "Волшебник")]) || "";
  // 2 на 3 ур. и по одному с каждым новым кругом ячеек: 5, 7, … 17 ур.
  return { base: 6 + 2 * (lv - 1), school: school, bonus: school ? 2 + Math.floor((Math.min(lv, 17) - 3) / 2) : 0 };
}

/** AUD-8 (R10): «Драконья устойчивость» чародея «Драконья кровь» (PHB 2014 стр.102; 2024 стр.166) */
function rulesHasDraconicResilience(char) {
  return !!char && charClassLevel(char, "Чародей") >= (char.edition === "2024" ? 3 : 1) && charClassSubclass(char, "Чародей") === "Драконья кровь";
}

/** E24-13: «Блистательная подтанцовка» барда «Коллегия Танца» (PHB 2024 стр.54) — без доспехов и щита */
function rulesHasDazzlingFootwork(char) {
  return !!char && char.edition === "2024" && charClassLevel(char, "Бард") >= 3 && charClassSubclass(char, "Бард") === "Коллегия Танца";
}

/** AUD-8 (R15): «Выдающийся атлет» Чемпиона 7 ур. (PHB 2014 стр.73) */
function rulesRemarkableAthlete(char) {
  return !!char && char.edition !== "2024" && charClassLevel(char, "Воин") >= 7 && charClassSubclass(char, "Воин") === "Чемпион";
}

/** AUD-8 (R15, L33): бонус к проверке без владения — пол-БМ «Мастера на все руки» или
 *  пол-БМ вверх «Выдающегося атлета» для СИЛ/ЛОВ/ТЕЛ; не складываются, берётся больший. */
function rulesUntrainedCheckBonus(char, level, stat) {
  var pb = getProficiencyBonus(level || (char && char.level) || 1);
  var b = rulesJackOfAllTrades(char, level) ? Math.floor(pb / 2) : 0;
  if ((stat === "str" || stat === "dex" || stat === "con") && rulesRemarkableAthlete(char)) b = Math.max(b, Math.ceil(pb / 2));
  return b;
}

function rulesHasExpertise(char, skillIndex) {
  if (!char) return false;
  if (Array.isArray(char.expertiseSkills) && char.expertiseSkills.indexOf(skillIndex) !== -1) return true;
  // PLAY3-3: компетентность, выбранная в «Выборах класса», лежит в classChoices[класс].expertise (имена навыков)
  var sk = (typeof skills !== "undefined") && skills[skillIndex];
  if (!sk || !char.classChoices) return false;
  return Object.keys(char.classChoices).some(function(c) {
    var ex = char.classChoices[c] && char.classChoices[c].expertise;
    return Array.isArray(ex) && ex.indexOf(sk.name) !== -1;
  });
}

// Единый расчёт инициативы для листа и трекера боя: ЛОВ + пол-БМ Барда с 2 ур.
// + надбавки от черт (char.bonuses.initiative, напр. «Бдительный» +5).
function getInitiativeMod(char, level) {
  if (!char) return 0;
  var lvl = level || char.level || 1;
  var mod = char.stats ? rulesStatMod(char, "dex") : 0;
  // Пол-БМ Барда: порог 2 — по уровню Барда, сам БМ — по суммарному уровню (PHB)
  // AUD-8 (R15): у Чемпиона 7 ур. — пол-БМ вверх («Выдающийся атлет»), не складывается
  // АУД4-5 (R3): в 2024 «Мастер на все руки» тоже идёт к инициативе (проверка ЛОВ),
  // но не вместе с БМ «Бдительного» (PHB24 с.50: только если БМ иначе не используется)
  var _initProf = !!(char.bonuses && char.bonuses.initiativeProf);
  if (!_initProf) mod += rulesUntrainedCheckBonus(char, lvl, "dex");
  if (char.bonuses && char.bonuses.initiative) mod += char.bonuses.initiative;
  // E24-3: «Бдительный» 2024 — БМ к инициативе (char.bonuses.initiativeProf)
  if (_initProf) mod += getProficiencyBonus(lvl);
  mod += rulesItemEffects(char).check;
  return mod;
}

// PLAY2-2 (PT-175/177): Аура защиты — Паладин 6+ добавляет мод. ХАР (мин. +1)
// ко всем своим спасброскам. Не действует без сознания (PHB14 с.85),
// в 2024 — при любой недееспособности (PHB24 с.131).
function rulesAuraOfProtection(char) {
  if (!char || !char.stats || charClassLevel(char, "Паладин") < 6) return 0;
  var off = char.edition === "2024" ? CONC_BREAK_CONDITIONS : ["unconscious"];
  var c = char.conditions || [];
  for (var i = 0; i < off.length; i++) if (c.indexOf(off[i]) !== -1) return 0;
  return Math.max(1, rulesStatMod(char, "cha"));
}

// PLAY3-4: Скользкий ум плута 15 ур. — владение спасброском МУД (2024 — ещё ХАР)
// PLAY5-1б (PT-710, 740): Алмазная душа / Дисциплина выживания монаха 14 ур. — все спасброски (PHB14 с.79, PHB24 с.123)
function rulesClassSaveProf(char, key) {
  if (!char || typeof charClassLevel !== "function") return false;
  if (charClassLevel(char, "Монах") >= 14) return true;
  if (charClassLevel(char, "Плут") < 15) return false;
  return key === "wis" || (key === "cha" && char.edition === "2024");
}

// Изобретатель (TCoE стр. 14): настройка на 4/5/6 предметов с 10/14/18 уровня.
function rulesAttuneLimit(char) {
  var lv = (char && typeof charClassLevel === "function") ? charClassLevel(char, "Изобретатель") : 0;
  return lv >= 18 ? 6 : (lv >= 14 ? 5 : (lv >= 10 ? 4 : 3));
}

// Душа изобретения 20 ур.: +1 ко всем спасброскам за настроенный предмет (TCoE стр. 14).
function rulesSoulOfArtifice(char) {
  if (!char || typeof charClassLevel !== "function" || charClassLevel(char, "Изобретатель") < 20) return 0;
  return (typeof countAttuned === "function") ? countAttuned(char) : 0;
}

function rulesSaveBonus(char, key, level, isProficient) {
  if (!isProficient && rulesClassSaveProf(char, key)) isProficient = true;
  var bonus = rulesStatMod(char, key);
  if (isProficient) bonus += getProficiencyBonus(level);
  var fx = rulesItemEffects(char);
  return bonus + rulesAuraOfProtection(char) + rulesSoulOfArtifice(char) + fx.save + (fx.saveBy[key] || 0);
}

// PLAY2-2 (PT-153/167): Божественная кара — 2к8 за ячейку 1 круга и +1к8 за каждый
// круг выше; в 2014 максимум 5к8 (PHB14 с.85), в 2024 потолка нет; +1к8 по нежити/исчадию.
function rulesDivineSmiteFormula(char, slotLevel, vsFiendOrUndead) {
  var n = 1 + Math.max(1, slotLevel || 1);
  if (!(char && char.edition === "2024")) n = Math.min(5, n);
  if (vsFiendOrUndead) n += 1;
  return n + "к8";
}

// PLAY5-8 (PT-538): Божественный удар жреца — 2014 умение домена 8 ур.,
// 2024 вариант «Благословенных ударов» 7 ур.; 2к8 с 14 ур.
function rulesDivineStrikeDice(char) {
  var lvl = charClassLevel(char, "Жрец");
  if (!lvl) return "";
  var has = false;
  if (char.edition === "2024") {
    has = lvl >= 7 && !!(char.classChoices && char.classChoices["Жрец"] && char.classChoices["Жрец"]["blessed-strikes"] === "divine_strike");
  } else if (lvl >= 8) {
    var sf = (typeof edData === "function") ? (edData(char).SUBCLASS_FEATURES || {})[charClassSubclass(char, "Жрец")] : null;
    has = !!(sf && (sf[8] || []).some(function(f) { return f && f.name === "Божественный удар"; }));
  }
  return has ? (lvl >= 14 ? "2к8" : "1к8") : "";
}

// PLAY5-8 (PT-537): Домен жизни — лечащее заклинание даёт ещё 2 + круг
// (2014 «Поборник жизни» с 1 ур., любой каст 1+ круга; 2024 «Апостол жизни» с 3 ур., только из ячейки)
function rulesHealBonus(char, slotLevel, fromSlot) {
  if (!char || !(slotLevel >= 1) || charClassSubclass(char, "Жрец") !== "Домен жизни") return 0;
  if (char.edition === "2024" && !fromSlot) return 0;
  return charClassLevel(char, "Жрец") >= (char.edition === "2024" ? 3 : 1) ? 2 + slotLevel : 0;
}

function rulesSkillBonus(char, skillIndex, level, isProficient) {
  var list = (typeof skills !== "undefined") ? skills : [];
  var skill = list[skillIndex];
  if (!skill) return 0;
  return _rulesCheckBonus(char, skill.stat, level, isProficient, isProficient && rulesHasExpertise(char, skillIndex)) + rulesOrderSkillBonus(char, skill.name) +
    (rulesItemEffects(char).skillBy[skill.name] || 0);
}
// 2024: Чудотворец (Жрец) / Заклинатель (Друид) — мод.Мудрости (мин +1) к Магии и Религии / Природе
function rulesOrderSkillBonus(char, skillName) {
  if (!char || char.edition !== "2024" || !char.classChoices) return 0;
  var cc = char.classChoices, ok = false;
  if (charClassLevel(char, "Жрец") && cc["Жрец"] && cc["Жрец"]["divine-order"] === "thaumaturge") ok = skillName === "Магия" || skillName === "Религия";
  if (!ok && charClassLevel(char, "Друид") && cc["Друид"] && cc["Друид"]["primal-order"] === "magician") ok = skillName === "Магия" || skillName === "Природа";
  return ok ? Math.max(1, rulesStatMod(char, "wis")) : 0;
}
function _rulesCheckBonus(char, stat, level, isProficient, isExpert) {
  var pb = getProficiencyBonus(level);
  var bonus = rulesStatMod(char, stat);
  if (isProficient) bonus += isExpert ? pb * 2 : pb;
  else bonus += rulesUntrainedCheckBonus(char, level, stat);
  return bonus + rulesItemEffects(char).check;
}
// ХБП-7: свой навык пакета — char.customSkills["<packId>:<skillId>"] = {prof, expert, stat, ...},
// не индексом в char.skills (выключенный пакет не сдвигает владения).
function rulesCustomSkill(char, key) {
  var cs = char && char.customSkills;
  var e = cs && typeof cs === "object" && Object.prototype.hasOwnProperty.call(cs, key) ? cs[key] : null;
  return e && typeof e === "object" ? e : null;
}
function rulesCustomSkillBonus(char, key, level, stat) {
  var e = rulesCustomSkill(char, key);
  var st = (e && e.stat) || stat;
  if (["str", "dex", "con", "int", "wis", "cha"].indexOf(st) < 0) return 0;
  var prof = !!(e && e.prof);
  return _rulesCheckBonus(char, st, level, prof, prof && !!e.expert);
}

// AUD-8 (R13): черта «Внимательный» (2014) — +5 к пассивной Внимательности (PHB стр.168)
function rulesPassivePerception(char, level, isProficient) {
  return 10 + rulesSkillBonus(char, 3, level, isProficient) + (char && char.edition !== "2024" && rulesHasFeat(char, "observant") ? 5 : 0);
}

function rulesSpellStats(char, level) {
  var stat = (char && char.spells && char.spells.stat) || "";
  // PLAY2-2 (PT-156): без выбранной — по классу; у мультикласса — общая, если у всех классов-заклинателей одна
  if (!stat && char) {
    var rows = rulesSpellStatsByClass(char, level);
    if (rows.length && rows.every(function(r) { return r.stat === rows[0].stat; })) stat = rows[0].stat;
  }
  var statMod = 0;
  if (stat === "ИНТ") statMod = rulesStatMod(char, "int");
  else if (stat === "МУД") statMod = rulesStatMod(char, "wis");
  else if (stat === "ХАР") statMod = rulesStatMod(char, "cha");
  var pb = getProficiencyBonus(level);
  return { stat: stat, mod: statMod, dc: 8 + pb + statMod, attack: pb + statMod };
}

// ХБП-9: списки и свойства классов — из таблиц редакции (edData), не зашитыми массивами;
// свои классы пакетов попадут в эти же таблицы.
function rulesClassNames(char) {
  return Object.keys(edData(char).CLASS_HIT_DICE || {}).sort(function(a, b) { return a.localeCompare(b, "ru"); });
}
// Ключ списка заклинаний класса, если класс сам заклинатель (треть-заклинатели — по подклассу, не здесь).
function rulesClassSpellListKey(char, cls) {
  var ct = edData(char).CASTER_TYPE[cls];
  return ct && ct !== "none" && ct !== "third" ? (edData(char).CLASS_SPELL_LIST_KEY[cls] || null) : null;
}
// "barbarian" | "monk" | "" — флаг passive.unarmoredDefense в CLASS_RESOURCES.
function rulesClassUnarmored(char, cls) {
  var r = edData(char).CLASS_RESOURCES[cls];
  return (r && r.passive && r.passive.unarmoredDefense) || "";
}
// Умение «Ритуальное колдовство» класса — флаг passive.ritualCasting в CLASS_RESOURCES.
// ХБП-10а: есть класс с магией договора (Колдун или класс пакета с caster "pact") — по CASTER_TYPE.
function rulesHasPactCaster(char) {
  if (!char) return false;
  var ct = edData(char).CASTER_TYPE || {};
  var list = (char.classes && char.classes.length) ? char.classes.map(function(c) { return c && c.class; }) : [char.class];
  return list.some(function(n) { return n === "Колдун" || ct[n] === "pact"; });
}
function rulesClassRitualCaster(char, cls) {
  var r = edData(char).CLASS_RESOURCES[cls];
  return !!(r && r.passive && r.passive.ritualCasting);
}
function _spellStatMod(char, stat) {
  if (stat === "ИНТ") return rulesStatMod(char, "int");
  if (stat === "МУД") return rulesStatMod(char, "wis");
  if (stat === "ХАР") return rulesStatMod(char, "cha");
  return 0;
}
/** Строки {cls, stat, mod, dc, attack} по классам-заклинателям персонажа; со spell —
 *  только классы, в чьём списке оно есть (spell.classes без массива — все). */
function rulesSpellStatsByClass(char, level, spell) {
  var out = [];
  if (!char || !char.stats) return out;
  var pb = getProficiencyBonus(level || char.level || 1);
  var spellCls = (spell && Array.isArray(spell.classes)) ? spell.classes : null;
  charCasterLevel(char).casters.forEach(function(c) {
    var stat = edData(char).CLASS_SPELL_STAT[c.cls];
    if (!stat) return;
    if (spellCls && spellCls.indexOf(edData(char).CLASS_SPELL_LIST_KEY[c.cls]) === -1 && spellCls.indexOf("both") === -1) return;
    var mod = _spellStatMod(char, stat);
    out.push({ cls: c.cls, stat: stat, mod: mod, dc: 8 + pb + mod, attack: pb + mod });
  });
  return out;
}

// ── Оружие ──────────────────────────────────────────────────
// AUD-8 (L10, L21): модификаторы атаки и урона оружия. Фехтовальное — лучшая из
// СИЛ и ЛОВ (PHB стр.147), магический бонус (+1…+3) — и к атаке, и к урону (DMG).
// offhand — атака второй рукой: в другой руке оружие, «Дуэлянт» не действует.
// attackParts — слагаемые attack: [{ name, value }].
function rulesWeaponMods(char, weapon, level, offhand) {
  var stats = {};
  ITEM_EFFECT_STATS.forEach(function(k) { stats[k] = rulesStat(char, k); });
  var statKey = (weapon && weapon.stat) || "str";
  if (weapon && (weapon.martialArts || String(weapon.notes || "").toLowerCase().indexOf("фехтовальн") !== -1)) {
    statKey = getMod(stats.dex || 10) > getMod(stats.str || 10) ? "dex" : "str";
  }
  var statMod = getMod(stats[statKey] || 10);
  var magic = parseInt(weapon && weapon.magicBonus, 10) || 0;
  var pb = getProficiencyBonus(level || (char && char.level) || 1);
  var fx = rulesEffectDamageBonus(char, weapon, statKey);
  // МОД-1: атака и урон от эффектов предметов; урон — в effectParts рядом с Яростью.
  // Безоружный удар — не оружие (PHB 2014 с.195), бонусы «оружием» к нему не идут.
  var ranged = rulesWeaponIsRanged(weapon), itemAtk = 0;
  var parts = [{ name: RULES_STAT_SHORT[statKey] || statKey, value: statMod }];
  if (weapon && weapon.proficient) parts.push({ name: "Мастерство", value: pb });
  if (magic) parts.push({ name: "Магическое оружие", value: magic });
  if (!(weapon && weapon.unarmed)) rulesItemEffects(char).hits.forEach(function(h) {
    if (h.range && (h.range === "ranged") !== ranged) return;
    if (h.kind === "attack") { itemAtk += h.value; parts.push({ name: h.name, value: h.value, item: true }); }
    else { fx.total += h.value; fx.parts.push({ id: "item:" + h.name, name: h.name, value: h.value, item: true }); }
  });
  if (rulesArcheryApplies(char, weapon)) parts.push({ name: "Стрельба", value: 2 });
  if (!offhand && rulesDuelingApplies(char, weapon)) { fx.total += 2; fx.parts.push({ id: "style:dueling", name: "Дуэлянт", value: 2 }); }
  rulesWeaponExtras(char, weapon).forEach(function(x) {
    if (!x.on) return;
    if (x.attack) parts.push({ name: x.name, value: x.attack });
    if (x.damage) { fx.total += x.damage; fx.parts.push({ id: "extra:" + x.id, name: x.name, value: x.damage }); }
  });
  return { statKey: statKey, statMod: statMod, magic: magic, itemAttack: itemAtk,
    attack: parts.reduce(function(a, p) { return a + p.value; }, 0), attackParts: parts,
    damageMod: statMod + magic + fx.total, effectDamage: fx.total, effectParts: fx.parts };
}

// БОЙ-2: атак за действие «Атака» — наибольшее из классов и подклассов, не складывается
// (PHB 2014 стр. 164). Воин — 2/3/4 с 5/11/20 ур., остальные — по умению «Дополнительная атака».
function rulesAttacksPerAction(char) {
  var n = 1, ed = edData(char);
  getCharClassPairs(char).forEach(function(p) {
    var lvl = charClassLevel(char, p.cls);
    [ed.CLASS_FEATURES[p.cls], ed.SUBCLASS_FEATURES[charClassSubclass(char, p.cls)]].forEach(function(tbl) {
      Object.keys(tbl || {}).forEach(function(l) {
        if (+l <= lvl && (tbl[l] || []).some(function(f) { return f && f.name === "Дополнительная атака"; })) n = Math.max(n, 2);
      });
    });
    if (p.cls === "Воин") n = Math.max(n, lvl >= 20 ? 4 : lvl >= 11 ? 3 : 1);
  });
  return n;
}

// Воззвания колдуна: атак за действие оружием договора (2014 стр. 110, 2024 стр. 113), 0 — воззвания нет
function rulesPactWeaponAttacks(char) {
  var inv = (char && char.classChoices && char.classChoices["Колдун"] && char.classChoices["Колдун"].invocations) || [];
  if (inv.indexOf("thirsting-blade") === -1) return 0;
  return char.edition === "2024" && inv.indexOf("devouring-blade") !== -1 ? 3 : 2;
}
// Черта «Эксперт в арбалетах» снимает перезарядку только с арбалетов
function rulesWeaponLoading(char, weapon) {
  if (_weaponNotes(weapon).indexOf("перезарядк") === -1) return false;
  return !(/арбалет/i.test(weapon.name || "") && (rulesHasFeat(char, "crossbow_expert") || rulesHasFeat(char, "f24-crossbow_expert")));
}

// БОЙ-2: прибавки к атаке этим оружием: [{ id, name, group, on, dice, attack, damage, effect, spell, note, second }].
// group "add" — действует, пока включена; "turn" — раз в ход, снимается после броска урона.
// Заклинания живут в char.effects (их включает и каст), остальное — в char.attackExtras.
var RULES_SPELL_EXTRAS = [
  ["hunters_mark", "Метка охотника", "Бонусное действие, концентрация."],
  ["hex", "Сглаз", "Бонусное действие, концентрация."],
  ["divine_favor", "Божественное благоволение", "Бонусное действие."]
];
function rulesWeaponExtras(char, weapon) {
  var out = [];
  if (!char || !weapon) return out;
  var is24 = char.edition === "2024", fx = char.effects || [], st = char.attackExtras || {}, un = !!weapon.unarmed;
  var notes = _weaponNotes(weapon), ranged = rulesWeaponIsRanged(weapon), trueRanged = ranged && !(weapon.thrownMode && rulesWeaponIsThrowable(weapon));
  var add = function(x) { if (!x.effect) x.on = !!st[x.id]; out.push(x); };
  RULES_SPELL_EXTRAS.forEach(function(s) {
    var on = fx.indexOf(s[0]) !== -1;
    if (!on && !((char.spells && char.spells.mySpells) || []).some(function(m) { return m && m.name === s[1]; })) return;
    if (s[0] === "divine_favor" && is24 && un) return;
    // PHB 2024: «Убийца врагов» следопыта 20 ур. — кость Метки к10
    var dice = s[0] === "divine_favor" ? "1к4" : s[0] === "hunters_mark" && is24 && charClassLevel(char, "Следопыт") >= 20 ? "1к10" : "1к6";
    add({ id: s[0], name: s[1], group: "add", effect: true, spell: true, on: on, dice: dice,
      note: s[0] === "divine_favor" && !is24 ? "Бонусное действие, концентрация." : s[2] });
  });
  if (!is24 && weapon.proficient && !un) {
    if (trueRanged && rulesHasFeat(char, "sharpshooter")) add({ id: "sharpshooter", name: "Меткий стрелок", group: "add", attack: -5, damage: 10, note: "Решаете до\u00a0броска атаки." });
    if (!ranged && /тяж[её]л/.test(notes) && rulesHasFeat(char, "great_weapon_master")) add({ id: "great-weapon-master", name: "Мастер большого оружия", group: "add", attack: -5, damage: 10, note: "Решаете до\u00a0броска атаки." });
  }
  if (charClassSubclass(char, "Следопыт") === "Охотник" && charClassLevel(char, "Следопыт") >= 3) {
    var prey = (char.classChoices && char.classChoices["Следопыт"] && char.classChoices["Следопыт"]["hunters-prey"]) || "";
    if (prey === (is24 ? "giant_killer" : "colossus-slayer") && !(is24 && un)) add({ id: "colossus-slayer", name: "Убийца колоссов", group: "turn", dice: "1к8", note: "Если у\u00a0цели не\u00a0все хиты." });
    if (prey === (is24 ? "horde_breaker" : "horde-breaker") && !un) add({ id: "horde-breaker", name: "Сокрушитель орд", group: "turn", second: true, note: "Ещё одна атака этим оружием по\u00a0другой цели в\u00a05\u00a0фт от\u00a0первой, если до\u00a0неё достаёте" + (is24 ? " и\u00a0ещё не\u00a0атаковали её в\u00a0этот ход" : "") + ". Только в\u00a0свой ход." });
  }
  var rogue = charClassLevel(char, "Плут");
  if (rogue >= 1 && !un && (trueRanged || notes.indexOf("фехтовальн") !== -1)) add({ id: "sneak-attack", name: "Скрытая атака", group: "turn", dice: rulesSneakDice(rogue),
    note: "С\u00a0преимуществом либо если рядом с\u00a0целью ваш союзник и\u00a0у\u00a0вас нет помехи." });
  var strike = un ? "" : rulesDivineStrikeDice(char);
  if (strike) add({ id: "divine-strike", name: "Божественный удар", group: "turn", dice: strike, note: "При попадании оружием, только в\u00a0свой ход." });
  // БОЙ-5: прибавки своих умений; «раз в ход» с кончившимися использованиями не включить (empty)
  rulesOwnAbilities(char).forEach(function(a) {
    var e = a.effect, p = e && rulesDamageParts(e.damage);
    if (!e || (e.range && (e.range === "ranged") !== ranged)) return;
    var left = a.max ? Math.max(0, a.max - ((char.resources && char.resources["own_" + a.id]) || 0)) : 1;
    var x = { id: "own:" + a.id, own: a, name: a.name, group: a.use === "turn" ? "turn" : "add", attack: e.attack || 0,
      dice: p ? p.dice : "", damage: p ? p.flat : 0, note: e.cond || "" };
    add(x);
    if (x.group === "turn" && !left) { x.empty = true; x.on = false; }
  });
  return out;
}

// БОЙ-5: формула урона своей прибавки — «2к6», «3», «2к6+1». null — не формула; кости только с плюсом
function rulesDamageParts(raw) {
  var s = String(raw == null ? "" : raw).toLowerCase().replace(/\s+/g, "").replace(/[дdk]/g, "к").replace(/[−–]/g, "-"), dice = [], flat = 0;
  if (!s) return { dice: "", flat: 0, text: "" };
  if (!/^[+-]?(\d{0,2}к\d{1,3}|\d{1,3})([+-](\d{0,2}к\d{1,3}|\d{1,3})){0,5}$/.test(s)) return null;
  var ok = s.match(/[+-]?[^+-]+/g).every(function(p) {
    var neg = p[0] === "-", m = p.replace(/^[+-]/, "").split("к"), n = m[0] === "" ? 1 : +m[0];
    if (m.length === 1) { flat += neg ? -n : n; return true; }
    if (neg || n < 1 || n > 25 || +m[1] < 2) return false; // на крите костей вдвое больше, предел броска — 50
    dice.push(n + "к" + (+m[1]));
    return true;
  });
  if (!ok || Math.abs(flat) > 99) return null;
  var d = dice.join("+");
  return { dice: d, flat: flat, text: d + (flat ? (flat > 0 && d ? "+" : "") + flat : "") };
}
function rulesOwnAbilities(char) {
  return char && Array.isArray(char.customAbilities) ? char.customAbilities.filter(function(a) { return a && a.id && a.name; }) : [];
}
/** Прибавка словами: «+2к6 к урону рукопашным: цель в 5 фт от союзника.» */
function rulesOwnEffectText(e) {
  if (!e) return "";
  var sg = function(v) { return String(v).charAt(0) === "-" ? "−" + String(v).slice(1) : "+" + v; }, cond = String(e.cond || "").trim().replace(/[.;]$/, "");
  return [e.attack ? sg(e.attack) + " к\u00a0атаке" : "", e.damage ? sg(e.damage) + " к\u00a0урону" : ""].filter(Boolean).join(", ") +
    (e.range ? " " + (e.range === "melee" ? "рукопашным" : "дальнобойным") : "") + (cond ? ": " + cond.charAt(0).toLowerCase() + cond.slice(1) : "") + ".";
}

// БОЙ-1: боевые стили в атаке и уроне (PHB 2014 стр. 72, 84, 91; PHB 2024 стр. 201)
var RULES_STAT_SHORT = { str: "СИЛ", dex: "ЛОВ", con: "ТЕЛ", int: "ИНТ", wis: "МУД", cha: "ХАР" };
function _weaponNotes(weapon) { return String((weapon && weapon.notes) || "").toLowerCase(); }
// Стрельба — только дальнобойное оружие: брошенное рукопашное (thrownMode) не подходит
function rulesArcheryApplies(char, weapon) {
  if (!weapon || weapon.unarmed || (weapon.thrownMode && rulesWeaponIsThrowable(weapon))) return false;
  return rulesWeaponIsRanged(weapon) && rulesHasFightingStyle(char, "archery");
}
// Кость урона универсального оружия в двух руках («Универсальное (1к10)»), иначе ""
function rulesVersatileDie(weapon) {
  var m = _weaponNotes(weapon).match(/универсальн[а-яё]*\s*\(\s*(\d+к\d+)/);
  return m ? m[1] : "";
}
// Оружие держат двумя руками: двуручное либо универсальное с отметкой twoHanded.
// Без отметки — по вписанной кости (урон 1к10 у «Универсальное (1к10)»). Щит занимает вторую руку.
function rulesWeaponTwoHanded(char, weapon) {
  if (!weapon || weapon.unarmed) return false;
  if (_weaponNotes(weapon).indexOf("двуручн") !== -1) return true;
  var die = rulesVersatileDie(weapon);
  if (!die || (weapon.thrownMode && rulesWeaponIsThrowable(weapon)) || (char && char.combat && char.combat.hasShield)) return false;
  if (weapon.twoHanded !== undefined) return !!weapon.twoHanded;
  return String(weapon.damage || "").replace(/\s/g, "").toLowerCase().indexOf(die) === 0;
}
// Формула урона с учётом хвата: у универсального в двух руках первая кость — из свойства
function rulesWeaponDamage(char, weapon) {
  var f = String((weapon && weapon.damage) || "");
  var die = rulesVersatileDie(weapon);
  return die && rulesWeaponTwoHanded(char, weapon) ? f.replace(/^\s*\d+\s*[кdд]\s*\d+/i, die) : f;
}
// Дуэлянт: рукопашное в одной руке, в другой нет оружия (щит можно). Другая рука — по «В руках»
// в Сумке; оружие не в руках считается взятым вместо того, что в них лежит.
function rulesDuelingApplies(char, weapon) {
  if (!weapon || weapon.unarmed || !rulesHasFightingStyle(char, "dueling")) return false;
  if (rulesWeaponIsRanged(weapon) && !(weapon.thrownMode && rulesWeaponIsThrowable(weapon))) return false;
  if (rulesWeaponTwoHanded(char, weapon)) return false;
  // Длинное копьё 2014: пешком — двумя руками (стр. 148), верховой езды в листе нет
  if (_weaponNotes(weapon).indexOf("для конного") !== -1) return false;
  var inHand = ((char.inventory && char.inventory.weapon) || []).filter(function(it) { return it && it.location === "wielded"; });
  var own = inHand.filter(function(it) { return it.name === weapon.name; });
  if (!own.length) return true;
  if (inHand.length > 1) return false;
  return !(/л[её]гк/.test(_weaponNotes(weapon)) && (parseInt(own[0].qty, 10) || 1) > 1);
}
// Сражение большим оружием: "reroll" — 1 и 2 на костях урона перебросить один раз (2014),
// "min3" — считать за 3 (2024), "" — стиль не действует
function rulesGreatWeaponMode(char, weapon) {
  if (!rulesWeaponTwoHanded(char, weapon) || rulesWeaponIsRanged(weapon) || !rulesHasFightingStyle(char, "great-weapon")) return "";
  return char.edition === "2024" ? "min3" : "reroll";
}
// Сражение двумя оружиями: выбранный стиль либо отметка, если стиля в листе нет
function rulesTwoWeaponStyle(char) {
  return rulesHasFightingStyle(char, "two-weapon") || !!(char && char.twoWeaponFighting);
}

// Модификатор к урону второй руки: стиль либо «Эксперт в арбалетах» 2024 для лёгкого арбалета (стр. 201)
function rulesOffhandStyle(char, weapon) {
  return rulesTwoWeaponStyle(char) || (rulesHasFeat(char, "f24-crossbow_expert") && /арбалет/i.test((weapon && weapon.name) || "") && /л[её]гкое/.test(_weaponNotes(weapon)));
}

// PLAY5-1а (PT-711, 696): Боевые искусства монаха — кость безоружного удара по уровню
// монаха (2014: к4/к6/к8/к10, 2024: к6/к8/к10/к12 с 1/5/11/17 ур.) и лучшая из СИЛ/ЛОВ.
// Только без доспеха и щита; anyGear — без этой проверки (итог повышения уровня).
// "" — умения нет или оно не действует.
function rulesMartialArtsDie(char, anyGear) {
  var lvl = charClassLevel(char, "Монах");
  if (lvl < 1) return "";
  var c = (char && char.combat) || {};
  if (!anyGear && (c.hasShield || (c.armorId && c.armorId !== "none" && c.armorId !== "custom"))) return "";
  var dice = char.edition === "2024" ? ["к6", "к8", "к10", "к12"] : ["к4", "к6", "к8", "к10"];
  return "1" + dice[lvl >= 17 ? 3 : lvl >= 11 ? 2 : lvl >= 5 ? 1 : 0];
}

// PLAY5-2а: включённые эффекты char.effects — записи EFFECTS_DATA
function rulesActiveEffects(char) {
  if (!char || !Array.isArray(char.effects) || typeof EFFECTS_DATA === "undefined") return [];
  return char.effects.map(function(id) {
    return EFFECTS_DATA.find(function(e) { return e.id === id; });
  }).filter(Boolean);
}
// Оружие дальнего боя: kind из каталога, иначе боеприпас или дистанция без «Ближний»
// Рукопашное оружие со свойством «метательное» — можно бросить (режим weapon.thrownMode)
function rulesWeaponIsThrowable(weapon) {
  if (!weapon || weapon.kind === "ranged") return false;
  // Дротик без kind (готовые сборки): дистанция без «Ближний» — оружие дальнобойное
  if (!weapon.kind && /[0-9]/.test(String(weapon.range || "")) && String(weapon.range).toLowerCase().indexOf("ближн") === -1) return false;
  var n = String(weapon.notes || "").toLowerCase();
  return n.indexOf("метательн") !== -1 && n.indexOf("боеприпас") === -1;
}
function rulesWeaponIsRanged(weapon) {
  if (!weapon) return false;
  if (weapon.thrownMode && rulesWeaponIsThrowable(weapon)) return true;
  if (weapon.kind) return weapon.kind === "ranged";
  if (String(weapon.notes || "").toLowerCase().indexOf("боеприпас") !== -1) return true;
  var r = String(weapon.range || "");
  return /[0-9]/.test(r) && r.toLowerCase().indexOf("ближн") === -1;
}
// БОЙ-2а: боеприпасы. Вид — по названию оружия, у оружия с чужим именем подходит любой.
// weapon.ammo: qid предмета Сумки, "none" — не считать, пусто — подобрать самому.
var RULES_AMMO_KINDS = [
  [/(^|[^а-яё])лук(а|и|ом)?(?![а-яё])/i, /(^|[^а-яё])стрел(а|ы|у|ой)?(?![а-яё])/i],
  [/арбалет/i, /(^|[^а-яё])болт(ы|а|ов)?(?![а-яё])/i],
  [/пращ|мушкет|пистол|ружь|револьвер/i, /(^|[^а-яё])(пул[ьияюе]|пулек|пулями|патрон(ы|а|ов)?)(?![а-яё])/i],
  [/духов(ая|ой) трубк/i, /(^|[^а-яё])(игл[аыу]?|иголк[аиу]?|иголок)(?![а-яё])/i]
];
function rulesUsesAmmo(weapon) {
  if (!weapon || weapon.unarmed) return false;
  if (String(weapon.notes || "").toLowerCase().indexOf("боеприпас") !== -1) return true;
  return !weapon.notes && weapon.kind !== "melee" && RULES_AMMO_KINDS.some(function(k) { return k[0].test(weapon.name || ""); });
}
// Запись «Стрелы (20)» — пачка: размер берётся из названия
function rulesAmmoPack(item) {
  var m = String(item.name || "").match(/\((\d{1,3})(?:\s*шт\.?)?\)\s*$/);
  return m ? Math.max(1, parseInt(m[1], 10)) : 1;
}
function rulesAmmoLeft(item) {
  var q = item.qty == null || item.qty === "" ? 1 : parseInt(item.qty, 10) || 0;
  return Math.max(0, q) * rulesAmmoPack(item);
}
function rulesAmmoItems(char, weapon) {
  if (!rulesUsesAmmo(weapon)) return [];
  var kind = RULES_AMMO_KINDS.filter(function(k) { return k[0].test(weapon.name || ""); })[0], inv = (char && char.inventory) || {}, out = [];
  ["other", "weapon", "material", "tool"].forEach(function(cat) {
    (Array.isArray(inv[cat]) ? inv[cat] : []).forEach(function(it) {
      var n = String((it && it.name) || "");
      if (!n || /колчан|наконечник|арбалет|пращ|древк/i.test(n)) return;
      if (kind ? kind[1].test(n) : RULES_AMMO_KINDS.some(function(k) { return k[1].test(n); })) out.push(it);
    });
  });
  return out;
}
// Чем стреляет оружие: выбранное, иначе обычные с остатком, иначе с остатком, иначе первые из списка
function rulesAmmoItem(char, weapon) {
  if (!weapon || weapon.ammo === "none") return null;
  var list = rulesAmmoItems(char, weapon);
  var own = weapon.ammo && list.find(function(it) { return it.qid === weapon.ammo; });
  if (own) return own;
  var near = list.filter(function(it) { return it.location !== "stored"; }), full = near.filter(function(it) { return rulesAmmoLeft(it) > 0; });
  return full.find(function(it) { return !/\+\s*\d|убийств|серебр|адамант/i.test(it.name); }) || full[0] || near[0] || null;
}
// Списать один: { item, left } | { item, empty } | null — расход не считается. Пачка раскладывается на штуки.
function rulesAmmoSpend(char, weapon) {
  var it = rulesAmmoItem(char, weapon);
  if (!it) return null;
  var left = rulesAmmoLeft(it), pack = rulesAmmoPack(it);
  if (!left) return { item: it, left: 0, empty: true };
  if (pack > 1) {
    it.name = it.name.replace(/\s*\(\d{1,3}(?:\s*шт\.?)?\)\s*$/, "");
    if (it.weight) it.weight = it.weight / pack;
    if (it.slots) it.slots = 0;
  }
  it.qty = left - 1;
  return { item: it, left: it.qty };
}
// Бонус урона от эффектов (поле damageBonus). Ярость: +2/+3/+4 по уровню варвара к атаке
// Силой — рукопашной в PHB 2014 стр.48, любой оружием или безоружным в PHB 2024 стр.51.
function rulesEffectDamageBonus(char, weapon, statKey) {
  var out = { total: 0, parts: [] };
  rulesActiveEffects(char).forEach(function(e) {
    var d = e.damageBonus;
    if (!d) return;
    if (d.stat && d.stat !== statKey) return;
    if (d.melee && (d.melee === true || d.melee === (char.edition === "2024" ? "2024" : "2014")) && rulesWeaponIsRanged(weapon)) return;
    var lvl = d.cls ? charClassLevel(char, d.cls) : (char.level || 1);
    var v = 0;
    Object.keys(d.byLevel || {}).forEach(function(k) { if (lvl >= parseInt(k, 10)) v = d.byLevel[k]; });
    if (v) { out.total += v; out.parts.push({ id: e.id, name: e.name, value: v }); }
  });
  return out;
}
// Сопротивление урону от эффектов (поле resist — типы из DAMAGE_TYPES)
function rulesEffectResists(char, type) {
  return !!type && rulesActiveEffects(char).some(function(e) { return Array.isArray(e.resist) && e.resist.indexOf(type) !== -1; });
}

// AUD-8 (L20): модификатор урона атаки второй рукой — без стиля «Бой двумя оружиями»
// положительный модификатор не добавляется, отрицательный остаётся (PHB стр.195).
function rulesOffhandDamageMod(statMod, hasStyle) {
  return hasStyle ? statMod : Math.min(0, statMod);
}

// ── Броня ───────────────────────────────────────────────────
// FIN-3: чистый расчёт помех брони по книге PHB 2014.
// slowed — СИЛ ниже strReq доспеха → скорость −10 фт (только тяжёлые с «Сил 13/15»).
// stealthDisadv — помеха на проверки Ловкости (Скрытность). char.combat.speed
// НЕ трогаем: помеха ситуативна, показываем предупреждением, а не автоправкой.
function armorPenalties(char, preset) {
  if (!preset || preset.id === "none" || preset.id === "custom") {
    return { slowed: false, stealthDisadv: false };
  }
  var strScore = (char && char.stats && typeof char.stats.str === "number") ? rulesStat(char, "str") : 10;
  var slowed = !!(preset.strReq && strScore < preset.strReq);
  // AUD-8: дварфа тяжёлый доспех не замедляет (PHB 2014 стр.20)
  if (slowed && char && char.edition !== "2024" && String(char.race || "").toLowerCase().indexOf("дварф") !== -1) slowed = false;
  // Бронник: у мистического доспеха нет требования к Силе (TCoE стр. 19)
  if (slowed && char && charClassLevel(char, "Изобретатель") >= 3 && charClassSubclass(char, "Изобретатель") === "Бронник") slowed = false;
  return { slowed: slowed, stealthDisadv: !!preset.stealthDisadv };
}

// Предмет брони из инвентаря: основа — id из ARMOR_PRESETS или "shield"
// (поле armorBase, иначе точное имя/алиас пресета), bonus — магический +N к КД.
function rulesItemArmor(item) {
  if (!item) return { base: "", bonus: 0 };
  var bonus = parseInt(item.acBonus, 10) || 0;
  if (item.armorBase) return { base: item.armorBase, bonus: bonus };
  var lo = String(item.name || "").toLowerCase().trim();
  if (lo === "щит") return { base: "shield", bonus: bonus };
  var p = (typeof ARMOR_PRESETS !== "undefined") ? ARMOR_PRESETS.find(function(a) {
    return a.id !== "none" && [a.name].concat(a.aliases || []).some(function(n) { return String(n).toLowerCase() === lo; });
  }) : null;
  return { base: p ? p.id : "", bonus: bonus };
}
// Надетый доспех/щит: предмет char.inventory.armor по имени из combat.armorItem/shieldItem.
function rulesArmorItem(char, name, base) {
  var list = char && char.inventory && char.inventory.armor;
  if (!name || !Array.isArray(list)) return null;
  for (var i = 0; i < list.length; i++) {
    if (list[i] && list[i].name === name && rulesItemArmor(list[i]).base === base) return list[i];
  }
  return null;
}

// ХБП-6: эффекты магических предметов — строки item.effects { kind, value, stat? }:
// "ac" +N к КД, "save" +N ко всем спасброскам, "stat" — значение становится N, если ниже
// (Перчатки силы огра, DMG с.171), "statAdd" +N до максимума 20 (Камень Иоун, DMG с.176),
// "check" +N ко всем проверкам характеристик (Камень удачи, DMG с.205).
// МОД-1: "saveOne" +N к спасброску одной характеристики (stat), "attack"/"damage" +N к атаке/урону
// оружием (range: "melee" | "ranged" | нет — любым; Наручи стрельбы, DMG с.152), "speed" +N фт.
// "skill" +N к проверкам одного навыка (skill — имя из skills).
// Действуют у настроенного предмета, у предмета без настройки — надетого или в руках
// (DMG с.136). Одноимённые предметы не складываются. КД доспеха и щита — их acBonus.
var ITEM_EFFECT_STATS = ["str", "dex", "con", "int", "wis", "cha"];
function rulesItemEffectActive(item) {
  if (!item || !Array.isArray(item.effects) || !item.effects.length) return false;
  if (item.attunable) return !!item.attuned;
  return item.location === "worn" || item.location === "wielded";
}
function rulesItemEffects(char) {
  var out = { ac: 0, save: 0, check: 0, set: {}, add: {}, acParts: [], saveParts: [], statFrom: {},
    saveBy: {}, skillBy: {}, skillParts: [], hits: [], speed: 0, speedParts: [] };
  var inv = char && char.inventory;
  if (!inv || typeof inv !== "object") return out;
  var seen = {};
  Object.keys(inv).forEach(function(cat) {
    if (!Array.isArray(inv[cat])) return;
    inv[cat].forEach(function(it) {
      if (!rulesItemEffectActive(it) || seen[it.name]) return;
      seen[it.name] = true;
      var armored = cat === "armor" && !!rulesItemArmor(it).base;
      it.effects.forEach(function(e) {
        var v = parseInt(e && e.value, 10) || 0;
        if (!v) return;
        if (e.kind === "ac" && !armored) { out.ac += v; out.acParts.push({ name: it.name, value: v }); }
        else if (e.kind === "save") { out.save += v; out.saveParts.push({ name: it.name, value: v }); }
        else if (e.kind === "check") out.check += v;
        else if (e.kind === "saveOne" && ITEM_EFFECT_STATS.indexOf(e.stat) !== -1) {
          out.saveBy[e.stat] = (out.saveBy[e.stat] || 0) + v;
          out.saveParts.push({ name: it.name, value: v, stat: e.stat });
        }
        else if (e.kind === "skill" && e.skill) {
          out.skillBy[e.skill] = (out.skillBy[e.skill] || 0) + v;
          out.skillParts.push({ name: it.name, value: v, skill: e.skill });
        }
        else if (e.kind === "attack" || e.kind === "damage") out.hits.push({ kind: e.kind, range: e.range || "", name: it.name, value: v });
        else if (e.kind === "speed") { out.speed += v; out.speedParts.push({ name: it.name, value: v }); }
        else if ((e.kind === "stat" || e.kind === "statAdd") && ITEM_EFFECT_STATS.indexOf(e.stat) !== -1) {
          if (e.kind === "stat") out.set[e.stat] = Math.max(out.set[e.stat] || 0, Math.min(30, v));
          else out.add[e.stat] = (out.add[e.stat] || 0) + v;
          (out.statFrom[e.stat] = out.statFrom[e.stat] || []).push(it.name);
        }
      });
    });
  });
  return out;
}
// Значение характеристики с эффектами предметов; base — своё значение вместо char.stats[key]
// (поле ввода при наборе). Правки персонажа пишут в char.stats, расчёты читают отсюда.
function rulesStat(char, key, base) {
  var b = (typeof base === "number") ? base : ((char && char.stats && char.stats[key]) || 10);
  var fx = rulesItemEffects(char);
  var v = b;
  if (fx.add[key]) v = b + Math.max(0, Math.min(fx.add[key], 20 - b));
  if (fx.set[key] && fx.set[key] > v) v = fx.set[key];
  return v;
}
function rulesStatMod(char, key) { return getMod(rulesStat(char, key)); }

// ── БОЙ-3: «Мои умения» — тип действия, лимит, раса строкой → списком ──
// use: act | bonus | react | turn (раз в ход); нет в таблице — «Всегда работает».
// Размечены классы и подклассы PHB до 5 ур.; отличия 2024 — ключом «2024|имя».
var RULES_ABILITY_GROUPS = {
  act: "Дополнительная атака|Наложение рук|Божественное чувство|Божественный канал|Изгнание нежити|Божественный канал: Сохранение жизни|Сохранение жизни|Божественный канал: Сияние рассвета|Сияние рассвета|Божественный канал: Знания веков|Божественный канал: Очарование животных и растений|Божественный канал: Двуличность|Благословение обманщика|Фейское присутствие|Первозданная осведомлённость|Божественный канал: Священное оружие|Священное оружие|Божественный канал: Изгнать нечистого|Божественный канал: Очищение отступника|Божественный канал: Гнев природы|Гнев природы|Божественный канал: Изгнать неверного|Дикий облик|Дикий спутник|Спутник следопыта|Техника тени|Искусства тени|Адепт стихий|Родство со стихией|Манипуляция стихией|Исцеляющая рука|Малый вызов|Гипнотический взгляд|Помощь земли|Верный скакун|Психические клинки|Канал: Путь к могиле|Канал: Контроль нежити|Канал: Жуткое присутствие|Воля смотрителей|Изгнание экстрапланара|Божественный канал: Чтение мыслей|Божественный канал: Плащ теней|Божественный канал: Подавляющее присутствие|Божественный канал: Требование порядка|Божественный канал: Бальзам мира|Божественный канал: Сумеречное святилище|Божественный канал: Ограждение магией",
  bonus: "Ярость|Вдохновение барда|Второе дыхание|Бешенство|Боевой дикий облик|Хитрое действие|Быстрые руки|Точное прицеливание|Улучшенная волшебная рука|Ловкая Волшебная рука|Ци|Сосредоточенность монаха|Боевые искусства|Источник магии|Врождённое чародейство|Боевой священник|Божественный канал: Обет вражды|Возложение рук|Удар паладина|Призыв дубликата|Шаги фей|Лечащий свет|Несравненный атлет|Мантия вдохновения|Божественный канал: Несравненный спортсмен|Божественный канал: Впечатляющий удар|Божественный канал: Посланник мира|Божественный канал: Вызов чемпиона|Божественный канал: Повернуть вспять|Связь с оружием|Военная связь|Звёздная форма|Гнев моря|Первобытный спутник|Телепатическая речь",
  react: "Острое словцо|Медленное падение|Отражение снарядов|Отражение атак|Невероятное уклонение|Защищающая вспышка|Гнев бури|Восстановление баланса|Божественный канал: Благословение бога войны|Божественный канал: Укор насилию",
  turn: "Скрытая атака|Безрассудная атака|Всплеск действий|Хитрый удар|Добыча охотника|Божественный гнев|Ужасающие удары|Повреждающая рука|Знамение|Дикое возрождение|Мрачная жатва"
};
var RULES_ABILITY_USE = { "2024|Бешенство": "turn", "2024|Дикий облик": "bonus", "2024|Обет вражды": "turn", "2024|Священное оружие": "turn", "2024|Ошеломляющий удар": "turn", "2024|Волна дикой магии": "turn", "2024|Пробуждённый разум": "bonus",
  "2014|Боевая магия": "bonus", "2014|Улучшенная боевая магия": "bonus", "2024|Бард|Боевая магия": "bonus",
  "2024|Угроза из засады": "turn", "2024|Воин богов": "bonus", "2024|Улучшенные иллюзии": "bonus", "2024|Избранный враг": "bonus",
  // Одно имя у разных классов — ключ с классом
  "2024|Паладин|Божественный канал": "bonus", "Бард|Психические клинки": "turn", "Чародей|Родство со стихией": "always" };
Object.keys(RULES_ABILITY_GROUPS).forEach(function(g) {
  RULES_ABILITY_GROUPS[g].split("|").forEach(function(n) { RULES_ABILITY_USE[n] = g; });
});
// Умение и его собственный ресурс под другим именем
var RULES_ABILITY_RES = { "Возложение рук": "lay_on_hands", "Угроза из засады": "dread_ambusher" };
// Умения, тратящие ресурс с другим именем
var RULES_ABILITY_COST = {};
["Изгнание нежити", "Сохранение жизни", "Сияние рассвета", "Призыв дубликата", "Направленный удар", "Священное оружие", "Гнев природы", "Обет вражды",
  "Вдохновляющий удар", "Несравненный атлет", "Канал: Путь к могиле", "Канал: Контроль нежити", "Канал: Жуткое присутствие", "Воля смотрителей",
  "Изгнание экстрапланара"].forEach(function(n) { RULES_ABILITY_COST[n] = ["Божественный канал"]; });
["Помощь земли", "Гнев моря", "Звёздная форма"].forEach(function(n) { RULES_ABILITY_COST[n] = ["Дикий облик"]; });
["Острое словцо", "Мантия вдохновения", "Психические клинки", "Слова ужаса"].forEach(function(n) { RULES_ABILITY_COST[n] = ["Вдохновение барда"]; });
["Ошеломляющий удар", "Техника тени", "Искусства тени", "Исцеляющая рука", "Повреждающая рука"].forEach(function(n) { RULES_ABILITY_COST[n] = ["Очки ци", "Очки сосредоточенности"]; });
RULES_ABILITY_COST["Ци"] = ["Очки ци"];
RULES_ABILITY_COST["Псионическая сила"] = ["Кости психической энергии"];
function rulesAbilityUse(char, name, cls) {
  var is24 = char && char.edition === "2024", byCls = cls + "|" + name;
  return (is24 && RULES_ABILITY_USE["2024|" + byCls]) || RULES_ABILITY_USE[(is24 ? "2024|" : "2014|") + name] || RULES_ABILITY_USE[byCls] || RULES_ABILITY_USE[name] || "always";
}
// Строка «что делает» там, где первое предложение описания этого не говорит; ключ «2024|имя» или «2024|класс|имя» точнее общего
var RULES_ABILITY_NOTE = {
  "Адское возмездие": "Ранившее вас существо горит: 3к10 урона огнём, успешный спасбросок Ловкости вдвое снижает урон.",
  "Тьма": "Магическая темнота радиусом 15 фт, тёмное зрение в ней не помогает.",
  "Сохранение жизни": "Делите 5 × уровень жреца хитов между существами в 30 фт, каждому не выше половины максимума.",
  "Божественный канал: Сохранение жизни": "Делите 5 × уровень жреца хитов между существами в 30 фт, каждому не выше половины максимума.",
  "Изгнание нежити": "Нежить в 30 фт проходит спасбросок Мудрости или минуту бежит от вас.",
  "Божественный канал: Изгнать нечистого": "Исчадия и нежить в 30 фт проходят спасбросок Мудрости или минуту бегут от вас.",
  "Дикий атакующий": "Дважды бросаете кости урона оружия и берёте любой результат.",
  "Ярость": "Преимущество на проверки и спасброски Силы, бонус к урону, сопротивление дробящему, колющему и рубящему урону.",
  "Бешенство": "В ярости каждый ход бонусным действием ещё одна рукопашная атака. После ярости получаете истощение.",
  "2024|Бешенство": "В ярости после Безрассудной атаки первое попадание наносит дополнительные к6 урона.",
  "Божественный канал": "Силы хватает на один из вариантов канала на выбор.",
  "2024|Божественный канал": "Божественная искра лечит или ранит, Изгнание нежити отпугивает мертвецов. Или умение домена.",
  "2024|Паладин|Божественный канал": "Божественное чувство: 10 минут чувствуете небожителей, исчадий и нежить в 60 фт. Или умение клятвы.",
  "Уничтожение нежити": "Слабая нежить, провалившая спасбросок от Изгнания нежити, сразу уничтожается.",
  "Наложение рук": "Касанием возвращаете хиты из запаса. 5 хитов запаса снимают болезнь или яд.",
  "Возложение рук": "Касанием возвращаете хиты из запаса. 5 хитов запаса снимают отравление.",
  "Божественный канал: Священное оружие": "Минуту прибавляете модификатор Харизмы к атакам оружием, оно ярко светится.",
  "Удар паладина": "Божественная кара: после попадания дополнительный урон излучением.",
  "Верный скакун": "Призываете скакуна заклинанием Поиск скакуна без ячейки.",
  "Спутник следопыта": "Приказываете зверю-спутнику: Атака, Рывок, Отход, Уклонение или Помощь.",
  "2024|Избранный враг": "Метка охотника без ячейки: каждое попадание по цели наносит ещё 1к6 урона силовым полем.",
  "Угроза из засады": "При попадании оружием ещё 2к6 урона психической энергией. В первый ход боя скорость +10 фт.",
  "Боевые искусства": "После действия Атака ещё один безоружный удар.",
  "2024|Боевые искусства": "Безоружный удар, его атака и урон могут идти от Ловкости.",
  "Ци": "Шквал ударов, Поступь ветра или Терпеливая оборона за очко ци.",
  "Сосредоточенность монаха": "Шквал ударов, Поступь ветра или Терпеливая оборона за очки сосредоточенности.",
  "Улучшенная волшебная рука": "Волшебная рука невидима: ею можно обчистить карман, вскрыть замок или снять ловушку.",
  "Связь с оружием": "Призываете в руку привязанное оружие.",
  "Военная связь": "Призываете в руку привязанное оружие.",
  "Источник магии": "Меняете единицы чародейства на ячейки заклинаний и ячейки на единицы.",
  "2024|Источник магии": "Меняете очки чародейства на ячейки заклинаний. Ячейки в очки переводите без действия.",
  "Знамение": "Заменяете бросок к20 одним из чисел, записанных после отдыха.",
  "Боевой дикий облик": "Принимаете облик бонусным действием. В облике тратите ячейку и лечитесь на 1к8 за её круг.",
  "Улучшенные иллюзии": "Накладываете Малую иллюзию, сразу со звуком и изображением.",
  "Лечащий свет": "Лечите себя или существо в 60 фт костями к6 из запаса.",
  "Воин богов": "Тратите кости к12 из запаса и лечитесь на их сумму.",
  "Псионическая сила": "Кости психической энергии усиливают особые приёмы, они перечислены в описании.",
  "Сохранить лицо": "Провалили бросок: +1 за каждого видимого союзника в 30 фт, не больше +5.",
  "Каменная стойкость": "Уменьшаете полученный урон на 1к12 + модификатор Телосложения.",
  "Везунчик": "Бросаете ещё один к20 и сами выбираете кость. Можно и против атаки по вам.",
  "2024|Везунчик": "Преимущество на свой бросок к20 или помеха на атаку по вам."
};
RULES_ABILITY_NOTE["2024|Воин|Псионическая сила"] = "Реакцией уменьшаете урон, раз в ход добавляете урон к попаданию или двигаете предметы и существ.";
/** Строка умения: своя фраза или первое предложение описания */
function rulesAbilityNote(char, name, cls, desc) {
  var is24 = char && char.edition === "2024", T = RULES_ABILITY_NOTE;
  return ((is24 && (T["2024|" + cls + "|" + name] || T["2024|" + name])) || (name === "Воин богов" && !is24 ? "" : T[name]) || rulesShortNote(desc)).replace(/(\d) (фт|м)(?![а-яё])/g, "$1\u00a0$2");
}
// Черты PHB: [тип, максимум, отдых]; заклинания черт «без ячейки» считает список заклинаний (featFree)
var RULES_FEAT_USE = {
  "lucky": ["always", 3, "long"], "martial_adept": ["always", 1, "short"], "inspiring_leader": ["always", 1, "short"], "healer": ["act"],
  "savage_attacker": ["turn"], "tavern_brawler": ["bonus"], "great_weapon_master": ["bonus"], "shield_master": ["bonus"], "charger": ["bonus"],
  "polearm_master": ["bonus"], "crossbow_expert": ["bonus"], "defensive_duelist": ["react"], "sentinel": ["react"], "mage_slayer": ["react"],
  "war_caster": ["react"], "grappler": ["act"],
  "f24-lucky": ["always", "pb", "long"], "f24-savage_attacker": ["turn"], "f24-tavern_brawler": ["turn"], "f24-healer": ["act"], "f24-war_caster": ["react"],
  "f24-grappler": ["turn"], "f24-dual_wielder": ["bonus"], "f24-crusher": ["turn"], "f24-piercer": ["turn"], "f24-slasher": ["turn"],
  "f24-great_weapon_master": ["bonus"], "f24-polearm_master": ["bonus"], "f24-shield_master": ["turn"], "f24-observant": ["bonus"], "f24-charger": ["turn"],
  "f24-defensive_duelist": ["react"], "f24-keen_mind": ["bonus"], "f24-durable": ["bonus"], "f24-telekinetic": ["bonus"], "f24-sentinel": ["react"],
  "f24-mage_slayer": ["always", 1, "short"], "f24-style_protection": ["react"], "f24-style_interception": ["react"],
  "f24-boon_recovery": ["always", 1, "long"], "f24-boon_fate": ["always", 1, "short"], "f24-boon_night_spirit": ["bonus"], "f24-boon_speed": ["bonus"],
  "f24-poisoner": ["bonus"], "f24-boon_energy_resistance": ["react"], "f24-boon_combat_prowess": ["turn"]
};
/** Черты расы: строка «…. Имя: описание. …» или готовый список → [{ name, desc, level }] */
function rulesParseTraits(traits) {
  var out = [], add = function(name, desc) {
    var lv = name.match(/\s*\(с (\d+) ур\.\)/) || desc.match(/^С (\d+) уровня/);
    out.push({ name: name.replace(/\s*\(с \d+ ур\.\)/, ""), desc: desc.trim(), level: lv ? parseInt(lv[1], 10) : 1 });
  };
  if (Array.isArray(traits)) {
    traits.forEach(function(t) { if (t && typeof t === "object" && t.name) add(String(t.name), String(t.desc || "").replace(/\u00a0/g, " ")); });
    return out;
  }
  var text = String(traits || "").replace(/\u00a0/g, " "), re = /(^|[.!»)] )([А-ЯЁA-Z](?:[^.:;!(]|\([^.)]*\)|\(с \d+ ур\.\)){2,70}): /g, m, heads = [];
  while ((m = re.exec(text))) { heads.push({ name: m[2], at: m.index + m[1].length, from: re.lastIndex }); re.lastIndex--; }
  heads.forEach(function(h, i) { add(h.name, text.slice(h.from, i + 1 < heads.length ? heads[i + 1].at : text.length)); });
  return out;
}
/** Тип действия и лимит по тексту черты расы: { use, max: 0 | число | "pb", restore: "" | "short" | "long" } */
function rulesTraitUse(desc) {
  var d = String(desc || "").replace(/\u00a0/g, " ").toLowerCase();
  var at = function(re) { var i = d.search(re); return i < 0 ? 1e6 : i; };
  var bonus = at(/бонусн\S* действи/), plain = d.replace(/бонусн\S* действи\S*/g, function(s) { return s.replace(/[^\s]/g, "_"); });
  var act = plain.search(/(^|[^а-яё])действием|вместо одной (из )?атак/);
  var best = [["bonus", bonus], ["react", at(/реакци/)], ["act", act < 0 ? 1e6 : act], ["turn", at(/раз (в|за) (каждый |свой )?ход/)]].sort(function(a, b) { return a[1] - b[1]; })[0];
  var max = 0, rest = /отдых/.test(d);
  if (rest && /раз\S* (в количестве|равн)|раз до [^.;]*отдыха равно бонусу мастерства|раз, равное/.test(d)) max = "pb";
  else if (/(^|[^а-яё\d])(1|один) раз (до|между) [^.;]*отдых|1 раз в день|восст[^;]*отдых/.test(d)) max = 1;
  return { use: best[1] < 1e6 ? best[0] : "always", max: max, restore: max ? (/коротк/.test(d) ? "short" : "long") : "" };
}
// Заклинания расы 2014: «с 3 ур. — щит», «Тьма 5 ур», «маскировка и сглаз — каждое 1 раз» → [{ name, level }]
function rulesTraitSpells(desc) {
  var d = String(desc || "").replace(/\u00a0/g, " "), out = [], m;
  if (!/заговор|каждое|как заклинание|заклинательн/i.test(d)) return out;
  var re = /с (\d+) ур\. — ([^,;.(]+?)(?= 1 раз|,|;| \(|$)/g;
  while ((m = re.exec(d))) out.push({ name: m[2], level: parseInt(m[1], 10) });
  re = /(?:^|, )([А-ЯЁ][а-яё]+(?: [а-яё]+)*) (\d+) ур(?!\.(?!$))/g;
  while ((m = re.exec(d))) out.push({ name: m[1], level: parseInt(m[2], 10) });
  if ((m = d.match(/^([а-яё ]+?) и ([а-яё ]+?) — каждое/i))) out.push({ name: m[1], level: 1 }, { name: m[2], level: 1 });
  else if ((m = d.match(/^([а-яё ]+?)(?:; с \d+ ур\. .*каждое| 1 раз до)/i)) && !/^заговор/i.test(m[1])) out.unshift({ name: m[1], level: 1 });
  return out;
}
function _rulesSpellUse(name) {
  var low = name.toLowerCase(), s = (typeof SPELL_DATABASE !== "undefined" ? SPELL_DATABASE : []).find(function(x) { return String(x.name).toLowerCase() === low; });
  var t = s ? String(s.time || "").toLowerCase() : "";
  return { desc: s ? String(s.desc || "") : "", use: /бонусн/.test(t) ? "bonus" : /реакци/.test(t) ? "react" : "act", name: s ? s.name : name.charAt(0).toUpperCase() + name.slice(1) };
}
/** Умения расы (вида) персонажа: [{ id, name, label, desc, note, use, max, restore }] — уже открытые на его уровне */
function rulesRaceAbilities(char) {
  var rd = char && char.race && edData(char).RACE_DATA[char.race];
  if (!rd) return [];
  var lvl = char.level || 1, pb = getProficiencyBonus(lvl), out = [], picks = char.speciesChoices || {};
  var id = function(n) { return "race_" + n.toLowerCase().replace(/[^а-яёa-z0-9]+/g, "_"); };
  rulesParseTraits(rd.traits).forEach(function(t) {
    if (t.level > lvl || /^(Языки|Размер|Подтип|Скорость)$/.test(t.name)) return;
    var opt = null, pending = false;
    (rd.choices || []).forEach(function(ch) {
      if (ch.name === t.name) opt = (ch.options || []).find(function(o) { return o.id === picks[ch.id]; }) || null;
      if (ch.name === t.name) pending = !opt;
    });
    var spells = Array.isArray(rd.traits) ? [] : rulesTraitSpells(t.desc);
    var u = rulesTraitUse(opt ? opt.desc + " " + t.desc : t.desc), num = u.max === "pb" ? pb : u.max;
    var rest = { restore: u.restore || "long" };
    var cantrip = spells.length ? t.desc.match(/([А-ЯЁ][а-яё]+(?: [а-яё]+)*) \(заговор\)|заговор ([А-ЯЁ][а-яё]+(?: [а-яё]+)*)/) : null;
    if (!spells.length || /заговор/i.test(t.desc)) out.push({ id: id(t.name), name: t.name, label: t.name + (opt ? ": " + opt.name : ""), desc: opt ? opt.desc + "\n" + t.desc : t.desc,
      note: pending ? "Выбор ещё не\u00a0сделан." : opt ? opt.desc : cantrip ? "Заговор " + (cantrip[1] || cantrip[2]) + "." : t.desc, use: spells.length ? "always" : u.use, max: spells.length ? 0 : num, restore: spells.length ? "" : u.restore });
    spells.forEach(function(s) {
      if (s.level > lvl) return;
      var sp = _rulesSpellUse(/^фей огонь$/i.test(s.name) ? "Огонь фей" : s.name);
      out.push({ id: id(t.name + "_" + s.name), name: sp.name, label: sp.name, desc: (sp.desc ? sp.desc + "\n" : "") + "Без\u00a0ячейки. " + t.name + ": " + t.desc, note: sp.desc || "Заклинание без\u00a0ячейки.", use: sp.use, max: 1, restore: rest.restore });
    });
  });
  return out;
}
/** Лимиты расы и черт в виде ресурсов: отметки, сброс отдыхом и сводка отдыха работают как у ресурсов класса */
function rulesOwnResources(char) {
  if (!char || typeof edData !== "function") return [];
  var lvl = char.level || 1, out = [];
  var add = function(id, name, max, restore, src) {
    var by = {}; by[lvl] = max;
    out.push({ id: id, name: name, maxByLevel: by, restoreOn: restore, _own: true, _cls: src, _clsLevel: lvl });
  };
  rulesRaceAbilities(char).forEach(function(a) { if (a.max) add(a.id, a.name, a.max, a.restore, char.race); });
  rulesOwnAbilities(char).forEach(function(a) { if (a.max) add("own_" + a.id, a.name, a.max, a.restore, "Своё умение"); });
  (Array.isArray(char.feats) ? char.feats : []).forEach(function(f) {
    var fid = f && (f.id || f), u = RULES_FEAT_USE[fid];
    if (u && u[1]) add("feat_" + fid, f.name || (typeof getFeatDef === "function" && (getFeatDef(char, fid) || {}).name) || fid, u[1] === "pb" ? getProficiencyBonus(lvl) : u[1], u[2], "Черта");
  });
  return out;
}
/** Одно предложение «что делает»: без слов о типе действия (их говорит группа) и без сокращений на конце */
function rulesShortNote(desc) {
  var s = String(desc || "").replace(/^(Черта боевого стиля: |\+1 к [^.]*?\(макс \d+\)\.\s*)/, "").replace(/^С \d+ уровня\s+/, "")
    .replace(/^(бонусным действием|бонусное действие|действием магия|действием|действие|реакцией|реакция)(\s*[—–:;-]\s*|,?\s+(?!и |«|Магия и ))/i, "").trim(), re = /[.;](?=\s|$)/g, m;
  while ((m = re.exec(s))) {
    if (m.index < 20 || /(^|[^а-яё])(ур|фт|мод|макс|мин|доп|др|напр|восст|перс|см|т|п|д|Сл)$/i.test(s.slice(0, m.index))) continue;
    var head = s.slice(0, m.index);
    if (head.split("(").length > head.split(")").length) continue; // точка внутри скобок
    s = s.slice(0, m.index); break;
  }
  s = s.replace(/[.;]$/, "").replace(/(\d)\s?(м|фт)(?![а-яё])/g, "$1\u00a0$2").replace(/спасбросок (СИЛ|ЛОВ|ТЕЛ|ИНТ|МУД|МДР|ХАР)(?![А-ЯЁ])/g, function(all, k) {
    return "спасбросок " + { "СИЛ": "Силы", "ЛОВ": "Ловкости", "ТЕЛ": "Телосложения", "ИНТ": "Интеллекта", "МУД": "Мудрости", "МДР": "Мудрости", "ХАР": "Харизмы" }[k];
  });
  return s ? s.charAt(0).toUpperCase() + s.slice(1) + "." : "";
}

// БОЙ-7: «Мой ход». Отметки eco (BATTLE_DATA.economy, null — ход только начался): action / bonus / reaction — потрачено;
// hits — ударов в текущем действии «Атака»; shots — чем уже стреляли с перезарядкой; extra — запас действий от «Всплеска»;
// once — применённое «раз в ход»; last — оружие последнего удара; attacked — было действие «Атака», struck — чем в нём били;
// pend — последний удар { i: оружие, off: второй рукой, d: урон брошен, s: Кара добавлена, r: добавки по попаданию };
// dash — был Рывок; free — удары, открытые умением { n, un }; ready — действие подготовлено;
// moved — пройдено футов, dashes — Рывков любой свечой, dashBy — какой именно, dashAsk — умение могло быть Рывком
var RULES_NO_ACTIONS = ["incapacitated", "paralyzed", "petrified", "stunned", "unconscious"];
/** Почему персонаж не может действовать вовсе, "" — может */
function rulesTurnBlock(char) {
  if (!char) return "";
  if (rulesIsDead(char)) return "Персонаж мёртв";
  if (!rulesFormOwnHp(char) && char.combat && char.combat.hpMax > 0 && !(char.combat.hpCurrent > 0)) return "0\u00a0хитов: действовать нельзя";
  var id = RULES_NO_ACTIONS.find(function(k) { return (char.conditions || []).indexOf(k) !== -1; });
  if (!id) return "";
  var def = edData(char).CONDITIONS.find(function(x) { return x.id === id; });
  return "Действовать нельзя: " + String(def ? def.name : id).replace(/^[^А-Яа-яЁё]+/, "").toLowerCase();
}
/** Ударов за действие «Атака» этим оружием; без оружия в аргументе — лучшее для персонажа */
function rulesTurnHitLimit(char, weapon) {
  var n = rulesAttacksPerAction(char);
  if (weapon) return weapon.unarmed ? n : Math.max(n, rulesPactWeaponAttacks(char));
  return (char.weapons || []).some(function(w) { return w && w.name; }) ? Math.max(n, rulesPactWeaponAttacks(char)) : n;
}
/** Движение в ход: [осталось, всего]; каждый Рывок добавляет скорость ещё раз */
function rulesTurnMove(speed, eco) {
  var all = Math.max(0, speed) * (1 + (eco.dashes || 0));
  return [Math.max(0, all - (eco.moved || 0)), all];
}
function rulesTurnDash(eco, key) {
  eco.dashes = (eco.dashes || 0) + 1;
  if (!eco.dashBy) eco.dashBy = {};
  eco.dashBy[key] = 1;
  delete eco.dashAsk;
  if (key === "action") eco.dash = 1;
  return eco;
}
/** Свечу зажгли снова — Рывок, на который она ушла, тоже отменяется */
function rulesTurnUndash(eco, key) {
  if (key === "bonus") delete eco.dashAsk;
  if (!eco.dashBy || !eco.dashBy[key]) return eco;
  delete eco.dashBy[key];
  eco.dashes--;
  if (key === "action") delete eco.dash;
  return eco;
}
/** Умение позволяет своему персонажу Рывок (а не требует его и не командует зверем) */
function rulesDashText(text) {
  text = String(text || "").replace(/\u00a0/g, " ");
  return /Рывок/.test(text) && !/после (действия )?«?Рывок|спутник|звер/i.test(text);
}
function rulesTurnSpend(eco, key) {
  if (eco.dashBy) delete eco.dashBy[key];
  if (key === "bonus") delete eco.dashAsk;
  if (key === "action") {
    eco.hits = 0; eco.shots = {}; delete eco.swap; delete eco.byCast;
    if (eco.extra > 0) { eco.extra--; eco.action = false; return eco; }
  }
  eco[key] = true;
  return eco;
}
/** Вернуть потраченное: и по ошибке, и «Всплеском действий» */
function rulesTurnRestore(eco, key) {
  if (key === "action") { eco.hits = 0; eco.shots = {}; delete eco.swap; }
  eco[key] = false;
  return eco;
}
/** «Всплеск действий»: потраченное действие возвращается, непотраченное — ложится в запас */
function rulesTurnSurge(eco) {
  eco.surged = 1;
  if (eco.action || eco.hits) eco.noMagic = 1; // PHB 2024: добавленное действие — не «Магия», а своё уже занято
  if (eco.action) return rulesTurnRestore(eco, "action");
  eco.extra = (eco.extra || 0) + 1;
  return eco;
}
/** Удар действием «Атака»; когда удары этим оружием кончились — действие потрачено */
function rulesTurnHit(char, eco, weapon, index) {
  eco.hits = (eco.hits || 0) + 1;
  eco.last = index;
  eco.attacked = 1;
  if (index != null) { eco.struck = eco.struck || {}; eco.struck[index] = 1; }
  if (rulesWeaponLoading(char, weapon)) { eco.shots = eco.shots || {}; eco.shots[index] = 1; }
  if (eco.hits >= rulesTurnHitLimit(char, weapon)) rulesTurnSpend(eco, "action");
  return eco;
}
// Вторая рука (PHB 2014 стр. 195, PHB 2024 стр. 205–206). opener — удар, который её открывает; иначе — сам второй удар
function rulesOffhandFits(char, weapon, opener) {
  if (!weapon || weapon.unarmed) return false;
  var is24 = char.edition === "2024", n = _weaponNotes(weapon), light = /л[её]гкое/.test(n), melee = !rulesWeaponIsRanged(weapon) || rulesWeaponIsThrowable(weapon);
  if (light && (is24 || melee)) return true;
  // «Использование двух оружий»: 2014 — любое одноручное рукопашное, 2024 — только для второго удара
  return melee && n.indexOf("двуручн") === -1 && (is24 ? !opener && rulesHasFeat(char, "f24-dual_wielder") : rulesHasFeat(char, "dual_wielder"));
}
/** Второй удар оружием index: { why, free }; twin — таких оружий два, nick — освоен приём «Выпад» (удар без бонусного действия) */
function rulesOffhandState(char, eco, index, twin, nick) {
  var is24 = char.edition === "2024", once = (eco.once && eco.once.offhand) || 0;
  var by = Object.keys(eco.struck || {}).filter(function(k) { return rulesOffhandFits(char, (char.weapons || [])[k], true); });
  if (!by.length) return { why: "Сначала ударьте " + (!is24 && rulesHasFeat(char, "dual_wielder") ? "одноручным" : "лёгким") + " оружием.", free: false };
  if (!twin && !by.some(function(k) { return +k !== +index; })) return { why: "Нужно другое оружие.", free: false };
  var free = !!nick && !once;
  if (once && !(is24 && rulesHasFeat(char, "f24-dual_wielder"))) return { why: "Уже применено в\u00a0этот ход.", free: false };
  return { why: !free && eco.bonus ? "Бонусное действие потрачено." : "", free: free };
}
/** Монашеское оружие PHB 2014 (стр. 78): короткий меч и простое рукопашное без «двуручное» и «тяжёлое»; безоружный удар тоже годится */
function rulesIsMonkWeapon(char, weapon) {
  if (!weapon) return false;
  if (weapon.unarmed) return true;
  var p = typeof _weaponPresetByName === "function" ? _weaponPresetByName(weapon.name, char) : null;
  if (rulesWeaponIsRanged(weapon) && !rulesWeaponIsThrowable(weapon) || /двуручн|тяж[её]л/.test(_weaponNotes(weapon))) return false;
  return !p || p.category === "simple" || p.name === "Короткий меч";
}
/** Чего не хватает бонусному умению: сначала Атака, Рывок и т. п.; "" — можно. weaponAt(номер) — оружие, безоружный удар тоже */
function rulesTurnNeed(char, eco, name, featId, weaponAt) {
  var is24 = char.edition === "2024", did = !!eco.attacked, first = "Сначала действие Атака";
  var hit = function(fn) { return Object.keys(eco.struck || {}).some(function(k) { var w = weaponAt(+k); return !!w && fn(w, _weaponNotes(w)); }); };
  if (name === "Боевые искусства") {
    if (!rulesMartialArtsDie(char)) return "Только без\u00a0доспеха и\u00a0щита.";
    return is24 || hit(function(w) { return rulesIsMonkWeapon(char, w); }) ? "" : first + " безоружным ударом или монашеским оружием.";
  }
  if (!is24 && (name === "Шквал ударов" || name === "Боевой священник" || featId === "shield_master")) return did ? "" : first + ".";
  if (featId === "polearm_master") return hit(function(w) { return rulesFeatStrikeFits(featId, w); }) ? "" : first + " алебардой, глефой или посохом.";
  if (featId === "f24-polearm_master") return hit(function(w) { return rulesFeatStrikeFits(featId, w); }) ? "" : first + " посохом, копьём или тяжёлым оружием с\u00a0досягаемостью.";
  if (featId === "crossbow_expert") return hit(function(w, n) { return !w.unarmed && n.indexOf("двуручн") === -1; }) ? "" : first + " одноручным оружием.";
  // «Боевая магия»: Мистический рыцарь 2014 (стр. 75) — после заговора действием, 18 ур. и бард — после любого заклинания действием
  if (/^(Улучшенная б|Б)оевая магия$/.test(name)) {
    var any = name !== "Боевая магия" || (is24 ? charClassLevel(char, "Бард") >= 14 : (char.classes && char.classes.length ? char.classes : [char]).some(function(e) { return e.class === "Бард" && /^коллегия доблести$/i.test(e.subclass || "") && e.level >= 14; }));
    return ((eco.once && eco.once.casts) || []).some(function(x) { return x.k === "action" && (any || x.c); }) ? "" : "Сначала " + (any ? "заклинание" : "заговор") + " действием.";
  }
  if (featId === "charger") return eco.dash ? "" : "Сначала действие Рывок.";
  return "";
}
// «Раз в ход», которые действуют только в свой ход; прочие годятся и при ударе реакцией
function rulesTurnOwnOnly(name, featId) {
  return /^(Всплеск действий|Безрассудная атака|Бешенство|Божественный гнев|Священное оружие|Обет вражды|Дикое возрождение)/.test(name) ||
    ["f24-charger", "f24-shield_master", "f24-grappler", "f24-tavern_brawler"].indexOf(featId) !== -1;
}
/** Варианты Ци / Сосредоточенности: [имя, цена в очках, что делает, ударов] */
function rulesMonkFocus(char) {
  if (char.edition !== "2024") return [["Шквал ударов", 1, "Два безоружных удара.", 2], ["Терпеливая оборона", 1, "Уклонение.", 0], ["Поступь ветра", 1, "Отход или Рывок, дальность прыжка вдвое больше.", 0]];
  var n = charClassLevel(char, "Монах") >= 10 ? 3 : 2;
  return [["Шквал ударов", 1, (n === 3 ? "Три" : "Два") + " безоружных удара.", n], ["Терпеливая оборона", 0, "Отход.", 0], ["Терпеливая оборона с\u00a0очком", 1, "Отход и\u00a0Уклонение.", 0],
    ["Поступь ветра", 0, "Рывок.", 0], ["Поступь ветра с\u00a0очком", 1, "Отход и\u00a0Рывок, дальность прыжка вдвое больше.", 0]];
}
/** Почему этим оружием сейчас не ударить (действие ещё не потрачено), "" — можно */
function rulesTurnHitReason(char, eco, weapon, index) {
  if (eco.shots && eco.shots[index]) return "Перезарядка: один выстрел за\u00a0действие";
  return (eco.hits || 0) >= rulesTurnHitLimit(char, weapon) ? "Больше ударов этим не\u00a0осталось" : "";
}
/** Почему закрыта вся группа: action | bonus | reaction; mine — идёт свой ход */
function rulesTurnReason(char, eco, key, mine) {
  var block = rulesTurnBlock(char);
  if (block) return block + ".";
  if (key !== "reaction" && !mine) return "Сейчас не\u00a0ваш ход.";
  if (!eco[key]) return "";
  return key === "action" ? "Действие потрачено." : key === "bonus" ? "Бонусное действие потрачено." : "Реакция потрачена, вернётся в\u00a0начале вашего хода.";
}
/** Черта, которая бонусным действием даёт один удар: каким оружием. null — не такая */
function rulesFeatStrike(featId) {
  return /^(f24-)?(polearm_master|great_weapon_master)$|^crossbow_expert$/.test(featId || "") ? { n: 1, feat: featId } : null;
}
/** Урон удара с учётом того, чем он оплачен: удар древком — к4 дробящего (PHB 2014 стр. 168, PHB 2024 стр. 197), «Прорубание» — без положительного модификатора (PHB 2024 стр. 206) */
function rulesStrikeDamage(by, damage, type, m) {
  var pole = /polearm_master$/.test(by || "");
  return { damage: pole ? String(damage || "").replace(/^\s*\d+\s*[кdд]\s*\d+/i, "1к4") : damage, type: pole ? "Дробящий" : type,
    mod: by === "cleave" ? m.damageMod - Math.max(0, m.statMod) : m.damageMod };
}
function rulesFeatStrikeFits(featId, w) {
  var n = _weaponNotes(w);
  if (featId === "polearm_master") return /алебард|посох|глеф/i.test(w.name);
  if (featId === "f24-polearm_master") return /посох|копь[её]/i.test(w.name) && !/метательное копь/i.test(w.name) || /тяж[её]л/.test(n) && /досягаем/.test(n);
  if (featId === "crossbow_expert") return /арбалет/i.test(w.name) && n.indexOf("двуручн") === -1;
  return !rulesWeaponIsRanged(w);
}
/** Удар, открытый умением (eco.free), годится для этого оружия */
function rulesTurnFreeFits(eco, weapon) {
  var f = eco.free;
  return !!f && f.n > 0 && !!weapon && (f.un ? !!weapon.unarmed : !weapon.unarmed && (f.feat ? rulesFeatStrikeFits(f.feat, weapon) : !f.melee || !rulesWeaponIsRanged(weapon)));
}
/** Чем платит повторный урон заклинания: action | bonus | reaction | hit — по попаданию; "" — случается сам */
function rulesRepeatTurnKey(rep) {
  if (rep && /по\s+попаданию/.test(rep.label || "")) return /союзник/.test(rep.hint || "") ? "" : "hit"; // аура: попасть мог и союзник
  var m = /^(бонусн|реакци|действие)/.exec((rep && rep.hint) || "");
  return !m ? "" : m[1] === "бонусн" ? "bonus" : m[1] === "реакци" ? "reaction" : "action";
}
/** «Быстрые руки» Вора 3: предмет бонусным действием — 2014 только немагический (стр. 97), 2024 и магический, то есть свиток (стр. 143) */
function rulesItemFast(char, category, name) {
  var list = char.classes && char.classes.length ? char.classes : [char];
  var scroll = category === "scroll" || /свит/i.test(name || "");
  return category !== "potion" && (scroll ? char.edition === "2024" : /набор целителя|калтроп|шарик|кислот|алхимич|святая вода|масл/i.test(name || "")) &&
    list.some(function(e) { return e.class === "Плут" && e.subclass === "Вор" && e.level >= 3; });
}
/** Чем платит предмет в бою: action | bonus | reaction | hit — вместо удара (2024); "" — ничем (стрелы, факел, еда). spell — заклинание свитка, если известно */
function rulesItemTurnKey(char, category, name, spell) {
  var is24 = char.edition === "2024", n = String(name || "").toLowerCase();
  if (/кислот|алхимич|святая вода|масл/.test(n) && category !== "potion") return is24 ? "hit" : "action";
  if (category === "potion" || /зель|эликсир|противояд|(^|\s)яд(\s|$)/.test(n)) return is24 ? "bonus" : "action";
  if (spell && (category === "scroll" || /свит/.test(n))) return rulesSpellTurnKey(spell) || "action";
  return category === "scroll" || /свит|набор целителя|калтроп|шарик/.test(n) ? "action" : "";
}
/** Удар сверх действия «Атака», на который персонаж имеет право: once-метка или bonus; "" — нет. what.cleave — освоено «Прорубание» */
function rulesTurnSpareHit(char, eco, what) {
  var w = what.weapon, once = eco.once || {}, again = !!(eco.struck && eco.struck[what.index]);
  if (!w) return "";
  if (w.unarmed && !eco.bonus && rulesMartialArtsDie(char) && !rulesTurnNeed(char, eco, "Боевые искусства", "", function(k) { return k === what.index ? w : (char.weapons || [])[k]; })) return "bonus";
  if (again && what.cleave && !once.cleave && !rulesWeaponIsRanged(w)) return "cleave";
  if (again && !once["horde-breaker"] && rulesWeaponExtras(char, w).some(function(x) { return x.id === "horde-breaker"; })) return "horde-breaker";
  return (char.effects || []).indexOf("haste") !== -1 && !once.haste ? "haste" : "";
}
/** ХОД-1: можно ли это сейчас. what.kind: attack | offhand | damage | smite | strike | cast | repeat | item; mine — ход свой, who — чей.
    Ответ: why — нельзя, ask — сначала спросить (hit — удара лист не видел, react — удар в чужой ход, own — реакция в свой), by — чем платится удар */
function rulesTurnGate(char, eco, what) {
  var block = rulesTurnBlock(char), mine = !!what.mine, kind = what.kind, no = function(t) { return { why: t }; }, p = eco.pend;
  if (block) return no(block + ".");
  var pay = function(key) { return rulesTurnReason(char, eco, key, mine) || (key === "action" && eco.hits ? "Действие занято Атакой." : ""); };
  if (kind === "attack") {
    var by = what.by || (!mine ? "reaction" : rulesTurnFreeFits(eco, what.weapon) ? "free" : "action");
    if (by === "free") return rulesTurnFreeFits(eco, what.weapon) ? { by: by } : no("Удары умением кончились.");
    if (by === "action") { var r = rulesTurnReason(char, eco, by, mine) || rulesTurnHitReason(char, eco, what.weapon, what.index), more = r ? rulesTurnSpareHit(char, eco, what) : ""; return more ? { by: more } : r ? no(r.replace(/([^.])$/, "$1.")) : { by: by }; }
    if (by === "bonus" || by === "reaction") {
      var shut = rulesTurnReason(char, eco, by, mine);
      return shut ? no(shut) : { by: by, ask: by !== "reaction" ? "" : mine ? "own" : what.by ? "" : "react" };
    }
    return eco.once && eco.once[by] ? no("Уже применено в\u00a0этот ход.") : { by: by };
  }
  if (kind === "offhand") return !mine ? no("Сейчас не\u00a0ваш ход.") : what.state && what.state.why ? no(what.state.why) : { by: "offhand" };
  if (kind === "cast") {
    var key = what.quick ? "bonus" : rulesSpellTurnKey(what.spell);
    // подготовленное заклинание и «Боевой заклинатель»: действием в чужой ход — реакцией
    if (key === "action" && !mine && (eco.ready || rulesHasFeat(char, "war_caster") || rulesHasFeat(char, "f24-war_caster"))) {
      var stop = rulesCastBlock(char, what.spell) || rulesTurnReason(char, eco, "reaction", mine);
      return stop ? no(stop) : { ask: "react" };
    }
    return no(key ? rulesTurnReason(char, eco, key, mine) || rulesTurnCastReason(char, eco, what.spell, what) : "");
  }
  if (kind === "item" && what.key && what.key !== "hit") {
    // свиток — тоже наложение заклинания, только без ячейки (PHB 2014 стр. 201, PHB 2024 стр. 218)
    var read = function(k) { return what.spell ? rulesTurnCastReason(char, eco, what.spell, { free: true, scroll: true, key: k, own: what.own }) : ""; }, shutItem = pay(what.key) || read(what.key);
    return shutItem && what.fast && what.key === "action" && mine && !eco.bonus && !read("bonus") ? { key: "bonus" } : no(shutItem);
  }
  if (kind === "repeat" && what.later && ((eco.once && eco.once.casts) || []).some(function(x) { return x.n === what.name; })) return no("Повтор\u00a0— со\u00a0следующего вашего хода.");
  if (kind === "item" || (kind === "repeat" && what.key !== "hit")) return no(!what.key ? "" : what.key === "hit" ? rulesTurnReason(char, eco, "action", mine) : pay(what.key));
  // дальше — то, что бывает только после удара
  var same = !!p && (kind === "repeat" || (p.i === what.index && (kind !== "damage" || !p.off === !what.off))); // Кара и Божественный удар годятся и ко второй руке
  if (kind === "strike" && eco.once && eco.once["divine-strike"]) return no("Уже применено в\u00a0этот ход.");
  if (kind === "strike" && !mine) return no("Только в\u00a0свой ход.");
  if (what.why) return no(what.why);
  if (kind === "smite" && same && p.s) return no("К\u00a0этому удару Кара уже добавлена.");
  if (kind === "repeat" && same && p.r && p.r[what.name]) return no("К\u00a0этому удару урон уже добавлен.");
  if (same && !(kind === "damage" && p.d)) return {};
  var used = same && kind === "damage" ? "Урон этого удара уже брошен." : "";
  if (kind === "repeat") return no("Сначала попадите оружием.");
  if (!mine) return no(used || "Сейчас не\u00a0ваш ход, удара ещё не\u00a0было.");
  var g = rulesTurnGate(char, eco, what.off ? { kind: "offhand", mine: mine, state: what.state } : { kind: "attack", mine: mine, weapon: what.weapon, index: what.index, cleave: what.cleave });
  return g.why ? no((used ? used + " " : "") + g.why) : { ask: "hit", used: !!used, by: g.by };
}
/** Стадия свечи: 1 — целая, 2–4 — часть ударов сделана, 6 — погасла */
function rulesTurnCandle(char, eco, key, mine) {
  if (rulesTurnReason(char, eco, key, mine)) return 6;
  if (key !== "action" || !eco.hits) return 1;
  var left = Math.max(1, rulesTurnHitLimit(char) - eco.hits);
  return left === 1 ? (rulesTurnHitLimit(char) > 2 ? 4 : 3) : left === 2 ? (rulesTurnHitLimit(char) > 3 ? 3 : 2) : 2;
}

// БОЙ-7б: заклинания в свой ход. eco.once.casts — наложенное в этот ход { k: свеча, l: круг, c: заговор за действие, s: потрачена ячейка, q: ускорено, n: название };
// eco.noMagic — действием «Магия» больше нельзя (2024: Всплеск действий), eco.swap — удар уже заменён заговором
/** Свеча заклинания по времени накладывания; "" — дольше одного хода */
function rulesSpellTurnKey(spell) {
  var t = String((spell && spell.time) || "").toLowerCase();
  return /бонусн/.test(t) ? "bonus" : /реакци/.test(t) ? "reaction" : /^\s*(1\s+)?действи/.test(t) ? "action" : "";
}
/** Почему персонаж не может накладывать заклинания вовсе (со spell — это заклинание), "" — может */
function rulesCastBlock(char, spell) {
  if ((char.effects || []).indexOf("barbarian_rage") !== -1) return "В\u00a0ярости заклинания не\u00a0накладываются.";
  if (!char.form || !char.form.kind) return "";
  var no = "В\u00a0облике зверя заклинания не\u00a0накладываются.", is24 = char.edition === "2024", lvl = charClassLevel(char, "Друид");
  if (char.form.kind !== "wild") return no;
  // Круг луны 2024 (стр. 96): свои заклинания круга доступны и в облике
  var moon = is24 && lvl >= 3 && (char.classes && char.classes.length ? char.classes : [char]).some(function(e) { return e.subclass === "Круг луны"; });
  if (!spell) return lvl >= 18 || moon ? "" : no;
  var res = moon && edData(char).SUBCLASS_RESOURCES["Круг луны"], own = res && res.passive && res.passive.subclassSpells;
  if (own && Object.keys(own.byLevel || {}).some(function(k) { return lvl >= +k && own.byLevel[k].some(function(n) { return String(n).replace(/\s*\([^)]*\)\s*$/, "") === spell.name; }); })) return "";
  if (lvl < 18) return "В\u00a0облике зверя это заклинание не\u00a0накладывается.";
  // «Звериные заклинания»: 2014 (стр. 67) — только друида и без материальных компонентов, с 20 ур. — кроме ценных; 2024 (стр. 91) — кроме ценных
  var mat = (String(spell.components || "").match(/[MМ]\s*(\(.*)?$/) || [])[0], costly = !!mat && /\d\s*(зм|см|мм|эм|пм)|стоим|расход|поглощ|потребл/i.test(mat);
  if (!is24 && Array.isArray(spell.classes) && spell.classes.indexOf("druid") === -1) return "В\u00a0облике зверя доступны только заклинания друида.";
  return costly || (mat && !is24 && lvl < 20) ? "В\u00a0облике зверя нет материальных компонентов." : "";
}
/** Сколько ударов действия «Атака» заменяет заклинание, 0 — нисколько: заговор — один (Певец меча 6, 2024 — Мистический рыцарь 7 и Коллегия доблести 6),
    заклинание волшебника 1–2 круга — два (2024, Мистический рыцарь 18, стр. 73). eco.swap — что уже заменяли: 1, 2 или сумма */
function rulesCantripSwap(char, eco, spell) {
  var need = !spell ? 0 : spell.level ? 2 : 1, hits = (eco && eco.hits) || 0;
  if (!need || spell.level > 2 || rulesSpellTurnKey(spell) !== "action" || (((eco && eco.swap) || 0) & need) || (need === 2 && rulesTurnHitLimit(char) - hits < 2)) return 0;
  var is24 = char.edition === "2024", from = Array.isArray(spell.classes) ? spell.classes : [];
  var list = char.classes && char.classes.length ? char.classes : [{ class: char.class, level: char.level, subclass: char.subclass }];
  return list.some(function(e) {
    if (need === 2) return is24 && e.class === "Воин" && e.subclass === "Мистический рыцарь" && e.level >= 18 && from.indexOf("wizard") !== -1;
    if (e.class === "Волшебник") return e.subclass === "Певец меча" && e.level >= 6;
    if (!is24) return false;
    return e.class === "Воин" ? e.subclass === "Мистический рыцарь" && e.level >= 7 && from.indexOf("wizard") !== -1 : e.class === "Бард" && /^коллегия доблести$/i.test(e.subclass || "") && e.level >= 6;
  }) ? need : 0;
}
/** Почему заклинание нельзя наложить сейчас (сама свеча цела), "" — можно. o: scroll — со свитка, key — свеча вместо обычной, quick — ускоренное, free — есть чем без ячейки, own — идёт свой ход, а не чужой или безымянный */
function rulesTurnCastReason(char, eco, spell, o) {
  var block = rulesCastBlock(char, spell), key = o.key || (o.quick ? "bonus" : rulesSpellTurnKey(spell)), lvl = spell.level || 0, is24 = char.edition === "2024";
  if (block) return block;
  var swap = key === "action" && !o.scroll && rulesCantripSwap(char, eco, spell);
  if (key === "action" && !swap) {
    if (eco.hits) return "Действие занято Атакой.";
    if (is24 && eco.noMagic) return "«Всплеск действий» не\u00a0даёт действие Магия.";
  }
  if (key === "reaction" && !o.own) return "";
  var casts = (eco.once && eco.once.casts) || [], any = function(f) { return casts.some(function(x) { return x[f]; }); };
  if (is24) {
    if (any("q") && lvl) return "После ускоренного в\u00a0этот ход остались заговоры.";
    if (o.quick && any("l")) return "В\u00a0этот ход уже было заклинание 1+\u00a0уровня.";
    return lvl && !o.free && any("s") ? "Ячейка в\u00a0этот ход уже потрачена." : "";
  }
  if (casts.some(function(x) { return x.k === "bonus"; }) && (lvl || key !== "action")) return "После заклинания бонусным действием остались заговоры за\u00a0действие.";
  return key === "bonus" && casts.some(function(x) { return !x.c; }) ? "В\u00a0этот ход уже было другое заклинание." : "";
}
/** Заклинание наложено: погасить свечу и запомнить. slotType — чем оплачено. own — как в rulesTurnCastReason; mine — ход свой */
function rulesTurnCast(char, eco, spell, slotType, o) {
  var key = o.key || (o.quick ? "bonus" : rulesSpellTurnKey(spell)), lvl = spell.level || 0;
  if (!key || (key !== "reaction" && !o.mine)) return eco; // чужой ход: заклинание было подготовлено заранее
  var swap = key === "action" && !eco.action && !o.scroll ? rulesCantripSwap(char, eco, spell) : 0;
  if (swap) {
    for (var h = 0; h < swap; h++) rulesTurnHit(char, eco, { unarmed: true }, null);
    if (!eco.action && eco.hits) eco.swap = (eco.swap || 0) | swap;
  } else if (!eco[key]) {
    rulesTurnSpend(eco, key);
    if (key === "action") eco.noMagic = eco.byCast = 1;
  }
  if (key === "reaction" && !o.own) return eco;
  if (!eco.once) eco.once = {};
  (eco.once.casts = eco.once.casts || []).push({ k: key, l: lvl, c: !lvl && key === "action" ? 1 : 0, s: slotType === "slot" || slotType === "pact" ? 1 : 0, q: o.quick ? 1 : 0, n: spell.name });
  return eco;
}
/** Свечу зажгли снова: последнее заклинание этой свечи больше не в счёт */
function rulesTurnUncast(eco, key) {
  var casts = (eco.once && eco.once.casts) || [];
  if (key === "action" && !eco.byCast) return eco; // действие ушло не на заклинание
  for (var i = casts.length - 1; i >= 0; i--) if (casts[i].k === key) {
    casts.splice(i, 1);
    if (key === "action" && !eco.surged) delete eco.noMagic;
    break;
  }
  return eco;
}

// БОЙ-4: прыжок в футах (PHB 2014 стр. 182, PHB 2024 прил. C): длина — значение Силы, высота — 3 + мод. Силы,
// с места вдвое меньше, дробь вниз. Чемпион 7 и Вор 3 (2014, стр. 97: «расстояние» прыжка, берём длину) — прибавка с разбега,
// Вор 3 (2024) — Ловкость вместо Силы, Атлетичный — разбег 5 фт.
function rulesJump(char) {
  var is24 = char.edition === "2024", str = rulesStat(char, "str"), dex = rulesStat(char, "dex"), bonus = 0;
  if (charClassSubclass(char, "Плут") === "Вор" && charClassLevel(char, "Плут") >= 3) {
    if (is24) str = Math.max(str, dex); else bonus += getMod(dex);
  }
  if (!is24 && charClassSubclass(char, "Воин") === "Чемпион" && charClassLevel(char, "Воин") >= 7) bonus += getMod(str);
  var high = Math.max(0, 3 + getMod(str));
  return { longRun: Math.max(0, str + bonus), longStand: Math.floor(str / 2), highRun: high, highStand: Math.floor(high / 2),
    runUp: rulesHasFeat(char, is24 ? "f24-athlete" : "athlete") ? 5 : 10 };
}

// ХБП-12а: травмы персонажа (char.injuries) — { id, name, desc, effects, daily?, days? }.
// Эффекты: checkDis/checkAdv { skill | stat } — помеха/преимущество на проверку навыка или характеристики;
// attackDis { range: all|melee|ranged }; speed { value } — футы к скорости; speedHalf; hpMax { value } — к максимуму хитов.
// daily — максимум хитов −1 за сутки (days).
var INJURY_EFFECT_KINDS = ["checkDis", "checkAdv", "attackDis", "speed", "speedHalf", "hpMax"];
function _injuryEffectClean(e) {
  if (!e || INJURY_EFFECT_KINDS.indexOf(e.kind) === -1) return null;
  var r = { kind: e.kind };
  if (e.kind === "checkDis" || e.kind === "checkAdv") {
    if (typeof e.skill === "string" && e.skill.trim()) r.skill = e.skill.trim().slice(0, 40);
    else if (ITEM_EFFECT_STATS.indexOf(e.stat) !== -1) r.stat = e.stat;
    else return null;
  } else if (e.kind === "attackDis") r.range = (e.range === "melee" || e.range === "ranged") ? e.range : "all";
  else if (e.kind === "speed" || e.kind === "hpMax") {
    var v = Math.round(Number(e.value)) || 0;
    if (!v) return null;
    r.value = e.kind === "speed" ? Math.max(-60, Math.min(60, v)) : Math.max(-100, Math.min(100, v));
  }
  return r;
}
function injuriesClean(list) {
  if (!Array.isArray(list)) return [];
  var out = [], ids = {};
  list.forEach(function(i) {
    if (!i || typeof i !== "object" || typeof i.name !== "string" || !i.name.trim() || out.length >= 30) return;
    var id = String(i.id || "").slice(0, 40) || ("inj" + out.length);
    while (ids[id]) id += "_";
    ids[id] = true;
    var r = { id: id, name: i.name.trim().slice(0, 60), desc: typeof i.desc === "string" ? i.desc.slice(0, 1000) : "",
      effects: (Array.isArray(i.effects) ? i.effects : []).map(_injuryEffectClean).filter(Boolean).slice(0, 8) };
    if (i.daily) { r.daily = true; r.days = Math.max(0, Math.min(999, parseInt(i.days, 10) || 0)); }
    if (typeof i.pack === "string" && i.pack) r.pack = i.pack.slice(0, 60);  // ХБП-12б: травма из таблицы пакета
    out.push(r);
  });
  return out;
}
function rulesInjuries(char) { return (char && Array.isArray(char.injuries)) ? char.injuries : []; }
// Сумма эффектов травм: speed — футы, speedHalf/speedFrom — id травм-причин, hpMax — к максимуму хитов.
function rulesInjuryEffects(char) {
  var out = { speed: 0, speedHalf: false, speedFrom: [], hpMax: 0 };
  rulesInjuries(char).forEach(function(i) {
    (i.effects || []).forEach(function(e) {
      if (e.kind === "speed" && e.value) { out.speed += e.value; out.speedFrom.push("injury:" + i.id); }
      else if (e.kind === "speedHalf") { out.speedHalf = true; out.speedFrom.push("injury:" + i.id); }
      else if (e.kind === "hpMax") out.hpMax += e.value || 0;
    });
    if (i.daily && i.days) out.hpMax -= i.days;
  });
  return out;
}
function _rulesItemAcInto(char, add) {
  rulesItemEffects(char).acParts.forEach(function(p) { add(p.value, p.name); });
}

// Режимы: "preset" — доспех из ARMOR_PRESETS, "manual" — КД введён вручную,
// "unarmored" — без доспехов (варвар/монах/доспех мага/база 10+ЛОВ).
function rulesAC(char) {
  var dexMod = rulesStatMod(char, "dex");
  var conMod = rulesStatMod(char, "con");
  var wisMod = rulesStatMod(char, "wis");
  var armorId = char.combat && char.combat.armorId;
  var hasShieldSelected = char.combat && char.combat.hasShield;
  var shieldItem = hasShieldSelected ? rulesArmorItem(char, char.combat.shieldItem, "shield") : null;
  var shieldAc = 2 + (shieldItem ? rulesItemArmor(shieldItem).bonus : 0);
  var shieldName = shieldItem ? shieldItem.name : "Щит";

  if (armorId && armorId !== "none" && armorId !== "custom" && typeof ARMOR_PRESETS !== "undefined") {
    var preset = ARMOR_PRESETS.find(function(a) { return a.id === armorId; });
    if (preset) {
      var armItem = rulesArmorItem(char, char.combat.armorItem, armorId);
      var armBonus = armItem ? rulesItemArmor(armItem).bonus : 0;
      // AUD-8 (R1): тяжёлый доспех не учитывает ЛОВ совсем — ни плюс, ни минус (PHB стр.145)
      var dexBonus = preset.type === "heavy" ? 0 : (preset.dexCap >= 99 ? dexMod : Math.min(dexMod, preset.dexCap));
      var pAc = preset.baseAC + dexBonus + armBonus;
      var pFormula = [(armItem ? armItem.name : preset.name) + " (" + preset.baseAC + ")"];
      if (dexBonus !== 0) pFormula.push((dexBonus > 0 ? "+" : "") + dexBonus + " (ЛОВ)");
      var pMods = [];
      // на листе один доспех, а в сумке только другие — предупредить
      var bag = ((char.inventory && char.inventory.armor) || []).filter(function(it) { var b = it && rulesItemArmor(it).base; return b && b !== "shield"; });
      var missing = bag.length && !bag.some(function(it) { return rulesItemArmor(it).base === armorId; })
        ? { name: "На листе «" + preset.name + "», а в сумке его нет: " + bag.map(function(it) { return it.name; }).join(", ") + ".", value: 0, type: "note" } : null;
      if (missing) pMods.push(missing);
      if (armBonus) { pFormula.push((armBonus > 0 ? "+" : "") + armBonus + " (магия)"); pMods.push({name:armItem.name,value:armBonus,type:armBonus > 0 ? "active" : "negative"}); }
      // DOP-5: людоящер берёт природный доспех, если надетый даёт меньше (VGtM стр.113)
      if (char.race === "Людоящер" && char.edition !== "2024" && 13 + dexMod > pAc) {
        pAc = 13 + dexMod; pFormula = ["13 (природный доспех)", (dexMod >= 0 ? "+" : "") + dexMod + " (ЛОВ)"]; pMods = [{name:"Природный доспех",value:pAc - 10,type:"active"}];
      }
      // DOP-9: локсодон — природный доспех 12 + ТЕЛ, если надетый даёт меньше (GGR)
      var loxCon = rulesStatMod(char, "con");
      if (char.race === "Локсодон" && char.edition !== "2024" && 12 + loxCon > pAc) {
        pAc = 12 + loxCon; pFormula = ["12 (природный доспех)", (loxCon >= 0 ? "+" : "") + loxCon + " (ТЕЛ)"]; pMods = [{name:"Природный доспех",value:pAc - 10,type:"active"}];
      }
      // DOP-10: локатах — природный доспех 12 + ЛОВ, если надетый даёт меньше (LR)
      if (char.race === "Локатах" && char.edition !== "2024" && 12 + dexMod > pAc) {
        pAc = 12 + dexMod; pFormula = ["12 (природный доспех)", (dexMod >= 0 ? "+" : "") + dexMod + " (ЛОВ)"]; pMods = [{name:"Природный доспех",value:pAc - 10,type:"active"}];
      }
      // DOP-10: тортл — доспех не даёт преимуществ, всегда КД 17 (TTP)
      if (char.race === "Тортл" && char.edition !== "2024") {
        pAc = 17; pFormula = ["17 (природный доспех)"]; pMods = [{name:"Природный доспех",value:7,type:"active"}];
      }
      if (hasShieldSelected) { pAc += shieldAc; pFormula.push("+" + shieldAc + " (щит)"); pMods.push({name:shieldName,value:shieldAc,type:"active"}); }
      // DOP-8: «Встроенная защита» кованого — +1 КД (ERLW)
      if (char.race === "Кованый" && char.edition !== "2024") { pAc += 1; pFormula.push("+1 (Встроенная защита)"); pMods.push({name:"Встроенная защита",value:1,type:"active"}); }
      // AUD-8 (R9): боевой стиль «Оборона» — +1 КД в доспехе (PHB стр.72)
      if (rulesHasFightingStyle(char, "defense")) { pAc += 1; pFormula.push("+1 (Оборона)"); pMods.push({name:"Оборона",value:1,type:"active"}); }
      // Apply magic effects on top
      if (char.effects) {
        char.effects.forEach(function(effectId) {
          var effect = EFFECTS_DATA.find(function(e) { return e.id === effectId; });
          if (effect && effect.acBonus && !["mage_armor","monk_unarmored","barbarian_unarmored"].includes(effectId)) {
            pAc += effect.acBonus;
            pFormula.push((effect.acBonus > 0 ? "+" : "") + effect.acBonus + " (" + effect.name + ")");
            pMods.push({name: effect.name, value: effect.acBonus, type: effect.acBonus > 0 ? "active" : "negative"});
          }
        });
      }
      _rulesItemAcInto(char, function(v, n) { pAc += v; pFormula.push((v > 0 ? "+" : "") + v + " (" + n + ")"); pMods.push({name: n, value: v, type: v > 0 ? "active" : "negative"}); });
      // FIN-3: бейджи помех брони (Скрытность / скорость по СИЛ) — не влияют на КД,
      // информируют игрока. Тип "note" рендерится с иконкой ⚠️ без числа.
      var pen = armorPenalties(char, preset);
      if (pen.stealthDisadv) pMods.push({name:"Помеха на Скрытность", type:"note"});
      if (pen.slowed) pMods.push({name:"СИЛ < " + preset.strReq + ": скорость −10 фт", type:"note"});
      return { mode: "preset", ac: pAc, formula: pFormula, modifiers: pMods };
    }
  }

  // ── Режим "вручную" — пользователь ввёл КД сам, не пересчитываем ──────────
  if (armorId === "custom") {
    var manualAc = (char.combat && typeof char.combat.ac === "number") ? char.combat.ac : 10;
    return { mode: "manual", ac: manualAc, formula: ["Вручную: " + manualAc], modifiers: [] };
  }

  // ── Без брони (armorId === "none"): КД 10+ЛОВ, плюс «без доспехов» спец-фичи
  var ac = 10;
  var formulaParts = ["10 (база)"];
  var modifiers = [];
  var hasMageArmor = char.effects && char.effects.includes('mage_armor');
  var hasMonkUnarmored = char.effects && char.effects.includes('monk_unarmored');
  var hasBarbarianUnarmored = char.effects && char.effects.includes('barbarian_unarmored');
  // PHB 2014 стр. 164: «Защиту без доспехов» нельзя получить второй раз от другого
  // класса — работает версия того класса, который дал её ПЕРВЫМ (порядок в classes[]).
  // PHB 2024 стр. 42: ограничения нет — из нескольких способов расчёта КД выбирается один (лучший, ниже).
  var udKinds = {};
  if (char.classes && char.classes.length) {
    for (var udI = 0; udI < char.classes.length; udI++) {
      var udKind = char.classes[udI] ? rulesClassUnarmored(char, char.classes[udI].class) : "";
      if (!udKind) continue;
      udKinds[udKind] = true;
      if (char.edition !== "2024") break;
    }
  } else if (char.class) {
    var udKind1 = rulesClassUnarmored(char, char.class);
    if (udKind1) udKinds[udKind1] = true;
  }
  var isBarbarian = !!udKinds.barbarian;
  // Варвар щит разрешает явно (стр. 48), монаху щит отключает умение целиком (стр. 77).
  var isMonk = !!udKinds.monk && !hasShieldSelected;
  if (hasMonkUnarmored && hasShieldSelected) hasMonkUnarmored = false;
  // AUD-8 (R10, R16): способы расчёта КД не складываются — берём лучший из доступных
  // (PHB стр.14). «Драконья устойчивость» чародея: 13 + ЛОВ (стр.102).
  var sgn = function(v) { return (v >= 0 ? "+" : "") + v; };
  var ways = [{ ac: 10 + dexMod, formula: ["Без брони — КД 10", sgn(dexMod) + " (ЛОВ)"], mod: null }];
  if (hasBarbarianUnarmored || isBarbarian) {
    ways.push({ ac: 10 + dexMod + conMod, formula: ["10 (база)", sgn(dexMod) + " (ЛОВ)", sgn(conMod) + " (ТЕЛ)"], mod: "Без доспехов варвара" });
  }
  if (hasMonkUnarmored || isMonk) {
    ways.push({ ac: 10 + dexMod + wisMod, formula: ["10 (база)", sgn(dexMod) + " (ЛОВ)", sgn(wisMod) + " (МУД)"], mod: "Без доспехов монаха" });
  }
  if (rulesHasDraconicResilience(char)) {
    if (char.edition === "2024") {
      var chaMod = rulesStatMod(char, "cha");
      ways.push({ ac: 10 + dexMod + chaMod, formula: ["10 (база)", sgn(dexMod) + " (ЛОВ)", sgn(chaMod) + " (ХАР)"], mod: "Драконья устойчивость" });
    } else {
      ways.push({ ac: 13 + dexMod, formula: ["13 (драконья чешуя)", sgn(dexMod) + " (ЛОВ)"], mod: "Драконья устойчивость" });
    }
  }
  // DOP-5: «Природный доспех» людоящера — 13 + ЛОВ, щит работает (VGtM стр.113)
  if (char.race === "Людоящер" && char.edition !== "2024") {
    ways.push({ ac: 13 + dexMod, formula: ["13 (природный доспех)", sgn(dexMod) + " (ЛОВ)"], mod: "Природный доспех" });
  }
  // DOP-9: «Природный доспех» локсодона — 12 + ТЕЛ, щит работает (GGR)
  if (char.race === "Локсодон" && char.edition !== "2024") {
    var loxConMod = rulesStatMod(char, "con");
    ways.push({ ac: 12 + loxConMod, formula: ["12 (природный доспех)", sgn(loxConMod) + " (ТЕЛ)"], mod: "Природный доспех" });
  }
  // DOP-10: природный доспех локатаха 12 + ЛОВ (LR), тортла — 17 без ЛОВ (TTP); щит работает
  if (char.race === "Локатах" && char.edition !== "2024") {
    ways.push({ ac: 12 + dexMod, formula: ["12 (природный доспех)", sgn(dexMod) + " (ЛОВ)"], mod: "Природный доспех" });
  }
  if (char.race === "Тортл" && char.edition !== "2024") {
    ways.push({ ac: 17, formula: ["17 (природный доспех)"], mod: "Природный доспех" });
  }
  // DOP-10: без доспеха 13 + ЛОВ — бронированный корпус автогнома, хамелеонов панцирь три-крина (AAG)
  if ((char.race === "Автогном" || char.race === "Три-крин") && char.edition !== "2024") {
    ways.push({ ac: 13 + dexMod, formula: ["13 (панцирь)", sgn(dexMod) + " (ЛОВ)"], mod: char.race === "Автогном" ? "Бронированный корпус" : "Хамелеонов панцирь" });
  }
  if (rulesHasDazzlingFootwork(char) && !hasShieldSelected) {
    var chaModDance = rulesStatMod(char, "cha");
    ways.push({ ac: 10 + dexMod + chaModDance, formula: ["10 (база)", sgn(dexMod) + " (ЛОВ)", sgn(chaModDance) + " (ХАР)"], mod: "Блистательная подтанцовка" });
  }
  if (hasMageArmor) {
    ways.push({ ac: 13 + dexMod, formula: ["13 (магия)", sgn(dexMod) + " (ЛОВ)"], mod: "Доспех мага" });
  }
  var best = ways[0];
  ways.forEach(function(w) { if (w.ac > best.ac) best = w; });
  ac = best.ac;
  formulaParts = best.formula;
  if (best.mod) modifiers.push({name: best.mod, value: ac - 10, type: "active"});
  if (char.race === "Кованый" && char.edition !== "2024") {
    ac += 1;
    formulaParts.push("+1 (Встроенная защита)");
    modifiers.push({name: "Встроенная защита", value: 1, type: "active"});
  }
  if (hasShieldSelected) {
    ac += shieldAc;
    formulaParts.push("+" + shieldAc + " (щит)");
    modifiers.push({name: shieldName, value: shieldAc, type: "active"});
  }
  if (char.effects) {
    char.effects.forEach(function(effectId) {
      var effect = EFFECTS_DATA.find(function(e) { return e.id === effectId; });
      // CAST-1: базово-формульные эффекты (13+ЛОВ и т.п.) уже учтены веткой выше —
      // без исключения mage_armor давал 13+ЛОВ+3 (двойной учёт, как в бронной ветке)
      if (effect && effect.acBonus && !["mage_armor","monk_unarmored","barbarian_unarmored"].includes(effectId)) {
        ac += effect.acBonus;
        if (effect.acBonus > 0) {
          formulaParts.push("+" + effect.acBonus + " (" + effect.name + ")");
          modifiers.push({name: effect.name, value: effect.acBonus, type: "active"});
        } else {
          formulaParts.push(effect.acBonus + " (" + effect.name + ")");
          modifiers.push({name: effect.name, value: effect.acBonus, type: "negative"});
        }
      }
    });
  }
  _rulesItemAcInto(char, function(v, n) { ac += v; formulaParts.push((v > 0 ? "+" : "") + v + " (" + n + ")"); modifiers.push({name: n, value: v, type: v > 0 ? "active" : "negative"}); });
  return { mode: "unarmored", ac: ac, formula: formulaParts, modifiers: modifiers };
}

/** Слагаемые КД строками {name, value} — разбор формулы rulesAC: сумма всегда равна её ac.
 *  В ручном режиме слагаемых нет. */
function rulesACParts(char, res) {
  res = res || rulesAC(char);
  if (res.mode === "manual") return [];
  var names = { "ЛОВ": "Ловкость", "ТЕЛ": "Телосложение", "МУД": "Мудрость", "ХАР": "Харизма", "магия": "Магия доспеха" };
  var way = res.modifiers[0] ? res.modifiers[0].name : "";
  return res.formula.map(function(f, i) {
    var m = i === 0 ? /^(.*) (?:— КД |\()(\d+)\)?$/.exec(f) : null;
    if (m) return { name: m[1] === "Без брони" ? "Без доспехов" : m[1], value: parseInt(m[2], 10) };
    m = /^([+-]?\d+) \((.*)\)$/.exec(f);
    if (!m) return { name: f, value: 0 };
    var n = m[2];
    if (i === 0 && (n === "база" || n === "магия")) n = way;
    else if (n === "щит") {
      var sh = rulesArmorItem(char, char.combat.shieldItem, "shield");
      n = sh ? sh.name : "Щит";
    } else n = names[n] || n.charAt(0).toUpperCase() + n.slice(1);
    return { name: n, value: parseInt(m[1], 10) };
  });
}

// ── Ячейки заклинаний ───────────────────────────────────────
/** Уровень заклинателя (PHB стр. 164): полные классы входят целиком, паладин и
 *  следопыт — половиной, мистический рыцарь и ловкач — третью. Пакт-магия
 *  Колдуна в общий пул не входит и возвращается отдельным полем.
 *  ВАЖНО: `level` осмыслен, только когда «Использование заклинаний» есть у ДВУХ
 *  и более классов — у одноклассового паладина 5 ур. он даёт 2, а по книге такой
 *  персонаж считается по таблице своего класса. Кому нужен признак «считать по
 *  общему пулу» — смотреть casters без типа "pact", а не level.
 *  LVL-2: расчёт вынут из getMulticlassSpellSlots — его же читает строка
 *  «Ячейки заклинаний» на экране «Развитие». */
function charCasterLevel(char) {
  var out = { level: 0, casters: [], pact: null };
  if (!char) return out;
  var list = (char.classes && char.classes.length)
    ? char.classes
    : (char.class ? [{ class: char.class, level: char.level || 0, subclass: char.subclass || "" }] : []);
  list.forEach(function(entry) {
    if (!entry || !entry.class) return;
    var ct = edData(char).CASTER_TYPE[entry.class] || "none";
    var lv = entry.level || 0;
    if (ct === "third") {
      // Воин и Плут — заклинатели только с подклассом мистика.
      if (typeof THIRD_CASTER_SUBCLASSES === "undefined" ||
          THIRD_CASTER_SUBCLASSES.indexOf(entry.subclass) === -1) return;
      out.level += Math.floor(lv / 3);
    } else if (ct === "full") {
      out.level += lv;
    } else if (ct === "half") {
      // AUD-5: 2014 — «Использование заклинаний» у паладина/следопыта со 2 уровня,
      // половина вниз (PHB стр. 164); 2024 — с 1 уровня, половина вверх (PH24 стр. 43).
      if (char.edition === "2024") {
        out.level += Math.ceil(lv / 2);
      } else {
        if (lv < 2) return;
        out.level += Math.floor(lv / 2);
      }
    } else if (ct === "half-up") {
      // Изобретатель (TCoE стр. 10): заклинания с 1 уровня, половина вверх.
      out.level += Math.ceil(lv / 2);
    } else if (ct === "pact") {
      out.pact = { cls: entry.class, level: lv };
      out.casters.push({ cls: entry.class, level: lv, sub: entry.subclass || "", type: ct });
      return;
    } else {
      return;
    }
    out.casters.push({ cls: entry.class, level: lv, sub: entry.subclass || "", type: ct });
  });
  return out;
}

/** Ячейки ОДНОГО класса по его уровню: обычная таблица класса, а у мистического
 *  рыцаря и мистического ловкача — своя (PHB стр. 75 и 98), её в
 *  SPELL_SLOTS_BY_LEVEL нет. Возвращает копию строки или null. */
function classSpellSlotRow(cls, sub, level, char) {
  if (!cls || !level) return null;
  if (edData(char).SPELL_SLOTS_BY_LEVEL[cls] && edData(char).SPELL_SLOTS_BY_LEVEL[cls][level]) {
    return edData(char).SPELL_SLOTS_BY_LEVEL[cls][level].slice();
  }
  if (typeof THIRD_CASTER_SUBCLASSES !== "undefined" && typeof THIRD_CASTER_SLOTS !== "undefined" &&
      THIRD_CASTER_SUBCLASSES.indexOf(sub) !== -1 && THIRD_CASTER_SLOTS[level]) {
    return THIRD_CASTER_SLOTS[level].slice();
  }
  return null;
}

/** Рассчитать ячейки заклинаний для мультикласса (PHB p.164-165) */
function getMulticlassSpellSlots(char) {
  if (!char.classes || char.classes.length <= 1) {
    // Одноклассовый — своя таблица класса (у мистиков — таблица подкласса)
    var only = (char.classes && char.classes[0]) ? char.classes[0] : { class: char.class, level: char.level, subclass: char.subclass };
    var row = classSpellSlotRow(only.class, only.subclass || "", only.level || char.level, char);
    return row || [0,0,0,0,0,0,0,0,0,0];
  }
  var cl = charCasterLevel(char);
  // PHB стр. 164: общий пул считается, только если «Использование заклинаний»
  // есть у ДВУХ и более классов. Если класс-заклинатель один — работает его
  // собственная таблица: у Паладина 5 / Воина 3 это 4 ячейки 1 круга и 2 второго,
  // а не 3 ячейки заклинателя 2 уровня, как считалось раньше (вердикт dnd-rules).
  var casting = cl.casters.filter(function(c) { return c.type !== "pact"; });
  if (casting.length === 1) {
    var one = casting[0];
    var row = classSpellSlotRow(one.cls, one.sub || "", one.level, char);
    if (row) return row;
  }
  // Мультикласс — caster level считает charCasterLevel (там же правило третей)
  var casterLevel = cl.level;
  // Ячейки из таблицы мультикласса
  var slots = [0,0,0,0,0,0,0,0,0,0];
  if (casterLevel > 0 && typeof MULTICLASS_SPELL_SLOTS !== "undefined" && MULTICLASS_SPELL_SLOTS[casterLevel]) {
    slots = MULTICLASS_SPELL_SLOTS[casterLevel].slice();
  }
  // Ячейки пакта (Колдун) добавляются отдельно — они не объединяются
  // Их обрабатывает существующая система
  return slots;
}

/** AUD-5 (L4, L18): максимум ячеек и пакт-ячеек по классам персонажа. Потраченные
 *  не обнуляются — только обрезаются до нового максимума. Колдун — всегда в пакт. */
// AUD-14 (L7): откат повышения — из снимка берутся только поля, которые меняет
// повышение уровня; игровое состояние (ХП, инвентарь, заметки…) остаётся текущим.
var RULES_LEVEL_FIELDS = ["level", "class", "subclass", "classes", "stats", "saves", "skills",
  "feats", "raceFeats", "asiUsed", "classChoices", "bonuses", "proficiencies", "featureStats"];

// PLAY5-2б (PT-613, 729): прибавки характеристик от умений класса — поле stats у умения
// уровня classLevel, потолок statMax. «Дикий чемпион» 2014 (PHB с.49, макс. 24),
// «Первобытный чемпион» и «Тело и разум» 2024 (PHB24 с.61, 123, макс. 25).
// Учёт фактического прироста — char.featureStats (для разбивки характеристики).
function rulesApplyFeatureStats(char, className, classLevel) {
  var out = [];
  var cf = edData(char).CLASS_FEATURES[className];
  var feats = (cf && cf[classLevel]) || [];
  feats.forEach(function(f) {
    if (!f.stats) return;
    Object.keys(f.stats).forEach(function(k) {
      var before = char.stats[k] || 10;
      var after = Math.max(before, Math.min(f.statMax || 20, before + f.stats[k]));
      char.stats[k] = after;
      if (!char.featureStats) char.featureStats = {};
      char.featureStats[k] = (char.featureStats[k] || 0) + after - before;
      out.push({ feature: f.name, key: k, before: before, after: after });
    });
  });
  return out;
}
function rulesRestoreLevelFields(char, snap) {
  if (!char || !snap) return char;
  var copy = JSON.parse(JSON.stringify(snap));
  RULES_LEVEL_FIELDS.forEach(function(k) {
    if (copy.hasOwnProperty(k)) char[k] = copy[k]; else delete char[k];
  });
  if (!char.spells) char.spells = {};
  if (copy.spells && Array.isArray(copy.spells.mySpells)) char.spells.mySpells = copy.spells.mySpells;
  var sc = copy.combat || {};
  char.combat.hpMax = sc.hpMax;
  if (sc.hasOwnProperty("hpMaxManual")) char.combat.hpMaxManual = sc.hpMaxManual; else delete char.combat.hpMaxManual;
  char.combat.hpCurrent = Math.min(parseInt(char.combat.hpCurrent, 10) || 0, parseInt(sc.hpMax, 10) || 0);
  char.combat.hpDice = rulesHitDiceLabel(char);
  rulesHitDiceSpentBy(char);
  rulesApplySpellSlots(char);
  delete char._prevLevelSnapshot;
  return char;
}

function rulesApplySpellSlots(char) {
  if (!char) return;
  if (!char.spells) char.spells = {};
  var sp = char.spells;
  if (!sp.slots) sp.slots = {};
  if (!sp.slotsUsed) sp.slotsUsed = {};
  var cl = charCasterLevel(char);
  var hasCasting = cl.casters.some(function(c) { return c.type !== "pact"; });
  var row = hasCasting ? getMulticlassSpellSlots(char) : [];
  for (var i = 1; i <= 9; i++) {
    sp.slots[i] = (row[i] || 0) + ((sp.slotsExtra && sp.slotsExtra[i]) || 0);
    sp.slotsUsed[i] = Math.min(sp.slotsUsed[i] || 0, sp.slots[i]);
  }
  var pact = { cnt: 0, lvl: 0 };
  var _sbl = edData(char).SPELL_SLOTS_BY_LEVEL;  // ХБП-10б: своя таблица у pact-класса пакета
  var table = (cl.pact && _sbl[cl.pact.cls]) || _sbl["Колдун"];
  if (cl.pact && table && table[cl.pact.level]) pact = resolvePactSlots(table[cl.pact.level]);
  sp.pactSlots = pact.cnt;
  sp.pactLevel = pact.lvl;
  sp.pactUsed = Math.min(sp.pactUsed || 0, pact.cnt);
}

// BUGFIX-1: пакт-ячейки Колдуна — последняя непустая колонка строки таблицы
// SPELL_SLOTS_BY_LEVEL["Колдун"] → {cnt, lvl}
function resolvePactSlots(row) {
  var cnt = 0, lvl = 0;
  if (row) for (var k = 1; k < row.length; k++) if (row[k] > 0) { cnt = row[k]; lvl = k; }
  return { cnt: cnt, lvl: lvl };
}

// ── Отдых ───────────────────────────────────────────────────
// FIN-8: заряды предметов на длинном отдыхе — полное восстановление (упрощение
// против «1к6+N» книги). Восстанавливает предметы всех категорий инвентаря с
// maxCharges>0 и recharge!=="none", если заряды не полны. Возвращает число предметов.
function restoreItemCharges(char) {
  if (!char || !char.inventory) return 0;
  var restored = 0;
  Object.keys(char.inventory).forEach(function(cat) {
    if (!Array.isArray(char.inventory[cat])) return;
    char.inventory[cat].forEach(function(it) {
      if (!it) return;
      var max = parseInt(it.maxCharges, 10) || 0;
      if (max <= 0 || it.recharge === "none") return;
      var cur = parseInt(it.charges, 10) || 0;
      if (cur < max) { it.charges = max; restored++; }
    });
  });
  return restored;
}

// Грань кости хитов из char.combat.hpDice ("1к8" → 8, "мульти" → 8)
function rulesHitDieSides(char) {
  return parseInt(char.combat.hpDice.match(/(\d+)[кK](\d+)/)?.[2] || 8, 10);
}

// Короткий отдых: броски приходят готовыми (opts.rolls), Math.random здесь нет.
// Мутирует char (ХП, потраченные кости, ячейки Колдуна), возвращает сводку для рендера.
function rulesShortRest(char, opts) {
  opts = opts || {};
  var rolls = opts.rolls || [];
  var spent = (opts.hitDiceSpent != null) ? opts.hitDiceSpent : rolls.length;
  // PHB стр.186: запас костей хитов равен уровню, потраченные возвращает только
  // продолжительный отдых — потратить больше, чем осталось, нельзя. В UI предел держит
  // adjustHitDice, здесь тот же предел на уровне правил: лишние броски не считаются.
  var dice = Array.isArray(opts.dice) ? rulesClampHitDice(char, opts.dice) : rulesPickHitDice(char, Math.max(0, spent));
  spent = dice.length;
  if (rolls.length > spent) rolls = rolls.slice(0, spent);
  var _sp = rulesSpendHitDice(char, dice, rolls);
  var conMod = _sp.conMod, hpBefore = _sp.hpBefore, hpHealed = _sp.hpHealed, rollLog = _sp.rollLog;
  // FIX: Warlock recovers spell slots on short rest
  var isWarlock = rulesHasPactCaster(char);
  var isMulticlassChar = !!(char.classes && char.classes.length > 1);
  if (isWarlock && char.spells) {
    // У мультикласса slots — ячейки полного заклинателя, короткий отдых их не трогает (PHB стр.164)
    if (char.spells.slots && !isMulticlassChar) {
      for (var _si = 1; _si <= 9; _si++) {
        if (char.spells.slots[_si]) char.spells.slotsUsed[_si] = 0;
      }
    }
    // BUGFIX-1: пакт-ячейки восстанавливаются на коротком отдыхе
    if (char.spells.pactSlots) char.spells.pactUsed = 0;
  }
  return {
    hpBefore: hpBefore, hpAfter: char.combat.hpCurrent, hpHealed: hpHealed,
    rollLog: rollLog, conMod: conMod, hitDiceSpent: spent, isWarlock: !!isWarlock
  };
}

// PHB стр.186: «у персонажа должен быть хотя бы 1 хит в начале отдыха, чтобы получить
// от него преимущества». Оговорка стоит в разделе «Продолжительный отдых» — короткого
// она не касается (там требований к стартовым ХП нет), поэтому гейт только здесь.
// Возвращает причину отказа строкой либо null, если отдых допустим.
function rulesLongRestBlockReason(char) {
  var hp = parseInt(char && char.combat ? char.combat.hpCurrent : 0, 10) || 0;
  if (hp < 1) return "На 0 хитов продолжительный отдых не даёт преимуществ: нужен хотя бы 1 хит в начале отдыха (PHB стр. 186)";
  return null;
}

// Длинный отдых: ХП до максимума, временные ХП гаснут (PHB стр.198), ячейки и половина
// костей хитов, истощение −1, ручные карточки эффектов и спасброски от смерти, заряды предметов.
// Эффекты кастов снимает вызывающий (clearAllCastEffects) — СТРОГО до этой функции,
// иначе реверт hpMax «Подмоги» пройдёт после hpCurrent = maxHp.
// На 0 хитов отдых не проходит: возвращается {blocked:true}, персонаж не мутируется.
// opts.foodAndDrink === false — персонаж не ел и не пил: всё остальное отдых даёт,
// но истощение не снижается (PHB стр.291). По умолчанию считаем, что ел и пил.
function rulesLongRest(char, opts) {
  opts = opts || {};
  // AUD-13 (E5): в 2024 истощение снимается без условия «ел и пил» (PHB24 стр.352, 359)
  var foodAndDrink = (opts.foodAndDrink !== false) || char.edition === "2024";
  var blockReason = rulesLongRestBlockReason(char);
  if (blockReason) {
    var hpNow = parseInt(char.combat.hpCurrent, 10) || 0;
    return {
      blocked: true, reason: blockReason,
      hpBefore: hpNow, hpAfter: hpNow, hitDiceRestored: 0,
      exhaustionReduced: false, exhaustionHeld: false, chargesRestored: 0
    };
  }
  var hpBefore = parseInt(char.combat.hpCurrent, 10);
  var maxHp = parseInt(char.combat.hpMax, 10) || 0;
  char.combat.hpCurrent = maxHp;
  char.combat.hpTemp = 0;
  // PLAY5-3: ячейки Гибкого колдовства исчезают на продолжительном отдыхе
  var extra = char.spells.slotsExtra;
  if (extra) {
    Object.keys(extra).forEach(function(l) { char.spells.slots[l] = Math.max(0, (char.spells.slots[l] || 0) - extra[l]); char.spells.slotsUsed[l] = 0; });
    delete char.spells.slotsExtra;
  }
  for (var i = 1; i <= 9; i++) { if (char.spells.slots[i]) char.spells.slotsUsed[i] = 0; }
  if (char.spells.pactSlots) char.spells.pactUsed = 0;
  // PHB стр.186: восстанавливается половина костей, но не меньше одной и не больше потраченных
  var _by = rulesHitDiceSpentBy(char);
  var hitDiceSpentBefore = char.combat.hpDiceSpent || 0;
  // AUD-13 (E1): в 2024 возвращаются все потраченные кости (PHB24 стр.359)
  var hitDiceRestored = char.edition === "2024" ? hitDiceSpentBefore
    : Math.min(hitDiceSpentBefore, Math.max(1, Math.floor((char.level || 1) / 2)));
  // AUD-4: у мультикласса возвращаются сначала крупные кости
  var _left = hitDiceRestored;
  _hdSizesDesc(_by).forEach(function(d) { var n = Math.min(_by[d], _left); _by[d] -= n; _left -= n; if (!_by[d]) delete _by[d]; });
  char.combat.hpDiceSpentBy = _by;
  char.combat.hpDiceSpent = Math.max(0, hitDiceSpentBefore - hitDiceRestored);
  // PHB стр.291: продолжительный отдых снижает степень истощения на 1 — но только если
  // существо «что-нибудь съест и выпьет». Остальные состояния не снимаются автоматически.
  var exhaustionReduced = false;
  var exhaustionHeld = false;
  if (char.conditions && char.conditions.length > 0) {
    var exhLevels = ["exhaustion_6","exhaustion_5","exhaustion_4","exhaustion_3","exhaustion_2","exhaustion_1"];
    for (var ei = 0; ei < exhLevels.length; ei++) {
      var exhIdx = char.conditions.indexOf(exhLevels[ei]);
      if (exhIdx !== -1) {
        if (!foodAndDrink) { exhaustionHeld = true; break; }
        char.conditions.splice(exhIdx, 1);
        // Понижаем на 1 уровень (если было 3, ставим 2)
        var exhNum = parseInt(exhLevels[ei].split("_")[1], 10);
        if (exhNum > 1) {
          char.conditions.push("exhaustion_" + (exhNum - 1));
        }
        exhaustionReduced = true;
        break;
      }
    }
  }
  char.effects = [];
  char.deathSaves = { successes: [false, false, false], failures: [false, false, false] };
  // AUD-6: истощение 4+ (2014) держит максимум ХП вдвое ниже
  char.combat.hpCurrent = Math.min(char.combat.hpCurrent, rulesEffectiveHpMax(char));
  // FIN-8: восстановить заряды предметов (палочки/посохи/жезлы)
  var chargesRestored = restoreItemCharges(char);
  return {
    blocked: false, reason: null,
    hpBefore: hpBefore, hpAfter: char.combat.hpCurrent, hitDiceRestored: hitDiceRestored,
    exhaustionReduced: exhaustionReduced, exhaustionHeld: exhaustionHeld,
    chargesRestored: chargesRestored
  };
}

// ── 0 ХП, спасброски от смерти, состояния (AUD-6, PHB стр.197, 290–292) ──
function rulesExhaustionLevel(char) {
  var c = (char && char.conditions) || [];
  for (var i = 6; i >= 1; i--) { if (c.indexOf("exhaustion_" + i) !== -1) return i; }
  return 0;
}
// Максимум ХП с учётом истощения 4+ (2014: вдвое; в 2024 истощение максимум не трогает)
function rulesEffectiveHpMax(char) {
  var max = parseInt(char && char.combat ? char.combat.hpMax : 0, 10) || 10;
  var inj = rulesInjuryEffects(char).hpMax;  // ХБП-12а: травмы (гноящаяся рана) — до деления истощением
  if (inj) max = Math.max(1, max + inj);
  if (char && char.edition !== "2024" && rulesExhaustionLevel(char) >= 4) return Math.max(1, Math.floor(max / 2));
  return max;
}
function _dsReset(char) { char.deathSaves = { successes: [false, false, false], failures: [false, false, false] }; }
function _dsCount(arr) { return (arr || []).filter(Boolean).length; }
function _dsFill(arr, n) { for (var i = 0; i < 3 && n > 0; i++) { if (!arr[i]) { arr[i] = true; n--; } } }
function _condAdd(char, id) { if (!char.conditions) char.conditions = []; if (char.conditions.indexOf(id) === -1) char.conditions.push(id); }
function _condRemove(char, id) { var i = char.conditions ? char.conditions.indexOf(id) : -1; if (i !== -1) char.conditions.splice(i, 1); }
// Погиб: три провала (в т.ч. мгновенная смерть) или истощение 6
function rulesIsDead(char) {
  var ds = char && char.deathSaves;
  return !!(ds && _dsCount(ds.failures) >= 3) || rulesExhaustionLevel(char) >= 6 || rulesInjuryHpDead(char);
}
// ХБП-12а: травма опустила максимум хитов до 0 — смерть (DMG 2014 с. 272, гноящаяся рана)
function rulesInjuryHpDead(char) {
  var inj = rulesInjuryEffects(char).hpMax;
  return inj < 0 && (parseInt(char.combat && char.combat.hpMax, 10) || 10) + inj <= 0;
}
function rulesIsStable(char) {
  var ds = char && char.deathSaves;
  return !!(ds && _dsCount(ds.successes) >= 3) && !rulesIsDead(char);
}
// Вернулся с 0 ХП: отметки сбрасываются, «без сознания» от 0 ХП снимается
function rulesRegainFromZero(char) {
  _dsReset(char);
  _condRemove(char, "unconscious");
}
// АУД4-4 (H6): ХП задано числом (трекер боя) — без временных ХП и правил урона.
// Выход из 0 — как при лечении; вход в 0 — как при падении до 0 («без сознания»).
function rulesSetHp(char, n) {
  var c = char.combat;
  var hpBefore = c.hpCurrent || 0;
  var hpAfter = Math.max(0, Math.min(parseInt(n, 10) || 0, rulesEffectiveHpMax(char)));
  c.hpCurrent = hpAfter;
  var r = { hpBefore: hpBefore, hpAfter: hpAfter, droppedToZero: false, regained: false };
  if (hpBefore <= 0 && hpAfter > 0) { rulesRegainFromZero(char); r.regained = true; }
  else if (hpBefore > 0 && hpAfter === 0) { _dsReset(char); _condAdd(char, "unconscious"); r.droppedToZero = true; }
  return r;
}
// Сопротивление/иммунитет/уязвимость по типу; окаменение — сопротивление всему урону.
// Порядок: сначала сопротивление (вниз), затем уязвимость (PHB 2014 стр.197, PHB 2024 стр.26)
function rulesDamageAfterDefenses(char, dmg, type) {
  dmg = Math.max(0, dmg || 0);
  if (type && char.immunities && char.immunities.indexOf(type) !== -1) return 0;
  var resist = !!(type && char.resistances && char.resistances.indexOf(type) !== -1) ||
    !!(char.conditions && char.conditions.indexOf("petrified") !== -1) || rulesEffectResists(char, type);
  if (resist) dmg = Math.floor(dmg / 2);
  if (type && char.vulnerabilities && char.vulnerabilities.indexOf(type) !== -1) dmg *= 2;
  return dmg;
}
// Урон: сначала временные ХП, затем хиты. Падение до 0 — «без сознания» или мгновенная
// смерть (остаток ≥ максимума ХП). Урон на 0 ХП — провал спасброска (крит — два),
// урон ≥ максимума — смерть; стабилизированный снова начинает бросать.
function rulesApplyDamage(char, dmg, opts) {
  opts = opts || {};
  var c = char.combat;
  var hpBefore = c.hpCurrent || 0;
  var rest = Math.max(0, dmg || 0);
  var temp = c.hpTemp || 0;
  if (temp > 0) { var abs = Math.min(temp, rest); c.hpTemp = temp - abs; rest -= abs; }
  var r = { hpBefore: hpBefore, hpAfter: hpBefore, toHp: rest, droppedToZero: false, instantDeath: false, failuresAdded: 0, wasStable: false, dead: false };
  if (!char.deathSaves) _dsReset(char);
  if (rest <= 0) return r;
  var max = rulesEffectiveHpMax(char);
  if (hpBefore > 0) {
    c.hpCurrent = Math.max(0, hpBefore - rest);
    r.hpAfter = c.hpCurrent;
    if (c.hpCurrent === 0) {
      r.droppedToZero = true;
      _dsReset(char);
      if (rest - hpBefore >= max) { r.instantDeath = true; _dsFill(char.deathSaves.failures, 3); }
      else _condAdd(char, "unconscious");
    }
    r.dead = rulesIsDead(char);
    return r;
  }
  if (rulesIsDead(char)) { r.dead = true; return r; }
  if (rest >= max) {
    r.instantDeath = true;
    _dsFill(char.deathSaves.failures, 3);
  } else {
    if (_dsCount(char.deathSaves.successes) >= 3) { r.wasStable = true; _dsReset(char); }
    var before = _dsCount(char.deathSaves.failures);
    _dsFill(char.deathSaves.failures, opts.crit ? 2 : 1);
    r.failuresAdded = _dsCount(char.deathSaves.failures) - before;
    _condAdd(char, "unconscious");
  }
  r.dead = rulesIsDead(char);
  return r;
}
function rulesDeathSaveBlockReason(char) {
  if ((char.combat.hpCurrent || 0) > 0) return "Хитов больше 0 — спасбросок от смерти не нужен";
  if (rulesIsDead(char)) return "Персонаж погиб";
  if (rulesIsStable(char)) return "Персонаж стабилизирован";
  return null;
}
// Спасбросок от смерти по выпавшему к20: 20 — 1 хит и сброс отметок, 1 — два провала
function rulesDeathSave(char, roll) {
  if (!char.deathSaves) _dsReset(char);
  var blocked = rulesDeathSaveBlockReason(char);
  if (blocked) return { blocked: blocked, outcome: null };
  var ds = char.deathSaves, outcome;
  if (roll === 20) {
    char.combat.hpCurrent = 1;
    rulesRegainFromZero(char);
    outcome = "revive";
  } else if (roll === 1) { _dsFill(ds.failures, 2); outcome = "fail2"; }
  else if ((roll + rulesSoulOfArtifice(char)) >= 10) { _dsFill(ds.successes, 1); outcome = "success"; }
  else { _dsFill(ds.failures, 1); outcome = "fail"; }
  return { blocked: null, outcome: outcome, stable: rulesIsStable(char), dead: rulesIsDead(char) };
}
// Состояния, которые делают недееспособным и срывают концентрацию (PHB стр.203)
var CONC_BREAK_CONDITIONS = ["incapacitated", "paralyzed", "petrified", "stunned", "unconscious"];
// Что состояния и истощение делают с броском к20: kind — "attack" | "check" | "save",
// ability — ключ характеристики спасброска. dis / autoFail — id состояний-причин,
// penalty — штраф истощения 2024 (−2 за степень к любому к20).
// opts (ХБП-12а): { skill } — название навыка проверки, { ranged } — атака дальнобойная; для травм.
function rulesConditionRollMods(char, kind, ability, opts) {
  var c = (char && char.conditions) || [];
  var has = function(id) { return c.indexOf(id) !== -1; };
  var out = { adv: [], dis: [], autoFail: [], penalty: 0 };
  opts = opts || {};
  rulesInjuries(char).forEach(function(i) {
    (i.effects || []).forEach(function(e) {
      var hit = kind === "check" && (e.kind === "checkDis" || e.kind === "checkAdv") && (e.skill ? e.skill === opts.skill : e.stat === ability);
      if (kind === "attack" && e.kind === "attackDis") hit = e.range === "all" || (e.range === "ranged") === !!opts.ranged;
      var list = e.kind === "checkAdv" ? out.adv : out.dis;
      if (hit && list.indexOf("injury:" + i.id) === -1) list.push("injury:" + i.id);
    });
  });
  // PLAY5-2а: преимущество от эффектов (поле advantage: {check: [стат], save: [стат]})
  if (ability && (kind === "check" || kind === "save")) rulesActiveEffects(char).forEach(function(e) {
    var a = e.advantage && e.advantage[kind];
    if (Array.isArray(a) && a.indexOf(ability) !== -1) out.adv.push(e.id);
  });
  var addIf = function(list, ids) { ids.forEach(function(id) { if (has(id)) list.push(id); }); };
  if (kind === "attack") addIf(out.dis, ["blinded", "frightened", "poisoned", "prone", "restrained"]);
  if (kind === "check") addIf(out.dis, ["frightened", "poisoned"]);
  if (kind === "save" && ability === "dex") addIf(out.dis, ["restrained"]);
  if (kind === "save" && (ability === "str" || ability === "dex")) addIf(out.autoFail, ["paralyzed", "petrified", "stunned", "unconscious"]);
  var exh = rulesExhaustionLevel(char);
  if (exh > 0) {
    if (char.edition === "2024") out.penalty = -2 * exh;
    else if (kind === "check" || exh >= 3) out.dis.push("exhaustion_" + exh);
  }
  return out;
}
// PLAY5-1б (PT-700, 712, 730): прибавки к скорости — Движение без доспехов монаха
// (+10/15/20/25/30 с 2/6/10/14/18 ур., без доспеха и щита; PHB14 с.77–78, PHB24 с.122),
// черты «Подвижный», «Быстрый» (+10) и «Дар скорости» (+30). parts — [{id, value}]
var RULES_SPEED_FEATS = [["mobile", 10], ["f24-speedy", 10], ["f24-boon_speed", 30]];
function rulesSpeedBonus(char) {
  var out = { total: 0, parts: [] };
  if (!char) return out;
  var cm = char.combat || {};
  var mk = (typeof charClassLevel === "function") ? charClassLevel(char, "Монах") : 0;
  if (mk >= 2 && !cm.hasShield && !(cm.armorId && cm.armorId !== "none" && cm.armorId !== "custom"))
    out.parts.push({ id: "unarmored_movement", value: mk >= 18 ? 30 : mk >= 14 ? 25 : mk >= 10 ? 20 : mk >= 6 ? 15 : 10 });
  RULES_SPEED_FEATS.forEach(function(f) { if (rulesHasFeat(char, f[0])) out.parts.push({ id: "feat:" + f[0], value: f[1] }); });
  rulesItemEffects(char).speedParts.forEach(function(p) { out.parts.push({ id: "item:" + p.name, value: p.value }); });  // МОД-1
  out.parts.forEach(function(p) { out.total += p.value; });
  return out;
}
// Скорость с учётом состояний и истощения: base — число футов; reasons — id причин
function rulesEffectiveSpeed(char, base) {
  var bonus = rulesSpeedBonus(char);
  base = Math.max(0, base + bonus.total);
  var c = (char && char.conditions) || [];
  var reasons = [];
  // ошеломлённый 2024 двигаться может (PHB 2024 стр.356)
  var zero = ["grappled", "restrained", "paralyzed", "petrified", "unconscious"];
  if (!char || char.edition !== "2024") zero.push("stunned");
  zero.forEach(function(id) { if (c.indexOf(id) !== -1) reasons.push(id); });
  var exh = rulesExhaustionLevel(char);
  if (reasons.length) return { speed: 0, reasons: reasons };
  // AUD-8 (L34): тяжёлый доспех при СИЛ ниже требования — скорость −10 фт (PHB стр.144)
  var pre = bonus.parts.map(function(p) { return p.id; });
  var armorId = char && char.combat && char.combat.armorId;
  var preset = (armorId && typeof ARMOR_PRESETS !== "undefined") ? ARMOR_PRESETS.find(function(a) { return a.id === armorId; }) : null;
  if (preset && armorPenalties(char, preset).slowed) { base = Math.max(0, base - 10); pre.push("armor_heavy"); }
  var inj = rulesInjuryEffects(char);  // ХБП-12а: хромота −5 фт, потеря ноги — вдвое
  if (inj.speed) base = Math.max(0, base + inj.speed);
  if (inj.speedHalf) base = Math.floor(base / 2);
  pre = pre.concat(inj.speedFrom);
  if (exh > 0 && char.edition === "2024") return { speed: Math.max(0, base - 5 * exh), reasons: pre.concat(["exhaustion_" + exh]) };
  if (exh >= 5) return { speed: 0, reasons: ["exhaustion_" + exh] };
  if (exh >= 2) return { speed: Math.floor(base / 2), reasons: pre.concat(["exhaustion_" + exh]) };
  return { speed: Math.max(0, base), reasons: pre };
}

// Скорость в облике зверя: самая быстрая из скоростей зверя; доспех слит с телом.
// «Превращение» заменяет и бонусы класса, черт и предметов.
function rulesFormSpeed(char, sp) {
  sp = sp || {};
  var best = Math.max(sp.walk || 0, sp.climb || 0, sp.swim || 0, sp.fly || 0);
  var c = Object.assign({}, char, { combat: Object.assign({}, char.combat, { armorId: "none" }) });
  if (char.form && char.form.kind === "poly") best -= rulesSpeedBonus(c).total;
  return rulesEffectiveSpeed(c, best);
}

// AUD-8 (L34): помеха на Скрытность от доспеха (PHB стр.144)
function rulesArmorStealthDisadv(char) {
  var armorId = char && char.combat && char.combat.armorId;
  if (!armorId || typeof ARMOR_PRESETS === "undefined") return false;
  var preset = ARMOR_PRESETS.find(function(a) { return a.id === armorId; });
  return !!(preset && armorPenalties(char, preset).stealthDisadv);
}

// ── Черты: требования и выбор характеристики (AUD-7, PHB стр. 165) ──
// Невыполненное требование черты (строка prereq) или null. Незнакомая формулировка не блокирует.
function rulesFeatPrereqMissing(char, feat) {
  var pr = feat && feat.prereq;
  if (!pr || !char) return null;
  var st = char.stats || {};
  var abil = {"Сила":"str","Ловкость":"dex","Телосложение":"con","Интеллект":"int","Мудрость":"wis","Харизма":"cha",
    "СИЛ":"str","ЛОВ":"dex","ТЕЛ":"con","ИНТ":"int","МУД":"wis","ХАР":"cha"};
  var m = pr.match(/^(.+?)\s+(\d+)\+?$/);
  if (m) {
    var keys = m[1].split(/\s+или\s+/).map(function(w) { return abil[w.trim()]; });
    if (keys.every(Boolean)) {
      var need = parseInt(m[2], 10);
      return keys.some(function(k) { return (st[k] || 10) >= need; }) ? null : pr;
    }
  }
  var armor = {"лёгкими":"light","средними":"medium","тяжёлыми":"heavy"};
  var am = pr.match(/^Владение (\S+) доспехами$/);
  if (am && armor[am[1]]) {
    var have = (char.proficiencies && char.proficiencies.armor) || [];
    return have.indexOf(armor[am[1]]) !== -1 ? null : pr;
  }
  if (/накладывать заклинания/.test(pr)) {
    var cl = charCasterLevel(char);
    return (cl.level > 0 || cl.pact) ? null : pr;
  }
  return null;
}
// Эффект черты с выбором характеристики (stat_choice / stat_choice_save) или null
function rulesFeatStatChoice(feat) {
  var effs = (feat && feat.effects) || [];
  for (var i = 0; i < effs.length; i++) {
    if (effs[i] && (effs[i].type === "stat_choice" || effs[i].type === "stat_choice_save")) return effs[i];
  }
  return null;
}
// Какие характеристики можно выбрать: ниже потолка; для «Устойчивого» — без владения спасброском
function rulesFeatStatOptions(char, eff) {
  if (!eff) return [];
  var cap = eff.max || 20;
  return (eff.keys || []).filter(function(k) {
    if (((char.stats || {})[k] || 10) >= cap) return false;
    if (eff.type === "stat_choice_save" && char.saves && char.saves[k]) return false;
    return true;
  });
}

// ── FSP-1: заклинания от черт (поле spellPick у определения черты) ──
var FEAT_SPELL_CLASS_RU = { bard: "бард", wizard: "волшебник", druid: "друид", cleric: "жрец", warlock: "колдун", sorcerer: "чародей" };
// Сколько заклинаний даёт слот: число или "pb" (бонус мастерства)
function rulesFeatSlotCount(slot, char) {
  if (!slot) return 0;
  return slot.count === "pb" ? getProficiencyBonus((char && char.level) || 1) : (slot.count || 0);
}
// Подходит ли запись БД под слот черты: уровень, ритуал, школа, белый список, класс, редакция
function rulesFeatSpellFits(spell, slot, cls, rule, source) {
  if (!spell || !slot || (spell.level || 0) !== slot.level) return false;
  if (source && !spell.homebrew && String(spell.source || "PH14") !== source) return false;
  if (slot.ritual && String(spell.time || "").indexOf("(ритуал)") === -1) return false;
  if (slot.schools && slot.schools.indexOf(spell.school) === -1) return false;
  if (slot.names && slot.names.indexOf(spell.name) === -1) return false;
  var allowed = cls ? [cls] : ((rule && rule.classes) || []);
  if (!allowed.length) return true;
  var sc = Array.isArray(spell.classes) ? spell.classes : [spell.class];
  return sc.some(function(c) { return allowed.indexOf(c) !== -1; });
}
function rulesFeatSpellCandidates(rule, slot, cls, db, source) {
  return (db || []).filter(function(s) { return rulesFeatSpellFits(s, slot, cls, rule, source); });
}
// Метка grantedBy: «Черта · Имя [· класс]»
function rulesFeatSpellLabel(def, rec) {
  var cls = rec && rec.spellClass;
  return "Черта · " + ((def && def.name) || (rec && rec.name) || "") + (cls ? " · " + (FEAT_SPELL_CLASS_RU[cls] || cls) : "");
}
// Прогресс выбора: заклинания с меткой черты раскладываются по слотам по порядку
function rulesFeatSpellProgress(char, rec, def) {
  var rule = def && def.spellPick;
  var out = { need: 0, have: 0, slots: [] };
  if (!rule) return out;
  var label = rulesFeatSpellLabel(def, rec);
  var mine = ((char && char.spells && char.spells.mySpells) || []).filter(function(s) { return s && s.grantedBy === label; });
  var used = [];
  // FSP-2: фиксированные заклинания черты (Туманный шаг у Затронутого феями) — в счётчике, но не в слотах
  (rule.fixed || []).forEach(function(name) {
    out.need++;
    if (mine.some(function(s) { return s.name === name; })) out.have++;
  });
  (rule.slots || []).forEach(function(slot) {
    var need = rulesFeatSlotCount(slot, char), have = 0;
    mine.forEach(function(s, i) {
      if (have >= need || used[i] || (rule.fixed && rule.fixed.indexOf(s.name) !== -1)) return;
      if (rulesFeatSpellFits(s, slot, rec && rec.spellClass, rule, null)) { used[i] = true; have++; }
    });
    out.slots.push({ level: slot.level, need: need, have: have });
    out.need += need; out.have += have;
  });
  return out;
}
// FSP-2: списки класса на выбор. Вариант предыстории («Жрец») фиксирует список;
// повторное взятие (Посвящённый 2024) не даёт уже выбранный список.
function rulesFeatClassOptions(char, rec, def) {
  var rule = def && def.spellPick;
  if (!rule || !rule.pickClass) return [];
  var classes = rule.classes || [];
  var opt = rec && rec.opt ? String(rec.opt).toLowerCase() : "";
  var fromOpt = classes.filter(function(c) { return FEAT_SPELL_CLASS_RU[c] === opt; });
  if (fromOpt.length) return fromOpt;
  var taken = ((char && char.feats) || []).filter(function(f) {
    return f && f !== rec && rec && f.id === rec.id && f.spellClass;
  }).map(function(f) { return f.spellClass; });
  return classes.filter(function(c) { return taken.indexOf(c) === -1; });
}
// FSP-2: раз за длинный отдых без ячейки — ресурс на каждое такое заклинание черты
function rulesFeatFreeResId(spell) {
  return spell && spell.featFree ? "feat_free_" + spell.id : null;
}
function rulesResetFeatFree(char) {
  var res = char && char.resources;
  if (!res) return;
  Object.keys(res).forEach(function(k) { if (k.indexOf("feat_free_") === 0) delete res[k]; });
}

// ── Концентрация ────────────────────────────────────────────
// FIN-7: чистые параметры спасброска концентрации (PHB стр.203–204).
// СЛ = max(10, урон/2 округл. вниз); модификатор = ТЕЛ-мод (+ мастерство при
// владении спасом ТЕЛ); черта «Боевой маг» (war_caster) даёт преимущество.
// Выделено в window-функцию для юнит-тестов (БЛОК 26).
function concSaveParams(char, dmg) {
  char = char || {};
  var stats = char.stats || {};
  // РОСТ-6: в облике — ТЕЛ зверя, владение спасброском — своё
  var mod = (typeof getMod === "function") ? getMod(char.form && char.form.con ? char.form.con : rulesStat(char, "con")) : 0;
  if (!char.form) { var _fx = rulesItemEffects(char); mod += _fx.save + (_fx.saveBy.con || 0); }
  // РОСТ-7: «Превращение» заменяет все характеристики — своих владений спасбросками нет
  var poly = !!(char.form && char.form.kind === "poly");
  // Круг луны 2024, 6 ур. (PHB24 стр.96): в облике +МДР к спасброскам ТЕЛ
  if (char.form && !poly && char.edition === "2024" && typeof charClassLevel === "function" &&
      charClassLevel(char, "Друид") >= 6 && charClassSubclass(char, "Друид") === "Круг луны") mod += getMod(stats.wis);
  if (!poly && ((char.saves && char.saves.con) || rulesClassSaveProf(char, "con")) && typeof getProficiencyBonus === "function") {
    mod += getProficiencyBonus(char.level || 1);
  }
  var mode = "normal";
  if (Array.isArray(char.feats) && char.feats.some(function(f){ return f && (f.id === "war_caster" || f.id === "f24-war_caster"); })) {
    mode = "adv";
  }
  var dc = Math.max(10, Math.floor((Math.abs(dmg) || 0) / 2));
  // AUD-13 (E13): в 2024 СЛ концентрации не выше 30 (PHB24 стр.353)
  if (char.edition === "2024") dc = Math.min(30, dc);
  return { dc: dc, mod: mod, mode: mode };
}
window.concSaveParams = concSaveParams;

// DM-1: сложность встречи по DMG 2014 (стр. 82). Пороги опыта на персонажа
// по уровню: [лёгкая, средняя, сложная, смертельная].
var ENCOUNTER_XP_THRESHOLDS = [null,
  [25, 50, 75, 100], [50, 100, 150, 200], [75, 150, 225, 400], [125, 250, 375, 500],
  [250, 500, 750, 1100], [300, 600, 900, 1400], [350, 750, 1100, 1700], [450, 900, 1400, 2100],
  [550, 1100, 1600, 2400], [600, 1200, 1900, 2800], [800, 1600, 2400, 3600], [1000, 2000, 3000, 4500],
  [1100, 2200, 3400, 5100], [1250, 2500, 3800, 5700], [1400, 2800, 4300, 6400], [1600, 3200, 4800, 7200],
  [2000, 3900, 5900, 8800], [2100, 4200, 6300, 9500], [2400, 4900, 7300, 10900], [2800, 5700, 8500, 12700]
];
// Опыт за монстра по показателю опасности (DMG стр. 274–275).
var CR_XP = {
  "0": 10, "1/8": 25, "1/4": 50, "1/2": 100, "1": 200, "2": 450, "3": 700, "4": 1100, "5": 1800,
  "6": 2300, "7": 2900, "8": 3900, "9": 5000, "10": 5900, "11": 7200, "12": 8400, "13": 10000,
  "14": 11500, "15": 13000, "16": 15000, "17": 18000, "18": 20000, "19": 22000, "20": 25000,
  "21": 33000, "22": 41000, "23": 50000, "24": 62000, "25": 75000, "26": 90000, "27": 105000,
  "28": 120000, "29": 135000, "30": 155000
};
var ENCOUNTER_LEVEL_LABELS = { none: "Ниже лёгкой", easy: "Лёгкая", medium: "Средняя", hard: "Сложная", deadly: "Смертельная" };
function rulesCrToXp(cr) {
  var s = String(cr == null ? "" : cr).trim().replace(",", ".");
  if (s === "0.125") s = "1/8"; else if (s === "0.25") s = "1/4"; else if (s === "0.5") s = "1/2";
  return CR_XP.hasOwnProperty(s) ? CR_XP[s] : 0;
}
// DM-2: бонус мастерства монстра по CR (MM стр. 8): 0–4 → +2, далее +1 за каждые 4 CR.
function rulesCrToProf(cr) {
  var s = String(cr == null ? "" : cr).trim().replace(",", ".");
  if (!rulesCrToXp(s)) return 0;
  var n = s.indexOf("/") >= 0 ? 0 : parseFloat(s);
  return n < 5 ? 2 : Math.floor((n - 1) / 4) + 2;
}
// РОСТ-5: ПО числом ("1/4" → 0.25); не число — NaN.
function rulesCrValue(cr) {
  var s = String(cr == null ? "" : cr).trim().replace(",", ".");
  if (s === "1/8") return 0.125;
  if (s === "1/4") return 0.25;
  if (s === "1/2") return 0.5;
  return /^\d+(\.\d+)?$/.test(s) ? parseFloat(s) : NaN;
}
/** РОСТ-5: ограничения Дикого облика (PHB 2014 стр.66, 69; PHB 2024 стр.90, 96). null — нет 2 ур. друида.
 *  maxCr — число; noFly/noSwim — запрет скоростей; known — известных обликов (2024), 0 — любой виденный зверь (2014);
 *  durationH — часы; action — "action" | "bonus"; acFloor — КД не ниже (Круг луны 2024), иначе 0;
 *  tempHp — временные хиты при входе (2024), в 2014 — 0. */
function rulesWildShapeLimits(char) {
  var lvl = char ? charClassLevel(char, "Друид") : 0;
  if (lvl < 2) return null;
  var moon = charClassSubclass(char, "Друид") === "Круг луны";
  var e24 = char.edition === "2024";
  var r = { maxCr: lvl >= 8 ? 1 : lvl >= 4 ? 0.5 : 0.25, noFly: lvl < 8, noSwim: !e24 && lvl < 4,
    known: 0, durationH: Math.floor(lvl / 2), action: "action", acFloor: 0, tempHp: 0 };
  if (e24) {
    r.known = lvl >= 8 ? 8 : lvl >= 4 ? 6 : 4;
    r.action = "bonus";
    r.tempHp = lvl;
    if (moon && lvl >= 3) {
      r.maxCr = Math.max(r.maxCr, Math.floor(lvl / 3));
      r.acFloor = 13 + getMod((char.stats && char.stats.wis) || 10);
      r.tempHp = lvl * 3;
    }
  } else if (moon) {
    r.action = "bonus";
    r.maxCr = Math.max(1, Math.floor(lvl / 3));
  }
  return r;
}
/** РОСТ-7: «Превращение» на себя (PHB 2014 стр.263, PHB 2024 стр.283): зверь с ПО не выше уровня,
 *  без ограничений скоростей, до 1 ч (концентрация). Временные хиты 2024 = хиты зверя — в rulesFormStart. */
function rulesPolymorphLimits(char) {
  return { kind: "poly", maxCr: Math.max(1, (char && char.level) || 1), noFly: false, noSwim: false,
    known: 0, durationH: 1, action: "action", acFloor: 0, tempHp: 0 };
}
/** РОСТ-7: Круг луны 2014 (PHB стр.69) — в Диком облике бонусным действием ячейка → 1к8 хитов за её круг. */
function rulesCombatWildShapeHeal(char) {
  return !!(char && char.form && char.form.kind === "wild" && char.edition !== "2024" &&
    charClassLevel(char, "Друид") >= 2 && charClassSubclass(char, "Друид") === "Круг луны");
}
// РОСТ-6: зверь подходит под ограничения облика.
function rulesBeastAllowed(beast, lim) {
  if (!beast || !lim) return false;
  var sp = beast.speed || {};
  return rulesCrValue(beast.cr) <= lim.maxCr && !(lim.noFly && sp.fly) && !(lim.noSwim && sp.swim);
}
/** РОСТ-6: войти в облик. 2014 — свой запас хитов зверя; 2024 — хиты персонажа,
 *  временные хиты по ограничениям (не складываются — берётся большее). */
function rulesFormStart(char, beast, lim, now) {
  var e24 = char.edition === "2024";
  var hp = Math.max(1, parseInt(beast.hp, 10) || 1);
  var poly = !!(lim && lim.kind === "poly");
  char.form = { kind: poly ? "poly" : "wild", slug: beast.slug, name: beast.name,
    ac: Math.max(parseInt(beast.ac, 10) || 10, (lim && lim.acFloor) || 0),
    con: (beast.stats && beast.stats.con) || 10,
    hpMax: e24 ? 0 : hp, hpCurrent: e24 ? 0 : hp, edition: e24 ? "2024" : "2014",
    startedAt: now || 0, durationH: (lim && lim.durationH) || 0 };
  var temp = e24 ? (poly ? hp : (lim && lim.tempHp) || 0) : 0;
  if (temp > 0) char.combat.hpTemp = Math.max(char.combat.hpTemp || 0, temp);
  return char.form;
}
// Облик держит свои хиты (2014).
function rulesFormOwnHp(char) {
  return !!(char && char.form && char.form.kind && char.form.edition !== "2024");
}
/** РОСТ-6, PHB 2014 стр.67: урон — временные хиты → хиты облика; при 0 облик спадает,
 *  остаток (overflow) идёт по персонажу. Без облика 2014 весь урон — overflow. */
function rulesFormDamage(char, dmg) {
  var r = { temp: 0, formDmg: 0, overflow: dmg, ended: false };
  if (!rulesFormOwnHp(char) || !(dmg > 0)) return r;
  var t = Math.min(char.combat.hpTemp || 0, dmg);
  char.combat.hpTemp = (char.combat.hpTemp || 0) - t;
  dmg -= t;
  var f = char.form, take = Math.min(f.hpCurrent || 0, dmg);
  f.hpCurrent = (f.hpCurrent || 0) - take;
  dmg -= take;
  r.temp = t; r.formDmg = take;
  if (f.hpCurrent <= 0) { char.form = null; r.ended = true; }
  r.overflow = r.ended ? dmg : 0;
  return r;
}
// РОСТ-6: лечение в облике 2014 — хитам зверя, не выше их максимума. Возвращает прибавку.
function rulesFormHeal(char, n) {
  if (!rulesFormOwnHp(char) || !(n > 0)) return 0;
  var f = char.form, before = f.hpCurrent || 0;
  f.hpCurrent = Math.min(f.hpMax || 0, before + n);
  return f.hpCurrent - before;
}
// Множитель по числу монстров; отряд меньше 3 — ступень выше, 6+ — ступень ниже.
function rulesEncounterMultiplier(monsterCount, partySize) {
  var steps = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5];
  if (!monsterCount) return 1;
  var i = monsterCount === 1 ? 1 : monsterCount === 2 ? 2 : monsterCount <= 6 ? 3 : monsterCount <= 10 ? 4 : monsterCount <= 14 ? 5 : 6;
  if (partySize > 0 && partySize < 3) i++;
  else if (partySize >= 6) i--;
  return steps[i];
}
// levels — уровни персонажей отряда, monsterXps — опыт каждого монстра.
function rulesEncounterDifficulty(levels, monsterXps) {
  var th = [0, 0, 0, 0];
  (levels || []).forEach(function(l) {
    var row = ENCOUNTER_XP_THRESHOLDS[Math.max(1, Math.min(20, parseInt(l, 10) || 1))];
    for (var k = 0; k < 4; k++) th[k] += row[k];
  });
  var xps = monsterXps || [];
  var base = xps.reduce(function(s, x) { return s + (x || 0); }, 0);
  var mult = rulesEncounterMultiplier(xps.length, (levels || []).length);
  var adjusted = Math.floor(base * mult);
  var keys = ["easy", "medium", "hard", "deadly"];
  var level = "none";
  for (var j = 3; j >= 0; j--) { if (adjusted >= th[j]) { level = keys[j]; break; } }
  var ni = keys.indexOf(level) + 1;
  return {
    base: base, mult: mult, adjusted: adjusted, level: level,
    label: ENCOUNTER_LEVEL_LABELS[level],
    thresholds: { easy: th[0], medium: th[1], hard: th[2], deadly: th[3] },
    next: ni < 4 ? { level: keys[ni], label: ENCOUNTER_LEVEL_LABELS[keys[ni]], xp: th[ni] } : null
  };
}

// ── Владения из источников (раса / класс / подкласс / предыстория / черты) ──
// Возвращает массив [{cls, sub}] для всех классов персонажа (с учётом мультикласса)
// PLAY5-4 (PT-582): языки на выбор от умения класса — «Искусный исследователь» следопыта 2024 (2 ур., 2 языка)
var CLASS_LANG_CHOICES_2024 = { "Следопыт": { minLevel: 2, choice: 2, label: "Искусный исследователь" } };
// 2014: избранный враг даёт по языку за каждый выбранный тип, кроме тех, что не говорят
var MUTE_ENEMIES_2014 = ["beasts", "oozes", "plants"];
function rulesClassLangChoice(char, cls) {
  if (cls === "Следопыт" && char && char.edition !== "2024") {
    var fe = char.classChoices && char.classChoices[cls] && char.classChoices[cls]["favored-enemy"];
    var n = Array.isArray(fe) ? fe.filter(function(id) { return MUTE_ENEMIES_2014.indexOf(id) === -1; }).length : 0;
    return n ? { choice: n, label: "Избранный враг" } : null;
  }
  var d = char && char.edition === "2024" && CLASS_LANG_CHOICES_2024[cls];
  if (!d) return null;
  return charClassLevel(char, cls) >= d.minLevel ? d : null;
}
function getCharClassPairs(char) {
  var out = [];
  if (char.classes && char.classes.length) {
    char.classes.forEach(function(c) {
      if (c && c.class) out.push({ cls: c.class, sub: c.subclass || "" });
    });
  } else if (char.class) {
    out.push({ cls: char.class, sub: char.subclass || "" });
  }
  return out;
}

/** E24-14: подклассы персонажа, которых нет в таблице его редакции (импорт чужого файла
 *  со смешением 2014/2024). [{cls, sub}]; пустой подкласс не считается. */
function charEditionMismatch(char) {
  if (!char) return [];
  var SC = edData(char).SUBCLASSES || {};
  return getCharClassPairs(char).filter(function(p) {
    return p.sub && Array.isArray(SC[p.cls]) && SC[p.cls].indexOf(p.sub) === -1;
  });
}

function findLangInCatalog(name) {
  if (typeof LANGUAGE_CATALOG === "undefined") return null;
  var cats = ["standard","exotic","secret"];
  for (var i = 0; i < cats.length; i++) {
    var arr = LANGUAGE_CATALOG[cats[i]] || [];
    for (var j = 0; j < arr.length; j++) {
      if (arr[j].name === name) return { category: cats[i], desc: arr[j].desc };
    }
  }
  return null;
}

function ensureLanguagesArray(char) {
  if (!char.proficiencies) char.proficiencies = { armor:[], weapon:[], tools:"", languages:[], languageChoices:{} };
  if (typeof char.proficiencies.languages === "string") {
    var s = char.proficiencies.languages.trim();
    var arr = [];
    if (s) s.split(/[,;\n]/).forEach(function(x){
      var n = x.trim();
      if (n) arr.push({ name: n, source: "custom", category: "custom" });
    });
    char.proficiencies.languages = arr;
  }
  if (!Array.isArray(char.proficiencies.languages)) char.proficiencies.languages = [];
  if (!char.proficiencies.languageChoices) char.proficiencies.languageChoices = {};
}

// Перестроить языки из источников race/class/background, сохранив custom
function recalcLanguagesFromSources(char) {
  ensureLanguagesArray(char);
  var custom = char.proficiencies.languages.filter(function(l){ return l.source === "custom"; });
  var result = [];
  var seen = {};
  function add(name, source) {
    if (!name || seen[name]) return;
    seen[name] = true;
    var info = findLangInCatalog(name);
    result.push({ name: name, source: source, category: info ? info.category : "custom" });
  }
  // Раса
  var _raceLangs = (typeof edData === "function") ? edData(char).RACE_LANGUAGES : (typeof RACE_LANGUAGES !== "undefined" ? RACE_LANGUAGES : null);
  if (char.race && _raceLangs && _raceLangs[char.race]) {
    var r = _raceLangs[char.race];
    (r.fixed || []).forEach(function(n){ add(n, "race"); });
    var rPicks = (char.proficiencies.languageChoices.race) || [];
    rPicks.slice(0, r.choice || 0).forEach(function(n){ add(n, "race"); });
  }
  // Класс(ы) — учитываем мультикласс
  var classPairs = getCharClassPairs(char);
  classPairs.forEach(function(p){
    if (edData(char).CLASS_LANGUAGES[p.cls]) {
      (edData(char).CLASS_LANGUAGES[p.cls].fixed || []).forEach(function(n){ add(n, "class"); });
    }
    var cl = rulesClassLangChoice(char, p.cls);
    if (cl) ((char.proficiencies.languageChoices["class_" + p.cls]) || []).slice(0, cl.choice).forEach(function(n){ add(n, "class"); });
    // Подкласс
    if (p.sub && edData(char).SUBCLASS_LANGUAGES[p.cls] && edData(char).SUBCLASS_LANGUAGES[p.cls][p.sub]) {
      var sd = edData(char).SUBCLASS_LANGUAGES[p.cls][p.sub];
      (sd.fixed || []).forEach(function(n){ add(n, "subclass"); });
      var subKey = "subclass_" + p.cls + "_" + p.sub;
      var subPicks = (char.proficiencies.languageChoices[subKey]) || [];
      subPicks.slice(0, sd.choice || 0).forEach(function(n){ add(n, "subclass"); });
    }
  });
  // Предыстория
  var bg = getBackgroundDef(char); // E24-5: по редакции (2024 — override / «Своя»)
  if (bg) {
    var bgPicks = (char.proficiencies.languageChoices.background) || [];
    bgPicks.slice(0, bg.languages || 0).forEach(function(n){ add(n, "background"); });
  }
  // Custom — добавляем последними
  custom.forEach(function(l){
    if (!seen[l.name]) {
      seen[l.name] = true;
      result.push({ name: l.name, source: "custom", category: l.category || "custom" });
    }
  });
  char.proficiencies.languages = result;
}

function findToolInCatalog(name) {
  if (typeof TOOL_CATALOG === "undefined") return null;
  var cats = ["artisan","gaming","musical","vehicles","other"];
  for (var i = 0; i < cats.length; i++) {
    var arr = TOOL_CATALOG[cats[i]] || [];
    for (var j = 0; j < arr.length; j++) {
      if (arr[j].name === name) return { category: cats[i], desc: arr[j].desc };
    }
  }
  return null;
}

function ensureToolsArray(char) {
  if (!char.proficiencies) char.proficiencies = { armor:[], weapon:[], tools:[], toolChoices:{}, languages:[], languageChoices:{} };
  if (typeof char.proficiencies.tools === "string") {
    var s = char.proficiencies.tools.trim();
    var arr = [];
    if (s) s.split(/[,;\n]/).forEach(function(x){
      var n = x.trim();
      if (n) arr.push({ name: n, source: "custom", category: "custom" });
    });
    char.proficiencies.tools = arr;
  }
  if (!Array.isArray(char.proficiencies.tools)) char.proficiencies.tools = [];
  if (!char.proficiencies.toolChoices) char.proficiencies.toolChoices = {};
}

// ── E24-5: предыстория по редакции ──────────────────────────
// Запись предыстории персонажа: 2014 — BACKGROUND_SKILLS, 2024 — override из
// edData (16 предысторий с abilities/featId/equipment). «Своя» предыстория 2024
// (стр. 36) собирается из char.bgCustom в ту же форму, чтобы потребители
// (навыки, инструменты, языки, панель) не различали её.
var CUSTOM_BACKGROUND_KEY = "Своя";
function getBackgroundDef(char, bgName) {
  if (!char) return null;
  var bg = (bgName !== undefined) ? bgName : char.background;
  if (!bg) return null;
  if (char.edition === "2024" && bg === CUSTOM_BACKGROUND_KEY) {
    var c = char.bgCustom || {};
    return { skills: Array.isArray(c.skills) ? c.skills : [], tools: c.tool ? [c.tool] : [], languages: 0,
      abilities: Array.isArray(c.abilities) ? c.abilities : [], featId: c.featId || "", custom: true };
  }
  // «Собственная предыстория» 2014 (PHB гл.4): умение любой предыстории, 2 любых навыка,
  // инструменты и языки из образцов — в сумме не больше двух.
  if (char.edition !== "2024" && bg === CUSTOM_BACKGROUND_KEY) {
    var c14 = char.bgCustom || {};
    var src = (typeof BACKGROUND_SKILLS !== "undefined" && c14.featureFrom) ? BACKGROUND_SKILLS[c14.featureFrom] : null;
    return { skills: Array.isArray(c14.skills) ? c14.skills : [], tools: Array.isArray(c14.tools) ? c14.tools : [],
      languages: c14.languages || 0, feature: src ? src.feature : null, custom: true };
  }
  var tbl = (typeof edData === "function") ? edData(char).BACKGROUND_SKILLS
    : (typeof BACKGROUND_SKILLS !== "undefined" ? BACKGROUND_SKILLS : null);
  var d = (tbl && tbl[bg]) || null;
  // SCAG: навыки на выбор (char.bgSkillPicks) дописываются к фиксированным
  if (d && d.skillChoice) {
    var from = d.skillChoice.from || [];
    var picks = (Array.isArray(char.bgSkillPicks) ? char.bgSkillPicks : []).filter(function(s){ return from.indexOf(s) !== -1; });
    var out = {};
    Object.keys(d).forEach(function(k){ out[k] = d[k]; });
    out.skills = (d.skills || []).concat(picks.slice(0, d.skillChoice.count || 1));
    return out;
  }
  return d;
}

// Валидатор распределения характеристик от предыстории 2024 (стр. 36):
// режим "2+1" — +2 одной и +1 другой, "1+1+1" — по +1 всем трём; только из
// abilities предыстории, сумма ровно +3. Пустое alloc — «не распределено» (ok,
// complete: false). Возвращает { ok, complete, error }.
function validateBgStatChoice(bgDef, choice) {
  var abilities = (bgDef && Array.isArray(bgDef.abilities)) ? bgDef.abilities : [];
  var mode = (choice && choice.mode) || "2+1";
  var alloc = (choice && choice.alloc) || {};
  var keys = Object.keys(alloc).filter(function(k){ return alloc[k]; });
  if (mode !== "2+1" && mode !== "1+1+1") return { ok:false, complete:false, error:"режим " + mode };
  if (!keys.length) return { ok:true, complete:false, error:"" };
  var outside = keys.filter(function(k){ return abilities.indexOf(k) === -1; });
  if (outside.length) return { ok:false, complete:false, error:"вне предыстории: " + outside.join(",") };
  var sum = keys.reduce(function(a,k){ return a + alloc[k]; }, 0);
  var vals = keys.map(function(k){ return alloc[k]; }).sort().join("");
  if (mode === "2+1") {
    if (vals !== "2" && vals !== "1" && vals !== "12") return { ok:false, complete:false, error:"2+1: неверные значения" };
    return { ok:true, complete: sum === 3 && keys.length === 2, error:"" };
  }
  if (keys.length > 3 || vals.replace(/1/g,"").length) return { ok:false, complete:false, error:"1+1+1: неверные значения" };
  return { ok:true, complete: sum === 3, error:"" };
}

// Является ли строка из BACKGROUND_SKILLS.tools слотом-выбором
function parseBackgroundToolEntry(entry) {
  // "Ремесленный инструмент (один)" → slot: artisan x1
  // "Музыкальный инструмент (один)" → slot: musical x1
  // "Игровой набор (один)"           → slot: gaming x1
  if (/воровские.*\(два\)/i.test(entry)) return { type:"slot", from:["gaming","musical","other"], count:2,
    options: (typeof TOOL_CATALOG !== "undefined") ? (TOOL_CATALOG.gaming || []).concat(TOOL_CATALOG.musical || [])
      .map(function(t){ return t.name; }).concat(["Воровские инструменты"]) : null };
  if (/Игров.*или.*музыкальн.*\(один\)/i.test(entry)) return { type:"slot", from:["gaming","musical"], count:1 };
  if (/Музыкальн.*или.*ремесленн.*\(один\)/i.test(entry)) return { type:"slot", from:["musical","artisan"], count:1 };
  if (/Ремесленн.*\(один\)/i.test(entry)) return { type:"slot", from:"artisan", count:1 };
  if (/Музыкальн.*\(один\)/i.test(entry)) return { type:"slot", from:"musical", count:1 };
  if (/Игров.*набор.*\(один\)/i.test(entry)) return { type:"slot", from:"gaming", count:1 };
  return { type:"fixed", name: entry };
}

function recalcToolsFromSources(char) {
  ensureToolsArray(char);
  var custom = char.proficiencies.tools.filter(function(t){ return t.source === "custom"; });
  var result = [];
  var seen = {};
  function add(name, source) {
    if (!name || seen[name]) return;
    seen[name] = true;
    var info = findToolInCatalog(name);
    result.push({ name: name, source: source, category: info ? info.category : "custom" });
  }
  // Раса
  if (char.race && char.edition !== "2024" && typeof edData === "function" && edData(char).RACE_TOOLS[char.race]) {
    var r = edData(char).RACE_TOOLS[char.race];
    (r.fixed || []).forEach(function(n){ add(n, "race"); });
    (r.choices || []).forEach(function(slot, idx) {
      var key = "race_" + idx;
      var picks = (char.proficiencies.toolChoices[key]) || [];
      picks.slice(0, slot.count || 1).forEach(function(n){ add(n, "race"); });
    });
  }
  // Классы и подклассы; второй и следующие классы — по таблице мультикласса (AUD-7)
  getCharClassPairs(char).forEach(function(p, pi) {
    var cn = p.cls;
    var c = pi > 0 ? (edData(char).MULTICLASS_PROFICIENCIES[cn] || {}).tools
      : edData(char).CLASS_TOOLS[cn];
    if (c) {
      (c.fixed || []).forEach(function(n){ add(n, "class"); });
      (c.choices || []).forEach(function(slot, idx) {
        var key = "class_" + cn + "_" + idx;
        var picks = (char.proficiencies.toolChoices[key]) || [];
        picks.slice(0, slot.count || 1).forEach(function(n){ add(n, "class"); });
      });
    }
    // Подкласс
    if (p.sub && edData(char).SUBCLASS_TOOLS[cn] && edData(char).SUBCLASS_TOOLS[cn][p.sub]) {
      var sc = edData(char).SUBCLASS_TOOLS[cn][p.sub];
      (sc.fixed || []).forEach(function(n){ add(n, "subclass"); });
      (sc.choices || []).forEach(function(slot, idx) {
        var key = "subclass_" + cn + "_" + p.sub + "_" + idx;
        var picks = (char.proficiencies.toolChoices[key]) || [];
        picks.slice(0, slot.count || 1).forEach(function(n){ add(n, "subclass"); });
      });
    }
  });
  // Предыстория
  var bg = getBackgroundDef(char); // E24-5: по редакции
  if (bg) {
    var entries = (!Array.isArray(bg) && bg.tools) || [];
    entries.forEach(function(entry, idx) {
      var parsed = parseBackgroundToolEntry(entry);
      if (parsed.type === "fixed") {
        add(parsed.name, "background");
      } else {
        var key = "bg_" + idx;
        var picks = (char.proficiencies.toolChoices[key]) || [];
        picks.slice(0, parsed.count || 1).forEach(function(n){ add(n, "background"); });
      }
    });
  }
  // Custom
  custom.forEach(function(t){
    if (!seen[t.name]) {
      seen[t.name] = true;
      result.push({ name: t.name, source: "custom", category: t.category || "custom" });
    }
  });
  char.proficiencies.tools = result;
}

function ensureArmorWeaponFields(char) {
  if (!char.proficiencies) char.proficiencies = {};
  var p = char.proficiencies;
  if (!Array.isArray(p.armor))           p.armor = [];
  if (!Array.isArray(p.weapon))          p.weapon = [];
  if (!Array.isArray(p.armorCustom))     p.armorCustom = [];
  if (!Array.isArray(p.weaponCustom))    p.weaponCustom = [];
  if (!Array.isArray(p.specificWeapons)) p.specificWeapons = [];
  if (!p.armorSources)                   p.armorSources = {};
  if (!p.weaponSources)                  p.weaponSources = {};
}

// Пересчёт типов брони/оружия и конкретных оружий из всех источников
function recalcArmorWeaponFromSources(char) {
  ensureArmorWeaponFields(char);
  var p = char.proficiencies;
  var ar = { light:[], medium:[], heavy:[], shield:[] };
  var wp = { simple:[], martial:[] };

  function addArmor(t, src) { if (ar[t] && ar[t].indexOf(src) === -1) ar[t].push(src); }
  function addWeapon(t, src){ if (wp[t] && wp[t].indexOf(src) === -1) wp[t].push(src); }

  // Раса
  if (char.race && char.edition !== "2024" && typeof edData === "function" && edData(char).RACE_ARMOR[char.race]) {
    var r = edData(char).RACE_ARMOR[char.race];
    (r.armor  || []).forEach(function(t){ addArmor(t,  "race"); });
    (r.weapon || []).forEach(function(t){ addWeapon(t, "race"); });
  }
  // Класс(ы) и подкласс(ы)
  // AUD-7 (R5): второй и следующие классы дают только владения из таблицы мультикласса
  getCharClassPairs(char).forEach(function(pair, pi) {
    var ca = pi > 0 ? edData(char).MULTICLASS_PROFICIENCIES[pair.cls] : edData(char).CLASS_ARMOR_PROFS[pair.cls];
    if (ca) {
      (ca.armor  || []).forEach(function(t){ addArmor(t,  "class"); });
      (ca.weapon || []).forEach(function(t){ addWeapon(t, "class"); });
    }
    if (pair.sub && edData(char).SUBCLASS_ARMOR[pair.cls] && edData(char).SUBCLASS_ARMOR[pair.cls][pair.sub]) {
      var sa = edData(char).SUBCLASS_ARMOR[pair.cls][pair.sub];
      (sa.armor  || []).forEach(function(t){ addArmor(t,  "subclass"); });
      (sa.weapon || []).forEach(function(t){ addWeapon(t, "subclass"); });
    }
  });
  // Черты (FIN-1): effects type:"armor" — Знаток лёгких/средних/тяжёлых доспехов.
  // Без этого владение от черты стиралось бы при каждом пересчёте из источников.
  // E24-3: справочник по редакции (2024 — FEATS_2024) с фолбэком на 2014; type:"weapon" —
  // «Владение воинским оружием» 2024.
  if (Array.isArray(char.feats) && typeof FEATS_DATA !== "undefined") {
    var featDefs = (typeof edData === "function") ? edData(char).FEATS_DATA : FEATS_DATA;
    char.feats.forEach(function(f) {
      var def = f && featDefs.find(function(d){ return d.id === f.id; });
      if (!def && featDefs !== FEATS_DATA) def = f && FEATS_DATA.find(function(d){ return d.id === f.id; });
      ((def && def.effects) || []).forEach(function(eff) {
        if (eff.type === "armor") addArmor(eff.value, "feat");
        else if (eff.type === "weapon") addWeapon(eff.value, "feat");
      });
    });
  }
  // Custom
  (p.armorCustom  || []).forEach(function(t){ addArmor(t,  "custom"); });
  (p.weaponCustom || []).forEach(function(t){ addWeapon(t, "custom"); });

  p.armorSources  = ar;
  p.weaponSources = wp;
  p.armor  = Object.keys(ar).filter(function(k){ return ar[k].length > 0; });
  p.weapon = Object.keys(wp).filter(function(k){ return wp[k].length > 0; });

  // Конкретные оружия
  var specs = [];
  var seen = {};
  function addSpec(name, source) {
    if (!name || seen[name]) return;
    seen[name] = true;
    specs.push({ name: name, source: source });
  }
  if (char.race && char.edition !== "2024" && typeof edData === "function" && edData(char).RACE_WEAPONS_SPECIFIC[char.race]) {
    edData(char).RACE_WEAPONS_SPECIFIC[char.race].forEach(function(n){ addSpec(n, "race"); });
  }
  // FIN-2: конкретные владения классов (скимитар друида, короткий меч монаха…)
  getCharClassPairs(char).forEach(function(pair, pi) {
    var list = pi > 0 ? (edData(char).MULTICLASS_PROFICIENCIES[pair.cls] || {}).specific
      : edData(char).CLASS_WEAPONS_SPECIFIC[pair.cls];
    (list || []).forEach(function(n){ addSpec(n, "class"); });
  });
  // Custom specifics — сохранены в самом массиве
  (p.specificWeapons || []).forEach(function(w){
    if (w && w.source === "custom") addSpec(w.name, "custom");
  });
  p.specificWeapons = specs;
}
