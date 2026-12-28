/* ===== 각성 방어·패시브 탭, 냉기·번개·수호의 효과 (사용자 요청 2026-12-28) =====
   칸의 숫자와 글은 p9p 의 FXP 와 공격 빌드 표에 있고, 여기서는 그 값(trait)이 실제로 하는 일을 맡는다.
   - 피해 증가(…Up)는 한 주머니에서 더한 뒤 따로 곱한다. +60%를 넘는 몫은 3분의 1만 듣는다.
   - 받는 피해 감소(…Dr)도 한 주머니에서 더하고 30%까지다.
   - 다음 스킬 피해(종·여섯 번·무거운 스킬·모인 번개)는 스킬을 쓰는 순간 정해져 그 스킬의 타격에만 듣는다.
   이 파일은 p9zzzzzt_element_traits 보다 먼저 와야 한다. 뒤에 오면 그림자 따라 때리기에 피해 증가가 두 번 곱해진다. */
const AMP={soft:60,over:1/3,drMax:30};
const T_ON=(ch,k)=>ch[k]>S.time;
const awAttacker=()=>Elements.attacker();
const awFar=e=>Math.abs(e.x+e.w/2-pc().x)>150;
const hpPct=(ch,v)=>{ch.hp=Math.min(ch.st.hpMax,ch.hp+ch.st.hpMax*v/100);};
const lightUp=(ch,v)=>{ch.L=Math.min(Lmx(ch),ch.L+v);};
const shielded=ch=>ch.shield>0&&ch.shieldT>S.time;
function awShield(ch,pct,t){ch.shield=Math.max(shielded(ch)?ch.shield:0,ch.st.hpMax*pct/100);ch.shieldT=Math.max(ch.shieldT||0,S.time+t);
  const c=pc();vfx.push({k:'ring',tr:1,col:EL.guard.rgb,r0:6,r1:34,t:.35,T:.35});burst(c.x,c.y,EL.guard.c[0],8,50);}
/* 걸려 있는 상태이상 가짓수 */
function ailN(e){let n=0;const now=S.time;if(e.burnT>0)n++;if(e.sunN>0&&e.sunT>now)n++;if(vuln(e))n++;if(e.chillT>0||iced(e))n++;if(e.shockT>0)n++;if(e.inkT>0)n++;
  if(e.markT>now)n++;if(e.windT>0)n++;if(bound(e))n++;if(e.stun>.3||swaying(e))n++;return n;}
const awUlt=sid=>!!sid&&(AWP[sid]&&AWP[sid].slot==='ult'||/_ult$/.test(sid));

/* ---------- 주는 피해 ---------- */
function awAmp(e,ch,c){const v=k=>trait(ch,k),big=bigE(e)||e.elite;let a=v('allUp'),x;
  if(T_ON(ch,'crossT'))a+=v('crossUp');if(T_ON(ch,'reactT'))a+=v('reactUp');if(T_ON(ch,'dashAt4'))a+=v('dashUp');
  if(T_ON(ch,'repayT'))a+=v('repayUp');if(T_ON(ch,'evadeT'))a+=v('evadeUp');
  if((x=v('brightUp')))a+=x*Math.max(0,Math.min(1,ch.L/Lmx(ch)));
  if((x=v('freshUp'))&&(bigE(e)?S.time-(e.awMet==null?S.time:e.awMet)<15:e.hp>=e.hpMax*.9))a+=x;
  if((x=v('farUp'))&&awFar(e))a+=x;
  if((x=v('loneUp'))&&!live().some(o=>o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<120))a+=x;
  if(v('statUp')||v('twoUp')){const n=ailN(e);if(n)a+=v('statUp');if(n>1)a+=v('twoUp');}
  if((x=v('comboUp'))&&ch.comboE===e&&T_ON(ch,'comboHitT'))a+=x*Math.min(8,ch.comboN||0);
  if(e.shockT>0){a+=v('shockUp')+(big?v('shockBoss'):0);
    if((x=v('link'))){let n=0;if(bigE(e))n=4;else for(const o of live())if(o!==e&&o.shockT>0&&Math.hypot(o.x-e.x,o.y-e.y)<160)n++;a+=x*Math.min(4,n);}}
  if(shielded(ch)){a+=v('shieldUp');if(c&&c.own==='guard')a+=10;}
  if(c&&c.amp)a+=c.amp;
  return a>AMP.soft?AMP.soft+(a-AMP.soft)*AMP.over:a;}
