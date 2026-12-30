/* ===== 2탄 M3 · 동료 넷 · 손님 둘 · 동료 관리 창(H) · 용병 장비 (기획서 v1.5 3-2 · 3-3 · 7-4 · 7-6 · 8-6 · 10-4) =====
   로스터(S.g2.rost)는 함께하는 동료 전부, 편성(S.g2.party)은 그중 칸 수(S.g2.cap)만큼. 손님(세라핀·하제)은 장이 정하고 로스터에 들지 않는다.
   용병 장비는 type:'mgear'(새벽 장비와 다른 분류) · 칸 mw(무기)·mc(옷)·mk(정표) · 동료 가방 S.inv.mate(배열 48칸). */
Object.assign(MATES,{
  ina:{name:'이나·에코',role:'ranged',hp:85,atk:72,range:200,cd:0.85,art:'ina',col:'#a8dcff',wk:'tidebow',coat:'light',
    skill:{name:'따라 하기',cd:9},say:{skill:'에코, 따라 해.',call:'새벽 씨.',low:'물약이 없어.'}},
  goram:{name:'고람',role:'tank',hp:175,atk:46,range:30,cd:1.15,art:'goram',col:'#ffb070',wk:'hammer',coat:'heavy',noMak:true,
    skill:{name:'불을 나누자',cd:14},say:{skill:'불을 나누자.',call:'얘야.',low:'약이 떨어졌다.'}},
  haze:{name:'하제',role:'guest',guest:true,hp:70,atk:34,range:120,cd:1.1,art:'haze',col:'#ffd890',
    skill:{name:'렌즈 박자',cd:12},say:{skill:'한 박자.',call:'…',low:'…'}},
  serafin:{name:'세라핀',role:'guest',guest:true,hp:95,atk:42,range:130,cd:1,art:'serafin',col:'#c8b4ff',
    skill:{name:'흘림꾼 명단',cd:12},say:{skill:'적었어.',call:'테사.',low:'…'}}});
Object.assign(MATES.miru,{wk:'orb',coat:'light'});MATES.miru.skill.name='몸빛 덮개';Object.assign(MATES.tesa,{wk:'ledger',coat:'light'});
const G2_ROLE={support:'서포트',debuff:'디버퍼',ranged:'원거리',tank:'탱커',guest:'손님'};
const G2_SKDESC={miru:'파티 전원(새벽 포함) 보호막(최대 HP 20%) 6초 · 추위를 막는다 · HP 50% 아래 아군 회복',tesa:'앞 고임의 막 −30% · 8초 동안 받는 피해 +20% · 갇힌 이름을 읽는다',
  ina:'3초 안에 다른 동료가 쓴 기술을 에코가 60%로 한 번 더 · 없으면 물살 화살 다섯 발',goram:'6초 도발 + 버팀(받는 피해 −40%, 밀리지 않음) · 추위를 녹인다 · 고임 막은 못 깎는다',
  haze:'렌즈 박자 — 5초 동안 동료 공격 +15%, 박자에 맞은 공격 2배 · 공격 속도 +20%',serafin:'흘림꾼 명단 — 앞의 적과 곁의 둘(최대 3)에 표식 8초: 받는 피해 +20%, 고임 막 −15%'};

/* ---------- 용병 장비 (8-6) ---------- */
const G2M_TIER={1:{lv:1,nm:'견습',atk:8,hp:10,def:3,price:400},2:{lv:10,nm:'잉크골',atk:16,hp:18,def:5,price:2600},3:{lv:20,nm:'긴 밤',atk:26,hp:28,def:8,price:7800}};
const G2M_WK={orb:{nm:'몸빛 구슬',who:'miru'},ledger:{nm:'장부',who:'tesa'},tidebow:{nm:'물살 활',who:'ina'},hammer:{nm:'망치',who:'goram'},lensblade:{nm:'렌즈 날',who:'kkotdam'}};
const G2M_SETNM={2:'잉크골 살림',3:'긴 밤 배급'};
/* 단계 세트 효과: {단계:{낀 개수:[더할 값, 글]}}. 4~6단계는 q10, 7·8단계는 q31이 더한다.
   pot 물약 회복 % · recvHp 받기 때 HP % · decayUp 빛이 썩는 시간 +초 · hold 쓰러질 피해를 버티고 남는 HP % · echoHit 기본 공격 4번째마다 피해 +% · skup 고유 기술 위력 % · grace 썩기 직전 유예 초 */
const G2M_SETFX={2:{2:[{hp:4},'HP +4%'],3:[{skcd:5},'고유 기술 재사용 −5%']},3:{2:[{pot:15},'물약 회복량 +15%'],3:[{recvHp:3},'빛을 받을 때 HP +3%']}};
const g2mSetTxt=t=>G2M_SETFX[t]?Object.entries(G2M_SETFX[t]).map(([n,b])=>n+'셋 '+b[1]).join(' · '):'';
/* 그 단계 장비의 설명 끝에 세트 글을 붙인다 (단계의 표를 채운 뒤 한 번) */
function g2mSetDesc(tiers){for(const k in ITEMS){const it=ITEMS[k];if(it&&it.type==='mgear'&&tiers.includes(it.tier)&&G2M_SETFX[it.tier])it.desc+=' · 세트 「'+G2M_SETNM[it.tier]+'」 '+g2mSetTxt(it.tier);}}
for(const t of [1,2,3]){const T=G2M_TIER[t],tt='0'+t;
  for(const k in G2M_WK)ITEMS['g2m_'+k+'_'+tt]={name:T.nm+' '+G2M_WK[k].nm,type:'mgear',who:'mate',mslot:'mw',kind:k,tier:t,reqLv:T.lv,stats:{atk:T.atk},price:Math.round(T.price*1.5),desc:G2M_WK[k].nm+' — '+({miru:'미루',tesa:'테사',ina:'이나·에코',goram:'고람',kkotdam:'꽃담'})[G2M_WK[k].who]+' 전용'};
  ITEMS['g2m_lcoat_'+tt]={name:T.nm+' 가벼운 옷',type:'mgear',who:'mate',mslot:'mc',kind:'light',tier:t,reqLv:T.lv,stats:{hp:T.hp,def:T.def},price:T.price,desc:'가벼운 옷 — 미루·테사·이나·꽃담'};
  ITEMS['g2m_hcoat_'+tt]={name:T.nm+' 무거운 옷',type:'mgear',who:'mate',mslot:'mc',kind:'heavy',tier:t,reqLv:T.lv,stats:{hp:Math.round(T.hp*1.4),def:T.def+3},price:T.price,desc:'무거운 옷 — 고람'};
  ITEMS['g2m_kp_'+tt]={name:T.nm+' 정표',type:'mgear',who:'mate',mslot:'mk',kind:'kp',tier:t,reqLv:T.lv,stats:{atk:Math.round(T.atk*0.4),hp:Math.round(T.hp*0.4)},price:T.price,desc:'공용 정표 — 누구나'};}
