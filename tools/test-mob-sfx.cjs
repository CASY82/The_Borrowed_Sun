// 몬스터·보스 효과음 검사: 모든 몬스터가 갈래를 받는지(기본 「퍽」 남지 않음), 갈래마다 공격·맞기·숨 고르기 소리,
// 보스 동작마다 소리, 보스끼리 소리가 겹치지 않는지, 실제 게임 루프에서 동작 바뀔 때 소리가 나는지
const {chromium}=require('playwright');const path=require('path');const assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required'],...(process.env.CHROME?{executablePath:process.env.CHROME}:{})});
for(const f of ['index.html','geonnen/index.html']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+path.resolve(__dirname,'..',f));await p.waitForTimeout(1200);
 const r=await p.evaluate(()=>{const fam={},blob=[],miss=[];for(const [k,d] of Object.entries(MOBS)){const x=mobFam(d);fam[x]=(fam[x]||0)+1;if(x==='blob')blob.push(d.name);if(!MOB_ATK[x]||!MOB_HIT[x]||!MOB_WIND[x])miss.push(x);}
  const bosses=Object.values(MOBS).filter(d=>/boss|_fb|_mb/.test(d.id||'')||CHAPTERS.some(c=>c.beats.some(bt=>bt.boss&&bt.boss.mob===d.id)));
  const sigs=new Set(),moves=['appear','teleC','charge','dazed','teleS','slam','land','teleP','shoot','summon','hit','die'];let badMove=[];
  for(const d of bosses){const e={d,boss:true};const s=bossSig(e);sigs.add(s.fam+'|'+s.sig+'|'+s.k.toFixed(3));for(const m of moves){const rc=bossRecipe(e,m);if(!rc||!rc.length||rc.some(n=>n.slice(0,5).some(v=>typeof v==='number'&&!isFinite(v))))badMove.push(d.id+':'+m);}}
  /* 실제 소리 호출 확인: playRecipe 를 엿본다 */
  const calls=[];const pr=GameAudio.playRecipe;GameAudio.playRecipe=(n,rc,g)=>{calls.push(n);};const ok=GameAudio.ok;GameAudio.ok=()=>true;
  const bd=bosses[0],e={d:bd,boss:true,state:'walk',x:P.x,y:P.y,w:20,h:20};onMobState(e,'walk','teleC');onMobState(e,'teleC','charge');onMobState(e,'slam','walk');onMobState(e,'teleP','walk');
  const m={d:Object.values(MOBS).find(d=>/녹틸/.test(d.name)),state:'walk',x:P.x+30,y:P.y,w:20,h:20};onMobState(m,'walk','tele');onMobState(m,'tele','leap');const far={...m,x:P.x+5000};onMobState(far,'walk','tele');
  GameAudio.playRecipe=pr;GameAudio.ok=ok;
  return {n:Object.keys(MOBS).length,fam,blob,miss:[...new Set(miss)],bosses:bosses.length,sigs:sigs.size,badMove,calls};});
 console.log(f,'몬스터',r.n,'갈래',Object.keys(r.fam).length,JSON.stringify(r.fam));console.log(' 보스',r.bosses,'서로 다른 보스 소리',r.sigs,'호출',r.calls.join(','));
 assert.deepEqual(errs,[],'페이지 오류');assert.deepEqual(r.blob,[],'기본 퍽으로 남은 몬스터');assert.deepEqual(r.miss,[],'소리 없는 갈래');assert.deepEqual(r.badMove,[],'보스 동작 소리');
 assert.ok(r.sigs>=Math.min(r.bosses,40)*0.6,'보스 소리가 너무 겹친다');assert.equal(r.calls.length,6,'동작 소리 6번(먼 몬스터는 안 남)');await p.close();}
await b.close();console.log('PASS: 몬스터 갈래·동작 소리·보스 고유 소리');})();
