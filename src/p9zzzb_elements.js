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
 const effects={fire:'화상',frost:'둔화 · 3중첩 빙결',shock:'연쇄 번개',water:'젖음 · 번개 피해 증가',wind:'관통 · 밀치기',sun:'주변 폭발',ink:'부식 · 피해 증가',bind:'속박'};
 function option(x){
  const id=iid(x),it=ITEMS[id];if(!it||!['equip','mgear'].includes(it.type))return null;
  if(!gear.has(id)){
   const tier=it.mythic?3:it.legend?2:(it.type==='mgear'&&it.tier>=2)||it.rare||/v[123]$/.test(id)?1:0;
   const slot=it.slot||it.mslot,weapon=['weapon','mw'].includes(slot),ring=['ring','mk'].includes(slot);
   const el=it.element||theme(it,id),pct=weapon?0:[2,3,4,5][tier],off=weapon||ring;
   gear.set(id,{el,pct,off,weapon,tier,label:name(el)+(off?' 추가 피해 +':' 저항 +')+pct+'%'});
  }
  const o=gear.get(id);if(!o.weapon)return o;
  const atk=it.type==='mgear'?refDmg()*it.stats.atk/100:enStats(x).atk;
  const [min,max]=[[5,9],[9,15],[15,25],[20,30]][o.tier].map(n=>Math.max(1,Math.round((atk||0)*n/100)));
  return {...o,min,max,label:name(o.el)+' 피해 +'+min+'~'+max,effect:'명중 시 20% · '+effects[o.el]};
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
 const isBoss=e=>e.boss||e.fboss||e.gb||e.g2boss||e.rboss||e.d.midp;
 let secondary=false;
 function extra(e,ch,v,burn=false){
  if(e.gone||e.state==='bound'||e.hp<=0)return;
  const {stun,vx}=e;
  secondary=true;
  try{
   if(ch.d&&typeof hitMobBy==='function')hitMobBy(e,Math.max(1,Math.round(v)),ch,0);
   else hitMob(e,v,0,burn?'weaponBurn':'weaponProc');
  }finally{secondary=false;if(burn&&!e.gone){e.stun=stun;e.vx=vx;}}
 }
 function proc(e,ch,v){
  if(secondary||v<=0||e.gone||e.state==='bound')return;
  const o=option(ch.eq?.weapon||S.g2?.meq?.[ch.id]?.mw);
  if(!o?.weapon||Math.random()>=.2)return;
  const k=o.el,boss=isBoss(e),dir=e.x>=(ch.x??P.x)?1:-1;
  if((boss&&['bind','frost'].includes(k))||(e.hp<=0&&!['shock','sun','wind'].includes(k)))return;
  floats.push({x:e.x+e.w/2,y:e.y-38,t:effects[k].split(' · ')[0],life:.75,col:'#ffe599'});
  if(k==='fire')e.weaponBurn={ch:ch.d?ch:null,v:v*.08,left:3,next:S.time+1};
  if(k==='water')e.wetUntil=S.time+4;
  if(k==='ink')e.corrodedUntil=S.time+3;
  if(k==='bind')e.rootUntil=S.time+1.2;
  if(k==='frost')applyEl(e,k,1);
  if(k==='wind'&&!boss)e.vx=dir*125;
  if(!['shock','sun','wind'].includes(k))return;
  const dist=t=>Math.hypot(t.x-e.x,t.y-e.y);
  const targets=live().filter(t=>t!==e&&!t.gone&&t.hp>0&&t.state!=='bound'&&dist(t)<(k==='sun'?85:140)&&
   (k!=='wind'||((t.x-e.x)*dir>0&&Math.abs(t.y-e.y)<36))).sort((a,b)=>dist(a)-dist(b));
  for(const t of targets.slice(0,k==='shock'?2:k==='wind'?1:4)){
   if(k==='shock')vfxLine(e,t,EL.shock.rgb);
   extra(t,ch,v*(k==='sun'?.25:.4)*(k==='shock'&&t.wetUntil>S.time?1.25:1));
  }
 }
 function damage(e,v,ch,el){
  if(secondary)return v;
  if(v<=0||e.gone||e.state==='bound')return v;
  const p=profile(e),boss=isBoss(e);
  const rate=k=>(k===p.weak?(boss?115:125):k===p.res?(boss?90:80):100)*(k==='shock'&&e.wetUntil>S.time?1.25:1);
  let flat=0;
  let pct=rate(el),prime=keys.includes(el)?el:null;
  for(const o of equipped(ch))if(o.off){
   if(o.weapon)flat=(o.min+Math.floor(Math.random()*(o.max-o.min+1)))*rate(o.el)/100;
   else pct+=o.pct*rate(o.el)/100;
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
  return Math.max(1,Math.round((v*Math.min(165,pct)/100+flat)*(e.corrodedUntil>S.time?1.1:1)));
 }
 // 몬스터 갱신 중 발생하는 타격에만 공격자를 연결한다.
 let source=null;
 function tick(e,dt){const burn=e.weaponBurn;
  if(burn&&S.time>=burn.next){
   burn.next=S.time+1;if(!--burn.left)delete e.weaponBurn;
   extra(e,burn.ch||A(),burn.v,true);if(e.gone)return;
  }
  const old=source,x=e.x;source=e;try{updateMob(e,dt);if(e.rootUntil>S.time&&!e.gone){e.x=x;e.vx=0;}}finally{source=old;}}
 function projectile(p,dmg){const old=source;source=p.source;try{hurtPlayer(dmg,p.x);}finally{source=old;}}
 function incoming(ch,dmg){return source&&dmg>0?Math.max(1,Math.round(dmg*(1-resistance(ch,profile(source).el)/100))):dmg;}
 return {profile,option,status,label,damage,proc,tick,projectile,incoming,resistance,pairs};
})();
