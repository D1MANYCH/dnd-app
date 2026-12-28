// ============================================================
// app-ui.js — Интерфейс: аватар, кубики, аккордеоны,
// ресурсы класса, ASI, журнал, спутники, черты, профили
// ============================================================

// ============================================
// UI-10. Skeleton-лоадеры + подсветка поиска
// ============================================

/** Заполняет контейнер мерцающими skeleton-плашками.
 *  variant: "list" (заклинания/инвентарь) | "card" (билды). */
function injectSkeletons(containerId, count, variant) {
  var c = document.getElementById(containerId);
  if (!c) return;
  var isCard = variant === "card";
  var rowCls = "skel-row" + (isCard ? " skel-card" : "");
  var row = '<div class="' + rowCls + '">' +
              '<div class="skel-line skel-line-title"></div>' +
              '<div class="skel-line skel-line-sub"></div>' +
              (isCard ? '<div class="skel-line skel-line-mini"></div>' : '') +
            '</div>';
  c.innerHTML = '<div class="skeleton-list" aria-hidden="true">' + row.repeat(count) + '</div>';
}

/** Показывает skeleton один раз за сессию для данного ключа, затем
 *  через delay вызывает renderFn (который рендерит реальный список).
 *  Возвращает true, если skeleton показан (вызывающий должен сделать return). */
function firstLoadSkeleton(key, containerId, count, variant, renderFn, delay) {
  if (!window._skelDone) window._skelDone = {};
  if (window._skelDone[key]) return false;
  window._skelDone[key] = true;
  injectSkeletons(containerId, count, variant);
  setTimeout(renderFn, delay || 300);
  return true;
}

/** Экранирует text и оборачивает вхождения query в <mark class="search-hl">.
 *  Регистронезависимо. Возвращает безопасный HTML. */
function highlightMatch(text, query) {
  var raw = text == null ? "" : String(text);
  var q = (query == null ? "" : String(query)).trim();
  if (!q) return escapeHtml(raw);
  // РЕВ-4: ищем в сырой строке, экранируем куски — иначе «amp»/«39»/«lt» попадали внутрь сущностей
  var rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
  var out = "", last = 0, m;
  while ((m = rx.exec(raw)) !== null) {
    if (!m[0]) { rx.lastIndex++; continue; }
    out += escapeHtml(raw.slice(last, m.index)) + '<mark class="search-hl">' + escapeHtml(m[0]) + '</mark>';
    last = m.index + m[0].length;
  }
  return out + escapeHtml(raw.slice(last));
}

/** FIN-10: заполняет datalist подсказок божеств из DEITIES_DATA.
 *  Значение опции = имя божества (попадает в поле), текст-подсказка =
 *  «титул · мировоззрение · рекомендуемые домены». Список статичен →
 *  достаточно вызвать один раз при загрузке (app-core onload). */
function renderDeityDatalist() {
  var dl = document.getElementById("deity-datalist");
  if (typeof DEITIES_DATA === "undefined") return;
  if (!dl) {
    dl = document.createElement("datalist");
    dl.id = "deity-datalist";
    document.body.appendChild(dl);
  }
  var labels = (typeof DEITY_ALIGN_LABELS !== "undefined") ? DEITY_ALIGN_LABELS : {};
  var html = "";
  DEITIES_DATA.forEach(function(d) {
    var al = labels[d.alignment] || d.alignment;
    var hint = [d.title, al, d.domains].filter(Boolean).join(" · ");
    html += '<option value="' + escapeHtml(d.name) + '">' + escapeHtml(hint) + '</option>';
  });
  dl.innerHTML = html;
}

// ============================================
// АВАТАР ПЕРСОНАЖА
// ============================================

/** Открыть модалку аватара для текущего персонажа */
function openAvatarModal(event) {
  if (event) event.stopPropagation();
  if (!currentId) return;
  const char = getCurrentChar();
  if (!char) return;
  // Показать текущий аватар в превью
  const preview = $("avatar-modal-preview");
  if (preview) {
    if (safeImageSrc(char.avatar)) {
      preview.innerHTML = "<img src=\"" + escapeHtml(safeImageSrc(char.avatar)) + "\" alt=\"Аватар\">";
    } else {
      preview.innerHTML = char.class ? ("<span class=\"avatar-modal-placeholder\">" + getClassIcon(char.class) + "</span>") : AVATAR_FALLBACK_IMG;
    }
  }
  const urlInput = $("avatar-url-input");
  if (urlInput) { urlInput.value = ""; clearFieldError(urlInput); }
  openModal("avatar-modal");
}

function closeAvatarModal() { closeModal("avatar-modal"); }

/** Загрузить аватар с устройства — сжимаем до 400×400 через canvas */
function handleAvatarFile(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) { showToast("Выберите файл изображения", "error"); return; }
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const MAX = 400;
      const scale = Math.min(1, MAX / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
      applyAvatar(dataUrl);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  // Сбросить input чтобы можно было выбрать тот же файл повторно
  input.value = "";
}

/** Сохранить аватар по URL */
function applyAvatarFromUrl() {
  const url = ($("avatar-url-input")?.value || "").trim();
  if (!url) { showFieldError("avatar-url-input", "Вставьте ссылку на\u00a0изображение"); return; }
  if (!safeImageSrc(url)) { showFieldError("avatar-url-input", "Нужна ссылка, начинающаяся с\u00a0https://"); return; }
  // Проверяем что ссылка похожа на картинку
  applyAvatar(url);
}

/** Применить аватар (base64 или URL) — сохранить и перерисовать */
function applyAvatar(src) {
  if (!currentId) return;
  const char = getCurrentChar();
  if (!char) return;
  char.avatar = src;
  char.updatedAt = Date.now();
  saveToLocal();
  // Обновить превью в модалке
  const preview = $("avatar-modal-preview");
  if (preview) preview.innerHTML = "<img src=\"" + escapeHtml(safeImageSrc(src)) + "\" alt=\"Аватар\">";
  // Обновить аватар в шапке листа
  // Перерисовать карточку в списке
  renderCharacterList();
  showToast("Аватар сохранён", "success");
}

/** Удалить аватар */
function removeAvatar(event) {
  if (event) event.stopPropagation();
  if (!currentId) return;
  const char = getCurrentChar();
  if (!char) return;
  char.avatar = null;
  char.updatedAt = Date.now();
  saveToLocal();
  const preview = $("avatar-modal-preview");
  if (preview) preview.innerHTML = char.class ? ("<span class=\"avatar-modal-placeholder\">" + getClassIcon(char.class) + "</span>") : AVATAR_FALLBACK_IMG;
  renderCharacterList();
  showToast("Аватар удалён", "info");
}

/** HTML-помощник для placeholder-аватара (без билда/без класса) */
const AVATAR_FALLBACK_IMG = '<img class="avatar-modal-fallback" src="assets/avatar-fallback.webp" alt="">';

/** Обновить аватар в шапке листа персонажа */


function prefersReducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

// UI-11: count-up числа в элементе от from к to (ease-out cubic).
// reduced-motion / нечисловые / равные значения → мгновенная установка.
function animateCountUp(el, from, to, duration) {
  if (!el) return;
  from = Number(from); to = Number(to);
  if (!isFinite(from) || !isFinite(to)) { el.textContent = to; return; }
  if (from === to || prefersReducedMotion()) { el.textContent = to; return; }
  duration = duration || 400;
  if (el._countRaf) cancelAnimationFrame(el._countRaf);
  var t0 = performance.now();
  function tick(now) {
    var t = Math.min(1, (now - t0) / duration);
    var k = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(from + (to - from) * k);
    if (t < 1) { el._countRaf = requestAnimationFrame(tick); }
    else { el.textContent = to; el._countRaf = null; }
  }
  el._countRaf = requestAnimationFrame(tick);
}
window.animateCountUp = animateCountUp;

// ============================================
// АСИ — Улучшение характеристик
// ============================================
// openASIModal и closeASIModal определены ниже

// ============================================================
// BUGFIX-5: глобальный onerror-toast для uncaught ошибок
// Чтобы пользователь увидел сбой сразу, а не «приложение зависло».
// Лог в console.error остаётся для DevTools, toast — для UX.
// ============================================================
(function() {
  var _lastErrAt = 0;
  function _reportError(label, detail) {
    var now = Date.now();
    if (now - _lastErrAt < 1500) return; // throttle: не спамить toast при каскаде
    _lastErrAt = now;
    if (typeof showToast === 'function') {
      showToast("⚠️ Ошибка: " + (detail || label || 'неизвестно'), "error");
    }
  }
  window.addEventListener('error', function(e) {
    var msg = (e && e.message) ? String(e.message) : '';
    if (/ResizeObserver loop/.test(msg)) return;
    if (e && e.error) console.error('[uncaught]', e.error);
    else if (msg) console.error('[uncaught]', msg);
    _reportError('Uncaught', msg.slice(0, 80));
  });
  window.addEventListener('unhandledrejection', function(e) {
    var reason = e && e.reason;
    var msg = reason && reason.message ? reason.message : String(reason || '');
    console.error('[unhandled-rejection]', reason);
    _reportError('Promise rejection', msg.slice(0, 80));
  });
})();

