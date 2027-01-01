/* ===== 몬스터 — 만들기 · 정예 · 움직임 23가지 ===== */
const RANKM={0:[1,1,1],1:[2.5,1.3,3],2:[5,1.45,6],3:[1.6,1.1,1.5],4:[8,1.5,12]};
const ELITE={full:['꽉 찬','#e05a4a'],hurried:['서두르는','#8ad06a'],heavy:['손이 매운','#e8a050'],still_warm:['아직 따뜻한','#ff8a3a'],frozen:['언 손의','#8fd0f0'],ash_wall:['벽 바른','#b98a5a'],open_palm:['빈손의','#d8b0a0'],next_turn:['다음 차례','#c070c0'],shared:['나눠 진','#9ad0c0'],ash_quilted:['이불 덮은','#a8a8a0'],whispering:['속삭이는','#9080c8'],footprint:['자국 남기는','#c0603a']};
const OLDN='하늘찬,도담,마로,한결,다온,가온,보름,슬기,이든,해솔,나래,여울,두루,새길,아람,윤슬'.split(',');
const FSIZE={giant:.7,tower:.45,quad:.45,serpent:.45,hand:.42,biped:.36,flyer:.34,crawler:.4,blob:.36,jar:.38,orb:.42};
function rollEl(n){const L=[];for(let g=0;g<30&&L.length<n;g++){const k=R.pick(Object.keys(ELITE));if(L.includes(k))continue;if(k==='frozen'&&L.includes('still_warm')||k==='still_warm'&&L.includes('frozen')||k==='shared'&&L.includes('ash_quilted')||k==='ash_quilted'&&L.includes('shared'))continue;if(['open_palm','ash_wall','frozen'].filter(q=>q===k||L.includes(q)).length>2)continue;L.push(k);}return L;}
function mkMob(id,lv,x,y,rank,o){o=o||{};const d=MOB[id],rk=RANKM[rank||0],L=lv+(rank===1?2:rank===2||rank===4?3:0);const m={isMob:true,def:d,id,x,y,home:{x,y},lv:L,rank:rank||0,ai:d.ai,fam:d.resistFam,family:d.family,xp:d.exp,expM:rk[2],
    r:FSIZE[d.family]||.36,sc:rank===2||rank===4?1.25:rank===1||rank===3?1.08:1,name:d.name,st:{},a:R()*TAU,an:'idle',af:R(),cd:R.range(.3,1.4),act:null,el:null,spd:2.6*d.spd,rng:d.range,deadT:0,spawnT:0};
  m.mhp=MH(L)*d.hp*rk[0];m.dmg=MD(L)*d.dmg*rk[1]*(.21+.21*Math.exp(-L/9)+.0004*Math.min(L,70));/* 무리 하나에 생기 3할쯤 잃는 세기 */const f=FAMR[d.resistFam]||[0,0,0,0],b=rank===2||rank===4?10:0;m.res={phys:f[0]+b,fire:f[1]+b,ash:f[2]+b,cold:f[3]+b};
  if(o.el)m.el=o.el;if(m.el){for(const e of m.el){if(e==='full')m.mhp*=1.6;if(e==='hurried'){m.spd*=1.4;m.as=1.3;}if(e==='heavy')m.dmg*=1.35;}}
  Object.assign(m,o);if(G.rift)riftScale(m);m.hp=m.mhp;if(m.ai==='stealth'||m.ai==='burrow')m.hid=m.ai==='stealth';if(m.ai==='sleeper')m.zz=true;return m;}
