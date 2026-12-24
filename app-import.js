// ============================================================
// app-import.js — импорт персонажа из Long Story Short и Foundry VTT (ИМП-1, ИМП-2).
// Лениво, вместе с import-data.js (ensureImport). Читатели impReadLss / impReadFoundry
// приводят чужой файл к общему виду, impBuildChar собирает из него персонажа приложения.
// importForeignChar(parsed, kind) → { char, from, moved: [...], check: [...] }
// ============================================================

var IMP_STATS = ["str", "dex", "con", "int", "wis", "cha"];
var IMP_STAT_RU = { str: "СИЛ", dex: "ЛОВ", con: "ТЕЛ", int: "ИНТ", wis: "МУД", cha: "ХАР" };
var IMP_SKILLS = { acrobatics: "Акробатика", arcana: "Магия", athletics: "Атлетика", perception: "Внимательность", survival: "Выживание",
  performance: "Выступление", intimidation: "Запугивание", history: "История", "sleight of hand": "Ловкость рук", medicine: "Медицина",
  deception: "Обман", nature: "Природа", insight: "Проницательность", investigation: "Анализ", religion: "Религия", stealth: "Скрытность",
  persuasion: "Убеждение", "animal handling": "Уход за\u00a0животными" };
var IMP_SKILLS_FVTT = { acr: "acrobatics", ani: "animal handling", arc: "arcana", ath: "athletics", dec: "deception", his: "history", ins: "insight",
  itm: "intimidation", inv: "investigation", med: "medicine", nat: "nature", prc: "perception", prf: "performance", per: "persuasion",
  rel: "religion", slt: "sleight of hand", ste: "stealth", sur: "survival" };
var IMP_SIZES = { tiny: "Крошечный", small: "Маленький", sm: "Маленький", medium: "Средний", med: "Средний", large: "Большой", lg: "Большой", huge: "Огромный" };
var IMP_TEXT_MAX = 20000;

// ── Мелочи ──────────────────────────────────────────────────
function impNorm(s) { return String(s == null ? "" : s).toLowerCase().replace(/ё/g, "е").replace(/['’]/g, "").replace(/[^a-zа-я0-9]+/g, " ").trim(); }
function impKey(s) { return impNorm(s).replace(/ /g, ""); }
function impStr(v, max) { return (v == null || typeof v === "object" ? "" : String(v)).replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max || 200); }
function impVal(o) { return o && typeof o === "object" && !Array.isArray(o) ? o.value : o; }
function impInt(v, def) { var n = parseInt(impVal(v), 10); return isFinite(n) ? n : def; }
function impObj(o) { return o && typeof o === "object" ? o : {}; }
function impList(o) { return Array.isArray(o) ? o : (o && typeof o === "object" ? Object.keys(o).map(function(k) { return o[k]; }) : []); }
// Число или простая формула LSS: «10+[DEX]», «15». Кости и неизвестное → null.
function impFormula(v, stats, prof) {
  if (typeof v === "number") return isFinite(v) ? v : null;
  var s = String(v == null ? "" : v).toLowerCase().replace(/\s+/g, "").replace(/,/g, ".");
  if (!s) return null;
  s = s.replace(/\[(str|dex|con|int|wis|cha)\]/g, function(m, k) { return String(getMod(stats[k] || 10)); }).replace(/\[prof\]/g, String(prof || 0));
  s = s.replace(/\+-|-\+/g, "-").replace(/--/g, "+");
  if (!/^[+-]?\d+(\.\d+)?([+-]\d+(\.\d+)?)*$/.test(s)) return null;
  return (s.match(/[+-]?\d+(\.\d+)?/g) || []).reduce(function(a, x) { return a + parseFloat(x); }, 0);
}
function impHtmlText(h) {
  return String(h == null ? "" : h).replace(/<br\s*\/?>|<\/(p|div|li|h\d|tr)>/gi, "\n").replace(/<li[^>]*>/gi, "- ").replace(/<[^>]*>/g, "")
    .replace(/@UUID\[[^\]]*\]\{([^}]*)\}/g, "$1").replace(/&nbsp;/g, " ").replace(/&lt;/g, "‹").replace(/&gt;/g, "›").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&amp;/g, "&")
    .replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
// Документ редактора LSS (Tiptap) → простой текст; счётчики подставляются строкой
function impDocText(node, resources, depth) {
  if (!node || typeof node !== "object" || (depth || 0) > 40) return "";
  if (typeof node.text === "string") return node.text;
  if (node.type === "hardBreak") return "\n";
  if (node.type === "resource") {
    var r = resources[impObj(node.attrs).id];
    return r && typeof r === "object" ? impStr(r.name) + ": " + impInt(r.current, 0) + "/" + impInt(r.max, 0) : "";
  }
  var kids = (Array.isArray(node.content) ? node.content : []).map(function(n) { return impDocText(n, resources, (depth || 0) + 1); });
  if (node.type === "paragraph" || node.type === "heading") return kids.join("");
  if (node.type === "listItem" || node.type === "taskItem") return "- " + kids.join("\n");
  return kids.join("\n");
}

// ── Поиск названий в таблицах приложения ────────────────────
// Строки «английское|2014|2024»; слова сравниваются без учёта порядка: «Elf (High)» = «High Elf»
function impTokens(s) { return impNorm(s).split(" ").filter(Boolean); }
function impFindIn(text, rows, names, ed) {
  var want = impTokens(text), key = want.slice().sort().join(" "), col = ed === "2024" ? 2 : 1, best = null, bestN = 0;
  if (!want.length) return null;
  var cands = names.map(function(n) { return [n, n]; }).concat(rows.map(function(r) { var p = r.split("|"); return [p[0], p[col] || ""]; }));
  for (var i = 0; i < cands.length; i++) {
    if (cands[i][1] && names.indexOf(cands[i][1]) >= 0 && impTokens(cands[i][0]).sort().join(" ") === key) return { name: cands[i][1], exact: true };
  }
  cands.forEach(function(c) {
    if (!c[1] || names.indexOf(c[1]) < 0) return;
    var t = impTokens(c[0]);
    if (t.length >= bestN && t.length && t.every(function(x) { return want.indexOf(x) >= 0; })) { best = c[1]; bestN = t.length; }
  });
  return best ? { name: best, exact: false } : null;
}
var IMP_SUB_SKIP = { "путь": 1, "коллегия": 1, "домен": 1, "клятва": 1, "круг": 1, "школа": 1, "договор": 1, "покровитель": 1, "с": 1,
  way: 1, of: 1, the: 1, college: 1, domain: 1, oath: 1, circle: 1, school: 1, patron: 1, path: 1, warrior: 1, "tradition": 1 };
function impSubclass(text, cls, ed) {
  var list = edData({ edition: ed }).SUBCLASSES[cls] || [];
  if (!impNorm(text)) return "";
  var exact = list.find(function(n) { return impNorm(n) === impNorm(text); });
  if (exact) return exact;
  var stem = function(s) { return impTokens(s).filter(function(t) { return !IMP_SUB_SKIP[t]; }).map(function(t) { return t.slice(0, 5); }); };
  var want = stem(text), col = ed === "2024" ? 2 : 1, hit = "";
  if (!want.length) return "";
  var same = want.slice().sort().join(" ");
  IMPORT_SUBCLASSES.forEach(function(r) {
    var p = r.split("|");
    if (!hit && p[col] && list.indexOf(p[col]) >= 0 && stem(p[0]).sort().join(" ") === same) hit = p[col];
  });
  if (hit) return hit;
  var near = list.filter(function(n) {
    var t = stem(n), a = t.length <= want.length ? t : want, b = a === t ? want : t;
    return a.length && a.every(function(x) { return b.indexOf(x) >= 0; });
  });
  return near.length === 1 ? near[0] : "";
}
// «Воин 6 / Плут 1 (Мастер боевых искусств)» → [{class, level}]
function impParseClasses(text, total) {
  var toks = impNorm(text).split(" "), out = [];
  var known = {};
  Object.keys(IMPORT_CLASSES).forEach(function(k) { known[impNorm(k)] = IMPORT_CLASSES[k]; known[impNorm(IMPORT_CLASSES[k])] = IMPORT_CLASSES[k]; });
  toks.forEach(function(t, i) {
    var cls = Object.prototype.hasOwnProperty.call(known, t) ? known[t] : "";
    if (!cls || out.some(function(c) { return c.class === cls; })) return;
    var n = /^\d{1,2}$/.test(toks[i + 1] || "") ? parseInt(toks[i + 1], 10) : 0;
    out.push({ class: cls, level: n });
  });
  if (!out.length) return out;
  if (out.length === 1) { out[0].level = total; return out; }
  var sum = out.reduce(function(s, c) { return s + c.level; }, 0), blank = out.filter(function(c) { return !c.level; });
  if (blank.length) {
    blank.forEach(function(c) { c.level = 1; sum++; });
    if (total > sum) blank[0].level += total - sum;
  } else if (total > sum) out[0].level += total - sum;
  return out;
}

