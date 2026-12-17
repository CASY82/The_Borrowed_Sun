/* 1탄 9~36장: 박자마다 마을(이동진)·앞 맵에서 보이는 문으로 다음 박자 맵에 갈 수 있는지 */
const harness=require('fs').readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
function audit(){
  S.state="play";S.talk=null;S.lv=250;S.lampLit=true;S.bossDone=true;Object.assign(S.c5,{done:true,started:true});Object.assign(S.c6,{done:true,started:true,stage:9});Object.assign(S.c7,{done:true,goram:true,elder:true,read:true,stairSeen:true});Object.assign(S.c8,{done:true,door:true,night:true,owen:true,started:true});S.ch=S.ch||{};const out=[];const vis=new Set(['town']);
  const reach=(seeds)=>{const R=new Set(),q=[...seeds].filter(x=>MAPS[x]);q.forEach(x=>R.add(x));while(q.length){const id=q.pop();M=MAPS[id];S.map=id;for(const p of visPortals()){if(p.to&&MAPS[p.to]&&!R.has(p.to)){R.add(p.to);q.push(p.to);}}}return R;};
  let prev='town';
  for(const ch of CHAPTERS){if(ch.g2)continue;const st=chs(ch.id);
    for(const b of ch.beats){const w=b.when||{};const map=w.map||prev;
      const R=reach(new Set([...vis,prev]));for(const x of R)if(MAPS[x].waypoint)vis.add(x);
      if(w.map&&!R.has(w.map))out.push(ch.id+'.'+b.id+' 맵 '+w.map+' 갈 길 없음 (앞 맵 '+prev+')');
      if(w.talk&&MAPS[map]){M=MAPS[map];if(!visNPCs().some(n=>n.id===w.talk))out.push(ch.id+'.'+b.id+' '+map+' 에 '+w.talk+' 안 보임');}
      st.started=true;st.b[b.id]=1;prev=b.go?.map||map;}
    st.done=true;const R=reach(new Set([...vis,prev]));{const R0=reach(new Set([prev]));const vil=[...R0].filter(x=>MAPS[x].waypoint);const i=CHAPTERS.indexOf(ch),nx=CHAPTERS[i+1];const tgt=nx&&nx.beats[0].when&&nx.beats[0].when.map;if(!vil.length&&!(tgt&&R0.has(tgt)))out.push(ch.id+' 끝 맵 '+prev+' → 걸어서 마을(이동진)도 다음 장('+tgt+')도 못 감 · 갈 수 있는 곳 '+[...R0].join(','));}
    out.length;}
  return out;}
eval(harness+`
const r=vm.runInContext('('+audit.toString()+')()',c);console.log(r.join('\\n'));console.log('총',r.length);`);
