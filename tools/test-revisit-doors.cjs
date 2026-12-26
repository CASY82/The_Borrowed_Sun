/* 깬 장의 맵 재방문 전수 검사(1탄 · 2탄): 모든 이야기 맵에 문이 있고, 실제로 문을 눌러 이웃 맵으로 오가며, 처음부터 끝까지 양쪽으로 이어진다 (p9zzzzzk).
   박자 기록이 다 있는 저장 · 완료 표시만 있는 저장 두 가지로 돈다. node tools/test-revisit-doors.cjs */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const harness=fs.readFileSync('tools/test-dawn-awaken.cjs','utf8').split('const run=load(')[0];
const load=vm.runInNewContext(harness+'\nload',{require,console});
function setup(g2,full){
  if(g2)g2NewGame();else newGame();S.talk=null;S.state='play';S.lv=250;S.tagUnlocked=true;S.lampLit=S.bossDone=true;
  for(const [k,v] of Object.entries({c4:{met:true},c5:{},c6:{stage:'done'},c7:{goram:true,elder:true,read:true,stairSeen:true},c8:{door:true,night:true,owen:true}}))Object.assign(S[k],{started:true,done:true},v);
  const list=CHAPTERS.filter(ch=>!!ch.g2===g2);
  for(const ch of list){const st=chs(ch.id);st.started=st.done=true;if(full)for(const b of ch.beats)st.b[b.id]=1;}
  if(g2)for(const id of G2_CH){const q=g2GateQ(id);if(q)S.quests[q]={st:'done'};}
  return list.flatMap(ch=>ch.maps.map(m=>m.id));}
function visit(maps){const bad=[];let used=0;
  const enter=(id,from)=>{S.talk=null;S.win=null;S.state='play';S.fade=0;S.fadeTo=null;S.bossActive=false;if(S.g2)S.g2.combatT=0;loadMap(id,from);};
  const tick=n=>{for(let i=0;i<n;i++){for(const e of enemies)if(!e.boss)e.gone=true;step(1/60);}};
  for(const id of maps){enter(id,null);
    const ways=visPortals().filter(p=>!p.g2exit&&MAPS[p.to]);if(!ways.length)bad.push(id+' 문 없음');
    tick(300);if(S.map!==id||S.state!=='play'||S.bossActive)bad.push(id+' 재방문 5초 뒤 맵 '+S.map+' 상태 '+S.state+' 보스 '+S.bossActive);
    for(const p of ways){enter(id,null);P.x=p.c*TS+8-P.w/2;P.y=(p.r+1)*TS-P.h;
      const it=nearThings();if(!it||it.p!==p){bad.push(id+' → '+p.to+' 문에 닿지 않음');continue;}
      useThing(it);tick(60);used++;
      if(S.map!==p.to){bad.push(id+' → '+p.to+' 이동 실패: '+S.map);continue;}
      const back=M.portals.find(q=>q.to===id);if(back&&Math.abs(P.x/TS-back.c)>2)bad.push(id+' → '+p.to+' 도착 자리가 돌아가는 문이 아님');}}
  const graph={};for(const id of maps){enter(id,null);graph[id]=visPortals().filter(p=>!p.g2exit).map(p=>p.to);}
  const walk=(from,rev)=>{const seen=new Set([from]),q=[from];while(q.length){const x=q.pop();for(const y of maps)if(!seen.has(y)&&(rev?graph[y].includes(x):graph[x].includes(y))){seen.add(y);q.push(y);}}return seen;};
  for(const rev of [false,true]){const seen=walk(maps[0],rev);for(const id of maps)if(!seen.has(id))bad.push(id+(rev?' 에서 첫 맵으로 돌아갈 길 없음':' 로 갈 길 없음'));}
  return JSON.stringify({bad,used,maps:maps.length});}
/* 1탄: 장 도중 쓰러져 쉬는 곳(home)에서 일어나도 다음 박자 맵까지 문으로 다시 갈 수 있다 */
function resume(){const bad=[];
  const list=CHAPTERS.filter(ch=>!ch.g2);
  for(const ch of list){const st=chs(ch.id);st.done=false;st.b={};}
  for(const ch of list)chs(ch.id).started=false;
  for(const ch of list){const st=chs(ch.id);
    for(const b of ch.beats){
      if(b!==ch.beats[0]&&b.when&&b.when.map&&b.when.map!==ch.home){const seen=new Set([ch.home]),q=[ch.home];
        while(q.length){const id=q.pop();M=MAPS[id];S.map=id;enemies.length=0;for(const p of visPortals())if(MAPS[p.to]&&!seen.has(p.to)){seen.add(p.to);q.push(p.to);}}
        if(!seen.has(b.when.map))bad.push(ch.id+'.'+b.id+' '+ch.home+' → '+b.when.map);}
      st.started=true;st.b[b.id]=1;}
    st.done=true;}
  return JSON.stringify(bad);}
let failed=0;
for(const [file,g2] of [['index.html',false],['geonnen/index.html',true]])for(const full of [true,false]){
  const run=load(file);const maps=run(`globalThis.__maps=(${setup})(${g2},${full});__maps.length`);assert.ok(maps>50);
  const r=JSON.parse(run(`(${visit})(__maps)`));failed+=r.bad.length;
  console.log(file,full?'박자 기록 있음':'완료 표시만','· 맵',r.maps,'· 문 사용',r.used,'· 문제',r.bad.length);if(r.bad.length)console.log(r.bad.join('\n'));
  if(!g2&&full){const bad=JSON.parse(run(`(${resume})()`));failed+=bad.length;console.log('장 도중 쉬는 곳에서 다시 가기 · 문제',bad.length);if(bad.length)console.log(bad.join('\n'));}}
/* 아직 지나가지 않은 맵의 문은 숨어 있다 */
const run=load('index.html');run("newGame();S.state='play';S.talk=null;loadMap('c10tun',null)");
assert.equal(run('visPortals().length'),0);run("chs('c10').b.wall=1");assert.equal(run('visPortals().map(p=>p.to).join()'),'c10sea');
assert.equal(failed,0);console.log('PASS 재방문 문');
