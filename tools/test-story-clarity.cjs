const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const harness=fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
const sandbox={require,console};vm.createContext(sandbox);vm.runInContext(harness,sandbox);
const game=vm.runInContext('c',sandbox),run=s=>vm.runInContext(s,game);
assert.deepEqual(Array.from(run('CTX_MISS')),[],'story context inserts must find their chapter and line');
const line=(chapter,beat,part,needle)=>run(`rewLines(CHAPTERS.find(c=>c.id==='${chapter}').byId['${beat}'].${part}.find(e=>String(e[2]).includes(${JSON.stringify(needle)}))[2] instanceof Array ? CHAPTERS.find(c=>c.id==='${chapter}').byId['${beat}'].${part}.find(e=>String(e[2]).includes(${JSON.stringify(needle)}))[2] : [CHAPTERS.find(c=>c.id==='${chapter}').byId['${beat}'].${part}.find(e=>String(e[2]).includes(${JSON.stringify(needle)}))[2]]).join(' ')`);
assert.equal(run('REW.length'),0,'old prefix rewrites must not override the modern script');
/* 2026-12-25 새 원고로 대사를 바꾼 뒤: 새 대사가 제 장·박자에 있고, 옛 대사는 남지 않는다 */
assert.match(line('c9','start','scene','대원장 정본'),/여기에 한 줄이 새겨져/);
assert.match(line('c12','gyeop','after','겹빚'),/빚이 또 다른 빚을 낳고/);
assert.match(line('p3c11','name','scene','이름'),/이름/);
assert.match(line('p2c8','seon','scene','잘 있어, 미루'),/돌려줄게/);
assert.equal(run(`CHAPTERS.some(c=>c.beats.some(b=>(b.scene||[]).concat(b.after||[]).some(e=>String(e[2]).includes('담보물 제1호'))))`),false,'old c9 line must be gone');
console.log('PASS: rewritten chapter lines are in place, old lines are gone');
