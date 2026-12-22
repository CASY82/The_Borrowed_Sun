/* 서브 퀘스트 더하기 (1탄·2탄 공용) — 2026-12-11 사용자 요청 「서브 퀘스트 다양하게, 주문서 보상, 반복 퀘스트 더」.
   ① 새 주문서 둘: 되셈 주문서(타 버린 칸 하나를 되돌림) · 주문서 꾸러미(열면 주문서 여러 장)
   ② 보상 굴림: reward.roll=[[pool,n,chance]] — pool은 sc100/sc60/sc30(그 등급 주문서 아무거나)이나 아이템 id
   ③ 새 유형 넷: 표식 사냥 mark · 흠 없이 nohit · 길 잃은 사람 찾기 rescue · 급한 전갈 rush
   ④ 반복 의뢰 묶음 qxRepeatSet: 사냥터가 날마다 바뀌는 반복 의뢰 9종 + 오늘의 장부(일일) + 이번 주 장부(주간)
   그 장(1탄·2탄)의 퀘스트 정의는 p9zy4_quests_more_sun1(1탄)·q18b_g2_quests_more(2탄). */

/* ── ① 새 주문서 ── */
ITEMS.sc_redo={name:'되셈 주문서',type:'use',icon:'scroll',color:['#f6efff','#b08ae8','#4a2a7a'],price:0,sell:3000,redo:true,
  desc:'타 버린 주문서 칸 하나를 되돌린다 · 성공 70% · 실패해도 장비는 그대로 · 인벤토리 「소비」에서 클릭해 착용 장비에 바른다'};
ITEMS.sc_pack={name:'주문서 꾸러미',type:'use',icon:'scroll',color:['#fff8e0','#e8b84a','#7a5208'],price:0,sell:2000,pack:true,
  desc:'끈을 풀면 주문서가 나온다 · 100% 두 장 · 60% 한 장 · 넷에 하나는 30% 한 장 더 · 소비 탭에서 클릭'};
const QX_REDO_P=70;
function qxScPick(p){const l=SC_IDS.filter(id=>ITEMS[id].scroll.p===p);return l[Math.floor(Math.random()*l.length)];}
function qxOpenPack(){if(scHave('sc_pack')<=0)return;scUse('sc_pack');const got=[qxScPick(100),qxScPick(100),qxScPick(60)];if(Math.random()<.25)got.push(qxScPick(30));
  for(const id of got)addItem(id,1);burst(P.x+5,P.y+4,'#ffd25a',22,90);toast('꾸러미를 풀었다 · '+got.map(id=>ITEMS[id].name).join(', '),3);logMsg('주문서 꾸러미 · '+got.map(id=>ITEMS[id].name).join(', '),'#ffe08a');save();}
