const fs=require('fs');
eval(fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
run("S.state='play';M=MAPS.town;P.cur='bran';P.x=100;P.y=180;P.face=1;P.vx=0;P.vy=0;P.onGround=true;enemies=[];proj=[];C.bran.down=false");
run('startAttack(1);updatePlayer(.11)');assert.equal(run('proj.filter(p=>p.kind==="lightArrow").length'),1,'one ranged shot');
run('updatePlayer(.04)');assert.equal(run('proj.filter(p=>p.kind==="lightArrow").length'),1,'no repeat shot per swing');
run('P.atkT=0;proj=[];enemies=[mkMob(Object.keys(MOBS).find(k=>MOBS[k].xp>0),7,11,null)];enemies[0].x=P.x+P.w+2;enemies[0].y=P.y+28;enemies[0].hp=1e6;enemies[0].hpMax=1e6;startAttack(1);updatePlayer(.11)');
assert.equal(run('proj.length'),0,'close combat uses bow strike');assert.ok(run('enemies[0].hp')<1e6);assert.ok(run('enemies[0].branMarkUntil')>0);
run('enemies=[];proj=[];C.bran.sk.chain=1;C.bran.keys.A="chain";C.bran.cd={};C.bran.L=100;P.atkT=0;useSkill("A")');assert.equal(run('proj[0].kind'),'lightArrow');assert.equal(run('proj[0].pierce'),2);
assert.equal(run('GameArt.branArcherIcons.length'),18);
for(const stage of ['aw1','aw2','aw3'])assert.equal(run('AW_PATHS.bran.'+stage+'.length'),3);
console.log('PASS: ranged/basic shot once, close bow strike, arrow skill, existing 9 awakening paths and 18 icons');
`);
