/* ===== 2탄 3부 「메아리」 5~8장 (원고 29~32, 기획서 v1.5 5-3 · 10-3) =====
   5장 「에코의 이름」: 이나 시점(그림자 없이) · 에코가 간 검은 띠를 따라 물 위 발판 · 에코를 지나 건너오는 소리 다섯 · 이렌 자장가 · 공허 = 가장 오래된 고임.
   6장 「세온의 기억」: 첫 등대 · 회상 다섯 곳(바랜 빛) — 하멜이 주운 아기 · 장부원 창구 · 하멜의 마지막 겨울 · 녹스의 낮 · 처음의 기둥. 새벽은 기억을 걸을 뿐 싸우지 않는다.
   7장 「돌려받지 않는 법」: 미루 시점 + 고람 · 물 위의 두 글자 · 손을 뻗었다 거두기(결과 고정) · 미루가 증인이 된다 · 기둥이 흔들린다.
   8장 「소리배」: 이나 고정 · 이렌 종 인양(이나 잠수, 서른까지 세는 동안 수면 방어) · 이름 고리 · 공허 진입 · 첫 메아리 · G10. */
/* ---------- 5장 · 에코의 이름 (이나 시점) ---------- */
const G35_SND=[['아이 웃음',22],['숫자 세다 멈춘 여자',38],['노 젓는 소리',54],['녹스 옛말 "있어. 내가 기억할게"',70],['두 음절로 누군가 부르는 소리',86]];
function g35Song(){const f=chs('g3c5').flags,n=f.sg||0;const L=[['빛이 물을 밀어내는 동안은','무섭지 않다'],['물이 돌아와도','같이 있을 거다']];if(n>=L.length){f.song=1;return;}
  const [a,b]=L[n];talk('ina','이나',['(엄마가 돔 무너지던 밤 부른 마지막 노래. 에코도 낸 적 없는 목소리.) "'+a+' —"'],
    [['무섭지 않다',0],['같이 있을 거다',1],['다 갚고 가셨습니다',2]].map(([l,k])=>({label:'"'+l+'"',good:l===b,fn:()=>{if(l===b){f.sg=n+1;floats.push({x:P.x+5,y:P.y-20,t:'자장가 '+(n+1)+'/2',life:1,col:'#a8dcff'});g35Song();}
      else talk('ina','이나',[k===2?'그건 아르타 장례 노래야. 자장가가 아니야.':'…그 줄은 그다음이야.'],null,g35Song);}})));}