Object.assign(ITEMS,{
  g2m_ex_tesa1:{name:'테사의 붓 끈',type:'mgear',who:'mate',mslot:'mk',kind:'ex',owner:'tesa',tier:2,reqLv:10,stats:{atk:10,hp:8,skcd:8},price:0,desc:'이름 정표 · B01 「창고 심장」 첫 처치 — 고유 기술 재사용 −8%'},
  g2m_ex_ina1:{name:'에코의 소리 조개',type:'mgear',who:'mate',mslot:'mk',kind:'ex',owner:'ina',tier:2,reqLv:12,stats:{atk:12,hp:6,skcd:6},price:0,desc:'이름 정표 · 이렌 앞바다 — 고유 기술 재사용 −6%'},
  g2m_ex_tesa2:{name:'테사의 금테 단추',type:'mgear',who:'mate',mslot:'mk',kind:'ex',owner:'tesa',tier:3,reqLv:20,stats:{atk:14,hp:12,skcd:10},price:0,desc:'이름 정표 · B02 「금테 창고의 고임」 첫 처치 — 케달이 문에서 떼어 준 단추'},
  g2m_ex_goram1:{name:'고람의 열석',type:'mgear',who:'mate',mslot:'mk',kind:'ex',owner:'goram',tier:3,reqLv:24,stats:{atk:8,hp:20,skcd:8},price:0,desc:'이름 정표 · 1부 12장 — 화로에서 꺼낸 따뜻한 돌'}});
g2mSetDesc([2,3]);
/* ---------- 동료 장비 굴림 (p5y 와 같은 방식) ----------
   떨어지거나 보상·교환으로 얻은 동료 장비는 {id, r 기본 능력치(88~115%), el·ek 원소, ax 랜덤 옵션, q 개수}. 상점에서 산 것과 처음 들고 온 것은 id 문자열 그대로(고정).
   옵션은 모두 % 이고, 동료 계산에서 정말 듣는 것만 둔다. */
const MG_RANGE={atk:L=>[2,4+L/10],hp:L=>[2,4+L/10],def:L=>[1,2+L/40],amp:L=>[1,3+L/50],skup:L=>[2,5+L/15],skcd:L=>[2,4+L/30],bossdmg:L=>[1,4+L/40],eda:L=>[1,3+L/50],ed_:L=>[2,5+L/20],rs_:L=>[2,5+L/30],rsa:L=>[1,2+L/60],pot:L=>[5,10+L/10],recvHp:L=>[1,2+L/60]};
const MG_NAMES={atk:'공격',hp:'HP',def:'받는 피해 감소',amp:'전체 피해 증가',skup:'고유 기술 피해 증가',skcd:'고유 기술 재사용 감소',pot:'물약 회복량',recvHp:'빛을 받을 때 HP 회복'};
const MG_POOL={mw:[['amp','skup','skcd','bossdmg','eda','ed_'],['atk','hp']],mc:[['rs_','rsa','pot','recvHp','ed_','skcd'],['hp','def','atk']],mk:[['amp','skup','skcd','bossdmg','eda','ed_','rs_','rsa','pot','recvHp'],['atk','hp','def']]};
const mgBounds=(k,L)=>MG_RANGE[k.replace(/_.*/,'_')](L).map(Math.round),mgName=k=>MG_NAMES[k]||axName(k);
function mgAffixes(it){const w=it.legend?[0,0,45,40,15]:it.kind==='ex'?[0,25,45,30,0]:[0,50,34,13,3];let x=Math.random()*100,n=w.findIndex(v=>(x-=v)<0);if(n<0)n=2;
  const A0=MG_POOL[it.mslot][0].filter(k=>!(k in it.stats)),B0=MG_POOL[it.mslot][1].slice(),ax={};
  for(let i=0;i<n;i++){const from=!B0.length||A0.length&&Math.random()<.7?A0:B0,b=from.splice(Math.floor(Math.random()*from.length),1)[0];ax[b.endsWith('_')?b+AX_EL[Math.floor(Math.random()*AX_EL.length)]:b]=rint(...mgBounds(b,it.reqLv||1));}
  return ax;}
const mgVal=(v,f)=>Math.round(v*f*10)/10;
function rollMgear(id){const it=ITEMS[id],o={id,r:{}};for(const k in it.stats)o.r[k]=mgVal(it.stats[k],ROLL_LO+Math.random()*(ROLL_HI-ROLL_LO));
  rollElement(o,it);o.ax=mgAffixes(it);o.q=Object.keys(o.ax).length;return o;}
/* 상점에서 팔지 않는 이름 정표·메아리 던전 장비(7·8단계)는 예전에 얻은 것에도 옵션을 한 번 붙인다 */
function mgBackfillAll(){if(!g2On())return 0;let n=0;const fix=(a,k)=>{const it=ITEMS[iid(a[k])];if(!it||it.type!=='mgear'||typeof a[k]!=='string'||!(it.kind==='ex'||it.tier>=7))return;const ax=mgAffixes(it);a[k]={id:a[k],ax,q:Object.keys(ax).length};n++;};
  const B=S.inv.mate||[];for(let i=0;i<B.length;i++)fix(B,i);for(const m in S.g2.meq||{})for(const s in S.g2.meq[m])fix(S.g2.meq[m],s);
  if(n)for(const m in G2_MSTORE)mateCalc(G2_MSTORE[m]);return n;}