// ============================================================
// Регистрация Service Worker + автообнаружение обновлений
// ============================================================
// Первая установка: прогресс, сообщение о готовности и повтор после сбоя.
// Обновления сюда не попадают — у них есть контроллер и своё окно.
var SW_INSTALL_RETRIES = 3;
var _swRetryLeft = SW_INSTALL_RETRIES;
var _swWatched = null;
function swProgressToast(percent) {
  var container = $("hp-toast-container");
  if (!container) return;
  var toast = $("sw-offline-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "sw-offline-toast";
    toast.className = "hp-toast app-toast app-toast-info";
    toast.innerHTML = "<span class='app-toast-mark' aria-hidden='true'></span><span id='sw-offline-toast-text'></span>";
    container.appendChild(toast);
  }
  $("sw-offline-toast-text").textContent = "Сохраняем для работы без интернета: " + percent + "%. Не закрывайте страницу";
}
function swProgressToastRemove() {
  var toast = $("sw-offline-toast");
  if (toast) toast.remove();
}
function swInstallFailed(retry) {
  if (navigator.onLine !== false && _swRetryLeft > 0) {
    _swRetryLeft--;
    setTimeout(retry, 15000);
    return;
  }
  swProgressToastRemove();
  showToast("Не удалось сохранить для работы без интернета. Докачаем, когда появится сеть", "warn");
  window.addEventListener('online', function() {
    _swRetryLeft = SW_INSTALL_RETRIES;
    retry();
  }, { once: true });
}
function swWatchFirstInstall(worker, retry) {
  if (navigator.serviceWorker.controller || worker === _swWatched) return;
  _swWatched = worker;
  worker.addEventListener('statechange', function() {
    if (worker.state === 'activated') {
      swProgressToastRemove();
      var savedShown = false;
      try { savedShown = localStorage.getItem("dnd_sw_saved_toast") === "1"; localStorage.setItem("dnd_sw_saved_toast", "1"); } catch (e) {}
      if (!savedShown) showToast("Сохранено: приложение работает без интернета", "success");
    } else if (worker.state === 'redundant') {
      swInstallFailed(retry);
    }
  });
}

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.addEventListener('message', function(e) {
    if (!e.data || e.data.type !== 'PRECACHE_PROGRESS' || navigator.serviceWorker.controller) return;
    if (e.data.percent < 100) swProgressToast(e.data.percent);
  });
  window.addEventListener('load', function() {
    checkWhatsNew();
    swRegister();
    var refreshing = false;
    // AUD-2 (W1): первый визит — clients.claim() даёт controllerchange без смены
    // версии; перезагружаем только при замене уже работавшего контроллера.
    var hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function() {
      if (!hadController) { hadController = true; return; }
      if (!refreshing) { refreshing = true; window.location.reload(); }
    });
  });
  function swRegister() {
    navigator.serviceWorker.register('./sw.js')
      .then(function(reg) {
        if (reg.waiting) {
          showUpdateModal(reg.waiting);
          updateVersionBlock(true, reg.waiting);
        } else {
          updateVersionBlock(false);
        }
        if (reg.installing) swWatchFirstInstall(reg.installing, swRegister);
        reg.addEventListener('updatefound', function() {
          var newWorker = reg.installing;
          if (!newWorker) return;
          swWatchFirstInstall(newWorker, swRegister);
          newWorker.addEventListener('statechange', function() {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              showUpdateModal(newWorker);
              updateVersionBlock(true, newWorker);
            }
          });
        });
      })
      .catch(function(err) {
        console.error('[PWA] SW ошибка:', err);
        updateVersionBlock(false);
        if (!navigator.serviceWorker.controller) swInstallFailed(swRegister);
      });
  }
} else {
  window.addEventListener('load', function() { updateVersionBlock(false); });
}

// ── Блок Telegram-канала для окон обновления (анонсы + новости) ──
// STYLE: язык встречающего экрана — плоская строка с ромбом, без коробки и
// без бренд-цветов Telegram (они не проходили контраст на светлой теме).
function swTelegramBlock() {
  var tgUrl = (typeof APP_TELEGRAM_URL === 'string' && APP_TELEGRAM_URL) ? APP_TELEGRAM_URL : 'https://t.me/dndlistru';
  return '<a class="sw-update-tg" href="' + escapeHtml(tgUrl) + '" target="_blank" rel="noopener">' +
      '<span class="home-bullet home-bullet--sm" aria-hidden="true"></span>' +
      '<span class="sw-update-tg-text"><b>Telegram-канал @dndlistru</b>' +
        '<span class="sw-update-tg-sub">Анонсы обновлений, опросы, новости</span></span>' +
      '<span class="sw-update-tg-arrow" aria-hidden="true">→</span>' +
    '</a>';
}

// ── Строка поддержки на Boosty — только в «Что нового», пустой URL → ничего ──
function swSupportBlock() {
  var url = (typeof APP_BOOSTY_URL === 'string') ? APP_BOOSTY_URL.trim() : '';
  if (!url) return '';
  return '<a class="sw-update-tg sw-update-support" href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' +
      '<span class="home-bullet home-bullet--sm" aria-hidden="true"></span>' +
      '<span class="sw-update-tg-text"><b>Поддержать на\u00a0Boosty</b>' +
        '<span class="sw-update-tg-sub">Добровольно — приложение остаётся бесплатным</span></span>' +
      '<span class="sw-update-tg-arrow" aria-hidden="true">→</span>' +
    '</a>';
}

// ── Окно "Установить обновление" (до установки — без changelog) ──
function showUpdateModal(worker) {
  if ($('sw-update-modal')) return;
  // PLAY2-8 (PT-095/179): «Позже» действует до конца сессии вкладки
  try { if (sessionStorage.getItem('dnd_update_later') === '1') return; } catch(e) {}
  var ver = (typeof APP_VERSION !== 'undefined') ? APP_VERSION : '?';
  try { localStorage.setItem('dnd_pre_update_version', ver); } catch(e) {}
  var modal = document.createElement('div');
  modal.id = 'sw-update-modal';
  modal.innerHTML =
    '<div class="sw-update-box">' +
      '<div class="sw-update-header">' +
        '<div class="sw-update-title">Доступно обновление</div>' +
        '<div class="sw-update-version">Текущая версия · v' + escapeHtml(ver) + '</div>' +
      '</div>' +
      '<div class="sw-update-body">' +
      '<div class="sw-update-safe">Персонажи и\u00a0данные сохранятся — обновление меняет только код приложения, данные хранятся отдельно в\u00a0браузере.</div>' +
      swTelegramBlock() +
      '</div>' +
      '<div class="sw-update-btns"><button class="sw-act" id="sw-update-later">Позже</button><button class="sw-act sw-act--go" id="sw-update-now">Установить обновление</button></div>' +
    '</div>';
  document.body.appendChild(modal);
  requestAnimationFrame(function() { modal.classList.add('sw-update-visible'); });
  $('sw-update-now').addEventListener('click', function() {
    $('sw-update-now').textContent = '⏳ Обновляем…';
    $('sw-update-now').disabled = true;
    $('sw-update-later').disabled = true;
    worker.postMessage({ type: 'SKIP_WAITING' });
  });
  function later() {
    try { sessionStorage.setItem('dnd_update_later', '1'); } catch(e) {}
    document.removeEventListener('keydown', onKey, true);
    modal.style.pointerEvents = 'none'; // клик во время затухания уходит в меню под окном
    modal.classList.remove('sw-update-visible');
    setTimeout(function() { if (modal.parentNode) modal.remove(); }, 300);
  }
  function onKey(e) {
    if (e.key !== 'Escape' || $('sw-update-later').disabled) return;
    e.stopPropagation();
    later();
  }
  document.addEventListener('keydown', onKey, true);
  $('sw-update-later').addEventListener('click', later);
}

// ── Проверка "Что нового" после перезагрузки ──
function checkWhatsNew() {
  try {
    var prevVer = localStorage.getItem('dnd_pre_update_version');
    if (!prevVer) return;
    var curVer = (typeof APP_VERSION !== 'undefined') ? APP_VERSION : null;
    if (!curVer || prevVer === curVer) return;
    localStorage.removeItem('dnd_pre_update_version');
    showWhatsNewModal(prevVer, curVer);
  } catch(e) {}
}

// ── Окно "Что нового" (после установки — с changelog) ──
function showWhatsNewModal(prevVer, newVer) {
  if ($('sw-update-modal')) return;
  var latest = (typeof APP_CHANGELOG_RECENT !== 'undefined' && APP_CHANGELOG_RECENT.length > 0) ? APP_CHANGELOG_RECENT[0] : null;
  // STYLE: тип записи кодирует залитый ромб цветом токена (как в «Журнале»),
  // а не эмодзи с хардкод-цветом — иначе на светлой теме половина не читалась.
  var typeVar = { feat:'var(--success)', fix:'var(--danger)', improve:'var(--info)', data:'var(--accent)', chore:'var(--text-mute)' };
  var changesList = latest ? latest.changes.map(function(c) {
    return '<div class="sw-change-item list-row"><span class="home-bullet home-bullet--sm sw-change-dia" style="--home-accent:' + (typeVar[c.type] || 'var(--text-mute)') + '" aria-hidden="true"></span><span class="sw-change-text">' + escapeHtml(clCleanText(c.text)) + '</span></div>';
  }).join('') : '<div class="sw-change-item list-row"><span class="sw-change-text">Улучшения и\u00a0исправления</span></div>';
  var modal = document.createElement('div');
  modal.id = 'sw-update-modal';
  modal.innerHTML =
    '<div class="sw-update-box">' +
      '<div class="sw-update-header">' +
        '<div class="sw-update-title">Обновлено</div>' +
        '<div class="sw-update-version">v' + escapeHtml(prevVer) + ' → v' + escapeHtml(newVer) + (latest ? ' · ' + escapeHtml(latest.date) : '') + '</div>' +
      '</div>' +
      '<div class="sw-update-body">' +
      '<div class="sw-update-changes"><div class="sw-changes-title">Что нового<span class="sw-changes-count">' + (latest ? latest.changes.length : 0) + '</span></div>' + changesList +
        (latest ? '<a class="sw-update-more" href="' + RELEASES_URL + '#v' + encodeURIComponent(latest.version) + '" target="_blank" rel="noopener">Что менялось в\u00a0коде →</a>' : '') +
      '</div>' +
      '<div class="sw-update-safe">Все данные сохранены — ваши персонажи и\u00a0заклинания на\u00a0месте.</div>' +
      swTelegramBlock() +
      swSupportBlock() +
      '</div>' +
      '<div class="sw-update-btns"><button class="sw-act sw-act--go" id="sw-update-now">Понятно</button></div>' +
    '</div>';
  document.body.appendChild(modal);
  requestAnimationFrame(function() { modal.classList.add('sw-update-visible'); });
  $('sw-update-now').addEventListener('click', function() {
    modal.classList.remove('sw-update-visible');
    setTimeout(function() { if (modal.parentNode) modal.remove(); }, 300);
  });
}


