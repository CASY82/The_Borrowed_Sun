/* ===== 각성 (기획서 3장) — 1차 강제(1부 12장 입장), 2·3차는 엔딩 후 콘텐츠 조건. 스킬 36개 · 시험 · 단축키 2묶음 ===== */
const AWK=(id,o)=>SK(Object.assign({id,max:20},o));
SKILLS.seon.push(
  AWK('s1_lens',  {tab:'aw1',row:0,col:0,ic:'arc',  sh:'고리',  name:'렌즈 고리',active:true,cost:14,cd:0.7,xpre:['lamp'],syn:[['lamp',4],['arc',4]],
     desc:l=>'고리를 던져 적 사이를 '+(3+Math.floor(l/10))+'번 튕기며 각 '+pct(220+l*14)+' 피해'}),
  AWK('s1_wick',  {tab:'aw1',row:0,col:2,ic:'flame',name:'심지 돋우기',desc:l=>'광 최대 '+(60+l*2)+' · 청구 재사용 '+(6-l*0.1).toFixed(1)+'초'}),
  AWK('s1_prism', {tab:'aw1',row:1,col:1,ic:'beam', sh:'프리즘',name:'프리즘 갈래',active:true,cost:24,cd:2.5,pre:['s1_lens'],syn:[['s1_lens',5],['beam',3]],
     desc:l=>'앞쪽 부채꼴로 빛 '+(5+Math.floor(l/15))+'갈래 · 갈래마다 '+pct(170+l*12)+' 피해 (같은 적 최대 2갈래)'}),
  AWK('s1_tower', {tab:'aw1',row:2,col:2,ic:'tower',sh:'등대',  name:'돌아가는 등대',active:true,cost:30,cd:12,pre:['s1_wick'],syn:[['beacon',3]],
     desc:l=>'10초 동안 등대 빛 · 1초마다 주변 최대 6명에게 '+pct(80+l*8)+' 피해 · 광 초당 +'+(l*0.1).toFixed(1)}),
  AWK('s1_hone',  {tab:'aw1',row:3,col:0,ic:'eye',  name:'렌즈 연마',pre:['s1_prism'],desc:l=>'1차 스킬 피해 +'+(l*1.5).toFixed(1)+'% · 기본 트리 스킬 피해 +'+(l*0.5).toFixed(1)+'%'}),
  AWK('s1_rings', {tab:'aw1',row:4,col:1,ic:'sun',  sh:'켜기',  name:'안쪽부터 켜지는 고리',active:true,cost:50,cd:14,pre:['s1_hone','s1_tower'],syn:[['s1_lens',4],['s1_prism',4],['dawn',2]],
     desc:l=>'가까운 적부터 최대 12명에게 차례로 '+pct(420+l*30)+' 피해'}),
  AWK('s2_give',  {tab:'aw2',row:0,col:0,ic:'beam', sh:'돌림',  name:'돌려주는 빛',active:true,cost:20,cd:0.9,xpre:['s1_lens'],syn:[['s1_lens',3],['s1_prism',3]],
     desc:l=>'앞을 꿰뚫는 빛 '+pct(380+l*22)+' 피해 · 맞힌 적 1명당 광 +1 (최대 4)'}),
  AWK('s2_reed',  {tab:'aw2',row:0,col:2,ic:'flame',sh:'갈대불',name:'갈대불',active:true,cost:26,cd:6,syn:[['s1_tower',3]],
     desc:l=>'5초 동안 앞 바닥에 갈대불 · 0.5초마다 '+pct(60+l*5)+' 피해'}),
  AWK('s2_unlent',{tab:'aw2',row:1,col:1,ic:'feather',name:'빌리지 않은 불',pre:['s2_give'],desc:l=>'광을 쓰지 않을 확률 +'+(l*0.5).toFixed(1)+'%'}),
  AWK('s2_watch', {tab:'aw2',row:2,col:2,ic:'bell', sh:'파수',  name:'긴 밤의 파수',active:true,cost:30,cd:30,pre:['s2_reed'],
     desc:l=>'15초 동안 기본 공격 3타째마다 빛살 '+pct(150+l*10)+' · 받는 피해 -'+(10+l*0.5).toFixed(1)+'%'}),
  AWK('s2_equinox',{tab:'aw2',row:3,col:0,ic:'sun', name:'춘분',pre:['s2_unlent'],desc:l=>'2차 스킬 피해 +'+(l*2)+'% · 1차 스킬 피해 +'+l+'%'}),
  AWK('s2_ontime',{tab:'aw2',row:4,col:1,ic:'rain', sh:'제날',  name:'제날에 오는 해',active:true,cost:60,cd:22,pre:['s2_equinox','s2_watch'],syn:[['s2_give',4],['s1_rings',3]],
     desc:l=>'1초 모은 뒤 화면 전체에 '+pct(900+l*60)+' 피해 · 일반 적 2초 기절'}),
  AWK('s3_hand',  {tab:'aw3',row:0,col:0,ic:'orb',  sh:'건넴',  name:'건네는 해',active:true,cost:24,cd:1.0,xpre:['s2_give'],syn:[['s2_give',3],['s1_lens',2]],
     desc:l=>'작은 해를 던져 '+pct(600+l*34)+' 피해 · 주변에 그 절반'}),
  AWK('s3_tag',   {tab:'aw3',row:0,col:2,ic:'hand', name:'손등의 빛',desc:l=>'교대해 들어오면 첫 스킬 피해 +'+(20+l*2)+'% · 교대 재사용 '+(1.5-l*0.03).toFixed(2)+'초 · 브란에게 교대할 때 브란 광 +'+l}),
  AWK('s3_three', {tab:'aw3',row:1,col:1,ic:'swirl',sh:'세 해', name:'세 세계를 도는 해',active:true,cost:36,cd:7,pre:['s3_hand'],syn:[['s1_tower',2],['s2_reed',2]],
     desc:l=>'6초 동안 해 3개가 주위를 돌며 0.4초마다 '+pct(140+l*9)+' 피해'}),
  AWK('s3_pillar',{tab:'aw3',row:2,col:2,ic:'tower',sh:'기둥',  name:'빛의 기둥',active:true,cost:44,cd:10,pre:['s3_tag'],syn:[['s1_rings',3]],
     desc:l=>'앞에 기둥을 내려 '+pct(800+l*45)+' 피해 · 3초 동안 주변 적 받는 피해 +15%'}),
  AWK('s3_nokeep',{tab:'aw3',row:3,col:0,ic:'feather',name:'건넨 것은 가져오지 않는다',pre:['s3_three'],desc:l=>'3차 스킬 피해 +'+(l*2.5).toFixed(1)+'% · 모든 스킬 광 소모 -'+(l*0.5).toFixed(1)+'%'}),
  AWK('s3_again', {tab:'aw3',row:4,col:1,ic:'sun',  sh:'또 와', name:'또 와',active:true,cost:60,cd:30,pre:['s3_nokeep','s3_pillar'],syn:[['s3_hand',3],['s2_ontime',3]],
     desc:l=>'6초 동안 재사용 진행 2배 · 광 초당 +6 · 끝날 때 화면 전체 '+pct(1200+l*80)+' 피해'}));
