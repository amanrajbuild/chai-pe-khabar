/* Stories Lab 2: eight test styles for the News stories viewer. Experiment only, never loaded by index.html.
   Uses the viewer's own helpers (STYLES, stTheme, stHead, stCat, esc), so an approved style can be moved over as it is. */
function l2tag(n){ return '<div class="lab-tag">Test style '+n+'</div>'; }
function l2head(s){ return '<div class="st-cat">'+stCat(s)+'</div><h2 class="st-h l2-h">'+esc(s.h)+'</h2>'; }

STYLES.episodes=function(s,c){
  var last=c.eps.length-1;
  return l2tag('1: Story so far')+l2head(s)+'<ol class="l2-eps">'+c.eps.map(function(e,i){
    return '<li class="'+(i===last?'new':'')+'" style="--i:'+i+'"><div class="no"><small>'+(i===last?'New':'Part')+'</small>'+(i+1)+'</div><p><time>'+esc(e[0])+'</time>'+esc(e[1])+'</p></li>'; }).join('')+'</ol>'
    +'<div class="l2-nextep"><b>Next part:</b> '+esc(c.next)+'</div>';
};
STYLES.sides=function(s,c){
  var mic='<svg viewBox="0 0 58 74" aria-hidden="true"><rect x="18" y="3" width="22" height="36" rx="11" fill="#C9CEE2"/><path d="M18 14h22M18 21h22M18 28h22" stroke="#3A4060" stroke-width="2"/><path d="M11 26v4a18 18 0 0 0 36 0v-4M29 48v26" fill="none" stroke="#C9CEE2" stroke-width="4" stroke-linecap="round"/></svg>';
  return l2tag('2: Both sides')+l2head(s)+'<div class="l2-rec"><b>On record</b>'+esc(c.record)+'</div>'
    +'<div class="l2-mics">'+c.sides.map(function(x){ return '<div class="l2-mic">'+mic+'<div><b>'+esc(x.who)+'</b><p>'+esc(x.t)+'</p><small>'+esc(x.by)+'</small></div></div>'; }).join('')+'</div>'
    +'<p class="st-p">'+esc(c.next)+'</p>';
};
STYLES.casefile=function(s,c){
  return l2tag('3: Case file')+l2head(s)+'<div class="l2-file" data-tab="'+esc(c.court)+'"><div class="l2-sheet"><dl>'
    +c.rows.map(function(r,i){ return '<div style="--i:'+i+'"><dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd></div>'; }).join('')+'</dl></div></div>'
    +'<div class="l2-stamp">'+esc(c.stamp)+'</div>';
};
STYLES.sure=function(s,c){
  var names=['Confirmed','Claimed, not proven','Not known yet'];
  return l2tag('4: How sure are we')+l2head(s)+'<div class="l2-sure">'+[c.yes,c.claim,c.unknown].map(function(a,i){
    return '<section class="s'+(i+1)+'" style="--i:'+i+'"><h3>'+names[i]+'</h3>'+a.map(function(t){ return '<p>'+esc(t)+'</p>'; }).join('')+'</section>'; }).join('')+'</div>';
};
STYLES.domino=function(s,c){
  var n=c.steps.length;
  return l2tag('5: Dominoes')+l2head(s)+'<ol class="l2-dom">'+c.steps.map(function(x,i){
    var pips=''; for(var k=0;k<=i;k++) pips+='<circle cx="'+(k%2?39:29)+'" cy="'+(40+Math.floor(k/2)*9)+'" r="2.8" fill="#FFB400"/>';
    return '<li style="--i:'+i+';--a:'+(i<n-1?17:0)+'deg"><svg viewBox="0 0 54 66" aria-hidden="true"><g class="t"><rect x="22" y="4" width="24" height="58" rx="5" fill="#1A1738"/><path d="M26 33h16" stroke="#FFB400" stroke-width="1.6"/>'+pips+'</g></svg><div><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div></li>'; }).join('')+'</ol>';
};
function l2ans(o){ return o.rows?o.rows.map(function(r){ return '<div><span>'+esc(r[0])+'</span><em class="'+(r[2]||'')+'">'+esc(r[1])+'</em></div>'; }).join(''):'<p>'+esc(o.t)+'</p>'; }
STYLES.aboutme=function(s,c){
  return l2tag('6: Is it about me?')+l2head(s)+'<div><span class="l2-lab">'+esc(c.ask)+'</span><div class="l2-pick" role="group" aria-label="'+esc(c.ask)+'">'
    +c.opts.map(function(o,i){ return '<button type="button" data-l2pick="'+i+'" aria-pressed="'+(i===c.start)+'">'+esc(o.l)+'</button>'; }).join('')+'</div></div>'
    +'<div class="l2-ans" aria-live="polite">'+l2ans(c.opts[c.start])+'</div><p class="st-p">'+esc(c.line)+'</p>';
};
STYLES.guessfirst=function(s,c){
  return l2tag('7: Guess first')+'<div class="st-cat">'+stCat(s)+'</div><h2 class="st-h l2-h">'+esc(c.q)+'</h2>'
    +'<div class="l2-g"><output>'+c.pre+Math.round(c.max/2)+c.suf+'</output><div class="cap">Your guess</div>'
    +'<div class="l2-tr"><i style="left:calc(8px + (100% - 16px)*'+(c.a/c.max)+')"></i><input type="range" min="0" max="'+c.max+'" step="'+c.step+'" value="'+c.max/2+'" aria-label="Your guess"><span style="left:0">'+c.pre+'0</span><span style="right:0">'+c.pre+c.max+c.suf+'</span></div>'
    +'<button type="button" data-l2show>Show the answer</button></div>'
    +'<div class="l2-rev"><p class="st-p">'+esc(c.line)+'</p><ul>'+c.scale.map(function(x){ return '<li><b>'+esc(x[0])+'</b>'+esc(x[1])+'</li>'; }).join('')+'</ul></div>';
};
var L2SWEET={
  gold:'<circle cx="23" cy="24" r="18" fill="#F2A81D"/><g fill="#D9860B"><circle cx="16" cy="17" r="2.4"/><circle cx="26" cy="14" r="2.4"/><circle cx="32" cy="22" r="2.4"/><circle cx="22" cy="25" r="2.4"/><circle cx="13" cy="27" r="2.4"/><circle cx="30" cy="32" r="2.4"/><circle cx="20" cy="35" r="2.4"/></g><path d="M20 20l5-3 1 4z" fill="#7FA23A"/>',
  silver:'<path d="M23 4L43 24 23 44 3 24z" fill="#E3E4EA" stroke="#A9ACBB" stroke-width="1.5"/><path d="M23 11L36 24 23 28 14 20z" fill="#fff"/>',
  bronze:'<circle cx="23" cy="24" r="18" fill="#8A421A"/><ellipse cx="17" cy="16" rx="7" ry="4" fill="#C67A48" transform="rotate(-28 17 16)"/><path d="M8 33a18 18 0 0 0 30 0" fill="none" stroke="#5E2A0E" stroke-width="2.5"/>'
};
function l2sweet(k,i){ return '<svg viewBox="0 0 46 46" aria-hidden="true" style="--i:'+(i||0)+'">'+L2SWEET[k]+'</svg>'; }
STYLES.mithai=function(s,c){
  var i=0;
  return l2tag('8: Mithai box')+l2head(s)+'<div class="l2-box"><div class="l2-tray" role="img" aria-label="'+esc(c.alt)+'">'
    +c.groups.map(function(g){ var o=''; for(var k=0;k<g[1];k++) o+=l2sweet(g[2],i++); return o; }).join('')+'</div></div>'
    +'<div class="l2-key">'+c.groups.map(function(g){ return '<div>'+l2sweet(g[2])+'<b>'+g[1]+'</b><span>'+esc(g[0])+'</span></div>'; }).join('')+'</div>'
    +c.lines.map(function(l){ return '<p class="st-p">'+esc(l)+'</p>'; }).join('');
};

