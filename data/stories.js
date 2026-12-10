/* Daily content for Chai Pe Khabar. The layout in index.html never changes;
   a daily refresh rewrites ONLY this file. See REFRESH.md for the schema and rules. */
var EDITION = {
  date: '2026-12-10',   // ISO date of this edition (required)
  stamp: 'Guruvaar, 10 December 2026 · aakhri check subah 6:45 baje (IST)',
  updated: '6:45 AM',   // time of the last check, IST, shown as '(Last updated 6:45 AM IST)'
  note: 'Ye 10 December 2026 ki subah ki edition hai, 9 December ki khabron aur raat ke US Fed faisle ke saath. Aaj ke match (chess game 13, women\'s Test ka day 2, BWF) ke result abhi pending hain. Aaj India, World, Business, Tech aur Sports mein 5 se kam pakki khabrein mili, isliye kam stories hain, bharne ke liye kuch nahi joda. Jis khabar pe \'Ek hi source\' likha hai, usse sambhal ke padhna.'
};

var U = {
  printHooch:'https://theprint.in/india/odisha-hooch-tragedy-toll-mounts-to-42-bandh-underway-in-balasore/3119534/',
  hansBandh:'https://www.thehansindia.com/odisha/bandh-disrupts-daily-commute-1150030',
  etvBandh:'https://www.etvbharat.com/en/state/odisha-bandh-over-simulia-balasore-hooch-tragedy-bjd-accuses-bjp-govt-of-mass-murder-demands-liquor-free-state-enn26120900980',
  bsGanga:'https://www.business-standard.com/external-affairs-defence-security/news/ganga-water-sharing-treaty-dhaka-seeks-renewal-new-delhi-favours-review-126120801497_1.html',
  outlookGanga:'https://www.outlookindia.com/international/india-bangladesh-ganga-water-sharing-treaty-2026-expiry-renewal-negotiations-farakka-barrage-dispute',
  snNE:'https://www.socialnews.xyz/2026/12/09/cabinet-okays-continuing-rs-30000-crore-worth-central-schemes-for-northeasts-states-for-4-years/',
  nlHeritage:'https://thenorthlines.com/cabinet-clears-rs-10000-cr-heritage-investment-plan-eyes-80000-jobs/',
  nyRubio:'https://www.newsy-today.com/no-india-us-trade-deal-at-g20-says-marco-rubio/',
  ajFed:'https://www.aljazeera.com/economy/2026/12/9/us-federal-reserve-raises-interest-rates-in-final-meeting-of-the-year',
  saFed:'https://stockanalysis.com/news/fed-raises-rates-december-2026/',
  bsRbi:'https://www.business-standard.com/finance/news/rbi-mpc-december-2026-repo-rate-hike-inflation-growth-gdp-sanjay-malhotra-126120400168_1.html',
  tcTesla:'https://techcrunch.com/2026/12/07/tesla-spacex-call-off-merger-over-disagreements-on-valuation/',
  ajHouthi:'https://www.aljazeera.com/news/2026/12/9/houthi-strike-on-riyadhs-kingdom-tower-injures-13-damages-site',
  apHouthi:'https://www.clickorlando.com/news/world/2026/12/09/iran-backed-houthi-rebels-strike-skyscraper-in-saudi-capital-second-hit-in-less-than-a-week/',
  ajIsrael:'https://www.aljazeera.com/news/2026/12/9/israels-knesset-to-hold-confidence-vote-on-new-eisenkot-government',
  toiIsrael:'https://www.timesofisrael.com/liveblog_entry/knesset-confidence-vote-on-eisenkot-government-moved-to-530-p-m-on-thursday/',
  js:'https://www.justsecurity.org/177705/early-edition-december-9-2026',
  gvChips:'https://gvwire.com/2026/12/09/us-house-to-consider-bill-with-new-china-tech-curbs-amid-nvidia-scandal/',
  abcTiktok:'https://www.abc.net.au/news/2026-12-09/tiktok-fined-for-failing-to-comply-under-social-media-crackdown/107481112',
  mwTiktok:'https://www.mediaweek.com.au/tiktok-fined-364-000-for-major-breach-of-under-16-social-media-ban',
  abcChess:'https://www.abc.net.au/news/2026-12-09/sindarov-gukesh-world-chess-championship-game-12/107478276',
  espnChess:'https://www.espn.in/chess/story/_/id/50728648/gukesh-sindarov-fide-world-chess-championship-2026-game-12-analysis-chasing-miracles-familiar-flaw',
  cbiChess:'https://chessbase.in/news/world-championship-2026-game-12-report',
  fpjTest:'https://www.freepressjournal.in/sports/ind-w-vs-sa-w-test-sayali-satghares-four-wicket-haul-helps-india-bowl-out-south-africa-for-276-on-day-1-in-gqeberha',
  outlookTest:'https://www.outlookindia.com/sports/cricket/south-africa-women-vs-india-women-only-test-day-1-live-score-sa-w-vs-ind-w-scorecard-commentary-latest',
  snBwf:'https://www.socialnews.xyz/2026/12/09/bwf-world-tour-finals-lakshya-starts-campaign-with-win-sindhu-loses/',
  slBwf:'https://sportsline.news/news/lakshya-sen-stuns-world-no-1-kunlavut-as-pv-sindhu-falls-to-chen-yu-fei-at-bwf-finals'
};

