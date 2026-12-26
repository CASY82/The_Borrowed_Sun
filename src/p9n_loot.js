/* ===== 드랍률 조정 · 전설 세트 · 특수 능력 =====
   일반 장비 드랍은 조금 낮추고(×0.75), 포션은 올린다(×1.5).
   전설: 30레벨마다 한 세트(무기·상의·하의·반지). 스킬 레벨 +, 재사용 대기 감소, 피해 증폭이 붙는다. 매우 드물다. */

/* ---------- 드랍률 ---------- */
(()=>{const isCommonEq=id=>LevelLoot.common.has(id);
  for(const d of Object.values(MOBS))for(const row of d.drops||[]){const it=ITEMS[row[0]];if(!it)continue;
    if(it.type==='equip'&&isCommonEq(row[0])&&row[1]<1)row[1]*=0.75;
    else if(it.type==='use'&&it.heal)row[1]=Math.max(row[1],Math.min(0.6,row[1]*1.5));}})();

/* ---------- 전설 세트 ---------- */
const LEG_SETS=[
 ['첫 등대',['첫 등대 렌즈 갈고리','첫 등대 집행 사슬','등대지기의 외투','이백열네 칸 장화','하멜의 반지'],['#fff4c8','#ffb040','#7a3a08']],
 ['긁힌 손',['붉은 갈대 갈고리','들개왕의 사슬','사르의 외투','오르마의 장화','횃대불 반지'],['#ffd8c0','#e0603a','#6a1a0a']],
 ['살구등',['저광목 갈고리','반딧 상회 사슬','살구빛 외투','천년목 장화','손등 인사 반지'],['#fff0d0','#ffa860','#7a3a10']],
 ['고르딘',['열석 갈고리','대장간 사슬','크론의 외투','고르딘 장화','아래불 반지'],['#ffe0c0','#ff7a2a','#5a1a08']],
 ['대원장',['대원장 갈고리','원장실 사슬','대서기의 외투','잉크골 장화','보전 계정 반지'],['#f0e8ff','#c8a050','#3a2a5a']],
 ['일식궁',['일식 갈고리','천 개의 고리 사슬','검은 원반 외투','사슬을 오르는 장화','제팔조 반지'],['#fff8e0','#e8c040','#2a2030']],
 ['녹스',['늙은 해 갈고리','아우르의 사슬','씨앗 들판 외투','회색 들판 장화','연대보증 반지'],['#ffecd8','#ff9a60','#5a3a3a']],
 ['처음',['처음의 갈고리','돌아가는 사슬','일곱 이름 외투','공허를 건너는 장화','고리 반지'],['#fffbe8','#ffd040','#8a5a10']]];
const LEG_IDS=[];
LEG_SETS.forEach(([set,names,col],i)=>{const T=i+1,L=30*T,ref=sl=>{const c=[...LevelLoot.common].filter(id=>ITEMS[id].slot===sl&&ITEMS[id].reqLv<=L).sort((a,b)=>ITEMS[b].reqLv-ITEMS[a].reqLv)[0];return c?ITEMS[c]:{stats:{},price:10000};};
  const up=(o,f)=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==='number'&&k!=='speed'?Math.round(v*f):v]));
  const sk=T<=3?1:T<=6?2:3,w=ref('weapon'),co=ref('coat'),bo=ref('boots'),ri=ref('ring');
  const mk=(id,o)=>{ITEMS[id]=Object.assign({type:'equip',who:'any',color:col,price:Math.round((o.base.price||10000)*4),reqLv:L,legend:true,set,exclusive:true},o);delete ITEMS[id].base;LEG_IDS.push(id);};
  mk('lg'+T+'_hook',{name:names[0],slot:'weapon',who:'seon',icon:'hook',base:w,stats:Object.assign(up(w.stats,1.35),{sklv:sk,amp:6+T*2}),desc:'「'+set+'」 전설 · 세온 무기'});
  mk('lg'+T+'_chain',{name:names[1],slot:'weapon',who:'bran',icon:'chain',base:w,stats:Object.assign(up(w.stats,1.35),{sklv:sk,amp:6+T*2}),desc:'「'+set+'」 전설 · 브란 무기'});
  mk('lg'+T+'_coat',{name:names[2],slot:'coat',icon:'coat',base:co,stats:Object.assign(up(co.stats,1.35),{cdr:4+T}),desc:'「'+set+'」 전설 · 상의'});
  mk('lg'+T+'_boots',{name:names[3],slot:'boots',icon:'boots',base:bo,stats:Object.assign(up(bo.stats,1.35),{amp:3+T,speed:25}),desc:'「'+set+'」 전설 · 하의 (신발 칸)'});
  mk('lg'+T+'_ring',{name:names[4],slot:'ring',icon:'ring',base:ri,stats:Object.assign(up(ri.stats,1.35),{sklv:1,cdr:3+T,critx:3+T}),desc:'「'+set+'」 전설 · 반지'});});
/* 드랍은 p9q: 필드 보스·지역 보스·장 보스에게서만 */
Object.assign(ITEM_STAT_NAMES,{sklv:'모든 스킬 레벨',cdr:'재사용 대기 감소',amp:'피해 증폭'});
/* 이름·안내 */
const _enName_lg=enName;enName=function(x){const it=ITEMS[iid(x)];const n=_enName_lg(x);return it&&it.legend?'【전설】'+n:n;};
const _addItem_lg=addItem;addItem=function(id,n){const r=_addItem_lg(id,n);const it=ITEMS[id];if(it&&it.legend&&r!==false){toast('【전설】 '+it.name+' · 「'+it.set+'」 세트',4);logMsg('【전설】 '+it.name+'을(를) 얻었다','#ffa040');S.flash=Math.max(S.flash||0,0.3);}return r;};

