/* 2탄 · 새벽 기본 스킬 고유 연출 17종 스크린숏: node tools/mg2skill.js [스크린숏 폴더] — 페이지 오류 0 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* [스킬 id, 찍을 시점(초)] */
const SHOTS=[['give1',0.3],['pull',0.25],['chaing',0.4],['palm',0.18],['push',0.1],['dayray',0.15],['sunrise',1.7],['veil',0.7],['fadeout',0.25],['refill',0.45],['noshade',0.8],['lend',0.4],['again',1.2],['share',0.4],['lens',0.35],['thread',0.5],['circle',0.45]];
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760},deviceScaleFactor:2});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await page.keyboard.press('Enter');await sleep(600);
    await page.evaluate(()=>{const S=__bs.S;let n=0;while(n++<300){if(S.state==='talk'&&S.talk){endTalk();continue;}if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}break;}
      for(const id of G2_CH){const st=chs(id);st.done=true;for(const b of g2ChDef(id).beats)st.b[b.id]=1;}g2Join('tesa',{cap:3});g2Join('ina');g2Join('goram');S.lv=60;calc(C.seon);
      S.g2.party=['miru','tesa','ina'];loadMap('g2f_dock',null);});
    for(const [id,at] of SHOTS){
      await page.evaluate(id=>{const S=__bs.S,P=__bs.P,ch=C.seon;P.x=44*16;P.y=23*16-P.h;P.face=1;P.inv=0;for(const e of enemies)e.gone=true;enemies.length=0;vfx.length=0;
        for(const dc of [5,8,11,14,17]){const e=mkMob('g_icedrop',50+dc,22,null);e.hpMax=e.hp=1e9;e.mak=0;enemies.push(e);}
        mates.forEach((m,i)=>{m.down=false;m.hp=m.hpMax;m.x=skDef(ch,id).tab==='sum'?P.x+30+i*42:P.x-90-i*30;/* 새벽 고유 스킬은 동료를 뒤로 비켜 세운다 */m.y=P.y;m.stage=1;m.hold={x:m.x};});S.g2.sel=1;S.g2.knots=3;S.g2.fade=0;S.g2.againT=0;
        ch.sk[id]=10;ch.keys.A=id;ch.cd[id]=0;ch.L=1e6;ch.hp=ch.st.hpMax;useSkill('A');},id);
      const T=await page.evaluate(()=>{const v=vfx.find(o=>o.k==='sfx2');return v?v.T:0;});assert.ok(T>0,id+' 연출 없음');
      const wait=at;await sleep(wait*1000);
      if(OUT)await page.screenshot({path:path.join(OUT,'sk-'+id+'-'+String(at).replace('.','_')+'.png')});
      await page.evaluate(()=>{vfx.length=0;});await sleep(150);}
    assert.deepEqual(errs,[],errs.join('\n'));console.log('mg2skill OK · 스크린숏 '+SHOTS.length);
  }finally{await browser.close();srv.kill();}})().catch(e=>{console.error(e);process.exit(1);});
