#!/usr/bin/env python3
"""Build stories-lab.html (experiment) from index.html + stories-lab.js + stories-lab.css. Run from the repo root."""
s = open('index.html', encoding='utf-8').read()
lab = open('stories-lab.js', encoding='utf-8').read()
s = s.replace('</head>', '<link rel="stylesheet" href="stories-lab.css">\n<meta name="robots" content="noindex">\n</head>', 1)
j = s.index('\n})();\n</script>')  # end of the main app script, after init()
s = s[:j] + '\n/* ---- Stories Lab (experiment) ---- */\n' + lab + s[j:]
open('stories-lab.html', 'w', encoding='utf-8').write(s)
print('stories-lab.html built')
