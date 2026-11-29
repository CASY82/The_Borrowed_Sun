// 퀘스트 엔진: 전체 정의 검사(선행 순환·type·NPC·보상 아이템) + 합성 퀘스트로 다단계·대화·전달·반복·일일·숨은 퀘스트 흐름 + 기존 q1 회귀
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const bad=[];const TYPES=['harvest','item','torch','lamp','read','elite','boss','visit','floor','talk','deliver','collect','bell','light','festival','enhance','cond','level','aw','c4','awk','floorclear','quietclear','litkill'];
 const npcs=new Set(Object.values(MAPS).flatMap(m=>(m.npcs||[]).map(n=>n.id)));
 for(const id in QUESTS){const q=QUESTS[id];for(const st of qSteps(q)){if(!TYPES.includes(st.need.type))bad.push(id+' type '+st.need.type);for(const k of ['npc','to'])if(typeof st.need[k]==='string'&&!npcs.has(st.need[k]))bad.push(id+' 없는 NPC '+st.need[k]);}
  if(q.npc[0]!=='@'&&!npcs.has(q.npc))bad.push(id+' 의뢰 NPC 없음 '+q.npc);for(const R of [q.reward,q.again].filter(Boolean))for(const [it] of R.items||[])if(!ITEMS[it])bad.push(id+' 보상 아이템 없음 '+it);
  const seen=new Set();const walk=(k,d)=>{if(d>200){bad.push(id+' 선행 순환');return;}const Q=QUESTS[k];if(!Q)return bad.push(id+' 없는 선행 '+k);for(const pp of [].concat(Q.pre||[]))walk(pp,d+1);};walk(id,0);}
 newGame();loadMap('town',null);S.state='play';toast=()=>{};talk=(n,w,l,c)=>{window._last={l,c};};
 const N='nel';Object.assign(QUESTS,{zt1:{kind:'chain',name:'시험1',npc:N,start:'s',done:'d',prog:'p',steps:[{need:{type:'harvest',mob:'red',n:2},prog:'붉은 것 2'},{need:{type:'talk',npc:'bart'},prog:'바르트에게',say:['그래']},{need:{type:'deliver',item:'shard',to:'bart',n:1},prog:'조각 전달'}],reward:{xp:{k:0.5},coin:100,items:[['whet',2]]}},
  zt2:{kind:'daily',name:'시험2',npc:N,pre:['zt1'],repeat:'daily',start:'s',done:'d',prog:'p',need:{type:'item',item:'whet',n:2},reward:{xp:10,coin:5,items:[]}},
  zt3:{kind:'side',name:'숨은',npc:N,hidden:()=>S.coins>=999999,start:'s',done:'d',prog:'p',need:{type:'level',lv:1},reward:{xp:1,coin:1,items:[]}}});
 for(const k in QUESTS)S.quests[k]={st:'done',n:0};delete S.quests.zt1;delete S.quests.zt2;delete S.quests.zt3;
 if(npcQuestState(N)?.q!=='zt1')bad.push('! 표시 '+JSON.stringify(npcQuestState(N)));qAccept('zt1');
 QCTX=null;qBump('harvest',1,{mob:'blue'});if(qSt('zt1').n)bad.push('몹 필터');qBump('harvest',2,{mob:'red'});if(qSt('zt1').step!==1)bad.push('단계1 '+qSt('zt1').step);
 npcTalk('bart');if(qSt('zt1').step!==2)bad.push('대화 단계');addItem('shard',1);npcTalk('bart');if(!qReady('zt1'))bad.push('전달');if(S.inv.etc.shard)bad.push('전달 회수');
 if(npcQuestState(N).mark!=='?')bad.push('? 표시');const lv0=S.lv,xp0=S.xp;completeQuest('zt1');if(qSt('zt1').st!=='done'||!S.inv.etc.whet)bad.push('보상');
 if(npcQuestState(N)?.q!=='zt2')bad.push('선행 후 zt2 '+JSON.stringify(npcQuestState(N))+JSON.stringify(qSt('zt1')));qAccept('zt2');if(!qReady('zt2'))bad.push('아이템 진행');completeQuest('zt2');if(S.inv.etc.whet)bad.push('아이템 회수');
 if(qAvail('zt2'))bad.push('일일 같은 날 재수락');qSt('zt2').day='2000-1-1';if(!qAvail('zt2'))bad.push('일일 다음 날');
 if(qAvail('zt3'))bad.push('숨은 퀘스트 노출');
 delete QUESTS.zt1;delete QUESTS.zt2;delete QUESTS.zt3;
 // 기존 q1 회귀
 S.quests={};const q1=npcQuestState(QUESTS.q1.npc);if(!q1||q1.q!=='q1'||q1.mark!=='!')bad.push('q1 표시 '+JSON.stringify(q1));
 S.quests.q1={st:'on',n:0};for(let i=0;i<QUESTS.q1.need.n;i++){QCTX={mob:'x'};qBump(QUESTS.q1.need.type,1);}QCTX=null;if(QUESTS.q1.need.type!=='item'&&npcQuestState(QUESTS.q1.npc).mark!=='?')bad.push('q1 완료 표시');
 S.win='quest';S.qTab='on';drawWin();S.qTab='can';drawWin();S.qTab='done';drawWin();
 return {bad,n:Object.keys(QUESTS).length};});
console.log('퀘스트 '+r.n+'개');console.log(r.bad.length?r.bad.join('\n'):'(문제 없음)');const ok=!r.bad.length&&!errs.length;console.log(ok?'PASS':'FAIL '+errs.join(' | '));await b.close();process.exit(ok?0:1);})();
