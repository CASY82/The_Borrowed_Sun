const fs=require('fs');const harness=fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
eval(harness+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
run("Math.random=()=>.5;S.state='play';S.quests.q1={st:'on',n:0};S.H=0;S.xp=0;MOBS.testkill={name:'검증',s:1,hp:10,atk:1,xp:1,lv:1,coin:[10,10],drops:[['hp1',1],['mp1',0]]}");
function enemy(){return run("mkMob('testkill',5,5,{timer:0})")}
c.e=enemy();run('enemies=[e];hitMob(e,1000,0)');assert.equal(c.e.gone,true);assert.equal(c.e.state,'dead');assert.equal(run('S.H'),20);assert.equal(run('S.xp'),1);assert.equal(run('qProgress("q1")'),1);assert.equal(c.e.sp.timer,7);
const loot=run('drops.map(d=>[d.id,d.amt])');assert.deepEqual(JSON.parse(JSON.stringify(loot)),[['coin',10],['hp1',1]]);
run('hitMob(e,1000,0);defeatEnemy(e)');assert.equal(run('S.xp'),1);assert.equal(run('qProgress("q1")'),1);assert.equal(run('drops.length'),2);
// Same drops and full light as the previous manual-full path.
run('S.H=0;drops=[]');c.e=enemy();run('harvest(e,true)');assert.equal(run('S.H'),20);assert.equal(JSON.stringify(run('drops.map(d=>[d.id,d.amt])')),JSON.stringify(loot));
run('S.H=0;drops=[]');c.e=enemy();c.e.noReward=true;const xp=run('S.xp');run('defeatEnemy(e)');assert.equal(run('S.H'),0);assert.equal(run('S.xp'),xp);assert.equal(run('drops.length'),0);
// Passive kill healing survives removal of bound state.
run("C.bran.sk.b1_seal=2;C.bran.hp=10");c.e=enemy();run('defeatEnemy(e)');assert.ok(run('C.bran.hp')>10);
// Low-health executions pay out immediately, without another hit or a key press.
for(const skill of ['bind','fore','b1_all']){run("P.cur='bran';S.state='play';P.face=1;A().keys.A="+JSON.stringify(skill)+";A().sk["+JSON.stringify(skill)+"]=1;A().cd={};A().L=60;A().D=0;A().out=0");c.e=enemy();run('e.hp=1;e.hpMax=100;e.x=P.x+15;e.y=P.y;e.boss=false;enemies=[e];useSkill("A");updateTQ(.01)');assert.equal(c.e.gone,true,skill);}
// Basic boss completion and duplicate finalization.
run("P.cur='seon';S.state='play';S.bossDone=false;drops=[]");c.e=enemy();c.e.boss=true;run('enemies=[e];defeatEnemy(e)');assert.equal(run('S.bossDone'),true);const count=run('drops.length');run('defeatEnemy(e)');assert.equal(run('drops.length'),count);
// Existing quest state and saved custom key maps remain usable without a harvest binding.
c.localStorage.getItem=()=>JSON.stringify({KeyG:'harvest',KeyF:'sk1',KeyZ:'attack'});run('loadKeys()');assert.equal(run('KEYMAP.KeyG'),undefined);assert.equal(run('KEYMAP.KeyF'),'sk1');assert.ok(!run('KEY_ACTIONS.flatMap(g=>g[1]).some(a=>a[0]==="harvest")'));
assert.ok(!fs.readFileSync('index.html','utf8').includes('data-k="harvest"'));assert.ok(run('questGuidance("q1").join(" ")').includes('처치하면 즉시'));
console.log('PASS: instant death, full manual drop parity, exactly-once XP/quests/loot, no-reward mobs, execute skills, passive heal, boss completion, key migration');
`);
