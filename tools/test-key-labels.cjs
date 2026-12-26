/* 바꾼 단축키가 화면의 모든 키 안내에 반영되는지: node tools/test-key-labels.cjs [스크린샷 폴더]
   1탄·2탄 — 문 이름표·HUD·창 제목·대사·안내 띠·위쪽 버튼·조작법, 조사(로/으로 · 을/를), 빈 키, 처음 설정으로 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
const PORT=9300+Math.floor(Math.random()*400),ROOT=path.resolve(__dirname,'..'),SHOT=process.argv[2];const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* 소스에 키 글자를 다시 직접 쓰지 않았는지 */
{const bad=[];for(const f of fs.readdirSync(ROOT+'/src')){if(!f.endsWith('.js')||f==='p1b_key_text.js')continue;
  fs.readFileSync(ROOT+'/src/'+f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'').split('\n').forEach((l,i)=>{const m=l.match(/(?<![A-Za-z0-9_])[A-Z] (길게|스킬 창|퀘스트'|청구|갚기|키로)|[↑] ?(를|로|말 걸기)|앞에서 [↑F]/);if(m)bad.push(f+':'+(i+1)+' '+m[0]);});}
 assert.deepEqual(bad,[],'키 글자를 직접 쓴 곳 → KT.동작 으로');}
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}).catch(e=>{srv.kill();throw e;});
  try{for(const [pg,init,g2] of [['index.html','newGame()',0],['geonnen/index.html','g2NewGame()',1]]){
    const page=await browser.newPage({viewport:{width:1280,height:900},deviceScaleFactor:SHOT?2:1});const errs=[];page.on('pageerror',e=>errs.push(e.message));
    /* 원래 fillText 에 실제로 닿는 글을 모은다 */
    await page.addInitScript(()=>{window.__txt=new Set();const f=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t,...a){window.__txt.add(String(t));return f.call(this,t,...a);};});
    await page.route('https://fonts.googleapis.com/css2**',r=>r.fulfill({contentType:'text/css',body:''}));
    await page.goto('http://127.0.0.1:'+PORT+'/'+pg);await page.waitForFunction(()=>window.__bs&&window.GameArt);
    const grab=async(code)=>{await page.evaluate(()=>window.__txt.clear());if(code)await page.evaluate(code);await sleep(200);const L=await page.evaluate(()=>[...window.__txt]);
      assert.ok(!L.some(t=>/[\uE100-\uE1FF]/.test(t)),'표식 글자가 그대로 그려졌다: '+JSON.stringify(L.filter(t=>/[\uE100-\uE1FF]/.test(t))));return L;};
    const has=(L,s)=>assert.ok(L.some(t=>t.includes(s)),pg+' 화면에 「'+s+'」 없음: '+JSON.stringify(L.slice(0,60)));
    await grab(init);const play='S.talk=null;S.state="play";S.win=null;';
    const hintCode=play+'toasts.length=0;toast("시험 "+KT.claim+"로 · "+KT.repay+"을 · "+KT.winRecall+"으로 · "+KT.winSkill+" 스킬 창",9)';
    has(await grab(hintCode),'시험 D로 · R을 · N으로 · K 스킬 창');
    /* 떠 있는 안내도 바꾸는 즉시 따라온다 · D↔R 을 맞바꿔도 서로 뒤섞이지 않는다 */
    has(await grab(()=>{const c=KEYMAP.KeyD,r=KEYMAP.KeyR;KEYMAP.KeyD=r;KEYMAP.KeyR=c;}),'시험 R로 · D를 · N으로');
    await page.evaluate(()=>{bindCode('claim','Home');bindCode('repay','F6');bindCode('up','KeyM');bindCode('winSkill','F7');bindCode('winQuest','F8');bindCode('sk1','F9');});
    has(await grab(hintCode),'시험 Home으로 · F6을 · N으로 · F7 스킬 창');
    if(SHOT){await sleep(300);await page.screenshot({path:SHOT+'/keys-'+(g2?'g2':'g1')+'-hud.png'});}
    /* 문 이름표 */
    const door=await grab(play+'{const p=visPortals()[0]||null;if(p){P.x=p.c*TS;P.y=p.r*TS;}}');if(await page.evaluate(()=>visPortals().length>0))has(door,'M ');
    has(await grab(play+'S.win="skill"'),'F9');
    if(g2){has(await grab(play+'S.win="g2mates"'),'동료 관리 (H)');await page.evaluate(()=>bindCode('g2Mates','F10'));has(await grab(play+'S.win="g2mates"'),'동료 관리 (F10)');}
    /* 위쪽 버튼 · 조작법 */
    await sleep(400);const dom=()=>page.evaluate(()=>[document.getElementById('b-skill').textContent,(document.querySelector('.guide [data-key="claim"]')||{}).textContent,(document.getElementById('b-g2mates')||{}).textContent]);
    assert.deepEqual(await dom(),['스킬 (F7)',g2?undefined:'Home',g2?'동료 (F10)':undefined]);
    /* 회상 버튼: 키를 바꾸면 글자도 바뀌고, 이야기를 끝내기 전엔 안내만, 끝낸 뒤엔 열고 닫는다 */
    const rc=()=>page.evaluate(()=>document.getElementById('b-recall').textContent);assert.equal(await rc(),'회상 (N)');
    await page.evaluate(()=>bindCode('winRecall','F2'));await sleep(400);assert.equal(await rc(),'회상 (F2)');
    const clickRc=()=>page.evaluate(()=>{document.getElementById('b-recall').click();return S.state;});
    await page.evaluate(play);assert.equal(await clickRc(),'play');has(await grab(),'회상은 이야기를 끝까지 본 뒤에 열립니다');
    await page.evaluate(()=>{S.gameClear=true;chs(CHAPTERS[0].id).done=true;});assert.equal(await clickRc(),'recall');has(await grab(),'회상 · 레나의 수첩');assert.equal(await clickRc(),'play');
    /* 비운 키 · 처음 설정으로 */
    await page.evaluate(()=>bindCode('winInv','F6'));has(await grab(hintCode),'시험 Home으로 · 미지정을');
    await page.evaluate(()=>resetKeys());has(await grab(hintCode),'시험 D로 · R을 · N으로 · K 스킬 창');await sleep(400);assert.equal((await dom())[0],'스킬 (K)');
    assert.deepEqual(errs,[]);console.log('✓ '+pg);await page.close();}
  }finally{await browser.close();srv.kill();}
  console.log('test-key-labels OK');})().catch(e=>{console.error(e);process.exit(1);});
