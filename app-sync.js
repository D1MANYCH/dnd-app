// SYNC-1/3: вход через Google и синхронизация с файлом в скрытой папке приложения на Диске.
// Включается входом через Google; что хранится — privacy.html.

var SYNC_CLIENT_ID = "756417920081-9s625rqlg5kv9o2rue4q9sp2831koaiu.apps.googleusercontent.com";
var SYNC_SCOPE = "https://www.googleapis.com/auth/drive.appdata";
var SYNC_FILE = "dnd-sync.json";
var SYNC_DATA_KEY = "dnd_sync_state";
var SYNC_DELAY = 5000;
var SYNC_AUTH_KEY = "dnd_sync_auth";
var SYNC_STATE_KEY = "dnd_sync_oauth_state";
var SYNC_PKCE_KEY = "dnd_sync_pkce";
var SYNC_EMAIL_KEY = "dnd_sync_email";
// Сервер входа (server/auth): продлевает часовой ключ. Пусто — вход на час, как без сервера.
// Адрес должен быть и в connect-src (CSP, index.html).
var SYNC_SERVER = "https://dnd-auth.d1manych.workers.dev";
var SYNC_POLL = 45000;
var _syncNotice = "";
var _syncStatus = "";
var _syncTimer = null;
var _syncBusy = false;
var _syncAgain = false;
var _syncApplying = false;
var _syncPaused = false;
var _syncCorrupt = false;
var _syncExpiredToast = false;
var _syncDupeChoice;
var _syncSigning = false;
var _syncServerDown = false;
var _syncRenewing = null;
var _syncSeen = "";

// Персонаж изменён на двух устройствах: сообщать о замене (dnd_sync_notice, по умолчанию вкл.),
// оставлять вторую версию в списке (dnd_sync_copy, по умолчанию выкл.). Настройки — свои на каждом устройстве.
function _getSyncNotice() { try { return localStorage.getItem("dnd_sync_notice") !== "0"; } catch (e) { return true; } }
function _getSyncCopy() { try { return localStorage.getItem("dnd_sync_copy") === "1"; } catch (e) { return false; } }
function setSyncNotice(on) { try { localStorage.setItem("dnd_sync_notice", on ? "1" : "0"); } catch (e) {} _syncPrefButtons(); }
function setSyncCopy(on) { try { localStorage.setItem("dnd_sync_copy", on ? "1" : "0"); } catch (e) {} _syncPrefButtons(); }
function _syncPrefButtons() {
  [["data-sync-notice-btn", _getSyncNotice()], ["data-sync-copy-btn", _getSyncCopy()]].forEach(function(p) {
    document.querySelectorAll("[" + p[0] + "]").forEach(function(b) {
      b.classList.toggle("is-active", b.getAttribute(p[0]) === (p[1] ? "on" : "off"));
    });
  });
}
function _syncConflictText(conflicts) {
  var out = _getSyncNotice() ? conflicts.filter(function(c) { return c.winner; }).map(function(c) {
    return "«" + c.name + "»: новее версия с " + (c.winner === "local" ? "этого устройства" : c.device);
  }) : [];
  var copies = conflicts.filter(function(c) { return !c.winner; }).map(function(c) { return "«" + c.name + "»"; });
  if (copies.length) out.push("Создана копия " + copies.join(", "));
  return out.join(". ");
}

function _syncLog(level, msg) {
  try { if (window.AppLog && AppLog[level]) AppLog[level]("sync", msg); } catch (e) {}
}

function _syncEnabled() {
  return !!_syncGetAuth() || !!_syncLoadState().lastAt;
}

function _syncRedirectUri() {
  return location.origin + location.pathname.replace(/[^\/]*$/, "");
}

function _syncDevice() {
  var ua = navigator.userAgent || "";
  if (/iPhone|iPad|iPod/.test(ua)) return "iPhone/iPad";
  if (/Android/.test(ua)) return "Android";
  return "ПК";
}

function _syncGetAuth() {
  try {
    var a = JSON.parse(localStorage.getItem(SYNC_AUTH_KEY) || "null");
    return a && a.token ? a : null;
  } catch (e) { return null; }
}

function _syncSetAuth(a) {
  try {
    if (a) localStorage.setItem(SYNC_AUTH_KEY, JSON.stringify(a));
    else localStorage.removeItem(SYNC_AUTH_KEY);
  } catch (e) {}
}

function _syncTokenValid(a) {
  return !!(a && a.token && a.exp > Date.now() + 30000);
}

// Вход действует: часовой ключ ещё жив или его можно продлить через сервер.
function _syncSignedIn(a) {
  return _syncTokenValid(a) || !!(a && a.session && SYNC_SERVER);
}

// Ответ сервера входа; ошибки: { auth } — войти заново, { denied } — нет доступа к папке, { server } — сервер недоступен.
function _syncServerCall(path, body, ms) {
  var ctl = typeof AbortController === "function" ? new AbortController() : null;
  var timer = setTimeout(function() { if (ctl) ctl.abort(); }, ms || 15000);
  // text/plain — без предварительного запроса OPTIONS
  return fetch(SYNC_SERVER + path, {
    method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(body || {}), signal: ctl ? ctl.signal : undefined
  }).then(function(r) {
    if (r.status === 401) throw { auth: true };
    if (r.status === 403 && path === "/token") throw { denied: true };
    if (!r.ok) throw { server: true };
    return r.json();
  }).then(function(j) { clearTimeout(timer); return j; }, function(e) {
    clearTimeout(timer);
    throw e && (e.auth || e.denied) ? e : { server: true };
  });
}

// Действующий ключ доступа; истёкший продлевается одним запросом на всех ожидающих.
function _syncEnsureAuth() {
  var a = _syncGetAuth();
  if (_syncTokenValid(a)) return Promise.resolve(a);
  if (!_syncSignedIn(a)) return Promise.reject({ auth: true });
  if (_syncRenewing) return _syncRenewing;
  function same() { var c = _syncGetAuth(); return c && c.session === a.session ? c : null; }
  _syncRenewing = _syncServerCall("/refresh", { session: a.session }).then(function(j) {
    if (!j || !j.access_token) throw { server: true };
    _syncServerDown = false;
    var c = same();
    if (!c) throw { auth: true };  // за время запроса вышли из аккаунта
    c.token = j.access_token;
    c.exp = Date.now() + (parseInt(j.expires_in, 10) || 3600) * 1000;
    _syncSetAuth(c);
    return c;
  }).catch(function(e) {
    if (e && e.auth && same()) _syncSetAuth(null);
    if (e && e.server && navigator.onLine !== false) _syncServerDown = true;
    throw e;
  });
  function done() { _syncRenewing = null; }
  _syncRenewing.then(done, done);
  return _syncRenewing;
}

function _syncRandom(n) {
  var rnd = new Uint8Array(n);
  crypto.getRandomValues(rnd);
  return Array.prototype.map.call(rnd, function(b) { return ("0" + b.toString(16)).slice(-2); }).join("");
}

