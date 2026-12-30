/* ===== 장비 가변 능력치 (디아블로식) =====
   떨어지거나 보상으로 받는 장비는 하나하나 다르게 굴려진다 (전설·신화·전용·세트 포함).
   · 기본 능력치: 기본값의 88%~115% (평균은 예전 98~105% 때와 같다)
   · 원소: 이름이 정한 원소 대신 여덟 원소 중 하나 (세트처럼 원소가 정해진 장비는 그대로), 세기도 0.75~1.3배로 굴린다
   · 랜덤 옵션(✦): 부위마다 정해진 후보에서 겹치지 않게 뽑는다. 특수 옵션(전체·스킬·원소 피해 등)이 기본 능력치보다 잘 나온다
   고유 유물은 고정 옵션(치명타 +4% 등)도 80~125%로 굴리고, 고유 효과의 세기는 그대로다. 2탄 동료 장비는 q5_mates 에서 따로 굴린다.
   상점에서 산 장비는 고정. */
const ROLL_LO=0.88,ROLL_HI=1.15;
const AX_EL=['fire','frost','shock','water','wind','sun','ink','bind'];
/* 원소 추가 피해의 최소/최대 비율: 번개는 들쭉날쭉, 냉기는 고르게 */
const AX_SPREAD={shock:.1,fire:.6,frost:.8,sun:.7,ink:.5,water:.5,wind:.4,bind:.7};
const axKey=k=>k==='int'?'light':k==='luk'?'health':k;
/* 옵션별 값 범위 (L = 장비 필요 레벨). ed_·ef_·rs_ 뒤에는 원소가 붙는다 */
const AX_RANGE={str:L=>[1+L*.04,2+L*.12],dex:L=>[1+L*.04,2+L*.12],light:L=>[1+L*.04,2+L*.12],health:L=>[1+L*.04,2+L*.12],
 hp:L=>[Math.max(5,L*2),Math.max(10,L*5)],def:L=>[1+L*.08,Math.max(2,1+L*.3)],critx:()=>[1,3],skdmg:L=>[1,2+L/40],
 amp:L=>[1,2+L/70],eda:L=>[1,3+L/50],ed_:L=>[2,4+L/25],ef_:L=>[1+(18+2.6*L)*.03,2+(18+2.6*L)*.09],
 critd:L=>[2,5+L/20],bossdmg:L=>[1,3+L/40],cdr:L=>[1,2+L/100],dr:L=>[1,1+L/100],lightRegen:L=>[.1,.2+L/400],
 dropP:L=>[2,5+L/25],coinP:L=>[3,6+L/20],rs_:L=>[2,4+L/30],rsa:L=>[1,2+L/80]};
function affixBounds(k,L){const f=AX_RANGE[k.replace(/_.*/,'_')];if(!f)return;const d=k==='lightRegen'?100:1,[a,b]=f(L).map(v=>Math.round(v*d));return [a/d,Math.max(a+(d>1?5:1),b)/d];}
/* 부위별 후보: 앞은 특수, 뒤는 기본 */
const AX_POOL={
 weapon:[['amp','skdmg','eda','ed_','ef_','critx','critd','bossdmg','cdr'],['str','dex','light']],
 ring:[['amp','skdmg','eda','ed_','ef_','critx','critd','bossdmg','cdr','dropP','coinP','rs_','rsa','lightRegen'],['str','dex','light','health','hp']],
 hat:[['skdmg','eda','ed_','critx','cdr','rs_','rsa','lightRegen','bossdmg'],['def','hp','str','light','health']],
 coat:[['amp','ed_','dr','rs_','rsa','lightRegen','critd'],['def','hp','str','dex','health']],
 boots:[['ed_','ef_','critd','cdr','dr','rs_','dropP','coinP'],['def','hp','dex','health']]};
const AX_NAMES={amp:'전체 피해 증가',skdmg:'스킬 피해 증가',eda:'모든 원소 피해 증가',critd:'치명타 피해',critx:'치명타 확률',bossdmg:'보스 피해 증가',cdr:'재사용 대기 감소',dr:'받는 피해 감소',lightRegen:'광 회복/초',dropP:'아이템 드롭률',coinP:'광닢 획득',rsa:'모든 원소 저항'};
const PCT_STATS=new Set(['critx','skdmg','amp','cdr','speed','dropP','coinP','dr','bossdmg','critd','eda','rsa']);
const axPct=k=>PCT_STATS.has(k)||/^(ed|rs)_/.test(k);
function axName(k){k=axKey(k);const m=/^(ed|ef|rs)_(.+)$/.exec(k);return m?EL[m[2]].n+({ed:' 피해 증가',ef:' 추가 피해',rs:' 저항'})[m[1]]:AX_NAMES[k]||ITEM_STAT_NAMES[k]||k;}
const axLow=(k,v)=>Math.max(1,Math.round(v*AX_SPREAD[k.slice(3)]));
function axText(k,v,L){const b=affixBounds(axKey(k),L),u=axPct(k)?'%':'',r=b&&b[0]!==b[1]?' ('+b[0]+'~'+b[1]+u+')':'';
 return '✦ '+axName(k)+' +'+(k.startsWith('ef_')?axLow(k,v)+'~'+v+(b?' (최대 '+b[0]+'~'+b[1]+')':''):v+u+r);}
