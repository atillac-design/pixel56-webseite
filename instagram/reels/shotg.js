const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const CT=['beratung','branding','shop','seo','social','website'],HL=['freebies','blog','portfolio','webdesign','wir-helfen'];
for(const [i,k] of CT.entries()){const pg=await b.newPage({viewport:{width:400,height:400},deviceScaleFactor:2.7});await pg.goto('http://127.0.0.1:8765/reel/export2.html?k='+k);await pg.waitForFunction(()=>window.ok);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(500);await pg.screenshot({path:`out/profil/b2-katalog-${i+1}-${k}.jpg`,type:'jpeg',quality:93});await pg.close()}
for(const k of HL){const pg=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});await pg.goto('http://127.0.0.1:8765/reel/export2.html?k='+k);await pg.waitForFunction(()=>window.ok);await pg.waitForTimeout(400);await pg.screenshot({path:`out/profil/b2-highlight-${k}.jpg`,type:'jpeg',quality:93});await pg.close()}
await b.close();console.log('ok')})();
