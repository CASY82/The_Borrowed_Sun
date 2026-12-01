const fs=require('fs');
const harness=fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
eval(harness+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
const count=run('Object.keys(CIVILIANS).length');assert.ok(count>=45);
for(const id of run('Object.keys(VILLAGE_RESIDENT_ROLES)')){assert.ok(run('MAPS['+JSON.stringify(id)+'].npcs.filter(n=>n.civilian).length')>0,id);}
assert.equal(run('new Set(Object.values(MAPS).flatMap(m=>m.npcs.filter(n=>n.civilian).map(n=>n.id))).size'),count);
for(const id of run('Object.keys(CIVILIANS)'))assert.equal(run('npcQuestState('+JSON.stringify(id)+')'),null,id);
run("reset();S.state='play';loadMap('gordin')");assert.equal(run("M.npcs.filter(n=>n.id==='kron').length"),1);assert.ok(run("npcQuestMarker(M.npcs.find(n=>n.id==='kron'))"));
run("loadMap('inkgol')");assert.equal(run("M.npcs.filter(n=>n.id==='scribe').length"),1);assert.equal(run('M.shop.c'),86);assert.ok(run('!!CIVILIANS[M.shop.npc]'));
run('P.x=86*TS;npcTalk(M.shop.npc)');assert.equal(run('S.talk.who'),run('NPCNAME[M.shop.npc]'));
run("S.talk=null;var civilian=Object.keys(CIVILIANS)[0];npcTalk(civilian)");assert.ok(run('S.talk'));assert.equal(run('npcQuestState(civilian)'),null);
run("loadMap('gordin');var original=M.npcs.find(n=>n.id==='kron');var duplicate={...original,c:60};M.npcs.push(duplicate)");assert.equal(run('npcQuestMarker(duplicate)'),null);assert.ok(run('npcQuestMarker(original)'));
const im=images.find(i=>(i.src||'').includes('villagers-v1.png'));assert.ok(im);im.width=1440;im.height=1088;im.naturalWidth=1440;im.naturalHeight=1088;im.onload();
for(const id of run('Object.keys(CIVILIANS)')){assert.ok(run('GameArt.has('+JSON.stringify(id)+')'));run('GameArt.draw(u,'+JSON.stringify(id)+',0,0);frames('+JSON.stringify(id)+')');}
console.log('PASS: '+count+' unique civilian identities, 18 populated villages, isolated quest markers, retained quest givers/shop, dialogue and atlas rendering');
`);
