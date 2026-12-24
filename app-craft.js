// АЛХ-8а: экран «Алхимия» — котёл. Перенос из прототипа (D:\Games\Claude\art-library\kotel).
// Грузится лениво: ensureCraftUI() → crafting-data.js, crafting-rules.js, затем этот файл. Наружу — openCraft() и craftUiDbg().
// Правила — только из craft*; здесь рисование, анимации и экранная обвязка. АЛХ-9: Сумка, Книга и настройки
// лежат в персонаже (char.craft), редакция, БМ, Инт и спасброски — из листа. «Набор» и опознание — АЛХ-8б; Книга и «По записи» — АЛХ-8в.
(function () {
  "use strict";

  var KEY = "dnd_craft_sv", TAU = Math.PI * 2;
  var SC = ["#5cc97a", "#8fd0f5", "#b18cf0", "#f0614a", "#cfd147", "#d9a45f"], NAV = "#f38536", BG = "#050d1e";
  var RARC = ["#c9d2e3", "#4fd1a8", "#5aa9ff"];
  var HZC = ["", "#ff6a2b", "#c8d43a", "#a070e8", "#8a6c4e", "#cfd6e6"];
  var HZDT = { 1: "огнём", 2: "кислотой", 3: "ядом" };
  var VR_F = 10.6, MR = 17.9;
  var FONT = '"EB Garamond", Georgia, serif';
  // анимации — настройка устройства (АЛХ-8г): по умолчанию из prefers-reduced-motion; RM = «без плавного движения»
  var ANK = "dnd_craft_anim", ANMQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null, ANT = 3, ANL = 0;
  function anDef() { return ANMQ && ANMQ.matches ? { liq: 0, move: false, fire: false } : { liq: 2, move: true, fire: true }; }
  function anLoad() {
    var o = anDef(), s = null, k;
    try { s = JSON.parse(localStorage.getItem(ANK)); } catch (e) { s = null; }
    if (s && typeof s === "object") for (k in o) if (k in s) o[k] = s[k];
    return o;
  }
  var AN = anLoad(), RM = !AN.move, LITE = !!(window.matchMedia && matchMedia("(pointer:coarse)").matches), LDT = 0;
  function dpr() { return Math.min(window.devicePixelRatio || 1, LITE ? 2 : 3); }
  function anT() { var d = Math.min(0.1, Math.max(0, tNow - ANL)); ANL = tNow; ANT += d * [0, 0.4, 1][AN.liq]; return ANT; }
  var G = CRAFT_G, NC = G.NC, OI = G.OI, CELLS = G.cells, NB = G.NB, DI = G.DI, RI = G.RI, SECI = G.SECI, TOC = G.TOC;
  var DIRS = CRAFT_DIRS, O = [0, 0], EQK = ["sieve", "heat", "still", "settle"];
  var hd = craftHd, toU = craftToU, ci = craftCi;
  var SECT = CRAFT_SECT, QN = CRAFT_QN, RINGN = CRAFT_RINGN;
  function lvText(d, hz) {
    if (d === "h") return "Трудный: каждая варка — новый осадок" + (hz ? " и опасные зоны" : ", опасных зон нет") + ", карта повёрнута или отражена, знаков секторов нет; туман везде, кроме 2 клеток вокруг метки и пройденного пути; известные места не показаны; пунктир на все ингредиенты.";
    if (d === "e") return "Лёгкий: карта постоянная, знаки секторов видны; туман — только над неизученными местами; " + (hz ? "опасные зоны видны все" : "опасных зон нет") + "; пунктир на все ингредиенты; травы не портятся.";
    return "Обычный: карта постоянная, знаки видны; " + (hz ? "опасные зоны видны в 2 клетках от метки" : "опасных зон нет") + "; пунктир на все ингредиенты.";
  }
  var ICO = {
    drop: "M12 3v9M8.5 8.5L12 12l3.5-3.5M4 14c0 4 3.6 7 8 7s8-3 8-7",
    mortar: "M3 11h18c0 5-4 8.5-9 8.5S3 16 3 11zM13.5 11l6-7.5M9 21h6",
    stir: "M12 12a1.5 1.5 0 0 1 3 0a3 3 0 0 1-6 0a4.5 4.5 0 0 1 9 0a6 6 0 0 1-12 0",
    water: "M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z",
    sieve: "M4 9h16l-2 9H6zM7 12h10M8 15h8",
    heat: "M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2.5-5 .5 2 1.5 2.5 2.5 2.5 0-3-1-5 0-7.5z",
    still: "M4 17c2-8 14-8 16 0M16.5 13.5l3.5 3.5-4.5 1",
    settle: "M6 18l3-6h6l3 6zM12 3v6M9.5 5.5L12 3l2.5 2.5",
    zoom: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.2 15.2L20 20M8 10.5h5",
    restart: "M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4v4h4",
    pour: "M10 3h4M10.5 3v5.5L5 18.5A1.7 1.7 0 0 0 6.5 21h11a1.7 1.7 0 0 0 1.5-2.5L13.5 8.5V3M7.5 15h9",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
    book: "M3 5.5c3-1.3 6-1.3 9 .8c3-2.1 6-2.1 9-.8v13c-3-1.3-6-1.3-9 .8c-3-2.1-6-2.1-9-.8zM12 6.3v13.5",
    rope: "M2 4c6 4.5 14 4.5 20 0M6 6.5v4M12 7.5v6M18 6.5v4M6 10.5c-2 2-2 5 0 6.5c2-1.5 2-4.5 0-6.5zM12 13.5c-2 2-2 5 0 6.5c2-1.5 2-4.5 0-6.5zM18 10.5c-2 2-2 5 0 6.5c2-1.5 2-4.5 0-6.5z"
  };
  var ICON = {
    "Т": { f: "M4 20C4 11 10 4 20 4c0 10-7 16-16 16z", s: "M4 20L14 10" },
    "М": { f: "M12 2l6 7-6 13-6-13z", s: "M6 9h12M12 2v20" },
    "С": { f: "M7 3h10c0 8-2 14-5 18C9 17 7 11 7 3z", s: "M9 6h6" },
    "w": { f: "M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z", s: "M9 14.5a3 3 0 0 0 3 3" }
  };
  var P2 = {};
  Object.keys(ICON).forEach(function (k) { P2[k] = { f: new Path2D(ICON[k].f), s: new Path2D(ICON[k].s) }; });

  // ---------- мелочи ----------
  function K(id) { return document.getElementById("kt-" + id); }
  function fmt(x, d) { return (+x).toLocaleString("ru-RU", { maximumFractionDigits: d == null ? 2 : d }); }
  function gp(x) { return fmt(x) + " зм"; }
  function plural(n, a, b, c) { var m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; }
  function rgbOf(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function rgba(h, a) { return "rgba(" + rgbOf(h).join(",") + "," + a + ")"; }
  function mixc(h, w, k) { var a = rgbOf(h), b = rgbOf(w); return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(",") + ")"; }
  function ease(k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function back(k) { return 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2); }
  function now() { return performance.now() / 1000; }
  function rad(a) { return a * Math.PI / 180; }
  function same(a, b) { return a[0] === b[0] && a[1] === b[1]; }

  // ---------- сохранение: char.craft (АЛХ-9) ----------
  function defaults() {
    return { ed: "14", day: 0, diff: "n", rc: "", hseed: 0, hused: false, hz: true, rot: true, all: false, set: { book: false, gm: false, herb: false }, enc: "app", thin: {}, learned: {}, book: {}, bag: [], lastSet: {}, ig: null, inv: null, useq: 0, broken: false,
      eq: { sieve: false, heat: false, still: false, settle: false, mask: false, pot: "s", n: 1 }, sb: { l: 2, t: 2 }, pc: { pb: 2, mod: 2, exp: false } };
  }
  function loadSV(o, keep) {
    var d = defaults(), k;
    if (o && typeof craftClean === "function") o = craftClean(o);  // АУД6-2 (D5)
    if (o && typeof o === "object") {
      for (k in o) if (k !== "eq" && k !== "sb" && k !== "pc") d[k] = o[k];
      ["eq", "sb", "pc"].forEach(function (n) { var s = o[n] || {}; for (var j in s) d[n][j] = s[j]; });
    }
    if (!Array.isArray(d.inv)) d.inv = craftStarter();
    if (d.ed !== "24") d.ed = "14";
    if (["e", "n", "h"].indexOf(d.diff) < 0) d.diff = "n";
    if (!CRAFT_POTS[d.eq.pot]) d.eq.pot = "s";
    if (!d.thin || typeof d.thin !== "object") d.thin = {};
    if (!d.learned || typeof d.learned !== "object") d.learned = {};
    if (!d.book || typeof d.book !== "object") d.book = {};
    if (!Array.isArray(d.bag)) d.bag = [];
    if (!d.lastSet || typeof d.lastSet !== "object") d.lastSet = {};
    d.set = { book: !!(d.set && d.set.book), gm: !!(d.set && d.set.gm), herb: !!(d.set && d.set.herb) };
    if (["app", "gm", "off"].indexOf(d.enc) < 0) d.enc = "app";
    // отложенное «со следующей варки»: варки нет — применяем сразу;
    // keep — котёл с той же варкой жив, d.brew — начатая варка сохранена, отложенное ждёт её конца (АУД6-3, K6)
    if (!keep && !d.brew) {
      if (["e", "n", "h"].indexOf(d.diffN) >= 0) d.diff = d.diffN;
      if (typeof d.hzN === "boolean") d.hz = d.hzN;
      delete d.diffN; delete d.hzN;
    }
    d.day = Math.max(0, d.day | 0);
    return d;
  }
  // персонаж → SV: первый вход забирает временную Сумку прототипа (localStorage до АЛХ-9) и удаляет её
  var CHID = null;
  function svFor(ch, keep) {
    var o = ch.craft, old = null;
    if (!o) {
      try { old = JSON.parse(localStorage.getItem(KEY)); } catch (e) { old = null; }
      if (old && typeof old === "object") { o = old; try { localStorage.removeItem(KEY); } catch (e) { /* не страшно */ } }
    }
    var d = loadSV(o, keep), lv = parseInt(ch.level, 10) || 1;
    d.ed = ch.edition === "2024" ? "24" : "14";
    d.pc.pb = getProficiencyBonus(lv);
    d.pc.mod = rulesStatMod(ch, "int");
    d.sb = { l: rulesSaveBonus(ch, "dex", lv, !!(ch.saves && ch.saves.dex)), t: rulesSaveBonus(ch, "con", lv, !!(ch.saves && ch.saves.con)) };
    ch.craft = d;
    return d;
  }
  var SV = loadSV(null);
  function saveSV() {
    var ch = typeof getCurrentChar === "function" ? getCurrentChar() : null;
    if (!ch || ch.id !== CHID) return;
    if (ch.craft !== SV) { window.craftAfterSync(true); return; }  // АУД6-1 (D6): данные персонажа заменены — старое не пишем
    ch.craft = SV;
    if (typeof saveToLocal === "function") saveToLocal();
    if (typeof renderCraftHub === "function") renderCraftHub();
  }
  var PC = SV.pc;
  function batchMax() { return CRAFT_POTS[SV.eq.pot].batch; }
  function batchN() { return Math.max(1, Math.min(SV.eq.n || 1, batchMax())); }
  function isH() { return SV.diff === "h"; }
  function FT() { return craftFreshTable(SV.diff, SV.rot !== false); }
  function eqNow() { return { sieve: SV.eq.sieve, heat: SV.eq.heat, still: SV.eq.still, settle: SV.eq.settle, mask: SV.eq.mask, pot: SV.eq.pot }; }

  // ---------- состояние варки ----------
  var ED = "14", LIST = [], Z = null, LV = null, LVK = "", DIST = null, XK = 0, XI = 0, B = null;
  var ST = { used: [], cost: 0, added: 0, mult: false };
  var EQ = { sv: false, heat: false, pick: false };
  var P = O, PV = [0, 0], TR = [O], SEEN = new Uint8Array(NC);
  var pick = -1, PU = "", BUSY = false, GEN = 0, HLOG = [];
  var built = false, RUN = false, SCR = null, cv = null, ctx = null, CW = 0, CH = 0;
  var camMode = null, VR = VR_F, CAM = [0, 0], shake = 0, flask = null, lastT = 0, tNow = 0, tint = [90, 150, 210];
  var RIMC = null, RIMK = "", MAPC = null, MAPK = "", MAPS = 1, FOGC = null, FOGK = "", FONTV = 0, LBL = null;
  var FX = { rip: [], pt: [], bub: [], fall: [], flash: [], sw: [], txt: [] };

  // сектор метки на карте: у каждого вида (симметрии) своя развёртка, логика остаётся в своих координатах
  function TU(h) { return toU(craftXf(h, XK)); }
  function UP(g, u) { return [g.x + (u[0] - CAM[0]) * g.s, g.y + (u[1] - CAM[1]) * g.s]; }
  function HP(g, h) { return UP(g, TU(h)); }

  var SEAM = CELLS.map(function (h, i) {
    if (i === OI) return false;
    var a = craftAngOf(h) - (-90 + 60 * SECI[i]), off = ((a + 180) % 360 + 360) % 360 - 180;
    return Math.abs(Math.abs(off) - 30) < 1e-6;
  });

  function known(p) { return SV.all || CRAFT_KNOWN0.indexOf(p.id) >= 0 || learned().indexOf(p.id) >= 0; }
  function learned() { return SV.learned[ED] || (SV.learned[ED] = []); }
  function thinSet() { return SV.thin[ED] || (SV.thin[ED] = []); }
  function recJ() { if (!SV.rc) return -1; for (var i = 0; i < LIST.length; i++) if (LIST[i].id === SV.rc) return i; return -1; }
  function parOf(j, bm) { return craftPar(Z, LIST, j, bm, DIST); }
  function catHas(p) { return !p.c || craftHave(SV.inv, p.c, FT()) >= batchN(); }
  // ---------- АЛХ-9б: дни и золото книги, условия А-9 ----------
  function curCh() { var ch = typeof getCurrentChar === "function" ? getCurrentChar() : null; return ch && ch.id === CHID ? ch : null; }
  function condsOf(p) { var ch = curCh(); return ch ? craftConds(p, ED, craftPcOf(ch)) : []; }
  // причина серого рецепта ("" — можно): условия своей редакции (снимает «разрешено мастером»), потом золото на партию
  function lockWhy(p, n) {
    var c = condsOf(p), ch = curCh(), t = bookPlan(p, n || batchN());
    if (c.length && !SV.set.gm) return c.join("; ");
    if (t && ch && craftCoinsGp(ch.coins) < t.gp) return "не хватает золота: нужно " + gp(t.gp) + ", есть " + gp(craftCoinsGp(ch.coins));
    return "";
  }
  function bookPlan(p, n) { return craftBookPlan(p, ED, n, SV.diff, SV.set.herb); }
  function daysTxt(d) { return d ? d + " " + plural(d, "день", "дня", "дней") : "сразу"; }
  function costLine(p) {
    var t = bookPlan(p, batchN());
    return !t ? "" : t.herb ? "травы вместо золота: " + daysTxt(t.days) + (batchN() > 1 ? " за ×" + batchN() : "") + " (хоумбрю)" : "по книге " + daysTxt(t.days) + " и " + gp(t.gp) + (batchN() > 1 ? " за ×" + batchN() : "") + " (" + t.src + ")";
  }
  // АЛХ-ПТ4 (PT-845, 846): что дни работы сделают с Сумкой; lim — сколько названий показать
  function ageList(L, lim) {
    var m = lim && L.length > lim ? lim : L.length;
    return L.slice(0, m).map(function (x) { return x.nm + " ×" + x.n; }).join(", ") + (m < L.length ? " и ещё " + (L.length - m) : "");
  }
  function ageLine(p, n, need, lim) {
    var t = bookPlan(p, n), a = t && t.days ? craftAgeAhead(SV.inv, t.days, FT(), need) : null, x = [];
    if (!a) return "";
    if (a.spoiled.length) x.push("испортится " + ageList(a.spoiled, lim));
    if (a.wilted.length && !(lim && x.length)) x.push("завянет " + ageList(a.wilted, lim));
    return x.length ? "За " + daysTxt(t.days) + " работы в Сумке " + x.join("; ") : "";
  }
  function setCoins(ch, nc) {
    ch.coins = ch.coins || {};
    for (var k in nc) { ch.coins[k] = nc[k]; var el = document.getElementById("coin-" + k); if (el) el.value = nc[k]; }
    if (typeof updateCoinTotal === "function") try { updateCoinTotal(); } catch (e) { /* вкладка не открыта */ }
  }
  // вышло зелье по рецепту: золото — с монет листа, дни работы двигают день Сумки (травы стареют)
  function payBook(p, n) {
    var ch = curCh(), t = bookPlan(p, n), c = condsOf(p), nc;
    if (!ch || !t) return { ok: true, html: "" };
    if (c.length && !SV.set.gm) return { ok: false, html: '<p class="note">Не выполнено условие книги: ' + c.join("; ") + " — зелье не доведено.</p>" };
    nc = craftPayCoins(ch.coins, t.gp);
    if (!nc) return { ok: false, html: '<p class="note">Не хватает золота на работу по книге (' + gp(t.gp) + ") — зелье не доведено.</p>" };
    setCoins(ch, nc);
    var a = craftAgeAhead(SV.inv, t.days, FT()), r = craftAdvance(SV, t.days), x = [];
    if (a.wilted.length) x.push("завяло " + ageList(a.wilted));
    if (a.spoiled.length) x.push("испортилось и выброшено " + ageList(a.spoiled));
    saveSV(); renderShelf();
    if (window.AppLog) AppLog.action("craft", p.n + " ×" + n + ": " + t.days + " дн., " + gp(t.gp) + ", день " + (r.day + 1));
    return { ok: true, html: '<p class="note">' + (t.herb ? "Травы вместо золота (хоумбрю): " + (t.days ? daysTxt(t.days) + " работы" : "готово сразу") + ", золото не списано" : "По книге (" + t.src + "): " + daysTxt(t.days) + " работы, " + gp(t.gp) + " списано с монет") + ". День алхимии — " + (r.day + 1) + (x.length ? ". За " + daysTxt(t.days) + " работы травы в Сумке постарели: " + x.join("; ") : "") + (c.length ? ". Разрешено мастером: " + c.join("; ") : "") + ".</p>" };
  }
  function ownAt(c) { var j = Z.own[c]; return j >= 0 && Z.dz[c] <= CRAFT_TIERS[craftBmKey(PC.pb)][2] ? j : -1; }
  function hintCap() { return craftHintCap(SV.diff, PC.mod, PC.exp); }

  function setEd(e) { ED = e; LIST = craftPotList(ED); Z = craftZones(LIST); }
  function setLevel() {
    var key = isH() ? "h" + SV.hseed : "p" + (SV.hz !== false ? 1 : 0);
    if (LV && LVK === key) return;
    LVK = key; LV = craftLevel(SV.diff, SV.hseed, SV.hz !== false);
    XK = LV.xk; XI = LV.xi;
    DIST = [0, 1, 2, 3, 4, 5].map(function (s) { return craftBfs(s, LV.blk, 12, false, LV.mud).dist; });
    MAPK = ""; FOGK = ""; RIMK = "";
  }
  // видимость: метка видит 2 клетки вокруг; на трудном ещё пройденный путь
  function seeSet() {
    var s = new Uint8Array(NC), c, i;
    for (i = 0; i < TR.length; i++) { c = ci(TR[i]); if (c >= 0) s[c] = 1; }
    for (c = 0; c < NC; c++) if (hd(CELLS[c], P) <= 2) s[c] = 1;
    return s;
  }
  function hzSee(c) { return SV.diff === "e" || hd(CELLS[c], P) <= 2 || (isH() && SEEN[c] === 1); }
  function markSeen(h) { var c = ci(h); if (c >= 0) SEEN[c] = 1; }

  // ---------- тексты ----------
  function hzEff(t, d) {
    d = d || SV.diff;
    if (t === CRAFT_HZ.mud) return "встать — варево испорчено";
    if (t === 5 && SV.eq.pot === "a") return "алхимический котёл не трескается";
    if (d === "e") return "на лёгком — только предупреждение";
    var sv = "спасбросок " + (CRAFT_HZ.save[t] === "l" ? "Лов" : "Тел") + " Сл " + CRAFT_HZ.dc[d] + (SV.eq.mask ? " с преимуществом" : ""),
      sp = d === "h" ? "любой провал портит варево" : "2 провала за варку портят варево";
    return t < 5 ? sv + "; провал — к6 × кольцо " + HZDT[t] + (d === "h" ? " +1к6" : "") + (t === 3 ? " и «Отравлен»" : "") + ", успех — половина; " + sp
      : sv + "; " + sp + (d === "h" ? "; провал на 5+ — набор повреждён" : "");
  }
  function hzText(c) {
    var t = LV.hz[c];
    return t && hzSee(c) ? " · опасность: " + CRAFT_HZN[t] + (t === CRAFT_HZ.mud ? " — встать: варево испорчено" : " — " + hzEff(t)) : "";
  }
  function ingLine(g) { return SECT[g.s] + " " + g.k + (g.dv === null ? "" : " → " + (g.dv === "c" ? "центр" : SECT[g.dv])); }
  function lineEff(e) {
    var g = craftIngBy(e.n);
    if (e.tag === "отборная") return SECT[e.s] + " " + e.k + " · отборная · без увода";
    if (e.tag === "вялая") return ingLine(g) + (g.dv === null ? " → центр" : "") + " · увод +1";
    return ingLine(g);
  }
  function qLow(q) { return QN[q].toLowerCase(); }
  function forecast() {
    if (B.done) return "";
    if (!B.steps.length) return "котёл пуст";
    if (isH()) return "";
    var r = craftOutcome(Z, LIST, B.p, PC.pb, B.herbs, catHas);
    if (r.j < 0) return "сейчас: мутное варево";
    var p = LIST[r.j];
    if (!known(p)) return "сейчас: неизученное место";
    if (r.why === "cat") return "сейчас: провал, нужен катализатор";
    if (r.why === "key") return "сейчас: провал, нет травы сектора";
    return "сейчас: " + p.n + ", " + qLow(r.q);
  }
  function statusText() {
    var c = ci(P), j = ownAt(c), rj = recJ(), s = "Действий " + B.acts, t = LV.hz[c] ? "&nbsp;· опасность: <b>" + CRAFT_HZN[LV.hz[c]] + "</b>" : "";
    if (isH()) return s + (c === OI ? "&nbsp;· центр" : "&nbsp;· кольцо " + RI[c]) + t + (B.stirOk ? "&nbsp;· можно помешать" : "");
    if (rj >= 0) {
      var pr = parOf(rj, PC.pb), d = hd(P, LIST[rj].t);
      s += (pr < 255 ? "&nbsp;· «Отличное» можно за " + pr : "") + "&nbsp;· до цели <b>" + d + "</b>";
    }
    if (c === OI) s += "&nbsp;· центр";
    else if (j < 0) s += "&nbsp;· вне зон";
    else {
      var p = LIST[j];
      s += known(p) ? "&nbsp;· зона <b>" + p.n + "</b>, " + qLow(craftTier(Z.dz[c], PC.pb)) : "&nbsp;· в тумане";
      if (!B.herbs[p.s]) s += "&nbsp;· нет травы сектора";
    }
    return s + t + (B.stirOk ? "&nbsp;· можно помешать" : "");
  }
  function cellText(c) {
    var h = CELLS[c];
    if (c === OI) return "Центр — чистое варево, зелья здесь нет.";
    if (isH()) {
      if (!seeSet()[c]) return "Туман: отсюда не видно, что в этой клетке.";
      return "Клетка · кольцо " + RI[c] + " (" + RINGN[RI[c]] + ")" + (B.blk[c] ? " · осадок: метка упирается." : hzText(c) + ".");
    }
    var s = "Клетка " + h[0] + ", " + h[1] + " · кольцо " + RI[c] + " (" + RINGN[RI[c]] + ") · сектор «" + SECT[SECI[c]] + "»" + (SEAM[c] ? ", стык" : "");
    if (B.blk[c]) return s + " · осадок: метка упирается.";
    var j = ownAt(c);
    if (j < 0) return s + hzText(c) + " · вне зон: мутное варево.";
    var p = LIST[j];
    if (!known(p)) return s + hzText(c) + " · туман: неизученное место.";
    return s + " · зона «" + p.n + "», " + qLow(craftTier(Z.dz[c], PC.pb)) + (Z.dz[c] === 0 ? ", цель; «Отличное» за " + parOf(j, PC.pb) : "") +
      (p.c && !catHas(p) ? " · закрыто без катализатора (" + p.c + ")" : "") + hzText(c) + ".";
  }

  // ---------- разметка ----------
  function btn(id, label, extra) {
    return '<button type="button" class="act" id="kt-' + id + '"' + (extra || "") + '><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICO[id] + '"/></svg><span class="t">' + label + "</span></button>";
  }
  function chk(id, label) { return '<label class="check"><input type="checkbox" id="kt-' + id + '"> ' + label + "</label>"; }
  function markup() {
    return '<div class="kt" id="kt-pane">' +
      '<nav class="kt-nav" aria-label="Разделы алхимии">' +
      '<button type="button" class="act kt-bkopen" id="kt-bkopen" aria-label="Книга алхимии"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICO.book + '"/></svg><span class="t">Книга</span></button>' +
      '<button type="button" class="act kt-stopen" id="kt-stopen" aria-label="Настройки алхимии"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICO.gear + '"/></svg><span class="t">Настройки</span><small id="kt-stcur"></small></button></nav>' +
      '<div class="kt-head"><select id="kt-rc" aria-label="Рецепт"></select><button type="button" class="kt-rcbtn" id="kt-rcbtn" aria-label="Выбрать рецепт" aria-haspopup="dialog"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><p class="kt-rc" id="kt-rcline"></p>' +
      '<div class="kt-brew"><span class="grp"><span class="lbl">Партия</span><span class="seg" id="kt-batch"></span></span>' + btn("restart", "Заново") + "</div></div>" +
      '<section class="kt-fig" aria-label="Котёл"><div class="fig"><canvas id="kt-cv" role="img" aria-label="Общая карта котла"></canvas></div>' +
      '<button type="button" class="zoom" id="kt-zoom" aria-pressed="false" style="visibility:hidden"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICO.zoom + '"/></svg><span class="t">Вся карта</span></button>' +
      '<p class="note cellinfo" id="kt-cell">Коснитесь клетки — здесь появится, что в ней.</p></section>' +
      '<div class="kt-status"><p class="status" id="kt-status" aria-live="polite"></p><div class="hzlog" id="kt-hzlog" aria-live="polite"></div></div>' +
      '<section class="kt-shelf" aria-label="Полка"><div class="kt-sec" id="kt-ksec" role="group" aria-label="Сектор"></div><div class="shelf" id="kt-shelf" data-f="a"></div></section>' +
      '<div class="kt-deck"><div id="kt-stb" aria-live="polite"></div><div class="ctl kt-acts">' + btn("drop", "Бросить") + btn("mortar", "Ступка", ' aria-pressed="false"') + btn("stir", "Помешать") + btn("water", "Вода") +
      btn("sieve", "Сито") + btn("heat", "Жар") + btn("still", "Перегнать") + btn("settle", "Отстоять") + "</div>" +
      '<div class="kt-go"><button type="button" class="nb-open" id="kt-nbopen"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICO.rope + '"/></svg><span class="t"></span><span class="fc"></span></button><div class="ctl kt-pour"><button type="button" class="pour" id="kt-pour"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICO.pour + '"/></svg><span class="t">Разлить</span><span class="fc" id="kt-fc"></span></button></div></div></div>' +
      '<aside class="kt-info"><h2>Ход варки</h2><ol id="kt-log"></ol><p class="note" id="kt-hand"></p><h2>Клетка</h2><div id="kt-cellbox"></div></aside>' +
      '<div id="kt-result" hidden></div>' +
      '<section id="kt-nb" hidden aria-label="Набор трав"><div class="nb-top"><button type="button" id="kt-nbback">‹ Котёл</button><h2>Набор</h2><button type="button" id="kt-nbpast">Повторить</button></div>' +
      '<div class="kt-sec" id="kt-nbsec" data-f="a" role="group" aria-label="Сектор"></div><div id="kt-nbgrid"></div>' +
      '<div class="nb-bot"><div id="kt-nbrope" role="group" aria-label="Порядок броска"></div><div class="nb-foot"><div id="kt-nbacts"></div><button type="button" id="kt-nbgo"><span>В котёл</span></button></div></div></section>' +
      '<section id="kt-bk" hidden aria-labelledby="kt-bkh" data-kn="pots"><div class="bk-top"><button type="button" id="kt-bkback">‹ Котёл</button><h2 id="kt-bkh" tabindex="-1">Книга</h2><span></span></div>' +
      '<div class="seg" id="kt-bktabs" role="group" aria-label="Раздел Книги"><button type="button" data-v="pots">Зелья</button><button type="button" data-v="ing">Ингредиенты</button></div><div id="kt-bkbody"></div></section>' + stMarkup() + "</div>" +
      '<div class="kt-veil" id="kt-idveil" hidden></div><section class="kt-sheet" id="kt-idsheet" role="dialog" aria-modal="true" aria-labelledby="kt-idh" hidden>' +
      '<div class="sh-top"><h2 id="kt-idh">Опознание</h2><button type="button" class="act" id="kt-idclose">Закрыть</button></div><div id="kt-idbody"></div><p class="idlog" id="kt-idlog" aria-live="polite"></p></section>' +
      '<div class="kt-veil" id="kt-rcveil" hidden></div><section class="kt-sheet kt-rcsheet" id="kt-rcsheet" role="dialog" aria-modal="true" aria-labelledby="kt-rch" hidden>' +
      '<div class="sh-top"><h2 id="kt-rch">Рецепт</h2><button type="button" class="act" id="kt-rcclose">Закрыть</button></div><div id="kt-rcbody"></div></section>';
  }
  function seg(el, vals, cur, lab, on) {
    var h = "";
    vals.forEach(function (v) { h += '<button type="button" data-v="' + v + '" aria-pressed="' + (String(v) === String(cur)) + '">' + lab(v) + "</button>"; });
    el.innerHTML = h;
    el.onclick = function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (!b || !el.contains(b)) return;
      var bs = el.querySelectorAll("button"), i;
      for (i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", String(bs[i] === b));
      on(b.getAttribute("data-v"));
    };
  }

  // ---------- полка из Сумки ----------
  function stOf(u) { for (var i = 0; i < SV.inv.length; i++) if (SV.inv[i].u === u) return SV.inv[i]; return null; }
  function catSec(nm) { for (var i = 0; i < CRAFT_POT.length; i++) if (CRAFT_POT[i].c === nm) return CRAFT_POT[i].s; return 0; }
  function byOrd(a, b) {
    var ga = craftIngBy(a.nm), gb = craftIngBy(b.nm), sa = ga ? ga.s : catSec(a.nm), sb = gb ? gb.s : catSec(b.nm);
    return sa - sb || (ga ? CRAFT_ING.indexOf(ga) : 99) - (gb ? CRAFT_ING.indexOf(gb) : 99) || a.age - b.age;
  }
  function igImg(g) {
    var i = CRAFT_ING.indexOf(g) + 1, r = g.r || 0;
    return '<img class="ii ig" src="assets/craft/ig/' + (i < 10 ? "0" : "") + i + '.webp" alt="" draggable="false" data-r="' + r + '" style="--rr:var(--r' + r + ')">';
  }
  // АЛХ-12: картинки катализаторов — assets/craft/ig/28…64, по порядку первого упоминания в CRAFT_POT
  var CAT_PIC = ["Кровь тролля","Цветок храбреца","Слеза единорога","Ноготь ледяного великана","Ноготь морозного великана","Ноготь каменного великана","Ноготь огненного великана","Сок древня","Корень вечноцвета","Вековой женьшень","Ноготь облачного великана","Ноготь штормового великана","Адамантиновая руда","Ясноцвет","Глаз гигантской совы","Корень правдолюбки","Кровяной лишай","Змеиный яд","Бледная поганка","Чёрная поганка подземья","Чёрный дурман","Эфирный мак","Слизь падальщика","Сонный мох","Таггитовый орех","Отурова смола","Жало виверны","Полуночная роса","Железа лилового червя","Перец-молния","Алмазная пыль","Крылышко пикси","Железа фазового паука","Дыхание воздушного элементаля","Прах невидимого преследователя","Сердце невидимого преследователя","Перо птицы Рух"];
  function catImg(n) { var i = CAT_PIC.indexOf(n); return i < 0 ? "" : '<img class="ii ig" src="assets/craft/ig/' + (28 + i) + '.webp" alt="" draggable="false" data-r="3" style="--rr:var(--r3)">'; }
  function renderShelf() {
    var T = FT(), b = batchN(), L = SV.inv.filter(function (s) { return craftIngBy(s.nm); }).sort(byOrd), h = "";
    if (!L.length) h = '<p class="note">На полке пусто. «Стартовая сумка» — в настройках варки, «Оборудование и бонусы».</p>';
    var unk = "";
    L.forEach(function (s) {
      var g = craftIngBy(s.nm), e = craftStackEff(s, T), f = craftFresh(s, T), off = f === 2 || s.n < b;
      // неизвестное свойство не показываем: серый цвет и в конце полки
      if (!kP(g.n)) {
        unk += '<button type="button" class="ing" data-i="' + CRAFT_ING.indexOf(g) + '" data-u="' + s.u + '" data-unk="1" aria-pressed="' + (s.u === PU) + '" style="--c:var(--mute)"' + (off ? " disabled" : "") + ">" +
          igImg(g) + "<b>" + g.n + "</b><small>свойство неизвестно" + (craftIsSel(s, T) ? " · отборная" : "") + " · ×" + s.n + (off ? f === 2 ? " · испорчена" : " · мало для ×" + b : "") + "</small></button>";
        return;
      }
      h += '<button type="button" class="ing" data-i="' + CRAFT_ING.indexOf(g) + '" data-u="' + s.u + '" aria-pressed="' + (s.u === PU) + '" style="--c:var(--s' + g.s + ')"' + (off ? " disabled" : "") + ">" +
        igImg(g) + "<b>" + g.n + "</b><small><i></i>" + ((e ? lineEff(e) : "испорчена") + " · ×" + s.n + (!e ? "" : off ? " · мало для ×" + b : "") + (f === 1 ? " · <em>вялая</em>" : "")).replace(/ · /g, " · ") + "</small></button>";
    });
    K("shelf").innerHTML = h + unk;
  }
  function pickIng() {
    if (pick < 0) return null;
    var s = stOf(PU);
    if (!s || s.n < batchN()) return null;
    return craftStackEff(s, FT());
  }

  // ---------- рисование: мелочи ----------
  function hexAt(x, c, r) {
    x.beginPath();
    for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3, px = c[0] + r * Math.cos(a), py = c[1] + r * Math.sin(a); if (i) x.lineTo(px, py); else x.moveTo(px, py); }
    x.closePath();
  }
  function edge(x, c, r, ids, col) {
    x.beginPath();
    ids.forEach(function (i, j) { var a = i * Math.PI / 3, px = c[0] + r * Math.cos(a), py = c[1] + r * Math.sin(a); if (j) x.lineTo(px, py); else x.moveTo(px, py); });
    x.strokeStyle = col; x.stroke();
  }
  function dpath(x, y, r) { ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.closePath(); }
  function star(x, y, r, col, a) {
    ctx.globalAlpha = a; ctx.beginPath();
    for (var i = 0; i < 8; i++) { var rr = i % 2 ? r * 0.28 : r, an = i * Math.PI / 4 - Math.PI / 2; ctx.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
  }
  function tlabel(t, x, y, col, sz) {
    ctx.globalAlpha = 1; ctx.font = "600 " + sz + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineJoin = "round"; ctx.lineWidth = 4; ctx.strokeStyle = "rgba(3,7,15,.85)"; ctx.strokeText(t, x, y); ctx.fillStyle = col; ctx.fillText(t, x, y);
  }
  function arcText(x, t, a, r, sz, col) {
    x.font = "600 " + sz + "px " + FONT; x.textAlign = "center"; x.textBaseline = "middle";
    var ch = t.split(""), w = ch.map(function (c) { return x.measureText(c).width * 1.06; }), tot = w.reduce(function (s, v) { return s + v; }, 0), bot = Math.sin(a) > 0.2, cum = 0;
    ch.forEach(function (c, i) {
      var d = (tot / 2 - cum - w[i] / 2) / r, th = bot ? a + d : a - d;
      cum += w[i]; x.save(); x.translate(Math.cos(th) * r, Math.sin(th) * r); x.rotate(bot ? th - Math.PI / 2 : th + Math.PI / 2);
      x.lineWidth = 3; x.lineJoin = "round"; x.strokeStyle = "rgba(0,0,0,.85)"; x.strokeText(c, 0, 0.8); x.fillStyle = col; x.fillText(c, 0, 0); x.restore();
    });
  }
  function rock(x, c, r, seed) {
    var R = craftRnd(seed), n = 9, pts = [], i;
    for (i = 0; i < n; i++) { var a = i / n * TAU + R() * 0.35, rr = r * (0.76 + R() * 0.3); pts.push([c[0] + Math.cos(a) * rr, c[1] + Math.sin(a) * rr]); }
    var blob = function (dx, dy) {
      x.beginPath(); x.moveTo((pts[0][0] + pts[1][0]) / 2 + dx, (pts[0][1] + pts[1][1]) / 2 + dy);
      for (var k = 1; k <= n; k++) { var p = pts[k % n], q = pts[(k + 1) % n]; x.quadraticCurveTo(p[0] + dx, p[1] + dy, (p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + dy); }
      x.closePath();
    };
    blob(r * 0.08, r * 0.13); x.fillStyle = "rgba(0,0,0,.5)"; x.fill();
    var gr = x.createRadialGradient(c[0] - r * 0.35, c[1] - r * 0.4, r * 0.1, c[0], c[1], r * 1.1);
    gr.addColorStop(0, "#8f8170"); gr.addColorStop(0.6, "#4a4036"); gr.addColorStop(1, "#221c17");
    blob(0, 0); x.fillStyle = gr; x.fill(); x.strokeStyle = "rgba(0,0,0,.4)"; x.lineWidth = Math.max(1, r * 0.05); x.stroke();
    for (i = 0; i < 4; i++) { x.beginPath(); x.arc(c[0] + (R() - 0.5) * r, c[1] + (R() - 0.5) * r, r * 0.07 + R() * r * 0.05, 0, TAU); x.fillStyle = "rgba(20,15,10,.45)"; x.fill(); }
    x.beginPath(); x.ellipse(c[0] - r * 0.3, c[1] - r * 0.35, r * 0.28, r * 0.14, -0.5, 0, TAU); x.fillStyle = "rgba(255,240,220,.18)"; x.fill();
  }
  function poly(pts, c, w, dash, a) {
    if (pts.length < 2) return;
    ctx.globalAlpha = a == null ? 1 : a; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  }
  function dot(x, y, r, c, a) { ctx.globalAlpha = a == null ? 1 : a; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = c; ctx.fill(); ctx.globalAlpha = 1; }
  function crossMark(x, y, r, c) {
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r);
    ctx.lineCap = "round"; ctx.strokeStyle = BG; ctx.lineWidth = 5.5; ctx.stroke(); ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.stroke();
  }

  // ---------- камера ----------
  function setCam(m, inst) {
    camMode = m;
    // подпись — что сделает нажатие; подсказка объясняет «метку» новичку
    var b = K("zoom"), all = m === "all";
    b.querySelector(".t").textContent = all ? "Ближе к метке" : "Весь котёл";
    b.querySelector("path").setAttribute("d", ICO.zoom + (all ? "M10.5 8v5" : ""));
    b.title = all ? "Приблизить карту к метке — светлому ромбу: это ваше варево, каждая трава сдвигает его к своему сектору" : "Показать котёл целиком: все сектора и кольца";
    b.setAttribute("aria-pressed", String(all)); b.style.visibility = "";
    if (inst || RM) { VR = m === "all" ? MR : VR_F; CAM = camTarget(); }
  }
  function camTarget() {
    if (camMode === "all") return [0, 0];
    var u = TU(PV), L = Math.sqrt(u[0] * u[0] + u[1] * u[1]), M = MR - VR_F + 0.8;
    return L > M ? [u[0] * M / L, u[1] * M / L] : u;
  }
  function geo() {
    var Rc = Math.min(CW, CH) / 2 * 0.86, rimW = Math.max(22, Rc * 0.11), Rl = Rc - rimW;
    return { x: CW / 2, y: CH / 2, Rc: Rc, Rl: Rl, rimW: rimW, s: Rl / VR };
  }
  function unitToHex(u) {
    var q = u[0] / 1.5, r = u[1] / Math.sqrt(3) - q / 2, y = -q - r, rq = Math.round(q), rr = Math.round(r), ry = Math.round(y);
    var dq = Math.abs(rq - q), dr = Math.abs(rr - r), dy = Math.abs(ry - y);
    if (dq > dr && dq > dy) rq = -rr - ry; else if (dr > dy) rr = -rq - ry;
    return [rq, rr];
  }
  function fit() {
    if (!cv) return;
    var r = cv.getBoundingClientRect(), d = dpr();
    CW = r.width; CH = r.height; cv.width = Math.max(1, Math.round(CW * d)); cv.height = Math.max(1, Math.round(CH * d)); ctx.setTransform(d, 0, 0, d, 0, 0);
    RIMK = ""; MAPK = "";
  }

  // ---------- слои: обод (экран), карта и туман (пространство карты) ----------
  function paintRim(g) {
    var d = dpr(), c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(CW * d)); c.height = Math.max(1, Math.round(CH * d));
    var x = c.getContext("2d"), k, gr;
    x.setTransform(d, 0, 0, d, 0, 0);
    x.save(); x.shadowColor = "rgba(0,0,0,.5)"; x.shadowBlur = 16; x.shadowOffsetY = 5; x.beginPath(); x.arc(g.x, g.y, g.Rc, 0, TAU); x.fillStyle = "#10141c"; x.fill(); x.restore();
    gr = x.createRadialGradient(g.x, g.y, g.Rl, g.x, g.y, g.Rc);
    gr.addColorStop(0, "#07090d"); gr.addColorStop(0.3, "#3a4253"); gr.addColorStop(0.62, "#232a37"); gr.addColorStop(1, "#0b0e14");
    x.beginPath(); x.arc(g.x, g.y, g.Rc, 0, TAU); x.arc(g.x, g.y, g.Rl, 0, TAU, true); x.fillStyle = gr; x.fill();
    var lg = x.createLinearGradient(g.x - g.Rc, g.y - g.Rc, g.x + g.Rc * 0.3, g.y + g.Rc * 0.3);
    lg.addColorStop(0, "rgba(255,255,255,.38)"); lg.addColorStop(1, "rgba(255,255,255,0)");
    x.lineWidth = 2; x.strokeStyle = lg; x.beginPath(); x.arc(g.x, g.y, g.Rc - 1.5, 0, TAU); x.stroke();
    var rm = (g.Rl + g.Rc) / 2;
    for (k = 0; k < 6; k++) {
      var a = rad(-120 + k * 60), p = [g.x + Math.cos(a) * rm, g.y + Math.sin(a) * rm];
      x.beginPath(); x.arc(p[0], p[1], g.rimW * 0.15, 0, TAU); x.fillStyle = "#4d566b"; x.fill();
      x.beginPath(); x.arc(p[0] - g.rimW * 0.04, p[1] - g.rimW * 0.05, g.rimW * 0.06, 0, TAU); x.fillStyle = "#a8b2c8"; x.fill();
    }
    x.save(); x.translate(g.x, g.y);
    var fs = Math.round(Math.min(22, g.rimW * 0.62));
    if (!isH()) for (k = 0; k < 6; k++) arcText(x, SECT[k], rad(-90 + k * 60), rm, fs, SC[k]);
    x.restore();
    x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(g.x, g.y, g.Rl, 0, TAU); x.fill(); x.globalCompositeOperation = "source-over";
    x.beginPath(); x.arc(g.x, g.y, g.Rl, 0, TAU); x.strokeStyle = "rgba(0,0,0,.7)"; x.lineWidth = 2; x.stroke();
    x.beginPath(); x.arc(g.x, g.y, g.Rl + 1.5, rad(10), rad(120)); x.strokeStyle = "rgba(255,255,255,.13)"; x.lineWidth = 1.5; x.stroke();
    RIMC = c;
  }
  function ringMarks(x, k, d, M) {
    x.strokeStyle = "rgba(233,239,251,.3)"; x.lineWidth = 1.3 * d; x.lineCap = "round"; x.beginPath();
    var i, j;
    for (i = 0; i < NC; i++) {
      var dd = DI[i];
      if (!dd || dd % 2) continue;
      var p = M(TU(CELLS[i]));
      for (j = 0; j < 6; j++) {
        var n = NB[j][i];
        if (n >= 0 && DI[n] <= dd) continue;
        var u = TU(DIRS[j]), a = Math.atan2(u[1], u[0]);
        x.moveTo(p[0] + Math.cos(a - Math.PI / 6) * k, p[1] + Math.sin(a - Math.PI / 6) * k); x.lineTo(p[0] + Math.cos(a + Math.PI / 6) * k, p[1] + Math.sin(a + Math.PI / 6) * k);
      }
    }
    x.stroke();
    var c0 = M([0, 0]);
    x.beginPath(); x.arc(c0[0], c0[1], k * 0.38, 0, TAU); x.strokeStyle = "rgba(233,239,251,.35)"; x.lineWidth = 1.2 * d; x.stroke();
    x.font = "600 " + Math.round(Math.max(13 * d, k * 0.95)) + "px " + FONT; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "rgba(233,239,251,.96)"; x.lineWidth = 3 * d; x.strokeStyle = "rgba(3,7,15,.75)";
    [1, 2, 3, 4, 5].forEach(function (r) { var m = (2 * r - 0.5) / 2, p2 = M(TU([-m, 2 * m])); x.strokeText(String(r), p2[0], p2[1]); x.fillText(String(r), p2[0], p2[1]); });
  }
  function paintMap(k, d) {
    var S = Math.ceil(2 * MR * k), c = document.createElement("canvas"), i;
    c.width = c.height = S;
    var x = c.getContext("2d"), M = function (u) { return [(u[0] + MR) * k, (u[1] + MR) * k]; }, C = [MR * k, MR * k], R = MR * k, gr, gl = glOk();
    if (!gl) {
      gr = x.createRadialGradient(C[0] - R * 0.25, C[1] - R * 0.3, R * 0.05, C[0], C[1], R);
      gr.addColorStop(0, "#17425f"); gr.addColorStop(0.55, "#0b2038"); gr.addColorStop(1, "#040a16");
      x.beginPath(); x.arc(C[0], C[1], R, 0, TAU); x.fillStyle = gr; x.fill();
    }
    var al = gl ? [0, 0.3, 0.23, 0.18, 0.14, 0.1] : [0, 0.4, 0.31, 0.24, 0.18, 0.13];
    x.lineJoin = "round"; x.lineWidth = 1.1 * d;
    for (i = 0; i < NC; i++) {
      var h = CELLS[i], p = M(TU(h)), r = k * 0.95, s = SECI[i];
      hexAt(x, p, r); x.fillStyle = i === OI ? "rgba(233,239,251,.13)" : rgba(isH() ? "#8fa6bf" : SC[s], al[RI[i]]); x.fill();
      if (SEAM[i] && !isH()) {
        var o = (s + 5) % 6, u0 = TU(h), a = Math.atan2(u0[1], u0[0]), L = k * 1.2,
          nn = [Math.cos(a - Math.PI / 2) * L, Math.sin(a - Math.PI / 2) * L], e = [Math.cos(a) * L, Math.sin(a) * L];
        x.save(); x.beginPath(); x.moveTo(p[0] - e[0], p[1] - e[1]); x.lineTo(p[0] + e[0], p[1] + e[1]); x.lineTo(p[0] + e[0] + nn[0], p[1] + e[1] + nn[1]); x.lineTo(p[0] - e[0] + nn[0], p[1] - e[1] + nn[1]); x.closePath(); x.clip();
        hexAt(x, p, r);
        if (gl) { x.globalCompositeOperation = "destination-out"; x.fill(); x.globalCompositeOperation = "source-over"; } else { x.fillStyle = "#0b2038"; x.fill(); }
        x.fillStyle = rgba(SC[o], al[RI[i]]); x.fill(); x.restore();
      }
      edge(x, p, r, [3, 4, 5, 0], "rgba(255,255,255,.15)"); edge(x, p, r, [0, 1, 2, 3], "rgba(0,0,0,.4)");
    }
    ringMarks(x, k, d, M);
    for (i = 0; i < NC; i++) if (B.blk[i]) { var b = CELLS[i]; rock(x, M(TU(b)), k * 0.62, (b[0] + 20) * 97 + (b[1] + 20)); }
    gr = x.createRadialGradient(C[0], C[1], R * 0.86, C[0], C[1], R); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,.5)");
    x.fillStyle = gr; x.beginPath(); x.arc(C[0], C[1], R, 0, TAU); x.fill();
    MAPC = c; MAPS = k;
  }
  function fogCells() {
    var out = [], c;
    if (isH()) { var see = seeSet(); for (c = 0; c < NC; c++) if (!see[c]) out.push([c, false, 1]); return out; }
    LIST.forEach(function (p, j) {
      if (known(p)) return;
      var th = thinSet().indexOf(p.id) >= 0, cs = craftZoneCells(Z, j, PC.pb, 1);
      for (var i = 0; i < cs.length; i++) out.push([cs[i], th]);
    });
    return out;
  }
  function paintFog(k) {
    var S = Math.ceil(2 * MR * k), t = document.createElement("canvas");
    t.width = t.height = S;
    var x = t.getContext("2d"), M = function (u) { return [(u[0] + MR) * k, (u[1] + MR) * k]; }, fc = fogCells(), n, i;
    for (n = 0; n < fc.length; n++) {
      var c = fc[n][0], th = fc[n][1], hh = fc[n][2], p = M(TU(CELLS[c])), m = th ? 0.45 : 1;
      hexAt(x, p, k * 1.02); x.fillStyle = "rgba(140,150,172," + (hh ? 0.8 : 0.45 * m) + ")"; x.fill();
      var R = craftRnd(c * 31 + 7);
      for (i = 0; i < 3; i++) {
        var q = [p[0] + (R() - 0.5) * k * 0.9, p[1] + (R() - 0.5) * k * 0.9], rr = k * (1 + R() * 0.6), gr = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], rr);
        gr.addColorStop(0, "rgba(226,232,245," + 0.36 * m + ")"); gr.addColorStop(1, "rgba(226,232,245,0)"); x.fillStyle = gr; x.fillRect(q[0] - rr, q[1] - rr, 2 * rr, 2 * rr);
      }
    }
    var c2 = document.createElement("canvas"); c2.width = c2.height = S;
    var y = c2.getContext("2d");
    y.filter = "blur(" + Math.max(1, Math.round(k * 0.14)) + "px)"; y.drawImage(t, 0, 0); y.filter = "none";
    ringMarks(y, k, dpr(), M);
    FOGC = c2;
  }
  function drawTex(g, tex, k) {
    var dx = g.x + (-MR - CAM[0]) * g.s, dy = g.y + (-MR - CAM[1]) * g.s, w = tex.width / k * g.s;
    ctx.drawImage(tex, dx, dy, w, w);
  }

  // ---------- анимации (колбэки вместо async) ----------
  function tween(ms, f, cb) {
    var gen = GEN;
    if (RM || ms <= 0) { f(1); if (cb) cb(gen === GEN); return; }
    var t0 = performance.now();
    var fr = function (t) {
      if (gen !== GEN) { if (cb) cb(false); return; }
      var k = Math.min(1, (t - t0) / ms);
      f(k);
      if (k < 1) requestAnimationFrame(fr); else if (cb) cb(true);
    };
    requestAnimationFrame(fr);
  }
  function wait(ms, cb) { tween(ms, function () {}, cb); }
  function ripple(u, col, r1, dur) { if (!RM) FX.rip.push({ u: [u[0], u[1]], col: col, r1: r1 || 1.6, dur: dur || 0.7, t0: now() }); }
  function burst(u, col, n, sp, kind) {
    if (RM || !AN.fire) return;
    for (var i = 0; i < n; i++) { var a = Math.random() * TAU, v = sp * (0.4 + Math.random() * 0.8); FX.pt.push({ u: [u[0], u[1]], v: [Math.cos(a) * v, Math.sin(a) * v], life: 0.5 + Math.random() * 0.45, age: 0, col: col, sz: 1.8 + Math.random() * 2.4, kind: kind || "drop" }); }
  }
  function swirl(u) {
    if (RM) return;
    FX.sw.push({ u: [u[0], u[1]], t0: now() });
    for (var i = 0; i < 18; i++) FX.pt.push({ c: [u[0], u[1]], u: [u[0], u[1]], a: i / 18 * TAU, rad: 0.8 + Math.random() * 0.6, w: 7 + Math.random() * 3, life: 0.6, age: 0, col: i % 2 ? "#bfe6ff" : "#ffffff", sz: 2.8, kind: "orb" });
  }
  function dropIn(kind, icol, scol, cb) {
    var u = TU(P);
    FX.fall.push({ u: u, kind: kind, col: icol, t0: now(), dur: 0.42 });
    wait(420, function (ok) {
      if (!ok) { cb(false); return; }
      ripple(u, scol, 2.4, 0.9); ripple(u, "#ffffff", 1.3, 0.55); burst(u, scol, 22, 4.2); burst(u, "#ffffff", 6, 2.6);
      cb(true);
    });
  }
  function walkCells(c, cb) {
    var i = 1;
    (function step() {
      if (i >= c.length) { cb(true); return; }
      var a = c[i - 1], b = c[i];
      tween(160, function (k) { var e = ease(k); PV = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]; }, function (ok) {
        if (!ok) { cb(false); return; }
        P = b; PV = [b[0], b[1]]; TR.push(b); markSeen(b); ripple(TU(b), "#bfe6ff", 1.1, 0.5); update();
        i++; step();
      });
    })();
  }
  // АЛХ-ПТ4 (PT-853): удар назван в строке состояния до следующего действия
  var BUMP = null;
  function bumpFx(h, cb, moved) {
    BUMP = { b: B, n: B.steps.length, h: "<b>Метка упёрлась в " + (ci(h) < 0 ? "край котла" : "осадок") + "</b>" + (moved ? "" : " и не сдвинулась") };
    FX.flash.push({ h: h, t0: now() });
    var m = TU(P), b = TU(h);
    burst([m[0] * 0.45 + b[0] * 0.55, m[1] * 0.45 + b[1] * 0.55], "#9a8b78", 12, 2.4, "dust");
    tween(340, function (k) { shake = 1 - k; }, cb);
  }

  // ---------- сброс и действия ----------
  function brewClear() {
    GEN++; BUSY = false;
    ST = { used: [], cost: 0, added: 0, mult: false };
    EQ = { sv: false, heat: false, pick: false };
    HLOG = []; FX.txt = []; FX.rip = []; FX.pt = []; FX.fall = []; FX.flash = []; FX.sw = []; flask = null; shake = 0;
    var r = K("result"); r.hidden = true; r.innerHTML = "";
  }
  // PLAY8-3 (PT-908): начатая варка лежит в персонаже; false — за время записи котёл начали заново
  function brewKeep() {
    var b = B;
    SV.brew = craftBrewSave(B); SV.brew.ed = ED; SV.brew.k = LVK;
    if (isH() && B.steps.length) SV.hused = true;
    saveSV();
    return B === b;
  }
  function brewDrop() { if (SV.brew) { delete SV.brew; saveSV(); } }
  // продолжить сохранённую варку; false — её нет или она не подходит к карте
  function brewResume() {
    var s = SV.brew, b, i;
    if (!s || SV.set.book || s.ed !== ED) return false;
    setLevel();
    b = s.k === LVK ? craftBrewLoad(LV, eqNow(), s) : null;
    if (!b) return false;
    brewClear();
    B = b; TR = B.tr.map(function (c) { return CELLS[c]; }); P = CELLS[B.p]; PV = [P[0], P[1]];
    SEEN = new Uint8Array(NC); for (i = 0; i < TR.length; i++) markSeen(TR[i]);
    ST.used = craftStepNames(B.steps).map(craftIngBy); ST.added = ST.used.length;
    ST.used.forEach(function (g) { ST.cost += g.p; });
    HLOG = B.hl.map(evText).filter(Boolean);
    MAPK = ""; FOGK = "";
    if (B.spoiled) { update(); finishSpoiled(); return true; }
    IGMSG = { n: B.steps.length, h: "Варка продолжается с того же места." };
    BUSY = true; update(); afterAct();  // опасная зона под меткой могла не успеть сработать
    return true;
  }
  function brewStart() { if (!brewResume()) resetAll(); }
  // PLAY8-3 (PT-904): травы из котла не вернуть — сначала вопрос
  function askReset(fn, back) {
    if (!B.steps.length || B.done || typeof showConfirmModal !== "function") { fn(); return; }
    var b = B, L = craftStepNames(B.steps).filter(function (n, i, a) { return a.indexOf(n) === i; });
    showConfirmModal("Вылить начатое варево?", "Травы из\u00a0котла пропадут: " + L.join(", ") + ". В\u00a0Сумку они не\u00a0вернутся.",
      function () { if (B === b) fn(); }, "Вылить", { icon: "trash", onCancel: back });
  }
  function resetAll() {
    var took = stTake();
    brewClear(); brewDrop();
    // новая карта — только если на прежней начинали варить: перезагрузка с пустым котлом её не меняет
    if (isH() && SV.hused) { SV.hseed = (SV.hseed || 0) + 1; SV.hused = false; saveSV(); }
    setLevel();
    B = craftBrewNew(LV, eqNow());
    P = O; PV = [0, 0]; TR = [O]; SEEN = new Uint8Array(NC); markSeen(O);
    MAPK = ""; FOGK = "";
    fillRc(); update();
    if (took) { syncSettings(); renderShelf(); renderProbes(); stRender(); }
  }
  function eqOk(id) {
    if (B.done) return false;
    if (id === "sieve" || id === "heat") return true;
    if (id === "settle") return !B.used.settle && craftAdjStones(B).length > 0;
    if (id === "still") return craftCanStill(B);
    return false;
  }
  function canUse(id) {
    if (BUSY || SV.broken) return false;
    if (id === "stir") return !!B.stirOk;
    if (id === "water") return B.p !== OI;
    if (id === "pour") return !!SV.set.book || B.steps.length > 0;
    if (EQK.indexOf(id) >= 0) return !!SV.eq[id] && eqOk(id);
    return true;
  }
  function doDrop() {
    if (pick < 0 || B.done || BUSY || SV.broken) return;
    var g = pickIng();
    if (!g) return;
    var s = stOf(PU), sv = EQ.sv, ht = EQ.heat, mort = ST.mult, b = batchN();
    EQ.sv = false; EQ.heat = false; ST.mult = false;
    s.n -= b;
    if (s.n <= 0) { SV.inv = SV.inv.filter(function (x) { return x !== s; }); pick = -1; PU = ""; }
    saveSV();
    var nw = !kP(g.n);
    igMark("f", g.n); igMark("u", g.n); saveSV();
    var r = craftBrewAdd(B, g, { mortar: mort, sieve: sv, heat: ht });
    IGMSG = nw ? { n: B.steps.length, h: "Узнали: <b>" + g.n + "</b> — " + ingLine(g) + ". Записано в Книгу" } :
      g.tag === "вялая" && r.stopD < 0 && r.cells[r.cells.length - 1] === r.cells[0] ? { n: B.steps.length, h: "<b>" + g.n + "</b> вялая: ход ушёл в увод, метка осталась на месте." } : null;
    ST.used.push(g); ST.cost += g.p; ST.added++;
    if (!brewKeep()) return;
    var cells = r.cells.map(function (i) { return CELLS[i]; }), gen = GEN;
    BUSY = true; renderShelf(); update();
    dropIn(g.cat, RARC[g.r || 0], SC[g.s], function (ok) {
      if (!ok || gen !== GEN) return;
      walkCells(cells, function (ok2) {
        if (!ok2 || gen !== GEN) return;
        var fin = function (ok3) { if (!ok3 || gen !== GEN) return; afterAct(); };
        if (r.stopD >= 0) { var e = cells[cells.length - 1]; bumpFx([e[0] + DIRS[r.stopD][0], e[1] + DIRS[r.stopD][1]], fin, cells.length > 1); } else fin(true);
      });
    });
  }
  function doStir() {
    if (B.done || BUSY || !B.stirOk || SV.broken) return;
    var v = B.lastV, a = P, gen = GEN, nx = [a[0] + DIRS[v][0], a[1] + DIRS[v][1]], r = craftBrewStir(B);
    if (!r || !brewKeep()) return;
    BUSY = true; update(); swirl(TU(P));
    wait(380, function (ok) {
      if (!ok || gen !== GEN) return;
      var fin = function (ok2) { if (!ok2 || gen !== GEN) return; afterAct(); };
      if (r.bump) bumpFx(nx, fin); else walkCells([a, nx], fin);
    });
  }
  function doWater() {
    if (B.done || BUSY || B.p === OI || SV.broken) return;
    var a = P, gen = GEN, nx = CELLS[TOC[B.p]], r = craftBrewWater(B);
    if (!r || !brewKeep()) return;
    BUSY = true; update();
    dropIn("w", "#6cc4ff", "#6cc4ff", function (ok) {
      if (!ok || gen !== GEN) return;
      var fin = function (ok2) { if (!ok2 || gen !== GEN) return; afterAct(); };
      if (r.bump) bumpFx(nx, fin); else walkCells([a, nx], fin);
    });
  }
  function doStill() {
    if (!canUse("still")) return;
    var a = P, gen = GEN, r = craftBrewStill(B);
    if (!r || !brewKeep()) return;
    var b = CELLS[r.cell];
    BUSY = true; update(); burst(TU(a), "#bfe6ff", 12, 3);
    tween(420, function (k) { var e = ease(k); PV = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]; }, function (ok) {
      if (!ok || gen !== GEN) return;
      P = b; PV = [b[0], b[1]]; TR.push(b); markSeen(b); ripple(TU(b), "#bfe6ff", 1.8, 0.6); afterAct();
    });
  }
  function doSettle() {
    if (!canUse("settle")) return;
    var a = craftAdjStones(B);
    if (a.length === 1) { settleAt(a[0]); return; }
    EQ.pick = !EQ.pick; update();
  }
  function settleAt(c) {
    if (B.done || BUSY) return;
    var gen = GEN, r = craftBrewSettle(B, c);
    if (!r || !brewKeep()) return;
    EQ.pick = false; BUSY = true; MAPK = ""; update();
    burst(TU(CELLS[c]), "#9a8b78", 20, 3, "dust"); ripple(TU(CELLS[c]), "#cfd6e6", 1.6, 0.6);
    wait(380, function (ok) { if (!ok || gen !== GEN) return; afterAct(); });
  }
  function afterAct() {
    shake = 0;
    var gen = GEN;
    hazStep(function (ended) { if (ended || gen !== GEN) return; BUSY = false; update(); });
  }
  function hzLog(s) { HLOG.push(s); renderHz(); }
  // строка журнала по событию опасной зоны
  function evText(ev) {
    var t = ev.t, nm = ev.name, r = ev.rolls || [], adv = r.length > 1, s, sum = 0, i;
    if (t === CRAFT_HZ.mud) return "";
    if (ev.safe) return "<b>" + nm + "</b>: алхимический котёл не трескается.";
    if (ev.warn) return "<b>" + nm + "</b> (кольцо " + ev.ring + "): на лёгком — только предупреждение. На обычном здесь " + hzEff(t, "n") + ".";
    s = "<b>" + nm + "</b> (кольцо " + ev.ring + "): спасбросок " + (ev.save === "l" ? "Лов" : "Тел") + " к20 [" + (adv ? r[0] + ", " + r[1] + " — преимущество" : r[0]) + "] " +
      (ev.bonus < 0 ? "− " + (-ev.bonus) : "+ " + ev.bonus) + " = <b>" + ev.total + "</b> против Сл " + ev.dc + " — " + (ev.ok ? "успех" : "провал");
    if (ev.dice) {
      for (i = 0; i < ev.dice.length; i++) sum += ev.dice[i];
      s += "; " + HZDT[t] + " " + ev.dice.length + "к6 [" + ev.dice.join(", ") + "] = " + sum + (ev.ok ? ", половина — " : " — ") + "<b>" + ev.dmg + "</b>";
      if (ev.poisoned) s += "; <b>Отравлен</b> до конца короткого отдыха";
    }
    if (ev.broken) s += "; провал на 5+ — <b>набор повреждён</b>";
    return s + ".";
  }
  // опасная зона под меткой: правила — craftHazStep, здесь только строки журнала и эффекты
  function hazStep(done) {
    var c = B.p, ev = craftHazStep(B, { diff: SV.diff, save: SV.sb });
    if (!ev) { done(false); return; }
    var t = ev.t, u = TU(CELLS[c]), col = HZC[t], fx;
    if (ev.broken) SV.broken = true;
    if (!brewKeep()) { done(true); return; }
    if (ev.spoiled && t === CRAFT_HZ.mud) { finishSpoiled(); done(true); return; }
    hzLog(evText(ev));
    if (ev.safe) { done(false); return; }
    if (ev.warn) { ripple(u, col, 2, 0.7); done(false); return; }
    fx = ev.dice ? "−" + ev.dmg : ev.ok ? "успех" : "провал";
    hzToSheet(ev);
    FX.txt.push({ u: u, s: fx, col: col, t0: now() }); ripple(u, col, 2.4, 0.8); burst(u, col, 16, 3.4);
    wait(650, function (ok) {
      if (!ok) { done(true); return; }
      if (ev.spoiled) { finishSpoiled(); done(true); return; }
      done(false);
    });
  }
  // АУД6-3 (K2): урон — в хиты листа (сопротивления, временные хиты, отмена — quickHP), «Отравлен» — в состояния
  function hzToSheet(ev) {
    var ch = curCh();
    if (!ch) return;
    if (ev.dmg > 0 && typeof quickHP === "function") quickHP(-ev.dmg, "Котёл алхимика: " + ev.name, { type: ev.dmgType });
    if (ev.poisoned && (ch.conditions || []).indexOf("poisoned") < 0 && typeof toggleCondition === "function") toggleCondition("poisoned");
  }
  // починка: ½ цены набора алхимика (50 зм) и день работы
  var FIXGP = 25;
  function repairKit() {
    var ch = curCh(), nc = ch && craftPayCoins(ch.coins, FIXGP);
    if (!nc) return;
    setCoins(ch, nc); SV.broken = false;
    var r = craftAdvance(SV, 1), x = [];
    if (r.wilted.length) x.push("завяло: " + r.wilted.join(", "));
    if (r.spoiled.length) x.push("испортилось: " + r.spoiled.join(", "));
    if (PU && !stOf(PU)) { PU = ""; pick = -1; }
    saveSV(); fillRc(); renderShelf(); update();
    if (window.AppLog) AppLog.action("craft", "починка набора: " + gp(FIXGP) + ", день " + (r.day + 1));
    if (typeof showToast === "function") showToast("Набор починен: " + gp(FIXGP) + " и\u00a01\u00a0день" + (x.length ? "; " + x.join("; ") : ""), "success");
  }
  function renderHz() {
    var el = K("hzlog");
    if (!el) return;
    if (SV.broken) {
      var ch = curCh(), poor = !ch || !craftPayCoins(ch.coins, FIXGP);
      el.innerHTML = '<p><b>Набор повреждён</b> — варить нельзя. Починка — ½ цены набора (' + gp(FIXGP) + ") и 1 день." + (poor ? " Не хватает золота: есть " + gp(craftCoinsGp(ch && ch.coins)) + "." : "") + '</p><button type="button" class="act" id="kt-repair"' + (poor ? " disabled" : "") + ">Починить набор</button>";
      K("repair").onclick = repairKit;
      return;
    }
    el.innerHTML = HLOG.length && !B.done ? "<p>" + HLOG[HLOG.length - 1] + '</p><p class="note">За варку: урон ' + B.dmg + (B.poisoned ? " · «Отравлен»" : "") + " · провалов " + B.hf + "</p>" : "";
  }

  // ---------- разлив и итог ----------
  function pourCtx() { return { list: LIST, Z: Z, bm: PC.pb, cat: catHas, known: known, rcId: SV.rc }; }
  function pourCalc() {
    var r = craftPour(B, pourCtx()), c = B.p, bm = PC.pb, t = CRAFT_TIERS[craftBmKey(bm)], o = { q: r.q, name: "Мутное варево", why: [], col: "#6d5c3d", unk: false, j: r.j, p: r.p };
    if (r.j < 0) { o.why.push(r.why === "center" ? "Метка в центре: варево чистое, ни одно место не задето — провал." : "Метка вне всех зон — здесь ничего не создаётся, провал."); return o; }
    var p = r.p, k = known(p), d = Z.dz[c];
    o.why.push((k ? "Зона «" + p.n + "»" : "Зона неизученного места") + ": кольцо " + p.ring + " (" + RINGN[p.ring] + "), сектор «" + SECT[p.s] + "», до цели " + d + " " + plural(d, "клетка", "клетки", "клеток") +
      "; при БМ +" + craftBmKey(bm) + " «Отличное» — " + (t[0] ? "до " + t[0] : "точно в цель") + ", «Хорошее» — до " + t[1] + ", «Годное» — до " + t[2] + ".");
    if (r.why === "cat") {
      o.why.unshift("Здесь что-то есть — нужен особый ингредиент." + (k ? " Катализатор: " + p.c + "." : " Туман над местом редеет."));
      if (!k && thinSet().indexOf(p.id) < 0) { thinSet().push(p.id); saveSV(); FOGK = ""; }
    } else if (r.why === "key") o.why.unshift("В котле нет травы сектора «" + SECT[p.s] + "» — без ключа зелье не выходит.");
    else {
      o.name = k ? p.n : "Непонятное зелье"; o.col = SC[p.s]; o.unk = !k;
      if (!k) o.why.push("Что это — покажет опознание: догадка по составу, проверка набора, глоток, бросок, «Опознание» или короткий отдых.");
      if (r.other) {
        var R = LIST[recJ()];
        o.why.push("Рецепт — «" + (R ? R.n : "") + "», но метка в зоне другого места: выходит то, что здесь (А-15)." + (r.pricier ? " Оно дороже оплаченного: проект продлевается на разницу дней и золота своей редакции (моё)." : ""));
      }
      var pr = parOf(r.j, bm);
      if (k && pr < 255) o.why.push(r.q === 3 && B.acts <= pr ? "Лучшее решение для этого места." : "«Отличное» здесь берётся за " + pr + " " + plural(pr, "действие", "действия", "действий") + ".");
    }
    return o;
  }
  function doPour() {
    if (SV.set.book) { bookPour(); return; }
    if (B.done || BUSY || SV.broken || !B.steps.length) return;
    if (!isH()) SV.lastSet[ED] = B.steps.slice(); saveSV(); NBRUN = 0; nbBtn();
    var gen = GEN, o = pourCalc();
    BUSY = true; update();
    flask = { q: o.q, t0: now(), col: o.col, unk: o.unk }; swirl(TU(P));
    wait(1750, function (ok) { if (!ok || gen !== GEN) return; BUSY = false; showResult(o); });
  }
  function finishSpoiled() {
    var mud = B.spoiled === "mud", o = craftPour(B, pourCtx());
    o.name = mud ? "Мутное варево" : "Испорченное варево"; o.col = "#6d5c3d"; o.unk = false;
    o.why = [mud ? "Метка встала в Муть — варево испорчено, провал (Р-3)." : (SV.diff === "h" ? "На трудном любой проваленный спасбросок опасной зоны портит варево." : "Второй проваленный спасбросок за варку — варево испорчено.")];
    BUSY = false; showResult(o);
  }
  function hzSum(o) {
    var h = "", n = batchN();
    if (HLOG.length) h += '<div class="hzsum"><p class="lbl">Опасные зоны за варку</p><ul>' + HLOG.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul><p class="note">Итого: урон <b>' + B.dmg + "</b>" + (B.dmg ? " — учтён в хитах листа" : "") + (B.poisoned ? " · «Отравлен» отмечен в состояниях, после короткого отдыха снимите" : "") + " · провалов " + B.hf + (B.broken ? " · набор повреждён: починка ½ цены набора, 1 день" : "") + ".</p></div>";
    if (o.q && SV.rc && n > 1) h += '<p class="note">Партия ×' + n + " (котёл " + CRAFT_POTS[SV.eq.pot].n + "): " + n + " " + plural(n, "доза", "дозы", "доз") + "; дни и золото по книге × " + n + ", ингредиенты × " + n + " — " + gp(ST.cost * n) + ".</p>";
    return h;
  }
  // АЛХ-9: вышедшее зелье — в инвентарь персонажа (категория «Зелья»), одинаковые складываются в стопку
  function payAndGive(p, n, q) { var pb = payBook(p, n); return pb.html + (pb.ok ? giveInv(p, n, q, false) : ""); }
  function giveInv(p, n, q, probe) {
    var ch = typeof getCurrentChar === "function" ? getCurrentChar() : null;
    if (!ch || ch.id !== CHID || !p || n < 1) return "";
    var inv = ch.inventory || (ch.inventory = {}), L = inv.potion || (inv.potion = []);
    var name = p.n + (probe ? " (проба)" : ""), it = null, i;
    for (i = 0; i < L.length; i++) if (L[i] && L[i].name === name && (!/качество «/.test(L[i].desc || "") || L[i].desc.indexOf("качество «" + QN[q] + "»") >= 0)) { it = L[i]; break; }
    if (it) it.qty = (parseInt(it.qty, 10) || 0) + n;
    else L.push({ name: name, qty: n, weight: 0.5, desc: "Сварено в котле, качество «" + QN[q] + "»" + (q === 3 ? ", мастерская работа" : "") + ". Эффект: " + craftEffect(p, probe, ED) + "." });
    if (typeof saveToLocal === "function") saveToLocal();
    if (typeof renderInventory === "function") renderInventory();
    if (window.AppLog) AppLog.action("craft", "в инвентарь: " + name + " ×" + n);
    return '<p class="note">В инвентарь: «' + esc(name) + "» ×" + n + ".</p>";
  }
  // возврат сырья по качеству (Р-2): провал ½, 10 % или 25 % цены трав всей партии
  function refund(q) {
    var ch = curCh(), g = craftR2(ST.cost * batchN() * (q === 3 ? 0.25 : q === 2 ? 0.1 : 0.5));
    if (!ch) return 0;
    if (g > 0) { setCoins(ch, craftAddCoins(ch.coins, g)); saveSV(); }
    return g;
  }
  function showResult(o) {
    B.done = true; brewDrop();
    if (o.q && o.j >= 0 && o.p && o.p.c) { SV.inv = craftTake(SV.inv, o.p.c, batchN(), FT()).inv; saveSV(); renderShelf(); }
    if (o.q && o.j >= 0) {
      var pid = LIST[o.j].id;
      craftStepNames(B.steps).forEach(function (n) { igZ(n, pid); });
      if (LIST[o.j].c) { igMark("f", LIST[o.j].c); igZ(LIST[o.j].c, pid); }
      saveSV();
    }
    var trial = !SV.rc, cons, backG = 0, ix = identAfterPour(o);
    if (o.q && o.j >= 0 && !o.unk) {
      var pb = trial ? { ok: true, html: "" } : payBook(LIST[o.j], batchN());
      ix.html = (ix.html || "") + pb.html + (pb.ok ? giveInv(LIST[o.j], batchN(), o.q, trial) : "");
      // АУД6-3 (K4): работа не оплачена — зелье ждёт среди проб
      if (!pb.ok) { var w = bagPut(LIST[o.j], o.q, false, true); ix.html += '<p class="note">Зелье ждёт среди проб: выполните условие и заберите.</p>'; ix.btn = '<button type="button" class="act" data-ident="' + w.u + '">Доплатить и забрать</button>'; }
      if (!trial && o.q > 1) backG = refund(o.q);
    }
    if (!o.q) { backG = refund(0); cons = (o.j >= 0 || SV.rc ? "" : "Пробная варка: только ингредиенты и 1 час (моё). ") + "Ингредиенты испорчены." + (backG ? " Возвращена ½ их стоимости: " + gp(backG) + " — в монеты листа." : ""); }
    else cons = ix.cons || ["", "Зелье по книге.", "За качество «" + QN[2] + "» сбережено 10 % трав: " + gp(backG) + " — в монеты листа.", "За качество «" + QN[3] + "» сбережено 25 % трав: " + gp(backG) + " — в монеты листа, и метка «мастерская работа»."][o.q];
    var r = K("result");
    r.setAttribute("data-q", String(o.q));
    r.innerHTML = '<p class="qword">' + QN[o.q] + '</p><p class="pname">' + o.name + "</p>" + o.why.map(function (w) { return "<p>" + w + "</p>"; }).join("") + (ix.html || "") + hzSum(o) +
      '<p class="note">' + cons + '</p><p class="note">Действий: ' + B.acts + " · ингредиентов: " + ST.used.length + " на " + gp(ST.cost) + "</p>" + (ix.btn || "") + '<button type="button" class="act" id="kt-again">Сварить ещё</button>';
    r.hidden = false; K("again").onclick = resetAll;
    var ib = r.querySelectorAll("[data-ident]"), n;
    for (n = 0; n < ib.length; n++) ib[n].onclick = function () { openSheet(this.getAttribute("data-ident")); };
    ib = r.querySelectorAll("[data-bk]");
    for (n = 0; n < ib.length; n++) ib[n].onclick = function () { bkOpen("pots", this.getAttribute("data-bk")); };
    update();
    try { r.scrollIntoView({ block: "nearest", behavior: RM ? "auto" : "smooth" }); } catch (e) { /* не страшно */ }
  }

  // ---------- «Набор»: травы сеткой, выбранное висит на бечёвке по порядку, «В котёл» бросает подряд ----------
  var NQ = [], NBS = -1, NBRUN = 0, NBOPEN = false, NBNOTE = "";
  var NBACT = { "помешать": "stir", "вода": "water", "перегнать": "still", "отстоять": "settle" };
  function nbCap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function nbUsed(u) { return NQ.filter(function (x) { return x.nm && x.u === u; }).length; }
  function nbLeft(s) { return Math.floor(s.n / batchN()) - nbUsed(s.u); }
  function bookEd() { return SV.book[ED] || (SV.book[ED] = {}); }
  // подходящая стопка: сначала свежая обычная, потом отборная, потом вялая
  function nbStack(nm) {
    var T = FT(), w = function (s) { return craftFresh(s, T) === 1 ? 2 : s.sel ? 1 : 0; };
    return SV.inv.filter(function (s) { return s.nm === nm && craftFresh(s, T) !== 2 && nbLeft(s) > 0; })
      .sort(function (a, b) { return w(a) - w(b) || b.age - a.age; })[0] || null;
  }
  function nbParse(st) {
    st = String(st);
    if (NBACT[st]) return { a: st };
    var nm = st.replace(/ \+.*$/, "").replace(/×$/, "");
    return craftIngBy(nm) ? { nm: nm, u: "", m: /×/.test(st), h: / \+жар/.test(st), s: / \+сито/.test(st) } : null;
  }
  // что повторить: лучшая запись выбранного рецепта, иначе прошлая варка; на трудном карта каждый раз новая — повторять нечего
  function nbPast() {
    if (isH()) return null;
    var rj = recJ(), e = rj >= 0 ? bookEd()[SV.rc] : null, l = SV.lastSet[ED];
    if (e && e.best && !e.best.h) return { st: e.best.steps, t: "Лучший состав из Книги: " + LIST[rj].n, s: "лучший состав" };
    return l && l.length ? { st: l, t: "Состав прошлой варки", s: "прошлая варка" } : null;
  }
  // горелки или сита нет — снять пометку с трав на нити, вернуть, чего не хватило
  function nbStrip() {
    var h = false, s = false;
    NQ.forEach(function (x) { if (x.h && !SV.eq.heat) { x.h = false; h = true; } if (x.s && !SV.eq.sieve) { x.s = false; s = true; } });
    return h || s ? "Нет " + [h ? "горелки" : "", s ? "сита" : ""].filter(Boolean).join(" и ") + " — метка пройдёт иначе." : "";
  }
  function nbFill() {
    var p = nbPast(), miss = {}, wilt = false, noEq, T = FT();
    if (!p) return;
    NQ = []; NBS = -1;
    p.st.forEach(function (st) {
      var x = nbParse(st);
      if (!x) return;
      if (x.nm) {
        var s = nbStack(x.nm);
        if (!s) { miss[x.nm] = (miss[x.nm] || 0) + batchN(); return; }
        x.u = s.u; if (craftFresh(s, T) === 1) wilt = true;
      }
      NQ.push(x);
    });
    var m = Object.keys(miss);
    noEq = nbStrip();
    NBNOTE = (m.length ? "Не хватает: " + m.map(function (k) { return k + " ×" + miss[k]; }).join(", ") + "." : wilt ? "Есть вялые травы — метка пройдёт иначе." : "") + (noEq ? " " + noEq : "");
    nbRender(); nbScroll();
  }
  function nbAdd(nm, u) { NQ.push({ nm: nm, u: u, m: false, h: false, s: false }); NBS = -1; NBNOTE = ""; nbRender(NQ.length - 1); nbScroll(); }
  function nbTo(el, x) { try { el.scrollTo({ left: x, behavior: RM ? "auto" : "smooth" }); } catch (e) { el.scrollLeft = x; } }
  function nbScroll() { var r = K("nbrope"); nbTo(r, r.scrollWidth); }
  function nbCards() {
    var f = K("nbsec").getAttribute("data-f"), T = FT(), h = "", s;
    for (s = 0; s < 6; s++) {
      if (f !== "a" && +f !== s) continue;
      var L = SV.inv.filter(function (x) { var g = craftIngBy(x.nm); return g && g.s === s && kP(x.nm); }).sort(byOrd);
      if (!L.length) continue;
      h += '<section class="nb-g" style="--c:var(--s' + s + ')"><h3>' + SECT[s] + '</h3><div class="nb-grid">' + L.map(function (x) {
        var g = craftIngBy(x.nm), e = craftStackEff(x, T), fr = craftFresh(x, T), left = nbLeft(x), k = nbUsed(x.u), off = !e || left < 1, ef = e ? lineEff(e) : "испорчена";
        return '<button type="button" class="nb-i" data-nm="' + x.nm + '" data-u="' + x.u + '" style="--rr:' + (g.r ? "var(--r" + g.r + ")" : "transparent") + '"' + (off ? " disabled" : "") + (k ? ' data-k="1"' : "") +
          ' aria-label="' + x.nm + ", " + ef + ", осталось " + Math.max(0, left) + (k ? ", в наборе " + k : "") + '">' + igImg(g) + "<b>" + x.nm + "</b><small>" + ef.replace(/ →/g, " →") + (e && fr === 1 ? " · <em>вялая</em>" : "") + "</small>" +
          '<i class="nb-n">×' + Math.max(0, left) + (k ? " <em>· взято " + k + "</em>" : "") + "</i></button>";
      }).join("") + "</div></section>";
    }
    var U = f === "a" ? SV.inv.filter(function (x) { return craftIngBy(x.nm) && !kP(x.nm); }).sort(byOrd) : [];
    if (U.length) h += '<section class="nb-g" style="--c:var(--mute)"><h3>Свойство неизвестно</h3><div class="nb-grid">' + U.map(function (x) {
      var g = craftIngBy(x.nm), left = nbLeft(x), k = nbUsed(x.u), off = craftFresh(x, T) === 2 || left < 1;
      return '<button type="button" class="nb-i" data-nm="' + x.nm + '" data-u="' + x.u + '" style="--rr:transparent"' + (off ? " disabled" : "") + (k ? ' data-k="1"' : "") +
        ' aria-label="' + x.nm + ", свойство неизвестно, осталось " + Math.max(0, left) + '">' + igImg(g) + "<b>" + x.nm + "</b><small>бросьте — запишется</small>" +
        '<i class="nb-n">×' + Math.max(0, left) + (k ? " <em>· взято " + k + "</em>" : "") + "</i></button>";
    }).join("") + "</div></section>";
    return h || '<p class="note">В этом секторе пусто — травы собирают в Окрестностях.</p>';
  }
  // АЛХ-ПТ4 (PT-843, 853): прогон нити от метки — какие броски упрутся; туман «Трудного» и неизвестные свойства не выдаём
  function nbAhead() {
    var out = { s: [], e: [] }, G = CRAFT_G, S = craftBrewNew(LV, eqNow()), see = isH() ? seeSet() : null, i, k;
    if (B.done && isH()) return out;
    if (!B.done) { for (k in B) S[k] = B[k]; S.tr = B.tr.slice(); S.steps = B.steps.slice(); S.herbs = {}; S.used = { still: B.used.still, settle: B.used.settle }; }
    for (i = 0; i < NQ.length; i++) {
      var x = NQ[i], from = S.p, hit = null, r;
      if (x.nm) {
        var s = kP(x.nm) ? stOf(x.u) : null, g = s && craftStackEff(s, FT());
        if (!g) break;
        r = craftBrewAdd(S, g, { mortar: x.m, heat: x.h && SV.eq.heat, sieve: x.s && SV.eq.sieve });
        if (r.stopD >= 0) hit = G.NB[r.stopD][S.p];
      } else if (x.a === "помешать") { k = S.lastV; r = craftBrewStir(S); if (!r) break; if (r.bump) hit = G.NB[k][from]; }
      else if (x.a === "вода") { r = craftBrewWater(S); if (!r) break; if (r.bump) hit = G.TOC[from]; }
      else if (x.a === "перегнать") { if (!craftBrewStill(S)) break; }
      else { k = craftAdjStones(S); if (k.length !== 1 || !craftBrewSettle(S, k[0])) break; }
      if (hit === null) continue;
      if (hit >= 0 && see && !see[hit]) break;
      (hit < 0 ? out.e : out.s).push(i + 1);
    }
    return out;
  }
  function nbWarn() {
    var a = nbAhead(), x = [];
    if (a.s.length) x.push("в осадок — " + (a.s.length > 1 ? "шаги " : "шаг ") + a.s.join(", "));
    if (a.e.length) x.push("в край котла — " + (a.e.length > 1 ? "шаги " : "шаг ") + a.e.join(", "));
    return x.length ? "Метка упрётся " + x.join("; ") + "." : "";
  }
  function nbRender(fresh) {
    if (!NBOPEN) { nbBtn(); return; }
    var nb = K("nb"), R = K("nbrope"), ae = document.activeElement, foc = ae && ae.closest && nb.contains(ae) ? ae.closest("[data-nm],[data-x],[data-do]") : null, key = "", T = FT(), i;
    if (foc) key = foc.hasAttribute("data-nm") ? '[data-nm="' + foc.getAttribute("data-nm") + '"][data-u="' + foc.getAttribute("data-u") + '"]' : foc.hasAttribute("data-do") ? '[data-do="' + foc.getAttribute("data-do") + '"]' : '[data-x="' + (NBS >= 0 ? NBS : foc.getAttribute("data-x")) + '"]';
    K("nbgrid").innerHTML = nbCards();
    nb.setAttribute("data-e", NQ.length ? "0" : "1");
    var W = Math.max(R.clientWidth, NQ.length * 80 + 56), sag = function (x) { return 14 + 26 * 4 * (x / W) * (1 - x / W); }, d = "M0 14";
    for (i = 1; i <= 24; i++) d += " L" + (W * i / 24).toFixed(1) + " " + sag(W * i / 24).toFixed(1);
    var x0 = NQ.length * 80 + 56 < R.clientWidth ? (W - NQ.length * 80) / 2 : 28;
    R.innerHTML = '<div class="nb-line" style="width:' + W + 'px"><svg width="' + W + '" height="60" aria-hidden="true"><path d="' + d + '" class="r1"/><path d="' + d + '" class="r2"/></svg><ol>' + NQ.map(function (x, i) {
      var cx = x0 + i * 80 + 40, gg = x.nm ? craftIngBy(x.nm) : null, t = x.nm || nbCap(x.a), mk = [x.m ? "ступка" : "", x.h ? "жар" : "", x.s ? "сито" : ""].filter(Boolean).join(", "),
        st = x.u ? stOf(x.u) : null, wl = st && craftFresh(st, T) === 1, up = gg && gg.cat === "Т" && ["Мандрагора", "Смолистая хвоя"].indexOf(x.nm) < 0;
      return '<li style="left:' + (cx - 40) + "px;top:" + sag(cx).toFixed(1) + 'px"><button type="button" class="nb-h' + (i === fresh ? " new" : "") + (up ? " up" : "") + '" data-x="' + i + '" aria-pressed="' + (i === NBS) + '" aria-label="' + (i + 1) + ": " + t + (mk ? ", " + mk : "") + (wl ? ", вялая" : "") + '" title="' + t + '">' +
        (gg ? igImg(gg) : '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICO[NBACT[x.a]] + '"/></svg>') + "<small><b>" + (i + 1) + "</b>" + (mk ? " " + mk : gg ? "" : " " + x.a) + "</small></button></li>";
    }).join("") + "</ol></div>";
    var warn = nbWarn(), it = NQ[NBS], bt = function (k, t, o) { return '<button type="button" class="act" data-do="' + k + '"' + (o && o.off ? " disabled" : "") + (o && "on" in o ? ' aria-pressed="' + o.on + '"' : "") + ">" + t + "</button>"; };
    K("nbacts").innerHTML = it ? '<span class="nb-t">' + (NBS + 1) + ". " + (it.nm || nbCap(it.a)) + (it.u && stOf(it.u) && craftFresh(stOf(it.u), T) === 1 ? " · вялая" : "") + (warn ? "<br><em>" + warn + "</em>" : "") + "</span>" +
      bt("l", "Раньше", { off: NBS === 0 }) + bt("r", "Позже", { off: NBS === NQ.length - 1 }) +
      (it.nm ? bt("m", "Ступка ×" + fmt(CRAFT_MOV.mortar, 1), { on: !!it.m }) + (SV.eq.heat ? bt("h", "Жар", { on: !!it.h }) : "") + (SV.eq.sieve ? bt("s", "Сито", { on: !!it.s }) : "") : "") + bt("x", "Снять")
      : '<span class="nb-t">' + (warn ? (NBNOTE ? NBNOTE + " " : "") + "<em>" + warn + "</em>" : NBNOTE || (NQ.length ? "Коснитесь травы на нити, чтобы её переставить." : "Коснитесь травы — она повиснет на нити.")) + "</span>" +
      (NQ.length ? bt("st", "+ помешать") + bt("wa", "+ вода") + (SV.eq.still ? bt("di", "+ перегнать") : "") + bt("cl", "Снять всё") : "");
    if (NBS >= 0) nbTo(R, x0 + NBS * 80 + 40 - R.clientWidth / 2);
    var p = nbPast(), pb = K("nbpast"), go = K("nbgo");
    pb.hidden = !p; pb.title = p ? p.t : ""; pb.innerHTML = "Повторить" + (p ? "<small>" + p.s + "</small>" : "");
    go.disabled = !NQ.length || BUSY || SV.broken || NBRUN > 0;
    go.querySelector("span").textContent = SV.broken ? "Набор алхимика сломан" : NQ.length ? "В котёл · " + NQ.length : "В котёл";
    if (key) { var el = nb.querySelector(key + ":not(:disabled)"); if (el && el !== document.activeElement) try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
    nbBtn();
  }
  function nbBtn() {
    var b = K("nbopen");
    if (!b) return;
    b.querySelector(".t").textContent = NBRUN ? "Остановить" : NQ.length ? "Набор · " + NQ.length : "Набор";
    b.querySelector(".fc").textContent = NBRUN ? "осталось " + NQ.length : NQ.length ? "висит на нити" : "бросить травы подряд";
  }
  function nbInert(on) {
    var c = K("pane").children, i;
    for (i = 0; i < c.length; i++) if (c[i].id !== "kt-nb") { c[i].inert = on; if (on) c[i].setAttribute("aria-hidden", "true"); else c[i].removeAttribute("aria-hidden"); }
  }
  function nbOpen() {
    if (NBRUN) { NBRUN = 0; nbBtn(); return; }
    if (BUSY) return;
    NBOPEN = true; NBS = -1; NBNOTE = "";
    NQ = NQ.filter(function (x) { return !x.nm || !x.u || stOf(x.u); });
    NBNOTE = nbStrip();
    K("nb").hidden = false; nbInert(true); navMark();
    nbRender(); K("nbback").focus();
  }
  function nbClose() {
    if (!NBOPEN) return;
    NBOPEN = false; K("nb").hidden = true; nbInert(false); navMark();
    nbBtn(); K("nbopen").focus();
  }
  // ждём, пока котёл освободится: true — можно бросать дальше, false — варка кончилась или сброшена
  function nbIdle(gen, cb) { var f = function () { if (gen !== GEN || !BUSY || B.done) cb(gen === GEN && !B.done); else setTimeout(f, 60); }; f(); }
  function nbGo() {
    if (!NQ.length || BUSY || SV.broken) return;
    nbClose();
    if (B.done) resetAll();
    var gen = GEN, run = NBRUN = Date.now(), stop = "";
    var finish = function () {
      if (NBRUN === run) NBRUN = 0;
      if (gen === GEN) { pick = -1; PU = ""; renderShelf(); update(); if (stop) K("status").textContent = stop + (NQ.length ? " Осталось на нити: " + NQ.length + "." : ""); }
      nbBtn();
    };
    var step = function () {
      if (!NQ.length || NBRUN !== run || gen !== GEN) { finish(); return; }
      var x = NQ[0];
      if (SV.broken) { stop = "Набор алхимика сломан."; finish(); return; }
      if (x.a) {
        var id = NBACT[x.a];
        if (!canUse(id)) { stop = "«" + nbCap(x.a) + "» сейчас нельзя."; finish(); return; }
        NQ.shift();
        ({ stir: doStir, water: doWater, still: doStill, settle: doSettle })[id]();
        if (EQ.pick) { stop = "Выберите клетку, чтобы отстоять."; finish(); return; }
      } else {
        var b = batchN(), s = stOf(x.u);
        if (!s || s.n < b) s = SV.inv.filter(function (t) { return t.nm === x.nm && craftFresh(t, FT()) !== 2 && t.n >= b; })[0];
        if (!s) { stop = "Кончилось: " + x.nm + "."; finish(); return; }
        PU = s.u; pick = CRAFT_ING.indexOf(craftIngBy(x.nm));
        ST.mult = !!x.m; EQ.heat = !!(x.h && SV.eq.heat); if (EQ.heat) ST.mult = false; EQ.sv = !!(x.s && SV.eq.sieve);
        NQ.shift(); doDrop();
      }
      nbBtn();
      nbIdle(gen, function (ok) {
        if (!ok) { finish(); return; }
        if (!RM && NQ.length) setTimeout(step, 260); else step();
      });
    };
    nbBtn(); step();
  }
  function nbInit() {
    var x = K("nbsec"), h = '<button type="button" data-f="a" aria-pressed="true">Все</button>';
    SECT.forEach(function (n, i) { h += '<button type="button" data-f="' + i + '" aria-pressed="false" style="--c:var(--s' + i + ')">' + n + "</button>"; });
    x.innerHTML = h;
    x.onclick = function (e) {
      var b = e.target.closest ? e.target.closest("button") : null, bs = x.querySelectorAll("button"), i;
      if (!b) return;
      for (i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", String(bs[i] === b));
      x.setAttribute("data-f", b.getAttribute("data-f")); nbRender(); K("nbgrid").scrollTop = 0;
    };
    K("nbopen").onclick = nbOpen; K("nbback").onclick = nbClose; K("nbpast").onclick = nbFill; K("nbgo").onclick = nbGo;
    K("nbgrid").onclick = function (e) { var b = e.target.closest ? e.target.closest("[data-nm]") : null; if (b && !b.disabled) nbAdd(b.getAttribute("data-nm"), b.getAttribute("data-u")); };
    K("nbrope").onclick = function (e) { var b = e.target.closest ? e.target.closest("[data-x]") : null; if (!b) return; NBS = NBS === +b.getAttribute("data-x") ? -1 : +b.getAttribute("data-x"); nbRender(); };
    K("nbacts").onclick = function (e) {
      var b = e.target.closest ? e.target.closest("[data-do]") : null;
      if (!b || b.disabled) return;
      var k = b.getAttribute("data-do"), i = NBS, sw = function (j) { var t = NQ[i]; NQ[i] = NQ[j]; NQ[j] = t; NBS = j; };
      NBNOTE = "";
      if (k === "l") sw(i - 1);
      else if (k === "r") sw(i + 1);
      else if (k === "m") { NQ[i].m = !NQ[i].m; if (NQ[i].m) NQ[i].h = false; }
      else if (k === "h") { NQ[i].h = !NQ[i].h; if (NQ[i].h) NQ[i].m = false; }
      else if (k === "s") NQ[i].s = !NQ[i].s;
      else if (k === "x") { NQ.splice(i, 1); NBS = -1; }
      else if (k === "cl") { NQ = []; NBS = -1; }
      else NQ.push({ a: { st: "помешать", wa: "вода", di: "перегнать" }[k] });
      nbRender();
      if (k === "st" || k === "wa" || k === "di") nbScroll();
    };
    // Escape ловим на window: после перерисовки фокус уходит на body, и иначе Escape уводит с экрана алхимии
    window.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || (!NBOPEN && !SHOPEN && !BKOPEN && !STOPEN)) return;
      e.stopPropagation(); e.preventDefault();
      if (STOPEN) stClose();
      else if (SHOPEN) closeSheet();
      else if (BKOPEN) { if (KNP) knBack(); else bkClose(); }
      else if (NBS >= 0) { NBS = -1; nbRender(); } else nbClose();
    }, true);
    window.addEventListener("resize", function () { if (NBOPEN) nbRender(); });
    K("restart").addEventListener("click", function () { NBRUN = 0; nbBtn(); });
    nbBtn();
  }

  // ---------- опознание: проба в Сумке, четыре пути (spec_alchemy «Опознание и проба») ----------
  var FARN = ["", "близко к центру", "недалеко от центра", "далеко от центра", "очень далеко", "у самого края"];
  var D20 = null, SS = null, SHOPEN = false, sheetBack = null;
  function d20() { return D20 != null ? D20 : 1 + Math.floor(Math.random() * 20); }
  function kitBonus() { return craftKitBonus(PC.mod, PC.pb, PC.exp); }
  function chips(a) { return a.length ? a.map(function (x) { return /×$/.test(x) ? x.slice(0, -1) + " (ступка)" : x; }).join(" · ") : "— пусто —"; }
  function potById(id) { for (var i = 0; i < LIST.length; i++) if (LIST[i].id === id) return LIST[i]; return null; }
  function bagEd() { return SV.bag.filter(function (s) { return s.ed === ED && potById(s.id); }); }
  function guessText(p) { return "Тянет к «" + SECT[p.s] + "» (" + CRAFT_SDESC[p.s] + "), " + FARN[p.ring] + " — кольцо " + p.ring + ", " + RINGN[p.ring] + "."; }
  // запись в Книгу: лучший состав — выше качество, при равном — меньше действий
  function bookNote(p, steps, q, acts, hard) {
    var b = bookEd(), e = b[p.id] || (b[p.id] = { brews: 0, best: null, note: "" });
    e.brews++;
    // на трудном карта случайная: такой состав не вытесняет записанный на постоянной карте (АУД6-6, N2)
    var was = !!(e.best && e.best.h), better = !e.best || (was !== !!hard ? was : q > e.best.q || (q === e.best.q && acts < e.best.acts));
    if (better) { e.best = { steps: steps.slice(), q: q, acts: acts }; if (hard) e.best.h = true; }
    saveSV();
    return better;
  }
  function learn(s, how) {
    var p = potById(s.id);
    if (!p) return;
    s.name = true; s.how = how;
    if (learned().indexOf(p.id) < 0) learned().push(p.id);
    var b = bookEd();
    if (!b[p.id] || !b[p.id].best) bookNote(p, s.steps, s.q, s.acts, s.h);
    saveSV(); FOGK = ""; MAPK = ""; fillRc(); renderProbes(); update();
  }
  // зелье в пробы: n — доз, pay — на сколько доз оплата работы (0 — проба, платить не за что)
  function bagPut(p, q, trial, name) {
    var n = batchN(), s = { u: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), ed: ED, id: p.id, dose: trial ? "проба" : "доза", n: n, pay: trial ? 0 : n, steps: B.steps.slice(), q: q, acts: B.acts, h: isH(), guess: name || SV.diff === "e", gTry: false, kTry: false, name: name };
    SV.bag.push(s); saveSV(); renderProbes();
    return s;
  }
  function probesTxt(n) { return n > 1 ? "Вышло " + n + " " + plural(n, "проба", "пробы", "проб") + " — дозы вдвое слабее" : "Вышла проба — доза вдвое слабее"; }
  function dosesOf(s) { return Math.max(1, s.n | 0); }
  // исход разлива → проба в Сумке или запись в Книге
  function identAfterPour(o) {
    if (o.j == null || o.j < 0 || !o.q) return {};
    var p = LIST[o.j], trial = !SV.rc;
    if (o.unk) {
      var s = bagPut(p, o.q, trial, false), n = dosesOf(s);
      return { cons: trial ? "Пробная варка: только ингредиенты и 1 час (моё). " + probesTxt(n) + "; " + (n > 1 ? "лежат" : "лежит") + " среди проб, пока не опознаете." : (n > 1 ? "Вышло " + n + " " + plural(n, "полная доза", "полные дозы", "полных доз") : "Вышла полная доза") + " неизученного зелья; лежит среди проб, пока не опознаете. Дни и золото по книге спишутся, когда заберёте в инвентарь.",
        html: s.guess ? "<p>Догадка по составу: " + guessText(p) + "</p>" : "", btn: '<button type="button" class="act" data-ident="' + s.u + '">Опознать</button>' };
    }
    var better = bookNote(p, B.steps, o.q, B.acts, isH()), e = bookEd()[p.id];
    return { cons: trial ? "Пробная варка известного зелья: только ингредиенты и 1 час (моё). " + probesTxt(batchN()) + "." : "",
      html: '<p class="note">Книга: «' + p.n + "» — варок " + e.brews + (better ? ", состав записан как лучший" : "") + '.</p><button type="button" class="act" data-bk="' + p.id + '">В Книге →</button>' };
  }
  function renderProbes() {
    var b = K("probes"), n = bagEd().length;
    if (!b) return;
    b.hidden = !n; b.textContent = "Пробы и непонятные зелья · " + n;
    if (SHOPEN) renderSheet();
  }
  function openSheet(u) {
    SS = u ? SV.bag.filter(function (x) { return x.u === u; })[0] || null : null;
    sheetBack = document.activeElement; SHOPEN = true;
    K("idsheet").hidden = false; K("idveil").hidden = false; K("idlog").innerHTML = "";
    renderSheet(); K("idclose").focus();
  }
  function closeSheet() {
    SHOPEN = false; SS = null;
    K("idsheet").hidden = true; K("idveil").hidden = true;
    if (sheetBack && sheetBack.isConnected) sheetBack.focus();
  }
  function say(h) { K("idlog").innerHTML = h; }
  // опознанное зелье — в инвентарь; за полную дозу по книге платят здесь (АУД6-3, K3 и K4)
  function takeRow(s) {
    if (!s.name || s.gone) return "";
    var p = potById(s.id), pn = s.dose === "проба" ? 0 : s.pay || dosesOf(s), t = pn ? bookPlan(p, pn) : null, w = pn ? lockWhy(p, pn) : "";
    return '<p class="note">' + (t ? "Работа по книге: " + daysTxt(t.days) + (t.gp ? " и " + gp(t.gp) : "") + (pn > 1 ? " за ×" + pn : "") + "." : "") + (w ? ' <span class="off">Нельзя: ' + w + ".</span>" : pn && ageLine(p, pn) ? " " + ageLine(p, pn) + "." : "") +
      '</p><p><button type="button" class="act" data-p="take"' + (w ? " disabled" : "") + ">" + (t && t.gp ? "Доплатить и забрать" : "В инвентарь") + "</button></p>";
  }
  function renderSheet() {
    var s = SS, L, body = K("idbody");
    if (!s) {
      L = bagEd(); K("idh").textContent = "Пробы";
      body.innerHTML = L.length ? '<ul class="idps">' + L.map(function (x) {
        var p = potById(x.id);
        return '<li class="idp"><span class="idn">' + (x.name ? p.n : "Непонятное зелье") + "</span><small>" + x.dose + (dosesOf(x) > 1 ? " ×" + dosesOf(x) : "") + " · " + QN[x.q].toLowerCase() + (!x.name && x.guess ? " · тянет к «" + SECT[p.s] + "», кольцо " + p.ring : "") + " · " + chips(x.steps) + "</small>" +
          (x.name ? '<span class="idb"><button type="button" class="act" data-ident="' + x.u + '">Забрать</button><button type="button" class="act" data-drop="' + x.u + '">Выбросить</button></span>' : '<button type="button" class="act" data-ident="' + x.u + '">Опознать</button>') + "</li>";
      }).join("") + "</ul>" : '<p class="note">Пусто. Проба выходит, если варить без рецепта и разлить в тумане.</p>';
      return;
    }
    var p = potById(s.id), dc = CRAFT_IDENT_DC[SV.diff], kb = kitBonus(), used = !!s.gone, full = s.dose !== "проба", dn = dosesOf(s);
    // опознанную полную дозу сначала забирают: иначе её выпили бы, не заплатив за работу
    var hold = s.name && full && !used, hw = hold ? "сначала заберите в инвентарь" : "";
    K("idh").textContent = "Опознание";
    var guess = s.name || s.guess ? '<p class="idg">' + guessText(p) + "</p>" : dc.guess ? '<p class="idg">Догадка по составу: Инт с набором, Сл ' + dc.guess + "." + (s.gTry ? " Уже пробовали — состав больше ничего не подскажет." : "") + "</p>" : "";
    var row = function (id, name, cost, what, btn, dis, why) {
      return '<li class="idp"><span class="idn">' + name + "</span><small>" + cost + " · " + what + (why ? ' · <span class="off">' + why + "</span>" : "") + '</small><button type="button" class="act" data-p="' + id + '"' + (dis ? " disabled" : "") + ">" + btn + "</button></li>";
    };
    body.innerHTML = '<p class="idt">' + (s.name ? p.n : "Непонятное зелье") + '</p><p class="note">' + (s.name ? SECT[p.s] + " · кольцо " + p.ring + " · " : "") + (full ? "полная доза" : "проба (доза вдвое слабее)") + (dn > 1 ? " ×" + dn : "") + " · " + QN[s.q].toLowerCase() + " · состав: " + chips(s.steps) + "</p>" + takeRow(s) + guess +
      (!s.name && !s.guess && dc.guess && !s.gTry ? '<p><button type="button" class="act" data-p="guess">Догадка: к20 + ' + kb + "</button></p>" : "") +
      '<ul class="idps">' + row("kit", "Проверка набора", dc.name ? "Инт с набором, Сл " + dc.name : "на трудном — нельзя", "название, проба цела", "к20 + " + kb, s.name || !dc.name || s.kTry, s.kTry && !s.name ? "уже пробовали" : "") +
      row("sip", "Глоток", "проба тратится", "название и эффект пробы на пьющем", "Глотнуть", used || hold, hw) +
      row("throw", "Бросить, нанести, дать существу", "проба тратится", "видимый эффект — название; незаметный — «ничего видимого»", "Применить", used || hold, hw) +
      row("spell", "«Опознание» или короткий отдых", "ячейка 1 круга или ритуал 10 минут; короткий отдых в контакте", "название, проба цела", "Опознать", s.name || used, "") + "</ul>" +
      (s.name ? '<p class="note">Место открыто на карте, зелье — в списке рецептов, состав записан в Книгу.</p><p><button type="button" class="act" data-bk="' + p.id + '">В Книге →</button></p>' : "") +
      (bagEd().length > 1 || used ? '<p><button type="button" class="act" data-list="1">← Все пробы</button></p>' : "");
  }
  function sheetAct(a) {
    var s = SS;
    if (!s) return;
    var p = potById(s.id), dc = CRAFT_IDENT_DC[SV.diff], b = kitBonus(), pr = s.dose === "проба", r, t;
    var drop = function () { s.gone = true; SV.bag = SV.bag.filter(function (x) { return x !== s; }); saveSV(); renderProbes(); };
    var consume = function () { if (dosesOf(s) > 1) { s.n = dosesOf(s) - 1; saveSV(); renderProbes(); } else drop(); };
    if (a === "take") {
      if (!s.name || s.gone || !curCh()) return;
      var pb = pr ? { ok: true, html: "" } : payBook(p, s.pay || dosesOf(s));
      if (pb.ok) { t = giveInv(p, dosesOf(s), s.q, pr); drop(); fillRc(); update(); }
      renderSheet(); say(pb.html + (pb.ok ? t : ""));
    } else if (a === "guess") {
      r = d20(); t = r + b; s.gTry = true; if (t >= dc.guess) s.guess = true; saveSV(); renderSheet(); renderProbes();
      say("Догадка: к20 " + r + " + " + b + " = <b>" + t + "</b> против Сл " + dc.guess + " — " + (s.guess ? "вышло. " + guessText(p) : "не вышло: состав ни о чём не говорит."));
    } else if (a === "kit") {
      r = d20(); t = r + b; s.kTry = true; saveSV();
      if (t >= dc.name) { learn(s, "проверка набора"); renderSheet(); say("Проверка набора: к20 " + r + " + " + b + " = <b>" + t + "</b> против Сл " + dc.name + " — это <b>" + p.n + "</b>. Проба цела."); }
      else { renderSheet(); say("Проверка набора: к20 " + r + " + " + b + " = <b>" + t + "</b> против Сл " + dc.name + " — не узнали. Остаются глоток, бросок, «Опознание»."); }
    } else if (a === "sip") {
      if (craftMasked(p)) { consume(); renderSheet(); say("Глоток: на вкус и запах — зелье лечения. Вместо лечения — " + craftEffect(p, pr, ED) + ". Название не раскрыто: глоток это зелье не выдаёт."); return; }
      learn(s, "глоток"); consume(); renderSheet();
      say("Глоток: это <b>" + p.n + "</b>. На пьющем — " + craftEffect(p, pr, ED) + "." + (pr ? " Проба: числа и длительность вдвое меньше, состояния и спасброски — полностью." : ""));
    } else if (a === "throw") {
      if (CRAFT_INVIS.indexOf(p.id) >= 0) { consume(); renderSheet(); say("Бросок: на цели ничего видимого. Название не раскрыто, проба потрачена."); return; }
      learn(s, "бросок"); consume(); renderSheet(); say("Бросок: на цели видно действие — это <b>" + p.n + "</b> (" + craftEffect(p, pr, ED) + ").");
    } else if (a === "spell") { learn(s, "«Опознание»"); renderSheet(); say("«Опознание»: это <b>" + p.n + "</b>. Проба цела."); }
  }
  function identInit() {
    K("idclose").onclick = closeSheet; K("idveil").onclick = closeSheet;
    K("probes").onclick = function () { openSheet(null); };
    K("idbody").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (!b || b.disabled) return;
      if (b.hasAttribute("data-p")) sheetAct(b.getAttribute("data-p"));
      else if (b.hasAttribute("data-ident")) { SS = SV.bag.filter(function (x) { return x.u === b.getAttribute("data-ident"); })[0] || null; say(""); renderSheet(); K("idclose").focus(); }
      else if (b.hasAttribute("data-drop")) { var u = b.getAttribute("data-drop"); SV.bag = SV.bag.filter(function (x) { return x.u !== u; }); saveSV(); renderProbes(); }
      else if (b.hasAttribute("data-list")) { SS = null; say(""); renderSheet(); K("idclose").focus(); }
      else if (b.hasAttribute("data-bk")) { closeSheet(); bkOpen("pots", b.getAttribute("data-bk")); }
    });
    renderProbes();
  }

  // ---------- знания об ингредиентах (АЛХ-3): нашли → имя и рисунок, бросили в котёл → свойство, сварили → для какого зелья ----------
  var IGMSG = null;
  function igS() {
    var g = SV.ig;
    if (!g || typeof g !== "object") g = SV.ig = { f: [], u: [], z: {} };
    if (!Array.isArray(g.f)) g.f = [];
    if (!Array.isArray(g.u)) g.u = [];
    if (!g.z || typeof g.z !== "object") g.z = {};
    return g;
  }
  function igEasy() { return SV.diff === "e"; }
  function potKn(p) { return CRAFT_KNOWN0.indexOf(p.id) >= 0 || learned().indexOf(p.id) >= 0; }
  function igCat(n) { return LIST.filter(function (p) { return p.c === n; }); }
  function igCatKn(n) { return igCat(n).filter(function (p) { return igEasy() || potKn(p); }); }
  function kF(n) { return craftKnownFound(n, igS(), SV.diff); }
  function kP(n) { return craftKnownProp(n, igS(), SV.diff, igCatKn(n).length > 0); }
  function igMark(k, n) { return craftIgMark(igS(), k, n, craftIgAll(ED)); }
  function igZ(n, id) {
    var z = igS().z;
    if (craftIgAll(ED).indexOf(n) < 0) return;
    if (!z[n]) z[n] = [];
    if (z[n].indexOf(id) < 0) z[n].push(id);
  }
  function igSteps(steps, id) { craftStepNames(steps).forEach(function (n) { igMark("f", n); igMark("u", n); if (id) igZ(n, id); }); }
  // что пережито до Книги: Сумка — найдено; записи рецептов, прошлые варки и пробы — брошено и сварено
  function igScan() {
    var ed, id;
    SV.inv.forEach(function (s) { igMark("f", s.nm); });
    for (ed in SV.book) for (id in SV.book[ed]) {
      var e = SV.book[ed][id], p = craftPotById(id);
      if (!e || !e.best) continue;
      igSteps(e.best.steps, id);
      if (p && p.c) { igMark("f", craftNameEd(p.c, ED)); igZ(craftNameEd(p.c, ED), id); }
    }
    for (ed in SV.lastSet) igSteps(SV.lastSet[ed]);
    SV.bag.forEach(function (b) { igSteps(b.steps, b.id); });
    saveSV();
  }

  // ---------- Книга: зелья (записи SV.book, «По записи») и ингредиенты ----------
  var BKOPEN = false, KNV = "pots", KNP = "", SHOWN = "", BKSAY = null;
  var PLN = { "0": "ось", "1": "к соседу", "-1": "к соседу", "2": "стык", "-2": "стык" };
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function qDia(q) { return "◆◆◆".slice(0, q) + "◇◇◇".slice(0, 3 - q); }
  function bkPots() {
    var b = bookEd(), ids = LIST.filter(potKn), h = '<p class="note bk-l">Знания наборов и опознанные места; строка: кольцо · лучшее качество · число варок. ◇◇◇ — по карте ещё не сварено. Коснитесь — карточка с составом.</p>', s;
    for (s = 0; s < 6; s++) {
      var L = ids.filter(function (p) { return p.s === s; }).sort(function (a, c) { return a.ring - c.ring; });
      if (!L.length) continue;
      h += '<h3 class="bk-h" style="--c:var(--s' + s + ')">' + SECT[s] + '</h3><ul class="pots">' + L.map(function (p) {
        var e = b[p.id], q = e && e.best ? e.best.q : 0, open = SHOWN === p.id;
        return '<li><button type="button" class="pot bk" data-bk="' + p.id + '" aria-expanded="' + open + '"><b>' + p.n + "</b><small>кольцо " + p.ring +
          ' · <span class="dia" aria-label="лучшее качество: ' + (q ? QN[q] : "по карте ещё не сварено") + '">' + qDia(q) + "</span> · варок " + (e ? e.brews : 0) +
          (CRAFT_KNOWN0.indexOf(p.id) >= 0 ? " · знание набора" : "") + "</small></button>" + (open ? bkCard(p, e) : "") + "</li>";
      }).join("") + "</ul>";
    }
    return h;
  }
  function bkCard(p, e) {
    var best = e && e.best;
    return '<div class="bkc"><p>Место: «' + SECT[p.s] + "», кольцо " + p.ring + " (" + RINGN[p.ring] + "), " + PLN[String(p.pl)] + ".</p>" +
      "<p>Лучший состав: " + (best ? chips(best.steps) + " — " + QN[best.q].toLowerCase() + ", " + best.acts + " " + plural(best.acts, "действие", "действия", "действий") : e && e.brews ? "не записан — без мини-игры выходит «" + QN[1] + "», состав и качество пишет только варка по карте" : "не записан — сварите по карте") + ".</p>" +
      (p.c ? "<p>Катализатор: " + p.c + ".</p>" : "") + bkCost(p) +
      '<label class="bkn">Заметка<textarea data-note="' + p.id + '" rows="2">' + (e && e.note ? esc(e.note) : "") + "</textarea></label>" +
      (BKSAY && BKSAY.id === p.id ? BKSAY.h : "") +
      '<div class="row"><button type="button" class="act" data-brew="' + p.id + '"' + (lockWhy(p) ? " disabled" : "") + ">Варить</button>" + autoBtn(p, e) + "</div></div>";
  }
  function bkCost(p) {
    var c = condsOf(p), w = lockWhy(p), cl = costLine(p), al = w ? "" : ageLine(p, batchN(), SV.set.book ? bookNeed(p) : null);
    return (cl ? "<p>" + cl.charAt(0).toUpperCase() + cl.slice(1) + ".</p>" : "") + (al ? "<p>" + al + ".</p>" : "") +
      (w ? '<p class="off">Нельзя: ' + w + ".</p>" : c.length ? '<p class="off">Разрешено мастером: ' + c.join("; ") + ".</p>" : "");
  }
  // «По записи» (spec «Сложность»): лёгкий — качество записи, обычный — на ступень ниже лучшего, не ниже «Годного», трудный — нет
  function autoBtn(p, e) {
    if (isH()) return '<small class="off">«По записи» на «Трудном» нет: карта каждую варку новая</small>';
    if (!e || !e.best) return '<small class="off">«По записи» пока нельзя: нет состава, его даёт варка по карте' + (SV.set.book ? " — выключите «Варка без мини-игры»" : "") + "</small>";
    if (e.best.h) return '<small class="off">состав с «Трудного»: там карта другая, повторить нельзя</small>';
    var miss = craftMissing(SV.inv, craftNeed(e.best.steps, p, batchN()), FT()), lock = miss.length > 0 || SV.broken || !!lockWhy(p);
    return '<button type="button" class="act" data-auto="' + p.id + '"' + (lock ? " disabled" : "") + ">По записи · " + QN[craftAutoQ(SV.diff, e.best.q)].toLowerCase() + "</button>" +
      (SV.broken ? '<small class="off">набор алхимика повреждён</small>' : miss.length ? '<small class="off">не хватает: ' + miss.map(function (m) { return m.nm + " ×" + (m.need - m.have) + (m.nm === p.c ? " (катализатор)" : ""); }).join(", ") + "</small>" : "");
  }
  function bkSay(id, h) { BKSAY = { id: id, h: h }; bkRender(); }
  function brewAuto(id, force) {
    var p = potById(id), e = bookEd()[id];
    if (!p || !e || !e.best || e.best.h || isH() || (BUSY && !B.done)) return;
    if (SV.broken) { bkSay(id, '<p class="bk-say">Набор повреждён — сначала почините набор алхимика.</p>'); return; }
    if (B.steps.length && !B.done && !force) {
      bkSay(id, '<p class="bk-say">В котле уже варится. Если варить по записи, начатое варево пропадёт вместе с травами.</p><div class="row"><button type="button" class="act" data-say="1">Оставить</button><button type="button" class="act" data-auto="' + id + '" data-force="1">Вылить и варить по записи</button></div>');
      return;
    }
    var b = batchN(), T = FT(), need = craftNeed(e.best.steps, p, b), miss = craftMissing(SV.inv, need, T), n, lw = lockWhy(p);
    if (lw) { bkSay(id, '<p class="bk-say">Нельзя: ' + lw + ".</p>"); return; }
    if (miss.length) { bkSay(id, '<p class="bk-say">Не хватает: ' + miss.map(function (m) { return m.nm + " ×" + (m.need - m.have); }).join(", ") + ".</p>"); return; }
    for (n in need) SV.inv = craftTake(SV.inv, n, need[n], T).inv;
    BKSAY = null; pick = -1; PU = "";
    SV.rc = id; fillRc(); resetAll();
    var q = craftAutoQ(SV.diff, e.best.q);
    e.brews++;
    igSteps(e.best.steps, id);
    if (p.c) { igMark("f", p.c); igZ(p.c, id); }
    saveSV(); renderShelf(); bkClose();
    B.done = true;
    var r = K("result");
    r.setAttribute("data-q", String(q));
    r.innerHTML = '<p class="qword">' + QN[q] + '</p><p class="pname">' + p.n + "</p><p>По записи: состав из Книги (" + chips(e.best.steps) + ") без мини-игры. " +
      (SV.diff === "e" ? "Лёгкий: качество как в записи." : "Обычный: на ступень ниже лучшего, не ниже «Годного».") + "</p>" +
      '<p class="note">Из Сумки списано: ' + Object.keys(need).map(function (k) { return k + " ×" + need[k]; }).join(", ") + ".</p>" +
      '<p class="note">Книга: «' + p.n + "» — варок " + e.brews + ".</p>" + payAndGive(p, b, q) + '<button type="button" class="act" id="kt-again">Сварить ещё</button>';
    r.hidden = false; K("again").onclick = resetAll;
    flask = { q: q, t0: now(), col: SC[p.s], unk: false };
    update();
    try { r.scrollIntoView({ block: "nearest", behavior: RM ? "auto" : "smooth" }); } catch (x) { /* не страшно */ }
  }
  // где взять: местности, разделка, дары, рынок (имена — по 2014, как в данных местностей)
  function knTer(c) {
    return CRAFT_TER.filter(function (t) { return t.enc.some(function (x) { return x[0] === c; }); }).map(function (t) { return t.n; }).join(", ");
  }
  function mkG(x) { return x < 0.095 ? fmt(x * 100, 0) + " мм" : x < 1 ? fmt(x * 10, 0) + " см" : gp(x); }
  function knWhere(n) {
    var b = craftNameEd(n, "14"), p = craftPrice(n, ED), r = craftRar(n, ED),
      o = CRAFT_TER.filter(function (t) { return t.pool.indexOf(b) >= 0 || t.rare.indexOf(b) >= 0; }).map(function (t) { return t.n + (t.rare.indexOf(b) >= 0 ? " (редко)" : ""); });
    (CRAFT_FROM[b] || []).forEach(function (c) { o.push(c.toLowerCase() + " после боя (" + knTer(c) + ")"); });
    (CRAFT_GIFT[b] || []).forEach(function (c) { o.push("дар: " + c.toLowerCase() + " (" + knTer(c) + ")"); });
    if (p != null) o.push("рынок — " + mkG(p) + (r ? ", не всегда" : ""));
    return o;
  }
  function knPic(n) { var g = craftIngBy(n); return g ? igImg(g) : catImg(n); }
  function knTile(n) { return '<li><button type="button" class="kn-i" data-herb="' + n + '">' + knPic(n) + "<b>" + n + "</b></button></li>"; }
  function knList() {
    var A = craftIgAll(ED), fnd = A.filter(kF), no = A.filter(function (n) { return !kF(n); }),
      dark = fnd.filter(function (n) { return craftIngBy(n) && !kP(n); }), cat = fnd.filter(function (n) { return !craftIngBy(n); }), s,
      h = '<p class="kn-n">Узнано <b>' + fnd.length + "</b> из " + A.length + '</p><p class="note kn-l">' + (igEasy() ? "На лёгкой сложности известно всё." : "Нашли — узнали имя. Бросили в котёл — свойство. Сварили — для какого зелья.") + "</p>";
    if (dark.length) h += '<section class="kn-g kn-dark"><h3>Свойство неизвестно</h3><p class="note">Бросьте в котёл — запишется само.</p><ul class="kn-grid">' + dark.map(knTile).join("") + "</ul></section>";
    h += '<div class="kn-secs">';
    for (s = 0; s < 6; s++) {
      var L = CRAFT_ING.filter(function (g) { return g.s === s && kF(g.n) && kP(g.n); });
      if (L.length) h += '<section class="kn-g" style="--c:var(--s' + s + ')"><h3>' + SECT[s] + '</h3><ul class="kn-grid">' + L.map(function (g) { return knTile(g.n); }).join("") + "</ul></section>";
    }
    h += "</div>";
    if (cat.length) h += '<section class="kn-g"><h3>Для особых зелий</h3><ul class="kn-grid">' + cat.map(knTile).join("") + "</ul></section>";
    if (no.length) {
      var U = no.filter(function (n) { return craftIngBy(n); }), c = no.length - U.length;
      h += '<section class="kn-g kn-no"><h3>Ещё не найдено</h3>' + (U.length ? '<ul class="kn-grid" aria-label="' + U.length + ' неизвестных ингредиентов">' + U.map(function (n) { return '<li class="kn-u" aria-hidden="true">' + knPic(n) + "<i>?</i></li>"; }).join("") + "</ul>" : "") +
        (c ? '<p class="kn-q">и ещё ' + c + " " + plural(c, "неведомый ингредиент", "неведомых ингредиента", "неведомых ингредиентов") + " для особых зелий</p>" : "") + "</section>";
    }
    return h;
  }
  // ход на рисунке котла: шесть секторов, пунктир шага и ромб в конце
  function knMap(g) {
    var mv = craftMoves(g, 1), c = [[0, 0]], a = [0, 0], R = 86, i;
    for (i = 0; i < mv.length; i++) { a = mv[i] === 7 ? CELLS[TOC[ci(a)]] : [a[0] + DIRS[mv[i]][0], a[1] + DIRS[mv[i]][1]]; c.push(a); }
    var ps = c.map(function (h) { return toU(h).map(function (v) { return v * 15; }); }), e = ps[ps.length - 1], f1 = function (v) { return v.toFixed(1); },
      dt = DIRS.map(function (d, j) { var u = toU(d), l = Math.sqrt(u[0] * u[0] + u[1] * u[1]); return '<circle cx="' + f1(u[0] / l * R) + '" cy="' + f1(u[1] / l * R) + '" r="' + (j === g.s ? 7 : 4) + '" style="fill:var(--s' + j + ");opacity:" + (j === g.s ? 1 : 0.55) + '"/>'; }).join("");
    return '<svg class="kn-map" viewBox="-100 -100 200 200" role="img" aria-label="' + ingLine(g) + '"><circle r="' + R + '" class="o"/>' + dt +
      '<path class="w" d="M' + ps.map(function (p) { return f1(p[0]) + " " + f1(p[1]); }).join("L") + '"/>' +
      ps.slice(0, -1).map(function (p) { return '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="3" class="p"/>'; }).join("") +
      '<path class="e" d="M' + f1(e[0]) + " " + f1(e[1] - 8) + 'l8 8-8 8-8-8z"/></svg>';
  }
  function knMove(g) {
    var mv = craftMoves(g, 1), k = mv.filter(function (d) { return d !== g.s; }).length, m = mv.length - k, to = mv.filter(function (d) { return d !== g.s; })[0],
      w = function (n) { return n + " " + plural(n, "клетку", "клетки", "клеток"); };
    return "Ведёт в «" + SECT[g.s] + "» на " + w(m) + (k ? ", потом на " + w(k) + " " + (to === 7 ? "к центру" : "в «" + SECT[to] + "»") : "") + "." + (g.cat === "Т" ? " Ключ: открывает зелья «" + SECT[g.s] + "»." : "");
  }
  function knFresh(g) {
    var T = FT(), t = g && T && T[g.cat], d = function (n) { return n + " " + plural(n, "день", "дня", "дней"); };
    return t ? (t[0] ? "Свежая " + d(t[0]) : "Вянет на следующий день") + ", вялая до " + t[1] + "-го, потом пропадает." : "Не портится.";
  }
  function knPage(n) {
    var g = craftIngBy(n), p = kP(n), K2 = igCatKn(n), z = igS().z[n] || [], gr = knWhere(n),
      q = SV.inv.filter(function (s) { return s.nm === n; }).reduce(function (a, s) { return a + s.n; }, 0),
      rr = craftRar(n, ED), R = g ? ["обычн", "необычн", "редк"][rr || 0] + (g.cat === "М" ? (rr === 2 ? "ий" : "ый") : "ая") : "",
      used = LIST.filter(function (x) { return z.indexOf(x.id) >= 0 && K2.indexOf(x) < 0 && igCat(n).indexOf(x) < 0; }),
      uk = used.filter(potKn).map(function (x) { return x.n; }), uu = used.length - uk.length,
      row = function (t, v) { return "<div><dt>" + t + "</dt><dd>" + v + "</dd></div>"; },
      zl = K2.map(function (x) { return "<b>" + x.n + "</b> — без него не выйдет"; }).concat(uk),
      zel = zl.length || uu ? zl.join("<br>") + (uu ? (zl.length ? "<br>" : "") + '<span class="kn-x">' + uu + " ещё не опознано</span>" : "")
        : igEasy() && g ? "Все зелья «" + SECT[g.s] + "»" : '<span class="kn-x">' + (g ? "Ещё не записано — сварите с ним зелье." : "Для одного особого зелья. Какого — запишется, когда сварите.") + "</span>";
    return '<button type="button" class="act kn-back">‹ Ингредиенты</button><article class="kn-p' + (g ? "" : " nopic") + '">' + (g ? '<div class="kn-big">' + knPic(n) + "</div>" : "") +
      '<div class="kn-t"><h3 tabindex="-1">' + n + '</h3><p class="kn-s">' + [g ? { "Т": "трава", "М": "минерал", "С": "часть существа" }[g.cat] : "катализатор", R, g ? gp(g.p) : "", q ? "в Сумке " + q : ""].filter(Boolean).join(" · ") + "</p>" +
      (g ? '<section class="kn-mv' + (p ? "" : " unk") + '">' + (p ? knMap(g) : '<i class="kn-mq" aria-hidden="true">?</i>') + "<p>" + (p ? knMove(g) : "Бросьте в котёл — и здесь появится его ход.") + "</p></section>" : "") +
      "<dl>" + row("Для зелий", zel) + row("Где найти", gr.length ? gr.join("; ").replace(/^./, function (x) { return x.toUpperCase(); }) : "В окрестностях не встречается.") + row("Хранение", knFresh(g)) + "</dl></div></article>";
  }
  function bkRender() {
    if (!BKOPEN) return;
    if (KNP && !kF(KNP)) KNP = "";
    var tb = K("bktabs").querySelectorAll("button"), i;
    for (i = 0; i < tb.length; i++) tb[i].setAttribute("aria-pressed", String(tb[i].getAttribute("data-v") === KNV));
    K("bk").setAttribute("data-kn", KNV === "ing" ? (KNP ? "page" : "list") : "pots");
    K("bkbody").innerHTML = KNV !== "ing" ? bkPots() : KNP ? knPage(KNP) : knList();
  }
  function bkInert(on) {
    var c = K("pane").children, i;
    for (i = 0; i < c.length; i++) if (c[i].id !== "kt-bk") { c[i].inert = on; if (on) c[i].setAttribute("aria-hidden", "true"); else c[i].removeAttribute("aria-hidden"); }
  }
  function bkFocus(el) { if (!el) return; try { el.focus({ preventScroll: true }); el.scrollIntoView({ block: "center" }); } catch (x) { el.focus(); } }
  // вкладки в шапке видны всегда: открывая одну, закрыть прочие, иначе прошлая остаётся поверх и под inert
  // АЛХ-ПТ5 (PT-860): открытый раздел отмечен в шапке, кнопка возврата называет, куда ведёт
  function navMark() {
    var sub = !K("nb").hidden, pb = SCR.querySelector(".page-back");
    ["bk", "st", "env", "bg"].forEach(function (k) {
      var el = K(k), b = K(k + "open"), on = !!el && !el.hidden;
      if (on) sub = true;
      if (b) { if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); }
    });
    if (pb) pb.textContent = sub ? "← К котлу" : "← Назад";
    subLayer();
  }
  function subBack() { return SCR.querySelector("#kt-nb:not([hidden]) #kt-nbback, #kt-bk:not([hidden]) #kt-bkback, #kt-st:not([hidden]) #kt-stback, #kt-env:not([hidden]) #kt-envback, #kt-bg:not([hidden]) #kt-bgback"); }
  // системная «Назад» из раздела ведёт к котлу: открытый раздел — слой истории.
  // Отложено: переход из раздела в раздел закрывает один и сразу открывает другой
  var LAYT = 0;
  function subLayer() {
    clearTimeout(LAYT);
    LAYT = setTimeout(function () {
      if (typeof pushHistoryLayer !== "function") return;
      var L = getHistoryLayers(), top = L.length && L[L.length - 1].name === "craft-sub", sub = subBack();
      if (sub && !top && !SCR.classList.contains("hidden")) pushHistoryLayer("craft-sub", function () {
        var b = !SCR.classList.contains("hidden") && subBack();
        if (b) { b.click(); subLayer(); }
      });
      else if (!sub && top) syncCloseLayer("craft-sub");
    }, 0);
  }
  function subClose(keep) {
    if (NBOPEN) nbClose();
    if (BKOPEN && keep !== "bk") bkClose();
    if (STOPEN && keep !== "st") stClose();
    if (typeof window.craftEnvClose === "function") window.craftEnvClose();
  }
  function bkOpen(v, id) {
    subClose("bk");
    BKOPEN = true; BKSAY = null; KNP = "";
    if (v) KNV = v;
    if (id) SHOWN = id;
    K("bk").hidden = false; bkInert(true); navMark();
    bkRender(); K("bkbody").scrollTop = 0;
    if (id) bkFocus(K("bkbody").querySelector('[data-bk="' + id + '"]')); else K("bkback").focus();
  }
  function bkClose() {
    if (!BKOPEN) return;
    BKOPEN = false; BKSAY = null; K("bk").hidden = true; bkInert(false); navMark();
    K("bkopen").focus();
  }
  function knBack() { var n = KNP; KNP = ""; bkRender(); bkFocus(K("bkbody").querySelector('[data-herb="' + n + '"]')); }
  function bkInit() {
    K("bkopen").onclick = function () { bkOpen(); };
    K("bkback").onclick = bkClose;
    K("bktabs").onclick = function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (!b) return;
      KNV = b.getAttribute("data-v"); KNP = ""; BKSAY = null; bkRender(); K("bkbody").scrollTop = 0;
    };
    K("bkbody").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (!b || b.disabled) return;
      if (b.hasAttribute("data-auto")) brewAuto(b.getAttribute("data-auto"), b.hasAttribute("data-force"));
      else if (b.hasAttribute("data-brew")) askReset(function () { SV.rc = b.getAttribute("data-brew"); saveSV(); fillRc(); resetAll(); bkClose(); });
      else if (b.hasAttribute("data-bk")) {
        var id = b.getAttribute("data-bk");
        SHOWN = SHOWN === id ? "" : id; BKSAY = null; bkRender();
        var f = K("bkbody").querySelector('[data-bk="' + id + '"]'); if (f) f.focus();
      } else if (b.hasAttribute("data-herb")) {
        KNP = b.getAttribute("data-herb"); bkRender(); K("bkbody").scrollTop = 0;
        var h = K("bkbody").querySelector("h3"); if (h) h.focus({ preventScroll: true });
      } else if (b.hasAttribute("data-say")) { BKSAY = null; bkRender(); }
      else if (b.classList.contains("kn-back")) knBack();
    });
    K("bkbody").addEventListener("input", function (e) {
      var t = e.target, bk;
      if (!t.getAttribute || !t.getAttribute("data-note")) return;
      bk = bookEd();
      if (!bk[t.getAttribute("data-note")]) bk[t.getAttribute("data-note")] = { brews: 0, best: null, note: "" };
      bk[t.getAttribute("data-note")].note = t.value; saveSV();
    });
  }

  // ---------- обновление экрана ----------
  function update() {
    if (!built) return;
    B.eq = eqNow();
    var bump = BUMP && BUMP.b === B && BUMP.n === B.steps.length ? BUMP.h + "&nbsp;· " : "", age = !B.steps.length && recJ() >= 0 ? ageLine(LIST[recJ()], batchN(), null, 2) : "";
    K("status").innerHTML = B.done ? "" : bump + (IGMSG && IGMSG.n === B.steps.length ? IGMSG.h : age ? age + "." : statusText());
    var h = K("hand"), left = hintCap() - ST.added,
      hint = left === Infinity ? "пунктир пути — всегда" : hintCap() === 0 ? "пунктира нет — нужна экспертиза" : left > 0 ? "пунктир пути — ещё на " + left + " " + plural(left, "ингредиент", "ингредиента", "ингредиентов") : "пунктир кончился, дальше вслепую",
      g0 = pick >= 0 ? craftIngBy(stOf(PU) ? stOf(PU).nm : "") : null;
    hint = hint.charAt(0).toUpperCase() + hint.slice(1);
    h.innerHTML = B.done ? "" : g0 && !kP(g0.n) ? "В руке: <b>" + g0.n + "</b>. Свойство неизвестно — бросьте в котёл, и оно запишется в Книгу." : g0 ? "В руке: <b>" + g0.n + "</b> — коснитесь ещё раз или «Бросить». " + hint + "." : "Выберите ингредиент на полке. " + hint + ".";
    var m = K("mortar"); m.setAttribute("aria-pressed", String(ST.mult)); m.querySelector(".t").textContent = "Ступка ×" + fmt(CRAFT_MOV.mortar, 1);
    EQK.forEach(function (k) { var b = K(k); if (b) b.hidden = !SV.eq[k]; });
    K("sieve").setAttribute("aria-pressed", String(EQ.sv)); K("heat").setAttribute("aria-pressed", String(EQ.heat)); K("settle").setAttribute("aria-pressed", String(EQ.pick));
    renderHz();
    var bs = SCR.querySelectorAll(".ctl button"), i;
    for (i = 0; i < bs.length; i++) { var id = bs[i].id.replace("kt-", ""); bs[i].disabled = B.done || (id === "drop" && (pick < 0 || !pickIng())) || !canUse(id); }
    // партия и котёл не меняются посреди варки (АУД6-3, K5)
    var lk = stBrew();
    ["batch", "pot"].forEach(function (k) { var L = K(k).querySelectorAll("button"), j; for (j = 0; j < L.length; j++) { L[j].disabled = lk; L[j].title = lk ? "Меняется между варками" : ""; } });
    var fc = forecast(), fe = K("fc");
    fe.textContent = fc; fe.setAttribute("data-q", /провал|мутное/.test(fc) ? "0" : "1");
    var rj = recJ(), rl = K("rcline");
    if (rj < 0) rl.textContent = "Что выйдет, то и выйдет.";
    else { var p = LIST[rj], n = isH() ? 255 : parOf(rj, PC.pb); rl.textContent = [SECT[p.s], "кольцо " + p.ring, n < 255 ? "«Отличное» за " + n : "", p.c ? "катализатор: " + p.c : "", costLine(p)].filter(Boolean).join(" · "); }
    var gd = pick >= 0 && !B.done && stOf(PU) ? craftIngBy(stOf(PU).nm) : null;
    K("drop").querySelector(".t").innerHTML = gd ? "Бросить<small>" + gd.n + "</small>" : "Бросить";
    K("log").innerHTML = B.steps.length ? B.steps.map(function (x) { return "<li>" + x + "</li>"; }).join("") : '<li class="note">Котёл пуст. Первая трава сдвинет метку из центра.</li>';
    nbBtn(); stBookUpd();
  }
  function fillRc() {
    // без мини-игры (Р-5): по книге варится любое зелье своей редакции, пробы нет
    var bk = SV.set.book, cur = SV.rc, ok = false, h = bk ? '<option value="">Какое зелье варим?</option>' : '<option value="">Проба — без рецепта</option>', s;
    LIST.forEach(function (p) { if (p.id === cur && (bk || known(p)) && (SV.brew || !lockWhy(p))) ok = true; });
    if (!ok) SV.rc = cur = "";
    for (s = 0; s < 6; s++) {
      var L = LIST.filter(function (p) { return p.s === s && (bk || known(p)); }).sort(function (a, b) { return a.ring - b.ring; });
      if (L.length) h += '<optgroup label="' + SECT[s] + '">' + L.map(function (p) { var w = lockWhy(p); return '<option value="' + p.id + '"' + (w ? " disabled" : "") + ">" + p.n + " · " + p.ring + (w ? " — " + (/^не хватает золота/.test(w) ? "мало золота" : w.split("; ")[0]) : "") + "</option>"; }).join("") + "</optgroup>";
    }
    K("rc").innerHTML = h; K("rc").value = SV.rc; fitRc();
  }
  // ВИЗ-2: на телефоне рецепт выбирается шторкой снизу — системный список мелкий, а стрелка селектора почти не видна
  function rcEsc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function rcRow(o, cur) {
    var t = o.text.split(" — ");
    return '<button type="button" class="rc-o" data-v="' + rcEsc(o.value) + '"' + (o.disabled ? " disabled" : "") + (o.value === cur ? ' aria-current="true"' : "") + ">" +
      rcEsc(t[0]) + (t[1] ? "<small>" + rcEsc(t.slice(1).join(" — ")) + "</small>" : "") + "</button>";
  }
  function rcOpen() {
    var s = K("rc"), h = "";
    [].forEach.call(s.children, function (n) {
      if (n.tagName === "OPTION") { h += rcRow(n, s.value); return; }
      h += '<h3 style="--c:var(--s' + SECT.indexOf(n.label) + ')">' + rcEsc(n.label) + "</h3>";
      [].forEach.call(n.children, function (o) { h += rcRow(o, s.value); });
    });
    K("rcbody").innerHTML = h; K("rcsheet").hidden = false; K("rcveil").hidden = false;
    (K("rcbody").querySelector("[aria-current]") || K("rcclose")).focus();
  }
  function rcClose() { K("rcsheet").hidden = true; K("rcveil").hidden = true; K("rcbtn").focus(); }
  function rcInit() {
    K("rcbtn").onclick = rcOpen; K("rcclose").onclick = rcClose; K("rcveil").onclick = rcClose;
    K("rcsheet").onkeydown = function (e) { if (e.key === "Escape") rcClose(); };
    K("rcbody").onclick = function (e) {
      var b = e.target.closest ? e.target.closest(".rc-o") : null;
      if (!b || b.disabled) return;
      K("rc").value = b.getAttribute("data-v"); K("rc").dispatchEvent(new Event("change")); rcClose();
    };
  }
  // ширина селектора — по выбранному рецепту, а не по самому длинному пункту списка (на телефоне — во всю строку)
  function fitRc() {
    var s = K("rc"), o = s.options[s.selectedIndex], cs, cv;
    if (!o || !s.offsetParent || !window.matchMedia("(min-width:880px)").matches) { s.style.width = ""; return; }
    cs = getComputedStyle(s); cv = fitRc.c || (fitRc.c = document.createElement("canvas").getContext("2d"));
    cv.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    s.style.width = Math.ceil(cv.measureText(o.text).width + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 24) + "px";
  }
  function syncSettings() {
    K("stcur").textContent = CRAFT_DIFFN[SV.diff] + (SV.set.book ? ", без мини-игры" : "");
    var t = CRAFT_TIERS[craftBmKey(PC.pb)];
    K("lvn").textContent = lvText(stDiffNow(), stHzNow()) + " Зона при БМ +" + craftBmKey(PC.pb) + ": «Отличное» — " + (t[0] ? "до " + t[0] + " клетки от цели" : "только сама цель") + ", «Хорошее» — до " + t[1] + ", «Годное» — до " + t[2] + ".";
  }
  function batchSeg() {
    var m = batchMax(), vals = [], i;
    for (i = 1; i <= m; i++) vals.push(i);
    if (SV.eq.n > m) SV.eq.n = m;
    seg(K("batch"), vals, SV.eq.n, function (v) { return "×" + v; }, function (v) { SV.eq.n = +v; saveSV(); fillRc(); renderShelf(); update(); });
  }
  function sgn(v) { v = +v; return v < 0 ? "−" + (-v) : "+" + v; }
  function pcLine() {
    var d = stDiffNow();
    K("pcline").textContent = "Из листа: редакция 20" + SV.ed + " · бонус мастерства " + sgn(PC.pb) + " · Инт " + sgn(PC.mod) +
      " · спасброски Лов " + sgn(SV.sb.l) + ", Тел " + sgn(SV.sb.t) + ". Вышедшие зелья кладутся в инвентарь" + (d === "e" || SV.rot === false ? "." : ", долгий отдых старит травы.");
  }
  function bindSettings() {
    pcLine();
    batchSeg();
    seg(K("pot"), ["s", "b", "a"], SV.eq.pot, function (v) { return CRAFT_POTS[v].n; }, function (v) { SV.eq.pot = v; saveSV(); batchSeg(); renderShelf(); update(); });
    EQK.concat("mask", "rack", "salt").forEach(function (k) {
      var c = K("eq-" + k);
      c.checked = !!SV.eq[k];
      c.onchange = function () { SV.eq[k] = c.checked; saveSV(); if (!SV.eq.sieve) EQ.sv = false; if (!SV.eq.heat) EQ.heat = false; if (!SV.eq.settle) EQ.pick = false; update(); };
    });
    var flags = { exp: [PC, "exp"], all: [SV, "all"] };
    Object.keys(flags).forEach(function (k) {
      var c = K(k), o = flags[k][0], f = flags[k][1];
      c.checked = !!o[f];
      c.onchange = function () {
        o[f] = c.checked; saveSV();
        if (k === "all") { if (!SV.all) SV.thin = {}; FOGK = ""; fillRc(); update(); }
        else update();
      };
    });
    K("starter").onclick = function () {
      showConfirmModal("Добавить стартовую сумку?", "Травы стартового набора лягут к\u00a0тем, что уже есть в\u00a0Сумке.", function () {
        craftAddStarter(SV); pick = -1; PU = ""; igScan(); saveSV(); renderShelf(); update();
        showToast("Стартовый набор добавлен в\u00a0Сумку", "success");
      }, "Добавить", { danger: false, icon: "plus" });
    };
    K("restart").onclick = function () { askReset(resetAll); };
    syncSettings();
  }

  // ---------- живой слой ----------
  function liquidFx(g, dt) {
    var hc = [Math.round(PV[0]), Math.round(PV[1])], tc = same(hc, O) || isH() ? [90, 150, 210] : rgbOf(SC[craftSectorOf(hc)]), i;
    for (i = 0; i < 3; i++) tint[i] += (tc[i] - tint[i]) * Math.min(1, dt * 2.5);
    var m = HP(g, PV), tn = tint.map(Math.round).join(","), gr = ctx.createRadialGradient(m[0], m[1], 0, m[0], m[1], g.Rl * 0.85);
    gr.addColorStop(0, "rgba(" + tn + ",.22)"); gr.addColorStop(1, "rgba(" + tn + ",0)"); ctx.fillStyle = gr; ctx.fillRect(g.x - g.Rl, g.y - g.Rl, g.Rl * 2, g.Rl * 2);
    if (!GL) {
      var c0 = UP(g, [0, 0]), dg = ctx.createRadialGradient(c0[0], c0[1], 0, c0[0], c0[1], g.s * 4.5);
      dg.addColorStop(0, "rgba(1,3,9,.5)"); dg.addColorStop(0.45, "rgba(1,3,9,.22)"); dg.addColorStop(1, "rgba(1,3,9,0)"); ctx.fillStyle = dg; ctx.fillRect(c0[0] - g.s * 4.5, c0[1] - g.s * 4.5, g.s * 9, g.s * 9);
      var rot = RM ? 0 : tNow * 0.22, spec = [[0, "rgba(0,0,0,.16)", 0.8], [0.14, "rgba(190,226,255,.13)", 0.3]];
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
      for (var a = 0; a < 7; a++) for (var q = 0; q < 2; q++) {
        var o = spec[q][0], col = spec[q][1], w = spec[q][2];
        ctx.beginPath();
        for (var j = 0; j <= 44; j++) { var r = MR * 1.05 - (MR * 1.05 - 0.35) * j / 44, th = a * TAU / 7 + o + rot + 1.5 * Math.log(MR / r), p = UP(g, [Math.cos(th) * r, Math.sin(th) * r]); if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
        ctx.strokeStyle = col; ctx.lineWidth = g.s * w; ctx.stroke();
      }
      ctx.restore();
      var fl = RM ? 1 : 0.8 + 0.2 * Math.sin(tNow * 6.3) * Math.sin(tNow * 2.7), wg = ctx.createRadialGradient(g.x, g.y, g.Rl * 0.72, g.x, g.y, g.Rl);
      wg.addColorStop(0, "rgba(255,120,40,0)"); wg.addColorStop(1, "rgba(255,120,40," + 0.16 * fl + ")"); ctx.fillStyle = wg; ctx.fillRect(g.x - g.Rl, g.y - g.Rl, 2 * g.Rl, 2 * g.Rl);
    }
    if (!RM) {
      if (!GL) {
        ctx.globalCompositeOperation = "lighter";
        for (i = 0; i < 3; i++) {
          var cx = g.x + Math.cos(tNow * 0.13 * (i + 1) + i * 2.1) * g.Rl * 0.45, cy = g.y + Math.sin(tNow * 0.1 * (i + 1.3) + i) * g.Rl * 0.4, rr = g.Rl * (0.3 + 0.08 * i), cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
          cg.addColorStop(0, "rgba(140,200,255,.07)"); cg.addColorStop(1, "rgba(140,200,255,0)"); ctx.fillStyle = cg; ctx.fillRect(cx - rr, cy - rr, 2 * rr, 2 * rr);
        }
        ctx.globalCompositeOperation = "source-over";
      }
      if (Math.random() < dt * 3.5 && FX.bub.length < 14) { var an = Math.random() * TAU, rd = Math.sqrt(Math.random()) * VR * 0.9; FX.bub.push({ u: [CAM[0] + Math.cos(an) * rd, CAM[1] + Math.sin(an) * rd], r: 0.12 + Math.random() * 0.2, t0: tNow, life: 1.2 + Math.random() * 1.8 }); }
    }
    FX.bub = FX.bub.filter(function (b) { return tNow - b.t0 < b.life + 0.3; });
    FX.bub.forEach(function (b) {
      var a2 = (tNow - b.t0) / b.life, ra = (tNow - b.t0) * 0.18, c = UP(g, [b.u[0] * Math.cos(ra) - b.u[1] * Math.sin(ra), b.u[0] * Math.sin(ra) + b.u[1] * Math.cos(ra)]);
      if (a2 < 1) {
        var r2 = b.r * g.s * Math.min(1, a2 * 2.5);
        ctx.beginPath(); ctx.arc(c[0], c[1], r2, 0, TAU); ctx.strokeStyle = "rgba(210,232,255,.42)"; ctx.lineWidth = 1; ctx.stroke(); dot(c[0] - r2 * 0.35, c[1] - r2 * 0.35, Math.max(0.6, r2 * 0.25), "#ffffff", 0.55);
      } else {
        var k = (tNow - b.t0 - b.life) / 0.3;
        ctx.beginPath(); ctx.arc(c[0], c[1], b.r * g.s * (1 + k * 1.6), 0, TAU); ctx.strokeStyle = "rgba(210,232,255," + (1 - k) * 0.4 + ")"; ctx.lineWidth = 1; ctx.stroke();
      }
    });
  }
  // ---------- жидкость (WebGL): прозрачное зелье, глубокая воронка ----------
  var GL = null, GLERR = "";
  var FS = [
    '#define DEEP',
    'precision highp float;uniform vec2 uR,uC,uW;uniform float uS,uT,uF,uRl;uniform vec3 uK[6];',
    'const float TP=6.2831853;',
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}',
    'float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}',
    'float pn(vec2 p,float k){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,k),b=mod(i.x+1.,k);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);}',
    'float pf(vec2 p,float k){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*pn(p,k);p=p*2.+vec2(0.,7.31);k*=2.;a*=.5;}return s;}',
    'vec3 sec(vec2 p){float a=atan(p.y,p.x);vec3 c=vec3(0.);float w=0.;for(int k=0;k<6;k++){float d=abs(mod(a-radians(-90.+60.*float(k))+3.14159,6.28318)-3.14159),x=exp(-d*d*5.);c+=uK[k]*x;w+=x;}return c/w;}',
    'float fire(vec2 fc){float e=smoothstep(uRl*.7,uRl,length(fc-uW));return e*e*uF;}',
    'float cv(vec2 p,float k,float t){vec2 i=floor(p),f=fract(p);float d1=9.,d2=9.;',
    ' for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),c=i+g;c.x=mod(c.x,k);vec2 o=.5+.42*sin(t+TP*h2(c));vec2 d=g+o-f;float l=dot(d,d);if(l<d1){d2=d1;d1=l;}else if(l<d2){d2=l;}}',
    ' return sqrt(d2)-sqrt(d1);}',
    'float rip(vec2 p,float t){float r=length(p);vec2 q=vec2(atan(p.y,p.x)/TP*28.,log(r+2.)*28./TP);q.x+=q.y*.45-t*.4;q.y+=t*.18;return pf(q*vec2(1.,1.5),28.)*smoothstep(1.5,6.,r);}',
    'float caus(vec2 pb,float t){float rb=length(pb);vec2 c=vec2(atan(pb.y,pb.x)/TP*22.,log(rb+2.)*22./TP);c.x+=c.y*.45-t*.28;c.y+=t*.12;',
    ' c+=(vec2(pf(c+vec2(0.,5.),22.),pf(c+vec2(0.,9.),22.))-.5)*.6;',
    ' float ca=exp(-cv(c,22.,t*1.3)*5.)*.7+exp(-cv(c*2.+vec2(0.,1.7),44.,t*1.7)*7.)*.4;return ca*ca*smoothstep(1.,5.,rb);}',
    'void main(){vec2 fc=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y),p=(fc-uC)/uS;float r=length(p),e=length(fc-uW)/uRl,t=uT;',
    '#ifdef DEEP',
    ' float W=30.,D=2.2*exp(-r*r/W),K=1.8;',
    '#else',
    ' float W=16.,D=1.25*exp(-r*r/W),K=1.1;',
    '#endif',
    ' float dep=.45+.75*sqrt(max(0.,1.-e*e))+D,ex=.07,r0=rip(p,t);',
    ' vec2 g=vec2(rip(p+vec2(ex,0.),t)-r0,rip(p+vec2(0.,ex),t)-r0)/ex*.55+p*D*2./W;vec3 N=normalize(vec3(-g,1.));',
    ' vec2 pb=p+N.xy*dep*K;',
    '#ifdef DEEP',
    ' vec2 dl=N.xy*dep*.2;vec3 ca=vec3(caus(pb+dl,t),caus(pb,t),caus(pb-dl,t));',
    '#else',
    ' vec3 ca=vec3(caus(pb,t));',
    '#endif',
    ' vec3 bot=vec3(.16,.14,.12)*(.7+.6*fb(pb*.7)),bl=bot*(.55+ca*2.2*vec3(1.,.97,.85));',
    ' vec3 sc=sec(p),lc=mix(vec3(.22,.78,.68),sc,.5*smoothstep(3.,14.,r));',
    ' vec3 T=exp(-((1.-lc)*1.9+.08)*dep),col=bl*T*1.4+lc*(1.-T)*.14;',
    ' vec3 L=normalize(vec3(-.25,-.35,.9)),H=normalize(L+vec3(0.,0.,1.));float sp=max(dot(N,H),0.);',
    ' col+=vec3(.8,.92,1.)*(pow(sp,300.)*.5+pow(sp,30.)*.05)*smoothstep(2.,5.,r);',
    '#ifdef DEEP',
    ' vec2 q=vec2(atan(p.y,p.x)/TP*10.,log(r+.5)*10./TP);q.x+=q.y*1.3-t*.18;q.y+=t*.15;',
    ' col+=vec3(.7,.9,.85)*pow(1.-abs(2.*pf(vec2(q.x*2.,q.y*.5),20.)-1.),30.)*.22*smoothstep(1.,4.,r)*smoothstep(16.,9.,r);',
    ' vec3 Nf=normalize(vec3(-p*D*2./W,1.)),Hf=normalize(normalize(vec3(-.25,-.35,.9))+vec3(0.,0.,1.));col+=vec3(.75,.9,1.)*max(pow(max(dot(Nf,Hf),0.),24.)-pow(Hf.z,24.),0.)*.4*smoothstep(1.,3.,r);',
    '#endif',
    ' col=mix(col,vec3(.04,.06,.08),(.03+.97*pow(1.-N.z,5.))*.6);',
    ' col+=vec3(.55,.9,.85)*smoothstep(.955,.995,e)*.22;',
    ' col*=mix(.35,1.,smoothstep(.2,3.,r));',
    ' col+=vec3(1.,.42,.12)*fire(fc)*.26;gl_FragColor=vec4(col,1.);}'
  ].join("\n");
  function shader(gl, t, src) {
    var o = gl.createShader(t);
    gl.shaderSource(o, src); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
    return o;
  }
  // потеря WebGL: пока контекста нет, рисует запасной слой; вернулся — собираем заново (АУД6-3, K9)
  var GLLOST = [];
  function glWatch(c, set) {
    c.addEventListener("webglcontextlost", function (e) { e.preventDefault(); if (GLLOST.indexOf(c) < 0) GLLOST.push(c); set(false); });
    c.addEventListener("webglcontextrestored", function () { GLLOST = GLLOST.filter(function (x) { return x !== c; }); set(null); });
  }
  function glOk() {
    if (GL !== null) return !!GL;
    GL = false;
    try {
      var c = document.createElement("canvas"), gl = c.getContext("webgl", { antialias: false, alpha: false });
      if (!gl) { GLERR = "нет контекста webgl"; return false; }
      var pr = gl.createProgram();
      gl.attachShader(pr, shader(gl, gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}")); gl.attachShader(pr, shader(gl, gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
      gl.useProgram(pr);
      var b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      var u = {};
      ["uR", "uC", "uW", "uS", "uT", "uF", "uRl", "uK"].forEach(function (k) { u[k] = gl.getUniformLocation(pr, k); });
      var ks = [];
      SC.forEach(function (h) { rgbOf(h).forEach(function (v) { ks.push(v / 255); }); });
      var kn = [];
      for (var i = 0; i < 18; i++) kn.push([0.56, 0.65, 0.75][i % 3]);
      GL = { c: c, gl: gl, u: u, ks: new Float32Array(ks), kn: new Float32Array(kn), kh: null };
      glWatch(c, function (v) { GL = v; MAPK = ""; STW = null; });
    } catch (e) { GLERR = String(e.message); if (window.console) console.warn("WebGL жидкость выключена:", e.message); GL = false; }
    return !!GL;
  }
  function liquidGL(g) {
    if (!glOk()) return;
    var c = GL.c, gl = GL.gl, u = GL.u, q = (LITE ? 1 : Math.min(window.devicePixelRatio || 1, 2)) * 0.75, S = Math.max(2, Math.round(2 * g.Rl * q));
    if (c.width !== S) { c.width = c.height = S; gl.viewport(0, 0, S, S); }
    var k = S / (2 * g.Rl);
    gl.uniform2f(u.uR, S, S); gl.uniform2f(u.uC, (g.Rl - CAM[0] * g.s) * k, (g.Rl - CAM[1] * g.s) * k); gl.uniform2f(u.uW, S / 2, S / 2); gl.uniform1f(u.uS, g.s * k); gl.uniform1f(u.uRl, S / 2);
    if (GL.kh !== isH()) { GL.kh = isH(); gl.uniform3fv(u.uK, GL.kh ? GL.kn : GL.ks); }
    gl.uniform1f(u.uT, anT()); gl.uniform1f(u.uF, !AN.fire ? 1 : 0.82 + 0.18 * Math.sin(tNow * 6.3) * Math.sin(tNow * 2.7));
    gl.drawArrays(gl.TRIANGLES, 0, 3); ctx.imageSmoothingQuality = "high"; ctx.drawImage(c, g.x - g.Rl, g.y - g.Rl, 2 * g.Rl, 2 * g.Rl);
  }
  // ---------- огонь (WebGL): рваные языки из шума бегут наружу; без WebGL — языки-лепестки ----------
  var FIRE = null, GF = null;
  var FS_FIRE = [
    'precision highp float;uniform vec2 uR,uO;uniform float uRc,uH,uT,uF,uL;',
    'const float TP=6.2831853;',
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}',
    'float pn(vec2 p,float k){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,k),b=mod(i.x+1.,k);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);}',
    'float pf(vec2 p,float k){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*pn(p,k);p=p*2.+vec2(0.,7.31);k*=2.;a*=.5;}return s;}',
    'void main(){vec2 fc=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y),v=fc-uO;float r=length(v),a=atan(v.y,v.x),ax=a/TP,t=uT;',
    ' float room=uH/max(abs(cos(a)),abs(sin(a)))-uRc,L=min(room*.9,uRc*.34),y=(r-uRc)/L;',
    ' if(y<-.25){gl_FragColor=vec4(0.);return;}',
    ' float hh=(.55+.45*pn(vec2(ax*7.,t*.45),7.))*(.6+.4*(.5+.5*sin(a)))*(.8+.25*uF);',
    ' vec2 q=vec2(ax*28.,(r-uRc)/uRc*9.-t*2.3);',
    ' vec2 w=vec2(pf(vec2(q.x*.5,q.y*.7+t*.3),14.),pf(vec2(q.x*.5,q.y*.7+3.7),14.))-.5;',
    ' float heat=pf(vec2(q.x+w.x*3.,q.y+w.y*1.6),28.)*1.5-.33-y/hh,T=clamp(heat*1.6,0.,1.);',
    ' vec3 fcol=mix(vec3(.5,.06,.02),vec3(1.,.38,.07),smoothstep(0.,.3,T));fcol=mix(fcol,vec3(1.,.74,.28),smoothstep(.3,.62,T));fcol=mix(fcol,vec3(1.,.97,.85),smoothstep(.78,1.,T));',
    ' float fa=smoothstep(0.,.1,heat);',
    ' float gy=max(r-uRc,0.)/uRc,ga=exp(-gy*7.)*.36*mix(1.,.35,uL)*uF*(.7+.3*pn(vec2(ax*10.,t*.7),10.));',
    ' float ed=1.-smoothstep(.6,.92,(r-uRc)/room);',
    ' vec2 s=vec2(ax*90.,y*6.-t*2.6),ci=floor(s),cc=vec2(mod(ci.x,90.),ci.y);float hs=h(cc+.13);',
    ' float sp=step(.972,hs)*smoothstep(.16,0.,length(fract(s)-.25-.5*h2(cc)))*smoothstep(0.,.25,y)*smoothstep(1.9,.4,y)*(.55+.45*sin(t*11.+hs*50.));',
    ' vec3 c=vec3(1.,.42,.12)*ga;float A=ga;',
    ' c=fcol*fa+c*(1.-fa);A=fa+A*(1.-fa);',
    ' c+=vec3(1.,.82,.5)*sp;A=max(A,sp);',
    ' gl_FragColor=vec4(min(c,vec3(A)),A)*ed;}'
  ].join("\n");
  function fireOk() {
    if (GF !== null) return !!GF;
    GF = false;
    try {
      var c = document.createElement("canvas"), gl = c.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true });
      if (!gl) return false;
      var pr = gl.createProgram();
      gl.attachShader(pr, shader(gl, gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}")); gl.attachShader(pr, shader(gl, gl.FRAGMENT_SHADER, FS_FIRE));
      gl.bindAttribLocation(pr, 0, "a"); gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
      gl.useProgram(pr);
      var b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      var u = {};
      ["uR", "uO", "uRc", "uH", "uT", "uF", "uL"].forEach(function (k) { u[k] = gl.getUniformLocation(pr, k); });
      GF = { c: c, gl: gl, u: u };
      glWatch(c, function (v) { GF = v; });
    } catch (e) { if (window.console) console.warn("WebGL огонь выключен:", e.message); GF = false; }
    return !!GF;
  }
  function fireFx(g) {
    var t = AN.fire ? tNow : 0, h = Math.min(CW, CH) / 2, fl = !AN.fire ? 1 : 0.82 + 0.18 * Math.sin(t * 6.3) * Math.sin(t * 2.7);
    if (fireOk()) {
      var c = GF.c, gl = GF.gl, u = GF.u, q = (LITE ? 1 : Math.min(window.devicePixelRatio || 1, 2)) * 0.6, W = Math.max(2, Math.round(CW * q)), H = Math.max(2, Math.round(CH * q));
      if (c.width !== W || c.height !== H) { c.width = W; c.height = H; gl.viewport(0, 0, W, H); }
      var k = W / CW;
      gl.uniform2f(u.uR, W, H); gl.uniform2f(u.uO, g.x * k, g.y * k); gl.uniform1f(u.uRc, g.Rc * k); gl.uniform1f(u.uH, h * k); gl.uniform1f(u.uT, AN.fire ? tNow : 3); gl.uniform1f(u.uL, 0); gl.uniform1f(u.uF, fl);
      gl.drawArrays(gl.TRIANGLES, 0, 3); ctx.imageSmoothingQuality = "high"; ctx.drawImage(c, 0, 0, CW, CH);
      return;
    }
    var i, L, n;
    if (!FIRE) {
      var R = craftRnd(4242);
      FIRE = [];
      for (L = 0; L < 2; L++) for (i = 0, n = L ? 34 : 58; i < n; i++) FIRE.push({ L: L, a: (i + R() * 0.8) / n * TAU, k: 0.35 + R() * 0.75, w: 0.55 + R() * 0.8, f: 3 + R() * 4, p: R() * TAU, q: R() * TAU });
    }
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    var gr = ctx.createRadialGradient(g.x, g.y, g.Rc * 0.95, g.x, g.y, h * 0.99);
    gr.addColorStop(0, "rgba(255,110,30," + 0.45 * fl + ")"); gr.addColorStop(0.5, "rgba(220,60,15," + 0.14 * fl + ")"); gr.addColorStop(1, "rgba(160,30,10,0)");
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(g.x, g.y, h, 0, TAU); ctx.fill();
    FIRE.forEach(function (F) {
      var ca = Math.cos(F.a), sa = Math.sin(F.a), room = h / Math.max(Math.abs(ca), Math.abs(sa)) - g.Rc, wt = 0.4 + 0.6 * (0.5 + 0.5 * sa),
        nn = 0.6 + 0.4 * Math.sin(t * F.f + F.p) * Math.sin(t * 1.9 + F.q), len = Math.min(room * 0.85, g.Rc * 0.32 * wt) * F.k * nn * (F.L ? 0.5 : 1) + g.rimW * 0.35;
      if (len <= 2) return;
      var hw = TAU * g.Rc / 58 * F.w * (F.L ? 0.55 : 1), sw = Math.sin(t * 3.1 + F.q) * hw * 0.9 + hw * 0.5 * Math.sin(F.p);
      ctx.save(); ctx.translate(g.x + ca * (g.Rc - g.rimW * 0.35), g.y + sa * (g.Rc - g.rimW * 0.35)); ctx.rotate(F.a + Math.PI / 2);
      ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.bezierCurveTo(-hw * 1.1, -len * 0.4, sw - hw * 0.3, -len * 0.7, sw, -len); ctx.bezierCurveTo(sw + hw * 0.3, -len * 0.7, hw * 1.1, -len * 0.4, hw, 0); ctx.closePath();
      var lg = ctx.createLinearGradient(0, 0, 0, -len);
      if (F.L) { lg.addColorStop(0, "rgba(255,240,170,.7)"); lg.addColorStop(0.5, "rgba(255,180,70,.35)"); lg.addColorStop(1, "rgba(255,140,40,0)"); }
      else { lg.addColorStop(0, "rgba(255,140,45,.55)"); lg.addColorStop(0.55, "rgba(225,70,20,.3)"); lg.addColorStop(1, "rgba(150,25,10,0)"); }
      ctx.fillStyle = lg; ctx.fill(); ctx.restore();
    });
    ctx.restore();
  }
  function lockFx(x, y, r, col) {
    ctx.save(); ctx.lineWidth = Math.max(1.5, r * 0.22); ctx.strokeStyle = "rgba(3,7,15,.85)"; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - r * 0.35, r * 0.42, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, r * 0.14); ctx.stroke();
    ctx.fillStyle = "rgba(3,7,15,.85)"; ctx.fillRect(x - r * 0.62, y - r * 0.38, r * 1.24, r * 1.02); ctx.fillStyle = col; ctx.fillRect(x - r * 0.5, y - r * 0.26, r, r * 0.78); ctx.restore();
  }
  function targetsFx(g) {
    if (isH()) return;
    var rj = recJ();
    LIST.forEach(function (p, j) {
      if (j === rj || !known(p)) return;
      var c = HP(g, p.t), r = g.s * 0.34, lock = p.c && !catHas(p);
      dpath(c[0], c[1], r + 1.5); ctx.strokeStyle = "rgba(3,7,15,.8)"; ctx.lineWidth = 3; ctx.setLineDash(lock ? [2, 2] : []); ctx.stroke();
      dpath(c[0], c[1], r); ctx.strokeStyle = SC[p.s]; ctx.lineWidth = 1.8; ctx.stroke(); ctx.setLineDash([]);
      if (!lock) dot(c[0], c[1], Math.max(1.4, r * 0.28), SC[p.s], 1);
    });
  }
  function hazardFx(g) {
    for (var c = 0; c < NC; c++) {
      var t = LV.hz[c];
      if (!t || !hzSee(c)) continue;
      var p = HP(g, CELLS[c]), r = g.s * 0.9, col = HZC[t], pul = RM ? 1 : 0.85 + 0.15 * Math.sin(tNow * 3 + c);
      hexAt(ctx, p, r * 0.96); ctx.fillStyle = rgba(col, (t === 5 ? 0.24 : 0.42) * pul); ctx.fill(); ctx.strokeStyle = "rgba(3,7,15,.7)"; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.setLineDash([4, 3]); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.stroke(); ctx.setLineDash([]);
      if (t === 5) {
        ctx.beginPath(); ctx.moveTo(p[0] - r * 0.5, p[1] - r * 0.35); ctx.lineTo(p[0] - r * 0.1, p[1] + r * 0.05); ctx.lineTo(p[0] + r * 0.05, p[1] - r * 0.2); ctx.lineTo(p[0] + r * 0.5, p[1] + r * 0.35);
        ctx.strokeStyle = "rgba(3,7,15,.9)"; ctx.lineWidth = 3; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
      } else {
        var R = craftRnd(c * 13 + t);
        for (var i = 0; i < 3; i++) { var a = i * TAU / 3 + (RM ? 0 : tNow * (t === 4 ? 0.3 : 1.2)), q = [p[0] + Math.cos(a) * r * 0.36, p[1] + Math.sin(a) * r * 0.36]; dot(q[0], q[1], r * (0.1 + R() * 0.08), t === 4 ? "#2a2018" : col, 0.9); }
      }
    }
  }
  function zoneFx(g) {
    var rj = recJ(), i;
    LBL = null;
    if (rj >= 0 && !isH()) {
      var p = LIST[rj], lock = p.c && !catHas(p), t = CRAFT_TIERS[craftBmKey(PC.pb)], col = lock ? "#9aa3b5" : NAV, cs = craftZoneCells(Z, rj, PC.pb, 1);
      for (i = 0; i < cs.length; i++) {
        var c = cs[i], dz = Z.dz[c], base = dz <= t[0] ? 0.46 : dz <= t[1] ? 0.3 : 0.16, pul = RM ? 1 : 0.8 + 0.2 * Math.sin(tNow * 2.4 - dz * 1.1);
        hexAt(ctx, HP(g, CELLS[c]), g.s * 0.86); ctx.fillStyle = rgba(col, base * pul); ctx.fill(); ctx.strokeStyle = rgba(lock ? "#d5dbe6" : "#ffc08f", 0.55 * pul); ctx.lineWidth = 1; ctx.stroke();
      }
      var cc = HP(g, p.t);
      ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = LITE ? 0 : 12; hexAt(ctx, cc, g.s * 0.97); ctx.setLineDash([4, 3]); ctx.lineDashOffset = RM ? 0 : -tNow * 10; ctx.strokeStyle = lock ? "#d5dbe6" : "#ffc08f"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      if (lock) lockFx(cc[0], cc[1], g.s * 0.5, "#d5dbe6");
      LBL = [p.n, cc[0], cc[1] - g.s * 1.55, lock ? "#d5dbe6" : "#ffd2a8", Math.round(Math.max(13, Math.min(17, g.s * 0.95)))];
    }
    FX.flash = FX.flash.filter(function (f) { return tNow - f.t0 < 0.7; });
    FX.flash.forEach(function (f) { hexAt(ctx, HP(g, f.h), g.s * 0.95); ctx.fillStyle = "rgba(239,106,94," + (1 - (tNow - f.t0) / 0.7) * 0.6 + ")"; ctx.fill(); });
  }
  function trailFx(g) {
    if (flask) return;
    var pts = TR.map(function (h) { return HP(g, h); });
    pts.push(HP(g, PV));
    poly(pts, "rgba(3,7,15,.45)", 6, null, 1); poly(pts, "rgba(53,166,242,.35)", 11, null, 1); poly(pts, "#a8dcff", 3.2, null, 1);
    TR.slice(1).forEach(function (h) { var c = HP(g, h); dot(c[0], c[1], 2.2, "#d8f0ff", 0.85); });
  }
  function hintFx(g) {
    if (pick < 0 || B.done || BUSY || ST.added >= hintCap()) return;
    var ge = pickIng();
    if (!ge || !kP(ge.n)) return;
    var r = craftRun(B.p, craftMoves(ge, EQ.heat ? CRAFT_MOV.heat : ST.mult ? CRAFT_MOV.mortar : 1, EQ.sv), B.blk), cl = r.cells.map(function (i) { return CELLS[i]; }), pts = cl.map(function (h) { return HP(g, h); });
    if (pts.length > 1) {
      ctx.save(); ctx.beginPath(); pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "rgba(3,7,15,.6)"; ctx.lineWidth = 5.5; ctx.stroke();
      ctx.setLineDash([6, 6]); ctx.lineDashOffset = RM ? 0 : -tNow * 22; ctx.strokeStyle = "#e6f5ff"; ctx.lineWidth = 2.6; ctx.stroke(); ctx.restore();
      var e = pts[pts.length - 1];
      dpath(e[0], e[1], g.s * 0.46); ctx.globalAlpha = RM ? 0.8 : 0.6 + 0.3 * Math.sin(tNow * 4); ctx.strokeStyle = "#ffd2a8"; ctx.lineWidth = 2.2; ctx.stroke(); ctx.globalAlpha = 1;
    }
    if (r.stopD >= 0) { var e2 = cl[cl.length - 1], s = HP(g, [e2[0] + DIRS[r.stopD][0], e2[1] + DIRS[r.stopD][1]]); crossMark(s[0], s[1], g.s * 0.3, "#ef6a5e"); }
  }
  function ripplesFx(g) {
    FX.rip = FX.rip.filter(function (r) { return tNow - r.t0 < r.dur; });
    FX.rip.forEach(function (r) {
      var k = (tNow - r.t0) / r.dur, c = UP(g, r.u);
      ctx.beginPath(); ctx.arc(c[0], c[1], g.s * (0.25 + k * r.r1), 0, TAU); ctx.strokeStyle = r.col; ctx.globalAlpha = (1 - k) * 0.65; ctx.lineWidth = 1 + 2 * (1 - k); ctx.stroke();
    });
    ctx.globalAlpha = 1;
    FX.sw = FX.sw.filter(function (w) { return tNow - w.t0 < 0.8; });
    FX.sw.forEach(function (w) {
      var k = (tNow - w.t0) / 0.8, c = UP(g, w.u);
      ctx.lineCap = "round";
      for (var j = 0; j < 6; j++) {
        var rr = g.s * ((j % 2 ? 1.35 : 2.1) - 0.8 * k), a0 = tNow * (j % 2 ? -11 : 9) + j * TAU / 6;
        ctx.beginPath(); ctx.arc(c[0], c[1], rr, a0, a0 + 1.1); ctx.strokeStyle = "rgba(3,7,15," + (1 - k) * 0.5 + ")"; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = "rgba(216,240,255," + (1 - k) * 0.95 + ")"; ctx.lineWidth = 3.4; ctx.stroke();
      }
    });
  }
  function markerFx(g) {
    if (flask) return;
    var m = HP(g, PV), bob = RM ? 0 : Math.sin(tNow * 2.6) * g.s * 0.07, sx = shake ? Math.sin(tNow * 70) * shake * g.s * 0.28 : 0, x = m[0] + sx, y = m[1] + bob - g.s * 0.08, r = Math.max(7, g.s * 0.62);
    ctx.globalAlpha = 0.45; ctx.fillStyle = "#000"; ctx.beginPath(); ctx.ellipse(m[0] + 2, m[1] + r * 0.6, r * 0.8, r * 0.3, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    ctx.save(); ctx.shadowColor = "rgba(243,133,54,.9)"; ctx.shadowBlur = LITE ? 0 : 16; dpath(x, y, r);
    var lg = ctx.createLinearGradient(x, y - r, x, y + r);
    lg.addColorStop(0, "#ffe2c6"); lg.addColorStop(0.45, NAV); lg.addColorStop(1, "#9c3f15"); ctx.fillStyle = lg; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x - r, y); ctx.lineTo(x, y); ctx.closePath(); ctx.fillStyle = "rgba(255,255,255,.3)"; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x, y + r); ctx.lineTo(x + r, y); ctx.lineTo(x, y); ctx.closePath(); ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fill();
    dpath(x, y, r + 1.6); ctx.strokeStyle = "rgba(3,7,15,.85)"; ctx.lineWidth = 3; ctx.stroke(); dpath(x, y, r); ctx.strokeStyle = "rgba(255,236,220,.95)"; ctx.lineWidth = 1.4; ctx.stroke();
    var gl = RM ? 0.6 : Math.max(0, Math.sin(tNow * 1.7));
    if (gl > 0.05) star(x - r * 0.33, y - r * 0.36, r * 0.42 * gl, "#ffffff", gl);
    if (ST.mult && !B.done) tlabel("×" + fmt(CRAFT_MOV.mortar, 1), x + r + 17, y - r * 0.95, "#ffc08f", 17);
  }
  function pickFx(g) {
    if (!EQ.pick || B.done) return;
    var a = 0.55 + 0.45 * (RM ? 1 : Math.sin(tNow * 5)), st = craftAdjStones(B);
    st.forEach(function (c) { var p = HP(g, CELLS[c]); ctx.beginPath(); ctx.arc(p[0], p[1], g.s * 0.78, 0, TAU); ctx.strokeStyle = "rgba(243,133,54," + a + ")"; ctx.lineWidth = 2.5; ctx.stroke(); });
  }
  function txtFx(g) {
    FX.txt = FX.txt.filter(function (f) { return tNow - f.t0 < 1.5; });
    FX.txt.forEach(function (f) { var k = RM ? 0 : (tNow - f.t0) / 1.5, p = UP(g, f.u); tlabel(f.s, p[0], p[1] - g.s * (1.2 + k * 1.4), f.col, 18); });
  }
  function fallFx(g) {
    FX.fall = FX.fall.filter(function (f) { return tNow - f.t0 < f.dur; });
    FX.fall.forEach(function (f) {
      var k = Math.max(0, (tNow - f.t0) / f.dur), e = k * k, c = UP(g, f.u), s = Math.max(g.s, 12);
      ctx.globalAlpha = 0.2 + 0.45 * e; ctx.fillStyle = "#000"; ctx.beginPath(); ctx.ellipse(c[0], c[1], s * (1.3 - 0.55 * e), s * (0.6 - 0.25 * e), 0, 0, TAU); ctx.fill();
      var sc = (3.2 - 1.6 * e) * s / 24;
      ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * e; ctx.translate(c[0], c[1] - (1 - e) * s * 2.4); ctx.rotate((1 - e) * 1.6); ctx.scale(sc, sc); ctx.translate(-12, -12);
      ctx.lineWidth = 3.2; ctx.lineJoin = "round"; ctx.strokeStyle = "rgba(3,7,15,.85)"; ctx.stroke(P2[f.kind].f); ctx.shadowColor = "rgba(255,255,255,.55)"; ctx.shadowBlur = LITE ? 0 : 10; ctx.fillStyle = f.col; ctx.fill(P2[f.kind].f);
      ctx.shadowBlur = 0; ctx.strokeStyle = "rgba(5,13,30,.55)"; ctx.lineWidth = 1.4; ctx.lineCap = "round"; ctx.stroke(P2[f.kind].s); ctx.restore();
    });
    ctx.globalAlpha = 1;
  }
  // ---------- колба итога: гравюра, цвет зелья поднимается снизу; координаты — в поле рисунка 1024×1024 ----------
  var KB = null, KBC = null;
  function kbInit() {
    if (KB) return;
    KB = ["assets/craft/kolba-bad.webp", "assets/craft/kolba-ok.webp"].map(function (s) { var i = new Image(); i.src = s; return i; });
  }
  function kbPath(c, q) {
    c.beginPath();
    if (q) c.ellipse(512, 652, 206, 40, 0, Math.PI, TAU); else c.ellipse(512, 712, 212, 42, 0, Math.PI, TAU);
    c.arc(512, 700, q ? 211 : 212, q ? -0.229 : 0.057, q ? Math.PI + 0.229 : Math.PI - 0.057); c.closePath();
  }
  function kbColor(f) {
    var k = f.col + (f.q ? 1 : 0);
    if (KBC && KBC.k === k) return KBC;
    var c = document.createElement("canvas"); c.width = c.height = 768;
    var x = c.getContext("2d");
    x.scale(0.75, 0.75); x.save(); kbPath(x, f.q); x.clip();
    x.drawImage(KB[f.q ? 1 : 0], 0, 0, 1024, 1024); x.globalCompositeOperation = "color"; x.globalAlpha = f.q ? 0.92 : 0.6; x.fillStyle = f.col; x.fillRect(0, 0, 1024, 1024);
    if (f.q) {
      x.globalAlpha = 1; x.globalCompositeOperation = "screen";
      var l = x.createRadialGradient(540, 800, 20, 512, 720, 240);
      l.addColorStop(0, rgba(f.col, 0.55)); l.addColorStop(1, rgba(f.col, 0.12)); x.fillStyle = l; x.fillRect(0, 0, 1024, 1024);
    }
    x.restore(); c.k = k; KBC = c;
    return c;
  }
  function flaskFx(g, dt) {
    if (!flask) return;
    var q = flask.q, im = KB[q ? 1 : 0], a = RM ? 9 : tNow - flask.t0, L = g.Rl;
    ctx.globalAlpha = Math.min(0.93, a * 1.3); ctx.fillStyle = "#03070f"; ctx.beginPath(); ctx.arc(g.x, g.y, L, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    if (!im.complete || !im.naturalWidth) return;
    var ap = Math.min(1, Math.max(0, (a - 0.25) / 0.6));
    if (ap <= 0) return;
    var e = 1 - Math.pow(1 - ap, 3), S = L * 1.86 * (0.86 + 0.14 * e), cx = g.x, cy = g.y - L * 0.07 + (1 - e) * L * 0.12;
    var X = function (v) { return cx + (v - 512) / 1024 * S; }, Y = function (v) { return cy + (v - 517) / 1024 * S; }, R = S * 0.21, gy = Y(700);
    var lv = Math.min(1, Math.max(0, (a - 0.7) / 1.1)), le = lv * lv * (3 - 2 * lv), i;
    if (q && le > 0) {
      var gl = ctx.createRadialGradient(cx, gy, R * 0.4, cx, gy, R * 2.4);
      gl.addColorStop(0, rgba(flask.col, 0.34 * le)); gl.addColorStop(1, rgba(flask.col, 0)); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(g.x, g.y, L, 0, TAU); ctx.fill();
    }
    ctx.save(); ctx.beginPath(); ctx.arc(g.x, g.y, L, 0, TAU); ctx.clip(); ctx.globalAlpha = e; ctx.globalCompositeOperation = "screen"; ctx.drawImage(im, X(0), Y(0), S, S); ctx.globalCompositeOperation = "source-over";
    if (le > 0) {
      var top = 920 - le * 320;
      ctx.beginPath(); ctx.moveTo(X(260), Y(930));
      for (var v = 260; v <= 764; v += 24) ctx.lineTo(X(v), Y(top + (RM || lv === 1 ? 0 : Math.sin(v / 44 + a * 7) * 9 * (1 - le))));
      ctx.lineTo(X(764), Y(930)); ctx.closePath(); ctx.clip(); ctx.drawImage(kbColor(flask), X(0), Y(0), S, S);
    }
    ctx.restore();
    if (q && lv === 1 && !RM) {
      for (i = 0; i < 6; i++) {
        var t = (a * 0.22 + i / 6) % 1, by = 880 - t * 200, bx = 512 + Math.sin(i * 2.3 + a * 1.4) * 95;
        ctx.beginPath(); ctx.arc(X(bx), Y(by), S * 0.006 * (1 + i % 3 * 0.35), 0, TAU); ctx.strokeStyle = "rgba(255,248,228," + (0.6 * Math.sin(t * Math.PI)).toFixed(2) + ")"; ctx.lineWidth = 1; ctx.stroke();
      }
    }
    if (flask.unk && q && a > 1) {
      ctx.save(); ctx.translate(X(662), Y(396)); ctx.rotate(-0.48); ctx.fillStyle = "#2a1f12"; ctx.font = "700 " + Math.round(S * 0.075) + "px Georgia,serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("?", 0, S * 0.004); ctx.restore();
    }
    if (!q && a > 0.9 && !RM && Math.random() < dt * 5) FX.pt.push({ u: [CAM[0] + (cx - g.x) / g.s + (Math.random() - 0.5) * 0.6, CAM[1] + (Y(150) - g.y) / g.s], v: [(Math.random() - 0.5) * 0.4, -1.1], life: 1.8, age: 0, col: "#9aa0a8", sz: 3, kind: "smoke" });
    if (q && a > 1.9) {
      for (i = 0; i < q; i++) {
        var k = Math.min(1, Math.max(0, (a - 1.9 - i * 0.15) / 0.3));
        if (k <= 0) continue;
        var dx = (i - (q - 1) / 2) * L * 0.15, dy = g.y + L * 0.83, rr = L * 0.05 * back(k);
        ctx.save(); ctx.shadowColor = NAV; ctx.shadowBlur = LITE ? 0 : 10; dpath(cx + dx, dy, rr); ctx.fillStyle = NAV; ctx.fill(); ctx.restore();
      }
      if (!RM && q >= 2 && Math.random() < dt * (q === 3 ? 16 : 6)) {
        var an = Math.random() * TAU, r2 = R * (1.1 + Math.random() * 0.5) / g.s;
        FX.pt.push({ u: [CAM[0] + (cx - g.x) / g.s + Math.cos(an) * r2, CAM[1] + (gy - g.y) / g.s + Math.sin(an) * r2], v: [0, -0.25], life: 0.9, age: 0, col: q === 3 ? "#ffd36b" : "#ffe9c9", sz: 6 + Math.random() * 4, kind: "spark" });
      }
    }
  }
  function particlesFx(g, dt) {
    FX.pt.forEach(function (p) {
      p.age += dt;
      if (p.kind === "orb") { p.a += p.w * dt; p.rad *= 1 - dt * 1.3; p.u = [p.c[0] + Math.cos(p.a) * p.rad, p.c[1] + Math.sin(p.a) * p.rad]; }
      else { p.u[0] += p.v[0] * dt; p.u[1] += p.v[1] * dt; var dr = p.kind === "smoke" || p.kind === "spark" ? 0.4 : 3; p.v[0] *= 1 - dr * dt; p.v[1] *= 1 - dr * dt; }
    });
    FX.pt = FX.pt.filter(function (p) { return p.age < p.life; });
    FX.pt.forEach(function (p) {
      var c = UP(g, p.u), k = p.age / p.life;
      if (p.kind === "spark") { ctx.save(); ctx.shadowColor = p.col; ctx.shadowBlur = LITE ? 0 : 10; star(c[0], c[1], p.sz * (1 - k * 0.5), p.col, Math.sin(k * Math.PI)); ctx.restore(); }
      else if (p.kind === "orb") { ctx.save(); ctx.shadowColor = "#bfe6ff"; ctx.shadowBlur = LITE ? 0 : 8; dot(c[0], c[1], p.sz, p.col, 1 - k * 0.6); ctx.restore(); }
      else if (p.kind === "smoke") { ctx.globalAlpha = (1 - k) * 0.32; ctx.beginPath(); ctx.arc(c[0], c[1], g.s * (0.35 + k * 1.1), 0, TAU); ctx.fillStyle = p.col; ctx.fill(); ctx.globalAlpha = 1; }
      else dot(c[0], c[1], p.sz * (p.kind === "dust" ? 1.2 : 1), p.col, 1 - k);
    });
  }
  function frame() {
    if (!SCR || SCR.classList.contains("hidden")) { RUN = false; return; }
    if (LITE && performance.now() - LDT < 31) { requestAnimationFrame(frame); return; }
    LDT = performance.now();
    var t = now(), dt = Math.min(0.05, t - (lastT || t));
    lastT = t; tNow = t;
    if (STOPEN) stDraw();
    else if (CW) {
      if (!camMode) setCam(CW < 560 ? "follow" : "all", true);
      var f = RM ? 1 : Math.min(1, dt * 5), tv = camMode === "all" ? MR : VR_F, ct = camTarget();
      VR += (tv - VR) * f; CAM = [CAM[0] + (ct[0] - CAM[0]) * f, CAM[1] + (ct[1] - CAM[1]) * f];
      var g = geo(), d = dpr(), rk = CW + "|" + CH + "|" + d + "|" + FONTV + "|" + SV.diff;
      if (rk !== RIMK || !RIMC) { RIMK = rk; paintRim(g); }
      var k = Math.min(110, Math.round(g.Rl / VR_F * d * 4) / 4), mk = k + "|" + FONTV;
      if (mk !== MAPK || !MAPC) { MAPK = mk; paintMap(k, d); }
      var fk = ED + "|" + PC.pb + "|" + SV.all + "|" + thinSet().join() + "|" + learned().join() + "|" + k + (isH() ? "|" + ci(P) + "/" + TR.length : "");
      if (fk !== FOGK || !FOGC) { FOGK = fk; paintFog(k); }
      ctx.clearRect(0, 0, CW, CH); fireFx(g);
      ctx.save(); ctx.beginPath(); ctx.arc(g.x, g.y, g.Rl, 0, TAU); ctx.clip(); ctx.fillStyle = "#03070f"; ctx.fillRect(g.x - g.Rl, g.y - g.Rl, 2 * g.Rl, 2 * g.Rl); liquidGL(g);
      if (SV.set.book) { liquidFx(g, dt); LBL = null; ripplesFx(g); txtFx(g); }
      else {
        drawTex(g, MAPC, MAPS); liquidFx(g, dt); ctx.globalAlpha = RM ? 0.92 : 0.86 + 0.1 * Math.sin(tNow * 0.7); drawTex(g, FOGC, MAPS); ctx.globalAlpha = 1;
        targetsFx(g); hazardFx(g); zoneFx(g); trailFx(g); hintFx(g); ripplesFx(g); markerFx(g); pickFx(g); txtFx(g);
      }
      ctx.restore(); ctx.drawImage(RIMC, 0, 0, CW, CH);
      if (LBL && !flask) {
        ctx.font = "600 " + LBL[4] + "px " + FONT;
        var w = ctx.measureText(LBL[0]).width / 2 + 6;
        LBL[1] = Math.min(CW - w, Math.max(w, LBL[1])); LBL[2] = Math.max(LBL[4], LBL[2]);
        tlabel(LBL[0], LBL[1], LBL[2], LBL[3], LBL[4]);
      }
      fallFx(g); flaskFx(g, dt); particlesFx(g, dt);
    }
    requestAnimationFrame(frame);
  }
  function startLoop() { if (RUN) return; RUN = true; lastT = 0; requestAnimationFrame(frame); }

  // ---------- жесты и подпись клетки ----------
  function cellInfo(e, tapped) {
    var b = cv.getBoundingClientRect(), g = geo(), px = e.clientX - b.left, py = e.clientY - b.top, cell = K("cell");
    if (Math.sqrt((px - g.x) * (px - g.x) + (py - g.y) * (py - g.y)) > g.Rl) { cell.textContent = isH() ? "Это обод котла: на трудном знаков секторов нет." : "Это обод котла: знаки секторов — компас."; return; }
    var h = craftXf(unitToHex([(px - g.x) / g.s + CAM[0], (py - g.y) / g.s + CAM[1]]), XI), c = ci(h);
    if (tapped && EQ.pick && !BUSY && craftAdjStones(B).indexOf(c) >= 0) { settleAt(c); return; }
    cell.textContent = c < 0 ? "За краем поля — стенка котла." : cellText(c);
  }
  function bindCanvas() {
    var PTR = {}, pinch0 = 0, tap = null;
    var cnt = function () { return Object.keys(PTR).length; };
    cv.addEventListener("pointerdown", function (e) {
      try { cv.setPointerCapture(e.pointerId); } catch (x) { /* не страшно */ }
      PTR[e.pointerId] = [e.clientX, e.clientY];
      if (cnt() === 2) { var v = Object.keys(PTR).map(function (k) { return PTR[k]; }); pinch0 = Math.sqrt(Math.pow(v[0][0] - v[1][0], 2) + Math.pow(v[0][1] - v[1][1], 2)); tap = null; } else tap = [e.clientX, e.clientY];
    });
    cv.addEventListener("pointermove", function (e) {
      if (PTR[e.pointerId]) PTR[e.pointerId] = [e.clientX, e.clientY];
      if (cnt() === 2 && pinch0) {
        var v = Object.keys(PTR).map(function (k) { return PTR[k]; }), d = Math.sqrt(Math.pow(v[0][0] - v[1][0], 2) + Math.pow(v[0][1] - v[1][1], 2));
        if (d < pinch0 * 0.8) { setCam("all"); pinch0 = 0; } else if (d > pinch0 * 1.25) { setCam("follow"); pinch0 = 0; }
      }
      if (tap && Math.sqrt(Math.pow(e.clientX - tap[0], 2) + Math.pow(e.clientY - tap[1], 2)) > 10) tap = null;
      if (e.pointerType === "mouse" && !cnt()) cellInfo(e);
    });
    cv.addEventListener("pointerup", function (e) {
      if (tap && cnt() === 1) cellInfo(e, true);
      delete PTR[e.pointerId]; if (cnt() < 2) pinch0 = 0; tap = null;
    });
    cv.addEventListener("pointercancel", function (e) { delete PTR[e.pointerId]; pinch0 = 0; tap = null; });
    cv.addEventListener("wheel", function (e) { var m = e.deltaY > 0 ? "all" : "follow"; if (m !== camMode) { e.preventDefault(); setCam(m); } }, { passive: false });
    K("zoom").onclick = function () { setCam(camMode === "all" ? "follow" : "all"); };
  }
  function mqOn(mq, fn) { if (mq.addEventListener) mq.addEventListener("change", fn); else if (mq.addListener) mq.addListener(fn); }
  function bindLayout() {
    var mq = window.matchMedia("(min-width:1220px)"), cell = K("cell");
    var place = function () { (mq.matches ? K("cellbox") : SCR.querySelector(".kt-fig")).appendChild(cell); };
    mqOn(mq, place); place();
    var timer = 0, show = function () { cell.classList.add("on"); clearTimeout(timer); timer = setTimeout(function () { cell.classList.remove("on"); }, 3500); };
    if (window.MutationObserver) new MutationObserver(show).observe(cell, { childList: true, characterData: true, subtree: true });
    var sec = K("ksec"), h = '<button type="button" data-f="a" aria-pressed="true">Все</button>';
    SECT.forEach(function (n, i) { h += '<button type="button" data-f="' + i + '" aria-pressed="false" style="--c:var(--s' + i + ')">' + n + "</button>"; });
    sec.innerHTML = h;
    sec.onclick = function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (!b) return;
      var bs = sec.querySelectorAll("button"), i;
      for (i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", String(bs[i] === b));
      var s = K("shelf"); s.setAttribute("data-f", b.getAttribute("data-f")); s.scrollTop = 0; s.scrollLeft = 0;
    };
  }
  function bindActions() {
    K("drop").onclick = doDrop;
    K("mortar").onclick = function () { if (B.done || BUSY) return; ST.mult = !ST.mult; if (ST.mult) EQ.heat = false; update(); };
    K("stir").onclick = doStir;
    K("water").onclick = doWater;
    K("sieve").onclick = function () { if (!canUse("sieve")) return; EQ.sv = !EQ.sv; update(); };
    K("heat").onclick = function () { if (!canUse("heat")) return; EQ.heat = !EQ.heat; if (EQ.heat) { ST.mult = false; burst(TU(P), "#ff8a3d", 10, 2.4); } update(); };
    K("still").onclick = doStill;
    K("settle").onclick = doSettle;
    K("pour").onclick = doPour;
    K("rc").onchange = function (e) { SV.rc = e.target.value; saveSV(); update(); fitRc(); };
    window.matchMedia("(min-width:880px)").addEventListener("change", fitRc);
    K("shelf").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".ing") : null;
      if (!b || b.disabled || B.done || BUSY) return;
      var i = +b.getAttribute("data-i"), u = b.getAttribute("data-u") || "";
      if (i === pick && u === PU) { doDrop(); return; }
      pick = i; PU = u;
      var all = K("shelf").querySelectorAll(".ing"), n;
      for (n = 0; n < all.length; n++) all[n].setAttribute("aria-pressed", String(all[n] === b));
      update();
    });
  }

  // ---------- АЛХ-8г «Настройки алхимии» (перенос kotel/nastroy.js): правила — в SV (до АЛХ-9 персонажа), анимации — на устройстве ----------
  var STOPEN = false, STW = null, STF = 0, STOLD = null, STT = 0;
  function stdText(d, hz, rot) {
    if (d === "e") return (hz ? "Опасные зоны видны все и только предупреждают." : "Опасных зон нет.") + " Травы не портятся, все ингредиенты известны.";
    if (d === "h") return "Каждая варка — новая карта в тумане" + (hz ? "" : ", опасных зон нет") + ". Травы " + (rot ? "портятся вдвое быстрее" : "не портятся") + ", сварить по записи нельзя.";
    return "Карта всегда одна, " + (hz ? "опасные зоны видны рядом с меткой" : "опасных зон нет") + ". Травы " + (rot ? "вянут за несколько дней." : "не портятся.");
  }
  function stDiffNow() { return SV.diffN != null ? SV.diffN : SV.diff; }
  function stHzNow() { return SV.hzN != null ? SV.hzN : SV.hz !== false; }
  // сложность и опасные зоны меняются со следующей варки
  function stTake() {
    var ch = SV.diffN != null || SV.hzN != null;
    if (SV.diffN != null) SV.diff = SV.diffN;
    if (SV.hzN != null) SV.hz = SV.hzN;
    delete SV.diffN; delete SV.hzN;
    if (ch) saveSV();
    return ch;
  }
  function stBrew() { return !!B && (BUSY || NBRUN > 0 || (B.steps.length > 0 && !B.done)); }
  function stPot(k, v) {
    if (k === "diff") { if (v === SV.diff) delete SV.diffN; else SV.diffN = v; }
    else if (v === (SV.hz !== false)) delete SV.hzN; else SV.hzN = v;
    if (!stBrew() && (SV.diffN != null || SV.hzN != null)) resetAll();
    saveSV(); stRender();
  }
  function stMarkup() {
    var row = function (id, t) { return '<label class="st-r"><span><b>' + t + '</b><small></small></span><input type="checkbox" role="switch" id="kt-st-' + id + '"></label>'; };
    return '<section id="kt-st" hidden aria-labelledby="kt-sth"><div class="bk-top"><button type="button" id="kt-stback">‹ Котёл</button><h2 id="kt-sth" tabindex="-1">Настройки алхимии</h2><span></span></div>' +
      '<div id="kt-stbody"><div class="st-g"><figure class="st-fig"><canvas id="kt-stcv" role="img"></canvas></figure><div class="st-l">' +
      '<div class="st-d" id="kt-stdiff" role="group" aria-label="Сложность"></div><p class="st-t" id="kt-stdt" aria-live="polite"></p>' +
      '<p class="st-next" id="kt-stnext" aria-live="polite" hidden>Идёт варка. Котёл изменится со следующей.</p><p class="note kt-lvn" id="kt-lvn"></p>' +
      row("hz", "Опасные зоны") + row("book", "Варка без мини-игры") +
      "<h3>Травы и дорога</h3>" + row("rot", "Порча трав") +
      '<div class="st-r st-s"><b>Встречи в поисках</b><small>Кто решает, что вышло из кустов</small><span class="seg" id="kt-stenc" role="group" aria-label="Встречи в поисках"></span></div>' +
      "<h3>За столом</h3>" + row("gm", "Разрешено мастером") + row("cost", "Травы вместо золота") +
      '<h3>Оборудование и бонусы</h3><p class="note" id="kt-pcline"></p>' +
      '<div class="st-r st-s"><b>Котёл</b><span class="seg" id="kt-pot"></span></div>' +
      '<div class="kt-eqs">' + chk("eq-sieve", "Сито") + chk("eq-heat", "Горелка") + chk("eq-still", "Перегонный куб") + chk("eq-settle", "Отстойник") + chk("eq-mask", "Перчатки и маска") + chk("eq-rack", "Сушильная рама") + chk("eq-salt", "Соль или спирт") + "</div>" +
      '<div class="kt-eqs">' + chk("exp", "Экспертиза в наборе") + chk("all", "Открыть все места") + "</div>" +
      '<div class="kt-bagb"><button type="button" class="act" id="kt-starter">Стартовая сумка</button>' +
      '<button type="button" class="act" id="kt-probes" hidden>Пробы и непонятные зелья</button></div>' +
      '<h3>Движение на экране</h3><p class="note">Только на этом устройстве. Остальное хранится в персонаже.</p>' +
      '<div class="st-r st-s"><b>Варево</b><span class="seg" id="kt-stliq" role="group" aria-label="Варево"></span></div>' +
      row("fire", "Огонь и брызги") + row("move", "Плавное движение") + "</div></div></div></section>";
  }
  function stRender() {
    if (!STOPEN) return;
    var d = stDiffNow(), hz = stHzNow(), s = SV.set, rot = SV.rot !== false, i, bs;
    bs = K("stdiff").querySelectorAll("button");
    for (i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", String(bs[i].getAttribute("data-v") === d));
    K("stdt").textContent = stdText(d, hz, rot); syncSettings(); pcLine(); K("stnext").hidden = SV.diffN == null && SV.hzN == null;
    var row = function (k, on, t, off) {
      var c = K("st-" + k), x = c.closest(".st-r").querySelector("small");
      c.checked = on; c.disabled = !!off; if (x.textContent !== t) x.textContent = t;
    };
    row("hz", hz, !hz ? "Варево спокойно, мешает только осадок" : d === "e" ? "На лёгкой только предупреждают" : "Ожоги, яд и испорченное варево");
    row("book", s.book, "Карты нет, зелье всегда «Годное». Травы тратятся как обычно");
    row("rot", rot && d !== "e", d === "e" ? "На лёгкой травы и так не портятся" : rot ? (d === "h" ? "Трава вянет через день, пропадает через три" : "Трава вянет на четвёртый день, пропадает на восьмой") : "Травы всегда свежие", d === "e");
    K("st-herb").className = (rot && d !== "e" ? "bad" : "") + (d === "h" ? " fast" : "");
    row("gm", s.gm, "Условия рецептов из книг не проверяются. Золото и дни остаются");
    row("cost", s.herb || d === "e", d === "e" ? "Хоумбрю. На лёгкой всегда: золото не нужно, зелье готово сразу" : s.herb ? "Хоумбрю: золото не нужно, дни — " + (d === "h" ? "по книге" : "половина книги") : "Золото и дни — по книге своей редакции", d === "e");
    row("move", AN.move, "Пузыри, рябь, ход метки"); row("fire", AN.fire, "Пламя под котлом, брызги");
    [["stliq", String(AN.liq)], ["stenc", SV.enc]].forEach(function (a) {
      var b = K(a[0]).querySelectorAll("button"), j;
      for (j = 0; j < b.length; j++) b[j].setAttribute("aria-pressed", String(b[j].getAttribute("data-v") === a[1]));
    });
    K("stcv").setAttribute("aria-label", "Котёл по выбранным правилам: " + (s.book ? "без карты" : CRAFT_DIFFN[d].toLowerCase() + (hz ? ", с опасными зонами" : ", без опасных зон")));
  }
  function stInert(on) {
    var c = K("pane").children, i;
    for (i = 0; i < c.length; i++) if (c[i].id !== "kt-st") { c[i].inert = on; if (on) c[i].setAttribute("aria-hidden", "true"); else c[i].removeAttribute("aria-hidden"); }
  }
  function stOpen() {
    subClose("st");
    if (SHOPEN) closeSheet();
    STOPEN = true; STF = 0; STOLD = null;
    K("st").hidden = false; stInert(true); navMark(); K("stbody").scrollTop = 0;
    stRender(); K("sth").focus({ preventScroll: true });
  }
  function stClose() {
    if (!STOPEN) return;
    STOPEN = false; K("st").hidden = true; stInert(false); navMark();
    MAPK = ""; RIMK = ""; FOGK = ""; syncSettings(); update();
    K("stopen").focus({ preventScroll: true });
  }
  // ---------- варка без мини-игры (Р-5): своя запись, если хватает трав, иначе самый короткий состав из обычных ----------
  function bookNeed(p) {
    var b = batchN(), T = FT(), e = bookEd()[p.id], need;
    if (e && e.best) { need = craftNeed(e.best.steps, p, b); if (!craftMissing(SV.inv, need, T).length) return need; }
    return craftNeed(craftBookRef(p), p, b);
  }
  function stBookUpd() {
    var on = !!SV.set.book, b = K("pour"), st = K("stb");
    SCR.toggleAttribute("data-bybook", on);
    b.querySelector(".t").textContent = on ? "Сварить по книге" : "Разлить";
    if (!on) { st.innerHTML = ""; return; }
    var j = recJ(), p = j >= 0 ? LIST[j] : null, need = p ? bookNeed(p) : {}, miss = p ? craftMissing(SV.inv, need, FT()) : [], ms = {}, fc = K("fc");
    miss.forEach(function (m) { ms[m.nm] = m.have; });
    var noCat = p && p.c && (p.c in ms);
    var lw = p ? lockWhy(p) : "", al = p && !lw && !miss.length && !B.done ? ageLine(p, batchN(), need) : "";
    b.disabled = !p || miss.length > 0 || B.done || !!SV.broken || !!lw;
    fc.textContent = SV.broken ? "набор алхимика сломан" : lw ? "нельзя по книге" : noCat ? "нет катализатора" : miss.length ? "не хватает трав" : ""; fc.setAttribute("data-q", "1");
    K("rcline").textContent = p ? SECT[p.s] + " · " + RINGN[p.ring] : "";
    st.innerHTML = !p ? "<p>Выберите зелье сверху. Карты нет: варка идёт по книге.</p>" :
      '<p class="st-bn">' + p.n + "</p><p>Выйдет «" + QN[1] + "». " + costLine(p).replace(/^./, function (c) { return c.toUpperCase(); }) + ".</p>" + (lw ? '<p class="no">Нельзя: ' + lw + ".</p>" : "") + "<p>Травы: " +
      Object.keys(need).filter(function (n) { return n !== p.c; }).map(function (n) { return "<span" + (n in ms ? ' class="no"' : "") + ">" + n + " ×" + need[n] + (n in ms ? " (есть " + ms[n] + ")" : "") + "</span>"; }).join(", ") + "</p>" +
      (p.c ? "<p" + (noCat ? ' class="no"' : "") + ">Катализатор: " + p.c + (noCat ? " — в Сумке нет" : "") + "</p>" : "") + (al ? "<p>" + al + ".</p>" : "");
  }
  function bookPour() {
    var j = recJ(), p = j >= 0 ? LIST[j] : null;
    if (!p || B.done || SV.broken) return;
    var T = FT(), need = bookNeed(p), n = batchN(), k;
    if (craftMissing(SV.inv, need, T).length || lockWhy(p)) return;
    for (k in need) {
      SV.inv = craftTake(SV.inv, k, need[k], T).inv;
      if (k === p.c) { igMark("f", k); igZ(k, p.id); } else { igMark("f", k); igMark("u", k); igZ(k, p.id); }
    }
    resetAll(); B.done = true;
    var bk = bookEd(), e = bk[p.id] || (bk[p.id] = { brews: 0, best: null, note: "" });
    e.brews++;
    saveSV(); renderShelf();
    var r = K("result");
    r.setAttribute("data-q", "1");
    r.innerHTML = '<p class="qword">' + QN[1] + '</p><p class="pname">' + p.n + (n > 1 ? " ×" + n : "") + "</p><p>Сварено по книге, без мини-игры.</p>" +
      '<p class="note">Потрачено: ' + Object.keys(need).map(function (x) { return x + " ×" + need[x]; }).join(", ") + ".</p>" + payAndGive(p, n, 1) + '<button type="button" class="act" id="kt-again">Сварить снова</button>';
    r.hidden = false; K("again").onclick = resetAll;
    flask = { q: 1, t0: now(), col: SC[p.s], unk: false };
    update();
  }
  // ---------- живой котёл на экране настроек: рисуется теми же слоями, состояние на время кадра подменяется и возвращается ----------
  function stWorld() {
    var d = stDiffNow(), hz = stHzNow(), bk = !!SV.set.book, key = d + (hz ? 1 : 0) + (bk ? "b" : "");
    if (STW && STW.k === key) return STW;
    var on = craftLevel(d, 7, true), lv = hz ? on : craftLevel(d, 7, false), best = -1, bn = -1, c, x, n;
    // метка встаёт там, откуда видно больше всего зон
    for (c = 0; c < NC; c++) {
      if (c === OI || on.blk[c] || on.hz[c] || RI[c] > 3) continue;
      for (n = 0, x = 0; x < NC; x++) if (on.hz[x] && hd(CELLS[x], CELLS[c]) <= 2) n++;
      if (n > bn) { bn = n; best = c; }
    }
    var p = CELLS[best], L = hd(p, O), tr = [O], seen = new Uint8Array(NC), i;
    for (i = 1; i <= L; i++) { var u = toU(p); tr.push(unitToHex([u[0] * i / L, u[1] * i / L])); }
    tr.forEach(function (h) { var q = ci(h); if (q >= 0) seen[q] = 1; });
    return (STW = { k: key, d: d, book: bk, lv: lv, p: p, tr: tr, seen: seen, paint: null, fresh: true });
  }
  function stDraw() {
    var c = K("stcv"), W = c.clientWidth;
    if (!W) return;
    var d = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(W * d), x = c.getContext("2d");
    if (c.width !== w) { c.width = c.height = w; if (STW) STW.paint = null; }
    var Wd = stWorld();
    if (Wd.fresh) {
      Wd.fresh = false;
      if (STF && !RM) { STOLD = document.createElement("canvas"); STOLD.width = STOLD.height = w; STOLD.getContext("2d").drawImage(c, 0, 0); STT = now(); }
      STF = 1;
    }
    var keep = [CW, CH, ctx, LV, B, XK, XI, P, TR, PV, CAM, VR, RIMC, RIMK, MAPC, MAPK, MAPS, FOGC, FOGK, LBL, SV.rc, flask, shake, tint, SEEN, SV.diff, ST.mult, pick];
    try {
      CW = CH = W; ctx = x; LV = Wd.lv; B = { blk: Wd.lv.blk, done: false, steps: [] }; XK = Wd.lv.xk; XI = Wd.lv.xi; P = Wd.p; TR = Wd.tr; PV = Wd.p.slice(); CAM = [0, 0]; VR = MR;
      LBL = null; SV.rc = ""; flask = null; shake = 0; tint = tint.slice(); SEEN = Wd.seen; SV.diff = Wd.d; ST.mult = false; pick = -1;
      x.setTransform(d, 0, 0, d, 0, 0);
      var g = geo();
      if (!Wd.paint || Wd.paint.f !== FONTV) {
        var k = Math.min(110, Math.round(g.Rl / MR * d * 8) / 8);
        paintRim(g); paintMap(k, d);
        if (Wd.d === "h") paintFog(k); else { FOGC = document.createElement("canvas"); FOGC.width = FOGC.height = 1; }
        Wd.paint = { f: FONTV, r: RIMC, m: MAPC, s: MAPS, g: FOGC };
      }
      RIMC = Wd.paint.r; MAPC = Wd.paint.m; MAPS = Wd.paint.s; FOGC = Wd.paint.g;
      x.clearRect(0, 0, W, W); fireFx(g);
      x.save(); x.beginPath(); x.arc(g.x, g.y, g.Rl, 0, TAU); x.clip(); x.fillStyle = "#03070f"; x.fillRect(0, 0, W, W); liquidGL(g);
      if (!Wd.book) drawTex(g, MAPC, MAPS);
      liquidFx(g, 1 / 60);
      if (!Wd.book) { x.globalAlpha = 0.92; drawTex(g, FOGC, MAPS); x.globalAlpha = 1; hazardFx(g); trailFx(g); markerFx(g); }
      x.restore(); x.drawImage(RIMC, 0, 0, W, W);
      if (STOLD) {
        var a = 1 - (now() - STT) / 0.55;
        if (a <= 0) STOLD = null;
        else { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = a; x.drawImage(STOLD, 0, 0, w, w); x.globalAlpha = 1; }
      }
    } finally {
      CW = keep[0]; CH = keep[1]; ctx = keep[2]; LV = keep[3]; B = keep[4]; XK = keep[5]; XI = keep[6]; P = keep[7]; TR = keep[8]; PV = keep[9]; CAM = keep[10]; VR = keep[11];
      RIMC = keep[12]; RIMK = keep[13]; MAPC = keep[14]; MAPK = keep[15]; MAPS = keep[16]; FOGC = keep[17]; FOGK = keep[18]; LBL = keep[19]; SV.rc = keep[20];
      flask = keep[21]; shake = keep[22]; tint = keep[23]; SEEN = keep[24]; SV.diff = keep[25]; ST.mult = keep[26]; pick = keep[27];
    }
  }
  function stInit() {
    var segB = function (el, vals, lab, on) {
      el.innerHTML = vals.map(function (v) { return '<button type="button" data-v="' + v + '" aria-pressed="false">' + lab(v) + "</button>"; }).join("");
      el.onclick = function (e) { var b = e.target.closest ? e.target.closest("button") : null; if (b && el.contains(b)) on(b.getAttribute("data-v")); };
    };
    var anSave = function (k, v) {
      AN[k] = v; try { localStorage.setItem(ANK, JSON.stringify(AN)); } catch (e) { /* без сохранения */ }
      RM = !AN.move; SCR.toggleAttribute("data-still", RM); if (RM) setCam(camMode || "all", true); stRender();
    };
    var on = function (k, f) { K("st-" + k).onchange = function (e) { f(e.target.checked); }; };
    var rr = K("st-rot").closest(".st-r");
    rr.classList.add("st-rot"); rr.insertAdjacentHTML("afterbegin", '<i id="kt-st-herb" aria-hidden="true">' + igImg(craftIngBy("Мандрагора")) + "</i>");
    segB(K("stdiff"), ["e", "n", "h"], function (v) { return CRAFT_DIFFN[v]; }, function (v) { stPot("diff", v); });
    segB(K("stliq"), [0, 1, 2], function (v) { return ["стоит", "медленно", "обычно"][v]; }, function (v) { anSave("liq", +v); });
    segB(K("stenc"), ["app", "gm", "off"], function (v) { return { app: "Приложение", gm: "Мастер", off: "Выкл." }[v]; }, function (v) { SV.enc = v; saveSV(); stRender(); });
    on("hz", function (v) { stPot("hz", v); });
    on("move", function (v) { anSave("move", v); });
    on("fire", function (v) { anSave("fire", v); });
    on("rot", function (v) { SV.rot = v; saveSV(); renderShelf(); update(); stRender(); });
    on("gm", function (v) { SV.set.gm = v; saveSV(); fillRc(); update(); });
    on("cost", function (v) { SV.set.herb = v; saveSV(); fillRc(); update(); stRender(); });
    on("book", function (v) { NBRUN = 0; askReset(function () { SV.set.book = v; saveSV(); fillRc(); resetAll(); STW = null; stRender(); }, stRender); });
    K("stopen").onclick = stOpen;
    K("stback").onclick = stClose;
    if (ANMQ) mqOn(ANMQ, function () { AN = anLoad(); RM = !AN.move; SCR.toggleAttribute("data-still", RM); stRender(); });
    SCR.toggleAttribute("data-still", RM);
    syncSettings();
  }

  // ---------- вход ----------
  function build() {
    SCR = document.getElementById("screen-craft");
    var root = document.getElementById("craft-root");
    root.innerHTML = markup();
    cv = K("cv"); ctx = cv.getContext("2d");
    built = true;
    kbInit();
    setEd(SV.ed);
    fillRc(); rcInit(); bindSettings(); bindLayout(); bindActions(); bindCanvas(); nbInit(); identInit(); igScan(); bkInit(); stInit();
    renderShelf(); brewStart();
    if (typeof window.craftEnvBuild === "function") window.craftEnvBuild();
    var ph = SCR.querySelector(".page-head"), nav = SCR.querySelector(".kt-nav");
    if (ph && nav) ph.appendChild(nav);
    // ВИЗ-2: внутри вкладки «← Назад» ведёт к котлу — своя кнопка «‹ Котёл» у вкладок скрыта
    var pb = ph && ph.querySelector(".page-back");
    if (pb) pb.addEventListener("click", function (e) {
      var sub = subBack();
      if (!sub) return;
      e.preventDefault(); e.stopImmediatePropagation(); sub.click();
    }, true);
    var brew = SCR.querySelector(".kt-brew");
    if (brew) brew.insertBefore(K("zoom"), K("restart"));
    if (window.ResizeObserver) new ResizeObserver(fit).observe(cv);
    window.addEventListener("resize", fit);
    // запас под полосу прокрутки (scrollbar-gutter у корня) вычитаем из правого поля — визуально оба поля по 32 px
    var sbw = function () { SCR.style.setProperty("--kt-sbw", Math.max(0, Math.round(window.innerWidth - document.body.getBoundingClientRect().width)) + "px"); };
    sbw(); window.addEventListener("resize", sbw);
    if (document.fonts) {
      var bump = function () { FONTV++; };
      document.fonts.ready.then(bump); document.fonts.ready.then(fitRc);
      if (document.fonts.load) document.fonts.load("600 16px " + FONT, "Жизнь Очищение Яд Пламя Разъедание Скольжение 12345").then(function () { bump(); fitRc(); }, function () {});
    }
    fit();
  }
  // АЛХ-9: каждый вход перечитывает персонажа (уровень, редакция, отдых); другой персонаж — котёл с нуля
  function bindChar() {
    var ch = typeof getCurrentChar === "function" ? getCurrentChar() : null;
    if (!ch) return false;
    var other = ch.id !== CHID, ed = SV.ed;
    SV = svFor(ch, built && !other); PC = SV.pc; CHID = ch.id;
    if (!built) return true;
    if (SHOPEN) closeSheet();  // лист пробы держит запись прежней Сумки (АУД6-6, N3)
    if (other || ed !== SV.ed) {
      pick = -1; PU = ""; NQ = []; setEd(SV.ed); FOGK = ""; MAPK = "";
      fillRc(); bindSettings(); igScan(); renderShelf(); renderProbes(); brewStart();
    } else { fillRc(); bindSettings(); renderShelf(); renderProbes(); bkRender(); }
    return true;
  }
  // АЛХ-12: при первом открытии докачать все картинки ремесла — SW кладёт ответы в кэш, дальше работает без сети
  var warmed = false;
  function warmPics() {
    if (warmed || !("serviceWorker" in navigator) || !navigator.serviceWorker.controller || !navigator.onLine || (navigator.connection && navigator.connection.saveData)) return;
    warmed = true;
    var F = ["fon-kniga-pk", "fon-kniga", "fon-les-pk", "fon-les", "fon-pk", "fon-sumka-pk", "fon-sumka", "fon-tel"];
    var L = F.concat(document.documentElement.hasAttribute("data-got") ? F.map(function (n) { return n + "-l"; }) : [], ["kolba-bad", "kolba-ok", "mesta/gorod", "mesta/lavka"]), i, t;
    for (i = 1; i <= 64; i++) L.push("ig/" + (i < 10 ? "0" : "") + i);
    CRAFT_TER.forEach(function (x) { for (t = 1; t <= 5; t++) L.push("mesta/" + x.id + "-" + t); });
    var go = function () { L.forEach(function (n) { fetch("assets/craft/" + n + ".webp").catch(function () {}); }); };
    if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 4000 }); else setTimeout(go, 1500);
  }
  window.openCraft = function () {
    if (!document.getElementById("craft-root")) return;
    if (!bindChar()) return;
    warmPics();
    if (!built) build();
    else { SCR = document.getElementById("screen-craft"); fit(); update(); }
    requestAnimationFrame(fitRc);
    subLayer();
    startLoop();
    if (typeof window.craftEnvResume === "function") window.craftEnvResume();
  };
  // АУД6-1 (D6): синхронизация заменила персонажа. Ремесло то же — варка идёт дальше; другое — котёл с нуля по новым данным
  window.craftAfterSync = function (visible) {
    if (!CHID) return;
    var ch = typeof getCurrentChar === "function" ? getCurrentChar() : null;
    if (!ch || ch.id !== CHID) { CHID = null; return; }
    if (ch.craft === SV) return;
    if (syncHashChar(ch.craft) === syncHashChar(SV)) { ch.craft = SV; return; }
    CHID = null;
    if (!visible || !built) return;
    bindChar(); update();
    if (typeof window.craftEnvRefresh === "function") window.craftEnvRefresh();
    if (typeof showToast === "function") showToast("Сумка и\u00a0Книга обновлены с\u00a0другого устройства" + (SV.brew ? "" : " — варка начата заново"), "info");
  };
  // после долгого отдыха (app-hp.js): Сумка того же персонажа уже изменена в char.craft
  window.craftUiRefresh = function () {
    if (!built || !SV) return;
    var ch = typeof getCurrentChar === "function" ? getCurrentChar() : null;
    if (!ch || ch.id !== CHID || ch.craft !== SV) return;
    pick = -1; PU = ""; renderShelf(); update();
    if (typeof window.craftEnvRefresh === "function") window.craftEnvRefresh();
  };
  // АЛХ-10: мост для app-craft-env.js (Окрестности) — Сумка, знания и перерисовка котла
  function putInv(nm, n, sel, src) {
    if (!(n > 0)) return;
    SV.useq = (SV.useq | 0) + 1;
    SV.inv.push({ u: "g" + SV.useq, nm: nm, n: n, age: 0, sel: !!sel, src: src });
    SV.inv = craftMerge(SV.inv, FT());
    igMark("f", nm);
  }
  window.craftCore = {
    sv: function () { return SV; }, subClose: subClose, nav: navMark, ed: function () { return ED; }, ch: curCh, save: saveSV, put: putInv,
    pane: function () { return K("pane"); }, scr: function () { return SCR; }, rm: function () { return RM; },
    igImg: igImg, catImg: catImg, kF: kF, kP: kP, catKn: igCatKn, catSec: catSec, byOrd: byOrd, stOf: stOf, ft: FT, plural: plural, fmt: fmt,
    refresh: function () { if (!built) return; if (PU && !stOf(PU)) { PU = ""; pick = -1; } renderShelf(); update(); }
  };
  // отладка: текущее состояние варки и несколько рычагов для проверки в превью
  window.craftUiDbg = function () {
    return { SV: SV, B: B, LV: LV, ED: ED, LIST: LIST, Z: Z, ST: ST, P: P, busy: BUSY, flask: flask, gl: !!GL, glErr: GLERR, glOk: glOk,
      pickByName: function (nm) {
        var i; for (i = 0; i < SV.inv.length; i++) if (SV.inv[i].nm === nm) { PU = SV.inv[i].u; pick = CRAFT_ING.indexOf(craftIngBy(nm)); update(); return true; }
        return false;
      },
      drop: doDrop, pour: doPour, again: resetAll, stir: doStir, water: doWater,
      nb: function () { return { NQ: NQ, NBRUN: NBRUN, NBNOTE: NBNOTE, open: NBOPEN, past: nbPast() }; }, nbOpen: nbOpen, nbFill: nbFill, nbGo: nbGo, nbAdd: nbAdd,
      openSheet: openSheet, sheetAct: sheetAct, bkOpen: bkOpen, brewAuto: brewAuto, kn: function () { var A = craftIgAll(ED); return { ig: igS(), all: A.length, found: A.filter(kF).length, prop: A.filter(kP).length, KNV: KNV, KNP: KNP, open: BKOPEN }; }, d20: function (v) { D20 = v; }, bag: bagEd,
      st: function () { return { set: SV.set, diff: SV.diff, diffN: SV.diffN, hz: SV.hz, hzN: SV.hzN, rot: SV.rot, enc: SV.enc, AN: AN, RM: RM, FT: FT(), open: STOPEN, brewing: stBrew(), hzCells: LV.hz.reduce(function (a, v) { return a + (v ? 1 : 0); }, 0) }; },
      stOpen: stOpen, stClose: stClose, stPot: stPot, bookNeed: bookNeed, bookPour: bookPour };
  };
})();
