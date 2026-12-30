const harness=require('fs').readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
for(const file of ['index.html','geonnen/index.html']){
 const sequel=file.includes('geonnen');
 eval(harness.replace("'index.html'",JSON.stringify(file))+`
 const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
 run(sequel?'g2NewGame()':'reset()');
 run("S.lv=250;S.state='play';A().ap.str=A().ap.dex=500;const ids=TideSets.ids;const wear=list=>{A().eq=Object.fromEntries(list.map(id=>[ITEMS[id].slot,{id}]));calc(A())};const group=lv=>ids.filter(id=>ITEMS[id].reqLv===lv);Math.random=()=>0;save=()=>{}");
 assert.equal(run("new Set(ids).size"),25);
 for(const lv of [50,100,150,200,250]){
  c.lv=lv;
  for(let n=1;n<=5;n++){
   c.n=n;
   assert.equal(run("wear(group(lv).slice(0,n));TideSets.groups(A())[lv].count"),n);
   assert.equal(run("itemTip(A().eq.weapon).itemCard.extra.filter(s=>s.startsWith('◆')).length"),n-1);
   assert.ok(run("constStepCheck() ; function constStepCheck(){const g=TideSets.groups(A())[lv],v={};TideSets.bonuses(A(),v);return g.steps.every((step,i)=>Object.entries(step).every(([k,b])=>i+2<=n?v[k]===b:!v[k]))}"));
  }
  // 갓 맞춘 5세트(강화·주문서 없음)도 곧바로 다음 구간 일반 장비 능력치 이상
  assert.ok(run("Object.values(A().eq).every(x=>{const t=ITEMS[x.id].tide;if(t.crown)return true;const expected=enStats({id:t.refID}),actual=TideSets.effective(x,TideSets.groups(A())[lv]);return Object.keys(expected).every(k=>actual[k]>=expected[k])})"));
  run("for(const [slot,x] of Object.entries(A().eq)){const t={who:A().id,slot},sc=slot==='weapon'?'sc_atk_100':'sc_hp_100';S.inv.use[sc]=scMax(x);for(let i=0;i<scMax(x);i++)scrollApply(t,sc);enSet(t,{id:x.id,en:enCap(x)})}");
  assert.ok(run("Object.values(A().eq).every(x=>scOk(x)===scMax(x))"));
  assert.ok(run("Object.values(A().eq).every(x=>{const it=ITEMS[x.id],t=it.tide;if(t.crown)return true;const target=ITEMS[t.refID],k=it.slot==='weapon'?'atk':'hp',sc={[k]:SC_STATS.find(s=>s[0]===k)[2](target.reqLv)[0]*scMax(x)},expected=enStats({id:t.refID,en:enCap(t.refID),sc});const actual=TideSets.effective(x,TideSets.groups(A())[lv]);return Object.keys(expected).every(k=>actual[k]===expected[k])})"));
  const atk=run("A().st.atk");
  if(lv===250){
   assert.equal(atk,Math.round(Math.round(refAtk()*1.6)*2.55+30*13)+210);
   function refAtk(){return run("refGear('weapon',250).stats.atk")}
   assert.equal(run('A().st.amp'),77);assert.equal(run('A().st.critx'),33);assert.equal(run('A().st.sklv'),5);
  }
  run("delete A().eq.ring;calc(A())");assert.ok(run("A().st.atk")<atk);
  console.log(file,lv,atk);
 }
 run("wear([...group(50).slice(0,2),...group(100).slice(2)]);");
 assert.ok(run("A().st.speed>=4&&TideSets.groups(A())[50].count===2&&TideSets.groups(A())[100].count===3"));
 assert.ok(run("S.lv=70;calc(A());!TideSets.groups(A())[100]"));
 run("S.lv=250;const setTarget={d:{lv:50,xp:1}};const tideHit=(r,o)=>{Math.random=()=>r;return !!TideSets.pick({...setTarget,...o})}");
 // 드롭 확률: 일반 · 짙은 · 보스
 for(const [o,rate] of [['{}',sequel?.002:.001],['{elite:true}',sequel?.01:.008],['{boss:true}',.05]]){
  assert.ok(run(\`tideHit(\${rate*.99},\${o})&&!tideHit(\${rate},\${o})\`),o+' '+rate);
  assert.ok(run(\`!tideHit(0,{...\${o},noReward:true})\`));
 }
 assert.ok(run("Math.random=()=>0;drops=[];dropLoot({x:0,y:0,w:8,d:{lv:50,xp:1,drops:[],coin:[0,0]}});drops.some(d=>ids.includes(d.id))"));
 assert.ok(run("setTarget.d.lv=S.g2?.proto?190:240;let seq=[0,.999,.999];Math.random=()=>seq.shift();TideSets.pick(setTarget)==='tide_250_ring'"));
 console.log(file,'PASS');
 `);
}