function syncSignIn() {
  if (_syncSigning) return;
  _syncSigning = true;
  renderSyncRow();
  // Сервер недоступен — прежний вход на час, без продления.
  var viaServer = SYNC_SERVER && !_syncServerDown && window.crypto && crypto.subtle
    ? _syncServerCall("/ping", null, 5000).then(function() { return true; }, function() { return false; })
    : Promise.resolve(false);
  viaServer.then(_syncGoGoogle).catch(function() {
    _syncSigning = false;
    _syncNotice = "Вход не\u00a0завершён — попробуйте ещё раз";
    renderSyncRow();
  });
}

function _syncGoGoogle(viaServer) {
  var state = _syncRandom(16), verifier = _syncRandom(32), email = "";
  try {
    localStorage.setItem(SYNC_STATE_KEY, state);
    if (viaServer) localStorage.setItem(SYNC_PKCE_KEY, verifier); else localStorage.removeItem(SYNC_PKCE_KEY);
    email = localStorage.getItem(SYNC_EMAIL_KEY) || "";
  } catch (e) {}
  var params = {
    client_id: SYNC_CLIENT_ID,
    redirect_uri: _syncRedirectUri(),
    response_type: viaServer ? "code" : "token",
    scope: SYNC_SCOPE,
    include_granted_scopes: "true",
    state: state
  };
  if (email) params.login_hint = email;
  function go() {
    location.href = "https://accounts.google.com/o/oauth2/v2/auth?" +
      Object.keys(params).map(function(k) { return k + "=" + encodeURIComponent(params[k]); }).join("&");
  }
  if (!viaServer) { go(); return; }
  params.access_type = "offline";
  params.prompt = "consent";  // иначе Google не отдаёт долгий ключ при повторном входе
  params.code_challenge_method = "S256";
  return crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)).then(function(buf) {
    params.code_challenge = btoa(String.fromCharCode.apply(null, new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    go();
  });
}

// Выход — только на этом устройстве: отзыв ключа у Google отменил бы вход и на остальных.
function syncSignOut() {
  _syncSetAuth(null);
  try { localStorage.removeItem(SYNC_EMAIL_KEY); } catch (e) {}
  _syncNotice = "";
  renderSyncRow();
  showToast("Вы вышли из\u00a0Google", "info");
}

function syncTurnOff() {
  showConfirmModal("Выключить синхронизацию?",
    "Файл синхронизации будет удалён с\u00a0Google Диска, вход на\u00a0этом устройстве отменён. Персонажи на\u00a0устройствах останутся. Если другое устройство ещё входит в\u00a0Google, оно создаст файл заново — выключите синхронизацию и\u00a0там.",
    function() {
      _driveList(SYNC_FILE).then(function(files) {
        return Promise.all((files || []).map(function(f) {
          return _driveFetch("https://www.googleapis.com/drive/v3/files/" + f.id, { method: "DELETE" });
        }));
      }).then(function() {
        var a = _syncGetAuth();
        if (a) fetch("https://oauth2.googleapis.com/revoke?token=" + encodeURIComponent(a.token), { method: "POST" }).catch(function() {});
        clearTimeout(_syncTimer);
        _syncTimer = null;
        _syncSeen = "";
        _syncStatus = "";
        _syncCorrupt = false;
        _syncSaveState({ base: null, tombstones: _syncLoadState().tombstones, lastAt: 0 });
        syncSignOut();
        showToast("Синхронизация выключена, файл на\u00a0Диске удалён", "success");
      }).catch(function(e) {
        showToast(e && e.auth ? "Срок входа истёк — войдите снова и\u00a0повторите" : "Не\u00a0удалось удалить файл с\u00a0Диска", "error");
        renderSyncRow();
      });
    }, "Выключить и\u00a0удалить");
}

// Возврат от Google: ключ — в хэше (вход на час), код для сервера входа — в строке запроса.
function _syncConsumeHash() {
  var h = location.hash || "", s = location.search || "";
  var fromHash = /[#&](access_token|error)=/.test(h);
  if (!fromHash && !(/[?&]state=/.test(s) && /[?&](code|error)=/.test(s))) return;
  var p = {};
  (fromHash ? h : s).slice(1).split("&").forEach(function(kv) {
    var i = kv.indexOf("=");
    if (i <= 0) return;
    try { p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, " ")); } catch (e) {}
  });
  try { history.replaceState(history.state, "", location.pathname + (fromHash ? s : "")); } catch (e) {}
  var expected = null, verifier = null;
  try {
    expected = localStorage.getItem(SYNC_STATE_KEY); localStorage.removeItem(SYNC_STATE_KEY);
    verifier = localStorage.getItem(SYNC_PKCE_KEY); localStorage.removeItem(SYNC_PKCE_KEY);
  } catch (e) {}
  if (!expected || p.state !== expected) {
    _syncLog("warn", "oauth: state не\u00a0совпал");
    _syncNotice = "Вход не\u00a0завершён — попробуйте ещё раз";
    return;
  }
  if (p.error) {
    _syncLog("warn", "oauth: " + p.error);
    _syncNotice = p.error === "access_denied" ? "Доступ не\u00a0разрешён" : "Ошибка входа: " + p.error;
    return;
  }
  if (p.access_token) { _syncSignedUp(p.access_token, p.expires_in, ""); return; }
  if (!p.code || !verifier || !SYNC_SERVER) { _syncNotice = "Вход не\u00a0завершён — попробуйте ещё раз"; return; }
  _syncSigning = true;
  _syncServerCall("/token", { code: p.code, verifier: verifier, redirect_uri: _syncRedirectUri() }).then(function(j) {
    if (!j || !j.access_token || !j.session) throw { server: true };
    _syncSigning = false;
    _syncSignedUp(j.access_token, j.expires_in, j.session);
    renderSyncRow();
    if (document.readyState === "complete") syncNow(false);
  }).catch(function(e) {
    _syncSigning = false;
    if (e && e.server) _syncServerDown = true;
    _syncNotice = e && e.denied ? "Доступ не\u00a0разрешён" : e && e.server ? "Сервер входа не\u00a0отвечает — войдите ещё раз" : "Вход не\u00a0завершён — попробуйте ещё раз";
    _syncLog("warn", "oauth: сервер входа, " + _syncNotice);
    renderSyncRow();
  });
}

function _syncSignedUp(token, expiresIn, session) {
  _syncSetAuth({ token: token, exp: Date.now() + (parseInt(expiresIn, 10) || 3600) * 1000, email: "", session: session });
  _syncNotice = "";
  _syncStatus = "";
  _syncLog("info", "oauth: вход выполнен" + (session ? ", с\u00a0продлением" : ""));
  _driveFetch("https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)").then(function(r) {
    return r.json();
  }).then(function(j) {
    var a = _syncGetAuth();
    if (a && j && j.user && j.user.emailAddress) {
      a.email = j.user.emailAddress;
      _syncSetAuth(a);
      try { localStorage.setItem(SYNC_EMAIL_KEY, a.email); } catch (e) {}
      renderSyncRow();
    }
  }).catch(function(e) {
    if (e && e.auth) { _syncNotice = "Нужно войти снова"; renderSyncRow(); }
  });
}

