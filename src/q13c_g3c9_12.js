/* ===== 2탄 3부 「메아리」 9~12장 (원고 33~36, 기획서 v1.5 5-3 · 7-10) — 2탄 끝 =====
   9장 「돌려드립니다」: 거꾸로 부르는 장례 노래(박자) · 이름을 제 세계로 돌려보내기 · 고람의 「건넨다」 매듭 · 카논 셈틀(세라핀) ·
        B07 「거꾸로 세는 셈틀」 — 공허 안에 울리는 셈틀 소리. "딱. 긴 숨. 딱." 긴 숨에만 약점.
   10장 「공허의 바닥」: 고람 시점 · 바닥 켜 읽기 · 요람 자리 · 처음의 이름 거품을 내려놓기 · B08 1단계(종 → 에코가 돌려줌, 박자 2회).
   11장 「메아리」: B08 2단계 의식(게임 오버 없음) — 다섯이 "온"을 부른다(박자 5단) · 새벽은 세온의 이름을 받지 않는다(누르지 않고 기다린다) · 이나가 에코를 건넨다 · 그림자 없는 이나.
   12장 「또 와」: 섬들이 닿음 · 레나 · 넬 · 첫 등대에서 "세온" — 바다가 "새벽" · 엔딩 크레딧 · 신화 「건넨 손」. */
/* ---------- 9장 · 돌려드립니다 ---------- */
const G39_SONG=['다 갚지 못하고 가셨어도','남은 그늘은 우리가 집니다','데운 빛은 가지십시오','이름을 돌려드립니다'];
const G39_NM=[['다린','반딧족 타리엘 마을','루센 넬'],['녹스의 이름','녹스','녹스 열두 서기'],['란의 이름','란','란 하제'],['아르타의 이름','아르타','카논 세라핀 · 에이라 레나'],
  ['바르크','고르딘 노역자의 계단','고르딘 두라'],['세하르','이렌','이렌의 엄마']];
