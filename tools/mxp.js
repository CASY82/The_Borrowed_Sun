// needXP 1~250 표 · Lv1~52 예전 곡선 동일성 · 구간 SP 누적
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage();
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{let same=true;for(let l=1;l<=52;l++)if(needXP(l)!==Math.round(18*Math.pow(l,1.65)+24))same=false;
 const rows=[];let cum=0;for(let l=1;l<LV_MAX;l++){cum+=needXP(l);if([30,52,53,56,60,70,100,150,200,249].includes(l))rows.push(l+':'+needXP(l)+' cum '+cum);}
 newGame();const sp0=C.seon.spFree;gainXP(cum+10);return {same,rows,lv:S.lv,xp:S.xp,sp:C.seon.spFree-sp0,lmax:C.seon.st.Lmax,aw:C.bran.st.aw.toFixed(3)};});
console.log(r.rows.join('\n'));console.log('Lv1~52 동일:',r.same,'· 전부 받은 뒤 Lv',r.lv,'xp',r.xp,'SP',r.sp,'Lmax',r.lmax,'bran aw',r.aw);
const ok=r.same&&r.lv===250&&r.sp===2*98+151+16;console.log(ok?'PASS':'FAIL');await b.close();process.exit(ok?0:1);})();
