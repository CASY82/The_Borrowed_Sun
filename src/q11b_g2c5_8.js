/* ===== 2탄 2부 「바깥」 5~8장 (원고 17~20, 기획서 v1.5 5-2) =====
   5장 「기둥이 기운다」: 기울기 HUD 손가락 1 → 2 · 몸 풀림(새벽 광 최대 감소) · 환시 — 하얀 바다의 기둥 · 고람의 매듭 · 새벽이 렌즈를 기울이고 쓰러진다.
   6장 「두 글자」: 에코 시점 · 소리 실 셋 따라가기 · 에코의 고민(이름을 줄까, 미루의 첫 부름을 틀까) · 손가락 셋이 돌아온다.
   7장 「셈지기 둘」: 테사 시점 + 이나 + 손님 하제 · 뼈 판 셈(줄=탑 · 동그라미=층 · 점=깬 층) · 네 세계 원 셈 · 「건넬 빛」 첫 기입.
   8장 「매듭섬, 다시 매듭섬」: 묶인 그림자 · 닫힌 원 장부 · 미루의 모래 그림(가운데 기둥) · 죽은 섬 추격 갑판 방어 · G08. */
/* ---------- 5장 · 기둥이 기운다 ---------- */
g2Chapter({id:'g2c5',num:'2부 「바깥」 · 5장',title:'기둥이 기운다',short:'2부 5장',prev:'g2c4',
  maps:[
    {id:'g2c5dock',name:'란 · 렌즈지기 부두 (밤)',cols:104,rows:24,theme:'g_harbor',bright:0.34,ground:20,
      plats:[[20,32,17],[44,56,17],[66,78,17],[86,98,17],[28,40,13],[56,66,13],[78,90,13]],climbs:[[24,17,19],[48,17,19],[70,17,19],[90,17,19],[32,13,16],[60,13,16],[82,13,16]],
      props:[[4,'ship'],[16,'lamp'],[38,'pillar'],[62,'lamp'],[84,'pillar'],[100,'lamp']],start:{c:6,r:19},
      npcs:[{id:'goram',c:12,r:19,after:'walk'},{id:'haze',c:94,r:19,after:'knot'}],
      spawns:[[28,19,'g_portdrop33'],[40,19,'g_towerworm36'],[54,19,'g_portdrop33'],[68,19,'g_towerworm36'],[80,19,'g_portdrop33'],[50,16,'g_towerworm36'],[72,16,'g_portdrop33'],[60,12,'g_towerworm36']]},
    {id:'g2c5pillar',name:'환시 · 하얀 바다의 기둥',cols:80,rows:22,theme:'g_origin',bright:0.8,ground:18,safe:true,
      props:[[40,'pillar']],start:{c:6,r:17}}],
  beats:[
    {id:'start',when:{map:'g2c5dock'},card:true,scene:[
      ['haze','하제','(뼈 판에 원 열여덟, 줄 하나. 탑이 무너진 날엔 원 대신 줄을 그었다.) 스무날째다. 저녁에 스무 번째 원을 그린다.'],
      ['dawn','새벽','(새끼손가락 끝이 머리카락보다 가는 빛 실로 풀려 하얀 쪽으로 나부낀다. 깜빡임과 달리, 풀린 끝은 돌아오지 않는다.)'],
      ['ina','이나','몸이 풀리고 있어. 새벽이 쥘 수 있는 빛도 같이 줄어.'],
      ['echo','에코','(공허 건너편을 본다.) 돌이 울어.']],
      fn:()=>{S.g2.dayN=20;S.g2.tilt=1;S.g2.unravel=1;calc(C.seon);},toast:'몸 풀림 1 — 새벽 광 최대 −15%',hint:'적게 쥔 빛으로 버티기 — 동료는 0~1단이어도 싸운다 · 부두 끝 렌즈 아래로'},
    {id:'walk',when:{map:'g2c5dock',cond:()=>g2KillsIn('g2c5dock')>=10},scene:[
      ['goram','고람','(그물 바늘을 꺼낸다.) 손 줘 봐. 오른손.'],
      ['goram','고람','(세 손가락에서 풀린 실을 하나씩 매듭짓는다. 매듭마다 고람의 손등 빛이 조금씩 빠진다.) 고람이 새벽에게 건넨다.'],
      ['goram','고람','매듭은 당기는 게 아니다. 제자리에 가만히 놓아두는 거다. 실이 더 안 풀리게.'],['dawn','새벽','고람 손이 어두워져요.'],['goram','고람','늙은 손이다. 원래 어둡다.']],
      toast:'고람의 매듭 — 오른손 세 손가락',hint:'렌즈 아래 하제에게'},
    {id:'knot',when:{map:'g2c5dock',x:[86,100]},scene:[
      ['haze','하제','렌즈로 봐라. 처음의 기둥이다.']],go:{map:'g2c5pillar',c:6,r:17}},
    {id:'vision',when:{map:'g2c5pillar',x:[28,52]},flash:0.6,scene:[
      ['dawn','새벽','(온통 하얀 바다. 기둥 하나. 낮인데도 손가락 하나만큼 기울어 있다.)'],
      ['dawn','새벽','(일곱 이름이 번갈아 꺼졌다 켜진다. 고르지 못한 맥박처럼. 밑동의 두 글자는 젖은 종이 위 먹물처럼 번져 있다.)'],
      ['haze','하제','(목소리만.) 기둥은 해가 처음을 지날 때 빛을 받아 버틴다. 올해는 해가 안 지나갔다. 밤이면 손가락 둘씩 기운다.'],
      ['haze','하제','넘어지면 맡긴 이름들이 풀린다. 맡긴 사람들은 다 죽었다. 이름도 죽은 거다.'],['ina','이나','(목소리만.) 다 죽진 않았어.']],
      go:{map:'g2c5dock',c:92,r:19},fn:()=>{S.g2.tilt=1;}},
    {id:'ask',when:{map:'g2c5dock',talk:'haze'},scene:[
      ['tesa','테사','(장부의 「붙잡은 빛」 칸에 새 줄을 쓴다.) "처음 — 기둥. 스무날. 기울기 손가락 하나."'],
      ['miru','미루','하제. 한 바퀴만. 처음을 한 번만 지나가게 해 줘.'],
      ['haze','하제','한 바퀴는 한 해다. 꽃담의 어머니는 31층에 있다. 열하루 남았다. 아버지는 33층이다.'],
      ['haze','하제','만 명과 하나다.'],['dawn','새벽','(그 말을 할 때, 하제의 가슴 빛이 딱 한 번 렌즈와 같은 박자로 돌았다.)']]},
    {id:'night',when:{map:'g2c5dock',at:{c:98,r:19,label:'렌즈 기울이는 손잡이'}},shake:0.6,scene:[
      ['dawn','새벽','(밤. 혼자 렌즈를 기울였다. 이나와 에코가 말없이 따라왔다.)'],
      ['dawn','새벽','(실이 보였다. 새벽의 가슴뼈에서 기둥 밑동의 두 글자까지 이어진 실.)'],
      ['dawn','새벽','(왼손이 다 풀렸다. 무릎이 꺾였다.)'],
      ['dawn','새벽','(두 글자가 풀리며 누군가를 부르는 소리가 났다.)'],['echo','에코','(그 소리를 두 음절로 그대로 따라 한다.)'],
      ['ina','이나','(창백하다.) 에코, 그건—'],['dawn','새벽','(자기 이름이 아닌 이름으로 불리고 있었다.)']],
      fn:()=>{S.g2.tilt=2;S.g2.unravel=2;calc(C.seon);},finish:true}],
  finish:{coin:5000,items:[['hp3',10],['mp3',8]],sub:'기둥은 밤이면 손가락 둘만큼 기운다.',info:'처음의 기둥 기울기 · 몸 풀림 2 (광 최대 −30%)'},
  guide(st){if(M.id!=='g2c5dock')return null;if(st.b.walk&&!st.b.knot)return {c:92,label:'렌즈 아래'};if(st.b.vision&&!st.b.ask)return {c:94,label:'하제'};if(st.b.ask&&!st.b.night)return {c:98,label:'렌즈 손잡이'};return null;}});

