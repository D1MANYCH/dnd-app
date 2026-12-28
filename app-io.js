// ============================================================
// app-io.js — Экспорт и импорт: полный бэкап, отдельный персонаж,
// свои заклинания; валидация и нормализация импортируемых данных
// ============================================================

// DATA-2: построение конверта полного бэкапа — общая точка для exportData()
// и снапшотов app-backup.js. userSpells — только пользовательские заклинания
// (не из базы spells.js), как в saveToLocal().
function _buildExportPayload() {
  var baseIds = new Set((typeof SPELLS_BASE !== 'undefined') ? SPELLS_BASE.map(function(s){ return s.id; }) : []);
  var userSpells = (typeof SPELL_DATABASE !== 'undefined' && Array.isArray(SPELL_DATABASE))
    ? SPELL_DATABASE.filter(function(s){ return !baseIds.has(s.id); }) : [];
  return {
    app: "dnd-sheet",
    appVersion: (typeof APP_VERSION !== 'undefined') ? APP_VERSION : "",
    schemaVersion: (typeof SCHEMA_VERSION !== 'undefined') ? SCHEMA_VERSION : 0,
    exportedAt: new Date().toISOString(),
    characters: characters,
    hpHistory: (typeof hpHistory !== 'undefined' && Array.isArray(hpHistory)) ? hpHistory : [],
    userSpells: userSpells,
    booksOff: (typeof booksOff === 'function') ? booksOff().slice() : [],
    packs: (typeof PACKS !== 'undefined' && Array.isArray(PACKS)) ? PACKS : []
  };
}
function exportData() {
// FEAT-1 доработка: полный бэкап — конверт со всеми персонажами И всей
// HP-историей (importData принимает и голый массив, и конверт).
const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(_buildExportPayload()));
const downloadAnchorNode = document.createElement("a");
downloadAnchorNode.setAttribute("href", dataStr);
downloadAnchorNode.setAttribute("download", "dnd_backup_" + localDateStamp() + ".json");
document.body.appendChild(downloadAnchorNode);
downloadAnchorNode.click();
downloadAnchorNode.remove();
if (typeof showToast === 'function') showToast('Копия сохранена в\u00a0«Загрузки»: dnd_backup_' + localDateStamp() + '.json');
}
// BUGFIX-3: валидация импорта
var IMPORT_MAX_BYTES = 10 * 1024 * 1024; // 10 МБ — защита от случайного OOM
function _isValidImportedChar(c) {
  if (!c || typeof c !== 'object') return false;
  // Допускаем как одноклассовых (class:string), так и мультикласс (classes:array)
  // АУД6-2 (D4): класс ещё не выбран (пустая строка) — тоже персонаж
  var hasClass = typeof c.class === 'string' ||
                 (Array.isArray(c.classes) && c.classes.length > 0 &&
                  c.classes.every(function(e){ return e && typeof e.class === 'string' && typeof e.level === 'number'; }));
  var lvl = (typeof c.level === 'number' && c.level >= 1 && c.level <= 20);
  return hasClass && lvl;
}
// AUD-1 (S1, S3, S10): приведение типов импортированного персонажа (после migrateCharacter).
function _importNum(v, def) { v = Number(v); return isFinite(v) ? v : def; }
// АУД6-2 (D5): данные ремесла идут в разметку — из строк и ключей убираем знаки HTML,
// числа Сумки и день приводим. Заметка Книги — свободный текст, её экранирует экран.
function craftClean(o) {
  if (!o || typeof o !== "object" || Array.isArray(o)) return null;
  var str = function(s) { return s.replace(/[<>&"'`\\]/g, "").slice(0, 300); };
  var walk = function(v, key, depth) {
    if (typeof v === "string") return key === "note" ? v.slice(0, 5000) : str(v);
    if (typeof v === "number") return isFinite(v) ? v : 0;
    if (!v || typeof v !== "object") return v;
    if (depth > 8) return null;
    if (Array.isArray(v)) return v.slice(0, 2000).map(function(x) { return walk(x, "", depth + 1); });
    var out = {};
    Object.keys(v).slice(0, 2000).forEach(function(k) {
      if (k === "__proto__" || k === "constructor" || k === "prototype") return;
      out[str(k)] = walk(v[k], k, depth + 1);
    });
    return out;
  };
  var r = walk(o, "", 0), num = function(v, hi) { return Math.max(0, Math.min(hi, Math.round(_importNum(v, 0)))); };
  if (r.day != null) r.day = num(r.day, 1e6);
  if (Array.isArray(r.inv)) r.inv = r.inv.filter(function(it) { return it && typeof it === "object" && typeof it.nm === "string"; }).map(function(it) {
    it.n = num(it.n, 9999);
    if (it.age != null) it.age = num(it.age, 1e6);
    return it;
  });
  return r;
}
function _sanitizeImportedChar(c) {
  ["name", "class", "race", "subclass", "background", "alignment"].forEach(function(k) {
    if (c[k] != null && typeof c[k] !== "string") c[k] = String(c[k]);
    if (typeof c[k] === "string" && c[k].length > 200) c[k] = c[k].slice(0, 200);
  });
  c.avatar = safeImageSrc(c.avatar) || null;
  if (c.customSubclasses !== undefined) c.customSubclasses = customSubclassesClean(c.customSubclasses);  // HB-8
  if (c.customClasses !== undefined) c.customClasses = packClassesClean(c.customClasses).slice(0, PACK_LIMITS.classes);  // ХБП-10в
  if (c.customRaces !== undefined) c.customRaces = packRacesClean(c.customRaces).slice(0, PACK_LIMITS.races);  // ХБП-13в
  if (c.customAbilities !== undefined) c.customAbilities = customAbilitiesClean(c.customAbilities);  // БОЙ-5
  if (c.packs !== undefined) c.packs = _charPacksClean(c.packs);  // ХБП-4
  var obj = function(x) { return x && typeof x === "object"; };
  // АУД4-1 (I4): числа листа, редакция из списка
  var clamp = function(v, def, lo, hi) { v = _importNum(v, def); return Math.max(lo, Math.min(hi, v)); };
  c.edition = String(c.edition) === "2024" ? "2024" : "2014";
  c.exp = clamp(c.exp, 0, 0, 1e9);
  if (obj(c.stats)) ["str", "dex", "con", "int", "wis", "cha"].forEach(function(k) { c.stats[k] = Math.round(clamp(c.stats[k], 10, 1, 30)); });
  if (obj(c.coins)) ["cp", "sp", "ep", "gp", "pp"].forEach(function(k) { c.coins[k] = clamp(c.coins[k], 0, 0, 1e9); });
  if (obj(c.combat)) {
    ["ac", "hpMax", "hpCurrent", "hpTemp", "hpDiceSpent", "init"].forEach(function(k) {
      if (c.combat[k] != null) c.combat[k] = clamp(c.combat[k], 0, -1e6, 1e6);
    });
    if (c.combat.hpMaxManual != null) c.combat.hpMaxManual = clamp(c.combat.hpMaxManual, 0, 0, 1e6);
  }
  // РОСТ-6: облик — объект с числами в пределах, иначе нет облика; известные облики — строки
  if (obj(c.form) && c.form.slug) {
    c.form = { kind: c.form.kind === "poly" ? "poly" : "wild", slug: String(c.form.slug).slice(0, 60), name: String(c.form.name || "").slice(0, 80),
      ac: Math.round(clamp(c.form.ac, 10, 0, 40)), con: Math.round(clamp(c.form.con, 10, 1, 30)),
      hpMax: Math.round(clamp(c.form.hpMax, 0, 0, 1000)), hpCurrent: Math.round(clamp(c.form.hpCurrent, 0, 0, 1000)),
      edition: String(c.form.edition) === "2024" ? "2024" : "2014", startedAt: clamp(c.form.startedAt, 0, 0, 1e15),
      durationH: Math.round(clamp(c.form.durationH, 0, 0, 24)) };
    if (c.form.hpCurrent > c.form.hpMax) c.form.hpCurrent = c.form.hpMax;
  } else c.form = null;
  c.formsKnown = Array.isArray(c.formsKnown) ? c.formsKnown.filter(function(s) { return typeof s === "string"; }).slice(0, 8) : [];
  if (Array.isArray(c.companions)) c.companions = c.companions.filter(obj).map(function(m) {
    m.ac = _importNum(m.ac, 10); m.hpCurrent = _importNum(m.hpCurrent, 0); m.hpMax = _importNum(m.hpMax, 0);
    return m;
  });
  if (Array.isArray(c.journal)) c.journal = c.journal.filter(obj).map(function(j, i) {
    j.id = _importNum(j.id, Date.now() + i); j.level = _importNum(j.level, 1);
    return j;
  });
  if (obj(c.inventory)) Object.keys(c.inventory).forEach(function(cat) {
    if (!Array.isArray(c.inventory[cat])) return;
    c.inventory[cat] = c.inventory[cat].filter(obj);
    c.inventory[cat].forEach(function(it) { if (it.qty != null) it.qty = _importNum(it.qty, 1); });
  });
  if (c.spells && Array.isArray(c.spells.mySpells)) c.spells.mySpells = c.spells.mySpells.filter(obj).map(function(s) {
    if (s.source != null && typeof s.source !== "string") s.source = "PH14";
    return s;
  });
  if (c.craft != null) c.craft = craftClean(c.craft);  // АУД6-2 (D5)
  // РОСТ-3: «Мои броски» — строки, длины, валидная формула
  if (c.savedRolls != null && typeof _savedRollsClean === "function") c.savedRolls = _savedRollsClean(c.savedRolls);
  // РД-8: быстрый доступ — только ссылки {kind, ref}, без дублей
  if (c.quickSlots != null && typeof quickSlotsClean === "function") c.quickSlots = quickSlotsClean(c.quickSlots);
  if (c.notesV2 && Array.isArray(c.notesV2.entries) && typeof _notesSanitizeEntry === "function") {
    c.notesV2.entries = c.notesV2.entries.map(_notesSanitizeEntry).filter(Boolean);
  }
  return c;
}
function _sanitizeHpEntry(h, charId) {
  return { from: _importNum(h.from, 0), to: _importNum(h.to, 0), delta: _importNum(h.delta, 0),
           source: h.source == null ? "" : String(h.source), time: h.time == null ? "" : String(h.time), charId: charId };
}
// HB-7: нормализация импортируемого заклинания. Возвращает пригодную КОПИЮ
// (глубокий клон — чтобы не делить ссылку с mySpells/чужим конвертом) или null.
// Отличие от прежней голой валидации: level вне 0..9 не отбраковывается, а
// клампится (это опечатка автора хомбрю, а не мусор), а отсутствующий/битый
// source чинится на "PH14" — иначе renderSpellSearch падает на .toLowerCase().
function _normalizeImportedSpell(s) {
  if (!s || typeof s !== 'object') return null;
  if (typeof s.name !== 'string' || !s.name) return null;
  if (typeof s.level !== 'number' || !isFinite(s.level)) return null;
  var out;
  try { out = JSON.parse(JSON.stringify(s)); } catch (e) { return null; }
  out.level = Math.max(0, Math.min(9, Math.round(s.level)));
  if (out.source !== "PH14" && out.source !== "PH24") out.source = "PH14";
  return out;
}
// Булев предикат оставлен для совместимости (фильтры прошлых фаз).
function _isValidImportedSpell(s) { return _normalizeImportedSpell(s) !== null; }
// HB-7: хомбрю-заклинания одного персонажа для конверта exportOneCharacter —
// только копии из его mySpells с признаком «своё». Дескриптор hbEffect едет
// вместе с копией, поэтому «Использовать» переживает экспорт-импорт.
function _collectCharUserSpells(char) {
  var out = [], seen = {};
  var list = (char && char.spells && Array.isArray(char.spells.mySpells)) ? char.spells.mySpells : [];
  list.forEach(function(s) {
    if (!s || !s.homebrew || s.pack) return;  // ХБП-4: заклинания пакета едут в packParts
    var key = String(s.id);
    if (seen[key]) return;
    seen[key] = true;
    out.push(s);
  });
  return out;
}
// HB-7: долив хомбрю-заклинаний из конверта в глобальную базу + перепривязка
// ссылок. mySpells везёт копии (каст работает и без базы), но без долива их не
// видно в поиске и нельзя переиспользовать/править. Заклинания клонируются
// (нормализатором), поэтому запись базы не делит ссылку с mySpells персонажа.
// При коллизии id с уже занятой ДРУГОЙ записью — новый id и перепривязка
// mySpells/prepared импортированных персонажей. Возвращает { added, remapped }.
function _ingestImportedUserSpells(rawSpells, targetChars) {
  var res = { added: 0, remapped: 0 };
  if (!Array.isArray(rawSpells) || typeof SPELL_DATABASE === 'undefined' || !Array.isArray(SPELL_DATABASE)) return res;
  var idMap = {};        // oldId -> newId (только при ремапе)
  var addedIds = [];     // финальные id для бэкфилла признака на копиях
  var nextId = Date.now();
  rawSpells.forEach(function(raw) {
    var s = _normalizeImportedSpell(raw);
    if (!s) return;
    s.homebrew = true;
    var oldId = s.id;
    var clash = SPELL_DATABASE.find(function(x) { return x && x.id === oldId; });
    if (clash) {
      // Тот же id уже в базе: если это та же запись (хомбрю с тем же именем) —
      // просто помечаем копию и не дублируем; иначе перевыдаём id.
      if (clash.homebrew && clash.name === s.name) { addedIds.push(oldId); return; }
      while (SPELL_DATABASE.some(function(x){ return x && x.id === nextId; })) nextId++;
      s.id = nextId++;
      if (oldId != null) idMap[oldId] = s.id;
      res.remapped++;
    }
    SPELL_DATABASE.push(s);
    addedIds.push(s.id);
    res.added++;
  });
  if (Object.keys(idMap).length && Array.isArray(targetChars)) {
    targetChars.forEach(function(c) {
      var sp = c && c.spells;
      if (!sp) return;
      if (Array.isArray(sp.mySpells)) sp.mySpells.forEach(function(x) {
        if (x && idMap.hasOwnProperty(x.id)) x.id = idMap[x.id];
      });
      if (Array.isArray(sp.prepared)) sp.prepared = sp.prepared.map(function(pid) {
        return idMap.hasOwnProperty(pid) ? idMap[pid] : pid;
      });
    });
  }
  if (addedIds.length && typeof _backfillHomebrewFlag === 'function' && Array.isArray(targetChars)) {
    _backfillHomebrewFlag(targetChars, new Set(addedIds));
  }
  return res;
}
// SHARE-1: формат конверта одного персонажа. 2 — книжные заклинания mySpells
// едут ссылкой { _ref: id, <поля, отличные от базы> }; без поля format — версия 1.
var CHAR_EXPORT_FORMAT = 2;
var _spellBaseIndex = null;
function _spellBaseById(id) {
  if (typeof SPELLS_BASE === 'undefined') return null;
  if (!_spellBaseIndex) {
    _spellBaseIndex = {};
    SPELLS_BASE.forEach(function(s) { if (s && s.id != null) _spellBaseIndex[String(s.id)] = s; });
  }
  return _spellBaseIndex[String(id)] || null;
}
function _unpackSpell(s) {
  if (!s || typeof s !== 'object' || s._ref == null) return s;
  var base = _spellBaseById(s._ref);
  var stub = Array.isArray(s._unresolved) ? s._unresolved : [];
  if (!base) {
    // АУД4-1 (I3, S8): заклинания нет в локальной базе — ссылка остаётся как есть
    // и уезжает дальше нетронутой; для показа — заглушки, их ключи в _unresolved.
    if (Array.isArray(s._unresolved)) return s;
    var raw = JSON.parse(JSON.stringify(s)), added = [];
    if (typeof raw.name !== "string" || !raw.name) { raw.name = "Неизвестное заклинание #" + s._ref; added.push("name"); }
    if (typeof raw.level !== "number") { raw.level = 0; added.push("level"); }
    if (raw.id == null) raw.id = s._ref;
    raw._unresolved = added;
    return raw;
  }
  var out = JSON.parse(JSON.stringify(base));
  Object.keys(s).forEach(function(k) {
    if (k === "_ref" || k === "_unresolved" || k === "__proto__" || stub.indexOf(k) !== -1) return;
    out[k] = s[k];
  });
  return out;
}
function _countUnresolvedSpells(chars) {
  var n = 0;
  (chars || []).forEach(function(c) {
    var my = c && c.spells && c.spells.mySpells;
    if (Array.isArray(my)) my.forEach(function(s) { if (s && Array.isArray(s._unresolved)) n++; });
  });
  return n;
}
function _unresolvedNote(chars) {
  var n = _countUnresolvedSpells(chars);
  return n ? " · заклинаний нет в\u00a0этой версии: " + n + " (сохранены как есть, обновите приложение)" : "";
}
// АУД4-1 (I8): файл из более новой версии — её шаги миграции здесь не пройдут.
function _importTooNew(parsed, list) {
  var sv = (typeof SCHEMA_VERSION !== 'undefined') ? SCHEMA_VERSION : Infinity;
  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) &&
      (Number(parsed.format) > CHAR_EXPORT_FORMAT || Number(parsed.schemaVersion) > sv)) return true;
  return (list || []).some(function(c) { return c && Number(c.schemaVersion) > sv; });
}
var IMPORT_TOO_NEW_MSG = "Файл из\u00a0более новой версии приложения — обновите приложение и\u00a0повторите импорт";
// Своё заклинание, неизвестный id или копия, которую ссылка не восстановит
// байт в байт (нет ключа базы, другой порядок ключей), — едет полным объектом.
function _packSpell(s) {
  if (!s || typeof s !== 'object' || s.homebrew || s._ref != null) return s;
  var base = _spellBaseById(s.id);
  if (!base) return s;
  var out = { _ref: s.id };
  Object.keys(s).forEach(function(k) {
    if (k !== "id" && JSON.stringify(s[k]) !== JSON.stringify(base[k])) out[k] = s[k];
  });
  return JSON.stringify(_unpackSpell(out)) === JSON.stringify(s) ? out : s;
}
// Копия для экспорта — живой персонаж не меняется.
function _packCharForExport(char) {
  var list = char && char.spells && char.spells.mySpells;
  if (!Array.isArray(list)) return char;
  var out = Object.assign({}, char);
  out.spells = Object.assign({}, char.spells, { mySpells: list.map(_packSpell) });
  return out;
}
function _unpackCharSpells(c) {
  var sp = c && typeof c === 'object' && c.spells;
  if (!sp || !Array.isArray(sp.mySpells)) return;
  sp.mySpells = sp.mySpells.map(_unpackSpell);
}
// Конверт одного персонажа: он сам, срез его истории ХП, его свои заклинания.
function _buildCharEnvelope(char) {
  var charHp = (typeof hpHistory !== 'undefined' && Array.isArray(hpHistory))
    ? hpHistory.filter(function(h) { return h && h.charId === char.id; })
    : [];
  return JSON.stringify({
    app: "dnd-sheet",
    format: CHAR_EXPORT_FORMAT,
    appVersion: (typeof APP_VERSION !== 'undefined') ? APP_VERSION : "",
    schemaVersion: (typeof SCHEMA_VERSION !== 'undefined') ? SCHEMA_VERSION : (char.schemaVersion || 0),
    exportedAt: new Date().toISOString(),
    packParts: _charPackParts(char),
    characters: [_packCharForExport(char)],
    hpHistory: charHp,
    userSpells: _collectCharUserSpells(char)
  });
}
// Конверт нескольких персонажей (выгрузка выбранных) — тот же формат, что у одного.
function _buildCharsEnvelope(list) {
  var ids = {}, spells = [], seen = {};
  list.forEach(function(c) {
    ids[c.id] = true;
    _collectCharUserSpells(c).forEach(function(s) {
      var key = String(s.id);
      if (seen[key]) return;
      seen[key] = true;
      spells.push(s);
    });
  });
  var hp = (typeof hpHistory !== 'undefined' && Array.isArray(hpHistory))
    ? hpHistory.filter(function(h) { return h && ids[h.charId]; })
    : [];
  return JSON.stringify({
    app: "dnd-sheet",
    format: CHAR_EXPORT_FORMAT,
    appVersion: (typeof APP_VERSION !== 'undefined') ? APP_VERSION : "",
    schemaVersion: (typeof SCHEMA_VERSION !== 'undefined') ? SCHEMA_VERSION : 0,
    exportedAt: new Date().toISOString(),
    packParts: _mergePackParts(list.map(_charPackParts)),
    characters: list.map(_packCharForExport),
    hpHistory: hp,
    userSpells: spells
  }, null, 2);
}
function _charExportFileName(char) {
  return (char.name || "персонаж").replace(/[^a-zA-Zа-яА-Я0-9]/g, "_") + ".json";
}
function _downloadText(text, name) {
  var a = document.createElement("a");
  var url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
}
// Файл, который браузер согласен отдать в системное «Поделиться»; иначе null.
function _shareableFile(text, name) {
  if (typeof navigator === 'undefined' || typeof navigator.canShare !== "function" || typeof File !== "function") return null;
  var types = ["application/json", "text/plain"];
  for (var i = 0; i < types.length; i++) {
    try {
      var f = new File([text], name, { type: types[i] });
      if (navigator.canShare({ files: [f] })) return f;
    } catch (e) {}
  }
  return null;
}
function shareOneCharacter(id, event) {
  if (event) event.stopPropagation();
  var char = characters.find(function(c) { return c.id === id; });
  if (!char) return;
  var text = _buildCharEnvelope(char), name = _charExportFileName(char);
  var file = _shareableFile(text, name);
  if (!file) {
    _downloadText(text, name);
    showToast("«Поделиться» здесь недоступно — файл скачан", "info");
    return;
  }
  navigator.share({ files: [file], title: char.name || "Персонаж" }).catch(function(err) {
    if (err && err.name === "AbortError") return;
    _downloadText(text, name);
    showToast("Отправить не\u00a0удалось — файл скачан", "info");
  });
}
function copyCharToClipboard() {
  var char = getCurrentChar() || (typeof getLastCharacter === "function" ? getLastCharacter() : null);
  if (!char) { showToast("Нет персонажа для\u00a0копирования", "error"); return; }
  if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
    showToast("Браузер не\u00a0даёт писать в\u00a0буфер обмена — используйте экспорт", "error");
    return;
  }
  var text = _buildCharEnvelope(char);
  navigator.clipboard.writeText(text).then(function() {
    showToast("«" + (char.name || "Без\u00a0имени") + "» скопирован · " + Math.max(1, Math.round(text.length / 1024)) +
              " КБ. На\u00a0другом устройстве: «Данные» → «Вставить из\u00a0буфера»", "success");
  }, function() { showToast("Не\u00a0удалось скопировать в\u00a0буфер обмена", "error"); });
}
function pasteCharFromClipboard() {
  if (!navigator.clipboard || typeof navigator.clipboard.readText !== "function") {
    showToast("Браузер не\u00a0даёт читать буфер обмена — используйте «Импорт персонажа»", "error");
    return;
  }
  navigator.clipboard.readText().then(function(text) {
    if (!text || !text.trim()) { showToast("Буфер обмена пуст", "info"); return; }
    if (text.length > IMPORT_MAX_BYTES) {
      showToast("В\u00a0буфере слишком много данных (макс. " + Math.round(IMPORT_MAX_BYTES/1024/1024) + " МБ)", "error");
      return;
    }
    _importOneCharText(text);
  }, function() { showToast("Нет доступа к\u00a0буферу обмена", "error"); });
}
// FEAT-1: схема-толерантный разбор импорта. Принимает голый массив
// [char,...] (полные бэкапы из exportData) либо обёртку
// { characters:[...], spells?:[...] } (из exportOneCharacter). Иначе null.
// SHARE-1: ссылки _ref в mySpells разворачиваются здесь, до миграции.
function _extractCharsFromImport(parsed) {
  var list = null;
  if (Array.isArray(parsed)) list = parsed;
  else if (parsed && typeof parsed === 'object' && Array.isArray(parsed.characters)) list = parsed.characters;
  if (list) list.forEach(_unpackCharSpells);
  return list;
}
// DATA-2: применение полного бэкапа (конверт exportData / снапшот app-backup.js).
// Заменяет персонажей, HP-историю и пользовательские заклинания. Конверты без
// userSpells (бэкапы до v3.25) текущие заклинания не трогают.
// АУД4-1 (I2): возвращает число персонажей, на которых миграция упала (они пропущены);
// если не прошёл ни один — текущие данные не трогаются.
var _restoreSaved = true; // АУД6-2 (D3, D8): попало ли последнее восстановление на диск
var RESTORE_UNSAVED_MSG = "Данные показаны, но\u00a0не\u00a0сохранены — после перезагрузки пропадут. Освободите место и\u00a0повторите";
// Книги, свои заклинания и пакеты из копии
function _applyRestoreLibs(imported) {
  if (imported && Array.isArray(imported.booksOff) && typeof setBooksOff === "function") {
    setBooksOff(imported.booksOff.filter(function(b) { return typeof b === "string"; }));
  }
  if (imported && Array.isArray(imported.userSpells)) {
    // HB-7: через нормализатор — кламп level и фикс source прямо при загрузке.
    var validSpells = imported.userSpells.map(_normalizeImportedSpell).filter(Boolean);
    validSpells.forEach(function(s) { s.homebrew = true; }); // HB-1: тот же бэкфилл, что и в onload
    SPELL_DATABASE = ((typeof SPELLS_BASE !== 'undefined') ? SPELLS_BASE.slice() : []).concat(validSpells);
    _backfillHomebrewFlag(characters, new Set(validSpells.map(function(s) { return s && s.id; })));
  }
  if (imported && Array.isArray(imported.packs) && typeof savePacks === "function") {
    _packsBroken = false;
    var packRes = savePacks(_packsClean(imported.packs));
    if (!packRes.ok) showToast(packRes.error, "warn");
  }
}
// АУД6-2 (D9): копия без персонажей, но со своими заклинаниями или пакетами
function _isLibsOnlyBackup(p, chars) {
  return !!p && !Array.isArray(p) && Array.isArray(chars) && !chars.length &&
    ((Array.isArray(p.userSpells) && p.userSpells.length > 0) || (Array.isArray(p.packs) && p.packs.length > 0));
}
function _confirmLibsRestore(p, reason) {
  if (_saveBlocked) { showToast("Сохранение отключено — перезагрузите страницу и\u00a0повторите", "error"); return; }
  showConfirmModal("Восстановление копии",
    "В\u00a0копии нет персонажей — только свои заклинания и\u00a0пакеты. Заменить ими текущие? Персонажи не\u00a0изменятся.",
    function() {
      try { createBackupSnapshot(reason).catch(function() {}); } catch (e) { window.__catchLog && window.__catchLog("import:libs-backup", e); }
      _applyRestoreLibs(p);
      if (saveToLocal() === false) { showToast(RESTORE_UNSAVED_MSG, "error"); return; }
      showToast("Восстановлены заклинания и\u00a0пакеты", "success");
    }, "Заменить", { icon: "archive" });
}
function _applyFullRestore(imported, validChars) {
  var failed = 0, migrated = [];
  validChars.forEach(function(c) {
    try { migrated.push(_sanitizeImportedChar(migrateCharacter(c))); }
    catch (e) { failed++; window.__catchLog && window.__catchLog("import:char " + (c && c.id), e); }
  });
  if (!migrated.length) return failed;
  _unblockAfterRestore();
  // AUD-1 (S4): id — положительное уникальное число, иначе новый; история идёт за ним.
  var _ids = {}, _nextId = Date.now();
  characters = migrated.map(function(c) {
    var oldId = c.id, n = Number(oldId);
    if (!(isFinite(n) && n > 0) || _ids.hasOwnProperty(n)) {
      while (_ids.hasOwnProperty(_nextId)) _nextId++;
      n = _nextId++;
    }
    c.id = n;
    _ids[n] = true;
    if (!_ids.hasOwnProperty("old:" + oldId)) _ids["old:" + oldId] = n;
    return c;
  });
  // FEAT-1 доработка: «Заменить всё» сохраняет id персонажей, поэтому
  // HP-историю из конверта восстанавливаем как есть (только для импортируемых).
  if (imported && Array.isArray(imported.hpHistory)) {
    hpHistory = imported.hpHistory.filter(function(h){ return h && typeof h === "object" && _ids.hasOwnProperty("old:" + h.charId); })
      .map(function(h){ return _sanitizeHpEntry(h, _ids["old:" + h.charId]); }).slice(0, 300);
  } else {
    hpHistory = []; // АУД4-1 (I5): старая история не должна висеть на новых персонажах
  }
  _applyRestoreLibs(imported);
  _restoreSaved = saveToLocal() !== false;
  renderCharacterList();
  return failed;
}
// E24-14: после импорта — тост, если подкласс не из редакции персонажа. 2024-таблицы
// ленивые: сначала догружаем data-2024.js, иначе edData('2024') даст зеркало 2014.
function _warnEditionMix(chars) {
  function run() {
    var bad = chars.filter(function(c) { return charEditionMismatch(c).length > 0; });
    if (!bad.length) return;
    showToast("Подкласс не\u00a0из редакции персонажа: " + bad.map(function(c) {
      return "«" + (c.name || "без\u00a0имени") + "» (" + charEditionMismatch(c).map(function(p) { return p.sub; }).join(", ") + ")";
    }).join("; ") + " — проверьте лист", "warn");
  }
  var need24 = chars.some(function(c) { return c && c.edition === "2024"; });
  if (need24 && !EDITION_DATA["2024"] && typeof window.ensureEdition2024 === "function") {
    window.ensureEdition2024().then(run, function() {});
  } else {
    run();
  }
}

