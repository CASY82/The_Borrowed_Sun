/* ===== 소리 설계: 몬스터별 공격음 · 스킬별 효과음 · 지속 스킬 · 마을별 배경음 =====
   모두 Web Audio 합성(외부 음원 없음). p9_audio의 GameAudio.playRecipe·score를 쓴다.
   레시피 한 줄 = [시작Hz, 끝Hz, 길이초, 파형|'noise', 볼륨, 지연초, (잡음 Q)] */
const SND_hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h);};
const SND_p=(r,k)=>r.map(n=>[n[0]*k,n[1]*k,...n.slice(2)]);/* 음높이 배율 */

/* ---------- 몬스터: 생김새로 가족을 나누고, 가족마다 공격음·맞는 소리 ---------- */
const MOB_FAM=[[/들개|늑대|앞발/,'dog'],[/박쥐/,'bat'],[/나방|학 녹틸|갈매/,'moth'],[/게$|집게|게 /,'crab'],[/먹|잉크|장부|낱장|종이|괘선|첫 줄|서기/,'ink'],
  [/열석|불|폭죽|가마|등잔귀|화덕|재 |불티|그을린|붉은/,'fire'],[/얼음|서리|빙원|설원/,'frost'],[/태엽|톱니|초침|시계|주판|딸깍|추 |모래시계|쇠붓|오리|뻐꾸기|사슬 고리/,'gear'],
  [/그늘|그림자|공허|겹빚|잔향|바람|물결|덧빛/,'shade'],[/고래|큰 /,'big']];
function mobFam(d){if(!d)return 'blob';for(const [re,f] of MOB_FAM)if(re.test(d.name||''))return f;return 'blob';}
const MOB_ATK={
 dog:[[220,90,.16,'sawtooth',.09],[900,300,.08,'noise',.12,0,3]],                       /* 짖으며 무는 소리 */
 bat:[[2400,1400,.07,'square',.04],[2600,1700,.06,'square',.035,.06]],                   /* 찍찍 */
 moth:[[1800,2600,.12,'noise',.08,0,6],[700,900,.1,'sine',.05,.03]],                     /* 날갯짓 바스락 */
 crab:[[1400,1200,.03,'square',.07],[1300,1100,.03,'square',.07,.06],[200,120,.08,'triangle',.08,.06]], /* 집게 딸깍딸깍 */
 ink:[[500,120,.2,'noise',.12,0,1.5],[160,80,.18,'sine',.1]],                            /* 철퍽 */
 fire:[[1200,300,.25,'noise',.12,0,.8],[300,520,.15,'sawtooth',.05]],                     /* 화륵 */
 frost:[[2200,3200,.18,'sine',.06],[3000,1800,.2,'noise',.06,0,8],[1650,1650,.15,'triangle',.04,.04]], /* 쨍 얼음 */
 gear:[[900,900,.025,'square',.06],[600,600,.025,'square',.06,.05],[1200,1200,.025,'square',.05,.1]],    /* 째깍째깍 */
 shade:[[180,90,.35,'sine',.1],[400,200,.3,'noise',.06,0,2],[190,95,.35,'sine',.05,.02]],  /* 우웅 */
 big:[[110,45,.35,'sawtooth',.11],[300,80,.3,'noise',.12,0,1]],                           /* 쿵 */
 blob:[[340,140,.14,'triangle',.12],[600,200,.1,'noise',.06,0,2]]};                       /* 녹틸: 퍽 */
const MOB_HIT={
 dog:[[260,110,.08,'triangle',.12]],bat:[[1600,900,.05,'square',.04]],moth:[[1400,900,.06,'noise',.07,0,4]],crab:[[1100,700,.04,'square',.06],[180,100,.06,'triangle',.08]],
 ink:[[400,150,.08,'noise',.1,0,2]],fire:[[800,300,.08,'noise',.1,0,1]],frost:[[2600,2000,.06,'triangle',.06]],gear:[[700,500,.04,'square',.06]],
 shade:[[240,160,.1,'sine',.08]],big:[[120,60,.12,'triangle',.14]],blob:[[180,70,.08,'triangle',.15]]};
function mobPitch(d){return 1+((SND_hash(d&&d.name)%9)-4)*0.03;}/* 같은 가족도 종마다 조금씩 다르게 */

/* ---------- 기본 공격 ---------- */
const ATK_SND={
 seon:[ [[420,160,.1,'triangle',.15],[1800,600,.07,'noise',.05,0,3]], [[480,180,.1,'triangle',.15],[2000,700,.07,'noise',.05,0,3]], [[360,90,.16,'triangle',.18],[1400,300,.12,'noise',.08,0,2],[720,1440,.12,'sine',.05,.02]] ],
 bran:[ [[620,180,.09,'triangle',.14],[3200,1200,.05,'noise',.06,0,5]], [[680,190,.09,'triangle',.14],[3400,1300,.05,'noise',.06,0,5]], [[560,140,.14,'triangle',.17],[3000,900,.1,'noise',.08,0,4],[150,90,.1,'sine',.06,.03]] ]};

