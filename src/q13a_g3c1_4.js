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
      ['dawn','새벽','(그날 밤, 새벽은 대답하지 않았다. 미루가 매듭 위를 손톱이 박히도록 움켜쥐고 있었다. 아무 말도 하지 않았다. 그렇게 세 해가 흘렀다.)'],
      ['dawn','새벽','(해가 와도, 해가 가도 요람섬은 루센 앞바다 하늘에서 움직이지 않았다. 사람들은 그것을 \'하늘의 요람\'이라고 불렀다. 긴 밤 넉 달째였다.)'],
      ['miru','미루','새벽.'],
      ['dawn','새벽','응, 여기 있어. (세 해 동안 하루도 거르지 않은 일이었다.)']],
      fn:()=>{S.g2.age19=true;S.g2.meet=null;S.g2.grayF=0;g2Banner('새벽 · 열아홉');},hint:'넬의 등대 — 열석 나눔'},
    {id:'nel',when:{map:'g3c1lusen',talk:'nel'},scene:[
      ['nelkid','셋','바구니 다 찼어? 그럼 다음 건 나랑 같이 들어. 혼자 들면 매듭 닳아.'],
      ['nel','넬','열석은 세는 게 아니라 나누는 거야. …어? 저기, 요람 하나가 뒤집힐 만큼 기울었어. 뭐가 떨어진다!']],
      hint:'떨어지는 꺼진 아기해를 받는다 — 동료를 흩어 세우면(고르기 → '+KT.cmdHold+' 대기) 넓게 받는다',toast:'아기해 받기 — '+G31.need},
    {id:'fall',when:{map:'g3c1lusen',cond:()=>(chs('g3c1').flags.caught||0)>=G31.need},scene:[
      ['miru','미루','해야. 꺼진 작은 해. 저 섬 사람들은 아이마다 작은 해를 하나씩 품게 해서 빛을 빌렸대. 못 갚으면 그 해를 가져갔고. 그래서 요람이 다 비어 있는 거야.'],
      ['nel','넬','어떻게 할까요? 창고에 두면…….'],
      ['miru','미루','쌓아 두지 마!'],
      ['dawn','새벽','쌓아 두지 마. …동굴에 두자. 원 안쪽, 벌어진 데 가까이에. 쌓아 두는 거 말고, 누가 찾으러 올 때까지 기다리게 하는 거야.']],hint:'썰물 동굴 원의 벌어진 틈 쪽으로 — '+KT.repay+' 길게로 줄 세우기'},
    {id:'line',when:{map:'g3c1lusen',cond:()=>!!(chs('g3c1').flags.hd||{}).line},scene:[
      ['dawn','새벽','(루센 아이들은 그것을 아기해라고 불렀다. 어른들도 고치지 않았다.)'],
      ['nelkid','셋','올해는 너도 와. 내가 걸어 줄게. 보리 언니랑 머루도 온댔어.'],
      ['dawn','새벽','난 장부문이 없잖아.'],
      ['nelkid','셋','손바닥이 있잖아. 여기다 대면 돼. 벌어진 데로 들어가면 되지.']],hint:'넬의 가운데 딸에게'},
    {id:'dream',when:{map:'g3c1lusen',talk:'nelkid'},scene:[
      ['nelkid','셋','(잠결에 란의 자장가를 부르다 울면서 깼다.) 내가 엄마였어. 아기를 높은 데 있는 요람에 눕혔어. 그래야 빛이 온다고 누가 그랬거든. 잠들 때까지 노래를 불러 주고……. 나 혼자 내려왔어.'],
      ['nel','넬','나도 꿨어. 우리 할머니의 할머니였어. 얼굴도 모르는 분인데, 옛날에 없어진 빚이 얼마였는지, 누구한테 갚아야 했는지까지 내가 똑같이 기억했어.'],
      ['dawn','새벽','(이튿날 아침, 등대 앞은 간밤의 꿈을 말하러 온 사람들로 가득했다. 루센이 남의 꿈을 꾸기 시작했다.)']],finish:true}],
  finish:{coin:14000,items:[['hp4',10],['mp4',8]],sub:'"쌓아 두는 게 아니라, 누군가 찾으러 올 때까지 기다리게 하는 거야."',info:'새벽 19세 · 사냥터 G09 (루센 하늘 입구)'},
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
      ['tesa','테사','기억을 내려놓으러 온 사람이 오늘만 예순둘이에요. 자기 기억이 아니래요. 못 갚고 가신 아버지가 기억하던 그대로래요.'],
      ['serafin','세라핀','줄 끝에서 뭘 적는 사람들이 있어.'],
      ['tesa','테사','흘림꾼이요. 받기만 하고 안 건네는 사람. 저도 그 명단을 썼으니까요. 그때는 산 사람만 적었어요. 이제 조상까지 적을 수 있게 된 거예요.'],
      ['serafin','세라핀','(그날 밤, 등불길 서쪽 끝에 그늘이 서 있었다. 녹틸 곁에 서면 늘 손끝부터 저렸다. 이번에는 저리지 않았다.) …추심귀가 아니야. 기억그늘이네.']],hint:'테사의 책상'},
    {id:'dream',when:{map:'g3c2night',talk:'tesa'},scene:[
      ['serafin','세라핀','(깜빡 잠이 들었다. 도장간의 마루였다. 낡은 나무와 보리 껍질 냄새가 났다. 어머니가 나무 틈에 입을 대고 속삭였다.)'],
      ['','어머니','어머니: 세라, 들리면 대답하지 말고 듣기만 해. 해가 두 번 뜨기 전에는 문 열지 마. 그리고 세지 마. 다 세면 너는 못 살아. 이름만 기억해. 이름은 셈이 아니야.'],
      ['tesa','테사','우셨어요.'],
      ['serafin','세라핀','어머니였어. 꿈이 아니야. 어머니가 가지고 간 기억이 온 거야.']],hint:'문 앞의 기억그늘 — 앞에서 '+KT.repay+' 길게 = 이름을 부른다 (공격하지 않는다)'},
    {id:'maren',when:{map:'g3c2night',cond:()=>!!(chs('g3c2').flags.hd||{}).n0},scene:[
      ['serafin','세라핀','……마렌. 마렌 오스. 티엘 도장간의 마렌. 엄마. …들었어. 엄마가 대답하지 말라고 했는데, 대답했어. 지금.'],
      ['serafin','세라핀','(그림자가 고개를 한 번 기울였다. 그러더니 돌아서서 바다가 있는 서쪽으로 걸어갔다.)'],
      ['tesa','테사','뭐라고 적을까요?'],
      ['serafin','세라핀','이름을 적어. 마렌 오스. 그 옆에는……. 불림.']]},
    {id:'all',when:{map:'g3c2night',cond:()=>(chs('g3c2').flags.hdN||0)>=G32_NAMES.length},scene:[
      ['serafin','세라핀','엘다. 빨래터의 엘다. 토비. 방앗간 집 막내 토비. 너 내 신발 숨겼지. …노라 할머니.'],
      ['serafin','세라핀','(열엿새째 밤에는 아무도 오지 않았다.) 다 왔는지는 몰라. 세지 않았으니까. 이번엔 몰라도 돼.'],
      ['tesa','테사','넬 씨한테서 전령이 왔어요. 새벽이 그러는데, 거품이 올라온대요. 이름을 먹던 그 바다가 여기 와 있어요.']],fn:()=>{S.g2.grayF=1;},finish:true}],
  finish:{coin:14800,items:[['hp4',10],['mp4',8]],sub:'"이름만 기억해. 이름은 셈이 아니야."',info:'세라핀 시점 · 돌려보내기 도감'},
  spots(st){if(M.id!=='g3c2night'||!st.b.dream)return [];return G32_NAMES.map(([n,w],i)=>({id:'n'+i,c:G32_X[i],sec:1,cost:0.3,label:n,col:'#c8d0e0',say:'"'+n+'" — 서쪽 바다로',
    gate:()=>i===0||!!(st.flags.hd||{}).n0,done:()=>{g2Return(n,w);const md=MAPS[M.id];burst(G32_X[i]*TS+8,(md.ground-1)*TS,'#c8d0e0',16,60);}}));},
  guide(st){if(M.id!=='g3c2night')return null;if(!st.b.dream)return {c:12,label:'테사'};return g2SpotGuide(st);}});

