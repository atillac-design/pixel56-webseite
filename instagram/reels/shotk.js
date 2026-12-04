const {chromium}=require('playwright');
(async()=>{const dsf=+(process.argv[2]||1);
const b=await chromium.launch({args:['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(let s=1;s<=6;s++){const pg=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:dsf});
pg.on('pageerror',e=>console.error('ERR',s,e.message));
await pg.goto('http://127.0.0.1:8765/reel/kosten.html?s='+s);
await pg.waitForFunction(()=>window.ok===true,null,{timeout:120000});await pg.waitForTimeout(400);
await pg.screenshot({path:`prev/k${s}.png`});await pg.close()}
await b.close();console.log('ok')})();
