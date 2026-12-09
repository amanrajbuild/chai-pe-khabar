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
    '\nthis.out={EDITION:EDITION,STORIES:STORIES,DIGEST:DIGEST};',
  ctx
);
const { EDITION, STORIES, DIGEST } = ctx.out;
if (!/^\d{4}-\d{2}-\d{2}$/.test(EDITION.date || '')) {
  console.error('EDITION.date missing or not YYYY-MM-DD');
  process.exit(1);
}

const dir = path.join(root, 'data', 'archive');
fs.mkdirSync(dir, { recursive: true });
const body =
  "window.EDITIONS = window.EDITIONS || {};\nwindow.EDITIONS['" + EDITION.date + "'] = " +
  JSON.stringify({ EDITION, STORIES, DIGEST }) + ';\n';
fs.writeFileSync(path.join(dir, EDITION.date + '.js'), body);

const dates = fs.readdirSync(dir)
  .filter((f) => /^\d{4}-\d{2}-\d{2}\.js$/.test(f))
  .map((f) => f.slice(0, 10))
  .sort();
fs.writeFileSync(path.join(dir, 'index.js'), 'var ARCHIVE_DATES = ' + JSON.stringify(dates) + ';\n');
console.log('archived ' + EDITION.date + ' (' + STORIES.length + ' stories); dates: ' + dates.join(', '));
