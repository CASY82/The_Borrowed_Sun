/* 진행 단계마다 "지금 갈 수 있는 맵"(보이는 문 + 지도 사냥터 + 지금 장으로)을 넓혀 보고,
   받을 수 있는 퀘스트의 NPC·장 박자 대상이 그 안에 없는 경우를 찾는다. node tools/audit-progress.cjs */
const harness=require('fs').readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
function audit(){
  g2NewGame();S.state='play';S.talk=null;S.lv=250;const out=[];const fv=new Set(['g1c2rocks']);
  const npcMaps=(id)=>{const L=[];for(const k in MAPS){const m=MAPS[k];M=m;if((m.npcs||[]).some(n=>n.id===id&&(!n.show||n.show())))L.push(k);}return L;};
  const reach=(seeds)=>{const R=new Set(),q=[...seeds].filter(x=>MAPS[x]);q.forEach(x=>R.add(x));while(q.length){const id=q.pop();M=MAPS[id];S.map=id;for(const p of visPortals()){if(p.to&&MAPS[p.to]&&!R.has(p.to)){R.add(p.to);q.push(p.to);}}}return R;};
  const check=(tag,extra)=>{
    const cur=g2MainCh();if(cur)S.lv=g2GateLv(cur)+2;for(const a of G2AT_F)if(g2FieldOpen(a[0]))fv.add(a[0]);const seeds=new Set([...fv,...extra]);
    if(cur){const ch=g2ChDef(cur);if(g2GateOk(cur))seeds.add(g2ResumeMap(ch).id);else{const q=g2GateQ(cur);if(q)seeds.add(QUESTS[q].field);}}
    let R=reach(seeds);for(const x of R)if(G2AT_F.some(a=>a[0]===x))fv.add(x);R=reach(new Set([...fv,...seeds]));
    const save=S.map;
    for(const q in QUESTS){if(!/^g2/.test(q)||/^g2aw/.test(q))continue;let av=false;try{av=qAvail(q)&&!qActive(q);}catch(e){}if(!av)continue;const Q=QUESTS[q];if(!Q.npc)continue;
      const ms=npcMaps(Q.npc);if(!ms.length){out.push(tag+' | '+q+' 「'+Q.name+'」 주는 이 '+Q.npc+' 가 어디에도 안 보임');continue;}
      if(!ms.some(m=>R.has(m)))out.push(tag+' | '+q+' 「'+Q.name+'」 주는 이 '+Q.npc+' @'+ms.join(',')+' 갈 길 없음');
      if(Q.field&&MAPS[Q.field]&&!R.has(Q.field)&&!/^g2p_/.test(q))out.push(tag+' | '+q+' 사냥터 '+Q.field+' 갈 길 없음(수락 시 지도에 열림: '+(Q.field&&true)+')');}
    if(cur&&g2GateOk(cur)){const ch=g2ChDef(cur),st=chs(cur);const b=ch.beats.find(b=>!st.b[b.id]&&beatReady(ch,b));const w=b&&b.when;
      if(w&&w.map&&!R.has(w.map))out.push(tag+' | '+cur+'.'+b.id+' 맵 '+w.map+' 갈 길 없음');}
    S.map=save;M=MAPS[save];return R;};
  for(const id of G2_CH){const ch=g2ChDef(id),st=chs(id);
    if(id!==G2_CH[0]){check('준비 '+id,[]);const q=g2GateQ(id);if(q)S.quests[q]={st:'done'};}
    st.started=true;S.g2.lastCh=id;let prev=ch.maps[0].id;
    for(const b of ch.beats){const w=b.when||{};const map=w.map||prev;
      check(id+'.'+b.id+' 전',[map]);
      {M=MAPS[map];const vp=visPortals();if(!vp.length)out.push(id+'.'+b.id+' 맵 '+map+' 보이는 문 0개');}
      st.b[b.id]=1;prev=b.go?.map||map;}
    st.done=true;check(id+' 끝',[prev]);{M=MAPS[prev];if(!visPortals().length)out.push(id+' 끝 맵 '+prev+' 보이는 문 0개');}
  }
  return out;}
eval(harness.replace("'index.html'","'geonnen/index.html'")+`
const r=vm.runInContext('('+audit.toString()+')()',c);console.log(r.join('\\n'));console.log('총',r.length);`);
