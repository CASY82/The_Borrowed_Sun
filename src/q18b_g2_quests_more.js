/* 2탄 서브 퀘스트 더하기 — 되셈회 의뢰 서기(g2qclerk)에 새 유형 의뢰 11건 + G01 「되셈회 반복 장부지기」(g2qrepeat) 반복 의뢰 11종.
   엔진은 p9zy3_quest_more(공용). id는 2탄 qAvail 규칙(/^g2/)을 따른다. 2026-12-11 사용자 요청. */
LOOK.g2qrepeat=LOOK.g2vend2||LOOK.g2scribe||LOOK.scribe;NPCNAME.g2qrepeat='되셈회 반복 장부지기';
if(MAPS.g1c2rocks&&!MAPS.g1c2rocks.npcs.some(n=>n.id==='g2qrepeat')){let c=24;while(MAPS.g1c2rocks.npcs.some(o=>Math.abs(o.c-c)<3))c+=3;MAPS.g1c2rocks.npcs.push({id:'g2qrepeat',c,r:24});}
const QX2=[
  /* 표식 사냥 */
  {id:'g2t_mrk1',name:'호박 둑의 굳은 빛',lv:20,span:25,need:{type:'mark',map:'g2f_gold',n:8,k:3},
    start:['호박 둑 고임 몇이 쏟은 빛을 먹고 호박빛으로 굳었어요. 빛이 비치는 놈만 골라 풀어 줘요.','고임은 받는 사람이 없는 빛을 먹고 커져요. 굳은 놈부터 치워야 해요.'],prog:'호박빛 표식 고임 8.',done:['굳은 빛이 풀렸어요. 테사가 「건넨 빛」 칸에 여덟 줄을 적었대요.'],roll:[['sc60',1],['sc100',1]]},
  {id:'g2t_mrk2',name:'요람 하늘의 늦은 별',lv:50,need:{type:'mark',map:'g2f_sky',n:10,k:3},
    start:['요람 하늘에 늦게 뜬 별빛을 삼킨 놈들이 있어요. 별빛이 새어 나오는 놈만 열.'],prog:'별빛 표식 10.',done:['별이 제자리에 떴어요. 하늘도 장부처럼 한 칸씩 늦게 맞아요.'],roll:[['sc60',1],['sc30',1,.2]],items:[['shard',1]]},
  /* 흠 없이 */
  {id:'g2t_noh1',name:'기름 바다 맨손 건너기',lv:47,need:{type:'nohit',map:'g2f_oil',n:12},
    start:['기름 바다에서는 한 번 미끄러지면 끝이래요. 한 대도 안 맞고 열둘. 렌즈지기 시험이에요.'],prog:'맞지 않고 12마리.',done:['렌즈지기들이 고개를 끄덕였어요. 가슴 렌즈가 한 번 돌았대요.'],roll:[['sc60',1]],items:[['glow',1]]},
  {id:'g2t_noh2',name:'눈 벌판 발자국 하나',lv:100,need:{type:'nohit',map:'g2f_w18',n:15},
    start:['에이라 사람들은 눈 벌판을 걸을 때 발자국을 하나만 남긴대요. 맞지 않고 열다섯이면 요르가 인정한대요.'],prog:'맞지 않고 15마리.',done:['요르가 손가락 셋으로 엄지를 세웠어요. 그게 최고래요.'],roll:[['sc30',1],['sc60',1]]},
  /* 구조 */
  {id:'g2t_res1',name:'수로에 숨은 넬네 아이들',lv:4,span:20,need:{type:'rescue',map:'g2f_canal',n:3,who:'nelkid',whoName:'넬네 아이',lines:['숨바꼭질이었는데 아무도 안 찾으러 왔어요!','고임 방울이 무서워서 못 나왔어요.','새벽 언니다! 빈손이어도 괜찮아요.']},
    start:['넬네 딸들이 뒷수로에서 숨바꼭질하다 안 나와요. 물음표가 뜬 데를 뒤져 셋 다 찾아 줘요.'],prog:'넬네 아이 셋 찾기.',done:['셋 다 찾았어요. 넬이 "빈손 아니어도 돌아와"라고 또 말하더래요.'],roll:[['sc100',2]],items:[['whet',1]]},
  {id:'g2t_res2',name:'죽은 섬의 렌즈공들',lv:41,need:{type:'rescue',map:'g2f_dead',n:3,who:'lenskeeper',whoName:'렌즈공',lines:['렌즈가 멈추니까 가슴 빛도 멈췄어요…','하제가 떠난 뒤로 이 섬엔 아무도 안 와요.','큰 렌즈 소리가 들려요. 누가 기다리고 있대요.']},
    start:['죽은 섬에 렌즈공 셋이 남았대요. 렌즈가 멈춰 길을 잃었어요. 찾아서 데려와요.'],prog:'렌즈공 셋 찾기.',done:['렌즈공들이 돌아왔어요. 란의 노래 네 음을 흥얼거리면서요.'],roll:[['sc60',1],['sc100',1]],items:[['shard',2]]},
  {id:'g2t_res3',name:'소금 협곡의 우편꾼들',lv:115,need:{type:'rescue',map:'g2f_w19',n:3,who:'ranp',whoName:'우편꾼',lines:['소금바람에 편지가 다 날아갔어요. 아니, 하나는 남았네요.','이 편지는 꼭 닿아야 해요. 받는 사람이 있으니까.','고르딘까지 혼자 갈 수 있을 줄 알았어요.']},
    start:['고르딘 소금 협곡에 우편꾼 셋이 갇혔어요. 바람 잦아든 틈에 찾아 줘요.'],prog:'우편꾼 셋 찾기.',done:['편지들이 다시 길을 떠났어요. 받는 사람이 있는 말은 고임이 못 먹어요.'],roll:[['sc30',1],['sc60',1]],items:[['bond',1]]},
  /* 급한 전갈 */
  {id:'g2t_rsh1',name:'이렌 기록원에게 급한 장부',lv:13,span:25,need:{type:'rush',to:'g2rec03',sec:240,say:['늦지 않았어요! 웅덩이 고임이 이 장부 이름을 먹기 전에 왔네요.']},
    start:['이렌 앞바다 웅덩이 기록원에게 장부 한 장. 4분 안에요. 늦으면 그 이름은 고임 쪽으로 넘어가요.'],prog:'4분 안에 이렌 기록원에게.',done:['제때 닿았대요. 이름 하나가 고임에서 빠졌어요.'],roll:[['sc60',1]],items:[['glow',1]]},
  {id:'g2t_rsh2',name:'란 항구에 렌즈 기름',lv:29,need:{type:'rush',to:'g2rec06',sec:240,say:['렌즈 기름이다! 오늘 밤 큰 렌즈가 멈추지 않겠어요.']},
    start:['란 항구 기록원에게 렌즈 기름을 급히. 4분. 큰 렌즈가 멈추면 해도 덜 당겨져요.'],prog:'4분 안에 란 항구 기록원에게.',done:['큰 렌즈가 오늘도 돌았대요.'],roll:[['sc60',1],['sc30',1,.2]]},
  /* 여러 단계 */
  {id:'g2t_chn1',name:'포리의 할머니 겔다',lv:9,span:25,need:{type:'talk',npc:'pori'},
    steps:[{need:{type:'talk',npc:'pori'},prog:'뒷수로 포리에게 묻기.',say:['할머니가 대서고에 장부 보러 가서 안 와요.','서고 아래 먹물 고임이 할머니 등을 꺼뜨렸을지도 몰라요. 스물만 치워 주세요.']},
      {need:{type:'harvest',map:'g2f_stack',n:20},prog:'대서고 아래에서 20마리.'},
      {need:{type:'talk',npc:'gelda'},prog:'대서고 겔다에게.',say:['포리가 보냈어요? 장부를 다 읽느라 해가 늦은 줄도 몰랐네.','341명 이름 중에 우리 영감 이름도 있더구나. 테사가 건넨 빛 칸에.']}],
    start:['잉크골 아이 포리가 할머니를 찾아요. 먼저 포리에게 가 봐요.'],prog:'포리의 할머니 겔다.',done:['겔다가 집에 왔대요. 포리가 장부 칸 그리는 법을 배운대요.'],roll:[['sc100',2],['sc60',1]],items:[['whet',2]]},
  {id:'g2t_chn2',name:'렌즈지기의 작은 렌즈',lv:31,need:{type:'talk',npc:'lenskeeper'},
    steps:[{need:{type:'talk',npc:'lenskeeper'},prog:'란 항구 렌즈지기에게.',say:['아이들 연습용 작은 렌즈를 바닷가 탑에 두고 왔어요.','탑 아래 놈들이 렌즈 빛을 쪼아요. 스물다섯 치우고 탑 아이에게 받아 와요.']},
      {need:{type:'harvest',map:'g2f_tower',n:25},prog:'바닷가 탑에서 25마리.'},
      {need:{type:'talk',npc:'ranchild'},prog:'탑 아이에게 작은 렌즈 받기.',say:['이거요? 제가 지키고 있었어요. 가슴 빛이랑 같이 돌아요, 보세요.']}],
    start:['란 렌즈지기가 부탁이 있대요. 항구로 가 봐요.'],prog:'렌즈지기의 작은 렌즈.',done:['작은 렌즈가 돌아왔어요. 란 아이들이 다시 렌즈 돌리는 걸 배운대요.'],roll:[['sc60',1],['sc30',1,.25]],items:[['bond',1]]}];