// ============================================================
// АККОРДЕОН — сворачиваемые секции
// ============================================================
function toggleAccordion(btn) {
  var body = btn.nextElementSibling;
  if (!body) return;
  var isOpen = btn.getAttribute("aria-expanded") === "true";
  // UI5-6: шеврон ▸ поворачивается через CSS от [aria-expanded] (см. .accordion-arrow в style.css),
  // JS больше не свопает символ — только переключает aria-expanded.
  if (isOpen) {
    body.style.display = "none";
    btn.setAttribute("aria-expanded", "false");
  } else {
    body.style.display = "";
    btn.setAttribute("aria-expanded", "true");
  }
}

// ============================================================
// КЛАССОВЫЕ РЕСУРСЫ — трекер + АСИ
// ============================================================

// Инициализация resources в персонаже если отсутствуют
function initCharResources(char) {
  if (!char.resources) char.resources = {};
}

// Вычислить максимум ресурса по уровню и характеристикам.
// LVL-1: уровень берётся у КЛАССА, давшего ресурс (_clsLevel проставляет
// getCharResourceDefs), а не у персонажа. Иначе у Плут 2 / Монах 2 ци считалось
// по суммарным 4, а «Наложение рук» Паладина 2 давало пул как на 5 уровне.
// Фолбэк на char.level — для прямых вызовов с сырым ресурсом из константы.
function getResourceMax(res, char) {
  var level = (res && typeof res._clsLevel === "number" && res._clsLevel > 0)
    ? res._clsLevel : (char.level || 1);
  var raw = res.maxByLevel ? (res.maxByLevel[level] !== undefined ? res.maxByLevel[level] : 0) : 0;
  if (raw === "level")       return level;
  if (raw === "cha")         return Math.max(1, rulesStatMod(char, "cha"));
  if (raw === "cha_plus1")   return Math.max(1, rulesStatMod(char, "cha") + 1);
  if (raw === "wis")         return Math.max(1, rulesStatMod(char, "wis"));
  if (raw === "con")         return Math.max(1, rulesStatMod(char, "con"));  // DOP-4: Рыцарь Эха
  if (raw === "int")         return Math.max(1, rulesStatMod(char, "int"));  // DOP-4: хронургия/гравитургия
  if (raw === "pb")          return getProficiencyBonus(char.level || level);  // Бронник: бонус мастерства
  if (raw === "level5")      return level * 5;  // Наложение рук — пул ХП
  if (raw === 99)            return 99; // Безлимит (Ярость 20 ур.)
  // ХБП-10а: формула класса пакета — сумма слагаемых level / half / pb / характеристика / число («level+wis»)
  if (typeof raw === "string" && /^(level|half|pb|str|dex|con|int|wis|cha|\d{1,2})(\+(level|half|pb|str|dex|con|int|wis|cha|\d{1,2}))*$/.test(raw)) {
    var sum = 0, hasStat = false;
    raw.split("+").forEach(function(t) {
      if (t === "level") sum += level;
      else if (t === "half") sum += Math.floor(level / 2);
      else if (t === "pb") sum += getProficiencyBonus(char.level || level);
      else if (/^\d+$/.test(t)) sum += parseInt(t, 10);
      else { sum += rulesStatMod(char, t); hasStat = true; }
    });
    return hasStat ? Math.max(1, sum) : Math.max(0, sum);
  }
  return parseInt(raw, 10) || 0;
}

// SDR-1: объединить ресурсы класса и подкласса в один список.
// LVL-1: перебираются ВСЕ классы персонажа, а не только char.class (= первый).
// Каждому ресурсу проставляются _cls и _clsLevel — от них getResourceMax считает
// лимит. Записи копируются: CLASS_RESOURCES/SUBCLASS_RESOURCES — константы.
// Возвращает {resources, passives[], subclassSpells[]} либо null, если ресурсов нет.
function getCharResourceDefs(char) {
  if (!char) return null;
  var pairs = (typeof getCharClassPairs === "function")
    ? getCharClassPairs(char)
    : (char.class ? [{ cls: char.class, sub: char.subclass || "" }] : []);
  var resources = [], passives = [], subclassSpells = [];
  pairs.forEach(function(p) {
    var lvl = (typeof charClassLevel === "function") ? charClassLevel(char, p.cls) : (char.level || 1);
    if (!lvl) lvl = char.level || 1;
    var base = edData(char).CLASS_RESOURCES[p.cls] || null;
    var own = (base && Array.isArray(base.resources)) ? base.resources.slice() : [];
    var subDef = p.sub ? edData(char).SUBCLASS_RESOURCES[p.sub] : null;
    if (subDef && Array.isArray(subDef.resources)) own = own.concat(subDef.resources);
    own.forEach(function(r) {
      var copy = Object.assign({}, r);
      copy._cls = p.cls;
      copy._clsLevel = lvl;
      resources.push(copy);
    });
    if (base && base.passive && base.passive.notes) passives.push({ cls: p.cls, notes: crPassiveNotes(char, p.cls, base.passive.notes) });
    // SDR-2: списки заклинаний подкласса (домены/клятвы/покровители) — для отображения
    var ss = (subDef && subDef.passive) ? subDef.passive.subclassSpells : null;
    if (ss) subclassSpells.push({ cls: p.cls, level: lvl, ss: ss });
  });
  // БОЙ-3: «1 раз до отдыха» у расы и черт — те же отметки и тот же сброс
  resources = resources.concat(rulesOwnResources(char));
  if (!resources.length && !subclassSpells.length) return null;
  return { resources: resources, passives: passives, subclassSpells: subclassSpells };
}

// SDR-1: текущий размер кости ресурса по dieSizeByLevel (ближайшее значение ≤ уровня).
// Для ресурсов без dieSizeByLevel возвращает "" (ничего не показываем).
function currentDieSize(res, level) {
  if (!res || !res.dieSizeByLevel) return "";
  var best = "";
  Object.keys(res.dieSizeByLevel).map(Number).sort(function(a, b){ return a - b; }).forEach(function(lv){
    if (level >= lv) best = res.dieSizeByLevel[lv];
  });
  return best;
}

// LVL-3: строка ресурса по рецепту «Здоровье и Бой» — ромб раскрытия, имя,
// справа заряды. Коробок (.resource-card), залитых «Использовать»/«Сброс» и
// счётчика между ними больше нет.
function crRow(name, meta, body, opts) {
  opts = opts || {};
  // mute приглушает только ИМЯ: пустой ромб по легенде значит «продолжения
  // нет», а эта строка раскрывается (внутри заметки и описание ресурса).
  return '<div class="hp-row list-row" onclick="hpToggleRow(this)">' +
    '<span class="disc-diamond"></span>' +
    '<span class="hp-row-name' + (opts.mute ? " pg-name--mute" : "") + '">' + name + '</span>' +
    (meta || "") +
    '</div><div class="hp-row-body">' + body + '</div>';
}

// Восстановление — словами, а не бейджем-пилюлей: подпись читается в раскрытии
// вместе с классом-источником («Варвар · долгий отдых»).
function crRestoreLabel(res) {
  if (res.restoreOn === "short") return "короткий отдых";
  // E24-8: Ярость/Второе дыхание 2024 — все за долгий, одно за короткий отдых
  if (res.restoreOn === "long" && res.restoreShortOne) return "продолжительный отдых · 1 за\u00a0короткий";
  if (res.shortRegain) return "продолжительный отдых · +" + res.shortRegain.amount + " за\u00a0короткий с " + res.shortRegain.from + " ур.";
  if (res.restoreOn === "long" && res.shortFromLevel) return "продолжительный отдых · короткий с " + res.shortFromLevel + " ур.";
  if (res.restoreOn === "long" || res.restoreOn === "long_once") return "продолжительный отдых";
  if (res.restoreOn === "turn") return "каждый ход";
  if (res._own && res.restoreOn === "none") return "возврат вручную"; // БОЙ-5: своё умение
  return "";
}

// LVL-3: подача зависит от величины максимума. Порог ромбов — 6: фиксированных
// максимумов 7–8 в данных нет вовсе, а на 390 px шесть ромбов оставляют запас
// под самое длинное имя ресурса, восемь — вылезают за строку.
var CR_PIP_LIMIT = 6;