var L2THEME={
  episodes:['#1C0D12','#F7F1F2','#FF8A97','rgba(255,255,255,.08)'], sides:['#3A4060','#FFFFFF','#D5DAF0','rgba(255,255,255,.12)'],
  casefile:['#23443A','#FFFFFF','#F3D493','rgba(255,255,255,.1)'], sure:['#0F3B3D','#EAF6F4','#9ED6CF','rgba(255,255,255,.1)'],
  domino:['#FFC93C','#1A1738','#6B3A00','rgba(255,255,255,.4)'], aboutme:['#E9DEFF','#1A1738','#5A2DBF','#FFFFFF'],
  guessfirst:['#CFE0FF','#1A1738','#2440B8','rgba(255,255,255,.75)'], mithai:['#FFD3E0','#1A1738','#A30F47','#FFFFFF']
};
var oldL2=stTheme; stTheme=function(s){ return L2THEME[s.card.style]||oldL2(s); };

/* taps inside the interactive styles must not turn the page */
function l2click(t){
  var p=t.closest('[data-l2pick]');
  if(p){ var c=ST.list[ST.i].card, i=+p.getAttribute('data-l2pick');
    Array.prototype.forEach.call(p.parentNode.children,function(b){ b.setAttribute('aria-pressed',String(b===p)); });
    document.querySelector('.l2-ans').innerHTML=l2ans(c.opts[i]); return true; }
  if(t.closest('[data-l2show]')){ var g=t.closest('.l2-g'), c2=ST.list[ST.i].card, inp=g.querySelector('input'), diff=Math.abs(+inp.value-c2.a);
    g.classList.add('done'); inp.disabled=true; g.querySelector('output').textContent=c2.pre+c2.a+c2.suf;
    g.querySelector('.cap').textContent='Actual figure. You guessed '+c2.pre+inp.value+c2.suf+(diff<=c2.max*.05?', very close!':'.');
    document.querySelector('.l2-rev').classList.add('on'); return true; }
  return !!t.closest('.l2-g,.l2-pick');
}
document.addEventListener('input',function(e){ var g=e.target.closest&&e.target.closest('.l2-g'); if(!g) return; var c=ST.list[ST.i].card; g.querySelector('output').textContent=c.pre+e.target.value+c.suf; });

