/* 백 층 등대 화면: node tools/mtower.js [폴더] — 첫 등대 입구 · 계단 고르기 · 층 HUD(기믹) · 보스층 · 결과 · 심지 교환대 · 일지 · 빛 새김 탑 강화석 · 100층 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760},deviceScaleFactor:1});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png')});};
    await page.goto('http://127.0.0.1:'+PORT+'/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();newGame();const S=__bs.S;S.state='play';S.talk=null;chs('p3c12').done=true;S.lv=180;S.tagUnlocked=true;
      for(let f=1;f<=56;f++){twSt().clr[f-1]=1;twSt().st[f-1]=f%7?3:2;twSt().bt[f-1]=60000+f*900;}twSt().wick=1240;for(let f=1;f<=56;f++)twGivePage(f);twSt().blk=[1122000,1195000,1270000,1351000,1445000];
      for(const id in C){calc(C[id]);C[id].hp=C[id].st.hpMax;}});
    await page.evaluate(()=>{loadMap('p3c12lusen','town');P.x=58*TS;P.y=8*TS;});await sleep(600);await shot('t1-entrance');
    await page.evaluate(()=>{loadMap('tw_lobby','p3c12lusen');P.x=13*TS;S.win='tower';});await sleep(500);await shot('t2-lobby');
    /* 12층 기믹 섬멸 (잉크 웅덩이) */
    await page.evaluate(()=>{S.win=null;twStart(1,'first',12);S.fade=0;S.fadeTo=null;loadMap('tw_b2',null);P.inv=999;});await sleep(3600);
    await page.evaluate(()=>{P.x=20*TS;});await sleep(1500);await shot('t3-floor12-gimmick');
    /* 46층 저주 섬멸 (감사) → 63층 기믹(일식) */
    await page.evaluate(()=>{twRun=null;twStart(6,'practice',63);S.fade=0;S.fadeTo=null;loadMap('tw_b7',null);P.inv=999;});await sleep(3400);await page.evaluate(()=>{twRun.gT=10;});await sleep(500);await shot('t4-floor63-collect');
    /* 30층 구간 보스: 종소리 */
    await page.evaluate(()=>{twRun=null;twStart(2,'practice',30);S.fade=0;S.fadeTo=null;loadMap('tw_b3',null);P.inv=999;P.x=26*TS;});await sleep(3400);
    await page.evaluate(()=>{twRun.boss.twPT=0;});await sleep(900);await shot('t5-floor30-boss');
    /* 결과 */
    await page.evaluate(()=>{twRun.t=150;defeatEnemy(twRun.boss);});await sleep(400);await shot('t6-result');
    await page.evaluate(()=>{twSt().clr[29]=0;twRun=null;twStart(2,'first',30);S.fade=0;S.fadeTo=null;loadMap('tw_b3',null);P.inv=999;});await sleep(3400);await page.evaluate(()=>{twRun.t=162;defeatEnemy(twRun.boss);});await sleep(400);await shot('t7-result-first');
    await page.evaluate(()=>{S.win=null;loadMap('tw_lobby',null);S.win='twshop';S.twTab=0;});await sleep(300);await shot('t8-shop');
    await page.evaluate(()=>{S.win='twbook';S.twBook=2;});await sleep(200);await shot('t9-journal');
    await page.evaluate(()=>{S.inv.use.tw_whet=4;S.inv.use.tw_glow=2;S.inv.use.tw_bond=1;S.inv.use.tw_sure=1;S.inv.equip=[{id:'tw_my_ring',en:17,fc:0,sl:0}];openEnhance();S.enSel=2;S.enOpt.twWhet=true;});await sleep(200);await shot('t10-enhance');
    /* 100층 */
    await page.evaluate(()=>{S.win=null;S.lv=250;for(let f=1;f<=99;f++)twSt().clr[f-1]=1;twRun=null;twStart(9,'first',100);S.fade=0;S.fadeTo=null;loadMap('tw_b10',null);P.inv=999;P.x=22*TS;});await sleep(3400);
    await page.evaluate(()=>{const b=twRun.boss;b.hp=b.hpMax*0.6;});await sleep(5500);await shot('t11-floor100-wicks');
    console.log('errors:',errs.length?errs.slice(0,5):0);assert.equal(errs.length,0);console.log('mtower OK');
  }finally{await browser.close();srv.kill();}})();