/* fn: 능력치 계산(세트는 완성 상태까지 넣은 계산을 넘긴다) */
function itemStatRanges(x,fn=enStats){
 if(!x||typeof x!=='object'||(!x.r&&!x.ax))return {};
 const it=ITEMS[iid(x)],ends=[0,1].map(i=>{const r={...(x.r||it.stats)},ax={...(x.ax||{})};
  if(x.r)for(const k in r){const v=it.stats[k];if(rollable(k,v)){const n=v*(i?ROLL_HI:ROLL_LO);r[k]=Math.abs(v)>=1?Math.max(1,Math.round(n)):Math.round(n*100)/100;}}
  for(const k in ax){const b=affixBounds(axKey(k),it.reqLv||1);if(b)ax[k]=b[i];}
  return fn({...x,r,ax});
 });const out={};for(const k in ends[0])if(ends[0][k]!==ends[1][k])out[k]={min:ends[0][k],max:ends[1][k]};return out;
}
const rollable=(k,v)=>k!=='speed'&&k!=='awlv'&&k!=='sklv'&&typeof v==='number'&&v!==0;
function rint(a,b){a=Math.round(a);b=Math.round(b);return a+Math.floor(Math.random()*(b-a+1));}
const RARITY=[['',0],['빛 머금은 ',1],['빛 서린 ',2],['빛 넘치는 ',3],['햇살 깃든 ',4]];
const axNamed=it=>!!(it.legend||it.mythic||it.tide||it.questItem||it.relic||it.kind==='ex');
/* 옵션 개수 확률 [0,1,2,3,4개] — 레벨 100부터는 빈 장비가 없다 */
function axCount(it,ctx){const L=it.reqLv||1;
 const w=it.relic?[0,15,45,30,10]:it.mythic?[0,0,20,50,30]:it.legend||it.tide?[0,0,45,40,15]:it.questItem?[0,30,45,25,0]:
  L>=100?[[0,55,30,12,3],[0,35,38,20,7],[0,15,40,30,15]][ctx]:L>=30?[[60,28,10,2,0],[42,35,17,6,0],[22,40,27,11,0]][ctx]:[[73,22,5,0,0],[48,40,12,0,0],[25,50,25,0,0]][ctx];
 let x=Math.random()*100;for(let n=0;n<w.length;n++)if((x-=w[n])<0)return n;return w.length-1-[...w].reverse().findIndex(v=>v>0);}
function rollAffixes(it,n){const [sp,ba]=AX_POOL[it.slot]||AX_POOL.ring,has=k=>it.relic&&k in it.relic.mods||k in it.stats&&k!=='hp'&&k!=='def'||k==='light'&&'int' in it.stats||k==='health'&&'luk' in it.stats;
 const A0=sp.filter(k=>!has(k)),B0=ba.filter(k=>!has(k)),ax={};
 for(let i=0;i<n;i++){const from=!B0.length||A0.length&&Math.random()<.65?A0:B0;if(!from.length)break;
  let k=from.splice(Math.floor(Math.random()*from.length),1)[0];const b0=k;if(k.endsWith('_'))k+=AX_EL[Math.floor(Math.random()*AX_EL.length)];
  const [a,b]=affixBounds(b0,it.reqLv||1);ax[k]=b0==='lightRegen'?rint(a*100,b*100)/100:rint(a,b);}
 return ax;}
function rollElement(o,it){if(!it.element)o.el=AX_EL[Math.floor(Math.random()*AX_EL.length)];o.ek=Math.round((.75+Math.random()*.55)*100)/100;}
/* 고유 유물의 고정 옵션: 굴린 값은 x.rm 에 있고, 없으면(예전에 얻은 것) 표의 값 */
const RM_LO=.8,RM_HI=1.25,rmVal=(v,f)=>Math.round(v*f*10)/10;
const relicMods=x=>({...ITEMS[iid(x)].relic.mods,...(x&&x.rm)});
function relicText(x){const R=ITEMS[iid(x)].relic;if(!x||!x.rm)return R.options;
 return Object.entries(R.mods).map(([k,v])=>axName(k)+' +'+x.rm[k]+(k==='lightRegen'?'':'%')+' ('+rmVal(v,RM_LO)+'~'+rmVal(v,RM_HI)+')').join(' · ');}
