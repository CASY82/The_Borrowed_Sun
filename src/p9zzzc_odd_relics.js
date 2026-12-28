/* 항구의 별난 유물. 고정 옵션은 강화·무작위 접사 계산에서 분리한다. */
const OddRelics=(()=>{
 const labels={critx:'치명타',cdr:'재사용 감소',skdmg:'스킬 피해',dropP:'드롭률',coinP:'광닢',speed:'이동 속도',lightRegen:'광 회복/초'};
 const rows=[
 // 레벨, 이름, 원소, 고정 옵션, 고유 효과, 발동 조건, 피해 또는 감소율
 [50,'고람의 냄비 뚜껑','bind',{critx:4,cdr:4,coinP:12},'덜컹! · 체력 절반 이하일 때 받는 피해 −12%', 'lowGuard',12],
 [60,'할머니의 은골무','frost',{cdr:5,skdmg:5,lightRegen:.6},'한 땀 더 · 체력 80% 이상일 때 피해 +7%','healthy',7],
 [70,'두 그릇째 국자','water',{speed:6,skdmg:7,lightRegen:.8},'넉넉한 한술 · 광 50% 이상일 때 피해 +10%','bright',10],
 [80,'빈방 열쇠 꾸러미','wind',{coinP:20,dropP:10,speed:6},'몰래 들어가기 · 체력 90% 이상인 적에게 피해 +14%','open',14],
 [90,'오늘의 생선구이','fire',{critx:6,skdmg:6,coinP:10},'바싹 익히기 · 화상 중인 적에게 피해 +16%','burn',16],
 [100,'깨지지 않는 찻잔','water',{cdr:5,lightRegen:1,dropP:8},'식기 전에 · 광 30% 미만일 때 받는 피해 −10%','dimGuard',10],
 [110,'란 포구의 뒤집힌 우산','shock',{speed:8,critx:5,cdr:5},'벼락받이 · 젖거나 감전된 적에게 피해 +16%','storm',16],
 [120,'막차를 놓친 회중시계','sun',{cdr:7,critx:4,speed:4},'마지막 종 · 체력 25% 이하인 적에게 피해 +12%','finish',12],
 [130,'반죽 평정자','bind',{skdmg:9,critx:5,dropP:6},'납작하게 · 속박 또는 빙결 중인 적에게 피해 +18%','held',18],
 [140,'빈 바늘의 대어','water',{dropP:14,coinP:15,critx:4},'월척 · 정예 또는 보스에게 피해 +7%','elite',7],
 [150,'반송 불가 도장','ink',{cdr:6,critx:6,lightRegen:.8},'반송 불가 · 표식 또는 부식 중인 적에게 피해 +15%','marked',15],
 [160,'녹룡이 새겨진 패','wind',{critx:5,skdmg:6,speed:5},'용의 숨 · 소환수 공격 피해 +12%','summon',12],
 [170,'거꾸로 보는 망원경','frost',{critx:8,skdmg:7,speed:5},'먼 수평선 · 가로 거리 120 이상에서 피해 +13%','far',13],
 [180,'벌이 떠난 꿀단지','fire',{lightRegen:1.2,coinP:14,cdr:5},'끈끈한 약속 · 가로 거리 60 이내에서 받는 피해 −9%','nearGuard',9],
 [190,'지워지는 깃펜','ink',{skdmg:10,cdr:6,dropP:8},'덧쓰기 · 원소 반응이 일어난 타격 피해 +17%','reaction',17],
 [200,'나루지기의 매듭','bind',{speed:7,dropP:8,skdmg:6},'닻 내리기 · 가로 거리 60 이내에서 피해 +9%','close',9],
 [215,'구김살 없는 다리미','fire',{skdmg:9,cdr:6,critx:5},'잔열 · 장판과 연타 피해 +11%','pulse',11],
 [225,'세 번 흐른 모래시계','frost',{cdr:7,speed:6,lightRegen:1},'시간 유예 · 보스에게 받는 피해 −10%','bossGuard',10],
 [240,'등의 홀 문고리','shock',{critx:7,skdmg:9,coinP:15},'문을 열어라 · 평타와 강타 피해 +14%','impact',14],
 [250,'일식을 품은 흑진주','sun',{critx:6,skdmg:7,cdr:5},'금환식 · 적의 약점 원소로 공격 시 피해 +10%','weak',10]
 ];
 // 직격에만 발동. 무기를 바꿔도 캐릭터별 재사용 시간은 유지한다.
 const triggers={
  lowGuard:[12,'체력 절반 이하 명중 시 3초간 최대 HP 5% 보호막',(ch,e)=>{
   if(ch.hp>ch.st.hpMax*.5||ch.buf.ward)return false;
   ch.buf.ward={t:3,amt:Math.max(1,Math.round(ch.st.hpMax*.05))};return true;
  }],
  bright:[6,'명중 시 광 3 회복',ch=>{
   if(ch.L>=Lmx(ch))return false;
   ch.L=Math.min(Lmx(ch),ch.L+3);return true;
  }],
  storm:[7,'명중한 적을 2초간 젖게 함',(ch,e)=>{
   if(e.hp<=0)return false;
   e.wetUntil=Math.max(e.wetUntil||0,S.time+2);return true;
  }],
  marked:[9,'명중한 적을 2초간 부식시킴',(ch,e)=>{
   if(e.hp<=0)return false;
   e.corrodedUntil=Math.max(e.corrodedUntil||0,S.time+2);return true;
  }],
  impact:[6,'명중한 일반 적을 0.6초간 기절시킴',(ch,e)=>{
   if(e.hp<=0||e.elite||boss(e))return false;
   e.stun=Math.max(e.stun||0,.6);return true;
  }]
 };
 const cooldowns=new WeakMap();
 function trigger(ch,e){
  const kind=ITEMS[iid(ch.eq?.weapon)]?.relic?.kind,t=triggers[kind];
  if(!t||!ch.st?.relics?.some(r=>r.kind===kind))return;
  const cd=cooldowns.get(ch)||{};
  if(cd[kind]>S.time||!t[2](ch,e))return;
  cd[kind]=S.time+t[0];cooldowns.set(ch,cd);
 }
 const ids=rows.map(([lv,name,element,mods,desc,kind,power],cell)=>{
  const id='odd_'+lv,slot=cell%2?'ring':'weapon',ref=refGear(slot,lv);
  const stats=slot==='weapon'?{atk:Math.round(ref.stats.atk*1.12)}:{hp:Math.round(ref.stats.hp*.9)};
  const options=Object.entries(mods).map(([k,v])=>labels[k]+' +'+v+(k==='lightRegen'?'':'%')).join(' · ');
  ITEMS[id]={name,type:'equip',slot,who:'any',icon:slot==='weapon'?'hook':'ring',exclusive:true,rare:true,reqLv:lv,
   price:Math.max(1000,Math.round(ref.price*2)),stats,element,desc,relic:{cell,mods,kind,power,options,trigger:triggers[kind]&&triggers[kind][1]+' · '+triggers[kind][0]+'초마다'}};
  return id;
 });
 // 기존 고유 장비와 같은 레벨 구간·획득 경로를 사용한다.
 for(const [key,lv,name,element,cell,desc] of [
  ['fire',60,'꺼지지 않는 심지','fire',1,'화상 상한 +3겹 · 봉랍 폭발은 5겹 유지'],
  ['sun',90,'정오의 파편','sun',3,'태양빛 요구량 −1겹 · 최소 3겹 · 다른 기술로 폭발'],
  ['ink',110,'심연의 잉크병','ink',5,'독 성장 속도 2배 · 최대 배율 유지'],
  ['shock',130,'하늘을 꿰는 못','shock',7,'연쇄 대상 +3명'],
  ['frost',150,'겨울의 유언','frost',9,'빙결 면역 보스에게 서리 직격 피해 +35%'],
  ['shadow',170,'두 번째 그림자','ink',11,'그림자 추가 추격 +25%p · 최대 100%'],
  ['bind',190,'집행자의 족쇄','bind',13,'일반 적 속박 종료 시 20%로 1초 재속박 · 6초 대기']
 ]){
  const id='element_ring_'+key,ref=refGear('ring',lv);
  ITEMS[id]={name,type:'equip',slot:'ring',who:'any',icon:'ring',exclusive:true,rare:true,reqLv:lv,
   price:Math.round(ref.price*2),stats:{hp:Math.round(ref.stats.hp*.9)},element,desc,
   relic:{cell,mods:{skdmg:5,critx:3},kind:'em_'+key,power:0,options:'스킬 피해 +5% · 치명타 +3%'}};
  ids.push(id);
 }
 const im=new Image(),cache=[];
 const ready=new Promise(resolve=>{
  im.onload=resolve;im.onerror=()=>{GameArt.errors.push('odd-relics.png');resolve();};
  im.src='./assets/odd-relics.png';
 });
 GameArt.ready=Promise.all([GameArt.ready,ready]);
 const oldIcon=icon;
 icon=function(x){
  const r=ITEMS[iid(x)]?.relic;if(!r||!im.naturalWidth)return oldIcon(x);
  const special=r.kind.startsWith('em_'),i=special?r.kind:r.cell;if(cache[i])return cache[i];
  const c=mkC(96,96);c.getContext('2d').drawImage(im,r.cell%5*96,Math.floor(r.cell/5)*96,96,96,0,0,96,96);
  if(special){
   const g=c.getContext('2d'),color={fire:'#ff8055',sun:'#ffdc66',ink:'#8470cd',shock:'#7bbaff',frost:'#b5f4ff',shadow:'#de89ef',bind:'#a9c0c6'}[r.kind.slice(3)];
   g.fillStyle='#181426';g.fillRect(60,60,36,36);g.fillStyle=color;
   for(let j=-3;j<=3;j++){const w=4-Math.abs(j);g.fillRect(78-w*4,76+j*4,w*8,4);}
   g.fillStyle='#fff';g.fillRect(74,70,6,6);
  }
  return cache[i]=c;
 };
 const oldName=enName;
 enName=x=>(ITEMS[iid(x)]?.relic?'【고유】':'')+oldName(x);
 function boss(e){return !!(e.boss||e.fboss||e.rboss||e.gb||e.g2boss||e.d.midp||e.kind==='post_raid');}
 function pool(lv){
  // 2탄 마지막 사냥터부터 플레이어 레벨에 맞춰 상위 유물까지 개방.
  const cap=S.g2?.proto&&lv>=185?Math.max(lv,S.lv):lv;
  return ids.filter(id=>ITEMS[id].reqLv<=cap&&ITEMS[id].reqLv>=Math.min(lv,cap)-35);
 }
 function pick(e){
  if(e.noReward||e.summon||e.d.noReward||!(e.d.xp>0)||!(e.d.lv>=50))return;
  const chance=boss(e)?.06:e.elite?.015:.003;
  if(Math.random()>=chance*Math.min(1.5,A().st.dropMul||1))return;
  const eligible=pool(e.d.lv);return eligible[Math.floor(Math.random()*eligible.length)];
 }
 const oldLoot=dropLoot;
 dropLoot=function(e){
  oldLoot(e);const id=pick(e);if(!id)return;
  drops.push({id,amt:1,x:e.x+e.w/2-4,y:e.y,vx:rnd(-40,40),vy:-180,life:60,t:0,onGround:false,w:10,h:10,pick:.4});
 };
 function adjust(ch,e,v,incoming,el,reaction){
  const list=ch.st?.relics;if(!list?.length||v<=0)return v;
  let total=0;
  const dist=Math.abs(P.x+P.w/2-e.x-e.w/2),type=SkillElements.current()?.type||'basic';
  for(const {kind,power} of list){
   if(kind.endsWith('Guard')!==incoming)continue;
   let on=false;
   switch(kind){
    case 'lowGuard':on=ch.hp<=ch.st.hpMax*.5;break;
    case 'healthy':on=ch.hp>=ch.st.hpMax*.8;break;
    case 'bright':on=ch.L>=ch.st.Lmax*.5;break;
    case 'open':on=e.hp>=e.hpMax*.9;break;
    case 'burn':on=e.burnT>0||!!e.weaponBurn;break;
    case 'dimGuard':on=ch.L<ch.st.Lmax*.3;break;
    case 'storm':on=e.wetUntil>S.time||e.shockT>0;break;
    case 'finish':on=e.hp<=e.hpMax*.25;break;
    case 'held':on=e.rootUntil>S.time||e.frozenT>S.time;break;
    case 'elite':on=e.elite||boss(e);break;
    case 'marked':on=e.branMarkUntil>S.time||e.markT>S.time||e.corrodedUntil>S.time;break;
    case 'summon':on=type==='summon';break;
    case 'far':on=dist>=120;break;
    case 'nearGuard':on=dist<=60;break;
    case 'reaction':on=reaction;break;
    case 'close':on=dist<=60;break;
    case 'pulse':on=type==='field'||type==='multi';break;
    case 'bossGuard':on=boss(e);break;
    case 'impact':on=type==='basic'||type==='heavy';break;
    case 'weak':on=el===Elements.profile(e).weak;break;
   }
   if(on)total+=power;
  }
  return v*(1+(incoming?-Math.min(18,total):Math.min(22,total))/100);
 }
 return {ids,pool,pick,adjust,trigger};
})();