const spawnMob=(...a)=>{const m=mkMob(...a);if(!walkable(G.m,m.x,m.y)){const p=nearFree(G.m,m.x,m.y,6);if(!p)return null;m.x=p.x;m.y=p.y;m.home={x:p.x,y:p.y};}G.mobs.push(m);return m;};
let PACK=1;
/* 무리 하나 */
function spawnPack(ids,lv,x,y,o){o=o||{};const pk=PACK++,q=R(),bE=(G.eliteMul||1)*(o.eb||1);const gentle=lv<7;const kind=o.rank!=null?o.rank:lv<5?0:q<.07*bE?2:q<.15*bE?1:0;const id=o.id||R.pick(ids),d=MOB[id];const out=[];const put=(i,rk,ex)=>{const a=R()*TAU,r=R.range(.4,o.sp||2.4);const m=spawnMob(i,lv,x+Math.cos(a)*r,y+Math.sin(a)*r,rk,Object.assign({pack:pk,src:o.src},o.ex||{},ex||{}));if(m)out.push(m);return m;};
  if(kind===2||kind===4){const el=rollEl(kind===4?2:lv>=40?3:2);const b=put(id,kind,{el,name:o.name||ELITE[el[0]][0]+' '+R.pick(OLDN)});const n=R.int(3,5);for(let i=0;i<n;i++)put(id,3,{el:[el[0]]});if(b)b.boss0=1;}
  else if(kind===1){const el=rollEl(1);for(let i=0;i<R.int(3,4);i++)put(id,1,{el,name:ELITE[el[0]][0]+' '+d.name});}
  else{const n=o.n||(gentle?(d.ai==='swarm'?4:R.int(2,3)):d.ai==='swarm'?R.int(5,7):d.ai==='pack'?3:d.ai==='turret'||d.ai==='summon'||d.ai==='buff'?2:R.int(3,6));for(let i=0;i<n;i++)put(id,0);if(!gentle&&ids.length>1&&R()<.6){const o2=R.pick(ids.filter(z=>z!==id));for(let i=0;i<R.int(1,3);i++)put(o2,0);}}
  return out;}
