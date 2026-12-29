/* 1탄 엔딩 후 레이드: 요람섬에 남은 순환의 매듭. 원고의 결말을 되돌리지 않는다. */
const RAID_ID='post_raid',RAID_SEALS=[18,40,62];
XKEYS.push('raid');
ITEMS.raid_thread={name:'돌아온 빛실',type:'etc',icon:'crystal',color:['#fff2d0','#ffc878','#76548a'],sell:0,desc:'요람섬 순환 고임을 정리한 증표 · 레이드 보상'};
ITEMS.raid_ring={name:'요람섬의 열린 고리',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#fff5da','#db9a54','#704972'],reqLv:90,stats:{hp:650,def:65,amp:8},price:0,legend:true,desc:'【전설】 닫지 않고 다음 사람에게 건네는 고리 · 요람섬 레이드'};
ITEMS.raid_myth={name:'세 세계의 돌아오는 고리',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#fceaff','#d8a6f0','#63347d'],reqLv:120,stats:{hp:1000,def:95,amp:12,sklv:1},price:0,mythic:true,desc:'【신화】 처음·녹스·아르타를 도는 해의 작은 흔적 · 요람섬 레이드'};
const RAID_RINGS=new Image();RAID_RINGS.onload=()=>{delete IC.raid_ring;delete IC.raid_myth;};RAID_RINGS.onerror=()=>GameArt.errors.push('raid-rings-v1.png');RAID_RINGS.src='./assets/raid-rings-v1.png';
const _raidIcon=icon;icon=function(id){if((id!=='raid_ring'&&id!=='raid_myth')||!RAID_RINGS.naturalWidth)return _raidIcon(id);
  if(IC[id])return IC[id];const c=mkC(16,16),x=c.getContext('2d'),cw=RAID_RINGS.naturalWidth/2,ch=RAID_RINGS.naturalHeight;
  x.imageSmoothingEnabled=true;x.drawImage(RAID_RINGS,(id==='raid_myth'?1:0)*cw+cw*.06,ch*.07,cw*.88,ch*.86,0,0,16,16);return IC[id]=c;};
const RAID_ART=new Image();RAID_ART.onload=()=>{};RAID_ART.onerror=()=>GameArt.errors.push('raid-cradle-world-v1.png');RAID_ART.src='./assets/raid-cradle-world-v1.png';
const _raidHasBG=GameArt.hasBackground,_raidBG=GameArt.background;
GameArt.hasBackground=id=>id==='raid_shore'||id==='raid_ring'?!!RAID_ART.naturalWidth:_raidHasBG(id);
GameArt.background=(ctx,id,cam,mw,mh,bright)=>{if((id!=='raid_shore'&&id!=='raid_ring')||!RAID_ART.naturalWidth)return _raidBG(ctx,id,cam,mw,mh,bright);
  const sw=RAID_ART.naturalWidth/2,sh=RAID_ART.naturalHeight,px=Math.max(0,Math.min(1,cam.x/Math.max(1,mw-W)));
  ctx.drawImage(RAID_ART,(id==='raid_ring'?1:0)*sw+px*sw*.04,0,sw*.96,sh,0,0,W,H);
  ctx.fillStyle='rgba(9,11,20,0.12)';ctx.fillRect(0,0,W,H);};
for(const [id,base] of [['raid_shore','firstisle'],['raid_ring','origin']])defTheme(id,THEMES[base]);
buildMap({id:'raid_cradle',name:'요람섬 · 돌아온 해의 나루',cols:80,rows:24,theme:'raid_shore',bright:0.78,safe:true,ground:21,
  props:[[8,'ship'],[18,'pillar'],[40,'pillar'],[62,'pillar'],[73,'ruin']],npcs:[{id:'goram',c:10,r:20}],start:{c:5,r:20},
  portals:[{c:2,r:20,to:'town',label:'루센으로 돌아가기'},{c:76,r:20,to:'raid_circuit',label:'순환의 홀 · 레이드',locked:()=>!raidRun.seals.every(Boolean)}]});
buildMap({id:'raid_circuit',name:'요람섬 · 순환의 홀',cols:64,rows:24,theme:'raid_ring',bright:0.65,ground:21,
  props:[[6,'ruin'],[20,'pillar'],[32,'crystal'],[44,'pillar'],[58,'ruin']],start:{c:5,r:20},
  portals:[{c:2,r:20,to:'raid_cradle',label:'나루로 돌아가기'}]});
addEntry('town',{c:58,r:17,to:'raid_cradle',label:'요람섬 · 레이드',hidden:()=>!chDone('p3c12')});
let raidRun={seals:[false,false,false],phase:0,pending:false,boss:null,warning:null,clock:0,done:false};
/* 페이즈를 넘기는 체력 비율: [-, 1→2, 2→3] */
const RAID_CUT=[0,.66,.33];
function raidBusy(e){return e.rbShift>0||e.state==='art';}
function raidLeft(){return raidRun.seals.filter(v=>!v).length;}
/* ver 2 = 세기를 올린 뒤. 그 전의 최단 기록(1초 안팎)은 견줄 수 없어 비운다 */
function raidState(){const R=S.raid||(S.raid={clears:0,week:'',best:0,pending:[],ver:2});if(R.ver!==2){R.ver=2;R.best=0;}return R;}
function raidWeek(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function raidClaim(){const R=raidState();R.pending=R.pending||[];const rest=[];for(const id of R.pending)if(!addItem(id,1))rest.push(id);R.pending=rest;if(rest.length)toast('장비 가방을 비우면 고람에게서 받을 수 있습니다',3);save();}
function raidGive(id,n){for(let i=0;i<n;i++)if(!addItem(id,1))raidState().pending.push(id);}
const _raidLoad=loadMap;loadMap=function(id,from){_raidLoad(id,from);if(id==='raid_cradle'&&from!=='raid_circuit')raidRun={seals:[false,false,false],phase:0,pending:false,boss:null,warning:null,clock:0,done:false};
  if(id==='raid_circuit'){raidRun.pending=true;raidRun.phase=0;raidRun.boss=null;raidRun.warning=null;raidRun.clock=0;raidRun.lastWarn=0;raidRun.done=false;}};
const _raidNear=nearThings;nearThings=function(){const old=_raidNear();if(M.id!=='raid_cradle')return old;
  const cx=P.x+P.w/2,cy=P.y+P.h/2;let best=old,dist=old?Math.hypot(old.x-cx,old.y-cy):24;
  RAID_SEALS.forEach((c,i)=>{if(raidRun.seals[i])return;const x=c*TS+8,y=21*TS-14,d=Math.hypot(x-cx,y-cy);if(d<dist){dist=d;best={k:'raidSeal',i,x,y};}});return best;};
const _raidUse=useThing;useThing=function(it){if(it.k==='raidSeal'){raidRun.seals[it.i]=true;S.flash=.12;burst(it.x,it.y,'#ffe0a0',24,65);
    toast('빈 요람의 빛 '+raidRun.seals.filter(Boolean).length+'/3'+(raidRun.seals.every(Boolean)?' · 순환의 홀 입구가 열렸다':''),2.6);return;}
  if(it.k==='portal'&&it.p.to==='raid_circuit'&&it.p.locked()){toast('홀이 아직 닫혀 있다 · 빛나는 돌기둥 '+raidLeft()+'개를 더 건드리자',2.6);return;}
  if(it.k==='portal'&&M.id==='raid_circuit'&&S.bossActive){toast('순환의 매듭을 풀거나 전투를 마친 뒤 돌아갈 수 있다',2.4);return;}
  return _raidUse(it);};
const _raidTalk=npcTalk;npcTalk=function(id){if(M.id!=='raid_cradle'||id!=='goram')return _raidTalk(id);
  raidClaim();const R=raidState(),weekly=R.week===raidWeek();talk('goram','고람',[
    '해가 다시 도는데, 요람섬의 빈 자리 셋에 아직 옛 빛이 걸려 있다. 누군가 해를 훔친 게 아니다. 너무 오래 붙잡힌 매듭이다.',
    '돌기둥 셋의 빛을 건드린 뒤 홀로 들어가라. 붉게 표시된 바닥을 피하고, 매듭이 갈라지는 순간을 조심해.',
    '완료 '+R.clears+'회 · 이번 주 추가 보상 '+(weekly?'수령 완료':'받을 수 있음')+(R.best?' · 최단 '+R.best+'초':'')]);};
defMob(RAID_ID,{dynamicStats:true,name:'순환의 고임 · 열린 매듭',lv:100,hp:85000,atk:230,xp:18000,coin:[8000,12000],vk:'boss',s:2.6,bw:22,bh:15,spd:42,charge:260,drops:[]});
// Raid stats scale at spawn. Replace only the ordinary gear pool between levels.
function raidGear(d){
  d.drops=d.drops.filter(([id])=>!LevelLoot.common.has(id));
  LevelLoot.apply(d);
  for(const row of d.drops)if(LevelLoot.common.has(row[0])&&row[1]<1)row[1]*=.75;
}
raidGear(MOBS[RAID_ID]);
/* 레이드 세기 (2026-12-28 사용자 결정: 필드 보스보다 세게, 한 판 약 7분). [캐릭터 레벨, 체력(백만)] 사이는 곧게 잇는다.
   값은 tools/mraid-ttk.cjs 로 잰 세온·브란 처치 시간 평균이 420초가 되게 맞췄다 — 스킬 배율을 바꾸면 다시 잴 것. */
const RAID_HP=[[50,11.8],[60,17.1],[70,22.9],[80,26.5],[100,34.7],[120,47.8],[150,80],[180,121],[200,163],[220,205],[240,229],[250,240]];
function raidHp(lv){const T=RAID_HP,L=Math.max(T[0][0],Math.min(T[T.length-1][0],lv));let i=1;while(T[i][0]<L)i++;
  const [a,x]=T[i-1],[b,y]=T[i];return Math.round((x+(y-x)*(L-a)/(b-a))*1e6);}
function raidAtk(lv){return Math.round(10.5*Math.max(50,Math.min(250,lv)));}
function raidSpawn(){const d=MOBS[RAID_ID],lv=Math.min(250,Math.max(50,S.lv+5));d.lv=lv;d.hp=raidHp(S.lv);d.atk=raidAtk(S.lv);d.xp=Math.round(needXP(S.lv)*.35);
  raidGear(d);const e=mkMob(RAID_ID,37,20,null);e.boss=true;e.gb={raid:true,home:e.x,phase:0};e.face=-1;enemies.push(e);S.bossActive=true;
  raidRun.boss=e;raidRun.pending=false;raidRun.clock=0;toast('순환의 매듭이 흔들린다 · 빛이 모이는 바닥을 피하세요',3);}
const _raidHarvest=harvest;harvest=function(e,full){if(!e||e.gone||e.kind!==RAID_ID||!e.gb?.raid)return _raidHarvest(e,full);
  e.gb=null;e.boss=false;_raidHarvest(e,full);S.bossActive=false;raidRun.boss=null;raidRun.done=true;raidRun.warning=null;
  for(const o of enemies)if(o.temp&&!o.gone){o.gone=true;o.dis=.5;}
  const R=raidState(),first=R.week!==raidWeek();R.clears++;R.best=R.best?Math.min(R.best,Math.round(raidRun.clock)):Math.round(raidRun.clock);
  raidGive('raid_thread',first?5:1);raidGive('shard',first?5:1);raidGive('glow',first?2:1);S.coins+=first?12000:3000;
  if(first){R.week=raidWeek();raidGive('bond',2);if(Math.random()<.08)raidGive('raid_ring',1);if(Math.random()<.01)raidGive('raid_myth',1);}
  save();later(.6,()=>{if(M.id!=='raid_circuit')return;talk('','순환의 홀',[
    '뒤엉킨 빛이 풀렸다. 세 세계를 도는 해는 멈추지 않는다. 빈 요람에 남은 빛도 다음 자리로 간다.',
    first?'이번 주 보상: 돌아온 빛실 5개 · 빛 조각 5개 · 광채 2개 · 매듭 2개 · 광닢 12,000 (전설 8% / 신화 1% 별도 추첨)':'반복 보상: 돌아온 빛실 1개 · 빛 조각 1개 · 광채 1개 · 광닢 3,000']);});};
REG_TICKS.push(dt=>{if(M.id!=='raid_circuit'||S.state!=='play')return;
  if(raidRun.pending&&!S.fadeTo&&S.fade<.12){raidSpawn();return;}
  const e=raidRun.boss;if(!e||e.gone)return;raidRun.clock+=dt;
  if(!raidRun.phase)raidRun.phase=1;
  /* 페이즈는 한 번에 하나씩만 넘어간다: 체력이 2/3 · 1/3 에 닿으면 거기서 멈추고 전환(raidShift, p9zzzzzu2_raid_phases)이 시작된다 */
  if(raidRun.phase<3&&e.hp<=e.hpMax*RAID_CUT[raidRun.phase])raidShift(e);
  const phase=raidRun.phase;if(raidBusy(e)){if(e.rbShift>0)raidRun.warning=null;else if(!raidRun.warning)raidRun.lastWarn+=dt;}
  const hz=raidRun.warning;if(hz){hz.t-=dt;if(hz.t<=0){const center=P.x+P.w/2;if(Math.abs(center-hz.x)<hz.w/2)hurtPlayer(e.d.atk*.7,hz.x,true);raidRun.warning=null;}}
  if(!raidBusy(e)&&!raidRun.warning&&raidRun.clock-(raidRun.lastWarn||0)>(phase===3?3.8:phase===2?5:7)){
    raidRun.lastWarn=raidRun.clock;raidRun.warning={x:Math.max(12*TS,Math.min(52*TS,P.x+P.w/2)),w:phase===3?9*TS:7*TS,t:1.25};
    toast('바닥에 빛이 모인다 · 옆으로 피하세요',1.2);}
});
const _raidWorld=renderWorld;renderWorld=function(){_raidWorld();if(M.id!=='raid_circuit'||!raidRun.warning)return;
  const h=raidRun.warning,x=h.x-S.cam.x-h.w/2,y=21*TS-S.cam.y;g.fillStyle=`rgba(255,110,70,${.18+.13*Math.sin(S.time*12)})`;
  g.fillRect(Math.round(x),Math.round(y-5),h.w,5);g.fillStyle='#ffe1a6';for(let i=0;i<h.w;i+=16)g.fillRect(Math.round(x+i),Math.round(y-6),8,2);};
/* 건드릴 돌기둥은 빛기둥과 떠 있는 빛으로, 이미 건드린 곳은 작은 불씨로 보인다. */
const _raidSealWorld=renderWorld;renderWorld=function(){_raidSealWorld();if(M.id!=='raid_cradle')return;
  RAID_SEALS.forEach((c,i)=>{const x=Math.round(c*TS+8-S.cam.x),y=Math.round(21*TS-S.cam.y);if(x<-40||x>W+40)return;
    if(raidRun.seals[i]){g.fillStyle='#ffcf7a';g.fillRect(x-1,y-60,3,3);return;}
    const p=.5+.5*Math.sin(S.time*3+i),oy=y-64+Math.round(Math.sin(S.time*2+i)*2);
    g.save();g.globalCompositeOperation='lighter';
    const beam=g.createLinearGradient(0,y-130,0,y);beam.addColorStop(0,'rgba(255,214,130,0)');beam.addColorStop(1,`rgba(255,214,130,${.28+.16*p})`);g.fillStyle=beam;g.fillRect(x-9,y-130,18,130);
    const glow=g.createRadialGradient(x,oy,1,x,oy,22);glow.addColorStop(0,`rgba(255,236,180,${.7+.3*p})`);glow.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=glow;g.fillRect(x-22,oy-22,44,44);g.restore();
    g.fillStyle='#ffd980';g.fillRect(x-4,oy-2,9,5);g.fillRect(x-2,oy-4,5,9);g.fillStyle='#fffbe8';g.fillRect(x-1,oy-2,3,5);});};
const _raidLabels=drawWorldLabels;drawWorldLabels=function(cam){_raidLabels(cam);if(M.id!=='raid_cradle')return;
  RAID_SEALS.forEach((c,i)=>{if(!raidRun.seals[i]&&Math.abs(c*TS+8-P.x-P.w/2)<60)otxt(KT.up+' 빛 건드리기',(c*TS+8-cam.x)*2,(21*TS-cam.y)*2-160,13,'#ffe7a8','#201008','center','800');});};
const _raidMinimap=drawMinimap;drawMinimap=function(){const bottom=_raidMinimap();if(M.id!=='raid_cradle')return bottom;const sc=Math.min(150/M.cols,70/M.rows);
  RAID_SEALS.forEach((c,i)=>{if(!raidRun.seals[i]){u.fillStyle='#ffd25a';u.fillRect(8+c*sc-1,28+20*sc-3,3,5);}});return bottom;};
/* 다음에 갈 곳: 남은 돌기둥 가운데 가장 가까운 곳, 다 건드렸으면 홀 입구 */
function raidNextText(){const n=raidLeft();if(!n)return '홀 입구가 열렸다 · 오른쪽 끝 문에서 '+KT.up;const cx=P.x+P.w/2;
  const x=RAID_SEALS.filter((c,i)=>!raidRun.seals[i]).map(c=>c*TS+8).sort((a,b)=>Math.abs(a-cx)-Math.abs(b-cx))[0];
  return (Math.abs(x-cx)<24?'여기':x<cx?'← 왼쪽':'오른쪽 →')+' · 빛나는 돌기둥 앞에서 '+KT.up;}
const _raidHUD=drawCh4HUD;drawCh4HUD=function(){_raidHUD();if(M.id==='raid_cradle'){
  txt('돌기둥의 빛 '+(3-raidLeft())+'/3 · '+raidNextText(),UW/2,70,14,'#fff0c8','center','900');}
  else if(M.id==='raid_circuit')txt('순환의 홀 · '+Math.round(raidRun.clock)+'초'+(raidRun.done?' · 매듭을 풀었다':''),UW/2,70,14,'#fff0c8','center','900');};