SKILLS.bran.push(
  AWK('b1_writ',  {tab:'aw1',row:0,col:0,ic:'scroll',sh:'영장',name:'집행 영장',active:true,cost:12,cd:0.8,xpre:['chain'],syn:[['chain',4],['collect',3]],
     desc:l=>'앞 적 최대 3명에게 '+pct(260+l*16)+' 피해 · 영장 표식 4초 (거두면 H +5)'}),
  AWK('b1_seal',  {tab:'aw1',row:0,col:2,ic:'loop', name:'봉인 사슬',desc:l=>'적 처치 시 브란의 HP +'+(1+l*0.1).toFixed(1)+'%'}),
  AWK('b1_levy',  {tab:'aw1',row:1,col:0,ic:'chain',sh:'징수',  name:'연쇄 징수',active:true,cost:22,cd:3,pre:['b1_writ'],syn:[['b1_writ',5],['bind',3]],
     desc:l=>'적 사이를 '+(5+Math.floor(l/10))+'번 튕기며 각 '+pct(190+l*13)+' 피해 · 빚 1당 +0.5%'}),
  AWK('b1_tag',   {tab:'aw1',row:2,col:2,ic:'stamp',sh:'딱지',  name:'압류 딱지',active:true,cost:18,cd:10,pre:['b1_seal'],
     desc:l=>'6초 동안 받는 피해 +'+(15+l)+'% · 쓰러지면 주변에 '+pct(300+l*20)+' 피해'}),
  AWK('b1_book',  {tab:'aw1',row:3,col:0,ic:'ledger',name:'집행 장부',pre:['b1_levy'],desc:l=>'1차 스킬 피해 +'+(l*1.5).toFixed(1)+'% · 빚 한도 +'+l}),
  AWK('b1_all',   {tab:'aw1',row:4,col:1,ic:'hammer',sh:'집행',name:'일괄 집행',active:true,cost:46,cd:13,pre:['b1_book','b1_tag'],syn:[['b1_writ',4],['b1_levy',4],['fore',2]],
     desc:l=>'넓은 범위를 세 번 내려쳐 각 '+pct(420+l*30)+' 피해 · HP 30% 이하 일반 적은 즉시 처치'}),
  AWK('b2_clear', {tab:'aw2',row:0,col:0,ic:'scale',sh:'청산',  name:'청산 일격',active:true,cost:16,cd:0.9,xpre:['b1_writ'],syn:[['strike',3],['b1_all',3]],
     desc:l=>'앞을 내려쳐 '+pct(420+l*24)+' 피해 · 빚이 있으면 빚 -2'}),
  AWK('b2_nofee', {tab:'aw2',row:0,col:2,ic:'percent',name:'덧빛 없음',desc:l=>'덧빛이 붙는 빚 '+(20+l)+' · 덧빛 간격 +'+(l*0.1).toFixed(1)+'초'}),
  AWK('b2_offset',{tab:'aw2',row:1,col:1,ic:'coin', sh:'상계',  name:'상계',active:true,cost:0,cd:8,pre:['b2_clear'],
     desc:l=>'빚을 최대 30 써서 빚 1당 '+pct(25+l*2)+' 피해 (빚이 없으면 쓸 수 없음)'}),
  AWK('b2_joint', {tab:'aw2',row:2,col:2,ic:'book', sh:'연대',  name:'연대 장부',active:true,cost:24,cd:30,pre:['b2_nofee'],
     desc:l=>'15초 동안 두 사람 받는 피해 -'+(10+l*0.5).toFixed(1)+'% · 교대해 들어오는 쪽 HP +'+(2+l*0.1).toFixed(1)+'%'}),
  AWK('b2_settle',{tab:'aw2',row:3,col:0,ic:'weight',name:'결산',pre:['b2_offset'],desc:l=>'2차 스킬 피해 +'+(l*2)+'% · 1차 스킬 피해 +'+l+'%'}),
  AWK('b2_forgive',{tab:'aw2',row:4,col:1,ic:'ledger',sh:'탕감',name:'장부 탕감',active:true,cost:50,cd:22,pre:['b2_settle','b2_joint'],syn:[['b2_clear',4],['b1_all',3]],
     desc:l=>'화면 전체에 '+pct(950+l*60)+' 피해 · 빚·덧빛 0 · 3초 동안 받는 피해 -30%'}),
  AWK('b3_bond',  {tab:'aw3',row:0,col:0,ic:'chain',sh:'보증',  name:'보증의 사슬',active:true,cost:22,cd:1.0,xpre:['b2_clear'],syn:[['b2_clear',3],['b1_writ',2]],
     desc:l=>'사슬을 길게 뻗어 '+pct(650+l*36)+' 피해 · 일반 적을 끌어옴'}),
  AWK('b3_back',  {tab:'aw3',row:0,col:2,ic:'anvil',name:'등을 지키는 자',desc:l=>'세온이 쓰러질 피해를 받으면 대신 교대해 '+(60-l*1.5).toFixed(1)+'%만 받음 · 재사용 '+(120-l*2)+'초'}),
  AWK('b3_cosign',{tab:'aw3',row:1,col:1,ic:'loop', sh:'연대',  name:'연대보증',active:true,cost:34,cd:8,pre:['b3_bond'],syn:[['b1_levy',2],['bind',2]],
     desc:l=>'주변 적 최대 10을 4초 묶어 '+pct(300+l*18)+' 피해 · 받은 피해의 '+(20+l)+'%를 나눠 줌'}),
  AWK('b3_sign',  {tab:'aw3',row:2,col:2,ic:'stamp',sh:'서명',  name:'보증인의 서명',active:true,cost:40,cd:12,pre:['b3_back'],syn:[['fore',3]],
     desc:l=>'바로 앞 하나에 '+pct(1500+l*80)+' 피해 · 보스에게 +20%'}),
  AWK('b3_nextyr',{tab:'aw3',row:3,col:0,ic:'hourglass',name:'다음 해에도',pre:['b3_cosign'],desc:l=>'3차 스킬 피해 +'+(l*2.5).toFixed(1)+'% · 최대 HP +'+l+'%'}),
  AWK('b3_names', {tab:'aw3',row:4,col:1,ic:'scale',sh:'세 이름',name:'세 사람의 이름',active:true,cost:60,cd:30,pre:['b3_nextyr','b3_sign'],syn:[['b3_bond',3],['b2_forgive',3]],
     desc:l=>'8초 동안 0.8초마다 화면 안 최대 12명에게 '+pct(260+l*16)+' · 끝에 '+pct(1300+l*85)+' 피해'}));
