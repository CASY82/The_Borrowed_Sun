/* ====================== 입력 ====================== */
const keys={},pressed={};
const KEYMAP={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',Space:'jump',ShiftLeft:'dash',ShiftRight:'dash',
  KeyZ:'attack',ControlLeft:'attack',KeyA:'sk1',KeyS:'sk2',KeyX:'sk3',KeyC:'sk4',KeyD:'claim',KeyR:'repay',KeyQ:'tag',KeyE:'use',
  Digit1:'pot1',Digit2:'pot2',KeyI:'winInv',KeyU:'winEq',KeyO:'winStat',KeyK:'winSkill',KeyJ:'winQuest',KeyV:'winPet',KeyB:'travelWorld',Enter:'ok',Escape:'esc',KeyP:'pause'};
function press(k){if(!keys[k])pressed[k]=true;keys[k]=true;}
function release(k){keys[k]=false;}
addEventListener('keydown',e=>{const k=KEYMAP[e.code];if(!k)return;e.preventDefault();if(e.repeat)return;press(k);});
addEventListener('keyup',e=>{const k=KEYMAP[e.code];if(!k)return;e.preventDefault();release(k);});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});

/* ====================== 상태 ====================== */
const SAVE_KEY='borrowed-sun-maple-1';
let S,P,C,M,enemies,drops,proj,waves,parts,toasts,floats,dmgs,logs;
function mkChar(id){return {id,name:id==='seon'?'세온':'브란',debtless:id==='seon',limit:id==='seon'?0:40,
  spVersion:3,statVersion:2,statRespec:1,base:{str:4,dex:4,light:0,health:0},ap:{str:0,dex:0,light:0,health:0},apFree:0,spFree:1,sk:id==='seon'?{lamp:1}:{chain:1},keys:{A:id==='seon'?'lamp':'chain',S:null,X:null,C:null},buf:{},
  eq:{weapon:id==='seon'?'hook0':'chain0'},hp:1,L:40,D:0,stack:0,stackT:0,out:0,claimCD:0,cd:{},down:false,st:null};}
function reset(){
  S={state:'title',time:0,cam:{x:0,y:0},shake:0,hs:0,flash:0,bright:0.28,brightT:0.28,H:0,
     lv:1,xp:0,coins:120,inv:{equip:[],use:{hp1:5,mp1:3},etc:{}},torches:{},bossDone:false,lampLit:false,tagUnlocked:false,
     quests:{},talk:null,win:null,winTab:'equip',winSel:null,hits:[],fade:0,fadeTo:null,saveT:0,deadT:0,dawnT:0,shadowUsed:false,
     map:'town',visitedVillages:{town:true},hints:{},killCount:{},lvFx:0,ended:false};
  P={x:0,y:0,w:10,h:22,vx:0,vy:0,onGround:false,face:1,coyote:0,jbuf:0,climb:false,dashT:0,dashCD:0,inv:0,atkT:0,atkDur:0,atkStep:0,atkQ:false,
     atkHit:new Set(),comboT:0,anim:0,hurtT:0,castT:0,wasG:true,tagCD:0,tagBuff:0,chainT:0,chainLen:72,arcT:0,repayCD:0,dropT:0,backCD:0,cur:'seon'};
  C={seon:mkChar('seon'),bran:mkChar('bran')};for(const id in C){calc(C[id]);C[id].hp=C[id].st.hpMax;}
  enemies=[];drops=[];proj=[];waves=[];parts=[];toasts=[];floats=[];dmgs=[];logs=[];
  loadMap('town',null);
}
const A=()=>C[P.cur];
const other=()=>P.cur==='seon'?'bran':'seon';
/* 4·5차 각성 칸은 SP(ch.sk)가 아니라 읽은 책(S.awb)에서 단계를 읽는다 — p9zzzzzo_awaken45 가 채운다 */
let AWB_RANK=null;
const rank=(ch,id)=>(ch.sk&&ch.sk[id])||(AWB_RANK&&AWB_RANK(ch,id))||0;
/* 레벨 곡선: Lv1~52는 예전 그대로(장 보상·세이브 보존), 53~60 이음, 61~250 새 곡선 (기획서 2.2) */
const LV_MAX=250,XP_MIN_PER_LV=12;
const XP_OLD=L=>Math.round(18*Math.pow(L,1.65)+24);
const MOB_XP=L=>Math.round(0.85*L*L);
const XP_NEW=L=>Math.round(720*MOB_XP(L)*XP_MIN_PER_LV*Math.pow(L/52,1.2)/60);
const baseNeedXP=L=>L<=52?XP_OLD(L):L<=60?Math.round(XP_OLD(L)+(XP_NEW(L)-XP_OLD(L))*((L-52)/8)**2):XP_NEW(L);
// Smooth additional growth: +0.05% of the original requirement per level after Lv1.
const needXP=L=>Math.round(baseNeedXP(L)*(1+.0005*Math.max(0,L-1)));
// Requirements deliberately use innate stats, never bonuses from the item being equipped.
function innate(ch,k){return (ch.base[k]||0)+(ch.ap[k]||0);}
function gearRequirements(it){const lv=Math.max(1,it.reqLv||1),n=lv-1;
  if(it.reqStats)return {lv,...it.reqStats};
  const dexHeavy=it.slot==='boots'||it.slot==='ring';
  return {lv,str:4+Math.floor(n*(dexHeavy?.35:.8)),dex:4+Math.floor(n*(dexHeavy?.8:.35))};}
