/* ===== 2탄 · 새벽 기본 스킬 (2026-12-22 사용자 요청으로 다시 설계) =====
   네 갈래: 공격 6 · 방어 6 · 패시브 6 은 모두 새벽 혼자 쓰는 새벽 고유 기술, 「동료 버프」 10 은 동료를 돕는 기술만 모은 자리.
   1탄 SK() 정의·K 창·줄 레벨(ROW_LV)·선행(pre)·시너지(syn)·SP 규칙을 그대로 쓰고, 2탄에서는 SKILLS.seon 자리에 새벽 목록을 넣는다.
   세 갈래는 1탄 세온·브란과 같은 6칸 틀(두 줄기가 맨 아래 하나로 모인다). hookm(기본 공격)·keen(치명타)은 엔진이 이미 읽는 id 라 그대로 쓴다. */
const pcD=v=>(Math.round(v*10)/10)+'%';
const DAWN_SKILLS=[
  /* 공격 — 손바닥에서 나오는 첫빛 */
  SK({id:'palm',tab:'atk',row:0,col:0,ic:'star',sh:'첫빛',name:'첫빛 던지기',active:true,cost:5,cd:0.6,max:20,syn:[['dayray',5],['circle',4]],
    desc:l=>'손바닥에서 첫빛을 던져 '+pct(160+l*14)+' 피해 · '+(1+Math.floor(l/5))+'명 관통'}),
  SK({id:'push',tab:'atk',row:0,col:2,ic:'bolt',sh:'치기',name:'빈손 치기',active:true,cost:4,cd:0.5,max:20,syn:[['hookm',4],['pull',5]],
    desc:l=>'빛 두른 손바닥으로 앞을 두 번 쳐 각각 '+pct(115+l*10)+' 피해 · 밀쳐 냄'}),
  SK({id:'dayray',tab:'atk',row:1,col:0,ic:'beam',sh:'빛살',name:'동트는 빛살',active:true,cost:10,cd:3,max:20,pre:['palm'],syn:[['palm',6]],
    desc:l=>'앞으로 긴 빛살을 두 번 그어 맞은 모두에게 각각 '+pct(130+l*12)+' 피해'}),
  SK({id:'pull',tab:'atk',row:2,col:2,ic:'pull',sh:'끌기',name:'끌어오는 손',active:true,cost:8,cd:4,max:20,pre:['push'],syn:[['push',6]],
    desc:l=>'빛 손을 뻗어 앞 '+(180+l*4)+'px 안의 적 셋에게 '+pct(170+l*16)+' 피해 · 작은 적은 새벽 앞으로 끌어와 1초 묶음'}),
  SK({id:'circle',tab:'atk',row:3,col:0,ic:'arc',sh:'원',name:'넓어지는 원',active:true,cost:16,cd:7,max:20,pre:['dayray'],syn:[['dayray',5],['palm',4]],
    desc:l=>'둘레로 빛 파동 세 겹(80·140·200px) — 각각 '+pct(120+l*11)+' 피해 · 고임막 −'+(30+l)}),
  SK({id:'sunrise',tab:'atk',row:4,col:1,ic:'sun',sh:'해돋이',name:'해돋이',active:true,cost:26,cd:12,max:20,pre:['circle','pull'],syn:[['circle',4],['push',4]],
    desc:l=>'앞 바닥에서 작은 해가 떠올라 2초 동안 0.25초마다 '+pct(80+l*8)+' · 다 뜨면 터지며 '+pct(360+l*34)+' 피해'}),
  /* 방어 — 엷어지고, 묶고, 다시 차오른다 */
  SK({id:'veil',tab:'def',row:0,col:0,ic:'shield',sh:'껍질',name:'빛 껍질',active:true,cost:10,cd:16,max:20,syn:[['refill',3],['noshade',2]],synEffect:'껍질 두께',
    desc:l=>'12초 동안 새벽 최대 HP의 '+pct(20+l)+'만큼 피해를 막는 빛 껍질'}),
  SK({id:'step2',tab:'def',row:0,col:2,ic:'boot',name:'엷은 걸음',max:20,
    desc:l=>'대시 재사용 −'+pcD(l*1.5)+' · 회피율 +'+pcD(l*0.4)}),
  SK({id:'fadeout',tab:'def',row:1,col:0,ic:'feather',sh:'엷어짐',name:'엷어지기',active:true,cost:8,cd:10,max:20,pre:['veil'],syn:[['step2',4]],
    desc:l=>'몸이 엷어져 앞으로 스쳐 지나감 — '+(0.8+l*0.03).toFixed(2)+'초 무적 · 스친 적에게 '+pct(140+l*12)+' 피해'}),
  SK({id:'thread',tab:'def',row:2,col:2,ic:'loop',sh:'매듭 실',name:'매듭 실',active:true,cost:10,cd:14,max:20,pre:['step2'],syn:[['veil',3]],synEffect:'묶는 시간',
    desc:l=>'주변 120px 적을 빛 실로 '+(2+l*0.05).toFixed(1)+'초 묶음(보스 1초) · '+pct(70+l*6)+' 피해 · 5초 동안 끌려가지 않음'}),
  SK({id:'refill',tab:'def',row:3,col:0,ic:'heart',sh:'차오름',name:'차오르는 빛',active:true,cost:12,cd:14,max:20,pre:['fadeout'],syn:[['veil',2],['warmhand',2]],synEffect:'회복량',
    desc:l=>'새벽 HP를 최대의 '+pct(12+l)+' 회복 · 이어서 5초 동안 '+pcD(5+l*0.5)+' 더 · 엷음 −30'}),
  SK({id:'noshade',tab:'def',row:4,col:1,ic:'halo',sh:'정오',name:'그림자 없는 시간',active:true,cost:20,cd:40,max:20,pre:['refill','thread'],syn:[['refill',2],['veil',2]],synEffect:'지속시간',
    desc:l=>(10+l*0.5).toFixed(1)+'초 동안 받는 피해 −'+pct(20+l)+' · 맞으면 둘레 110px에 빛이 터져 '+pct(120+l*12)+' 피해(0.5초에 한 번)'}),
  /* 패시브 — 새벽의 몸 */
  SK({id:'hookm',tab:'pas',row:0,col:0,ic:'hammer',name:'맨손',max:20,
    desc:l=>'기본 공격 피해 +'+(l*5)+'% · 기본 공격이 맞을 때마다 광 +'+(0.4+l*0.08).toFixed(1)}),
  SK({id:'noon',tab:'pas',row:0,col:2,ic:'flame',name:'손바닥의 정오',max:20,
    desc:l=>'장부문 없는 손바닥. 엷음이 줄어드는 속도 +'+pcD(l*1.5)+' · 받기 광 +'+l+'%'}),
  SK({id:'warmhand',tab:'pas',row:1,col:1,ic:'spark',name:'따뜻한 손',max:20,pre:['noon'],
    desc:l=>'받기('+KT.claim+') 재사용 −'+pcD(l*1.5)+' · 받을 때 새벽 HP +'+pcD(l*0.5)}),
  SK({id:'keen',tab:'pas',row:2,col:0,ic:'starfall',name:'새벽별',max:20,pre:['hookm'],
    desc:l=>'치명타 확률 +'+pcD(l*1.5)}),
  SK({id:'knot',tab:'pas',row:3,col:2,ic:'knotx',name:'매듭 묶기',max:20,pre:['warmhand'],
    desc:l=>'남은 매듭 하나당 새벽이 주는 피해 +'+pcD(l*0.2)+' · 받는 피해 −'+pcD(l*0.1)}),
  SK({id:'dayself',tab:'pas',row:4,col:1,ic:'orb',name:'내 빛',max:20,pre:['keen','knot'],
    desc:l=>'새벽의 모든 스킬 피해 +'+(l*3)+'%'}),
  /* 동료 버프 — 동료를 돕는 기술은 모두 여기. 「렌즈 한 줌」·「집행 표식」은 사이드 이야기를 마쳐야 열린다 */
  SK({id:'give1',tab:'sum',row:0,col:0,ic:'hand',sh:'한 결',name:'한 결 건넴',active:true,cost:0,cd:3,max:20,syn:[['chaing',3],['lend',2]],synEffect:'건넴 사거리',
    desc:l=>'고른 동료에게 '+(400+l*5)+'px 밖에서도 건넴 1회(빛 +1단) · 광 비용 −'+(30+l)+'%'}),
  SK({id:'share',tab:'sum',row:0,col:2,ic:'chainx',sh:'나눔',name:'몸빛 나눔',active:true,cost:14,cd:10,max:20,syn:[['remain',2]],synEffect:'보호막',
    desc:l=>'고른 동료에게 새벽 최대 HP의 '+Math.round(25+l*0.75)+'% 보호막 5초'}),
  SK({id:'chaing',tab:'sum',row:1,col:0,ic:'chain',sh:'줄',name:'건넴 줄',active:true,cost:0,cd:12,max:20,pre:['give1'],syn:[['give1',3]],synEffect:'광 비용 절감',
    desc:l=>'빛이 동료에서 동료로 튀며 최대 3명 +1단 · 광 비용 건넴 '+(1.5-l*0.01).toFixed(2)+'회분'}),
  SK({id:'carry',tab:'sum',row:1,col:1,ic:'tower',name:'멀리 닿는 빛',max:20,pre:['give1'],
    desc:l=>'건넴 사거리 +'+(l*8)+'px · 동료 빛이 썩기까지 +'+(l*2)+'%'}),
  SK({id:'lens',tab:'sum',row:0,col:1,ic:'eye',sh:'렌즈',name:'렌즈 한 줌',active:true,cost:0,cd:30,max:20,g2side:'lens',
    desc:l=>'고른 동료 빛 +1단 — 광을 쓰지 않고 엷어지지도 않는다 · 600px · 재사용 '+(30-l*0.5).toFixed(1)+'초'}),
  SK({id:'lend',tab:'sum',row:2,col:0,ic:'tflame',sh:'맞대기',name:'손등 맞대기',active:true,cost:18,cd:14,max:20,pre:['chaing'],syn:[['chaing',4],['give1',2]],synEffect:'동료 피해',
    desc:l=>'고른 동료와 손등을 맞대 6초 — 그 동료가 주는 피해 +'+(20+l*1.5).toFixed(1)+'% · 공격 빈도 +'+(10+l)+'%'}),
  SK({id:'remain',tab:'sum',row:2,col:1,ic:'lantern',name:'남은 불',max:20,pre:['carry'],
    desc:l=>'꺼진 동료를 '+KT.repay+'로 일으키는 시간 −'+(l*3)+'% · 일으키면 HP +'+(l*1.5).toFixed(1)+'% 더, 빛 1단으로 돌아온다'}),
  SK({id:'exec',tab:'sum',row:1,col:2,ic:'stamp',name:'집행 표식',max:20,pre:['lens'],g2side:'exec',
    desc:l=>KT.cmdFocus+' 집중으로 가리킨 적에 표식 6초 — 동료가 주는 피해 +'+(10+l*0.5).toFixed(1)+'%'}),
  SK({id:'echo',tab:'sum',row:3,col:1,ic:'shout',name:'되울림',max:20,pre:['remain'],
    desc:l=>'동료 고유 기술의 '+Math.round(5+l)+'%가 0.6초 뒤 위력 50%로 한 번 더'}),
  SK({id:'again',tab:'sum',row:4,col:1,ic:'bell',sh:'또 와',name:'또 와',active:true,cost:50,cd:120,max:20,pre:['lend','echo'],syn:[['lend',2],['chaing',2]],synEffect:'지속시간',
    desc:l=>(10+l*0.25).toFixed(1)+'초 동안 건넴 비용 0 · 엷음 증가 0 · 동료 빛 단계가 썩지 않음'})];
