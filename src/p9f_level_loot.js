/* Shared ordinary equipment by enemy level; authored exclusive drops stay local. */
const LevelLoot=(()=>{
 const common=Object.keys(ITEMS).filter(id=>/^(hook|chain|hat|coat|boots|ring)([1-9]\d*|t[1-9]\d*)$/.test(id)&&ITEMS[id].type==='equip'&&ITEMS[id].price>0&&!ITEMS[id].exclusive&&!['rare','legendary','unique'].includes(ITEMS[id].rarity));
 const commonSet=new Set(common),target=.12;
 // Only explicitly recognised standard equipment enters the shared pool.
 function pool(level){const lv=Math.max(1,Number(level)||1),ceiling=lv+3;
  let eligible=common.filter(id=>ITEMS[id].reqLv<=ceiling);
  if(!eligible.length)eligible=common.filter(id=>ITEMS[id].reqLv===Math.min(...common.map(k=>ITEMS[k].reqLv)));
  const top=Math.max(...eligible.map(id=>ITEMS[id].reqLv));
  return eligible.filter(id=>ITEMS[id].reqLv>=Math.min(lv-9,top-9));
 }
 function apply(d){if(!(d.xp>0||d.coin?.some(n=>n>0)))return;
  const ids=pool(d.lv),rate=1-Math.pow(1-target,1/ids.length);
  // Preserve guaranteed rewards, special drops and any higher authored rates.
  for(const id of ids){const entry=d.drops.find(row=>row[0]===id);if(entry)entry[1]=Math.max(entry[1],rate);else d.drops.push([id,rate]);}
 }
 for(const d of Object.values(MOBS))apply(d);
 return {common:commonSet,pool,target,apply};
})();
