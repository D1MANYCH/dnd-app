// ============================================================
// sw.js — Service Worker для офлайн-работы D&D Sheet
// ============================================================

const CACHE_NAME = 'dnd-sheet-v680';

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
  './assets/dice-sounds/hits.wav',
  './assets/dice/bone.webp',
  './assets/dice/bronze.webp',
  './assets/dice/coin-1.webp',
  './assets/dice/coin-1b.webp',
  './assets/dice/coin-1c.webp',
  './assets/dice/coin-2.webp',
  './assets/dice/coin-2b.webp',
  './assets/dice/coin-2c.webp',
  './assets/dice/coin-spin.webp',
  './assets/dice/coin.webp',
  './assets/dice/obsidian.webp',
  './assets/dice/rock-d.webp',
  './assets/dice/rock-l.webp',
  './assets/dice/rock.webp',
  './assets/dice/smooth.webp',
  './assets/dice/steel.webp',
  './assets/dice/wooden.webp',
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
  // AUD-2 (W5): выбираемые темы костей (без выбора — steel, в «Готике» rock-d / rock-l)
  './vendor/dice-box/assets/themes/steel/default.json',
  './vendor/dice-box/assets/themes/steel/diffuse.webp',
  './vendor/dice-box/assets/themes/steel/normal.webp',
  './vendor/dice-box/assets/themes/steel/specular.webp',
  './vendor/dice-box/assets/themes/steel/theme.config.json',
  './vendor/dice-box/assets/themes/rock-d/smoothDice.json',
  './vendor/dice-box/assets/themes/rock-d/diffuse.webp',
  './vendor/dice-box/assets/themes/rock-d/normal.webp',
  './vendor/dice-box/assets/themes/rock-d/specular.webp',
  './vendor/dice-box/assets/themes/rock-d/theme.config.json',
  './vendor/dice-box/assets/themes/rock-l/smoothDice.json',
  './vendor/dice-box/assets/themes/rock-l/diffuse.webp',
  './vendor/dice-box/assets/themes/rock-l/normal.webp',
  './vendor/dice-box/assets/themes/rock-l/specular.webp',
  './vendor/dice-box/assets/themes/rock-l/theme.config.json',
  './vendor/dice-box/assets/themes/bone/smoothDice.json',
  './vendor/dice-box/assets/themes/bone/diffuse.webp',
  './vendor/dice-box/assets/themes/bone/normal.webp',
  './vendor/dice-box/assets/themes/bone/specular.webp',
  './vendor/dice-box/assets/themes/bone/theme.config.json',
  './vendor/dice-box/assets/themes/obsidian/smoothDice.json',
  './vendor/dice-box/assets/themes/obsidian/diffuse.webp',
  './vendor/dice-box/assets/themes/obsidian/normal.webp',
  './vendor/dice-box/assets/themes/obsidian/specular.webp',
  './vendor/dice-box/assets/themes/obsidian/theme.config.json',
  './vendor/dice-box/assets/themes/bronze/smoothDice.json',
  './vendor/dice-box/assets/themes/bronze/diffuse.webp',
  './vendor/dice-box/assets/themes/bronze/normal.webp',
  './vendor/dice-box/assets/themes/bronze/specular.webp',
  './vendor/dice-box/assets/themes/bronze/theme.config.json'
];