const G2_SKID=new Set(DAWN_SKILLS.map(s=>s.id));
const G2_BASE={giveRange:G2C.giveRange,decay:G2C.decay,recvCd:G2C.recvCd,reviveT:G2C.reviveT};
const G2_TABLBL={sum:'동료 버프'};
/* 일반 쪽에도 네 번째 탭 「동료 버프」(각성 쪽은 p9w 가 이미 넷) */
if(isSun2){SKILLS.seon=DAWN_SKILLS;const _tl=skTabLabel;skTabLabel=k=>G2_TABLBL[k]||_tl(k);
  const _dw=drawSkillWin;drawSkillWin=function(){if(S.skPage==='aw'||A()!==C.seon)return _dw();TABS.push(['sum','동료 버프']);try{return _dw();}finally{TABS.pop();}};}
const g2Rank=id=>rank(C.seon,id);
function g2ChName(id){const c=CHAPTERS.find(x=>x.id===id);return c?c.short:id;}
/* 초기화: 1탄처럼 기본 기술(첫빛 던지기) 1은 남긴다. 사이드 기술 잠금은 q8에서 더한다 */
const G2_KEYS0=()=>({A:'palm',S:null,X:null,C:null,A2:null,S2:null,X2:null,C2:null});
function g2RefundSkills(ch){const n=Object.values(ch.sk||{}).reduce((a,b)=>a+b,0)-(ch.sk&&ch.sk.palm>0?1:0);ch.sk={palm:1};ch.keys=G2_KEYS0();ch.spFree=(ch.spFree||0)+n;return n;}
{const _rs=resetSkills;resetSkills=function(){if(!isSun2)return _rs();const ch=A();keepResourceRatio(ch,()=>{g2RefundSkills(ch);ch.buf=ch.buf.lastCD?{lastCD:ch.buf.lastCD}:{};});
  S.skSel='palm';S.skPage='base';S.skTab='atk';toast('무료 초기화 · 투자 SP 반환 (첫빛 던지기 1 유지)');save();};}
