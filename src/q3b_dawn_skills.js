/* ===== 2탄 M2 · 새벽 스킬 트리 (기획서 v1.5 8-4) =====
   1탄 SK() 정의·K 창을 그대로 쓰되 2탄에서는 SKILLS.seon 자리에 새벽 목록을 넣는다. 피해 기술은 거의 없고 건넴을 싸게·멀리·여럿에게 하는 기술이 중심.
   1탄 세온·브란과 같은 틀: 탭마다 6개, 줄 레벨(ROW_LV) · 선행(pre) · 시너지(syn). SP 규칙도 1탄 그대로(레벨업 +3, 장 +1). */
const DAWN_SKILLS=[
  /* 건넴 — 1탄 세온 공격 줄과 같은 모양: 두 갈래가 3단을 거쳐 맨 아래 하나로 모인다 */
  SK({id:'give1',tab:'atk',row:0,col:0,ic:'hand',sh:'한 결',name:'한 결 건넴',active:true,cost:0,cd:3,max:20,syn:[['chaing',3],['lend',2]],synEffect:'건넴 사거리',
    desc:l=>'고른 동료에게 '+(400+l*5)+'px 밖에서도 건넴 1회(빛 +1단) · 광 비용 −'+(30+l)+'%'}),
  SK({id:'pull',tab:'atk',row:0,col:2,ic:'pull',sh:'끌기',name:'끌어오는 손',active:true,cost:10,cd:8,max:20,syn:[['twolamp',3]],synEffect:'끌기 거리',
    desc:l=>'앞 '+(180+l*4)+'px 안의 작은 적·고임 방울 하나를 고른 동료 앞으로 끌어와 1초 묶음'}),
  SK({id:'chaing',tab:'atk',row:1,col:0,ic:'chain',sh:'줄',name:'건넴 줄',active:true,cost:0,cd:12,max:20,pre:['give1'],syn:[['give1',3]],synEffect:'광 비용 절감',
    desc:l=>'빛이 동료에서 동료로 튀며 최대 3명 +1단 · 광 비용 건넴 '+(1.5-l*0.01).toFixed(2)+'회분'}),
  SK({id:'twolamp',tab:'atk',row:2,col:2,ic:'tower',sh:'둘의 등',name:'둘이 켜는 등',active:true,cost:30,cd:15,max:20,pre:['pull'],syn:[['pull',4],['give1',3]],synEffect:'기둥 위력',
    desc:l=>'고른 동료와 빛 기둥 — 주변 고임막 −'+(40+l)+', 적에게 동료 공격 ×'+(4+l*0.1).toFixed(1)}),
  SK({id:'lend',tab:'atk',row:3,col:0,ic:'spark',sh:'맞대기',name:'손등 맞대기',active:true,cost:18,cd:14,max:20,pre:['chaing'],syn:[['chaing',4],['give1',2]],synEffect:'동료 피해',
    desc:l=>'고른 동료와 손등을 맞대 6초 — 그 동료가 주는 피해 +'+(20+l*1.5).toFixed(1)+'% · 공격 빈도 +'+(10+l)+'%'}),
  SK({id:'again',tab:'atk',row:4,col:1,ic:'sun',sh:'또 와',name:'또 와',active:true,cost:50,cd:120,max:20,pre:['lend','twolamp'],syn:[['lend',2],['chaing',2]],synEffect:'지속시간',
    desc:l=>(10+l*0.25).toFixed(1)+'초 동안 건넴 비용 0 · 엷음 증가 0 · 동료 빛 단계가 썩지 않음'}),
  /* 매듭 — 지키는 줄. 「렌즈 한 줌」·「집행 표식」은 사이드 이야기를 마쳐야 열린다 */
  SK({id:'share',tab:'def',row:0,col:0,ic:'shield',sh:'나눔',name:'몸빛 나눔',active:true,cost:14,cd:10,max:20,syn:[['thread',3],['remain',2]],synEffect:'보호막',
    desc:l=>'고른 동료에게 새벽 최대 HP의 '+Math.round(25+l*0.75)+'% 보호막 5초'}),
  SK({id:'lens',tab:'def',row:0,col:2,ic:'eye',sh:'렌즈',name:'렌즈 한 줌',active:true,cost:0,cd:30,max:20,g2side:'lens',
    desc:l=>'고른 동료 빛 +1단 — 광을 쓰지 않고 엷어지지도 않는다 · 600px · 재사용 '+(30-l*0.5).toFixed(1)+'초'}),
  SK({id:'thread',tab:'def',row:1,col:0,ic:'loop',sh:'매듭 실',name:'매듭 실',active:true,cost:0,cd:20,max:20,pre:['share'],syn:[['share',3]],synEffect:'묶는 시간',
    desc:l=>'매듭 하나를 실로 풀어 주변 적 '+(3+l*0.05).toFixed(1)+'초 묶기 + 파티 당김 면역 5초'}),
  SK({id:'exec',tab:'def',row:2,col:2,ic:'stamp',name:'집행 표식',max:20,pre:['lens'],g2side:'exec',
    desc:l=>'F 집중으로 가리킨 적에 표식 6초 — 동료가 주는 피해 +'+(10+l*0.5).toFixed(1)+'%'}),
  SK({id:'circle',tab:'def',row:3,col:0,ic:'arc',sh:'원',name:'넓어지는 원',active:true,cost:35,cd:18,max:20,pre:['thread'],syn:[['thread',4],['share',2]],synEffect:'막 깎기',
    desc:l=>'원형 파동 3단 — 고임막 각 −'+(30+l)+' ×3, 동료 전원 빛 썩는 시간 처음으로'}),
  SK({id:'remain',tab:'def',row:4,col:1,ic:'flame',name:'남은 불',max:20,pre:['circle','exec'],
    desc:l=>'꺼진 동료를 R로 일으키는 시간 −'+(l*3)+'% · 일으키면 HP +'+(l*1.5).toFixed(1)+'% 더, 빛 1단으로 돌아온다'}),
  /* 손바닥 — 1탄 패시브 줄과 같은 모양 */
  SK({id:'noon',tab:'pas',row:0,col:0,ic:'feather',name:'손바닥의 정오',max:20,
    desc:l=>'장부문 없는 손바닥. 엷음이 줄어드는 속도 +'+(l*1.5).toFixed(1)+'% · 받기 광 +'+l+'%'}),
  SK({id:'knot',tab:'pas',row:0,col:2,ic:'bell',name:'매듭 묶기',max:20,
    desc:l=>'남은 매듭 하나당 파티 받는 피해 −'+(l*0.075).toFixed(2)+'% · 받기 광 +'+(l*0.5).toFixed(1)+'%'}),
  SK({id:'warmhand',tab:'pas',row:1,col:1,ic:'heart',name:'따뜻한 손',max:20,pre:['knot'],
    desc:l=>'받기(D) 재사용 −'+(l*1.5).toFixed(1)+'% · 받을 때 새벽 HP +'+(l*0.5).toFixed(1)+'%'}),
  SK({id:'step2',tab:'pas',row:2,col:0,ic:'boot',name:'엷은 걸음 · 둘',max:20,pre:['noon'],
    desc:l=>'대시로 지나간 동료의 빛 썩는 시간 처음으로 · 대시 재사용 −'+(l*1.5).toFixed(1)+'%'}),
  SK({id:'carry',tab:'pas',row:3,col:2,ic:'beam',name:'멀리 닿는 빛',max:20,pre:['warmhand'],
    desc:l=>'건넴 사거리 +'+(l*8)+'px · 동료 빛이 썩기까지 +'+(l*2)+'%'}),
  SK({id:'echo',tab:'pas',row:4,col:1,ic:'shout',name:'되울림',max:20,pre:['step2','carry'],
    desc:l=>'동료 고유 기술의 '+Math.round(5+l)+'%가 0.6초 뒤 위력 50%로 한 번 더'})];
