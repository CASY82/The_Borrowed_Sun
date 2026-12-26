/* 2탄 의뢰 게시판 퀘스트 — G01 루센 갯바위의 「되셈회 의뢰 서기」. 유형 엔진은 p9zy_quest_types(공용).
   id는 2탄 qAvail 규칙(/^g2/)에 맞춰 g2t_*. 기획서 「퀘스트 다양화」 5절. */
LOOK.g2qclerk=LOOK.g2scribe||LOOK.scribe;NPCNAME.g2qclerk='되셈회 의뢰 서기';
if(MAPS.g1c2rocks&&!MAPS.g1c2rocks.npcs.some(n=>n.id==='g2qclerk')){let c=11;while(MAPS.g1c2rocks.npcs.some(o=>Math.abs(o.c-c)<3)||nearRope(MAPS.g1c2rocks,c,24))c+=3;MAPS.g1c2rocks.npcs.push({id:'g2qclerk',c,r:24});}
const QT2=[
  /* 호위 */
  {id:'g2t_esc1',name:'뒷수로를 건너는 아이',lv:5,span:20,need:{type:'escort',map:'g2f_canal',who:'nelkid',from:0,to:12},
    start:['잉크골 뒷수로 건너편에 넬네 아이가 심부름을 가야 해요. 고임 방울이 길을 막아서 혼자는 못 보내요.','곁에 붙어 걸으면 따라와요. 노란 깃발까지만.'],prog:'아이를 수로 끝 깃발까지.',done:['아이가 심부름을 마쳤대요. 수로 물에 비친 해를 처음 봤다네요.']},
  {id:'g2t_esc2',name:'눈 벌판의 우편꾼',lv:100,need:{type:'escort',map:'g2f_w18',who:'ranp',from:0,to:14},
    start:['에이라 눈 벌판을 건너는 우편꾼이 있어요. 눈곰과 서리 정령이 길을 끊어요. 끝 깃발까지 같이 가 줘요.'],prog:'우편꾼을 벌판 끝 깃발까지.',done:['편지가 다 닿았대요. 빛이 아니라 말이 건너간 날이에요.']},
  /* 방어 */
  {id:'g2t_def1',name:'진수대 얼음 등',lv:25,span:25,need:{type:'defend',map:'g2f_dock',at:8,sec:45},
    start:['에이라 진수대 얼음 만에 새 배를 띄워요. 배가 물에 닿을 때까지 45초, 얼음 등을 지켜 줘요.','등 앞에서 '+KT.use+'로 켜면 서리 나방이 불빛으로 몰려와요.'],prog:'얼음 등을 켜고 45초 지키기.',done:['배가 떴어요. 등이 꺼지지 않아서 이름도 「꺼지지 않은 호」래요.']},
  {id:'g2t_def2',name:'화산재 언덕의 쉼 등',lv:145,need:{type:'defend',map:'g2f_w21',at:5,sec:60,every:2.6},
    start:['매듭섬 화산재 언덕을 넘는 사람들이 쉼 등 하나에 모여 있어요. 60초 동안 불 정령이 등을 삼키지 못하게.'],prog:'쉼 등 60초 지키기.',done:['다 넘어갔대요. 재 속에서도 등은 제 빛을 지켰어요.']},
  /* 제한 시간 */
  {id:'g2t_tim1',name:'서고 불 꺼지기 전에',lv:9,span:15,need:{type:'timed',map:'g2f_stack',at:1,sec:60,n:12},
    start:['장부청 대서고 아래 등이 곧 꺼져요. 꺼지기 전 60초 안에 먹물 고임 열둘을 치워 줘요.'],prog:'깃발에서 '+KT.use+' · 60초 안에 12마리.',done:['서고 등이 버텼어요. 오늘 읽을 장부는 다 읽었대요.']},
  {id:'g2t_tim2',name:'협곡 소금바람 전에',lv:115,need:{type:'timed',map:'g2f_w19',at:2,sec:75,n:20},
    start:['고르딘 소금 협곡에 소금바람이 불기 전 75초. 그 안에 스물을 정리해야 길이 열려요.'],prog:'깃발에서 '+KT.use+' · 75초 안에 20마리.',done:['바람이 지나갔어요. 길에 소금 대신 발자국이 남았네요.']},
  /* 채집 */
  {id:'g2t_gat1',name:'갯바위 소금꽃',lv:2,span:12,need:{type:'gather',map:'g1c2rocks',nodes:[1,4,7,10,13],n:6,what:'소금꽃',col:'#e8f4ff'},
    start:['루센 갯바위에 소금꽃이 피었어요. 여섯 송이만 꺾어 와요. 꺾은 자리는 조금 지나면 다시 펴요.'],prog:'반짝이는 소금꽃 '+KT.use+' × 6.',done:['소금꽃으로 국을 끓인대요. 늦은 해 아래서도 짠맛은 그대로래요.']},
  {id:'g2t_gat2',name:'산호 얕은 바다의 빛가지',lv:85,need:{type:'gather',map:'g2f_w17',nodes:[2,5,8,11,14],n:10,what:'빛산호 가지',col:'#ff9ab0'},
    start:['이렌 산호 얕은 바다에 빛산호가 자라요. 가지 열 개. 물 정령이 산호를 지켜요.'],prog:'빛산호 가지 '+KT.use+' × 10.',done:['빛산호로 등갓을 만든대요. 물빛이 도는 등이 될 거예요.']},
  /* 조사 */
  {id:'g2t_inv1',name:'기록관 구덩이의 지운 줄',lv:37,need:{type:'investigate',spots:[['g2f_seal',2,['도장이 반쯤 긁혀 있다. 「…에게 건넴」 뒤가 지워졌다.']],['g2f_seal',8,['장부 한 장. 이름 칸만 물에 젖어 번졌다.']],['g2f_seal',14,['누군가 같은 줄을 세 번 고쳐 썼다. 마지막엔 「갚음」이 아니라 「건넴」.']]],n:3},
    start:['란 기록관 구덩이에 지운 줄이 남아 있대요. 반짝이는 자리 세 곳을 살펴봐 줘요.'],prog:'반짝이는 자리 '+KT.use+' × 3.',done:['지운 사람도 지우기 싫었나 봐요. 세 번이나 고쳐 썼으니까.']},
  {id:'g2t_inv2',name:'메아리 물가의 남은 소리',lv:55,need:{type:'investigate',spots:[['g2f_echo',1,['물가에 귀를 대니 누가 이름을 부르다 만 소리가 남아 있다.']],['g2f_echo',5,['거품 하나에 웃음소리가 갇혀 있다. 터뜨리지 않았다.']],['g2f_echo',9,['회색 손자국. 손바닥 가운데만 따뜻하다.']],['g2f_echo',13,['「돌아갈게」. 누가 한 말인지는 메아리도 모른다.']]],n:4},
    start:['공허 입구 메아리 물가에 먹히다 만 소리가 남아 있대요. 네 곳. 들은 걸 기록해 와요.'],prog:'반짝이는 자리 '+KT.use+' × 4.',done:['네 소리 다 적었어요. 이름 없는 소리도 장부엔 남겨 둘게요.']},
  /* 관찰 */
  {id:'g2t_obs1',name:'관 서리 나방의 날갯짓',lv:18,span:20,need:{type:'observe',map:'g2f_coffin',mob:'g_coffmoth',what:'관 서리 나방',n:25},
    start:['침묵의 관 얼음길 서리 나방이 어디로 날아가는지 알고 싶어요. 25초 동안 곁에 붙어 지켜봐 줘요. 잡으면 안 돼요.'],prog:'관 서리 나방 곁에서 25초 (잡지 말 것).',done:['나방은 늘 관 쪽으로 날았대요. 얼음 속 빛을 좋아하나 봐요.']},
  {id:'g2t_obs2',name:'봄 언덕 짐승의 길',lv:70,need:{type:'observe',map:'g2f_w16',n:30,what:'봄 언덕 짐승'},
    start:['루센 봄 언덕에 짐승들이 돌아왔어요. 30초만 곁에서 어디로 다니는지 봐 줘요. 쓰러뜨리면 기록이 끊겨요.'],prog:'봄 언덕 짐승 곁에서 30초 (잡지 말 것).',done:['짐승 길이 해 뜨는 쪽으로 나 있대요. 늦은 해가 조금은 빨라졌나 봐요.']},
  /* 생포 */
  {id:'g2t_cap1',name:'항구 고임 표본',lv:29,span:20,need:{type:'capture',map:'g2f_port',n:5},
    start:['란 항구 호박 둑 고임을 산 채로 연구하고 싶대요. 체력을 30% 아래로 깎고 '+KT.use+'로 생포 다섯.'],prog:'약해진 몹 '+KT.use+' 생포 × 5.',done:['다섯 다 들어왔어요. 고임도 빛을 쬐면 조금 묽어진대요.']},
  {id:'g2t_cap2',name:'바람 절벽 정령 생포',lv:130,need:{type:'capture',map:'g2f_w20',n:6},
    start:['란 포구 바람 절벽 바람 정령을 병에 담아 등대 송풍에 쓰고 싶대요. 약하게 만든 뒤 '+KT.use+'로 여섯.'],prog:'약해진 몹 '+KT.use+' 생포 × 6.',done:['병마다 바람이 돌아요. 등대 불이 덜 흔들리겠네요.']},
  /* 순서 퍼즐 */
  {id:'g2t_ord1',name:'바닷가 탑 등 잇기',lv:31,span:25,need:{type:'order',map:'g2f_tower',posts:[2,7,12],seq:[1,2,0],marks:['해','달','별'],hint:'달 → 별 → 해 (뜨는 차례 거꾸로)'},
    start:['바닷가 탑 아래층에 등대가 셋 있어요. 차례가 틀리면 다 꺼져요. 탑 아이가 「달, 별, 해」래요.'],prog:'등을 달 → 별 → 해 차례로 F.',done:['세 등이 이어졌어요. 탑 위까지 빛이 올라갔대요.']},
  {id:'g2t_ord2',name:'처음 땅 언저리 기둥 잇기',lv:175,need:{type:'order',map:'g2f_w23',posts:[1,6,11,16],seq:[3,0,2,1],marks:['ㄱ','ㄴ','ㄷ','ㄹ'],hint:'ㄹ → ㄱ → ㄷ → ㄴ'},
    start:['하얀 땅 언저리에 옛 기둥 넷. 비문에는 「끝에서 시작해 처음으로, 다시 가운데로」. 차례는 ㄹ, ㄱ, ㄷ, ㄴ래요.'],prog:'기둥을 ㄹ → ㄱ → ㄷ → ㄴ 차례로 F.',done:['기둥 넷이 이어졌어요. 처음의 빛이 아주 조금 돌아왔대요.']},
  /* 깨지기 쉬운 배달 */
  {id:'g2t_fra1',name:'이렌 기록원에게 빛병',lv:13,span:20,need:{type:'fragile',to:'g2rec03',hits:3,what:'빛병',say:['빛병 고마워요. 이렌 웅덩이 밤이 조금 짧아지겠네요.']},
    start:['이렌 앞바다 웅덩이 기록원에게 빛병을 전해 줘요. 세 번 맞으면 깨져요. 깨지면 저한테 다시 받으러 와요.'],prog:'빛병을 이렌 기록원에게 (3번 맞으면 깨짐).',done:['무사히 갔대요. 한 방울도 안 흘렸다네요.']},
  {id:'g2t_fra2',name:'메아리 기록원에게 소리병',lv:55,span:30,need:{type:'fragile',to:'g2rec10',hits:2,what:'소리병',say:['소리병이네요. 공허 앞에서 들려줄 이름이 하나 늘었어요.']},
    start:['메아리 기록원에게 소리병을 전해 줘요. 루센 아이들 웃음을 담았어요. 두 번 맞으면 깨져요.'],prog:'소리병을 메아리 기록원에게 (2번 맞으면 깨짐).',done:['메아리 물가에 웃음이 한 번 울렸대요.']},
  /* 선택 분기 */
  {id:'g2t_cho1',name:'갚을까 건넬까',lv:10,span:200,need:{type:'choice',npc:'g2qclerk',ask:['루센 등지기 집이 빛 한 줌을 빌려 달래요.','장부에 적으면 언젠가 돌아오고, 건네면 돌아오지 않아요. 새벽이라면?'],
    options:[{label:'장부에 적는다',say:['적었어요. 되셈회는 늘 그래 왔으니까.']},{label:'그냥 건넨다',say:['안 적었어요. 그 집 창에 불이 켜졌네요. 되셈회 장부엔 빈 줄이 하나 늘었고요.']}]},
    start:['의뢰라기보다 질문이에요. 들어 볼래요?'],prog:'서기와 이야기.',done:['어느 쪽이든 오늘 그 집은 밝아요.'],choiceRewards:[{xp:{k:.2},coin:()=>S.lv*160,items:[]},{xp:{k:.45},coin:()=>S.lv*30,items:[['mp2',5]]}]},
  {id:'g2t_cho2',name:'고임 조각을 누구에게',lv:40,span:200,need:{type:'choice',npc:'g2qclerk',ask:['죽은 섬에서 고임이 굳은 조각이 나왔어요. 장부청은 봉인하겠대요. 렌즈공은 녹여서 빛으로 되돌려 보겠대요.'],
    options:[{label:'장부청에 봉인',say:['봉인했어요. 안전하지만 아무것도 바뀌진 않아요.']},{label:'렌즈공에게',say:['렌즈공이 녹이고 있어요. 실패하면 다시 고임이 되겠지만, 해 볼 만하대요.']}]},
    start:['또 질문이에요. 이번엔 고임 조각 하나.'],prog:'서기와 이야기.',done:['정답은 없어요. 고른 쪽이 생길 뿐.'],choiceRewards:[{xp:{k:.2},coin:()=>S.lv*220,items:[]},{xp:{k:.5},coin:()=>S.lv*30,items:[['hp3',5]]}]}];
