/* ===== 2탄 3부 「메아리」 5~8장 (원고 29~32, 기획서 v1.5 5-3 · 10-3) =====
   5장 「에코의 이름」: 이나 시점(그림자 없이) · 에코가 간 검은 띠를 따라 물 위 발판 · 에코를 지나 건너오는 소리 다섯 · 이렌 자장가 · 공허 = 가장 오래된 고임.
   6장 「세온의 기억」: 첫 등대 · 회상 다섯 곳(바랜 빛) — 하멜이 주운 아기 · 장부원 창구 · 하멜의 마지막 겨울 · 녹스의 낮 · 처음의 기둥. 새벽은 기억을 걸을 뿐 싸우지 않는다.
   7장 「돌려받지 않는 법」: 미루 시점 + 고람 · 물 위의 두 글자 · 손을 뻗었다 거두기(결과 고정) · 미루가 증인이 된다 · 기둥이 흔들린다.
   8장 「소리배」: 이나 고정 · 이렌 종 인양(이나 잠수, 서른까지 세는 동안 수면 방어) · 이름 고리 · 공허 진입 · 첫 메아리 · G10. */
/* ---------- 5장 · 에코의 이름 (이나 시점) ---------- */
const G35_SND=[['아이 웃음',22],['숫자 세다 멈춘 여자',38],['노 젓는 소리',54],['녹스 옛말 "있어. 내가 기억할게"',70],['두 음절로 누군가 부르는 소리',86]];
function g35Song(){const f=chs('g3c5').flags,n=f.sg||0;const L=[['빛이 물을 밀어내는 동안은','무섭지 않다'],['물이 돌아와도','같이 있을 거다']];if(n>=L.length){f.song=1;return;}
  const [a,b]=L[n];talk('ina','이나',['(오백 해 동안 모든 소리를 흉내 낸 에코조차 한 번도 낼 수 없었던, 엄마의 목소리였다.) "'+a+' —"'],
    [['무섭지 않다',0],['같이 있을 거다',1],['다 갚고 가셨습니다',2]].map(([l,k])=>({label:'"'+l+'"',good:l===b,fn:()=>{if(l===b){f.sg=n+1;floats.push({x:P.x+5,y:P.y-20,t:'자장가 '+(n+1)+'/2',life:1,col:'#a8dcff'});g35Song();}
      else talk('ina','이나',[k===2?'그건 아르타 장례 노래야. 자장가가 아니야.':'…그 줄은 그다음이야.'],null,g35Song);}})));}
