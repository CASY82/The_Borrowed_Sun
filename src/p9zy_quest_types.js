/* 퀘스트 유형 확장 (1탄·2탄 공용 엔진) — 기획서 「퀘스트 다양화」 3절.
   호위 escort · 방어 defend · 제한 시간 timed · 채집 gather · 조사 investigate · 관찰 observe · 생포 capture · 현상금 bounty
   · 순서 퍼즐 order · 깨지기 쉬운 배달 fragile · 선택 분기 choice.
   자리 지정은 맵 스폰 번호(sp:i)를 쓴다 — 스폰 자리는 언제나 발판 위라서 맵마다 좌표를 따로 재지 않아도 된다.
   일시 상태(호위 체력·타이머·등불)는 저장하지 않는다. 맵을 나가면 그 시도는 처음부터. */
const QT={run:null,things:[],esc:null,def:null,tim:null,ord:null,obs:0,nodes:{},bounty:null};
function qtList(type){const out=[];for(const id in QUESTS){if(!qActive(id))continue;const q=QUESTS[id];if(!q.kind)continue;let need;try{need=qNeed(id);}catch(_){continue;}
  if(need&&need.type===type&&!qStepDone(id))out.push([id,need]);}return out;}
function qtSpot(map,i){const sp=(MAPS[map]&&MAPS[map].spawns)||[];const s=sp[((i%sp.length)+sp.length)%sp.length]||{c:10,r:10};/* 줄과 겹치면 같은 바닥의 옆 칸으로 비킨다 */const c=MAPS[map]?offRope(MAPS[map],s.c,s.r):s.c;return {c,r:s.r,x:c*TS+8,y:(s.r+1)*TS};}
function qtSet(id,n){const s=qSt(id);if(!s)return;const before=qStepDone(id);s.n=n;if(!before&&qStepDone(id)){if(!qAdvance(id)&&qLast(id))toast('퀘스트 「'+QUESTS[id].name+'」 완료 조건 달성 · '+qGoMsg(QUESTS[id]),3);save();}}
function qtMobsOf(map){const k={};for(const s of (MAPS[map]&&MAPS[map].spawns)||[]){const d=MOBS[s.mob];if(d&&!d.boss&&!d.elite)k[s.mob]=(k[s.mob]||0)+1;}return Object.keys(k).sort((a,b)=>k[b]-k[a]);}
function qtAtk(map){const ks=qtMobsOf(map);return ks.length?Math.max(...ks.map(k=>MOBS[k].atk||10)):10;}
/* 호위 길: 같은 높이(r)에 놓인 스폰 두 자리 중 가장 먼 쌍 — 의뢰인이 허공을 걷지 않게 */
function qtFloor(m,a,b,r){const row=m.grid&&m.grid[r+1];if(!row)return true;for(let c=a;c<=b;c++)if(!'#=|H'.includes(row[c]))return false;return true;}
function qtRoute(map){const m=MAPS[map],sp=(m&&m.spawns)||[];let best=[0,0],d0=-1,any=[0,0],a0=-1;for(let i=0;i<sp.length;i++)for(let j=0;j<sp.length;j++){if(sp[i].r!==sp[j].r)continue;const d=sp[j].c-sp[i].c;if(d>a0){a0=d;any=[i,j];}
    if(d>d0&&qtFloor(m,sp[i].c,sp[j].c,sp[i].r)){d0=d;best=[i,j];}}
  /* 바닥이 이어진 쌍이 짧으면 들머리(start)에서 바닥이 이어지는 데까지 걷는다 · 그것도 안 되면 예전처럼 가장 먼 쌍 */
  if(d0<12&&m&&m.start){const r=m.start.r,c=m.start.c+2;let e=c;while(e+1<m.cols-3&&qtFloor(m,e+1,e+1,r)&&m.grid[r][e+1]!=='#')e++;
    if(e-2-c>Math.max(12,d0))return [{c,r,x:c*TS+8,y:(r+1)*TS},{c:e-2,r,x:(e-2)*TS+8,y:(r+1)*TS}];}
  if(d0<=0)best=any;return [qtSpot(map,best[0]),qtSpot(map,best[1])];}