/* 저장 호환: 다시 설계하기 전 저장(skv 없음)은 새벽이 쓴 SP를 한 번 전부 돌려준다(각성 포함) */
const G2_SKV=2;
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();o.skv=G2_SKV;return o;};}
{const _ct=g2Continue;g2Continue=function(o){let n=0;if(o&&o.dawn&&!(o.skv>=G2_SKV)){o=Object.assign({},o,{dawn:Object.assign({},o.dawn),skv:G2_SKV});n=g2RefundSkills(o.dawn);}
  _ct(o);if(n>0){S.skSel='palm';S.skPage='base';S.skTab='atk';const t='새벽 스킬이 새로 바뀌었다 · 쓴 SP '+n+' 전부 반환 — 스킬 창('+KT.winSkill+')에서 다시 찍자';toast(t,6);logMsg(t,'#ffe08a');}};}
/* ---------- 사용 ---------- */
const g2BigFoe=e=>!!(e.boss||e.gb||e.g2boss||e.fboss||e.elite);
function g2SkFx(x,y,col,r1){vfx.push({k:'ring',col:col||'255,230,150',r0:6,r1:r1||40,t:0.4,T:0.4});burst(x,y,'#ffe7a8',12,70);}
function g2SkillCast(sid,ch,s,l){const m=selMate(),c=pc(),f=P.face,M2=b=>skMult(ch,s,b),map=M.id;
  switch(sid){
    /* 공격 */
    case 'palm':proj.push({skill:SkillElements.current(),x:c.x+f*8,y:P.y+9,vx:f*320,vy:0,life:0.8,mult:M2(160+l*14),hit:new Set(),pierce:1+Math.floor(l/5)});return true;
    case 'push':P.slashT=0.3;for(const k of [0,0.14])later(k,()=>{const hb={x:P.face>0?P.x+P.w-4:P.x-44,y:P.y-6,w:48,h:32};for(const e of live())if(overlap(hb,e))hitMob(e,M2(115+l*10),P.face*110);});return true;
    case 'dayray':for(const k of [0.05,0.25])later(k,()=>{const cc=pc(),hb={x:P.face>0?cc.x:cc.x-240,y:P.y-2,w:240,h:26};for(const e of live())if(overlap(hb,e))hitMob(e,M2(130+l*12),P.face*50);S.shake=Math.max(S.shake||0,2);});return true;
    case 'pull':{const R=180+l*4,L=live().map(e=>({e,dx:(e.x+e.w/2-c.x)*f})).filter(o=>o.dx>-10&&o.dx<R&&Math.abs(o.e.y+o.e.h-(P.y+P.h))<60).sort((a,b)=>a.dx-b.dx).slice(0,3).map(o=>o.e);
      if(!L.length){toast('손이 닿는 적이 앞에 없다',1.2);return false;}
      L.forEach((e,i)=>{const mak=e.mak>0;hitMob(e,M2(170+l*16),0);e.g2mark=S.time+3;if(e.gone||mak||g2BigFoe(e))return;e.x=c.x+f*(20+i*10)-e.w/2;e.vx=0;e.stun=Math.max(e.stun||0,1);burst(e.x+e.w/2,e.y+e.h/2,'#ffe7a8',8,60);});return true;}
    case 'circle':[80,140,200].forEach((r,i)=>later(i*0.3,()=>{if(M.id!==map)return;const cc=pc();for(const e of live())if(Math.hypot(e.x+e.w/2-cc.x,e.y+e.h/2-cc.y)<r){if(e.mak>0)g2MakHit(e,30+l,'원');else hitMob(e,M2(120+l*11),sign(e.x-P.x)*60);}}));return true;
    case 'sunrise':{const X=c.x+f*80,Y=P.y+P.h,hit=(r,v)=>{if(M.id!==map)return;for(const e of live())if(Math.abs(e.x+e.w/2-X)<r&&Math.abs(e.y+e.h-Y)<110)hitMob(e,v,0);};
      for(let i=1;i<=8;i++)later(i*0.25,()=>hit(90,M2(80+l*8)));later(2.15,()=>{hit(130,M2(360+l*34));if(M.id===map){S.shake=Math.max(S.shake||0,5);S.flash=0.15;}});return true;}
    /* 방어 */
    case 'veil':{const amt=Math.round(ch.st.hpMax*(20+l)/100*synergyScale(ch,s)),D=S.g2.dshield;S.g2.dshield={amt:Math.max(amt,D&&D.t>0?D.amt:0),t:12,T:12,sid};floats.push({x:P.x+5,y:P.y-12,t:'빛 껍질 '+amt,life:1,col:'#ffe7a8'});return true;}
    case 'fadeout':{const T=0.8+l*0.03,seen=new Set();P.inv=Math.max(P.inv,T);P.dashT=Math.max(P.dashT,0.3);P.vx=0;for(let i=0;i<7;i++)later(i*0.05,()=>{const hb={x:P.x-8,y:P.y-4,w:P.w+16,h:P.h+8};for(const e of live())if(!seen.has(e)&&overlap(hb,e)){seen.add(e);hitMob(e,M2(140+l*12),0);}});return true;}
    case 'thread':{S.g2.pullImm=S.time+5;const T=(2+l*0.05)*synergyScale(ch,s);for(const e of live())if(inRange(e,120,70)){hitMob(e,M2(70+l*6),0);if(e.gone)continue;e.stun=Math.max(e.stun||0,g2BigFoe(e)?1:T);e.vx=0;}return true;}
    case 'refill':{const k=synergyScale(ch,s)*ch.st.hpMax/100,heal=v=>{ch.hp=Math.min(ch.st.hpMax,ch.hp+v);};const v0=Math.round((12+l)*k);heal(v0);floats.push({x:P.x+5,y:P.y-10,t:'+'+v0+' HP',life:1,col:'#9cf29a'});
      for(let i=1;i<=5;i++)later(i,()=>{if(ch.hp>0)heal((5+l*0.5)*k/5);});S.g2.fade=Math.max(0,S.g2.fade-30);return true;}
    case 'noshade':ch.buf.noshade={sid,t:(10+l*0.5)*synergyScale(ch,s),red:20+l,m:M2(120+l*12),cd:0};return true;
    /* 동료 버프 */
    case 'give1':{if(!m||m.down){toast('건넬 동료가 없다',1.2);return false;}const ok=g2GiveShort({range:(400+l*5)*synergyScale(ch,s),costMul:0.7-l*0.01,free:true});if(ok)g2fx.push({k:'beam',to:m,t:0.5,T:0.5});return ok;}
    case 'share':{if(!m||m.down){toast('고른 동료가 없다',1.2);return false;}if(Math.abs(m.x-P.x)>420){toast(m.d.name+'이(가) 너무 멀다',1.2);return false;}
      m.shield={amt:Math.round(ch.st.hpMax*(0.25+l*0.0075)*synergyScale(ch,s)),t:5};g2fx.push({k:'beam',to:m,t:0.4,T:0.4});floats.push({x:m.x+5,y:m.y-18,t:'몸빛 '+m.shield.amt,life:1,col:'#ffe7a8'});return true;}
    case 'chaing':{const L=mates.filter(o=>!o.down&&o.stage<3);if(!L.length){toast('빛을 더 받을 동료가 없다',1.2);return false;}
      const mx=Lmx(ch),cost=Math.max(G2C.giveMin,mx*G2C.giveCost)*(1.5-l*0.01)/synergyScale(ch,s)*g2GiveCostMul();if(cost>0){if(ch.L<cost){S.g2.fade=Math.min(100,S.g2.fade+G2C.fadeGive);}else ch.L-=cost;}
      L.slice(0,3).forEach((o,i)=>later(i*0.15,()=>{o.stage=Math.min(3,o.stage+1);o.decayT=G2C.decay;g2fx.push({k:'beam',to:o,t:0.35,T:0.35});floats.push({x:o.x+5,y:o.y-20,t:'빛 '+o.stage+'단',life:1,col:'#ffe08a'});}));
      S.g2.lastGive=S.time;S.g2.stats.gives+=L.length;if(S.g2.fade>=100)g2FadeIn();return true;}
    case 'lend':{if(!m||m.down){toast('고른 동료가 없다',1.2);return false;}if(Math.abs(m.x-P.x)>420){toast(m.d.name+'이(가) 너무 멀다',1.2);return false;}
      m.lendT=6;m.lendP=(0.2+l*0.015)*synergyScale(ch,s);m.lendA=0.1+l*0.01;g2fx.push({k:'beam',to:m,t:0.45,T:0.45});
      floats.push({x:m.x+5,y:m.y-20,t:'손등 맞대기 · +'+Math.round(m.lendP*100)+'%',life:1.1,col:'#ffd27a'});return true;}
    case 'again':S.g2.againT=(10+l*0.25)*synergyScale(ch,s);g2Banner('또 와 · '+S.g2.againT.toFixed(1)+'초');g2SkFx(c.x,c.y,'255,214,120',90);return true;}
  return false;}
{const _us=useSkill;useSkill=function(slot){if(!g2On())return _us(slot);const ch=A(),sid=ch.keys[slot];if(!sid||!G2_SKID.has(sid))return _us(slot);
  if(S.g2.pov&&S.g2.pov!=='dawn'){toast('지금은 새벽이 아니다',1.2);return;}
  const s=skDef(ch,sid),l=rank(ch,sid);if(!l)return;if((ch.cd[sid]||0)>0)return;if(S.g2.fade>=100){toast('엷어져서 쓸 수 없다',1.2);return;}
  const cost=skillCost(ch,s);if(cost>0&&ch.L<cost){toast('광이 모자라다',1.2);return;}
  if(!SkillElements.scope(SkillElements.spec(ch,s),()=>g2SkillCast(sid,ch,s,l)))return;if(cost>0)trySpend(ch,cost);ch.cd[sid]=skCdAt(ch,s);P.castT=0.24;S.g2.stats.skills++;};}
