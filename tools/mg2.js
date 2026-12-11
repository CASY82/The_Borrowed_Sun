/* 2탄 M4~M5 · 2부·3부 화면 확인: node tools/mg2.js [스크린숏 폴더]
   (mg1b.js와 같은 틀) 1부를 끝낸 상태로 놓고 2·3부 장의 맵·장치·보스를 찍는다. 페이지 오류 0
   (원래 머리말: 2탄 M3 · 1부 6~12장 화면 확인
   새로 시작 뒤 1~5장을 끝낸 상태로 놓고, 장마다 맵을 불러 이나·에코·고람·하제·꽃담 시점, 동료 관리 창 세 탭, 양면 고임, B02, 진수 방어, 사냥터 G03~G05를 찍는다. 페이지 오류 0 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9765+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{const page=await browser.newPage({viewport:{width:1280,height:760}});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    const shot=async n=>{if(OUT)await page.screenshot({path:path.join(OUT,n+'.png')});};
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(300);
    await page.keyboard.press('Enter');await sleep(900);
    const skip=()=>page.evaluate(()=>{let n=0;while(n++<300){const S=__bs.S;if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){let i=T.choices.findIndex(c=>c.good);chooseTalk(i<0?T.choices.length-1:i);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}break;}});
    await skip();
    const done=(ch,bs)=>page.evaluate(([ch,bs])=>{const st=chs(ch);for(const b of bs)st.b[b]=1;},[ch,bs]);
    const go=async(id,c,r,ms,fn)=>{await page.evaluate(([id,c,r,fn])=>{if(__bs.S.state==='dead')respawn();calc(C.seon);C.seon.hp=C.seon.st.hpMax;__bs.S.state='play';loadMap(id,null);const P=__bs.P;P.x=c*16+3;P.y=(r+1)*16-P.h;for(const m of mates){m.x=P.x-14;m.y=P.y;}P.inv=999;if(fn)(new Function(fn))();},[id,c,r,fn||'']);await sleep(ms||1500);await skip();await sleep(400);};

    const fin=ids=>page.evaluate(ids=>{for(const id of ids){const st=chs(id);st.done=true;st.started=true;for(const b of CHAPTERS.find(c=>c.id===id).beats)st.b[b.id]=1;}},ids);
    const upto=id=>page.evaluate(id=>G2_CH.slice(0,G2_CH.indexOf(id)),id);
    const lv=n=>page.evaluate(n=>{__bs.S.lv=n;calc(C.seon);C.seon.hp=C.seon.st.hpMax;C.seon.L=Lmx(C.seon);},n);
    await fin(await upto('g2c1'));await page.evaluate(()=>{for(const id of ['tesa','ina','goram'])g2Join(id);__bs.S.g2.cap=3;__bs.S.g2.party=['goram','miru','tesa'];__bs.S.g2.knotMax=3;});await lv(26);
    await go('g2c1deck',30,19,1800);await page.evaluate(()=>{__bs.S.g2.dayN=6;});await sleep(300);await shot('m4-01-void-deck-bubbles');
    await fin(['g2c1']);await done('g2c2',['start','trough']);await lv(29);await go('g2c2port',30,19,1500);await shot('m4-02-ran-port-pools');
    await page.evaluate(()=>{g2Join('kkotdam');__bs.S.g2.party=['kkotdam','miru','goram'];});await done('g2c2',['dry','kkot']);await go('g2c2port',70,19,2500,'for(const m of mates){m.stage=3;m.decayT=12;}');await shot('m4-03-kkotdam-hunt');
    await fin(['g2c2']);await lv(31);await done('g2c3',['start','wake','top']);await go('g2c3shore',8,68,800,'const f=chs("g2c3").flags;chs("g2c3").b.shore=1;f.amT=40;f.saved=3;f.lost=5;f.hd={fl0:1,fl1:1,fl2:1,fl3:1,fl4:1,fl5:1};');await shot('m4-04-B03-rescue');
    await fin(['g2c3']);await lv(33);await go('g2c4archive',12,25,1500);await shot('m4-05-archive');
    await fin(['g2c4','g2c5']);await lv(37);await done('g2c6',['start']);await go('g2c6shadow',30,12,1500);await shot('m4-06-echo-threads');
    await fin(['g2c6','g2c7']);await lv(41);await go('g2c8knot',40,19,3000,'for(const m of mates){m.stage=2;m.decayT=12;}');await shot('m4-07-knot-isle');
    await fin(['g2c8']);await lv(43);await done('g2c9',['start','top']);await go('g2c9lens',30,8,1200);await shot('m4-08-lens-valve');
    await done('g2c9',['valve']);await go('g2c9fall',22,17,1300);await shot('m4-09-B04-escape');
    await fin(['g2c9']);await lv(46);await done('g2c10',['start']);await go('g2c10harbor',30,19,1200);await page.evaluate(()=>{npcTalk('miru');});await skip();
    await page.evaluate(()=>{const P=__bs.P;P.x=40*16;});await sleep(3500);await skip();await page.evaluate(()=>{for(const m of mates){m.stage=2;m.decayT=12;}});await sleep(2500);await shot('m4-10-B05-oldsun');
    await page.evaluate(()=>{for(const e of enemies)e.gone=true;__bs.S.bossActive=false;});await fin(['g2c10']);await lv(48);await done('g2c11',['start']);await go('g2c11inside',16,17,1500);await shot('m4-11-inside-memory');
    await fin(['g2c11']);await done('g2c12',['start','kkot','haze','void','land']);await go('g2c12home',40,17,800);await shot('m4-12-ebb-cave');
    await fin(['g2c12']);await lv(50);await done('g3c1',['start','nel']);await go('g3c1lusen',50,17,500,'__bs.S.g2.age19=true;for(const m of mates){}');await sleep(4000);await shot('m5-01-baby-suns');
    await fin(['g3c1']);await done('g3c2',['start','dream']);await go('g3c2night',24,17,1500);await shot('m5-02-memory-shades');
    await fin(['g3c2']);await lv(52);await go('g3c3gordin',30,19,1800);await shot('m5-03-gordin-goram');
    await fin(['g3c3','g3c4','g3c5']);await lv(55);await done('g3c6',['start','room']);await go('g3c6r3',30,15,1200);await shot('m5-04-recall-hamel');
    await fin(['g3c6','g3c7','g3c8']);await lv(57);await done('g3c9',['start']);await go('g3c9void',88,17,1200);await shot('m5-05-reverse-song');
    await done('g3c9',['song','names','semtl']);await go('g3c9void',40,17,1200);await page.evaluate(()=>{for(const m of mates){m.stage=3;m.decayT=12;}});await sleep(3500);await shot('m5-06-B07-semtl');
    await page.evaluate(()=>{for(const e of enemies)e.gone=true;__bs.S.bossActive=false;});await fin(['g3c9','g3c10']);await lv(59);await done('g3c11',['start']);await go('g3c11floor',45,17,800);await shot('m5-07-B08-on');
    await page.evaluate(()=>{const st=chs('g3c11');st.b.on=1;st.b.story=1;st.flags.waitT=2.5;});await sleep(300);await shot('m5-08-B08-wait');
    await fin(['g3c11']);await lv(60);await go('g3c12tower',40,17,1500);await shot('m5-09-epilogue');
    await page.evaluate(()=>{CREDITS.length=0;for(const c of G2_CREDITS)CREDITS.push(c);startCredits();__bs.S.credT=8;});await sleep(500);await shot('m5-10-credits');
    console.log('errors:',errs.length?errs.slice(0,5):0);assert.equal(errs.length,0,'page errors');console.log('mg2 OK');
  }finally{await browser.close();srv.kill();}})();
