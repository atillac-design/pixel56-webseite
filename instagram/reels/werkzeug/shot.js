const {chromium}=require('/opt/node22/lib/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const n of process.argv.slice(2)){await p.goto('http://localhost:8765/reels/'+(process.env.D||'kw51')+'/'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);await p.screenshot({path:'/home/claude/kw51/'+(process.env.D||'kw51')+'-'+n+'.png'})}
await b.close()})();