function gearBlocked(ch,it){const r=gearRequirements(it);
  if(it.who&&it.who!=='any'&&it.who!==ch.id)return '전용 캐릭터 조건 미달';
  if(S.lv<r.lv)return '필요 레벨 '+r.lv;
  for(const k of ['str','dex'])if(innate(ch,k)<r[k])return (k==='str'?'힘':'민첩')+' '+r[k]+' 필요 (현재 '+innate(ch,k)+')';return '';}
function migrateStats(ch){if(ch.statVersion===2&&!('int' in ch.ap)&&!('luk' in ch.ap))return false;
  const old=ch.ap||{};ch.apFree=(ch.apFree||0)+(old.int||0)+(old.luk||0);
  ch.base={str:4,dex:4,light:0,health:0};ch.ap={str:old.str||0,dex:old.dex||0,light:old.light||0,health:old.health||0};ch.statVersion=2;ch.statRespec=1;return true;}
function calc(ch){const st={str:innate(ch,'str'),dex:innate(ch,'dex'),light:innate(ch,'light'),health:innate(ch,'health'),atk:0,def:0,hp:0,speed:0};
  const groups=Object.values(ch.eq).some(x=>ITEMS[iid(x)]?.tide)?TideSets.bonuses(ch,st):null;
  for(const sl in ch.eq){const it=ITEMS[iid(ch.eq[sl])];if(!it||!it.stats||gearBlocked(ch,it))continue;if(it.relic){
    (st.relics??=[]).push(it.relic);
    for(const [k,v] of Object.entries(relicMods(ch.eq[sl])))st[k]=(st[k]||0)+v;
  }
  const es=it.tide?TideSets.effective(ch.eq[sl],groups[it.tide.lv]):enStats(ch.eq[sl]);for(const k in es)st[k]=(st[k]||0)+es[k];}
  const seon=ch.id==='seon',R=id=>rank(ch,id);
  st.def+=R('salt')*2+(ch.buf&&ch.buf.guard?ch.buf.guard.def:0);
  st.hpMax=Math.round(((seon?78:100)+st.health*20+st.hp)*(1+(R('salt')*3+R('iron')*4+R('b3_nextyr'))/100));
  const base=st.atk+st.str*2+(S?S.lv:1)*1.2;st.min=Math.max(1,Math.round(base*.85));st.max=Math.max(st.min+1,Math.round(base*1.12));
  st.evasion=clamp(st.dex*.15,0,40);st.crit=Math.min(70,5+R('keen')*1.5+(st.critx||0));
  st.magic=1;st.aw=1;st.Lmax=60+st.light*5+R('s1_wick')*2;st.skdmg=st.skdmg||0;
  st.lightRegen=st.light*.02+(st.lightRegen||0);st.regen=1+R('wick')*.06+R('calm')*.03;if(!seon)ch.limit=100+R('credit')*2+R('b1_book');st.dropMul=1;st.coinMul=1;st.spd=1+(st.speed||0)/100;
  ch.st=st;ch.hp=Math.min(ch.hp,st.hpMax);ch.L=Math.min(ch.L,st.Lmax);return st;}