/* ---------- 6장 · 두 글자 (에코 시점) ---------- */
function g26Choose(){talk('echo','에코',['(이나가 잠든 사이. 에코는 그 이름을 갖고 있다. 열다섯 해 전 그늘계에서 떨어져 내려온 두 음절. 한 번도 낸 적 없는 소리.)','실은 그 이름을 찾아와 에코 쪽으로 감긴다. 어떻게 할까.'],[
  {label:'그 이름을 새벽에게 준다',fn:()=>talk('haze','하제',['그 이름을 주면 실은 다 돌아온다. 대신 밑동이 빈다. 기둥은 그날 밤 넘어지고, 일곱 이름이 떨어진다.'],null,()=>talk('ina','이나',['(잠결에) 그 이름으로 대답하면… 새벽이 새벽이 아닐 수도 있어.'],null,g26Choose))},
  {label:'아무 소리도 내지 않는다',fn:()=>talk('echo','에코',['(실이 한 가닥 더 풀린다. 새벽의 손목까지.) …이건 아니야.'],null,g26Choose)},
  {label:'공허 여드레째 터진 거품 — 썰물 동굴의 첫 부름을 낸다',good:true,fn:()=>{chs('g2c6').flags.call=1;}}]);}
g2Chapter({id:'g2c6',num:'2부 「바깥」 · 6장',title:'두 글자',short:'2부 6장',prev:'g2c5',pov:'echo',g2party:[],
  maps:[
    {id:'g2c6shadow',name:'란 · 그림자 쪽 (에코가 듣는 란)',cols:100,rows:24,theme:'g_shadow',bright:0.26,ground:20,
      plats:[[16,28,17],[38,50,17],[60,72,17],[80,92,17],[26,36,13],[52,62,13],[74,84,13],[40,48,9]],climbs:[[20,17,19],[42,17,19],[64,17,19],[84,17,19],[30,13,16],[56,13,16],[78,13,16],[44,9,12]],
      props:[[6,'ship'],[24,'pillar'],[46,'lamp'],[68,'pillar'],[94,'ship']],start:{c:5,r:19},
      spawns:[[24,19,'g_bound'],[44,19,'g_towerworm36'],[66,19,'g_bound'],[86,19,'g_towerworm36'],[56,16,'g_bound'],[78,12,'g_towerworm36']]}],
  beats:[
    {id:'start',when:{map:'g2c6shadow'},card:true,scene:[
      ['echo','에코','(에코의 귀로.) 나는 내 소리가 없어. 들은 소리를 하나도 안 버리고 붙잡아 둘 뿐이야. 이나가 \'에코 목소리\'라고 불러 주는 건, 여러 소리를 잘게 섞은 거야.'],
      ['echo','에코','새벽이 쓰러진 밤부터 실이 세 가닥 보여. 하나는 하얀 쪽으로, 하나는 렌즈로, 하나는— 나한테로.'],
      ['echo','에코','이나는 자. 나는 좀 돌아다녀도 돼. 멀리는 안 돼.']],hint:'에코 시점 — 소리 실 셋을 따라가 R 길게로 듣는다'},
    {id:'threads',when:{map:'g2c6shadow',cond:()=>(chs('g2c6').flags.hdN||0)>=3},scene:[
      ['echo','에코','첫째 실은 하얀 쪽. 둘째 실은 렌즈. 셋째 실은… 내가 가진 이름으로 감겨.'],
      ['echo','에코','열다섯 해 전. 그늘계. 이렌 우물 아래, 공허 바닥 가까운 데. 세온이 기둥에 맡기기 전에 자기 입으로 마지막으로 말한 이름이 떨어져 내려왔어.'],
      ['echo','에코','이나가 말렸어. "그건 우리 게 아니니까." 그래서 한 번도 안 냈어.']]},
    {id:'choose',when:{map:'g2c6shadow',at:{c:46,r:8,label:'실이 모이는 자리'}},fn:()=>g26Choose()},
    {id:'call',when:{map:'g2c6shadow',cond:()=>!!chs('g2c6').flags.call},flash:0.6,scene:[
      ['echo','에코','(루센의 이른 아침, 첫 빛과 함께 먹힌 소리. 썰물 동굴. 젊은 미루의 목소리.)'],
      ['echo','미루의 목소리','…안녕. … 이름이 없으면 내가 지어 줄게. 지금 해가 오고 있어. … 새벽.'],
      ['dawn','새벽','(실이 한 가닥씩 되돌아온다.)'],['miru','미루','(달려온다.) 새벽.'],['tesa','테사','새벽.'],['ina','이나','(깨어서) 새벽.'],['goram','고람','(마지막 계단에 올라서며, 숨이 턱까지 찬 갈라진 목소리로.) 이놈아, 새벽아!'],
      ['dawn','새벽','(왼손 엄지, 검지, 중지가 돌아왔다. 약지와 새끼는 실로 남았다. 고람이 두 매듭을 더 엮었다.)'],
      ['echo','에코','내려놓은 걸 다시 쥐어 주면, 그건 건네는 게 아니라 돌려보내는 거야.'],
      ['haze','하제','(그림자만 흔들린다. 부르지는 않는다.) 그 이름. 버리지 마라.'],
      ['echo','에코','(공허가 처음으로 부르는 소리를 낸다. 에코는 처음으로 따라 하지 못한다.) …부르는 쪽도, 불리는 쪽도 아직 이름이 없어.']],
      fn:()=>{S.g2.unravel=1;calc(C.seon);},finish:true}],
  finish:{coin:5400,items:[['hp3',10],['mp3',10]],sub:'"내려놓은 걸 다시 쥐어 주면, 그건 건네는 게 아니라 돌려보내는 거야."',info:'에코 시점 · 소리 실 · 몸 풀림 2 → 1'},
  spots(st){if(M.id!=='g2c6shadow')return [];return [{id:'t1',c:30,r:12,sec:1,label:'첫째 실 (하얀 쪽)',col:'#ffffff',say:'하얗고 가는 소리. 처음 쪽.'},
    {id:'t2',c:66,r:16,sec:1,label:'둘째 실 (렌즈)',col:'#ffd890',say:'천 바퀴에 한 번 우는 유리 소리.'},{id:'t3',c:88,r:19,sec:1,label:'셋째 실 (에코)',col:'#c8d8ff',say:'두 음절. 에코 쪽으로 감긴다.'}];},
  guide(st){if(M.id!=='g2c6shadow')return null;if(!st.b.threads)return g2SpotGuide(st);if(!st.b.choose)return {c:46,r:8,label:'실이 모이는 자리'};return null;}});