/* 치명타 피해 */
{const _rl=roll;roll=function(ch,m){const r=_rl(ch,m);if(r.crit){const k=trait(ch,'critD');if(k)r.v=Math.round(r.v*(1.5+k/100)/1.5);}return r;};}
{const _hm=hitMob;hitMob=function(e,m,kb,tag){
  if(!e||e.gone||tag==='weaponProc'||tag==='weaponBurn'||tag==='myth'||Elements.isSecondary())return _hm(e,m,kb,tag);
  const c=SkillElements.current(),ch=c&&c.owner&&c.owner.sk?c.owner:A();if(e.awMet==null)e.awMet=S.time;
  const a=awAmp(e,ch,c),hp=e.hp,r=_hm(e,a?m*(1+a/100):m,kb,tag);if(!(e.hp<hp))return r;
  if(iced(e)&&e.iceM!=null)e.iceM+=hp-e.hp;
  if(tag!=='dot')awHit(e,ch,c);
  return r;};}
/* 직접 맞힌 타격마다 (번지는 피해는 세지 않는다) */
function awHit(e,ch,c){const now=S.time;
  if(trait(ch,'comboUp')){if(ch.comboE===e&&ch.comboHitT>now)ch.comboN=Math.min(8,(ch.comboN||0)+1);else{ch.comboE=e;ch.comboN=1;}ch.comboHitT=now+3;}
  if(!c&&P.atkT>0&&trait(ch,'hitL'))lightUp(ch,trait(ch,'hitL'));
  if(c&&c.own==='guard'&&c.tier>0)guardGain(ch);
  /* 보스를 맞힌 횟수: 0.1초에 한 번만 센다 */
  if((bigE(e)||e.elite)&&!(ch.bossHitAt>now)){ch.bossHitAt=now+.1;const n=ch.bossHits=(ch.bossHits||0)+1;
    if(n%15===0){const v=trait(ch,'killHp');if(v)hpPct(ch,v);const l=rank(C.bran,'b1_seal');if(l&&!C.bran.down)hpPct(C.bran,1+l*.1);}
    if(n%10===0&&trait(ch,'killL'))lightUp(ch,trait(ch,'killL'));
    if(n%30===0&&e.shockT>0)starDrop(e,ch);}}
{const _hv=harvest;harvest=function(e,full){const was=e.gone,ice=!was&&iced(e)&&e.iceM>0,star=!was&&e.shockT>0;_hv(e,full);if(was)return;
  if(ice)iceBreak(e);if(e.noReward)return;const ch=A();
  if(trait(ch,'killHp'))hpPct(ch,trait(ch,'killHp'));if(trait(ch,'killL'))lightUp(ch,trait(ch,'killL'));if(star)starDrop(e,ch);};}

