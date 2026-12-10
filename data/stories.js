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
/* ---------------- INDIA ---------------- */
{id:'odisha-hooch',card:{"style":"poster","big":"42","lines":["BJD ka 8 ghante ka Odisha bandh 9 Dec ko hua","Trains ruki, buses aur dukaane band rahi","Police: kahin badi hinsa ki report nahi","BJP: logon ne bandh ko nakaara"],"n":3},cat:'india',hero:true,mood:'serious',update:true,day:'3-9 Dec',
 h:`Odisha zehreeli sharab: 42 maut ke baad BJD ka bandh, trains aur buses ruki`,
 parts:[
  `Balasore ke Simulia ilaake mein 3 December ki nakli sharab ki ghatna mein **kam se kam 42 log maare gaye** hain. Ye aankda PTI ki 7 December ki report (ThePrint) aur The Hans India (10 Dec) dono mein hai. PTI ke mutabiq 7 December ko 76 log hospital mein the.`,
  `Opposition BJD ne 9 December ko subah 6 se dopahar 2 baje tak **8 ghante ka Odisha bandh** kiya. The Hans India ke mutabiq Cuttack mein bus service band rahi, dukaane, petrol pump aur kai school-college band rahe, aur Private Bus Owners' Association ne bhi buses road pe nahi utaari. ETV Bharat ke mutabiq **Bhubaneswar station pe trains roki gayi** aur sainkdon log phans gaye. Police ke mutabiq **kahin badi hinsa nahi hui**.`,
  `BJD ki maangein: Excise Minister Prithviraj Harichandan ko hataaya jaye, har parivar ko Rs 25 lakh mile, aur nishpaksh jaanch ho. Naveen Patnaik ne likha ki itni maut ke baad bhi BJP sarkar "has forgotten all sense of morality". BJD MP Sulata Deo ne "nearly 50" maut ka daawa kiya, **ye party ka daawa hai**, official aankda 42 hai.`,
  `Doosri taraf, BJP general secretary Biranchi Narayan Tripathy ne kaha ki **logon ne bandh ko nakaar diya** (The Hans India). Minister ne resign nahi kiya hai. Sarkar ki taraf se giraftaariyon ya compensation ki pakki jaankari in pages mein nahi thi.`
 ],
 gist:`Maut ka aankda 42. BJD ke bandh se trains, buses aur bazaar ruke. BJD minister ka resignation maang rahi hai, BJP kehti hai bandh fail raha.`,
 jargon:[
  ['Spurious liquor','Nakli ya zehreeli sharab, jisme aksar methanol jaisi cheez mili hoti hai.'],
  ['Bandh','Shutdown ka call. Dukaane aur transport band karwane ki koshish.'],
  ['Leader of Opposition','Assembly mein sabse badi opposition party ka neta. Odisha mein Naveen Patnaik.']
 ],
 note:`42 ka aankda 7 December tak ka official toll hai. Uske baad badla ho to in pages mein nahi tha.`,
 src:[['ThePrint (PTI), 7 Dec',U.printHooch],['The Hans India, 10 Dec',U.hansBandh],['ETV Bharat, 9 Dec',U.etvBandh]]},

