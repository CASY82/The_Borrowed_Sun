/* 2탄 · 동료 기술 연출 · 스킬 트리 화면: node tools/mskills.js [스크린숏 폴더] — 페이지 오류 0 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png')});};
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await page.keyboard.press('Enter');await sleep(600);
    const setup=(party,extra)=>page.evaluate(([party,extra])=>{const S=__bs.S;let n=0;while(n++<300){if(S.state==='talk'&&S.talk){endTalk();continue;}if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}break;}
      for(const id of G2_CH){const st=chs(id);st.done=true;for(const b of g2ChDef(id).beats)st.b[b.id]=1;}g2Join('tesa',{cap:3});g2Join('ina');g2Join('goram');S.lv=30;calc(C.seon);C.seon.hp=C.seon.st.hpMax;C.seon.L=Lmx(C.seon);
      S.g2.party=party;loadMap('g2f_dock',null);const P=__bs.P;P.x=50*16;P.y=23*16-P.h;P.inv=999;for(const e of enemies)e.gone=true;
      for(const dc of [5,7,9]){const e=mkMob('g_icedrop',50+dc,22,null);enemies.push(e);}for(const m of mates){m.x=P.x-20-mates.indexOf(m)*16;m.y=P.y;m.stage=2;m.skillCd=0;}if(extra)(new Function(extra))();},[party,extra||'']);
    await setup(['miru','tesa','ina']);await sleep(600);await page.evaluate(()=>{for(const m of mates)m.hp=m.hpMax*0.4;mateSkill(mates.find(m=>m.id==='miru'),true);});await sleep(350);await shot('sk-01-miru-cover');
    await page.evaluate(()=>{const t=mates.find(m=>m.id==='tesa');t.tgt=live()[0];mateSkill(t,true);});await sleep(300);await shot('sk-02-tesa-read');
    await page.evaluate(()=>{const i=mates.find(m=>m.id==='ina');i.stage=2;i.skillCd=0;i.tgt=live()[0];mateSkill(i,true);});await sleep(250);await shot('sk-03-ina-echo');
    await page.evaluate(()=>{__bs.S.g2.lastSk=null;const i=mates.find(m=>m.id==='ina');i.stage=2;i.skillCd=0;mateSkill(i,true);});await sleep(450);await shot('sk-04-ina-volley');
    await setup(['goram','miru','ina']);await sleep(500);await page.evaluate(()=>mateSkill(mates.find(m=>m.id==='goram'),true));await sleep(600);await shot('sk-05-goram-fire');
    await setup(['miru'],"__bs.S.g2.party=['miru','haze','serafin'];g2SyncParty(['miru','haze','serafin']);for(const m of mates){m.stage=2;m.skillCd=0;}");await sleep(400);
    await page.evaluate(()=>{mateSkill(mates.find(m=>m.id==='haze'),true);const s=mates.find(m=>m.id==='serafin');s.tgt=live()[0];mateSkill(s,true);});await sleep(500);await shot('sk-06-guests');
    await setup(['miru','tesa','ina'],"__bs.S.win='g2mates';__bs.S.g2.mwTab=2;__bs.S.g2.mwSel=0;for(const e of enemies)e.gone=true;__bs.S.g2.combatT=0;g2TreePick('miru',0,0);g2TreePick('miru',2,1)");await sleep(400);await shot('sk-07-tree-miru');
    await page.evaluate(()=>{__bs.S.g2.mwSel=3;__bs.S.g2.combatT=0;g2TreePick('goram',0,1);g2TreePick('goram',1,0);g2TreePick('goram',3,1);});await sleep(300);await shot('sk-08-tree-goram');
    await page.evaluate(()=>{const S=__bs.S;S.g2.side={lens:1,exec:1};Object.assign(C.seon.sk,{give1:8,pull:3,chaing:5,twolamp:2,lend:1,share:6,lens:2,thread:4,exec:1,circle:1,noon:5,knot:4,warmhand:3,step2:2});S.win='skill';S.skPage='base';S.skTab='atk';S.skSel='lend';});await sleep(400);await shot('sk-09-dawn-tree-give');
    await page.evaluate(()=>{__bs.S.skTab='def';__bs.S.skSel='lens';});await sleep(300);await shot('sk-10-dawn-tree-knot');
    await page.evaluate(()=>{__bs.S.skTab='pas';__bs.S.skSel='carry';});await sleep(300);await shot('sk-11-dawn-tree-palm');
    assert.deepEqual(errs,[]);console.log('PASS: mate skill effects, guest skills, mate skill tree tab, dawn side skills, 0 page errors');
  }finally{await browser.close();srv.kill();}})().catch(e=>{console.error(e);process.exit(1);});