/* 2탄은 각성이 없으니 줄 레벨을 이야기 길이(Lv1→60)에 맞춰 넓힌다 (1탄 산출물엔 이 파일이 없다) */
if(isSun2){ROW_LV.splice(0,ROW_LV.length,1,6,14,26,42);TABS[0][1]='건넴';TABS[1][1]='매듭';TABS[2][1]='손바닥';}
const G2_SKID=new Set(DAWN_SKILLS.map(s=>s.id));
const G2_BASE={giveRange:G2C.giveRange,decay:G2C.decay,recvCd:G2C.recvCd,reviveT:G2C.reviveT};
const G2_TABLBL={atk:'건넴',def:'매듭',pas:'손바닥'};
if(isSun2){SKILLS.seon=DAWN_SKILLS;const _tl=skTabLabel;skTabLabel=k=>G2_TABLBL[k]||_tl(k);}
const g2Rank=id=>rank(C.seon,id);
function g2ChName(id){const c=CHAPTERS.find(x=>x.id===id);return c?c.short:id;}
/* 배우기 규칙은 1탄 그대로(줄 레벨 · 선행 · 레벨당 한 점) — 사이드 기술 잠금만 q8에서 더한다 */
{const _rs=resetSkills;resetSkills=function(){if(!isSun2)return _rs();const ch=A();keepResourceRatio(ch,()=>{const n=Object.values(ch.sk).reduce((a,b)=>a+b,0);ch.sk={};ch.spFree+=n;
  ch.keys={A:null,S:null,X:null,C:null,A2:null,S2:null,X2:null,C2:null};ch.buf=ch.buf.lastCD?{lastCD:ch.buf.lastCD}:{};});S.skSel='give1';S.skPage='base';S.skTab='atk';toast('무료 초기화 · 투자 SP 반환');save();};}
