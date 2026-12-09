/* Daily content for Chai Pe Khabar. The layout in index.html never changes;
   a daily refresh rewrites ONLY this file. See REFRESH.md for the schema and rules. */
var EDITION = {
  date: '2026-12-09',   // ISO date of this edition (required)
  stamp: 'Budhvaar, 9 December 2026 · aakhri check shaam 6 baje (IST)',
  updated: '6:00 PM',   // time of the last check, IST, shown as '(Last updated 6:00 PM IST)'
  note: 'Ye 9 December 2026 ki edition hai, shaam 6 baje tak ke sources se. Jis khabar pe \'Ek hi source\' likha hai, wo sirf ek jagah mili, toh usse thoda sambhal ke padhna. Kai jagah sirf headline ya short summary mili, poora article nahi, aur jo detail source mein nahi thi wo yahan nahi likhi.'
};

var U = {
  dc:'https://www.deccanchronicle.com/nation/current-affairs/odisha-hooch-tragedy-toll-mounts-to-42-bandh-underway-in-balasore-2011599',
  uniOd:'https://www.uniindia.com/east-india/hooch-tragedy-odisha-bandh-bjd/269014',
  uniDig:'https://www.uniindia.com/national/uni-news-digest-at-1400-hrs-on-december-9-2026/271325',
  bt:'https://www.businesstoday.in/india/story/delimitation-second-bill-2026-passed-in-rajya-sabha-177-vote-in-favour-65-against-571001-2026-12-03',
  week:'https://www.theweek.in/news/india/2026/12/03/rajya-sabha-passes-landmark-delimitation-bills-177-ayes-to-65-noes.html',
  dh:'https://www.deccanherald.com/india/parliament-passes-3-bills-for-implementation-of-33-women-quota-in-lok-sabha-assemblies-4240622',
  btAmca:'https://www.businesstoday.in/india/story/indias-amca-programme-bharat-forge-led-consortium-bags-rs-15000-crore-project-571736-2026-12-07',
  weekAmca:'https://www.theweek.in/news/defence/2026/12/07/india-amca-fighter-jet-project-consortium.html',
  ioAkh:'https://indianopinion.org/akhilesh-yadavs-ayodhya-visit-met-by-protests-and-vandalism/',
  ioTrade:'https://indianopinion.org/india-us-trade-talks-near-final-stage-misri-says/',
  ioMoga:'https://indianopinion.org/sad-bjp-leaders-promise-welfare-measures-at-moga-rally/',
  ioMain:'https://indianopinion.org/today-in-india-9-december-2026',
  career:'https://www.careerindia.com/news/school-assembly-news-headlines-today-december-9-2026-national-international-education-sports-069859.html',
  t10:'https://www.10things.news/p/10-things-global-news-9th-december-ba1',
  euro:'https://www.euronews.com/video/2026/12/09/latest-news-bulletin-december-9th-2026-midday',
  aj:'https://www.aljazeera.com/news/',
  bs:'https://www.business-standard.com/markets/news/stock-market-live-december-9-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-bank-stocks-today-ipo-today-126120900085_1.html',
  kotak:'https://www.kotakneo.com/news/market-news/closing-bell-9-december-2026-markets-witness-choppy-session-bse-sensex-and-nifty-50-end-in-green/',
  nation:'https://www.nationpress.com/business/sensex-edges-up-105-points-ahead-of-fed-call',
  trNothing:'https://www.techrepublic.com/article/news-nothing-ai-device-december-2026-launch/',
  trWeek:'https://www.techrepublic.com/article/this-week-in-tech-gemini-makes-the-call-nvidia-brings-back-huang-and-tidal-bans-ai-tracks/',
  tm:'https://techmeme.com/261204/p34',
  espn:'https://www.espn.in/cricket/scores',
  wiki:'https://en.wikipedia.org/wiki/International_cricket_in_2026%E2%80%9327',
  noaChess11:'https://newsonair.gov.in/gukesh-defeats-sindarov-in-game-11-of-world-chess-championship-2026/',
  noaChess10:'https://newsonair.gov.in/world-chess-championship-match-ends-in-a-draw-uzbekistans-javokhir-sindarov-leads-d-gukesh-6-4-in-game-10/',
  noaBwf:'https://newsonair.gov.in/lakshya-sen-and-pv-sindhu-to-begin-indias-campaign-at-bwf-world-tour-finals-in-china-today/',
  noaIsha:'https://newsonair.gov.in/badminton-isharani-baruah-clinches-womens-singles-title-at-guwahati-masters/',
  noaRow1:'https://newsonair.gov.in/india-wins-seven-medals-including-two-gold-at-asian-rowing-championships/',
  noaRow2:'https://newsonair.gov.in/india-clinch-five-silver-and-two-bronze-medals-on-final-day-of-asian-rowing-championship/',
  noaLift:'https://newsonair.gov.in/gyaneshwari-yadav-sets-three-national-records-in-womens-53kg-weightlifting-category-at-olympic-qualifier-in-doha/'
};

