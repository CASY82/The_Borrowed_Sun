const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
(async()=>{
 const root=path.resolve(__dirname,'..');const server=http.createServer((req,res)=>{const file=path.join(root,decodeURIComponent(req.url.split('?')[0])==='/'?'index.html':decodeURIComponent(req.url.split('?')[0]));if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end();}res.setHeader('Content-Type',file.endsWith('.png')?'image/png':file.endsWith('.html')?'text/html':'text/plain');fs.createReadStream(file).pipe(res);});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;
 try {b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const page=await b.newPage({viewport:{width:1100,height:850}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port);await page.evaluate(()=>GameArt.ready);
 const result=await page.evaluate(()=>{
  const bad=[],check=(v,m)=>{if(!v)bad.push(m);};check(!GameArt.errors.length,'asset loads: '+GameArt.errors.join(','));newGame();S.state='pause';
  const canvas=document.createElement('canvas');canvas.width=canvas.height=200;const ctx=canvas.getContext('2d');
  for(const id of GameArt.expansion.cast){check(GameArt.has(id),id);ctx.clearRect(0,0,200,200);GameArt.draw(ctx,id,100,170,'idle',0,1,120);const d=ctx.getImageData(0,0,200,200).data;check(d.some((v,i)=>i%4===3&&v>0),'empty NPC '+id);check(d[3]===0,'opaque NPC background '+id);}
  let mapped=0;for(const id in MAPS){const m=MAPS[id];if(!GameArt.hasBackground(m.theme))continue;mapped++;GameArt.background(ctx,m.theme,{x:0,y:0},m.cols*TS,m.rows*TS,.5);}
  for(let i=0;i<16;i++){const c=GameArt.itemCell(i);check(c&&c.width===48,'item '+i);}
  for(let r=0;r<6;r++)for(let f=0;f<6;f++){ctx.clearRect(0,0,200,200);GameArt.effect(ctx,r,(f+.1)/6,100,100,160,160);check(ctx.getImageData(0,0,200,200).data.some((v,i)=>i%4===3&&v>0),'empty FX '+r+':'+f);}
  S.lv=250;S.H=100;S.aw={seon:{1:'done',2:'done',3:'done'},bran:{1:'done',2:'done',3:'done'}};let casts=0;
  for(const id of ['seon','bran']){P.cur=id;const ch=A();for(const s of SKILLS[id])ch.sk[s.id]=1;calc(ch);for(const s of SKILLS[id].filter(s=>s.active&&!/^aw[45]$/.test(s.tab))){/* 4·5차는 제 연출(p9zzzzzq)을 쓴다 */ch.keys.A=s.id;ch.cd[s.id]=0;ch.out=0;ch.L=10000;ch.D=0;S.H=100;vfx=[];tq=[];useSkill('A');check(vfx.filter(v=>v.k==='spriteArt').length===1,'cast '+s.id);const n=vfx.length;useSkill('A');check(vfx.length===n,'cooldown '+s.id);if(vfx.length){const v=vfx.find(v=>v.k==='spriteArt');const t=v.t;S.state='pause';step(.1);check(v.t===t,'pause '+s.id);}casts++;}}
  // Both facing directions and no-resource rejection; lifecycle uses the real queue.
  P.cur='seon';const ch=A();ch.keys.A='slash';ch.cd.slash=0;ch.L=100;P.face=-1;vfx=[];useSkill('A');check(vfx.find(v=>v.k==='spriteArt')?.face===-1,'left facing');updateTQ(2);check(!vfx.some(v=>v.k==='spriteArt'),'expired sprite');
  ch.keys.A='lamp';ch.cd.lamp=0;ch.out=1;vfx=[];useSkill('A');check(vfx.length===0,'extinguished rejection');ch.out=0;ch.cd.lamp=0;ch.L=0;ch.D=10000;ch.sk.free=0;ch.sk.s2_unlent=0;const random=Math.random;Math.random=()=>.99;useSkill('A');Math.random=random;check(vfx.length===0,'resource rejection');
  vfx.push({k:'spriteArt',t:1});loadMap('kd_town',null);check(!vfx.length,'map transition cleanup');S.state='pause';return {bad,mapped,casts};
 });assert.deepEqual(result.bad,[]);assert.deepEqual(errors,[]);
 fs.mkdirSync('/tmp/borrowed-sun-art',{recursive:true});
 for(const r of ['kd','hr','as','nx']){await page.evaluate(r=>{loadMap(r+'_town',null);S.state='pause';P.x=180;P.y=270;S.cam.x=0;S.cam.y=64;renderWorld();renderHUD();},r);await page.screenshot({path:'/tmp/borrowed-sun-art/'+r+'.png'});}
 await page.evaluate(()=>{loadMap('hr_lane',null);S.state='pause';P.cur='seon';P.x=150;P.y=170;S.cam.x=0;S.cam.y=64;vfx=[{k:'spriteArt',row:2,x:180,y:180,face:1,w:90,h:90,t:.3,T:.6}];renderWorld();renderHUD();});await page.screenshot({path:'/tmp/borrowed-sun-art/effect.png'});
 assert.deepEqual(errors,[]);console.log('PASS:',result.mapped,'maps, 24 NPCs, 16 icons, 36 VFX frames,',result.casts,'active skills, cooldown/rejection/pause/cleanup and screenshots');
 }finally{if(b)await b.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
