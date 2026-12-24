# Daily refresh guide for Chai Pe Khabar

The page is a personal news explainer for Aman (India). Every day, a run rewrites **only `data/stories.js`** (and fills one "Used on" date in `CONCEPTS.md`, see "Chai Ke Baad" below). `index.html` is the layout and is not touched. The page also works as an installable app (`manifest.webmanifest`, `sw.js`, `icons/`); the daily run doesn't touch those either.

## Who it is for and how it sounds

- Reader: Aman, working towards performance marketing, wants to follow India and the world without the jargon.
- Language: simple Hinglish in Roman script, like a friend explaining over chai. Everyday analogies (the "pizza with slices = seats" one for delimitation was the approved example). Pure English and mostly-Hindi versions were rejected.
- Address the reader as "aap" or "tum". Never "tu / tera / tujhe". `npm run validate` fails if those appear.
- Every hard word goes into the story's `jargon` list with a one-line meaning.
- Make stories easy to skim: in each paragraph, wrap the 1 or 2 most important facts (the main number, who did what, or "pending") in `**double stars**`. The page shows them bold with a hand-drawn yellow marker. Don't bold whole paragraphs, and keep it to short phrases.
- No cursing, no hype, no clickbait. Serious stories (deaths, accidents) get `mood:'serious'` and a plain tone.

## How a story is told (not like a wire report)

The reader should feel a friend is telling them the news, like the "pizza slices = seats" delimitation story. Every story follows this shape, in this order, with the facts unchanged:

1. **Headline that hooks**: the human or surprising angle, not the official name of the policy. "Queen kurbaan, title ek draw door: Sindarov 7, Gukesh 5", not "Chess World Championship: Sindarov ne game 12 jeeta".
2. **First line hooks**: a question, a "socho...", or the most striking fact. Never start with a source name.
3. **What happened**: 1 or 2 lines with the key numbers.
4. **One everyday Indian example** that makes it click: cricket, EMI, a railway stall, a society WhatsApp group, pizza slices. One per story, and it must fit the facts.
5. **"Aapke liye kya?"**: what it means for India or the reader's pocket, when there is a real link.
6. **"Aage kya?" / "Aaj dekhna"**: the next date, vote, match or decision. Say "pending" when it is.

Rules: say "mutabiq" at most once per story; otherwise vary it ("X ki report hai ki", "X bata raha hai", "X ne likha", "report mein hai", or just state the fact, since the source is listed below). Short sentences. A witty line is welcome in money, tech and sports (never in politics), never on deaths, accidents or disasters: those stay calm and plain. Politics stays neutral: give both sides' words, no jokes at anyone's expense.

## Categories (keys are fixed)

`india`, `rajneeti` (politics), `duniya` (world), `paisa` (markets, banks, business), `tech`, `khel` (sports). The keys stay as they are; the page shows them in English as India, Politics, World, Business, Tech and Sports. Party politics, Parliament, elections, voter lists and government-vs-opposition stories go in `rajneeti`, not `india`; a crime or disaster with political reactions stays in `india`. Aim for 5 to 10 well-sourced stories each. If fewer than 5 are properly sourced that day, publish fewer and say so. Never pad.

## Politics (`rajneeti`): no opinion, reader decides

Aman (18 Dec): the Politics tab gives facts and each side's own words, never our view, so readers make up their own minds.

- Facts first, then each side in its own words. Use the `sides` visual (below) for who said what: equal boxes, same length and tone, each with the speaker's name. Two sides or more (Centre, states, court, smaller parties) as the story needs.
- If you could find only one side's words, say so in the text ("BJP ka bayan hamari sources mein nahi mila") instead of filling the gap.
- No jokes, no witty lines, no loaded words (slams, destroys, U-turn, blow, setback, sweep), no adjectives about a party or leader. Headlines state what happened, not who "won the day".
- The everyday example explains the process (how a bill moves, what a zila parishad is), never judges a side.
- Numbers from the official record where it exists: Election Commission or State Election Commission for counts, Sansad/PRS for bills, the court's own order for rulings. Pair it with a news outlet.
- Card `guess` questions ask facts (how many seats make a majority), never opinions. Listen (`talk`): B only asks plain questions ("Matlab?", "Aage kya?"), never reacts with surprise, praise or a laugh.
- Avoid opinion columns, editorials and party handles as sources. A party's own statement can be quoted, labelled with who said it.
- Colours: Politics uses its neutral grey-blue; never colour a side by its party colour.

## Where to get the news