/* ---------- 사용 ---------- */
function g2SkFx(x,y,col,r1){vfx.push({k:'ring',col:col||'255,230,150',r0:6,r1:r1||40,t:0.4,T:0.4});burst(x,y,'#ffe7a8',12,70);}
function g2SkillCast(sid,ch,s,l){const m=selMate(),c=pc(),f=P.face;
  switch(sid){
    case 'give1':{if(!m||m.down){toast('건넬 동료가 없다',1.2);return false;}const ok=g2GiveShort({range:(400+l*5)*synergyScale(ch,s),costMul:0.7-l*0.01,free:true});if(ok)g2fx.push({k:'beam',to:m,t:0.5,T:0.5});return ok;}
    case 'share':{if(!m||m.down){toast('고른 동료가 없다',1.2);return false;}if(Math.abs(m.x-P.x)>420){toast(m.d.name+'이(가) 너무 멀다',1.2);return false;}
      m.shield={amt:Math.round(ch.st.hpMax*(0.25+l*0.0075)*synergyScale(ch,s)),t:5};g2fx.push({k:'beam',to:m,t:0.4,T:0.4});floats.push({x:m.x+5,y:m.y-18,t:'몸빛 '+m.shield.amt,life:1,col:'#ffe7a8'});return true;}
    case 'pull':{const R=(180+l*4)*synergyScale(ch,s);let tg=null,bd=R;for(const e of live()){if(e.g2boss||e.gb||e.elite)continue;const dx=(e.x+e.w/2-c.x)*f;if(dx>-10&&dx<bd&&Math.abs(e.y+e.h-(P.y+P.h))<60){bd=dx;tg=e;}}
      if(!tg){toast('끌어올 작은 적이 앞에 없다',1.2);return false;}const to=m&&!m.down?m:{x:P.x,y:P.y,face:f};tg.x=to.x+(to.face||1)*26;tg.y=to.y+to.h-tg.h||to.y;tg.vx=0;tg.stun=Math.max(tg.stun||0,1);
      vfx.push({k:'line',x:tg.x+tg.w/2,y:tg.y+tg.h/2,t:0.3,T:0.3});burst(tg.x+tg.w/2,tg.y+tg.h/2,'#ffe7a8',10,60);tg.g2mark=S.time+3;return true;}
    case 'chaing':{const L=mates.filter(o=>!o.down&&o.stage<3);if(!L.length){toast('빛을 더 받을 동료가 없다',1.2);return false;}
      const mx=Lmx(ch),cost=Math.max(G2C.giveMin,mx*G2C.giveCost)*(1.5-l*0.01)/synergyScale(ch,s)*g2GiveCostMul();if(cost>0){if(ch.L<cost){S.g2.fade=Math.min(100,S.g2.fade+G2C.fadeGive);}else ch.L-=cost;}
      L.slice(0,3).forEach((o,i)=>later(i*0.15,()=>{o.stage=Math.min(3,o.stage+1);o.decayT=G2C.decay;g2fx.push({k:'beam',to:o,t:0.35,T:0.35});floats.push({x:o.x+5,y:o.y-20,t:'빛 '+o.stage+'단',life:1,col:'#ffe08a'});}));
      S.g2.lastGive=S.time;S.g2.stats.gives+=L.length;if(S.g2.fade>=100)g2FadeIn();return true;}
    case 'twolamp':{if(!m||m.down){toast('고른 동료가 없다',1.2);return false;}const X=m.x+m.w/2,Y=m.y+m.h;g2fx.push({k:'pillar',x:X,y:Y,t:1,T:1});S.shake=3;
      for(const e of live())if(Math.abs(e.x+e.w/2-X)<100&&Math.abs(e.y+e.h-Y)<80){if(e.mak>0)g2MakHit(e,(40+l)*synergyScale(ch,s),'둘의 등');else hitMobBy(e,mateDmg(m,(4+l*0.1)*synergyScale(ch,s),e),m,0);}return true;}
    case 'lend':{if(!m||m.down){toast('고른 동료가 없다',1.2);return false;}if(Math.abs(m.x-P.x)>420){toast(m.d.name+'이(가) 너무 멀다',1.2);return false;}
      m.lendT=6;m.lendP=(0.2+l*0.015)*synergyScale(ch,s);m.lendA=0.1+l*0.01;g2fx.push({k:'beam',to:m,t:0.45,T:0.45});
      floats.push({x:m.x+5,y:m.y-20,t:'손등 맞대기 · +'+Math.round(m.lendP*100)+'%',life:1.1,col:'#ffd27a'});return true;}
    case 'again':S.g2.againT=(10+l*0.25)*synergyScale(ch,s);g2Banner('또 와 · '+S.g2.againT.toFixed(1)+'초');g2SkFx(c.x,c.y,'255,214,120',90);return true;
    case 'thread':{if(S.g2.knots<=0){toast('풀 매듭이 없다',1.2);return false;}S.g2.knots--;S.g2.pullImm=S.time+5;let n=0;
      for(const e of live())if(inRange(e,120,70)){e.stun=Math.max(e.stun||0,e.g2boss||e.gb?1:(3+l*0.05)*synergyScale(ch,s));e.vx=0;n++;}g2SkFx(c.x,c.y,'255,226,160',120);g2Banner('매듭 실 · '+n);return true;}
    case 'circle':{[80,140,200].forEach((r,i)=>later(i*0.3,()=>{vfx.push({k:'ring',col:'255,220,150',r0:r-30,r1:r,t:0.35,T:0.35});
        for(const e of live()){const d=Math.hypot(e.x+e.w/2-c.x,e.y+e.h/2-c.y);if(d<r&&d>=r-80&&e.mak>0)g2MakHit(e,(30+l)*synergyScale(ch,s),'원');}}));
      for(const o of mates)if(o.stage>0)o.decayT=G2C.decay;return true;}}
  return false;}
{const _us=useSkill;useSkill=function(slot){if(!g2On())return _us(slot);const ch=A(),sid=ch.keys[slot];if(!sid||!G2_SKID.has(sid))return _us(slot);
  if(S.g2.pov&&S.g2.pov!=='dawn'){toast('지금은 새벽이 아니다',1.2);return;}
  const s=skDef(ch,sid),l=rank(ch,sid);if(!l)return;if((ch.cd[sid]||0)>0)return;if(S.g2.fade>=100){toast('엷어져서 쓸 수 없다',1.2);return;}
  const cost=skillCost(ch,s);if(cost>0&&ch.L<cost){toast('광이 모자라다',1.2);return;}
  if(!g2SkillCast(sid,ch,s,l))return;if(cost>0)trySpend(ch,cost);ch.cd[sid]=skCdAt(ch,s);P.castT=0.24;S.g2.stats.skills++;};}
