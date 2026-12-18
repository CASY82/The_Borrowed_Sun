/* ===== 몬스터·보스 효과음 — 1탄·2탄 공용 =====
   p9zd_sound_design 의 몬스터 소리(10갈래)를 넓힌다.
   1) 갈래 더하기: 기본 「퍽」(blob)으로 떨어지던 몬스터를 이름으로 다시 나눈다(고임·짐승·새·뱀·정령·벌레·버섯·구름·물·유리·재·인형·눈…). 녹틸도 재질 따라 소리가 다르다.
   2) 동작 소리: 맞닿을 때만 나던 소리에 더해, 덤비기 전 숨 고르기(tele)·달려들기(leap)에도 소리를 낸다. 멀면 작게, 화면 밖이면 안 낸다.
   3) 보스마다 고유 소리: 등장 포효 · 돌진 준비/돌진 · 뛰어올라 내려찍기 · 탄 쏘기 · 부하 부르기 · 벽에 박혀 비틀 · 맞는 소리 · 쓰러짐.
      보스 이름을 씨앗으로 음높이와 「표지음」(종·사슬·합창·유리·북·바람·톱니·물) 하나를 골라 보스끼리 다르게 들린다.
   레시피 한 줄 = [시작Hz, 끝Hz, 길이초, 파형|'noise', 볼륨, 지연초, (잡음 Q)] */
const MOB_FAM2=[[/셈틀/,'gear'],[/정령|별빛/,'spirit'],[/번개/,'shock'],[/고임|방울|웅덩이|기름|창고 심장|아기해|묵은해|거품 덩이|호박 덩이/,'goim'],
 [/여우|사슴|곰|산양|고양이|쥐|늑대|우두머리|짐승/,'beast'],[/까마귀|새$/,'bird'],[/뱀|도마뱀|거북|등딱지/,'reptile'],[/딱정벌레|벌레/,'bug'],[/해파리|물빛|물 /,'water'],
 [/버섯|포자|씨앗|이끼|갈대/,'spore'],[/구름|안개/,'cloud'],[/산호|해구|수로|저수조|거품|회색 물/,'water'],[/소금|렌즈|유리|별|먼지|빛/,'crystal'],
 [/잿|재 |폐허|돌산|달군/,'ash'],[/눈덩이|눈 /,'snow'],[/인형|가면|상자|소품|감독|사서|거인|손$|매듭|도장|지기|조항/,'doll'],[/녹틸/,'noct']];
Object.assign(MOB_ATK,{
 noct:[[300,130,.14,'triangle',.12],[700,220,.1,'noise',.06,0,2],[180,90,.08,'sine',.06,.05]],                    /* 녹틸: 퍽 + 말랑 */
 goim:[[150,70,.32,'sine',.13],[420,140,.28,'noise',.08,0,1.4],[320,620,.07,'sine',.05,.16],[280,560,.06,'sine',.04,.24]], /* 고임: 끈적하게 철퍽 + 기포 */
 beast:[[130,85,.3,'sawtooth',.08],[400,160,.25,'noise',.08,0,1.5],[900,300,.06,'noise',.08,.2,3]],              /* 으르렁 + 콱 */
 bird:[[950,620,.13,'sawtooth',.05],[900,580,.13,'sawtooth',.045,.16],[2600,1500,.06,'noise',.05,0,4]],           /* 까악까악 */
 reptile:[[5200,4000,.38,'noise',.07,0,1.2],[1400,1400,.02,'square',.05,.34],[300,150,.08,'triangle',.07,.34]],   /* 쉬익 + 덥석 */
 spirit:[[880,1760,.3,'sine',.06],[1320,2640,.28,'sine',.04,.04],[6000,3000,.25,'noise',.04,0,6]],               /* 반짝 휘감김 */
 shock:[[2400,600,.1,'square',.05],[2100,500,.09,'square',.045,.06],[6000,2500,.12,'noise',.07,0,3],[90,60,.15,'sawtooth',.05]], /* 지직 */
 bug:[[1900,1900,.02,'square',.05],[2100,2100,.02,'square',.05,.04],[1800,1800,.02,'square',.05,.08],[2200,2200,.02,'square',.05,.12],[300,160,.07,'triangle',.06,.13]], /* 딸깍딸깍 */
 water:[[500,1300,.07,'sine',.05],[620,1500,.06,'sine',.045,.06],[700,1700,.06,'sine',.04,.12],[1600,500,.2,'noise',.08,0,2.5]], /* 퐁퐁 + 촤 */
 spore:[[2200,700,.28,'noise',.09,0,2],[220,120,.1,'sine',.08],[3600,2000,.18,'noise',.035,.1,5]],              /* 퓨슉 포자 */
 cloud:[[500,2200,.42,'noise',.08,0,3],[330,440,.3,'sine',.04]],                                                /* 후우 */
 crystal:[[2600,2600,.18,'sine',.06],[3900,3900,.14,'sine',.04,.02],[7000,5000,.08,'noise',.05,0,6],[260,140,.06,'triangle',.05]], /* 챙 */
 ash:[[700,180,.32,'noise',.1,0,.9],[95,55,.25,'triangle',.1]],                                                 /* 버석 와르르 */
 snow:[[1300,400,.18,'noise',.08,0,1],[210,120,.12,'sine',.08]],                                                /* 퍽(눈) */
 doll:[[320,160,.07,'triangle',.1],[300,150,.07,'triangle',.09,.09],[900,400,.12,'noise',.06,0,2]]});             /* 딱딱 나무 */