function _driveFetch(url, opts, again) {
  opts = opts || {};
  return _syncEnsureAuth().then(function(a) {
    opts.headers = opts.headers || {};
    opts.headers.Authorization = "Bearer " + a.token;
    return fetch(url, opts).then(function(r) {
      if (r.status === 401) {
        var c = _syncGetAuth();
        if (c && c.token === a.token) {
          if (c.session && SYNC_SERVER && !again) { c.exp = 0; _syncSetAuth(c); }
          else _syncSetAuth(null);
        }
        if (!again && _syncSignedIn(_syncGetAuth())) return _driveFetch(url, opts, true);
        throw { auth: true };
      }
      if (!r.ok) throw { status: r.status };
      return r;
    });
  });
}

// Все файлы с этим именем, старый первым: основной — files[0], остальные — дубли от одновременного создания.
function _driveList(name) {
  var q = encodeURIComponent("name='" + name + "'");
  return _driveFetch("https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&orderBy=createdTime&q=" + q + "&fields=files(id,modifiedTime,version)")
    .then(function(r) { return r.json(); })
    .then(function(j) { return (j && Array.isArray(j.files)) ? j.files : []; });
}

function _driveFind(name) {
  return _driveList(name).then(function(files) { return files[0] || null; });
}

function _driveRead(id) {
  return _driveFetch("https://www.googleapis.com/drive/v3/files/" + id + "?alt=media")
    .then(function(r) { return r.text(); })
    .then(function(t) {
      try { return JSON.parse(t); } catch (e) { throw { corrupt: true }; }
    });
}

// Файл синхронизации: null — пустой/нет; иначе проверенный документ или { corrupt } / { newer }.
function _syncCheckDoc(doc) {
  if (doc == null) return null;
  if (typeof doc !== "object" || doc.app !== "dnd-sheet") throw { corrupt: true };
  if (typeof doc.format === "number" && doc.format > 1) throw { newer: true };
  if (doc.format !== 1) throw { corrupt: true };
  if ((doc.chars != null && !Array.isArray(doc.chars)) || (doc.spells != null && !Array.isArray(doc.spells)) ||
      (doc.tombstones != null && (typeof doc.tombstones !== "object" || Array.isArray(doc.tombstones)))) throw { corrupt: true };
  // АУД6-1 (D11): персонаж из более новой схемы — старая версия его не чистит и не перезаписывает
  if (typeof SCHEMA_VERSION !== "undefined" && (doc.chars || []).some(function(c) { return c && Number(c.schemaVersion) > SCHEMA_VERSION; })) throw { newer: true };
  return doc;
}

function _driveWrite(name, id, data) {
  var body = JSON.stringify(data);
  if (id) {
    return _driveFetch("https://www.googleapis.com/upload/drive/v3/files/" + id + "?uploadType=media&fields=id,version", {
      method: "PATCH", headers: { "Content-Type": "application/json" }, body: body
    }).then(function(r) { return r.json(); });
  }
  var boundary = "dndsync" + Date.now();
  var multipart = "--" + boundary + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" +
    JSON.stringify({ name: name, parents: ["appDataFolder"] }) +
    "\r\n--" + boundary + "\r\nContent-Type: application/json\r\n\r\n" + body + "\r\n--" + boundary + "--";
  return _driveFetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,version", {
    method: "POST", headers: { "Content-Type": "multipart/related; boundary=" + boundary }, body: multipart
  }).then(function(r) { return r.json(); });
}

// SYNC-3: живая синхронизация — файл dnd-sync.json, состояние в dnd_sync_state.
function _syncLoadState() {
  try {
    var s = JSON.parse(localStorage.getItem(SYNC_DATA_KEY) || "null");
    if (s && typeof s === "object") { s.tombstones = s.tombstones || {}; return s; }
  } catch (e) {}
  return { base: null, tombstones: {}, lastAt: 0 };
}

function _syncSaveState(s) {
  try { localStorage.setItem(SYNC_DATA_KEY, JSON.stringify(s)); } catch (e) {}
}

// АУД6-1 (D1, D2): миграция при загрузке — не правка. После обновления приложения база записей,
// которые на диске совпадали с ней до миграции, пересчитывается по их новому виду.
function _syncRebase(rawChars, rawSpells) {
  var s = _syncLoadState(), ver = typeof APP_VERSION !== "undefined" ? APP_VERSION : "";
  if (!s.base || s.app === ver || (typeof _saveBlocked !== "undefined" && _saveBlocked)) return;
  function pass(raw, live, prefix) {
    var list = null, byId = {};
    try { list = JSON.parse(raw || "[]"); } catch (e) {}
    if (!Array.isArray(list)) return;
    live.forEach(function(x) { if (x && x.id != null) byId[x.id] = x; });
    list.forEach(function(x) {
      if (x && x.id != null && byId[x.id] && s.base[prefix + x.id] === syncHashChar(x)) s.base[prefix + x.id] = syncHashChar(byId[x.id]);
    });
  }
  pass(rawChars, characters, "");
  pass(rawSpells, _syncUserSpells(), "spell:");
  s.app = ver;
  _syncSaveState(s);
}

function syncTombstone(id) {
  if (id == null) return;
  var s = _syncLoadState(), now = Date.now();
  Object.keys(s.tombstones).forEach(function(k) { if (now - (Number(s.tombstones[k]) || 0) >= SYNC_TOMB_TTL) delete s.tombstones[k]; });
  s.tombstones[id] = now;
  _syncSaveState(s);
}

function _syncExpired() {
  _syncStatus = "Нужно войти снова";
  if (!_syncExpiredToast) { _syncExpiredToast = true; showToast("Срок входа в\u00a0Google истёк — войдите снова, чтобы продолжить синхронизацию", "warn"); }
  renderSyncRow();
}

function syncSchedule() {
  if (_syncApplying || _syncSigning || !_syncEnabled()) return;
  if (!_syncSignedIn(_syncGetAuth())) { _syncExpired(); return; }
  clearTimeout(_syncTimer);
  _syncTimer = setTimeout(function() { _syncTimer = null; syncNow(false); }, SYNC_DELAY);
}

function _syncFilesMark(files) {
  return files.map(function(f) { return f.id + ":" + f.version; }).join() || "-";
}

// Приложение открыто, а файл на Диске сменило другое устройство — подтянуть. Пока игрок печатает
// или открыто окно, не трогаем: применение перерисовывает лист.
function _syncPoll() {
  function idle() {
    var el = document.activeElement;
    return document.visibilityState === "visible" && navigator.onLine !== false && !_syncBusy && !_syncPaused && !_syncSigning && !_syncTimer &&
      !(el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)) && !document.querySelector(".modal.active, .confirm-modal-overlay.active");
  }
  if (!idle() || !_syncSignedIn(_syncGetAuth())) return Promise.resolve(false);
  return _driveList(SYNC_FILE).then(function(files) {
    if (_syncFilesMark(files) === _syncSeen || !idle()) return false;
    syncNow(false);
    return true;
  }).catch(function(e) {
    if (e && e.auth) _syncExpired();
    return false;
  });
}