{id:'ganga-treaty',card:{"style":"qa","qa":[["Kya ho raha hai?","India-Bangladesh ka 30 saal purana Ganga water treaty 12 December ko khatam ho raha hai."],["Bangladesh kya chahta hai?","Treaty renew ho, aur 1977 wali 'guarantee clause' wapas aaye. Dhaka ne 4 baar likhit mein talks maangi."],["India kya chahta hai?","Business Standard ke mutabiq India review chahta hai, jisme Bihar aur West Bengal ki zaroorat bhi gine, aur chhote time ka pact."],["Ab aage?","12 December se pehle naya deal pakka nahi hai. Agla paani baantne ka season 1 January 2027 se shuru hota hai."]],"n":6},cat:'india',day:'8-10 Dec',
 h:`Ganga water treaty 12 December ko khatam, India aur Bangladesh alag raah pe`,
 parts:[
  `India aur Bangladesh ke beech 1996 ka **Ganga Water Sharing Treaty 12 December ko lapse** ho raha hai. Ye 30 saal ka treaty Farakka pe Ganga ka paani dono deshon mein baantne ka formula deta hai. Business Standard (PTI inputs ke saath) ke mutabiq **Dhaka renewal chahta hai, New Delhi review**.`,
  `MEA spokesperson Randhir Jaiswal ne 8 December ko kaha ki paani "an important development issue" hai aur aise mudde Joint Rivers Commission dekhta hai. Business Standard ke mutabiq Jal Shakti Ministry ke sources 30 saal ke naye pact ke khilaaf hain aur chahte hain ki **Bihar aur West Bengal ki zaroorat** bhi gini jaye.`,
  `Bangladesh ki taraf se adviser Zahed Ur Rahman ne kaha ki baat chal rahi hai par 12 December se pehle naye deal ki **"no certainty"** hai. Unhone Sheikh Hasina (jo abhi India mein exile mein hain) ko ek "key factor" bataya. Outlook ke mutabiq Dhaka ne June se December tak **4 baar likhit mein talks maangi**, aur wo 1977 wali "guarantee clause" wapas chahta hai.`
 ],
 gist:`Ganga ka paani baantne wala treaty 12 Dec ko khatam. Bangladesh renewal chahta hai, India naye terms. Abhi koi deal pakka nahi.`,
 jargon:[
  ['Treaty lapse','Samjhauta apni muddat poori karke khatam ho jana.'],
  ['Farakka Barrage','West Bengal mein Ganga pe bana barrage, jahan se paani ka bantwara tay hota hai.'],
  ['Joint Rivers Commission','India-Bangladesh ki saajha body jo nadiyon ke mudde dekhti hai.']
 ],
 src:[['Business Standard (PTI inputs), 8 Dec',U.bsGanga],['Outlook, 7 Dec',U.outlookGanga]]},

{id:'cabinet-northeast',cat:'india',day:'9 Dec',
 h:`Cabinet ne Northeast ke liye Rs 30,000 crore ki schemes 2030-31 tak badhaayi`,
 parts:[
  `Ek hi source (IANS, SocialNews.XYZ pe) ke mutabiq Union Cabinet ne 9 December ko DoNER Ministry ki schemes ko **FY 2026-27 se 2030-31 tak** jaari rakhne ki manzoori di. Isme PM-DevINE 2.0 (jisme PM-DevINE aur NESIDS jode gaye), SoNEC aur Special Development Packages hain.`,
  `Kul outlay **Rs 30,000 crore** hai: shuru mein Rs 20,000 crore (jisme Rs 10,000 crore pehle se chal rahe kaam ke hain), aur **Rs 10,000 crore teesre saal** kharch ki raftaar dekh kar. Saari schemes 100% Centre ka paisa hain aur aathon Northeast states ko cover karti hain. Opposition ka koi response page pe nahi tha.`
 ],
 jargon:[['DoNER','Ministry of Development of North Eastern Region.'],['Outlay','Kisi scheme ke liye rakha gaya total budget.']],
 note:`Ek source (IANS). Sarkari PIB release khud dekh lena.`,
 src:[['SocialNews.XYZ (IANS), 9 Dec',U.snNE]]},

{id:'heritage-ppp',cat:'india',day:'9 Dec',
 h:`Heritage PPP policy ko Cabinet ki haan: 144 se 500 monuments pe ticket, 80,000 jobs ka target`,
 parts:[
  `Ek hi source (Northlines) ke mutabiq Cabinet ne **National Policy for Heritage Public-Private Partnerships** ko manzoori di. Lakshya hai teen saal mein **lagbhag Rs 10,000 crore ka private investment** aur **lagbhag 80,000 direct jobs**.`,
  `Page ke mutabiq abhi sirf **144 Centre-protected monuments pe ticket** lagta hai, jo phases mein **500 tak** jayega. Private company 15 saal ke concession mein ticket aur commercial kamaai se paisa wapas nikalegi. ASI mein ek Heritage Investment Cell banega. Timelines page pe nahi thi.`
 ],
 jargon:[['PPP','Public-Private Partnership. Sarkar aur private company milkar project chalate hain.'],['ASI','Archaeological Survey of India, jo purane monuments sambhalta hai.'],['Concession','Tay saalon ke liye project chalaane ka haq.']],
 note:`Ek source, aur page ka kuch hissa hi poora padha ja saka. Official release khud dekh lena.`,
 src:[['Northlines, 9 Dec',U.nlHeritage]]},

