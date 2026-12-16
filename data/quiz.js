// Quiz (quiz.html): 5 quick questions per edition, keyed by the edition date (YYYY-MM-DD).
// Every question comes from one of that day's DIGEST stories (`id`), and every fact in it is in that story.
// q = question, o = options, a = index of the right option, why = Hinglish explanation shown after answering.
// A date with no entry here simply shows no Quiz pill on the page.
window.QUIZ = {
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
