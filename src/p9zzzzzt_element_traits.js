/* ===== 원소 특징 (사용자 결정 2026-12-28) =====
   상태(화상 겹·취약·휩쓸림·묶임·독·표식)는 p9l applyEl 이 남기고, 여기서는 「맞는 순간」에 정해지는 것과 화면을 맡는다.
   - 태양: 각성 태양 스킬이 맞을 때마다 태양빛 한 겹(8초, 다섯 겹까지). 가득 찼을 때, 마지막 겹을 쌓은 것과 「다른」 공격 탭
     태양 스킬로 맞히면 폭발: 그 스킬이 1.2초 동안 그 적에게 주는 피해 2배, 둘레에는 터진 타격의 절반이 세 번에 나뉘어 들어간다.
     방어 탭·소환 태양 스킬은 쌓기만 한다. 화상은 남기지 않는다.
   - 물: 취약한 적은 치명타 확률·피해가 늘어난다. - 속박: 묶인 적을 다른 속박 스킬로 맞히면 조이기.
   - 타격: 강타(최대 HP 비율). - 그림자: 표식 남은 적을 때리면 조금 뒤 한 번 더.
   패시브 값(TRAIT): sunP 폭발 추가 피해 % · sunLess 덜 쌓아도 터짐 · sunKeep 터진 뒤 남는 겹 · sunWide 넓이 % · sunLeft 작은 해 %
     sunNext 폭발 뒤 2초 피해 % · sunL 광 · tightShare 조이기 나눔 % · smashCd 강타 간격 초 · smashP 강타 % · shadowTwice 한 번 더 % · shadowL 광 */
const SUNB={max:5,t:8,win:1.2,r:80,splash:0.5,pow:1};
const sunNeed=ch=>Math.max(3,SUNB.max-Math.min(1,trait(ch,'sunLess'))-(ElementMaster.gear(ch,'sun')?1:0));
const sunN=e=>e.sunN>0&&e.sunT>S.time?e.sunN:0;
const sunBonus=ch=>SUNB.pow*(1+masOf(ch,'sun')*2/100+elB(ch,'sun')+trait(ch,'sunP')/100);/* 폭발 추가 피해 배율 (기본 +100%) */
const elSay=(k,r,gap)=>{if(typeof GameAudio!=='undefined'&&GameAudio.playRecipe)GameAudio.playRecipe('eltr_'+k,r,gap);};
const midE=e=>({x:e.x+e.w/2,y:e.y+e.h/2});
const nearE=(p,r)=>live().filter(o=>o.state!=='bound'&&Math.hypot(o.x+o.w/2-p.x,o.y+o.h/2-p.y)<r);
function sunStack(e,ch,sid){const need=sunNeed(ch),n=sunN(e);e.sunT=S.time+SUNB.t;if(n>=need)return;e.sunN=n+1;e.sunBy=sid;
  if(e.sunN>=need){e.sunFull=S.time;elSay('full',[[880,1320,.14,'sine',.04,0],[1320,1760,.16,'sine',.03,.06]],.15);}}
function sunBurst(e,m,ch,ctx){const p=midE(e),{x,y}=p,r=SUNB.r*(1+trait(ch,'sunWide')/100);
  floats.push({x,y:e.y-26,t:'태양 폭발',life:.8,col:'#ffe08a'});S.shake=Math.max(S.shake||0,3);
  elSay('boom',[[220,60,.22,'triangle',.12,0],[900,200,.16,'noise',.07,0,1],[260,70,.2,'triangle',.1,.1],[1000,240,.14,'noise',.06,.1,1],[180,40,.4,'triangle',.14,.2],[1300,160,.34,'noise',.09,.2,1]],.12);
  for(let i=0;i<3;i++){const a=i*2.3+1,d=i<2?r*.28:0;vfx.push({k:'sunBoom',x:x+Math.cos(a)*d,y:y+Math.sin(a)*d*.6,r:i<2?r*.45:r,wait:i*.1,t:.45+i*.1,T:.45+i*.1});}
  /* 한 번에 여럿이 터져도 같은 적이 같은 스킬의 둘레 피해를 겹쳐 맞지 않는다 */
  const hits=nearE(p,r).filter(o=>o!==e&&o.sunSplash!==ctx);for(const o of hits)o.sunSplash=ctx;
  for(let i=0;i<3;i++)later(i*.1,()=>{for(const o of hits)if(!o.gone)dotHit(o,m*SUNB.splash*(i<2?.25:.5));});
  const left=trait(ch,'sunLeft')/100;if(left&&!(ch.sunLeftAt>S.time)){ch.sunLeftAt=S.time+.5;vfx.push({k:'sunLeft',x,y,t:1.7,T:1.7});
    for(let i=1;i<=3;i++)later(i*.5,()=>{for(const o of nearE(p,r*.8))dotHit(o,m*left);});}
  const L=trait(ch,'sunL');if(L&&!(ch.sunLAt>S.time)){ch.sunLAt=S.time+1;ch.L=Math.min(Lmx(ch),ch.L+L);}
  if(trait(ch,'sunNext'))ch.sunNextT=S.time+2;}
