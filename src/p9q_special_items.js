/* ===== 퀘스트 전용 장비 · 전설 드랍처 · 신화 무기 =====
   전용: 정해진 퀘스트를 처음 깨면 받는 장비. 드랍되지 않는다. (청록 테두리)
   전설: 필드 보스·지역 보스·장 보스에게서만 드랍. (빨강 테두리)
   신화: 장 보스·지역 보스에게서만 드랍. 끼고 있으면 특수 능력이 붙는 무기. (보라 테두리) */

function refGear(slot,L){const c=[...LevelLoot.common].filter(id=>ITEMS[id].slot===slot&&ITEMS[id].reqLv<=L).sort((a,b)=>ITEMS[b].reqLv-ITEMS[a].reqLv)[0];return c?ITEMS[c]:{stats:{},price:1000};}
const scaleStats=(o,f)=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==='number'&&k!=='speed'?Math.round(v*f):v]));
Object.assign(ITEM_STAT_NAMES,{dropP:'아이템 드롭률',coinP:'광닢 획득'});
const _calc_q=calc;calc=function(ch){const st=_calc_q(ch);if(st.dropP)st.dropMul*=1+st.dropP/100;if(st.coinP)st.coinMul*=1+st.coinP/100;return st;};

/* ---------- 퀘스트 전용 ---------- */
const QX=[/* [퀘스트, id, 이름, 칸, 누구, 레벨, 배율, 덧붙는 능력, 설명] */
 ['q4','qx_lamp','등대지기의 심지 반지','ring','any',5,1.2,{light:3,lightRegen:0.3},'꺼진 등대를 다시 켠 날, 넬이 심지 끝을 감아 만들어 준 반지'],
 ['q8','qx_perch','사르의 횃대 깃','hat','any',12,1.2,{speed:8,critx:2},'언덕 꼭대기 횃대에 꽂혀 있던 깃. 바람을 먼저 읽는다'],
 ['q11','qx_song','해의 노래 가락지','ring','any',15,1.2,{cdr:3,skdmg:4},'노래를 끝까지 들은 사람에게만 주는 가락지'],
 ['q13','qx_stair','이백열네 칸 신','boots','any',17,1.2,{speed:12,health:5},'계단의 이름을 다 부르고 내려온 신. 발이 가볍다'],
 ['q16','qx_canal','수로 청소부의 앞치마','coat','any',22,1.2,{dropP:10},'수로 바닥에서 건진 것이 많던 앞치마. 떨어진 것을 잘 찾는다'],
 ['kd07','qx_kd','원본 서기의 깃펜 모자','hat','any',48,1.25,{skdmg:5,cdr:4},'지워지지 않는 원본을 지킨 서기의 모자'],
 ['hr07','qx_hr','꺼지지 않는 불의 외투','coat','any',92,1.25,{amp:6,lightRegen:0.5},'축제가 끝나도 꺼지지 않은 불을 덮어 두던 외투'],
 ['as08','qx_as','원을 그리는 신','boots','any',145,1.25,{cdr:6,speed:20},'원을 그린 사람이 남긴 신. 걸음마다 시간이 한 칸 빨리 돈다'],
 ['nx06','qx_nx','가면 없는 배우의 얼굴','hat','any',205,1.25,{critx:8,amp:8},'대본에 없는 장면에서 벗어 둔 가면. 맨얼굴이 더 무섭다'],
 ['ep05','qx_ep_hook','쇠에 새긴 빛 · 갈고리','weapon','seon',185,1.3,{sklv:1,skdmg:6},'쇠에 새긴 빛. 세온의 손에 맞춰 두드린 갈고리'],
 ['ep05','qx_ep_chain','쇠에 새긴 빛 · 사슬','weapon','bran',185,1.3,{sklv:1,skdmg:6},'쇠에 새긴 빛. 브란의 손에 맞춰 두드린 사슬'],
 ['ep10','qx_last','마지막 줄의 외투','coat','any',200,1.3,{amp:8,cdr:5},'장부의 마지막 줄을 쓴 뒤 걸친 외투'],
 ['f05_c','qx_rec1','기록원 휘장 I','ring','any',39,1.15,{dropP:5,coinP:5},'사냥터 기록원이 주는 첫 번째 휘장'],
 ['f10_c','qx_rec2','기록원 휘장 II','ring','any',64,1.15,{dropP:8,coinP:8},'사냥터 기록원이 주는 두 번째 휘장'],
 ['f15_c','qx_rec3','기록원 휘장 III','ring','any',103,1.15,{dropP:11,coinP:11},'사냥터 기록원이 주는 세 번째 휘장'],
 ['f20_c','qx_rec4','기록원 휘장 IV','ring','any',161,1.15,{dropP:14,coinP:14},'사냥터 기록원이 주는 네 번째 휘장'],
 ['f25_c','qx_rec5','기록원 휘장 V','ring','any',236,1.15,{dropP:18,coinP:18},'사냥터 기록원이 주는 마지막 휘장']];