/* ---------- 패시브 ---------- */
/* 새벽이 주는 피해: 스킬은 「내 빛」, 모든 공격은 「매듭 묶기」 · 각성 기술이 켜는 「타오름」(ch.buf.dawnUp, q9) */
{const _sm=skMult;skMult=function(ch,s,b){const v=_sm(ch,s,b);return g2On()&&ch===C.seon?v*(1+g2Rank('dayself')*0.03):v;};}
{const _hm=hitMob;hitMob=function(e,mult,kb,tag){if(!g2On()||!e||e.gone||P.cur!=='seon'||S.g2.pov&&S.g2.pov!=='dawn')return _hm(e,mult,kb,tag);
  const up=C.seon.buf.dawnUp,h0=e.hp,k=1+S.g2.knots*g2Rank('knot')*0.002;const r=_hm(e,mult*k*(up&&up.t>0?1+up.p/100:1),kb,tag);
  if(g2Rank('hookm')&&!tag&&!SkillElements.current()&&P.atkT>0&&e.hp<h0)C.seon.L=Math.min(Lmx(C.seon),C.seon.L+0.4+g2Rank('hookm')*0.08);return r;};}
/* 새벽이 받는 피해: 매듭 묶기 · 그림자 없는 시간(되받아치는 빛) */
{const _hp=hurtPlayer;hurtPlayer=function(d,fx,un,ev){if(!g2On()||G2_HIT||P.inv>0||P.dashT>0||S.state!=='play')return _hp(d,fx,un,ev);
  d*=1-S.g2.knots*g2Rank('knot')*0.001;const N=C.seon.buf.noshade;
  if(N&&N.t>0){d*=1-N.red/100;if(!(N.cd>S.time)){N.cd=S.time+0.5;const c=pc();vfx.push({k:'ring',col:'255,240,190',r0:10,r1:110,t:0.35,T:0.35});
    SkillElements.scope({type:'area',el:'sun',scale:1,owner:C.seon},()=>{for(const e of live())if(Math.hypot(e.x+e.w/2-c.x,e.y+e.h/2-c.y)<110)hitMob(e,N.m,sign(e.x-P.x)*80);});}}
  return _hp(d,fx,un,ev);};}
