#!/usr/bin/env node
/* Which News stories styles are we using, and where are we stuck? Read-only.
   Run from the repo root: node lab/style-report.js [number of latest editions, default 7] */
const fs=require('fs'),vm=require('vm');
const n=+process.argv[2]||7, dir='data/archive/';
const files=fs.readdirSync(dir).filter(f=>/^\d{4}-\d\d-\d\d\.js$/.test(f)).sort().slice(-n);
const styles={},cats={},repeats=[],days=[],words={};
for(const f of files){
  const c={}; c.window=c; vm.runInNewContext(fs.readFileSync(dir+f,'utf8'),c);
  const S=Object.values(c.EDITIONS)[0].STORIES, day=f.slice(0,10);
  const cards=S.filter(s=>s.card).sort((a,b)=>(a.card.n||99)-(b.card.n||99));
  days.push([day,S.length,cards.length,new Set(cards.map(s=>s.card.style)).size]);
  cards.forEach((s,i)=>{ const k=s.card.style; styles[k]=(styles[k]||0)+1; if(i&&cards[i-1].card.style===k) repeats.push(day+': '+k+' twice in a row ('+s.id+')'); });
  S.forEach(s=>{ const t=cats[s.cat]=cats[s.cat]||{stories:0,cards:0,by:{}}; t.stories++; if(s.card){ t.cards++; t.by[s.card.style]=(t.by[s.card.style]||0)+1; } });
  new Set(S.map(s=>s.id.split('-')[0]).filter(w=>w.length>3)).forEach(w=>{ (words[w]=words[w]||[]).push(day); });
}
const total=Object.values(styles).reduce((a,b)=>a+b,0);
console.log('Editions '+files[0].slice(0,10)+' to '+files[files.length-1].slice(0,10));
console.log('\nDay          stories  in viewer  different styles'); days.forEach(d=>console.log(d[0]+'   '+String(d[1]).padEnd(9)+String(d[2]).padEnd(11)+d[3]));
console.log('\nStyle share ('+total+' cards)'); Object.entries(styles).sort((a,b)=>b[1]-a[1]).forEach(([k,v])=>console.log('  '+k.padEnd(11)+String(v).padEnd(4)+Math.round(v/total*100)+'%'+(v/total>.2?'  <- over 20%, look for another style':'')));
console.log('\nBy section'); Object.entries(cats).forEach(([k,t])=>console.log('  '+k.padEnd(10)+t.cards+' of '+t.stories+' in viewer: '+Object.entries(t.by).sort((a,b)=>b[1]-a[1]).map(x=>x.join(' ')).join(', ')));
console.log('\nSame style back to back: '+(repeats.length||'none')); repeats.forEach(r=>console.log('  '+r));
console.log('\nPossible running stories (id starts the same on 3+ days, check by eye)'); Object.entries(words).filter(x=>x[1].length>2).forEach(([w,d])=>console.log('  '+w+': '+d.length+' days'));