/* ---------------- DUNIYA ---------------- */
{id:'houthi-riyadh',card:{"style":"cinema","place":"RIYADH · KINGDOM TOWER","stats":[["13","ghayal"],["7 + 6","Saudi + foreigners"],["302 m","tower ki height"]],"line":"Houthi ne pehle hi tower khaali karne ki warning di thi. Damage ka assessment abhi chal raha hai.","n":5},cat:'duniya',update:true,day:'8-9 Dec',
 h:`Riyadh ke Kingdom Tower pe Houthi hamla: 13 ghayal, ek hafte mein doosra tower`,
 parts:[
  `AP aur Al Jazeera (Reuters, AFP ke saath) dono ke mutabiq Houthi hamle se Riyadh ke **Kingdom Tower ko nuksaan pahuncha aur 13 log ghayal hue**. Saudi Civil Defence ke mutabiq ghayalon mein **7 Saudi aur 6 videshi** hain.`,
  `Saudi-led coalition ke spokesperson Turki al-Maliki ne kaha ki air defence ne Riyadh ki taraf aayi **do ballistic missiles** ko giraaya, aur ek tower ko "material damage" hua. Houthi spokesperson Yahya Saree ne Tuesday ko tower khaali karne ki warning di thi aur use "legitimate target" kaha tha.`,
  `Tower ke maalik se jude Prince Alwaleed bin Talal ne kaha ki repair ka kaam turant shuru hoga. AP ke mutabiq ye 302 metre ka tower hai jisme IMF ka regional office bhi hai, aur Sunday ko Faisaliah Tower pe drone hamla hua tha. **Kitna nuksaan hua, abhi saaf nahi** (AP).`
 ],
 gist:`Houthi missile hamle mein Riyadh ka mashhoor tower damage, 13 ghayal. Saudi ne 2 missile giraane ka daawa kiya.`,
 jargon:[['Houthi','Yemen ka armed group, jise Iran ka support hai aur jo Saudi-led coalition se ladta hai.'],['Ballistic missile','Rocket jaisi missile jo upar jaakar apne target pe girti hai.']],
 src:[['ClickOrlando (AP), 9 Dec',U.apHouthi],['Al Jazeera (with Reuters, AFP), 9 Dec',U.ajHouthi]]},

{id:'israel-eisenkot',card:{"style":"qa","qa":[["Kya ho raha hai?","Israel ki Knesset mein aaj Gadi Eisenkot ki nayi sarkar pe confidence vote hai."],["Kitne vote chahiye?","120 seats mein se kam se kam 61. October ke election mein kisi ko majority nahi mili thi."],["Netanyahu kya keh rahe?","Unhone Eisenkot ki sarkar ko 'government of destruction' kaha aur supporters ko Knesset pe bulaya."],["Result?","Pending. Vote ek-do member pe atak sakta hai."]],"n":7},cat:'duniya',day:'9-10 Dec',
 h:`Israel: Eisenkot ki nayi sarkar pe aaj Knesset mein confidence vote`,
 parts:[
  `Al Jazeera (Reuters ke saath) ke mutabiq Gadi Eisenkot apni nayi "emergency government" ko **Thursday, 10 December ko Knesset ke confidence vote** mein le ja rahe hain. 120 seat wali Knesset mein **kam se kam 61 vote** chahiye. October ke election mein kisi party ko majority nahi mili thi.`,
  `Eisenkot ka Change bloc 47 members ka hai, aur unhe Arab-led parties aur shayad UTJ ka support milne ki ummeed hai. Report ke mutabiq **vote ek member pe bhi atak sakta hai**. Netanyahu ne ise "government of destruction" kaha, aur Defence Minister Israel Katz ne aarop lagaya ki Eisenkot Iran pe ek aur US-Israel hamla rokne ke liye jaldi kar rahe hain. **Eisenkot ke camp ne ye aarop nakaara**.`,
  `Times of Israel ke liveblog ke mutabiq vote ka time do ghante aage badhakar **5:30 PM local** (lagbhag raat 9 baje IST) kar diya gaya. **Result pending hai**.`
 ],
 jargon:[['Knesset','Israel ki parliament, 120 seats.'],['Confidence vote','Parliament mein vote jisse nayi sarkar ko majority ka support saabit karna hota hai.']],
 note:`Vote ka time Al Jazeera mein 2 PM aur Times of Israel ke baad wale update mein 5:30 PM hai. Baad wala update yahan liya hai.`,
 src:[['Al Jazeera (with Reuters), 9 Dec',U.ajIsrael],['Times of Israel, 9 Dec',U.toiIsrael]]},

