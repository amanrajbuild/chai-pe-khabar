// Writes today's edition into data/stories.js with Gemini (free tier, Google Search grounding).
// Run by .github/workflows/write-edition.yml. Needs GEMINI_API_KEY. Node 20+.
// The output is only a draft: it goes to an edition PR, Claude audits and fixes it, Aman merges.
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const { spawnSync } = require('child_process');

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
// "detail" is left out: articles have their own step (writeArticles), and copying yesterday's length made them shorter every day.
const example = (cat) => JSON.stringify({ ...(prev.S.filter((s) => s.cat === cat)[0] || prev.S[0]), detail: undefined });
const oldHeads = prev.S.map((s) => '- ' + s.id + ': ' + s.h).join('\n');

const SYSTEM = `You write the daily edition of Chai Pe Khabar, a Hinglish news explainer for young Indian readers.
Follow this style and schema guide exactly. Where the guide talks about Aman's PC, Kokoro or committing, ignore that part: you only write data.

${guide}`;

// The voice cast (Aman, 23 Dec). A wrong name would fail the whole edition, so such a talk is dropped and "say" is read instead.
const CAST = ['A', 'B', 'Papa', 'Chachi', 'Pihu'];
const talkOk = (s, t) => Array.isArray(t) && t.length > 0
  && t.every((l) => Array.isArray(l) && l.length === 3 && CAST.includes(l[0]) && String(l[2] || '').trim())
  && !((s.cat === 'rajneeti' || s.mood === 'serious' || s.tone === 'serious') && t.some((l) => !['A', 'B'].includes(l[0])));