function rollEquip(id,ctx){const it=ITEMS[id];if(!it||!it.stats)return id;const r={};
  for(const k in it.stats){const v=it.stats[k];if(!rollable(k,v)){r[k]=v;continue;}const f=ROLL_LO+Math.random()*(ROLL_HI-ROLL_LO);r[k]=Math.abs(v)>=1?Math.max(1,Math.round(v*f)):Math.round(v*f*100)/100;}
  const o={id,r};rollElement(o,it);if(it.relic){o.rm={};for(const k in it.relic.mods)o.rm[k]=rmVal(it.relic.mods[k],RM_LO+Math.random()*(RM_HI-RM_LO));}const n=axCount(it,ctx||0);if(n){o.ax=rollAffixes(it,n);o.q=Object.keys(o.ax).length;}return o;}
/* 예전에 얻은 세트·전설·신화·전용 장비·고유 유물: 능력치는 그대로 두고 랜덤 옵션만 한 번 붙여 준다. 바뀐 장비를 돌려준다 */
function axBackfill(x){const it=ITEMS[iid(x)];if(!it||it.type!=='equip'||!it.stats||!axNamed(it)||x.ax||x.axv)return null;
  const o=typeof x==='string'?{id:x}:x;o.ax=rollAffixes(it,axCount(it,0));o.q=Object.keys(o.ax).length;o.axv=1;return o;}
function axBackfillAll(){let n=0;const list=(a,k)=>{const o=a[k]&&axBackfill(a[k]);if(o){a[k]=o;n++;}};
  for(let i=0;i<S.inv.equip.length;i++)list(S.inv.equip,i);for(const id in C)for(const sl in C[id].eq||{})list(C[id].eq,sl);
  if(typeof mgBackfillAll==='function')n+=mgBackfillAll();
  if(n)for(const id in C)calc(C[id]);return n;}
/* 굴린 값이 있으면 그것을 바탕으로 강화를 얹고, 추가 능력치는 그 위에 더한다 */
enStats=function(x){const it=ITEMS[iid(x)];if(!it||!it.stats)return {};const base=(x&&typeof x==='object'&&x.r)||it.stats,en=ien(x),m=enMul(en),lv=it.reqLv||1,o={};
  for(const k in base){const v=base[k];if(!en||k==='speed'||k==='awlv'||k==='sklv'||typeof v!=='number')o[k]=v;else if(k==='atk'&&it.slot==='weapon')o[k]=Math.round(v*(1+m)+en*Math.ceil(lv/20));else o[k]=Math.abs(v)>=5?Math.round(v*(1+m)):Math.round(v*(1+m)*10)/10;}
  const ax=x&&typeof x==='object'&&x.ax;if(ax)for(const k in ax)o[k]=Math.round(((o[k]||0)+ax[k])*100)/100;if(o.int){o.light=(o.light||0)+o.int;delete o.int;}if(o.luk){o.health=(o.health||0)+o.luk;delete o.luk;}return o;};
enName=function(x){const it=ITEMS[iid(x)];if(!it)return '';const q=(x&&typeof x==='object'&&x.q)||0;return (axNamed(it)?'':RARITY[q][0])+it.name+(ien(x)?' +'+ien(x):'');};
/* 강화 결과도 굴린 값·추가 능력치를 지킨다 */
const _enSet_r=enSet;enSet=function(t,v){const old=enGet(t);if(old&&typeof old==='object'&&(old.r||old.ax||old.ek)){v=typeof v==='string'?{id:v,en:0,fc:0}:v;if(old.r)v.r=old.r;for(const k of ['el','ek','rm','axv'])if(old[k])v[k]=old[k];if(old.ax){v.ax=old.ax;v.q=old.q;}}return _enSet_r(t,v);};
/* 얻을 때 굴린다: 상점 구매는 제외 */
const _addItem_r=addItem;addItem=function(id,n){const it=ITEMS[id];S._lastRoll=null;if(!it||it.type!=='equip'||S._noRoll){S._rq=0;return _addItem_r(id,n);}n=n||1;
  for(let i=0;i<n;i++){if(S.inv.equip.length>=240){toast('장비 칸이 가득 찼다');S._rq=0;return false;}const o=rollEquip(id,S._rq||0);S.inv.equip.push(o);S._lastRoll=o;}S._rq=0;return true;};
const _buy_r=buy;buy=function(id){S._noRoll=true;try{_buy_r(id);}finally{S._noRoll=false;}};
/* 정예·보스 드롭은 더 좋은 확률 */
const _dropLoot_r=dropLoot;dropLoot=function(e){const n0=drops.length;_dropLoot_r(e);const rq=e.elite?1:(e.boss||e.fboss||e.rboss||(e.gb))?2:0;for(const d of drops.slice(n0))d.rq=rq;};
/* 판매가: 추가 능력치 1개마다 +50% */
const _sellEquip_r=sellEquip;sellEquip=function(idx){const x=S.inv.equip[idx],q=(x&&x.q)||0;if(!q||ITEMS[iid(x)].starter)return _sellEquip_r(idx);const c0=S.coins;_sellEquip_r(idx);const got=S.coins-c0;S.coins+=Math.round(got*0.5*q);};