for(const o of QX2){const q=qtMake(Object.assign({npc:'g2qclerk',hello:'되셈회 의뢰 게시판이에요. 사냥터마다 의뢰가 붙어요.'},o,{extra:o.steps?{steps:o.steps,qx:true}:{}}));q.reward.roll=o.roll;if(o.items)q.reward.items=o.items;}
qxUpgradeBoard(/^g2t_/);
/* 되셈회 반복 장부지기 */
const QX2_TO=['g2rec02','g2rec03','g2rec04','g2rec05','g2rec06','g2rec07','g2rec08','g2rec09','g2rec10','g2rec11','g2rec12','g2rec13','g2rec14','g2rec15'];
qxRepeatSet({pre:'g2u',npc:'g2qrepeat',lv:3,hello:'되셈회 반복 장부예요. 날마다 사냥터가 바뀌어요.',fields:()=>qt2Fields(),who:'nelkid',whoName:'길 잃은 루센 사람',
  rushTo:()=>QX2_TO.filter(id=>{const m=Object.keys(MAPS).find(k=>(MAPS[k].npcs||[]).some(n=>n.id===id));return m&&g2FieldOpen(m);}),
  words:{gather:[['소금꽃','#e8f4ff'],['호박빛 조각','#ffc860'],['젖은 장부 낱장','#d8d0c0'],['빛산호 부스러기','#ff9ab0'],['메아리 거품','#c8e0ff']]},
  say:{gat:['되셈회 등에 넣을 걸 거둬 와요. 반짝이는 자리 여덟 곳.'],tim:['고임이 불어나요. 깃발에서 60초 안에 열다섯.'],cap:['되셈회 연구자가 산 고임을 보고 싶대요. 약하게 만들어 '+KT.use+'로 다섯.'],
    mrk:['쏟은 빛을 먹은 놈들은 빛이 비쳐요. 표식 붙은 놈만 여덟.'],noh:['되셈회 셈지기 시험이에요. 한 대도 안 맞고 열.'],res:['루센 사람 셋이 사냥터에서 길을 잃었대요. 찾아서 돌려보내요.'],
    resLines:['해가 깜빡이는 사이에 길을 잃었어요.','등 하나만 있으면 됐는데…','새벽이다. 고마워, 정말.'],def:['사냥터 한가운데 쉼 등을 세웠어요. 40초만 지켜요.'],obs:['되셈회 기록에 빈칸이 있어요. 잡지 말고 20초 곁에서 지켜봐요.'],
    rsh:['기록원 한 사람에게 급한 장부 한 장. 4분 안에요.'],day:['오늘 반복 의뢰 셋을 끝내면 꾸러미 하나 얹어 줄게요.'],wk:['이번 주 반복 의뢰 열다섯. 다 채우면 되셈 주문서. 우리 이름 그대로죠.']}});
