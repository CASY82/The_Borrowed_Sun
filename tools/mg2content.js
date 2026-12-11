/* 2탄 콘텐츠 보강 화면: node tools/mg2content.js [폴더] — 준비 창 · 사냥터 입구 퀘스트 NPC · 새 사냥터 · 사냥터 주인 · 중간보스 예고 · 퀘스트 창 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png')});};
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(300);await page.keyboard.press('Enter');await sleep(900);
    const skip=()=>page.evaluate(()=>{let n=0;while(n++<300){const S=__bs.S;if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){chooseTalk(0);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}break;}});
    await skip();
    /* 1. 1부 1장 끝 → 준비 창 */
    await page.evaluate(()=>{const S=__bs.S;const st=chs('g1c1');st.done=true;st.started=true;for(const b of g2ChDef('g1c1').beats)st.b[b.id]=1;S.lv=2;S.state='play';loadMap('g1c1alley',null);g2GoChapter('g1c2');});await sleep(400);
    assert.equal(await page.evaluate(()=>__bs.S.win),'g2ready');await shot('c1-ready');
    /* 2. 사냥터 입구: 넬 + 기록원 */
    await page.evaluate(()=>{__bs.S.win=null;__bs.S.g2.combatT=0;for(const e of enemies)e.gone=true;g2FieldGo('g1c2rocks');});await sleep(500);await shot('c2-field-npcs');
    await page.evaluate(()=>{npcTalk('nel');});await sleep(300);await shot('c3-prep-talk');await skip();
    await page.evaluate(()=>{__bs.S.win='quest';});await sleep(300);await shot('c4-quest-window');await page.evaluate(()=>{__bs.S.win=null;});
    /* 3. 새 사냥터 G13 (Lv38) */
    await page.evaluate(()=>{const S=__bs.S;S.lv=38;for(const id in C)calc(C[id]);__bs.S.g2.combatT=0;for(const e of enemies)e.gone=true;g2FieldGo('g2f_seal');});await sleep(1500);await shot('c5-new-field-G13');
    /* 4. 사냥터 주인 (G06) */
    await page.evaluate(()=>{const S=__bs.S;S.lv=33;__bs.S.g2.combatT=0;for(const e of enemies)e.gone=true;g2FieldGo('g2f_port');});await sleep(1500);await page.evaluate(()=>{const S=__bs.S;S.g2.fk={g2f_port:59};S.g2.fbT={};const e=enemies.find(o=>!o.gone&&!o.temp)||mkMob("g_portdrop",20,22,null);if(!enemies.includes(e))enemies.push(e);harvest(e,true);});await sleep(1600);
    assert.ok(await page.evaluate(()=>enemies.some(e=>e.fboss&&!e.gone)));await shot('c6-field-boss');
    /* 5. 중간보스 예고 (G13 에서 기록관 바닥 고임 내려찍기) */
    await page.evaluate(()=>{const S=__bs.S;S.lv=40;__bs.S.g2.combatT=0;for(const e of enemies)e.gone=true;g2FieldGo('g2f_seal');});await sleep(1500);await page.evaluate(()=>{for(const e of enemies)e.gone=true;const c=Math.round(P.x/TS)+6;const b=mkMob('g_mb27',c,22,null);b.slT=0.6;b.slCd=5;enemies.push(b);});await sleep(250);await shot('c7-midboss-slam');
    console.log('errors:',errs.length?errs.slice(0,5):0);assert.equal(errs.length,0);console.log('mg2content OK');
  }finally{await browser.close();srv.kill();}})();
