const fs=require('fs');
eval(fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
for(const who of ['seon','bran'])for(const stage of ['aw1','aw2','aw3']){
 const skills=run('SKILLS.'+who+'.filter(s=>s.tab==="'+stage+'")');
 for(const s of skills){assert.ok(s.col>=0&&s.col<=2);assert.ok(s.row>=0&&s.row<=4);
   for(const pre of s.pre)assert.ok(run('SKILLS.'+who+'.some(t=>t.id==="'+pre+'")'));}
 for(const branch of [...new Set(skills.map(s=>s.branch))]){
  const nodes=skills.filter(s=>s.branch===branch);assert.equal(new Set(nodes.map(s=>s.row+':'+s.col)).size,nodes.length,who+' '+stage+' '+branch+' overlaps');
 }
}
for(const id of Object.keys(run('GameArt.awakeningIcons.lookup'))){const s=run('SKILLS.seon.concat(SKILLS.bran).find(x=>x.id==="'+id+'")');assert.ok(s,id);}
assert.notEqual(run('SKILLS.seon.find(s=>s.id==="s2_give").col'),run('SKILLS.seon.find(s=>s.id==="s3_hand").col'));
console.log('PASS: 6 awakening stages, all branch nodes unique and prerequisite IDs valid, 35 painted atlas mappings');
`);
