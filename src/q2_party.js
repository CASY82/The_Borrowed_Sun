/* ===== 2탄 M1 · 동료(용병) 파티 — 자동 사냥 · 건넴 · 빛 단계 · 명령 · 꺼짐/일으키기 (기획서 v1.5 7-3 · 7-4 · 7-6) =====
   프로토타입: 발판 그래프 대신 "가로 추적 + 벽·높이 점프 + 아래 발판 내려가기 + 막히면 새벽 곁 순간이동" 간이 이동.
   몹 표적은 위협도(aggro)로 고르고, 동료를 노릴 때는 몹 갱신 동안 P 좌표를 그 동료로 바꿔 1탄 몹 AI를 그대로 쓴다. */
const G2C={giveCost:0.20,giveMin:12,giveRange:260,giveGap:0.35,recvPct:0.30,recvCd:6,decay:12,hold:0.45,holdTick:0.5,holdCost:0.04,reviveT:2,
  huntR:480,nearR:160,huntDY:170,shareMax:2,retarget:0.4,teleFar:420,teleFarT:5,stuckT:3,fadeGive:15,fadeHold:4,fadeRegen:5,mateSpd:104};
const STAGE_MULT=[1,1.25,1.5,1.8];
/* 동료 정의. art = 그림 자리(LOOK 도트 · q1_look) */
const MATES={
  miru:{name:'미루',role:'support',hp:100,atk:55,range:110,cd:0.95,art:'miru',col:'#ffcf8a',
    skill:{name:'회복 구슬',cd:8},say:{skill:'새벽.',call:'새벽!',low:'물약이 떨어졌어'}},
  tesa:{name:'테사',role:'debuff',hp:90,atk:65,range:150,cd:0.8,art:'tesa',col:'#9fd4ff',
    skill:{name:'이름 읽기',cd:10},say:{skill:'세 개 남았어.',call:'새벽, 일어나.',low:'물약이 떨어졌어'}}};
let mates=[],G2_HIT=null,g2fx=[];
/* 파티 받는 피해 배율 — 새벽 패시브(매듭 묶기)가 덮어쓴다 */
function g2PartyDR(){return 1;}
function g2On(){return !!(S&&S.g2&&S.g2.proto);}
function mkMate(id){return {id,d:MATES[id],x:P.x,y:P.y,w:P.w,h:P.h,vx:0,vy:0,face:1,onGround:false,hp:-1,hpMax:1,stage:0,decayT:0,skillCd:2,atkCd:0.5,
  tgt:null,retT:0,down:false,inv:0,hold:null,farT:0,stuckT:0,bestD:1e9,dropT:0,jumpT:0,bub:null,bubT:0,revive:0,taunt:0,potCd:0,anim:0};}
function mateCalc(m){m.hpMax=Math.round((80+S.lv*30)*m.d.hp/100*(m.hpMul||1));if(m.hp<0)m.hp=m.hpMax;m.hp=Math.min(m.hp,m.hpMax);}
function partyMates(){return mates;}
function selMate(){return mates[S.g2.sel]||null;}
function mateSay(m,t,dur){m.bub=t;m.bubT=dur||1.8;}
function g2Banner(t){S.g2.banner={t,life:1.4};}
/* 피해 기준(8-2): 같은 레벨 1탄 캐릭터의 맨 공격 = 100 — 같은 레벨 일반 몹(K 1.0)을 다섯 대에 잡는 값. 새벽의 AP·장비와 묶지 않는다 */
function refDmg(){const L=S.lv;return (40+3.4*L*L)/5+10;}
/* 동료 기술 피해 비율 상향 (2026-12-11 사용자 요청) — 기본 공격(G2_MATE_BASIC)만 빼고 동료 고유 기술·트리 기술·새벽이 동료 힘을 빌리는 기술 모두 */
const G2_MATE_SKUP=1.5;let G2_MATE_BASIC=false;
function mateDmg(m,mult,e){let v=refDmg()*m.d.atk/100*STAGE_MULT[m.stage]*mult*rnd(0.9,1.1);if(!G2_MATE_BASIC)v*=G2_MATE_SKUP;if(e&&e.g2read>S.time)v*=1.3;if(S.g2.rallyT>0)v=0;return Math.max(1,Math.round(v));}
function hitMobBy(e,dmg,src,kb){if(!e||e.gone||dmg<=0)return;dmg=Elements.damage(e,dmg,src);e.hp-=dmg;e.flash=0.1;e.hpShow=4;e.g2dmg=e.g2dmg||{};e.g2dmg[src.id]=(e.g2dmg[src.id]||0)+dmg;
  dmgs.push({x:e.x+e.w/2,y:e.y-6,v:dmg,life:1,vy:-30,kind:'deal',stack:(e.dmgStack=(e.dmgStack||0)+1)});
  if(!e.g2boss){e.stun=Math.max(e.stun||0,0.15);e.vx=kb||0;}burst(e.x+e.w/2,e.y+e.h/2,src.d?src.d.col:'#e6f2ff',5,70);
  Elements.proc(e,src,dmg);if(e.hp<=0)defeatEnemy(e);}