/* ---------- 7장 · 셈지기 둘 (테사 시점 + 이나 + 손님 하제) ---------- */
function g27Count(){const f=chs('g2c7').flags,n=f.ct||0;const Q=[
  ['haze','하제','(뼈 판 뒷면. 줄이 일흔둘, 줄마다 동그라미, 몇 개엔 점.) 읽어 봐라, 장부쟁이.',[['줄 = 사람, 동그라미 = 빚',0],['줄 = 탑, 동그라미 = 층, 점 = 깬 층',1],['줄 = 날, 동그라미 = 해',0]],'아니다. 판 앞면이 날이다. 뒷면은 도시다.'],
  ['tesa','테사','(셈한다.) 탑 일흔둘. 잠든 사람이 백만 조금 못 되고, 깬 사람이 이십만 남짓. 가장 높은 탑이 107층이면, 지금 21층까지 깼으니까—',[['86일 더',1],['107일 더',0],['21일 더',0]],'(테사가 다시 센다.) 아니에요. 깬 층은 빼야 해요.'],
  ['ina','이나','해 한 바퀴는 열두 달이야. 지금은 처음 두 달, 녹스 다섯 달, 아르타 다섯 달. 원을 넓혀 란을 넣으면 처음 한 달, 란 서너 달, 녹스 넉 달, 아르타 서너 달. 그럼 아르타의 긴 밤은.',[['일곱 달 그대로',0],['아홉 달',1],['다섯 달',0]],'아니야. 봄 여름이 짧아지는 만큼 밤이 길어져.'],
  ['ina','이나','녹스 씨앗 들판은 해 한 번에 한 뼘. 서른 번 더 필요해. 해가 엷어지면.',[['서른 번 그대로',0],['예순 번 — 한 세대 늦어',1],['열다섯 번',0]],'엷은 해는 씨앗 하나를 하루 내내 적셔야 펼친다. 두 배가 걸려.']];
  if(n>=Q.length){f.counted=1;return;}const [who,nm,q,ops,bad]=Q[n];
  talk(who,nm,[q],ops.map(([l,ok])=>({label:l,good:!!ok,fn:()=>{if(ok){f.ct=n+1;floats.push({x:P.x+5,y:P.y-20,t:'셈 '+(n+1)+'/4',life:1,col:'#ffe08a'});g27Count();}else talk(who,nm,[bad],null,g27Count);}})));}