Object.assign(MOB_HIT,{
 noct:[[200,80,.08,'triangle',.14],[500,200,.05,'noise',.05,0,2]],goim:[[180,90,.12,'sine',.12],[400,180,.1,'noise',.06,0,1.5]],beast:[[240,140,.09,'sawtooth',.06],[600,250,.06,'noise',.06,0,2]],
 bird:[[1400,900,.06,'sawtooth',.035]],reptile:[[3000,2000,.07,'noise',.06,0,2],[260,140,.05,'triangle',.07]],spirit:[[1760,1320,.1,'sine',.05]],shock:[[3000,900,.06,'square',.04]],
 bug:[[1600,1200,.03,'square',.05],[250,130,.05,'triangle',.07]],water:[[900,400,.08,'noise',.07,0,2],[500,900,.05,'sine',.04]],spore:[[1800,800,.1,'noise',.07,0,2]],
 cloud:[[900,500,.12,'noise',.06,0,2]],crystal:[[3200,2800,.08,'sine',.05],[5000,3000,.05,'noise',.04,0,5]],ash:[[600,200,.1,'noise',.09,0,1]],snow:[[1000,400,.08,'noise',.07,0,1]],
 doll:[[380,220,.05,'triangle',.1],[1200,700,.04,'noise',.05,0,3]]});
/* 덤비기 전 숨 고르기(tele) */
const MOB_WIND={
 dog:[[180,240,.25,'sawtooth',.04],[300,200,.25,'noise',.03,0,2]],bat:[[3000,3600,.1,'square',.02]],moth:[[2200,3000,.2,'noise',.04,0,6]],crab:[[1500,1500,.02,'square',.04],[1500,1500,.02,'square',.04,.12]],
 ink:[[200,320,.25,'sine',.05]],fire:[[600,1400,.3,'noise',.05,0,1]],frost:[[2400,3400,.25,'sine',.025]],gear:[[700,700,.02,'square',.04],[800,800,.02,'square',.04,.1],[900,900,.02,'square',.04,.2]],
 shade:[[90,140,.35,'sine',.06]],big:[[70,110,.4,'sawtooth',.05]],blob:[[220,380,.15,'sine',.05]],noct:[[220,380,.15,'sine',.05],[600,900,.08,'noise',.025,0,3]],
 goim:[[110,160,.35,'sine',.06],[300,600,.08,'sine',.03,.2]],beast:[[110,150,.35,'sawtooth',.05],[300,200,.3,'noise',.04,0,1.5]],bird:[[1200,1500,.08,'sawtooth',.025]],reptile:[[4500,5200,.3,'noise',.04,0,1.5]],
 spirit:[[660,990,.3,'sine',.03]],shock:[[3000,5000,.25,'noise',.04,0,3]],bug:[[1800,1800,.02,'square',.03],[1800,1800,.02,'square',.03,.06]],water:[[400,700,.2,'sine',.04]],
 spore:[[600,1000,.25,'noise',.035,0,3]],cloud:[[300,700,.35,'noise',.04,0,3]],crystal:[[2000,3000,.2,'sine',.025]],ash:[[300,500,.25,'noise',.04,0,1]],snow:[[600,900,.15,'noise',.035,0,2]],doll:[[260,260,.04,'triangle',.06]]};
