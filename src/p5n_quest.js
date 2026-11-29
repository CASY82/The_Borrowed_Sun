/* ===== 퀘스트 엔진 확장 (기획서 6장) — 다단계·선행 여러 개·반복·일일·숨은 퀘스트·필터·레벨 비례 보상 =====
   기존 q1~q16은 그대로 동작한다. 새 퀘스트는 kind 필드가 있는 것으로 구분한다. */
const QK_PRI={awaken:0,main:1,chain:2,collect:3,side:4,field:5,repeat:6,daily:7,hidden:4};
const qNew=id=>!!(QUESTS[id]&&QUESTS[id].kind);
function qSteps(q){return q.steps||[{need:q.need,prog:q.prog}];}
function qSt(id){return S.quests[id];}
function qStep(id){const q=QUESTS[id],s=qSt(id);const st=qSteps(q);return st[Math.min((s&&s.step)||0,st.length-1)];}
function qNeed(id){return qStep(id).need;}
function qN(need){return need.n||1;}
function maxEn(){let m=0;for(const id in C)for(const sl in C[id].eq)m=Math.max(m,ien(C[id].eq[sl]));for(const x of S.inv.equip)m=Math.max(m,ien(x));return m;}
function awLvOf(who){return (S.aw&&S.aw[who])||0;}
function awLv(){return Math.min(awLvOf('seon'),awLvOf('bran'));}
const _qProgress0=qProgress;
qProgress=function(id){const q=QUESTS[id],s=qSt(id);if(!q||!s)return 0;if(!qNew(id)&&!q.steps)return _qProgress0(id);const need=qNeed(id),n=qN(need);
  switch(need.type){case 'item':return Math.min(n,S.inv.etc[need.item]||0);
    case 'cond':return need.fn()?n:0;case 'enhance':return maxEn()>=need.to?n:0;case 'level':return S.lv>=need.lv?n:0;
    case 'aw':return awLvOf(need.who||'seon')>=need.lv?n:0;case 'collect':return Math.min(need.set.length,(s.got||[]).length);
    case 'torch':case 'lamp':return _qProgress0(id);default:return Math.min(n,s.n||0);}};
function qNeedN(id){const need=qNeed(id);return need.type==='collect'?need.set.length:qN(need);}
function qStepDone(id){return qProgress(id)>=qNeedN(id);}
function qLast(id){const s=qSt(id);return ((s&&s.step)||0)>=qSteps(QUESTS[id]).length-1;}
function qReady(id){return qActive(id)&&qLast(id)&&qStepDone(id);}
/* 단계 넘기기: 마지막이 아닌 단계를 채우면 다음 단계로 */
function qAdvance(id){if(!qActive(id)||!QUESTS[id].steps)return false;let moved=false;while(!qLast(id)&&qStepDone(id)){const s=qSt(id),need=qNeed(id);if(need.type==='item'&&!need.keep)etcTake(need.item,qN(need));s.step++;s.n=0;moved=true;}
  if(moved){const p=qStep(id).prog;toast('「'+QUESTS[id].name+'」 '+(p||'다음 단계'),3);save();}return moved;}
function etcTake(it,n){if(!S.inv.etc[it])return;S.inv.etc[it]-=n;if(S.inv.etc[it]<=0)delete S.inv.etc[it];}
function qMatch(need,ctx){ctx=ctx||{};const m=need.mob;if(m&&m!=='any'&&!(Array.isArray(m)?m.includes(ctx.mob):m===ctx.mob))return false;
  if(need.map&&need.map!==ctx.map)return false;if(need.region&&need.region!==ctx.region)return false;if(need.who&&need.who!==ctx.who)return false;
  if(need.npc&&need.npc!==ctx.npc)return false;if(need.dungeon&&need.dungeon!==ctx.dungeon)return false;return true;}
