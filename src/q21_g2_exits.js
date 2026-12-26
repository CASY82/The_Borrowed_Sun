/* ===== 2탄 이야기 맵 · 사냥터의 「다음 목적지」 문 (사용자 지적 2026-12-17: "퀘스트 진행 후에 길이 없는 경우가 2탄에도") =====
   2탄 이야기 맵 대부분은 장 안에서 박자(b.go)로만 옮겨 다니게 만들어져 보이는 문이 하나도 없었다(2부 1장 갑판 · 3부 6장 탑 등 60곳).
   장 끝 화면이나 「다음 장 준비」 창을 닫으면 지도 버튼 말고는 나갈 길이 안 보였다.
   → 맵마다 들머리 곁에 문 하나를 두고, 그 문이 지금 가야 할 곳(진행 중인 장 · 다음 장 준비 사냥터 · 쉬던 곳)으로 이어지게 한다.
   지금 있는 맵이 목적지이거나, 장면·보스 싸움 중이거나, 같은 곳으로 가는 문이 이미 있으면 숨긴다. */
const G2X_CACHE={};
function g2ExitDest(mid){
  if(typeof g2On!=='function'||!g2On()||!S.g2)return null;
  const k=mid+'|'+Math.floor(S.time*2);if(G2X_CACHE.k===k)return G2X_CACHE.v;
  const v=g2ExitDest0(mid);G2X_CACHE.k=k;G2X_CACHE.v=v;return v;}
function g2ExitDest0(mid){
  const here=chOf(mid);if(here&&here.g2&&!chDone(here.id)){const st=chs(here.id);if(st.running||st.bossOn)return null;}
  if(S.bossActive)return null;
  const cur=g2MainCh();let to=null,label='',go=null;
  if(!cur){const h=S.g2.home&&MAPS[S.g2.home]&&S.g2.home!==mid?S.g2.home:'g1c2rocks';to=h;label='쉬던 곳으로 · '+MAPS[h].name;go=()=>g2AtGo(h);}
  else if(g2GateOk(cur)){const n=g2ChDef(cur);to=g2ResumeMap(n).id;label='다음 목적지 · '+n.short+' 「'+n.title+'」';go=()=>{S.win=null;g2GoChapter(cur);};}
  else{const info=g2PrepInfo(cur),n=g2ChDef(cur);
    if(info){to=info.field.id;label='다음 장 준비 · '+info.field.name;}
    else{const bf=g2BestField();if(!bf)return null;to=bf;label='레벨 올리기 · '+MAPS[bf].name+' (다음 장 Lv '+g2GateLv(cur)+')';}
    go=()=>{S.win=null;g2FieldGo(to);};}
  /* 장 도중 지금 맵이 바로 하던 자리면, 매듭섬 마을로 나갔다 올 문이 된다 (사용자 요청 2026-12-23: 길 없는 맵) */
  if(to===mid&&cur&&here&&here.id===cur&&chDone('g1c2')){to='g1c2rocks';label='마을로 나가기 · '+MAPS[to].name.split(' · ').pop();go=()=>g2AtGo('g1c2rocks');}
  if(!to||!MAPS[to]||to===mid)return null;
  const m=MAPS[mid];for(const p of m.portals||[])if(!p.g2exit&&p.to===to&&!(p.hidden&&p.hidden()))return null;
  return {to,label,go};}
/* 들머리 곁에 바닥이 있고 다른 문 · 사람 · 줄 · 장 박자 자리와 겹치지 않는 칸 */
function g2ExitSpot(m){const G=m.grid,st=m.start||(m.portals[0]&&{c:m.portals[0].c,r:m.portals[0].r});if(!G||!st)return null;
  const busy=[];for(const p of m.portals)busy.push([p.c,p.r]);for(const n of m.npcs||[])busy.push([n.c,n.r]);
  for(const ch of CHAPTERS)for(const b of ch.beats||[]){const w=b.when||{};if(w.map===m.id&&w.at&&w.at.c!=null)busy.push([w.at.c,w.at.r]);}
  if(m.waypoint)busy.push([m.waypoint.c,m.waypoint.r]);if(m.mailbox)busy.push([m.mailbox.c,m.mailbox.r]);
  const ok=(c,r)=>c>1&&c<m.cols-2&&G[r]&&G[r][c]!=='#'&&G[r-1]&&G[r-1][c]!=='#'&&'#='.includes(G[r+1][c])&&!nearRope(m,c,r)&&!busy.some(([bc,br])=>Math.abs(bc-c)<3&&Math.abs(br-r)<3);
  for(const d of [2,3,-2,-3,4,-4,5,-5,6,-6,7,-7,8,-8,1,-1,0])if(ok(st.c+d,st.r))return {c:st.c+d,r:st.r};
  for(let d=9;d<40;d++)for(const s of [1,-1])if(ok(st.c+s*d,st.r))return {c:st.c+s*d,r:st.r};return null;}
function g2ExitMaps(){const L=new Set();for(const id of G2_CH){const ch=g2ChDef(id);for(const md of ch.maps||[])L.add(md.id);}
  if(typeof G2AT_F!=='undefined')for(const a of G2AT_F)L.add(a[0]);return [...L].filter(id=>MAPS[id]);}
for(const id of g2ExitMaps()){const m=MAPS[id];if(m.portals.some(p=>p.g2exit))continue;const sp=g2ExitSpot(m);if(!sp)continue;
  const door={c:sp.c,r:sp.r,to:id,label:'다음 목적지',g2exit:true};
  door.hidden=()=>{const d=g2ExitDest(id);if(!d)return true;door.to=d.to;door.label=d.label;return false;};
  m.portals.push(door);}
{const _ut=useThing;useThing=function(it){if(it&&it.k==='portal'&&it.p&&it.p.g2exit&&g2On()){const d=g2ExitDest0(M.id);if(!d)return;
    if(S.bossActive){toast('싸움이 끝난 뒤에 이동할 수 있다',1.6);return;}S.g2.combatT=0;d.go();return;}
  return _ut(it);};}
