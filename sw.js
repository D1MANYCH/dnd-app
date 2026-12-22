// ============================================================
// sw.js — Service Worker для офлайн-работы D&D Sheet
// ============================================================

const CACHE_NAME = 'dnd-sheet-v677';

const FILES_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './app-log.js',
  './icons.js',
  './bg-space.js',
  './dice-arena-bg.js',
  './version.js',
  './data.js',
  './data-2024.js',
  './build-notes-data.js',
  './character-builds.js',
  './glossary-data.js',
  './spells.js',
  './spell-effects.js',
  './rules.js',
  './app-migrate.js',
  './app-builds.js',
  './app-core.js',
  './app-io.js',
  './app-backup.js',
  './app-sync.js',
  './app-combat.js',
  './app-conditions.js',
  './app-cast-effects.js',
  './app-proficiencies.js',
  './app-hp.js',
  './app-wildshape.js',
  './app-spells.js',
  './start-equip-2014.js',
  './class-choices.js',
  './subclass-choices-data.js',
  './app-notes.js',
  './notes-gen-data.js',
  './changelog-data.js',
  './assets/schools/abjuration.webp',
  './assets/schools/conjuration.webp',
  './assets/schools/divination.webp',
  './assets/schools/enchantment.webp',
  './assets/schools/evocation.webp',
  './assets/schools/illusion.webp',
  './assets/schools/necromancy.webp',
  './assets/schools/transmutation.webp',
  './assets/abilities/cha.webp',
  './assets/abilities/constitution.webp',
  './assets/abilities/dex.webp',
  './assets/abilities/int.webp',
  './assets/abilities/str.webp',
  './assets/abilities/wis.webp',
  './assets/avatar-fallback.webp',
  './assets/bg-body.webp',
  './assets/classes/barbarian.webp',
  './assets/classes/bard.webp',
  './assets/classes/cleric.webp',
  './assets/classes/druid.webp',
  './assets/classes/fighter.webp',
  './assets/classes/monk.webp',
  './assets/classes/paladin.webp',
  './assets/classes/ranger.webp',
  './assets/classes/rogue.webp',
  './assets/classes/sorcerer.webp',
  './assets/classes/warlock.webp',
  './assets/classes/wizard.webp',
  './assets/conditions/blinded.webp',
  './assets/conditions/charmed.webp',
  './assets/conditions/deafened.webp',
  './assets/conditions/exhaustion_1.webp',
  './assets/conditions/exhaustion_2.webp',
  './assets/conditions/exhaustion_3.webp',
  './assets/conditions/exhaustion_4.webp',
  './assets/conditions/exhaustion_5.webp',
  './assets/conditions/exhaustion_6.webp',
  './assets/conditions/frightened.webp',
  './assets/conditions/grappled.webp',
  './assets/conditions/incapacitated.webp',
  './assets/conditions/invisible.webp',
  './assets/conditions/paralyzed.webp',
  './assets/conditions/petrified.webp',
  './assets/conditions/poisoned.webp',
  './assets/conditions/prone.webp',
  './assets/conditions/restrained.webp',
  './assets/conditions/stunned.webp',
  './assets/conditions/unconscious.webp',
  './assets/d20-fab.webp',
  './assets/textures/dice-tray.jpg',
  './assets/dice-sounds/roll.ogg',
  './assets/dice-sounds/crit.ogg',
  './assets/dice-sounds/fail.ogg',
  './app-inventory.js',
  './magic-items.js',
  './gear-catalog.js',
  './crafting-data.js',
  './crafting-rules.js',
  './app-craft.js',
  './app-craft.css',
  './app-craft-env.js',
  './app-party.js',
  './monsters-srd.js',
  './npc-srd.js',
  './beast-forms.js',
  './app-dice.js',
  './app-settings.js',
  './app-ui.js',
  './app-home.js',
  './app-asi.js',
  './app-creator.js',
  './app-progress.js',
  './app-desktop.js',
  './history-stack.js',
  './app-help.js',
  './app-wiki.js',
  './app-sheet2.js',
  './app-pdf.js',
  './vendor/jspdf/jspdf.umd.min.js',
  './vendor/jspdf/roboto-base64.js',
  './vendor/fonts/eb-garamond-cyrillic-400-normal.woff2',
  './vendor/fonts/eb-garamond-cyrillic-600-normal.woff2',
  './vendor/fonts/eb-garamond-cyrillic-700-normal.woff2',
  './vendor/fonts/eb-garamond-latin-400-normal.woff2',
  './vendor/fonts/eb-garamond-latin-600-normal.woff2',
  './vendor/fonts/eb-garamond-latin-700-normal.woff2',
  './vendor/fonts/old-standard-tt-cyrillic-400-normal.woff2',
  './vendor/fonts/old-standard-tt-cyrillic-700-normal.woff2',
  './vendor/fonts/old-standard-tt-latin-400-normal.woff2',
  './vendor/fonts/old-standard-tt-latin-700-normal.woff2',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/icon-96.png',
  // DICE2-1: @3d-dice/dice-box vendor (ES-модуль + воркеры + ассеты)
  './vendor/dice-box/dice-box.es.js',
  './vendor/dice-box/world.onscreen.js',
  './vendor/dice-box/world.none.js',
  './vendor/dice-box/Dice.js',
  './vendor/dice-box/assets/ammo/ammo.wasm.wasm',
  './vendor/dice-box/assets/themes/default/theme.config.json',
  './vendor/dice-box/assets/themes/default/default.json',
  './vendor/dice-box/assets/themes/default/diffuse-dark.png',
  './vendor/dice-box/assets/themes/default/diffuse-light.png',
  './vendor/dice-box/assets/themes/default/normal.png',
  './vendor/dice-box/assets/themes/default/specular.jpg',
  // AUD-2 (W5): выбираемые темы костей (по умолчанию steel)
  './vendor/dice-box/assets/themes/steel/default.json',
  './vendor/dice-box/assets/themes/steel/diffuse-dark.png',
  './vendor/dice-box/assets/themes/steel/diffuse-light.png',
  './vendor/dice-box/assets/themes/steel/normal.png',
  './vendor/dice-box/assets/themes/steel/specular.jpg',
  './vendor/dice-box/assets/themes/steel/theme.config.json',
  // КУБЫ-2: темы «Кость», «Обсидиан», «Старая бронза»
  './vendor/dice-box/assets/themes/bone/smoothDice.json',
  './vendor/dice-box/assets/themes/bone/diffuse.jpg',
  './vendor/dice-box/assets/themes/bone/normal.jpg',
  './vendor/dice-box/assets/themes/bone/specularity.jpg',
  './vendor/dice-box/assets/themes/bone/theme.config.json',
  './vendor/dice-box/assets/themes/obsidian/smoothDice.json',
  './vendor/dice-box/assets/themes/obsidian/diffuse.jpg',
  './vendor/dice-box/assets/themes/obsidian/normal.jpg',
  './vendor/dice-box/assets/themes/obsidian/specularity.jpg',
  './vendor/dice-box/assets/themes/obsidian/theme.config.json',
  './vendor/dice-box/assets/themes/bronze/smoothDice.json',
  './vendor/dice-box/assets/themes/bronze/diffuse.jpg',
  './vendor/dice-box/assets/themes/bronze/normal.jpg',
  './vendor/dice-box/assets/themes/bronze/specularity.jpg',
  './vendor/dice-box/assets/themes/bronze/theme.config.json'
];