/* ── 맵 들어갈 때 준비 ── */
function qtSetup(){QT.esc=null;QT.def=null;QT.tim=null;QT.ord=null;QT.obs=0;
  for(const [id,n] of qtList('escort'))if(n.map===M.id){const [a,b]=qtRoute(M.id);const hp=Math.round(qtAtk(M.id)*14);QT.esc={id,n,x:a.x,y:a.y,tx:b.x,hp,hpMax:hp,face:1,fail:0,start:a};}
  for(const [id,n] of qtList('defend'))if(n.map===M.id){const p=qtSpot(M.id,n.at);const hp=Math.round(qtAtk(M.id)*16);QT.def={id,n,x:p.x,y:p.y,hp,hpMax:hp,on:false,t:0,wave:0};}
  for(const [id,n] of qtList('timed'))if(n.map===M.id){const p=qtSpot(M.id,n.at||0);QT.tim={id,n,x:p.x,y:p.y,on:false,t:0,k:0};}
  for(const [id,n] of qtList('order'))if(n.map===M.id){QT.ord={id,n,lit:[],posts:n.posts.map(i=>qtSpot(M.id,i))};}
  for(const [id,n] of qtList('bounty'))if(n.map===M.id&&!enemies.some(e=>e.qtb===id))qtSpawnBounty(id,n);}
{const _lm=loadMap;loadMap=function(id,from){_lm(id,from);try{qtSetup();}catch(e){console.error(e);}};}
/* ── 사람 그리기 (호위 의뢰인) ── */
function qtDrawPerson(id,x,y,face,walk){if(GameArt.has(id)){GameArt.draw(g,id,x,y+1,walk?'run':'idle',S.time,face);return;}
  const F=frames(id),img=F[(walk?'run':'idle')+(Math.floor(S.time*(walk?8:2))%4)]||F.idle0;if(img)draw(g,img,Math.round(x-CGX),Math.round(y-CGY+1),face<0);}