TABCOL.aw1=['#fff0c0','#e8b040','#7a5010'];TABCOL.aw2=['#ffd8c8','#e0704a','#7a2a14'];TABCOL.aw3=['#fff8e8','#f0d080','#8a6a30'];
const AW_NAME={seon:['','렌즈지기','되돌림 빛','건네는 해'],bran:['','집행관','청산인','첫 보증인']};
function awSt(){S.aw=S.aw||{};for(const k of ['seon','bran'])S.aw[k]=S.aw[k]||{};S.aw.prog=S.aw.prog||{};return S.aw;}
function awDone(who,n){return (S.aw&&S.aw[who]&&S.aw[who][n])==='done';}
awLvOf=function(who){let n=0;for(const k of [1,2,3])if(awDone(who,k))n=k;return n;};
const AW_TRIAL={seon:{1:'aw1s',2:'aw2s',3:'aw3s'},bran:{1:'aw1b',2:'aw2b',3:'aw3b'}};
/* 시험 퀘스트 (J 창에도 나온다). 받기·각성은 K 창 각성 페이지에서, 쉬는 곳에서만 */
Object.assign(QUESTS,{
  aw1s:{kind:'awaken',name:'렌즈지기의 시험',npc:'@seon',who:'seon',lvl:1,preLv:30,preCh:'c10',blurb:'세온 1차 각성',
    steps:[{need:{type:'harvest',who:'seon',n:40},prog:'세온으로 녹틸 40마리를 처치하자'},{need:{type:'awk',key:'s_multi',n:15},prog:'세온으로 녹틸 3마리 이상을 한꺼번에 쓰러뜨리자 · 15번 (스킬 한 방에 셋 이상)'}],
    start:'(등대 렌즈의 고리는 안쪽부터 하나씩 켜진다. 한 점에 모인 빛이 고리를 거치며 넓게 퍼진다.)',prog:'',done:['(등대 렌즈의 고리는 안쪽부터 하나씩 켜진다. 한 점에 모은 빛이 바다 끝까지 간다.)','한 번의 빛으로 여럿을. 렌즈지기의 빛이다.'],reward:{xp:0,coin:0,items:[]}},
  aw1b:{kind:'awaken',name:'집행관 승급',npc:'@bran',who:'bran',lvl:1,preLv:30,preCh:'c10',open:()=>S.tagUnlocked,blurb:'브란 1차 각성',
    steps:[{need:{type:'awk',key:'b_debt',n:20},prog:'빚을 진 채로 브란이 녹틸 20마리를 처치하자 (빚 10 이상 · 빚이 줄어든 뒤 4초까지 인정) · '+KT.claim+' 청구로 빚을 진다'},{need:{type:'cond',n:1,fn:()=>(awSt().prog.aw1b_r||0)>=100},prog:KT.repay+' 갚기로 빚을 합계 100 갚자 (거둔 빛 → 모자라면 광으로 갚는다)'}],
    start:'추심관의 셈은 정확해야 한다.',prog:'',done:['추심관의 셈은 정확해야 한다. 빌린 만큼, 갚은 만큼. 덧빛 하나까지.','(장부에 붉은 인장이 찍힌다.)'],reward:{xp:0,coin:0,items:[]}},
  aw2s:{kind:'awaken',name:'돌려주는 빛',npc:'@seon',who:'seon',lvl:2,preLv:70,preClear:true,blurb:'세온 2차 각성',
    steps:[{need:{type:'item',item:'ember',n:3},prog:'「빌린 불씨」 3개 · 고래뼈 해안의 필드 보스는 반드시, 아래불·고래뼈 해안·씨앗 들판의 짙은 녹틸은 가끔 준다'}],
    start:'해는 이제 돌아와. 그런데 넌 아직 빌리는 법만 알지.',prog:'',done:['(세온이 불씨를 하나씩 등에 돌려준다.)','해는 이제 돌아와. 그런데 넌 아직 빌리는 법만 알지. — 이제는 아니야.'],reward:{xp:0,coin:0,items:[]}},
  aw2b:{kind:'awaken',name:'덧빛 없는 장부',npc:'@bran',who:'bran',lvl:2,preLv:70,preClear:true,blurb:'브란 2차 각성',
    steps:[{need:{type:'awk',key:'b_nostack',n:150},prog:'덧빛이 한 번도 붙지 않은 채 브란이 녹틸 150마리 (붙으면 처음부터)'}],
    start:'작년엔 예순, 재작년엔 쉰일곱이었지.',prog:'',done:['작년엔 예순, 재작년엔 쉰일곱이었지. 이제 그 칸은 비워 둬도 돼.','(브란이 장부의 덧빛 칸에 줄을 긋는다.)'],reward:{xp:0,coin:0,items:[]}},
  aw3s:{kind:'awaken',name:'건네는 해',npc:'@seon',who:'seon',lvl:3,preLv:100,blurb:'세온 3차 각성',
    steps:[{need:{type:'boss',mob:'awshadow',n:1},prog:'처음 · 빛의 기둥에서 「처음의 그림자」를 거두자 (뱃길)'}],
    start:'빌려주러가 아니라, 건네주러.',prog:'',done:['(기둥 밑동의 글자 위로 해가 지나간다. 세온은 읽지 않는다. 건넨 것을 도로 가져오는 법은 없다.)'],reward:{xp:0,coin:0,items:[]}},
  aw3b:{kind:'awaken',name:'첫 보증인',npc:'@bran',who:'bran',lvl:3,preLv:100,blurb:'브란 3차 각성',
    steps:[{need:{type:'awk',key:'b_guard',n:1},prog:'에이라 남쪽 끝 · 마지막 등 앞에서 60초를 지키자 (뱃길)'}],
    start:'보증인은 돌아가는 사람 뒤에 남는 법이다.',prog:'',done:['보증인은 돌아가는 사람 뒤에 남는 법이다. 그런데 남는 자리를 번갈아 지킬 수는 있지.'],reward:{xp:0,coin:0,items:[]}}});