g2Chapter({id:'g3c5',num:'3부 「메아리」 · 5장',title:'에코의 이름',short:'3부 5장',prev:'g3c4',pov:'ina',g2party:[],
  maps:[
    {id:'g3c5sea',name:'이렌 앞바다 · 에코가 간 길',cols:110,rows:22,theme:'innersea',bright:0.34,ground:18,
      plats:[[14,20,15],[26,32,13],[38,44,15],[50,56,13],[62,68,15],[74,80,13],[86,92,15]],props:[[6,'pillar'],[100,'crystal']],start:{c:6,r:17},
      spawns:[[30,17,'g_grayhand'],[58,17,'g_grayhand'],[82,17,'g_grayhand']]}],
  beats:[
    {id:'start',when:{map:'g3c5sea'},card:true,scene:[
      ['ina','이나','(발밑에는 물과 산호뿐이었다. 그림자가 없었다.)'],
      ['dawn','새벽','괜찮아?'],
      ['ina','이나','모르겠어. …가자. 에코가 갔으니까.']],hint:'이나 시점 — 검은 띠를 따라 회색 가장자리까지 (오른쪽)'},
    {id:'edge',when:{map:'g3c5sea',x:[94,104]},scene:[
      ['miru','미루','(회색 쪽으로 팔을 휘둘렀다가 멈칫하며) 방금 나, 뭐 던졌어?'],
      ['dawn','새벽','던진 건 기억나는데…… 뭐였는지 모르겠어.'],
      ['ina','이나','먹었어. 우리가 본 것까지. …그런데 에코만 안 먹혔어.']],hint:'에코를 지나 건너오는 소리 — 다섯 ('+KT.repay+' 길게로 듣는다)'},
    {id:'sounds',when:{map:'g3c5sea',cond:()=>(chs('g3c5').flags.hdN||0)>=5},scene:[
      ['ina','이나','(아이의 웃음소리, 모르는 말로 숫자를 세는 소리, 기침 소리, 문 닫는 소리. 그러다 노래가 왔다. 녹스 말과 아르타 말이 섞인 이렌의 자장가였다.)'],
      ['ina','이나','엄마….'],
      ['miru','미루','이나! 이거, 따뜻해!'],
      ['ina','이나','아직 안 깨. 그런데 여기 있어. 엄마 여기 있었어.']],fn:()=>g35Song()},
    {id:'song',when:{map:'g3c5sea',cond:()=>!!chs('g3c5').flags.song},flash:0.6,scene:[
      ['miru','미루','고임은 받는 사람 없이 내려놓은 빛이야. 저것도 똑같아 보여. 아무도 안 부른 이름. 아무도 안 받은 기억. 갈 데가 없는 게 제일 낮은 데로 흘러간 거야. 그럼 저건 삼킨 게 아니라…….'],
      ['ina','이나','고인 거네. 제일 오래된 고임. 에코는 미루가 불러 줬고 내가 불렀잖아. 불린 적이 있으니까 안 먹히는 거야.'],
      ['dawn','새벽','\'공허에게 건넨다\'고 해도 그건 이름이 아니니까. 비었다는 말이잖아. 아무도 없는 데다 어떻게 건네.'],
      ['ina','이나','간단하네. 이름이 없어서 그런 거면, 이름을 주면 되잖아. 공허한테.']],finish:true}],
  finish:{coin:17200,items:[['hp4',12],['mp4',10]],sub:'공허는 가장 오래된 고임이다.',info:'이나 시점 (그림자 없이)'},
  spots(st){if(M.id!=='g3c5sea'||!st.b.edge)return [];return G35_SND.map(([n,c],i)=>({id:'s'+i,c,sec:1,cost:0.3,label:n,col:'#a8dcff',say:'(에코를 지나 건너왔다)'}));},
  guide(st){if(M.id!=='g3c5sea')return null;if(!st.b.edge)return {c:98,label:'회색 가장자리'};if(!st.b.sounds)return g2SpotGuide(st);return null;}});

/* ---------- 6장 · 세온의 기억 (회상 다섯 곳) ---------- */
const G36_R=[
  {id:'g3c6r1',nm:'회상 · 썰물 동굴 (동짓날 새벽)',th:'lusen_dawn',lines:[
      ['dawn','새벽','(등잔불에 데어 반질반질한 굵은 손이었다. 그 손이 오래된 뼈배의 갈비 사이로 들어왔다. 동짓날 새벽의 썰물 동굴이었다.)'],
      ['hamel','하멜','왔구나. …세온이라고 하자. 등대 사람들 옛말로 새벽이다. 네가 새벽에 왔으니까.']]},
  {id:'g3c6r2',nm:'회상 · 장부원 창구',th:'kanon_open',lines:[
      ['dawn','새벽','(장부원의 높은 창구 앞이었다. 서기가 아이의 왼손을 유리판에 대 보고 있었다. 숫자가 뜨지 않았다. 늙은 손은 끝까지 아이의 손을 놓지 않았다.)']]},
  {id:'g3c6r3',nm:'회상 · 등대 꼭대기 (하멜의 겨울)',th:'lusen_night',lines:[
      ['hamel','하멜','너는……. 빚을 갚으려고 태어난 게 아니다.'],
      ['dawn','새벽','(노인의 숨이 멈췄다. 젊은 손은 울지 않았다. 날이 밝을 때까지 한 손으로는 노인의 손을, 다른 손으로는 등을 지켰다.)']]},
  {id:'g3c6r4',nm:'회상 · 녹스의 낮',th:'nox',lines:[
      ['','어린 목소리','어린 목소리: 저 놓으면 안 돼요.'],
      ['dawn','새벽','(등불이 꺼진 어둠 속에서 작고 찬 손이 손을 붙잡았다.) \'안 놔요.\' (낮고 조금 쉰 목소리였다. 말끝이 살짝 올라갔다. 새벽과 똑같이.)']]},
  {id:'g3c6r5',nm:'회상 · 처음의 하얀 곳',th:'origin',lines:[
      ['dawn','새벽','(누운 하얀 기둥 앞이었다. 숯으로 그린 원 바깥에 점을 하나 찍고, 줄을 그었다. \'저기에도 누가 있을 것 같아서요.\' 소매를 쥔 찬 손이 있었다.)'],
      ['dawn','새벽','\'브란 아저씨한테 고맙다고 전해 줘요. 끝까지 받으러 와 줘서.\' (찬 손이 소매를 꽉 쥐었다가, 놓았다. 뒤돌아보지 않았다. 하얀 돌에 두 글자가 들어갔다.)']]}];
