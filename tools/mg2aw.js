/* 2탄 · 새벽 각성 나머지 액티브 연출 51종 스크린숏: node tools/mg2aw.js [스크린숏 폴더] — 페이지 오류 0 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* [스킬 id, 찍을 시점(초)] */
const AT={proj:0.16,nova:0.25,pillar:0.3,chain:0.25,summon:1.1,fan:0.15,field:1.0,rain:0.7,nearest:0.3,multi:0.35,aura:1.3,dm:0.3};
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760},deviceScaleFactor:2});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await page.keyboard.press('Enter');await sleep(600);
    await page.evaluate(()=>{const S=__bs.S;let n=0;while(n++<300){if(S.state==='talk'&&S.talk){endTalk();continue;}if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}break;}
      for(const id of G2_CH){const st=chs(id);st.done=true;for(const b of g2ChDef(id).beats)st.b[b.id]=1;}g2Join('tesa',{cap:3});g2Join('ina');g2Join('goram');S.lv=250;awSt().seon={1:'done',2:'done',3:'done'};calc(C.seon);
      S.g2.party=['miru','tesa','ina'];loadMap('g2f_dock',null);});
    await page.evaluate(()=>{__bs.P.x=44*16;__bs.P.y=23*16-__bs.P.h;});await sleep(1500);/* 화면이 자리를 따라올 때까지 */
    const SHOTS=await page.evaluate(()=>G2_AW_FX_IDS.map(id=>{const p=G2_AW_FX.plan(id);return [id,p.kind==='shape'?p.f:p.kind];}));
    for(const [id,kind] of SHOTS){if(process.argv[3]&&!id.includes(process.argv[3]))continue;const at=AT[kind];
      await page.evaluate(id=>{const S=__bs.S,P=__bs.P,ch=C.seon;P.x=44*16;P.y=23*16-P.h;P.face=1;P.inv=0;for(const e of enemies)e.gone=true;enemies.length=0;vfx.length=0;
        for(const dc of [4,7,10,13,16]){const e=mkMob('g_icedrop',44+dc,22,null);e.hpMax=e.hp=1e9;e.mak=0;e.d=Object.assign({},e.d,{spd:0});enemies.push(e);}
        mates.forEach((m,i)=>{m.down=false;m.hp=m.hpMax;m.x=/^dm/.test(id)?P.x+30+i*42:P.x-90-i*30;m.y=P.y;m.stage=1;m.hold={x:m.x};});S.g2.sel=1;S.g2.fade=0;S.g2.focus=null;
        ch.sk[id]=10;ch.keys.A=id;ch.cd[id]=0;ch.L=1e6;ch.hp=ch.st.hpMax;useSkill('A');},id);
      const T=await page.evaluate(()=>{const v=vfx.find(o=>o.k==='afx2');return v?v.T:0;});assert.ok(T>0,id+' 연출 없음');
      const wait=at;await sleep(wait*1000);
      if(OUT)await page.screenshot({path:path.join(OUT,'aw-'+String(SHOTS.findIndex(x=>x[0]===id)).padStart(2,'0')+'-'+id+'.png')});
      await page.evaluate(()=>{vfx.length=0;});await sleep(150);}
    assert.deepEqual(errs,[],errs.join('\n'));console.log('mg2aw OK · 스크린숏 '+SHOTS.length);
  }finally{await browser.close();srv.kill();}})().catch(e=>{console.error(e);process.exit(1);});
