/* ===== 2탄 2부 「바깥」 1~4장 (원고 13~16, 기획서 v1.5 5-2) =====
   1장 「먹지 않는 바다」: 공허 갑판 열엿새 · 기억 거품 도감(15) · 새벽에게만 오는 거품 셋 · 갑판 조우 · 란 도착.
   2장 「큰 렌즈」: 란 항구 · 호박 웅덩이 말리기 · 꽃담 합류(로스터 5) · 하제 첫 대면 · 렌즈 박자 HUD · G06.
   3장 「탑 속의 잠」: 꽃담 시점 + 손님 미루 · 39층 탑 오르기 · 바닷가 탑 구조전(16개 층 내려보내기) · B03 「탑을 먹는 고임」 · G07.
   4장 「처음 받은 자」: 기록관 도장 해독(테사 고정) · 처음 받은 자의 도장 = 끝이 벌어진 원 · 하제의 계획. */
Object.assign(NPCNAME,{haze:'하제'});
/* ---------- 1장 · 공허 갑판 ---------- */
const G21_BUB=[[14,18,'b_wave'],[22,14,'b_bell'],[30,18,'b_child'],[38,10,'s_lamp'],[46,14,'b_oar'],[54,18,'b_rain'],[60,10,'b_song'],[66,14,'b_door'],
  [72,18,'b_count'],[78,10,'s_cave'],[84,14,'b_wind'],[90,18,'b_name'],[96,14,'b_fire'],[100,18,'b_cry'],[104,10,'s_sand']];