/* ---------- 몹 위협도 (7-4): 도발 > 최근 피해 > 거리, 새벽 ×0.5 ---------- */
function g2Threat(e,who){const t=who==='dawn'?P:who;if(who!=='dawn'&&who.down)return -1;const dist=Math.hypot(t.x-e.x,t.y-e.y);if(dist>360)return 0;
  let v=((e.g2dmg&&e.g2dmg[who==='dawn'?'dawn':who.id])||0)*2+300/(dist+30);if(who!=='dawn'&&who.taunt>S.time)v+=1000;return who==='dawn'?v*0.35:v;}
function g2PickAggro(e){let best='dawn',bv=g2Threat(e,'dawn');for(const m of mates){const v=g2Threat(e,m);if(v>bv){bv=v;best=m;}}return best;}
{const _um=updateMob;updateMob=function(e,dt){if(!g2On())return _um(e,dt);
  if(e.g2dmg)for(const k in e.g2dmg)e.g2dmg[k]*=Math.pow(0.8,dt);
  e.g2rt=(e.g2rt||0)-dt;if(e.g2rt<=0){e.g2rt=0.5;e.g2tgt=g2PickAggro(e);}
  const m=e.g2tgt;if(!m||m==='dawn'||m.down)return _um(e,dt);
  const sx=P.x,sy=P.y,si=P.inv,sd=P.dashT;P.x=m.x;P.y=m.y;P.inv=m.inv;P.dashT=0;G2_HIT=m;
  try{_um(e,dt);}finally{P.x=sx;P.y=sy;P.inv=si;P.dashT=sd;G2_HIT=null;}
  if(!e.gone&&overlap(P,e))hurtPlayer(e.d.atk,e.x+e.w/2);};}
{const _hp=hurtPlayer;hurtPlayer=function(d,fx,un,ev){if(G2_HIT){hurtMate(G2_HIT,d,fx);return;}if(g2On()&&S.g2.fade>=100&&Math.random()<0.5)return;return _hp(d,fx,un,ev);};}
/* 쓰러질 피해를 버티는가 — q5가 동료 세트 효과로 채운다 */
let g2MateHold=()=>false;
function hurtMate(m,d,fx){if(m.down||m.inv>0)return;let dmg=Math.max(1,Math.round(d*rnd(0.9,1.1)*g2PartyDR()));if(S.g2.rallyT>0)dmg=Math.max(1,Math.round(dmg*0.7));
  if(m.shield&&m.shield.t>0&&m.shield.amt>0){const a=Math.min(m.shield.amt,dmg);m.shield.amt-=a;dmg-=a;floats.push({x:m.x+5,y:m.y-10,t:'막음 '+a,life:0.7,col:'#ffe7a8'});if(dmg<=0){m.inv=0.3;return;}}
  dmg=Elements.incoming(m,dmg);m.hp-=dmg;m.inv=0.9;m.vx=(m.x+m.w/2<fx?-1:1)*120;m.vy=-150;m.onGround=false;S.g2.combatT=5;
  dmgs.push({x:m.x+m.w/2,y:m.y-4,v:dmg,life:1,vy:-30,kind:'hurt'});
  if(m.hp<=0&&!g2MateHold(m)){m.hp=0;m.down=true;m.stage=0;m.tgt=null;m.hold=null;m.revive=0;m.downT=0;burst(m.x+m.w/2,m.y+m.h/2,'#8a8f9a',18,60);g2Banner(m.d.name+' 꺼짐 · 앞에서 '+KT.repay+' 길게 · 멀면 동료 창('+KT.g2Mates+')');}}