ITEMS.ember={name:'빌린 불씨',type:'etc',icon:'crystal',color:['#fff0c0','#ff9a40','#a83a10'],sell:0,desc:'세온 2차 각성 시험 재료'};
function awPre(who,n){return n===1||awDone(who,n-1);}
function awCanStart(who,n){const q=QUESTS[AW_TRIAL[who][n]];if(awDone(who,n))return '이미 각성했다';if(!awPre(who,n))return (n-1)+'차 각성 먼저';if(S.lv<q.preLv)return 'Lv '+q.preLv+' 필요';if(q.preCh&&!chDone(q.preCh))return '1부 10장을 마친 뒤';
  if(q.preClear&&!chDone('p3c12'))return '이야기를 끝까지 본 뒤';if(q.open&&!q.open())return '브란과 함께한 뒤';return null;}
function awStart(who,n){const why=awCanStart(who,n);if(why){toast(why);return;}if(!M.safe){toast('시험은 쉬는 곳(마을)에서 받을 수 있다');return;}const id=AW_TRIAL[who][n];awSt();qAccept(id);
  if(id==='aw1s')S.aw.prog.aw1s_l=0;if(id==='aw1b')S.aw.prog.aw1b_r=0;}
function awFinish(who,n){const id=AW_TRIAL[who][n];if(!qReady(id))return;if(!M.safe){toast('각성은 쉬는 곳(마을)에서');return;}const q=QUESTS[id];
  talk(who,C[who].name,[].concat(q.done),null,()=>{qSt(id).st='done';qSt(id).cnt=1;awSt()[who][n]='done';C[who].spFree+=3;awSt()[who].freeReset=1;S.flash=0.6;burst(P.x+5,P.y+6,'#fff2c8',50,140);
    vfx.push({k:'ring',col:'255,240,200',r0:6,r1:90,t:0.8,T:0.8});toast(C[who].name+' '+n+'차 각성 · 「'+AW_NAME[who][n]+'」 · SP +3 · '+KT.winSkill+' 스킬 창 각성 트리',4);logMsg(n+'차 각성 「'+AW_NAME[who][n]+'」','#ffe08a');save();});}
/* 시험 진행 카운트 */
const _trySpend_aw=trySpend;trySpend=function(ch,cost){if(ch.id==='seon'&&rank(ch,'s3_nokeep'))cost=Math.round(cost*(1-rank(ch,'s3_nokeep')*0.005));const ok=_trySpend_aw(ch,cost);
  return ok;};
