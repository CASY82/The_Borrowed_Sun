const fs=require('fs');
eval(fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
const entries=run('GameArt.rareItemIcons.entries');assert.equal(Object.keys(entries).length,48);
for(let i=1;i<=8;i++)for(const slot of ['hook','chain','coat','boots','ring']){
 const id='lg'+i+'_'+slot;assert.ok(entries[id]);assert.ok(run('ITEMS["'+id+'"].legend'));}
for(const id of ['my_s1','my_s2','my_s3','my_s4','my_b1','my_b2','my_b3','my_b4']){assert.ok(entries[id]);assert.ok(run('ITEMS["'+id+'"].mythic'));}
for(const id of Object.keys(entries)){
 const it=run('ITEMS["'+id+'"]');const e=entries[id],cols=e.sheet?4:5,rows=e.sheet?2:8;
 assert.ok(e.cell>=0&&e.cell<cols*rows);assert.ok(it.icon==='hook'||it.icon==='chain'||it.icon==='coat'||it.icon==='boots'||it.icon==='ring');
}
// Loading an atlas switches from the fallback to a 64px painted canvas; the
// rarity-frame wrapper still runs after icon() and keeps the corresponding color.
const rareImages=images.filter(im=>/legendary-sets-v1|mythic-weapons-v1/.test(im.src));assert.equal(rareImages.length,2);
for(const im of rareImages){im.naturalWidth=im.width=im.src.includes('legendary')?640:768;im.naturalHeight=im.height=im.src.includes('legendary')?1024:384;im.complete=true;im.onload();}
for(const id of Object.keys(entries)){const canvas=run('icon("'+id+'")');assert.equal(canvas.width,64);assert.equal(canvas.height,64);}
run('drawIcon("lg1_hook",0,0,2);drawIcon("my_s1",40,0,2)');
console.log('PASS: 40 legendary + 8 mythic cells, loaded art canvas, rarity draw wrapper');
`);