/* 새벽이 때린 몹: 손짓 표시 + 새벽 피해 기록 (피해 배율은 q3_dawn) */
{const _hm=hitMob;hitMob=function(e,mult,kb,tag){if(!g2On())return _hm(e,mult,kb,tag);const h0=e.hp;_hm(e,mult,kb,tag);
  if(!e.gone||e.hp<h0){e.g2mark=S.time+2;e.g2dmg=e.g2dmg||{};e.g2dmg.dawn=(e.g2dmg.dawn||0)+Math.max(0,h0-e.hp);S.g2.combatT=5;}};}
/* ---------- 표적 고르기 (7-4 자동 표적 · 표적 나눔) ---------- */
function g2Radius(){return S.g2.nearMode?G2C.nearR:G2C.huntR;}
function pickTarget(m){const R=g2Radius(),L=live().filter(e=>!e.g2noTarget&&Math.abs(e.x-P.x)<R&&Math.abs(e.y-P.y)<G2C.huntDY||e.g2tgt==='dawn'&&Math.abs(e.x-P.x)<R+160);
  if(!L.length)return null;const F=S.g2.focus&&S.g2.focus.until>S.time&&!S.g2.focus.e.gone?S.g2.focus.e:null;if(F&&L.includes(F))return F;
  const share=e=>mates.filter(o=>o!==m&&o.tgt===e).length;const okShare=e=>e.g2boss||e.elite||share(e)<G2C.shareMax;
  const dawnLow=C.seon.hp<C.seon.st.hpMax*0.3||S.g2.fade>=70;
  const dd=e=>Math.abs(e.x+e.w/2-m.x-m.w/2)+Math.abs(e.y-m.y)*1.5;
  const tiers=[e=>e.g2tgt==='dawn'&&(dawnLow||Math.abs(e.x-P.x)<140),e=>e.g2mark>S.time,m.d.role==='debuff'?e=>e.g2boss||e.elite:null,m.d.role==='support'?e=>Math.abs(e.x-P.x)<120:null,()=>true].filter(Boolean);
  for(const t of tiers){const c=L.filter(e=>t(e)&&okShare(e)).sort((a,b)=>dd(a)-dd(b));if(c.length)return c[0];}return L.sort((a,b)=>dd(a)-dd(b))[0];}
/* ---------- 이동 ---------- */
function mateLadder(m,goalY){const fr=Math.floor((m.y+m.h-2)/TS),mc=Math.floor((m.x+m.w/2)/TS);let best=null,bd=1e9;
  for(let dc=-14;dc<=14;dc++){const c=mc+dc,t=tileAt(c,fr),t2=tileAt(c,fr-2);if((t==='|'||t==='H')&&(t2==='|'||t2==='H')&&Math.abs(dc)<bd){bd=Math.abs(dc);best=c;}}return best;}
function mateMove(m,goalX,goalY,dt,spdMul){
  if(m.climb){m.vx=0;m.vy=0;m.onGround=false;const lx=m.climb.c*TS+8-m.w/2;m.x+=(lx-m.x)*Math.min(1,dt*12);m.y-=96*dt;m.anim+=dt;
    const r=Math.floor((m.y+m.h-1)/TS),t=tileAt(m.climb.c,r);m.climb.t+=dt;
    if(!(t==='|'||t==='H')||goalY!=null&&m.y+m.h<=goalY+2||m.climb.t>6){m.climb=null;m.vy=-180;m.jumpT=0.6;}return;}
  if(goalY!=null&&m.onGround&&goalY<m.y+m.h-70&&m.inv<=0.3){const lc=mateLadder(m,goalY);if(lc!=null){const lx=lc*TS+8;if(Math.abs(lx-(m.x+m.w/2))<5){m.climb={c:lc,t:0};return;}goalX=lx;}}
  const dx=goalX-(m.x+m.w/2);const spd=G2C.mateSpd*(spdMul||1);
  if(m.inv>0.3){/* 넉백 중 */}else if(Math.abs(dx)>6){m.vx=Math.sign(dx)*spd;m.face=Math.sign(dx);}else m.vx*=0.5;
  m.jumpT-=dt;m.dropT-=dt;
  if(m.onGround&&m.jumpT<=0){const up=goalY!=null&&goalY<m.y+m.h-34;const dn=goalY!=null&&goalY>m.y+m.h+30;
    if(m.hitWall||up&&Math.abs(dx)<140){m.vy=-360;m.jumpT=0.7;m.onGround=false;}else if(dn&&Math.abs(dx)<200){m.dropT=0.3;m.jumpT=0.5;}}
  m.vy=Math.min(m.vy+1000*dt,440);moveX(m,m.vx*dt);moveY(m,m.vy*dt,m.dropT>0);
  if(m.y>M.rows*TS)mateTele(m);}
