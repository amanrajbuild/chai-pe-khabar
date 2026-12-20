// Writes today's edition into data/stories.js with Gemini (free tier, Google Search grounding).
// Run by .github/workflows/write-edition.yml. Needs GEMINI_API_KEY. Node 20+.
// The output is only a draft: it goes to an edition PR, Claude audits and fixes it, Aman merges.
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.join(__dirname, '..');
const KEY = process.env.GEMINI_API_KEY;
let MODELS = (process.env.GEMINI_WRITER_MODELS || '').split(',').map((s) => s.trim()).filter(Boolean);
const PLAN = { india: 6, rajneeti: 5, duniya: 5, paisa: 4, tech: 4, khel: 4 }; // 28 stories (Aman: 25 to 30)
const NAMES = { india: 'India (national news, not politics)', rajneeti: 'Indian politics (neutral, both sides)', duniya: 'World news', paisa: 'Business, markets and economy (India first)', tech: 'Technology and science', khel: 'Sports (cricket first, then others)' };
const VAAR = ['Ravivaar', 'Somvaar', 'Mangalvaar', 'Budhvaar', 'Guruvaar', 'Shukravaar', 'Shanivaar'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

if (!KEY) { console.error('GEMINI_API_KEY is missing'); process.exit(1); }

// Today in IST.
const now = new Date(Date.now() + 5.5 * 3600e3);
const today = now.toISOString().slice(0, 10);
const yest = new Date(now.getTime() - 864e5);
const short = (d) => d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()].slice(0, 3);
const hhmm = (() => { let h = now.getUTCHours(); const m = String(now.getUTCMinutes()).padStart(2, '0'); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return h + ':' + m + ' ' + ap; })();

// Yesterday's edition: style examples, headlines to avoid repeating, and CONCEPT.next.
const prev = {};
vm.createContext(prev);
vm.runInContext(fs.readFileSync(path.join(root, 'data/stories.js'), 'utf8') + '\nthis.E=EDITION;this.S=STORIES;this.D=DIGEST;this.C=(typeof CONCEPT!=="undefined"?CONCEPT:null);', prev);
if (prev.E.date === today && !process.env.FORCE) { console.log('Edition for ' + today + ' already exists'); process.exit(0); }
const guide = fs.readFileSync(path.join(root, 'REFRESH.md'), 'utf8');
const concepts = fs.readFileSync(path.join(root, 'CONCEPTS.md'), 'utf8');
const example = (cat) => JSON.stringify(prev.S.filter((s) => s.cat === cat)[0] || prev.S[0]);
const oldHeads = prev.S.map((s) => '- ' + s.id + ': ' + s.h).join('\n');

const SYSTEM = `You write the daily edition of Chai Pe Khabar, a Hinglish news explainer for young Indian readers.
Follow this style and schema guide exactly. Where the guide talks about Aman's PC, Kokoro or committing, ignore that part: you only write data.

${guide}`;

const dead = new Set();
async function gemini(prompt, { search = true, maxTokens = 32000 } = {}) {
  let last = '';
  for (const model of MODELS.filter((m) => !dead.has(m))) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      const body = {
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.5, maxOutputTokens: maxTokens },
      };
      if (search) body.tools = [{ google_search: {} }];
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': KEY }, body: JSON.stringify(body),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok) {
        const cand = (j.candidates || [])[0] || {};
        const text = ((cand.content || {}).parts || []).map((p) => p.text || '').join('');
        const chunks = ((cand.groundingMetadata || {}).groundingChunks || []).map((c) => c.web).filter(Boolean);
        if (text.trim()) return { text, chunks, model };
        last = model + ': empty answer (' + (cand.finishReason || 'no reason') + ')';
      } else {
        const quota = ((j.error || {}).details || []).flatMap((d) => d.violations || []).map((v) => v.quotaId + (v.quotaValue ? '=' + v.quotaValue : '')).join(', ');
        last = model + ': HTTP ' + r.status + ' ' + String((j.error || {}).message || '').slice(0, 90) + (quota ? ' [' + quota + ']' : '');
        if (r.status === 404 || r.status === 400) break; // model not offered; try the next
        if (r.status === 429 && /PerDay|limit: 0|quotaValue/.test(JSON.stringify(j.error || {}))) { console.log('  ' + last); dead.add(model); break; } // daily quota gone: next model
      }
      console.log('  ' + last);
      await new Promise((res) => setTimeout(res, r.status === 429 ? 30000 : 5000));
    }
  }
  throw new Error('Gemini failed: ' + last);
}

