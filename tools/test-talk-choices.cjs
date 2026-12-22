/* 대화 선택지 자리 검사: node tools/test-talk-choices.cjs [화면 저장 폴더]
   의뢰 게시판 · 이나의 뱃길(뱃삯)처럼 선택지가 많거나 긴 대화에서
   버튼이 화면·상자 밖으로 밀리지 않고, 서로 겹치지 않고, 글자가 잘리지 않는지 1탄·2탄 모두 본다 */
const {chromium}=require('playwright'),{spawn}=require('child_process'),assert=require('node:assert/strict'),path=require('path');
const PORT=9600+Math.floor(Math.random()*300),ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||null;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:ROOT,stdio:'ignore'});await sleep(800);
  const browser=await chromium.launch();
  try{const page=await browser.newPage({viewport:{width:1280,height:760},deviceScaleFactor:OUT?2:1});const errs=[];page.on('pageerror',e=>errs.push(e.message));
    const shot=async n=>{if(OUT){await sleep(200);await page.screenshot({path:path.join(OUT,n+'.png'),clip:{x:130,y:110,width:1020,height:590}});}};
    /* 지금 열린 대화를 마지막 쪽까지 넘기고 실제로 그려진 버튼을 잰다 */
    const check=async(name,open,pic)=>{const r=await page.evaluate(src=>{const S=__bs.S;S.talk=null;S.state='play';S.win=null;(new Function(src))();
        let pages=0;while(S.talk&&!(S.talk.choices&&S.talk.i>=S.talk.lines.length-1)&&pages++<60){S.talk.ch=9999;advanceTalk();}
        const T=S.talk;if(!T||!T.choices)return {none:true};T.ch=9999;const seen=[],_b=btn;btn=function(x,y,w,h,label,fn,on,dis){u.font='700 13px '+F;seen.push({x,y,w,h,label,tw:u.measureText(label).width});return _b(x,y,w,h,label,fn,on,dis);};
        try{drawTalk();}finally{btn=_b;}return {pages,narr:T.npc===NARR,n:T.choices.length,labels:T.choices.map(c=>c.label),seen};},open);
      assert(!r.none,name+': 선택지가 없다');assert.equal(r.seen.length,r.n,name+': 버튼 수');
      r.seen.forEach((b,i)=>{assert(b.x>=140&&b.x+b.w<=820&&b.y>=0&&b.y+b.h<=470,name+': 상자 밖 '+JSON.stringify(b));assert(b.tw<=b.w,name+': 글자가 버튼보다 넓다 '+b.label);
        assert(b.label.replace('▶ ','')===r.labels[i],name+': 글자 잘림 '+b.label+' ← '+r.labels[i]);
        for(const c of r.seen.slice(i+1))assert(b.x+b.w<=c.x||c.x+c.w<=b.x||b.y+b.h<=c.y||c.y+c.h<=b.y,name+': 겹침 '+b.label+' / '+c.label);});
      if(pic)await shot(pic);return r;};
    await page.goto('http://127.0.0.1:'+PORT+'/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();newGame();const S=__bs.S;S.state='play';S.talk=null;for(const c of CHAPTERS)chs(c.id).done=true;S.gameClear=true;S.tagUnlocked=true;S.lv=130;S.coins=999999;S.fieldSeen={};for(const f of FIELDS)S.fieldSeen[f.id]=1;
      awSt();for(const w of ['seon','bran'])for(const n of [1,2,3])S.aw[w][n]='done';for(const i in C)calc(C[i]);loadMap('town',null);});await sleep(500);
    for(const id of ['qrepeat','qclerk'])for(let p=0;p<8;p++)await check(id+' '+p,"qtBoard('"+id+"',"+p+")",p?null:'talk1-'+id);
    const fp=await page.evaluate(()=>Math.ceil(ferryList().length/5));assert(fp>=4);
    for(let p=0;p<fp;p++){const r=await check('뱃길 '+p,'ferryOpen('+p+')',p<2?'talk1-ferry'+p:null);assert(!r.narr,'뱃길 '+p+'쪽이 해설로 갈렸다');assert(r.labels.some(l=>/\([\d,]+\)$/.test(l)),'뱃삯 표시');}
    await check('도감 시험',"deskQuiz(0,0)");
    /* 방향키: 목록에서 ↓ 는 한 줄 아래, 상자를 눌러도 첫 뱃길이 골라지지 않는다 */
    await check('방향키','ferryOpen(0)');await sleep(100);await page.keyboard.press('ArrowDown');await sleep(120);assert.equal(await page.evaluate(()=>__bs.S.talk.sel),2);
    await page.keyboard.press('ArrowRight');await sleep(120);assert.equal(await page.evaluate(()=>__bs.S.talk.sel),3);await page.keyboard.press('ArrowUp');await sleep(120);assert.equal(await page.evaluate(()=>__bs.S.talk.sel),1);
    const coins=await page.evaluate(()=>{const S=__bs.S,h=S.hits.slice().reverse().find(h=>500>=h.x&&500<h.x+h.w&&380>=h.y&&380<h.y+h.h);if(h&&h.fn)h.fn();return [S.coins,!!S.talk];});assert.deepEqual(coins,[999999,true]);
    /* 짧은 선택지는 전처럼 상자 안 한 줄 */
    const two=await check('수락·거절',"offerQuest('qrepeat',qAvailList('qrepeat')[0])");assert(two.seen.every(b=>b.y===430&&b.w===140));
    await page.goto('http://127.0.0.1:'+PORT+'/geonnen/index.html');await page.waitForFunction(()=>window.__bs&&window.GameArt);await page.evaluate(()=>GameArt.ready);
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));});
    await page.reload();await page.waitForFunction(()=>window.__bs);await page.evaluate(()=>GameArt.ready);await sleep(300);await page.keyboard.press('Enter');await sleep(900);
    await page.evaluate(()=>{const S=__bs.S;globalThis.G2_NOGATE=true;S.lv=70;S.coins=99999;S.g2.rost=['miru','tesa','kkotdam'];S.g2.fvis=S.g2.fvis||{};for(const f of G2AT_F)S.g2.fvis[f[0]]=1;S.bossActive=false;for(const c of G2_CH)chs(c).done=true;S.talk=null;S.state='play';loadMap('g1c2rocks',null);});await sleep(500);
    for(const id of ['g2qrepeat','g2qclerk'])for(let p=0;p<8;p++)await check(id+' '+p,"qtBoard('"+id+"',"+p+")",p?null:'talk2-'+id);
    assert.deepEqual(errs,[]);console.log('test-talk-choices OK');
  }finally{await browser.close();srv.kill();}})().catch(e=>{console.error(e);process.exit(1);});
