const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
const load=require('./lib-headless.cjs');

for(const g of [1,2]){
  const run=load(g,{storage:g===2?load.unlock():undefined});
  run(g===2?'g2NewGame()':'newGame()');
  run("S.state='play';S.talk=null;");
  if(g===2){
    run("S.lv=1; S.g2.fvis={}");
    assert.equal(run("Object.keys(QUESTS).filter(k=>/^g2[rb]_G/.test(k)).length"),48);
    assert.equal(run("questRows('can','all').filter(k=>/^g2[rb]_G/.test(k)).length"),0);
    run("S.g2.fvis.g2f_canal=1");
    assert.ok(run("['g2r_G02','g2b_G02'].every(k=>questRows('can','all').includes(k))"));
    run("S.lv=65");
    assert.ok(run("qAvail('g2b_G24')&&qAvail('g2r_G24')"));
  }
  run("S.lv=250");
  for(const q of [0,1,2,3]){
    const [base,listed,confirm,paid]=run.J(`(()=>{
      const item={id:'hookt20',q:${q}},row={i:0,id:item};
      S.inv.equip=[item];
      const before=S.coins,v=salePrice(row,'equip'),ask=sellAskPrice(item);
      sellRow(row,'equip',false);
      return [equipmentSalePrice(item.id),v,ask,S.coins-before];
    })()`);
    const expected=base+Math.round(base*.5*q);
    assert.deepEqual([listed,confirm,paid],[expected,expected,expected]);
  }
  console.log(g,'OK');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME});
  try{
    const p=await browser.newPage();
    await p.goto('file://'+path.resolve(__dirname,'../jieun/index.html'));
    await p.evaluate(async()=>{
      await JArt.ready;fade=f=>f();startGame(null,'war','검사');
      G.run=false;G.cut=null;S.lv=70;S.bag=[];calc();
      const check=(v,n)=>{if(!v)throw Error(n);};
      const kept=it=>S.bag.some(e=>e.it===it);
      const charm=sunCharm(0);charm.lock=1;bagAdd(charm);
      const gold=S.gold;G.ui={shop:{kind:'smith'}};
      check(!acts(charm,'bag').some(a=>a[0].startsWith('팔기')),'menu');
      quick(charm,'bag');sell(charm);
      check(kept(charm)&&charm.lock&&S.gold===gold,'locked');
      G.ui={};
      const magic=()=>{const it=mkBase('sword',0,70);it.q='magic';it.soc=1;bagAdd(it);return it;};
      const rune=magic(),gem=magic(),empty=magic();
      S.runes[23]=1;S.gems.r2=1;socketIn(rune,'r23');socketIn(gem,'gr2');
      sellJunk();
      check(kept(rune)&&rune.in[0]==='r23'&&kept(gem)&&gem.in[0]==='gr2','socket');
      check(!kept(empty)&&S.gold===gold+sellOf(empty),'ordinary sale');
      charm.lock=0;sell(charm);check(!kept(charm),'unlock');
    });
    console.log('3 OK');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