/* ---------- 패시브 ---------- */
g2PartyDR=function(){return 1-(S.g2?S.g2.knots:0)*g2Rank('knot')*0.00075;};
g2GiveCostMul=function(){return S.g2&&S.g2.againT>0?0:1;};
{const _rc=g2Receive;g2Receive=function(){const b=G2C.recvPct;G2C.recvPct=b*(1+g2Rank('noon')*0.01+g2Rank('knot')*0.005);try{_rc();}finally{G2C.recvPct=b;}};}
{const _pt=g2PartyTick;g2PartyTick=function(dt){const G=S.g2,base=5;G2C.fadeRegen=base*(1+g2Rank('noon')*0.015);
  if(G.againT>0){G.againT-=dt;for(const m of mates)if(m.stage>0)m.decayT=G2C.decay;}
  for(const m of mates)if(m.shield){m.shield.t-=dt;if(m.shield.t<=0||m.shield.amt<=0)m.shield=null;}
  for(const m of mates)if(m.lendT>0){m.lendT-=dt;if(!m.down)m.atkCd-=dt*(m.lendA||0);}
  G2C.giveRange=G2_BASE.giveRange+g2Rank('carry')*8;G2C.decay=G2_BASE.decay*(1+g2Rank('carry')*0.02);G2C.recvCd=G2_BASE.recvCd*(1-g2Rank('warmhand')*0.015);G2C.reviveT=G2_BASE.reviveT*(1-g2Rank('remain')*0.03);
  if(g2Rank('step2')&&P.dashT>0)for(const m of mates)if(m.stage>0&&!m.down&&overlap(P,m))m.decayT=G2C.decay;
  _pt(dt);C.seon.claimCD=G.recvCd;};}