function qxRedoApply(t){const x0=enGet(t);if(!x0||scHave('sc_redo')<=0)return;const burnt=scN(x0)-scOk(x0);if(burnt<=0){toast('타 버린 칸이 없다');return;}
  scUse('sc_redo');const it=ITEMS[iid(x0)];
  if(Math.random()*100<QX_REDO_P){const x=Object.assign({},x0,{scN:scN(x0)-1});if(x.sc)x.sc=Object.assign({},x.sc);if(t.bag!=null)S.inv.equip[t.bag]=x;else{C[t.who].eq[t.slot]=x;calc(C[t.who]);}
    burst(P.x+5,P.y+4,'#b08ae8',24,100);toast('되셈 성공 · '+it.name+' 남은 칸 '+(scMax(x)-scN(x))+'번',2.6);logMsg('되셈 주문서 성공 · '+it.name,'#d8c0ff');}
  else toast('되셈이 셈을 놓쳤다 · 장비는 그대로',2.4);save();}
{const _up=usePotion;usePotion=function(id){const it=ITEMS[id];
  if(it&&it.pack){qxOpenPack();return;}
  if(it&&it.redo){if(S.win==='inv')S.scPick={sid:id};else toast('인벤토리 소비 탭에서 되셈 주문서를 클릭하자');return;}
  return _up(id);};}
{const _dp=drawScrollPick;drawScrollPick=function(){const pk=S.scPick;if(!pk||!ITEMS[pk.sid]||!ITEMS[pk.sid].redo)return _dp();
  if(S.win!=='inv'||scHave(pk.sid)<=0){S.scPick=null;return;}
  const ch=A(),slots=EQ_SLOTS.filter(([sl])=>ch.eq[sl]);const x=150,y=80,w=370,h=88+Math.max(1,slots.length)*54;panel(x,y,w,h,'되셈 주문서 · '+ch.name);btn(x+w-32,y+3,28,26,'×',()=>{S.scPick=null;});
  drawIcon(pk.sid,x+14,y+40,2);txtFit(ITEMS[pk.sid].name+' ×'+scHave(pk.sid),x+52,y+56,300,13,'#3a2a10','900');txt('타 버린 칸 하나를 되돌린다 · 성공 '+QX_REDO_P+'%',x+52,y+72,10,'#7a6a50','left','700');
  if(!slots.length)txt('착용한 장비가 없다',x+20,y+110,12,'#a89a80','left','600');
  slots.forEach(([sl,sn],i)=>{const e=ch.eq[sl],burnt=scN(e)-scOk(e),cy=y+84+i*54,t={who:ch.id,slot:sl};
    rr(x+12,cy,w-24,48,6,burnt?'#f6efff':'#efe6d6',burnt?'#b8a0d8':'#b8a890');drawIcon(iid(e),x+18,cy+8,2);
    txtFit(enName(e),x+56,cy+20,200,12,'#3a2a10','800');txt(sn+' · 탄 칸 '+burnt+' · 남은 '+(scMax(e)-scN(e))+'칸',x+56,cy+37,10,burnt?'#5a3a80':'#a89a80','left','600');
    btn(x+w-86,cy+12,70,26,burnt?'되돌리기':'탄 칸 없음',()=>qxRedoApply(t),false,!burnt);});};}
/* 그림: 32칸 캔버스에 직접 — 되셈은 말린 종이 + 되도는 화살 + 자주 봉랍, 꾸러미는 세 장을 노끈으로 묶음 */
const QX_ART=new Image();{const ready=new Promise(r=>{QX_ART.onload=r;QX_ART.onerror=()=>{if(typeof GameArt!=='undefined')GameArt.errors.push('scroll-quest-v1.png');r();};});QX_ART.src='./assets/scroll-quest-v1.png';if(typeof GameArt!=='undefined')GameArt.ready=Promise.all([GameArt.ready,ready]);}
/* 그림 시트(tools/gen-quest-scrolls.py, 256칸 2개)를 쓰고, 못 읽으면 아래 캔버스 그림으로 */
{const _ic=icon,AX={};icon=function(id){if((id!=='sc_redo'&&id!=='sc_pack')||!QX_ART.naturalWidth)return _ic(id);if(AX[id])return AX[id];const c=mkC(32,32),w=QX_ART.naturalWidth/2;c.getContext('2d').drawImage(QX_ART,id==='sc_redo'?0:w,0,w,QX_ART.naturalHeight,0,0,32,32);return AX[id]=c;};}
{const _ic=icon,CX={};icon=function(id){if((id!=='sc_redo'&&id!=='sc_pack')||QX_ART.naturalWidth)return _ic(id);if(CX[id])return CX[id];const c=mkC(32,32),x=c.getContext('2d'),R=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};
  const roll=(ox,oy,paper,edge,seal)=>{R('#6a4a22',ox+3,oy+3,18,20);R(paper,ox+4,oy+3,16,20);R(edge,ox+4,oy+3,16,2);R('#c8a870',ox+1,oy+2,4,22);R('#c8a870',ox+19,oy+2,4,22);R('#a8885a',ox+1,oy+23,4,2);R('#a8885a',ox+19,oy+23,4,2);R('#e8d8b0',ox+2,oy+3,1,20);R('#e8d8b0',ox+20,oy+3,1,20);
    for(let i=0;i<3;i++)R('#b8a070',ox+7,oy+8+i*3,10,1);if(seal){R(seal[0],ox+9,oy+18,6,5);R(seal[1],ox+10,oy+18,4,3);R('#ffffff',ox+10,oy+18,1,1);}};
  if(id==='sc_redo'){roll(4,2,'#fbf4ff','#e8dcf8',['#4a2a7a','#b08ae8']);x.strokeStyle='#7a4ac8';x.lineWidth=2;x.beginPath();x.arc(16,13,5,Math.PI*.15,Math.PI*1.75);x.stroke();R('#7a4ac8',19,6,4,2);R('#7a4ac8',21,6,2,4);}
  else{roll(1,6,'#f8ecd0','#e8d4a8',null);roll(8,4,'#f4f8ff','#dce8f8',['#2a5a1a','#7ac86a']);roll(13,2,'#fff4e8','#f8e0c0',['#7a3a08','#ff9a3a']);R('#8a5a20',2,19,28,3);R('#c89a4a',2,19,28,1);R('#e8b84a',14,17,5,7);R('#fff0b0',15,18,2,2);}
  return CX[id]=c;};}