const QX_COL=['#e0fff8','#4ad0b8','#0a4a40'];
for(const [qid,id,name,slot,who,L,f,extra,desc] of QX){const r=refGear(slot,L);
  ITEMS[id]={name,type:'equip',slot,who,icon:slot==='weapon'?(who==='bran'?'chain':'hook'):slot,color:QX_COL,stats:Object.assign(scaleStats(r.stats,f),extra),price:Math.round((r.price||1000)*1.5),reqLv:L,
    questItem:true,exclusive:true,desc:desc+' · 퀘스트 「'+(QUESTS[qid]?QUESTS[qid].name:qid)+'」 전용 보상'};
  const q=QUESTS[qid];if(q&&q.reward){q.reward.items=(q.reward.items||[]).concat([[id,1]]);}}
/* 이미 깬 퀘스트: 한 번 챙겨 준다 */
function qxBackfill(){if(S.state!=='play'||S.qxDone)return;S.qxDone=1;for(const [qid,id] of QX){const s=S.quests&&S.quests[qid];if(s&&(s.st==='done'||s.cnt)){const has=S.inv.equip.some(x=>iid(x)===id)||Object.values(C).some(ch=>Object.values(ch.eq||{}).some(x=>iid(x)===id));if(!has&&addItem(id,1))logMsg('예전에 깬 퀘스트 보상 · '+ITEMS[id].name,'#7ae0d0');}}}
XKEYS.push('qxDone');

/* ---------- 신화 무기 ---------- */
const MYTH=[/* [id, 누구, 레벨, 이름, 능력 키, 능력 설명] */
 ['my_s1','seon',40,'첫 새벽','dawn','기본 공격 4번째마다 앞으로 빛살이 뻗어 공격력의 300% 피해'],
 ['my_s2','seon',100,'빌리지 않은 해','unlent','스킬을 쓰면 20% 확률로 그 스킬의 재사용이 바로 돌아온다'],
 ['my_s3','seon',160,'세 세계의 고리','orbit','작은 해 3개가 주위를 돌며 닿은 적에게 0.4초마다 150% 피해 · 화상'],
 ['my_s4','seon',220,'돌아오는 해','again','쓰러질 피해를 받으면 HP 50%로 버티고 3초 무적 · 화면 전체 1500% 피해 (120초에 한 번)'],
 ['my_b1','bran',40,'첫 집행장','writ','적을 쓰러뜨리면 그 자리에서 사슬이 터져 둘레에 250% 피해'],
 ['my_b2','bran',100,'탕감의 사슬','forgive','맞을 때 20% 확률로 피해를 지우고 둘레에 400% 반격'],
 ['my_b3','bran',160,'천 개의 고리','thousand','적을 때리면 15% 확률로 번개가 적 사이를 4번 튀며 각 180% 피해 · 감전'],
 ['my_b4','bran',220,'마지막 장부','ledger','HP 50% 이하일 때 주는 피해 +35% · 받는 피해 -25% · 적을 쓰러뜨리면 HP 2% 회복']];
const MY_COL=['#f8e8ff','#b05ae8','#3a0a5a'];
for(const [id,who,L,name,key,ab] of MYTH){const w=refGear('weapon',L);const T=Math.max(1,Math.round(L/60));
  ITEMS[id]={name,type:'equip',slot:'weapon',who,icon:who==='seon'?'hook':'chain',color:MY_COL,stats:Object.assign(scaleStats(w.stats,1.6),{sklv:1+T,amp:10+T*5,critx:5+T*2}),
    price:Math.round((w.price||10000)*10),reqLv:L,myth:key,mythic:true,exclusive:true,desc:'【신화 능력】 '+ab+' · 보스에게서만 얻는다'};}
const mythOf=ch=>{const w=ch&&ch.eq&&ch.eq.weapon,it=w&&ITEMS[iid(w)];return it&&it.myth&&!(typeof gearBlocked==='function'&&gearBlocked(ch,it))?it.myth:null;};
const MY={cnt:0,orbT:0,againCD:0,boltT:0};
/* 첫 새벽: 4타째 빛살 */
const _startAttack_my=startAttack;startAttack=function(step){_startAttack_my(step);const ch=A();if(mythOf(ch)!=='dawn')return;if(++MY.cnt%4)return;
  const hb=front(260,18);vfx.push({k:'beam',x:hb.x,y:hb.y,w:hb.w,h:18,t:0.3,T:0.3});burst(hb.x+hb.w/2,hb.y+9,'#fff2a0',10,90);for(const e of live())if(overlap(hb,e))hitMob(e,3,P.face*60,'myth');};