function _syncUserSpells() {
  var baseIds = new Set((typeof SPELLS_BASE !== "undefined") ? SPELLS_BASE.map(function(s) { return s.id; }) : []);
  return SPELL_DATABASE.filter(function(s) { return !baseIds.has(s.id); });
}

function _syncHashes(list) {
  var h = {};
  list.forEach(function(x) { if (x && x.id != null) h[x.id] = syncHashChar(x); });
  return h;
}

// Итог слияния поверх того, что игрок успел поменять, пока шёл запрос:
// правка во время запроса побеждает, удалённое во время запроса не воскресает, новое остаётся.
// kept — id, где живая правка победила пришедшую с Диска версию: их базу откатываем, чтобы
// следующая синхронизация увидела правку с обеих сторон и сделала копию, а не затёрла чужую.
function _syncKeepLive(merged, live, before, fix, kept) {
  var liveById = {}, inMerged = {}, out = [];
  live.forEach(function(x) { if (x && x.id != null) liveById[x.id] = x; });
  merged.forEach(function(m) {
    if (!m || m.id == null) return;
    inMerged[m.id] = true;
    var cur = liveById[m.id];
    if (cur && before[m.id] !== undefined && syncHashChar(cur) !== before[m.id]) {
      if (kept && syncHashChar(m) !== before[m.id]) kept.push(m.id);
      out.push(cur);
    } else if (cur) out.push(syncHashChar(m) === before[m.id] ? cur : fix(m));  // АУД6-1 (D6): без изменений — тот же объект
    else if (!(m.id in before)) out.push(fix(m));
  });
  live.forEach(function(x) {
    if (!x || x.id == null) { out.push(x); return; }
    if (!inMerged[x.id] && !(x.id in before)) out.push(x);
  });
  return out;
}

function _syncNameDupes(localChars, remote) {
  var rIds = {}, rNames = {};
  (remote.chars || []).forEach(function(c) { if (c) { rIds[c.id] = true; if (c.name) rNames[c.name] = true; } });
  return localChars.filter(function(c) { return c && c.name && !rIds[c.id] && rNames[c.name]; });
}

// Вопрос задаётся вне _syncBusy: окно, которое не открылось или закрылось без ответа, ничего не блокирует.
function _syncAskDupes(dupes) {
  var names = dupes.map(function(c) { return "«" + c.name + "»"; }).join(", ");
  showConfirmModal("Одинаковые персонажи",
    "На\u00a0Диске и\u00a0на этом устройстве есть персонажи с\u00a0одинаковыми именами: " + names +
    ". «Объединить» — оставить версии с\u00a0Диска, местные уйдут в\u00a0резервную копию. «Оставить оба» — будут дубли.",
    function() { _syncDupeChoice = true; _syncPaused = false; syncNow(false); }, "Объединить",
    { danger: false, icon: "copy", altLabel: "Оставить оба",
      onAlt: function() { _syncDupeChoice = false; _syncPaused = false; syncNow(false); } });
}

// Применение заменит или удалит что-то из того, что сейчас есть на устройстве.
function _syncDestructive(res, before) {
  function lost(list, prev) {
    var now = {};
    list.forEach(function(x) { if (x && x.id != null) now[x.id] = syncHashChar(x); });
    return Object.keys(prev).some(function(id) { return now[id] !== prev[id]; });
  }
  return lost(res.chars, before.chars) || lost(res.spells, before.spells);
}

function _syncApply(res, before, pk) {
  var kept = { chars: [], spells: [] }, packsNew = false;
  _syncApplying = true;
  try {
    if (typeof saveToLocalDebounced !== "undefined") saveToLocalDebounced.flush();
    var open = characters.find(function(c) { return c.id === currentId; });
    var openHash = open ? syncHashChar(open) : null;
    characters = _syncKeepLive(res.chars, characters, before.chars, function(c) { return c; }, kept.chars);
    var spells = _syncKeepLive(res.spells, _syncUserSpells(), before.spells, function(s) { s.homebrew = true; return s; }, kept.spells);
    SPELL_DATABASE = ((typeof SPELLS_BASE !== "undefined") ? SPELLS_BASE.slice() : []).concat(spells);
    if (pk && pk.packs) {
      // пакеты поменяли, пока шёл запрос, или не записались — повторит следующая синхронизация
      var pr = PACKS === pk.from ? savePacks(pk.packs) : { ok: false };
      if (pr.ok) packsNew = true;
      else { pk.failed = true; if (pr.error) showToast(pr.error, "error"); }
      if (packsNew && typeof _renderHomebrewScreen === "function") _renderHomebrewScreen();
      if (packsNew && pk.added.length) showToast("Добавлено из\u00a0синхронизации: " + pk.added.map(function(n) { return "пакет «" + n + "»"; }).join(", "), "info");
    }
    // ХОД-2: герой пришёл с Диска другим — отменять в нём нечего
    if (open && typeof turnUndo !== "undefined" && characters.indexOf(open) === -1) turnUndo.clear();
    // принятая версия — не правка на этом устройстве: updatedAt остаётся с Диска
    if (typeof _curCharSnap !== "undefined") _curCharSnap.id = null;
    saveToLocal();
    renderCharacterList();
    var scr = currentScreenName();
    if (open && (scr === "character" || scr === "craft")) {
      var now = characters.find(function(c) { return c.id === currentId; });
      if (!now) {
        showToast("«" + (open.name || "Персонаж") + "» удалён на\u00a0другом устройстве", "warn");
        showScreen("characters");
      } else if (packsNew || syncHashChar(now) !== openHash) {
        var tabEl = document.querySelector(".tab-content.active");
        var tab = tabEl ? tabEl.id.replace("tab-", "") : "";
        if (typeof _curCharSnap !== "undefined") _curCharSnap.id = null;
        loadCharacter(currentId);
        if (tab && tab !== "sheet") switchTab(tab);
      }
    }
    if (typeof window.craftAfterSync === "function") window.craftAfterSync(currentScreenName() === "craft");
  } finally {
    _syncApplying = false;
  }
  return kept;
}

function _syncFixChar(c) {
  return _sanitizeImportedChar(migrateCharacter(c));
}

// Дубли файла (два устройства создали его одновременно) вливаются в основной; основной — самый старый.
function _syncMergeExtra(remote, doc) {
  var x;
  try { x = _syncCheckDoc(doc); } catch (e) { if (e && e.newer) throw e; return remote; }
  if (!x) return remote;
  if (!remote) return x;
  var m = syncMerge({ chars: (x.chars || []).map(_syncUnpackChar).map(_syncFixChar), spells: x.spells || [] }, remote, {}, x.tombstones || {},
    { device: x.device || "", fixChar: _syncFixChar, keepBoth: true });
  var out = m.toUpload || remote;
  out.packParts = _mergePackParts(_syncClone([_syncParts(remote), _syncParts(x)]));
  return out;
}

