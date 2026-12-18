const fs0=require('fs');eval(fs0.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c),entries=c.GameArt.itemIcons.entries;
const use=run('Object.keys(ITEMS).filter(k=>ITEMS[k].type==="use"&&ITEMS[k].icon!=="scroll"&&ITEMS[k].icon!=="vial"&&!["whet","shard","bond","glow"].includes(k))');for(const id of use)assert.ok(entries[id],id+' missing');assert.equal(new Set(use.map(k=>entries[k].cell)).size,use.length);
// Before load, fallback works without putting a blank new image in the icon cache.
for(const id of use)assert.ok(run('icon('+JSON.stringify(id)+')'));
for(const im of images){const data=fs.readFileSync(im.src.replace('./','').split('?')[0]);im.width=im.naturalWidth=data.readUInt32BE(16);im.height=im.naturalHeight=data.readUInt32BE(20);im.complete=true;im.onload?.();}
images.find(i=>i.src.endsWith('village-details.webp')).naturalWidth=0; // Verify original consumables when replacement sheet is unavailable.
for(const id of Object.keys(entries)){calls.length=0;run('icon('+JSON.stringify(id)+')');const a=calls.find(a=>a[0].src?.includes(c.GameArt.itemIcons.files[entries[id].sheet]));assert.ok(a,id);const [im,x,y,w,h]=a;assert.ok(x>=0&&y>=0&&x+w<=im.naturalWidth+.01&&y+h<=im.naturalHeight+.01);}
const im=images.find(i=>i.src.includes('consumables-v2'));im.naturalWidth=0;calls.length=0;run('icon("hp1")');assert.ok(!calls.some(a=>a[0]===im),'failed loaded image must not be used');
console.log('PASS:',use.length,'unique consumable images,',Object.keys(entries).length,'item mappings, bounds, loading/failure fallback and cache recovery');
`);