// Хэши файлов прекеша — пишет tools/file-hashes.js (через /bump), руками не править.
const FILE_HASHES = {
  './': 'b416005ed8cacb52595c',
  './index.html': 'b416005ed8cacb52595c',
  './style.css': 'ab8b67f77b98bc102e99',
  './app-log.js': '54f5eed79eb54ac7de54',
  './icons.js': 'ffbdf931461e2a4067cd',
  './bg-space.js': '8f5ddcbae1e763435ff8',
  './dice-arena-bg.js': '8c311fce0b0af8d5ef13',
  './version.js': 'eef8d464a5cd010ffc54',
  './data.js': '027eeeaa702914b0139f',
  './data-2024.js': 'eeb4a312a10265f43c10',
  './build-notes-data.js': '524f84e9a42ceec92646',
  './character-builds.js': '94b341cf691d72fb5e84',
  './glossary-data.js': '9527a894523806e106db',
  './spells.js': '23cafb7ab6ce05a925bb',
  './spell-effects.js': '0edfb261b98ad2e0556d',
  './rules.js': '2dc79f0edbfd0b015fc8',
  './app-migrate.js': 'ba514a66dd269995a43a',
  './app-builds.js': '2eb37b2eb73c847aa160',
  './app-core.js': '7a092bd223e0c4bdda2e',
  './app-io.js': '9992d72bb0f05df42f13',
  './app-backup.js': '51e74a0bafbef1e7e265',
  './app-sync.js': '86569d3326d36c4f2061',
  './app-combat.js': '0380c10777d1c199477c',
  './app-conditions.js': '2585ab759ce6afbed51a',
  './app-cast-effects.js': '1431df4b5df9a39f9f04',
  './app-proficiencies.js': 'd29f50961bb3c41a8fc5',
  './app-hp.js': '3cf9618e6c82b544f92f',
  './app-wildshape.js': '80f74459f81c39336089',
  './app-spells.js': 'a9275369f656c464b6f0',
  './start-equip-2014.js': 'cedf4936c12f0363fc2f',
  './class-choices.js': '1bab94183fad72a43976',
  './subclass-choices-data.js': 'ae5fac7812d18a0e5923',
  './app-notes.js': 'f235e2e4b1941a8f02a8',
  './notes-gen-data.js': '4e79af340e55516dd838',
  './changelog-data.js': '0a91170b83e7382607e2',
  './assets/schools/abjuration.webp': '16484747b2a6b35a3a0b',
  './assets/schools/conjuration.webp': 'c980b50f10d846373a66',
  './assets/schools/divination.webp': '94b447a9d11f779e2e62',
  './assets/schools/enchantment.webp': '8bbe9eacc498040ae4bc',
  './assets/schools/evocation.webp': 'd19632b6712801ced8bc',
  './assets/schools/illusion.webp': '972b38ad79cf00c88f79',
  './assets/schools/necromancy.webp': '5d940ebbadecebca806a',
  './assets/schools/transmutation.webp': '4270275b938c3a11de96',
  './assets/abilities/cha.webp': 'd9b4729b268a13514074',
  './assets/abilities/constitution.webp': '71cca6db53b3ee47aa9c',
  './assets/abilities/dex.webp': 'd902540c02544b139a99',
  './assets/abilities/int.webp': '6090ca6b52e416188890',
  './assets/abilities/str.webp': '6a570575ce2fcd5292f5',
  './assets/abilities/wis.webp': '68656cad395c01ddb735',
  './assets/avatar-fallback.webp': 'a37827e78c5141e03938',
  './assets/bg-body.webp': '08c13dd0db7ab1de0ab1',
  './assets/classes/barbarian.webp': '0588ce15ee39ef854734',
  './assets/classes/bard.webp': '175cae4169a86ca9406f',
  './assets/classes/cleric.webp': 'ed210cb3c4ae3a05693d',
  './assets/classes/druid.webp': 'd0dfe5c217f7d1090cb1',
  './assets/classes/fighter.webp': '4fae66b480bb76152683',
  './assets/classes/monk.webp': 'edd8b4121ab9077b9b57',
  './assets/classes/paladin.webp': '321d284f3d28a0b5e081',
  './assets/classes/ranger.webp': 'dd13b0d97daadc98f619',
  './assets/classes/rogue.webp': '57806f4590be3bb90854',
  './assets/classes/sorcerer.webp': '4853d6bb508062658c0e',
  './assets/classes/warlock.webp': '51b7a22b7e4faeb36bd5',
  './assets/classes/wizard.webp': 'c1e0fd767426950f58cf',
  './assets/conditions/blinded.webp': 'b743fa604fcf9ab04afd',
  './assets/conditions/charmed.webp': '8d51af07a8e573c50dd2',
  './assets/conditions/deafened.webp': 'd33f7c3e318573503b80',
  './assets/conditions/exhaustion_1.webp': 'b04b590b29b170ae41e9',
  './assets/conditions/exhaustion_2.webp': '6b39403448201b053b0f',
  './assets/conditions/exhaustion_3.webp': 'fb2f2487bc1ffbe8cbc7',
  './assets/conditions/exhaustion_4.webp': 'ae2afddd330860663fc5',
  './assets/conditions/exhaustion_5.webp': '24a52f98ed8592d8d61a',
  './assets/conditions/exhaustion_6.webp': 'b332a4ae64aa32762fa7',
  './assets/conditions/frightened.webp': 'aa11468757cb6b36914a',
  './assets/conditions/grappled.webp': '45d3478bf91c81fd7ce2',
  './assets/conditions/incapacitated.webp': 'be2848f4391b1bdf5613',
  './assets/conditions/invisible.webp': '60daf440ac6adf7ded4b',
  './assets/conditions/paralyzed.webp': '8fa50867338183f18f1c',
  './assets/conditions/petrified.webp': '56cee114ab60e4e2cd1d',
  './assets/conditions/poisoned.webp': 'eab64394120770dd3d43',
  './assets/conditions/prone.webp': '63f5fa8837cd4274574f',
  './assets/conditions/restrained.webp': '4bea952047547639f1ff',
  './assets/conditions/stunned.webp': 'b8720542d609eaac572e',
  './assets/conditions/unconscious.webp': '48d48a5d637ee0b3edf0',
  './assets/d20-fab.webp': '16fa31348567bf909cbf',
  './assets/textures/dice-tray.jpg': '92822b7a73279a5fafbe',
  './assets/dice-sounds/roll.ogg': 'e0b8c370503b2c5c2a72',
  './assets/dice-sounds/crit.ogg': '589753ea21b1955626e8',
  './assets/dice-sounds/fail.ogg': '399520d483a1466fcaa8',
  './app-inventory.js': 'c49a3546ad90bbb379b0',
  './magic-items.js': 'e300e84c82746e4356dd',
  './gear-catalog.js': 'bbfe37396d69eb804c6a',
  './crafting-data.js': 'c4e19b560edc86ad1a20',
  './crafting-rules.js': '1a52da38ae46aba47a19',
  './app-craft.js': '22d63f8a89ee93622cfb',
  './app-craft.css': '821fb04fe799ab81e278',
  './app-craft-env.js': '8e99120ca732eb56998b',
  './app-party.js': 'dee764650792728e4923',
  './monsters-srd.js': 'b8abf656f043b05c1413',
  './npc-srd.js': 'a37a24e4b38892ea9e86',
  './beast-forms.js': '5faf66aae2eb4581a3f8',
  './app-dice.js': '7d1c9b85935b3b790f9f',
  './app-settings.js': '4dcefe9de4e0f91dd646',
  './app-ui.js': '1ecc70cb3b04ce6a5244',
  './app-home.js': 'd51f92601ecbe9b36934',
  './app-asi.js': '70f5cd193da1133f746f',
  './app-creator.js': 'b2abc69770c3d8914241',
  './app-progress.js': '4bd53c0b422a184dc793',
  './app-desktop.js': 'ba2a31dbc02c964139b8',
  './history-stack.js': '8f228e63d60acc30ab64',
  './app-help.js': 'd053b9b48a325fd54175',
  './app-wiki.js': '5a682d81e72ba002b596',
  './app-sheet2.js': 'add65da4b05786f3bce5',
  './app-pdf.js': 'e9d2d7e3eac3a56d6f2f',
  './vendor/jspdf/jspdf.umd.min.js': '85ba2cc3ff858a20fa49',
  './vendor/jspdf/roboto-base64.js': '39d97e962c5848003719',
  './vendor/fonts/eb-garamond-cyrillic-400-normal.woff2': '35a2e24a40899ed58caa',
  './vendor/fonts/eb-garamond-cyrillic-600-normal.woff2': '59bfda8adc364a2840fc',
  './vendor/fonts/eb-garamond-cyrillic-700-normal.woff2': 'e7a18bbb7467077a9832',
  './vendor/fonts/eb-garamond-latin-400-normal.woff2': 'b63448e2680a0dbde70e',
  './vendor/fonts/eb-garamond-latin-600-normal.woff2': 'ab02e032e749d28f6d23',
  './vendor/fonts/eb-garamond-latin-700-normal.woff2': '5d0f8a497a48fd2a3611',
  './vendor/fonts/old-standard-tt-cyrillic-400-normal.woff2': '49d5afd6386bf3f22660',
  './vendor/fonts/old-standard-tt-cyrillic-700-normal.woff2': '46b2eddd9d4344e4c322',
  './vendor/fonts/old-standard-tt-latin-400-normal.woff2': '52d24e5960257c67b198',
  './vendor/fonts/old-standard-tt-latin-700-normal.woff2': 'c2f2e80290b457a7e803',
  './manifest.json': '79c96e761e3ae9553d8f',
  './icons/icon-192.png': '285ac3830193b3308c59',
  './icons/icon-512.png': '9d462208d91c8bbec688',
  './icons/icon-maskable-192.png': '5487d3cbe6a1d97f5057',
  './icons/icon-maskable-512.png': 'c74d6ce2676fbb31fce9',
  './icons/apple-touch-icon.png': 'a558e261920170f10b9a',
  './icons/icon-96.png': '9c877334a8129b12becf',
  './vendor/dice-box/dice-box.es.js': 'd1caccae54bd074c84ee',
  './vendor/dice-box/world.onscreen.js': '5ee5637cd51e63f29226',
  './vendor/dice-box/world.none.js': 'b5c079e5f7d11c41a3c9',
  './vendor/dice-box/Dice.js': 'f95d913a775cd57f0790',
  './vendor/dice-box/assets/ammo/ammo.wasm.wasm': '007a4e93dce707e222e5',
  './vendor/dice-box/assets/themes/default/theme.config.json': '4f55c758bca4c1040565',
  './vendor/dice-box/assets/themes/default/default.json': '26bf6fb1edea72296208',
  './vendor/dice-box/assets/themes/default/diffuse-dark.png': 'acf62205d3af96937599',
  './vendor/dice-box/assets/themes/default/diffuse-light.png': 'de15a8eed40be8123d30',
  './vendor/dice-box/assets/themes/default/normal.png': '77b7b5102d4190391d11',
  './vendor/dice-box/assets/themes/default/specular.jpg': '2af3b8a5da79f9b7953c',
  './vendor/dice-box/assets/themes/steel/default.json': '26bf6fb1edea72296208',
  './vendor/dice-box/assets/themes/steel/diffuse-dark.png': 'acf62205d3af96937599',
  './vendor/dice-box/assets/themes/steel/diffuse-light.png': 'de15a8eed40be8123d30',
  './vendor/dice-box/assets/themes/steel/normal.png': '8537c1015de5cc33d202',
  './vendor/dice-box/assets/themes/steel/specular.jpg': '55d3eee2b69008ad3701',
  './vendor/dice-box/assets/themes/steel/theme.config.json': '6b3ca85984f8dc9c3eb9',
  './vendor/dice-box/assets/themes/bone/smoothDice.json': '09137cad0f4fc2a6e4ce',
  './vendor/dice-box/assets/themes/bone/diffuse.jpg': 'c3b1b35e4675d020d75c',
  './vendor/dice-box/assets/themes/bone/normal.jpg': 'dd367e48fdfb6155b960',
  './vendor/dice-box/assets/themes/bone/specularity.jpg': '79c7b761877e99086cc4',
  './vendor/dice-box/assets/themes/bone/theme.config.json': 'c641d775df35c04a6ef9',
  './vendor/dice-box/assets/themes/obsidian/smoothDice.json': '09137cad0f4fc2a6e4ce',
  './vendor/dice-box/assets/themes/obsidian/diffuse.jpg': '60756ed6e4889060c3fa',
  './vendor/dice-box/assets/themes/obsidian/normal.jpg': '71e853072f20c39296c6',
  './vendor/dice-box/assets/themes/obsidian/specularity.jpg': 'df95d43e1463ced3e0aa',
  './vendor/dice-box/assets/themes/obsidian/theme.config.json': 'a255c4072a1d96bf8966',
  './vendor/dice-box/assets/themes/bronze/smoothDice.json': '09137cad0f4fc2a6e4ce',
  './vendor/dice-box/assets/themes/bronze/diffuse.jpg': 'a96050f327613c403d2b',
  './vendor/dice-box/assets/themes/bronze/normal.jpg': '51858a75ccecfe1eb24d',
  './vendor/dice-box/assets/themes/bronze/specularity.jpg': '40abff42d6fdf404b9ad',
  './vendor/dice-box/assets/themes/bronze/theme.config.json': '34a72fc501160fcb8a30'
};

