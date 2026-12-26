/* 스킬 칸 묶음 1·2: node tools/test-slot-page.cjs [스크린샷 폴더]
   실제 키 입력으로 전환(1탄 W · 2탄 Tab) · 각성 전 잠김 · 스킬 사용 · 저장/불러오기 · 키 바꾸기 · 1·2탄 키 지도가 서로의 W 를 지우지 않음 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9300+Math.floor(Math.random()*400),ROOT=path.resolve(__dirname,'..'),SHOT=process.argv[2];const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}).catch(e=>{srv.kill();throw e;});
  try{const page=await browser.newPage({viewport:{width:1280,height:900},deviceScaleFactor:SHOT?2:1});const errs=[];page.on('pageerror',e=>errs.push(e.message));
    await page.route('https://fonts.googleapis.com/css2**',r=>r.fulfill({contentType:'text/css',body:''}));
    const open=async pg=>{await page.goto('http://127.0.0.1:'+PORT+'/'+pg);await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);};
    const T=c=>page.evaluate(c),play='S.talk=null;S.state="play";S.win=null;P.inv=999;';
    const tap=async k=>{await T(play);await page.keyboard.press(k,{delay:60});await sleep(120);};
    const slots=()=>T('SLOT_KEYS.map(k=>C.seon.keys[k]||null).join()+"|"+(S.slotPage?2:1)');
    await open('index.html');await T(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    for(const [pg,init,key,a] of [['index.html','newGame()','w','lamp'],['geonnen/index.html','g2NewGame()','Tab','palm']]){const g2=pg!=='index.html';
      await open(pg);await T(init);await sleep(200);
      const act=await T(`SKILLS.seon.filter(s=>s.active&&['atk','def'].includes(s.tab)&&s.id!=='${a}').map(s=>s.id).slice(0,3)`);
      await tap(key);assert.equal(await slots(),a+',,,|1',pg+' 각성 전에는 잠김');
      await T(`S.lv=60;awSt().seon[1]='done';for(const s of ${JSON.stringify(act)})C.seon.sk[s]=1;calc(C.seon);C.seon.L=Lmx(C.seon);C.seon.keys.S='${act[0]}'`);
      await tap(key);assert.equal(await slots(),',,,|2',pg+' 묶음 2로');
      await T(`bindKey('${act[1]}','A');bindKey('${act[2]}','C')`);
      await T(play);await T('C.seon.cd={};C.seon.L=Lmx(C.seon)');await page.keyboard.press('a',{delay:60});await sleep(150);assert.ok(await T(`(C.seon.cd['${act[1]}']||0)>0`),pg+' 묶음 2의 A 스킬이 나간다');
      assert.ok(!await T(`(C.seon.cd['${a}']||0)>0`),pg+' 묶음 1의 스킬은 나가지 않는다');
      if(SHOT){await sleep(400);await page.screenshot({path:SHOT+'/slot-'+(g2?2:1)+'-hud.png'});await T('S.win="skill";S.skSel="'+act[1]+'"');await sleep(250);await page.screenshot({path:SHOT+'/slot-'+(g2?2:1)+'-win.png'});}
      /* 묶음 2인 채로 저장 → 새로 열어 이어하기 */
      await T(play+'save()');await open(pg);await T('continueGame()');await sleep(200);assert.equal(await slots(),act[1]+',,,'+act[2]+'|2',pg+' 불러오기 묶음 2');
      await tap(key);assert.equal(await slots(),a+','+act[0]+',,|1',pg+' 불러온 뒤 묶음 1');
      /* 키 바꾸기 · 되돌리기 · 화면의 칸을 눌러 바꾸기 */
      await T("bindCode('slotPage','F9')");await tap('F9');assert.match(await slots(),/\|2$/);await open(pg);await T('continueGame()');assert.equal(await T("keyOf('slotPage')"),'F9');
      await T('resetKeys()');assert.equal(await T("keyOf('slotPage')"),g2?'Tab':'W');
      await T(play);await sleep(300);const p0=await slots();const bx=await page.locator('#hud').boundingBox();await page.mouse.click(bx.x+353*bx.width/960,bx.y+513*bx.height/540);await sleep(200);assert.notEqual(await slots(),p0,pg+' 화면 칸 누르기');
      assert.equal(await page.evaluate(()=>document.querySelector('[data-k="slotPage"]').hidden),false);
      if(g2)assert.equal(await T('KEYMAP.KeyW'),'cmdOrder');}
    /* 1·2탄 키 지도 오가기: 2탄에서 바꾼 키를 1탄이 저장해도 남고, 1탄 W 도 남는다 */
    await T("bindCode('cmdFocus','F6');bindCode('slotPage','F8')");
    await open('index.html');assert.deepEqual(await T("[keyOf('slotPage'),KEYMAP.F6||null]"),['W',null]);await T("bindCode('claim','F2')");
    await open('geonnen/index.html');assert.deepEqual(await T("['cmdOrder','cmdFocus','slotPage','claim'].map(keyOf)"),['W','F6','F8','F2']);
    assert.deepEqual(errs,[]);console.log('test-slot-page OK');
  }finally{await browser.close();srv.kill();}})().catch(e=>{console.error(e);process.exit(1);});