const mgStats=x=>x&&x.r||ITEMS[iid(x)].stats,mgRow=x=>Object.entries(mgStats(x)).map(([k,v])=>({atk:'공격 +',hp:'HP +',def:'받는 피해 −',skcd:'재사용 −'}[k]||k)+v+'%').join(' · ');
{const _it=itemTip;itemTip=function(x,extra=[]){const it=ITEMS[iid(x)];if(!it||it.type!=='mgear')return _it(x,extra);
  const el=Elements.option(x),st=mgStats(x),stats=Object.entries(st).map(([k,v])=>mgName(k)+' '+v+'%'+(x.r?' ('+mgVal(it.stats[k],ROLL_LO)+'~'+mgVal(it.stats[k],ROLL_HI)+'%)':''));stats.push(el.label);if(el.effect)stats.push(el.effect);
  if(x.ax)for(const k in x.ax){const b=mgBounds(k,it.reqLv||1);stats.push('✦ '+mgName(k)+' +'+x.ax[k]+'% ('+b[0]+'~'+b[1]+'%)');}
  const requirements=['필요 레벨 '+(it.reqLv||1),'동료 전용 장비'],l=[enName(x),...stats,...requirements,it.desc,...extra];l.itemCard={id:x,name:enName(x),stats,requirements,description:it.desc,extra};return l;};}
function g2mOk(mid,x){const id=iid(x),it=ITEMS[id],d=MATES[mid];if(!it||it.type!=='mgear')return '동료 장비가 아니다';if(!d||d.guest)return '손님은 장비 칸이 없다';
  if(it.reqLv>S.lv)return 'Lv '+it.reqLv+' 필요';
  if(it.mslot==='mw'&&G2M_WK[it.kind].who!==mid)return G2M_WK[it.kind].nm+' — 다른 동료의 무기';
  if(it.mslot==='mc'&&it.kind!==d.coat)return (it.kind==='heavy'?'무거운':'가벼운')+' 옷은 못 입는다';
  if(it.kind==='ex'&&it.owner!==mid)return (MATES[it.owner]||{}).name+'의 이름 정표';return null;}
function g2Meq(mid){S.g2.meq=S.g2.meq||{};return S.g2.meq[mid]=S.g2.meq[mid]||{mw:null,mc:null,mk:null};}
function g2mStats(mid){const o={atk:0,hp:0,def:0,skcd:0},eq=g2Meq(mid),tiers={};for(const s in eq){const x=eq[s],it=ITEMS[iid(x)];if(!it)continue;for(const src of [mgStats(x),x.ax])for(const k in src)o[k]=Math.round(((o[k]||0)+src[k])*10)/10;tiers[it.tier]=(tiers[it.tier]||0)+1;}
  for(const t in tiers){const X=G2M_SETFX[t];if(X)for(const n in X)if(tiers[t]>=n)for(const k in X[n][0])o[k]=(o[k]||0)+X[n][0][k];}o.sets=tiers;return o;}
function g2mWear(mid,id){const why=g2mOk(mid,id);if(why){toast(why,1.6);return false;}const i=S.inv.mate.indexOf(id);if(i<0)return false;const it=ITEMS[iid(id)],eq=g2Meq(mid);
  S.inv.mate.splice(i,1);if(eq[it.mslot])S.inv.mate.push(eq[it.mslot]);eq[it.mslot]=id;const m=G2_MSTORE[mid];if(m)mateCalc(m);toast(MATES[mid].name+' · '+it.name,1.4);save();return true;}
function g2mOff(mid,slot){const eq=g2Meq(mid);if(!eq[slot])return;if(S.inv.mate.length>=48){toast('동료 가방이 가득 찼다',1.4);return;}S.inv.mate.push(eq[slot]);eq[slot]=null;const m=G2_MSTORE[mid];if(m)mateCalc(m);save();}
function g2mGive(mid,id){/* 합류 지급: 칸이 비면 바로 입힌다 */const it=ITEMS[id];if(!it)return;const eq=g2Meq(mid);if(!eq[it.mslot]&&!g2mOk(mid,id)){eq[it.mslot]=rollMgear(id);}else addItem(id,1);}
{const _ai=addItem;addItem=function(id,n){const it=ITEMS[id];if(!it||it.type!=='mgear')return _ai(id,n);S.inv.mate=S.inv.mate||[];n=n||1;
  for(let i=0;i<n;i++){if(S.inv.mate.length>=48){toast('동료 가방이 가득 찼다 (48칸)',1.6);return false;}S.inv.mate.push(S._noRoll?id:rollMgear(id));}
  if(!S.g2.mgHint){S.g2.mgHint=1;hint('g2mgear','동료 장비를 얻었다 — '+KT.g2Mates+' 동료 관리 창 「장비」 탭에서 입힌다 (동료 가방)');}return true;};}
{const _mc=mateCalc;mateCalc=function(m){const f=m.d.guest?{hp:0}:g2mStats(m.id);m.hpMul=(m.hpMul0||1)*(1+(f.hp||0)/100);_mc(m);};}
{const _md=mateDmg;mateDmg=function(m,mult,e){const f=m.d.guest?{atk:0}:g2mStats(m.id);let v=_md(m,mult,e)*(1+(f.atk||0)/100);v*=1+(f.amp||0)/100;if(f.bossdmg&&e&&(e.boss||e.gb||e.g2boss||e.fboss||e.rboss))v*=1+f.bossdmg/100;if(S.g2.beatT>S.time)v*=1.15;if(e&&e.g2mark2>S.time)v*=1.2;return Math.max(1,Math.round(v));};}
{const _hm=hurtMate;hurtMate=function(m,d,fx){const f=m.d.guest?{def:0}:g2mStats(m.id);let dd=d*(1-(f.def||0)/100);const arm=m.armorT>S.time;if(arm)dd*=g2TV('goram','armor',0.6);if(G2_ATK&&G2_ATK.g2weak>S.time)dd*=0.8;
  const vx=m.vx,vy=m.vy,og=m.onGround;_hm(m,dd,fx);if(arm&&!m.down){m.vx=vx;m.vy=vy;m.onGround=og;}};}
