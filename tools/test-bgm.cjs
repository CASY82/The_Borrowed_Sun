// 맵별 배경음 검사: 곡 악보 오류 · 모든 맵이 제 곡을 받는지 · 곡마다 실제로 소리가 나고 깨지지 않는지(오프라인 렌더)
const {chromium}=require('playwright');const path=require('path');const assert=require('node:assert/strict');
const rmsOk=r=>Object.keys(r.stats).length>0;
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});let fail=0;
for(const f of ['index.html','geonnen/index.html']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'..',f));await p.waitForTimeout(1200);
 const r=await p.evaluate(async()=>{const out={bad:[],fallback:[],songs:Object.keys(BGM.SONGS).length,levels:{},stats:{}};
  for(const [id,s] of Object.entries(BGM.SONGS))for(const [k,sec] of Object.entries(s.sec)){if(sec.mel.bad)out.bad.push(id+'.'+k+' 마디 '+sec.mel.bad.join(','));if(sec.mel.len&&sec.hand&&sec.mel.len!==8)out.bad.push(id+'.'+k+' 마디 수 '+sec.mel.len);}
  const used=new Set();for(const m of Object.values(MAPS)){const id=BGM.songForMap(m);used.add(id);if(/^fallback/.test(id))out.fallback.push(m.id);out.levels[BGM.levelForMap(m)]=(out.levels[BGM.levelForMap(m)]||0)+1;}
  out.used=used.size;
  const ids=location.pathname.includes('geonnen')?Object.keys(BGM.SONGS):[];for(const id of ids){const sr=16000,secs=9,oc=new OfflineAudioContext(2,sr*secs,sr);BGM.render(oc,oc.destination,id,secs-1,/boss/.test(id)?3:1);const buf=await oc.startRendering();const d=buf.getChannelData(0);let pk=0,sum=0,nan=0;for(let i=sr;i<d.length;i++){const v=d[i];if(v!==v){nan++;continue;}pk=Math.max(pk,Math.abs(v));sum+=v*v;}out.stats[id]=[+pk.toFixed(3),+Math.sqrt(sum/(d.length-sr)).toFixed(4),nan];}
  return out;});
 console.log(f,'곡',r.songs,'쓰인 곡',r.used,'층',JSON.stringify(r.levels));
 const quiet=Object.entries(r.stats).filter(([k,v])=>v[1]<0.03||v[1]>0.11),loud=Object.entries(r.stats).filter(([k,v])=>v[0]>0.98||v[2]);
 if(rmsOk(r)){const rms=Object.values(r.stats).map(v=>v[1]).sort((a,b)=>a-b);console.log(' RMS 최소/중간/최대',rms[0],rms[rms.length>>1],rms[rms.length-1]);}
 for(const [m,c] of [[errs.length?'페이지 오류 '+errs.join(' | '):'',1],[r.bad.length?'악보 마디 길이 틀림 '+r.bad.join(' / '):'',1],[r.fallback.length?'곡 없는 맵 '+r.fallback.join(','):'',1],[quiet.length?'음량 맞춤 벗어남(0.03~0.11) '+JSON.stringify(quiet):'',1],[loud.length?'깨짐 '+JSON.stringify(loud):'',1]])if(m){console.log(' FAIL',m);fail++;}
 if(process.env.STATS)console.log(JSON.stringify(r.stats));await p.close();}
await b.close();if(fail)process.exit(1);console.log('PASS: 곡 악보·맵 배정·렌더 음량');})();
