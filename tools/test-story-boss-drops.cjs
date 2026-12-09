const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const harness=fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
const outer={require,console};vm.createContext(outer);vm.runInContext(harness,outer);
const game=vm.runInContext('c',outer),run=s=>vm.runInContext(s,game);
run('reset(); Math.random=()=>0; globalThis.rareHits=[]; rollDrop=(id,why)=>rareHits.push([id,why]);');
// 루센 등대의 큰 녹틸은 gb 메타데이터가 없는 e.boss 경로다.
run("harvest(mkMob('boss',10,16,null),true)");
let hits=Array.from(run('rareHits'));
assert(hits.some(x=>x[0].startsWith('lg')),'lighthouse legendary roll');
assert(hits.some(x=>x[0].startsWith('my_')),'lighthouse mythic roll');
// 들개왕은 죽이는 대신 해방한 뒤 완료 보상에서 한 번만 판정한다.
run('rareHits.length=0; finishCh5(); finishCh5();');
hits=Array.from(run('rareHits'));
assert.equal(hits.length,2,'Dog King gets one legendary and one mythic chance, without repeat reward');
assert(hits.some(x=>x[0].startsWith('lg'))&&hits.some(x=>x[0].startsWith('my_')));
run("rareHits.length=0; {const e=mkMob('gyeop',52,16,null); e.boss=true; e.gb={ch:'c12',beat:'gyeop'}; harvest(e,true);}");
assert.equal(run('rareHits.length'),2,'existing Gyeop boss still rolls both rarities');
// 일반 길목 몬스터는 보스 드롭 대상이 아니다.
run("rareHits.length=0; harvest(mkMob('shadeink',78,20,null),true)");
assert.equal(run('rareHits.length'),0,'story-route normal monster rarity unchanged');
console.log('Story boss legendary/mythic drops and one-time Dog King completion: OK');
