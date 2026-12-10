/* 2탄 M1 파티 전투 화면 확인 (기획서 v1.5 12-5 mparty.js 일부): node tools/mparty.js [스크린숏 폴더]
   레포 루트를 로컬 서버로 띄우고 /geonnen/ 에서 시험 사냥터를 연다. 페이지 오류 0, 파티 HUD·건넴·보스 방 스크린숏 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9265+Math.floor(Math.random()*500),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{const page=await browser.newPage({viewport:{width:1280,height:900}});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png')});};
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(300);
    await page.evaluate(()=>g2ProtoNew());await sleep(600);assert.equal(await page.evaluate(()=>__bs.S.state),'talk');await shot('m1-1-intro');
    await page.evaluate(()=>{__bs.S.talk=null;__bs.S.state='play';__bs.P.x=36*16;});await sleep(4000);
    for(let i=0;i<3;i++){await page.keyboard.press('KeyR');await sleep(400);}await page.keyboard.press('KeyQ');await sleep(200);await page.keyboard.press('KeyR');await sleep(1500);
    assert.ok(await page.evaluate(()=>mates.some(m=>m.stage>0)),'give raised a light stage');await shot('m1-2-hunt');
    await page.keyboard.press('KeyF');await sleep(300);await shot('m1-3-focus');
    await page.evaluate(()=>{goMap('g2p_tiers');});await sleep(2500);await page.evaluate(()=>{__bs.P.x=36*16;__bs.P.y=12*16;});await sleep(5000);await shot('m1-4-tiers');
    await page.evaluate(()=>{goMap('g2p_arena');});await sleep(4500);for(let i=0;i<4;i++){await page.keyboard.press('KeyQ');await page.keyboard.press('KeyR');await sleep(450);}await sleep(2500);await shot('m1-5-arena');
    assert.ok(await page.evaluate(()=>enemies.some(e=>e.kind==='g2_heart')),'boss in arena');
    assert.ok(await page.evaluate(()=>!!localStorage.getItem('borrowed-sun-geonnen-1')),'sun2 save written');assert.equal(await page.evaluate(()=>localStorage.getItem('borrowed-sun-maple-1')),null);
    assert.deepEqual(errs,[],'no page errors');console.log('PASS: sun2 proto opens, intro, auto-hunt + give via keys, focus, tiers, arena boss, sun2 save only');
  }finally{await browser.close();srv.kill();}})().catch(e=>{console.error(e);process.exitCode=1;});