/* 태양 스킬의 한 타격 */
function sunHit(e,m,ch,c,strike){
  const on=e.sunBoom&&e.sunBoom.c===c&&e.sunBoom.t>S.time;
  /* 이미 깔아 둔 장판이 저절로 터뜨리지 않게, 가득 찬 뒤에 쓴 스킬만 터뜨린다 (끝에 터지는 궁극기는 예외) */
  const fire=!on&&c.tier>0&&sunN(e)>=sunNeed(ch)&&c.sid!==e.sunBy&&(c.type==='ult'||c.t0>=e.sunFull);
  const big=on||fire?m*(1+sunBonus(ch)):m,hp=e.hp,r=strike(big);if(!(e.hp<hp))return r;
  if(fire){e.sunBoom={c,t:S.time+SUNB.win};e.sunN=Math.min(sunNeed(ch)-1,trait(ch,'sunKeep'));e.sunT=S.time+SUNB.t;e.sunBy=c.sid;ElementMaster.solar(ch,e,e.emDirect||hp-e.hp);sunBurst(e,big,ch,c);}
  else if(!on&&!e.gone)sunStack(e,ch,c.sid);
  return r;}

/* 물: 지금 맞는 적의 취약 배율. 치명타 굴림이 읽는다 */
let VULN_NOW=0;
{const _rl=roll;roll=function(ch,mult){if(!VULN_NOW)return _rl(ch,mult);const st=ch.st,c0=st.crit;st.crit=c0+VULN.crit*VULN_NOW;
  try{const r=_rl(ch,mult);if(r.crit)r.v=Math.round(r.v*(1.5+VULN.critD/100*VULN_NOW)/1.5);return r;}finally{st.crit=c0;}};}
/* 타격: 강타 */
const SMASH={cd:4,hp:0.08,boss:1.5};
function smash(e,ch,dealt){if(e.gone||e.hp<=0||e.smashAt>S.time)return;const big=bigE(e)||e.elite||e.d.midp,k=1+masOf(ch,'crush')*2/100+trait(ch,'smashP')/100;
  e.smashAt=S.time+Math.max(1,SMASH.cd-trait(ch,'smashCd'));const v=Math.max(1,Math.round(Math.min(big?dealt*SMASH.boss:Infinity,e.hpMax*SMASH.hp*k))),x=e.x+e.w/2;
  e.hp-=v;e.flash=.15;e.hpShow=4;dmgs.push({x,y:e.y-16,v,crit:true,life:1.2,vy:-40,kind:'deal',stack:(e.dmgStack=(e.dmgStack||0)+1)});
  floats.push({x,y:e.y-28,t:'강타',life:.8,col:'#ffb070'});vfx.push({k:'smash',x,y:e.y+e.h,t:.4,T:.4});S.shake=Math.max(S.shake||0,4);
  if(ElementMaster.has(ch,'crush'))for(const o of ElementMaster.near(e))ElementMaster.fixed(o,v*.3);
  elSay('smash',[[150,45,.3,'triangle',.16,0],[700,120,.18,'noise',.09,0,.9]],.1);if(e.hp<=0)defeatEnemy(e);}
/* 그림자: 따라 때리기 */
const SHADOW={pow:0.25};
function shadowFollow(e,ch,m){const n=1+(Math.random()*100<Math.min(100,trait(ch,'shadowTwice')+(ElementMaster.gear(ch,'shadow')?25:0))?1:0),p=SHADOW.pow*(1+masOf(ch,'shadow')*2/100);
  const map=M,damage=e.emDirect||0;
  for(let i=0;i<n;i++)later(.25+i*.15,()=>{if(e.gone||M!==map)return;const c=midE(e);vfx.push({k:'shadowHit',x:c.x,y:c.y,f:i%2?-1:1,t:.3,T:.3});dotHit(e,m*p);
    if(ElementMaster.has(ch,'shadow')&&ElementMaster.third(ch,'shadow')&&!e.gone){ElementMaster.pulse(e,'잔상','#ddaaff');ElementMaster.fixed(e,damage*.25);}
    const L=trait(ch,'shadowL');if(L&&!(ch.shadowLAt>S.time)){ch.shadowLAt=S.time+.5;ch.L=Math.min(Lmx(ch),ch.L+L);}});}
