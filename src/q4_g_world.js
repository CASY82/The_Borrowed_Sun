/* ===== 2탄 M2 · 세계 — 몹 · 고임 막 · 장 흐름 · 편성 · 저장 (기획서 v1.5 5-0 · 7-4 · 7-8 · 7-9 · 12-4) =====
   장은 1탄 장 엔진(chapter · beat)을 그대로 쓰고 g2Chapter로 등록한다. 장마다 g2party(편성)와 pov(시점)를 둔다. */
const G2_CH=[];/* 이야기 순서 — g2Chapter가 채운다 */
const G2_TGT={g1c1:3,g1c2:5,g1c3:7,g1c4:9,g1c5:12,g1c6:14,g1c7:16,g1c8:18,g1c9:20,g1c10:23,g1c11:24,g1c12:26};
function g2Chapter(def){def.g2=true;G2_CH.push(def.id);chapter(def);}
const g2b=(ch,b)=>bDone(ch,b);
/* ---------- 몹 (7-9 공식: HP=(40+3.4·Lv²)·K, 공격=5+4.75·Lv, 경험치=10+0.85·Lv²) ---------- */
function g2Mob(id,o){const lv=o.lv,K=o.K||1;defMob(id,Object.assign({lv,hp:Math.round((40+3.4*lv*lv)*K),atk:Math.round(5+4.75*lv),xp:Math.round(10+0.85*lv*lv),coin:[Math.round(7*lv),Math.round(10.5*lv)]},o));}
g2Mob('g_moth',{name:'꼬임나방',lv:2,vk:'g_moth',bw:20,bh:14,s:1,spd:64,fly:true,drops:[['hp1',0.06]]});
g2Mob('g_moth4',{name:'꼬임나방',lv:4,vk:'g_moth',bw:20,bh:14,s:1.1,spd:70,fly:true,drops:[['hp1',0.07],['mp1',0.04]]});
g2Mob('g_moth7',{name:'호박 꼬임나방',lv:7,vk:'g_moth_e',bw:20,bh:14,s:1.15,spd:74,fly:true,drops:[['hp1',0.08],['mp1',0.05]]});
g2Mob('g_drop',{name:'고임 방울',lv:5,vk:'g_drop',s:0.9,spd:24,mak:30,drops:[['hp1',0.08]]});
g2Mob('g_drop8',{name:'고임 방울',lv:8,vk:'g_drop',s:1,spd:26,mak:40,drops:[['hp1',0.09],['mp1',0.05]]});
g2Mob('g_store',{name:'창고 고임',lv:10,K:1.5,vk:'g_store',s:1.4,spd:20,mak:240,elite:true,drops:[['hp2',0.5]]});
defMob('g_heart',{name:'창고 심장',lv:12,hp:11120,atk:80,xp:1500,coin:[800,1000],vk:'g_heart2',s:2.1,spd:30,charge:190,summon:'g_drop',mak:300,drops:[['hp2',1]]});
{const _mk=mkMob;mkMob=function(kind,c,r,sp){const e=_mk(kind,c,r,sp);const d=MOBS[kind];if(d&&d.mak){e.mak=e.makMax=d.mak;}if(d&&d.elite)e.elite=true;return e;};}
/* ---------- 고임 막 (7-8): 건네지 않은 공격은 튕긴다. 빛 단계 동료의 공격 · 새벽의 길게 건네기 · 새벽의 빛 스킬만 막을 깎는다(맨손 기본 공격은 튕긴다) ---------- */
function g2MakHit(e,amt,src){if(!(e.mak>0)||e.gone)return;e.mak=Math.max(0,e.mak-amt);e.makT=S.time;e.hpShow=4;
  if(S.time-(e.makFt||0)>0.25){e.makFt=S.time;floats.push({x:e.x+e.w/2,y:e.y-10,t:'막 −'+Math.round(amt),life:0.7,col:'#ffc860'});}
  if(e.mak<=0){burst(e.x+e.w/2,e.y+e.h/2,'#ffe0a0',22,90);floats.push({x:e.x+e.w/2,y:e.y-18,t:'막이 풀렸다',life:1.2,col:'#fff2c8'});}}