/* 세트 효과가 듣는 자리: 물약 · 버티기(60초에 한 번) · 썩는 시간 · 네 번째 기본 공격 */
g2MatePot=m=>m.d.guest?1:1+(g2mStats(m.id).pot||0)/100;
const G2M_HOLD_CD=60;
g2MateHold=m=>{const p=m.d.guest?0:g2mStats(m.id).hold;if(!p||m.holdT>S.time)return false;m.holdT=S.time+G2M_HOLD_CD;m.hp=Math.max(1,Math.round(m.hpMax*p/100));m.inv=1.2;
  burst(m.x+m.w/2,m.y+m.h/2,'#ffe7a8',18,70);floats.push({x:m.x+5,y:m.y-22,t:'그물이 받쳤다',life:1.1,col:'#ffe7a8'});return true;};
{const _pt=g2PartyTick;g2PartyTick=function(dt){if(g2On()&&S.g2)for(const m of mates){if(m.d.guest||m.down||!(m.stage>0&&m.decayT>0))continue;const up=g2mStats(m.id).decayUp;if(up)m.decayT+=dt*up/(G2C.decay+up);}_pt(dt);};}
{const _md=mateDmg;mateDmg=function(m,mult,e){let v=_md(m,mult,e);if(!G2_MATE_BASIC||m.d.guest)return v;const p=g2mStats(m.id).echoHit;if(!p)return v;m.echoN=((m.echoN||0)+1)%4;if(m.echoN)return v;
  if(e)floats.push({x:e.x+e.w/2,y:e.y-30,t:'메아리',life:0.6,col:'#c8e8ff'});return Math.max(1,Math.round(v*(1+p/100)));};}
/* 받기 때 「긴 밤 배급」 3셋: 편성 동료 HP +3% */
{const _rc=g2Receive;g2Receive=function(){const k=S.g2.knots;_rc();if(S.g2.knots<k)for(const m of mates){const f=g2mStats(m.id);if(f.recvHp&&!m.down)m.hp=Math.min(m.hpMax,m.hp+m.hpMax*f.recvHp/100);}};}
/* 장비 그림 (16×16 도트) */
{const _ic=icon,MIC={};icon=function(id){const k=typeof iid==='function'?iid(id):id,it=ITEMS[k];if(!it||it.type!=='mgear')return _ic(id);if(MIC[k])return MIC[k];
  const c=mkC(16,16),x=c.getContext('2d'),px=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w||1,h||1);};const T=['#c8c0b0','#9ad0ff','#ffd27a'][it.tier-1]||'#fff';
  if(it.kind==='orb'){px('#5a3a20',6,12,4,3);px('#ffb070',4,3,8,8);px('#ffe0b0',5,4,3,3);px(T,7,11,2,1);}
  else if(it.kind==='ledger'){px('#28304e',3,2,10,12);px('#f4ecd8',5,3,7,10);for(let i=0;i<4;i++)px('#5a6a9a',6,5+i*2,5,1);px(T,3,2,1,12);}
  else if(it.kind==='tidebow'){for(let i=0;i<12;i++)px('#7ab8e0',3+Math.round(Math.sin(i/11*Math.PI)*4),2+i,2,1);px('#e8f4ff',4,2,1,12);px(T,10,7,3,1);}
  else if(it.kind==='hammer'){px('#6a4a2a',7,6,2,9);px('#8a8a92',3,2,10,5);px('#c8c8d0',4,3,8,1);px(T,7,14,2,1);}
  else if(it.kind==='lensblade'){px('#ffd890',7,1,2,10);px('#fff2c8',7,2,1,8);px('#8a6a3a',5,11,6,2);px(T,7,13,2,2);}
  else if(it.mslot==='mc'){const col=it.kind==='heavy'?'#7a5a3a':'#7a8ab0';px(col,3,3,10,11);px('#00000040',3,3,2,11);px(T,7,3,2,2);px('#ffffff40',9,6,2,6);}
  else{px('#c89a4a',7,1,2,5);px(it.kind==='ex'?'#ff9a7a':'#ffd27a',4,6,8,8);px('#fff2c8',6,8,3,3);px(T,5,13,6,1);}
  return MIC[k]=c;};}
/* 상점 물건은 굴리지 않는다 */
function g2mBuy(id){S._noRoll=true;try{return addItem(id,1);}finally{S._noRoll=false;}}
/* 상점 (8-6 「상점」: 그 단계 일반 무기·옷, 굴림 없음) — 말 걸면 고르는 말로 산다 */
function g2MateShop(tier,who){const L=[];for(const k of ['orb','ledger','tidebow','hammer'])L.push('g2m_'+k+'_0'+tier);L.push('g2m_lcoat_0'+tier,'g2m_hcoat_0'+tier,'g2m_kp_0'+tier);
  const ch=L.map(id=>({label:ITEMS[id].name+' · '+ITEMS[id].price+' 광닢',fn:()=>{if(S.coins<ITEMS[id].price){toast('광닢이 모자라다',1.4);}else if(g2mBuy(id)){S.coins-=ITEMS[id].price;toast(ITEMS[id].name+' · 동료 가방',1.6);save();}g2MateShop(tier,who);}}));
  ch.push({label:'그만두기',fn:()=>{}});talk(who||'','동료 장비',['(가진 광닢 '+S.coins+') 동료 장비는 '+KT.g2Mates+' 동료 관리 창 「장비」 탭에서 입힌다.'],ch);}

/* ---------- 고유 기술 (3-2): 미루 몸빛 덮개 · 테사 막 −30% · 이나·에코 따라 하기 · 고람 불을 나누자 · 손님 ---------- */
function g2SkSpend(m){m.stage--;m.decayT=G2C.decay;const f=m.d.guest?{}:g2mStats(m.id);m.skillCd=m.d.skill.cd*(1-(f.skcd||0)/100);mateSay(m,m.d.say.skill);S.g2.stats.skills++;}
function g2Shield(pct,src){pct*=g2TV('miru','shield',1);for(const o of mates)if(!o.down){o.shield={amt:Math.round(o.hpMax*pct),t:6};g2fx.push({k:'orb',x0:src.x,y0:src.y,to:o,t:0.4,T:0.4,col:'#ffcf8a'});}S.g2.dshield={amt:Math.round(C.seon.st.hpMax*pct),t:6};g2fx.push({k:'cover',x:src.x+src.w/2,y:src.y+src.h,t:0.9,T:0.9});S.g2.warmT=S.time+6;}
function g2Volley(m,n,mult){const L=live().filter(e=>Math.abs(e.x-m.x)<m.d.range+60&&Math.abs(e.y-m.y)<120);if(!L.length)return false;
  for(let i=0;i<n;i++){const e=L[i%L.length];later(0.1*i,()=>{if(!e.gone){g2fx.push({k:'shot',x0:m.x+m.w/2,y0:m.y+8,e,t:0.18,T:0.18,col:m.d.col});SkillElements.scope({type:'multi'},()=>hitMobBy(e,mateDmg(m,mult,e),m,0));}});}return true;}