/* ── ② 보상 굴림 + 수락 창 보상 미리보기 ── */
function qxRoll(R){if(!R||!R.roll)return;R._base=R._base||(R.items||[]).slice();const out=R._base.slice();
  for(const [pool,n,ch] of R.roll){if(ch!=null&&Math.random()>=ch)continue;for(let i=0;i<(n||1);i++){const id=/^sc(100|60|30)$/.test(pool)?qxScPick(+pool.slice(2)):pool;const e=out.find(o=>o[0]===id);if(e)e[1]++;else out.push([id,1]);}}
  R.items=out;}
function qxUnroll(R){if(R&&R._base){R.items=R._base;delete R._base;}}
{const _cq=completeQuest;completeQuest=function(qid){const q=QUESTS[qid];if(!q)return _cq(qid);const Rs=[q.reward,q.again].concat(q.choiceRewards||[]).filter(Boolean);
  const was=qSt(qid)&&qSt(qid).st;Rs.forEach(qxRoll);try{_cq(qid);}finally{Rs.forEach(qxUnroll);}if(was==='on'&&qSt(qid).st==='done'&&q.rwSet)qrwBump();};}
function qxRewardText(q){const s=qSt(q.id||'')||{};const R=(s.cnt&&q.again)?q.again:q.reward;if(!R)return '';const P=[];
  const nm={sc100:'주문서(100%)',sc60:'주문서(60%)',sc30:'주문서(30%)'};
  for(const [id,n] of R.items||[])P.push((ITEMS[id]?ITEMS[id].name:id)+(n>1?' '+n+'개':''));
  for(const [pool,n,ch] of R.roll||[])P.push((ch!=null?'확률 '+Math.round(ch*100)+'% ':'')+(nm[pool]||(ITEMS[pool]?ITEMS[pool].name:pool))+((n||1)>1?' '+n+'장':''));
  return P.length?'보상 · 광닢 · 경험치 · '+P.join(' · '):'';}
{const _of=offerQuest;offerQuest=function(id,qid){const q=QUESTS[qid];if(!q||!(q.reward&&q.reward.roll)&&!q.rwShow)return _of(id,qid);q.id=qid;const extra=qxRewardText(q);
  talk(id,NPCNAME[id],[].concat(qSt(qid)&&qSt(qid).cnt&&q.startAgain?q.startAgain:q.start).concat(extra?[extra]:[]),[{label:'수락',fn:()=>qAccept(qid)},{label:'거절',fn:()=>{}}]);};}

