/* ===== 2탄 M1 · 파티 전투 시험 사냥터 (회색 상자) — 기획서 v1.5 13 M1 =====
   이야기·아트 없이 새벽 + 스스로 사냥하는 동료 둘(미루·테사)로 "알아서 싸우지만 건네면 훨씬 강해진다"를 먼저 본다.
   맵 4개(평지 · 다층 · 세로 · 시험 심장 방), 몹 2종, 보스 1. 2탄 저장 borrowed-sun-geonnen-1 에 레벨·가방·파티를 남긴다. */
const G2_TH='lusen_dusk';
defMob('g2_drop',{name:'호박 방울',lv:1,hp:46,atk:8,xp:10,coin:[2,6],vk:'norm',s:0.9,spd:38,drops:[['hp1',0.08]]});
defMob('g2_leech',{name:'고임 거머리',lv:3,hp:90,atk:12,xp:18,coin:[4,9],vk:'red',s:1,spd:44,drops:[['hp1',0.1]]});
defMob('g2_heart',Object.assign({},MOBS.boss,{id:'g2_heart',name:'시험 · 창고 심장',lv:5,hp:2600,atk:17,xp:520,coin:[120,160],spd:34,drops:[['hp2',1]]}));
const g2Sp=(list,mob,r)=>list.map(c=>[c,r,mob]);
buildMap({id:'g2p_flat',name:'시험 사냥터 1 · 평지',cols:84,rows:20,theme:G2_TH,bright:0.6,ground:17,
  spawns:[...g2Sp([22,30,38,46],'g2_drop',16),...g2Sp([58,66,74],'g2_leech',16)],portals:[{c:80,r:16,to:'g2p_tiers',label:'다층으로'}],start:{c:4,r:16}});
buildMap({id:'g2p_tiers',name:'시험 사냥터 2 · 다층',cols:80,rows:24,theme:G2_TH,bright:0.6,ground:21,
  plats:[[10,30,17],[44,66,17],[20,52,13],[6,22,9],[54,72,9]],
  spawns:[...g2Sp([16,26],'g2_drop',16),...g2Sp([50,60],'g2_leech',16),...g2Sp([28,40,48],'g2_drop',12),...g2Sp([12],'g2_leech',8),...g2Sp([62],'g2_leech',8),...g2Sp([34,58],'g2_drop',20)],
  portals:[{c:2,r:20,to:'g2p_flat',label:'평지로'},{c:77,r:20,to:'g2p_vert',label:'세로로'}],start:{c:5,r:20}});
buildMap({id:'g2p_vert',name:'시험 사냥터 3 · 세로',cols:44,rows:40,theme:G2_TH,bright:0.55,ground:37,
  plats:[[4,20,33],[22,40,29],[4,22,25],[20,40,21],[4,22,17],[18,40,13],[4,20,9]],climbs:[[21,9,36,'|']],
  spawns:[...g2Sp([30],'g2_drop',36),...g2Sp([12],'g2_drop',32),...g2Sp([32],'g2_leech',28),...g2Sp([10],'g2_drop',24),...g2Sp([30],'g2_leech',20),...g2Sp([12],'g2_drop',16),...g2Sp([30],'g2_leech',12)],
  portals:[{c:2,r:36,to:'g2p_tiers',label:'다층으로'},{c:6,r:8,to:'g2p_arena',label:'시험 심장 방'}],start:{c:4,r:36}});
buildMap({id:'g2p_arena',name:'시험 심장 방',cols:60,rows:20,theme:G2_TH,bright:0.45,ground:17,plats:[[8,18,13],[42,52,13]],
  portals:[{c:2,r:16,to:'g2p_flat',label:'평지로 (처음)'}],start:{c:5,r:16}});
