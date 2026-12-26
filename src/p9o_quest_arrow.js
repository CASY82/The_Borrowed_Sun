/* ===== 퀘스트 가이던스 화살표 =====
   퀘스트 창에서 「가이던스 켜기」를 누른 퀘스트 하나의 목적지를 캐릭터 머리 위 큰 화살표로 가리킨다.
   다른 맵이면 가는 길의 다음 출구(포털)를, 같은 맵이면 NPC·사냥 자리·목표 지점을 가리킨다. */
const tileP=(c,r)=>({x:c*TS+8,y:(r+1)*TS-12});
/* 같은 사람이 이야기 단계마다 다른 맵에 서 있다 → 지금 보이는 자리만 가리킨다. 아무 데도 안 보이면 원래 자리 */
const npcShown=n=>{try{return !n.show||!!n.show();}catch(_){return true;}};
function npcMaps(npc){const all=Object.keys(MAPS).filter(m=>(MAPS[m].npcs||[]).some(n=>n.id===npc)),now=all.filter(m=>MAPS[m].npcs.some(n=>n.id===npc&&npcShown(n)));return now.length?now:all;}
function npcPt(npc){return m=>{const L=(MAPS[m].npcs||[]).filter(n=>n.id===npc),n=L.find(npcShown)||L[0];return n?tileP(n.c,n.r):null;};}
function spawnPt(test){return m=>{if(m===S.map){const e=live().filter(e=>!test||test(e.kind||e.d&&e.d.id)).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];if(e)return {x:e.x+e.w/2,y:e.y+e.h/2};}
  const sp=(MAPS[m].spawns||[]).filter(s=>!test||test(s.mob)).sort((a,b)=>Math.abs(a.c*TS-P.x)-Math.abs(b.c*TS-P.x))[0];return sp?tileP(sp.c,sp.r):null;};}
function mobMaps(test){return Object.keys(MAPS).filter(m=>(MAPS[m].spawns||[]).some(s=>test(s.mob)));}
const NAMEOF=npc=>NPCNAME[npc]||npc;
/* 레벨에 맞는 사냥터 */
function huntTarget(){const lv=S.lv,ok=m=>{const sp=MAPS[m].spawns||[];return sp.length&&!MAPS[m].safe&&sp.some(s=>MOBS[s.mob]&&Math.abs((MOBS[s.mob].lv||1)-lv)<=8);};
  let ms=Object.keys(MAPS).filter(ok);if(!ms.length)ms=Object.keys(MAPS).filter(m=>(MAPS[m].spawns||[]).length&&!MAPS[m].safe);return {maps:ms,label:'레벨에 맞는 사냥터',pt:spawnPt(null)};}
