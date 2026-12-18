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
    {id:'start',when:{map:'g3c9void'},card:true,scene:[
      ['dawn','새벽','(첫 메아리 뒤, 공허가 쥐고 있던 것을 놓았다. 터지지 않는 거품이 수없이 올라와 소리가 돌아오는 뼈배로 몰려든다. 이름이다.)'],
      ['dawn','새벽','(받는 이가 없으면 거품은 뱃바닥에서 엷어져 다시 떨어진다.)'],
      ['tesa','테사','아르타 장례 노래예요. 「돌려드립니다」. 빌려 온 빛 돌려드립니다, 데운 빛도 다 돌려드립니다, 남은 그늘은 우리가 집니다, 다 갚고 가셨습니다.'],
      ['ina','이나','거꾸로 부르자. 끝에서부터. 돌려보내는 쪽으로.']],hint:'뱃머리 — 박자에 맞춰 R로 거꾸로 부르는 노래 네 줄'},
    {id:'song',when:{map:'g3c9void',cond:()=>((chs('g3c9').flags.bk||{}).song||0)>=4},scene:[
      ['ina','이나','"(이름)을 (곳)의 (사람)에게 돌려드립니다." 받으면 거품이 따뜻해져서 소리 자국을 따라 위로 떠 가.']],hint:'이름 거품 앞에서 R 길게 — 제 세계의 받는 사람에게 돌려보낸다'},
    {id:'names',when:{map:'g3c9void',cond:()=>(chs('g3c9').flags.hdN||0)>=G39_NM.length},flash:0.6,scene:[
      ['goram','고람','(바르크. 아버지다. 노역자의 계단에서, 내가 여섯 살 때. 삼천 단이 다 차서 이름을 새기지 못했다. 여든 해 동안 입에 올리지 않아서 잊었다.)'],
      ['goram','고람','(매듭을 한 바퀴만 감고, 끝을 손가락 한 마디만큼 벌려 둔다.) 묶으면 맡기는 거다. 안 묶으면 떨어지는 거다. 한 바퀴 돌리고 벌려 두면— 받는 쪽이 쥔다.'],
      ['goram','고람','건넨다. 우리 말로는 이거다. (거품이 엷은 호박빛이 된다.)'],
      ['ina','이나','(세하르. 아빠. 거품이 자장가의 아르타 줄을 부른다. 이나가 녹스 줄로 화답한다.) 세하르를… 이렌의 엄마한테 돌려드립니다.'],
      ['dawn','새벽','(마지막 거품들. 어느 말도 아니다. 더 차갑고 희다. 새벽만 안다. 처음 사람들의 이름. 받을 이가 없다.)'],
      ['miru','미루','데려가자. 아래로. 종을 받아 준 누군가에게.'],['tesa','테사','(장부에 적는다.) "처음의 이름들 — 받는 이 없음. 데려감."']],go:{map:'g3c9semtl',c:5,r:15}},
    {id:'semtl',when:{map:'g3c9semtl',x:[30,50]},scene:[
      ['serafin','세라핀','(카논. 긴 밤 석 달째. 테사 편지의 다섯 이름을 밤마다 부른다. 서쪽 바다에서 가는 호박빛들이 물 위를 걸어온다. 창문 앞에서 기다린다.)'],
      ['serafin','세라핀','(마흔두 해 동안 장례 노래를 부르지 않았다. 티엘엔 장례가 없었으니까. 이제 거꾸로 부른다. 카논 사람들이 따라 부른다.)'],
      ['serafin','세라핀','(장부원 대원장 방 바닥 철문 아래 열다섯 단. 셈틀. 뼈와 놋쇠 톱니, 천장까지 뻗은 막대마다 빛 구슬.)'],
      ['serafin','세라핀','(구슬이 아래로, 방 가운데 둥근 구멍으로 떨어진다. 끝없는 구멍. 찬 바람이 숨 쉰다. 벽의 칸 "공허 —" 아래 이름들.)'],
      ['serafin','세라핀','(가장 큰 톱니가 맞물려 돈다.) 딱. 긴 숨. 딱.'],
      ['serafin','세라핀','셈틀이 아직 셈을 하고 있었다. 이번에는… 공허의 이름들을.']],go:{map:'g3c9void',c:40,r:17}},
    {id:'boss',when:{map:'g3c9void',x:[2,100]},boss:{mob:'g_semtl',c:80,r:17},scene:[
      ['dawn','새벽','(공허 안에도 그 소리가 울린다. 딱. 긴 숨. 딱. 거꾸로 세는 셈틀.)'],
      ['goram','고람','(바위 박자처럼 센다.) 딱 소리엔 안 들어간다. 긴 숨에 쏟아라.']],
      after:[['dawn','새벽','(톱니가 거꾸로 멈췄다. 구슬이 더는 떨어지지 않는다.)'],['tesa','테사','(장부의 숫자가 저절로 바뀐다.) 아흐레.']],finish:true}],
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
    {id:'start',when:{map:'g3c10floor'},card:true,scene:[
      ['goram','고람','(고람의 눈으로. 배가 공허 바닥에 닿았다. 조용하다. 공허가 숨을 참는 중이다.)'],
      ['tesa','테사','(장부의 숫자가 저절로 바뀐다.) 아흐레.'],['goram','고람','바닥 켜를 읽자. 소금 평원처럼.']],fn:()=>{S.g2.meet=9;},hint:'바닥 켜 셋 — R 길게로 읽는다'},
    {id:'layers',when:{map:'g3c10floor',cond:()=>(chs('g3c10').flags.hdN||0)>=3},scene:[
      ['goram','고람','맨 아래에 \'건넨다\'가 있다. 그 아래가 뜨겁다. 해다.'],
      ['tesa','테사','「처음」은 장부 말이에요. "처음 빌려준 자." 란의 첫 셈지기가 붙인 이름이에요. 건넴을 빌림으로 바꿀 때.'],
      ['goram','고람','그 밑에 진짜 이름이 있다. 천 년 동안 아무도 안 불러서 닳았다. 못 읽겠다.'],
      ['tesa','테사','공허는 그 이름 위에 쌓인 거예요. 이름을 원해서… 세온의 이름을 당긴 거예요.']],hint:'바닥의 움푹한 곳 — 요람 자리'},
    {id:'cradle',when:{map:'g3c10floor',at:{c:74,r:17,label:'움푹한 곳 (요람 자리)'}},scene:[
      ['goram','고람','(얕고 둥근 움푹한 곳. 이렌의 종소리를 받아 돌려준 데다.)'],
      ['goram','고람','(가장자리에 세온이 떨어뜨린 두 음절 소리가 따뜻하게 놓여 있다. 미루가 건넴을 증언했으니 이름이 둘이라, 메아리친다.)'],
      ['dawn','새벽','(가지지 않는다.) 얘는 처음 거야. 내 거 아니야.'],
      ['dawn','새벽','(처음의 이름 거품 열두엇이 움푹한 곳에 가라앉는다.) 집에 가는 거예요.']],hint:'B08 1단계 — 뱃머리 종을 박자에 맞춰 두 번'},
    {id:'bell',when:{map:'g3c10floor',cond:()=>((chs('g3c10').flags.bk||{}).bell||0)>=2},flash:1,scene:[
      ['goram','고람','(종이 울린다. 에코가 돌려준다. 바닥이 따뜻해진다.)'],
      ['goram','고람','(새벽의 무릎 아래서 떨림이 올라와 멈춘다. 내가 매듭을 지을 때 느꼈던 새벽의 빛실 떨림과 같다.)'],
      ['dawn','새벽','(두 실이 — 하얀 쪽과 아래쪽이 — 한 점으로 모인다.)'],
      ['goram','고람','(바닥의 이름이 새벽을 보았다. 같은 결의 빛이었다.)']],finish:true}],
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
      ['ina','이나','(이나의 눈으로. 장부의 숫자는 이레.) 바닥의 이름은 획이 아니야. 소리가 지나가며 패어 놓은 자리야.'],
      ['miru','미루','빛을 받는 사람은 이름보다 먼저 오는 걸 불러. 나한테는 \'안녕\'이었어. 하멜 할아버지한테는 \'왔구나\'였고.'],
      ['tesa','테사','란의 첫 사람들이 바닷가에서, 해가 넘어올 때 다 같이 부른 말이 바로 그 이름이었어요. 셈지기가 그걸 \'처음\'이라고 적었고요.'],
      ['ina','이나','세온은 옛말로 새벽이라는 뜻이야. 뒷음절, 온. 그게 그 이름의 반쪽이야.'],['dawn','새벽','(입안에서 조심스레 굴려 본다.) 온.'],
      ['ina','이나','손잡자. 이름 고리로. 고람 어르신에서 미루로 넘어가는 자리는 벌려 두고. 하나, 둘에—']],
      fn:()=>{S.g2.meet=7;},hint:'B08 2단계 — 다섯이 차례로 "온" (박자에 R, 다섯 번) · 틀려도 실패는 없다'},
    {id:'on',when:{map:'g3c11floor',cond:()=>((chs('g3c11').flags.bk||{}).on||0)>=5},flash:1.2,scene:[
      ['ina','이나','(에코가 수백 명, 옛 바닷가 사람들의 목소리로 돌려준다. 움푹한 자리가 빛의 그릇이 된다. 하얀 실이 더는 떨리지 않는다.)'],
      ['tesa','테사','(장부에 적는다.) "처음 — 온. 빛을 받은 사람들이 그렇게 불렀음. 다시 불림."'],
      ['ina','이나','(그래도 공허는 세온의 이름을 바깥쪽 어둠으로 당긴다.)']],fn:()=>g311Story()},
    {id:'story',when:{map:'g3c11floor',cond:()=>!!chs('g3c11').flags.story},scene:[
      ['dawn','새벽','옛날 루센에 하멜이라는 사람이 살았어. 썰물 동굴에서 아기를 하나 주웠지. "왔구나." 그러고는 그 아기에게 이름을 지어 주었어.'],
      ['dawn','새벽','이름은 부르는 거야. 가져가면, 도로 가져오는 거고.'],
      ['dawn','새벽','세온을, 온에게 돌려드립니다.']],hint:'받지 않는다 — R을 누르지 않고 기다린다 ('+G311W+'초)'},
    {id:'wait',when:{map:'g3c11floor',cond:()=>(chs('g3c11').flags.waitT||0)>=G311W},flash:1.4,scene:[
      ['ina','이나','(두 음절이 하얀 실을 타고 처음으로 올라간다. 새벽은 끝내 돌아보지 않는다.)'],
      ['ina','이나','(공허가 움직임을 멈춘다. 그리고 천천히 숨을 내쉰다. 미지근하다.)'],
      ['tesa','테사','(장부의 \'섬들이 닿는 날\' 칸이 텅 빈다. 무엇을 적어야 할지 모르는 것이다.)'],
      ['ina','이나','(거품들이 터지지 않는다. 소리가 남긴 자국이 위로 가는 길이 된다. 배가 떠오른다.)'],
      ['ina','이나','(가슴팍까지 녹아내린 에코는 배로 오지 않는다.)'],
      ['ina','이나','이나가 공허에게 건넨다 — 에코를. 그리고 이름을… 메아리. 여기 떨어지는 건 먹히는 게 아니라, 돌아가는 거야.'],
      ['ina','이나','(공허 전체가 에코의 모양으로 울린다.)'],['tesa','테사','(장부에 적는다.) "…다섯이 보았음. 돌려받지 않음."'],
      ['goram','고람','(종에 묶인 스물두 매듭을 푼다. 종을 에코 곁 바닥에 내려 두고, 밧줄을 한 바퀴 감아 끝을 벌려 둔다.) 이제 우리 말에도 그 단어가 있다.'],
      ['ina','이나','(엄마 이름은 에코가 계속 갖고 있기로 한다. 이렌에 빛이 닿아 엄마가 깨어나면, 그때 내려와서 부르면 돌려줄 것이다.)'],
      ['ina','이나','(이렌에서는 헤어질 때 문간에서 그렇게 인사한다. 돔이 무너지던 아침, 엄마도 그랬다.)'],['ina','이나','또 올게.'],
      ['echo','에코','(이나의 목소리로.) 또 와.']],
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
      ['dawn','새벽','(회색이 사라졌다. 섬들이 멈춰 섰다. 부딪히지 않았다. 녹스에서 이렌까지는 노를 저으면 하룻밤 거리다.)'],
      ['tesa','테사','(장부에 적는다.) "닿음. 부딪히지 않음. 장부는 그 차이를 알지 못했음. 이제는 안다."'],
      ['dawn','새벽','(루센까지 나흘. 서쪽으로 처음의 하얀 땅과 기둥이 보인다.)']],hint:'루센으로 (오른쪽)'},
    {id:'home',when:{map:'g3c12sea',x:[86,96]},go:{map:'g3c12tower',c:6,r:17},scene:[
      ['lena','레나','(에이라. 얼음 밑에서 이름 거품이 올라온다. 레나는 세지 않고, 하나씩 불러 준다. 곁에는 브란의 지팡이가 세워져 있다.)'],
      ['kkotdam','꽃담','(란의 첫 사절로 떠나며 쪽지를 남긴다.) "이 등은 레나에게 건넨다. 보증은 푼다."'],
      ['bran','브란','(목소리만.) 가서 받아 주거라.']]},
    {id:'nel',when:{map:'g3c12tower',talk:'nel'},scene:[
      ['nel','넬','녹스 서기 열둘이 왔어. 미안하다는 말이랑 고맙다는 말을 같이 들고 왔대. 둘 다 내려놓고 가라고 했어. 여기서는 순서 같은 건 안 센다고.'],
      ['nel','넬','녹스에 천 년 만에 열매가 열렸대.'],
      ['goram','고람','(두라에게.) 새로 생긴 색 낱말이다. 따뜻하다. 건넨 것의 색이지.'],['dura','두라','네 번째 낱말이네요.'],
      ['goram','고람','(크론 매듭 하나를 첫 등대 문고리에 건다. 한 바퀴, 끝은 벌려서.)'],
      ['nel','넬','(세라핀의 편지.) "카논의 긴 밤이 끝났습니다. 셈틀 벽의 \'공허 —\' 칸이 \'에코 —\'로 바뀌었습니다. 맨 아래 줄이 하루 동안 읽혔습니다. 딱 한 글자. 그러고는 지워졌습니다. 톱니는 이제 거꾸로 돕니다."'],
      ['nel','넬','이나는 이렌 일곱째 집에서 산대. 산호가 따뜻해졌대. 엄마는 아직 안 깼고. 매일 에코를 부른대.'],
      ['nel','넬','(장부에.) "에코 — 가운데에 있음. 대답함."'],
      ['nel','넬','(작은 방 열쇠를 새벽의 손에 놓아 준다.) 문은 열어 두는 거다.']],hint:'등대 꼭대기'},
    {id:'call',when:{map:'g3c12tower',at:{c:40,r:17,label:'첫 등대 꼭대기'}},fn:()=>talk('dawn','새벽',['(꼭대기에서 바다를 본다.)'],[
      {label:'"세온."',good:true,fn:()=>{chs('g3c12').flags.call=1;}}])},
    {id:'answer',when:{map:'g3c12tower',cond:()=>!!chs('g3c12').flags.call},flash:1.4,scene:[
      ['dawn','새벽','세온.'],['echo','바다','(한 박자 뒤, 말끝이 올라간 부름이 돌아온다.) 새벽.'],['dawn','새벽','응. 나 여기 있어.'],
      ['miru','미루','(계단을 올라와 곁에 앉는다.)'],['nel','넬','(\'오는 것\' 칸에.) "왔음."'],
      ['dawn','새벽','지금 해가 오고 있어.']],
      fn:()=>{S.g2.clear=true;addItem('g2_myth_hand',1);g2Banner('신화 「건넨 손」');},finish:true}],
  finish:{coin:50000,items:[['hp4',20],['mp4',20]],sub:'「건넨 해」 끝 — 지금 해가 오고 있어.',info:'2탄 클리어 · 신화 「건넨 손」 · 이후 Lv 250까지 사냥터 · 각성'},
  guide(st){if(M.id==='g3c12sea')return {c:90,label:'루센'};if(M.id==='g3c12tower'){if(!st.b.nel)return {c:16,label:'넬'};if(!st.b.call)return {c:40,label:'등대 꼭대기'};}return null;}});