const G2_MAPS=['g2p_flat','g2p_tiers','g2p_vert','g2p_arena'];
/* 보스: 6초마다 내려찍기(예고 0.8초, 반경 80px), HP 60% · 30%에 방울 둘 */
function g2HeartTick(e,dt){if(e.kind!=='g2_heart'||e.gone)return;e.g2boss=true;e.hpShow=4;e.slamCd=(e.slamCd==null?4:e.slamCd)-dt;
  if(e.slamT>0){e.slamT-=dt;e.vx=0;if(e.slamT<=0){const cx=e.x+e.w/2,cy=e.y+e.h;S.shake=5;burst(cx,cy-4,'#ffb04a',30,140);
      if(Math.abs(P.x+P.w/2-cx)<80&&Math.abs(P.y+P.h-cy)<30)hurtPlayer(e.d.atk*1.6,cx);for(const m of mates)if(!m.down&&Math.abs(m.x+m.w/2-cx)<80&&Math.abs(m.y+m.h-cy)<30)hurtMate(m,e.d.atk*1.6,cx);}}
  else if(e.slamCd<=0){e.slamCd=6;e.slamT=0.8;g2Banner('심장이 내려찍으려 한다');}
  for(const [k,p] of [['s60',0.6],['s30',0.3]])if(!e[k]&&e.hp<e.hpMax*p){e[k]=1;for(const dc of [-6,6]){const c=Math.max(2,Math.min(M.cols-3,Math.round((e.x+e.w/2)/TS)+dc));const o=mkMob('g2_drop',c,16,null);o.temp=true;o.hpShow=3;enemies.push(o);}g2Banner('방울이 흘러나온다');}}
{const _um=updateMob;updateMob=function(e,dt){if(g2On()&&e.kind==='g2_heart'){g2HeartTick(e,dt);if(e.slamT>0){e.vy=Math.min(e.vy+1000*dt,440);moveY(e,e.vy*dt);return;}}return _um(e,dt);};}
{const _lm=loadMap;loadMap=function(id,from){_lm(id,from);if(!g2On())return;
  for(const m of mates){m.tgt=null;m.hold=null;m.revive=0;if(m.down)mateRise(m,0.3);m.x=P.x-14*(mates.indexOf(m)+1)*P.face;m.y=P.y;m.vx=m.vy=0;m.farT=m.stuckT=0;}
  S.g2.focus=null;S.g2.called=0;
  if(id==='g2p_arena'&&!enemies.some(e=>e.kind==='g2_heart'&&!e.gone)){later(1.2,()=>{if(M.id!=='g2p_arena')return;const b=mkMob('g2_heart',40,16,null);b.g2boss=true;b.face=-1;enemies.push(b);S.g2.bossT0=S.time;g2Banner('시험 · 창고 심장');});}};}
{const _hv=harvest;harvest=function(e,full){const was=e.gone;_hv(e,full);if(!g2On()||was)return;
  if(e.kind==='g2_heart'){const t=Math.round(S.time-(S.g2.bossT0||S.time));S.g2.stats.bossTimes.push(t);for(const o of enemies)if(o.temp&&!o.gone){o.gone=true;o.dis=0.5;}
    later(0.8,()=>talk('','',['창고 심장이 가라앉았다. ('+Math.floor(t/60)+'분 '+(t%60)+'초)','건넴 '+S.g2.stats.gives+'번 · 고유 기술 '+S.g2.stats.skills+'번 · 명령 '+S.g2.stats.cmds+'번.','왼쪽 문으로 처음 평지로 돌아가 다시 해 볼 수 있다.']));saveG2();}};}
/* 새로 시작 · 이어하기 · 저장 */
function g2InitState(o){o=o||{};S.g2={proto:1,sel:0,giveCd:0,recvCd:0,rallyT:0,combatT:0,fade:0,fadeOn:false,knots:o.knots!=null?o.knots:3,knotMax:3,knotT:0,nearMode:false,focus:null,banner:null,
  potWindow:0,stats:{t:0,gives:0,skills:0,cmds:0,bossTimes:[]},called:0};C.seon.name='새벽';P.cur='seon';S.tagUnlocked=false;}
