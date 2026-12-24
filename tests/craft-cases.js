// АЛХ-7: кейсы алхимии (crafting-data.js + crafting-rules.js). Формат общий с tests/headless.js:
// функция возвращает true либо строку с расхождением. Числа сверены с прототипом котла (D:\Games\DND\craft\proto).

function craftCases(t, group) {
  var G = CRAFT_G;
  function seq(vals) { var i = 0; return function () { return vals[i++ % vals.length]; }; }
  function cell(q, r) { return craftCi([q, r]); }
  function lv0() { return craftLevel('n', 0, true); }

  group("Данные");

  t("27 основных ингредиентов, 53 зелья в 2014 и 56 в 2024", function () {
    if (CRAFT_ING.length !== 27) return "ингредиентов " + CRAFT_ING.length;
    var a = craftPotList('14').length, b = craftPotList('24').length;
    return a === 53 && b === 56 ? true : "зелий " + a + " / " + b;
  });

  t("Ингредиентов вместе с катализаторами: 61 в 2014 (без сердца преследователя), 62 в 2024", function () {
    var a = craftIgAll('14'), b = craftIgAll('24');
    if (a.length !== 61 || b.length !== 62) return a.length + " / " + b.length;
    if (a.indexOf('Сердце невидимого преследователя') >= 0) return "в 2014 есть сердце";
    return b.indexOf('Ноготь морозного великана') >= 0 && a.indexOf('Ноготь ледяного великана') >= 0 ? true : "имена ногтей по редакции";
  });

  t("У каждого ингредиента есть источник: местность, добыча, дар или рынок", function () {
    var bad = [];
    ['14', '24'].forEach(function (ed) {
      craftIgAll(ed).forEach(function (n) {
        var base = n === 'Ноготь морозного великана' ? 'Ноготь ледяного великана' : n;
        var ter = CRAFT_TER.some(function (T) { return T.pool.indexOf(n) >= 0 || T.rare.indexOf(n) >= 0; });
        var src = ter || !!CRAFT_FROM[n] || !!CRAFT_FROM[base] || !!CRAFT_GIFT[n] || craftPrice(n, ed) != null;
        if (!src) bad.push(ed + ':' + n);
      });
    });
    return bad.length ? "без источника: " + bad.join(', ') : true;
  });

  t("Ссылки зелий на каталоги: mi есть в MAGIC_ITEMS, gear — в GEAR_CATALOG", function () {
    if (!window.MAGIC_ITEMS || !window.GEAR_CATALOG) return true;
    var bad = [];
    CRAFT_POT.forEach(function (p) {
      if (p.mi && !MAGIC_ITEMS.some(function (m) { return m.id === p.mi; })) bad.push(p.id + '→' + p.mi);
      if (p.gear && !GEAR_CATALOG.some(function (m) { return m.id === p.gear; })) bad.push(p.id + '→' + p.gear);
    });
    return bad.length ? bad.join(', ') : true;
  });

  t("Все магические зелья 2014 есть в каталоге магпредметов", function () {
    var miss = craftPotList('14').filter(function (p) { return p.k === 'm' && !p.mi; }).map(function (p) { return p.id; });
    return miss.length ? "без mi: " + miss.join(', ') : true;
  });

  t("Место каждого зелья лежит в своём кольце; на оси — в своём секторе", function () {
    var bad = [];
    ['14', '24'].forEach(function (ed) {
      craftPotList(ed).forEach(function (p) {
        var c = craftCi(p.t);
        if (c < 0 || G.RI[c] !== p.ring) bad.push(ed + ':' + p.id + ' кольцо ' + (c < 0 ? '?' : G.RI[c]));
        else if (p.pl === 0 && G.SECI[c] !== p.s) bad.push(ed + ':' + p.id + ' сектор');
      });
    });
    return bad.length ? bad.join(', ') : true;
  });

  t("Знание с начала и катализаторы колец ≥ 3 (кроме ядов кольца 2 — у них свои)", function () {
    var miss = CRAFT_KNOWN0.filter(function (id) { return !craftPotById(id); });
    if (miss.length) return "нет зелий " + miss.join(', ');
    var bad = craftPotList('24').filter(function (p) { return p.ring >= 3 && !p.c; }).map(function (p) { return p.id; });
    return bad.length ? "без катализатора: " + bad.join(', ') : true;
  });

  t("Невидимость: кольцо 4 в 2014, 3 в 2024; высшая — только 2024", function () {
    var a = craftPotList('14').filter(function (p) { return p.id === 'inv14'; })[0], b = craftPotList('24').filter(function (p) { return p.id === 'inv24'; })[0];
    if (!a || !b || a.ring !== 4 || b.ring !== 3) return "кольца";
    return craftPotList('14').some(function (p) { return p.id === 'ginv'; }) ? "высшая в 2014" : true;
  });

  group("Поле и ходы");

  t("Поле радиусом 10 — 331 клетка, центр — кольцо 0", function () {
    return G.NC === 331 && G.RI[G.OI] === 0 && G.RI[cell(0, -10)] === 5 ? true : G.NC;
  });

  t("Ход: шаг в сторону сектора, увод — последние round(0,4·шаг) клеток", function () {
    var g = craftIngBy('Полынь'); // Очищение 2 → Яд
    if (craftMoves(g, 1).join() !== '1,2') return craftMoves(g, 1).join();
    var k = craftIngBy('Кровохлёбка'); // Жизнь 3, без увода
    if (craftMoves(k, 1.5).join() !== '0,0,0,0,0') return "ступка ×1,5: " + craftMoves(k, 1.5).join();
    if (craftMoves(k, 2).join() !== '0,0,0,0,0,0') return "жар ×2";
    var s = craftIngBy('Соль'); // Очищение 1 → центр: шаг 1 без увода, ступкой 2 — второй к центру
    if (craftMoves(s, 1).join() !== '1') return "соль: " + craftMoves(s, 1).join();
    return craftMoves(s, 1.5).join() === '1,7' ? true : "соль ×1,5: " + craftMoves(s, 1.5).join();
  });

  t("Сито уводит зеркально от своего сектора; вялая — увод +1", function () {
    var g = craftIngBy('Полынь'); // Очищение 2 → Яд (2); зеркало 2·1−2 = 0 → Жизнь
    if (craftMoves(g, 1, true).join() !== '1,0') return craftMoves(g, 1, true).join();
    var w = { s: 0, k: 2, dv: null, w: 1 }; // Зверобой вялый: 1 шаг + 1 к центру
    return craftMoves(w, 1).join() === '0,7' ? true : craftMoves(w, 1).join();
  });

  t("Осадок — стенка: ход останавливается и запоминает направление удара", function () {
    var blk = craftBlkOf(CRAFT_LAYOUT.b), r = craftRun(G.OI, [0], blk); // [0,-1] — камень
    return r.cells.length === 1 && r.stopD === 0 && r.lv === 6 ? true : JSON.stringify(r);
  });

  group("Зоны и исход");

  // пройти путь солвера действиями варки
  function walk(B, path) {
    path.forEach(function (x) {
      if (x === 'помешать') craftBrewStir(B); else if (x === 'вода') craftBrewWater(B);
      else craftBrewAdd(B, craftIngBy(x.replace(/×$/, '')), { mortar: /×$/.test(x) });
    });
  }
  t("Путь солвера, пройденный варкой, даёт каждое зелье «Отличным» (обе редакции, БМ +2)", function () {
    var lv = lv0(), bad = [];
    ['14', '24'].forEach(function (ed) {
      var list = craftPotList(ed), Z = craftZones(list), R = {};
      list.forEach(function (p, j) {
        R[p.s] = R[p.s] || craftBfs(p.s, lv.blk, 13, true, lv.mud);
        var path = craftPathTo(R[p.s], craftZoneCells(Z, j, 2, 3)), B = craftBrewNew(lv);
        if (!path) { bad.push(ed + ':' + p.id + ' нет пути'); return; }
        walk(B, path);
        var o = craftPour(B, { list: list, Z: Z, bm: 2, cat: true });
        if (!o.p || o.p.id !== p.id || o.q !== 3 || B.acts !== path.length) bad.push(ed + ':' + p.id + ' → ' + (o.p && o.p.id) + ' q' + o.q);
      });
    });
    return bad.length ? bad.slice(0, 6).join(', ') : true;
  });

  t("Без травы сектора — провал «нет ключа», без катализатора — «нужен особый ингредиент»", function () {
    var list = craftPotList('14'), Z = craftZones(list);
    var a = craftOutcome(Z, list, cell(0, -2), 2, {}, true);
    if (a.why !== 'key' || a.q !== 0 || a.qz !== 3) return "ключ: " + JSON.stringify(a);
    var b = craftOutcome(Z, list, cell(0, -6), 2, { 0: true }, false);
    if (b.why !== 'cat' || list[b.j].id !== 'sheal') return "катализатор: " + JSON.stringify(b);
    var c = craftOutcome(Z, list, G.OI, 2, { 0: true }, true);
    return c.why === 'center' ? true : "центр";
  });

  t("Качество по расстоянию до цели и БМ (TIERS)", function () {
    return craftTier(0, 2) === 3 && craftTier(1, 2) === 2 && craftTier(2, 2) === 1 && craftTier(3, 2) === 0 && craftTier(3, 4) === 1 && craftTier(1, 5) === 3 ? true : "пороги";
  });

  t("«Отличное» каждого места в коридоре действий (обе редакции, БМ +2 и +6, постоянная карта)", function () {
    var lv = lv0(), bad = craftParsBad(craftPars(lv.blk, lv.mud));
    return bad.length ? bad.slice(0, 6).join(', ') : true;
  });

  t("Рецепт другой зоны: выходит зелье места, «дороже оплаченного» — если кольцо выше", function () {
    var lv = lv0(), list = craftPotList('14'), Z = craftZones(list), j = -1;
    list.forEach(function (p, i) { if (p.id === 'gheal') j = i; });
    var B = craftBrewNew(lv);
    walk(B, craftPathTo(craftBfs(0, lv.blk, 13, true, lv.mud), craftZoneCells(Z, j, 2, 3)));
    var o = craftPour(B, { list: list, Z: Z, bm: 2, cat: true, rcId: 'heal' });
    return o.p && o.p.id === 'gheal' && o.other && o.pricier ? true : JSON.stringify(o);
  });

  group("Действия и оборудование");

  t("Помешать — шаг по последнему направлению, вода — шаг к центру", function () {
    var B = craftBrewNew(lv0());
    if (craftBrewStir(B) !== null) return "мешать без хода";
    craftBrewAdd(B, craftIngBy('Огнецвет')); // Пламя 1: [0,1]
    craftBrewStir(B);
    if (B.p !== cell(0, 2) || B.stirOk) return "мешать: " + JSON.stringify(G.cells[B.p]);
    craftBrewWater(B);
    return B.p === cell(0, 1) && B.acts === 3 && B.steps.join() === 'Огнецвет,помешать,вода' ? true : JSON.stringify(G.cells[B.p]);
  });

  t("Перегонный куб прыгает через камень, раз за варку; отстойник убирает соседний камень", function () {
    var B = craftBrewNew(lv0(), { still: true, settle: true });
    if (craftCanStill(B)) return "из центра нельзя";
    B.p = cell(0, 1); B.lastV = 0; // [0,0] не камень → прыжка нет
    if (craftCanStill(B)) return "прыжок без камня";
    B.p = cell(1, 1); B.lastV = 0; // [1,0] камень, за ним [1,-1] тоже → нельзя
    if (craftCanStill(B)) return "приземление на камень";
    B.p = cell(2, 2); B.lastV = 0; // [2,1] камень → [2,0] свободно
    if (!craftCanStill(B)) return "куб не прыгнул";
    craftBrewStill(B);
    if (B.p !== cell(2, 0) || craftCanStill(B)) return "после прыжка";
    var st = craftAdjStones(B);
    if (!st.length) return "нет соседних камней";
    var blk0 = B.blk;
    craftBrewSettle(B, st[0]);
    return !B.blk[st[0]] && blk0[st[0]] && craftBrewSettle(B, st[0]) === null ? true : "отстойник";
  });

  group("Опасные зоны");

  function hzBrew(q, r, diff, eq) { var B = craftBrewNew(lv0(), eq); B.p = cell(q, r); return B; }

  t("Муть: встал — варево испорчено", function () {
    var B = hzBrew(-7, 1), ev = craftHazStep(B, { diff: 'n' });
    var o = craftPour(B, { list: craftPotList('14'), Z: craftZones(craftPotList('14')), bm: 2, cat: true });
    return ev && ev.spoiled && B.done && o.why === 'mud' && o.q === 0 ? true : JSON.stringify(ev);
  });

  t("Кипень на обычном: провал — k к6 огнём, второй провал портит варево", function () {
    var B = hzBrew(-4, 9), ctx = { diff: 'n', save: { l: 0, t: 0 }, d20: seq([1]), d6: seq([6]) };
    var e1 = craftHazStep(B, ctx); // кольцо ceil(dist/2)
    if (!e1 || e1.ok || e1.dmg !== 6 * e1.ring || B.done) return "первый: " + JSON.stringify(e1);
    if (craftHazStep(B, ctx) !== null) return "повтор на той же клетке";
    B.p = cell(-4, 10); var e2 = craftHazStep(B, ctx);
    return e2 && e2.spoiled && B.spoiled === 'save' && B.hf === 2 ? true : JSON.stringify(e2);
  });

  t("Успех спасброска — половина урона; лёгкий — только предупреждение", function () {
    var B = hzBrew(-4, 9), e = craftHazStep(B, { diff: 'n', save: { l: 5 }, d20: seq([10]), d6: seq([5]) });
    if (!e.ok || e.dmg !== Math.floor(5 * e.ring / 2)) return JSON.stringify(e);
    var E = hzBrew(-4, 9), w = craftHazStep(E, { diff: 'e' });
    return w.warn && !E.dmg ? true : "лёгкий";
  });

  t("Миазмы: провал — «Отравлен»; трудный — +1к6 и порча с первого провала", function () {
    var B = hzBrew(6, 3), e = craftHazStep(B, { diff: 'h', save: { t: 0 }, d20: seq([2]), d6: seq([1]) });
    return e.poisoned && B.poisoned && e.dice.length === e.ring + 1 && B.done ? true : JSON.stringify(e);
  });

  t("Трещина: алхимический котёл не трескается; трудный, провал на 5+ — набор повреждён", function () {
    var A = hzBrew(8, -5, 'h', { pot: 'a' }), a = craftHazStep(A, { diff: 'h' });
    if (a.safe !== 'pot') return "алхимический";
    var B = hzBrew(8, -5), b = craftHazStep(B, { diff: 'h', save: { l: 0 }, d20: seq([3]) });
    return b.broken && B.broken ? true : JSON.stringify(b);
  });

  t("Маска даёт преимущество на спасбросок", function () {
    var B = hzBrew(-4, 9, 'n', { mask: true }), e = craftHazStep(B, { diff: 'n', save: { l: 0 }, d20: seq([3, 18]), d6: seq([2]) });
    return e.rolls.length === 2 && e.ok ? true : JSON.stringify(e);
  });

  t("Трудный: карта повторяема по зерну, осадок из набора, «Отличное» в коридоре", function () {
    var a = craftLevel('h', 1, true), b = craftLevel('h', 1, true);
    if (a.pi !== b.pi || a.xk !== b.xk || Array.from(a.hz).join() !== Array.from(b.hz).join()) return "не повторяется";
    var bad = craftParsBad(craftPars(a.blk, a.mud));
    return bad.length ? bad.slice(0, 6).join(', ') : true;
  });

  t("Опасные зоны выключены — поле чистое", function () {
    var lv = craftLevel('n', 0, false);
    return Array.from(lv.hz).every(function (v) { return !v; }) ? true : "есть зоны";
  });

  t("Пунктир по сложности", function () {
    return craftHintCap('e', 0, false) === Infinity && craftHintCap('n', 3, false) === Infinity && craftHintCap('n', -1, false) === Infinity &&
      craftHintCap('n', 1, true) === Infinity && craftHintCap('h', 3, false) === Infinity && craftHintCap('h', 3, true) === Infinity ? true : "пороги";
  });

  t("Симметрии: обратная к каждой из 12 возвращает клетку", function () {
    for (var k = 0; k < 12; k++) { var h = craftXf(craftXf([3, -5], k), craftXfInv(k)); if (h[0] !== 3 || h[1] !== -5) return "k=" + k; }
    return true;
  });

  group("Свежесть и Сумка");

  t("Сроки: обычный трава 0–3 / 4–7 / 8+, часть существа 0–1 / 2–3; трудный вдвое короче; лёгкий не портится", function () {
    var T = craftFreshTable('n', true), H = craftFreshTable('h', true);
    var f = function (nm, age, tb) { return craftFresh({ nm: nm, age: age }, tb); };
    if (f('Подорожник', 3, T) !== 0 || f('Подорожник', 4, T) !== 1 || f('Подорожник', 8, T) !== 2) return "трава";
    if (f('Змеиный яд', 1, T) !== 0 || f('Змеиный яд', 2, T) !== 1 || f('Змеиный яд', 4, T) !== 2) return "часть";
    if (f('Подорожник', 2, H) !== 1 || f('Подорожник', 4, H) !== 2) return "трудный";
    if (craftFreshTable('e', true) !== null || craftFreshTable('n', false) !== null) return "лёгкий/выключено";
    return f('Сера', 99, T) === -1 && f('Кровь тролля', 99, T) === -1 ? true : "минералы и катализаторы";
  });

  t("Отборная свежая — без увода; вялая — увод +1; испорченная — в котёл нельзя", function () {
    var T = craftFreshTable('n', true);
    var a = craftStackEff({ nm: 'Полынь', age: 0, sel: true }, T), b = craftStackEff({ nm: 'Полынь', age: 5, sel: true }, T), c = craftStackEff({ nm: 'Полынь', age: 9 }, T);
    return a.dv === null && a.tag === 'отборная' && b.w === 1 && b.tag === 'вялая' && c === null ? true : "эффекты";
  });

  t("Долгий отдых: возраст +1, засолка держит, сушёное не стареет, испорченное выброшено", function () {
    var T = craftFreshTable('n', true);
    var inv = [{ nm: 'Подорожник', n: 2, age: 3 }, { nm: 'Змеиный яд', n: 1, age: 3 }, { nm: 'Змеиный яд', n: 1, age: 0, salt: 2 }, { nm: 'Зверобой', n: 1, age: 2, dry: true }, { nm: 'Сера', n: 4, age: 0 }];
    var r = craftRest(inv, T), nm = r.inv.map(function (s) { return s.nm + s.age; }).join();
    if (r.wilted.join() !== 'Подорожник' || r.spoiled.join() !== 'Змеиный яд') return JSON.stringify(r);
    return nm === 'Подорожник4,Змеиный яд0,Зверобой2,Сера0' && r.inv[1].salt === 1 ? true : nm;
  });

  t("АЛХ-ПТ4: прогноз порчи совпадает с отдыхом и днями работы, Сумку не меняет", function () {
    var T = craftFreshTable('n', true), mk = function () { return [{ nm: 'Подорожник', n: 2, age: 7 }, { nm: 'Подорожник', n: 3, age: 3 }, { nm: 'Змеиный яд', n: 1, age: 3, salt: 2 }, { nm: 'Зверобой', n: 1, age: 7, dry: true }, { nm: 'Сера', n: 4, age: 0 }]; };
    var S = function (L) { return L.map(function (x) { return x.nm + x.n; }).join(); }, inv = mk(), a = craftAgeAhead(inv, 1, T);
    if (S(a.spoiled) !== 'Подорожник2' || S(a.wilted) !== 'Подорожник3') return JSON.stringify(a);
    if (JSON.stringify(inv) !== JSON.stringify(mk())) return "Сумка изменилась";
    if (S(craftAgeAhead(inv, 1, T, { 'Подорожник': 2 }).spoiled) !== '') return "уже в котле";
    for (var d = 1; d < 12; d++) {
      var cs = { diff: 'n', day: 0, inv: mk() }, r = craftAdvance(cs, d), p = craftAgeAhead(mk(), d, T);
      if (p.spoiled.map(function (x) { return x.nm; }).sort().join() !== r.spoiled.slice().sort().join()) return d + " дн.: " + JSON.stringify([p, r]);
    }
    return craftAgeAhead(mk(), 5, null).spoiled.length || craftAgeAhead(mk(), 0, T).spoiled.length ? "без порчи" : true;
  });

  t("АЛХ-ПТ4: знаний наборов 7 в обеих редакциях — число вписано в renderCraftHub", function () {
    return ['14', '24'].every(function (e) { return craftPotList(e).filter(function (p) { return CRAFT_KNOWN0.indexOf(p.id) >= 0; }).length === 7; }) ? true : "счёт";
  });

  t("АЛХ-9: долгий отдых персонажа — день +1, травы char.craft стареют по сложности, без Сумки ничего", function () {
    var cs = { diff: 'n', day: 2, inv: [{ nm: 'Подорожник', n: 1, age: 7 }, { nm: 'Сера', n: 1, age: 0 }] };
    var r = craftLongRest(cs);
    if (r.day !== 3 || cs.day !== 3 || r.spoiled.join() !== 'Подорожник' || cs.inv.length !== 1) return JSON.stringify(r) + JSON.stringify(cs.inv);
    var e = { diff: 'e', inv: [{ nm: 'Подорожник', n: 1, age: 50 }] }, re = craftLongRest(e);
    if (e.inv.length !== 1 || re.day !== 1) return "лёгкая без порчи";
    var off = { diff: 'h', rot: false, inv: [{ nm: 'Подорожник', n: 1, age: 50 }] }; craftLongRest(off);
    if (off.inv.length !== 1) return "порча выключена";
    return craftLongRest(null).day === 0 && craftLongRest({ inv: 'x' }).day === 0 ? true : "пустая Сумка";
  });

  t("АЛХ-9б: дни и золото книги на дозу — 2014 DMG/PHB, 2024 DMG/PHB, партия", function () {
    var P = craftPotById, c = function (id, ed) { var x = craftBookCost(P(id), ed); return x.days + '/' + x.gp + '/' + x.route; };
    var want = { 'heal14': '10/25/n', 'heal24': '1/25/n', 'gheal14': '10/250/m', 'gheal24': '5/100/m', 'sheal14': '100/2500/m', 'storm14': '10000/250000/m', 'storm24': '125/50000/m',
      'acid14': '5/12.5/n', 'acid24': '3/12/n', 'oil24': '1/0/n', 'bpois14': '20/50/n', 'wyv24': '120/600/p', 'climb24': '3/25/m' }, k, got;
    for (k in want) { got = c(k.slice(0, -2), k.slice(-2)); if (got !== want[k]) return k + ': ' + got; }
    var o14 = craftBookTotal(P('oil'), '14', 10), c24 = craftBookTotal(P('climb'), '24', 2), a24 = craftBookTotal(P('acid'), '24', 3);
    if (o14.days !== 1 || c24.days !== 5 || a24.days !== 8 || a24.gp !== 37) return 'партия: ' + [o14.days, c24.days, a24.days, a24.gp];
    var t2 = craftBookTotal(P('gheal'), '14', 3);
    return t2.days === 30 && t2.gp === 750 ? true : JSON.stringify(t2);
  });

  t("АЛХ-9б: условия А-9 — 2014 заклинатель и уровень, 2024 Магия и набор, яды DMG через мастера", function () {
    var P = craftPotById, pc = function (o) { var b = { lv: 1, caster: false, arcana: false, kit: false }; for (var k in o) b[k] = o[k]; return b; };
    if (craftConds(P('heal'), '14', pc({})).length || craftConds(P('acid'), '24', pc({})).length) return 'немагическое без условий';
    if (craftConds(P('gheal'), '14', pc({ lv: 3 })).join() !== 'нужен заклинатель с ячейками заклинаний') return 'заклинатель';
    if (craftConds(P('sheal'), '14', pc({ lv: 5, caster: true })).join() !== 'нужен 6-й уровень персонажа') return 'уровень';
    if (craftConds(P('sheal'), '14', pc({ lv: 6, caster: true })).length) return 'выполнено';
    if (craftConds(P('gheal'), '24', pc({ arcana: true })).length !== 1 || craftConds(P('gheal'), '24', pc({ arcana: true, kit: true })).length) return '2024';
    var ch = { level: 4, skills: { 1: true }, proficiencies: { tools: [{ name: 'Набор травника' }] }, spells: { slots: { 1: 0 }, pactSlots: 1 } }, x = craftPcOf(ch);
    if (!x.caster || !x.arcana || !x.kit || x.lv !== 4) return JSON.stringify(x);
    return /мастера/.test(craftConds(P('wyv'), '14', pc({ lv: 20, caster: true })).join()) && !craftConds(P('bpois'), '14', pc({})).length ? true : 'яды';
  });

  t("АЛХ-9б: монеты — сначала зм, потом пм со сдачей; не хватает — null; дни двигают Сумку", function () {
    var a = craftPayCoins({ cp: 0, sp: 0, ep: 0, gp: 30, pp: 0 }, 25);
    if (a.gp !== 5) return JSON.stringify(a);
    var b = craftPayCoins({ cp: 0, sp: 0, ep: 0, gp: 10, pp: 2 }, 12.5);
    if (b.pp !== 1 || b.gp !== 7 || b.sp !== 5 || craftCoinsGp(b) !== 17.5) return JSON.stringify(b);
    if (craftPayCoins({ gp: 1, sp: 5 }, 2) !== null) return 'нехватка';
    var cs = { diff: 'n', day: 0, inv: [{ nm: 'Подорожник', n: 1, age: 0 }] }, r = craftAdvance(cs, 10);
    return cs.day === 10 && r.day === 10 && r.spoiled.join() === 'Подорожник' && !cs.inv.length ? true : JSON.stringify(r);
  });

  t("Хоумбрю «травы вместо золота»: лёгкий — сразу, обычный — половина, трудный — по книге; выключено — по книге", function () {
    var p = craftPotById('gheal'), e = craftBookPlan(p, '14', 1, 'e', false), n = craftBookPlan(p, '14', 1, 'n', true), h = craftBookPlan(p, '14', 1, 'h', true), off = craftBookPlan(p, '14', 1, 'n', false);
    if (e.gp || e.days || !e.herb) return 'лёгкий ' + JSON.stringify(e);
    if (n.gp || n.days !== 5 || h.days !== 10 || h.gp) return 'обычный/трудный ' + n.days + '/' + h.days;
    return off.gp === 250 && off.days === 10 && !off.herb ? true : 'выключено ' + JSON.stringify(off);
  });

  t("Взять годные (сначала старшие), нехватка для «По записи» с партией и катализатором", function () {
    var T = craftFreshTable('n', true), inv = [{ nm: 'Полынь', n: 2, age: 1 }, { nm: 'Полынь', n: 2, age: 5 }, { nm: 'Полынь', n: 5, age: 9 }];
    var r = craftTake(inv, 'Полынь', 3, T);
    if (r.got !== 3 || r.inv.length !== 2 || r.inv[0].n !== 1 || r.inv[0].age !== 1) return JSON.stringify(r.inv);
    var need = craftNeed(['Полынь×', 'Полынь +жар', 'помешать'], craftPotById('sheal'), 2);
    if (need['Полынь'] !== 4 || need['Кровь тролля'] !== 2) return JSON.stringify(need);
    var miss = craftMissing(inv, need, T);
    return miss.length === 2 && miss[0].have === 1 ? true : JSON.stringify(miss);
  });

  t("Стартовая Сумка: 19 стопок, кровь тролля в наборе", function () {
    var s = craftStarter();
    return s.length === 19 && s.some(function (x) { return x.nm === 'Кровь тролля'; }) && s.every(function (x) { return craftIngBy(x.nm) || craftPrice(x.nm, '14') != null; }) ? true : s.length;
  });

  t("«По записи»: лёгкий — как в записи, обычный — на ступень ниже, трудный — нельзя", function () {
    return craftAutoQ('e', 3) === 3 && craftAutoQ('n', 3) === 2 && craftAutoQ('n', 1) === 1 && craftAutoQ('h', 3) === 0 ? true : "ступени";
  });

  t("Варка по книге: состав из обычных трав доводит до места каждого зелья (обе редакции)", function () {
    var bad = [];
    ['14', '24'].forEach(function (ed) {
      craftPotList(ed).forEach(function (p) {
        var L = craftBookRef(p), cur = G.OI, herb = false, free = new Uint8Array(G.NC);
        L.forEach(function (n) { var g = craftIngBy(n); if (g.r) bad.push(p.id + ' редкое'); var c = craftRun(cur, craftMoves(g, 1), free).cells; cur = c[c.length - 1]; if (g.s === p.s && g.cat === 'Т') herb = true; });
        if (!herb || craftHd(G.cells[cur], p.t) > 1) bad.push(ed + ':' + p.id);
      });
    });
    return bad.length ? bad.slice(0, 8).join(', ') : true;
  });

  t("АУД6-3 K7: дни работы старят травы, но в пути не собирают", function () {
    var cs = { ed: '14', diff: 'n', day: 2, inv: [{ u: 'a', nm: 'Подорожник', n: 1, age: 0 }], env: { road: true, rt: 'les', pace: 's' } }, r = craftAdvance(cs, 30);
    return r.day === 32 && cs.inv.length === 0 && !cs.env.rl && !cs.env.log ? true : JSON.stringify(cs);
  });

  t("АУД6-3 K1: стартовый набор добавляется к Сумке, метки стопок не повторяются", function () {
    var cs = { diff: 'n', useq: 4, inv: craftStarter() }, sum = function (L) { return L.reduce(function (a, s) { return a + s.n; }, 0); }, n0 = sum(cs.inv);
    cs.inv.push({ u: 'g4', nm: 'Подорожник', n: 7, age: 2 });
    craftAddStarter(cs);
    var u = cs.inv.map(function (s) { return s.u; });
    if (sum(cs.inv) !== n0 * 2 + 7) return "трав " + sum(cs.inv);
    return u.every(function (x, i) { return u.indexOf(x) === i; }) ? true : "повтор меток";
  });

  t("АУД6-3 K2: возврат сырья монетами", function () {
    var c = craftAddCoins({ gp: 3, sp: 9, pp: 1 }, 2.57);
    return c.gp === 5 && c.sp === 14 && c.cp === 7 && c.pp === 1 && c.ep === 0 ? true : JSON.stringify(c);
  });

  group("Знания и опознание");

  t("Обычные известны сразу, редкие — после находки и броска; лёгкий — всё", function () {
    var ig = { f: [], u: [], z: {} }, all = craftIgAll('14');
    if (!craftKnownFound('Подорожник', ig, 'n') || craftKnownFound('Мандрагора', ig, 'n')) return "найдено";
    craftIgMark(ig, 'f', 'Мандрагора', all);
    if (!craftKnownFound('Мандрагора', ig, 'n') || craftKnownProp('Мандрагора', ig, 'n')) return "свойство до броска";
    craftIgMark(ig, 'u', 'Мандрагора', all);
    if (craftIgMark(ig, 'u', 'Подорожник', all)) return "обычное в список";
    return craftKnownProp('Мандрагора', ig, 'n') && craftKnownProp('Кровь тролля', ig, 'n', true) && craftKnownFound('Перо птицы Рух', ig, 'e') ? true : "свойства";
  });

  t("Бонус набора, маскировка зелья яда 2014, эффект пробы вдвое слабее", function () {
    if (craftKitBonus(3, 2, false) !== 5 || craftKitBonus(3, 2, true) !== 7) return "бонус";
    var pp = craftPotById('ppois');
    if (!craftMasked(pp) || craftMasked(craftPotById('heal'))) return "маска";
    if (craftEffect(pp, false, '24').indexOf('4к6') !== 0 || craftEffect(pp, false, '14').indexOf('3к6') !== 0) return "зелье яда по редакции";
    if (craftEffect(craftPotById('bpois'), false, '24').indexOf('спасбросок') >= 0) return "простой яд 2024";
    return craftEffect(craftPotById('heal'), true) === '1к4+1 хитов' && craftEffect(craftPotById('hill'), false) === 'эффект по книге' ? true : "эффекты";
  });

  group("Окрестности");

  t("Точки: 7 штук, 2 своей местности в часе, повторяемы по зерну", function () {
    var a = craftGenPts('les', 1), b = craftGenPts('les', 1);
    if (a.length !== 7 || JSON.stringify(a) !== JSON.stringify(b)) return "повтор";
    var own = a.filter(function (p) { return p.t === 'les' && p.h === 1; }).length;
    return own >= 2 && a.every(function (p) { return p.h >= 1 && p.h <= 8 && p.kn.length; }) && a[0].dz < 2 ? true : JSON.stringify(a[0]);
  });

  t("Сл сбора: 2014 по изобилию 20/15/10, 2024 по местности", function () {
    var p = { t: 'gor', ab: 2 };
    return craftGatherDc(p, '14') === 10 && craftGatherDc(p, '24') === 20 && craftGatherDc({ t: 'les', ab: 0 }, '14') === 20 ? true : "Сл";
  });

  t("Проверка: 2024 — Выживание и набор вместе дают преимущество; 2014 — набор даёт БМ без Выживания", function () {
    var a = craftGatherCheck({ pb: 2, wis: 1, int: 3, surv: true, kit: true }, '24');
    if (a.adv !== 1 || a.b !== 5 || a.w.indexOf('Инт') < 0) return JSON.stringify(a);
    var b = craftGatherCheck({ pb: 2, wis: 1, int: 3, surv: false, kit: true }, '14');
    return b.b === 3 && b.adv === 0 ? true : JSON.stringify(b);
  });

  t("Бросок сбора: провал — пусто; успех — 1к4 из списка; на 5+ — отборная и редкое", function () {
    var p = { t: 'les', ab: 2 }, chk = { b: 0, adv: 0 };
    var fail = craftGather(p, chk, 0, 1, 5, '14', seq([0.0]));
    if (fail.ok || fail.got.length) return "провал";
    // к20 = 20, трава — первая, к4 = 4, редкое к6 = 1 (Серебряный папоротник, редкое — 1 из 4: к4 = 1 → нашли)
    var ok = craftGather(p, chk, 0, 1, 5, '14', seq([0.99, 0.0, 0.99, 0.0, 0.0]));
    if (!ok.ok || ok.got[0].nm !== 'Подорожник' || ok.got[0].n !== 4 || !ok.got[0].sel) return JSON.stringify(ok);
    if (!ok.got[1] || ok.got[1].nm !== 'Серебряный папоротник') return "редкое: " + JSON.stringify(ok.got);
    var lost = craftGather(p, chk, 0, 2, 5, '14', seq([0.99, 0.0, 0.99, 0.0, 0.5]));
    return lost.got.length === 1 && lost.lost[0] === 'Серебряный папоротник' && lost.got[0].n === 2 ? true : JSON.stringify(lost);
  });

  t("Попутный сбор: 2014 быстрый темп — нет; 2024 медленный — преимущество, быстрый — помеха", function () {
    return craftRoadAdv('14', 'f', 0) === null && craftRoadAdv('14', 'n', 1) === 0 && craftRoadAdv('24', 's', 0) === 1 && craftRoadAdv('24', 'f', 0) === -1 && craftRoadAdv('24', 'f', 1) === 0 ? true : "темп";
  });

  t("[PLAY8-3] начатая варка сохраняется и продолжается с того же места", function () {
    var lv = craftLevel('n', 0, true), eq = { still: true, settle: true }, A = craftBrewNew(lv, eq), herbs = CRAFT_ING.filter(function (g) { return g.cat === 'Т'; }), i, C, k;
    for (i = 0; i < 5; i++) { craftBrewAdd(A, herbs[i * 3], { mortar: i === 1 }); craftHazStep(A, { diff: 'n', save: { l: 2, t: 2 }, d20: function () { return 19; }, d6: function () { return 3; } }); }
    var st = craftAdjStones(A); if (st.length) craftBrewSettle(A, st[0]);
    C = craftBrewLoad(lv, eq, craftClean(JSON.parse(JSON.stringify(craftBrewSave(A)))));
    if (!C) return "не восстановилась";
    for (k in A) if (JSON.stringify(A[k]) !== JSON.stringify(C[k])) return k + ": " + JSON.stringify(A[k]).slice(0, 80) + " ≠ " + JSON.stringify(C[k]).slice(0, 80);
    craftBrewAdd(A, herbs[2], {}); craftBrewAdd(C, herbs[2], {});
    if (A.p !== C.p || A.steps.join() !== C.steps.join()) return "дальше идёт иначе";
    var bad = [null, {}, { steps: [], tr: [0], p: 0 }, { steps: ["вода"], tr: [0], p: 99999 }, { steps: ["вода"], tr: ["x"], p: 0 }];
    for (i = 0; i < bad.length; i++) if (craftBrewLoad(lv, eq, bad[i])) return "негодная запись принята: " + i;
    return true;
  });

  t("Шанс проверки в процентах (с преимуществом и помехой)", function () {
    return craftChance(10, 0, 0) === 55 && craftChance(10, 0, 1) === 80 && craftChance(10, 0, -1) === 30 && craftChance(30, 0, 0) === 0 ? true : "шанс";
  });

  t("Встреча по бюджету отряда; единорог не враждебен; ледяной великан в 2024 — морозный", function () {
    var e = craftEncounter({ t: 'les' }, { lvl: 1, ps: 4 }, '14', seq([0.0]));
    if (e.xp > 200 || e.nm !== 'Волк' || e.n !== 2) return JSON.stringify(e);
    var u = craftEncounter({ t: 'les' }, { lvl: 10, ps: 4 }, '14', seq([0.9, 0.0]));
    if (u.nm !== 'Единорог' || u.att !== 'насторожено') return JSON.stringify(u);
    var f = craftEncounter({ t: 'tun' }, { lvl: 10, ps: 6 }, '24', seq([0.99, 0.0]));
    return f.nm === 'Морозный великан' ? true : f.nm;
  });

  t("Поиск: встреча 18+ останавливает, бросок сбора — каждый второй час", function () {
    var p = { t: 'les', ab: 1, dz: 2, kn: [] }, R = { p: p, chk: { b: 0, adv: 0 }, t: 0, H: 4, got: [] };
    var ev = craftSearchRun(R, { ed: '14' }, seq([0.0]));
    if (R.t !== 4 || ev.filter(function (x) { return x.kind === 'gather'; }).length !== 2 || R.enc) return JSON.stringify(ev);
    var R2 = { p: p, chk: { b: 0, adv: 0 }, t: 0, H: 4, got: [] };
    craftSearchRun(R2, { ed: '14' }, seq([0.9]));
    return R2.enc && R2.t === 1 ? true : "встреча";
  });

  t("Добыча: обычная часть — с каждого (провал — с половины), редкая — одна, дар — один", function () {
    var spider = { nm: 'Гигантский паук', n: 3 }, chk = { b: 0, adv: 0 };
    var a = craftLoot(spider, false, chk, '14', seq([0.99])), b = craftLoot(spider, false, chk, '14', seq([0.0]));
    if (a.got[0].n !== 3 || b.got[0].n !== 1 || a.dc !== 10) return JSON.stringify([a, b]);
    var troll = craftLoot({ nm: 'Тролль', n: 2 }, false, chk, '14', seq([0.99]));
    if (troll.got[0].n !== 1 || troll.dc !== 13) return JSON.stringify(troll);
    var gift = craftLoot({ nm: 'Единорог', n: 1 }, true, chk, '14', seq([0.99]));
    return gift.got[0].nm === 'Слеза единорога' && gift.dc === 13 ? true : JSON.stringify(gift);
  });

  group("Рынок");

  t("Цены: основные по таблице, катализаторы зелий 40/200/2000, ядов 25/150/500", function () {
    var c = function (n) { return craftPrice(n, '14'); };
    return c('Подорожник') === 1 && c('Соль') === 0.1 && c('Кровь тролля') === 200 && c('Перо птицы Рух') === 2000 && c('Корень правдолюбки') === 25 &&
      c('Жало виверны') === 500 && c('Сонный мох') === 150 && c('Ноготь штормового великана') === 2000 && c('Ничто') === null ? true : "цены";
  });

  t("Торг: 20+ −20 %, 15+ −10 %, 10+ 0, 6+ +10 %, ≤5 +20 %; продажа за ½, вялое — ¼, соль — по полной", function () {
    if ([20, 19, 15, 10, 9, 6, 5, -3].map(craftHaggle).join() !== '-20,-10,-10,0,10,10,20,20') return "таблица";
    var T = craftFreshTable('n', true);
    if (craftBuySum('Кровохлёбка', 2, -10, '14') !== 18) return "покупка";
    return craftSellSum({ nm: 'Кровохлёбка', age: 0 }, 1, 0, '14', T) === 5 && craftSellSum({ nm: 'Кровохлёбка', age: 5 }, 1, 0, '14', T) === 2.5 &&
      craftSellSum({ nm: 'Кровохлёбка', age: 0 }, 1, -20, '14', T) === 6 && craftSellSum({ nm: 'Соль', age: 0 }, 10, 0, '14', T) === 1 ? true : "продажа";
  });

  t("Завоз раз в 7 дней: повторяем по зерну, новая неделя сбрасывает торг и деньги торговца", function () {
    var m = craftMarketWeek({ seed: 5, w: -1 }, 3);
    if (m.w !== 0 || m.cash !== 200) return JSON.stringify(m);
    var s1 = craftStock(m, '14'), s2 = craftStock(m, '14');
    if (JSON.stringify(s1) !== JSON.stringify(s2)) return "не повторяется";
    if (!s1.every(function (x) { return x.q >= 1 && x.left >= 1; })) return "остаток";
    m.h = { d: -10 }; m.cash = 12; craftMarketWeek(m, 7);
    return m.w === 1 && m.h === null && m.cash === 200 && craftWaitDays(9) === 5 ? true : JSON.stringify(m);
  });

  t("Заказ: задаток ½, готов со следующего завоза; заказать можно знакомое, которого нет на прилавке", function () {
    if (craftOrderDeposit('Кровь тролля', 0, '14') !== 100) return "задаток";
    var o = { w: craftWeek(10) };
    if (craftOrderReady(o, 13) || !craftOrderReady(o, 14)) return "готовность";
    var m = craftMarketWeek({ seed: 5, w: -1 }, 0), L = craftOrderable(m, '14', function (n) { return n === 'Кровь тролля' || n === 'Подорожник'; });
    var onShelf = craftStock(m, '14').some(function (x) { return x.n === 'Кровь тролля' && x.left > 0; });
    return L.indexOf('Подорожник') < 0 && (L.indexOf('Кровь тролля') >= 0) === !onShelf ? true : JSON.stringify(L);
  });

  t("В пути: долгий отдых — бросок сбора, находки свежие в Сумке, журнал; быстрый темп 2014 — без броска", function () {
    var hi = function () { return 0.99; }, pc = { level: 5, skills: {}, proficiencies: { tools: [] }, stats: {} };
    var cs = { ed: '14', diff: 'n', day: 2, inv: [], env: { road: true, rt: 'les', pace: 'n', log: [] } };
    var r = craftLongRest(cs, pc, hi);
    if (!r.road || r.day !== 3 || r.road.d !== 3 || !r.road.got.length) return "сбор: " + JSON.stringify(r.road);
    if (!cs.inv.length || cs.inv[0].age !== 0 || cs.inv[0].src.indexOf('в пути') < 0) return "в Сумке: " + JSON.stringify(cs.inv);
    if (cs.env.log[0].indexOf('День 4 · в пути') !== 0 || !cs.env.rk.les.length) return "журнал";
    var f = { ed: '14', diff: 'n', day: 0, inv: [], env: { road: true, rt: 'les', pace: 'f' } }, rf = craftLongRest(f, pc, hi);
    if (!rf.road.fast || f.inv.length) return "быстрый";
    var off = { ed: '14', diff: 'n', day: 0, inv: [], env: { road: false } };
    if (craftLongRest(off, pc, hi).road !== null) return "не в пути";
    return craftRoadPt('les').t === 'les' && craftRoadPt('zzz').t === CRAFT_TER[0].id ? true : "точка";
  });

  t("Имя по редакции: ноготь ледяного ↔ морозного великана", function () {
    return craftNameEd('Ноготь ледяного великана', '24') === 'Ноготь морозного великана' && craftNameEd('Ноготь морозного великана', '14') === 'Ноготь ледяного великана' && craftNameEd('Соль', '24') === 'Соль' ? true : "имена";
  });
}
