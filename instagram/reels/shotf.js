const {chromium}=require('playwright');
const HL=[['highlight-freebies','freebie-seo-ebook.webp','52% 50%','200%'],['highlight-blog','foto-abend-laptop.webp','62% 50%','cover'],['highlight-portfolio','projekt-burgerfabriq-verpackung.webp','50% 72%','cover'],['highlight-webdesign','projekt-gm-dachdecker.webp','74% 50%','230%'],['highlight-wir-helfen','team-atilla-quadrat.webp','50% 30%','cover']];
const CT=[['katalog-1-beratung','team-atilla-quadrat.webp','50% 20%','cover','BERATUNG'],['katalog-2-branding-design','projekt-burgerfabriq-verpackung.webp','50% 60%','cover','BRANDING & DESIGN'],['katalog-3-online-shop','projekt-cavar.webp','30% 50%','cover','ONLINE-SHOP'],['katalog-4-seo','freebie-seo-ebook.webp','50% 50%','cover','SEO'],['katalog-5-social-media','projekt-burgerfabriq-plakat.webp','50% 35%','cover','SOCIAL MEDIA'],['katalog-6-website','projekt-gm-dachdecker.webp','70% 50%','cover','WEBSITE']];
(async()=>{const b=await chromium.launch();
let pg=await b.newPage({viewport:{width:1080,height:1200},deviceScaleFactor:2});
await pg.goto('http://127.0.0.1:8765/reel/profil-final.html');await pg.waitForFunction(()=>window.ok);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(900);
await pg.screenshot({path:'prev/pf.png',fullPage:true});await pg.close();
for(const [n,img,pos,size,lab] of [...HL,...CT]){const sq=!!lab;pg=await b.newPage({viewport:{width:1080,height:sq?1080:1920},deviceScaleFactor:1});
await pg.goto('http://127.0.0.1:8765/reel/export.html?'+new URLSearchParams({img,pos,size,f:sq?'sq':'st',lab:lab||''}));await pg.waitForFunction(()=>window.ok);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(500);
await pg.screenshot({path:`out/profil/neu-${n}.jpg`,type:'jpeg',quality:93});await pg.close()}
await b.close();console.log('ok')})();
