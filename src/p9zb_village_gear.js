/* ===== 마을 상점: 그 동네 몬스터 레벨 -5 의 기본 장비 =====
   마을 둘레 사냥터(포털 3칸 이내)에서 가장 낮은 몬스터 레벨을 그 마을의 레벨로 본다.
   사냥터가 없는 이야기 마을은 그 장의 몬스터 레벨을 쓴다.
   그 레벨 -5 이하에서 가장 높은 일반 장비(세온 무기·브란 무기·모자·상의·신발·반지)를 어느 상점에서든 판다. 등급 없는 기본품. */
const VG_CACHE={};
function villageMobLv(m){if(m in VG_CACHE)return VG_CACHE[m];const lvOf=k=>{const sp=(MAPS[k].spawns||[]).map(s=>MOBS[s.mob]&&MOBS[s.mob].lv).filter(x=>x>0);return sp.length?Math.min(...sp):null;};
  let best=null;const seen={[m]:0},q=[m];
  if(!MAPS[m].safe&&lvOf(m))best=lvOf(m);
  while(q.length){const k=q.shift();if(seen[k]>=3)continue;for(const p of MAPS[k].portals||[]){if(!MAPS[p.to]||p.to in seen)continue;seen[p.to]=seen[k]+1;const l=MAPS[p.to].safe?null:lvOf(p.to);if(l)best=best==null?l:Math.min(best,l);if(!MAPS[p.to].waypoint)q.push(p.to);}}
  if(best==null){/* 이야기 마을: 그 장, 없으면 앞 장들의 몬스터 레벨 */const i0=CHAPTERS.findIndex(c=>(c.maps||[]).some(x=>(x.id||x)===m));
    for(let i=i0;i>=0&&best==null;i--){let mx=null;for(const x of CHAPTERS[i].maps||[]){const k=x.id||x,l=MAPS[k]&&!MAPS[k].safe&&lvOf(k);if(l)mx=mx==null?l:Math.max(mx,l);}best=mx;}}
  return VG_CACHE[m]=best;}
/* 사냥 허브(레벨업 모드 마을)는 몬스터 레벨 대신 내 레벨 -10 */
const isHuntHub=m=>typeof HUNT_HUBS!=='undefined'&&HUNT_HUBS.some(h=>h.id===m);
function villageGear(m){const hub=isHuntHub(m),L=hub?S.lv:villageMobLv(m);if(L==null)return [];const t=Math.max(1,L-(hub?10:5)),pool=[...LevelLoot.common].filter(id=>ITEMS[id]&&ITEMS[id].type==='equip'&&Number.isFinite(ITEMS[id].price));
  const pick=(slot,who)=>{const c=pool.filter(id=>ITEMS[id].slot===slot&&(!who||ITEMS[id].who===who));const ok=c.filter(id=>ITEMS[id].reqLv<=t).sort((a,b)=>ITEMS[b].reqLv-ITEMS[a].reqLv);return ok[0]||c.sort((a,b)=>ITEMS[a].reqLv-ITEMS[b].reqLv)[0];};
  return [pick('weapon','seon'),pick('weapon','bran'),pick('hat'),pick('coat'),pick('boots'),pick('ring')].filter(Boolean);}
const _tradeRows_vg=tradeRows;tradeRows=function(tab){const rows=_tradeRows_vg(tab);if(tab!=='buy'||S.win!=='shop'||!M)return rows;
  const have=new Set(rows.map(r=>r.id));for(const id of villageGear(M.id))if(!have.has(id)){rows.push({id});have.add(id);}return rows;};
