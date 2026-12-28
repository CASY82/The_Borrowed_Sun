/* 1탄 사냥 구역 우두머리 22마리 전용 도트(p9zzzzzh0_hunt_boss_art) · 원거리 몬스터 도트 변환 검사: node tools/test-hunt-boss-art.cjs
   우두머리끼리 · 같은 구역 일반 몹과 윤곽이 다르고, 모든 동작 그림이 도트(반투명 없음)이며 그림판 밖으로 잘리지 않는지. */
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path');
(async()=>{const browser=await chromium.launch();try{
  const open=async f=>{const p=await browser.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+path.resolve(__dirname,'..',f));await p.waitForFunction(()=>window.__bs&&window.GameArt);await p.evaluate(()=>{newGame();S.state='pause';});return [p,errs];};
  const [p,errs]=await open('index.html');
  const r=await p.evaluate(()=>{const bad=[],mask=c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=c.width+'x'+c.height+':';for(let i=3;i<d.length;i+=4)s+=d[i]?1:0;return s;};
    const seen=new Map();let n=0,ms=0;
    for(const [L] of HUNT_BANDS){const id='hb'+L+'_boss',d=MOBS[id];if(d.vk!=='hbb'+L){bad.push(id+' 전용 그림 아님');continue;}
      if(d.s!==2.4||d.bw!==22||d.bh!==15)bad.push(id+' 판정 상자 바뀜');
      const t0=performance.now();const w=mask(mob(d.vk,'walk',0,d.s,false));ms=Math.max(ms,performance.now()-t0);if(seen.has(w))bad.push(id+' = '+seen.get(w));seen.set(w,id);
      for(const k of ['a','b','c'])if(mask(mob(MOBS['hb'+L+'_'+k].vk,'walk',0,d.s,false))===w)bad.push(id+' 일반 몹과 같음');
      const looks=new Set();for(const [k,f] of [['walk',0],['walk',1],['walk',2],['walk',3],['tele',0],['leap',0],['bound',0]]){const c=mob(d.vk,k,f,d.s,false),D=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let semi=0,op=0,edge=0;
        for(let i=0;i<D.length;i+=4){const a=D[i+3];if(!a)continue;if(a<255)semi++;op++;const x=(i/4)%c.width,y=(i/4/c.width)|0;if(x<1||x>c.width-2)edge++;}
        if(semi)bad.push(id+' 반투명 '+k);if(op<1500)bad.push(id+' 거의 빈 그림 '+k);if(edge>6)bad.push(id+' 옆이 잘림 '+k+f+' '+edge);looks.add(c.toDataURL());n++;}
      if(looks.size<6)bad.push(id+' 움직임 부족 '+looks.size);}
    /* 「소금 절벽의 큰 게」도 일반 게보다 커야 한다 */
    if(mob(MOBS.f03boss.vk,'walk',0,MOBS.f03boss.s,false).width<=mob('crab','walk',0,1,false).width*2)bad.push('f03boss 크기');
    return {bad,n,bosses:seen.size,ms:Math.round(ms)};});
  console.log('우두머리',JSON.stringify(r));assert.deepEqual(r.bad,[]);assert.equal(r.bosses,22);
  const RG=()=>{for(const id in MAPS)try{rgPopulate(id);}catch(_){}const bad=[],fam=new Set();
    for(const id in MOBS){const F=MOBS[id].rg;if(!F||fam.has(F))continue;fam.add(F);const e=mkMob(id,0,0,null);e.spawnFx=0;e.onGround=true;
      for(const [st,t] of [['walk',0],['cast',.9],['cast',.05]]){e.state=st;e.t=t;e.tele0=1;PXM.cache.clear();PXM.px=0;drawMob(e,{x:-200,y:-200});const it=[...PXM.cache.values()][0];if(!it){bad.push(F+' 변환 안 됨 '+st);continue;}
        const D=it.c.getContext('2d').getImageData(0,0,it.c.width,it.c.height).data;for(let i=3;i<D.length;i+=4)if(D[i]&&D[i]<255){bad.push(F+' 반투명');break;}}}
    return {fam:fam.size,bad};};
  const a=await p.evaluate(RG);console.log('1탄 원거리',JSON.stringify(a));assert.deepEqual(a,{fam:8,bad:[]});
  const [q,errs2]=await open('geonnen/index.html');const b=await q.evaluate(RG);console.log('2탄 원거리',JSON.stringify(b));assert.deepEqual(b,{fam:8,bad:[]});
  assert.deepEqual(errs.concat(errs2),[]);console.log('test-hunt-boss-art OK');}finally{await browser.close();}})();
