// Quiz (quiz.html): 5 quick questions per edition, keyed by the edition date (YYYY-MM-DD).
// Every question comes from one of that day's DIGEST stories (`id`), and every fact in it is in that story.
// q = question, o = options, a = index of the right option, why = Hinglish explanation shown after answering.
// A date with no entry here simply shows no Quiz pill on the page.
window.QUIZ = {
  '2027-01-02': [
    {
      "id": "kashmir-gurez-avalanche-rescue",
      "q": "Gurez aur Tulail se ab tak kitne logon ko surakshit nikala gaya hai?",
      "o": [
        "Kareeb 20",
        "120",
        "500 se zyada"
      ],
      "a": 1,
      "why": "Sena, Air Force, Police aur NDRF ne **120 logon ko** nikala. Raaste aur phone band hone se madad pahunchne mein kai din lage."
    },
    {
      "id": "us-israel-fresh-strikes-iran",
      "q": "Israeli army ke mutabiq Iran par naye hamlon ka maqsad kya hai?",
      "o": [
        "Iran ke tel ke kuon par kabza",
        "Hormuz mein tolls band karwana",
        "Iran ke nuclear programme ko kamzor karna"
      ],
      "a": 2,
      "why": "Israeli army ka kehna hai ki maqsad **nuclear programme ko kamzor karna** hai, aur nishane par commanders, missile sites aur air defence the. Jawab mein Iran ne Israel par 30 se zyada missiles daagi."
    },
    {
      "id": "bjp-congress-fy26-ec-audit-report",
      "q": "FY26 ki audit report ke mutabiq BJP ki kul aamadani kitni rahi?",
      "o": [
        "₹3,178 crore",
        "₹547 crore",
        "₹1,789 crore"
      ],
      "a": 0,
      "why": "BJP ki aamadani **₹3,178 crore** rahi. ₹1,789 crore BJP ka kharch tha, aur ₹547 crore Congress ki aamadani thi."
    },
    {
      "id": "whatsapp-sim-binding-dot-rules",
      "q": "1 January 2027 se SIM-binding sabse pehle kin accounts par zaroori hui?",
      "o": [
        "Sirf business accounts",
        "Naye banne wale accounts",
        "Sirf WhatsApp Web wale"
      ],
      "a": 1,
      "why": "**Naye accounts** ab sirf SIM-binding ke saath banenge. Purane accounts ki jaanch charan mein hogi, aur uski aakhri tareekh abhi nahi bataayi gayi."
    },
    {
      "id": "adani-100-billion-ai-data-centres",
      "q": "Adani Group ne 2030 tak kitni AI data centre capacity ka target rakha hai?",
      "o": [
        "3 GW",
        "5 GW",
        "10 GW"
      ],
      "a": 0,
      "why": "2030 tak ka target **3 GW** hai. 5 GW ka target 2035 tak ka hai, aur 10 GW alag se nuclear power ka plan hai."
    }
  ],
  '2027-01-01': [
    {
      "id": "gurez-avalanche-disaster",
      "q": "Gurez ke haadse ke baad mausam vibhag ne kitne districts mein avalanche ka high-danger alert jari kiya?",
      "o": [
        "5 districts",
        "12 districts",
        "20 districts"
      ],
      "a": 1,
      "why": "Alert **12 districts** ke liye hai, jinme Bandipora, Baramulla, Ganderbal aur Kupwara shamil hain. Pahadi ilaqon mein jaane se pehle mausam ki chetavni dekhna zaroori hai."
    },
    {
      "id": "sp-congress-up-seat-sharing-2027",
      "q": "UP 2027 chunav ke liye SP ne Congress ko kitni seats ki list di hai?",
      "o": [
        "26 seats",
        "181 seats",
        "44 seats"
      ],
      "a": 2,
      "why": "List **44 seats** ki hai. 26 SP ka pehla offer tha aur 181 Congress ki shuruaati maang thi. Final number abhi **pending** hai."
    },
    {
      "id": "rbi-new-rules-jan-2027",
      "q": "RBI ke naye niyam mein cyber fraud ki raahat ke liye kitne din ke andar shikayat karni hogi?",
      "o": [
        "5 din",
        "15 din",
        "30 din"
      ],
      "a": 0,
      "why": "**5 din** ke andar, bank ko bhi aur 1930 helpline ya cyber crime portal par bhi. Raahat nuksan ka 85% tak hai, zyada se zyada ₹25,000, aur zindagi mein sirf ek baar."
    },
    {
      "id": "rail-parcel-app-door-to-door",
      "q": "Railways ki 'Ghar Se Ghar Tak' parcel service kab shuru honi hai?",
      "o": [
        "1 January",
        "26 January",
        "15 January"
      ],
      "a": 2,
      "why": "**15 January** se, pehle 8 shahron mein. App par booking hogi, logistics partner ghar se saaman uthayega aur train use doosre shahar le jayegi."
    },
    {
      "id": "la28-cricket-direct-qualification",
      "q": "LA 2028 Olympics ke men's cricket mein chhathi team kaise aayegi?",
      "o": [
        "ICC vote karega",
        "Bangladesh mein qualifier se",
        "Toss se"
      ],
      "a": 1,
      "why": "Paanch teams tay hain: India, Australia, South Africa, Great Britain aur USA. Chhathi team **February 2028** mein Bangladesh mein hone wale qualifier se aayegi."
    }
  ],
  '2026-12-31': [
    {
      "id": "delimitation-commission-formed",
      "q": "Naye Delimitation Commission ka chairperson kise banaya gaya hai?",
      "o": [
        "Chief Election Commissioner Gyanesh Kumar",
        "Justice Satish Chandra Sharma",
        "Union Law Minister"
      ],
      "a": 1,
      "why": "Supreme Court ke retired judge **Justice Satish Chandra Sharma** ko Delimitation Commission ka chairperson banaya gaya hai. Chief Election Commissioner **Gyanesh Kumar** is panel mein ex-officio sadasya hain. Commission ko apna kaam poora karne ke liye **2 saal ka samay** diya gaya hai."
    },
    {
      "id": "google-gemini-code-hack",
      "q": "Christmas ke dauran Google ke kin do AI models ka code chori hua?",
      "o": [
        "Gemini 3 Pro aur Flash",
        "Gemini Ultra aur Nano",
        "Gemini 4 Hydrogen aur Carbon"
      ],
      "a": 2,
      "why": "24 aur 25 December ko hacker ne Google ke testing environment se **Gemini 4 Hydrogen aur Gemini 4 Carbon** ka code nikaal liya. Google ka kehna hai ki **customer data tak pahunch ka koi saboot nahi mila**. Jaanch mein Google **FBI ke saath** kaam kar raha hai."
    },
    {
      "id": "ukraine-new-year-ceasefire-swap",
      "q": "New Year ceasefire ke saath shuru hui adla-badli mein pehle din kitne kaidi laute?",
      "o": [
        "700",
        "500",
        "1,400"
      ],
      "a": 0,
      "why": "Pehle din dono taraf se 350-350, yaani **700 kaidi** laute. **1,400** poori adla-badli ka total hai, aur **500** aur kaidiyon ki adla-badli January ki shuruaat mein tay hai."
    },
    {
      "id": "yes-bank-smbc-investment",
      "q": "Yes Bank ke board ne SMBC ke kitne crore ke investment plan ko manzoori di?",
      "o": [
        "₹35,000 crore",
        "₹75,000 crore",
        "₹53,180 crore"
      ],
      "a": 2,
      "why": "Yes Bank ke board ne Japan ke SMBC ke **₹53,180 crore** ke plan ko haan ki. SMBC **₹22.10 per share** par open offer bhi laayega. Shareholders ka vote aur **RBI ki manzoori abhi baaki** hai."
    },
    {
      "id": "world-blitz-carlsen-bodhana-2026",
      "q": "World Blitz ke women's final mein 11 saal ki kis khiladi ne silver jeeta?",
      "o": [
        "Zhu Jiner",
        "Bodhana Sivanandan",
        "Ediz Gurel"
      ],
      "a": 1,
      "why": "11 saal ki Indian-origin British khiladi **Bodhana Sivanandan** ne silver jeeta. Final mein unhe China ki **Zhu Jiner** ne 3-1 se haraya. **Ediz Gurel** open final mein Magnus Carlsen se haare, jinka ye 10va Blitz title hai."
    }
  ],
  '2026-12-23': [
    {
      "id": "chinakuri-mine-sc-plea",
      "q": "Chinakuri coal mine haadse ki jaanch ke liye kis tarah ki maang ki gayi hai?",
      "o": [
        "SIT ya CBI jaanch",
        "Sirf local police inquiry",
        "International agency investigation"
      ],
      "a": 0,
      "why": "Arzi mein maang hai ki jaanch **SIT** kare, jise koi former Supreme Court judge monitor kare, ya phir **CBI**. Reuters ke mutabiq 19 December tak is haadse mein **50 mazdooron ki maut** ho chuki thi."
    },
    {
      "id": "ukraine-russia-strikes-christmas",
      "q": "Ukraine pe ye hamle kab hue?",
      "o": [
        "Christmas ceasefire se kuch ghante pehle",
        "Ceasefire khatam hone ke baad",
        "New Year ki raat"
      ],
      "a": 0,
      "why": "Hamle Christmas aur New Year ke ceasefire se **kuch ghante pehle** hue, jinmein kam se kam **10 logon ki maut** hui aur Kyiv mein 18 log ghayal hue. Kyiv aur Zaporizhzhia mein bijli ki supply pe asar pada."
    },
    {
      "id": "ind-sl-t20-rajkot-win",
      "q": "Rajkot T20 match mein India ne Sri Lanka ko kitne wicket se haraya?",
      "o": [
        "3 wicket",
        "5 wicket",
        "7 wicket"
      ],
      "a": 1,
      "why": "India ne Rajkot mein Sri Lanka ko **5 wicket** se hara kar series mein 1-0 ki lead li hai. 3 wicket aur 7 wicket ke option galat hain kyunki match ka sahi margin 5 wicket tha."
    },
    {
      "id": "parliament-winter-session-day-3",
      "q": "Winter Session ke teesre din Lok Sabha mein kaun sa hour bina kisi disruption ke chala?",
      "o": [
        "Zero Hour",
        "Question Hour",
        "Budget Hour"
      ],
      "a": 1,
      "why": "Winter Session ke teesre din Lok Sabha ka **Question Hour** bina shor ke chala. Isse pehle ke dinon mein SIR aur adivasi adhikaaron pe Opposition ke protest ho rahe the. Usi din Lok Sabha ne **₹1,10,426.60 crore** ke extra kharch ko manzoori bhi di."
    },
    {
      "id": "gst-evasion-record",
      "q": "FY26 mein GST chori ke kitne case darj hue?",
      "o": [
        "2,176",
        "5,266",
        "40,449"
      ],
      "a": 1,
      "why": "FY26 mein **5,266** case darj hue, jo 5 saal mein sabse zyada hain. **40,449** case nahi, crore rupaye hai: itni rakam ki chori ka aarop hai. 2,176 ka number medical devices wali khabar ka hai."
    }
  ],
  '2026-12-19': [
    {
      id: 'chinakuri-42',
      q: 'Chinakuri khadaan haadse ke baad PM Modi ne kya kiya?',
      o: ['Kulti jaakar rescue site dekhi', 'Brussels se lautne ke baad high-level review meeting li', 'Naye mining kanoon ka elaan kiya'],
      a: 1,
      why: 'The Hindu ke mutabiq PM ne **Brussels se lautne ke baad** ek high-level review meeting li. Blast **13 Dec** ko hua tha, aur rescue team ab bhi baaki mazdooron ki talaash mein hai.'
    },
    {
      id: 'fdi-psb-bill',
      q: 'Naya bill sarkari banks mein videshi nivesh (FDI) ki seema kitni karega?',
      o: ['20% se 26%', '20% se 49%', '49% se 74%'],
      a: 1,
      why: 'Seema **20% se 49%** karne ki taiyari hai. Ye Winter Session (21 se 30 Dec) ke saat billon mein se ek hai. Bill kab pesh hoga, ye abhi **tay nahi**.'
    },
    {
      id: 'canada-250bn',
      q: 'Trade deal ke tahat Canada ne India mein kitne FDI ka vaada kiya?',
      o: ['$50 billion, 5 saal mein', '$250 billion, 15 saal mein', '$568 billion, 10 saal mein'],
      a: 1,
      why: 'Piyush Goyal ke mutabiq **15 saal mein $250 billion**. $50 billion wala number 2030 tak ke bilateral trade ka lakshya hai. Signing **2027** mein ho sakti hai.'
    },
    {
      id: 'shreya-voice',
      q: 'Shreya Ghoshal case mein Bombay High Court ne kya roka?',
      o: ['Unke gaane radio pe bajana', 'Bina ijaazat unka naam, awaaz aur chehra istemaal karna', 'Unke naye album ki release'],
      a: 1,
      why: 'Court ne AI platforms aur sellers ko **bina ijaazat naam, awaaz aur chehra** istemaal karne se roka. Court ne likha: "A voice is as personal to a singer as her face and body." Agli sunwai **30 March 2027** ko.'
    },
    {
      id: 'squash-bronze',
      q: 'World Squash Team Championships mein India ke mardon ka result kya raha?',
      o: ['Gold, France ko haraakar', 'Bronze, pehli baar podium', '5th, pichhli baar jaisa'],
      a: 1,
      why: 'India semi-final mein France se 1-2 se haara, par semi tak pahunchne se **pehla bronze** pakka ho gaya. Isse pehle sabse achha result **2024 mein 5th** tha.'
    }
  ],
  '2026-12-20': [
    {
      id: 'chinakuri-50',
      q: 'Chinakuri khadaan mein rescue mein sabse badi rukawat kya hai?',
      o: ['Raste mein barf', 'Baadh ka paani aur zehreeli gas', 'Machinery ki kami'],
      a: 1,
      why: 'Andar **baadh ka paani aur zehreeli gas** rescue rok rahe hain. Videsh ke mining experts technical madad de rahe hain, aur **8 mazdoor** ab bhi laapata hain.'
    },
    {
      id: 'india-sl-series',
      q: 'Teesre ODI mein India ne 312 ka target kitne wicket kho kar chase kiya?',
      o: ['Sirf 1 wicket', '4 wicket', '6 wicket'],
      a: 0,
      why: 'Sirf **1 wicket**: India 47.2 over mein **314/1**. Gill **172*** aur Kohli **107*** naabad rahe, aur India ne series **2-1** jeeti.'
    },
    {
      id: 'exports-568',
      q: 'April-October mein India ke exports kitne rahe?',
      o: ['Lagbhag $863 billion', 'Lagbhag $568 billion', 'Lagbhag $250 billion'],
      a: 1,
      why: 'Lagbhag **$568 billion**, pichhle saal se **16% se zyada**. $863 billion poore 2025-26 ka total tha. Banks se export credit March tak kam se kam **20%** badhane ko kaha gaya hai.'
    },
    {
      id: 'black-sea-tanker',
      q: 'Black Sea mein hamle ke baad tanker ke do Indian sailor kahan le jaaye gaye?',
      o: ['Turkey', 'Romania', 'Wapas India'],
      a: 1,
      why: 'Minister Sarbananda Sonowal ke mutabiq dono Indian **surakshit** hain aur unhe **Romania** le jaaya gaya. Tanker ke Turkish captain laapata hain. Russia merchant jahaazon ko nishana banane se **inkaar** karta hai.'
    },
    {
      id: 'whatsapp-ai',
      q: 'Doosre AI assistants band karne ke baad Meta ne India mein WhatsApp pe kaunsa apna AI launch kiya?',
      o: ['Muse', 'Gemini', 'Copilot'],
      a: 0,
      why: 'Meta ne apna AI assistant **Muse** launch kiya. IT Minister Ashwini Vaishnaw ne kaha ki sarkar Meta ko is **restrictive policy** pe baat karne bulayegi. Meta ne report pe jawab nahi diya.'
    }
  ],
  '2026-12-12': [
    {
      id: 'lakshya-sf',
      q: 'Lakshya Sen ne world champion Alex Lanier ko kis score se haraaya?',
      o: ['21-10, 21-12', '21-12, 21-13', '18-21, 21-19, 21-15'],
      a: 1,
      why: 'Sahi jawab **21-12, 21-13**, sirf 45 minute mein. 21-10, 21-12 wala score world No. 1 Kunlavut Vitidsarn ke khilaaf tha, aur teen game wala Antonsen ke khilaaf. Group B mein unbeaten rehkar Lakshya **2021 ke baad pehli baar** semi-final mein pahunche.'
    },
    {
      id: 'reliance-kg',
      q: 'Reliance Centre ko ₹16,371 crore kaise dega?',
      o: ['Ek hi baar mein, aaj', 'Do barabar kisht: Dec 2026 aur Apr 2027', '12 mahine ki EMI mein'],
      a: 1,
      why: 'Rakam **do barabar kisht** mein jayegi: Dec 2026 aur Apr 2027. Jaise society ka purana bakaya mediator ke saamne tay hua aur do kisht mein chukega. Ye Reliance ke 66.67% hisse ka settlement hai; BP (33.33%) ki baat-cheet alag chal rahi hai.'
    },
    {
      id: 'ganga-treaty',
      q: 'Aaj khatam ho raha Ganga paani ka samjhauta kab sign hua tha?',
      o: ['1982 mein', '12 December 1996 ko', '2011 mein'],
      a: 1,
      why: '**12 December 1996** ko sign hua tha, aur aaj 12 December 2026 ko uske 30 saal poore ho rahe hain. 1982 wala ek purana temporary arrangement tha, jaisa 4 December ke roundtable mein phir sujhaya gaya. Renewal ya temporary deal abhi **pending** hai.'
    },
    {
      id: 'tps-venezuela',
      q: '9th Circuit ke faisle se lagbhag kitne Venezuelan logon ka TPS juda hai?',
      o: ['Lagbhag 11,000', 'Lagbhag 60 hazaar', 'Lagbhag 6 lakh'],
      a: 2,
      why: 'Lagbhag **6 lakh**. Democracy Now* ki report hai ki court ne ekmat se kaha ki unka TPS (Temporary Protected Status) khatam karna gair-kanooni tha. 11,000 wala number Lebanese logon ka hai, jinka TPS February mein khatam hoga. Supreme Court mein appeal ki ummeed hai, abhi pending.'
    },
    {
      id: 'nvidia-huang',
      q: 'Nvidia ke board ne Jensen Huang ki base salary kitni kar di?',
      o: ['$1', '$1 million', 'Zero, poori band'],
      a: 0,
      why: 'Sirf **$1**, aur bonus **2028 tak freeze** (Democracy Now* ki report). Senate Banking Committee ke saamne Huang ne kaha, "I take full responsibility for these mistakes, and I\'m deeply sorry." Probes ke nateeje abhi pending hain.'
    }
  ],
  '2026-12-16': [
    {
      id: 'series-ki-dor',
      q: 'Bengaluru ke doosre ODI se pehle Sri Lanka 1–0 se aage tha. India doosra jeete toh kya hoga?',
      o: ['India series jeet jaayega', 'Series 1–1 par aa jaayegi', 'Sri Lanka series jeet jaayega'],
      a: 1,
      why: 'Pehla Sri Lanka ke naam tha. India doosra jeete toh **ek match dono ke naam**. Teen match ki series ka faisla phir teesre mein hoga.'
    },
    {
      id: 'seat-ka-sawaal',
      q: 'Priyanka Dwivedi ki yaachika mein kis baat par aapatti hai?',
      o: ['Aarakshan ko seatein badhaane se jodne par', 'Mahilaon ke liye aarakshan par', 'January mein sunvaai par'],
      a: 0,
      why: 'Yaachika mein sawaal **seatein badhaane ki shart** par hai. Supreme Court ne January mein sunvaai ki baat kahi hai. Faisla abhi baaki hai.'
    },
    {
      id: 'call-ke-baad',
      q: 'Gemini Live se email ka draft maanga aur phone lock kar diya. Google ke mutaabik ab kya ho sakta hai?',
      o: ['Email apne aap send ho jaayegi', 'Draft hamesha delete ho jaayega', 'Draft banta reh sakta hai'],
      a: 2,
      why: 'Baat khatam hone ke baad bhi **kaam jaari reh sakta hai**. Draft taiyaar hone ka alert aaye toh pehle padh lijiye. Draft banana aur mail bhejna do alag kaam hain.'
    },
    {
      id: 'do-ghaate',
      q: 'November ke hisaab mein sevaayein jodne par ghaata chhota kyun dikha?',
      o: ['Maal ki khareed zero thi', 'Sevaaon se kamaai unke kharch se zyaada thi', 'Maal ka export gina hi nahi'],
      a: 1,
      why: 'Maal ka ghaata 49.63 arab dollar tha. Sevaaon mein andaazan **16.09 arab dollar** zyaada aaye. Dono panne jode toh kul ghaata kareeb **33.54 arab dollar** raha.'
    },
    {
      id: 'dukaan-ki-file',
      q: 'Doral Declaration mein chhote kaarobaar ke liye kya baat hui?',
      o: ['Har dukaan ko pakka loan', 'Sabke liye ek hi byaaj dar', 'Paisa, baazaar aur digital auzaar milna aasaan karna'],
      a: 2,
      why: 'G20 ne **kaagazi kaam ghataane** aur chhote kaarobaar ki pahunch badhaane ki baat ki. Achaar ke martabaan ke liye loan mil hi jaayega, aisi guarantee nahi di.'
    }
  ]
};
