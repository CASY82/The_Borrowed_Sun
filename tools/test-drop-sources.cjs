/* 아이템 도감 「떨어뜨리는 몬스터」: 표시가 실제 드롭 코드와 맞는지 (1탄 · 2탄). 서버 없이 돈다. */
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
try{for(const g2 of [false,true]){
  const pg=await b.newPage({viewport:{width:1280,height:720}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('file://'+path.resolve(__dirname,'..',g2?'geonnen/index.html':'index.html'));
  const r=await pg.evaluate(async g2=>{
    await GameArt.ready;g2?g2NewGame():newGame();step(1/60);S.state='play';S.talk=null;S.win=null;S.lv=120;save=()=>{};
    const before=[Object.keys(MOBS).length,JSON.stringify(Object.values(MAPS).map(m=>m.spawns)),M.id,S.win].join();
    const L=DropSources.locations(),miss=[],blank=[];
    const names=id=>new Set(DropSources.mobs(id).rows.flatMap(e=>e.maps.map(m=>e.name+'|'+m)));
    for(const id in ITEMS)if(!DropSources.mobs(id).rows.length&&!DropSources.others(id).length)blank.push(id);
    const same=before===[Object.keys(MOBS).length,JSON.stringify(Object.values(MAPS).map(m=>m.spawns)),M.id,S.win].join();
    /* 퀘스트가 찾는 물건은 모두 얻을 수 있어야 한다 */
    const quest=[];for(const q in QUESTS){if(g2&&!/^g2/.test(q))continue;const Q=QUESTS[q];
      for(const n of [Q.need,...(Q.steps||[]).map(s=>s.need)])if(n&&n.type==='item'&&blank.includes(n.item))quest.push(q+':'+n.item);}
    /* 실제로 잡아서 나온 것이 도감에 적힌 (몹 · 지역) 안에 있는지: 자리마다 진짜 loadMap·harvest */
    const cache={},got={},rnd0=Math.random;let kills=0;const want=(id,l)=>{(cache[id]=cache[id]||names(id));return cache[id].has(l.d.name+'|'+MAPS[l.map].name)||cache[id].has(l.d.name.replace(/^짙은 /,'')+'|'+MAPS[l.map].name);};
    const pick=L.filter((l,i)=>i%(g2?1:3)===0||l.kind!=='norm'&&l.kind!=='elite');
    addItem=(id)=>{got[id]=1;return true;};gainXP=()=>{};/* 시험 중 레벨이 오르면 조건이 바뀐다 */
    for(const lv of [120,250]){S.lv=lv;for(const k in cache)delete cache[k];for(const l of pick){rgPopulate(l.map);bzPopulate(l.map);M=MAPS[l.map];
      const real=(M.spawns.find(s=>/^(bz|rg)_/.test(l.id)&&(s.mob===l.id||s.mob.replace(/(_b)+$/,'')===l.id))||{mob:l.id}).mob;/* 같은 이름 무리가 두 곳에 있으면 _b */
      for(let k=0;k<150;k++){const e=mkMob(real,20,10,null);enemies=[e];drops=[];
        if(l.kind==='elite')e.elite=true;
        if(l.kind==='field'){if(g2){e.fboss=true;e.g2boss=true;}else{e.boss=true;e.gb={field:l.map,home:0,phase:0};}}
        if(l.kind==='region'){e.boss=e.rboss=true;e.gb={field:l.map,home:0,phase:0,region:true};S.rbDay={};}
        if(l.kind==='chapter')e.boss=true;
        for(const x in got)delete got[x];const lucky=k%2;Math.random=lucky?()=>rnd0()*0.02:rnd0;
        try{harvest(e,true);}finally{Math.random=rnd0;}kills++;
        for(const id of [...Object.keys(got),...drops.map(d=>d.id)])if(id!=='coin'&&ITEMS[id]&&!want(id,l)&&miss.length<20)miss.push(l.id+'@'+l.map+' → '+id+' (Lv'+S.lv+')');
        S.evt=null;S.talk=null;S.state='play';}}}
    return {locs:L.length,kills,miss:[...new Set(miss)],blank,quest,same};
  },g2);
  assert.ok(r.same,'도감이 게임 상태를 바꿨다');assert.deepEqual(r.quest,[],'얻을 수 없는 퀘스트 물건');assert.deepEqual(r.miss,[],'도감에 없는 드롭');
  if(!g2)assert.deepEqual(r.blank.filter(i=>!['coin','poster'].includes(i)),[]);
  assert.deepEqual(errs,[]);
  console.log('PASS',g2?'2탄':'1탄','자리',r.locs,'· 처치',r.kills,'· 얻는 곳 없음',r.blank.length,g2?r.blank.filter(i=>/^g2/.test(i)).join(' '):r.blank.join(' '));
  await pg.close();}}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1);});
