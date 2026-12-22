// ============================================================
// app-backup.js — DATA-2: авто-бэкап в IndexedDB
// Снапшот = конверт _buildExportPayload() (app-core.js), глубокая
// копия состояния на момент вызова. Триггеры: старт приложения
// (не чаще 1 раза в календарный день), перед импортом «Заменить
// всё» (importData в app-core.js), ручная кнопка. Ротация:
// хранится BACKUP_KEEP последних снапшотов.
// Восстановление идёт существующим путём импорта:
// _extractCharsFromImport → _isValidImportedChar → _applyFullRestore.
// ============================================================

var BACKUP_DB_NAME = "dnd-backups";
var BACKUP_STORE = "snapshots";
var BACKUP_KEEP = 7;
var BACKUP_KEEP_SYNC = 3;
var BACKUP_KEEP_CONFLICT = 5;
var BACKUP_DAY_KEY = "dnd_backup_day";

var BACKUP_REASON_LABELS = {
  "auto": "авто",
  "pre-import": "перед импортом",
  "pre-restore": "перед восстановлением",
  "manual": "вручную",
  "sync": "перед синхронизацией",
  "conflict": "конфликт версий"
};

function _backupLog(level, msg, data) {
  if (window.AppLog && AppLog[level]) AppLog[level]("backup", msg, data);
}

function _backupOpenDb() {
  return new Promise(function(resolve, reject) {
    if (typeof indexedDB === "undefined") { reject(new Error("IndexedDB недоступен")); return; }
    var req = indexedDB.open(BACKUP_DB_NAME, 1);
    req.onupgradeneeded = function() {
      var db = req.result;
      if (!db.objectStoreNames.contains(BACKUP_STORE)) {
        db.createObjectStore(BACKUP_STORE, { keyPath: "id", autoIncrement: true });
      }
    };
    req.onsuccess = function() { resolve(req.result); };
    req.onerror = function() { reject(req.error || new Error("indexedDB.open: ошибка")); };
  });
}