const atX=(map,c,label)=>({maps:[map],label,pt:()=>({x:c*TS+8,y:P.y})});
const atMk=(map,o,label)=>({maps:[map],label,pt:()=>o?tileP(o.c,o.r):null});
const here=(map,label)=>({maps:[map],label,pt:()=>null});
const toNpcAt=(npc,label)=>{const ms=npcMaps(npc);return ms.length?{maps:ms,label:label||NAMEOF(npc),pt:npcPt(npc)}:null;};
/* 1부 4~8장: 장마다 진행 상태로 목적지를 정한다 */
function oldGuide(){const c4=S.c4||{},c5=S.c5||{},c6=S.c6||{},c7=S.c7||{},c8=S.c8||{};
  if(!c4.done){if(!c4.started)return here('orma1','4장 · 오르마 들판으로');if(!c4.met)return atX('orma1',58,'들판 동쪽 끝 · 갈대 구멍');if(!c4.burrowSeen)return here('burrow','굴마을');
    if(c4.inShade)return atX('shade',(MAPS.shade.cols||80)-3,'오른쪽 하얀 구멍까지 걸어서');
    if(c4.stage==='mia')return atX('hilltop',4,'왼쪽 비탈 아래 · 미아를 따라');if(c4.stage==='climb'&&!c4.fire)return toNpcAt('sar','언덕 꼭대기 · 사르');
    if(c4.stage==='after'||c4.fire)return here('hilltop','언덕을 지켜라');const q=qSt('q8');if(!q)return qTarget(qAvail('q8')?'q8':'q6');/* 횃대는 갈대(q6)를 끝내야 받는다 */return toNpcAt('sar','사르');}
  if(!c5.done){if(!c5.started)return toNpcAt('sar','사르 · 5장 「들개왕」');const ph=c5.phase;
    if(ph==='inside'||ph==='inside0')return here('kingin','손바닥 빛을 모으자');if(ph==='pour')return {maps:['hilltop'],label:'바위 턱에 올라 횃대에 갈대를',pt:()=>({x:22.5*TS,y:10*TS})};
    if(ph==='approach')return here('hilltop','그림자가 다가온다 · 버티자');return here('hilltop','이야기를 이어 가자');}
  if(!c6.done){if(!c6.started)return here('bela1','6장 · 벨라 숲으로');if(!c6.mossMet)return atX('bela1',18,'숲 왼쪽 · 이끼족');
    if(c6.stage==='forest')return here('salgu','살구등');if(c6.stage==='room')return toNpcAt('miru','미루의 집 · 장터 앞 나무 문');
    if(c6.stage==='momo')return {maps:['miru'],label:'쓰러진 모모 · '+KT.up+' 왼손',pt:npcPt('momo')};
    if(c6.stage==='night'&&!c6.sceneDone)return atX('oldtree',14,'가장 밝은 쪽 · 오래된 나무');return here(S.map,'이야기를 이어 가자');}
  if(!c7.done){if(!c7.started)return here('haran','7장 · 하란으로');const H=MAPS.haran;
    if(!c7.lakeSeen&&H.lake)return atX('haran',(H.lake[0]+H.lake[1])/2,'하란 호수');if(!c7.goram)return atX('haran',112,'하란 동쪽 · 고람');
    if(!c7.stairSeen)return here('stair','계단');if(!c7.gordinSeen)return here('gordin','고르딘');if(!c7.elderTalk)return atX('gordin',82,'고르딘 안쪽 · 장로');
    const R=MAPS.rail;if(!c7.poster&&R&&R.rest)return atX('rail',(R.rest[0]+R.rest[1])/2,'철로 쉼터');return here(S.map,'이야기를 이어 가자');}
  if(!c8.done){if(!c8.started)return here('inkgol','8장 · 잉크골로');if(!c8.lena)return atX('inkgol',57,'잉크골 안쪽 · 레나');if(!c8.night)return toNpcAt('lena','레나 · 해가 지기를');
    if(!c8.canalSeen)return here('canal','수로');if(!c8.archSeen)return here('archive','대서고');const A0=MAPS.archive,C0=MAPS.council;
    if(!c8.owen)return atMk('archive',A0.shelf721,'721번 서가');if(!c8.door)return atMk('archive',A0.door,'안쪽 문');
    if(!c8.minutes&&C0)return atMk('council',C0.cshelf,'회의록 서가');if(!c8.ledger&&C0)return atMk('council',C0.cledger,'장부');return here(S.map,'이야기를 이어 가자');}
  return null;}