// АУД6-1 (D7): нужные персонажам части пакетов хоумбрю едут в файле синхронизации (packParts).
var _SYNC_PACK_KINDS = ["spells", "weapons", "subclasses", "builds", "items", "skills", "abilities", "classes", "races", "injuries"];
function _syncParts(doc) {
  return (doc && Array.isArray(doc.packParts) ? doc.packParts : []).filter(function(p) { return p && typeof p === "object" && !Array.isArray(p) && p.id; });
}
function _syncPackKey(kind, e, i) {
  return kind + ":" + (kind === "spells" ? _packSpellSuffix(e, i) : kind === "builds" || kind === "skills" || kind === "abilities" ? e.id : e.name);
}
function _syncPackMeta(p) { return { id: p.id, name: p.name, author: p.author, packVersion: p.packVersion, edition: p.edition, injuryDie: p.injuryDie }; }
// Записи пакета: { ключ: { kind, i, e, h } }; id заклинания — как в части пакета.
function _syncPackEntries(p) {
  var out = {};
  _SYNC_PACK_KINDS.forEach(function(kind) {
    (Array.isArray(p[kind]) ? p[kind] : []).forEach(function(e, i) {
      if (!e || typeof e !== "object") return;
      var k = _syncPackKey(kind, e, i);
      if (kind === "spells") e = Object.assign({}, e, { id: _packSpellSuffix(e, i) });
      out[k] = { kind: kind, i: i, e: e, h: syncHashChar(e) };
    });
  });
  return out;
}
// Часть с Диска поверх установленного пакета, по записям: чего нет — добавить; менялось только там — взять;
// менялось с обеих сторон — у кого версия пакета новее, при равной остаётся местное. null — менять нечего.
function _syncPackOverlay(have, part, base) {
  if (have.edition !== part.edition) return null;
  var out = _syncClone(have), mine = _syncPackEntries(have), theirs = _syncPackEntries(part), hit = false;
  var cmp = _packVersionCmp(part.packVersion, have.packVersion);
  Object.keys(theirs).forEach(function(k) {
    var t = theirs[k], m = mine[k];
    if (!m && base[k] !== undefined) return;  // запись удалили здесь — на Диске остаётся, обратно не ставим
    if (!m) { out[t.kind] = (out[t.kind] || []).concat([_syncClone(t.e)]); hit = true; return; }
    if (m.h === t.h || base[k] === t.h || (base[k] !== m.h && cmp <= 0)) return;
    out[t.kind][m.i] = _syncClone(t.e);
    hit = true;
  });
  var mh = syncHashChar(_syncPackMeta(have)), th = syncHashChar(_syncPackMeta(part));
  if (mh !== th && (cmp > 0 || (cmp === 0 && base.meta === mh))) { Object.assign(out, _syncClone(_syncPackMeta(part))); hit = true; }
  return hit ? _normalizePack(out).pack || null : null;
}
// Часть для файла: используемые записи плюс те, что уже есть на Диске. Порядок записей постоянный,
// иначе устройства переписывали бы файл по очереди.
function _syncPackPart(p, usedPart, remotePart) {
  var all = _syncPackEntries(p), rem = remotePart ? _syncPackEntries(remotePart) : {}, keys = usedPart ? _syncPackEntries(usedPart) : {};
  var out = _syncPackMeta(p);
  _SYNC_PACK_KINDS.forEach(function(kind) { out[kind] = []; });
  Object.keys(Object.assign({}, rem, keys)).sort().forEach(function(k) {
    var x = all[k] || rem[k];
    if (x) out[x.kind].push(_syncClone(x.e));
  });
  return out;
}
// chars — итог слияния; base — { id пакета: { ключ записи: хеш } } прошлой синхронизации.
// Пакет есть в базе, но не установлен — его удалили здесь: не ставим, часть на Диске остаётся.
function _syncPacks(chars, remote, base) {
  var parts = _syncParts(remote), from = typeof PACKS !== "undefined" ? PACKS : null;
  var res = { from: from, packs: null, added: [], replaced: false, parts: parts, base: base || {}, upload: false };
  if (!from || (typeof _packsBroken !== "undefined" && _packsBroken)) return res;
  base = base || {};
  try {
    var list = from.slice(), newBase = {}, byId = {}, added = [], replaced = false, out = [];
    parts.forEach(function(raw) {
      var p = _normalizePack(Object.assign({}, raw, { format: PACK_FORMAT, version: PACK_FORMAT_VERSION })).pack;
      if (!p || _packChars(p) > PACK_LIMITS.packChars || byId[p.id]) { out.push(raw); return; }
      var i = list.findIndex(function(x) { return x.id === p.id; });
      if (i < 0 && base[p.id]) { newBase[p.id] = base[p.id]; out.push(raw); return; }
      byId[p.id] = p;
      if (i < 0) { list.push(p); added.push(p.name); return; }
      if (list[i].edition !== p.edition) { delete byId[p.id]; out.push(raw); return; }
      var o = _syncPackOverlay(list[i], p, base[p.id] || {});
      if (o) { list[i] = o; replaced = true; }
    });
    var used = {};
    PACKS = list;
    try { _mergePackParts(chars.map(function(c) { return _charPackParts(_syncClone(c)); })).forEach(function(u) { used[u.id] = u; }); }
    finally { PACKS = from; }
    var foreign = {};
    out.forEach(function(r) { foreign[r.id] = true; });
    list.forEach(function(p) {
      if ((!used[p.id] && !byId[p.id]) || foreign[p.id]) return;
      var part = _syncPackPart(p, used[p.id], byId[p.id]), en = _syncPackEntries(part), h = { meta: syncHashChar(_syncPackMeta(part)) };
      Object.keys(en).forEach(function(k) { h[k] = en[k].h; });
      newBase[p.id] = h;
      out.push(part);
    });
    out.sort(function(a, b) { return String(a.id) < String(b.id) ? -1 : String(a.id) > String(b.id) ? 1 : 0; });
    res.parts = out;
    res.base = newBase;
    res.added = added;
    res.replaced = replaced;
    res.packs = added.length || replaced ? list : null;
    res.upload = syncHashChar(out) !== syncHashChar(parts);
  } catch (e) { _syncLog("error", "пакеты хоумбрю: " + ((e && e.message) || e)); }
  return res;
}

