const fs=require('fs');
eval(fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
const all=run('Object.values(MAPS).flatMap(m=>m.props||[]).map(p=>p[1])');for(const kind of new Set(all))assert.ok(run('kind in SceneryArt.kinds'.replace('kind',JSON.stringify(kind))),kind);
let sheet=images.find(i=>/scenery-props-v1/.test(i.src));assert.ok(sheet);sheet.width=sheet.naturalWidth=768;sheet.height=sheet.naturalHeight=768;sheet.complete=true;sheet.onload();
sheet=images.find(i=>/scenery-interact-v1/.test(i.src));assert.ok(sheet);sheet.width=sheet.naturalWidth=768;sheet.height=sheet.naturalHeight=384;sheet.complete=true;sheet.onload();
for(const kind of new Set(all)){calls.length=0;assert.ok(run('SceneryArt.prop(g,'+JSON.stringify(kind)+',100,100)'));assert.ok(calls.length>0,kind);}
for(const kind of ['portal','locked','torch','torchOff','beacon','beaconOff','brazier','lighthouse']){calls.length=0;assert.ok(run('SceneryArt.interact(g,'+JSON.stringify(kind)+',100,100,40,50)'));assert.ok(calls.length>0,kind);}
assert.equal(run('SceneryArt.prop(g,"sewerWater",100,100)'),false);
run('M=MAPS.town;S.state="play"');calls.length=0;run('drawWorldThings({x:0,y:0})');assert.ok(calls.length>0);
console.log('PASS: every authored prop kind covered, 8 interactive sprites, loaded rendering and water excluded');
`);