{id:'pak-afg',cat:'duniya',update:true,day:'8-9 Dec',
 h:`Afghanistan ka Balochistan hamle ka daawa, Pakistan ne nakaara`,
 parts:[
  `Ek hi source (Just Security ka daily digest, Reuters ke hawale se) ke mutabiq Afghanistan ne daawa kiya ki uske hamlon mein Pakistan ke Balochistan mein **24 personnel ghayal** hue, aur **Pakistan ne is daawe ko nakaar diya**. Pichhli edition mein sirf Afghan paksh tha, ab Pakistan ka jawab bhi aaya hai.`,
  `Digest mein sirf ek-do line thi. Ghatna ki poori detail, jagah ya kisi independent confirmation ka zikr nahi tha, isliye original Reuters report khud padh lena.`
 ],
 note:`Ek source, aur wo bhi digest. Dono deshon ke daawe alag hain.`,
 src:[['Just Security digest (citing Reuters), 9 Dec',U.js]]},

/* ---------------- PAISA ---------------- */
{id:'fed-hike',card:{"style":"number","big":"4–4.25%","label":"US Fed ki nayi interest rate range","points":["0.25% ki hike, 2026 mein doosri baar","12 mein se 12 ne haan mein vote diya","2027 mein aur hike ka andaza"],"example":"Rate badhne se US mein loan mehenga hota hai. Isse duniya bhar ke market aur rupee pe asar padta hai.","guess":{"q":"Fed ne rate kitna badhaaya?","o":["0.10%","0.25%","1%"],"a":1},"n":2,"ix":{"type":"bars","title":"Fed rate ki upper limit, kab kitni","unit":"%","items":[["September 2026 ke baad",4,"Fed (Al Jazeera, StockAnalysis)"],["Ab, 9 Dec",4.25,"Fed (Al Jazeera, StockAnalysis)"],["2027 end, median andaza",4.6,"Fed officials ka projection, pakka nahi"]]}},cat:'paisa',update:true,day:'9-10 Dec',
 h:`US Fed ne rate 0.25% badhaaya, range ab 4 se 4.25%`,
 parts:[
  `Kal tak market is faisle ka intezaar kar raha tha. Ab Al Jazeera aur StockAnalysis dono ke mutabiq **US Federal Reserve ne rate 0.25% badhakar 4–4.25% kar diya**. Ye 2026 ki **doosri hike** hai, pehli September mein hui thi. Vote **12-0** raha.`,
  `Fed ke statement ke mutabiq economy "expanding at a strong pace" hai aur inflation "elevated" hai. StockAnalysis ke mutabiq officials ka median andaza hai ki **2027 ke end tak rate 4.6%** ho sakta hai (September mein ye 4.1% tha). Ye andaza hai, faisla nahi.`,
  `Chair Kevin Warsh ne kaha ki Fed "independent" hai. Al Jazeera ke mutabiq President Trump ne "giant" rate cut maanga tha, aur White House ke ek official ne kaha "The Fed is totally political." Isi din Bank of Canada ne bhi rate 0.25% badhaaya.`,
  `India ke liye: RBI ne bhi 4 December ko **repo rate 0.5% badhakar 6%** kiya tha (Business Standard). Fed ke faisle pe aaj Sensex-Nifty aur rupee kaise react karte hain, wo market khulne ke baad pata chalega, **abhi pending**.`
 ],
 gist:`US mein loan aur mehenga: Fed ne rate 4–4.25% kiya, aage aur hike ka ishaara. Aaj Indian market ka reaction pending.`,
 jargon:[['Fed','US ka central bank, jo wahan interest rate tay karta hai.'],['Rate hike','Interest rate badhana, taaki mehngai kam ho.'],['Repo rate','Wo rate jis pe RBI banks ko paisa udhaar deta hai.']],
 src:[['Al Jazeera, 9 Dec',U.ajFed],['StockAnalysis, 9 Dec',U.saFed],['Business Standard (RBI), 4 Dec',U.bsRbi]]},