// Все снапшоты, новые сверху.
function listBackupSnapshots() {
  return _backupOpenDb().then(function(db) {
    return new Promise(function(resolve, reject) {
      var tx = db.transaction(BACKUP_STORE, "readonly");
      var req = tx.objectStore(BACKUP_STORE).getAll();
      req.onsuccess = function() {
        var rows = req.result || [];
        rows.sort(function(a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
        resolve(rows);
      };
      req.onerror = function() { reject(req.error); };
      tx.oncomplete = function() { db.close(); };
    });
  });
}

// reason: 'auto' | 'pre-import' | 'pre-restore' | 'manual' | 'sync' | 'conflict'.
// extraChars — персонажи, которых нет на устройстве, но которые надо сохранить в копии.
// Resolve: true — записан, null — пустое состояние (снапшот не нужен,
// чтобы ротация не вытесняла полезные копии пустыми).
function createBackupSnapshot(reason, extraChars) {
  var snap;
  try {
    snap = JSON.parse(JSON.stringify(_buildExportPayload()));
    if (extraChars && extraChars.length) snap.characters = snap.characters.concat(JSON.parse(JSON.stringify(extraChars)));
  } catch (e) {
    _backupLog("error", "не\u00a0удалось построить снапшот: " + ((e && e.message) || e));
    return Promise.reject(e);
  }
  if ((!snap.characters || !snap.characters.length) && (!snap.userSpells || !snap.userSpells.length) && (!snap.packs || !snap.packs.length)) {
    return Promise.resolve(null);
  }
  return _backupOpenDb().then(function(db) {
    return new Promise(function(resolve, reject) {
      var tx = db.transaction(BACKUP_STORE, "readwrite");
      var store = tx.objectStore(BACKUP_STORE);
      store.add({
        createdAt: Date.now(),
        reason: reason || "manual",
        charCount: snap.characters.length,
        payload: snap
      });
      // Ротация в той же транзакции: снимки синхронизации — свои BACKUP_KEEP_SYNC, конфликты — BACKUP_KEEP_CONFLICT, остальные — BACKUP_KEEP
      var all = store.getAll();
      all.onsuccess = function() {
        var rows = all.result || [];
        rows.sort(function(a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
        rows.filter(function(r) { return r.reason === "sync"; }).slice(BACKUP_KEEP_SYNC).forEach(function(r) { store.delete(r.id); });
        rows.filter(function(r) { return r.reason === "conflict"; }).slice(BACKUP_KEEP_CONFLICT).forEach(function(r) { store.delete(r.id); });
        rows.filter(function(r) { return r.reason !== "sync" && r.reason !== "conflict"; }).slice(BACKUP_KEEP).forEach(function(r) { store.delete(r.id); });
      };
      tx.oncomplete = function() {
        db.close();
        _backupLog("info", "снапшот создан (" + (reason || "manual") + "), персонажей: " + snap.characters.length);
        resolve(true);
      };
      tx.onerror = function() { db.close(); reject(tx.error); };
      tx.onabort = function() { db.close(); reject(tx.error || new Error("transaction abort")); };
    });
  });
}

// Авто-снапшот на старте — не чаще 1 раза в календарный (локальный) день
function initAutoBackup() {
  try {
    var d = new Date();
    var today = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    var last = null;
    try { last = localStorage.getItem(BACKUP_DAY_KEY); } catch (e) {}
    if (last === today) return;
    createBackupSnapshot("auto").then(function(res) {
      if (res === null) return; // пустое состояние: ключ не ставим — попробуем при следующем старте
      try { localStorage.setItem(BACKUP_DAY_KEY, today); } catch (e) {}
    }).catch(function(e) {
      _backupLog("warn", "авто-снапшот не\u00a0записан: " + ((e && e.message) || e));
    });
  } catch (e) { window.__catchLog && window.__catchLog("backup:init", e); }
}

function restoreBackupSnapshot(id) {
  listBackupSnapshots().then(function(rows) {
    var row = null;
    for (var i = 0; i < rows.length; i++) { if (rows[i].id === id) { row = rows[i]; break; } }
    if (!row || !row.payload) { showToast("Копия не\u00a0найдена", "error"); return; }
    var chars = _extractCharsFromImport(row.payload);
    var valid = (chars || []).filter(_isValidImportedChar);
    if (_isLibsOnlyBackup(row.payload, chars)) { _confirmLibsRestore(row.payload, "pre-restore"); return; }
    if (!valid.length) { showToast("В\u00a0копии нет валидных персонажей", "error"); return; }
    if (_saveBlocked === "tab") { showToast("Данные изменены в\u00a0другой вкладке — перезагрузите страницу и\u00a0повторите", "error"); return; }
    var skipped = chars.length - valid.length;
    showConfirmModal("Восстановление копии",
      "Восстановить " + valid.length + " персонаж(а/ей) из\u00a0копии от " + _backupFmtDate(row.createdAt) + "? Все текущие данные будут заменены." + (skipped ? " Пропущено повреждённых: " + skipped + "." : ""),
      function() {
        // Текущее состояние тоже страхуем — восстановление так же разрушительно, как импорт
        var pre;
        try { pre = createBackupSnapshot("pre-restore").catch(function() {}); } catch (e) { pre = null; }
        var failed = _applyFullRestore(row.payload, valid);
        if (failed === valid.length) { showToast("Ни\u00a0один персонаж не\u00a0прочитан — текущие данные не\u00a0тронуты", "error"); return; }
        _backupLog("action", "восстановлен снапшот #" + id + " от " + _backupFmtDate(row.createdAt), { chars: valid.length });
        skipped += failed;
        if (!_restoreSaved) showToast(RESTORE_UNSAVED_MSG, "error");
        else showToast("Восстановлено: " + characters.length + (skipped ? " (пропущено " + skipped + ")" : ""), "success");
        (pre || Promise.resolve()).then(renderBackupList);
      }, "Восстановить", { icon: "archive" });
  }).catch(function(e) {
    _backupLog("error", "restore: " + ((e && e.message) || e));
    showToast("Не\u00a0удалось прочитать копию", "error");
  });
}

function createBackupNow() {
  createBackupSnapshot("manual").then(function(res) {
    if (res === null) { showToast("Нечего сохранять — список персонажей пуст", "warn"); return; }
    showToast("Резервная копия создана", "success");
    renderBackupList();
  }).catch(function(e) {
    _backupLog("error", "manual: " + ((e && e.message) || e));
    showToast("Не\u00a0удалось создать копию", "error");
  });
}

// ---------- UI (панель на экране персонажей, index.html) ----------

function _backupFmtDate(ts) {
  try {
    return new Date(ts).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch (e) { return String(ts); }
}

function toggleBackupPanel() {
  var panel = $("backup-panel");
  if (!panel) return;
  var tbtn = $("backup-toggle-btn");
  panel.hidden = !panel.hidden;
  if (tbtn) tbtn.setAttribute("aria-expanded", panel.hidden ? "false" : "true");
  if (panel.hidden) return;
  renderBackupList();
  // PLAY2-9 (PT-187): панель под сеткой кнопок — подтягиваем её в вид.
  if (panel.scrollIntoView) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function renderBackupList() {
  var panel = $("backup-panel");
  var list = $("backup-list");
  if (!panel || !list || panel.hidden) return;
  list.innerHTML = "";
  listBackupSnapshots().then(function(rows) {
    if (!rows.length) {
      list.innerHTML = '<div class="backup-empty">Пока нет ни\u00a0одной копии</div>';
      return;
    }
    rows.forEach(function(row) {
      var item = document.createElement("div");
      item.className = "backup-item list-row";
      var info = document.createElement("div");
      info.className = "backup-info";
      var line1 = document.createElement("div");
      line1.className = "backup-when";
      line1.textContent = _backupFmtDate(row.createdAt);
      var line2 = document.createElement("div");
      line2.className = "backup-meta";
      line2.textContent = "Персонажей: " + (row.charCount != null ? row.charCount : "?") + " · " + (BACKUP_REASON_LABELS[row.reason] || row.reason || "—");
      info.appendChild(line1);
      info.appendChild(line2);
      var btn = document.createElement("button");
      btn.className = "btn btn-text btn-sm backup-restore-btn";
      btn.textContent = "Восстановить";
      btn.onclick = function() { restoreBackupSnapshot(row.id); };
      item.appendChild(info);
      item.appendChild(btn);
      list.appendChild(item);
    });
  }).catch(function(e) {
    _backupLog("error", "list: " + ((e && e.message) || e));
    list.innerHTML = '<div class="backup-empty">Не\u00a0удалось прочитать копии (IndexedDB недоступен)</div>';
  });
}