function g2Taunt(m,sec){if(m.id==='goram')sec*=g2TV('goram','tauntT',1);const rad=m.id==='goram'?g2TV('goram','tauntR',260):260;m.taunt=S.time+sec;m.armorT=S.time+sec;m.tauntT0=S.time;m.tauntDur=sec;S.g2.warmT=Math.max(S.g2.warmT||0,S.time+sec);for(const e of live())if(Math.abs(e.x-m.x)<rad){e.g2rt=0;e.g2tgt=m;e.g2taunted=S.time+sec;}g2fx.push({k:'fire',m,t:0.8,T:0.8});
  burst(m.x+m.w/2,m.y+m.h/2,'#ffb070',24,110);}
{const _ms=mateSkill;mateSkill=function(m,forced){const d=m.d;
  if(d.role==='support'||d.role==='debuff'){const st=m.stage,t=m.tgt;const ok=_ms(m,forced);if(!ok)return ok;
    if(d.role==='support'){const hurt=[...mates.filter(o=>!o.down&&o.hp<o.hpMax*0.6)].length+(C.seon.hp<C.seon.st.hpMax*0.6?1:0);g2Shield(hurt>=2||enemies.some(e=>e.gb&&!e.gone)||forced?0.2:0.12,m);}
    else if(t&&!t.gone)g2TesaRead(m,t);
    if(!m.d.guest){const f=g2mStats(m.id);if(f.skcd)m.skillCd*=1-f.skcd/100;}
    S.g2.lastSk={m,role:d.role,t:S.time,e:t};return ok;}
  if(m.down||m.stage<2||m.skillCd>0)return false;
  if(d.role==='ranged'){const L=S.g2.lastSk,rep=L&&L.m!==m&&S.time-L.t<g2TV('ina','echoWin',3)&&!L.m.down,rp=g2TV('ina','echoPow',1);
    if(!forced&&!rep&&!(live().filter(e=>Math.abs(e.x-m.x)<260).length>=3||m.tgt&&(m.tgt.elite||m.tgt.gb)))return false;
    if(rep){const e=m.tgt&&!m.tgt.gone?m.tgt:L.e;if(L.role==='support'){for(const o of mates)if(!o.down)o.hp=Math.min(o.hpMax,o.hp+o.hpMax*0.1*rp);g2Shield(0.12*rp,m);}
      else if(L.role==='debuff'&&e&&!e.gone){e.g2read=S.time+5;if(e.mak>0)g2MakHit(e,e.mak*0.18*rp,m);g2Volley(m,3,0.36*rp);}
      else if(L.role==='tank')g2Taunt(m,3.6*rp);else g2Volley(m,3,0.6*rp);if(g2TV('ina','echoCd',0)&&!L.m.down)L.m.skillCd*=0.5;g2fx.push({k:'echoW',m,t:0.9,T:0.9});
      floats.push({x:m.x+5,y:m.y-26,t:'에코 · 따라 하기',life:1,col:'#c8d8ff'});}
    else if(!g2Volley(m,g2TV('ina','volley',5),0.7))return false;
    g2SkSpend(m);S.g2.lastSk={m,role:'ranged',t:S.time-9};return true;}
  if(d.role==='tank'){const threat=live().filter(e=>e.g2tgt&&Math.abs(e.x-m.x)<300).length;
    if(!forced&&!(threat>=3||C.seon.hp<C.seon.st.hpMax*0.5||enemies.some(e=>e.gb&&!e.gone)))return false;g2Taunt(m,6);g2SkSpend(m);S.g2.lastSk={m,role:'tank',t:S.time};return true;}
  if(d.role==='guest'){if(m.id==='haze'){S.g2.beatT=S.time+5;g2Banner('하제 · 렌즈 박자 — 박자에 맞은 동료 공격 2배');g2fx.push({k:'lensR',m,t:1.2,T:1.2});}else{const e=m.tgt&&!m.tgt.gone?m.tgt:null;if(!e&&!forced)return false;if(e)g2SerafinMark(m,e);}
    g2SkSpend(m);return true;}
  return _ms(m,forced);};}
/* 고람: 고임 막에는 열이 안 통한다(막 피해 0) · 넉백 셋 배 */
{const _hb=hitMobBy;hitMobBy=function(e,dmg,src,kb){if(e&&src&&src.d){if(src.d.noMak&&e.mak>0){g2Bounce(e);e.g2dmg=e.g2dmg||{};e.g2dmg[src.id]=(e.g2dmg[src.id]||0)+dmg*0.5;return;}if(src.d.role==='tank')kb=(kb||0)*3;}return _hb(e,dmg,src,kb);};}
/* 고람: 새벽 HP 50% 아래면 새벽 앞의 적부터 */
{const _pk=pickTarget;pickTarget=function(m){if(m.d.role==='tank'&&C.seon.hp<C.seon.st.hpMax*0.5){const L=live().filter(e=>Math.abs(e.x-P.x)<200&&Math.abs(e.y-P.y)<120).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x));if(L.length)return L[0];}return _pk(m);};}
/* 도발 중인 동료 쪽으로 몹이 돈다 (g2Threat의 taunt +1000은 M1에 있음) · 손님은 건넴을 받지만 꺼지지 않게 버틴다 */
{const _hm2=hurtMate;hurtMate=function(m,d,fx){if(m.d.guest&&m.hp-d<=1){m.hp=Math.max(1,m.hp);m.inv=1;return;}_hm2(m,d,fx);};}

