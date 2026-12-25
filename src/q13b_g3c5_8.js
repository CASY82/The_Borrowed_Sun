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
    {id:'start',when:{map:'g3c5sea'},card:true,scene:[],hint:'이나 시점 — 검은 띠를 따라 회색 가장자리까지 (오른쪽)'},
    {id:'edge',when:{map:'g3c5sea',x:[94,104]},scene:[],hint:'에코를 지나 건너오는 소리 — 다섯 ('+KT.repay+' 길게로 듣는다)'},
    {id:'sounds',when:{map:'g3c5sea',cond:()=>(chs('g3c5').flags.hdN||0)>=5},scene:[],fn:()=>g35Song()},
    {id:'song',when:{map:'g3c5sea',cond:()=>!!chs('g3c5').flags.song},flash:0.6,scene:[
      ['ina','이나','(에코가 소리를 되돌려 보내는 걸 보고 깨닫는다) 알았어, 미루 언니! 공허는 괴물이 아니야. 아무도 불러 주지 않아 잊힌 이름들이 쌓여 썩은 \'가장 오래된 고임\'이야!'],
      ['ina','이나','에코가 공허에 안 먹혔던 이유도, 에코는 먹힌 게 아니라 누군가에게 되돌아온 \'메아리\'이기 때문이야. 에코가 전하고 있어요… \'공허에게 이름을 불러 주면 된다\'고!']],finish:true}],
  finish:{coin:17200,items:[['hp4',12],['mp4',10]],sub:'공허는 가장 오래된 고임이다.',info:'이나 시점 (그림자 없이)'},
  spots(st){if(M.id!=='g3c5sea'||!st.b.edge)return [];return G35_SND.map(([n,c],i)=>({id:'s'+i,c,sec:1,cost:0.3,label:n,col:'#a8dcff',say:'(에코를 지나 건너왔다)'}));},
  guide(st){if(M.id!=='g3c5sea')return null;if(!st.b.edge)return {c:98,label:'회색 가장자리'};if(!st.b.sounds)return g2SpotGuide(st);return null;}});

/* ---------- 6장 · 세온의 기억 (회상 다섯 곳) ---------- */
const G36_R=[
  {id:'g3c6r1',nm:'회상 · 썰물 동굴 (동짓날 새벽)',th:'lusen_dawn',lines:[
      ['hamel','하멜','왔구나… 너는 갚으려고 태어난 게 아니다. 왔으니까 온 거다.']]},
  {id:'g3c6r2',nm:'회상 · 장부원 창구',th:'kanon_open',lines:[]},
  {id:'g3c6r3',nm:'회상 · 등대 꼭대기 (하멜의 겨울)',th:'lusen_night',lines:[]},
  {id:'g3c6r4',nm:'회상 · 녹스의 낮',th:'nox',lines:[]},
  {id:'g3c6r5',nm:'회상 · 처음의 하얀 곳',th:'origin',lines:[]}];
g2Chapter({id:'g3c6',num:'3부 「메아리」 · 6장',title:'세온의 기억',short:'3부 6장',prev:'g3c5',
  maps:[
    {id:'g3c6tower',name:'루센 · 첫 등대 꼭대기',cols:80,rows:22,theme:'lusen_tower',bright:0.36,ground:18,safe:true,
      props:[[6,'lamp'],[24,'house'],[40,'lamp'],[60,'shelf'],[74,'lamp']],start:{c:6,r:17},npcs:[{id:'nel',c:14,r:17}]}].concat(
    G36_R.map(r=>({id:r.id,name:r.nm,cols:64,rows:20,theme:r.th,bright:0.4,ground:16,safe:true,recall:true,props:[[8,'lamp'],[32,r.id==='g3c6r1'?'rock':r.id==='g3c6r3'?'lamp':'house'],[56,'rock']],start:{c:5,r:15}}))),
  beats:[
    {id:'start',when:{map:'g3c6tower'},card:true,scene:[],fn:()=>{S.g2.grayF=7;},hint:'등 아래 작은 방'},
    {id:'room',when:{map:'g3c6tower',at:{c:60,r:17,label:'등 아래 작은 방'}},scene:[],go:{map:'g3c6r1',c:5,r:15}},
  ].concat(G36_R.map((r,i)=>({id:'r'+(i+1),when:{map:r.id,x:[40,60]},flash:0.3,scene:r.lines,go:i<4?{map:G36_R[i+1].id,c:5,r:15}:{map:'g3c6tower',c:66,r:17}}))).concat([
    {id:'miru',when:{map:'g3c6tower',at:{c:70,r:17,label:'등을 돋우는 미루'}},scene:[
      ['dawn','새벽','(세온의 모든 기억을 겪고 눈을 뜬다) …미루, 다 봤어. 그 사람이 하멜 할아버지랑 어떻게 살았는지, 만기의 날 무슨 일을 했는지, 그리고 왜 처음의 기둥에 이름을 두고 갔는지… 전부 다.'],
      ['dawn','새벽','저기 바다 위에 \'세온\' 두 글자가 떠서 나한테 오고 있어. 미루… 나, 세온이 되어야 해?'],
      ['miru','미루','(밤새 등을 돋우며 조용히 말한다) 아니… 그 사람이 나를 놓은 게 아니라, 내가 놓아준 거야.']],finish:true}]),
  finish:{coin:18000,items:[['hp4',12],['mp4',12]],sub:'기둥 밑동에 있어야 할 것이 여기 있었다.',info:'회상 다섯 곳 · 세온의 기억'},
  guide(st){if(M.id==='g3c6tower'){if(!st.b.room)return {c:60,label:'작은 방'};if(st.b.r5&&!st.b.miru)return {c:70,label:'미루'};}else if(/^g3c6r/.test(M.id))return {c:50,label:'기억을 걷는다'};return null;}});