/* 속박: 조이기 */
const TIGHT={pow:0.5,gap:1};
function tighten(e,ch,m){const p=midE(e);e.tightAt=S.time+TIGHT.gap;floats.push({x:p.x,y:e.y-26,t:'조이기',life:.7,col:'#d8e8ff'});vfx.push({k:'tight',x:p.x,y:p.y,t:.35,T:.35});
  elSay('tight',[[1400,500,.08,'square',.035,0],[900,300,.1,'square',.035,.06]],.1);
  const sh=trait(ch,'tightShare')/100;if(sh)for(const o of nearE(p,160))if(o!==e&&bound(o))dotHit(o,m*sh);}
{const _hm=hitMob;hitMob=function(e,m,kb,tag){const keep=VULN_NOW;VULN_NOW=vuln(e);
  try{if(!e||e.gone||tag==='dot'||tag==='weaponProc'||tag==='weaponBurn'||Elements.isSecondary())return _hm(e,m,kb,tag);
    const c=SkillElements.current(),ch=c&&c.owner&&c.owner.sk?c.owner:A(),own=c&&c.own,mark=e.markT>S.time;let tight=false;
    if(c&&ch.sunNextT>S.time)m*=1+trait(ch,'sunNext')/100;
    if(own==='bind'&&c.tier>0&&bound(e)&&e.bindBy!==c.sid&&!(e.tightAt>S.time)){tight=true;m*=1+TIGHT.pow*(1+masOf(ch,'bind')*2/100+elB(ch,'bind'));}
    const hp=e.hp,strike=v=>_hm(e,v,kb,tag),r=own==='sun'?sunHit(e,m,ch,c,strike):strike(m);if(!(e.hp<hp))return r;
    if(tight){tighten(e,ch,m);if(ElementMaster.has(ch,'bind'))e.release={ch,v:e.emDirect||hp-e.hp};}
    if(own==='bind'&&!e.gone){if(!bound(e)||tight)e.bindBy=c.sid;bindE(e,1.5);}
    if(own==='crush'&&c.tier>0)smash(e,ch,hp-e.hp);
    if(mark&&!e.gone)shadowFollow(e,ch,m);
    return r;}finally{VULN_NOW=keep;}};}
/* 조합기처럼 스킬 밖에서 태양 상태를 남길 때도 한 겹 쌓인다 */
{const _ap=applyEl;applyEl=function(e,el,m,o){const r=_ap.apply(this,arguments);if(el==='sun'&&!e.gone){const c=SkillElements.current();if(!c||c.own!=='sun')sunStack(e,A(),null);}return r;};}

/* ---------- 화면: 적 머리 위 상태 표시 · 폭발 ---------- */
/* 화상은 겹마다 불꽃 하나, 태양빛은 겹마다 네모 하나(가득 차면 해가 떠서 깜박인다). 묶임은 발밑 고리,
   물방울 취약 · 먹물방울 독 · 눈 표식 · 별 기절/흔들림 */
function drawStacks(cam){const Q=PIX.PAL,f=Math.floor(S.time*8);
  for(const e of enemies){if(e.gone||e.state==='bound'||e.x+e.w<cam.x||e.x>cam.x+W)continue;const b=burnN(e),n=sunN(e),tags=[];
    if(vuln(e))tags.push('water');if(e.inkT>0)tags.push('ink');if(e.markT>S.time)tags.push('mark');if(e.stun>.3||swaying(e))tags.push('stun');
    if(iced(e))tags.push('ice');
    const x=e.x+e.w/2-cam.x;let y=e.y-15-cam.y;
    if(bound(e)){const by=e.y+e.h-2-cam.y,r=e.w/2+5;PIX.ell(x,by,r,4,Q.bind[3],2);for(const q of [-1,1])PIX.line(x+q*r,by,x+q*(r+4),by+5,2,Q.bind[2]);}
    if(n){const need=sunNeed(A());if(n>=need){PIX.sun(x,y-3,3+(f&1),f,Q.sun,8);y-=12;}
      else{for(let i=0;i<need;i++)PIX.rect(x-need*2+i*4,y-1,3,3,Q.sun[i<n?3:0]);y-=7;}}
    if(b){for(let i=0;i<b;i++)PIX.flame(x-b*2.5+2+i*5,y+2,5+((f+i)&1),f*.7+i,Q.fire);y-=9;}
    tags.forEach((k,i)=>{const X=x-(tags.length-1)*4.5+i*9;
      if(k==='mark')PIX.sprite(['.333.','34043','.333.'],X,y,Q.ink);else if(k==='ice')PIX.sprite(PIX.SP.flakeS,X,y,Q.frost);else if(k==='stun')PIX.sprite(PIX.SP.sparkS,X+(f&1),y,Q.sun);else PIX.sprite(PIX.SP.dropS,X,y,Q[k]);});}}
