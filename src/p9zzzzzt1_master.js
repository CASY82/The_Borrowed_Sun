/* 직접 투자한 각성 숙련만 센다. 전투 중 카운터는 저장 데이터에 넣지 않는다. */
const ElementMaster=(()=>{
 const skills={
  fire:'잔불 폭발 · 최대 화상 적 처치 시 남은 화상 30%를 주변에',
  sun:'작은 해 · 세 번째 태양 폭발 0.4초 뒤 첫 타격의 35%',
  shock:'끝벼락 · 연쇄 끝에 45% 낙뢰 (단일 대상 포함)',
  frost:'얼음 파편 · 빙결 처치 시 근처에 파편 3개',
  water:'용솟음 · 취약 중 치명타 피해 40% 추가 (적마다 3초)',
  wind:'회오리눈 · 휩쓸림 기절·흔들림 지점으로 1초간 모음',
  bind:'끊어진 고리 · 조이기 해제 시 주변에 조이기 피해 40%',
  crush:'충격파 · 강타 피해의 30%를 주변에',
  ink:'먹물 자국 · 2초 미만 독 처치 시 가까운 한 적에 독 1회',
  shadow:'잔상 · 세 번째 추격마다 직격 피해의 25% 추가'
 };
 const ids=new WeakMap(),counts=new WeakMap(),bolts=new WeakSet();
 const gear=(ch,k)=>!!ch.st?.relics?.some(r=>r.kind==='em_'+k);
 function has(ch,k){
   if(!ch?.sk)return false;
   const list=SKILLS[ch.id];if(!list)return false;
   if(!ids.has(list)){
    const map={};for(const s of list)if(s.id.endsWith('_mas')&&skills[s.el])(map[s.el]??=[]).push(s.id);
    ids.set(list,map);
   }
   return !!ids.get(list)[k]?.some(id=>ch.sk[id]>=20);
 }
 function hint(ch,s){
   const n=ch.sk[s.id]||0;
   if(s.id.endsWith('_mas')&&skills[s.el])return (n>=20?'마스터 · ':'직접 투자 '+(20-n)+'점 후 · ')+skills[s.el];
   if(s.name==='해의 열'&&n<10)return (10-n)+'점 후 태양빛 요구량 −1겹';
   const next=[7,14,20].find(i=>i>n);
   if(s.name==='기름 먹인 천'&&next)return (next-n)+'점 후 화상 상한 +1겹';
 }
 function third(ch,k){
   let c=counts.get(ch);if(!c||c.map!==M||c.sk!==ch.sk)counts.set(ch,c={map:M,sk:ch.sk});
   c[k]=((c[k]||0)+1)%3;return !c[k];
 }
 const near=(e,r=120)=>nearE(midE(e),r).filter(o=>o!==e&&o.hp>0);
 const nearestOther=e=>near(e,200).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y))[0];
 let secondary=0;
 function fixed(e,v){
   if(!e||e.gone||e.state==='bound'||!(v>0))return;
   secondary++;try{iceHurt(e,v,false);}finally{secondary--;}
 }
 function pulse(e,name,color){
   const {x,y}=midE(e);burst(x,y,color,9,70);
   if(floats.length<48)floats.push({x,y:e.y-30,t:name,life:.75,col:color});
 }
 function death(e,ch){
   if(secondary||e.gone||e.noReward)return;
   const enemies=near(e);
   if(!enemies.length)return;
   if(has(ch,'fire')&&burnN(e)>=burnCap(ch)&&e.popFrame!==S.time){
     const left=e.burns.reduce((n,b)=>n+b.m*Math.ceil(b.t/.5),0);
     pulse(e,'잔불 폭발','#ffa168');for(const o of enemies)echo(o,left*.3);
   }
   if(has(ch,'frost')&&iced(e)){
     pulse(e,'얼음 파편','#adf2ff');
     for(let i=0;i<3;i++){const o=enemies[i%enemies.length];vfxLine(e,o,EL.frost.rgb);echo(o,.45);}
   }
   if(has(ch,'ink')&&e.inkT>0&&(e.inkReal??e.inkAge??0)<2){
     const o=nearestOther(e);if(o){pulse(o,'먹물 자국','#caaaff');echo(o,e.inkM*Math.min(e.inkCap||2,1+(e.inkAge||0)*.1));}
   }
 }
 function echo(e,m){secondary++;try{dotHit(e,m);}finally{secondary--;}}
 function solar(ch,e,v){
   if(!has(ch,'sun')||!third(ch,'sun'))return;
   const map=M;later(.4,()=>{if(M!==map||e.gone||!has(ch,'sun'))return;
    pulse(e,'작은 해','#ffdb83');fixed(e,v*.35);});
 }
 function bolt(ch,e,v){
   if(!has(ch,'shock'))return;
   const c=SkillElements.current();
   if(c){if(bolts.has(c))return;bolts.add(c);}
   pulse(e,'끝벼락','#ffea84');fixed(e,v*.45);
 }
 function tick(e,dt){
   if(e.vortex>S.time&&has(e.windOwner,'wind'))for(const o of near(e,132))if(!bigE(o))o.x+=(e.vortexX-midE(o).x)*Math.min(1,dt*4);
   if(!e.release||bound(e))return;
   const {ch,v}=e.release;delete e.release;
   if(v&&has(ch,'bind')){pulse(e,'끊어진 고리','#e1eaff');for(const o of near(e))fixed(o,v*.4);}
   if(!bigE(e)&&gear(ch,'bind')&&!(e.cuffCD>S.time)&&Math.random()<.2){
     bindE(e,1);delete e.release;e.cuffCD=S.time+6;pulse(e,'재속박','#dbdafa');
   }
 }
 const reactions={
  'shock+water':'전도 · 취약 대상에서 한 번 더 방전',
  'fire+wind':'화염 폭풍 · 화상 3겹부터 주변을 당김',
  'crush+frost':'쇄빙 · 기존 빙결을 깨고 파편 피해',
  'bind+ink':'침식 · 속박 중 독 성장 +2초',
  'shadow+sun':'일식 · 기존 그림자 표식을 소모해 폭발',
  'frost+water':'급속 냉각 · 취약 중 냉기 +1'
 };
 const pair=(a,b)=>[a,b].sort().join('+');
 function reaction(k,e){
   return k==='shock+water'||k==='frost+water'?vuln(e)>0:k==='fire+wind'?burnN(e)>=3:
    k==='crush+frost'?iced(e):k==='bind+ink'?bound(e):k==='shadow+sun'?e.markT>S.time:false;
 }
 function react(k,e,v){
   pulse(e,reactions[k].split(' ·')[0],'#ffdb83');
   switch(k){
    case 'shock+water':{const o=nearestOther(e);if(o){vfxLine(e,o,EL.shock.rgb);fixed(o,v*.35);}break;}
    case 'fire+wind':for(const o of near(e,145))if(!bigE(o))o.x+=(midE(e).x-midE(o).x)*.45;break;
    case 'crush+frost':e.frozenT=0;iceBreak(e);fixed(e,v*.35);break;
    case 'bind+ink':if(e.inkT>0)e.inkAge=(e.inkAge||0)+2;break;
    case 'shadow+sun':e.markT=0;for(const o of near(e))fixed(o,v*.4);break;
    case 'frost+water':applyEl(e,'frost',0,{stacks:1,noArc:true});break;
   }
 }
 function ready(ch,s){return s.bk&&s.el==='sun'&&live().some(e=>sunN(e)>=sunNeed(ch)&&e.sunBy!==s.id);}
 return {has,gear,hint,death,third,solar,bolt,tick,near,pulse,fixed,pair,reactions,reaction,react,ready,reset:ch=>counts.delete(ch)};
})();
