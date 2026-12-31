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
const CAST = ['A', 'B', 'Papa', 'Chachi', 'Pihu'], familyChats = [];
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
      paper: ['lede'], mappin: ['place', 'facts'], ticket: ['event', 'from', 'start'], note: ['title', 'items'], faceoff: ['a', 'b'], tracker: ['order', 'steps'],
      episodes: ['eps'], sides: ['sides'], casefile: ['court', 'rows'], sure: ['yes'], domino: ['steps'], aboutme: ['ask', 'opts'], guessfirst: ['q', 'a', 'max'], mithai: ['groups'] };
    const need = CARD[s.card.style];
    if (!need) warn(`${w}: card style "${s.card.style}" unknown (shows as "number")`);
    else need.forEach((k) => { if (s.card[k] === undefined) err(`${w}: card (${s.card.style}) missing ${k}`); });
    if (s.card.style === 'ticket' && !/^\d{4}-\d{2}-\d{2}$/.test(s.card.start || '')) err(`${w}: ticket card start must be YYYY-MM-DD`);
    const c = s.card, list = (k, min) => { if (c[k] !== undefined && (!Array.isArray(c[k]) || c[k].length < min)) err(`${w}: card (${c.style}) ${k} needs a list of ${min} or more`); };
    if (c.style === 'episodes') list('eps', 2);
    if (c.style === 'sides') { list('sides', 2); if (Array.isArray(c.sides) && c.sides.some((x) => !x || !x.who || !x.t)) err(`${w}: card (sides) each side needs who and t`); }
    if (c.style === 'casefile') list('rows', 2);
    if (c.style === 'sure') ['yes', 'claim', 'unknown'].forEach((k) => list(k, 0));
    if (c.style === 'domino') list('steps', 3);
    if (c.style === 'aboutme') { list('opts', 2); if (Array.isArray(c.opts) && c.opts.some((x) => !x || !x.l || !(x.t || Array.isArray(x.rows)))) err(`${w}: card (aboutme) each option needs l and rows or t`); }
    if (c.style === 'guessfirst' && !(Number.isFinite(c.a) && Number.isFinite(c.max) && c.a >= 0 && c.a <= c.max)) err(`${w}: card (guessfirst) a and max must be numbers, with a between 0 and max`);
    if (c.style === 'mithai') { list('groups', 1); if (Array.isArray(c.groups) && (c.groups.some((x) => !Array.isArray(x) || !Number.isInteger(x[1]) || x[1] < 1) || c.groups.reduce((n, x) => n + x[1], 0) > 20)) err(`${w}: card (mithai) groups need whole counts, 20 sweets at most`); }
    if (['mithai', 'guessfirst'].includes(c.style) && (s.mood === 'serious' || s.cat === 'rajneeti')) err(`${w}: card style ${c.style} is not for serious or politics stories`);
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
  const talk = Array.isArray(s.talk) ? s.talk : [];
  const words = (f) => talk.filter(f).reduce((n, t) => n + String(t[2]).split(/\s+/).filter(Boolean).length, 0);
  const share = Math.round(100 * words((t) => t[0] !== 'A') / (words(() => true) || 1));
  if (talk.some((t) => t[0] !== 'A') && share < 25) warn(`${w}: voice: Guddu or the family says only ${share}% of the talk (aim for about a third)`);
  // The cast (Aman, 23 Dec): Didi, Guddu, Papa, Chachi, Pihu, and nobody else.
  const bad = talk.filter((t) => !Array.isArray(t) || t.length !== 3 || !CAST.includes(t[0]) || !String(t[2] || '').trim());
  if (bad.length) err(`${w}: talk needs [speaker, style, text] with a speaker from ${CAST.join(', ')}`);
  const who = new Set(talk.map((t) => t[0]));
  if (['Papa', 'Chachi', 'Pihu'].some((k) => who.has(k)) && (s.cat === 'rajneeti' || s.mood === 'serious' || s.tone === 'serious')) err(`${w}: Papa, Chachi and Pihu never speak in politics or serious stories`);
  if (who.size > 2) familyChats.push(s.id);
  (s.parts || []).forEach((p, j) => {
    if (p && p.type === 'facts' && (p.items || []).some((it) => !it || it.u == null)) err(`${w}: part ${j} facts items need their label in "u" (it shows as "undefined" on the page)`);
  });
  // Every story opens to a full article (Aman, 10 and 24 Dec), not a second summary.
  if (!s.detail) warn(`${w}: article: no full article (detail), so the card has no "Read full article" button`);
  else {
    const secs = Array.isArray(s.detail.secs) ? s.detail.secs : [];
    const n = secs.map((x) => String((x || [])[1] || '')).join(' ').split(/\s+/).filter(Boolean).length;
    if (!s.detail.h || !s.detail.dek || !Array.isArray(s.detail.glance) || !secs.length || secs.some((x) => !Array.isArray(x) || x.length !== 2)) err(`${w}: article: detail needs h, dek, glance [] and secs [[heading, text], ...]`);
    else if (n < 250) warn(`${w}: article: only ${n} words (aim for 300 to 500 where the sources allow; never pad)`);
  }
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
if (familyChats.length > 1) warn(`${familyChats.length} family chats with 3 or more speakers (${familyChats.join(', ')}): keep one a day, each needs 3 to 4 free Gemini requests`);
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