/* ── ③ 새 유형 넷 ── */
Object.assign(QT_KIND,{mark:'표식 사냥',nohit:'흠 없이',rescue:'구조',rush:'급한 전갈'});
/* 표식 사냥: 사냥터의 몹 몇에게 빛 표식이 붙는다. 표식 붙은 것만 센다 */
REG_TICKS.push(dt=>{if(S.state!=='play')return;
  for(const [id,n] of qtList('mark')){if(n.map!==M.id)continue;const k=Math.min(n.k||3,qN(n)-(qSt(id).n||0));let have=enemies.filter(e=>!e.gone&&e.qtMark===id).length;
    if(have<k){const pool=enemies.filter(e=>!e.gone&&!e.qtMark&&!e.boss&&!e.elite&&!e.temp&&!e.qtb&&!(e.spawnFx>0)&&!e.fboss);while(have<k&&pool.length){const e=pool.splice(Math.floor(Math.random()*pool.length),1)[0];e.qtMark=id;have++;}}}
  for(const [id,n] of qtList('rush')){const s=qSt(id);if(s.carry&&Date.now()>s.until){s.carry=false;toast('「'+QUESTS[id].name+'」 늦었다 · '+NPCNAME[QUESTS[id].npc]+'에게 다시 받아야 한다',3);}}});
{const _hv=harvest;harvest=function(e,full){const was=e.gone;_hv(e,full);if(was||!e||e.noReward)return;
  if(e.qtMark&&qActive(e.qtMark)&&!qStepDone(e.qtMark)){const s=qSt(e.qtMark);qtSet(e.qtMark,Math.min(qN(qNeed(e.qtMark)),(s.n||0)+1));toast('표식 '+s.n+'/'+qN(qNeed(e.qtMark)),1.1);}
  for(const [id,n] of qtList('nohit'))if(n.map===M.id&&!e.temp){const s=qSt(id);qtSet(id,Math.min(qN(n),(s.n||0)+1));}};}
/* 흠 없이: 맞으면 처음부터 */
{const _hp=hurtPlayer;hurtPlayer=function(d,fx,un,ev){const inv=P.inv>0||P.dashT>0,ch=A(),hp0=ch&&ch.hp;_hp(d,fx,un,ev);if(inv||!ch||!(ch.hp<hp0))return;
  for(const [id,n] of qtList('nohit'))if(n.map===M.id&&(qSt(id).n||0)>0){qtSet(id,0);toast('맞았다 · 흠 없이 다시 처음부터',1.6);}};}
/* 길 잃은 사람: 스폰 자리에 숨어 있다. F로 찾으면 마을로 돌려보낸다 */
function qxResSpots(n){const len=((MAPS[n.map]&&MAPS[n.map].spawns)||[]).length||1,k=qN(n);return n.spots||Array.from({length:k},(_,i)=>Math.floor((i+.5)*len/k)%len);}
/* 급한 전갈: 받을 때 시계가 돈다. 늦으면 맡긴 사람에게 다시 */
function qxRushStart(id){const s=qSt(id),n=qNeed(id);s.carry=true;s.until=Date.now()+n.sec*1000;}
function qxThings(){const out=[];
  for(const [id,n] of qtList('rescue')){if(n.map!==M.id)continue;const s=qSt(id);s.got=s.got||[];qxResSpots(n).forEach((sp,j)=>{if(s.got.includes(j))return;const p=qtSpot(M.id,sp);out.push({k:'qtRes',id,j,x:p.x,y:p.y-14,px:p.x,py:p.y});});}
  return out;}
{const _nt=nearThings;nearThings=function(){const old=_nt();const cx=P.x+P.w/2,cy=P.y+P.h/2;let best=old,dist=old?Math.hypot(old.x-cx,old.y-cy):30;
  for(const t of qxThings()){const d=Math.hypot(t.x-cx,t.y-cy);if(d<dist){dist=d;best=t;}}return best;};}
{const _ut=useThing;useThing=function(it){if(!it||it.k!=='qtRes')return _ut(it);const s=qSt(it.id),n=qNeed(it.id);s.got=s.got||[];if(s.got.includes(it.j))return;s.got.push(it.j);
  burst(it.px,it.py-16,'#ffe7a8',16,60);const L=n.lines||[];talk('',n.whoName||'길 잃은 사람',[].concat(L[it.j]||L[0]||'고마워요. 이제 길이 보여요.'));qtSet(it.id,Math.min(qN(n),s.got.length));};}