/* ── 매 틱 ── */
REG_TICKS.push(dt=>{if(S.state!=='play')return;const cx=P.x+P.w/2;
  /* 호위: 플레이어가 가까우면 걷고, 몹이 붙으면 다친다 */
  const E=QT.esc;if(E&&qActive(E.id)&&!qStepDone(E.id)){if(E.fail>0){E.fail-=dt;if(E.fail<=0){E.x=E.start.x;E.hp=E.hpMax;toast('의뢰인이 다시 길을 나선다',1.6);}}
    else{const near=Math.abs(cx-E.x)<130,dir=Math.sign(E.tx-E.x);E.walk=near&&Math.abs(E.tx-E.x)>4;if(E.walk){E.x+=dir*34*dt;E.face=dir||1;}
      for(const e of enemies){if(e.gone||e.spawnFx>0)continue;if(Math.abs(e.x+e.w/2-E.x)<20&&Math.abs(e.y+e.h-E.y)<40){E.hp-=(e.d.atk||10)*.35*dt;E.hurt=.15;}}
      if(E.hurt>0)E.hurt-=dt;
      if(E.hp<=0){E.fail=2.5;toast('의뢰인이 쓰러졌다 · 입구에서 다시 시작한다',2.4);}
      else if(Math.abs(E.tx-E.x)<6){qtSet(E.id,1);burst(E.x,E.y-20,'#ffe7a8',18,60);toast('「'+QUESTS[E.id].name+'」 무사히 데려다주었다',2.4);QT.esc=null;}}}
  /* 방어: 등불을 켜면 웨이브 */
  const D=QT.def;if(D&&D.on&&qActive(D.id)){D.t-=dt;D.wave-=dt;const ks=qtMobsOf(M.id);
    if(D.wave<=0&&ks.length){D.wave=D.n.every||3;for(const s of [-1,1]){const k=ks[Math.floor(Math.random()*Math.min(3,ks.length))];const e=mkMob(k,Math.floor((D.x+s*170)/TS),Math.floor(D.y/TS)-1,null);e.temp=true;e.face=-s;e.hpShow=3;e.qtDef=true;enemies.push(e);}}
    for(const e of enemies){if(e.gone||!e.qtDef)continue;const dx=D.x-(e.x+e.w/2);if(Math.abs(dx)>14)e.x+=Math.sign(dx)*(e.d.spd||40)*.5*dt;else{D.hp-=(e.d.atk||10)*.5*dt;D.hurt=.15;}}
    if(D.hurt>0)D.hurt-=dt;
    if(D.hp<=0){D.on=false;D.hp=D.hpMax;for(const e of enemies)if(e.qtDef&&!e.gone){e.gone=true;e.dis=.5;}toast('등불이 꺼졌다 · 다시 켜서 지켜 보자 ('+KT.use+')',2.6);}
    else if(D.t<=0){D.on=false;for(const e of enemies)if(e.qtDef&&!e.gone){e.gone=true;e.dis=.5;}qtSet(D.id,1);toast('「'+QUESTS[D.id].name+'」 끝까지 지켜냈다',2.6);S.flash=.15;}}
  /* 제한 시간 */
  const T=QT.tim;if(T&&T.on&&qActive(T.id)){T.t-=dt;if(T.k>=T.n.n){T.on=false;qtSet(T.id,T.n.n);toast('「'+QUESTS[T.id].name+'」 시간 안에 해냈다',2.4);}
    else if(T.t<=0){T.on=false;toast('시간이 다 됐다 · '+T.k+'/'+T.n.n+' · 표식에서 다시 ('+KT.use+')',2.6);}}
  /* 관찰: 대상 몹 곁에 머문다 */
  for(const [id,n] of qtList('observe')){if(n.map!==M.id)continue;for(const e of enemies)if(!e.gone&&qtObsMatch(e,n))e.g2noTarget=true;/* 2탄 동료가 관찰 대상을 치지 않게 */const near=enemies.some(e=>!e.gone&&qtObsMatch(e,n)&&Math.hypot(e.x+e.w/2-cx,e.y-P.y)<80);
    if(near){const s=qSt(id);s.obs=(s.obs||0)+dt;const v=Math.min(n.n,Math.floor(s.obs));if(v!==(s.n||0))qtSet(id,v);}}
  /* 채집 지점 다시 자람 */
  for(const k in QT.nodes)if(QT.nodes[k]>0)QT.nodes[k]-=dt;
});
function qtObsMatch(e,n){return n.mob?(Array.isArray(n.mob)?n.mob.includes(e.kind):e.kind===n.mob):(n.fam?e.d.bz===n.fam:true);}
/* 처치: 제한 시간 카운트 · 관찰 대상 처치 시 초기화 · 현상금 · 생포 아닌 처치 */
{const _hv=harvest;harvest=function(e,full){const was=e.gone;_hv(e,full);if(was||!e)return;
  const T=QT.tim;if(T&&T.on&&M.id===T.n.map&&!e.temp)T.k++;
  for(const [id,n] of qtList('observe'))if(n.map===M.id&&qtObsMatch(e,n)&&!e.qtCaught){const s=qSt(id);if((s.obs||0)>0){s.obs=0;qtSet(id,0);toast('관찰하던 것을 잡아 버렸다 · 기록을 처음부터',2.2);}}
  if(e.qtb&&qActive(e.qtb))qtSet(e.qtb,1);};}