/* ---------- 스킬을 쓰는 순간 ---------- */
let AW_CAST=null;
{const _sp=SkillElements.spec;SkillElements.spec=function(ch,s){const c=_sp(ch,s);if(c&&AW_CAST&&AW_CAST.sid===c.sid)c.amp=AW_CAST.amp;return c;};}
const CHARGED=new Set(['b3_sign','b3b1_act2']);
{const _us=useSkill;useSkill=function(slot){const ch=A(),sid=ch&&ch.keys[slot],s=sid&&skDef(ch,sid);if(!s||!rank(ch,sid))return _us(slot);
  const b=ch.cd[sid]||0,L=ch.L,row=ROWS[s.tab]?s.tab:null,hits=!!_specHits(ch,s),bell=hits&&trait(ch,'bellUp')&&!(ch.bellAt>S.time),nine=hits&&trait(ch,'nineUp')&&(ch.castN||0)>=6;
  let amp=0;if(bell)amp+=trait(ch,'bellUp');if(nine)amp+=trait(ch,'nineUp');if((s.cd||0)>=5)amp+=trait(ch,'heavyUp');
  const q=CHARGED.has(sid)?ch.arcQ||0:0;if(q)amp+=q*trait(ch,'arcCharge');
  AW_CAST={sid,amp};let r;try{r=_us(slot);}finally{AW_CAST=null;}
  if((ch.cd[sid]||0)<=b)return r;
  const say=(t,col)=>floats.push({x:P.x+5,y:P.y-22,t,life:.7,col});
  if(bell){ch.bellAt=S.time+6;say('종','#ffe08a');}
  if(nine){ch.castN=0;say('미리 쓴 서명','#d8e8ff');}else if(hits&&trait(ch,'nineUp'))ch.castN=(ch.castN||0)+1;
  if(q)ch.arcQ=0;
  if(row){if(ch.lastRow&&ch.lastRow!==row&&trait(ch,'crossUp'))ch.crossT=S.time+4;ch.lastRow=row;}
  if(awUlt(sid)){const v=trait(ch,'ultCd');if(v)ch.cd[sid]*=1-v/100;if(trait(ch,'ultRegen'))ch.ultRegT=S.time+5;}
  const used=L-ch.L;if(used>0&&trait(ch,'spendHp')){ch.spent=(ch.spent||0)+used;while(ch.spent>=100){ch.spent-=100;hpPct(ch,trait(ch,'spendHp'));}}
  return r;};}
/* 스스로 피해를 주는 스킬인가: 버프에 종·여섯 번을 쓰지 않게 */
function _specHits(ch,s){return SkillElements.spec(ch,s);}
const awLightGain=ch=>1+trait(ch,'claimP')/100;
function awReact(ch){if(!ch||!ch.sk)return 1;if(trait(ch,'reactUp'))ch.reactT=S.time+5;return 1+trait(ch,'reactP')/100;}

/* ---------- 받는 피해 ---------- */
function awDr(ch){const v=k=>trait(ch,k),e=awAttacker();let d=0,x;
  if(T_ON(ch,'hitDrT'))d+=v('hitDr');if(T_ON(ch,'evadeT'))d+=v('evadeDr');if(T_ON(ch,'dashAt3'))d+=v('dashDr');if(T_ON(ch,'swapDrT'))d+=traitAll('swapDr');
  if(T_ON(ch,'callusT'))d+=v('callusDr')*(ch.callusN||0);if(ch.hp<ch.st.hpMax/2)d+=v('lowDr');if(ch.L>=Lmx(ch)/2)d+=v('lightDr');
  if(shielded(ch))d+=v('shieldDr');if((x=v('debtDr')))d+=x*Math.min(10,Math.floor((ch.D||0)/10));
  if(Elements.isShot())d+=v('shotDr');
  if(e){if(bigE(e)||e.elite)d+=v('bossDr');d+=v(awFar(e)?'farDr':'nearDr');if((x=v('statDr'))&&ailN(e))d+=x;}
  return Math.min(AMP.drMax,d);}
{const _hp=hurtPlayer;hurtPlayer=function(dmg,x,un,inner){if(P.inv>0||P.dashT>0||S.state!=='play')return _hp(dmg,x,un,inner);
  const ch=A(),hp0=ch.hp,d=awDr(ch),r=_hp(d?dmg*(1-d/100):dmg,x,un,inner);if(!(ch.hp<hp0))return r;
  const now=S.time,v=k=>trait(ch,k);ch.hurtAt=now;ch.hitDrT=now+3;
  if(v('callusDr')){ch.callusN=T_ON(ch,'callusT')?Math.min(4,(ch.callusN||0)+1):1;ch.callusT=now+6;}
  if(ch.down)return r;
  if(v('counter')&&!(ch.counterAt>now)){ch.counterAt=now+2;const c=pc(),s=SKD(ch.id,'b2d_back');vfx.push({k:'ring',tr:1,col:EL.guard.rgb,r0:8,r1:100,t:.3,T:.3});
    if(s)for(const e of live())if(Math.hypot(e.x+e.w/2-c.x,e.y+e.h/2-c.y)<100){hitMob(e,skMult(ch,s,v('counter')),0,'guard');if(!e.gone)e.markT=Math.max(e.markT||0,now+4);}}
  if(v('lowHeal')&&ch.hp<ch.st.hpMax*.4&&!(ch.lowHealAt>now)){ch.lowHealAt=now+45;ch.lowHealT=now+3;floats.push({x:P.x+5,y:P.y-18,t:'따뜻한 빛',life:.9,col:'#9cf29a'});}
  if(v('debtHeal')&&ch.hp<ch.st.hpMax*.35&&!(ch.debtHealAt>now)&&ch.D+10<=ch.limit){ch.debtHealAt=now+45;ch.D+=10;ch.awD=ch.D;hpPct(ch,v('debtHeal'));floats.push({x:P.x+5,y:P.y-18,t:'장부 숨 · 빚 +10',life:.9,col:'#9cf29a'});}
  return r;};}