/* 표적 고르기 */
function pickTg(m){if(m.tauntT>0&&m.tauntA&&!m.tauntA.dead)return m.tauntA;const h=G.hero;let t=null,b=1e9;for(const a of G.allies){if(a.dead)continue;if(a.kind==='hero'&&h.safe)continue;const d=dist(a,m)-(a.taunt?4:0)+(a.kind==='merc'?1.2:0)+(a.kind==='fire'?-2:0);if(d<b){b=d;t=a;}}return t;}
const atkT=m=>1.6/((m.as||1)*(m.st.chill>0?.7:1)*(m.st.blind>0?.8:1)*(m.aura>0?1.1:1)*(P.F.gelda&&dist(m,G.hero)<4?.9:1));
function mAct(m,T,hit,f,an){m.act={t:0,T,hit,f,done:false};m.an=an||'atk';}
const mdm=m=>m.dmg*(m.aura>0?1.2:1)*(m.big>0?1.6:1);
/* 손이 닿는 거리에서 치기 */
function melee(m,tg,o){o=o||{};const a=ang(m,tg);m.a=a;m.cd=atkT(m);mAct(m,.55/(m.as||1),.5,()=>{if(tg.dead||dist(m,tg)>m.rng+m.r+.7)return;hurtAlly(tg,mdm(m)*(o.k||1),o.ty||'phys',m,Object.assign({contact:1},elHit(m),o.o||{}));if(tg.kind==='hero'&&m.el&&m.el.includes('heavy')&&!P.F.noknock)for(let i=0;i<2;i++)moveBody(G.m,tg,Math.cos(a)*.25,Math.sin(a)*.25);});}
const elHit=m=>m.el&&m.el.includes('frozen')?{chill:3}:{};
function dash(m,a,len,v,k,end){m.act={k:'dash',t:0,T:len/v,a,v,dm:mdm(m)*(k||1.3),hits:new Set(),end};m.a=a;m.an='walk';}
const AI={
 melee(m,tg,d){if(d<m.rng+m.r+.2&&m.cd<=0){if(m.id==='hollow_miner'||m.id==='white_sandman'){m.cd=atkT(m)*1.2;const a=ang(m,tg);m.a=a;tele('cone',m.x,m.y,{r:2.2,a,w:.7,T:.6,dmg:mdm(m)*1.2,src:m,melee:1});mAct(m,.8,.7,()=>{});}
    else if(m.id==='limping_sawim'){m.cd=atkT(m)*1.4;const a=ang(m,tg);m.a=a;tele('circle',m.x+Math.cos(a)*1.3,m.y+Math.sin(a)*1.3,{r:1.8,T:.8,dmg:mdm(m)*1.4,src:m});mAct(m,1,.8,()=>{});}
    else if(m.id==='rib_wader'){m.cd=atkT(m)*1.7;const n=m.rank===4?2:1;for(let i=0;i<n;i++)tele('circle',m.x,m.y,{r:2.5,T:.9+i*.6,dmg:mdm(m)*1.3,src:m,big:1});const a=ang(m,tg);later(1,()=>{if(!m.dead)eShot(m,a,5,{k:'wave',life:1.3,r:.6,ty:'phys',dmg:mdm(m)*.7});});mAct(m,1.2,.8,()=>{});}
    else if(m.id==='chisel_shade'){m.cd=atkT(m)*1.6;const n=m.rank===4?4:3,a=ang(m,tg);m.a=a;mAct(m,.3*n+.2,.99,()=>{});for(let i=0;i<n;i++)later(.3+i*.3,()=>{if(m.dead||m.st.stun>0||tg.dead||dist(m,tg)>2.5)return;hurtAlly(tg,mdm(m)*(i===n-1?.75:.4),i===n-1?'ash':'phys',m,{contact:1});});}
    else melee(m,tg);return 1;}},
 charge(m,tg,d){const L=m.id==='salt_ram'||m.id==='sawim_beast'?6:4.5;if(m.cd<=0&&d<L+.5&&d>1&&los(G.m,m.x,m.y,tg.x,tg.y)){const T=m.id==='ash_dust'?1.1:.7,a=ang(m,tg);m.a=a;m.cd=atkT(m)*2;tele('line',m.x,m.y,{len:L,w:.5,a,T,dmg:0,src:m,fx:0});const n=m.id==='drifting_oar'?2:m.rank===4&&m.id==='sawim_beast'?3:m.id==='moss_boar'?2:1;let c=0;const go=()=>{if(m.dead)return;c++;const b=c===1?a:ang(m,pickTg(m)||tg);dash(m,b,L,9,1.3,w=>{if(w&&m.id==='salt_ram'){m.st.stun=2;text(m.x,m.y,'쿵','#fff');}if(m.id==='salt_beetle')for(let i=-1;i<2;i++)eShot(m,b+i*.5,6,{life:.6,ty:'phys',k:'shard',dmg:mdm(m)*.4});if(c<n)m.act={t:0,T:.35,done:true,f:()=>{},end:go};});};m.act={t:0,T,done:true,f:()=>{},end:go};m.an='atk';return 1;}
   if(d<m.rng+m.r+.2&&m.cd<=0){melee(m,tg);return 1;}},
 guard(m,tg,d){if(d<m.rng+m.r+.2&&m.cd<=0){melee(m,tg);return 1;}if(m.def.family==='crawler'){m.a=ang(m,tg);}},
 swoop(m,tg,d,dt){if(m.cd<=0&&d<6.5){m.cd=3/(m.as||1);const a=ang(m,tg);dash(m,a,Math.min(6,d+1.2),10,1.15);return 1;}const a=ang(tg,m)+dt*.9;chase(m,tg.x+Math.cos(a)*4,tg.y+Math.sin(a)*4,dt,m.spd);return 1;},
 burst(m,tg,d){if(d<1.5+m.r&&m.cd<=0){const T=.9;m.cd=9;m.swell=T;const rr=m.id==='flare_mite'?1.8:2;tele('circle',m.x,m.y,{r:rr,T,dmg:mdm(m)*1.5,ty:m.id==='flare_mite'?'fire':'ash',src:m,follow:null});mAct(m,T,.98,()=>{if(m.dead)return;m.noloot=R()<.5;sleepMob(m,'e');});return 1;}},
 snare(m,tg,d){if(m.cd<=0&&d<m.rng+.6&&los(G.m,m.x,m.y,tg.x,tg.y)){m.cd=atkT(m)*2;const a=ang(m,tg);m.a=a;if(m.id==='net_tangle'){eShot(m,a,6,{k:'net',o:{root:1.2},dmg:mdm(m)*.6,life:1});mAct(m,.5,.5,()=>{});}
    else{tele('line',m.x,m.y,{len:m.rng+.4,w:.45,a,T:.7,dmg:mdm(m),src:m,root:m.id==='empty_ring'?.8:1,push:m.id==='empty_ring'?-1:0});mAct(m,.9,.8,()=>{});}return 1;}if(d<1.4&&m.cd<=.3){melee(m,tg,{k:.7});return 1;}},
 swarm(m,tg,d,dt){if(m.scat>0){m.scat-=dt;step(m,Math.cos(m.scA),Math.sin(m.scA),dt,m.spd*1.2);return 1;}if(d<m.rng+m.r+.15&&m.cd<=0){melee(m,tg);m.cd*=.8;m.scat=R()<.4?.5:0;m.scA=R()*TAU;return 1;}},
 ranged(m,tg,d,dt){if(m.cd<=0&&d<m.rng&&los(G.m,m.x,m.y,tg.x,tg.y)){m.cd=atkT(m)*1.25;const a=ang(m,tg);m.a=a;mAct(m,.5,.5,()=>{if(m.id==='late_echo'){const n=m.rank===4?3:2,tx=tg.x,ty=tg.y;for(let i=0;i<n;i++)later(i*1.2,()=>{if(!m.dead)eShot(m,ang(m,{x:tx,y:ty}),6.5,{k:'echo',ty:'cold'});});}else if(m.id==='tar_glass'){lobAt(m,tg.x,tg.y,1.3,4,'fire');}else eShot(m,a,6.5,{});});return 1;}if(d<2.6){const a=ang(tg,m);step(m,Math.cos(a),Math.sin(a),dt,m.spd*.8);return 1;}if(d<m.rng*.8)return 2;},
 kite(m,tg,d,dt){if(m.cd<=0&&d<7){m.cd=atkT(m)*1.3;const a=ang(m,tg);m.a=a;mAct(m,.5,.5,()=>eShot(m,ang(m,tg),7,{k:'rock',ty:'cold',dmg:mdm(m)*.85}));return 1;}if(d<4){const a=ang(tg,m);step(m,Math.cos(a),Math.sin(a),dt,m.spd);return 1;}if(d<6)return 2;},
 stealth(m,tg,d,dt){if(m.hid){if(m.id==='knocking_ash'){m.knT=(m.knT||0)+(d<8?dt:0);if(m.knT>.5&&(m.knN||0)<3){m.knT=0;m.knN=(m.knN||0)+1;text(m.x,m.y,'똑','#cfc8c0');snd('knock');}if(m.knN>=3&&m.knT>.5){const a=(tg.a||0)+Math.PI,p=nearFree(G.m,tg.x+Math.cos(a)*1.3,tg.y+Math.sin(a)*1.3,3);if(p&&!inSafe(p.x,p.y)){m.x=p.x;m.y=p.y;}m.hid=false;m.cd=.45;m.knN=0;}return 1;}
     if(d<2.4){m.hid=false;m.cd=1.3;const a=ang(m,tg);m.a=a;tele('cone',m.x,m.y,{r:2.4,a,w:.75,T:.55,dmg:mdm(m)*1.25,src:m});mAct(m,.7,.7,()=>{});}else if(d<9)chase(m,tg.x,tg.y,dt,m.spd*.6);return 1;}
   if(d<m.rng+m.r+.2&&m.cd<=0){melee(m,tg);m.hc=(m.hc||0)+1;if(m.hc>3){m.hc=0;m.hid=true;m.knT=0;spark(m.x,m.y,4,'#8f8b88',8,1.5);}return 1;}},
 buff(m,tg,d,dt){if(m.id==='ledger_moth'){for(const q of nearMobs(m.x,m.y,5))if(q!==m)q.aura=.4;}else if(m.cd<=0){m.cd=6;const q=G.mobs.filter(z=>!z.dead&&!z.hid&&z!==m&&z.rank<2&&!(z.big>0)&&dist(z,m)<8).sort((a,b)=>a.hp-b.hp)[0];if(q){mAct(m,.8,.5,()=>{q.big=6;q.sc0=q.sc;text(q.x,q.y,'차례야','#c070c0');},'atk');return 1;}}
   if(m.cd<=0&&d<6&&m.id==='ledger_moth'){m.cd=atkT(m)*1.4;eShot(m,ang(m,tg),6,{dmg:mdm(m)});return 1;}if(d<4.5){const a=ang(tg,m);step(m,Math.cos(a),Math.sin(a),dt,m.spd*.9);return 1;}if(d<7.5)return 2;},
 turret(m,tg,d){if(m.cd<=0&&d<m.rng){m.cd=atkT(m)*1.5;m.a=ang(m,tg);if(m.id==='sun_crumb'){const n=m.rank===4?5:3,a=ang(m,tg);mAct(m,.5,.5,()=>{for(let i=0;i<n;i++)eShot(m,a+(i-(n-1)/2)*.28,6,{k:'ember',ty:'fire',dmg:mdm(m)*.7});});}else mAct(m,.6,.5,()=>lobAt(m,tg.x+(tg.mvx||0)*.8,tg.y+(tg.mvy||0)*.8,1.5,2.5,'fire'));}return m.spd>0?0:2;},
 pack(m,tg,d,dt){if(m.id==='long_night_dog'){const f=G.m.props&&nearLight(m.x,m.y);if(f&&m.cd>0){const a=ang(f,m);step(m,Math.cos(a),Math.sin(a),dt,m.spd);return 1;}}
   if(d<m.rng+m.r+.2&&m.cd<=0&&(m.turn||0)<G.t){melee(m,tg,{k:G.dark>.5&&m.id==='long_night_dog'?1.3:1});for(const q of G.mobs)if(q.pack===m.pack&&q!==m)q.turn=G.t+.5;return 1;}if((m.turn||0)>G.t||m.cd>.6){const s=m.rank===4?1:(m.cx=m.cx||(R()<.5?1:-1));const a=ang(tg,m)+s*.7;chase(m,tg.x+Math.cos(a)*2.4,tg.y+Math.sin(a)*2.4,dt,m.spd);return 1;}},
 sleeper(m,tg,d){return AI.melee(m,tg,d);},
 summon(m,tg,d,dt){const ad={rocking_cradle:['folded_light',2],seed_talker:['late_echo',3],scarecrow:['soot_gull',3]}[m.id];if(m.id==='scarecrow'&&d>1.8&&d<9){const h=G.hero,look=angD(h.a,ang(h,m))<1.1;if(!look){m.scr=(m.scr||0)+dt;if(m.scr>.6){m.scr=0;const a=ang(m,tg),n=m.rank===4?2:1;for(let i=0;i<n*4;i++)moveBody(G.m,m,Math.cos(a)*.25,Math.sin(a)*.25,.25);}}}
   if(m.cd<=0&&d<9){const n=G.mobs.filter(q=>q.mom===m&&!q.dead).length;m.cd=d<1.9?atkT(m):7;if(d<1.9){melee(m,tg);return 1;}if(n<4&&ad)mAct(m,.9,.6,()=>{for(let i=0;i<ad[1];i++)spawnMob(ad[0],m.lv,m.x+R.range(-1.5,1.5),m.y+R.range(-1.5,1.5),0,{mom:m,noloot:true,xp:.05,mhp0:1,ag:true,dream:m.id==='seed_talker'});for(const q of G.mobs)if(q.mom===m&&q.dream){q.hp=q.mhp=1;}});return 1;}return m.spd<=0||d<5?2:0;},
 blink(m,tg,d,dt){return AI.ranged(m,tg,d,dt);},
 leech(m,tg,d,dt){if(d<2+m.r){m.a=ang(m,tg);m.an='atk';m.af=(m.af+dt)%1;m.lk=(m.lk||0)+dt;if(m.lk>.5){m.lk=0;hurtAlly(tg,mdm(m)*.32,'ash',m,{dot:0,drain:.02*(m.lkM||1),contact:1});m.hp=Math.min(m.mhp,m.hp+m.mhp*.02*(m.lkM||1));}G.link=G.link||[];G.link.push([m,tg]);return d>1.2?0:1;}},
 push(m,tg,d){if(m.cd<=0&&d<3){m.cd=atkT(m)*1.7;const a=ang(m,tg),n=m.rank===4?2:1;m.a=a;for(let i=0;i<n;i++)tele('line',m.x,m.y,{len:3.2,w:1.1,a,T:.8+i*.55,dmg:mdm(m)*1.2,src:m,push:4,melee:1});mAct(m,1,.8,()=>{});return 1;}},
 burrow(m,tg,d,dt){if(m.cd<=0&&d<8&&!m.act){m.cd=atkT(m)*2.2;m.hid=true;spark(m.x,m.y,4,'#8c8a88',8,1.5);const T=.9;m.act={t:0,T,done:true,f:()=>{},end:()=>{const x=tg.x,y=tg.y;tele('circle',x,y,{r:1.5,T:.65,dmg:mdm(m)*1.35,src:m,keep:1,on:()=>{if(m.dead)return;const p=walkable(G.m,x,y)&&!inSafe(x,y)?{x,y}:null;if(p){m.x=x;m.y=y;}m.hid=false;if(m.rank===4&&m.id==='ash_eel')zone({from:'e',k:'ember0',x:m.x,y:m.y,r:1.4,T:5,dmg:mdm(m)*.25,ty:'fire',src:m});}});m.act={t:0,T:.7,done:true,f:()=>{},end:()=>{m.hid=false;}};}};return 1;}if(d<m.rng+m.r+.2&&m.cd<=.8&&m.cd>.6){melee(m,tg,{k:.8});m.cd+=.6;return 1;}},
 aura(m,tg,d,dt){m.au=(m.au||0)+dt;if(m.au>.5){m.au=0;for(const a of G.allies)if(!a.dead&&dist(a,m)<m.rng){hurtAlly(a,mdm(m)*.22,'ash',m,{dot:1});if(a.kind==='hero'){if(m.id==='yellow_smoke'){m.stay=(m.stay||0)+.5;if(m.stay>=3)heroSt('slow',1);}if(m.id==='sweet_fog')G.hero.nomp=.7;}}else if(a.kind==='hero')m.stay=0;}if(d<1)return 2;},
 martyr(m,tg,d,dt){if(m.mt){if(m.mt.dead){m.mt=null;}else{if(dist(m,m.mt)<.9){const q=m.mt;q.hp=Math.min(q.mhp,q.hp+q.mhp*(q.boss?.02:.5));text(q.x,q.y,'내가 갈게요','#ff8a6a',1);m.noloot=true;m.xp=0;sleepMob(m,'e');return 1;}chase(m,m.mt.x,m.mt.y,dt,m.spd*1.3);return 1;}}if(d<m.rng+m.r+.2&&m.cd<=0){melee(m,tg);return 1;}},
 reflect(m,tg,d,dt){m.rfT=(m.rfT||0)+dt;if(m.rfT>2.2){m.rfT=0;m.refl=1;}return AI.ranged(m,tg,d,dt);},
 beam(m,tg,d){if(m.cd<=0&&d<9&&los(G.m,m.x,m.y,tg.x,tg.y)){m.cd=atkT(m)*2;const a=ang(m,tg);m.a=a;const n=m.rank===4?2:1;for(let i=0;i<n;i++)tele('line',m.x,m.y,{len:9,w:.32,a:a+i*.35,T:1,dmg:mdm(m)*1.35,ty:'fire',src:m,beam:1,on:z=>{G.fx.push({k:'beamline',x:z.x,y:z.y,a:z.a,len:9,c:'#d3ecf0',t:0,T:.25});snd('zap');}});mAct(m,1.15,.9,()=>{});return 1;}if(d<6)return 2;}};
