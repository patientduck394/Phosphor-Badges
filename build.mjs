// Builds everything in this folder from source.mjs, the Radiivam icons (../Radiivam/radiivam.json, Unlicense) and the six hand-drawn team symbols below:
//   svg/<id>.svg   one finished badge each (gel look: Reflection Shine fill, dark outline)
//   badges.json    id, name, description, group, color, icon and the paths of every badge
//   badge-set.js   the same data for Phosphor (window.PHBG_SET), plus ids.js for the Worker
// Run: node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BADGES, GROUPS } from './source.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
// the symbols come from Radiivam (public domain, https://github.com/patientduck394/Radiivam style outline icons); the icons used here are kept in icons.json so this folder builds on its own
const full = path.join(here, '../Radiivam/radiivam.json');
const rv = JSON.parse(fs.readFileSync(fs.existsSync(full) ? full : path.join(here, 'icons.json'), 'utf8'));
// The colors are Poolside palette colors (POOLSIDE.md): the cool ones are cyan and blue, the warm ones orange, plus Sunburn (the one red-orange) and the sunny yellows.
// source.mjs gives each badge a family (cyan, blue or orange); the badge then takes one shade of that family, rotating so neighbours differ, unless it is listed in PICK.
const SHADES = {
  cyan: [['cyan', '#00d4ff'], ['chlorine', '#22d3ee'], ['lagoon', '#06b6d4'], ['ice', '#38bdf8'], ['splash', '#3ad7ff']],
  blue: [['blue', '#3b82f6'], ['highdive', '#00b3ff'], ['deeplane', '#2f80ed'], ['aqua', '#0ea5e9'], ['deepdive', '#1d4ed8']],
  orange: [['orange', '#ff9b3d'], ['lido', '#ff7f11'], ['sunburn', '#f4511e'], ['marmalade', '#fb8c00'], ['yellow', '#ffd23f'], ['mango', '#ffb03b'], ['orangeade', '#ff5a00'], ['creamsicle', '#ffa552'], ['lemon', '#ffe45c'], ['apricot', '#ff9f5a']],
};
const ALL = Object.fromEntries(Object.values(SHADES).flat());
// badges whose meaning has a color of its own
const PICK = {
  verified: 'cyan', admin: 'orange', staff: 'blue', developer: ['blue', '#1ea7fd'], supporter: ['orange', '#ffa94d'], early: ['orange', '#ff8a3d'],
  streak7: 'sunburn', firefly: 'sunburn', bughunter: 'sunburn', lifesaver: 'sunburn', charity: 'sunburn', clutch: 'sunburn', alarm: 'sunburn', kind: 'sunburn', streak100: 'orangeade', speedy: 'orangeade',
  summer: 'yellow', sunny: 'yellow', goldstar: 'yellow', mvp: 'yellow', inventor: 'lemon', sunrise: 'yellow', earlybird: 'lemon', birthday: 'yellow', newyear: 'lemon', crowned: 'yellow', champion: 'yellow', winner: 'yellow', highscore: 'lemon', legend: 'yellow', medalist: 'mango', coffee: 'marmalade', reactor: 'lemon', jokester: 'lemon', friendly: 'lemon', welcomer: 'yellow',
  foodie: 'lido', chef: 'lido', ambassador: 'lido', host: 'lido', shopper: 'lido', driver: 'lido', autumn: 'orangeade', treehugger: 'lido', gamejam: 'sunburn', pioneer: 'orangeade', hiker: 'marmalade',
  winter: 'ice', snowy: 'ice', rainy: 'deepdive', stormy: 'deeplane', umbrella: 'highdive', nightowl: 'deepdive', sleepy: 'deepdive', sailor: 'aqua', deepdiver: 'lagoon', moderator: 'chlorine', security: 'lagoon',
};
// the important badges (the Team group) keep their colors in Phosphor; every other badge is drawn gray there and hides in the "..." menu of a profile
const IMPORTANT = new Set(BADGES.filter((b) => b[5] === 'Team').map((b) => b[0]));
const taken = {};
function colorOf(id, family) {
  const p = PICK[id];
  if (Array.isArray(p)) return [p[0], p[1]];
  if (p) return [p, ALL[p]];
  const list = SHADES[family], n = taken[family] = (taken[family] || 0) + 1;
  return list[n % list.length];
}
// the hand-drawn team symbols: f = a filled shape, s = a stroked line shape, k = a mark cut into the symbol, m = a dark mark
const TEAM = {
  verified: [['f', 'M12 2l2.4 1.7 2.9-.2 1 2.7 2.4 1.7-.9 2.8.9 2.8-2.4 1.7-1 2.7-2.9-.2L12 22l-2.4-1.7-2.9.2-1-2.7-2.4-1.7.9-2.8-.9-2.8 2.4-1.7 1-2.7 2.9.2z'], ['k', 'm8.2 12.2 2.6 2.6 5-5.4']],
  admin: [['f', 'M12 2.2 4 5.3v6.2c0 5 3.4 8.6 8 10.3 4.6-1.7 8-5.3 8-10.3V5.3z'], ['k', 'M12 7.4l1.4 2.9 3.1.4-2.3 2.2.6 3.1-2.8-1.5-2.8 1.5.6-3.1-2.3-2.2 3.1-.4z']],
  staff: [['f', 'M12 2l9.4 10L12 22 2.6 12z'], ['k', 'M12 7.6l1.2 3.2 3.2 1.2-3.2 1.2L12 16.4l-1.2-3.2L7.6 12l3.2-1.2z']],
  developer: [['s', 'm8.5 7.5-4.5 4.5 4.5 4.5M15.5 7.5l4.5 4.5-4.5 4.5M13.4 5.5l-2.8 13']],
  supporter: [['f', 'M12 21.2s-7.6-4.6-9.6-9.3C1.1 8.4 3.4 5 6.7 5c2 0 3.5 1.1 5.3 3 1.8-1.9 3.3-3 5.3-3 3.3 0 5.6 3.4 4.3 6.9C19.6 16.6 12 21.2 12 21.2z']],
  early: [['f', 'M12 2c.8 5.2 4.8 9.2 10 10-5.2.8-9.2 4.8-10 10-.8-5.2-4.8-9.2-10-10 5.2-.8 9.2-4.8 10-10z']],
};
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => hex(rgb(a).map((v, i) => v * (1 - t) + rgb(b)[i] * t));
const iconPaths = (key) => [...rv[key].matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
function shapesOf(b) {
  const [id, , , icon] = b;
  if (!icon) return TEAM[id];
  return iconPaths(icon).map((d) => ['r', d]);   // r = a Radiivam line icon (thinner lines than the hand-drawn s shapes)
}
// the same drawing Phosphor makes in the browser (public/badges.js), written out as a finished SVG
function gel(m, shapes, uid) {
  const bk = mix(m, '#000000', 0.72), bx = mix(m, '#ffffff', 0.9), shine = mix(m, '#ffffff', 0.6), glow = mix(m, bx, 0.88);
  const id = 'g' + uid;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="2" x2="0" y2="22"><stop offset="0" stop-color="${shine}"/><stop offset="0.45" stop-color="${shine}"/><stop offset="0.455" stop-color="${m}"/><stop offset="1" stop-color="${glow}"/></linearGradient></defs>`;
  for (const [kind, d] of shapes) {
    if (kind === 'f') out += `<path d="${d}" fill="url(#${id})" stroke="${bk}" stroke-width="1.6" stroke-linejoin="round" paint-order="stroke fill"/>`;
    else if (kind === 's') out += `<path d="${d}" fill="none" stroke="${bk}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="url(#${id})" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    else if (kind === 'r') out += `<path d="${d}" fill="none" stroke="${bk}" stroke-width="3.9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="url(#${id})" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    else out += `<path d="${d}" fill="none" stroke="${bk}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return out + '</svg>\n';
}
fs.mkdirSync(path.join(here, 'svg'), { recursive: true });
const json = [], set = {};
BADGES.forEach((b, i) => {
  const [id, name, desc, icon, family, group] = b, shapes = shapesOf(b), [cname, m] = colorOf(id, family);
  fs.writeFileSync(path.join(here, 'svg', id + '.svg'), gel(m, shapes, i));
  json.push({ id, name, description: desc, group, important: IMPORTANT.has(id), color: m, colorName: cname, icon: icon || null, svg: 'svg/' + id + '.svg', shapes });
  set[id] = { name, desc, m, c: cname, g: group, i: IMPORTANT.has(id) ? 1 : 0, shapes };
});
fs.writeFileSync(path.join(here, 'badges.json'), JSON.stringify({ groups: GROUPS, badges: json }, null, 1) + '\n');
fs.writeFileSync(path.join(here, 'badge-set.js'), '// Phosphor badges: ' + BADGES.length + ' symbols (Unlicense / CC0). Generated by Phosphor-Badges/build.mjs, do not edit by hand.\nwindow.PHBG_SET = ' + JSON.stringify({ order: BADGES.map((b) => b[0]), groups: GROUPS, defs: set }) + ';\n');
fs.writeFileSync(path.join(here, 'ids.js'), '// The badge ids the Worker accepts. Generated by Phosphor-Badges/build.mjs.\nexport const BADGES = ' + JSON.stringify(BADGES.map((b) => b[0])) + ';\n');
const used = {}; for (const b of BADGES) if (b[3]) used[b[3]] = rv[b[3]];
fs.writeFileSync(path.join(here, 'icons.json'), JSON.stringify(used, null, 1) + '\n');
console.log(BADGES.length + ' badges built (' + GROUPS.length + ' groups)');