/* 다시 뜨는 빛: 쓰러질 피해를 받으면 한 번 일어선다 (p4 hurtPlayer 가 부른다) */
function awRise(ch,dmg){const v=trait(ch,'riseHp');if(!v||ch.riseAt>S.time)return dmg;ch.riseAt=S.time+150;ch.hp=Math.max(2,Math.round(ch.st.hpMax*v/100)+1);
  S.flash=.4;toast('다시 뜨는 빛 · HP '+Math.round(v)+'%로 일어섰다',2.2);const c=pc();vfx.push({k:'ring',tr:1,col:EL.sun.rgb,r0:8,r1:90,t:.5,T:.5});burst(c.x,c.y,EL.sun.c[0],24,120);return 1;}
/* 회피 */
{const _te=tryEvade;tryEvade=function(ch,un){const r=_te(ch,un);if(r&&trait(ch,'evadeL')){lightUp(ch,trait(ch,'evadeL'));ch.evadeT=S.time+3;}return r;};}

/* ---------- 흐르는 시간: 회복 · 교대 · 대시 · 빚 ---------- */
let awCur=null,awClock=null;
{const _tq=updateTQ;updateTQ=function(dt){_tq(dt);if(S.state!=='play')return;const ch=A();if(!ch||!ch.st)return;const now=S.time,v=k=>trait(ch,k);
  /* 이어하기·새 게임으로 시계가 되감기면 기다리는 시간을 지운다 */
  if(awClock!=null&&now<awClock-1)for(const id in C)for(const k of ['bellAt','riseAt','lowHealAt','debtHealAt','halfAt','debtShAt','iceLAt','starAt','swapAt','counterAt','popAt','bossHitAt','arcLAt'])delete C[id][k];awClock=now;
  if(awCur!==P.cur){if(awCur&&C[awCur]){ch.swapDrT=now+5;if(v('swapShield')&&!(ch.swapAt>now)){ch.swapAt=now+10;awShield(ch,v('swapShield'),5);}}awCur=P.cur;}
  if(P.dashT>0){ch.dashAt4=now+4;ch.dashAt3=now+3;}
  let reg=0;if(v('calmHp'))reg+=now-(ch.hurtAt==null||ch.hurtAt>now?-9:ch.hurtAt)>4?v('calmHp'):v('regHp');
  if(T_ON(ch,'lowHealT'))reg+=v('lowHeal')/3;if(T_ON(ch,'ultRegT'))reg+=v('ultRegen');
  if(reg&&ch.hp>0&&!ch.down)hpPct(ch,reg*dt);
  if(v('halfShield')&&ch.L<Lmx(ch)/2&&!(ch.halfAt>now)){ch.halfAt=now+15;awShield(ch,v('halfShield'),6);}
  if('D' in ch){const d=(ch.awD==null?ch.D:ch.awD)-ch.D;
    if(d>0&&!(ch.out>0)&&!ch.down){if(v('repayUp'))ch.repayT=now+6;if(v('repayHp'))hpPct(ch,d*v('repayHp'));}ch.awD=ch.D;
    if(v('debtShield')&&ch.D>40&&!(ch.debtShAt>now)){ch.debtShAt=now+15;awShield(ch,v('debtShield'),6);}}
  };}

