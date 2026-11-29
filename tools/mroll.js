// 장비 가변 능력치: 굴림 범위 ±15% · 추가 능력치 확률 · 상점 구매는 고정 · 강화가 굴림을 지킴 · 장착 능력치 반영 · 저장 왕복 · 툴팁
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const bad=[];toast=()=>{};newGame();S.state='play';const id='hookt20',base=ITEMS[id].stats;let q=[0,0,0],mn=1e9,mx=0;
 for(let i=0;i<5000;i++){const o=rollEquip(id,0);q[o.q||0]++;mn=Math.min(mn,o.r.atk);mx=Math.max(mx,o.r.atk);}
 if(mn<Math.floor(base.atk*0.85)||mx>Math.ceil(base.atk*1.15))bad.push('범위 '+mn+'~'+mx+' / '+base.atk);if(Math.abs(q[1]/5000-0.22)>0.03||Math.abs(q[2]/5000-0.05)>0.02)bad.push('희귀도 '+q);
 S.inv.equip=[];S.coins=1e9;buy('hookt10');if(typeof S.inv.equip[0]!=='string')bad.push('상점 구매가 굴려짐');
 S.inv.equip=[];S._rq=2;addItem(id,1);const o=S.inv.equip[0];if(typeof o!=='object'||!o.r)bad.push('드롭 굴림 없음');
 o.ax={str:9};o.q=1;S.inv.etc={whet:99};S.enOpt={};for(let i=0;i<5;i++)enhanceTry({bag:0});const e2=S.inv.equip[0];if(!e2.r||!e2.ax||e2.ax.str!==9)bad.push('강화가 굴림을 잃음 '+JSON.stringify(e2));
 C.seon.eq.weapon=e2;calc(C.seon);const s1=C.seon.st.str;C.seon.eq.weapon=id;calc(C.seon);if(s1-C.seon.st.str!==9)bad.push('추가 능력치 반영 '+(s1-C.seon.st.str));
 C.seon.eq.weapon=e2;save();C.seon.eq.weapon=null;continueGame();const w=C.seon.eq.weapon;if(!w||!w.ax||w.r.atk!==e2.r.atk)bad.push('저장 왕복');
 const tip=itemTip(e2).join(' / ');if(!/STR \+\d+ ✦/.test(tip)||!/^빛 머금은 /.test(tip))bad.push('툴팁 '+tip);
 S.inv.equip=[{id,r:{atk:1},q:2,ax:{luk:3,hp:5}}];const c0=S.coins;sellEquip(0);if(S.coins-c0<=Math.round((ITEMS[id].price||100)*0.25))bad.push('판매가');
 return {bad,tip};});
console.log(r.tip);console.log(r.bad.length?r.bad.join('\n'):'(문제 없음)');const ok=!r.bad.length&&!errs.length;console.log(ok?'PASS':'FAIL '+[...new Set(errs)].join(' | '));await b.close();process.exit(ok?0:1);})();
