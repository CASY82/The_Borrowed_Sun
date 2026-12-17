const fs0=require('fs');
eval(fs0.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
run("S.state='play';S.bossActive=false;M=Object.values(MAPS).find(m=>m.field&&!m.safe&&!m.noRespawn&&m.spawns.length);P.x=-1000;P.y=-1000;enemies=[]");
run('for(let i=0;i<120;i++)respawnTick(5)');const count=run('enemies.filter(e=>!e.gone).length');assert.equal(count,100);
run('for(let i=0;i<50;i++)respawnTick(5)');assert.equal(run('enemies.filter(e=>!e.gone).length'),100);
assert.ok(run('M.spawns.some(s=>s.mob===HuntDensity.localKind())'));
run('M=MAPS.town;enemies=[];for(let i=0;i<120;i++)respawnTick(5)');assert.equal(run('enemies.length'),0);
run("M=Object.values(MAPS).find(m=>m.field&&!m.safe&&m.spawns.length);P.x=100;P.y=100;P.cur='seon';S.state='play';A().sk.dawn=1;A().keys.A='dawn';A().cd={};A().L=999;A().D=0;A().out=0;enemies=[]");
// Keep the targeting assertion independent of the separate level-gap evasion test.
c.enemy=run("mkMob(M.spawns[0].mob,8,8,null)");run('enemy.x=140;enemy.y=110;S.lv=enemy.d.lv;enemy.hp=enemy.hpMax=100000;enemies=[enemy]');const hp=c.enemy.hp;
run("useSkill('A');for(let i=0;i<15;i++)updateTQ(.1)");assert.ok(c.enemy.hp<hp,'targeted dawn hits');
// Both comparison cards render without mutating equipment or inventory.
run("S.win='bag';C.seon.eq.weapon='hook1';tip=itemTip('hook2');mouse.x=950;mouse.y=530;drawTip()");assert.equal(run('C.seon.eq.weapon'),'hook1');
console.log('PASS: density reaches/stays at 100, safe town excluded, regional alarm kind, targeted dawn hits, comparison renderer');
`);
