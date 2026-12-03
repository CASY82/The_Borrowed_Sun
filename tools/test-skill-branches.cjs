const fs0=require('fs');eval(fs0.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
for(const im of images){const data=fs.readFileSync(im.src.replace('./','').split('?')[0]);im.width=im.naturalWidth=data.readUInt32BE(16);im.height=im.naturalHeight=data.readUInt32BE(20);im.complete=true;im.onload();}
for(const who of ['seon','bran'])for(const stage of ['base','aw1','aw2','aw3'])for(const branch of ['atk','def','pas']){
 const expr='SKILLS.'+who+'.filter(s=>'+(stage==='base'?'s.tab==='+JSON.stringify(branch):'s.tab==='+JSON.stringify(stage)+'&&(s.branch||"").startsWith('+JSON.stringify(branch)+')')+')';
 assert.ok(run(expr+'.length')>0,who+stage+branch);
 run('P.cur='+JSON.stringify(who)+';S.lv=200;S.aw={seon:{1:"done",2:"done",3:"done"},bran:{1:"done",2:"done",3:"done"}};S.skPage='+JSON.stringify(stage==='base'?'base':'aw')+';S.skStage='+JSON.stringify(stage)+';S.skTab='+JSON.stringify(stage==='base'?branch:stage)+';S.skBranch='+JSON.stringify(branch)+';drawSkillWin()');
 assert.ok(run(expr+'.some(s=>s.id===S.skSel)'));
}
assert.ok(run('Object.values(SKILLS).flat().every(s=>GameArt.skillIcons.ids.includes(s.id)||s.drawn)'));
assert.ok(run('Object.values(MAPS).every(m=>(m.npcs||[]).every(n=>GameArt.has(n.id)))'));
for(const lv of [1,30,99,100,110,200]){run('S.lv='+lv+';C.seon.spVersion=1;C.seon.spFree=7');const extra=run('migrateSkillPoints(C.seon)');assert.ok(extra>=0);assert.equal(run('migrateSkillPoints(C.seon)'),0);assert.equal(run('C.seon.spFree'),7+extra);}
for(const lv of [1,98,99,109]){run('S.lv='+lv+';S.xp=0;C.seon.spFree=0;C.bran.spFree=0;gainXP(needXP(S.lv))');assert.equal(run('C.seon.spFree'),3);assert.equal(run('C.bran.spFree'),3);}
const saved={};c.localStorage.setItem=(k,v)=>saved[k]=v;c.localStorage.getItem=k=>saved[k]||null;
run('save()');const key=run('SAVE_KEY'),data=JSON.parse(saved[key]);assert.equal(data.ch.seon.spVersion,3);run('continueGame()');const sp=run('C.seon.spFree');run('save();continueGame()');assert.equal(run('C.seon.spFree'),sp);
console.log('PASS: 12 populated trees per hero, image icons for base skills (awakening paths use drawn element icons), every map NPC image-covered, +3 SP at level boundaries, idempotent old-save migration and persistence');
`);