// Хэши файлов прекеша — пишет tools/file-hashes.js (через /bump), руками не править.
const FILE_HASHES = {
  './': '4917419165412044c27a',
  './index.html': '4917419165412044c27a',
  './style.css': '23cec76b5a8af4cf7e48',
  './app-log.js': '54f5eed79eb54ac7de54',
  './icons.js': 'ffbdf931461e2a4067cd',
  './bg-space.js': '8f5ddcbae1e763435ff8',
  './dice-arena-bg.js': '8c311fce0b0af8d5ef13',
  './version.js': 'b3a35381530a2366ca3b',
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
  './app-core.js': 'a70483ef33d160384254',
  './app-io.js': '9992d72bb0f05df42f13',
  './app-backup.js': '51e74a0bafbef1e7e265',
  './app-sync.js': '86569d3326d36c4f2061',
  './app-combat.js': '0380c10777d1c199477c',
  './app-conditions.js': '2585ab759ce6afbed51a',
  './app-cast-effects.js': '1431df4b5df9a39f9f04',
  './app-proficiencies.js': 'd29f50961bb3c41a8fc5',
  './app-hp.js': '4c80cc61ad094cf9dd96',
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
  './assets/dice-sounds/hits.wav': '814d490cd4536d6b4369',
  './assets/dice/bone.webp': '7c5e3e6855e97cfd99a6',
  './assets/dice/bronze.webp': '0b13143a8b28a8efa530',
  './assets/dice/coin-1.webp': '9a4ad04dc8881f6264b2',
  './assets/dice/coin-1b.webp': 'c83e76c725a88e9094e6',
  './assets/dice/coin-1c.webp': '8f03da869fb077c1023e',
  './assets/dice/coin-2.webp': '9ac36b09a6bd47339c30',
  './assets/dice/coin-2b.webp': 'e713a3c6e8555ebd3a59',
  './assets/dice/coin-2c.webp': '48f86324e1b5e2b0163b',
  './assets/dice/coin-spin.webp': '910241b04b7cc46cc54e',
  './assets/dice/coin.webp': 'c765e633ce0873dd302e',
  './assets/dice/obsidian.webp': 'd075b92ecac2370e8417',
  './assets/dice/rock-d.webp': '9a6badc515fef4a04d10',
  './assets/dice/rock-l.webp': '79d0f50dad47141f5fee',
  './assets/dice/rock.webp': '2b97e88d20c445d50d43',
  './assets/dice/smooth.webp': '41f0ddce573acddc8976',
  './assets/dice/steel.webp': '9e8a530f3c72270dfd3d',
  './assets/dice/wooden.webp': 'dc30b5e0536283df6479',
  './app-inventory.js': '7487b10d215983412121',
  './magic-items.js': 'e300e84c82746e4356dd',
  './gear-catalog.js': 'bbfe37396d69eb804c6a',
  './crafting-data.js': 'c4e19b560edc86ad1a20',
  './crafting-rules.js': '7b7806effe84506f91f0',
  './app-craft.js': '77a30ec5933dfc5e31d7',
  './app-craft.css': '53948de4031e9baa5cdb',
  './app-craft-env.js': '923203530751cc017a31',
  './app-party.js': 'dee764650792728e4923',
  './monsters-srd.js': 'b8abf656f043b05c1413',
  './npc-srd.js': 'a37a24e4b38892ea9e86',
  './beast-forms.js': '5faf66aae2eb4581a3f8',
  './app-dice.js': '7776da99809602d5ac37',
  './app-settings.js': 'dd70b0c189299fc8ded2',
  './app-ui.js': '1ecc70cb3b04ce6a5244',
  './app-home.js': 'd51f92601ecbe9b36934',
  './app-asi.js': '70f5cd193da1133f746f',
  './app-creator.js': 'b2abc69770c3d8914241',
  './app-progress.js': '4bd53c0b422a184dc793',
  './app-desktop.js': 'ba2a31dbc02c964139b8',
  './history-stack.js': '8f228e63d60acc30ab64',
  './app-help.js': 'f22f653b67b6a3881121',
  './app-wiki.js': '5a682d81e72ba002b596',
  './app-sheet2.js': 'bafaa2eb171e818a64a2',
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
  './vendor/dice-box/dice-box.es.js': '526c6759405b263a7822',
  './vendor/dice-box/world.onscreen.js': 'dc4ecce568087fda812d',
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
  './vendor/dice-box/assets/themes/steel/diffuse.webp': '0635d0ec15f0e343e6e8',
  './vendor/dice-box/assets/themes/steel/normal.webp': '622fb71e765748c5f10b',
  './vendor/dice-box/assets/themes/steel/specular.webp': 'e25629c5c473d637897b',
  './vendor/dice-box/assets/themes/steel/theme.config.json': '76ae9371ecd405ec772f',
  './vendor/dice-box/assets/themes/rock-d/smoothDice.json': '09137cad0f4fc2a6e4ce',
  './vendor/dice-box/assets/themes/rock-d/diffuse.webp': '026d996e325de8c21466',
  './vendor/dice-box/assets/themes/rock-d/normal.webp': '19cf390a3e60a26cf0a0',
  './vendor/dice-box/assets/themes/rock-d/specular.webp': '20a6a5ac666eb44ced3e',
  './vendor/dice-box/assets/themes/rock-d/theme.config.json': '707564f6e805465b3b57',
  './vendor/dice-box/assets/themes/rock-l/smoothDice.json': '09137cad0f4fc2a6e4ce',
  './vendor/dice-box/assets/themes/rock-l/diffuse.webp': '8d762b604b0b8ce4b995',
  './vendor/dice-box/assets/themes/rock-l/normal.webp': '66c486cbfb918b64e455',
  './vendor/dice-box/assets/themes/rock-l/specular.webp': '20a6a5ac666eb44ced3e',
  './vendor/dice-box/assets/themes/rock-l/theme.config.json': '909f2536e735655f503b',
  './vendor/dice-box/assets/themes/bone/smoothDice.json': '09137cad0f4fc2a6e4ce',
  './vendor/dice-box/assets/themes/bone/diffuse.webp': '0eeadd580ebdd96a10c8',
  './vendor/dice-box/assets/themes/bone/normal.webp': '49f6c42b13ac3950752f',
  './vendor/dice-box/assets/themes/bone/specular.webp': '816ee66302641d220099',
  './vendor/dice-box/assets/themes/bone/theme.config.json': '66f22a7992c20d765620',
  './vendor/dice-box/assets/themes/obsidian/smoothDice.json': '09137cad0f4fc2a6e4ce',
  './vendor/dice-box/assets/themes/obsidian/diffuse.webp': '7fb4bdee05a50a441f1c',
  './vendor/dice-box/assets/themes/obsidian/normal.webp': '5cc310b264f7155f66b3',
  './vendor/dice-box/assets/themes/obsidian/specular.webp': '941a6d21535583c3a787',
  './vendor/dice-box/assets/themes/obsidian/theme.config.json': '5a56e18550729223a763',
  './vendor/dice-box/assets/themes/bronze/smoothDice.json': '09137cad0f4fc2a6e4ce',
  './vendor/dice-box/assets/themes/bronze/diffuse.webp': '9d113fdfb69a8dcc9fb8',
  './vendor/dice-box/assets/themes/bronze/normal.webp': 'c8db20a78bbec6d658b9',
  './vendor/dice-box/assets/themes/bronze/specular.webp': 'b6a6000fe17da08f4f03',
  './vendor/dice-box/assets/themes/bronze/theme.config.json': '3edbb5912dfc65df5474'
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

// Картинки ремесла докачиваются по сети и в прекеш не входят: при обновлении прежние
// копии уходят в запасной кеш. Он отвечает только без сети — свежая версия важнее.
const CRAFT_PICS_CACHE = 'dnd-craft-pics';
function keepCraftPics() {
  return caches.keys().then((keys) => {
    const olds = keys.filter((k) => k !== CACHE_NAME && /^dnd-sheet-v\d+$/.test(k))
      .sort((a, b) => a.slice(11) - b.slice(11));
    if (!olds.length) return null;
    return caches.open(CRAFT_PICS_CACHE).then((keep) => olds.reduce((p, k) => p
      .then(() => caches.open(k))
      .then((old) => old.keys().then((reqs) => Promise.all(reqs
        .filter((r) => new URL(r.url).pathname.indexOf('/assets/craft/') >= 0)
        .map((r) => old.match(r).then((resp) => resp && keep.put(r, resp)))))), Promise.resolve()));
  }).catch(() => null);
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    keepCraftPics().then(() => caches.keys()).then((keyList) => {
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
    caches.match(event.request, { ignoreSearch: true, cacheName: CACHE_NAME }).then((response) => {
      if (response) return response;
      return fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseClone = networkResponse.clone();
          event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone))
            .then(() => url.indexOf('/assets/craft/') >= 0 && caches.open(CRAFT_PICS_CACHE).then((keep) => keep.delete(event.request)))
            .catch(() => {}));
        }
        return networkResponse;
      }).catch(() => {
        // AUD-2 (W3): index.html — только для навигации, не вместо JS/картинок
        if (event.request.mode === 'navigate') return caches.match('./index.html');
        if (url.indexOf('/assets/craft/') < 0) return Response.error();
        return caches.match(event.request, { ignoreSearch: true, cacheName: CRAFT_PICS_CACHE })
          .then((old) => old || Response.error());
      });
    })
  );
});
