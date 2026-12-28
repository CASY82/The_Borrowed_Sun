/* 1탄 보스 특수 공격 · 원소 공격(p9zzzzzu_boss_arts) 검사: node tools/test-boss-arts.cjs [그림 폴더]
   큰 적 45마리를 제 맵에 세워 특수 공격과 원소 공격을 평소 · 절반 아래로 한 번씩 쓰게 한다.
   오류 없이 끝나고 다시 걷는지, 맞기 전에 예고가 0.3초 이상 보이는지, 가만히 있으면 맞는지, 보스가 쓰러지면 사라지는지, 원소마다 상태가 남는지.
   폴더를 주면 보스마다 예고 · 공격 두 장씩 찍는다. */
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
const OUT=process.argv[2],ONLY=(process.argv[3]||'').split(',').filter(Boolean);
(async()=>{const browser=await chromium.launch();try{const p=await browser.newPage({viewport:{width:960,height:540}}),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load|ERR_/.test(m.text()))errs.push(m.text());});
  const root=path.resolve(__dirname,'..'),srv=require('http').createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});r.end(b);});}).listen(0);
  await p.goto('http://127.0.0.1:'+srv.address().port+'/index.html');await p.waitForFunction(()=>window.__bs&&window.GameArt);
  await p.evaluate(()=>{window.requestAnimationFrame=()=>0;newGame();S.tagUnlocked=true;
    window.HIT=[];window.realHurt=hurtPlayer;window.fake=()=>{hurtPlayer=d=>{if(P.inv>0||P.dashT>0)return;HIT.push(d);P.inv=1;};};
    window.B={map(id){for(const f in FIELD_BY)if(FIELD_BY[f].boss&&FIELD_BY[f].boss.id===id)return f;for(const t in HUNT_DUN)if(HUNT_DUN[t].boss===id)return HUNT_DUN[t].last;return {kd_boss:'kd_tw12',hr_boss:'hr_k10',as_boss:'as_s20',nx_boss:'nx_s12',awshadow:'aw_pillar'}[id]||(CHAPTERS.flatMap(c=>c.beats.map(b=>[c,b])).find(([c,b])=>b.boss&&b.boss.mob===id)||[])[0]?.maps.at(-1).id;},
      set(id,hp){const m=B.map(id);S.state='play';S.lv=MOBS[id].lv;loadMap(m,null);tq.length=0;S.talk=null;S.win=null;S.fade=0;S.fadeTo=null;enemies.length=0;M.spawns=[];
        const bt=CHAPTERS.flatMap(c=>c.beats).find(b=>b.boss&&b.boss.mob===id);if(bt&&bt.when&&bt.when.map)loadMap(bt.when.map,null),tq.length=0,enemies.length=0,M.spawns=[];const at=bt?[bt.boss.c,bt.boss.r]:M.bossSpot||(FIELD_BY[m]&&FIELD_T[FIELD_BY[m].type]?FIELD_T[FIELD_BY[m].type].bossAt(M):[22,18]);const e=mkMob(id,at[0],at[1],null);e.boss=true;e.gb={field:m,home:e.x,phase:0};e.d.summon&&(e.summoned=true);enemies.push(e);S.bossActive=true;
        e.y-=2;for(let i=0;i<90;i++){e.vy=(e.vy||0)+10;moveY(e,Math.min(e.vy,300)/60);if(e.onGround)break;}e.vy=0;{const fl=x=>{let r=Math.floor((e.y+e.h-3)/TS);const c=Math.floor(x/TS);if(isSolid(c,r))return -1;while(r<M.rows-1&&!isSolid(c,r)&&!isOneWay(c,r))r++;return r*TS;},f0=e.y+e.h;const ok=x=>{const s=Math.sign(x-e.x);for(let q=e.x+(s>0?e.w:0);s>0?q<=x+10:q>=x;q+=s*8)if(Math.abs(fl(q)-f0)>2)return false;return true;};window.FLAT=true;const c=[-90,130,-70,110,-60,95].find(d=>ok(e.x+d));if(c==null)window.FLAT=false;P.x=e.x+(c??-90);}P.y=e.y+e.h-P.h-2;P.vx=P.vy=0;P.climb=false;for(let i=0;i<60;i++)moveY(P,4);
        P.cur='seon';const ch=A();calc(ch);ch.hp=ch.st.hpMax;ch.down=false;e.hp=e.hpMax*hp;e.baS=e.baE=99;e.cd=99;P.inv=0;BossArts.clear();BossArts.err=null;window.E=e;return m;},
      tick(n){for(let i=0;i<n;i++){S.state='play';S.hs=0;E.baS=E.baE=99;step(1/60);S.time+=1/60;for(const k in pressed)pressed[k]=false;}}};});
  const ids=(await p.evaluate(()=>Object.keys(BossArts.ARTS))).filter(i=>!ONLY.length||ONLY.includes(i));const bad=[],names=new Set();let miss=[];
  if(!ONLY.length)assert.equal(ids.length,45);
  for(const id of ids)for(const sp of [true,false])for(const hp of [1,.4]){
    const r=await p.evaluate(([id,sp,hp])=>{B.set(id,hp);fake();const bad=[];HIT.length=0;const x0=P.x,y0=P.y;BossArts.begin(E,sp);let hit=-1,first=-1,n=0,back=-1,max=0;const src=E.art.name;
      for(let i=0;i<480;i++){if(hit<0){P.x=x0;P.vx=0;}B.tick(1);const L=BossArts.list().filter(h=>h.test||h.start);max=Math.max(max,BossArts.list().length);if(first<0&&L.length)first=i;if(hit<0&&HIT.length)hit=i;if(back<0&&E.state!=='art')back=i;if(i%6===0){renderWorld();}if(back>=0&&!BossArts.list().length)break;}
      if(BossArts.err)bad.push('그리기 '+BossArts.err.message);if(back<0)bad.push('안 끝남');if(BossArts.list().length)bad.push('남은 자리 '+BossArts.list().length);if(hit>=0&&hit<18)bad.push('예고 짧음 '+hit);if(!isFinite(P.x)||isSolid(Math.floor((E.x+E.w/2)/TS),Math.floor((E.y+E.h/2)/TS)))bad.push('벽 속');
      return {bad,hit,max,name:src,flat:FLAT};},[id,sp,hp]);
    if(sp&&hp===1){if(names.has(r.name))bad.push(id+' 이름 겹침');names.add(r.name);}
    if(r.hit<0)miss.push((r.flat?'':'(경사)')+id+(sp?' 특수':' 원소')+hp);for(const b of r.bad)bad.push([id,sp?'특수':'원소',hp,b].join(' '));}
  console.log('보스',ids.length,'특수 이름',names.size,'가만히 있어도 안 맞음',JSON.stringify(miss));
  /* 상태 · 정리 */
  const st=await p.evaluate(()=>{const o={},ch=A();hurtPlayer=realHurt;for(const el of ['sun','fire','frost','shock','ink','bind','water','wind']){B.set('hb60_boss',1);P.inv=0;E.x+=200;const h=ch.hp;BossArts.afflict(el,E,1000);if(el==='frost'||el==='sun')BossArts.afflict(el,E,1000);const x=P.x;keys.right=true;B.tick(30);keys.right=false;const mv=P.x-x;const held=P.baHold>0;if(el==='bind'){pressed.dash=true;B.tick(1);}const free=!(P.baHold>0);B.tick(120);o[el]={mv:Math.round(mv),lost:Math.round(h-ch.hp),held,free,vy:0};}
    B.set('hb60_boss',1);{/* 실제로 맞으면 상태가 붙는다 */const E0=ch.st.evasion;let n=0;for(;n<20&&!P.baFire;n++){ch.hp=ch.st.hpMax;ch.down=false;P.inv=0;P.dashT=0;BossArts.strike({x:E.x,src:E,el:'fire',k:.001});}o.real=!!P.baFire;}
    B.set('hb60_boss',1);BossArts.begin(E,true);B.tick(70);const n=BossArts.list().length;E.state='bound';E.gone=true;B.tick(2);o.clear=[n>0,BossArts.list().length];
    /* 낮은 HP 에서 남는 피해로 쓰러지지 않는다 */B.set('hb60_boss',1);ch.hp=3;ch.st.hpMax=1e6;E.x+=250;BossArts.afflict('fire',E,1e6);BossArts.afflict('ink',E,1e6);B.tick(200);o.alive=!ch.down&&ch.hp>=1;return o;});
  console.log(JSON.stringify(st));
  /* 붙어서 피하지 않고 1분 버틸 때 맞는 양(보스 공격력의 배수): 새 공격 없음 → 있음 */
  if(process.argv.includes('--load')){const L=await p.evaluate(ids=>ids.map(id=>{const run=on=>{B.set(id,.8);fake();HIT.length=0;E.cd=1;const s=P.x<E.x?1:-1;for(let i=0;i<3600;i++){{const t=s>0?E.x-34:E.x+E.w+24,d=clamp(t-P.x,-112/60,112/60);if(Math.abs(t-P.x)>2){moveX(P,d);if(P.hitWall&&P.onGround)P.vy=-385;}P.vx=0;}S.state='play';S.hs=0;if(!on)E.baS=E.baE=99;else if(i===0){E.baS=5;E.baE=2;}step(1/60);S.time+=1/60;for(const k in pressed)pressed[k]=false;}return HIT.reduce((a,b)=>a+b,0)/E.d.atk;};return [id,+run(false).toFixed(1),+run(true).toFixed(1)];}),ids);console.log(L.map(a=>a.join(' ')).join('\n'));}
  if(OUT&&!OUT.startsWith('--')){fs.mkdirSync(OUT,{recursive:true});for(const id of ids)for(const sp of [true,false]){const pic=await p.evaluate(([id,sp])=>{B.set(id,1);fake();BossArts.begin(E,sp);S.cam.x=clamp((P.x+E.x)/2-W/2,0,M.cols*TS-W);S.cam.y=clamp(P.y-H*.68,0,Math.max(0,M.rows*TS-H));const o=[],c=document.createElement('canvas');c.width=W;c.height=H;const T=sp?[80,105,135,170]:[60,85];let t=0;for(const q of T){while(t<q){B.tick(1);t++;}S.cam.x=clamp((P.x+E.x)/2-W/2,0,M.cols*TS-W);S.cam.y=clamp(P.y-H*.68,0,Math.max(0,M.rows*TS-H));S.shake=0;renderWorld();c.getContext('2d').drawImage(g.canvas,0,0);o.push(c.toDataURL('image/jpeg',.9));}return o;},[id,sp]);
      pic.forEach((d,i)=>fs.writeFileSync(path.join(OUT,id+(sp?'_s':'_e')+i+'.jpg'),Buffer.from(d.split(',')[1],'base64')));}}
  assert.deepEqual(bad,[]);assert.deepEqual(errs,[]);
  if(!ONLY.length)assert.ok(miss.length<=24,'피할 필요가 없는 공격이 많다');
  assert.ok(st.frost.held&&st.frost.mv<4&&st.bind.held&&st.bind.mv<4&&st.bind.free);assert.ok(st.fire.lost>0&&st.ink.lost>0&&st.sun.lost>0);assert.deepEqual(st.clear,[true,0]);assert.ok(st.alive&&st.real);
  console.log('test-boss-arts OK');srv.close();}finally{await browser.close();}})();
