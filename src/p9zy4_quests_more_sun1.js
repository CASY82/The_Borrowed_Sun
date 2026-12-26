/* 1탄 서브 퀘스트 더하기 — 의뢰 게시판 서기(qclerk)에 새 유형 의뢰 12건 + 루센 「등지기 조합장」(qrepeat) 반복 의뢰 11종.
   엔진은 p9zy3_quest_more. 2026-12-11 사용자 요청. */
LOOK.qrepeat=LOOK.resident_town_new1||LOOK.lscribe||LOOK.scribe;NPCNAME.qrepeat='등지기 조합장';
if(MAPS.town&&!MAPS.town.npcs.some(n=>n.id==='qrepeat')){const g0=MAPS.town.grid,row=g0[18]||'',busy=MAPS.town.npcs.map(o=>o.c).concat(MAPS.town.waypoint?[MAPS.town.waypoint.c]:[],(MAPS.town.portals||[]).map(p=>p.c));let c=[52,33,8,44].find(c=>busy.every(b=>Math.abs(b-c)>=4)&&'#='.includes(row[c])&&g0[17][c]!=='#'&&g0[16][c]!=='#');
  /* 바닥에 빈자리가 없으면 등대 언덕 위(전에는 언덕 벽 속에 묻혀 서 있었다) */
  MAPS.town.npcs.push(c!=null?{id:'qrepeat',c,r:17}:{id:'qrepeat',c:51,r:15});}