g2Chapter({id:'g2c7',num:'2부 「바깥」 · 7장',title:'셈지기 둘',short:'2부 7장',prev:'g2c6',pov:'tesa',g2party:['ina','haze'],
  maps:[
    {id:'g2c7count',name:'란 · 기록관 셈방',cols:90,rows:24,theme:'g_archive',bright:0.4,ground:20,
      plats:[[18,30,17],[42,54,17],[64,76,17],[28,38,13],[54,64,13]],climbs:[[22,17,19],[46,17,19],[68,17,19],[32,13,16],[58,13,16]],
      props:[[6,'shelf'],[14,'lamp'],[36,'shelf'],[60,'shelf'],[82,'lamp']],start:{c:5,r:19},
      npcs:[{id:'goram',c:10,r:19}],
      spawns:[[30,19,'g_towerworm36'],[50,19,'g_portdrop33'],[72,19,'g_towerworm36'],[48,16,'g_portdrop33'],[60,12,'g_towerworm36']]}],
  beats:[
    {id:'start',when:{map:'g2c7count'},card:true,scene:[
      ['tesa','테사','(테사의 눈으로. 케달의 등잔을 켜고, 기록관 맨 아래 벽을 옮겨 적는다.) 해가 머문 지 스무나흘. 기둥 기울기, 손가락 셋.'],
      ['tesa','테사','새벽 실은 매일 나와요. 둘, 다섯, 일곱 가닥. 에코의 옛 부름은 두 번째부터 안 들었어요. 미루 씨가 직접 부르면 한두 가닥.'],
      ['goram','고람','나머지는 내가 맺는다. 스물둘.'],['tesa','테사','(고람의 손등 밝기가 절반이다. 장부에 적지 않는다.)']],
      fn:()=>{S.g2.dayN=24;S.g2.tilt=2;},hint:'테사 시점 — 고임을 정리하고, 셈방 안쪽의 하제에게'},
    {id:'clean',when:{map:'g2c7count',cond:()=>g2KillsIn('g2c7count')>=6},toast:'셈방 안쪽 — 하제의 뼈 판'},
    {id:'board',when:{map:'g2c7count',at:{c:80,r:19,label:'하제의 뼈 판'}},fn:()=>g27Count()},
    {id:'counted',when:{map:'g2c7count',cond:()=>!!chs('g2c7').flags.counted},scene:[
      ['tesa','테사','기둥은 안 넘어져요. 란은 일 년 안에 다 깨요. 대신 아르타는 긴 밤이 아홉 달, 녹스는 한 세대 늦어요.'],
      ['tesa','테사','(장부 「건넬 빛」 칸의 괄호를 지운다. 처음으로 그 칸에 글자를 쓴다.)'],
      ['tesa','테사','"아르타가 란에게 건넨다 — 두 달." "녹스가 란에게 건넨다 — 한 달." "란이 처음에게 건넨다 — 지나갈 길."'],
      ['haze','하제','(장부를 오래 내려다본다. 원 바깥에 있던 점이 원 위에 올라가 있다.) 네가 줄 수 없는 것을 적었군.'],['tesa','테사','물으려고 세는 거예요.'],['haze','하제','…세지 마라. 가지려고는.'],
      ['haze','하제','(펜을 받아 끝이 벌어진 원을 그리려다, 손이 먼저 틈을 가로지르는 줄을 긋는다. 묶음이 된다.) 손이 먼저 안다.'],
      ['haze','하제','원이 넓어지면 길어진다. 해가 엷어진다. 씨앗은 하루 내내 빛을 마셔야 펼쳐진다. 반만 펼쳐진 씨앗을… 본 적이 있다.'],
      ['haze','하제','해 보는 동안 우리는 무엇을 걸지? 엷은 해로는 탑 하나도 못 깨운다.'],
      ['tesa','테사','(장부에) "해의 진하기 — 아직 세지 않음."']],finish:true}],
  finish:{coin:5800,items:[['hp3',10],['mp3',10],['g2m_ex_tesa3',1]],sub:'"세지 마라. 가지려고는."',info:'테사 시점 · 네 세계 원 셈 · 테사의 「건넬 빛」 칸'},
  guide(st){if(M.id!=='g2c7count')return null;if(st.b.clean&&!st.b.board)return {c:80,label:'뼈 판'};return null;}});

