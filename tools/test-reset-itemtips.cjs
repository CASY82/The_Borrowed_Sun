const fs=require('fs');
const harness=fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
eval(harness+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
run("S.state='play';S.lv=80;A().apFree=10;A().hp=A().st.hpMax/2;A().L=A().st.Lmax/2");
const coins=run('S.coins');
for(let i=0;i<3;i++){run("addAP('health');addAP('light');resetAP()");assert.equal(run('A().apFree'),10);assert.equal(run('A().hp/A().st.hpMax'),.5);assert.equal(run('A().L/A().st.Lmax'),.5);}
run("A().sk={lamp:4,ward:2,salt:3,mend:1};A().spFree=7;A().cd={ward:9};A().buf={ward:{amt:999},lastCD:20};A().keys.A2='ward';resetSkills()");
assert.equal(run('A().spFree'),16);assert.equal(run('A().sk.lamp'),1);assert.equal(run('A().keys.A2'),null);assert.equal(run('A().buf.ward'),undefined);assert.equal(run('A().buf.lastCD'),20);assert.equal(run('A().cd.ward'),9);
run('resetSkills();resetSkills()');assert.equal(run('A().spFree'),16);assert.equal(run('S.coins'),coins);
for(let i=0;i<3;i++){run("addSP('lamp');resetSkills()");assert.equal(run('A().spFree'),16);}
run("A().sk={lamp:1,ward:2,salt:3,mend:1};A().keys.A='ward';A().cd={};A().L=60;A().out=0;useSkill('A')");
assert.equal(run('A().buf.ward.amt'),62,'actual shield includes 15% synergy');
assert.ok(run("synergyLines(A(),skDef(A(),'salt')).some(t=>t.includes('투자 1점'))"));
for(const who of ['seon','bran'])for(const s of run('SKILLS.'+who)){for(const [id] of s.syn)assert.ok(run('SKILLS.'+who+'.some(s=>s.id==='+JSON.stringify(id)+')'),'synergy source exists');}
run("ITEMS.tiptest={type:'equip',name:'검증 검',slot:'weapon',who:'any',reqLv:20,reqStats:{str:4,dex:4},stats:{atk:100,hp:20,speed:.1},desc:'설명'};var rolledTip={id:'tiptest',en:5,r:{atk:100,hp:20,speed:.1},ax:{hp:50,critx:2}}");
assert.equal(run("Object.keys(itemStatRanges('tiptest')).length"),0);
assert.equal(run('itemStatRanges(rolledTip).atk.min'),118);assert.equal(run('itemStatRanges(rolledTip).atk.max'),126);
assert.equal(run('itemStatRanges(rolledTip).hp.min'),63);assert.equal(run('itemStatRanges(rolledTip).hp.max'),124);
assert.equal(run('itemStatRanges(rolledTip).speed'),undefined);
assert.ok(run("itemTip(rolledTip,['클릭: 장착']).itemCard.extra.includes('클릭: 장착')"));
assert.ok(run("itemTip(rolledTip).some(t=>t.includes('(118~126)'))"));
run("tip=itemTip(rolledTip);mouse.x=950;mouse.y=530;drawTip();tip=itemTip('blank');drawTip()");
console.log('PASS: repeatable free resets, point budgets, resource ratios, cooldown retention, actual support synergy, item cards and enhanced roll ranges');
`);