// overwrite — файл на Диске повреждён, пользователь согласился записать поверх него данные устройства.
function _syncRun(attempt, dropDupes, overwrite) {
  var file = null, extras = [], remote = null;
  return _driveList(SYNC_FILE).then(function(files) {
    file = files[0] || null;
    extras = files.slice(1);
    _syncSeen = _syncFilesMark(files);
    return file && !overwrite ? _driveRead(file.id) : null;
  }).then(function(doc) {
    remote = _syncCheckDoc(doc);
    return extras.reduce(function(p, f) {
      return p.then(function() {
        return _driveRead(f.id).then(function(d) { remote = _syncMergeExtra(remote, d); }, function(e) { if (e && e.auth) throw e; });
      });
    }, Promise.resolve());
  }).then(function() {
    var state = _syncLoadState();
    if (!state.base && remote && dropDupes === undefined) {
      var dupes = _syncNameDupes(characters, remote);
      if (dupes.length) throw { dupes: dupes };
    }
    if (typeof saveToLocalDebounced !== "undefined") saveToLocalDebounced.flush();
    var startAt = Date.now();
    var dropIds = {};
    if (dropDupes && remote) _syncNameDupes(characters, remote).forEach(function(c) { dropIds[c.id] = true; });
    var local = {
      chars: characters.filter(function(c) { return !(c && dropIds[c.id]); }),
      spells: _syncUserSpells()
    };
    var before = { chars: _syncHashes(characters), spells: _syncHashes(local.spells) };
    var res;
    try {
      res = syncMerge(local, remote, remote ? (state.base || {}) : {}, state.tombstones,
        { device: _syncDevice(), fixChar: _syncFixChar, keepBoth: _getSyncCopy(), raw: remote ? state.raw : null, force: extras.length > 0 || overwrite });
    } catch (e) { throw { corrupt: true }; }
    var pk = _syncPacks(res.chars, remote, state.packs);
    res.doc.packParts = pk.parts;
    if (pk.upload) res.toUpload = res.doc;
    var apply = res.changed || Object.keys(dropIds).length || pk.packs;
    var snap = Promise.resolve();
    var newer = res.conflicts.filter(function(c) { return c.winner; });
    if (newer.length && typeof createBackupSnapshot === "function") {
      // местная версия попадает в копию сама, проигравшая с Диска — отдельным персонажем
      snap = createBackupSnapshot("conflict", newer.map(function(c) { return c.lost; }).filter(Boolean)).catch(function() { throw { backup: true }; });
    } else if (apply && (pk.replaced || _syncDestructive(res, before)) && typeof createBackupSnapshot === "function") {
      snap = createBackupSnapshot("sync").catch(function() { throw { backup: true }; });
    }
    return snap.then(function() {
      if (!res.toUpload) return;
      return _driveList(SYNC_FILE).then(function(files) {
        var f2 = files[0] || null;
        var same = f2 ? (file && f2.id === file.id && f2.version === file.version) : !file;
        if (!same) throw { retry: true };
        return _driveWrite(SYNC_FILE, file && file.id, res.toUpload);
      }).then(function(w) {
        _syncSeen = w && w.version ? _syncFilesMark([w]) : "";
        extras.forEach(function(f) {
          _driveFetch("https://www.googleapis.com/drive/v3/files/" + f.id, { method: "DELETE" }).catch(function() {});
        });
      });
    }).then(function() {
      var kept = apply ? _syncApply(res, before, pk) : { chars: [], spells: [] };
      kept.chars.map(String).concat(kept.spells.map(function(id) { return "spell:" + id; })).forEach(function(k) {
        [[res.base, state.base || {}], [res.raw, state.raw || {}]].forEach(function(p) { if (k in p[1]) p[0][k] = p[1][k]; else delete p[0][k]; });
      });
      var s = _syncLoadState();
      Object.keys(s.tombstones).forEach(function(id) {
        if (s.tombstones[id] >= startAt) res.tombstones[id] = s.tombstones[id];
      });
      _syncSaveState({ base: res.base, raw: res.raw, packs: pk.failed ? state.packs : pk.base, app: s.app, tombstones: res.tombstones, lastAt: Date.now() });
      return res;
    });
  }).catch(function(e) {
    if (e && e.retry && attempt < 2) return _syncRun(attempt + 1, dropDupes, overwrite);
    throw e;
  });
}

function syncNow(manual, overwrite) {
  if (_syncSigning || !_syncEnabled()) return;
  if (manual) _syncPaused = false;
  if (_syncPaused || (typeof _saveBlocked !== "undefined" && _saveBlocked)) return;
  if (_syncBusy) { _syncAgain = true; return; }
  if (!_syncSignedIn(_syncGetAuth())) {
    if (manual) { _syncStatus = "Нужно войти снова"; showToast("Срок входа истёк — войдите в\u00a0Google снова", "warn"); renderSyncRow(); }
    else _syncExpired();
    return;
  }
  if (navigator.onLine === false) {
    _syncStatus = "Нет сети";
    if (manual) showToast("Нет сети — синхронизация после подключения", "warn");
    renderSyncRow();
    return;
  }
  clearTimeout(_syncTimer);
  _syncTimer = null;
  _syncBusy = true;
  var prevStatus = _syncStatus;
  _syncStatus = "Синхронизация…";
  renderSyncRow();
  var dropDupes = _syncDupeChoice;
  _syncDupeChoice = undefined;
  _syncRun(0, dropDupes, !!overwrite).then(function(res) {
    _syncStatus = "";
    _syncCorrupt = false;
    _syncExpiredToast = false;
    if (res.conflicts.length) {
      _syncStatus = _syncConflictText(res.conflicts);
      if (_syncStatus) showToast(_syncStatus, res.conflicts.some(function(c) { return !c.winner; }) ? "warn" : "info");
      else if (manual) showToast("Синхронизировано", "success");
    } else if (manual) {
      showToast("Синхронизировано", "success");
    }
    _syncLog("info", "синхронизация: персонажей " + res.chars.length + ", конфликтов " + res.conflicts.length);
  }).catch(function(e) {
    _syncCorrupt = false;
    // повреждённый и более новый файл проверка по таймеру не перечитывает, пока он не сменится
    if (!(e && (e.corrupt || e.newer || e.backup))) _syncSeen = "";
    if (e && e.dupes) { _syncPaused = true; _syncStatus = "Ждёт решения"; _syncAskDupes(e.dupes); return; }
    if (e && e.auth) { if (!manual) { _syncExpired(); return; } _syncStatus = "Нужно войти снова"; }
    else if (e && e.corrupt) { _syncCorrupt = true; _syncStatus = "Файл на\u00a0Диске повреждён — синхронизация остановлена"; }
    else if (e && e.newer) _syncStatus = "Файл на\u00a0Диске записан более новой версией — обновите приложение";
    else if (e && e.backup) _syncStatus = "Не\u00a0удалось сделать резервную копию — синхронизация остановлена";
    else if (navigator.onLine === false) _syncStatus = "Нет сети";
    else if (e && e.server) _syncStatus = "Сервер входа не\u00a0отвечает";
    else if (e && e.retry) _syncStatus = "Файл на\u00a0Диске менялся одновременно — повторите";
    else _syncStatus = "Не\u00a0удалось связаться с\u00a0Google Диском";
    _syncLog("error", "синхронизация: " + ((e && (e.status || e.message)) || _syncStatus));
    if (manual || (e && (e.corrupt || e.newer || e.backup) && _syncStatus !== prevStatus)) showToast(_syncStatus, e && e.auth ? "warn" : "error");
  }).then(function() {
    _syncBusy = false;
    renderSyncRow();
    if (_syncAgain) { _syncAgain = false; syncSchedule(); }
  });
}

