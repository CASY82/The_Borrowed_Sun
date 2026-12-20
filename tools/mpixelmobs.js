/* 몬스터 그림 한눈에 보기: node tools/mpixelmobs.js [폴더] [접미사]
   1탄(동물·정령·레이드 보스·녹틸 계열 표본)과 2탄(고임 계열 g_* 전부·동물·정령)을 큰 그림판에 줄 세워 PNG로 저장한다.
   그림판을 바꿔 그리므로 p1_base.js 의 g 가 let 이어야 한다. 화면 확대는 3배. */
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path'),fs=require('fs');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||'/tmp',SUF=process.argv[3]||'';const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const GALLERY=(which)=>{
  const S=__bs.S;S.state='play';S.talk=null;
  const list=[];const seen={};
  const add=(k,tag)=>{if(!MOBS[k]||seen[k])return;seen[k]=1;list.push([k,tag]);};
  const BZ=()=>{if(typeof BZ_SETS==='undefined')return;for(const set of Object.values(BZ_SETS))for(const kk of ['a','s'])for(const [f,n,p] of set[kk]||[])if(!seen['f:'+f]){seen['f:'+f]=1;add(bzDef(f,n,p,120,null),'bz');}};
  if(which===1){for(const k of ['noct','burnt','red','tower','boss','shadow'])add(k,'base');
    BZ();
    if(typeof RAID_BOSSES!=='undefined')for(const b of RAID_BOSSES)list.push([RAID_ID,'raid:'+b.k]);}
  else{for(const k in MOBS)if(/^g_/.test(k)&&!/_e$/.test(k))add(k,'g2');
    BZ();}
  const ents=list.map(([k,tag])=>{const e=mkMob(k,0,0,null);e.face=-1;e.spawnFx=0;e.state='walk';e.onGround=true;e.breath=0;if(tag.startsWith('raid:'))e.rb=tag.slice(5);return [e,tag];});
  const cellW=e=>Math.max(70,Math.min(260,e.w*3+30)),cellH=e=>Math.max(70,Math.min(260,e.h*4+40));
  const WMAX=1400;let x=0,y=0,rowH=0;const pos=[];
  for(const [e] of ents){const w=cellW(e),h=cellH(e);if(x+w>WMAX){x=0;y+=rowH;rowH=0;}pos.push([x,y,w,h]);x+=w;rowH=Math.max(rowH,h);}
  const H=y+rowH,c=document.createElement('canvas');c.width=WMAX;c.height=H;const ctx=c.getContext('2d');ctx.fillStyle='#3a4a52';ctx.fillRect(0,0,WMAX,H);
  const real=g;g=ctx;ctx.imageSmoothingEnabled=false;
  try{ents.forEach(([e,tag],i)=>{const [cx,cy,w,h]=pos[i];ctx.fillStyle=i%2?'#40525a':'#46585f';ctx.fillRect(cx,cy,w,h);
    e.x=0;e.y=0;const cam={x:-(cx+w/2-e.w/2),y:-(cy+h-14-e.h)};g=ctx;try{drawMob(e,cam);}catch(err){console.log('draw fail',e.kind,err.message);}g=ctx;
    ctx.fillStyle='#e8e8e8';ctx.font='9px sans-serif';ctx.textAlign='center';ctx.fillText((MOBS[e.kind].name||e.kind).slice(0,12),cx+w/2,cy+h-3);});}
  finally{g=real;}
  return c.toDataURL('image/png');};
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));
    const save=async(n,data)=>{const p=path.join(OUT,n+SUF+'.png');fs.writeFileSync(p,Buffer.from(data.split(',')[1],'base64'));console.log('saved',p);};
    await page.goto('http://127.0.0.1:'+PORT+'/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();newGame();__bs.S.state='play';});await sleep(300);
    await save('pxm-sun1',await page.evaluate(`(${GALLERY})(1)`));
    var gshot=async n=>{await page.locator('#game').screenshot({path:path.join(OUT,n+SUF+'.png')});console.log('saved',n);};
    var perf=()=>page.evaluate(()=>{let n=0,t0=performance.now();for(let i=0;i<60;i++){for(const e of enemies){drawMob(e,__bs.S.cam);n++;}__bs.S.time+=1/60;}return {mobs:enemies.length,msPerFrame:+((performance.now()-t0)/60).toFixed(2)};});
    /* 1탄 실제 사냥터: 동물·정령 섞인 hb100 + 펫 */
    await page.evaluate(()=>{const S=__bs.S;S.lv=105;S.pets=['pet_fox','pet_owl','pet_mote','pet_whale'];S.pet='pet_fox';loadMap('hb100',null);P.inv=99;const b=enemies.find(e=>e.d.bz);if(b){P.x=b.x-60;P.y=b.y-10;}});await sleep(1500);
    await gshot('pxm-game1');console.log('perf sun1',JSON.stringify(await perf()));
    await page.evaluate(()=>{__bs.S.pet='pet_whale';});await sleep(600);await gshot('pxm-game1b');
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(300);await page.keyboard.press('Enter');await sleep(900);
    await save('pxm-sun2',await page.evaluate(`(${GALLERY})(2)`));
    for(const id of ['g2f_w16',await page.evaluate(()=>Object.keys(MAPS).find(k=>(MAPS[k].spawns||[]).filter(s=>/^g_/.test(s.mob)).length>=6&&/^g2f_/.test(k))),await page.evaluate(()=>Object.keys(MAPS).find(k=>(MAPS[k].spawns||[]).some(s=>/^g_/.test(s.mob)&&MOBS[s.mob].s>=2)))]){if(!id)continue;console.log('map',id);await page.evaluate(id=>{const S=__bs.S;S.talk=null;S.state='play';S.lv=190;S.pets=['pet_owl'];S.pet='pet_owl';if(S.g2)S.g2.combatT=0;S.bossActive=false;if(!MAPS[id])return;loadMap(id,null);const st=MAPS[id].start;P.x=st.c*TS+3;P.y=(st.r+1)*TS-P.h;const b=enemies.find(e=>/^g_/.test(e.kind)||e.d.bz);if(b){P.x=b.x-80;P.y=b.y+b.h-P.h;}P.inv=99;for(const e of enemies)e.stun=999;},id);await sleep(1600);await page.evaluate(()=>{P.inv=99;});await gshot('pxm-'+id);}
    console.log('perf sun2',JSON.stringify(await perf()));
    console.log('errors:',errs.length?errs.slice(0,5):0);
  }finally{await browser.close();srv.kill();}})();