/* ---------- 특수 능력: 스킬 레벨 +, 재사용 대기 감소, 피해 증폭 ---------- */
let SKLV_TMP=null;/* 스킬을 쓰는 동안만 얹는 +레벨 — 그 사이 저장(퀘스트 단계 완료 등)이 되면 빼고 적는다 */
const _save_sklv=save;save=function(){const t=SKLV_TMP;if(t)t.ch.sk[t.sid]-=t.add;try{return _save_sklv();}finally{if(t)t.ch.sk[t.sid]+=t.add;}};
const _useSkill_lg=useSkill;useSkill=function(slot){const ch=A(),sid=ch.keys[slot],add=(ch.st&&ch.st.sklv)||0,had=sid&&ch.sk[sid];
  if(add&&had){ch.sk[sid]+=add;SKLV_TMP={ch,sid,add};}const before=sid?(ch.cd[sid]||0):0;
  try{_useSkill_lg(slot);}finally{if(add&&had){SKLV_TMP=null;ch.sk[sid]-=add;}}
  const cdr=Math.min(40,(ch.st&&ch.st.cdr)||0);if(sid&&cdr&&(ch.cd[sid]||0)>before)ch.cd[sid]*=1-cdr/100;};
const _hitMob_lg=hitMob;hitMob=function(e,m,kb,tag){const a=(A().st&&A().st.amp)||0;return _hitMob_lg(e,a?m*(1+a/100):m,kb,tag);};

/* ---------- 상점: 포션 일괄 구매 · 일괄 판매 ---------- */
const _buy_n=buy;buy=function(id){const it=ITEMS[id],q=S.buyQty??1;if(S.win==='shop'&&it&&it.type==='use'&&q!==1)return buyN(id,q||999);return _buy_n(id);};
function buyN(id,want){const it=ITEMS[id];if(!it)return;const n=Math.min(want,Math.floor(S.coins/it.price));if(n<=0){toast('광닢이 모자라다');return;}
  S._noRoll=true;let ok;try{ok=addItem(id,n);}finally{S._noRoll=false;}if(!ok)return;S.coins-=it.price*n;logMsg(it.name+' '+n+'개 구입 · 광닢 -'+(it.price*n).toLocaleString(),'#ffe08a');save();}
function bulkSellable(maxQ){return S.inv.equip.map((x,i)=>({x,i})).filter(({x})=>{const it=ITEMS[iid(x)];return it&&!itemLocked('equip',{id:x})&&!it.legend&&!it.mythic&&(it.starter?equipmentSalePrice(x)>0:it.price>0)&&((x&&x.q)||0)<=maxQ&&!ien(x);});}
function bulkSell(kind){const c0=S.coins,lm=logMsg;let n=0;logMsg=()=>{};
  try{if(kind==='use'||kind==='etc'){for(const [id,c] of Object.entries(S.inv[kind])){const p=ITEMS[id]&&ITEMS[id].sell||0;if(p>0&&c>0&&!itemLocked(kind,{id})){S.coins+=p*c;n+=c;delete S.inv[kind][id];}}}
   else{const rows=bulkSellable(kind==='eq0'?0:1);for(let k=rows.length-1;k>=0;k--){sellEquip(rows[k].i);n++;}}}
  finally{logMsg=lm;}
  if(!n){toast('판매할 물품이 없다');return;}const got=S.coins-c0;logMsg(n+'개 일괄 판매 · 광닢 +'+got.toLocaleString(),'#ffe08a');toast(n+'개 일괄 판매 · 광닢 +'+got.toLocaleString(),2.4);save();}
const _drawPagedShop_b=drawPagedShop;drawPagedShop=function(){_drawPagedShop_b();const x=150,y=38,w=660;
  if(S.shopTab==='buy'){txt('소비 물품 구매 수량',x+250,y+443,13,'#6a4a10','left','800');
    [[1,'1개'],[10,'10개'],[50,'50개'],[0,'최대']].forEach(([q,n],i)=>btn(x+380+i*68,y+424,62,28,n,()=>{S.buyQty=q;},(S.buyQty??1)===q));return;}
  const ask=(k,label,fn)=>{const armed=S._bulkAsk&&S._bulkAsk.k===k&&S.time-S._bulkAsk.t<3;return [armed?'한 번 더 누르면 판매':label,()=>{if(armed){S._bulkAsk=null;fn();}else S._bulkAsk={k,t:S.time};}];};
  const by=y+424;
  if(S.sellTab==='equip'){const a=ask('eq0','일반 장비 일괄 판매 ('+bulkSellable(0).length+')',()=>bulkSell('eq0')),b=ask('eq1','빛 머금은 이하 일괄 판매 ('+bulkSellable(1).length+')',()=>bulkSell('eq1'));
    btn(x+250,by,196,28,a[0],a[1],false,!bulkSellable(0).length);btn(x+452,by,196,28,b[0],b[1],false,!bulkSellable(1).length);}
  else{const k=S.sellTab,cnt=Object.entries(S.inv[k]||{}).filter(([id,c])=>c>0&&!itemLocked(k,{id})&&(ITEMS[id]?.sell||0)>0).length,a=ask(k,(k==='use'?'소비':'기타')+' 전부 일괄 판매 ('+cnt+'종)',()=>bulkSell(k));btn(x+400,by,248,28,a[0],a[1],false,!cnt);}};
