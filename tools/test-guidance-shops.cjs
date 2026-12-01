const fs=require('fs');
const harness=fs.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
eval(harness+`
const assert=require('node:assert/strict');const run=s=>vm.runInContext(s,c);
run("S.inv.equip=[];S.inv.use={};S.inv.etc={};S.coins=100000;S.lv=100;C.seon.ap.str=200;C.seon.ap.dex=200;calc(C.seon)");
assert.equal(run("addItem('coat2',240)"),true);assert.equal(run("addItem('coat2',1)"),false);assert.equal(run('S.inv.equip.length'),240);
run("S.win='inv';S.winTab='equip';S.bagPages={equip:9};S.hits=[];drawWin()");
assert.ok(run('S.hits.length')>=24);const last=run('S.inv.equip[239]');run('S.hits.find(h=>h.x===800&&h.y===272).fn()');assert.equal(run('S.inv.equip.length'),239);
assert.strictEqual(run("C[P.cur].eq[ITEMS.coat2.slot]"),last);
run("S.inv.equip=Array.from({length:25},()=>({id:'coat2',en:0}));S.inv.equip[24]={id:'hat3',en:3};S.shopTab='sell';S.sellTab='equip';S.tradePages={equip:3};S.hits=[];S.win='shop';drawWin()");
assert.equal(run("tradeRows('sell')[24].id.id"),'hat3');const money=run('S.coins');run('S.hits.find(h=>h.x===620&&h.y===251).fn()');assert.equal(run('S.inv.equip.length'),24);assert.ok(run('S.coins')>money);
run("S.inv.etc={reed:12};S.sellTab='etc';sellRow(bagRows('etc')[0],'etc',false)");assert.equal(run('S.inv.etc.reed'),11);run("sellRow(bagRows('etc')[0],'etc',true)");assert.equal(run('S.inv.etc.reed'),undefined);
run("S.inv.etc={reedgift:1};sellRow(bagRows('etc')[0],'etc',true)");assert.equal(run('S.inv.etc.reedgift'),1);
run("S.quests.q8={st:'on',n:0};S.c4.stage='climb';S.c4.inShade=false");assert.ok(run("questGuidance('q8').join(' ')").includes('사르'));
run("S.c4.stage='mia'");assert.ok(run("questGuidance('q8').join(' ')").includes('왼쪽'));
run("S.c4.inShade=true");assert.ok(run("questGuidance('q8').join(' ')").includes('오른쪽'));
run("S.c4.inShade=false;S.c4.stage='climb';S.win=null;S.hits=[];drawQuestTracker()");run('S.hits[S.hits.length-1].fn()');assert.equal(run('S.win'),'quest');assert.equal(run('S.qGuide'),'q8');run('S.hits=[];drawWin()');assert.ok(run('S.hits.length')>4);
for(const id of run('Object.keys(VILLAGE_SHOPS)')) {assert.ok(run('MAPS['+JSON.stringify(id)+'].shop'));run('M=MAPS['+JSON.stringify(id)+'];P.x=M.shop.c*TS;npcTalk(M.shop.npc)');assert.ok(run('S.talk.choices.some(o=>o.label===\"구매 · 판매\")'));}
run("S.c4.done=true;S.quests.q8={st:'on',n:0};updateTQ(0)");assert.equal(run("S.quests.q8.st"),'done');const reward=run('S.coins');run('updateTQ(0)');assert.equal(run('S.coins'),reward);
console.log('PASS: bag capacity and indices, paged sales, protected items, dynamic quest detail and click, 18 village shops, old quest completion recovery');
`);