function crResourceRow(res, char) {
  var max = getResourceMax(res, char);
  if (max === 0) return ""; // ещё не открыт на этом уровне класса
  var used = char.resources[res.id] || 0;
  if (used > max) { used = max; char.resources[res.id] = used; }
  var remaining = max - used;
  // SDR-1: размер кости — по уровню КЛАССА-источника (LVL-1), иначе кости
  // превосходства мистического рыцаря росли бы от суммарного уровня.
  var dieSize = currentDieSize(res, res._clsLevel || char.level || 1);
  var id = escapeHtml(res.id);
  var spend = function(label, delta) {
    return '<button type="button" class="hp-act" onclick="spendResource(\'' + id + '\',' + delta + ')">' + label + '</button>';
  };

  var meta, acts;
  if (res.isPool) {
    // Пул хитов («Наложение рук») — не заряды: число и шаг в 5 ХП
    meta = '<span class="hp-row-meta"><b>' + remaining + '</b> / ' + max + '</span>';
    acts = spend("− 5", 5) + spend("− 1", 1) + spend("+ 1", -1);
  } else if (max === 99) {
    meta = '<span class="hp-row-meta">∞</span>';
    acts = "";
  } else if (max <= CR_PIP_LIMIT && !res.flexibleCasting) {
    // PLAY5-8 (PT-626/640/658): ромбы — кнопки с именем для экранного диктора и счётчик «осталось / всего»
    var pips = '<span class="cr-pip-count" aria-hidden="true">' + remaining + "/" + max + "</span>";
    var rn = escapeHtml(crResName(res, char));
    for (var p = 0; p < max; p++) {
      var act = p < remaining ? "Потратить один" : "Вернуть один";
      pips += '<button type="button" class="cr-pip' + (p < remaining ? " cr-pip--full" : "") +
        '" title="' + act + '" aria-label="' + rn + ": осталось " + remaining + " из " + max + ". " + act + '" onclick="event.stopPropagation(); toggleResourcePip(\'' + id + '\',' + p + ')"></button>';
    }
    meta = '<span class="cr-pips">' + pips + '</span>';
    acts = '<span class="hp-row-hint">Заполненный ромб — потратить один, пустой — вернуть.</span>';
  } else {
    meta = '<span class="hp-row-meta"><b>' + remaining + '</b> / ' + max + '</span>';
    acts = spend("− 1", 1) + spend("+ 1", -1);
  }

  if (res.slotRecovery || res.pointRecovery) acts = crRecoveryHint();
  if (res.flexibleCasting) acts += crFlexActs(res, char, used, remaining);
  if (res.portent) {
    meta = crPortentMeta(char, used, max);
    acts = crPortentActs(char);
  }
  // PT-065/049: кость ресурса (превосходства и т.п.) — потратить и бросить
  if (dieSize && remaining > 0 && !res.isPool) acts += '<button type="button" class="hp-act" onclick="event.stopPropagation();rollResourceDie(\'' + id + '\')">Бросить ' + escapeHtml(dieSize) + '</button>';
  // PLAY3-4: Скрытая атака — потратить ход и бросить Nк6
  if (res.sneakAttack && remaining > 0) acts += '<button type="button" class="hp-act" onclick="event.stopPropagation();rollSneakAttack(\'' + id + '\')">Бросить ' + Math.ceil((res._clsLevel || char.level || 1) / 2) + 'к6</button>';
  // РОСТ-6: вход в облик — с экрана выбора зверя
  if (res.id === "wild_shape" && remaining > 0 && typeof openWildShapePicker === "function") acts += '<button type="button" class="hp-act" onclick="event.stopPropagation();openWildShapePicker()">Принять облик</button>';
  // PLAY5-2а: ресурс с эффектом (Ярость) — вход тратит заряд и включает эффект, выход снимает его
  var fxOn = !!res.effect && (char.effects || []).indexOf(res.effect) !== -1;
  if (fxOn) acts += '<button type="button" class="hp-act" onclick="event.stopPropagation();resourceEffectOff(\'' + id + '\')">' + escapeHtml(res.effectOff || "Выключить") + '</button>';
  else if (res.effect && (remaining > 0 || max === 99)) acts += '<button type="button" class="hp-act" onclick="event.stopPropagation();spendResource(\'' + id + '\',1)">' + escapeHtml(res.effectOn || "Включить") + '</button>';

  var src = escapeHtml(res._cls || "");
  var rest = crRestoreLabel(res);
  if (rest) src += (src ? ' <span class="hp-dot">·</span> ' : "") + rest;

  var body = '<p class="hp-row-hint">' + escapeHtml(res.desc || "") + "</p>" +
    (src ? '<p class="hp-row-hint">' + src + "</p>" : "") +
    '<div class="hp-row-line">' + acts +
      (used > 0 && !res.portent ? '<button type="button" class="hp-act" onclick="resetResource(\'' + id + '\')">Сбросить</button>' : "") +
    "</div>";

  var name = escapeHtml(crResName(res, char)) + (dieSize ? ' <i class="cr-die">(' + escapeHtml(dieSize) + ")</i>" : "") + (res.sneakAttack ? ' <i class="cr-die">(' + Math.ceil((res._clsLevel || char.level || 1) / 2) + "к6)</i>" : "") + (fxOn ? ' <span class="hp-dot">·</span> активна' : "");
  return crRow(name, meta, body);
}

// PLAY5-3: кнопки восстановления — только на экране итога короткого отдыха (_restRecoveryHtml)
function crRecoveryHint() {
  return '<span class="hp-row-hint">Возвращается на экране итога короткого отдыха.</span>';
}

// PT-504: фирменное заклинание — по выбранному имени
function crResName(res, char) {
  var pick = res.signatureChoice && typeof ccGetStored === "function" ? ccGetStored(char, "Волшебник", res.signatureChoice) : null;
  return pick ? "Фирменное: " + pick : res.name;
}

// PLAY5-3 (PT-754): Гибкое колдовство — цена ячейки 1–5 уровня (PHB14 с.102, PHB24).
// Минимальный уровень чародея — только в 2024 (res.flexMinLevel).
var CR_FLEX_COST = { 1: 2, 2: 3, 3: 5, 4: 6, 5: 7 };

function crFlexActs(res, char, used, remaining) {
  var sp = char.spells || {}, sl = sp.slots || {}, su = sp.slotsUsed || {};
  var lvl = res._clsLevel || char.level || 1, id = escapeHtml(res.id), toPts = "", toSlot = "", l;
  for (l = 1; l <= 9; l++) {
    // Сверх максимума единицы теряются; при полном запасе обмен ничего не даёт
    if ((sl[l] || 0) - (su[l] || 0) > 0 && used > 0) {
      var gain = Math.min(l, used);
      toPts += '<button type="button" class="hp-act" onclick="flexSlotToPoints(\'' + id + '\',' + l + ')">ячейка ' + l + ' ур. → +' + gain + (gain < l ? " (потеря " + (l - gain) + ")" : "") + '</button>';
    }
  }
  for (l = 1; l <= 5; l++) {
    if (remaining >= CR_FLEX_COST[l] && !(res.flexMinLevel && lvl < res.flexMinLevel[l])) {
      toSlot += '<button type="button" class="hp-act" onclick="flexPointsToSlot(\'' + id + '\',' + l + ')">' + CR_FLEX_COST[l] + ' → ячейка ' + l + ' ур.</button>';
    }
  }
  return (toSlot ? '<span class="hp-row-hint">Создать ячейку:</span>' + toSlot : "") +
    (toPts ? '<span class="hp-row-hint">Обменять ячейку:</span>' + toPts : "");
}

function _crFlexContext(id) {
  if (!currentId) return null;
  var char = getCurrentChar();
  if (!char || !char.spells) return null;
  initCharResources(char);
  var data = getCharResourceDefs(char);
  var res = data ? data.resources.find(function(r) { return r.id === id && r.flexibleCasting; }) : null;
  return res ? { char: char, res: res, max: getResourceMax(res, char), used: char.resources[id] || 0 } : null;
}

function _crFlexDone(ctx, msg) {
  if (window.AppLog) AppLog.action("spells", ctx.res.name + ": " + msg);
  saveToLocal();
  renderClassResources();
  if (typeof renderSpellSlots === "function") renderSpellSlots();
}

function flexSlotToPoints(id, lvl) {
  var c = _crFlexContext(id);
  if (!c || lvl < 1 || lvl > 9 || c.used <= 0) return;
  var sp = c.char.spells;
  if (!sp.slotsUsed) sp.slotsUsed = {};
  if ((sp.slots[lvl] || 0) - (sp.slotsUsed[lvl] || 0) <= 0) return;
  var gain = Math.min(lvl, c.used);
  sp.slotsUsed[lvl] = (sp.slotsUsed[lvl] || 0) + 1;
  c.char.resources[id] = c.used - gain;
  _crFlexDone(c, "ячейка " + lvl + " ур. обменяна на " + gain);
}

// Сначала занимает место потраченной ячейки; сверх максимума — slotsExtra,
// такие ячейки исчезают на долгом отдыхе (rulesLongRest).
function flexPointsToSlot(id, lvl) {
  var c = _crFlexContext(id);
  var cost = CR_FLEX_COST[lvl];
  if (!c || !cost || c.max - c.used < cost) return;
  if (c.res.flexMinLevel && (c.res._clsLevel || c.char.level || 1) < c.res.flexMinLevel[lvl]) return;
  var sp = c.char.spells;
  if (!sp.slotsUsed) sp.slotsUsed = {};
  if ((sp.slotsUsed[lvl] || 0) > 0) {
    sp.slotsUsed[lvl]--;
  } else {
    if (!sp.slotsExtra) sp.slotsExtra = {};
    sp.slotsExtra[lvl] = (sp.slotsExtra[lvl] || 0) + 1;
    sp.slots[lvl] = (sp.slots[lvl] || 0) + 1;
  }
  c.char.resources[id] = c.used + cost;
  _crFlexDone(c, "создана ячейка " + lvl + " ур. за " + cost);
}

// PLAY5-3 (PT-779): Восстановление магии 2024 — очки, не больше ½ уровня чародея (вниз)
function crPointRecoveryAmount(res, char) {
  if (char.resources[res.id]) return 0;
  return Math.min(char.resources[res.pointRecovery] || 0, Math.floor((res._clsLevel || 1) / 2));
}

function crPointRecoveryActs(res, char) {
  var n = crPointRecoveryAmount(res, char);
  if (!n) return "";
  return '<button type="button" class="hp-act" onclick="recoverPointsByResource(\'' + escapeHtml(res.id) + '\')">Вернуть ' + n + ' очк.</button>';
}

