/* 2탄 몬스터 전용 그림 줄 세우기: node tools/mg2mobs.js [폴더] */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ROWS=[['g_drop','g_inkdrop','g_icedrop','g_drop20','g_sealdrop','g_portdrop','g_dropd'],
 ['g_moth','g_inkmoth','g_icemoth','g_goldmoth','g_seamoth','g_oilmoth','g_cradlemoth'],
 ['g_store','g_inkstore','g_store26','g_sealstore','g_heart','g_towerworm','g_sealworm'],
 ['g_oldsun','g_semtl'],['g_gear','g_lensshard','g_ashsun','g_saltfire','g_fb09'],
 ['g_saltbat','g_grayhand','g_graybub','g_deckdrop','g_bound','g_stepstore']];
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(300);await page.keyboard.press('Enter');await sleep(900);
    await page.evaluate(()=>{const S=__bs.S;S.talk=null;S.state='play';S.lv=60;S.g2.combatT=0;g2AtGo('g2f_canal');});await sleep(1200);
    let i=0;for(const row of ROWS){i++;
      const fams=await page.evaluate(row=>{const S=__bs.S;S.state='play';S.talk=null;for(const e of enemies)e.gone=true;enemies.length=0;P.x=21*TS;P.y=(22+1)*TS-P.h;P.inv=99;for(const m of mates){m.x=21*TS;}
        const out=[];row.forEach((k,j)=>{const e=mkMob(k,row.length<3?14+j*14:9+j*4,22,null);e.stun=999;e.spawnFx=0;e.face=-1;if(MOBS[k].fly)e.y-=10;enemies.push(e);out.push(g2Fam(k));});
        return out;},row);
      assert.ok(fams.every(Boolean),'family for '+row.join(','));
      await page.evaluate(()=>{for(const e of enemies){e.stun=999;}});await sleep(500);
      if(OUT)await page.screenshot({path:path.join(OUT,'m'+i+'.png'),clip:{x:130,y:200,width:1020,height:420}});}
    await page.evaluate(()=>{const S=__bs.S;for(const e of enemies)e.gone=true;S.lv=42;S.coins=250000;S.g2.rost=['ina','goram'];g2MateShop(5,'g2vend4');});await sleep(400);
    if(OUT)await page.screenshot({path:path.join(OUT,'s1-shop.png')});
    await page.evaluate(()=>{const S=__bs.S;S.win=null;S.inv.equip=[];['g2_d1_weapon','g2_d2_hat','g2_d3_coat','g2_d4_boots','g2_d5_ring','g2_d6_weapon'].forEach(id=>addItem(id,1));S.win='inv';S.invTab='equip';});await sleep(400);
    if(OUT)await page.screenshot({path:path.join(OUT,'s2-bag.png')});
    console.log('errors:',errs.length?errs.slice(0,5):0);assert.equal(errs.length,0);console.log('mg2mobs OK');
  }finally{await browser.close();srv.kill();}})();
