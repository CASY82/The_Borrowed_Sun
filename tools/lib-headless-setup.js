// 진행 단계별 시작 상태. stage: 0 새 게임, 1 중반, 2 끝
globalThis.__setup=(g,stage)=>{
 if(g===2){g2NewGame();S.talk=null;S.state='play';if(stage>0){const N=stage===1?14:36;G2_CH.slice(0,N).forEach(id=>{const s=chs(id);s.started=s.done=true;for(const b of g2ChDef(id).beats)s.b[b.id]=1;});
   S.g2.rost=stage===1?['miru','tesa','ina']:['miru','tesa','ina','goram','kkotdam'];S.g2.cap=stage===1?2:3;S.g2.party=S.g2.rost.slice(0,S.g2.cap);}}
 else{newGame();S.talk=null;S.state='play';if(stage>0){S.tagUnlocked=S.lampLit=S.bossDone=true;for(const k of ['c4','c5','c6','c7','c8'])Object.assign(S[k],{started:true,done:true,met:true});S.c6.stage='done';Object.assign(S.c7,{goram:true,elder:true,read:true,stairSeen:true,gordinSeen:true});Object.assign(S.c8,{door:true,night:true,owen:true});
   const L=CHAPTERS.filter(c=>!c.g2);L.slice(0,stage===1?10:99).forEach(c=>{const s=chs(c.id);s.started=s.done=true;for(const b of c.beats)s.b[b.id]=1;});}}
 const lv=[1,g===2?60:70,230][stage];S.lv=lv;if(stage>0){S.coins=5e7;S.awpv={seon:3,bran:3};
  if(stage===2){S.aw={seon:{1:'done',2:'done',3:'done'},bran:{1:'done',2:'done',3:'done'}};S.awb=S.awb||{};}
  for(const id in C){C[id].apFree=(lv-1)*5;C[id].spFree=(lv-1)*3+1;}
  for(const k in ITEMS){const it=ITEMS[k];if(it.type==='use')S.inv.use[k]=Math.random()<.35?20:0;if(!S.inv.use[k])delete S.inv.use[k];if(it.type==='etc'&&Math.random()<.15)S.inv.etc[k]=30;}
  const eq=Object.keys(ITEMS).filter(k=>ITEMS[k].type==='equip'&&(ITEMS[k].reqLv||1)<=lv+10);for(let i=0;i<60;i++)addItem(eq[Math.random()*eq.length|0],1);
  if(g===2){const mg=Object.keys(ITEMS).filter(k=>ITEMS[k].type==='mgear');for(let i=0;i<20;i++)addItem(mg[Math.random()*mg.length|0],1);}
  for(const id in C){calc(C[id]);C[id].hp=C[id].st.hpMax;}loadMap(g===2?(stage===1?'g1c2rocks':'g1c2rocks'):'town',null);}
 S.talk=null;S.state='play';save();};