/* ---------- 8장 · 매듭섬 ---------- */
function g28Sand(){const f=chs('g2c8').flags,n=f.sd||0;const Q=[
  ['miru','미루','(물가 모래에 원을 그린다. 처음, 녹스, 아르타. 그리고 란.) 원 위에 넷. 그리고—',[['원을 닫는다',0],['원 가운데에 점 하나',1],['원 밖에 점 하나 더',0]],'닫힌 원은 이 섬이야. 다 같이 붙잡고만 있다가, 하룻밤에 다 꺼졌어.'],
  ['miru','미루','가운데 점이 처음이야. 원에 없고, 누구한테도 안 걸린 기둥. 모두가 거기 매달려. 그럼 이 줄은—',[['가운데에서 원 위 점마다 (바퀴살)',1],['점에서 점으로 (갈고리)',0]],'그건 이 섬 장부야. 이름에서 이름으로. 밖도 안도 없어.']];
  if(n>=Q.length){f.sand=1;return;}const [who,nm,q,ops,bad]=Q[n];
  talk(who,nm,[q],ops.map(([l,ok])=>({label:l,good:!!ok,fn:()=>{if(ok){f.sd=n+1;g28Sand();}else talk(who,nm,[bad],null,g28Sand);}})));}
const G28={dur:60,lamp:40};
function g28Def(){const st=chs('g2c8');return M.id==='g2c8deck'&&st.b.chase&&!st.b.escaped;}
g2Chapter({id:'g2c8',num:'2부 「바깥」 · 8장',title:'매듭섬, 다시 매듭섬',short:'2부 8장',prev:'g2c7',
  maps:[
    {id:'g2c8knot',name:'매듭섬 · 잿빛 해안',cols:110,rows:24,theme:'g_ashisle',bright:0.32,ground:20,
      plats:[[18,30,17],[40,52,17],[62,74,17],[84,96,17],[28,38,13],[54,64,13],[76,86,13]],climbs:[[22,17,19],[44,17,19],[66,17,19],[88,17,19],[32,13,16],[58,13,16],[80,13,16]],
      props:[[6,'ship'],[16,'ruin'],[34,'bone'],[50,'ruin'],[70,'bone'],[92,'ruin'],[104,'bone']],start:{c:6,r:19},
      spawns:[[26,19,'g_bound'],[38,19,'g_bound'],[54,19,'g_bound45'],[70,19,'g_bound'],[86,19,'g_bound45'],[46,16,'g_bound'],[68,16,'g_bound45'],[82,12,'g_bound45']],
      portals:[{c:108,r:19,to:'g2f_dead',label:'G08 · 죽은 섬 잿빛 해안',needCh:'g2c8'}]},
    {id:'g2c8deck',name:'공허 가장자리 · 뼈배 갑판 (추격)',cols:96,rows:22,theme:'g_voiddeck',bright:0.3,ground:18,
      plats:[[20,30,15],[66,76,15]],props:[[6,'bone'],[40,'lamp'],[56,'lamp'],[90,'bone']],start:{c:44,r:17}}],
  beats:[
    {id:'start',when:{map:'g2c8knot'},card:true,scene:[
      ['dawn','새벽','(뼈배로 반나절. 공허 가장자리의 회색 섬. 미루, 고람, 그리고 이나 발밑에서 길게 늘어나 따라온 에코.)'],
      ['dawn','새벽','(몸 없는 그림자 수백. 손목끼리 끈과 매듭으로 그물처럼 묶여 있다. 소리가 없다.)'],
      ['miru','미루','여기 와 봤어. 세온이랑. 세온이 매듭을 풀어 주려다 끝내 못 풀었어.']],hint:'묶인 그림자는 동료를 4초 묶는다 — 그 동료에게 건네면 풀린다 · 물가의 뼈 판 장부로'},
    {id:'shadows',when:{map:'g2c8knot',cond:()=>g2KillSum(['g_bound','g_bound45'])>=10},toast:'물가의 뼈 판 장부'},
    {id:'ledger',when:{map:'g2c8knot',at:{c:60,r:19,label:'뼈 판 장부'}},scene:[
      ['dawn','새벽','(이름에서 이름으로 갈고리를 건 닫힌 원. 바깥도 안쪽도 없다.)'],
      ['miru','미루','한 명이 꺼지자 차례로 꺼졌대. 하룻밤에 다.'],
      ['miru','미루','세온이 그랬어. "다 같이 붙잡고만 있으면, 아무도 붙잡혀 있지 않은 거야."']],fn:()=>g28Sand()},
    {id:'sand',when:{map:'g2c8knot',cond:()=>!!chs('g2c8').flags.sand},scene:[
      ['miru','미루','닫힌 원도 죽어. 하제의 원. 기둥 없는 원도 죽어. 이 섬.'],
      ['miru','미루','볼모법은 거꾸로 알아들은 거야. 처음은 원에 없어. 아무한테도 안 걸렸어. 그런데 다들 거기 매달려.'],
      ['miru','미루','세온은 이름을 맡긴 게 아니었어. 준 거야.'],
      ['dawn','새벽','그럼 둘 다 해야 해. 원도 넓히고, 기둥도 다시 세우고.'],['dawn','새벽','…꼭 해가 아니어도 돼.'],
      ['dawn','새벽','(그물 맨 끝, 손목 끈의 끝이 풀린 아이 그림자 하나. 다른 그림자보다 더 엷다. 꺼진 게 아니라 어디론가 간 것 같다.)'],
      ['goram','고람','(손등이 거의 회색이다.) 배로 가자. 섬이 움직인다.']],hint:'뼈배로 (오른쪽)'},
    {id:'chase',when:{map:'g2c8knot',x:[100,108]},go:{map:'g2c8deck',c:44,r:17},scene:[
      ['ina','이나','죽은 섬들이 따라오고 있어. 검은 섬, 탑 박힌 섬, 끊긴 뼈다리. 해가 멈춘 란 쪽으로.']],
      fn:()=>{const f=chs('g2c8').flags;f.defT=0;f.lamp=100;}},
    {id:'escaped',when:{map:'g2c8deck',cond:()=>(chs('g2c8').flags.defT||0)>=G28.dur},flash:0.6,scene:[
      ['dawn','새벽','(마지막 그림자가 뱃전에서 떨어졌다.)'],
      ['dawn','새벽','(요람 수천 개가 달린, 높이 뜬 섬이 보였다. 뼈배 바닥, 요람 자리 뼈가 따뜻해졌다.)'],
      ['dawn','새벽','(실이 처음으로 뒤쪽에서도 약하게 당겨졌다.)'],['ina','이나','요람섬이야.']],finish:true}],
  finish:{coin:6400,items:[['hp4',4],['mp3',10],['g2m_ex_miru2',1]],sub:'다 같이 붙잡고만 있으면 아무도 붙잡혀 있지 않다.',info:'죽은 섬 · 사냥터 G08 · 미루의 매듭장부'},
  post(dt){if(!g28Def()||S.state!=='play')return;const f=chs('g2c8').flags;f.defT=(f.defT||0)+dt;f.spT=(f.spT||0)+dt;
    if(f.spT>=4.5&&f.defT<G28.dur-4&&live().length<8){f.spT=0;for(const c of [3,92]){const e=mkMob(Math.random()<0.5?'g_bound':'g_harbordrop',c,17,null);e.temp=true;e.hpShow=3;enemies.push(e);}}
    for(const e of live())if(Math.abs(e.x+e.w/2-(G28.lamp*TS+8))<16&&S.time-(e.lampT||0)>1){e.lampT=S.time;f.lamp=Math.max(0,f.lamp-5);if(f.lamp<=0){f.lamp=50;g2Banner('고람이 불을 나눠 등잔을 다시 켠다');}}
    if(f.defT>=G28.dur)for(const e of live())if(e.temp){e.gone=true;burst(e.x+e.w/2,e.y,'#e8e0d0',8,50);}},
  hud(){if(!g28Def())return;const f=chs('g2c8').flags,left=Math.max(0,Math.ceil(G28.dur-(f.defT||0)));rr(400,56,160,12,4,'#262c38');rr(400,56,160*f.lamp/100,12,4,'#ffc860');
    otxt('추격 '+left+'초 · 뼈배 등잔 '+Math.round(f.lamp),480,88,14,'#ffe2a6','#000000','center','800');},
  guide(st){if(M.id==='g2c8knot'){if(st.b.shadows&&!st.b.ledger)return {c:60,label:'뼈 판 장부'};if(st.b.sand&&!st.b.chase)return {c:104,label:'뼈배'};}return null;}});
