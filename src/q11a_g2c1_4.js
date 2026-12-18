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
      ['dawn','새벽','(원 밖. 뼈배가 엷은 빛으로 제 밑에 바닥을 만들며 공허 위를 건넌다. 열엿새가 걸린다고 고람이 말했다.)'],
      ['goram','고람','배가 길을 깐다. 뼈가 기억하는 길이야. 우리는 그 위를 걷기만 하면 돼.'],
      ['ina','이나','(배 밖을 본다.) 이상해. 공허가 이름을 안 먹어. 대신 뭘 올려 보내.'],
      ['dawn','새벽','(공허 바닥에서 둥근 거품이 떠오른다. 알밤만 한 것, 주먹만 한 것, 사람 머리만 한 것.)'],
      ['tesa','테사','먹은 것들이에요. 장부에 없는 것들.'],['echo','에코','(거품이 터질 때마다 그 소리를 따라 한다. 파도. 종. 웃음.)']],
      fn:()=>{S.g2.dayN=1;S.g2.tilt=0;},hint:'떠오르는 기억 거품에 닿으면 도감에 남는다 · 하늘의 날은 「란에 해가 멈춘 날」'},
    {id:'bub',when:{map:'g2c1deck',cond:()=>g2BubN(false)>=5},scene:[
      ['ina','이나','에이라의 그 밤 이후로 공허 소리가 달라졌어. 전에는 먹는 소리였는데, 지금은… 내쉬는 소리야.'],
      ['tesa','테사','(장부를 펴다가 만다.) 건네는 걸지도 몰라요. 받을 사람이 없어서 그냥 올려 보내는.'],
      ['echo','에코','(주인 없는 거품이 터지고 가라앉는다. 에코가 그 소리를 한 번 더 낸다. 아무도 대답하지 않는다.)']],toast:'갑판에 고임이 오른다'},
    {id:'enc',when:{map:'g2c1deck',cond:()=>g2KillsIn('g2c1deck')>=10},scene:[
      ['goram','고람','(뱃전에 붙은 마지막 방울을 망치로 떨군다.) 좁은 갑판에서는 서는 자리가 싸움이다. 앞에 설 사람, 옆에 설 사람.'],
      ['miru','미루','(새벽의 손바닥을 본다.) 숯 원, 아직 있네.']],hint:'새벽에게만 오는 거품이 있다 — 하얀 테두리'},
    {id:'seon',when:{map:'g2c1deck',cond:()=>g2BubN(true)>=3},flash:0.3,scene:[
      ['dawn','새벽','(손바닥의 숯 원 안으로 거품 셋이 들어왔다. 첫째: 루센의 첫 등대. 기침하는 노인의 데인 손. "왔구나." 포갠 두 손 사이에서 불이 켜진다.)'],
      ['dawn','새벽','(둘째: 어둠 속의 아이 손. 차갑고 작은 손이 꽉 쥔다. "나 놓으면 안 돼.")'],
      ['dawn','새벽','(셋째: 하얀 모래에 그린 원. 원 밖의 점까지 선을 긋는 아이 손.)'],
      ['dawn','새벽','미루. 어두운 데서 누가 내 손을 잡았어. 차가운 손.'],['miru','미루','…모르겠어.'],
      ['dawn','새벽','(미루는 알고 있었다. 새벽도 그걸 알았다. 셋째 거품 얘기는 하지 않았다.)']]},
    {id:'cross',when:{map:'g2c1deck',x:[104,110]},go:{map:'g2c1ran',c:6,r:17},scene:[
      ['goram','고람','열엿새. 다 왔다.']]},
    {id:'ran',when:{map:'g2c1ran',x:[30,60]},flash:0.6,scene:[
      ['dawn','새벽','(뜨거운 바람. 수평선에 탑 꼭대기만 한 렌즈가 천천히 돈다. 거대한 물방울 속에 작은 해가 들어 있다.)'],
      ['dawn','새벽','(해안을 따라 탑이 수십 개. 아래층만 밝다. 부두에 렌즈지기의 뼈배 세 척.)'],
      ['ina','이나','저기. 등.'],['dawn','새벽','(부두 끝에서 누군가 등잔을 흔든다. 세 번, 쉬고, 세 번.)'],['miru','미루','꽃담이야.'],
      ['tesa','테사','(렌즈를 본다.) …넘치고 있어요. 호박빛이.']],finish:true}],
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
      ['dawn','새벽','(란 항구는 숨이 막힐 만큼 뜨거웠다. 렌즈 탑에서 부두까지 뼈 홈통이 이어져, 끈적하고 묵직한 호박빛이 천천히 흘러내려 온다.)'],
      ['dawn','새벽','(사람들이 뼈 그릇으로 그 빛을 퍼서 바다에 붓는다. 바다 위에 호박빛이 넓게 퍼져 있다.)'],
      ['ranp','란 사람','(입술을 둥글게 모았다가 편다. 말이다. 바짝 마르고 햇빛에 탄 얼굴, 가슴에서 렌즈와 같은 빠르기로 도는 빛.)'],
      ['echo','에코','(란 말을 그대로 따라 한다. 란 사람이 놀라서 웃는다.)'],
      ['tesa','테사','받는 사람 없이 붓고 있어요. 그러면 커지기만 해요. 아르타에서 봤어요.']],hint:'부두의 뼈 홈통 (왼쪽 기둥)'},
    {id:'trough',when:{map:'g2c2port',at:{c:26,r:19,label:'뼈 홈통'}},scene:[
      ['ina','이나','(홈통 아래 웅덩이를 본다.) 밟으면 빛이 새. 새벽은 더 그래. 새벽은 해의 빛으로 된 아이니까.'],
      ['miru','미루','받는 쪽이 생기면 고임은 풀려. 1부에서 배웠잖아. 웅덩이 위에서 길게 건네 봐.']],hint:'호박 웅덩이 위에서 R 길게 — 웅덩이 둘을 말린다'},
    {id:'dry',when:{map:'g2c2port',cond:()=>(chs('g2c2').flags.dryN||0)>=2},scene:[
      ['dawn','새벽','(웅덩이가 말랐다. 그 자리의 판자가 따뜻하다.)'],
      ['kkotdam','꽃담','(부두 끝에서 맨발로 뛰어온다.) 새벽 씨!']],toast:'꽃담이 왔다'},
    {id:'kkot',when:{map:'g2c2port',talk:'kkotdam'},scene:[
      ['kkotdam','꽃담','(에이라 말투 그대로.) 브란 씨가 건넨 빛을 공허 너머에서 느꼈어요. 여기가— (가슴을 짚는다.) 여기가 따뜻해졌어요.'],
      ['dawn','새벽','쪽지, 아직 갖고 있어. "돌려주러 올게요. 봄이 오면."'],['kkotdam','꽃담','계속 갖고 있어요. 봄이 아직 안 왔으니까.'],
      ['ranp','란 사람','(꽃담을 란 이름으로 부른다.)'],['kkotdam','꽃담','(그쪽으로 돌아보고 대답한다. 새벽이 "꽃담" 하고 부르자 그쪽으로도 대답한다.) 둘 다 제 이름이에요.'],
      ['kkotdam','꽃담','같이 갈게요. 저는 렌즈지기 집안 아이라 박자를 알아요. 박자에 맞추면 두 배로 들어가요.']],
      fn:()=>{g2Join('kkotdam');g2mGive('kkotdam','g2m_lensblade_04');g2mGive('kkotdam','g2m_lcoat_04');g2Banner('꽃담 합류 · 로스터 다섯');},
      toast:'꽃담 합류 — H 「편성」에서 고른다 · 렌즈 박자 HUD',hint:'항구 동쪽 고임을 정리하자 (10) · G06 (왼쪽 끝) 열림'},
    {id:'hunt',when:{map:'g2c2port',cond:()=>g2KillSum(['g_portdrop','g_portdrop33'])>=10},scene:[
      ['kkotdam','꽃담','항구 고임은 풀리면 둘로 나뉘어요. 작은 쪽까지 다 받아 줘야 해요.'],
      ['kkotdam','꽃담','(목소리를 낮춘다.) …셈지기가 오셨어요.']],hint:'부두 끝의 하제'},
    {id:'haze',when:{map:'g2c2port',talk:'haze'},scene:[
      ['haze','하제','(젊지만 몹시 지친 얼굴. 맨발. 뼈 판에 줄과 동그라미를 긁고 있다. 가슴의 빛이 렌즈보다 한 박자 먼저 돈다.)'],
      ['haze','하제','렌즈로 봤다. 모래에 그린 원. 그리고 바깥의 점. 열다섯 해 전이다. 그때부터 기다렸다.'],
      ['miru','미루','(얼굴이 굳는다.) 그건 내가 그린 거야.'],['haze','하제','알고 있다. 그 점이 란이다. 너희 원에는 없던 자리.'],
      ['haze','하제','나는 렌즈지기였다. 지금은 마지막 셈지기다. 해가 머무는 날마다 한 층씩 깬다. 열엿새. 열여섯 층.'],
      ['haze','하제','란의 봄은 천 년 늦었다.'],['dawn','새벽','해를 돌려줘요. 아르타에 봄이 안 와요.'],
      ['haze','하제','(일어선다.) 너희 원에 우리가 없었다. 그러니 이제 우리 원에 너희가 없다.']],flash:0.4,finish:true}],
  finish:{coin:3600,items:[['hp3',6],['mp3',6]],sub:'"너희의 원에 우리가 없었다. 그러니 이제 우리의 원에도 너희는 없다."',info:'꽃담 합류(로스터 5) · 란 허브 · 사냥터 G06 · 렌즈 박자'},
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
      ['kkotdam','꽃담','(꽃담의 눈으로.) 부두에서 일곱째 탑. 서른아홉 층. 문 위 도장은 동그라미에 세 획 — \'물가에 서는 사람들\'. 우리 집안이에요.'],
      ['kkotdam','꽃담','렌즈가 천 바퀴 돌면 하루예요. 셈지기가 판에 원을 하나 그리면 한 층이 깨요.'],
      ['miru','미루','(호박빛에 젖은 발목으로 계단을 오른다.) 뜨거워. 루센 모래 같아.'],
      ['kkotdam','꽃담','엄마는 31층, 아빠는 33층이에요. 아빠는 보름 더 걸려요. 가장 높은 탑은 백 층이 넘어요. 백 날이에요.']],
      hint:'꽃담 시점 — 박자(위 HUD)에 맞춰 치면 2.5배 · 위로 오른다'},
    {id:'wake',when:{map:'g2c3tower',y:42},scene:[
      ['kkotdam','꽃담','(벽 속 뼈 관으로 빛이 오른다. 씨앗이 접힌 종이처럼 펼쳐져 사람이 된다. 첫 숨. 기침.)'],
      ['ranchild','란 아이','(다섯 살쯤. 옆 칸은 처음부터 비어 있다.) …엄마.'],
      ['kkotdam','꽃담','(아이의 뜨거운 손을 잡는다.) 엄마는 곧 와. 해가 오고 있어.'],
      ['ranchild','란 아이','(미루의 찬 손을 만진다.) 차가워. (다시 꼭 쥔다.) …따뜻하게 해 줄게.'],
      ['miru','미루','(웃는다. 손을 빼지 않는다.) …아르타는 백 날 동안 봄이 없어.'],['kkotdam','꽃담','(화내지 않는다. 자기 쪽 셈을 읽을 뿐이다.) 여기 아이들은 천 년을 기다렸어요.']]},
    {id:'top',when:{map:'g2c3tower',y:10},scene:[
      ['miru','미루','(꼭대기 창 앞. 숨을 고른다.) 꽃담. 하나 말할게. 모래 원 밖의 점에서 원까지 줄을 그은 거. 그거 내가 안 그었어.'],
      ['kkotdam','꽃담','그럼 누가요?'],['miru','미루','세온이. 나는 점만 찍었어. 이어 준 건 세온이야.'],
      ['kkotdam','꽃담','(브란이 해 준 말을 떠올린다.) "이름은 갚는 게 아니라 부르는 거다." 브란 씨가 그랬어요.'],
      ['kkotdam','꽃담','(창밖. 동쪽 끝 가장 낮은 탑. 바다의 호박빛이 바깥 계단을 타고 오른다.) …바닷가 탑이에요!']],
      go:{map:'g2c3shore',c:5,r:72},flash:0.4},
    {id:'shore',when:{map:'g2c3shore'},scene:[
      ['kkotdam','꽃담','스물다섯 층. 아래 열여섯 층이 깨어 있어요. 계단은 바깥을 도는 하나뿐이에요.'],
      ['miru','미루','위에서부터 무너지고, 아래부터 차오르고 있어. 깬 사람들을 깨워서 내려보내자. 층마다 손을 내밀면 돼.']],
      fn:()=>{const f=chs('g2c3').flags;f.amT=0;f.saved=0;f.lost=0;},hint:'층마다 R 길게 = 깨워서 내려보내기 · 호박빛이 아래부터 차오른다 (실패는 없다)'},
    {id:'rescued',when:{map:'g2c3shore',cond:()=>{const f=chs('g2c3').flags;return (f.saved||0)+(f.lost||0)>=G23S.floors;}},scene:[
      ['kkotdam','꽃담','(마지막 사람이 계단 밑으로 내려갔다.)'],
      ['miru','미루','(뒤돌아본다.) 고임이 탑 밑동에서 뭉쳐. 탑을 먹는 거야.']]},
    {id:'boss',when:{map:'g2c3shore',x:[2,38]},boss:{mob:'g_towereat',c:30,r:72},scene:[
      ['kkotdam','꽃담','박자를 들어요. 하나, 둘—'],['miru','미루','막은 내가 덮을게. 너는 쳐.']],
      after:[
        ['kkotdam','꽃담','(고임이 터지며 가라앉았다. 탑은 위에서부터 무너졌다. 도시의 모든 가슴 빛이 한 박자 멎었다.)'],
        ['dawn','새벽','(늦게 도착한 새벽과 하제가 무너진 탑 앞에 섰다. 렌즈가 다시 돌며 넘쳤다.)'],
        ['haze','하제','(판에 줄 하나를 긋고, 아무 말도 하지 않는다.)']],finish:true}],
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
      ['dawn','새벽','(무너진 탑의 씨앗은 비어 있었다. 차가웠다. 이름을 몰라서 건넬 수 없었다. 건네려던 빛은 고임으로 흘러 부풀었다.)'],
      ['tesa','테사','이름을 알아야 해요. 받는 사람이 있어야 건넴이 돼요.'],
      ['dawn','새벽','(렌즈 탑 밑, 둥글게 판 구덩이. 바닥부터 꼭대기까지 수만 개의 도장.)'],['ina','이나','기록관이야. 란의 장부.']],hint:'레나의 공책을 펼치자 (테사 곁)'},
    {id:'note',when:{map:'g2c4archive',at:{c:12,r:25,label:'레나의 공책'}},fn:()=>g24Read()},
    {id:'read',when:{map:'g2c4archive',cond:()=>!!chs('g2c4').flags.read},scene:[
      ['tesa','테사','동그라미는 가문, 안의 줄은 사람 수, 바깥 줄은 들고 남. 그리고 닫힌 원에 가로줄은 묶음. 빌린다는 뜻이에요.'],
      ['ina','이나','에이라 마지막 등 장부 맨 위에도 이 모양이 있었어.'],['tesa','테사','…아르타 장부청 도장이에요. 똑같아요.']],hint:'벽을 따라 맨 아래로 (오른쪽 끝) · 벌레 고임을 정리하자'},
    {id:'clear',when:{map:'g2c4archive',cond:()=>g2KillsIn('g2c4archive')>=8},toast:'맨 아래 벽이 보인다'},
    {id:'bottom',when:{map:'g2c4archive',x:[84,96]},flash:0.5,scene:[
      ['dawn','새벽','(맨 아래 벽. 사람 머리만 한 도장 하나. 끝이 벌어진 원.)'],
      ['tesa','테사','이건 묶음이 아니에요. 가로줄이 없어요. 끝이 열려 있어요.'],['ina','이나','건넴이야.'],
      ['haze','하제','(언제 왔는지, 그 앞에 서 있다.) 처음 받은 자의 도장이다. 첫 셈지기. 이름은 없다.'],
      ['haze','하제','처음에는 건넸다. 나흘째 밤에 틈을 막는 줄을 그었다. 무서워서. 그때부터 빌림이 됐다.'],
      ['dawn','새벽','(조각난 기억: 하얀 돌. 손끝이 올라가는 손이 두 글자를 돌 속으로 밀어 넣는다.)']]},
    {id:'plan',when:{map:'g2c4archive',talk:'haze'},scene:[
      ['haze','하제','볼모법. 빌리는 자는 이름을 처음의 기둥에 맡긴다. 그 말이 원을 따라 퍼졌다. 녹스는 씨앗 깊이로, 아르타는 장부청으로. 추심관은 아르타가 만든 것이다.'],
      ['haze','하제','렌즈로 처음을 봤다. 온통 희다. 사람이 없다. 기둥 하나에 일곱 이름, 밑동에 두 글자.'],
      ['haze','하제','탑을 다 깨우면 렌즈에 껍질을 한 겹 더 두른다. 해를 영원히 여기 둔다.'],
      ['miru','미루','처음은 어떡하고.'],['haze','하제','처음은 이미 죽은 세계다. 죽은 세계에 해를 돌려주는 건, 쏟는 거다.'],
      ['ina','이나','(새벽을 본다.) 새벽은 란에서는 안 깜빡여. 해가 여기 있으니까. 해가 돌면, 처음 쪽으로 가면—'],
      ['haze','하제','그래서 돌리지 않는다.'],['dawn','새벽','(렌즈가 하제 없이 한 박자 늦게 돌고 있었다.)']],finish:true}],
  finish:{coin:4600,items:[['hp3',8],['mp3',8],['g2m_kp_04',1]],sub:'처음은 건넸다. 처음 받은 자가 나흘째 밤에 틈을 막았다.',info:'도장 해독 · 처음 받은 자의 도장'},
  g2after(){S.g2.dayN=Math.max(S.g2.dayN,18);},
  guide(st){if(M.id!=='g2c4archive')return null;if(!st.b.note)return {c:12,label:'레나의 공책'};if(st.b.read&&st.b.clear&&!st.b.bottom)return {c:90,label:'맨 아래 벽'};if(st.b.bottom&&!st.b.plan)return {c:90,label:'하제'};return null;}});
