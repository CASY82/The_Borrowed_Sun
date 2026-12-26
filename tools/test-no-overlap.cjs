/* 겹친 배치 검사: 모든 맵에서 문 · 사람 · 이동진 · 편지함 · 주울 것 · 퀘스트 물건 · 줄(사다리)이 서로 겹치는지 본다.
   ↑ 하나로 줄 타기 · 문 · 말 걸기를 다 하므로, 줄 바로 옆 칸도 겹친 것으로 센다.
   node tools/test-no-overlap.cjs — 1탄 · 2탄 모두 0 건이어야 한다 */
const H=require('./lib-headless.cjs'),assert=require('assert');
/* 같은 때에 둘 다 보이지 않거나, 일부러 붙여 둔 것 */
const ALLOW=['burrow npc granny · brazier','hilltop portal bela1 · npc mia'/* 미아는 4장, 벨라 문은 5장 뒤 */,'p2c7house npc ira · npc ira'/* 앞뒤 장면이 갈라 쓰는 한 사람 */];
function audit(ALLOW){
  /* 그림 너비의 절반(px) */
  const W={portal:19,npc:14,way:22,mail:14,torch:8,lamp:16,pick:8,mark:8,brazier:24,quest:8};const out=[],errs=[];
  /* 종 · 조명대는 맵에 들어갈 때 붙는다 */
  for(const id in MAPS)if(MAPS[id].bells||MAPS[id].posts)loadMap(id);
  const quest={};for(const q in QUESTS)for(const st of [QUESTS[q]].concat(QUESTS[q].steps||[])){const n=st.need;if(!n||!n.type)continue;
    const add=(map,i,dx)=>{if(MAPS[map]){const p=qtSpot(map,i);(quest[map]=quest[map]||[]).push({k:'quest',n:q+'#'+i,r:p.r,x:p.x+dx});}};
    if(n.type==='defend'||n.type==='timed')add(n.map,n.at||0,0);if(n.type==='order')n.posts.forEach(i=>add(n.map,i,0));if(n.type==='gather')n.nodes.forEach(i=>add(n.map,i,10));
    if(n.type==='investigate')n.spots.forEach(s=>add(s[0],s[1],-10));if(n.type==='rescue')qxResSpots(n).forEach(i=>add(n.map,i,0));}
  let count=0;
  for(const id in MAPS){const m=MAPS[id];if(!m.grid)continue;count++;const L=[],put=(k,n,o)=>L.push({k,n,r:o.r,x:o.c*TS+8});
    for(const p of m.portals)put('portal',p.g2exit?'(다음 목적지)':p.rest?'(쉬는 문)':p.to,p);
    for(const n of m.npcs)put('npc',n.id,n);
    if(m.waypoint)put('way','',m.waypoint);const mb=mailSpotFor(m);if(mb)put('mail','',mb);if(m.lamp)put('lamp','',m.lamp);if(m.brazier)put('brazier','',m.brazier);
    for(const t of m.torches||[])put('torch',t.id,t);for(const t of m.picks||[])put('pick',t.id,t);for(const t of m.marks||[])put('mark',t.id,t);
    const nm=o=>(o.k+' '+o.n).trim(),say=s=>{if(!ALLOW.includes(s))out.push(s);};
    for(const o of L){const c=Math.floor(o.x/TS);if(nearRope(m,c,o.r))say(id+' '+nm(o)+' · 줄 @'+c+','+o.r);if(['portal','npc'].includes(o.k)&&m.grid[o.r][c]==='#')say(id+' '+nm(o)+' 벽 속 @'+c+','+o.r);}
    for(const o of quest[id]||[]){const c=Math.floor(o.x/TS);for(let y=o.r;y<=o.r+1;y++)for(let x=c-1;x<=c+1;x++)if('|H'.includes((m.grid[y]||[])[x]||'.')&&Math.abs(x*TS+8-o.x)<17){say(id+' '+nm(o)+' · 줄 @'+x+','+y);y=99;break;}
      for(const p of L)if(['portal','npc','way'].includes(p.k)&&Math.abs(p.x-o.x)<W[p.k]+W.quest&&Math.abs(p.r-o.r)<3)say(id+' '+nm(o)+' · '+nm(p));}
    for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(Math.abs(a.x-b.x)<W[a.k]+W[b.k]&&Math.abs(a.r-b.r)<3)say(id+' '+nm(a)+' · '+nm(b));}}
  return {count,out:[...new Set(out)]};}
let bad=0;for(const g of [1,2]){const run=H(g,g===2?{storage:H.unlock()}:{}),r=run.J('('+audit+')('+JSON.stringify(ALLOW)+')');
  console.log(g+'탄 · 맵 '+r.count+'장 · 겹침 '+r.out.length+'건');for(const s of r.out)console.log('  '+s);assert(r.count>200,'맵을 읽지 못했다');bad+=r.out.length;}
assert.strictEqual(bad,0,'겹친 배치가 있다');console.log('NO_OVERLAP_OK');