/* 메인 이야기 */
function mainTarget(){
  if(!S.lampLit){for(const q of ['q1','q2','q4']){const st=qSt(q);if(st&&st.st==='done')continue;if(!st&&!qAvail(q))continue;const t=qTarget(q);if(t)return t;}
    return {maps:['tower'],label:'꺼진 등대',pt:()=>MAPS.tower.lamp?tileP(MAPS.tower.lamp.c,MAPS.tower.lamp.r):null};}
  const o=oldGuide();if(o)return o;if(OLD_CH.some(([k])=>!(S[k]&&S[k].done)))return null;
  /* 12장 문은 두 사람 모두 1차 각성 뒤에 열린다 → 각성 시험으로 안내 */
  if(chDone('c11')&&!chDone('c12')&&typeof aw1Both==='function'&&!aw1Both()){
    for(const w of ['seon','bran']){if(awDone(w,1))continue;const q=AW_TRIAL[w][1],st=qSt(q);
      if(!st||st.st!=='on'){const why=awCanStart(w,1);return here(S.map,C[w].name+' 1차 각성 · '+(why||KT.winSkill+' 스킬 창 → 각성 트리에서 시험 시작'));}
      const t=qTarget(q);if(t)return Object.assign({},t,{label:C[w].name+' 1차 각성 시험 · '+t.label});}}
  for(const ch of CHAPTERS){const st=chs(ch.id);if(st.done)continue;
    const b=ch.beats.find(b=>!st.b[b.id]&&beatReady(ch,b))||ch.beats.find(b=>!st.b[b.id]);const w=b&&b.when;
    if(!w||!w.map||!MAPS[w.map])return here(S.map,(b&&b.hint)||'이야기를 이어 가자');
    const pv=ch.beats[ch.beats.indexOf(b)-1],ph=pv&&pv.hint&&pv.hint.split(' · ')[0];const lab=(w.at&&w.at.label)||(!pv?ch.short+' 「'+ch.title+'」':ph&&ph.length<=26?ph:MAPS[w.map].name);
    if(w.talk){const n=(MAPS[w.map].npcs||[]).find(n=>n.id===w.talk);if(n)return {maps:[w.map],label:lab,pt:()=>tileP(n.c,n.r)};}
    return {maps:[w.map],label:lab,pt:()=>w.at?tileP(w.at.c,w.at.r):w.x?{x:(w.x[0]+Math.min(w.x[1],MAPS[w.map].cols-3))/2*TS,y:P.y}:null};}
  return null;}
/* 목적지: {maps, pt(m), label} */
function qTarget(id){
  if(id==='__main')return mainTarget();
  const q=QUESTS[id],s=qSt(id);if(!q)return null;
  const toNpc=(npc,why)=>{const ms=npcMaps(npc);return ms.length?{maps:ms,label:NAMEOF(npc)+(why?' · '+why:''),pt:npcPt(npc)}:null;};
  if(currentTrial(id)&&(trialOffer(id)||qReady(id))){
    const action=qReady(id)?'각성하기':'시험 받기';
    const maps=Object.keys(MAPS).filter(m=>MAPS[m].safe);
    return {maps,label:q.blurb+' · '+(M.safe?keyOf('winQuest')+' 퀘스트 → '+action:'쉬는 곳으로'),pt:()=>null};
  }
  if(!s)return toNpc(q.npc,'「'+q.name+'」 받기');
  if(s.st==='done')return null;
  if(qReady(id))return q.kind==='awaken'?{maps:[S.map],label:KT.winSkill+' 스킬 창에서 각성하자',pt:()=>null}:toNpc(q.npc,'「'+q.name+'」 완료 보고 (보상)');
  const n=qNeed(id)||{};
  switch(n.type){
    case 'harvest':case 'elite':case 'litkill':case 'light':{
      if(n.map&&MAPS[n.map])return {maps:[n.map],label:MAPS[n.map].name,pt:spawnPt(n.mob&&n.mob!=='any'?k=>k===n.mob:null)};
      if(n.mob&&n.mob!=='any'){const ms=mobMaps(k=>k===n.mob);if(ms.length)return {maps:ms,label:(MOBS[n.mob]?.name||'사냥터'),pt:spawnPt(k=>k===n.mob)};}
      return huntTarget();}
    case 'awk':case 'cond':{if(n.key==='b_guard')return {maps:['aw_ledger'],label:'마지막 등 지키기',pt:()=>null};if(n.type==='cond')return {maps:[S.map],label:KT.repay+' 키로 빚 갚기',pt:()=>null};return huntTarget();}
    case 'c4':return oldGuide();
    case 'visit':return MAPS[n.map]?{maps:[n.map],label:MAPS[n.map].name,pt:()=>null}:null;
    case 'boss':{if(n.mob==='awshadow')return {maps:['aw_pillar'],label:'처음의 그림자',pt:spawnPt(null)};const ms=Object.keys(MAPS).filter(m=>MAPS[m].boss===n.mob||(MAPS[m].boss&&MAPS[m].boss.mob===n.mob)||(MAPS[m].spawns||[]).some(s=>s.mob===n.mob));return ms.length?{maps:ms,label:MOBS[n.mob]?.name||'보스',pt:spawnPt(k=>k===n.mob)}:toNpc(q.npc);}
    case 'item':{if(n.item==='ember')return {maps:['hf_lavastair','hf_whalebone','hf_seedfield'].filter(m=>MAPS[m]),label:'빌린 불씨 · 짙은 녹틸·고래뼈 해안 보스',pt:spawnPt(null)};const drop=k=>MOBS[k]&&(MOBS[k].drops||[]).some(r=>r[0]===n.item);const ms=mobMaps(drop);
      return ms.length?{maps:ms,label:(ITEMS[n.item]?.name||'재료')+' 모으기',pt:spawnPt(drop)}:toNpc(q.npc);}
    case 'talk':return toNpc(n.npc,'대화');
    case 'deliver':return toNpc(n.to,'전하기');
    case 'torch':{const ms=Object.keys(MAPS).filter(m=>(MAPS[m].torches||[]).some(t=>!S.torches?.[t.id]));return ms.length?{maps:ms,label:'꺼진 횃대',pt:m=>{const t=(MAPS[m].torches||[]).find(t=>!S.torches?.[t.id]);return t?tileP(t.c,t.r):null;}}:null;}
    case 'lamp':{const ms=Object.keys(MAPS).filter(m=>MAPS[m].lamp);return ms.length?{maps:ms,label:'등대',pt:m=>tileP(MAPS[m].lamp.c,MAPS[m].lamp.r)}:null;}
  }
  return q.kind==='awaken'?huntTarget():toNpc(q.npc);}
