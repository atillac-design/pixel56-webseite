const {chromium}=require('playwright');
(async()=>{const [page,out]=process.argv.slice(2);
const b=await chromium.launch({args:['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:+(process.argv[4]||1)});
pg.on('pageerror',e=>console.error('ERR',e.message));pg.on('console',m=>{if(m.type()==='error')console.error('C',m.text())});
await pg.goto('http://127.0.0.1:8765/reel/'+page);
await pg.waitForFunction(()=>window.ok===true,null,{timeout:120000});await pg.waitForTimeout(500);
await pg.screenshot({path:out});await b.close();console.log('ok')})();
