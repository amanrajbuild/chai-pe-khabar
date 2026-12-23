#!/usr/bin/env python3
"""Build lab/stories-lab-2.html: a standalone copy of the News stories viewer with the eight test styles.
Takes the viewer's CSS and helpers from index.html so the test page always matches the real one. Run from the repo root."""
import re
s = open('index.html', encoding='utf-8').read()
css = max(re.findall(r'<style>(.*?)</style>', s, re.S), key=len)
fonts = re.search(r'<link rel="stylesheet" href="https://fonts\.googleapis[^>]+>', s).group(0)
def fn(name):
    return re.search(r'^function ' + name + r'\((?:[^\n]*\}$|.*?^\})', s, re.S | re.M).group(0)
cats = {'india': 'India', 'rajneeti': 'Politics', 'duniya': 'World', 'paisa': 'Business', 'tech': 'Tech', 'khel': 'Sports'}
page = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Stories Lab 2</title>
<meta name="claude:search" content="A phone-style news stories viewer with eight test card styles for Chai Pe Khabar: story so far, both sides, case file, how sure are we, dominoes, is it about me, guess first and mithai box. Tap the right or left side to move between stories.">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
{fonts}
<style>{css}</style>
<style>
{open('lab/stories-lab-2.css', encoding='utf-8').read()}</style>
</head>
<body>
<div id="st" role="main" aria-label="Stories Lab"><div class="st-in">
<div class="st-prog" id="stProg" aria-hidden="true"></div>
<div class="st-top"><b>Chai Pe Khabar</b><span id="stCount"></span></div>
<div class="st-body" id="stBody" aria-live="polite"></div>
<div class="st-nav"><button type="button" class="st-btn" id="prev">Back</button><button type="button" class="st-btn pri" id="next">Next style</button></div>
</div></div>
<script>
{{
var CATS={ {k: {'name': v} for k, v in cats.items()} }, STYLES={{}}, ST={{list:[],i:0}}, stTheme=function(){{ return ['#fff','#1A1738','#5A2DBF','#eee']; }};
function esc(t){{ return String(t).replace(/[&<>"]/g,function(c){{ return {{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}}[c]; }}); }}
{fn('stCat')}
{fn('stFit')}
{open('lab/stories-lab-2.js', encoding='utf-8').read()}
ST.list=L2STORIES;
function show(d){{
  var s=ST.list[ST.i], th=stTheme(s), st=document.getElementById('st'), box=document.getElementById('stBody');
  ['bg','fg','ac','panel'].forEach(function(k,i){{ st.style.setProperty('--st-'+k,th[i]); }});
  document.getElementById('stCount').textContent=(ST.i+1)+' of '+ST.list.length;
  box.innerHTML=STYLES[s.card.style](s,s.card);
  document.getElementById('stProg').innerHTML=ST.list.map(function(_,i){{ return '<i class="'+(i<=ST.i?'done':'')+'"></i>'; }}).join('');
  document.getElementById('prev').disabled=!ST.i;
  document.getElementById('next').textContent=ST.i===ST.list.length-1?'Start again':'Next style';
  box.classList.toggle('back',d<0); box.style.animation='none'; void box.offsetWidth; box.style.animation='';
  stFit(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(stFit);
}}
function go(d){{ ST.i=(ST.i+d+ST.list.length)%ST.list.length; show(d); }}
document.getElementById('prev').onclick=function(){{ go(-1); }};
document.getElementById('next').onclick=function(){{ go(1); }};
document.getElementById('stBody').addEventListener('click',function(e){{
  if(l2click(e.target)) return;
  var r=this.getBoundingClientRect(), left=e.clientX-r.left<r.width*.35;
  if(left&&!ST.i) return; go(left?-1:1);
}});
addEventListener('keydown',function(e){{ if(e.target.type==='range') return; if(e.key==='ArrowRight') go(1); if(e.key==='ArrowLeft'&&ST.i) go(-1); }});
addEventListener('resize',stFit);
var h=+location.hash.replace('#style-',''); if(h>0&&h<=ST.list.length) ST.i=h-1;
show(1);
}}
</script>
</body>
</html>
'''
open('lab/stories-lab-2.html', 'w', encoding='utf-8').write(page)
print('lab/stories-lab-2.html', len(page))
