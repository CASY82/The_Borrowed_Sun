const assert=require('node:assert/strict'),fs=require('node:fs');
const run=require('./lib-headless.cjs')(1);
run(fs.readFileSync(__dirname+'/lib-headless-setup.js','utf8'));
run('__setup(1,2)');
const notes=[],recipes=[];
const ctx={currentTime:0,decodeAudioData(buf,done){assert(buf.byteLength>90000);done({duration:12})},
 createGain(){return {gain:{},connect(){},disconnect(){}}},
 createBufferSource(){return {playbackRate:{},connect(){},disconnect(){},start(t,i,d){notes.push([t,i,d]);this.end=this.onended;pending.push(this)}}}};
const pending=[];
run.c.atob=atob;
const audio=run('GameAudio');
audio.skillOutput=()=>({ctx,bus:{}});
audio.ok=()=>!audio.settings.muted&&audio.settings.sfx>0&&run('S.state==="play"');
audio.playRecipe=(name)=>recipes.push(name);
run('for(const ch of [C.seon,C.bran])for(const s of SKILLS[ch.id])ch.sk[s.id]=1');
function cast(who,id){
 run(`P.cur='${who}';A().keys[0]='${id}';A().cd={};A().out=0;A().L=999;A().D=0;S.H=99;S.state='play';`);
 notes.length=recipes.length=0;run('useSkill(0)');
 for(const n of pending.splice(0))n.end();
}
cast('seon','lamp');assert.equal(notes.length,0);assert(recipes.includes('sk_lamp'));
run('ULT_SND.prepare()');
for(const who of ['seon','bran']){
 const ids=run('SKILLS.'+who+'.filter(s=>s.active).map(s=>s.id)');
 let count=0;
 for(const id of ids){
   if(id==='fore'||id==='collect'){
     run('enemies.length=0;P.face=1;enemies.push(Object.assign(mkMob("sdog",1,1,null),{x:P.x+45,y:P.y,spawnFx:0,hp:1e8}))');
   }
   cast(who,id);
   assert(notes.length>=1&&notes.length<=2,id);
   if(run('ULT_FX_IDS').includes(id)){
     assert(!recipes.includes('sk_'+id),id);
     assert(recipes.includes('ult1_'+id),id);
   }
   count++;
 }
 console.log(who,count);
}
run('enemies.length=0');
cast('bran','fore');assert.equal(notes.length,0);
cast('seon','slash');assert.deepEqual(notes.map(n=>n[0]),[0,.13]);
notes.length=0;run('useSkill(0)');assert.equal(notes.length,0);
run('P.cur="bran";A().sk.bd_auto=0;A().L=0;A().keys[0]="chain";A().cd={};useSkill(0)');assert.equal(notes.length,0);
audio.settings.muted=true;cast('bran','chain');assert.equal(notes.length,0);
audio.settings.muted=false;audio.settings.sfx=0;cast('seon','lamp');assert.equal(notes.length,0);
audio.settings.sfx=.45;cast('bran','chain');assert.equal(notes[0][1],1);
console.log('OK');
