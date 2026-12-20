/* Card Lab: an isolated experiment. Inlined into card-lab.html by scripts/build-card-lab.py (runs inside the main script so it can reuse its helpers). Never loaded by index.html.
   Re-renders the news feed with alternative story card styles, using the same stories and visuals.
   Pick a style with the bar at the bottom, or with ?style=brief|visual|compact|chat|swipe */
(function(){
var ORIG_CARD = card;
var STYLES_LAB = [['current','Current'],['brief','Brief'],['visual','Visual'],['compact','Compact'],['chat','Chat'],['swipe','Swipe']];
var style = (new URLSearchParams(location.search).get('style')) || 'brief';

var ICONS = {
  india:'<path d="M12 3c-3.3 0-6 2.6-6 5.9C6 13.3 12 21 12 21s6-7.7 6-12.1C18 5.6 15.3 3 12 3z" fill="currentColor"/><circle cx="12" cy="9" r="2.3" fill="#fff"/>',
  rajneeti:'<path d="M4 20h16M6 17V10M10 17V10M14 17V10M18 17V10M3 8l9-5 9 5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  duniya:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  paisa:'<path d="M4 17l5-5 4 3 7-8M15 7h5v5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  tech:'<rect x="6" y="6" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  khel:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 5.5c3 3 3 10 0 13M17 5.5c-3 3-3 10 0 13" fill="none" stroke="currentColor" stroke-width="1.6"/>'
};
function ico(cat){ return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[cat]||'')+'</svg>'; }
function texts(s){ return s.parts.filter(function(p){ return typeof p==='string'; }); }
function viz(s){ return s.parts.filter(function(p){ return typeof p!=='string'; })[0]; }
function vizHtml(v){ return v ? '<figure class="viz v-'+v.type+'">'+RENDER[v.type](v)+(v.cap?'<figcaption>'+v.cap+'</figcaption>':'')+'</figure>' : ''; }
function strip(t,re){ return String(t).replace(re,'').trim(); }
function find(s,re){ return texts(s).filter(function(t){ return re.test(t); })[0]; }
function why(s){ var t=find(s,/^(Aapke liye kya|Matlab kya|Kyun zaroori)\??/i); if(t) return strip(t,/^(Aapke liye kya|Matlab kya|Kyun zaroori)\??\s*/i); var T=texts(s); return T[Math.min(2,T.length-1)]; }
function next(s){ var t=find(s,/^Aage kya\??/i); return t ? strip(t,/^Aage kya\??\s*/i) : ''; }
function what(s){ var T=texts(s); return T[1]||T[0]; }
function sentences(t,n){
  var safe=String(t).replace(/\b(No|Rs|Dr|Mr|Mrs|Ms|St|vs|Jr|Sr|Lt|Gen|Col|Prof)\./g,'$1\u2024').replace(/(\d)\.(\d)/g,'$1\u2024$2');
  var m=safe.match(/[^.!?]+[.!?]+["”)]?(\s|$)/g)||[safe];
  return m.slice(0,n).join('').trim().replace(/\u2024/g,'.');
}
function tile(s){
  var re=/([₹$€£]?\d[\d.,]*(?:\s?(?:%|crore|lakh|billion|million|bn))?)\s+([A-Za-z]+)/g, m, k=null;
  while((m=re.exec(s.h))){ if(!/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|se|ko|ka|ki|ke)/i.test(m[2])){ k=m; break; } }
  return '<span class="lab-tile'+(k?' lab-tile-n':'')+'">'+(k?'<b>'+k[1]+'</b><small>'+k[2]+'</small>':ico(s.cat))+'</span>';
}
function full(s){ return s.parts.map(function(p){ return typeof p==='string' ? '<p>'+hl(p)+'</p>' : vizHtml(p); }).join(''); }
function listenBtn(s){ return (CAN_SPEAK||audioFor(s.id)) ? '<button type="button" class="listen" data-listen="'+s.id+'" aria-pressed="false"'+(audioFor(s.id)?' data-ai="1"':'')+'>'+LISTEN_ICO+'<span class="vh">Listen</span></button>' : ''; }
function meta(s){ return '<div class="meta"><span class="pill">'+CATS[s.cat].name+'</span><span>'+s.day+'</span>'+(s.update?'<span class="upd-tag">Update</span>':'')+(s.mood==='serious'?'<span class="tone">Serious</span>':'')+'<span class="rt"><span>'+readMins(s)+' min</span></span>'+listenBtn(s)+'</div>'; }
function more(s,label){ return '<button type="button" class="lab-more" data-labmore aria-expanded="false">'+(label||'Read full story')+ARROW_ICO+'</button><div class="lab-full" hidden>'+full(s)+'</div>'; }
function art(s,cls,inner){ return '<article class="card lab '+cls+(s.hero?' hero':'')+'" id="s-'+s.id+'" data-cat="'+s.cat+'" style="--cc:var(--c-'+s.cat+')">'+inner+'</article>'; }

var LAB = {
  brief:function(s){
    var rows=[['What happened',sentences(what(s),2)],['Why it matters',sentences(why(s),2)]];
    var n=next(s); if(n) rows.push(['What next',sentences(n,1)]);
    return art(s,'lab-brief', meta(s)+'<h3>'+s.h+'</h3><p class="lab-hook">'+hl(texts(s)[0])+'</p>'
      +'<dl class="lab-rows">'+rows.map(function(r){ return '<div><dt>'+r[0]+'</dt><dd>'+hl(r[1])+'</dd></div>'; }).join('')+'</dl>'+more(s));
  },
  visual:function(s){
    var v=viz(s);
    var top = v ? '<div class="lab-band">'+vizHtml(v)+'</div>' : '<div class="lab-band lab-band-ico">'+ico(s.cat)+'</div>';
    return art(s,'lab-visual', top+'<div class="lab-body">'+meta(s)+'<h3>'+s.h+'</h3>'+(s.gist?'<p class="lab-gist">'+hl(s.gist)+'</p>':'')+more(s)+'</div>');
  },
  compact:function(s){
    return art(s,'lab-compact', '<button type="button" class="lab-row" data-labmore aria-expanded="false">'+tile(s)+'<span class="lab-txt"><small>'+CATS[s.cat].name+' · '+s.day+(s.update?' · <em>Update</em>':'')+'</small><b>'+s.h+'</b><span class="lab-one">'+(s.gist||'')+'</span></span><span class="lab-chev" aria-hidden="true">'+ARROW_ICO+'</span></button><div class="lab-full" hidden>'+meta(s)+full(s)+'</div>');
  },
  chat:function(s){
    var T=texts(s), n=next(s);
    var b=function(t,c){ return '<div class="lab-b'+(c?' '+c:'')+'">'+hl(t)+'</div>'; };
    return art(s,'lab-chat', '<div class="lab-ch-head"><span class="lab-av">'+CKB_CUP+'</span><span><b>Chai</b><small>'+CATS[s.cat].name+' · '+s.day+'</small></span>'+listenBtn(s)+'</div>'
      +'<h3>'+s.h+'</h3><div class="lab-thread">'+b(T[0])+b(sentences(what(s),2))+'</div>'
      +'<div class="lab-chips"><button type="button" data-chat="why">Why does it matter?</button>'+(n?'<button type="button" data-chat="next">What next?</button>':'')+'<button type="button" data-labmore aria-expanded="false">Full story</button></div>'
      +'<template data-why>'+b('Why does it matter?','me')+b(sentences(why(s),2))+'</template>'
      +(n?'<template data-next>'+b('What next?','me')+b(sentences(n,2))+'</template>':'')
      +'<div class="lab-full" hidden>'+full(s)+'</div>');
  },
  swipe:function(s){
    var v=viz(s), n=next(s), slides=[];
    slides.push('<div class="lab-sl lab-sl-1">'+meta(s)+'<h3>'+s.h+'</h3><p>'+hl(texts(s)[0])+'</p>'+(s.gist?'<p class="lab-gist">'+hl(s.gist)+'</p>':'')+'</div>');
    slides.push('<div class="lab-sl"><span class="lab-k">What happened</span><p>'+hl(sentences(what(s),3))+'</p></div>');
    if(v) slides.push('<div class="lab-sl lab-sl-v"><span class="lab-k">In one picture</span>'+vizHtml(v)+'</div>');
    slides.push('<div class="lab-sl"><span class="lab-k">Why it matters</span><p>'+hl(sentences(why(s),3))+'</p>'+(n?'<span class="lab-k">What next</span><p>'+hl(sentences(n,2))+'</p>':'')+'</div>');
    return art(s,'lab-swipe', '<div class="lab-track" tabindex="0" aria-label="Story slides, swipe sideways">'+slides.join('')+'</div><div class="lab-dots">'+slides.map(function(_,i){ return '<i'+(i?'':' class="on"')+'></i>'; }).join('')+'<span>Swipe '+ARROW_ICO+'</span></div>');
  }
};

card = function(s){ return LAB[style] ? LAB[style](s) : ORIG_CARD(s); };

document.addEventListener('click',function(e){
  var m=e.target.closest('[data-labmore]');
  if(m){ var c=m.closest('.card'), f=c.querySelector('.lab-full'), open=m.getAttribute('aria-expanded')!=='true';
    m.setAttribute('aria-expanded',open); f.hidden=!open; if(m.classList.contains('lab-more')) m.firstChild.textContent=open?'Show less':'Read full story'; return; }
  var q=e.target.closest('[data-chat]');
  if(q){ var c2=q.closest('.card'), t=c2.querySelector('template[data-'+q.getAttribute('data-chat')+']');
    if(t){ c2.querySelector('.lab-thread').insertAdjacentHTML('beforeend',t.innerHTML); t.remove(); q.remove(); } return; }
  var b=e.target.closest('[data-labstyle]');
  if(b){ style=b.getAttribute('data-labstyle'); var u=new URL(location); u.searchParams.set('style',style); history.replaceState(null,'',u); paintBar(); show(LATEST,''); }
});
document.addEventListener('scroll',function(e){
  var t=e.target; if(!t.classList||!t.classList.contains('lab-track')) return;
  var i=Math.round(t.scrollLeft/(t.clientWidth*.88)), d=t.parentNode.querySelectorAll('.lab-dots i');
  for(var k=0;k<d.length;k++) d[k].classList.toggle('on',k===i);
},true);

var bar=document.createElement('nav'); bar.className='lab-bar'; bar.setAttribute('aria-label','Card style');
function paintBar(){ bar.innerHTML='<span>Card style</span>'+STYLES_LAB.map(function(x){ return '<button type="button" data-labstyle="'+x[0]+'" aria-pressed="'+(x[0]===style)+'">'+x[1]+'</button>'; }).join(''); }
paintBar(); document.body.appendChild(bar);
show(LATEST,'');
})();
