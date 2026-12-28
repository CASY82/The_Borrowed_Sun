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
{const _um=updateMob;updateMob=function(e,dt){if(e.kind==='g_semtl'&&e.gb){e.vx=0;e.vy=0;e.x=e.gb.home;e.y=18*TS-e.h-6+Math.sin(S.time*0.7)*4;e.flash=Math.max(0,(e.flash||0)-dt);elStatusTick(e,dt,e.x);return;}return _um(e,dt);};}
g2Chapter({id:'g3c9',num:'3부 「메아리」 · 9장',title:'돌려드립니다',short:'3부 9장',prev:'g3c8',
  maps:[
    {id:'g3c9void',name:'공허 · 소리배 (이름이 오른다)',cols:104,rows:22,theme:'void',bright:0.26,ground:18,props:[[6,'ship'],[50,'lamp'],[98,'bone']],start:{c:6,r:17},npcs:[{id:'ina',c:12,r:17,showIf:()=>false}]},
    {id:'g3c9semtl',name:'카논 · 셈틀 방 (세라핀)',cols:70,rows:20,theme:'semtl',bright:0.32,ground:16,safe:true,props:[[10,'pillar'],[35,'shelf'],[60,'pillar']],start:{c:5,r:15}}],
  beats:[
    {id:'start',when:{map:'g3c9void'},card:true,scene:[
      ['dawn','새벽','(메아리가 돌아온 뒤에 공허가 열렸다. 거품들이 떠올랐다. 이번에는 터지지 않고, 대답을 기다리듯 숨을 쉬었다.)'],
      ['dawn','새벽','퍼내면 또 떨어지잖아. 여기까지 와서 한 번 더 떨어지게는 못 해.'],
      ['miru','미루','장례 노래야. \'돌려드립니다.\' …여기는 다 보내진 것들이 와 있는 데니까, 거꾸로 부르는 거야. 끝에서부터. 돌아오는 쪽으로.']],hint:'뱃머리 — 박자에 맞춰 '+KT.repay+'로 거꾸로 부르는 노래 네 줄'},
    {id:'song',when:{map:'g3c9void',cond:()=>((chs('g3c9').flags.bk||{}).song||0)>=4},scene:[
      ['miru','미루','다 갚지 못하고 가셨어도. 남은 그늘은 우리가 집니다. 데운 빛은 가지십시오. …타리엘 마을 다린을, 루센의 넬에게 돌려드립니다.'],
      ['dawn','새벽','따뜻해졌어. 소리 자국을 따라 집으로 올라가!']],hint:'이름 거품 앞에서 '+KT.repay+' 길게 — 제 세계의 받는 사람에게 돌려보낸다'},
    {id:'names',when:{map:'g3c9void',cond:()=>(chs('g3c9').flags.hdN||0)>=G39_NM.length},flash:0.6,scene:[
      ['goram','고람','바르크. …내 아버지다. 내가 여섯 살 때 돌아가셨어. 새기지 못한 이름은 입 밖에 내면 사라진다고 해서 여든 해를 말을 안 했더니, 언제부턴가 생각이 안 나더라.'],
      ['goram','고람','(한 바퀴만 돌려서 끝을 벌려 두었다.) 이러면 받는 쪽이 쥐게 돼. \'건넨다\'의 매듭이다. 바르크를, 고르딘의 두라에게 돌려드린다.'],
      ['ina','이나','…아빠야. 나는 아빠 얼굴을 몰라. 이름도 몰랐어. 엄마가 말을 안 해 줬어. 무서워서 말을 못 한 거였구나. 세하르를, 이렌의 엄마에게 돌려드립니다.'],
      ['miru','미루','이건 \'처음\' 사람들이야. 받을 사람이 없어. 데리고 가자. 여기서 놓으면 또 떨어지잖아.']],go:{map:'g3c9semtl',c:5,r:15}},
    {id:'semtl',when:{map:'g3c9semtl',x:[30,50]},scene:[
      ['serafin','세라핀','(따뜻한 빛들이 기억그늘이 가던 길을 거꾸로 올라와, 카논 골목의 창문마다 멈춰 섰다. \'그 밖\'이라고만 적혀 있던 마흔일곱도 왔다. 사람들이 울면서 이름을 따라 불렀다.)'],
      ['serafin','세라핀','(열아홉 해 동안 닫혀 있던 장부원에서 소리가 났다. 딱. 딱. 딱. 지하 열다섯 단 아래, 멈춘 줄 알았던 셈틀이 돌고 있었다.)'],
      ['serafin','세라핀','맨 윗줄에…… \'공허 —\'. 천 년 동안 빚을 세던 기계가, 이제 돌아가는 이름을 세고 있어.']],go:{map:'g3c9void',c:40,r:17}},
    {id:'boss',when:{map:'g3c9void',x:[2,100]},boss:{mob:'g_semtl',c:80,r:17},scene:[
      ['goram','고람','셈틀의 박자가 여기까지 내려왔다! 이름을 또 빚으로 세려는 거야. 거품을 지켜라!']],
      after:[
      ['tesa','테사','셈이 멈췄어요. 구슬이 하나씩 지워지고 있어요. 빚이 아니라…… 돌려드린 이름들이에요.'],
      ['dawn','새벽','(거품이 뜸해지고 공허가 엷어질수록, 뼈배는 더 빠르게 아래로 미끄러졌다.)']],finish:true}],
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
      ['goram','고람','(뼈배가 소리 없이 멈췄다. 고르딘의 깊은 굴하고도 다른 조용함이었다.)'],
      ['tesa','테사','숫자가 저절로 바뀌었어요. \'아흐레.\' 숨을 참는 동안에는 박자가 없으니까, 섬들이 안 쉬고 그냥 미끄러지는 거예요.'],
      ['goram','고람','소금 평원하고 똑같다. 떨어진 것들이 한 꺼풀씩 쌓인 거야. 맨 밑에 하나가 있어. 제일 먼저 떨어진 거.']],fn:()=>{S.g2.meet=9;},hint:'바닥 켜 셋 — '+KT.repay+' 길게로 읽는다'},
    {id:'layers',when:{map:'g3c10floor',cond:()=>(chs('g3c10').flags.hdN||0)>=3},scene:[
      ['goram','고람','건넨다……. 맨 밑에서 그렇게 말하고 있어. 다른 모든 것보다 먼저. 뜨거운 걸 건넸다고 한다. …해다.'],
      ['dawn','새벽','하얀 세계는 해를 빌려준 게 아니라 끝을 벌려 두고 건넸는데, 받은 쪽이 빌린 걸로 적은 거야.'],
      ['goram','고람','\'처음\'은 저것의 이름이 아니야. 장부에서 부르는 말이지. 사람을 앞에 두고 \'일 번\' 하고 부르는 것처럼. 진짜 이름은 이 밑에 있다. 부르는 사람이 없어서…….'],
      ['miru','미루','떨어졌구나. 받는 사람이 없어서. 제일 처음으로. …나쁜 게 아니었네. 배고픈 거였네.']],hint:'바닥의 움푹한 곳 — 요람 자리'},
    {id:'cradle',when:{map:'g3c10floor',at:{c:74,r:17,label:'움푹한 곳 (요람 자리)'}},scene:[
      ['dawn','새벽','(움푹한 자리의 가장자리에 작은 빛이 둘 앉아 있었다. 들어오고 싶은 것처럼 손 쪽으로 기울었다.) 나는 아니야. 너는 \'처음\' 거야.'],
      ['dawn','새벽','얘가 당기는 줄 알았어. 그런데 얘도 끌려온 거야. 이 밑에 뭐가 있어. 그게 얘도 당기고 기둥도 당겨. 나도.'],
      ['tesa','테사','\'처음\' 사람들 이름이 저절로 가라앉아요. …집에 가는 거예요. 받을 사람이 없으면 받을 데로라도 가는 거예요.']],hint:'B08 1단계 — 뱃머리 종을 박자에 맞춰 두 번'},
    {id:'bell',when:{map:'g3c10floor',cond:()=>((chs('g3c10').flags.bk||{}).bell||0)>=2},flash:1,scene:[
      ['dawn','새벽','하얀 쪽으로 가는 거하고 아래로 가는 거하고, 둘인 줄 알았는데 하나야. 지금 하나로 붙었어. 하얀 데하고 여기가 같은 거야. 기둥이 서 있는 데가 몸이고, 여기가…….'],
      ['goram','고람','이름이다.'],
      ['goram','고람','(어둠 속에서 무언가가 이쪽으로 얼굴을 돌렸다. 바닥에 있는 이름이 새벽을 보고 있었다. 같은 결의 빛이었다.)']],finish:true}],
  finish:{coin:26000,items:[['hp4',14],['mp4',14]],sub:'바닥의 이름이 새벽을 보았다. 같은 결의 빛이었다.',info:'고람 시점 · B08 「가장 오래된 고임」 1단계'},
  spots(st){if(M.id!=='g3c10floor'||st.b.layers)return [];return G310_L.map(([n,c,w],i)=>({id:'l'+i,c,sec:1.5,cost:0.3,label:n,col:'#ffe8c0',say:w}));},
  beatKeys(st){if(M.id!=='g3c10floor'||!st.b.cradle)return [];return [{id:'bell',c:84,n:2,label:'종 (에코가 돌려준다)',notes:['종','메아리']}];},
  guide(st){if(M.id!=='g3c10floor')return null;if(!st.b.layers)return g2SpotGuide(st);if(!st.b.cradle)return {c:74,label:'요람 자리'};return g2BeatGuide(st);}});