function syncOverwrite() {
  showConfirmModal("Перезаписать файл на\u00a0Диске?",
    "Файл синхронизации на\u00a0Google Диске не\u00a0читается. Он будет заменён персонажами и\u00a0своими заклинаниями с\u00a0этого устройства. Старый файл восстановить будет нельзя.",
    function() { syncNow(true, true); }, "Перезаписать", { icon: "upload" });
}

// SYNC-2: движок слияния — чистая логика, без DOM и сети.
var SYNC_TOMB_TTL = 90 * 24 * 3600 * 1000;

// JSON с отсортированными ключами — хеш не зависит от порядка полей.
function _syncStable(v) {
  if (v === null || typeof v !== "object") return JSON.stringify(v === undefined ? null : v);
  if (Array.isArray(v)) return "[" + v.map(_syncStable).join(",") + "]";
  return "{" + Object.keys(v).sort().filter(function(k) { return v[k] !== undefined; }).map(function(k) {
    return JSON.stringify(k) + ":" + _syncStable(v[k]);
  }).join(",") + "}";
}

function _syncHashStr(s) {
  var h = 0x811c9dc5;
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
  }
  return h.toString(16) + "." + s.length.toString(36);
}

function syncHashChar(c) { return _syncHashStr(_syncStable(c)); }

function _syncClone(v) { return JSON.parse(JSON.stringify(v)); }

function _syncUnpackChar(c) {
  var out = _syncClone(c);
  if (typeof _unpackCharSpells === "function") _unpackCharSpells(out);
  return out;
}

function _syncPackChar(c) {
  return typeof _packCharForExport === "function" ? _packCharForExport(c) : c;
}

// Общий проход по id: решает судьбу каждой записи по хешам local / remote / base.
// onBoth — обе стороны изменили запись; isGone(id, hR) — локально нет записи, удалена ли она здесь.
// rawSame(id) — запись файла не менялась с прошлой синхронизации (АУД6-1, D1): сравнение до миграции,
// поэтому новая схема или новый текст заклинаний правкой не считаются. same — id, где итог равен файлу.
function _syncMergeList(L, R, base, prefix, onBoth, isGone, isRemoteGone, rawSame) {
  var out = [], newBase = {}, flags = { local: false, remote: false }, deleted = [], same = {};
  var rById = {}, lIds = {};
  R.forEach(function(x) { if (x && x.id != null) rById[x.id] = x; });
  L.forEach(function(l) {
    if (!l || l.id == null) { out.push(l); return; }
    lIds[l.id] = true;
    var key = prefix + l.id, b = base[key], hL = syncHashChar(l), r = rById[l.id];
    if (!r) {
      if (isRemoteGone(l.id, hL, b)) { deleted.push(l.id); flags.local = true; return; }
      out.push(l); newBase[key] = hL; flags.remote = true; return;
    }
    var hR = syncHashChar(r), rSame = b !== undefined && (hR === b || rawSame(l.id, b));
    if (hL === hR || (rSame && hL === b)) { out.push(l); newBase[key] = hL; same[l.id] = true; return; }
    if (hL === b) { out.push(r); newBase[key] = hR; same[l.id] = true; flags.local = true; return; }
    if (rSame) { out.push(l); newBase[key] = hL; flags.remote = true; return; }
    onBoth(l, r, out, newBase, flags, same);
  });
  R.forEach(function(r) {
    if (!r || r.id == null || lIds[r.id]) return;
    var key = prefix + r.id, hR = syncHashChar(r);
    var b = base[key];
    if (isGone(r.id, b !== undefined && rawSame(r.id, b) ? b : hR, b, r)) { flags.remote = true; return; }
    out.push(r); newBase[key] = hR; same[r.id] = true; flags.local = true;
  });
  return { list: out, base: newBase, flags: flags, deleted: deleted, same: same };
}

