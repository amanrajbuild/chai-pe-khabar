/* Daily content for Chai Pe Khabar. The layout in index.html never changes;
   a daily refresh rewrites ONLY this file. See REFRESH.md for the schema and rules. */
var EDITION = {
  date: '2026-12-02',   // ISO date of this edition (required)
  stamp: 'Budhvaar, 2 December 2026 · update shaam 7 baje tak',
  note: 'Ye pehla version hai. Khabrein 1 aur 2 December 2026 ke sources se hain, 2 December ki shaam tak ki. Jis khabar pe \'Ek hi source\' likha hai, wo sirf ek jagah mili, toh usse thoda sambhal ke padhna.'
};

var U = {
  prs:'https://prsindia.org/billtrack/the-delimitation-second-bill-2026',
  scroll:'https://scroll.in/latest/1097464/updates-delimitation-bills-tabled-in-rajya-sabha-day-after-lok-sabha-votes-in-favour',
  ratify:'https://mpsolutionsindia.com/articles/delimitation-bill-what-next-rajya-sabha-two-thirds-state-ratification-2026.html',
  dyn:'https://www.dynamitenews.com/national/delimitation-bill-nda-175-votes-rajya-sabha-constitution-132nd-amendment-bill',
  nation:'https://www.nationpress.com/national/pm-modi-to-address-rajya-sabha-on-delimitation',
  scrollSC:'https://scroll.in/latest/1097454/delimitation-bill-sc-directs-maharashtra-not-to-obstruct-injured-congress-mps-travel-to-delhi',
  scrollBuy:'https://scroll.in/latest/1097461/delimitation-thousands-of-crores-spent-to-buy-mps-and-pass-bill-in-lok-sabha-alleges-opposition',
  digest:'https://indianopinion.org/today-in-india-2-december-2026',
  theprint1st:'https://theprint.in/india/governance/a-modi-govt-constitutional-amendment-bill-falls-for-the-1st-time-in-12-yrs-how-it-happened/2907773/',
  outlookBurn:'https://www.outlookindia.com/amp/story/elections/delimitation-row-recasts-tamil-nadu-poll-narrative-as-south-pushes-back',
  aa:'https://www.aa.com.tr/en/world/morning-briefing-dec-1-2026/4143449',
  t10:'https://www.10things.news/p/10-things-global-news-1st-december-21e',
  ctv:'https://www.ctvnews.ca/world/mideast-conflict/article/iran-war-mediators-focus-on-reopening-strait-of-hormuz',
  aj:'https://aljazeera.com/news/2026/11/4/iran-says-us-reply-to-hormuz-plan-unconvincing-trump-confirms-strikes',
  bs:'https://www.business-standard.com/amp/markets/news/stock-market-live-december-1-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-ipo-today-126120100091_1.html',
  bb:'https://www.bankbazaar.com/finance-tools/emi-calculator/monetary-policy.html',
  neuron:'https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/',
  oneindia:'https://www.oneindia.com/sports/cricket/ipl-2027-retained-players-list-full-squads-of-all-10-teams-and-remaining-purse-8262435.html',
  uni:'https://www.uniindia.com/sports/ipl-2027-kohli-rohit-bumrah-headline-retentions-as-10-teams-spend-rs-1002-crore/249042',
  mykhel:'https://www.mykhel.com/cricket/ipl-2027-retention-list-full-list-of-players-retained-by-teams-ahead-of-mini-auction-459329.html',
  news24:'https://news24online.com/sports/cricket/ipl-retention-last-date-how-many-players-can-franchises-retain-before-december-16-mini-auction/953881/',
  dchron:'https://www.deccanchronicle.com/amp/sports/ipl-2027-10-franchises-announce-final-list-of-retained-players-2005466',
  esquire:'https://www.esquireindia.co.in/culture/sports/ipl-2027-retention-list-retained-released-players-remaining-purse-ms-dhoni-csk-mitchell-starc-dc-travis-head-srh-ajinkya-rahane-kkr-ipl-auction',
  iccW:'https://www.icc-cricket.com/news/india-name-squads-for-multi-format-tour-of-south-africa',
  noaW:'https://newsonair.gov.in/indian-women-squad-for-south-africa-tour-announced-smriti-mandhana-named-captain-for-all-three-formats/',
  outW:'https://www.outlookindia.com/sports/cricket/india-vs-south-africa-women-test-odi-t20i-series-squad-announced',
  iccM:'https://www.icc-cricket.com/news/india-announce-schedule-for-blockbuster-home-season'
};

