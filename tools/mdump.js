// 장별 대사 덤프: work/audit/dialogue.txt (박자 순서·트리거·화자 id·이름·대사)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage();await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
const out=await p.evaluate(()=>{const L=[];const fl=x=>Array.isArray(x)?x.join(' / '):String(x);
 for(const c of CHAPTERS){L.push('\n##### '+c.id+' | '+c.num+' | '+c.title+' | prev '+c.prev+' | home '+c.home);
  for(const b of c.beats){const w=b.when||{};const trig=[w.map,w.at?('at c'+w.at.c+' 「'+(w.at.label||'')+'」'):'',w.talk?('talk '+w.talk):'',w.x?('x'+w.x):'',w.y!=null?('y≤'+w.y):''].filter(Boolean).join(' ');
   L.push('--- beat '+b.id+' ['+trig+']'+(b.boss?' BOSS '+b.boss.mob:'')+(b.go?' → '+b.go.map:'')+(b.finish?' FINISH':''));
   for(const s of (b.scene||[]))L.push('  '+s[0]+'|'+s[1]+': '+fl(s[2]));
   for(const s of (b.after||[]))L.push('  (after) '+s[0]+'|'+s[1]+': '+fl(s[2]));
   if(b.hint)L.push('  [hint] '+b.hint);}
  if(c.finish)L.push('  [finish] '+(c.finish.sub||'')+' | '+(c.finish.info||''));}
 return L.join('\n');});
fs.writeFileSync(path.resolve(__dirname,'../work/audit/dialogue.txt'),out);console.log(out.split('\n').length+' lines');await b.close();})();
