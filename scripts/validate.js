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
  // Stories mode cards: known style and the fields REFRESH.md lists. An unknown style falls back to "number" on the site.
  if (s.card) {
    const CARD = { colour: ['big'], poster: ['big', 'lines'], number: ['big'], qa: ['qa'], chat: ['chat'], bill: ['rows', 'total'], cinema: ['stats'], deck: ['vs'], board: ['rows'], quote: ['quote', 'by'],
      paper: ['lede'], mappin: ['place', 'facts'], ticket: ['event', 'from', 'start'], note: ['title', 'items'], faceoff: ['a', 'b'], tracker: ['order', 'steps'] };
    const need = CARD[s.card.style];
    if (!need) warn(`${w}: card style "${s.card.style}" unknown (shows as "number")`);
    else need.forEach((k) => { if (s.card[k] === undefined) err(`${w}: card (${s.card.style}) missing ${k}`); });
    if (s.card.style === 'ticket' && !/^\d{4}-\d{2}-\d{2}$/.test(s.card.start || '')) err(`${w}: ticket card start must be YYYY-MM-DD`);
  }
  if (s.parts && !s.parts.some((p) => typeof p === 'string' && p.includes('**'))) warn(`${w}: no **highlights** (bold 1-2 key facts per paragraph)`);
  if (s.src && s.src.length === 1) warn(`${w}: single source (page will show the "Ek hi source" tag, hedge the text)`);
  if (s.cat === 'rajneeti') {
    if (!(s.src || []).length || s.src.length < 2) warn(`${w}: politics story with fewer than 2 sources`);
  }
  (s.parts || []).forEach((p, j) => { if (p && p.type === 'sides' && (!Array.isArray(p.items) || p.items.length < 2 || p.items.some((x) => !x.who || !x.t))) err(`${w}: part ${j} (sides) needs 2+ items with who and t`); });
  // Voice scripts (Aman, 22 Dec): names in Devanagari so they are not read with a foreign accent, and a fuller part for Guddu.
  const spoken = [s.say || ''].concat((s.talk || []).map((t) => t[2] || '')).join(' ');
  const latin = [...new Set(spoken.match(/\b(India|America|Israel|Iran|China|Russia|Ukraine|Pakistan|Bangladesh|Germany|Delhi|Mumbai|Rajkot|Karnataka|Maharashtra|Modi|Narendra|Rahul|Gandhi|Kharge|Trump|Netanyahu|Eisenkot|Putin|Gaza|Kohli|Gill|Iyer|Guddu)\b/g) || [])];
  if (latin.length) warn(`${w}: voice: write names in Devanagari in say/talk: ${latin.join(', ')}`);
  const wc = (k) => (s.talk || []).filter((t) => t[0] === k).reduce((n, t) => n + String(t[2]).split(/\s+/).filter(Boolean).length, 0);
  if (wc('B') && wc('B') / (wc('A') + wc('B')) < 0.25) warn(`${w}: voice: Guddu says only ${Math.round(100 * wc('B') / (wc('A') + wc('B')))}% of the talk (aim for about a third)`);
  // Legal safety (REFRESH.md "Legal safety"). Errors block the PR; "legal:" warnings are for the Claude audit to check by hand.
  const all = JSON.stringify([s.h, s.parts, s.gist, s.jargon, s.note, s.say, s.talk, s.detail]);
  if (/https?:\/\/|www\./i.test(JSON.stringify([s.h, s.parts, s.gist, s.jargon, s.detail]))) err(`${w}: link or image URL inside story text (rule 4: own graphics only, links live in src)`);
  (s.parts || []).forEach((p, j) => {
    if (p && p.type === 'quote' && String(p.quote || '').split(/\s+/).filter(Boolean).length > 40) warn(`${w}: legal: part ${j} quote is over 40 words (rule 2)`);
  });
  if ((s.parts || []).filter((p) => p && p.type === 'quote').length > 2) warn(`${w}: legal: more than 2 quotes (rule 2)`);
  if (/suicide|aatmahatya|aatmhatya|khudkushi|आत्महत्या|ख़ुदकुशी|खुदकुशी/i.test(all)) {
    if (/suicide|aatmahatya|khudkushi/i.test(s.h || '')) err(`${w}: "suicide" in the headline (rule 11)`);
    if (!/14416/.test(JSON.stringify(s.parts))) err(`${w}: suicide story without the Tele-MANAS 14416 line (rule 11)`);
    warn(`${w}: legal: suicide story, check no method or note details (rule 11)`);
  }
  if (/\b(rape|balatkar|balaatkar|yaun shoshan|sexual assault|pocso|naabaalig|nabalig|juvenile)\b|बलात्कार|नाबालिग/i.test(all)) warn(`${w}: legal: sexual offence or child story, check no name or identifying clue for victim or child (rule 10)`);
  if (/\b(chor|ghotalebaaz|ghotalebaz|doshi|criminal|guilty|fraudster)\b/i.test(all)) warn(`${w}: legal: words like chor/doshi/guilty; OK only for a court conviction (rule 6)`);
  if (/\b(khareed lo|kharid lo|bech do|target price|buy now|sell now)\b/i.test(all)) warn(`${w}: legal: reads like a buy/sell tip (rule 14)`);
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
