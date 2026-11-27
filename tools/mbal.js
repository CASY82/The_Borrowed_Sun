const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch((process.env.CHROME?{executablePath:process.env.CHROME}:{}));const p=await b.newPage();
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');await p.waitForTimeout(500);
const r=await p.evaluate(()=>{const out=[];const nx=[];for(let l=1;l<=80;l+=5)nx.push(l+':'+needXP(l));out.push('needXP '+nx.join(' '));
 let cum=0;let BASE=0;for(let l=1;l<22;l++)BASE+=needXP(l);for(const c of CHAPTERS){const ms={};for(const m of c.maps){const M=MAPS[m.id];if(!M)continue;for(const s of (M.spawns||[])){const id=Array.isArray(s)?s[2]:(s.mob||s.id||s.k);const d=MOBS[id];ms[id]=d?d.lv+'/'+d.xp+'/'+d.hp:JSON.stringify(s).slice(0,40);}}
 cum+=(c.finish&&c.finish.xp)||0;let L=1,a=0;while(a+needXP(L)<=cum+BASE){a+=needXP(L);L++;}c._L=L;out.push('L'+c._L+' '+c.id+' fxp='+((c.finish&&c.finish.xp)||0)+' cum='+cum+' boss='+c.beats.filter(x=>x.boss).map(x=>{const d=MOBS[x.boss.mob];return d?x.boss.mob+':'+d.lv+'/'+d.hp:x.boss.mob}).join(',')+' mobs='+JSON.stringify(ms));}
 for(const c of CHAPTERS)out.push(c.id+' T'+chTarget(c));return out.join('\n');});console.log(r);await b.close();})();