const dead = new Set();
const STARTED = Date.now();
const ARTICLES_UNTIL = STARTED + 65 * 60e3; // the job is cancelled at 100 minutes; articles must never cost the edition
const CALL_LIMIT = 6 * 60e3;
const cooling = new Map(); // overloaded model -> when to try it again
async function gemini(prompt, { search = false, maxTokens = 60000, until = Infinity } = {}) {
  // Streams the answer (long answers took over 5 minutes and plain fetch gave up: "fetch failed", 23 Dec),
  // asks for strict JSON, and checks it parses before accepting it.
  let last = '';
  // Overloads (503) lasted for hours on 26 to 30 Dec, so move on to the next full Flash model quickly instead of
  // waiting on one. Go round the full models twice before Flash-Lite, which writes noticeably worse Hinglish.
  const full = MODELS.filter((m) => !m.includes('lite'));
  for (const model of [...full, 'wait', ...full, ...MODELS.filter((m) => m.includes('lite'))]) {
    if (model === 'wait') { if (full.some((m) => !dead.has(m)) && Date.now() < until) await new Promise((res) => setTimeout(res, 60000)); cooling.clear(); continue; }
    if (dead.has(model) || cooling.get(model) > Date.now()) continue;
    for (let attempt = 1; attempt <= 2; attempt++) {
      if (Date.now() > until) throw new Error('out of time' + (last ? ' (' + last + ')' : ''));
      const body = {
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.5, maxOutputTokens: maxTokens, responseMimeType: 'application/json' },
      };
      if (search) { body.tools = [{ google_search: {} }]; delete body.generationConfig.responseMimeType; }
      let status = 0, slow = false;
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`, {
          method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': KEY }, body: JSON.stringify(body), signal: AbortSignal.timeout(CALL_LIMIT),
        });
        status = r.status;
        if (!r.ok) {
          const j = await r.json().catch(() => ({}));
          last = model + ': HTTP ' + r.status + ' ' + String((j.error || {}).message || '').slice(0, 90);
          if (r.status === 404 || r.status === 400) { console.log('  ' + last); dead.add(model); break; } // model not offered; never again this run
          if (r.status === 429 && /PerDay|limit: 0|quotaValue|exceeded your current quota/i.test(JSON.stringify(j.error || {}))) { console.log('  ' + last); dead.add(model); break; }
        } else {
          const raw = await r.text();
          let text = '', finish = '';
          for (const line of raw.split('\n')) {
            if (!line.startsWith('data:')) continue;
            try {
              const c = (JSON.parse(line.slice(5)).candidates || [])[0] || {};
              text += ((c.content || {}).parts || []).filter((p) => !p.thought).map((p) => p.text || '').join('');
              if (c.finishReason) finish = c.finishReason;
            } catch {}
          }
          if (!text.trim()) last = model + ': empty answer (' + (finish || 'no reason') + ')';
          else {
            try { parseJson(text); return { text, model }; } catch (e) { last = model + ': bad JSON (' + finish + ') ' + e.message.slice(0, 80); }
          }
        }
      } catch (e) { slow = true; last = model + ': ' + e.message + (e.cause ? ' (' + (e.cause.code || e.cause.message || '') + ')' : ''); }
      console.log('  ' + last);
      if (slow || (status === 503 && attempt === 2)) { cooling.set(model, Date.now() + 8 * 60e3); break; }
      await new Promise((res) => setTimeout(res, status === 503 ? 15000 : status === 429 ? 30000 : 5000));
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

// News comes from free outlet RSS feeds (Gemini's Google Search tool is not free on this key, 20 Dec).
// Every source link in the edition is an article URL taken from these feeds, so none can be made up.
const FEEDS = {
  india: [['The Hindu', 'https://www.thehindu.com/news/national/feeder/default.rss'], ['Times of India', 'https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms'], ['BBC News', 'https://feeds.bbci.co.uk/news/world/asia/india/rss.xml'], ['NDTV', 'https://feeds.feedburner.com/ndtvnews-india-news'], ['Hindustan Times', 'https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml']],
  rajneeti: [['The Hindu', 'https://www.thehindu.com/news/national/feeder/default.rss'], ['NDTV', 'https://feeds.feedburner.com/ndtvnews-india-news'], ['ThePrint', 'https://theprint.in/category/politics/feed/'], ['Scroll', 'https://feeds.feedburner.com/ScrollinArticles.rss'], ['Hindustan Times', 'https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml']],
  duniya: [['BBC News', 'https://feeds.bbci.co.uk/news/world/rss.xml'], ['The Hindu', 'https://www.thehindu.com/news/international/feeder/default.rss'], ['Times of India', 'https://timesofindia.indiatimes.com/rssfeeds/296589292.cms'], ['Al Jazeera', 'https://www.aljazeera.com/xml/rss/all.xml'], ['NDTV', 'https://feeds.feedburner.com/ndtvnews-world-news']],
  paisa: [['Mint', 'https://www.livemint.com/rss/markets'], ['Mint', 'https://www.livemint.com/rss/economy'], ['Business Standard', 'https://www.business-standard.com/rss/home_page_top_stories.rss'], ['The Hindu', 'https://www.thehindu.com/business/feeder/default.rss'], ['BBC News', 'https://feeds.bbci.co.uk/news/business/rss.xml']],
  tech: [['The Verge', 'https://www.theverge.com/rss/index.xml'], ['BBC News', 'https://feeds.bbci.co.uk/news/technology/rss.xml'], ['The Hindu', 'https://www.thehindu.com/sci-tech/technology/feeder/default.rss'], ['Mint', 'https://www.livemint.com/rss/technology'], ['Times of India', 'https://timesofindia.indiatimes.com/rssfeeds/66949542.cms']],
  khel: [['ESPNcricinfo', 'https://www.espncricinfo.com/rss/content/story/feeds/0.xml'], ['The Hindu', 'https://www.thehindu.com/sport/feeder/default.rss'], ['Times of India', 'https://timesofindia.indiatimes.com/rssfeeds/4719148.cms'], ['BBC Sport', 'https://feeds.bbci.co.uk/sport/rss.xml'], ['Hindustan Times', 'https://www.hindustantimes.com/feeds/rss/sports/rssfeed.xml']],
};
const UA = { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36 ChaiPeKhabar/1.0', accept: 'text/html,application/xhtml+xml,application/rss+xml,application/xml;q=0.9,*/*;q=0.8' };
const decode = (t) => String(t || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;|&#8217;/g, "'").replace(/&#8216;/g, "'").replace(/&#822[01];/g, '"').replace(/&nbsp;/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const tag = (x, t) => { const m = x.match(new RegExp('<' + t + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + t + '>', 'i')); return m ? m[1] : ''; };
async function getText(url, ms = 15000) {
  const r = await fetch(url, { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(ms) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.text();
}
async function readFeed(outlet, url) {
  try {
    const xml = await getText(url);
    const items = xml.split(/<item[\s>]/i).slice(1).map((x) => {
      const link = decode(tag(x, 'link')) || decode(tag(x, 'guid'));
      const when = Date.parse(decode(tag(x, 'pubDate')) || decode(tag(x, 'dc:date')) || '') || 0;
      return { outlet, title: decode(tag(x, 'title')), desc: decode(tag(x, 'description')).slice(0, 300), link: link.replace(/^http:/, 'https:'), when };
    });
    return items.filter((i) => i.title && /^https:\/\//.test(i.link) && (!i.when || Date.now() - i.when < 40 * 3600e3));
  } catch (e) { console.log('  feed ' + outlet + ' failed: ' + e.message); return []; }
}
async function readArticle(url, max = 2200) {
  try {
    const html = await getText(url, 12000);
    const paras = [...html.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/gi)].map((m) => decode(m[1])).filter((t) => t.length > 60);
    return paras.join(' ').slice(0, max);
  } catch { return ''; }
}
async function candidates(cat) {
  const lists = await Promise.all(FEEDS[cat].map(([o, u]) => readFeed(o, u)));
  // Take items round-robin across outlets, so no one outlet dominates; skip duplicate links.
  const seen = new Set(), out = [];
  for (let i = 0; out.length < 40 && lists.some((l) => l[i]); i++) for (const l of lists) { const it = l[i]; if (it && !seen.has(it.link)) { seen.add(it.link); out.push(it); } }
  // Full text for the first 16, the rest as headline + summary only.
  await Promise.all(out.slice(0, 16).map(async (it) => { it.text = await readArticle(it.link); }));
  return out;
}

function checkSources(stories, allowed) {
  const ok = new Map(allowed.map((c) => [c.link, c.outlet]));
  const out = [];
  for (const s of stories) {
    s.src = (s.src || []).filter((x) => Array.isArray(x) && ok.has(x[1])).map((x) => [String(x[0] || ok.get(x[1])), x[1]]);
    if (!s.src.length) { console.log('  dropped ' + s.id + ': no source from the feeds'); continue; }
    out.push(s);
  }
  return out;
}

function storyPrompt(cat, n, taken, cands) {
  const list = cands.map((c, i) => `[${i}] ${c.outlet} | ${c.title}\nURL: ${c.link}\n${c.text ? 'ARTICLE: ' + c.text : 'SUMMARY: ' + c.desc}`).join('\n\n');
  return `Today is ${today} (IST). Write the "${cat}" category: ${NAMES[cat]}.

Below are today's articles from trusted outlets (headline, URL, and article text or summary). Pick the ${n} most important, distinct news events for young Indian readers and write one story for each.

Rules:
- Write at most ${n} stories; never pad with weak or minor news. Fewer is fine.
- Use ONLY facts stated in the article text or summary below. If a detail is not there, leave it out.
- "src" must list the exact URLs from below that you used, as [outlet label, URL]. When two outlets cover the same event, cite both. No other URLs.
- Do not repeat these stories from yesterday unless there is real new development; then set "update": true and say what is new:
${oldHeads}
- Do not reuse these ids: ${taken.join(', ') || '(none)'}.
- Each story must have: id, cat ("${cat}"), day (like "${short(yest)}"), h, parts (with at least one visual part, valid per the schema), gist, jargon (optional), src, tone, say. Do not write "detail": the full article is written in a later step.
${cat === 'rajneeti' ? '- Politics: also write "talk" for every story, in the Politics style from the guide. Use "sides" visuals for claims. Only Indian politics belongs here.\n' : ''}- "say" (and "talk") MUST be written in Devanagari script (हिंदी), with only English words like Sensex, Test, AI in English letters. Roman Hinglish in "say" is wrong: the voices read it. Never tu/tera.
- Do not set hero, card or talk unless told.

Style example from yesterday (match its depth and voice; do not copy its facts):
${example(cat)}

ARTICLES:
${list}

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

// ---------- full articles ("detail") ----------
const feedItems = new Map(); // article URL -> feed item, to reuse its summary if the page will not open again
const FULL_WORDS = 250; // a normal full article; validate.js warns below this
const secWords = (d) => d.secs.map((x) => x[1]).join(' ').split(/\s+/).filter(Boolean).length;
const articleOk = (d) => !!d && typeof d === 'object' && [d.h, d.dek].every((x) => typeof x === 'string' && x.trim())
  && Array.isArray(d.glance) && d.glance.length === 3 && d.glance.every((x) => typeof x === 'string' && x.trim())
  && Array.isArray(d.secs) && d.secs.length >= 3 && d.secs.every((x) => Array.isArray(x) && x.length === 2 && x.every((y) => typeof y === 'string' && y.trim()))
  && !/https?:\/\/|www\./i.test(JSON.stringify(d));

function articlePrompt(batch, retry) {
  const list = batch.map(({ s, sources }) => `### ${s.id} (${s.cat}${s.mood ? ', mood ' + s.mood : ''})
CARD: ${JSON.stringify({ h: s.h, parts: s.parts, gist: s.gist })}
${sources.map((x) => `SOURCE ${x.label}: ${x.text}`).join('\n')}`).join('\n\n');
  return `Today is ${today} (IST). The short cards below are done. Now write the FULL ARTICLE ("detail") for each story, for a reader who tapped "Read full article" and wants the whole story, not a summary.

Rules:
- Length: 300 to 500 words across "secs" (5 to 7 sections, 50 to 90 words each) whenever the sources have enough. If the sources are short, write everything they support and stop: never pad, repeat or guess.
- Use ONLY facts in that story's SOURCE text. Go well beyond the card: background, how it unfolded, every important number, who said what, both sides, why it matters, what it means for India where a source says so. Always end with "Aage kya".
- If a SOURCE is only a line or two, write a short article. Do not fill it with general background, effects or motives that no source states.
- "Aage kya" gives only a next step or date from the sources. If there is none, say in one line that the sources gave none. No predictions.
- Check what each number measures (one party's figure or everyone's, a share or a change) before you write it.
- Roman letters only, no Devanagari. Everyday words, not shudh Hindi: court not adalat, unconstitutional not asanvaidhanik, experts not visheshagya, formal not aupcharik, pollution not pradushan, dispute not vivaad.
- Never name a victim or survivor of a sexual offence, even if a source does. An arrested person is "giraftaar", never "apradhi".
- Retell in our own simple Roman Hinglish, calm and clear, full sentences, no slang. Never copy or closely translate source sentences. At most two short exact quotes per story, each with the speaker's name.
- Follow the guide's Legal safety and Honesty rules: claims stay claims with who makes them, pending stays pending, victims and children are never identified. Politics stays neutral, with equal space for each side. Never tu/tera. No links in the text.
- Shape: {"h": plain serious headline, "dek": 1 to 2 sentences, "glance": [exactly 3 key facts with **bold** numbers], "secs": [[heading, text], ...]}. Put **double stars** around the 1 or 2 key facts in each section.
${retry ? '- Your last try was missing, too short or badly shaped. Use more of the source facts this time.\n' : ''}
STORIES:
${list}

Answer with only a JSON object in a \`\`\`json block: {"story-id": {"h": ..., "dek": ..., "glance": [...], "secs": [...]}, ...}`;
}

// A separate step, a few stories per request, each with the longer source text. A failed batch costs only those articles.
async function writeArticles(stories) {
  const jobs = await Promise.all(stories.map(async (s) => ({
    s,
    sources: await Promise.all(s.src.slice(0, 3).map(async ([label, url]) => {
      const it = feedItems.get(url) || {};
      return { label, text: (await readArticle(url, 7000)) || it.text || it.desc || '' };
    })),
  })));
  const richness = (j) => j.sources.reduce((n, x) => n + x.text.length, 0);
  const run = async (list, size, retry) => {
    const queue = [];
    for (let i = 0; i < list.length; i += size) queue.push(list.slice(i, i + size));
    const worker = async () => { for (let batch; (batch = queue.shift());) {
      try {
        const r = await gemini(articlePrompt(batch, retry), { until: ARTICLES_UNTIL });
        const got = parseJson(r.text);
        for (const { s } of batch) if (articleOk(got[s.id]) && (!s.detail || secWords(got[s.id]) > secWords(s.detail))) s.detail = got[s.id];
        console.log('  ' + batch.map(({ s }) => s.id + ' ' + (s.detail ? secWords(s.detail) : 0)).join(', ') + ' words (' + r.model + ')');
      } catch (e) { console.log('  articles failed for ' + batch.map(({ s }) => s.id).join(', ') + ': ' + e.message); }
    } };
    await Promise.all([worker(), worker()]); // two requests at a time
  };
  await run(jobs, 4, false);
  // One more try for missing articles, and for short ones whose sources had enough to say.
  await run(jobs.filter((j) => !j.s.detail || (secWords(j.s.detail) < FULL_WORDS && richness(j) > 2500)), 3, true);
  // Rule 11: a longer article may mention suicide where the card did not; validate.js then requires the helpline line.
  for (const s of stories) if (/suicide|aatmahatya|aatmhatya|khudkushi/i.test(JSON.stringify(s.detail || '')) && !/14416/.test(JSON.stringify(s.parts))) s.parts.push('Madad chahiye toh Tele-MANAS 14416 pe call karein.');
  const thin = stories.filter((s) => !s.detail || secWords(s.detail) < FULL_WORDS).map((s) => s.id + ' (' + (s.detail ? secWords(s.detail) + ' words' : 'missing') + ')');
  if (thin.length) console.log('::warning::Full article missing or short (Claude audit must fill): ' + thin.join(', '));
}

(async () => {
  await pickModels();
  let stories = [];
  for (const [cat, n] of Object.entries(PLAN)) {
    console.log('Writing ' + cat + '...');
    try {
      const cands = await candidates(cat);
      console.log('  ' + cands.length + ' feed items, ' + cands.filter((c) => c.text).length + ' with article text');
      if (cands.length < 3) throw new Error('feeds returned too little');
      const r = await gemini(storyPrompt(cat, n, stories.map((s) => s.id), cands));
      const got = parseJson(r.text).filter((s) => s && typeof s === 'object');
      got.forEach((s) => { delete s.detail; s.cat = cat;
        // "facts" items need their label in "u"; Gemini sometimes puts it in "d" or "l", which showed as "undefined" (31 Dec).
        for (const p of Array.isArray(s.parts) ? s.parts : []) if (p && p.type === 'facts' && Array.isArray(p.items)) for (const it of p.items) if (it && !it.u) { it.u = it.l || it.d || ''; if (it.u === it.d) delete it.d; delete it.l; }
        s.id = String(s.id || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, ''); delete s.hero; delete s.card; if (cat !== 'rajneeti') delete s.talk; });
      for (const c of cands) feedItems.set(c.link, c);
      const checked = checkSources(got.filter((s) => s.id && !stories.some((t) => t.id === s.id)), cands);
      console.log('  ' + checked.length + ' stories (' + r.model + ')');
      stories = stories.concat(checked);
    } catch (e) { console.log('  ' + cat + ' failed: ' + e.message); }
  }
  if (stories.length < 15) throw new Error('Only ' + stories.length + ' stories; not opening a thin edition');

  // Top 5, their conversation scripts, and about 10 swipe cards (no search needed: only facts already written).
  console.log('Picking the Top 5...');
  const brief = stories.map((s) => ({ id: s.id, cat: s.cat, h: s.h, mood: s.mood, gist: s.gist, say: s.say, parts: s.parts.filter((p) => typeof p === 'string') }));
  const top = parseJson((await gemini(`Here are today's ${stories.length} stories (${today}):
${JSON.stringify(brief)}

1. Pick the 5 most important for the Top 5 ("DIGEST"), mixing categories (no more than 2 from one category; a big sad story can lead). Give each a short one-line Hinglish headline, under 60 characters.
2. Pick the single top story as "hero".
3. For each Top 5 story that is not rajneeti, write "talk" following the guide's conversation rules: A plus one partner who suits the story (B, Papa, Chachi or Pihu), and one light story a day as the family chat. Deaths, accidents and any mood "serious" story: A alone, one line. Use only facts in that story.
4. Pick about 10 stories for swipe "cards" and write a "card" object for each, in the best-fitting style from the guide's table (24 styles), using only facts in the story and exactly the fields that style lists. Use a mix: no style more than twice, never the same style on two cards in a row, and qa only when nothing else fits. Use sides for politics with two sourced sides, casefile for courts, sure for breaking or disputed news, domino for how an event reaches the reader's pocket, mithai for real good news, and the other newer styles wherever a story fits them. Number them with "n" from 1.
5. Write the daily Quiz: exactly 5 questions, one for each Top 5 story, in the same order. Each is {"id": story id, "q": question in simple Hinglish, "o": [3 options], "a": index of the right option, "why": 2 to 3 Hinglish sentences explaining the answer with **bold** key facts, saying what the wrong options really were where they come from the story}. Every fact must be in that story. For deaths or disasters, ask about the rescue or response, never the death toll. Never tu/tera.

Answer with only JSON in a \`\`\`json block: {"digest":[["id","cat","one-line headline"], x5], "hero":"id", "talk":{"id":[...]}, "cards":{"id":{...}}, "quiz":[{...} x5]}`, {})).text);
  const byId = Object.fromEntries(stories.map((s) => [s.id, s]));
  const DIGEST = (top.digest || []).filter((d) => byId[d[0]]).slice(0, 5).map((d) => [d[0], byId[d[0]].cat, String(d[2] || byId[d[0]].h)]);
  if (DIGEST.length !== 5) throw new Error('Top 5 pick failed (' + DIGEST.length + ')');
  if (byId[top.hero]) byId[top.hero].hero = true; else byId[DIGEST[0][0]].hero = true;
  for (const [id, t] of Object.entries(top.talk || {})) if (byId[id] && byId[id].cat !== 'rajneeti') { if (talkOk(byId[id], t)) byId[id].talk = t; else console.log('  talk dropped for ' + id + ' (wrong speaker or shape); its "say" is read instead'); }
  for (const s of stories) if (s.talk && !talkOk(s, s.talk)) { delete s.talk; console.log('  politics talk dropped for ' + s.id); }
  for (const [id, c] of Object.entries(top.cards || {})) if (byId[id] && c && typeof c === 'object') byId[id].card = c;
  // Hero first, then the rest of the Top 5, then the others by category order.
  const order = Object.keys(PLAN);
  const rank = (s) => (s.hero ? -2 : DIGEST.some((d) => d[0] === s.id) ? -1 : order.indexOf(s.cat));
  stories.sort((a, b) => rank(a) - rank(b));

  // After the Top 5 pick and sort, so the big stories get their articles first if the free quota runs out.
  console.log('Writing the full articles...');
  await writeArticles(stories);

  // Chai Ke Baad: yesterday's promised concept, else the first unused one.
  console.log('Writing Chai Ke Baad...');
  let CONCEPT = null;
  try {
    const want = prev.C && prev.C.next ? prev.C.next : null;
    const r = await gemini(`Today is ${today}. Write today's Chai Ke Baad CONCEPT following the guide's "Chai Ke Baad" section and schema.
${want ? `Yesterday promised: "${want.name}" (${want.kind}). Use it.` : 'Pick per the guide from the list below.'}
Also set "next" for tomorrow: the first concept in the list with an empty "Used on" that is not today's concept and not the same kind as today's.
In "src", cite one or two well-known free reference pages for the "fact" (Britannica, Wikipedia, Investopedia, Simply Psychology, Stanford Encyclopedia of Philosophy, NASA), with their exact real URLs. Only state a fact you are sure those pages contain.

${concepts}

Answer with only the CONCEPT JSON object in a \`\`\`json block.`, { maxTokens: 8000 });
    CONCEPT = parseJson(r.text);
    // No feed covers concepts, so each link must at least open (Claude's audit checks the fact itself).
    const live = [];
    for (const x of CONCEPT.src || []) {
      if (!Array.isArray(x) || !/^https:\/\//.test(x[1] || '')) continue;
      try { const r2 = await fetch(x[1], { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(12000) }); if (r2.ok) live.push(x); } catch {}
    }
    if (!live.length) throw new Error('no source link opened');
    CONCEPT.src = live;
  } catch (e) { console.log('  Chai Ke Baad skipped: ' + e.message); CONCEPT = null; }

  const EDITION = {
    date: today, updated: hhmm,
    stamp: `${VAAR[now.getUTCDay()]}, ${now.getUTCDate()} ${MONTHS[now.getUTCMonth()]} ${now.getUTCFullYear()} · update ${now.getUTCHours() < 12 ? 'subah' : now.getUTCHours() < 17 ? 'dopahar' : 'shaam'} ${hhmm} (IST)`,
    note: `${stories.length} khabrein, paanch highlights; ${yest.getUTCDate()} ${MONTHS[yest.getUTCMonth()]} ki reports se. Gemini ne likha, Claude ne jaancha.`,
  };
  const render = () => '// Chai Pe Khabar: daily edition (rewritten every refresh)\n' +
    '// Draft written by the Gemini writer (scripts/write-edition.js); audited by Claude before merge.\n' +
    'var EDITION = ' + JSON.stringify(EDITION) + ';\nvar U = {};\nvar STORIES = [\n\n' +
    stories.map((s) => JSON.stringify(s)).join(',\n\n') + '\n];\n\nvar DIGEST = ' + JSON.stringify(DIGEST, null, 1) + ';\n' +
    (CONCEPT ? '\nvar CONCEPT = ' + JSON.stringify(CONCEPT, null, 1) + ';\n' : '');
  const save = () => fs.writeFileSync(path.join(root, 'data/stories.js'), render());
  save();

  // One badly shaped swipe card must not cost the whole edition (it did on 24 Dec): drop that card, keep the story.
  const check = spawnSync(process.execPath, [path.join(__dirname, 'validate.js')], { cwd: root, encoding: 'utf8' });
  const badCards = new Set([...String(check.stdout).matchAll(/^ERROR: story\[\d+\] (\S+): card /gm)].map((m) => m[1]));
  for (const id of badCards) if (byId[id] && byId[id].card) { console.log('::warning::card dropped for ' + id + ' (style ' + byId[id].card.style + ', wrong shape)'); delete byId[id].card; }
  if (badCards.size) {
    stories.filter((s) => s.card).sort((a, b) => (a.card.n || 0) - (b.card.n || 0)).forEach((s, i) => { s.card.n = i + 1; });
    save();
  }

  // The Quiz is a standing rule (Aman, 20 Dec): every edition gets 5 questions in data/quiz.js.
  const quiz = (Array.isArray(top.quiz) ? top.quiz : []).filter((x) => x && byId[x.id] && x.q && Array.isArray(x.o) && x.o.length === 3 && Number.isInteger(x.a) && x.a >= 0 && x.a < 3 && x.why)
    .map((x, i) => {
      // Gemini always put the right answer first (31 Dec), so rotate the options by day and question.
      const o = x.o.map(String), shift = (now.getUTCDate() + [0, 2, 1, 1, 2][i % 5]) % 3;
      return { id: x.id, q: String(x.q), o: o.map((_, k) => o[(k + shift) % 3]), a: (x.a - shift + 3) % 3, why: String(x.why) };
    });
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
  const roman = stories.filter((x) => !/[\u0900-\u097F]/.test(x.say || '')).map((x) => x.id);
  if (roman.length) console.log('::warning::say not in Devanagari (Claude audit must fix): ' + roman.join(', '));
  console.log('Wrote ' + stories.length + ' stories for ' + today);
})().catch((e) => { console.error(e.message); process.exit(1); });