/* ---------- 스킬: 캐릭터 기본음 + 원소 층 + 모양 층, 스킬마다 음높이·간격이 다르다 ---------- */
const EL_LAYER={
 fire:[[1400,250,.3,'noise',.1,0,.9]],sun:[[523,523,.3,'sine',.06,.05],[659,659,.3,'sine',.05,.1],[784,784,.35,'sine',.05,.15]],
 frost:[[2600,3400,.25,'sine',.05],[3200,2200,.2,'noise',.05,.02,9]],water:[[600,1400,.3,'noise',.08,0,3],[300,200,.25,'sine',.05]],
 shock:[[2000,500,.12,'square',.05],[1800,400,.1,'square',.04,.05],[5000,2000,.08,'noise',.05,0,4]],wind:[[400,2400,.35,'noise',.09,0,5]],
 shadow:[[120,90,.4,'sawtooth',.05],[130,92,.4,'sawtooth',.04,.01]],ink:[[300,90,.3,'noise',.1,0,1.3]],
 guard:[[880,880,.5,'sine',.06],[1320,1320,.4,'sine',.03],[1760,1760,.3,'sine',.02]],bind:[[1500,1500,.03,'square',.05],[1300,1300,.03,'square',.05,.05],[1600,1600,.03,'square',.05,.1]],
 crush:[[90,40,.3,'triangle',.14],[500,100,.2,'noise',.1,0,1]]};
const SHAPE_LAYER={
 proj:[[900,300,.12,'noise',.05,0,3]],beam:[[600,1200,.25,'sawtooth',.03]],fan:[[1200,400,.1,'noise',.05,0,3],[1100,380,.1,'noise',.04,.05,3]],
 nova:[[300,900,.3,'sine',.06]],pillar:[[200,60,.35,'triangle',.12],[1500,300,.3,'noise',.07,.02,1]],rain:[[2000,800,.08,'noise',.04,0,4],[2100,900,.08,'noise',.04,.12,4],[1900,700,.08,'noise',.04,.24,4]],
 screen:[[70,35,.6,'sawtooth',.08],[800,100,.6,'noise',.1,0,.7]],multi:[[700,300,.08,'triangle',.06],[760,320,.08,'triangle',.06,.07],[820,340,.08,'triangle',.06,.14]],
 chain:[[1000,1000,.05,'square',.04],[1250,1250,.05,'square',.04,.07],[1500,1500,.05,'square',.04,.14]],nearest:[[1800,200,.25,'square',.04]],
 aura:[[220,440,.5,'sine',.07],[330,660,.5,'sine',.04,.05]],field:[[200,400,.5,'triangle',.06]],summon:[[440,440,.12,'sine',.06],[554,554,.12,'sine',.06,.08],[659,659,.12,'sine',.06,.16],[880,880,.2,'sine',.06,.24]]};
const BASE_SEON=[[660,1320,.22,'sine',.12],[990,1980,.2,'sine',.05,.03]],BASE_BRAN=[[700,180,.12,'triangle',.15],[3000,1000,.06,'noise',.06,0,5]];
function skillRecipe(ch,sid){const s=skDef(ch,sid);if(!s)return null;const h=SND_hash(sid),k=0.8+(h%9)*0.06,d=(typeof AWP!=='undefined'&&AWP[sid])||{};
  let r=SND_p(ch.id==='bran'?BASE_BRAN:BASE_SEON,k);
  const el=s.el||(ch.id==='bran'?'bind':'sun');if(EL_LAYER[el])r=r.concat(SND_p(EL_LAYER[el],0.9+(h%5)*0.05));
  const sh=d.f||(SUMMON_SKILLS&&SUMMON_SKILLS[sid]?'summon':null);if(sh&&SHAPE_LAYER[sh])r=r.concat(SHAPE_LAYER[sh]);
  if(s.tab&&/^aw/.test(s.tab)&&(d.slot==='ult'||s.row===4))r=r.concat([[60,30,.7,'sawtooth',.07,.05],[1200,200,.6,'noise',.08,.05,.8]]);/* 궁극기는 무겁게 */
  return r;}