/* 대화: 전갈 · 여러 단계 퀘스트의 「말 걸기」 단계 (2탄은 장 대사 래퍼보다 바깥에서 한 번 더 부른다) */
function qxTalk(id){
  for(const [qid,n] of qtList('rush')){const s=qSt(qid),q=QUESTS[qid];
    if(id===n.to){if(s.carry&&Date.now()<=s.until){s.carry=false;qtSet(qid,1);talk(id,NPCNAME[id],[].concat(n.say||['늦지 않았네요. 고마워요.']));return true;}
      if(!s.carry){talk(id,NPCNAME[id],['…전갈이요? 손에 아무것도 없는데요. '+NPCNAME[q.npc]+'에게 다시 받아 와요.']);return true;}}
    if(id===q.npc&&!s.carry){qxRushStart(qid);talk(id,NPCNAME[id],['다시 써 줄게요. '+n.sec+'초 안에 '+(NPCNAME[n.to]||'받는 사람')+'에게.']);return true;}}
  for(const qid in QUESTS){if(!qActive(qid)||!QUESTS[qid].qx)continue;const need=qNeed(qid);
    if(need.type==='talk'&&need.npc===id&&!qStepDone(qid)){const st=qStep(qid);qSt(qid).n=1;const lines=st.say||[QUESTS[qid].prog||'…'];if(!qAdvance(qid)&&qLast(qid))toast('퀘스트 「'+QUESTS[qid].name+'」 완료 조건 달성 · '+qGoMsg(QUESTS[qid]),3);talk(id,NPCNAME[id],lines);return true;}}
  return false;}
{const _nt=npcTalk;npcTalk=function(id){if(qxTalk(id))return;_nt(id);};}
{const _ac=qAccept;qAccept=function(qid){const q=QUESTS[qid];if(q&&q.adapt&&q.adapt.fix)q.adapt.fix(qid);_ac(qid);const s=qSt(qid);if(!q||!s)return;let n;try{n=qNeed(qid);}catch(_){return;}
  if(q.adapt){s.amap=q.need.map;if(q.need.to)s.ato=q.need.to;}
  if(n.type==='rush')qxRushStart(qid);if(n.type==='rescue')s.got=[];if(n.type==='nohit'||n.type==='mark')s.n=0;};}
/* 그리기 */
{const _rw=renderWorld;renderWorld=function(){_rw();const cam=S.cam;
  for(const e of enemies){if(e.gone||!e.qtMark||!qActive(e.qtMark))continue;const X=Math.round(e.x+e.w/2-cam.x),Y=Math.round(e.y-cam.y),a=.55+.35*Math.sin(S.time*7);
    g.strokeStyle=`rgba(255,214,90,${a})`;g.lineWidth=1;g.beginPath();g.arc(X,Y+e.h/2,Math.max(e.w,e.h)*.72,0,7);g.stroke();
    g.fillStyle='#ffd25a';g.fillRect(X-1,Y-12,3,7);g.fillRect(X-1,Y-4,3,2);}
  for(const t of qxThings()){const X=Math.round(t.px-cam.x),Y=Math.round(t.py-cam.y),n=qNeed(t.id);qtDrawPerson(n.who,t.px-cam.x,t.py-cam.y,-1,false);
    const b=Math.sin(S.time*4+X)*1.5;g.fillStyle='#fff8e0';g.fillRect(X-5,Y-44+b,11,10);g.fillStyle='#3a2a10';g.font='bold 8px '+F;g.textAlign='center';g.fillText('?',X,Y-36+b);g.textAlign='left';}};}