/* Real stories from past editions. Every fact below is in that story in data/archive. */
var L2STORIES=[
 {id:'whatsapp-meta-ai-assistants',cat:'tech',h:'WhatsApp aur doosre AI assistants: ab tak ki kahani',card:{style:'episodes',
   eps:[['14 Dec','Meta ne WhatsApp pe doosri companies ke AI assistants band karna shuru kiya.'],['16 Dec','Meta ne apna AI agent Muse India mein launch kiya.'],['18 Dec','IT Minister Vaishnaw bole: Meta ko bulakar is policy pe baat karenge.'],['21 Dec','Ministry ke ek adhikari ke hisaab se bulana abhi sirf “vichaar mein” hai.']],
   next:'Meeting ki tareekh pending hai. Meta ne news agency ko jawab nahi diya.'}},
 {id:'satra-chhota-7-sittings',cat:'rajneeti',h:'Winter Session sirf 7 sittings ka: dono taraf ne kya kaha',card:{style:'sides',
   record:'7 sittings, 21 se 30 December. The Week ke hisaab se lagbhag do dashak mein sabse chhota.',
   sides:[{who:'Government',t:'Ye success manane ka session hai. Growth lagbhag 8 percent hai.',by:'Narendra Modi, Prime Minister'},{who:'Opposition',t:'Session jaan-boojh kar chhota hai, sirf formality. Kam se kam 15 din chahiye.',by:'Mallikarjun Kharge, Congress'}],
   next:'Aage kya? Session 30 December tak chalega.'}},
 {id:'ganga-floodplain',cat:'india',h:'Ganga ke kinare naya ghar? Supreme Court ne rok laga di',card:{style:'casefile',court:'Supreme Court',
   rows:[['Order','Ganga ke flood zones mein har naye nirmaan pe rok. Order 16 Dec ka hai.'],['Who must act','11 states ko ye zones mark karne hain.'],['What changes','Unauthorised dhaanche hataane honge. Satellite se nigrani hogi.'],['For you','Ganga ke paas zameen ya flat dekh rahe hain toh naksha aur manzoori pehle jaanchein.'],['Next hearing','24 February 2027']],stamp:'Case still open'}},
 {id:'black-sea-tanker',cat:'duniya',h:'Black Sea mein tanker pe drone hamla: kya pakka hai, kya nahi',card:{style:'sure',
   yes:['Tanker MT Oris Sofi pe drone hamla hua aur use chhodna pada.','Us par sawaar do Indian sailor surakshit hain, Romania pahunchaye gaye.'],
   claim:['Romania ka aarop: drone Russia ne chalaye.','Russia merchant jahaazon ko nishana banane se inkaar karta hai.'],
   unknown:['Tanker ke Turkish captain kahan hain. Woh laapata hain.']}},
 {id:'tel-90-hormuz-jazan',cat:'paisa',h:'Hormuz ka hamla aapke petrol tak kaise pahunchta hai?',card:{style:'domino',
   steps:[['Hormuz mein 2 jahaz pe hamla','UKMTO ke hisaab se dono mein aag lagi.'],['Raaste ki chinta badhi','Ek analyst ke hisaab se supply se badi chinta raasta hai.'],['Tel $90 ke paas','Brent Monday ko $90.84 tak gaya, phir lagbhag $89.76 pe aaya.'],['India pe asar','India tel bahar se khareedta hai.'],['Aap tak','Daam badhein toh petrol, diesel aur mehngai pe dabaav aata hai.']]}},
 {id:'kids-social-media',cat:'tech',h:'Bachchon ke social media ke naye draft niyam: aapke ghar pe kya asar?',card:{style:'aboutme',ask:'Bachche ki umar chuniye',start:1,
   opts:[{l:'Under 13',rows:[['Parents ki manzoori','Needed'],['Algorithm feed aur autoplay','Off','off']]},
         {l:'13 to 15',rows:[['Algorithm feed aur autoplay','Off','off'],['AI chatbot aur AI dost','Off','off']]},
         {l:'16 to 17',rows:[['Algorithm feed aur autoplay','Off','off'],['Infinite scroll','Ask parents']]},
         {l:'18+',t:'Ye draft bachchon ke liye hai. Aap apni raay de sakte hain.'}],
   line:'Ye abhi draft hai, niyam nahi. NCPCR website pe raay 20 January 2027 tak.'}},
 {id:'exports-568',cat:'paisa',h:'Exports',card:{style:'guessfirst',q:'April se October mein India ka export kitna raha?',pre:'$',suf:' bn',max:1000,step:10,a:568,
   line:'Pichhle saal ke inhi mahino se 16% se zyada.',scale:[['$2.65 bn','har din ka average, 214 din mein'],['$863 bn','pichhle poore saal ka total']]}},
 {id:'archery-youth-14',cat:'khel',h:'Meetha ho jaaye: archery mein India ke 14 medal',card:{style:'mithai',alt:'A sweet box with 14 sweets: 8 gold, 4 silver and 2 bronze',
   groups:[['Gold',8,'gold'],['Silver',4,'silver'],['Bronze',2,'bronze']],
   lines:['Asian Youth Championships, Sharjah. Nishtha Gupta aur Devansh Singh ne teen-teen gold jeete.','Ginti 20 December tak ki hai, NewsOnAir ki report se.']}}
];