function recoverPointsByResource(id) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  initCharResources(char);
  var data = getCharResourceDefs(char);
  var res = data ? data.resources.find(function(r) { return r.id === id && r.pointRecovery; }) : null;
  if (!res || getResourceMax(res, char) === 0) return;
  var n = crPointRecoveryAmount(res, char);
  if (!n) return;
  char.resources[res.pointRecovery] -= n;
  char.resources[id] = 1;
  if (window.AppLog) AppLog.action("spells", res.name + ": возвращено очков " + n);
  saveToLocal();
  renderClassResources();
  if (typeof _restRefreshRecovery === "function") _restRefreshRecovery();
}

// PLAY5-3 (PT-451): Знамение — числа к20 в char.resources.portent_rolls, счётчик
// потраченных в char.resources.portent; долгий отдых сбрасывает счётчик и бросает заново.
function crPortentRolls(char) {
  return Array.isArray(char.resources.portent_rolls) ? char.resources.portent_rolls : [];
}

function crPortentMeta(char, used, max) {
  var rolls = crPortentRolls(char);
  if (rolls.length) return '<span class="hp-row-meta">' + rolls.map(function(n) { return "<b>" + n + "</b>"; }).join(" · ") + "</span>";
  return '<span class="hp-row-meta">' + (used >= max ? "потрачены" : "после долгого отдыха") + "</span>";
}

function crPortentActs(char) {
  return crPortentRolls(char).map(function(n, i) {
    return '<button type="button" class="hp-act" onclick="usePortent(' + i + ')">Использовать ' + n + "</button>";
  }).join("");
}

function _crPortentContext() {
  if (!currentId) return null;
  var char = getCurrentChar();
  if (!char) return null;
  initCharResources(char);
  var data = getCharResourceDefs(char);
  var res = data ? data.resources.find(function(r) { return r.portent; }) : null;
  return res ? { char: char, res: res, max: getResourceMax(res, char) } : null;
}

function crRollPortent(res, char) {
  var max = getResourceMax(res, char), rolls = [];
  for (var i = 0; i < max; i++) rolls.push(Math.floor(Math.random() * 20) + 1);
  char.resources.portent_rolls = rolls;
  if (rolls.length && window.AppLog) AppLog.action("dice", "Знамение: " + rolls.join(", "));
}

function usePortent(idx) {
  var c = _crPortentContext();
  if (!c) return;
  var rolls = crPortentRolls(c.char);
  if (idx < 0 || idx >= rolls.length) return;
  var n = rolls.splice(idx, 1)[0];
  c.char.resources.portent = (c.char.resources.portent || 0) + 1;
  if (window.AppLog) AppLog.action("dice", "Знамение использовано: " + n);
  saveToLocal();
  renderClassResources();
}

// AUD-9 (L35): «Магическое» и «Естественное восстановление» — ячейки суммарным
// уровнем ≤ ½ уровня класса (вверх), ни одна не выше 5-го (PHB стр. 115, 69).
// Потраченные уровни — в char.resources[id + "_lv"]; при снятом заряде бюджет свежий.
function crSlotRecoveryBudget(res) {
  return Math.ceil((res._clsLevel || 1) / 2);
}

function crSlotRecoveryActs(res, char) {
  var used = char.resources[res.id] || 0;
  var spent = used ? (char.resources[res.id + "_lv"] || 0) : 0;
  if (used && !spent) return "";
  var left = crSlotRecoveryBudget(res) - spent;
  var su = (char.spells && char.spells.slotsUsed) || {};
  var id = escapeHtml(res.id), btns = "";
  for (var l = 1; l <= Math.min(5, left); l++) {
    if ((su[l] || 0) > 0) {
      btns += '<button type="button" class="hp-act" onclick="recoverSlotByResource(\'' + id + '\',' + l + ')">+ ячейка ' + l + ' ур.</button>';
    }
  }
  return '<span class="hp-row-hint">Можно вернуть: ' + left + ' ур.</span>' + btns;
}

function recoverSlotByResource(id, lvl) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char || !char.spells) return;
  initCharResources(char);
  var data = getCharResourceDefs(char);
  if (!data) return;
  var res = data.resources.find(function(r) { return r.id === id && r.slotRecovery; });
  if (!res || getResourceMax(res, char) === 0) return;
  var used = char.resources[id] || 0;
  var spent = used ? (char.resources[id + "_lv"] || 0) : 0;
  if (used && !spent) return;
  if (lvl < 1 || lvl > 5 || spent + lvl > crSlotRecoveryBudget(res)) return;
  var su = char.spells.slotsUsed || {};
  if (!((su[lvl] || 0) > 0)) return;
  su[lvl]--;
  char.resources[id + "_lv"] = spent + lvl;
  char.resources[id] = 1;
  if (window.AppLog) AppLog.action("spells", res.name + ": ячейка " + lvl + " ур. восстановлена");
  saveToLocal();
  renderClassResources();
  if (typeof renderSpellSlots === "function") renderSpellSlots();
  if (typeof _restRefreshRecovery === "function") _restRefreshRecovery();
}

// PT-796: название выбранного боевого стиля класса или null
function crFightingStyleName(char, cls) {
  var val = (typeof ccGetStored === "function") ? ccGetStored(char, cls, "fighting-style") : null;
  var ch = val && typeof ccFindChoice === "function" ? ccFindChoice(char, cls, "fighting-style") : null;
  if (!ch) return null;
  return (ch.optionsDict && ch.optionsDict[val]) ? ch.optionsDict[val].name : val;
}

// PT-033: строка «Боевой стиль: выбрать…» в пассивках — выбранным стилем
function crPassiveNotes(char, cls, notes) {
  var name = crFightingStyleName(char, cls);
  if (!name) return notes;
  return notes.replace(/Боевой стиль: [^\n]*/, "Боевой стиль: " + name);
}

// PLAY3-4: Скрытая атака плута — Nк6, N = половина уровня плута вверх
function rollSneakAttack(id) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  initCharResources(char);
  var data = getCharResourceDefs(char);
  var res = data ? data.resources.find(function(r) { return r.id === id; }) : null;
  if (!res) return;
  var used = char.resources[id] || 0;
  if (used >= getResourceMax(res, char)) return;
  char.resources[id] = used + 1;
  if (char.attackExtras) delete char.attackExtras["sneak-attack"];
  saveToLocal();
  renderClassResources();
  var f = Math.ceil((res._clsLevel || char.level || 1) / 2) + "к6";
  openDiceModalForRoll();
  var resultBig = $("dice-result-big"), resultInfo = $("dice-result-info");
  if (resultBig) resultBig.textContent = "…";
  if (resultInfo) resultInfo.textContent = "Скрытая атака…";
  _damageOnTable(f, 0, false, "", "", function(r) {
    showToast("🎯 Скрытая атака: " + r.rollStr + " = " + r.total, "info");
    if (resultBig) resultBig.textContent = r.total;
    if (resultInfo) resultInfo.textContent = "Скрытая атака · " + f + " · " + r.rollStr + " = " + r.total;
  });
}

// PT-065: трата одной кости ресурса с броском её размера
function rollResourceDie(id) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  initCharResources(char);
  var data = getCharResourceDefs(char);
  var res = data ? data.resources.find(function(r) { return r.id === id; }) : null;
  if (!res) return;
  var max = getResourceMax(res, char);
  var used = char.resources[id] || 0;
  var sides = parseInt(String(currentDieSize(res, res._clsLevel || char.level || 1)).replace(/\D/g, ""), 10);
  if (used >= max || !sides) return;
  char.resources[id] = used + 1;
  saveToLocal();
  renderClassResources();
  if (typeof quickRoll === "function") quickRoll({ sides: sides, label: res.name + " (к" + sides + ")" });
}

// PT-066/049: выученные приёмы подкласса — отдельной строкой рядом с костями
function crManeuverRows(char) {
  if (typeof ccGetAllChoicesFor !== "function") return "";
  var html = "";
  ccGetAllChoicesFor(char).forEach(function(it) {
    if (!it.subclass || it.choice.id !== "maneuvers" || !Array.isArray(it.current) || !it.current.length) return;
    var dict = it.choice.optionsDict || {};
    var body = it.current.map(function(k) {
      var o = dict[k] || { name: k, desc: "" };
      return '<p class="hp-row-hint"><b>' + escapeHtml(o.name) + "</b>" + (o.desc ? " — " + escapeHtml(o.desc) : "") + "</p>";
    }).join("");
    // PLAY7-3 (PT-815): СЛ спасброска приёмов — 8 + мастерство + СИЛ или ЛОВ (PHB стр. 74)
    var _mDc = 8 + getProficiencyBonus(char.level || 1) + Math.max(rulesStatMod(char, "str"), rulesStatMod(char, "dex"));
    html += crRow(escapeHtml(it.choice.name), '<span class="hp-row-meta">' + it.current.length + " · СЛ " + _mDc + "</span>", '<p class="hp-row-hint">СЛ спасброска приёмов ' + _mDc + " = 8 + мастерство + СИЛ или ЛОВ</p>" + body);
  });
  return html;
}

/** Строки ресурсов, пассивок и заклинаний подкласса одной разметкой —
 *  она уходит и на лист, и на вкладку «Бой». */