g2Chapter({id:'g2c1',num:'2부 「바깥」 · 1장',title:'먹지 않는 바다',short:'2부 1장',prev:'g1c12',
  maps:[
    {id:'g2c1deck',name:'공허 항로 · 뼈배 갑판',cols:112,rows:24,theme:'g_voiddeck',bright:0.3,ground:20,
      plats:[[18,28,16],[40,50,16],[62,70,16],[80,90,16],[94,100,16],[34,42,12],[56,64,12],[74,82,12],[100,108,12]],climbs:[[20,16,19],[44,16,19],[64,16,19],[84,16,19],[36,12,15],[58,12,15],[76,12,15],[102,12,15]],
      props:[[6,'ship'],[30,'bone'],[52,'lamp'],[70,'bone'],[92,'lamp'],[108,'ship']],start:{c:5,r:19},bubbles:G21_BUB,
      spawns:[[26,19,'g_deckdrop'],[36,19,'g_deckdrop'],[48,19,'g_deckdrop'],[58,19,'g_deckdrop'],[68,19,'g_deckdrop'],[86,19,'g_deckdrop'],[44,15,'g_deckdrop'],[66,15,'g_deckdrop'],[86,15,'g_deckdrop']]},
    {id:'g2c1ran',name:'란 · 렌즈가 보이는 바다',cols:80,rows:22,theme:'g_ranport',bright:0.55,ground:18,safe:true,
      props:[[8,'ship'],[30,'pillar'],[50,'pillar'],[70,'lamp']],start:{c:6,r:17}}],
  beats:[
    {id:'start',when:{map:'g2c1deck'},card:true,scene:[
      ['goram','고람','여기서부터 공허다. 천 년 전에는 여기를 건너는 동안 이름을 빼앗겼다지.'],
      ['dawn','새벽','(하루가 다 가도록 아무도 이름을 잃지 않았다. 대신 배 밑 깜깜한 데서 거품들이 떠오르기 시작했다.)']],
      fn:()=>{S.g2.dayN=1;S.g2.tilt=0;},hint:'떠오르는 기억 거품에 닿으면 도감에 남는다 · 하늘의 날은 「란에 해가 멈춘 날」'},
    {id:'bub',when:{map:'g2c1deck',cond:()=>g2BubN(false)>=5},scene:[
      ['tesa','테사','이름이 없어요. 무엇인지는 남아 있는데 누구 것인지가 없어요. 받은 빛에도, 두는 빛에도 적을 수가 없어요.'],
      ['goram','고람','천 년을 먹기만 하던 놈이…… 먹은 걸 도로 내놓고 있어.']],toast:'갑판에 고임이 오른다'},
    {id:'enc',when:{map:'g2c1deck',cond:()=>g2KillsIn('g2c1deck')>=10},scene:[
      ['ina','이나','에코가 소리 두 개를 들려주겠대. 삼키는 소리랑 내쉬는 소리야. 새벽이 얼음 끝에서 기다리라고 한 그 밤부터 바뀌었어.']],hint:'새벽에게만 오는 거품이 있다 — 하얀 테두리'},
    {id:'seon',when:{map:'g2c1deck',cond:()=>g2BubN(true)>=3},flash:0.3,scene:[
      ['dawn','새벽','(루센의 첫 등대였다. 기침하는 노인이 아이의 손을 심지에 올려놓고 제 손을 포개었다. "왔구나.") 그 할아버지, 누구야?'],
      ['miru','미루','모르겠어. …아니야. 알아. 아는데, 말 안 할래. 내가 이름을 말하면 네가 그 사람 눈으로 나를 볼까 봐. 조금만 봐줘. 오늘만.'],
      ['dawn','새벽','(다른 거품에서는 어둠 속에서 작은 손이 이쪽 손을 꽉 쥐었다. "저 놓으면 안 돼요." 그 손은 차가웠다.) …미루 손이었어.'],
      ['miru','미루','바다가 남의 기억을 너한테 잘못 줬네.']]},
    {id:'cross',when:{map:'g2c1deck',x:[104,110]},go:{map:'g2c1ran',c:6,r:17},scene:[
      ['tesa','테사','내쉬는 게 아니라 건네는 건지도 몰라요. 받는 사람이 있어야 고인 게 풀린다고 배웠잖아요. 저 바다에는 천 년 동안 대답해 준 사람이 없었어요. 처음으로 누가 대답을 하니까…….']]},
    {id:'ran',when:{map:'g2c1ran',x:[30,60]},flash:0.6,scene:[
      ['dawn','새벽','(열엿새째, 뜨거운 바람이 불어왔다. 눈부시게 하얀 수평선 위로 빛기둥이 솟아, 해를 꼼짝 못 하게 붙들고 있었다.)'],
      ['miru','미루','사람들이 있어.'],
      ['dawn','새벽','(부두 끝에서 누가 작은 등불을 머리 위로 한 번 들어 올렸다. 그리고 탑 꼭대기에서, 새벽이 너무 잘 아는 색이 끈적하게 흘러내렸다.)']],finish:true}],
  finish:{coin:3200,items:[['hp3',6],['mp3',4]],sub:'공허는 먹지 않았다. 내쉬었다.',info:'기억 거품 도감 · 「란에 해가 멈춘 날」 HUD'},
  post(dt){if(M.id==='g2c1deck')S.g2.dayN=Math.max(S.g2.dayN||1,Math.min(16,1+Math.floor((g2BubN(false)+g2BubN(true))*15/15)));},
  g2after(){S.g2.dayN=16;},
  guide(st){if(M.id!=='g2c1deck')return null;if(st.b.enc&&!st.b.seon)return g2BubGuide(true);if(!st.b.bub)return g2BubGuide(false);if(st.b.seon)return {c:106,label:'란 쪽으로'};return null;}});