let QCTX=null;
qBump=function(type,n,ctx){ctx=ctx||QCTX||{};for(const id in QUESTS){if(!qActive(id))continue;const q=QUESTS[id],s=qSt(id);
  if(!qNew(id)&&!q.steps){if(q.need.type===type&&qMatch(q.need,ctx)){s.n=(s.n||0)+(n||1);if(qProgress(id)>=q.need.n&&s.n-(n||1)<q.need.n)toast('퀘스트 「'+q.name+'」 완료 조건 달성 · '+NPCNAME[q.npc]+'에게 가자',3);}continue;}
  const need=qNeed(id);if(need.type!==type||!qMatch(need,ctx))continue;const before=qStepDone(id);
  if(type==='floor')s.n=Math.max(s.n||0,n||1);else s.n=(s.n||0)+(n||1);
  if(!before&&qStepDone(id)){if(!qAdvance(id)&&qLast(id))toast('퀘스트 「'+q.name+'」 완료 조건 달성 · '+NPCNAME[q.npc]+'에게 가자',3);}}};
/* 받을 수 있는지 */
function qPreOk(q){const pre=q.pre==null?[]:Array.isArray(q.pre)?q.pre:[q.pre];for(const p of pre)if(!(S.quests[p]&&(S.quests[p].st==='done'||S.quests[p].cnt)))return false;
  if(q.preLv&&S.lv<q.preLv)return false;if(q.preCh&&!chDone(q.preCh))return false;if(q.preClear&&!chDone('p3c12'))return false;
  if(q.preAw&&awLv()<q.preAw)return false;if(q.preAwWho&&awLvOf(q.preAwWho[0])<q.preAwWho[1])return false;if(q.hidden&&!q.hidden())return false;if(q.open&&!q.open())return false;return true;}
function dayKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function qRepeatReady(id){const q=QUESTS[id],s=qSt(id);if(!s||s.st!=='done'||!q.repeat)return false;if(q.repeat==='daily')return s.day!==dayKey();return Date.now()-(s.t||0)>=q.repeat.cd*1000;}
function qAvail(id){const q=QUESTS[id],s=qSt(id);if(s&&!qRepeatReady(id))return false;if(q.npc==='bran'&&!S.tagUnlocked)return false;return qPreOk(q);}
npcQuestState=function(id){let best=null;
  for(const qid in QUESTS){const q=QUESTS[qid];if(q.npc!==id)continue;if(qNew(qid)||q.steps?qReady(qid):(qActive(qid)&&qProgress(qid)>=q.need.n))return {q:qid,mark:'?'};}
  for(const qid in QUESTS){const q=QUESTS[qid];if(q.npc!==id||!qAvail(qid))continue;const pr=QK_PRI[q.kind||'side'];if(!best||pr<best.pr)best={q:qid,mark:'!',pr};}
  if(best)return {q:best.q,mark:'!'};
  for(const qid in QUESTS){const q=QUESTS[qid];if(q.npc===id&&qActive(qid))return {q:qid,mark:'…'};}return null;};
function qAvailList(id){return Object.keys(QUESTS).filter(qid=>QUESTS[qid].npc===id&&qNew(qid)&&qAvail(qid)).sort((a,b)=>QK_PRI[QUESTS[a].kind]-QK_PRI[QUESTS[b].kind]);}
function qAccept(qid){const q=QUESTS[qid],old=qSt(qid)||{};S.quests[qid]={st:'on',n:0,step:0,got:[],t:old.t||0,cnt:old.cnt||0,day:old.day};
  if(q.onAccept)q.onAccept();if(typeof acceptHook==='function')acceptHook(qid);S.quests[qid].n=0;qAdvance(qid);toast('퀘스트 「'+q.name+'」 시작 · J 퀘스트',2.6);save();}
function qXP(r){return typeof r==='number'?r:r&&r.k?Math.round(r.k*needXP(S.lv)):0;}
const _completeQuest0=completeQuest;
completeQuest=function(qid){const q=QUESTS[qid];if(!qNew(qid)&&!q.steps)return _completeQuest0(qid);if(!qReady(qid))return;
  const need=qNeed(qid);if(need.type==='item'&&!need.keep)etcTake(need.item,qN(need));
  const s=qSt(qid),first=!s.cnt,R=(!first&&q.again)?q.again:q.reward;let xp=qXP(R.xp),coin=typeof R.coin==='function'?R.coin():(R.coin||0);
  if(q.repeat==='daily'&&q.dailyGroup){S.days=S.days||{};const k=dayKey()+':'+q.dailyGroup;S.days[k]=(S.days[k]||0)+1;if(S.days[k]>(q.dailyCap||3)){xp=0;coin=coin||40*S.lv;}}
  s.st='done';s.t=Date.now();s.cnt=(s.cnt||0)+1;s.day=dayKey();S.coins+=coin;
  if(R.sp){for(const id in C)C[id].spFree+=R.sp;logMsg('SP +'+R.sp+' (두 사람 모두)','#c8f0a0');}
  for(const [id,n] of R.items||[])addItem(id,n);if(R.title&&typeof giveTitle==='function')giveTitle(R.title);if(R.fn)R.fn();if(xp)gainXP(xp);
  logMsg('퀘스트 완료'+(coin?' · 광닢 '+coin:'')+((R.items||[]).length?' · '+R.items.map(([i,n])=>ITEMS[i].name+(n>1?' '+n+'개':'')).join(', '):''),'#ffe08a');toast('퀘스트 「'+q.name+'」 완료!',2.8);if(q.onDone)q.onDone();save();};