function mateTele(m){m.x=P.x-P.face*18;m.y=P.y;m.vx=m.vy=0;m.farT=0;m.stuckT=0;m.bestD=1e9;burst(m.x+m.w/2,m.y+m.h/2,m.d.col,16,80);}
/* ---------- 고유 기술 ---------- */
function mateSkill(m,forced){if(m.down||m.stage<2||m.skillCd>0)return false;const d=m.d;
  if(d.role==='support'){const all=[{who:'dawn',hp:C.seon.hp,mx:C.seon.st.hpMax}].concat(mates.filter(o=>!o.down).map(o=>({who:o,hp:o.hp,mx:o.hpMax})));
    const low=all.sort((a,b)=>a.hp/a.mx-b.hp/b.mx)[0];if(!forced&&!(low.hp/low.mx<0.5)&&m.decayT>2)return false;
    for(const a of all){const amt=Math.round(a.mx*(a===low?0.28:0.1));if(a.who==='dawn'){C.seon.hp=Math.min(C.seon.st.hpMax,C.seon.hp+amt);g2fx.push({k:'orb',x0:m.x,y0:m.y,to:'dawn',t:0.5,T:0.5,col:d.col});}
      else{a.who.hp=Math.min(a.who.hpMax,a.who.hp+amt);g2fx.push({k:'orb',x0:m.x,y0:m.y,to:a.who,t:0.5,T:0.5,col:d.col});}}
  }else{const e=m.tgt&&!m.tgt.gone?m.tgt:null;if(!e)return false;if(!forced&&!(e.g2boss||e.elite||e.hp>=e.hpMax*0.5)&&m.decayT>2)return false;
    e.g2read=S.time+6;for(let i=0;i<3;i++)later(0.12*i,()=>{if(!e.gone)SkillElements.scope({type:'multi'},()=>hitMobBy(e,mateDmg(m,0.6,e),m,0));});g2fx.push({k:'read',e,t:1.2,T:1.2});}
  m.stage--;m.decayT=G2C.decay;m.skillCd=d.skill.cd;mateSay(m,d.say.skill);S.g2.stats.skills++;return true;}
