/* Stories Lab: an isolated experiment for the "News stories" viewer.
   Inlined into stories-lab.html by scripts/build-stories-lab.py, inside the main script so it can reuse
   STYLES, stTheme, stHead and friends. Never loaded by index.html.
   Adds six new story styles and gives them to six of today's stories (they come first in the viewer). */
(function(){
var DAY=864e5;
function daysTo(iso){ var t=new Date(iso+'T00:00:00+05:30').getTime(), now=Date.now(); return Math.ceil((t-now)/DAY); }
function when(iso){ var d=daysTo(iso); return d>1?'Starts in '+d+' days':d===1?'Starts tomorrow':d===0?'Starts today':'Started'; }
function tag(name){ return '<div class="lab-tag">Test style: '+name+'</div>'; }

/* 1. Newspaper clipping */
STYLES.paper=function(s,c){
  return tag('Newspaper')+'<div class="sl-paper"><div class="sl-mast"><span>THE CHAI TIMES</span><small>'+esc(c.dateline)+'</small></div>'
    +'<div class="sl-kicker">'+stCat(s)+'</div><h2 class="sl-ph">'+esc(c.head||s.h)+'</h2>'
    +'<div class="sl-cols"><p><b class="sl-drop">'+esc(c.lede.charAt(0))+'</b>'+esc(c.lede.slice(1))+'</p><p>'+esc(c.body)+'</p></div>'
    +(c.box?'<div class="sl-box"><b>'+esc(c.box[0])+'</b> '+esc(c.box[1])+'</div>':'')+'</div>';
};
/* 2. Map pin */
STYLES.mappin=function(s,c){
  var map='<svg class="sl-map" viewBox="0 0 320 200" role="img" aria-label="Schematic map: '+esc(c.place)+'">'
    +'<rect width="320" height="200" fill="#1E3A5F"/>'
    +'<path d="M70 0H320V200H40C52 170 44 140 58 112C66 92 56 70 64 48C68 30 62 14 70 0Z" fill="#E9DFC7"/>'
    +'<path d="M64 60C110 66 150 58 200 64" stroke="#9A8C6E" stroke-width="2" stroke-dasharray="6 5" fill="none"/>'
    +'<path d="M172 64C168 100 176 130 168 200" stroke="#9A8C6E" stroke-width="2" stroke-dasharray="6 5" fill="none"/>'
    +c.labels.map(function(l){ return '<text x="'+l[1]+'" y="'+l[2]+'" class="sl-ml">'+esc(l[0])+'</text>'; }).join('')
    +'<g class="sl-pin" transform="translate('+c.pin[0]+' '+c.pin[1]+')"><circle class="sl-pulse" r="10"/><path d="M0 0C-9-12-12-17-12-23A12 12 0 1 1 12-23C12-17 9-12 0 0Z" fill="#E02F6B"/><circle cy="-23" r="4.5" fill="#fff"/></g></svg>';
  return tag('Map pin')+stHead(s)+'<div class="sl-mapwrap">'+map+'<div class="sl-place"><b>'+esc(c.place)+'</b><span>Schematic, not to scale</span></div></div>'
    +'<div class="sl-facts">'+c.facts.map(function(f){ return '<div><b>'+esc(f[0])+'</b><span>'+esc(f[1])+'</span></div>'; }).join('')+'</div>';
};
/* 3. Event ticket with countdown */
STYLES.ticket=function(s,c){
  return tag('Ticket')+'<div class="st-cat">'+stCat(s)+'</div><h2 class="st-h">'+esc(s.h)+'</h2>'
    +'<div class="sl-ticket"><div class="sl-t-top"><span>'+esc(c.venue)+'</span><b>'+esc(c.event)+'</b></div>'
    +'<div class="sl-t-row"><div><small>From</small><b>'+esc(c.from)+'</b></div><div class="sl-t-arrow" aria-hidden="true">&rarr;</div><div><small>To</small><b>'+esc(c.to)+'</b></div></div>'
    +'<div class="sl-t-row sl-t-3">'+c.stats.map(function(x){ return '<div><small>'+esc(x[0])+'</small><b>'+esc(x[1])+'</b></div>'; }).join('')+'</div>'
    +'<div class="sl-t-tear" aria-hidden="true"></div><div class="sl-t-foot"><span class="sl-count">'+when(c.start)+'</span><span class="sl-bars" aria-hidden="true"></span></div></div>'
    +'<p class="st-p">'+esc(c.line)+'</p>';
};
/* 4. Sticky note */
STYLES.note=function(s,c){
  return tag('Sticky note')+stHead(s)+'<div class="sl-note"><div class="sl-tape" aria-hidden="true"></div><div class="sl-n-h">'+esc(c.title)+'</div>'
    +'<ul>'+c.items.map(function(x,i){ return '<li style="--i:'+i+'"><span class="sl-box2'+(x[1]?' on':'')+'" aria-hidden="true"></span>'+esc(x[0])+'</li>'; }).join('')+'</ul>'
    +(c.sign?'<div class="sl-sign">'+esc(c.sign)+'</div>':'')+'</div>';
};
/* 5. Face-off split */
STYLES.faceoff=function(s,c){
  var half=function(x,cl){ return '<div class="sl-half '+cl+'"><div class="sl-who">'+esc(x.who)+'</div><div class="sl-move">'+esc(x.move)+'</div><div class="sl-num">'+esc(x.big)+'</div><div class="sl-sub">'+esc(x.sub)+'</div></div>'; };
  return tag('Face-off')+'<div class="st-cat">'+stCat(s)+'</div><h2 class="st-h" style="font-size:clamp(22px,6vw,28px)">'+esc(s.h)+'</h2>'
    +'<div class="sl-face">'+half(c.a,'a')+'<div class="sl-vs">VS</div>'+half(c.b,'b')+'</div><p class="st-p">'+esc(c.line)+'</p>';
};
/* 6. Order tracker (like a delivery app) */
STYLES.tracker=function(s,c){
  var now=c.steps.findIndex(function(x){ return x[2]==='now'; }), pct=(now/(c.steps.length-1)*100).toFixed(0);
  return tag('Order tracker')+'<div class="st-cat">'+stCat(s)+'</div><h2 class="st-h" style="font-size:clamp(22px,6vw,28px)">'+esc(s.h)+'</h2>'
    +'<div class="sl-track"><div class="sl-tr-h"><span>'+esc(c.order)+'</span><b>'+esc(c.status)+'</b></div>'
    +'<div class="sl-rail"><i style="--p:'+pct+'%"></i><span class="sl-van" style="--p:'+pct+'%" aria-hidden="true">&#128666;</span></div>'
    +'<ol>'+c.steps.map(function(x,i){ return '<li class="'+x[2]+'" style="--i:'+i+'"><span class="d" aria-hidden="true"></span><b>'+esc(x[0])+'</b><small>'+esc(x[1])+'</small></li>'; }).join('')+'</ol></div>'
    +'<p class="st-p">'+esc(c.line)+'</p>';
};

var oldTheme=stTheme;
stTheme=function(s){
  switch(s.card.style){
    case 'paper':   return ['#2B2622','#F4EEDC','#8A4B00','#F4EEDC'];
    case 'mappin':  return ['#0F1E33','#F2F0FF','#FF8FB4','rgba(255,255,255,.08)'];
    case 'ticket':  return ['#3A4060','#FFFFFF','#FFB400','rgba(255,255,255,.12)'];
    case 'note':    return ['#DCE7F2','#1A1738','#2440B8','#FFF27A'];
    case 'faceoff': return ['#0A6B50','#FFFFFF','#FFE7A0','rgba(255,255,255,.12)'];
    case 'tracker': return ['#F1ECFF','#1A1738','#5A2DBF','#FFFFFF'];
  }
  return oldTheme(s);
};

var NEW={
  'maharashtra-sir':{n:.1,style:'paper',dateline:'Mumbai · 17 Dec',head:'2 crore naam list se bahar hone ki kagaar pe, form ab 31 Dec tak',
    lede:'Voter list ki special jaanch mein lagbhag 2.07 crore naam, yaani kareeb 25%, gair-haazir, shifted, mrit ya duplicate mark hue hain.',
    body:'Petitioners ke vakeel ke mutabik inme se sirf 71,000 ne naam wapas judwane ko apply kiya. Supreme Court ne abhi koi nirdesh nahi diya. Final list 1 Feb 2027 ko aayegi.',
    box:['What to do:','Maharashtra mein voter hain toh naam check karke 31 Dec se pehle form bharein.']},
  'golan-peacekeepers':{n:.2,style:'mappin',place:'Golan, UNDOF base',pin:[150,92],labels:[['LEBANON',92,40],['SYRIA',232,120],['ISRAEL',92,160]],
    facts:[['4','Nepali peacekeepers ki maut'],['16 Dec','UN thikaane pe shell'],['Jaanch','Israel ne "galti" kaha']]},
  'winter-session':{n:.3,style:'ticket',venue:'Sansad, New Delhi',event:'Winter Session',from:'21 Dec',to:'30 Dec',start:'2026-12-21',
    stats:[['Days','10'],['Bills','6'],['Big one','GST']],line:'Opposition ise sabse chhote winter sessions mein se ek kehta hai. Sarkar kehti hai session charcha aur faislon ke liye hai.'},
  'delhi-kohra':{n:.4,style:'note',title:'Aaj subah ka kohra report',
    items:[['Delhi minimum 6.6°C',true],['119 flights late, 33 cancel',true],['18 Dec: ghana kohra expected',false],['Safar se pehle flight ya train status check karo',false]],sign:'– Chai'},
  'ecb-boe':{n:.5,style:'faceoff',a:{who:'European Central Bank',move:'Rate badhaya',big:'2.75%',sub:'+0.25'},b:{who:'Bank of England',move:'Rate roka',big:'4%',sub:'5-4 vote se'},
    line:'Dono mehngai pe chaukanne hain. Agli meeting 4 Feb 2027.'},
  'starlink-spectrum':{n:.6,style:'tracker',order:'Starlink India',status:'Approval pending',
    steps:[['Licence','June 2025','done'],['IN-SPACe manzoori','July 2025','done'],['Terminal wala spectrum','Aavedan diya','now'],['Commercial service','Ruka hua','next']],
    line:'Ye service trial nahi hai. Terminal India mein banane ke liye 2 saal ka experimental spectrum maanga hai.'}
};
function apply(list){ (list||[]).forEach(function(s){ if(NEW[s.id]) s.card=NEW[s.id]; }); }
apply(LATEST&&LATEST.STORIES); apply(CUR);
if(/[?&]open=1/.test(location.search)) setTimeout(function(){ var b=document.getElementById('stOpen'); if(b) b.click(); },400);
})();
