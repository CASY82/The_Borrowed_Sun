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
 function option(x,ch){
  const id=iid(x),it=ITEMS[id];if(!it||!['equip','mgear'].includes(it.type))return null;
  if(!gear.has(id)){
   const tier=it.mythic?3:it.legend?2:(it.type==='mgear'&&it.tier>=2)||it.rare||/v[123]$/.test(id)?1:0;
   const slot=it.slot||it.mslot,weapon=['weapon','mw'].includes(slot),ring=['ring','mk'].includes(slot);
   const el=it.element||theme(it,id),pct=weapon?0:[2,3,4,5][tier],off=weapon||ring;
   gear.set(id,{el,pct,off,weapon,tier,label:name(el)+(off?' 추가 피해 +':' 저항 +')+pct+'%'});
  }
  // 굴린 장비는 원소와 세기를 장비마다 따로 갖는다 (p5y rollElement)
  let o=gear.get(id);const ek=typeof x==='object'&&x.ek||1;
  if(typeof x==='object'&&(x.el||x.ek)){const pct=Math.round(o.pct*ek*10)/10,el=x.el||o.el;o={...o,el,pct,label:name(el)+(o.off?' 추가 피해 +':' 저항 +')+pct+'%'};}
  if(!o.weapon)return o;
  const group=it.tide&&TideSets.active(x,ch||A());
  const stats=group?TideSets.effective(x,group):null;
  const attackTier=it.tide?.crown&&group?.count===5?3:o.tier;
  const atk=stats?stats.atk:it.type==='mgear'?refDmg()*(x?.r?.atk??it.stats.atk)/100:enStats(x).atk;
  const [min,max]=[[5,9],[9,15],[15,25],[20,30]][attackTier].map(n=>Math.max(1,Math.round((atk||0)*n*ek/100)));
  return {...o,min,max,label:name(o.el)+' 피해 +'+min+'~'+max,effect:'평타 20% · 스킬별 상이 · '+effects[o.el]};
 }
 function identity(ch){return ch.id==='seon'&&S.g2?.proto?'dawn':ch.id;}
 function equipped(ch){return Object.values(ch.eq||S.g2?.meq?.[ch.id]||{}).map(x=>option(x,ch)).filter(Boolean);}
 // 2탄 동료는 st 가 없고 낀 장비의 합(g2mStats)을 쓴다
 const stOf=ch=>ch.d&&!ch.d.guest&&typeof g2mStats==='function'?g2mStats(ch.id):ch.st;
 function resistance(ch,k){
  let v=innate[identity(ch)]?.includes(k)?10:0;
  for(const o of equipped(ch))if(!o.off&&o.el===k)v+=o.pct;
  v+=(stOf(ch)?.rsa||0)+(stOf(ch)?.['rs_'+k]||0);
  return Math.min(40,Math.round(v*10)/10);
 }
 function status(ch){return keys.map(k=>[name(k),resistance(ch,k)]).filter(a=>a[1]).map(([n,v])=>n+' '+v+'%');}
 // 랜덤 옵션 「원소 피해 증가」: 그 원소로 준 피해에 곱한다
 const boost=(ch,k)=>{const st=k&&stOf(ch);return 1+(st?(st.eda||0)+(st['ed_'+k]||0):0)/100;};
 function bonusStatus(ch){return keys.map(k=>{const p=Math.round((boost(ch,k)-1)*1000)/10,v=ch.st?.['ef_'+k];return p||v?name(k)+' 피해'+(p?' +'+p+'%':'')+(v?' · 추가 +'+axLow('ef_'+k,v)+'~'+v:''):'';}).filter(Boolean);}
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
  if(secondary||ch.d&&typeof G2_SUB!=='undefined'&&G2_SUB||v<=0||e.gone||e.state==='bound')return;
  if(ch.st?.relics)OddRelics.trigger(ch,e);
  const o=option(ch.eq?.weapon||S.g2?.meq?.[ch.id]?.mw);
  if(!o?.weapon||Math.random()>=SkillElements.factors(ch).prob)return;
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
  if(secondary||ch.d&&typeof G2_SUB!=='undefined'&&G2_SUB)return v;
  if(v<=0||e.gone||e.state==='bound')return v;
  const p=profile(e),boss=isBoss(e);
  const rate=k=>(k===p.weak?(boss?115:125):k===p.res?(boss?90:80):100)*(k==='shock'&&e.wetUntil>S.time?1.25:1);
  const f=SkillElements.factors(ch,el);el=f.el;
  let flat=0,weaponEl=null,reaction=false;
  let pct=rate(el),prime=keys.includes(el)?el:null;
  for(const o of equipped(ch))if(o.off){
   if(o.weapon){weaponEl=o.el;flat=f.flat*SkillElements.bonus(ch,el,o.el)*(o.min+Math.floor(Math.random()*(o.max-o.min+1)))*rate(o.el)/100*boost(ch,o.el);}
   else pct+=o.pct*rate(o.el)/100;
   if(!prime&&o.weapon)prime=o.el;
  }
  if(ch.st)for(const k of keys){const hi=ch.st['ef_'+k];if(!hi)continue;const lo=axLow('ef_'+k,hi);
   flat+=f.flat*SkillElements.bonus(ch,el,k)*(lo+Math.floor(Math.random()*(hi-lo+1)))*rate(k)/100*boost(ch,k);}
  if(prime&&S.time>=(e.reactAt||0)){
   const match=k=>k&&pairs.find(([a,b])=>(a===prime&&b===k)||(b===prime&&a===k));
   const last=e.elementMark;
   const pair=match(weaponEl)||(last&&last.until>=S.time&&match(last.el));
   if(pair){
    reaction=true;pct+=pair[3]/(boss?2:1)*(typeof awReact==='function'?awReact(ch):1);e.reactAt=S.time+1.5;delete e.elementMark;
    floats.push({x:e.x+e.w/2,y:e.y-24,t:pair[2],life:.85,col:'#ffe599'});
   }else e.elementMark={el:prime,until:S.time+3};
  }
  return Math.max(1,Math.round(OddRelics.adjust(ch,e,(v*Math.min(165,pct)/100*(keys.includes(el)?boost(ch,el):1)+flat)*(e.corrodedUntil>S.time?1.1:1),false,prime,reaction)));
 }
 // 몬스터 갱신 중 발생하는 타격에만 공격자를 연결한다.
 let source=null,shot=false;
 function tick(e,dt){const burn=e.weaponBurn;
  if(burn&&S.time>=burn.next){
   burn.next=S.time+1;if(!--burn.left)delete e.weaponBurn;
   extra(e,burn.ch||A(),burn.v,true);if(e.gone)return;
  }
  const old=source,x=e.x;source=e;try{updateMob(e,dt);if(e.rootUntil>S.time&&!e.gone){e.x=x;e.vx=0;}}finally{source=old;}}
 function projectile(p,dmg){const old=source;source=p.source;shot=true;try{hurtPlayer(dmg,p.x);}finally{source=old;shot=false;}}
 function incoming(ch,dmg){return source&&dmg>0?Math.max(1,Math.round(OddRelics.adjust(ch,source,dmg*(1-resistance(ch,profile(source).el)/100),true))):dmg;}
 return {isSecondary:()=>secondary,attacker:()=>source,isShot:()=>shot,profile,option,status,bonusStatus,label,damage,proc,tick,projectile,incoming,resistance,pairs};
})();

