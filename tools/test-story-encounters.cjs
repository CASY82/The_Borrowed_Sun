const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
const maps={p2c6shade:'p4r_p2c06.js',p3c2ice:'p4z_p3c02.js',p3c5bay:'p5c_p3c05.js',p3c9shore:'p5g_p3c09.js'};
const encounters=[['p2c6shade',78,'shadeink'],['p3c2ice',74,'frostkin'],['p3c5bay',60,'ribwind'],['p3c9shore',24,'cogn']];
for(const [map,c,mob] of encounters){
  const source=fs.readFileSync(path.join(root,'src',maps[map]),'utf8');
  assert(source.includes(`id:'${map}'`));
  assert(source.includes(`[${c},`)&&source.includes(`'${mob}'`));
}
const S={time:10},XKEYS=[],states={},calls=[];
const ctx={S,XKEYS,M:{id:'p2c6shade'},MAPS:{},MOBS:{shadeink:{name:'잉크'},frostkin:{name:'얼음'},ribwind:{name:'바람'},cogn:{name:'톱니'}},TS:16,P:{x:1600},
  chs:id=>states[id]||(states[id]={b:{},done:false}),
  beatReady:()=>true,harvest:e=>{e.gone=true;},useThing:it=>calls.push(it),engPost:()=>{},toast:s=>calls.push(s),save:()=>calls.push('saved')};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root,'src/p9zq_story_encounters.js'),'utf8'),ctx);
assert(XKEYS.includes('storyEncounters'));
assert.equal(ctx.beatReady({id:'p2c6'},{id:'arrive'}),false);
ctx.harvest({gone:false,sp:{c:78,mob:'shadeink'}},true);
assert.equal(S.storyEncounters.shadeRoad,1);
assert.equal(ctx.beatReady({id:'p2c6'},{id:'arrive'}),true);
assert(calls.includes('saved'));
ctx.M.id='p3c2ice';
ctx.useThing({k:'portal',p:{to:'p3c2hall'}});
assert(!calls.some(x=>x&&x.k==='portal'));
ctx.harvest({gone:false,sp:{c:74,mob:'frostkin'}},true);
ctx.useThing({k:'portal',p:{to:'p3c2hall'}});
assert(calls.some(x=>x&&x.k==='portal'));
// 이전 저장에서 이미 장면을 지난 경우 새 길목 전투가 뒤늦게 길을 막지 않는다.
states.p3c5={b:{nox:1},done:false};
assert.equal(ctx.beatReady({id:'p3c5'},{id:'nox'}),true);
states.p3c9={b:{hollow:1},done:false};
ctx.M.id='p3c9shore';ctx.useThing({k:'portal',p:{to:'p3c9tower'}});
assert(calls.filter(x=>x&&x.k==='portal').length===2);
console.log('Story encounter gating and old-progress compatibility: OK');