const OPTIONAL_RE = /^\.\/(assets|icons|vendor\/dice-box\/assets\/themes)\//;
const PRECACHE_PARALLEL = 6;
const PRECACHE_RETRY_MS = [1000, 3000];
const PRECACHE_IDLE_MS = 20000;
const HASH_LEN = 20;
const precacheStat = { reused: 0, fetched: 0, bytes: 0 };

function hashOf(resp) {
  return resp.arrayBuffer()
    .then((buf) => crypto.subtle.digest('SHA-256', buf))
    .then((digest) => {
      const bytes = new Uint8Array(digest);
      let hex = '';
      for (let i = 0; i < bytes.length; i++) hex += (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16);
      return hex.slice(0, HASH_LEN);
    });
}

// ОБН-1: прежние кеши приложения, новые первыми. Без crypto.subtle сверить
// содержимое нечем — тогда всё качается из сети, как раньше.
function openOldCaches() {
  if (!self.crypto || !self.crypto.subtle) return Promise.resolve([]);
  return caches.keys()
    .then((keys) => Promise.all(keys
      .filter((k) => k !== CACHE_NAME && /^dnd-sheet-v\d+$/.test(k))
      .sort((a, b) => b.slice(11) - a.slice(11))
      .map((k) => caches.open(k))))
    .catch(() => []);
}