function g2Bounce(e){if(S.time-(e.bnT||0)>0.6){e.bnT=S.time;floats.push({x:e.x+e.w/2,y:e.y-8,t:'튕김',life:0.6,col:'#c8b89a'});}}
{const _hb=hitMobBy;hitMobBy=function(e,dmg,src,kb){if(e&&e.mak>0){if(src&&src.stage>=1)g2MakHit(e,(e.gb?1:6)*src.stage,src);else g2Bounce(e);if(src&&src.id){e.g2dmg=e.g2dmg||{};e.g2dmg[src.id]=(e.g2dmg[src.id]||0)+dmg*0.3;}return;}return _hb(e,dmg,src,kb);};}
{const _hm=hitMob;hitMob=function(e,mult,kb,tag){if(g2On()&&e&&e.mak>0){const sk=!tag&&SkillElements.current();if(sk&&sk.owner===C.seon)g2MakHit(e,e.gb?1:8,'dawn');else g2Bounce(e);e.g2mark=S.time+2;return;}return _hm(e,mult,kb,tag);};}
G2_HOLD.push({near:()=>!!g2MakNear(),tick:()=>{const e=g2MakNear();const ch=C.seon,c=Lmx(ch)*G2C.holdCost*g2GiveCostMul();if(ch.L>=c)ch.L-=c;else S.g2.fade=Math.min(100,S.g2.fade+G2C.fadeHold);
  g2MakHit(e,(e.gb?3:10)+g2Rank('noon')*0.3,'dawn');S.g2.lastGive=S.time;g2fx.push({k:'beam',to:e,t:0.3,T:0.3});}});
function g2MakNear(){let b=null,bd=110;for(const e of live())if(e.mak>0){const d=Math.hypot(e.x+e.w/2-P.x-P.w/2,e.y+e.h/2-P.y-P.h/2);if(d<bd){bd=d;b=e;}}return b;}
/* 몹 행동: 나방은 빛 단계 높은 동료에게 꼬이고(맞으면 10% 빛 −1), 방울은 달라붙어 빛을 먹는다 */
let G2_ATK=null;
{const _pa=g2PickAggro;g2PickAggro=function(e){if(e.kind&&e.kind.startsWith('g_moth')){const L=mates.filter(m=>!m.down&&m.stage>0&&Math.abs(m.x-e.x)<320);if(L.length)return L.sort((a,b)=>b.stage-a.stage)[0];}return _pa(e);};}
{const _um=updateMob;updateMob=function(e,dt){if(!g2On())return _um(e,dt);if(e.gb)e.g2boss=true;G2_ATK=e;try{_um(e,dt);}finally{G2_ATK=null;}
  if(e.gone||!e.kind)return;if(e.mak>0&&e.makMax&&S.time-(e.makT||0)>10&&!e.gb)e.mak=Math.min(e.makMax,e.mak+e.makMax*0.05*dt);
  if(e.kind.startsWith('g_drop')||e.kind==='g_store'){if(overlap(P,e)){C.seon.L=Math.max(0,C.seon.L-Lmx(C.seon)*0.01*dt);}
    for(const m of mates)if(!m.down&&overlap(m,e)){m.stick=(m.stick||0)+dt;if(m.stick>=8){m.stick=0;if(m.stage>0){m.stage--;floats.push({x:m.x+5,y:m.y-14,t:'고임 · 빛 −1',life:0.8,col:'#e0a050'});}}}}};}
{const _hm=hurtMate;hurtMate=function(m,d,fx){const st=m.stage;_hm(m,d,fx);if(G2_ATK&&G2_ATK.kind&&G2_ATK.kind.startsWith('g_moth')&&!m.down&&st>0&&m.stage===st&&Math.random()<0.1){m.stage--;floats.push({x:m.x+5,y:m.y-14,t:'나방 · 빛 −1',life:0.8,col:'#c8b8e0'});}};}
/* 창고 고임: 터지면 방울 둘로 나뉜다 */
{const _hv=harvest;harvest=function(e,full){const was=e.gone;_hv(e,full);if(!g2On()||was)return;
  if(e.kind==='g_store')for(const dc of [-2,2]){const c=Math.max(2,Math.min(M.cols-3,Math.round((e.x+e.w/2)/TS)+dc)),r=Math.floor((e.y+e.h)/TS)-1;const o=mkMob('g_drop',c,r,null);o.temp=true;o.hpShow=3;enemies.push(o);}};}
