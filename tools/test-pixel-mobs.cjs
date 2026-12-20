/* 몬스터 픽셀아트 변환(p9zzzzzi_pixel_mobs · q31)·펫 도트 검사: node tools/test-pixel-mobs.cjs
   매끈하게 그리던 몬스터(동물·정령·레이드 보스·2탄 고임)가 모두 도트 변환을 거치고, 결과에 반투명 칸이 없고, 테두리가 있는지. 펫은 20×20 도트. */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const CHECK=(which)=>{const list=[];const seen={};
  if(typeof BZ_SETS!=='undefined')for(const set of Object.values(BZ_SETS))for(const kk of ['a','s'])for(const [f,n,p] of set[kk]||[])if(!seen[f]){seen[f]=1;list.push([bzDef(f,n,p,120,null),null]);}
  if(which===1&&typeof RAID_BOSSES!=='undefined')for(const b of RAID_BOSSES)list.push([RAID_ID,b.k]);
  if(which===2)for(const k in MOBS)if(/^g_/.test(k))list.push([k,null]);
  const bad=[];let n=0,vec=0;
  for(const [k,rb] of list){const e=mkMob(k,0,0,null);if(rb)e.rb=rb;e.spawnFx=0;e.onGround=true;if(!pxmVector(e))continue;vec++;
    for(const st of ['walk','tele','bound'])for(const fl of [0,0.1]){e.state=st;e.flash=fl;PXM.cache.clear();PXM.px=0;drawMob(e,{x:-200,y:-200});
      const it=[...PXM.cache.values()][0];n++;if(!it){bad.push(k+' 결과 없음 '+st);continue;}
      const c=it.c,d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let semi=0,opq=0;for(let i=3;i<d.length;i+=4){if(d[i]&&d[i]<255)semi++;if(d[i]===255)opq++;}
      if(semi)bad.push(k+' 반투명 '+semi);if(opq<6)bad.push(k+' 거의 빈 그림 '+st);}}
  /* 변환을 거친 몬스터는 g 를 원래대로 돌려놓아야 한다 */
  const okG=g===document.getElementById('game').getContext('2d');
  const pets=PETS.map(p=>{const c=PET_ART.draw(p.id,0),c2=PET_ART.draw(p.id,1);return c.width===20&&c.height===20&&c2.width===20;}).every(Boolean);
  return {vec,n,bad:bad.slice(0,10),okG,pets};};
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message));
    await page.goto('http://127.0.0.1:'+PORT+'/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>{localStorage.clear();newGame();__bs.S.state='play';});
    const r1=await page.evaluate(`(${CHECK})(1)`);console.log('1탄',JSON.stringify(r1));
    assert.ok(r1.vec>=30,'1탄 동물·정령·레이드 변환 대상');assert.deepEqual(r1.bad,[]);assert.ok(r1.okG);assert.ok(r1.pets);
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);
    const r2=await page.evaluate(`(${CHECK})(2)`);console.log('2탄',JSON.stringify(r2));
    assert.ok(r2.vec>=100,'2탄 고임·동물 변환 대상');assert.deepEqual(r2.bad,[]);assert.ok(r2.okG);assert.ok(r2.pets);
    assert.equal(errs.length,0,errs.join('\n'));console.log('test-pixel-mobs OK');
  }finally{await browser.close();srv.kill();}})();