/* ---------- 지속 스킬: 켜져 있는 동안 캐릭터·종류별로 다른 맥박 ---------- */
const SUS_SND={
 seon:{awAura:[[330,330,.35,'sine',.035],[495,495,.3,'sine',.02,.04]],guard:[[880,880,.25,'sine',.03]],settle:[[600,700,.2,'sine',.025]],summonGuard:[[523,659,.3,'sine',.03]],field:[[180,260,.3,'triangle',.03]],summon:[[1320,1760,.12,'sine',.02]]},
 bran:{awAura:[[110,110,.35,'triangle',.05],[165,165,.3,'triangle',.03,.05]],guard:[[220,220,.25,'square',.02]],settle:[[300,260,.2,'triangle',.03]],summonGuard:[[196,247,.3,'triangle',.035]],field:[[90,130,.3,'sawtooth',.025]],summon:[[2400,1900,.1,'square',.015]],rope:[[70,70,.25,'sawtooth',.035]]}};
let SUS_T=0;
function sustainTick(dt){SUS_T-=dt;if(SUS_T>0||S.state!=='play')return;SUS_T=0.8;const ch=A();if(!ch)return;const set=SUS_SND[ch.id];let n=0;
  for(const k in ch.buf||{}){const b=ch.buf[k];if(!b||!(b.t>0))continue;const r=set[k]||set.awAura;GameAudio.playRecipe('sus_'+ch.id+'_'+k,SND_p(r,1+(SND_hash(k)%5)*0.04),.5);if(++n>=2)break;}
  if(typeof SUMMON!=='undefined'&&SUMMON.some(c=>c.who===ch.id))GameAudio.playRecipe('sus_sum_'+ch.id,set.summon,.7);
  if(ch.id==='bran'&&typeof DEBT_HI==='function'&&ch.D>=DEBT_HI(ch))GameAudio.playRecipe('sus_rope',set.rope,.7);}

/* ---------- 연결: 기존 소리 훅이 부르는 이름을 상황에 맞는 소리로 바꾼다 ---------- */
let SND_SKILL=null,SND_MOB=null,SND_HURT=null;
const _play_sd=GameAudio.play;GameAudio.play=function(name){
  if((name==='light'||name==='chain')&&SND_SKILL){const ch=A(),r=skillRecipe(ch,SND_SKILL);if(r)return GameAudio.playRecipe('sk_'+SND_SKILL,r,.05);}
  if((name==='attack'||name==='chain')&&!SND_SKILL){const set=ATK_SND[P.cur==='bran'?'bran':'seon'],i=Math.max(0,Math.min(2,(P.atkStep||1)-1));return GameAudio.playRecipe('atk_'+P.cur+i,set[i],.05);}
  if(name==='hit'&&SND_MOB){const d=SND_MOB.d,f=mobFam(d);return GameAudio.playRecipe('hit_'+f,SND_p(MOB_HIT[f],mobPitch(d)),.07);}
  if(name==='hurt'&&SND_HURT){const d=SND_HURT.d,f=mobFam(d);GameAudio.playRecipe('matk_'+f,SND_p(MOB_ATK[f],mobPitch(d)),.12);return GameAudio.playRecipe('hurt_body',[[190,70,.18,'triangle',.07,.04]],.1);}
  return _play_sd(name);};
const _useSkill_sd=useSkill;useSkill=function(slot){const ch=A();SND_SKILL=ch&&ch.keys[slot];try{return _useSkill_sd(slot);}finally{SND_SKILL=null;}};
const _hitMob_sd=hitMob;hitMob=function(e,...a){const prev=SND_MOB;SND_MOB=e;try{return _hitMob_sd(e,...a);}finally{SND_MOB=prev;}};
const _hurtPlayer_sd=hurtPlayer;hurtPlayer=function(dmg,x,...a){let atk=null,best=1e9;for(const e of live()){const dd=Math.abs(e.x+e.w/2-x)+(overlap(P,e)?0:40);if(dd<best){best=dd;atk=e;}}
  SND_HURT=best<80?atk:null;try{return _hurtPlayer_sd(dmg,x,...a);}finally{SND_HURT=null;}};
const _updateTQ_sd=updateTQ;updateTQ=function(dt){_updateTQ_sd(dt);try{if(GameAudio.ok())sustainTick(dt);}catch(_){}};

