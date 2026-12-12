const harness=require('fs').readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
for(const file of ['index.html','geonnen/index.html']){
 eval(harness.replace("'index.html'",JSON.stringify(file))+`
 const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
 run("reset();S.state='play';S.lv=100;S.time=1;A().eq={};roll=()=>({v:100,crit:false});globalThis.mob=()=>({...mkMob('boss',4,5,null),boss:false,d:{...MOBS.boss,element:'fire',lv:1},hp:10000,hpMax:10000});globalThis.t=mob()");
 assert.equal(run("hitMob(t,1,0,'water');10000-t.hp"),125);
 assert.equal(run("hitMob(t,1,0,'shock');9875-t.hp"),130);
 assert.equal(run("hitMob(t,1,0,'fire');9745-t.hp"),80);
 assert.equal(run("t=mob();t.boss=true;Elements.damage(t,100,A(),'water')"),115);
 assert.equal(run("Elements.damage(t,100,A(),'shock')"),115);
 assert.equal(run("t=mob();t.d.lv=120;Math.random=()=>0;hitMob(t,1,0,'water');t.hp===10000&&!t.elementMark"),true);
 assert.equal(run("t=mob();A().eq.weapon='hook0';hitMob(t,1,0,'dot');t.hp===9900&&!t.elementMark"),true);
 assert.ok(run("Elements.damage(t,100,A())")>100);
 assert.ok(run("Object.values(MOBS).every(d=>Elements.profile({d}).weak)"));
 assert.ok(run("Object.keys(ITEMS).filter(id=>['equip','mgear'].includes(ITEMS[id].type)).every(id=>Elements.option(id)?.pct>0)"));
 assert.equal(run("updateMob=()=>{globalThis.reduced=Elements.incoming({id:'seon',eq:{}},100)};Elements.tick(t,.1);reduced"),90);
 assert.equal(run("Elements.incoming(A(),100)"),100);
 assert.equal(run("hurtPlayer=d=>globalThis.shot=Elements.incoming(A(),d);Elements.projectile({source:t,x:0},100);shot"),90);
 assert.ok(run("itemTip('hook0').itemCard.stats.includes(Elements.option('hook0').label)"));
 assert.equal(run("t=mob();t.d.element='frost';A().eq={weapon:'hook0',ring:'ring1'};Elements.damage(t,100,A(),'frost');Elements.damage(t,100,A(),'fire')"),165);
 assert.equal(run("S.g2={proto:true};Elements.resistance({id:'seon'},'ink')"),10);
 for(const [a,b] of run('Elements.pairs')){
  c.a=a;c.b=b;
  assert.ok(run("t=mob();A().eq={};Elements.damage(t,100,A(),b);Elements.damage(t,100,A(),a);!!t.reactAt"));
  assert.ok(run("t=mob();Elements.damage(t,100,A(),a);S.time+=4;Elements.damage(t,100,A(),b);!t.reactAt"));
 }
 console.log(file,'PASS');
 `);
}