function importData(input) {
const file = input?.files?.[0];
if (!file) return;
if (file.size > IMPORT_MAX_BYTES) {
  showToast("Файл слишком большой (макс. " + Math.round(IMPORT_MAX_BYTES/1024/1024) + " МБ)", "error");
  input.value = "";
  return;
}
const reader = new FileReader();
reader.onload = function(e) {
let imported;
try {
  imported = JSON.parse(e.target.result);
} catch (err) {
  showToast("Файл повреждён или\u00a0это не\u00a0JSON", "error");
  input.value = "";
  return;
}
if (imported && imported.format === PACK_FORMAT) { input.value = ""; _importPackParsed(imported); return; }
var foreign = _foreignKind(imported);
if (foreign) { input.value = ""; _importForeign(imported, foreign); return; }
var importedChars = _extractCharsFromImport(imported);
if (!importedChars) {
  showToast("Неверный формат: ожидался массив или\u00a0{ characters: [...] }", "error");
  input.value = "";
  return;
}
if (_importTooNew(imported, importedChars)) {
  showToast(IMPORT_TOO_NEW_MSG, "error");
  input.value = "";
  return;
}
var valid = importedChars.filter(_isValidImportedChar);
var skipped = importedChars.length - valid.length;
if (_isLibsOnlyBackup(imported, importedChars)) { input.value = ""; _confirmLibsRestore(imported, "pre-import"); return; }
if (valid.length === 0) {
  showToast("В\u00a0файле нет валидных персонажей", "error");
  input.value = "";
  return;
}
if (_saveBlocked === "tab") {
  showToast("Данные изменены в\u00a0другой вкладке — перезагрузите страницу и\u00a0повторите", "error");
  input.value = "";
  return;
}
var msg = "Загрузить " + valid.length + " персонаж(а/ей)? Все текущие будут заменены.";
if (skipped > 0) msg += " Пропущено повреждённых: " + skipped + ".";
showConfirmModal("Импорт персонажей", msg, function() {
  // DATA-2: страховочный снапшот текущего состояния перед заменой всего.
  // Конверт строится синхронно внутри вызова — фиксирует состояние ДО замены.
  if (typeof createBackupSnapshot === "function") {
    try { createBackupSnapshot("pre-import").catch(function(){}); }
    catch(e) { window.__catchLog && window.__catchLog('core:pre-import-backup', e); }
  }
  var failed = _applyFullRestore(imported, valid);
  if (failed === valid.length) { showToast("Ни\u00a0один персонаж не\u00a0прочитан — текущие данные не\u00a0тронуты", "error"); return; }
  skipped += failed;
  if (!_restoreSaved) { showToast(RESTORE_UNSAVED_MSG, "error"); return; }
  showToast("Загружено: " + characters.length + (skipped > 0 ? " (пропущено " + skipped + ")" : "") +
            _unresolvedNote(characters), "success");
  _warnEditionMix(characters);
}, "Заменить всё", { icon: "import" });
input.value = "";
};
reader.onerror = function() { showToast("Файл не\u00a0прочитан — выберите его ещё раз", "error"); input.value = ""; };
reader.readAsText(file);
}
// FEAT-1: не разрушающий импорт персонажа(ей). Добавляет в текущий список,
// не затрагивая существующих. Свежие id (защита от коллизий) + миграция схемы.
function importOneCharacter(input) {
const file = input?.files?.[0];
if (!file) return;
if (file.size > IMPORT_MAX_BYTES) {
  showToast("Файл слишком большой (макс. " + Math.round(IMPORT_MAX_BYTES/1024/1024) + " МБ)", "error");
  input.value = "";
  return;
}
const reader = new FileReader();
reader.onload = function(e) {
input.value = "";
_importOneCharText(e.target.result);
};
reader.onerror = function() { showToast("Файл не\u00a0прочитан — выберите его ещё раз", "error"); input.value = ""; };
reader.readAsText(file);
}
// SHARE-1: общий разбор для файла и буфера обмена.
function _importOneCharText(text) {
let parsed;
try {
  parsed = JSON.parse(text);
} catch (err) {
  showToast("Файл повреждён или\u00a0это не\u00a0JSON", "error");
  return;
}
if (parsed && parsed.format === PACK_FORMAT) { _importPackParsed(parsed); return; }
var foreign = _foreignKind(parsed);
if (foreign) { _importForeign(parsed, foreign); return; }
_importOneCharParsed(parsed);
}
// ИМП-1, ИМП-2: чужие форматы — "lss" (Long Story Short), "foundry" (dnd5e), "other" (узнан, но не подходит)
function _foreignKind(p) {
  if (!p || typeof p !== "object" || Array.isArray(p) || Array.isArray(p.characters)) return "";
  if (p.jsonType === "character" && (p.data || p.info)) return "lss";
  var s = p.system || p.data;
  if (typeof p.type !== "string" || !s || typeof s !== "object" || !Array.isArray(p.items)) return "";
  var st = p._stats || {}, fl = (p.flags && p.flags.exportSource) || {};
  var sys = st.systemId || fl.system || "";
  return p.type === "character" && (!sys || sys === "dnd5e") && s.abilities && s.abilities.str ? "foundry" : "other";
}
function _importForeign(parsed, kind) {
  if (kind === "other") { showToast("Это файл Foundry, но\u00a0не\u00a0персонаж игрока D&D\u00a05e", "error"); return; }
  showToast("Читаю файл…", "info");
  window.ensureImport().then(function() {
    return impRead(parsed, kind).edition === "2024" ? window.ensureEdition2024() : null;
  }).then(function() {
    var res = importForeignChar(parsed, kind), more = res.check.length - 3;
    var text = res.moved.join(" · ") + "\n\nПроверьте вручную:\n" + res.check.slice(0, 3).map(function(s) { return "— " + (s.length > 80 ? s.slice(0, 79) + "…" : s); }).join("\n") +
      (more > 0 ? "\n…и\u00a0ещё " + more : "") + "\n\nВесь список будет в\u00a0«Записях». Текущие персонажи не\u00a0изменятся.";
    _importOneCharParsed({ characters: [res.char] }, { title: "«" + res.char.name + "» из\u00a0" + res.from, text: text });
  }).catch(function(e) {
    window.__catchLog && window.__catchLog("import:foreign", e);
    showToast("Файл не\u00a0прочитан: формат отличается или\u00a0данные не\u00a0загрузились", "error");
  });
}
function _importOneCharParsed(parsed, ask) {
var importedChars = _extractCharsFromImport(parsed);
if (!importedChars) {
  showToast("Неверный формат: ожидался массив или\u00a0{ characters: [...] }", "error");
  return;
}
if (_importTooNew(parsed, importedChars)) { showToast(IMPORT_TOO_NEW_MSG, "error"); return; }
var valid = importedChars.filter(_isValidImportedChar);
var skipped = importedChars.length - valid.length;
if (valid.length === 0) {
  showToast("В\u00a0файле нет валидных персонажей", "error");
  return;
}
if (_saveBlocked) {
  showToast(_saveBlocked === "load"
    ? "Сохранение отключено после сбоя загрузки — сначала восстановите полную копию"
    : "Данные изменены в\u00a0другой вкладке — перезагрузите страницу и\u00a0повторите", "error");
  return;
}
var msg = valid.length === 1
  ? "Добавить персонажа «" + (valid[0].name || "без\u00a0имени") + "» в\u00a0список? Текущие не\u00a0будут затронуты."
  : "Добавить " + valid.length + " персонаж(а/ей) в\u00a0список? Текущие не\u00a0будут затронуты.";
if (skipped > 0) msg += " Пропущено повреждённых: " + skipped + ".";
showConfirmModal(ask ? ask.title : "Импорт персонажа", ask ? ask.text : msg, function() {
  var nextId = Date.now();
  var idMap = {};
  var addedChars = [];
  var failed = 0;
  valid.forEach(function(c) {
    var oldId = c.id, nc;
    try { nc = _sanitizeImportedChar(migrateCharacter(JSON.parse(JSON.stringify(c)))); }
    catch (e) { failed++; window.__catchLog && window.__catchLog("import:char " + oldId, e); return; }
    while (characters.some(function(x) { return x.id === nextId; })) nextId++;
    nc.id = nextId++;
    nc.updatedAt = Date.now();
    idMap[oldId] = nc.id;
    characters.push(nc);
    addedChars.push(nc);
  });
  if (!addedChars.length) { showToast("Персонаж не\u00a0прочитан — файл повреждён", "error"); return; }
  skipped += failed;
  // FEAT-1 доработка: восстановить HP-историю импортированных персонажей,
  // перепривязав записи на новые id (защита от коллизий не ломает связь).
  var addedHp = 0;
  if (parsed && Array.isArray(parsed.hpHistory)) {
    parsed.hpHistory.forEach(function(h) {
      if (!h || typeof h !== 'object') return;
      var mapped = idMap.hasOwnProperty(h.charId) ? idMap[h.charId] : null;
      if (mapped == null && valid.length === 1) mapped = idMap[valid[0].id];
      if (mapped == null) return;
      hpHistory.push(_sanitizeHpEntry(h, mapped));
      addedHp++;
    });
    if (addedHp && hpHistory.length > 300) hpHistory = hpHistory.slice(0, 300);
  }
  // HB-7: долить хомбрю-заклинания в глобальную базу. Конверт HB-7+ несёт
  // userSpells; для файлов до HB-7 (поля нет) собираем хомбрю из mySpells
  // импортированных — тогда «Использовать» и поиск работают и для старых экспортов.
  var rawUserSpells = (parsed && Array.isArray(parsed.userSpells)) ? parsed.userSpells : null;
  if (!rawUserSpells) {
    var harvested = [], seenSp = {};
    addedChars.forEach(function(c) {
      _collectCharUserSpells(c).forEach(function(s) {
        var key = String(s.id);
        if (!seenSp[key]) { seenSp[key] = true; harvested.push(s); }
      });
    });
    rawUserSpells = harvested;
  }
  var addedSpells = _ingestImportedUserSpells(rawUserSpells, addedChars).added;
  var packNote = _importCharPackParts(parsed, addedChars);  // ХБП-4: может открыть «Добавить пакет?»
  var savedOk = saveToLocal() !== false;
  renderCharacterList();
  if (!savedOk) { showToast(RESTORE_UNSAVED_MSG, "error"); return; }
  showToast("Добавлено: " + addedChars.length + (skipped > 0 ? " (пропущено " + skipped + ")" : "") +
            (addedHp ? " · HP-история: " + addedHp : "") +
            (addedSpells ? " · свои заклинания: " + addedSpells : "") + _unresolvedNote(addedChars) + packNote, "success");
  _warnEditionMix(addedChars);
}, "Импортировать", { danger: false, icon: "import" });
}
// SHARE-2: файл из «Поделиться» (share_target, sw.js кладёт его в кеш и
// открывает ?share=1) и двойной клик по .json на ПК (file_handlers + launchQueue).
function _consumeLaunchFiles() {
  if (/[?&]share=1/.test(location.search || "")) {
    try {
      var rest = location.search.replace(/([?&])share=1&?/, "$1").replace(/[?&]$/, "");
      history.replaceState(history.state, "", location.pathname + rest + location.hash);
    } catch (e) {}
    if (window.caches) {
      caches.open("dnd-share-inbox").then(function(cache) {
        return cache.match("./share-inbox").then(function(resp) {
          if (!resp) { showToast("Файл не\u00a0получен — попробуйте «Импорт персонажа»", "error"); return; }
          return resp.text().then(function(text) {
            _importLaunchText(text);
            cache.delete("./share-inbox");
          });
        });
      }).catch(function() { showToast("Файл не\u00a0получен — попробуйте «Импорт персонажа»", "error"); });
    } else {
      showToast("Файл не\u00a0получен — попробуйте «Импорт персонажа»", "error");
    }
  }
  if (window.launchQueue && typeof window.launchQueue.setConsumer === "function") {
    window.launchQueue.setConsumer(function(params) {
      if (!params || !params.files || !params.files.length) return;
      params.files[0].getFile().then(function(file) {
        if (file.size > IMPORT_MAX_BYTES) {
          showToast("Файл слишком большой (макс. " + Math.round(IMPORT_MAX_BYTES/1024/1024) + " МБ)", "error");
          return;
        }
        return file.text().then(_importLaunchText);
      }).catch(function() { showToast("Файл не\u00a0прочитан — выберите его ещё раз", "error"); });
    });
  }
}
function _importLaunchText(text) {
  if (!text || text.length > IMPORT_MAX_BYTES) {
    showToast(text ? "Файл слишком большой (макс. " + Math.round(IMPORT_MAX_BYTES/1024/1024) + " МБ)" : "Файл пуст", "error");
    return;
  }
  _importOneCharText(text);
}
function exportSpells() {
const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(SPELL_DATABASE));
const downloadAnchorNode = document.createElement("a");
downloadAnchorNode.setAttribute("href", dataStr);
downloadAnchorNode.setAttribute("download", "dnd_spells_" + localDateStamp() + ".json");
document.body.appendChild(downloadAnchorNode);
downloadAnchorNode.click();
downloadAnchorNode.remove();
}
function importSpells(input) {
const file = input?.files?.[0];
if (!file) return;
if (file.size > IMPORT_MAX_BYTES) {
  showToast("Файл слишком большой (макс. " + Math.round(IMPORT_MAX_BYTES/1024/1024) + " МБ)", "error");
  input.value = "";
  return;
}
const reader = new FileReader();
reader.onload = function(e) {
let imported;
try {
  imported = JSON.parse(e.target.result);
} catch (err) {
  showToast("Файл повреждён или\u00a0это не\u00a0JSON", "error");
  input.value = "";
  return;
}
if (!Array.isArray(imported)) {
  showToast("Неверный формат: ожидался массив заклинаний", "error");
  input.value = "";
  return;
}
var validSpells = imported.map(_normalizeImportedSpell).filter(Boolean);
var skippedSpells = imported.length - validSpells.length;
if (validSpells.length === 0) {
  showToast("В\u00a0файле нет валидных заклинаний", "error");
  input.value = "";
  return;
}
// HB-7: больше НЕ затираем базу 719 книжных — доливаем только своё (id не из
// SPELLS_BASE), дедуп по id внутри файла. Файл exportSpells содержит всю базу;
// после фильтра остаётся только пользовательская дельта.
var baseIds = new Set((typeof SPELLS_BASE !== 'undefined') ? SPELLS_BASE.map(function(s){ return s.id; }) : []);
var seenSp = {}, mergeable = [];
validSpells.forEach(function(s) {
  if (baseIds.has(s.id)) return;                 // книжное — уже в базе
  var key = String(s.id);
  if (seenSp[key]) return;                        // дубль внутри файла
  seenSp[key] = true;
  s.homebrew = true;
  mergeable.push(s);
});
if (mergeable.length === 0) {
  showToast("В\u00a0файле только книжные заклинания — добавлять нечего" +
            (skippedSpells > 0 ? " (пропущено " + skippedSpells + ")" : ""), "info");
  input.value = "";
  return;
}
var msgSp = "Добавить " + mergeable.length + " своих заклинаний к\u00a0базе? Книжные не\u00a0затрагиваются.";
if (skippedSpells > 0) msgSp += " Пропущено повреждённых: " + skippedSpells + ".";
showConfirmModal("Импорт заклинаний", msgSp, function() {
  var base = (typeof SPELLS_BASE !== 'undefined') ? SPELLS_BASE.slice() : [];
  // Уже сидящее в базе своё (по id) заменяем свежей версией из файла;
  // остальное пользовательское сохраняем.
  var mergeIds = new Set(mergeable.map(function(s){ return s.id; }));
  var existingUser = SPELL_DATABASE.filter(function(s){ return s && !baseIds.has(s.id) && !mergeIds.has(s.id); });
  SPELL_DATABASE = base.concat(existingUser, mergeable);
  _backfillHomebrewFlag(characters, mergeIds);
  saveToLocal();
  showToast("Добавлено: " + mergeable.length + (skippedSpells > 0 ? " (пропущено " + skippedSpells + ")" : ""), "success");
}, "Импортировать", { danger: false, icon: "import" });
input.value = "";
};
reader.onerror = function() { showToast("Файл не\u00a0прочитан — выберите его ещё раз", "error"); input.value = ""; };
reader.readAsText(file);
}

