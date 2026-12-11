/* 동물·정령 몬스터 화면: node tools/mbeasts.js [폴더] — 1탄 줄 세우기(동물 18 · 정령 11) + 1탄 hb100 실제 배치 + 2탄 G16·G18·G24 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png'),clip:{x:130,y:110,width:1020,height:590}});};
    await page.goto('http://127.0.0.1:'+PORT+'/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();newGame();const S=__bs.S;S.state='play';S.talk=null;chs('p3c12').done=true;S.lv=120;});await sleep(300);
    /* 줄 세우기: 갈래마다 한 마리 */
    const fams=await page.evaluate(()=>{const seen={},list=[];for(const set of Object.values(BZ_SETS))for(const k of ['a','s'])for(const [f,n,p] of set[k])if(!seen[f]){seen[f]=1;list.push(bzDef(f,n,p,120,null));}return list;});
    const rows=[fams.filter(k=>/^bz_(fox|boar|goat|deer|frog|owl|turtle|gull|wolf)/.test(k)),fams.filter(k=>/^bz_(bear|lizard|crow|snake|rat|cat|seal|beetle|jelly)/.test(k)),fams.filter(k=>/^bz_(water|fire|wind|earth|ice|light)/.test(k)),fams.filter(k=>/^bz_(spark|shadow|salt|wood|mist)/.test(k))];
    let i=0;for(const row of rows){i++;await page.evaluate(row=>{const S=__bs.S;S.state='play';loadMap('hill1',null);for(const e of enemies)e.gone=true;enemies.length=0;P.x=20*TS;P.inv=99;
        row.forEach((k,j)=>{const e=mkMob(k,8+j*3.3,MAPS.hill1.ground?MAPS.hill1.ground-1:20,null);e.stun=999;e.spawnFx=0;e.face=-1;enemies.push(e);});},row);
      await sleep(250);await page.evaluate(()=>{for(const e of enemies){e.stun=999;e.vx=0;}});await sleep(500);await shot('b'+i+'-lineup');}
    await page.evaluate(()=>{const S=__bs.S;S.lv=105;loadMap('hb100',null);P.inv=99;const b=enemies.find(e=>e.d.bz);if(b){P.x=b.x-60;P.y=b.y-10;}});await sleep(1500);await shot('b5-sun1-hb100');
    /* 2탄 */
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(300);await page.keyboard.press('Enter');await sleep(900);
    for(const [n,id] of [[6,'g2f_w16'],[7,'g2f_w18'],[8,'g2f_w24']]){await page.evaluate(id=>{const S=__bs.S;S.talk=null;S.state='play';S.lv=190;S.g2.combatT=0;S.bossActive=false;for(const e of enemies)e.gone=true;loadMap(id,null);const st=MAPS[id].start;P.x=st.c*TS+3;P.y=(st.r+1)*TS-P.h;const b=enemies.find(e=>e.d.bz);if(b){P.x=b.x-80;P.y=b.y+b.h-P.h;}P.inv=99;},id);await sleep(1600);await page.evaluate(()=>{P.inv=99;});await shot('b'+n+'-'+id);}
    console.log('errors:',errs.length?errs.slice(0,5):0);assert.equal(errs.length,0);console.log('mbeasts OK');
  }finally{await browser.close();srv.kill();}})();