for(const o of QT2)qtMake(Object.assign({npc:'g2qclerk',hello:'되셈회 의뢰 게시판이에요. 사냥터마다 의뢰가 붙어요.'},o));
/* 현상금 3건 (매일 바뀜) — 열린 2탄 사냥터에서 */
const QT2_B=['g2t_bty1','g2t_bty2','g2t_bty3'];
QT2_B.forEach(id=>qtMake({id,npc:'g2qclerk',name:'현상금',lv:3,span:999,repeat:'daily',k:.35,need:{type:'bounty',map:'g1c2rocks'},hello:'되셈회 의뢰 게시판이에요.',start:['오늘 수배된 고임이에요. 사냥터에 가면 이름 붙은 녀석이 있어요.'],prog:'현상수배 몹 처치.',done:['현상금이에요. 내일 또 새 수배가 붙어요.']}));
function qt2Fields(){const L=[];for(const a of G2AT_F){const id=a[0];if(!MAPS[id]||!g2FieldOpen(id))continue;const lv=g2FieldLv(id)||bzMapLv(MAPS[id]);if(!lv||lv[0]<=S.lv+6&&lv[1]>=S.lv-12)L.push(id);}if(!L.length)L.push('g1c2rocks');return L;}
function qt2BountyRefresh(){if(!g2On())return;qtBountyRefresh(QT2_B,qt2Fields,['빛을 삼킨','장부를 적신','등을 꺼뜨린','이름을 먹은','배를 묶은','소리를 훔친']);}
/* 2탄 장 대사 래퍼들(q7f·q15c)이 기록원 말을 먼저 가로채므로, 배달·선택은 맨 바깥에서 먼저 처리한다 */
{const _nt=npcTalk;npcTalk=function(id){if(id==='g2qclerk')qt2BountyRefresh();if(qtTalk(id))return;_nt(id);};}
{const _lm=loadMap;loadMap=function(id,from){if(S&&S.quests&&S.g2)qt2BountyRefresh();_lm(id,from);};}
/* 받은 의뢰의 사냥터를 지도 「사냥터」 탭에 연다 — G07 바닷가 탑·G11 대서고·G13 기록관 구덩이는 이야기 쪽에 들어가는 문이 없어서, 의뢰를 받고도 갈 길이 없었다 */
function qt2Maps(N){return [N.map].concat((N.spots||[]).map(s=>s[0]),N.to?Object.keys(MAPS).filter(k=>(MAPS[k].npcs||[]).some(n=>n.id===N.to)):[]).filter(m=>m&&G2AT_F.some(a=>a[0]===m));}
{const _qa=qAccept;qAccept=function(qid){_qa(qid);if(!g2On()||!/^g2t_/.test(qid)||!qActive(qid))return;S.g2.fvis=S.g2.fvis||{};for(const m of qt2Maps(QUESTS[qid].need||{}))S.g2.fvis[m]=1;};}
/* 서기 그림: 되셈회 서기 그림이 있으면 그것, 없으면 루센 장부 서기 그림 */
{const o=window.GameArt,R=id=>id==='g2qclerk'?(o.has('g2scribe')?'g2scribe':'lscribe'):id;window.GameArt={...o,has:id=>o.has(R(id)),draw:(c,id,...a)=>o.draw(c,R(id),...a)};}