const QX1_V={kd_town:'kd_orten',hr_town:'hr_noeul',as_town:'as_mora',nx_town:'nx_light'};
const QX1=[
  /* 표식 사냥 */
  {id:'qt_mrk1',name:'빛을 훔친 녹틸',lv:19,span:30,need:{type:'mark',map:'rail',n:8,k:3},
    start:['열석길 녹틸 몇 마리가 등지기 등에서 빛을 핥아 갔어요. 몸에 빛이 묻어 반짝이는 놈들만 잡아 줘요.','반짝이는 표식이 붙은 녀석만 세요. 다른 녹틸은 그냥 두고요.'],prog:'빛 표식 붙은 녹틸 8마리.',done:['훔친 빛이 돌아왔어요. 등지기가 "빌린 것도 아니고 훔친 건 처음"이래요.'],roll:[['sc60',1],['sc100',1]]},
  {id:'qt_mrk2',name:'운하에 떠도는 젖은 도장',lv:41,need:{type:'mark',map:'kd_canal',n:10,k:3},
    start:['카논 잉크 운하에 장부청 도장이 찍힌 종이배가 떠다녀요. 도장 빛이 비치는 녀석만 골라서 건져 줘요.'],prog:'도장 빛 표식 10.',done:['도장 열 개. 누구 빚인지 모를 도장은 장부청도 반기지 않대요.'],roll:[['sc60',1],['sc30',1,.2]],items:[['shard',1]]},
  {id:'qt_mrk3',name:'그림자 장터의 값표',lv:171,need:{type:'mark',map:'hb170_2',n:12,k:3},
    start:['그림자 장터에서 값표를 붙인 그늘이 돌아다녀요. 값표가 빛나는 것만. 사람 이름에 값을 매기는 표래요.'],prog:'값표 표식 12.',done:['값표를 다 떼었어요. 이름엔 값이 없대요. 빌릴 수만 있을 뿐.'],roll:[['sc30',1],['sc60',1]]},
  /* 흠 없이 */
  {id:'qt_noh1',name:'소금밭 맨발 걷기',lv:17,span:30,need:{type:'nohit',map:'haran',n:10},
    start:['하란 소금밭 소금장이들은 맨발로 걸어요. 게 집게에 한 번도 안 베이고 열 마리를 치우면 소금장이 인정이래요.','한 대라도 맞으면 처음부터예요.'],prog:'맞지 않고 소금게 10.',done:['소금장이가 소금 한 줌을 쥐여 줬대요. 발바닥 굳은살 대신이래요.'],roll:[['sc60',1]],items:[['glow',1]]},
  {id:'qt_noh2',name:'바늘 다리 위에서',lv:114,need:{type:'nohit',map:'as_bridge',n:15},
    start:['아스 바늘 다리는 한 번 흔들리면 끝이래요. 맞지 않고 열다섯. 톱니 오리 부리가 꽤 아파요.'],prog:'맞지 않고 15마리.',done:['다리지기가 바늘 하나를 빼 줬어요. 흔들리지 않은 사람에게만 주는 거래요.'],roll:[['sc30',1],['sc60',1]]},
  /* 구조 */
  {id:'qt_res1',name:'갈대 늪에 길 잃은 아이들',lv:31,need:{type:'rescue',map:'hb30',n:3,who:'lusenfolk',whoName:'길 잃은 아이',lines:['갈대가 키보다 커서 등불이 안 보였어요…','언니가 불빛 쪽으로 가랬는데 불빛이 없었어요.','저 이름 불러 줄래요? 그럼 안 무서워요.']},
    start:['루센 아이 셋이 갈대 늪에서 돌아오지 않았어요. 갈대 사이에 머리 위로 물음표가 뜬 아이를 찾아 F.'],prog:'길 잃은 아이 셋 찾기.',done:['셋 다 집에 왔어요. 이름을 불러 주니 울음을 그쳤대요.'],roll:[['sc100',2]],items:[['shard',2]]},
  {id:'qt_res2',name:'눈발 고원의 조난자',lv:51,need:{type:'rescue',map:'hb50',n:3,who:'lusenfolk',whoName:'조난자',lines:['눈이 빛을 다 먹었어요. 손이 안 보였어요.','등 기름이 얼어서… 고마워요, 정말.','동료가 둘 더 있어요. 아, 벌써 찾았군요.']},
    start:['에이라로 넘어가던 짐꾼 셋이 눈발 고원에서 길을 잃었대요. 눈 덮인 오솔길에서 찾아 줘요.'],prog:'조난자 셋 찾기.',done:['셋 다 내려왔어요. 에이라에선 얼음 위 심지가 타면 산 사람이래요.'],roll:[['sc60',1],['sc100',1]],items:[['shard',2]]},
  {id:'qt_res3',name:'끝없는 서고의 사서들',lv:181,need:{type:'rescue',map:'hb180_2',n:3,who:'lusenfolk',whoName:'길 잃은 사서',lines:['계단이 계속 이어져요. 올라가도 같은 서가예요.','이 책을 다 읽으면 나갈 줄 알았어요.','장부 맨 끝 줄에서 길을 놓쳤어요.']},
    start:['끝없는 서고 계단 서가에 사서 셋이 갇혔대요. 책장 사이를 뒤져 찾아 줘요.'],prog:'사서 셋 찾기.',done:['사서들이 나왔어요. 끝없는 서고는 끝이 없는 게 아니라 끝을 안 적은 거래요.'],roll:[['sc30',1],['sc60',1]],items:[['bond',1]]},
  /* 급한 전갈 */
  {id:'qt_rsh1',name:'카논까지 장부 한 장',lv:34,need:{type:'rush',to:'kd_orten',sec:240},open:()=>!!S.visitedVillages&&!!S.visitedVillages.kd_town,
    start:['카논 장부청 오르텐에게 장부 한 장을 전해 줘요. 4분 안에요. 늦으면 그 장은 「갚지 못한 것」으로 넘어가요.'],prog:'4분 안에 카논 오르텐에게.',done:['제때 닿았대요. 그 장은 「갚음」 칸에 들어갔어요.'],roll:[['sc60',1]],items:[['glow',1]]},
  {id:'qt_rsh2',name:'하란 축제 전 불씨',lv:62,need:{type:'rush',to:'hr_noeul',sec:240},open:()=>!!S.visitedVillages&&!!S.visitedVillages.hr_town,
    start:['하란 축제 불씨가 꺼질 것 같대요. 루센 등에서 옮긴 불씨를 4분 안에 노을에게.'],prog:'4분 안에 하란 노을에게.',done:['불씨가 닿았대요. 올해 축제 첫 등은 루센 불로 켠대요.'],roll:[['sc60',1],['sc30',1,.2]]},
  /* 여러 단계 */
  {id:'qt_chn1',name:'카논 서가의 빠진 쪽',lv:36,need:{type:'talk',npc:'kd_lib'},qx:true,open:()=>!!S.visitedVillages&&!!S.visitedVillages.kd_town,
    steps:[{need:{type:'talk',npc:'kd_lib'},prog:'카논 서가탑 문지기에게 묻기.',say:['빠진 쪽이요? 괘선 골목 먹이 쪽을 뜯어 먹었어요.','스물다섯쯤 잡으면 뱃속에서 나올 거예요. 그걸 장부청 오르텐에게 갖다주세요.']},
      {need:{type:'harvest',map:'kd_alley',n:25},prog:'괘선 골목에서 25마리.'},
      {need:{type:'talk',npc:'kd_orten'},prog:'카논 오르텐에게 쪽 돌려주기.',say:['이 쪽이 빠져서 장부가 셈이 안 맞았어요. 이제야 "건넴"이 맞네요.','서기한테 고맙다고 전해 주세요.']}],
    start:['카논 서가에서 장부 한 쪽이 빠졌대요. 먼저 서가탑 문지기에게 물어봐요.'],prog:'카논 서가의 빠진 쪽.',done:['쪽이 돌아왔대요. 장부는 한 쪽만 빠져도 남의 빚이 되거든요.'],roll:[['sc60',1],['sc100',1]],items:[['whet',2]]},
  {id:'qt_chn2',name:'아스 서기의 원',lv:105,need:{type:'talk',npc:'as_scribe'},qx:true,open:()=>!!S.visitedVillages&&!!S.visitedVillages.as_town,
    steps:[{need:{type:'talk',npc:'as_scribe'},prog:'아스 늙은 서기에게.',say:['원을 그리다 손이 떨려서 톱니 정원 태엽에 원 조각이 걸렸어요.','서른만 풀어 주면 조각이 떨어질 거예요. 그다음 시계지기 틱에게 보여 줘요.']},
      {need:{type:'harvest',map:'as_garden',n:30},prog:'톱니 정원에서 30마리.'},
      {need:{type:'talk',npc:'as_tick'},prog:'아스 틱에게 원 조각 보여 주기.',say:['원 조각이네요. 이걸 이으면 해가 도는 길이 돼요.','처음, 녹스, 아르타. 원은 늘 같은 데로 돌아와요.']}],
    start:['아스 늙은 서기가 원을 다 못 그렸대요. 가서 사정을 들어 봐요.'],prog:'아스 서기의 원.',done:['원이 이어졌대요. 서기가 처음으로 끝까지 그렸다네요.'],roll:[['sc30',1],['sc60',1]],items:[['bond',1]]}];