/* 빌리지 않은 해: 재사용 초기화 */
const _useSkill_my=useSkill;useSkill=function(slot){const ch=A(),sid=ch.keys[slot],b=sid?(ch.cd[sid]||0):0;_useSkill_my(slot);
  if(sid&&mythOf(ch)==='unlent'&&(ch.cd[sid]||0)>b&&Math.random()<0.2){ch.cd[sid]=0;floats.push({x:P.x+5,y:P.y-22,t:'빛이 돌아왔다',life:0.9,col:'#fff2c8'});}};
/* 세 세계의 고리: 도는 해 */
const _updateTQ_my=updateTQ;updateTQ=function(dt){_updateTQ_my(dt);if(S.state!=='play')return;const ch=A();if(mythOf(ch)!=='orbit')return;
  MY.orbT-=dt;const c=pc();for(let i=0;i<3;i++){const a=S.time*3+i*2.094;if(Math.random()<dt*20)burst(c.x+Math.cos(a)*42,c.y+Math.sin(a)*24,'#ffd060',1,10);}
  if(MY.orbT>0)return;MY.orbT=0.4;for(let i=0;i<3;i++){const a=S.time*3+i*2.094,x=c.x+Math.cos(a)*42,y=c.y+Math.sin(a)*24;
    for(const e of live())if(Math.hypot(e.x+e.w/2-x,e.y+e.h/2-y)<26){hitMob(e,1.5,0,'myth');if(typeof applyEl==='function')applyEl(e,'fire',1.5,{});}}};
/* 받는 피해: 돌아오는 해 · 탕감의 사슬 · 마지막 장부 */
const _hurtPlayer_my=hurtPlayer;hurtPlayer=function(dmg,x,un,inner){const ch=A(),k=mythOf(ch);
  if(S.state==='play'&&!(P.inv>0)&&!(P.dashT>0)){
    if(k==='forgive'&&Math.random()<0.2){const c=pc();vfx.push({k:'ring',col:'200,150,255',r0:8,r1:100,t:0.35,T:0.35});for(const e of live())if(Math.hypot(e.x+e.w/2-c.x,e.y+e.h/2-c.y)<100)hitMob(e,4,0,'myth');floats.push({x:P.x+5,y:P.y-14,t:'탕감',life:0.8,col:'#e0c0ff'});P.inv=Math.max(P.inv,0.4);return;}
    if(k==='ledger'&&ch.hp<ch.st.hpMax*0.5)dmg*=0.75;
    if(k==='again'&&ch.hp-dmg<=0&&S.time>MY.againCD){MY.againCD=S.time+120;ch.hp=ch.st.hpMax*0.5;P.inv=3;S.flash=0.6;S.shake=6;for(const e of screenAll())hitMob(e,15,0,'myth');toast('돌아오는 해 · 다시 떠올랐다',2.4);return;}}
  return _hurtPlayer_my(dmg,x,un,inner);};
/* 때릴 때: 천 개의 고리 · 마지막 장부 */
const _hitMob_my=hitMob;hitMob=function(e,m,kb,tag){const ch=A(),k=mythOf(ch);if(k==='ledger'&&ch.hp<ch.st.hpMax*0.5)m*=1.35;const r=_hitMob_my(e,m,kb,tag);
  if(k==='thousand'&&tag!=='weaponBurn'&&tag!=='weaponProc'&&tag!=='myth'&&tag!=='dot'&&S.time>MY.boltT&&Math.random()<0.15){MY.boltT=S.time+0.25;let cur=e;const seen=new Set([e]);
    for(let i=0;i<4;i++){const nx=live().filter(o=>!seen.has(o)).map(o=>({o,d:Math.hypot(o.x-cur.x,o.y-cur.y)})).filter(o=>o.d<160).sort((a,b)=>a.d-b.d)[0];if(!nx)break;const t=nx.o;seen.add(t);cur=t;
      later(i*0.07,()=>{if(t.gone)return;vfx.push({k:'line',x:t.x+t.w/2,y:t.y+t.h/2,t:0.25,T:0.25});burst(t.x+t.w/2,t.y+t.h/2,'#f0e060',5,60);hitMob(t,1.8,0,'myth');t.shockT=2;});}}
  return r;};