function crRowsHtml(char) {
  var data = getCharResourceDefs(char);
  if (!data) return "";
  var html = "";

  (data.resources || []).forEach(function(res) { html += crResourceRow(res, char); });
  html += crManeuverRows(char);

  // Пассивные умения класса — по одной строке на класс (мультикласс даёт несколько)
  (data.passives || []).forEach(function(p) {
    html += crRow("Пассивные умения", '<span class="hp-row-meta">' + escapeHtml(p.cls) + "</span>",
      '<pre class="cr-pre">' + escapeHtml(p.notes) + "</pre>", { mute: true });
  });

  // SDR-2: заклинания подкласса (домены/клятвы/покровители) — открытые по уровню КЛАССА
  (data.subclassSpells || []).forEach(function(entry) {
    var ss = entry.ss;
    if (!ss || !ss.byLevel) return;
    var lvl = entry.level || 1;
    var lines = [];
    Object.keys(ss.byLevel).map(Number).sort(function(a, b){ return a - b; }).forEach(function(k){
      if (lvl < k) return; // ещё не открыто на текущем уровне класса
      var names = ss.byLevel[k].map(function(s){ return s.replace(/\s*\([^)]*\)\s*$/, ""); }).join(", ");
      lines.push(k + " ур.: " + names);
    });
    if (!lines.length) return;
    html += crRow(escapeHtml(ss.label || "Заклинания подкласса"),
      '<span class="hp-row-meta">' + escapeHtml(entry.cls) + "</span>",
      '<pre class="cr-pre">' + escapeHtml(lines.join("\n")) + "</pre>", { mute: true });
  });

  return html;
}

// Трата заряда перерисовывает весь блок, а действия «− 1» и «Сброс» лежат
// В РАСКРЫТИИ — без этого строка захлопывалась бы под пальцем. Раскрытое
// состояние восстанавливается по позиции строки, в памяти персонажа не живёт.
function crSetRows(box, html) {
  if (!box) return;
  var open = [], rows = box.querySelectorAll(".hp-row"), i;
  for (i = 0; i < rows.length; i++) {
    if (rows[i].classList.contains("is-open")) open.push(i);
  }
  box.innerHTML = html;
  var fresh = box.querySelectorAll(".hp-row");
  open.forEach(function(idx) {
    if (fresh[idx] && typeof hpSetRowOpen === "function") hpSetRowOpen(fresh[idx], true);
  });
}

// Рендер строк ресурсов — сразу в два места: раздел «Класс и развитие» на листе
// и карточка на вкладке «Бой» (ресурсы тратят в бою, а не на листе).
function renderClassResources() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  initCharResources(char);

  var battle = $("battle-res-rows");
  var battleCard = $("battle-res-card");
  if (!battle) return;

  var html = crRowsHtml(char);
  crSetRows(battle, html);
  if (battleCard) battleCard.style.display = html ? "" : "none";
}

// Перерисовка убирает нажатый ромб или «−/+» — фокус клавиатуры вернуть на ту же кнопку
function _crRenderKeepFocus() {
  var act = document.activeElement, key = act && act.closest && act.closest(".s2-pips, .s2-cnt") ? act.getAttribute("onclick") : "";
  renderClassResources();
  if (key) setTimeout(function() {
    Array.prototype.some.call(document.querySelectorAll(".s2-pips button, .s2-cnt button"), function(b) { if (b.getAttribute("onclick") !== key || !b.offsetParent) return false; b.focus({ preventScroll: true }); return true; });
  }, 0);
}
function spendResource(id, delta) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  initCharResources(char);
  var data = getCharResourceDefs(char);
  if (!data) return;
  var res = data.resources.find(function(r) { return r.id === id; });
  if (!res) return;
  var max = getResourceMax(res, char);
  var used = char.resources[id] || 0;
  var spent = delta > 0 && (max === 99 || used < max);
  used = max === 99 ? 0 : Math.min(max, Math.max(0, used + delta));
  char.resources[id] = used;
  if (navigator.vibrate) navigator.vibrate(8);
  saveToLocal();
  _crRenderKeepFocus();
  if (spent) resourceEffectOn(res);
}

// PLAY5-2а: трата заряда включает эффект ресурса (Ярость: урон, сопротивления, преимущество — rules.js)
function resourceEffectOn(res) {
  var char = getCurrentChar();
  if (!char || !res || !res.effect || typeof toggleEffect !== "function") return;
  if ((char.effects || []).indexOf(res.effect) !== -1) return;
  toggleEffect(res.effect);
  var fx = (typeof EFFECTS_DATA !== "undefined") ? EFFECTS_DATA.find(function(e) { return e.id === res.effect; }) : null;
  showToast((fx ? fx.name : res.name) + ": включено", "success");
}
function resourceEffectOff(id) {
  var char = getCurrentChar();
  var data = char ? getCharResourceDefs(char) : null;
  var res = data ? data.resources.find(function(r) { return r.id === id; }) : null;
  if (res && res.effect && (char.effects || []).indexOf(res.effect) !== -1) toggleEffect(res.effect);
}

function resetResource(id) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  initCharResources(char);
  char.resources[id] = 0;
  saveToLocal();
  renderClassResources();
}

function toggleResourcePip(id, pipIdx) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  initCharResources(char);
  var data = getCharResourceDefs(char);
  if (!data) return;
  var res = data.resources.find(function(r) { return r.id === id; });
  if (!res) return;
  var max = getResourceMax(res, char);
  var used = char.resources[id] || 0;
  var remaining = max - used;
  // PT-038/065: заполненный ромб — потратить один заряд, пустой — вернуть один
  var spent = pipIdx < remaining && used < max;
  if (pipIdx < remaining) used = Math.min(max, used + 1);
  else used = Math.max(0, used - 1);
  char.resources[id] = used;
  if (navigator.vibrate) navigator.vibrate(8);
  saveToLocal();
  _crRenderKeepFocus();
  if (spent) { resourceRollOnSpend(res); resourceEffectOn(res); }
}

// PLAY2-3 (PT-081/120/134): трата заряда с костью — сразу бросок;
// rollHeal (Второе дыхание) — 1кN + уровень класса, итог лечит персонажа.
function resourceRollOnSpend(res) {
  if (typeof quickRoll !== "function" || !res) return;
  var lvl = res._clsLevel || 1;
  if (res.rollHeal) {
    quickRoll({ label: res.name, sides: res.rollHeal.sides, mod: res.rollHeal.addLevel ? lvl : 0,
      onResult: function(comp) { if (typeof quickHP === "function") quickHP(comp.total, res.name); } });
    return;
  }
  var sides = parseInt(String(currentDieSize(res, lvl)).replace(/\D/g, ""), 10);
  if (sides) quickRoll({ label: res.name, sides: sides });
}

// Сбросить ресурсы по типу отдыха
function resetResourcesByRest(restType) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  initCharResources(char);
  // FSP-2: заклинания черт «раз за длинный отдых без ячейки»
  if (restType === "long") {
    rulesResetFeatFree(char);
    if (typeof renderMySpells === "function") renderMySpells();
  }
  var data = getCharResourceDefs(char);
  if (!data || !data.resources) { if (restType === "long") saveToLocal(); return []; }
  var restored = []; // PLAY2-7: имена ресурсов, у которых были потраченные использования
  data.resources.forEach(function(res) {
    var before = char.resources[res.id] || 0;
    if (restType === "long") {
      if (res.restoreOn !== "none") char.resources[res.id] = 0;
      if (res.portent) crRollPortent(res, char);
    } else if (restType === "short" && (res.restoreOn === "short" || res.restoreOn === "turn" || (res.shortFromLevel && (res._clsLevel || char.level || 1) >= res.shortFromLevel))) {
      char.resources[res.id] = 0;
    } else if (restType === "short" && res.shortRegain && (res._clsLevel || char.level || 1) >= res.shortRegain.from) {
      // PT-765: Чародейское восстановление 2014 — 4 единицы на 20 ур.
      char.resources[res.id] = Math.max(0, (char.resources[res.id] || 0) - res.shortRegain.amount);
    } else if (restType === "short" && res.restoreShortOne) {
      // E24-8: одно использование за короткий отдых (Ярость, Второе дыхание 2024)
      char.resources[res.id] = Math.max(0, (char.resources[res.id] || 0) - 1);
    }
    if (before > (char.resources[res.id] || 0)) restored.push(res.name);
  });
  saveToLocal();
  renderClassResources();
  return restored;
}

// showHPToast already supports customMsg (patched in place above)

// ============================================================
// ВЕРСИЯ ПРИЛОЖЕНИЯ
// ============================================================
(function() {
  var el = $("app-version-badge");
  if (el && typeof APP_VERSION !== "undefined") {
    el.textContent = "v" + APP_VERSION + " (" + APP_VERSION_DATE + ")";
  }
})();

// ============================================================
// ЖУРНАЛ ПЕРСОНАЖА — история изменений
// ============================================================

function getJournal(char) {
  if (!char.journal) char.journal = [];
  return char.journal;
}

function addJournalEntry(type, text, details) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var journal = getJournal(char);
  var now = new Date();
  var dateStr = now.toLocaleDateString("ru-RU", { day:"numeric", month:"short", year:"numeric" });
  var timeStr = now.toLocaleTimeString("ru-RU", { hour:"2-digit", minute:"2-digit" });
  journal.unshift({
    id: Date.now(),
    type: type,        // levelup | rest | stat | feat | note | combat | story | loot | death
    text: text,
    details: details || "",
    date: dateStr,
    time: timeStr,
    level: char.level || 1
  });
  if (journal.length > 200) journal.pop();
  saveToLocal();
}

