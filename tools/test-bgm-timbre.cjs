// Snapshot the scheduler at the boundary between the score and the instrument.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(require('node:path').join(__dirname,'..',p),'utf8');
const hash=require('node:crypto').createHash('sha256');
let count=0;
function event(...args){
 assert(args.every(x=>typeof x!=='number'||Number.isFinite(x)));
 hash.update(JSON.stringify(args)+'\n');count++;
}
const engine=read('src/p9zzzzzb_bgm.js');
const bank=['src/p9zzzzzc_bgm_songs.js','src/q30_g2_bgm.js'].map(read).join('\n')+'\n'+
 read('geonnen/index.html').match(/BGM\.def\(\{g2_echodeep:.*?\}\}\);/)[0];
const bgm=vm.runInNewContext(engine.replace('return {SONGS,','return {play,SONGS,')
 .replace('function note(inst,f,t,dur,vel,dest,acoustic){','$&event(inst,f,t,dur,vel);return;')
 .replace(/function (nz|tn)\([^)]*\)\{/g,'$&return;')+'\n'+bank+'\nBGM',{event});
assert.equal(bgm.arrangement('title'),'all');
assert.equal(bgm.arrangement('semtl'),'original');
assert.equal(bgm.arrangement('eira_ice'),'back');
assert.equal(bgm.arrangement('g_eira_ice'),'lead');
bgm.cycleColor();
assert.equal(bgm.arrangement('title'),'original');
bgm.cycleColor();
assert.equal(bgm.arrangement('semtl'),'all');
bgm.cycleColor();
const totals={};
for(const id in bgm.SONGS){
 const k=bgm.arrangement(id);totals[k]=(totals[k]||0)+1;
}
console.log(totals);
for(const song of Object.values(bgm.SONGS)){
 for(const lvl of [0,3]){
  const state={lvl,R:()=>1};
  for(let i=0;i<2*song.bars*song.spb;i++)bgm.play(song,state,i,i*15/song.bpm,null);
 }
}
const third=read('src3/j0_audio.js');
const region=vm.runInNewContext(third.slice(third.indexOf('const MODES='))+
 '\n(mode,safe,boss,pref,l,w)=>{MU.mode=mode;MU.safe=safe;G.boss=boss;S.opt.bgmColor=pref;return useAreaInstrument(l,w)}',{G:{},S:{opt:{}}});
assert.equal(region('major',false,false,0,2,'triangle'),true);
assert.equal(region('major',false,false,0,6,'sine'),false);
assert.equal(region('minor',false,false,0,6,'sine'),true);
assert.equal(region('dark',false,false,0,2,'sine'),false);
assert.equal(region('dark',false,true,0,2,'sine'),true);
assert.equal(region('high',true,false,1,2,'triangle'),false);
assert.equal(region('dark',false,false,2,2,'sine'),true);
for(const mode of ['major','minor','high','dark']){
 let seed=123;
 const R=()=>((seed=seed*16807%2147483647)/2147483647);
 R.range=(a,b)=>a+R()*(b-a);R.int=(a,b)=>Math.floor(R.range(a,b+1));
 vm.runInNewContext(third.slice(third.indexOf('const MODES=')).replace(/const pl=.*?;\n    const i=MU/,'const pl=event;\n    const i=MU')+
 '\nMU.mode=mode;for(let i=0;i<192;i++){G.boss=i>=64;G.rift={sun:i>=128};AC.currentTime=i*.25;musTick()}',
 {mode,R,event,G:{},S:{opt:{mus:true}},AC:{state:'running'},CL:(x,a,b)=>Math.min(b,Math.max(a,x))});
}
assert.equal(Object.keys(bgm.SONGS).length,136);
const digest=hash.digest('hex');
console.log(Object.keys(bgm.SONGS).length,'songs + area music', count,'notes',digest);
assert.equal(digest,'2b10ddd3d9251177da13489a0a521ae4d15a20486a431596b241c9825b1bf4de');