// ── Заклинания ──────────────────────────────────────────────
var _impSpellIdx = null;
function _impSpells() {
  if (_impSpellIdx) return _impSpellIdx;
  var ix = { id: {}, en: {}, ru: {}, base: {} };
  SPELLS_BASE.forEach(function(s) { ix.base[s.id] = s; });
  IMPORT_SPELLS.forEach(function(line) {
    var p = line.split("|"), row = { "2014": +p[1] || 0, "2024": +p[2] || 0 };
    ix.en[impNorm(p[0])] = row;
    // названия без имени волшебника — как в SRD: «Tiny Hut», «Acid Arrow»
    var bare = p[0].replace(/^[A-Z][a-z]+'s /, "");
    if (bare !== p[0] && !ix.en[impNorm(bare)]) ix.en[impNorm(bare)] = row;
    if (p[3]) ix.id[p[3].length === 6 ? "65d3c1" + p[3].slice(0, 2) + "f3d820fa1add" + p[3].slice(2) : p[3]] = row;
    if (p[4]) ix.id[p[4].length === 6 ? "698197" + p[4].slice(0, 2) + "a5dc6923c702" + p[4].slice(2) : p[4]] = row;
    [p[5], p[6]].forEach(function(ru) { if (ru) (ix.ru[impNorm(ru)] = ix.ru[impNorm(ru)] || []).push(row); });
  });
  ["Arcane Hand|Bigby's Hand", "Arcane Sword|Mordenkainen's Sword", "Arcanist's Magic Aura|Nystul's Magic Aura"].forEach(function(l) {
    var p = l.split("|"); ix.en[impNorm(p[0])] = ix.en[impNorm(p[1])];
  });
  return _impSpellIdx = ix;
}
// ref: id/слаг LSS или название («Лечение ран [Cure Wounds]»); level — круг, если известен
function impFindSpell(ref, level, ed) {
  var ix = _impSpells(), s = String(ref == null ? "" : ref).trim();
  if (!s) return null;
  var pick = function(row) { var id = row && (row[ed] || row["2014"] || row["2024"]); return id ? ix.base[id] : null; };
  var fits = function(sp) { return sp && (level == null || sp.level === level); };
  if (Object.prototype.hasOwnProperty.call(ix.id, s)) return pick(ix.id[s]);
  var br = s.match(/[\[(]([^\])]*[A-Za-z][^\])]*)[\])]/), ru = s.replace(/\s*[\[(].*$/, "");
  var ens = [br ? br[1] : "", s, ru].map(impNorm);
  for (var i = 0; i < ens.length; i++) {
    if (ens[i] && Object.prototype.hasOwnProperty.call(ix.en, ens[i]) && fits(pick(ix.en[ens[i]]))) return pick(ix.en[ens[i]]);
  }
  var n = impNorm(ru), src = ed === "2024" ? "PH24" : "PH14";
  if (!n) return null;
  var db = (typeof SPELL_DATABASE !== "undefined" && Array.isArray(SPELL_DATABASE)) ? SPELL_DATABASE : SPELLS_BASE;
  var same = db.filter(function(x) { return x && impNorm(x.name) === n && fits(x); });
  if (same.length) return same.find(function(x) { return x.source === src; }) || same[0];
  var al = Object.prototype.hasOwnProperty.call(ix.ru, n) ? ix.ru[n].map(pick).filter(fits) : [];
  return al[0] || null;
}

// ── Предметы ────────────────────────────────────────────────
function impBareName(s) { return impNorm(String(s).replace(/\([^)]*\)/g, " ")); }
function impArmorId(name) {
  var key = impKey(name), n = impBareName(name);
  if (Object.prototype.hasOwnProperty.call(IMPORT_ARMOR, key)) return IMPORT_ARMOR[key];
  var p = ARMOR_PRESETS.find(function(a) {
    return a.id !== "none" && [a.name].concat(a.aliases || []).some(function(x) { return impNorm(x) === n; });
  });
  return p ? p.id : "";
}
function impWeaponPreset(name, base) {
  var nm = [base, impKey(base), impKey(name)].map(function(k) { return k && Object.prototype.hasOwnProperty.call(IMPORT_WEAPONS, k) ? IMPORT_WEAPONS[k] : ""; }).filter(Boolean)[0];
  var n = nm ? impNorm(nm) : impBareName(name);
  return WEAPON_PRESETS.find(function(w) { return [w.name].concat(w.aliases || []).some(function(x) { return impNorm(x) === n; }); }) || null;
}
// Строка снаряжения → запись Сумки. it: {name, qty, desc, weight, worn, kind, base, acBonus, attuned}
function impPlaceItem(c, it) {
  var name = impStr(it.name, 120), qty = Math.max(1, Math.min(9999, impInt(it.qty, 1)));
  if (!name) return;
  var put = function(cat, o) {
    var same = c.inventory[cat].find(function(x) { return x.name === o.name && !x.armorBase; });
    if (same && !o.armorBase) { same.qty = (same.qty || 1) + o.qty; return; }
    c.inventory[cat].push(o);
  };
  var rec = function(o) {
    var r = { name: o.name || name, qty: qty, weight: o.weight != null ? o.weight : (it.weight || 0), location: o.location || (it.worn ? "worn" : "backpack"), desc: it.desc || o.desc || "" };
    if (o.slots != null) r.slots = o.slots;
    if (o.attunable || it.attuned) { r.attunable = true; if (it.attuned) r.attuned = true; }
    return r;
  };
  var aid = it.kind === "weapon" ? "" : impArmorId(it.base) || impArmorId(name), r;
  if (aid) {
    r = rec({ location: it.worn ? "worn" : "backpack", name: /[a-z]/i.test(name) && Object.prototype.hasOwnProperty.call(IMPORT_ARMOR, impKey(name)) ? ARMOR_PRESETS.find(function(a) { return a.id === aid; }).name : name });
    r.armorBase = aid;
    if (it.acBonus) r.acBonus = it.acBonus;
    put("armor", r);
    return r;
  }
  if (it.base === "shield" || /^(щит|shield)$/.test(impBareName(name))) {
    r = rec({ name: impBareName(name) === "shield" ? "Щит" : name, weight: 6, location: it.worn ? "wielded" : "backpack" });
    r.armorBase = "shield";
    if (it.acBonus) r.acBonus = it.acBonus;
    put("armor", r);
    return r;
  }
  var w = it.kind && it.kind !== "weapon" ? null : impWeaponPreset(name, it.base);
  if (w || it.kind === "weapon") {
    put("weapon", rec({ name: w && impKey(name) in IMPORT_WEAPONS ? w.name : name, weight: w ? w.weight || 0 : it.weight || 0,
      location: it.worn ? (c.inventory.weapon.length ? "belt" : "wielded") : "backpack",
      desc: w ? (w.damage ? w.damage + " " + w.type + ". " : "") + (w.notes || "") : "" }));
    return;
  }
  var mi = (window.MAGIC_ITEMS || []).find(function(m) { return impNorm(m.name) === impNorm(name) || (m.nameEn && impNorm(m.nameEn) === impNorm(name)); });
  if (mi) {
    put(c.inventory[mi.type] ? mi.type : "other", r = rec({ name: mi.name, weight: mi.weight || 0, attunable: !!mi.attune, desc: mi.desc }));
    if (mi.effects) r.effects = JSON.parse(JSON.stringify(mi.effects));
    return;
  }
  var gk = impKey(String(name).replace(/\([^)]*\)/g, "")), gn = Object.prototype.hasOwnProperty.call(IMPORT_GEAR, gk) ? IMPORT_GEAR[gk] : "";
  var g = (window.GEAR_CATALOG || []).find(function(x) { return gn ? x.name === gn : impBareName(x.name) === impBareName(name); });
  if (g) {
    put(c.inventory[g.cat] ? g.cat : "other", rec({ name: gn ? g.name.replace(/\s*\((20|50)\)$/, "") : name, weight: gn && /\((20|50)\)$/.test(g.name) ? 0 : g.weight || 0, slots: g.slots, desc: g.desc }));
    return;
  }
  var tn = it.kind === "tool" && Object.prototype.hasOwnProperty.call(IMPORT_TOOLS, it.base) ? IMPORT_TOOLS[it.base] : "";
  put(it.kind === "tool" || findToolInCatalog(name) ? "tool" : "other", rec(tn ? { name: tn } : {}));
}
// Блок «Снаряжение» LSS: строка — предмет; перечисление через запятую делится
function impSplitItems(text) {
  var items = [], long = [];
  String(text || "").split("\n").forEach(function(line) {
    line = line.replace(/^[\s\-–—•*·]+/, "").replace(/[\s.;]+$/, "").trim();
    if (!line) return;
    var parts = line.split(/,(?![^(]*\))\s*/).map(function(s) { return s.trim(); }).filter(Boolean);
    if (parts.length < 2 || parts.some(function(p) { return p.length > 60; })) parts = [line];
    parts.forEach(function(p) {
      if (p.length > 80) { long.push(p); return; }
      var qty = 1, m = p.match(/^(\d{1,4})\s*(?:[xх×]\s*)?(?=[^\d\s])/i);
      if (m && !/^\d+\s*(-|зм|см|мм|пм|эм|фт|фут|фунт|дней|дня|день|gp|sp|cp|ft|feet|foot|lb|days?\b)/i.test(p)) { qty = parseInt(m[1], 10); p = p.slice(m[0].length).trim(); }
      else if ((m = p.match(/\s*(?:\((\d{1,4})\s*(?:шт\.?)?\)|[xх×]\s*(\d{1,4}))$/i))) { qty = parseInt(m[1] || m[2], 10); p = p.slice(0, m.index).trim(); }
      if (p) items.push({ name: p, qty: qty });
    });
  });
  return { items: items, long: long };
}
// w: {name, base, damage, dmgBonus, type, ability, prof, magic, notes}
function impWeaponEntry(w) {
  var p = impWeaponPreset(w.name, w.base), stat = IMP_STATS.indexOf(w.ability) >= 0 ? w.ability : (p ? p.stat : "str");
  var name = impStr(w.name, 80);
  if (p && impKey(name) in IMPORT_WEAPONS) name = p.name;
  var plus = name.match(/\+\s*([1-3])\b/), notes = [p ? p.notes : "", impStr(w.notes, 400)].filter(function(x) { return x && x !== "—"; }).join(". ");
  var e = { name: name, stat: stat, statName: IMP_STAT_RU[stat], magicBonus: w.magic || (plus ? parseInt(plus[1], 10) : 0),
    damage: w.damage || (p ? p.damage : "1к4"), type: w.type || (p ? p.type : ""), range: p ? p.range : "Ближний", notes: notes, proficient: !!w.prof };
  if (p) { e.category = p.category; e.kind = p.kind; e.weight = p.weight; e.cost = p.cost; }
  return e;
}
function impDice(text) {
  var m = String(text || "").match(/(\d{0,2})\s*[кkдd]\s*(\d{1,3})/i);
  return m ? (m[1] || "1") + "к" + m[2] : "";
}
function impDmgType(text) {
  var t = impNorm(text), hit = "";
  Object.keys(IMPORT_DMG).forEach(function(k) { if (!hit && (t.indexOf(k) >= 0 || t.indexOf(impNorm(IMPORT_DMG[k]).slice(0, 5)) >= 0)) hit = IMPORT_DMG[k]; });
  return hit;
}
function impAlignment(text) {
  var t = impNorm(text);
  if (!t) return "";
  var law = /закон|порядоч|lawful|\blg\b|\bln\b|\ble\b/.test(t) ? 0 : /хаот|chaotic|caotic|\bcg\b|\bcn\b|\bce\b/.test(t) ? 2 : 1;
  var good = /добр|good|\b[lnc]g\b/.test(t) ? 0 : /(^|\s)зл|evil|\b[lnc]e\b/.test(t) ? 2 : 1;
  if (law === 1 && good === 1 && !/нейтр|neutral|\bn\b/.test(t)) return "";
  return [["Законно-доброе", "Законно-нейтральное", "Законно-злое"], ["Нейтрально-доброе", "Истинно-нейтральное", "Нейтрально-злое"],
    ["Хаотично-доброе", "Хаотично-нейтральное", "Хаотично-злое"]][law][good];
}

