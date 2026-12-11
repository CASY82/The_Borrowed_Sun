/* 2탄 지도(M) 화면: node tools/mg2map.js [폴더] — 진행 단계 0~3 이야기 탭 + 사냥터 탭, 페이지 오류 0 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png')});};
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(300);await page.keyboard.press('Enter');await sleep(900);
    const skip=()=>page.evaluate(()=>{let n=0;while(n++<300){const S=__bs.S;if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){let i=T.choices.findIndex(c=>c.good);chooseTalk(i<0?T.choices.length-1:i);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}break;}});
    await skip();
    const upto=(id,map)=>page.evaluate(([id,map])=>{for(const c of G2_CH.slice(0,G2_CH.indexOf(id))){const st=chs(c);st.done=true;st.started=true;for(const b of g2ChDef(c).beats)st.b[b.id]=1;}
      for(const f of ['g1c2rocks','g2f_canal','g2f_irene','g2f_gold','g2f_dock','g2f_port','g2f_tower','g2f_dead','g2f_sky','g2f_echo'].slice(0,{g1c3:1,g2c1:5,g2c12:8,g3c9:10,g3c12:10}[id]||10)){__bs.S.g2.fvis[f]=1;}
      __bs.S.state='play';loadMap(map,null);__bs.S.lv={g1c3:6,g2c1:26,g2c12:49,g3c9:57,g3c12:60}[id];__bs.S.g2.lastCh=id;},[id,map]);
    for(const [id,map,n] of [['g1c3','g1c3hall','1'],['g2c1','g2c1deck','2'],['g2c12','g2c12ran','3'],['g3c9','g3c9void','4'],['g3c12','g3c12tower','5']]){
      await upto(id,map);await skip();await sleep(600);await skip();await sleep(300);await skip();await page.evaluate(()=>{__bs.S.atlasTab=null;});await page.keyboard.press('KeyM');await sleep(2500);
      const w=await page.evaluate(()=>__bs.S.win+'/'+__bs.S.atlasTab);assert.equal(w,'atlas/g2story');await shot('map-'+n+'-story-'+id);
      if(n==='2'||n==='5'){await page.evaluate(()=>{__bs.S.atlasTab='g2hunt';});await sleep(300);await shot('map-'+n+'-hunt-'+id);}
      await page.keyboard.press('KeyM');await sleep(200);}
    /* B = 사냥터 탭 · 클릭 이동 */
    await page.keyboard.press('KeyB');await sleep(300);assert.equal(await page.evaluate(()=>__bs.S.win+'/'+__bs.S.atlasTab),'atlas/g2hunt');
    assert.equal(await page.evaluate(()=>{__bs.S.g2.combatT=0;__bs.S.bossActive=false;return g2AtGo('g2f_port')&&M.id;}),'g2f_port');
    console.log('errors:',errs.length?errs.slice(0,5):0);assert.equal(errs.length,0);console.log('mg2map OK');
  }finally{await browser.close();srv.kill();}})();