var STORIES = [
 {
  "id": "odisha-hooch",
  "say": "Odisha से एक दुखद ख़बर है. Balasore में 3 December को ज़हरीली शराब पीने से कम से कम 42 लोगों की जान चली गई. इसके बाद 9 December को BJD ने आठ घंटे का Odisha bandh किया. कई जगह buses नहीं चलीं, दुकानें बंद रहीं, और Bhubaneswar station पे trains रोकी गईं. BJD चाहती है कि Excise Minister हटाए जाएँ और हर परिवार को 25 लाख रुपये मिलें. वहीं BJP का कहना है कि लोगों ने bandh को नकार दिया. Minister ने अभी resign नहीं किया है.",
  "talk": [["A", "calm, gentle and respectful, a little sad", "<sigh> Odisha से एक दुखद ख़बर है. Balasore में 3 December को ज़हरीली शराब पीने से कम से कम 42 लोगों की जान चली गई. <short pause> इसके बाद 9 December को BJD ने आठ घंटे का Odisha bandh किया. कई जगह buses नहीं चलीं, दुकानें बंद रहीं, और Bhubaneswar station पे trains रोकी गईं. BJD चाहती है कि Excise Minister हटाए जाएँ और हर परिवार को 25 लाख रुपये मिलें. वहीं BJP का कहना है कि लोगों ने bandh को नकार दिया. <short pause> Minister ने अभी resign नहीं किया है."]],
  "detail": {"h": "Odisha zehreeli sharab kaand: 42 maut ke baad BJD ka bandh, sarkar se sawaal", "dek": "Balasore ke Simulia ilaake mein 3 December ko nakli sharab peene se kam se kam 42 logon ki jaan gayi. Iske baad BJD ne 9 December ko 8 ghante ka Odisha bandh kiya.", "glance": ["Kam se kam **42** maut (official aankda); BJD ka daawa \"nearly 50\"", "7 December tak **76** log hospital mein the", "9 December ko **8 ghante** ka Odisha bandh"], "secs": [["Kya hua", "Balasore zile ke Simulia ilaake mein 3 December ko nakli sharab peene ke baad kam se kam 42 logon ki maut ho gayi. 7 December tak 76 log hospital mein bharti the."], ["Bandh ka asar", "9 December ko BJD ne 8 ghante ka Odisha bandh bulaya. Cuttack mein buses nahi chali, dukaanein aur petrol pump band rahe, aur Bhubaneswar station pe trains rokni padi. Police ke mutabiq kahin badi hinsa nahi hui."], ["BJD ki maangein", "Party teen cheezein maang rahi hai: Excise Minister Prithviraj Harichandan ka istifa, har parivar ko Rs 25 lakh, aur nishpaksh jaanch. BJD ka daawa hai ki maut \"nearly 50\" hain, jabki official aankda 42 hai."], ["Sarkar ka paksh", "BJP ke Biranchi Narayan Tripathy kehte hain ki logon ne bandh ko nakaar diya. Minister ne istifa nahi diya hai."], ["Aage kya", "Giraftaari ya muaavze pe sarkar ki taraf se pakki jaankari abhi nahi aayi hai."]]},
  "card": {
   "style": "poster",
   "big": "42",
   "lines": [
    "BJD ka 8 ghante ka Odisha bandh 9 Dec ko hua",
    "Trains ruki, buses aur dukaane band rahi",
    "Police: kahin badi hinsa ki report nahi",
    "BJP: logon ne bandh ko nakaara"
   ],
   "n": 3
  },
  "cat": "india",
  "hero": true,
  "mood": "serious",
  "update": true,
  "day": "3-9 Dec",
  "h": "Odisha mein zehreeli sharab se 42 maut, aur ab sadkon pe BJD ka bandh",
  "parts": [
   "Balasore ke Simulia ilaake mein 3 December ko nakli sharab peene se **kam se kam 42 log** nahi rahe. 7 December tak **76 log hospital** mein the.",
   {"type": "timeline", "items": [{"d": "2026-12-03", "t": "Simulia mein nakli sharab, kam se kam 42 log nahi rahe"}, {"d": "2026-12-07", "t": "76 log hospital mein"}, {"d": "2026-12-09", "t": "BJD ka 8 ghante ka Odisha bandh"}], "cap": "Ek hafte mein kya kya hua"},
   "Iske baad 9 December ko BJD ne **8 ghante ka Odisha bandh** kiya. Cuttack mein buses nahi chali, dukaane aur petrol pump band rahe, aur Bhubaneswar station pe trains rokni padi. Police ka kehna hai kahin badi hinsa nahi hui.",
   "BJD ki teen maangein hain: Excise Minister Prithviraj Harichandan hatein, har parivar ko **Rs 25 lakh** mile, aur nishpaksh jaanch ho. Party ka daawa hai ki maut \"nearly 50\" hain, par official aankda **42** hai.",
   "Doosri taraf BJP ke Biranchi Narayan Tripathy kehte hain logon ne bandh ko nakaar diya. Minister ne **resign nahi kiya** hai. Giraftaari ya compensation pe sarkar ki taraf se pakki jaankari abhi nahi aayi."
  ],
  "gist": "42 maut ke baad BJD ka bandh, trains aur buses ruki. BJD minister ka istifa maang rahi hai, BJP kehti hai bandh fail raha.",
  "jargon": [
   [
    "Spurious liquor",
    "Nakli ya zehreeli sharab, jisme aksar methanol jaisi cheez mili hoti hai."
   ],
   [
    "Bandh",
    "Shutdown ka call. Dukaane aur transport band karwane ki koshish."
   ],
   [
    "Leader of Opposition",
    "Assembly mein sabse badi opposition party ka neta. Odisha mein Naveen Patnaik."
   ]
  ],
  "note": "Aankda 7 December tak ka official toll hai.",
  "src": [
   [
    "ThePrint (PTI), 7 Dec",
    "https://theprint.in/india/odisha-hooch-tragedy-toll-mounts-to-42-bandh-underway-in-balasore/3119534/"
   ],
   [
    "The Hans India, 10 Dec",
    "https://www.thehansindia.com/odisha/bandh-disrupts-daily-commute-1150030"
   ],
   [
    "ETV Bharat, 9 Dec",
    "https://www.etvbharat.com/en/state/odisha-bandh-over-simulia-balasore-hooch-tragedy-bjd-accuses-bjp-govt-of-mass-murder-demands-liquor-free-state-enn26120900980"
   ]
  ]
 },
 {
  "id": "ganga-treaty",
  "say": "India और Bangladesh के बीच Ganga के पानी का 30 साल पुराना treaty 12 December को ख़त्म हो रहा है. यही treaty तय करता था कि Farakka पे Ganga का पानी दोनों देशों में कैसे बँटेगा. Bangladesh इसे renew करना चाहता है, जबकि India इसका review चाहता है, ताकि Bihar और West Bengal की ज़रूरत भी गिनी जाए. बात चल रही है, लेकिन 12 December से पहले कोई नई deal पक्की नहीं है.",
  "detail": {"h": "Ganga Water Treaty 12 December ko khatam: India aur Bangladesh ke beech nayi deal pakki nahi", "dek": "1996 ka samjhauta tay karta hai ki Farakka pe Ganga ka paani dono desh kaise baantenge. Expiry 12 December ko hai, aur abhi koi nayi deal nahi.", "glance": ["**1996** ka treaty, **30 saal** ke liye", "Expiry: **12 December**", "Nayi deal: **pakki nahi**"], "secs": [["Treaty kya hai", "India aur Bangladesh ke beech 1996 ka Ganga Water Treaty batata hai ki Farakka pe Ganga ka paani dono desh kis formula se baantenge. Ye 30 saal ke liye tha, aur 12 December ko khatam ho raha hai."], ["Dono desh kya chahte hain", "Dhaka treaty ko renew karna chahta hai, jabki Delhi review chahta hai. Jal Shakti ministry ke sources naye 30 saal ke pact ke khilaaf hain, aur chahte hain ki Bihar aur West Bengal ki zaroorat bhi gini jaye."], ["Dono taraf ki baat", "MEA ke spokesperson Randhir Jaiswal ne kaha ki paani \"an important development issue\" hai. Bangladesh ke adviser Zahed Ur Rahman ne kaha ki baat chal rahi hai, par 12 December se pehle deal ki \"no certainty\" hai. Unhone Sheikh Hasina ko, jo abhi India mein exile mein hain, ek \"key factor\" bataya."], ["Aage kya", "Abhi koi nayi deal pakki nahi hai. Treaty khatam hone ke baad dono desh kya karte hain, ye dekhna hoga."]]},
  "card": {
   "style": "qa",
   "qa": [
    [
     "Kya ho raha hai?",
     "India-Bangladesh ka 30 saal purana Ganga water treaty 12 December ko khatam ho raha hai."
    ],
    [
     "Bangladesh kya chahta hai?",
     "Treaty renew ho, aur 1977 wali 'guarantee clause' wapas aaye. Dhaka ne 4 baar likhit mein talks maangi."
    ],
    [
     "India kya chahta hai?",
     "Business Standard ke mutabiq India review chahta hai, jisme Bihar aur West Bengal ki zaroorat bhi gine, aur chhote time ka pact."
    ],
    [
     "Ab aage?",
     "12 December se pehle naya deal pakka nahi hai. Agla paani baantne ka season 1 January 2027 se shuru hota hai."
    ]
   ],
   "n": 6
  },
  "cat": "india",
  "day": "8-10 Dec",
  "h": "Ganga ke paani ka 30 saal purana samjhauta 12 December ko khatam: ab aage kya?",
  "parts": [
   "Socho do padosi 30 saal se ek hi tanki ka paani ek tay formula se baant rahe hon, aur formula ki **expiry date 12 December** ho. India aur Bangladesh ke beech **1996 ka Ganga Water Treaty** bilkul yahi hai.",
   {"type": "facts", "items": [{"n": 30, "u": "saal purana treaty (1996 ka)"}, {"n": "12 Dec", "u": "expiry date", "sm": true}, {"n": "Pakki nahi", "u": "nayi deal", "sm": true}]},
   "Ye treaty batata hai ki **Farakka** pe Ganga ka paani dono desh kaise baantenge. Ab **Dhaka chahta hai renew**, aur **Delhi chahta hai review**. Jal Shakti ministry ke sources naye 30 saal ke pact ke khilaaf hain, aur chahte hain Bihar aur West Bengal ki zaroorat bhi gini jaye.",
   "MEA ke Randhir Jaiswal ne kaha paani \"an important development issue\" hai. Bangladesh ke adviser Zahed Ur Rahman bole baat chal rahi hai, par 12 December se pehle deal ki **\"no certainty\"** hai, aur unhone Sheikh Hasina ko, jo abhi India mein exile mein hain, ek \"key factor\" bataya.",
   "Aage kya? Abhi **koi nayi deal pakki nahi**. Treaty khatam hone ke baad dono desh kya karte hain, ye dekhna hoga."
  ],
  "gist": "Ganga ka paani baantne wala treaty 12 Dec ko khatam. Bangladesh renewal chahta hai, India naye terms. Deal abhi pakki nahi.",
  "jargon": [
   [
    "Treaty lapse",
    "Samjhauta apni muddat poori karke khatam ho jana."
   ],
   [
    "Farakka Barrage",
    "West Bengal mein Ganga pe bana barrage, jahan se paani ka bantwara tay hota hai."
   ],
   [
    "Joint Rivers Commission",
    "India-Bangladesh ki saajha body jo nadiyon ke mudde dekhti hai."
   ]
  ],
  "src": [
   [
    "Business Standard (PTI inputs), 8 Dec",
    "https://www.business-standard.com/external-affairs-defence-security/news/ganga-water-sharing-treaty-dhaka-seeks-renewal-new-delhi-favours-review-126120801497_1.html"
   ],
   [
    "Outlook, 7 Dec",
    "https://www.outlookindia.com/international/india-bangladesh-ganga-water-sharing-treaty-2026-expiry-renewal-negotiations-farakka-barrage-dispute"
   ]
  ]
 },
 {
  "id": "cabinet-northeast",
  "say": "एक source के मुताबिक, Union Cabinet ने Northeast के लिए 30,000 करोड़ रुपये की schemes को 2030-31 तक बढ़ा दिया है. इसमें PM-DevINE 2.0 और कुछ special packages हैं. पहले 20,000 करोड़ मिलेंगे, और बाकी 10,000 करोड़ तीसरे साल, काम की रफ़्तार देख कर. सारा पैसा Centre देगा, और ये आठों Northeast states के लिए है.",
  "detail": {"h": "Northeast ke liye Rs 30,000 crore: DoNER ki schemes 2030-31 tak chalengi", "dek": "IANS ki report ke mutabiq Union Cabinet ne 9 December ko Northeast ke aath states ke liye DoNER ministry ki schemes ko 2030-31 tak badhane ki manzoori di.", "glance": ["Kul **Rs 30,000 crore**, 2030-31 tak", "Pehle **Rs 20,000 crore**, baaki **Rs 10,000 crore** teesre saal", "Saara paisa **Centre** dega"], "secs": [["Faisla kya hai", "IANS ki report ke mutabiq Union Cabinet ne 9 December ko DoNER (Ministry of Development of North Eastern Region) ki schemes ko 2030-31 tak chalate rehne ki manzoori di. Ye aath Northeast states ke liye hai."], ["Paisa kaise milega", "Kul raashi Rs 30,000 crore hai. Pehle Rs 20,000 crore milenge, jisme Rs 10,000 crore pehle se chal rahe kaam ke hain. Baaki Rs 10,000 crore teesre saal, kaam ki raftaar dekh kar diye jaayenge."], ["Kaunsi schemes", "Isme PM-DevINE 2.0, SoNEC aur Special Development Packages shamil hain, aur saara paisa Centre dega."], ["Aage kya", "Ye khabar abhi ek hi report pe based hai. Opposition ki taraf se koi response abhi nahi aaya."]]},
  "cat": "india",
  "day": "9 Dec",
  "h": "Northeast ke liye Rs 30,000 crore: Cabinet ne schemes 2031 tak badhaayi",
  "parts": [
   "Northeast ke aathon states ke liye ek badi khabar. IANS* ki report hai ki Union Cabinet ne 9 December ko DoNER ministry ki schemes ko **2030-31 tak** chalate rehne ki haan kar di.",
   "Kul paisa **Rs 30,000 crore**. Pehle **Rs 20,000 crore** milenge (jisme Rs 10,000 crore pehle se chal rahe kaam ke hain), aur baaki **Rs 10,000 crore teesre saal**, kaam ki raftaar dekh kar. Jaise ghar ki renovation mein pehle aadha budget, phir kaam dekh ke baaki.",
   {"type": "meter", "total": 30000, "segs": [{"v": 10000, "c": "var(--c)", "l": "Pehle se chal raha kaam", "t": "Rs 10,000 cr"}, {"v": 10000, "c": "var(--c)", "o": 0.6, "l": "Nayi pehli kisht", "t": "Rs 10,000 cr"}, {"v": 10000, "c": "var(--c)", "o": 0.3, "l": "Teesre saal, kaam dekh kar", "t": "Rs 10,000 cr"}], "th": {"v": 20000, "l": "Pehle Rs 20,000 cr"}, "cap": "Kul Rs 30,000 crore, 2030-31 tak"},
   "Isme PM-DevINE 2.0, SoNEC aur Special Development Packages hain, aur **saara paisa Centre** dega. Opposition ka koi response abhi nahi aaya."
  ],
  "jargon": [
   [
    "DoNER",
    "Ministry of Development of North Eastern Region."
   ],
   [
    "Outlay",
    "Kisi scheme ke liye rakha gaya total budget."
   ]
  ],
  "note": "PIB release se milaana baaki hai.",
  "src": [
   [
    "SocialNews.XYZ (IANS), 9 Dec",
    "https://www.socialnews.xyz/2026/12/09/cabinet-okays-continuing-rs-30000-crore-worth-central-schemes-for-northeasts-states-for-4-years/"
   ]
  ]
 },
 {
  "id": "heritage-ppp",
  "say": "एक source के मुताबिक, Cabinet ने heritage monuments के लिए एक नई policy को हाँ कहा है, जिसमें private companies भी जुड़ेंगी. अभी 144 monuments पे ticket लगता है, जो धीरे-धीरे 500 तक जाएगा. Target है तीन साल में करीब 10,000 करोड़ का private investment और करीब 80,000 jobs. Company 15 साल तक ticket और दूसरी कमाई से अपना पैसा वापस निकालेगी.",
  "detail": {"h": "Heritage PPP policy: monuments pe private companies, ticket wale monuments 144 se 500 tak", "dek": "Northlines ki report ke mutabiq Cabinet ne heritage PPP policy ko manzoori di. Monuments sarkar ke rahenge, par private companies ticket aur commercial kamaai se apna nivesh wapas le sakengi.", "glance": ["Ticket wale monuments: **144** se **500**", "Private company ka contract **15 saal**", "Target: **Rs 10,000 crore** nivesh, **80,000** jobs, teen saal mein"], "secs": [["Policy kya hai", "Northlines ki report ke mutabiq Cabinet ne heritage PPP (public-private partnership) policy ko haan kar di. Monuments ki malkiyat sarkar ke paas rahegi, aur private company 15 saal tak ticket aur commercial kamaai se apna paisa wapas nikalegi."], ["Kitna bada plan", "Abhi sirf 144 monuments pe ticket lagta hai; ye number 500 tak jaane wala hai. Target hai teen saal mein Rs 10,000 crore ka private investment aur 80,000 jobs. ASI mein ek naya Heritage Investment Cell bhi banega."], ["Ek misaal se samjho", "Jaise railway station sarkar ka rehta hai par stall private wale chalate hain, waise hi monuments sarkari rahenge aur kuch kaam private companies sambhaalengi."], ["Aage kya", "Kaunse monuments pehle aayenge aur ye kab se lagu hoga, ye report mein nahi tha. Ye khabar abhi ek hi report pe based hai."]]},
  "cat": "india",
  "day": "9 Dec",
  "h": "Monuments mein private company? 144 se 500 jagah ticket ka plan",
  "parts": [
   "Taj Mahal pe ticket lagta hai, par aapke shehar ke purane monument pe? Abhi sirf **144 monuments** pe ticket hai. Ye number **500 tak** jaane wala hai.",
   {"type": "units", "icon": "dot", "cols": 25, "groups": [{"l": "Abhi ticket wale", "n": 144}, {"l": "Plan: kul 500 tak", "n": 356, "faint": true, "hideN": true}], "aria": "144 monuments pe abhi ticket, plan 500 tak", "cap": "Har dot ek monument."},
   "Northlines* ki report hai ki Cabinet ne **heritage PPP policy** ko haan kar di. Seedha samjho: **jaise railway station sarkar ka rehta hai par stall private wale chalate hain**, waise hi monument sarkar ke rahenge, aur private company **15 saal** tak ticket aur commercial kamaai se apna paisa wapas nikalegi.",
   "Target bada hai: teen saal mein **Rs 10,000 crore ka private investment** aur **80,000 jobs**. ASI mein ek naya Heritage Investment Cell bhi banega.",
   "Aage kya? Kaunse monuments pehle, aur kab se, ye abhi report mein nahi tha."
  ],
  "jargon": [
   [
    "PPP",
    "Public-Private Partnership. Sarkar aur private company milkar project chalate hain."
   ],
   [
    "ASI",
    "Archaeological Survey of India, jo purane monuments sambhalta hai."
   ],
   [
    "Concession",
    "Tay saalon ke liye project chalaane ka haq."
   ]
  ],
  "note": "Report ka kuch hissa hi khul paya.",
  "src": [
   [
    "Northlines, 9 Dec",
    "https://thenorthlines.com/cabinet-clears-rs-10000-cr-heritage-investment-plan-eyes-80000-jobs/"
   ]
  ]
 },
 {
  "id": "houthi-riyadh",
  "say": "Saudi Arabia की राजधानी Riyadh में Houthi हमले से मशहूर Kingdom Tower को नुकसान पहुँचा, और 13 लोग घायल हुए. इनमें 7 Saudi और 6 विदेशी हैं. Saudi का कहना है कि उनके air defence ने दो missiles गिरा दीं. Houthis ने पहले ही tower ख़ाली करने की warning दी थी. एक हफ़्ते में ये दूसरा tower है जिस पे हमला हुआ. कितना नुकसान हुआ, ये अभी साफ़ नहीं है.",
  "detail": {"h": "Riyadh ka Kingdom Tower Houthi hamle mein damage, 13 log ghayal", "dek": "302 metre ooncha Kingdom Tower hamle mein kshatigrast hua. Ghayalon mein 7 Saudi aur 6 videshi hain. Ek hafte mein ye doosra tower hai jis pe hamla hua.", "glance": ["**302 metre** ooncha Kingdom Tower", "**13** ghayal: 7 Saudi, 6 videshi", "Saudi daawa: **2** ballistic missiles giraayi"], "secs": [["Kya hua", "Riyadh ka 302 metre ooncha Kingdom Tower Houthi hamle mein damage ho gaya. 13 log ghayal hue, jinme 7 Saudi aur 6 videshi naagrik hain."], ["Saudi ka paksh", "Saudi-led coalition ka kehna hai ki unke air defence ne Riyadh ki taraf aayi do ballistic missiles giraayi, phir bhi tower ko \"material damage\" hua. Houthis ne pehle hi tower khaali karne ki warning di thi."], ["Ek hafte mein doosra hamla", "Sunday ko Faisaliah Tower pe drone hamla hua tha. Kingdom Tower mein IMF ka regional office bhi hai. Prince Alwaleed bin Talal ka kehna hai ki repair turant shuru hoga."], ["Aage kya", "Kitna nuksaan hua, ye abhi saaf nahi hai."]]},
  "card": {
   "style": "cinema",
   "place": "RIYADH · KINGDOM TOWER",
   "stats": [
    [
     "13",
     "ghayal"
    ],
    [
     "7 + 6",
     "Saudi + foreigners"
    ],
    [
     "302 m",
     "tower ki height"
    ]
   ],
   "line": "Houthi ne pehle hi tower khaali karne ki warning di thi. Damage ka assessment abhi chal raha hai.",
   "n": 5
  },
  "cat": "duniya",
  "update": true,
  "day": "8-9 Dec",
  "h": "Riyadh ka mashhoor Kingdom Tower Houthi hamle mein damage, 13 ghayal",
  "parts": [
   "Riyadh ka mashhoor **302 metre ka Kingdom Tower** Houthi hamle mein damage ho gaya. **13 log ghayal** hue: 7 Saudi aur 6 videshi.",
   {"type": "facts", "items": [{"n": 302, "u": "metre ooncha Kingdom Tower"}, {"n": 13, "u": "ghayal: 7 Saudi, 6 videshi", "k": "bad"}, {"n": 2, "u": "missile giraane ka Saudi daawa"}]},
   "Saudi-led coalition ka kehna hai ki unke air defence ne Riyadh ki taraf aayi **do ballistic missiles giraayi**, phir bhi tower ko \"material damage\" hua. Houthis ne pehle hi **tower khaali karne ki warning** di thi.",
   "Ye **ek hafte mein doosra tower** hai: Sunday ko Faisaliah Tower pe drone hamla hua tha. Is tower mein IMF ka regional office bhi hai. Prince Alwaleed bin Talal kehte hain repair turant shuru hoga. Kitna nuksaan hua, **abhi saaf nahi**."
  ],
  "gist": "Houthi hamle mein Riyadh ka mashhoor tower damage, 13 ghayal. Saudi ne 2 missile giraane ka daawa kiya.",
  "jargon": [
   [
    "Houthi",
    "Yemen ka armed group, jise Iran ka support hai aur jo Saudi-led coalition se ladta hai."
   ],
   [
    "Ballistic missile",
    "Rocket jaisi missile jo upar jaakar apne target pe girti hai."
   ]
  ],
  "src": [
   [
    "ClickOrlando (AP), 9 Dec",
    "https://www.clickorlando.com/news/world/2026/12/09/iran-backed-houthi-rebels-strike-skyscraper-in-saudi-capital-second-hit-in-less-than-a-week/"
   ],
   [
    "Al Jazeera (with Reuters, AFP), 9 Dec",
    "https://www.aljazeera.com/news/2026/12/9/houthi-strike-on-riyadhs-kingdom-tower-injures-13-damages-site"
   ]
  ]
 },
 {
  "id": "israel-eisenkot",
  "say": "Israel में आज बड़ा दिन है. Gadi Eisenkot की नई सरकार पे आज Knesset में confidence vote है. 120 seats में से कम से कम 61 votes चाहिए. October के election में किसी को majority नहीं मिली थी. Netanyahu इस सरकार के ख़िलाफ़ हैं, और vote एक-एक member पे अटक सकता है. Vote करीब रात 9 बजे, India के time से, होगा. Result अभी pending है.",
  "talk": [["A", "curious, lively", "Guddu, आज Israel में बड़ा दिन है. Gadi Eisenkot की नई सरकार पे आज Knesset में confidence vote है."], ["B", "curious", "Confidence vote? मतलब vote मिला तो सरकार चलेगी?"], ["A", "", "हाँ. 120 seats में से कम से कम 61 votes चाहिए. October के election में किसी को majority नहीं मिली थी."], ["B", "intrigued", "और Netanyahu? <short pause> वो किसकी तरफ़ हैं?"], ["A", "serious", "Netanyahu इस सरकार के ख़िलाफ़ हैं, और vote एक-एक member पे अटक सकता है. Vote करीब रात 9 बजे होगा, India के time से."], ["B", "excited", "मतलब आज रात पूरा nail-biter है!"], ["A", "calm", "बिल्कुल. Result अभी pending है."]],
  "detail": {"h": "Israel: Eisenkot ki nayi sarkar ka aaj Knesset mein imtihaan", "dek": "Gadi Eisenkot apni \"emergency government\" ke liye confidence vote maang rahe hain. 120 seat ki Knesset mein kam se kam 61 vote chahiye.", "glance": ["Bahumat ke liye **61** vote chahiye, kul **120** seat", "Eisenkot ke Change bloc ke paas **47** members", "Vote lagbhag **raat 9 baje IST**; result pending"], "secs": [["Kya ho raha hai", "Gadi Eisenkot aaj apni nayi \"emergency government\" ko Knesset ke confidence vote mein le ja rahe hain. Sarkar ke liye 120 mein se kam se kam 61 members ka saath chahiye."], ["Numbers ka hisaab", "October ke election mein kisi ko majority nahi mili thi. Eisenkot ke Change bloc ke paas 47 members hain, aur unhe Arab-led parties aur shayad UTJ ke support ki ummeed hai. Al Jazeera ki report ke mutabiq vote ek member pe bhi atak sakta hai."], ["Dono taraf ki baat", "Netanyahu ne ise \"government of destruction\" kaha. Defence Minister Israel Katz ka aarop hai ki Eisenkot Iran pe ek aur US-Israel hamla rokne ki jaldi mein hain. Eisenkot ka camp is aarop ko nakaarta hai."], ["Aage kya", "Vote lagbhag raat 9 baje IST hoga. Result abhi pending hai."]]},
  "card": {
   "style": "qa",
   "qa": [
    [
     "Kya ho raha hai?",
     "Israel ki Knesset mein aaj Gadi Eisenkot ki nayi sarkar pe confidence vote hai."
    ],
    [
     "Kitne vote chahiye?",
     "120 seats mein se kam se kam 61. October ke election mein kisi ko majority nahi mili thi."
    ],
    [
     "Netanyahu kya keh rahe?",
     "Unhone Eisenkot ki sarkar ko 'government of destruction' kaha aur supporters ko Knesset pe bulaya."
    ],
    [
     "Result?",
     "Pending. Vote ek-do member pe atak sakta hai."
    ]
   ],
   "n": 7
  },
  "cat": "duniya",
  "day": "9-10 Dec",
  "h": "Israel mein aaj ka bada sawaal: Eisenkot ki sarkar banegi ya nahi?",
  "parts": [
   "Aaj raat Israel mein ek-ek vote ginaa jayega. Gadi Eisenkot apni nayi \"emergency government\" ko Knesset ke **confidence vote** mein le ja rahe hain. 120 seat mein se **kam se kam 61** chahiye.",
   "October ke election mein kisi ko majority nahi mili thi. Eisenkot ke Change bloc ke paas **47 members** hain, aur unhe Arab-led parties aur shayad UTJ ke support ki ummeed hai. Al Jazeera* ki report kehti hai vote **ek member pe bhi atak** sakta hai.",
   {"type": "seats", "total": 120, "have": 47, "need": 61, "l": "Eisenkot ka Change bloc", "cap": "Har dot Knesset ki ek seat. Baaki support Arab-led parties aur shayad UTJ se aana hai."},
   "Netanyahu ne ise \"government of destruction\" kaha. Defence Minister Israel Katz ka aarop hai ki Eisenkot Iran pe ek aur US-Israel hamla rokne ki jaldi mein hain, jise Eisenkot ka camp nakaarta hai.",
   "Kab? Vote **lagbhag raat 9 baje IST**. Result **abhi pending** hai."
  ],
  "jargon": [
   [
    "Knesset",
    "Israel ki parliament, 120 seats."
   ],
   [
    "Confidence vote",
    "Parliament mein vote jisse nayi sarkar ko majority ka support saabit karna hota hai."
   ]
  ],
  "note": "Vote ka time baad wale update se liya hai.",
  "src": [
   [
    "Al Jazeera (with Reuters), 9 Dec",
    "https://www.aljazeera.com/news/2026/12/9/israels-knesset-to-hold-confidence-vote-on-new-eisenkot-government"
   ],
   [
    "Times of Israel, 9 Dec",
    "https://www.timesofisrael.com/liveblog_entry/knesset-confidence-vote-on-eisenkot-government-moved-to-530-p-m-on-thursday/"
   ]
  ]
 },
 {
  "id": "pak-afg",
  "say": "एक ही source के मुताबिक, Afghanistan ने दावा किया है कि उसके हमलों में Pakistan के Balochistan में 24 personnel घायल हुए. Pakistan ने इस दावे को नकार दिया है. इसकी पूरी detail या कोई independent confirmation अभी नहीं है, इसलिए इसे दावा ही समझिए.",
  "detail": {"h": "Balochistan hamla: Afghanistan ka daawa, Pakistan ka inkaar", "dek": "Afghanistan kehta hai uske hamlon mein Pakistan ke Balochistan mein 24 personnel ghayal hue. Pakistan ne ye daawa nakaar diya. Kisi independent confirmation ka zikr nahi hai.", "glance": ["Afghanistan ka daawa: **24** personnel ghayal", "Pakistan: daawa **galat**", "Independent confirmation: **nahi**"], "secs": [["Afghanistan ka daawa", "Afghanistan ka kehna hai ki uske hamlon mein Pakistan ke Balochistan province mein 24 personnel ghayal hue."], ["Pakistan ka jawab", "Pakistan ne ye daawa seedha nakaar diya hai."], ["Kya pata nahi", "Abhi do alag kahaniyan hain. Jagah aur poori detail saamne nahi aayi, aur kisi independent confirmation ka zikr nahi hai. Ye khabar ek hi report (Reuters ke hawale se) pe based hai."], ["Aage kya", "Jab tak kisi teesre source se pushti nahi hoti, dono daawe sirf daawe hain."]]},
  "cat": "duniya",
  "update": true,
  "day": "8-9 Dec",
  "h": "Afghanistan bola 'Balochistan mein hamla kiya', Pakistan ne kaha 'galat'",
  "parts": [
   "Afghanistan ka daawa hai ki uske hamlon mein Pakistan ke Balochistan mein **24 personnel ghayal** hue. Pakistan ne ye daawa **seedha nakaar** diya.",
   {"type": "facts", "items": [{"n": 24, "u": "personnel ghayal: Afghanistan ka daawa"}, {"n": "Nakaara", "u": "Pakistan ka jawab", "sm": true}, {"n": "Nahi", "u": "independent confirmation", "sm": true}]},
   "Yaani abhi do alag kahaniyan hain, aur **kisi independent confirmation** ka zikr nahi hai. Jagah aur poori detail bhi abhi saamne nahi aayi."
  ],
  "note": "Ye khabar ek short digest se hai.",
  "src": [
   [
    "Just Security digest (citing Reuters), 9 Dec",
    "https://www.justsecurity.org/177705/early-edition-december-9-2026"
   ]
  ]
 },
 {
  "id": "fed-hike",
  "say": "America के Federal Reserve ने interest rate 0.25 percent बढ़ा दिया है. अब ये 4 से 4.25 percent के बीच है. ये इस साल की दूसरी hike है. Fed का कहना है कि economy तेज़ी से बढ़ रही है, और महंगाई अभी भी ज़्यादा है. मतलब America में loan थोड़ा और महंगा. India में RBI ने भी 4 December को repo rate बढ़ाकर 6 percent किया था. आज Sensex और rupee कैसे react करते हैं, ये market खुलने के बाद पता चलेगा.",
  "talk": [["A", "clear, friendly", "Guddu, America से पैसों वाली ख़बर है. Federal Reserve ने interest rate 0.25 percent बढ़ा दिया है."], ["B", "surprised", "<gasp> फिर से? अब कितना हो गया?"], ["A", "", "अब ये 4 से 4.25 percent के बीच है. ये इस साल की दूसरी hike है. Fed का कहना है कि economy तेज़ी से बढ़ रही है, और महंगाई अभी भी ज़्यादा है."], ["B", "", "<sigh> मतलब America में loan थोड़ा और महंगा. और India में, दीदी?"], ["A", "clear", "India में RBI ने भी 4 December को repo rate बढ़ाकर 6 percent किया था. आज Sensex और rupee कैसे react करते हैं, ये market खुलने के बाद पता चलेगा."]],
  "detail": {"h": "US Fed ne interest rate 0.25% badhaya, range ab 4–4.25%", "dek": "Is saal ki doosri badhotri. Fed ke mutabiq economy tez chal rahi hai aur mehngai abhi bhi zyada hai, jabki White House rate cut chahta tha.", "glance": ["Rate **0.25 percentage point** badha: ab **4–4.25%**", "Faisla **12-0** vote se, koi asahmati nahi", "India mein RBI ne 4 December ko repo rate **6%** kiya tha"], "secs": [["Kya hua", "US Federal Reserve ne apni policy rate 0.25 percentage point badhakar 4–4.25% kar di. Ye is saal ki doosri hike hai, aur faisla 12-0 vote se hua."], ["Fed ne aisa kyun kiya", "Fed ka kehna hai ki economy tezi se badh rahi hai aur mehngai ab bhi zyada hai. Rate badhne se loan mehnge hote hain, log aur companies kam udhaar lete hain, kharch dheema hota hai, aur daamon pe dabaav ghatta hai."], ["White House aur Fed: dono ki baat", "President Trump ne \"giant\" rate cut ki maang ki thi. Fed Chair Kevin Warsh ne kaha ki Fed \"independent\" hai. White House ke ek official ka jawab tha: \"The Fed is totally political.\""], ["India pe asar", "RBI ne 4 December ko repo rate badhakar 6% kiya tha. Fed ke faisle ka Sensex, Nifty aur rupee pe kya asar hota hai, ye aaj market khulne ke baad pata chalega. Abhi ye pending hai."], ["Aage kya", "Fed ka andaza hai ki 2027 ke end tak rate 4.6% tak ja sakta hai. Ye andaza hai, faisla nahi."]]},
  "card": {
   "style": "number",
   "big": "4–4.25%",
   "label": "US Fed ki nayi interest rate range",
   "points": [
    "0.25% ki hike, 2026 mein doosri baar",
    "12 mein se 12 ne haan mein vote diya",
    "2027 mein aur hike ka andaza"
   ],
   "example": "Rate badhne se US mein loan mehenga hota hai. Isse duniya bhar ke market aur rupee pe asar padta hai.",
   "guess": {
    "q": "Fed ne rate kitna badhaaya?",
    "o": [
     "0.10%",
     "0.25%",
     "1%"
    ],
    "a": 1
   },
   "n": 2,
   "ix": {
    "type": "bars",
    "title": "Fed rate ki upper limit, kab kitni",
    "unit": "%",
    "items": [
     [
      "September 2026 ke baad",
      4,
      "Fed (Al Jazeera, StockAnalysis)"
     ],
     [
      "Ab, 9 Dec",
      4.25,
      "Fed (Al Jazeera, StockAnalysis)"
     ],
     [
      "2027 end, median andaza",
      4.6,
      "Fed officials ka projection, pakka nahi"
     ]
    ]
   }
  },
  "cat": "paisa",
  "update": true,
  "day": "9-10 Dec",
  "h": "America mein loan phir mehenga: Fed ne rate 4–4.25% kiya, jabki Trump cut maang rahe the",
  "parts": [
   "Socho aapka bank achanak message kare: **\"EMI thodi badhegi.\"** America mein aaj kuch aisa hi hua.",
   "US Federal Reserve ne interest rate **0.25% badhakar 4–4.25%** kar diya. Is saal ki ye **doosri hike** hai, aur vote 12-0 raha, yaani kamre mein sab ek raay pe the.",
   {"type": "gauge", "min": 3.5, "max": 4.5, "from": 3.875, "to": 4.125, "band": [4, 4.25], "ticks": [3.5, 4, 4.5], "unit": "%", "label": "4–4.25%", "sub": "+0.25% · pehle 3.75–4%", "aria": "Fed ki rate range 3.75–4% se badhkar 4–4.25%", "cap": "Fed ki rate ek jhatke mein upar. Faisla 12-0 vote se."},
   "Kyun? Fed kehta hai economy **tez daud rahi hai** aur mehngai abhi bhi zyada hai. Ye wahi purani dawai hai: **loan mehnga, toh kharcha kam, toh daam thande.**",
   "Masaledaar hissa: President Trump ne **\"giant\" rate cut** maanga tha, Fed ne ulta rate badha diya. Chair Kevin Warsh bole Fed \"independent\" hai, aur White House ke ek official ka jawab tha: \"The Fed is totally political.\"",
   "Aapke liye kya? RBI bhi 4 December ko **repo rate 6%** kar chuka hai. Sensex, Nifty aur rupee pe Fed ka asar aaj market khulne ke baad dikhega, **abhi pending**. Aage ka andaza: 2027 ke end tak rate **4.6%** tak ja sakta hai. Ye andaza hai, faisla nahi."
  ],
  "gist": "America mein loan aur mehenga: rate ab 4–4.25%. Asar India ke market pe aaj dikhega.",
  "jargon": [
   [
    "Fed",
    "US ka central bank, jo wahan interest rate tay karta hai."
   ],
   [
    "Rate hike",
    "Interest rate badhana, taaki mehngai kam ho."
   ],
   [
    "Repo rate",
    "Wo rate jis pe RBI banks ko paisa udhaar deta hai."
   ]
  ],
  "src": [
   [
    "Al Jazeera, 9 Dec",
    "https://www.aljazeera.com/economy/2026/12/9/us-federal-reserve-raises-interest-rates-in-final-meeting-of-the-year"
   ],
   [
    "StockAnalysis, 9 Dec",
    "https://stockanalysis.com/news/fed-raises-rates-december-2026/"
   ],
   [
    "Business Standard (RBI), 4 Dec",
    "https://www.business-standard.com/finance/news/rbi-mpc-december-2026-repo-rate-hike-inflation-growth-gdp-sanjay-malhotra-126120400168_1.html"
   ]
  ]
 },
 {
  "id": "india-us-trade",
  "say": "India और America की trade deal पे एक source के मुताबिक, US Secretary of State Marco Rubio ने कहा है कि deal very close है, यानी बहुत क़रीब. लेकिन अभी इसका announcement तय नहीं है. PM Modi 14 December को G20 summit के लिए America जाने वाले हैं. Deal अभी sign नहीं हुई है, और final शर्तें अभी बाकी हैं.",
  "detail": {"h": "India-US trade deal: Rubio ne kaha \"very close\", par announcement ki date tay nahi", "dek": "US Secretary of State Marco Rubio ne 9 December ko kaha ki India ke saath trade deal bahut kareeb hai, par abhi announcement tay nahi hua.", "glance": ["Rubio: deal **\"very close\"**", "Bachi rukaawatein **\"not insurmountable\"**", "PM Modi **14 December** ko G20 ke liye US"], "secs": [["Kya kaha gaya", "US Secretary of State Marco Rubio ne 9 December ko kaha ki India ke saath trade deal \"very close\" hai, aur bachi rukaawatein \"not insurmountable\" hain. Lekin announcement ki date abhi tay nahi hai."], ["Pehle kya hua", "Pichhli baar Foreign Secretary Vikram Misri ne bhi kaha tha ki baat \"final stage\" mein hai."], ["Deal mein kya ho sakta hai", "Ek USTR report mein tariff ko 17% pe cap karne ki baat aayi hai. Deal ki poori sharten abhi saamne nahi aayi hain."], ["Aage kya", "PM Modi 14 December ko G20 ke liye US pahunchne wale hain. Deal abhi sign nahi hui hai. Ye khabar ek hi report (The Hindu ke hawale se) pe based hai."]]},
  "card": {
   "style": "quote",
   "quote": "We have made significant progress. I think we are very close and it's possible.",
   "by": "Marco Rubio, US Secretary of State",
   "ctx": "Rubio ne ye bhi kaha ki abhi G20 pe India ke saath trade deal announce karne ka plan nahi hai.",
   "more": "Ek aggregator page se, jo The Hindu ko quote karta hai. Deal abhi sign nahi hui.",
   "n": 8
  },
  "cat": "paisa",
  "update": true,
  "day": "8-9 Dec",
  "h": "India-US trade deal 'bahut kareeb', par announcement ki date abhi nahi",
  "parts": [
   "Shaadi ki baat pakki hone jaisi feeling hai, par card abhi chhape nahi. US Secretary of State Marco Rubio ne 9 December ko kaha deal **\"very close\"** hai, par abhi India ke saath trade deal ka **announcement tay nahi**.",
   "Rubio ke hisaab se bachi rukaawatein \"not insurmountable\" hain. Pichhli baar Foreign Secretary Vikram Misri ne bhi kaha tha baat **\"final stage\"** mein hai.",
   {"type": "timeline", "items": [{"d": "2026-12-09", "t": "Rubio: deal \"very close\""}, {"d": "2026-12-14", "t": "PM Modi G20 ke liye US pahunchenge"}], "cap": "Deal abhi sign nahi hui"},
   "Aage kya? PM Modi **14 December** ko G20 ke liye US pahunchne wale hain. Ek USTR report mein **tariff 17% pe cap** karne ki baat bhi aayi hai. Deal abhi **sign nahi hui**."
  ],
  "jargon": [
   [
    "USTR",
    "US Trade Representative, US ka trade deals karne wala office."
   ],
   [
    "Tariff",
    "Import pe lagne wala tax."
   ]
  ],
  "note": "Ye report The Hindu aur Moneycontrol ko quote karti hai.",
  "src": [
   [
    "Newsy Today (citing The Hindu), 10 Dec",
    "https://www.newsy-today.com/no-india-us-trade-deal-at-g20-says-marco-rubio/"
   ]
  ]
 },
 {
  "id": "tesla-spacex",
  "say": "एक source के मुताबिक, Tesla और SpaceX के merger की बात टूट गई है. दोनों companies की price, यानी valuation, पे सहमति नहीं बनी. इस ख़बर के बाद उस दिन Tesla का share करीब 9 percent नीचे खुलने के आसार थे. Elon Musk की तरफ़ से अभी कोई सीधा जवाब नहीं आया है.",
  "detail": {"h": "Tesla aur SpaceX ke merger ki baat tooti: valuation pe sahmati nahi bani", "dek": "TechCrunch ki report ke mutabiq dono companies ki committees company ki keemat pe agree nahi ho payi. Tesla ki Special Committee ab bhang kar di gayi hai.", "glance": ["Wajah: **valuation** pe sahmati nahi", "Tesla ki Special Committee: **dissolved**", "Tesla share lagbhag **9%** neeche khulne ke aasaar"], "secs": [["Kya hua", "TechCrunch ki report ke mutabiq Tesla aur SpaceX ke merger ki baat tooti. Dono companies ke CEO Elon Musk hain, phir bhi dono ki committees valuation, yaani company ki keemat, pe agree nahi ho payi."], ["Committee ka kya hua", "Tesla ki Special Committee ab \"has been dissolved\", yaani use bhang kar diya gaya hai."], ["Market ka reaction", "Us din Tesla ka share lagbhag 9% neeche khulne ke aasaar the, jabki SpaceX halka upar tha."], ["Aage kya", "Musk ya SpaceX ki taraf se seedha jawab abhi nahi aaya hai. Ye khabar ek hi report pe based hai."]]},
  "cat": "paisa",
  "day": "7 Dec",
  "h": "Tesla aur SpaceX ka merger tooti, wajah: daam pe sahmati nahi",
  "parts": [
   "Dono companies ke boss ek hi, Elon Musk, phir bhi deal nahi bani. TechCrunch* ki report hai ki **Tesla aur SpaceX ke merger ki baat tooti**, kyunki dono ki committees **valuation**, yaani company ki keemat, pe agree nahi ho payi.",
   {"type": "stamp", "k": "MERGER", "big": "DEAL OFF", "sub": "Valuation pe sahmati nahi", "doc": "TESLA × SPACEX", "tone": "neutral", "cap": "Tesla ki Special Committee dissolved. Tesla share lagbhag 9% neeche khulne ke aasaar."},
   "Tesla ki Special Committee ab **\"has been dissolved\"**. Us din Tesla ka share **lagbhag 9% neeche** khulne ke aasaar the, jabki SpaceX halka upar tha. Musk ya SpaceX ka seedha jawab abhi nahi aaya."
  ],
  "jargon": [
   [
    "Merger",
    "Do companies ka milkar ek ho jana."
   ],
   [
    "Valuation",
    "Company ki keemat kitni maani jaye."
   ]
  ],
  "note": "Khabar 7 December ki hai.",
  "src": [
   [
    "TechCrunch, 7 Dec",
    "https://techcrunch.com/2026/12/07/tesla-spacex-call-off-merger-over-disagreements-on-valuation/"
   ]
  ]
 },
 {
  "id": "us-chip-curbs",
  "say": "America के एक नए defence bill से China तक AI chips पहुँचना और मुश्किल हो सकता है. एक expert के मुताबिक, इससे Nvidia के Blackwell chips का China को export 18 महीने के लिए रुक सकता है. China ने कहा कि trade और tech को हथियार बनाना किसी के हित में नहीं. ध्यान रहे, ये bill अभी law नहीं बना है. House और Senate दोनों को इसे पास करना होगा.",
  "talk": [["A", "clear, a little dramatic", "Guddu, tech की दुनिया में नई खींचतान है. America के एक नए defence bill से China तक AI chips पहुँचना और मुश्किल हो सकता है."], ["B", "curious", "कितना मुश्किल, दीदी?"], ["A", "", "एक expert के मुताबिक, इससे Nvidia के Blackwell chips का China को export 18 महीने के लिए रुक सकता है."], ["B", "shocked", "<gasp> 18 महीने! China ने कुछ कहा?"], ["A", "calm", "China ने कहा कि trade और tech को हथियार बनाना किसी के हित में नहीं. <short pause> पर ध्यान रहे, ये bill अभी law नहीं बना है. House और Senate दोनों को इसे पास करना होगा."]],
  "detail": {"h": "America ka defence bill: China tak AI chips pahunchna aur mushkil ho sakta hai", "dek": "4,000 se zyada page ke salaana defence bill ka ek hissa China ki US AI chips tak pahunch kam karne ka hai. Bill abhi law nahi bana.", "glance": ["**4,000+** page ka bill, House Armed Services chair Mike Rogers ka", "Ek expert ke mutabiq Blackwell export **18 mahine** ruk sakta hai", "US mein Chinese gaadiyon pe **2042** tak ban"], "secs": [["Bill mein kya hai", "House Armed Services Committee ke chair Mike Rogers ka annual defence bill advanced chip exports pe Congress ko power deta hai, aur companies ko chips track karne honge. Isme US mein Chinese gaadiyon pe 2042 tak ban bhi hai."], ["Nvidia pe asar", "Former NSC official Chris McGuire ke mutabiq ye bill Nvidia ke Blackwell chips ka China ko export 18 mahine ke liye rok dega. Ye unka andaza hai."], ["China ka jawab", "China ne kaha ki trade aur tech ko \"weaponizing\" karna kisi ke hit mein nahi hai."], ["Aage kya", "House ka vote isi hafte ho sakta hai, par Senate ka version alag hai, isliye ye abhi law nahi hai. Nvidia CEO Jensen Huang aaj band kamre mein House Intelligence Committee ke saamne bolenge."]]},
  "card": {
   "style": "chat",
   "chat": [
    [
     "c",
     "US Congress China ko AI chips pe aur sakht hone ja raha hai."
    ],
    [
     "u",
     "Kaise?"
    ],
    [
     "c",
     "4,000 se zyada page ke defence bill mein chip exports pe Congress ko power, aur chips ki tracking zaroori."
    ],
    [
     "c",
     "Ek expert ke mutabiq Nvidia ke Blackwell chips China ko 18 mahine nahi bik payenge."
    ],
    [
     "u",
     "China ka kya kehna hai?"
    ],
    [
     "c",
     "China ne kaha trade aur tech ko 'weaponize' karna kisi ke hit mein nahi. House ka vote abhi pending hai."
    ]
   ],
   "n": 9
  },
  "cat": "tech",
  "day": "8-9 Dec",
  "h": "America ka naya bill: China tak AI chips pahunchna aur mushkil, Nvidia pe asar",
  "parts": [
   "4,000 se zyada page ka bill, par sabki nazar ek hisse pe hai: **AI chips**. House Armed Services Committee ke chair Mike Rogers ka **annual defence bill** China ki **US AI chips tak pahunch** kam karega.",
   {"type": "facts", "items": [{"n": 4000, "suf": "+", "u": "page ka defence bill"}, {"n": 18, "u": "mahine Blackwell export ruk sakta (expert ka andaza)"}, {"n": "2042", "u": "tak US mein Chinese gaadiyon pe ban", "sm": true}]},
   "Isme advanced chip exports pe **Congress ko power** milegi aur companies ko chips track karne honge. Former NSC official Chris McGuire kehte hain ye **Nvidia ke Blackwell chips** ka China ko export **18 mahine** ke liye rok dega. Bill mein Chinese gaadiyon pe US mein **2042 tak ban** bhi hai.",
   "China ka jawab: trade aur tech ko \"weaponizing\" karna kisi ke hit mein nahi. Aage kya? House ka vote isi hafte ho sakta hai, par Senate ka version alag hai, isliye **ye abhi law nahi** hai. Nvidia CEO Jensen Huang aaj band kamre mein House Intelligence Committee ke saamne bolenge."
  ],
  "jargon": [
   [
    "Export controls",
    "Kuch cheezein doosre deshon ko bechne pe sarkari rok."
   ],
   [
    "Blackwell",
    "Nvidia ke naye AI chips ki series."
   ]
  ],
  "note": "Ye Reuters ki report ki copy hai.",
  "src": [
   [
    "GV Wire (Reuters), 9 Dec",
    "https://gvwire.com/2026/12/09/us-house-to-consider-bill-with-new-china-tech-curbs-amid-nvidia-scandal/"
   ]
  ]
 },
 {
  "id": "tiktok-australia",
  "say": "Australia में 16 साल से छोटे बच्चों के लिए social media ban है. उसी के तहत पहला fine TikTok पे लगा है, 3 लाख 64 हज़ार Australian dollar का. ये fine इसलिए है क्योंकि TikTok ने कथित तौर पे माँगे गए documents नहीं दिए. TikTok का कहना है कि वो regulator के साथ काम कर रहा है.",
  "detail": {"h": "Australia ke under-16 social media kanoon mein pehla fine TikTok pe: A$364,000", "dek": "Fine ban todne ke liye nahi, balki regulator ko documents na dene ke liye laga hai. Ye is kanoon ke tahat pehla fine hai, aur maximum raashi hai.", "glance": ["Fine: **A$364,000**, jo maximum hai", "Wajah: **documents na dena**, ban todna nahi", "**16 saal** se kam: social media band"], "secs": [["Kanoon kya hai", "Australia mein 16 saal se chhote bachche social media nahi chala sakte. Ab is kanoon ke tahat pehla fine laga hai, TikTok pe: A$364,000, jo maximum raashi hai."], ["Fine kis baat ka", "Ye fine ban todne ka nahi, balki documents na dene ka hai. eSafety Commissioner jaanch rahe hain ki Meta, Snapchat, TikTok aur YouTube chhote users ko rokne ke liye theek kadam utha rahe hain ya nahi."], ["TikTok ka paksh", "TikTok ka kehna hai ki woh regulator ke saath kaam kar raha hai."], ["Aage kya", "Fine nahi bhara gaya to legal action ho sakta hai."]]},
  "card": {
   "style": "quote",
   "quote": "This is the first time our laws have been used to hold big tech to account for failing to act.",
   "by": "Anthony Albanese, Australia ke PM",
   "ctx": "Australia ke under-16 social media ban ke tahat TikTok pe pehla fine laga: A$364,000.",
   "more": "Fine documents na dene ke liye hai. TikTok ka kehna hai ki wo eSafety ke saath kaam kar raha hai.",
   "n": 10
  },
  "cat": "tech",
  "day": "9 Dec",
  "h": "Australia ka under-16 social media ban: pehla fine TikTok pe",
  "parts": [
   "Australia mein **16 saal se chhote bachche social media nahi chala sakte**. Ab is kanoon ka pehla fine laga hai, aur woh bhi **TikTok** pe: **A$364,000**, jo maximum hai.",
   {"type": "stamp", "k": "FINE", "big": "A$364,000", "sub": "Maximum fine · documents na dene pe", "doc": "eSAFETY COMMISSIONER → TIKTOK", "cap": "Under-16 social media kanoon ka pehla fine."},
   "Fine ban todne ka nahi, balki **documents na dene** ka hai. eSafety Commissioner jaanch rahe hain ki Meta, Snapchat, TikTok aur YouTube chhote users ko rokne ke liye theek kadam utha rahe hain ya nahi. TikTok kehta hai woh regulator ke saath kaam kar raha hai.",
   "Aage kya? Fine nahi bhara to **legal action** ho sakta hai."
  ],
  "jargon": [
   [
    "eSafety Commissioner",
    "Australia ka online safety regulator."
   ],
   [
    "A$",
    "Australian dollar."
   ]
  ],
  "src": [
   [
    "ABC News (Australia), 9 Dec",
    "https://www.abc.net.au/news/2026-12-09/tiktok-fined-for-failing-to-comply-under-social-media-crackdown/107481112"
   ],
   [
    "Mediaweek, 9 Dec",
    "https://www.mediaweek.com.au/tiktok-fined-364-000-for-major-breach-of-under-16-social-media-ban"
   ]
  ]
 },
 {
  "id": "chess-wcc",
  "say": "Chess World Championship में बड़ा मोड़ आया है. Sindarov ने game 12 में अपनी queen कुर्बान करके Gukesh को हरा दिया. अब score 7-5 है, Sindarov आगे. 14 games के match में 2 games बचे हैं. मतलब Sindarov को title के लिए बस एक draw चाहिए, और Gukesh को दोनों games जीतने होंगे. Game 13 आज शाम 7:30 बजे है.",
  "talk": [["A", "excited", "Guddu, chess की ख़बर सुनी? World Championship में बड़ा मोड़ आया है!"], ["B", "excited", "क्या हुआ? बताओ बताओ!"], ["A", "", "Sindarov ने game 12 में अपनी queen कुर्बान करके Gukesh को हरा दिया."], ["B", "amazed", "<gasp> Queen कुर्बान करके? Wow! अब score क्या है?"], ["A", "", "अब score 7-5 है, Sindarov आगे. 14 games के match में 2 games बचे हैं. <whispers> मतलब Sindarov को title के लिए बस एक draw चाहिए..."], ["B", "hopeful", "और Gukesh को दोनों games जीतने होंगे! Game 13 कब है?"], ["A", "cheerful", "आज शाम 7:30 बजे. <laugh> देखते हैं!"]],
  "detail": {"h": "World Chess Championship: queen sacrifice ke baad Sindarov title se ek draw door", "dek": "Game 12 mein Javokhir Sindarov ne move 33 pe apni queen kurbaan karke D Gukesh ko haraya. Score ab 7-5.", "glance": ["Score: Sindarov **7**, Gukesh **5**", "14 games ke match mein **2** game baaki", "Game 13 aaj **shaam 7:30 IST**"], "secs": [["Game 12 mein kya hua", "21 saal ke Javokhir Sindarov ne move 33 pe apni queen sacrifice ki aur D Gukesh ko haraya. Is jeet ke baad score Sindarov 7, Gukesh 5 ho gaya."], ["Ab title ka hisaab", "Match 14 games ka hai aur 2 game baaki hain. Sindarov ko title ke liye sirf ek draw chahiye, jabki Gukesh ko dono game jeetne honge."], ["Khiladiyon ne kya kaha", "Sindarov ne kaha, \"Today is the best day of my life.\" Gukesh ka jawab tha: \"If I play like this, I guess I deserve it.\""], ["Aage kya", "Game 13 aaj shaam 7:30 IST pe hai, aur game 14 kal. Zaroorat padi to tiebreak 12 December ko hoga."]]},
  "card": {
   "style": "deck",
   "vs": [
    [
     "Gukesh",
     5
    ],
    [
     "Sindarov",
     7
    ]
   ],
   "guess": {
    "q": "Game 12 ke baad score kya hai?",
    "o": [
     "6–6 barabar",
     "Sindarov 7–5 aage",
     "Gukesh 7–5 aage"
    ],
    "a": 1
   },
   "lines": [
    "Sindarov ne game 12 queen sacrifice se jeeta",
    "Sindarov ko bas ek draw chahiye",
    "Game 13 aaj shaam 7:30 IST, result pending"
   ],
   "n": 1,
   "ix": {
    "type": "chess",
    "a": [
     "Gukesh",
     5
    ],
    "b": [
     "Sindarov",
     7
    ],
    "left": 2,
    "total": 14
   }
  },
  "cat": "khel",
  "update": true,
  "day": "8-10 Dec",
  "h": "Queen kurbaan, title ek draw door: Sindarov 7, Gukesh 5",
  "parts": [
   "Abhi-abhi **21 saal** ke hue, aur **queen kurbaan** kar di. Ab title lagbhag haath mein.",
   "Game 12 mein **Javokhir Sindarov** ne move 33 pe apni queen sacrifice ki aur **D Gukesh** ko haraya. Score ab **Sindarov 7, Gukesh 5**.",
   {"type": "race", "items": [{"l": "Sindarov", "v": 7}, {"l": "Gukesh", "v": 5}], "max": 7.5, "finish": {"v": 7.5, "l": "Title: 7.5"}, "cap": "14 games ka match, 2 baaki. Sindarov ko bas ek draw (aadha point) chahiye."},
   "Cricket mein samjho: **2 over bache hain aur saamne wali team ko bas 1 run chahiye.** Sindarov ko title ke liye sirf **ek draw** chahiye, Gukesh ko **dono game jeetne** honge.",
   "Sindarov bole, \"Today is the best day of my life.\" Gukesh ka jawab seedha tha: \"If I play like this, I guess I deserve it.\"",
   "Aaj dekhna: game 13 **shaam 7:30 IST**. Game 14 kal, aur zaroorat padi toh tiebreak 12 December ko."
  ],
  "gist": "Gukesh 5, Sindarov 7. Aaj game 13 mein draw bhi hua to Sindarov champion.",
  "jargon": [
   [
    "Queen sacrifice",
    "Jaan-boojh kar apni queen dena, taaki aage badi jeet mile."
   ],
   [
    "Tiebreak",
    "Score barabar hone pe chhote time wale extra games."
   ]
  ],
  "src": [
   [
    "ESPN, 9 Dec",
    "https://www.espn.in/chess/story/_/id/50728648/gukesh-sindarov-fide-world-chess-championship-2026-game-12-analysis-chasing-miracles-familiar-flaw"
   ],
   [
    "ABC News, 9 Dec",
    "https://www.abc.net.au/news/2026-12-09/sindarov-gukesh-world-chess-championship-game-12/107478276"
   ],
   [
    "ChessBase India, 8 Dec",
    "https://chessbase.in/news/world-championship-2026-game-12-report"
   ]
  ]
 },
 {
  "id": "sa-test-women",
  "say": "Women's Test में India की bowlers ने कमाल किया! पहले दिन South Africa 276 पे all out हो गई. Sayali Satghare ने 4 wickets लिए, Sneh Rana ने 3, और Deepti Sharma ने 2. South Africa के लिए Marizanne Kapp ने 60 runs बनाए. Day 2 आज दोपहर करीब 1:30 बजे शुरू होगा, और result अभी pending है.",
  "detail": {"h": "Women's Test, Day 1: Sayali Satghare ke 4 wicket, South Africa 276 pe all out", "dek": "Gqeberha mein akele Test ke pehle din South Africa Women 98.5 over mein 276 pe simat gayi. India ki taraf se Sayali Satghare sabse kaamyaab rahi.", "glance": ["South Africa: **276** all out, **98.5** over", "Sayali Satghare: **4/52**", "Day 2 aaj **1:30 PM IST** ke aas-paas"], "secs": [["Pehla din", "Gqeberha mein India aur South Africa Women ke beech akele Test ke pehle din South Africa 276 pe all out ho gayi. Unki innings 98.5 over chali."], ["India ki bowling", "Sayali Satghare ne 52 run dekar 4 wicket liye. Sneh Rana ne 3/75 aur Deepti Sharma ne 2/46 ka yogdaan diya. Jintimani Kalita ko apna pehla Test wicket mila."], ["South Africa ki batting", "Marizanne Kapp ne 60, Sune Luus ne 51 aur Alexandra Candler ne 41 run banaye."], ["Aage kya", "India ki batting ka score abhi nahi aaya hai. Day 2 aaj dopahar lagbhag 1:30 IST pe shuru hoga."]]},
  "cat": "khel",
  "update": true,
  "day": "9-10 Dec",
  "h": "Sayali Satghare ke 4 wicket, South Africa 276 pe simti",
  "parts": [
   "Pehle din ka scorecard dekh ke Indian fans khush honge. Gqeberha ke akele Test mein **South Africa Women 276 pe all out** ho gayi, 98.5 over mein.",
   "Hero rahi **Sayali Satghare: 4/52**. Saath mein **Sneh Rana 3/75** aur **Deepti Sharma 2/46**. Aur Jintimani Kalita ko mila apna **pehla Test wicket**.",
   {"type": "units", "icon": "stump", "groups": [{"l": "Sayali Satghare (4/52)", "n": 4, "hideN": true}, {"l": "Sneh Rana (3/75)", "n": 3, "hideN": true}, {"l": "Deepti Sharma (2/46)", "n": 2, "hideN": true}, {"l": "Jintimani Kalita (pehla Test wicket)", "n": 1, "hideN": true}], "aria": "10 wicket: Satghare 4, Rana 3, Deepti 2, Kalita 1", "cap": "Har stump ek wicket. South Africa 276 all out, 98.5 over mein."},
   "South Africa ke liye Marizanne Kapp ne 60, Sune Luus ne 51 aur Alexandra Candler ne 41 banaye. Aage kya? India ki batting ka score abhi nahi aaya, aur **Day 2 aaj dopahar 1:30 IST** ke aas-paas shuru hoga."
  ],
  "jargon": [
   [
    "All out",
    "Team ke 10 wicket gir jana, innings khatam."
   ],
   [
    "4/52",
    "52 run dekar 4 wicket."
   ]
  ],
  "src": [
   [
    "Free Press Journal (IANS), 9 Dec",
    "https://www.freepressjournal.in/sports/ind-w-vs-sa-w-test-sayali-satghares-four-wicket-haul-helps-india-bowl-out-south-africa-for-276-on-day-1-in-gqeberha"
   ],
   [
    "Outlook (live blog), 9 Dec",
    "https://www.outlookindia.com/sports/cricket/south-africa-women-vs-india-women-only-test-day-1-live-score-sa-w-vs-ind-w-scorecard-commentary-latest"
   ]
  ]
 },
 {
  "id": "bwf-finals",
  "say": "Badminton से अच्छी ख़बर! BWF World Tour Finals में Lakshya Sen ने World Number 1 Kunlavut को 21-10, 21-12 से हरा दिया, सिर्फ़ 35 minute में. लेकिन PV Sindhu Chen Yu Fei से हार गईं. आज Lakshya का match Denmark के Anders Antonsen से है, और Sindhu का Japan की Akane Yamaguchi से.",
  "detail": {"h": "BWF World Tour Finals: Lakshya Sen ne World No. 1 ko haraya, Sindhu haari", "dek": "Lakshya Sen ne Kunlavut Vitidsarn ko 35 minute mein 21-10, 21-12 se haraya. PV Sindhu Chen Yu Fei se 19-21, 18-21 se haar gayi.", "glance": ["Lakshya: **21-10, 21-12**, **35 minute** mein", "2023 ke baad Kunlavut pe **pehli** jeet (IANS)", "Sindhu: **19-21, 18-21** se haar"], "secs": [["Lakshya ki jeet", "Lakshya Sen ne World No. 1 Kunlavut Vitidsarn ko 21-10, 21-12 se haraya, sirf 35 minute mein. IANS ki report ke mutabiq 2023 ke baad Kunlavut pe ye unki pehli jeet hai."], ["Sindhu ki haar", "PV Sindhu ka din achha nahi raha: Chen Yu Fei ne unhe 19-21, 18-21 se haraya."], ["Format kya hai", "Har group ke top 2 khiladi semifinal mein jaate hain, isliye dono ke liye abhi raasta khula hai."], ["Aage kya", "Aaj Lakshya ka mukabla Denmark ke Anders Antonsen se hai, aur Sindhu ka Japan ki Akane Yamaguchi se. Event 13 December tak Hangzhou mein chalega."]]},
  "card": {
   "style": "deck",
   "vs": [
    [
     "Lakshya Sen",
     2
    ],
    [
     "Kunlavut",
     0
    ]
   ],
   "lines": [
    "21-10, 21-12, lagbhag 35 minute mein",
    "PV Sindhu Chen Yu Fei se 19-21, 18-21 haari",
    "Aaj Lakshya vs Antonsen, result pending"
   ],
   "n": 4
  },
  "cat": "khel",
  "update": true,
  "day": "9-10 Dec",
  "h": "Lakshya Sen ne World No. 1 ko 35 minute mein haraya, Sindhu ki haar",
  "parts": [
   "35 minute, do game, aur samne **World No. 1**. **Lakshya Sen** ne Kunlavut Vitidsarn ko **21-10, 21-12** se haraya. IANS* ki report hai ki 2023 ke baad Kunlavut pe ye unki **pehli jeet** hai.",
   {"type": "facts", "items": [{"n": 35, "u": "minute mein jeet", "k": "good"}, {"n": "21-10, 21-12", "u": "Lakshya vs World No. 1 Kunlavut", "sm": true}]},
   "Par **PV Sindhu** ke liye din achha nahi raha: Chen Yu Fei se **19-21, 18-21** se haar gayi. Har group ke **top 2 semifinal** mein jaate hain, toh abhi sab khula hai.",
   "Aaj dekhna: Lakshya vs Denmark ke **Anders Antonsen**, aur Sindhu vs Japan ki **Akane Yamaguchi**. Event 13 December tak Hangzhou mein hai."
  ],
  "jargon": [
   [
    "Group stage",
    "Chhote groups mein har player sabse khelta hai, top players aage jaate hain."
   ]
  ],
  "note": "Pichhli edition mein venue Guangdong likha tha. Sahi: Hangzhou.",
  "src": [
   [
    "SocialNews.XYZ (IANS), 9 Dec",
    "https://www.socialnews.xyz/2026/12/09/bwf-world-tour-finals-lakshya-starts-campaign-with-win-sindhu-loses/"
   ],
   [
    "SportsLine, 9 Dec",
    "https://sportsline.news/news/lakshya-sen-stuns-world-no-1-kunlavut-as-pv-sindhu-falls-to-chen-yu-fei-at-bwf-finals"
   ]
  ]
 }
];

var DIGEST = [["odisha-hooch","india","Odisha sharab kand: 42 maut, BJD ka bandh"],["israel-eisenkot","duniya","Israel mein Eisenkot sarkar pe aaj confidence vote"],["fed-hike","paisa","US Fed ne rate 0.25% badhaaya, range 4-4.25%"],["us-chip-curbs","tech","US defence bill mein China pe naye AI chip curbs"],["chess-wcc","khel","Sindarov 7-5 aage, title se ek draw door"]];