// Файл из прежнего кеша берётся, только если хэш его содержимого совпал с хэшем
// новой версии; меткам старого кеша не доверяем. Любой сбой — файл уходит в сеть.
function reuseFromOld(cache, olds, u, i) {
  const want = FILE_HASHES[u];
  if (!want || i >= olds.length) return Promise.resolve(false);
  return olds[i].match(u)
    .then((resp) => {
      if (!resp || !resp.ok || resp.type !== 'basic') return false;
      return hashOf(resp.clone()).then((hash) => hash === want && cache.put(u, resp).then(() => true));
    })
    .catch(() => false)
    .then((ok) => ok || reuseFromOld(cache, olds, u, i + 1));
}

// Зависшее соединение не падает само: без таймаута установка стояла бы минутами.
// Счётчик простоя сбрасывается на каждом куске данных, поэтому медленная сеть
// не считается обрывом.
function storeWithRetry(cache, u, attempt) {
  const ctrl = new AbortController();
  let timer;
  function touch() {
    clearTimeout(timer);
    timer = setTimeout(() => ctrl.abort(), PRECACHE_IDLE_MS);
  }
  touch();
  return fetch(new Request(u, { cache: 'reload', signal: ctrl.signal }))
    .then((resp) => {
      if (!resp || !resp.ok) throw new Error('[SW] не скачан ' + u);
      touch();
      const reader = resp.clone().body.getReader();
      const watch = () => reader.read().then((part) => {
        if (part.done) return;
        touch();
        precacheStat.bytes += part.value.length;
        return watch();
      });
      return watch().then(() => cache.put(u, resp));
    })
    .then(() => { clearTimeout(timer); precacheStat.fetched++; })
    .catch((err) => {
      clearTimeout(timer);
      if (attempt >= PRECACHE_RETRY_MS.length) throw err;
      return new Promise((resolve) => setTimeout(resolve, PRECACHE_RETRY_MS[attempt]))
        .then(() => storeWithRetry(cache, u, attempt + 1));
    });
}

