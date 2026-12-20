#!/usr/bin/env python3
"""Build card-lab.html (experiment) from index.html + card-lab.js + card-lab.css. Run from the repo root."""
s = open('index.html', encoding='utf-8').read()
lab = open('card-lab.js', encoding='utf-8').read()
s = s.replace('</head>', '<link rel="stylesheet" href="card-lab.css">\n<meta name="robots" content="noindex">\n</head>', 1)
marker = '\n})();\n'
i = s.index('<script>\n(function(){')
j = s.index(marker, i)  # end of the main app script
s = s[:j] + '\n/* ---- Card Lab (experiment) ---- */\n' + lab + s[j:]
open('card-lab.html', 'w', encoding='utf-8').write(s)
print('card-lab.html built')