/**
 * Выгрузить журнал текущей сессии в .txt — чтобы баг-репорт присылали файлом.
 * Сам файл собирает app-log.js (AppLog.download), здесь только строка «Данных»:
 * проверка, что журнал вообще есть, и понятный тост вместо тихого ничего.
 */
function exportSessionLog() {
  if (typeof AppLog === "undefined" || !AppLog || typeof AppLog.download !== "function") {
    showToast("Журнал сессии недоступен", "error");
    return;
  }
  var n = (typeof AppLog.entries === "function") ? AppLog.entries().length : 0;
  if (!n) {
    showToast("Журнал сессии пуст", "info");
    return;
  }
  AppLog.download();
  showToast("Журнал сессии выгружен: " + n + " записей", "success");
}

// ============================================================
// ХБП-1: хоумбрю-пакеты — формат dnd-sheet-pack v1, хранилище dnd_packs,
// импорт/экспорт файла. Подмешивание в списки выбора — ХБП-2, экран — ХБП-3.
// Неизвестные разделы (classes…) хранятся как есть до своих фаз.
// ============================================================
var PACK_FORMAT = "dnd-sheet-pack";
var PACK_FORMAT_VERSION = 1;
var PACKS_KEY = "dnd_packs";
var PACK_LIMITS = { spells: 300, weapons: 100, subclasses: 50, profs: 200, builds: 30, items: 100, skills: 50, abilities: 100, classes: 10, races: 30, injuries: 50, packChars: 1024 * 1024, totalChars: 3 * 1024 * 1024 };
var PACKS = [];
var _packsBroken = false;

