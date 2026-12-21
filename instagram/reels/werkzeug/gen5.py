OUT='/home/claude/pixel56-webseite/instagram/reels/kw51v5'
F=''.join(f"@font-face{{font-family:Fig;font-weight:{w};src:url(/node_modules/@fontsource/figtree/files/figtree-latin-{w}-normal.woff2)}}" for w in (500,600,700,800,900))
NAVY='linear-gradient(180deg,#070a16 0%,#0f1630 38%,#1d2b5c 78%,#2a3d7a 100%)'
T={'N':dict(bg=NAVY,fg='#f5f4f1',mu='#aab2cc',ac='#ff4f63',logo='logo-pixel56.webp'),
   'L':dict(bg='#f1ede4',fg='#14161f',mu='#55515c',ac='#e23a52',logo='logo-pixel56-dunkel.webp')}
# key theme img offset num rubric lead giant sub
C=[('mo','N','briefkasten.png',-40,'01','KI konkret','Deine Website hat Besucher. Aber','<em>0</em> Anfragen?','Dieser Prompt zeigt dir, warum.'),
   ('di','L','friseurin.png',0,'02','Website-Beispiel','Friseur-Website:','Ausgebucht<em>.</em>','So bauen wir sie. Als Beispiel.'),
   ('mi','N','PHONE',0,'03','Projekt','Keine Website. Bis jetzt:','main-sprache<em>.de</em>','Unser neues Projekt, live.'),
   ('do','L','sanduhr.png',0,'04','KI konkret','So planst du','202<em>7</em>','in 30 Minuten. Mit 5 Prompts.'),
   ('fr','N','werkstatt-cover.jpg',0,'05','Website-Beispiel','Werkstatt-Website:','Volle Hebebühne<em>.</em>','So bauen wir sie. Als Beispiel.'),
   ('sa','L','hebel.png',-150,'06','Aus unserem Blog','Mehr Anfragen? Zieh diese','<em>5</em> Hebel.','In genau dieser Reihenfolge.'),
   ('so','N',None,0,'07','KI konkret','Lies bei der Konkurrenz nur:','<em>1</em> Stern.','Da steht, womit du gewinnst.')]
for k,th,img,off,num,rub,lead,giant,sub in C:
    t=T[th]
    css=f'''{F}*{{margin:0;padding:0;box-sizing:border-box}}html,body{{width:1080px;height:1920px;overflow:hidden}}
#c{{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Fig;background:{t['bg']};color:{t['fg']}}}
.ph{{position:absolute;inset:0;background-repeat:no-repeat;background-size:1080px auto}}
.meta{{position:absolute;left:72px;top:272px;display:flex;align-items:center;gap:22px;font-size:27px;font-weight:600;z-index:6;opacity:.85}}
.meta i{{width:2px;height:36px;background:currentColor;opacity:.55}}
.logo{{position:absolute;right:72px;top:274px;height:34px;z-index:6}}
.tx{{position:absolute;left:72px;right:72px;top:360px;z-index:6}}
.lead{{font-size:56px;font-weight:600;letter-spacing:-.03em;line-height:1.1;color:{t['fg']}}}
.giant{{display:inline-block;font-weight:900;letter-spacing:-.06em;line-height:.88;white-space:nowrap;margin:14px 0 18px -6px;color:{t['fg']}}}
.giant em{{font-style:normal;color:{t['ac']}}}
.sub{{font-size:46px;font-weight:800;letter-spacing:-.03em;line-height:1.1;color:{t['fg']};display:inline;background:linear-gradient(transparent 72%,{t['ac']}55 72%)}}
.ph2{{position:absolute;left:50%;top:930px;width:500px;height:1020px;margin-left:-250px;border-radius:76px;background:#0b0d14;padding:17px;box-shadow:0 0 0 3px #2b2f3d,0 0 0 6px #0b0d14,0 80px 160px rgba(0,0,0,.6);z-index:3}}
.ph2 .scr{{width:100%;height:100%;border-radius:60px;background:url(../img/kw51/ms-hero.jpg) 50% 76px/100% auto no-repeat #f4f1ea;position:relative;overflow:hidden}}
.ph2 .isl{{position:absolute;left:50%;top:22px;width:146px;height:40px;margin-left:-73px;border-radius:30px;background:#0b0d14}}
.glw{{position:absolute;left:50%;top:1350px;width:1100px;height:900px;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(196,98,58,.32),transparent);filter:blur(20px)}}
.ph0{{position:absolute;left:140px;right:140px;top:980px;height:600px;border:4px dashed {t['mu']};opacity:.5;border-radius:30px;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700;color:{t['mu']}}}
'''
    body=f'<div class="meta"><span>{num}</span><i></i><span>{rub}</span></div><img class="logo" src="../../img/{t["logo"]}">'
    if img=='PHONE': body+='<div class="glw"></div><div class="ph2"><div class="scr"><div class="isl"></div></div></div>'
    elif img:
        body+=f'<div class="ph" style="background-image:url(../img/kw51/{img});background-position:50% {off}px"></div>'
        if th=='N': body+='<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,7,16,.6) 0%,rgba(5,7,16,.2) 35%,rgba(0,0,0,0) 55%)"></div>'
        if False: body+='<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(241,237,228,.85) 0%,rgba(241,237,228,.55) 30%,rgba(241,237,228,0) 50%)"></div>'
    else: body+='<div class="ph0">BILD FOLGT</div>'
    body+=f'<div class="tx"><div class="lead">{lead}</div><div><div class="giant">{giant}</div></div><div class="sub">{sub}</div></div>'
    body+='''<script>document.fonts.ready.then(function(){var g=document.querySelector('.giant');var W=930;var lo=80,hi=360;while(hi-lo>1){var m=(lo+hi)>>1;g.style.fontSize=m+'px';if(g.getBoundingClientRect().width<=W)lo=m;else hi=m}g.style.fontSize=lo+'px';document.body.dataset.ok=1});</script>'''
    open(f'{OUT}/{k}.html','w').write(f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{css}</style></head><body><div id="c">{body}</div></body></html>')