`data/sources.js` lists the outlets we trust, with a score out of 5. The page uses it to show a **Fact check** rating (Strong / Good / Fair / Weak) and a score badge next to every source.

- Prefer outlets from that list: Reuters, AP, PTI, BBC, The Hindu, Business Standard, Indian Express, Mint, Scroll, ThePrint, The Verge, ESPNcricinfo, PIB (official), NewsOnAir/DD, and the rest.
- Aim for at least two outlets per story, at least one scoring 4.5 or more. That makes the story "Strong".
- Avoid aggregators and summary sites (10 Things, Indian Opinion, CareerIndia, NationPress, Techmeme) unless nothing else covers the story. If you use one, the story will honestly show "Weak".
- Wire copy carried by another paper counts as the wire: write the label like "Deccan Chronicle (PTI)" so it is matched.
- Do not edit the scores in `data/sources.js` during a daily run.

## Honesty rules (these matter more than length)

1. Only write what a source in the story's `src` says. If the source does not give a detail, leave it out, or say "source mein nahi tha".
2. Prefer two sources. The Fact check box already shows how many outlets a story has, so do not write "Ek hi source" or "dobara check kar lena" in the text. When a claim rests on one outlet, name it in the text with a star, like "Northlines* ki report hai ki...". The page then stars that outlet in the Sources list too. No links inside the story text; links live only in `src`.
3. Claims and allegations are written as claims ("aarop hai", "Opposition ka dawa hai"). Give the government or other side where the sources have it.
4. Numbers: copy from the source, label the date. If today's close or result is not available, show the last available one and label it. Do the arithmetic in code, not in your head.
5. If a result is pending (a vote, a match), say it is pending. Do not guess.
6. Stories about Anthropic or Claude carry a `note` saying the page is made with Claude, so the reader should read the source themselves.
7. No photos of real people. Visuals are original graphics. Anything schematic says "schematic".
8. Update `EDITION.date` (YYYY-MM-DD), `EDITION.updated` (time of the last check in IST, like `'6:00 PM'`), `EDITION.stamp` and `EDITION.note`. The page builds the top line itself in English, e.g. "Wednesday, 9 December 2026 (Last updated 6:00 PM IST)", from `date` and `updated`.

## Legal safety (the writer follows it, the Claude audit checks it)

**Standing rule (Aman, 20 Dec 2026):** these rules and the public page `standards.html` bind every future change, not only daily editions. If anyone, Aman included, asks for a story, feature, design or wording that would break a rule here or a promise on `standards.html`, say so plainly before doing it, name the rule, and offer a safe alternative. Keep `standards.html`, this section and the framework doc in step when a rule changes.

Aman (20 Dec 2026). This is a working checklist, not formal legal advice. Any story that breaks a rule marked **Stop** is cut or rewritten before merge; the audit never "fixes it later".

**Copyright (Copyright Act 1957, fair dealing for reporting current events, s.52)**
1. Facts are free, sentences are not. Retell every story in our own Hinglish; never paste or lightly reword a source paragraph. No run of more than about 12 words copied from a source, except inside a quote.
2. Quotes: short (one or two sentences, at most 40 words), exact, and with who said it. At most two quotes per story. **Stop** if a story is mostly quotes.
3. Never copy a source's headline as our headline.
4. Images: only our own graphics. Never use, trace or hotlink a photo, chart, map or logo from a source or social media, even with credit. **Stop** on any external image URL.
5. Paywalled or "exclusive" stories: use only what the outlet put in front of the paywall, and say whose exclusive it is ("Reuters ki exclusive report ke mutabiq").

**Defamation (BNS 2023 s.356, and civil suits)**
6. Every allegation is labelled as one, with who makes it: "aarop hai", "police ka kehna hai", "X ka dawa hai". Never "chor", "ghotalebaaz", "criminal" or "guilty" for someone not convicted. Arrested = "giraftaar", not "doshi".
7. Give the other side's answer when any source has it; if none does, say "unka jawab source mein nahi tha".
8. Private people (not officials, celebrities or companies) accused of a crime: no name unless at least two trusted outlets name them. Never their address, family, workplace or photo.
9. Court cases: report what the court said or ordered. Never predict the verdict or say who "should" win (contempt risk). A bail is not an acquittal.