const _harvest_aw=harvest;harvest=function(e,full){const was=e.gone;_harvest_aw(e,full);if(was||e.noReward)return;
  if(P.cur==='seon'&&qActive('aw1s')&&qSt('aw1s').step===1){const t=S.time;if(t-awMulti.t>0.35){awMulti.n=0;awMulti.hit=false;}awMulti.t=t;awMulti.n++;if(awMulti.n>=3&&!awMulti.hit){awMulti.hit=true;qBump('awk',1,{key:'s_multi'});const c=qProgress('aw1s');if(c<15)toast('한꺼번에 '+awMulti.n+' · 렌즈지기의 시험 '+c+' / 15',1.4);}}
  if(P.cur==='bran'){if(qActive('aw1b')&&qSt('aw1b').step===0){if(C.bran.D>=10||S.time-(S.awDebtT??-99)<=4)qBump('awk',1,{key:'b_debt'});else if(S.time-(S.awDebtTip??-99)>8){S.awDebtTip=S.time;toast('빚이 없어 인정되지 않았다 · '+KT.claim+' 청구로 빚을 지자 (빚 10 이상)',3);}}if(qActive('aw2b'))qBump('awk',1,{key:'b_nostack'});}
  if(qActive('aw2s')&&(e.elite&&Math.random()<0.2||e.fboss)&&['hf_lavastair','hf_whalebone','hf_seedfield'].includes(M.id))addItem('ember',1);};
const _qMatch_aw=qMatch;qMatch=function(need,ctx){if(need.type==='awk')return need.key===(ctx||{}).key;return _qMatch_aw(need,ctx);};
let awPrevD=0,awAlarm=0;const awMulti={t:-9,n:0,hit:false};
const _updateTQ_aw=updateTQ;updateTQ=function(dt){_updateTQ_aw(dt);const b=C.bran;
  if(qActive('aw1b')&&qSt('aw1b').step===1){if(b.D<awPrevD&&b.out<=0){awSt().prog.aw1b_r=(S.aw.prog.aw1b_r||0)+(awPrevD-b.D);}}awPrevD=b.D;if(b.D>=10)S.awDebtT=S.time;
  if(qActive('aw2b')&&b.stack>0&&qSt('aw2b').n){qSt('aw2b').n=0;toast('덧빛이 붙었다 · 덧빛 없는 장부가 처음부터',2.4);}
  if(pressed.slotPage)swapSlotPage();
  if(S.lv>=30&&!S.awHint&&!(awDone('seon',1)&&awDone('bran',1))&&chs('c10').done){S.awHint=1;toast('1부 12장으로 가려면 두 사람 모두 1차 각성을 마쳐야 한다 · '+KT.winSkill+' 스킬 창 → 각성 트리',4.5);}};
/* 1차 강제: 일식궁 마당의 열린 문, 그리고 12장 이후 아직 시작하지 않은 장의 첫 박자 */
const aw1Both=()=>awDone('seon',1)&&awDone('bran',1);
function aw1Left(){return ['seon','bran'].filter(w=>!awDone(w,1)).map(w=>C[w].name+' 「'+QUESTS[AW_TRIAL[w][1]].name+'」').join(', ');}
const _useThing_aw=useThing;useThing=function(it){if(it.k==='portal'&&it.p.to==='c12hall'&&!chDone('c12')&&!aw1Both()){talk('seon','세온',['(문 너머가 밝다. 아직은 아니다. 빌린 빛을 남겨 두는 법부터.)']);toast('1차 각성 필요 · 남은 시험: '+aw1Left()+' · '+KT.winSkill+' 스킬 창',4.5);return;}_useThing_aw(it);};
const _beatReady_aw=beatReady;beatReady=function(ch,b){const i=CHAPTERS.findIndex(c=>c.id==='c12');if(!aw1Both()&&CHAPTERS.indexOf(ch)>=i&&!chs(ch.id).started){if(!S.awBlockT||S.time-S.awBlockT>6){S.awBlockT=S.time;toast('다음 장으로 가려면 두 사람 모두 1차 각성이 필요하다 · '+KT.winSkill+' 스킬 창',4);}return false;}return _beatReady_aw(ch,b);};
/* 단축키 2묶음: A S X C ↔ A2 S2 X2 C2 — 표시·키·터치 버튼은 p9zzzzzl_slot_page */
function slotPageOpen(){return awDone('seon',1)||awDone('bran',1);}
function swapSlotPage(){if(!slotPageOpen()){toast('스킬 칸 묶음 2는 1차 각성 뒤에 열린다');return;}
  for(const id in C){const k=C[id].keys;for(const s of SLOT_KEYS){const t=k[s];k[s]=k[s+'2']||null;k[s+'2']=t||null;}}S.slotPage=S.slotPage?0:1;toast('스킬 칸 묶음 '+(S.slotPage+1),1.2);}
/* 각성 스킬 효과 */
function nearest(n,r){const c=pc();return live().map(e=>({e,d:Math.hypot(e.x+e.w/2-c.x,e.y+e.h/2-c.y)})).filter(o=>o.d<r).sort((a,b)=>a.d-b.d).slice(0,n).map(o=>o.e);}
function front(len,h,y0){const c=pc(),f=P.face;return {x:f>0?c.x:c.x-len,y:(y0==null?P.y+P.h/2:y0)-h/2,w:len,h};}
function hitBox(hb,m,kb){let n=0;for(const e of live())if(overlap(hb,e)){hitMob(e,m,kb||0);n++;}return n;}
function chainHits(first,n,m,r){let cur=first,seen=new Set();for(let i=0;i<n&&cur;i++){const e=cur;seen.add(e);later(i*0.07,()=>{if(!e.gone){hitMob(e,m,0);vfx.push({k:'line',x:e.x+e.w/2,y:e.y+e.h/2,t:0.25,T:0.25});}});
  cur=live().filter(o=>!seen.has(o)).map(o=>({o,d:Math.hypot(o.x-e.x,o.y-e.y)})).filter(o=>o.d<(r||140)).sort((a,b)=>a.d-b.d)[0];cur=cur&&cur.o;}}
