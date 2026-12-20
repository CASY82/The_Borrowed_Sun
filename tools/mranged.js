/* 원거리·마법 몬스터 화면: node tools/mranged.js [폴더] — 1탄 8갈래(기 모으기·발사) + 2탄 4장 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const FAMS=['archer','inkmage','crossbow','drummer','reaper','lens','scribe','wisp'],REG=['field','shadow','mech','fire','town','desert','forest','ice'];
async function duel(page,fam,reg,g2,tag,shot){
  await page.evaluate(([fam,reg,g2])=>{const S=__bs.S;S.state='play';S.win=null;
    if(!MAPS.rgtest){const base=MAPS[g2?'g2f_canal':'hill1'];const m=mkMap('rgtest','시험장',60,20,base.theme);solid(m,0,0,0,19);solid(m,59,0,59,19);solid(m,1,15,58,19);plat(m,30,40,11);m.start={c:30,r:14};MAPS.rgtest=m;}
    loadMap('rgtest',null);try{if(typeof mates!=='undefined')for(const m of mates){m.x=4*TS;m.y=15*TS-m.h;}}catch(_){}
    const k=rgDef(fam,reg,60,null,g2);const e=mkMob(k,12,14,null);e.spawnFx=0;e.face=1;e.cd=0;e.hp=e.hpMax=1e9;enemies.length=0;enemies.push(e);rgShots=[];
    const d=RG_FAM[fam].rng*.62;window.__rg={e,d};P.x=e.x+e.w/2+d;P.y=15*TS-P.h;P.face=-1;P.inv=999;S.cam.x=Math.max(0,e.x-180);S.cam.y=Math.max(0,15*TS-260);},[fam,reg,g2]);
  const hold=()=>page.evaluate(()=>{const {e,d}=window.__rg;P.x=e.x+e.w/2+d;P.inv=999;e.hp=1e9;});
  for(let i=0;i<120;i++){await hold();const k=await page.evaluate(()=>{const e=window.__rg.e;return e.state==='cast'?1-e.t/e.tele0:-1;});if(k>.55)break;await sleep(16);}
  await shot(tag+'-a');
  for(let i=0;i<160;i++){await hold();const n=await page.evaluate(()=>rgShots.filter(s=>!(s.wait>0)&&s.t>(s.k==='beam'||s.k==='spark'?.03:s.k==='rune'?.1:.2)).length);if(n)break;await sleep(16);}
  await shot(tag+'-b');}
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();const errs=[];
  try{for(const g2 of [false,true]){const page=await browser.newPage({viewport:{width:1280,height:760}});page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,(g2?'g2-':'g1-')+n+'.png'),clip:{x:130,y:110,width:1020,height:590}});};
    await page.goto('http://127.0.0.1:'+PORT+(g2?'/geonnen/index.html':'/index.html'));await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(g2=>{localStorage.clear();if(g2){g2NewGame();}else newGame();const S=__bs.S;S.state='play';S.talk=null;S.lv=80;},g2);await sleep(400);
    await page.evaluate(()=>{const S=__bs.S;S.state='play';S.talk=null;});
    const list=g2?[0,2,5,7]:FAMS.map((_,i)=>i);
    for(const i of list)await duel(page,FAMS[i],REG[i],g2,(i+1)+'-'+FAMS[i],shot);await page.close();}
  }finally{await browser.close();srv.kill();}
  if(errs.length){console.error(errs.slice(0,5));process.exit(1);}console.log('mranged OK');})();