let G2_ECHO=1;
{const _md=mateDmg;mateDmg=function(m,mult,e){const v=_md(m,mult,e);return m&&m.lendT>0?Math.max(1,Math.round(v*(1+(m.lendP||0)))):v;};}
{const _mr=mateRise;mateRise=function(m,pct){const r=g2On()?g2Rank('remain'):0;_mr(m,pct+(r?r*0.015:0));if(r&&!m.down){m.stage=1;m.decayT=G2C.decay;}};}
{const _rc=g2Receive;g2Receive=function(){const k=S.g2.knots,cd=S.g2.recvCd;_rc();const w=g2Rank('warmhand');if(w&&S.g2.knots<k&&!(cd>0))C.seon.hp=Math.min(C.seon.st.hpMax,C.seon.hp+Math.round(C.seon.st.hpMax*w*0.005));};}
{const _md=mateDmg;mateDmg=function(m,mult,e){return Math.max(1,Math.round(_md(m,mult,e)*G2_ECHO));};}
{const _ms=mateSkill;mateSkill=function(m,forced){const ok=_ms(m,forced);if(ok&&G2_ECHO===1&&g2Rank('echo')&&Math.random()*100<5+g2Rank('echo')){
    later(0.6,()=>{if(m.down)return;const st=m.stage,cd=m.skillCd;m.stage=Math.max(2,st+1);m.skillCd=0;G2_ECHO=0.5;try{_ms(m,true);}finally{G2_ECHO=1;m.stage=st;m.skillCd=cd;}floats.push({x:m.x+5,y:m.y-26,t:'되울림',life:0.8,col:'#c8d8ff'});});}return ok;};}
/* 둘이 켜는 등 기둥 · 손등 맞대기 그림 */
{const _dm=drawMates;drawMates=function(cam){_dm(cam);for(const m of mates)if(m.lendT>0&&!m.down){const X=Math.round(m.x+m.w/2-cam.x),Y=Math.round(m.y-cam.y);for(let i=0;i<3;i++){const a=S.time*4+i*2.1;g.fillStyle='rgba(255,210,122,'+(0.5+0.3*Math.sin(a*2))+')';g.fillRect(X+Math.round(Math.cos(a)*10)-2,Y+4+Math.round(Math.sin(a)*4)-2,4,4);}}for(const f of g2fx)if(f.k==='pillar'){const a=f.t/f.T,X=Math.round(f.x-cam.x),Y=Math.round(f.y-cam.y);g.fillStyle='rgba(255,226,150,'+(0.45*a)+')';g.fillRect(X-8,Y-140,16,140);g.fillStyle='rgba(255,250,220,'+(0.7*a)+')';g.fillRect(X-2,Y-140,4,140);}
  for(const m of mates)if(m.shield&&!m.down){const X=Math.round(m.x+m.w/2-cam.x),Y=Math.round(m.y+m.h/2-cam.y);g.strokeStyle='rgba(255,230,150,'+(0.4+0.3*Math.sin(S.time*6))+')';g.beginPath();g.arc(X,Y,14,0,7);g.stroke();}};}
/* HUD 아래 칸 이름 */
if(isSun2){HUD_DR=['받기','건네기'];HUD_SHOW_H=false;}
if(isSun2)AW_TABS.length=0;/* 2탄 새벽은 1탄 각성 탭이 없다 */
