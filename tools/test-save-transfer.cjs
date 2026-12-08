const fs=require('fs');
const harness=fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
eval(harness+`
(async()=>{
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c),storage=new Map();
c.localStorage={getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)};
c.confirm=()=>true;c.alert=()=>{throw Error('unexpected alert')};
run("newGame();S.lv=23;S.coins=4321;S.quests.q13={st:'on',n:5};save();localStorage.setItem(SAVE_KEY+'_x',JSON.stringify({fieldSeen:{hf_erncliff:true}}));localStorage.setItem(KEYS_SAVE,JSON.stringify({KeyZ:'attack',KeyL:'winKeys'}))");
const keys=run('[SAVE_KEY,SAVE_KEY+\"_x\",KEYS_SAVE]');
const slots=Object.fromEntries(keys.map(k=>[k,storage.get(k)]));
const file={format:'the-borrowed-sun-save',version:1,slots},text=JSON.stringify(file);
assert.equal(run('validatePortableSave('+JSON.stringify(text)+').length'),undefined);
run("S.state='title'");storage.clear();
c.file={size:text.length,text:async()=>text};await run('importPortableSave(file)');
assert.equal(run('S.lv'),23);assert.equal(run('S.coins'),4321);
assert.equal(JSON.parse(storage.get(keys[1])).fieldSeen.hf_erncliff,true);assert.equal(storage.get(keys[2]),slots[keys[2]]);
const previous=storage.get(keys[0]);
assert.throws(()=>run('validatePortableSave(\"{}\")'));
assert.equal(storage.get(keys[0]),previous);
console.log('PASS: transfer base, expansion, and key bindings; reject invalid save');
})().catch(e=>{console.error(e);process.exitCode=1});
`);