// ── Общий вид файла ─────────────────────────────────────────
function _impBlank(from) {
  return { from: from, name: "", edition: "2014", classes: [], level: 1, race: [], background: "", alignment: "", exp: 0, size: "", stats: {}, saves: {}, skills: {},
    hp: { max: null, extra: 0, cur: null, temp: 0 }, ac: null, shield: false, speed: 0, hdLeft: null, hdSpentBy: null, death: [0, 0], exhaustion: 0, conditions: [], inspiration: false,
    coins: {}, castStat: "", slotsUsed: {}, slotsLeft: {}, spells: [], weapons: [], items: [], languages: [], tools: [], armorProf: [], weaponProf: [],
    sections: {}, entries: [], check: [] };
}

// ── Long Story Short ────────────────────────────────────────
function impReadLss(file) {
  var d = file.data;
  if (typeof d === "string") d = JSON.parse(d);
  if (!d || typeof d !== "object") d = file;
  if (!d.info || !d.stats) throw new Error("LSS: нет блоков info и\u00a0stats");
  var o = _impBlank("Long Story Short"), info = d.info, vit = impObj(d.vitality), res = impObj(d.resources), text = {};
  Object.keys(impObj(d.text)).forEach(function(k) {
    var v = impVal(d.text[k]);
    text[k] = (typeof v === "string" ? impHtmlText(v) : impDocText(impObj(v).data, res)).replace(/\n{3,}/g, "\n\n").trim().slice(0, IMP_TEXT_MAX);
  });
  o.name = impStr(impVal(d.name), 100);
  // без поля edition файл старый — до появления правил 2024
  o.edition = String(file.edition || d.edition) === "2024" ? "2024" : "2014";
  o.level = Math.max(1, Math.min(20, impInt(info.level, 1)));
  var clsText = impStr(impVal(info.charClass)), subText = impStr(impVal(info.charSubclass));
  o.classText = [clsText, subText].filter(Boolean).join(", ");
  o.classes = impParseClasses(clsText, o.level);
  if (!o.classes.length) o.classes = impParseClasses(impObj(info.charClass).id, o.level);
  var paren = clsText.match(/\(([^)]+)\)/);
  o.subTexts = [subText, impObj(info.charSubclass).id, paren ? paren[1] : ""].filter(Boolean);
  o.race = [impObj(info.subrace).value, impVal(info.race), impObj(info.subrace).id, impObj(info.race).id].map(function(x) { return impStr(x); }).filter(Boolean);
  o.background = impStr(impVal(info.background));
  o.bgId = impStr(impObj(info.background).id);
  o.alignment = impStr(impVal(info.alignment));
  o.exp = impInt(info.experience, 0);
  o.size = IMP_SIZES[impVal(info.size)] || "";

  // Бонусы: прибавки к характеристикам и хитам переносим, остальное — в список проверки
  var add = {}, lost = [], offEff = {};
  impList(d.effects).forEach(function(e) { if (e && e.disabled) offEff[e.id] = 1; });
  var all = impList(d.bonuses);
  IMP_STATS.forEach(function(k) { all = all.concat(impList(impObj(d.stats[k]).bonuses)); });
  all.forEach(function(b) {
    if (!b || b.disabled || !b.target || (impObj(b.source).kind === "effect" && offEff[impObj(b.source).refId])) return;
    var plain = (!b.mode || b.mode === "add") && b.kind !== "override" && typeof b.value === "number" && !b.conditional;
    // прибавку от предмета к характеристике даёт сам предмет — в базу её не вписываем
    var own = !/^(item|attunement|effect|spell|condition)$/.test(impObj(b.source).kind || "");
    if (plain && (b.target === "ac" || (own && /^(stat\.\w+\.score|hp\.max)$/.test(b.target)))) { add[b.target] = (add[b.target] || 0) + b.value; return; }
    lost.push(impStr(b.label || b.target, 60) + (typeof b.value === "number" ? " (" + impStr(b.target, 30) + " " + (b.value >= 0 ? "+" : "") + b.value + ")" : ""));
  });
  if (lost.length) o.check.push("Бонусы LSS действуют только там — добавьте эффекты предметам: " + lost.slice(0, 12).join("; "));
  IMP_STATS.forEach(function(k) {
    o.stats[k] = impInt(impObj(d.stats[k]).score, 10) + (add["stat." + k + ".score"] || 0);
    o.saves[k] = Number(impObj(impObj(d.saves)[k]).isProf) > 0;
  });
  var manual = [];
  Object.keys(IMP_SKILLS).forEach(function(k) {
    var s = impObj(impObj(d.skills)[k]);
    o.skills[k] = Math.max(0, Math.min(2, Number(s.isProf) || 0));
    if (s.customModifier || s.bonusExpr) manual.push(IMP_SKILLS[k]);
  });
  if (manual.length) o.check.push("Свои модификаторы навыков не\u00a0перенесены: " + manual.join(", "));

  var hpMax = impInt(vit["hp-max"], 0);
  if (hpMax > 0) o.hp.max = hpMax + impInt(vit["hp-max-bonus"], 0) + (add["hp.max"] || 0);
  o.hp.cur = vit["hp-current"] ? impInt(vit["hp-current"], null) : null;
  o.hp.temp = impInt(vit["hp-temp"], 0);
  if (vit["hp-dice-current"]) o.hdLeft = impInt(vit["hp-dice-current"], null);
  var multi = impObj(vit["hp-dice-multi"]);
  Object.keys(multi).forEach(function(k) {
    var die = parseInt(String(k).replace(/\D/g, ""), 10), m = impObj(multi[k]);
    if (die && m.max != null && m.current != null) { o.hdSpentBy = o.hdSpentBy || {}; o.hdSpentBy[die] = Math.max(0, impInt(m.max, 0) - impInt(m.current, 0)); }
  });
  var pb = impInt(d.proficiencyCustom, 0) || impInt(d.proficiency, 2), acRaw = impVal(vit.ac), ac = impFormula(acRaw, o.stats, pb);
  o.shield = !!impVal(vit.shield);
  if (ac != null) {
    var sh = o.shield ? impFormula(impObj(vit.shield).mod, o.stats, pb) : 0;
    o.ac = ac + (sh == null ? 2 : sh) + (add.ac || 0);
  } else if (acRaw) o.check.push("Формула КД не\u00a0распознана: " + impStr(acRaw, 60));
  o.speed = impFormula(impVal(vit.speed), o.stats, pb) || impInt(vit.speed, 0);
  o.death = [impInt(vit.deathSuccesses, 0), impInt(vit.deathFails, 0)];
  o.exhaustion = impInt(d.exhaustion, 0);
  o.conditions = impList(d.conditions).map(function(x) { return typeof x === "string" ? x : impObj(x).id; });
  o.inspiration = !!d.inspiration;
  ["cp", "sp", "ep", "gp", "pp"].forEach(function(k) { o.coins[k] = impInt(impObj(d.coins)[k], 0); });

  o.castStat = impStr(impObj(impObj(d.spellsInfo).base).code);
  for (var i = 1; i <= 9; i++) {
    o.slotsUsed[i] = impInt(impObj(impObj(d.spells)["slots-" + i]).filled, 0);
    var ps = impObj(impObj(d.spellsPact)["slots-" + i]);
    if (impInt(ps.value, 0) > 0) o.pactUsed = impInt(ps.filled, 0);
  }
  var book = impObj(file.spells), has = {};
  ["prepared", "book", "granted", "slotless"].forEach(function(list) {
    impList(book[list]).forEach(function(x) {
      var ref = typeof x === "string" ? x : impStr(impObj(x).id || impObj(x).name);
      if (!ref) return;
      var known = has[ref];
      if (known) { known.prepared = known.prepared || list === "prepared"; return; }
      o.spells.push(has[ref] = { ref: ref, prepared: list === "prepared" });
    });
  });
  for (i = 0; i <= 9; i++) {
    (text["spells-level-" + i] || "").split("\n").forEach(function(l) {
      l = impStr(l.replace(/^[\s\-–—•*·\d.)]+/, ""), 120);
      if (l) o.spells.push({ ref: l, level: i, fromText: true });
    });
    delete text["spells-level-" + i];
  }

  impList(d.weaponsList).forEach(function(w) {
    var name = impStr(impVal(impObj(w).name), 80);
    if (!name) return;
    var dmg = String(impVal(w.dmg) || ""), flat = impInt(w.modBonus, 0) || impInt(w.modCustom, 0), note = impStr(impVal(w.notes), 4000);
    if (flat && !(flat >= 1 && flat <= 3)) o.check.push("Оружие «" + name + "»: бонус атаки " + (flat > 0 ? "+" : "") + flat + " добавьте вручную");
    if (/[+]\s*\d+/.test(dmg)) o.check.push("Оружие «" + name + "»: проверьте урон — в\u00a0LSS «" + impStr(dmg, 60) + "»");
    o.weapons.push({ name: name, damage: impDice(dmg), type: impDmgType(impVal(w.dmgType) || dmg), ability: w.ability, prof: w.isProf !== false,
      magic: flat >= 1 && flat <= 3 ? flat : 0, notes: note.length <= 200 ? note : "Описание — в\u00a0«Записях»" });
    if (note.length > 200) o.entries.push({ title: name, body: String(impVal(w.notes)) });
  });
  var eq = impSplitItems([text.equipment, text.items].filter(Boolean).join("\n"));
  o.items = eq.items.map(function(x) { x.worn = !!impArmorId(x.name) || /^щит$/i.test(x.name); return x; });
  if (eq.long.length) { o.entries.push({ title: "Снаряжение", body: eq.long.join("\n") }); o.check.push("Длинные строки снаряжения — в\u00a0записи «Снаряжение»"); }
  delete text.equipment; delete text.items;
  impList(d.attunementsList).forEach(function(a) {
    var n = impStr(impVal(a), 100);
    if (!n) return;
    var it = o.items.find(function(x) { return impNorm(x.name) === impNorm(n); });
    if (!it) o.items.push(it = { name: n, qty: 1, worn: true });
    it.attuned = !!a.checked; it.attunable = true;
  });

  var prof = impObj(d.prof), on = function(k) { return !!impVal(prof[k]); };
  ["light", "medium", "heavy"].forEach(function(k) { if (on("armor-" + k)) o.armorProf.push(k); });
  if (on("armor-label")) o.armorProf.push("shield");
  ["simple", "martial"].forEach(function(k) { if (on("weapon-" + k)) o.weaponProf.push(k); });
  (text.prof || "").split("\n").forEach(function(l) {
    var n = impNorm(l);
    if (/^язык|^languages?/.test(n)) o.languages = o.languages.concat(l.replace(/^[^:]*:/, "").split(/[,;.]/));
    else if (/инструмент|набор|принадлежност|^tools?/.test(n)) o.tools = o.tools.concat(l.replace(/^[^:]*:/, "").replace(/\([^)]*\)/g, "").split(/[,;.]/));
  });

  var sub = impObj(d.subInfo), look = [["age", "Возраст"], ["height", "Рост"], ["weight", "Вес"], ["eyes", "Глаза"], ["skin", "Кожа"], ["hair", "Волосы"]].map(function(p) {
    var v = impStr(impVal(sub[p[0]])); return v ? p[1] + ": " + v : "";
  }).filter(Boolean).join("\n");
  var S = o.sections;
  S.appearance = [look, text.appearance].filter(Boolean).join("\n\n");
  S.personality = text.personality; S.ideals = text.ideals; S.bonds = text.bonds; S.flaws = text.flaws; S.backstory = text.background;
  S.features = [text.traits, text.features, text.feats, text.attacks].filter(Boolean).join("\n\n");
  S.magicItems = text.attunement;
  ["appearance", "personality", "ideals", "bonds", "flaws", "background", "traits", "features", "feats", "attacks", "attunement"].forEach(function(k) { delete text[k]; });
  var titles = { quests: "Задания", allies: "Союзники и\u00a0организации", prof: "Владения и\u00a0языки", weapons: "Оружие" };
  Object.keys(text).forEach(function(k) {
    if (!text[k]) return;
    var first = text[k].split("\n")[0].replace(/:$/, "");
    o.entries.push({ type: k === "quests" ? "quest" : "free", title: titles[k] || (first.length <= 60 ? first : "Заметка"), body: text[k] });
  });
  var counters = Object.keys(res).map(function(k) { return res[k]; }).filter(function(r) { return r && r.name; });
  if (counters.length) {
    o.entries.push({ title: "Счётчики из\u00a0LSS", body: counters.map(function(r) {
      return "- " + impStr(r.name) + ": " + impInt(r.current, 0) + "/" + impInt(r.max, 0) + (r.isShortRest ? " · короткий отдых" : r.isLongRest ? " · долгий отдых" : "") + (r.notes ? "\n" + String(r.notes) : "");
    }).join("\n") });
    o.check.push("Счётчики LSS — в\u00a0записи «Счётчики из\u00a0LSS»; ресурсы класса лист считает сам");
  }
  if (impStr(impVal(info.playerName))) o.entries.push({ title: "Игрок", body: impStr(impVal(info.playerName)) });
  if (d.avatar) o.check.push("Портрет хранится на\u00a0сайте LSS — загрузите картинку сами");
  o.check.push("Черты в\u00a0LSS записаны текстом — выберите их на\u00a0листе, если они были");
  return o;
}