function _packStr(v, max) { return v == null ? "" : String(v).trim().slice(0, max); }
function _packSlug(v) {
  return _packStr(v, 200).toLowerCase().replace(/[^a-z0-9а-яё_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
// Своё оружие пакета — поля как у записи каталога в addWeapon (app-inventory.js).
function customWeaponsClean(list) {
  if (!Array.isArray(list)) return [];
  var seen = {};
  return list.filter(function(w) { return w && typeof w.name === "string" && w.name.trim(); }).map(function(w) {
    var dmg = _packStr(w.damage, 40);
    if (dmg && typeof parseDiceFormula === "function" && !parseDiceFormula(dmg).ok) dmg = "";
    var mb = Math.round(Number(w.magicBonus)) || 0;
    var cost = _packStr(w.cost, 20);
    var weight = Number(w.weight);
    return { name: _packStr(w.name, 80), stat: w.stat === "dex" ? "dex" : "str",
      magicBonus: Math.max(-3, Math.min(3, mb)), damage: dmg, type: _packStr(w.type, 40),
      range: _packStr(w.range, 40), notes: _packStr(w.notes, 500),
      category: w.category === "martial" ? "martial" : "simple", kind: w.kind === "ranged" ? "ranged" : "melee",
      cost: /^\d+\s+(мм|см|зм|эм|пм)$/.test(cost) ? cost : "",
      weight: isFinite(weight) && weight > 0 ? Math.min(weight, 1000) : 0, homebrew: true };
  }).filter(function(w) {
    if (seen[w.name]) return false;
    seen[w.name] = true;
    return true;
  });
}
// ХБП-6б: магпредмет пакета — поля как у записи magic-items.js (charges = максимум зарядов).
var PACK_ITEM_TYPES = ["weapon", "armor", "shield", "potion", "scroll", "ring", "rod", "staff", "wand", "wondrous"];
var PACK_ITEM_RARITIES = ["common", "uncommon", "rare", "very_rare", "legendary", "artifact"];
function packItemsClean(list) {
  if (!Array.isArray(list)) return [];
  var seen = {};
  var bases = (typeof ARMOR_PRESETS !== "undefined") ? ARMOR_PRESETS.map(function(a) { return a.id; }).filter(function(x) { return x !== "none"; }).concat("shield") : null;
  return list.filter(function(it) { return it && typeof it.name === "string" && it.name.trim(); }).map(function(it) {
    var weight = Number(it.weight), ch = Math.round(Number(it.charges)) || 0, acb = Math.round(Number(it.acBonus)) || 0;
    var base = _packStr(it.armorBase, 30);
    if (base && bases && bases.indexOf(base) < 0) base = "";
    var out = { name: _packStr(it.name, 80), type: PACK_ITEM_TYPES.indexOf(it.type) >= 0 ? it.type : "wondrous",
      rarity: PACK_ITEM_RARITIES.indexOf(it.rarity) >= 0 ? it.rarity : "uncommon", attune: !!it.attune,
      weight: isFinite(weight) && weight > 0 ? Math.min(weight, 1000) : 0, desc: _packStr(it.desc, 2000), homebrew: true };
    if (ch > 0) { out.charges = Math.min(ch, 100); out.recharge = it.recharge === "none" ? "none" : "dawn"; }
    if (base) { out.armorBase = base; if (acb > 0) out.acBonus = Math.min(acb, 3); }
    var fx = typeof itemEffectsClean === "function" ? itemEffectsClean(it.effects) : [];
    if (fx.length) out.effects = fx;
    return out;
  }).filter(function(it) {
    if (seen[it.name]) return false;
    seen[it.name] = true;
    return true;
  });
}
// ХБП-7: свой навык пакета — { id, name, stat, desc, passive }; id из имени, если не задан.
function packSkillsClean(list) {
  if (!Array.isArray(list)) return [];
  var ids = {}, names = {};
  return list.filter(function(s) { return s && typeof s.name === "string" && s.name.trim(); }).map(function(s) {
    var name = _packStr(s.name, 60);
    return { id: _packSlug(s.id) || _packSlug(name) || "skill", name: name,
      stat: ["str", "dex", "con", "int", "wis", "cha"].indexOf(s.stat) >= 0 ? s.stat : "int",
      desc: _packStr(s.desc, 1000), passive: !!s.passive };
  }).filter(function(s) {
    if (ids[s.id] || names[s.name.toLowerCase()]) return false;
    ids[s.id] = names[s.name.toLowerCase()] = true;
    return true;
  });
}
// БОЙ-5: своё умение — { id, name, desc, use, max, restore, effect: { attack, damage, range, cond } }.
// max 0 — без ограничения. У копии из пакета ещё pack и packAb (id умения в пакете); forPack — запись самого пакета.
function customAbilitiesClean(list, forPack) {
  if (!Array.isArray(list)) return [];
  var ids = Object.create(null), names = Object.create(null);
  var int = function(v, lo, hi) { return Math.max(lo, Math.min(hi, Math.round(Number(v)) || 0)); };
  return list.filter(function(a) {
    if (!a || typeof a.name !== "string" || !a.name.trim()) return false;
    var key = _packStr(a.name, 80).toLowerCase();
    if (forPack && names[key]) return false;
    return (names[key] = true);
  }).slice(0, PACK_LIMITS.abilities).map(function(a) {
    var name = _packStr(a.name, 80), base = (_packSlug(a.id) || _packSlug(name) || "ability").slice(0, 56), id = base, n = 2;
    while (ids[id]) id = base + "-" + n++;
    ids[id] = true;
    var out = { id: id, name: name, desc: _packStr(a.desc, 4000),
      use: ["act", "bonus", "react", "turn", "always"].indexOf(a.use) >= 0 ? a.use : "always",
      max: int(a.max, 0, 20), restore: ["short", "long", "none"].indexOf(a.restore) >= 0 ? a.restore : "long" };
    var e = a.effect && typeof a.effect === "object" ? a.effect : {}, atk = int(e.attack, -10, 10), dmg = rulesDamageParts(e.damage);
    if (atk || (dmg && dmg.text)) out.effect = { attack: atk, damage: dmg ? dmg.text : "",
      range: e.range === "melee" || e.range === "ranged" ? e.range : "", cond: _packStr(e.cond, 200) };
    var pack = forPack ? "" : _packSlug(a.pack);
    if (pack) { out.pack = pack; out.packAb = _packSlug(a.packAb) || id; }
    return out;
  });
}
// Умения включённых для персонажа пакетов: [{ p, a }]
function packAbilities(char) {
  _packsSync();
  var out = [], ed = char && char.edition === "2024" ? "2024" : "2014";
  PACKS.forEach(function(p) {
    if (p.edition !== ed || !(p.abilities || []).length || !charHasBook(char, "HB:" + p.id)) return;
    p.abilities.forEach(function(a) { out.push({ p: p, a: a }); });
  });
  return out;
}
// Запись умения персонажу: id — прежняя запись (правка). Возвращает сохранённую.
function charAbilitySave(char, entry, id) {
  var list = Array.isArray(char.customAbilities) ? char.customAbilities : [], i = list.findIndex(function(a) { return a && a.id === id; });
  var next = list.slice(), e = Object.assign({}, entry);
  if (i >= 0) { e.id = id; next[i] = e; } else { delete e.id; next.push(e); i = next.length - 1; }
  char.customAbilities = customAbilitiesClean(next);
  var a = char.customAbilities[i];
  if (a && !a.max && char.resources) delete char.resources["own_" + a.id];
  return a || null;
}
function charAbilityFromPack(char, packId, abId) {
  var hit = packAbilities(char).find(function(x) { return x.p.id === packId && x.a.id === abId; });
  if (!hit || (char.customAbilities || []).some(function(a) { return a && a.pack === packId && a.packAb === abId; })) return null;
  var e = charAbilitySave(char, Object.assign(JSON.parse(JSON.stringify(hit.a)), { pack: packId, packAb: abId }));
  _charPacksStamp(char);
  return e;
}
function charAbilityDelete(char, id) {
  char.customAbilities = (char.customAbilities || []).filter(function(a) { return a && a.id !== id; });
  if (char.resources) delete char.resources["own_" + id];
  if (char.attackExtras) delete char.attackExtras["own:" + id];
  _charPacksStamp(char);
}
// ХБП-10а: свой класс пакета — поля повторяют таблицы data.js (CLASS_HIT_DICE, CLASS_FEATURES,
// CLASS_RESOURCES, CLASS_CHOICES…). Таблицы по уровням (maxByLevel, countByLevel, slots) могут быть
// разреженными: значение держится до следующего ключа; после чистки — полные 1–20.
var PACK_STATS = ["str", "dex", "con", "int", "wis", "cha"];
var PACK_CASTERS = ["none", "full", "half", "half-up", "pact"];
function _packStatList(v, max) {
  var out = [];
  (Array.isArray(v) ? v : []).forEach(function(s) { if (PACK_STATS.indexOf(s) >= 0 && out.indexOf(s) < 0 && out.length < max) out.push(s); });
  return out;
}
function _packStrList(v, maxN, maxLen) {
  var out = [];
  (Array.isArray(v) ? v : []).forEach(function(s) { s = typeof s === "string" ? _packStr(s, maxLen) : ""; if (s && out.indexOf(s) < 0 && out.length < maxN) out.push(s); });
  return out;
}
function _packLevelInt(v, def) { var n = parseInt(v, 10); return n >= 1 && n <= 20 ? n : def; }
// {уровень: значение} → полная таблица 1–20; ok(значение) отсеивает мусор, до первого ключа — def.
function _packLevelTable(v, ok, def) {
  var src = (v && typeof v === "object" && !Array.isArray(v)) ? v : {}, out = {}, cur = def;
  for (var l = 1; l <= 20; l++) {
    if (Object.prototype.hasOwnProperty.call(src, l) && ok(src[l])) cur = src[l];
    out[l] = cur;
  }
  return out;
}
// ХБП-10б: известные заговоры/заклинания — массив из 20 чисел или { уровень: число } → массив 20; пусто — null.
function _packKnownTable(v) {
  var ok = function(n) { return typeof n === "number" && n >= 0 && n <= 30 && Math.round(n) === n; };
  var out = [];
  if (Array.isArray(v)) { for (var i = 0; i < 20; i++) out.push(ok(v[i]) ? v[i] : (i ? out[i - 1] : 0)); }
  else if (v && typeof v === "object") { var t = _packLevelTable(v, ok, 0); for (var l = 1; l <= 20; l++) out.push(t[l]); }
  return out.some(function(n) { return n > 0; }) ? out : null;
}
// Максимум ресурса: число 0–99 или формула из слагаемых level / half / pb / характеристика / число («level+wis»).
var PACK_RES_TOKENS = ["cha_plus1", "level5"];
function _packResMaxOk(v) {
  if (typeof v === "number") return v >= 0 && v <= 99 && Math.round(v) === v;
  return typeof v === "string" && v.length <= 40 && (PACK_RES_TOKENS.indexOf(v) >= 0 ||
    v.split("+").every(function(t) { return /^(level|half|pb|str|dex|con|int|wis|cha|\d{1,2})$/.test(t); }));
}
function _packTools(v) {
  var t = (v && typeof v === "object") ? v : {};
  return { fixed: _packStrList(t.fixed, 10, 80), choices: (Array.isArray(t.choices) ? t.choices : []).slice(0, 5).map(function(ch) {
    if (!ch || typeof ch !== "object") return null;
    var from = Array.isArray(ch.from) ? _packStrList(ch.from, 30, 80) : _packStr(ch.from, 80);
    var n = Math.round(Number(ch.count)) || 0;
    return (from && from.length && n > 0) ? { from: from, count: Math.min(n, 10), label: _packStr(ch.label, 120) } : null;
  }).filter(Boolean) };
}
function _packArmorList(v) { return _packStrList(v, 4, 10).filter(function(a) { return ["light", "medium", "heavy", "shield"].indexOf(a) >= 0; }); }
function _packWeaponList(v) { return _packStrList(v, 2, 10).filter(function(a) { return a === "simple" || a === "martial"; }); }
function packClassClean(c) {
  if (!c || typeof c !== "object" || typeof c.name !== "string" || !c.name.trim()) return null;
  var name = _packStr(c.name, 60);
  var hd = parseInt(c.hitDie, 10);
  var caster = PACK_CASTERS.indexOf(c.caster) >= 0 ? c.caster : "none";
  var sk = (c.skills && typeof c.skills === "object") ? c.skills : {};
  var mc = (c.multiclass && typeof c.multiclass === "object") ? c.multiclass : {};
  var req = {};
  if (mc.requires && typeof mc.requires === "object") PACK_STATS.forEach(function(s) {
    var n = Math.round(Number(mc.requires[s])) || 0;
    if (n > 0) req[s] = Math.min(n, 20);
  });
  var mp = (mc.proficiencies && typeof mc.proficiencies === "object") ? mc.proficiencies : {};
  var lang = (c.languages && typeof c.languages === "object") ? c.languages : {};
  var out = {
    id: _packSlug(c.id) || _packSlug(name) || "class", name: name, nameEn: _packStr(c.nameEn, 60),
    hitDie: [6, 8, 10, 12].indexOf(hd) >= 0 ? hd : 8,
    saves: _packStatList(c.saves, 2),
    skills: { count: Math.max(0, Math.min(6, Math.round(Number(sk.count)) || 0)), from: _packStrList(sk.from, 30, 60) },
    armor: _packArmorList(c.armor), weapons: _packWeaponList(c.weapons),
    weaponsSpecific: _packStrList(c.weaponsSpecific, 20, 60),
    tools: _packTools(c.tools),
    languages: { fixed: _packStrList(lang.fixed, 5, 60), choice: Math.max(0, Math.min(5, Math.round(Number(lang.choice)) || 0)) },
    multiclass: { requires: req, proficiencies: { armor: _packArmorList(mp.armor), weapon: _packWeaponList(mp.weapon),
      skills: Math.max(0, Math.min(3, Math.round(Number(mp.skills)) || 0)), tools: _packTools(mp.tools) } },
    asiLevels: (Array.isArray(c.asiLevels) ? c.asiLevels : []).map(function(l) { return _packLevelInt(l, 0); })
      .filter(function(l, i, a) { return l && a.indexOf(l) === i; }).sort(function(a, b) { return a - b; }).slice(0, 10),
    subclassLevel: _packLevelInt(c.subclassLevel, 3),
    caster: caster,
    spellStat: caster !== "none" && PACK_STATS.indexOf(c.spellStat) >= 0 ? c.spellStat : null,
    spellList: caster !== "none" && typeof c.spellList === "string" && /^[a-z0-9_-]{1,40}$/.test(c.spellList) ? c.spellList : null,
    prepare: caster !== "none" && (c.prepare === "mod+level" || c.prepare === "mod+halfLevel") ? c.prepare : null,
    slots: null,
    ritualCasting: caster !== "none" && !!c.ritualCasting,
    unarmoredDefense: { wis: "monk", monk: "monk", con: "barbarian", barbarian: "barbarian" }[c.unarmoredDefense] || "",
    resources: [], choices: [], features: {},
    equipment: _packStrList(c.equipment, 10, 300),
    cantripsKnown: caster !== "none" ? _packKnownTable(c.cantripsKnown) : null,
    spellsKnown: caster !== "none" ? _packKnownTable(c.spellsKnown) : null,
    ui: {}
  };
  if (caster !== "none" && c.slots && typeof c.slots === "object") {
    out.slots = _packLevelTable(c.slots, function(r) {
      return Array.isArray(r) && r.length <= 10 && r.every(function(n) { return typeof n === "number" && n >= 0 && n <= 9; });
    }, null);
    for (var l = 1; l <= 20; l++) if (out.slots[l]) { var row = out.slots[l].slice(); while (row.length < 10) row.push(0); row[0] = 0; out.slots[l] = row; }
  }
  var rIds = {};
  out.resources = (Array.isArray(c.resources) ? c.resources : []).slice(0, 6).map(function(r) {
    if (!r || typeof r !== "object" || typeof r.name !== "string" || !r.name.trim()) return null;
    var id = _packSlug(r.id).replace(/-/g, "_") || _packSlug(r.name).replace(/-/g, "_");
    if (!id || rIds[id]) return null;
    rIds[id] = true;
    var o = { id: id, name: _packStr(r.name, 60), icon: _packStr(r.icon, 4) || "⭐",
      maxByLevel: _packLevelTable(r.maxByLevel, _packResMaxOk, 0),
      restoreOn: r.restoreOn === "short" ? "short" : "long", desc: _packStr(r.desc, 500) };
    if (typeof r.color === "string" && /^#[0-9a-fA-F]{6}$/.test(r.color)) o.color = r.color;
    var sf = parseInt(r.shortFromLevel, 10);
    if (o.restoreOn === "long" && sf >= 1 && sf <= 20) o.shortFromLevel = sf;
    return o;
  }).filter(Boolean);
  var cIds = {};
  out.choices = (Array.isArray(c.choices) ? c.choices : []).slice(0, 10).map(function(ch) {
    if (!ch || typeof ch !== "object" || typeof ch.name !== "string" || !ch.name.trim()) return null;
    var id = _packSlug(ch.id) || _packSlug(ch.name);
    if (!id || cIds[id]) return null;
    cIds[id] = true;
    var opts = {}, n = 0, src = (ch.options && typeof ch.options === "object" && !Array.isArray(ch.options)) ? ch.options : {};
    Object.keys(src).forEach(function(k) {
      var o = src[k], oid = _packSlug(k);
      if (n >= 100 || !oid || opts[oid] || !o || typeof o.name !== "string" || !o.name.trim()) return;
      opts[oid] = { name: _packStr(o.name, 80), desc: _packStr(o.desc, 3000) };
      var ml = _packLevelInt(o.minLevel, 0);
      if (ml > 1) opts[oid].minLevel = ml;
      n++;
    });
    if (!n) return null;
    var type = ch.type === "multi" ? "multi" : "single";
    return { id: id, name: _packStr(ch.name, 60), icon: _packStr(ch.icon, 4) || "✦", type: type,
      minLevel: _packLevelInt(ch.minLevel, 1), desc: _packStr(ch.desc, 500),
      countByLevel: type === "multi" ? _packLevelTable(ch.countByLevel, function(v) { return typeof v === "number" && v >= 0 && v <= 30; }, 1) : null,
      options: opts };
  }).filter(Boolean);
  var fs = (c.features && typeof c.features === "object" && !Array.isArray(c.features)) ? c.features : {};
  for (var lv = 1; lv <= 20; lv++) {
    if (!Array.isArray(fs[lv])) continue;
    var list = fs[lv].slice(0, 12).filter(function(f) { return f && typeof f.name === "string" && f.name.trim(); })
      .map(function(f) { return { name: _packStr(f.name, 80), desc: _packStr(f.desc, 6000) }; });
    if (list.length) out.features[lv] = list;
  }
  var ui = (c.ui && typeof c.ui === "object") ? c.ui : {};
  if (typeof ui.color === "string" && /^#[0-9a-fA-F]{6}$/.test(ui.color)) out.ui.color = ui.color;
  if (ui.blurb) out.ui.blurb = _packStr(ui.blurb, 200);
  return out;
}
function packClassesClean(list) {
  var ids = {}, names = {};
  return (Array.isArray(list) ? list : []).map(packClassClean).filter(function(c) {
    if (!c || ids[c.id] || names[c.name.toLowerCase()]) return false;
    ids[c.id] = names[c.name.toLowerCase()] = true;
    return true;
  });
}
// ХБП-13а: своя раса пакета — поля повторяют расовые таблицы data.js (RACE_DATA, RACE_LANGUAGES,
// RACE_STAT_PICKS, RACE_FLEX_STATS, RACE_SKILL_*, RACE_TOOLS, RACE_ARMOR…). Особые умения — текстом.
var PACK_RACE_SIZES = ["Крошечный", "Маленький", "Средний", "Большой"];
var PACK_RACE_FLEX = ["21", "111", "2", "1"];
function _packFeet(v, max) { var n = Math.round(Number(v)); return n >= 0 && n <= max ? Math.round(n / 5) * 5 : 0; }
function packRaceClean(r) {
  if (!r || typeof r !== "object" || typeof r.name !== "string" || !r.name.trim()) return null;
  var name = _packStr(r.name, 60);
  var sk = (r.skills && typeof r.skills === "object") ? r.skills : {};
  var lang = (r.languages && typeof r.languages === "object") ? r.languages : {};
  var stats = _packStatMap(r.stats, -3, 3) || {};
  Object.keys(stats).forEach(function(k) { if (!stats[k]) delete stats[k]; });
  var picks = _packStatList(r.statPicks, 6);
  var fixedSkill = _packStr(sk.fixed, 60);
  return {
    id: _packSlug(r.id) || _packSlug(name) || "race", name: name, nameEn: _packStr(r.nameEn, 60),
    size: PACK_RACE_SIZES.indexOf(r.size) >= 0 ? r.size : "Средний",
    speed: _packFeet(r.speed, 120) || 30, darkvision: _packFeet(r.darkvision, 300),
    stats: stats, statPicks: picks.length >= 2 ? picks : [],
    flexStats: _packStrList(r.flexStats, 4, 3).filter(function(m, i, a) { return PACK_RACE_FLEX.indexOf(m) >= 0 && a.indexOf(m) === i; }),
    skills: { fixed: fixedSkill, count: Math.max(0, Math.min(4, Math.round(Number(sk.count)) || 0)),
      from: _packStrList(sk.from, 20, 60).filter(function(s) { return s !== fixedSkill; }) },
    languages: { fixed: _packStrList(lang.fixed, 5, 60), choice: Math.max(0, Math.min(5, Math.round(Number(lang.choice)) || 0)) },
    tools: _packTools(r.tools),
    armor: _packArmorList(r.armor), weapons: _packWeaponList(r.weapons),
    weaponsSpecific: _packStrList(r.weaponsSpecific, 20, 60),
    feat: !!r.feat,
    traits: _packStr(r.traits, 3000),
    features: (Array.isArray(r.features) ? r.features : []).slice(0, 12).filter(function(f) { return f && typeof f.name === "string" && f.name.trim(); })
      .map(function(f) { return { name: _packStr(f.name, 80), desc: _packStr(f.desc, 3000) }; })
  };
}
function packRacesClean(list) {
  var ids = {}, names = {};
  return (Array.isArray(list) ? list : []).map(packRaceClean).filter(function(r) {
    if (!r || ids[r.id] || names[r.name.toLowerCase()]) return false;
    ids[r.id] = names[r.name.toLowerCase()] = true;
    return true;
  });
}
var PACK_RACE_TABLES = ["RACE_DATA", "RACE_LANGUAGES", "RACE_TOOLS", "RACE_ARMOR", "RACE_WEAPONS_SPECIFIC", "RACE_BONUS_FEATS",
  "RACE_STAT_PICKS", "RACE_SKILL_PICKS", "RACE_SKILL_FROM", "RACE_FLEX_STATS", "RACE_FIXED_SKILLS"];
// Раса в вид таблиц: 2014 — описание строкой, владения и выборы в своих таблицах; 2024 — вид
// (умения списком, навыки — skillPicks, без характеристик и владений, как у видов PHB24).
function _packRaceToTables(view, name, r, code, ed) {
  view.RACE_LANGUAGES[name] = { fixed: r.languages.fixed.slice(), choice: r.languages.choice };
  if (ed === "2024") {
    view.RACE_LANGUAGES[name] = { fixed: ["Общий"], choice: 2 };
    var tr = r.features.map(function(f) { return { name: f.name, desc: f.desc }; });
    if (r.traits) tr.unshift({ name: "Особенности", desc: r.traits });
    view.RACE_DATA[name] = { size: r.size, speed: r.speed, darkvision: r.darkvision, traits: tr, source: code };
    if (r.skills.count) view.RACE_DATA[name].skillPicks = r.skills.count;
    if (r.skills.count && r.skills.from.length) view.RACE_SKILL_FROM[name] = r.skills.from.slice();
    return;
  }
  var text = [r.traits].concat(r.features.map(function(f) { return f.name + (f.desc ? ". " + f.desc : ""); })).filter(Boolean).join("\n");
  view.RACE_DATA[name] = { stats: Object.assign({}, r.stats), speed: r.speed, size: r.size, darkvision: r.darkvision, traits: text, source: code };
  if (r.statPicks.length) view.RACE_STAT_PICKS[name] = r.statPicks.slice();
  if (r.flexStats.length) view.RACE_FLEX_STATS[name] = r.flexStats.slice();
  if (r.skills.count) view.RACE_SKILL_PICKS[name] = r.skills.count;
  if (r.skills.count && r.skills.from.length) view.RACE_SKILL_FROM[name] = r.skills.from.slice();
  if (r.skills.fixed) view.RACE_FIXED_SKILLS[name] = r.skills.fixed;
  if (r.tools.fixed.length || r.tools.choices.length) view.RACE_TOOLS[name] = JSON.parse(JSON.stringify(r.tools));
  if (r.armor.length || r.weapons.length) view.RACE_ARMOR[name] = { armor: r.armor.slice(), weapon: r.weapons.slice() };
  if (r.weaponsSpecific.length) view.RACE_WEAPONS_SPECIFIC[name] = r.weaponsSpecific.slice();
  if (r.feat) view.RACE_BONUS_FEATS[name] = 1;
}
// Предмет инвентаря (категория cat) → запись пакета; null, если без имени.
var PACK_ITEM_CAT_TYPE = { weapon: "weapon", armor: "armor", potion: "potion", scroll: "scroll" };
function packItemFromInv(it, cat) {
  var base = (it && it.armorBase) || "";
  var type = cat === "armor" && base === "shield" ? "shield" : (PACK_ITEM_CAT_TYPE[cat] || "wondrous");
  return packItemsClean([{ name: it && it.name, type: type, rarity: it && it.rarity, attune: !!(it && it.attunable), weight: it && it.weight,
    charges: it && it.maxCharges, recharge: it && it.recharge, armorBase: base, acBonus: it && it.acBonus,
    effects: it && it.effects, desc: it && it.desc }])[0] || null;
}
// ХБП-12б: таблица травм пакета — кость injuryDie (к4…к100), строки с диапазоном from–to;
// строка без диапазона (или с пересекающимся) — только выбор из списка. Поля травмы — injuriesClean (rules.js).
var PACK_INJURY_DICE = [4, 6, 8, 10, 12, 20, 100];
function packInjuryDie(v) { v = parseInt(v, 10); return PACK_INJURY_DICE.indexOf(v) >= 0 ? v : 20; }
function packInjuriesClean(list, die) {
  if (!Array.isArray(list)) return [];
  die = packInjuryDie(die);
  var ids = {}, names = {}, out = [];
  list.forEach(function(raw) {
    var c = raw && typeof raw === "object" ? injuriesClean([Object.assign({}, raw, { id: "x", pack: "" })])[0] : null;
    if (!c || names[c.name.toLowerCase()] || out.length >= PACK_LIMITS.injuries) return;
    var e = { id: _packSlug(raw.id) || _packSlug(c.name) || "injury", name: c.name, desc: c.desc, effects: c.effects };
    if (c.daily) e.daily = true;
    var base = e.id, n = 2;
    while (ids[e.id]) e.id = base + "-" + n++;
    var from = parseInt(raw.from, 10), to = (raw.to == null || raw.to === "") ? from : parseInt(raw.to, 10);
    if (from >= 1 && to >= from && to <= die && !out.some(function(o) { return o.from && from <= o.to && to >= o.from; })) { e.from = from; e.to = to; }
    ids[e.id] = names[c.name.toLowerCase()] = true;
    out.push(e);
  });
  return out;
}
function _packNameList(list) {
  if (!Array.isArray(list)) return [];
  var seen = {}, out = [];
  list.forEach(function(v) {
    var s = (typeof v === "string") ? _packStr(v, 80) : "";
    if (s && !seen[s.toLowerCase()] && out.length < PACK_LIMITS.profs) { seen[s.toLowerCase()] = true; out.push(s); }
  });
  return out;
}
// Возвращает { pack } или { error } (текст для тоста).
function _normalizePack(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw) || raw.format !== PACK_FORMAT) return { error: "Это не файл пакета хоумбрю" };
  var ver = raw.version == null ? 1 : Number(raw.version);
  if (!(ver >= 1)) return { error: "Пакет повреждён: неверная версия формата" };
  if (ver > PACK_FORMAT_VERSION) return { error: "Пакет из более новой версии приложения — обновите приложение и повторите импорт" };
  var id = _packSlug(raw.id) || _packSlug(raw.name);
  if (!id) return { error: "У пакета нет id" };
  var out;
  try { out = JSON.parse(JSON.stringify(raw)); } catch (e) { return { error: "Пакет повреждён" }; }
  out.format = PACK_FORMAT;
  out.version = PACK_FORMAT_VERSION;
  out.id = id;
  out.name = _packStr(raw.name, 120) || id;
  out.author = _packStr(raw.author, 80);
  out.packVersion = _packStr(raw.packVersion, 20) || "1";
  out.edition = String(raw.edition) === "2024" ? "2024" : "2014";
  out.spells = (Array.isArray(raw.spells) ? raw.spells.slice(0, PACK_LIMITS.spells) : []).map(_normalizeImportedSpell).filter(Boolean);
  out.spells.forEach(function(s) { s.homebrew = true; });
  out.weapons = customWeaponsClean(Array.isArray(raw.weapons) ? raw.weapons.slice(0, PACK_LIMITS.weapons) : []);
  out.subclasses = customSubclassesClean(Array.isArray(raw.subclasses) ? raw.subclasses.slice(0, PACK_LIMITS.subclasses) : []);
  out.items = packItemsClean(Array.isArray(raw.items) ? raw.items.slice(0, PACK_LIMITS.items) : []);
  out.skills = packSkillsClean(Array.isArray(raw.skills) ? raw.skills.slice(0, PACK_LIMITS.skills) : []);
  out.abilities = customAbilitiesClean(raw.abilities, true);
  out.classes = packClassesClean(Array.isArray(raw.classes) ? raw.classes.slice(0, PACK_LIMITS.classes) : []);
  out.races = packRacesClean(Array.isArray(raw.races) ? raw.races.slice(0, PACK_LIMITS.races) : []);
  out.injuryDie = packInjuryDie(raw.injuryDie);
  out.injuries = packInjuriesClean(Array.isArray(raw.injuries) ? raw.injuries.slice(0, PACK_LIMITS.injuries) : [], out.injuryDie);
  var pr = (raw.profs && typeof raw.profs === "object") ? raw.profs : {};
  out.profs = { languages: _packNameList(pr.languages), tools: _packNameList(pr.tools) };
  var bIds = {};
  out.builds = (Array.isArray(raw.builds) ? raw.builds.slice(0, PACK_LIMITS.builds) : []).map(function(b) {
    var c = packBuildClean(b, out.edition);
    if (!c) return null;
    var base = c.id, n = 2;
    while (bIds[c.id]) c.id = base + "-" + n++;
    bIds[c.id] = true;
    return c;
  }).filter(Boolean);
  return { pack: out };
}
function _packsClean(list) {
  if (!Array.isArray(list)) return [];
  var seen = {}, out = [];
  list.forEach(function(raw) {
    var r = _normalizePack(raw);
    if (r.pack && !seen[r.pack.id]) { seen[r.pack.id] = true; out.push(r.pack); }
  });
  return out;
}
function _packChars(p) { try { return JSON.stringify(p).length; } catch (e) { return Infinity; } }
// Занятость localStorage в символах: пакеты и всё хранилище целиком.
function packsUsage() {
  var total = 0, packs = 0;
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i), v = localStorage.getItem(k) || "";
      total += k.length + v.length;
      if (k === PACKS_KEY) packs = v.length;
    }
  } catch (e) {}
  return { packs: packs, total: total };
}
function _packSummary(p) {
  var parts = [];
  if (p.spells.length) parts.push(p.spells.length + " закл.");
  if (p.subclasses.length) parts.push(p.subclasses.length + " подкл.");
  if (p.weapons.length) parts.push(p.weapons.length + " оруж.");
  if (p.items && p.items.length) parts.push(p.items.length + " предм.");
  if (p.skills && p.skills.length) parts.push(p.skills.length + " навык.");
  if (p.abilities && p.abilities.length) parts.push(p.abilities.length + " умен.");
  if (p.classes && p.classes.length) parts.push(p.classes.length + " класс.");
  if (p.races && p.races.length) parts.push(p.races.length + " рас.");
  if (p.injuries && p.injuries.length) parts.push(p.injuries.length + " травм");
  var pn = p.profs.languages.length + p.profs.tools.length;
  if (pn) parts.push(pn + " яз./инстр.");
  if (p.builds && p.builds.length) parts.push(p.builds.length + " билд.");
  return parts.length ? parts.join(", ") : "пусто";
}
function _packVersionCmp(a, b) {
  var x = String(a).split("."), y = String(b).split(".");
  for (var i = 0; i < Math.max(x.length, y.length); i++) {
    var d = (parseInt(x[i], 10) || 0) - (parseInt(y[i], 10) || 0);
    if (d) return d > 0 ? 1 : -1;
  }
  return 0;
}
function loadPacks() {
  var raw = null;
  try { raw = localStorage.getItem(PACKS_KEY); } catch (e) {}
  PACKS = [];
  if (!raw) return PACKS;
  var list = null;
  try { list = JSON.parse(raw); } catch (e) {}
  if (!Array.isArray(list)) {
    _packsBroken = true;
    try { localStorage.setItem(PACKS_KEY + "_corrupt", raw); } catch (e) {}
    if (window.AppLog) AppLog.error("storage", "dnd_packs не прочитан — сохранение пакетов отключено");
    return PACKS;
  }
  PACKS = _packsClean(list);
  return PACKS;
}
// Возвращает { ok } или { ok:false, error }.
function savePacks(list) {
  if (_saveBlocked || _packsBroken) return { ok: false, error: "Сохранение пакетов отключено — перезагрузите страницу" };
  var total = 0;
  for (var i = 0; i < list.length; i++) {
    var n = _packChars(list[i]);
    if (n > PACK_LIMITS.packChars) return { ok: false, error: "Пакет «" + list[i].name + "» слишком большой (" + Math.ceil(n / 1024) + " КБ, макс. " + (PACK_LIMITS.packChars / 1024) + " КБ)" };
    total += n;
  }
  if (total > PACK_LIMITS.totalChars) return { ok: false, error: "Пакеты вместе больше " + (PACK_LIMITS.totalChars / 1024 / 1024) + " МБ — удалите ненужные" };
  try { localStorage.setItem(PACKS_KEY, JSON.stringify(list)); }
  catch (e) {
    var quota = e && (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED" || e.code === 22 || e.code === 1014);
    return { ok: false, error: quota ? "Хранилище браузера переполнено — пакет не сохранён" : "Пакет не сохранён" };
  }
  PACKS = list;
  if (typeof syncSchedule === "function") syncSchedule();
  return { ok: true };
}
function importPackText(text) {
  var parsed;
  try { parsed = JSON.parse(text); } catch (e) { showToast("Файл повреждён или это не JSON", "error"); return; }
  _importPackParsed(parsed);
}
function _importPackParsed(parsed) {
  var r = _normalizePack(parsed);
  if (r.error) { showToast(r.error, "error"); return; }
  var p = r.pack, size = _packChars(p);
  if (size > PACK_LIMITS.packChars) {
    showToast("Пакет слишком большой (" + Math.ceil(size / 1024) + " КБ, макс. " + (PACK_LIMITS.packChars / 1024) + " КБ)", "error");
    return;
  }
  var old = PACKS.find(function(x) { return x.id === p.id; });
  var info = " (" + _packSummary(p) + ", редакция " + p.edition + ")";
  var msg;
  if (!old) msg = "Добавить пакет «" + p.name + "»" + (p.author ? " от " + p.author : "") + info + "?";
  else {
    var cmp = _packVersionCmp(p.packVersion, old.packVersion);
    msg = "Пакет «" + old.name + "» уже есть (v" + old.packVersion + "). Заменить на v" + p.packVersion + info + "?" +
      (cmp < 0 ? " Файл старее установленного." : cmp === 0 ? " Версия та же." : "");
  }
  showConfirmModal(old ? "Обновление пакета" : "Импорт пакета", msg, function() {
    var idx = PACKS.findIndex(function(x) { return x.id === p.id; });
    if (idx >= 0 && typeof createBackupSnapshot === "function") {
      try { createBackupSnapshot("pre-import").catch(function() {}); } catch (e) {}
    }
    var next = PACKS.slice();
    if (idx >= 0) next[idx] = p; else next.push(p);
    var res = savePacks(next);
    if (!res.ok) { showToast(res.error, "error"); return; }
    if (window.AppLog) AppLog.action("packs", (idx >= 0 ? "обновлён" : "добавлен") + " пакет " + p.id + " v" + p.packVersion);
    var synced = _syncPackCopies(p);
    if (synced) saveToLocal();
    showToast("Пакет «" + p.name + "» " + (idx >= 0 ? "обновлён" : "добавлен") + (synced ? " · обновлён у персонажей: " + synced : "") + ". Храните файл пакета — данные живут только в этом браузере", "success");
    if (typeof _renderHomebrewScreen === "function") _renderHomebrewScreen();
  }, old ? "Заменить" : "Добавить", { danger: !!old, icon: "import" });
}
// ХБП-11: каталог готовых пакетов — packs/index.json рядом с приложением (собирает tools/gen-packs-index.js).
var PACK_CATALOG_DIR = "packs/";
function packCatalogClean(raw) {
  if (!raw || typeof raw !== "object" || raw.format !== "dnd-sheet-pack-index" || !Array.isArray(raw.packs)) return null;
  var seen = {};
  return raw.packs.map(function(e) {
    if (!e || typeof e !== "object") return null;
    var id = _packSlug(e.id), file = typeof e.file === "string" ? e.file : "";
    if (!id || seen[id] || !/^[a-z0-9][a-z0-9._-]*\.json$/.test(file) || file === "index.json") return null;
    seen[id] = true;
    return { id: id, file: file, name: _packStr(e.name, 120) || id, author: _packStr(e.author, 80),
      packVersion: _packStr(e.packVersion, 20) || "1", edition: String(e.edition) === "2024" ? "2024" : "2014",
      description: _packStr(e.description, 1000), summary: _packStr(e.summary, 200) };
  }).filter(Boolean);
}
// "new" — не установлен, "update" — в каталоге версия новее, "installed" — та же или старее.
function packCatalogState(e) {
  var old = PACKS.find(function(x) { return x.id === e.id; });
  if (!old) return "new";
  return _packVersionCmp(e.packVersion, old.packVersion) > 0 ? "update" : "installed";
}
function _packCatalogGet(file) {
  if (typeof fetch !== "function") return Promise.reject(new Error("net"));
  return fetch(PACK_CATALOG_DIR + file, { cache: "no-cache" }).then(function(r) {
    if (!r.ok) throw new Error("net");
    return r.json();
  });
}
function loadPackCatalog() {
  return _packCatalogGet("index.json").then(function(j) {
    var list = packCatalogClean(j);
    if (!list) throw new Error("format");
    return list;
  });
}
// Установка — тот же путь, что импорт файла: чистка, подтверждение, обновление копий у персонажей.
function installCatalogPack(e) {
  return _packCatalogGet(e.file).then(function(raw) {
    var r = _normalizePack(raw);
    if (r.error) throw new Error(r.error);
    if (r.pack.id !== e.id) throw new Error("Файл пакета не совпадает с каталогом");
    _importPackParsed(raw);
  });
}
// ХБП-2: пакет как книга HB:<id>. Метки в SOURCE_LABELS и кэш вида edData сверяются с PACKS
// по ссылке на массив: savePacks/loadPacks и восстановление бэкапа ставят новый массив.
var _packsSeen = null, _packEdCache = {};
function _packsSync() {
  if (_packsSeen === PACKS) return;
  _packsSeen = PACKS;
  _packEdCache = {};
  if (typeof SOURCE_LABELS === "undefined") return;
  Object.keys(SOURCE_LABELS).forEach(function(k) { if (k.indexOf("HB:") === 0) delete SOURCE_LABELS[k]; });
  PACKS.forEach(function(p) {
    SOURCE_LABELS["HB:" + p.id] = { short: p.name.length > 24 ? p.name.slice(0, 23) + "…" : p.name,
      full: "Пакет «" + p.name + "»" + (p.author ? " · " + p.author : "") + " · " + p.edition, kind: "hb" };
  });
}
function packByCode(code) {
  _packsSync();
  if (typeof code !== "string" || code.indexOf("HB:") !== 0) return null;
  var id = code.slice(3);
  return PACKS.find(function(p) { return p.id === id; }) || null;
}
function _packLabelName(name, p) { return name + " (" + (p.name.length > 24 ? p.name.slice(0, 23) + "…" : p.name) + ")"; }
// Подклассы пакетов редакции поверх таблиц: все установленные, выбор фильтрует subclassInBooks —
// выключенный пакет прячет подкласс из списка, а уже выбранный остаётся с пометкой.
// Совпадение имени с книгой или другим пакетом — метка пакета в скобках.
function _edWithPacks(base, ed) {
  _packsSync();
  var c = _packEdCache[ed];
  if (c && c.base === base) return c.view;
  var subs = [], classes = [], races = [];
  PACKS.forEach(function(p) {
    if (p.edition !== ed) return;
    p.subclasses.forEach(function(s) { subs.push({ p: p, s: s }); });
    (p.classes || []).forEach(function(c) { classes.push({ p: p, c: c }); });
    (p.races || []).forEach(function(r) { races.push({ p: p, r: r }); });
  });
  var view = base;
  if (subs.length || classes.length || races.length) {
    view = Object.create(base);
    view.SUBCLASSES = Object.create(base.SUBCLASSES);
    view.SUBCLASS_FEATURES = Object.create(base.SUBCLASS_FEATURES);
    view.SUBCLASS_SOURCE = Object.create(base.SUBCLASS_SOURCE);
    var clsName = {};  // id пакета + имя класса в пакете → имя в таблицах (с меткой при совпадении)
    if (classes.length) {
      PACK_CLASS_TABLES.forEach(function(k) { view[k] = Object.assign({}, base[k] || {}); });
      classes.forEach(function(x) {
        var name = x.c.name;
        if (name in view.CLASS_HIT_DICE) name = _packLabelName(x.c.name, x.p);
        if (name in view.CLASS_HIT_DICE) return;
        _packClassToTables(view, name, x.c, "HB:" + x.p.id);
        clsName[x.p.id + "\n" + x.c.name] = name;
      });
    }
    if (races.length) {
      PACK_RACE_TABLES.forEach(function(k) { view[k] = Object.assign({}, base[k] || {}); });
      races.forEach(function(x) {
        var name = x.r.name;
        if (name in view.RACE_DATA) name = _packLabelName(x.r.name, x.p);
        if (name in view.RACE_DATA) return;
        _packRaceToTables(view, name, x.r, "HB:" + x.p.id, ed);
      });
    }
    subs.forEach(function(x) {
      var s = x.s;
      var own = clsName[x.p.id + "\n" + s.cls];
      if (own) s = { name: s.name, cls: own, features: s.features };
      if (!Array.isArray(view.SUBCLASSES[s.cls])) return;
      var name = s.name;
      if (name in view.SUBCLASS_FEATURES || name in view.SUBCLASS_SOURCE) name = _packLabelName(s.name, x.p);
      if (name in view.SUBCLASS_FEATURES || name in view.SUBCLASS_SOURCE) return;
      view.SUBCLASSES[s.cls] = view.SUBCLASSES[s.cls].concat(name);
      view.SUBCLASS_FEATURES[name] = _subclassFeaturesByLevel(view, s);
      view.SUBCLASS_SOURCE[name] = "HB:" + x.p.id;
    });
  }
  _packEdCache[ed] = { base: base, view: view };
  return view;
}
// ХБП-10в: свои классы персонажа поверх таблиц (книга "HB"); совпадение с классом книги редакции
// пропускается, класс пакета с тем же именем перекрывается (решение 02.12). Вид кэшируется по таблицам
// и ссылке на список — правка списка ставит новый массив.
var _ownClassCache = [];
function _edWithCustomClasses(base, list, book) {
  for (var i = 0; i < _ownClassCache.length; i++) {
    var e = _ownClassCache[i];
    if (e.base === base && e.list === list && e.n === list.length) return e.view;
  }
  var bookHD = (book || base).CLASS_HIT_DICE;
  var cls = packClassesClean(list).filter(function(c) { return !(c.name in bookHD); }), view = base;
  if (cls.length) {
    view = Object.create(base);
    view.SUBCLASSES = Object.create(base.SUBCLASSES);
    PACK_CLASS_TABLES.forEach(function(k) { view[k] = Object.assign({}, base[k] || {}); });
    cls.forEach(function(c) { _packClassToTables(view, c.name, c, "HB"); });
  }
  _ownClassCache.unshift({ base: base, list: list, n: list.length, view: view });
  if (_ownClassCache.length > 8) _ownClassCache.pop();
  return view;
}
function isCustomClass(name, char) {
  return !!char && Array.isArray(char.customClasses) && char.customClasses.some(function(c) { return c && c.name === name; });
}
// Умения класса текстом: строка «3: Название — описание», строки без уровня дописываются к описанию.
function packClassFeaturesParse(text) {
  var out = {}, last = null;
  String(text || "").split(/\r?\n/).forEach(function(line) {
    var m = /^\s*(\d{1,2})\s*[:.)]\s*(.+)$/.exec(line), lv = m ? parseInt(m[1], 10) : 0;
    if (lv >= 1 && lv <= 20) {
      var rest = m[2], i = rest.search(/\s[—–-]\s/);
      last = { name: (i >= 0 ? rest.slice(0, i) : rest).trim(), desc: i >= 0 ? rest.slice(i + 3).trim() : "" };
      (out[lv] = out[lv] || []).push(last);
      return;
    }
    if (last && line.trim()) last.desc += (last.desc ? "\n" : "") + line.trim();
  });
  return out;
}
function packClassFeaturesText(fs) {
  var lines = [];
  for (var lv = 1; lv <= 20; lv++) (fs && fs[lv] || []).forEach(function(f) { lines.push(lv + ": " + f.name + (f.desc ? " — " + f.desc : "")); });
  return lines.join("\n");
}
// Имя класса занято книгой редакции (или, при pack, классом пакетов редакции).
function packClassNameTaken(name, ed, pack) {
  var base = (typeof EDITION_DATA !== "undefined" && EDITION_DATA[ed]) || _ensureEdition2014();
  if (name in base.CLASS_HIT_DICE) return "книге";
  if (!pack) return "";
  var p = PACKS.find(function(x) { return x.edition === ed && (x.classes || []).some(function(c) { return c.name === name; }); });
  return p ? "пакете «" + p.name + "»" : "";
}
// Свой класс персонажа: замена записи oldName (или добавление); при смене имени выбор класса переезжает.
function charCustomClassSave(char, entry, oldName) {
  var e = packClassClean(entry);
  if (!e) return { ok: false, error: "Введите название класса" };
  var ed = char.edition === "2024" ? "2024" : "2014";
  var taken = packClassNameTaken(e.name, ed, true);
  if (taken) return { ok: false, error: "Класс «" + e.name + "» уже есть в " + taken + " — выберите другое название" };
  if (e.name !== oldName && isCustomClass(e.name, char)) return { ok: false, error: "У персонажа уже есть класс «" + e.name + "» — выберите другое название" };
  var list = (Array.isArray(char.customClasses) ? char.customClasses : []).filter(function(c) { return c && c.name !== oldName && c.name !== e.name; });
  if (list.length >= PACK_LIMITS.classes) return { ok: false, error: "У персонажа уже " + PACK_LIMITS.classes + " своих классов" };
  char.customClasses = list.concat([e]);
  if (oldName && oldName !== e.name) _charRenameClass(char, oldName, e.name);
  if (Array.isArray(char.classes)) char.classes.forEach(function(k) { if (k && k.class === e.name) k.hitDie = e.hitDie; });
  return { ok: true, entry: e };
}
function charCustomClassDelete(char, name) {
  var used = char.class === name || (Array.isArray(char.classes) && char.classes.some(function(k) { return k && k.class === name; }));
  if (used) return { ok: false, error: "Класс «" + name + "» выбран у персонажа — сначала смените класс" };
  char.customClasses = (Array.isArray(char.customClasses) ? char.customClasses : []).filter(function(c) { return c && c.name !== name; });
  return { ok: true };
}
// ХБП-13в: свои расы персонажа поверх таблиц (книга "HB"); раса книги редакции с тем же именем
// пропускается, раса пакета с тем же именем перекрывается. Кэш — как у своих классов.
var _ownRaceCache = [];
function _edWithCustomRaces(base, list, book, ed) {
  for (var i = 0; i < _ownRaceCache.length; i++) {
    var e = _ownRaceCache[i];
    if (e.base === base && e.list === list && e.n === list.length) return e.view;
  }
  var bookRD = (book || base).RACE_DATA;
  var races = packRacesClean(list).filter(function(r) { return !(r.name in bookRD); }), view = base;
  if (races.length) {
    view = Object.create(base);
    PACK_RACE_TABLES.forEach(function(k) { view[k] = Object.assign({}, base[k] || {}); });
    races.forEach(function(r) {
      PACK_RACE_TABLES.forEach(function(k) { if (k !== "RACE_DATA") delete view[k][r.name]; });  // следы расы пакета
      _packRaceToTables(view, r.name, r, "HB", ed);
    });
  }
  _ownRaceCache.unshift({ base: base, list: list, n: list.length, view: view });
  if (_ownRaceCache.length > 8) _ownRaceCache.pop();
  return view;
}
function isCustomRace(name, char) {
  return !!char && Array.isArray(char.customRaces) && char.customRaces.some(function(r) { return r && r.name === name; });
}
// Имя расы занято книгой редакции (или, при pack, расой пакетов редакции).
function packRaceNameTaken(name, ed, pack) {
  var base = (typeof EDITION_DATA !== "undefined" && EDITION_DATA[ed]) || _ensureEdition2014();
  if (name in base.RACE_DATA) return "книге";
  if (!pack) return "";
  var p = PACKS.find(function(x) { return x.edition === ed && (x.races || []).some(function(r) { return r.name === name; }); });
  return p ? "пакете «" + p.name + "»" : "";
}
// Своя раса персонажа: замена записи oldName (или добавление); при смене имени выбор расы переезжает,
// у выбранной расы 2014 бонусы характеристик пересчитываются (выборы игрока остаются).
function charCustomRaceSave(char, entry, oldName) {
  var e = packRaceClean(entry);
  if (!e) return { ok: false, error: "Введите название расы" };
  var ed = char.edition === "2024" ? "2024" : "2014";
  if (packRaceNameTaken(e.name, ed, false)) return { ok: false, error: "Раса «" + e.name + "» уже есть в\u00a0книге — выберите другое название" };
  if (e.name !== oldName && isCustomRace(e.name, char)) return { ok: false, error: "У\u00a0персонажа уже есть раса «" + e.name + "» — выберите другое название" };
  var list = (Array.isArray(char.customRaces) ? char.customRaces : []).filter(function(r) { return r && r.name !== oldName && r.name !== e.name; });
  if (list.length >= PACK_LIMITS.races) return { ok: false, error: "У\u00a0персонажа уже " + PACK_LIMITS.races + " своих рас" };
  char.customRaces = list.concat([e]);
  if (oldName && oldName !== e.name) _charRenameRace(char, oldName, e.name);
  if (ed === "2014" && char.race === e.name && char.appliedRace === e.name && char.stats) {
    var prev = char.appliedRaceBonus || {}, next = {};
    Object.keys(prev).forEach(function(k) { char.stats[k] = Math.max(1, (char.stats[k] || 10) - prev[k]); });
    Object.keys(e.stats).forEach(function(k) { char.stats[k] = Math.max(1, Math.min(30, (char.stats[k] || 10) + e.stats[k])); next[k] = e.stats[k]; });
    char.appliedRaceBonus = next;
  }
  return { ok: true, entry: e };
}
function charCustomRaceDelete(char, name) {
  if (char.race === name) return { ok: false, error: "Раса «" + name + "» выбрана у\u00a0персонажа — сначала смените расу" };
  char.customRaces = (Array.isArray(char.customRaces) ? char.customRaces : []).filter(function(r) { return r && r.name !== name; });
  return { ok: true };
}
// ХБП-10а: таблицы, по которым класс пакета раскладывается в вид edData (копии — Object.keys видит всё).
var PACK_CLASS_TABLES = ["CLASS_HIT_DICE", "CLASS_FEATURES", "SUBCLASS_LEVEL", "ASI_LEVELS", "CLASS_RESOURCES", "CLASS_CHOICES",
  "CASTER_TYPE", "SPELL_SLOTS_BY_LEVEL", "SPELL_PREP_CLASSES", "CLASS_SKILL_OPTIONS", "CLASS_SKILL_COUNT", "CLASS_SKILL_MC_COUNT",
  "CLASS_ARMOR_PROFS", "CLASS_WEAPONS_SPECIFIC", "CLASS_TOOLS", "CLASS_LANGUAGES", "CLASS_SAVE_PROFICIENCIES", "CLASS_SPELL_STAT",
  "CLASS_SPELL_LIST_KEY", "CLASS_SOURCE", "MULTICLASS_PREREQUISITES", "MULTICLASS_PROFICIENCIES", "CLASS_START_EQUIP", "CLASS_KNOWN"];
