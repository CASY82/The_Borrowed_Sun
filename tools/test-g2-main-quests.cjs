/* 2탄 메인(다음 장 준비) 퀘스트 유형 섞임 · 원작 시점 · 요르/요르크 이름 (q15c G2_PREP · q22) */
const harness=require('fs').readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
function audit(){g2NewGame();const K={},bad=[];
  for(const q in QUESTS){if(!/^g2p_/.test(q))continue;const Q=QUESTS[q];K[Q.prepKind]=(K[Q.prepKind]||0)+1;
    for(const st of (Q.steps||[{need:Q.need}])){const n=st.need;if(n.at&&!MAPS[n.at].npcs.some(o=>o.id===(n.npc||n.to)))bad.push(q+' 받는 사람 자리 없음 '+(n.npc||n.to)+'@'+n.at);
      if(n.type==='boss'&&!G2_FBOSS[n.map])bad.push(q+' 사냥터 주인 없음');if(n.type==='pay'&&!(n.coin>0))bad.push(q+' 광닢');}
    const txt=[].concat(Q.start,Q.done).join(' ');if(Q.npc==='nelkid'&&/아빠/.test(txt))bad.push(q+' 넬의 딸은 엄마(넬)');
    if(Q.npc==='kkotmom'&&G2_CH.indexOf(Q.forCh)<=G2_CH.indexOf('g2c9'))bad.push(q+' 꽃담 어머니는 2부 9장에 깬다');}
  const y1=NPCNAME.yor;for(const c of G2_CH){chs(c).done=true;}const y2=NPCNAME.yor;
  return [K,bad,y1,y2];}
eval(harness.replace("'index.html'","'geonnen/index.html'")+`
const A=require('node:assert/strict');const [K,bad,y1,y2]=vm.runInContext('('+audit.toString()+')()',c);console.log(K,bad);
A.equal(bad.length,0);for(const k of ['모으기','처치','보스','전달','돈 내기'])A.ok(K[k]>=3,k+' '+K[k]);A.equal(Object.values(K).reduce((a,b)=>a+b,0),35);
A.equal(y1,'요르');A.equal(y2,'요르크');console.log('PASS: 메인 퀘스트 35개 — '+Object.entries(K).map(([k,v])=>k+' '+v).join(' · ')+' · 요르/요르크');`);