{id:'india-us-trade',card:{"style":"quote","quote":"We have made significant progress. I think we are very close and it's possible.","by":"Marco Rubio, US Secretary of State","ctx":"Rubio ne ye bhi kaha ki abhi G20 pe India ke saath trade deal announce karne ka plan nahi hai.","more":"Ek aggregator page se, jo The Hindu ko quote karta hai. Deal abhi sign nahi hui.","n":8},cat:'paisa',update:true,day:'8-9 Dec',
 h:`India-US trade deal: Rubio bole "very close", par G20 pe announcement tay nahi`,
 parts:[
  `Pichli edition mein Foreign Secretary Vikram Misri ne kaha tha ki baat "final stage" mein hai. Ab ek hi source (Newsy Today, jo The Hindu aur Moneycontrol ko quote karta hai) ke mutabiq US Secretary of State **Marco Rubio ne 9 December ko kaha ki deal "very close" hai**, par "we are not scheduled to announce a trade deal with India" abhi ke liye.`,
  `Rubio ke mutabiq bachi rukaawatein "not insurmountable" hain. Page ke mutabiq **PM Modi 14 December ko G20 summit ke liye US** pahunchne wale hain. Ek USTR report mein tariff ko 17% pe cap karne ki baat bhi page pe thi. **Deal abhi sign nahi hui**, final shartein pending hain.`
 ],
 jargon:[['USTR','US Trade Representative, US ka trade deals karne wala office.'],['Tariff','Import pe lagne wala tax.']],
 note:`Ek aggregator source. The Hindu ki original report khud padh lena.`,
 src:[['Newsy Today (citing The Hindu), 10 Dec',U.nyRubio]]},

{id:'tesla-spacex',cat:'paisa',day:'7 Dec',
 h:`Tesla aur SpaceX ka merger cancel, valuation pe baat nahi bani`,
 parts:[
  `Ek hi source (TechCrunch, 7 Dec) ke mutabiq Tesla ne kaha ki **SpaceX ke saath merger ki baat-cheet tooti**, kyunki dono ki committees **valuation pe agree nahi** ho payi. Tesla ki filing ke mutabiq uski Special Committee "has been dissolved".`,
  `TechCrunch ke mutabiq us din **Tesla ka share lagbhag 9% neeche khulne** ke aasaar the, jabki SpaceX pre-market mein halka upar tha. Elon Musk ya SpaceX ka seedha response page pe nahi tha.`
 ],
 jargon:[['Merger','Do companies ka milkar ek ho jana.'],['Valuation','Company ki keemat kitni maani jaye.']],
 note:`Ek source, aur khabar 7 December ki hai.`,
 src:[['TechCrunch, 7 Dec',U.tcTesla]]},

/* ---------------- TECH ---------------- */
{id:'us-chip-curbs',card:{"style":"chat","chat":[["c","US Congress China ko AI chips pe aur sakht hone ja raha hai."],["u","Kaise?"],["c","4,000 se zyada page ke defence bill mein chip exports pe Congress ko power, aur chips ki tracking zaroori."],["c","Ek expert ke mutabiq Nvidia ke Blackwell chips China ko 18 mahine nahi bik payenge."],["u","China ka kya kehna hai?"],["c","China ne kaha trade aur tech ko 'weaponize' karna kisi ke hit mein nahi. House ka vote abhi pending hai."]],"n":9},cat:'tech',day:'8-9 Dec',
 h:`US defence bill mein China pe naye chip curbs, Nvidia ke Blackwell pe asar`,
 parts:[
  `Reuters (GV Wire pe) ke mutabiq House Armed Services Committee ke chair Mike Rogers ne **4,000 se zyada page ka annual defence bill** jaari kiya, jo **China ki US AI chips tak pahunch kam karega**. Isme advanced chip exports pe Congress ko power milegi aur companies ko chips track karne honge.`,
  `Former NSC official Chris McGuire ke mutabiq bill **Nvidia ke Blackwell chips ka China ko export 18 mahine ke liye rokega**. Bill mein Chinese gaadiyon pe US mein kam se kam 2042 tak ban bhi hai. China ke Foreign Ministry ne kaha ki trade aur tech ko "weaponizing" karna kisi ke hit mein nahi.`,
  `**House ka vote isi hafte** ho sakta hai, aur Senate ka version bhi aaya hai. Dono ko milana padega, isliye **ye abhi law nahi hai**. Reuters ke mutabiq Nvidia CEO Jensen Huang aaj (Thursday) House Intelligence Committee ke saamne band kamre mein testify karenge.`
 ],
 jargon:[['Export controls','Kuch cheezein doosre deshon ko bechne pe sarkari rok.'],['Blackwell','Nvidia ke naye AI chips ki series.']],
 note:`Ek source, par wo Reuters ki copy hai.`,
 src:[['GV Wire (Reuters), 9 Dec',U.gvChips]]},

