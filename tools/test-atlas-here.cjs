/* 지도(M) 「지금 여기」 표시: node tools/test-atlas-here.cjs
   1탄·2탄 — 마을·사냥터 점 위에는 「지금 여기」, 점이 없는 맵(이야기 길)에는 길로 이어진 가장 가까운 점에 「근처」 · 미니맵 내 위치 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9300+Math.floor(Math.random()*400),ROOT=path.resolve(__dirname,'..');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}).catch(e=>{srv.kill();throw e;});let fails=0;
  try{for(const [pg,init,cases] of [
      ['index.html','newGame()',[['town','world','지금 여기'],['hill1','world','근처'],['hb30_2','hunt','지금 여기'],['town','hunt',null]]],
      ['geonnen/index.html','g2NewGame()',[['g1c1tower','g2story','지금 여기'],['g1c1tower','g2hunt','지금 여기'],['g1c2rocks','g2hunt','지금 여기'],['g1c2rocks','g2story','지금 여기']]]]){
      const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));
      await page.route('https://fonts.googleapis.com/css2**',r=>r.fulfill({contentType:'text/css',body:''}));
      await page.goto('http://127.0.0.1:'+PORT+'/'+pg);await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(init);
      for(const [map,tab,want] of cases){const got=await page.evaluate(([map,tab])=>{const S=__bs.S;S.talk=null;S.state='play';if(S.g2)S.g2.combatT=0;loadMap(map,null);
          const calls=[];const _y=atYouMark;atYouMark=function(...a){calls.push(a[3]);return _y.apply(this,a);};S.win='atlas';S.atlasTab=tab;try{drawAtlas();}finally{atYouMark=_y;}S.win=null;return calls;},[map,tab]);
        const ok=want?got.length===1&&got[0]===want:got.length===0;console.log((ok?'✓ ':'✗ ')+pg+' '+map+' '+tab+' → '+JSON.stringify(got));if(!ok)fails++;}
      /* 미니맵: 내 위치 점(흰/노랑 + 검은 테두리)이 그려진다 */
      const mini=await page.evaluate(()=>{const S=__bs.S;S.win=null;S.state='play';const fr=[];const _f=u.fillRect;u.fillRect=function(...a){fr.push([u.fillStyle,...a]);return _f.apply(this,a);};try{drawMinimap();}finally{u.fillRect=_f;}
        return fr.some(r=>r[0]==='#000000'&&r[3]===7&&r[4]===7);});
      console.log((mini?'✓ ':'✗ ')+pg+' 미니맵 내 위치');if(!mini)fails++;
      if(errs.length){console.log('✗ 오류',errs);fails++;}await page.close();}
  }finally{await browser.close();srv.kill();}
  assert.equal(fails,0,'실패 '+fails);console.log('test-atlas-here OK');})();
