/* 편지함 검사: node tools/test-mailbox.cjs [화면 폴더]
   1탄·2탄 모두 — 가방이 가득 찬 채 퀘스트·신화 무기 보상 → 편지함 · 상점 구매는 맡기지 않음 · 받기/모두 받기 · 저장/이어하기 · 마을 편지함 ↑ · Y 키 · 창 그림 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
const PORT=9300+Math.floor(Math.random()*400),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
if(OUT)fs.mkdirSync(OUT,{recursive:true});
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}).catch(err=>{srv.kill();throw err;});
  try{const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push([m.location().url,m.text()]);});
    // Keep the mailbox test offline. Only the optional external font CSS is stubbed.
    await page.route('https://fonts.googleapis.com/css2**',route=>route.fulfill({contentType:'text/css',body:''}));
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png'),clip:{x:130,y:110,width:1020,height:590}});};
    /* 공통 검사 (게임 안에서) */
    const check=()=>page.evaluate(()=>{const S=__bs.S,out={};S.talk=null;S.state='play';S.win=null;S.inv.mail=[];
      /* 장비 칸을 가짜 장비로 가득 채운다 */
      const fill=()=>{S.inv.equip=[];for(let i=0;i<240;i++){const id='__mt'+i;ITEMS[id]=ITEMS[id]||{name:'시험 장비',type:'equip',slot:'ring',price:1,reqLv:1};S.inv.equip.push(id);}};
      const eqId=Object.keys(ITEMS).find(k=>ITEMS[k].type==='equip'&&!/^__mt/.test(k)&&ITEMS[k].price>0&&ITEMS[k].slot);
      fill();
      /* 1) 퀘스트 보상 */
      QUESTS.__mq={id:'__mq',name:'편지함 시험',npc:'nel',lv:1,need:{type:'kill',n:0,mob:'noct'},reward:{xp:0,coin:5,items:[[eqId,1]]},start:['시험'],prog:'시험',done:['시험']};
      S.quests.__mq={st:'on',n:0};const coins0=S.coins;completeQuest('__mq');
      out.questDone=S.quests.__mq&&S.quests.__mq.st==='done';out.mailAfterQuest=S.inv.mail.length;out.mailItem=S.inv.mail[0]&&S.inv.mail[0].id===eqId;out.mailFrom=S.inv.mail[0]&&S.inv.mail[0].from;
      /* 2) 상점 구매는 맡기지 않는다: 값도 받지 않는다 */
      S.coins=1e7;const c1=S.coins;buy(eqId);out.buyNoCharge=S.coins===c1;out.buyNoMail=S.inv.mail.length===1;
      /* 3) 받기: 가방이 가득이면 남아 있다 → 칸을 비우면 받는다 */
      out.takeFull=mailTake(0)===false&&S.inv.mail.length===1;
      S.inv.equip.splice(0,5);const n0=S.inv.equip.length;out.take=mailTake(0)===true&&S.inv.mail.length===0&&S.inv.equip.length===n0+1;
      /* 4) 소비·기타 묶음 · 모두 받기 */
      mailPut('hp1',3,'시험');mailPut('hp1',2,'시험');out.stack=S.inv.mail.length===1&&S.inv.mail[0].n===5;const hp0=S.inv.use.hp1||0;mailTakeAll();out.takeAll=S.inv.mail.length===0&&(S.inv.use.hp1||0)===hp0+5;
      /* 5) 저장 → 이어하기에 남는다 */
      fill();addItem(eqId,1);out.mailBeforeSave=S.inv.mail.length;S.inv.equip=[];save();continueGame();out.mailAfterLoad=__bs.S.inv.mail.length;
      /* 6) 창 · 키 · HUD */
      const S2=__bs.S;S2.talk=null;S2.state='play';S2.win=null;pressed.winMail=true;step(1/60);pressed.winMail=false;out.keyOpens=S2.win==='mail';renderHUD();S2.win=null;renderHUD();
      out.keyName=keyOf('winMail');
      return out;});
    const town=(map,c)=>page.evaluate(([map,c])=>{const S=__bs.S;S.talk=null;S.state='play';S.win=null;if(S.g2)S.g2.combatT=0;loadMap(map,null);for(const e of enemies)e.gone=true;
      const b=mailSpotFor(M);if(!b)return {spot:null};P.x=b.c*TS+8-P.w/2-c;P.y=(b.r+1)*TS-P.h;P.vx=P.vy=0;return {spot:b};},[map,c]);
    const useNear=()=>page.evaluate(()=>{const b=mailSpotFor(M);P.x=b.c*TS+8-P.w/2;const it=nearThings();const k=it&&it.k;if(k==='mailbox')useThing(it);return {k,win:__bs.S.win};});

    /* ---------- 1탄 ---------- */
    await page.goto('http://127.0.0.1:'+PORT+'/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();newGame();const S=__bs.S;S.state='play';S.talk=null;chs('p3c12').done=true;S.lv=60;});
    const r1=await check();console.log('1탄',r1);
    for(const k of ['questDone','mailItem','buyNoCharge','buyNoMail','takeFull','take','stack','takeAll','keyOpens'])assert.ok(r1[k],'1탄 '+k);
    assert.equal(r1.mailAfterQuest,1);assert.match(r1.mailFrom,/편지함 시험/);assert.equal(r1.mailAfterLoad,r1.mailBeforeSave);assert.equal(r1.keyName,'Y');
    /* 신화 무기(스토리 클리어 보상)도 가득이면 편지함 */
    const clr=await page.evaluate(()=>{const S=__bs.S;if(typeof CLR_TITLE==='undefined')return 'skip';S.inv.mail=[];S.inv.equip=[];for(let i=0;i<240;i++)S.inv.equip.push('__mt'+i);
      const L=Object.keys(ITEMS).filter(k=>/^clr_/.test(k));for(const id of L)addItem(id,1);return S.inv.mail.map(m=>m.id).join(',');});
    if(clr!=='skip')assert.match(clr,/clr_hook/);
    await page.evaluate(()=>{__bs.S.inv.equip=[];__bs.S.inv.mail=[];mailPut('hp2',4,'퀘스트 「등불지기의 부탁」 보상');const eq=Object.keys(ITEMS).filter(k=>ITEMS[k].type==='equip'&&ITEMS[k].legend).slice(0,2);for(const id of eq)mailPut(id,1,'「첫 장의 이름」 장 보상');mailPut('whet',2,'가방이 가득 차 맡겨 둔 물건');});
    const t1=await town('town',26);assert.ok(t1.spot,'1탄 루센 마을 편지함 자리');await sleep(700);await shot('mail1-town');
    const u1=await useNear();assert.equal(u1.k,'mailbox');assert.equal(u1.win,'mail');await sleep(300);await shot('mail2-window-sun1');
    await page.evaluate(()=>{__bs.S.win=null;});await sleep(300);await shot('mail3-hud-badge');
    const spots=await page.evaluate(()=>Object.values(MAPS).filter(m=>m.waypoint).map(m=>{const save=M;loadMap(m.id,null);const b=mailSpotFor(M);return b?null:m.id;}).filter(Boolean));
    assert.deepEqual(spots,[],'마을마다 편지함 자리');
    /* ---------- 2탄 ---------- */
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(300);await page.keyboard.press('Enter');await sleep(900);
    await page.evaluate(()=>{const S=__bs.S;S.bossActive=false;for(const e of enemies)e.gone=true;S.lv=20;});
    const r2=await check();console.log('2탄',r2);
    for(const k of ['questDone','mailItem','buyNoCharge','buyNoMail','takeFull','take','stack','takeAll','keyOpens'])assert.ok(r2[k],'2탄 '+k);
    assert.equal(r2.mailAfterLoad,r2.mailBeforeSave,'2탄 저장/이어하기');
    await page.evaluate(()=>{const S=__bs.S;S.inv.equip=[];S.inv.mail=[];mailPut('hp1',6,'퀘스트 「넬의 갯바위」 보상');const eq=Object.keys(ITEMS).filter(k=>/^g2_d/.test(k)).slice(0,2);for(const id of eq)mailPut(id,1,'사냥터 주인이 남긴 물건');});
    const t2=await town('g1c2rocks',26);assert.ok(t2.spot,'2탄 루센 갯바위 편지함 자리');await sleep(700);await shot('mail4-town-sun2');
    const u2=await useNear();assert.equal(u2.k,'mailbox');assert.equal(u2.win,'mail');await sleep(300);await shot('mail5-window-sun2');
    console.log('errors:',errs.length?errs.slice(0,5):0);assert.equal(errs.length,0);console.log('PASS: 편지함 1탄·2탄 (보상 보관·구매 제외·받기·저장·마을 편지함·Y 키)');
  }finally{await browser.close();srv.kill();}})().catch(e=>{console.error(e);process.exit(1);});
