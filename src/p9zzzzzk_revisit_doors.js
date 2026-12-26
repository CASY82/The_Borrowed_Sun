/* ===== 깬 장의 맵을 다시 찾았을 때 오가는 문 (사용자 요청 2026-12-22: "이미 깬 퀘스트인 경우 다시 그 맵을 가면 포탈이 없는 경우") =====
   장 안에서는 박자(b.go)로만 옮겨 가는 맵이 많아서, 장을 끝낸 뒤 다시 가면 앞뒤로 갈 문이 없었다.
   → 이야기가 지나간 차례대로 이웃한 두 맵을 앞뒤 문으로 잇는다. 이미 문이 있는 짝은 건너뛴다.
     뒤로 가는 문은 들머리 곁, 앞으로 가는 문은 처음에 다음 맵으로 넘어가던 자리 곁에 둔다.
   장 도중에는 쓰러져 쉬는 곳(home)에서 일어난 사람이 하던 자리로 돌아갈 문만 보인다:
     앞으로 가는 문은 그 박자를 이미 지났을 때, 뒤로 가는 문은 쉬는 곳이 아직 못 간 앞쪽 맵일 때. */
function rvOpenEdge(e){
  if(e.g2)return chDone(e.from.ch)&&chDone(e.to.ch);/* 2탄의 아직 못 간 장은 「다음 목적지」 문(q21)이 맡는다 */
  if(e.back)return chPassed(e.from.ch)||!!(e.beat&&S.ch&&S.ch[e.from.ch]&&S.ch[e.from.ch].started&&!bDone(e.from.ch,e.beat.id));
  return chPassed(e.from.ch)||!!(e.beat&&bDone(e.from.ch,e.beat.id));}
/* 이야기가 지나간 맵의 차례. beat = 그 맵에서 다음 맵으로 넘긴 박자 */
function rvPath(list){const path=[];
  const visit=(ch,map,beat)=>{const last=path[path.length-1];if(!MAPS[map]||(last&&last.map===map))return;if(last)last.beat=last.ch===ch.id?beat:null;path.push({ch:ch.id,map,beat:null});};
  for(const ch of list){visit(ch,ch.maps[0].id,null);let prev=null;
    for(const b of ch.beats){const w=b.when||{};if(w.map)visit(ch,w.map,prev);if(b.go)visit(ch,b.go.map,b);prev=b;}}
  return path;}
function rvBusy(m){const L=[...m.portals,...m.npcs];for(const k of ['waypoint','mailbox','lamp','shop'])if(m[k]&&m[k].c!=null)L.push({c:m[k].c,r:m[k].r!=null?m[k].r:(m.start||m.portals[0]||{r:0}).r});
  /* 편지함은 처음 그릴 때 자리를 잡으므로 여기서 먼저 정한다 */
  if(m.waypoint&&typeof mailSpotFor==='function'){const b=mailSpotFor(m);if(b&&!L.some(o=>o.c===b.c&&o.r===b.r))L.push(b);}
  for(const ch of CHAPTERS)for(const b of ch.beats){const w=b.when||{};if(w.map===m.id&&w.at)L.push(w.at);}
  return L;}
/* 서 있을 수 있는 칸 가운데 (c,r)에 가장 가깝고 다른 문 · 사람 · 줄과 겹치지 않는 칸 */
function rvSpot(m,c,r){const G=m.grid,busy=rvBusy(m);let best=null;
  for(const gap of [5,4,3]){
    for(let y=2;y<m.rows-1;y++)for(let x=2;x<m.cols-2;x++){
      if(G[y][x]!=='.'||G[y-1][x]!=='.'||!'#='.includes(G[y+1][x])||nearRope(m,x,y))continue;
      if(busy.some(b=>Math.abs(b.c-x)<gap&&Math.abs(b.r-y)<4))continue;
      const score=Math.abs(x-c)+Math.abs(y-r)*5;if(!best||score<best.score)best={c:x,r:y,score};}
    if(best)return best;}
  return null;}
/* 박자가 일어난 자리. 자리가 적히지 않은 박자는 들머리 반대쪽 끝으로 본다 */
function rvBeatPos(m,b){const w=b&&b.when||{},st=m.start;
  if(w.at)return w.at;
  if(w.talk){const n=m.npcs.find(n=>n.id===w.talk);if(n)return n;}
  if(w.x&&w.x[1]-w.x[0]<m.cols/2)return {c:Math.round((w.x[0]+w.x[1])/2),r:st.r};
  if(w.y!=null)return {c:st.c,r:Math.floor(w.y)};
  return {c:st.c<m.cols/2?m.cols-4:3,r:st.r};}
function rvConnect(list){
  const path=rvPath(list);
  for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],g2=!!list[0].g2;
    for(const e of [{from:a,to:b,beat:a.beat,g2},{from:b,to:a,beat:a.beat,back:true,g2}]){
      const m=MAPS[e.from.map];if(!m.start||m.portals.some(p=>!p.g2exit&&p.to===e.to.map))continue;
      const at=e.back?{c:m.start.c-2,r:m.start.r}:rvBeatPos(m,e.beat),sp=rvSpot(m,at.c,at.r);if(!sp)continue;
      addEntry(m.id,{c:sp.c,r:sp.r,to:e.to.map,label:MAPS[e.to.map].name,revisit:true,hidden:()=>!rvOpenEdge(e)});}}}
rvConnect(CHAPTERS.filter(ch=>!ch.g2));