const G39_X=[20,32,44,56,68,80];
const G39B={tick:0.8,breath:2.4};/* 딱(0.8) · 딱(0.8) · 긴 숨(2.4) */
function g39Phase(){const T=G39B.tick*2+G39B.breath,t=(S.time%T);return t<G39B.tick*2?'tick':'breath';}
function g39Boss(){return enemies.find(e=>e.kind==='g_semtl'&&!e.gone);}
function g39On(){return M.id==='g3c9void'&&!!chs('g3c9').bossOn&&!!g39Boss();}
{const _hb=hitMobBy;hitMobBy=function(e,dmg,src,kb){if(e&&e.kind==='g_semtl'&&g39Phase()!=='breath'){dmg*=0.15;if(S.time-(e.tkF||0)>0.8){e.tkF=S.time;floats.push({x:e.x+e.w/2,y:e.y-10,t:'딱 — 안 들어간다',life:0.6,col:'#c8b89a'});}}return _hb(e,dmg,src,kb);};}
{const _hm=hitMob;hitMob=function(e,mult,kb,tag){if(e&&e.kind==='g_semtl'&&g39Phase()!=='breath')mult*=0.15;return _hm(e,mult,kb,tag);};}
{const _um=updateMob;updateMob=function(e,dt){if(e.kind==='g_semtl'&&e.gb){e.vx=0;e.vy=0;e.x=e.gb.home;e.y=18*TS-e.h-6+Math.sin(S.time*0.7)*4;e.flash=Math.max(0,(e.flash||0)-dt);return;}return _um(e,dt);};}
g2Chapter({id:'g3c9',num:'3부 「메아리」 · 9장',title:'돌려드립니다',short:'3부 9장',prev:'g3c8',
  maps:[
    {id:'g3c9void',name:'공허 · 소리배 (이름이 오른다)',cols:104,rows:22,theme:'void',bright:0.26,ground:18,props:[[6,'ship'],[50,'lamp'],[98,'bone']],start:{c:6,r:17},npcs:[{id:'ina',c:12,r:17,showIf:()=>false}]},
    {id:'g3c9semtl',name:'카논 · 셈틀 방 (세라핀)',cols:70,rows:20,theme:'semtl',bright:0.32,ground:16,safe:true,props:[[10,'pillar'],[35,'shelf'],[60,'pillar']],start:{c:5,r:15}}],
  beats:[
    {id:'start',when:{map:'g3c9void'},card:true,scene:[],hint:'뱃머리 — 박자에 맞춰 '+KT.repay+'로 거꾸로 부르는 노래 네 줄'},
    {id:'song',when:{map:'g3c9void',cond:()=>((chs('g3c9').flags.bk||{}).song||0)>=4},scene:[
      ['ina','이나','이렇게 부르면 돼! \'(이름)을 (고향)의 (사람)에게 돌려드립니다!\' 그러면 거품이 따뜻해져서 소리 자국을 따라 집으로 날아가!']],hint:'이름 거품 앞에서 '+KT.repay+' 길게 — 제 세계의 받는 사람에게 돌려보낸다'},
    {id:'names',when:{map:'g3c9void',cond:()=>(chs('g3c9').flags.hdN||0)>=G39_NM.length},flash:0.6,scene:[
      ['goram','고람','(울컥하며) …바르크. 내 아버지 이름이야. 여섯 살 때 노역자의 계단 삼천 단이 다 차서 못 새긴 이름… 여든 해 동안 잊고 살았는데 이제야 돌아왔구나.']],go:{map:'g3c9semtl',c:5,r:15}},
    {id:'semtl',when:{map:'g3c9semtl',x:[30,50]},scene:[
      ['serafin','세라핀','(카논 창문 앞에서 밤마다 돌아오는 이름 빛들을 맞이하며) 잘 왔다… 다들 집으로 잘 돌아왔어.']],go:{map:'g3c9void',c:40,r:17}},
    {id:'boss',when:{map:'g3c9void',x:[2,100]},boss:{mob:'g_semtl',c:80,r:17},scene:[],
      after:[],finish:true}],
  finish:{coin:24000,items:[['hp4',14],['mp4',14]],sub:'건넨다 — 한 바퀴 감고, 끝을 한 마디 벌려 둔다.',info:'B07 거꾸로 세는 셈틀 · 돌려보내기 도감'},
  beatKeys(st){if(M.id!=='g3c9void'||st.b.song)return [];return [{id:'song',c:90,n:4,label:'돌려드립니다 (거꾸로)',notes:G39_SONG}];},
  spots(st){if(M.id!=='g3c9void'||!st.b.song||st.b.names)return [];return G39_NM.map(([n,w,to],i)=>({id:'nm'+i,c:G39_X[i],sec:1,cost:0.4,label:n,col:'#fff0c8',say:n+'을(를) '+to+'에게 돌려드립니다',done:()=>g2Return(n,to)}));},
  post(dt){if(!g39On()||S.state!=='play')return;const e=g39Boss();e.g2boss=true;const f=chs('g3c9').flags,ph=g39Phase();if(ph!==f.ph){f.ph=ph;if(ph==='breath')g2Banner('긴 숨 — 지금 쏟아라');}},
  things(cam){if(!g39On())return;const e=g39Boss(),X=e.x+e.w/2-cam.x,Y=e.y+e.h/2-cam.y,br=g39Phase()==='breath';g.save();g.translate(Math.round(X),Math.round(Y));g.rotate(-S.time*(br?0.3:1.2));
    g.strokeStyle=br?'rgba(255,240,192,0.9)':'rgba(160,120,56,0.7)';g.lineWidth=3;g.beginPath();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.moveTo(Math.cos(a)*40,Math.sin(a)*40);g.lineTo(Math.cos(a)*52,Math.sin(a)*52);}g.stroke();g.restore();},
  hud(){if(!g39On())return;const br=g39Phase()==='breath';otxt(br?'긴 숨 ─────':'딱 · 딱',480,88,18,br?'#fff0c0':'#a08a6a','#000000','center','900');},
  guide(st){if(M.id==='g3c9void'){if(!st.b.song)return g2BeatGuide(st);if(!st.b.names)return g2SpotGuide(st);}if(M.id==='g3c9semtl')return {c:40,label:'셈틀'};return null;}});

