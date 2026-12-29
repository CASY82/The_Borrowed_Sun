/* 장비 랜덤 굴림: 기본 능력치 폭 · 원소 · 특수 옵션 · 세트/전설 · 강화/주문서/저장 뒤 유지 · 피해 반영 (1·2탄) */
const assert=require('node:assert/strict'),L=require('./lib-headless.cjs');
for(const g of [1,2]){const run=L(g,{storage:g===2?L.unlock():undefined}),ok=(x,m)=>assert.ok(run(x),m||x);
 run(g===2?'g2NewGame()':'newGame()');
 run("S.state='play';S.talk=null;S.lv=250;toast=()=>{};A().ap.str=A().ap.dex=600;globalThis.many=(id,n=400,ctx=0)=>Array.from({length:n},()=>rollEquip(id,ctx))");
 for(const id of ['hookt20','hatt25','coatt30','bootst22','ringt28','lg5_hook','lg6_coat','my_s3','tide_100_weapon','tide_150_coat','tide_200_ring','tide_250_weapon']){run.c.id=id;
  const r=run.J("(()=>{const it=ITEMS[id],a=many(id),k=Object.keys(it.stats).find(k=>it.stats[k]>30),v=a.map(o=>o.r[k]);return {lo:Math.min(...v)/it.stats[k],hi:Math.max(...v)/it.stats[k],kinds:new Set(a.flatMap(o=>Object.keys(o.ax||{}))).size,noAx:a.filter(o=>!o.ax).length,els:new Set(a.map(o=>Elements.option(o).el)).size,fixed:!!it.element,uniq:new Set(a.map(o=>JSON.stringify([o.r,o.ax,o.el,o.ek]))).size,max:Math.max(...a.map(o=>o.q||0))}})()");
  assert.ok(r.lo>=.87&&r.lo<.9&&r.hi>1.12&&r.hi<=1.16,id+JSON.stringify(r));assert.equal(r.noAx,0,id);assert.ok(r.kinds>=15,id+JSON.stringify(r));assert.equal(r.els,r.fixed?1:8,id);assert.ok(r.uniq>395,id);assert.ok(r.max>=3);
  ok("many(id).every(o=>Object.entries(o.ax).every(([k,v])=>{const b=affixBounds(k,ITEMS[id].reqLv);return b&&v>=b[0]&&v<=b[1]&&!Number.isNaN(v)}))",id);
  ok("many(id,60).every(o=>{const t=itemTip(o).itemCard.stats,n=t.filter(x=>x.startsWith('✦')).length;return n===o.q&&t.every(x=>!/undefined|NaN/.test(x))})",id);}
 for(const k of ['amp','skdmg','eda','bossdmg','critd','cdr','dr'])ok("['hookt20','ringt28','hatt25','coatt30','bootst22'].some(id=>many(id).some(o=>o.ax?."+k+"))");
 ok("many('hookt6',300).some(o=>!o.ax)");
 /* 강화·주문서·저장 뒤에도 그대로 */
 run("var x=many('hookt20',50).find(o=>o.q>=2),key=JSON.stringify([x.r,x.ax,x.el,x.ek]);S.inv.equip=[x];enSet({bag:0},{id:x.id,en:3,fc:0});S.inv.use.sc_atk_100=1;scrollApply({bag:0},'sc_atk_100')");
 ok("(()=>{const y=S.inv.equip[0];return y.en===3&&y.scOk===1&&JSON.stringify([y.r,y.ax,y.el,y.ek])===key})()");
 ok("(()=>{save();continueGame();const y=S.inv.equip[0];return JSON.stringify([y.r,y.ax,y.el,y.ek])===key})()",'save');
 /* 세트 완성: 굴린 비율과 옵션이 완성 능력치에 얹힌다 */
 run("S.state='play';S.lv=250;A().ap.str=A().ap.dex=600;var set=(f,ax)=>{A().eq={};for(const id of TideSets.ids.filter(i=>ITEMS[i].reqLv===100)){const s=ITEMS[id].stats,r={};for(const k in s)r[k]=k==='speed'?s[k]:Math.round(s[k]*f);A().eq[ITEMS[id].slot]={id,r,gc:1,...(ITEMS[id].slot==='weapon'?{ax}:{})};}calc(A());return {atk:A().st.atk,amp:A().st.amp||0};};var lo=set(.88),mid=set(1),hi=set(1.15,{amp:4})");
 ok("lo.atk<mid.atk&&mid.atk<hi.atk&&hi.amp===mid.amp+4&&Math.abs(mid.atk-ITEMS.hookt24.stats.atk)<2",'set '+run("JSON.stringify([lo,mid,hi,ITEMS.hookt24])"));
 ok("(()=>{const w=A().eq.weapon,t=itemTip(w).itemCard.stats.join(' ');return t.includes('✦ 전체 피해 증가 +4%')&&t.includes('공격력 +'+TideSets.effective(w,TideSets.active(w,A())).atk+' (')})()",'set tip');
 /* 원소 옵션이 실제 피해에 들어간다 */
 run("roll=()=>({v:100,crit:false});Math.random=()=>0;var mob=()=>({...mkMob('boss',4,5,null),boss:false,d:{...MOBS.boss,element:'ink',weakEl:'x',resistEl:'x',lv:1},hp:1e6,hpMax:1e6});var dmg=(ax,el)=>{A().eq={};A().eq.ring={id:'ringt20',ax,el:'fire',ek:1};calc(A());A().st.crit=0;return Elements.damage(mob(),1000,A(),el)}");
 ok("dmg({ed_fire:10},'fire')>dmg({},'fire')*1.09&&dmg({ed_fire:10},'frost')===dmg({},'frost')&&dmg({eda:10},'frost')>dmg({},'frost')*1.09&&dmg({ef_shock:60},'frost')>dmg({},'frost')");
 ok("(dmg({rs_ink:7,rsa:3}),Elements.resistance(A(),'ink')-(dmg({}),Elements.resistance(A(),'ink')))===10");
 /* 옛 세트·전설에는 옵션만 한 번 붙고 기본 능력치는 그대로 */
 run("Math.random=__rnd;S.state='play';A().eq={weapon:'hookt20'};S.inv.equip=['hookt20',{id:'tide_100_hat'},'lg5_coat'];axDoneFor=null;axBackfillOnce()");
 ok("S.inv.equip[0]==='hookt20'&&S.inv.equip[1].ax&&!S.inv.equip[1].r&&S.inv.equip[2].ax&&(()=>{const k=JSON.stringify(S.inv.equip);axDoneFor=null;axBackfillOnce();return k===JSON.stringify(S.inv.equip)})()",'backfill');
 ok("(()=>{S.inv.equip=[];S.coins=1e9;buy('hookt10');return typeof S.inv.equip[0]==='string'})()",'shop');
 assert.deepEqual(run.errs,[]);console.log((g===1?'1탄':'2탄')+' PASS random gear');}
