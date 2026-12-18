/* ===== 2탄 3부 「메아리」 1~4장 (원고 25~28, 기획서 v1.5 5-3) =====
   1장 「하늘의 요람」: 3년 뒤 루센 · 새벽 19세 · 떨어지는 꺼진 아기해 받기(동료를 흩어 세우면 넓게 받는다) · 썰물 동굴 틈 쪽으로 줄 세우기 · 남의 기억을 꾸는 꿈 · G09.
   2장 「돌아오는 것들」: 세라핀 시점 · 카논 긴 밤 · 문 앞의 기억그늘에게 이름을 불러 서쪽으로 돌려보낸다(비적대) · 마렌 오스 · 돌려보내기 도감.
   3장 「줄어드는 바다」: 고람 시점 + 손님 테사 · 고르딘 · 흔들리는 땅 · 바위 박자 읽기 · 맹약의 방 · 「섬들이 닿는 날 — 백열하루」 · 삼천 단.
   4장 「두 하늘」: 회색 세기 · 녹스와 등 신호 · 썰물에서 걸어 나온 이나 · 이렌 항해 · 키 잰 금 · 물 밑 종 다섯 번 · 에코가 혼자 간다. */
/* ---------- 1장 · 하늘의 요람 ---------- */
const G31={need:12,every:2.2};
function g31Fall(){const st=chs('g3c1');return M.id==='g3c1lusen'&&st.b.nel&&!st.b.fall;}
g2Chapter({id:'g3c1',num:'3부 「메아리」 · 1장',title:'하늘의 요람',short:'3부 1장',prev:'g2c12',
  maps:[
    {id:'g3c1lusen',name:'루센 · 하늘의 요람 아래 해안 (긴 밤)',cols:110,rows:22,theme:'lusen_dusk',bright:0.3,ground:18,
      plats:[[30,40,15],[70,80,15]],props:[[4,'lamp'],[16,'house'],[26,'fire'],[50,'rock'],[64,'bone'],[88,'rock'],[104,'lamp']],start:{c:8,r:17},
      npcs:[{id:'nel',c:20,r:17},{id:'nelkid',c:28,r:17,after:'line'},{id:'yor',c:12,r:17,after:'line'}],
      portals:[{c:2,r:17,to:'g2f_sky',label:'G09 · 루센 하늘 입구',need:'fall'}]}],
  beats:[
    {id:'start',when:{map:'g3c1lusen'},card:true,scene:[
      ['dawn','새벽','(그날 밤, 새벽은 입을 열었다. 미루가 팔을 꽉 잡았다. 새벽은 대답하지 않았다. 바다는 밤새 부르다가 아침에 멈췄다. 그 뒤 삼 년 동안, 다시 부르지 않았다.)'],
      ['dawn','새벽','(해가 세 바퀴 돌았다. 기둥은 조금씩 바로 서고, 란의 탑은 한 층씩, 녹스의 씨앗 들판은 한 뼘씩 깨어났다. 아르타엔 해마다 짧은 봄. 루센의 긴 밤은 아홉 달.)'],
      ['dawn','새벽','(열아홉. 한 뼘 자랐다. 손가락은 그대로다. 매듭투성이 손으로 돌은 들지만, 바늘에 실은 못 꿴다.)'],
      ['miru','미루','(열석 바구니를 들고 지나가며, 낮고 고르게.) 새벽.'],['dawn','새벽','응, 여기 있어.'],
      ['dawn','새벽','(하늘의 요람. 루센 사람들은 그 섬을 그렇게 부른다. 삼 년 동안 움직이지 않았고, 요람들은 늘 썰물 동굴 쪽으로 기울어 있다.)']],
      fn:()=>{S.g2.age19=true;S.g2.meet=null;S.g2.grayF=0;g2Banner('새벽 · 열아홉');},hint:'넬의 등대 — 열석 나눔'},
    {id:'nel',when:{map:'g3c1lusen',talk:'nel'},scene:[
      ['nel','넬','올해 열석은 엷은 주황이야. 봄에 해를 먹은 돌. 주먹만 해.'],
      ['nel','넬','(나눔 장부. "등대가 요르크에게 건넨다…" 줄이 아래로 길어진다.) 가운데 애가 다음 달 이름 걸기 날에 네 손바닥 숯 원에 이름을 걸겠대. 장부문 없는 손에.'],
      ['dawn','새벽','(긴 밤 스무사흘째 밤. 하늘의 요람 하나가 뒤집혔다.)'],
      ['miru','미루','(달려온다.) 떨어져. 받아. 바다에 닿기 전에.']],
      hint:'떨어지는 꺼진 아기해를 받는다 — 동료를 흩어 세우면(고르기 → T 대기) 넓게 받는다',toast:'아기해 받기 — '+G31.need},
    {id:'fall',when:{map:'g3c1lusen',cond:()=>(chs('g3c1').flags.caught||0)>=G31.need},scene:[
      ['dawn','새벽','(아이 머리만 한 잿빛 구. 물에 뜨고, 속이 미지근하다. 란 씨앗 같은 접힌 자국. 바다에 닿을 때 엷은 호박빛이 한 번 일었다.)'],
      ['miru','미루','요람섬 사람들은 아이마다 작은 해를 품게 해서 요람에 걸었어. 그걸 담보로 해를 빌렸어. 못 갚으면 아이가 품은 해를 가져갔어. 그래서 요람이 빈 거야.'],
      ['dawn','새벽','어떻게 알아.'],['miru','미루','그 사람이 말해 줬어.'],
      ['dawn','새벽','(조각난 기억. 높은 곳의 빈 요람들 사이에 선 발. 자기 발이 아닌 자기 발.)']],hint:'썰물 동굴 원의 벌어진 틈 쪽으로 — R 길게로 줄 세우기'},
    {id:'line',when:{map:'g3c1lusen',cond:()=>!!(chs('g3c1').flags.hd||{}).line},scene:[
      ['dawn','새벽','(쌓지 않았다. 썰물 동굴 원 안, 벌어진 틈 쪽으로 줄을 세웠다.)'],['miru','미루','왜 그렇게 세워?'],['dawn','새벽','기다리게.']],hint:'넬의 가운데 딸에게'},
    {id:'dream',when:{map:'g3c1lusen',talk:'nelkid'},scene:[
      ['nelkid','넬의 가운데 딸','(아흐레째 밤. 자면서 란 자장가를 부른다. 내려가는 쪽. 란 입 모양으로.)'],
      ['nelkid','넬의 가운데 딸','(깨서) 꿈에 내가 엄마였어. 아기를 높은 요람에 눕혔어. 그리고 혼자 내려왔어.'],
      ['yor','요르크','나는 녹스 씨앗 들판을 걸었어. 혼자 걷는 그림자랑.'],
      ['nel','넬','셋째 집 할머니는 모르는 남자 손으로 장부에 빼는 줄을 그었대. 그을 때마다 누가 울었대. 나는… 할머니의 할머니가 잊은 빚. 누구한테 갚을지까지 기억났어.'],
      ['dawn','새벽','(밤마다 바다에서 가는 빛이 올라와 잠든 창문을 두드린다. 기억이다. 남의 기억.)']],finish:true}],
  finish:{coin:14000,items:[['hp4',10],['mp4',8]],sub:'"쌓아 두는 게 아니라, 주인을 기다리게 하는 거야."',info:'새벽 19세 · 사냥터 G09 (루센 하늘 입구)'},
  spots(st){if(M.id!=='g3c1lusen'||!st.b.fall)return [];return [{id:'line',c:60,sec:2,label:'썰물 동굴 · 벌어진 틈',col:'#ffd890',say:'(아기해가 틈 쪽으로 줄을 선다)'}];},
  post(dt){if(g31Fall()&&S.state==='play')g2FallTick(dt,{ch:'g3c1',every:G31.every});},
  things(cam){if(M.id==='g3c1lusen')g2FallDraw(cam);},
  hud(){if(!g31Fall())return;const f=chs('g3c1').flags;otxt('받은 아기해 '+(f.caught||0)+' / '+G31.need+' · 바다에 닿음 '+(f.missed||0),480,88,14,'#ffe2a6','#000000','center','800');},
  guide(st){if(g31Fall()){const o=g2FallNext();return o?{c:Math.round(o.x/TS-0.5),go:true,label:'받기'}:null;}if(M.id!=='g3c1lusen')return null;if(!st.b.nel)return {c:20,label:'넬'};if(st.b.fall&&!st.b.line)return g2SpotGuide(st);if(st.b.line&&!st.b.dream)return {c:28,label:'넬의 딸'};return null;}});

