// АЛХ-7: чистая логика алхимии без DOM — котёл (ходы, зоны, исход разлива, опасные зоны, оборудование),
// свежесть и Сумка, знания, опознание, сбор и встречи, добыча, рынок (торг, продажа, заказ).
// Грузится ЛЕНИВО через window.ensureCrafting() после crafting-data.js. Состояние передаётся параметрами,
// случайность — функцией rnd() (по умолчанию Math.random), чтобы тесты были повторяемыми.

// ---------- геометрия сот r10 ----------
var CRAFT_NR = 10;
var CRAFT_DIRS = [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]];
var CRAFT_MOV = { mortar: 1.5, heat: 2, dev: 0.6 };
// пороги качества по БМ: d ≤ [0] — Отличное, ≤ [1] — Хорошее, ≤ [2] — Годное
var CRAFT_TIERS = { 2: [0, 1, 2], 3: [0, 1, 2], 4: [0, 1, 3], 5: [1, 2, 3], 6: [1, 2, 4] };
// коридор «Отличного» (число действий) по кольцам — цель раскладки
var CRAFT_CORR = { 1: [2, 3], 2: [3, 4], 3: [4, 5], 4: [5, 7], 5: [7, 9] };

function craftHd(a, b) { var q = a[0] - b[0], r = a[1] - b[1]; return (Math.abs(q) + Math.abs(r) + Math.abs(q + r)) / 2; }
function craftToU(h) { return [1.5 * h[0], Math.sqrt(3) * (h[1] + h[0] / 2)]; }
function craftAngOf(h) { var u = craftToU(h); return Math.atan2(u[1], u[0]) * 180 / Math.PI; }
function craftSectorOf(h) { var a = craftAngOf(h) + 120 + 1e-6; a = ((a % 360) + 360) % 360; return Math.floor(a / 60); }

var CRAFT_G = (function () {
  var O = [0, 0], cells = [], cix = {}, i, q, r, d;
  for (q = -CRAFT_NR; q <= CRAFT_NR; q++) for (r = -CRAFT_NR; r <= CRAFT_NR; r++) if (craftHd([q, r], O) <= CRAFT_NR) cells.push([q, r]);
  for (i = 0; i < cells.length; i++) cix[cells[i][0] + ',' + cells[i][1]] = i;
  var ci = function (h) { var k = cix[h[0] + ',' + h[1]]; return k === undefined ? -1 : k; };
  var nc = cells.length, oi = ci(O), di = [], ri = [], sec = [], nb = [], toc = [], tocd = [];
  for (i = 0; i < nc; i++) { di.push(craftHd(cells[i], O)); ri.push(Math.ceil(di[i] / 2)); sec.push(craftSectorOf(cells[i])); }
  for (d = 0; d < 6; d++) { nb.push([]); for (i = 0; i < nc; i++) nb[d].push(ci([cells[i][0] + CRAFT_DIRS[d][0], cells[i][1] + CRAFT_DIRS[d][1]])); }
  // шаг «к центру»: сосед ближе к центру, при равенстве — ближе по прямой
  for (i = 0; i < nc; i++) {
    if (i === oi) { toc.push(-1); tocd.push(6); continue; }
    var best = -1, bd = 1e9, bp = 1e9, bdir = 6;
    for (d = 0; d < 6; d++) {
      var n = [cells[i][0] + CRAFT_DIRS[d][0], cells[i][1] + CRAFT_DIRS[d][1]], hd = craftHd(n, O), u = craftToU(n), p = Math.sqrt(u[0] * u[0] + u[1] * u[1]);
      if (hd < bd || (hd === bd && p < bp - 1e-9)) { best = ci(n); bd = hd; bp = p; bdir = d; }
    }
    toc.push(best); tocd.push(bdir);
  }
  return { cells: cells, ci: ci, NC: nc, OI: oi, DI: di, RI: ri, SECI: sec, NB: nb, TOC: toc, TOCD: tocd };
})();

function craftCi(h) { return CRAFT_G.ci(h); }

// ---------- ход ингредиента ----------
// g = {s, k, dv, w}: шаг k в сторону сектора s, последние round(0,4 × шаг) клеток — увод dv ('c' — к центру); w — лишний увод (вялая).
// m — множитель шага (1, ступка 1,5, жар 2); sieve — сито: увод зеркально от своего сектора. 7 в списке — шаг к центру.
function craftMoves(g, m, sieve) {
  var dvTo = g.dv;
  if (sieve && dvTo !== null && dvTo !== 'c') dvTo = (2 * g.s - dvTo + 12) % 6;
  var s = m > 1 ? Math.round(g.k * m) : g.k, w = g.w || 0;
  var dv = Math.min(s, (dvTo === null ? 0 : Math.round(s * (1 - CRAFT_MOV.dev))) + w), to = dvTo === null ? 'c' : dvTo, mv = [], i;
  for (i = 0; i < s - dv; i++) mv.push(g.s);
  for (i = 0; i < dv; i++) mv.push(to === 'c' ? 7 : to);
  return mv;
}
// прогон по клеткам: осадок blk и край поля — стенки; stopD — направление удара (-1 — не упёрлись), lv — последний шаг (6 — стоим)
function craftRun(i, mv, blk) {
  var G = CRAFT_G, cells = [i], cur = i, stopD = -1, lv = 6;
  for (var k = 0; k < mv.length; k++) {
    var d = mv[k], nx, dd = d;
    if (d === 7) { if (cur === G.OI) break; nx = G.TOC[cur]; dd = G.TOCD[cur]; } else nx = G.NB[d][cur];
    if (nx < 0 || blk[nx]) { stopD = dd; break; }
    lv = dd; cur = nx; cells.push(cur);
  }
  return { cells: cells, stopD: stopD, lv: lv };
}
function craftBlkOf(stones) { var b = new Uint8Array(CRAFT_G.NC); for (var i = 0; i < stones.length; i++) { var c = craftCi(stones[i]); if (c >= 0) b[c] = 1; } return b; }

// ---------- зелья, зоны, исход ----------
function craftIngBy(n) { for (var i = 0; i < CRAFT_ING.length; i++) if (CRAFT_ING[i].n === n) return CRAFT_ING[i]; return null; }
function craftPotById(id) { for (var i = 0; i < CRAFT_POT.length; i++) if (CRAFT_POT[i].id === id) return CRAFT_POT[i]; return null; }
// список зелий редакции ('14'/'24') с именами, катализатором, кольцом и клеткой t
function craftPotList(ed) {
  var out = [];
  CRAFT_POT.forEach(function (p) {
    if (p.ed && p.ed !== ed) return;
    var o = {}; for (var k in p) o[k] = p[k];
    o.n = ed === '24' && p.n24 || p.n; o.c = ed === '24' && p.c24 || p.c; o.ring = ed === '24' && p.r24 || p.r; o.t = CRAFT_LAYOUT.t[p.pk];
    out.push(o);
  });
  return out;
}
// имя ингредиента по редакции (в 2024 «морозный» вместо «ледяного»)
function craftNameEd(n, ed) {
  for (var i = 0; i < CRAFT_POT.length; i++) { var p = CRAFT_POT[i]; if (p.c24 && (p.c === n || p.c24 === n)) return ed === '24' ? p.c24 : p.c; }
  return n;
}
// все 62 ингредиента редакции: 27 основных + катализаторы
function craftIgAll(ed) {
  var out = CRAFT_ING.map(function (g) { return g.n; });
  craftPotList(ed).forEach(function (p) { if (p.c && out.indexOf(p.c) < 0) out.push(p.c); });
  return out;
}
// клетка кольца достаётся ближайшей цели того же кольца (ничья — цель своего сектора, затем порядок)
function craftZones(list) {
  var G = CRAFT_G, own = new Int16Array(G.NC), dz = new Uint8Array(G.NC), c, j;
  for (c = 0; c < G.NC; c++) { own[c] = -1; dz[c] = 255; }
  for (c = 0; c < G.NC; c++) {
    if (c === G.OI) continue;
    var rg = G.RI[c], bi = -1, bd = 99;
    for (j = 0; j < list.length; j++) {
      if (list[j].ring !== rg) continue;
      var d = craftHd(G.cells[c], list[j].t);
      if (d < bd || (d === bd && bi >= 0 && list[j].s === G.SECI[c] && list[bi].s !== G.SECI[c])) { bd = d; bi = j; }
    }
    if (bi >= 0) { own[c] = bi; dz[c] = bd; }
  }
  return { own: own, dz: dz };
}
function craftTier(d, bm) { var t = CRAFT_TIERS[craftBmKey(bm)]; return d <= t[0] ? 3 : d <= t[1] ? 2 : d <= t[2] ? 1 : 0; }
function craftBmKey(bm) { return Math.max(2, Math.min(6, bm | 0)); }
// клетки «не хуже q» для зелья j при БМ bm
function craftZoneCells(Z, j, bm, q) {
  var lim = CRAFT_TIERS[craftBmKey(bm)][3 - q], out = [];
  for (var c = 0; c < CRAFT_G.NC; c++) if (Z.own[c] === j && Z.dz[c] <= lim) out.push(c);
  return out;
}
// исход разлива в клетке c: {j — индекс зелья или -1, q — качество, qz — качество зоны, why — '' | center | out | cat | key}
// herbs — {сектор: true} травы, брошенные в котёл; cat — есть ли катализатор (bool или функция от зелья)
function craftOutcome(Z, list, c, bm, herbs, cat) {
  if (c === CRAFT_G.OI) return { j: -1, q: 0, qz: 0, why: 'center' };
  var j = Z.own[c];
  if (j < 0 || Z.dz[c] > CRAFT_TIERS[craftBmKey(bm)][2]) return { j: -1, q: 0, qz: 0, why: 'out' };
  var p = list[j], q = craftTier(Z.dz[c], bm), needCat = !!p.c && !(typeof cat === 'function' ? cat(p) : cat), noKey = !herbs[p.s];
  return { j: j, q: needCat || noKey ? 0 : q, qz: q, why: needCat ? 'cat' : noKey ? 'key' : '' };
}