// Ячейки без своей таблицы — по образцу класса того же типа в этой редакции.
var PACK_CASTER_SLOTS_FROM = { full: "Волшебник", half: "Паладин", "half-up": "Изобретатель", pact: "Колдун" };
var PACK_STAT_RU = { str: "СИЛ", dex: "ЛОВ", con: "ТЕЛ", int: "ИНТ", wis: "МУД", cha: "ХАР" };
function _packClassToTables(view, name, c, code) {
  view.CLASS_HIT_DICE[name] = c.hitDie;
  view.CLASS_FEATURES[name] = JSON.parse(JSON.stringify(c.features));
  view.SUBCLASSES[name] = [];
  view.SUBCLASS_LEVEL[name] = c.subclassLevel;
  if (c.asiLevels.length) view.ASI_LEVELS[name] = c.asiLevels.slice();
  var passive = { notes: "" };
  if (c.unarmoredDefense) passive.unarmoredDefense = c.unarmoredDefense;
  if (c.ritualCasting) passive.ritualCasting = true;
  view.CLASS_RESOURCES[name] = { resources: c.resources.map(function(r) { return Object.assign({}, r, { maxByLevel: Object.assign({}, r.maxByLevel) }); }), passive: passive };
  view.CLASS_CHOICES[name] = c.choices.map(function(ch) {
    var dict = {}, ids = Object.keys(ch.options), lim = false;
    ids.forEach(function(k) {
      var o = ch.options[k];
      dict[k] = { name: o.name, desc: o.desc };
      if (o.minLevel) { dict[k].req = { level: o.minLevel }; lim = true; }
    });
    var def = { id: ch.id, name: ch.name, icon: ch.icon, minLevel: ch.minLevel, type: ch.type, options: ids, optionsDict: dict, desc: ch.desc };
    if (lim) def.filterByReq = true;
    if (ch.countByLevel) {
      var t = ch.countByLevel;
      def.getCount = function(l) { return t[Math.max(1, Math.min(20, l || 1))] || 0; };
    }
    return def;
  });
  view.CASTER_TYPE[name] = c.caster;
  if (c.caster !== "none") {
    var from = c.slots ? null : view.SPELL_SLOTS_BY_LEVEL[PACK_CASTER_SLOTS_FROM[c.caster]];
    var slots = c.slots || from;
    if (slots) {
      var tbl = {};
      for (var l = 1; l <= 20; l++) if (slots[l]) tbl[l] = slots[l].slice();
      view.SPELL_SLOTS_BY_LEVEL[name] = tbl;
    }
    if (c.spellStat) view.CLASS_SPELL_STAT[name] = PACK_STAT_RU[c.spellStat];
    if (c.spellList) view.CLASS_SPELL_LIST_KEY[name] = c.spellList;
    if (c.prepare && c.spellStat) view.SPELL_PREP_CLASSES[name] = { stat: c.spellStat, formula: c.prepare };
    if (c.cantripsKnown || c.spellsKnown) view.CLASS_KNOWN[name] = { cantrips: c.cantripsKnown || null, spells: c.spellsKnown || null };
    if (c.cantripsKnown && view.SPELL_PREP_CLASSES[name]) view.SPELL_PREP_CLASSES[name].cantrips = c.cantripsKnown.slice();
  }
  if (c.equipment.length) view.CLASS_START_EQUIP[name] = c.equipment.slice();
  view.CLASS_SKILL_OPTIONS[name] = c.skills.from.slice();
  view.CLASS_SKILL_COUNT[name] = c.skills.count;
  view.CLASS_SKILL_MC_COUNT[name] = c.multiclass.proficiencies.skills;
  view.CLASS_ARMOR_PROFS[name] = { armor: c.armor.slice(), weapon: c.weapons.slice() };
  if (c.weaponsSpecific.length) view.CLASS_WEAPONS_SPECIFIC[name] = c.weaponsSpecific.slice();
  if (c.tools.fixed.length || c.tools.choices.length) view.CLASS_TOOLS[name] = JSON.parse(JSON.stringify(c.tools));
  if (c.languages.fixed.length || c.languages.choice) view.CLASS_LANGUAGES[name] = { fixed: c.languages.fixed.slice(), choice: c.languages.choice };
  view.CLASS_SAVE_PROFICIENCIES[name] = c.saves.slice();
  view.CLASS_SOURCE[name] = code;
  view.MULTICLASS_PREREQUISITES[name] = Object.assign({}, c.multiclass.requires);
  view.MULTICLASS_PROFICIENCIES[name] = JSON.parse(JSON.stringify(c.multiclass.proficiencies));
}
// Оружие включённых для персонажа пакетов — копии, имя с меткой пакета при совпадении.
function packWeapons(char, taken) {
  _packsSync();
  var seen = {}, out = [];
  (taken || []).forEach(function(w) { if (w && w.name) seen[w.name] = true; });
  PACKS.forEach(function(p) {
    if (!p.weapons.length || !charHasBook(char, "HB:" + p.id)) return;
    if (!char && p.edition !== "2014") return;
    p.weapons.forEach(function(w) {
      var name = seen[w.name] ? _packLabelName(w.name, p) : w.name;
      if (seen[name]) return;
      seen[name] = true;
      var c = {};
      Object.keys(w).forEach(function(k) { c[k] = w[k]; });
      c.name = name;
      c.homebrew = true;
      c.pack = p.id;
      out.push(c);
    });
  });
  return out;
}
// ХБП-6б: магпредметы включённых для персонажа пакетов — копии для каталога; taken — записи каталога книг
// (совпадение имени — метка пакета). id «pk-<хэш id пакета>-<номер>» только для выбора в каталоге.
function packItems(char, taken) {
  _packsSync();
  var seen = {}, out = [];
  (taken || []).forEach(function(it) { if (it && it.name) seen[it.name] = true; });
  PACKS.forEach(function(p) {
    if (!p.items || !p.items.length || !charHasBook(char, "HB:" + p.id)) return;
    if (!char && p.edition !== "2014") return;
    var h = _packIdHash(p.id);
    p.items.forEach(function(it, i) {
      var name = seen[it.name] ? _packLabelName(it.name, p) : it.name;
      if (seen[name]) return;
      seen[name] = true;
      var c = JSON.parse(JSON.stringify(it));
      c.name = name;
      c.id = "pk-" + h + "-" + i;
      c.pack = p.id;
      out.push(c);
    });
  });
  return out;
}
// Заклинания включённых для персонажа пакетов. id — ASCII (_spellIdArg вырезает остальное):
// «pk-<хэш id пакета>-<id в пакете>». Совпадение имени с базой или другим пакетом — метка пакета,
// запись с уже известным id (копия из файла персонажа) не дублируется.
var _packSpellCache = null;
function _packSpellSuffix(s, i) { return String(s.id == null ? "" : s.id).replace(/[^\w\-]/g, "") || "n" + i; }
function _packIdHash(s) {
  var h = 5381;
  for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
function _packSpellsAll() {
  _packsSync();
  var db = (typeof SPELL_DATABASE !== "undefined" && Array.isArray(SPELL_DATABASE)) ? SPELL_DATABASE : [];
  var c = _packSpellCache;
  if (c && c.packs === PACKS && c.db === db && c.len === db.length) return c.list;
  var names = {}, ids = {}, list = [];
  db.forEach(function(s) { if (s) { names[s.name] = true; ids[String(s.id)] = true; } });
  PACKS.forEach(function(p) {
    var h = _packIdHash(p.id);
    p.spells.forEach(function(s, i) {
      var id = "pk-" + h + "-" + _packSpellSuffix(s, i);
      if (ids[id]) return;
      var name = names[s.name] ? _packLabelName(s.name, p) : s.name;
      if (names[name]) return;
      names[name] = ids[id] = true;
      var cp = JSON.parse(JSON.stringify(s));
      cp.id = id;
      cp.name = name;
      cp.source = p.edition === "2024" ? "PH24" : "PH14";
      cp.homebrew = true;
      cp.pack = p.id;
      list.push(cp);
    });
  });
  _packSpellCache = { packs: PACKS, db: db, len: db.length, list: list };
  return list;
}
function packSpells(char) {
  return _packSpellsAll().filter(function(s) {
    return charHasBook(char, "HB:" + s.pack) && (char || packByCode("HB:" + s.pack).edition === "2014");
  });
}
// ХБП-7: свои навыки для листа — навыки включённых для персонажа пакетов и всё, чем персонаж уже владеет
// (выключенный или удалённый пакет — по копии в char.customSkills, с пометкой off). Совпадение имени
// со стандартным навыком или другим пакетом — метка пакета.
function charCustomSkillRows(char) {
  _packsSync();
  var std = {}, rows = [], byKey = {};
  ((typeof skills !== "undefined" && Array.isArray(skills)) ? skills : []).forEach(function(s) { std[s.name.toLowerCase()] = true; });
  var push = function(r) {
    if (byKey[r.key]) return;
    r.title = std[r.name.toLowerCase()] ? _packLabelName(r.name, { name: r.packName }) : r.name;
    std[r.title.toLowerCase()] = true;
    byKey[r.key] = r;
    rows.push(r);
  };
  var ed = char && char.edition === "2024" ? "2024" : "2014";
  PACKS.forEach(function(p) {
    if (!p.skills || !p.skills.length || p.edition !== ed || !charHasBook(char, "HB:" + p.id)) return;
    p.skills.forEach(function(s) {
      push({ key: p.id + ":" + s.id, pack: p.id, packName: p.name, name: s.name, stat: s.stat, desc: s.desc, passive: s.passive });
    });
  });
  var cs = char && char.customSkills;
  if (cs && typeof cs === "object") Object.keys(cs).forEach(function(k) {
    var e = cs[k];
    if (!e || !e.prof || byKey[k] || typeof e.name !== "string" || ["str", "dex", "con", "int", "wis", "cha"].indexOf(e.stat) < 0) return;
    var pid = k.split(":")[0], p = PACKS.find(function(x) { return x.id === pid; });
    push({ key: k, pack: pid, packName: p ? p.name : (e.packName || pid), name: e.name, stat: e.stat, desc: e.desc || "",
      passive: !!e.passive, off: !p ? "пакета нет" : (p.skills || []).some(function(s) { return pid + ":" + s.id === k; }) ? "пакет отключён" : "навыка нет в пакете" });
  });
  return rows;
}
// Владение/компетентность своим навыком; запись хранит копию имени и характеристики.
function setCustomSkill(char, row, field, on) {
  if (!char || !row) return;
  if (!char.customSkills || typeof char.customSkills !== "object" || Array.isArray(char.customSkills)) char.customSkills = {};
  var e = char.customSkills[row.key] || {};
  e[field] = !!on;
  if (field === "prof" && !on) e.expert = false;
  if (!e.prof && !e.expert) { delete char.customSkills[row.key]; return; }
  e.name = row.name; e.stat = row.stat; e.passive = !!row.passive; e.packName = row.packName;
  if (row.desc) e.desc = row.desc; else delete e.desc;
  char.customSkills[row.key] = e;
}
// Языки/инструменты (kind: "languages" | "tools") включённых для персонажа пакетов, кроме имён из каталога.
function packProfNames(char, kind) {
  _packsSync();
  var seen = {}, out = [];
  PACKS.forEach(function(p) {
    if (!p.profs || !Array.isArray(p.profs[kind]) || !charHasBook(char, "HB:" + p.id)) return;
    if (!char && p.edition !== "2014") return;
    p.profs[kind].forEach(function(n) {
      if (seen[n]) return;
      seen[n] = true;
      if (kind === "languages" ? findLangInCatalog(n) : findToolInCatalog(n)) return;
      out.push(n);
    });
  });
  return out;
}
// ХБП-5: билды пакета — формат character-builds.js, поля чистятся по белому списку.
var _PACK_STATS = ["str", "dex", "con", "int", "wis", "cha"];
var PACK_BUILD_ROLES = ["DPS", "Tank", "Support", "Control", "Utility"];
function _packStrList(v, n, max) {
  if (!Array.isArray(v)) return [];
  return v.filter(function(x) { return typeof x === "string" && x.trim(); }).slice(0, n).map(function(x) { return _packStr(x, max); });
}
function _packStatMap(v, lo, hi) {
  if (!v || typeof v !== "object") return null;
  var out = {}, any = false;
  _PACK_STATS.forEach(function(k) {
    var n = Math.round(Number(v[k]));
    if (v[k] != null && isFinite(n)) { out[k] = Math.max(lo, Math.min(hi, n)); any = true; }
  });
  return any ? out : null;
}
function _packStrMap(v, n, max) {
  var out = {};
  if (!v || typeof v !== "object" || Array.isArray(v)) return out;
  Object.keys(v).slice(0, n).forEach(function(k) {
    var key = _packStr(k, 60), x = v[k];
    if (!key) return;
    if (typeof x === "string" && x.trim()) out[key] = _packStr(x, max);
    else if (Array.isArray(x)) { var l = _packStrList(x, 20, max); if (l.length) out[key] = l; }
  });
  return out;
}
function packBuildClean(b, ed) {
  if (!b || typeof b !== "object" || Array.isArray(b)) return null;
  var title = _packStr(b.title, 80), cls = _packStr(b.className, 60);
  if (!title || !cls) return null;
  var diff = Math.round(Number(b.difficulty)) || 1;
  var ss = (b.startingSpells && typeof b.startingSpells === "object") ? b.startingSpells : {};
  var out = { id: _packSlug(b.id) || _packSlug(title) || "build", title: title, className: cls,
    subclass: _packStr(b.subclass, 80), race: _packStr(b.race, 80), background: _packStr(b.background, 80),
    role: PACK_BUILD_ROLES.indexOf(b.role) >= 0 ? b.role : "Utility", difficulty: Math.max(1, Math.min(3, diff)),
    summary: _packStr(b.summary, 500), skills: _packStrList(b.skills, 12, 60),
    startingEquipment: _packStrList(b.startingEquipment, 40, 80),
    startingSpells: { cantrips: _packStrList(ss.cantrips, 40, 80), known: _packStrList(ss.known, 60, 80), prepared: _packStrList(ss.prepared, 60, 80) },
    recommendedChoices: _packStrMap(b.recommendedChoices, 30, 60), levelUp: {} };
  if (ed === "2024") out.edition = "2024";
  var st = _packStatMap(b.stats, 3, 20);
  if (st) out.stats = st;
  if (typeof b.alignment === "string" && b.alignment.trim()) out.alignment = _packStr(b.alignment, 60);
  var gp = Number(b.startingMoney && b.startingMoney.gp);
  if (b.startingMoney && isFinite(gp) && gp >= 0) out.startingMoney = { gp: Math.min(Math.round(gp), 100000) };
  var lu = (b.levelUp && typeof b.levelUp === "object") ? b.levelUp : {};
  for (var lv = 1; lv <= 20; lv++) {
    var r = lu[lv];
    if (!r || typeof r !== "object") continue;
    var e = { headline: _packStr(r.headline, 200) };
    if (!e.headline) continue;
    if (typeof r.why === "string" && r.why.trim()) e.why = _packStr(r.why, 500);
    var feat = _packStr(r.feat, 60).replace(/[^\w\-]/g, "");
    if (feat) e.feat = feat;
    var asi = _packStatMap(r.asi, 1, 4);
    if (asi) e.asi = asi;
    var sa = _packStrList(r.spellsAdd, 10, 80);
    if (sa.length) e.spellsAdd = sa;
    out.levelUp[lv] = e;
  }
  if (ed === "2024") {
    out.speciesChoices = _packStrMap(b.speciesChoices, 20, 60);
    var bsc = (b.bgStatChoice && typeof b.bgStatChoice === "object") ? b.bgStatChoice : {};
    out.bgStatChoice = { mode: bsc.mode === "1+1+1" ? "1+1+1" : "2+1", alloc: _packStatMap(bsc.alloc, 0, 2) || {} };
    out.weaponMastery = _packStrList(b.weaponMastery, 10, 60);
  }
  var g = (b.guide && typeof b.guide === "object") ? b.guide : null;
  if (g && typeof g.pitch === "string" && g.pitch.trim()) {
    out.guide = { pitch: _packStr(g.pitch, 300), playstyle: _packStr(g.playstyle, 1000), synergy: _packStr(g.synergy, 500),
      strengths: _packStrList(g.strengths, 6, 200), weaknesses: _packStrList(g.weaknesses, 6, 200), tips: _packStrList(g.tips, 10, 300) };
  }
  return out;
}
// Билды всех установленных пакетов: id «pk-<хэш id пакета>-<id в пакете>», pack/packName — для метки.
var _packBuildCache = null;
function _packBuildsAll() {
  _packsSync();
  if (_packBuildCache && _packBuildCache.packs === PACKS) return _packBuildCache.list;
  var list = [];
  PACKS.forEach(function(p) {
    var h = _packIdHash(p.id);
    (p.builds || []).forEach(function(b) {
      var c = JSON.parse(JSON.stringify(b));
      c.id = "pk-" + h + "-" + b.id;
      c.pack = p.id;
      c.packName = p.name;
      if (p.edition === "2024") c.edition = "2024"; else delete c.edition;
      list.push(c);
    });
  });
  _packBuildCache = { packs: PACKS, list: list };
  return list;
}
// Списки выбора — только включённые пакеты; поиск по id (привязанный билд) — по всем установленным.
function packBuilds() {
  return _packBuildsAll().filter(function(b) { return bookGloballyOn("HB:" + b.pack); });
}
function packBuildById(id) {
  if (typeof id !== "string" || id.indexOf("pk-") !== 0) return null;
  return _packBuildsAll().find(function(b) { return b.id === id; }) || null;
}
// Черновик билда из персонажа: характеристики — без бонусов расы/предыстории/АСИ/черт (как в генераторе),
// навыки, снаряжение, заклинания, выборы класса; подкласс и черты — в план по уровням.
function charBuildDraft(char) {
  var ed = char.edition === "2024" ? "2024" : "2014";
  var stats = {};
  _PACK_STATS.forEach(function(k) {
    var bonus = typeof _agBonus === "function" ? _agBonus(char, k) : 0;
    stats[k] = Math.max(3, Math.min(20, ((char.stats && char.stats[k]) || 10) - bonus));
  });
  var sk = [];
  if (typeof skills !== "undefined" && char.skills) skills.forEach(function(s, i) { if (char.skills[i]) sk.push(s.name); });
  var eq = [], seenEq = {};
  var addEq = function(it) { var n = it && typeof it.name === "string" ? it.name.trim() : ""; if (n && !seenEq[n]) { seenEq[n] = true; eq.push(n); } };
  (char.weapons || []).forEach(addEq);
  if (char.inventory) Object.keys(char.inventory).forEach(function(k) { if (Array.isArray(char.inventory[k])) char.inventory[k].forEach(addEq); });
  var my = (char.spells && Array.isArray(char.spells.mySpells)) ? char.spells.mySpells : [];
  var prep = (char.spells && Array.isArray(char.spells.prepared)) ? char.spells.prepared : [];
  var ss = { cantrips: [], known: [], prepared: [] };
  my.forEach(function(s) {
    if (!s || !s.name) return;
    if (!s.level) ss.cantrips.push(s.name);
    else { ss.known.push(s.name); if (prep.indexOf(s.id) >= 0) ss.prepared.push(s.name); }
  });
  var levelUp = {};
  var subLv = (typeof edData === "function" && edData(char).SUBCLASS_LEVEL) ? edData(char).SUBCLASS_LEVEL[char.class] : 0;
  if (char.subclass && subLv) levelUp[subLv] = { headline: "Подкласс: " + char.subclass };
  (char.feats || []).forEach(function(f) {
    var lv = Math.round(Number(f && f.level));
    if (!f || !f.name || !(lv >= 1 && lv <= 20) || levelUp[lv]) return;
    levelUp[lv] = { headline: "Черта «" + f.name + "»", feat: f.id };
  });
  var cc = char.classChoices && char.classChoices[char.class];
  var raw = { title: char.name || char.class, className: char.class, subclass: char.subclass, race: char.race,
    background: char.background, alignment: char.alignment, stats: stats, skills: sk, startingEquipment: eq,
    startingSpells: ss, recommendedChoices: cc || {}, levelUp: levelUp, role: "Utility", difficulty: 2,
    speciesChoices: char.speciesChoices, bgStatChoice: char.bgStatChoice, weaponMastery: char.weaponMastery };
  return packBuildClean(raw, ed);
}
// План по уровням текстом: строка «4: +2 СИЛ» → levelUp[4].headline; feat черновика на том же уровне сохраняется.
function packBuildPlanText(levelUp) {
  return Object.keys(levelUp || {}).map(Number).sort(function(a, b) { return a - b; }).map(function(lv) {
    return lv + ": " + levelUp[lv].headline;
  }).join("\n");
}
function packBuildPlanParse(text, draftLevelUp) {
  var out = {};
  String(text || "").split(/\r?\n/).forEach(function(line) {
    var m = /^\s*(\d{1,2})\s*(?:[:.)\-—–]|ур\.?)\s*(.+)$/.exec(line);
    if (!m) return;
    var lv = parseInt(m[1], 10), h = m[2].trim();
    if (!(lv >= 1 && lv <= 20) || !h) return;
    var e = { headline: out[lv] ? out[lv].headline + "; " + h : h };
    var d = draftLevelUp && draftLevelUp[lv];
    if (d && d.feat) e.feat = d.feat;
    out[lv] = e;
  });
  return out;
}
// Сохранить билд в пакет: тот же id заменяет запись. Возвращает { ok, replaced, id } или { ok:false, error }.
function packAddBuild(packId, build) {
  var p = PACKS.find(function(x) { return x.id === packId; });
  if (!p) return { ok: false, error: "Пакет не найден" };
  var b = packBuildClean(build, p.edition);
  if (!b) return { ok: false, error: "У билда нет названия или класса" };
  var replaced = (p.builds || []).some(function(x) { return x.id === b.id; });
  if (!replaced && (p.builds || []).length >= PACK_LIMITS.builds) return { ok: false, error: "В пакете «" + p.name + "» уже " + PACK_LIMITS.builds + " билдов — больше не помещается" };
  var res = packEdit(packId, function(c) {
    if (!Array.isArray(c.builds)) c.builds = [];
    var i = c.builds.findIndex(function(x) { return x && x.id === b.id; });
    if (i >= 0) c.builds[i] = b; else c.builds.push(b);
  });
  if (!res.ok) return res;
  if (window.AppLog) AppLog.action("packs", "в пакет " + packId + " сохранён билд " + b.id);
  return { ok: true, replaced: replaced, id: "pk-" + _packIdHash(packId) + "-" + b.id };
}
function exportPack(id) {
  var p = PACKS.find(function(x) { return x.id === id; });
  if (!p) { showToast("Пакет не найден", "error"); return false; }
  var a = document.createElement("a");
  a.setAttribute("href", "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(p)));
  a.setAttribute("download", "pack_" + p.id + "_" + localDateStamp() + ".json");
  document.body.appendChild(a);
  a.click();
  a.remove();
  return true;
}
// ХБП-8: обмен ссылкой ?pack=. Пакет — JSON, сжатый deflate-raw (CompressionStream), в base64url
// с префиксом «1»; браузер без сжатия кладёт несжатый с префиксом «0». Длину режут мессенджеры и сервер.
var PACK_LINK_MAX = 6000;
function _b64urlFromBytes(bytes) {
  var s = "";
  for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function _bytesFromB64url(str) {
  var s = atob(str.replace(/-/g, "+").replace(/_/g, "/"));
  var out = new Uint8Array(s.length);
  for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}
function _packStreamBytes(bytes, Ctor) {
  var stream = new Blob([bytes]).stream().pipeThrough(new Ctor("deflate-raw"));
  return new Response(stream).arrayBuffer().then(function(b) { return new Uint8Array(b); });
}
function packLinkEncode(p) {
  var bytes = new TextEncoder().encode(JSON.stringify(p));
  if (typeof CompressionStream !== "function") return Promise.resolve("0" + _b64urlFromBytes(bytes));
  return _packStreamBytes(bytes, CompressionStream).then(function(z) { return "1" + _b64urlFromBytes(z); });
}
// Отклоняется с Error("nozip") — браузер не умеет распаковывать, иначе — ссылка повреждена.
function packLinkDecode(code) {
  return Promise.resolve().then(function() {
    code = String(code || "");
    if (code.length > PACK_LINK_MAX || !/^[01][A-Za-z0-9_-]+$/.test(code)) throw new Error("bad");
    var bytes = _bytesFromB64url(code.slice(1));
    if (code.charAt(0) === "0") return bytes;
    if (typeof DecompressionStream !== "function") throw new Error("nozip");
    return _packStreamBytes(bytes, DecompressionStream);
  }).then(function(b) {
    if (b.length > PACK_LIMITS.packChars) throw new Error("bad");
    return JSON.parse(new TextDecoder().decode(b));
  });
}
function packLinkUrl(code) {
  return location.origin + location.pathname + "?pack=" + code;
}
// Открытие ссылки: параметр снимаем из адреса (перезагрузка не спросит снова), дальше — как импорт файла.
function _consumeLaunchPack() {
  var m = /[?&]pack=([^&#]*)/.exec(location.search || "");
  if (!m) return null;
  try {
    var rest = location.search.replace(/([?&])pack=[^&]*&?/, "$1").replace(/[?&]$/, "");
    history.replaceState(history.state, "", location.pathname + rest + location.hash);
  } catch (e) {}
  var code = m[1];
  try { code = decodeURIComponent(code); } catch (e) {}
  return packLinkDecode(code).then(_importPackParsed, function(e) {
    showToast(e && e.message === "nozip" ? "Браузер не умеет распаковывать ссылку — попросите файл пакета"
      : "Ссылка на пакет повреждена или обрезана — попросите файл пакета", "error");
  });
}
// ХБП-3: правка пакетов. Всегда новый массив и новый объект пакета — кэши ХБП-2 сверяются по ссылке.
function packEdit(id, fn) {
  var idx = PACKS.findIndex(function(x) { return x.id === id; });
  if (idx < 0) return { ok: false, error: "Пакет не\u00a0найден" };
  var prev = PACKS[idx], copy = JSON.parse(JSON.stringify(prev));
  fn(copy);
  var ren = _packClassRenames(prev, copy), rren = _packRaceRenames(prev, copy);
  var r = _normalizePack(copy);
  if (r.error) return { ok: false, error: r.error };
  var moves = _packClassMoves(prev, ren), rmoves = _packRaceMoves(prev, rren);
  var next = PACKS.slice();
  next[idx] = r.pack;
  var res = savePacks(next);
  if (res.ok) moves.forEach(function(m) {
    var view = edData(m.c);
    var to = [m.to, _packLabelName(m.to, r.pack)].filter(function(n) { return view.CLASS_SOURCE[n] === "HB:" + r.pack.id; })[0];
    if (to) _charRenameClass(m.c, m.from, to);
  });
  if (res.ok) rmoves.forEach(function(m) {
    var rd = edData(m.c).RACE_DATA;
    var to = [m.to, _packLabelName(m.to, r.pack)].filter(function(n) { return rd[n] && rd[n].source === "HB:" + r.pack.id; })[0];
    if (to) _charRenameRace(m.c, m.from, to);
  });
  if (res.ok && (_syncPackCopies(r.pack) || moves.length || rmoves.length) && typeof saveToLocal === "function") saveToLocal();
  return res;
}
// Классы пакета, сменившие имя (тот же id): подклассы пакета переезжают за классом в копии пакета.
function _packClassRenames(prev, copy) {
  var out = [];
  (prev.classes || []).forEach(function(o) {
    var n = (copy.classes || []).find(function(k) { return k && k.id === o.id; });
    if (!n || typeof n.name !== "string" || n.name === o.name) return;
    out.push({ from: o.name, to: n.name });
    (copy.subclasses || []).forEach(function(s) { if (s && s.cls === o.name) s.cls = n.name; });
  });
  return out;
}
// ХБП-13б: расы пакета, сменившие имя (тот же id); билды пакета переезжают за расой.
function _packRaceRenames(prev, copy) {
  var out = [];
  (prev.races || []).forEach(function(o) {
    var n = (copy.races || []).find(function(k) { return k && k.id === o.id; });
    if (!n || typeof n.name !== "string" || n.name === o.name) return;
    out.push({ from: o.name, to: n.name });
    (copy.builds || []).forEach(function(b) { if (b && b.race === o.name) b.race = n.name; });
  });
  return out;
}
// Персонажи с расой этого пакета под старым именем (с меткой или без) — до сохранения, пока таблицы старые.
function _packRaceMoves(p, ren) {
  var out = [], list = (ren.length && typeof characters !== "undefined" && Array.isArray(characters)) ? characters : [];
  list.forEach(function(c) {
    if (!c || !c.race || (c.edition === "2024" ? "2024" : "2014") !== p.edition) return;
    var rd = edData(c).RACE_DATA;
    ren.forEach(function(x) {
      if (isCustomRace(x.to, c)) return;
      [x.from, _packLabelName(x.from, p)].forEach(function(n) {
        if (c.race === n && rd[n] && rd[n].source === "HB:" + p.id) out.push({ c: c, from: n, to: x.to });
      });
    });
  });
  return out;
}
// Персонажи, у которых выбран класс этого пакета под старым именем (с меткой или без), — до сохранения,
// пока таблицы ещё старые. Свой класс персонажа с новым именем перекрывает пакет — такого не трогаем.
function _packClassMoves(p, ren) {
  var out = [], list = (ren.length && typeof characters !== "undefined" && Array.isArray(characters)) ? characters : [];
  list.forEach(function(c) {
    if (!c || (c.edition === "2024" ? "2024" : "2014") !== p.edition) return;
    var view = edData(c), cn = [c.class].concat(Array.isArray(c.classes) ? c.classes.map(function(k) { return k && k.class; }) : []);
    ren.forEach(function(x) {
      if (isCustomClass(x.to, c)) return;
      [x.from, _packLabelName(x.from, p)].forEach(function(n) {
        if (cn.indexOf(n) >= 0 && view.CLASS_SOURCE[n] === "HB:" + p.id) out.push({ c: c, from: n, to: x.to });
      });
    });
  });
  return out;
}
// kind: "spells" | "weapons" | "subclasses"; запись с тем же именем заменяется.
function _packUpsert(list, entry, keepId) {
  var i = list.findIndex(function(x) { return x && x.name === entry.name; });
  if (keepId && i >= 0) entry.id = list[i].id;  // БОЙ-5: копии у персонажей связаны по id
  if (i >= 0) list[i] = entry; else list.push(entry);
}
function packAddEntry(id, kind, entry) {
  var p = PACKS.find(function(x) { return x.id === id; });
  if (!p) return { ok: false, error: "Пакет не\u00a0найден" };
  var has = p[kind].some(function(x) { return x && x.name === entry.name; });
  if (!has && p[kind].length >= PACK_LIMITS[kind]) return { ok: false, error: "В\u00a0пакете «" + p.name + "» уже " + PACK_LIMITS[kind] + " записей этого вида — больше не\u00a0помещается" };
  var res = packEdit(id, function(c) { _packUpsert(c[kind], JSON.parse(JSON.stringify(entry)), kind === "abilities"); });
  if (res.ok && window.AppLog) AppLog.action("packs", "в\u00a0пакет " + id + " сохранено: " + entry.name);
  return res;
}
function packName(id) {
  var p = PACKS.find(function(x) { return x.id === id; });
  return p ? p.name : id;
}
function createPack(name, edition) {
  name = _packStr(name, 120);
  if (!name) return { ok: false, error: "Введите название пакета" };
  var base = _packSlug(name) || "pack", id = base, n = 2;
  while (PACKS.some(function(x) { return x.id === id; })) id = base + "-" + n++;
  var r = _normalizePack({ format: PACK_FORMAT, version: PACK_FORMAT_VERSION, id: id, name: name, packVersion: "1", edition: edition });
  if (r.error) return { ok: false, error: r.error };
  var res = savePacks(PACKS.concat([r.pack]));
  if (!res.ok) return res;
  if (window.AppLog) AppLog.action("packs", "создан пакет " + id);
  return { ok: true, pack: r.pack };
}
// Удаление с «Отменить» в тосте: пакет возвращается на прежнее место.
function deletePack(id) {
  var idx = PACKS.findIndex(function(x) { return x.id === id; });
  if (idx < 0) return { ok: false, error: "Пакет не\u00a0найден" };
  var removed = PACKS[idx];
  var res = savePacks(PACKS.filter(function(x) { return x.id !== id; }));
  if (!res.ok) return res;
  if (window.AppLog) AppLog.action("packs", "удалён пакет " + id);
  showToast("Пакет «" + removed.name + "» удалён", "info", { label: "Отменить", onClick: function() {
    if (PACKS.some(function(x) { return x.id === id; })) return;
    var next = PACKS.slice();
    next.splice(Math.min(idx, next.length), 0, removed);
    var r = savePacks(next);
    if (!r.ok) { showToast(r.error, "error"); return; }
    if (typeof _renderHomebrewScreen === "function") _renderHomebrewScreen();
  } });
  return { ok: true };
}
// Селект «куда сохранить» в формах хоумбрю: первая опция (value "") остаётся из разметки,
// дальше пакеты редакции ed (null — все). Без пакетов или при правке ряд прячется.
function packTargetFill(selId, ed, hide) {
  var sel = document.getElementById(selId);
  if (!sel || !sel.options) return;
  while (sel.options.length > 1) sel.remove(1);
  sel.value = "";
  var list = PACKS.filter(function(p) { return !ed || p.edition === ed; });
  list.forEach(function(p) { sel.appendChild(new Option("в\u00a0пакет «" + p.name + "»" + (ed ? "" : " · " + p.edition), p.id)); });
  var row = document.getElementById(selId + "-row");
  if (row) row.classList.toggle("hidden", !!hide || !list.length);
}
// Своё хоумбрю персонажа: подклассы, оружие каталога, свои заклинания из «Моих заклинаний»,
// предметы инвентаря с настройкой, зарядами, эффектами или бонусом доспеха — кроме копий пакетов
// и имён каталога книг (если он загружен).
function charHomebrew(char) {
  var spells = (char && char.spells && Array.isArray(char.spells.mySpells)) ? char.spells.mySpells : [];
  var book = {}, items = [], inv = char && char.inventory;
  ((typeof window !== "undefined" && window.MAGIC_ITEMS) || []).forEach(function(m) { if (m && m.name) book[m.name] = true; });
  if (inv && typeof inv === "object") Object.keys(inv).forEach(function(cat) {
    if (!Array.isArray(inv[cat])) return;
    inv[cat].forEach(function(it) {
      if (!it || it.pack || book[it.name]) return;
      var magic = it.attunable || (parseInt(it.maxCharges, 10) || 0) > 0 || (Array.isArray(it.effects) && it.effects.length) || (it.armorBase && it.acBonus);
      var e = magic && packItemFromInv(it, cat);
      if (e) items.push(e);
    });
  });
  return {
    subclasses: customSubclassesClean(char && char.customSubclasses),
    classes: packClassesClean(char && char.customClasses),
    races: packRacesClean(char && char.customRaces),
    weapons: customWeaponsClean(char && char.customWeapons),
    spells: spells.filter(function(s) { return s && s.homebrew && _normalizeImportedSpell(s); }),
    items: packItemsClean(items),
    abilities: customAbilitiesClean(((char && Array.isArray(char.customAbilities)) ? char.customAbilities : []).filter(function(a) { return a && !a.pack; }), true)
  };
}
// Копирует хоумбрю персонажа в пакет (у персонажа оно остаётся). Возвращает { ok, added, skipped } или { ok:false, error }.
function extractCharHomebrew(char, packId) {
  var hb = charHomebrew(char), p = PACKS.find(function(x) { return x.id === packId; });
  if (!p) return { ok: false, error: "Пакет не\u00a0найден" };
  var added = 0, skipped = 0;
  var res = packEdit(packId, function(c) {
    ["classes", "races", "subclasses", "weapons", "spells", "items", "abilities"].forEach(function(kind) {
      if (!Array.isArray(c[kind])) c[kind] = [];
      hb[kind].forEach(function(e) {
        var has = c[kind].some(function(x) { return x && x.name === e.name; });
        if (!has && c[kind].length >= PACK_LIMITS[kind]) { skipped++; return; }
        _packUpsert(c[kind], JSON.parse(JSON.stringify(e)), kind === "abilities");
        added++;
      });
    });
  });
  if (!res.ok) return res;
  if (window.AppLog) AppLog.action("packs", "хоумбрю персонажа вынесено в\u00a0пакет " + packId + ": " + added);
  return { ok: true, added: added, skipped: skipped };
}

// ХБП-4: персонаж ↔ пакет. Копии у персонажа — заклинания в mySpells и оружие листа с полем pack;
// подкласс берётся из пакета по имени. char.packs — [{id, packVersion}] использованных пакетов.
function _charSubclassNames(c) {
  var out = [];
  if (c && typeof c.subclass === "string" && c.subclass) out.push(c.subclass);
  if (c && Array.isArray(c.classes)) c.classes.forEach(function(k) {
    if (k && typeof k.subclass === "string" && k.subclass && out.indexOf(k.subclass) < 0) out.push(k.subclass);
  });
  return out;
}
function _charRenameSubclass(c, from, to) {
  if (from === to) return;
  if (c.subclass === from) c.subclass = to;
  if (Array.isArray(c.classes)) c.classes.forEach(function(k) { if (k && k.subclass === from) k.subclass = to; });
}
function _packWeaponFor(p, name) {
  return p.weapons.find(function(w) { return w.name === name || _packLabelName(w.name, p) === name; }) || null;
}
function _packItemFor(p, name) {
  return (p.items || []).find(function(it) { return it.name === name || _packLabelName(it.name, p) === name; }) || null;
}
// Копия магпредмета пакета в инвентаре ← механика записи пакета; имя, количество, место, настройка
// (attuned), текущие заряды и описание остаются персонажа. Возвращает true, если что-то изменилось.
function _packItemSync(it, pe) {
  var before = JSON.stringify(it);
  it.weight = pe.weight;
  if (pe.attune) it.attunable = true; else { delete it.attunable; delete it.attuned; }
  if (pe.charges) {
    var cur = it.charges == null || it.charges === "" ? pe.charges : (parseInt(it.charges, 10) || 0);
    it.maxCharges = pe.charges;
    it.charges = Math.max(0, Math.min(pe.charges, cur));
    it.recharge = pe.recharge;
  } else { delete it.maxCharges; delete it.charges; delete it.recharge; }
  if (pe.armorBase) {
    it.armorBase = pe.armorBase;
    if (pe.acBonus) it.acBonus = pe.acBonus; else delete it.acBonus;
  } else { delete it.armorBase; delete it.acBonus; }
  if (pe.effects) it.effects = JSON.parse(JSON.stringify(pe.effects)); else delete it.effects;
  return JSON.stringify(it) !== before;
}
// Что персонаж берёт из установленных пакетов: { id: { p, spells, weapons, subclasses } } — записи пакета.
function _charPackUse(char) {
  _packsSync();
  var use = {};
  var get = function(id) {
    if (use[id]) return use[id];
    var p = PACKS.find(function(x) { return x.id === id; });
    return p ? (use[id] = { p: p, spells: [], weapons: [], subclasses: [], builds: [], items: [], skills: [], abilities: [], classes: [], races: [], injuries: [] }) : null;
  };
  var add = function(list, e) { if (e && list.indexOf(e) < 0) list.push(e); };
  var my = (char && char.spells && Array.isArray(char.spells.mySpells)) ? char.spells.mySpells : [];
  my.forEach(function(s) {
    var u = s && s.pack && get(s.pack);
    if (!u) return;
    var h = _packIdHash(u.p.id);
    add(u.spells, u.p.spells.find(function(ps, i) { return "pk-" + h + "-" + _packSpellSuffix(ps, i) === String(s.id); }));
  });
  ((char && Array.isArray(char.weapons)) ? char.weapons : []).forEach(function(w) {
    var u = w && w.pack && get(w.pack);
    if (u) add(u.weapons, _packWeaponFor(u.p, w.name));
  });
  var inv = char && char.inventory;
  if (inv && typeof inv === "object") Object.keys(inv).forEach(function(cat) {
    if (Array.isArray(inv[cat])) inv[cat].forEach(function(it) {
      var u = it && it.pack && get(it.pack);
      if (u) add(u.items, _packItemFor(u.p, it.name));
    });
  });
  ((char && Array.isArray(char.customAbilities)) ? char.customAbilities : []).forEach(function(a) {  // БОЙ-5
    var u = a && a.pack && get(a.pack);
    if (u) add(u.abilities, (u.p.abilities || []).find(function(x) { return x.id === a.packAb; }));
  });
  var cs = char && char.customSkills;
  if (cs && typeof cs === "object") Object.keys(cs).forEach(function(k) {
    var i = k.indexOf(":"), u = i > 0 && cs[k] && cs[k].prof && get(k.slice(0, i));
    if (u) add(u.skills, (u.p.skills || []).find(function(s) { return s.id === k.slice(i + 1); }));
  });
  var names = _charSubclassNames(char);
  if (names.length) {
    var view = edData(char);
    names.forEach(function(n) {
      var src = view.SUBCLASS_SOURCE[n];
      var u = typeof src === "string" && src.indexOf("HB:") === 0 && get(src.slice(3));
      if (u) add(u.subclasses, u.p.subclasses.find(function(s) { return s.name === n || _packLabelName(s.name, u.p) === n; }));
    });
  }
  var cls = [];  // ХБП-10б: класс пакета берётся по имени, как подкласс
  if (char && typeof char.class === "string" && char.class) cls.push(char.class);
  if (char && Array.isArray(char.classes)) char.classes.forEach(function(k) {
    if (k && typeof k.class === "string" && k.class && cls.indexOf(k.class) < 0) cls.push(k.class);
  });
  if (cls.length) {
    var csrc = edData(char).CLASS_SOURCE || {};
    cls.forEach(function(n) {
      var src = csrc[n], u = typeof src === "string" && src.indexOf("HB:") === 0 && get(src.slice(3));
      if (u) add(u.classes, (u.p.classes || []).find(function(c) { return c.name === n || _packLabelName(c.name, u.p) === n; }));
    });
  }
  var rsrc = char && typeof char.race === "string" && char.race && edData(char).RACE_DATA[char.race];  // ХБП-13б: раса пакета
  var ru = rsrc && typeof rsrc.source === "string" && rsrc.source.indexOf("HB:") === 0 && get(rsrc.source.slice(3));
  if (ru) add(ru.races, (ru.p.races || []).find(function(r) { return r.name === char.race || _packLabelName(r.name, ru.p) === char.race; }));
  ((char && Array.isArray(char.injuries)) ? char.injuries : []).forEach(function(i) {  // ХБП-12б
    var u = i && i.pack && get(i.pack);
    if (u) add(u.injuries, (u.p.injuries || []).find(function(x) { return x.name === i.name; }));
  });
  var bid = char && typeof char.buildId === "string" && char.buildId.indexOf("pk-") === 0 ? char.buildId : "";
  if (bid) PACKS.forEach(function(p) {
    var h = _packIdHash(p.id), b = (p.builds || []).find(function(x) { return "pk-" + h + "-" + x.id === bid; });
    if (b) add(get(p.id).builds, b);
  });
  Object.keys(use).forEach(function(id) {
    var u = use[id];
    if (!u.spells.length && !u.weapons.length && !u.subclasses.length && !u.builds.length && !u.items.length && !u.skills.length && !u.abilities.length && !u.classes.length && !u.races.length && !u.injuries.length) delete use[id];
  });
  return use;
}
function _charPacksClean(list) {
  if (!Array.isArray(list)) return [];
  var seen = {};
  return list.filter(function(r) { return r && typeof r === "object"; }).map(function(r) {
    return { id: _packSlug(r.id), packVersion: _packStr(r.packVersion, 20) || "1" };
  }).filter(function(r) {
    if (!r.id || seen[r.id]) return false;
    seen[r.id] = true;
    return true;
  }).slice(0, 50);
}
// Пересобирает char.packs: установленные пакеты — по использованию и с их версией, неустановленные — как были.
function _charPacksStamp(char) {
  if (!char) return [];
  var use = _charPackUse(char);
  var out = Object.keys(use).map(function(id) { return { id: id, packVersion: use[id].p.packVersion }; });
  _charPacksClean(char.packs).forEach(function(r) {
    if (!use[r.id] && !PACKS.some(function(p) { return p.id === r.id; })) out.push(r);
  });
  char.packs = out;
  return out;
}
// Нужная часть пакетов для файла персонажа: только записи, которые он использует.
function _charPackParts(char) {
  _charPacksStamp(char);
  var use = _charPackUse(char);
  return Object.keys(use).map(function(id) {
    var u = use[id], p = u.p, cp = function(x) { return JSON.parse(JSON.stringify(x)); };
    return { id: p.id, name: p.name, author: p.author, packVersion: p.packVersion, edition: p.edition,
      spells: u.spells.map(function(s) { var c = cp(s); c.id = _packSpellSuffix(s, p.spells.indexOf(s)); return c; }),
      weapons: u.weapons.map(cp), subclasses: u.subclasses.map(cp), builds: u.builds.map(cp), items: u.items.map(cp), skills: u.skills.map(cp), abilities: u.abilities.map(cp),
      classes: u.classes.map(cp), races: u.races.map(cp), injuries: u.injuries.map(cp), injuryDie: p.injuryDie };
  });
}
function _mergePackParts(lists) {
  var byId = {}, out = [];
  lists.forEach(function(list) {
    list.forEach(function(part) {
      var m = byId[part.id];
      if (!m) { byId[part.id] = part; out.push(part); return; }
      ["spells", "weapons", "subclasses", "builds", "items", "skills", "abilities", "classes", "races", "injuries"].forEach(function(k) {
        if (!m[k]) m[k] = [];
        (part[k] || []).forEach(function(e) {
          if (!m[k].some(function(x) { return k === "builds" || k === "skills" || k === "abilities" ? x.id === e.id : x.name === e.name; })) m[k].push(e);
        });
      });
    });
  });
  return out;
}
// Копии пакета у персонажей → текущее содержимое пакета. Заклинание заменяется целиком (id тот же);
// у оружия листа — поля каталога, имя, магический бонус и владение остаются персонажа.
// Записи, которых в пакете больше нет, остаются как есть. Возвращает число изменённых персонажей.
var _PACK_WEAPON_SYNC = ["stat", "damage", "type", "range", "notes", "category", "kind", "cost", "weight"];
function _syncPackCopies(p, chars) {
  var list = chars || ((typeof characters !== "undefined" && Array.isArray(characters)) ? characters : []);
  var fresh = _packSpellsAll().filter(function(s) { return s.pack === p.id; });
  var touched = 0;
  list.forEach(function(c) {
    if (!c) return;
    var hit = false, used = false;
    var my = c.spells && c.spells.mySpells;
    if (Array.isArray(my)) my.forEach(function(s, i) {
      if (!s || s.pack !== p.id) return;
      used = true;
      var ns = fresh.find(function(x) { return x.id === s.id; });
      if (!ns) return;
      var cp = JSON.parse(JSON.stringify(ns));
      if (s.grantedBy) cp.grantedBy = s.grantedBy;
      if (JSON.stringify(cp) !== JSON.stringify(s)) { my[i] = cp; hit = true; }
    });
    if (Array.isArray(c.weapons)) c.weapons.forEach(function(w) {
      if (!w || w.pack !== p.id) return;
      used = true;
      var pw = _packWeaponFor(p, w.name);
      if (!pw) return;
      _PACK_WEAPON_SYNC.forEach(function(k) { if (w[k] !== pw[k]) { w[k] = pw[k]; hit = true; } });
      w.statName = w.stat === "dex" ? "ЛОВ" : "СИЛ";
    });
    var inv = c.inventory;
    if (inv && typeof inv === "object") Object.keys(inv).forEach(function(cat) {
      if (Array.isArray(inv[cat])) inv[cat].forEach(function(it) {
        if (!it || it.pack !== p.id) return;
        used = true;
        var pe = _packItemFor(p, it.name);
        if (pe && _packItemSync(it, pe)) hit = true;
      });
    });
    var cs = c.customSkills;
    if (cs && typeof cs === "object") Object.keys(cs).forEach(function(k) {
      if (k.indexOf(p.id + ":") !== 0 || !cs[k]) return;
      used = true;
      var ps = (p.skills || []).find(function(s) { return s.id === k.slice(p.id.length + 1); }), e = cs[k];
      if (!ps) return;
      var before = JSON.stringify(e);
      e.name = ps.name; e.stat = ps.stat; e.passive = ps.passive; e.packName = p.name;
      if (ps.desc) e.desc = ps.desc; else delete e.desc;
      if (JSON.stringify(e) !== before) hit = true;
    });
    if (Array.isArray(c.customAbilities)) c.customAbilities.forEach(function(a, i) {  // БОЙ-5: id у персонажа прежний — на нём отметки
      if (!a || a.pack !== p.id) return;
      used = true;
      var pa = (p.abilities || []).find(function(x) { return x.id === a.packAb; });
      if (!pa) return;
      var na = Object.assign(JSON.parse(JSON.stringify(pa)), { id: a.id, pack: a.pack, packAb: a.packAb });
      if (JSON.stringify(na) !== JSON.stringify(a)) { c.customAbilities[i] = na; hit = true; }
    });
    if (Array.isArray(c.classes) && (c.edition === "2024" ? "2024" : "2014") === p.edition) c.classes.forEach(function(k) {
      var pc = k && (p.classes || []).find(function(x) { return x.name === k.class || _packLabelName(x.name, p) === k.class; });
      if (!pc) return;
      used = true;  // ХБП-10б: у персонажа от класса пакета хранится только кость хитов
      if (k.hitDie !== pc.hitDie && edData(c).CLASS_SOURCE[k.class] === "HB:" + p.id) { k.hitDie = pc.hitDie; hit = true; }
    });
    if (c.race && !isCustomRace(c.race, c) && (c.edition === "2024" ? "2024" : "2014") === p.edition && (p.races || []).some(function(x) { return x.name === c.race || _packLabelName(x.name, p) === c.race; })) used = true;  // ХБП-13б
    if (Array.isArray(c.injuries)) c.injuries.forEach(function(i) {  // ХБП-12б: у травмы персонажа остаются id и сутки
      if (!i || i.pack !== p.id) return;
      used = true;
      var pi = (p.injuries || []).find(function(x) { return x.name === i.name; });
      if (!pi) return;
      var before = JSON.stringify(i);
      i.desc = pi.desc; i.effects = JSON.parse(JSON.stringify(pi.effects));
      if (pi.daily) { i.daily = true; i.days = i.days || 0; } else { delete i.daily; delete i.days; }
      if (JSON.stringify(i) !== before) hit = true;
    });
    if (hit) touched++;
    if (used || (Array.isArray(c.packs) && c.packs.some(function(r) { return r && r.id === p.id; }))) _charPacksStamp(c);
  });
  return touched;
}
// Части пакетов из файла персонажа (после добавления персонажей). Известный пакет не старее файла —
// копии подтягиваются к установленному. Неизвестный — подкласс и оружие сразу кладутся персонажу
// своими (лист работает без пакета), и спрашиваем «Добавить пакет?»: согласие ставит пакет из частей
// и убирает эти копии. Возвращает хвост тоста.
function _importCharPackParts(parsed, chars) {
  var parts = (parsed && Array.isArray(parsed.packParts)) ? parsed.packParts : [];
  var fresh = [], newer = [];
  parts.forEach(function(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return;
    var r = _normalizePack(Object.assign({}, raw, { format: PACK_FORMAT, version: PACK_FORMAT_VERSION }));
    if (!r.pack || _packChars(r.pack) > PACK_LIMITS.packChars) return;
    var p = r.pack, have = PACKS.find(function(x) { return x.id === p.id; });
    if (!have) { if (!fresh.some(function(x) { return x.id === p.id; })) fresh.push(p); return; }
    _packFixClassNames(chars, have, p);
    _packFixRaceNames(chars, have, p);
    _packFixSubclassNames(chars, have, p);
    if (_packVersionCmp(p.packVersion, have.packVersion) > 0) newer.push("«" + have.name + "» v" + p.packVersion);
    else _syncPackCopies(have, chars);
  });
  var note = newer.length ? " · у персонажа пакет новее установленного: " + newer.join(", ") : "";
  if (!fresh.length) return note;
  var local = [];
  fresh.forEach(function(p) {
    chars.forEach(function(c) {
      if ((c.edition === "2024" ? "2024" : "2014") !== p.edition) return;
      var rec = { c: c, subs: [], weps: [], cls: [], races: [] }, names = _charSubclassNames(c), clsTo = {};
      var cn = [c.class].concat(Array.isArray(c.classes) ? c.classes.map(function(k) { return k && k.class; }) : []);
      (p.classes || []).forEach(function(k) {  // ХБП-10в: класс пакета — своим классом персонажа
        var lbl = _packLabelName(k.name, p), view = edData(c);
        var nm = cn.indexOf(lbl) >= 0 ? lbl : (cn.indexOf(k.name) >= 0 && !(k.name in view.CLASS_HIT_DICE)) ? k.name : null;
        if (!nm || isCustomClass(nm, c) || nm in view.CLASS_HIT_DICE) return;
        var e = JSON.parse(JSON.stringify(k));
        e.name = nm;
        c.customClasses = (Array.isArray(c.customClasses) ? c.customClasses : []).concat([e]);
        clsTo[k.name] = nm;
        rec.cls.push(nm);
      });
      (p.races || []).forEach(function(r) {  // ХБП-13в: раса пакета — своей расой персонажа
        var lbl = _packLabelName(r.name, p), rd = edData(c).RACE_DATA;
        var nm = c.race === lbl ? lbl : (c.race === r.name && !(r.name in rd)) ? r.name : null;
        if (!nm || isCustomRace(nm, c) || nm in rd) return;
        var e = JSON.parse(JSON.stringify(r));
        e.name = nm;
        c.customRaces = (Array.isArray(c.customRaces) ? c.customRaces : []).concat([e]);
        rec.races.push(nm);
      });
      p.subclasses.forEach(function(s) {
        var lbl = _packLabelName(s.name, p);
        var nm = names.indexOf(s.name) >= 0 ? s.name : names.indexOf(lbl) >= 0 ? lbl : null;
        if (!nm || isCustomSubclass(nm, c)) return;
        var to = nm;
        if (to in edData(c).SUBCLASS_FEATURES) to = lbl;
        if (to in edData(c).SUBCLASS_FEATURES) return;
        if (!Array.isArray(c.customSubclasses)) c.customSubclasses = [];
        c.customSubclasses.push({ name: to, cls: clsTo[s.cls] || s.cls, homebrew: true, features: JSON.parse(JSON.stringify(s.features)) });
        _charRenameSubclass(c, nm, to);
        rec.subs.push(to);
      });
      (Array.isArray(c.weapons) ? c.weapons : []).forEach(function(w) {
        var pw = w && w.pack === p.id && _packWeaponFor(p, w.name);
        if (!pw) return;
        if (!Array.isArray(c.customWeapons)) c.customWeapons = [];
        if (c.customWeapons.some(function(x) { return x && x.name === w.name; })) return;
        var e = JSON.parse(JSON.stringify(pw));
        e.name = w.name;
        c.customWeapons.push(e);
        rec.weps.push(w.name);
      });
      local.push(rec);
    });
  });
  var many = fresh.length > 1;
  var list = fresh.map(function(p) { return "«" + p.name + "»" + (p.author ? " от " + p.author : "") + " (" + _packSummary(p) + ")"; }).join(", ");
  showConfirmModal(many ? "Пакеты хоумбрю" : "Пакет хоумбрю",
    "В файле хоумбрю из " + (many ? "пакетов, которых" : "пакета, которого") + " у вас нет: " + list +
    ". Добавить " + (many ? "их" : "его") + " — только части, нужные персонажу? Без пакета персонаж тоже работает: хоумбрю останется у него своим.",
    function() {
      var res = savePacks(PACKS.concat(fresh));
      if (!res.ok) { showToast(res.error, "error"); return; }
      local.forEach(function(r) {
        var c = r.c;
        if (Array.isArray(c.customSubclasses)) c.customSubclasses = c.customSubclasses.filter(function(s) { return !s || r.subs.indexOf(s.name) < 0; });
        if (Array.isArray(c.customWeapons)) c.customWeapons = c.customWeapons.filter(function(w) { return !w || r.weps.indexOf(w.name) < 0; });
        if (r.cls.length && Array.isArray(c.customClasses)) c.customClasses = c.customClasses.filter(function(k) { return !k || r.cls.indexOf(k.name) < 0; });
        if (r.races.length && Array.isArray(c.customRaces)) c.customRaces = c.customRaces.filter(function(k) { return !k || r.races.indexOf(k.name) < 0; });
      });
      fresh.forEach(function(p) { _packFixClassNames(chars, p, p); _packFixRaceNames(chars, p, p); _packFixSubclassNames(chars, p, p); _syncPackCopies(p, chars); });
      if (window.AppLog) AppLog.action("packs", "из файла персонажа добавлены пакеты: " + fresh.map(function(p) { return p.id; }).join(", "));
      saveToLocal();
      if (typeof renderCharacterList === "function") renderCharacterList();
      showToast((many ? "Пакеты добавлены" : "Пакет добавлен") + " — только части из файла. Полный пакет — у его автора", "success");
    }, "Добавить", { danger: false, icon: "import" });
  return note;
}
// Подкласс пакета у персонажа — под тем именем, под которым он виден здесь (с меткой пакета или без).
// part — записи из файла: их имена у персонажа означают именно подкласс пакета.
// Класс пакета у персонажа — под именем, под которым он виден здесь; вместе с именем переезжают
// выборы класса, ASI и привязка своих подклассов.
function _packFixClassNames(chars, p, part) {
  if (!part.classes || !part.classes.length) return;
  chars.forEach(function(c) {
    if (!c || (c.edition === "2024" ? "2024" : "2014") !== p.edition) return;
    var view = edData(c);
    part.classes.forEach(function(k) {
      var lbl = _packLabelName(k.name, p);
      var to = [k.name, lbl].filter(function(n) { return view.CLASS_SOURCE[n] === "HB:" + p.id; })[0];
      if (!to) return;
      [k.name, lbl].forEach(function(n) {  // класс книги с тем же именем не трогаем
        var src = view.CLASS_SOURCE[n];
        if (!(n in view.CLASS_HIT_DICE) || (src && src.indexOf("HB:") === 0)) _charRenameClass(c, n, to);
      });
    });
  });
}
// ХБП-13б: раса пакета у персонажа — под именем, под которым она видна здесь (с меткой пакета или без).
function _packFixRaceNames(chars, p, part) {
  if (!part.races || !part.races.length) return;
  chars.forEach(function(c) {
    if (!c || !c.race || (c.edition === "2024" ? "2024" : "2014") !== p.edition) return;
    var view = edData(c);
    part.races.forEach(function(r) {
      var lbl = _packLabelName(r.name, p);
      var to = [r.name, lbl].filter(function(n) { return view.RACE_DATA[n] && view.RACE_DATA[n].source === "HB:" + p.id; })[0];
      if (!to || (c.race !== r.name && c.race !== lbl)) return;
      var cd = view.RACE_DATA[c.race], src = cd && cd.source;
      if (!cd || (typeof src === "string" && src.indexOf("HB:") === 0)) _charRenameRace(c, c.race, to);  // раса книги с тем же именем не трогается
    });
  });
}
function _charRenameRace(c, from, to) {
  if (from === to) return;
  if (c.race === from) c.race = to;
  if (c.appliedRace === from) c.appliedRace = to;
}
function _charRenameClass(c, from, to) {
  if (from === to) return;
  if (c.class === from) c.class = to;
  if (Array.isArray(c.classes)) c.classes.forEach(function(k) { if (k && k.class === from) k.class = to; });
  ["classChoices", "asiUsed"].forEach(function(f) {
    var m = c[f];
    if (m && typeof m === "object" && from in m && !(to in m)) { m[to] = m[from]; delete m[from]; }
  });
  if (Array.isArray(c.customSubclasses)) c.customSubclasses.forEach(function(s) { if (s && s.cls === from) s.cls = to; });
}
function _packFixSubclassNames(chars, p, part) {
  chars.forEach(function(c) {
    if ((c.edition === "2024" ? "2024" : "2014") !== p.edition) return;
    var names = _charSubclassNames(c);
    if (!names.length) return;
    var view = edData(c);
    part.subclasses.forEach(function(s) {
      var lbl = _packLabelName(s.name, p);
      var to = [s.name, lbl].filter(function(n) { return view.SUBCLASS_SOURCE[n] === "HB:" + p.id; })[0];
      if (!to) return;
      names.forEach(function(n) { if (n === s.name || n === lbl) _charRenameSubclass(c, n, to); });
    });
  });
}