/* ---------- 2장 · 돌아오는 것들 (세라핀 시점) ---------- */
const G32_NAMES=[['마렌 오스','티엘 도장간'],['하르셀','티엘 대장간'],['엘다','티엘 빨래터'],['토비','티엘 방앗간 막내'],['노라 할머니','티엘'],
  ['도장간 옆집 아이','티엘'],['우물가 두 사람','티엘'],['종 치던 사람','티엘'],['빵 굽던 부부','티엘'],['이름 모를 문 앞 그림자','티엘']];
const G32_X=[24,34,42,50,58,66,74,82,90,98];
g2Chapter({id:'g3c2',num:'3부 「메아리」 · 2장',title:'돌아오는 것들',short:'3부 2장',prev:'g3c1',pov:'serafin',g2party:[],
  maps:[
    {id:'g3c2night',name:'카논 · 밤길 (장부청 앞)',cols:110,rows:22,theme:'kanon_quiet',bright:0.3,ground:18,safe:true,
      props:[[6,'lamp'],[16,'house'],[30,'house'],[44,'lamp'],[56,'house'],[70,'house'],[86,'lamp'],[100,'house']],start:{c:6,r:17},
      npcs:[{id:'tesa',c:12,r:17}].concat(G32_X.map((c,i)=>({id:'mshade',c,r:17,showIf:()=>!((chs('g3c2').flags.hd||{})['n'+i])&&bDone('g3c2','dream')})))}],
  beats:[
    {id:'start',when:{map:'g3c2night'},card:true,scene:[
      ['serafin','세라핀','(세라핀의 눈으로. 쉰일곱.) 카논 긴 밤 한 달째. 장부청 앞에 줄이 섰다. 기억을 내려놓으러 온 사람들이다.'],
      ['tesa','테사','(스물일곱. 세라핀 옆 책상. 칸 없는 장부.) 「돌아온 것」 장부예요. 이름, 그리고 「기억남」.'],
      ['serafin','세라핀','되셈회 남은 서기들이 조상 빚으로 흘림꾼 명단을 만든다지. 세게 내버려 둬라.'],
      ['serafin','세라핀','(문 앞에 얇고 빛 없는 것들이 선다. 얼굴이 있다. 빚진 집 문 앞에서 소리 없이 두드리는 모양. 새벽녘이면 서쪽 바다로 걸어간다. 아무것도 당기지 않는다.)'],
      ['serafin','세라핀','기억그늘. 내가 붙인 이름이다.']],hint:'테사의 책상'},
    {id:'dream',when:{map:'g3c2night',talk:'tesa'},scene:[
      ['serafin','세라핀','열다섯 살부터 잠들기 전에 삼백열두 이름을 셌다. 어젯밤 꿈에 어머니 손이 도장간 마루 문을 닫았다.'],
      ['serafin','세라핀','"세라." …그 이름을 부르는 사람은 이제 없다.'],
      ['serafin','세라핀','"들리면 대답하지 마. 레나 손 놓지 마. 세지 마. 이름은 셈이 아니야." 마흔두 해 만에 처음 들은 말이었다.'],
      ['tesa','테사','(장부를 덮는다.) …울어도 돼요.'],
      ['serafin','세라핀','(장부청 문을 누가 두드린다. 소리 없이.)']],hint:'문 앞의 기억그늘 — 앞에서 R 길게 = 이름을 부른다 (공격하지 않는다)'},
    {id:'maren',when:{map:'g3c2night',cond:()=>!!(chs('g3c2').flags.hd||{}).n0},scene:[
      ['serafin','세라핀','마렌 오스.'],
      ['serafin','세라핀','(그림자가 고개를 갸웃하더니, 서쪽 바다 쪽으로 걸어간다. 엷어진다. 꺼지는 게 아니다.)'],
      ['tesa','테사','(기억남, 기억남… 그 아래 처음으로 다른 말을 쓴다.) "마렌 오스 — 불림."']]},
    {id:'all',when:{map:'g3c2night',cond:()=>(chs('g3c2').flags.hdN||0)>=G32_NAMES.length},scene:[
      ['serafin','세라핀','(밤마다 늘었다. 계단 앞에 줄. 의자를 하나 놓고, 숫자 없이 이름만 불렀다.)'],
      ['serafin','세라핀','열엿새째 끝. 다 왔는지는 몰라. 세지 않았으니까. …몰라도 돼.'],
      ['serafin','세라핀','(레나에게 편지를 쓴다.) "세지 말고 불러."'],
      ['tesa','테사','(등불길 전령이 넬의 편지를 가져왔다.) "그저께 썰물 아침, 수평선이 없어졌어요. 바다 끝에 숨 쉬는 회색이 하늘의 요람 바로 아래까지 와 있어요. 거품이 올라와요."'],
      ['serafin','세라핀','공허 가장자리가… 루센 앞바다에 와 있다.']],fn:()=>{S.g2.grayF=1;},finish:true}],
  finish:{coin:14800,items:[['hp4',10],['mp4',8]],sub:'"이름은 숫자로 세는 게 아니란다."',info:'세라핀 시점 · 돌려보내기 도감'},
  spots(st){if(M.id!=='g3c2night'||!st.b.dream)return [];return G32_NAMES.map(([n,w],i)=>({id:'n'+i,c:G32_X[i],sec:1,cost:0.3,label:n,col:'#c8d0e0',say:'"'+n+'" — 서쪽 바다로',
    gate:()=>i===0||!!(st.flags.hd||{}).n0,done:()=>{g2Return(n,w);const md=MAPS[M.id];burst(G32_X[i]*TS+8,(md.ground-1)*TS,'#c8d0e0',16,60);}}));},
  guide(st){if(M.id!=='g3c2night')return null;if(!st.b.dream)return {c:12,label:'테사'};return g2SpotGuide(st);}});