function screenAll(){return live().filter(e=>Math.abs(e.x-P.x)<260&&Math.abs(e.y-P.y)<160);}
const _hitMob_aw=hitMob;hitMob=function(e,m,kb,tag){if(e.tagUp&&e.tagUp>S.time)m*=1+e.tagPct/100;if(e.pilUp&&e.pilUp>S.time)m*=1.15;return _hitMob_aw(e,m,kb,tag);};
function awEffect(ch,sid,l){const s=skDef(ch,sid),M2=b=>skMult(ch,s,b),f=P.face,c=pc();ch.tagFirst=0;
  switch(sid){
    case 's1_lens':{const t=nearest(1,200)[0];if(t)chainHits(t,3+Math.floor(l/10),M2(220+l*14),140);vfx.push({k:'ring',col:'255,230,150',r0:4,r1:24,t:0.3,T:0.3});break;}
    case 's1_prism':{const n=5+Math.floor(l/15),cnt=new Map();for(let i=0;i<n;i++){const a=(-30+60*i/(n-1))*Math.PI/180;later(i*0.03,()=>{const ex=c.x+f*Math.cos(a)*200,ey=c.y+Math.sin(a)*200;vfx.push({k:'line',x:ex,y:ey,t:0.2,T:0.2});
      for(const e of live()){const k=cnt.get(e)||0;if(k>=2)continue;const dx=(e.x+e.w/2-c.x)*f,dy=e.y+e.h/2-c.y;if(dx>0&&dx<210&&Math.abs(Math.atan2(dy,dx)-a)<0.12){hitMob(e,M2(170+l*12),f*40);cnt.set(e,k+1);}}});}break;}
    case 's1_tower':{const x0=c.x,y0=c.y;for(let i=0;i<10;i++)later(i+0.5,()=>{vfx.push({k:'ring',col:'255,220,140',r0:10,r1:100,t:0.4,T:0.4});let k=0;for(const e of live()){if(k>=6)break;if(Math.hypot(e.x+e.w/2-x0,e.y+e.h/2-y0)<100){hitMob(e,M2(80+l*8),0);k++;}}ch.L=Math.min(Lmx(ch),ch.L+l*0.1);});break;}
    case 's1_rings':{nearest(12,260).forEach((e,i)=>later(i*0.06,()=>{if(!e.gone){hitMob(e,M2(420+l*30),0);vfx.push({k:'ray',x:e.x+e.w/2,y:e.y+e.h,t:0.3,T:0.3});}}));S.flash=0.15;break;}
    case 's2_give':{const hb=front(240,16);vfx.push({k:'beam',x:hb.x,y:hb.y,w:240,h:16,t:0.3,T:0.3});const n=hitBox(hb,M2(380+l*22),f*60);ch.L=Math.min(Lmx(ch),ch.L+Math.min(4,n));break;}
    case 's2_reed':{const x0=c.x+f*80,gy=P.y+P.h;S.reedUntil=S.time+5;for(let i=0;i<10;i++)later(i*0.5,()=>{burst(x0+rnd(-70,70),gy-2,'#ff8a3a',6,50);hitBox({x:x0-80,y:gy-30,w:160,h:30},M2(60+l*5),0);});break;}
    case 's2_watch':ch.buf.watch={t:15,red:10+l*0.5,p:150+l*10};vfx.push({k:'ring',col:'255,200,150',r0:8,r1:40,t:0.4,T:0.4});break;
    case 's2_ontime':{toast('제날에 오는 해…',1);later(1,()=>{S.flash=0.4;S.shake=5;for(const e of screenAll()){hitMob(e,M2(900+l*60),0);stunE(e,2);}});break;}
    case 's3_hand':{const t=nearest(1,240)[0];if(t){const x=t.x+t.w/2,y=t.y+t.h/2;hitMob(t,M2(600+l*34),f*60);for(const e of live())if(e!==t&&Math.hypot(e.x+e.w/2-x,e.y+e.h/2-y)<60)hitMob(e,M2(300+l*17),0);burst(x,y,'#ffd890',20,90);}break;}
    case 's3_three':{for(let i=0;i<15;i++)later(i*0.4,()=>{const cc=pc();vfx.push({k:'ring',col:'255,210,120',r0:50,r1:58,t:0.3,T:0.3});for(const e of live())if(Math.abs(Math.hypot(e.x+e.w/2-cc.x,e.y+e.h/2-cc.y)-56)<26)hitMob(e,M2(140+l*9),0);});break;}
    case 's3_pillar':{const x=c.x+f*200,gy=P.y+P.h;vfx.push({k:'ray',x,y:gy,t:0.5,T:0.5});S.shake=4;for(const e of live())if(Math.abs(e.x+e.w/2-x)<70&&Math.abs(e.y+e.h-gy)<80){hitMob(e,M2(800+l*45),0);e.pilUp=S.time+3;}break;}
    case 's3_again':{ch.buf.again={t:6};later(6,()=>{S.flash=0.4;for(const e of screenAll())hitMob(e,M2(1200+l*80),0);});toast('또 와',1.4);break;}
    case 'b1_writ':{const hb=front(110,24);let k=0;for(const e of live()){if(k>=3)break;if(overlap(hb,e)){hitMob(e,M2(260+l*16),-f*40);e.writ=S.time+4;k++;}}P.chainT=0.22;P.chainLen=110;break;}
    case 'b1_levy':{const t=live().find(e=>e.writ>S.time)||nearest(1,200)[0];if(t)chainHits(t,5+Math.floor(l/10),M2(190+l*13)*(1+ch.D*0.005),150);break;}
    case 'b1_tag':{const t=nearest(1,90)[0];if(t){t.tagUp=S.time+6;t.tagPct=15+l;t.tagBoom=M2(300+l*20);vfx.push({k:'stamp',x:t.x+t.w/2,y:t.y,t:0.5,T:0.5});}break;}
    case 'b1_all':{for(let i=0;i<3;i++)later(i*0.25,()=>{S.shake=4;const hb=front(230,90);vfx.push({k:'slam',x:c.x+f*100,y:P.y+P.h,t:0.3,T:0.3});for(const e of live())if(overlap(hb,e)){if(!e.boss&&!e.fboss&&e.hp<=e.hpMax*0.3&&e.state!=='bound'){defeatEnemy(e);}else hitMob(e,M2(420+l*30),f*80);}});break;}
    case 'b2_clear':{const hb=front(60,30);S.shake=3;vfx.push({k:'slam',x:c.x+f*24,y:P.y+P.h,t:0.3,T:0.3});hitBox(hb,M2(420+l*24),f*240);if(ch.D>0)ch.D=Math.max(0,ch.D-2);break;}
    case 'b2_offset':{if(ch.D<=0){toast('상계할 빚이 없다');ch.cd[sid]=0.5;break;}const use=Math.min(30,ch.D);ch.D-=use;hitBox(front(200,80),M2((25+l*2)*use),f*60);vfx.push({k:'beam',x:front(200,16).x,y:P.y+4,w:200,h:16,t:0.3,T:0.3});break;}
    case 'b2_joint':for(const id in C)C[id].buf.joint={t:15,red:10+l*0.5,hp:2+l*0.1};vfx.push({k:'ring',col:'160,200,255',r0:8,r1:40,t:0.4,T:0.4});break;
    case 'b2_forgive':{ch.D=0;ch.stack=0;ch.stackT=0;ch.buf.forgive={t:3};S.flash=0.4;for(const e of screenAll())hitMob(e,M2(950+l*60),0);break;}
    case 'b3_bond':{const hb=front(160,14);P.chainT=0.25;P.chainLen=160;for(const e of live())if(overlap(hb,e)){hitMob(e,M2(650+l*36),0);if(!e.boss&&!e.fboss&&!e.gb)e.x+= (c.x+f*24-e.x)*0.8;}break;}
    case 'b3_cosign':{const ts=nearest(10,140);for(const e of ts){hitMob(e,M2(300+l*18),0);stunE(e,1);e.cosign=S.time+4;e.cosP=(20+l)/100;}vfx.push({k:'ring',col:'200,220,255',r0:10,r1:140,t:0.5,T:0.5});break;}
    case 'b3_sign':{const t=nearest(1,90)[0];if(t){hitMob(t,M2(1500+l*80)*(t.fboss||t.gb||t.boss?1.2:1),f*120);vfx.push({k:'stamp',x:t.x+t.w/2,y:t.y,t:0.6,T:0.6});S.shake=5;}break;}
    case 'b3_names':{for(let i=0;i<10;i++)later(i*0.8,()=>{screenAll().slice(0,12).forEach(e=>{hitMob(e,M2(260+l*16),0);vfx.push({k:'line',x:e.x+e.w/2,y:e.y+e.h/2,t:0.25,T:0.25});});});later(8,()=>{S.shake=5;for(const e of screenAll())hitMob(e,M2(1300+l*85),0);});break;}
  }}
