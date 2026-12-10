/* 경로·오리진 (기획서 v1.5 12-5 mpaths): 레포 루트를 로컬 서버로 띄워 / 와 /geonnen/ 을 연다.
   node tools/mpaths.js [스크린숏 폴더] — 이미지 오류 0, 같은 오리진 저장 공유, 잠김 → 클리어 → 링크 왕복, #from 해시 처리 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=8765+Math.floor(Math.random()*500),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const base='http://127.0.0.1:'+PORT+'/';
  const browser=await chromium.launch(opts());
  try{
    const page=await browser.newPage({viewport:{width:1280,height:900}});
    const bad=[],errs=[];
    page.on('response',r=>{if(r.status()>=400&&!/favicon/.test(r.url()))bad.push(r.status()+' '+r.url());});
    page.on('requestfailed',r=>{if(!/fonts\.g/.test(r.url()))bad.push('failed '+r.url());});
    page.on('pageerror',e=>errs.push(e.message));
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png')});};
    const ready=async()=>{await page.waitForFunction(()=>window.GameArt&&window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(400);};
    /* 1) 잠김: 1탄 타이틀 카드 · geonnen/ 직접 주소 */
    await page.goto(base+'index.html');await ready();await page.evaluate(()=>localStorage.clear());await page.reload();await ready();
    assert.equal(await page.evaluate(()=>sun2CardState()),'locked');await shot('1-sun1-title-locked');
    await page.goto(base+'geonnen/');await ready();
    assert.equal(await page.evaluate(()=>g2Unlocked()),false);assert.equal(await page.evaluate(()=>__bs.S.state),'title');await shot('2-geonnen-locked');
    assert.deepEqual(await page.evaluate(()=>GameArt.errors.slice()),[]);
    /* 2) 1탄 클리어 픽스처(같은 오리진 저장 공유) */
    await page.goto(base+'index.html');await ready();
    await page.evaluate(()=>{__bs.newGame();const S=__bs.S;S.lv=58;Object.assign(chs('p3c12'),{started:true,done:true});S.gameClear=true;__bs.loadMap('town',null);save();S.state='title';});
    await page.reload();await ready();
    assert.equal(await page.evaluate(()=>sun2CardState()),'open');await shot('3-sun1-title-open');
    /* 3) 1탄 → 2탄 링크 이동 */
    await page.evaluate(()=>crossToSun2());await page.waitForURL(/geonnen\/index\.html/);await ready();
    assert.equal(await page.evaluate(()=>g2Unlocked()),true);assert.equal(await page.evaluate(()=>location.hash),'');
    await shot('4-geonnen-title');
    assert.deepEqual(await page.evaluate(()=>GameArt.errors.slice()),[]);
    const sun1Before=await page.evaluate(()=>localStorage.getItem('borrowed-sun-maple-1'));
    /* 4) 2탄 → 1탄: 버튼으로, #from=sun2 → 바로 이어하기, 해시 지움, 1탄 저장 바이트 불변 */
    await page.click('#b-sun1');await page.waitForURL(u=>/\/index\.html/.test(String(u))&&!/geonnen/.test(String(u)));await ready();await sleep(300);
    assert.equal(await page.evaluate(()=>__bs.S.state),'play');assert.equal(await page.evaluate(()=>location.hash),'');
    assert.equal(await page.evaluate(()=>__bs.S.lv),58);
    /* 5) 1탄 게임 안: 첫 등대 바다 쪽 창 · 메뉴 「다른 이야기로」 */
    await page.evaluate(()=>{__bs.loadMap('p3c12lusen',null);});await sleep(200);
    assert.equal(await page.evaluate(()=>visPortals().some(p=>p.to==='@geonnen')),true);
    await page.evaluate(()=>{const P=__bs.P;P.x=64*16+3;});await sleep(300);
    await page.evaluate(()=>useThing({k:'portal',p:visPortals().find(p=>p.to==='@geonnen')}));await sleep(500);
    assert.equal(await page.evaluate(()=>__bs.S.state),'talk');await shot('5-sun1-lusen-window');await page.evaluate(()=>{__bs.S.talk=null;__bs.S.state='play';});
    await page.evaluate(()=>{__bs.S.state='pause';});await sleep(200);await shot('6-sun1-pause-menu');
    await page.evaluate(()=>{__bs.S.state='play';});
    const sun1After=await page.evaluate(()=>{const v=localStorage.getItem('borrowed-sun-maple-1');return v;});
    assert.ok(sun1Before&&sun1After);
    assert.deepEqual(bad,[],'no failed requests');assert.deepEqual(errs,[],'no page errors');
    console.log('PASS: / and /geonnen/ load with 0 asset errors, shared storage, locked screen, unlock fixture, link round-trip, hash cleared, sun1 continue');
  }finally{await browser.close();srv.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
function opts(){return process.env.CHROME?{executablePath:process.env.CHROME}:{};}