/* ---------- 동료 한 명 갱신 ---------- */
let g2MatePot=()=>1;/* 물약 회복 배율 — q5 */
function updateMate(m,dt){m.inv=Math.max(0,m.inv-dt);m.bubT-=dt;m.skillCd-=dt;m.atkCd-=dt;m.potCd-=dt;m.anim+=dt;
  if(m.down){m.vy=Math.min(m.vy+1000*dt,440);moveY(m,m.vy*dt);m.vx=0;m.downT+=dt;
    if(S.g2.combatT<=0&&m.downT>10){if(Math.abs(m.x-P.x)>300||Math.abs(m.y-P.y)>120)mateTele(m);mateRise(m,0.3);}return;}
  if(m.stage>0){m.decayT-=dt;if(m.decayT<2&&m.stage>=2&&m.skillCd<=0&&mateSkill(m,true)){}else if(m.decayT<=0){m.stage--;m.decayT=m.stage>0?G2C.decay:0;if(m.stage>=0)floats.push({x:m.x+5,y:m.y-14,t:'빛 −1',life:0.8,col:'#c8b89a'});}}
  /* 물약 (기준 35%) — 새벽 가방을 같이 쓴다 */
  if(m.hp<m.hpMax*0.35&&m.potCd<=0&&S.g2.potWindow<6){const id=['hp1','hp2','hp3'].find(k=>S.inv.use[k]>0);m.potCd=8;
    if(id){S.inv.use[id]--;if(S.inv.use[id]<=0)delete S.inv.use[id];const it=ITEMS[id];m.hp=Math.min(m.hpMax,m.hp+((it&&it.heal&&it.heal.hp)||50)*g2MatePot(m));S.g2.potWindow++;floats.push({x:m.x+5,y:m.y-14,t:'물약',life:0.8,col:'#ffb0b0'});}
    else if(!m.saidLow){m.saidLow=1;mateSay(m,m.d.say.low);}}
  /* 미루: 쓰러진 동료 스스로 일으키기 */
  if(m.d.role==='support'&&(S.g2.miruRevCd||0)<=0){const dn=mates.find(o=>o.down);if(dn){mateMove(m,dn.x+dn.w/2,dn.y+dn.h,dt);/* 8초 안에 몸에 못 닿으면 포기하고 20초 뒤 다시 — 닿지 않는 몸에 묶여 서 있지 않게 */if(Math.abs(dn.x-m.x)>=26){m.revGo=(m.revGo||0)+dt;if(m.revGo>8){m.revGo=0;S.g2.miruRevCd=20;}}else{m.revGo=0;dn.revive+=dt;if(dn.revive>=6){mateRise(dn,0.3);S.g2.miruRevCd=60;mateSay(m,dn.d.name+'.');}}return;}}
  m.retT-=dt;if(m.retT<=0){m.retT=G2C.retarget;const nt=pickTarget(m);if(nt!==m.tgt){m.tgt=nt;m.bestD=1e9;m.stuckT=0;}}
  if(m.tgt&&m.tgt.gone)m.tgt=null;
  const dawnX=P.x+P.w/2,distDawn=Math.abs(m.x-P.x)+Math.abs(m.y-P.y)*0.5;
  if(distDawn>G2C.teleFar&&!m.hold){m.farT+=dt;if(m.farT>G2C.teleFarT)mateTele(m);}else m.farT=0;/* T 대기 중인 동료는 멀어져도 새벽 곁으로 끌려오지 않는다 */
  const slot=mates.indexOf(m);
  if(m.hold){mateMove(m,m.hold.x,null,dt);}
  else if(S.g2.rallyT>0||!m.tgt){const off=m.d.role==='support'?-P.face*(46+slot*12):-P.face*(90+slot*30);mateMove(m,dawnX+off,P.y+P.h,dt,S.g2.rallyT>0?1.3:1);}
  else{const e=m.tgt,ex=e.x+e.w/2,side=Math.sign(m.x+m.w/2-ex)||-P.face,want=m.d.range>60?m.d.range*0.75:12;
    mateMove(m,ex+side*want,e.y+e.h,dt);
    const dxe=Math.abs(ex-(m.x+m.w/2)),dye=Math.abs((e.y+e.h)-(m.y+m.h));
    if(dxe<m.bestD-4){m.bestD=dxe;m.stuckT=0;}else{m.stuckT+=dt;if(m.stuckT>G2C.stuckT){m.tgt=null;m.retT=0.6;m.stuckT=0;if(distDawn>200)mateTele(m);}}
    if(dxe<=m.d.range+e.w/2&&dye<46){m.face=Math.sign(ex-(m.x+m.w/2))||m.face;
      if(m.stage>=2&&m.skillCd<=0)mateSkill(m,false);
      if(m.atkCd<=0&&S.g2.rallyT<=0){m.atkCd=m.d.cd*(m.stage>=3?0.85:1);m.atkAnim=0.2;
        g2fx.push({k:'shot',x0:m.x+m.w/2,y0:m.y+8,e,t:0.18,T:0.18,col:m.d.col});G2_MATE_BASIC=true;let dmg;try{dmg=mateDmg(m,1,e);}finally{G2_MATE_BASIC=false;}later(0.15,()=>{if(!e.gone)hitMobBy(e,dmg,m,Math.sign(ex-m.x)*40);});}}}
  m.atkAnim=Math.max(0,(m.atkAnim||0)-dt);}
