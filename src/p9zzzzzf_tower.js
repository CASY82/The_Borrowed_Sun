/* ===== 백 층 등대 — 빛을 쌓은 탑 · 1~100층 타임어택 (기획서 tower-100-gdd-v1, 2026-12-18) =====
   공용 코어: 1탄·2탄 두 빌드에 다 들어간다(p 접두). 입구·장비·저장 연결은 게임별 어댑터가 맡는다(1탄 p9zzzzzg_tower_sun1).
   · 층 100개는 생성식: 10층 구간(B1~B10) × 유형 10종(섬멸·기믹 섬멸·수집·생존·중간 보스·저주 섬멸·도둑·정예 러시·시간 압박·구간 보스)
   · 몹 Lv = 100+round((층-1)×150/99) → 1층 100 · 100층 250, 구간 보스 +2. 체력은 같은 레벨 사냥 구역 몹 ×1.25×K, 공격 ×1.15
   · 보스 체력 = 같은 레벨 사냥 구역 우두머리(약 5분에 맞춘 체력) × 목표초/300 — 중간 2분 · 구간 3분 · 50층 3분 30초 · 100층 6분
   · 런 = 한 구간(최대 10층) 연속. 체크포인트 1·11·…·91층. 시간 초과·쓰러짐 = 런 끝(그 층 직전까지의 보상·기록은 남음)
   · 쉼(Esc/P·탭 숨김) = 타이머 정지, 대신 그 층 별 상한 ★2 · 기록 제외
   · 층마다 「하멜의 등대 일지」 한 쪽 — 계정 공유(localStorage 'borrowed-sun-tower'), 장(10쪽)마다 양쪽 게임 보너스
   · 화폐: 등잔 심지(지갑 숫자) · 등잔 기름(반복 보상 입장권, 하루 3 · 최대 9) · 심지 교환대(주·월 한도)
   · 탑 강화석 tw_* · 탑 주문서 sc_tw_* · 새 능력치 4종(받는 피해 감소 dr · 보스 피해 bossdmg · 치명타 피해 critd · 탑 제한 시간 twTime)
   원고 결말은 건드리지 않는다: 탑의 몹은 「기록의 그림자」이고 원고 인물을 적으로 쓰지 않는다. */

/* ---------- 층 데이터 ---------- */
const TW_BLK=[
 {n:'첫 등대 계단',th:'lusen_tower',gim:'바닷바람',gimD:'8초마다 바람이 한쪽으로 민다',cur:'등잔 그늘',curD:'시야가 좁아진다',mobs:[['갯바위 집게 그림자','crab'],['짠바람 나방 그림자','moth'],['젖은 계단 녹틸','norm']],pal:['#10161e','#5a7088','#e8f0ff'],bright:0.55},
 {n:'덮인 장부 서고',th:'eclhall',gim:'잉크 웅덩이',gimD:'웅덩이를 밟으면 느려진다',cur:'여백',curD:'스킬 재사용 대기 +20%',mobs:[['덮인 장부 먹물','ink'],['접힌 장 박쥐','pbat'],['서고 지기 녹틸','salt']],pal:['#140e08','#6a4a2a','#f0d8a8'],bright:0.45},
 {n:'서리 종탑',th:'eira_ice',gim:'빙판',gimD:'멈춰도 미끄러진다',cur:'동상',curD:'광 회복 −50%',mobs:[['종탑 서리 녹틸','salt'],['얼음 줄 박쥐','bat'],['종소리 들개','dogp']],pal:['#142030','#6a90b0','#f0f8ff'],bright:0.6},
 {n:'아래불 풀무층',th:'underfire',gim:'용암 기둥',gimD:'6초마다 기둥이 솟는다',cur:'열기',curD:'초마다 최대 HP의 0.4%를 잃는다',mobs:[['풀무 열석 녹틸','burnt'],['불티 박쥐 그림자','bat'],['모루 밑 녹틸','burnt']],pal:['#2a0a04','#c8501a','#ffe0a0'],bright:0.5},
 {n:'대장부실',th:'kanon_open',gim:'도장 표식',gimD:'표식 몹이 살아 있으면 다른 몹이 다시 일어난다',cur:'감사',curD:'물약을 쓰면 4초 동안 다시 못 쓴다',mobs:[['도장 먹은 장부','ink'],['대장부 박쥐 그림자','bat'],['셈 지키는 들개','dogp']],pal:['#1a1812','#6a6450','#f0e4c8'],bright:0.55},
 {n:'막 없는 무대',th:'nx_stage',gim:'무대 조명',gimD:'조명 안에서 주는 피해 +30%',cur:'빌린 얼굴',curD:'가짜 몹이 섞인다',mobs:[['빌린 얼굴 씨앗','mossb'],['막 뒤 나방','moth'],['덜 자란 광대 녹틸','cyan']],pal:['#140a18','#7a4a8a','#ffe0f0'],bright:0.5},
 {n:'끊어진 사슬 회랑',th:'skychain',gim:'일식',gimD:'12초마다 4초 동안 캄캄해진다',cur:'사슬',curD:'점프 높이 −30%',mobs:[['사슬 고리 그림자','norm'],['구름 사슬 나방','moth'],['검은 돌 들개 그림자','dog']],pal:['#0a0a0c','#3a4250','#d0dcec'],bright:0.45},
 {n:'속바다 층계',th:'deepsea',gim:'물살',gimD:'물살이 옆으로 밀고, 공중에 오래 못 뜬다',cur:'먹힌 소리',curD:'받는 회복 −40%',mobs:[['층계 해구 녹틸','cyan'],['깊은 물 나방 그림자','moth'],['층계 집게','crab']],pal:['#041018','#1a5a7a','#b0f0ff'],bright:0.45},
 {n:'해가 멈춘 층',th:'innersea',gim:'멈춘 해',gimD:'바닥 원 안에 들면 몹도 나도 2초 멈춘다',cur:'하얀 땅',curD:'치명타가 터지지 않는다',mobs:[['멈춘 물결 그림자','cyan'],['볕 먹는 박쥐 그림자','bat'],['긴 낮 들개 그림자','dogp']],pal:['#2a2010','#c8b070','#fffbe8'],bright:0.75},
 {n:'등잔실(꼭대기)',th:'origin',gim:'겹친 기믹',gimD:'앞 구간 기믹 둘이 겹친다',cur:'식은 등잔',curD:'30초마다 남은 시간 −5초 (심지를 주우면 막는다)',mobs:[['꺼진 심지 그림자','norm'],['불 나르는 나방','moth'],['식은 등잔 들개','dogp']],pal:['#1a0e06','#b06a2a','#fff0d0'],bright:0.5}];
const TW_TYPES=['kill','gkill','collect','survive','mid','curse','thief','elite','rush','boss'];
const TW_TNAME={kill:'섬멸',gkill:'기믹 섬멸',collect:'수집·축복',survive:'생존',mid:'중간 보스',curse:'저주 섬멸',thief:'보물(도둑)',elite:'정예 러시',rush:'시간 압박',boss:'구간 보스'};
const TW_LIMIT={kill:150,gkill:150,collect:150,survive:75,mid:210,curse:180,thief:90,elite:180,rush:60,boss:300};
const TW_GOAL={kill:'몹 40마리 처치',gkill:'기믹 아래 몹 40마리 처치',collect:'빛 조각 12개 줍기 (하나마다 이 층 피해 +3%)',survive:'75초 버티기',mid:'중간 보스 처치',curse:'저주 아래 몹 35마리 처치',thief:'「등잔 도둑」 잡기',elite:'정예 6마리 처치',rush:'처치마다 +4초 · 30마리',boss:'구간 보스 처치'};
/* 보스: [중간 보스 이름, 그림, 패턴] · [구간 보스 이름, 그림, 패턴] (그림은 기존 몹 그림에 구간 빛깔) */
const TW_BOSS=[
 [['기름 먹은 집게게','crab','lens'],['빈 렌즈의 등지기','cogn','lens']],
 [['여백 먹는 좀벌레','inkcrawl','erase'],['덮인 장부의 서기','tallyw','erase']],
 [['서리 낀 종지기','icewisp','bell'],['얼어붙은 이름표','icen','bell']],
 [['불씨 먹는 풀무','emberpg','hammer'],['식지 않은 모루','cogn','hammer']],
 [['도장 찍는 그림자','ink','stamp'],['대원장의 빈 의자','linkn','stamp']],
 [['빌린 얼굴 광대','paperw','decoy'],['막 내린 무대','mushn','decoy']],
 [['천 개 고리 파수꾼','linkn','eclipse'],['검은 원반','hollowl','eclipse']],
 [['뼈배 노잡이','ribwind','current'],['소리를 삼킨 물','gyeopv','current']],
 [['기둥 바깥의 파수','cloudn','stop'],['처음의 마지막 줄','tallyw','stop']],
 [['꺼진 심지 · 불을 나르는 손들','icewisp','medley'],['식은 등잔 — 백 번째 계단의 빛','boss','lamp']]];
function twLv(f){return 100+Math.round((f-1)*150/99);}
function twFloor(f){const b=Math.floor((f-1)/10),k=(f-1)%10,type=TW_TYPES[k],boss=type==='boss'||type==='mid',lv=Math.min(250,twLv(f)+(type==='boss'?2:0));
  let limit=TW_LIMIT[type];if(f===50)limit=360;if(f===100)limit=600;
  const bd=boss?TW_BOSS[b][type==='boss'?1:0]:null;return {f,b,k,type,lv,limit,boss:bd,blk:TW_BLK[b]};}
/* 하멜의 등대 일지 100쪽 — 누가 누구에게 등잔을 건넸는지 적은 밤들 (층의 풍경이 된다) */
const TW_PAGE=[
 '오늘 밤 계단 이백열네 칸을 세었다. 하나도 빠지지 않았다.','등잔 기름을 새로 붓다. 바람이 세서 심지를 짧게 잘랐다.','어선 하나가 늦게 들어왔다. 불은 끝까지 켜 두었다.','소금기가 렌즈에 앉았다. 소매로 닦으니 빛이 한 뼘 더 갔다.','갯바위 게가 계단까지 올라왔다. 내려보내 주었다.',
 '배급이 늦은 달. 내 몸빛을 조금 덜어 불을 이었다.','등잔을 훔쳐 가려던 아이가 있었다. 기름 반 병을 들려 보냈다.','늙은 어부가 등대 아래에서 잠들었다. 담요를 덮어 주었다.','바다가 조용하다. 조용한 밤이 제일 길다.','렌즈가 빈 밤에도 등지기는 등을 지킨다. 그게 일이다.',
 '장부청 사람이 와서 기름 값을 적어 갔다. 나는 밤을 적는다.','오늘 건넨 등잔 셋. 받은 것은 고맙다는 말 둘.','먹이 번진 장부를 말려 주었다. 숫자보다 이름이 먼저 마른다.','서기 하나가 몰래 기름을 두고 갔다. 장부엔 없는 일이다.','좀벌레가 여백을 먹는다. 여백도 누군가의 자리인데.',
 '빌린 빛을 갚으러 온 사람에게 차를 내 주었다. 빚은 내일 갚아도 된다.','장부를 덮은 날이 오면 나는 무엇을 적을까.','등대 일지는 장부가 아니다. 갚을 것을 적지 않는다.','이웃집 등이 꺼졌다. 우리 심지를 반으로 갈라 건넸다.','덮인 장부의 마지막 줄은 비워 두었다. 누가 채울지 모르니.',
 '북쪽에서 온 배. 선원 손이 얼어 있었다. 등잔 곁에 앉혔다.','종소리가 세 번 울리면 얼음이 언다고 한다. 두 번만 쳤다.','얼음 밑에도 불은 있다. 아래불 사람들이 그랬다.','서리가 렌즈를 덮었다. 입김으로 녹였다. 오래 걸렸다.','종지기가 줄을 놓았다. 손이 얼어서다. 대신 잡아 주었다.',
 '이름표가 얼어 붙은 문. 이름을 불러 주니 열렸다.','추운 밤엔 불을 크게 하지 말라. 오래 가게 하라.','얼음 바다 건너 온 편지. 「불이 보였다」 한 줄.','오늘은 등잔 둘을 북쪽 배에 실어 보냈다.','얼어붙은 이름은 녹는다. 누가 불러 주기만 하면.',
 '풀무질 하는 사람은 불을 빌리지 않는다. 만든다.','대장장이가 등잔 고리를 고쳐 주었다. 값은 받지 않았다.','불씨를 먹는 것이 있다고 한다. 불씨를 둘로 나누어 두었다.','모루가 식지 않는 밤. 누가 계속 두드린다.','쇳물 같은 노을. 오늘 해는 조금 길었다.',
 '열석 한 덩이를 얻었다. 겨울에 이웃과 나누리라.','불 앞에서 오래 있으면 불을 잊는다. 가끔 바다를 본다.','아래불에서 온 아이가 등대 불이 작다고 웃었다. 작아도 멀리 간다.','식지 않은 모루 옆에 등잔을 두었다. 둘이 서로 덥힌다.','두드려 만든 고리는 쉽게 끊어지지 않는다.',
 '카논에서 온 문서. 도장이 일곱 개. 읽지 않고 불쏘시개로 썼다.','대장부실에는 지붕이 없다고 한다. 비가 장부를 적신다.','도장 하나에 사람 하나. 너무 많은 도장.','원장 자리에 아무도 앉지 않았다고 한다. 그래도 장부는 돌았다.','숫자 사이에 끼어 있던 이름을 하나 꺼냈다. 아직 살아 있었다.',
 '감사관이 왔다. 기름 값을 물었다. 밤 값을 물었다. 답하지 않았다.','셈이 맞지 않는 날은 등을 하나 더 켠다.','빈 의자 앞에서 인사했다. 버릇이다.','장부를 덮는 손은 떨리지 않아야 한다. 나는 아직 떤다.','계단 반을 올랐다. 등잔은 아직 식어 있다.',
 '녹스에서 온 씨앗. 등대 아래 심었다. 싹이 났다.','막이 없는 무대에선 누구나 배우다. 오늘 나는 등대지기 역.','빌린 얼굴로 웃는 사람을 보았다. 그래도 웃음은 진짜였다.','밤시장 불빛이 바다에 번진다. 우리 불과 섞였다.','광대가 등잔을 저글링했다. 하나도 떨어뜨리지 않았다.',
 '씨앗 들판의 밤은 웅성거린다. 이름들이 자란다.','무대 조명 아래 선 아이. 처음으로 제 이름을 말했다.','가짜 얼굴을 벗으니 아무도 몰라보았다. 그래도 나는 알았다.','막이 내리면 등이 켜진다. 객석은 바다다.','막 내린 무대에 등잔 하나 두고 왔다.',
 '사슬이 끊어진 회랑. 끊어진 곳으로 바람이 들어온다.','일식이 왔다. 열두 숨 동안 캄캄했다. 등이 길잡이가 되었다.','천 개의 고리를 다 세지 못했다. 하나쯤 빠져도 괜찮다.','검은 원반이 해를 가린 날, 사람들이 서로의 등을 들었다.','끊어진 사슬 한 마디를 주웠다. 등잔 고리로 쓴다.',
 '사슬을 끊는 건 힘이 아니라 셈을 그만두는 것.','구름 위 회랑에서 아래를 보면 등대 불이 별 같다.','회랑 끝에서 누가 손을 흔들었다. 나도 흔들었다.','암전 속에서 소리만으로 걸었다. 파도 소리가 길이었다.','검은 원반 아래에서도 우리는 서로를 잃지 않았다.',
 '속바다 층계를 내려간 배. 돌아올 때 노 하나가 없었다.','뼈배 노잡이의 노래. 박자가 파도와 같다.','물살이 바뀌는 시각을 적어 둔다. 다음 배를 위해.','소리를 삼키는 물. 그래서 등대는 빛으로 말한다.','깊은 물 속에도 빛이 닿는다. 아주 조금.',
 '물 먹은 등잔은 말려서 다시 쓴다. 버리지 않는다.','이름을 먹는 바다라 해도, 불빛은 못 먹는다.','층계 끝에서 진주 하나. 바다가 건넨 것.','노를 잃은 배에 노를 건넸다. 우리 배 노였다.','소리를 삼킨 물 위로 불빛이 지나갔다. 아무도 못 막았다.',
 '해가 멈춘 바다. 그림자가 자라지 않는다.','기둥 바깥은 처음이다. 처음엔 아무것도 없다. 그래서 놓을 수 있다.','멈춘 볕 아래에선 시간도 쉰다. 나도 잠깐 쉬었다.','긴 낮의 끝에 밤이 와 주어 고마웠다.','처음의 마지막 줄을 읽었다. 「다음 사람에게」.',
 '멈춘 해는 빌린 해가 아니다. 그냥 해다.','하얀 땅을 걸었다. 발자국이 남지 않았다.','기둥 바깥의 파수는 안쪽을 지킨다. 등대처럼.','시간이 멈춘 원 안에서 등잔이 흔들리지 않았다.','처음으로 돌아가는 배는 없다. 앞으로 가는 배만 있다.',
 '등잔실에 올랐다. 심지 하나가 꺼져 있다.','불을 나르는 손이 많았다. 내 손은 그중 하나였다.','기름을 붓고, 심지를 세우고, 기다린다.','꺼진 심지는 다시 켤 수 있다. 장부와는 다르다.','손들이 불을 나른다. 이 손에서 저 손으로.',
 '백 번째 계단. 숨이 차다. 기쁘다.','등잔은 해가 아니다. 배가 길을 찾는 불일 뿐이다.','다 올랐다고 끝나는 게 아니다. 내일 밤 또 켠다.','세온에게. 이 일지를 덮지 마라. 다음 쪽은 네가 써라.','등잔이 켜졌다. 해가 떴는데도, 꺼지지 않는다.'];