const nearLight=(x,y)=>{const L=G.fires||[];for(const f of L)if(hyp(f.x-x,f.y-y)<3.4)return f;return null;};
function lobAt(m,x,y,r,T,ty){const d=hyp(x-m.x,y-m.y),t=.45+d*.05;G.fx.push({k:'lob',x:m.x,y:m.y,x2:x,y2:y,t:0,T:t,c:ty==='fire'?'#ff9a48':'#a59c92',s:3});tele('circle',x,y,{r,T:t,dmg:mdm(m),ty,src:m,keep:1,on:()=>zone({from:'e',k:'ember0',x,y,r,T,dmg:mdm(m)*.22,ty,src:m})});}
/* 정예의 능력 */
function elTick(m,dt,tg,d){const E=m.el;m.eT=m.eT||{};const cd=(k,t)=>{if((m.eT[k]||0)<=G.t){m.eT[k]=G.t+t;return true;}return false;};
  if(E.includes('footprint')&&(m.ftD=(m.ftD||0)+dt)>.7){m.ftD=0;zone({from:'e',k:'ash0',x:m.x,y:m.y,r:.7,T:3,dmg:MD(m.lv)*.3*(m.dk||1),ty:'ash',src:m});}
  if(m.rank===3&&!E.includes('footprint'))return;
  if(E.includes('ash_quilted')&&cd('q',12)){m.quilt=m.mhp*.2;m.quT=4;}if(m.quT>0&&(m.quT-=dt)<=0)m.quilt=0;
  if(m.rank<2)return;if(E.includes('open_palm')&&d<6.5&&d>2&&cd('p',9)){tele('circle',m.x,m.y,{r:6,T:.7,dmg:0,src:m,fx:0,c:'#d8b0a0',on:()=>{const h=G.hero;if(!m.dead&&dist(h,m)<6&&!P.F.noknock){const a=ang(h,m);for(let i=0;i<8;i++)moveBody(G.m,h,Math.cos(a)*.25,Math.sin(a)*.25);h.path=null;}}});}
  if(E.includes('ash_wall')&&d<8&&cd('w',10)){const h=G.hero,b=R()*TAU;const w={hp:MH(m.lv),t:3.5,cells:[],x:h.x,y:h.y};for(let i=0;i<7;i++){const a=b+i/7*4.4,x=Math.floor(h.x+Math.cos(a)*2),y=Math.floor(h.y+Math.sin(a)*2),c=y*G.m.w+x;if(walkT(G.m,x,y)){G.m.block[c]=2;w.cells.push(c);}}w.foe=1;G.walls=G.walls||[];G.walls.push(w);}}