function mateRise(m,pct){m.down=false;m.hp=Math.max(1,Math.round(m.hpMax*pct));m.revive=0;m.inv=1.2;m.stage=0;burst(m.x+m.w/2,m.y+m.h/2,'#fff2c8',22,90);mateSay(m,'…돌아왔어.');}
/* ---------- 새벽의 지휘: 건넴(R) · 받기(D) · 고르기(Q, 3~5) · 명령(W F G T) ---------- */
function g2GiveShort(o){o=o||{};const m=o.target||selMate();if(!m)return false;if(m.down){toast(m.d.name+'이(가) 꺼져 있다 · 앞에서 '+KT.repay+' 길게',2);return;}
  if(S.g2.giveCd>0&&!o.free)return false;if(S.g2.fade>=100){toast('엷어져서 건넬 수 없다',1.6);return false;}
  if(Math.abs(m.x-P.x)+Math.abs(m.y-P.y)*0.6>(o.range||G2C.giveRange)){if(!o.quiet)toast(m.d.name+'이(가) 너무 멀다',1.4);return false;}
  if(m.stage>=3){if(!o.quiet)toast(m.d.name+' 빛 3단 · 가득',1.2);else m.decayT=G2C.decay;return false;}
  const ch=C.seon,mx=Lmx(ch),cost=Math.max(G2C.giveMin,mx*G2C.giveCost)*(o.costMul!=null?o.costMul:1)*g2GiveCostMul();
  if(cost<=0){}else
  if(ch.L>=mx*0.25&&ch.L>=cost)ch.L-=cost;else{S.g2.fade=Math.min(100,S.g2.fade+G2C.fadeGive);floats.push({x:P.x+5,y:P.y-14,t:'제 빛 · 엷음 +'+G2C.fadeGive,life:1,col:'#e8c070'});}
  m.stage++;m.decayT=G2C.decay;S.g2.giveCd=G2C.giveGap;S.g2.lastGive=S.time;S.g2.stats.gives++;
  g2fx.push({k:'beam',to:m,t:0.3,T:0.3});floats.push({x:m.x+5,y:m.y-20,t:'빛 '+m.stage+'단',life:1,col:'#ffe08a'});
  if(S.g2.fade>=100)g2FadeIn();return true;}
function g2GiveCostMul(){return 1;}
/* R 길게: 꺼진 동료가 없으면 다른 대상(고임 막 · 갇힌 사람 …)에게 — q4가 G2_HOLD에 더한다 */
const G2_HOLD=[];
function g2HoldNear(){return G2_HOLD.some(h=>h.near());}
function g2HoldTick(){const m=mates.find(o=>o.down&&Math.abs(o.x-P.x)<72&&Math.abs(o.y-P.y)<40);if(!m){for(const h of G2_HOLD)if(h.near()){h.tick();if(S.g2.fade>=100)g2FadeIn();return true;}return false;}
  const ch=C.seon,mx=Lmx(ch),c=mx*G2C.holdCost;if(ch.L>=c)ch.L-=c;else S.g2.fade=Math.min(100,S.g2.fade+G2C.fadeHold);
  m.revive+=G2C.holdTick;S.g2.lastGive=S.time;g2fx.push({k:'beam',to:m,t:0.3,T:0.3});
  if(m.revive>=G2C.reviveT){mateRise(m,0.4);floats.push({x:P.x+5,y:P.y-18,t:'"'+m.d.name+'."',life:1.4,col:'#fff2c8'});}
  if(S.g2.fade>=100)g2FadeIn();return true;}
function g2Receive(){if(S.g2.recvCd>0){toast('받기 대기 '+S.g2.recvCd.toFixed(1)+'초',1.2);return;}if(S.g2.fade>=100){toast('엷어져서 받을 수 없다',1.4);return;}
  if(S.g2.knots<=0){toast('풀 매듭이 없다 · 싸움을 쉬면 다시 묶인다',1.8);return;}
  const ch=C.seon,mx=Lmx(ch);if(ch.L>=mx-0.5){toast('광이 가득 찼다',1.2);return;}
  S.g2.knots--;S.g2.recvCd=G2C.recvCd;ch.L=Math.min(mx,ch.L+mx*G2C.recvPct);burst(P.x+5,P.y+6,'#fff2c8',16,70);floats.push({x:P.x+5,y:P.y-8,t:'매듭 풀기 · 광 +'+Math.round(mx*G2C.recvPct),life:1,col:'#ffe08a'});}
