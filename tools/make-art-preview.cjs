// Optional browser QA harness for managed environments without a local Chromium binary.
// Writes only preview-dist; never include this directory in a production deployment.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=path.join(root,'preview-dist');
fs.mkdirSync(out,{recursive:true});fs.cpSync(path.join(root,'assets'),path.join(out,'assets'),{recursive:true});
const test=fs.readFileSync(path.join(__dirname,'test-expansion-art.cjs'),'utf8');
const body=test.split('const result=await page.evaluate(()=>{')[1].split('\n });assert.deepEqual')[0];
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const code=`<script>
const qa=document.createElement('section');qa.style='position:relative;z-index:100;background:#192530;padding:12px';document.body.prepend(qa);
const qaResult=document.createElement('pre');qa.append(qaResult);
const qaRun=document.createElement('button');qaRun.textContent='Run art regression';qa.append(qaRun);qaRun.onclick=async()=>{await GameArt.ready;try{qaResult.textContent=JSON.stringify((()=>{${body}})(),null,2);}catch(e){qaResult.textContent=e.stack;}};
function qaClean(){S.state='qa';S.flash=0;S.shake=0;S.fade=0;A().buf={};floats=[];}
for(const r of ['kd','hr','as','nx']){const b=document.createElement('button');b.textContent=r+' region';qa.append(b);b.onclick=()=>{loadMap(r+'_town',null);qaClean();P.x=180;S.cam.x=0;renderWorld();renderHUD();};}
const qaFx=document.createElement('button');qaFx.textContent='Skill effects preview';qa.append(qaFx);qaFx.onclick=()=>{loadMap('hr_lane',null);qaClean();S.cam.x=0;S.cam.y=80;vfx=[];for(let row=0;row<6;row++)vfx.push({k:'spriteArt',row,x:40+row*78,y:230,face:1,w:76,h:76,t:.3,T:.6});};
const qaLight=document.createElement('button');qaLight.textContent='Nox spotlight';qa.append(qaLight);qaLight.onclick=()=>{loadMap('nx_lane',null);qaClean();S.lights=[{x:S.cam.x+240,y:S.cam.y+140,r:90,until:S.time+10000}];};
const qaStep=step;step=function(dt){if(S.state==='qa'){S.time+=dt;for(const v of vfx)if(v.k==='spriteArt'){v.t-=dt;if(v.t<=0)v.t=v.T;}return true;}return qaStep(dt);};
</script>`;
fs.writeFileSync(path.join(out,'qa.html'),html.replace('</body>',code+'</body>'));fs.writeFileSync(path.join(out,'index.html'),html);
console.log('Created preview-dist/qa.html (local QA only)');
