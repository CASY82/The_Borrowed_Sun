/* 원소 수치는 저장하지 않는다. 장비 교체와 캐릭터 교대 즉시 재계산한다. */
const Elements=(()=>{
 const weak={fire:'water',frost:'fire',wind:'frost',bind:'wind',shock:'bind',water:'shock',sun:'ink',ink:'sun'};
 const keys=Object.keys(weak),name=k=>EL[k].n;
 const pairs=[['fire','frost','열충격',35],['water','shock','전도',30],['sun','ink','개기일식',35],['wind','bind','파열',30]];
 const innate={seon:['sun','fire'],bran:['bind','shock'],dawn:['ink','frost'],miru:['shock','wind'],tesa:['ink','bind'],ina:['water','wind'],goram:['bind','fire'],kkotdam:['sun','water']};
 const species={water:'water',fire:'fire',wind:'wind',earth:'bind',ice:'frost',light:'sun',spark:'shock',shadow:'ink',salt:'water',wood:'wind',mist:'water',burnt:'fire',ink:'ink',bat:'wind',crab:'water',boss:'ink'};
 const themes=[[/불꽃|불씨|용암|화염|열석|잿불|그을|화산/,'fire'],[/빙|서리|얼음|눈꽃|겨울|얼어/,'frost'],[/전기|뇌전|번개|천둥/,'shock'],[/바람|날개|깃털|폭풍|독수리/,'wind'],[/그림자|먹물|먹빛|잉크|그늘|어둠|공허/,'ink'],[/태양|햇|등불|등대|빛|광채/,'sun'],[/파도|바다|물결|소금|조개|밀물|썰물/,'water'],[/사슬|매듭|쇠|철갑|시계|바위/,'bind']];
 function theme(d,id){
  const match=themes.find(([re])=>re.test(d.name));
  if(match)return match[1];
  let h=0;for(const c of id)h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;
  return keys[h%keys.length];
 }
 const mobs=new WeakMap(),gear=new Map();
 function profile(e){
  const d=e.d;
  if(!mobs.has(d)){
   const el=d.element||species[d.bz]||species[d.vk]||theme(d,d.id||e.kind||d.name);
   mobs.set(d,{el,weak:d.weakEl||weak[el],res:d.resistEl||el});
  }
  return mobs.get(d);
 }
 function option(x){
  const id=iid(x),it=ITEMS[id];if(!it||!['equip','mgear'].includes(it.type))return null;
  if(!gear.has(id)){
   const tier=it.mythic?3:it.legend?2:it.rare||/v[123]$/.test(id)?1:0;
   const slot=it.slot||it.mslot,weapon=['weapon','mw'].includes(slot),ring=['ring','mk'].includes(slot);
   const el=it.element||theme(it,id),pct=(weapon?[3,5,7,9]:[2,3,4,5])[tier],off=weapon||ring;
   gear.set(id,{el,pct,off,weapon,label:name(el)+(off?' 추가 피해 +':' 저항 +')+pct+'%'});
  }
  return gear.get(id);
 }
 function identity(ch){return ch.id==='seon'&&S.g2?.proto?'dawn':ch.id;}
 function equipped(ch){return Object.values(ch.eq||S.g2?.meq?.[ch.id]||{}).map(option).filter(Boolean);}
 function resistance(ch,k){
  let v=innate[identity(ch)]?.includes(k)?10:0;
  for(const o of equipped(ch))if(!o.off&&o.el===k)v+=o.pct;
  return Math.min(30,v);
 }
 function status(ch){return keys.map(k=>[name(k),resistance(ch,k)]).filter(a=>a[1]).map(([n,v])=>n+' '+v+'%');}
 function label(e){const p=profile(e);return ' · 약점 '+name(p.weak)+' / 내성 '+name(p.res);}
 function damage(e,v,ch,el){
  if(v<=0||e.gone||e.state==='bound')return v;
  const p=profile(e),boss=e.boss||e.fboss||e.gb||e.g2boss||e.rboss||e.d.midp;
  const rate=k=>k===p.weak?(boss?115:125):k===p.res?(boss?90:80):100;
  let pct=rate(el),prime=keys.includes(el)?el:null;
  for(const o of equipped(ch))if(o.off){
   pct+=o.pct*rate(o.el)/100;
   if(!prime&&o.weapon)prime=o.el;
  }
  if(prime&&S.time>=(e.reactAt||0)){
   const last=e.elementMark;
   const pair=last&&last.until>=S.time&&prime!==last.el&&pairs.find(([a,b])=>(a===prime&&b===last.el)||(b===prime&&a===last.el));
   if(pair){
    pct+=pair[3]/(boss?2:1);e.reactAt=S.time+1.5;delete e.elementMark;
    floats.push({x:e.x+e.w/2,y:e.y-24,t:pair[2],life:.85,col:'#ffe599'});
   }else e.elementMark={el:prime,until:S.time+3};
  }
  return Math.max(1,Math.round(v*Math.min(165,pct)/100));
 }
 // 몬스터 갱신 중 발생하는 타격에만 공격자를 연결한다.
 let source=null;
 function tick(e,dt){const old=source;source=e;try{return updateMob(e,dt);}finally{source=old;}}
 function projectile(p,dmg){const old=source;source=p.source;try{hurtPlayer(dmg,p.x);}finally{source=old;}}
 function incoming(ch,dmg){return source&&dmg>0?Math.max(1,Math.round(dmg*(1-resistance(ch,profile(source).el)/100))):dmg;}
 return {profile,option,status,label,damage,tick,projectile,incoming,resistance,pairs};
})();
