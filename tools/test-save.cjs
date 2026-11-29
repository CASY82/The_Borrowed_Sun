// 세이브 왕복: 장 진행(S.ch)·엔딩 여부가 저장되고, 예전 형식 세이브는 현재 맵 기준으로 복구되는지
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const out={};newGame();for(const id of ['c9','c10'])chs(id).done=true;chs('c11').started=true;S.gameClear=true;save();
 S.ch={};S.gameClear=false;continueGame();out.round=[chDone('c9'),chDone('c10'),chs('c11').started,!!S.gameClear,!!C.seon.sk];
 const d=JSON.parse(localStorage.getItem(SAVE_KEY));delete d.chs;delete d.clear;d.ch={seon:d.ch.seon,bran:d.ch.bran};d.map='p2c1tower';localStorage.setItem(SAVE_KEY,JSON.stringify(d));
 continueGame();out.old=[chDone('c12'),chDone('p2c1'),S.map];
 out.exit=MAPS.p3c12lusen.portals.some(q=>q.to==='town');return out;});
console.log(JSON.stringify(r));const ok=r.round.every(Boolean)&&r.old[0]&&!r.old[1]&&r.exit&&!errs.length;console.log(ok?'PASS':'FAIL '+errs.join(' | '));await b.close();process.exit(ok?0:1);})();
