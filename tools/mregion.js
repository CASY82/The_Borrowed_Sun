// 테마 지역: node tools/mregion.js <kd|hr|as|nx> — 맵 로드·층 연결·기믹 1분·지역 보스·퀘스트 전부(상태 조작) 완료
const {chromium}=require('playwright');const path=require('path');const R=process.argv[2]||'kd';
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage({viewport:{width:1100,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(R=>{const bad=[],info=[];toast=()=>{};hurtPlayer=()=>{};newGame();S.lv=60;S.tagUnlocked=true;for(const id in C)calc(C[id]);
 for(const k in CHAPTERS)0;for(const c of CHAPTERS){chs(c.id).started=true;chs(c.id).done=true;}S.aw={seon:{1:'done',2:'done',3:'done'},bran:{1:'done',2:'done',3:'done'},prog:{}};
 const maps=Object.keys(MAPS).filter(k=>k.startsWith(R+'_'));info.push(maps.length+' maps');
 for(const id of maps){loadMap(id,null);S.state='play';for(let i=0;i<60;i++)step(1/60);for(const pt of MAPS[id].portals)if(!MAPS[pt.to]&&pt.to!=='@back')bad.push(id+' 포털 대상 없음 '+pt.to);}
 // 층: 1층을 비우면 위층 문
 const t1=MAPS[R+'_tw1']||MAPS[maps.find(m=>/tw1$|_f1$/.test(m))];if(t1){loadMap(t1.id,null);S.state='play';for(let i=0;i<20;i++)step(1/60);const up=t1.portals.find(q=>/위층/.test(q.label||''));if(up&&!up.hidden())bad.push('층 문이 처음부터 열림');
   for(const e of enemies.slice()){if(!e.gone){e.hp=0;harvest(e,true);}}for(let i=0;i<30;i++)step(1/60);if(up&&up.hidden())bad.push('층 비운 뒤 문 닫힘');}
 // 기믹 1분: 사냥 맵 하나에서
 const fm=maps.find(m=>MAPS[m].wet||MAPS[m].gimmick);if(fm){loadMap(fm,null);S.state='play';S.inkT=78;for(let i=0;i<60*10;i++)step(1/60);}
 // 지역 보스
 const bm=maps.find(m=>MAPS[m].bossSpot)||maps.find(m=>/12$/.test(m));if(bm){loadMap(bm,null);S.state='play';for(let i=0;i<120;i++)step(1/60);const bs=enemies.find(e=>e.rboss);if(!bs)bad.push('지역 보스 없음');else{bs.hp=0;harvest(bs,true);for(let i=0;i<30;i++)step(1/60);if(S.bossActive)bad.push('bossActive 남음');}}
 // 퀘스트 전부
 const qs=Object.keys(QUESTS).filter(q=>QUESTS[q].region===R);info.push(qs.length+' quests');talk=(w,n,l,c,after)=>{after&&after();};
 for(const q of qs){const Q=QUESTS[q];for(const pp of [].concat(Q.pre||[]))if(!S.quests[pp])S.quests[pp]={st:'done',n:0,cnt:1};
   if(Q.preLv&&S.lv<Q.preLv){S.lv=Q.preLv;for(const id in C)calc(C[id]);}if(Q.testPrep)Q.testPrep();if(Q.hidden&&!Q.hidden())for(const st of qSteps(Q))if(st.need.item)addItem(st.need.item,st.need.n||1);
   if(!qAvail(q)){bad.push(q+' 받을 수 없음');continue;}qAccept(q);let guard=0;
   while(!qReady(q)&&guard++<10){const need=qNeed(q),s=qSt(q);if(need.type==='item'||need.type==='deliver'){addItem(need.item,need.n||1);if(need.type==='deliver'){npcTalk(need.to);}}else if(need.type==='collect'){s.got=need.set.slice();}
     else if(need.type==='cond'){s.n=1;s.step++;s.n=0;if(s.step>=qSteps(Q).length){s.step=qSteps(Q).length-1;s.forced=1;break;}continue;}else if(need.type==='talk'){npcTalk(need.npc);}else{s.n=need.n||1;}qAdvance(q);}
   if(qSt(q).forced){qSt(q).st='done';continue;}if(!qReady(q)){bad.push(q+' 완료 불가 '+JSON.stringify(qNeed(q)));continue;}completeQuest(q);if(qSt(q).st!=='done')bad.push(q+' 보상 실패');}
 return {bad,info};},R);
await p.evaluate(R=>{loadMap(R+'_town',null);S.state='play';P.x=40*TS;},R);await p.waitForTimeout(600);await p.screenshot({path:'ms/region-'+R+'.png'});
console.log(r.info.join(' · '));console.log(r.bad.length?r.bad.join('\n'):'(문제 없음)');const ok=!r.bad.length&&!errs.length;console.log(ok?'PASS':'FAIL '+[...new Set(errs)].join(' | '));await b.close();process.exit(ok?0:1);})();
