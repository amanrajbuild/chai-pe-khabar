import json, os, shutil, subprocess, sys, base64, urllib.request
import gemini_talk as g
W=[
["A","warm, starting a fun chat at home","गुड्डू, तुम WhatsApp पे वो AI assistant use करते हो ना? उस पर बड़ी ख़बर आई है."],
["B","playful, a little worried","अरे दीदी, मैं तो उसी से अपने आधे messages लिखवाता हूँ! क्या हुआ, बंद हो गया क्या?"],
["A","clear and friendly, explaining","कुछ assistants, हाँ. Meta ने 14 दिसंबर से WhatsApp पे दूसरी companies के AI assistants हटाने शुरू कर दिए. और दो दिन बाद, भारत में अपना ख़ुद का AI launch कर दिया. नाम है, Muse."],
["Chachi","dramatic gossip, very expressive, loving the drama","<gasp> हाय राम! मतलब पहले दूसरों को घर से निकाला, फिर अपने वाले को बिठा दिया? ये तो पूरा सास बहू वाला serial हो गया!"],
["Pihu","bubbly, quick, a cool college girl teasing her aunt","<laugh> पम्मी चाची, serial नहीं, tech news है ये! NewsBytes की report है कि OpenAI और Perplexity वाले assistants पर भी असर पड़ा है."],
["Chachi","suddenly worried, funny","अरे वो सब छोड़ पीहू, ये बता, मेरे good morning वाले messages तो जाएँगे ना?"],
["Pihu","laughing, reassuring","हाँ चाची, वो तो कोई नहीं रोक सकता! बात सिर्फ़ AI assistants की है."],
["Papa","calm, wise, slow, dry humour, like explaining over evening chai","देखो, सीधी सी बात है. मोहल्ले की सबसे बड़ी दुकान अगर बाहर के सारे ठेले हटवा दे, तो ग्राहक के पास choice कहाँ बचेगी?"],
["Mummy","caring, practical, slightly concerned","और जो रोज़ उसी ठेले से सामान लेता था, उसका तो काम अटक गया ना. सरकार कुछ बोल रही है क्या?"],
["Papa","measured and serious","बोल रही है. IT Minister अश्विनी वैष्णव ने कहा है कि Meta को बुलाकर पूछेंगे, ऐसी policy क्यों बनाई."],
["B","curious, eager","तो Meta वाले सरकार के सामने बैठेंगे? कब?"],
["A","clear and balanced","तारीख़ अभी तय नहीं है. एक अधिकारी के मुताबिक़ summon अभी सिर्फ़ विचार में है. Meta का जवाब भी नहीं आया. वैसे YourStory की report है कि UK, इटली और ब्राज़ील जैसे देशों में कार्रवाई हुई, और वहाँ assistants फिर चालू हो गए."],
["B","mock despair, funny","मतलब तब तक messages मुझे ख़ुद ही लिखने पड़ेंगे? <sigh> हे भगवान!"],
["Mummy","affectionate teasing","अच्छा है! कम से कम घरवालों को तो अपने हाथ से लिखोगे."],
["Chachi","mischievous, conspiratorial, laughing","<chuckle> और जैसे ही Meta का जवाब आएगा ना, सबसे पहले मैं बताऊँगी!"]]
T=[
["B","super excited, energetic","दीदी, दीदी! आज रात 7 बजे से TV मेरा है, पहले ही बता रहा हूँ!"],
["A","smiling, amused","<chuckle> पता है! भारत और श्रीलंका का पहला T20, राजकोट में. हमारे captain श्रेयस अय्यर, और सामने कुसल मेंडिस."],
["B","proud and thrilled","ODI series तो हम 2-1 से जीत ही चुके हैं! और वो last वाला match? पूरे 9 wicket से!"],
["Papa","nostalgic cricket lover, proud, savouring every word","शुभमन गिल, नाबाद 172. विराट कोहली, नाबाद 107. इसको कहते हैं batting, बेटा."],
["Mummy","amazed, motherly","वो सब ठीक है, पर squad में 15 साल का बच्चा है, वैभव सूर्यवंशी! उस उम्र में हमारे गुड्डू से अपना कमरा साफ़ नहीं होता था."],
["Papa","dry humour, deadpan","बल्ला तो गुड्डू भी घुमाता था. बस शीशे पड़ोसियों के टूटते थे."],
["Pihu","giggling, fast, excited","<laugh> गुड्डू भैया की तो पोल खुल गई! वैसे चाची, आप किसको support कर रही हो?"],
["Chachi","gossipy, juicy, very expressive","भारत को, और किसको! पर चटपटी बात सुन. संजू सैमसन squad में है ही नहीं! और PTI लिख रही है कि अय्यर पर दबाव है."],
["Pihu","confident, smart","पर चाची, श्रीलंका ने भारत में आज तक कोई series नहीं जीती. दबाव तो उन पर भी होगा ना?"],
["A","clear, friendly wrap up","अब जो होगा, रात को पता चलेगा. अगला T20 24 दिसंबर को कटक में है, और तीसरा 27 को पुणे में."],
["B","cheeky, planning","तो popcorn मैं लाता हूँ, और पापा से remote आप लेना. Deal?"]]
os.makedirs('out',exist_ok=True); g.GAP_SEC=8
def enc(w,m,s): subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',w,'-b:a','128k',m],check=True)
for name,t in (('whatsapp',W),('t20',T)):
    print(name,[[l[0] for l in sc] for sc in g.scenes(t)])
    try: p,m=g.synth(t,enc)
    except Exception as e: print('FAIL',name,str(e)[:1500]); continue
    print('OK',name,m); shutil.copy(p,'out/'+name+'.mp3')
    for i,sc in enumerate(g.scenes(t)): shutil.copy(g._scene(sc)[0],f'out/{name}-{i}.wav')
    # a second pair of ears, since nobody has listened yet
    body={'contents':[{'parts':[{'inline_data':{'mime_type':'audio/mp3','data':base64.b64encode(open(p,'rb').read()).decode()}},{'text':'Listen to this Hinglish family chat. List each turn in order: speaker sounds male/female, rough age, accent (Indian or foreign), and what is said in Devanagari. Then list any mispronounced names, wrong or cut words, robotic parts, abrupt joins, or two characters who sound alike. Be critical and brief.'}]}]}
    for mdl in ('gemini-flash-latest','gemini-flash-lite-latest'):
        try:
            r=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{mdl}:generateContent',json.dumps(body).encode(),{'x-goog-api-key':g.api_key(),'content-type':'application/json'})
            d=json.load(urllib.request.urlopen(r,timeout=180)); print(mdl,''.join(x.get('text','') for x in d['candidates'][0]['content']['parts'])); break
        except Exception as e: print(mdl,'review failed',getattr(e,'code',''),str(e)[:150])
