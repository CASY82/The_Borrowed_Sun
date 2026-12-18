// 배경음 곡별 음량 맞춤: 곡마다 오프라인으로 12초 렌더해 RMS를 재고, 같은 크기로 들리게 할 배율을 src/p9zzzzzd_bgm_gain.js 에 쓴다.
// 곡을 고치거나 더하면: bash build.sh && node tools/bgm-level.cjs && bash build.sh
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const TARGET=0.06;
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage();
 await p.goto('file://'+path.resolve(__dirname,'../geonnen/index.html'));await p.waitForTimeout(1200);
 const gains=await p.evaluate(async T=>{const out={};for(const id of Object.keys(BGM.SONGS)){let g=1;for(let pass=0;pass<2;pass++){BGM.GAIN[id]=g;const sr=16000,secs=12,oc=new OfflineAudioContext(1,sr*secs,sr);BGM.render(oc,oc.destination,id,secs-1,/boss/.test(id)?3:1);const d=(await oc.startRendering()).getChannelData(0);let s=0;for(let i=sr;i<d.length;i++)s+=d[i]*d[i];const rms=Math.sqrt(s/(d.length-sr));g=Math.max(.3,Math.min(4,g*T/Math.max(1e-4,rms)));}out[id]=+g.toFixed(2);}return out;},TARGET);
 const lines=Object.entries(gains).map(([k,v])=>k+':'+v).join(',');
 fs.writeFileSync(path.resolve(__dirname,'../src/p9zzzzzd_bgm_gain.js'),'/* 배경음 곡별 음량 배율 — tools/bgm-level.cjs 가 만든 파일(손으로 고치지 말 것). 2탄 곡 이름도 들어 있지만 1탄에선 쓰이지 않는다. */\nObject.assign(BGM.GAIN,{'+lines+'});\n');
 console.log(Object.keys(gains).length,'곡',lines.slice(0,400));await b.close();})();