function g2NewGame(){reset();g2InitState();S.lv=1;S.xp=0;S.coins=120;S.inv.use={hp1:10,mp1:5};S.state='play';for(const id in C)calc(C[id]);C.seon.hp=C.seon.st.hpMax;C.seon.L=Lmx(C.seon);
  loadMap('g2p_flat',null);mates=[mkMate('miru'),mkMate('tesa')];for(const m of mates){mateCalc(m);m.hp=m.hpMax;}loadMap('g2p_flat',null);
  talk('','',['「건넨 해」 시험판 · 파티 전투 시험 사냥터. 이야기와 그림은 아직이고, 싸움의 손맛부터 맞춰 본다.',
    '새벽은 약하다(기본 공격 35%). 미루와 테사는 알아서 사냥한다. R로 고른 동료에게 빛을 건네면(광 20%) 빛 단계가 오르고, 2단부터 고유 기술을 스스로 쓴다. 쥔 빛은 12초마다 한 단씩 썩는다.',
    'D 받기(매듭을 풀어 광 +30%) · Q 또는 3·4 동료 고르기 · F 집중 · G 모여(길게: 곁에 있어) · T 대기 · W 지금 써. 쓰러진 동료 앞에서 R을 길게 누르면 일으킨다.']);save();}
function g2Serialize(){const c=C.seon;return {map:G2_MAPS.includes(S.map)?S.map:'g2p_flat',lv:S.lv,xp:S.xp,coins:S.coins,inv:S.inv,knots:S.g2.knots,lastCh:null,
  dawn:{spVersion:c.spVersion,statVersion:c.statVersion,ap:c.ap,apFree:c.apFree,spFree:c.spFree,sk:c.sk,keys:c.keys,eq:c.eq,hp:c.hp,L:c.L},
  party:{cap:2,slots:mates.map(m=>m.id),sel:S.g2.sel,roster:Object.fromEntries(mates.map(m=>[m.id,{hp:m.hp,ai:{preset:'balanced'}}]))},proto:{stats:S.g2.stats}};}
function g2Continue(o){reset();g2InitState(o);Object.assign(S,{lv:o.lv||1,xp:o.xp||0,coins:o.coins||0,inv:o.inv||S.inv});
  if(o.dawn)Object.assign(C.seon,o.dawn);C.seon.buf={};C.seon.name='새벽';for(const id in C)calc(C[id]);C.seon.hp=Math.max(1,Math.min(C.seon.hp||C.seon.st.hpMax,C.seon.st.hpMax));
  S.state='play';const map=G2_MAPS.includes(o.map)?o.map:'g2p_flat';loadMap(map,null);
  const P0=o.party||{};mates=(P0.slots||['miru','tesa']).filter(id=>MATES[id]).map(id=>mkMate(id));for(const m of mates){mateCalc(m);const r=(P0.roster||{})[m.id];m.hp=r&&r.hp>0?Math.min(r.hp,m.hpMax):m.hpMax;}
  S.g2.sel=Math.min(P0.sel||0,mates.length-1);if(o.proto&&o.proto.stats)Object.assign(S.g2.stats,o.proto.stats);loadMap(map,null);toast('이어서 합니다',1.6);}
respawn=function(){if(!g2On())return;const loss=Math.round(needXP(S.lv)*0.03);S.xp=Math.max(0,S.xp-loss);C.seon.down=false;calc(C.seon);C.seon.hp=C.seon.st.hpMax;S.g2.fade=0;S.g2.fadeOn=false;
  S.state='play';loadMap('g2p_flat',null);P.inv=1.5;toast('평지에서 다시 일어났다 · EXP -'+loss);save();};
