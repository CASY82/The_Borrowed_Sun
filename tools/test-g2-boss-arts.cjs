/* 2탄 보스 검사(그림 q35 · 특수 공격/원소 공격 q36): node tools/test-g2-boss-arts.cjs [그림 폴더] [보스 id,…]
   그림: 보스끼리 윤곽이 다르고, 도트(반투명 없음)이며 그림판 밖으로 잘리지 않는지.
   공격: 특수 · 원소를 평소 · 절반 아래로 한 번씩 — 오류 없이 끝나는지, 예고 0.3초 이상, 가만히 있으면 맞는지, 붙박이 보스는 자리를 지키는지, 동료도 맞는지.
   상태: 화상 · 중독이 보스에게 실제로 피해를 주는지(예전에는 보스에게만 안 들었다). 폴더를 주면 장면을 찍는다. */
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
const OUT=process.argv[2],ONLY=(process.argv[3]||'').split(',').filter(Boolean);
(async()=>{const browser=await chromium.launch();try{const p=await browser.newPage({viewport:{width:960,height:540}}),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load|ERR_/.test(m.text()))errs.push(m.text());});
  const root=path.resolve(__dirname,'..'),srv=require('http').createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});r.end(b);});}).listen(0);
  await p.goto('http://127.0.0.1:'+srv.address().port+'/geonnen/index.html');await p.waitForFunction(()=>window.__bs&&window.GameArt);
  await p.evaluate(()=>{window.requestAnimationFrame=()=>0;g2NewGame();S.state='play';S.talk=null;save=()=>{};g2Banner=()=>{};
    window.HIT=[];hurtPlayer=d=>{if(P.inv>0||P.dashT>0)return;HIT.push(d);P.inv=1;};window.MH=0;hurtMate=()=>{MH++;};
    const mapOf=id=>{for(const m in G2_FBOSS)if(G2_FBOSS[m][0]===id)return m;const q=G2_MIDS.find(x=>x[3]===id);if(q)return q[2];for(const c of CHAPTERS)for(const b of c.beats||[])if(b.boss&&b.boss.mob===id)return b.when&&b.when.map||c.maps.at(-1).id;return 'g2f_w16';};
    window.B={set(id,hp,withMates){S.state='play';S.lv=MOBS[id].lv;S.g2.rost=['miru','tesa','ina'];S.g2.party=withMates?['ina']:[];loadMap(mapOf(id),null);tq.length=0;S.talk=null;S.win=null;S.fade=0;S.fadeTo=null;S.bossActive=false;enemies.length=0;M.spawns=[];if(!withMates)mates=[];
        /* 평평하고 머리 위가 트인 자리 */const top=(c,r)=>{while(r<M.rows-1&&!isSolid(c,r))r++;return r;};let spot=null;for(let w=16;w>=8&&!spot;w-=4)for(let c=4;c<M.cols-w-4&&!spot;c++)for(let r=M.rows-2;r>8;r--){let ok=true;for(let x=c;x<c+w&&ok;x++){if(!isSolid(x,r))ok=false;for(let y=1;y<=6&&ok;y++)if(isSolid(x,r-y)||isOneWay(x,r-y))ok=false;}if(ok){spot=[c,r,w];break;}}
        window.FLAT=!!spot&&spot[2]>=12;if(!spot)spot=[8,Math.floor((P.y+P.h)/TS),8];const [c,r,w]=spot,e=mkMob(id,c+w-5,r-1,null);
        const story=/heart|towereat|oldsun|semtl/.test(id);if(story){e.boss=true;e.gb={home:0,phase:0};}else{e.fboss=!/^g_mb/.test(id);e.g2boss=true;}
        e.x=(c+w/2)*TS+20;e.y=r*TS-e.h-(e.d.fly?40:0);if(e.gb)e.gb.home=e.x;e.spawnFx=0;enemies.push(e);P.x=e.x+e.w/2-90;P.y=r*TS-P.h;P.vx=P.vy=0;P.climb=false;P.inv=0;P.face=1;
        calc(C.seon);C.seon.hp=C.seon.st.hpMax;C.seon.down=false;e.hp=e.hpMax*hp;for(const m of mates){mateCalc(m);m.hp=m.hpMax;m.x=P.x+6;m.y=r*TS-m.h;m.down=false;m.inv=0;}BossArts.clear();BossArts.err=null;HIT.length=0;MH=0;window.E=e;B.hush();return mapOf(id);},
      hush(){E.baS=E.baE=99;E.cd=99;E.slCd=E.suCd=E.puCd=E.daCd=99;E.slT=E.puT=E.daT=0;},
      tick(n){for(let i=0;i<n;i++){S.state='play';S.talk=null;S.hs=0;B.hush();step(1/60);S.time+=1/60;for(const k in pressed)pressed[k]=false;}}};});
  const bad=[],miss=[],names=new Set();
  const all=await p.evaluate(()=>[...Object.values(G2_FBOSS).map(x=>x[0]),...G2_MIDS.map(x=>x[3]),'g_heart','g_goldheart','g_towereat','g_oldsun','g_semtl',...[1,2,3,4,5,6].flatMap(i=>['g_ecbig'+i,'g_ecfirst'+i])]);
  const ids=all.filter(i=>!ONLY.length||ONLY.includes(i)),noSp=i=>/^g_ec/.test(i);
  /* 그림 */
  if(!ONLY.length){const art=await p.evaluate(ids=>{const bad=[],seen=new Map(),mask=c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=c.width+':';for(let i=3;i<d.length;i+=4)s+=d[i]?1:0;return s;};let n=0;
      for(const id of ids){const d=MOBS[id];if(!d.g2b)continue;n++;const w=mask(mob(d.vk,'walk',0,d.s,false));if(seen.has(w))bad.push(id+' = '+seen.get(w));seen.set(w,id);const looks=new Set();
        for(const [k,f] of [['walk',0],['walk',1],['walk',2],['tele',0],['leap',0],['bound',0]]){const c=mob(d.vk,k,f,d.s,false),D=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let semi=0,op=0,edge=0;for(let i=0;i<D.length;i+=4){const a=D[i+3];if(!a)continue;if(a<255)semi++;op++;const x=(i/4)%c.width;if(x<1||x>c.width-2)edge++;}
          if(semi)bad.push(id+' 반투명 '+k);if(op<1200)bad.push(id+' 거의 빈 그림 '+k+op);if(edge>8)bad.push(id+' 옆이 잘림 '+k+f+' '+edge);looks.add(c.toDataURL());}
        if(looks.size<5)bad.push(id+' 움직임 부족 '+looks.size);}return {n,bad};},all);
    console.log('그림',JSON.stringify(art));bad.push(...art.bad);assert.equal(art.n,38);}
  /* 공격 */
  for(const id of ids)for(const sp of noSp(id)?[false]:[true,false])for(const hp of [1,.4]){
    const r=await p.evaluate(([id,sp,hp])=>{B.set(id,hp);const bad=[],x0=P.x,y0=P.y,bx=E.x,by=E.y;if(sp&&!BossArts.ARTS[id])return {bad:['특수 없음'],hit:99,name:id,flat:true};BossArts.begin(E,sp);let hit=-1,back=-1,sway=0;const src=E.art.name;
      for(let i=0;i<540;i++){if(hit<0){P.x=x0;P.vx=0;}B.tick(1);if(hit<0&&HIT.length)hit=i;if(back<0&&E.state!=='art')back=i;if(back<0)sway=Math.max(sway,Math.abs(E.x-bx));if(i%6===0)renderWorld();if(back>=0&&!BossArts.list().length)break;}
      if(BossArts.err)bad.push('그리기 '+BossArts.err.message);if(back<0)bad.push('안 끝남');if(BossArts.list().length)bad.push('남은 자리 '+BossArts.list().length);if(hit>=0&&hit<18)bad.push('예고 짧음 '+hit);
      if(/oldsun|semtl|goldheart/.test(id)&&sway>30)bad.push('자리를 떠남 '+sway);if(!isFinite(E.x)||!isFinite(P.x)||isSolid(Math.floor((E.x+E.w/2)/TS),Math.floor((E.y+E.h/2)/TS)))bad.push('벽 속');return {bad,hit,name:src,flat:FLAT};},[id,sp,hp]);
    if(sp&&hp===1){if(names.has(r.name))bad.push(id+' 이름 겹침 '+r.name);names.add(r.name);}
    if(r.hit<0)miss.push((r.flat?'':'(좁음)')+id+(sp?' 특수':' 원소')+hp);for(const b of r.bad)bad.push([id,sp?'특수':'원소',hp,b].join(' '));}
  console.log('보스',ids.length,'특수 이름',names.size,'가만히 있어도 안 맞음',JSON.stringify(miss));console.log(bad.join('\n'));
  /* 상태 이상 · 스스로 쓰는지 · 동료 */
  const st=await p.evaluate(()=>{const o={dot:{},auto:{},ink:{}};for(const id of ['g_fb04','g2b','g_mb12','g_oldsun','g_semtl']){const k=id==='g2b'?G2_FBOSS.g2f_w21[0]:id;B.set(k,1);E.mak=0;const h=E.hp;burnAdd(E,.3,3,0,A());let n=0;for(;n<180;n++)B.tick(1);o.dot[id]=[+(E.burnT||0).toFixed(1),Math.round(h-E.hp)];}
    for(const id of ['g_fb01','g_mb06','g_oldsun','g_ecbig1']){B.set(id,1);E.baS=5.5;E.baE=2;let s=0,el=0,was='';for(let i=0;i<60*20;i++){S.state='play';S.hs=0;E.cd=0;P.x=E.x-80;P.y=E.y+E.h-P.h;step(1/60);S.time+=1/60;if(E.state==='art'&&was!=='art'){E.art.sp?s++:el++;}was=E.state;}o.auto[id]=[s,el];}
    let n=0;for(const id of ['g_fb01','g_fb05','g_mb06','g_fb12'])for(const sp of [true,false]){B.set(id,1,true);BossArts.begin(E,sp);for(let i=0;i<300;i++){for(const m of mates){m.x=E.x-70;m.inv=0;}B.tick(1);}n+=MH;}o.mate=n;return o;});
  console.log(JSON.stringify(st));
  if(OUT&&!OUT.startsWith('--')){fs.mkdirSync(OUT,{recursive:true});for(const id of ids)for(const sp of noSp(id)?[false]:[true,false]){const pic=await p.evaluate(([id,sp])=>{B.set(id,1);BossArts.begin(E,sp);const o=[],c=document.createElement('canvas');c.width=W;c.height=H;let t=0;const cam=()=>{S.cam.x=clamp((P.x+E.x)/2-W/2,0,M.cols*TS-W);S.cam.y=clamp(P.y-H*.68,0,Math.max(0,M.rows*TS-H));};
      for(const q of sp?[75,100,130,165]:[60,85]){while(t<q){B.tick(1);t++;}cam();S.shake=0;renderWorld();c.getContext('2d').drawImage(g.canvas,0,0,W,H);o.push(c.toDataURL('image/jpeg',.9));}return o;},[id,sp]);pic.forEach((d,i)=>fs.writeFileSync(path.join(OUT,id+(sp?'_s':'_e')+i+'.jpg'),Buffer.from(d.split(',')[1],'base64')));}}
  assert.deepEqual(bad,[]);assert.deepEqual(errs,[]);
  if(!ONLY.length){assert.equal(names.size,41);assert.ok(miss.length<=24,'피할 필요가 없는 공격이 많다');}
  for(const k in st.dot)assert.ok(st.dot[k][1]>0,k+' 화상이 안 듣는다');for(const k in st.auto)assert.ok(st.auto[k][1]>0&&(/^g_ec/.test(k)||st.auto[k][0]>0),k+' 스스로 안 쓴다');assert.ok(st.mate>0,'동료가 안 맞는다');
  console.log('test-g2-boss-arts OK');srv.close();}finally{await browser.close();}})();