/* ---------- 장 목표 레벨 (5-0 표) — 1탄 장들과 섞이지 않게 2탄 장은 따로 센다 ---------- */
{const _t=chTarget;chTarget=function(ch){if(ch&&ch.g2)return G2_TGT[ch.id]||S.lv;return _t(ch);};}
{const _b=chBase;chBase=function(ch){if(!ch||!ch.g2)return _b(ch);const i=G2_CH.indexOf(ch.id),t=chTarget(ch),t0=i>0?(G2_TGT[G2_CH[i-1]]||1):1;let x=0;for(let l=t0;l<t;l++)x+=needXP(l);return Math.max(x,needXP(t)*0.5);};}
/* 1탄 장 관문(각성·이야기 조우)은 2탄 장에 걸지 않는다 */
{const _br=beatReady;beatReady=function(ch,b){if(ch&&ch.g2){const st=chs(ch.id);if(st.b[b.id])return false;if(b.free)return true;const prev=ch.beats[b.i-1];return !prev||!!st.b[prev.id];}return _br(ch,b);};}
function g2NextCh(id){const i=G2_CH.indexOf(id);return i>=0&&i+1<G2_CH.length?G2_CH[i+1]:null;}
function g2ChDef(id){return CHAPTERS.find(c=>c.id===id);}
function g2ResumeMap(ch){
  const st=chs(ch.id);
  if(!st.started||st.done)return ch.maps[0];
  const next=ch.beats.find(b=>!st.b[b.id]&&beatReady(ch,b));
  return ch.maps.find(m=>m.id===next?.when?.map)||ch.maps[0];
}
function g2GoChapter(id){const ch=g2ChDef(id);if(!ch)return;const md=g2ResumeMap(ch);S.g2.lastCh=id;loadMap(md.id,null);if(md.start){P.x=md.start.c*TS+3;P.y=(md.start.r+1)*TS-P.h;}save();}
{const _fc=finishChapter;finishChapter=function(ch){_fc(ch);if(!ch.g2||!S.chEnd)return;const nx=g2NextCh(ch.id);
  if(ch.g2after)try{ch.g2after();}catch(e){console.error(e);}
  if(nx){const n=g2ChDef(nx);S.chEnd.btn=n.num+' 「'+n.title+'」 (Enter)';S.chEnd.next=()=>g2GoChapter(nx);}
  else{S.chEnd.btn='계속 (Enter)';S.chEnd.info+=' · 다음 장은 다음 업데이트에서 이어진다';S.chEnd.next=null;}save();};}
