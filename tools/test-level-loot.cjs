const fs0=require('fs');
eval(fs0.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
const result=run('Object.entries(MOBS).filter(([id,d])=>d.xp>0||d.coin?.some(n=>n>0)).map(([id,d])=>({id,lv:d.lv,p:1-d.drops.filter(([k])=>LevelLoot.common.has(k)).reduce((n,[k,p])=>n*(1-p),1)}))');
for(const d of result)assert.ok(d.p>=.12*.75-1e-10,d.id+' equipment rate (lowered ×0.75)');
for(const level of [1,2,5,10,20,50,100,200,300]){const ids=run('LevelLoot.pool('+level+')');assert.ok(ids.length);for(const id of ids)assert.ok(run('LevelLoot.common.has('+JSON.stringify(id)+')'));}
assert.equal(run('LevelLoot.common.has("ashring")'),false);
assert.equal(run('Array.from(LevelLoot.common).some(id=>/v[123]$/.test(id))'),false);
assert.equal(run('MOBS.shadow.drops.length'),0);
assert.equal(run('MOBS.boss.drops.find(r=>r[0]==="coat1")[1]'),1);
// Re-run the module-free game and compare every exclusive drop and all guaranteed rewards.
const baseline=fs.readFileSync('index.html','utf8').split('<script>\\n')[1].split('</script>')[0].split('/* Shared ordinary equipment by enemy level;')[0];
const before=vm.createContext({...c});vm.runInContext(baseline,before);
const original=vm.runInContext('Object.fromEntries(Object.entries(MOBS).map(([k,d])=>[k,d.drops]))',before);
for(const [id,rows] of Object.entries(original))for(const row of rows){if(run('!!ITEMS['+JSON.stringify(row[0])+'].heal')){assert.ok(run('MOBS['+JSON.stringify(id)+'].drops.some(r=>r[0]==='+JSON.stringify(row[0])+'&&r[1]>='+row[1]+')'),id+' potion lowered');continue;}if(!run('LevelLoot.common.has('+JSON.stringify(row[0])+')')||row[1]===1)assert.ok(run('MOBS['+JSON.stringify(id)+'].drops.some(r=>r[0]==='+JSON.stringify(row[0])+'&&r[1]==='+row[1]+')'),id+' special changed');}
console.log('PASS:',result.length,'reward-bearing monster tables have 9-12% equipment (lowered), potions never lower; level pools, exclusive/guaranteed rewards and no-reward exception');
`);