function g2FadeIn(){if(S.g2.fadeOn)return;S.g2.fadeOn=true;for(const m of mates)if(m.stage>0)m.stage--;g2Banner('새벽이 엷어졌다');
  const miru=mates.find(m=>m.id==='miru'&&!m.down);if(miru&&!S.g2.called){S.g2.called=1;later(0.6,()=>{mateSay(miru,miru.d.say.call,2.2);S.g2.fade=40;C.seon.hp=Math.min(C.seon.st.hpMax,C.seon.hp+C.seon.st.hpMax*0.3);S.g2.fadeOn=false;g2Banner('미루가 이름을 불렀다');});}}
function g2SelectNext(){if(!mates.length)return;S.g2.sel=(S.g2.sel+1)%mates.length;g2Banner('고르기 · '+selMate().d.name);}
function g2CmdFocus(){const L=live().filter(e=>Math.abs(e.x-P.x)<g2Radius());if(!L.length){toast('집중할 적이 없다',1.2);return;}
  const mk=L.filter(e=>e.g2mark>S.time);const pool=mk.length?mk:L.filter(e=>Math.sign(e.x-P.x)===P.face||Math.abs(e.x-P.x)<30);const e=(pool.length?pool:L).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];
  S.g2.focus={e,until:S.time+6};for(const m of mates){m.tgt=e;m.retT=0.4;}e.g2mark=S.time+6;g2Banner('집중 → '+(e.d.name||'적'));S.g2.stats.cmds++;}
function g2CmdRally(long){if(long){S.g2.nearMode=!S.g2.nearMode;g2Banner(S.g2.nearMode?'곁에 있어':'곁에 있어 해제');}else{S.g2.rallyT=4;for(const m of mates)m.tgt=null;g2Banner('모여');}S.g2.stats.cmds++;}
function g2CmdHold(){const m=selMate();if(!m||m.down)return;m.hold=m.hold?null:{x:m.x+m.w/2};g2Banner(m.d.name+(m.hold?' 대기':' 대기 해제'));S.g2.stats.cmds++;}
function g2CmdOrder(){const m=selMate();if(!m||m.down)return;if(m.stage<2){toast(m.d.name+' · 빛 2단부터 고유 기술',1.4);return;}if(m.skillCd>0){toast(m.d.skill.name+' 대기 '+m.skillCd.toFixed(1)+'초',1.2);return;}
  if(!m.tgt&&m.d.role!=='support')m.tgt=pickTarget(m);if(mateSkill(m,true))g2Banner(m.d.name+' · 지금 써');S.g2.stats.cmds++;}
/* ---------- 파티 틱 ---------- */
function g2PartyTick(dt){const G=S.g2;G.giveCd=Math.max(0,G.giveCd-dt);G.recvCd=Math.max(0,G.recvCd-dt);G.rallyT=Math.max(0,G.rallyT-dt);G.combatT=Math.max(0,G.combatT-dt);G.miruRevCd=Math.max(0,(G.miruRevCd||0)-dt);
  G.potWin=(G.potWin||0)+dt;if(G.potWin>60){G.potWin=0;G.potWindow=0;}
  if(G.banner){G.banner.life-=dt;if(G.banner.life<=0)G.banner=null;}
  /* 엷음 회복 · 매듭 보충 */
  if(S.time-(G.lastGive||-9)>2&&C.seon.L>=Lmx(C.seon)*0.5&&G.fade>0){G.fade=Math.max(0,G.fade-G2C.fadeRegen*dt);if(G.fade<100)G.fadeOn=false;}
  G.knotT=(G.knotT||0)+dt;const knotEvery=G.combatT>0?(mates.some(m=>m.id==='miru'&&!m.down)?20:1e9):10;if(G.knots<G.knotMax&&G.knotT>=knotEvery){G.knotT=0;G.knots++;}if(G.knots>=G.knotMax)G.knotT=0;
  if(live().some(e=>e.g2tgt&&e.g2tgt!=='dawn'&&Math.abs(e.x-P.x)<300))G.combatT=Math.max(G.combatT,1);
  for(const m of mates){mateCalc(m);updateMate(m,dt);}
  for(const f of g2fx)f.t-=dt;g2fx=g2fx.filter(f=>f.t>0);
  G.stats.t+=dt;}
