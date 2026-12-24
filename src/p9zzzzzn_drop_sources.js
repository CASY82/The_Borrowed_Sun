/* ===== 아이템 도감 「떨어뜨리는 몬스터」 (사용자 요청 2026-12-23: 도감에 어디서 어떤 몹한테 나오는지 표시) =====
   실제 드롭 표(MOBS[].drops)와 맵의 몹 자리(MAPS[].spawns)에서 그때그때 계산하므로 몹·맵·드롭을 더하면 저절로 따라온다.
   drops 에 없는 드롭(세트·유니크·전설·신화·주문서·버프 물약 …)은 아래 DS_RULES 에 그 드롭 코드와 같은 조건을 적는다
     — 그런 드롭을 새로 만들면 여기에도 한 줄 더할 것. */
const DropSources=(()=>{
  const isG2=()=>typeof G2_FMAT!=='undefined';
  /* 2탄 산출물에는 갈 수 없는 1탄 맵 · 퀘스트도 들어 있다 */
  const mapOk=id=>!isG2()||/^g\dc|^g2f_/.test(id);
  const chapters=()=>CHAPTERS.filter(c=>!isG2()||c.g2);
  let locs=null;

  /* ---------- 몹이 있는 곳 [{id,d,map,kind}] · kind: norm elite field region chapter ---------- */
  function build(){
    const out=[],seen=new Set();
    const add=(id,map,kind)=>{const d=MOBS[id],k=id+'|'+map;if(!d||!MAPS[map]||seen.has(k))return;seen.add(k);
      out.push({id,d,map,kind:kind==='norm'&&(d.elite||/_e$/.test(id))?'elite':kind});};
    for(const id of Object.keys(MAPS)){if(!mapOk(id))continue;const m=MAPS[id];
      /* 짐승 · 정령 · 원거리 무리는 맵에 처음 들어갈 때 더해진다 → 사본에 미리 더해 보고, 게임 쪽은 그대로 되돌린다 */
      const known=new Set(Object.keys(MOBS)),copy=Object.assign({},m,{spawns:(m.spawns||[]).slice()});
      MAPS[id]=copy;
      try{rgPopulate(id);bzPopulate(id);}finally{MAPS[id]=m;}
      for(const s of copy.spawns){add(s.mob,id,'norm');if(copy.field&&MOBS[s.mob+'_e'])add(s.mob+'_e',id,'elite');}
      if(copy.eliteOnce&&copy.spawns.length)add(copy.spawns[copy.spawns.length-1].mob+'_e',id,'elite');
      for(const k of Object.keys(MOBS))if(!known.has(k))delete MOBS[k];
      if(m.boss)add('boss',id,'chapter');
      const F=FIELD_BY[id];if(F&&F.boss)add(F.boss.id,id,'field');}
    if(isG2())for(const map in G2_FBOSS)add(G2_FBOSS[map][0],map,'field');
    else{for(const [map,id] of [['kd_tw12','kd_boss'],['hr_k10','hr_boss'],['as_s20','as_boss'],['nx_s12','nx_boss']])add(id,map,'region');
      for(const k in HUNT_DUN)add(HUNT_DUN[k].boss,HUNT_DUN[k].last,'region');}
    const calls=[];
    for(const ch of chapters()){let map=ch.maps[0]&&ch.maps[0].id;
      for(const b of ch.beats){if(b.when&&b.when.map)map=b.when.map;
        if(b.boss){add(b.boss.mob,map,'chapter');for(const a of b.boss.adds||[])calls.push([a[0],map]);}
        if(b.go)map=b.go.map;}}
    /* 보스가 부르는 몹 · 장면이 부르는 몹: 다른 데서 만날 수 없을 때만 그 자리를 적는다 */
    for(const l of out.slice()){if(l.d.summon)calls.push([l.d.summon,l.map]);if(l.d.midp&&l.d.midp.summon)calls.push([l.d.midp.summon[0],l.map]);}
    calls.push(['gyeopbit','p2c2ship'],['gyeopbit','p2c11roof'],['g_lampdrop','g1c12sea'],['g_store20','g1c10gold']);
    const placed=new Set(out.map(l=>l.id));
    for(const [id,map] of calls)if(mapOk(map)&&!placed.has(id))add(id,map,'norm');
    return out;}

  /* ---------- drops 밖의 드롭 규칙: (id, it) → 이 아이템이 해당하면 {hit(l), note} ---------- */
  const isBoss=l=>l.kind!=='norm'&&l.kind!=='elite';
  const BETTER='보스와 짙은(강한) 몬스터가 더 잘 떨어뜨린다';
  const pays=l=>l.d.xp>0&&!l.d.noReward;
  const lv=l=>l.d.lv||1;
  const DS_RULES=[
    /* 세트 (p9zzzd) */
    (id,it)=>it.tide&&{hit:l=>pays(l)&&lv(l)>=50&&(Math.min(5,Math.floor(lv(l)/50))*50===it.tide.lv
        ||lv(l)>=(isG2()?185:230)&&it.tide.lv>=Math.min(5,Math.floor(lv(l)/50))*50&&it.tide.lv<=S.lv),
      note:BETTER+(it.tide.lv>=(isG2()?200:250)?' · Lv.'+(isG2()?185:230)+' 이상 몬스터는 내 레벨이 Lv.'+it.tide.lv+'이 되면 떨어뜨린다':'')},
    /* 유니크 (p9zzzc) */
    (id,it)=>it.relic&&{hit:l=>pays(l)&&lv(l)>=50&&it.reqLv<=(isG2()&&lv(l)>=185?Math.max(lv(l),S.lv):lv(l))&&it.reqLv>=lv(l)-35,note:BETTER},
    /* 전설 (p9q bossDrop) */
    id=>{const r=/^lg(\d)_(hook|chain|coat|boots|ring)$/.exec(id);if(!r)return null;if(isG2()&&r[2]==='chain')return null;
      return {hit:l=>isBoss(l)&&Math.max(1,Math.min(8,Math.floor(lv(l)/30)))===+r[1],
        note:'보스만 아주 드물게 떨어뜨린다'+(isG2()?'':r[2]==='hook'?' · 세온으로 쓰러뜨릴 때':r[2]==='chain'?' · 브란으로 쓰러뜨릴 때':'')};},
    /* 신화 무기 (p9q bossDrop): 그 레벨에서 열린 것 가운데 위쪽 둘과 같은 레벨 */
    id=>{const me=MYTH.find(m=>m[0]===id);if(!me)return null;
      return {hit:l=>{if(l.kind!=='region'&&l.kind!=='chapter')return false;const pool=MYTH.filter(m=>m[2]<=lv(l)+10);return (pool.length?pool.slice(-2):[MYTH[0]]).some(m=>m[2]===me[2]);},
        note:'이야기 보스와 지역 보스만 아주 드물게 떨어뜨린다'};},
    /* 주문서 60% · 30% (p9ze) */
    (id,it)=>SC_IDS.includes(id)&&it.scroll.p<100&&{hit:l=>lv(l)>=10,note:'Lv.10 이상이면 어떤 몬스터든 드물게 떨어뜨린다 · '+BETTER},
    /* 새김 숫돌 (p5m) */
    id=>id==='whet'&&{hit:()=>true,note:'어떤 몬스터든 드물게 떨어뜨린다 · Lv.30 이상이 더 잘 떨어뜨린다'},
    /* 버프 물약 (p9zzzy) */
    id=>/^pb_(atk|def|hp)[12]$/.test(id)&&{hit:l=>id.endsWith('1')||lv(l)>=60,note:(id.endsWith('1')?'':'Lv.60 이상이면 ')+'어떤 몬스터든 드물게 떨어뜨린다 · '+BETTER},
    /* 변형 장비 · 백지 장부 (p5t) */
    id=>{const r=/^(?:hook|chain|ring)t(\d+)v[123]$/.exec(id);if(!r&&id!=='blank')return null;
      return {hit:l=>{const F=FIELD_BY[l.map];return !!(MAPS[l.map].field&&F&&F.tiers&&(!r||F.tiers.includes(+r[1])));},note:'이 사냥터의 모든 몬스터가 아주 드물게 떨어뜨린다 · '+BETTER};},
    /* 빌린 불씨 (p5q) */
    id=>id==='ember'&&{hit:l=>['hf_lavastair','hf_whalebone','hf_seedfield'].includes(l.map)&&(l.kind==='elite'||l.kind==='field'),note:'세온의 2차 각성 시험을 하는 동안 나온다'},
    /* 동짓밤 등잔 (p5x) */
    id=>id==='dongji'&&!isG2()&&{hit:l=>!!MAPS[l.map].field,note:'동짓날에만 사냥터 몬스터가 떨어뜨린다'},
    /* 2탄 사냥터 재료 (q15a) · 새벽 장비 규칙은 q16b 가 더한다 */
    id=>isG2()&&Object.values(G2_FMAT).some(f=>f[0]===id)&&{hit:l=>!!G2_FMAT[l.map]&&G2_FMAT[l.map][0]===id,note:'사냥터 주인이 한 움큼 남긴다'}];

  /* ---------- 몹 목록: 이름이 같은 몹은 한 줄로 ---------- */
  function mobs(id){
    locs=locs||build();const it=ITEMS[id],notes=[],rules=[];
    for(const f of DS_RULES){const r=f(id,it);if(r)rules.push(r);}
    const hits=locs.filter(l=>(l.d.drops||[]).some(r=>r[0]===id&&r[1]>0)||rules.some(r=>r.hit(l)));
    const keys=new Set(hits.map(l=>l.id+'|'+l.map)),by=new Map();
    for(const l of hits){if(/_e$/.test(l.id)&&keys.has(l.id.slice(0,-2)+'|'+l.map))continue;/* 보통 몹이 주면 짙은 몹은 따로 적지 않는다 */
      const boss=isBoss(l)?isG2()&&l.kind==='field'?'사냥터 주인':{field:'사냥터 보스',region:'지역 보스',chapter:'이야기 보스'}[l.kind]:'',k=l.d.name+'|'+boss;let e=by.get(k);
      if(!e)by.set(k,e={name:l.d.name,lo:lv(l),hi:lv(l),boss,maps:[]});
      e.lo=Math.min(e.lo,lv(l));e.hi=Math.max(e.hi,lv(l));const mn=MAPS[l.map].name;if(!e.maps.includes(mn))e.maps.push(mn);}
    const rows=[...by.values()],far=e=>S.lv<e.lo?e.lo-S.lv:S.lv>e.hi?S.lv-e.hi:0;
    rows.sort((a,b)=>far(a)-far(b)||a.lo-b.lo||a.name.localeCompare(b.name,'ko'));
    if(rows.length)for(const r of rules)if(r.note&&!notes.includes(r.note))notes.push(r.note);
    return {rows,notes};}

  /* ---------- 몬스터 말고 얻는 곳 ---------- */
  function shops(id){/* 상점 창과 같은 목록(tradeRows)을 마을마다 불러 본다 */
    const keep=[M,S.win,S.shopList],out=[];
    const sells=(map,list)=>{M=MAPS[map];S.win='shop';S.shopList=pbShopAdd(typeof list==='function'?list():list);return tradeRows('buy').some(r=>r.id===id);};
    try{
      if(isG2()){for(const [npc,tier] of [['g2vend2',2],['g2vend3',3],['g2vend4',S.lv>=40&&chDone('g2c8')?5:4]])
          for(const map of Object.keys(MAPS))if(mapOk(map)&&(MAPS[map].npcs||[]).some(n=>n.id===npc)&&sells(map,()=>g2ShopList(tier)))out.push(MAPS[map].name);}
      else{for(const map in VILLAGE_SHOPS)if(MAPS[map]&&sells(map,villageStock))out.push(MAPS[map].name);
        for(const H of HUNT_HUBS)if(sells(H.id,['hp2','mp2','hp3','mp3','ret1','whet','hunt_ticket']))out.push(H.name);}
    }finally{M=keep[0];S.win=keep[1];S.shopList=keep[2];}
    return [...new Set(out)];}
  const has=(list,id)=>(list||[]).some(r=>r[0]===id);
  function others(id){
    const out=[],it=ITEMS[id];
    const sh=shops(id);if(sh.length)out.push('지금 파는 상점: '+some(sh,4));
    const qs=[];for(const q in QUESTS){if(isG2()&&!/^g2/.test(q))continue;const Q=QUESTS[q];
      if([Q.reward,Q.again,...(Q.choiceRewards||[])].some(r=>r&&(has(r.items,id)||has(r.roll,id))))qs.push('「'+Q.name+'」');}
    if(qs.length)out.push('퀘스트 보상: '+some([...new Set(qs)],4));
    const cs=[];for(const c of chapters())if(has(c.finish&&c.finish.items,id)||c.beats.some(b=>has(b.items,id)))cs.push('「'+c.title+'」');
    if(cs.length)out.push('이야기 보상: '+some([...new Set(cs)],4));
    if(!isG2()){
      if(LevelLoot.common.has(id)&&LevelLoot.pool(Math.min(250,Math.max(50,S.lv+5))).includes(id)||['raid_thread','raid_ring','raid_myth','shard','glow','bond'].includes(id))out.push('요람섬 레이드 보스');
      const fl=[];TW_REW.forEach((r,i)=>{if(has(r[2],id)||r[3].some(g=>g===id||/^tw_(lg|my)_weapon2?$/.test(g)&&new RegExp('^'+g.slice(0,6)+'(hook|chain)$').test(id)))fl.push((i+1)+'층');});
      if(fl.length)out.push('백 층 등대 첫 클리어: '+some(fl,6));
      if(TW_SHOP.some(t=>has(t[1],id)))out.push('백 층 등대 심지 교환대');
      if(/^sc_tw_.+_(100|60|30)$/.test(id))out.push('등대 주문서 꾸러미 · 백 층 등대 반복 보상');}
    if(SC_IDS.includes(id)&&it.scroll.p===100)out.push('주문서 꾸러미');
    if(DS_ETC[id])out.push(DS_ETC[id]);
    return out;}
  const some=(list,n)=>list.slice(0,n).join(', ')+(list.length>n?' 외 '+(list.length-n)+'개':'');
  /* 코드에서 바로 건네는 물건 */
  const DS_ETC={hook0:'세온이 처음부터 차고 있다',chain0:'브란이 처음부터 차고 있다',fish:'이야기 보상: 1부 4장',reedgift:'이야기 보상: 1부 5장',ashring:'이야기 보상: 1부 5장',
    kd_list:'퀘스트 「폐기 예정」을 받으면 건네받는다',clr_hook:'이야기 보상: 3부 12장까지 끝내면 받는다',clr_chain:'이야기 보상: 3부 12장까지 끝내면 받는다',
    forge_hat:'숨은 이야기에서 얻는다',egg_ring1:'숨은 이야기에서 얻는다',egg_ring2:'숨은 이야기에서 얻는다',egg_ring3:'숨은 이야기에서 얻는다',
    g2_glove0:'새벽이 처음부터 끼고 있다',g2_myth_hand:'이야기 보상: 3부 12장까지 끝내면 받는다',g2m_ex_tesa1:'이야기 보상: 1부 5장',
    g2m_orb_01:'미루가 처음부터 들고 있다',g2m_ledger_01:'테사가 합류할 때 들고 온다',g2m_tidebow_01:'이나가 합류할 때 들고 온다',g2m_hammer_01:'고람이 합류할 때 들고 온다',g2m_hcoat_01:'고람이 합류할 때 입고 온다',
    g2m_lensblade_02:'꽃담이 합류한 뒤 상점에서 판다',g2m_lensblade_03:'꽃담이 합류한 뒤 상점에서 판다'};
  /* 어디서도 얻을 수 없을 때 */
  const none=id=>id==='coin'?'거의 모든 몬스터가 떨어뜨린다.':isG2()&&!/^g2/.test(id)?'1탄 물건이다. 2탄에서는 얻을 수 없다.':'지금은 얻을 수 있는 곳이 없다.';
  return {mobs,others,some,none,rules:DS_RULES,locations:()=>locs=locs||build()};
})();