/* 대화: 새 퀘스트는 여기서 처리, 아니면 기존 흐름 */
const _npcTalk_q=npcTalk;npcTalk=function(id){
  for(const qid in QUESTS){if(!qActive(qid))continue;const need=qNeed(qid);
    if(need.type==='talk'&&need.npc===id&&!qStepDone(qid)){const st=qStep(qid);qSt(qid).n=1;const lines=st.say||[QUESTS[qid].prog||'…'];if(!qAdvance(qid)&&qLast(qid))toast('퀘스트 「'+QUESTS[qid].name+'」 완료 조건 달성 · '+NPCNAME[QUESTS[qid].npc]+'에게 가자',3);talk(id,NPCNAME[id],lines);return;}
    if(need.type==='deliver'&&need.to===id&&!qStepDone(qid)&&(S.inv.etc[need.item]||0)>=qN(need)){etcTake(need.item,qN(need));qSt(qid).n=qN(need);const st=qStep(qid);if(!qAdvance(qid)&&qLast(qid))toast('퀘스트 「'+QUESTS[qid].name+'」 전달 완료 · '+NPCNAME[QUESTS[qid].npc]+'에게 가자',3);talk(id,NPCNAME[id],st.say||['고마워요.']);return;}}
  const qs=npcQuestState(id);
  if(qs&&qNew(qs.q)){const q=QUESTS[qs.q];
    if(qs.mark==='?'){talk(id,NPCNAME[id],[].concat(q.done),[{label:'보상 받기',fn:()=>completeQuest(qs.q)}]);return;}
    if(qs.mark==='!'){const L=qAvailList(id);if(L.length>1){talk(id,NPCNAME[id],[q.hello||'무슨 일로 왔어?'],L.slice(0,4).map(k=>({label:'「'+QUESTS[k].name+'」',fn:()=>later(0.05,()=>offerQuest(id,k))})).concat([{label:'그만두기',fn:()=>{}}]));return;}offerQuest(id,qs.q);return;}
    if(qs.mark==='…'){talk(id,NPCNAME[id],[qStep(qs.q).prog||q.prog]);return;}}
  _npcTalk_q(id);};
function qHasTalk(id){for(const qid in QUESTS){if(!qActive(qid))continue;const n=qNeed(qid);if((n.type==='talk'&&n.npc===id||n.type==='deliver'&&n.to===id)&&!qStepDone(qid))return true;}return false;}
function offerQuest(id,qid){const q=QUESTS[qid];talk(id,NPCNAME[id],[].concat(qSt(qid)&&qSt(qid).cnt&&q.startAgain?q.startAgain:q.start),[{label:'수락',fn:()=>qAccept(qid)},{label:'거절',fn:()=>{}}]);}
/* 몹 거둠·맵 이동에서 진행 */
const _harvest_q=harvest;harvest=function(e,full){const was=e.gone;QCTX={mob:e.kind||(e.d&&e.d.id),map:M.id,region:M.region,who:P.cur};try{_harvest_q(e,full);}finally{QCTX=null;}
  if(!was&&!e.noReward){const ctx={mob:e.kind||(e.d&&e.d.id),map:M.id,region:M.region,who:P.cur};if(e.elite)qBump('elite',1,ctx);if(e.fboss||e.rboss)qBump('boss',1,ctx);}};
