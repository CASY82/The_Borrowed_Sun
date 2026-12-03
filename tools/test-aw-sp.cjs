const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const sandbox={require,console};vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0],sandbox);
const game=vm.runInContext('c',sandbox),run=s=>vm.runInContext(s,game);

run('newGame();S.state="play";S.lv=40;S.aw={seon:{1:"done"},bran:{1:"done"}};S.awpv={seon:2,bran:2};C.seon.spFree=10;C.bran.spFree=10');
run('updateTQ(0.016)');
assert.equal(run('S.awpv.seon'),3);
assert.equal(run('S.awpv.bran'),3);
for(const [who,skill] of [['seon','s1_lens'],['bran','b1_writ']]){
  run(`P.cur="${who}";addSP("${skill}")`);
  assert.equal(run(`C.${who}.sk.${skill}`),1);
  const free=run(`C.${who}.spFree`);
  for(let i=0;i<3;i++)run('updateTQ(0.016)');
  assert.equal(run(`C.${who}.sk.${skill}`),1,who+' awakening skill stays learned');
  assert.equal(run(`C.${who}.spFree`),free,who+' SP stays invested');
  assert.equal(run(`S.awpv.${who}`),3);
}
console.log('PASS: first awakening SP persists after migration and subsequent frames for both characters');