/* 스킬 ID와 투자 기록은 유지하고 공격 형태에 따라 무기 기여도를 배분한다. */
const SkillElements=(()=>{
 const aliases={shadow:'ink',guard:'sun',crush:'bind'};
 const normalize=k=>aliases[k]||k;
 const rates={basic:[100,20],heavy:[180,35],sniper:[250,50],area:[80,15],multi:[30,6],field:[15,3],summon:[40,8],ult:[300,60]};
 const normal={
  lamp:['fire','basic'],slash:['wind','multi'],arc:['sun','area'],pull:['bind','heavy'],beam:['sun','area'],dawn:['shock','field'],flare:['sun','area'],
  chain:['sun','basic'],strike:['bind','heavy'],bind:['bind','heavy'],whirl:['wind','multi'],collect:['shock','area'],fore:['sun','sniper'],
  palm:['sun','basic'],push:['sun','multi'],dayray:['sun','area'],circle:['sun','area'],sunrise:['sun','field'],fadeout:['sun','area'],thread:['bind','area'],
  s2_watch:['sun','area'],b1_tag:['ink','area'],dm3_strike:['sun','area'],dm3_ult:['sun','ult'],s1_tower:['sun','field'],s3_pillar:['sun','ult'],s3_three:['sun','field'],b3_names:['ink','field'],b1_all:['bind','multi'],b3_sign:['bind','sniper']
 };
 const forms={field:'field',pulse:'field',rain:'field',aura:'field',summon:'summon',fan:'multi',nearest:'heavy',chain:'area',multi:'area',nova:'area',screen:'area',pillar:'area',proj:'area'};
 const affinities={miru:'shock',tesa:'ink',ina:'water',goram:'bind',kkotdam:'sun'};
 const talent={seon:['wick','keen'],bran:['ledger','heavy'],dawn:['noon','dayself']};
 const mateOrders=new Set(['dm1_strike','dm2_strike']);
 /* 새벽 기본 기술 중 스스로 피해를 주는 것 */
 const dawnHits=new Set(['palm','push','dayray','pull','circle','sunrise','fadeout','thread']);
 const hero=ch=>ch.id==='seon'&&S.g2?.proto?'dawn':ch.id;
 function spec(ch,s){
  if(!s?.active)return null;
  const d=AWP[s.id]||{},id=s.id;
  if(hero(ch)==='dawn'&&!ROWS[s.tab]&&!dawnHits.has(id))return null;
  if(/^dm[123]_call$|^dm[12]_ult$/.test(id)||id==='b2_joint'||id.endsWith('_guard')||d.f==='aura'&&!d.tick)return null;
  const base=normal[id];
  if(!base&&!ROWS[s.tab])return null;
  let type=base?.[1]||forms[d.f]||'area';
  if(SUMMON_SKILLS[id])type='summon';
  if((d.slot==='ult'||id.endsWith('_ult'))&&['area','heavy'].includes(type))type='ult';
  const el=normalize(base?.[0]||d.el||s.el||'sun');
  let count=1;
  if(d.tick&&d.dur)count=Math.round(d.dur/d.tick);
  if(d.f==='pulse')count=1+Math.floor(PULSE_DUR(rank(ch,id))/d.tick);
  if(id==='dawn')count=8+Math.floor(rank(ch,id)/2);
  if(d.f==='rain')count=(d.n||5)+(id.startsWith('s3b')?Math.floor(rank(ch,'s3b_sig')/4):0);
  if(id==='s3_three')count=15;
  const scale=type==='field'?Math.min(1,12/count):1;
  const mastery=s.bk&&SKILLS[ch.id].find(x=>x.id.endsWith('_mas')&&x.bk===s.bk&&x.tab===s.tab);
  return {type,el,scale,mastery,aw:!!ROWS[s.tab],tier:ROWS[s.tab]&&s.bk?+s.tab[2]:0,owner:ch,sid:id,own:ROWS[s.tab]?s.el:null,t0:S.time};
 }
 let current=null;
 function scope(ctx,fn){const prev=current;current=ctx;try{return fn();}finally{current=prev;}}
 function capture(fn){const ctx=current;return ctx?()=>scope(ctx,fn):fn;}
 function factors(ch,tag,ctx=current){
  const mate=!!ch.d,who=hero(ch);
  const [pct,chance]=rates[ctx?.type||'basic'],scale=ctx?.scale??1;
  const el=normalize(tag||ctx?.el||(mate?affinities[ch.id]:null));
  const dawn=who==='dawn'&&!mate&&typeof G2_DAWN!=='undefined';
  const role=dawn?G2_DAWN.atkMult:1;
  return {el,flat:pct/100*scale*role,prob:chance/100*scale};
 }
 function bonus(ch,el,k){
  if(ch.d){
   const light=Math.min(3,ch.stage||0);
   const carry=light&&S.g2?.proto?rank(C.seon,'carry'):0;
   return 1+(ch.lendT>0?.1:0)+light*(.05+.002*carry)+(el===k?.1:0);
  }
  if(!el)return 1;
  const ids=talent[hero(ch)];if(!ids)return 1;
  const same=el===k;
  const mastery=current?.mastery;
  return 1+(same?.15:0)+.01*rank(ch,ids[same?0:1])+(mastery?.id?rank(ch,mastery.id)*.005:0);
 }
 function text(ch,s){
  const ids=talent[hero(ch)]||[];
  if(ids.includes(s.id))return (s.id===ids[0]?'동일':'다른')+' 원소 무기 피해 +1%/레벨';
  if(s.id==='carry')return '빛 1단마다 동료 무기 피해 +0.2%/레벨';
  if(s.id.endsWith('_mas'))return '해당 줄기 무기 원소 피해 +0.5%/레벨';
  if(s.id==='lend')return '손등 맞대기 중 동료 무기 원소 피해 +10%';
  if(['give1','chaing','dm1_call','dm1_ult','dm2_ult','dm3_call'].includes(s.id))return '빛 1단당 동료 무기 원소 피해 +5%';
  const ctx=spec(ch,s);if(!ctx)return '';
  const order=mateOrders.has(s.id),f=factors(order?{d:true}:ch,null,ctx),pct=v=>+(100*v).toFixed(2)+'%';
  return EL[ctx.el].n+(order?' · 동료 무기 ':' · 타격당 무기 ')+pct(f.flat)+' · 발동 '+pct(f.prob);
 }
 return {spec,scope,capture,factors,bonus,text,current:()=>current,normalize};
})();
{
 const cast=useSkill;
 useSkill=function(slot){
  const ch=A(),s=skDef(ch,ch.keys[slot]);
  return SkillElements.scope(SkillElements.spec(ch,s),()=>cast(slot));
 };
}
