const assert=require('node:assert/strict');
const harness=require('fs').readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
function audit(){
 g2NewGame();S.state='play';S.talk=null;S.lv=100;
 const check=(v,name)=>{if(!v)throw Error(name)};
 const seen=new Set();let talks=0,portals=0,automatic=0,at=0;
 for(const id of G2_CH){
  const ch=g2ChDef(id),st=chs(id);let prev=ch.maps[0].id;
  S.g2.lastCh=id;
  if(id!==G2_CH[0]){
   const q=g2GateQ(id),Q=QUESTS[q];
   check(!g2GateOk(id)&&qAvail(q)&&mainTarget().maps.includes(Q.field),id+' prep target');
   check(mainStory().lines.join(' ').includes(Q.name),id+' task');
   S.quests[q]={st:'done'};
  }
  check(g2GateOk(id),id+' gate');
  st.started=true;
  for(const b of ch.beats){
   const w=b.when||{},map=w.map||prev;
   check(beatReady(ch,b),id+' '+b.id);
   if(w.map)check(g2ResumeMap(ch).id===map,id+' resume '+b.id);
   if(prev!==map){
    M=MAPS[prev];const pt=visPortals().find(p=>p.to===map);
    check(pt&&'#=H|'.includes(M.grid[pt.r+1][pt.c]),prev+' → '+map);
    P.x=pt.c*TS+8-P.w/2;P.y=(pt.r+1)*TS-P.h;
    const it=nearThings();check(it?.p?.to===map,prev+' door '+map);
    S.fadeTo=null;useThing(it);check(S.fadeTo===map,prev+' blocked '+map);S.fade=0;S.fadeTo=null;portals++;
   }
   M=MAPS[map];S.map=map;seen.add(map);
   if(w.talk||w.at){
    const n=w.at||visNPCs().find(o=>o.id===w.talk);
    check(n&&'#=H|'.includes(M.grid[n.r+1][n.c]),id+' ground '+b.id);
    P.x=n.c*TS+8-P.w/2;P.y=(n.r+1)*TS-P.h;
    const it=nearThings();
    if(w.talk){check(it?.id===w.talk,id+' missing '+w.talk);talks++;}
    else{check(it?.k==='beat',id+' interaction '+b.id);at++;}
    const old=runBeat;let fired=null;
    try{runBeat=(chapter,event)=>{fired=event.id};useThing(it);}finally{runBeat=old;}
    check(fired===b.id,id+' intercepted '+b.id+' '+fired);
   }
   if(b.go){check(MAPS[b.go.map],id+' invalid transition');automatic++;}
   prev=b.go?.map||map;st.b[b.id]=1;
  }
  st.done=true;
 }
 const maps=new Set([...seen,...G2AT_F.map(f=>f[0]),...G2_MAPS]);let doors=0;
 for(const id of maps){
  M=MAPS[id];S.map=id;
  for(const p of M.portals){
   check(MAPS[p.to]&&M.grid[p.r][p.c]!=='#'&&'#=H|'.includes(M.grid[p.r+1][p.c]),id+' portal '+p.to);
   if(!p.hidden?.()){
    P.x=p.c*TS+8-P.w/2;P.y=(p.r+1)*TS-P.h;
    check(nearThings()?.p===p,id+' overlap '+p.to);
   }
   doors++;
  }
 }
 return [G2_CH.length,seen.size,talks,portals,automatic,at,maps.size,doors];
}
eval(harness.replace("'index.html'","'geonnen/index.html'")+`
const result=vm.runInContext('('+audit.toString()+')()',c);
console.log(result);require('node:assert/strict').deepEqual(Array.from(result),[36,68,29,17,22,25,95,166]);`);