// local  = { chars, spells } — живые данные этого устройства;
// remote = содержимое файла на Диске { device, chars (упакованы), spells, tombstones } или null;
// base   = { "<id>": hash, "spell:<id>": hash } — хеши на момент прошлой синхронизации;
// tombstones = { id: at } — удалённые на этом устройстве персонажи.
// Персонаж изменён с обеих сторон — остаётся версия с более поздним updatedAt, вторая уходит в conflicts[].lost;
// даты равны или их нет, либо opts.keepBoth — остаются обе.
// opts = { now, device, newId } — для детерминизма в тестах; opts.raw — хеши записей файла прошлой синхронизации.
function syncMerge(local, remote, base, tombstones, opts) {
  opts = opts || {};
  base = base || {};
  var now = opts.now || Date.now();
  var device = opts.device || "";
  var newId = opts.newId || (function(n) { return function() { return now + (++n); }; })(0);
  remote = remote || {};
  var rDevice = remote.device || "другого устройства";

  var tombs = {};
  [tombstones || {}, remote.tombstones || {}].forEach(function(t) {
    Object.keys(t).forEach(function(id) {
      var at = Number(t[id]) || 0;
      if (now - at < SYNC_TOMB_TTL && !(tombs[id] >= at)) tombs[id] = at;
    });
  });

  var rawC = {}, rawS = {}, oldRaw = opts.raw || {};
  (remote.chars || []).forEach(function(c) { if (c && c.id != null) rawC[c.id] = c; });
  (remote.spells || []).forEach(function(s) { if (s && s.id != null) rawS[s.id] = s; });
  // без сохранённого хеша файла (база старых версий) — запись файла до миграции против базы
  function sameChar(id, b) { return String(id) in oldRaw ? syncHashChar(rawC[id]) === oldRaw[id] : syncHashChar(_syncUnpackChar(rawC[id])) === b; }
  function sameSpell(id, b) { return String("spell:" + id) in oldRaw ? syncHashChar(rawS[id]) === oldRaw["spell:" + id] : false; }

  var L = _syncClone((local && local.chars) || []);
  var R = ((remote && remote.chars) || []).map(_syncUnpackChar);
  if (opts.fixChar) R = R.map(opts.fixChar);
  var conflicts = [];
  var takenIds = {};
  L.concat(R).forEach(function(c) { if (c && c.id != null) takenIds[c.id] = true; });

  var chars = _syncMergeList(L, R, base, "",
    function(l, r, out, newBase, flags, same) {
      var copy = _syncClone(r), lAt = Number(l.updatedAt) || 0, rAt = Number(r.updatedAt) || 0;
      do { copy.id = newId(); } while (takenIds[copy.id]);
      takenIds[copy.id] = true;
      copy.name = (r.name || "Без\u00a0имени") + " (с " + rDevice + ")";
      if (!opts.keepBoth && lAt && rAt && lAt !== rAt) {
        var mine = lAt > rAt, win = mine ? l : r;
        out.push(win);
        newBase[String(l.id)] = syncHashChar(win);
        if (mine) flags.remote = true; else { flags.local = true; same[l.id] = true; }
        conflicts.push({ id: l.id, name: win.name || "Без имени", winner: mine ? "local" : "remote", device: rDevice, lost: mine ? copy : null });
        return;
      }
      out.push(l, copy);
      newBase[String(l.id)] = syncHashChar(l);
      newBase[String(copy.id)] = syncHashChar(copy);
      conflicts.push({ id: l.id, copyId: copy.id, name: copy.name });
      flags.local = true; flags.remote = true;
    },
    // нет здесь: надгробие + на Диске без правок после нашей базы (или, без базы, правка старше надгробия) → остаётся удалённым
    function(id, hR, b, r) {
      if (!(id in tombs)) return false;
      if (hR === b) return true;
      if (b === undefined && (Number(r.updatedAt) || Number(remote.updatedAt) || Infinity) <= tombs[id]) return true;
      delete tombs[id];
      return false;
    },
    // нет на Диске: было в базе и здесь без правок → удалено там (надгробие могло истечь); иначе правка побеждает
    function(id, hL, b) {
      if (b !== undefined && hL === b && remote.chars) return true;
      if (!(id in tombs)) return false;
      delete tombs[id];
      return false;
    }, sameChar);

  var spellIds = {};
  ((local && local.spells) || []).concat(remote.spells || []).forEach(function(s) { if (s && s.id != null) spellIds[s.id] = true; });
  var spells = _syncMergeList(_syncClone((local && local.spells) || []), _syncClone(remote.spells || []), base, "spell:",
    function(l, r, out, newBase, flags) {
      var copy = _syncClone(r);
      do { copy.id = newId(); } while (spellIds[copy.id]);
      spellIds[copy.id] = true;
      copy.name = (r.name || "Без\u00a0названия") + " (с " + rDevice + ")";
      out.push(l, copy);
      newBase["spell:" + l.id] = syncHashChar(l);
      newBase["spell:" + copy.id] = syncHashChar(copy);
      conflicts.push({ id: l.id, copyId: copy.id, name: copy.name, spell: true });
      flags.local = true; flags.remote = true;
    },
    function(id, hR, b) { return b !== undefined && hR === b; },
    function(id, hL, b) { return b !== undefined && hL === b; }, sameSpell);

  chars.list.forEach(function(c) { if (c && c.id != null) delete tombs[c.id]; });
  var newBase = Object.assign({}, chars.base, spells.base);
  var doc = {
    app: "dnd-sheet",
    format: 1,
    device: device,
    updatedAt: now,
    // нетронутый персонаж остаётся в файле как был: иначе обновлённое устройство выдало бы миграцию за правку
    chars: chars.list.map(function(c) { return c && c.id != null && chars.same[c.id] && rawC[c.id] ? rawC[c.id] : _syncPackChar(c); }),
    spells: spells.list.map(function(s) { return s && s.id != null && spells.same[s.id] && rawS[s.id] ? rawS[s.id] : s; }),
    tombstones: tombs
  };
  var newRaw = {};
  doc.chars.forEach(function(c) { if (c && c.id != null) newRaw[c.id] = syncHashChar(c); });
  doc.spells.forEach(function(s) { if (s && s.id != null) newRaw["spell:" + s.id] = syncHashChar(s); });
  var remoteTombs = _syncStable(remote.tombstones || {});
  var needUpload = chars.flags.remote || spells.flags.remote || remoteTombs !== _syncStable(tombs) || !remote.chars || !!opts.force;
  return {
    chars: chars.list,
    spells: spells.list,
    tombstones: tombs,
    base: newBase,
    raw: newRaw,
    doc: doc,
    changed: chars.flags.local || spells.flags.local,
    toUpload: needUpload ? doc : null,
    conflicts: conflicts,
    deleted: chars.deleted.concat(spells.deleted.map(function(id) { return "spell:" + id; }))
  };
}

function _syncBtn(label, fn) {
  var b = document.createElement("button");
  b.type = "button";
  b.className = "btn btn-secondary btn-sm backup-create-btn";
  b.textContent = label;
  b.onclick = fn;
  return b;
}

function _syncTimeLabel(at) {
  if (!at) return "";
  var d = new Date(at);
  if (d.toDateString() === new Date().toDateString()) return "Синхронизировано " + d.toTimeString().slice(0, 5);
  return "Синхронизировано " + _backupFmtDate(at);
}

function renderSyncRow() {
  var row = $("sync-row");
  if (!row) return;
  row.style.display = "";
  var status = $("sync-status");
  var actions = $("sync-actions");
  actions.innerHTML = "";
  var a = _syncGetAuth();
  if (_syncSigning) {
    status.textContent = "Синхронизация · Вход…";
  } else if (_syncSignedIn(a)) {
    var st = _syncStatus || _syncTimeLabel(_syncLoadState().lastAt);
    status.textContent = "Синхронизация" + (a.email ? " · " + a.email : "") + (st ? " · " + st : "");
    var now = _syncBtn(_syncBusy ? "Синхронизация…" : "Синхронизировать сейчас", function() { syncNow(true); });
    now.disabled = _syncBusy;
    actions.appendChild(now);
    if (_syncCorrupt && !_syncBusy) actions.appendChild(_syncBtn("Перезаписать файл на\u00a0Диске", syncOverwrite));
    if (_syncServerDown && !_syncTokenValid(a) && !_syncBusy) actions.appendChild(_syncBtn("Войти снова", syncSignIn));
    actions.appendChild(_syncBtn("Выйти", syncSignOut));
    actions.appendChild(_syncBtn("Выключить и\u00a0удалить с\u00a0Диска", syncTurnOff));
  } else {
    status.textContent = "Синхронизация · " + (_syncNotice || (a ? "Нужно войти снова" : "Google Диск"));
    actions.appendChild(_syncBtn(a || _syncNotice ? "Войти снова" : "Войти через Google", syncSignIn));
  }
  var priv = document.createElement("a");
  priv.href = "privacy.html";
  priv.target = "_blank";
  priv.rel = "noopener";
  priv.className = "sync-privacy";
  priv.textContent = "Что хранится";
  actions.appendChild(priv);
}

_syncConsumeHash();
document.addEventListener("DOMContentLoaded", renderSyncRow);
window.addEventListener("load", function() { setTimeout(function() { syncNow(false); }, 1000); });
window.addEventListener("online", function() { syncNow(false); });
window.addEventListener("pageshow", function(e) { if (e.persisted && _syncSigning) { _syncSigning = false; renderSyncRow(); } });
setInterval(_syncPoll, SYNC_POLL);
document.addEventListener("visibilitychange", function() {
  if (document.visibilityState === "hidden") {
    if (_syncTimer) syncNow(false);
  } else if (Date.now() - (_syncLoadState().lastAt || 0) > 60000) {
    syncNow(false);
  }
});