**People the law protects. Stop if broken**
10. Never name, picture, or give clues (village, school, relative's name) that identify: a victim of rape or sexual assault (BNS s.72), any child victim or witness (POCSO s.23), or a child in conflict with the law (JJ Act s.74). Write "peedita", "ek naabaalig".
11. Suicide: no method, place detail or note contents, no "suicide" in the headline, and end the story with "Madad chahiye toh Tele-MANAS 14416 pe call karein." (Press Council guidelines.)
12. Communal violence or caste crime: no community names unless the official record or both trusted sources make it central to the story; never as a headline hook.

**Maps, money, elections**
13. Never draw India's outline or borders ourselves. A map that shows India must use the official boundary (Survey of India) or stay a clearly labelled schematic of the local area only. **Stop** on a wrong India map.
14. Money stories inform, never tip: no "khareed lo / bech do", no price targets. Any `bill` or market card about what to buy keeps "Ye investment advice nahi hai".
15. During an Election Commission silence or exit-poll ban period, no exit-poll numbers and no campaign material for a seat that is voting.

**AI content**
16. The Listen button keeps its "AI voice" label. The AI voices are our own characters (Didi, Guddu, Papa, Chachi and Pihu): never imitate a real person's voice, and never make a real person "say" words in audio.
17. No AI-made picture that shows a real, identifiable person, real event photo or real document. Graphics stay graphic.
18. If a mistake is reported, fix it in the next run and add a `note` to that story starting "Correction:" with what changed.

**Story stars (`legal`, optional)**
The page adds a starred line under each story's Fact check box, linking to the disclaimer: "Allegations are not proven", "Case pending in court", "Not investment advice", "Not medical advice". It works these out from the text. If it gets one wrong, set `legal:['claim','court','money','health']` (any of them, or `[]` for none) on the story.

## `data/stories.js` schema

```js
var EDITION = { date: '2026-12-03', updated: '9:00 AM', stamp: 'Guruvaar, 3 December 2026 · update subah 9 baje tak', note: 'footer line' };
// date = ISO date of this edition (required). It drives the date picker at the top of the page.
var U = { key: 'https://...' };          // optional URL table used by src entries
var STORIES = [ story, ... ];
var DIGEST = [ ['story-id', 'cat', 'one-line headline'], ... ];   // exactly 5, the "1 minute" list
```

A story:

| field | type | notes |
|---|---|---|
| `id` | string | lowercase letters, digits, hyphens; unique |
| `cat` | string | one of the five keys |
| `day` | string | e.g. `'2 Dec'`, `'1-2 Dec'` |
| `h` | string | headline in Hinglish |
| `parts` | array | strings (paragraphs) and visual objects, in reading order |
| `gist` | string, optional | the "Seedhi baat" box, 1 to 2 lines |
| `jargon` | `[[term, meaning], ...]`, optional | "Difficult words" dropdown |
| `src` | `[[label, https url], ...]` | at least one |
| `hero` | bool, optional | big bordered card (one per day, top story) |
| `mood` | `'live'` or `'serious'`, optional | adds a tag |
| `note` | string, optional | one short caveat shown in small italics at the end of the card, under 10 words, neutral, never telling the reader what to do. Good: "Report ka kuch hissa hi khul paya." Bad: "Ek source, official release khud dekh lena." |
| `update` | bool, optional | `true` when the story continues one from the previous edition (shows an "Update" tag). Leave it out for fresh stories. |
| `say` | string | what the AI voice reads aloud (see "Spoken script" below). Write one for every story. |
| `tone` | string, optional | voice mood: `gossip`, `explain`, `excited`, `light`, `serious`, `secret`. Leave it out to use the default (sad news serious, India/World gossip, Business/Tech explain, Sports excited). |

Stories mode (`card`, optional): about 10 stories a day get a `card` object and show up in the full-screen "Aaj ki stories" swipe mode. `n` sets the order (1 first). Every fact in a card must come from the story itself. Pick the style that fits the news:

| style | use for | fields |
|---|---|---|
| `colour` | big India / politics story with a vote or count | `big`, `label`, `bar:{a,b,al,bl,need?,needl?}`, `points[]`, `guess?` |
| `poster` | sad or tragic news (`mood:'serious'`). No games, no jokes | `big` (a number in the headline to colour), `lines[]` |
| `number` | one key figure (economy, forecast) | `big`, `label`, `points[]`, `example?`, `guess?` |
| `qa` | world news that needs context | `qa:[[question, answer], ...]` (3 to 4) |
| `chat` | tech or company drama told like a chat | `chat:[['c'|'u', text], ...]` (c = Chai, u = reader) |
| `bill` | IPOs, results, lists of money things | `title`, `rows:[[label, value]]`, `total:[label, value]`, `foot` (must say "Ye investment advice nahi hai" for money tips) |
| `cinema` | serious world events, attacks | `place`, `stats:[[number, label]]`, `line` |
| `deck` | sports match or head-to-head | `vs:[[name, score],[name, score]]`, `lines[]`, `guess?` |
| `board` | market close | `rows:[[name, value or '', change, 'up'|'down']]`, `note`, `guess?` |
| `quote` | a striking quote from a public figure | `quote` (exact words from the source), `by`, `ctx`, `more?` |
| `paper` | a big India or politics story with a clear lede, told like a newspaper clipping | `dateline` ("City · 17 Dec"), `head` (short Hinglish headline), `lede` (1 sentence), `body` (1 to 2 sentences), `box?:[label, text]` (label in plain English, e.g. "What to do:") |
| `mappin` | news tied to one place: border clashes, disasters, events abroad | `place` (e.g. "Golan, UNDOF base"), `near?:[up to 3 nearby country or state names]`, `facts:[[short big value, label] x3]`. The map is a fixed schematic, labelled not to scale; never claim exact positions |
| `ticket` | a dated event coming up or running now: Parliament sessions, matches, launches, exams, deadlines | `venue`, `event`, `from`, `to?` (display dates like "21 Dec"), `start` (YYYY-MM-DD), `end?` (YYYY-MM-DD), `stats?:[[label, value] x up to 3]` (labels in plain English), `line?`. The countdown ("Starts in 3 days", "On now", "Over") is worked out on the reader's day, so `start` must be right |
| `note` | practical, "what it means for you" news: weather, travel, rules, deadlines | `title` (short Hinglish), `items:[[text, true or false] x3 to 5]` (true = already happened or confirmed, false = to watch or to do) |
| `faceoff` | two sides with one number each: two central banks, two companies, two teams' totals, two parties' claims | `a:{who, move, big, sub}`, `b:{who, move, big, sub}`, `line?`. Politics stays neutral: same weight for both sides |
| `tracker` | a slow process with clear stages: approvals, cases in court, bills, rescue, projects | `order` (who or what is being tracked), `status` (short, e.g. "Approval pending"), `steps:[[stage, date or note, 'done'|'now'|'next'] x3 to 5]`, `line?` |
| `episodes` | a running story on its third edition or later ("what did I miss?") | `eps:[[date, what happened] x3 to 5]` (oldest first, the last one is today's news), `next?` |
| `sides` | politics, Parliament and policy disputes: who said what | `record?` (facts nobody disputes), `sides:[{who, t, by} x2, up to 4]` (each side's own words, same length and tone), `next?` |
| `casefile` | court orders, hearings, bail, regulators | `court`, `rows:[[label, text] x3 to 5]` (labels in plain English: "Order", "Who must act", "Next hearing"), `stamp?` (e.g. "Case still open"). Only what the court said; never predict a verdict |
| `sure` | breaking news, attacks, reports someone denies | `yes:[...]` (confirmed), `claim:[...]` (each with who says it, and the denial), `unknown:[...]` (1 to 3 short lines each) |
| `domino` | how a far-off event reaches the reader's pocket: oil, rates, tariffs, rupee | `steps:[[short cause, one line] x3 to 5]`, in the order things happened. Every link must be in the sources; never invent a cause |
| `aboutme` | rules, schemes, exams, app changes that affect groups differently | `ask` (e.g. "Bachche ki umar chuniye"), `opts:[{l, rows:[[what, short answer]]} or {l, t} x2 to 4]` (`l` under 9 letters), `start?` (option open first), `line?` (say so if it is only a draft) |
| `guessfirst` | one surprising number, guessed on a slider | `q`, `a` (the real number, plain digits), `max` (round number above `a`), `step`, `pre?` ("₹"), `suf?` (" crore"), `line?`, `scale?:[[figure, meaning] x2]` (a day's average or last year's total; do the arithmetic in code) |
| `mithai` | real good news: medals, records, firsts | `groups:[[label, count] x1 to 3]` (at most 20 in all, one sweet each), `lines?:[up to 2]` |

Use a mix of the 24 styles: no style more than twice a day, never the same style on two cards in a row, and pick by the question the reader would ask first. Politics with two sourced sides uses `sides`; a court story uses `casefile`; `qa` is for when nothing else fits. Include one `aboutme` or `guessfirst` and one `mithai` on days a story truly fits. Deaths and disasters stay `poster`, `cinema`, `sure` or `episodes`: never `mithai`, `guessfirst`, `mappin`, `note` or `tracker`, and never politics on `guessfirst` or `mithai`. No `guess` on the newer fourteen (`paper` onwards).

`guess` = `{q, o:[3 options], a: index of the right one}`. The right answer must be the story's real number; the other two plainly wrong but believable. Never put a guess on a `poster` or `cinema` card. Keep politics neutral in every style.

Visual parts (`{type: ..., cap: 'caption'}`):

**Every story gets at least one visual part** (Aman's rule from 10 Dec 2026: pictures pull people into the news). Put it after the first or second paragraph. All of them animate when the card scrolls into view.

- Use only numbers and dates that are in the story's own text. If a story has no numbers, use a `timeline` of its dates or `facts` with short text values (`sm:true`).
- Sad or tragic news (deaths, accidents, disasters, attacks with casualties, `mood:'serious'`): exactly one calm visual, a `timeline` with `calm:true` (slow fade, no pulse) or plain `facts` with no `k:'bad'` colouring. No meters, no counters racing up to a death toll.
- Show money and figures exactly as the text writes them. A foreign amount (A$364,000) goes in as a string, since numeric `n` counts up in Indian grouping.
- **Prefer a story-moment visual** (these are the engaging ones):
  - `seats` `{total, have, need, l}`: a parliament fills seat by seat (confidence votes, majorities).
  - `gauge` `{min, max, from, to, band:[a,b], ticks, unit, label, sub}`: a needle jumps from the old to the new value (rates, prices, scores).
  - `units` `{icon:'stump'|'dot', groups:[{l, n, faint?, hideN?}], cols?}`: one icon per thing (wickets, monuments, seats won). `faint` shows a target that isn't reached yet.
  - `stamp` `{k, big, sub, doc, tone?:'neutral'}`: an official stamp slams down (fines, bans, deals called off, court orders). Never for deaths.
  - `race` `{items:[{l, v}], max, finish:{v, l}}`: who is closer to a finish line (match scores, targets).
  - `sides` `{items:[{who, t, by?}], cap?}`: what each side says, in equal boxes, no winner (politics). `who` is the side (Government, Opposition, Election Commission), `t` their point in one short line, `by` the speaker. 2 items sit side by side; 3 or more stack.
  - `split` `{a:{k, big, t}, b:{k, big, t}, foot}`: one side's claim vs the other side's answer (claims and denials). `big` short, ideally under 9 letters.
  - `steps` `{items:[{l, s:'done'|'now'|'next', d}], chips?:[...]}`: how far a process has got (deals, bills, cases). The first chip is highlighted.
  - `score` `{boards:[{t, meta?, rows:[{l, g:[...], win?}]}]}`: a scoreboard whose points tick up (badminton, tennis, set or game scores).
  - `river` `{src, node, a:'Name · sub', b:'Name · sub', until?, untilL?}`: water reaching a dam and splitting two ways, plus a countdown to `until` (water-sharing, rivers). Caption it "Schematic, naksha nahi".
  - `states` `{cols, items:[{k, l, r, c, w?}], total?:{n, pre, suf, l}}`: tiles light up one by one, then the total counts up (schemes for a set of states). Caption it "Schematic tiles, naksha nahi".
  - `lock` `{chip, big, t}`: a lock snaps onto a chip and a ring draws round it (export bans, curbs, freezes with a time span).
- Older fits: a vote or majority → `meter` with `th`; a split budget → `meter` with segments; before vs after or a ranking → `bars`; upcoming dates → `timeline`; two to three key numbers → `facts`.

- `bars`: `items:[{l,v,t}]` label, number, text shown.
- `meter`: `total`, `segs:[{v,c,l,t,o?}]`, `th:{v,l}` threshold line. Segments must sum to at most `total`.
- `diverge`: `left`, `right`, `items:[{l,v}]` positive and negative bars.
- `facts`: `items:[{n,u,k?,d?,pre?,suf?,sm?}]` big numbers. A numeric `n` counts up. `k` is `'good'` or `'bad'`. Use a string `n` for non-numbers (add `sm:true` for long text).
- `timeline`: `items:[{d:'YYYY-MM-DD', to?:'YYYY-MM-DD', t}]`. Today is inserted automatically.
- `ring`: `p` (0 to 100), `label`, `text`, `aria`, `bad?`.
- `toggles`: `items:[{l,on}]`.
- `pizza`: the delimitation seat pie (only useful while that story runs).
- `strait`: the schematic Hormuz animation.

## Spoken script (`say`)

The Listen button plays an AI voice (Kokoro, Hindi) made on Aman's PC after each refresh. It reads `say`, not the page text, because the voice reads Roman Hinglish badly.

- Hindi words in **Devanagari**, English words people use (Sensex, Test, deal, AI) in **English letters**.
- **Every name of a person, place or country goes in Devanagari**, spelled the way an Indian says it (Aman, 22 Dec: in English letters the voice says them like a foreigner). गाडी आइज़नकोट, ट्रंप, नरेंद्र मोदी, इज़राइल, बेरूत, अमेरिका, राजकोट, श्रेयस अय्यर. Only company, app and product names (WhatsApp, Micron) and short forms (BJP, US, ODI) stay in English letters. Example: "भारत और अमेरिका की trade deal पे रूबियो ने कहा है कि deal बहुत क़रीब है."
- Write it the way people talk at home, not like a translated English report: "नरेंद्र मोदी आज आइज़नकोट से मिलने जा रहे हैं", not "मोदी की आइज़नकोट के साथ एक मुलाक़ात निर्धारित है". Hindi word order, Hindi verbs, English only for words people really use.
- 50 to 90 words. Same facts as the story, nothing new. Keep the hedges: single-source stories say "एक source के मुताबिक", claims stay claims, pending stays pending.
- Spoken and simple: short sentences, everyday words (no शुद्ध Hindi), numbers the way people say them ("करीब 9 percent", "3 लाख 64 हज़ार"). No brackets, no URLs, no source names except to hedge.
- Tone follows the news: calm and plain for deaths and accidents, friendly for politics, clear for money, bright for good sports news. Use "!" only where it fits.
- Address the listener politely (आप). Never तू or तेरा.

## Detail page (`detail`), every story

Every story gets `detail` (Aman, 10 Dec 2026: all articles, not just the top 5): the calmer, fuller version that opens from the card's "Read full article" pill (link `?s=<id>`). The card stays short and Gen Z; the detail page is for readers who want the whole thing.

- Shape: `{h, dek, glance:[3 lines], secs:[[heading, text], ...]}`. `h` is a plain, serious headline (no jokes). `dek` is 1 to 2 sentences. `glance` = 3 key facts with `**bold**` numbers. `secs` = 5 to 7 sections (Aman, 10 Dec: "even more descriptive": background, the numbers, who said what with short quotes, what it means), e.g. "Kya hua", "Kyun", "Dono taraf ki baat" (both sides, for politics), "India pe asar" where it applies, and always "Aage kya" last.
- Length: 300 to 500 words across `secs` (50 to 90 words a section) whenever the sources have enough (Aman, 24 Dec: full articles, not another summary). Read the full source article, not just its summary. If the sources are thin, write what they support and stop; never pad. `validate.js` warns under 250 words or when `detail` is missing.
- Only facts from the story's sources; more context is welcome if a source says it, nothing guessed. Same hedges: claims stay claims, pending stays pending, single source says so.
- Tone: calm, clear Hinglish, full sentences, no slang. Sad news stays plain and respectful.

## Conversation (`talk`), top 5 and Politics

For the 5 stories in `DIGEST` and every `rajneeti` story, also write `talk`: the same story as a short chat at home, made with Gemini's free voices. All other stories just have `say`.

**The cast** (Aman, 23 Dec). Use exactly these speaker names, and never add anyone else (no Mummy: the family stays small).

| speaker | who | voice and manner | suits |
|---|---|---|---|
| `A` | Didi, the anchor | clear, warm, tells the news | every story |
| `B` | Guddu, her younger friend | energetic, curious | any story, and all politics |
| `Papa` | Guddu's father, 55 | deep, slow, dry humour; explains with a mohalla or ghar example | money, economy, government process, cricket history |
| `Chachi` | Pammi Chachi, 52 | loud, dramatic, loves the drama | sports, films, prices, everyday tech |
| `Pihu` | Guddu's little sister, a schoolgirl | bright, quick, teases Guddu | tech, science, exams, games |

- **Who speaks when:** A plus **one** partner per story, chosen from the "suits" column, and vary the partner across the Top 5. **One light story a day** may be the family chat with three to five of them. If the day has no light story in the Top 5, skip it.
- **Order lines in the family chat:** the voice tool takes two speakers per request and cuts where a third joins. Keep it to 10 to 12 lines in at most 4 runs of two speakers (A+B, then Chachi+Pihu, then Papa+B, then A+Papa). It costs 3 to 4 free requests; every other story costs one.
- **Papa, Chachi and Pihu never appear** in politics, or in any story with `mood` or `tone` `serious` (deaths, accidents, disasters, crime, terror, war). `validate.js` stops the edition if they do.
- **They bring reactions, not news.** Only A states facts, names, numbers and claims. The family reacts, asks, or explains with an example from home. Their jokes are about the family (Guddu's cricket, Chachi's good morning messages), never about a real person, company, religion, region or community, and never a guess about guilt or motive. In money stories Papa explains; he never says what to buy or sell.
- How they talk: Papa says "बेटा"; Pihu says "भैया", "दीदी", "चाची"; everyone says "पापा" and "चाची" (Didi and Guddu too). Give the character in `style` each time, for example "calm, deep and slow, dry humour", "dramatic aunty, loving the gossip", "cheeky schoolgirl, bright and quick". Chachi and Pihu also never say तू or तेरा.

- Format: a list of `[speaker, style, text]`, with a speaker from the table. **A** is the anchor (female, clear, explains the news). **B** is Guddu, her younger friend (male, energetic, about a third of the chat: he reacts, says what he has understood, connects it to daily life and asks what a listener would ask). A calls him "गुड्डू", he calls her "दीदी".
- `style` is a short delivery note for the whole line in English ("excited", "calm", "curious", "serious", "surprised"), or "" for normal. Inside `text`, use only these sound tags: `<gasp>` `<laugh>` `<chuckle>` `<sigh>` `<whispers>` `<short pause>` `<long pause>`.
- 6 to 8 lines, about 90 to 130 words in all (family chat: 10 to 12 lines, up to 170 words). Same facts and hedges as `say`, nothing new.
- **Guddu, or whoever is A's partner, speaks about a third of the words** (Aman, 22 Dec: tiny questions like "कब है?" are not enough). Most of his lines are a full sentence of 8 to 18 words. In each chat he does at least two of these: repeats the point in his own simple words ("मतलब पहली बार दोनों आमने-सामने बैठेंगे?"), links it to daily life ("तो petrol भी महँगा हो सकता है क्या?"), or gives a light honest reaction. He never states a new fact, number or claim; if he guesses, he asks it and A answers from the story.
- Deaths, accidents, disasters: **A alone**, one line, style "calm, gentle and respectful, a little sad", nobody else and no jokes. Politics: A states the facts and each side's words; B only asks, but in full, useful questions ("सरकार ने इस पर क्या जवाब दिया, और अब आगे क्या होगा?"), never an opinion, no reactions, no sound tags, no "दीदी/Guddu" banter. Style for A "clear, calm and neutral, like a news anchor", for B "curious, simple question, no opinion".
- Same script rules as `say`: Devanagari Hindi with English words in English letters, आप/तुम, never तू or तेरा.
- Example: `"talk": [["A", "excited", "गुड्डू, chess की ख़बर सुनी? World Championship में बड़ा मोड़ आया है!"], ["B", "excited", "क्या हुआ? बताओ बताओ!"], ["A", "", "सिंदारोव ने game 12 में अपनी queen कुर्बान करके गुकेश को हरा दिया."], ["B", "amazed", "<gasp> Queen ही दे दी? मैं तो queen जाते ही game छोड़ देता हूँ दीदी! तो अब score क्या है?"]]`
- Example with Papa: `"talk": [["A", "clear and friendly", "पापा, रुपया लगातार चौथे दिन गिरा है. सोमवार को एक dollar 92 रुपये 42 पैसे का हो गया."], ["Papa", "calm, deep and slow, explaining over evening chai", "हम्म. देखो बेटा, सीधी सी बात है. जो चीज़ बाहर से dollar में आती है, उसके लिए अब ज़्यादा रुपये गिनने पड़ेंगे."]]`

## Steps for one run

1. Research today's top stories per category. Fetch the actual pages, not just search snippets.
2. Rewrite `data/stories.js`. Reuse visual types that fit; do not invent new ones.
3. `node scripts/validate.js` (or `npm run validate`). Fix every ERROR and every "voice:" warning. Read the other warnings.
   Then run `node scripts/archive.js`. It saves today's edition to `data/archive/<date>.js` and updates `data/archive/index.js`, which lets Aman open earlier days from the date at the top of the page. It also rebuilds `data/archive/search.js`, the index behind the search button, so commit that file too. Never delete or edit older files in `data/archive/`.
4. Open `index.html` in a browser at 400px width and check nothing overflows and no console errors.
5. Commit `data/stories.js` and `data/archive/` (including `search.js`) together with a message like `Edition: 3 Dec 2026` and push to `main`. GitHub Pages redeploys by itself (about a minute).
6. Repo: `amanrajbuild/chai-pe-khabar`. Live page: https://amanrajbuild.github.io/chai-pe-khabar/ . Open it after the push and confirm the new stamp shows.

## Chai Ke Baad (one concept a day)

**Chai Ke Baad** (tagline "Gyaan Ki Chuski") is one idea worth knowing, told with a short story, so the reader can talk about it with anyone. It shows as a cream row under the top 5 and opens on its own page, `chai-ke-baad.html` (like `sources.html`), which reads `CONCEPT` from `data/stories.js` or, for an old date, from `data/archive/<date>.js`. It is not news, and it never goes into `STORIES`. The daily run doesn't touch `chai-ke-baad.html`.

### Picking today's concept

1. If yesterday's edition set `CONCEPT.next`, today's concept is that one (the page promised it).
2. Otherwise, if today's news has a natural hook (a Fed rate story → Inflation; an AI chatbot story → AI Hallucination; a crowd stampede → Bystander Effect only if the tone allows), use that concept. Trending wins over the list.
3. Otherwise take the first row in `CONCEPTS.md` with an empty "Used on".
4. Then choose `next` for tomorrow the same way (a trend you can see building, else the next unused row).
5. Write today's date in the "Used on" column of `CONCEPTS.md`. Add a new row first if the concept was not in the list.

Mix: no two days in a row of the same kind, Spiritual at most once a week, nothing used in the last 90 days.

### How it is written

- Concept names stay in their original English: "Schrödinger's Cat", never "Schrödinger ki billi".
- Same simple Hinglish as the stories, "aap/tum", never "tu/tera".
- `story`: a short everyday Indian scene, 2 to 4 short paragraphs, with a small twist at the end. Made-up characters only (Priya, Rohan, a chaiwala, a society WhatsApp group). Never a real private person.
- `gist`: "Seedhi baat", 1 to 2 short paragraphs. What it is, said plainly.
- `fact`: one real, checkable fact with a big number or year (who named it, when, the famous experiment). Must come from a `src`.
- `chat`: two lines, Dost then Aap, showing how to drop it into a normal conversation.
- Neutral always. For Spiritual and religious ideas, say what each tradition itself teaches ("Jain soch mein...", "Islam mein..."), side by side where it fits. Never say one is right, never make fun of a belief. Politics-linked ideas (Overton Window etc.) stay neutral too.
- Mind topics are ideas, not diagnoses. Never tell the reader they "have" something. If a topic touches health, say "ye bimaari nahi hai" or point to a doctor, as fits.
- No chatty extras: no polls, no "aapko kabhi aisa laga?", no instructions to the reader.

### Where to read up

Free sites, no subscription needed: Aeon, Psyche, The Marginalian, Arts & Letters Daily (for what thinkers are discussing this week), Reader's Digest, Farnam Street, The Decision Lab, Simply Psychology, Stanford Encyclopedia of Philosophy, Britannica, Investopedia, NASA, Scientific American. Read them for the idea and the fact, then write our own story and explanation. Never copy their sentences. At least one source in `src`; two is better.

Zero cost, always: never pay for anything and never sign up for a paid plan. If a page is behind a paywall or asks for a login, skip it and use another free source. A free email newsletter is fine only if Aman asks for one; the daily run reads the websites directly, so it doesn't need any.

### Schema (in `data/stories.js`, after `DIGEST`)

```js
var CONCEPT = {
  name: 'Imposter Syndrome',            // original English name
  kind: 'mind',                         // mind | science | philosophy | spiritual | money | society
  one: 'one line, what it feels like',
  story: ['para', 'para', 'para'],      // "Ek chhoti kahaani"
  gist: ['para', 'para'],               // "Seedhi baat"
  fact: { big: '1978', t: 'one sourced fact' },
  chat: [['Dost', 'line'], ['Aap', 'line']],
  src: [['Label', 'https://...']],
  next: { name: "Schrödinger's Cat", kind: 'science' }   // "Kal ki chuski" teaser
};
```

`**double stars**` work here too (one or two per paragraph). `npm run validate` checks the fields and warns if `CONCEPT` is missing; `npm run archive` saves it with the edition so old dates still show their concept.