/* ---------- 로스터 · 편성 칸 (3-3 · 7-6) ---------- */
function g2Join(id,o){o=o||{};S.g2.rost=S.g2.rost||['miru'];if(!S.g2.rost.includes(id))S.g2.rost.push(id);if(o.cap)S.g2.cap=Math.max(S.g2.cap||1,o.cap);
  const w={miru:'g2m_orb_01',tesa:'g2m_ledger_01',ina:'g2m_tidebow_01',goram:'g2m_hammer_01'}[id];if(w&&!g2Meq(id).mw)g2Meq(id).mw=w;if(id==='goram'&&!g2Meq(id).mc)g2Meq(id).mc='g2m_hcoat_01';
  if(o.party){const p=(S.g2.party||[]).filter(x=>x!==id);p.unshift(id);S.g2.party=p.slice(0,S.g2.cap);}save();}
function g2Fixed(){const ch=chOf(M.id);return !!(ch&&ch.g2&&ch.g2party&&!chDone(ch.id));}
function g2PartyToggle(id){if(g2Fixed()){toast('이 장에서는 함께 가야 한다',1.6);return;}if(S.g2.combatT>0){toast('싸움이 끝나면 바꿀 수 있다',1.4);return;}
  const p=(S.g2.party||[]).slice();const i=p.indexOf(id);if(i>=0){if(p.length<=1){toast('한 명은 함께 가야 한다',1.4);return;}p.splice(i,1);}else{if(p.length>=(S.g2.cap||1)){toast('편성 칸 '+(S.g2.cap||1)+'칸이 가득 찼다 · 한 명을 먼저 빼라',1.8);return;}p.push(id);}
  S.g2.party=p;g2SyncParty(g2WantParty());for(const m of mates)if(Math.abs(m.x-P.x)>300||m.x==null)mateTele(m);save();}
/* ---------- 동료 창에서 되살리기 (2026-12-24) — 멀리 쓰러져 R 길게가 닿지 않는 동료를 새벽 곁으로 부른다 ----------
   값: 광 최대치의 30%(모자라면 광은 두고 엷음 +30) → HP 30%. 싸움 중에는 파티가 함께 쓰는 45초 대기. 앞에서 R 길게(광 16% → HP 40%, 대기 없음)가 늘 더 싸다. */
const G2_RISE={cost:0.30,fade:30,hp:0.30,cd:45,bench:10};
/* 싸움 중인가: 보스에게서 잠깐 물러나 combatT가 0이 되어도, 맞은 보스가 살아 있으면 싸움이다 */
function g2RiseFight(){return S.g2.combatT>0||!!S.bossActive||enemies.some(e=>!e.gone&&(e.boss||e.gb||e.g2boss||e.fboss)&&e.hp<e.hpMax);}
function g2RiseWhy(){if(S.state==='dead')return '새벽이 쓰러져 있다';if(S.g2.fade>=100)return '엷어져서 되살릴 수 없다 · 잠시 건네지 말고 쉬자';
  if(S.g2.riseCd>0&&g2RiseFight())return '싸움 중 · '+Math.ceil(S.g2.riseCd)+'초 뒤에';return null;}
function g2WinRise(id){const m=mates.find(o=>o.id===id);if(!m||!m.down)return false;const why=g2RiseWhy();if(why){toast(why,1.6);return false;}
  const ch=C.seon,c=Lmx(ch)*G2_RISE.cost;if(ch.L>=c)ch.L-=c;else S.g2.fade=Math.min(100,S.g2.fade+G2_RISE.fade);
  S.g2.lastGive=S.time;S.g2.riseCd=G2_RISE.cd;mateTele(m);mateRise(m,G2_RISE.hp);g2fx.push({k:'beam',to:m,t:0.3,T:0.3});g2Banner(m.d.name+' · 곁으로 돌아왔다');if(S.g2.fade>=100)g2FadeIn();return true;}
{const _pt=g2PartyTick;g2PartyTick=function(dt){_pt(dt);const G=S.g2;G.riseCd=Math.max(0,(G.riseCd||0)-dt);
  /* 편성에서 빠진 동료는 updateMate가 돌지 않아 쓰러진 채로 남는다 → 쉬는 동안 10초 뒤 저절로 일어난다 */
  for(const id in G2_MSTORE){const m=G2_MSTORE[id];if(!m.down||mates.includes(m))continue;m.benchT=(m.benchT||0)+dt;if(m.benchT>=G2_RISE.bench){m.benchT=0;m.down=false;m.revive=0;m.stage=0;m.hp=Math.max(1,Math.round(m.hpMax*G2_RISE.hp));}}};}
{const _in=g2InitState;g2InitState=function(o){_in(o);S.g2.riseCd=0;o=o||{};const sl=(o.party&&o.party.slots)||['miru'];
  S.g2.rost=o.rost||Array.from(new Set(['miru'].concat(sl)));S.g2.cap=o.cap||Math.max(1,sl.length);S.g2.meq=o.meq||{};S.g2.mwTab=0;S.g2.mwSel=0;S.g2.warmT=0;S.g2.beatT=0;
  if(S.inv&&!S.inv.mate)S.inv.mate=[];};}
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();Object.assign(o,{rost:S.g2.rost,cap:S.g2.cap,meq:S.g2.meq,mgHint:S.g2.mgHint});return o;};}
{const _ct=g2Continue;g2Continue=function(o){_ct(o);S.inv.mate=S.inv.mate||[];S.g2.mgHint=o.mgHint;for(const id of S.g2.rost)g2Join(id);
  if(chDone('g1c5')&&!S.g2.ex1){S.g2.ex1=1;}};}
{const _ng=g2NewGame;g2NewGame=function(){_ng();S.inv.mate=[];S.g2.rost=['miru'];S.g2.cap=1;S.g2.meq={miru:{mw:'g2m_orb_01',mc:null,mk:null}};};}
/* 1부 5장 끝: 테사 합류(칸 2) · B01 첫 처치 이름 정표 */
{const c5=g2ChDef('g1c5'),_a=c5.g2after;c5.g2after=function(){_a.call(this);g2Join('tesa',{cap:2});if(!S.inv.mate.some(x=>iid(x)==='g2m_ex_tesa1')&&iid(g2Meq('tesa').mk)!=='g2m_ex_tesa1')addItem('g2m_ex_tesa1',1);};}

