const fs0=require('fs');
eval(fs0.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
run('M=MAPS.town');const before=run('JSON.stringify(M.grid)');
assert.equal(run('VillageArt.decor(lvCanvas,0,0,0,100)'),false);
for(const im of images){const data=fs.readFileSync(im.src.replace('./','').split('?')[0]);im.width=im.naturalWidth=data.readUInt32BE(16);im.height=im.naturalHeight=data.readUInt32BE(20);im.onload?.();}
assert.equal(run('lvKey'),-1);run('renderLevel()');assert.equal(run('JSON.stringify(M.grid)'),before);
assert.ok(calls.some(a=>a[0].src?.endsWith('village-details.webp')));
run('M=Object.values(MAPS).find(m=>!VILLAGE_SHOPS[m.id])');assert.equal(run('VillageArt.decor(null,0,0,0,100)'),false);
for(const id of ['seon','bran'])for(let i=0;i<4;i++){calls.length=0;c.GameArt.draw(ctx,id,20,40,'climb'+i);assert.equal(calls.length,1);const [im,x,y,w,h]=calls[0];assert.ok(im.src.endsWith('climbing-v1.png'));assert.ok(x>=0&&y>=0&&x+w<=im.naturalWidth&&y+h<=im.naturalHeight);}
run('P.hurtT=0;P.climb=true;P.climbAnim=0');assert.equal(run('charFrame()'),'climb0');
run('P.climbAnim=.13');assert.equal(run('charFrame()'),'climb1');run('P.climbAnim=-.01');assert.equal(run('charFrame()'),'climb3');
const im=images.find(i=>i.src.endsWith('climbing-v1.png'));im.onerror();calls.length=0;c.GameArt.draw(ctx,'seon',20,40,'climb0');assert.ok(!calls.some(a=>a[0]===im));
console.log('PASS: village-only art, unchanged tiles, load cache, 8 climb crops, forward/reverse frames, failure fallback');
`);
