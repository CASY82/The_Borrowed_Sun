// 서술 조각(주어·서술어 없는 문장) 원문 줄 뽑기: node tools/mfrag.js <html> <chId...>
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME});const p=await b.newPage();await p.goto('file://'+process.argv[2]);await p.waitForTimeout(600);
const ids=process.argv.slice(3);
const r=await p.evaluate((ids)=>{const out=[];const isFrag=t=>{const ss=t.replace(/^\(|\)$/g,'').split(/(?<=[.!?…])\s+/).filter(Boolean);return ss.some(s=>!/(다|요|까|지|네|라|자|게|어|아|야|해|군|나|걸|데)[.!?…」"')]*$/.test(s));};
 for(const id of ids){const ch=CHAPTERS.find(c=>c.id===id);if(!ch)continue;out.push('# '+id);
  for(const bt of ch.beats){let prev='';for(const nm of ['scene','after'])for(const e of bt[nm]||[]){const L=Array.isArray(e[2])?e[2]:[e[2]];for(const l of L){const narr=e[0]===''||/^\(/.test(l);if(narr&&isFrag(l)){out.push('@'+bt.id+' ['+e[1]+'] prev: '+prev.slice(0,70));out.push('  '+l);}prev=(e[1]||'')+': '+l;}}}}
 return out.join('\n');},ids);console.log(r);await b.close();})();