/* ---------- 동료 관리 창 (H) · 편성 · 장비 · 행동 (10-4 시안 11~13) ---------- */
G2_KEYS.KeyH='g2Mates';g2BindKeys();(KEY_ACTIONS.find(g=>g[0]==='지휘 (건넨 해)')||KEY_ACTIONS[KEY_ACTIONS.length-1])[1].push(['g2Mates','동료 관리 창']);
{const _up=updatePlayer;updatePlayer=function(dt){_up(dt);if(g2On()&&S.state==='play'&&pressed.g2Mates)toggleWin('g2mates');};}
/* 터치 버튼 · 바깥 버튼: 1탄 판에는 R(건네기 · 길게 일으키기)과 지휘 명령이 없다 — 2탄 줄을 하나 더 단다 */
(function(){try{if(typeof document==='undefined'||!document.querySelector)return;const act=document.querySelector('#pad .act');if(!act||!act.appendChild||!document.createElement)return;
  for(const [k,n] of [['claim','받기'],['tag','고르기'],['repay','건네기']]){const b=act.querySelector('[data-k="'+k+'"]');if(b&&!b.querySelector('canvas'))b.textContent=n;}
  for(const [k,n] of [['repay','건네기'],['cmdOrder','지금 써'],['cmdFocus','집중'],['cmdRally','모여'],['cmdHold','대기'],['g2Mates','동료']]){if(act.querySelector('[data-k="'+k+'"]'))continue;
    const b=document.createElement('button');b.dataset.k=k;b.textContent=n;b.type='button';act.appendChild(b);
    b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(_){}b.classList.add('on');press(k);});
    for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');release(k);});}
  const kb=document.getElementById('b-keys');if(kb&&kb.parentNode&&!document.getElementById('b-g2mates')){const b=document.createElement('button');b.id='b-g2mates';b.type='button';b.innerHTML='동료 (<span data-key="g2Mates">H</span>)';
    b.addEventListener('click',e=>{if(e&&e.currentTarget&&e.currentTarget.blur)e.currentTarget.blur();if(g2On())toggleWin('g2mates');});kb.parentNode.insertBefore(b,kb);}}catch(_){}})();
{const _rh=renderHUD;renderHUD=function(){_rh();if(g2On()&&S.win==='g2mates'&&(S.state==='play'||S.state==='pause'))try{tip=null;drawG2Mates();drawTip();}catch(e){console.error(e);}};}
function g2Rost(){return (S.g2.rost||['miru']).filter(id=>MATES[id]&&!MATES[id].guest);}
function drawG2Mates(){const x=90,y=34,w=600,h=460,G=S.g2;panel(x,y,w,h,'동료 관리 ('+KT.g2Mates+')');const tabs=['편성','장비','기술','행동 설정'];
  tabs.forEach((t,i)=>btn(x+14+i*96,y+38,90,24,t,()=>{G.mwTab=i;},G.mwTab===i));
  const R=g2Rost(),fixed=g2Fixed(),fight=G.combatT>0;
  if(G.mwTab===0){/* 편성 칸 */for(let i=0;i<3;i++){const sx=x+14+i*192,sy=y+72,open=i<(G.cap||1),id=(G.party||[])[i];
      rr(sx,sy,184,52,6,open?'#fff8ea':'#d8d0c0','#c8b48a');
      if(!open){txt('잠김 · '+(i===1?'1부 5장':'1부 12장')+'에서 열림',sx+92,sy+31,11,'#8a7a60','center','700');continue;}
      if(id&&MATES[id]){txt((i+1)+'칸 · '+MATES[id].name,sx+10,sy+22,13,'#3a2a10','left','800');txt(G2_ROLE[MATES[id].role]+' · '+MATES[id].skill.name,sx+10,sy+42,11,'#7a6a50','left','600');}
      else txt((i+1)+'칸 · 비어 있음',sx+10,sy+31,12,'#8a7a60','left','700');}
    if(fixed)txt('이 장에서는 함께 가야 한다 — 편성이 정해져 있다',x+w/2,y+142,12,'#a8501a','center','800');else if(fight)txt('싸움이 끝나면 바꿀 수 있다',x+w/2,y+142,12,'#a8501a','center','800');
    /* 장이 정한 편성에는 아직 로스터에 없는 동료도 있다 — 쓰러지면 여기서 살릴 수 있게 함께 보인다 */
    const why=g2RiseWhy(),lowL=C.seon.L<Lmx(C.seon)*G2_RISE.cost;
    R.concat(mates.filter(m=>!m.d.guest&&!R.includes(m.id)).map(m=>m.id)).forEach((id,i)=>{const d=MATES[id],cy=y+154+i*58,inP=(G.party||[]).includes(id),m=mates.find(o=>o.id===id),dn=m&&m.down,off=!m&&G2_MSTORE[id]&&G2_MSTORE[id].down;rr(x+14,cy,w-28,52,6,inP?'#fff2d0':'#fffaf0','#c8b48a');
      txt(d.name,x+26,cy+20,14,'#3a2a10','left','900');txt(G2_ROLE[d.role]+' · 성향 '+G2_AI[(G.ai||{})[id]||'balanced'],x+130,cy+20,11,'#7a6a50','left','700');
      if(dn){txt('꺼짐',x+300,cy+20,12,'#c0402a','left','900');
        txtFit(why||((lowL?'광이 모자라다 · 엷음 +'+G2_RISE.fade:'광 '+Math.round(G2_RISE.cost*100)+'%')+' → HP '+Math.round(G2_RISE.hp*100)+'%로 곁에 온다'+(lowL?'':' · 앞에서 '+KT.repay+' 길게가 더 싸다')),x+26,cy+40,w-256,11,why?'#a8501a':'#5a4a30','600');
        btn(x+w-204,cy+14,88,24,'되살리기',()=>g2WinRise(id),false,!!why);}
      else{if(off)txt('꺼짐 · 쉬는 중, 곧 일어난다',x+300,cy+20,11,'#a8501a','left','700');txtFit(d.skill.name+' — '+(G2_SKDESC[id]||''),x+26,cy+40,w-160,11,'#5a4a30','500');}
      btn(x+w-108,cy+14,84,24,inP?'빼기':'넣기',()=>g2PartyToggle(id),inP,fixed||fight);});
    txt('편성에서 빠진 동료도 레벨은 같이 오르고, 장비는 그대로 입고 있다.',x+w/2,y+h-16,11,'#7a6a50','center','500');}
  else if(G.mwTab===1){const id=R[Math.min(G.mwSel,R.length-1)]||'miru',d=MATES[id],eq=g2Meq(id),f=g2mStats(id);
    btn(x+14,y+72,28,24,'◀',()=>{G.mwSel=(G.mwSel+R.length-1)%R.length;});btn(x+214,y+72,28,24,'▶',()=>{G.mwSel=(G.mwSel+1)%R.length;});txt(d.name,x+128,y+90,15,'#3a2a10','center','900');
    const SL=[['mw','무기'],['mc','옷'],['mk','정표']];SL.forEach(([s,nm],i)=>{const cy=y+106+i*50,it=ITEMS[iid(eq[s])];rr(x+14,cy,228,44,6,'#fff8ea','#c8b48a');
      if(it){u.drawImage(icon(eq[s]),x+20,cy+6,32,32);}txtFit(it&&s==="mw"?Elements.option(eq[s]).label:nm,x+60,cy+18,130,11,'#7a6a50','700');txtFit(it?it.name:'— 비어 있음',x+60,cy+36,130,12,'#3a2a10','800');if(it)hit(x+14,cy,180,44,null,itemTip(eq[s]));
      if(it)btn(x+196,cy+10,40,24,'벗기',()=>g2mOff(id,s));});
    rr(x+14,y+262,228,24,6,'#e8dcc0');txt('두 번째 정표 · 신뢰 5에서 열림',x+128,y+278,11,'#8a7a60','center','700');
    txtFit('공격 +'+Math.round(f.atk)+'% · HP +'+Math.round(f.hp)+'% · 피해 −'+Math.round(f.def)+'%'+(f.skcd?' · 재사용 −'+Math.round(f.skcd)+'%':''),x+16,y+306,226,10,'#3a2a10','700');
    hit(x+14,y+292,228,20,null,[d.name+' · 장비 능력치 합',...Object.keys(f).filter(k=>f[k]&&(k in MG_NAMES||/^(eda|rsa|bossdmg|ed_|rs_)/.test(k))).map(k=>mgName(k)+' '+f[k]+'%')]);
    /* 낀 세트: 이름과 2셋·3셋 효과(켜진 것은 초록) */
    let sy=y+326;for(const t in G2M_SETNM){const n=f.sets[t]||0;if(!n)continue;txtFit(G2M_SETNM[t]+' '+n+'/3',x+16,sy,224,11,n>=2?'#4a7a2a':'#7a6a50','800');sy+=13;
      for(const k in G2M_SETFX[t]){txtFit((n>=k?'✓ ':'· ')+k+'셋 '+G2M_SETFX[t][k][1],x+22,sy,218,10,n>=k?'#4a7a2a':'#8a7a60',n>=k?'700':'500');sy+=12;}}
    txt(eq.mw?Elements.option(eq.mw).effect:'장비는 건넴을 대신하지 않는다 — 빛 0단이면 기본 공격뿐.',x+128,y+h-16,10,'#8a7a60','center','500');
    /* 동료 가방 */const B=S.inv.mate||[];txt('동료 가방 '+B.length+'/48',x+256,y+90,12,'#3a2a10','left','800');G.mwPage=Math.min(G.mwPage||0,Math.max(0,Math.ceil(B.length/7)-1));
    B.slice(G.mwPage*7,G.mwPage*7+7).forEach((bid,j)=>{const it=ITEMS[iid(bid)],cy=y+100+j*46,why=g2mOk(id,bid);rr(x+256,cy,330,42,6,why?'#ece4d4':'#fffaf0','#c8b48a');u.globalAlpha=why?0.5:1;u.drawImage(icon(bid),x+262,cy+5,32,32);
      txtFit(it.name+(bid.q?' ✦'+bid.q:''),x+300,cy+17,214,12,['#3a2a10','#3a2a10','#2a5a9a','#8a4ab0','#b05a10'][bid.q||0],'800');txtFit(why||mgRow(bid)+' · '+Elements.option(bid).label,x+300,cy+34,214,10,why?'#a85a3a':'#5a4a30','600');u.globalAlpha=1;hit(x+256,cy,262,42,null,itemTip(bid));
      btn(x+520,cy+9,58,24,'입히기',()=>g2mWear(id,bid),false,!!why||fight);});
    if(B.length>7){btn(x+256,y+h-40,40,22,'◀',()=>{G.mwPage=Math.max(0,G.mwPage-1);});btn(x+300,y+h-40,40,22,'▶',()=>{G.mwPage=G.mwPage+1;});}
    if(!B.length)txt('비어 있음 — 사냥터 고임에서 떨어지거나 상점에서 산다',x+420,y+130,11,'#8a7a60','center','600');}
  else if(G.mwTab===2){g2DrawTreeTab(x,y,w,h,R);}
  else{txt('공격적: 넓게 사냥하고 기술을 바로 쓴다 · 균형: 기본 · 방어적: 새벽 곁에서만 싸운다',x+w/2,y+88,11,'#5a4a30','center','600');
    R.forEach((id,i)=>{const cy=y+104+i*50,cur=(G.ai||{})[id]||'balanced';rr(x+14,cy,w-28,44,6,'#fff8ea','#c8b48a');txt(MATES[id].name,x+26,cy+27,14,'#3a2a10','left','900');
      Object.keys(G2_AI).forEach((k,j)=>btn(x+220+j*118,cy+10,110,24,G2_AI[k],()=>{G.ai=G.ai||{};G.ai[id]=k;save();},cur===k));});
    txt('세부 설정(사냥 반경 · 표적 · 기술 · 물약)은 다음 업데이트에서 열린다',x+w/2,y+h-16,11,'#8a7a60','center','500');}}
