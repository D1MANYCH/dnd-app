/* АЛХ-10а: «Окрестности» — тропа из 7 мест, место, поиск по 2 часа, встреча. Экран поверх котла (#kt-env), как Книга.
   Правила и броски — crafting-rules.js (craftGenPts, craftSearchRun…), состояние — SV.env в char.craft.
   С котлом говорит через window.craftCore (app-craft.js); грузится лениво перед app-craft.js. */
(function () {
  "use strict";
  var C = null;
  var ATTN = { "враждебно": "враждебное", "насторожено": "настороженное", "дружелюбно": "дружелюбное" };
  // PLAY8-2 (PT-912): что значит отношение существ
  var ATTX = { "враждебно": "Скорее всего нападут, если заметят вас.", "насторожено": "Следят за вами, но первыми не нападут.", "дружелюбно": "Не нападут, можно спокойно разойтись." };
  var OPEN = false, VIEW = "trail", RUN = null, KEY = "", LSV = null, TRK = 0;
  var MAPI = "M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3zM9 4v13M15 7v13", GEAR = "M4 7h16M4 12h16M4 17h16",
    ROADI = "M12 3v18M9 21h6M12 5h7l2.5 2.5L19 10h-7M12 11.5H5L2.5 14 5 16.5h7", BAGI = "M5 9h14l-1 11H6zM9 9V7a3 3 0 0 1 6 0v2";

  function $(id) { return document.getElementById("kt-" + id); }
  function SV() { return C.sv(); }
  function ED() { return C.ed(); }
  function day() { return SV().day | 0; }
  function pl(n, a, b, c) { return C.plural(n, a, b, c); }
  function trH(h) { return h + " " + pl(h, "час", "часа", "часов"); }
  function rests(n) { return n + " " + pl(n, "долгий отдых", "долгих отдыха", "долгих отдыхов"); }
  function sg(b) { return (b < 0 ? "−" : "+") + Math.abs(b); }
  function encOff() { return SV().enc === "off"; }
  function E() {
    var s = SV(), e = s.env;
    if (!e || typeof e !== "object") e = s.env = {};
    if (!craftTerBy(e.t)) e.t = "les";
    if (!(e.seed > 0)) e.seed = 1;
    if (!Array.isArray(e.log)) e.log = [];
    if (!(e.ps >= 1 && e.ps <= 8)) e.ps = 4;
    if (e.hrDay !== day()) { e.hr = 0; e.hrDay = day(); }
    if (!Array.isArray(e.pts) || !e.pts.length) { e.pts = craftGenPts(e.t, e.seed); e.sel = 0; }
    if (!(e.sel >= 0 && e.sel < e.pts.length)) e.sel = 0;
    if (!craftTerBy(e.rt)) e.rt = e.t;
    if (!CRAFT_PACE[e.pace]) e.pace = "n";
    return e;
  }
  function pt(i) { return E().pts[i]; }
  function empty(p) { return craftPtEmpty(p, day()); }
  function restLeft(p) { return p.empty - day(); }

  // ---------- проверка из листа: Мдр/Инт, Выживание, набор травника ----------
  function pcOf() {
    var ch = C.ch(), s = SV();
    if (!ch) return { pb: s.pc.pb, wis: 0, int: 0, surv: false, kit: false, lv: 1 };
    return craftGatherPc(ch);
  }
  function chk() {
    var pc = pcOf(), c = craftGatherCheck(pc, ED());
    c.why = ED() === "24" ? (pc.surv && pc.kit ? "владеете и Выживанием, и набором травника — преимущество (PHB 2024 стр. 212)" : "")
      : (!pc.surv && pc.kit ? "Выживания нет — набор травника даёт БМ (DMG 2014 стр. 111)" : "");
    return c;
  }
  function dcOf(p) { return craftGatherDc(p, ED()); }
  function dcWhy(p) { return ED() === "24" ? "по местности «" + craftTerBy(p.t).n + "» (DMG 2024 стр. 34)" : "по изобилию «" + CRAFT_AB[p.ab] + "» (DMG 2014 стр. 111)"; }
  function chance(p) { var c = chk(); return craftChance(dcOf(p), c.b, c.adv); }
  // шанс встречи за ближайшие len часов
  function risk(p, t, len) {
    if (encOff()) return 0;
    var n = 0, h;
    for (h = t + 1; h <= t + len; h++) if (h % CRAFT_DZI[p.dz] === 0) n++;
    return Math.round(100 * (1 - Math.pow(0.85, n)));
  }
  function crn(c) { return c === 0.125 ? "1/8" : c === 0.25 ? "1/4" : c === 0.5 ? "1/2" : String(c); }

  // ---------- вид ----------
  function img(i, cls) {
    var p = E().pts[i], k = Math.max(0, craftTerBy(p.t).pl.indexOf(p.n));
    // АЛХ-12: своя картинка на каждое место (t-1…t-5), имена мест в тропе не повторяются
    return '<img class="' + cls + '" src="assets/craft/mesta/' + p.t + "-" + (k + 1) + '.webp" alt="" draggable="false">';
  }
  function herb(nm, sub, cls) {
    var q = nm === "?", g = q ? null : craftIngBy(nm);
    var ico = q ? '<i class="q">?</i>' : g ? C.igImg(g) : C.catImg(nm) || '<i class="q c" aria-hidden="true"></i>';
    return '<li class="' + (cls || "") + '">' + ico + "<b>" + (q ? sub : nm) + "</b>" + (!q && sub ? "<small>" + sub + "</small>" : "") + "</li>";
  }
  function trail() {
    var e = E(), P = e.pts, O = P.map(function (p, i) { return i; }).sort(function (a, b) { return P[a].h - P[b].h; }), N = O.length;
    var px = function (k) { return k % 2 ? 80 : 20; }, py = function (k) { return (N - 1 - k + 0.6) / (N + 0.7) * 100; },
      qx = function (k) { return (k + 1.3) / (N + 0.8) * 100; }, qy = function (k) { return k % 2 ? 25 : 71; };
    var curve = function (pts, v) {
      return pts.map(function (q, i) {
        if (!i) return "M" + q[0] + " " + q[1];
        var a = pts[i - 1], m;
        if (v) { m = (a[1] + q[1]) / 2; return "C" + a[0] + " " + m + " " + q[0] + " " + m + " " + q[0] + " " + q[1]; }
        m = (a[0] + q[0]) / 2; return "C" + m + " " + a[1] + " " + m + " " + q[1] + " " + q[0] + " " + q[1];
      }).join("");
    };
    var v = curve([[50, 97]].concat(O.map(function (_, k) { return [px(k), py(k)]; })), 1),
      g = curve([[4, 60]].concat(O.map(function (_, k) { return [qx(k), qy(k)]; })), 0);
    var h = '<svg class="tr-way v" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="' + v + '"/></svg>' +
      '<svg class="tr-way g" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="' + g + '"/></svg>' +
      '<p class="tr-camp"><i></i>Вы здесь</p>';
    O.forEach(function (i, k) {
      var p = P[i], em = empty(p), T = craftTerBy(p.t), sub = "";
      if (em) sub = "<span>собрано, вырастет через " + rests(restLeft(p)) + "</span>";
      else if (p.dz && !encOff()) sub = '<span class="dz">' + CRAFT_DZ[p.dz] + "</span>";
      h += '<button type="button" class="tr-pt' + (k % 2 ? " r" : "") + (!k && !e.log.length ? " first" : "") + (em ? " em" : "") + '" data-i="' + i + '" style="--y:' + py(k).toFixed(2) + "%;--x:" + qx(k).toFixed(2) + "%;--gy:" + qy(k) + '%">' +
        img(i, "tr-th") + '<span class="tr-cap"><b>' + p.n + "</b><span>" + T.n + " · " + trH(p.h) + " пути</span>" + sub + "</span></button>";
    });
    return h;
  }
  function head(i, back) {
    return '<div class="tr-hero">' + img(i, "tr-big") + (back ? '<button type="button" class="act tr-back" data-tr="back">‹ Тропа</button>' : "") +
      '</div><div class="tr-body"><h3 tabindex="-1">' + pt(i).n + "</h3>";
  }
  function grows(p, kn) {
    var T = craftTerBy(p.t);
    return '<h4>Здесь растёт</h4><ul class="tr-herbs">' + kn.map(function (n) { return herb(n); }).join("") +
      (T.pool.length > kn.length ? herb("?", "ещё что-то", "unk") : "") + herb("?", "редкое", "unk rare") + "</ul>";
  }
  function place() {
    var e = E(), i = e.sel, p = pt(i), T = craftTerBy(p.t), c = chk(), em = empty(p), off = encOff();
    return head(i, 1) +
      '<dl class="tr-facts"><div><dt>Найти травы</dt><dd>' + (em ? "—" : chance(p) + "%") + '</dd><dd class="s">' + (em ? "всё собрано" : "за 2 часа поиска") + "</dd></div>" +
      "<div><dt>Дорога</dt><dd>" + trH(p.h) + '</dd><dd class="s">от лагеря, ' + T.n + "</dd></div>" +
      '<div class="dz' + p.dz + '"><dt>Опасность</dt><dd>' + (off ? "нет" : CRAFT_DZ[p.dz]) + '</dd><dd class="s">' + (off ? "встречи выключены" : ["встречи редки", "встречи вероятны", "рядом хозяева"][p.dz]) + "</dd></div></dl>" +
      grows(p, p.kn) +
      (em ? '<p class="tr-empty">Здесь уже всё собрано, идти сюда пока незачем. Травы вырастут через ' + rests(restLeft(p)) + (off ? "." : p.dz === 2 ? ", тогда же можно снова встретить и хозяев." : ", тогда же возможны и встречи.") + "</p>" : '<button type="button" class="tr-go" data-tr="go">Отправиться</button>') +
      '<details class="tr-more"><summary>Подробнее</summary><dl class="kv"><dt>Сложность</dt><dd>' + dcOf(p) + " — " + dcWhy(p) + "</dd>" +
      "<dt>Бросок</dt><dd>к20 " + sg(c.b) + " · " + c.w + (c.adv ? ", преимущество" : "") + (c.why ? ". " + c.why : "") + "</dd>" +
      "<dt>Добыча</dt><dd>успех — 1к4 трав; на 5 и больше выше сложности — отборные травы и шанс на редкую</dd>" +
      "<dt>Встречи</dt><dd>" + (off ? "выключены" : "к20, на 18+ · раз в " + CRAFT_DZI[p.dz] + " ч · " + (ED() === "24" ? "по решению мастера" : "DMG 2014 стр. 86")) + "</dd></dl></details></div>";
  }
  // добыча: одинаковые травы вместе
  function sum(got) {
    var m = {}, out = [];
    got.forEach(function (g) { var k = g.nm + (g.sel ? "+" : ""); if (m[k]) m[k].n += g.n; else { m[k] = { nm: g.nm, n: g.n, sel: g.sel, rare: g.rare }; out.push(m[k]); } });
    return out;
  }
  function gotHtml(got) {
    return sum(got).map(function (g) { return herb(g.nm, "×" + g.n + (g.rare ? " · редкое" : "") + (g.sel ? " · отборная" : ""), g.rare ? "fresh rare" : "fresh"); }).join("");
  }
  function gotTxt(got) { var L = sum(got); return L.length ? L.map(function (g) { return g.nm + " ×" + g.n; }).join(", ") : ""; }
  function cardTxt(R) {
    var e = R.enc, p = pt(R.i), T = craftTerBy(p.t), pc = pcOf(),
      hz = ED() === "24" ? "частоты в DMG 2024 нет — по решению мастера, к20 18+" : "к20 18+ раз в " + CRAFT_DZI[p.dz] + " ч (DMG 2014 стр. 86)";
    return ["Встреча на сборе трав — для мастера",
      "Когда: день " + (day() + 1) + ", " + e.hr + "-й час поиска; до этого " + R.path + " ч пути от лагеря.",
      "Где: " + p.n + " — " + T.n + ", " + CRAFT_DZ[p.dz] + ", изобилие «" + CRAFT_AB[p.ab] + "».",
      "Проверка встречи: к20 = " + e.d + " (" + hz + ").",
      "Поиск к этому часу: " + R.c.w + " " + sg(R.c.b) + " против Сл " + dcOf(p) + "; найдено: " + (gotTxt(R.got) || "пока ничего") + ".",
      "Предлагаемая встреча: " + e.n + " × " + e.nm + " (ПО " + crn(e.cr) + ", " + e.xp + " опыта каждый) — для " + E().ps + " персонажей " + pc.lv + "-го уровня; отношение: " + e.att + ".",
      "Сцена: " + e.scene, "Как может развернуться:"].concat(e.dev.map(function (x, i) { return (i + 1) + ". " + x; })).join("\n");
  }
  function pick(R) {
    var more = R.t < 8 || R.pend || R.t < R.H, p = pt(R.i), len = R.enc ? R.H - R.t : 2, k = risk(p, R.t, len);
    return '<div class="tr-acts two">' + (more ? '<button type="button" class="tr-go" data-tr="more">' + "Искать дальше<small>" + (len ? "ещё " + trH(len) : "закончить начатый поиск") + " · найти травы " + chance(p) + "%" + (encOff() ? "" : k ? " · встреча " + k + "%" : " · без новых встреч") + "</small></button>" : "") +
      '<button type="button" class="tr-home" data-tr="home">Вернуться в лагерь<small>' + (R.got.length ? "с тем, что собрали" : "с пустыми руками") + "</small></button></div>";
  }
  function xpTxt(e) { return "Опыт за победу: " + (e.n > 1 ? e.xp + " × " + e.n + " = " + e.xp * e.n : e.xp) + " на\u00a0весь отряд."; }
  // ---------- АЛХ-10г: бой → трекер, разделка и дар (craftLoot) ----------
  function known(L) { var k = L.filter(C.kF); return k.length ? ": " + k.join(", ") : ""; }
  function lootHint(e) {
    var a = craftParts(e, ED()), g = craftGifts(e, ED());
    if (!g.length && e.att === "дружелюбно") return '<p class="mk-h">Дара для котла у них нет.' + (a.length ? " Добыча — только с боя" + known(a) : "") + "</p>";
    return a.length ? '<p class="mk-h">Если победить, есть что взять для котла' + known(a) + "</p>" : g.length ? '<p class="mk-h">Может поделиться чем-то для котла' + known(g) + "</p>" : "";
  }
  function lootCh(e) { var c = chk(), L = craftParts(e, ED()); return L.length ? craftChance(craftLootDc(L[0], ED()), c.b, c.adv) : 0; }
  function lootWhat(e) { return chk().w + ", Сл " + craftLootDc(craftParts(e, ED())[0], ED()); }
  function fightHtml(R) {
    var a = craftParts(R.enc, ED()).length, tb = R.tb ? '<button type="button" class="act" data-tr="trk">К трекеру боя ›</button>' : "";
    return '<div class="tr-enc"><p class="t">Чем кончился бой?</p><p>' + (R.tb ? "Существа в трекере боя — бой ведёт мастер за столом." : "Его ведёт мастер за столом.") + "</p></div>" +
      '<div class="tr-acts two">' + (a ? '<button type="button" class="tr-go" data-tr="cut">Победили, берём добычу<small>' + lootWhat(R.enc) + " · получится " + lootCh(R.enc) + "% · займёт час</small></button>" : "") +
      '<button type="button" class="' + (a ? "tr-home" : "tr-go") + '" data-tr="won">Победили, идём дальше<small>' + (a ? "добычу не трогаем" : "для котла взять нечего") + "</small></button></div>" +
      '<p class="tr-acts">' + tb + '<button type="button" class="act" data-tr="home">Отступили в лагерь</button></p>';
  }
  function cutHtml(R, gm) {
    if (R.cut) return R.cut.got.length ? '<h4>Добыча</h4><ul class="tr-herbs">' + gotHtml(R.cut.got) + "</ul>" : gm ? "<h4>" + R.cut.t + "</h4>" : "";
    return gm && !R.act && craftParts(R.enc, ED()).length ? '<p class="tr-acts"><button type="button" class="act" data-tr="cut">Победили: взять добычу · ' + lootWhat(R.enc) + " · " + lootCh(R.enc) + "%</button></p>" : "";
  }
  function take(R, gift) {
    if (R.cut) return;
    var e = R.enc, c = chk(), r = craftLoot(e, gift, c, ED()), t = r.rolls && r.rolls.length > 1 ? "к20 " + r.rolls[0] + " и " + r.rolls[1] + " → " + r.roll : "к20 " + r.roll;
    R.lines.push((gift ? "Просьба о даре" : "Добыча") + ": " + c.w + " — " + t + " " + sg(c.b) + " = " + r.total + " против Сл " + r.dc + " — " + (gotTxt(r.got) || "ничего"));
    var n0 = gift ? "" : craftParts(e, ED())[0], lost = C.kF(n0) ? ": " + n0 + "." : ". Что годилось для котла, вы не узнали.";
    R.cut = { got: r.got, t: gift ? "Вам отказали" : "Добычу испортили" + lost };
    R.act = gift ? (r.ok ? "Вас одарили." : "Вам вежливо отказали.") : r.ok ? "Бой позади, добыча взята." : r.got.length ? "Бой позади. Часть добычи испортили." : "Бой позади. Добычу испортили" + lost;
    if (!gift) R.act += " " + xpTxt(e);
    R.fight = 0;
    if (!gift) E().hr = (E().hr || 0) + 1;
    r.got.forEach(function (g) { R.got.push(g); });
  }
  function toBattle(R) {
    var on = typeof BATTLE_DATA !== "undefined" && BATTLE_DATA && BATTLE_DATA.active;
    if (!on || typeof showConfirmModal !== "function") { fight(R, ""); return; }
    showConfirmModal("Начать новый бой или добавить к\u00a0текущему?", "В\u00a0трекере идёт бой, участников: " + BATTLE_DATA.participants.length + ". Новый бой его заменит.",
      function () { fight(R, "new"); }, "Новый бой", { danger: false, icon: "target", altLabel: "Добавить к\u00a0текущему", onAlt: function () { fight(R, "add"); } });
  }
  function fight(R, mode) {
    if (RUN !== R || !R.enc) return;
    var e = R.enc;
    R.fight = 1; render();
    if (typeof window.craftEncounterToBattle !== "function") return;
    window.craftEncounterToBattle(e.nm, e.n, ED(), "Встреча на сборе трав: ПО " + crn(e.cr) + ", " + e.xp + " опыта. Хиты и стат-блок — по книге мастера.", mode).then(function (o) {
      if (RUN !== R) return;
      R.tb = 1; C.save(); render();
      if (typeof showToast === "function") showToast(e.nm + (e.n > 1 ? " ×" + e.n : "") + (o.fresh ? " — бой начат в трекере" : " — добавлены в идущий бой"), "success");
    });
  }
  function toTracker() {
    TRK = 1; close();
    if (typeof showScreen === "function") showScreen("character");
    if (typeof switchTab === "function") switchTab("battle", document.querySelector('.tab-btn[onclick*="battle"]'));
  }
  function runHtml() {
    var R = RUN, e = R.enc, gm = SV().enc === "gm" || R.mc, s = head(R.i);
    s += '<p class="tr-pips" aria-label="Прошло ' + trH(R.t) + ' поиска из 8">' + [2, 4, 6, 8].map(function (h) { return "<i" + (R.t >= h ? ' class="on"' : "") + "></i>"; }).join("") +
      "<span>" + (R.done ? "Искали " : "Ищете уже ") + trH(R.t) + " · дорога " + trH(R.path) + "</span></p>";
    if (e) {
      if (gm) s += '<div class="gmcard">' + cardTxt(R).split("\n").map(function (l, i) { return i ? "<p>" + l.replace(/^([^:.]{2,24}:)/, "<b>$1</b>") + "</p>" : "<h4>" + l + "</h4>"; }).join("") +
        '</div><p class="tr-acts"><button type="button" class="act" data-tr="copy">Скопировать карточку</button></p>';
      else s += '<div class="tr-enc"><p class="t">Вы не одни</p><p><b>' + e.nm + (e.n > 1 ? " ×" + e.n : "") + "</b> · отношение " + (ATTN[e.att] || e.att) + "</p><p>" + (ATTX[e.att] || "") + "</p><p>" + e.scene + "</p>" + (R.act || R.fight ? "" : lootHint(e)) +
        (R.act ? '<p class="a">' + R.act + "</p>" : "") + "</div>";
      if (R.fight) s += fightHtml(R);
      else if (R.act || gm) s += cutHtml(R, gm) + pick(R);
      else s += '<div class="tr-acts"><button type="button" class="tr-go" data-tr="av">' + (e.att === "дружелюбно" ? "Разойтись мирно" : "Обойти стороной") + '</button>' + (craftGifts(e, ED()).length ? '<button type="button" class="act" data-tr="gift">Попросить дар</button>' : '<button type="button" class="act" data-tr="fight">В бой</button>') + '<button type="button" class="act" data-tr="mc">Пусть решит мастер</button></div>';
    } else if (R.done) {
      s += R.got.length ? '<h4>Добыча уже в Сумке</h4><ul class="tr-herbs">' + gotHtml(R.got) + "</ul>" : '<p class="tr-none">Вернулись с пустыми руками.</p>';
      s += '<button type="button" class="tr-go" data-tr="trail">На тропу</button>' + (R.got.length ? '<p class="tr-acts"><button type="button" class="act" data-tr="pot">К котлу</button></p>' : "");
    } else {
      var was = R.got.slice(0, R.got.length - R.now.length);
      s += R.now.length ? '<h4>Нашли</h4><ul class="tr-herbs">' + gotHtml(R.now) + "</ul>" : '<p class="tr-none">За это время ничего не нашли.</p>';
      if (was.length) s += '<p class="tr-was">Уже собрано: ' + gotTxt(was) + "</p>";
      s += pick(R);
    }
    return s + '<details class="tr-more"><summary>Как выпали кости</summary><ul class="rl2">' + R.lines.map(function (l) { return "<li>" + l + "</li>"; }).join("") + "</ul></details></div>";
  }

  // ---------- АЛХ-10б: «В пути с отрядом» — бросок сбора на долгом отдыхе персонажа (craftRoadDay в craftLongRest) ----------
  function road() {
    var e = E(), t = e.rt, T = craftTerBy(t), d = day(), c = chk(), a = craftRoadAdv(ED(), e.pace, c.adv), p = craftRoadPt(t), R = e.rl;
    var ch = a === null ? 0 : craftChance(craftGatherDc(p, ED()), c.b, a), kn = ((e.rk && e.rk[t]) || []).slice();
    e.pts.forEach(function (q) { if (q.t === t) q.kn.forEach(function (n) { if (kn.indexOf(n) < 0) kn.push(n); }); });
    return '<div class="tr-hero"><img class="tr-big' + (d % 10 >= 5 ? " flip" : "") + '" src="assets/craft/mesta/' + t + "-" + (d % 5 + 1) + '.webp" alt="" draggable="false">' +
      '<button type="button" class="act tr-back" data-tr="camp">‹ Встать лагерем</button></div><div class="tr-body"><h3 tabindex="-1">В пути с отрядом</h3><p class="tr-day">День ' + (d + 1) + "</p>" +
      (R ? '<section class="tr-found"><h4>День ' + (R.d + 1) + ": " + (R.got.length ? "нашли по дороге" : R.fast ? "шли быстро, трав не искали" : "ничего не нашли") + "</h4>" +
        (R.got.length ? '<ul class="tr-herbs">' + gotHtml(R.got) + '</ul><p class="tr-acts"><button type="button" class="act" data-tr="bag">В Сумку</button></p>' : "") + "</section>" : "") +
      '<div class="tr-road"><div><span class="lbl">Местность</span><span class="seg" id="kt-rdt" role="group" aria-label="Местность"></span></div>' +
      '<div><span class="lbl">Темп</span><span class="seg" id="kt-rdp" role="group" aria-label="Темп"></span></div></div>' +
      grows(p, kn) +
      '<button type="button" class="tr-go' + (a === null ? " off" : "") + '" data-tr="rest">Долгий отдых<small>' + (a === null ? "быстрым шагом травы не собрать" : "шанс найти травы за день — " + ch + "%") + "</small></button>" +
      '<p class="tr-note">Это отдых персонажа, как в листе: хиты и ячейки вернутся, травы в Сумке постареют на день. ' + restLose() + "</p>" +
      '<p class="tr-note">Встречи в пути ведёт мастер: автоматического броска нет.</p>' +
      '<details class="tr-more"><summary>Подробнее</summary><dl class="kv"><dt>Сложность</dt><dd>' + craftGatherDc(p, ED()) + " — по местности «" + T.n + "»</dd>" +
      "<dt>Бросок</dt><dd>" + (a === null ? "нет: быстрый темп (DMG 2014 стр. 111)" : "один в день, на долгом отдыхе: к20 " + sg(c.b) + " · " + c.w + (a > 0 ? ", преимущество" : a < 0 ? ", помеха" : "")) + "</dd>" +
      "<dt>Добыча</dt><dd>вдвое меньше: 1–2 травы; на 5 и больше выше сложности — отборные, на 10 и больше — шанс на редкую</dd>" +
      (R && R.line ? "<dt>День " + (R.d + 1) + "</dt><dd>" + R.line + "</dd>" : "") + "</dl></details></div>";
  }
  function roadSet(on) {
    var e = E();
    if (on) { e.rt = e.t; e.rl = null; e.run = null; RUN = null; if (!CRAFT_PACE[e.pace]) e.pace = "n"; }
    else if (e.rt !== e.t && craftTerBy(e.rt)) { e.t = e.rt; e.seed = (e.seed || 1) + 1; e.pts = null; e.sel = 0; }
    e.road = !!on; VIEW = "trail"; C.save(); render();
  }
  // долгий отдых — обычный экран отдыха листа; Сумку и дорогу обновит craftUiRefresh → craftEnvRefresh
  function longRest() {
    if (typeof openRestModal !== "function") return;
    try { currentRestType = "long"; } catch (x) { /* нет листа — экран выберет сам */ }
    openRestModal(typeof openCraftScreen === "function" ? openCraftScreen : null);
  }

  // ---------- поиск: час за часом, встреча останавливает (craftSearchRun) ----------
  function lineOf(x, c) {
    if (x.kind === "enc") return x.hour + "-й час: встреча — к20 " + x.d + (x.hit ? " (нужно 18+)" : ", нет");
    var r = x.rolls.length > 1 ? "к20 " + x.rolls[0] + " и " + x.rolls[1] + " (" + (c.adv > 0 ? "преимущество" : "помеха") + ") → " + x.roll : "к20 " + x.roll;
    var t = x.hour + "-й час: " + c.w + " — " + r + " " + sg(c.b) + " = " + x.total + " против Сл " + x.dc;
    t += x.ok ? " — " + x.got.map(function (g) { return g.nm + " ×" + g.n + (g.sel ? " (отборная)" : ""); }).join(", ") : " — пусто";
    x.lost.forEach(function (n) { t += "; редкое: " + n + " — след простыл"; });
    return t;
  }
  function start(i) {
    var e = E(), p = pt(i);
    if (!p || empty(p)) return;
    e.hr = (e.hr || 0) + p.h;
    RUN = { i: i, t: 0, H: 2, got: [], now: [], lines: [], path: p.h, enc: null, pend: 0, c: chk() };
    go();
  }
  function go() {
    var R = RUN, e = E(), p = pt(R.i), t0 = R.t, n0 = R.got.length;
    var r = { p: p, chk: R.c, t: R.t, H: R.H, got: R.got, enc: null, pend: R.pend };
    var ev = craftSearchRun(r, { dzOn: !encOff(), ed: ED(), party: { lvl: pcOf().lv, ps: e.ps } });
    R.t = r.t; R.pend = r.pend; R.enc = r.enc; R.act = ""; R.fight = 0; R.mc = 0; R.cut = null; R.tb = 0;
    e.hr = (e.hr || 0) + R.t - t0;
    ev.forEach(function (x) { R.lines.push(lineOf(x, R.c)); });
    R.now = R.got.slice(n0);
    if (!R.enc && R.t >= 8) finish(); else C.save();
    render();
  }
  // АУД6-3 (K8): уход из начатого поиска — с вопросом, собранное ложится в Сумку
  function leave(cb) {
    if (!RUN || RUN.done) { cb(); return; }
    showConfirmModal("Закончить поиск?", RUN.got.length ? "Собранное ляжет в\u00a0Сумку: " + gotTxt(RUN.got) + "." : "Пока ничего не\u00a0найдено, место опустеет на\u00a03\u00a0дня.", function () { if (RUN && !RUN.done) finish(); cb(); }, "Закончить", { danger: false, icon: "leaf" });
  }
  function finish() {
    var R = RUN, e = E(), p = pt(R.i), T = craftTerBy(p.t), src = "сбор: " + p.n + ", " + T.n;
    if (R.done) return;
    R.done = 1; R.enc = null; p.empty = day() + 3;
    R.got.forEach(function (g) { C.put(g.nm, g.n, g.sel, src); });
    e.log.unshift("День " + (day() + 1) + " · " + p.n + " (" + T.n + "): путь " + R.path + " ч, поиск " + R.t + " ч — " + (gotTxt(R.got) || "ничего"));
    e.log = e.log.slice(0, 12); e.run = null;
    C.save(); C.refresh();
  }

  // ---------- АЛХ-10в: рынок — обычное всегда, остальное завозом раз в 7 дней; торг, продажа, заказ (перенос kotel/rynok.js) ----------
  // золото — монеты персонажа: покупка списывает (craftPayCoins), продажа добавляет
  var MKV = "buy", MKSEL = "", MKQ = 1, MKMSG = "", MKHO = false, MKOO = false, MKOX = false;
  function M() {
    var s = SV();
    if (!s.mk || typeof s.mk !== "object" || !(s.mk.seed > 0)) s.mk = { seed: 1 + Math.floor(Math.random() * 9999), w: -1, n: {} };
    if (!s.mk.n) s.mk.n = {};
    return craftMarketWeek(s.mk, day());
  }
  function money(x) { return x < 0.095 ? Math.round(x * 100) + " мм" : x < 1 ? Math.round(x * 10) + " см" : C.fmt(x) + " зм"; }
  function igAll() { return craftIgAll(ED()); }
  function rar(n) { return craftRar(n, ED()); }
  function price(n) { return craftPrice(n, ED()); }
  function hd() { return (M().h || { d: 0 }).d; }
  function buySum(n, k) { return craftBuySum(n, k, hd(), ED()); }
  function stock() { return craftStock(M(), ED()); }
  function item(n) { if (!rar(n)) return { n: n, q: 0, left: 99 }; return stock().filter(function (x) { return x.n === n; })[0]; }
  function purse() { var ch = C.ch(); return ch ? craftCoinsGp(ch.coins) : 0; }
  function setCoins(nc) {
    var ch = C.ch(), k, el;
    ch.coins = ch.coins || {};
    for (k in nc) { ch.coins[k] = nc[k]; el = document.getElementById("coin-" + k); if (el) el.value = nc[k]; }
    if (typeof updateCoinTotal === "function") try { updateCoinTotal(); } catch (x) { /* вкладка не открыта */ }
  }
  function pay(gp) { var ch = C.ch(), nc = ch && craftPayCoins(ch.coins, gp); if (!nc) return false; setCoins(nc); return true; }
  function gain(gp) {
    var ch = C.ch(), o = {}, cp = Math.round(gp * 100), k;
    if (!ch) return;
    for (k in { pp: 1, gp: 1, ep: 1, sp: 1, cp: 1 }) o[k] = Math.max(0, parseInt(ch.coins && ch.coins[k], 10) || 0);
    o.gp += Math.floor(cp / 100); cp %= 100; o.sp += Math.floor(cp / 10); o.cp += cp % 10;
    setCoins(o);
  }
  // Харизма (Убеждение) из листа
  function hagB() {
    var ch = C.ch(), L = typeof skills !== "undefined" ? skills : [], i;
    if (!ch || typeof rulesSkillBonus !== "function") return 0;
    for (i = 0; i < L.length; i++) if (L[i] && L[i].name === "Убеждение") return rulesSkillBonus(ch, i, parseInt(ch.level, 10) || 1, !!(ch.skills && ch.skills[i]));
    return 0;
  }
  function bagN(n) { return SV().inv.filter(function (s) { return s.nm === n && fr(s) !== 2; }).reduce(function (a, s) { return a + s.n; }, 0); }
  function about(n) {
    var g = craftIngBy(n), K;
    if (g) return C.kP(n) ? "сектор «" + CRAFT_SECT[g.s] + "», шаг " + g.k : "свойство неизвестно";
    K = C.catKn(n);
    return K.length ? "нужен для: " + K.map(function (p) { return p.n; }).join(", ") : "нужен для особого зелья";
  }
  function waitTxt() { return rests(craftWaitDays(day())); }
  function mkTile(x) {
    var g = craftIngBy(x.n), out = x.left <= 0;
    return '<li><button type="button" data-q="' + x.q + '" class="mk-i' + (g ? "" : " t") + '" data-mk="' + x.n + '" aria-pressed="' + (MKSEL === x.n) + '"' + (out ? " disabled" : "") + ">" +
      (g ? C.igImg(g) : "") + "<b>" + x.n + "</b>" + (g ? "" : '<i aria-hidden="true"></i>') + "<small>" + (out ? "продано" : money(buySum(x.n, 1))) + "</small></button></li>";
  }
  function tiles(L, f) {
    var P = L.filter(function (x) { return craftIngBy(x.n || x.nm); }), Q = L.filter(function (x) { return !craftIngBy(x.n || x.nm); });
    return (P.length ? '<ul class="mk-g">' + P.map(f).join("") + "</ul>" : "") + (Q.length ? '<ul class="mk-l">' + Q.map(f).join("") + "</ul>" : "");
  }
  function seen(S) {
    var m = M(), A = igAll(), s = m.seen = m.seen || [];
    S.forEach(function (x) { var i = A.indexOf(x.n); if (i >= 0 && s.indexOf(i) < 0) s.push(i); });
    return S;
  }
  var HT = { "-20": "Торговец смеётся и бьёт по рукам.", "-10": "Торговец ворчит, но уступает.", "0": "Торговец качает головой.", "10": "Торговец обиделся.", "20": "Торговец оскорблён: «Не нравится — иди к другим»." };
  function hagTxt(d) { return MKV === "sell" && d ? "Торговец платит на " + Math.abs(d) + "% " + (d < 0 ? "больше" : "меньше") : d < 0 ? "Скидка " + (-d) + "%" : d > 0 ? "Цены выше на " + d + "%" : "Цены прежние"; }
  function mkBar() {
    var h = M().h, b = hagB();
    return '<div class="mk-bar"><span class="seg" role="group" aria-label="Что делаем"><button type="button" data-mkv="buy" aria-pressed="' + (MKV === "buy") + '">Купить</button><button type="button" data-mkv="sell" aria-pressed="' + (MKV === "sell") + '">Продать</button></span>' +
      (h ? "" : '<button type="button" class="act" data-mkh aria-expanded="' + MKHO + '">Поторговаться</button>') + "</div>" +
      (h ? '<p class="mk-hr" data-d="' + (h.d > 0 ? 1 : h.d < 0 ? -1 : 0) + '" role="status"><b>' + hagTxt(h.d) + "</b> до завоза · " + HT[h.d] + " · " + h.line + "</p>" :
        MKHO ? '<div class="mk-hp"><p>Харизма (Убеждение), один раз до нового завоза. Меняет и покупку, и продажу.</p><dl><dt>20 и выше</dt><dd>дешевле на 20%</dd><dt>15–19</dt><dd>дешевле на 10%</dd><dt>10–14</dt><dd>как было</dd><dt>6–9</dt><dd>дороже на 10%</dd><dt>5 и ниже</dt><dd>дороже на 20%</dd></dl>' +
          '<div class="mk-hg"><span class="mk-hb">к20 ' + sg(b) + "<small>бонус из листа</small></span>" + '<button type="button" class="tr-go" data-mkroll>Бросить кость</button></div></div>' : "");
  }
  function mkRoll() {
    var m = M(), r, b, t;
    if (m.h) return;
    r = 1 + Math.floor(Math.random() * 20); b = hagB(); t = r + b;
    m.h = { d: craftHaggle(t), line: "к20 " + r + " " + sg(b) + " = " + t };
    MKHO = false;
    if (window.AppLog) AppLog.action("craft", "Торг на рынке: " + m.h.line);
  }
  function mkTown() {
    var m = M(), o = m.o, OR = o && craftOrderReady(o, day()), S = seen(stock()).sort(function (a, b) { return b.q - a.q; }), ch = C.ch();
    var common = igAll().filter(function (n) { return !rar(n) && price(n) != null; }).map(function (n) { return { n: n, q: 0, left: 99 }; });
    return '<div class="tr-hero mk-hero"><img class="tr-big" src="assets/craft/mesta/lavka.webp" alt="" draggable="false"><button type="button" class="act tr-back" data-tr="gate">‹ За ворота</button></div>' +
      '<div class="tr-body mk"><div class="mk-top"><h3 tabindex="-1">Рынок</h3><p class="mk-purse"><span>Кошелёк</span><b>' + (ch ? C.fmt(purse()) : "—") + "</b><span>зм</span></p></div>" +
      mkBar() +
      (MKV === "sell" ? mkSell() : '<section class="mk-new">' + (OR ? mkOrd() : "") + "<h4>Привезли на этой неделе</h4>" +
        (S.length ? tiles(S, mkTile) : '<p class="note">Ничего редкого.</p>') +
        '<p class="mk-w">Новый завоз через ' + waitTxt() + ' <button type="button" class="act" data-tr="rest">Долгий отдых</button></p>' + (OR ? "" : mkOrd()) + "</section>" +
        '<h4>Есть всегда</h4><ul class="mk-g">' + common.map(mkTile).join("") + "</ul>") +
      '</div><div id="kt-mkbuy"></div>';
  }
  function bar(n, sub, q, max, go) {
    var g = craftIngBy(n);
    return '<div class="mk-b">' + (g ? C.igImg(g) : C.catImg(n)) + '<div class="mk-d"><b>' + n + "</b><small>" + sub + '</small></div><button type="button" class="act mk-x" data-mkx aria-label="Закрыть">✕</button>' +
      (max ? '<div class="mk-q" role="group" aria-label="Сколько"><button type="button" data-mkq="-1" aria-label="Меньше"' + (q < 2 ? " disabled" : "") + ">−</button><output>" + q + '</output><button type="button" data-mkq="1" aria-label="Больше"' + (q >= max ? " disabled" : "") + ">+</button></div>" : "") + go + "</div>";
  }
  function mkBuyBar() {
    var b = $("mkbuy"), x, n, sum, lack, q;
    if (!b) return;
    if (MKV === "sell") { mkSellBar(b); return; }
    x = MKSEL && item(MKSEL);
    if (MKSEL && (!x || x.left <= 0) && !M().o && orderable().indexOf(MKSEL) >= 0) { mkOrdBar(b); return; }
    if (!x || x.left <= 0) MKSEL = "";
    if (!MKSEL) { b.innerHTML = MKMSG ? '<p class="mk-msg" role="status">' + MKMSG + "</p>" : ""; return; }
    n = MKSEL; MKQ = Math.max(1, Math.min(MKQ, Math.min(x.left, 99)));
    sum = buySum(n, MKQ); lack = sum - purse(); q = bagN(n);
    b.innerHTML = bar(n, [CRAFT_MARKET.rarN[rar(n)], about(n), q ? "в Сумке " + q : ""].filter(Boolean).join(" · "), MKQ, Math.min(x.left, 99),
      '<button type="button" class="tr-go" data-mkgo' + (lack > 1e-6 ? " disabled" : "") + ">" + (lack > 1e-6 ? "Не хватает " + money(lack) : "Купить за " + money(sum)) + "</button>");
  }
  function focusQ(sel) { var f = document.querySelector(sel); if (f) try { f.focus({ preventScroll: true }); } catch (x) { f.focus(); } }
  function mkBuy() {
    var n = MKSEL, x = n && item(n), m = M(), k, sum, i;
    if (!x) return;
    k = Math.min(MKQ, x.left, 99); sum = buySum(n, k);
    if (k < 1 || !pay(sum)) return;
    i = igAll().indexOf(n);
    if (rar(n)) m.n[i] = (m.n[i] || 0) + k;
    C.put(n, k, false, "рынок"); C.save(); C.refresh();
    if (window.AppLog) AppLog.action("craft", "Рынок: куплено " + n + " ×" + k + " за " + money(sum));
    MKMSG = "В Сумку: " + n + " ×" + k + ", " + money(sum); MKSEL = ""; MKQ = 1; render();
    focusQ('#kt-trp [data-mk="' + n + '"]:not(:disabled)');
  }
  function mkPick(n) {
    MKSEL = MKSEL === n ? "" : n; MKQ = 1; MKMSG = "";
    Array.prototype.forEach.call(document.querySelectorAll("#kt-trp [data-mk]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-mk") === MKSEL)); });
    mkBuyBar();
    var pb = $("mkbuy");
    if (MKSEL && pb && pb.scrollIntoView) pb.scrollIntoView({ block: "nearest" });
  }
  // продажа: половина цены (торг вдвое слабее), вялое — ещё вдвое; у торговца 200 зм на неделю
  function sellSum(s, k) { return craftSellSum(s, k, hd(), ED(), FT()); }
  function sells() { return SV().inv.filter(function (s) { return fr(s) !== 2 && price(s.nm) != null && s.n > 0; }); }
  function mkSellTile(s) {
    var g = craftIngBy(s.nm), st = [fr(s) === 1 ? "вялая" : "", s.dry ? "сушёная" : "", s.salt > 0 ? "засолена" : ""].filter(Boolean).join(", ");
    return '<li><button type="button" class="mk-i' + (g ? "" : " t") + '" data-q="' + rar(s.nm) + '" data-mk="' + s.u + '" aria-pressed="' + (MKSEL === s.u) + '">' + (g ? C.igImg(g) : "") +
      "<b>" + s.nm + (s.n > 1 ? " ×" + s.n : "") + (st ? "<em>" + st + "</em>" : "") + "</b>" + (g ? "" : '<i aria-hidden="true"></i>') + "<small>" + money(sellSum(s, 1)) + "</small></button></li>";
  }
  function mkSell() {
    var L = sells().sort(function (a, b) { return price(b.nm) - price(a.nm); }), c = M().cash;
    return '<section class="mk-new"><h4>Что у вас есть</h4><p class="mk-w">' + (c > 0 ? "У торговца на эту неделю осталось <b>" + money(c) + "</b>. Даёт половину цены" + (hd() ? ", с поправкой на торг" : "") + "; за вялое — вдвое меньше." :
      "Торговец потратил все деньги. Приходите через " + waitTxt() + ".") + "</p>" + tiles(L, mkSellTile) + (L.length ? "" : '<p class="note">Продавать нечего.</p>') + "</section>";
  }
  function mkSellBar(b) {
    var s = MKSEL && C.stOf(MKSEL), full, c, sum;
    if (!s) MKSEL = "";
    if (!MKSEL) { b.innerHTML = MKMSG ? '<p class="mk-msg" role="status">' + MKMSG + "</p>" : ""; return; }
    MKQ = Math.max(1, Math.min(MKQ, s.n)); full = sellSum(s, MKQ); c = M().cash; sum = Math.min(full, c);
    b.innerHTML = bar(s.nm, ["в Сумке " + s.n, full > c && c > 0 ? "стоит " + money(full) + ", но у торговца только " + money(c) : ""].filter(Boolean).join(" · "), MKQ, s.n,
      '<button type="button" class="tr-go" data-mkgo' + (sum <= 0 ? " disabled" : "") + ">" + (sum <= 0 ? "Денег нет" : (full > c ? "Отдать" : "Продать") + " за " + money(sum)) + "</button>");
  }
  function mkDoSell() {
    var sv = SV(), s = C.stOf(MKSEL), m = M(), k, sum;
    if (!s) return;
    k = Math.min(MKQ, s.n); sum = Math.min(sellSum(s, k), m.cash);
    if (k < 1 || sum <= 0) return;
    s.n -= k;
    if (s.n <= 0) sv.inv = sv.inv.filter(function (x) { return x !== s; });
    m.cash = craftR2(m.cash - sum); gain(sum);
    sv.inv = craftMerge(sv.inv, FT()); C.save(); C.refresh();
    if (window.AppLog) AppLog.action("craft", "Рынок: продано " + s.nm + " ×" + k + " за " + money(sum));
    MKMSG = "Продано: " + s.nm + " ×" + k + ", " + money(sum); MKSEL = ""; MKQ = 1; render();
    focusQ(C.stOf(s.u) ? '#kt-trp [data-mk="' + s.u + '"]' : '#kt-trp [data-mkv="sell"]');
  }
  // заказ редкого: задаток половина, одна вещь за раз, приезжает со следующим завозом и ждёт
  function knows(n) { return C.kF(n) || C.catKn(n).length > 0; }
  function orderable() { return craftOrderable(M(), ED(), knows); }
  function dep(n) { return craftOrderDeposit(n, hd(), ED()); }
  function mkOrd() {
    var o = M().o, n, rest, lack, no, L;
    if (o) {
      n = igAll()[o.i]; rest = craftR2(o.p - o.dep); lack = craftR2(rest - purse());
      no = '<button type="button" class="act" data-mkono>' + (MKOX ? "Точно? Задаток " + money(o.dep) + " пропадёт" : "Отказаться") + "</button>";
      return craftOrderReady(o, day()) ? '<div class="mk-o on"><p><b>Ваш заказ приехал: ' + n + '</b></p><button type="button" class="tr-go" data-mkoget' + (lack > 0 ? " disabled" : "") + ">" + (lack > 0 ? "Не хватает " + money(lack) : "Забрать за " + money(rest)) + "</button>" + no + "</div>" :
        '<div class="mk-o"><p>Заказано: <b>' + n + "</b>. Привезут через " + waitTxt() + ", останется доплатить " + money(rest) + ".</p>" + no + "</div>";
    }
    L = orderable().sort(function (a, b) { return price(b) - price(a); }).map(function (x) { return { n: x, q: rar(x), left: 99 }; });
    return '<p class="mk-w"><button type="button" class="act mk-ob" data-mko aria-expanded="' + MKOO + '">' + (MKOO ? "Не заказывать" : "Заказать то, чего нет") + "</button></p>" +
      (MKOO ? '<div class="mk-ol"><p class="note">' + (L.length ? "Половина цены сразу, половина при получении. Привезут со следующим завозом, одну вещь за раз." : "Заказать можно то, о чём знаете. Пока всё знакомое есть на прилавке.") + "</p>" + tiles(L, mkTile) + "</div>" : "");
  }
  function mkOrdBar(b) {
    var n = MKSEL, d = dep(n), lack = craftR2(d - purse());
    b.innerHTML = bar(n, [CRAFT_MARKET.rarN[rar(n)], about(n), "привезут через " + waitTxt()].join(" · "), 0, 0,
      '<button type="button" class="tr-go mk-og" data-mkoput' + (lack > 0 ? " disabled" : "") + ">" + (lack > 0 ? "На задаток не хватает " + money(lack) : "Заказать, задаток " + money(d)) + "</button>");
  }
  function mkOrdAct(b) {
    var m = M(), n, d, o, rest;
    if (b.hasAttribute("data-mko")) { MKOO = !MKOO; MKSEL = ""; MKMSG = ""; }
    else if (b.hasAttribute("data-mkoput")) {
      n = MKSEL; d = dep(n);
      if (m.o || !n || orderable().indexOf(n) < 0 || !pay(d)) return true;
      m.o = { i: igAll().indexOf(n), w: craftWeek(day()), p: buySum(n, 1), dep: d }; MKSEL = ""; MKOO = false; MKMSG = "Заказано: " + n + ". Задаток " + money(d);
    } else if (b.hasAttribute("data-mkoget")) {
      o = m.o;
      if (!o || !craftOrderReady(o, day())) return true;
      n = igAll()[o.i]; rest = craftR2(o.p - o.dep);
      if (!pay(rest)) return true;
      m.o = null; C.put(n, 1, false, "рынок, заказ"); C.refresh(); MKMSG = "В Сумку: " + n + ", доплатили " + money(rest);
    } else if (b.hasAttribute("data-mkono")) {
      if (MKOX) { m.o = null; MKMSG = "Заказ отменён"; }
      MKOX = !MKOX; C.save(); render();
      focusQ(document.querySelector("#kt-trp [data-mkono]") ? "#kt-trp [data-mkono]" : "#kt-trp [data-mko]");
      return true;
    } else return false;
    MKOX = false; C.save(); render();
    focusQ(document.querySelector("#kt-trp [data-mko]") ? "#kt-trp [data-mko]" : "#kt-trp [data-mkono]");
    return true;
  }
  function mkClick(b) {
    if (mkOrdAct(b)) return true;
    if (b.hasAttribute("data-mk")) mkPick(b.getAttribute("data-mk"));
    else if (b.hasAttribute("data-mkx")) mkPick(MKSEL);
    else if (b.hasAttribute("data-mkq")) { var q = b.getAttribute("data-mkq"); MKQ += +q; mkBuyBar(); focusQ('#kt-mkbuy [data-mkq="' + q + '"]:not(:disabled)'); if (document.activeElement === document.body) focusQ("#kt-mkbuy [data-mkgo]"); }
    else if (b.hasAttribute("data-mkgo")) { if (MKV === "sell") mkDoSell(); else mkBuy(); }
    else if (b.hasAttribute("data-mkv")) { MKV = b.getAttribute("data-mkv"); MKSEL = ""; MKMSG = ""; render(); focusQ('#kt-trp [data-mkv="' + MKV + '"]'); }
    else if (b.hasAttribute("data-mkh")) { MKHO = !MKHO; render(); focusQ("#kt-trp [data-mkh]"); }
    else if (b.hasAttribute("data-mkroll")) { mkRoll(); MKMSG = ""; C.save(); render(); focusQ('#kt-trp [data-mkv="' + MKV + '"]'); }
    else return false;
    return true;
  }
  function townSet(on) {
    var e = E();
    MKV = "buy"; MKSEL = ""; MKMSG = ""; MKQ = 1; MKHO = false; MKOO = false; MKOX = false;
    e.town = !!on; RUN = null; VIEW = "trail"; C.save(); render();
    if (!on) focusQ("#kt-trtown");
  }

  // ---------- экран ----------
  function markup() {
    return '<section id="kt-env" hidden aria-labelledby="kt-envh" data-v="trail"><div class="bk-top env-top"><button type="button" id="kt-envback">‹ Котёл</button>' +
      '<h2 id="kt-envh" tabindex="-1">Окрестности</h2><details class="tr-set" id="kt-trset"><summary aria-label="Местность и отряд"><span id="kt-trwhere"></span><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + GEAR + '"/></svg></summary>' +
      '<div class="tr-opt"><div><span class="lbl">Где мы</span><span class="seg" id="kt-envt"></span></div><div><span class="lbl">Персонажей в отряде</span><span class="seg" id="kt-envps"></span></div>' +
      '<button type="button" class="act" id="kt-envnew">Новые места</button><p class="note" id="kt-trday"></p></div></details></div>' +
      '<div id="kt-envbody"><p class="tr-lead" id="kt-envday"></p><div id="kt-envmap" class="tr-map"></div>' +
      '<div class="tr-ways" id="kt-trways"><button type="button" id="kt-trroad"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ROADI + '"/></svg><span><b>В путь с отрядом</b><small>Вы едете по делам, травы собираете по дороге</small></span></button>' +
      '<button type="button" id="kt-trtown"><img src="assets/craft/mesta/gorod.webp" alt="" draggable="false"><span><b>В город</b><small>Рынок: купить, продать, заказать редкое</small></span></button></div><div id="kt-trp" hidden></div>' +
      '<details class="tr-more" id="kt-trlog" hidden><summary>Журнал вылазок</summary><ul class="rl2" id="kt-envlog"></ul></details></div></section>';
  }
  function seg(el, vals, cur, lab) {
    el.innerHTML = vals.map(function (v) { return '<button type="button" data-v="' + v + '" aria-pressed="' + (String(v) === String(cur)) + '">' + lab(v) + "</button>"; }).join("");
  }
  function render() {
    if (!OPEN) return;
    var e = E(), v = RUN ? "run" : e.road ? "road" : e.town ? "town" : VIEW, box = $("trp"), map = $("envmap"), hr = e.hr || 0, R = RUN;
    $("env").setAttribute("data-v", v);
    $("trwhere").textContent = craftTerBy(e.t).n;
    $("envday").textContent = "Нажмите на место. Чем дальше, тем дольше путь.";
    $("trday").textContent = "День " + (day() + 1) + " · в пути и поиске " + trH(hr) + (hr > 8 ? ". Больше 8 часов — решает мастер" : "");
    seg($("envt"), CRAFT_TER.map(function (t) { return t.id; }), e.t, function (x) { return craftTerBy(x).n; });
    seg($("envps"), [1, 2, 3, 4, 5, 6, 7, 8], e.ps, String);
    map.innerHTML = v === "trail" ? trail() : ""; map.hidden = v !== "trail"; box.hidden = v === "trail";
    box.innerHTML = v === "run" ? runHtml() : v === "place" ? place() : v === "road" ? road() : v === "town" ? mkTown() : "";
    $("trways").hidden = v !== "trail";
    if (v === "town") mkBuyBar();
    if (v === "road") {
      seg($("rdt"), CRAFT_TER.map(function (t) { return t.id; }), e.rt, function (x) { return craftTerBy(x).n; });
      seg($("rdp"), ["s", "n", "f"], e.pace, function (x) { return CRAFT_PACE[x]; });
    }
    var key = v + (R ? R.i + ":" + R.t + !!R.enc + !!R.act + !!R.fight + !!R.mc + !!R.done + !!R.cut + !!R.tb : v === "road" ? day() : v === "town" ? "" : e.sel);
    if (key !== KEY) {
      if (v !== "trail" && KEY && !C.rm()) { box.classList.remove("in"); void box.offsetWidth; box.classList.add("in"); }
      if (KEY) {
        $("envbody").scrollTop = 0;
        var f = v === "trail" ? map.querySelector('[data-i="' + e.sel + '"]') : box.querySelector("h3");
        if (f) try { f.focus({ preventScroll: true }); } catch (x) { f.focus(); }
      }
      KEY = key;
    }
    $("envlog").innerHTML = e.log.map(function (l) { return "<li>" + l + "</li>"; }).join("");
    $("trlog").hidden = !e.log.length || v !== "trail";
    // начатый поиск переживает перезагрузку
    var r = R && !R.done ? R : null;
    if (r || e.run) { e.run = r; C.save(); }
  }
  function inert(on, keep) {
    var c = C.pane().children, i;
    for (i = 0; i < c.length; i++) if (c[i].id !== (keep || "kt-env")) { c[i].inert = on; if (on) c[i].setAttribute("aria-hidden", "true"); else c[i].removeAttribute("aria-hidden"); }
  }
  function home() { VIEW = "trail"; if (RUN && RUN.done) RUN = null; render(); }
  function open() {
    if (OPEN) return;
    if (BOPEN) bagClose();
    C.subClose();
    // другой персонаж — свой поиск
    if (LSV !== SV()) { LSV = SV(); RUN = null; VIEW = "trail"; KEY = ""; }
    var e = E();
    if (!RUN && e.run && pt(e.run.i)) RUN = e.run;
    OPEN = true; $("env").hidden = false; inert(true); C.nav(); KEY = "";
    render();
    $("envback").focus();
  }
  function close() {
    if (!OPEN) return;
    OPEN = false; $("trset").open = false; $("env").hidden = true; inert(false); C.nav();
    if (RUN && RUN.done) { RUN = null; VIEW = "trail"; }
    $("envopen").focus();
  }
  function act(k) {
    var R = RUN, e = E();
    if (k === "go") { start(e.sel); return; }
    if (k === "back" || k === "trail") { home(); return; }
    if (k === "pot") { close(); return; }
    if (k === "bag") { close(); bagOpen(); return; }
    if (k === "camp") { roadSet(false); return; }
    if (k === "rest") { longRest(); return; }
    if (k === "gate") { townSet(false); return; }
    if (!R) return;
    if (k === "av") R.act = R.enc && R.enc.att === "дружелюбно" ? "Расходитесь мирно, проверка не нужна." : R.enc && R.enc.att === "насторожено" ? "Обходите стороной. Существа видят вас и не нападают, пока вы не подходите ближе." : "Обходите стороной. Мастер просит группу проверить Ловкость (Скрытность) против пассивной Внимательности существ.";
    else if (k === "fight") { toBattle(R); return; }
    else if (k === "cut" || k === "gift") { if (R.cut || !R.enc) return; take(R, k === "gift"); C.save(); }
    else if (k === "trk") { toTracker(); return; }
    else if (k === "won") { R.fight = 0; R.act = "Бой позади. " + xpTxt(R.enc); }
    else if (k === "mc") R.mc = 1;
    else if (k === "copy") {
      var t = cardTxt(R), ok = function () { if (typeof showToast === "function") showToast("Карточка скопирована", "success"); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () {});
      return;
    }
    else if (k === "more") { if (!R.enc) R.H = R.t + 2; go(); return; }
    else if (k === "home") { finish(); }
    else return;
    render();
  }
  // ---------- АЛХ-10б: Сумка — плитки, свежесть днями, сушка и засолка (перенос kotel П-5 + sumka.js) ----------
  var BOPEN = false, BF = { s: "a", f: "a" }, BGU = "", BNOTE = "", BKEY = "";
  function FT() { return C.ft(); }
  function shown() { var s = C.scr(); return !!s && !s.classList.contains("hidden"); }
  function fr(s) { return craftFresh(s, FT()); }
  // АЛХ-ПТ4 (PT-849): что пропадёт за долгий отдых
  function restLose() {
    var L = craftAgeAhead(SV().inv, 1, FT()).spoiled;
    return L.length ? "Испортится и будет выброшено: " + L.map(function (x) { return x.nm + " ×" + x.n; }).join(", ") + "." : "";
  }
  function dn(n) { return n + " " + pl(n, "день", "дня", "дней"); }
  function frLim(s) { var g = craftIngBy(s.nm), T = FT(); return T && g && T[g.cat]; }
  function stTxt(s) {
    var f = fr(s);
    if (f < 0) return "не портится";
    if (s.dry) return "сушёная" + (f === 1 ? ", вялая" : "");
    if (s.salt > 0) return "засолена, ещё " + dn(s.salt) + (f === 1 ? ", вялая" : "");
    return ["свежая", "вялая", "испорчена"][f] + (craftIsSel(s, FT()) ? ", отборная" : "");
  }
  // когда стопка перейдёт дальше: свежая вянет, вялая портится
  function nextTxt(s) {
    var f = fr(s), t = frLim(s);
    if (f < 0 || f === 2 || s.dry || !t) return "";
    var n = (f === 0 ? t[0] : t[1]) - s.age + 1 + (s.salt > 0 ? s.salt : 0);
    return (f === 0 ? "Завянет" : "Испортится") + " через " + dn(n) + " (1 день = 1 долгий отдых).";
  }
  function daysTxt(s) {
    var f = fr(s), t = frLim(s);
    if (f < 0 || f === 2 || s.dry || s.salt > 0 || !t) return "";
    return (f === 1 ? "вялая, портится через " + (t[1] - s.age + 1) : "вянет через " + (t[0] - s.age + 1)) + " дн.";
  }
  function secOf(s) { var g = craftIngBy(s.nm); return g ? g.s : C.catSec(s.nm); }
  function pass(s) {
    var f = fr(s);
    if (BF.s !== "a" && secOf(s) !== +BF.s) return false;
    if (BF.f === "k") return !craftIngBy(s.nm);
    if (BF.f === "0") return f <= 0;
    if (BF.f === "1") return f === 1;
    return true;
  }
  function tile(s) {
    var g = craftIngBy(s.nm), f = fr(s), d = daysTxt(s),
      mk = s.dry ? "сушёная" : s.salt > 0 ? "засолена" : craftIsSel(s, FT()) ? "отборная" : !g ? "катализатор" : "";
    return '<button type="button" class="bg-t" data-u="' + s.u + '" data-f="' + f + '" style="--c:var(--s' + secOf(s) + ')" aria-label="' + s.nm + ": " + s.n + " шт., " + stTxt(s) + (d ? ", " + d.replace(/^вялая, /, "") : "") + '">' +
      '<i class="sg" aria-hidden="true"></i><b class="tn">' + s.n + "</b>" + (g ? C.igImg(g) : C.catImg(s.nm) || '<i class="q c" aria-hidden="true"></i>') +
      '<span class="tnm">' + s.nm + "</span>" + (mk ? '<small class="tm">' + mk + "</small>" : "") + '<small class="td" data-f="' + f + '">' + (d || "&nbsp;") + "</small></button>";
  }
  function bagRender() {
    if (!BOPEN) return;
    var s = SV(), all = s.inv.slice().sort(C.byOrd), L = all.filter(pass), tot = all.reduce(function (a, x) { return a + x.n; }, 0), e = E();
    $("bgday").textContent = "День " + (day() + 1) + " · в Сумке " + tot + " " + pl(tot, "предмет", "предмета", "предметов");
    $("bgrs").textContent = e.road ? "В пути: заодно бросок сбора трав" : "Травы постареют на день";
    var lose = restLose(); $("bglose").textContent = lose ? "За отдых " + lose.charAt(0).toLowerCase() + lose.slice(1) : ""; $("bglose").hidden = !lose;
    seg($("bgsec"), ["a", 0, 1, 2, 3, 4, 5], BF.s, function (v) { return v === "a" ? "все" : CRAFT_SECT[v]; });
    seg($("bgfr"), ["a", "0", "1", "k"], BF.f, function (v) { return { a: "все", "0": "свежие", "1": "вялые", k: "катализаторы" }[v]; });
    $("bgtiles").innerHTML = L.length ? L.map(tile).join("") :
      '<p class="bg-empty">' + (all.length ? "Под фильтр ничего не подходит." : "Сумка пуста. Травы собирают в Окрестностях.") + "</p>";
    $("bgnote").textContent = BNOTE;
    if (BGU) sheetBody();
  }
  function sheetBody() {
    var s = C.stOf(BGU);
    if (!s) { closeSheet(); return; }
    var g = craftIngBy(s.nm), f = fr(s), eq = SV().eq || {}, cf = C.catKn(s.nm), herb = g && g.cat === "Т", part = g && g.cat === "С", nx = nextTxt(s);
    var dryWhy = s.dry ? "Уже сушёная." : f === 2 ? "Испорченную не сушат." : f < 0 ? "Сушить незачем: трава не портится." : !eq.rack ? "Нужна сушильная рама: «Настройки» → «Оборудование и бонусы»." : "";
    var canDry = herb && !s.dry && f >= 0 && f !== 2, canSalt = part && s.salt == null && f !== 2;
    $("bgh").textContent = s.nm;
    var h = (g || C.catImg(s.nm) ? '<span class="bg-pic">' + (g ? C.igImg(g) : C.catImg(s.nm)) + "</span>" : "") + '<dl class="bg-d"><dt>Количество</dt><dd>' + s.n + (g && g.p ? " · " + C.fmt(g.p) + " зм за штуку" : "") + "</dd>";
    if (g) h += "<dt>Ход</dt><dd>" + (C.kP(g.n) ? "сектор «" + CRAFT_SECT[g.s] + "», <span class=\"nw\">шаг " + g.k + "</span>" : "свойство неизвестно — бросьте в котёл") + " · " + (herb ? "трава" : g.cat === "М" ? "минерал" : "часть существа") + "</dd>";
    h += "<dt>Свежесть</dt><dd>" + stTxt(s) + (nx ? "<br><small>" + nx + "</small>" : "") + "</dd><dt>Откуда</dt><dd>" + (s.src || "—") + "</dd>";
    if (!g) h += "<dt>Что это</dt><dd>катализатор: кладётся в котёл при разливе своего зелья и тратится при удаче</dd>";
    if (cf.length) h += "<dt>Катализатор</dt><dd>" + cf.map(function (p) { return p.n; }).join(", ") + "</dd>";
    h += "</dl><div class=\"bg-acts\">" +
      (herb ? '<button type="button" class="act" data-bga="dry"' + (canDry && eq.rack ? "" : ' disabled title="' + dryWhy + '"') + ">Засушить</button>" : "") +
      (part ? '<button type="button" class="act" data-bga="salt"' + (canSalt && eq.salt ? "" : " disabled") + ">Засолить</button>" : "") +
      '<button type="button" class="act" data-bga="throw">Выбросить</button></div>';
    if (herb) h += '<p class="note">' + (dryWhy ? dryWhy :
      "Сушка: трава больше не портится, но отборность теряется" + (f === 1 ? "; вялая так и останется вялой." : ".")) + "</p>";
    if (part) h += '<p class="note">' + (s.salt != null ? "Уже засолена: " + (s.salt > 0 ? "ещё " + dn(s.salt) : "срок вышел, дни снова идут") + "." : f === 2 ? "Испорченную не солят." :
      !eq.salt ? "Нужны соль или спирт: «Настройки» → «Оборудование и бонусы»." : "Засолка: часть существа не портится " + dn(CRAFT_SALT_DAYS) + ", один раз.") + "</p>";
    $("bgsb").innerHTML = h;
  }
  function sheetAct(k) {
    var sv = SV(), s = C.stOf(BGU), t = "";
    if (!s) return;
    if (k === "dry") { if (fr(s) < 0) return; s.dry = true; s.sel = false; t = "Засушено: " + s.nm + "."; }
    else if (k === "salt") { s.salt = CRAFT_SALT_DAYS; t = "Засолено: " + s.nm + "."; }
    else if (k === "throw") { sv.inv = sv.inv.filter(function (x) { return x !== s; }); t = "Выброшено: " + s.nm + " ×" + s.n + "."; }
    else return;
    sv.inv = craftMerge(sv.inv, FT());
    // стопка слилась с такой же — карточка переходит на неё
    if (k !== "throw" && !C.stOf(BGU)) sv.inv.forEach(function (x) { if (x.nm === s.nm && !!x.dry === !!s.dry && x.salt === s.salt && x.age === s.age) BGU = x.u; });
    C.save(); C.refresh();
    BNOTE = t;
    if (k === "throw") closeSheet();
    bagRender();
    if (BGU) { $("bglog").textContent = t; var b = $("bgclose"); if (b) b.focus(); }
  }
  function openSheet(u) { BGU = u; $("bglog").textContent = ""; sheetBody(); $("bgveil").hidden = false; $("bgsheet").hidden = false; $("bgclose").focus(); }
  function closeSheet() {
    var u = BGU;
    if ($("bgsheet").hidden) return;
    BGU = ""; $("bgveil").hidden = true; $("bgsheet").hidden = true;
    var t = u && document.querySelector('#kt-bgtiles [data-u="' + u + '"]');
    (t || $("bgback")).focus();
  }
  function bagOpen() {
    if (BOPEN) return;
    if (OPEN) close();
    C.subClose();
    if (BKEY !== SV()) { BKEY = SV(); BF = { s: "a", f: "a" }; BNOTE = ""; }
    BOPEN = true; $("bg").hidden = false; inert(true, "kt-bg"); C.nav();
    bagRender();
    $("bgbody").scrollTop = 0;
    $("bgback").focus();
  }
  function bagClose(to) {
    if (!BOPEN) return;
    closeSheet();
    BOPEN = false; $("bg").hidden = true; inert(false, "kt-bg"); C.nav();
    if (to === "env") open(); else $("bgopen").focus();
  }
  function bagMarkup() {
    return '<section id="kt-bg" hidden aria-labelledby="kt-bgh2"><div class="bk-top env-top"><button type="button" id="kt-bgback">‹ Котёл</button><h2 id="kt-bgh2" tabindex="-1">Сумка</h2></div>' +
      '<div id="kt-bgbody"><div class="bg-head"><p class="bg-day" id="kt-bgday"></p><button type="button" class="bg-rest" id="kt-bgrest" aria-describedby="kt-bglose">Долгий отдых<small id="kt-bgrs"></small></button><p class="bg-lose" id="kt-bglose" hidden></p></div>' +
      '<p class="bg-note" id="kt-bgnote" aria-live="polite"></p>' +
      '<div class="bg-f"><span class="lbl">Сектор</span><span class="seg" id="kt-bgsec" role="group" aria-label="Сектор"></span></div>' +
      '<div class="bg-f"><span class="lbl">Показать</span><span class="seg" id="kt-bgfr" role="group" aria-label="Показать"></span></div>' +
      '<div class="bg-tiles" id="kt-bgtiles"></div>' +
      '<p class="bg-go"><button type="button" class="act" data-bg="env">‹ Окрестности</button><button type="button" class="act" data-bg="pot">К котлу ›</button></p></div>' +
      '<div class="kt-veil" id="kt-bgveil" hidden></div><section class="kt-sheet" id="kt-bgsheet" role="dialog" aria-modal="true" aria-labelledby="kt-bgh" hidden>' +
      '<div class="sh-top"><h2 id="kt-bgh"></h2><button type="button" class="act" id="kt-bgclose">Закрыть</button></div><div id="kt-bgsb"></div><p class="note" id="kt-bglog" aria-live="polite"></p></section></section>';
  }
  function bagBind() {
    $("bgback").onclick = function () { bagClose(); };
    $("bgrest").onclick = longRest;
    $("bgclose").onclick = closeSheet; $("bgveil").onclick = closeSheet;
    $("bg").addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest("button") : null;
      if (!b) return;
      if (b.parentNode === $("bgsec")) { BF.s = b.getAttribute("data-v"); bagRender(); b = $("bgsec").querySelector('[data-v="' + BF.s + '"]'); if (b) b.focus(); return; }
      if (b.parentNode === $("bgfr")) { BF.f = b.getAttribute("data-v"); bagRender(); b = $("bgfr").querySelector('[data-v="' + BF.f + '"]'); if (b) b.focus(); return; }
      if (b.classList.contains("bg-t")) { openSheet(b.getAttribute("data-u")); return; }
      if (b.hasAttribute("data-bga")) { sheetAct(b.getAttribute("data-bga")); return; }
      if (b.hasAttribute("data-bg")) bagClose(b.getAttribute("data-bg"));
    });
    window.addEventListener("keydown", function (ev) {
      if (ev.key !== "Escape" || !BOPEN || !shown()) return;
      ev.stopPropagation(); ev.preventDefault();
      if (BGU) closeSheet(); else bagClose();
    }, true);
  }
  // после долгого отдыха и смены персонажа: открытые экраны перерисовать
  window.craftEnvClose = function () { if (OPEN) close(); if (BOPEN) bagClose(); };
  window.craftEnvRefresh = function () {
    if (!C) return;
    if (BOPEN) bagRender();
    if (OPEN) render();
  };

  // АЛХ-10г: вернулись к котлу из трекера боя — сразу к «Чем кончился бой»
  window.craftEnvResume = function () {
    if (!C || !TRK) return;
    TRK = 0;
    if (E().run && E().run.fight) open();
  };
  window.craftEnvBuild = function () {
    C = window.craftCore;
    var pane = C && C.pane(), bk = document.getElementById("kt-bkopen");
    if (!pane || !bk || $("env")) return;
    bk.insertAdjacentHTML("beforebegin", '<button type="button" class="act kt-envopen" id="kt-envopen" aria-label="Окрестности"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + MAPI + '"/></svg><span class="t">Окрестности</span></button>');
    bk.insertAdjacentHTML("beforebegin", '<button type="button" class="act kt-envopen" id="kt-bgopen" aria-label="Сумка"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + BAGI + '"/></svg><span class="t">Сумка</span></button>');
    pane.insertAdjacentHTML("beforeend", markup() + bagMarkup());
    $("envopen").onclick = open;
    $("envback").onclick = close;
    $("bgopen").onclick = bagOpen;
    $("trroad").onclick = function () { roadSet(true); };
    $("trtown").onclick = function () { townSet(true); };
    bagBind();
    $("env").addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest("button") : null, set = $("trset"), e;
      if (set.open && !set.contains(ev.target)) set.open = false;
      if (!b) return;
      e = E();
      if (b.parentNode === $("envt")) { var tv = b.getAttribute("data-v"); leave(function () { e = E(); e.town = false; e.t = tv; e.pts = null; e.sel = 0; e.run = null; RUN = null; VIEW = "trail"; C.save(); render(); }); return; }
      if (b.parentNode === $("envps")) { e.ps = +b.getAttribute("data-v"); C.save(); render(); return; }
      if (b.parentNode === $("rdt") || b.parentNode === $("rdp")) {
        var w = b.parentNode.id; e[w === "kt-rdt" ? "rt" : "pace"] = b.getAttribute("data-v"); C.save(); render();
        b = $(w.slice(3)).querySelector('[data-v="' + b.getAttribute("data-v") + '"]'); if (b) b.focus(); return;
      }
      if (b.id === "kt-envnew") { leave(function () { e = E(); e.town = false; e.seed = (e.seed || 1) + 1; e.pts = null; e.sel = 0; e.run = null; RUN = null; VIEW = "trail"; set.open = false; C.save(); render(); }); return; }
      if (b.hasAttribute("data-i")) { e.sel = +b.getAttribute("data-i"); VIEW = "place"; C.save(); render(); return; }
      if (E().town && !RUN && mkClick(b)) return;
      if (b.hasAttribute("data-tr")) act(b.getAttribute("data-tr"));
    });
    // Escape: место и итог — на тропу, тропа — к котлу
    window.addEventListener("keydown", function (ev) {
      if (ev.key !== "Escape" || !OPEN || !shown()) return;
      ev.stopPropagation(); ev.preventDefault();
      if ($("trset").open) { $("trset").open = false; return; }
      if (E().town && !RUN && !E().road) { if (MKSEL) { mkPick(MKSEL); focusQ("#kt-trp h3"); } else townSet(false); return; }
      if (VIEW === "place" && !RUN || RUN && RUN.done) home(); else close();
    }, true);
  };
  window.craftEnvDbg = function () {
    return { E: E, RUN: function () { return RUN; }, open: open, close: close, start: start, act: act, view: function () { return RUN ? "run" : E().road ? "road" : VIEW; },
      bagOpen: bagOpen, bagClose: bagClose, openSheet: openSheet, sheetAct: sheetAct, roadSet: roadSet, townSet: townSet, mk: function () { return { M: M(), MKV: MKV, MKSEL: MKSEL, MKQ: MKQ, purse: purse(), hagB: hagB(), stock: stock(), orderable: orderable() }; }, mkClick: mkClick, bf: function () { return { BF: BF, BGU: BGU, BOPEN: BOPEN }; },
      enc: function (nm, n) { if (!RUN) return; RUN.enc = { nm: nm || "Волк", n: n || 2, cr: 0.25, xp: 50, att: "враждебно", scene: "Тест.", dev: ["первый", "второй"], hr: RUN.t, d: 19 }; RUN.done = 0; RUN.act = ""; RUN.fight = 0; RUN.mc = 0; RUN.cut = null; RUN.tb = 0; render(); } };
  };
})();
