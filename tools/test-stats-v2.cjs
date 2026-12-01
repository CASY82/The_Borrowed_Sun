const fs=require('fs');
const harness=fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
eval(harness+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
let stored=null;const storage={};c.localStorage.setItem=(k,v)=>{if(k==='borrowed-sun-maple-1')stored=v;else storage[k]=v};c.localStorage.getItem=k=>k==='borrowed-sun-maple-1'?stored:(storage[k]||null);
run("S.state='play';C.seon.apFree=20;calc(C.seon)");
const hp=run('A().st.hpMax'),atk=run('A().st.max'),ev=run('A().st.evasion'),light=run('A().st.Lmax');
run("gainXP(needXP(S.lv))");assert.equal(run('A().st.hpMax'),hp,'level does not grant max HP');assert.equal(run('A().st.Lmax'),light);assert.equal(run('A().apFree'),25);
const lvAtk=run('A().st.max');run("addAP('str')");assert.ok(run('A().st.max')>lvAtk);assert.equal(run('A().st.hpMax'),hp);
const strAtk=run('A().st.max');run("addAP('dex')");assert.equal(run('A().st.max'),strAtk);assert.ok(Math.abs(run('A().st.evasion')-ev-.15)<1e-6);
run("addAP('health')");assert.equal(run('A().st.hpMax'),hp+20);const beforeL=run('A().L');run("addAP('light')");assert.equal(run('A().st.Lmax'),light+5);assert.equal(run('A().L'),beforeL+5);
const ap=run('A().apFree');run("addAP('luk');addAP('int');addAP('__proto__')");assert.equal(run('A().apFree'),ap);
// Full save/load: no refund duplication, new pools survive, and reset is once only.
run('save()');const saved=JSON.parse(stored);assert.equal(saved.ch.seon.statVersion,2);run('continueGame()');assert.equal(run('A().apFree'),ap);assert.equal(run('A().ap.health'),1);
saved.ch.seon.ap={str:10,dex:7,int:12,luk:9};saved.ch.seon.apFree=3;delete saved.ch.seon.statVersion;saved.lv=40;stored=JSON.stringify(saved);
storage['borrowed-sun-maple-1_x']=JSON.stringify({aw:{seon:{1:'done'}},titles:['검증 칭호'],keys2:{seon:{A2:'s1_lens'}}});
run('continueGame()');assert.equal(run('S.aw.seon[1]'),'done');assert.equal(run('C.seon.keys.A2'),'s1_lens');assert.equal(JSON.parse(storage['borrowed-sun-maple-1_x']).titles[0],'검증 칭호');assert.equal(run('A().apFree'),24);assert.equal(run('A().ap.str'),10);assert.equal(run('A().ap.dex'),7);assert.equal(run('A().ap.health'),0);assert.equal(run('A().ap.int'),undefined);
run('continueGame()');assert.equal(run('A().apFree'),24,'legacy refund is idempotent');
run("resetAP()");assert.equal(run('A().apFree'),41);assert.equal(run('A().statRespec'),0);run('save();continueGame();resetAP()');assert.equal(run('A().apFree'),41);assert.equal(run('A().statRespec'),0);
// Actual equip handlers enforce level and innate stats, including rolled/enhanced equipment.
run("ITEMS.testgear={type:'equip',name:'검증 장비',slot:'coat',who:'any',reqLv:10,reqStats:{str:20,dex:10},price:100,stats:{str:100,hp:300,int:2,luk:3}};S.inv.equip=[{id:'testgear',en:2,r:{str:100,hp:300,int:2,luk:3},ax:{int:1,luk:1}}];S.lv=9;A().ap.str=16;A().ap.dex=6;calc(A());equipItem(0)");assert.equal(run('S.inv.equip.length'),1);
run('S.lv=10;A().ap.str=15;calc(A());equipItem(0)');assert.equal(run('S.inv.equip.length'),1,'own equipment STR cannot satisfy its condition');
run('A().ap.str=16;calc(A());equipItem(0)');assert.equal(run('S.inv.equip.length'),0);assert.equal(run("iid(A().eq.coat)"),'testgear');assert.ok(run('A().st.hpMax')>hp+300);assert.ok(run('A().st.Lmax')>60);assert.equal(run('enStats(A().eq.coat).int'),undefined);
run('A().ap.str=0;calc(A())');assert.equal(run('A().st.hpMax'),hp,'old equipped item remains stored but bonuses cannot bypass requirements');assert.equal(run("iid(A().eq.coat)"),'testgear');
for(const id of run("Object.keys(ITEMS).filter(id=>ITEMS[id].type==='equip')")){const r=run('gearRequirements(ITEMS['+JSON.stringify(id)+'])');assert.ok(r.lv>=1&&r.str>=4&&r.dex>=4,id);assert.ok(run('itemTip('+JSON.stringify(id)+').some(t=>t.includes("필요 힘"))'));}
// Evasion acts before damage/shield/knockback; invulnerability prevents per-frame rerolls.
run("A().ap.dex=10000;calc(A());S.state='play';P.inv=0;P.dashT=0;A().hp=A().st.hpMax;A().buf.ward={amt:30};Math.random=()=>0;hurtPlayer(100,10)");assert.equal(run('A().st.evasion'),40);assert.equal(run('A().hp'),run('A().st.hpMax'));assert.equal(run('A().buf.ward.amt'),30);assert.ok(run('P.inv')>0);assert.equal(run('floats[floats.length-1].t'),'회피!');
run("P.inv=0;S.tagUnlocked=true;C.bran.sk.b3_back=1;hurtPlayer(100000,10)");assert.equal(run('P.cur'),'seon','dodge must precede lethal rescue');assert.ok(!run('C.bran.backCD'));
run('P.inv=0;delete A().buf.ward;hurtPlayer(10,10,true)');assert.ok(run('A().hp')<run('A().st.hpMax'),'environmental fire bypasses dodge');
run('P.inv=0;Math.random=()=>.99;A().hp=A().st.hpMax;hurtPlayer(10,10)');assert.ok(run('A().hp')<run('A().st.hpMax'),'failed dodge takes damage');
// Actual normal/awakened casts use the same increasing price as the detail panel.
run("S.state='play';A().out=0;A().sk={lamp:5};A().keys.A='lamp';A().cd={};A().L=100;calc(A());A().L=60;useSkill('A')");assert.equal(run('A().L'),60-run("skillCost(A(),skDef(A(),'lamp'))"));assert.ok(run("skillCost(A(),skDef(A(),'lamp'),5)")>12);
run("A().sk.s1_lens=2;A().keys.A='s1_lens';A().L=60;useSkill('A')");assert.equal(run('A().L'),60-run("skillCost(A(),skDef(A(),'s1_lens'))"));
run("S.win='stat';S.hits=[];drawWin()");assert.ok(run('S.hits.length')>=7);
console.log('PASS: four stats, no level HP growth, save migration idempotency, one-time respec, all equipment requirements, old rolls, dodge damage paths, normal/awakened cost, stat UI');
`);
