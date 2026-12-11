const fs=require('fs');
const harness=fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
eval(harness+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c),storage={};c.localStorage.setItem=(k,v)=>{storage[k]=v};c.localStorage.getItem=k=>storage[k]||null;
run("reset();S.state='play';S.c7.stairSeen=true;loadMap('stair','gordin')");
assert.equal(run('Math.floor((P.y+P.h)/TS)'),89);
// Ascend the entire shaft using actual movement, including every intervening ledge.
run("P.x=20*TS+3;P.y=89*TS-P.h;P.onGround=true;keys.up=true;pressed.up=false");
for(let i=0;i<1100;i++)run('updatePlayer(1/60)');
assert.ok(run('P.y+P.h')<=6*16+1,'bottom-to-top ladder is traversable');
run("keys.up=false;P.x=4*TS+3;P.y=6*TS-P.h");assert.equal(run('nearThings().p.to'),'haran');
run("P.x=5*TS+3;P.y=89*TS-P.h;useThing(nearThings())");assert.equal(run('S.fadeTo'),'haran','bottom return lift');
run("reset();S.state='play';loadMap('town');S.fade=0");
assert.equal(run('VILLAGE_IDS.length'),18+5+22,'18 villages + 5 hunting hubs + 22 level-band fields');
for(const id of run('VILLAGE_IDS')){
 run('loadMap('+JSON.stringify(id)+')');assert.ok(run('S.visitedVillages[S.map]'));assert.equal(run('M.grid[M.waypoint.r+1][M.waypoint.c]'),'#');
 assert.equal(run('M.grid[M.waypoint.r][M.waypoint.c]'),'.');
}
run("reset();S.state='play';loadMap('gordin');save();continueGame()");assert.ok(run('S.visitedVillages.gordin'));assert.ok(run('S.visitedVillages.town'));assert.equal(run('S.visitedVillages.nx_town'),undefined);
run("S.fade=0;P.x=M.waypoint.c*TS+3;P.y=(M.waypoint.r+1)*TS-P.h;useThing(nearThings())");assert.equal(run('S.win'),'waypoints');
assert.equal(run("travelVillage('nx_town')"),false,'unvisited cannot be bypassed');
run('S.bossActive=true');assert.equal(run("travelVillage('town')"),false);run('S.bossActive=false');
const coins=run('S.coins');
run("P.x+=100;S.hits=[];drawWin()");
assert.equal(run("S.hits.some(h=>h.x===638&&h.fn)"),true,'visited village has a clickable travel button');
assert.equal(run("(()=>{const i=VILLAGE_IDS.indexOf('town');S.waypointPage=Math.floor(i/6);S.hits=[];drawWin();const h=S.hits.find(h=>h.x===638&&h.y===48+72+(i%6)*47+7);h.fn();return S.fadeTo;})()"),'town','click travels even if player moved after opening');
assert.equal(run('S.win'),null);assert.equal(run("travelVillage('gordin')"),false,'cannot double travel while fading');
run("loadMap(S.fadeTo,S.map);S.fadeTo=null;S.fade=0;save()");assert.equal(run('S.map'),'town');assert.equal(run('P.x'),run('M.waypoint.c*TS+3'));assert.equal(run('S.coins'),coins);
run('continueGame()');assert.ok(run('S.visitedVillages.gordin'));assert.equal(run('S.map'),'town');
run("S.win='waypoints';S.hits=[];drawWin()");assert.ok(run('S.hits.length')>=4);
// Older saves recover proven visits without unlocking unrelated expansion towns.
let old=JSON.parse(storage['borrowed-sun-maple-1']);delete old.visitedVillages;old.c7.gordinSeen=true;storage['borrowed-sun-maple-1']=JSON.stringify(old);
run('continueGame()');assert.ok(run('S.visitedVillages.gordin'));assert.equal(run('S.visitedVillages.nx_town'),undefined);
run('reset()');assert.equal(run('Object.keys(S.visitedVillages).length'),1,'new game clears visited ledger');
console.log('PASS: full stair ascent, both return exits, 18 gate floors, discovery, save/load, legacy recovery, free travel, destination spawn, locked towns and UI');
`);
