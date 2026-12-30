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
 /* 고유 유물: 고정 옵션·기본 능력치·원소 세기·랜덤 옵션이 굴려지고 강화·주문서 뒤에도 남는다 */
 for(const id of ['odd_100','odd_250','element_ring_frost']){run.c.id=id;
  const r=run.J("(()=>{const a=many(id),m=ITEMS[id].relic.mods,k=Object.keys(m)[0],v=a.map(o=>o.rm[k]/m[k]);return {lo:Math.min(...v),hi:Math.max(...v),ax:Math.min(...a.map(o=>o.q)),kinds:new Set(a.flatMap(o=>Object.keys(o.ax))).size,dup:a.some(o=>Object.keys(o.ax).some(k=>k in m)),el:new Set(a.map(o=>Elements.option(o).el)).size}})()");
  assert.ok(r.lo>=.78&&r.lo<.86&&r.hi>1.18&&r.hi<=1.27&&r.ax>=1&&r.kinds>=8&&!r.dup&&r.el===1,id+JSON.stringify(r));
  ok("(()=>{const o=many(id,1)[0],sl=ITEMS[id].slot,k=Object.keys(o.rm)[0];S.lv=250;A().ap.str=A().ap.dex=600;A().eq={[sl]:o};calc(A());const v=A().st[k];A().eq={[sl]:id};calc(A());return Math.abs(v-A().st[k]-(o.rm[k]-ITEMS[id].relic.mods[k]))<1e-6&&!/undefined|NaN/.test(itemTip(o).join())&&itemTip(o).itemCard.extra.some(t=>t.includes('~'))})()",id);
  run("var x=many(id,1)[0],key=JSON.stringify([x.r,x.rm,x.ax,x.ek]);S.inv.equip=[x];enSet({bag:0},{id,en:3,fc:0});S.inv.use.sc_hp_100=1;scrollApply({bag:0},'sc_hp_100')");
  ok("(()=>{const y=S.inv.equip[0];return JSON.stringify([y.r,y.rm,y.ax,y.ek])===key})()",id+' keep');}
 ok("(()=>{S.inv.equip=['odd_100'];axDoneFor=null;axBackfillOnce();const o=S.inv.equip[0];return o.ax&&!o.rm&&!o.r})()",'relic backfill');
 if(g===2){/* 동료 전용 장비 */
  for(const id of ['g2m_orb_03','g2m_hcoat_05','g2m_kp_06','g2m_tidebow_07','g2m_ex_tesa2']){run.c.id=id;
   const r=run.J("(()=>{const a=Array.from({length:400},()=>rollMgear(id));return {uniq:new Set(a.map(o=>JSON.stringify(o))).size,min:Math.min(...a.map(o=>o.q)),kinds:new Set(a.flatMap(o=>Object.keys(o.ax))).size,els:new Set(a.map(o=>Elements.option(o).el)).size,bad:a.some(o=>/undefined|NaN/.test(itemTip(o).join())||Object.entries(o.ax).some(([k,v])=>{const b=mgBounds(k,ITEMS[id].reqLv);return !(v>=b[0]&&v<=b[1])}))}})()");
   assert.ok(r.uniq>380&&r.min>=1&&r.kinds>=10&&r.els===8&&!r.bad,id+JSON.stringify(r));}
  run("S.lv=60;S.state='play';S.g2.rost=['miru','tesa','ina','goram','kkotdam'];S.g2.cap=3;S.g2.party=['ina','goram','miru'];var M0=mkMate('ina'),gear=(ax)=>{S.g2.meq.ina={mw:{id:'g2m_tidebow_05',r:{atk:20},ax,q:1,el:'fire',ek:1},mc:null,mk:null};mateCalc(M0);return g2mStats('ina')};Math.random=()=>.5;var hit=(ax,boss,basic)=>{gear(ax);M0.stage=0;G2_MATE_BASIC=!!basic;const v=mateDmg(M0,100,boss?{boss:true}:{});G2_MATE_BASIC=false;return v};var near=(a,b)=>Math.abs(a-b)<.002");
  ok("near(hit({amp:10})/hit({}),1.1)&&near(hit({bossdmg:10},1)/hit({},1),1.1)&&hit({bossdmg:10})===hit({})&&near(hit({skup:10})/hit({}),1.1)&&hit({skup:10},0,1)===hit({},0,1)&&near(hit({atk:12})/hit({}),1.32/1.2)");
  ok("gear({skcd:5,pot:9,recvHp:2,hp:7}).skcd===5&&g2MatePot(M0)===1.09");
  ok("(()=>{const f=ax=>{gear(ax);return Elements.damage({x:0,y:0,w:9,h:9,hp:1e9,hpMax:1e9,d:{element:'ink',weakEl:'x',resistEl:'x',lv:1}},10000,M0,'frost')};return f({ed_frost:10})>f({})*1.05&&f({eda:10})>f({})*1.05&&f({ed_sun:10})===f({})})()",'mate element');
  ok("(gear({rs_ink:5,rsa:2}),Elements.resistance(M0,'ink'))===(gear({}),Elements.resistance(M0,'ink'))+7");
  run("Math.random=__rnd;S.g2.meq={ina:{mw:null,mc:null,mk:null}};S.inv.mate=[];addItem('g2m_tidebow_05',2);S.coins=1e9;g2mBuy('g2m_kp_05')");
  ok("typeof S.inv.mate[0]==='object'&&S.inv.mate[2]==='g2m_kp_05'",'drop vs shop');
  ok("(()=>{const a=S.inv.mate[1];if(!g2mWear('ina',a)||S.g2.meq.ina.mw!==a||S.inv.mate.length!==2)return false;const b=S.inv.mate[0];g2mWear('ina',b);if(S.inv.mate.at(-1)!==a)return false;g2mOff('ina','mw');return S.inv.mate.at(-1)===b&&!S.g2.meq.ina.mw})()",'wear');
  ok("(()=>{g2mWear('ina',S.inv.mate.find(x=>iid(x)==='g2m_tidebow_05'));const k=JSON.stringify([S.inv.mate,S.g2.meq.ina]);save();continueGame();return JSON.stringify([S.inv.mate,S.g2.meq.ina])===k})()",'mate save');
  run("S.state='play';S.talk=null;S.win='g2mates';S.g2.mwTab=1;S.g2.mwSel=S.g2.rost.indexOf('ina');drawG2Mates()");
  ok("(()=>{S.inv.mate=['g2m_ex_tesa2','g2m_kp_03','g2m_orb_07'];axDoneFor=null;axBackfillOnce();return S.inv.mate[0].ax&&typeof S.inv.mate[1]==='string'&&S.inv.mate[2].ax&&!S.inv.mate[2].r})()",'mate backfill');}
 assert.deepEqual(run.errs,[]);console.log((g===1?'1탄':'2탄')+' PASS random gear');}
