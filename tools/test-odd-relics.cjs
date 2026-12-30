const harness=require('fs').readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
for(const file of ['index.html','geonnen/index.html']){
 const sequel=file.includes('geonnen');
 eval(harness.replace("'index.html'",JSON.stringify(file))+`
 const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
 run(sequel?'g2NewGame()':'reset()');
 run("S.lv=250;S.time=10;A().ap.str=A().ap.dex=500;const ids=OddRelics.ids;const wear=(w,r)=>{A().eq={weapon:w,ring:r};calc(A())};const t={x:P.x,w:P.w,hp:800,hpMax:1000,d:{lv:250,xp:10,element:'ink'}}");
 assert.equal(run("new Set(ids).size"),27);
 assert.equal(run("ids.filter(id=>ITEMS[id].slot==='ring').length"),17);
 assert.ok(run("ids.every(id=>{const it=ITEMS[id],r=it.relic;wear(it.slot==='weapon'?id:'hook0',it.slot==='ring'?id:null);return !gearBlocked(A(),it)&&A().st.relics.length===1&&Object.keys(r.mods).length>=2&&itemTip(id).itemCard.extra.includes(r.options)&&enName(id).includes('고유')&&rollEquip(id,2).ax&&Object.keys(r.mods).every(k=>rollEquip(id,2).rm[k]>0)&&Elements.option(id).el===it.element})"));
 assert.ok(run("ids.every(id=>Object.values(MOBS).some(d=>d.xp>0&&OddRelics.pool(d.lv).includes(id)))"));
 assert.ok(run("Math.random=()=>0;!OddRelics.pick({...t,noReward:true})&&!OddRelics.pick({...t,d:{xp:5,lv:49}})"));
 assert.ok(run("wear('odd_50','odd_225');A().hp=1;t.boss=true;OddRelics.trigger(A(),t);A().buf.ward.amt>0"));
 assert.equal(run("Math.round(OddRelics.adjust(A(),t,100,true))"),82);
 assert.equal(run("wear('odd_70',null);A().L=1;Elements.proc(t,A(),100);Elements.proc(t,A(),100);A().L"),4);
 assert.equal(run("t.wetUntil=0;wear('odd_110',null);OddRelics.trigger(A(),t);t.wetUntil"),12);
 assert.equal(run("wear('odd_150',null);OddRelics.trigger(A(),t);t.corrodedUntil"),12);
 assert.ok(run("wear('odd_240','odd_200');OddRelics.trigger(A(),t);!t.stun"));
 assert.equal(run("OddRelics.adjust(A(),t,100,false)"),122);
 assert.equal(run("t.boss=false;OddRelics.trigger(A(),t);t.stun"),.6);
 assert.ok(run("wear('hook0',null);!A().st.relics&&OddRelics.adjust(A(),t,100,false)===100"));
 assert.ok(run("drops=[];dropLoot({...t,d:{...t.d,coin:[1,2],drops:[]}});drops.some(d=>ids.includes(d.id))"));
 assert.ok(run("S.inv.equip=[];addItem('odd_90',1);equipItem(0);iid(A().eq.weapon)==='odd_90'&&A().st.relics[0].kind==='burn'"));
 if(sequel)assert.ok(run("OddRelics.pool(190).includes('odd_250')"));
 assert.ok(run("ids.every(id=>{const r=ITEMS[id].relic;wear(ITEMS[id].slot==='weapon'?{id,en:15}:'hook0',ITEMS[id].slot==='ring'?{id,en:15}:null);return Object.entries(r.mods).every(([k,v])=>A().st[k]>=v)&&Object.keys(r.mods).every(k=>enStats({id,en:15})[k]===undefined)})"));
 assert.ok(run("wear('hook0',null);const rollAt=(roll,flags)=>{Math.random=()=>roll;return !!OddRelics.pick({...t,...flags})};rollAt(.0029,{})&&!rollAt(.003,{})&&rollAt(.0149,{elite:true})&&!rollAt(.015,{elite:true})&&rollAt(.0599,{boss:true})&&!rollAt(.06,{boss:true})"));
 assert.ok(run("wear('odd_190','odd_250');t.d={element:'ink'};Math.random=()=>0;Elements.damage(t,100,A(),'sun')>100&&t.reactAt>S.time"));
 console.log(file,'PASS odd relics');
 `);
}