/* ---------- 10장 · 공허의 바닥 (고람 시점) ---------- */
const G310_L=[['바닥 맨 위 켜 — 벌린 매듭의 무게',22,'건넨다'],['그 아래 — 뜨거움',40,'해'],['그 밑 — 닳은 이름',58,'(천 년 아무도 안 불러 읽을 수 없다)']];
g2Chapter({id:'g3c10',num:'3부 「메아리」 · 10장',title:'공허의 바닥',short:'3부 10장',prev:'g3c9',pov:'goram',
  g2party:()=>(S.g2.party||[]).filter(x=>x!=='goram'&&MATES[x]&&!MATES[x].guest).concat(g2Rost().filter(x=>x!=='goram')).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3),
  maps:[
    {id:'g3c10floor',name:'공허의 바닥',cols:96,rows:22,theme:'g_voidfloor',bright:0.3,ground:18,safe:true,props:[[8,'ship'],[48,'bone'],[88,'rock']],start:{c:6,r:17}}],
  beats:[
    {id:'start',when:{map:'g3c10floor'},card:true,scene:[],fn:()=>{S.g2.meet=9;},hint:'바닥 켜 셋 — '+KT.repay+' 길게로 읽는다'},
    {id:'layers',when:{map:'g3c10floor',cond:()=>(chs('g3c10').flags.hdN||0)>=3},scene:[
      ['tesa','테사','고람 어르신, 바닥 맨 아래 켜 좀 보세요! \'빌린다\'도 \'갚는다\'도 아니고… 맨 아래에 \'건넨다\'가 적혀 있어요! 그리고 그 밑이 해처럼 뜨거워요!'],
      ['goram','고람','이 둥글고 움푹한 자리… 처음이라는 세계가 해를 건네준 뒤, 아무도 그 세계의 진짜 이름을 불러 주지 않아서 가장 먼저 잊힌 자리구나. 공허는 바로 이 이름 위에 쌓인 가장 오래된 고임이었어!']],hint:'바닥의 움푹한 곳 — 요람 자리'},
    {id:'cradle',when:{map:'g3c10floor',at:{c:74,r:17,label:'움푹한 곳 (요람 자리)'}},scene:[],hint:'B08 1단계 — 뱃머리 종을 박자에 맞춰 두 번'},
    {id:'bell',when:{map:'g3c10floor',cond:()=>((chs('g3c10').flags.bk||{}).bell||0)>=2},flash:1,scene:[
      ['dawn','새벽','(바닥의 이름이 자기와 똑같은 빛의 결로 반짝이는 걸 보고) …나를 보고 있어. 이제 이 이름을 불러 줘야 해.']],finish:true}],
  finish:{coin:26000,items:[['hp4',14],['mp4',14]],sub:'바닥의 이름이 새벽을 보았다. 같은 결의 빛이었다.',info:'고람 시점 · B08 「가장 오래된 고임」 1단계'},
  spots(st){if(M.id!=='g3c10floor'||st.b.layers)return [];return G310_L.map(([n,c,w],i)=>({id:'l'+i,c,sec:1.5,cost:0.3,label:n,col:'#ffe8c0',say:w}));},
  beatKeys(st){if(M.id!=='g3c10floor'||!st.b.cradle)return [];return [{id:'bell',c:84,n:2,label:'종 (에코가 돌려준다)',notes:['종','메아리']}];},
  guide(st){if(M.id!=='g3c10floor')return null;if(!st.b.layers)return g2SpotGuide(st);if(!st.b.cradle)return {c:74,label:'요람 자리'};return g2BeatGuide(st);}});

/* ---------- 11장 · 메아리 (B08 2단계 의식 · 전원 고정) ---------- */
const G311_RING=['미루','새벽','이나','테사','고람'];
function g311Story(){talk('dawn','새벽',['(공허는 이름이 없어서 세온의 이름을 계속 당긴다. 새벽이 말한다. 부르는 게 아니라, 이야기로.)'],[
  {label:'"세온, 돌아와."',fn:()=>talk('miru','미루',['(새벽의 손목을 잡는다.) 그건 부르는 거야. 부르면 대답이 와.'],null,g311Story)},
  {label:'"옛날에 루센에 하멜이라는 사람이 있었어…"',good:true,fn:()=>{chs('g3c11').flags.story=1;}}]);}