var journalFilter = "all";
function filterJournal(type, btn) {
  journalFilter = type;
  document.querySelectorAll(".jfilter-btn").forEach(function(b) { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
  if (btn) { btn.classList.add("active"); btn.setAttribute("aria-pressed", "true"); }
  renderJournal();
}

function renderJournal() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var list = $("journal-list");
  if (!list) return;
  var journal = getJournal(char);
  var filtered = journalFilter === "all" ? journal : journal.filter(function(e) { return e.type === journalFilter; });

  if (filtered.length === 0) {
    list.innerHTML = journalFilter !== "all"
      ? emptyStateHtml("inbox", "Нет записей в\u00a0этой категории", "Смените фильтр выше или\u00a0добавьте событие.", null, null, "journal-empty")
      : emptyStateHtml("inbox", "Журнал пуст", "Повышения, отдых и\u00a0бой попадают сюда сами.", "+ Событие", "openAddJournalEntry()", "journal-empty");
    return;
  }

  // STYLE-8g: цвет типа кодирует ромб строки (--jrn-color, см. .journal-entry::before).
  // Значение идёт в свойство целиком, поэтому токен подставляется как var() —
  // конкатенации альфы, ломавшей var() на вкладке «Мир», здесь нет.
  var typeColors = { levelup:"var(--success)", rest:"var(--info)", stat:"var(--accent)",
    feat:"var(--magic)", note:"var(--home-sub)", combat:"var(--danger)",
    story:"var(--accent-ink)", loot:"var(--accent-hi)", death:"var(--text-dim)" };

  list.innerHTML = filtered.map(function(entry) {
    var color = typeColors[entry.type] || "var(--home-sub)";
    return '<div class="journal-entry" style="--jrn-color:' + color + '">' +
      '<div class="journal-entry-header">' +
        '<span class="journal-text">' + escapeHtml(entry.text) + '</span>' +
        '<span class="journal-meta">' + escapeHtml(entry.date) + ' ' + escapeHtml(entry.time) + ' · ' + (Number(entry.level) || 1) + ' ур.</span>' +
        '<button class="journal-del-btn" data-id="' + escapeHtml(entry.id) + '" onclick="deleteJournalEntry(Number(this.dataset.id))" title="Удалить" aria-label="Удалить">' + dndIcoHtml("trash", 14) + '</button>' +
      '</div>' +
      (entry.details ? '<div class="journal-details">' + escapeHtml(entry.details) + '</div>' : '') +
    '</div>';
  }).join("");
}

function deleteJournalEntry(id) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char || !char.journal) return;
  char.journal = char.journal.filter(function(e) { return e.id !== id; });
  saveToLocal();
  renderJournal();
}

function openAddJournalEntry() {
  $("add-journal-modal")?.classList.add("active");
  $("journal-entry-text").value = "";
  clearFieldError("journal-entry-text");
}
function closeAddJournalEntry() {
  $("add-journal-modal")?.classList.remove("active");
}
function saveJournalEntry() {
  var type = $("journal-entry-type")?.value || "note";
  var text = $("journal-entry-text")?.value.trim() || "";
  if (!text) { showFieldError("journal-entry-text", "Опишите событие"); return; }
  var typeNames = { note:"Заметка", combat:"Бой", story:"Сюжет", loot:"Добыча", death:"Смерть" };
  addJournalEntry(type, typeNames[type] + ": " + text);
  closeAddJournalEntry();
  renderJournal();
}

// ============================================================
// ПРИХВОСТНИ / КОМПАНЬОНЫ
// ============================================================
var COMPANION_TYPE_ICONS = {
  familiar:"🦅", mount:"🐴", summoned:"✨", beast:"🐺", construct:"🤖", other:"🐾"
};
var COMPANION_TYPE_NAMES = {
  familiar:"Фамильяр", mount:"Скакун", summoned:"Призванный", beast:"Зверь", construct:"Конструкт", other:"Прочее"
};

function getCompanions(char) {
  if (!char.companions) char.companions = [];
  return char.companions;
}

function renderCompanions() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var companions = getCompanions(char);

  // Update counts
  var countEl = $("companions-count");
  if (countEl) countEl.textContent = companions.length > 0 ? companions.length : "";

  // Render in both sheet and world tab
  ["companions-list-sheet", "companions-list-world"].forEach(function(elId) {
    var list = $(elId);
    if (!list) return;
    if (companions.length === 0) {
      list.innerHTML = emptyStateHtml("wolf", "Нет прихвостней", "Фамильяр, скакун или\u00a0призванное существо.", elId === "companions-list-world" ? null : "+ Добавить", "openAddCompanionModal()", "party-empty");
      return;
    }
    list.innerHTML = companions.map(function(c, i) {
      var icon = COMPANION_TYPE_ICONS[c.type] || "🐾";
      var hpPct = c.hpMax > 0 ? Math.round((c.hpCurrent / c.hpMax) * 100) : 100;
      // STYLE-8e: цвета идут в свойство целиком — берутся токенами (в светлой
      // теме литералы давали контраст ниже 4.5 на белой подложке).
      var hpColor = hpPct > 60 ? "var(--success)" : hpPct > 30 ? "var(--accent-ink)" : "var(--danger)";
      return '<div class="pcard pcard-companion">' +
        '<div class="pcard-icon" style="color:var(--magic)">' + icon + '</div>' +
        '<div class="pcard-body">' +
          '<div class="pcard-name">' + escapeHtml(c.name) + '</div>' +
          '<div class="pcard-sub">' + escapeHtml(COMPANION_TYPE_NAMES[c.type] || c.type) + ' · КД ' + (Number(c.ac) || 10) + '</div>' +
          (c.attack ? '<div class="pcard-desc">' + dndIcoHtml("sword", 12) + ' ' + escapeHtml(c.attack) + '</div>' : '') +
          '<div class="companion-hp-row">' +
            '<span style="color:' + hpColor + ';font-size:var(--fs-12);font-weight:700;">' + dndIcoHtml("heart", 12) + ' ' + (Number(c.hpCurrent) || 0) + '/' + (Number(c.hpMax) || 0) + '</span>' +
            '<button class="btn btn-secondary btn-sm res-btn" onclick="companionHP(' + i + ',-1)">-1</button>' +
            '<button class="btn btn-secondary btn-sm res-btn" onclick="companionHP(' + i + ',1)">+1</button>' +
          '</div>' +
        '</div>' +
        '<div class="pcard-actions">' +
          '<button class="pcard-edit-btn" onclick="openEditCompanionModal(' + i + ')">' + dndIcoHtml("edit", 14) + '</button>' +
          '<button class="pcard-del-btn" onclick="deleteCompanion(' + i + ')" title="Удалить" aria-label="Удалить">' + dndIcoHtml("trash", 14) + '</button>' +
        '</div>' +
      '</div>';
    }).join("");
  });
}

function companionHP(i, delta) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var companions = getCompanions(char);
  if (!companions[i]) return;
  companions[i].hpCurrent = Math.max(0, Math.min(companions[i].hpMax, (companions[i].hpCurrent || 0) + delta));
  if (navigator.vibrate) navigator.vibrate(8);
  saveToLocal();
  renderCompanions();
}

// Однократно наполняет <select> формами фамильяра из таблицы FAMILIAR_FORMS
function buildFamiliarFormOptions() {
  var sel = $("companion-familiar-form-sel");
  if (!sel || sel.dataset.built === "1" || typeof FAMILIAR_FORMS === "undefined") return;
  var html = '<option value="">— своя форма —</option>';
  FAMILIAR_FORMS.forEach(function(f) {
    html += '<option value="' + f.id + '">' + (f.icon ? f.icon + ' ' : '') + escapeHtml(f.name) + '</option>';
  });
  sel.innerHTML = html;
  sel.dataset.built = "1";
}

// Показывает пикер формы только для типа «Фамильяр»
function onCompanionTypeChange() {
  var row = $("companion-familiar-row");
  if (!row) return;
  var isFamiliar = ($("companion-type-sel")?.value === "familiar");
  row.style.display = isFamiliar ? "" : "none";
}

// Автозаполнение статов из выбранной формы фамильяра
function applyFamiliarForm() {
  var sel = $("companion-familiar-form-sel");
  if (!sel || !sel.value || typeof familiarFormById === "undefined") return;
  var f = familiarFormById(sel.value);
  if (!f) return;
  $("companion-name-inp").value = f.name;
  $("companion-hp-inp").value = f.hp;
  $("companion-ac-inp").value = f.ac;
  $("companion-attack-inp").value = f.attack === "—" ? "" : f.attack;
  $("companion-desc-inp").value = f.desc;
}

function openAddCompanionModal(presetType) {
  buildFamiliarFormOptions();
  $("companion-modal-title").innerHTML = dndIcoHtml("wolf", 16) + " Добавить прихвостня";
  $("companion-edit-index").value = "-1";
  $("companion-name-inp").value = "";
  clearFieldError("companion-name-inp");
  $("companion-type-sel").value = presetType || "familiar";
  $("companion-hp-inp").value = "10";
  $("companion-ac-inp").value = "10";
  $("companion-attack-inp").value = "";
  $("companion-desc-inp").value = "";
  var fs = $("companion-familiar-form-sel"); if (fs) fs.value = "";
  onCompanionTypeChange();
  $("add-companion-modal")?.classList.add("active");
}

// Призыв фамильяра из карточки заклинания «Поиск фамильяра»
function summonFamiliar() {
  if (!currentId) { showToast("Сначала выберите персонажа", "warn"); return; }
  openAddCompanionModal("familiar");
  $("companion-modal-title").innerHTML = dndIcoHtml("wolf", 16) + " Призвать фамильяра";
}