/* 맵 사이 길찾기: 포털 + 마을 이동진 + 이나의 뱃길 */
function portalOpen(p){return MAPS[p.to]&&!(p.hidden&&p.hidden())&&!(p.needLv&&S.lv<p.needLv);}
function travelEdges(m){const E=[];for(const p of MAPS[m].portals||[])if(portalOpen(p))E.push({to:p.to,pt:tileP(p.c,p.r),how:p.needBoss&&!S.bossDone?'보스를 쓰러뜨린 뒤 출구':'출구',up:true});
  const V=S.visitedVillages||{};if(MAPS[m].waypoint&&V[m])for(const k in V)if(V[k]&&k!==m&&MAPS[k]&&MAPS[k].waypoint)E.push({to:k,pt:tileP(MAPS[m].waypoint.c,MAPS[m].waypoint.r),how:'마을 이동진'});
  const ina=(MAPS[m].npcs||[]).find(n=>n.id==='ina');if(ina&&typeof ferryList==='function'){let L=[];try{L=ferryList();}catch(_){}for(const o of L)if(MAPS[o.to]&&o.to!==m)E.push({to:o.to,pt:tileP(ina.c,ina.r),how:'이나의 뱃길'});}
  return E;}
function routeNext(from,goals){const goal=new Set(goals);if(goal.has(from))return {here:true};
  const prev={[from]:null},q=[from];while(q.length){const m=q.shift();for(const e of travelEdges(m)){if(e.to in prev)continue;prev[e.to]={m,e};
    if(goal.has(e.to)){let k=e.to,step=prev[k];while(step.m!==from){k=step.m;step=prev[k];}return {edge:step.e,dest:e.to,first:k};}q.push(e.to);}}
  return null;}
let qArrowCache={t:-9,key:'',r:null};
function routeInfo(t){if(!t||!t.maps.length)return null;const nx=routeNext(S.map,t.maps);
  if(nx&&nx.here)return {pt:t.pt(S.map),label:t.label,here:true};
  if(nx){const e=nx.edge,via=e.how==='보스를 쓰러뜨린 뒤 출구'?'보스를 쓰러뜨리고 '+MAPS[e.to].name+'(으)로':e.how==='출구'?(e.to===nx.dest?MAPS[e.to].name+'(으)로':MAPS[e.to].name+' 쪽 출구'):e.how+' → '+MAPS[e.to].name;return {pt:e.pt,label:t.label+' · '+via,here:false};}
  return {pt:null,label:t.label,here:false,blocked:true};}