// ── Foundry VTT, система dnd5e (версии 1.x–5.x) ─────────────
function impReadFoundry(file) {
  var s = file.system || file.data, o = _impBlank("Foundry VTT"), items = impList(file.items);
  if (!s || !s.abilities) throw new Error("Foundry: нет блока abilities");
  var sys = function(i) { return impObj(i.system || i.data); };
  var of = function(t) { return items.filter(function(i) { return i && i.type === t; }); };
  var at = impObj(s.attributes), det = impObj(s.details), tr = impObj(s.traits);
  var srcText = function(i) { var x = sys(i).source; return typeof x === "string" ? x : impObj(x).rules + " " + impObj(x).book; };
  o.name = impStr(file.name, 100);
  o.edition = of("class").some(function(i) { return /2024/.test(srcText(i)); }) ? "2024" : "2014";
  // Класс узнаём по identifier, иначе по названию
  of("class").forEach(function(i) {
    var y = sys(i), lv = Math.max(1, Math.min(20, impInt(y.levels, 1)));
    var p = impParseClasses(y.identifier, lv)[0] || impParseClasses(i.name, lv)[0];
    o.classText = [o.classText, impStr(i.name) + " " + lv].filter(Boolean).join(" / ");
    var subs = of("subclass").filter(function(x) { return sys(x).classIdentifier === y.identifier; });
    if (!p) { o.check.push("Класс «" + impStr(i.name) + "» " + lv + " ур. не\u00a0найден в\u00a0приложении"); return; }
    p.first = i._id === det.originalClass;
    p.subText = subs.length ? [subs[0].name, sys(subs[0]).identifier] : [y.subclass];
    var die = parseInt(String(y.hitDice || impObj(y.hd).denomination || "").replace(/\D/g, ""), 10) || 0;
    var spent = impInt(y.hitDiceUsed, 0) || impInt(impObj(y.hd).spent, 0);
    if (die) { o.hdSpentBy = o.hdSpentBy || {}; o.hdSpentBy[die] = (o.hdSpentBy[die] || 0) + spent; }
    // Хиты по уровням: «max», «avg» или выпавшее число; пропуски — среднее
    var adv = impList(y.advancement).find(function(a) { return a && a.type === "HitPoints"; }), v = impObj(adv && adv.value);
    Object.keys(v).forEach(function(l) { if (typeof v[l] === "number" && +l <= lv && die) o.hp.extra += v[l] - (Math.floor(die / 2) + 1); });
    o.classes.push(p);
  });
  o.classes.sort(function(a, b) { return (b.first ? 1 : 0) - (a.first ? 1 : 0); });
  o.level = Math.max(1, Math.min(20, o.classes.reduce(function(n, c) { return n + c.level; }, 0) || impInt(det.level, 1)));
  var raceItem = of("race")[0], bgItem = of("background")[0];
  o.race = [raceItem ? raceItem.name : "", raceItem ? sys(raceItem).identifier : "", raceItem ? "" : det.race].map(function(x) { return impStr(x); }).filter(Boolean);
  o.background = impStr(bgItem ? bgItem.name : det.background);
  o.alignment = impStr(det.alignment);
  o.exp = impInt(det.xp, 0);
  o.size = IMP_SIZES[tr.size] || "";
  IMP_STATS.forEach(function(k) {
    var a = impObj(s.abilities[k]);
    o.stats[k] = impInt(a.value, 10);
    o.saves[k] = Number(a.proficient) > 0;
  });
  Object.keys(IMP_SKILLS_FVTT).forEach(function(k) {
    var v = Number(impObj(impObj(s.skills)[k]).value) || 0;
    o.skills[IMP_SKILLS_FVTT[k]] = v >= 1 ? Math.min(2, Math.floor(v)) : 0;
  });
  var hp = impObj(at.hp), hb = impObj(hp.bonuses);
  if (impInt(hp.max, 0) > 0) { o.hp.max = impInt(hp.max, 0); }
  else o.hp.extra += (impFormula(hb.overall, o.stats, 0) || 0) + (impFormula(hb.level, o.stats, 0) || 0) * o.level;
  o.hp.cur = hp.value == null ? null : impInt(hp.value, null);
  o.hp.temp = impInt(hp.temp, 0);
  var ac = impObj(at.ac);
  if ((ac.calc === "flat" || ac.calc === "natural") && impInt(ac.flat, 0) > 0) o.ac = impInt(ac.flat, 0);
  o.speed = impInt(impObj(at.movement).walk, 0);
  if (impObj(at.movement).units === "m") o.speed = Math.round(o.speed / 1.5) * 5;
  o.death = [impInt(impObj(at.death).success, 0), impInt(impObj(at.death).failure, 0)];
  o.exhaustion = impInt(at.exhaustion, 0);
  o.inspiration = !!at.inspiration;
  ["cp", "sp", "ep", "gp", "pp"].forEach(function(k) { o.coins[k] = impInt(impObj(s.currency)[k], 0); });
  o.castStat = impStr(at.spellcasting);
  for (var n = 1; n <= 9; n++) { var sl = impObj(impObj(s.spells)["spell" + n]); if (sl.value != null) o.slotsLeft[n] = impInt(sl.value, 0); }
  if (impObj(impObj(s.spells).pact).value != null) o.pactLeft = impInt(s.spells.pact.value, 0);

  of("spell").forEach(function(i) {
    var y = sys(i), p = impObj(y.preparation), mode = p.mode || y.method;
    o.spells.push({ ref: impStr(i.name, 120), alt: y.identifier ? String(y.identifier).replace(/-/g, " ") : "", level: Math.max(0, Math.min(9, impInt(y.level, 0))),
      prepared: mode === "always" || (p.mode === "prepared" && !!p.prepared) || Number(y.prepared) >= 1 });
  });
  var mag = [];
  items.forEach(function(i) {
    if (!i || ["weapon", "equipment", "consumable", "tool", "loot", "container", "backpack"].indexOf(i.type) < 0) return;
    var y = sys(i), name = impStr(i.name, 120), base = impStr(impObj(y.type).baseItem || y.baseItem);
    if (/unarmed|безоружн/i.test(name)) return;
    var bonus = impInt(y.magicalBonus, 0) || impInt(impObj(y.armor).magicalBonus, 0) || (i.type === "weapon" ? impInt(y.attackBonus, 0) : 0);
    var kind = i.type === "weapon" ? "weapon" : i.type === "tool" ? "tool" : i.type === "equipment" ? "" : "gear";
    if (i.type === "weapon") {
      var b = impObj(impObj(y.damage).base), part = impList(impList(impObj(y.damage).parts)[0]);
      var dice = b.number && b.denomination ? b.number + "к" + b.denomination : impDice(impObj(b.custom).enabled ? impObj(b.custom).formula : part[0]);
      var pre = impWeaponPreset(name, base), prof = y.proficient == null ? null : Number(y.proficient) > 0;
      if (!dice && !pre) return;
      o.weapons.push({ name: name, base: base, damage: dice, type: impDmgType(impList(b.types)[0] || part[1]), ability: y.ability, prof: prof, magic: Math.max(-3, Math.min(3, bonus)), inBag: true });
    }
    var rar = impNorm(y.rarity);
    if (rar && rar !== "common" && y.equipped) mag.push(name);
    var w = Number(impVal(y.weight)) || 0;
    if (impObj(y.weight).units === "kg") w = Math.round(w * 2 * 100) / 100;
    var armor = impArmorId(base) || impArmorId(name), fullAc = impInt(impObj(y.armor).value, 0);
    o.items.push({ name: name, qty: impInt(y.quantity, 1) || 1, desc: impHtmlText(impVal(y.description)).slice(0, 500), weight: w, worn: !!y.equipped, kind: kind, base: base,
      acBonus: i.type === "equipment" && bonus ? bonus : 0, attuned: !!y.attuned || Number(y.attunement) === 2 });
    if (armor && fullAc && i.type === "equipment") {
      var pr = ARMOR_PRESETS.find(function(a) { return a.id === armor; });
      if (pr && pr.baseAC !== fullAc && !bonus) o.items[o.items.length - 1].acBonus = fullAc - pr.baseAC;
    }
  });
  if (mag.length) o.check.push("Эффекты магических предметов Foundry не\u00a0перенесены: " + mag.slice(0, 10).join(", "));
  else if (impList(file.effects).some(function(e) { return e && !e.disabled; })) o.check.push("Активные эффекты Foundry не\u00a0перенесены");

  var lang = impObj(tr.languages);
  o.languages = impList(lang.value).map(String).concat(String(lang.custom || "").split(/[;,]/));
  o.tools = Object.keys(impObj(s.tools)).concat(impList(impObj(tr.toolProf).value).map(String));
  var ap = impList(impObj(tr.armorProf).value), wp = impList(impObj(tr.weaponProf).value);
  [["lgt", "light"], ["med", "medium"], ["hvy", "heavy"], ["shl", "shield"]].forEach(function(p) { if (ap.indexOf(p[0]) >= 0) o.armorProf.push(p[1]); });
  [["sim", "simple"], ["mar", "martial"]].forEach(function(p) { if (wp.indexOf(p[0]) >= 0) o.weaponProf.push(p[1]); });
  o.specific = wp.map(function(k) { return Object.prototype.hasOwnProperty.call(IMPORT_WEAPONS, k) ? IMPORT_WEAPONS[k] : ""; }).filter(Boolean);

  var S = o.sections, look = [["gender", "Пол"], ["age", "Возраст"], ["height", "Рост"], ["weight", "Вес"], ["eyes", "Глаза"], ["skin", "Кожа"], ["hair", "Волосы"]].map(function(p) {
    var v = impStr(impHtmlText(det[p[0]])); return v ? p[1] + ": " + v : "";
  }).filter(Boolean).join("\n");
  S.appearance = [look, impHtmlText(det.appearance)].filter(Boolean).join("\n\n");
  S.personality = impHtmlText(det.trait); S.ideals = impHtmlText(det.ideal); S.bonds = impHtmlText(det.bond); S.flaws = impHtmlText(det.flaw);
  S.backstory = impHtmlText(impObj(det.biography).value);
  o.deity = impStr(impHtmlText(det.faith), 80);
  var feats = of("feat"), taken = feats.filter(function(i) { return impObj(sys(i).type).value === "feat"; }).map(function(i) { return impStr(i.name); });
  if (feats.length) {
    o.entries.push({ title: "Умения из\u00a0Foundry", body: feats.map(function(i) {
      return "**" + impStr(i.name) + "**\n" + impHtmlText(impVal(sys(i).description)).slice(0, 700);
    }).join("\n\n").slice(0, 60000) });
    o.check.push("Умения и\u00a0их описания — в\u00a0записи «Умения из\u00a0Foundry»; умения класса и\u00a0расы лист показывает сам");
  }
  if (taken.length) o.check.push("Черты выберите на\u00a0листе вручную: " + taken.slice(0, 12).join(", "));
  if (file.img && !/mystery-man/.test(file.img)) o.check.push("Портрет в\u00a0файл Foundry не\u00a0входит — загрузите картинку сами");
  return o;
}