g2Chapter({id:'g3c5',num:'3부 「메아리」 · 5장',title:'에코의 이름',short:'3부 5장',prev:'g3c4',pov:'ina',g2party:[],
  maps:[
    {id:'g3c5sea',name:'이렌 앞바다 · 에코가 간 길',cols:110,rows:22,theme:'innersea',bright:0.34,ground:18,
      plats:[[14,20,15],[26,32,13],[38,44,15],[50,56,13],[62,68,15],[74,80,13],[86,92,15]],props:[[6,'pillar'],[100,'crystal']],start:{c:6,r:17},
      spawns:[[30,17,'g_grayhand'],[58,17,'g_grayhand'],[82,17,'g_grayhand']]}],
  beats:[
    {id:'start',when:{map:'g3c5sea'},card:true,scene:[
      ['ina','이나','(이나의 귀로. 그림자 없는 몸은 가볍고, 더 차갑다. 말하면 발밑에서 뒤늦게 따라오던 메아리가 없다.)'],
      ['ina','이나','(에코가 간 길이 물 위에 더 검고 조용한 띠로 남았다. 이나가 그 띠를 따라 걷는다.)'],
      ['ina','이나','(돔 밖 산호 등성. 팔 안이 빈 산호 덩어리 하나. 열두 살만 한 빈자리.)'],
      ['miru','미루','(목소리만.) 이나. 혼자 가지 마.'],['ina','이나','혼자 아니야. 앞에 있어.']],hint:'이나 시점 — 검은 띠를 따라 회색 가장자리까지 (오른쪽)'},
    {id:'edge',when:{map:'g3c5sea',x:[94,104]},scene:[
      ['ina','이나','(회색. 물이기를 그만둔 것. 파도도 없고 빛을 되돌리지 않는다. 숨을 내쉴 때마다 물 밑 종이 운다.)'],
      ['ina','이나','(에코가 회색 안 열 걸음쯤에 서 있다. 열두 살 아이만 한 어둠. 발은 녹아 들어갔다. 그런데 먹히지 않는다.)'],
      ['miru','미루','(산호 조각을 회색 너머로 던진다.) …방금 내가 뭘 던졌지?'],['ina','이나','던진 건 기억나. 무엇인지는 아무도 몰라. 본 것까지 먹어.']],hint:'에코를 지나 건너오는 소리 — 다섯 (R 길게로 듣는다)'},
    {id:'sounds',when:{map:'g3c5sea',cond:()=>(chs('g3c5').flags.hdN||0)>=5},scene:[
      ['ina','이나','거품이 에코 곁에서 터지면, 소리가 에코를 지나서 이쪽으로 건너와. 돔 갈비뼈에 한 번 더 울리고 사라져. 다시 먹히지 않아.'],
      ['ina','이나','(그리고 — 에코도 낸 적 없는 목소리. 엄마의 노래.)']],fn:()=>g35Song()},
    {id:'song',when:{map:'g3c5sea',cond:()=>!!chs('g3c5').flags.song},flash:0.6,scene:[
      ['ina','이나','(팔 안이 빈 산호 덩어리에서 김이 오른다. 따뜻해진다.)'],
      ['ina','이나','고임은 받는 이 없이 쏟은 빛이야. 공허는… 받는 이 없이 내려놓은 잊힌 것들이 가장 아래 고인 거야. 가장 오래된 고임.'],
      ['ina','이나','에코가 안 먹히는 건, 빚이라서 이름이 둘이라서야. 빌린 자, 빌려준 자. 그리고 받아서 돌려주는 소리라서. 게다가 삼 년 전에 "이나가 에코에게 건넨다"로 불린 적이 있어서.'],
      ['ina','이나','공허엔 "누가 공허에게 건넨다"를 할 수가 없어. 이름 없는 빈자리니까.'],['ina','이나','…공허에게 이름을 주면 돼.'],
      ['miru','미루','(눈이 잠깐 하얀 쪽을 향한다. 처음. 기둥.)']],finish:true}],
  finish:{coin:17200,items:[['hp4',12],['mp4',10]],sub:'공허는 가장 오래된 고임이다.',info:'이나 시점 (그림자 없이)'},
  spots(st){if(M.id!=='g3c5sea'||!st.b.edge)return [];return G35_SND.map(([n,c],i)=>({id:'s'+i,c,sec:1,cost:0.3,label:n,col:'#a8dcff',say:'(에코를 지나 건너왔다)'}));},
  guide(st){if(M.id!=='g3c5sea')return null;if(!st.b.edge)return {c:98,label:'회색 가장자리'};if(!st.b.sounds)return g2SpotGuide(st);return null;}});

