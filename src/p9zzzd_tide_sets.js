/* 같은 계열의 서로 다른 착용 부위만 계산한다. 저장값에 완성 보너스를 쓰지 않는다.
   5부위를 모두 끼면 각 부위가 곧바로 다음 구간(+50레벨) 장비 능력치가 된다. 강화·주문서는 그 장비 기준으로 환산해 얹는다.
   (예전엔 35%만 즉시 반영하고 나머지는 강화·주문서 칸을 다 채워야 올라서, 갓 맞춘 50 세트가 80레벨 장비보다 약했다) */
const TideSets=(()=>{
 const slots=['weapon','hat','coat','boots','ring'];
 const series=[
  ['루센의 등대지기','water',{lightRegen:.5},{speed:4},{cdr:3}],
  ['에이라의 서리','frost',{speed:4},{lightRegen:.7},{critx:4}],
  ['매듭섬의 용광로','fire',{coinP:8},{critx:3},{skdmg:5}],
  ['란의 바람길','wind',{speed:6},{cdr:4},{skdmg:6}],
  ['검은 해의 왕관','sun',{critx:5},{amp:8},{sklv:1}]
 ];
 const labels={critx:'치명타',skdmg:'스킬 피해',speed:'이동 속도',cdr:'재사용 감소',lightRegen:'광 회복/초',coinP:'광닢',amp:'전체 피해',sklv:'스킬 레벨'};
 const ids=[];
 for(const [i,[name,element,...steps]] of series.entries()){
  const lv=(i+1)*50;
  for(const [j,slot] of slots.entries()){
   const id='tide_'+lv+'_'+slot,base=refGear(slot,lv),target=refGear(slot,Math.min(250,lv+50));
   const crown=lv===250&&slot==='weapon';
   const goal=crown?{...scaleStats(target.stats,1.6),amp:30,critx:13,sklv:5}:target.stats;
   const refID=lv===250?id:[...LevelLoot.common].find(k=>ITEMS[k]===target);
   const tide={lv,cell:i*5+j,name,steps,goal,refID,crown};
   ITEMS[id]={type:'equip',who:'any',slot,reqLv:lv,element,tide,exclusive:true,icon:['hook','hat','coat','boots','ring'][j],
    name:name+' '+['홀','투구','갑옷','장화','반지'][j],price:Math.round(base.price*1.4),stats:{...base.stats},desc:''};
   ids.push(id);
  }
 }
 function groups(ch){
  const out={};
  for(const slot of slots){
   const x=ch.eq?.[slot],it=ITEMS[iid(x)];
   if(!it?.tide||it.slot!==slot||gearBlocked(ch,it))continue;
   const {lv,steps}=it.tide;
   const group=out[lv]??={count:0,steps};
   group.count++;
  }
  return out;
 }
 function bonuses(ch,st){
  const sets=groups(ch);
  for(const g of Object.values(sets)){
   for(let i=0;i<3&&i+2<=g.count;i++){
    for(const [k,v] of Object.entries(g.steps[i]))st[k]=(st[k]||0)+v;
   }
  }
  return sets;
 }
 function effective(x,g){
  const raw=enStats(x),it=ITEMS[iid(x)],t=it?.tide;
  if(!t||g?.count!==5)return raw;
  const grade=t.crown?30:enCap(t.refID);
  const en=Math.round(ien(x)*grade/enCap(x));
  // 이 장비가 굴린 비율(88~115%)을 완성 능력치에도 그대로 얹는다. 랜덤 옵션(✦)은 완성 여부와 상관없이 더한다
  const goalR={...t.goal};if(x.r)for(const k in goalR)if(rollable(k,it.stats[k])&&x.r[k])goalR[k]=goalR[k]*x.r[k]/it.stats[k];
  if(!t.crown)for(const k in goalR)if(rollable(k,goalR[k]))goalR[k]=Math.round(goalR[k]);
  const projected=enStats({id:t.crown?iid(x):t.refID,r:goalR,en,sc:x.sc,ax:x.ax});
  // 250의 2~4세트에서 이미 받은 신화 기본 옵션은 한 번만 더한다.
  if(t.crown){projected.amp-=8;projected.critx-=5;projected.sklv-=1;}
  const out={};
  for(const k of new Set([...Object.keys(raw),...Object.keys(projected)])){
   const goal=Math.max(raw[k]||0,(projected[k]||0)+(x.tideScroll?.[k]||0));
   if(goal)out[k]=Math.round(goal*100)/100;
  }
  return out;
 }
 function active(x,ch){
  const t=ITEMS[iid(x)]?.tide;
  if(!t||!ch||ch.eq?.[ITEMS[iid(x)].slot]!==x)return null;
  return groups(ch)[t.lv];
 }
 function lines(t,ch){
  const g=groups(ch)[t.lv],count=g?.count||0;
  const mark=n=>(count>=n?'◆ ':'◇ ')+n+'세트 ';
  return ['착용 '+count+'/5 · 같은 세트 효과 누적',...t.steps.map((step,i)=>{
   const [k,v]=Object.entries(step)[0];
   return mark(i+2)+labels[k]+' +'+v+(['sklv','lightRegen'].includes(k)?'':'%');
  }),mark(5)+(t.lv===250?'신화 무기':'Lv.'+(t.lv+50)+' 장비')+' 능력치'+(count===5?' 적용 중':''),
  '강화·주문서는 '+(t.lv===250?'신화 무기':'Lv.'+(t.lv+50)+' 장비')+' 기준으로 환산'];
 }
 function pick(e){
  if(e.noReward||e.summon||e.d.noReward||!(e.d.xp>0)||!(e.d.lv>=50))return;
  const boss=e.boss||e.gb||e.fboss||e.rboss||e.g2boss||e.d.midp||e.kind==='post_raid';
  // 1탄은 2탄보다 시간당 3~4배 많이 잡으므로 더 낮게 둔다 (2026-12-30: 0.6·2.5·9%에서 낮춤)
  const elite=e.elite||e.d.elite,rate=boss?.05:S.g2?.proto?(elite?.01:.002):(elite?.008:.001);
  if(Math.random()>=rate*Math.min(1.5,A().st.dropMul||1))return;
  const band=lv=>Math.min(5,Math.floor(lv/50))-1;
  const low=band(e.d.lv),high=e.d.lv>=(S.g2?.proto?185:230)?Math.max(low,band(S.lv)):low;
  const index=low+Math.floor(Math.random()*(high-low+1));
  return ids[5*index+Math.floor(Math.random()*5)];
 }
 const previous=dropLoot;
 dropLoot=function(e){
  previous(e);const id=pick(e);if(!id)return;
  drops.push({id,amt:1,x:e.x+e.w/2-4,y:e.y,vx:rnd(-40,40),vy:-180,life:60,t:0,onGround:false,w:10,h:10,pick:.4});
 };
 const im=new Image(),cache=[],prevIcon=icon,prevName=enName;
 GameArt.ready=Promise.all([GameArt.ready,new Promise(resolve=>{
  im.onload=resolve;im.onerror=()=>{GameArt.errors.push('tide-sets.png');resolve();};
  im.src='./assets/tide-sets.png';
 })]);
 icon=function(x){
  const t=ITEMS[iid(x)]?.tide;if(!t||!im.naturalWidth)return prevIcon(x);
  const i=t.cell;if(cache[i])return cache[i];
  const c=mkC(96,96);c.getContext('2d').drawImage(im,i%5*96,Math.floor(i/5)*96,96,96,0,0,96,96);
  return cache[i]=c;
 };
 enName=x=>(ITEMS[iid(x)]?.tide?'【세트】':'')+prevName(x);
 return {ids,groups,bonuses,effective,active,lines,pick};
})();