/* ---------- 파티 HUD (10-4 · 시안 4·5) ---------- */
function drawPartyHUD(){if(!g2On()||S.state==='title')return;const n=mates.length,x=10,w=190,h=40;let y=UH-78-n*(h+4);
  /* 매듭 · 엷음 */
  rr(x,y-50,w,44,6,'rgba(10,14,24,0.78)','#4a5468');txt('매듭',x+8,y-32,11,'#d8c8a0','left','700');
  for(let i=0;i<S.g2.knotMax;i++){const cx=x+45+i*18,cy=y-44;if(!G2Art.icon(u,0,cx,cy,16,i<S.g2.knots?1:.28)){u.fillStyle=i<S.g2.knots?'#ffd27a':'#3a4050';u.beginPath();u.arc(cx+8,cy+8,5,0,Math.PI*2);u.fill();}}
  if(S.g2.recvCd>0)txt('받기 '+S.g2.recvCd.toFixed(1),x+w-8,y-32,10,'#9aa2b8','right','600');
  G2Art.icon(u,1,x+6,y-26,16);txt('엷음',x+25,y-14,11,'#d8c8a0','left','700');rr(x+56,y-22,w-66,9,3,'#262c38');rr(x+56,y-22,(w-66)*S.g2.fade/100,9,3,S.g2.fade>=100?'#f0a040':'#c8a060');
  if(S.g2.nearMode){rr(x+w+6,y-50,76,18,4,'rgba(60,80,110,0.85)');txt('곁에 있어',x+w+44,y-37,11,'#d8e8ff','center','700');}
  mates.forEach((m,i)=>{const yy=y+i*(h+4),sel=i===S.g2.sel;rr(x,yy,w,h,6,m.down?'rgba(40,40,46,0.85)':'rgba(12,18,30,0.82)',sel?'#ffd27a':'#4a5468');
    G2Art.portrait(u,m.id,x+5,yy+5,26,28);txt((i+1)+'',x+34,yy+16,10,'#8d95aa','left','700');txt(m.d.name,x+45,yy+16,13,m.down?'#8a8f9a':m.d.col,'left','800');
    for(let k=0;k<3;k++)G2Art.icon(u,2,x+85+k*13,yy+3,12,k<m.stage?1:.22);
    if(m.stage>0){u.strokeStyle='#ffd25a';u.lineWidth=1.5;u.beginPath();u.arc(x+91+(m.stage-1)*13,yy+9,7,-Math.PI/2,-Math.PI/2+Math.PI*2*m.decayT/G2C.decay);u.stroke();}
    const sk=Math.max(0,m.skillCd);u.fillStyle='#262c38';u.beginPath();u.arc(x+w-16,yy+20,9,0,Math.PI*2);u.fill();if(sk>0){u.fillStyle='rgba(120,130,150,0.9)';u.beginPath();u.moveTo(x+w-16,yy+20);u.arc(x+w-16,yy+20,9,-Math.PI/2,-Math.PI/2+Math.PI*2*sk/m.d.skill.cd);u.closePath();u.fill();}
    txt(m.stage>=2&&sk<=0?'기':'',x+w-16,yy+24,10,'#ffe08a','center','800');
    rr(x+36,yy+25,w-66,8,3,'#262c38');if(!m.down)rr(x+36,yy+25,(w-66)*m.hp/m.hpMax,8,3,m.hp<m.hpMax*0.35?'#e05a4a':'#5ac86a');
    txt(m.down?'꺼짐 · R 길게':(m.hold?'대기':m.tgt?'사냥':'따라감'),x+136,yy+16,10,m.down?'#e0a070':'#9aa2b8','left','600');});
  /* 건넴·받기·집중·모여·대기·지금 써·일으키기: 스킬 아이콘과 분리된 시스템 명령 */
  const commandKeys=['R','D','F','G','T','W','R+'];[2,3,4,5,6,7,8].forEach((cell,i)=>{const xx=x+5+i*26,yy=y+n*(h+4)+5;G2Art.icon(u,cell,xx,yy,20);txt(commandKeys[i],xx+10,yy+31,10,'#d8d8e8','center','700');});
  /* 말풍선 · 명령 띠 */
  const cam=S.cam;for(const m of mates)if(m.bubT>0&&m.bub){const X=(m.x+m.w/2-cam.x)*2,Y=(m.y-cam.y)*2-56;u.font='700 12px '+F;const tw=u.measureText(m.bub).width+14;rr(X-tw/2,Y-16,tw,22,6,'rgba(250,244,228,0.95)','#c8a060');txt(m.bub,X,Y,12,'#3a2a10','center','700');}
  if(S.g2.banner){u.globalAlpha=Math.min(1,S.g2.banner.life*2);rr(UW/2-150,74,300,28,6,'rgba(12,18,30,0.85)','#c8a060');txt(S.g2.banner.t,UW/2,93,14,'#ffe2a6','center','800');u.globalAlpha=1;}}
{const _rh=renderHUD;renderHUD=function(){_rh();try{drawPartyHUD();}catch(e){}};}