function parseJson(text) {
  const m = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = (m ? m[1] : text).trim();
  const start = raw.search(/[[{]/);
  return JSON.parse(raw.slice(start, Math.max(raw.lastIndexOf(']'), raw.lastIndexOf('}')) + 1));
}

// Grounding links are Google redirect URLs; resolve them to the real article URLs.
async function resolve(uri) {
  try {
    const r = await fetch(uri, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
    const loc = r.headers.get('location');
    return loc && /^https:\/\//.test(loc) ? loc : null;
  } catch { return null; }
}
async function reachable(url) {
  try {
    const r = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; ChaiPeKhabarBot/1.0)' } });
    return r.status < 400 || r.status === 401 || r.status === 403 || r.status === 429; // paywalls and bot walls still mean the page exists
  } catch { return false; }
}
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

async function checkSources(stories, chunks) {
  const real = (await Promise.all(chunks.map((c) => resolve(c.uri)))).filter(Boolean);
  const known = new Set(real.map((u) => u.split('#')[0]));
  const out = [];
  for (const s of stories) {
    const kept = [];
    for (const x of s.src || []) {
      if (!Array.isArray(x) || x.length !== 2 || !/^https:\/\//.test(x[1] || '')) continue;
      if (known.has(x[1].split('#')[0]) || (await reachable(x[1]))) { kept.push(x); continue; }
      // A wrong link to an outlet the search did read: swap in the article the search returned.
      const sub = real.find((u) => host(u) === host(x[1]));
      if (sub) kept.push([x[0], sub]);
    }
    if (!kept.length) { console.log('  dropped ' + s.id + ': no source link could be checked'); continue; }
    s.src = kept;
    out.push(s);
  }
  return out;
}

function storyPrompt(cat, n, taken) {
  return `Today is ${today} (IST). Write the "${cat}" category: ${NAMES[cat]}.

Use Google Search now to find the ${n} most important, well-sourced ${NAMES[cat]} stories reported in the last 24 to 36 hours (${short(yest)} to ${short(now)}). Open and read the actual articles. Prefer the trusted outlets in the guide, at least two outlets per story where you can.

Rules:
- Write exactly ${n} stories if there are ${n} genuinely newsworthy ones; never pad with weak news. Fewer is fine.
- Every fact must come from the article pages you list in "src". Use the real article URLs you read, not home pages.
- Do not repeat these stories from yesterday unless there is real new development; then set "update": true and say what is new:
${oldHeads}
- Do not reuse these ids: ${taken.join(', ') || '(none)'}.
- Each story must have: id, cat ("${cat}"), day (like "${short(yest)}"), h, parts (with at least one visual part, valid per the schema), gist, jargon (optional), src, tone, say, detail.
${cat === 'rajneeti' ? '- Politics: also write "talk" for every story, in the Politics style from the guide. Use "sides" visuals for claims.\n' : ''}- Hindi in "say" (and "talk") in Devanagari with English words in English letters, as the guide says. Never tu/tera.
- Do not set hero, card or talk unless told.

Style example from yesterday (match its depth and voice; do not copy its facts):
${example(cat)}

Answer with only a JSON array of story objects in a \`\`\`json block.`;
}

// Pick the newest Flash text models this key can use (Google retires old ones for new users).
async function pickModels() {
  if (MODELS.length) return;
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { headers: { 'x-goog-api-key': KEY } });
  const j = await r.json();
  const ok = (j.models || []).filter((m) => (m.supportedGenerationMethods || []).includes('generateContent')).map((m) => m.name.replace('models/', ''))
    .filter((n) => /^gemini-\d+(\.\d+)?-flash(-lite)?$/.test(n));
  const ver = (n) => parseFloat(n.split('-')[1]);
  // Full Flash first (better writing), newest first; Flash-Lite as the fallback.
  MODELS = ok.sort((a, b) => (a.includes('lite') - b.includes('lite')) || ver(b) - ver(a)).slice(0, 8);
  if (!MODELS.length) throw new Error('No Gemini Flash model available to this key');
  console.log('Models: ' + MODELS.join(', '));
}

(async () => {
  await pickModels();
  let stories = [];
  const chunks = [];
  for (const [cat, n] of Object.entries(PLAN)) {
    console.log('Writing ' + cat + '...');
    try {
      const r = await gemini(storyPrompt(cat, n, stories.map((s) => s.id)));
      const got = parseJson(r.text).filter((s) => s && typeof s === 'object');
      got.forEach((s) => { s.cat = cat; s.id = String(s.id || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, ''); delete s.hero; delete s.card; if (cat !== 'rajneeti') delete s.talk; });
      const checked = await checkSources(got.filter((s) => s.id && !stories.some((t) => t.id === s.id)), r.chunks);
      console.log('  ' + checked.length + ' stories (' + r.model + ')');
      stories = stories.concat(checked);
      chunks.push(...r.chunks);
    } catch (e) { console.log('  ' + cat + ' failed: ' + e.message); }
  }
  if (stories.length < 15) throw new Error('Only ' + stories.length + ' stories; not opening a thin edition');

  // Top 5, their two-voice scripts, and about 10 swipe cards (no search needed: only facts already written).
  console.log('Picking the Top 5...');
  const brief = stories.map((s) => ({ id: s.id, cat: s.cat, h: s.h, mood: s.mood, gist: s.gist, say: s.say, parts: s.parts.filter((p) => typeof p === 'string') }));
  const top = parseJson((await gemini(`Here are today's ${stories.length} stories (${today}):
${JSON.stringify(brief)}

1. Pick the 5 most important for the Top 5 ("DIGEST"), mixing categories (no more than 2 from one category; a big sad story can lead). Give each a short one-line Hinglish headline, under 60 characters.
2. Pick the single top story as "hero".
3. For each Top 5 story that is not rajneeti, write "talk" following the guide's two-voice rules (deaths and accidents: A alone, one line). Use only facts in that story.
4. Pick about 10 stories for swipe "cards" and write a "card" object for each, in the best-fitting style from the guide, using only facts in the story. Number them with "n" from 1.
5. Write the daily Quiz: exactly 5 questions, one for each Top 5 story, in the same order. Each is {"id": story id, "q": question in simple Hinglish, "o": [3 options], "a": index of the right option, "why": 2 to 3 Hinglish sentences explaining the answer with **bold** key facts, saying what the wrong options really were where they come from the story}. Every fact must be in that story. For deaths or disasters, ask about the rescue or response, never the death toll. Never tu/tera.

Answer with only JSON in a \`\`\`json block: {"digest":[["id","cat","one-line headline"], x5], "hero":"id", "talk":{"id":[...]}, "cards":{"id":{...}}, "quiz":[{...} x5]}`, { search: false })).text);
  const byId = Object.fromEntries(stories.map((s) => [s.id, s]));
  const DIGEST = (top.digest || []).filter((d) => byId[d[0]]).slice(0, 5).map((d) => [d[0], byId[d[0]].cat, String(d[2] || byId[d[0]].h)]);
  if (DIGEST.length !== 5) throw new Error('Top 5 pick failed (' + DIGEST.length + ')');
  if (byId[top.hero]) byId[top.hero].hero = true; else byId[DIGEST[0][0]].hero = true;
  for (const [id, t] of Object.entries(top.talk || {})) if (byId[id] && Array.isArray(t) && byId[id].cat !== 'rajneeti') byId[id].talk = t;
  for (const [id, c] of Object.entries(top.cards || {})) if (byId[id] && c && typeof c === 'object') byId[id].card = c;
  // Hero first, then the rest of the Top 5, then the others by category order.
  const order = Object.keys(PLAN);
  const rank = (s) => (s.hero ? -2 : DIGEST.some((d) => d[0] === s.id) ? -1 : order.indexOf(s.cat));
  stories.sort((a, b) => rank(a) - rank(b));

  // Chai Ke Baad: yesterday's promised concept, else the first unused one.
  console.log('Writing Chai Ke Baad...');
  let CONCEPT = null;
  try {
    const want = prev.C && prev.C.next ? prev.C.next : null;
    const r = await gemini(`Today is ${today}. Write today's Chai Ke Baad CONCEPT following the guide's "Chai Ke Baad" section and schema.
${want ? `Yesterday promised: "${want.name}" (${want.kind}). Use it.` : 'Pick per the guide from the list below.'}
Also set "next" for tomorrow: the first concept in the list with an empty "Used on" that is not today's concept and not the same kind as today's.
Search for and cite at least one free source page you actually read for the "fact".

${concepts}

Answer with only the CONCEPT JSON object in a \`\`\`json block.`, { maxTokens: 8000 });
    CONCEPT = parseJson(r.text);
    const ok = await checkSources([{ id: 'concept', src: CONCEPT.src }], r.chunks);
    if (!ok.length) throw new Error('no checkable source');
    CONCEPT.src = ok[0].src;
  } catch (e) { console.log('  Chai Ke Baad skipped: ' + e.message); CONCEPT = null; }

  const EDITION = {
    date: today, updated: hhmm,
    stamp: `${VAAR[now.getUTCDay()]}, ${now.getUTCDate()} ${MONTHS[now.getUTCMonth()]} ${now.getUTCFullYear()} · update subah ${hhmm} (IST)`,
    note: `${stories.length} khabrein, paanch highlights; ${yest.getUTCDate()} ${MONTHS[yest.getUTCMonth()]} ki reports se. Gemini ne likha, Claude ne jaancha.`,
  };
  const js = '// Chai Pe Khabar: daily edition (rewritten every refresh)\n' +
    '// Draft written by the Gemini writer (scripts/write-edition.js); audited by Claude before merge.\n' +
    'var EDITION = ' + JSON.stringify(EDITION) + ';\nvar U = {};\nvar STORIES = [\n\n' +
    stories.map((s) => JSON.stringify(s)).join(',\n\n') + '\n];\n\nvar DIGEST = ' + JSON.stringify(DIGEST, null, 1) + ';\n' +
    (CONCEPT ? '\nvar CONCEPT = ' + JSON.stringify(CONCEPT, null, 1) + ';\n' : '');
  fs.writeFileSync(path.join(root, 'data/stories.js'), js);

  // The Quiz is a standing rule (Aman, 20 Dec): every edition gets 5 questions in data/quiz.js.
  const quiz = (Array.isArray(top.quiz) ? top.quiz : []).filter((x) => x && byId[x.id] && x.q && Array.isArray(x.o) && x.o.length === 3 && Number.isInteger(x.a) && x.a >= 0 && x.a < 3 && x.why)
    .map((x) => ({ id: x.id, q: String(x.q), o: x.o.map(String), a: x.a, why: String(x.why) }));
  if (quiz.length !== 5) console.log('::warning::Quiz has ' + quiz.length + ' valid questions (needs 5); Claude must fix it in the audit');
  if (quiz.length) {
    const qf = path.join(root, 'data/quiz.js');
    let qs = fs.readFileSync(qf, 'utf8');
    if (!qs.includes("'" + today + "'")) {
      const at = qs.indexOf('window.QUIZ = {') + 'window.QUIZ = {\n'.length;
      qs = qs.slice(0, at) + '  ' + JSON.stringify(today).replace(/"/g, "'") + ': ' + JSON.stringify(quiz, null, 2).replace(/\n/g, '\n  ') + ',\n' + qs.slice(at);
      fs.writeFileSync(qf, qs);
    }
  }

  // Mark the concept as used in CONCEPTS.md.
  if (CONCEPT && CONCEPT.name) {
    const lines = concepts.split('\n');
    const i = lines.findIndex((l) => l.startsWith('|') && l.split('|')[2] && l.split('|')[2].trim().toLowerCase() === CONCEPT.name.trim().toLowerCase());
    if (i >= 0) { const cells = lines[i].split('|'); if (!cells[cells.length - 2].trim()) { cells[cells.length - 2] = ' ' + today + ' '; lines[i] = cells.join('|'); fs.writeFileSync(path.join(root, 'CONCEPTS.md'), lines.join('\n')); } }
  }
  console.log('Wrote ' + stories.length + ' stories for ' + today);
})().catch((e) => { console.error(e.message); process.exit(1); });
