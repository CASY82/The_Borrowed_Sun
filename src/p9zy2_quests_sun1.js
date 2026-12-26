/* 1탄 의뢰 게시판 퀘스트 — 루센 마을의 「의뢰 게시판 서기」. 유형 엔진은 p9zy_quest_types. */
LOOK.qclerk=LOOK.lscribe||LOOK.scribe;NPCNAME.qclerk='의뢰 게시판 서기';
if(MAPS.town&&!MAPS.town.npcs.some(n=>n.id==='qclerk'))MAPS.town.npcs.push({id:'qclerk',c:30,r:17});
const QT1_MOB=m=>qtMobsOf(m)[0];
const QT1=[
  /* 호위 */
  {id:'qt_esc1',name:'물안개 늪을 건너는 약초꾼',lv:30,need:{type:'escort',map:'hb30_2',who:'mia',from:0,to:11},
    start:['갈대 늪지 물안개 늪 건너편에 약초꾼 미아가 기다려요. 늪 끝까지 데려다줘요. 늪 들개가 사람 냄새를 잘 맡아요.','가까이 붙어 걸으면 따라와요. 멀어지면 그 자리에서 기다리고요.'],prog:'미아를 늪 끝 노란 깃발까지.',done:['미아가 약초 한 묶음을 맡기고 갔어요. "빛 없는 길은 둘이 걸어야 짧아요"래요.']},
  {id:'qt_esc2',name:'녹슨 공장의 마지막 기관사',lv:90,need:{type:'escort',map:'hb90',who:'lusenfolk',from:1,to:20},
    start:['녹슨 톱니 공장 마당에 기관사 하나가 아직 남아 있대요. 멈춘 기관실 쪽 출구까지 데려가 줘요.'],prog:'기관사를 공장 끝 깃발까지.',done:['기관사가 무사히 나왔대요. 톱니 소리를 세지 않고 잠든 건 처음이라네요.']},
  /* 방어 */
  {id:'qt_def1',name:'난파선 모래톱의 등불',lv:40,need:{type:'defend',map:'hb40',at:8,sec:45},
    start:['부서진 등대 해안 난파선 모래톱에 임시 등불을 세웠어요. 밤배가 들어오는 동안 45초만 꺼지지 않게 지켜 줘요.','등불 앞에서 '+KT.use+'로 켜면 게와 박쥐가 불빛을 쫓아 몰려와요.'],prog:'등불을 켜고 45초 지키기.',done:['밤배가 등불을 보고 들어왔어요. 꺼지지 않는 등이 하나 늘었네요.']},
  {id:'qt_def2',name:'재의 들판 피난 등',lv:120,need:{type:'defend',map:'hb120',at:5,sec:60,every:2.6},
    start:['재의 들판을 건너는 사람들이 피난 등 하나에 기대요. 60초 동안 재 불티가 등을 못 덮게 해 줘요.'],prog:'피난 등 60초 지키기.',done:['다 건넜대요. 재가 내려앉아도 등은 남았어요.']},
  /* 제한 시간 */
  {id:'qt_tim1',name:'해 지기 전 들개 쫓기',lv:9,span:20,need:{type:'timed',map:'orma1',at:0,sec:60,n:12},
    start:['오르마 들판 양 떼가 해 지기 전에 돌아와야 해요. 깃발에서 시작해서 60초 안에 들개 열둘을 쫓아 줘요.'],prog:'깃발에서 '+KT.use+' · 60초 안에 12마리.',done:['양 떼가 다 돌아왔어요. 들판에 노을만 남았네요.']},
  {id:'qt_tim2',name:'포자가 터지기 전에',lv:70,need:{type:'timed',map:'hb70_2',at:2,sec:75,n:20},
    start:['빛버섯 숲 포자가 곧 터져요. 75초 안에 스물을 정리해야 숲이 숨을 쉬어요.'],prog:'깃발에서 '+KT.use+' · 75초 안에 20마리.',done:['포자 구름이 가라앉았어요. 빛버섯이 다시 고르게 빛나요.']},
  {id:'qt_tim3',name:'별가루 바람이 불기 전에',lv:140,need:{type:'timed',map:'hb140',at:3,sec:80,n:22},
    start:['별가루 사막에 모래바람이 오기 전, 80초 안에 스물둘.'],prog:'깃발에서 '+KT.use+' · 80초 안에 22마리.',done:['바람이 지나간 자리에 별가루만 반짝여요.']},
  /* 채집 */
  {id:'qt_gat1',name:'저광목 숲의 빛풀',lv:13,span:25,need:{type:'gather',map:'bela2',nodes:[1,4,7,10,13],n:8,what:'빛풀',col:'#c8f08a'},
    start:['저광목 숲 깊은 곳에 빛풀이 나요. 반짝이는 풀 앞에서 '+KT.use+'로 여덟 줌만.'],prog:'빛풀 8줌.',done:['빛풀 차를 끓이면 밤이 덜 길어요. 고마워요.']},
  {id:'qt_gat2',name:'산호 해구의 산호 가지',lv:110,need:{type:'gather',map:'hb110',nodes:[0,3,6,9],n:10,what:'산호 가지',col:'#ff9ab0'},
    start:['산호 얕은 물에서 부러진 산호 가지 열 개. 살아 있는 건 꺾지 말고 떨어진 것만요.'],prog:'산호 가지 10개.',done:['이렌 쪽 사람들이 이걸로 등갓을 만든대요.']},
  {id:'qt_gat3',name:'거울 호숫가의 얼음꽃',lv:150,need:{type:'gather',map:'hb150',nodes:[1,4,7,10],n:10,what:'얼음꽃',col:'#c8eaff'},
    start:['얼음 거울 호숫가에 얼음꽃이 피었어요. 녹기 전에 열 송이.'],prog:'얼음꽃 10송이.',done:['꽃잎에 비친 하늘이 아직 안 녹았어요.']},
  /* 조사 */
  {id:'qt_inv1',name:'뒷수로에 떠내려온 장부 조각',lv:21,span:30,need:{type:'investigate',n:3,spots:[['hf_inkback',3,'젖은 종이 조각. "…갚을 날짜: 해가 돌아오는 날"이라고 번져 있다.'],['hf_inkback',12,'두 번째 조각. 빌린 사람 이름 칸이 비어 있다. 지운 게 아니라 처음부터 안 적었다.'],['hf_inkback',21,'세 번째 조각. 맨 아래 작은 글씨: "갚지 못하면 건넨 것으로 한다." 누가 적었을까.']]},
    start:['잉크골 뒷수로에 장부 조각이 떠내려왔대요. 반짝이는 자리 세 곳을 살펴봐 줘요.'],prog:'반짝이는 조각 3곳 조사.',done:['"갚지 못하면 건넨 것으로 한다"… 장부에 그런 줄이 있었다니.']},
  {id:'qt_inv2',name:'장부 뒷면의 지운 줄',lv:78,need:{type:'investigate',n:4,spots:[['hf_backledger',2,'지운 줄 첫째. 지운 자국 아래로 "세온"과 비슷한 획이 비친다.'],['hf_backledger',9,'지운 줄 둘째. 숫자가 거꾸로 적혀 있다. 빚이 줄어드는 쪽으로.'],['hf_backledger',16,'지운 줄 셋째. 누군가 손가락으로 문질러 지웠다. 손자국이 따뜻하다.'],['hf_backledger',24,'지운 줄 넷째. "다음 사람에게"라는 말만 남았다.']]},
    start:['장부의 뒷면 깊은 곳에 지운 줄 네 개가 있대요. 하나씩 읽고 와 줘요.'],prog:'지운 줄 4곳 조사.',done:['다음 사람에게… 그 줄이 뒷면까지 넘어왔었군요.']},
  /* 관찰 */
  {id:'qt_obs1',name:'흰 들개 굴 생태 기록',lv:50,need:{type:'observe',map:'hb50_3',n:25,mob:QT1_MOB('hb50_3'),what:MOBS[QT1_MOB('hb50_3')].name},
    start:['기록원이 흰 들개 굴 생태를 적고 싶대요. '+MOBS[QT1_MOB('hb50_3')].name+' 곁에 25초 머물러 주세요. 잡으면 놀라서 기록이 처음부터예요.'],prog:'곁에 25초, 잡지 말 것.',done:['기록원이 그러는데, 무리 지어 자는 쪽이 늘 바람을 등진대요.']},
  {id:'qt_obs2',name:'기억 갈대밭의 피리 소리',lv:175,need:{type:'observe',map:'hf_tielreed',n:30,mob:QT1_MOB('hf_tielreed'),what:MOBS[QT1_MOB('hf_tielreed')].name},
    start:['티엘 기억의 갈대밭, '+MOBS[QT1_MOB('hf_tielreed')].name+' 곁에서 30초 들어 봐요. 잡으면 소리가 끊겨요.'],prog:'곁에 30초.',done:['갈대 피리가 부는 건 노래가 아니라 이름이래요. 잊힌 이름들.']},
  /* 생포 */
  {id:'qt_cap1',name:'채석장 불티 생포',lv:60,need:{type:'capture',map:'hb60',n:5},
    start:['잿불 채석장 불티를 산 채로 다섯. 체력을 30% 아래로 깎은 뒤 '+KT.use+'로 묶어 와요. 그냥 잡으면 소용없어요.'],prog:'약해진 몹 앞에서 '+KT.use+' · 5마리.',done:['불티로 가마 불씨를 옮긴대요. 꺼뜨리지 않고.']},
  {id:'qt_cap2',name:'사슬 구름 둥지의 구름 나방',lv:130,need:{type:'capture',map:'hb130_3',n:6},
    start:['사슬 구름 둥지 쪽 녀석들을 산 채로 여섯. 30% 아래에서 F.'],prog:'약해진 몹 앞에서 '+KT.use+' · 6마리.',done:['구름 다리 아래로 돌려보냈대요. 사슬에 엉키지 않게.']},
  /* 순서 퍼즐 */
  {id:'qt_ord1',name:'안개 협곡의 신호 등',lv:80,need:{type:'order',map:'hb80',posts:[1,4,7],seq:[2,0,1],marks:['ㄱ','ㄴ','ㄷ'],hint:'「해 지는 쪽, 해 뜨는 쪽, 가운데」'},
    start:['안개 협곡 들머리에 옛 신호 등 셋이 있어요. 순서는 "해 지는 쪽, 해 뜨는 쪽, 가운데". 틀리면 다 꺼져요.','등마다 ㄱ·ㄴ·ㄷ이 새겨져 있어요. ㄷ이 해 지는 쪽이에요.'],prog:'신호 등 3개를 순서대로 (ㄷ → ㄱ → ㄴ).',done:['협곡 건너편에서 답 신호가 왔어요!']},
  {id:'qt_ord2',name:'봉인 서고의 네 촛대',lv:189,need:{type:'order',map:'hf_sealed',posts:[2,8,14,20],seq:[3,1,0,2],marks:['첫','둘','셋','넷'],hint:'「끝에서 시작해 둘째로, 처음으로, 남은 것」'},
    start:['봉인 서고 촛대 넷. "끝에서 시작해 둘째로, 처음으로, 남은 것." 장부는 늘 거꾸로 읽는 법이죠.'],prog:'촛대 4개 (넷 → 둘 → 첫 → 셋).',done:['봉인이 하나 풀렸대요. 서고가 숨을 쉬어요.']},
  /* 깨지기 쉬운 배달 */
  {id:'qt_fra1',name:'카논 서고로 가는 빛병',lv:34,need:{type:'fragile',to:'kd_lib',hits:3,what:'빛병'},
    start:['카논 장부청 서고지기에게 빛병 하나를 전해 줘요. 세 번 맞으면 깨져요. 깨지면 저한테 다시 받아 가요.'],prog:'빛병을 카논 서고지기에게 (3번 맞으면 깨짐).',done:['서고지기가 잘 받았대요. 한 방울도 안 흘렸다고.']},
  {id:'qt_fra2',name:'하란 등잔 장인에게 기름 한 병',lv:62,need:{type:'fragile',to:'hr_stall',hits:3,what:'등잔 기름병'},
    start:['하란 등잔 골목 노점에 기름 한 병. 맞으면 금이 가요. 세 번이면 끝이에요.'],prog:'기름병을 하란 노점에 (3번 맞으면 깨짐).',done:['노점에서 고맙대요. 오늘 밤 등 하나가 더 켜진대요.']},
  {id:'qt_fra3',name:'역탑 서기에게 맡긴 모래시계',lv:103,need:{type:'fragile',to:'as_scribe',hits:2,what:'모래시계'},
    start:['아스 역탑 서기에게 모래시계를 전해요. 유리라 두 번만 맞아도 깨져요.'],prog:'모래시계를 아스 서기에게 (2번 맞으면 깨짐).',done:['서기가 모래시계를 거꾸로 세웠대요. 아스에서는 그게 바로 세운 거래요.']},
  /* 선택 분기 */
  {id:'qt_cho1',name:'빌려줄까, 건넬까',lv:20,span:200,need:{type:'choice',npc:'qclerk',ask:['게시판에 이상한 의뢰가 붙었어요. 빛이 모자란 집이 등 하나를 "빌려" 달래요.','빌려주면 장부에 적히고 언젠가 돌려받아요. 건네면 장부에 안 적혀요. 어떻게 할래요?'],
    options:[{label:'빌려준다',say:['장부에 적었어요. 갚는 날이 오면 이자 대신 고맙다는 말이 붙어 오겠죠.']},{label:'건넨다',say:['장부에 안 적었어요. 대신 그 집 창에 불이 켜졌네요.']}]},
    start:['의뢰라기보다 질문이에요. 들어 볼래요?'],prog:'서기와 이야기.',done:['어느 쪽이든 그 집은 오늘 밝아요.'],choiceRewards:[{xp:{k:.2},coin:()=>S.lv*160,items:[]},{xp:{k:.45},coin:()=>S.lv*30,items:[['mp2',5]]}]},
  {id:'qt_cho2',name:'꺼진 렌즈를 누구에게',lv:100,span:150,need:{type:'choice',npc:'qclerk',ask:['부서진 등대 해안에서 꺼진 렌즈가 나왔어요. 장부원은 회수하겠다 하고, 어촌은 등대에 다시 달고 싶대요.'],
    options:[{label:'장부원에게',say:['장부원이 값을 쳐 줬어요. 렌즈는 창고로 가요.']},{label:'어촌에',say:['어촌 사람들이 렌즈를 닦고 있어요. 언젠가 다시 빛나겠죠.']}]},
    start:['또 질문이에요. 이번엔 렌즈 하나.'],prog:'서기와 이야기.',done:['정답은 없어요. 고른 쪽이 생길 뿐.'],choiceRewards:[{xp:{k:.2},coin:()=>S.lv*220,items:[]},{xp:{k:.5},coin:()=>S.lv*30,items:[['hp3',5]]}]}];
