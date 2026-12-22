#!/usr/bin/env node
// CLI: node tools/bump-version.js <patch|minor|major> "<changelog text>" [--type chore|feat|fix]
// Синхронно бампает APP_VERSION + APP_VERSION_DATE + APP_CHANGELOG_RECENT[0] в version.js (ОБН-2)
// и CACHE_NAME в sw.js. Без частичной записи: если что-то не парсится — exit 1.
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const DATA = path.join(ROOT, 'version.js'); // ОБН-2: версия и свежий журнал — вне data.js
const CLOG = path.join(ROOT, 'changelog-data.js'); // архив APP_CHANGELOG_OLD
// Свежих версий в version.js держим до RECENT_MAX; сверх — хвост после RECENT_KEEP
// уезжает в архив одной пачкой, так changelog-data.js меняется раз в ~20 релизов.
const RECENT_KEEP = 20;
const RECENT_MAX = 40;
const SW = path.join(ROOT, 'sw.js');
const INDEX = path.join(ROOT, 'index.html');

const RU_MONTHS = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

function usage() {
  console.log('Usage: node tools/bump-version.js <patch|minor|major> "<changelog text>" [--type chore|feat|fix]');
  console.log('Несколько пунктов — каждый с новой строки текста.');
  console.log('');
  console.log('Bumps:');
  console.log('  version.js:   APP_VERSION, APP_VERSION_DATE, APP_CHANGELOG_RECENT[0] (prepend new, demote prior to badge:"old")');
  console.log('  changelog-data.js: хвост свежих версий сверх ' + RECENT_MAX + ' переносится в APP_CHANGELOG_OLD');
  console.log('  sw.js:        CACHE_NAME (dnd-sheet-vN -> vN+1)');
  console.log('  index.html:   все ?v= токены js/css → vN+1 (TOOL-2)');
  console.log('  CHANGELOG.md: перегенерируется из APP_CHANGELOG (через tools/gen-changelog.js)');
}

// Каждая непустая строка — отдельный пункт; маркер списка («1.», «-», «•») снимается.
function splitItems(text) {
  return text.split(/\r?\n/)
    .map(function (l) { return l.trim().replace(/^(?:[-–—•*]|\d+[.)])\s+/, ''); })
    .filter(Boolean);
}

function parseArgs(argv) {
  const args = argv.slice(2);
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    usage();
    process.exit(0);
  }
  const level = args[0];
  if (!['patch', 'minor', 'major'].includes(level)) {
    console.error('ERROR: первый аргумент — patch|minor|major (получено: ' + level + ')');
    process.exit(1);
  }
  let type = 'chore';
  const ti = args.indexOf('--type');
  if (ti !== -1) {
    type = args[ti + 1];
    if (!['chore', 'feat', 'fix'].includes(type)) {
      console.error('ERROR: --type должен быть chore|feat|fix');
      process.exit(1);
    }
    args.splice(ti, 2);
  }
  const items = splitItems(args[1] || '');
  if (!items.length) {
    console.error('ERROR: второй аргумент — строка changelog в кавычках');
    process.exit(1);
  }
  return { level, items, type };
}

function bumpSemver(v, level) {
  const m = v.match(/^(\d+)\.(\d+)\.(\d+)$/);
  if (!m) throw new Error('APP_VERSION не SemVer: ' + v);
  let [_, X, Y, Z] = m;
  X = +X; Y = +Y; Z = +Z;
  if (level === 'major') { X++; Y = 0; Z = 0; }
  else if (level === 'minor') { Y++; Z = 0; }
  else { Z++; }
  return `${X}.${Y}.${Z}`;
}

// Сравнение SemVer: >0 если a новее b, <0 если старше, 0 если равны. Нечисловой формат → 0 (не блокируем).
function semverCmp(a, b) {
  const pa = String(a).match(/^(\d+)\.(\d+)\.(\d+)$/), pb = String(b).match(/^(\d+)\.(\d+)\.(\d+)$/);
  if (!pa || !pb) return 0;
  for (let i = 1; i <= 3; i++) { const d = (+pa[i]) - (+pb[i]); if (d) return d < 0 ? -1 : 1; }
  return 0;
}

