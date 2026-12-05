const {chromium}=require('playwright');
(async()=>{const dsf=+(process.argv[2]||1);const jobs=process.argv.slice(3).map(a=>a.split(':'));
const b=await chromium.launch({args:['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const [o,f] of jobs){const pg=await b.newPage({viewport:{width:1080,height:f==='sq'?1080:1920},deviceScaleFactor:dsf});
pg.on('pageerror',e=>console.error('ERR',o,e.message));
await pg.goto(`http://127.0.0.1:8765/reel/icons3d.html?o=${o}&f=${f}`);
await pg.waitForFunction(()=>window.ok===true,null,{timeout:120000});await pg.waitForTimeout(300);
await pg.screenshot({path:`prev/i_${o}_${f}.png`});await pg.close()}
await b.close();console.log('ok')})();