const _mobFam2=mobFam;mobFam=function(d){const f=_mobFam2(d);if(f!=='blob'||!d)return f;for(const [re,g] of MOB_FAM2)if(re.test(d.name||''))return g;return 'noct';};

/* ---------- 보스 고유 소리 ---------- */
const BOSS_SIGL={
 bell:[[98,97,1.4,'sine',.08],[270,268,1,'sine',.04],[529,526,.6,'sine',.025]],
 chain:[[1250,1240,.3,'sine',.04],[2700,2690,.2,'sine',.03,.02],[1300,1290,.3,'sine',.04,.12],[2800,2790,.2,'sine',.03,.14],[3000,1500,.1,'noise',.05,0,4]],
 choir:[[220,210,.9,'sawtooth',.035],[277,265,.9,'sawtooth',.03],[330,315,.9,'sawtooth',.03]],
 glass:[[3400,3300,.4,'sine',.04],[5100,5000,.3,'sine',.03,.03],[8000,3000,.3,'noise',.05,0,5]],
 drum:[[110,45,.35,'sine',.13],[100,42,.35,'sine',.11,.18],[95,40,.4,'sine',.12,.36]],
 wind:[[300,1800,.9,'noise',.07,0,2.5]],
 gear:[[800,800,.03,'square',.05],[650,650,.03,'square',.05,.08],[900,900,.03,'square',.05,.16],[700,700,.03,'square',.05,.24]],
 tide:[[300,900,1,'noise',.07,0,.8],[60,80,1,'sine',.06]]};
const BOSS_SIGK=Object.keys(BOSS_SIGL);
const SIG_BY_FAM={goim:'tide',water:'tide',gear:'gear',ink:'bell',shade:'choir',crystal:'glass',frost:'glass',spirit:'glass',cloud:'wind',fire:'drum',big:'drum',beast:'drum',doll:'gear',crab:'chain'};
function bossSig(e){const d=e.d||{},key=d.id||d.name||'?';if(e._sig)return e._sig;const h=SND_hash(key),fam=mobFam(d);
 const sig=SIG_BY_FAM[fam]&&h%3!==0?SIG_BY_FAM[fam]:BOSS_SIGK[h%BOSS_SIGK.length];
 return e._sig={fam,k:.5+(h%13)*.025,sig,id:key};}
const P2=(r,k,v)=>r.map(n=>[n[0]*k,n[1]*k,n[2],n[3],n[4]*(v??1),...n.slice(5)]);
function bossRecipe(e,move){const s=bossSig(e),atk=MOB_ATK[s.fam]||MOB_ATK.noct,hit=MOB_HIT[s.fam]||MOB_HIT.noct,k=s.k,sig=BOSS_SIGL[s.sig];
 switch(move){
  case 'appear':return [...P2(atk,k*.8,1.2),[75*k*2,45*k*2,.9,'sawtooth',.09,.05],[500,90,.9,'noise',.1,.05,.9],...P2(sig,1,1).map(n=>{const m=[...n];m[5]=(m[5]||0)+.25;return m;})];
  case 'teleC':return [[55*k*2,120*k*2,.55,'sawtooth',.07],[200,500,.5,'noise',.05,0,1.2],...P2(atk,k,.5).map(n=>{const m=[...n];m[5]=(m[5]||0)+.3;return m;})];
  case 'charge':return [[300,1400,.55,'noise',.1,0,1.4],...P2(atk,k,1),...P2(sig,1,.6)];
  case 'dazed':return [[2200,180,.6,'noise',.11,0,.8],[70,32,.55,'triangle',.14],[1500,1500,.5,'sine',.02,.1],[1800,1800,.4,'sine',.015,.12]];
  case 'teleS':return [[220*k*2,70*k*2,.4,'sine',.08],[150,300,.35,'noise',.04,0,1]];
  case 'slam':return [[600,2200,.25,'noise',.06,0,2]];
  case 'land':return [[95,30,.75,'sine',.16],[450,70,.6,'noise',.12,0,.8],...P2(sig,1,.5).map(n=>{const m=[...n];m[5]=(m[5]||0)+.1;return m;})];
  case 'teleP':return [[300*k*2,900*k*2,.45,'sine',.05],[1200,2400,.4,'noise',.03,0,4],...P2(hit,k*1.4,.6)];
  case 'shoot':return [...P2(atk,k*1.25,.7),...P2(atk,k*1.35,.6).map(n=>{const m=[...n];m[5]=(m[5]||0)+.07;return m;}),...P2(atk,k*1.45,.5).map(n=>{const m=[...n];m[5]=(m[5]||0)+.14;return m;})];
  case 'summon':return [[220*k*2,230*k*2,.7,'sawtooth',.045],[330*k*2,345*k*2,.7,'sawtooth',.035,.05],...P2(sig,1,.7)];
  case 'hit':return [...P2(hit,k,1.1),[110*k*2,55*k*2,.14,'sine',.09]];
  case 'die':return [[220*k*2,40,1.4,'sawtooth',.09],[900,90,1.4,'noise',.11,0,.8],...P2(atk,k*.7,1),...P2(sig,1,1).map(n=>{const m=[...n];m[5]=(m[5]||0)+.4;return m;}),[60,28,1.2,'sine',.14,.3]];}
 return null;}