/* 퀘스트 창 「메인 이야기」 · 안내 화살: 1탄 서장~3부 대신 2탄 장(G2_CH)을 따른다 */
function g2MainCh(){return G2_CH.find(c=>!chDone(c))||null;}
{const _ms=mainStory;mainStory=function(){if(!g2On())return _ms();const id=g2MainCh();if(!id)return {t:'「건넨 해」 · 지금까지의 이야기 완결',lines:['열린 장을 모두 마쳤다. 다음 장은 다음 업데이트에서 이어진다.']};
  const ch=g2ChDef(id),st=chs(id);
  if(!st.started){const info=g2PrepInfo(id);
    if(info)return {t:ch.num+' · '+ch.title,lines:['현재 목표: '+info.action,'「'+info.q.name+'」 · '+info.field.name,
      (info.active&&!info.report?'완료 후 의뢰인에게 보고':info.task)+' · 필요 Lv '+g2GateLv(id),'지도 → 다음 장 준비']};
    const lines=g2GateOk(id)?['지도 → 지금 장으로']:['현재 목표: Lv '+g2GateLv(id)+' 달성 (현재 '+S.lv+')','지도 → 다음 장 준비 → 추천 사냥터로'];
    return {t:ch.num+' · '+ch.title,lines};}
  const b=ch.beats.find(b=>!st.b[b.id]&&beatReady(ch,b))||ch.beats.find(b=>!st.b[b.id]);
  return {t:ch.num+' · '+ch.title,lines:['현재 목표: '+(b?.when?.talk?(NPCNAME[b.when.talk]||b.when.talk)+' 대화':b?.hint||b?.when?.at?.label||'대화를 이어 가자'),b&&b.when&&b.when.map&&MAPS[b.when.map]?'장소: '+MAPS[b.when.map].name:'']};};}
{const _mt=mainTarget;mainTarget=function(){if(!g2On())return _mt();const id=g2MainCh();if(!id)return null;const ch=g2ChDef(id),st=chs(id);
  if(!st.started){const info=g2PrepInfo(id);
    if(info){const n=info.active&&!info.report?info.field.spawns.find(s=>MOBS[s.mob]?.xp>0):info.npc;
      return {maps:[info.field.id],label:info.action,pt:()=>n?tileP(n.c,n.r):null};}
    const md=ch.maps[0];return {maps:[md.id],label:ch.short+' 「'+ch.title+'」',pt:()=>md.start?tileP(md.start.c,md.start.r):null};}
  const b=ch.beats.find(b=>!st.b[b.id]&&beatReady(ch,b))||ch.beats.find(b=>!st.b[b.id]),w=b&&b.when;
  if(!w||!w.map||!MAPS[w.map])return {maps:[S.map],label:(b&&b.hint)||'이야기를 이어 가자',pt:()=>null};
  const lab=(w.at&&w.at.label)||MAPS[w.map].name;
  if(w.talk){const n=(MAPS[w.map].npcs||[]).find(n=>n.id===w.talk);if(n)return {maps:[w.map],label:(NPCNAME[w.talk]||w.talk)+' 대화',pt:()=>tileP(n.c,n.r)};}
  return {maps:[w.map],label:lab,pt:()=>w.at?tileP(w.at.c,w.at.r):w.x?{x:(w.x[0]+Math.min(w.x[1],MAPS[w.map].cols-3))/2*TS,y:P.y}:null};};}
/* ---------- 편성 · 시점 ---------- */
const G2_MSTORE={};
function g2SyncParty(list){const keep={};for(const m of mates)G2_MSTORE[m.id]=m;
  mates=list.filter(id=>MATES[id]).map(id=>{let m=G2_MSTORE[id];if(!m){m=mkMate(id);mateCalc(m);m.hp=m.hpMax;G2_MSTORE[id]=m;}return m;});
  S.g2.sel=Math.min(S.g2.sel||0,Math.max(0,mates.length-1));}
function g2WantParty(){const ch=chOf(M.id);if(ch&&ch.g2&&ch.g2party&&!chDone(ch.id)){const p=ch.g2party;return typeof p==='function'?p(chs(ch.id)):p;}return S.g2.party||['miru'];}
function g2WantPov(){const ch=chOf(M.id);return ch&&ch.g2&&ch.pov&&!chDone(ch.id)?ch.pov:'dawn';}
function g2ApplyPov(){const pv=g2WantPov();if(S.g2.pov===pv)return;S.g2.pov=pv;C.seon.name=pv==='dawn'?'새벽':(NPCNAME[pv]||pv);}
{const _lm=loadMap;loadMap=function(id,from){if(!(typeof g2On==='function'&&g2On()))return _lm(id,from);_lm(id,from);g2ApplyPov();g2SyncParty(g2WantParty());
  for(const m of mates){m.x=P.x-14*(mates.indexOf(m)+1)*P.face;m.y=P.y;m.vx=m.vy=0;m.tgt=null;m.hold=null;m.climb=null;m.shield=null;if(m.down)mateRise(m,0.3);}
  if(MAPS[id]&&MAPS[id].safe)S.g2.home=id;S.g2.mapNow=id;};}