{id:'tiktok-australia',card:{"style":"quote","quote":"This is the first time our laws have been used to hold big tech to account for failing to act.","by":"Anthony Albanese, Australia ke PM","ctx":"Australia ke under-16 social media ban ke tahat TikTok pe pehla fine laga: A$364,000.","more":"Fine documents na dene ke liye hai. TikTok ka kehna hai ki wo eSafety ke saath kaam kar raha hai.","n":10},cat:'tech',day:'9 Dec',
 h:`Australia ke under-16 social media ban mein pehla fine TikTok pe`,
 parts:[
  `ABC News (Australia) aur Mediaweek dono ke mutabiq eSafety Commissioner ne **TikTok pe A$364,000 (maximum) ka fine** lagaya. Ye under-16 ban ke tahat **pehla aisa notice** hai. Fine is baat ka hai ki TikTok ne kathit taur pe maange gaye **documents nahi diye**.`,
  `Ye documents us jaanch ka hissa hain ki Meta, Snapchat, TikTok aur YouTube 16 saal se chhote users ko rokne ke liye theek kadam utha rahe hain ya nahi. TikTok ke spokesperson ne kaha, "We continue to work with eSafety to satisfy its requirements for document production." Agar fine nahi bhara to aage legal action ho sakta hai (ABC).`
 ],
 jargon:[['eSafety Commissioner','Australia ka online safety regulator.'],['A$','Australian dollar.']],
 src:[['ABC News (Australia), 9 Dec',U.abcTiktok],['Mediaweek, 9 Dec',U.mwTiktok]]},

/* ---------------- KHEL ---------------- */
{id:'chess-wcc',card:{"style":"deck","vs":[["Gukesh",5],["Sindarov",7]],"guess":{"q":"Game 12 ke baad score kya hai?","o":["6–6 barabar","Sindarov 7–5 aage","Gukesh 7–5 aage"],"a":1},"lines":["Sindarov ne game 12 queen sacrifice se jeeta","Sindarov ko bas ek draw chahiye","Game 13 aaj shaam 7:30 IST, result pending"],"n":1,"ix":{"type":"chess","a":["Gukesh",5],"b":["Sindarov",7],"left":2,"total":14}},cat:'khel',update:true,day:'8-10 Dec',
 h:`Chess World Championship: Sindarov ne game 12 jeeta, 7-5 se aage, title se ek draw door`,
 parts:[
  `ESPN, ABC News aur ChessBase India teeno ke mutabiq **Javokhir Sindarov ne game 12 mein D Gukesh ko haraya**, move 33 pe apni **queen sacrifice** karke. Ab **Sindarov 7-5 se aage** hai aur 14 game ke match mein 2 game bache hain.`,
  `Matlab **Sindarov ko bas ek draw chahiye** title ke liye, jabki Gukesh ko dono game jeetne honge (ESPN). Sindarov ka 8 December ko 21va birthday tha. Unhone kaha "Today is the best day of my life", aur Gukesh ne kaha "If I play like this, I guess I deserve it."`,
  {type:'facts',items:[
    {n:'7-5',u:'Sindarov aage, 12 game ke baad',sm:true},
    {n:2,u:'game baaki (13, 14)'},
    {n:'7:30 PM',u:'Game 13, aaj (IST)',sm:true}]},
  `ChessBase India ke mutabiq **game 13 aaj, 10 December, shaam 7:30 baje IST** pe hai, game 14 kal, aur zaroorat padi to tiebreak 12 December ko. **Result pending hai**.`
 ],
 gist:`Gukesh 5, Sindarov 7. Aaj game 13 mein draw bhi hua to Sindarov champion.`,
 jargon:[['Queen sacrifice','Jaan-boojh kar apni queen dena, taaki aage badi jeet mile.'],['Tiebreak','Score barabar hone pe chhote time wale extra games.']],
 src:[['ESPN, 9 Dec',U.espnChess],['ABC News, 9 Dec',U.abcChess],['ChessBase India, 8 Dec',U.cbiChess]]},

