/* 퀘스트 유형 화면: node tools/mquests.js [폴더] — 1탄 의뢰 서기·호위·방어·불 잇기·생포 + 2탄 의뢰 서기·채집·조사·제한 시간·배달 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png'),clip:{x:130,y:110,width:1020,height:590}});};
    /* id 의뢰를 받고 map으로 가서 prep(퀘스트 상태 조작)을 한 뒤 찍는다 */
    /* 화면용: 주인공이 쓰러지거나 무적 깜빡임으로 사라지지 않게 매 틱 체력을 채운다 */
    const god=()=>page.evaluate(()=>REG_TICKS.push(()=>{const c=A();if(c&&c.st)c.hp=c.st.hpMax;P.inv=0;}));
    const scene=async(name,id,map,prep)=>{await page.evaluate(([id,map,prep])=>{const S=__bs.S;S.talk=null;S.state='play';if(S.g2)S.g2.combatT=0;const q=QUESTS[id];if(q){S.lv=q.preLv;qAccept(id);}S.talk=null;S.state='play';loadMap(map,null);P.inv=0;
        const st=MAPS[map].start||{c:4,r:20};P.x=st.c*TS+3;P.y=(st.r+1)*TS-P.h;(new Function(prep))();},[id,map,prep]);await sleep(1400);await page.evaluate(()=>{for(const e of enemies){e.stun=999;e.vx=0;}P.inv=0;P.hurtT=0;__bs.S.talk=null;__bs.S.state='play';});await sleep(80);await shot(name);};
    await page.goto('http://127.0.0.1:'+PORT+'/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();newGame();const S=__bs.S;S.state='play';S.talk=null;chs('p3c12').done=true;S.lv=30;});await god();await sleep(300);
    await scene('q1-sun1-clerk',null,'town',"P.x=27*TS;P.y=18*TS-P.h;");
    await scene('q2-sun1-escort','qt_esc1','hb30_2',"const E=QT.esc;P.x=E.x+30;P.y=E.y-P.h;");
    await scene('q3-sun1-defend','qt_def1','hb40',"useThing(qtThings().find(t=>t.k==='qtDef'));P.x=QT.def.x+40;P.y=QT.def.y-P.h;");
    await scene('q4-sun1-order','qt_ord1','hb80',"const O=QT.ord;useThing(qtThings().find(t=>t.k==='qtOrd'&&t.i===O.n.seq[0]));const p=O.posts[O.n.seq[0]];P.x=p.x-30;P.y=p.y-P.h;");
    await scene('q5-sun1-capture','qt_cap1','hb60',"const e=enemies.find(e=>!e.gone);e.hp=e.hpMax*.2;e.stun=999;P.x=e.x-50;P.y=e.y+e.h-P.h;");
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(300);await page.keyboard.press('Enter');await sleep(900);
    await page.evaluate(()=>{const S=__bs.S;S.g2.fvis=S.g2.fvis||{};for(const f of G2AT_F)S.g2.fvis[f[0]]=1;S.bossActive=false;for(const e of enemies)e.gone=true;});await god();
    await scene('q6-sun2-clerk-gather','g2t_gat1','g1c2rocks',"P.x=9*TS;P.y=25*TS-P.h;");
    await scene('q7-sun2-investigate','g2t_inv1','g2f_seal',"const t=qtThings().find(t=>t.k==='qtInv');P.x=t.x-30;P.y=t.y-P.h+8;");
    await scene('q8-sun2-timed','g2t_tim1','g2f_stack',"useThing(qtThings().find(t=>t.k==='qtTim'));for(let i=0;i<5;i++){const e=mkMob(qtMobsOf('g2f_stack')[0],10,10,null);enemies.push(e);harvest(e,true);}");
    await scene('q9-sun2-fragile-escort','g2t_esc1','g2f_canal',"qAccept('g2t_fra1');const E=QT.esc;P.x=E.x+30;P.y=E.y-P.h;");
    console.log('errors:',errs.length?errs.slice(0,5):0);assert.equal(errs.length,0);console.log('mquests OK');
  }finally{await browser.close();srv.kill();}})();