/* ---------- 3장 · 줄어드는 바다 (고람 시점 + 손님 테사) ---------- */
const G33_HEAT=[['아래불이 돌아눕는 자리',30],['북방 갱도의 얼음 우는 자리',58],['바닥 틈 (아래 바다가 빨려 드는 곳)',86]];
function g33Read(){const f=chs('g3c3').flags,n=f.rd||0;const Q=[
  ['goram','고람','(바위에 손바닥. 크론 색 낱말은 셋. 뜨거움, 미지근함, 차가움.) 아래불은—',[['뜨거움',0],['미지근함 — 돌아눕는다',1],['차가움',0]],'아니다. 불은 꺼지지 않았다. 자세를 바꿨다.'],
  ['goram','고람','북쪽 얼음은—',[['차가움 — 운다',1],['뜨거움',0]],'얼음은 녹지 않았다. 울었다.'],
  ['goram','고람','아래 바다는 하룻밤에 손가락 둘씩 준다. 바닥 틈으로 빨려 들어간다. 그건—',[['바다가 마른다',0],['아래가 숨을 들이쉰다',1]],'(테사가 고개를 젓는다.) 물은 없어지지 않아요. 어디로 가요.']];
  if(n>=Q.length){f.read=1;return;}const [who,nm,q,ops,bad]=Q[n];
  talk(who,nm,[q],ops.map(([l,ok])=>({label:l,good:!!ok,fn:()=>{if(ok){f.rd=n+1;g33Read();}else talk(who,nm,[bad],null,g33Read);}})));}