for(const o of QX1){const q=qtMake(Object.assign({npc:'qclerk'},o,{extra:o.steps?{steps:o.steps,qx:true}:{}}));q.reward.roll=o.roll;if(o.items)q.reward.items=o.items;}
qxUpgradeBoard(/^qt_/);
/* 등지기 조합장 — 날마다 사냥터가 바뀌는 반복 의뢰 */
qxRepeatSet({pre:'qr',npc:'qrepeat',lv:8,hello:'등지기 조합 장부예요. 오늘 붙은 반복 의뢰를 골라요.',fields:()=>qt1Fields(),who:'lusenfolk',whoName:'길 잃은 등지기',
  rushTo:()=>Object.keys(QX1_V).filter(k=>S.visitedVillages&&S.visitedVillages[k]).map(k=>QX1_V[k]),
  words:{gather:[['빛풀','#c8f08a'],['등 심지 풀','#ffe08a'],['소금꽃','#e8f4ff'],['젖은 장부 낱장','#d8d0c0'],['빛버섯 갓','#a8f0e0']]},
  say:{gat:['오늘 조합 등에 넣을 걸 거둬 와요. 반짝이는 자리 여덟 곳.'],tim:['사냥터가 시끄러워요. 깃발에서 시작해 60초 안에 열다섯.'],cap:['조합 기록원이 산 놈을 보고 싶대요. 약하게 만든 뒤 '+KT.use+'로 다섯.'],
    mrk:['등 빛을 핥아 간 놈들에게 빛이 묻어 있어요. 표식 붙은 놈만 여덟.'],noh:['조합 시험이에요. 한 대도 안 맞고 열 마리.'],res:['등지기 셋이 등이 꺼진 채 사냥터에 남았어요. 찾아서 돌려보내 줘요.'],
    resLines:['등이 꺼져서 길이 다 똑같아 보였어요.','기름병을 깨뜨렸어요… 고마워요.','조합장한테는 비밀로 해 줘요. 아, 이미 아는군요.'],def:['사냥터 한가운데 임시 등을 세웠어요. 40초만 지켜 줘요.'],obs:['조합 기록에 빈 장이 있어요. 잡지 말고 20초 곁에서 지켜봐요.'],
    rsh:['다른 마을 조합에 전갈 하나. 4분 안에 닿아야 해요.'],day:['오늘 반복 의뢰 세 건을 끝내면 꾸러미 하나 얹어 줄게요.'],wk:['이번 주에 반복 의뢰 열다섯 건. 다 채우면 되셈 주문서를 줄게요.']}});
function qx1Refresh(){if(S&&S.quests)qxRepeatRefresh('qr');}
{const _nt=npcTalk;npcTalk=function(id){if(id==='qrepeat')qx1Refresh();_nt(id);};}
{const _lm=loadMap;loadMap=function(id,from){qx1Refresh();_lm(id,from);};}
{const o=window.GameArt,R=id=>id==='qrepeat'?(o.has('resident_town_new1')?'resident_town_new1':'lscribe'):id;window.GameArt={...o,has:id=>o.has(R(id)),draw:(c,id,...a)=>o.draw(c,R(id),...a)};}