/* ── F 상호작용 ── */
function qtThings(){const out=[];
  if(QT.def&&!QT.def.on&&qActive(QT.def.id)&&!qStepDone(QT.def.id))out.push({k:'qtDef',x:QT.def.x,y:QT.def.y-14});
  if(QT.tim&&!QT.tim.on&&qActive(QT.tim.id)&&!qStepDone(QT.tim.id))out.push({k:'qtTim',x:QT.tim.x,y:QT.tim.y-14});
  if(QT.ord&&qActive(QT.ord.id))QT.ord.posts.forEach((p,i)=>{if(!QT.ord.lit.includes(i))out.push({k:'qtOrd',i,x:p.x,y:p.y-14});});
  for(const [id,n] of qtList('gather'))if(n.map===M.id)n.nodes.forEach(i=>{const key=id+':'+i;if(!(QT.nodes[key]>0)){const p=qtSpot(M.id,i);out.push({k:'qtGat',id,key,x:p.x+10,y:p.y-8});}});
  for(const [id,n] of qtList('investigate')){const s=qSt(id);s.got=s.got||[];n.spots.forEach(([map,i,line],j)=>{if(map===M.id&&!s.got.includes(j)){const p=qtSpot(map,i);out.push({k:'qtInv',id,j,line,x:p.x-10,y:p.y-8});}});}
  for(const [id,n] of qtList('capture'))if(n.map===M.id)for(const e of enemies){if(e.gone||e.boss||e.temp||e.qtb)continue;if(e.hp<e.hpMax*.3)out.push({k:'qtCap',id,e,x:e.x+e.w/2,y:e.y+e.h/2});}
  return out;}
{const _nt=nearThings;nearThings=function(){const old=_nt();const cx=P.x+P.w/2,cy=P.y+P.h/2;let best=old,dist=old?Math.hypot(old.x-cx,old.y-cy):30;
  for(const t of qtThings()){const d=Math.hypot(t.x-cx,t.y-cy);if(d<dist){dist=d;best=t;}}return best;};}
{const _ut=useThing;useThing=function(it){if(!it||!/^qt/.test(it.k))return _ut(it);
  if(it.k==='qtDef'){const D=QT.def;D.on=true;D.t=D.n.sec;D.wave=.5;D.hp=D.hpMax;toast('등불을 켰다 · '+D.n.sec+'초 동안 지켜라',2.4);S.flash=.1;return;}
  if(it.k==='qtTim'){const T=QT.tim;T.on=true;T.t=T.n.sec;T.k=0;toast('시작 · '+T.n.sec+'초 안에 '+T.n.n+'마리',2.2);return;}
  if(it.k==='qtOrd'){const O=QT.ord,want=O.n.seq[O.lit.length];burst(it.x,it.y-6,'#ffd25a',10,50);
    if(it.i===want){O.lit.push(it.i);if(O.lit.length===O.n.seq.length){qtSet(O.id,1);toast('「'+QUESTS[O.id].name+'」 불빛이 이어졌다',2.6);S.flash=.2;QT.ord=null;}else toast('불이 붙었다 ('+O.lit.length+'/'+O.n.seq.length+')',1.2);}
    else{O.lit=[];toast('순서가 틀렸다 · 불이 모두 꺼졌다',2);}return;}
  if(it.k==='qtGat'){QT.nodes[it.key]=25;const s=qSt(it.id),n=qNeed(it.id);burst(it.x,it.y,n.col||'#c8f08a',10,50);qtSet(it.id,Math.min(qN(n),(s.n||0)+1));toast((n.what||'채집')+' '+Math.min(qN(n),s.n)+'/'+qN(n),1.2);return;}
  if(it.k==='qtInv'){const s=qSt(it.id);s.got.push(it.j);talk('','조사',[].concat(it.line));qtSet(it.id,s.got.length);return;}
  if(it.k==='qtCap'){const e=it.e;e.qtCaught=true;e.noReward=true;e.gone=true;e.dis=.6;if(e.sp)e.sp.timer=M.noRespawn?1e9:M.field?(M.regen||5):7;/* 거둠과 같이 그 자리가 다시 차게 */burst(e.x+e.w/2,e.y+e.h/2,'#ffe7a8',20,70);const s=qSt(it.id);qtSet(it.id,Math.min(qN(qNeed(it.id)),(s.n||0)+1));toast('생포했다 '+s.n+'/'+qN(qNeed(it.id)),1.6);return;}};}
/* ── 현상금: 하루마다 사냥터가 바뀌는 「이름 붙은 몹」 ── */
function qtSpawnBounty(id,n){const ks=qtMobsOf(n.map);if(!ks.length)return;const ref=ks[0],nid=ref+'_qtb';
  if(!MOBS[nid]){const d=MOBS[ref];MOBS[nid]=Object.assign({},d,{id:nid,name:'현상수배 · '+(n.title||'긴 이름의')+' '+d.name,hp:Math.round(d.hp*7),xp:Math.round(d.xp*6),s:(d.s||1)*1.35,elite:true,drops:(d.drops||[]).map(([i,p])=>[i,Math.min(1,p*4)])});}
  const p=qtSpot(n.map,Math.floor(((MAPS[n.map].spawns||[]).length)/2));const e=mkMob(nid,p.c,p.r,null);e.qtb=id;e.hpShow=99;e.face=-1;enemies.push(e);toast('현상수배 몹이 이 사냥터에 있다 · '+MOBS[nid].name,2.6);}
function qtBountyRefresh(ids,fields,titles){S.qtb=S.qtb||{};const day=dayKey();if(S.qtb.day!==day){S.qtb={day,maps:{}};}
  const pool=fields().filter(m=>MAPS[m]&&qtMobsOf(m).length);ids.forEach((id,i)=>{let m=S.qtb.maps[id];const st=qSt(id);if(st&&st.st==='on'&&st.bmap)m=st.bmap;
    if(!m||!MAPS[m]){m=pool.length?pool[(bzHash(day+id))%pool.length]:null;S.qtb.maps[id]=m;}if(m){QUESTS[id].need.map=m;QUESTS[id].need.title=titles[(bzHash(day+id+'t'))%titles.length];QUESTS[id].name='현상금 · '+MAPS[m].name.split(' · ').pop();}});}