/* ---------- 2장 · 큰 렌즈 ---------- */
g2Chapter({id:'g2c2',num:'2부 「바깥」 · 2장',title:'큰 렌즈',short:'2부 2장',prev:'g2c1',
  maps:[
    {id:'g2c2port',name:'란 항구',cols:110,rows:24,theme:'g_ranport',bright:0.55,ground:20,
      plats:[[60,72,17],[80,92,17],[96,106,17],[66,76,13],[88,98,13]],climbs:[[64,17,19],[84,17,19],[70,13,16],[92,13,16]],
      props:[[4,'ship'],[14,'stall'],[26,'pillar'],[40,'lamp'],[52,'pillar'],[78,'stall'],[102,'lamp']],pools:[[30,34],[44,48],[86,90]],start:{c:6,r:19},
      npcs:[{id:'ranp',c:20,r:19},{id:'ranchild',c:24,r:19},{id:'g2vend4',c:10,r:19},{id:'kkotdam',c:56,r:19,after:'dry',before:'kkot'},{id:'haze',c:100,r:19,after:'hunt'},{id:'lenskeeper',c:106,r:19}],
      spawns:[[64,19,'g_portdrop'],[72,19,'g_portdrop'],[80,19,'g_portdrop'],[90,19,'g_portdrop'],[68,16,'g_portdrop'],[88,16,'g_portdrop'],[72,12,'g_portdrop'],[94,12,'g_portdrop']],
      portals:[{c:2,r:19,to:'g2f_port',label:'G06 · 란 항구 호박 둑',need:'kkot'},{c:108,r:19,to:'g2c3tower',label:'꽃담네 탑으로',needCh:'g2c2'}]}],
  beats:[
    {id:'start',when:{map:'g2c2port'},card:true,scene:[
      ['dawn','새벽','(항구는 숨이 막힐 만큼 뜨거웠다. 뼈가 앙상하게 드러난 사람들이 그릇으로 호박빛을 퍼내어 바다에 붓고 있었다.)']],hint:'부두의 뼈 홈통 (왼쪽 기둥)'},
    {id:'trough',when:{map:'g2c2port',at:{c:26,r:19,label:'뼈 홈통'}},scene:[
      ['tesa','테사','받는 사람도 없이 그냥 붓고 있어요. 저러면 안 돼요. 빛을 먹고 더 커지기만 하는데!']],hint:'호박 웅덩이 위에서 '+KT.repay+' 길게 — 웅덩이 둘을 말린다'},
    {id:'dry',when:{map:'g2c2port',cond:()=>(chs('g2c2').flags.dryN||0)>=2},scene:[
      ['ina','이나','자기들 말을 따라 해 주는 걸 처음 본 거야. (사람들이 에코의 그림자를 둘러싸고 수군거렸다.)']],toast:'꽃담이 왔다'},
    {id:'kkot',when:{map:'g2c2port',talk:'kkotdam'},scene:[
      ['kkotdam','꽃담','브란은요?'],
      ['miru','미루','다 건네고 가셨어요. 사흘 동안 에이라 사람들한테요. 얼음에 모시고 가슴에 심지를 올렸는데 불이 안 붙었어요. 남은 게 한 점도 없어서요.'],
      ['kkotdam','꽃담','알고 있었어요. 어느 날 밤에 여기가 따뜻해졌거든요. 누가 무겁지 않은 걸 가만히 얹어 주고 가는 것 같았어요. 그래서 알았어요.'],
      ['dawn','새벽','(쪽지를 내밀며) 전해 달라고 한 말이 있어. 돌려줄 것 없다고. 네 이름이라고. 내가 그냥 준 게 아니라, 걸어 준 거라고.'],
      ['kkotdam','꽃담','가지고 있어요. 봄이 오면 돌려주러 간다고 썼는데 아직 못 갔잖아요. 그러니까 그 쪽지도 아직 안 끝났어요.']],
      fn:()=>{g2Join('kkotdam');g2mGive('kkotdam','g2m_lensblade_04');g2mGive('kkotdam','g2m_lcoat_04');g2Banner('꽃담 합류 · 로스터 다섯');},
      toast:'꽃담 합류 — '+KT.g2Mates+' 「편성」에서 고른다 · 렌즈 박자 HUD',hint:'항구 동쪽 고임을 정리하자 (10) · G06 (왼쪽 끝) 열림'},
    {id:'hunt',when:{map:'g2c2port',cond:()=>g2KillSum(['g_portdrop','g_portdrop33'])>=10},scene:[
      ['kkotdam','꽃담','탑 하나가 한 가문이에요. 해가 떠나고 먹을 빛이 없어지니까, 살아남으려고 몸을 접은 거예요. 도시를 다 합치면 백만 명 가까이 된대요. 해가 머물면 하루에 한 층씩 깨어나요.']],hint:'부두 끝의 하제'},
    {id:'haze',when:{map:'g2c2port',talk:'haze'},scene:[
      ['haze','하제','해의 아이로구나. 네가 한 대답도 들었어. 기다리라고 했지. 그래서 기다렸어.'],
      ['dawn','새벽','아르타에 봄이 안 왔어요.'],
      ['haze','하제','알아. 아르타의 봄은 열엿새 늦었지. 란의 봄은 천 년 늦었어.'],
      ['haze','하제','(미루를 보며) 너는 원을 그린 사람이고. 렌즈로 봤어. 바깥의 점은 옆에 있던 사람이 찍었어. 줄도 그 사람이 그었고. 저 점이 우리구나, 했지. 그 사람은 그날 밤에 없어졌고, 너는 돌아갔어.'],
      ['miru','미루','……장부에 옮겨 그리면서 뺐어. 죽은 섬이라고 생각했어.'],
      ['haze','하제','너희 원에 우리는 없었어. 그러니까 이제, 우리 원에도 너희는 없어.']],flash:0.4,finish:true}],
  finish:{coin:3600,items:[['hp3',6],['mp3',6]],sub:'"너희의 원에 우리는 없었다. 그러니 이제 우리의 원에도 너희는 없다."',info:'꽃담 합류(로스터 5) · 란 허브 · 사냥터 G06 · 렌즈 박자'},
  g2after(){S.g2.dayN=Math.max(S.g2.dayN,16);},
  idle:{ranp:'(입을 둥글게 모았다 편다. 에코가 옆에서 따라 하자 웃는다.)',ranchild:'(빈 손바닥을 해 쪽으로 든다. 란 인사다.)',lenskeeper:'(렌즈 박자에 맞춰 가슴 빛이 돈다. 말이 없다.)'},
  guide(st){if(M.id!=='g2c2port')return null;if(st.b.trough&&!st.b.dry){const md=MAPS[M.id],dry=g2PoolF().dry||{},i=md.pools.findIndex((p,k)=>!dry[k]);if(i>=0)return {c:md.pools[i][0]+2,hold:true,label:'웅덩이 말리기'};}
    if(st.b.dry&&!st.b.kkot)return {c:56,label:'꽃담'};if(st.b.hunt&&!st.b.haze)return {c:100,label:'하제'};return null;}});