for(const o of QT1)qtMake(Object.assign({npc:'qclerk'},o));
/* 현상금 3건 (매일 바뀜) */
const QT1_B=['qt_bty1','qt_bty2','qt_bty3'];
QT1_B.forEach((id,i)=>qtMake({id,npc:'qclerk',name:'현상금',lv:10,span:999,repeat:'daily',k:.35,need:{type:'bounty',map:'orma1'},start:['오늘 수배된 몹이에요. 사냥터에 가면 이름 붙은 녀석이 있어요.'],prog:'현상수배 몹 처치.',done:['현상금이에요. 내일 또 새 수배가 붙어요.']}));
function qt1Fields(){const L=[];for(const id in MAPS){if(bzStory(id))continue;const m=MAPS[id];if((m.spawns||[]).length<8||m.safe||m.tower)continue;/* 탑·던전 층은 아래층부터 올라가야 해서 수배지로 고르지 않는다 */const lv=bzMapLv(m);if(lv&&lv[0]<=S.lv+6&&lv[1]>=S.lv-12)L.push(id);}return L;}
function qt1BountyRefresh(){qtBountyRefresh(QT1_B,qt1Fields,['밤길을 막는','빛을 훔친','장부를 찢은','등불을 꺼뜨린','배를 뒤집은','이름을 잊은']);}
{const _nt=npcTalk;npcTalk=function(id){if(id==='qclerk')qt1BountyRefresh();_nt(id);};}
{const _lm=loadMap;loadMap=function(id,from){if(S&&S.quests)qt1BountyRefresh();_lm(id,from);};}
/* 서기 그림: 루센 장부 서기(lscribe) 그림을 그대로 빌려 쓴다 */
{const o=window.GameArt,R=id=>id==='qclerk'?'lscribe':id;window.GameArt={...o,has:id=>o.has(R(id)),draw:(c,id,...a)=>o.draw(c,R(id),...a)};}
