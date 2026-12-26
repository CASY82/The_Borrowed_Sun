/* 자기 퀘스트가 걸린 NPC도 원래 하던 일(던전 입장 · 승강기 · 빛 새기기 · 스킬 초기화)을 고를 수 있다. 1탄 · 2탄.
   node tools/test-npc-service.cjs */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});let fail=0;
await Promise.all(['index.html','geonnen/index.html'].map(async f=>{const p=await b.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'..',f));await p.waitForTimeout(1000);
 const r=await p.evaluate(g2=>{const bad=[];let n=0;hurtPlayer=()=>{};toast=()=>{};
  const steps=k=>{for(let i=0;i<k;i++)step(1/60);};
  if(g2)g2NewGame();else newGame();for(const c of CHAPTERS){const s=chs(c.id);s.started=s.done=true;for(const x of c.beats)s.b[x.id]=1;}
  Object.assign(S.c7,{started:true,done:true,goram:true,stairSeen:true,gordinSeen:true,elder:true});S.gameClear=S.tagUnlocked=S.lampLit=true;S.lv=250;S.coins=1e8;S.hubSeen=1;S.floorBest={as:80};S.aw={seon:{1:'done',2:'done',3:'done'},bran:{1:'done',2:'done',3:'done'},prog:{}};
  const quests=(q,on)=>{S.quests={};for(const o in QUESTS)if(o!==q)S.quests[o]={st:'done',n:0,step:0,cnt:1,got:[],t:Date.now(),day:dayKey()};if(on)S.quests[q]={st:'on',n:0,step:0,got:[]};};
  const talkTo=(m,id)=>{S.talk=null;S.win=null;S.state='play';if(M.id!==m)loadMap(m,null);S.talk=null;S.state='play';npcTalk(id);if(S.talk&&S.talk.npc!==id&&S.talk.after){S.talk=null;S.state='play';npcTalk(id);}/* 처음 한 번 나오는 인사 장면은 넘긴다 */return ((S.talk||{}).choices||[]).map(c=>c.label);};
  const pick=l=>{const c=((S.talk||{}).choices||[]).find(c=>c.label===l);if(!c)return false;S.talk=null;S.state='play';c.fn();steps(8);return true;};
  const T=[['as_town','as_lift','승강기 타기'],['as_town','as_mora','빛 새기기'],['hr_town','hr_noeul','빛 새기기'],['gordin','goram','빛 새기기'],['town','nel','스킬 초기화 (무료)']].concat(HUNT_HUBS.map(H=>[H.id,H.ids.dun,'던전 들어가기']));
  for(const [m,id,label] of T)for(const q of Object.keys(QUESTS).filter(q=>QUESTS[q].npc===id&&q!=='q13'/* 7장 퀘스트: 엔딩 전에 끝난다 */&&(!g2||/^g2/.test(q)||!/^ep/.test(q))/* 덧붙인 장은 1탄에서만 받는다 */))for(const on of [false,true]){
   quests(q,on);const qs=npcQuestState(id);if(!qs||qs.q!==q||qs.mark!==(on?'…':'!'))continue;/* 이 상태가 안 되는 퀘스트 */
   if(id==='nel'&&!on&&!qNew(q))continue;n++;
   const L=talkTo(m,id),k=m+'/'+id+' '+q+(on?' 진행 중':' 받기 전');if(!L.includes(label)){bad.push(k+' ['+L+']');continue;}
   if(!on&&!L.includes('수락'))bad.push(k+' 수락 없음 ['+L+']');
   pick(label);
   if(id==='nel'){if(!((S.talk||{}).choices||[]).some(c=>/초기화|되돌리기/.test(c.label)))bad.push(k+' 초기화 창 '+JSON.stringify(((S.talk||{}).choices||[]).map(c=>c.label)));}
   else if(label==='빛 새기기'){pick('빛 새기기');if(S.win!=='enhance')bad.push(k+' 새기기 창 '+S.win);}
   else{pick(id==='as_lift'?'역탑 45~41층으로':'1층부터 들어가기');steps(90);const to=id==='as_lift'?'as_s12':'hd'+(HUNT_HUBS.findIndex(H=>H.ids.dun===id)+1)+'_1';if(M.id!==to)bad.push(k+' 이동 '+M.id);}
   S.win=null;
   /* 완료 보고는 그대로 */
   if(on&&qNew(q)&&qNeed(q).type!=='pay'/* 말을 걸면 바로 낸다 */){const rd=qReady;qReady=x=>x===q||rd(x);const R=talkTo(m,id);qReady=rd;if(!R.includes('보상 받기')||R.includes(label))bad.push(k+' 완료 보고 ['+R+']');}}
  return {bad,n};},f.startsWith('g'));
 console.log(f,'확인',r.n,'건 · 문제',r.bad.length,r.bad.slice(0,12),errs);if(r.bad.length||errs.length||!r.n)fail=1;}));
await b.close();if(fail)process.exit(1);console.log('NPC_SERVICE_OK');})();