const _useSkill_aw=useSkill;useSkill=function(slot){const ch=A(),sid=ch.keys[slot],s=sid&&skDef(ch,sid);if(!s||!ROWS[s.tab])return _useSkill_aw(slot);const before=ch.cd[sid]||0;_useSkill_aw(slot);if((ch.cd[sid]||0)>before)awEffect(ch,sid,rank(ch,sid)+(ch.st.awlv||0));};
/* 버프 효과: 받는 피해 감소, 파수, 또 와 */
const _hurtPlayer_aw=hurtPlayer;hurtPlayer=function(dmg,x,unavoidable=false){if(P.inv>0||P.dashT>0||S.state!=='play')return;const ch=A();if(tryEvade(ch,unavoidable))return;let red=0;if(ch.buf.watch)red+=ch.buf.watch.red;if(ch.buf.joint)red+=ch.buf.joint.red;if(ch.buf.forgive)red+=30;dmg*=Math.max(0.3,1-red/100);
  if(P.cur==='seon'&&rank(C.bran,'b3_back')&&S.tagUnlocked&&!C.bran.down&&ch.hp-dmg<=0&&!(C.bran.backCD>S.time)){const l=rank(C.bran,'b3_back');C.bran.backCD=S.time+120-l*2;P.cur='bran';P.inv=Math.max(P.inv,0.5);toast('등을 지키는 자',1.6);dmg*=(60-l*1.5)/100;}
  return _hurtPlayer_aw(dmg,x,unavoidable,true);};