var STORIES = [
/* ---------------- INDIA ---------------- */
{id:'delimitation',cat:'india',hero:true,mood:'live',day:'2 Dec',
 h:`Delimitation bill: Lok Sabha mein pass, ab Rajya Sabha ki baari`,
 parts:[
  `Pehle seedha matlab. Delimitation ka matlab hai constituencies ka naksha dobara banana, yaani kaun sa ilaaka kis MP ya MLA ke under aayega. Is bill mein teen bade kaam hain: Lok Sabha ki seats 543 se badhakar 824 karna, naye nakshe banana, aur women ke liye 33% reservation ko is process se jodna. Har Vidhan Sabha ki seats bhi 50% badhengi.`,
  {type:'pizza',cap:`Slices abhi ke state shares hain (1971 ki population wala baantwara). Button dabao: pizza 50% bada hota hai, par slices ka ratio wahi rehta hai. Chhote states 'baaki' mein hain.`},
  `Kal, 1 December ko, Lok Sabha mein bill 363 vs 166 se pass hua. 354 vote chahiye the, yaani 9 zyada mile. April mein yehi cheez 54 vote kam padne se gir gayi thi. Aaj Rajya Sabha mein 16 ghante ki debate hai. Wahan 244 mein se 163 vote chahiye. PM Modi ke aaj bolne ki ummeed thi (Nation Press). Shaam 7 baje tak mujhe final vote ka result nahi mila, aur ek source ke mutabiq vote 3 December ko ho sakta hai.`,
  {type:'meter',total:244,
   segs:[{v:152,c:'var(--ink)',l:'NDA ke apne',t:'152'},{v:23,c:'var(--accent)',l:'Support ki ummeed (andaza)',t:'~23'},{v:69,c:'var(--line)',l:'Baaki',t:'69'}],
   th:{v:163,l:'163 chahiye'},
   cap:`Rajya Sabha mein abhi 244 MPs hain (ek seat khaali), toh do-tihai ke liye 163 vote chahiye. NDA ke paas 152 hain. Dynamite News ke mutabiq DMK (8 MPs), YSRCP (4) aur kuch independents ke saath NDA 175 tak pahunch sakta hai. Ye andaza hai, final vote nahi.`},
  `Ab twist. Naye bill mein har state ka hissa 1971 ki population wala hi rahega, 2051 tak. Pizza bada hoga, par slices ka ratio nahi badlega. Scroll ke mutabiq yeh DMK jaisi parties ki maang poori karta hai, aur DMK ne kal bill ke favour mein vote kiya. Dikkat kisko? PRS ka kehna hai ki UP aur Bihar jaise states, jinki population tezi se badhi, unhe apni population ke hisaab se kam seats milengi. Women ka 33% quota 15 saal ke liye hoga aur delimitation ke baad lagu hoga, 2027 ki census ka wait nahi karega.`,
  `Ek step aur baaki hai. Jo amendment states ke representation ko chhoota hai, use Rajya Sabha ke baad kam se kam aadhe states ki Vidhan Sabhaon se bhi manzoori leni padti hai, tab President ke paas jaata hai. Iska koi fixed deadline nahi hai. Ye baat mujhe ek hi source (mpsolutionsindia) mein mili, toh aage ke updates pe nazar rakhna.`,
  {type:'diverge',left:'Population ke hisaab se kam mila',right:'Zyada mila',
   items:[{l:'Tamil Nadu',v:16},{l:'Kerala',v:9},{l:'Andhra Pr.',v:8},{l:'W. Bengal',v:6},{l:'Odisha',v:5},{l:'Uttar Pr.',v:-17},{l:'Bihar',v:-15},{l:'Rajasthan',v:-10},{l:'Madhya Pr.',v:-7}],
   cap:`PRS ka andaza: agar 824 seats 2027 ki projected population ke hisaab se bantti, toh har state ko kitni milti. Bill mein jitni milti hain, unka farq yahan hai. Sirf 5 ya usse bade farq dikhaye hain.`}
 ],
 gist:`Seats 543 se 824. States ka hissa 2051 tak freeze. Women quota delimitation ke baad lagu. Rajya Sabha mein 163 vote chahiye, result aana baaki. Uske baad states ki manzoori bhi.`,
 jargon:[
  ['Delimitation','Constituencies ki seemayein dobara tay karna, taaki har seat pe lagbhag barabar log hon.'],
  ['Do-tihai (2/3) majority','Samvidhan badalne wale bill ke liye sirf aadhe se zyada MPs kaafi nahi. Do-tihai MPs ka saath chahiye.'],
  ['2051 tak freeze','States ke beech Lok Sabha seats ka baantwara 2051 tak nahi badlega, chahe kisi state ki population kitni bhi badhe.'],
  ['Census 2011','Agar bill abhi lagu hua toh naye nakshe 2011 ki census se bante hain. Sarkar chahe toh 2027 ki census ka wait bhi kar sakti hai (PRS).'],
  ['State ratification','Kuch constitutional badlaavon ke liye aadhe se zyada states ki Vidhan Sabhaon ko bhi haan kehna padta hai.'],
  ['Delimitation Commission','Ek panel jo naye nakshe banata hai. Iske chairperson Supreme Court ke (purane ya maujooda) judge hote hain.']
 ],
 src:[['PRS (poora analysis)',U.prs],['Scroll live updates',U.scroll],['Dynamite News (NDA ke numbers)',U.dyn],['Nation Press (Modi ka time)',U.nation],['MP Solutions (state ratification)',U.ratify]]},

{id:'vote-drama',cat:'india',day:'1-2 Dec',
 h:`Vote se pehle ka drama: flights, hospital aur ilzaam`,
 parts:[
  {type:'meter',total:543,
   segs:[{v:363,c:'var(--good)',l:'Favour',t:'363'},{v:166,c:'var(--bad)',l:'Khilaf',t:'166'},{v:1,c:'var(--ink-2)',l:'Abstain',t:'1'},{v:13,c:'var(--line)',l:'Gair-haazir',t:'13'}],
   th:{v:354,l:'354 chahiye the'},
   cap:`1 December ko Lok Sabha ka vote. 530 MPs ne vote kiya, do-tihai ke liye 354 chahiye the (Scroll). Gair-haazir ka aankda Wikipedia se.`},
  `Bill jitna bada, drama utna bada. Rahul Gandhi ne Lok Sabha mein kaha ki Congress MP Prashant Padole ko vote se pehle Nagpur airport pe roka gaya. Amit Shah ne kaha ki unhone kisi ko nahi roka. Samajwadi Party ka dawa hai ki unke MP Rambhual Nishad ko Ghaziabad mein detain kiya gaya, par Ghaziabad Police ko iska koi saboot nahi mila.`,
  `Supreme Court ne Maharashtra ko kaha ki ek ghayal Congress MP ka Delhi aana na roke, aur Congress ka aarop hai ki phir bhi flight roki gayi. Supriya Sule ne Rahul Gandhi ki us baat ko galat bataya ki unpe dabaav daala gaya. TMC ki Sajda Ahmed vote ke din AIIMS mein admit thi. Opposition ye bhi keh raha hai ki MPs 'khareedne' mein hazaron crore lage. Ye sab aarop hain. Sarkar ka paksh in sources mein sirf Amit Shah ke inkaar tak mila, toh poori tasveer abhi baaki hai.`
 ],
 gist:`Vote se pehle kai MPs ko rokne ke aarop lage, sarkar ne inkaar kiya. Aarop abhi sirf aarop hain.`,
 jargon:[
  ['Abstain','Na favour mein, na khilaf. Vote hi na dena.'],
  ['Detain','Police ka kisi ko kuch der ke liye apni hirasat mein rakhna, bina girftaar kiye.']
 ],
 src:[['Scroll: SC aur ghayal MP',U.scrollSC],['Scroll: khareedne ka aarop',U.scrollBuy],['Today in India digest',U.digest]]},

{id:'april-vs-dec',cat:'india',day:'1 Dec',
 h:`April mein fail, December mein pass. Beech mein kya badla?`,
 parts:[
  {type:'facts',items:[
    {n:298,u:'vote favour mein, 17 April (54 kam pade, bill gira)',k:'bad'},
    {n:363,u:'vote favour mein, 1 December (9 zyada mile, bill pass)',k:'good'},
    {n:'2051',u:'tak states ka hissa freeze (naye bill mein)'}]},
  `17 April ko yehi bill Lok Sabha mein 54 vote kam padne se gir gaya tha, 298 favour mein aur 230 khilaf. ThePrint ke mutabiq 12 saal mein pehli baar Modi sarkar ka koi constitutional amendment bill gira tha. 30 November ko naya version aaya, aur do cheezein alag thi.`,
  `Pehli: states ka hissa 2051 tak freeze. Doosri: DMK ab saath. April mein Tamil Nadu ke tab ke CM Stalin ne bill ki copy jalakar protest kiya tha. Ab DMK ne favour mein vote kiya. Scroll ke mutabiq naye guarantees DMK jaisi parties ki maang poori karte hain.`
 ],
 gist:`April wale bill se South ko hissa ghatne ka darr tha. Naye mein hissa freeze hai, aur DMK ne favour mein vote kiya.`,
 jargon:[['Freeze','Kuch bhi badalne se rok dena. Yahan: states ke beech seats ka baantwara jaisa hai waisa hi rahega.']],
 src:[['ThePrint',U.theprint1st],['Scroll',U.scroll],['Outlook (Stalin ka protest)',U.outlookBurn]]},

{id:'zakir-naik',cat:'india',day:'1 Dec',
 h:`Zakir Naik ko court ne 'fugitive economic offender' declare kiya`,
 parts:[
  {type:'facts',items:[
    {n:193,pre:'₹',suf:' crore',u:'ka money laundering case'},
    {n:50.49,d:2,pre:'₹',suf:' crore',u:'ki properties ED ne attach ki hain'}]},
  `Mumbai ki ek special PMLA court ne Zakir Naik ko 'fugitive economic offender' (bhagoda aarthik apradhi) declare kar diya. Case 193 crore rupaye ke money laundering ka hai. ED ab tak 50.49 crore ki properties attach kar chuki hai. Aam taur pe aise declaration ke baad court ki order se properties zabt ki ja sakti hain.`
 ],
 gist:`Court ne Zakir Naik ko bhagoda aarthik apradhi maana. Case 193 crore ke money laundering ka hai.`,
 jargon:[
  ['PMLA','Money laundering rokne wala kanoon.'],
  ['ED','Enforcement Directorate. Paise se jude bade crimes ki jaanch karne wali agency.'],
  ['Fugitive economic offender','100 crore ya usse bade aarthik case mein aisa aaropi jo court ke saamne aane se bachta hai.']
 ],
 src:[['Today in India digest',U.digest]]},

{id:'mp-accident',cat:'india',mood:'serious',day:'1 Dec',
 h:`Madhya Pradesh mein sadak haadsa, kam se kam 26 logon ki jaan gayi`,
 parts:[
  {type:'facts',items:[{n:26,u:'logon ki maut (kam se kam)',k:'bad'},{n:12,u:'zakhmi'}]},
  `Anadolu Agency ki morning briefing ke mutabiq Madhya Pradesh mein ek sadak haadse mein kam se kam 26 logon ki jaan gayi aur 12 zakhmi hue. Is source mein haadse ki jagah ya gaadi ki detail nahi thi, isliye yahan bhi nahi likh raha.`
 ],
 src:[['Anadolu Agency briefing',U.aa]]},

{id:'hormuz-tanker',cat:'india',day:'1 Dec',
 h:`Hormuz ke paas tanker pe drone, 10 Indian sailors safe`,
 parts:[
  {type:'strait',cap:`Schematic hai, asli map nahi. Jahaz aur nishaan sirf samajhne ke liye.`},
  `1 December ko Liberia ke jhande wale crude tanker MT LEADER pe Hormuz se nikalte waqt ek drone ne nishana banaya. Jahaz mein 10 Indian crew member the aur sabhi safe hain. Drone kahan se aaya, ye abhi nahi bataya gaya.`,
  `Hormuz ek patla samundri raasta hai jahan se jung se pehle duniya ka lagbhag 20% tel guzarta tha. February ke aakhir mein US aur Israel ke Iran pe hamlon ke baad se is raaste pe dono taraf se rok-tok chal rahi hai. Baatcheet ka lamba daur chala, par November ke shuru tak koi deal nahi hui thi.`
 ],
 gist:`10 Indian sailors safe hain. Hormuz abhi bhi is jung ka sabse nazuk raasta hai.`,
 jargon:[
  ['Strait','Do bade samundron ko jodne wala patla paani ka raasta.'],
  ['Crude oil','Kachha tel, jise refine karke petrol-diesel banta hai.'],
  ['Blockade','Kisi jagah ya raaste ko jahazon ke liye band kar dena.']
 ],
 src:[['Today in India digest',U.digest],['CTV News (Hormuz ka background)',U.ctv],['Al Jazeera (4 Nov)',U.aj]]},

/* ---------------- DUNIYA ---------------- */
{id:'iran-economy',cat:'duniya',day:'1 Dec',
 h:`Iran: rial record low pe, upar se US data centres ki dhamki`,
 parts:[
  {type:'facts',items:[
    {n:'30 lakh',u:'rial = 1 US dollar (naya record low)',k:'bad'},
    {n:'23%',u:'naujawan berozgaar (kul berozgari 9% se upar)'},
    {n:'2 ghante',u:'bijli cut, hafte mein 3 din (Tehran)'}]},
  `Iran ne dhamki di hai ki agar US phir se military action karta hai toh woh Middle East mein US companies ke data centres ko nishana bana sakta hai. Uska kehna hai ki isse aisa aarthik sankat aayega jo 1929 ke Wall Street crash se bhi bada hoga. Ye abhi dhamki hi hai.`,
  `Ghar ki halat bhi theek nahi. Iran ki currency rial ek aur record low pe hai, yaani ek dollar ke liye 30 lakh rial. Berozgari 9% se upar hai, naujawanon mein 23%. Tehran mein hafte mein teen din do-do ghante ki bijli katauti shuru ho gayi hai.`
 ],
 gist:`Iran ki currency record low pe hai, aur US companies ke data centres ko nishana banane ki dhamki di gayi hai.`,
 jargon:[
  ['Rial','Iran ki currency.'],
  ['Data centre','Computers se bhari badi building jahan internet, apps aur AI chalte hain.'],
  ['1929 ka crash','America ke share bazaar ka sabse mashhoor crash, jiske baad Great Depression aayi.']
 ],
 src:[['Anadolu Agency',U.aa],['10 Things Global News',U.t10]]},

{id:'israel-deadline',cat:'duniya',day:'1 Dec',
 h:`Israel mein nayi sarkar ka deadline, aur Trump ne Iran pe naye hamle rok rakhe hain`,
 parts:[
  {type:'timeline',items:[
    {d:'2026-12-06',t:'Gadi Eisenkot ke paas Israel mein sarkar banane ki deadline'},
    {d:'2026-12-20',t:'Agar 14 din ka extension mila toh nayi deadline (6 Dec + 14 din)'}]},
  `Trump ne kaha hai ki jab tak Israel mein nayi sarkar nahi banti, woh Israel ko Iran pe naye strikes ki ijazat nahi dete. Sarkar banane ki zimmedari Gadi Eisenkot ke paas hai. Unke paas 6 December tak ka time hai, aur 14 din ka extension mil sakta hai. Isliye agle kuch din dhyan se dekhne layak hain. Ye khabar mujhe ek hi source mein mili, toh pakka maanne se pehle dobara check kar lena.`
 ],
 gist:`6 December tak Israel mein sarkar banni hai. Tab tak Trump ne naye Israeli strikes ko green signal nahi diya.`,
 jargon:[['Government formation','Chunav ke baad partiyon ka milkar aisa gathbandhan banana jiske paas sansad mein bahumat ho.']],
 src:[['10 Things Global News',U.t10]]},

{id:'kim-china',cat:'duniya',day:'30 Nov-1 Dec',
 h:`Kim Jong Un pehli baar state visit pe China`,
 parts:[
  {type:'ring',p:98,label:'98%',text:`North Korea ke official vyapaar ka lagbhag itna hissa 2025 mein China ke saath hua.`,aria:`98 pratishat`},
  `Kim Jong Un private train se Pyongyang se nikle aur lagbhag aadhi raat ko China mein ghuse. Ye unki China ki pehli state visit hai, aur Xi Jinping ke bulave pe ho rahi hai. Ek number sab kuch bata deta hai: 2025 mein North Korea ka lagbhag 98% official vyapaar China ke saath tha.`
 ],
 gist:`Kim ki China yatra, aur North Korea ka lagbhag poora vyapaar China se hi hota hai.`,
 jargon:[['State visit','Kisi desh ke head ka sarkari, bahut formal daura.']],
 src:[['Anadolu Agency',U.aa],['10 Things Global News',U.t10]]},

{id:'spain',cat:'duniya',day:'1 Dec',
 h:`Spain: Sanchez ne party leader ka pad chhoda, PP aur Vox ke paas bahumat`,
 parts:[
  {type:'meter',total:350,
   segs:[{v:132,c:'var(--c)',l:'PP',t:'132'},{v:52,c:'var(--c)',o:'.55',l:'Vox',t:'52'},{v:166,c:'var(--line)',l:'Baaki',t:'166'}],
   th:{v:176,l:'176 se bahumat'},
   cap:`Spain ki sansad mein 350 seats hain. PP aur Vox milkar 184 tak pahunchti hain.`},
  `Spain ke chunav mein Pedro Sanchez ki Socialist party haar gayi. Sanchez ne party leader ka pad chhod diya aur apni sansad seat bhi nahi lenge. Jeet Alberto Nunez Feijoo ki PP ki hui: 132 seats. Vox ko 52 mili. Dono ko jodo toh 184, aur sarkar ke liye 176 chahiye. Ab gathbandhan ki baatcheet shuru ho rahi hai.`
 ],
 jargon:[
  ['Coalition','Do ya zyada partiyon ka milkar sarkar banana.'],
  ['Acting PM','Kaam chalau PM, jo naya PM chune jaane tak kaam sambhalta hai.']
 ],
 src:[['Anadolu Agency',U.aa],['10 Things Global News',U.t10]]},

{id:'sweden',cat:'duniya',day:'1 Dec',
 h:`Sweden mein 78 din baad PM mil gaya, 158 khilaf vote ke baad bhi`,
 parts:[
  {type:'meter',total:349,
   segs:[{v:158,c:'var(--bad)',l:'Khilaf',t:'158'},{v:63,c:'var(--ink-2)',o:'.6',l:'Vote nahi diya',t:'63'},{v:127,c:'var(--good)',l:'Favour',t:'127'},{v:1,c:'var(--line)',l:'Gair-haazir',t:'1'}],
   th:{v:175,l:'175 khilaf = PM nahi'},
   cap:`Sweden ki sansad mein 349 MPs hain. Khilaf 158 the, rokne ke liye 175 chahiye the.`},
  `Sweden ki sansad ne Ulf Kristersson ko teesri koshish mein phir PM chuna. 78 din se atka hua tha. Vote the: 127 favour, 158 khilaf, 63 ne vote nahi diya. Hairat ki baat? Khilaf zyada the, phir bhi woh jeet gaye. Wajah: Sweden mein PM tab tak chun liya jaata hai jab tak aadhe se zyada MPs, yaani 175 ya usse zyada, khilaf vote na karein.`
 ],
 src:[['Anadolu Agency',U.aa]]},

{id:'sarkozy',cat:'duniya',day:'1 Dec',
 h:`Sarkozy ki 5 saal ki sazaa appeal mein bhi barkarar`,
 parts:[
  {type:'facts',items:[
    {n:'5 saal',u:'ki sazaa appeal mein bhi barkarar'},
    {n:'3',u:'aur aaropon se bari'},
    {n:'5 saal',u:'ka voting ban, turant lagu'}]},
  `France ke purv president Nicolas Sarkozy pe aarop tha ki unke 2007 ke chunav prachar mein Libya se paisa aaya. Appeals court ne criminal conspiracy mein unhe doshi maana aur 5 saal ki sazaa barkarar rakhi. Teen aur aaropon se woh bari ho gaye. Saath mein 5 saal ke voting ban ka order turant lagu hua.`
 ],
 jargon:[
  ['Criminal conspiracy','Milkar kisi galat kaam ki saazish rachna.'],
  ['Appeals court','Woh court jahan niche ki court ke faisle ko chunauti di jaati hai.']
 ],
 src:[['Anadolu Agency',U.aa],['10 Things Global News',U.t10]]},

{id:'russia-front',cat:'duniya',day:'1 Dec',
 h:`Russia ke aas-paas: Estonia ne border band ki, Ukraine mein bijli pe hamle`,
 parts:[
  {type:'facts',items:[
    {n:'6 mahine',u:'Estonia ne Russia border ke sadak aur paidal raaste band kiye (kam se kam)'},
    {n:79,u:'baar ek hafte mein Ukraine ke energy dhaanche pe hamle (Ukraine ke mutabiq)',k:'bad'}]},
  `Estonia ne Russia se lagi apni border ke saare sadak aur paidal raaste kam se kam 6 mahine ke liye band kar diye. Wajah: ek drone factory pe arson ki koshish, jiska ilzaam Tallinn Moscow pe lagata hai. Railway se maal ka aana-jaana chalta rahega. Udhar Ukraine mein Russia ne 6 regions mein energy sites pe hamle kiye aur 9 regions mein bijli gayi.`,
  {type:'ring',p:35.2,label:'35.2%',text:`Putin ne 2027 ka budget sign kiya: 17.15 trillion rouble (lagbhag 208 billion dollar) defense pe, yaani kul planned kharch ka itna hissa.`,aria:`35.2 pratishat`}
 ],
 jargon:[['Arson','Jaanbujhkar aag lagana.'],['Energy dhaancha','Bijli plants, grid, tel aur gas ki suvidhayein.']],
 src:[['10 Things Global News',U.t10],['Anadolu Agency',U.aa]]},

/* ---------------- PAISA ---------------- */
{id:'market',cat:'paisa',day:'1 Dec',
 h:`Bazaar gira: Sensex 538 points neeche, 84,483 pe band`,
 parts:[
  {type:'facts',items:[
    {n:84483,u:'Sensex ka close, 1 Dec (538 points neeche)',k:'bad'},
    {n:25893,u:'Nifty ka close, 1 Dec'},
    {n:'1% se upar',u:'Auto aur Realty index, dono ki giravat',k:'bad'}]},
  `1 December ko Sensex 538 points (0.63%) girkar 84,483 pe band hua aur Nifty 25,893 pe. Auto aur realty stocks sabse zyada gire, dono 1% se upar. Business Standard ke mutabiq mazboot dollar aur US bond yields ka dabaav raha, aur sab RBI ki meeting ka intezaar kar rahe hain. November ki badi tezi ke baad bazaar thoda ehtiyaat mein hai. Aaj (2 Dec) ka close mujhe abhi tak kisi bharose ke source mein nahi mila.`
 ],
 jargon:[
  ['Sensex aur Nifty','Share bazaar ke do bade index. Dono ek tarah se bade stocks ka report card hain.'],
  ['US bond yields','US sarkar ke bonds pe milne wala byaaj. Badhta hai toh duniya ka paisa wahin kheenchta hai.']
 ],
 src:[['Business Standard',U.bs]]},

{id:'rbi',cat:'paisa',day:'2-4 Dec',
 h:`RBI ki meeting 2 se 4 December: byaaj dar badhne ki ummeed`,
 parts:[
  {type:'timeline',items:[
    {d:'2026-12-02',to:'2026-12-04',t:'RBI ki MPC meeting'},
    {d:'2026-12-04',t:'Meeting ka aakhri din. Faisla aam taur pe isi din aata hai'}]},
  {type:'facts',items:[
    {n:'5.50%',u:'repo rate abhi (October ki hike ke baad, BankBazaar ke mutabiq)'},
    {n:'5.75%',u:'agar 25 bps ki hike hui toh'}]},
  `RBI ki monetary policy committee (MPC) ki meeting 2 se 4 December tak chal rahi hai. October mein RBI ne repo rate 25 basis points badhakar 5.50% kiya tha aur stance 'calibrated tightening' kar diya tha (BankBazaar ke mutabiq). Bazaar ko is baar bhi 25 bps hike ki ummeed hai. Business Standard ke mutabiq ye kaafi had tak pehle se price-in hai, par ooncha inflation aur mazboot GDP growth ki wajah se RBI ka lehja aur sakht ho sakta hai.`
 ],
 gist:`Repo rate badhta hai toh loan aam taur pe mehange hote hain. Faisla 4 December ke aas-paas aayega.`,
 jargon:[
  ['Repo rate','Jis dar pe RBI banks ko udhaar deta hai. Badhne par loan mehange hone ke asaar.'],
  ['Basis point (bps)','1% ka sauvaan hissa. 25 bps matlab 0.25%.'],
  ['Price-in','Bazaar pehle se maan ke chal raha hai, isliye khabar aane par badi halchal nahi hoti.'],
  ['Hawkish','Mehngai rokne ke liye byaaj dar ke maamle mein sakht rukh.']
 ],
 src:[['Business Standard',U.bs],['BankBazaar (repo rate)',U.bb]]},

{id:'auto',cat:'paisa',day:'1 Dec',
 h:`Gaadiyon ki sales badhi, phir bhi auto stocks gire`,
 parts:[
  {type:'bars',items:[{l:'Tata Motors CV',v:18,t:'+18%'},{l:'Mahindra &amp; Mahindra',v:14,t:'+14%'}],
   cap:`November 2026 mein saal-dar-saal sales badhat. Tata CV ne 42,028 gaadiyan beechi. M&amp;M ki total sales lagbhag 1.1 lakh rahi.`},
  `November mein Tata Motors Commercial Vehicles ki sales 18% badhkar 42,028 gaadiyan rahi. Mahindra and Mahindra ki total sales 14% badhkar lagbhag 1.1 lakh. Phir bhi 1 December ko Nifty Auto sabse kamzor sector raha. Business Standard ke mutabiq investors ko festive season ke baad demand thandi padne, mehnge financing aur El Nino se gaon ki aamdani pe asar ka darr hai.`
 ],
 jargon:[
  ['El Nino','Pacific mein samundar ke garam hone se aane wala mausam ka badlaav. India mein baarish kam ho sakti hai, jisse kisano ki kamai pe asar padta hai.'],
  ['Saal-dar-saal','Pichhle saal ke usi mahine se tulna.']
 ],
 src:[['Business Standard',U.bs]]},

{id:'sugar',cat:'paisa',day:'1 Dec',
 h:`Sugar stocks mein 14% tak ki udaan, wajah: kam chini banegi`,
 parts:[
  {type:'ring',p:15,bad:true,label:'-15%',text:`ISMA ka andaza: 2026-27 mein gross chini ka production lagbhag itna gir sakta hai.`,aria:`15 pratishat giravat`},
  `Magadh Sugar, Dwarikesh aur Triveni ke shares 1 December ko 14% tak chadh gaye. Chaar din mein kuch stocks 30% tak upar gaye. Wajah: ISMA (sugar mills ki sanstha) ka andaza hai ki 2026-27 mein gross chini ka production lagbhag 15% gir sakta hai. Kam supply se daam badhne ki ummeed hoti hai, aur mills ko fayda. Ye bazaar ka logic hai, guarantee nahi.`
 ],
 jargon:[['ISMA','Sugar mills ki sanstha.'],['Intraday','Ek hi din ke trading ke beech mein, close se pehle.']],
 src:[['Business Standard',U.bs]]},

{id:'forex',cat:'paisa',day:'1 Dec',
 h:`Forex reserves 6 mahine mein 46.7 billion dollar badhe`,
 parts:[
  {type:'facts',items:[
    {n:46.7,d:1,pre:'$',suf:' bn',u:'reserves mein badhat, April se September 2026',k:'good'},
    {n:66.8,d:1,pre:'$',suf:' bn',u:'agar valuation ka asar hata do'},
    {n:20.1,d:1,pre:'-$',suf:' bn',u:'valuation ka nuksan',k:'bad'}]},
  `April se September 2026 ke beech India ka forex reserve 46.7 billion dollar badha. Valuation effect hata do toh badhat 66.8 billion dollar thi, kyunki 20.1 billion dollar ka valuation loss hua. Valuation loss ka matlab: sone ya doosri currencies ke daam badalne se kaagaz pe jo ghata hua, asli kharid-bikri se nahi.`
 ],
 jargon:[['Forex reserves','Desh ke paas rakhi videshi currency, sona aur doosri videshi sampatti. Rupaye ko sambhalne mein kaam aati hai.']],
 src:[['Today in India digest',U.digest]]},

{id:'rhi',cat:'paisa',day:'1 Dec',
 h:`RHI Magnesita Vesuvius ko kharid raha hai, India mein dono ke shares uchhle`,
 parts:[
  {type:'facts',items:[{n:'8% tak',u:'Vesuvius India aur RHI Magnesita ke shares ki badhat',k:'good'}]},
  `RHI Magnesita ne UK ki Vesuvius plc ko kharidne ka deal announce kiya. Is khabar pe India mein Vesuvius India aur RHI Magnesita ke shares 8% tak chadhe. Dono refractory se jude hain, yaani woh materials jo bhatti ki bhayanak garmi jhel sakte hain. Inka use steel aur cement jaisi industries mein hota hai.`
 ],
 jargon:[['Acquisition','Ek company ka doosri company ko kharid lena.']],
 src:[['Business Standard',U.bs]]},

/* ---------------- TECH ---------------- */
{id:'anthropic-delay',cat:'tech',day:'1 Dec',
 h:`Anthropic ne agle bade AI model ki training 6 hafte tak taali`,
 note:`Dhyan: ye khabar Claude banane wali company Anthropic ke baare mein hai, aur ye page bhi Claude ne banaya hai. Isliye source khud padhke judge karna.`,
 parts:[
  {type:'facts',items:[
    {n:'6+ hafte',u:'agle model ki pretraining aage khiski (November se January)'},
    {n:'14 din',u:'ka voluntary wait, naya model apna successor sudharne mein madad kare us se pehle'}]},
  `Anthropic ne apne agle frontier Claude model ki pretraining kam se kam 6 hafte aage badha di hai. Pehle ye November mein hona tha, ab January mein hoga. Wajah: model weights ko behtar surakshit karna aur instructions follow karna sudharna. Saath mein CEO Dario Amodei ne ek voluntary niyam ka elaan kiya: naya advanced model apne agle version ko sudharne mein madad kare, usse pehle 14 din ka intezaar.`
 ],
 jargon:[
  ['Pretraining','AI model ko bade data se sikhane ka pehla aur sabse bhaari daur.'],
  ['Model weights','Model ka dimaag, jo files mein save hota hai. Inki chori ka matlab model ki chori.'],
  ['Frontier model','Sabse advanced level ka AI model.']
 ],
 src:[['The Neuron',U.neuron],['10 Things Global News',U.t10]]},

{id:'openai-apple',cat:'tech',day:'1 Dec',
 h:`OpenAI ne Apple pe counter-suit thoka`,
 parts:[
  {type:'facts',items:[
    {n:'Apple',sm:true,u:'ne pehle OpenAI pe case kiya tha'},
    {n:'OpenAI',sm:true,u:'ka counter-suit: trade secrets chori aur hardware suppliers ke kaam mein dakhal ka aarop'}]},
  `Apple ne pehle OpenAI pe case kiya tha. Ab OpenAI ne palat ke Apple pe trade secrets chori karne aur hardware suppliers ke kaam mein dakhal dene ka ilzaam laga diya. Matlab ab dono taraf se mukadma. Ye abhi ilzaam hain, kisi court ne kuch tay nahi kiya.`
 ],
 jargon:[
  ['Counter-suit','Jis pe case hua, woh palat ke saamne wale pe case thok de.'],
  ['Trade secret','Company ki aisi gupt jaankari jisse uska business chalta hai.']
 ],
 src:[['The Neuron',U.neuron]]},

{id:'google-optout',cat:'tech',day:'1 Dec',
 h:`Google ne AI training policy palti: history bhi rakho, AI training se bahar bhi raho`,
 parts:[
  {type:'toggles',items:[{l:'Search history save rakhna',on:true},{l:'Future AI training mein use hona',on:false}],
   cap:`Naye control ke baad dono cheezein alag-alag chun sakte ho.`},
  `Google ne apni AI training policy badli hai. Ab ek naya control hai jisse tum search history save rakh sakte ho, aur use future generative AI training mein use hone se mana bhi kar sakte ho. Yaani dono cheezein ab alag-alag chunni ja sakti hain.`
 ],
 jargon:[['Generative AI','Aisa AI jo text, tasveer ya video khud banata hai.'],['Opt-out','Kisi cheez mein hissa na lene ka option chunna.']],
 src:[['The Neuron',U.neuron]]},

{id:'nvidia-gpu',cat:'tech',day:'1 Dec',
 h:`Nvidia ab apne GPUs ki location pe nazar rakhega`,
 parts:[
  {type:'facts',items:[
    {n:'Non-US',sm:true,u:'customers ko monitoring software lagana hoga (specialised AI cloud market mein)'},
    {n:'GPU ki location',sm:true,u:'verify hogi'}]},
  `Nvidia ke specialised AI cloud market mein non-US customers ko monitoring software lagana hoga, jisse verify ho sake ki GPUs asal mein kahan hain. Company ne security aur compliance ke naye senior roles bhi banaye hain. Maksad source mein saaf nahi likha, par aise rules aam taur pe chips ke export aur galat haath mein jaane ke darr se jude hote hain.`
 ],
 jargon:[['GPU','Graphics chip. AI chalane ke liye sabse zaroori hardware.'],['Compliance','Kanoon aur niyam ka paalan karwane wala kaam.']],
 src:[['The Neuron',U.neuron]]},

{id:'amazon-quick',cat:'tech',day:'1 Dec',
 h:`Amazon ke AI office tools: Docs December mein, Sheets aur Slides January mein`,
 parts:[
  {type:'facts',items:[
    {n:'Dec 2026',sm:true,u:'Quick Docs (preview)'},
    {n:'Jan 2027',sm:true,u:'Quick Sheets aur Quick Slides'}]},
  `AWS ne AI wale office tools launch kiye hain. Quick Docs December mein preview mein aayega, aur Quick Sheets aur Quick Slides January 2027 mein. Ye Word, Excel aur PowerPoint jaisi category ke tools hain.`
 ],
 jargon:[['Preview','Pura launch hone se pehle kuch logon ke liye trial version.'],['AWS','Amazon ka cloud computing ka business.']],
 src:[['The Neuron',U.neuron]]},

{id:'kindle-india',cat:'tech',day:'1 Dec',
 h:`India mein Kindle ki bikri Amazon.in se hat rahi hai`,
 parts:[
  {type:'timeline',items:[
    {d:'2027-02-26',t:'Kindle Unlimited aur Prime Reading ki aakhri tareekh'},
    {d:'2027-02-27',t:'Amazon.in pe Kindle eBook ki bikri band'}]},
  `Amazon India mein Kindle eBook sales ko Amazon.in se hata kar Amazon.com pe shift kar raha hai. Amazon.in pe Kindle eBook ki bikri 27 February 2027 ko band hogi, aur Kindle Unlimited aur Prime Reading 26 February ke baad nahi chalenge. Purani kharidi hui kitaabon ka kya hoga, ye source mein nahi tha. Amazon ka official notice zaroor dekh lena.`
 ],
 jargon:[['Kindle Unlimited','Monthly fees dekar bahut saari eBooks padhne ki subscription.'],['Prime Reading','Prime members ko milne wali kuch eBooks ki free library.']],
 src:[['Today in India digest',U.digest]]},

{id:'atari',cat:'tech',day:'1 Dec',
 h:`Atari homebrew awards cancel: insaan ne banayi ya AI ne, pata hi nahi chala`,
 parts:[
  {type:'facts',items:[
    {n:'Cancel',sm:true,u:'is saal ke Atari Homebrew Awards'},
    {n:'Wajah',sm:true,u:'insaan aur AI se bani games alag karna mushkil tha'}]},
  `AtariAge ke organizers ne is saal ke Atari Homebrew Awards cancel kar diye. Wajah ye ki woh bharose se nahi bata paaye ki kaun si games insaan ne banayi hain aur kaun si AI se code hui. AI projects ab alag forum mein jayenge.`
 ],
 jargon:[['Homebrew','Shauqiya logon ki banayi hui games, jo purane console ke liye likhi jaati hain.']],
 src:[['The Neuron',U.neuron]]},

/* ---------------- KHEL ---------------- */
{id:'ipl-auction',cat:'khel',day:'Dec',
 h:`IPL 2027 ka mini-auction 16 December ko Goa mein`,
 parts:[
  {type:'timeline',items:[
    {d:'2026-12-03',t:'Auction ki final list aane ki ummeed'},
    {d:'2026-12-16',t:'IPL 2027 mini-auction, Goa'}]},
  {type:'bars',items:[{l:'Lucknow SG',v:47.45,t:'₹47.45 cr'},{l:'Delhi Capitals',v:39.5,t:'₹39.5 cr'},{l:'Mumbai Indians',v:32.6,t:'₹32.6 cr'},{l:'Gujarat Titans',v:8.75,t:'₹8.75 cr'}],
   cap:`Kuch teams ka bacha hua purse, crore rupaye mein. Dus teams ka milakar purse lagbhag 297.95 crore hai.`},
  `Retention ka kaam khatam. Ab 16 December ko Goa mein mini-auction. Dus teams ke paas milakar 66 slots khaali hain, jinme 25 overseas players ke hain. Sabka milakar bacha hua purse lagbhag 297.95 crore rupaye. Sabse bada purse Lucknow Super Giants ke paas hai, 47.45 crore, jabki Gujarat Titans ke paas 8.75 crore bache hain.`
 ],
 jargon:[
  ['Mini-auction','Chhota auction jisme sirf kuch slots bharne hote hain, poora squad nahi.'],
  ['Purse','Auction mein kharchne ke liye bacha hua paisa.'],
  ['Overseas player','Bharat ke bahar ka khiladi. Ek team mein inki ginti pe limit hoti hai.']
 ],
 src:[['OneIndia',U.oneindia],['UNI',U.uni],['Mykhel',U.mykhel],['News24 (dates)',U.news24]]},

{id:'ipl-names',cat:'khel',day:'Nov-Dec',
 h:`IPL retention: Kohli, Rohit, Bumrah bane rahe, Starc, Head, Rahane chhute`,
 parts:[
  {type:'facts',items:[
    {n:'₹1,002.05 cr',sm:true,u:'dus teams ne retained squads pe kul lagaye'},
    {n:'66',u:'slots auction mein khaali, 25 overseas ke'}]},
  `Retention list mein Virat Kohli, Rohit Sharma, Jasprit Bumrah, Abhishek Sharma, Mohammed Siraj aur Sunil Narine apni teams mein bane rahe. Dus teams ne milakar 1,002.05 crore rupaye apne squads pe lagaye. Chhode gaye bade naamon mein Mitchell Starc, Travis Head, Ajinkya Rahane aur Matheesha Pathirana hain. Esquire India ka kehna hai ki MS Dhoni ne player ke roop mein IPL se retirement le li. Itni badi baat hai, toh CSK ya BCCI ka official bayan zaroor dekh lena.`
 ],
 jargon:[['Retention','Auction se pehle apne kuch khiladiyon ko team mein rok lena.'],['Release','Kisi khiladi ko team se chhod dena, taaki woh auction mein jaa sake.']],
 src:[['UNI',U.uni],['Deccan Chronicle',U.dchron],['Esquire India (Dhoni wali baat)',U.esquire]]},

{id:'nz-series',cat:'khel',day:'1 Dec',
 h:`India ka New Zealand daura 0-0 pe khatam, Gambhir pe sawal`,
 parts:[
  {type:'facts',items:[{n:'0-0',u:'series ka result. Christchurch mein baarish ne result nahi aane diya'}]},
  `India ka New Zealand daura 0-0 pe khatam hua, kyunki Christchurch mein baarish ne result nahi aane diya. Purane tez gendbaaz Venkatesh Prasad ne kaha ki team management 'denial' mein hai, aur coach Gautam Gambhir ki aalochna ho rahi hai.`
 ],
 jargon:[['Denial','Sachchai ko maanne se bachna.']],
 src:[['Today in India digest',U.digest]]},

{id:'women-sa',cat:'khel',day:'9-30 Dec',
 h:`Smriti Mandhana ab teeno formats ki captain, South Africa daura 9 December se`,
 parts:[
  {type:'timeline',items:[
    {d:'2026-12-09',to:'2026-12-12',t:'Ek Test, Gqeberha'},
    {d:'2026-12-16',t:'Pehla ODI, Paarl'},
    {d:'2026-12-19',t:'Doosra ODI, Cape Town'},
    {d:'2026-12-22',t:'Teesra ODI, Bloemfontein'},
    {d:'2026-12-26',t:'Pehla T20I, Benoni'},
    {d:'2026-12-29',t:'Doosra T20I, Potchefstroom'},
    {d:'2026-12-30',t:'Teesra T20I, Potchefstroom'}]},
  `India women ka South Africa daura 9 December ko Gqeberha mein ek Test se shuru hoga. Phir teen ODI aur teen T20I. Smriti Mandhana ko teeno formats mein captain banaya gaya hai, aur Jemimah Rodrigues injury ke baad squad mein wapas aayi hain.`
 ],
 jargon:[['ODI','50-50 over ka match.'],['T20I','20-20 over ka international match.']],
 src:[['ICC',U.iccW],['All India Radio',U.noaW],['Outlook',U.outW]]},

{id:'men-sl',cat:'khel',day:'13 Dec se',
 h:`December mein India vs Sri Lanka: 3 ODI aur 3 T20I ghar mein`,
 parts:[
  {type:'timeline',items:[
    {d:'2026-12-13',t:'Pehla ODI, Delhi'},
    {d:'2026-12-16',t:'Doosra ODI, Bengaluru'},
    {d:'2026-12-19',t:'Teesra ODI, Ahmedabad'},
    {d:'2026-12-22',t:'Pehla T20I, Rajkot'},
    {d:'2026-12-24',t:'Doosra T20I, Cuttack'},
    {d:'2026-12-27',t:'Teesra T20I, Pune'},
    {d:'2027-01-03',to:'2027-01-09',t:'Zimbabwe ke saath 3 ODI (Kolkata, Hyderabad, Mumbai)'}]},
  `Ghar ka season December mein jaari hai. 13 December ko Delhi mein Sri Lanka ke khilaf pehla ODI, phir Bengaluru aur Ahmedabad. T20I Rajkot, Cuttack aur Pune mein. Uske baad January mein Zimbabwe ke saath 3 ODI.`
 ],
 src:[['ICC (schedule)',U.iccM]]}
];

var DIGEST = [
  ['delimitation','india','Delimitation bill Lok Sabha mein pass, Rajya Sabha mein aaj faisla'],
  ['iran-economy','duniya','Iran ka rial record low pe, US data centres ki dhamki'],
  ['rbi','paisa','RBI ki meeting shuru, byaaj dar badhne ki ummeed'],
  ['kim-china','duniya','Kim Jong Un pehli baar state visit pe China'],
  ['ipl-auction','khel','IPL mini-auction 16 December ko, 66 slots khaali']
];
