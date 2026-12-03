/* ===== 퀘스트 가이던스 화살표 =====
   퀘스트 창에서 「가이던스 켜기」를 누른 퀘스트 하나의 목적지를 캐릭터 머리 위 큰 화살표로 가리킨다.
   다른 맵이면 가는 길의 다음 출구(포털)를, 같은 맵이면 NPC·사냥 자리·목표 지점을 가리킨다. */
const tileP=(c,r)=>({x:c*TS+8,y:(r+1)*TS-12});
function npcMaps(npc){return Object.keys(MAPS).filter(m=>(MAPS[m].npcs||[]).some(n=>n.id===npc));}
function npcPt(npc){return m=>{const n=(MAPS[m].npcs||[]).find(n=>n.id===npc);return n?tileP(n.c,n.r):null;};}
function spawnPt(test){return m=>{if(m===S.map){const e=live().filter(e=>!test||test(e.kind||e.d&&e.d.id)).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];if(e)return {x:e.x+e.w/2,y:e.y+e.h/2};}
  const sp=(MAPS[m].spawns||[]).filter(s=>!test||test(s.mob)).sort((a,b)=>Math.abs(a.c*TS-P.x)-Math.abs(b.c*TS-P.x))[0];return sp?tileP(sp.c,sp.r):null;};}
function mobMaps(test){return Object.keys(MAPS).filter(m=>(MAPS[m].spawns||[]).some(s=>test(s.mob)));}
const NAMEOF=npc=>NPCNAME[npc]||npc;
/* 목적지: {maps, pt(m), label} */
function qTarget(id){
  if(id==='__main'){
    if(!S.lampLit){const m=Object.keys(MAPS).find(k=>MAPS[k].lamp&&k==='town')||Object.keys(MAPS).find(k=>MAPS[k].lamp);return m?{maps:[m],label:'꺼진 등대',pt:x=>MAPS[x].lamp?tileP(MAPS[x].lamp.c,MAPS[x].lamp.r):null}:null;}
    for(const [k] of OLD_CH)if(!(S[k]&&S[k].done))return null;
    for(const ch of CHAPTERS){const st=chs(ch.id);if(st.done)continue;if(!st.started)return null;
      const b=ch.beats.find(b=>!st.b[b.id]&&beatReady(ch,b))||ch.beats.find(b=>!st.b[b.id]);const w=b&&b.when;if(!w||!w.map||!MAPS[w.map])return null;
      return {maps:[w.map],label:MAPS[w.map].name,pt:()=>w.at?tileP(w.at.c,w.at.r):w.x?{x:(w.x[0]+w.x[1])/2*TS,y:P.y}:null};}
    return null;}
  const q=QUESTS[id],s=qSt(id);if(!q)return null;
  const toNpc=(npc,why)=>{const ms=npcMaps(npc);return ms.length?{maps:ms,label:NAMEOF(npc)+(why?' · '+why:''),pt:npcPt(npc)}:null;};
  if(!s)return toNpc(q.npc,'퀘스트 받기');
  if(s.st==='done')return null;
  if(qReady(id))return q.kind==='awaken'?null:toNpc(q.npc,'보상 받기');
  const n=qNeed(id)||{};
  switch(n.type){
    case 'harvest':case 'elite':case 'litkill':case 'light':{
      if(n.map&&MAPS[n.map])return {maps:[n.map],label:MAPS[n.map].name,pt:spawnPt(n.mob&&n.mob!=='any'?k=>k===n.mob:null)};
      if(n.mob&&n.mob!=='any'){const ms=mobMaps(k=>k===n.mob);if(ms.length)return {maps:ms,label:(MOBS[n.mob]?.name||'사냥터'),pt:spawnPt(k=>k===n.mob)};}
      const ms=Object.keys(MAPS).filter(m=>(MAPS[m].spawns||[]).length&&!MAPS[m].safe);return {maps:ms,label:'사냥터',pt:spawnPt(null)};}
    case 'visit':return MAPS[n.map]?{maps:[n.map],label:MAPS[n.map].name,pt:()=>null}:null;
    case 'boss':{const ms=Object.keys(MAPS).filter(m=>MAPS[m].boss===n.mob||(MAPS[m].boss&&MAPS[m].boss.mob===n.mob)||(MAPS[m].spawns||[]).some(s=>s.mob===n.mob));return ms.length?{maps:ms,label:MOBS[n.mob]?.name||'보스',pt:spawnPt(k=>k===n.mob)}:toNpc(q.npc);}
    case 'item':{const drop=k=>MOBS[k]&&(MOBS[k].drops||[]).some(r=>r[0]===n.item);const ms=mobMaps(drop);
      return ms.length?{maps:ms,label:(ITEMS[n.item]?.name||'재료')+' 모으기',pt:spawnPt(drop)}:toNpc(q.npc);}
    case 'talk':return toNpc(n.npc,'대화');
    case 'deliver':return toNpc(n.to,'전하기');
    case 'torch':{const ms=Object.keys(MAPS).filter(m=>(MAPS[m].torches||[]).some(t=>!S.torches?.[t.id]));return ms.length?{maps:ms,label:'꺼진 횃대',pt:m=>{const t=(MAPS[m].torches||[]).find(t=>!S.torches?.[t.id]);return t?tileP(t.c,t.r):null;}}:null;}
    case 'lamp':{const ms=Object.keys(MAPS).filter(m=>MAPS[m].lamp);return ms.length?{maps:ms,label:'등대',pt:m=>tileP(MAPS[m].lamp.c,MAPS[m].lamp.r)}:null;}
  }
  return q.kind==='awaken'?null:toNpc(q.npc);}
/* 맵 사이 길찾기: 다음 포털 */
function portalOpen(p){return MAPS[p.to]&&!(p.hidden&&p.hidden());}
function routeNext(from,goals){const goal=new Set(goals);if(goal.has(from))return {here:true};
  const prev={[from]:null},q=[from];while(q.length){const m=q.shift();for(const p of MAPS[m].portals||[]){if(!portalOpen(p)||p.to in prev)continue;prev[p.to]={m,p};if(goal.has(p.to)){let k=p.to,step=prev[k];while(step.m!==from){k=step.m;step=prev[k];}return {portal:step.p,dest:p.to};}q.push(p.to);}}
  return null;}
let qArrowCache={t:-9,key:'',r:null};
function qArrowInfo(){const id=S.qTrack;if(!id)return null;
  if(id!=='__main'&&(!QUESTS[id]||qSt(id)?.st==='done')){S.qTrack=null;return null;}
  const key=id+'|'+S.map;if(qArrowCache.key===key&&S.time-qArrowCache.t<0.5)return qArrowCache.r;
  const t=qTarget(id);let r=null;
  if(t&&t.maps.length){const nx=routeNext(S.map,t.maps);
    if(nx&&nx.here)r={pt:t.pt(S.map),label:t.label,here:true};
    else if(nx)r={pt:tileP(nx.portal.c,nx.portal.r),label:t.label+' · '+(MAPS[nx.dest]?.name||'')+(nx.portal.to===nx.dest?'':' 쪽 출구'),here:false};
    else r={pt:null,label:t.label+' · 아직 길이 열리지 않았다',here:false};}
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