// Докачка: имя кеша меняется с каждой версией, поэтому файл из прерванной
// установки той же версии брать можно. Сбой обязательного файла останавливает
// очередь, уже скачанное остаётся до следующей попытки.
function precacheAll(cache, olds) {
  const total = FILES_TO_CACHE.length;
  const skipped = [];
  let next = 0, done = 0, percent = -1, failed = null;
  function report() {
    const p = Math.floor(done * 100 / total);
    if (p === percent) return;
    percent = p;
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      list.forEach((client) => client.postMessage({ type: 'PRECACHE_PROGRESS', percent: p }));
    });
  }
  function worker() {
    if (failed || next >= total) return Promise.resolve();
    const u = FILES_TO_CACHE[next++];
    return cache.match(u)
      .then((hit) => hit || reuseFromOld(cache, olds, u, 0).then((ok) => {
        if (ok) { precacheStat.reused++; return; }
        return storeWithRetry(cache, u, 0);
      }))
      .catch((err) => { if (OPTIONAL_RE.test(u)) skipped.push(u); else failed = err; })
      .then(() => { done++; report(); return worker(); });
  }
  const workers = [];
  for (let i = 0; i < PRECACHE_PARALLEL; i++) workers.push(worker());
  return Promise.all(workers).then(() => {
    if (failed) throw failed;
    // Необязательные файлы из обрыва связи — ещё одна попытка, когда очередь прошла
    return Promise.all(skipped.map((u) =>
      storeWithRetry(cache, u, PRECACHE_RETRY_MS.length).catch(() => null)));
  }).then(() => {
    console.log('[SW] Прекеш: из прежнего кеша ' + precacheStat.reused + ', из сети ' +
      precacheStat.fetched + ' (' + precacheStat.bytes + ' байт)');
    return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      list.forEach((client) => client.postMessage({
        type: 'PRECACHE_DONE', cache: CACHE_NAME, total: total,
        reused: precacheStat.reused, fetched: precacheStat.fetched, bytes: precacheStat.bytes
      }));
    }).catch(() => null);
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Кешируем файлы...');
      // {cache:'reload'} обходит HTTP-кеш браузера: при бампе CACHE_NAME
      // в кеш SW попадают РЕАЛЬНО свежие файлы. Иначе addAll берёт
      // устаревшие копии из disk-cache и клиент не получает новый код
      // после релиза. AUD-2 (W4): код обязателен — недокачанный файл срывает
      // установку, прежний SW и его полный кеш остаются. Картинки и темы
      // костей необязательны — их сбой установку не срывает.
      return openOldCaches().then((olds) => precacheAll(cache, olds));
    })
  );
  // НЕ вызываем skipWaiting() — ждём команды от пользователя через модалку
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          // AUD-2 (W7): только свои кеши — на origin живут и другие PWA
          if (key !== CACHE_NAME && key.indexOf('dnd-sheet-') === 0) {
            console.log('[SW] Удаляем старый кеш:', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Получаем команду "Установить" от пользователя
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// SHARE-2: share_target из manifest — файл из «Поделиться» (Telegram и др.)
// кладём в отдельный кеш и открываем приложение с ?share=1; забирает app-io.js.
const SHARE_CACHE = 'dnd-share-inbox';
function receiveSharedFile(request) {
  return request.formData().then((form) => {
    const file = form.get('file');
    if (!file || typeof file.text !== 'function') return null;
    if (file.size > 10 * 1024 * 1024) return null; // как IMPORT_MAX_BYTES в app-io.js
    return file.text().then((text) => caches.open(SHARE_CACHE).then((cache) =>
      cache.put('./share-inbox', new Response(text, { headers: { 'Content-Type': 'application/json' } }))));
  }).catch(() => null).then(() => Response.redirect('./index.html?share=1', 303));
}

self.addEventListener('fetch', (event) => {
  const url = event.request.url;
  if (!url.startsWith('http://') && !url.startsWith('https://')) return;
  if (/^https:\/\/([a-z0-9-]+\.)*(googleapis\.com|google\.com)\//.test(url)) return;
  if (event.request.method === 'POST' && new URL(url).pathname.endsWith('/share-target')) {
    event.respondWith(receiveSharedFile(event.request));
    return;
  }
  // ХБП-11: каталог пакетов — всегда из сети, не из кеша (иначе застынет до следующего релиза).
  if (new URL(url).pathname.indexOf('/packs/') >= 0) return;

  event.respondWith(
    // ignoreSearch: запросы идут с ?v=vN-токенами (index.html), а ключи прекеша —
    // без query. Без этого версионные запросы мимо прекеша → офлайн-cold-start
    // отдавал бы index.html вместо JS/CSS. Свежесть обеспечивает бамп CACHE_NAME
    // (activate чистит старый кеш, install прекеширует свежие копии cache:'reload').
    caches.match(event.request, { ignoreSearch: true }).then((response) => {
      if (response) return response;
      return fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseClone = networkResponse.clone();
          event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone)).catch(() => {}));
        }
        return networkResponse;
      }).catch(() => {
        // AUD-2 (W3): index.html — только для навигации, не вместо JS/картинок
        if (event.request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