/* 한 마리의 한순간 */
function updMob(m,dt){for(const k in m.st)if(m.st[k]>0)m.st[k]-=dt;if(m.flash>0)m.flash-=dt;for(const k of ['aura','big','refl','tauntT','vulnT','shell'])if(m[k]>0)m[k]-=dt;if(m.vulnT<=0){m.vuln=0;m.vulnT=0;}
  if(m.dn>0&&((m.dnT=(m.dnT||0)+dt)>.12)){m.dnT=0;flushDmg(m);}
  if(m.st.burn>0||m.st.rot>0){m.dtk=(m.dtk||0)+dt;if(m.dtk>.5){m.dtk=0;if(m.st.burn>0)hurtMob(m,m.burnD*.5,'fire',{dot:1,q:1,src:'h'});if(!m.dead&&m.st.rot>0)hurtMob(m,m.rotD*.5,'ash',{dot:1,q:1,src:'h'});if(m.dead)return;}}
  if(m.spawnT>0){m.spawnT-=dt;return;}if(m.boss){updBoss(m,dt);return;}
  if(m.st.stun>0||m.st.sleep>0){m.an='idle';m.af=0;if(m.act&&m.act.k!=='dash')m.act=null;if(m.st.stun>0)m.act=null;return;}
  if(m.zz){const h=G.hero;m.an='idle';m.af=0;const fire=nearLight(m.x,m.y);if(!fire&&dist(m,h)<3&&(h.an==='walk'&&!G.inp.slow||h.act)){m.zz=false;m.woke=true;text(m.x,m.y,'!','#ffe27a');aggro(m);}return;}
  const slow=(m.st.chill>0?.7:1)*(m.st.slow>0?1-m.slowV/100:1)*(m.st.root>0?.04:1),h=G.hero;
  if(m.act){const A=m.act;A.t+=dt;if(A.k==='dash'){const ox=m.x,oy=m.y;moveBody(G.m,m,Math.cos(A.a)*A.v*dt*slow,Math.sin(A.a)*A.v*dt*slow,.25);m.an='walk';m.af=(m.af+dt*3)%1;const hit=hyp(m.x-ox,m.y-oy)<A.v*dt*.3*slow;for(const a of G.allies)if(!a.dead&&!A.hits.has(a)&&dist(a,m)<m.r+.55){A.hits.add(a);hurtAlly(a,A.dm,'phys',m,{contact:1});}if(A.t>=A.T||hit){m.act=null;if(A.end)A.end(hit);}return;}
    m.af=CL(A.t/A.T,0,.99);if(!A.done&&A.t>=A.T*A.hit){A.done=true;A.f();if(m.dead)return;}if(A.t>=A.T){m.act=null;if(A.end)A.end();}return;}
  if(m.fear>0){m.fear-=dt;const a=ang(h,m);step(m,Math.cos(a),Math.sin(a),dt,m.spd*1.2);return;}
  if(m.runner){updRunner(m,dt);return;}
  const tg=pickTg(m);if(!tg){m.ag=false;}const d=tg?dist(m,tg):99;m.cd-=dt*slow;
  const see=m.ag?16:7*(m.hid?1.2:1)*(G.sightMul||1);if(!tg||d>see){if(m.ag&&d>16){m.ag=false;m.goHome=true;}const hd=dist(m,m.home);if(m.spd>0&&(m.goHome||hd>5)){if(hd>1){chase(m,m.home.x,m.home.y,dt,m.spd*1.1*slow);if(m.goHome)m.hp=Math.min(m.mhp,m.hp+m.mhp*.1*dt);}else m.goHome=false;}
      else if(m.spd>0){m.wT=(m.wT||R.range(0,3))-dt;if(m.wT<=0){m.wT=R.range(2,5);const a=R()*TAU;m.wx=m.home.x+Math.cos(a)*2.5;m.wy=m.home.y+Math.sin(a)*2.5;}if(m.wx!=null&&hyp(m.wx-m.x,m.wy-m.y)>.4&&m.wT>1.2){m.a=Math.atan2(m.wy-m.y,m.wx-m.x);if(!step(m,Math.cos(m.a),Math.sin(m.a),dt,m.spd*.35))m.wx=null;}else{m.an='idle';m.af=(m.af+dt*.5)%1;}}else{m.an='idle';m.af=(m.af+dt*.5)%1;}
      if(m.ai==='stealth'&&!m.ag&&!m.hid&&!tg)m.hid=true;return;}
  if(!m.ag){if(d<4||los(G.m,m.x,m.y,tg.x,tg.y))aggro(m);else return;}
  if(m.el)elTick(m,dt,tg,d);m.tg=tg;const r=AI[m.ai]?AI[m.ai](m,tg,d,dt):0;if(r===1)return;
  if(r===2||d<m.rng*.7+m.r){m.a=ang(m,tg);m.an='idle';m.af=(m.af+dt*.6)%1;}else if(m.spd>0){chase(m,tg.x,tg.y,dt,m.spd*slow*(m.big>0?1.1:1));}
  /* 서로 밀어내기 */
  for(const q of G.near||[]){if(q===m||q.dead||q.hid)continue;const dx=m.x-q.x,dy=m.y-q.y,s=m.r+q.r;if(Math.abs(dx)>s||Math.abs(dy)>s)continue;const e=hyp(dx,dy)||.01;if(e<s*.9)moveBody(G.m,m,dx/e*dt*1.6,dy/e*dt*1.6,.25);}}