/* 쓰러뜨릴 때: 첫 집행장 · 마지막 장부 · 보스 드랍 */
const _harvest_my=harvest;harvest=function(e,full){const was=e.gone,gbCh=e.gb&&e.gb.ch,gbField=e.gb&&e.gb.field&&!e.gb.region;_harvest_my(e,full);if(was||e.noReward)return;
  const ch=A(),k=mythOf(ch),x=e.x+e.w/2,y=e.y+e.h/2;
  if(k==='writ'){vfx.push({k:'ring',col:'200,210,230',r0:6,r1:80,t:0.3,T:0.3});burst(x,y,'#c8d0e0',12,80);for(const o of live())if(Math.hypot(o.x+o.w/2-x,o.y+o.h/2-y)<80)hitMob(o,2.5,0,'myth');}
  if(k==='ledger')ch.hp=Math.min(ch.st.hpMax,ch.hp+ch.st.hpMax*0.02);
  // 루센 등대의 큰 녹틸은 gb 메타데이터 없이 e.boss만 갖는다.
  bossDrop(e,{field:e.fboss||gbField,region:e.rboss,chapter:!!(gbCh||e.boss&&!e.fboss&&!e.rboss)});
  if(gbCh||e.boss||e.fboss||e.rboss||gbField)save();};
/* ---------- 보스 드랍 ---------- */
function rollDrop(id,why){if(!ITEMS[id])return;S._rq=0;if(addItem(id,1)){const it=ITEMS[id];if(it.legend){logMsg('(전설 · '+why+'에게서)','#ff6a5a');return;}toast((it.mythic?'【신화】 ':'【전설】 ')+it.name+' · '+why,4);logMsg((it.mythic?'【신화】 ':'【전설】 ')+it.name+'을(를) 얻었다 ('+why+')',it.mythic?'#d08aff':'#ff6a5a');S.flash=Math.max(S.flash||0,0.35);}}
/* 전설은 아직 없는 부위부터: 가방과 두 사람이 낀 것을 본다. 네 부위가 다 있으면 다시 무작위 */
function ownsItem(id){return S.inv.equip.some(x=>iid(x)===id)||Object.values(C).some(ch=>Object.values(ch.eq||{}).some(x=>x&&iid(x)===id));}
function legendPick(T,parts){const ids=parts.map(p=>'lg'+T+'_'+p),lack=ids.filter(id=>!ownsItem(id)),pool=lack.length?lack:ids;return pool[Math.floor(Math.random()*pool.length)];}
function bossDrop(e,k){if(!(k.field||k.region||k.chapter))return;const lv=e.d.lv||S.lv,mul=A().st.dropMul||1;
  const T=Math.max(1,Math.min(8,Math.floor(lv/30))),parts=['coat','boots','ring',P.cur==='seon'?'hook':'chain'];
  const lp=k.region?0.12:k.field?0.08:0.06;if(Math.random()<lp*mul)rollDrop(legendPick(T,parts),k.region?'지역 보스':k.field?'필드 보스':'보스');
  if(k.region||k.chapter){const mp=k.region?0.03:0.05;if(Math.random()<mp*mul){const pool=MYTH.filter(m=>m[2]<=lv+10);const pick=pool.length?pool[pool.length-1-Math.floor(Math.random()*Math.min(2,pool.length))]:MYTH[0];
    const mine=MYTH.filter(m=>m[2]===pick[2]);rollDrop(mine[Math.floor(Math.random()*mine.length)][0],k.region?'지역 보스':'보스');}}}

/* ---------- 이름 · 테두리 ---------- */
const _enName_my=enName;enName=function(x){const it=ITEMS[iid(x)];const n=_enName_my(x);return it&&it.mythic?'【신화】'+n:it&&it.questItem?'【전용】'+n:n;};
const _drawIcon_my=drawIcon;drawIcon=function(id,x,y,sc){_drawIcon_my(id,x,y,sc);const it=ITEMS[iid(id)];if(!it)return;
  const col=it.tide?'#58dfa3':it.relic?'#f6b746':it.mythic?'#b04aff':it.legend?'#ff3a3a':it.questItem?'#3ad0b8':null;if(!col)return;const s=16*sc;
  u.save();u.lineWidth=Math.max(2,sc);u.strokeStyle=col;u.shadowColor=col;u.shadowBlur=it.mythic?8:it.legend?5:0;u.strokeRect(x+1,y+1,s-2,s-2);u.restore();};
const _updateTQ_qx=updateTQ;updateTQ=function(dt){_updateTQ_qx(dt);qxBackfill();axBackfillOnce();};
/* 불러온 저장마다 한 번: 예전에 얻은 세트·전설 등에 랜덤 옵션을 붙인다 */
let axDoneFor=null;
function axBackfillOnce(){if(S.state!=='play'||axDoneFor===S.inv)return;axDoneFor=S.inv;const n=axBackfillAll();if(n){save();toast('가진 세트·전설·유물 등 장비 '+n+'개에 랜덤 옵션(✦)이 붙었다',4);}}