// ---------- симметрии, случайность, опасные зоны ----------
// 12 симметрий: k<6 — поворот на 60°·k, k≥6 — отражение и поворот
function craftXf(h, k) { var q = h[0], r = h[1], i, t; if (k >= 6) r = -q - r; for (i = 0; i < k % 6; i++) { t = q; q = -r; r = t + r; } return [q, r]; }
function craftXfInv(k) {
  for (var j = 0; j < 12; j++) { var a = craftXf(craftXf([1, 0], k), j), b = craftXf(craftXf([0, 1], k), j); if (a[0] === 1 && a[1] === 0 && b[0] === 0 && b[1] === 1) return j; }
  return 0;
}
// mulberry32: повторяемая случайность от зерна
function craftRnd(seed) {
  var s = seed >>> 0;
  return function () {
    s = (s + 0x6D2B79F5) >>> 0; var t = s;
    t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function craftHzOf(L) { var z = new Uint8Array(CRAFT_G.NC); for (var i = 0; i < L.length; i++) { var c = craftCi(L[i]); if (c >= 0) z[c] = L[i][2]; } return z; }
function craftMudOf(z) { var m = new Uint8Array(CRAFT_G.NC); for (var c = 0; c < CRAFT_G.NC; c++) if (z[c] === CRAFT_HZ.mud) m[c] = 1; return m; }

// ---------- перебор (солвер): минимум действий до клеток с травой сектора S ----------
var CRAFT_ACTS = null;
function craftActs() {
  if (CRAFT_ACTS) return CRAFT_ACTS;
  CRAFT_ACTS = []; var seen = {};
  CRAFT_ING.forEach(function (g) {
    [1, CRAFT_MOV.mortar].forEach(function (m) {
      var mv = craftMoves(g, m), herb = g.cat === 'Т' ? g.s : -1, k = mv.join(',') + '|' + herb;
      if (seen[k]) return; seen[k] = 1; CRAFT_ACTS.push({ mv: mv, herb: herb, n: g.n + (m > 1 ? '×' : '') });
    });
  });
  return CRAFT_ACTS;
}
// состояние — клетка × вектор помешивания (6 — нет) × была ли трава сектора; mud — клетки, где вставать нельзя
function craftBfs(S, blk, maxD, wantPath, mud) {
  var G = CRAFT_G, ac = craftActs(), NS = G.NC * 14, seen = new Uint8Array(NS), from = wantPath ? new Int32Array(NS) : null, how = wantPath ? new Int16Array(NS) : null, dist = new Uint8Array(G.NC), i;
  for (i = 0; i < NS; i++) seen[i] = 255;
  for (i = 0; i < G.NC; i++) dist[i] = 255;
  var s0 = G.OI * 14 + 12; seen[s0] = 0; var fr = [s0];
  for (var dep = 1; dep <= maxD && fr.length; dep++) {
    var nf = [];
    var push = function (st, np, nv, nb, a) {
      if (mud && mud[np]) return;
      var k = np * 14 + nv * 2 + nb; if (seen[k] !== 255) return;
      seen[k] = dep; if (wantPath) { from[k] = st; how[k] = a; } nf.push(k);
      if (nb && dist[np] === 255) dist[np] = dep;
    };
    for (var f = 0; f < fr.length; f++) {
      var st = fr[f], p = (st / 14) | 0, v = (st % 14) >> 1, b = st & 1;
      for (var ai = 0; ai < ac.length; ai++) {
        var a = ac[ai], cur = p, lv = 6;
        for (var x = 0; x < a.mv.length; x++) {
          var d = a.mv[x], nx;
          if (d === 7) { if (cur === G.OI) break; nx = G.TOC[cur]; } else nx = G.NB[d][cur];
          if (nx < 0 || blk[nx]) break;
          lv = d === 7 ? G.TOCD[cur] : d; cur = nx;
        }
        push(st, cur, lv, b | (a.herb === S ? 1 : 0), ai);
      }
      if (v < 6) { var n1 = G.NB[v][p]; push(st, n1 < 0 || blk[n1] ? p : n1, 6, b, -1); }
      if (p !== G.OI) { var n2 = G.TOC[p]; push(st, blk[n2] ? p : n2, v, b, -2); }
    }
    fr = nf;
  }
  return { dist: dist, seen: seen, from: from, how: how };
}
// путь до лучшей клетки из набора: список действий (имена ингредиентов, «помешать», «вода»)
function craftPathTo(R, cells) {
  var bk = -1, bd = 255, i, v;
  for (i = 0; i < cells.length; i++) for (v = 0; v < 7; v++) { var k = cells[i] * 14 + v * 2 + 1; if (R.seen[k] < bd) { bd = R.seen[k]; bk = k; } }
  if (bk < 0) return null;
  var ac = craftActs(), out = [], s0 = CRAFT_G.OI * 14 + 12;
  while (bk !== s0) { var a = R.how[bk]; out.unshift(a >= 0 ? ac[a].n : a === -1 ? 'помешать' : 'вода'); bk = R.from[bk]; }
  return out;
}
// «Отличное» каждого места обеих редакций при БМ +2 и +6 — для проверки, что зоны и осадок не ломают решения
var CRAFT_PZ = null;
function craftPz() {
  if (CRAFT_PZ) return CRAFT_PZ;
  CRAFT_PZ = [];
  ['14', '24'].forEach(function (ed) {
    var list = craftPotList(ed), Z = craftZones(list);
    list.forEach(function (p, j) { CRAFT_PZ.push({ id: p.id, ed: ed, s: p.s, ring: p.ring, z2: craftZoneCells(Z, j, 2, 3), z6: craftZoneCells(Z, j, 6, 3) }); });
  });
  return CRAFT_PZ;
}
function craftPars(blk, mud) {
  var D = [0, 1, 2, 3, 4, 5].map(function (s) { return craftBfs(s, blk, 13, false, mud).dist; }), out = [];
  craftPz().forEach(function (p) {
    var a = 255, b = 255, i;
    for (i = 0; i < p.z2.length; i++) a = Math.min(a, D[p.s][p.z2[i]]);
    for (i = 0; i < p.z6.length; i++) b = Math.min(b, D[p.s][p.z6[i]]);
    out.push(a, b);
  });
  return out;
}
// места вне коридора CORR (b2 — в коридоре, b6 — допустимо на 1 ниже нижней границы)
function craftParsBad(P) {
  var bad = [];
  craftPz().forEach(function (p, i) {
    var lo = CRAFT_CORR[p.ring][0], hi = CRAFT_CORR[p.ring][1], a = P[2 * i], b = P[2 * i + 1];
    if (a < lo || a > hi || b < Math.max(1, lo - 1) || b > hi) bad.push(p.ed + ':' + p.id + ':' + a + '/' + b);
  });
  return bad;
}
var CRAFT_AV = null;
function craftAvoid() {
  if (CRAFT_AV) return CRAFT_AV;
  CRAFT_AV = new Uint8Array(CRAFT_G.NC);
  for (var k in CRAFT_LAYOUT.t) for (var c = 0; c < CRAFT_G.NC; c++) if (craftHd(CRAFT_G.cells[c], CRAFT_LAYOUT.t[k]) <= 1) CRAFT_AV[c] = 1;
  return CRAFT_AV;
}
// опасные зоны трудного: пятна по секторам, Трещина у края, Муть — по одной клетке, если не ломает ни одного лучшего решения
function craftGenHaz(blks, rnd) {
  var G = CRAFT_G, hz = new Uint8Array(G.NC), av = craftAvoid(), ref = blks.map(function (b) { return craftPars(b, null); }), ALL = [], c, k, t;
  var pk = function (a) { return a[Math.floor(rnd() * a.length)]; };
  for (c = 0; c < G.NC; c++) ALL.push(c);
  var free = function (c) { return c !== G.OI && G.DI[c] >= 2 && !av[c] && !hz[c] && blks.every(function (b) { return !b[c]; }); };
  var patch = function (t, ok, n) {
    var cs = ALL.filter(function (x) { return free(x) && ok(x); }); if (!cs.length) return;
    var cur = pk(cs); hz[cur] = t;
    for (var i = 1; i < n; i++) {
      var nb = []; for (var d = 0; d < 6; d++) { var x = G.NB[d][cur]; if (x >= 0 && free(x) && ok(x)) nb.push(x); }
      if (!nb.length) break; cur = pk(nb); hz[cur] = t;
    }
  };
  [1, 2, 3].forEach(function (t) { for (var k2 = 0; k2 < 2; k2++) patch(t, function (x) { return G.SECI[x] === CRAFT_HZ.sec[t] && G.RI[x] >= 2; }, 2 + Math.floor(rnd() * 2)); });
  for (k = 0; k < 3; k++) patch(5, function (x) { return G.RI[x] >= 4; }, 1 + Math.floor(rnd() * 2));
  var mud = new Uint8Array(G.NC);
  for (k = 0; k < 4; k++) for (t = 0; t < 10; t++) {
    var cs = ALL.filter(function (x) { return free(x) && G.RI[x] >= 2; }); if (!cs.length) break;
    c = pk(cs); mud[c] = 1;
    var same = blks.every(function (b, i) { var P = craftPars(b, mud); return P.every(function (v, j) { return v === ref[i][j]; }); });
    if (same) { hz[c] = CRAFT_HZ.mud; break; }
    mud[c] = 0;
  }
  return hz;
}
// трудный: раскладка осадка из набора + симметрия вида + новые опасные зоны
function craftGenHard(seed) {
  var rnd = craftRnd(seed), pi = Math.floor(rnd() * CRAFT_HARDB.length), blk = craftBlkOf(CRAFT_HARDB[pi]), xk = Math.floor(rnd() * 12);
  return { seed: seed, pi: pi, xk: xk, blk: blk, hz: craftGenHaz([blk], rnd) };
}
// карта варки по сложности: hseed — номер варки на трудном, hzOn — настройка «опасные зоны»
function craftLevel(diff, hseed, hzOn) {
  var lv;
  if (diff === 'h') { var H = craftGenHard(9000 + (hseed || 0)); lv = { blk: H.blk, hz: H.hz, xk: H.xk, pi: H.pi, hard: true }; }
  else lv = { blk: craftBlkOf(CRAFT_LAYOUT.b), hz: craftHzOf(CRAFT_HZ0), xk: 0, pi: -1, hard: false };
  if (hzOn === false) lv.hz = new Uint8Array(CRAFT_G.NC);
  lv.xi = craftXfInv(lv.xk); lv.mud = craftMudOf(lv.hz);
  return lv;
}
// сколько ингредиентов показывают пунктир: на всех сложностях — все
function craftHintCap(diff, mod, exp) {
  return Infinity;
}

// ---------- варка: состояние и действия ----------
// eq — оборудование в Сумке {sieve, heat, still, settle, mask, pot: 's'|'b'|'a'}
function craftBrewNew(lv, eq) {
  return { lv: lv, blk: lv.blk, eq: eq || {}, p: CRAFT_G.OI, tr: [CRAFT_G.OI], steps: [], herbs: {}, lastV: -1, stirOk: false, acts: 0,
    used: { still: false, settle: false }, hl: [], hf: 0, dmg: 0, poisoned: false, broken: false, hlast: -1, done: false, spoiled: '' };
}
// PLAY8-3 (PT-908): начатая варка → простой объект для char.craft.brew
function craftBrewSave(B) {
  var rm = [], c;
  for (c = 0; c < CRAFT_G.NC; c++) if (B.lv.blk[c] && !B.blk[c]) rm.push(c);
  return { p: B.p, tr: B.tr.slice(), steps: B.steps.slice(), herbs: Object.keys(B.herbs).map(Number), lastV: B.lastV, stirOk: B.stirOk, acts: B.acts,
    still: B.used.still, settle: B.used.settle, rm: rm, hl: JSON.parse(JSON.stringify(B.hl)), hf: B.hf, dmg: B.dmg, poisoned: B.poisoned, broken: B.broken, hlast: B.hlast, spoiled: B.spoiled };
}
// обратно на карту lv; null — запись негодная. Данные могут прийти из файла, поэтому всё проверяется
function craftBrewLoad(lv, eq, s) {
  var NC = CRAFT_G.NC, B = craftBrewNew(lv, eq);
  var cell = function (c) { return typeof c === 'number' && c >= 0 && c < NC && c % 1 === 0; }, num = function (v) { return Math.max(0, Math.round(+v) || 0); }, arr = function (a) { return Array.isArray(a) ? a.map(num) : []; };
  if (!s || typeof s !== 'object' || !Array.isArray(s.steps) || !s.steps.length || !Array.isArray(s.tr) || !cell(s.p) || !s.tr.every(cell)) return null;
  if (Array.isArray(s.rm) && s.rm.length) { B.blk = lv.blk.slice(); s.rm.forEach(function (c) { if (cell(c)) B.blk[c] = 0; }); }
  if (B.blk[s.p]) return null;
  B.p = s.p; B.tr = s.tr.slice(); B.steps = s.steps.map(String);
  arr(s.herbs).forEach(function (h) { B.herbs[h] = true; });
  B.lastV = s.lastV >= 0 && s.lastV < 6 ? num(s.lastV) : -1; B.stirOk = !!s.stirOk && B.lastV >= 0; B.acts = num(s.acts);
  B.used = { still: !!s.still, settle: !!s.settle };
  B.hl = (Array.isArray(s.hl) ? s.hl : []).filter(function (e) { return e && CRAFT_HZN[e.t]; }).map(function (e) {
    e.name = CRAFT_HZN[e.t]; e.ring = num(e.ring); e.rolls = arr(e.rolls); e.bonus = Math.round(+e.bonus) || 0; e.total = Math.round(+e.total) || 0; e.dc = num(e.dc); e.dmg = num(e.dmg);
    if (e.dice) e.dice = arr(e.dice);
    return e;
  });
  B.hf = num(s.hf); B.dmg = num(s.dmg); B.poisoned = !!s.poisoned; B.broken = !!s.broken; B.hlast = cell(s.hlast) ? s.hlast : -1;
  if (s.spoiled === 'mud' || s.spoiled === 'save') { B.spoiled = s.spoiled; B.done = true; }
  return B;
}
function craftBrewMove(B, cells) { for (var i = 1; i < cells.length; i++) B.tr.push(cells[i]); B.p = cells[cells.length - 1]; }
// бросить ингредиент (g — ход с учётом свежести, см. craftStackEff); o = {mortar, sieve, heat}
function craftBrewAdd(B, g, o) {
  if (B.done) return null;
  o = o || {};
  var m = o.heat ? CRAFT_MOV.heat : o.mortar ? CRAFT_MOV.mortar : 1, r = craftRun(B.p, craftMoves(g, m, !!o.sieve), B.blk);
  B.steps.push(g.n + (o.heat ? ' +жар' : o.mortar ? '×' : '') + (o.sieve ? ' +сито' : ''));
  if (g.cat === 'Т') B.herbs[g.s] = true;
  craftBrewMove(B, r.cells); B.lastV = r.lv < 6 ? r.lv : -1; B.stirOk = B.lastV >= 0; B.acts++;
  return r;
}
// помешать: шаг по последнему направлению
function craftBrewStir(B) {
  if (B.done || !B.stirOk) return null;
  var nx = CRAFT_G.NB[B.lastV][B.p], hit = nx < 0 || !!B.blk[nx];
  B.stirOk = false; B.acts++; B.steps.push('помешать');
  if (!hit) craftBrewMove(B, [B.p, nx]);
  return { cell: B.p, bump: hit };
}
// вода: шаг к центру
function craftBrewWater(B) {
  if (B.done || B.p === CRAFT_G.OI) return null;
  var nx = CRAFT_G.TOC[B.p], hit = !!B.blk[nx];
  B.acts++; B.steps.push('вода');
  if (!hit) craftBrewMove(B, [B.p, nx]);
  return { cell: B.p, bump: hit };
}
// прыжок куба: через клетку осадка или опасной зоны на следующую свободную; -1 — нельзя
function craftJump(p, v, blk, hz, rm) {
  var G = CRAFT_G, mid = G.NB[v][p];
  if (mid < 0 || !((blk[mid] && mid !== rm) || (hz && hz[mid]))) return -1;
  var l = G.NB[v][mid]; return l < 0 || (blk[l] && l !== rm) ? -1 : l;
}
function craftCanStill(B) { return !B.done && !!B.eq.still && !B.used.still && B.lastV >= 0 && B.p !== CRAFT_G.OI && craftJump(B.p, B.lastV, B.blk, B.lv.hz, -1) >= 0; }
function craftBrewStill(B) {
  if (!craftCanStill(B)) return null;
  var l = craftJump(B.p, B.lastV, B.blk, B.lv.hz, -1);
  B.used.still = true; B.acts++; B.steps.push('перегнать'); craftBrewMove(B, [B.p, l]); B.stirOk = true;
  return { cell: l };
}
// камни рядом с меткой — для «Отстоять»
function craftAdjStones(B) { var o = []; for (var d = 0; d < 6; d++) { var n = CRAFT_G.NB[d][B.p]; if (n >= 0 && B.blk[n]) o.push(n); } return o; }
function craftBrewSettle(B, c) {
  if (B.done || !B.eq.settle || B.used.settle || craftAdjStones(B).indexOf(c) < 0) return null;
  B.blk = B.blk.slice(); B.blk[c] = 0; B.used.settle = true; B.acts++; B.steps.push('отстоять');
  return { cell: c };
}
// опасная зона под меткой после действия. ctx = {diff, save: {l, t}, d20: fn, d6: fn}.
// Возвращает событие или null; при порче ставит B.done и B.spoiled ('mud' | 'save').
function craftHazStep(B, ctx) {
  var G = CRAFT_G, c = B.p, t = B.lv.hz[c];
  if (!t || B.done) { B.hlast = -1; return null; }
  if (c === B.hlast) return null;
  B.hlast = c;
  var ev = { t: t, name: CRAFT_HZN[t], ring: G.RI[c] };
  if (t === CRAFT_HZ.mud) { B.done = true; B.spoiled = 'mud'; ev.spoiled = true; B.hl.push(ev); return ev; }
  if (t === 5 && B.eq.pot === 'a') { ev.safe = 'pot'; B.hl.push(ev); return ev; }
  var d = ctx.diff;
  if (d === 'e') { ev.warn = true; B.hl.push(ev); return ev; }
  var d20 = ctx.d20 || function () { return 1 + Math.floor(Math.random() * 20); }, d6 = ctx.d6 || function () { return 1 + Math.floor(Math.random() * 6); };
  var dc = CRAFT_HZ.dc[d], sk = CRAFT_HZ.save[t], b = (ctx.save && ctx.save[sk]) || 0, r1 = d20(), r2 = B.eq.mask ? d20() : r1, r = Math.max(r1, r2), tot = r + b, ok = tot >= dc;
  ev.save = sk; ev.dc = dc; ev.rolls = B.eq.mask ? [r1, r2] : [r1]; ev.bonus = b; ev.total = tot; ev.ok = ok;
  if (t < 5) {
    var k = G.RI[c] + (d === 'h' ? 1 : 0), dice = [], sum = 0;
    for (var i = 0; i < k; i++) { var x = d6(); dice.push(x); sum += x; }
    ev.dice = dice; ev.dmg = ok ? Math.floor(sum / 2) : sum; ev.dmgType = CRAFT_HZ.dmgType[t]; B.dmg += ev.dmg;
    if (t === 3 && !ok) { B.poisoned = true; ev.poisoned = true; }
  }
  if (!ok) {
    B.hf++;
    if (t === 5 && d === 'h' && tot <= dc - 5) { B.broken = true; ev.broken = true; }
    if (d === 'h' || B.hf >= 2) { B.done = true; B.spoiled = 'save'; ev.spoiled = true; }
  }
  B.hl.push(ev);
  return ev;
}
// разлить: ctx = {list, Z, bm, cat (fn|bool), known (fn зелья), rcId}
// → {j, q, qz, why, p, unk, other (рецепт другой), pricier (дороже оплаченного)}
function craftPour(B, ctx) {
  var r = craftOutcome(ctx.Z, ctx.list, B.p, ctx.bm, B.herbs, ctx.cat), o = { j: r.j, q: r.q, qz: r.qz, why: r.why, p: null, unk: false, other: false, pricier: false };
  if (B.spoiled) { o.j = -1; o.q = 0; o.why = B.spoiled; }
  else if (r.j >= 0) {
    o.p = ctx.list[r.j];
    if (!r.why) {
      o.unk = !(ctx.known ? ctx.known(o.p) : true);
      if (ctx.rcId && ctx.rcId !== o.p.id) {
        var R = null; ctx.list.forEach(function (x) { if (x.id === ctx.rcId) R = x; });
        o.other = true; o.pricier = !!R && o.p.ring > R.ring;
      }
    }
  }
  B.done = true;
  return o;
}
// минимум действий до «Отличного» места j при БМ bm (DIST — craftBfs по секторам)
function craftPar(Z, list, j, bm, DIST) {
  var b = 255, cs = craftZoneCells(Z, j, bm, 3);
  for (var i = 0; i < cs.length; i++) b = Math.min(b, DIST[list[j].s][cs[i]]);
  return b;
}

// ---------- свежесть и Сумка ----------
// таблица сроков: null — не портится (лёгкий или порча выключена)
function craftFreshTable(diff, rotOn) { if (rotOn === false || diff === 'e') return null; return CRAFT_FRESH[diff === 'h' ? 'h' : 'n']; }
// 0 — свежая, 1 — вялая, 2 — испорчена, -1 — не портится
function craftFresh(s, T) { var g = craftIngBy(s.nm), t = T && g && T[g.cat]; if (!t) return -1; return s.age <= t[0] ? 0 : s.age <= t[1] ? 1 : 2; }
// отборная: свежая и не сушёная (без порчи — любая трава или часть существа)
function craftIsSel(s, T) {
  if (!s.sel || s.dry) return false;
  var f = craftFresh(s, T), g = craftIngBy(s.nm);
  return f === 0 || (!T && f < 0 && !!g && g.cat !== 'М');
}
// ход стопки: отборная — без увода; вялая — увод +1 клетка; испорченная — null
function craftStackEff(s, T) {
  var g = craftIngBy(s.nm); if (!g) return null;
  var f = craftFresh(s, T), o = {}, k;
  if (f === 2) return null;
  for (k in g) o[k] = g[k];
  if (craftIsSel(s, T)) { o.dv = null; o.w = 0; o.tag = 'отборная'; }
  else if (f === 1) { o.w = 1; o.tag = 'вялая'; }
  return o;
}
// одинаковые стопки сливаются
function craftMerge(inv, T) {
  var m = {}, out = [];
  inv.forEach(function (s) {
    if (s.n <= 0) return;
    var k = [s.nm, s.age, craftIsSel(s, T) ? 1 : 0, s.dry ? 1 : 0, s.salt == null ? '' : s.salt].join('|');
    if (m[k]) m[k].n += s.n; else { m[k] = s; out.push(s); }
  });
  return out;
}
// годных в Сумке
function craftHave(inv, nm, T) { var n = 0; inv.forEach(function (s) { if (s.nm === nm && craftFresh(s, T) !== 2) n += s.n; }); return n; }
// взять n годных (сначала старшие), вернуть новую Сумку и сколько взято
function craftTake(inv, nm, n, T) {
  var L = inv.filter(function (s) { return s.nm === nm && craftFresh(s, T) !== 2; }).sort(function (a, b) { return b.age - a.age; }), got = 0;
  for (var i = 0; i < L.length && got < n; i++) { var k = Math.min(n - got, L[i].n); L[i].n -= k; got += k; }
  return { inv: inv.filter(function (s) { return s.n > 0; }), got: got };
}
// долгий отдых: возраст +1 (сушёное и минералы не стареют, засолка держит), испорченное выбрасывается
function craftRest(inv, T) {
  var before = inv.map(function (s) { return craftFresh(s, T); }), wilted = [], spoiled = [];
  inv.forEach(function (s) {
    if (craftFresh(s, T) < 0 || s.dry) return;
    if (s.salt > 0) { s.salt--; return; }
    s.age++;
  });
  inv.forEach(function (s, i) { var b = craftFresh(s, T); if (before[i] === 0 && b === 1) wilted.push(s.nm); if (before[i] === 1 && b === 2) spoiled.push(s.nm); });
  var keep = craftMerge(inv.filter(function (s) { return craftFresh(s, T) !== 2; }), T);
  return { inv: keep, wilted: wilted, spoiled: spoiled };
}
// АЛХ-ПТ4: что завянет и что испортится за n дней, Сумка не меняется; need — {имя: число}, что уйдёт в котёл раньше
function craftAgeAhead(inv, n, T, need) {
  var L = (inv || []).map(function (s) { var o = {}; for (var k in s) o[k] = s[k]; return o; }), w = [], b = [], k;
  for (k in need || {}) L = craftTake(L, k, need[k], T).inv;
  var add = function (A, s) { for (var i = 0; i < A.length; i++) if (A[i].nm === s.nm) { A[i].n += s.n; return; } A.push({ nm: s.nm, n: s.n }); };
  if (n > 0) L.forEach(function (s) {
    var f0 = craftFresh(s, T), f1;
    if (f0 < 0) return;
    if (!s.dry) s.age += Math.max(0, n - (s.salt > 0 ? s.salt : 0));
    f1 = craftFresh(s, T);
    if (f1 === 2) add(b, s); else if (f0 === 0 && f1 === 1) add(w, s);
  });
  return { wilted: w, spoiled: b };
}
// день Сумки: травы стареют, календарь +1
function craftDay(cs) {
  var r = craftRest(cs.inv, craftFreshTable(cs.diff, cs.rot !== false));
  cs.inv = r.inv;
  cs.day = (cs.day | 0) + 1;
  return r;
}
// АЛХ-9: долгий отдых персонажа (А-10: отдых = день) — травы стареют, испорченное пропадает; cs = char.craft
// АЛХ-10б: ch — лист персонажа; в режиме «В пути» после старения — бросок сбора за день
function craftLongRest(cs, ch, rnd) {
  if (!cs || typeof cs !== 'object' || !Array.isArray(cs.inv)) return { wilted: [], spoiled: [], day: 0, road: null };
  var r = craftDay(cs), ed = cs.ed === '24' ? '24' : '14';
  var road = craftRoadDay(cs, craftGatherCheck(craftGatherPc(ch), ed), ed, rnd);
  return { wilted: r.wilted, spoiled: r.spoiled, day: cs.day, road: road };
}
// стартовая Сумка
function craftStarter() {
  var inv = [];
  CRAFT_START.forEach(function (a, i) { inv.push({ u: 's' + i, nm: a[0], n: a[1], age: a[2] || 0, sel: !!a[3], src: 'стартовый набор' }); });
  return inv;
}
// АУД6-3 (K1): стартовый набор добавляется к Сумке, своё не пропадает
function craftAddStarter(cs) {
  craftStarter().forEach(function (s) { cs.useq = (cs.useq | 0) + 1; s.u = 'g' + cs.useq; cs.inv.push(s); });
  cs.inv = craftMerge(cs.inv, craftFreshTable(cs.diff, cs.rot !== false));
}
// имена ингредиентов из записи шагов («Полынь×», «Сера +жар +сито»)
function craftStepNames(steps) {
  return (steps || []).map(function (x) { return String(x).replace(/ \+.*$/, '').replace(/×$/, ''); }).filter(function (n) { return !!craftIngBy(n); });
}
// что нужно для «По записи» или «по книге»: {имя: число} × партия, плюс катализатор
function craftNeed(steps, p, batch) {
  var need = {}, b = batch || 1;
  craftStepNames(steps).forEach(function (n) { need[n] = (need[n] || 0) + b; });
  if (p && p.c) need[p.c] = (need[p.c] || 0) + b;
  return need;
}
function craftMissing(inv, need, T) {
  var miss = [];
  for (var n in need) { var h = craftHave(inv, n, T); if (h < need[n]) miss.push({ nm: n, need: need[n], have: h }); }
  return miss;
}
// варка «по записи»: лёгкий — качество записи, обычный — на ступень ниже (не ниже «Годного»), трудный — нельзя
function craftAutoQ(diff, bestQ) { if (diff === 'h') return 0; return diff === 'e' ? bestQ : Math.max(1, bestQ - 1); }
// состав «по книге» без мини-игры: самый короткий путь обычными ингредиентами до клетки рядом с местом (с травой сектора)
var CRAFT_REF = {};
function craftBookRef(p) {
  var key = p.id + ':' + p.t.join(',');
  if (CRAFT_REF[key]) return CRAFT_REF[key];
  var G = CRAFT_G, A = CRAFT_ING.filter(function (g) { return !g.r; }).sort(function (a, b) {
    return ((b.s === p.s) - (a.s === p.s)) || ((a.dv !== null) - (b.dv !== null));
  }), free = new Uint8Array(G.NC), seen = new Uint8Array(G.NC * 2), Q = [[G.OI, 0, []]];
  seen[G.OI * 2] = 1;
  for (var i = 0; i < Q.length; i++) {
    var c = Q[i][0], h = Q[i][1], L = Q[i][2];
    if (h && c !== G.OI && craftHd(G.cells[c], p.t) <= 1) return (CRAFT_REF[key] = L);
    for (var a = 0; a < A.length; a++) {
      var g = A[a], cells = craftRun(c, craftMoves(g, 1), free).cells, n = cells[cells.length - 1], h2 = h || (g.s === p.s && g.cat === 'Т' ? 1 : 0);
      if (seen[n * 2 + h2]) continue; seen[n * 2 + h2] = 1; Q.push([n, h2, L.concat(g.n)]);
    }
  }
  var key0 = A.filter(function (g) { return g.s === p.s && g.cat === 'Т'; })[0];
  return (CRAFT_REF[key] = [key0.n]);
}

// ---------- знания об ингредиентах (АЛХ-3) ----------
// ig = {f: найдено[], u: свойство[], z: {имя: [id зелий]}}; обычные (r = 0) известны сразу, на лёгкой — всё
function craftIgCommon(n) { var g = craftIngBy(n); return !!g && !g.r; }
function craftKnownFound(n, ig, diff) { return diff === 'e' || craftIgCommon(n) || ig.f.indexOf(n) >= 0; }
// свойство: у основных — бросили в котёл; у катализатора — знакомо зелье, которому он нужен
function craftKnownProp(n, ig, diff, catKnown) {
  if (diff === 'e' || craftIgCommon(n)) return true;
  return craftIngBy(n) ? ig.u.indexOf(n) >= 0 : !!catKnown;
}
function craftIgMark(ig, k, n, all) { if (all.indexOf(n) >= 0 && !craftIgCommon(n) && ig[k].indexOf(n) < 0) { ig[k].push(n); return true; } return false; }

// ---------- опознание ----------
function craftKitBonus(mod, pb, exp) { return mod + pb * (exp ? 2 : 1); }
// Зелье яда при глотке выдаёт себя за лечение (DMG 2014 стр. 165, DMG 2024 стр. 215)
function craftMasked(p) { return p.id === 'ppois'; }
function craftEffect(p, probe, ed) { var e = (ed === '24' && CRAFT_EFF24[p.id]) || CRAFT_EFF[p.id]; return e ? e[probe ? 1 : 0] : (probe ? 'действует вдвое слабее и вдвое короче; состояния и спасброски — полностью' : 'эффект по книге'); }

// ---------- окрестности: точки, Сл, бросок, сбор ----------
function craftTerBy(id) { for (var i = 0; i < CRAFT_TER.length; i++) if (CRAFT_TER[i].id === id) return CRAFT_TER[i]; return null; }
function craftTerIdx(id) { for (var i = 0; i < CRAFT_TER.length; i++) if (CRAFT_TER[i].id === id) return i; return -1; }
// 7 точек: 2 своей местности в часе, 3 соседних в 1–4 ч, 2 дальних в 5–8 ч
function craftGenPts(t, seed) {
  var r = craftRnd(seed * 131 + craftTerIdx(t) * 7 + 3), T = craftTerBy(t), pts = [], used = {};
  var one = function (tid, h) {
    var X = craftTerBy(tid), nm, k;
    for (k = 0; k < 9; k++) { nm = X.pl[Math.floor(r() * X.pl.length)]; if (!used[nm]) break; }
    used[nm] = 1;
    var dz = r() < 0.5 ? 0 : r() < 0.75 ? 1 : 2, ab = Math.floor(r() * 3), kn = X.pool.filter(function () { return r() < 0.45; });
    if (!kn.length) kn.push(X.pool[0]);
    pts.push({ t: tid, n: nm, h: h, ab: ab, dz: h <= 1 && dz === 2 ? 1 : dz, kn: kn, empty: -1, a: 0 });
  };
  one(t, 1); one(t, 1);
  T.nb.slice().sort(function () { return r() - 0.5; }).slice(0, 3).forEach(function (x) { one(x, 1 + Math.floor(r() * 4)); });
  var far = CRAFT_TER.filter(function (x) { return x.id !== t && T.nb.indexOf(x.id) < 0; }).map(function (x) { return x.id; }).sort(function () { return r() - 0.5; }).slice(0, 2);
  (far.length ? far : [T.nb[0]]).forEach(function (x) { one(x, 5 + Math.floor(r() * 4)); });
  var off = r() * Math.PI * 2;
  pts.forEach(function (p, i) { p.a = off + i * 2 * Math.PI / pts.length + (r() - 0.5) * 0.35; });
  return pts;
}
function craftPtEmpty(p, day) { return p.empty >= 0 && (day || 0) < p.empty; }
// Сл сбора: 2024 — по местности (DMG 2024 стр. 34), 2014 — по изобилию 20/15/10 (DMG 2014 стр. 111)
function craftGatherDc(p, ed) { return ed === '24' ? craftTerBy(p.t).dc : [20, 15, 10][p.ab]; }
// чем бросаем: pc = {pb, wis, int, surv, kit}
function craftGatherCheck(pc, ed) {
  var pb = pc.pb;
  if (ed === '24') {
    var a = { b: pc.wis + (pc.surv ? pb : 0), w: 'Мдр (Выживание)' }, b = { b: pc.int + (pc.kit ? pb : 0), w: 'Инт (набор травника)' };
    var o = pc.kit && (b.b > a.b || (b.b === a.b && !pc.surv)) ? b : a;
    return { b: o.b, w: o.w, adv: pc.surv && pc.kit ? 1 : 0 };
  }
  var pr = pc.surv || pc.kit;
  return { b: pc.wis + (pr ? pb : 0), w: pc.surv ? 'Мдр (Выживание)' : pc.kit ? 'Мдр, набор травника' : 'Мдр', adv: 0 };
}
function craftD20(adv, rnd) {
  var dN = function () { return 1 + Math.floor(rnd() * 20); }, a = dN();
  if (!adv) return { r: a, rolls: [a] };
  var b = dN(); return { r: adv > 0 ? Math.max(a, b) : Math.min(a, b), rolls: [a, b] };
}
// редкость ингредиента для рынка и находок: 0 обычное, 1 необычное, 2 редкое, 3 очень редкое; катализатор — по кольцу зелья
function craftRar(n, ed) {
  var g = craftIngBy(n); if (g) return g.r;
  var L = craftPotList(ed || '14').filter(function (p) { return p.c === n; });
  if (!L.length) return 0;
  var ring = Math.min.apply(null, L.map(function (p) { return p.ring; }));
  return Math.max(1, Math.min(3, ring - 1));
}
// один бросок сбора: k — делитель добычи (в пути 2), rr — запас над Сл для редких (5 на месте, 10 в пути).
// Редкие найденные: редкое — 1 из 4, очень редкое — 1 из 20 (иначе «след простыл»).
function craftGather(p, chk, adv, k, rr, ed, rnd) {
  rnd = rnd || Math.random;
  var dc = craftGatherDc(p, ed), d = craftD20(adv, rnd), tot = d.r + chk.b, ok = tot >= dc, T = craftTerBy(p.t), out = { rolls: d.rolls, roll: d.r, total: tot, dc: dc, ok: ok, got: [], lost: [] };
  if (!ok) return out;
  var sel = tot >= dc + 5, dN = function (n) { return 1 + Math.floor(rnd() * n); };
  out.got.push({ nm: T.pool[Math.floor(rnd() * T.pool.length)], n: Math.ceil(dN(4) / k), sel: sel });
  if (tot >= dc + rr) {
    var roll = dN(T.rare.length + 2);
    if (roll <= T.rare.length) {
      var nm = T.rare[roll - 1], odd = CRAFT_MARKET.findOdds[craftRar(nm, ed)];
      if (odd && dN(odd) !== 1) out.lost.push(nm); else out.got.push({ nm: craftNameEd(nm, ed), n: 1, sel: sel, rare: 1 });
    }
  }
  return out;
}
// попутный сбор в пути. 2014: только нормальный или медленный темп, раз в день; 2024: медленный — преимущество, быстрый — помеха
function craftRoadAdv(ed, pace, chkAdv) {
  if (ed === '14') return pace === 'f' ? null : 0;
  return ((chkAdv > 0 || pace === 's') ? 1 : 0) - (pace === 'f' ? 1 : 0);
}
// АЛХ-10б: точка дороги — местность целиком; в 2014 изобилие берётся по Сл местности
var CRAFT_PACE = { f: 'быстрый', n: 'обычный', s: 'медленный' };
function craftRoadPt(t) { var T = craftTerBy(t) || CRAFT_TER[0]; return { t: T.id, ab: T.dc >= 20 ? 0 : T.dc >= 15 ? 1 : 2, kn: [] }; }
// чем персонаж ищет травы (лист): pb, Мдр, Инт, Выживание, набор травника
function craftGatherPc(ch) {
  var lv = parseInt(ch && ch.level, 10) || 1, L = typeof skills !== 'undefined' ? skills : [], si = -1, i;
  for (i = 0; i < L.length; i++) if (L[i] && L[i].name === 'Выживание') si = i;
  var tools = ch && ch.proficiencies && Array.isArray(ch.proficiencies.tools) ? ch.proficiencies.tools : [];
  var mod = function (k) { return typeof rulesStatMod === 'function' && ch ? rulesStatMod(ch, k) : 0; };
  return { pb: typeof getProficiencyBonus === 'function' ? getProficiencyBonus(lv) : 2, wis: mod('wis'), int: mod('int'), lv: lv,
    surv: si >= 0 && !!(ch && ch.skills && ch.skills[si]),
    kit: tools.some(function (t) { return t && (t.name || t) === CRAFT_TOOL.herb; }) };
}
// день в пути: один бросок на долгом отдыхе, добыча вдвое меньше; находки — в Сумку (возраст 0) и в журнал. cs = char.craft
function craftRoadDay(cs, chk, ed, rnd) {
  var e = cs && cs.env;
  if (!e || !e.road || !Array.isArray(cs.inv)) return null;
  rnd = rnd || Math.random;
  var t = craftTerBy(e.rt) ? e.rt : craftTerBy(e.t) ? e.t : 'les', T = craftTerBy(t), pace = CRAFT_PACE[e.pace] ? e.pace : 'n';
  var a = craftRoadAdv(ed, pace, chk.adv), R = { d: cs.day | 0, t: t, pace: pace, got: [], fast: a === null ? 1 : 0, line: '' };
  e.rt = t; e.pace = pace;
  if (a !== null) {
    var g = craftGather(craftRoadPt(t), chk, a, 2, 10, ed, rnd), k;
    R.got = g.got;
    R.line = chk.w + ': к20 ' + g.rolls.join(' и ') + ' → ' + g.roll + (chk.b < 0 ? ' − ' + (-chk.b) : ' + ' + chk.b) + ' = ' + g.total + ', Сл ' + g.dc + (g.ok ? '' : ' — мимо') +
      g.lost.map(function (n) { return '; редкое: ' + n + ' — след простыл'; }).join('');
    if (!e.rk || typeof e.rk !== 'object') e.rk = {};
    g.got.forEach(function (x) {
      cs.useq = (cs.useq | 0) + 1;
      cs.inv.push({ u: 'g' + cs.useq, nm: x.nm, n: x.n, age: 0, sel: !!x.sel, src: 'сбор в пути: ' + T.n });
      k = e.rk[t] = e.rk[t] || [];
      if (!x.rare && k.indexOf(x.nm) < 0) k.push(x.nm);
    });
    cs.inv = craftMerge(cs.inv, craftFreshTable(cs.diff, cs.rot !== false));
  }
  var sum = R.got.map(function (x) { return x.nm + ' ×' + x.n; }).join(', ');
  if (!Array.isArray(e.log)) e.log = [];
  e.log.unshift('День ' + (R.d + 1) + ' · в пути (' + T.n + '), темп ' + CRAFT_PACE[pace] + ' — ' + (sum || (R.fast ? 'быстрый темп, не собирали' : 'ничего')));
  e.log = e.log.slice(0, 12);
  e.rl = R;
  return R;
}
// шанс успеха проверки в процентах
function craftChance(dc, b, adv) {
  var q = Math.min(1, Math.max(0, (21 - dc + b) / 20));
  return Math.round(100 * (adv > 0 ? 1 - (1 - q) * (1 - q) : adv < 0 ? q * q : q));
}

// ---------- встречи (DMG 2014 стр. 86: к20, 18+) ----------
// party = {lvl, ps}; бюджет — «средняя» сложность × число персонажей
function craftEncounter(p, party, ed, rnd) {
  rnd = rnd || Math.random;
  var T = craftTerBy(p.t), bud = CRAFT_MED[Math.min(9, Math.max(1, party.lvl) - 1)] * party.ps;
  var fit = T.enc.filter(function (e) { return CRAFT_XP[e[1]] <= bud; }), L = fit.length ? fit : [T.enc[0]], e = L[Math.floor(rnd() * L.length)];
  var n = Math.max(1, Math.min(6, Math.floor(bud / CRAFT_XP[e[1]] / 2))), nm = e[0];
  if (ed === '24' && nm === 'Ледяной великан') nm = 'Морозный великан';
  var o = { nm: nm, cr: e[1], xp: CRAFT_XP[e[1]], n: n, att: CRAFT_ATT[Math.floor(rnd() * 6)], scene: T.scene,
    dev: T.dev.slice().sort(function () { return rnd() - 0.5; }).slice(0, 2 + (rnd() < 0.5 ? 1 : 0)) };
  if (craftGifts(o, ed).length && o.att === 'враждебно') o.att = 'насторожено';
  return o;
}
function craftBy(M, e, ed) { return Object.keys(M).filter(function (n) { return M[n].indexOf(e.nm) >= 0 && craftPrice(n, ed) != null; }); }
function craftParts(e, ed) { return craftBy(CRAFT_FROM, e, ed); }
function craftGifts(e, ed) { return craftBy(CRAFT_GIFT, e, ed); }
// поиск на точке: R = {p, chk, t, H, got, enc, pend}; o = {dzOn: встречи вкл, ed}. Идёт час за часом до R.H или встречи.
// Каждый 2-й час — бросок сбора; проверка встречи — раз в DZI[опасность] часов. Возвращает список событий.
function craftSearchRun(R, o, rnd) {
  rnd = rnd || Math.random;
  var ev = [], iv = CRAFT_DZI[R.p.dz];
  R.enc = null;
  if (R.pend) { R.pend = 0; ev.push(craftSearchRoll(R, o, rnd)); }
  while (R.t < R.H) {
    R.t++;
    if (o.dzOn !== false && R.t % iv === 0) {
      var d = 1 + Math.floor(rnd() * 20);
      ev.push({ hour: R.t, kind: 'enc', d: d, hit: d >= 18 });
      if (d >= 18) { R.enc = craftEncounter(R.p, o.party || { lvl: 3, ps: 4 }, o.ed, rnd); R.enc.d = d; R.enc.hr = R.t; if (R.t % 2 === 0) R.pend = 1; break; }
    }
    if (R.t % 2 === 0) ev.push(craftSearchRoll(R, o, rnd));
  }
  return ev;
}
function craftSearchRoll(R, o, rnd) {
  var g = craftGather(R.p, R.chk, R.chk.adv, 1, 5, o.ed, rnd);
  g.hour = R.t; g.kind = 'gather';
  g.got.forEach(function (x) { R.got.push(x); if (!x.rare && R.p.kn.indexOf(x.nm) < 0) R.p.kn.push(x.nm); });
  return g;
}
// добыча после боя или дар: Сл по редкости; часть с каждого, провал — с половины; редкая часть — одна за бой
function craftLootDc(n, ed) { return CRAFT_MARKET.lootDc[craftRar(n, ed)]; }
function craftLoot(e, gift, chk, ed, rnd) {
  rnd = rnd || Math.random;
  var L = gift ? craftGifts(e, ed) : craftParts(e, ed), got = [];
  if (!L.length) return { got: got, ok: false };
  var n0 = L[0], d = craftD20(chk.adv, rnd), tot = d.r + chk.b, dc = craftLootDc(n0, ed), ok = tot >= dc, rare = craftRar(n0, ed) > 1;
  var k = gift || rare ? (ok ? 1 : 0) : ok ? e.n : Math.floor(e.n / 2);
  if (k) got.push({ nm: n0, n: k, sel: false, rare: rare ? 1 : 0 });
  if (!gift && ok && L[1] && tot >= dc + 5) got.push({ nm: L[1], n: 1, sel: false, rare: 1 });
  return { got: got, ok: ok, roll: d.r, rolls: d.rolls, total: tot, dc: dc, hours: gift ? 0 : 1 };
}

// ---------- рынок ----------
// цена в зм: основной — из таблицы; катализатор — по редкости (зелья 40/200/2000, яды 25/150/500); null — не продаётся
function craftPrice(n, ed) {
  var g = craftIngBy(n); if (g) return g.p;
  var L = craftPotList(ed || '14').filter(function (p) { return p.c === n; });
  if (!L.length) return null;
  var pot = L.some(function (p) { return p.k !== 'p'; });
  return (pot ? CRAFT_MARKET.catPot : CRAFT_MARKET.catPoison)[craftRar(n, ed)];
}
function craftR2(x) { return Math.round(x * 100) / 100; }
function craftWeek(day) { return Math.floor((day || 0) / CRAFT_MARKET.days); }
function craftWaitDays(day) { return CRAFT_MARKET.days - (day || 0) % CRAFT_MARKET.days; }
// состояние рынка на неделю: m = {seed, w, n: {индекс: продано}, h: торг, cash, o: заказ, seen: []}
function craftMarketWeek(m, day) {
  if (m.w !== craftWeek(day)) { m.w = craftWeek(day); m.n = {}; m.h = null; m.cash = CRAFT_MARKET.cash; }
  if (typeof m.cash !== 'number') m.cash = CRAFT_MARKET.cash;
  return m;
}
// завоз недели: необычное/редкое/очень редкое — по шансу; [{n, q, left}]
function craftStock(m, ed) {
  var r = craftRnd(m.seed * 977 + m.w * 131 + 17), out = [];
  craftIgAll(ed).forEach(function (n, i) {
    var a = r(), b = r(), q = craftRar(n, ed);
    if (q && craftPrice(n, ed) != null && a < CRAFT_MARKET.chance[q]) {
      var left = (q === 1 ? 2 + Math.floor(b * 3) : q === 2 ? 1 + Math.floor(b * 2) : 1) - ((m.n && m.n[i]) || 0);
      out.push({ n: n, q: q, left: left });
    }
  });
  return out;
}
// торг: к20 + Харизма (Убеждение) → поправка в процентах
function craftHaggle(total) { for (var i = 0; i < CRAFT_HAGGLE.length; i++) if (total >= CRAFT_HAGGLE[i][0]) return CRAFT_HAGGLE[i][1]; return 20; }
function craftBuySum(n, k, hd, ed) { return craftR2(craftPrice(n, ed) * (1 + (hd || 0) / 100) * k); }
// продажа: за половину (PHB 2024 стр. 205), торговый товар (соль) — по полной цене, торг сдвигает вдвое слабее, вялое — ещё вдвое дешевле; торговец платит не больше своих денег
function craftSellSum(s, k, hd, ed, T) { var g = craftIngBy(s.nm); return craftR2(craftPrice(s.nm, ed) * (g && g.trade ? 1 : 0.5 - (hd || 0) / 200) * (craftFresh(s, T) === 1 ? 0.5 : 1) * k); }
// заказ: задаток — половина, приезжает со следующим завозом
function craftOrderDeposit(n, hd, ed) { return craftR2(craftBuySum(n, 1, hd, ed) / 2); }
function craftOrderReady(o, day) { return craftWeek(day) !== o.w; }
// что можно заказать: редкое с ценой, которого сейчас нет на прилавке и о котором знаете
function craftOrderable(m, ed, knows) {
  var S = craftStock(m, ed), seen = m.seen || [];
  return craftIgAll(ed).filter(function (n, i) {
    if (!craftRar(n, ed) || craftPrice(n, ed) == null) return false;
    if (S.some(function (x) { return x.n === n && x.left > 0; })) return false;
    return seen.indexOf(i) >= 0 || (knows ? knows(n) : false);
  });
}

// ---------- АЛХ-9б: дни и золото книги, условия А-9 ----------
// одна доза: { days, gp, route: 'm' магия / 'n' ремесло PHB / 'p' яд DMG, src, dr — дни без округления, pr — цена для «сырьё ½ вниз» }
function craftBookCost(p, ed) {
  var e24 = ed === '24', pr = CRAFT_BOOKP[p.id], r = Math.max(1, Math.min(5, p.r | 0)) - 1, gp, M;
  if (p.id === 'heal' && e24) return { days: 1, gp: 25, route: 'n', src: 'PHB 2024 стр. 223', dr: 1 };
  if (p.k === 'm' && !(p.id === 'heal' && pr != null)) {
    if (e24) { M = CRAFT_BOOKM['24']; return { days: Math.ceil(M.days[r] / 2), gp: M.gp[r] / 2, route: 'm', src: 'DMG 2024 стр. 192', dr: M.days[r] / 2 }; }
    M = CRAFT_BOOKM['14']; gp = M.gp[r] / 2;
    return { days: Math.ceil(gp / M.perDay), gp: gp, route: 'm', src: 'DMG 2014 стр. 130–131', dr: gp / M.perDay };
  }
  if (pr == null) return null;
  var route = p.k === 'p' ? 'p' : 'n';
  if (e24) return { days: Math.max(1, Math.ceil(pr / 10)), gp: Math.floor(pr / 2), route: route, src: route === 'p' ? 'по формуле PHB 2024 стр. 223, решение мастера' : 'PHB 2024 стр. 223', dr: pr / 10, pr: pr };
  return { days: Math.max(1, Math.ceil(pr / 5)), gp: craftR2(pr / 2), route: route, src: route === 'p' ? 'PHB 2014 стр. 187, DMG стр. 258' : 'PHB 2014 стр. 187', dr: pr / 5 };
}
// партия × n: дни округляются один раз на всю партию (PHB14 стр. 187 — дешёвые предметы за день вместе; 2024 — дробный день вверх)
function craftBookTotal(p, ed, n) {
  var c = craftBookCost(p, ed); n = Math.max(1, n | 0);
  if (!c) return null;
  return { days: Math.max(1, Math.ceil(c.dr * n - 1e-9)), gp: c.pr != null ? Math.floor(c.pr * n / 2) : craftR2(c.gp * n), route: c.route, src: c.src };
}
// персонаж для условий: { lv, caster (есть ячейки), arcana, kit (алхимик или травник) }
function craftPcOf(ch) {
  var lv = parseInt(ch && ch.level, 10) || 1, sp = (ch && ch.spells) || {}, sl = sp.slots || {}, k, caster = (sp.pactSlots | 0) > 0;
  for (k in sl) if ((sl[k] | 0) > 0) caster = true;
  var tools = (ch && ch.proficiencies && Array.isArray(ch.proficiencies.tools)) ? ch.proficiencies.tools : [];
  var has = function (n) { return tools.some(function (t) { return t && (t.name || t) === n; }); };
  return { lv: lv, caster: caster, arcana: !!(ch && ch.skills && ch.skills[1]), kit: has(CRAFT_TOOL.alch) || has(CRAFT_TOOL.herb) };
}
// невыполненные условия своей редакции (формула = открытое место — проверяет экран); [] — можно
function craftConds(p, ed, pc) {
  var c = craftBookCost(p, ed), out = [];
  if (!c) return ['нет правил книги для этого зелья'];
  if (c.route === 'p') out.push('яд DMG — только с разрешения мастера');
  if (c.route === 'm' && ed === '24') {
    if (!pc.arcana) out.push('нужно владение навыком Магия');
    if (!pc.kit) out.push('нужно владение инструментами алхимика или набором травника');
  }
  if (c.route === 'm' && ed !== '24') {
    if (!pc.caster) out.push('нужен заклинатель с ячейками заклинаний');
    var need = CRAFT_BOOKM['14'].lv[Math.max(1, Math.min(5, p.r | 0)) - 1];
    if (pc.lv < need) out.push('нужен ' + need + '-й уровень персонажа');
  }
  return out;
}
// монеты: списать gp золотом (сначала зм, потом пм, эм, см, мм), сдача — зм/см/мм; null — не хватает
function craftPayCoins(coins, gp) {
  var V = { pp: 1000, gp: 100, ep: 50, sp: 10, cp: 1 }, o = {}, k, tot = 0;
  for (k in V) { o[k] = Math.max(0, parseInt(coins && coins[k], 10) || 0); tot += o[k] * V[k]; }
  var rest = Math.round(gp * 100);
  if (rest <= 0) return o;
  if (tot < rest) return null;
  ['gp', 'pp', 'ep', 'sp', 'cp'].forEach(function (d) {
    if (rest <= 0) return;
    var n = Math.min(o[d], Math.ceil(rest / V[d])); o[d] -= n; rest -= n * V[d];
  });
  var ch = -rest;
  ['gp', 'sp', 'cp'].forEach(function (d) { var n = Math.floor(ch / V[d]); o[d] += n; ch -= n * V[d]; });
  return o;
}
function craftCoinsGp(coins) { var V = { pp: 10, gp: 1, ep: 0.5, sp: 0.1, cp: 0.01 }, s = 0, k; for (k in V) s += (parseInt(coins && coins[k], 10) || 0) * V[k]; return craftR2(s); }
function craftAddCoins(coins, gp) {
  var o = {}, c = Math.max(0, Math.round(gp * 100)), k;
  for (k in { pp: 1, gp: 1, ep: 1, sp: 1, cp: 1 }) o[k] = Math.max(0, parseInt(coins && coins[k], 10) || 0);
  o.gp += Math.floor(c / 100); o.sp += Math.floor(c % 100 / 10); o.cp += c % 10;
  return o;
}
// дни работы двигают день Сумки: травы стареют; сбора «В пути» нет — персонаж занят варкой (АУД6-3, K7)
function craftAdvance(cs, n) {
  var w = [], s = [], r = null, i;
  if (!cs || !Array.isArray(cs.inv)) return { wilted: w, spoiled: s, day: cs ? cs.day | 0 : 0 };
  for (i = 0; i < Math.max(0, n | 0); i++) {
    r = craftDay(cs);
    r.wilted.forEach(function (x) { if (w.indexOf(x) < 0) w.push(x); });
    r.spoiled.forEach(function (x) { if (s.indexOf(x) < 0) s.push(x); });
  }
  return { wilted: w.filter(function (x) { return s.indexOf(x) < 0; }), spoiled: s, day: cs ? cs.day | 0 : 0 };
}
// хоумбрю «травы вместо золота» (решение 12.12): на лёгком всегда, иначе переключателем; золото не списывается,
// дни — лёгкий сразу, обычный половина книги (вверх), трудный по книге
function craftBookPlan(p, ed, n, diff, herbOn) {
  var t = craftBookTotal(p, ed, n);
  if (!t || !(diff === 'e' || herbOn)) return t;
  t.gp = 0; t.herb = true;
  t.days = diff === 'e' ? 0 : diff === 'h' ? t.days : Math.max(1, Math.ceil(t.days / 2));
  return t;
}
