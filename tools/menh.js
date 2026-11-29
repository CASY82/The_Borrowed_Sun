// 빛 새김: 단계별 1만 회 → 확률표 ±1%, 파괴 0, +10 안전선, 빛 모음, 보증서, 비용 차감, 세이브 왕복, 예전 문자열 장비
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{newGame();loadMap('town',null);const bad=[];toast=()=>{};
 ITEMS.tst={name:'시험 갈고리',type:'equip',slot:'weapon',who:'any',reqLv:100,stats:{atk:100},price:1000};
 for(let n=0;n<15;n++){const cnt={s:0,k:0,d:0};for(let i=0;i<10000;i++){S.coins=1e12;S.inv.etc={whet:99,shard:99};S.inv.equip=[{id:'tst',en:n,fc:0}];S.enOpt={};enhanceTry({bag:0});const e=S.inv.equip[0];const m=ien(e);
   if(!e)bad.push('파괴 '+n);if(m===n+1)cnt.s++;else if(m===n)cnt.k++;else if(m===n-1)cnt.d++;else bad.push('이상 '+n+'→'+m);}
   const P0=EN_P[n],exp=n===10?[P0[0],P0[1]+P0[2],0]:P0;[cnt.s,cnt.k,cnt.d].forEach((v,j)=>{if(Math.abs(v/100-exp[j])>1.2)bad.push('확률 +'+n+' '+j+' '+v/100+' vs '+exp[j]);});}
 S.inv.equip=[{id:'tst',en:8,fc:2}];S.inv.etc={whet:99};S.coins=1e9;enhanceTry({bag:0});if(ien(S.inv.equip[0])!==9)bad.push('빛 모음');
 let drops=0;for(let i=0;i<3000;i++){S.inv.equip=[{id:'tst',en:9,fc:0}];S.inv.etc={whet:99,bond:9};S.enOpt={bond:true};enhanceTry({bag:0});if(ien(S.inv.equip[0])<9)drops++;}if(drops)bad.push('보증서 '+drops);
 S.inv.equip=['tst',{id:'tst',en:3,fc:0}];S.inv.etc={whet:5};S.coins=enCost({id:'tst',en:0}).coin;S.enOpt={};enhanceTry({bag:0});if(S.coins!==0||S.inv.etc.whet!==4)bad.push('비용 '+S.coins+' '+S.inv.etc.whet);
 C.seon.eq.weapon={id:'tst',en:10,fc:0};calc(C.seon);const a10=C.seon.st.max;C.seon.eq.weapon='tst';calc(C.seon);const a0=C.seon.st.max;if(!(a10>a0))bad.push('능력치');
 C.seon.eq.weapon={id:'tst',en:10,fc:0};save();C.seon.eq.weapon='hook0';continueGame();if(ien(C.seon.eq.weapon)!==10)bad.push('세이브 '+JSON.stringify(C.seon.eq.weapon));
 S.win='enhance';S.state='play';drawWin();return bad;});
console.log(r.length?r.join('\n'):'(문제 없음)');const ok=!r.length&&!errs.length;console.log(ok?'PASS':'FAIL '+errs.join(' | '));await b.close();process.exit(ok?0:1);})();
