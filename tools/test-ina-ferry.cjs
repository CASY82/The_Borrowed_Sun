/* 이나의 뱃길은 이나의 퀘스트를 받았든 안 받았든 열린다(받을 수 있음 · 진행 중). 완료 보고는 그대로. 3차 각성 시험장까지 실제로 간다.
   node tools/test-ina-ferry.cjs */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage({viewport:{width:1100,height:800},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const bad=[];hurtPlayer=()=>{};
 const steps=n=>{for(let i=0;i<n;i++)step(1/60);};
 const pick=re=>{const c=S.talk&&S.talk.choices&&S.talk.choices.find(c=>re.test(c.label));if(!c)return false;S.talk=null;S.state='play';c.fn();steps(10);return true;};
 const labels=()=>S.talk&&S.talk.choices?S.talk.choices.map(c=>c.label):[];
 const reset=()=>{newGame();for(const c of CHAPTERS){chs(c.id).started=true;chs(c.id).done=true;}S.gameClear=true;S.tagUnlocked=true;S.lv=120;S.coins=1e7;for(const id in C)calc(C[id]);
  S.aw={seon:{1:'done',2:'done'},bran:{1:'done',2:'done'},prog:{}};S.hubSeen=1;loadMap('town',null);S.talk=null;S.state='play';steps(30);};
 const ids=Object.keys(QUESTS).filter(q=>QUESTS[q].npc==='ina');if(ids.length<3)bad.push('이나 퀘스트 '+ids);
 for(const id of ids){const n=+id.slice(2);
  reset();for(let i=1;i<n;i++)S.quests['ep'+String(i).padStart(2,'0')]={st:'done',cnt:1};
  qAccept('aw3s');qAccept('aw3b');
  /* 받기 전: 퀘스트와 뱃길 둘 다 */
  npcTalk('ina');if(!labels().some(l=>/뱃길/.test(l)))bad.push(id+' 받기 전 뱃길 없음: '+labels());
  if(!pick(new RegExp(QUESTS[id].name)))npcTalk('ina');
  if(!pick(/^수락$/)||!qActive(id))bad.push(id+' 수락 안 됨');
  /* 진행 중 */
  for(const [re,map] of [[/처음의 그림자/,'aw_pillar'],[/마지막 등 지키기/,'aw_ledger']]){
   loadMap('town',null);S.talk=null;S.state='play';steps(10);npcTalk('ina');
   if(!pick(/뱃길/)){bad.push(id+' 진행 중 뱃길 없음: '+labels());continue;}
   if(!pick(re)){bad.push(id+' 시험 목적지 없음: '+labels());continue;}
   steps(90);if(M.id!==map)bad.push(id+' → '+map+' 이동 실패 '+M.id);}
  /* 완료 보고 */
  const rd=qReady;qReady=q=>q===id||rd(q);loadMap('town',null);S.talk=null;S.state='play';npcTalk('ina');if(!labels().includes('보상 받기'))bad.push(id+' 완료 보고 '+labels());qReady=rd;}
 /* 퀘스트가 없으면 바로 목적지 */
 reset();for(let i=1;i<11;i++)S.quests['ep'+String(i).padStart(2,'0')]={st:'done',cnt:1};npcTalk('ina');if(!labels().some(l=>/고르딘|F\d\d|다음/.test(l)))bad.push('퀘스트 없을 때 '+labels());
 /* 화면용: 시험 중 + 덧붙인 장 8 진행 중 */
 reset();for(let i=1;i<8;i++)S.quests['ep0'+i]={st:'done',cnt:1};qAccept('aw3s');qAccept('ep08');const ina=M.npcs.find(n=>n.id==='ina');P.x=ina.c*TS-20;steps(60);npcTalk('ina');return bad;});
if(process.env.SHOT){await p.waitForTimeout(1500);await p.screenshot({path:process.env.SHOT+'-1.png'});await p.evaluate(()=>{const c=S.talk.choices&&S.talk.choices.find(c=>/뱃길/.test(c.label));if(c){S.talk=null;S.state='play';c.fn();}});await p.waitForTimeout(1500);await p.screenshot({path:process.env.SHOT+'-2.png'});}
await b.close();if(r.length||errs.length){console.log('실패',r,errs);process.exit(1);}console.log('INA_FERRY_OK');})();