var STORIES = [
/* ---------------- INDIA ---------------- */
{id:'odisha-hooch',card:{"style": "poster", "big": "42", "lines": ["76 log abhi bhi hospital mein hain (7 Dec tak)", "BJD ne aaj bandh bulaya, Excise Minister ka resignation maanga", "Sarkar ka jawab sources mein nahi tha"], "n": 2},cat:'india',hero:true,mood:'serious',day:'3-9 Dec',
 h:`Odisha ke Balasore mein zehreeli sharab se 42 maut, aaj BJD ka bandh`,
 parts:[
  `Odisha ke Balasore district ke Simulia ilaake mein 3 December ke aas-paas spurious (nakli ya zehreeli) sharab peene se logon ki maut ki khabar hai. PTI ki report (Deccan Chronicle mein, 7 December) ke mutabiq **maut ka aankda 42 tak pahunch gaya**. Inme se 37 log alag-alag aspataalon mein ilaaj ke dauran guzre aur 5 ne apne gaon mein sharab peene ke baad jaan gawayi. Ye aankda 7 December ka hai, aaj tak badla ho sakta hai.`,
  {type:'facts',items:[
    {n:42,u:'logon ki maut (7 Dec tak)',k:'bad'},
    {n:76,u:'abhi bhi ilaaj mein (7 Dec)'},
    {n:19,u:'SCB Medical, Cuttack mein maut'}]},
  `Report ke mutabiq ilaaj chal raha hai Cuttack ke SCB Medical College (59 mareez), Bhadrak ke aspataal (7) aur AIIMS Bhubaneswar (10) mein.`,
  `Opposition BJD ne state sarkar pe prashasan ki laparwahi aur illegal sharab ke network ko na tod paane ka aarop lagaya hai. Uski maang hai ki Excise Minister Prithviraj Harichandan istifa dein, har mrit ke parivar ko **Rs 25 lakh** milein, aur "liquor mafia" ka network khatam ho. UNI ke mutabiq BJD ne aaj, 9 December ko, **8 ghante ka statewide bandh** bulaya. PTI ke mutabiq 7 December ko Balasore ke 12 blocks mein 12 ghante ka alag bandh bhi hua.`,
  `Sarkar ka paksh, giraftaariyan aur muaavze ki jaankari mujhe in pages mein nahi mili, isliye yahan nahi likh raha. Ye aage ki khabar mein dekhna.`
 ],
 gist:`Balasore mein spurious sharab se kam se kam 42 maut (7 Dec tak). BJD ne Excise Minister ke istife ke liye aaj bandh bulaya. Sarkar ka jawab in sources mein nahi tha.`,
 jargon:[
  ['Spurious liquor','Nakli ya zehreeli sharab, jisme aksar mithanol jaisi cheez mili hoti hai.'],
  ['Bandh','Band ka aahwaan. Dukaane, transport band karwane ki koshish.'],
  ['Opposition','Wo parties jo sarkar mein nahi hain. Odisha mein BJD opposition mein hai.']
 ],
 note:`Aankde 7 December ke PTI report ke hain. Aaj ka taaza toll alag ho sakta hai.`,
 src:[['Deccan Chronicle (PTI), 7 Dec',U.dc],['UNI, 7 Dec',U.uniOd],['UNI digest, 9 Dec',U.uniDig]]},

{id:'delimitation-passed',card:{"style": "colour", "big": "177–65", "label": "Rajya Sabha ka vote", "bar": {"a": 177, "b": 65, "al": "haan", "bl": "na", "need": 162, "needl": "two-thirds ke liye ~162"}, "guess": {"q": "Rajya Sabha mein kitne vote \"haan\" mein pade?", "o": ["132", "177", "212"], "a": 1}, "points": ["Lok Sabha seats 850 tak ja sakti hain", "33% seats women ke liye", "States ki haan chahiye ya nahi, sources mein farq hai"], "n": 1, "ix": {"type": "seats", "now": 543, "after": 850, "women": 33}},cat:'india',update:true,day:'1-3 Dec',
 h:`Delimitation bills Parliament se pass: Rajya Sabha mein 177 vs 65`,
 parts:[
  `Pichli edition mein ye bill Rajya Sabha mein atka tha. Ab teen sources kehte hain ki 3 December ko **Rajya Sabha ne delimitation package pass kar diya**: **177 vote favour mein, 65 against**, koi abstain nahi. Lok Sabha ye package 1 December ko pass kar chuka tha.`,
  {type:'meter',total:242,
   segs:[{v:177,c:'var(--ink)',l:'Favour',t:'177'},{v:65,c:'var(--line)',l:'Against',t:'65'}],
   th:{v:162,l:'~162 chahiye'},
   cap:`242 vote pade. Do-tihai ke liye lagbhag 162 vote chahiye the (Business Today 162 likhta hai, The Week 163, isliye line approx hai).`},
  `Bills ke mutabiq Lok Sabha ki seats **850 tak ja sakti hain** (815 states se, 35 Union Territories se) aur **33% seats women ke liye**. Pichli edition mein maine 824 likha tha, par ab teeno sources 850 bol rahe hain. Business Today ke mutabiq states aur UTs ka seat share 2051 tak banaye rakhne ka praavdhan hai.`,
  `Aage kya? **Yahan sources mein farq hai**. Business Today kehta hai ki kam se kam aadhe states ki Vidhan Sabhaon ko ratify karna padega, phir President ki manzoori. Deccan Herald kehta hai ki "parliamentary process complete" hai aur ratification ka zikr hi nahi karta. Deccan Herald ke hisaab se women quota 2029 ke naye nakshe ke saath lagu hoga, ye saal sirf usi page mein hai.`,
  `Opposition ka aarop tha ki SC/ST representation ghategi. Amit Shah ne jawab diya ki **SC/ST seats bhi 50% badhengi** aur southern states ki seats nahi ghategi (Business Today, The Week). 3 December ke baad ki koi khabar (ratification, court) in pages mein nahi thi.`
 ],
 gist:`Teeno bills Parliament se pass. Lok Sabha 850 tak ja sakti hai, 33% women quota. State ratification chahiye ya nahi, sources mein farq hai.`,
 jargon:[
  ['Delimitation','Constituencies ki seemayein dobara tay karna.'],
  ['Ratify','States ki Vidhan Sabhaon ka formal haan.'],
  ['Voice vote','Haan ya naa bolkar, bina ginti ke hone wali voting.']
 ],
 note:`Ratification wali baat pe do sources alag bolte hain. Dobara check kar lena.`,
 src:[['Business Today, 3 Dec',U.bt],['The Week, 3 Dec',U.week],['Deccan Herald, 3 Dec',U.dh]]},

{id:'amca-award',cat:'india',day:'7 Dec',
 h:`Fifth-generation fighter jet AMCA: Bharat Forge wali consortium ko Rs 15,000 crore ka project`,
 parts:[
  `ANI ke hawale se Business Today aur The Week dono likhte hain ki **Bharat Forge, BEML aur Data Patterns** ki consortium ne India ke AMCA (Advanced Medium Combat Aircraft) ke prototype banane ka **Rs 15,000 crore ka project jeeta**. Ye khabar defence officials ke hawale se hai, kisi official statement ka link in pages mein nahi tha.`,
  `Kaam hai paanch prototype banana, DRDO ke ADA ke saath. **Pehli udaan 2029 tak** ki ummeed hai. Baaki chaar ke liye Business Today "mid-2032" likhta hai, The Week "2031". Dono dates alag hain, toh pakki mat maaniye.`,
  `Race mein 7 mein se 3 bidder eligible nikle the: ye consortium, Tata Advanced Systems, aur L&T ki consortium (Bharat Electronics aur Dynamatic ke saath). **HAL technical wajah se qualify nahi kar paya**, Defence Secretary ke mutabiq (Business Today). The Week ye bhi likhta hai ki jeetne wali consortium ko fighter jet banane ka pehle ka anubhav nahi hai.`
 ],
 gist:`Private plus public companies ki consortium banayegi India ke stealth fighter ke 5 prototype. Contract Rs 15,000 crore. Timeline sources mein thodi alag.`,
 jargon:[
  ['AMCA','India ka planned fifth-generation (stealth) fighter jet.'],
  ['Prototype','Pehla test model, jo series production se pehle banta aur test hota hai.'],
  ['Consortium','Kai companies ka milkar bid karne wala group.']
 ],
 src:[['Business Today, 7 Dec',U.btAmca],['The Week, 7 Dec',U.weekAmca]]},

{id:'akhilesh-ayodhya',cat:'india',day:'8 Dec',
 h:`Ayodhya mein Akhilesh Yadav ke kafile pe pradarshan, gaadiyon mein todphod`,
 parts:[
  `Ek hi source (Indian Opinion, jo khud kehta hai ki uski summaries AI se bani hain) ke mutabiq 8 December ko Ayodhya mein SP chief Akhilesh Yadav ke kafile ki **kam se kam ek darjan gaadiyon mein pradarshankariyon ne todphod ki**. Yadav aur MP Dimple Yadav Hanuman Garhi aur Ram Janmabhoomi mandir gaye the.`,
  `Pradarshankariyon ne kaale jhande dikhaye aur 1990 mein kar sevakon pe hui police karwai ke liye maafi maangi. **Yadav ne tay press conference radd kar di**. Is page mein sarkar ya police ka jawab nahi tha, aur SP ka apna paksh bhi nahi. Is khabar ko doosre source se dobara check kar lena.`
 ],
 jargon:[['Kafila (convoy)','Kisi neta ke saath chalne wali gaadiyon ki line.']],
 note:`Ye khabar ek hi aggregator page se hai, jiski summaries AI-generated hain. Original reports khud padh lena.`,
 src:[['Indian Opinion, 8-9 Dec',U.ioAkh]]},

{id:'india-us-trade',cat:'india',day:'8 Dec',
 h:`India-US trade deal 'final stage' mein, Foreign Secretary ne kaha`,
 parts:[
  `Ek hi source (Indian Opinion) ke mutabiq 8 December ko Foreign Secretary Vikram Misri ne kaha ki **zyada-tar negotiation poori ho chuki hai** aur kuch mudde bache hain. Dono taraf ka lakshya hai ki ye "agle kuch dinon mein" tay ho jayein.`,
  `Ek baaki mudda US Trade Representative ki **Section 301 investigation** hai (Trade Act 1974 ke tahat). Deal ki final shartein, tariff ya sign hone ki date is page mein nahi thi. Pehle bhi "deal nazdeek hai" ki khabrein aati rahi hain, isliye signing ka intezaar kar lena.`
 ],
 jargon:[['Section 301','US ke trade law ka hissa, jisse US dusre deshon ke trade tareekon ki jaanch karke action le sakta hai.']],
 note:`Ek source. Misri ke bayan ke poore shabd page par nahi the.`,
 src:[['Indian Opinion, 8 Dec',U.ioTrade]]},

{id:'punjab-moga',cat:'india',day:'8-9 Dec',
 h:`Punjab ke Moga mein rally: PM Modi ne nashe pe bola, SAD-BJP ke vaade`,
 parts:[
  `CareerIndia ke bulletin ke mutabiq PM Modi ne Moga mein public sabha ko sambodhit kiya, **nashe ki samasya, kisaanon aur regional development** pe baat ki. Koi seedha quote page par nahi tha.`,
  `Indian Opinion ke mutabiq 8 December ko Moga mein hi joint SAD-BJP rally mein Sukhbir Singh Badal ne future SAD-BJP sarkar ke liye kai vaade kiye: saal mein 5,000 unit free bijli per ghar, Rs 3,100 mahine ki old-age pension, beghar parivaron ko paanch marla plot, aur Rs 10 lakh tak ke byaaj-mukt loan. **Ye chunavi vaade hain, sarkar ki ghoshna nahi**.`
 ],
 jargon:[['Marla','Zameen napne ki traditional ikai. Lagbhag 25 square metre.']],
 note:`Dono hisse alag-alag ek-ek source se hain. Dono ko khud dobara check kar lena.`,
 src:[['CareerIndia, 9 Dec',U.career],['Indian Opinion, 8 Dec',U.ioMoga]]},

{id:'nipah-telangana',cat:'india',day:'9 Dec',
 h:`Telangana: shak ke Nipah-related maut ke baad Karimnagar mein ehtiyaat`,
 parts:[
  `Ek hi source (CareerIndia ka school-assembly bulletin) ke mutabiq Telangana mein shak ke Nipah virus se jude maut ki khabron ke baad prashasan ne ehtiyaati kadam uthaye. Report ke mutabiq Karimnagar mein **lagbhag 55 logon ko monitoring ke liye quarantine** kiya gaya hai.`,
  `Ye "shak" ki khabar hai. Page par ye nahi likha ki Nipah ki jaanch confirm hui ya nahi, na hi kisi health official ka bayan hai. Kisi sarkari health department ya bade akhbaar se dobara check kar lena, **ghabrane ki zaroorat tab tak nahi jab tak confirm na ho**.`
 ],
 jargon:[['Nipah virus','Jaanwaron (khaaskar chamgaadad) se insaano mein pahunchne wala virus. Kuch maamlon mein gambhir bimari karta hai.'],['Quarantine','Sampark mein aaye logon ko dusron se alag rakhna taaki bimari na phaile.']],
 note:`Ek source, aur wo bhi short bulletin. Confirmation ka zikr nahi tha.`,
 src:[['CareerIndia bulletin, 9 Dec',U.career]]},

/* ---------------- DUNIYA ---------------- */
{id:'afd-saxony',card:{"style": "quote", "quote": "Profound turning point.", "by": "Chancellor Friedrich Merz", "ctx": "Saxony-Anhalt mein AfD ke Ulrich Siegmund premier chune gaye. WW2 ke baad pehli baar koi far-right party Germany ke kisi state mein sarkar chala rahi hai.", "more": "German intelligence AfD ko \"suspected extremist\" maanti hai. AfD ye label nahi maanti.", "n": 10},cat:'duniya',hero:false,day:'8-9 Dec',
 h:`Germany: Saxony-Anhalt mein AfD ka premier, WW2 ke baad pehli baar`,
 parts:[
  `10 Things ke mutabiq Saxony-Anhalt ki state assembly ne Tuesday ko **AfD ke Ulrich Siegmund (36) ko premier chuna**. Secret ballot mein doosri parties ke paanch members ne bhi unhe vote diya. September ke state election mein AfD ko 43.8% vote mile the. Euronews ki headline ke mutabiq ye **pehli baar hai jab WW2 ke baad koi far-right party** Germany ke kisi state mein sarkar chala rahi hai.`,
  `Chancellor Friedrich Merz ne ise "profound turning point" kaha. German intelligence AfD ko national level pe "suspected extremist" aur Saxony-Anhalt ki branch ko "confirmed extremist" maanti hai. **AfD is label ko nakaarti hai**.`
 ],
 gist:`Saxony-Anhalt ko ab AfD ka premier mila. Merz ne ise bada mod kaha. Party extremist label se inkaar karti hai.`,
 jargon:[['Premier','Jarman state ka mukhya (CM jaisa).'],['Far-right','Bahut zyada rashtravadi, aksar immigration-virodhi raajneeti.']],
 src:[['10 Things, 9 Dec',U.t10],['Euronews, 9 Dec',U.euro]]},

{id:'houthi-riyadh',card:{"style": "cinema", "place": "RIYADH · WEDNESDAY", "stats": [["13", "ghayal"], ["3rd", "hamla, ek hafte mein"]], "line": "Ghayal logon mein 6 foreigners hain. Houthi spokesman ne hamle se pehle evacuation ki apeal ki thi.", "n": 8},cat:'duniya',day:'9 Dec',
 h:`Riyadh ke Kingdom Tower pe Houthi missile hamla, 13 ghayal`,
 parts:[
  `Saudi Civil Defence ke hawale se 10 Things likhta hai ki Houthi ne Wednesday ko **Riyadh ke Kingdom Tower pe hamla kiya**, jisme **13 log ghayal hue**, chhah videshi. Al Jazeera ki headline bhi yehi aankda deti hai. Houthi military spokesman Yahya Saree ne hamle se pehle evacuation ki apeal ki thi.`,
  `10 Things ke mutabiq ek hafte mein Riyadh ke business centre mein kisi imarat pe **ye teesra hamla hai**, Sunday ko Faisaliah Tower pe bhi hamla hua tha. Euronews ke video headlines mein Yemen mein ek aspataal ko nuksaan aur 31 workers ke ghayal hone ki "reported" Saudi strikes ki bhi baat hai. Is page mein ye sirf headline thi, poori detail nahi.`
 ],
 jargon:[['Houthi','Yemen ka armed group jo Saudi-led coalition se ladta hai.']],
 src:[['10 Things, 9 Dec',U.t10],['Al Jazeera (headline), 9 Dec',U.aj],['Euronews, 9 Dec',U.euro]]},

{id:'iran-sanctions',card:{"style": "qa", "qa": [["Kya hua?", "US ne Iran ka tel le jaane wali companies aur shipping network pe naye sanctions lagaye."], ["US kya keh raha hai?", "Treasury Secretary Bessent ka daawa hai ki Iran ki economy tezi se collapse ho rahi hai. Ye unka claim hai."], ["Kitna asar?", "US Treasury ke estimate mein March 2027 tak Iran ka output 25% gir sakta hai."], ["Aur Iran?", "Iran ke Foreign Ministry ne in steps ko \"crime against humanity\" kaha."]], "n": 3, "ix": {"type": "bars", "title": "Iran ki economy: kisne kya andaza lagaya", "unit": "%", "items": [["IMF, 2026", -7.6, "IMF ka forecast"], ["IMF, 2027", 3.6, "IMF ka forecast"], ["US Treasury, March 2027 tak", -25, "US ka estimate. Ye unka claim hai."]]}},cat:'duniya',update:true,day:'8-9 Dec',
 h:`US ne Iran pe naye sanctions lagaye, Bessent ka 'economic collapse' ka daawa`,
 parts:[
  `10 Things (Reuters aur CNBC ke hawale se) ke mutabiq US Treasury Secretary Scott Bessent ne Tuesday ko kaha ki **Iran ki arthvyavastha ka collapse tez ho raha hai**, jab US ne Iranian tel dhone wale companies aur shipping facilitators ke network pe sanctions lagaye. Bessent ka daawa hai ki Iran ab tel export nahi kar sakta. **Ye unka claim hai**.`,
  `US Treasury ke andaze (10 Things ke hawale se) mein March 2027 tak ke saal mein **Iran ka output 25% sikud sakta hai**. IMF ne 2026 mein 7.6% sikudan aur 2027 mein 3.6% growth ka forecast diya hai. Iran ke Foreign Ministry ne in kadmon ko "crime against humanity" kaha. Bessent ne Iran ko US forces ya sahyogiyon pe hamle ki surat mein "devastating" sainya jawab ki chetavani bhi di.`
 ],
 jargon:[['Sanctions','Kisi desh ya companies pe lagaye gaye vyapaar ya paisa-sambandhi pratibandh.'],['IMF','International Monetary Fund. Duniya ki arthvyavastha ke forecast deta hai.']],
 src:[['10 Things, 9 Dec',U.t10],['Al Jazeera (headline), 9 Dec',U.aj],['Euronews (headline), 8 Dec',U.euro]]},

{id:'china-russia',cat:'duniya',day:'8 Dec',
 h:`Beijing mein Wang Yi aur Shoigu ki security baat-cheet`,
 parts:[
  `10 Things aur Al Jazeera ke mutabiq China ke Wang Yi aur Russia ke Sergei Shoigu ne Beijing mein apni **21vi strategic security consultations** ki. Russia UN, G20 aur BRICS mein zyada talmel chahta hai. Alag se China ke Chen Wenqing ke saath law enforcement aur cybersecurity pe baat hui.`,
  `Ek dilchasp farq: China ke Foreign Ministry ke mutabiq dono pakshon ne **Japan ke military build-up ka virodh kiya**, jabki Russia ke apne account mein Japan ka zikr nahi tha (10 Things).`
 ],
 src:[['10 Things, 9 Dec',U.t10],['Al Jazeera (headline), 8 Dec',U.aj]]},

{id:'pak-afg',cat:'duniya',day:'8-9 Dec',
 h:`Pakistan-Afghanistan tanav: Balochistan mein nayi jhadpein`,
 parts:[
  `Ek hi source (10 Things, France 24 aur Reuters ke hawale se) ke mutabiq Afghanistan ke Defence Ministry ne Wednesday ko kaha ki uski forces ne Balochistan mein Pakistani military aur intelligence thikaanon pe hamla kiya, jisme **24 jawan maare ya ghayal hue**. **Ye Afghan paksh ka daawa hai**, Pakistan ka jawab page mein nahi tha.`,
  `Ye uske baad aaya jab Reko Diq copper-gold khadaan pe hamle mein 8 log (3 videshi) maare gaye aur Pakistan ne airstrike kiye. Is hamle ka daawa separatist Baloch Liberation Front ne kiya. Pakistan ne India pe involvement ka aarop lagaya, **jise New Delhi ne nakaara**.`,
  `UN ke aankdon (10 Things ke hawale se) ke mutabiq October 2025 se September 2026 tak **500 se zyada civilians maare gaye** aur 1,200 se zyada ghayal hue.`
 ],
 note:`Ek source. Dono sarkaron ke daawe alag hain, dobara check kar lena.`,
 src:[['10 Things, 9 Dec',U.t10]]},

{id:'papua-unrest',cat:'duniya',mood:'serious',day:'1-9 Dec',
 h:`Indonesia ke Papua mein dashak ki sabse buri hinsa, kam se kam 64 maut`,
 parts:[
  `Ek hi source (10 Things, BBC aur RNZ ke hawale se) ke mutabiq Papua mein **kam se kam 64 log maare gaye aur 11,000 se zyada visthapit hue**. Ye pichhle dashak se zyada mein sabse buri ashaanti bataai gayi hai. Shuruaat 1 December ko Kendari mein Papuan chhatron ke dormitory pe hamle se hui, independence-anniversary ke pradarshanon ke baad.`,
  `Report ke mutabiq social media pe **jhoothe maut ke aankdon ne badle ki hinsa bhadkayi**. Adhikariyon ne 17 sandigdhon ki pehchaan ki hai.`
 ],
 note:`Ek source, aur aankde us source ke hain. Original BBC/RNZ report padh lena.`,
 src:[['10 Things, 9 Dec',U.t10]]},

/* ---------------- PAISA ---------------- */
{id:'markets-close',card:{"style": "board", "rows": [["SENSEX", "84,512", "+0.13%", "up"], ["NIFTY 50", "25,963", "+0.11%", "up"], ["NIFTY IT", "", "+1.41%", "up"], ["PSU BANK", "", "+1.36%", "up"], ["NIFTY FMCG", "", "−0.83%", "down"]], "note": "Din bhar upar-neeche ke baad market halka upar band hua. Ab sab US Fed ke faisle ka intezaar kar rahe hain, result pending.", "guess": {"q": "Sensex aaj kitne point upar band hua?", "o": ["+15", "+105", "+850"], "a": 1}, "n": 4, "ix": {"type": "intraday", "points": [["Kal ka close", 0], ["Subah 10 baje", 350], ["Aaj ka close", 105]]}},cat:'paisa',day:'9 Dec',
 h:`Sensex 105 point upar band, Nifty 25,963 pe, sabki nazar US Fed pe`,
 parts:[
  `NationPress ke mutabiq **Sensex 105.51 point (0.13%) badhkar 84,512.45 pe band hua**. Kotak Neo ke closing bell mein Sensex 84,507.89 hai, yaani 4-5 point ka farq. Dono ka matlab lagbhag ek hi hai: halka upar. **Nifty 50 dono jagah 25,963.35 pe band hua**, 28 point (0.11%) upar.`,
  {type:'facts',items:[
    {n:'84,512',u:'Sensex close (+105 pts)',k:'good',sm:true},
    {n:'25,963',u:'Nifty 50 close (+28 pts)',k:'good',sm:true},
    {n:'+1.41%',u:'Nifty IT',k:'good',sm:true},
    {n:'+1.36%',u:'Nifty PSU Bank',k:'good',sm:true},
    {n:'-0.83%',u:'Nifty FMCG',k:'bad',sm:true}]},
  `Kotak ke mutabiq Nifty ke top gainers mein Eternal, HCL Tech, Power Grid, Infosys aur BSE rahe, aur losers mein Adani Enterprises, ONGC, NTPC, Titan aur Tata Steel. **Smallcap 100 0.78% upar**, Midcap 100 0.13% neeche.`,
  `Subah (10 baje, Business Standard) Sensex 350 point upar tha, yaani din bhar ke dauran upar-neeche hua. Market ko **US Federal Reserve ke faisle ka intezaar** tha. NationPress aur Kotak dono mein 25 basis point ki hike ki ummeed likhi hai, par faisla Wednesday raat IST ko aana tha aur wo in pages mein nahi hai, toh **nateeja pending hai**.`
 ],
 gist:`Choppy din, halka upar band. IT aur PSU banks chale, FMCG kamzor. Fed ka faisla pending.`,
 jargon:[['Sensex / Nifty','BSE aur NSE ke bade shares ka index. Market ka thermometer.'],['Basis point','Byaaj dar ka sau-vaan hissa. 25 bp = 0.25%.'],['FOMC / Fed','US ka central bank jo byaaj dar tay karta hai.']],
 src:[['NationPress, 9 Dec 4pm',U.nation],['Kotak Neo, 9 Dec',U.kotak],['Business Standard (subah)',U.bs]]},

{id:'crude-gold-rupee',cat:'paisa',day:'9 Dec',
 h:`Crude $90 ke upar, gold Rs 1.29 lakh, rupee 92.5 ke aas-paas`,
 parts:[
  `Kotak Neo ke mutabiq shaam ~3:40 baje **Brent crude (Feb 2027) $90.67 per barrel**, WTI (Jan 2027) $82.28. Kotak ke hisaab se crude thoda gir kar wapas utha, Strait of Hormuz mein shipping disruption ki fikr ke saath.`,
  {type:'facts',items:[
    {n:'$90.67',u:'Brent (per barrel)',sm:true},
    {n:'₹1,29,800',u:'Gold, MCX Feb (10 g)',sm:true},
    {n:'₹1,58,700',u:'Silver, MCX Mar (kg)',sm:true},
    {n:'~92.5',u:'Rupee per US dollar (NationPress)',sm:true}]},
  `Rupee ke liye NationPress ne **~92.52 per dollar** likha hai aur Fed se pehle 92.20 se 92.95 ki range ki baat ki. Rupee ka final close in pages mein nahi tha.`
 ],
 jargon:[['Brent','Duniya bhar mein tel ka sabse jaana-mana benchmark daam.'],['MCX','India ka commodity exchange, jahan gold-silver ke futures chalte hain.']],
 src:[['Kotak Neo, 9 Dec',U.kotak],['NationPress, 9 Dec',U.nation]]},

{id:'ipo-watch',card:{"style": "bill", "title": "IPO ka din", "rows": [["Aaj khule", "InCred Holdings, Veritas Finance"], ["Doosra din", "Mehta Hitech, Milestone Gears, Mother Agri Food"], ["Aakhri din", "4 IPO"], ["Listing", "Monomark Engineering, Swara Baby Products"], ["GMP andaza", "Monomark ~19.6%, Swara ~1.2%"]], "total": ["Aaj khule", "2 naye IPO"], "foot": "GMP sirf andaza hai. Ye investment advice nahi hai.", "n": 7},cat:'paisa',day:'9 Dec',
 h:`IPO ka din: InCred Holdings aur Veritas Finance khule, do listing`,
 parts:[
  `Ek hi source (Business Standard live blog, subah 10 baje tak) ke mutabiq 9 December ko **InCred Holdings aur Veritas Finance** ke IPO subscription ke liye khule. Mehta Hitech Industries, Milestone Gears aur Mother Agri Food ka doosra din tha. Gujarat Victory Forging, Cloud Interiors, Yogiraj Powertech aur Shreyas Fabtech ka aakhri din.`,
  `Listing: Monomark Engineering aur Swara Baby Products. Grey market premium (GMP) ke hisaab se Monomark ~19.6% aur Swara ~1.2% ki listing gain ka andaza tha. **GMP sirf andaza hai**, officially listing price alag ho sakta hai. Asli listing-day ka result is page mein nahi tha.`
 ],
 jargon:[['IPO','Company pehli baar apne shares public ko bechti hai.'],['GMP','Grey Market Premium. Listing se pehle ka unofficial andaza.']],
 note:`Ek source, aur wo bhi subah ka. Ye investment salaah nahi hai.`,
 src:[['Business Standard live blog, 9 Dec',U.bs]]},

{id:'swiggy-instamart',cat:'paisa',day:'9 Dec',
 h:`Swiggy 10 chhote markets mein Instamart band karega, share ~4% sambhla`,
 parts:[
  `Ek hi source (Business Standard live blog) ke mutabiq Swiggy ne kaha ki wo **10 chhote markets mein Instamart band karega**, aur iske baad uska share **lagbhag 4% sambhal gaya**. Kaun se 10 markets hain, ye page par nahi likha tha.`
 ],
 note:`Ek source, sirf ek line. Company ka bayan khud padh lena.`,
 src:[['Business Standard live blog, 9 Dec',U.bs]]},

{id:'adb-forecast',card:{"style": "number", "big": "7.1%", "label": "FY27 GDP growth forecast", "guess": {"q": "ADB ne India ka FY27 growth forecast kitna kiya?", "o": ["5.2%", "7.1%", "9.4%"], "a": 1}, "points": ["ADB ne forecast badhaya", "Mehngai ke risk ki taraf ishara kiya", "Pichla forecast kitna tha, source mein nahi tha"], "example": "GDP growth matlab desh ki kul kamaai saal bhar mein kitni badhi.", "n": 9, "ix": {"type": "grow", "rate": 7.1}},cat:'paisa',day:'9 Dec',
 h:`ADB ne India ka FY27 growth forecast 7.1% kiya, mehngai pe chetavani`,
 parts:[
  `Ek hi source (UNI ke 2 baje ke digest ka teaser) ke mutabiq ADB ne India ka **FY27 GDP growth forecast badhakar 7.1% kiya** aur inflation ke jokhim ki taraf ishara kiya. Digest paywall ke peeche hai, isliye pichhla forecast kitna tha, ya kya jokhim bataye gaye, ye mujhe nahi mila. Ye bhi teaser mein tha ki banks **Rs 500 tak ke payments pe SMS alert** January 2027 se band karenge, par detail nahi mili, isliye us pe likha nahi.`
 ],
 jargon:[['ADB','Asian Development Bank.'],['GDP growth','Desh ki arthvyavastha ka saal-dar-saal badhna.']],
 note:`Ek source, sirf teaser. Poori report khud dekhni hogi.`,
 src:[['UNI digest, 9 Dec',U.uniDig]]},

/* ---------------- TECH ---------------- */
{id:'nvidia-huang',card:{"style": "chat", "chat": [["c", "Nvidia mein drama khatam?"], ["c", "Board ne sab ki ek rai se Jensen Huang ko dobara CEO, president aur director bana diya."], ["u", "Toh sab theek ho gaya?"], ["c", "Poora nahi. Nvidia apni quarterly 10-Q filing ki deadline miss karega, aur share us din 7.8% gira."], ["c", "Board ki jaanch abhi chal rahi hai."]], "n": 5},cat:'tech',day:'27 Nov-4 Dec',
 h:`Nvidia: Jensen Huang CEO ke roop mein wapas, par 10-Q mein deri`,
 parts:[
  `TechRepublic (27 Nov) ke mutabiq Nvidia ke board ne **Jensen Huang ko CEO, president aur director ke roop mein ek-mat se bahal kiya**. Page ke mutabiq ye US adhikariyon, nivesh karne walon aur tech leaders ki lobbying ke baad hua. Foreign intelligence ke dwara targeting ki ek swatantra jaanch abhi khuli hai.`,
  `Techmeme (4 Dec, CNBC ke hawale se): Nvidia ne kaha ki wo apna **10-Q filing deadline chook jayega** aur SEC se extension maanga, jabki board Huang ke staffers ke saath relationships ki jaanch kar raha hai. **NVDA us din 7.8% gira**.`
 ],
 gist:`Huang wapas CEO. Board ki jaanch jaari, quarterly filing late.`,
 jargon:[['10-Q','US listed companies ki quarterly financial report.'],['SEC','US ka share-market regulator.']],
 note:`Dono pages aggregator hain. Original CNBC report khud dekh lena.`,
 src:[['TechRepublic, 27 Nov',U.trWeek],['Techmeme, 4 Dec',U.tm]]},

{id:'tidal-ai',cat:'tech',day:'9 Dec',
 h:`Tidal 9 December se poori tarah AI-generated tracks hatana shuru karega`,
 parts:[
  `Ek hi source (TechRepublic, 27 Nov) ke mutabiq Tidal 9 December se **poori tarah AI-generated tracks hatayega** aur naye tracks reject karega. **AI-assisted music allowed rahega**. Tidal ke music lead Robert Andersen ke mutabiq 2027 ki shuruaat tak lagbhag 2.9 crore (29 million) aise tracks hatenge. Ye plan hai, aaj se lagu hua ya nahi, mujhe confirm nahi hua.`
 ],
 note:`Ek source, aur plan 27 November ka hai.`,
 src:[['TechRepublic, 27 Nov',U.trWeek]]},

{id:'nothing-ai-device',cat:'tech',day:'Dec',
 h:`Nothing ka pehla 'AI-native' device December mein aane wala`,
 parts:[
  `TechRepublic (6 Nov) ke mutabiq Nothing ke CEO Carl Pei ne 4 November ko kaha tha ki unka **pehla AI-native product** "agle mahine" ship hoga. Page ke mutabiq ye **productivity tool hai, AI companion nahi**, aur isme koi naya screen nahi hai.`,
  `Naam, design, daam, features, ya ye Nothing phone pe chalega ya nahi, kuch confirm nahi hua. Glasses ya wearable hone ki baatein **sirf afwaah hain**, page khud kehta hai ki iski pushti nahi.`
 ],
 note:`Ek source, 6 November ka. Launch ki asli date aur details abhi pakki nahi.`,
 src:[['TechRepublic, 6 Nov',U.trNothing]]},

{id:'gemini-mac',cat:'tech',day:'Nov',
 h:`Google Gemini ab Mac pe desktop control karega aur dukaanon ko phone bhi lagayega (US mein)`,
 parts:[
  `TechRepublic (27 Nov) ke mutabiq Gemini ka Mac app English mein US mein roll out ho raha hai, jo **desktop control kar sakta hai**. Iske liye Apple silicon Mac, macOS Sequoia 15 ya naya, aur Google AI Plus/Pro/Ultra subscription chahiye.`,
  `Alag se, eligible US users **Gemini se local businesses ko call karwa sakte hain**, inventory check ya appointment ke liye. Har call se pehle user share ki jaane wali details approve karta hai. **India mein ye kab milega, page mein nahi tha**.`
 ],
 note:`Ek source. US-only features hain.`,
 src:[['TechRepublic, 27 Nov',U.trWeek]]},

{id:'openai-revenue',cat:'tech',day:'4 Dec',
 h:`WSJ sources: OpenAI ka annualized revenue $50 billion pe atka`,
 parts:[
  `Techmeme (4 Dec) ke mutabiq WSJ ke sources ka kehna hai ki OpenAI ne November **$50 billion annualized revenue** pe khatam kiya, jo do mahine pehle ke lagbhag barabar hai aur apne quarterly outlook se **lagbhag 20% kam**. Bloomberg ke hawale se ek internal memo mein IPO se pehle "time-discounted revenue" pe focus ki baat bhi hai.`
 ],
 jargon:[['Annualized revenue','Abhi ki kamaai ko poore saal ke hisaab se badhakar nikaala hua aankda.']],
 note:`Ek aggregator page, sources ke hawale se. OpenAI ne in aankdon ki pushti is page mein nahi ki.`,
 src:[['Techmeme, 4 Dec',U.tm]]},

{id:'tsmc-phoenix',cat:'tech',day:'4 Dec',
 h:`TSMC Phoenix mein $100 billion ka aur nivesh karega`,
 parts:[
  `Techmeme (4 Dec, CNBC ke hawale se) ke mutabiq TSMC ne Phoenix campus ke paanchve phase ke groundbreaking pe **additional $100 billion ke nivesh** ka elaan kiya.`
 ],
 note:`Ek aggregator headline, poora article nahi.`,
 src:[['Techmeme, 4 Dec',U.tm]]},

/* ---------------- KHEL ---------------- */
{id:'chess-wcc',card:{"style": "deck", "vs": [["Gukesh", 5], ["Sindarov", 6]], "guess": {"q": "11 game ke baad score kya hai?", "o": ["Gukesh 6–5 aage", "Sindarov 6–5 aage", "6–6 barabar"], "a": 1}, "lines": ["Gukesh ne game 11 jeeta", "14 game ka match, 3 game baaki", "Game 12 ka result pending"], "n": 6, "ix": {"type": "chess", "a": ["Gukesh", 5], "b": ["Sindarov", 6], "left": 3, "total": 14}},cat:'khel',day:'8 Dec',
 h:`World Chess Championship: Gukesh ne game 11 jeeta, Sindarov ab bhi 6-5 se aage`,
 parts:[
  `NewsOnAir ke mutabiq Geneva mein **D Gukesh ne game 11 mein Javokhir Sindarov ko haraya**. 14 game ke match mein **Sindarov abhi bhi 6-5 se aage hai**. Game 10 draw raha tha, jab Sindarov 6-4 se aage tha.`,
  {type:'facts',items:[
    {n:'6-5',u:'Sindarov aage, 14 mein se 11 game ke baad',sm:true},
    {n:'3',u:'game baaki (12, 13, 14)'}]},
  `Game 12 ka result in sources mein nahi tha, toh **match abhi pending hai**.`
 ],
 jargon:[['Classical game','Lambe time control wala chess game, jisme ek game kai ghante chal sakta hai.']],
 src:[['NewsOnAir, game 11',U.noaChess11],['NewsOnAir, game 10',U.noaChess10],['CareerIndia, 9 Dec',U.career]]},

{id:'sa-test-women',cat:'khel',update:true,day:'9 Dec',
 h:`India Women vs South Africa Women: Gqeberha mein akela Test aaj se`,
 parts:[
  `ESPN ke schedule ke mutabiq India Women aur South Africa Women ka akela Test St George's Park, Gqeberha mein **9-12 December** ko hai, shuruaat 10:00 local (**1:30 PM IST**) pe. Wikipedia bhi yehi dates deta hai. **Result pending hai**, mere paas tak koi score nahi tha.`
 ],
 src:[['ESPN',U.espn],['Wikipedia (schedule)',U.wiki]]},

{id:'bwf-finals',cat:'khel',day:'9 Dec',
 h:`BWF World Tour Finals: Lakshya Sen aur PV Sindhu ka abhiyan aaj se`,
 parts:[
  `NewsOnAir ke mutabiq Guangdong, China mein BWF World Tour Finals 9 December se shuru. **Lakshya Sen ka pehla match Thailand ke Kunlavut Vitidsarn se**, aur **PV Sindhu ka China ki Chen Yufei se**. Dono ke result pending hain, page par koi score nahi tha.`
 ],
 note:`Ek source, subah-dopahar ka preview.`,
 src:[['NewsOnAir, 9 Dec',U.noaBwf]]},

{id:'guwahati-masters',cat:'khel',day:'6 Dec',
 h:`Isharani Baruah ne Guwahati Masters (Super 100) jeeta`,
 parts:[
  `NewsOnAir ke mutabiq Isharani Baruah ne women's singles final mein apni hi desh ki **Tanvi Sharma ko 21-15, 21-12 se haraya**. Ye unka **pehla Super 100 title** hai. Men's singles mein Rounak Chouhan runner-up rahe.`
 ],
 note:`Ek source.`,
 src:[['NewsOnAir, 6 Dec',U.noaIsha]]},

{id:'asian-rowing',cat:'khel',day:'6-7 Dec',
 h:`Pune mein Asian Rowing Championships: India ke 7 din mein 14 medal`,
 parts:[
  `NewsOnAir ke do reports ke mutabiq 6 December ko **India ne 7 medal jeete (2 gold, 2 silver, 3 bronze)**. Aakhri din, 7 December ko, 5 silver aur 2 bronze aaye, koi gold nahi. Dono dinon ko jodein toh **14 medal, 2 gold ke saath**. Ye jod maine kiya hai, kisi report ne poore championship ka total nahi diya, aur pehle ke dinon ke medal in reports mein nahi the.`
 ],
 note:`Dono report ek hi outlet ki hain. 14 ka aankda sirf in do dinon ka hai.`,
 src:[['NewsOnAir, 6 Dec',U.noaRow1],['NewsOnAir, 7 Dec',U.noaRow2]]},

{id:'gyaneshwari-lift',cat:'khel',day:'9 Dec',
 h:`Gyaneshwari Yadav ne Doha mein 53kg mein teen national record banaye`,
 parts:[
  `NewsOnAir ke mutabiq 2028 LA Olympics ke IWF Qualifier 1 (Doha) mein Gyaneshwari Yadav ne women's 53kg mein **teen national record banaye**: **total 203 kg**, jisme snatch mein 91 kg.`
 ],
 note:`Ek source. Medal ya qualification ka status page par nahi tha.`,
 src:[['NewsOnAir, 9 Dec',U.noaLift]]}
];

var DIGEST = [
  ['odisha-hooch','india','Odisha mein zehreeli sharab se 42 maut, aaj BJD ka bandh'],
  ['iran-sanctions','duniya','US ke naye Iran sanctions, Bessent ka collapse ka daawa'],
  ['markets-close','paisa','Sensex 105 point upar, sabki nazar US Fed pe'],
  ['nvidia-huang','tech','Nvidia mein Huang wapas CEO, filing mein deri'],
  ['chess-wcc','khel','Gukesh ne game 11 jeeta, Sindarov 6-5 se aage']
];