/* 란 뼈 장인 = 용병 장비 4단계(란) */
{const _nt=npcTalk;npcTalk=function(id){if(g2On()&&id==='g2vend4'){g2MateShop(S.lv>=40&&chDone('g2c8')?5:4,id);return;}_nt(id);};}

/* ---------- 3장 · 탑 속의 잠 (꽃담 시점) ---------- */
/* 39층 탑: 4칸마다 한 층. 맵 아래가 1층 */
const G23_FL=(()=>{const L=[];for(let i=0;i<17;i++){const r=69-i*4,left=i%2===0;L.push(left?[3,22,r]:[18,37,r]);}return L;})();
const G23_CLB=[[19,69,72]].concat(G23_FL.slice(0,16).map(([a,b,r],i)=>[i%2===0?20:19,r-4,r-1]));
/* 바닷가 탑(25층): 구조할 16개 층 · 고임은 아래부터 차오른다(층당 8초) */
const G23S={base:73,floors:16,rise:8};
function g23ShoreFl(i){return G23_FL[i][2];}
function g23Amber(){const f=chs('g2c3').flags;return f.amT?Math.min(G23S.floors+2,f.amT/G23S.rise):0;}
function g23On(){const st=chs('g2c3');return M.id==='g2c3shore'&&st.b.shore&&!st.b.rescued;}
defMob('g_towereat',{name:'탑을 먹는 고임',lv:31,hp:31000,atk:140,xp:3400,coin:[2000,2400],vk:'g_store3',s:2.1,spd:16,charge:0,summon:'g_towerworm',mak:420,drops:[['hp3',1],['g2m_kp_04',0.5]]});
g2Chapter({id:'g2c3',num:'2부 「바깥」 · 3장',title:'탑 속의 잠',short:'2부 3장',prev:'g2c2',pov:'kkotdam',g2party:['miru'],
  maps:[
    {id:'g2c3tower',name:'란 · 일곱째 탑 (물가에 서는 사람들)',cols:40,rows:76,theme:'g_rantower',bright:0.42,ground:73,
      plats:G23_FL.map(([a,b,r])=>[a,b,r]),climbs:G23_CLB,
      props:[[6,'pillar'],[34,'pillar']],start:{c:5,r:72},
      npcs:[{id:'ranchild',c:30,r:40},{id:'kkotmom',c:30,r:47,showIf:()=>false}],
      spawns:[[14,71,'g_towerworm'],[28,67,'g_towerworm'],[12,59,'g_towerworm'],[30,51,'g_towerworm'],[12,43,'g_towerworm'],[28,35,'g_towerworm'],[12,27,'g_towerworm'],[28,19,'g_towerworm']]},
    {id:'g2c3shore',name:'란 · 바닷가 탑 (25층)',cols:40,rows:76,theme:'g_harbor',bright:0.36,ground:73,
      plats:G23_FL.map(([a,b,r])=>[a,b,r]),climbs:G23_CLB,
      props:[[6,'pillar'],[34,'pillar']],start:{c:5,r:72}}],
  beats:[
    {id:'start',when:{map:'g2c3tower'},card:true,scene:[
      ['kkotdam','꽃담','(해가 지지 않는 란에는 아침이 없었다. 꽃담은 맨발로 가문의 탑을 올랐다. \'물가에 서는 사람들\'이라는 무늬가 새겨진 탑이었다.)']],
      hint:'꽃담 시점 — 박자(위 HUD)에 맞춰 치면 2.5배 · 위로 오른다'},
    {id:'wake',when:{map:'g2c3tower',y:42},scene:[
      ['kkotdam','꽃담','(렌즈가 천 번째로 돌자, 창 안쪽의 씨앗들이 한꺼번에 펴졌다. 수백 명이 같이 첫 숨을 들이마셨다. 천 년 만의 숨이었다.)'],
      ['kkotdam','꽃담','(우는 아이의 손을 잡았다. 뜨거웠다. 에이라에서는 늘 제 손이 너무 뜨거워 미안했다. 여기서는 미안할 필요가 없었다. 그게 이상하게 슬펐다.)']]},
    {id:'top',when:{map:'g2c3tower',y:10},scene:[
      ['miru','미루','가장 높은 탑 하나를 다 깨우려면 해가 백 날은 여기 있어야 하는 거네요. 그러면 아르타에는 백 날 동안 봄이 안 와요. 루센에서는 넬이 등잔 하나로 백 날을 더 버텨야 하고요.'],
      ['kkotdam','꽃담','여기 아이들은 천 년을 기다렸어요.'],
      ['miru','미루','내가 뺐어요. 그 사람이 찍은 점이요. 줄도. 바깥 점에서 붓이 멈췄어요. 이걸 그려 가면 사람들이 물어볼 텐데 싶었어요. 저긴 누가 있냐고.'],
      ['kkotdam','꽃담','브란한테 물어봤거든요. 이 이름은 언제 갚아야 하느냐고. 브란이 웃었어요. 이름은 갚는 게 아니래요. 부르는 거래요. …줄도 그럴 거예요. 늦게 그어도 줄이에요.'],
      ['ranchild','란 아이','(미루의 손을 잡았다가 깜짝 놀라 떼며, 란의 말로) 차가워! …따뜻하게 해 줄게.']],
      go:{map:'g2c3shore',c:5,r:72},flash:0.4},
    {id:'shore',when:{map:'g2c3shore'},scene:[
      ['kkotdam','꽃담','(바다가 온통 호박빛이었다. 버려진 빛이 떠밀려, 동쪽 끝 바닷가 탑의 바깥 계단을 한 칸씩 기어오르고 있었다.)'],
      ['miru','미루','카논에서도 저랬어요. 벼랑길을 저렇게 기어올랐어요. 빛이 모여 있는 데를 찾아서. …어서 내려보내야 해요!']],
      fn:()=>{const f=chs('g2c3').flags;f.amT=0;f.saved=0;f.lost=0;},hint:'층마다 '+KT.repay+' 길게 = 깨워서 내려보내기 · 호박빛이 아래부터 차오른다 (실패는 없다)'},
    {id:'rescued',when:{map:'g2c3shore',cond:()=>{const f=chs('g2c3').flags;return (f.saved||0)+(f.lost||0)>=G23S.floors;}},scene:[
      ['kkotdam','꽃담','(바깥 계단은 하나뿐이었다. 호박빛은 아직 자는 위층의 창들까지 하나도 남기지 않고 덮었다.)']]},
    {id:'boss',when:{map:'g2c3shore',x:[2,38]},boss:{mob:'g_towereat',c:30,r:72},scene:[
      ['kkotdam','꽃담','탑이… 탑이 기울어요!']],
      after:[
      ['kkotdam','꽃담','(탑이 천천히 무너졌다. 도시 사람들의 가슴속 빛이 한 박자 멈췄다. 꼭대기의 렌즈는 멈추지 않았다. 다시 한 바퀴를 돌았다.)']],finish:true}],
  finish:{coin:4200,items:[['hp3',8],['mp3',6],['g2m_ex_kkot1',1]],sub:'바닷가 탑은 위에서부터 무너졌다.',info:'꽃담 시점 · B03 · 사냥터 G07 (란 항구 → 탑 아래층)'},
  spots(st){if(M.id!=='g2c3shore'||!st.b.shore||st.b.rescued)return [];const a=g23Amber();const L=[];
    for(let i=0;i<G23S.floors;i++){if(i<Math.floor(a))continue;const fl=G23_FL[i];L.push({id:'fl'+i,c:i%2===0?8:32,r:g23ShoreFl(i)-1,sec:0.5,cost:0.6,label:(i+1)+'층',
      done:f=>{f.saved=(f.saved||0)+1;g2Banner((i+1)+'층 사람들이 계단으로 내려간다 ('+f.saved+'/'+G23S.floors+')');}});}return L;},
  post(dt){if(!g23On()||S.state!=='play')return;const f=chs('g2c3').flags;f.amT=(f.amT||0)+dt;const a=Math.floor(g23Amber());
    for(let i=0;i<Math.min(a,G23S.floors);i++){const hd=f.hd||{};if(!hd['fl'+i]){f.hd=f.hd||{};f.hd['fl'+i]=1;f.lost=(f.lost||0)+1;g2Banner((i+1)+'층이 잠겼다 — 미루가 몇을 업고 내려온다');}}
    const ay=(G23S.base-a*4)*TS;if(P.y+P.h>ay+4){const ch=C.seon;ch.L=Math.max(0,ch.L-Lmx(ch)*0.04*dt);}},
  things(cam){if(M.id!=='g2c3shore'||!chs('g2c3').b.shore)return;const a=g23Amber(),Y=Math.round((G23S.base-a*4)*TS-cam.y);g.fillStyle='rgba(255,170,60,0.32)';g.fillRect(0,Y,UW,Math.max(0,G23S.base*TS-cam.y-Y+40));
    g.fillStyle='rgba(255,220,140,0.7)';for(let x=0;x<UW;x+=7)g.fillRect(x,Y+Math.round(Math.sin(S.time*3+x*0.2)*1.5),4,1);},
  hud(){if(!g23On())return;const f=chs('g2c3').flags;otxt('내려보낸 층 '+(f.saved||0)+' · 잠긴 층 '+(f.lost||0)+' / '+G23S.floors,480,88,14,'#ffe2a6','#000000','center','800');},
  guide(st){if(M.id==='g2c3tower'){if(!st.b.wake)return {c:10,r:41,label:'위로'};if(!st.b.top)return {c:10,r:9,label:'꼭대기 창'};}if(g23On())return g2SpotGuide(st);return null;}});

