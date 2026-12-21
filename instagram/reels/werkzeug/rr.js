const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');const {execSync}=require('child_process');
(async()=>{const [page,out,mode,dsf]=process.argv.slice(2);const fps=30;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const pg=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:+(dsf||1)});
pg.on('pageerror',e=>console.error('ERR',e.message));
await pg.goto('http://127.0.0.1:8765/reels/'+page);await pg.waitForLoadState('load');await pg.evaluate(()=>document.fonts.ready);
await pg.waitForTimeout(800);console.log(await pg.evaluate(()=>window.ready()));
const D=await pg.evaluate(()=>window.DURATION);
if(mode==='preview'){const ts=process.argv.slice(6).map(Number);for(const t of ts){await pg.evaluate(t=>render(t),t);await pg.waitForTimeout(60);await pg.screenshot({path:`${out}_${t}.png`})}await b.close();return}
const dir=out+'_fr';fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir);
const N=Math.round(D*fps);for(let i=0;i<N;i++){await pg.evaluate(t=>render(t),i/fps);await pg.screenshot({path:`${dir}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:95})}
await b.close();
execSync(`ffmpeg -y -v error -framerate ${fps} -i ${dir}/%04d.jpg -f lavfi -i anullsrc=r=48000:cl=stereo -shortest -vf format=gbrp,scale=1080:1920:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -preset slow -b:v 4500k -maxrate 4900k -bufsize 9000k -profile:v high -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -g 30 -c:a aac -b:a 128k -movflags +faststart ${out}.mp4`);
fs.rmSync(dir,{recursive:true,force:true});console.log('done',out+'.mp4');})();
