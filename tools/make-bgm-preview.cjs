// 배경음 미리 듣기 페이지: work/bgm-preview.html (엔진·곡·음량 파일을 그대로 넣고, 곡마다 쓰이는 맵 목록을 붙인다)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const R=f=>path.resolve(__dirname,'..',f);
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const data={};
 for(const [f,tag] of [['index.html','1탄'],['geonnen/index.html','2탄']]){const p=await b.newPage();await p.goto('file://'+R(f));await p.waitForTimeout(1200);
  const r=await p.evaluate(()=>{const o={};for(const m of Object.values(MAPS)){const id=BGM.songForMap(m);(o[id]=o[id]||[]).push(m.name);}return o;});
  for(const [id,names] of Object.entries(r))for(const n of names){const d=data[id]=data[id]||{};(d[tag]=d[tag]||new Set()).add(n);}await p.close();}
 await b.close();const maps={};for(const [id,d] of Object.entries(data)){maps[id]={};for(const [t,s] of Object.entries(d))maps[id][t]=[...s];}
 const js=['p9zzzzzb_bgm.js','p9zzzzzc_bgm_songs.js','p9zzzzzd_bgm_gain.js','q30_g2_bgm.js'].map(f=>fs.readFileSync(R('src/'+f),'utf8')).join('\n');
 const html=fs.readFileSync(R('tools/bgm-preview.tpl.html'),'utf8').replace('/*ENGINE*/',()=>js.replace(/<\/script/g,'<\\/script')).replace('/*MAPS*/',()=>'const MAPUSE='+JSON.stringify(maps)+';');
 fs.mkdirSync(R('work'),{recursive:true});fs.writeFileSync(R('work/bgm-preview.html'),html);console.log('work/bgm-preview.html',html.length);})();