/* 엷은 걸음: 대시 재사용 · 회피율 */
{const _up=updatePlayer;updatePlayer=function(dt){const b=P.dashCD;_up(dt);if(g2On()&&g2Rank('step2')&&P.dashCD>b)P.dashCD*=1-g2Rank('step2')*0.015;};}
{const _cl=calc;calc=function(ch){const r=_cl(ch);if(typeof g2On==='function'&&g2On()&&ch===C.seon&&ch.st&&g2Rank('step2'))ch.st.evasion=Math.min(50,ch.st.evasion+g2Rank('step2')*0.4);return r;};}
g2GiveCostMul=function(){return S.g2&&S.g2.againT>0?0:1;};
{const _rc=g2Receive;g2Receive=function(){const b=G2C.recvPct;G2C.recvPct=b*(1+g2Rank('noon')*0.01);try{_rc();}finally{G2C.recvPct=b;}};}
{const _pt=g2PartyTick;g2PartyTick=function(dt){const G=S.g2,base=5;G2C.fadeRegen=base*(1+g2Rank('noon')*0.015);
  if(G.againT>0){G.againT-=dt;for(const m of mates)if(m.stage>0)m.decayT=G2C.decay;}
  for(const m of mates)if(m.shield){m.shield.t-=dt;if(m.shield.t<=0||m.shield.amt<=0)m.shield=null;}
  for(const m of mates)if(m.lendT>0){m.lendT-=dt;if(!m.down)m.atkCd-=dt*(m.lendA||0);}
  G2C.giveRange=G2_BASE.giveRange+g2Rank('carry')*8;G2C.decay=G2_BASE.decay*(1+g2Rank('carry')*0.02);G2C.recvCd=G2_BASE.recvCd*(1-g2Rank('warmhand')*0.015);G2C.reviveT=G2_BASE.reviveT*(1-g2Rank('remain')*0.03);
  _pt(dt);C.seon.claimCD=G.recvCd;};}