function todayIso() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function todayRu() {
  const d = new Date();
  return `${d.getDate()} ${RU_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function bumpData(src, clogSrc, level, items, type) {
  const verRe = /(const\s+APP_VERSION\s*=\s*")([^"]+)(";)/;
  const vm = src.match(verRe);
  if (!vm) throw new Error('не найден APP_VERSION в version.js');
  const oldVer = vm[2];
  const newVer = bumpSemver(oldVer, level);

  const dateRe = /(const\s+APP_VERSION_DATE\s*=\s*")([^"]+)(";)/;
  if (!dateRe.test(src)) throw new Error('не найден APP_VERSION_DATE в version.js');

  const changelogRe = /const\s+APP_CHANGELOG_RECENT\s*=\s*\[/;
  const cm = src.match(changelogRe);
  if (!cm) throw new Error('не найден APP_CHANGELOG_RECENT в version.js');
  const insertAt = cm.index + cm[0].length;

  // Найти первый объект и демотнуть badge: "new" -> "old"
  // Искать только в первом блоке (от insertAt до закрытия первого объекта)
  const after = src.slice(insertAt);
  const firstObjEnd = after.indexOf('},');
  if (firstObjEnd === -1) throw new Error('не найден первый блок APP_CHANGELOG_RECENT');
  const firstBlock = after.slice(0, firstObjEnd + 2);
  const demoted = firstBlock.replace(/(badge\s*:\s*")new(")/, '$1old$2');

  const newEntry =
    '\n  {\n' +
    '    version: "' + newVer + '",\n' +
    '    date: "' + todayRu() + '",\n' +
    '    badge: "new",\n' +
    '    changes: [\n' +
    items.map(function (t) { return '      { type: "' + type + '", text: ' + JSON.stringify(t) + ' }'; }).join(',\n') + '\n' +
    '    ]\n' +
    '  },';

  let out = src.slice(0, insertAt) + newEntry + demoted + after.slice(firstObjEnd + 2);
  out = out.replace(verRe, `$1${newVer}$3`);
  out = out.replace(dateRe, `$1${todayIso()}$3`);
  const rolled = rollOver(out, clogSrc);

  return { src: rolled.src, clogSrc: rolled.clogSrc, moved: rolled.moved, oldVer, newVer };
}

// ОБН-2: записи массива — блоки, начинающиеся строкой «  {» (формат bump и архива).
function rollOver(src, clogSrc) {
  const head = src.match(/const\s+APP_CHANGELOG_RECENT\s*=\s*\[/);
  const start = head.index + head[0].length;
  const end = src.indexOf('\n];', start);
  if (end === -1) throw new Error('не найден конец APP_CHANGELOG_RECENT в version.js');
  const body = src.slice(start, end);
  const entries = body.split(/(?=\r?\n  \{\r?\n)/).filter(function (p) { return p.trim(); });
  if (entries.length <= RECENT_MAX) return { src, clogSrc, moved: 0 };
  const om = clogSrc.match(/const\s+APP_CHANGELOG_OLD\s*=\s*\[/);
  if (!om) throw new Error('не найден APP_CHANGELOG_OLD в changelog-data.js');
  const keep = entries.slice(0, RECENT_KEEP).join('').replace(/,\s*$/, '');
  let tail = entries.slice(RECENT_KEEP).join('').replace(/,\s*$/, '');
  const at = om.index + om[0].length;
  if (/^\s*\{/.test(clogSrc.slice(at))) tail += ',';
  return {
    src: src.slice(0, start) + keep + src.slice(end),
    clogSrc: clogSrc.slice(0, at) + tail + clogSrc.slice(at),
    moved: entries.length - RECENT_KEEP,
  };
}

function bumpSw(src) {
  const re = /(CACHE_NAME\s*=\s*['"]dnd-sheet-v)(\d+)(['"])/;
  const m = src.match(re);
  if (!m) throw new Error('не найден CACHE_NAME=dnd-sheet-vN в sw.js');
  const oldN = +m[2];
  const newN = oldN + 1;
  const out = src.replace(re, `$1${newN}$3`);
  return { src: out, oldN, newN };
}

// TOOL-2: единый счётчик ?v= токенов в index.html.
// После bump CACHE_NAME до vN — все js/css токены переписываются на v<N>.
// Webp/png ассеты НЕ трогаем — у них свой редкий цикл (общий v=2 для класс-иконок).
function bumpHtmlTokens(src, newN) {
  const tokenRe = /(\.(?:js|css)\?v=)[^"'\s>]+/g;
  let count = 0;
  const out = src.replace(tokenRe, function(_match, prefix) {
    count++;
    return prefix + 'v' + newN;
  });
  if (count === 0) {
    throw new Error('не найдено ни одного js/css ?v= токена в index.html');
  }
  return { src: out, count };
}

// Проверка remote перед bump (BUGFIX-9 follow-up): если origin/main опережает
// по APP_VERSION или CACHE_NAME — остановиться, чтобы не возник дубль номера.
// Soft-fail при отсутствии git/origin или сети — релиз офлайн не блокируется.
function checkRemote() {
  let remoteData, remoteSw;
  try {
    execFileSync('git', ['fetch', 'origin', 'main', '--quiet'], { cwd: ROOT, stdio: ['ignore', 'ignore', 'pipe'] });
    // ОБН-2: до первого релиза с version.js версия на origin ещё в data.js.
    try {
      remoteData = execFileSync('git', ['show', 'origin/main:version.js'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 32 * 1024 * 1024 }).toString('utf8');
    } catch (e) {
      remoteData = execFileSync('git', ['show', 'origin/main:data.js'], { cwd: ROOT, maxBuffer: 32 * 1024 * 1024 }).toString('utf8');
    }
    remoteSw   = execFileSync('git', ['show', 'origin/main:sw.js'],   { cwd: ROOT, maxBuffer: 32 * 1024 * 1024 }).toString('utf8');
  } catch (e) {
    console.warn('WARN: пропуск remote-check (' + String(e.message || e).split('\n')[0] + ')');
    return;
  }
  const localData = fs.readFileSync(DATA, 'utf8');
  const localSw   = fs.readFileSync(SW, 'utf8');
  const verRe = /const\s+APP_VERSION\s*=\s*"([^"]+)"/;
  const cacheRe = /CACHE_NAME\s*=\s*['"]dnd-sheet-v(\d+)/;
  const lv = (localData.match(verRe)  || [])[1];
  const rv = (remoteData.match(verRe) || [])[1];
  const lc = +((localSw.match(cacheRe)  || [])[1] || 0);
  const rc = +((remoteSw.match(cacheRe) || [])[1] || 0);
  const conflicts = [];
  if (rv && lv && semverCmp(rv, lv) > 0) conflicts.push('APP_VERSION: local=' + lv + ', origin/main=' + rv);
  if (rc && lc && rc > lc)   conflicts.push('CACHE_NAME: local=v' + lc + ', origin/main=v' + rc);
  if (conflicts.length) {
    console.error('ERROR: origin/main опережает локальную версию:');
    conflicts.forEach(function(c) { console.error('  - ' + c); });
    console.error('Сначала: git pull origin main, затем повторить bump (получит свежий номер поверх remote).');
    process.exit(1);
  }
}

function main() {
  const { level, items, type } = parseArgs(process.argv);
  checkRemote();

  let dataSrc, clogSrc, swSrc, indexSrc;
  try {
    dataSrc = fs.readFileSync(DATA, 'utf8');
    clogSrc = fs.readFileSync(CLOG, 'utf8');
    swSrc = fs.readFileSync(SW, 'utf8');
    indexSrc = fs.readFileSync(INDEX, 'utf8');
  } catch (e) {
    console.error('ERROR: чтение файла: ' + e.message);
    process.exit(1);
  }

  let dataRes, swRes, indexRes;
  try {
    dataRes = bumpData(dataSrc, clogSrc, level, items, type);
    swRes = bumpSw(swSrc);
    indexRes = bumpHtmlTokens(indexSrc, swRes.newN);
  } catch (e) {
    console.error('ERROR: ' + e.message);
    process.exit(1);
  }

  fs.writeFileSync(DATA, dataRes.src);
  if (dataRes.moved) fs.writeFileSync(CLOG, dataRes.clogSrc);
  fs.writeFileSync(SW, swRes.src);
  fs.writeFileSync(INDEX, indexRes.src);

  console.log(`version.js: ${dataRes.oldVer} → ${dataRes.newVer} (date ${todayIso()})`);
  if (dataRes.moved) console.log(`changelog-data.js: ${dataRes.moved} версий перенесено в архив`);
  console.log(`sw.js:      v${swRes.oldN} → v${swRes.newN}`);
  console.log(`index.html: ${indexRes.count} ?v= токенов → v${swRes.newN}`);
  items.forEach(function (t) { console.log(`changelog: [${type}] ${t}`); });

  // ОБН-1: хэши файлов прекеша — после записи version.js и index.html, они в списке.
  try {
    const hr = require('./file-hashes.js').writeHashes(ROOT);
    console.log(`sw.js:      FILE_HASHES — ${hr.count} файлов`);
  } catch (e) {
    console.error('ERROR: хэши прекеша не записаны (' + String(e.message || e).split('\n')[0] + '). Прогоните: node tools/file-hashes.js --write');
    process.exitCode = 1;
  }

  // CHANGELOG.md — производный артефакт из APP_CHANGELOG. Перегенерируем,
  // чтобы релиз был полным. Soft-fail: не падаем, чтобы не оставить bump
  // в полу-записанном состоянии (data/sw/index уже на диске).
  try {
    const { generateChangelog } = require('./gen-changelog.js');
    const cl = generateChangelog();
    console.log(`CHANGELOG.md: ${cl.changelog.length} версий, актуальная v${cl.version}`);
  } catch (e) {
    console.warn('WARN: CHANGELOG.md не перегенерирован (' + String(e.message || e).split('\n')[0] + '). Прогоните вручную: node tools/gen-changelog.js');
  }

  // docs/RELEASES.md — подробный лог (коммиты + файлы + ссылка на патч). Строится
  // по git-истории, поэтому запись текущего релиза собирается по рабочему дереву,
  // а точные коммиты подставятся при следующей генерации. Soft-fail, как и выше.
  try {
    const { generateReleaseLog } = require('./gen-release-log.js');
    const rl = generateReleaseLog();
    console.log(`docs/RELEASES.md: ${rl.total} версий, из них с патчем ${rl.matched}`);
  } catch (e) {
    console.warn('WARN: docs/RELEASES.md не перегенерирован (' + String(e.message || e).split('\n')[0] + '). Прогоните вручную: node tools/gen-release-log.js');
  }

  // docs/map.md — построчная карта для чтения диапазонами; устаревшие номера строк
  // стоят лишних чтений. Soft-fail, как и выше.
  try {
    require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'gen-map.js')], { stdio: 'ignore' });
    console.log('docs/map.md: перегенерирован');
  } catch (e) {
    console.warn('WARN: docs/map.md не перегенерирован. Прогоните вручную: node tools/gen-map.js');
  }
}

main();
