#!/usr/bin/env node
// ХБП-11: packs/index.json — каталог готовых пакетов, собирается из packs/*.json.
//   node tools/gen-packs-index.js          — перезаписать индекс
//   node tools/gen-packs-index.js --check  — сверить (код 1 при расхождении)
// Сверку зовёт check-invariant.js: пакет без строки в индексе в каталог не попадёт.
'use strict';

const fs = require('fs');
const path = require('path');

const INDEX = 'index.json';
const COUNTS = [
  ['spells', 'закл.'], ['subclasses', 'подкл.'], ['weapons', 'оруж.'], ['items', 'предм.'],
  ['skills', 'навык.'], ['classes', 'класс.'], ['races', 'рас.'], ['builds', 'билд.']
];

function summaryOf(p) {
  const parts = [];
  COUNTS.forEach(function (c) {
    const n = Array.isArray(p[c[0]]) ? p[c[0]].length : 0;
    if (n) parts.push(n + ' ' + c[1]);
  });
  const pr = p.profs || {};
  const pn = (Array.isArray(pr.languages) ? pr.languages.length : 0) + (Array.isArray(pr.tools) ? pr.tools.length : 0);
  if (pn) parts.push(pn + ' яз./инстр.');
  return parts.join(', ') || 'пусто';
}

// Возвращает { index, problems }.
function buildIndex(root) {
  const dir = path.join(root, 'packs');
  const problems = [];
  const packs = [];
  if (!fs.existsSync(dir)) return { index: null, problems: ['packs/: папки нет'] };
  const files = fs.readdirSync(dir).filter(function (f) { return /\.json$/i.test(f) && f !== INDEX; }).sort();
  const ids = {};
  files.forEach(function (f) {
    let p;
    try { p = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { problems.push('packs/' + f + ': не JSON'); return; }
    if (!p || p.format !== 'dnd-sheet-pack') { problems.push('packs/' + f + ': format не dnd-sheet-pack'); return; }
    if (!/^[a-z0-9][a-z0-9_-]*$/.test(String(p.id || ''))) { problems.push('packs/' + f + ': id пустой или не латиницей'); return; }
    if (!/^[a-z0-9][a-z0-9._-]*\.json$/.test(f)) { problems.push('packs/' + f + ': имя файла — латиница, цифры, . _ -'); return; }
    if (ids[p.id]) { problems.push('packs/' + f + ': id ' + p.id + ' уже у ' + ids[p.id]); return; }
    ids[p.id] = f;
    if (!p.description) problems.push('packs/' + f + ': нет description');
    packs.push({
      id: p.id, file: f, name: String(p.name || p.id), author: String(p.author || ''),
      edition: String(p.edition) === '2024' ? '2024' : '2014', packVersion: String(p.packVersion || '1'),
      description: String(p.description || ''), summary: summaryOf(p)
    });
  });
  return { index: { format: 'dnd-sheet-pack-index', version: 1, packs: packs }, problems: problems };
}

function render(index) { return JSON.stringify(index, null, 2) + '\n'; }

// Для check-invariant.js: список проблем, пустой — индекс актуален.
function diffIndex(root) {
  const b = buildIndex(root);
  if (!b.index) return b.problems;
  const p = path.join(root, 'packs', INDEX);
  const cur = fs.existsSync(p) ? fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n') : '';
  if (cur !== render(b.index)) b.problems.push('packs/index.json устарел — обновить: node tools/gen-packs-index.js');
  return b.problems;
}

if (require.main === module) {
  const root = path.join(__dirname, '..');
  if (process.argv.indexOf('--check') >= 0) {
    const pr = diffIndex(root);
    if (pr.length) { pr.forEach(function (x) { console.error(x); }); process.exit(1); }
    console.log('[packs] index.json актуален');
  } else {
    const b = buildIndex(root);
    b.problems.forEach(function (x) { console.error(x); });
    if (!b.index) process.exit(1);
    fs.writeFileSync(path.join(root, 'packs', INDEX), render(b.index));
    console.log('[packs] index.json: ' + b.index.packs.length + ' пакет(ов)');
    if (b.problems.length) process.exit(1);
  }
}

module.exports = { buildIndex, diffIndex };