/* ---------- 6장 · 세온의 기억 (회상 다섯 곳) ---------- */
const G36_R=[
  {id:'g3c6r1',nm:'회상 · 썰물 동굴 (동짓날 새벽)',th:'lusen_dawn',lines:[['hamel','하멜','(데인 손. 기침. 뼈배 잔해의 요람 자리에서 빛나는 아기를 들어 올린다. 아기 손바닥엔 장부문이 있다.) …왔구나.'],['hamel','하멜','세온. 옛말로 새벽이다. 너는 새벽에 왔으니까.']]},
  {id:'g3c6r2',nm:'회상 · 장부원 창구',th:'kanon_open',lines:[['seon','어린 세온','(계단을 센다. 하나, 둘… 장부원 창구에 텅 빈 장부문을 내민다. 웃는다.)'],['dawn','새벽','(말끝이 살짝 올라간다. 내 말버릇이다. 아니, 세온에게서 이어진 목소리다.)']]},
  {id:'g3c6r3',nm:'회상 · 등대 꼭대기 (하멜의 겨울)',th:'lusen_night',lines:[['hamel','하멜','너는 갚으려고 태어난 게 아니다. 왔으니까 온 거다. 내가 받았으니까 온 거다.'],['seon','세온','(밤새 등을 지킨다. 울지 않는다.)'],
    ['miru','어린 미루','(어둠 속. 반딧족 아이의 차가운 손. 손등 빛만 따뜻하다.) 나 놓으면 안 돼.'],['seon','세온','안 놔.']]},
  {id:'g3c6r4',nm:'회상 · 녹스의 낮',th:'nox',lines:[['dawn','새벽','(에이라의 얼음. 받으러 온 사람처럼 웃는 젊은 브란. 그리고 만기의 날.)'],['seon','세온','(녹스의 낮. 씨앗이 깨어난다. 세온이 처음으로 운다.)']]},
  {id:'g3c6r5',nm:'회상 · 처음의 하얀 곳',th:'origin',lines:[['dawn','새벽','(기둥. 일곱 이름. 세온은 자기가 담보라는 걸 안다. 밑동이 비어 있다. 돌아보지 않는다.)'],
    ['seon','세온','미루. 브란한테 고맙다고 전해 줘. 받으러 와 줘서.'],['miru','미루','(대답 대신 세온의 소매 끝을 힘껏 쥐었다가, 천천히 놓아준다.)'],
    ['dawn','새벽','(끝이 치켜올라가는 두 글자를 돌에 밀어 넣는다. 돌이 따뜻해진다. 이름의 소리는 아래로 떨어진다.)'],
    ['miru','미루의 목소리','(썰물 동굴, 요람 자리 안쪽에서) …안녕. … 이름이 없으면 내가 지어 줄게. 지금 해가 오고 있어. … 새벽.']]}];
g2Chapter({id:'g3c6',num:'3부 「메아리」 · 6장',title:'세온의 기억',short:'3부 6장',prev:'g3c5',
  maps:[
    {id:'g3c6tower',name:'루센 · 첫 등대 꼭대기',cols:80,rows:22,theme:'lusen_tower',bright:0.36,ground:18,safe:true,
      props:[[6,'lamp'],[24,'house'],[40,'lamp'],[60,'shelf'],[74,'lamp']],start:{c:6,r:17},npcs:[{id:'nel',c:14,r:17}]}].concat(
    G36_R.map(r=>({id:r.id,name:r.nm,cols:64,rows:20,theme:r.th,bright:0.4,ground:16,safe:true,recall:true,props:[[8,'lamp'],[32,'house'],[56,'rock']],start:{c:5,r:15}}))),
  beats:[
    {id:'start',when:{map:'g3c6tower'},card:true,scene:[
      ['dawn','새벽','(이나는 이렌에 남아 에코와 엄마를 지켜본다. 돌아가는 길은 나흘. 루센의 회색은 손가락 여섯, 일곱.)'],
      ['nel','넬','(장부의 「자리 비움」 옆에 「돌아옴」이라고 쓴다. 지우는 줄은 긋지 않는다.)'],
      ['dawn','새벽','(첫 등대 꼭대기. 등 바로 아래 작은 방. 넬이 늘 잠가 두던 방.)']],fn:()=>{S.g2.grayF=7;},hint:'등 아래 작은 방'},
    {id:'room',when:{map:'g3c6tower',at:{c:60,r:17,label:'등 아래 작은 방'}},scene:[
      ['dawn','새벽','(침상 머리맡 벽에 손바닥 자국. 큰 것, 작은 것. 작은 것이 점점 위로 올라간다.)'],
      ['dawn','새벽','(서랍에 뼈를 깎은 등지기 패. "하나.")'],
      ['dawn','새벽','(세온의 기억이 물 빠지듯 떠오른다.)']],go:{map:'g3c6r1',c:5,r:15}},
  ].concat(G36_R.map((r,i)=>({id:'r'+(i+1),when:{map:r.id,x:[40,60]},flash:0.3,scene:r.lines,go:i<4?{map:G36_R[i+1].id,c:5,r:15}:{map:'g3c6tower',c:66,r:17}}))).concat([
    {id:'miru',when:{map:'g3c6tower',at:{c:70,r:17,label:'등을 돋우는 미루'}},scene:[
      ['miru','미루','(밤새 등을 돋웠다.) 그 사람이 나를 놓은 게 아니야. 내가 놓았어.'],
      ['dawn','새벽','내가 세온이 되어야 해?'],['miru','미루','…솔직히 모르겠어.'],
      ['miru','미루','열여덟 해 동안 그 사람이 돌아오길 바랐고, 안 돌아오길 바랐어. 둘 다. 그래서 어느 쪽으로도 밀지 않았어.'],
      ['miru','미루','나는 너를 새벽이라고 불러. 안 바뀌어.'],
      ['dawn','새벽','(그날 밤 등빛 속. 회색 가까운 물 위에 하얀 획의 두 글자가 나란히 떠 있다. 획 끝이 치켜올라간 필체. 실이 그쪽으로 울린다.)'],
      ['dawn','새벽','(기둥 밑동에 있어야 할 것이 여기 있었다.)']],finish:true}]),
  finish:{coin:18000,items:[['hp4',12],['mp4',12]],sub:'기둥 밑동에 있어야 할 것이 여기 있었다.',info:'회상 다섯 곳 · 세온의 기억'},
  guide(st){if(M.id==='g3c6tower'){if(!st.b.room)return {c:60,label:'작은 방'};if(st.b.r5&&!st.b.miru)return {c:70,label:'미루'};}else if(/^g3c6r/.test(M.id))return {c:50,label:'기억을 걷는다'};return null;}});