g2Chapter({id:'g3c3',num:'3부 「메아리」 · 3장',title:'줄어드는 바다',short:'3부 3장',prev:'g3c2',pov:'goram',g2party:['tesa'],
  maps:[
    {id:'g3c3gordin',name:'고르딘 · 지하 2km (열석 등)',cols:104,rows:24,theme:'underfire',bright:0.34,ground:20,
      plats:[[16,28,17],[40,52,17],[64,76,17],[84,96,17],[24,34,13],[54,64,13],[76,86,13]],climbs:[[20,17,19],[44,17,19],[68,17,19],[88,17,19],[28,13,16],[58,13,16],[80,13,16]],
      props:[[6,'fire'],[14,'house'],[36,'fire'],[50,'rock'],[72,'fire'],[96,'rock']],start:{c:5,r:19},
      npcs:[{id:'dura',c:10,r:19},{id:'hern',c:100,r:19,after:'heat'},{id:'tesa',c:96,r:19,after:'council',before:'count'}],
      spawns:[[24,19,'g_saltfire'],[38,19,'g_saltbat'],[54,19,'g_saltfire'],[70,19,'g_saltbat'],[48,16,'g_saltfire'],[70,16,'g_saltbat'],[60,12,'g_saltfire']]},
    {id:'g3c3stairs',name:'노역자의 계단 (삼천 단)',cols:40,rows:76,theme:'g_saltplain',bright:0.36,ground:73,
      plats:G23_FL.map(([a,b,r])=>[a,b,r]),climbs:G23_CLB,props:[[6,'pillar'],[34,'pillar']],start:{c:5,r:72},
      spawns:[[14,68,'g_saltbat'],[28,56,'g_saltbat'],[12,44,'g_saltbat'],[28,32,'g_saltbat']]}],
  beats:[
    {id:'start',when:{map:'g3c3gordin'},card:true,scene:[
      ['goram','고람','(고람의 눈으로. 여든여섯. 하란 소금 평원 지하 2km, 고르딘. 열석 등. 손바닥 맞대는 인사.)'],
      ['goram','고람','(삼 년 전 란에서 돌아와 굴방에 산다. 손등은 회색, 손끝은 엷은 호박빛. 크론 말에 없는 색이다.)'],
      ['dura','두라','(누이의 손녀. 돌빵을 가져온다.) 미지근해요.'],['goram','고람','매일 그렇게 말하는구나.'],
      ['goram','고람','(땅이 흔들린다. 손가락 둘만큼.)']],
      fn:()=>{S.g2.grayF=Math.max(S.g2.grayF,1);},hint:'고람 시점 — 탱커 몸. 흔들릴 때 발판에서 떨어지지 않게 · 바위 박자 셋을 읽는다(R 길게)'},
    {id:'heat',when:{map:'g3c3gordin',cond:()=>(chs('g3c3').flags.hdN||0)>=3},fn:()=>g33Read()},
    {id:'readok',when:{map:'g3c3gordin',cond:()=>!!chs('g3c3').flags.read},hint:'맹약의 방 — 헤른 (오른쪽 끝)'},
    {id:'council',when:{map:'g3c3gordin',talk:'hern'},scene:[
      ['hern','헤른','(아홉 돌 의자. 가운데는 비웠다. 돌말. 손바닥 진동으로 말의 무게를 잰다.) 아래의 불이 돌아눕는다.'],
      ['hern','북방 장로','얼음이 운다.'],['hern','젊은 장로','우리 셈에 넣지 마라.'],
      ['goram','고람','(돌말이 약하다.)'],['hern','헤른','손이 식었구나, 고람.'],
      ['goram','고람','식은 게 아니다. 건넸다.'],['hern','헤른','(진동이 멈춘다.) …크론 말에 그런 건 없다. 나눔과 빚뿐이다.'],
      ['tesa','테사','(노역자의 계단 삼천 단을 이틀 걸어 내려왔다. 케달의 등잔은 삼 년째 채우지 않았다.) 사흘 동안 바위 박자를 돌 홈에 새겨 주세요.']]},
    {id:'count',when:{map:'g3c3gordin',talk:'tesa'},scene:[
      ['tesa','테사','공허가 가운데로 작아지고 있어요. 섬들은 빈자리를 따라 가운데로 미끄러지고요. 녹스와 아르타가 먼저예요.'],
      ['tesa','테사','(장부에 새 칸을 만든다.) "섬들이 닿는 날 — 백열하루." 박자가 빨라지면 더 빨리요.'],
      ['goram','고람','그저 닿는 거냐, 서로 부딪히는 거냐.'],['tesa','테사','장부는 그 차이를 몰라요.'],
      ['hern','헤른','(돌말.) 땅이 위를 본다.']],fn:()=>{S.g2.meet=111;},go:{map:'g3c3stairs',c:5,r:72}},
    {id:'top',when:{map:'g3c3stairs',y:8},flash:0.6,scene:[
      ['goram','고람','(삼천 단. 단마다 이름. 벽까지 넘친다. 다 올랐다.)'],
      ['goram','고람','(긴 밤의 소금 평원. 미지근하다. 소금 껍질에 금이 가고 김이 오른다. 거울 염호 가장자리에도 김.)'],
      ['goram','고람','(호수와 하늘에 검붉은 원 — 녹스. 한쪽 가장자리에 눈부신 초승 빛. 해가 녹스 쪽에 있다.)'],
      ['dura','두라','무슨 색이에요?'],['goram','고람','아직 이름이 없다. 우리 말에는.']],finish:true}],
  finish:{coin:15600,items:[['hp4',10],['mp4',10]],sub:'"식은 게 아니다. 건넸을 뿐이다."',info:'고람 시점 · 섬들이 닿는 날 — 111'},
  spots(st){if(M.id!=='g3c3gordin'||st.b.heat)return [];return G33_HEAT.map(([n,c],i)=>({id:'h'+i,c,sec:1.5,cost:0.3,label:n,col:'#ffb070',say:'(바위 박자를 돌 홈에 센다)'}));},
  post(dt){if(M.id!=='g3c3gordin'||S.state!=='play')return;const f=chs('g3c3').flags;f.qT=(f.qT||0)+dt;if(f.qT>9){f.qT=0;S.shake=7;g2Banner('땅이 흔들린다');if(P.onGround&&Math.floor((P.y+P.h)/TS)<20){P.vy=-180;}}},
  guide(st){if(M.id==='g3c3gordin'){if(!st.b.heat)return g2SpotGuide(st);if(st.b.readok&&!st.b.council)return {c:100,label:'헤른'};if(st.b.council&&!st.b.count)return {c:96,r:19,label:'테사'};}if(M.id==='g3c3stairs'&&!st.b.top)return {c:10,r:9,label:'삼천 단 위'};return null;}});