/* 장 안에서 편성이 바뀌면(합류) 바로 반영 */
function g2PartyRefresh(){const want=g2WantParty().join(','),now=mates.map(m=>m.id).join(',');if(want!==now){g2SyncParty(g2WantParty());for(const m of mates)if(m.x==null||Math.abs(m.x-P.x)>600)mateTele(m);}g2ApplyPov();}
{const _pt=g2PartyTick;g2PartyTick=function(dt){g2PartyRefresh();if(S.g2.pov&&S.g2.pov!=='dawn'){S.g2.fade=0;}_pt(dt);};}
/* ---------- AI 성향 프리셋 (7-4): 균형 · 공격적 · 방어적 ---------- */
const G2_AI={balanced:'균형',aggr:'공격적',def:'방어적'};
function g2Ai(m){return (S.g2.ai&&S.g2.ai[m.id])||'balanced';}
{const _pk=pickTarget;pickTarget=function(m){const a=g2Ai(m),R=G2C.huntR;G2C.huntR=a==='aggr'?R*1.3:a==='def'?R*0.55:R;try{const t=_pk(m);if(t&&a==='def'&&Math.abs(t.x-P.x)>190&&t.g2tgt!=='dawn')return null;return t;}finally{G2C.huntR=R;}};}
{const _ms=mateSkill;mateSkill=function(m,forced){return _ms(m,forced||(g2Ai(m)==='aggr'&&m.stage>=2));};}
function g2AiMenu(after){const L=mates.map(m=>({label:m.d.name+' · '+G2_AI[g2Ai(m)]+' → 바꾸기',fn:()=>{const ks=Object.keys(G2_AI),k=ks[(ks.indexOf(g2Ai(m))+1)%ks.length];S.g2.ai=S.g2.ai||{};S.g2.ai[m.id]=k;toast(m.d.name+' · '+G2_AI[k],1.6);save();g2AiMenu(after);}}));
  L.push({label:'그만두기',fn:()=>{if(after)after();}});talk('','동료 성향',['공격적: 넓게 사냥하고 고유 기술을 바로 쓴다 · 균형: 기본 · 방어적: 새벽 곁에서만 싸운다.'],L);}
/* ---------- 새로 시작 · 이어하기 · 저장 ---------- */
{const _in=g2InitState;g2InitState=function(o){_in(o);o=o||{};Object.assign(S.g2,{party:o.party&&o.party.slots||['miru'],knotMax:o.knotMax||1,ai:o.ai||{},pov:'dawn',home:o.home||null,lastCh:o.lastCh||null,againT:0});
  S.g2.knots=Math.min(S.g2.knots,S.g2.knotMax);};}
ITEMS.g2_glove0={name:'등대 견습 장갑',type:'equip',slot:'weapon',who:'seon',icon:'pouch',stats:{atk:10},starter:true,price:0,desc:'미루가 줄여 준 낡은 장갑. 손등에 빛이 모인다'};
function g2NewGame(){reset();for(const k in G2_MSTORE)delete G2_MSTORE[k];mates=[];g2InitState();S.lv=1;S.xp=0;S.coins=80;S.inv.use={hp1:8,mp1:4};S.state='play';
  const c=C.seon;c.sk={palm:1};c.keys=G2_KEYS0();c.spFree=0;c.eq={weapon:'g2_glove0'};c.name='새벽';S.skSel='palm';S.skTab='atk';
  for(const id in C)calc(C[id]);c.hp=c.st.hpMax;c.L=Lmx(c);g2GoChapter(G2_CH[0]);}
function g2Serialize(){const c=C.seon;const roster={};for(const m of mates)G2_MSTORE[m.id]=m;for(const id in G2_MSTORE){const m=G2_MSTORE[id];roster[id]={hp:m.hp};}
  const map=MAPS[S.map]?S.map:null;
  return {map,lv:S.lv,xp:S.xp,coins:S.coins,inv:S.inv,knots:S.g2.knots,knotMax:S.g2.knotMax,lastCh:S.g2.lastCh,home:S.g2.home,ai:S.g2.ai,ch:S.ch,
    dawn:{spVersion:c.spVersion,statVersion:c.statVersion,ap:c.ap,apFree:c.apFree,spFree:c.spFree,sk:c.sk,keys:c.keys,eq:c.eq,hp:c.hp,L:c.L},
    party:{cap:Math.max(1,(S.g2.party||[]).length),slots:S.g2.party,sel:S.g2.sel,roster},proto:{stats:S.g2.stats}};}