const isBossE=e=>!!(e&&(e.boss||e.fboss||e.gb||e.rboss||(e.d&&e.d.id&&/boss|_fb|_mb/.test(e.d.id))));
function sfxNear(e){if(typeof P==='undefined'||!P||!e)return 0;const dx=Math.abs(P.x+P.w/2-(e.x+(e.w||0)/2)),dy=Math.abs(P.y-e.y);const d=Math.hypot(dx,dy*1.5);return d<280?1:d<640?1-(d-280)/360:0;}
function mobSay(e,name,recipe,gap){if(!recipe||!GameAudio.ok())return;const v=isBossE(e)?1:sfxNear(e);if(v<=.05)return;GameAudio.playRecipe(name,v<1?P2(recipe,1,v):recipe,gap??.09);}
const MOVE_OF={tele:'tele',leap:'leap',teleC:'teleC',charge:'charge',dazed:'dazed',teleS:'teleS',slam:'slam',teleP:'teleP',summon:'summon'};
function onMobState(e,from,to){const d=e.d||{};
 if(isBossE(e)){const s=bossSig(e);let mv=MOVE_OF[to];if(from==='slam'&&to==='walk')mv='land';else if(from==='teleP'&&to==='walk')mv='shoot';
  if(mv&&mv!=='tele'&&mv!=='leap')mobSay(e,'boss_'+mv+'_'+s.id,bossRecipe(e,mv),.25);else if(mv)mobSay(e,'boss_'+mv+'_'+s.id,bossRecipe(e,mv==='tele'?'teleC':'charge'),.25);return;}
 const f=mobFam(d),pk=mobPitch(d);
 if(to==='tele')mobSay(e,'mw_'+f,SND_p(MOB_WIND[f]||MOB_WIND.blob,pk),.12);
 else if(to==='leap')mobSay(e,'ml_'+f,SND_p(MOB_ATK[f]||MOB_ATK.blob,pk*1.05).map(n=>{const m=[...n];m[4]*=.8;return m;}),.1);}
const _updateMob_ms=updateMob;updateMob=function(e,dt){const from=e.state;const r=_updateMob_ms(e,dt);
 try{if(e.state!==from&&!e.gone)onMobState(e,from,e.state);
  if(isBossE(e)&&!e._appeared&&!e.gone){e._appeared=1;const s=bossSig(e);mobSay(e,'boss_appear_'+s.id,bossRecipe(e,'appear'),1);}}catch(_){}
 return r;};
const _hitMob_ms=hitMob;hitMob=function(e,...a){const hp=e&&e.hp,r=_hitMob_ms(e,...a);try{if(e&&isBossE(e)&&e.hp<hp){const s=bossSig(e);mobSay(e,'boss_hit_'+s.id,bossRecipe(e,'hit'),.16);}}catch(_){}return r;};
const _harvest_ms=harvest;harvest=function(e,...a){const boss=e&&!e.gone&&isBossE(e);const r=_harvest_ms(e,...a);try{if(boss){const s=bossSig(e);mobSay(e,'boss_die_'+s.id,bossRecipe(e,'die'),1);}}catch(_){}return r;};