const G311W=5;
g2Chapter({id:'g3c11',num:'3부 「메아리」 · 11장',title:'메아리',short:'3부 11장',prev:'g3c10',g2party:['ina','miru','goram'],
  maps:[
    {id:'g3c11floor',name:'공허의 중심 · 빛의 그릇',cols:90,rows:22,theme:'g_voidfloor',bright:0.36,ground:18,safe:true,props:[[8,'ship'],[45,'bone'],[82,'rock']],start:{c:6,r:17}}],
  beats:[
    {id:'start',when:{map:'g3c11floor'},card:true,scene:[
      ['ina','이나','바닥의 이름은 글자 획이 아니라, 소리가 지나가며 패어 놓은 자리야! 다 같이 처음의 진짜 이름을 부르자!']],
      fn:()=>{S.g2.meet=7;},hint:'B08 2단계 — 다섯이 차례로 "온" (박자에 '+KT.repay+', 다섯 번) · 틀려도 실패는 없다'},
    {id:'on',when:{map:'g3c11floor',cond:()=>((chs('g3c11').flags.bk||{}).on||0)>=5},flash:1.2,scene:[],fn:()=>g311Story()},
    {id:'story',when:{map:'g3c11floor',cond:()=>!!chs('g3c11').flags.story},scene:[
      ['dawn','새벽','(공허가 세온의 이름을 당기자, 이름을 빼앗는 대신 이야기로 들려주며) 옛날 루센에 하멜이라는 할아버지가 살았어. 썰물 동굴에서 빛나는 아기를 주워 \'왔구나\' 하며 이름을 지어 주었지… 그 이름은 여기 기둥에 잘 있어. 나는 새벽으로 살게.']],hint:'받지 않는다 — '+KT.repay+'을 누르지 않고 기다린다 ('+G311W+'초)'},
    {id:'wait',when:{map:'g3c11floor',cond:()=>(chs('g3c11').flags.waitT||0)>=G311W},flash:1.4,scene:[
      ['ina','이나','(세온의 두 글자가 하얀 실을 타고 처음의 기둥으로 평온히 올라갔다. 그리고 에코가 빛의 그릇 한가운데에 조용히 걸어 들어갔다.)'],
      ['ina','이나','(눈물을 참으며) 에코… 네가 여기 남으면 공허가 이제 이름을 안 먹고 되울리는 바다가 되는 거지? 나 이제 그림자 없는 사람이 되는구나.'],
      ['echo','에코','(마지막으로 열두 살 이나의 맑은 목소리로 웃으며) …또 와.']],
      fn:()=>{S.g2.inaSolo=true;S.g2.meet=0;g2Banner('그림자 없는 이나 — 고유 기술 「또 와」');},finish:true}],
  finish:{coin:30000,items:[['hp4',16],['mp4',16]],sub:'"또 와."',info:'B08 「가장 오래된 고임」 2단계 · 이나 「또 와」 (그림자 없는 이나)'},
  beatKeys(st){if(M.id!=='g3c11floor'||st.b.on)return [];return [{id:'on',c:45,n:5,label:'"온" — 이름 고리',notes:G311_RING.map(n=>n+' · 온')}];},
  post(dt){if(M.id!=='g3c11floor'||S.state!=='play')return;const st=chs('g3c11');if(!st.b.story||st.b.wait)return;const f=st.flags;
    if(keys.repay||pressed.repay){if((f.waitT||0)>0.3)floats.push({x:P.x+5,y:P.y-24,t:'(받지 않는다 — 기다린다)',life:1,col:'#fff2c8'});f.waitT=0;}else f.waitT=(f.waitT||0)+dt;},
  hud(){const st=chs('g3c11');if(M.id!=='g3c11floor'||!st.b.story||st.b.wait)return;const t=Math.min(G311W,st.flags.waitT||0);rr(400,56,160,12,4,'#262c38');rr(400,56,160*t/G311W,12,4,'#fff2c8');
    otxt('받지 않는다 · 기다린다',480,88,14,'#fff2c8','#000000','center','800');},
  guide(st){if(M.id!=='g3c11floor')return null;if(!st.b.on)return g2BeatGuide(st);if(st.b.story&&!st.b.wait)return {c:45,wait:true,label:'기다린다'};return null;}});