let G2_ECHO=1;
{const _md=mateDmg;mateDmg=function(m,mult,e){const v=_md(m,mult,e);return m&&m.lendT>0?Math.max(1,Math.round(v*(1+(m.lendP||0)))):v;};}
{const _mr=mateRise;mateRise=function(m,pct){const r=g2On()?g2Rank('remain'):0;_mr(m,pct+(r?r*0.015:0));if(r&&!m.down){m.stage=1;m.decayT=G2C.decay;}};}
{const _rc=g2Receive;g2Receive=function(){const k=S.g2.knots,cd=S.g2.recvCd;_rc();const w=g2Rank('warmhand');if(w&&S.g2.knots<k&&!(cd>0))C.seon.hp=Math.min(C.seon.st.hpMax,C.seon.hp+Math.round(C.seon.st.hpMax*w*0.005));};}
{const _md=mateDmg;mateDmg=function(m,mult,e){return Math.max(1,Math.round(_md(m,mult,e)*G2_ECHO));};}
{const _ms=mateSkill;mateSkill=function(m,forced){const ok=_ms(m,forced);if(ok&&G2_ECHO===1&&g2Rank('echo')&&Math.random()*100<5+g2Rank('echo')){
    later(0.6,()=>{if(m.down)return;const st=m.stage,cd=m.skillCd;m.stage=Math.max(2,st+1);m.skillCd=0;G2_ECHO=0.5;try{_ms(m,true);}finally{G2_ECHO=1;m.stage=st;m.skillCd=cd;}floats.push({x:m.x+5,y:m.y-26,t:'되울림',life:0.8,col:'#c8d8ff'});});}return ok;};}
/* 손등 맞대기 · 보호막 그림 */
{const _dm=drawMates;drawMates=function(cam){_dm(cam);for(const m of mates)if(m.lendT>0&&!m.down){const X=Math.round(m.x+m.w/2-cam.x),Y=Math.round(m.y-cam.y);for(let i=0;i<3;i++){const a=S.time*4+i*2.1;g.fillStyle='rgba(255,210,122,'+(0.5+0.3*Math.sin(a*2))+')';g.fillRect(X+Math.round(Math.cos(a)*10)-2,Y+4+Math.round(Math.sin(a)*4)-2,4,4);}}
  for(const m of mates)if(m.shield&&!m.down){const X=Math.round(m.x+m.w/2-cam.x),Y=Math.round(m.y+m.h/2-cam.y);g.strokeStyle='rgba(255,230,150,'+(0.4+0.3*Math.sin(S.time*6))+')';g.beginPath();g.arc(X,Y,14,0,7);g.stroke();}};}
/* HUD 아래 칸 이름 */
if(isSun2){HUD_DR=['받기','건네기'];HUD_SHOW_H=false;}
