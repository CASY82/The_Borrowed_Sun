/* ===== 1탄 장 도중 마을을 오가는 문 (사용자 요청 2026-12-23: "플레이가 막힘이 없는지 … 포탈 다시 넣고") =====
   장 안의 맵 대부분은 박자(b.go)로만 옮겨 가서, 장 도중에는 보이는 문이 하나도 없는 맵이 많았다.
   쉬는 곳(home)까지 그런 맵이면 쓰러져도 같은 자리에서 일어나 물약도 못 사고 사냥터에도 못 갔다(12장 1차 각성 관문 포함).
   → 진행 중인 장의 맵마다 마지막으로 들른 마을로 나가는 문을, 마을마다 하던 자리로 돌아오는 문을 둔다. */
if(!XKEYS.includes('restVil'))XKEYS.push('restVil');
{const _lm=loadMap;loadMap=function(id,from){_lm(id,from);if(VILLAGE_IDS.includes(id))S.restVil=id;};}
/* 지금 하고 있는 장 */
function restChapter(){return CHAPTERS.find(ch=>!ch.g2&&!chDone(ch.id)&&(!ch.prev||chDone(ch.prev)))||null;}
/* 그 장에서 다음 박자가 일어나는 맵 */
function restResumeMap(ch){let cur=ch.maps[0].id;
  for(const b of ch.beats){const w=b.when||{};cur=w.map||cur;if(!bDone(ch.id,b.id))return cur;if(b.go)cur=b.go.map;}
  return cur;}
function restVillage(){const seen=S.visitedVillages||{};if(S.restVil&&MAPS[S.restVil])return S.restVil;
  let v='inkgol';for(const ch of CHAPTERS)if(!ch.g2)for(const m of ch.maps)if(seen[m.id]&&VILLAGE_IDS.includes(m.id))v=m.id;return v;}
function restLinked(m,to,door){return m.portals.some(p=>p!==door&&p.to===to&&!(p.hidden&&p.hidden()));}
function restDoor(m,label,dest){const st=m.start||m.waypoint||m.portals[0];if(!st)return;const sp=rvSpot(m,st.c+3,st.r);if(!sp)return;
  const door={c:sp.c,r:sp.r,to:m.id,label,rest:true};
  door.hidden=()=>{const to=dest();if(!to||to===m.id||!MAPS[to]||restLinked(m,to,door))return true;door.to=to;door.label=label+MAPS[to].name;return false;};
  addEntry(m.id,door);}
for(const ch of CHAPTERS){if(ch.g2)continue;for(const md of ch.maps){const m=MAPS[md.id];if(m.waypoint)continue;
  restDoor(m,'마을로 나가기 · ',()=>{const st=chs(ch.id);return restChapter()===ch&&!st.running&&!st.bossOn&&!S.bossActive?restVillage():null;});}}
for(const id of VILLAGE_IDS)restDoor(MAPS[id],'하던 이야기로 · ',()=>{const ch=restChapter();if(!ch||!chs(ch.id).started)return null;const st=chs(ch.id);return st.running||st.bossOn||S.bossActive?null:restResumeMap(ch);});
/* 사냥 세계에서 「이야기로 돌아가기」: 장의 home이 아니라 다음 장면이 일어나는 맵으로 보낸다.
   다음 장을 시작하기 전에 다녀오면 home이 시작 맵을 건너뛴 곳(예: 3부 5장 뼈배 만)이라 시작 장면에 갈 길이 없어 이야기가 멈췄다 */
storyHome=function(){const ch=restChapter();if(!ch)return 'town';
  if(ch.id==='c12'&&!chs('c12').started&&!aw1Both())return ch.home;/* 1차 각성 관문은 그대로 지난다 */
  return restResumeMap(ch)||ch.home||'town';};