function toast(t,dur){toasts.push({t,life:dur||2.2});if(toasts.length>4)toasts.shift();}
function logMsg(t,col){logs.push({t,life:5,col:col||'#f4efe2'});if(logs.length>6)logs.shift();}
function hint(id,t){if(S.hints[id])return;S.hints[id]=1;toast(t,3.6);}
function burst(x,y,col,n,sp){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(sp||60)*(0.4+Math.random());parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,life:0.4+Math.random()*0.4,col,g:true});}}

/* ====================== 맵과 물리 ====================== */
function tileAt(c,r){if(c<0||c>=M.cols)return '#';if(r<0||r>=M.rows)return '.';return M.grid[r][c];}
const isClimb=t=>t==='H'||t==='|';
function isSolid(c,r){return tileAt(c,r)==='#';}
function isOneWay(c,r){const t=tileAt(c,r);return t==='='||(isClimb(t)&&!isClimb(tileAt(c,r-1)));}
function moveX(e,dx){e.hitWall=false;if(!dx)return;e.x+=dx;const r0=Math.floor(e.y/TS),r1=Math.floor((e.y+e.h-0.01)/TS);
  if(dx>0){const c=Math.floor((e.x+e.w-0.01)/TS);for(let r=r0;r<=r1;r++)if(isSolid(c,r)){e.x=c*TS-e.w;e.vx=0;e.hitWall=true;break;}}
  else{const c=Math.floor(e.x/TS);for(let r=r0;r<=r1;r++)if(isSolid(c,r)){e.x=(c+1)*TS;e.vx=0;e.hitWall=true;break;}}}
function moveY(e,dy,drop){const pb=e.y+e.h;e.y+=dy;e.onGround=false;const c0=Math.floor(e.x/TS),c1=Math.floor((e.x+e.w-0.01)/TS);
  if(dy>0){const r=Math.floor((e.y+e.h-0.01)/TS);for(let c=c0;c<=c1;c++){if(isSolid(c,r)||(!drop&&isOneWay(c,r)&&pb<=r*TS+0.5)){e.y=r*TS-e.h;e.vy=0;e.onGround=true;break;}}}
  else if(dy<0){const r=Math.floor(e.y/TS);for(let c=c0;c<=c1;c++)if(isSolid(c,r)){e.y=(r+1)*TS;e.vy=0;break;}}}
function overlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
function mkMob(kind,c,r,sp){const d=MOBS[kind];const w=Math.round((d.bw||22)*d.s),h=Math.round((d.bh||15)*d.s);
  return {kind,d,x:c*TS+8-w/2,y:(r+1)*TS-h,w,h,vx:0,vy:0,hp:d.hp,hpMax:d.hp,face:Math.random()<.5?-1:1,state:'walk',t:0,cd:1+Math.random(),flash:0,stun:0,boundT:0,
    onGround:false,gone:false,dis:0,sp,turnT:2+Math.random()*3,hpShow:0,boss:kind==='boss',summoned:false,breath:Math.random()*5};}
function loadMap(id,fromId){M=MAPS[id];S.map=id;enemies=[];drops=[];proj=[];waves=[];tq=[];vfx=[];
  for(const sp of M.spawns){sp.timer=0;enemies.push(mkMob(sp.mob,sp.c,sp.r,sp));}
  if(M.boss&&!S.bossDone)S.bossPending=true;
  let at=M.start||M.portals[0];if(fromId){const p=M.portals.find(q=>q.to===fromId);if(p)at={c:p.c,r:p.r};}
  P.x=at.c*TS+3;P.y=(at.r+1)*TS-P.h;P.vx=P.vy=0;P.climb=false;S.lastSafe={x:P.x,y:P.y};
  S.cam.x=M.cols*TS<W?(M.cols*TS-W)/2:clamp(P.x-W/2,0,M.cols*TS-W);S.cam.y=clamp(P.y-H*0.6,0,M.rows*TS-H);lvKey=-1;
  }
function goMap(id){S.fade=0.001;S.fadeTo=id;}