function qxHudLines(){const L=[];
  for(const [id,n] of qtList('mark'))if(n.map===M.id)L.push('표식 사냥 · 빛 표식 붙은 것만 '+(qSt(id).n||0)+'/'+qN(n));
  for(const [id,n] of qtList('nohit'))if(n.map===M.id)L.push('흠 없이 · 맞지 않고 '+(qSt(id).n||0)+'/'+qN(n)+' (맞으면 처음부터)');
  for(const [id,n] of qtList('rescue'))if(n.map===M.id)L.push('구조 · '+(n.whoName||'길 잃은 사람')+' 찾기 '+((qSt(id).got||[]).length)+'/'+qN(n)+' (머리 위 ? 에서 '+KT.use+')');
  for(const [id,n] of qtList('rush')){const s=qSt(id);L.push(s.carry?'급한 전갈 · '+Math.max(0,Math.ceil((s.until-Date.now())/1000))+'초 → '+(NPCNAME[n.to]||''):'급한 전갈 · 늦었다 → '+NPCNAME[QUESTS[id].npc]+'에게 다시');}
  return L;}

/* ── ④ 오늘·이번 주 장부 셈 ── */
function qrwWeek(){const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5+3)/7);}
function qrwFix(){const r=S.qrw=S.qrw||{};const day=dayKey(),wk=qrwWeek();if(r.day!==day){r.day=day;r.dn=0;}if(r.wk!==wk){r.wk=wk;r.wn=0;}return r;}
function qrwBump(){const r=qrwFix();r.dn++;r.wn++;}
function qrwDay(){return qrwFix().dn;}
function qrwWk(){return qrwFix().wn;}
if(typeof XKEYS!=='undefined'&&!XKEYS.includes('qrw'))XKEYS.push('qrw');
{const _qp=qProgress;qProgress=function(id){const q=QUESTS[id],s=qSt(id);if(q&&s&&(q.kind)&&qNeed(id).type==='count')return Math.min(qN(qNeed(id)),qNeed(id).fn());return _qp(id);};}
/* 반복 의뢰 묶음 — cfg={pre,npc,fields(),hello,whoList,rushTo(),words:{gather:[..]}} */
const QX_RSET={};
function qxRepeatSet(cfg){const P=cfg.pre,ids=[];const W=cfg.words||{};const pickW=(arr,id)=>arr[bzHash(dayKey()+id)%arr.length];
  const def=(o)=>{const q=qtMake(Object.assign({npc:cfg.npc,hello:cfg.hello,lv:cfg.lv||1,span:999,k:.25,open:()=>o.need.type==='rush'?!!QUESTS[o.id].need.to:!!QUESTS[o.id].need.map},o));q.rwSet=P;q.adapt={pool:cfg.fields,kind:o.need.type};
    q.reward.roll=o.roll;q.reward.items=o.items||[];if(q.again){q.again.roll=o.roll;q.again.items=o.items||[];q.again.xp={k:.18*(['escort','defend','timed','bounty','nohit'].includes(o.need.type)?1.3:1)};}
    q.baseName=o.name;ids.push(o.id);return q;};
  def({id:P+'_gat',name:'오늘의 채집',repeat:{cd:14400},need:{type:'gather',map:'',nodes:[1,4,7,10,13],n:8,what:'빛풀',col:'#c8f08a'},
    start:[].concat(cfg.say.gat),prog:'반짝이는 자리에서 '+KT.use+' × 8.',done:['잘 거뒀어요. 장부 「받은 빛」 칸에 적어 둘게요.'],items:[['whet',2]],roll:[['sc100',1],['sc60',1,.2]]});
  def({id:P+'_tim',name:'해 지기 전에',repeat:{cd:14400},need:{type:'timed',map:'',at:0,sec:60,n:15},
    start:[].concat(cfg.say.tim),prog:'깃발에서 '+KT.use+' · 60초 안에 15마리.',done:['시간 안에 해냈네요. 해가 조금 더 머문 것 같아요.'],roll:[['sc60',1],['sc30',1,.1]]});
  def({id:P+'_cap',name:'산 채로',repeat:{cd:14400},need:{type:'capture',map:'',n:5},
    start:[].concat(cfg.say.cap),prog:'체력 30% 아래에서 '+KT.use+' · 5마리.',done:['다섯 다 산 채로. 조사가 끝나면 돌려보낼게요.'],items:[['glow',1]],roll:[['sc100',1]]});
  def({id:P+'_mrk',name:'표식 사냥',repeat:{cd:14400},need:{type:'mark',map:'',n:8,k:3},
    start:[].concat(cfg.say.mrk),prog:'빛 표식 붙은 몹만 8마리.',done:['표식 붙은 것만 골라냈네요. 다른 것들은 놀라지도 않았대요.'],items:[['shard',1]],roll:[['sc60',1]]});
  def({id:P+'_noh',name:'흠 없이',repeat:{cd:21600},need:{type:'nohit',map:'',n:10},
    start:[].concat(cfg.say.noh),prog:'한 대도 맞지 않고 10마리.',done:['흠 하나 없네요. 장부에 줄 하나 그을 데가 없어요.'],roll:[['sc60',1],['sc30',1,.25]]});
  def({id:P+'_res',name:'길 잃은 사람',repeat:{cd:21600},need:{type:'rescue',map:'',n:3,who:cfg.who,whoName:cfg.whoName,lines:[].concat(cfg.say.resLines)},
    start:[].concat(cfg.say.res),prog:'? 표시가 뜬 사람 셋을 찾아 F.',done:['셋 다 돌아왔어요. 빛이 없으면 길도 같이 사라지거든요.'],items:[['shard',2]],roll:[['sc100',1],['bond',1,.2]]});
  def({id:P+'_def',name:'등불 지키기',repeat:{cd:21600},need:{type:'defend',map:'',at:6,sec:40},
    start:[].concat(cfg.say.def),prog:'등불을 켜고 40초 지키기.',done:['등불이 끝까지 버텼어요.'],roll:[['sc60',1],['bond',1,.3]]});
  def({id:P+'_obs',name:'생태 기록',repeat:{cd:21600},need:{type:'observe',map:'',n:20,mob:'',what:''},
    start:[].concat(cfg.say.obs),prog:'곁에 20초 (잡지 말 것).',done:['기록 고마워요. 다음 장에 붙여 둘게요.'],items:[['whet',1]],roll:[['sc100',2]]});
  const rs=def({id:P+'_rsh',name:'급한 전갈',repeat:'daily',need:{type:'rush',to:'',sec:cfg.rushSec||240},
    start:[].concat(cfg.say.rsh),prog:'시간 안에 전갈을 전하기.',done:['늦지 않았대요. 전갈은 늘 늦으면 안 되는 일만 담겨요.'],items:[['glow',1]],roll:[['sc60',1]]});
  rs.adapt={rush:cfg.rushTo};
  /* 오늘의 장부 · 이번 주 장부 — 묶음 의뢰를 몇 번 끝냈는지 센다 */
  const dq=qtMake({id:P+'_day',npc:cfg.npc,hello:cfg.hello,name:'오늘의 장부',lv:cfg.lv||1,span:999,repeat:'daily',k:.4,need:{type:'count',n:3,fn:qrwDay},
    start:[].concat(cfg.say.day),prog:'오늘 반복 의뢰 3건 끝내기.',done:['오늘 몫 셈 끝! 꾸러미 하나 얹어 줄게요.']});
  dq.reward.items=[['sc_pack',1]];dq.reward.roll=[['sc60',1],['sc30',1,.3]];dq.again.items=[['sc_pack',1]];dq.again.roll=[['sc60',1],['sc30',1,.3]];dq.again.xp={k:.3};
  const wq=qtMake({id:P+'_wk',npc:cfg.npc,hello:cfg.hello,name:'이번 주 장부',lv:cfg.lv||1,span:999,repeat:{cd:6*86400},k:1,need:{type:'count',n:15,fn:qrwWk},
    start:[].concat(cfg.say.wk),prog:'이번 주 반복 의뢰 15건 끝내기.',done:['한 주 장부를 닫았어요. 되셈 주문서는 아껴 써요.']});
  wq.reward.items=[['sc_redo',1],['sc_pack',2]];wq.reward.roll=[['sc30',2]];wq.again.items=[['sc_redo',1],['sc_pack',2]];wq.again.roll=[['sc30',2]];wq.again.xp={k:.8};
  for(const q of [dq,wq])q.rwShow=true;
  QX_RSET[P]={ids,cfg,words:W,pickW};return ids;}
