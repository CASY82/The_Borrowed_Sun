const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const sandbox={require,console};vm.createContext(sandbox);vm.runInContext(fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0],sandbox);
const game=vm.runInContext('c',sandbox),run=s=>vm.runInContext(s,game);
assert.ok(fs.existsSync('assets/summon-paths-v1.png'));
assert.equal(run('GameArt.summonIcons.length'),36);
run('SUMMON_SHEET.im.complete=true;SUMMON_SHEET.im.naturalWidth=SUMMON_SHEET.im.naturalHeight=1260;SUMMON_SHEET.im.onload()');
assert.equal(run('skIcon(SKILLS.bran.find(s=>s.id==="bsum1_call")).width'),64);
for(const who of ['seon','bran'])for(let n=1;n<=3;n++){
 const ids=run(`SKILLS.${who}.filter(s=>s.tab==='aw${n}'&&s.branch==='sum')`);
 assert.equal(ids.length,6,who+n);
 assert.deepEqual([...new Set(ids.map(s=>s.row+':'+s.col))].length,6);
 for(const s of ids)for(const pre of s.pre)assert.ok(ids.some(x=>x.id===pre),s.id+' missing '+pre);
}
run('newGame();S.state="play";S.lv=150;S.aw={seon:{1:"done",2:"done",3:"done"},bran:{1:"done",2:"done",3:"done"}}');
run('S.skPage="aw";S.skStage="aw1";S.skBranch="sum";S.skSel=null;drawSkillWin()');
assert.equal(run('S.skSel'),'ssum1_call','summon tab selects its first node');
run('C.seon.sk.ssum1_call=1;C.seon.sk.ssum1_pair=1;C.seon.sk.ssum1_strike=1;C.seon.keys.A="ssum1_call";C.seon.cd.ssum1_call=0;C.seon.L=1000;P.cur="seon";useSkill("A")');
assert.equal(run('SUMMON.length'),2,'pair passive creates two visible spirits');
run('C.seon.keys.A="ssum1_strike";C.seon.L=1000;useSkill("A")');
assert.equal(run('C.seon.cd.ssum1_strike'),5,'attack command uses its own cooldown');
run('updateTQ(0.1)');assert.equal(run('SUMMON.length'),2);
run('P.x=100;P.y=180;SUMMON.forEach(c=>{c.x=120;c.y=180;c.cd=0});enemies=[mkMob("noct",8,11,null)];enemies[0].x=135;enemies[0].y=180;enemies[0].hp=enemies[0].hpMax=100000');
const hp=run('enemies[0].hp');run('updateTQ(0.1)');assert.ok(run('enemies[0].hp')<hp,'visible spirits auto target a nearby monster');
run('loadMap("hill1",null)');assert.equal(run('SUMMON.length'),0,'map transfer clears summons');
run('P.cur="bran";C.bran.sk.bsum3_call=1;C.bran.sk.bsum3_pair=1;C.bran.keys.A="bsum3_call";C.bran.cd.bsum3_call=0;C.bran.L=1000;useSkill("A")');
assert.equal(run('SUMMON.length'),3,'third awakening summons a flock');
run('resetSkills()');assert.equal(run('SUMMON.length'),0,'reset removes the companion');
console.log('PASS: six summon trees, 36 icons, two spirits, three eagles, map and reset cleanup');