// ── Сборка персонажа ────────────────────────────────────────
function impBuildChar(o) {
  var c = JSON.parse(JSON.stringify(DEFAULT_CHARACTER)), moved = [], check = [], ed = o.edition, raw = [];
  c.id = Date.now(); c.schemaVersion = SCHEMA_VERSION; c.edition = ed;
  var T = edData(c);
  c.name = o.name || "Без\u00a0имени";

  // Класс и подкласс
  c.classes = o.classes.map(function(x) { return { class: x.class, level: x.level, subclass: "", hitDie: T.CLASS_HIT_DICE[x.class] || 8 }; });
  var subsRaw = [];
  o.classes.forEach(function(x, i) {
    (x.subText || o.subTexts || []).forEach(function(t) {
      if (!t) return;
      if (!c.classes[i].subclass) c.classes[i].subclass = impSubclass(String(t).replace(/-/g, " "), x.class, ed);
    });
    if (x.subText && x.subText[0] && !c.classes[i].subclass) subsRaw.push(impStr(x.subText[0]));
  });
  if (!o.classes.some(function(x) { return x.subText; }) && (o.subTexts || []).length && !c.classes.some(function(x) { return x.subclass; })) subsRaw.push(impStr(o.subTexts[0]));
  if (c.classes.length) {
    syncClassFields(c);
    moved.push(c.classes.map(function(x) { return x.class + " " + x.level + (x.subclass ? " (" + x.subclass + ")" : ""); }).join(" / "));
    if (c.level !== o.level) check.push("Уровень: в\u00a0файле " + o.level + ", по\u00a0классам вышло " + c.level);
    if (c.classes.length > 1) check.push("Проверьте уровни классов: " + getClassLabel(c));
  } else {
    c.level = o.level;
    check.push("Класс не\u00a0распознан: " + (o.classText || "в\u00a0файле пусто") + " — выберите его в\u00a0мастере");
  }
  subsRaw.forEach(function(t) { check.push("Подкласс «" + t + "» не\u00a0найден — выберите вручную"); });
  if (o.classText) raw.push("Класс: " + o.classText);

  // Раса и предыстория
  var races = Object.keys(T.RACE_DATA), hit = null, hitText = "";
  o.race.forEach(function(t) { var h = impFindIn(t, IMPORT_RACES, races, ed); if (h && (!hit || (h.exact && !hit.exact))) { hit = h; hitText = t; } });
  if (hit) {
    c.race = hit.name;
    moved.push("раса — " + hit.name);
    if (!hit.exact || (ed === "2024" && impNorm(hitText) !== impNorm(hit.name) && !/^[a-z -]+$/i.test(hitText))) check.push("Раса «" + hitText + "» распознана как «" + hit.name + "»");
  } else if (o.race.length) check.push("Раса «" + o.race[0] + "» не\u00a0найдена — выберите вручную");
  if (o.race.length) raw.push("Раса: " + o.race[0]);
  var bgs = Object.keys(T.BACKGROUND_SKILLS), bg = impFindIn(o.background, IMPORT_BACKGROUNDS, bgs, ed) || impFindIn(o.bgId, IMPORT_BACKGROUNDS, bgs, ed);
  if (bg) {
    c.background = bg.name;
    moved.push("предыстория — " + bg.name);
    if (!bg.exact) check.push("Предыстория «" + o.background + "» распознана как «" + bg.name + "»");
  } else if (o.background) check.push("Предыстория «" + o.background + "» не\u00a0найдена — выберите вручную");
  if (o.background) raw.push("Предыстория: " + o.background);
  c.classEquipGiven = c.bgEquipGiven = true;
  c.alignment = impAlignment(o.alignment);
  if (o.alignment && !c.alignment) check.push("Мировоззрение «" + impStr(o.alignment, 60) + "» не\u00a0распознано");
  if (o.deity) c.deity = o.deity;
  c.exp = Math.max(0, o.exp || 0);
  if (o.size) c.size = o.size;

  // Характеристики в файле итоговые: прибавки расы отмечаем применёнными, чтобы лист не добавил их ещё раз
  IMP_STATS.forEach(function(k) { c.stats[k] = Math.max(1, Math.min(30, o.stats[k] || 10)); c.saves[k] = !!o.saves[k]; });
  var rd = c.race ? T.RACE_DATA[c.race] : null;
  c.appliedRace = c.race;
  c.appliedRaceBonus = ed === "2014" && rd && rd.stats ? JSON.parse(JSON.stringify(rd.stats)) : {};
  if (rd && rd.speed) c.appliedSpeed = rd.speed;
  if (ed === "2024" && rd && typeof rd.size === "string") c.appliedSize = rd.size;
  c.speed = c.combat.speed = (o.speed > 0 ? o.speed : (rd && rd.speed) || 30) + " фт";
  charAsiSlots(c).concat(charEpicSlots(c)).forEach(function(x) {
    c.asiUsed = c.asiUsed || {};
    (c.asiUsed[x.cls] = c.asiUsed[x.cls] || []).push(x.level);
  });
  moved.push("характеристики, спасброски и\u00a0навыки");
  if (ed === "2024") check.push("Прибавка предыстории уже внутри характеристик — второй раз не\u00a0выбирайте");
  else if (T.RACE_STAT_PICKS && T.RACE_STAT_PICKS[c.race]) check.push("Прибавки расы уже внутри характеристик — второй раз не\u00a0выбирайте");
  skills.forEach(function(s, i) {
    var key = Object.keys(IMP_SKILLS).find(function(k) { return impNorm(IMP_SKILLS[k]) === impNorm(s.name); }), v = o.skills[key] || 0;
    c.skills[i] = v > 0;
    if (v === 2) c.expertiseSkills.push(i);
  });

  // Владения: класс, раса и предыстория — из таблиц, из файла — только то, чего там нет
  recalcArmorWeaponFromSources(c);
  o.armorProf.forEach(function(t) { if (c.proficiencies.armor.indexOf(t) < 0) c.proficiencies.armorCustom.push(t); });
  o.weaponProf.forEach(function(t) { if (c.proficiencies.weapon.indexOf(t) < 0) c.proficiencies.weaponCustom.push(t); });
  (o.specific || []).forEach(function(n) {
    var p = WEAPON_PRESETS.find(function(w) { return w.name === n; });
    if (p && c.proficiencies.weapon.indexOf(p.category) < 0) c.proficiencies.specificWeapons.push({ name: n, source: "custom" });
  });
  recalcArmorWeaponFromSources(c);
  var langs = [];
  Object.keys(LANGUAGE_CATALOG).forEach(function(k) { LANGUAGE_CATALOG[k].forEach(function(l) { langs.push(l.name); }); });
  o.languages.forEach(function(t) {
    var n = impNorm(t), en = IMPORT_LANGS[impKey(t)];
    if (!n || n.length > 40) return;
    var name = en || langs.find(function(l) { return impNorm(l) === n; }) || langs.find(function(l) { return n.indexOf(" ") < 0 && n.length > 4 && impNorm(l).slice(0, 6) === n.slice(0, 6); });
    c.proficiencies.languages.push({ name: name || impStr(t, 40), source: "custom", category: name ? findLangInCatalog(name).category : "custom" });
  });
  recalcLanguagesFromSources(c);
  var tools = [];
  Object.keys(TOOL_CATALOG).forEach(function(k) { TOOL_CATALOG[k].forEach(function(l) { tools.push(l.name); }); });
  o.tools.forEach(function(t) {
    var en = Object.prototype.hasOwnProperty.call(IMPORT_TOOLS, String(t).trim()) ? IMPORT_TOOLS[String(t).trim()] : "";
    var name = en || tools.find(function(l) { return impNorm(l) === impNorm(t); });
    if (name) c.proficiencies.tools.push({ name: name, source: "custom", category: findToolInCatalog(name).category });
  });
  recalcToolsFromSources(c);

  // Снаряжение, оружие, КД
  o.items.forEach(function(it) {
    var r = impPlaceItem(c, it);
    if (r && it.attunable) r.attunable = true;
  });
  o.weapons.forEach(function(w) {
    var e = impWeaponEntry(w);
    if (w.prof == null) e.proficient = checkWeaponProficiency(c, e.name);
    c.weapons.push(e);
    if (!w.inBag && !c.inventory.weapon.some(function(x) { return impNorm(x.name) === impNorm(e.name); })) {
      c.inventory.weapon.push({ name: e.name, qty: 1, weight: e.weight || 0, location: c.inventory.weapon.length ? "belt" : "wielded", desc: "" });
    }
  });
  var count = Object.keys(c.inventory).reduce(function(n, k) { return n + c.inventory[k].length; }, 0);
  if (count) moved.push("снаряжение — " + count);
  if (c.weapons.length) moved.push("атаки — " + c.weapons.length);
  var worn = c.inventory.armor.find(function(a) { return a.armorBase && a.armorBase !== "shield" && a.location === "worn"; });
  var shield = c.inventory.armor.find(function(a) { return a.armorBase === "shield" && a.location === "wielded"; });
  c.combat.hasShield = o.from === "Foundry VTT" ? !!shield : o.shield;
  if (c.combat.hasShield && shield) c.combat.shieldItem = shield.name;
  c.combat.armorId = worn ? worn.armorBase : "none";
  if (worn) c.combat.armorItem = worn.name;
  var auto = rulesAC(c).ac;
  if (o.ac != null && auto !== o.ac) {
    c.combat.armorId = "none"; delete c.combat.armorItem;
    if (rulesAC(c).ac !== o.ac) {
      c.combat.armorId = "custom";
      c.combat.ac = Math.max(1, Math.min(60, Math.round(o.ac)));
      check.push("КД " + c.combat.ac + " введён как свой — доспех и\u00a0щит к\u00a0нему не\u00a0прибавляются");
    }
  }
  c.combat.ac = rulesAC(c).ac;
  if (worn && c.combat.armorId === "none") {
    worn.location = "backpack";
    check.push("КД в\u00a0файле — без\u00a0доспеха «" + worn.name + "»: он лежит в\u00a0рюкзаке, наденьте его, если носите");
  }
  if (shield && !c.combat.hasShield) shield.location = "backpack";
  // Скорость в файле уже с прибавкой монаха — лист считает её сам
  var sb = rulesSpeedBonus(c).total;
  if (sb > 0 && o.speed - sb >= ((rd && rd.speed) || 30)) c.speed = c.combat.speed = (o.speed - sb) + " фт";

  // Хиты: максимум из файла ложится как свой, только если не равен расчётному
  var base = rulesMaxHPBase(c, getMod(c.stats.con)), max = o.hp.max > 0 ? o.hp.max : base + o.hp.extra;
  if (!c.classes.length && !(o.hp.max > 0)) max = 10;
  if (max !== base) c.combat.hpMaxManual = Math.max(1, max);
  c.combat.hpMax = Math.max(1, max);
  c.combat.hpCurrent = o.hp.cur == null ? c.combat.hpMax : Math.max(0, Math.min(c.combat.hpMax, o.hp.cur));
  c.combat.hpTemp = Math.max(0, o.hp.temp || 0);
  c.combat.hpDice = rulesHitDiceLabel(c);
  if (o.hdSpentBy) {
    c.combat.hpDiceSpentBy = o.hdSpentBy;
    c.combat.hpDiceSpent = Object.keys(o.hdSpentBy).reduce(function(n, k) { return n + o.hdSpentBy[k]; }, 0);
  } else if (o.hdLeft != null) c.combat.hpDiceSpent = Math.max(0, Math.min(c.level, c.level - o.hdLeft));
  rulesHitDiceSpentBy(c);
  moved.push("хиты " + c.combat.hpCurrent + "/" + c.combat.hpMax, "КД " + c.combat.ac);
  [0, 1, 2].forEach(function(i) { c.deathSaves.successes[i] = o.death[0] > i; c.deathSaves.failures[i] = o.death[1] > i; });
  c.inspiration = o.inspiration;
  o.conditions.forEach(function(id) {
    if (typeof id === "string" && id.indexOf("exhaustion") < 0 && T.CONDITIONS.some(function(x) { return x.id === id; }) && c.conditions.indexOf(id) < 0) c.conditions.push(id);
  });
  if (o.exhaustion > 0) c.conditions.push("exhaustion_" + Math.min(6, o.exhaustion));
  Object.keys(o.coins).forEach(function(k) { c.coins[k] = Math.max(0, o.coins[k]); });
  if (Object.keys(o.coins).some(function(k) { return o.coins[k] > 0; })) moved.push("монеты");

  // Заклинания и ячейки
  var isCaster = c.classes.some(function(x) { return rulesClassSpellListKey(c, x.class); });
  var stat = c.classes.map(function(x) { return T.CLASS_SPELL_STAT[x.class]; }).filter(Boolean)[0];
  c.spells.stat = ((isCaster || o.spells.length) && IMP_STAT_RU[o.castStat]) || (isCaster && stat) || "";
  var lostSp = [], lostIds = 0;
  o.spells.forEach(function(x) {
    var sp = impFindSpell(x.ref, x.level, ed) || (x.alt && impFindSpell(x.alt, x.level, ed));
    if (!sp) { if (/^[0-9a-f]{24}$/.test(x.ref)) lostIds++; else if (lostSp.indexOf(x.ref) < 0) lostSp.push(x.ref); return; }
    if (!c.spells.mySpells.some(function(y) { return y.id === sp.id; })) c.spells.mySpells.push(JSON.parse(JSON.stringify(sp)));
    if (x.prepared && sp.level > 0 && c.spells.prepared.indexOf(sp.id) < 0) c.spells.prepared.push(sp.id);
  });
  if (c.spells.mySpells.length) moved.push("заклинания — " + c.spells.mySpells.length);
  if (lostSp.length) {
    check.push("Заклинания не\u00a0найдены: " + lostSp.slice(0, 12).join(", ") + (lostSp.length > 12 ? " и\u00a0ещё " + (lostSp.length - 12) : ""));
    raw.push("Заклинания без\u00a0пары: " + lostSp.join(", "));
  }
  if (lostIds) check.push("Ещё заклинаний без\u00a0названия в\u00a0файле: " + lostIds + " — добавьте их сами");
  if (c.classes.some(function(x) { return T.SPELL_PREP_CLASSES[x.class]; }) && o.spells.some(function(x) { return x.fromText; })) check.push("Отметьте подготовленные заклинания");
  for (var i = 1; i <= 9; i++) c.spells.slotsUsed[i] = 0;
  rulesApplySpellSlots(c);
  for (i = 1; i <= 9; i++) {
    var used = o.slotsLeft[i] != null ? c.spells.slots[i] - o.slotsLeft[i] : (o.slotsUsed[i] || 0);
    c.spells.slotsUsed[i] = Math.max(0, Math.min(c.spells.slots[i], used));
  }
  var pu = o.pactLeft != null ? c.spells.pactSlots - o.pactLeft : (o.pactUsed || 0);
  c.spells.pactUsed = Math.max(0, Math.min(c.spells.pactSlots, pu));

  // Записи
  var NS = c.notesV2.sections;
  Object.keys(NS).forEach(function(k) { NS[k] = String(o.sections[k] || "").slice(0, IMP_TEXT_MAX); });
  o.entries.forEach(function(e, i) {
    var n = createEntry(e.type);
    n.id = "imp" + c.id + "_" + i; n.title = impStr(e.title, 100); n.body = String(e.body || "").slice(0, 60000);
    c.notesV2.entries.push(n);
  });
  if (o.entries.length || Object.keys(NS).some(function(k) { return NS[k]; })) moved.push("тексты — в\u00a0«Записях»");
  if (c.classes.length) check.push("Выборы внутри класса (стиль боя, приёмы, воззвания" + (ed === "2024" ? ", мастерство оружия" : "") + ") сделайте в\u00a0«Развитии»");
  check = check.concat(o.check);
  var rep = createEntry("free");
  rep.id = "imp" + c.id + "_report"; rep.title = "Импорт из " + o.from; rep.pinned = true; rep.tags = ["импорт"];
  rep.body = "**Перенесено**\n" + moved.map(function(x) { return "- " + x; }).join("\n") + "\n\n**Проверьте вручную**\n" + check.map(function(x) { return "- " + x; }).join("\n") +
    (raw.length ? "\n\n**Как было в\u00a0файле**\n" + raw.map(function(x) { return "- " + x; }).join("\n") : "");
  c.notesV2.entries.unshift(rep);
  return { char: c, from: o.from, moved: moved, check: check };
}

function impRead(parsed, kind) { return kind === "lss" ? impReadLss(parsed) : impReadFoundry(parsed); }
function importForeignChar(parsed, kind) { return impBuildChar(impRead(parsed, kind)); }