/* ── 깨지기 쉬운 배달 ── */
{const _hp=hurtPlayer;hurtPlayer=function(d,fx,un,ev){const inv=P.inv>0||P.dashT>0,ch=A(),hp0=ch&&ch.hp;_hp(d,fx,un,ev);if(inv||!ch||!(ch.hp<hp0))return;/* 회피(MISS)·막힘은 금이 가지 않는다 · 맞아 쓰러져도(상태 dead) 한 번은 센다 */
  for(const [id,n] of qtList('fragile')){const s=qSt(id);if(!s.jar)continue;s.hits=(s.hits||0)+1;if(s.hits>=n.hits){s.jar=false;toast(n.what+'이(가) 깨졌다 · '+NPCNAME[QUESTS[id].npc]+'에게 다시 받아야 한다',2.8);}else toast(n.what+' 금이 갔다 '+s.hits+'/'+n.hits,1.4);}};}
function qtTalk(id){
  for(const [qid,n] of qtList('fragile')){const s=qSt(qid),q=QUESTS[qid];
    if(id===n.to&&s.jar){s.jar=false;qtSet(qid,1);talk(id,NPCNAME[id],[].concat(n.say||['고마워요. 한 방울도 안 흘렸네.']));return true;}
    if(id===q.npc&&!s.jar){s.jar=true;s.hits=0;talk(id,NPCNAME[id],['새 '+n.what+'이에요. '+n.hits+'번 맞으면 깨져요. '+(NPCNAME[n.to]||'받는 사람')+'에게 부탁해요.']);return true;}}
  /* 선택 분기 */
  for(const [qid,n] of qtList('choice'))if(id===n.npc){const q=QUESTS[qid];talk(id,NPCNAME[id],[].concat(n.ask),n.options.map((o,i)=>({label:o.label,fn:()=>{qSt(qid).pick=i;qtSet(qid,1);later(.05,()=>talk(id,NPCNAME[id],[].concat(o.say)));}})));return true;}
  return false;}
/* 의뢰 게시판처럼 받을 의뢰가 많으면(기본 대화는 4개까지만 보임) 3개씩 넘겨 본다 */
function qtBoard(id,page){const L=qAvailList(id),per=3,pages=Math.ceil(L.length/per);page=((page%pages)+pages)%pages;const q0=QUESTS[L[0]];
  talk(id,NPCNAME[id],[(q0.hello||'무슨 일로 왔어?')+' ('+(page+1)+'/'+pages+')'],L.slice(page*per,page*per+per).map(k=>({label:'「'+QUESTS[k].name+'」',fn:()=>later(0.05,()=>offerQuest(id,k))}))
    .concat([{label:'다음 ▶',fn:()=>later(0.05,()=>qtBoard(id,page+1))},{label:'그만두기',fn:()=>{}}]));}
{const _nt=npcTalk;npcTalk=function(id){if(qtTalk(id))return;const ch=chOf(M.id),beat=ch&&ch.beats.some(b=>(b.when||{}).talk===id&&beatReady(ch,b));const qs=!beat&&!qHasTalk(id)&&npcQuestState(id);if(qs&&qs.mark==='!'&&qNew(qs.q)&&qAvailList(id).length>4){qtBoard(id,0);return;}_nt(id);};}
{const _ac=qAccept;qAccept=function(qid){_ac(qid);const q=QUESTS[qid],s=qSt(qid);if(!q||!s)return;let n;try{n=qNeed(qid);}catch(_){return;}
  if(n.type==='fragile'){s.jar=true;s.hits=0;}if(n.type==='bounty'){s.bmap=n.map;}if(n.type==='observe')s.obs=0;if(MAPS[n.map]&&M.id===n.map)qtSetup();};}
