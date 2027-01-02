/* 외전 그림 모음판: 사람·몬스터·우두머리를 한 장에 늘어놓는다.
   쓰는 법: node tools/oejeon-sheet.cjs <hero|npc|mob|boss|anim:이름|fx:직업[:스킬,스킬|:from-to]> <나올 파일> [배율] */
const path=require('path');const {chromium}=require('playwright');
const [what='hero',out='/tmp/sheet.png',k='3']=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,400)));
await p.goto('file://'+path.resolve(__dirname,'../oejeon/index.html'));await p.waitForFunction(()=>typeof CX!=='undefined'&&!!CX);
if(what.startsWith('fx:')){const [,cls,sel]=what.split(':');
 await p.evaluate(c=>{startGame(null,c);G.run=false;G.cut=null;LATER.length=0;S.opt.snd=0;S.opt.mus=0;S.lv=70;calc();saveNow=()=>{};updSpawns=()=>{};updInput=()=>{};},cls);
 const r=await p.evaluate(([sel,k])=>{k=+k;const f=FIELD.f_cape;let ids=Object.keys(SK).filter(id=>SK[id].cls[S.cls]&&(SIG[id]||KF[SK[id].k]));if(sel){const m=sel.match(/^(\d+)-(\d+)$/);ids=m?ids.slice(+m[1],+m[2]):sel.split(',');}
  for(let i=0;i<40;i++){G.hero.x=f.x;G.hero.y=f.y;G.cam.x=f.x+1;G.cam.y=f.y-.5;render();}const TM=[5,8,11,15,20,28,44,80],cw=238,ch=190,C=document.createElement('canvas');C.width=TM.length*cw*k;C.height=ids.length*(ch*k+14);const g=C.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#222';g.fillRect(0,0,C.width,C.height);const id0=W.mobs.find(m=>m.ai==='melee').id;let worst=0;
  ids.forEach((id,n)=>{const h=G.hero;h.x=f.x;h.y=f.y;G.cam.x=h.x+1;G.cam.y=h.y-.5;S.sk[id]=20;calc();h.hp=P.life;h.mp=9999;h.ash=60;h.act=null;h.cds={};h.bf={};h.quilt=0;for(const w of (G.walls||[]).slice())dropWall(w);G.allies=G.allies.filter(a=>a.kind==='merc'||a===h);G.mobs=[];G.zones=[];G.shots=[];G.fx=[];LATER.length=0;const an=-.35+(n%3)*.55;for(const [d,o] of [[2.2,0],[4.2,-.3],[4.4,.3]]){const m=spawnMob(id0,60,h.x+Math.cos(an+o)*d,h.y+Math.sin(an+o)*d,0,{});if(m){m.mhp=m.hp=1e7;m.spd=0;m.dmg=0;m.spawnT=0;}}
   const t={x:h.x+Math.cos(an)*3.4,y:h.y+Math.sin(an)*3.4};G.inp.aim=t;G.inp.hold=id;cast(id,t);let q=0,y=n*(ch*k+14);for(let i=0;i<=90;i++){h.mp=9999;if(i===40)G.inp.hold=null;tick(.033);h.hp=P.life;if(i===TM[q]){const t0=performance.now();render();worst=Math.max(worst,performance.now()-t0);g.drawImage(CV,VW/2-cw/2+14,VH*.52-ch*.66,cw,ch,q*cw*k,y+14,cw*k,ch*k);q++;}}
   g.font='12px sans-serif';g.fillStyle='#fff';g.fillText(id+' '+(SK[id].n||SK[id].name||''),4,y+11);});return {u:C.toDataURL(),n:ids.length,ms:worst};},[sel||'',k]);
 require('fs').writeFileSync(out,Buffer.from(r.u.split(',')[1],'base64'));console.log(r.n+'개, 가장 느린 장면 '+r.ms.toFixed(1)+'ms');await b.close();return;}
const r=await p.evaluate(([what,k])=>{const L=[];const t0=performance.now();let n=0;const add=(c,t)=>{n++;L.push([c,t]);};
 const wp={war:'sword',arc:'bow',mag:'staff'};
 if(what==='hero'){for(const id of ['war','arc','mag']){const K=Object.assign({id,key:'w'},LOOK[id],{wp:wp[id]});for(const d of [0,1,2,3,4,5,6,7])add(humanSprite(K,d,'idle',.1),id+d);for(const a of ['walk','atk','cast'])for(const f of [.1,.35,.6,.85])add(humanSprite(K,1,a,f),a+f);}}
 else if(what==='npc'){for(const id in LOOK)add(humanSprite(Object.assign({id},LOOK[id]),1,'idle',.1),id);}
 else if(what==='mob'){for(const id in MOB)if(MOB_SIZE[MOB[id].family]){add(mobSprite(MOB[id],1,'idle',.1),id);add(mobSprite(MOB[id],3,'atk',.6),'');}}
 else if(what==='boss'){for(const id in BOSS_ART)add(bossSprite({id},1,'idle',.1),id);for(const id of ['sun0','sun1','sun2'])for(const d of [1,2.5,5])add(bossSprite({id},d,d===2.5?'atk':'idle',.55),id);}
 else if(what.startsWith('anim:')){const id=what.slice(5);for(const a of ['idle','walk','atk'])for(let i=0;i<6;i++)add(MOB[id]?mobSprite(MOB[id],1,a,i/6):BOSS_ART[id]?bossSprite({id},1,a,i/6):humanSprite(Object.assign({id,key:'w'},LOOK[id],{wp:wp[id]}),1,a,i/6),a+i);}
 const ms=performance.now()-t0;k=+k;const W=1900;let x=0,y=0,h=0;const pos=[];for(const [c,t] of L){const w=c.width*k+4;if(x+w>W){x=0;y+=h+16;h=0;}pos.push([x,y]);x+=w;h=Math.max(h,c.height*k);}
 const C=document.createElement('canvas');C.width=W;C.height=y+h+18;const g=C.getContext('2d');g.fillStyle='#8a7c60';g.fillRect(0,0,W,C.height);g.imageSmoothingEnabled=false;g.font='12px sans-serif';L.forEach(([c,t],i)=>{g.drawImage(c,pos[i][0],pos[i][1],c.width*k,c.height*k);g.fillStyle='#1a1418';g.fillText(t,pos[i][0]+2,pos[i][1]+c.height*k+11);});
 return {u:C.toDataURL(),n,ms};},[what,k]);
require('fs').writeFileSync(out,Buffer.from(r.u.split(',')[1],'base64'));console.log(r.n+'장 '+Math.round(r.ms)+'ms');await b.close();})();
