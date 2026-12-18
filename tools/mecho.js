/* 메아리 던전 화면: node tools/mecho.js [폴더] — G24 입구 · 나루와 메아리지기 · 층(기억 점) · 따라 하기 예고 · 큰 메아리 · 보스 · 교환 · 동료 장비 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png')});};
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(300);await page.keyboard.press('Enter');await sleep(900);
    const skip=()=>page.evaluate(()=>{let n=0;while(n++<300){const S=__bs.S;if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){chooseTalk(T.choices.length-1);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}break;}});
    await skip();
    const go=id=>page.evaluate(id=>{const S=__bs.S;S.state='play';S.win=null;S.g2.combatT=0;for(const e of enemies)e.gone=true;loadMap(id,M.id);const md=MAPS[id];P.x=md.start.c*TS+3;P.y=(md.start.r+1)*TS-P.h;for(const m of mates){m.x=P.x-12;m.y=P.y;}S.fade=0;S.fadeTo=null;},id);
    await page.evaluate(()=>{const S=__bs.S;chs('g3c12').done=true;S.lv=232;for(const id in C)calc(C[id]);S.g2.rost=['miru','tesa','ina','goram','kkotdam'];S.g2.cap=3;S.g2.party=['ina','goram','kkotdam'];
      S.g2.meq.ina={mw:'g2m_tidebow_07',mc:'g2m_lcoat_07',mk:'g2m_kp_07'};S.g2.meq.goram={mw:'g2m_hammer_08',mc:'g2m_hcoat_08',mk:'g2m_kp_08'};S.inv.mate=['g2m_orb_07','g2m_lensblade_08','g2m_ledger_07'];S.inv.etc.g2m_ecshard=184;S.inv.etc.g2m_ectoken=7;hurtPlayer=()=>{};C.seon.hp=C.seon.st.hpMax;});
    /* 1. G24 끝 입구 */
    await go('g2f_w24');await page.evaluate(()=>{for(const e of enemies)e.gone=true;P.x=114*TS;for(const m of mates){m.x=P.x-14;m.y=P.y;}});await sleep(900);await shot('e1-g24-entrance');
    /* 2. 나루 · 메아리지기 */
    await go('g2f_ecd0');await page.evaluate(()=>{P.x=14*TS;for(const m of mates){m.x=P.x-14;m.y=P.y;}});await sleep(700);await shot('e2-lobby');
    await page.evaluate(()=>{npcTalk(EC_KEEP);const T=__bs.S.talk;T.i=1;T.ch=T.lines[1].length;});await sleep(300);await shot('e3-keeper-talk');
    await page.evaluate(()=>{__bs.S.talk=null;__bs.S.state='play';ecEnterMenu();let n=0;while(!__bs.S.talk.choices&&n++<9){const T=__bs.S.talk;T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}});await sleep(300);await shot('e4-depth-menu');
    /* 3. 7층: 기억 점 · 엇박 · 따라 하기 예고 */
    await page.evaluate(()=>{__bs.S.talk=null;__bs.S.state='play';ecSt().depth=4;});await go('g2f_ecd7');await sleep(1200);
    await page.evaluate(()=>{const L=live().filter(e=>e.d.ecMimic);const [a,b,c]=mates;P.x=L[0].x-90;for(const m of mates){m.x=L[0].x-60+mates.indexOf(m)*12;m.y=L[0].y+L[0].h-m.h;}
      for(const e of L.slice(0,3)){e.ecLast='ina';e.ecLastT=S.time;}if(L[1]){L[1].ecOff=S.time+4;}ecOnSkill(mates.find(m=>m.id==='ina'));});await sleep(250);await shot('e5-floor-mimic');
    await sleep(700);await shot('e6-mimic-hit');
    /* 4. 5층 큰 메아리 */
    await go('g2f_ecd5');await sleep(1500);await page.evaluate(()=>{const e=enemies.find(o=>o.ecBig);P.x=e.x-120;for(const m of mates){m.x=e.x-70+mates.indexOf(m)*14;m.y=e.y+e.h-m.h;}});await sleep(1200);await shot('e7-big-echo');
    /* 5. 10층 보스 */
    await go('g2f_ecd10');await sleep(2200);await page.evaluate(()=>{const e=enemies.find(o=>o.ecBoss);e.hp=e.hpMax*0.58;P.x=e.x-130;for(const m of mates){m.x=e.x-80+mates.indexOf(m)*14;m.y=e.y+e.h-m.h;}e.ecLast='goram';e.ecLastT=S.time;});await sleep(1500);await shot('e8-boss');
    /* 6. 교환 · 동료 장비 */
    await page.evaluate(()=>{for(const e of enemies)e.gone=true;});await go('g2f_ecd0');await page.evaluate(()=>{ecShop(8);let n=0;while(!__bs.S.talk.choices&&n++<9){const T=__bs.S.talk;T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}});await sleep(300);await shot('e9-exchange');
    await page.evaluate(()=>{__bs.S.talk=null;__bs.S.state='play';__bs.S.win='g2mates';__bs.S.g2.mwTab=1;__bs.S.g2.mwSel=2;});await sleep(400);await shot('e10-mate-gear');
    console.log('errors:',errs.length?errs.slice(0,5):0);assert.equal(errs.length,0);console.log('mecho OK');
  }finally{await browser.close();srv.kill();}})();