const _updateBuffs_aw=updateBuffs;updateBuffs=function(ch,dt){_updateBuffs_aw(ch,dt);if(ch.buf.again){ch.L=Math.min(Lmx(ch),ch.L+6*dt);for(const k in ch.cd)ch.cd[k]=Math.max(0,ch.cd[k]-dt);}};
const _startAttack_aw=startAttack;startAttack=function(step){_startAttack_aw(step);const ch=A();if(step===3&&ch.buf.watch){const s=skDef(ch,'s2_watch'),hb=front(200,16);vfx.push({k:'beam',x:hb.x,y:hb.y,w:200,h:16,t:0.3,T:0.3});SkillElements.scope(SkillElements.spec(ch,s),()=>hitBox(hb,skMult(ch,s,ch.buf.watch.p),P.face*60));}};
/* 표식·딱지·연대보증 거둠 */
const _harvest_aw2=harvest;harvest=function(e,full){const was=e.gone;_harvest_aw2(e,full);if(was)return;
  if(e.writ>S.time)S.H=Math.min(60,S.H+5);if(e.tagBoom&&e.tagUp>S.time&&!e.boss){const x=e.x+e.w/2,y=e.y+e.h/2;for(const o of live())if(Math.hypot(o.x+o.w/2-x,o.y+o.h/2-y)<80)SkillElements.scope({type:'area',el:'ink',owner:C.bran},()=>hitMob(o,e.tagBoom,0));burst(x,y,'#ffd890',20,100);}
  if(!e.noReward&&rank(C.bran,'b1_seal')){const b=C.bran;b.hp=Math.min(b.st.hpMax,b.hp+b.st.hpMax*(1+rank(b,'b1_seal')*0.1)/100);}};
/* 교대 직후 첫 스킬 강화 (손등의 빛), 교대해 들어오는 쪽 회복 (연대 장부) */
let awLastCur=null;const _updateTQ_aw2=updateTQ;updateTQ=function(dt){_updateTQ_aw2(dt);if(awLastCur&&awLastCur!==P.cur){const ch=A();if(rank(C.seon,'s3_tag')){ch.tagFirst=S.time+3;ch.tagFirstP=20+rank(C.seon,'s3_tag')*2;if(P.cur==='bran')C.bran.L=Math.min(Lmx(C.bran),C.bran.L+rank(C.seon,'s3_tag'));}
    if(ch.buf.joint)ch.hp=Math.min(ch.st.hpMax,ch.hp+ch.st.hpMax*ch.buf.joint.hp/100);}awLastCur=P.cur;};
/* 빌리지 않은 불: 광을 쓰지 않을 확률 더하기 · 경보 문턱 */
/* K 창 각성 페이지: 잠긴 탭 위에 시험 안내 (기존 창 부품 그대로) */
const _drawSkillWin_aw=drawSkillWin;drawSkillWin=function(){_drawSkillWin_aw();if(S.skPage!=='aw')return;const ch=A(),x=150,y=40,h=444,n=+S.skTab[2];if(awDone(ch.id,n))return;
  rr(x+12,y+72,360,h-84,8,'rgba(30,24,20,0.92)');const id=AW_TRIAL[ch.id][n],q=QUESTS[id],why=awCanStart(ch.id,n);let ly=y+110;
  txt(n+'차 각성 · 「'+AW_NAME[ch.id][n]+'」',x+192,ly,17,'#ffe08a','center','900');ly+=26;txt('시험 「'+q.name+'」',x+192,ly,13,'#e8dcc0','center','700');ly+=30;
  if(qActive(id)){for(const [i,st] of qSteps(q).entries()){const cur=i===(qSt(id).step||0),dn=i<(qSt(id).step||0)||(cur&&qStepDone(id));for(const L of wrap((dn?'✓ ':cur?'▶ ':'· ')+st.prog,330,12)){txt(L,x+26,ly,12,dn?'#a8d890':cur?'#fff0c8':'#9a8e7a','left','700');ly+=18;}ly+=4;}
    if(qSt(id).step===1&&id==='aw1s')txt('한꺼번에 쓰러뜨린 횟수 '+qProgress(id)+' / 15',x+26,ly+4,12,'#ffd27a','left','800');if(qSt(id).step===1&&id==='aw1b')txt('갚은 빚 '+Math.floor(S.aw.prog.aw1b_r||0)+' / 100',x+26,ly+4,12,'#ffd27a','left','800');
    btn(x+122,y+h-70,140,30,'각성하기',()=>awFinish(ch.id,n),false,!qReady(id)||!M.safe);if(!M.safe&&qReady(id))txt('쉬는 곳(마을)에서 각성할 수 있다',x+192,y+h-80,11,'#ffb0a0','center','700');}
  else{const L=wrap('「'+[].concat(q.start)[0]+'」',330,12);for(const t of L){txt(t,x+192,ly,12,'#c8bca4','center','600');ly+=18;}ly+=10;
    btn(x+122,y+h-70,140,30,'시험 받기',()=>awStart(ch.id,n),false,!!why);if(why)txt(why,x+192,y+h-80,11,'#ffb0a0','center','700');}};
/* 저장: 새 상태 키는 별도 저장칸에 (기존 세이브 형식 그대로) */
const XKEYS=['aw','fb','fieldRet','fieldSeen','days','slotPage','titles','title','egg','awHint'];
const _save_x=save;save=function(){_save_x();try{const o={};for(const k of XKEYS)o[k]=S[k];o.keys2={};for(const id in C)o.keys2[id]=Object.fromEntries(SLOT_KEYS.map(s=>[s+'2',C[id].keys[s+'2']||null]));localStorage.setItem(SAVE_KEY+'_x',JSON.stringify(o));}catch(_){}};
const _continue_x=continueGame;continueGame=function(){_continue_x();try{const o=JSON.parse(localStorage.getItem(SAVE_KEY+'_x')||'null');if(o){for(const k of XKEYS)if(o[k]!=null)S[k]=o[k];for(const id in C)Object.assign(C[id].keys,(o.keys2||{})[id]||{});}}catch(_){}
  for(const id in C)calc(C[id]);if(S.lv>=30&&chDone('c11')&&!aw1Both())later(1,()=>toast('1차 각성이 필요하다 · '+KT.winSkill+' 스킬 창 → 각성 트리',4));};
const _newGame_x=newGame;newGame=function(){_newGame_x();for(const k of XKEYS)delete S[k];};