/* ---------- 수호: 맞힐 때마다 보호막 ---------- */
const GUARD={per:2,cap:10};
function guardGain(ch){const k=1+masOf(ch,'guard')*2/100,cap=ch.st.hpMax*GUARD.cap/100*k,now=shielded(ch)?ch.shield:0;
  if(now<cap)ch.shield=Math.min(cap,now+ch.st.hpMax*GUARD.per/100*k);ch.shieldT=Math.max(ch.shieldT||0,S.time+5);
  const v=trait(ch,'guardPop');if(v&&ch.shield>=cap*.99&&!(ch.popAt>S.time)){ch.popAt=S.time+4;const c=pc(),m=skMult(ch,SKD(ch.id,'b2_clear'),v);
    vfx.push({k:'ring',tr:1,col:EL.guard.rgb,r0:10,r1:130,t:.4,T:.4});burst(c.x,c.y,EL.guard.c[0],18,120);S.shake=Math.max(S.shake||0,3);
    for(const e of live())if(Math.hypot(e.x+e.w/2-c.x,e.y+e.h/2-c.y)<130)dotHit(e,m);}}

/* ---------- 번개: 옆으로 튄다. 튈 곳이 없으면 되돌아와 꽂힌다 ---------- */
const ARC={p:.2,pow:.4,lone:.25};
function shockArc(e,m,ch,mas){const p=ARC.p+mas+trait(ch,'shockP')/100;if(Math.random()>=p)return;
  /* 100%를 넘긴 확률은 절반이 튄 번개 피해가 된다 */
  const k=1+Math.max(0,p-1)/2+trait(ch,'arcP')/100,more=trait(ch,'arcN'),near=live().filter(x=>x!==e&&Math.hypot(x.x-e.x,x.y-e.y)<120).slice(0,2+more+(ElementMaster.gear(ch,'shock')?3:0));
  const end=near[near.length-1]||e,hp=end.hp;
  for(const x of near){vfxLine(e,x,EL.shock.rgb);dotHit(x,m*ARC.pow*k);x.shockT=Math.max(x.shockT||0,2);}
  if(!near.length)for(let i=0;i<(more?2:1);i++){vfx.push({k:'line',tr:1,x:e.x+e.w/2,y:e.y+e.h/2,t:.25,T:.25});dotHit(e,m*ARC.lone*k);}
  if(hp>end.hp)ElementMaster.bolt(ch,end,hp-end.hp);
  if(trait(ch,'arcCharge'))ch.arcQ=Math.min(10,(ch.arcQ||0)+1);
  if(trait(ch,'arcL')&&!(ch.arcLAt>S.time)){ch.arcLAt=S.time+.5;lightUp(ch,trait(ch,'arcL'));}
  if(bigE(e)&&!e.gone&&sigR('s1a_sig')&&(e.arcCnt=(e.arcCnt||0)+1)%6===0)boltDrop(e,120+sigR('s1a_sig')*6);}
