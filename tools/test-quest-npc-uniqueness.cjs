const fs=require('fs');
eval(fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
const duplicates=run('Object.values(MAPS).flatMap(m=>Object.entries(Object.groupBy(m.npcs.filter(n=>!n.civilian&&Object.values(QUESTS).some(q=>q.npc===n.id)),n=>n.id)).filter(([id,ns])=>ns.length>1).map(([id,ns])=>[m.id,id,ns.length]))');
assert.equal(duplicates.length,0,JSON.stringify(duplicates));
run('S.c7.stairSeen=true;S.c7.elder=false;S.gameClear=false');assert.ok(run('MAPS.gordin.npcs.find(n=>n.id==="goram").show()'));
run('S.c7.elder=true;chDone=()=>true');assert.ok(run('MAPS.gordin.npcs.find(n=>n.id==="goram").show()'));
console.log('PASS: quest NPC IDs unique per map; Goram remains available in story and cleared hub');
`);