{id:'sa-test-women',cat:'khel',update:true,day:'9-10 Dec',
 h:`Women's Test: Sayali Satghare ke 4 wicket, South Africa 276 pe all out`,
 parts:[
  `IANS (Free Press Journal pe) ke mutabiq Gqeberha mein akele Test ke pehle din **South Africa Women 98.5 over mein 276 pe all out** ho gayi. **Sayali Satghare ne 4/52** liye, Sneh Rana ne 3/75 aur Deepti Sharma ne 2/46. Jintimani Kalita ko apna pehla Test wicket mila.`,
  `South Africa ke liye Marizanne Kapp ne 60, Sune Luus ne 51 aur Alexandra Candler ne 41 banaye. Outlook ke live blog ke mutabiq lunch tak SA 92/2 thi aur dono early wicket Sneh Rana ne liye.`,
  `India ki batting ka score in pages mein nahi tha. **Day 2 aaj dopahar 1:30 baje IST** ke aas-paas shuru hoga, **result pending hai**.`
 ],
 jargon:[['All out','Team ke 10 wicket gir jana, innings khatam.'],['4/52','52 run dekar 4 wicket.']],
 src:[['Free Press Journal (IANS), 9 Dec',U.fpjTest],['Outlook (live blog), 9 Dec',U.outlookTest]]},

{id:'bwf-finals',card:{"style":"deck","vs":[["Lakshya Sen",2],["Kunlavut",0]],"lines":["21-10, 21-12, lagbhag 35 minute mein","PV Sindhu Chen Yu Fei se 19-21, 18-21 haari","Aaj Lakshya vs Antonsen, result pending"],"n":4},cat:'khel',update:true,day:'9-10 Dec',
 h:`BWF World Tour Finals: Lakshya Sen ne World No. 1 Kunlavut ko haraya, Sindhu haari`,
 parts:[
  `IANS (SocialNews.XYZ pe) aur SportsLine dono ke mutabiq **Lakshya Sen ne World No. 1 Kunlavut Vitidsarn ko 21-10, 21-12** se haraya, lagbhag 35 minute mein. IANS ke mutabiq 2023 ke baad ye Kunlavut pe unki pehli jeet hai.`,
  `**PV Sindhu Chen Yu Fei se 19-21, 18-21** se haar gayi. SportsLine ke mutabiq har group ke **top 2 semifinal** mein jaate hain. Event 9-13 December tak Hangzhou mein hai.`,
  `Aaj, Thursday ko, **Lakshya ka match Denmark ke Anders Antonsen** se hai, aur Sindhu ka agla match Japan ki Akane Yamaguchi se. **Dono ke result pending hain**.`
 ],
 jargon:[['Group stage','Chhote groups mein har player sabse khelta hai, top players aage jaate hain.']],
 note:`Pichli edition mein (NewsOnAir ke hawale se) venue Guangdong likha tha. IANS aur SportsLine Hangzhou likhte hain.`,
 src:[['SocialNews.XYZ (IANS), 9 Dec',U.snBwf],['SportsLine, 9 Dec',U.slBwf]]}
];

var DIGEST = [
  ['odisha-hooch','india','Odisha sharab kand: 42 maut, BJD ka bandh'],
  ['israel-eisenkot','duniya','Israel mein Eisenkot sarkar pe aaj confidence vote'],
  ['fed-hike','paisa','US Fed ne rate 0.25% badhaaya, range 4-4.25%'],
  ['us-chip-curbs','tech','US defence bill mein China pe naye AI chip curbs'],
  ['chess-wcc','khel','Sindarov 7-5 aage, title se ek draw door']
];