/* ---------- 그리기 (월드 캔버스) ---------- */
function drawMates(cam){for(const m of mates){const X=m.x+m.w/2-cam.x,Y=m.y+m.h-cam.y+1;
    const F2=GameArt.has(m.d.art)?null:frames(m.d.art),moving=Math.abs(m.vx)>8&&!m.down;let img=F2&&(F2[moving?'run'+(Math.floor(S.time*8)%6):'idle'+(Math.floor(S.time*3)%4)]||F2.idle0);
    g.save();g.translate(Math.round(X),Math.round(Y));if(m.down){g.globalAlpha=0.45;g.rotate(m.face>0?-1.3:1.3);}else if(m.inv>0&&Math.floor(S.time*20)%2)g.globalAlpha=0.6;
    if(m.face<0)g.scale(-1,1);const sc=0.86;if(GameArt.has(m.d.art))GameArt.draw(g,m.d.art,0,0,moving?'run':'idle',S.time,1,(GameArt.heights[m.d.art]||40)*sc);else if(img)g.drawImage(img,-CGX*sc,-CGY*sc,CW*sc,CH*sc);g.restore();
    if(m.down)continue;
    /* 빛 단계 작은 해 */
    for(let i=0;i<m.stage;i++){const sx=Math.round(X-(m.stage-1)*4+i*8),sy=Math.round(Y-40);g.fillStyle='#ffd25a';g.fillRect(sx-2,sy-2,5,5);g.fillStyle='#fff6d0';g.fillRect(sx-1,sy-1,2,2);}
    if(m.stage>0){const k=m.decayT/G2C.decay;g.fillStyle='rgba(255,210,90,0.7)';g.fillRect(Math.round(X-10),Math.round(Y-34),Math.round(20*k),1);}
    if(mates[S.g2.sel]===m){g.strokeStyle='rgba(255,230,150,0.95)';g.lineWidth=1;g.beginPath();g.ellipse(Math.round(X),Math.round(Y-46),6,2,0,0,Math.PI*2);g.stroke();}
    if(m.hold){g.fillStyle='#9fc8ff';g.fillRect(Math.round(X-1),Math.round(Y-52),3,3);}}
  for(const f of g2fx){const a=f.t/f.T;
    if(f.k==='beam'){const tx=f.to.x+f.to.w/2-cam.x,ty=f.to.y+8-cam.y,sx=P.x+P.w/2-cam.x,sy=P.y+8-cam.y;g.strokeStyle='rgba(255,226,140,'+a+')';g.lineWidth=2;g.beginPath();g.moveTo(sx,sy);g.lineTo(tx,ty);g.stroke();}
    else if(f.k==='shot'&&f.e){const p=1-a,tx=f.e.x+f.e.w/2,ty=f.e.y+f.e.h/2,x=f.x0+(tx-f.x0)*p-cam.x,y=f.y0+(ty-f.y0)*p-cam.y;g.fillStyle=f.col;g.fillRect(Math.round(x)-1,Math.round(y)-1,3,3);}
    else if(f.k==='orb'){const t=f.to==='dawn'?P:f.to,p=1-a,x=f.x0+(t.x-f.x0)*p-cam.x+5,y=f.y0+(t.y-f.y0)*p-cam.y+6-Math.sin(p*Math.PI)*14;g.fillStyle='rgba(255,220,150,0.95)';g.fillRect(Math.round(x)-2,Math.round(y)-2,5,5);}
    else if(f.k==='read'&&!f.e.gone){g.fillStyle='rgba(160,210,255,'+a+')';g.font='bold 9px '+F;g.textAlign='center';g.fillText('3 · 2 · 1',Math.round(f.e.x+f.e.w/2-cam.x),Math.round(f.e.y-14-cam.y));g.textAlign='left';}}
  for(const e of enemies){if(e.gone)continue;const X=Math.round(e.x+e.w/2-cam.x),Y=Math.round(e.y-cam.y);
    if(S.g2.focus&&S.g2.focus.e===e&&S.g2.focus.until>S.time||e.g2mark>S.time){g.strokeStyle=S.g2.focus&&S.g2.focus.e===e?'rgba(255,120,80,0.95)':'rgba(255,230,150,0.8)';g.lineWidth=1;g.strokeRect(X-4,Y-10,8,6);}
    if(e.g2read>S.time){g.fillStyle='rgba(160,210,255,0.9)';g.fillRect(X-1,Y-16,3,3);}}}
{const _dw=drawWorldThings;drawWorldThings=function(cam){_dw(cam);if(g2On())drawMates(cam);};}