// CAST-5: модалка спутника, предзаполненная дескриптором призыва
// (buildCompanionPrefill, spell-effects.js). Поверх openAddCompanionModal;
// saveCompanion не меняется — игрок может поправить любые поля и сохранить
// спутника обычным путём.
function openPrefilledCompanionModal(prefill, title) {
  if (!currentId) { showToast("Сначала выберите персонажа", "warn"); return; }
  openAddCompanionModal(prefill && prefill.type);
  $("companion-modal-title").innerHTML = title ? escapeHtml(title) : (dndIcoHtml("sparkle", 16) + " Призыв существа");
  if (!prefill) return;
  if (prefill.name != null)   $("companion-name-inp").value = prefill.name;
  if (prefill.hp != null)     $("companion-hp-inp").value = prefill.hp;
  if (prefill.ac != null)     $("companion-ac-inp").value = prefill.ac;
  if (prefill.attack != null) $("companion-attack-inp").value = prefill.attack;
  if (prefill.desc != null)   $("companion-desc-inp").value = prefill.desc;
}
function openEditCompanionModal(i) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var c = getCompanions(char)[i];
  if (!c) return;
  buildFamiliarFormOptions();
  $("companion-modal-title").innerHTML = dndIcoHtml("edit", 16) + " Редактировать прихвостня";
  $("companion-edit-index").value = i;
  $("companion-name-inp").value = c.name || "";
  clearFieldError("companion-name-inp");
  $("companion-type-sel").value = c.type || "other";
  $("companion-hp-inp").value = c.hpMax || 10;
  $("companion-ac-inp").value = c.ac || 10;
  $("companion-attack-inp").value = c.attack || "";
  $("companion-desc-inp").value = c.desc || "";
  var fs = $("companion-familiar-form-sel"); if (fs) fs.value = "";
  onCompanionTypeChange();
  $("add-companion-modal")?.classList.add("active");
}
function closeAddCompanionModal() {
  $("add-companion-modal")?.classList.remove("active");
}
function saveCompanion() {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var name = $("companion-name-inp")?.value.trim() || "";
  if (!name) { showFieldError("companion-name-inp", "Введите имя"); return; }
  var idx = parseInt($("companion-edit-index").value, 10);
  var companions = getCompanions(char);
  var hpMax = parseInt($("companion-hp-inp")?.value, 10) || 10;
  var data = {
    id: idx >= 0 ? (companions[idx].id || Date.now()) : Date.now(),
    name: name,
    type: $("companion-type-sel")?.value || "other",
    hpMax: hpMax,
    hpCurrent: idx >= 0 ? companions[idx].hpCurrent : hpMax,
    ac: parseInt($("companion-ac-inp")?.value, 10) || 10,
    attack: $("companion-attack-inp")?.value.trim() || "",
    desc: $("companion-desc-inp")?.value.trim() || "",
    status: "healthy"
  };
  if (idx >= 0) companions[idx] = data; else companions.push(data);
  saveToLocal();
  renderCompanions();
  closeAddCompanionModal();
}
function deleteCompanion(i) {
  if (!currentId) return;
  var char = getCurrentChar();
  if (!char) return;
  var name = char.companions[i] ? char.companions[i].name : "прихвостня";
  showConfirmModal("Удалить прихвостня?", "«" + name + "» будет удалён.", function() {
    char.companions.splice(i, 1);
    saveToLocal();
    renderCompanions();
  });
}


// ============================================================
// ЭКРАН ПРОФИЛЕЙ — вкладки и чейнджлог
// ============================================================
function switchProfilesTab(tab, btn) {
  document.querySelectorAll(".ptab-btn").forEach(function(b) { b.classList.remove("active"); });
  document.querySelectorAll(".ptab-content").forEach(function(c) { c.style.display = "none"; });
  if (btn) btn.classList.add("active");
  var el = $("ptab-" + tab);
  if (el) el.style.display = "";
  if (tab === "changelog") renderChangelog();
}

// Подробный лог релизов — docs/RELEASES.md (генерится tools/gen-release-log.js):
// коммиты, изменённые файлы и ссылка на полный патч. Якорь версии — "v" + номер.
var RELEASES_URL = "https://github.com/D1MANYCH/dnd-app/blob/main/docs/RELEASES.md";

// В списке версий держим смысл одной-двумя строками: длинные записи режем по границе
// предложения или слова, полный текст открывается кнопкой «ещё».
function clipChangelogText(text) {
  var LIMIT = 130;
  if (text.length <= LIMIT) return null;
  var cut = text.slice(0, LIMIT);
  var dot = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
  if (dot > 70) return cut.slice(0, dot + 1);
  var sp = cut.lastIndexOf(" ");
  return (sp > 70 ? cut.slice(0, sp) : cut) + "…";
}

// Разворачивает обрезанную запись на месте: полный текст лежит в data-full.
function expandChangelogItem(btn) {
  var wrap = btn.parentNode;
  if (!wrap) return;
  wrap.textContent = btn.getAttribute("data-full") || wrap.textContent;
}

// PLAY2-9 (PT-197): внутренние коды фаз («PLAY-5», «РОСТ-17») и префиксы
// коммитов «fix(бой):» в окнах истории и обновления не показываем.
var _CL_CODE = "[A-ZА-ЯЁ]{2,}\\d?-\\d+[a-zа-яё0-9-]*(?:/[A-Za-zА-Яа-яЁё0-9-]+)*";
var _CL_RE_PREFIX = /^(?:feat|fix|chore|improve)(?:\([^)]*\))?:\s*/;
var _CL_RE_PAREN = new RegExp("\\s*\\(" + _CL_CODE + "[^()]*\\)", "g");
var _CL_RE_CODE = new RegExp("(^|[^A-Za-zА-Яа-яЁё0-9])" + _CL_CODE + "(?:[,;]\\s*" + _CL_CODE + ")*\\s*(?:[:—–]\\s*)?", "g");
function clCleanText(text) {
  var t = String(text).replace(_CL_RE_PREFIX, "").replace(_CL_RE_PAREN, "").replace(_CL_RE_CODE, "$1");
  t = t.replace(/\s{2,}/g, " ").replace(/\s+([,.;:)])/g, "$1").trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : String(text);
}

function renderChangelog() {
  var list = $("changelog-list");
  if (!list) return;
  if (typeof APP_CHANGELOG === "undefined") {
    if (window.ensureChangelog) window.ensureChangelog().then(renderChangelog, function() {});
    return;
  }

  var typeIcon  = { feat:"✨", fix:"🐛", improve:"⚡", chore:"🔧" };
  var typeLabel = { feat:"Новое", fix:"Исправлено", improve:"Улучшено", chore:"Под\u00a0капотом" };
  var typeColor = { feat:"#4da843", fix:"#e74c3c", improve:"#5b9bd5", chore:"#9a9ab0" };
  var badgeHtml = { new:'<span class="cl-badge cl-badge-new">НОВОЕ</span>' };

  list.innerHTML = APP_CHANGELOG.map(function(ver, idx) {
    var items = ver.changes.map(function(c) {
      var icon  = typeIcon[c.type]  || "•";
      var color = typeColor[c.type] || "#9a9ab0";
      var text  = clCleanText(c.text);
      var short = clipChangelogText(text);
      var body  = short
        ? escapeHtml(short) + ' <button type="button" class="cl-more" data-full="' + escapeHtml(text) + '" onclick="expandChangelogItem(this)">ещё</button>'
        : escapeHtml(text);
      return '<div class="cl-item"><span class="cl-item-icon" style="color:' + color + '">' + icon + '</span><span class="cl-item-text">' + body + '</span></div>';
    }).join("");

    var isLatest = idx === 0;
    return '<div class="cl-version' + (isLatest ? " cl-version-latest" : "") + '">' +
      '<div class="cl-version-header">' +
        '<span class="cl-version-num">v' + escapeHtml(ver.version) + '</span>' +
        (isLatest ? '<span class="cl-badge cl-badge-new">Текущая</span>' : '') +
        '<span class="cl-version-date">' + escapeHtml(ver.date) + '</span>' +
        '<a class="cl-version-link" href="' + RELEASES_URL + '#v' + encodeURIComponent(ver.version) + '" target="_blank" rel="noopener" title="Что менялось в\u00a0коде: коммиты, файлы, полный патч">подробно ↗</a>' +
      '</div>' +
      '<div class="cl-items">' + items + '</div>' +
    '</div>';
  }).join("");
}

// Рендерим при старте
(function() {
  var versionBadge = $("app-version-badge");
  if (versionBadge && typeof APP_VERSION !== "undefined") {
    versionBadge.textContent = "v" + APP_VERSION;
  }
})();

// ── Item Reference (STYLE-8M-4: экран по рецепту каталогов) ──
// Открывается из формы предмета: форма закрывается и возвращается из closeItemRef.
function openItemRef(tab) {
  if (typeof _closeOpenModals === "function") _closeOpenModals();
  if (typeof showScreen === "function") showScreen("itemref");
  if (typeof wikiCrumbs === "function") wikiCrumbs("itemref", [{ t: "Справочник", f: openWiki }, { t: "Вес и слоты" }]);
  switchItemRef(tab || 'weight', null);
}
function closeItemRef() {
  if (typeof currentScreenName !== "function" || currentScreenName() !== "itemref") return;
  screenBack();
  openModal("item-modal");
}
function switchItemRef(tab, btnEl) {
  [$("item-ref-weight"), $("item-ref-slots")].forEach(function(el) {
    if (el) el.classList.add("hidden");
  });
  document.querySelectorAll("#item-ref-tabs .help-tab").forEach(function(b) { b.classList.remove("active"); });
  var section = $("item-ref-" + tab);
  if (section) section.classList.remove("hidden");
  if (btnEl) btnEl.classList.add("active");
  else {
    var btn = document.querySelector("#item-ref-tabs .help-tab[onclick*=\"'" + tab + "'\"]");
    if (btn) btn.classList.add("active");
  }
}

// UI-fix: держим CSS-переменную --header-h равной реальной высоте <header>.
// Статус-бар стакается под шапкой (top:var(--header-h)); высота шапки меняется
// от контента (подзаголовок класс·раса), масштаба шрифта и ширины — поэтому
// синхронизируем через ResizeObserver, а не магической константой.
function _syncHeaderHeight() {
  var h = document.querySelector("header");
  if (!h) return;
  var px = Math.round(h.getBoundingClientRect().height);
  if (px > 0) document.documentElement.style.setProperty("--header-h", px + "px");
}
document.addEventListener("DOMContentLoaded", function () {
  _syncHeaderHeight();
  var h = document.querySelector("header");
  if (h && typeof ResizeObserver === "function") {
    try { new ResizeObserver(_syncHeaderHeight).observe(h); } catch (e) {}
  }
  window.addEventListener("resize", _syncHeaderHeight);
});