/* 선택 보상: 고른 쪽 보상으로 */
{const _cq=completeQuest;completeQuest=function(qid){const q=QUESTS[qid],s=qSt(qid);if(q&&q.choiceRewards&&s&&s.pick!=null){const keep=q.reward;q.reward=q.choiceRewards[s.pick]||keep;try{_cq(qid);}finally{q.reward=keep;}if(q.choiceAfter)q.choiceAfter(s.pick);return;}return _cq(qid);};}
/* ── 그리기 ── */
{const _rw=renderWorld;renderWorld=function(){_rw();const cam=S.cam;
  const E=QT.esc;if(E&&E.fail<=0&&qActive(E.id)){if(E.hurt>0)g.globalAlpha=.6;qtDrawPerson(E.n.who,E.x-cam.x,E.y-cam.y,E.face,E.walk);g.globalAlpha=1;
    const w=24,x=Math.round(E.x-cam.x-w/2),y=Math.round(E.y-cam.y-44);g.fillStyle='#1a1208';g.fillRect(x-1,y-1,w+2,4);g.fillStyle='#6ad06a';g.fillRect(x,y,Math.round(w*Math.max(0,E.hp)/E.hpMax),2);
    const fx=Math.round(E.tx-cam.x);g.fillStyle='rgba(255,226,140,0.5)';g.fillRect(fx-1,Math.round(E.y-cam.y-40),2,40);g.fillStyle='#ffd25a';g.fillRect(fx,Math.round(E.y-cam.y-40),8,5);}
  const D=QT.def;if(D&&qActive(D.id)){const X=Math.round(D.x-cam.x),Y=Math.round(D.y-cam.y);g.fillStyle='#3a2a1a';g.fillRect(X-1,Y-22,3,22);g.fillStyle='#5a4a3a';g.fillRect(X-5,Y-28,11,8);
    const on=D.on,fl=Math.sin(S.time*10);g.fillStyle=on?(D.hurt>0?'#ff6a4a':'#ffd25a'):'#4a4a52';g.fillRect(X-3,Y-27,7,6);if(on){g.fillStyle=`rgba(255,220,120,${.18+.06*fl})`;g.beginPath();g.arc(X,Y-24,26,0,7);g.fill();}
    if(on){const w=30,x=X-w/2,y=Y-36;g.fillStyle='#1a1208';g.fillRect(x-1,y-1,w+2,4);g.fillStyle='#ffd25a';g.fillRect(x,y,Math.round(w*Math.max(0,D.hp)/D.hpMax),2);}}
  const T=QT.tim;if(T&&qActive(T.id)&&!qStepDone(T.id)){const X=Math.round(T.x-cam.x),Y=Math.round(T.y-cam.y);g.fillStyle='#5a3a1a';g.fillRect(X,Y-26,2,26);g.fillStyle=T.on?'#ff6a4a':'#ffd25a';g.fillRect(X+2,Y-26,10,6);}
  const O=QT.ord;if(O&&qActive(O.id))O.posts.forEach((p,i)=>{const X=Math.round(p.x-cam.x),Y=Math.round(p.y-cam.y),lit=O.lit.includes(i);g.fillStyle='#4a4a52';g.fillRect(X-4,Y-16,9,16);g.fillStyle='#6a6a76';g.fillRect(X-6,Y-18,13,3);
    g.fillStyle=lit?'#ffd25a':'#2a2a30';g.fillRect(X-3,Y-24,7,6);if(lit){g.fillStyle='rgba(255,220,120,0.25)';g.beginPath();g.arc(X,Y-21,12,0,7);g.fill();}g.fillStyle='#e8e0c8';g.font='bold 6px '+F;g.textAlign='center';g.fillText(O.n.marks?O.n.marks[i]:String(i+1),X,Y-6);g.textAlign='left';});
  for(const t of qtThings()){const X=Math.round(t.x-cam.x),Y=Math.round(t.y-cam.y);
    if(t.k==='qtGat'){const c=(qNeed(t.id).col)||'#c8f08a';g.fillStyle='#2a4a1a';g.fillRect(X-1,Y,2,8);g.fillStyle=c;g.fillRect(X-4,Y-3,3,3);g.fillRect(X+1,Y-5,3,3);g.fillRect(X-1,Y-7,2,3);if(Math.sin(S.time*5+X)>.6){g.fillStyle='#ffffff';g.fillRect(X+3,Y-8,1,1);}}
    if(t.k==='qtInv'){const a=.5+.4*Math.sin(S.time*4+X);g.fillStyle=`rgba(255,236,170,${a})`;g.fillRect(X-3,Y+2,6,2);g.fillRect(X-1,Y-2,2,6);g.fillStyle='#ffffff';g.fillRect(X,Y,1,1);}
    if(t.k==='qtCap'){g.strokeStyle=`rgba(255,231,168,${.5+.4*Math.sin(S.time*8)})`;g.beginPath();g.arc(X,Y,Math.max(t.e.w,t.e.h)*.7,0,7);g.stroke();g.fillStyle='#ffe7a8';g.font='bold 7px '+F;g.textAlign='center';g.fillText(KT.use+' 생포',X,Y-t.e.h*.7-3);g.textAlign='left';}}};}
{const _hud=drawCh4HUD;drawCh4HUD=function(){_hud();if(S.win)return;/* 창이 열리면 제목 줄을 덮지 않는다 */const L=[];const E=QT.esc;if(E&&qActive(E.id))L.push('호위 · '+QUESTS[E.id].name+' · 의뢰인 '+Math.max(0,Math.round(E.hp/E.hpMax*100))+'%'+(E.walk?'':' · 가까이 가면 따라온다'));
  const D=QT.def;if(D&&qActive(D.id)&&!qStepDone(D.id))L.push(D.on?'방어 · 남은 시간 '+Math.ceil(D.t)+'초 · 등불 '+Math.max(0,Math.round(D.hp/D.hpMax*100))+'%':'방어 · 등불 앞에서 '+KT.use+'로 시작');
  const T=QT.tim;if(T&&qActive(T.id)&&!qStepDone(T.id))L.push(T.on?'제한 시간 · '+Math.ceil(T.t)+'초 · '+T.k+'/'+T.n.n:'제한 시간 · 깃발에서 '+KT.use+'로 시작 ('+T.n.sec+'초 '+T.n.n+'마리)');
  const O=QT.ord;if(O&&qActive(O.id))L.push('불 잇기 · '+O.n.hint+' ('+O.lit.length+'/'+O.n.seq.length+')');
  for(const [id,n] of qtList('observe'))if(n.map===M.id)L.push('관찰 · '+n.what+' 곁에 머물기 '+(qSt(id).n||0)+'/'+n.n+'초 (잡지 말 것)');
  for(const [id,n] of qtList('fragile')){const s=qSt(id);L.push('배달 · '+n.what+(s.jar?' 금 '+(s.hits||0)+'/'+n.hits:' 깨짐 → '+NPCNAME[QUESTS[id].npc]));}
  for(const [id,n] of qtList('capture'))if(n.map===M.id)L.push('생포 · 체력 30% 아래에서 '+KT.use+' '+(qSt(id).n||0)+'/'+qN(n));
  if(typeof qxHudLines==='function')L.push(...qxHudLines());/* p9zy3 새 유형 */
  L.slice(0,3).forEach((t,i)=>{const w=Math.min(440,t.length*10+26);const y=40+i*20;rr(UW/2-w/2,y,w,18,7,'rgba(26,18,8,0.78)');txt(t,UW/2,y+13,11,'#fff0c8','center','800');});};}