/* ---------- 4장 · 두 하늘 ---------- */
function g34Signal(){const f=chs('g3c4').flags,n=f.sg||0;const Q=['켜','꺼','켜','길게 꺼'];if(n>=Q.length){f.signal=1;return;}
  talk('nel','넬',['(녹스에서 등 신호가 온다. 켜—꺼—켜—길게 꺼. 같은 신호로 답하자. '+(n?Q.slice(0,n).join('—')+'—':'')+'다음은.)'],
    ['켜','꺼','길게 꺼'].map(l=>({label:l,good:l===Q[n],fn:()=>{if(l===Q[n]){f.sg=n+1;floats.push({x:P.x+5,y:P.y-20,t:'등 덮개 · '+l,life:0.9,col:'#ffe08a'});g34Signal();}else{f.sg=0;talk('nel','넬',['아니야. 처음부터. 녹스가 보는 건 순서야.'],null,g34Signal);}}})));}
g2Chapter({id:'g3c4',num:'3부 「메아리」 · 4장',title:'두 하늘',short:'3부 4장',prev:'g3c3',
  maps:[
    {id:'g3c4lusen',name:'루센 · 첫 등대와 썰물',cols:96,rows:22,theme:'lusen_tower',bright:0.36,ground:18,
      props:[[6,'lamp'],[20,'house'],[40,'rock'],[60,'bone'],[80,'rock']],start:{c:6,r:17},
      npcs:[{id:'nel',c:12,r:17}],
      spawns:[[30,17,'g_grayhand'],[48,17,'g_ashsun52'],[66,17,'g_grayhand']],
      portals:[{c:94,r:17,to:'g3c4sea',label:'뼈배 — 동쪽 속바다',need:'ina'}]},
    {id:'g3c4sea',name:'동쪽 속바다 (닷새 · 산호 바닥)',cols:110,rows:22,theme:'innersea',bright:0.4,ground:18,
      plats:[[24,34,15],[56,66,15],[84,94,15]],props:[[6,'ship'],[50,'crystal'],[100,'ship']],start:{c:6,r:17},
      spawns:[[28,17,'g_cradlemoth'],[44,17,'g_ashsun52'],[62,17,'g_cradlemoth'],[78,17,'g_ashsun52'],[92,17,'g_cradlemoth']]},
    {id:'g3c4irene',name:'이렌 · 물 밖으로 나온 돔',cols:90,rows:22,theme:'irene',bright:0.36,ground:18,safe:true,
      props:[[8,'pillar'],[24,'crystal'],[44,'pillar'],[62,'house'],[80,'pillar']],start:{c:6,r:17}}],
  beats:[
    {id:'start',when:{map:'g3c4lusen'},card:true,scene:[
      ['dawn','새벽','(매일 썰물 때 등대에서 손가락으로 회색을 잰다. 첫날 하나, 이레에 둘, 보름에 셋.)'],
      ['nel','넬','(나눔 장부 맨 뒷장에 칸을 만든다.) 「오는 것」.'],
      ['dawn','새벽','(녹스가 루센 동쪽 하늘에 손톱만 하게 보인다. 검붉고, 한쪽 가장자리가 빛난다.)']],
      fn:()=>{S.g2.grayF=3;},hint:'넬과 등 신호 — 녹스에 대답한다'},
    {id:'sig',when:{map:'g3c4lusen',talk:'nel'},fn:()=>g34Signal()},
    {id:'signal',when:{map:'g3c4lusen',cond:()=>!!chs('g3c4').flags.signal},scene:[
      ['nel','넬','(녹스가 같은 신호에 하나를 더 붙였다.) 받았다는 뜻이야.'],
      ['dawn','새벽','(가슴뼈에 새 당김이 생겼다. 하얀 쪽 말고. 아래쪽, 바다 쪽으로. 넓게.)'],
      ['dawn','새벽','(썰물에서 누군가 걸어 나온다.)']],hint:'썰물 쪽 (오른쪽)'},
    {id:'ina',when:{map:'g3c4lusen',at:{c:84,r:17,label:'썰물에서 걸어 나온 사람'}},scene:[
      ['ina','이나','(열두 살 얼굴 그대로. 오백 년 잠.) 그늘계가 줄었어. 길이 이렌에서 바로 물로 나와. 이렌 위 바다는 세 길도 안 돼. 돔 뼈랑 종탑이 물 밖이야.'],
      ['ina','이나','(발밑의 에코가 회색 쪽으로 끝없이 늘어난다. 말도, 남의 목소리도 안 낸다.) 에코가 바다에 가고 싶어 해. 그게 무서워.'],
      ['ina','이나','같이 가 줄래? …혼자서는 못 가겠어.'],
      ['nel','넬','(장부에) "자리 비움. 돌아올 것."']],toast:'뼈배가 스스로 동쪽으로'},
    {id:'sail',when:{map:'g3c4sea',cond:()=>g2KillsIn('g3c4sea')>=8},scene:[
      ['dawn','새벽','(닷새. 바다가 얕아져 산호 바닥이 보인다. 녹스가 날마다 커진다. 손바닥만 하게.)'],
      ['ina','이나','녹스에서 보면 아르타가 밝아. 녹스 사람들이 울었어. 서기 열둘은 미안해서 울었어. "거기도 사람이 살고 있었대."']],hint:'이렌으로 (오른쪽)'},
    {id:'arrive',when:{map:'g3c4sea',x:[100,108]},go:{map:'g3c4irene',c:6,r:17}},
    {id:'house',when:{map:'g3c4irene',at:{c:62,r:17,label:'일곱째 집'}},scene:[
      ['ina','이나','(벽에 키를 잰 금들. 마지막 금은 열두 살 겨울. 서툰 글자 둘 — 이나의 이름.) …키가 그대로야.'],
      ['ina','이나','(돔 바깥 깊은 쪽. 웅크린 산호 덩어리들. 바다 밑이라 빛이 안 닿아 아직 잔다.) 나는 가장자리에 있었어. 그림자가 먼저 깨서 나를 끌고 나왔어. 엄마가 어느 건지 몰라.']]},
    {id:'bell',when:{map:'g3c4irene',x:[76,86]},shake:0.5,scene:[
      ['dawn','새벽','(밤. 물 밑의 종이, 아무도 안 쳤는데 다섯 번 울렸다. 공허가 내쉬는 숨의 박자.)'],
      ['dawn','새벽','(에코가 물 위에서 일어나 이나 크기로 섰다. 이나의 발뒤꿈치 한 점에만 매달려서.)'],
      ['ina','이나','너는 우리 엄마가 못 갚은 거야. …그 이름. 그걸 돌려주러 가는 거지?'],
      ['ina','이나','(발뒤꿈치를 살짝 든다. 쥐고 있던 손을 펴듯, 놓아준다.)'],
      ['dawn','새벽','(에코가 물 위를 걸어 회색 쪽으로 혼자 갔다. 이나의 발밑에 그림자가 없었다.)']],finish:true}],
  finish:{coin:16400,items:[['hp4',10],['mp4',10]],sub:'에코가 물 위를 걸어 혼자 갔다.',info:'녹스와 등 신호 · 이렌'},
  guide(st){if(M.id==='g3c4lusen'){if(!st.b.sig)return {c:12,label:'넬'};if(st.b.signal&&!st.b.ina)return {c:84,label:'썰물'};if(st.b.ina)return {c:94,label:'뼈배'};}
    if(M.id==='g3c4sea'&&st.b.sail)return {c:104,label:'이렌'};if(M.id==='g3c4irene'){if(!st.b.house)return {c:62,label:'일곱째 집'};return {c:80,label:'돔 끝'};}return null;}});