/* ---------- 마을별 배경음 ---------- */
const VILLAGE_SCORE={
 town:     {bpm:78, root:60,wave:'sine',    notes:[0,4,7,11,7,4,2,7,0,4,9,7,4,2,0,null],harm:12,bass:[0,5]},                 /* 루센: 잔잔한 장조 */
 burrow:   {bpm:92, root:62,wave:'triangle',notes:[0,2,4,7,4,2,0,null,7,9,7,4,2,4,0,null],perc:[1800,0,0,0,1800,0,900,0],bass:[0,7]}, /* 굴마을: 통통 튀는 5음계 */
 salgu:    {bpm:70, root:65,wave:'sine',    notes:[0,4,7,9,7,4,9,12,11,9,7,4,2,4,0,null],harm:7,len:2.2,bass:[0,5,7]},       /* 살구등: 따뜻하고 느린 */
 gordin:   {bpm:84, root:55,wave:'triangle',notes:[0,3,5,7,10,7,5,3,0,null,0,3,5,3,0,null],perc:[300,0,0,600,300,0,0,0],bwave:'sawtooth',bass:[0,-2]}, /* 고르딘: 대장간 단조 */
 inkgol:   {bpm:66, root:57,wave:'sine',    notes:[0,null,3,null,7,8,7,null,3,null,2,0,null,null,0,null],harm:-12,len:2.4,bass:[0,8]}, /* 잉크골: 성기고 어두운 */
 c10irene: {bpm:88, root:64,wave:'triangle',notes:[0,2,4,6,7,6,4,2,0,2,4,7,9,7,4,null],bass:[0,2]},                  /* 이렌: 리디안 */
 c11ern:   {bpm:72, root:58,wave:'sine',    notes:[0,5,7,12,10,7,5,3,0,5,7,10,7,5,3,null],perc:[0,0,2500,0,0,0,2500,0],harm:12,bass:[0,5]}, /* 에른곶: 바닷바람 */
 p2c3city: {bpm:100,root:62,wave:'triangle',notes:[0,4,7,4,9,7,4,2,0,4,7,12,11,7,4,null],perc:[1200,0,600,0,1200,0,600,600],bass:[0,5,7,5]}, /* 솔타르: 계단 도시 활기 */
 p2c5hall: {bpm:60, root:53,wave:'sine',    notes:[0,null,7,null,5,null,3,null,0,null,10,null,7,null,null,null],harm:12,len:3,bass:[0,-4]}, /* 카논 대서고: 장엄 */
 p2c7city: {bpm:96, root:60,wave:'triangle',notes:[0,3,7,10,7,3,5,8,7,5,3,2,0,2,3,null],perc:[900,0,0,900,0,0,900,0],bass:[0,3]}, /* 솔타르 세는 길: 긴장 */
 p3c1kanon:{bpm:64, root:52,wave:'sine',    notes:[0,3,7,3,8,7,3,null,0,3,7,12,10,8,7,null],len:2.4,harm:-12,bass:[0,8,5]}, /* 지붕 없는 대장부실 */
 p3c4stair:{bpm:82, root:57,wave:'triangle',notes:[0,4,7,4,0,4,9,7,5,4,2,4,0,null,0,null],perc:[400,0,0,0,400,0,0,0],bass:[0,5]}, /* 아래불: 따뜻한 화덕 */
 p3c6camp: {bpm:58, root:55,wave:'sine',    notes:[0,null,4,null,7,null,4,null,2,null,5,null,4,null,null,null],len:3,harm:12,bass:[0,-5]}, /* 뼈배 만 밤: 고요 */
 p3c8bay:  {bpm:76, root:60,wave:'sine',    notes:[0,4,7,12,7,4,0,null,2,5,9,14,9,5,2,null],harm:7,len:2,bass:[0,2,5]},     /* 석 달 뒤: 희망 */
 kd_town:  {bpm:108,root:59,wave:'square',  vol:.05,notes:[0,3,5,7,5,3,0,null,0,3,5,8,7,5,3,null],perc:[1500,0,800,0,1500,800,0,800],bass:[0,-2,3]}, /* 카르덴: 쪽수 광장 시끌 */
 hr_town:  {bpm:116,root:62,wave:'triangle',notes:[0,2,4,7,9,7,4,2,0,2,4,7,12,9,7,null],perc:[2000,0,1000,1000,2000,0,1000,0],harm:12,bass:[0,7,5,7]}, /* 홍로섬: 축제 */
 as_town:  {bpm:90, root:64,wave:'sine',    notes:[0,7,0,7,2,9,2,9,4,11,4,11,5,12,7,null],perc:[3000,0,3000,0,3000,0,3000,0],bass:[0,2,4]},  /* 아스텔: 시계 바늘 */
 nx_town:  {bpm:74, root:56,wave:'triangle',notes:[0,1,5,7,8,7,5,1,0,null,8,7,5,4,1,null],harm:-12,len:2,perc:[0,0,700,0,0,0,700,350],bass:[0,1]} /* 밤시장: 수상한 */
};
Object.assign(GameAudio.score,Object.fromEntries(Object.entries(VILLAGE_SCORE).map(([k,v])=>['v_'+k,v])));
function themeFor(){if(!M)return null;if(VILLAGE_SCORE[M.id]&&M.safe!==false)return 'v_'+M.id;if(M.safe){/* 이름 없는 쉼터는 가장 가까운 마을 곡 */for(const p of M.portals||[])if(VILLAGE_SCORE[p.to])return 'v_'+p.to;}return null;}
