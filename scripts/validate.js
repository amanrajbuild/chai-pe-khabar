// Checks data/stories.js against the schema in REFRESH.md.
// Run from the repo root:  node scripts/validate.js
// Exit code 1 means do not publish.
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const file = path.join(__dirname, '..', 'data', 'stories.js');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(file, 'utf8') + '\nthis.EDITION=EDITION;this.U=U;this.STORIES=STORIES;this.DIGEST=DIGEST;this.CONCEPT=(typeof CONCEPT!=="undefined"?CONCEPT:null);', ctx);
const { EDITION, U, STORIES, DIGEST, CONCEPT } = ctx;

const CATS = ['india', 'rajneeti', 'duniya', 'paisa', 'tech', 'khel'];
const PART_TYPES = {
  bars: ['items'], meter: ['total', 'segs', 'th'], diverge: ['left', 'right', 'items'],
  facts: ['items'], timeline: ['items'], ring: ['p', 'label', 'text'],
  toggles: ['items'], pizza: [], strait: [],
  seats: ['total', 'have', 'need', 'l'], gauge: ['min', 'max', 'from', 'to', 'label'], units: ['icon', 'groups'], stamp: ['k', 'big'], race: ['items', 'max', 'finish'],
  split: ['a', 'b'], sides: ['items'], steps: ['items'], score: ['boards'], river: ['node', 'src', 'a', 'b'], states: ['items'], lock: ['big', 't']
};
const errs = [], warns = [];
const err = (m) => errs.push(m);
const warn = (m) => warns.push(m);

if (!EDITION || !EDITION.stamp) err('EDITION.stamp missing');
if (!EDITION || !/^\d{4}-\d{2}-\d{2}$/.test(EDITION.date || '')) err('EDITION.date missing (use YYYY-MM-DD)');
if (!Array.isArray(STORIES) || !STORIES.length) err('STORIES empty');

const ids = new Set();
const urlValues = new Set(Object.values(U || {}));
(STORIES || []).forEach((s, i) => {
  const w = `story[${i}] ${s.id || '?'}`;
  ['id', 'cat', 'day', 'h', 'parts', 'src'].forEach((k) => { if (!s[k]) err(`${w}: missing ${k}`); });
  if (ids.has(s.id)) err(`${w}: duplicate id`);
  ids.add(s.id);
  if (!CATS.includes(s.cat)) err(`${w}: bad cat "${s.cat}"`);
  if (!/^[a-z0-9-]+$/.test(s.id || '')) err(`${w}: id must be lowercase letters, digits, hyphens`);
  (s.parts || []).forEach((p, j) => {
    if (typeof p === 'string') return;
    const need = PART_TYPES[p.type];
    if (!need) return err(`${w}: part ${j} unknown type "${p.type}"`);
    need.forEach((k) => { if (p[k] === undefined) err(`${w}: part ${j} (${p.type}) missing ${k}`); });
    if (p.type === 'timeline') (p.items || []).forEach((t) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(t.d) || (t.to && !/^\d{4}-\d{2}-\d{2}$/.test(t.to))) err(`${w}: timeline date must be YYYY-MM-DD`);
    });
    if (p.type === 'meter') {
      const sum = (p.segs || []).reduce((a, x) => a + x.v, 0);
      if (sum > p.total) err(`${w}: meter segments (${sum}) exceed total (${p.total})`);
    }
  });
  (s.src || []).forEach((x) => {
    if (!Array.isArray(x) || x.length !== 2 || !/^https:\/\//.test(x[1] || '')) err(`${w}: src entry must be [label, https url]`);
  });
  (s.parts || []).forEach((p, j) => { if (typeof p === 'string' && (p.split('**').length - 1) % 2) err(`${w}: part ${j} has an unclosed ** highlight`); });
  if (s.parts && !s.parts.some((p) => typeof p === 'string' && p.includes('**'))) warn(`${w}: no **highlights** (bold 1-2 key facts per paragraph)`);
  if (s.src && s.src.length === 1) warn(`${w}: single source (page will show the "Ek hi source" tag, hedge the text)`);
  if (s.cat === 'rajneeti') {
    if (!(s.src || []).length || s.src.length < 2) warn(`${w}: politics story with fewer than 2 sources`);
  }
  (s.parts || []).forEach((p, j) => { if (p && p.type === 'sides' && (!Array.isArray(p.items) || p.items.length < 2 || p.items.some((x) => !x.who || !x.t))) err(`${w}: part ${j} (sides) needs 2+ items with who and t`); });
  // tu/tera register is not allowed anywhere in reader-facing text
  const text = JSON.stringify([s.h, s.parts, s.gist, s.jargon, s.note]);
  if (/\b(tu|tera|teri|tujhe|tujhse|tumhara)\b/i.test(text)) err(`${w}: uses tu/tera register, use aap/tum`);
});

CATS.forEach((c) => {
  const n = (STORIES || []).filter((s) => s.cat === c).length;
  if (n === 0) err(`category ${c} has no stories`);
  else if (n < 5) warn(`category ${c} has only ${n} stories (aim for 5 to 10 if well sourced; never pad)`);
});
(DIGEST || []).forEach((d, i) => {
  if (!ids.has(d[0])) err(`DIGEST[${i}] points to unknown story "${d[0]}"`);
});
if ((DIGEST || []).length !== 5) warn(`DIGEST has ${(DIGEST || []).length} entries (expected 5)`);

// Chai Ke Baad (optional but expected daily)
const KINDS = ['mind', 'science', 'philosophy', 'spiritual', 'money', 'society'];
if (!CONCEPT) warn('no CONCEPT (Chai Ke Baad) in this edition');
else {
  const w = 'CONCEPT';
  ['name', 'kind', 'one', 'story', 'gist', 'chat', 'src'].forEach((k) => { if (!CONCEPT[k]) err(`${w}: missing ${k}`); });
  if (!KINDS.includes(CONCEPT.kind)) err(`${w}: bad kind "${CONCEPT.kind}" (use ${KINDS.join(', ')})`);
  ['story', 'gist', 'chat', 'src'].forEach((k) => { if (CONCEPT[k] && (!Array.isArray(CONCEPT[k]) || !CONCEPT[k].length)) err(`${w}: ${k} must be a non-empty array`); });
  (CONCEPT.chat || []).forEach((c, i) => { if (!Array.isArray(c) || c.length !== 2) err(`${w}: chat[${i}] must be [who, line]`); });
  (CONCEPT.src || []).forEach((x) => { if (!Array.isArray(x) || x.length !== 2 || !/^https:\/\//.test(x[1] || '')) err(`${w}: src entry must be [label, https url]`); });
  if (CONCEPT.fact && (!CONCEPT.fact.big || !CONCEPT.fact.t)) err(`${w}: fact needs big and t`);
  if (CONCEPT.next && (!CONCEPT.next.name || !KINDS.includes(CONCEPT.next.kind))) err(`${w}: next needs name and a valid kind`);
  const ct = JSON.stringify([CONCEPT.one, CONCEPT.story, CONCEPT.gist, CONCEPT.fact, CONCEPT.chat]);
  if (/\b(tu|tera|teri|tujhe|tujhse|tumhara)\b/i.test(ct)) err(`${w}: uses tu/tera register, use aap/tum`);
  if ((ct.split('**').length - 1) % 2) err(`${w}: unclosed ** highlight`);
}

warns.forEach((m) => console.log('warn:', m));
errs.forEach((m) => console.log('ERROR:', m));
console.log(`${STORIES.length} stories checked, ${errs.length} errors, ${warns.length} warnings`);
process.exit(errs.length ? 1 : 0);