/* ---------- 11장 · 메아리 (B08 2단계 의식 · 전원 고정) ---------- */
const G311_RING=['미루','새벽','이나','테사','고람'];
function g311Story(){talk('dawn','새벽',['(공허가 두 음절을 여전히 끌어당겼다. 대답하면 주인이 있는 이름이 된다. 하지만 부르는 것 말고도, 말하는 길이 있었다.)'],[
  {label:'"세온, 돌아와."',fn:()=>talk('miru','미루',['(새벽의 손목을 잡으며) 그건 부르는 거야. 부르면 대답이 와.'],null,g311Story)},
  {label:'"옛날에 루센에 하멜이라는 사람이 있었어…"',good:true,fn:()=>{chs('g3c11').flags.story=1;}}]);}
const G311W=5;
g2Chapter({id:'g3c11',num:'3부 「메아리」 · 11장',title:'메아리',short:'3부 11장',prev:'g3c10',g2party:['ina','miru','goram'],
  maps:[
    {id:'g3c11floor',name:'공허의 중심 · 빛의 그릇',cols:90,rows:22,theme:'g_voidfloor',bright:0.36,ground:18,safe:true,props:[[8,'ship'],[45,'bone'],[82,'rock']],start:{c:6,r:17}}],
  beats:[
    {id:'start',when:{map:'g3c11floor'},card:true,scene:[
      ['goram','고람','글자가 아니야. 닳아서 파인 자리다. 같은 소리가 아주 오래, 아주 많이 지나가면서 돌이 파인 거야. 누가 이 이름을 엄청나게 불렀다. 그러다 끊겼어.'],
      ['miru','미루','너 처음 만났을 때 내가 \'왔구나\' 했어. 하멜 할아버지도 그랬고. 받는 사람은 이름을 몰라. 처음 보는 거니까. 그러니까 이름부터 안 불러. 오는 걸 불러. 왔구나, 하고.'],
      ['dawn','새벽','세온은 등대 사람들 옛말로 새벽이래. 앞 글자는 하늘이 희어진다는 뜻이고, 뒤 글자는 할아버지도 모른댔어. 아주 옛날부터 붙어 있던 소리라고.'],
      ['ina','이나','뒤에 거. 세온에서 뒤에 거. 그게 반이야. 아니, 그게 그거야. …온.'],
      ['dawn','새벽','맞아. 이거야. 그런데 한 사람으로는 모자라. 다 같이 불러서 파인 데니까.']],
      fn:()=>{S.g2.meet=7;},hint:'B08 2단계 — 다섯이 차례로 "온" (박자에 '+KT.repay+', 다섯 번) · 틀려도 실패는 없다'},
    {id:'on',when:{map:'g3c11floor',cond:()=>((chs('g3c11').flags.bk||{}).on||0)>=5},flash:1.2,scene:[
      ['ina','이나','(한 박자 늦게 에코가 돌려준 것은 다섯이 아니라 수백 명의 목소리였다. 움푹한 자리가 밝아지며 넓고 오래된 빛이 올라왔다.)'],
      ['dawn','새벽','하얀 실이 안 떨어. 기둥이 안 흔들려. 대답했어. 이름을 부르니까 대답했어.'],
      ['tesa','테사','\'처음 — 온. 받은 사람들이 그렇게 불렀음. 다시 불림.\' …그런데 왜 안 멈추지? 공허가 아직도 들이쉬고 있어요.']],fn:()=>g311Story()},
    {id:'story',when:{map:'g3c11floor',cond:()=>!!chs('g3c11').flags.story},scene:[
      ['dawn','새벽','옛날에 루센에 하멜이라는 할아버지가 있었어. 동굴에서 빛나는 아기를 주웠어. 왔구나, 그랬어. 그 아기는 등대에서 컸어. 계단을 세면서. 좋은 사람이었어. 무서웠는데도 갔어.'],
      ['dawn','새벽','그 기억은 다 나한테 있어. 안 버릴 거야. 그런데 이름은 달라. 내가 도로 가져오면 그건 맡긴 게 돼. 맡긴 건 빚이래. 나는 새벽이야. 미루가 매일 불러 줬으니까.'],
      ['dawn','새벽','다 갚지 못하고 가셨어도. 남은 그늘은 우리가 집니다. 데운 빛은 가지십시오. …세온을, 온에게 돌려드립니다.']],hint:'받지 않는다 — '+KT.repay+'을 누르지 않고 기다린다 ('+G311W+'초)'},
    {id:'wait',when:{map:'g3c11floor',cond:()=>(chs('g3c11').flags.waitT||0)>=G311W},flash:1.4,scene:[
      ['tesa','테사','(두 음절이 떠오르자, 공허가 숨을 내쉬었다.) \'섬들이 닿는 날\' 칸이 비었어요. 지워진 게 아니라, 뭐라고 적어야 할지 모르는 것처럼요.'],
      ['ina','이나','에코, 너는…… 여기 있고 싶은 거지? …테사, 적어 줘. 이나가 공허에게 건넨다. 에코를, 이름을. 여기 떨어지는 건 먹히는 게 아니야. 잠깐 있다가 돌아가는 거야.'],
      ['goram','고람','(종을 묶었던 매듭 스물두 개를 하나씩 풀어, 종을 에코 곁에 내려놓았다.) 건넨다. 이제 우리 말에도 있다.'],
      ['ina','이나','엄마 이름, 네가 갖고 있지. 지금 달라고 안 할게. 엄마가 깨어나면 내가 부르러 올게. 이건 맡기는 거야. 그럼 내가 꼭 다시 와야 하잖아. …에코, 나 갈게. 에코!'],
      ['echo','에코','…또 와.']],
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
      ['goram','고람','숨을 참지 않고 쉰다. 가운데가 이제는 돌려주는 데가 됐어. 들이쉰 만큼 내쉬니까 더 안 끌려가는 거야. 서로 부르면 들릴 만한 데에서 멈춘 거다.'],
      ['tesa','테사','\'닿음. 부딪히지 않음.\' …장부는 그 차이를 몰랐어요. 이제 알아요.']],hint:'루센으로 (오른쪽)'},
    {id:'home',when:{map:'g3c12sea',x:[86,96]},go:{map:'g3c12tower',c:6,r:17},scene:[
      ['lena','레나','(에이라의 얼음 밑에서 이름들이 올라왔다. 레나는 공책을 내려놓고 하나씩 불렀다. 브란의 이름은 올라오지 않았다. 다 건네고 간 사람이니까.)'],
      ['kkotdam','꽃담','(이레 뒤, 문간의 지팡이 옆에서) 꽃담이라는 이름, 안 돌려드릴래요. 도로 갖다 드리면 맡았던 게 되니까요. 그냥 받았어요. …\'이 등은 레나에게 건넨다. 보증은 푼다.\''],
      ['lena','레나','잘됐다. 정말 잘됐다. …가서 누가 뭘 건네거든 잘 받아 줘. 브란이 여기서 하던 일이 그거였어.'],
      ['dura','두라','(루센의 물가에서) 갔다 오면 지어 준다고 했잖아요. 무슨 색이에요?'],
      ['goram','고람','뜨거운 건 혼자서도 뜨겁다. 이건 누가 받아야 돼. 준 놈하고 받은 놈이 있어야 나는 색이야. 땅 위에는 그걸 부르는 말이 있더라. 우리도 그 말을 쓰자. 따뜻하다.']]},
    {id:'nel',when:{map:'g3c12tower',talk:'nel'},scene:[
      ['nel','넬','녹스 서기 열둘이 미안하다는 말하고 고맙다는 말을 하러 왔대. 어느 걸 먼저 해야 하는지 못 정했다길래, 둘 다 놓고 가시라고 했어. 여기서는 순서 안 센다고.'],
      ['ina','이나','에코는 거기 있어. 내가 건넸어. 그러니까 자리 비운 거 아니라고 적어 줘. (소매가 짧아져 있었다. 오백 해 만에 키가 큰 것이다.)'],
      ['nel','넬','\'에코 — 가운데에 있음. 대답함.\' …새벽, 꼭대기 방 열쇠야. 문은 열어 두는 거다. 그 방은 원래 그랬어.']],hint:'등대 꼭대기'},
    {id:'call',when:{map:'g3c12tower',at:{c:40,r:17,label:'첫 등대 꼭대기'}},fn:()=>talk('dawn','새벽',['(꼭대기에서 바다를 본다.)'],[
      {label:'"세온."',good:true,fn:()=>{chs('g3c12').flags.call=1;}}])},
    {id:'answer',when:{map:'g3c12tower',cond:()=>!!chs('g3c12').flags.call},flash:1.4,scene:[
      ['dawn','새벽','…세온.'],
      ['','바다','바다: 새벽.'],
      ['dawn','새벽','(미루의 목소리 같았다. 이나 같기도 했다. 바닷가에 서서 해를 부르던 수백 명 같기도 했다.) 응, 여기 있어.'],
      ['miru','미루','(계단을 세며 올라와 옆에 앉았다.) 새벽. …그냥 불렀어. 지금 해가 오고 있어.'],
      ['dawn','새벽','(새벽이 고개를 끄덕였다. 해가 오고 있었다. — 「건넨 해」 끝.)']],
      fn:()=>{S.g2.clear=true;addItem('g2_myth_hand',1);g2Banner('신화 「건넨 손」');},finish:true}],
  finish:{coin:50000,items:[['hp4',20],['mp4',20]],sub:'「건넨 해」 끝 — 지금 해가 오고 있어.',info:'2탄 클리어 · 신화 「건넨 손」 · 이후 Lv 250까지 사냥터 · 각성'},
  guide(st){if(M.id==='g3c12sea')return {c:90,label:'루센'};if(M.id==='g3c12tower'){if(!st.b.nel)return {c:16,label:'넬'};if(!st.b.call)return {c:40,label:'등대 꼭대기'};}return null;}});