const EL_VFX={
 sunBoom(v,x,y){const el=v.T-v.t-v.wait;if(el<0)return;const p=PIX.PAL.sun,z=Math.min(1,el/.35),R=v.r*(.35+.65*Math.sqrt(z));
  PIX.keep(z<.45?1:1.6*(1-z)+.1);if(z<.5)PIX.sun(x,y,v.r*.42*(1-z*.7),z*20,p,10);PIX.ring(x,y,R,Math.max(1,Math.round(4*(1-z))),p[3]);PIX.ring(x,y,R*.72,2,p[2]);
  for(let i=0;i<10;i++){const a=i*.628+v.x;PIX.rect(x+Math.cos(a)*R*1.05,y+Math.sin(a)*R*1.05,2,2,p[i&1?4:2]);}},
 sunLeft(v,x,y){const el=v.T-v.t;PIX.keep(v.t<.3?v.t/.3:1);PIX.sun(x,y,5+Math.sin(el*12.6)*1.5,el*14,PIX.PAL.sun,8);},
 smash(v,x,y){const z=1-v.t/v.T,q=PIX.PAL.bind,h=PIX.PAL.hot;PIX.keep(z<.5?1:2*(1-z));for(let i=0;i<9;i++)PIX.ray(x,y,-.25-i*.33,6+z*8,14+z*30,4*(1-z*.6),i&1?h[3]:q[3]);PIX.ell(x,y,12+z*34,3+z*5,h[4],2);},
 tight(v,x,y){const z=1-v.t/v.T,r=26*(1-z)+7;PIX.keep(z<.7?1:.5);PIX.chain(x-r,y-r*.6,x+r,y+r*.6,PIX.PAL.bind,0);PIX.chain(x-r,y+r*.6,x+r,y-r*.6,PIX.PAL.bind,0);},
 shadowHit(v,x,y){const z=1-v.t/v.T;PIX.keep(z<.5?1:2*(1-z));PIX.crescent(x+(z-.5)*22*v.f,y,15,v.f>0?Math.PI:0,.45,PIX.PAL.ink);}};
{const _dv=drawVFX;drawVFX=function(cam){_dv(cam);PIX.open(cam);drawStacks(cam);
  for(const v of vfx)if(EL_VFX[v.k]){EL_VFX[v.k](v,v.x-cam.x,v.y-cam.y);PIX.keep(1);}PIX.flush();};}
/* ---------- 빌드 사이 세기 맞춤 ----------
   같은 각성 안에서 빌드마다 보스 하나·적 여섯을 잰 피해(기하평균)가 고르게, 브란은 평소 세온의 약 0.9배가 되게 맞춘 값.
   구간에 든 브란은 branDebtUp 과 패시브로 세온을 넘는다. 측정: tools/melem-balance.cjs */
const AW_BAL_SUN1={
 seon:{aw1b0:0.8,aw1b1:0.79,aw1b2:1.1,aw2b0:0.57,aw2b1:0.73,aw2b2:0.59,aw3b0:0.46,aw3b1:0.81,aw3b2:0.75},
 bran:{aw1b0:0.82,aw1b1:0.76,aw1b2:0.68,aw2b0:0.66,aw2b1:0.76,aw2b2:0.87,aw3b0:0.87,aw3b1:0.93,aw3b2:1.1}};
const AW_BAL_SUN2={
 seon:{aw1b0:0.92,aw1b1:0.77,aw1b2:1.13,aw2b0:1.05,aw2b1:0.58,aw2b2:0.6,aw3b0:1.3,aw3b1:0.91,aw3b2:0.83}};/* 2탄은 새벽 */
{const _sm=skMult;skMult=function(ch,s,b){const v=_sm(ch,s,b);return s.bk?v*(((typeof G2_DAWN==='undefined'?AW_BAL_SUN1:AW_BAL_SUN2)[ch.id]||{})[s.tab+s.bk]||1):v;};}
