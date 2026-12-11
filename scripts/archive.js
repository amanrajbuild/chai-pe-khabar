// Saves the current edition (data/stories.js) into data/archive/<date>.js and
// rebuilds data/archive/index.js (the list of dates the page's date picker shows).
// Run from the repo root after validate:  node scripts/archive.js
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.join(__dirname, '..');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(
  fs.readFileSync(path.join(root, 'data', 'stories.js'), 'utf8') +
    '\nthis.out={EDITION:EDITION,STORIES:STORIES,DIGEST:DIGEST,CONCEPT:(typeof CONCEPT!=="undefined"?CONCEPT:null)};',
  ctx
);
const { EDITION, STORIES, DIGEST, CONCEPT } = ctx.out;
if (!/^\d{4}-\d{2}-\d{2}$/.test(EDITION.date || '')) {
  console.error('EDITION.date missing or not YYYY-MM-DD');
  process.exit(1);
}

const dir = path.join(root, 'data', 'archive');
fs.mkdirSync(dir, { recursive: true });
const body =
  "window.EDITIONS = window.EDITIONS || {};\nwindow.EDITIONS['" + EDITION.date + "'] = " +
  JSON.stringify(CONCEPT ? { EDITION, STORIES, DIGEST, CONCEPT } : { EDITION, STORIES, DIGEST }) + ';\n';
fs.writeFileSync(path.join(dir, EDITION.date + '.js'), body);

const dates = fs.readdirSync(dir)
  .filter((f) => /^\d{4}-\d{2}-\d{2}\.js$/.test(f))
  .map((f) => f.slice(0, 10))
  .sort();
fs.writeFileSync(path.join(dir, 'index.js'), 'var ARCHIVE_DATES = ' + JSON.stringify(dates) + ';\n');

// Search index for every saved edition (loaded by the page only when someone searches).
const plain = (x) => String(x || '').replace(/\*\*/g, '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const index = [];
const chuskis = [];
dates.slice().reverse().forEach((d) => {
  const c = {}; c.window = c; vm.createContext(c);
  vm.runInContext(fs.readFileSync(path.join(dir, d + '.js'), 'utf8'), c);
  const ed = c.EDITIONS && c.EDITIONS[d];
  if (!ed) return;
  if (ed.CONCEPT && ed.CONCEPT.name) chuskis.push({ d, name: ed.CONCEPT.name, kind: ed.CONCEPT.kind || '', one: plain(ed.CONCEPT.one) });
  ed.STORIES.forEach((st) => {
    const body = plain([st.gist || ''].concat((st.parts || []).filter((p) => typeof p === 'string')).join(' '));
    const terms = (st.jargon || []).map((j) => j[0]).join(' ');
    index.push({ d, id: st.id, c: st.cat, h: plain(st.h), t: (body.length > 420 ? body.slice(0, 420) : body) + (terms ? ' ' + terms : '') });
  });
});
fs.writeFileSync(path.join(dir, 'search.js'), 'window.SEARCH_INDEX = ' + JSON.stringify(index) + ';\n');
// Every Gyaan Ki Chuski so far, newest first (the menu and previous/next on chai-ke-baad.html).
fs.writeFileSync(path.join(dir, 'chuskis.js'), 'window.CHUSKIS = ' + JSON.stringify(chuskis) + ';\n');
console.log('archived ' + EDITION.date + ' (' + STORIES.length + ' stories); dates: ' + dates.join(', ') + '; search index: ' + index.length + ' stories');
