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
      ['dawn','새벽','(3년이 지나 새벽은 열아홉 살이 되었다. 네 세계의 원이 넓어진 뒤 공허가 계속 좁아지더니, 이제 루센 앞바다 하늘 위에는 죽은 섬 요람섬이 그대로 떠 있다.)'],
      ['miru','미루','하늘의 빈 요람에서 꺼진 아기해들이 떨어지고 있어! 절대 창고에 쌓아 두면 안 돼. 썰물 동굴에 그린 원의 열린 틈으로 흘려보내자.']],
      fn:()=>{S.g2.age19=true;S.g2.meet=null;S.g2.grayF=0;g2Banner('새벽 · 열아홉');},hint:'넬의 등대 — 열석 나눔'},
    {id:'nel',when:{map:'g3c1lusen',talk:'nel'},scene:[],
      hint:'떨어지는 꺼진 아기해를 받는다 — 동료를 흩어 세우면(고르기 → '+KT.cmdHold+' 대기) 넓게 받는다',toast:'아기해 받기 — '+G31.need},
    {id:'fall',when:{map:'g3c1lusen',cond:()=>(chs('g3c1').flags.caught||0)>=G31.need},scene:[],hint:'썰물 동굴 원의 벌어진 틈 쪽으로 — '+KT.repay+' 길게로 줄 세우기'},
    {id:'line',when:{map:'g3c1lusen',cond:()=>!!(chs('g3c1').flags.hd||{}).line},scene:[],hint:'넬의 가운데 딸에게'},
    {id:'dream',when:{map:'g3c1lusen',talk:'nelkid'},scene:[
      ['nel','넬','(겁에 질려 달려오며) 새벽! 미루 언니! 우리 애가 잠꼬대로 란의 자장가를 부르고 있어요! 마을 사람들이 전부 자기가 겪은 적도 없는 남의 기억을 꿈꾸기 시작했어요!']],finish:true}],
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
      ['serafin','세라핀','열다섯 살 때부터 매일 밤 잠들기 전에 고향 티엘에서 죽은 312명의 이름을 셌어. 공허가 먹었던 기억을 돌려주면서 그 사람들이 \'기억그늘\'로 돌아오고 있어.'],
      ['tesa','테사','빚이 사라졌으니 빼앗아 갈 것도 없어요. 그냥 기억해 달라고 찾아온 거예요.']],hint:'테사의 책상'},
    {id:'dream',when:{map:'g3c2night',talk:'tesa'},scene:[],hint:'문 앞의 기억그늘 — 앞에서 '+KT.repay+' 길게 = 이름을 부른다 (공격하지 않는다)'},
    {id:'maren',when:{map:'g3c2night',cond:()=>!!(chs('g3c2').flags.hd||{}).n0},scene:[]},
    {id:'all',when:{map:'g3c2night',cond:()=>(chs('g3c2').flags.hdN||0)>=G32_NAMES.length},scene:[
      ['serafin','세라핀','(계단 앞에 의자를 놓고 한 사람씩 이름을 부르며) 마렌 오스… 이제 편히 가. 숫자 말고 이름으로 불러 줄게. …그런데 테사, 공허의 회색 가장자리가 벌써 루센 앞바다까지 왔대.']],fn:()=>{S.g2.grayF=1;},finish:true}],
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
    {id:'start',when:{map:'g3c3gordin'},card:true,scene:[],
      fn:()=>{S.g2.grayF=Math.max(S.g2.grayF,1);},hint:'고람 시점 — 탱커 몸. 흔들릴 때 발판에서 떨어지지 않게 · 바위 박자 셋을 읽는다('+KT.repay+' 길게)'},
    {id:'heat',when:{map:'g3c3gordin',cond:()=>(chs('g3c3').flags.hdN||0)>=3},fn:()=>g33Read()},
    {id:'readok',when:{map:'g3c3gordin',cond:()=>!!chs('g3c3').flags.read},hint:'맹약의 방 — 헤른 (오른쪽 끝)'},
    {id:'council',when:{map:'g3c3gordin',talk:'hern'},scene:[]},
    {id:'count',when:{map:'g3c3gordin',talk:'tesa'},scene:[
      ['tesa','테사','고람 어르신, 장로님들! 공허가 가운데로 작아지고 있어요. 빈자리가 줄어드니까 섬 세계들이 서로 가까워지고 있고… 이 속도면 얼마 안 가 녹스와 아르타가 정면으로 부딪쳐요!']],fn:()=>{S.g2.meet=111;},go:{map:'g3c3stairs',c:5,r:72}},
    {id:'top',when:{map:'g3c3stairs',y:8},flash:0.6,scene:[
      ['goram','고람','(삼천 단 노역자의 계단을 올라 지상의 하늘을 올려다보며) …저기 회색 하늘이 바로 코앞까지 내려왔구나. 녹스가 아르타 하늘에 보여!']],finish:true}],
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
      plats:[[24,34,15],[56,66,15],[84,94,15]],props:[[6,'rock'],[50,'crystal'],[100,'rock']],start:{c:6,r:17},
      spawns:[[28,17,'g_cradlemoth'],[44,17,'g_ashsun52'],[62,17,'g_cradlemoth'],[78,17,'g_ashsun52'],[92,17,'g_cradlemoth']]},
    {id:'g3c4irene',name:'이렌 · 물 밖으로 나온 돔',cols:90,rows:22,theme:'irene',bright:0.36,ground:18,safe:true,
      props:[[8,'pillar'],[24,'crystal'],[44,'pillar'],[62,'house'],[80,'pillar']],start:{c:6,r:17}}],
  beats:[
    {id:'start',when:{map:'g3c4lusen'},card:true,scene:[],
      fn:()=>{S.g2.grayF=3;},hint:'넬과 등 신호 — 녹스에 대답한다'},
    {id:'sig',when:{map:'g3c4lusen',talk:'nel'},fn:()=>g34Signal()},
    {id:'signal',when:{map:'g3c4lusen',cond:()=>!!chs('g3c4').flags.signal},scene:[
      ['nel','넬','녹스에서 등불 신호가 왔어! 같은 신호로 답해 주자. \'받았다\'는 뜻이야!']],hint:'썰물 쪽 (오른쪽)'},
    {id:'ina',when:{map:'g3c4lusen',at:{c:84,r:17,label:'썰물에서 걸어 나온 사람'}},scene:[],toast:'뼈배가 스스로 동쪽으로'},
    {id:'sail',when:{map:'g3c4sea',cond:()=>g2KillsIn('g3c4sea')>=8},scene:[],hint:'이렌으로 (오른쪽)'},
    {id:'arrive',when:{map:'g3c4sea',x:[100,108]},go:{map:'g3c4irene',c:6,r:17}},
    {id:'house',when:{map:'g3c4irene',at:{c:62,r:17,label:'일곱째 집'}},scene:[]},
    {id:'bell',when:{map:'g3c4irene',x:[76,86]},shake:0.5,scene:[
      ['ina','이나','(500년 만에 물 밖으로 드러난 이렌 돔 벽의 키 눈금을 만지며) …내 키가 열두 살 겨울 그대로야. 어? 잠깐, 새벽! 에코가 내 발밑에서 떨어져서 혼자 회색 공허 쪽으로 걸어가고 있어!'],
      ['dawn','새벽','(그날 밤, 아무도 치지 않았는데 물 밑에 잠겨 있던 이렌의 거대한 종이 공허의 숨결에 맞춰 다섯 번 울렸다.)']],finish:true}],
  finish:{coin:16400,items:[['hp4',10],['mp4',10]],sub:'에코가 물 위를 걸어 혼자 갔다.',info:'녹스와 등 신호 · 이렌'},
  guide(st){if(M.id==='g3c4lusen'){if(!st.b.sig)return {c:12,label:'넬'};if(st.b.signal&&!st.b.ina)return {c:84,label:'썰물'};if(st.b.ina)return {c:94,label:'뼈배'};}
    if(M.id==='g3c4sea'&&st.b.sail)return {c:104,label:'이렌'};if(M.id==='g3c4irene'){if(!st.b.house)return {c:62,label:'일곱째 집'};return {c:80,label:'돔 끝'};}return null;}});