/* ---------- 12장 · 또 와 (에필로그) ---------- */
g2Chapter({id:'g3c12',num:'3부 「메아리」 · 12장',title:'또 와',short:'3부 12장',prev:'g3c11',
  maps:[
    {id:'g3c12sea',name:'닿은 바다 (나흘)',cols:100,rows:22,theme:'innersea',bright:0.5,ground:18,safe:true,props:[[6,'ship'],[40,'crystal'],[70,'pillar'],[94,'lamp']],start:{c:6,r:17}},
    {id:'g3c12tower',name:'루센 · 첫 등대',cols:80,rows:22,theme:'lusen_dawn',bright:0.5,ground:18,safe:true,
      props:[[6,'lamp'],[22,'house'],[40,'lamp'],[60,'rock'],[74,'lamp']],start:{c:6,r:17},npcs:[{id:'nel',c:16,r:17},{id:'dura',c:24,r:17},{id:'nelkid',c:30,r:17}]}],
  beats:[
    {id:'start',when:{map:'g3c12sea'},card:true,scene:[
      ['dawn','새벽','(회색 공허가 사라졌다. 섬들은 부딪히지 않고, 녹스에서 이렌까지 노를 저으면 하룻밤 만에 닿을 만큼 다정한 거리에 멈춰 섰다. 이제 바깥은 없다.)']],hint:'루센으로 (오른쪽)'},
    {id:'home',when:{map:'g3c12sea',x:[86,96]},go:{map:'g3c12tower',c:6,r:17},scene:[
      ['lena','레나','(에이라에서 브란의 지팡이 곁에 앉아 올라오는 이름들을 하나씩 부르며) 잘 왔어. 이제 아무도 안 세고, 그냥 불러 줄게.']]},
    {id:'nel',when:{map:'g3c12tower',talk:'nel'},scene:[
      ['nel','넬','(루센 등대 아래에서 웃으며) 녹스 서기 열둘이 미안하다는 말이랑 고맙다는 말을 잔뜩 들고 왔대. 여기선 그런 순서 안 센다고 다 내려놓고 가라고 했어!'],
      ['dawn','새벽','(루센 첫 등대 꼭대기. 모든 이야기가 시작된 그 자리에서, 열아홉 살의 새벽이 넓고 잔잔한 바다를 내려다보며 크게 숨을 들이켰다.)']],hint:'등대 꼭대기'},
    {id:'call',when:{map:'g3c12tower',at:{c:40,r:17,label:'첫 등대 꼭대기'}},fn:()=>talk('dawn','새벽',['(꼭대기에서 바다를 본다.)'],[
      {label:'"세온."',good:true,fn:()=>{chs('g3c12').flags.call=1;}}])},
    {id:'answer',when:{map:'g3c12tower',cond:()=>!!chs('g3c12').flags.call},flash:1.4,scene:[
      ['dawn','새벽','세온—!'],
      ['echo','바다','(에코의 목소리로, 세상 모든 이름을 품은 바다가 따뜻하게 대답한다) …새벽—!'],
      ['dawn','새벽','(빌린 태양은 이제 건넨 해가 되어, 네 세계와 바다 위를 끝없이 돌고 있다. — 완결.)']],
      fn:()=>{S.g2.clear=true;addItem('g2_myth_hand',1);g2Banner('신화 「건넨 손」');},finish:true}],
  finish:{coin:50000,items:[['hp4',20],['mp4',20]],sub:'「건넨 해」 끝 — 지금 해가 오고 있어.',info:'2탄 클리어 · 신화 「건넨 손」 · 이후 Lv 250까지 사냥터 · 각성'},
  guide(st){if(M.id==='g3c12sea')return {c:90,label:'루센'};if(M.id==='g3c12tower'){if(!st.b.nel)return {c:16,label:'넬'};if(!st.b.call)return {c:40,label:'등대 꼭대기'};}return null;}});
