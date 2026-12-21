const {chromium}=require('/opt/node22/lib/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
for(const n of process.argv.slice(2)){const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('http://127.0.0.1:8765/reels/kw51v5/'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(900);
for(const f of p.frames()){try{await f.evaluate(()=>{document.querySelectorAll('.reveal').forEach(e=>{e.style.transition='none';e.classList.add('in')});document.getAnimations().forEach(a=>{a.pause();a.currentTime=3800})})}catch(e){}}
await p.waitForTimeout(300);await p.screenshot({path:'/home/claude/kw51/'+n+'.png'});}
await b.close()})();