/* ---------- 4장 · 처음 받은 자 (테사 고정) ---------- */
function g24Read(){const f=chs('g2c4').flags,n=f.rd||0;const Q=[
  ['tesa','테사','(레나 공책. 왼쪽에 란 글자, 오른쪽에 에이라 말. 물음표가 많다.) 문 위의 동그라미부터요. 동그라미 하나는—',[['해',0],['가문',1],['사람 하나',0]],'아니에요. 탑마다 동그라미가 하나씩이에요. 탑이 곧 집안이니까.'],
  ['haze','하제','동그라미 안의 줄은.',[['사람 수',1],['층 수',0],['갚은 빚',0]],'층은 동그라미로 센다. 줄은 아니다.'],
  ['tesa','테사','동그라미 바깥에 붙은 줄은요. 짧은 것, 긴 것.',[['들고 남 — 시집 장가, 배에 실려 나간 아이',1],['죽은 사람',0],['깬 층',0]],'아니요. 꽃담 씨네 도장 바깥에 짧은 줄이 하나 있어요. 꽃담 씨가 배에 실려 나간 해예요.'],
  ['ina','이나','그럼 이건. 닫힌 원을 가로지르는 줄.',[['건넨다',0],['잠든다',0],['묶음 — 아르타 말로 「빌린다」',1]],'(에코가 아르타 장부청 서기의 목소리로 「빌린다」를 읽는다.) …봐. 같은 모양이야.']];
  if(n>=Q.length){f.read=1;return;}const [who,nm,q,ops,bad]=Q[n];
  talk(who,nm,[q],ops.map(([l,ok])=>({label:l,good:!!ok,fn:()=>{if(ok){f.rd=n+1;floats.push({x:P.x+5,y:P.y-20,t:'도장 해독 '+(n+1)+'/4',life:1,col:'#ffe08a'});g24Read();}else talk(who,nm,[bad],null,g24Read);}})));}