/* ---------- 상태 · 저장 ---------- */
const TW_ACCT_KEY='borrowed-sun-tower';
function twGame(){return typeof g2On==='function'&&g2On()?'sun2':'sun1';}
function twSt(){if(!S)return {};const o=S.tw||(S.tw={v:1});
  o.clr=o.clr||[];o.st=o.st||[];o.bt=o.bt||[];o.blk=o.blk||[];o.wick=o.wick||0;o.cp=o.cp||1;o.oil=o.oil||{n:3,d:''};o.wk=o.wk||{k:'',f:[],s:[],got:0};
  o.shop=o.shop||{w:{k:'',b:{}},m:{k:'',b:{}}};o.gear=o.gear||{};o.all=o.all||{best:0};o.sr=o.sr||{};o.titles=o.titles||[];o.pg=o.pg||'';o.runs=o.runs||0;return o;}
function twCleared(f){return !!twSt().clr[f-1];}
function twClearN(){return twSt().clr.filter(Boolean).length;}
function twTop(){let n=0;for(let f=1;f<=100;f++)if(twCleared(f))n=f;else break;return n;}
function twStars(){return twSt().st.reduce((a,b)=>a+(b||0),0);}
function twBlkStars(b){const st=twSt().st;let n=0;for(let i=b*10;i<b*10+10;i++)n+=st[i]||0;return n;}
function twBlkOpen(b){return b===0||twCleared(b*10);}
function twBlkDone(b){for(let f=b*10+1;f<=b*10+10;f++)if(!twCleared(f))return false;return true;}
function twDay(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function twWeek(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function twMonth(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');}
/* 기름: 하루 3 · 최대 9 (3일치) */
function twOil(){const o=twSt().oil,t=twDay();if(o.d!==t){const days=o.d?Math.max(1,Math.round((new Date(t)-new Date(o.d))/864e5)):1;o.n=Math.min(9,(o.n||0)+3*days);if(!o.d)o.n=3;o.d=t;}return o.n;}
/* 계정 공유 일지: 받은 쪽 사본은 게임 저장(S.tw.pg)에도 남기고 합집합으로 복구한다 */
function twAcct(){let a=null;try{a=JSON.parse(localStorage.getItem(TW_ACCT_KEY)||'null');}catch(_){a=null;}if(!a||typeof a!=='object')a={v:1,pages:'',from:{}};
  let p=(a.pages||'').padEnd(100,'0').slice(0,100);const mine=(twSt().pg||'').padEnd(100,'0');let q='';for(let i=0;i<100;i++)q+=p[i]==='1'||mine[i]==='1'?'1':'0';a.pages=q;a.from=a.from||{};return a;}
function twAcctSave(a){try{localStorage.setItem(TW_ACCT_KEY,JSON.stringify(a));}catch(_){}}
function twHasPage(f){return twAcct().pages[f-1]==='1';}
function twPageN(){return [...twAcct().pages].filter(c=>c==='1').length;}
function twChapDone(c){const p=twAcct().pages;for(let i=c*10;i<c*10+10;i++)if(p[i]!=='1')return false;return true;}
function twGivePage(f){const a=twAcct();if(a.pages[f-1]==='1')return false;a.pages=a.pages.slice(0,f-1)+'1'+a.pages.slice(f);a.from[f]=twGame();twAcctSave(a);
  const st=twSt();st.pg=(st.pg||'').padEnd(100,'0');st.pg=st.pg.slice(0,f-1)+'1'+st.pg.slice(f);TW_BONUS=null;return true;}
const TW_CHAP=[['최대 HP +1%'],['방어 +1%'],['공격력 +1%'],['광 회복 +0.1/초'],['보스 피해 +2%'],['광닢 획득 +3%'],['재사용 대기 −1%'],['받는 피해 −1%'],['스킬 피해 +2%'],['피해 증폭 +2% · 칭호 「일지를 다 읽은 사람」']];
let TW_BONUS=null;function twBonus(){if(TW_BONUS&&TW_BONUS.t>S.time-2)return TW_BONUS.c;const c=[];for(let i=0;i<10;i++)c.push(twChapDone(i));TW_BONUS={t:S.time||0,c};return c;}

/* ---------- 새 능력치 4종 ---------- */
Object.assign(ITEM_STAT_NAMES,{dr:'받는 피해 감소',bossdmg:'보스 피해',critd:'치명타 피해',twTime:'탑 제한 시간'});
const TW_STAT_CAP={dr:40,bossdmg:80,critd:100,twTime:20};
{const _calc=calc;calc=function(ch){const st=_calc.apply(this,arguments);if(!st||!S)return st;let c=null;try{c=twBonus();}catch(_){c=null;}
  if(c){if(c[0])st.hpMax=Math.round(st.hpMax*1.01);if(c[1])st.def=Math.round(st.def*1.01);if(c[2]){st.min=Math.round(st.min*1.01);st.max=Math.round(st.max*1.01);}
    if(c[3])st.lightRegen=(st.lightRegen||0)+0.1;if(c[4])st.bossdmg=(st.bossdmg||0)+2;if(c[5])st.coinP=(st.coinP||0)+3;if(c[6])st.cdr=(st.cdr||0)+1;if(c[7])st.dr=(st.dr||0)+1;if(c[8])st.skdmg=(st.skdmg||0)+2;if(c[9])st.amp=(st.amp||0)+2;}
  if(M&&M.tw&&twRun&&twRun.phase&&twCurOn(2))st.regen=(st.regen||1)*0.5;/* B3 동상 */
  for(const k in TW_STAT_CAP)if(st[k])st[k]=Math.min(TW_STAT_CAP[k],st[k]);
  if(ch&&ch.hp>st.hpMax)ch.hp=st.hpMax;return st;};}
/* 받는 피해 감소 · 생존층 피격 · 쓰러짐 = 런 끝 */
{const _hp=hurtPlayer;hurtPlayer=function(d,fx,un,ev){if(M&&M.tw&&twRun&&twRun.phase!=='fight')return;const ch=typeof A==='function'?A():null;
  const dr=ch&&ch.st&&ch.st.dr||0;if(dr>0)d=d*(1-dr/100);const h0=ch?ch.hp:0;_hp(d,fx,un,ev);
  if(M&&M.tw&&twRun&&ch){if(ch.hp<h0)twRun.hits=(twRun.hits||0)+1;if(S.state==='dead')twDown();}};}
/* 보스 피해 · 수집 축복 · 조명 · 막 · 도둑 회피 */
{const _hm=hitMob;hitMob=function(e,mult,kb,tag){if(!e||e.gone)return _hm(e,mult,kb,tag);const ch=typeof A==='function'?A():null,st=ch&&ch.st;
  if((e.boss||e.fboss||e.rboss||e.twBoss)&&st&&st.bossdmg)mult*=1+st.bossdmg/100;
  if(e.twMarkT>S.time)mult*=1.1;
  if(M&&M.tw&&twRun){if(twRun.buff)mult*=1+twRun.buff;if(twRun.spot&&twInSpot())mult*=1.3;if(e.twShield)mult*=0.12;if(twRun.boost>S.time)mult*=1.4;
    if(e.twThief&&tag!=='dot'&&Math.random()<0.3){floats.push({x:e.x+e.w/2,y:e.y-10,t:'빗나감',life:0.6,col:'#c8e0ff'});e.hpShow=3;return;}
    if(e.twFake){e.hp=0;defeatEnemy(e);return;}}
  return _hm(e,mult,kb,tag);};}
/* 치명타 피해 · B9 하얀 땅 */
{const _rl=roll;roll=function(ch,mult){const r=_rl(ch,mult);if(M&&M.tw&&twRun&&twCurOn(8)&&r.crit){r.v=Math.round(r.v/1.5);r.crit=false;}
  else if(r.crit&&ch&&ch.st&&ch.st.critd)r.v=Math.round(r.v*(1.5+ch.st.critd/100)/1.5);return r;};}

/* ---------- 아이템: 탑 강화석 · 탑 주문서 ---------- */
const TW_COL={wick:['#fff4c8','#ffb040','#7a3a08'],stone:['#e8f4ff','#7ab0e8','#1a3a6a'],gold:['#fff8e0','#f0c040','#6a4a08'],red:['#ffe0d8','#e85a3a','#5a1008'],violet:['#f4e8ff','#a87ae8','#3a1a6a']};
Object.assign(ITEMS,{
  tw_whet:{name:'등대 숫돌',type:'use',icon:'tw',color:TW_COL.stone,price:0,sell:0,twEn:'whet',desc:'+16~+30 새김에서 새김 숫돌 대신 1개 쓴다 · 성공률 +3%p · 광닢 비용 −20% · 빛 새김 창 「탑 강화석」에서 켠다'},
  tw_glow:{name:'등대 촉진제',type:'use',icon:'tw',color:TW_COL.gold,price:0,sell:0,twEn:'glow',desc:'성공률 +15%p(최대 95%) · 새김 촉진제와 함께 쓸 수 없다'},
  tw_cut:{name:'새김 덜어내기표',type:'use',icon:'tw',color:TW_COL.stone,price:0,sell:0,twEn:'cut',desc:'+11 이상 새김의 광닢 비용 −50% (등대 숫돌과 겹치면 −60%까지)'},
  tw_bond:{name:'겹보증서',type:'use',icon:'tw',color:TW_COL.red,price:0,sell:0,twEn:'bond',desc:'+16 이상: 하락을 유지로 바꾸고 실패 누적 +2 (다음 새김 확정) · 월 한도'},
  tw_mark:{name:'안전선 표식',type:'use',icon:'tw',color:TW_COL.violet,price:0,sell:0,twPick:'mark',desc:'전설·신화 장비에 안전선을 새긴다: +20(또는 +25 이상이면 +25) 아래로 떨어지지 않는다 · 장비마다 한 번 · 가방 「소비」에서 클릭'},
  tw_sure:{name:'등잔 확정권',type:'use',icon:'tw',color:TW_COL.gold,price:0,sell:0,twEn:'sure',desc:'다음 새김 100% 성공 (+25까지 · +26~+30에는 못 쓴다)'},
  tw_move:{name:'빛 옮김 돌',type:'use',icon:'tw',color:TW_COL.violet,price:0,sell:0,twPick:'move',desc:'+13 이상 강화를 같은 부위 다른 전설·신화 장비로 옮긴다 · −3단계(최소 +10) · 주문서는 옮기지 않는다'},
  tw_shardbox:{name:'빛 조각 상자',type:'use',icon:'tw',color:TW_COL.wick,price:0,sell:0,twBox:['shard',10],desc:'열면 빛 조각 10개 · 가방 「소비」에서 클릭'}});
/* 탑 주문서: 새 능력치 4종 + 걸음(이동 속도). SC_STATS 정의에 덧대지만 일반 드롭·상점 목록(SC_IDS)에는 넣지 않는다 */
const TW_SC=[['speed','걸음 · 이동 속도',()=>[2,4,6],'',['boots'],20],['dr','막음 · 받는 피해 감소',()=>[0.5,1,2.5],'%',['coat','hat'],15],['bossdmg','맞섬 · 보스 피해',()=>[0.8,1.5,4],'%',['weapon','ring'],40],
  ['critd','깊은 상처 · 치명타 피해',()=>[1.5,3,8],'%',['weapon'],60],['twTime','계단 시계 · 탑 제한 시간',()=>[0.5,1,2],'%',['hat','ring'],10]];
const TW_SC_ID={speed:'speed',dr:'guard',bossdmg:'boss',critd:'critd',twTime:'time'},TW_SC_IDS=[];
for(const [k,nm,vf,u,slots,cap] of TW_SC){SC_STATS.push([k,nm.split(' · ')[1],vf,u]);
  for(const [p,pn,vi] of [[100,'100%',0],[60,'60%',1],[30,'30%',2]]){if(k==='speed'&&p===30||k!=='speed'&&p===100||k==='twTime'&&p===30)continue;const id='sc_tw_'+TW_SC_ID[k]+'_'+p;TW_SC_IDS.push(id);
    ITEMS[id]={name:nm.split(' · ')[0]+' 주문서 '+pn,type:'use',icon:'scroll',color:SC_COL[p],price:0,sell:Math.round(SC_GRADE.find(g=>g[0]===p)[3]/10),scroll:{k,p,vi},twSc:{slots,cap},
      desc:'탑 주문서 · '+nm.split(' · ')[1]+' +'+vf()[vi]+u+' · 성공 '+pn+' · 바를 수 있는 곳: '+slots.map(s=>(EQ_SLOTS.find(e=>e[0]===s)||[0,s])[1]).join('·')+' · 캐릭터 합산 상한 '+cap+u}; }}
Object.assign(ITEMS,{
  sc_tw_blank:{name:'백지 주문서',type:'use',icon:'scroll',color:['#ffffff','#d8d8e8','#6a6a7a'],price:0,sell:0,twPick:'blank',desc:'장비에 바르면, 다음에 바르는 주문서가 실패해도 칸을 쓰지 않는다(1회)'},
  sc_tw_erase:{name:'지움 주문서',type:'use',icon:'scroll',color:['#f0f0ff','#8a8ad8','#2a2a6a'],price:0,sell:0,twPick:'erase',desc:'성공 50%: 성공한 주문서 효과 하나(가장 오래된 것)를 지우고 칸 1개를 되찾는다 · 실패하면 이 주문서만 사라진다'},
  sc_tw_slot:{name:'덧칸 주문서',type:'use',icon:'scroll',color:['#fff0f8','#e87ab0','#6a1a3a'],price:0,sell:0,twPick:'slot',desc:'성공 60%: 전설·신화 장비의 주문서 칸 +1 (장비마다 최대 +3) · 실패하면 사라지기만 한다'},
  sc_tw_pack:{name:'등대 주문서 꾸러미',type:'use',icon:'scroll',color:['#fff8e0','#ffb040','#7a3a08'],price:0,sell:0,twPack:true,desc:'열면 탑 주문서 3장(60% 둘 · 30% 하나) + 25% 확률로 특수 주문서 하나'}});

/* ---------- 기준 수치: 같은 레벨 사냥 구역(hb) 몹 · 우두머리 ---------- */
let TW_REF=null;
function twRefTab(){if(TW_REF)return TW_REF;const mob=[],boss=[];
  for(const k of Object.keys(MOBS)){const m=/^hb(\d+)_([abc]|boss)$/.exec(k);if(!m)continue;const d=MOBS[k];if(!d.lv||!d.hp)continue;
    (m[2]==='boss'?boss:mob).push({lv:d.lv,hp:d.hp,atk:d.atk||1,xp:d.xp||1,coin:d.coin?(d.coin[0]+d.coin[1])/2:d.lv*9});}
  for(const a of [mob,boss])a.sort((x,y)=>x.lv-y.lv);return TW_REF={mob,boss};}
function twInterp(arr,L){if(!arr.length)return {lv:L,hp:1000*L,atk:5*L,xp:10*L,coin:9*L};if(L<=arr[0].lv)return arr[0];if(L>=arr[arr.length-1].lv){const a=arr[arr.length-2]||arr[0],b=arr[arr.length-1],r=b.lv>a.lv?(L-b.lv)/(b.lv-a.lv):0;
    return {lv:L,hp:b.hp*Math.pow(b.hp/a.hp,r),atk:b.atk*(1+r*(b.atk/a.atk-1)),xp:b.xp*(1+r*(b.xp/a.xp-1)),coin:b.coin};}
  let i=0;while(i<arr.length-1&&arr[i+1].lv<L)i++;const a=arr[i],b=arr[i+1],t=(L-a.lv)/Math.max(1,b.lv-a.lv);
  return {lv:L,hp:Math.exp(Math.log(a.hp)+(Math.log(b.hp)-Math.log(a.hp))*t),atk:a.atk+(b.atk-a.atk)*t,xp:a.xp+(b.xp-a.xp)*t,coin:a.coin+(b.coin-a.coin)*t};}
function twRef(L){const T=twRefTab(),o=twInterp(T.mob,L);/* 같은 레벨 대 평균(a·b·c) */const near=T.mob.filter(m=>Math.abs(m.lv-L)<=6);if(near.length>=2){const av=k=>near.reduce((s,m)=>s+m[k],0)/near.length;return {lv:L,hp:av('hp')*(o.hp/twInterp(near,L).hp||1),atk:o.atk,xp:o.xp,coin:o.coin};}return o;}
function twBossRef(L){return twInterp(twRefTab().boss,L);}
/* 게임 배율 K: 1탄 K1 · 2탄 K2 (어댑터가 측정값으로 바꾼다) · 몹 공격 ×1.15 · 경험치 60% · 광닢 50% */
const TW_K={shardWait:5,sun1:1,sun2:1,boss:1,elite:14,thief:2,atk:1.15,xp:0.6,coin:0.5};
const TW_BOSS_SEC={mid:120,boss:180,f50:190,f100:300};

/* ---------- 몹 정의 (구간마다 셋 + 정예 + 도둑 + 보스 둘) ---------- */
const TW_MOB={};
function twBase(v){let x=v,n=0;while(RAMPS[x]&&RAMPS[x].base&&RAMPS[x].base!==x&&n++<6)x=RAMPS[x].base;return x;}
function twRamp(base,b,i){const P=TW_BLK[b].pal;const mix=(a,c,t)=>{const A=hex(a),B=hex(c);return '#'+A.map((v,k)=>Math.round(v+(B[k]-v)*t).toString(16).padStart(2,'0')).join('');};
  return [mix(P[0],'#000000',0.2),mix(P[1],['#ffffff','#ffd080','#a0d0ff'][i%3],0.18),P[2]];}
TW_BLK.forEach((B,b)=>{const ids=[];
  B.mobs.forEach(([nm,vk],i)=>{const id='tw_m'+b+'_'+i;RAMPS[id]={base:twBase(vk),ramp:twRamp(vk,b,i)};defMob(id,{dynamicStats:true,name:nm,lv:100,hp:1000,atk:100,xp:0,coin:[0,0],vk:id,s:1+(i===2?0.15:0),fly:vk==='moth'||vk==='bat'||vk==='pbat',spd:vk==='moth'||vk==='bat'||vk==='pbat'?40:48,drops:[]});ids.push(id);});
  const e='tw_m'+b+'_e';RAMPS[e]={base:twBase(B.mobs[2][1]),ramp:[TW_BLK[b].pal[0],'#e8c060','#fff2c8']};defMob(e,{dynamicStats:true,name:'짙은 '+B.mobs[2][0],lv:100,hp:1000,atk:100,xp:0,coin:[0,0],vk:e,s:1.5,spd:52,drops:[]});
  const bb=TW_BOSS[b].map(([nm,vk],j)=>{const id='tw_bs'+b+'_'+j;RAMPS[id]={base:twBase(vk),ramp:j?[B.pal[0],B.pal[1],'#fff4d0']:twRamp(vk,b,j+1)};
    defMob(id,{dynamicStats:true,name:nm,lv:100,hp:1e6,atk:100,xp:0,coin:[0,0],vk:id,s:j?(b===9?3.6:3):2.4,spd:j?40:46,charge:j?280:240,drops:[]});return id;});
  TW_MOB[b]={n:ids,e,mid:bb[0],boss:bb[1]};});
RAMPS.tw_thief={base:'moth',ramp:['#1a1004','#ffb040','#fff8c8']};defMob('tw_thief',{dynamicStats:true,name:'등잔 도둑',lv:100,hp:1000,atk:60,xp:0,coin:[0,0],vk:'tw_thief',s:1.3,fly:true,spd:90,drops:[]});
RAMPS.tw_wisp={base:'wisp',ramp:['#100a04','#6a5a8a','#c8d8ff']};defMob('tw_wisp',{dynamicStats:true,name:'불을 끄는 손',lv:100,hp:1000,atk:80,xp:0,coin:[0,0],vk:'tw_wisp',s:1.1,fly:true,spd:36,drops:[]});

/* ---------- 맵: 계단참(입구) + 구간마다 한 칸 ---------- */
const TW_LOBBY='tw_lobby',TW_KEEP='tw_keep',twMapOf=b=>'tw_b'+(b+1);
const TW_PLAT=[[5,15,15],[20,30,15],[35,44,15],[11,22,11],[28,38,11],[19,29,7]],TW_CLIMB=[[8,15,18,'H'],[41,15,18,'H'],[24,15,18,'|'],[17,11,14,'H'],[31,11,14,'H'],[24,7,10,'|']];
const TW_SPOTS=[[8,18],[13,18],[18,18],[23,18],[28,18],[33,18],[38,18],[43,18],[7,14],[12,14],[22,14],[27,14],[37,14],[42,14],[13,10],[19,10],[30,10],[36,10],[22,6],[27,6]];
buildMap({id:TW_LOBBY,name:'백 층 등대 · 계단참',cols:44,rows:22,theme:'lusen_tower',bright:0.6,ground:19,safe:true,plats:[[14,30,14]],climbs:[[22,14,18,'H']],
  props:[[6,'lamp'],[20,'lamp'],[36,'lamp']],npcs:[{id:TW_KEEP,c:16,r:18}],start:{c:6,r:18},
  portals:[{c:2,r:18,to:'p3c12lusen',label:'첫 등대로 내려가기'},{c:41,r:18,to:TW_LOBBY,label:'빛의 계단 (넬에게 구간 고르기)',hidden:()=>true}]});
TW_BLK.forEach((B,b)=>{const m=buildMap({id:twMapOf(b),name:'백 층 등대 · '+B.n,cols:48,rows:22,theme:B.th,bright:B.bright,ground:19,plats:TW_PLAT,climbs:TW_CLIMB,props:[[3,'lamp'],[24,'lamp'],[45,'lamp']],spawns:[],start:{c:4,r:18},
    portals:[{c:2,r:18,to:TW_LOBBY,label:'그만 오르기 (계단참으로)'}]});m.tw=true;m.twB=b;m.safe=false;});
LOOK[TW_KEEP]=LOOK.nel;NPCNAME[TW_KEEP]='넬 · 등대지기';
{const GA=GameArt,_has=GA.has.bind(GA),_draw=GA.draw.bind(GA);GA.heights[TW_KEEP]=GA.heights.nel||34;
  GA.has=id=>id===TW_KEEP?_has('nel'):_has(id);GA.draw=function(ctx,id,...a){return _draw(ctx,id===TW_KEEP?'nel':id,...a);};}

/* ---------- 한 번의 등반(런) ---------- */
let twRun=null;
function twCurOn(b){if(!twRun||!twRun.F)return false;if(twRun.F.type!=='curse')return false;return twRun.F.b===b;}
function twGimOn(b){return !!(twRun&&twRun.gims&&twRun.gims.includes(b));}
function twLimit(F){const ch=typeof A==='function'?A():null;let L=F.limit*(1+((ch&&ch.st&&ch.st.twTime)||0)/100);if(twRun&&twRun.mode==='trial')L*=0.8;return L;}
/* mode: first(첫 등반·무료) · repeat(기름 1 · 반복 보상) · practice(보상 없음) · trial(주간 불빛 시험 한 층) · all(연속 1→100) */
function twStart(b,mode,from){const st=twSt();if(mode==='repeat'){if(!twBlkDone(b)){toast('이 구간을 다 깨야 다시 오를 수 있다');return false;}if(twOil()<1){toast('등잔 기름이 없다 · 연습 등반은 보상 없이 할 수 있다');return false;}st.oil.n--;}
  const f0=from||b*10+1;twRun={mode,b,f:f0,f0,fEnd:mode==='trial'?f0:mode==='all'?100:b*10+10,quick:f0!==b*10+1&&mode!=='trial'&&mode!=='all',runT:0,stars:{},rest:false,got:[],floors:0,allT:0};
  st.runs=(st.runs||0)+1;save();S.win=null;goMap(twMapOf(Math.floor((f0-1)/10)));return true;}
function twTrialStart(f){twRun=null;const ok=twStart(Math.floor((f-1)/10),'trial',f);return ok;}
/* 층 시작: 3초 세고 시작 */
function twFloorBegin(){const R=twRun;if(!R)return;const F=twFloor(R.f);R.F=F;R.t=0;R.phase='count';R.cT=3;R.kills=0;R.hits=0;R.rest=false;R.buff=0;R.spot=null;R.shards=0;R.shard=null;R.boss=null;R.fx=[];R.zones=[];R.wickT=0;R.wick=null;R.coldT=0;
  R.gims=F.type==='gkill'||F.type==='mid'||F.type==='boss'?(F.b===9?twPick2(R.f):[F.b]):[];if(R.mode==='trial'&&!R.gims.length)R.gims=twPick2(R.f+7);if(R.mode==='trial'&&R.gims.length<2)R.gims=twPick2(R.f+3);
  R.need={kill:40,gkill:40,curse:35,collect:12,elite:6,rush:30}[F.type]||0;R.remain=60;R.limit=twLimit(F);R.res=null;R.markId=0;
  enemies.length=0;drops.length=0;S.bossActive=false;P.inv=0;
  M.name='백 층 등대 · '+F.f+'층 · '+TW_TNAME[F.type]+(F.boss?' · '+F.boss[0]:'');M.lvRange=[F.lv,F.lv+2];
  for(const id in C){const c=C[id];if(c&&c.base!==undefined||c&&c.st)calc(c);}
  twSetup(F);S.win=null;
  toast(F.f+'층 · '+TW_TNAME[F.type]+' — '+TW_GOAL[F.type]+(R.gims.length?' · 기믹 '+R.gims.map(g=>TW_BLK[g].gim).join('+'):'')+(F.type==='curse'?' · 저주 '+TW_BLK[F.b].cur:''),3.2);}
function twPick2(seed){const a=[0,1,2,3,4,5,6,7,8];let s=seed*9301+49297;const rnd2=()=>{s=(s*9301+49297)%233280;return s/233280;};const i=Math.floor(rnd2()*9);let j=Math.floor(rnd2()*8);if(j>=i)j++;return [a[i],a[j]];}
function twSpot(far){const cx=P.x/TS;let L=TW_SPOTS.filter(([c])=>!far||Math.abs(c-cx)>7);if(!L.length)L=TW_SPOTS;return L[Math.floor(Math.random()*L.length)];}
/* 몹 만들기: 그 층 레벨에 맞춰 체력·공격·보상을 고쳐 쓴다 */
function twMk(kind,lv,c,r,o){o=o||{};const e=mkMob(kind,c,r,null),R=twRef(lv),K=TW_K[twGame()]||1;
  const hpm=o.hpm||1,d=Object.assign({},MOBS[kind],{lv,atk:Math.round(R.atk*TW_K.atk*(o.atkm||1)),xp:Math.round(R.xp*TW_K.xp*(o.xpm||1)),coin:[Math.round(R.coin*TW_K.coin*(o.coinm||1)*0.8),Math.round(R.coin*TW_K.coin*(o.coinm||1)*1.2)],drops:[]});
  e.d=d;e.hp=e.hpMax=Math.max(1,Math.round((o.hp||R.hp*1.25*K)*hpm));e.twMob=true;e.spawnFx=0.4;e.face=P.x<e.x?-1:1;Object.assign(e,o.flags||{});enemies.push(e);return e;}
function twMob(F,o){const L=TW_MOB[F.b].n,k=L[Math.floor(Math.random()*L.length)],[c,r]=twSpot(true);const fly=MOBS[k].fly;
  const e=twMk(k,F.lv,c,fly?Math.max(6,r-2):r,o);if(twCurOn(5)&&Math.random()<0.3&&!(o&&o.noFake)){e.twFake=true;e.d=Object.assign({},e.d,{xp:0,coin:[0,0]});e.hp=e.hpMax=1;}
  if(twGimOn(4)&&!twRun.markId&&!e.twFake&&Math.random()<0.35){twRun.markId=++TW_MARKSEQ;e.twMark=twRun.markId;e.hpShow=99;}return e;}
let TW_MARKSEQ=0;
function twLiveN(){return enemies.filter(e=>!e.gone&&e.twMob&&!e.twBoss&&!e.twFake).length;}
function twSetup(F){const R=twRun;
  if(F.type==='kill'||F.type==='gkill'||F.type==='curse'||F.type==='rush'||F.type==='collect'){const n=F.type==='collect'?8:F.type==='rush'?10:12;for(let i=0;i<n;i++)twMob(F);if(F.type==='collect')twNextShard();}
  if(F.type==='survive'){R.wave=0;R.waveT=0;}
  if(F.type==='elite'){R.eliteLeft=6;for(let i=0;i<2;i++)twElite(F);}
  if(F.type==='thief'){const [c,r]=twSpot(true),R0=twRef(F.lv);const e=twMk('tw_thief',F.lv,c,Math.max(6,r-2),{hp:R0.hp*TW_K.thief,xpm:6,coinm:12,flags:{twThief:true}});e.hpShow=99;R.thief=e;e.twTele=2.5;for(let i=0;i<4;i++)twMob(F);}
  if(F.type==='mid'||F.type==='boss')twSpawnBoss(F);
  if(F.b===9&&F.type==='curse')R.wickT=8;}
function twElite(F){const [c,r]=twSpot(true),R0=twRef(F.lv);const e=twMk(TW_MOB[F.b].e,F.lv,c,r,{hp:R0.hp*TW_K.elite,atkm:1.4,xpm:6,coinm:5,flags:{elite:true,twElite:true}});e.hpShow=99;twRun.eliteLeft--;return e;}
function twNextShard(){const R=twRun;if(R.shards>=12){R.shard=null;return;}const [c,r]=TW_SPOTS[(R.shards*7+R.f*3)%TW_SPOTS.length];R.shard={x:c*TS+8,y:r*TS+4,t:0,wait:R.shards?TW_K.shardWait:1};}
/* 보스 */
function twBossHp(F){const R=twBossRef(F.lv),K=TW_K[twGame()]||1,sec=F.f===100?TW_BOSS_SEC.f100:F.f===50?TW_BOSS_SEC.f50:F.type==='mid'?TW_BOSS_SEC.mid:TW_BOSS_SEC.boss;return R.hp*sec/300*(TW_K.boss||1);}
function twSpawnBoss(F){const kind=F.type==='mid'?TW_MOB[F.b].mid:TW_MOB[F.b].boss,R0=twBossRef(F.lv);
  const e=twMk(kind,F.lv,34,18,{hp:twBossHp(F),atkm:R0.atk/Math.max(1,twRef(F.lv).atk)*0.9,xpm:F.type==='mid'?20:40,coinm:F.type==='mid'?30:60,flags:{boss:true,twBoss:true,twPat:F.boss[2]}});
  e.face=-1;e.hpShow=99;e.cd=2.5;twRun.boss=e;S.bossActive=true;e.twPT=4;e.twPh=1;if(F.f===100){e.twPh=1;}return e;}
/* 런 상태별: 세기 중엔 몹·보스가 멈추고 맞지 않는다 */
{const _um=updateMob;updateMob=function(e,dt){if(M&&M.tw&&twRun){if(twRun.phase!=='fight'){e.vx=0;e.vy=Math.min((e.vy||0)+1000*dt,440);if(!e.d.fly)moveY(e,e.vy*dt);return;}
    if(e.twStopT>S.time){e.vx=0;return;}
    if(e.twBoss&&e.state!=='bound'){if(e.twShield&&e.twPat==='lamp'&&twRun.lampPh===3){e.vx=0;return;}updateGBoss(e,dt);return;}
    if(e.twThief){twThiefAI(e,dt);return;}}
  return _um(e,dt);};}
function twThiefAI(e,dt){e.twTele-=dt;e.flash-=dt;if(e.stun>0){e.stun-=dt;e.twTele+=dt*0.5;return;}const dx=e.x-P.x;e.face=dx>0?1:-1;e.vx=e.face*(e.d.spd||90);e.x+=e.vx*dt*0.4;if(Math.abs(dx)<40)e.x+=e.face*30*dt;e.x=clamp(e.x,3*TS,(M.cols-4)*TS);
  e.y+=Math.sin(S.time*3+e.x)*0.6;if(e.twTele<=0||Math.abs(dx)<18&&Math.random()<dt*2){const [c,r]=twSpot(true);burst(e.x+e.w/2,e.y+e.h/2,'#ffd080',14,80);e.x=c*TS+8-e.w/2;e.y=(Math.max(6,r-2)+1)*TS-e.h;e.twTele=2.2+Math.random()*1.2;}
  if(overlap(P,e))hurtPlayer(e.d.atk*0.6,e.x+e.w/2);}

/* ---------- 매 프레임 (play 상태에서만 → 쉼·대화·창 일시정지 땐 타이머가 서지 않는다: 창은 월드가 계속 돈다) ---------- */
REG_TICKS.push(dt=>{if(!M||!M.tw||!twRun)return;const R=twRun,F=R.F;if(!F)return;
  for(let i=R.fx.length-1;i>=0;i--){R.fx[i].t-=dt;if(R.fx[i].t<=0)R.fx.splice(i,1);}
  if(R.phase==='count'){R.cT-=dt;if(R.cT<=0){R.phase='fight';toast('시작!',1);S.shake=2;}return;}
  if(R.phase!=='fight')return;
  if(S.state==='play'&&S.win==null||S.state==='play')R.t+=dt;
  const ch=A();
  /* 유형 */
  if(F.type==='rush'){R.remain-=dt;if(R.remain<=0){R.remain=0;twFail('시간이 다 됐다');return;}}
  else if(F.type==='survive'){R.waveT-=dt;if(R.waveT<=0){R.wave++;R.waveT=12;const n=4+R.wave*2;for(let i=0;i<n;i++)twMob(F,{noFake:true});toast('파도 '+R.wave,1);}if(R.t>=R.limit){twClear();return;}}
  else if(R.t>=R.limit){twFail('시간이 다 됐다');return;}
  if(F.type==='kill'||F.type==='gkill'||F.type==='curse'||F.type==='rush'||F.type==='collect'){const cap=F.type==='collect'?8:12;if(twLiveN()<cap&&Math.random()<dt*3)twMob(F);}
  if(F.type==='collect'&&R.shard){R.shard.t+=dt;const s=R.shard;if(s.t>=s.wait&&Math.abs(P.x+P.w/2-s.x)<14&&Math.abs(P.y+P.h/2-s.y)<20){R.shards++;R.buff=R.shards*0.03;burst(s.x,s.y,'#fff2a0',20,90);floats.push({x:s.x-10,y:s.y-14,t:'빛 조각 '+R.shards+'/12 · 피해 +'+Math.round(R.buff*100)+'%',life:1.2,col:'#fff2a0'});
      if(R.shards>=12){twClear();return;}twNextShard();}}
  if(F.type==='elite'&&R.eliteLeft>0&&enemies.filter(e=>!e.gone&&e.twElite).length<2)twElite(F);
  /* 기믹 · 저주 */
  twGimTick(dt,ch);twCurseTick(dt,ch);
  if(R.boss&&!R.boss.gone)twBossTick(R.boss,dt);});
/* 처치 */
{const _hv=harvest;harvest=function(e,full){const tw=M&&M.tw&&twRun&&e&&e.twMob&&!e.gone;if(tw&&e.twBoss){e.boss=false;S.bossActive=false;}
  if(tw&&e.twFake){e.noReward=false;}
  _hv(e,full);if(!tw)return;const R=twRun,F=R.F;if(R.phase!=='fight'||!F)return;
  if(e.twFake){floats.push({x:e.x,y:e.y-12,t:'빌린 얼굴이었다',life:0.8,col:'#d8c8ff'});return;}
  if(e.twMark){R.markId=0;floats.push({x:e.x,y:e.y-14,t:'도장 표식을 지웠다',life:1,col:'#ffe08a'});}
  else if(twGimOn(4)&&R.markId&&enemies.some(o=>!o.gone&&o.twMark)&&!e.twBoss&&(F.type==='gkill'||F.type==='boss'||F.type==='mid')){floats.push({x:e.x,y:e.y-12,t:'표식이 살아 있다 · 다시 일어난다',life:1,col:'#ff9a7a'});later(0.6,()=>{if(twRun&&twRun.phase==='fight')twMob(F,{noFake:true});});return;}
  if(F.b===9&&F.type==='curse'&&Math.random()<0.1)twDropWick(e);
  if(e.twBoss){if(F.f===100){/* 등잔이 켜졌다 */for(let i=0;i<40;i++)later(i*0.03,()=>burst(e.x+e.w/2+rnd(-40,40),e.y+rnd(-40,20),'#ffd890',6,90));S.flash=0.8;floats.push({x:e.x,y:e.y-30,t:'등잔이 켜졌다',life:2.4,col:'#fff2c8'});}
    for(const o of enemies)if(!o.gone&&o.twMob&&o!==e){o.gone=true;o.dis=0.5;}twClear();return;}
  if(e.twThief){for(const o of enemies)if(!o.gone&&o!==e){o.gone=true;o.dis=0.5;}twClear();return;}
  if(e.twElite){R.kills++;if(R.kills>=6){twClear();return;}return;}
  if(F.type==='rush'){R.remain=Math.min(999,R.remain+(twGame()==='sun2'?3:4));floats.push({x:e.x,y:e.y-14,t:'+'+(twGame()==='sun2'?3:4)+'초',life:0.8,col:'#a8ffb0'});}
  if(R.need&&F.type!=='collect'&&F.type!=='elite'){R.kills++;if(R.kills>=R.need){for(const o of enemies)if(!o.gone&&o.twMob){o.gone=true;o.dis=0.5;}twClear();}}};}
/* 쓰러짐: 두 사람 다(1탄) 또는 새벽(2탄) — 마을로 보내지 않고 런만 끝낸다 */
function twDown(){S.state='play';for(const id in C){const c=C[id];if(!c||!c.st)continue;c.down=false;c.hp=Math.max(1,Math.round(c.st.hpMax*0.3));}twFail('쓰러졌다');}
/* 쉼: 일시정지 · 탭 숨김 */
{const _rh=renderHUD;renderHUD=function(){if(twRun&&twRun.phase==='fight'&&M&&M.tw&&(S.state==='pause'||S.state==='talk'))twRun.rest=true;_rh();twHUD();};}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('visibilitychange',()=>{if(twRun&&twRun.phase==='fight'&&document.hidden)twRun.rest=true;});
/* 계단참이 아닌 곳으로 나가면 런 끝 */
{const _lm=loadMap;loadMap=function(id,from){const wasTw=M&&M.tw;_lm(id,from);
  if(MAPS[id]&&MAPS[id].tw){if(!twRun){twRun=null;goMap(TW_LOBBY);return;}twFloorBegin();}
  else if(wasTw&&twRun){if(twRun.phase==='fight'||twRun.phase==='count'){toast('등반을 그만두었다',2);}twRun=null;S.bossActive=false;for(const id2 in C)if(C[id2]&&C[id2].st)calc(C[id2]);}};}

/* ---------- 구간 기믹 ---------- */
function twGimTick(dt,ch){const R=twRun;if(!R.gims.length)return;R.gT=(R.gT||0)+dt;
  for(const g of R.gims){
    if(g===0){/* 바닷바람: 8초마다 2초 */const p=R.gT%8;if(p>6){const dir=Math.floor(R.gT/8)%2?1:-1;moveX(P,dir*70*dt);if(Math.random()<dt*20)R.fx.push({k:'wind',x:P.x+rnd(-120,120),y:P.y+rnd(-40,20),d:dir,t:0.5,T:0.5});}else if(p>5&&!R.windWarn){R.windWarn=1;floats.push({x:P.x-10,y:P.y-28,t:'바람이 온다',life:0.8,col:'#d8f0ff'});}if(p<5)R.windWarn=0;}
    if(g===1){/* 잉크 웅덩이 */if(!R.ink)R.ink=[[9,18],[25,18],[39,18],[16,14],[33,10]].map(([c,r])=>({x:c*TS,y:(r+1)*TS,w:4*TS}));for(const z of R.ink)if(P.x+P.w/2>z.x&&P.x+P.w/2<z.x+z.w&&Math.abs(P.y+P.h-z.y)<4){moveX(P,-(P.vx||0)*dt*0.3);}}
    if(g===2){/* 빙판: 손을 떼도 미끄러진다 */if(P.onGround){if(Math.abs(P.vx)>20)R.slide=P.vx;else if(R.slide){moveX(P,R.slide*dt*0.7);R.slide*=Math.pow(0.15,dt);if(Math.abs(R.slide)<8)R.slide=0;}}}
    if(g===3){/* 용암 기둥: 6초 주기, 1초 예고 */const cols=[12,24,36],p=R.gT%6;if(p>4.8&&p<5.8)R.lava=1;else if(p>=5.8||p<0.6){R.lava=2;for(const c of cols)if(Math.abs(P.x+P.w/2-c*TS-8)<14)hurtPlayer(twAtk()*1.4,c*TS+8,true);}else R.lava=0;}
    if(g===5){/* 무대 조명 */const x=(Math.sin(R.gT*0.35)*0.42+0.5)*M.cols*TS;R.spot={x,y:19*TS,r:56};}
    /* 일식(6)은 아래 판정에서 */
    if(g===7){/* 물살 */const dir=Math.floor(R.gT/10)%2?1:-1;moveX(P,dir*36*dt);if(!P.onGround&&P.vy>-50)P.vy+=380*dt;R.curDir=dir;}
    if(g===8){/* 멈춘 해: 7초마다 원 */R.stopT=(R.stopT||3)-dt;if(R.stopT<=0){R.stopT=7;const c=8+Math.floor(Math.random()*32);R.zones.push({k:'stop',x:c*TS,y:19*TS,r:44,t:3,T:3});}
      for(const z of R.zones)if(z.k==='stop'&&z.t<2&&z.t>1.9-dt){for(const e of live())if(Math.abs(e.x+e.w/2-z.x)<z.r)e.twStopT=S.time+2;if(Math.abs(P.x+P.w/2-z.x)<z.r){R.pFreeze=S.time+2;floats.push({x:P.x-6,y:P.y-24,t:'멈췄다',life:0.8,col:'#fff2c8'});}}}}
  for(let i=R.zones.length-1;i>=0;i--){R.zones[i].t-=dt;if(R.zones[i].t<=0)R.zones.splice(i,1);}
  if(R.pFreeze>S.time){P.vx=0;if(R.pFx==null)R.pFx=P.x;P.x=R.pFx;}else R.pFx=null;}
function twAtk(){const F=twRun.F,R=twRef(F.lv);return R.atk*TW_K.atk*(F.type==='boss'||F.type==='mid'?1.6:1);}
function twInSpot(){const s=twRun&&twRun.spot;return s&&Math.abs(P.x+P.w/2-s.x)<s.r;}
/* ---------- 구간 저주 ---------- */
function twCurseTick(dt,ch){const R=twRun,F=R.F;if(F.type!=='curse')return;
  if(F.b===3){for(const id in C){const c=C[id];if(c&&c.st&&!c.down&&c.hp>1)c.hp=Math.max(1,c.hp-c.st.hpMax*0.004*dt);}}
  if(F.b===9){R.coldT+=dt;R.wickT-=dt;if(R.wickT<=0&&!R.wick){R.wickT=10;const [c,r]=twSpot(true);R.wick={x:c*TS+8,y:r*TS+6};}
    if(R.wick&&Math.abs(P.x+P.w/2-R.wick.x)<14&&Math.abs(P.y+P.h/2-R.wick.y)<20){R.wick=null;R.wickSafe=true;floats.push({x:P.x-8,y:P.y-24,t:'심지를 지켰다',life:1,col:'#ffd890'});}
    if(R.coldT>=30){R.coldT=0;if(R.wickSafe)R.wickSafe=false;else{R.t+=5;toast('식은 등잔 · 남은 시간 −5초',1.6);}}}}
function twDropWick(e){twRun.wick={x:e.x+e.w/2,y:e.y+e.h-6};}
/* 여백(B2): 재사용 +20% · 감사(B5): 물약 4초 · 사슬(B7): 점프 −30% · 먹힌 소리(B8): 회복 −40% */
{const _us=useSkill;useSkill=function(slot){const ch=A(),sid=ch&&ch.keys&&ch.keys[slot],b=sid?(ch.cd[sid]||0):0;_us(slot);
  if(sid&&(ch.cd[sid]||0)>b){if(M&&M.tw&&twRun&&twCurOn(1))ch.cd[sid]*=1.2;if(typeof TW_HOOK.onSkill==='function')TW_HOOK.onSkill(ch,sid);}};}
{const _up=usePotion;usePotion=function(id){const it=ITEMS[id];
  if(it&&(it.twEn||it.twPick||it.twBox||it.twPack)){twUseItem(id);return;}
  if(M&&M.tw&&twRun&&twCurOn(4)&&it&&it.heal){if(twRun.potT>S.time){toast('감사 중 · 물약은 '+Math.ceil(twRun.potT-S.time)+'초 뒤에',1.2);return;}twRun.potT=S.time+4;}
  const ch=A(),h0=ch?ch.hp:0;_up(id);if(M&&M.tw&&twRun&&(twCurOn(7)||twRun.healCut>S.time)&&ch&&ch.hp>h0)ch.hp=Math.round(h0+(ch.hp-h0)*0.6);};}
{const _upl=updatePlayer;updatePlayer=function(dt){const vy0=P.vy;_upl(dt);if(M&&M.tw&&twRun&&twCurOn(6)&&P.vy<-150&&P.vy<vy0-150)P.vy*=0.84;};}

/* ---------- 보스 패턴 ---------- */
function twBossTick(e,dt){const R=twRun,F=R.F,pat=e.twPat,atk=e.d.atk;e.twPT-=dt;
  /* 100층: 3단계 */
  if(pat==='lamp')return twLampTick(e,dt);
  if(pat==='medley'){if(e.twPT<=0){e.twPT=7;const P3=['lens','bell','hammer','erase','stop'];twBossPat(e,P3[Math.floor(Math.random()*P3.length)],atk);}return;}
  if(e.twPT<=0){e.twPT=F.type==='mid'?10:8;twBossPat(e,pat,atk);}
  if(pat==='stamp'){if(!e.twStamp&&!e.twShield&&e.twPT<6&&(S.time-(e.twStampT||0))>22){e.twShield=true;e.twStampT=S.time;e.twStamp={n:0,pts:[[10,18],[24,14],[38,18]].sort(()=>Math.random()-0.5)};toast(e.d.name+' · 도장 막 — 표식 1·2·3을 차례로 만져라',2.2);}
    if(e.twStamp){const s=e.twStamp,[c,r]=s.pts[s.n];if(Math.abs(P.x+P.w/2-c*TS-8)<14&&Math.abs(P.y+P.h-(r+1)*TS)<20){s.n++;burst(c*TS+8,r*TS+8,'#ffe08a',14,70);if(s.n>=3){e.twStamp=null;e.twShield=false;toast('막이 풀렸다',1.4);}}}}
  if(pat==='decoy'){for(const o of enemies)if(o.twDecoy&&!o.gone&&o.twDecoy<S.time){o.gone=true;o.dis=0.4;}}}
function twBossPat(e,pat,atk){const R=twRun;
  if(pat==='lens'){/* 렌즈 회전 광선: 그늘 기둥 둘 안만 안전 */const safe=[8+Math.floor(Math.random()*12),26+Math.floor(Math.random()*14)];R.zones.push({k:'lens',safe,t:1.8,T:1.8,hit:0});floats.push({x:P.x-20,y:P.y-30,t:'렌즈가 돈다 — 그늘 기둥으로!',life:1.2,col:'#fff2a0'});}
  else if(pat==='erase'){/* 책장 넘김: 발판 하나 지우기 */const i=1+Math.floor(Math.random()*(TW_PLAT.length-1)),pl=TW_PLAT[i];R.zones.push({k:'erase',pl,t:5,T:5,on:false});floats.push({x:pl[0]*TS,y:pl[2]*TS-20,t:'이 칸이 지워진다',life:1.2,col:'#ffb0a0'});}
  else if(pat==='bell'){R.zones.push({k:'bell',t:2.6,T:2.6,beat:0});}
  else if(pat==='hammer'){const x=P.x+P.w/2;R.zones.push({k:'hammer',x,r:42,t:1.3,T:1.3,hit:0});}
  else if(pat==='decoy'){for(let i=0;i<3;i++){const [c]=twSpot(false);const d=twMk(e.kind,e.d.lv,c,18,{hp:e.hpMax*0.01,atkm:0.6,xpm:0,coinm:0,flags:{twDecoy:S.time+10}});d.d=Object.assign({},d.d,{name:e.d.name+' (그림자)',xp:0});d.hpShow=3;}toast('분신 넷 — 그림자 방향이 다른 놈이 진짜',2);}
  else if(pat==='eclipse'){R.zones.push({k:'eclipse',t:4,T:4});later(1.6,()=>{if(e.gone||!twRun)return;e.state='teleC';e.t=0.3;});toast('일식 — 소리를 듣고 피하라 (원반이 돌진한다)',1.8);}
  else if(pat==='current'){R.zones.push({k:'pool',x:P.x+P.w/2,r:50,t:5,T:5});R.curFlip=(R.curFlip||1)*-1;R.zones.push({k:'flow',d:R.curFlip,t:4,T:4});}
  else if(pat==='stop'){R.zones.push({k:'stop',x:e.x+e.w/2,y:19*TS,r:52,t:3,T:3});}
  else if(pat==='stamp'){R.zones.push({k:'hammer',x:P.x+P.w/2,r:34,t:1.2,T:1.2,hit:0});}}
/* 패턴 판정 (zones) */
REG_TICKS.push(dt=>{if(!M||!M.tw||!twRun||twRun.phase!=='fight')return;const R=twRun,B=R.boss,atk=B&&!B.gone?B.d.atk:twAtk();
  for(const z of R.zones){
    if(z.k==='lens'&&z.t<0.25&&!z.hit){z.hit=1;const px=(P.x+P.w/2)/TS;if(!z.safe.some(c=>Math.abs(px-c-0.5)<1.6))hurtPlayer(atk*1.8,P.x+(Math.random()<0.5?-10:10),true);S.flash=0.25;}
    if(z.k==='erase'){if(!z.on&&z.t<3.8){z.on=true;setPlats([z.pl],false);}if(z.on&&z.t<0.1){z.on=false;setPlats([z.pl],true);}}
    if(z.k==='bell'){const b=z.T-z.t,n=Math.floor(b/0.8);if(n>z.beat&&n<=3){z.beat=n;S.shake=2;floats.push({x:P.x,y:P.y-30,t:'딩'+(n===3?'!!':''),life:0.5,col:'#d8f0ff'});if(n===3&&!P.onGround){hurtPlayer(atk*1.2,P.x,true);R.pFreeze=S.time+1.4;floats.push({x:P.x-8,y:P.y-20,t:'빙결',life:1,col:'#a8e0ff'});}}}
    if(z.k==='hammer'&&z.t<0.2&&!z.hit){z.hit=1;S.shake=5;if(Math.abs(P.x+P.w/2-z.x)<z.r)hurtPlayer(atk*2,z.x,true);}
    if(z.k==='pool'&&Math.abs(P.x+P.w/2-z.x)<z.r&&P.onGround){R.healCut=S.time+0.2;}
    if(z.k==='flow')moveX(P,z.d*55*dt);
    if(z.k==='stop'&&z.t<2&&z.t>2-dt*1.5){if(B&&!B.gone&&Math.abs(B.x+B.w/2-z.x)<z.r){B.twStopT=S.time+2;B.twMarkT=S.time+4;floats.push({x:B.x,y:B.y-20,t:'보스가 멈췄다 · 받는 피해 +10%',life:1.2,col:'#fff2c8'});}if(Math.abs(P.x+P.w/2-z.x)<z.r){R.pFreeze=S.time+2;}}}
  R.dark=twGimOn(6)&&(R.gT||0)%12>8||R.zones.some(z=>z.k==='eclipse');});
/* 100층 「식은 등잔」: ① 9구간 보스 패턴 메들리 ② 심지 5개 지키기(꺼지면 −10초) ③ 등잔에 불 붙이기 */
function twLampTick(e,dt){const R=twRun;if(!R.lampPh)R.lampPh=1;
  if(R.lampPh===1){if(e.twPT<=0){e.twPT=6;const P3=['lens','bell','hammer','erase','stop','current'];twBossPat(e,P3[Math.floor(Math.random()*P3.length)],e.d.atk);}
    if(e.hp<e.hpMax*0.66){R.lampPh=2;e.twShield=true;R.lampT=40;R.wicks=[8,16,24,32,40].map(c=>({c,lit:true}));R.wispT=0;toast('② 심지 다섯을 지켜라 — 꺼질 때마다 시간 −10초',2.6);}}
  else if(R.lampPh===2){R.lampT-=dt;R.wispT-=dt;if(R.wispT<=0){R.wispT=5;const lit=R.wicks.filter(w=>w.lit);if(lit.length){const w=lit[Math.floor(Math.random()*lit.length)];const side=Math.random()<0.5?3:44;
        const m=twMk('tw_wisp',e.d.lv,side,12,{hpm:2.5,atkm:0.8,xpm:1,flags:{twWisp:w}});m.hpShow=3;}}
    for(const m of enemies)if(m.twWisp&&!m.gone){const w=m.twWisp,tx=w.c*TS+8;m.x+=Math.sign(tx-m.x-m.w/2)*34*dt;m.y+=((16*TS)-m.y)*dt*0.8;if(Math.abs(m.x+m.w/2-tx)<6&&w.lit){w.lit=false;m.gone=true;m.dis=0.4;R.t+=10;toast('심지가 꺼졌다 · −10초',1.6);burst(tx,17*TS,'#6a5a8a',18,60);}}
    if(R.lampT<=0||!R.wicks.some(w=>w.lit)){R.lampPh=3;e.twShield=false;for(const m of enemies)if(m.twWisp&&!m.gone){m.gone=true;m.dis=0.4;}toast('③ 등잔에 불을 붙여라 — 치는 만큼 불이 붙는다',2.6);}}
  else{if(e.twPT<=0){e.twPT=9;twBossPat(e,'bell',e.d.atk);}}}
{const _upm=updateMob;updateMob=function(e,dt){if(e&&e.twWisp&&M&&M.tw&&twRun&&twRun.phase==='fight'){if(overlap(P,e))hurtPlayer(e.d.atk*0.5,e.x+e.w/2);return;}return _upm(e,dt);};}

/* ---------- 게임별 연결점 (어댑터가 채운다) ---------- */
const TW_HOOK={gear:null,shopGear:null,onSkill:null,onClear:null,keeper:'넬'};
/* ---------- 층 클리어 · 실패 ---------- */
const TW_REW=[[3,100000,[["whet",6]],[],[]],[3,0,[["shard",3]],[],[]],[3,0,[["pb_def2",2]],[],[]],[3,0,[["glow",1]],[],[]],[7,0,[["sc_pack",1]],[],[]],[3,300000,[],[],[]],[3,0,[["sc_tw_speed_100",1]],[],[]],[3,0,[["bond",1]],[],[]],[3,0,[["tw_glow",1]],[],[]],[13,400000,[["shard",6],["pb_atk2",3],["pb_def2",3],["tw_whet",5]],[],[]],[4,200000,[["whet",7]],[],[]],[4,0,[["shard",4]],[],[]],[4,0,[["pb_hp2",2]],[],[]],[4,0,[["glow",1]],[],[]],[9,0,[["sc_pack",1]],[],[]],[4,600000,[],[],[]],[4,0,[["sc_tw_guard_60",1]],[],[]],[4,0,[["bond",1]],[],[]],[4,0,[["tw_glow",1]],[],[]],[16,800000,[["shard",7],["sc_redo",2],["bond",3]],[],[]],[5,300000,[["whet",8]],[],[]],[5,0,[["shard",4]],[],[]],[5,0,[["pb_atk2",2]],[],[]],[5,0,[["glow",2]],[],[]],[11,0,[["sc_pack",1],["bond",1],["tw_mark",1],["tw_shardbox",2]],[],[]],[5,900000,[],[],[]],[5,0,[["sc_tw_boss_60",1]],[],[]],[5,0,[["bond",1]],[],[]],[5,0,[["tw_glow",2]],[],[]],[19,1200000,[["shard",8],["bond",3],["tw_glow",2]],["tw_lg_ring"],["g2_tw_ring"]],[6,400000,[["whet",9]],[],[]],[6,0,[["shard",5]],[],[]],[6,0,[["pb_def2",2]],[],[]],[6,0,[["glow",2]],[],[]],[13,0,[["sc_pack",1],["bond",1]],[],[]],[6,1200000,[],[],[]],[6,0,[["sc_tw_critd_60",1]],[],[]],[6,0,[["bond",2]],[],[]],[6,0,[["tw_whet",3]],[],[]],[22,1600000,[["shard",9],["bond",4],["tw_whet",5]],["tw_lg_boots"],["g2_tw_boots"]],[7,500000,[["whet",10]],[],[]],[7,0,[["shard",5]],[],[]],[7,0,[["pb_hp2",2]],[],[]],[7,0,[["glow",2]],[],[]],[15,0,[["sc_tw_pack",1],["bond",1]],[],[]],[7,1500000,[],[],[]],[7,0,[["sc_tw_blank",1]],[],[]],[7,0,[["bond",2]],[],[]],[7,0,[["tw_whet",4]],[],[]],[25,2000000,[["shard",10],["tw_sure",1],["tw_move",1],["bond",5]],["tw_lg_weapon"],["g2_tw_weapon","g2m_tw_kp_lg"]],[8,600000,[["whet",11]],[],[]],[8,0,[["shard",6]],[],[]],[8,0,[["pb_atk2",2]],[],[]],[8,0,[["glow",3]],[],[]],[17,0,[["sc_tw_pack",1],["bond",1]],[],[]],[8,1800000,[],[],[]],[8,0,[["sc_tw_time_60",1]],[],[]],[8,0,[["bond",2]],[],[]],[8,0,[["tw_cut",1]],[],[]],[28,2400000,[["shard",11],["tw_bond",1],["bond",5]],["tw_lg_hat"],["g2_tw_hat"]],[9,700000,[["whet",12]],[],[]],[9,0,[["shard",6]],[],[]],[9,0,[["pb_def2",2]],[],[]],[9,0,[["glow",3]],[],[]],[19,0,[["sc_tw_pack",1],["bond",1]],[],[]],[9,2100000,[],[],[]],[9,0,[["sc_tw_guard_30",1]],[],[]],[9,0,[["bond",2]],[],[]],[9,0,[["tw_cut",1]],[],[]],[31,2800000,[["shard",12],["tw_mark",1],["bond",6]],["tw_lg_coat"],["g2_tw_coat"]],[10,800000,[["whet",13]],[],[]],[10,0,[["shard",7]],[],[]],[10,0,[["pb_hp2",2]],[],[]],[10,0,[["glow",3]],[],[]],[21,0,[["sc_tw_pack",1],["bond",1],["tw_bond",2],["sc_tw_pack",2]],["tw_my_ring"],["g2m_tw_kp_my"]],[10,2400000,[],[],[]],[10,0,[["sc_tw_boss_30",1]],[],[]],[10,0,[["bond",3]],[],[]],[10,0,[["tw_whet",6]],[],[]],[34,3200000,[["shard",13],["sc_tw_slot",1],["tw_bond",2],["bond",6]],["tw_lg_weapon2"],["g2m_tw_kp_lg2"]],[11,900000,[["whet",14]],[],[]],[11,0,[["shard",7]],[],[]],[11,0,[["pb_atk2",2]],[],[]],[11,0,[["glow",4]],[],[]],[23,0,[["sc_tw_pack",1],["bond",1]],[],[]],[11,2700000,[],[],[]],[11,0,[["sc_tw_critd_30",1]],[],[]],[11,0,[["bond",3]],[],[]],[11,0,[["tw_cut",2]],[],[]],[37,3600000,[["shard",14],["tw_sure",1],["tw_bond",2],["bond",8]],["tw_my_weapon"],["g2_tw_my_glove"]],[12,1000000,[["whet",15]],[],[]],[12,0,[["shard",8]],[],[]],[12,0,[["pb_def2",2]],[],[]],[12,0,[["glow",4]],[],[]],[25,0,[["sc_tw_pack",1],["bond",1]],[],[]],[12,3000000,[],[],[]],[12,0,[["sc_tw_slot",1]],[],[]],[12,0,[["bond",3]],[],[]],[12,0,[["tw_bond",1]],[],[]],[40,4000000,[["shard",15],["tw_sure",2],["tw_bond",3],["sc_tw_slot",1],["bond",10]],["tw_my_weapon2"],["g2m_tw_kp_my2"]]];
function twStarOf(F,R){if(F.type==='survive')return R.hits<=5?3:R.hits<=12?2:1;if(F.type==='rush')return R.remain>=30?3:R.remain>=15?2:1;const L=R.limit;return R.t<=L*0.6?3:R.t<=L*0.85?2:1;}
function twGive(id,n,from){const was=typeof MAIL_FROM!=='undefined'?MAIL_FROM:null;try{if(typeof MAIL_FROM!=='undefined')MAIL_FROM=from||'백 층 등대 보상';
    if(id==='coins'){S.coins+=n;return;}if(id==='wick'){twSt().wick+=n;return;}if(id==='oil'){twOil();twSt().oil.n=Math.min(99,twSt().oil.n+n);return;}if(!ITEMS[id])return;
    if(ITEMS[id].type==='equip'){for(let i=0;i<n;i++)addItem(id,1);}else addItem(id,n);}finally{if(typeof MAIL_FROM!=='undefined')MAIL_FROM=was;}}
function twNm(id,n){if(id==='coins')return '광닢 '+n.toLocaleString();if(id==='wick')return '등잔 심지 ×'+n;if(id==='oil')return '등잔 기름 ×'+n;const it=ITEMS[id];return (it?(it.mythic?'【신화】 ':it.legend?'【전설】 ':'')+it.name:id)+(n>1?' ×'+n:'');}
const TW_TITLES={10:'계단을 센 사람',50:'등대 중턱',100:'등잔을 켠 사람'};
function twTitle(t){giveTitle(t);const st=twSt();if(!st.titles.includes(t))st.titles.push(t);}
if(typeof TITLE_FX!=='undefined')Object.assign(TITLE_FX,{'계단을 센 사람':'백 층 등대 10층','등대 중턱':'백 층 등대 50층','등잔을 켠 사람':'백 층 등대 100층 · 주는 피해 +2%','일지를 다 읽은 사람':'하멜의 등대 일지 100쪽',
  '불빛 반을 센 사람':'백 층 등대 ★150','불빛을 다 센 사람':'백 층 등대 ★300 · 보스 피해 +3%','백 단을 한 숨에':'연속 등반 1→100층 3시간 이내'});
{const _calc=calc;calc=function(ch){const st=_calc.apply(this,arguments);if(st&&S&&S.title==='등잔을 켠 사람')st.amp=(st.amp||0)+2;if(st&&S&&S.title==='불빛을 다 센 사람')st.bossdmg=(st.bossdmg||0)+3;return st;};}
function twFirstReward(f){const st=twSt(),row=TW_REW[f-1],got=[];if(!row)return got;
  if(twGivePage(f))got.push('하멜의 등대 일지 제'+f+'쪽');else{twGive('wick',5);got.push('일지 사본 → 등잔 심지 +5 (다른 쪽 게임에서 이미 받은 쪽)');}
  if(row[0]){twGive('wick',row[0]);got.push(twNm('wick',row[0]));}if(row[1]){twGive('coins',row[1]);got.push(twNm('coins',row[1]));}
  for(const [id,n] of row[2]){twGive(id,n,'백 층 등대 '+f+'층 첫 클리어');got.push(twNm(id,n));}
  const gl=twGame()==='sun2'?row[4]:row[3];if(typeof TW_HOOK.gear==='function')for(const g of gl){const r=TW_HOOK.gear(g,f);if(r){twGive(r,1,'백 층 등대 '+f+'층 첫 클리어');got.push(twNm(r,1));}}
  if(TW_TITLES[f]){twTitle(TW_TITLES[f]);got.push('칭호 「'+TW_TITLES[f]+'」');}
  if(f===10)got.push('반복 등반(등잔 기름) 열림');if(f===20)got.push('심지 교환대 2단 진열 열림');if(f===100)got.push('연속 등반(1→100층) 열림');
  if(twChapDone(Math.floor((f-1)/10))&&(f%10===0||twPageN()%10===0))got.push('일지 '+(Math.floor((f-1)/10)+1)+'장 완성 · '+TW_CHAP[Math.floor((f-1)/10)][0]);
  if(twPageN()>=100){twTitle('일지를 다 읽은 사람');}
  return got;}
const TW_RARE=['sc_tw_speed_100','sc_tw_guard_60','sc_tw_boss_60','sc_tw_critd_60','sc_tw_blank','sc_tw_time_60','sc_tw_guard_30','sc_tw_boss_30','sc_tw_critd_30','sc_tw_slot'];
function twRepeatReward(b,stars){const got=[],n=b+1,w=8+2*b+Math.floor(stars/3);twGive('wick',w);got.push(twNm('wick',w));const c=150000*n;twGive('coins',c);got.push(twNm('coins',c));
  twGive('whet',5+n);got.push(twNm('whet',5+n));const sh=2+Math.floor(n/2);twGive('shard',sh);got.push(twNm('shard',sh));
  if(Math.random()<0.1+0.05*n){twGive('bond',1);got.push(twNm('bond',1));}if(n>=6&&Math.random()<(n-5)*0.04){twGive('tw_bond',1);got.push(twNm('tw_bond',1));}
  if(Math.random()<0.05){twGive(TW_RARE[b],1);got.push(twNm(TW_RARE[b],1));}return got;}
function twStarRewards(){const st=twSt(),got=[];for(let b=0;b<10;b++){const s=twBlkStars(b),r=st.sr[b]||(st.sr[b]=[]);
    if(s>=10&&!r.includes(10)){r.push(10);twGive('wick',10*(b+1));got.push('B'+(b+1)+' ★10 · '+twNm('wick',10*(b+1)));}
    if(s>=20&&!r.includes(20)){r.push(20);twGive('bond',2);twGive('tw_glow',1);got.push('B'+(b+1)+' ★20 · 보증서 ×2 · 등대 촉진제');}
    if(s>=30&&!r.includes(30)){r.push(30);twGive('sc_tw_pack',1);const t='B'+(b+1)+' 「'+TW_BLK[b].n+'」을 다 센 사람';twTitle(t);got.push('B'+(b+1)+' ★30 · 등대 주문서 꾸러미 · 칭호 「'+t+'」');}}
  const all=twStars();if(all>=150&&!st.titles.includes('불빛 반을 센 사람')){twTitle('불빛 반을 센 사람');got.push('칭호 「불빛 반을 센 사람」');}
  if(all>=300&&!st.titles.includes('불빛을 다 센 사람')){twTitle('불빛을 다 센 사람');got.push('칭호 「불빛을 다 센 사람」');}return got;}
function twClear(){const R=twRun;if(!R||R.phase!=='fight')return;const F=R.F,st=twSt();R.phase='done';P.inv=Math.max(P.inv,2);S.bossActive=false;
  for(const o of enemies)if(!o.gone&&o.twMob){o.gone=true;o.dis=0.5;}if(R.zones)for(const z of R.zones)if(z.k==='erase'&&z.on)setPlats([z.pl],true);R.zones=[];
  let star=twStarOf(F,R);const restCap=R.rest&&star>2;if(R.rest)star=Math.min(2,star);const ms=Math.round(R.t*1000),i=F.f-1;
  const res={ok:true,f:F.f,star,t:R.t,limit:R.limit,rest:R.rest,restCap,hits:R.hits,remain:R.remain,got:[],newBest:false,first:false};
  if(R.mode!=='trial'){st.st[i]=Math.max(st.st[i]||0,star);if(!R.rest&&(!st.bt[i]||ms<st.bt[i])){res.newBest=!!st.bt[i]||true;st.bt[i]=ms;}}
  if(!twCleared(F.f)&&(R.mode==='first'||R.mode==='all')){st.clr[i]=1;res.first=true;res.got=twFirstReward(F.f);if(F.k===9)st.cp=Math.max(st.cp,F.f+1);}
  if(R.mode==='trial'){const wk=twTrial(),j=wk.f.indexOf(F.f);if(j>=0)wk.s[j]=Math.max(wk.s[j]||0,star);res.got=res.got.concat(twTrialClaim());}
  R.runT+=R.t;R.floors++;R.stars[F.f]=star;if(R.rest)R.anyRest=true;R.allT+=R.t;
  /* 계단참: HP·광 20% */for(const id in C){const c=C[id];if(!c||!c.st||c.down)continue;c.hp=Math.min(c.st.hpMax,c.hp+c.st.hpMax*0.2);if('L' in c&&c.st.Lmax)c.L=Math.min(c.st.Lmax,c.L+c.st.Lmax*0.2);}
  res.got=res.got.concat(twStarRewards());
  if(F.f>=R.fEnd||R.mode==='trial'){res.end=true;const b=Math.floor((F.f-1)/10);
    if(R.mode==='repeat'){const s=Object.values(R.stars).reduce((a,v)=>a+v,0);res.got=res.got.concat(twRepeatReward(b,s));res.repeat=true;}
    if(R.mode!=='trial'&&R.mode!=='all'&&!R.quick&&!R.anyRest&&R.floors>=10){const T=Math.round(R.runT*1000);if(!st.blk[b]||T<st.blk[b]){st.blk[b]=T;res.blkBest=true;}res.blkT=R.runT;}
    if(R.mode==='all'&&F.f===100){const T=Math.round(R.allT*1000);if(!st.all.best||T<st.all.best){st.all.best=T;res.allBest=true;}res.allT=R.allT;if(R.allT<=3*3600&&!R.anyRest){twTitle('백 단을 한 숨에');res.got.push('칭호 「백 단을 한 숨에」');}}}
  if(typeof TW_HOOK.onClear==='function')TW_HOOK.onClear(F,res);
  R.res=res;S.win='twres';save();
  if(typeof GameAudio!=='undefined'&&GameAudio.play)try{GameAudio.play('levelup');}catch(_){}}
function twFail(why){const R=twRun;if(!R||R.phase==='fail'||R.phase==='done')return;R.phase='fail';P.inv=Math.max(P.inv,2);S.bossActive=false;
  if(R.zones)for(const z of R.zones)if(z.k==='erase'&&z.on)setPlats([z.pl],true);R.zones=[];
  R.res={ok:false,f:R.F.f,why,t:R.t,limit:R.limit};S.win='twres';save();}
function twNext(){const R=twRun;if(!R||R.phase!=='done')return;R.f++;R.phase='go';S.win=null;goMap(twMapOf(Math.floor((R.f-1)/10)));}
function twFirstOpen(b){for(let f=b*10+1;f<=b*10+10;f++)if(!twCleared(f))return f;return b*10+1;}
function twRetry(){const R=twRun;if(!R)return;const b=Math.floor((R.F.f-1)/10),mode=R.mode==='trial'?'trial':R.mode==='all'?'all':twBlkDone(b)?'practice':'first';
  if(mode==='trial'){twTrialStart(R.F.f);return;}if(mode==='all'){twStart(0,'all',1);return;}twStart(b,mode,mode==='first'?twFirstOpen(b):b*10+1);}
/* 창을 닫아도 결과 창이 다시 뜬다(층에 갇히지 않게) */
REG_TICKS.push(()=>{if(M&&M.tw&&twRun&&(twRun.phase==='done'||twRun.phase==='fail')&&!S.win){twRun.reopen=(twRun.reopen||0)+1;if(twRun.reopen>30){S.win='twres';twRun.reopen=0;}}});

/* ---------- 화면: 층 HUD ---------- */
function twMMSS(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function twHUD(){if(!M||!M.tw||!twRun||!twRun.F||S.state==='title')return;const R=twRun,F=R.F;
  const left=F.type==='rush'?R.remain:F.type==='survive'?R.limit-R.t:R.limit-R.t,cx=UW/2;
  rr(cx-150,48,300,58,8,'rgba(10,12,24,0.78)','#ffd890');
  const warn=left<15&&R.phase==='fight';otxt(twMMSS(left),cx,84,28,warn?'#ff8a7a':'#fff4d0','#1a1208','center','900');
  txt(F.f+'층 · '+TW_TNAME[F.type]+(R.mode==='repeat'?' · 반복':R.mode==='practice'?' · 연습':R.mode==='trial'?' · 불빛 시험':R.mode==='all'?' · 연속 등반':''),cx-140,64,11,'#ffd890','left','800');
  if(F.type!=='survive'&&F.type!=='rush'){const s3=R.limit*0.6-R.t,s2=R.limit*0.85-R.t;txt(s3>0?'★3까지 '+twMMSS(s3):s2>0?'★2까지 '+twMMSS(s2):'★1',cx+140,64,11,s3>0?'#fff2a0':'#c8c8d8','right','700');}
  else if(F.type==='survive')txt('피격 '+R.hits+' (★3 ≤5 · ★2 ≤12)',cx+140,64,11,R.hits<=5?'#fff2a0':'#c8c8d8','right','700');
  else txt('남은 30초↑ ★3 · 15초↑ ★2',cx+140,64,11,'#fff2a0','right','700');
  bar(cx-140,92,280,8,Math.max(0,R.limit-R.t),R.limit,'#ffd890','#a86a20');
  if(R.rest)txt('쉼 · 이 층 ★2 상한 · 기록 제외',cx,118,11,'#c8c8d8','center','700');
  /* 목표 */const gx=UW-236,gy=140;rr(gx,gy,224,R.gims.length||F.type==='curse'?110:74,8,'rgba(10,12,24,0.72)','#a8c0e8');txt('목표',gx+10,gy+18,11,'#a8c0e8','left','800');
  let prog='';if(R.need&&F.type!=='collect'&&F.type!=='elite')prog=R.kills+' / '+R.need;if(F.type==='collect')prog='빛 조각 '+R.shards+' / 12 · 피해 +'+Math.round(R.buff*100)+'%';if(F.type==='elite')prog='정예 '+R.kills+' / 6';
  if(F.type==='thief'&&R.thief)prog='도둑 체력 '+Math.max(0,Math.round(R.thief.hp/R.thief.hpMax*100))+'%';if(F.type==='survive')prog='파도 '+(R.wave||0);if(R.boss&&!R.boss.gone)prog=(R.boss.twShield?'막 · ':'')+Math.round(R.boss.hp/R.boss.hpMax*100)+'%'+(F.f===100?' · '+(R.lampPh||1)+'단계':'');
  txtFit(TW_GOAL[F.type],gx+10,gy+38,206,11,'#ffffff','700');txt(prog,gx+10,gy+58,13,'#fff2a0','left','900');
  let yy=gy+78;for(const g of R.gims){txtFit('기믹 · '+TW_BLK[g].gim+' — '+TW_BLK[g].gimD,gx+10,yy,206,10,'#c8e0ff','700');yy+=15;}
  if(F.type==='curse'){txtFit('저주 · '+TW_BLK[F.b].cur+' — '+TW_BLK[F.b].curD,gx+10,yy,206,10,'#ffb0a0','700');}
  if(R.phase==='count'){otxt(String(Math.ceil(R.cT)),cx,260,72,'#fff2c8','#3a2008','center','900');txt(TW_GOAL[F.type],cx,296,14,'#fff2c8','center','800');}
  if(R.zones.some(z=>z.k==='lens'))otxt('그늘 기둥 안으로!',cx,170,18,'#fff2a0','#3a2008','center','900');
  if(R.zones.some(z=>z.k==='bell'))otxt('세 번째 종소리에 땅에 있어라',cx,170,16,'#d8f0ff','#102030','center','900');}
/* 월드 위: 빛 조각 · 심지 · 기둥 · 웅덩이 · 조명 · 예고 */
{const _dd=drawDrops;drawDrops=function(cam){_dd(cam);if(!M||!M.tw||!twRun)return;const R=twRun,t=S.time;
  const X=x=>Math.round(x-cam.x),Y=y=>Math.round(y-cam.y);
  if(R.ink)for(const z of R.ink){g.fillStyle='rgba(20,14,40,0.75)';g.fillRect(X(z.x),Y(z.y-3),z.w,4);g.fillStyle='rgba(90,70,160,0.5)';g.fillRect(X(z.x+3),Y(z.y-4),z.w-6,1);}
  if(twGimOn(3))for(const c of [12,24,36]){const x=X(c*TS+8);if(R.lava===1){g.fillStyle=`rgba(255,120,40,${0.25+0.2*Math.sin(t*20)})`;g.fillRect(x-8,Y(15*TS),16,4*TS);}
    if(R.lava===2){g.fillStyle='rgba(255,140,40,0.85)';g.fillRect(x-7,Y(8*TS),14,11*TS);g.fillStyle='rgba(255,240,180,0.9)';g.fillRect(x-3,Y(8*TS),6,11*TS);}
    g.fillStyle='#3a1a08';g.fillRect(x-8,Y(19*TS)-2,16,3);}
  if(R.spot){const s=R.spot;g.save();g.globalAlpha=0.22;g.fillStyle='#fff4c8';g.beginPath();g.moveTo(X(s.x)-6,0);g.lineTo(X(s.x)+6,0);g.lineTo(X(s.x)+s.r,Y(s.y));g.lineTo(X(s.x)-s.r,Y(s.y));g.fill();g.restore();}
  if(R.shard){const s=R.shard,b=Math.sin(t*4)*2;g.globalAlpha=s.t<s.wait?0.25+0.3*s.t/s.wait:1;g.fillStyle='rgba(255,240,160,0.35)';g.beginPath();g.arc(X(s.x),Y(s.y+b),8,0,6.283);g.fill();g.fillStyle='#fff2a0';g.fillRect(X(s.x)-2,Y(s.y+b)-4,4,8);g.fillRect(X(s.x)-4,Y(s.y+b)-1,8,2);g.fillStyle='#ffffff';g.fillRect(X(s.x)-1,Y(s.y+b)-2,2,2);g.globalAlpha=1;}
  if(R.wick){const s=R.wick;g.fillStyle='#ffb040';g.fillRect(X(s.x)-1,Y(s.y)-6,2,6);g.fillStyle=`rgba(255,220,120,${0.6+0.3*Math.sin(t*10)})`;g.fillRect(X(s.x)-2,Y(s.y)-10,4,4);}
  if(R.wicks)for(const w of R.wicks){const x=X(w.c*TS+8),y=Y(18*TS+14);g.fillStyle='#5a3a1a';g.fillRect(x-4,y-4,8,4);g.fillStyle='#e8d8b0';g.fillRect(x-1,y-10,2,6);if(w.lit){g.fillStyle=`rgba(255,200,90,${0.7+0.3*Math.sin(t*12+w.c)})`;g.fillRect(x-2,y-15,4,5);g.fillStyle='#fff4c8';g.fillRect(x-1,y-14,2,3);}}
  for(const e of enemies){if(e.gone)continue;if(e.twMark){g.fillStyle='#e84a2a';g.fillRect(X(e.x+e.w/2)-4,Y(e.y)-12,8,8);g.fillStyle='#fff2c8';g.fillRect(X(e.x+e.w/2)-2,Y(e.y)-10,4,4);}
    if(e.twShield){g.save();g.globalAlpha=0.35+0.15*Math.sin(t*6);g.strokeStyle='#ffe08a';g.lineWidth=2;g.strokeRect(X(e.x)-4,Y(e.y)-4,e.w+8,e.h+8);g.restore();}
    if(e.twDecoy){/* 분신은 그림자가 반대쪽 */g.fillStyle='rgba(0,0,0,0.3)';g.fillRect(X(e.x+e.w)-2,Y(e.y+e.h),10,2);}
    if(e.twStopT>S.time){g.strokeStyle='rgba(255,240,200,0.8)';g.strokeRect(X(e.x)-2,Y(e.y)-2,e.w+4,e.h+4);}}
  const B=R.boss;if(B&&!B.gone&&B.twStamp){B.twStamp.pts.forEach(([c,r],i)=>{const on=i<B.twStamp.n;g.fillStyle=on?'#6a5a3a':i===B.twStamp.n?`rgba(232,74,42,${0.7+0.3*Math.sin(t*8)})`:'#a84a2a';g.fillRect(X(c*TS+2),Y(r*TS+2),12,12);g.fillStyle='#fff2c8';g.font='bold 8px '+F;g.fillText(String(i+1),X(c*TS+6),Y(r*TS+11));});}
  for(const z of R.zones){const p=1-z.t/z.T;
    if(z.k==='lens'){g.fillStyle=`rgba(255,240,170,${0.12+0.25*p})`;g.fillRect(0,0,W,H);for(const c of z.safe){g.fillStyle='rgba(20,20,40,0.55)';g.fillRect(X(c*TS)-8,0,TS*2,H);}}
    if(z.k==='erase'&&!z.on){g.fillStyle=`rgba(255,120,100,${0.3+0.3*Math.sin(t*16)})`;g.fillRect(X(z.pl[0]*TS),Y(z.pl[2]*TS),(z.pl[1]-z.pl[0]+1)*TS,4);}
    if(z.k==='hammer'){g.fillStyle=`rgba(255,90,60,${0.2+0.4*p})`;g.fillRect(X(z.x-z.r),Y(19*TS)-6,z.r*2,6);if(z.t<0.25){g.fillStyle='rgba(255,220,160,0.8)';g.fillRect(X(z.x-z.r),Y(19*TS)-40,z.r*2,40);}}
    if(z.k==='stop'){g.save();g.globalAlpha=z.t<2?0.45:0.2+0.1*Math.sin(t*12);g.fillStyle='#fff2c8';g.beginPath();g.ellipse(X(z.x),Y(z.y),z.r,10,0,0,6.283);g.fill();g.restore();}
    if(z.k==='pool'){g.fillStyle='rgba(20,60,90,0.5)';g.fillRect(X(z.x-z.r),Y(19*TS)-3,z.r*2,3);}}
  for(const f of R.fx){if(f.k==='wind'){g.fillStyle=`rgba(220,240,255,${f.t/f.T*0.6})`;g.fillRect(X(f.x),Y(f.y),f.d*14,1);}}};}
/* 시야: 등잔 그늘(B1 저주) · 일식(B7) */
{const _dl=drawLight;drawLight=function(cam){_dl(cam);if(!M||!M.tw||!twRun||twRun.phase==='done')return;const R=twRun,dark=twCurOn(0)?0.82:R.dark?0.93:0;if(!dark)return;
  const px=P.x+P.w/2-cam.x,py=P.y+P.h/2-cam.y,r=twCurOn(0)?78:52;const gr=g.createRadialGradient(px,py,r*0.4,px,py,r);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,`rgba(4,4,10,${dark})`);g.fillStyle=gr;g.fillRect(0,0,W,H);};}

/* ---------- 주간 「불빛 시험」: 깬 층 중 3층 · 제한 −20% · 기믹 둘 ---------- */
function twTrial(){const st=twSt(),k=twWeek();if(st.wk.k!==k){st.wk={k,f:[],s:[],got:0};}
  if(st.wk.f.length<3){const pool=[];for(let f=1;f<=100;f++)if(twCleared(f))pool.push(f);if(pool.length>=3){let s=0;for(const ch of k)s=(s*31+ch.charCodeAt(0))%100003;const pick=[];
      while(pick.length<3){s=(s*9301+49297)%233280;const f=pool[s%pool.length];if(!pick.includes(f))pick.push(f);}st.wk.f=pick.sort((a,b)=>a-b);st.wk.s=[0,0,0];}}return st.wk;}
function twTrialClaim(){const wk=twTrial(),s=wk.s.reduce((a,b)=>a+(b||0),0),tier=s>=9?3:s>=6?2:s>=3?1:0,got=[];const W=[0,20,40,70];
  if(tier>(wk.got||0)){const add=W[tier]-W[wk.got||0];twGive('wick',add);got.push('불빛 시험 별 '+s+' · '+twNm('wick',add));wk.got=tier;}return got;}

/* ---------- 넬: 구간 고르기 창 ---------- */
{const _nt=npcTalk;npcTalk=function(id){if(id!==TW_KEEP)return _nt(id);const st=twSt();
  const first=!st.runs?['할아버지는 계단을 이백열네 칸까지만 세셨어요. 그런데 첫 등대 불빛이 하늘에 닿는 밤이면, 그 위로 빛이 계단처럼 쌓여 보여요. 백 층.','층마다 할아버지 등대 일지가 한 쪽씩 걸려 있어요. 누가 누구에게 등잔을 건넸는지 적은 밤들이요. 몹은 그 밤의 그림자예요 — 진짜 사람이 아니에요.','꼭대기에 식은 등잔이 하나 있어요. 해는 아니에요. 배가 길을 찾는 불일 뿐이죠. 다 올라가면… 켜 주세요.']
    :['오늘도 오를 거예요? 기름은 '+twOil()+'병 남았어요. 첫 등반은 기름 없이 얼마든지요.'];
  talk(TW_KEEP,NPCNAME[TW_KEEP],first,[{label:'계단 고르기',fn:()=>{S.win='tower';}},{label:'심지 교환대',fn:()=>{S.win='twshop';S.twTab=S.twTab||0;}},{label:'하멜의 일지',fn:()=>{S.win='twbook';}},{label:'그만두기',fn:()=>{}}]);};}
const TW_W={x:40,y:30,w:880,h:480};
function twWinTower(){const {x,y,w,h}=TW_W,st=twSt();panel(x,y,w,h,'백 층 등대 · 계단 고르기');
  const oil=twOil();txt('등잔 기름 '+'●'.repeat(Math.min(9,oil))+'○'.repeat(Math.max(0,3-oil))+' ('+oil+'/9) · 심지 '+st.wick.toLocaleString()+' · 일지 '+twPageN()+'/100 · ★ '+twStars()+'/300',x+16,y+50,13,'#3a2a10','left','800');
  for(let b=0;b<10;b++){const cx=x+14+(b%2)*432,cy=y+62+Math.floor(b/2)*74,B=TW_BLK[b],open=twBlkOpen(b),done=twBlkDone(b),lv0=twLv(b*10+1),lv1=Math.min(250,twLv(b*10+10)+2);
    rr(cx,cy,424,68,7,open?'#fff8ea':'#e6ded0',open?'#c8a860':'#b8ac98');txt('B'+(b+1)+' · '+(b*10+1)+'–'+(b*10+10)+'층 · '+B.n,cx+10,cy+18,13,open?'#3a2a10':'#8a7a6a','left','900');
    txt('Lv '+lv0+'–'+lv1+' · ★ '+twBlkStars(b)+'/30 · 최단 '+(st.blk[b]?twMMSS(st.blk[b]/1000):'—')+' · 깬 층 '+[...Array(10)].filter((_,i)=>twCleared(b*10+i+1)).length+'/10',cx+10,cy+36,11,'#6a5a40','left','700');
    if(!open){txt('잠김 · '+(b*10)+'층 구간 보스를 먼저',cx+10,cy+56,11,'#a8432a','left','700');continue;}
    if(!done){const f=twFirstOpen(b);btn(cx+10,cy+42,150,22,f===b*10+1?'1층부터 오르기':f+'층부터 (빠른 통과)',()=>twStart(b,'first',f));if(f!==b*10+1)btn(cx+166,cy+42,110,22,(b*10+1)+'층부터',()=>twStart(b,'first',b*10+1));}
    else{btn(cx+10,cy+42,150,22,'다시 오르기 (기름 1)',()=>twStart(b,'repeat'),false,oil<1||!twCleared(10));btn(cx+166,cy+42,100,22,'연습 (보상 없음)',()=>twStart(b,'practice'));}}
  const by=y+h-34;btn(x+14,by,110,26,'심지 교환대',()=>{S.win='twshop';S.twTab=S.twTab||0;});btn(x+130,by,110,26,'하멜의 일지',()=>{S.win='twbook';});btn(x+246,by,80,26,'기록',()=>{S.win='twrec';});
  const wk=twTrial();if(wk.f.length===3){txt('주간 불빛 시험',x+340,by+10,11,'#3a2a10','left','800');wk.f.forEach((f,i)=>btn(x+340+i*92,by+12,88,20,f+'층 '+'★'.repeat(wk.s[i]||0)+'☆'.repeat(3-(wk.s[i]||0)),()=>twTrialStart(f)));}
  else txt('주간 불빛 시험: 층을 3개 이상 깨면 열린다',x+340,by+18,11,'#8a7a62','left','700');
  btn(x+w-150,by,136,26,twCleared(100)?'연속 등반 1→100':'연속 등반 (100층 뒤)',()=>twStart(0,'all',1),false,!twCleared(100));
  txt(TW_HOOK.keeper+': "계단은 이백열네 칸인데, 빛은 그 위로도 쌓였어요. 하나씩 세어 올라가 봐요." · 첫 등반은 기름 없이 무제한',x+16,y+h-44,11,'#7a6a50','left','600');}
/* 결과 창 */
function twWinRes(){const R=twRun;if(!R||!R.res){S.win=null;return;}const r=R.res,x=230,y=50,w=500,h=440,F=R.F;
  panel(x,y,w,h,r.ok?F.f+'층 · '+TW_TNAME[F.type]+(F.boss?' · '+F.boss[0]:'')+' 클리어':F.f+'층 · 실패');
  let ly=y+60;const L=(t,c,s,b)=>{txtFit(t,x+20,ly,w-40,s||12,c||'#3a2a10',b||'700');ly+=(s||12)+8;};
  if(r.ok){otxt('★'.repeat(r.star)+'☆'.repeat(3-r.star),x+w/2,ly+18,34,'#ffd23a','#6a3a08','center','900');ly+=40;
    L((F.type==='survive'?'버틴 시간 '+twMMSS(r.t)+' · 피격 '+r.hits:F.type==='rush'?'남은 시간 '+twMMSS(r.remain):'걸린 시간 '+twMMSS(r.t)+' / 제한 '+twMMSS(r.limit))+(r.rest?' · 쉼(★2 상한·기록 제외)':'')+(r.newBest&&!r.rest&&R.mode!=='trial'?' · 새 기록!':''),'#3a2a10',13,'800');
    if(F.type!=='survive'&&F.type!=='rush')L('★3 기준 '+twMMSS(r.limit*0.6)+' · ★2 기준 '+twMMSS(r.limit*0.85)+(twSt().bt[F.f-1]?' · 이 층 최단 '+twMMSS(twSt().bt[F.f-1]/1000):''),'#6a5a40',11);
    if(r.end&&r.blkT)L('B'+(Math.floor((F.f-1)/10)+1)+' 구간 합계 '+twMMSS(r.blkT)+(r.blkBest?' (구간 최단!)':''),'#3a6a8a',12,'800');
    if(r.end&&r.allT)L('연속 등반 1→100 · '+twMMSS(r.allT)+(r.allBest?' (최고 기록!)':''),'#3a6a8a',12,'800');
    if(r.first&&twHasPage(F.f)){rr(x+16,ly-4,w-32,40,6,'#fff4d8','#d8b870');txtFit('하멜의 등대 일지 제'+F.f+'쪽 — "'+TW_PAGE[F.f-1]+'"',x+24,ly+12,w-48,11,'#5a3a10','700');txtFit(r.first?'(층의 풍경이 된 밤)':'',x+24,ly+28,w-48,10,'#8a6a3a','600');ly+=46;}
    if(r.got.length){L(r.first?'첫 클리어 보상':r.repeat?'반복 등반 보상':'보상','#a86a10',12,'900');const cols=2,cw=(w-40)/cols;r.got.slice(0,16).forEach((t,i)=>{txtFit('• '+t,x+20+(i%cols)*cw,ly+Math.floor(i/cols)*17,cw-8,11,'#3a2a10','600');});ly+=Math.ceil(Math.min(16,r.got.length)/cols)*17+4;
      txt('가방이 가득 찬 물건은 편지함으로 갑니다',x+20,ly+4,10,'#8a7a62','left','600');}
    else if(R.mode==='practice')L('연습 등반 · 보상 없음 (기록·별은 남는다)','#8a7a62',11);
    const by=y+h-44;if(!r.end&&R.f<R.fEnd)btn(x+20,by,170,30,'다음 층 ('+(R.f+1)+'층) · 계단참 5초',()=>twNext());
    else if(r.end&&R.mode==='first'&&F.f<100&&twBlkOpen(Math.floor(F.f/10))&&F.f%10===0)btn(x+20,by,170,30,'다음 구간 오르기',()=>{const b=Math.floor(F.f/10);twStart(b,twBlkDone(b)?'practice':'first',twFirstOpen(b));});
    btn(x+200,by,130,30,'계단참으로',()=>{S.win=null;goMap(TW_LOBBY);});if(R.mode!=='all')btn(x+340,by,140,30,'이 층 다시 (연습)',()=>{const f=F.f;twStart(Math.floor((f-1)/10),R.mode==='trial'?'trial':'practice',f);if(twRun)twRun.fEnd=f;});}
  else{otxt(r.why,x+w/2,ly+20,26,'#ff8a7a','#3a0a08','center','900');ly+=44;L(F.f+'층 · '+TW_TNAME[F.type]+' · '+twMMSS(r.t)+' 지남 (제한 '+twMMSS(r.limit)+')','#3a2a10',13,'800');
    L('그 층 직전까지 받은 보상과 기록은 남았다. 첫 등반은 기름 없이 다시 오를 수 있다.','#6a5a40',11);if(!twCleared(F.f))L('막힌 층부터 바로: 「다시 도전」은 빠른 통과로 '+twFirstOpen(Math.floor((F.f-1)/10))+'층부터 시작한다.','#6a5a40',11);
    L('도움말: '+(F.type==='thief'?'도둑은 순간이동한다 — 끌어당기기·넓은 기술이 좋다':F.boss?'보스 예고(붉은 바닥·그늘 기둥·종소리)를 보고 피하자. 막이 있으면 표식부터':F.type==='rush'?'처치마다 시간이 붙는다 — 몰려 있는 곳에 넓은 기술':'★1은 제한 시간 안에만 끝내면 된다. 장비 강화·탑 주문서가 도움이 된다'),'#3a6a8a',11);
    const by=y+h-44;btn(x+20,by,170,30,'다시 도전',()=>twRetry());btn(x+200,by,130,30,'계단참으로',()=>{S.win=null;goMap(TW_LOBBY);});}}
/* 하멜의 일지 */
function twWinBook(){const {x,y,w,h}=TW_W;panel(x,y,w,h,'하멜의 등대 일지 · '+twPageN()+'/100쪽 (1탄·2탄 공유)');const c=S.twBook||0,a=twAcct();
  for(let i=0;i<10;i++){const done=twChapDone(i);btn(x+14+i*85,y+40,80,24,(i+1)+'장'+(done?' ✓':''),()=>{S.twBook=i;},c===i);}
  txt((c+1)+'장 완성 보너스: '+TW_CHAP[c][0]+(twChapDone(c)?' (적용 중 · 두 게임 모두)':' (10쪽을 모으면)'),x+16,y+86,12,twChapDone(c)?'#3a6a2a':'#8a6a3a','left','800');
  for(let k=0;k<10;k++){const f=c*10+k+1,has=a.pages[f-1]==='1',cy=y+100+k*34;rr(x+14,cy,w-28,30,5,has?'#fff8ea':'#ece4d4',has?'#d8b870':'#c8bca8');
    txt('제'+f+'쪽',x+24,cy+19,12,'#5a3a10','left','900');txtFit(has?TW_PAGE[f-1]:'— '+f+'층을 처음 깨면 이 쪽을 읽을 수 있다',x+84,cy+19,w-200,12,has?'#3a2a10':'#a89a80',has?'600':'500');
    if(has&&a.from[f])txt(a.from[f]==='sun2'?'「건넨 해」에서':'「빌린 태양」에서',x+w-28,cy+19,10,'#8a7a62','right','600');}}
/* 기록 */
function twWinRec(){const {x,y,w,h}=TW_W,st=twSt();panel(x,y,w,h,'백 층 등대 · 기록 ('+(twGame()==='sun2'?'건넨 해':'빌린 태양')+')');
  txt('깬 층 '+twClearN()+'/100 · ★ '+twStars()+'/300 · 연속 등반 최단 '+(st.all.best?twMMSS(st.all.best/1000):'—')+' · 등반 '+(st.runs||0)+'회',x+16,y+50,13,'#3a2a10','left','800');
  for(let f=1;f<=100;f++){const i=f-1,cx=x+16+(i%10)*85,cy=y+62+Math.floor(i/10)*38,s=st.st[i]||0,ok=twCleared(f);rr(cx,cy,81,34,4,ok?'#fff8ea':'#ece4d4',ok?'#d8b870':'#c8bca8');
    txt(f+'층',cx+5,cy+13,10,'#5a3a10','left','900');txt('★'.repeat(s)+'☆'.repeat(3-s),cx+78,cy+13,10,s?'#d89a10':'#b8ac98','right','700');txt(st.bt[i]?twMMSS(st.bt[i]/1000):'—',cx+5,cy+28,10,'#6a5a40','left','700');
    txt(TW_TNAME[TW_TYPES[i%10]].slice(0,4),cx+78,cy+28,9,'#8a7a62','right','600');}}

/* ---------- 심지 교환대 (주간 키 = 월요일 · 월간 키 = YYYY-MM) ---------- */
const TW_SHOP=[
 ['새김',[['bond',25,'w',10,0],['glow',10,'w',20,0],['tw_shardbox',15,'w',10,0],['tw_whet',20,'w',15,20],['tw_glow',40,'w',5,20],['tw_cut',60,'w',3,40],['tw_bond',150,'m',4,60],['tw_mark',500,'m',1,70],['tw_move',300,'m',2,50],['tw_sure',1200,'m',1,100]]],
 ['주문서',[['sc_tw_pack',80,'w',3,20],['sc_redo',100,'w',2,20],['sc_tw_blank',120,'w',2,50],['sc_tw_erase',150,'w',1,50],['sc_tw_slot',600,'m',1,80]]],
 ['장비',[]],
 ['기타',[['oil',30,'w',3,0]]]];
function twShopRows(tab){if(tab===2)return typeof TW_HOOK.shopGear==='function'?TW_HOOK.shopGear():[];return TW_SHOP[tab][1];}
function twShopUsed(id,per){const sh=twSt().shop,k=per==='w'?twWeek():per==='o'?'once':twMonth(),B=per==='w'?sh.w:per==='o'?(sh.o||(sh.o={k:'once',b:{}})):sh.m;if(B.k!==k){B.k=k;B.b={};}return B.b;}
function twBuy(row){const [id,price,per,lim,unlock]=row,st=twSt(),used=twShopUsed(id,per);if(unlock&&!twCleared(unlock)){toast(unlock+'층을 깨면 열린다');return;}
  if((used[id]||0)>=lim){toast('이번 '+(per==='w'?'주':per==='m'?'달':'')+' 한도를 다 샀다');return;}if(st.wick<price){toast('등잔 심지가 모자라다 ('+price+')');return;}
  st.wick-=price;used[id]=(used[id]||0)+1;twGive(id,1,'심지 교환대');toast(twNm(id,1)+' · 심지 −'+price,1.8);save();}
function twWinShop(){const {x,y,w,h}=TW_W,st=twSt(),tab=S.twTab||0;panel(x,y,w,h,'심지 교환대 · 등잔 심지 '+st.wick.toLocaleString());
  TW_SHOP.forEach(([nm],i)=>btn(x+14+i*96,y+40,90,24,nm,()=>{S.twTab=i;},tab===i));
  const rows=twShopRows(tab);if(!rows.length)txt(tab===2?'받은 전설 부위를 다시 살 수 있다 (부위마다 한 번 · 700 심지) — 아직 받은 부위가 없다':'',x+20,y+90,12,'#8a7a62','left','600');
  rows.forEach((row,i)=>{const [id,price,per,lim,unlock]=row,cx=x+14+(i%2)*432,cy=y+74+Math.floor(i/2)*58,used=twShopUsed(id,per)[id]||0,lock=unlock&&!twCleared(unlock),sold=used>=lim;
    rr(cx,cy,424,52,6,lock?'#ece4d4':'#fff8ea',lock?'#c8bca8':'#c8a860');if(id!=='oil')drawIcon(id,cx+8,cy+10,2);else{u.fillStyle='#c88a2a';u.fillRect(cx+14,cy+14,20,24);u.fillStyle='#ffe08a';u.fillRect(cx+18,cy+10,12,6);}
    txtFit(twNm(id,1),cx+50,cy+20,230,12,'#3a2a10','800');txtFit(id==='oil'?'반복 등반 입장권 · 하루 3 · 최대 9':(ITEMS[id]&&ITEMS[id].desc)||'',cx+50,cy+38,230,10,'#7a6a50','600');
    txt(price.toLocaleString()+' 심지',cx+300,cy+20,12,'#a86a10','left','900');txt(lock?'잠김 · '+unlock+'층':(per==='w'?'주 ':per==='m'?'월 ':'')+used+'/'+lim,cx+300,cy+38,10,lock?'#a8432a':'#6a5a40','left','700');
    btn(cx+366,cy+14,50,24,sold?'매진':'교환',()=>twBuy(row),false,lock||sold||st.wick<price);});
  txt('주간 한도는 월요일 0시, 월간 한도는 매달 1일에 새로 찬다 · 탑 장비·강화석은 팔 수 없다',x+16,y+h-16,10,'#8a7a62','left','600');}
{const _dw=drawWin;drawWin=function(){_dw();if(S.win==='tower')twWinTower();else if(S.win==='twres')twWinRes();else if(S.win==='twshop')twWinShop();else if(S.win==='twbook')twWinBook();else if(S.win==='twrec')twWinRec();if(S.twPick)twWinPick();};}

/* ---------- 탑 아이템 쓰기 ---------- */
function twUseItem(id){const it=ITEMS[id];if(!it)return;
  if(it.twEn){toast('빛 새김 창 오른쪽 「탑 강화석」에서 켜서 쓴다 (상점 주인 → 빛 새기기)',2.6);return;}
  if(it.twBox){if(!twTake(id))return;twGive(it.twBox[0],it.twBox[1]);toast(twNm(it.twBox[0],it.twBox[1]),1.6);save();return;}
  if(it.twPack){if(!twTake(id))return;const pick=p=>{const L=TW_SC_IDS.filter(s=>ITEMS[s].scroll.p===p);return L[Math.floor(Math.random()*L.length)];};
    const got=[pick(60),pick(60),pick(30)];if(Math.random()<0.25)got.push(['sc_tw_blank','sc_tw_erase','sc_redo'][Math.floor(Math.random()*3)]);for(const g of got)twGive(g,1);toast('꾸러미: '+got.map(g=>ITEMS[g].name).join(' · '),3);save();return;}
  if(it.twPick){if(S.win!=='inv'){toast('인벤토리 「소비」 탭에서 클릭해 쓰자');return;}S.twPick={id,step:0};}}
function twTake(id){if(!(S.inv.use[id]>0)){toast(ITEMS[id].name+'이(가) 없다');return false;}S.inv.use[id]--;if(S.inv.use[id]<=0)delete S.inv.use[id];return true;}
const twObj=x=>typeof x==='string'?{id:x,en:0,fc:0}:Object.assign({},x);
const twRare=x=>{const it=ITEMS[iid(x)];return !!(it&&(it.legend||it.mythic));};
function twPickOk(kind,x){const it=ITEMS[iid(x)];if(!it||it.type!=='equip')return '장비가 아니다';
  if(kind==='mark'){if(!twRare(x))return '전설·신화만';if(ien(x)<20)return '+20부터';const sl=ien(x)>=25?25:20;if((x.sl||0)>=sl)return '이미 +'+x.sl+' 안전선';return '';}
  if(kind==='blank')return x.scBlank?'이미 백지':'';if(kind==='erase')return scOk(x)>0?'':'성공한 주문서가 없다';
  if(kind==='slot'){if(!twRare(x))return '전설·신화만';return (x.xs||0)>=3?'덧칸 +3 다 씀':'';}
  if(kind==='move')return ien(x)>=13?'':'+13부터';return '';}
function twPickDo(kind,t){const x0=enGet(t);const why=twPickOk(kind,x0);if(why){toast(why);return;}const id=S.twPick.id;
  if(kind==='move'){S.twPick={id,step:1,src:t};return;}
  if(!twTake(id))return;const x=twObj(x0);
  if(kind==='mark'){x.sl=ien(x)>=25?25:20;toast('안전선 +'+x.sl+' · 이 장비는 +'+x.sl+' 아래로 떨어지지 않는다',2.6);}
  if(kind==='blank'){x.scBlank=1;toast('백지 · 다음 주문서는 실패해도 칸을 쓰지 않는다',2.4);}
  if(kind==='erase'){if(Math.random()<0.5){const L=x.scL||[];let k,v;if(L.length){[k,v]=L.shift();x.scL=L;}else{k=Object.keys(x.sc||{}).sort((a,b)=>(x.sc[b]||0)-(x.sc[a]||0))[0];const def=SC_STATS.find(s=>s[0]===k);v=def?def[2]((ITEMS[x.id]||{}).reqLv||1)[1]:x.sc[k];}
      x.sc=Object.assign({},x.sc);x.sc[k]=Math.round(Math.max(0,(x.sc[k]||0)-v)*100)/100;if(!x.sc[k])delete x.sc[k];x.scOk=Math.max(0,(x.scOk||0)-1);x.scN=(x.scN||0)-1;toast('지움 성공 · '+((SC_STATS.find(s=>s[0]===k)||[0,k])[1])+' −'+v+' · 칸 1개 되찾음',2.6);}
    else toast('지움 주문서가 먹히지 않았다 (효과는 그대로)',2.2);}
  if(kind==='slot'){if(Math.random()<0.6){x.xs=(x.xs||0)+1;x.scN=(x.scN||0)-1;toast('덧칸 성공 · 주문서 칸 +1 ('+x.xs+'/3)',2.4);}else toast('덧칸 주문서가 사라졌다',2);}
  twSetGear(t,x);S.twPick=null;save();}
function twSetGear(t,x){if(t.bag!=null)S.inv.equip[t.bag]=x;else{C[t.who].eq[t.slot]=x;calc(C[t.who]);}}
function twMoveDo(src,dst){const a=enGet(src),b=enGet(dst);if(!a||!b)return;if(!twTake(S.twPick.id))return;const n=Math.max(10,ien(a)-3),A2=twObj(a),B2=twObj(b);B2.en=Math.max(ien(b),Math.min(n,enCap(b)));B2.fc=0;A2.en=0;A2.fc=0;
  twSetGear(src,A2);twSetGear(dst,B2);toast('빛을 옮겼다 · '+ITEMS[B2.id].name+' +'+B2.en,2.6);S.twPick=null;save();}
function twWinPick(){const pk=S.twPick;if(!pk)return;if(S.win!=='inv'||!(S.inv.use[pk.id]>0)){S.twPick=null;return;}const it=ITEMS[pk.id],kind=it.twPick,ch=A();
  let list=EQ_SLOTS.filter(([sl])=>ch.eq[sl]).map(([sl,sn])=>({t:{who:ch.id,slot:sl},sn}));
  if(kind==='move'&&pk.step===1){const src=enGet(pk.src),slot=ITEMS[iid(src)].slot;list=S.inv.equip.map((x,i)=>({t:{bag:i},sn:'가방',x})).filter(o=>ITEMS[iid(o.x)]&&ITEMS[iid(o.x)].slot===slot&&twRare(o.x)&&iid(o.x)!==iid(src));}
  const x=150,y=70,w=400,h=96+Math.max(1,list.length)*52;panel(x,y,w,h,it.name+(kind==='move'?(pk.step?' · 받을 장비(가방)':' · 옮길 장비(착용)'):' · 장비 고르기'));btn(x+w-32,y+3,28,26,'×',()=>{S.twPick=null;});
  txtFit(it.desc,x+14,y+48,w-28,10,'#5a4a30','600');if(!list.length)txt(kind==='move'?'같은 부위의 전설·신화 장비가 가방에 없다':'착용한 장비가 없다',x+20,y+90,12,'#a89a80','left','600');
  list.forEach((o,i)=>{const e=enGet(o.t),cy=y+64+i*52,why=kind==='move'&&pk.step===1?'':twPickOk(kind,e);rr(x+12,cy,w-24,46,6,why?'#efe6d6':'#fff8ea',why?'#b8a890':'#c8b48a');drawIcon(iid(e),x+18,cy+7,2);
    txtFit(enName(e),x+56,cy+19,230,12,'#3a2a10','800');txt(o.sn+(e&&e.sl?' · 안전선 +'+e.sl:'')+(e&&e.xs?' · 덧칸 +'+e.xs:'')+(why?' · '+why:''),x+56,cy+36,10,why?'#a8432a':'#5a4a30','left','600');
    btn(x+w-86,cy+10,70,26,why?'불가':'고르기',()=>{if(kind==='move'&&pk.step===1)twMoveDo(pk.src,o.t);else twPickDo(kind,o.t);},false,!!why);});}

/* ---------- 빛 새김 확장: 등대 숫돌 · 등대 촉진제 · 덜어내기표 · 겹보증서 · 확정권 · 안전선 ---------- */
function twEnOpt(){S.enOpt=S.enOpt||{};return S.enOpt;}
function twEnUse(x){const o=twEnOpt(),n=ien(x),have=id=>(S.inv.use[id]||0)>0;
  return {whet:!!(o.twWhet&&n>=15&&have('tw_whet')),glow:!!(o.twGlow&&have('tw_glow')&&!(o.glow&&etcN('glow')>0)),cut:!!(o.twCut&&n>=11&&have('tw_cut')),bond:!!(o.twBond&&n>=15&&have('tw_bond')),sure:!!(o.twSure&&n<25&&have('tw_sure'))};}
{const _ec=enCost;enCost=function(x){const c=Object.assign({},_ec(x));if(!S||!S.inv)return c;const u2=twEnUse(x);let m=1;if(u2.whet){c.whet=0;m-=0.2;}if(u2.cut)m-=0.5;m=Math.max(0.4,m);c.coin=Math.max(100,Math.round(c.coin*m/100)*100);return c;};}
{const _ch=enChance;enChance=function(x,opt){const p=Object.assign({},_ch(x,opt));if(p.sure||!S||!S.inv)return p;const u2=twEnUse(x);
  if(u2.sure)return {s:100,k:0,d:0,sure:true};
  const add=(v)=>{v=Math.min(v,95-p.s);if(v<=0)return;p.s+=v;const t=Math.min(v,p.d);p.d-=t;p.k=Math.max(0,p.k-(v-t));};
  if(u2.whet)add(3);if(u2.glow)add(15);if(u2.bond){p.k+=p.d;p.d=0;}
  if(x&&x.sl&&ien(x)<=x.sl){p.k+=p.d;p.d=0;}return p;};}
{const _et=enhanceTry;enhanceTry=function(t){const x0=enGet(t);if(!x0)return _et(t);const c0=S.coins,u2=twEnUse(x0),n0=ien(x0),f0=ifc(x0);_et(t);if(S.coins===c0&&!enCost(x0).coin)return;if(S.coins>=c0)return;/* 새김이 안 됐다 */
  for(const k of ['whet','glow','cut','bond','sure'])if(u2[k])twTake('tw_'+k);const x=enGet(t);
  if(x&&typeof x==='object'){const n=ien(x);if(u2.bond&&n<=n0&&n0>=15){x.fc=Math.max(x.fc||0,2);toast('겹보증서 · 다음 새김 확정',2);}
    if(x0.sl&&n<x0.sl){x.en=x0.sl;}}
  if(u2.sure)twEnOpt().twSure=false;save();};}
{const _es=enSet;enSet=function(t,v){const old=enGet(t);if(old&&typeof old==='object'&&(old.sl||old.xs||old.scBlank||old.scL)){v=typeof v==='string'?{id:v,en:0,fc:0}:v;for(const k of ['sl','xs','scBlank','scL'])if(old[k]!=null&&v[k]==null)v[k]=old[k];}return _es(t,v);};}
{const _dew=drawEnhanceWin;drawEnhanceWin=function(){_dew();const has=['tw_whet','tw_glow','tw_cut','tw_bond','tw_sure'].some(id=>S.inv.use[id]>0);if(!has&&!(S.tw&&twClearN()>0))return;
  const x=666,y=36,w=270,h=262,o=twEnOpt(),T=enTargets(),t=T[S.enSel||0],e=t?enGet(t):null,n=e?ien(e):0;rr(x+3,y+4,w,h,10,'rgba(0,0,0,0.35)');rr(x,y,w,h,10,'#f6efdf','#7a5a2a');rr(x,y,w,28,10,'#5a6e9a');txt('탑 강화석 (백 층 등대)',x+12,y+19,13,'#ffffff','left','800');hit(x,y,w,h,()=>{});
  const rows=[['twWhet','tw_whet','+16~ · 숫돌 대신 · +3%p · 광닢 −20%',n>=15],['twGlow','tw_glow','+15%p (촉진제와 같이 못 씀)',true],['twCut','tw_cut','+11~ · 광닢 −50%',n>=11],['twBond','tw_bond','+16~ · 하락→유지 · 다음 확정',n>=15],['twSure','tw_sure','다음 새김 100% (+25까지)',n<25]];
  rows.forEach(([k,id,d,ok],i)=>{const cy=y+36+i*42,cnt=S.inv.use[id]||0;drawIcon(id,x+8,cy+2,2);txt(ITEMS[id].name+' ('+cnt+')',x+46,cy+14,11,'#3a2a10','left','800');txtFit(d,x+46,cy+30,140,9,'#7a6a50','600');
    btn(x+w-74,cy+6,64,24,o[k]?'사용':'안 씀',()=>{o[k]=!o[k];},!!o[k],!cnt||!ok);});
  if(e&&e.sl)txt('안전선 +'+e.sl+' · 그 아래로 안 떨어진다',x+12,y+h-12,10,'#5a3a8a','left','700');else txt('안전선 표식은 가방 「소비」에서 장비에 바른다',x+12,y+h-12,9,'#8a7a62','left','600');};}

/* ---------- 탑 주문서: 바를 수 있는 곳 · 캐릭터 합산 상한 · 백지 · 기록 ---------- */
{const _sa=scrollApply;scrollApply=function(t,sid){const it=ITEMS[sid],x0=enGet(t);if(!x0||!it)return _sa(t,sid);
  if(it.twSc){const slot=(ITEMS[iid(x0)]||{}).slot;if(!it.twSc.slots.includes(slot)){toast('이 주문서는 '+it.twSc.slots.map(s=>(EQ_SLOTS.find(e=>e[0]===s)||[0,s])[1]).join('·')+'에만 바른다',2.4);return;}
    const k=it.scroll.k,ch=t.who?C[t.who]:A();let sum=0;for(const sl in ch.eq){const g2=ch.eq[sl];if(g2&&typeof g2==='object'&&g2.sc&&g2.sc[k])sum+=g2.sc[k];}const def=SC_STATS.find(s=>s[0]===k),v=def[2](1)[it.scroll.vi];
    if(sum+v>it.twSc.cap+1e-9){toast('주문서로 올릴 수 있는 '+def[1]+' 상한('+it.twSc.cap+(def[3]||'')+')에 닿았다',2.4);return;}}
  const blank=typeof x0==='object'&&x0.scBlank,ok0=scOk(x0),n0=scN(x0),sc0=Object.assign({},(typeof x0==='object'&&x0.sc)||{});_sa(t,sid);const x=enGet(t);if(!x||typeof x!=='object'||scN(x)===n0)return;
  if(scOk(x)>ok0){const k=it.scroll.k,v=Math.round(((x.sc[k]||0)-(sc0[k]||0))*100)/100;x.scL=(x.scL||[]).concat([[k,v]]);}
  else if(blank){x.scN=Math.max(0,x.scN-1);toast('백지 덕분에 칸을 쓰지 않았다',2);}
  if(blank)delete x.scBlank;if(blank&&x0.scL&&!x.scL)x.scL=x0.scL;save();};}

/* ---------- 그림: assets/tower-items-v1.png (6×4 · tools/gen-tower-items.py) ---------- */
const TW_CELL={tw_whet:0,tw_glow:1,tw_cut:2,tw_bond:3,tw_mark:4,tw_sure:5,tw_move:6,tw_shardbox:7,sc_tw_blank:8,sc_tw_erase:9,sc_tw_slot:10,sc_tw_pack:11,
  tw_lg_hook:12,tw_lg_chain:13,tw_lg_hat:14,tw_lg_coat:15,tw_lg_boots:16,tw_lg_ring:17,tw_my_hook:18,tw_my_chain:19,tw_my_ring:20,tw_ui_wick:21,tw_ui_page:22,tw_ui_oil:23,
  g2_tw_weapon:12,g2_tw_hat:14,g2_tw_coat:15,g2_tw_boots:16,g2_tw_ring:17,g2_tw_my_glove:18};
{const im=new Image(),cache={},fb={};im.onload=()=>{for(const k in cache)delete cache[k];};im.onerror=()=>{if(typeof GameArt!=='undefined'&&GameArt.errors)GameArt.errors.push('tower-items-v1.png');};im.src='./assets/tower-items-v1.png';
  if(typeof GameArt!=='undefined'&&GameArt.itemIcons){const G=GameArt.itemIcons,sh=G.files.length;G.files.push('tower-items-v1.png');for(const id in TW_CELL)if(ITEMS[id]&&ITEMS[id].type==='use'&&ITEMS[id].icon!=='scroll')G.entries[id]={sheet:sh,cell:200+TW_CELL[id]};}
  const SCC={speed:'#5ad08a',guard:'#6aa0e8',boss:'#e85a4a',critd:'#f0b040',time:'#b07ae8'};
  const _ic=icon;icon=function(id){const key=typeof iid==='function'?iid(id):id,n=TW_CELL[key];
    const sm=/^sc_tw_(speed|guard|boss|critd|time)_(\d+)$/.exec(key);if(sm){/* 탑 주문서: 빈 주문서 칸 + 능력 색 띠 + 확률 점 */
      if(cache[key])return cache[key];const c=mkC(64,64),x=c.getContext('2d'),col=SCC[sm[1]],p=+sm[2];
      if(im.naturalWidth){const sw=im.naturalWidth/6,sh=im.naturalHeight/4;x.drawImage(im,8%6*sw,Math.floor(8/6)*sh,sw,sh,0,0,64,64);}else{x.fillStyle='#e8e4d8';x.fillRect(12,10,40,44);}
      x.globalAlpha=0.85;x.fillStyle=col;x.fillRect(16,26,32,10);x.globalAlpha=1;x.fillStyle='#2a1a08';const dots=p>=100?1:p>=60?2:3;for(let i=0;i<dots;i++)x.fillRect(22+i*8,42,5,5);
      if(!im.naturalWidth)return c;return cache[key]=c;}
    if(n==null)return _ic(id);
    if(!im.naturalWidth){if(ITEMS[key]&&ITEMS[key].icon!=='tw')return _ic(id);if(fb[key])return fb[key];const c=mkC(16,16),x=c.getContext('2d'),col=(ITEMS[key]||{}).color||TW_COL.wick;x.fillStyle=col[2];x.fillRect(3,3,10,10);x.fillStyle=col[1];x.fillRect(4,4,8,8);x.fillStyle=col[0];x.fillRect(6,5,3,3);return fb[key]=c;}
    if(cache[key])return cache[key];const c=mkC(64,64),x=c.getContext('2d'),sw=im.naturalWidth/6,sh=im.naturalHeight/4;x.imageSmoothingEnabled=true;x.drawImage(im,n%6*sw,Math.floor(n/6)*sh,sw,sh,0,0,64,64);return cache[key]=c;};}

/* 백 층 등대 전용 풍경. 지형 테마와 전투용 조명은 유지한다. */
(()=>{
 const fallback=drawBG;
 const sheets=[new Image(),new Image()];
 const paths=['./assets/beacon-lower.webp','./assets/beacon-upper.webp'];
 GameArt.ready=Promise.all([GameArt.ready,...sheets.map((im,i)=>new Promise(resolve=>{
   im.onload=()=>resolve();
   im.onerror=()=>{GameArt.errors.push(paths[i]);resolve()};
   im.src=paths[i];
 }))]);
 // Each sheet has two columns. Trim the seams and leave room for camera motion.
 const rows=[[3,384,747,1142],[3,385,766,1142]];
 drawBG=function(cam){
   if(!M.tw && M.id!==TW_LOBBY)return fallback(cam);
   const scene=M.id===TW_LOBBY?0:M.twB===9&&twRun?.f===100?11:M.twB+1;
   const sheet=Math.floor(scene/6),im=sheets[sheet];
   if(!im.naturalWidth)return fallback(cam);
   const row=Math.floor(scene%6/2),top=rows[sheet][row];
   const height=Math.min(360,rows[sheet][row+1]-top-13),width=Math.round(height*W/H);
   const progress=(pos,span)=>Math.max(0,Math.min(1,pos/Math.max(1,span)));
   const x=scene%2*687+5+Math.round((677-width)*progress(cam.x,M.cols*TS-W));
   const y=top+Math.round(5*progress(cam.y,M.rows*TS-H));
   g.save();
   g.imageSmoothingEnabled=true;
   g.drawImage(im,x,y,width,height,0,0,W,H);
   g.fillStyle=scene===0?'rgba(9,12,27,.14)':'rgba(9,12,27,.31)';
   g.fillRect(0,0,W,H);
   g.restore();
 };
})();