/* ---------- 7장 · 돌려받지 않는 법 (미루 시점 + 고람) ---------- */
function g37Hand(){talk('miru','미루',['(배 위. 글자가 새벽의 손바닥으로 와서 팔을 타고 가슴으로 들어가려 한다. 차갑다.)'],[
  {label:'두 글자를 붙잡아 새벽에게서 떼어 가진다',fn:()=>talk('miru','미루',['(레나 편지에 적힌 브란의 말.) "건넨 건 도로 가져오는 게 아니다. 도로 가져오면 그건 맡긴 거다. 맡긴 건 빚이다."'],null,g37Hand)},
  {label:'새벽이 받게 둔다',fn:()=>talk('dawn','새벽',['(가슴이 얼어붙는다.) …이건 내 게 아니야.'],null,g37Hand)},
  {label:'손을 뻗었다가 — 거둔다. 새벽 손 위에 손을 얹는다',good:true,fn:()=>{chs('g3c7').flags.hand=1;}}]);}
g2Chapter({id:'g3c7',num:'3부 「메아리」 · 7장',title:'돌려받지 않는 법',short:'3부 7장',prev:'g3c6',pov:'miru',g2party:['goram'],
  maps:[
    {id:'g3c7shore',name:'루센 · 회색 가까운 물가 (밤)',cols:100,rows:22,theme:'g_grayshore',bright:0.3,ground:18,
      plats:[[20,30,15],[50,60,15],[74,84,15]],props:[[4,'lamp'],[18,'rock'],[40,'bone'],[66,'rock'],[92,'ship']],start:{c:6,r:17},
      npcs:[{id:'tesa',c:12,r:17}],spawns:[[28,17,'g_grayhand'],[46,17,'g_graybub'],[64,17,'g_grayhand'],[80,17,'g_graybub']]}],
  beats:[
    {id:'start',when:{map:'g3c7shore'},card:true,scene:[
      ['miru','미루','(미루의 눈으로. 서른을 넘겼다.) 저 두 글자는 밤에만 보여. 하룻밤에 노 열 번 저을 거리씩 회색 쪽으로 흘러가. 물결을 거슬러서.'],
      ['miru','미루','(세온의 글씨는 획 끝이 늘 치켜올라갔다. "글씨가 꼭 너처럼 들떠 있다"고 놀리곤 했었다.)'],
      ['miru','미루','(물가에 홀로 서서, 하마터면 그 이름을 소리 내어 부를 뻔했다.)'],['dawn','새벽','(등대 꼭대기에서) 미루. 거기 차가워. 올라와.']],hint:'회색 손을 물리고 (6) · 테사에게'},
    {id:'clear',when:{map:'g3c7shore',cond:()=>g2KillsIn('g3c7shore')>=6},toast:'테사가 왔다'},
    {id:'tesa',when:{map:'g3c7shore',talk:'tesa'},scene:[
      ['tesa','테사','(카논에서 전령 배로 와서 루센 등대 아래층에 머문다.) 섬들이 닿는 날이요. 백열하루였던 게 이제 예순이에요. 크론족은 "아래가 숨을 참는다"고 한대요.'],
      ['tesa','테사','세라핀 님 편지예요. "기억그늘은 사흘에서 닷새에 한 번. 세지 않는다." 레나 님 편지도 있어요.'],
      ['tesa','테사','(레나 편지) "브란은 처음 에이라에 온 세온에게 등을 빌려주고 끝내 돌려받지 않았다. 꽃담의 쪽지는 마지막 등 옆에 붙였다."']],
      fn:()=>{S.g2.meet=60;},hint:'넬의 작은 배로 (오른쪽)'},
    {id:'boat',when:{map:'g3c7shore',x:[88,96]},fn:()=>g37Hand()},
    {id:'hand',when:{map:'g3c7shore',cond:()=>!!chs('g3c7').flags.hand},flash:0.8,scene:[
      ['miru','미루','이건 네 것이 아니야. 내 것도 아니고.'],
      ['miru','미루','(열여덟 해 만에 처음으로 그 이름을 소리 낸다. 부르는 게 아니라, 적어 두는 소리로.) 세온이 처음에게 건넸어. 차광력 1007년, 만기의 날이 끝나던 밤에. 내가 증인이야. …나도 안 돌려받아.'],
      ['dawn','새벽','(대답하지 않는다. 부른 게 아니니까.)'],
      ['miru','미루','(글자가 따뜻해져 서쪽으로 간다. 밤에도 하늘 곡선 서쪽 끝에 엷은 하얀 점. 새벽의 실 하나가 돌아온다.)'],
      ['tesa','테사','(장부에 적는다.) "세온이 처음에게 건넨다 — 이름을. 미루가 봄. 돌려받지 않음."'],
      ['miru','미루','(열여덟 해 만에, 미루가 운다.)']]},
    {id:'shake',when:{map:'g3c7shore',x:[2,96]},shake:1,scene:[
      ['miru','미루','(나흘째 밤. 녹스가 대답하지 않는다. 아우르 등불이 깜빡인다. 서쪽 하얀 점이 깜빡인다.)'],
      ['dawn','새벽','(무릎을 꿇는다.) 흔들려.'],
      ['miru','미루','(회색이 처음으로 소리 내어 길게 숨을 들이쉰다. 등빛도, 머리카락도 회색 쪽으로 끌려간다. 처음에서 회색 쪽으로, 하늘을 가로지르는 하얀 실 두 가닥.)'],
      ['tesa','테사','(장부의 그 줄 글자가 떨린다.) 끌려가요.'],
      ['miru','미루','(공허는 세온이 마지막에 말한 이름의 소리를 쥐고 있었다. 그 소리가 글자를 끌어당긴다. 처음의 기둥이 흔들리고 있었다.)']],
      fn:()=>{S.g2.meet=51;},finish:true}],
  finish:{coin:18800,items:[['hp4',12],['mp4',12]],sub:'"나도 안 돌려받아."',info:'미루 시점 · 손을 뻗었다 거두기'},
  guide(st){if(M.id!=='g3c7shore')return null;if(st.b.clear&&!st.b.tesa)return {c:12,label:'테사'};if(st.b.tesa&&!st.b.boat)return {c:92,label:'작은 배'};return null;}});