const _loadMap_q=loadMap;loadMap=function(id,from){_loadMap_q(id,from);qBump('visit',1,{map:id,region:M.region});};
let qTick=0;const _updateTQ_q=updateTQ;updateTQ=function(dt){_updateTQ_q(dt);qTick+=dt;if(qTick<0.5)return;qTick=0;
  for(const qid in QUESTS)if(qActive(qid)&&(qNew(qid)||QUESTS[qid].steps)){const t=qNeed(qid).type;if(['item','cond','enhance','level','aw','collect'].includes(t)){const was=qSt(qid).rd;const ok=qStepDone(qid);if(ok&&!qAdvance(qid)&&qLast(qid)&&!was){qSt(qid).rd=1;toast('퀘스트 「'+QUESTS[qid].name+'」 완료 조건 달성 · '+NPCNAME[QUESTS[qid].npc]+'에게 가자',3);}if(!ok)qSt(qid).rd=0;}}};
/* J 퀘스트 창: 기존 창과 같은 모양에 탭 3개와 쪽 넘김 */
function drawQuestWin(){const x=120,y=70,w=380,h=330;panel(x,y,w,h,'퀘스트');S.qTab=S.qTab||'on';S.qPage=S.qPage||0;
  const tabs=[['on','진행'],['can','받을 수 있음'],['done','완료']];
  tabs.forEach(([k,nm],i)=>{const bx=x+12+i*96,on=S.qTab===k;rr(bx,y+36,92,22,5,on?'#f6c25a':'#d8ccb0');txt(nm,bx+46,y+52,12,'#3a2a10','center','700');hit(bx,y+36,92,22,()=>{S.qTab=k;S.qPage=0;});});
  let L=[];for(const q in QUESTS){const s=qSt(q),Q=QUESTS[q];if(S.qTab==='on'&&s&&s.st==='on')L.push(q);else if(S.qTab==='done'&&s&&s.st==='done'&&!qAvail(q))L.push(q);else if(S.qTab==='can'&&qNew(q)&&qAvail(q)&&!(Q.hidden))L.push(q);}
  L.sort((a,b)=>(QK_PRI[QUESTS[a].kind||'side'])-(QK_PRI[QUESTS[b].kind||'side']));
  const per=4,pages=Math.max(1,Math.ceil(L.length/per));if(S.qPage>=pages)S.qPage=pages-1;let cy=y+66;
  for(const q of L.slice(S.qPage*per,S.qPage*per+per)){const Q=QUESTS[q],s=qSt(q),done=s&&s.st==='done';rr(x+12,cy,w-24,54,6,done?'#e2e8d4':'#fff8ea','#c8b48a');
    txt(Q.name+(done?' (완료)':''),x+22,cy+20,13,done?'#5a7a3a':'#3a2a10','left','800');
    const right=S.qTab==='can'?NPCNAME[Q.npc]:S.qTab==='on'?NPCNAME[Q.npc]+' · '+((Q.steps?(s.step+1)+'/'+Q.steps.length+'단계 · ':''))+'진행 '+qProgress(q)+'/'+qNeedN(q):NPCNAME[Q.npc]+(s.cnt>1?' · '+s.cnt+'회':'');
    txt(right,x+w-22,cy+20,11,'#7a6a50','right','700');const pr=S.qTab==='on'?(qStep(q).prog||Q.prog):S.qTab==='can'?(Q.blurb||String([].concat(Q.start)[0])):(Q.blurb||Q.prog||'');txt(String(pr).slice(0,40),x+22,cy+40,11,'#5a4a30','left','500');cy+=60;}
  if(!L.length)txt(S.qTab==='on'?'진행 중인 퀘스트가 없다':S.qTab==='can'?'지금 받을 수 있는 새 퀘스트가 없다':'아직 끝낸 퀘스트가 없다',x+24,y+90,12,'#7a6a50','left','600');
  if(pages>1){btn(x+w-130,y+h-28,50,20,'◀',()=>{S.qPage=Math.max(0,S.qPage-1);},false,S.qPage<=0);txt((S.qPage+1)+'/'+pages,x+w-64,y+h-13,11,'#7a6a50','center','700');btn(x+w-52,y+h-28,40,20,'▶',()=>{S.qPage=Math.min(pages-1,S.qPage+1);},false,S.qPage>=pages-1);}}
const _drawWin_q=drawWin;drawWin=function(){if(S.win==='quest'){S.win='quest_';_drawWin_q();S.win='quest';drawQuestWin();return;}_drawWin_q();};
