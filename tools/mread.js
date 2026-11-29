// 플레이어가 보는 순서대로 장 대사를 펼친다: node tools/mread.js <장id...>  →  work/audit/read-<id>.txt
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage();await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(1000);
for(const id of process.argv.slice(2)){const t=await p.evaluate(id=>{newGame();const out=[];const c=CHAPTERS.find(c=>c.id===id);out.push('# '+c.num+' 「'+c.title+'」');
 for(const bt of c.beats){const w=bt.when||{};out.push('\n[박자 '+bt.id+(w.at?' · '+w.at.label:w.talk?' · '+w.talk+'에게 말 걸기':'')+(bt.boss?' · 보스':'')+']');
  for(const sc of (bt.scene||[]).concat(bt.after||[])){talk(sc[0],sc[1],Array.isArray(sc[2])?sc[2]:[sc[2]],null,()=>{});let g=0;while(S.talk&&g++<100){const T=S.talk;for(const l of T.lines)out.push((T.npc===NARR?'  ':T.who+': ')+l);const a=T.after;S.talk=null;if(a)a();}}
  if(bt.hint)out.push('  → '+bt.hint);}return out.join('\n');},id);fs.writeFileSync(path.resolve(__dirname,'../work/audit/read-'+id+'.txt'),t);}
await b.close();})();
