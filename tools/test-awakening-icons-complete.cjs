const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const harness=fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
const sandbox={require,console};vm.createContext(sandbox);vm.runInContext(harness,sandbox);
const game=vm.runInContext('c',sandbox),run=s=>vm.runInContext(s,game);
const coverage=run('GameArt.awakeningIcons'),all=run('SKILLS.seon.concat(SKILLS.bran).filter(s=>/^aw[123]$/.test(s.tab)&&s.branch!=="sum")');
assert.equal(all.length,246);
assert.equal(coverage.ids.length,246);
assert.equal(new Set(coverage.ids).size,246);
for(const skill of all)assert.ok(coverage.lookup[skill.id],skill.id+' needs a painted icon');
for(const who of ['seon','bran'])for(const stage of ['aw1','aw2','aw3']){
 const key=who+'-'+stage,sheet=coverage.sheets[key],entries=all.filter(s=>s.id.startsWith(who==='seon'?'s':'b')&&s.tab===stage);
 assert.ok(fs.existsSync('assets/'+sheet.file),key+' atlas missing');
 assert.equal(entries.length,41);assert.equal(new Set(entries.map(s=>coverage.lookup[s.id].cell)).size,41);
 const icon=run(`skIcon(SKILLS.${who}.find(s=>s.id==='${entries[0].id}'))`);
 assert.ok(icon,'fallback must render before atlas finishes loading');
 sheet.im.complete=true;sheet.im.naturalWidth=1354;sheet.im.naturalHeight=1161;sheet.im.onload();
 for(const s of entries){const image=run(`skIcon(SKILLS.${who}.find(x=>x.id==='${s.id}'))`);assert.equal(image.width,64);assert.equal(image.height,64);
  assert.equal(run(`skIcon(SKILLS.${who}.find(x=>x.id==='${s.id}'))`),image,'cached icon '+s.id);}
}
console.log('PASS: all 246 awakening skills have dedicated, loadable atlas cells');
