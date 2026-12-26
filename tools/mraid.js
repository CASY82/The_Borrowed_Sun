/* 1탄 요람섬 레이드 보스 넷 화면: node tools/mraid.js [폴더] — 고람 고르기 · 매듭 · 장부 · 가면 · 톱니 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png')});};
    await page.goto('http://127.0.0.1:'+PORT+'/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();newGame();const S=__bs.S;S.state='play';S.talk=null;chs('p3c12').done=true;S.lv=130;S.cur=S.cur||'seon';});await sleep(300);
    await page.evaluate(()=>{loadMap('raid_cradle','town');P.x=12*TS;npcTalk('goram');const T=__bs.S.talk;T.i=T.lines.length-1;T.ch=999;});await sleep(500);await shot('r1-goram-pick');
    for(const [k,i] of [['knot',2],['ledger',3],['mask',4],['gear',5]]){
      await page.evaluate(k=>{const S=__bs.S;S.talk=null;S.state='play';raidState().pick=k;raidState().pickWeek=raidWeek();loadMap('raid_cradle','town');for(let i=0;i<3;i++)useThing({k:'raidSeal',i,x:0,y:0});loadMap('raid_circuit','raid_cradle');S.fade=0;S.fadeTo=null;P.x=22*TS;},k);
      await sleep(900);
      await page.evaluate(k=>{const S=__bs.S,e=raidRun.boss;e.hp=e.hpMax*.5;P.inv=99;if(k==='ledger'){raidFx.next=0;raidFx.next2=0;}if(k==='mask'){raidFx.next=0;}if(k==='gear'){raidFx.next=0;}if(k==='knot'){raidRun.lastWarn=-99;raidFx.next2=0;}},k);
      await sleep(k==='mask'?2600:700);assert.equal(await page.evaluate(()=>raidRun.boss&&raidRun.boss.rb),k);await shot('r'+i+'-'+k);}
    console.log('errors:',errs.length?errs.slice(0,5):0);assert.equal(errs.length,0);console.log('mraid OK');
  }finally{await browser.close();srv.kill();}})();