/* 날마다 사냥터·받는 사람을 바꾼다. 받은 의뢰는 받은 날 사냥터에 묶어 둔다 (bounty와 같은 방식) */
function qxRepeatRefresh(P){const R=QX_RSET[P];if(!R)return;const day=dayKey(),pool=R.cfg.fields().filter(m=>MAPS[m]&&qtMobsOf(m).length);
  for(const id of R.ids){const q=QUESTS[id],s=qSt(id),on=s&&s.st==='on';
    if(q.need.type==='rush'){const L=(q.adapt.rush&&q.adapt.rush())||[];let to=on&&s.ato?s.ato:L.length?L[bzHash(day+id)%L.length]:'';q.need.to=to;q.name=q.baseName+(to?' · '+NPCNAME[to]:'');q.need.say=[NPCNAME[q.npc]+'의 전갈이군요. 제때 왔어요.'];continue;}
    let m=on&&s.amap&&MAPS[s.amap]?s.amap:pool.length?pool[bzHash(day+id)%pool.length]:null;if(!m)continue;const n=q.need;n.map=m;q.name=q.baseName+' · '+MAPS[m].name.split(' · ').pop();
    if(n.type==='observe'){n.mob=qtMobsOf(m)[0];n.what=MOBS[n.mob]?MOBS[n.mob].name:'몹';}
    if(n.type==='gather'&&R.words.gather){const w=R.pickW(R.words.gather,id);n.what=w[0];n.col=w[1];}
    if(n.type==='defend')n.at=Math.floor(((MAPS[m].spawns||[]).length)/2);}}
/* 원래 게시판 의뢰(1탄·2탄)에도 주문서·강화 재료를 얹는다 — 예전엔 광닢·경험치뿐이었다 */
function qxUpgradeBoard(re){for(const id in QUESTS){if(!re.test(id))continue;const q=QUESTS[id],t=q.need&&q.need.type;if(!t||q.reward.roll)continue;
  const R=q.reward;if(['escort','defend','timed'].includes(t)){R.roll=[['sc60',1],['sc30',1,.25]];R.items=(R.items||[]).concat([['whet',2]]);}
  else if(['gather','investigate','observe'].includes(t)){R.roll=[['sc100',2],['sc60',1,.5]];R.items=(R.items||[]).concat([['whet',1]]);}
  else if(['capture','order','fragile'].includes(t)){R.roll=[['sc60',1]];R.items=(R.items||[]).concat([['glow',1]]);}
  else if(t==='bounty'){R.roll=[['sc100',1],['sc60',1,.3]];if(q.again)q.again.roll=[['sc100',1],['sc60',1,.2]];}
  else if(t==='choice'){R.roll=[['sc60',1]];for(const c of q.choiceRewards||[])c.roll=[['sc60',1]];}
  else R.roll=[['sc100',1]];}}
