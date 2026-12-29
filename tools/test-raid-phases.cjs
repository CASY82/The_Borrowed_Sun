/* 1탄 레이드 보스 넷의 1·2·3페이즈 검사: node tools/test-raid-phases.cjs [그림 폴더] [--load]
   특수 공격 12가지와 원소 공격이 오류 없이 끝나는지, 예고가 0.3초 이상인지, 가만히 있으면 맞는지, 한 방으로 페이즈를 못 건너뛰는지, 전환 중 피해가 없는지.
   --load = 130점 떨어져 서서 피하지 않을 때 1분 동안 맞는 양(보스 공격력의 배수)을 페이즈마다 잰다(원래 패턴만 → 전부). */
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
const OUT=process.argv.slice(2).find(a=>!a.startsWith('--')),LOAD=process.argv.includes('--load');
(async()=>{const browser=await chromium.launch();const errs=[],root=path.resolve(__dirname,'..'),srv=require('http').createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});r.end(b);});}).listen(0);
 const one=async k=>{const p=await browser.newPage({viewport:{width:1280,height:760}});p.on('pageerror',e=>errs.push(k+' '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load|ERR_/.test(m.text()))errs.push(k+' '+m.text());});
  await p.goto('http://127.0.0.1:'+srv.address().port+'/index.html');await p.waitForFunction(()=>window.__bs&&window.GameArt);await p.evaluate(()=>GameArt.ready);
  await p.evaluate(k=>{window.raf=requestAnimationFrame;window.requestAnimationFrame=()=>0;newGame();S.tagUnlocked=true;chs('p3c12').done=true;S.lv=150;save=()=>{};window.HIT=[];const real=hurtPlayer;
    hurtPlayer=d=>{if(P.inv>0||P.dashT>0)return;HIT.push(d);P.inv=1;};
    window.R={enter(ph){S.state='play';S.talk=null;S.win=null;raidState().pick=k;raidState().pickWeek=raidWeek();loadMap('raid_cradle','town');loadMap('raid_circuit','raid_cradle');S.fade=0;S.fadeTo=null;BossArts.clear();BossArts.err=null;updateTQ(1/60);window.E=raidRun.boss;raidRun.phase=ph||1;E.hp=E.hpMax*[0,1,.6,.3][raidRun.phase];E.spawnFx=0;E.cd=1;P.x=E.x-110;P.y=21*TS-P.h;P.inv=0;const ch=A();calc(ch);ch.hp=ch.st.hpMax;ch.down=false;HIT.length=0;},
     tick(n,only){for(let i=0;i<n;i++){S.state='play';S.hs=0;if(only){E.baS=E.baE=99;raidFx.next=raidFx.next2=99;raidRun.lastWarn=raidRun.clock;}step(1/60);S.time+=1/60;for(const q in pressed)pressed[q]=false;}}};},k);
  const r=await p.evaluate(()=>{const bad=[],rows=[];const k=(R.enter(1),E.rb);
    for(let ph=1;ph<=3;ph++)for(const def of [...RaidPhases.acts[k].slice(0,ph),null]){R.enter(ph);R.tick(30,true);HIT.length=0;P.inv=0;const x0=P.x=E.x-70;BossArts.begin(E,!!def,def||undefined);let hit=-1,back=-1,most=0;
      for(let i=0;i<600;i++){if(hit<0&&!(P.baHold>0)){P.x=x0;P.vx=0;}R.tick(1,true);most=Math.max(most,BossArts.list().length);if(hit<0&&HIT.length)hit=i;if(back<0&&E.state!=='art')back=i;if(i%5===0)renderWorld();if(back>=0){E.cd=9;if(!BossArts.list().length)break;}}
      const n=(def?def[0]:'원소')+' '+ph+'페이즈';if(BossArts.err)bad.push(n+' 그리기 '+BossArts.err.message);if(back<0)bad.push(n+' 안 끝남');if(BossArts.list().length)bad.push(n+' 남음');if(hit>=0&&hit<18)bad.push(n+' 예고 짧음 '+hit);if(hit<0&&def)/* 햇살 구슬은 각도가 매번 달라 사이로 빠질 수 있다 */bad.push(n+' 가만히 있어도 안 맞음');rows.push([n,hit,back,most].join(' '));}
    /* 차례: 각 페이즈에서 새 특수 공격이 먼저 */
    const seen={};for(let ph=1;ph<=3;ph++){R.enter(ph);E.baS=.1;E.baE=9;const s=[];let was=null;for(let i=0;i<60*50;i++){P.inv=1;P.x=E.x-110;R.tick(1);E.hp=E.hpMax*[0,1,.6,.3][ph];if(E.art!==was){was=E.art;if(was)s.push(was.name);}}seen[ph]=s;if(s[0]!==RaidPhases.acts[k][ph-1][0])bad.push(ph+'페이즈 첫 공격 '+s[0]);for(const a of RaidPhases.acts[k].slice(0,ph))if(!s.includes(a[0]))bad.push(ph+'페이즈에 없음 '+a[0]);}
    /* 한 방에 못 건너뛴다 · 전환 중 피해 없음 · 세 번째 페이즈에서만 쓰러진다 */
    R.enter(1);const c0=raidState().clears;const kill=()=>{E.hp=-1e9;defeatEnemy(E);};
    kill();if(raidRun.phase!==2||E.hp!==E.hpMax*.66||E.gone)bad.push('1→2 '+raidRun.phase);kill();hitMob(E,1e6,0);R.tick(10,true);if(raidRun.phase!==2||E.hp!==E.hpMax*.66)bad.push('전환 중 피해');
    HIT.length=0;P.inv=0;R.tick(130,true);if(HIT.length)bad.push('전환 중 맞음');R.tick(40,true);if(E.rbShift>0||E.state==='shift')bad.push('전환 안 끝남');hitMob(E,1,0);if(!(E.hp<E.hpMax*.66))bad.push('전환 뒤 안 맞음');
    kill();if(raidRun.phase!==3)bad.push('2→3');R.tick(180,true);kill();if(!E.gone||raidState().clears!==c0+1||S.bossActive)bad.push('마무리');renderWorld();
    return {k,bad,rows,seen};});
  if(LOAD)r.load=await p.evaluate(()=>{const o=[];for(let ph=1;ph<=3;ph++)for(const on of [false,true]){R.enter(ph);let s=0,n=0;for(let i=0;i<7200;i++){const s0=P.x<E.x?-1:1,t=clamp(E.x+E.w/2+s0*130,3*TS,(M.cols-4)*TS),d=clamp(t-P.x,-112/60,112/60);moveX(P,d);P.vx=0;if(!on)E.baS=E.baE=99;E.hp=E.hpMax*[0,1,.6,.3][ph];R.tick(1);const ch=A();ch.hp=ch.st.hpMax;}s=HIT.reduce((a,b)=>a+b,0)/E.d.atk;o.push(ph+(on?'페이즈 전부 ':'페이즈 원래만 ')+(s/2).toFixed(1));}return o.join(' · ');});
  if(OUT){fs.mkdirSync(OUT,{recursive:true});
   const pics=await p.evaluate(()=>{const out=[],k=E.rb,cam=()=>{S.cam.x=clamp((P.x+E.x)/2-W/2+10,0,M.cols*TS-W);S.cam.y=clamp(21*TS-H*.72,0,M.rows*TS-H);S.shake=0;},snap=n=>{cam();renderWorld();const c=document.createElement('canvas');c.width=W*2;c.height=H*2;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(g.canvas,0,0,W*2,H*2);out.push([n,c.toDataURL('image/png')]);};
     for(let ph=1;ph<=3;ph++){const def=RaidPhases.acts[k][ph-1];R.enter(ph);R.tick(20,true);P.x=E.x-110;BossArts.begin(E,true,def);let t=0;for(const q of [80,105,130,160,190]){while(t<q){P.inv=1;R.tick(1,true);t++;}snap(k+ph+'_'+q);}}
     return out;});
   for(const [n,d] of pics)fs.writeFileSync(path.join(OUT,n+'.png'),Buffer.from(d.split(',')[1],'base64'));
   await p.evaluate(()=>{R.enter(1);E.hp=E.hpMax*.5;R.tick(45,true);S.cam.x=E.x-200;P.inv=0;renderWorld();renderHUD();});await p.screenshot({path:path.join(OUT,k+'_shift.png')});}
  await p.close();return r;};
 try{const rs=await Promise.all(['knot','ledger','mask','gear'].map(one));for(const r of rs){console.log(r.k,r.rows.join(' | '));if(r.load)console.log('  ',r.load);}
  const bad=rs.flatMap(r=>r.bad.map(b=>r.k+' '+b));assert.deepEqual(bad,[]);assert.deepEqual(errs,[]);assert.equal(new Set(rs.flatMap(r=>r.rows.map(x=>x.split(' 1페')[0].split(' 2페')[0].split(' 3페')[0])).filter(n=>n!=='원소')).size,12);console.log('test-raid-phases OK');
 }finally{await browser.close();srv.close();}})();