/* 벼락 한 번: 잔광·잔뢰의 번개 */
function boltDrop(e,pct){if(e.gone)return;vfx.push({k:'ray',tr:1,el:'shock',x:e.x+e.w/2,y:e.y+e.h,t:.3,T:.3});burst(e.x+e.w/2,e.y+e.h/2,EL.shock.c[1],8,70);dotHit(e,pct/100*(A().st.aw||1));}
/* 잔뢰: 보스가 5초 동안 감전돼 있으면 벼락 세 번 */
function shockHold(e,dt){if(!bigE(e)||!sigR('b3b_sig'))return;e.shockRun=(e.shockRun||0)+dt;if(e.shockRun<5)return;e.shockRun=0;
  for(let i=0;i<3;i++)later(i*.15,()=>boltDrop(e,150+sigR('b3b_sig')*8));}
/* 유성우: 별 하나 더 */
function starDrop(e,ch){const l=rank(C.seon,'s3b_sig');if(!l||ch!==C.seon||typeof G2_DAWN!=='undefined'||ch.starAt>S.time)return;ch.starAt=S.time+.3;
  const p={x:e.x+e.w/2,y:e.y+e.h},m=skMult(ch,SKD('seon','s3b_core'),260+16*rank(ch,'s3b_core'));vfx.push({k:'ray',tr:1,el:'shock',x:p.x,y:p.y,t:.35,T:.35});burst(p.x,p.y-10,EL.shock.c[1],10,80);
  for(const o of live())if(Math.hypot(o.x+o.w/2-p.x,o.y+o.h-p.y)<60)dotHit(o,m);}

/* ---------- 냉기: 얼음이 풀릴 때 깨진다 ---------- */
const ICE={back:.15,r:80};
function iceHurt(e,v,big){if(e.gone||e.hp<=0||!(v>0))return;v=Math.max(1,Math.round(v));e.hp-=v;e.flash=.12;e.hpShow=4;
  dmgs.push({x:e.x+e.w/2,y:e.y-14,v,crit:!!big,life:1.1,vy:-38,kind:'deal',stack:(e.dmgStack=(e.dmgStack||0)+1)});if(e.hp<=0)defeatEnemy(e);}
function iceBreak(e){const sum=e.iceM||0;e.iceM=null;e.iceT=0;if(!(sum>0))return;const ch=A(),x=e.x+e.w/2,y=e.y+e.h/2;
  const v=sum*(ICE.back+trait(ch,'iceBack')/100)*(1+masOf(ch,'frost')*2/100+trait(ch,'iceP')/100);
  floats.push({x,y:e.y-26,t:'깨짐',life:.8,col:'#c8f0ff'});burst(x,y,'#e8fbff',18,130);burst(x,y,'#7ad4f0',12,90);vfx.push({k:'ring',tr:1,col:EL.frost.rgb,r0:6,r1:ICE.r,t:.35,T:.35});
  if(typeof GameAudio!=='undefined'&&GameAudio.playRecipe)GameAudio.playRecipe('eltr_ice',[[2400,900,.12,'triangle',.06,0],[3200,1400,.1,'sine',.04,.04],[1800,300,.16,'noise',.05,0,1]],.12);
  const near=live().filter(o=>o!==e&&Math.hypot(o.x+o.w/2-x,o.y+o.h/2-y)<ICE.r),flow=trait(ch,'iceFlow')/100;
  let self=v;if(flow){const far=live().filter(o=>o!==e&&Math.hypot(o.x+o.w/2-x,o.y+o.h/2-y)<170).slice(0,4);if(far.length)for(const o of far){vfxLine(e,o,EL.frost.rgb);iceHurt(o,v*flow);}else self*=1+flow;}
  if(!e.gone)iceHurt(e,self,true);for(const o of near)iceHurt(o,v/2);
  if(trait(ch,'iceShard'))for(const o of near)if(!o.gone)applyEl(o,'frost',0,{stacks:2});
  if(trait(ch,'iceL')&&!(ch.iceLAt>S.time)){ch.iceLAt=S.time+.3;lightUp(ch,trait(ch,'iceL'));}
  if(trait(ch,'iceHp'))hpPct(ch,trait(ch,'iceHp'));}
