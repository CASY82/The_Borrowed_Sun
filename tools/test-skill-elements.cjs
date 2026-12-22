const harness=require('fs').readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
for(const file of ['index.html','geonnen/index.html']){
 const sequel=file.includes('geonnen');
 eval(harness.replace("'index.html'",JSON.stringify(file))+`
 const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
 run(sequel?'g2NewGame()':'reset()');
 const counts=run(${JSON.stringify(`
 S.time=5;S.lv=100;S.state='play';
 const SE=SkillElements;
 const all=S.g2?.proto?[C.seon]:[C.seon,C.bran];
 all.map(ch=>{
  const list=SKILLS[ch.id];let attacks=0;
  for(const s of list){
   const ctx=SE.spec(ch,s),label=SE.text(ch,s);
   if(!ctx)continue;
   const f=SE.factors(ch,null,ctx);
   if(!s.active||!label||!['fire','water','shock','wind','ink','sun','frost','bind'].includes(f.el)||!(f.flat>0&&f.flat<=3&&f.prob<=.6))throw Error(s.id);
   attacks++;
  }
  return [list.length,attacks];
 })`)});
 console.log(file,counts);
 assert.equal(counts.reduce((n,a)=>n+a[0],0),sequel?190:341);
 run("ITEMS.practice={...ITEMS.hook0,stats:{atk:1000},legend:true,element:'fire'};A().eq={weapon:'practice'};Math.random=()=>0;const dummy=()=>({d:{element:'wind',lv:1},hp:99999,x:0,y:0,w:10,h:10});const test=(k,el)=>SE.scope({type:k,el},()=>Elements.damage(dummy(),100,A()))");
 assert.equal(counts.reduce((n,a)=>n+a[1],0),sequel?63:133);
 if(sequel){
  assert.equal(run("test('basic','sun')"),175);
  assert.equal(run("SE.scope({type:'basic',el:'sun',aw:true},()=>Elements.damage(dummy(),100,A()))"),175);
  assert.equal(run("SE.spec(A(),skDef(A(),'pull')).el"),'bind');
  assert.equal(run("SE.spec(A(),skDef(A(),'lend'))"),null);
  assert.equal(run("SE.bonus({d:{},id:'ina',stage:3},'water','fire')"),1.15);
 }else{
  assert.equal(run("test('sniper','sun')"),475);
  assert.equal(run("test('field','sun')"),123);
  assert.equal(run("test('summon','sun')"),160);
  assert.equal(run("test('basic','fire')"),273);
  assert.equal(run("test('basic','frost')"),310);
  assert.equal(run("A().sk.wick=10;test('basic','fire')"),288);
  assert.equal(run("SE.scope({type:'multi'},()=>later(.2,()=>globalThis.delayed=testCtx()));function testCtx(){return SE.factors(A()).prob}updateTQ(.3);delayed"),.06);
  assert.equal(run("testCtx()"),.2);
  assert.equal(run("const victim=dummy();SE.scope({type:'basic',el:'frost'},()=>[Elements.damage(victim,100,A()),Elements.damage(victim,100,A())].join(','))"),'310,275');
  assert.equal(run("const sim=(ch,name,n)=>{const s=SKILLS[ch.id].find(x=>x.name===name),ctx=SE.spec(ch,s);return SE.scope(ctx,()=>{let sum=0;for(let i=0;i<n;i++)sum+=Elements.damage(dummy(),100,ch,'sun')-100;return sum})};C.bran.eq={weapon:'practice'};sim(C.bran,'용광로',12)"),276);
  assert.equal(run("sim(C.bran,'낙일 저격',1)"),375);
  assert.equal(run("sim(C.seon,'기름 웅덩이',10)"),230);
  assert.equal(run("SE.scope({type:'field'},()=>{Math.random=()=>.04;const v=dummy();Elements.proc(v,A(),100);return !v.weaponBurn})"),true);
  assert.equal(run("A().keys[0]='lamp';A().sk.lamp=1;A().L=999;useSkill(0);proj.at(-1).skill.el"),'fire');
  assert.equal(run("SE.spec(C.bran,skDef(C.bran,'fore')).type"),'sniper');
  assert.equal(run("SE.normalize('shadow')"),'ink');
  assert.equal(run("SE.normalize('guard')"),'sun');
  assert.equal(run("SE.normalize('crush')"),'bind');
 }
 `);
}
