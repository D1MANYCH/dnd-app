#!/usr/bin/env node
// CLI: node tools/check-invariant.js [root]
// Проверка инварианта релиза (TOOL-3, второй шаг CI):
//   APP_VERSION ↔ APP_CHANGELOG[0].version ↔ CACHE_NAME (dnd-sheet-vN)
//   ↔ все ?v= токены js/css в index.html ↔ CHANGELOG.md (первый ## vX.Y.Z)
// Плюс соглашение CLAUDE.md «новый js/css → подключение + ?v= токен + строка
// в FILES_TO_CACHE»: у каждого локального подключения в index.html есть токен
// (проверка 5) и запись в прекеше sw.js (проверка 6).
// Регэкспы — те же, что в tools/bump-version.js (источник логики).
// Exit 0 — инвариант цел; exit 1 — нумерованный список расхождений.
'use strict';

const fs = require('fs');
const path = require('path');

function checkInvariant(root) {
  const problems = [];
  const summary = [];

  function read(name) {
    try {
      return fs.readFileSync(path.join(root, name), 'utf8');
    } catch (e) {
      problems.push('не читается ' + name + ': ' + e.message);
      return null;
    }
  }

  const dataSrc = read('version.js'); // ОБН-2: версия и свежий журнал
  const clogSrc = dataSrc;
  const swSrc = read('sw.js');
  const indexSrc = read('index.html');
  const mdSrc = read('CHANGELOG.md');
  if (problems.length) return { ok: false, problems, summary };

  // 1. version.js: APP_VERSION (SemVer)
  const appVersion = (dataSrc.match(/const\s+APP_VERSION\s*=\s*"([^"]+)"/) || [])[1];
  if (!appVersion) {
    problems.push('version.js: не найден APP_VERSION');
  } else if (!/^\d+\.\d+\.\d+$/.test(appVersion)) {
    problems.push('version.js: APP_VERSION не SemVer: ' + appVersion);
  }

  // 2. version.js: APP_CHANGELOG_RECENT[0].version — первый блок до "}," (как в bump-version.js)
  let clogVersion = null;
  const cm = clogSrc.match(/const\s+APP_CHANGELOG_RECENT\s*=\s*\[/);
  if (!cm) {
    problems.push('version.js: не найден APP_CHANGELOG_RECENT');
  } else {
    const after = clogSrc.slice(cm.index + cm[0].length);
    const firstObjEnd = after.indexOf('},');
    const firstBlock = firstObjEnd === -1 ? '' : after.slice(0, firstObjEnd + 2);
    clogVersion = (firstBlock.match(/version\s*:\s*"([^"]+)"/) || [])[1];
    if (!clogVersion) problems.push('version.js: не найден version в первом блоке APP_CHANGELOG_RECENT');
  }
  if (appVersion && clogVersion && appVersion !== clogVersion) {
    problems.push('APP_VERSION (' + appVersion + ') != APP_CHANGELOG[0].version (' + clogVersion + ')');
  }

  // 3. sw.js: CACHE_NAME = dnd-sheet-vN
  const cacheN = (swSrc.match(/CACHE_NAME\s*=\s*['"]dnd-sheet-v(\d+)['"]/) || [])[1];
  if (!cacheN) problems.push('sw.js: не найден CACHE_NAME=dnd-sheet-vN');

  // 4. index.html: каждый js/css ?v= токен === v<N>; webp/png не трогаются — у них свой цикл
  const tokenRe = /([^"'\s>]*\.(?:js|css))\?v=([^"'\s>]+)/g;
  let tokenCount = 0;
  const badTokens = [];
  let tm;
  while ((tm = tokenRe.exec(indexSrc)) !== null) {
    tokenCount++;
    if (cacheN && tm[2] !== 'v' + cacheN) badTokens.push(tm[1] + '?v=' + tm[2]);
  }
  if (tokenCount === 0) {
    problems.push('index.html: не найдено ни одного js/css ?v= токена');
  } else if (badTokens.length) {
    problems.push('index.html: ' + badTokens.length + ' из ' + tokenCount +
      ' ?v= токенов != v' + cacheN + ': ' + badTokens.join(', '));
  }

  // 5. index.html: подключения js/css вообще БЕЗ ?v= — слепое пятно проверки 4.
  //    Та сверяет только уже существующие токены, поэтому строка вида
  //    <script src="app-experimental.js"></script> проходила зелёной, а после
  //    релиза SW отдавал бы клиенту старую копию файла.
  //    Ссылки собираем по строковым литералам index.html: этим ловятся и атрибуты
  //    <script src>/<link href>, и ленивые пути (loadScript(), массив PDF_STACK).
  //    vendor/ пропускаем — у него свой цикл вендоринга и ручные записи в прекеше.
  const refs = [];
  const seenRef = {};
  const refRe = /(["'])((?:\.\/)?(?:[\w.@-]+\/)*[\w.@-]+\.(?:js|css))(\?[^"']*)?\1/g;
  let rm;
  while ((rm = refRe.exec(indexSrc)) !== null) {
    const file = rm[2].replace(/^\.\//, '');
    if (/^vendor\//.test(file) || seenRef[file]) continue;
    seenRef[file] = true;
    refs.push({
      file: file,
      token: ((rm[3] || '').match(/[?&]v=([^&]*)/) || [])[1] || null,
      line: indexSrc.slice(0, rm.index).split('\n').length
    });
  }
  if (refs.length === 0) {
    problems.push('index.html: не найдено ни одного локального подключения js/css');
  }
  const noToken = [];
  refs.forEach(function (r) {
    if (!r.token) noToken.push(r.file + ' (строка ' + r.line + ')');
  });
  if (noToken.length) {
    problems.push('index.html: ' + noToken.length + ' подключение(й) js/css без токена ?v=v' +
      (cacheN || '?') + ' — после релиза Service Worker отдаст старую копию: ' + noToken.join(', '));
  }

  // 6. sw.js: каждый локальный js/css из index.html есть в FILES_TO_CACHE.
  //    Без записи файл не попадает в прекеш — офлайн-старт получит index.html
  //    вместо скрипта (см. ignoreSearch в обработчике fetch) и приложение ляжет.
  const fm = swSrc.match(/FILES_TO_CACHE\s*=\s*\[([\s\S]*?)\]\s*;/);
  if (!fm) {
    problems.push('sw.js: не найден массив FILES_TO_CACHE');
  } else {
    const cacheList = [];
    const strRe = /["']([^"']+)["']/g;
    let sm;
    // Построчные комментарии внутри массива режем, чтобы кавычка в тексте
    // комментария не попала в список путей.
    const body = fm[1].replace(/\/\/[^\n]*/g, '');
    while ((sm = strRe.exec(body)) !== null) cacheList.push(sm[1].replace(/^\.\//, ''));
    const notCached = [];
    refs.forEach(function (r) {
      if (cacheList.indexOf(r.file) === -1) notCached.push(r.file + ' (строка ' + r.line + ')');
    });
    if (notCached.length) {
      problems.push('sw.js: ' + notCached.length + ' файл(ов) из index.html нет в FILES_TO_CACHE' +
        ' — офлайн-режим их не получит: ' + notCached.join(', '));
    }
    // AUD-2 (W6): каждый путь прекеша существует, каждая картинка assets/ в прекеше
    const missing = cacheList.filter(function (f) { return f && f !== '' && !fs.existsSync(path.join(root, f)); });
    if (missing.length) {
      problems.push('sw.js: ' + missing.length + ' путь(ей) FILES_TO_CACHE нет на диске: ' + missing.join(', '));
    }
    const ASSETS_NOT_CACHED = ['assets/og-cover.png', 'assets/empty-state.webp'];
    // АЛХ-8а: картинки алхимии грузятся лениво по сети и в предзагрузку не идут (assets/craft/); крупные кости assets/dice/big/ — тоже, офлайн их заменяет лента.
    const assetFiles = [];
    (function walk(dir) {
      if (!dir) return;
      fs.readdirSync(path.join(root, dir), { withFileTypes: true }).forEach(function (d) {
        const rel = dir + '/' + d.name;
        if (d.isDirectory()) walk(rel);
        else if (/\.(webp|png|jpe?g)$/i.test(d.name)) assetFiles.push(rel);
      });
    })(fs.existsSync(path.join(root, 'assets')) ? 'assets' : null);
    const assetsOut = assetFiles.filter(function (f) {
      return f.indexOf('assets/craft/') !== 0 && f.indexOf('assets/got/') !== 0 && f.indexOf('assets/dice/big/') !== 0 && ASSETS_NOT_CACHED.indexOf(f) === -1 && cacheList.indexOf(f) === -1;
    });
    if (assetsOut.length) {
      problems.push('sw.js: ' + assetsOut.length + ' картинок assets/ нет в FILES_TO_CACHE — офлайн их не будет: ' + assetsOut.join(', '));
    }
  }

  // 8. sw.js: FILE_HASHES совпадает с файлами прекеша (ОБН-1). Устаревший хэш
  //    безопасен для клиента (файл уйдёт в сеть), но отключает дельта-обновление.
  try {
    require('./file-hashes.js').diffHashes(root, swSrc).forEach(function (p) {
      problems.push(p + ' — обновить: node tools/file-hashes.js --write');
    });
  } catch (e) {
    problems.push('sw.js: хэши прекеша не сверены: ' + e.message);
  }

  // 9. packs/index.json совпадает с packs/*.json (ХБП-11, каталог пакетов).
  try {
    require('./gen-packs-index.js').diffIndex(root).forEach(function (p) { problems.push(p); });
  } catch (e) {
    problems.push('packs/: каталог не сверен: ' + e.message);
  }

  // 7. CHANGELOG.md: первый заголовок ## vX.Y.Z === APP_VERSION
  const mdVer = (mdSrc.match(/^## v(\d+\.\d+\.\d+)/m) || [])[1];
  if (!mdVer) {
    problems.push('CHANGELOG.md: не найден первый заголовок ## vX.Y.Z');
  } else if (appVersion && mdVer !== appVersion) {
    problems.push('CHANGELOG.md: первый заголовок (v' + mdVer + ') != APP_VERSION (' + appVersion + ')');
  }

  summary.push('APP_VERSION ' + (appVersion || '?'),
    'APP_CHANGELOG[0] ' + (clogVersion || '?'),
    'CACHE dnd-sheet-v' + (cacheN || '?'),
    tokenCount + ' ?v= токенов',
    refs.length + ' локальных js/css ↔ FILES_TO_CACHE',
    'CHANGELOG.md v' + (mdVer || '?'));
  return { ok: problems.length === 0, problems, summary };
}

if (require.main === module) {
  const root = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, '..');
  const res = checkInvariant(root);
  if (res.ok) {
    console.log('[invariant] OK — ' + res.summary.join(' · '));
  } else {
    console.error('[invariant] FAIL:');
    res.problems.forEach(function (p, i) { console.error('  ' + (i + 1) + '. ' + p); });
    process.exit(1);
  }
}

module.exports = { checkInvariant };