/* 퀘스트 창 진행 문구 */
const QT_KIND={escort:'호위',defend:'방어',timed:'제한 시간',gather:'채집',investigate:'조사',observe:'관찰',capture:'생포',bounty:'현상금',order:'불 잇기',fragile:'배달',choice:'선택'};
function qtMake(o){/* 공용 정의 도우미: o = {id,name,npc,lv,need,start,prog,done,k(경험치 배율),items,choice*, repeat} */
  const hard=['escort','defend','timed','bounty'].includes(o.need.type)?1.3:1;
  QUESTS[o.id]=Object.assign({kind:o.repeat==='daily'?'daily':'side',npc:o.npc,name:o.name,preLv:o.lv,need:o.need,start:[].concat(o.start),prog:o.prog,done:[].concat(o.done),
    hello:o.hello||'의뢰 게시판이에요. 오늘 붙은 의뢰를 골라 보세요.',open:()=>S.lv<=o.lv+(o.span||40)&&(!o.open||o.open()),
    reward:{xp:{k:(o.k||.3)*hard},coin:()=>Math.round(S.lv*70*hard),items:o.items||[]}},o.repeat?{repeat:o.repeat,again:{xp:{k:(o.k||.3)*hard*.5},coin:()=>Math.round(S.lv*40),items:[]}}:{},o.extra||{});
  QUESTS[o.id].tag=QT_KIND[o.need.type]||'';return QUESTS[o.id];}
