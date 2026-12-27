/* Weekly style check, 27 Dec 2026. All nine sports cards of the last seven editions used `deck`.
   series: "Where does the series stand?"   player: "Who is this person?" (no photo, no likeness) */
function stTheme(s){ return s.card.style==='player'?['#1746A2','#FFFFFF','#FFC533','rgba(255,255,255,.12)']:['#A8431F','#FFFFFF','#FFE2B8','rgba(255,255,255,.14)']; }
function l3tag(n){ return '<div class="lab-tag">Test style: '+n+'</div>'; }
function l3head(s){ return '<div class="st-cat">'+stCat(s)+'</div><h2 class="st-h l3-h">'+esc(s.h)+'</h2>'; }

/* teams:[a,b], score:[a,b], m:[{d, r, runs:[["169/5"],["168/8"]], w: 0|1}], next?, line? */
STYLES.series=function(s,c){
  var top=Math.max.apply(null,c.m.map(function(m){ return Math.max(parseInt(m.runs[0],10),parseInt(m.runs[1],10)); }));
  return l3tag('Series scoreboard')+l3head(s)+'<div class="l3-board"><div class="l3-top"><span>'+esc(c.teams[0])+'</span><div class="l3-pl"><b>'+c.score[0]+'</b><b>'+c.score[1]+'</b></div><span>'+esc(c.teams[1])+'</span></div><ol class="l3-m">'
    +c.m.map(function(m){ return '<li><div class="l3-r"><span>'+esc(m.d)+'</span><b>'+esc(m.r)+'</b></div>'
      +m.runs.map(function(r,i){ return '<div class="l3-bar'+(m.w===i?' win':'')+'"><div style="width:'+(100*parseInt(r,10)/top).toFixed(1)+'%">'+esc(c.teams[i])+'</div><span>'+esc(r)+'</span></div>'; }).join('')+'</li>'; }).join('')
    +(c.next?'<li class="nx"><b>Next:</b> '+esc(c.next)+'</li>':'')+'</ol></div>'+(c.line?'<p class="st-p">'+esc(c.line)+'</p>':'');
};
/* name, team, big, label, count? (one mark per thing, up to 100), stats:[[value, meaning] x2], line? */
STYLES.player=function(s,c){
  var d=''; for(var i=0;i<(c.count||0);i++) d+='<i style="--i:'+i+'"></i>';
  return l3tag('Player card')+l3head(s)+'<div class="l3-card"><div class="l3-hero"><div class="nm">'+esc(c.name)+'</div><div class="tm">'+esc(c.team)+'</div><div class="l3-num"><b>'+esc(c.big)+'</b><span>'+esc(c.label)+'</span></div>'
    +(d?'<div class="l3-dots" role="img" aria-label="'+esc(c.alt)+'">'+d+'</div>':'')+'</div><div class="l3-st">'
    +c.stats.map(function(x){ return '<div><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>'; }).join('')+'</div></div>'+(c.line?'<p class="st-p">'+esc(c.line)+'</p>':'');
};
function l2click(){ return false; }

/* Real stories from this week's editions. Every fact below is in data/archive. */
var L2STORIES=[
 {id:'ind-sl-t20-cuttack',cat:'khel',h:'Do match, do jeet: T20 series ab kahan khadi hai?',card:{style:'series',teams:['India','Sri Lanka'],score:[2,0],
   m:[{d:'22 Dec, Rajkot',r:'India 5 wicket se jeeta',runs:['169/5','168/8'],w:0},{d:'24 Dec, Cuttack',r:'India 30 run se jeeta',runs:['191/8','161/7'],w:0}],
   next:'27 Dec, Pune',line:'Rajkot mein Axar Patel ke 4 wicket, Cuttack mein Dube aur Arshdeep ke 2-2.'}},
 {id:'ind-sl-t20-rajkot-win',cat:'khel',h:'Ek saal, 90 chhakke: Rohit Sharma ka record toota',card:{style:'player',name:'Abhishek Sharma',team:'India, T20I',big:'90',label:'chhakke 2026 mein, 22 December tak',count:90,alt:'90 cricket balls, one for each six',
   stats:[['32 run','ek hi over mein, Rajkot T20I'],['2nd','T20I mein India ka doosra sabse bada over']]}},
 {id:'saw-teesra-odi-bloemfontein',cat:'khel',h:'South Africa mein India ki ladkiyan 2-0 se aage',card:{style:'series',teams:['India','South Africa'],score:[2,0],
   m:[{d:'16 Dec, Paarl',r:'India 80 run se jeeta',runs:['286','206'],w:0},{d:'19 Dec, Cape Town',r:'India 130 run se jeeta',runs:['366/5','236'],w:0}],
   next:'22 Dec, Bloemfontein',line:'Women’s ODI series. Ye card 22 December ke edition se hai.'}},
 {id:'saw-odi-series',cat:'khel',h:'Pehle 110, phir 98: Harmanpreet ka South Africa daura',card:{style:'player',name:'Harmanpreet Kaur',team:'India Women, ODI',big:'208',label:'run, pehle do ODI mein',
   stats:[['110','103 ball, Paarl, 16 Dec'],['98','98 ball, Cape Town, 19 Dec']],line:'Dono match India jeeta: 80 run aur 130 run se.'}}
];
