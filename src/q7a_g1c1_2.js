/* ===== 2탄 1부 「늦은 해」 1장 · 2장 (원고 01 · 02, 기획서 v1.5 5-1) =====
   1장: 이동·받기(D)·엷음·이름 부르기, 미루의 자동 사냥 보기. 2장: 이름 걸기, 매듭 1 → 2, 건네기(R)·빛 단계·고유 기술, 첫 사냥터 G01. */
const G2_KILLS=()=>S.g2.kill||(S.g2.kill={});
{const _de=defeatEnemy;defeatEnemy=function(e){const was=e.gone;_de(e);if(g2On()&&!was&&e.gone){const K=G2_KILLS();K[e.kind]=(K[e.kind]||0)+1;K['@'+M.id]=(K['@'+M.id]||0)+1;}};}
const g2KillsIn=id=>(G2_KILLS()['@'+id]||0);
/* 처치 수 · 받기 횟수는 장 박자 조건(사냥 n마리 · 첫 받기)이 읽는다 — 저장에 남겨 다시 불러와도 처음부터 세지 않게 */
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();o.kill=S.g2.kill||{};o.recvN=S.g2.recvN||0;o.hints=S.hints||{};return o;};}
{const _in=g2InitState;g2InitState=function(o){_in(o);o=o||{};S.g2.kill=o.kill&&typeof o.kill==='object'?Object.assign({},o.kill):{};S.g2.recvN=o.recvN||0;if(o.hints&&typeof o.hints==='object'&&S.hints)Object.assign(S.hints,o.hints);};}
{const _rc=g2Receive;g2Receive=function(){const k=S.g2.knots;_rc();if(S.g2.knots<k)S.g2.recvN=(S.g2.recvN||0)+1;};}
g2Chapter({id:'g1c1',num:'1부 「늦은 해」 · 1장',title:'사흘 늦은 봄',short:'1부 1장',g2party:['miru'],
  maps:[
    {id:'g1c1tower',name:'루센 첫 등대 · 이백열네 칸',cols:40,rows:42,theme:'lusen_tower',bright:0.4,safe:true,ceil:2,ground:39,
      plats:[[4,35,33],[4,35,27],[4,35,21],[4,35,15],[4,35,9]],climbs:[[33,33,38],[6,27,32],[33,21,26],[6,15,20],[33,9,14]],
      props:[[20,'lamp',8],[10,'shelf',8],[26,'fire',8],[16,'lamp',20],[24,'lamp',32]],start:{c:14,r:8},
      portals:[{c:37,r:38,to:'g1c1pier',label:'방파제로'}]},
    {id:'g1c1pier',name:'루센 방파제',cols:110,rows:22,theme:'g_pier',bright:0.28,safe:true,ground:18,
      props:[[8,'house'],[18,'lamp'],[30,'stall'],[44,'lamp'],[88,'lamp'],[100,'rock']],start:{c:5,r:17},
      npcs:[{id:'nel',c:64,r:17},{id:'child',c:60,r:17},{id:'lusenfolk',c:52,r:17},{id:'lusenfolk',c:76,r:17},{id:'child',c:80,r:17}],
      portals:[{c:3,r:17,to:'g1c1tower',label:'첫 등대로'},{c:106,r:17,to:'g1c1alley',label:'덧창 골목으로',need:'recv'}]},
    {id:'g1c1alley',name:'덧창 닫힌 골목',cols:98,rows:22,theme:'g_lusen_shut',bright:0.16,ground:18,
      plats:[[20,32,14],[50,64,14],[72,82,11]],props:[[10,'house'],[28,'house'],[46,'house'],[64,'house'],[86,'house']],start:{c:4,r:17},
      spawns:[[24,16,'g_moth'],[38,16,'g_moth'],[56,12,'g_moth'],[68,16,'g_moth'],[78,9,'g_moth']],
      portals:[{c:3,r:17,to:'g1c1pier',label:'방파제로'}]}],
  beats:[
    {id:'start',when:{map:'g1c1tower'},card:true,scene:[
      ['miru','미루','또 그러고 있네.'],
      ['dawn','새벽','그냥 보고 있어. 얼마나 남았나 싶어서. (춘분 전날 밤. 등잔 앞에 들어 올린 손가락 사이로 불빛이 그대로 비쳐 들어왔다. 해는 네 달을 머물고, 여덟 달을 떠나 있었다.)'],
      ['miru','미루','내일이면 다 돌아올 거야. …새벽. 오늘도 이름을 걸어 둘게.'],
      ['dawn','새벽','(새벽은 열다섯 해 동안 매일 밤 그 말을 들었다. 미루가 이름을 불러야 손바닥에 온기가 돌았다. 새벽의 손바닥에는 장부문이 없었다.)']],
      hint:KT.left+KT.right+' 이동 · '+KT.jump+' 점프 · '+KT.up+KT.down+' 사다리 · 이백열네 칸을 내려가 오른쪽 문으로'},
    {id:'down',when:{map:'g1c1pier',x:[50,84]},scene:[
      ['dawn','새벽','(해가 뜨기 한참 전부터 방파제는 사람들로 가득 찼다. 다들 빈 등잔과 유리병을 들고 있었다. 지난 열다섯 해 동안 해는 한 번도 늦지 않았다.)'],
      ['nel','넬','괜찮아. 해는 와. 꼭 와.'],
      ['dawn','새벽','(검은 하늘은 좀처럼 밝아지지 않았다. 바다 끝이 희미한 잿빛으로 물든 것이 전부였다.)']],
      fn:()=>{S.g2.fade=78;S.g2.called=1;g2Banner('새벽이 엷어진다');}},
    {id:'call',when:{map:'g1c1pier'},scene:[
      ['dawn','새벽','(손가락 끝이 없었다. 아니, 거기 있는데 보이지 않았다.)'],
      ['miru','미루','새벽. 집에 가자.']],
      fn:()=>{S.g2.fade=25;S.g2.called=0;},hint:'왼쪽 아래 「엷음」 — 빛을 제 몸에서 꺼내 쓰면 차오른다. 가득 차면 아무것도 건넬 수 없다. 미루가 이름을 부르면 돌아온다'},
    {id:'line',when:{map:'g1c1pier',at:{c:30,r:17,label:'넬의 배급 줄 · 등잔대'}},scene:[
      ['nel','넬','등대 기름은 엿새 치 남았어요. 배급소 큰 등은 닷새. 오늘 해가 안 오면 어떡하죠?'],
      ['miru','미루','올 거야.'],
      ['nel','넬','미루 언니. 내일도 안 오면요?'],
      ['miru','미루','그럼 모레 오겠지.']],
      fn:()=>{const c=C.seon;c.L=Math.min(c.L,Lmx(c)*0.2);S.g2.knotMax=Math.max(S.g2.knotMax,1);S.g2.knots=Math.max(S.g2.knots,1);},
      hint:KT.claim+': 받기 — 매듭 하나를 풀어 광을 채운다. 매듭은 싸움을 쉬면 다시 묶인다'},
    {id:'recv',when:{map:'g1c1pier',cond:()=>(S.g2.recvN||0)>0},scene:[
      ['dawn','새벽','(등잔을 받아 든 사람들이 고개를 숙였다. 아무도 "또 와"라고 하지 않았다. 해가 아직 오지 않았으니까.)']],
      toast:'둘째 날 · 덧창이 닫힌다',hint:'오른쪽 끝 → 덧창 골목'},
    {id:'shut',when:{map:'g1c1alley',x:[4,16]},scene:[
      ['dawn','새벽','(둘째 날이 되자 루센의 덧창이 하나둘 닫혔다. 골목은 한 칸씩 어두워졌다.) 미루, 저기 봐.'],
      ['miru','미루','무서워서 그래. 해가 안 오면 지금 손에 쥔 게 전부가 되니까.']],
      hint:'미루는 명령하지 않아도 알아서 사냥한다 — 새벽은 따라가며 떨어진 것을 줍자 · 골목 끝 냄새 쪽으로'},
    {id:'smell',when:{map:'g1c1alley',x:[86,96]},scene:[
      ['dawn','새벽','미루. 달큰한 냄새가 나. 살구를 너무 오래 두어서 물러진 것 같은.'],
      ['miru','미루','누가 빛을 가둬 두었구나. 열다섯 해 동안 아무도 가둬 둔 적이 없어서 나도 몰라.'],
      ['miru','미루','(그날 밤 미루는 새벽의 이름을 세 번 불렀다.) 내 손은 회색이 되어도 괜찮아. 해가 오면 금방 돌아오니까.']],
      toast:'사흘째 새벽 · 다시 방파제로',hint:'방파제 가운데로'},
    {id:'day3',when:{map:'g1c1pier',x:[50,84],cond:()=>bDone('g1c1','smell')},bright:0.75,brightMap:'g1c1pier',scene:[
      ['dawn','새벽','(사흘째 새벽. 바닷바람이 불어왔다. 바람은 새벽을 스치지 않고 열린 창을 지나듯 그대로 지나갔다.)'],
      ['miru','미루','새벽. …새벽.'],
      ['dawn','새벽','(잿빛이 푸르스름하게 번지고, 해의 가장자리가 물 위로 올라왔다. "왔네." 짧은 인사가 숨결처럼 방파제 끝까지 번져 갔다.)'],
      ['dawn','새벽','미루. 해가 덜 왔어.'],
      ['','바다의 목소리','바다의 목소리: 세온.'],
      ['dawn','새벽','(아무도 바다 쪽을 돌아보지 않았다. 긴 밤이 끝날 때마다 미루가 잠결에 부르던 이름이었다.)']],
      finish:true}],
  finish:{coin:200,items:[['hp1',5]],sub:'세온. 미루가 잠결에 부르던 두 글자.',info:'1부 「늦은 해」 시작 · 해가 늦은 날 3'},
  things(cam){if(M.id==='g1c1alley'){const X=90*TS-cam.x,Y=18*TS-cam.y;for(let i=0;i<6;i++){g.fillStyle='rgba(255,170,60,'+(0.15+0.1*Math.sin(S.time*2+i))+')';g.fillRect(Math.round(X-10+i*4),Math.round(Y-6-i%3*3),3,6);}}},
  lights(cam){if(M.id==='g1c1tower')light(20*TS+8-cam.x,8*TS-cam.y,100,'rgba(255,214,150,A)');if(M.id==='g1c1alley')light(90*TS-cam.x,17*TS-cam.y,50,'rgba(255,170,70,A)');}
});
g2Chapter({id:'g1c2',num:'1부 「늦은 해」 · 2장',title:'이름 거는 날',short:'1부 2장',prev:'g1c1',g2party:['miru'],
  maps:[
    {id:'g1c2square',name:'루센 배급소 광장',cols:100,rows:22,theme:'g_lusen_spring',bright:0.8,safe:true,ground:18,
      props:[[8,'house'],[22,'stall'],[36,'lamp'],[50,'banner'],[64,'lamp'],[76,'house'],[90,'stall']],start:{c:6,r:17},
      npcs:[{id:'nel',c:44,r:17},{id:'child',c:40,r:17},{id:'child',c:54,r:17},{id:'lusenfolk',c:30,r:17},{id:'lusenfolk',c:60,r:17},{id:'durnan',c:72,r:17},
        {id:'g2scribe',c:20,r:17,after:'hunted'}],
      portals:[{c:97,r:17,to:'g1c2rocks',label:'G01 · 루센 갯바위',need:'stairs'},{c:3,r:17,to:'g1c1pier',label:'방파제로'},{c:12,r:17,to:'g1c3hall',label:'카논 가는 마차',needCh:'g1c2'}]},
    {id:'g1c2rocks',name:'G01 · 루센 갯바위',cols:150,rows:28,theme:'g_rocks',bright:0.75,ground:25,
      plats:[[14,30,21],[40,58,21],[70,90,21],[100,120,21],[128,142,21],[24,40,17],[60,76,17],[92,108,17],[118,134,17],[44,60,13],[80,98,13],[110,126,13]],
      climbs:[[16,21,24],[56,21,24],[88,21,24],[140,21,24],[38,17,20],[74,17,20],[106,17,20],[58,13,16],[96,13,16]],
      props:[[10,'rock'],[34,'rock'],[66,'rock'],[112,'rock'],[146,'rock']],start:{c:4,r:24},
      spawns:[[20,24,'g_moth'],[32,24,'g_moth'],[46,24,'g_moth'],[62,24,'g_moth'],[78,24,'g_moth4'],[96,24,'g_moth4'],[114,24,'g_moth4'],[132,24,'g_moth4'],
        [22,20,'g_moth'],[50,20,'g_moth'],[80,20,'g_moth4'],[110,20,'g_moth4'],[30,16,'g_moth'],[68,16,'g_moth4'],[100,16,'g_moth4'],[126,16,'g_moth4'],[52,12,'g_moth4'],[88,12,'g_moth4'],[118,12,'g_moth4']],
      portals:[{c:2,r:24,to:'g1c2square',label:'광장으로'}]}],
  beats:[
    {id:'start',when:{map:'g1c2square'},card:true,scene:[
      ['dawn','새벽','(이름 걸기 날은 해가 돌아온 지 이레째 되는 날 정오에 열렸다. 맨발로 줄을 선 아이들이 서로 손바닥을 맞대고 이름을 걸었다.)']],hint:'광장 가운데 「이름 거는 돌」'},
    {id:'stone',when:{map:'g1c2square',at:{c:50,r:17,label:'이름 거는 돌'}},flash:0.6,scene:[
      ['nelkid','셋','저, 새벽 오빠한테 걸래요.'],
      ['dawn','새벽','(아홉 살 셋이 새벽의 빈 손바닥에 손을 맞댔다. 셋의 장부문만 혼자 빛났다. 아무것도 대답하지 않았다.)'],
      ['nelkid','셋','그럼 오빠는 누가 걸어 줘요?'],
      ['miru','미루','내가 걸어 줄 거야.']],
      fn:()=>{S.g2.knotMax=Math.max(S.g2.knotMax,2);S.g2.knots=S.g2.knotMax;g2Banner('매듭 +1 · 받기를 두 번 할 수 있다');}},
    {id:'stairs',when:{map:'g1c2square',at:{c:86,r:17,label:'방파제 끝 계단'}},scene:[
      ['dawn','새벽','나는 왜 장부문이 없어?'],
      ['miru','미루','장부문은 태어나고 백 일째 되는 날, 이름을 올리면서 새기는 거야. 너한테는 그 백 일째가 없었거든. 춘분이었어. 물 빠진 썰물 동굴 앞에 네가 서 있었어. 손을 내밀더라. 네가 먼저.'],
      ['miru','미루','그 이전에는…… 처음의 기둥 밑동에 두 글자가 새겨져 있대. 너는 그 두 글자가 새겨지던 순간에 온 거야. 해에게 자기 이름을 건넨 사람. 내가 알던 사람이었어.'],
      ['dawn','새벽','세온? 미루가 자면서 불러. 긴 밤이 끝날 때마다. 그리고 바다에서도 들렸어.'],
      ['miru','미루','다음에 또 그 소리가 부르면, 절대 대답하지 마. 그건 네 이름이 아니니까.']],
      hint:'오른쪽 끝 → G01 · 루센 갯바위'},
    {id:'hunt',when:{map:'g1c2rocks',x:[4,16]},scene:[
      ['miru','미루','갯바위 쪽은 나도 같이 갈게. 혼자 애쓰지 말고 네 빛을 나한테 건네. 이름을 부르듯이.']],
      hint:KT.repay+': 고른 동료에게 건네기 — 광 20% · 빛 1단 오를 때마다 공격 +25% · 2단부터 고유 기술 · '+KT.cmdOrder+' 지금 써 · 빛은 12초마다 한 단씩 썩는다'},
    {id:'hunted',when:{map:'g1c2rocks',cond:()=>S.g2.stats.gives>=3&&g2KillsIn('g1c2rocks')>=8},scene:[
      ['dawn','새벽','(건넨 만큼 가벼워졌는데, 이상하게 덜 추웠다.)']],
      hint:'갯바위는 언제든 다시 와서 사냥할 수 있다(G01) · 광장 왼쪽 서기에게'},
    {id:'letter',when:{map:'g1c2square',talk:'g2scribe'},scene:[
      ['g2scribe','카논 전령','매듭장부의 주인 미루 님께 올립니다. 장부청 원장 세라핀 님의 편지입니다. 아르타 어디나 똑같이 사흘 늦었습니다. 게다가 빛의 양이 작년의 89퍼센트밖에 되지 않습니다.'],
      ['miru','미루','세 세계 회의를 연다고 하네요.'],
      ['g2scribe','카논 전령','꼭 와 달라고 거듭 이르셨습니다. 이번 회의에는 되셈회에서도 나오니까요. 모든 걸 다시 세자는 사람들입니다.'],
      ['dawn','새벽','나도 갈래. 미루가 떠나면 밤마다 내 이름은 누가 불러 줘?'],
      ['miru','미루','그래. 열다섯 살답게 내 옆에 꼭 붙어 있어.']]},
    {id:'seal',when:{map:'g1c2square'},scene:[
      ['g2scribe','카논 전령','장부님께서 급히 보내셨습니다. 회의 때까지 기다릴 수가 없어서요. …되셈회가 옛 대원장의 봉인을 풀었습니다.']],finish:true}],
  finish:{coin:400,items:[['hp1',6],['mp1',3]],sub:'열다섯 해 동안 한 줄도 쓰지 않은 책이 다시 펼쳐졌다.',info:'매듭 2 · 사냥터 G01 열림 · 광장에서 「카논 가는 마차」',},
  g2after(){S.g2.knotMax=Math.max(S.g2.knotMax,2);},
  idle:{nel:()=>'덧창은 제가 열게 할게요. 언니는 카논 일만 생각해요.',child:'오빠 손은 왜 비쳐요?',lusenfolk:'왔네. 늦게 왔지만.',durnan:'…덧창은 내일 열 거요. 내일은.'}
});