function g2Continue(o){reset();for(const k in G2_MSTORE)delete G2_MSTORE[k];mates=[];g2InitState(o);Object.assign(S,{lv:o.lv||1,xp:o.xp||0,coins:o.coins||0,inv:o.inv||S.inv});if(o.ch)S.ch=o.ch;
  if(o.dawn)Object.assign(C.seon,o.dawn);repairSkillTree(C.seon);C.seon.buf={};C.seon.name='새벽';for(const id in C)calc(C[id]);C.seon.hp=Math.max(1,Math.min(C.seon.hp||C.seon.st.hpMax,C.seon.st.hpMax));
  const P0=o.party||{};for(const id in P0.roster||{}){if(!MATES[id])continue;const m=mkMate(id);mateCalc(m);const r=P0.roster[id];m.hp=r&&r.hp>0?Math.min(r.hp,m.hpMax):m.hpMax;G2_MSTORE[id]=m;}
  S.g2.sel=P0.sel||0;if(o.proto&&o.proto.stats)Object.assign(S.g2.stats,o.proto.stats);S.state='play';
  for(const k in S.ch||{}){S.ch[k].running=null;S.ch[k].bossOn=null;}
  let map=o.map&&MAPS[o.map]?o.map:null;if(!map){const ch=g2ChDef(o.lastCh||G2_CH[0]);map=ch?ch.maps[0].id:'g2p_flat';}
  loadMap(map,null);toast('이어서 합니다',1.6);}
respawn=function(){if(!g2On())return;const loss=Math.round(needXP(S.lv)*0.03);S.xp=Math.max(0,S.xp-loss);C.seon.down=false;calc(C.seon);C.seon.hp=C.seon.st.hpMax;S.g2.fade=0;S.g2.fadeOn=false;S.g2.called=0;
  S.state='play';const ch=chOf(S.map);const back=ch&&!chDone(ch.id)?S.map:(S.g2.home&&MAPS[S.g2.home]?S.g2.home:S.map);loadMap(back,null);
  const md=MAPS[back];if(md&&md.start){P.x=md.start.c*TS+3;P.y=(md.start.r+1)*TS-P.h;}P.inv=1.5;toast('다시 일어났다 · EXP -'+loss);save();};
/* 쓰러짐 창: 2탄은 마을로 돌아가지 않는다(장 안이면 그 맵 입구, 아니면 쉬던 곳) — 1탄 「마을로」 문구 대신 */
{const _dd=drawDead;drawDead=function(){if(!g2On())return _dd();u.fillStyle='rgba(10,8,20,0.6)';u.fillRect(0,0,UW,UH);rr(UW/2-200,200,400,120,12,'#fbf5e6','#7a5a2a');txt('새벽의 빛이 잠깐 꺼졌다',UW/2,244,20,'#3a2a10','center','800');
  txt('이 길의 입구나 쉬던 곳에서 다시 일어난다 · 경험치 조금 잃음',UW/2,274,13,'#7a6a50','center','600');if(S.deadT<=0)btn(UW/2-80,284,160,28,'다시 일어나기 (Enter)',respawn);};}
/* ---------- 사냥터 (8-8 G01 · G02) — G01은 1부 2장 갯바위 맵이 그대로 사냥터가 된다 ---------- */
buildMap({id:'g2f_canal',name:'G02 · 잉크골 뒷수로',cols:120,rows:26,theme:'g_inkcanal',bright:0.32,ground:23,
  plats:[[8,22,19],[30,46,19],[56,70,19],[80,96,19],[102,114,19],[16,34,15],[44,60,15],[70,88,15],[94,110,15],[26,40,11],[58,74,11],[86,100,11]],
  climbs:[[12,19,22],[38,15,18],[64,11,14],[90,15,18],[108,19,22]],props:[[6,'lamp'],[50,'rock'],[76,'lamp'],[116,'rock']],
  spawns:[[18,22,'g_drop'],[36,22,'g_moth4'],[52,22,'g_drop'],[66,22,'g_moth4'],[84,22,'g_drop8'],[100,22,'g_moth7'],[14,18,'g_moth4'],[40,18,'g_drop'],[62,18,'g_drop8'],[90,18,'g_moth7'],[22,14,'g_drop8'],[52,14,'g_moth7'],[80,14,'g_drop8'],[104,14,'g_moth7'],[34,10,'g_drop8'],[66,10,'g_moth7'],[94,10,'g_drop8']],
  portals:[{c:2,r:22,to:'g1c3hall',label:'카논 회의장으로'}],start:{c:4,r:22}});
