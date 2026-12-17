const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const harness=fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
const sandbox={require,console};vm.createContext(sandbox);vm.runInContext(harness,sandbox);
const game=vm.runInContext('c',sandbox),run=s=>vm.runInContext(s,game);
const coverage=run('GameArt.awakeningIcons'),all=run('SKILLS.seon.concat(SKILLS.bran).filter(s=>/^aw[123]$/.test(s.tab)&&s.branch!=="sum")');
assert.equal(all.length,264);
assert.equal(coverage.ids.length,264);
assert.equal(new Set(coverage.ids).size,264);
for(const skill of all)assert.ok(coverage.lookup[skill.id],skill.id+' needs a painted icon');
for(const [key,sheet] of Object.entries({...coverage.sheets,combo:coverage.combo})){
 const combo=key==='combo',count=combo?18:41,entries=all.filter(s=>coverage.lookup[s.id].key===key);
 const whoOf=s=>s.id.startsWith('s')?'seon':'bran';
 for(const s of entries){
  assert.equal(key,s.id.endsWith('_combo')?'combo':whoOf(s)+'-'+s.tab);
  const cell=coverage.lookup[s.id].cell;
  assert.ok(Number.isInteger(cell)&&cell>=0&&cell<count);
 }
 assert.ok(fs.existsSync('assets/'+sheet.file),key+' atlas missing');
 assert.equal(entries.length,count);assert.equal(new Set(entries.map(s=>coverage.lookup[s.id].cell)).size,count);
 const icon=run(`skIcon(SKILLS.${whoOf(entries[0])}.find(s=>s.id==='${entries[0].id}'))`);
 assert.ok(icon,'fallback must render before atlas finishes loading');
 const png=fs.readFileSync('assets/'+sheet.file);
 assert.equal(png.toString('ascii',1,4),'PNG');
 sheet.im.complete=true;sheet.im.naturalWidth=png.readUInt32BE(16);sheet.im.naturalHeight=png.readUInt32BE(20);sheet.im.onload();
 for(const s of entries){const image=run(`skIcon(SKILLS.${whoOf(s)}.find(x=>x.id==='${s.id}'))`);assert.equal(image.width,64);assert.equal(image.height,64);
  assert.equal(run(`skIcon(SKILLS.${whoOf(s)}.find(x=>x.id==='${s.id}'))`),image,'cached icon '+s.id);}
}
console.log('PASS: all 264 awakening skills have dedicated, loadable atlas cells');