function updMobs(dt){const h=G.hero;G.near=G.mobs.filter(m=>!m.dead&&Math.abs(m.x-h.x)<14&&Math.abs(m.y-h.y)<14);G.link=[];for(const m of G.mobs){if(m.dead){m.deadT+=dt;continue;}const d=Math.abs(m.x-h.x)+Math.abs(m.y-h.y);if(d>34&&!m.boss)continue;updMob(m,dt);}G.mobs=G.mobs.filter(m=>!(m.dead&&m.deadT>1.4)&&!m.gone);}
/* 재운 뒤에 생기는 일 */
function mobSpecialDeath(m){if(m.onLit&&!m.onLit.dead&&!m.onLit.calm){hurtMob(m.onLit,m.onLit.mhp*.08/Math.max(.25,1-m.onLit.res.phys/100),'phys',{src:'m'});}
  const id=m.id,x=m.x,y=m.y,q=m.noSpl;if(id==='coral_husk')for(let i=0;i<6;i++)eShot(m,i/6*TAU,5,{k:'shard',ty:'phys',life:.7,dmg:m.dmg*.5});
  if(id==='flare_mite'||id==='cough_lump'){G.fx.push({k:'boom',x,y,r:1.6,c:'#ff9a48',t:0,T:.3});for(const z of nearMobs(x,y,1.9))if(z!==m)later(.18,()=>{if(!z.dead)hurtMob(z,MH(z.lv)*(m.rank===4?1.6:.8),'phys',{src:'h',chain:1});});fieldChain(m);if(m.rank===4&&id==='cough_lump')for(let i=0;i<4;i++)spawnMob('flare_mite',m.lv,x+R.range(-1,1),y+R.range(-1,1),0,{ag:true,noloot:true});}
  if(id==='walking_jar'){zone({from:'e',k:'ash0',gas:1,x,y,r:1.8,T:3,dmg:0,slow:1});if(m.rank===4&&!q)later(.8,()=>{spawnMob(id,m.lv,x,y,0,{noSpl:1,ag:true,name:'다시 붙은 항아리'});});}
  if(id==='clay_hound'&&!q&&m.rank===0)for(let i=0;i<2;i++){const b=spawnMob('clay_hound',m.lv,x+R.range(-.6,.6),y+R.range(-.6,.6),0,{noSpl:1,sc:.7,ag:true,noloot:true,xp:.2,name:'흙덩이'});if(b){b.hp=b.mhp=b.mhp*.25;b.dmg*=.6;}}
  {for(const z of nearMobs(x,y,4))if(z.id==='bone_gnawer'&&!z.fed&&z!==m){z.fed=1;z.sc=1.3;z.mhp*=1.5;z.hp=z.mhp;z.dmg*=1.3;break;}}}
/* 회복·강화 기술을 쓰면 사윔 짐승이 달려든다 */
function onGive(){for(const m of G.mobs)if(!m.dead&&m.id==='sawim_beast'&&dist(m,G.hero)<9){m.cd=0;aggro(m);m.sc=Math.min(1.5,m.sc+.08);m.dmg*=1.04;}bossCue('give');}
