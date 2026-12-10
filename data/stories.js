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
  "detail": {"h": "Odisha zehreeli sharab kaand: 42 maut, do bandh, aur Excise Minister ke istife ki maang", "dek": "Balasore ke Simulia ilaake mein 3 December ko nakli sharab peene ke baad kam se kam 42 log nahi rahe. Pehle 7 December ko Balasore mein aur phir 9 December ko poore Odisha mein BJD ne bandh bulaya.", "glance": ["Kam se kam **42** maut; **76** log ilaaj mein the (7 Dec tak)", "9 December: **8 ghante** ka Odisha bandh, **6 AM se 2 PM**", "BJD ki maang: Excise Minister ka istifa, har parivar ko **Rs 25 lakh**"], "secs": [["Kya hua", "3 December ko Balasore zile ke Simulia ilaake mein logon ne nakli (spurious) sharab pi. Uske baad se maut ka aankda badhta gaya. PTI ke mutabiq 7 December tak 42 log nahi rahe: 37 ki maut alag-alag hospitals mein hui, aur 5 ki apne gaon mein."], ["Hospitals ka haal", "Sabse zyada 19 maut Cuttack ke SCB Medical College mein hui, 12 Bhadrak District Hospital mein, 5 Balasore ke hospitals mein, aur 1 AIIMS Bhubaneswar mein. 7 December tak 76 log ilaaj mein the: 59 SCB Cuttack mein, 7 Bhadrak mein aur 10 AIIMS Bhubaneswar mein."], ["Pehla bandh: Balasore, 7 December", "BJD ne Balasore zile ke 12 blocks mein 12 ghante ka bandh bulaya. Jaleswar, Basta, Bhograi, Baliapal, Simulia, Soro aur Balasore shehar mein sadak aur national highway jam kiye gaye. Dukaanein, petrol pump aur kai school band rahe, aur buses-autos sadak pe nahi utre."], ["Doosra bandh: poora Odisha, 9 December", "9 December ko subah 6 se dopahar 2 baje tak state-wide bandh raha. Dukaanein, market, malls, private buses, school-college aur offices band rahe, aur Bhubaneswar station pe trains rokni padi. Ambulance, fire service, zaroori saamaan ki gaadiyan aur exam dene ja rahe students ko chhoot di gayi. Police ke mutabiq kahin badi hinsa nahi hui."], ["BJD kya keh rahi hai", "BJD MP Sulata Deo ne ise \"mass murder\" kaha aur daawa kiya ki maut \"nearly 50\" hain, jabki official aankda 42 hai. Party ki maangein: Excise Minister Prithviraj Harichandan ko hataaya jaaye, nishpaksh jaanch ho, zimmedaaron pe sakht action ho, har peedit parivar ko Rs 25 lakh mile, aur ilaaj kara rahe parivaron ki bhi madad ho. Deo ne kaha ki minister ke pad pe rehte judicial inquiry ka koi matlab nahi."], ["Sarkar ka paksh", "BJP ke Biranchi Narayan Tripathy ka kehna hai ki logon ne bandh ko nakaar diya. Excise Minister ne istifa nahi diya hai."], ["Aage kya", "Giraftaari, jaanch ya muaavze pe sarkar ki taraf se pakki jaankari abhi saamne nahi aayi hai."]]},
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
   {"type": "timeline", "calm": true, "items": [{"d": "2026-12-03", "t": "Simulia mein nakli sharab, kam se kam 42 log nahi rahe"}, {"d": "2026-12-07", "t": "76 log hospital mein"}, {"d": "2026-12-09", "t": "BJD ka 8 ghante ka Odisha bandh"}], "cap": "Ek hafte mein kya kya hua"},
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
  "detail": {"h": "Ganga Water Treaty 12 December ko khatam: India review chahta hai, Bangladesh renewal", "dek": "1996 ka samjhauta tay karta hai ki sookhe mausam mein Farakka Barrage pe Ganga ka paani dono desh kaise baantenge. 30 saal baad ye 12 December ko khatam ho raha hai, aur nayi deal pakki nahi.", "glance": ["**1996** mein sign hua, **30 saal** ke liye", "Expiry: **12 December 2026**", "30 saal mein technical committees ki **91** meetings"], "secs": [["Treaty kya hai", "Business Standard ke mutabiq December 1996 mein, Sheikh Hasina ke pehle kaarykaal mein, India aur Bangladesh ne ye 30 saal ka samjhauta kiya. Ye dry season (sookhe mausam) mein Farakka Barrage pe Ganga ke paani ke bantware ka framework deta hai. Iske tahat technical committees saal mein teen baar milti rahi, aur 30 saal mein 91 meetings hui."], ["Isse pehle kya tha", "Pehla Ganga samjhauta 1977 mein 5 saal ke liye hua tha. Uske baad teen saal har saal review hota raha, phir 1985 se 1988 tak ek teen saal ka samjhauta chala. Uske baad aath saal koi treaty nahi thi, jab tak 1996 wala nahi aaya."], ["Farakka Barrage", "Farakka Barrage 2,240 metre lamba hai. Ise Ganga ka paani Hooghly nadi mein bhejne ke liye banaya gaya tha, taaki Kolkata Port mein mitti na jame aur jahaz aa-ja sakein."], ["India ki chinta", "India ka kehna hai ki 1996 ke baad halaat badal gaye hain. Ganga basin mein 60 crore log nadi pe nirbhar hain. NTPC ke 2,100 MW Farakka power plant ko paani ki kami se 300 crore units (Rs 109 crore) bijli ka nuksaan hua, aur Kolkata Port ko 1997 se 2025 tak Rs 3,300 crore ka. Ek andaze ke mutabiq Bihar ko 2051 tak 2,000 cusecs zyada paani chahiye hoga. Bihar, UP, West Bengal aur Jharkhand ne apni raay Centre ko bheji hai, aur Jal Shakti ministry 30 saal ke naye pact ke khilaaf hai."], ["Bangladesh ki chinta", "Dhaka treaty renew karna chahta hai. Uske south-west ilaake ke liye paani ki chinta hai: Bangladesh ki sarkaron aur experts ka aarop hai ki sookhe mausam mein kam paani se khaara paani andar aaya, nadiyan kharab hui aur kheti ko nuksaan hua. 1977 ke samjhaute mein paani ki ek minimum guarantee thi, jo 1996 wale mein nahi hai, aur Dhaka use wapas chahta hai."], ["Dono taraf ki baat", "MEA ke spokesperson Randhir Jaiswal ne kaha: \"Water is an important development issue.\" Bangladesh ke adviser Zahed Ur Rahman ne kaha ki baat chal rahi hai, par 12 December se pehle deal ki \"no certainty\" hai. Unhone Sheikh Hasina ko, jo abhi India mein exile mein hain, ek \"key factor\" bataya. Report ke mutabiq August se dono deshon ke rishte kamzor hue hain."], ["Aage kya", "India ka kehna hai ki treaty khatam hone ke baad paani ke saare mudde Joint Rivers Commission mein uthte rahenge, jaise 1996 se pehle hota tha. Nayi deal kab aur kaisi hogi, ye abhi tay nahi."]]},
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
   {"type": "river", "src": "Ganga", "node": "FARAKKA", "a": "Hooghly · Kolkata", "b": "Padma · Bangladesh", "until": "2026-12-12", "untilL": "Treaty khatam hone mein", "aria": "Ganga ka paani Farakka barrage pe do raaston mein bantta hai: Hooghly ki taraf Kolkata, aur Padma ki taraf Bangladesh", "cap": "Schematic, naksha nahi. 1996 ka treaty sookhe mausam mein Farakka pe isi paani ka bantwara tay karta hai. Nayi deal abhi pakki nahi."},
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
  "detail": {"h": "Northeast ke 8 states ke liye Rs 30,000 crore: DoNER ki teen schemes 2030-31 tak", "dek": "IANS ki report ke mutabiq PM Modi ki adhyakshta mein Union Cabinet ne Ministry of DoNER ki teen central schemes ko FY 2026-27 se 2030-31 tak chalane ki manzoori di. Saara paisa Centre dega.", "glance": ["Kul **Rs 30,000 crore**, FY **2026-27 se 2030-31**", "**8** states: Arunachal, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura", "**100%** paisa Centre ka"], "secs": [["Faisla kya hai", "Union Cabinet ne Ministry of Development of North Eastern Region (MDoNER) ki Central Sector Schemes ko aage badhane ki manzoori di. Ye Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim aur Tripura ke liye hai."], ["Teen schemes", "Pehli, PM-DevINE 2.0: isme purani PM-DevINE, NESIDS (Roads) aur NESIDS-OTRI ko jod diya gaya hai, taaki projects jaldi pass aur poore hon. Doosri, North-Eastern Council ki schemes (SoNEC). Teesri, Special Development Packages (SDPs)."], ["Paisa kaise milega", "Shuru mein Rs 20,000 crore milenge, jisme Rs 10,000 crore pehle se chal rahe kaam ke bakaaye hain. Baaki lagbhag Rs 10,000 crore 16th Finance Commission cycle ke teesre saal, kharch ki raftaar dekh kar diye ja sakte hain. Teeno schemes 100% centrally funded hain."], ["Maqsad kya hai", "Sarkari statement ke mutabiq maqsad hai: infrastructure aur economy ko tez karna, naukriyan banana, rozgaar aur local business ko majboot karna, aur kamzor tabkon tak fayda pahunchana. Pichhle (15th Finance Commission) daur mein in schemes se sadak, health, education, paani, tourism, bijli aur digital connectivity ke kaam hue."], ["Nigraani kaise hogi", "Kaam MDoNER, North-Eastern Council aur state sarkaron ke zariye hoga. Nigraani ke liye Project Management Unit, PM GatiShakti, geo-tagging aur outcome monitoring ka istemaal hoga. Guidelines mein negative list, PPP aur blended finance ke options bhi honge."], ["Aage kya", "Ye khabar sarkari statement pe based ek hi report se hai. Opposition ki taraf se koi response abhi nahi aaya."]]},
  "cat": "india",
  "day": "9 Dec",
  "h": "Northeast ke liye Rs 30,000 crore: Cabinet ne schemes 2031 tak badhaayi",
  "parts": [
   "Northeast ke aathon states ke liye ek badi khabar. IANS* ki report hai ki Union Cabinet ne 9 December ko DoNER ministry ki schemes ko **2030-31 tak** chalate rehne ki haan kar di.",
   "Kul paisa **Rs 30,000 crore**. Pehle **Rs 20,000 crore** milenge (jisme Rs 10,000 crore pehle se chal rahe kaam ke hain), aur baaki **Rs 10,000 crore teesre saal**, kaam ki raftaar dekh kar. Jaise ghar ki renovation mein pehle aadha budget, phir kaam dekh ke baaki.",
   {"type": "states", "cols": 4, "items": [{"k": "SK", "l": "Sikkim", "r": 1, "c": 1}, {"k": "AR", "l": "Arunachal", "r": 1, "c": 3, "w": 2}, {"k": "AS", "l": "Assam", "r": 2, "c": 2, "w": 2}, {"k": "NL", "l": "Nagaland", "r": 2, "c": 4}, {"k": "ML", "l": "Meghalaya", "r": 3, "c": 2}, {"k": "MN", "l": "Manipur", "r": 3, "c": 4}, {"k": "TR", "l": "Tripura", "r": 4, "c": 2}, {"k": "MZ", "l": "Mizoram", "r": 4, "c": 3}], "total": {"n": 30000, "pre": "Rs ", "suf": " cr", "l": "8 states · 2030-31 tak · 100% Centre ka paisa"}, "aria": "Northeast ke 8 states, kul Rs 30,000 crore", "cap": "Schematic tiles, naksha nahi. Rs 20,000 crore shuru mein; baaki Rs 10,000 crore teesre saal, kharch dekh kar."},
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
  "detail": {"h": "Heritage PPP policy: monuments mein private nivesh, ticket wale monuments 144 se 500", "dek": "Northlines ki report ke mutabiq Union Cabinet ne National Policy for Heritage Public-Private Partnerships ko manzoori di. Monuments ki dekhbhaal aur suraksha sarkar ke paas rahegi; private partner visitor suvidhaon mein paisa lagayenge.", "glance": ["Ticket wale monuments: **144** se **500**, phase mein", "Target: **Rs 10,000 crore** nivesh, **80,000** jobs, teen saal mein", "Private partner ka contract: **15 saal**"], "secs": [["Policy kya hai", "Ye policy Centre ke protected monuments ke liye hai. Maqsad hai ki visitor infrastructure aur tourism services mein private paisa aaye. Conservation, suraksha aur niyam banane ki zimmedaari sarkar ke paas hi rahegi."], ["Abhi kya haal hai", "Desh mein 3,600 se zyada Centrally Protected Monuments aur archaeological sites hain, aur 45 UNESCO World Heritage Sites. Inme se sirf 144 pe ticket lagta hai. Report ke mutabiq kai jagah visitor suvidhaon, pahunch aur jaankari ki kami hai."], ["Kaam kaise hoga", "Paas-paas ki sites ko jod kar projects banenge, visitor potential aur conservation ki zaroorat dekh kar. Har project ki Detailed Project Report (DPR) banegi, jisme kamaai ka bantwaara aur risk tay honge. Private partner 15 saal tak ticket aur commercial kamaai se apna nivesh wapas lenge, aur zaroorat ho to sarkar Viability Gap Funding degi."], ["Visitors ko kya milega", "Plan mein museums, interpretation centres, guided tours, cultural shows, digital experiences aur behtar accessibility hai. 250 se zyada specialised heritage operators aur hospitality partners ko support milega, aur artists, kaarigar aur guides ke liye rozgaar ki ummeed hai."], ["ASI ka role", "Archaeological Survey of India (ASI) mein ek naya Heritage Investment Cell banega. Ek Unified Digital Infrastructure for Heritage nivesh, projects aur visitor services ki nigraani karega."], ["Aage kya", "Kaunse monuments pehle aayenge aur ye kab se lagu hoga, report mein nahi tha. Ye khabar ek hi report pe based hai."]]},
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
  "detail": {"h": "Riyadh ka Kingdom Tower Houthi hamle mein damage, 13 ghayal; ek hafte mein doosra tower", "dek": "Yemen ke Houthis ne Riyadh ki taraf missiles daagi. Saudi authorities ke mutabiq 302 metre ooncha Kingdom Tower kshatigrast hua aur 13 log ghayal hue.", "glance": ["**13** ghayal: **7** Saudi, **6** videshi", "Saudi daawa: **2** ballistic missiles giraayi", "Ek hafte mein **doosra** tower nishane pe"], "secs": [["Kya hua", "AFP ke mutabiq ek projectile Riyadh ke Olaya ilaake mein Kingdom Tower se takraaya. Saudi Civil Defence ne bataya ki 7 Saudi naagrik aur 6 videshi ghayal hue. Kingdom Tower 302 metre ooncha hai aur Saudi Arabia ki chhathi sabse oonchi building hai."], ["Saudi ka paksh", "Coalition ke spokesperson Turki al-Maliki ne kaha ki air defence ne Riyadh ki taraf aayi do ballistic missiles ko giraaya, phir bhi ek tower ko \"material damage\" hua. Hamle se pehle Riyadh mein emergency alert jaari hua tha, jo baad mein hata liya gaya."], ["Houthis ne pehle hi kaha tha", "Ek din pehle Houthi military spokesperson Yahya Saree ne Kingdom Tower khaali karne ko kaha tha aur use \"legitimate target\" bataya tha."], ["Ek ke baad ek hamle", "3 December ko missile girane ke dauraan Taawanyah office tower ke paas shrapnel se kam se kam 4 log ghayal hue. 6 December ko Houthi drone se Faisaliah Tower ko halka nuksaan hua, koi ghayal nahi hua. November mein Public Investment Fund ke tower aur Aramco ki ek building pe hamle hue the."], ["Pichhe ki kahani", "Houthis aur Saudi-backed, internationally recognised Yemeni sarkar ke beech ladaai is saal garmiyon mein phir shuru hui. Ab Riyadh ki mashhoor imaaratein zyada nishane pe hain."], ["Aage kya", "Building se jude Prince Alwaleed bin Talal ne kaha ki repair ka kaam turant shuru hoga. Kitna nuksaan hua, abhi saaf nahi."]]},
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
   {"type": "timeline", "calm": true, "items": [{"d": "2026-12-03", "t": "Ek office tower ke paas shrapnel, kam se kam 4 ghayal"}, {"d": "2026-12-06", "t": "Faisaliah Tower pe drone, koi ghayal nahi"}, {"d": "2026-12-08", "to": "2026-12-09", "t": "Kingdom Tower ko damage, 13 ghayal"}], "cap": "Riyadh mein ek hafte mein kya kya hua"},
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
  "detail": {"h": "Israel: Eisenkot ki 'emergency government' ka aaj Knesset mein imtihaan", "dek": "Purane army chief aur opposition leader Gadi Eisenkot aaj apni nayi sarkar ke liye confidence vote maang rahe hain. 120 seat ki Knesset mein bahumat ke liye 61 chahiye.", "glance": ["Bahumat: **61**, kul **120** seat", "Change bloc ke **47**; UTJ deal ke baad **54 tak** ho sakte hain", "Vote: **5:30 PM** Israel time, yaani lagbhag **9 PM IST**"], "secs": [["Kya ho raha hai", "Gadi Eisenkot, jo Yashar party ke leader aur Israel ke purane military chief hain, aaj Knesset mein confidence vote le rahe hain. October ke election mein kisi party ko bahumat nahi mila tha, aur Benjamin Netanyahu tab se caretaker prime minister hain. Sarkar banane ki deadline Monday ko khatam ho rahi hai."], ["Sarkar mein kaun", "Prastavit sarkar mein 26 minister honge, aur ye Israel ki 38vi sarkar hogi. Partners hain Yashar, Yesh Atid, Yisrael Beiteinu, the Democrats aur ultra-Orthodox UTJ. Avigdor Lieberman defence minister, Yair Lapid foreign minister aur Yair Golan internal security minister banenge."], ["Numbers ka hisaab", "Eisenkot ke Change bloc ke paas 47 members hain. UTJ ke saath deal ke baad unke paas 54 tak seats ho sakti hain, jo 61 se kam hai, par Al Jazeera ke mutabiq ek minority sarkar ke liye kaafi ho sakti hai. Netanyahu ko hataana chahne wali Arab-led parties ke support ki ummeed hai. Vote ek member pe bhi atak sakta hai."], ["UTJ deal kis baat pe", "Sabse bada mudda tha ultra-Orthodox mardon ki military service se chhoot. Report ke mutabiq unme se 10 percent se kam fauj mein jaate hain. Deal mein \"the principle of service for all\" ko kanoon mein likhne aur \"Torah students\" ka status tay karne ka vaada hai."], ["Dono taraf ki baat", "Netanyahu ne ise \"government of destruction\" kaha aur samarthakon ko virodh ke liye bulaya, haalaanki Israeli media ke mutabiq baad mein wo \"security reasons\" bata kar khud protest mein nahi gaye. Defence Minister Israel Katz ka aarop hai ki Eisenkot Iran pe ek aur US-Israel hamla rokne ke liye jaldi mein sarkar bana rahe hain; Eisenkot ka camp ye aarop nakaarta hai. Vote se do din pehle Yashar ke MP Hili Tropper ne istifa diya, ye kehkar ki Eisenkot ke prati unki vachanbaddhata aur janta se kiye vaadon mein faasla hai."], ["Aage kya", "Session shuru hone pe Eisenkot apni policy aur cabinet ki list pesh karenge, phir vote hoga. Is edition ke banne tak result nahi aaya tha."]]},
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
   "October ke election mein kisi ko majority nahi mili thi. Eisenkot ke Change bloc ke paas **47 members** hain, aur ab ultra-Orthodox party **UTJ ne bhi saath aane ki deal** kar li hai, jisse unke paas **54 tak** seats ho sakti hain. Baaki ummeed Arab-led parties ke support se hai. Al Jazeera* ki report kehti hai vote **ek member pe bhi atak** sakta hai.",
   {"type": "seats", "total": 120, "have": 47, "need": 61, "l": "Eisenkot ka Change bloc", "cap": "Har dot Knesset ki ek seat. UTJ ki deal ke baad 54 tak pahunch sakte hain; baaki ummeed Arab-led parties se."},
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
  "say": "एक ही source के मुताबिक, Afghanistan ने दावा किया है कि उसके हमलों में Pakistan के Balochistan में 24 Pakistani personnel मारे गए या घायल हुए. Pakistan ने इस दावे को बेबुनियाद बताया है. इसकी पूरी detail या कोई independent confirmation अभी नहीं है, इसलिए इसे दावा ही समझिए.",
  "detail": {"h": "Balochistan: Afghanistan ka hamle ka daawa, Pakistan ne kaha 'baseless'", "dek": "Afghanistan kehta hai uske airstrikes mein Pakistan ke Balochistan mein 24 Pakistani personnel maare gaye ya ghayal hue. Pakistan ne ise \"baseless and unsubstantiated\" bataya. Kisi independent pushti ka zikr nahi.", "glance": ["Afghanistan ka daawa: **24** personnel maare ya ghayal", "Pakistan: daawa **\"baseless\"**, ek drone giraaya", "Independent confirmation: **nahi**"], "secs": [["Afghanistan ka daawa", "Reuters ki report ke hawale se, Afghanistan ne kaha ki usne Pakistan ke dakshin-paschimi Balochistan province mein nishane lagaye aur airstrikes mein 24 Pakistani personnel ko maara ya ghayal kiya."], ["Hamla kyun", "Afghanistan ke mutabiq ye un Pakistani hamlon ka jawab tha jo Balochistan mein Barrick Mining ke ek project pe hue ek jaanleva hamle ke baad kiye gaye the."], ["Pakistan ka jawab", "Pakistani authorities ne Afghanistan ke bayaan ko \"baseless and unsubstantiated\" kaha. Unke mutabiq ek drone ko electronic countermeasures se rok kar giraaya gaya, aur ye \"without causing any casualties or damage\" gira."], ["Kya pata nahi", "Barrick Mining hamle mein kitne log maare gaye, wo kab hua, aur Afghanistan ne kitni ya kaun si jagah nishana banaayi, ye report mein nahi hai. Kisi teesre source ki pushti bhi nahi hai."], ["Aage kya", "Jab tak kisi independent source se pushti nahi hoti, dono baatein sirf daawe hain."]]},
  "cat": "duniya",
  "update": true,
  "day": "8-9 Dec",
  "h": "Afghanistan bola 'Balochistan mein hamla kiya', Pakistan ne kaha 'galat'",
  "parts": [
   "Afghanistan ka daawa hai ki uske hamlon mein Pakistan ke Balochistan mein **24 Pakistani personnel maare gaye ya ghayal** hue. Pakistan ne ise **\"baseless\"** bata kar nakaar diya, aur kaha ki ek drone giraaya gaya, bina kisi nuksaan ke.",
   {"type": "split", "a": {"k": "Afghanistan ka daawa", "big": "24", "t": "Pakistani personnel maare gaye ya ghayal"}, "b": {"k": "Pakistan ka jawab", "big": "Baseless", "t": "Ek drone giraaya, koi nuksaan nahi"}, "foot": "Independent confirmation: abhi nahi"},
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
  "detail": {"h": "US Fed ne interest rate 0.25% badhaya, range ab 4–4.25%; Trump naraz", "dek": "Saal ki aakhri meeting mein Federal Reserve ne rate badhaya, is saal ki doosri baar. Fed ke mutabiq economy tez chal rahi hai aur mehngai abhi bhi zyada hai, jabki President Trump bade cut ki maang kar rahe the.", "glance": ["Rate **+0.25%**: **3.75–4%** se **4–4.25%**", "Vote **12-0**; Oct 2025 ke baad sabse oonchi range", "Fed ka andaza: 2027 ke end tak **4.6%**"], "secs": [["Kya hua", "9 December ko Federal Reserve ne apni benchmark rate 0.25 percentage point badhakar 4–4.25% kar di. Ye is saal ki doosri hike hai: pehli September mein hui thi, jab rate 3.75–4% gayi. October mein Fed ne rate nahi badla tha. Is baar saare 12 members ne paksh mein vote diya."], ["Fed ne aisa kyun kiya", "Fed ke statement ke mutabiq \"Economic activity is expanding at a strong pace,\" aur gharelu kharcha majboot bana hua hai, jabki mehngai lakshya se upar hai. Fed ka pasandeeda mehngai ka paimaana, PCE index, October tak 12 mahine mein 3.8% badha, jabki lakshya 2% hai. Rate badhne se loan mehnge hote hain aur kharch dheema hota hai, jisse daamon pe dabaav ghatta hai."], ["Mushkil kya hai", "Naukri ka bazaar kamzor hai: November mein US economy ne 6,000 naukriyan gawaayi, aur is saal ye teesra mahina tha jab naukriyan bani kam, gayi zyada. Al Jazeera ke mutabiq rate badhaane se pehle se kamzor job market pe aur dabaav pad sakta hai. Yaani Fed ek patli rassi pe chal raha hai."], ["White House aur Fed: dono ki baat", "Trump ne pehle \"giant\" rate cut maanga tha. Faisle ke baad unhone Truth Social pe likha: \"The Federal Reserve is doing everything possible to kill the potentially Greatest Economy in the History of America.\" White House ke ek official ne kaha: \"The Fed is totally political.\" Fed Chair Kevin Warsh, jo May mein Jerome Powell ki jagah aaye, ne kaha: \"I said we would be independent in the conduct of monetary policy, and that's exactly what we've been.\""], ["India pe asar", "RBI ne 4 December ko repo rate 0.5% badhakar 5.5% se 6% kiya tha, kyunki India mein retail mehngai 6% ki upper limit paar kar gayi hai. RBI ka FY27 GDP growth ka andaza 7.5% hai. Fed ke faisle ka Sensex, Nifty aur rupee pe asar aaj market khulne ke baad dikhega."], ["Aage kya", "Fed officials ka median andaza hai ki 2027 ke end tak rate 4.6% tak ja sakti hai; 18 mein se 17 officials ko lagta hai rate aaj se upar hogi. Ye andaza hai, faisla nahi. Agla faisla 27 January ko."]]},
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
  "detail": {"h": "India-US trade deal: Rubio bole \"very close\", par G20 mein sign nahi hogi", "dek": "US Secretary of State Marco Rubio ne kaha ki India ke saath trade deal bahut kareeb hai, par Miami G20 summit mein iska announcement nahi hoga. Bachi rukaawaton pe kuch hafte aur lagenge.", "glance": ["Rubio: **\"very close\"**, rukaawatein **\"not insurmountable\"**", "Prastavit tariff cap: **17%** (threat **25%** ka tha)", "PM Modi **14 December** ko G20 ke liye US"], "secs": [["Kya kaha gaya", "Rubio ne kaha, \"we are not scheduled to announce a trade deal with India\" (The Hindu ke mutabiq). Saath hi bole, \"We have made significant progress. I think we are very close.\" Unke mutabiq bachi rukaawatein \"not insurmountable\" hain par \"a few more weeks of attention\" maangti hain."], ["India ki taraf se", "Foreign Secretary Vikram Misri ne 8 December ko kaha ki zyaadatar baatcheet poori ho chuki hai, par US ki Section 301 jaanch se jude kuch mudde baaki hain. Unhone kaha: \"We are more or less in a round-the-clock negotiation mode right now.\""], ["India kya nahi khol raha", "Commerce Minister Piyush Goyal ke mutabiq India chawal, gehun, soybean, makka, cheeni, ganna, dairy aur poultry ko US imports ke liye bina rok-tok nahi kholega. Machuare, handloom-handicraft kaarigar, GI products aur MSMEs ko bhi bachaaya gaya hai. Goyal ne kaha ki zaroori ye hai ki India ki tariff rate apne competitors se kam ho."], ["Tariff ka hisaab", "Ek USTR report ke mutabiq deal hone pe Indian saamaan pe US tariff 17% pe cap ho sakta hai, jabki Section 301 ke tahat 25% ki dhamki thi."], ["Kitna bada vyapaar", "2025 mein India ne US ko lagbhag $92.28 billion ka saamaan becha, jo India ke kul export ka lagbhag 20.75% hai, aur US se $50.27 billion ka khareeda. Yaani India ke paksh mein lagbhag $42 billion ka surplus."], ["Aage kya", "PM Modi apne chaar deshon ke daure mein 14 December ko G20 ke liye US pahunchenge. Deal abhi sign nahi hui. Ye khabar ek website ki report pe based hai jo The Hindu aur doosre sources ko quote karti hai."]]},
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
   {"type": "steps", "items": [{"l": "Baatcheet", "s": "done", "d": "Zyaadatar poori (Misri)"}, {"l": "Very close", "s": "now", "d": "Rubio, 9 Dec"}, {"l": "Sign", "s": "next", "d": "Abhi tay nahi"}], "chips": ["14 Dec: Modi G20 ke liye US", "Deal hui to tariff cap 17%"], "cap": "Rubio ke mutabiq G20 mein deal announce karne ka plan nahi; \"kuch hafte\" aur lagenge."},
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
  "detail": {"h": "Tesla aur SpaceX ke merger ki baat tooti: valuation pe sahmati nahi bani", "dek": "Elon Musk dono companies ke boss hain, phir bhi Tesla aur SpaceX ki committees ek doosre ki keemat pe agree nahi ho payi. Tesla ne filing mein baatcheet khatam hone ki baat maani.", "glance": ["Wajah: **valuation** pe sahmati nahi", "Tesla ki Special Committee: **dissolved**", "Tesla share lagbhag **9%** neeche khulne ke aasaar"], "secs": [["Kya hua", "Tesla ki filing ke mutabiq dono companies ne \"have terminated discussions regarding a potential business combination\". Wajah ye bataayi gayi ki wo kuch sharton pe, \"including… valuation\", agree nahi kar paayi. Yaani sabse bada jhagda is baat pe tha ki kaun si company kitne ki hai."], ["Baat shuru kaise hui", "Is saal February mein Musk ki AI company xAI ka SpaceX mein merger hua tha, aur June mein SpaceX ka IPO aaya. October mein dono taraf special committees bani taaki merger ki shartein dekhi ja sakein. Musk ne kaha tha ki dono ko milane mein \"a lot of merit\" hai."], ["Kya mushkil thi", "Report ke mutabiq merger hone pe Tesla ko apna China ka business bechna pad sakta tha. Tesla board chair Robyn Denholm ne pehle hi kaha tha ki deal ki koi guarantee nahi hai."], ["Committee ka kya hua", "Tesla ki Special Committee ab \"has been dissolved\", yaani use bhang kar diya gaya hai. Matlab abhi ke liye ye raasta band hai."], ["Market ka reaction", "Khabar ke baad Tesla ka share lagbhag 9% neeche khulne ke aasaar the, jabki SpaceX ka share halka upar tha."], ["Aage kya", "Musk ki taraf se is pe seedha bayaan abhi nahi aaya hai. Aage koi nayi baatcheet hogi ya nahi, ye saaf nahi hai."]]},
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
  "detail": {"h": "America ka defence bill: China tak AI chips pahunchna aur mushkil ho sakta hai", "dek": "4,000 se zyada page ke salaana defence bill (NDAA) mein China ki US AI chips tak pahunch kam karne ke kai niyam hain. Bill abhi law nahi bana, House aur Senate dono ko ek version pe agree karna hoga.", "glance": ["**4,000+** page ka bill, **8 Dec** ko jaari", "Ek expert ke mutabiq Blackwell export **18 mahine** ruk sakta hai", "US mein Chinese gaadiyon pe kam se kam **2042** tak ban"], "secs": [["Bill kya hai", "House Armed Services Committee ke chair Mike Rogers ne 8 December ko saal ka defence bill, NDAA, jaari kiya. Ye har saal paas hone wala bill hai jo fauj ka budget aur policy tay karta hai. Is baar isme China aur advanced chips pe kai sakht niyam jode gaye hain."], ["Chips pe kya niyam", "Advanced chip exports pe Congress ko zyada power milegi, aur companies ko apne chips track karne honge taaki wo galat haathon mein na jaayein. Bill mein MATCH Act bhi hai, jo America ke saathi deshon se chip banane ki machines, jaise ASML ki DUV machines, China ko bechne pe bhi rok lagwaane ko kehta hai. Kisi bhi desh ko door se (remote access) AI chips istemaal karne dene ke liye Commerce Department ka licence chahiye hoga."], ["Nvidia pe asar", "Former NSC official Chris McGuire ke mutabiq ye bill Nvidia ke sabse taakatwar Blackwell chips ka China ko export 18 mahine ke liye rok dega. Ye unka andaza hai, bill mein seedha aisa nahi likha. Nvidia CEO Jensen Huang aaj band kamre mein House Intelligence Committee ke saamne bolenge."], ["Chinese gaadiyon pe ban", "Bill US mein Chinese gaadiyon pe kam se kam 2042 tak rok lagata hai, jise aage badhaaya bhi ja sakta hai. GM aur Toyota jaisi companies ne iske liye lobbying ki thi. Is hisse pe alag vote hoga."], ["China ka jawab", "China ki foreign ministry spokesperson Mao Ning ne kaha ki trade aur tech ko \"Politicizing, instrumentalizing, and weaponizing\" karna kisi ke hit mein nahi hai."], ["Aage kya", "House ka vote isi hafte ho sakta hai. Senate ke version mein chips wale niyam lagbhag wahi hain, par poore bill pe dono houses ka samjhauta abhi nahi hua. Isliye abhi ye law nahi hai."]]},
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
   {"type": "lock", "chip": "BLACKWELL", "big": "18 mahine", "t": "tak China ko Nvidia Blackwell ka export ruk sakta hai. Ye ek expert ka andaza hai.", "aria": "AI chip pe taala, 18 mahine ka ghera", "cap": "Bill abhi law nahi bana. Isme Chinese gaadiyon pe 2042 tak ban bhi hai."},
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
  "detail": {"h": "Australia ke under-16 social media kanoon mein pehla fine TikTok pe: A$364,000", "dek": "Fine ban todne ke liye nahi, balki regulator ko maange gaye documents na dene ke liye laga hai. Ye is kanoon ke tahat pehla fine hai, aur maximum raashi hai.", "glance": ["Fine: **A$364,000**, jo maximum hai", "Wajah: **documents na dena**, ban todna nahi", "Aane wale kanoon mein fine **global turnover ka 5%** tak"], "secs": [["Kanoon kya hai", "Australia mein 16 saal se chhote bachche social media account nahi chala sakte. Platforms ki zimmedaari hai ki wo aise users ko rokein. eSafety Commissioner Julie Inman Grant ka office jaanch raha hai ki Meta, Snapchat, TikTok aur YouTube iske liye theek kadam utha rahe hain ya nahi."], ["Fine kis baat ka", "September se regulator ke paas companies se saboot aur documents maangne ki power hai. Regulator ke mutabiq TikTok ne maange gaye documents nahi diye, isliye pehla infringement notice use mila. A$364,000 is notice ki maximum raashi hai."], ["Kisne kya kaha", "PM Anthony Albanese: \"This is the first time our laws have been used to hold big tech to account\". Communications Minister Anika Wells: \"Refusing to hand over documents is not an option\". Inman Grant ne kaha, \"We are playing the long game.\""], ["TikTok ka paksh", "TikTok ka kehna hai ki woh regulator ke saath kaam kar raha hai."], ["Bada kanoon aane wala", "Lagbhag 12 mahine mein Australia mein 'duty of care' wale naye kanoon aa sakte hain, jinme companies pe unke global turnover ke 5% tak ka fine lag sakta hai. Yaani aage ke fine is se kahin bade ho sakte hain."], ["Aage kya", "Fine nahi bhara gaya to regulator court ja sakta hai. Doosri companies ki jaanch bhi chal rahi hai."]]},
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
  "detail": {"h": "World Chess Championship: queen sacrifice ke baad Sindarov title se ek draw door", "dek": "Geneva mein chal rahe match ke game 12 mein Uzbekistan ke Javokhir Sindarov ne apni queen kurbaan karke defending champion D Gukesh ko haraya. Score ab 7-5.", "glance": ["Score: Sindarov **7**, Gukesh **5**; title ke liye **7.5** chahiye", "14 games ke match mein **2** game baaki", "Game 13 aaj **shaam 7:30 IST**, Sindarov White se"], "secs": [["Game 12 mein kya hua", "21 saal ke Javokhir Sindarov ne move 33 pe apni queen sacrifice ki. Queen chess ka sabse taakatwar mohra hai, aur use jaan-boojh ke dena bahut bada risk hota hai. ESPN ke mutabiq Gukesh ne ek galti ke baad \"self-destructed\" kiya, aur kuch aur chaalon ke baad haar maan li."], ["Match ka background", "D Gukesh defending champion hain: unhone pichhle match mein Singapore mein Ding Liren ko haraya tha. Ye match Geneva mein 24 November se chal raha hai aur 12 December tak chalega."], ["Ab title ka hisaab", "14 games ke match mein jeetne ke liye 7.5 point chahiye. Sindarov ke paas 7 hain, isliye ek draw bhi unhe champion bana dega. Gukesh ko bache hue dono game jeetne honge taaki score 7-7 ho aur tiebreak aaye."], ["Kya ban sakta hai itihaas", "Agar Sindarov jeete to wo Uzbekistan ke pehle aur duniya ke 19ve undisputed World Champion banenge."], ["Khiladiyon ne kya kaha", "Sindarov ne kaha, \"Today is the best day of my life.\" Gukesh ka jawab tha: \"If I play like this, I guess I deserve it.\""], ["Aage kya", "Game 13 aaj shaam 7:30 IST pe hai, jisme Sindarov White pieces se khelenge. Game 14 kal hai, aur zaroorat padi to tiebreak 12 December ko hoga."]]},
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
  "detail": {"h": "Women's Test, Day 1: Sayali Satghare ke 4 wicket, South Africa 276 pe all out", "dek": "Gqeberha ke St George's Park mein akele Test ke pehle din India ne toss haara, pehle bowling ki, aur South Africa ko 98.5 over mein 276 pe rok diya.", "glance": ["South Africa: **276** all out, **98.5** over", "Sayali Satghare: **4/52**", "Day 2 aaj **1:30 PM IST** ke aas-paas"], "secs": [["Shuruaat", "India ne toss haara aur pehle bowling mili. Sneh Rana ne jaldi do bade wicket liye: Tazmin Brits aur captain Laura Wolvaardt. Lunch tak South Africa 92/2 thi."], ["Beech ka khel", "Alexandra Candler ne 102 ball pe 41 run banaye, phir Satghare ne unhe lbw kiya. Sune Luus ne 120 ball pe 51 banaye aur Deepti Sharma ka shikaar bani. Tea tak score 167/4 tha. Jintimani Kalita ne Dercksen (29) ko lbw karke apna pehla Test wicket liya."], ["Kapp ki paari", "Marizanne Kapp ne 133 ball pe 60 run banaye, jo unka teesra Test fifty hai. Wo South Africa ki sabse badi scorer rahi."], ["Aakhri over", "83ve over mein Satghare ne do wicket lekar match palat diya. 85 over ke baad score 232/8 tha. Aakhri wicket Deepti ne liya: Mlaba (19) ka catch Richa Ghosh ne pakda, aur innings 276 pe khatam hui."], ["Bowling ka hisaab", "Sayali Satghare 4/52, Sneh Rana 3/75, Deepti Sharma 2/46, aur Kalita 1 wicket."], ["Aage kya", "India ki batting ka score is edition ke banne tak nahi aaya tha. Day 2 aaj dopahar lagbhag 1:30 IST pe shuru hoga."]]},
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
  "detail": {"h": "BWF World Tour Finals: Lakshya Sen ne World No. 1 ko haraya, Sindhu haari", "dek": "Hangzhou mein saal ke aakhri bade badminton event ke pehle din Lakshya Sen ne Kunlavut Vitidsarn ko 35 minute mein haraya. PV Sindhu Chen Yu Fei se haar gayi.", "glance": ["Lakshya: **21-10, 21-12**, **35 minute** mein", "2023 ke baad Kunlavut pe **pehli** jeet (IANS)", "Sindhu: **19-21, 18-21** se haar"], "secs": [["Event kya hai", "BWF World Tour Finals saal ka aakhri event hai, jisme sirf top khiladi pahunchte hain. Ye 9 se 13 December tak Hangzhou, China mein hai. Khiladi 4-4 ke group mein khelte hain, aur har group ke top 2 semifinal mein jaate hain."], ["Lakshya ki jeet", "Lakshya Sen ne World No. 1 Kunlavut Vitidsarn ko 21-10, 21-12 se haraya, sirf 35 minute mein. IANS ki report ke mutabiq 2023 ke baad Kunlavut pe ye unki pehli jeet hai. Lakshya Group B mein hain, jisme Anders Antonsen aur Lanier bhi hain."], ["Sindhu ki haar", "PV Sindhu ko World No. 4 Chen Yu Fei ne 19-21, 18-21 se haraya. Dono games kareebi rahe. Chen ne 2026 mein Sindhu ke khilaaf 4 mein se 3 match jeete hain."], ["Sindhu ke liye kyun khaas", "2021 ke baad ye Sindhu ka pehla World Tour Finals hai. Unhone ye title 2018 mein jeeta tha. Wo Group A mein hain, jisme Akane Yamaguchi aur Chochuwong bhi hain."], ["Aage kya", "Aaj Lakshya ka mukabla Denmark ke Anders Antonsen se hai, aur Sindhu ka Japan ki Akane Yamaguchi se. Group ke top 2 hi aage jaayenge, isliye Sindhu ke liye aaj ka match bahut zaroori hai."]]},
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
   {"type": "score", "boards": [{"t": "Lakshya vs Kunlavut", "meta": "35 min", "rows": [{"l": "Lakshya Sen", "g": [21, 21], "win": true}, {"l": "Kunlavut V.", "g": [10, 12]}]}, {"t": "Sindhu vs Chen Yu Fei", "rows": [{"l": "PV Sindhu", "g": [19, 18]}, {"l": "Chen Yu Fei", "g": [21, 21], "win": true}]}]},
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

// Chai Ke Baad: one concept a day, shown after all the news. See "Chai Ke Baad" in REFRESH.md.
var CONCEPT = {
  name: 'Imposter Syndrome',
  kind: 'mind',
  one: 'Jab mehnat se kuch mila ho, par andar se lage ki "main iske laayak nahi hoon."',
  story: [
    'Priya ko office mein promotion mila. Boss ne meeting mein naam liya, sab ne taaliyan bajaayi, ghar pe mithai bhi aa gayi.',
    'Par raat ko Priya so nahi paayi. Dimaag mein ek hi baat ghoom rahi thi: "Ye galti se ho gaya hai. Ek din sabko pata chal jaayega ki main itni smart nahi hoon."',
    'Mazedaar baat? Uski team mein **sabse zyada kaam usi ne** kiya tha.'
  ],
  gist: [
    'Imposter syndrome woh feeling hai jab koi **apni mehnat se** kuch achieve kare, phir bhi use lage ki ye bas luck tha, aur kisi din wo "pakda" jaayega.',
    'Ye koi bimaari nahi hai. Bas **soch ka ek pattern** hai, jo bahut log feel karte hain.'
  ],
  fact: { big: '1978', t: 'Do psychologists, Pauline Clance aur Suzanne Imes, ne pehli baar isko naam diya ("impostor phenomenon"). Unhone dekha ki ye feeling aksar unhi logon mein thi jo kaam mein achhe the.' },
  chat: [
    ['Dost', 'Yaar pata nahi mujhe ye job kaise mil gayi. Wahan sab mujhse zyada smart hain.'],
    ['Aap', 'Ye imposter syndrome bol raha hai. Interview tumne diya tha, kismat ne nahi.']
  ],
  src: [
    ['Simply Psychology', 'https://www.simplypsychology.org/imposter-syndrome.html'],
    ['The Psychologist (BPS)', 'https://bps.org.uk/psychologist/feeling-fraud']
  ],
  next: { name: "Schrödinger's Cat", kind: 'science' }
};
