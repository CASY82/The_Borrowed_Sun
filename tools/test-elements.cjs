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
 assert.ok(run("Object.keys(ITEMS).filter(id=>['equip','mgear'].includes(ITEMS[id].type)).every(id=>Elements.option(id).weapon?Elements.option(id).min>0:Elements.option(id).pct>0)"));
 run("globalThis.arm=k=>{ITEMS['test'+k]={...ITEMS.hook0,stats:{atk:1000},legend:true,element:k};A().eq={weapon:'test'+k};t=mob();t.spawnFx=0;globalThis.wTarget=mob();wTarget.x=t.x+20;wTarget.spawnFx=0;enemies=[t,wTarget];P.x=t.x-50;Math.random=()=>0}");
 assert.equal(run("arm('fire');hitMob(t,1,0);t.hp"),9780);
 assert.ok(run("t.weaponBurn&&itemTip('testfire').itemCard.stats[1].includes('150~250')"));
 assert.equal(run("S.time+=1;Elements.tick(t,.01);t.hp"),9762);
 assert.equal(run("Math.random=()=>.999;Elements.damage(t,100,A())"),300);
 assert.ok(run("arm('water');hitMob(t,1,0);t.wetUntil>S.time"));
 assert.ok(run("arm('ink');hitMob(t,1,0);t.corrodedUntil>S.time"));
 assert.ok(run("arm('bind');hitMob(t,1,0);t.rootUntil>S.time"));
 assert.ok(run("arm('frost');for(let i=0;i<3;i++)hitMob(t,1,0);t.frozenT>S.time"));
 for(const k of ['sun','wind','shock']){
  c.k=k;assert.ok(run("arm(k);hitMob(t,1,0);wTarget.hp===(k==='sun'?9937:9900)&&t.hp===9750"));
 }
 if(file.includes('geonnen'))assert.ok(run("S.g2={meq:{miru:{mw:'g2m_orb_01'}}};Elements.damage(mob(),100,{id:'miru'})>100"));
 run("A().eq={};S.g2=null;t=mob()");
 assert.equal(run("updateMob=()=>{globalThis.reduced=Elements.incoming({id:'seon',eq:{}},100)};Elements.tick(t,.1);reduced"),90);
 assert.equal(run("Elements.incoming(A(),100)"),100);
 assert.equal(run("hurtPlayer=d=>globalThis.shot=Elements.incoming(A(),d);Elements.projectile({source:t,x:0},100);shot"),90);
 assert.ok(run("itemTip('hook0').itemCard.stats.includes(Elements.option('hook0').label)"));
 assert.equal(run("t=mob();t.d.element='frost';A().eq={ring:'ring1',ring2:'ring1',ring3:'ring1'};Elements.damage(t,100,A(),'frost');Elements.damage(t,100,A(),'fire')"),165);
 assert.equal(run("S.g2={proto:true};Elements.resistance({id:'seon'},'ink')"),10);
 for(const [a,b] of run('Elements.pairs')){
  c.a=a;c.b=b;
  assert.ok(run("t=mob();A().eq={};Elements.damage(t,100,A(),b);Elements.damage(t,100,A(),a);!!t.reactAt"));
  assert.ok(run("t=mob();Elements.damage(t,100,A(),a);S.time+=4;Elements.damage(t,100,A(),b);!t.reactAt"));
 }
 console.log(file,'PASS');
 `);
}