function qArrowInfo(){const id=S.qTrack;if(!id)return null;
  if(id!=='__main'&&(!QUESTS[id]||qSt(id)?.st==='done')){S.qTrack=null;return null;}
  const key=id+'|'+S.map+(currentTrial(id)?'|'+(qSt(id)?.step??-1)+'|'+qReady(id):'');if(qArrowCache.key===key&&S.time-qArrowCache.t<0.5)return qArrowCache.r;
  let r=routeInfo(qTarget(id));
  /* 지금 있는 곳에서 갈 수 없으면(이야기 구간 등) 메인 이야기 쪽을 대신 가리킨다 */
  if(r&&r.blocked){const nm=id==='__main'?'메인 이야기':'「'+QUESTS[id].name+'」';const m=id==='__main'?null:routeInfo(mainTarget());
    r=m&&!m.blocked?Object.assign(m,{label:nm+'는 지금 갈 수 없다 → 메인: '+m.label}):{pt:null,label:nm+' · 지금 있는 곳에서는 갈 수 없다 · 이야기를 먼저 진행하자',here:false};}
  qArrowCache={t:S.time,key,r};return r;}
function drawQuestArrow(cam){if(S.state!=='play'||!S.qTrack)return;const info=qArrowInfo();if(!info)return;
  const px=(P.x+P.w/2-cam.x)*2,py=(P.y-cam.y)*2-58+Math.sin(S.time*4)*4;
  let ang=null,near=false;if(info.pt){const dx=info.pt.x-(P.x+P.w/2),dy=info.pt.y-(P.y+P.h/2);near=Math.hypot(dx,dy)<28;ang=Math.atan2(dy,dx);}
  u.save();u.translate(px,py);
  if(ang!==null&&!near){u.rotate(ang);u.beginPath();u.moveTo(30,0);u.lineTo(2,-22);u.lineTo(2,-9);u.lineTo(-26,-9);u.lineTo(-26,9);u.lineTo(2,9);u.lineTo(2,22);u.closePath();
    u.fillStyle='rgba(20,12,4,0.55)';u.translate(2,3);u.fill();u.translate(-2,-3);u.fillStyle='#ffd23a';u.fill();u.lineWidth=3;u.strokeStyle='#6a3a08';u.stroke();
    u.fillStyle='#fff6c8';u.fillRect(-22,-4,22,4);}
  else if(info.here){u.beginPath();u.moveTo(0,22);u.lineTo(-18,-4);u.lineTo(-7,-4);u.lineTo(-7,-22);u.lineTo(7,-22);u.lineTo(7,-4);u.lineTo(18,-4);u.closePath();u.fillStyle=near?'#9adf7a':'#ffd23a';u.fill();u.lineWidth=3;u.strokeStyle='#3a2a08';u.stroke();}
  u.restore();
  const lab=(near||info.here&&!info.pt?'여기 · ':'')+info.label;u.font='800 12px '+F;const w=Math.min(300,u.measureText(lab).width+14);
  rr(px-w/2,py-50,w,20,6,'rgba(20,16,10,0.82)','#c8962a');txtFit(lab,px-w/2+7,py-36,w-12,12,'#ffe08a','800');}
const _drawWorldLabels_qa=drawWorldLabels;drawWorldLabels=function(cam){_drawWorldLabels_qa(cam);try{drawQuestArrow(cam);}catch(e){console.error(e);}};
/* 퀘스트 창: 가이던스 켜기/끄기 */
const _drawQuestWin_qa=drawQuestWin;drawQuestWin=function(){_drawQuestWin_qa();const x=65,y=42,id=S.qGuide;if(!id)return;
  const can=id==='__main'||(QUESTS[id]&&qSt(id)?.st!=='done'),on=S.qTrack===id;if(!can)return;
  btn(x+690,y+48,118,26,on?'가이던스 끄기':'가이던스 켜기',()=>{S.qTrack=on?null:id;qArrowCache.key='';toast(on?'가이던스를 껐다':'가이던스 켜짐 · 머리 위 화살표를 따라가자',2);},on);};