/* ---------- 7장 · 돌려받지 않는 법 (미루 시점 + 고람) ---------- */
function g37Hand(){talk('miru','미루',['(배 위. 글자가 새벽의 손바닥으로 와서 팔을 타고 가슴으로 들어가려 한다. 차갑다.)'],[
  {label:'두 글자를 붙잡아 새벽에게서 떼어 가진다',fn:()=>talk('miru','미루',['(레나의 편지에 적힌, 브란이 마지막 겨울에 했다는 말.) "건넨 건 도로 가져오는 게 아니다. 도로 가져오면 그건 맡긴 거다. 맡긴 건 빚이다."'],null,g37Hand)},
  {label:'새벽이 받게 둔다',fn:()=>talk('dawn','새벽',['(가슴이 얼어붙는다.) …이건 내 게 아니야.'],null,g37Hand)},
  {label:'손을 뻗었다가 — 거둔다. 새벽 손 위에 손을 얹는다',good:true,fn:()=>{chs('g3c7').flags.hand=1;}}]);}
g2Chapter({id:'g3c7',num:'3부 「메아리」 · 7장',title:'돌려받지 않는 법',short:'3부 7장',prev:'g3c6',pov:'miru',g2party:['goram'],
  maps:[
    {id:'g3c7shore',name:'루센 · 회색 가까운 물가 (밤)',cols:100,rows:22,theme:'g_grayshore',bright:0.3,ground:18,
      plats:[[20,30,15],[50,60,15],[74,84,15]],props:[[4,'lamp'],[18,'rock'],[40,'bone'],[66,'rock'],[92,'ship']],start:{c:6,r:17},
      npcs:[{id:'tesa',c:12,r:17}],spawns:[[28,17,'g_grayhand'],[46,17,'g_graybub'],[64,17,'g_grayhand'],[80,17,'g_graybub']]}],
  beats:[
    {id:'start',when:{map:'g3c7shore'},card:true,scene:[],hint:'회색 손을 물리고 (6) · 테사에게'},
    {id:'clear',when:{map:'g3c7shore',cond:()=>g2KillsIn('g3c7shore')>=6},toast:'테사가 왔다'},
    {id:'tesa',when:{map:'g3c7shore',talk:'tesa'},scene:[
      ['tesa','테사','섬들이 충돌하기까지 111일이던 게 이제 딱 60일 남았어요! 크론족 말로는 땅 아래가 숨을 참고 있대요!']],
      fn:()=>{S.g2.meet=60;},hint:'넬의 작은 배로 (오른쪽)'},
    {id:'boat',when:{map:'g3c7shore',x:[88,96]},fn:()=>g37Hand()},
    {id:'hand',when:{map:'g3c7shore',cond:()=>!!chs('g3c7').flags.hand},flash:0.8,scene:[
      ['miru','미루','(세온의 이름 두 글자가 새벽의 가슴으로 들어가려는 순간) …사실 매일 밤 세온을 돌려받고 싶었어. 하지만 그러면 지난 15년 동안 네가 살아온 \'새벽\'의 시간이 지워지잖아. 건넨 것은 도로 가져오지 않아. 이건 네 것도, 내 것도 아니야. 처음의 기둥에 있어야 할 이름이야!'],
      ['dawn','새벽','(차갑게 파고드는 두 글자를 밀어내며) 맞아. 난 새벽이야. 세온의 이름은 기둥에 돌려줄게!']]},
    {id:'shake',when:{map:'g3c7shore',x:[2,96]},shake:1,scene:[],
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
    {id:'start',when:{map:'g3c8bell'},card:true,scene:[],hint:'고람에게 — 잠수 시작'},
    {id:'dive',when:{map:'g3c8bell',talk:'goram'},scene:[
      ['goram','고람','크론 매듭으로 이렌의 종을 뼈배에 달았다. \'빌린다\'는 여덟 번, \'갚는다\'는 열네 번, \'놓지 않는다\'는 스물두 번 감았지. 이번엔 \'건넨다\'는 뜻으로 서른 번을 감았다!']],
      fn:()=>{const f=chs('g3c8').flags;f.defT=0;},hint:'고람이 서른을 세는 동안 — 수면 위 고임을 막는다 (동료를 흩어 대기)'},
    {id:'lift',when:{map:'g3c8bell',cond:()=>(chs('g3c8').flags.defT||0)>=G38.dur},flash:0.8,scene:[],hint:'테사 — 이름 고리'},
    {id:'ringt',when:{map:'g3c8bell',talk:'tesa'},fn:()=>g38Ring()},
    {id:'ring',when:{map:'g3c8bell',cond:()=>!!chs('g3c8').flags.ring},scene:[
      ['tesa','테사','미루가 새벽에게, 새벽이 이나에게, 이나가 테사에게, 테사가 고람에게, 고람이 미루에게… 그리고 가운데 점은 에코예요.']],go:{map:'g3c8void',c:6,r:17}},
    {id:'void',when:{map:'g3c8void',x:[20,40]},scene:[],hint:'뱃머리의 종 — '+KT.repay+' 길게로 울린다'},
    {id:'echo',when:{map:'g3c8void',cond:()=>!!(chs('g3c8').flags.hd||{}).bell},flash:1,scene:[
      ['goram','고람','(소리배가 색채 없는 회색 공허로 들어가 이렌의 종을 울렸다. 뎅—! 먹혀 사라지던 소리가 에코를 거쳐 처음으로 맑은 메아리가 되어 배로 되돌아왔다!)']],finish:true}],
  finish:{coin:20000,items:[['hp4',14],['mp4',12]],sub:'공허 안에서 처음으로 메아리가 돌아왔다.',info:'소리배 · 메아리 항해 · 사냥터 G10'},
  spots(st){if(M.id==='g3c8void'&&st.b.void)return [{id:'bell',c:84,sec:1.5,label:'뱃머리의 종',col:'#c8d8ff',say:'(종이 운다)'}];return [];},
  post(dt){if(!g38Dive()||S.state!=='play')return;const f=chs('g3c8').flags;const was=Math.floor(f.defT||0);f.defT=(f.defT||0)+dt;f.spT=(f.spT||0)+dt;
    if(Math.floor(f.defT)>was&&Math.floor(f.defT)%5===0)g2Banner('고람 · '+Math.floor(f.defT));
    if(f.spT>=3&&f.defT<G38.dur-3&&live().length<8){f.spT=0;for(const c of [4,90]){const e=mkMob(Math.random()<0.5?'g_grayhand':'g_graybub',c,17,null);e.temp=true;e.hpShow=3;enemies.push(e);}}
    if(f.defT>=G38.dur)for(const e of live())if(e.temp){e.gone=true;burst(e.x+e.w/2,e.y,'#c8c8d0',8,50);}},
  hud(){if(!g38Dive())return;const f=chs('g3c8').flags;otxt('고람이 센다 · '+Math.min(30,Math.floor(f.defT||0))+' / 30',480,88,15,'#ffe2a6','#000000','center','800');},
  guide(st){if(M.id==='g3c8bell'){if(!st.b.dive)return {c:40,label:'고람'};if(st.b.lift&&!st.b.ringt)return {c:12,label:'테사'};}if(M.id==='g3c8void'&&st.b.void)return g2SpotGuide(st);return null;}});