/* ---------- 8장 · 소리배 (이나 고정) ---------- */
const G38={dur:30};
function g38Dive(){const st=chs('g3c8');return M.id==='g3c8bell'&&st.b.dive&&!st.b.lift;}
function g38Ring(){const f=chs('g3c8').flags,n=f.rg||0;const R=[['미루','새벽'],['새벽','이나'],['이나','테사'],['테사','고람'],['고람','미루']];if(n>=R.length+1){f.ring=1;return;}
  if(n===R.length){talk('dawn','새벽',['(고람에서 미루로 돌아오는 마지막 끝.)'],[{label:'잇는다',fn:()=>talk('tesa','테사',['…닫으면요?'],null,g38Ring)},{label:'손가락 한 마디만큼 벌려 둔다 — 누가 더 올지도 몰라서',good:true,fn:()=>{f.rg=n+1;g38Ring();}}]);return;}
  const [a,b]=R[n];const ops=['새벽','이나','테사','고람','미루'].filter(x=>x!==a);
  talk('tesa','테사',['(장부 소리배 장. 이름 고리.) '+a+' →'],ops.map(x=>({label:x,good:x===b,fn:()=>{if(x===b){f.rg=n+1;floats.push({x:P.x+5,y:P.y-20,t:a+' → '+b,life:1,col:'#ffe08a'});g38Ring();}else talk('tesa','테사',['(고개를 젓는다.) 그 줄은 이미 있어요. '+a+'이(가) 부르는 사람은—'],null,g38Ring);}})));}