g2Chapter({id:'g3c6',num:'3부 「메아리」 · 6장',title:'세온의 기억',short:'3부 6장',prev:'g3c5',
  maps:[
    {id:'g3c6tower',name:'루센 · 첫 등대 꼭대기',cols:80,rows:22,theme:'lusen_tower',bright:0.36,ground:18,safe:true,
      props:[[6,'lamp'],[24,'house'],[40,'lamp'],[60,'shelf'],[74,'lamp']],start:{c:6,r:17},npcs:[{id:'nel',c:14,r:17}]}].concat(
    G36_R.map(r=>({id:r.id,name:r.nm,cols:64,rows:20,theme:r.th,bright:0.4,ground:16,safe:true,recall:true,props:[[8,'lamp'],[32,r.id==='g3c6r1'?'rock':r.id==='g3c6r3'?'lamp':'house'],[56,'rock']],start:{c:5,r:15}}))),
  beats:[
    {id:'start',when:{map:'g3c6tower'},card:true,scene:[
      ['nel','넬','요즘 사람들이 남의 꿈을 꾸느라 잠을 못 자. 오늘 밤부터 꼭대기 등은 네가 지켜 줄래? 여기를 지키는 사람은 등 바로 아래 그 방에서 잤어.']],fn:()=>{S.g2.grayF=7;},hint:'등 아래 작은 방'},
    {id:'room',when:{map:'g3c6tower',at:{c:60,r:17,label:'등 아래 작은 방'}},scene:[
      ['dawn','새벽','(침상은 몸에 꼭 맞았다. 그날 밤에 온 것은 창문을 두드리는 꿈이 아니었다.)']],go:{map:'g3c6r1',c:5,r:15}},
  ].concat(G36_R.map((r,i)=>({id:'r'+(i+1),when:{map:r.id,x:[40,60]},flash:0.3,scene:r.lines,go:i<4?{map:G36_R[i+1].id,c:5,r:15}:{map:'g3c6tower',c:66,r:17}}))).concat([
    {id:'miru',when:{map:'g3c6tower',at:{c:70,r:17,label:'등을 돋우는 미루'}},scene:[
      ['dawn','새벽','다 봤어. 하멜 할아버지도 보고, 브란 아저씨 젊을 때도 보고. 그리고 하얀 데도. 미루가 소매 놓은 것도.'],
      ['miru','미루','그 사람이 나를 놓은 게 아니야. 내가 놓은 거야.'],
      ['dawn','새벽','알아. 놓이는 거 느꼈어. 고마워했어. 말은 못 했는데. …미루. 내가 세온이 되어야 해?'],
      ['miru','미루','모르겠어. 그 사람이 돌아왔으면 한 날도 많고, 안 돌아왔으면 한 날도 많아. 그러니까 어느 쪽으로도 밀지 않을 거야. 나는 매일 너를 새벽이라고 부를 거야. 네가 무엇으로 대답하든.'],
      ['dawn','새벽','(그날 밤, 등대 불빛이 바다 위 한곳에서 멈췄다. 끝이 올라가는 획. 하얀 돌에 들어간 그 두 글자였다.)']],finish:true}]),
  finish:{coin:18000,items:[['hp4',12],['mp4',12]],sub:'하얀 돌 속으로 밀어 넣었던 바로 그 두 글자였다.',info:'회상 다섯 곳 · 세온의 기억'},
  guide(st){if(M.id==='g3c6tower'){if(!st.b.room)return {c:60,label:'작은 방'};if(st.b.r5&&!st.b.miru)return {c:70,label:'미루'};}else if(/^g3c6r/.test(M.id))return {c:50,label:'기억을 걷는다'};return null;}});