g2Chapter({id:'g2c4',num:'2부 「바깥」 · 4장',title:'처음 받은 자',short:'2부 4장',prev:'g2c3',
  g2party:()=>['tesa'].concat((S.g2.party||[]).filter(x=>x!=='tesa'&&MATES[x]&&!MATES[x].guest)).slice(0,3),
  maps:[
    {id:'g2c4archive',name:'란 · 기록관 (렌즈 탑 밑)',cols:100,rows:30,theme:'g_archive',bright:0.36,ground:26,
      plats:[[14,26,23],[34,46,23],[56,68,23],[76,88,23],[24,36,19],[50,62,19],[72,84,19],[38,48,15],[62,72,15]],climbs:[[16,23,25],[40,23,25],[60,23,25],[80,23,25],[28,19,22],[54,19,22],[76,19,22],[42,15,18],[66,15,18]],
      props:[[6,'shelf'],[20,'shelf'],[32,'pillar'],[48,'shelf'],[70,'pillar'],[86,'shelf'],[96,'pillar']],start:{c:4,r:25},
      npcs:[{id:'haze',c:90,r:25,after:'bottom'}],
      spawns:[[22,25,'g_towerworm'],[36,25,'g_towerworm36'],[52,25,'g_towerworm'],[66,25,'g_towerworm36'],[30,18,'g_towerworm'],[58,18,'g_towerworm36'],[44,14,'g_towerworm36']]}],
  beats:[
    {id:'start',when:{map:'g2c4archive'},card:true,scene:[
      ['dawn','새벽','(그날 하제는 동그라미를 그리지 않았다.) 세고 있어요?'],
      ['haze','하제','그래. 여기 몇 명이 자고 있었는지. 아홉 층까지는 알아. 그 위는 몰라. 그 위를 세던 사람이 이 탑에서 자고 있었으니까.'],
      ['haze','하제','(새벽의 손바닥에 그려진 벌어진 원을 오래 보다가) …따라와. 같은 게 있어. 기록관 벽에, 아무도 못 읽는 자리에.']],hint:'레나의 공책을 펼치자 (테사 곁)'},
    {id:'note',when:{map:'g2c4archive',at:{c:12,r:25,label:'레나의 공책'}},fn:()=>g24Read()},
    {id:'read',when:{map:'g2c4archive',cond:()=>!!chs('g2c4').flags.read},scene:[
      ['tesa','테사','이거 장부예요. 전부 다요. 왼쪽이 받은 것, 오른쪽이 나간 것. 칸 나누는 법이 우리 집 창고 장부랑 똑같아요!'],
      ['haze','하제','우리는 이걸 \'묶음\'이라고 불러. 무슨 뜻인지는 몰라. 소리만 남았어.'],
      ['echo','에코','빌린다.'],
      ['tesa','테사','그럼 이 벽이 전부……. 빛을 빌린 기록이네요.']],hint:'벽을 따라 맨 아래로 (오른쪽 끝) · 벌레 고임을 정리하자'},
    {id:'clear',when:{map:'g2c4archive',cond:()=>g2KillsIn('g2c4archive')>=8},toast:'맨 아래 벽이 보인다'},
    {id:'bottom',when:{map:'g2c4archive',x:[84,96]},flash:0.5,scene:[
      ['haze','하제','처음 받은 자의 도장이야. 끝이 벌어진 원, \'건넴\'이야. 그런데 그 사람은 사흘을 못 잤어. 그냥 받은 거니까. 언제 도로 가져갈지도 모르는 거잖아. 나흘째 밤에 여기 줄을 그어서 틈을 막았어.'],
      ['haze','하제','백 년이 지나도 \'처음\'은 받으러 오지 않았어. 그게 더 무서웠대. 받으러 안 오면 빌린 게 아니니까. 그래서 법을 하나 더 만들었어. 빌리는 쪽은 이름을 하나 맡긴다. \'처음\'에.'],
      ['tesa','테사','그러면 \'처음\'은 한 번도 빌려준 적이 없는 거네요. 그냥 준 거네요. 그게 돌고 돌아서 우리 집 장부가 되고, 창고에 등잔이 천삼백 개 쌓이고, 아버지 손끝이…….'],
      ['miru','미루','나만 뺀 게 아니었네. 무서우면 다들 그러는구나.']]},
    {id:'plan',when:{map:'g2c4archive',talk:'haze'},scene:[
      ['haze','하제','(렌즈를 기울여 하얀 세계를 비추며) 아무도 없어. 죽은 세계야. 여기는 아직 못 깨어난 사람이 육십만이야. 다 깨어나면 렌즈를 닫을 거야.'],
      ['dawn','새벽','그러면 아르타에는 다시는 봄이 안 와요. 녹스 들판도 죽고요.'],
      ['haze','하제','알아. 너희가 천 년 동안 우리를 알았던 만큼은 알아.'],
      ['haze','하제','해가 여기 있으면 너는 안 없어져. 해가 다시 돌아서 저 기둥 앞을 지나가면, 그때는 어떻게 될 것 같아? …아무도 없는 데로 해를 돌려보내는 건 건네는 게 아니야. 그냥 쏟아 버리는 거지.']],finish:true}],
  finish:{coin:4600,items:[['hp3',8],['mp3',8],['g2m_kp_04',1]],sub:'처음은 건넸다. 처음 받은 자가 나흘째 밤에 틈을 막았다.',info:'도장 해독 · 처음 받은 자의 도장'},
  g2after(){S.g2.dayN=Math.max(S.g2.dayN,18);},
  guide(st){if(M.id!=='g2c4archive')return null;if(!st.b.note)return {c:12,label:'레나의 공책'};if(st.b.read&&st.b.clear&&!st.b.bottom)return {c:90,label:'맨 아래 벽'};if(st.b.bottom&&!st.b.plan)return {c:90,label:'하제'};return null;}});