g2Chapter({id:'g3c8',num:'3부 「메아리」 · 8장',title:'소리배',short:'3부 8장',prev:'g3c7',
  g2party:()=>['ina'].concat((S.g2.party||[]).filter(x=>x!=='ina'&&MATES[x]&&!MATES[x].guest)).slice(0,3),
  maps:[
    {id:'g3c8bell',name:'이렌 · 심연 종탑',cols:96,rows:22,theme:'irene',bright:0.34,ground:18,
      plats:[[20,30,15],[66,76,15]],props:[[6,'pillar'],[30,'crystal'],[48,'pillar'],[70,'crystal'],[90,'pillar']],start:{c:44,r:17},
      npcs:[{id:'goram',c:40,r:17},{id:'tesa',c:12,r:17}],
      portals:[{c:94,r:17,to:'g2f_echo',label:'G10 · 메아리 (공허 입구)',needCh:'g3c8'}]},
    {id:'g3c8void',name:'공허 · 소리배',cols:100,rows:22,theme:'void',bright:0.24,ground:18,props:[[10,'ship'],[50,'lamp'],[90,'bone']],start:{c:6,r:17}}],
  beats:[
    {id:'start',when:{map:'g3c8bell'},card:true,scene:[
      ['tesa','테사','(테사의 장부. 세온의 줄만 날마다 회색 쪽으로 기운다. 장부를 뒤집어도.) 예순이 쉰하나가 됐어요.'],
      ['goram','고람','(두라와 전령 배로 왔다. 헤른이 보낸 바위 박자 돌판.) 아래가 숨을 참는다. 다 들이쉬면 멈춘다. 멈추면 섬들이 닿는다.'],
      ['goram','고람','크론족은 빛 없는 데서 소리의 반향으로 길을 간다. 돌려보내는 걸 배에 싣고 가자. 에코랑, 이렌의 종.'],
      ['tesa','테사','두라가 이름을 붙였어요. 소리배.'],
      ['ina','이나','종은 돔 밑동에 있어. 내가 들어갈게. 고람이 서른까지 세는 동안.']],hint:'고람에게 — 잠수 시작'},
    {id:'dive',when:{map:'g3c8bell',talk:'goram'},scene:[
      ['goram','고람','(밧줄에 크론 매듭을 스물두 번 감는다.) 놓지 않는다. 우리 말로는 스물둘이다. \'빌린다\'는 여덟, \'갚는다\'는 열넷. \'건넨다\'는… 아직 없다. 몇 번을 감아야 할지 모른다.'],
      ['goram','고람','하나.']],
      fn:()=>{const f=chs('g3c8').flags;f.defT=0;},hint:'고람이 서른을 세는 동안 — 수면 위 고임을 막는다 (동료를 흩어 대기)'},
    {id:'lift',when:{map:'g3c8bell',cond:()=>(chs('g3c8').flags.defT||0)>=G38.dur},flash:0.8,scene:[
      ['goram','고람','서른.'],
      ['ina','이나','(종이 올라온다. 녹스의 검은 쇠. 사람 둘만 한 크기. 산호가 붙어 있다. 녹스 옛 글자와 아르타 글자로 이렌 자장가가 새겨져 있다.)'],
      ['ina','이나','(물 밖에서, 오백 년 만에 울린다.) 엄마는 녹스 말. 아빠는 아르타 말. 아빠 얼굴은 몰라.'],
      ['goram','고람','(뼈배 맨 앞 갈비뼈 둘 사이, 이렌 돔 갈비로 만든 가로대에 종을 단다. 요람 자리가 더 뜨거워진다.)']],hint:'테사 — 이름 고리'},
    {id:'ringt',when:{map:'g3c8bell',talk:'tesa'},fn:()=>g38Ring()},
    {id:'ring',when:{map:'g3c8bell',cond:()=>!!chs('g3c8').flags.ring},scene:[
      ['tesa','테사','미루가 새벽에게, 새벽이 이나에게, 이나가 테사에게, 테사가 고람에게, 고람이 미루에게. 가운데 점은 에코. 끝은 한 마디 벌려 둠.'],
      ['ina','이나','(엄마 산호의 팔 빈자리에 들어가 자장가를 부른다.) 엄마는 기다릴 수 있어. 에코는 내가 없으면 이름이 하나뿐이야. 그럼 먹혀. …갈게.'],
      ['tesa','테사','(넬에게 세라핀·레나 앞으로 편지를 맡긴다.) 세지 마시고 불러 주세요. 저희도.']],go:{map:'g3c8void',c:6,r:17}},
    {id:'void',when:{map:'g3c8void',x:[20,40]},scene:[
      ['dawn','새벽','(회색 안. 색이 전혀 없다. 빛은 있는데 닿아 반사될 데가 없다. 배 바깥을 보면 잊는다.)'],
      ['ina','이나','에코.'],['dawn','새벽','(무릎까지 녹은 에코가 뱃머리 갈비뼈 끝, 종 아래 선다. 부르는 소리를 한 박자 늦게 돌려준다.)'],
      ['goram','고람','(바위 박자를 센다.) 아래로. 경사다.']],hint:'뱃머리의 종 — R 길게로 울린다'},
    {id:'echo',when:{map:'g3c8void',cond:()=>!!(chs('g3c8').flags.hd||{}).bell},flash:1,scene:[
      ['dawn','새벽','(종이 울린다. 에코가 돌려준다. 정적.)'],
      ['dawn','새벽','(아득히 깊은 바닥에서, 작고 희미한 이렌의 종소리가 되돌아온다. 누군가 받아서 돌려보냈다.)'],
      ['tesa','테사','(떨리는 손으로 장부에 적는다.) "돌아옴."'],['dawn','새벽','(공허 안에서 처음으로, 메아리가 돌아왔다.)']],finish:true}],
  finish:{coin:20000,items:[['hp4',14],['mp4',12]],sub:'공허 안에서 처음으로 메아리가 돌아왔다.',info:'소리배 · 메아리 항해 · 사냥터 G10'},
  spots(st){if(M.id==='g3c8void'&&st.b.void)return [{id:'bell',c:84,sec:1.5,label:'뱃머리의 종',col:'#c8d8ff',say:'(종이 운다)'}];return [];},
  post(dt){if(!g38Dive()||S.state!=='play')return;const f=chs('g3c8').flags;const was=Math.floor(f.defT||0);f.defT=(f.defT||0)+dt;f.spT=(f.spT||0)+dt;
    if(Math.floor(f.defT)>was&&Math.floor(f.defT)%5===0)g2Banner('고람 · '+Math.floor(f.defT));
    if(f.spT>=3&&f.defT<G38.dur-3&&live().length<8){f.spT=0;for(const c of [4,90]){const e=mkMob(Math.random()<0.5?'g_grayhand':'g_graybub',c,17,null);e.temp=true;e.hpShow=3;enemies.push(e);}}
    if(f.defT>=G38.dur)for(const e of live())if(e.temp){e.gone=true;burst(e.x+e.w/2,e.y,'#c8c8d0',8,50);}},
  hud(){if(!g38Dive())return;const f=chs('g3c8').flags;otxt('고람이 센다 · '+Math.min(30,Math.floor(f.defT||0))+' / 30',480,88,15,'#ffe2a6','#000000','center','800');},
  guide(st){if(M.id==='g3c8bell'){if(!st.b.dive)return {c:40,label:'고람'};if(st.b.lift&&!st.b.ringt)return {c:12,label:'테사'};}if(M.id==='g3c8void'&&st.b.void)return g2SpotGuide(st);return null;}});
