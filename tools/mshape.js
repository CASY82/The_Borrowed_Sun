// 새 몸 모양: 10종 × 동작(걷기 4·도약·텔레·묶임) 시트와, 바뀐 몹 목록. 시트는 ms/shapes.png
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage({viewport:{width:900,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const cv=document.createElement('canvas');cv.width=900;cv.height=860;const x=cv.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#2a3040';x.fillRect(0,0,900,860);
 const kinds=[['walk',0],['walk',1],['walk',2],['walk',3],['leap',0],['tele',0],['bound',0]];let y=8;
 for(const sh of Object.keys(SHAPES)){x.fillStyle='#fff';x.font='12px sans-serif';x.fillText(sh,6,y+24);kinds.forEach(([k,f],i)=>{const c=mob(sh,k,f,1,false);x.drawImage(c,80+i*58,y,c.width*1.5,c.height*1.5);});y+=56;}
 const got={};for(const id in MOBS){const R=RAMPS[MOBS[id].vk];if(R&&SHAPES[R.base]&&!id.endsWith('_e'))(got[R.base]=got[R.base]||[]).push(id);}
 let xx=500,yy=8;for(const sh in got){x.fillStyle='#fff';x.fillText(sh,xx,yy+14);got[sh].slice(0,5).forEach((id,i)=>{const c=mob(MOBS[id].vk,'walk',0,1,false);x.drawImage(c,xx+50+i*70,yy,c.width*1.4,c.height*1.4);});yy+=56;if(yy>800){xx+=300;yy=8;}}
 document.body.innerHTML='';document.body.appendChild(cv);return Object.fromEntries(Object.entries(got).map(([k,v])=>[k,v.length+' '+v.map(i=>MOBS[i].name).join(', ')]));});
await p.waitForTimeout(200);await p.screenshot({path:'ms/shapes.png'});console.log(JSON.stringify(r,null,1));console.log(errs.length?'FAIL '+errs.join('|'):'PASS');await b.close();})();
