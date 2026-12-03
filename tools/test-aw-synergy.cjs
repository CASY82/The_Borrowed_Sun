const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const sandbox={require,console};vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0],sandbox);
const game=vm.runInContext('c',sandbox),run=s=>vm.runInContext(s,game);
game.calls=vm.runInContext('calls',sandbox);
const image=fs.readFileSync('assets/awakening-combo-v1.png');
assert.equal(image.readUInt32BE(16),768);
assert.equal(image.readUInt32BE(20),384);
assert.equal(run('GameArt.awakeningIcons.combo.file'),'awakening-combo-v1.png');
assert.equal(run('Object.keys(GameArt.awakeningIcons.lookup).filter(id=>id.endsWith("_combo")).length'),18);
run('GameArt.awakeningIcons.combo.im.complete=true;GameArt.awakeningIcons.combo.im.naturalWidth=768;GameArt.awakeningIcons.combo.im.naturalHeight=384;GameArt.awakeningIcons.combo.im.onload()');
run('calls.length=0;skIcon(SKILLS.seon.find(s=>s.id==="s1b0_combo"))');
assert.equal(run('calls.length'),1,'the new skill icon draws from the dedicated image');
assert.equal(run('calls[0][1]'),0,'first cell is top left');
run('calls.length=0;skIcon(SKILLS.bran.find(s=>s.id==="b3b2_combo"))');
assert.equal(run('calls[0][1]'),640,'last cell is the sixth column');
assert.equal(run('calls[0][2]'),256,'last cell is the third row');
run('newGame();S.state="play";S.lv=150;S.aw={seon:{1:"done",2:"done",3:"done"},bran:{1:"done",2:"done",3:"done"}}');
for(const who of ['seon','bran'])for(let stage=1;stage<=3;stage++){
  const branches=run(`SKILLS.${who}.filter(s=>s.tab==='aw${stage}'&&s.branch.startsWith('atk'))`);
  for(let i=0;i<3;i++){
    const skills=branches.filter(s=>s.branch==='atk'+i);
    assert.equal(skills.length,10,`${who} awakening ${stage} branch ${i} has ten skills`);
    assert.equal(skills.filter(s=>s.active).length,5,`${who} awakening ${stage} branch ${i} has five active skills`);
    for(const s of skills.filter(s=>s.active)){
      assert.ok(s.syn.length,`${s.id} has a synergy`);
      for(const [id] of s.syn)assert.ok(skills.some(p=>p.id===id),`${s.id} synergy stays in its branch`);
    }
    const combo=skills.find(s=>s.id.endsWith('_combo'));
    assert.ok(combo&&combo.active&&combo.pre.length===2);
  }
}
run('P.cur="seon";C.seon.sk.s1_prism=1;C.seon.sk.s1_lens=1;C.seon.st.aw=1');
const core=run('skDef(C.seon,"s1_lens")'),base=run('skMult(C.seon,skDef(C.seon,"s1_lens"),100)');
run('C.seon.sk.s1a_mas=1');
assert.ok(run('skMult(C.seon,skDef(C.seon,"s1_lens"),100)')>base,'investment raises actual attack multiplier');
assert.ok(core.syn.length>0);
console.log('PASS: 18 awakening attack paths have five active skills and working in-branch synergies');