/* ---------- 7장 · 돌려받지 않는 법 (미루 시점 + 고람) ---------- */
function g37Hand(){talk('miru','미루',['(두 글자가 새벽의 손바닥 위로 올라앉더니, 손목을 넘어 팔 안쪽을 타고 가슴 쪽으로 천천히 기어올랐다.)'],[
  {label:'두 글자를 붙잡아 새벽에게서 떼어 가진다',fn:()=>talk('miru','미루',['(레나의 편지에 적힌 브란의 말이 떠올랐다.) "건넨 건 도로 가져오는 게 아니다. 도로 가져오면 그건 맡긴 거다. 맡긴 건 빚이다."'],null,g37Hand)},
  {label:'새벽이 받게 둔다',fn:()=>talk('dawn','새벽',['(가슴이 얼어붙었다.) 그 하얀 데처럼 차가워…. 이건 내 게 아니야.'],null,g37Hand)},
  {label:'손을 뻗었다가 — 거둔다. 새벽 손 위에 손을 얹는다',good:true,fn:()=>{chs('g3c7').flags.hand=1;}}]);}
g2Chapter({id:'g3c7',num:'3부 「메아리」 · 7장',title:'돌려받지 않는 법',short:'3부 7장',prev:'g3c6',pov:'miru',g2party:['goram'],
  maps:[
    {id:'g3c7shore',name:'루센 · 회색 가까운 물가 (밤)',cols:100,rows:22,theme:'g_grayshore',bright:0.3,ground:18,
      plats:[[20,30,15],[50,60,15],[74,84,15]],props:[[4,'lamp'],[18,'rock'],[40,'bone'],[66,'rock'],[92,'ship']],start:{c:6,r:17},
      npcs:[{id:'tesa',c:12,r:17}],spawns:[[28,17,'g_grayhand'],[46,17,'g_graybub'],[64,17,'g_grayhand'],[80,17,'g_graybub']]}],
  beats:[
    {id:'start',when:{map:'g3c7shore'},card:true,scene:[
      ['miru','미루','(두 글자는 밤마다 조금씩 다가왔다. 노를 백 번 저어야 닿을 거리가 아흔 번이 되었다. \'이름을 부르면 된다.\' 나흘 내내 목 아래에 걸려 있던 생각이었다.)'],
      ['dawn','새벽','미루, 거기 차가워. 올라와.']],hint:'회색 손을 물리고 (6) · 테사에게'},
    {id:'clear',when:{map:'g3c7shore',cond:()=>g2KillsIn('g3c7shore')>=6},toast:'테사가 왔다'},
    {id:'tesa',when:{map:'g3c7shore',talk:'tesa'},scene:[
      ['tesa','테사','장부가 빨라졌어요. 어제까지 여든셋이었는데 지금은 예순이에요. 크론족 말로는 \'아래가 숨을 참는다\'고 한대요. 들이쉬는 게 길어졌대요.'],
      ['miru','미루','(레나의 편지에 브란의 말이 적혀 있었다.) \'건넨 건 도로 가져오는 게 아니다. 도로 가져오면 그건 건넨 게 아니라 맡긴 거다. 맡긴 건 빚이다.\''],
      ['tesa','테사','\'처음\'에 맨 먼저 들어간 이름이 하나 있는데, 그 줄이 장부 어디에도 없어요. 건넨 걸 아무도 안 적으면, 아무도 안 받은 거랑 똑같아져요. 그런데 본 사람이 있잖아요. 한 명.']],
      fn:()=>{S.g2.meet=60;},hint:'넬의 작은 배로 (오른쪽)'},
    {id:'boat',when:{map:'g3c7shore',x:[88,96]},fn:()=>g37Hand()},
    {id:'hand',when:{map:'g3c7shore',cond:()=>!!chs('g3c7').flags.hand},flash:0.8,scene:[
      ['dawn','새벽','차가워. 그 하얀 데처럼. 미루, 얘네가 들어오고 싶어 해.'],
      ['miru','미루','이건 네 것도 아니고 내 것도 아니야. …천육 년, 가을이 끝나던 밤이었어. 세온이 \'처음\'에게 건넸어. 담보로 건 게 아니야. 나는 바로 뒤에 서 있었어. 소매를 잡았다가 놓았어. 내가 봤어.'],
      ['miru','미루','받은 건 \'처음\'이야. 그 사람은 돌려받은 적 없어. …나는 안 돌려받아.'],
      ['tesa','테사','\'세온이 처음에게 건넨다 — 이름을. 미루가 봄. 돌려받지 않음.\' 이제 줄이 섰어요.'],
      ['miru','미루','(두 글자가 따뜻해지더니 하얀 쪽으로 날아갔다. 미루는 웃으려다, 열아홉 해 만에 소리 내어 울었다.)']]},
    {id:'shake',when:{map:'g3c7shore',x:[2,96]},shake:1,scene:[
      ['dawn','새벽','하얀 쪽이……. 실 끝에 있는 게 흔들려!'],
      ['miru','미루','(회색이 끝없이 숨을 들이쉬고 있었다. \'처음\'의 기둥이 흔들리고 있었다. 공허가 그 이름을 끌어당기고 있었다.)']],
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
      ['tesa','테사','보는 것까지 삼키는데, 저 안으로 어떻게 들어가요?'],
      ['goram','고람','고르딘 맨 아래에는 불을 못 켜는 굴이 있어. 거기 들어갈 때 우리는 돌을 두드린다. 돌아오는 소리만 있으면 길을 안 잃어. 그러니 돌려주는 걸 배에 싣고 가면 된다. 에코하고, 이렌의 종.'],
      ['dura','두라','소리배. 소리로 가는 배요.']],hint:'고람에게 — 잠수 시작'},
    {id:'dive',when:{map:'g3c8bell',talk:'goram'},scene:[
      ['goram','고람','종은 저 아래에 있다. 이나, 네가 물하고 제일 친하지. 내가 서른을 세마. 다 셀 때까지 고임이 줄에 닿지 못하게 해라!']],
      fn:()=>{const f=chs('g3c8').flags;f.defT=0;},hint:'고람이 서른을 세는 동안 — 수면 위 고임을 막는다 (동료를 흩어 대기)'},
    {id:'lift',when:{map:'g3c8bell',cond:()=>(chs('g3c8').flags.defT||0)>=G38.dur},flash:0.8,scene:[
      ['ina','이나','(산호를 떼어 내자 종 안쪽에서 녹스의 옛 글자가 드러났다.) …엄마 노래야. 자장가 첫 줄. 이게 종에 새겨져 있었어.'],
      ['goram','고람','(매듭 스물두 개로 묶고 거기에 종을 달았다.) \'놓지 않는다.\' 매듭이 그 말이야.']],hint:'테사 — 이름 고리'},
    {id:'ringt',when:{map:'g3c8bell',talk:'tesa'},fn:()=>g38Ring()},
    {id:'ring',when:{map:'g3c8bell',cond:()=>!!chs('g3c8').flags.ring},scene:[
      ['tesa','테사','안에서는 자기 이름부터 잊을 거예요. 누가 누구를 부를지 정해야 해요. 미루 씨가 새벽을, 새벽이 이나를, 이나가 저를, 제가 고람 씨를, 고람 씨가 미루 씨를. 가운데에 에코.'],
      ['miru','미루','(새벽이 원의 한 군데를 가리켰다.) 거기는 좀 벌려 두자고? …그래. 누가 더 올지도 모르니까.']],go:{map:'g3c8void',c:6,r:17}},
    {id:'void',when:{map:'g3c8void',x:[20,40]},scene:[
      ['tesa','테사','(안에는 색도, 어둠도, 물도 하늘도 없었다. 방금 무엇을 보려고 했는지도 없어졌다.)'],
      ['ina','이나','테사!'],
      ['tesa','테사','…고람 씨!'],
      ['goram','고람','미루!'],
      ['miru','미루','새벽!'],
      ['dawn','새벽','이나! …저기 에코가 있어.'],
      ['ina','이나','에코, 같이 가자. 내 발에 다시 붙으라는 거 아니야. 저기 종 밑에 서서, 우리가 말하면 돌려줘. 그것만 해 줘. 싫으면 안 해도 돼.']],hint:'뱃머리의 종 — '+KT.repay+' 길게로 울린다'},
    {id:'echo',when:{map:'g3c8void',cond:()=>!!(chs('g3c8').flags.hd||{}).bell},flash:1,scene:[
      ['echo','에코','새벽….'],
      ['tesa','테사','(한 박자 늦은 메아리가 지나간 자리마다 길이 섰다. 종을 울리자, 아주 깊은 데서 작지만 틀림없는 소리가 돌아왔다.)'],
      ['tesa','테사','\'돌아옴.\' …천 년 동안 아무것도 돌려보내지 않던 데예요. 그 바닥에서 누가 처음으로 대답했어요.']],finish:true}],
  finish:{coin:20000,items:[['hp4',14],['mp4',12]],sub:'공허 안에서 처음으로 메아리가 돌아왔다.',info:'소리배 · 메아리 항해 · 사냥터 G10'},
  spots(st){if(M.id==='g3c8void'&&st.b.void)return [{id:'bell',c:84,sec:1.5,label:'뱃머리의 종',col:'#c8d8ff',say:'(종이 운다)'}];return [];},
  post(dt){if(!g38Dive()||S.state!=='play')return;const f=chs('g3c8').flags;const was=Math.floor(f.defT||0);f.defT=(f.defT||0)+dt;f.spT=(f.spT||0)+dt;
    if(Math.floor(f.defT)>was&&Math.floor(f.defT)%5===0)g2Banner('고람 · '+Math.floor(f.defT));
    if(f.spT>=3&&f.defT<G38.dur-3&&live().length<8){f.spT=0;for(const c of [4,90]){const e=mkMob(Math.random()<0.5?'g_grayhand':'g_graybub',c,17,null);e.temp=true;e.hpShow=3;enemies.push(e);}}
    if(f.defT>=G38.dur)for(const e of live())if(e.temp){e.gone=true;burst(e.x+e.w/2,e.y,'#c8c8d0',8,50);}},
  hud(){if(!g38Dive())return;const f=chs('g3c8').flags;otxt('고람이 센다 · '+Math.min(30,Math.floor(f.defT||0))+' / 30',480,88,15,'#ffe2a6','#000000','center','800');},
  guide(st){if(M.id==='g3c8bell'){if(!st.b.dive)return {c:40,label:'고람'};if(st.b.lift&&!st.b.ringt)return {c:12,label:'테사'};}if(M.id==='g3c8void'&&st.b.void)return g2SpotGuide(st);return null;}});