/* ---------- 3장 · 줄어드는 바다 (고람 시점 + 손님 테사) ---------- */
const G33_HEAT=[['아래불이 돌아눕는 자리',30],['북방 갱도의 얼음 우는 자리',58],['바닥 틈 (아래 바다가 빨려 드는 곳)',86]];
function g33Read(){const f=chs('g3c3').flags,n=f.rd||0;const Q=[
  ['goram','고람','(바위에 손바닥을 댔다. 크론의 말에 색은 셋뿐이다. 뜨거움, 미지근함, 차가움.) 땅 밑 가장 깊은 열맥은—',[['뜨거움',0],['미지근함 — 돌아눕는다',1],['차가움',0]],'아니다. 뜨거워진 것도, 식은 것도 아니야. 아래의 불이 돌아눕고 있다.'],
  ['goram','고람','북쪽 얼음은—',[['차가움 — 운다',1],['뜨거움',0]],'아니다. 긴 밤인데도 얼음이 울고 있어. 해가 뜰 때처럼.'],
  ['goram','고람','아래 바다가 하룻밤에 손가락 둘씩 줄어. 물이 한쪽으로 기울어 흐른다. 그건—',[['바다가 마른다',0],['아래가 숨을 들이쉰다',1]],'아니. 마르는 게 아니야. 땅 밑 이천 길에서도 무언가가 세상을 끌어당기고 있다.']];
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
      ['goram','고람','(고람은 돌이 먼저 깨어나는 소리에 눈을 떴다. 바위가 부풀다 멈추고, 멈췄다 다시 부풀기를 벌써 사흘째였다.)'],
      ['dura','두라','할아버지. …손이 미지근해요.'],
      ['goram','고람','미지근한 게 아니야. 우리 말에 없는 다른 거지.'],
      ['dura','두라','아래 바다가 또 줄었어요. 하룻밤에 손가락 둘만큼이요. 장로님들이 모이셨어요.']],
      fn:()=>{S.g2.grayF=Math.max(S.g2.grayF,1);},hint:'고람 시점 — 탱커 몸. 흔들릴 때 발판에서 떨어지지 않게 · 바위 박자 셋을 읽는다('+KT.repay+' 길게)'},
    {id:'heat',when:{map:'g3c3gordin',cond:()=>(chs('g3c3').flags.hdN||0)>=3},fn:()=>g33Read()},
    {id:'readok',when:{map:'g3c3gordin',cond:()=>!!chs('g3c3').flags.read},hint:'맹약의 방 — 헤른 (오른쪽 끝)'},
    {id:'council',when:{map:'g3c3gordin',talk:'hern'},scene:[
      ['hern','헤른','아래의 불이 돌아눕고 있다. 너는 위에서 그 원을 보았다. 말해라. …손이 식었구나.'],
      ['goram','고람','식은 게 아니오. 건넸소. 고람이 새벽에게 건넨다. 그 말을 하면서 매듭을 스물두 번 맸소. 돌아오게 하려고 맨 거지, 돌려받으려고 맨 게 아니오.'],
      ['hern','헤른','우리는 아무것도 빌리지 않았다.'],
      ['goram','고람','우리가 빌리지 않은 건 맞소. 하지만 우리는 아르타 밑에 살아. 아르타가 끌려가면 우리도 같이 가오. …그걸 셀 사람이 지금 내려오고 있소.']]},
    {id:'count',when:{map:'g3c3gordin',talk:'tesa'},scene:[
      ['tesa','테사','가지려고 세는 게 아니에요. 물어보러 왔어요. 그런데 저는 셈으로밖에 못 물어봐서요.'],
      ['tesa','테사','(사흘째 밤) 공허가 루센으로 다가오는 게 아니에요. 공허가 가운데로 오그라들고 있어요. 섬들은 그 빈자리로 미끄러지는 거고요. \'섬들이 닿는 날 — 백열하루.\''],
      ['goram','고람','닿는 거냐, 부딪히는 거냐?'],
      ['tesa','테사','장부는 그걸 몰라요. 어떻게 만나는지는 안 나와요. 저는 그게 제일 무서워요.'],
      ['hern','헤른','…땅이 위를 본다.']],fn:()=>{S.g2.meet=111;},go:{map:'g3c3stairs',c:5,r:72}},
    {id:'top',when:{map:'g3c3stairs',y:8},flash:0.6,scene:[
      ['dura','두라','할아버지, 거울 염호에 별이 아닌 게 있어요.'],
      ['goram','고람','(별들 사이에 별이 아닌 것이 있었다. 검붉고 둥근 것이, 훨씬 가까운 데에 떠 있었다.)'],
      ['tesa','테사','녹스예요. 여기는 원 밖이 아닌데, 녹스가 보여요.'],
      ['dura','두라','저건 무슨 색이에요?'],
      ['goram','고람','우리 말에는 아직 없다. 네가 하나 지어라.']],finish:true}],
  finish:{coin:15600,items:[['hp4',10],['mp4',10]],sub:'"식은 게 아니라 건넸어."',info:'고람 시점 · 섬들이 닿는 날 — 111'},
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
      plats:[[24,34,15],[56,66,15],[84,94,15]],props:[[6,'rock'],[50,'crystal'],[100,'rock']],start:{c:6,r:17},
      spawns:[[28,17,'g_cradlemoth'],[44,17,'g_ashsun52'],[62,17,'g_cradlemoth'],[78,17,'g_ashsun52'],[92,17,'g_cradlemoth']]},
    {id:'g3c4irene',name:'이렌 · 물 밖으로 나온 돔',cols:90,rows:22,theme:'irene',bright:0.36,ground:18,safe:true,
      props:[[8,'pillar'],[24,'crystal'],[44,'pillar'],[62,'house'],[80,'pillar']],start:{c:6,r:17}}],
  beats:[
    {id:'start',when:{map:'g3c4lusen'},card:true,scene:[
      ['miru','미루','새벽. 위. 위를 봐. …녹스야.'],
      ['nelkid','셋','저기에도 사람이 살아? 어, 저기 깜빡거려!'],
      ['nel','넬','뭐가 오면 우리는 등을 켜고 기다리는 사람들이야. 기다리는 동안 손이 놀면 안 돼. 손이 놀면 무서워져. 덮개 잡아 줘. 똑같이 대답하자.']],
      fn:()=>{S.g2.grayF=3;},hint:'넬과 등 신호 — 녹스에 대답한다'},
    {id:'sig',when:{map:'g3c4lusen',talk:'nel'},fn:()=>g34Signal()},
    {id:'signal',when:{map:'g3c4lusen',cond:()=>!!chs('g3c4').flags.signal},scene:[
      ['dawn','새벽','(다들 숨을 죽였다. 녹스의 작은 빛이 켜지고, 꺼지고, 다시 켜졌다. 대답이었다. 아이들이 소리를 지르며 울고 웃었다.)'],
      ['dawn','새벽','(그때 가슴 언저리의 실이 당겨졌다. 늘 당기던 하얀 쪽이 아니었다. 아래쪽이었다.)']],hint:'썰물 쪽 (오른쪽)'},
    {id:'ina',when:{map:'g3c4lusen',at:{c:84,r:17,label:'썰물에서 걸어 나온 사람'}},scene:[
      ['miru','미루','이나! 어떻게 왔어? 우물은 카논에 있잖아.'],
      ['ina','이나','길이 바뀌었어. 벽이 있어야 하는데 물이 나왔어. 그늘계가 줄어들어서 바다랑 붙은 거야. 이렌 위의 바다가 세 길도 안 돼. 돔하고 종탑이 물 밖에 나와 있어.'],
      ['dawn','새벽','(에코가 저 먼 회색까지 길게 누워 있었다. 끝이 보이지 않았다.)'],
      ['ina','이나','요즘은 말을 안 해. 그냥 바다 쪽으로 길어지기만 해. …이렌에 같이 가 줄래? 문 앞까지 갔다가 돌아섰어. 혼자서는 못 가겠어.']],toast:'뼈배가 스스로 동쪽으로'},
    {id:'sail',when:{map:'g3c4sea',cond:()=>g2KillsIn('g3c4sea')>=8},scene:[
      ['dawn','새벽','녹스에서는 아르타가 어떻게 보여?'],
      ['ina','이나','밝게 보여. 파랗고. 처음 본 날 화가 나서 우는 사람도 있었어. 미안해서 우는 사람도 있었고. 천 년 동안 숫자로만 적었는데, 눈으로 보니까 불이 깜빡이잖아. 거기 사람이 살고 있었던 거야.']],hint:'이렌으로 (오른쪽)'},
    {id:'arrive',when:{map:'g3c4sea',x:[100,108]},go:{map:'g3c4irene',c:6,r:17}},
    {id:'house',when:{map:'g3c4irene',at:{c:62,r:17,label:'일곱째 집'}},scene:[
      ['ina','이나','(일곱 번째 집 벽의 맨 위 금에 정수리가 꼭 닿았다.) 이게 마지막이야. 열두 살 겨울. 엄마가 해마다 재 줬어. …그대로네. 한 치도 안 컸어.'],
      ['miru','미루','엄마는… 어디 계셔?'],
      ['ina','이나','다 하얗잖아. 몰라. 동생도 저기 있어. 다섯 살이야. 옆집에 혼자 남은 애를 엄마가 데려왔거든. …말하면 보고 싶으니까 안 했어.']]},
    {id:'bell',when:{map:'g3c4irene',x:[76,86]},shake:0.5,scene:[
      ['dawn','새벽','(그날 밤, 아무도 치지 않은 종이 물 밑에서 울렸다. "이렌의 종소리가 들리면, 빚쟁이가 온다." 세 번째 종에, 에코가 일어났다.)'],
      ['ina','이나','가고 싶어? …알아. 네가 우리 게 아닌 이름을 갖고 있는 것도 알고, 그걸 돌려주러 가려는 것도 알아. 누구한테 줘야 하는지 몰랐던 거고. …다녀와.'],
      ['dawn','새벽','(이나가 뒤꿈치를 살짝 들었다. 손을 펴서 놓아 주듯 에코가 떨어져 나왔다. 다섯 번째 종이 울렸다. 에코는 뒤돌아보지 않았다.)']],finish:true}],
  finish:{coin:16400,items:[['hp4',10],['mp4',10]],sub:'이나의 발밑에는 이제 아무런 그림자도 남아 있지 않았다.',info:'녹스와 등 신호 · 이렌'},
  guide(st){if(M.id==='g3c4lusen'){if(!st.b.sig)return {c:12,label:'넬'};if(st.b.signal&&!st.b.ina)return {c:84,label:'썰물'};if(st.b.ina)return {c:94,label:'뼈배'};}
    if(M.id==='g3c4sea'&&st.b.sail)return {c:104,label:'이렌'};if(M.id==='g3c4irene'){if(!st.b.house)return {c:62,label:'일곱째 집'};return {c:80,label:'돔 끝'};}return null;}});
