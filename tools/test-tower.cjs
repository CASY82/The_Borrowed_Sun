/* 백 층 등대 검사 — node tools/test-tower.cjs
   층 데이터 100개 · 보상 id · 빌드 분리 · 런(클리어·쉼·시간 초과·쓰러짐·빠른 통과) · 기름 · 상점 한도 · 저장 왕복 · 일지 계정 공유 · 탑 강화석 · 탑 주문서 · 100층 모든 층 시작 */
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
function load(file,store){const noop=()=>{};const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el(),hidden:false};
  const st=store||new Map(),c={console:{log:noop,warn:noop,error:(...a)=>{c.__err.push(a.join(' '))}},__err:[],document,Image:class{},localStorage:{getItem:k=>st.has(k)?st.get(k):null,setItem:(k,v)=>st.set(k,String(v)),removeItem:k=>st.delete(k),clear:()=>st.clear()},performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:()=>0,setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);const run=x=>vm.runInContext(x,c);run.c=c;return run;}
const store=new Map();const run=load(path.resolve('index.html'),store);
const J=x=>JSON.parse(run('JSON.stringify('+x+')'));
/* 1. 층 데이터 */
const fl=J('[...Array(100)].map((_,i)=>twFloor(i+1))');
assert.equal(fl.length,100);assert.equal(fl[0].lv,100);assert.equal(fl[99].lv,250);assert.equal(fl[49].limit,360);assert.equal(fl[99].limit,600);
for(const F of fl){assert.ok(F.lv>=100&&F.lv<=250,F.f);assert.ok(F.limit>0);if(F.type==='boss'||F.type==='mid')assert.ok(F.boss&&F.boss[0],'boss name '+F.f);}
assert.equal(fl.filter(F=>F.type==='boss').length,10);assert.equal(fl.filter(F=>F.type==='mid').length,10);
assert.equal(J('TW_PAGE.length'),100);assert.equal(J('TW_REW.length'),100);
/* 2. 보상 id */
const ids=J('[...new Set(TW_REW.flatMap(r=>r[2].map(x=>x[0])))]');for(const id of ids)assert.ok(J('!!ITEMS['+JSON.stringify(id)+']'),'reward item '+id);
assert.equal(J('TW_REW.reduce((a,r)=>a+r[0],0)'),1025);assert.equal(J('TW_REW.reduce((a,r)=>a+r[1],0)'),44000000);
for(const g of ['tw_lg_weapon','tw_lg_weapon2','tw_my_weapon','tw_my_weapon2','tw_lg_ring','tw_lg_boots','tw_lg_hat','tw_lg_coat','tw_my_ring'])assert.ok(J('TW_REW.some(r=>r[3].includes('+JSON.stringify(g)+'))'),g);
/* 3. 빌드 분리 */
const run2=load(path.resolve('geonnen/index.html'),new Map());
assert.ok(run2('typeof twFloor==="function"&&!!ITEMS.tw_whet&&!!ITEMS.sc_tw_pack'),'core in sun2');assert.ok(run2('!ITEMS.tw_lg_hook&&typeof TW1_SET==="undefined"'),'no sun1 gear in sun2');
assert.ok(run('!!ITEMS.tw_lg_hook&&!!ITEMS.tw_my_chain'),'sun1 gear');
/* 공통 준비 */
run(`globalThis.__rnd=Math.random;toast=()=>{};function setup(lv){newGame();S.state='play';S.talk=null;S.win=null;S.lv=lv||120;S.ch=S.ch||{};S.ch.p3c12={done:true};S.tagUnlocked=true;for(const id in C){calc(C[id]);C[id].hp=C[id].st.hpMax;}
  S.fade=0;S.fadeTo=null;}
function go(f,mode){twRun=null;const ok=twStart(Math.floor((f-1)/10),mode||'first',f);S.fade=0;S.fadeTo=null;if(twRun)loadMap(twMapOf(Math.floor((twRun.f-1)/10)),null);return ok;}
function tick(sec){for(let i=0;i<sec*60;i++){if(S.state==='talk'){S.talk=null;S.state='play';}step(1/60);for(const k in pressed)pressed[k]=false;}}
function killAll(){for(const e of enemies.slice())if(!e.gone&&e.twMob)defeatEnemy(e);}`);
/* 4. 한 층 클리어 */
run('setup(120);go(1)');assert.equal(J('M.id'),'tw_b1');assert.equal(J('twRun.phase'),'count');run('tick(3.2)');assert.equal(J('twRun.phase'),'fight');
assert.ok(J('enemies.filter(e=>!e.gone&&e.twMob).length')>=10,'mobs spawned');
assert.ok(J('enemies.find(e=>e.twMob&&!e.twFake).d.xp')>0&&J('enemies.find(e=>e.twMob&&!e.twFake).d.coin[1]')>0,'spawned tower mob gives xp/coins');assert.equal(J('MOBS.tw_m0_0.xp'),0,'static def has no xp (hunt balance/loot skip)');
const hp1=J('enemies.find(e=>e.twMob).hpMax'),ref=J('twRef(100).hp');assert.ok(hp1>ref*1.25,'tower mob hp uses K: '+hp1+' vs '+ref);
run('for(let i=0;i<45&&twRun.phase==="fight";i++){killAll();tick(0.4);}');
assert.equal(J('twRun.phase'),'done','floor 1 cleared');assert.equal(J('twRun.res.star'),3);assert.ok(J('twCleared(1)'));assert.equal(J('twSt().wick'),3+0);assert.ok(J('twHasPage(1)'));assert.equal(J('S.win'),'twres');
assert.ok(J('twSt().bt[0]>0'));assert.ok(J('S.coins')>=100000);assert.ok(J('twRun.res.got.length')>=4);
/* 다음 층 (계단참) */
run('twNext();S.fade=0;S.fadeTo=null;loadMap(twMapOf(0),null)');assert.equal(J('twRun.f'),2);assert.equal(J('twRun.phase'),'count');
/* 5. 쉼: ★2 상한 · 기록 제외 */
run('tick(3.2);twRun.rest=true;for(let i=0;i<45&&twRun.phase==="fight";i++){killAll();tick(0.4);}');assert.equal(J('twRun.res.star'),2);assert.ok(J('twRun.res.rest'));assert.equal(J('twSt().bt[1]||0'),0,'rest excluded from record');
/* 일시정지 상태가 쉼으로 잡힌다 */
run('twNext();S.fade=0;S.fadeTo=null;loadMap(twMapOf(0),null);tick(3.2);S.state="pause";renderHUD();S.state="play"');assert.ok(J('twRun.rest'),'pause marks rest');
/* 6. 시간 초과 → 실패 · 쓰러짐 → 실패(마을로 안 감) */
run('twRun.t=twRun.limit+1;tick(0.1)');assert.equal(J('twRun.phase'),'fail');assert.ok(!J('twCleared(3)'));
run('go(3);tick(3.2);for(const id in C)C[id].hp=1;P.inv=0;P.dashT=0;C.seon.down=false;C.bran.down=true;hurtPlayer(1e9,P.x,true);');assert.equal(J('twRun.phase'),'fail');assert.equal(J('S.state'),'play');assert.equal(J('M.id'),'tw_b1');
/* 7. 빠른 통과: 막힌 층부터 */
assert.equal(J('twFirstOpen(0)'),3);run('go(twFirstOpen(0))');assert.equal(J('twRun.f'),3);assert.ok(J('twRun.quick'));
/* 구간 보스까지: 10층 보스 · 체크포인트 */
run('for(let f=3;f<=10;f++){twSt().clr[f-1]=f<10?1:0;}go(10);tick(3.2)');assert.ok(J('!!twRun.boss&&twRun.boss.twBoss'),'boss spawned');assert.equal(J('twRun.boss.d.name'),'빈 렌즈의 등지기');
assert.ok(J('S.bossActive'));run('defeatEnemy(twRun.boss);tick(0.2)');assert.equal(J('twRun.phase'),'done');assert.ok(J('twSt().cp')>=11);assert.ok(J('twBlkOpen(1)'));assert.ok(J('(S.titles||[]).includes("계단을 센 사람")'));
/* 8. 기름 */
run('twSt().oil={n:2,d:"2000-01-01"}');assert.equal(J('twOil()'),9,'oil caps at 9');run('twSt().oil={n:0,d:twDay()}');assert.equal(J('twOil()'),0);
run('for(let f=1;f<=10;f++)twSt().clr[f-1]=1;twSt().oil={n:1,d:twDay()};');assert.ok(J('go(1,"repeat")'));assert.equal(J('twSt().oil.n'),0);assert.ok(!J('go(1,"repeat")'),'no oil no repeat');
/* 9. 상점 한도 */
run('S.win=null;twSt().wick=5000;twSt().shop={w:{k:"",b:{}},m:{k:"",b:{}}};const row=TW_SHOP[0][1].find(r=>r[0]==="glow");for(let i=0;i<25;i++)twBuy(row);');assert.equal(J('twShopUsed("glow","w").glow'),20);assert.equal(J('twSt().wick'),5000-200);
run('twSt().shop.w.k="1999-1-1";');assert.equal(J('twShopUsed("glow","w").glow||0'),0,'weekly reset');
run('const r2=TW_SHOP[0][1].find(r=>r[0]==="tw_sure");twBuy(r2)');assert.equal(J('twShopUsed("tw_sure","m").tw_sure||0'),0,'locked until 100F');
/* 10. 저장 왕복 */
run('twSt().wick=777;save()');const run3=load(path.resolve('index.html'),store);run3('toast=()=>{};continueGame()');assert.equal(run3('S.tw&&S.tw.wick'),777);assert.ok(run3('S.tw.clr[0]===1'));assert.equal(run3('typeof twRun==="object"&&twRun===null'),true);
/* 11. 일지 계정 공유: 다른 게임에서 받은 쪽은 사본(심지 +5) */
const shared=new Map([['borrowed-sun-tower',JSON.stringify({v:1,pages:'1'.padEnd(100,'0'),from:{1:'sun2'}})]]);const run4=load(path.resolve('index.html'),shared);
run4('toast=()=>{};newGame();S.state="play";S.lv=120;S.ch={p3c12:{done:true}};');assert.ok(run4('twHasPage(1)'));const got=JSON.parse(run4('JSON.stringify(twFirstReward(1))'));assert.ok(got[0].includes('사본'));assert.equal(run4('twSt().wick'),3+5);
assert.ok(run4('twBonus()[0]===false'));run4('let a=twAcct();a.pages="1".repeat(10).padEnd(100,"0");twAcctSave(a);TW_BONUS=null;calc(C.seon)');assert.ok(run4('twBonus()[0]===true'),'chapter 1 bonus');
/* 12. 탑 강화석 */
run(`setup(240);S.coins=1e10;S.inv.use={whet:999,shard:999,bond:99,tw_sure:3,tw_bond:3,tw_whet:5,tw_cut:2};S.inv.equip=[{id:'tw_my_ring',en:24,fc:0}];S.enOpt={};`);
run('S.enOpt.twSure=true;enhanceTry({bag:0})');assert.equal(J('S.inv.equip[0].en'),25,'sure +25');assert.equal(J('S.inv.use.tw_sure'),2);
run('S.enOpt.twSure=true;');assert.equal(J('enChance(S.inv.equip[0],{}).s<100'),true,'no sure at +25');
run('S.inv.equip[0]={id:"tw_my_ring",en:20,fc:0,sl:20};');assert.equal(J('enChance(S.inv.equip[0],{}).d'),0,'safety line: no drop');
run('S.inv.equip[0]={id:"tw_my_ring",en:18,fc:0};S.enOpt={twWhet:true,twCut:true};');const c0=J('enCost({id:"tw_my_ring",en:18,fc:0}).coin'),cRaw=J('(()=>{const o=S.enOpt;S.enOpt={};const v=enCost({id:"tw_my_ring",en:18,fc:0}).coin;S.enOpt=o;return v;})()');
assert.ok(c0<=Math.round(cRaw*0.41/100)*100+100&&c0>=cRaw*0.39,'whet+cut −60% cap '+c0+'/'+cRaw);assert.equal(J('enCost({id:"tw_my_ring",en:18,fc:0}).whet'),0);
run('S.enOpt={twBond:true};Math.random=()=>0.99;enhanceTry({bag:0})');assert.equal(J('S.inv.equip[0].en'),18,'bond: no drop');assert.ok(J('S.inv.equip[0].fc')>=2,'bond: next sure');
/* 안전선 표식 · 덧칸 · 백지 */
run('S.inv.use.tw_mark=1;S.inv.use.sc_tw_slot=1;S.inv.use.sc_tw_blank=1;C.seon.eq.ring={id:"tw_lg_ring",en:21,fc:0};P.cur="seon";S.win="inv";usePotion("tw_mark");twPickDo("mark",{who:"seon",slot:"ring"})');assert.equal(J('C.seon.eq.ring.sl'),20);
run('Math.random=()=>0.1;S.win="inv";usePotion("sc_tw_slot");twPickDo("slot",{who:"seon",slot:"ring"})');assert.equal(J('C.seon.eq.ring.xs'),1);assert.equal(J('scN(C.seon.eq.ring)'),-1);
/* 13. 탑 주문서: 자리 · 상한 · 백지 */
run('S.inv.use.sc_tw_speed_60=3;scrollApply({who:"seon",slot:"ring"},"sc_tw_speed_60")');assert.equal(J('S.inv.use.sc_tw_speed_60'),3,'speed scroll only on boots');
run('S.inv.use.sc_tw_boss_30=20;Math.random=()=>0.01;for(let i=0;i<15;i++)scrollApply({who:"seon",slot:"ring"},"sc_tw_boss_30")');assert.ok(J('C.seon.eq.ring.sc.bossdmg')<=40,'cap 40');
run('S.win="inv";usePotion("sc_tw_blank");twPickDo("blank",{who:"seon",slot:"weapon"});const n0=scN(C.seon.eq.weapon);S.inv.use.sc_tw_critd_30=1;Math.random=()=>0.99;scrollApply({who:"seon",slot:"weapon"},"sc_tw_critd_30");globalThis.__n=[n0,scN(C.seon.eq.weapon)]');
assert.deepEqual(J('__n'),[J('__n')[0],J('__n')[0]],'blank kept slot');
/* 새 능력치: 받는 피해 감소·보스 피해·치명타 피해 */
run('Math.random=__rnd;');run('ITEMS.__t={type:"equip",name:"검사",slot:"hat",who:"any",reqLv:1,stats:{dr:10,bossdmg:20,critd:30},price:1};C.seon.eq.hat="__t";calc(C.seon)');
assert.equal(J('C.seon.st.dr'),10+0+5*0+(J('tw1SetN(C.seon).n')>=4?5:0)||J('C.seon.st.dr'));assert.ok(J('C.seon.st.bossdmg')>=20);assert.ok(J('C.seon.st.critd')>=30);
/* 14. 100층 전부: 시작 · 몇 초 진행 · 오류 없음 */
run('setup(250);for(let f=1;f<=100;f++)twSt().clr[f-1]=1;');const errs=[];
for(let f=1;f<=100;f++){try{run(`go(${f},'practice');tick(3.4);for(const id in C){C[id].hp=C[id].st.hpMax;C[id].down=false;}P.inv=99;tick(1.5);`);const ph=J('twRun&&twRun.phase');assert.ok(ph==='fight'||ph==='done','floor '+f+' phase '+ph);}catch(e){errs.push(f+': '+e.message);}}
assert.deepEqual(errs,[]);assert.deepEqual(run.c.__err.filter(e=>/tw|tower/i.test(e)),[]);
/* 100층 3단계 */
run('go(100,"practice");tick(3.3);P.inv=999;const b=twRun.boss;b.hp=b.hpMax*0.6;tick(0.5);globalThis.__p=[twRun.lampPh,!!b.twShield];twRun.lampT=0;tick(0.5);globalThis.__q=[twRun.lampPh,!!b.twShield];defeatEnemy(b);tick(0.2)');
assert.deepEqual(J('__p'),[2,true]);assert.deepEqual(J('__q'),[3,false]);assert.equal(J('twRun.phase'),'done');
/* 연습 등반은 보상 없음 */
assert.equal(J('twRun.res.got.filter(t=>/심지|광닢/.test(t)&&!/★/.test(t)).length'),0);
/* 계단참 밖으로 나가면 런 끝 */
run('loadMap("tw_lobby",null)');assert.equal(J('twRun'),null);
/* 그림 칸 */
const cells=J('Object.values(TW_CELL)');assert.ok(Math.max(...cells)<24);assert.ok(fs.existsSync('assets/tower-items-v1.png'));
for(const id of J('Object.keys(ITEMS).filter(k=>ITEMS[k].type==="use"&&ITEMS[k].icon==="tw")'))assert.ok(J('!!GameArt.itemIcons.entries['+JSON.stringify(id)+']'),'icon entry '+id);
console.log('PASS: 백 층 등대 — 층 100 · 보상 '+ids.length+'종 · 런/쉼/실패/빠른 통과 · 기름 · 상점 · 저장 · 일지 공유 · 강화석 · 주문서 · 100층 시작 검사');