function qx2Refresh(){if(S&&S.quests&&S.g2&&g2On())qxRepeatRefresh('g2u');}
/* 2탄 장 대사 래퍼(q7f·q15c)가 먼저 가로채지 않게 맨 바깥에서 전갈·단계 대화를 먼저 본다 */
{const _nt=npcTalk;npcTalk=function(id){if(id==='g2qrepeat')qx2Refresh();if(qxTalk(id))return;_nt(id);};}
{const _lm=loadMap;loadMap=function(id,from){qx2Refresh();_lm(id,from);};}
/* 받은 의뢰의 사냥터를 지도 「사냥터」 탭에 연다 */
{const _qa=qAccept;qAccept=function(qid){_qa(qid);if(!g2On()||!/^g2(t|u)_/.test(qid)||!qActive(qid))return;S.g2.fvis=S.g2.fvis||{};const q=QUESTS[qid];for(const st of qSteps(q))for(const m of qt2Maps(Object.assign({},st.need,{to:st.need.to||st.need.npc})))S.g2.fvis[m]=1;};}
/* 오늘·이번 주 장부 셈 저장 */
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();o.qrw=S.qrw||null;return o;};}
{const _ct=g2Continue;g2Continue=function(o){_ct(o);S.qrw=(o&&o.qrw)||{};};}
{const o=window.GameArt,R=id=>id==='g2qrepeat'?(o.has('g2vend2')?'g2vend2':o.has('g2scribe')?'g2scribe':'lscribe'):id;window.GameArt={...o,has:id=>o.has(R(id)),draw:(c,id,...a)=>o.draw(c,R(id),...a)};}
