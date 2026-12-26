/* 굴림 폭: 기본값의 98%~105% (다음 단계 장비와 겹치지 않게 좁게) */
const ROLL_LO=0.98,ROLL_HI=1.05;
/* ===== 장비 가변 능력치 (디아블로식) — 떨어지거나 보상으로 받는 장비는 기본 능력치가 -2%~+5% 굴려지고,
   일정 확률로 추가 능력치(✦)가 1개(빛 머금은) 또는 2개(빛 서린) 붙는다. 상점에서 산 장비와 예전 장비는 그대로. ===== */
function affixBounds(k,L){return ({str:[1,2+L*.12],dex:[1,2+L*.12],light:[1,2+L*.12],health:[1,2+L*.12],hp:[Math.max(5,L*2),Math.max(10,L*5)],def:[1,Math.max(2,1+L*.3)],critx:[1,3],skdmg:[1,Math.max(2,Math.round(2+L/40))]})[k]?.map(Math.round);}
const AFFIX=Object.fromEntries(['str','dex','light','health','hp','def','critx','skdmg'].map(k=>[k,L=>rint(...affixBounds(k,L))]));
function itemStatRanges(x){
 if(!x||typeof x!=='object'||(!x.r&&!x.ax))return {};
 const it=ITEMS[iid(x)],ends=[0,1].map(i=>{const r={...(x.r||it.stats)},ax={...(x.ax||{})};
  if(x.r)for(const k in r){const v=it.stats[k];if(typeof v==='number'&&v!==0&&k!=='speed'&&k!=='awlv'&&k!=='sklv'){const n=v*(i?ROLL_HI:ROLL_LO);r[k]=Math.abs(v)>=1?Math.max(1,Math.round(n)):Math.round(n*100)/100;}}
  for(const k in ax){const b=affixBounds(k==='int'?'light':k==='luk'?'health':k,it.reqLv||1);if(b)ax[k]=b[i];}
  return enStats({...x,r,ax});
 });const out={};for(const k in ends[0])if(ends[0][k]!==ends[1][k])out[k]={min:ends[0][k],max:ends[1][k]};return out;
}
function rint(a,b){a=Math.round(a);b=Math.round(b);return a+Math.floor(Math.random()*(b-a+1));}
const RARITY=[['',0],['빛 머금은 ',1],['빛 서린 ',2]];
function rollEquip(id,ctx){const it=ITEMS[id];if(it?.relic||it?.tide)return {id};if(!it||!it.stats)return id;const r={};
  for(const k in it.stats){const v=it.stats[k];if(k==='speed'||k==='awlv'||k==='sklv'||typeof v!=='number'||v===0){r[k]=v;continue;}const f=ROLL_LO+Math.random()*(ROLL_HI-ROLL_LO);r[k]=Math.abs(v)>=1?Math.max(1,Math.round(v*f)):Math.round(v*f*100)/100;}
  const pm=ctx===2?0.5:ctx===1?0.4:0.22,pr=ctx===2?0.25:ctx===1?0.12:0.05,x=Math.random();const q=x<pr?2:x<pr+pm?1:0;const o={id,r};
  if(q){const L=it.reqLv||1,pool=Object.keys(AFFIX).filter(k=>!(k in it.stats)||k==='hp'||k==='def');const ax={};for(let i=0;i<q&&pool.length;i++){const k=pool.splice(Math.floor(Math.random()*pool.length),1)[0];ax[k]=AFFIX[k](L);}o.ax=ax;o.q=q;}return o;}
/* 굴린 값이 있으면 그것을 바탕으로 강화를 얹고, 추가 능력치는 그 위에 더한다 */
enStats=function(x){const it=ITEMS[iid(x)];if(!it||!it.stats)return {};const base=(x&&typeof x==='object'&&x.r)||it.stats,en=ien(x),m=enMul(en),lv=it.reqLv||1,o={};
  for(const k in base){const v=base[k];if(!en||k==='speed'||k==='awlv'||k==='sklv'||typeof v!=='number')o[k]=v;else if(k==='atk'&&it.slot==='weapon')o[k]=Math.round(v*(1+m)+en*Math.ceil(lv/20));else o[k]=Math.abs(v)>=5?Math.round(v*(1+m)):Math.round(v*(1+m)*10)/10;}
  const ax=x&&typeof x==='object'&&x.ax;if(ax)for(const k in ax)o[k]=(o[k]||0)+ax[k];if(o.int){o.light=(o.light||0)+o.int;delete o.int;}if(o.luk){o.health=(o.health||0)+o.luk;delete o.luk;}return o;};
enName=function(x){const it=ITEMS[iid(x)];if(!it)return '';const q=(x&&typeof x==='object'&&x.q)||0;return RARITY[q][0]+it.name+(ien(x)?' +'+ien(x):'');};
/* 강화 결과도 굴린 값·추가 능력치를 지킨다 */
const _enSet_r=enSet;enSet=function(t,v){const old=enGet(t);if(old&&typeof old==='object'&&(old.r||old.ax)){v=typeof v==='string'?{id:v,en:0,fc:0}:v;v.r=old.r;if(old.ax){v.ax=old.ax;v.q=old.q;}}return _enSet_r(t,v);};
/* 얻을 때 굴린다: 상점 구매는 제외 */
const _addItem_r=addItem;addItem=function(id,n){const it=ITEMS[id];S._lastRoll=null;if(!it||it.type!=='equip'||S._noRoll){S._rq=0;return _addItem_r(id,n);}n=n||1;
  for(let i=0;i<n;i++){if(S.inv.equip.length>=240){toast('장비 칸이 가득 찼다');S._rq=0;return false;}const o=rollEquip(id,S._rq||0);S.inv.equip.push(o);S._lastRoll=o;}S._rq=0;return true;};
const _buy_r=buy;buy=function(id){S._noRoll=true;try{_buy_r(id);}finally{S._noRoll=false;}};
/* 정예·보스 드롭은 더 좋은 확률 */
const _dropLoot_r=dropLoot;dropLoot=function(e){const n0=drops.length;_dropLoot_r(e);const rq=e.elite?1:(e.boss||e.fboss||e.rboss||(e.gb))?2:0;for(const d of drops.slice(n0))d.rq=rq;};
/* 판매가: 추가 능력치 1개 +50%, 2개 +100% */
const _sellEquip_r=sellEquip;sellEquip=function(idx){const x=S.inv.equip[idx],q=(x&&x.q)||0;if(!q||ITEMS[iid(x)].starter)return _sellEquip_r(idx);const c0=S.coins;_sellEquip_r(idx);const got=S.coins-c0;S.coins+=Math.round(got*0.5*q);};
