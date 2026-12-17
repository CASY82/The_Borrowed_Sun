/* =====================================================================
   1부 8장 「잉크골」 — 카논의 바닥 · 레나 · 잉크 수로 · 대서고 · 대서기 회의실
   ===================================================================== */
function newC8(){return {started:false,stage:'',lena:false,night:false,canalSeen:false,archSeen:false,owen:false,door:false,minutes:false,ledger:false,done:false,sus:0,caughtT:0};}
const _reset4=reset;reset=function(){_reset4();S.c8=newC8();};

/* ---------- 아이템 ---------- */
Object.assign(ITEMS,{
  inkpg:{name:'잉크 얼룩 종이',type:'etc',icon:'pouch',color:['#e8e4f0','#8a8ab0','#2a2a4a'],sell:26,desc:'서고에서 씻겨 내려온 종이 조각. 글자가 반쯤 지워졌다'},
  inkvial:{name:'먹빛 회복약',type:'use',icon:'potion',color:['#c8c8f0','#5a5aa8','#1a1a4a'],heal:{hp:600},price:320,desc:'필경사들이 밤샘할 때 마신다. HP를 600 회복한다'},
  bluevial:{name:'쪽빛 등잔기름',type:'use',icon:'potion',color:['#d8e8ff','#6a8ad8','#2a3a7a'],heal:{L:60},price:240,desc:'광을 60 채운다. 빚부터 갚는다'},
  hook6:{name:'필경사의 갈고리',type:'equip',slot:'weapon',who:'seon',icon:'hook',stats:{atk:76,dex:6,int:4},price:12000,reqLv:21,desc:'펜촉처럼 가늘게 벼린 끝'},
  chain5:{name:'추심청 사슬',type:'equip',slot:'weapon',who:'bran',icon:'chain',stats:{atk:80,str:6},price:12000,reqLv:21,desc:'등대급 추심관에게 내려오는 사슬'},
  coat5:{name:'잉크 외투',type:'equip',slot:'coat',who:'any',icon:'coat',color:['#5a5a8a','#3a3a62','#1a1a34'],stats:{def:38,hp:220,dex:3},price:9800,reqLv:20,desc:'어두운 데서는 거의 보이지 않는다'},
  hat5:{name:'서기 모자',type:'equip',slot:'hat',who:'any',icon:'hat',color:['#3a4a6a','#2a344c','#161c2a'],stats:{def:18,hp:120,int:3},price:6400,reqLv:20,desc:'쪽마루 서기들이 쓰는 모자'},
  ring5:{name:'반쯤 긁힌 반지',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#c8c8d8','#8a8aa0','#4a4a5a'],stats:{dex:5,int:5,luk:5,hp:60},price:7200,reqLv:21,desc:'안쪽에 긁힌 자국이 절반만 나 있다'}
});
const SHOP_INK=['hp2','mp2','inkvial','bluevial','hat5','coat5','ring5','hook6','chain5'];

/* ---------- 몬스터 ---------- */
Object.assign(MV,{ink:{b:['#2a2e4e','#1a1c34','#0c0c1a'],rim:'#7a7ad8',glow:'#c8c8ff',leg:'#08080e'}});
Object.assign(MOBS,{
  inkn:{name:'먹물 녹틸',lv:20,hp:1500,atk:82,xp:390,coin:[130,200],vk:'ink',s:1.35,spd:44,drops:[['inkpg',0.6],['inkvial',0.06],['coat5',0.012],['hook6',0.008],['chain5',0.008]]},
  pbat:{name:'종이 박쥐',lv:21,hp:1100,atk:86,xp:410,coin:[130,210],vk:'pbat',s:1,bw:22,bh:14,spd:95,fly:true,drops:[['inkpg',0.5],['bluevial',0.06],['hat5',0.012],['ring5',0.008]]}
});
const _batFrame0=batFrame;
function pbatFrame(kind,fi){const c=_batFrame0(kind,fi);const x=c.getContext('2d');const d=x.getImageData(0,0,c.width,c.height);const a=d.data;
  for(let i=0;i<a.length;i+=4){if(a[i+3]===0)continue;const l=(a[i]+a[i+1]+a[i+2])/3;if(l<60&&!(a[i]>200)){a[i]=Math.min(255,190+l);a[i+1]=Math.min(255,188+l);a[i+2]=Math.min(255,200+l);}}
  x.putImageData(d,0,0);for(let i=0;i<5;i++){x.fillStyle='#3a3a6a';x.fillRect(6+i*5,10+(i%2),3,1);}return c;}
const _blobFrame4=blobFrame;blobFrame=function(vk,kind,fi,s){if(vk==='pbat')return pbatFrame(kind,fi);return _blobFrame4(vk,kind,fi,s);};

/* ---------- 사람들 ---------- */
Object.assign(LOOK,{
  lena:{kind:'lena',hs:'nel',skin:['#f2d2b8','#d0a488','#966a52'],hair:['#2a2630','#1a1820','#0c0a10'],eye:'#1e1820',coat:['#4a4e6a','#34384e','#1e2030'],scarf:['#6a6e8a','#4a4e6a','#2a2c3e'],
    pants:['#3a3a4a','#2a2a36','#16161e'],boot:['#2a2a30','#1a1a20','#0e0e12'],ink:true},
  scribe:{kind:'scribe',hs:'bob',skin:['#ecd0b8','#c8a088','#8e6a54'],hair:['#5a4a3a','#3e3226','#221a12'],eye:'#2a2018',coat:['#5a6a8a','#44506a','#2a3246'],scarf:['#7a8aa8','#5a6a88','#3a4660'],
    pants:['#3e4250','#2c2e3a','#181a22'],boot:['#2a2a30','#1a1a20','#0e0e12'],ink:true},
  oldscr:{kind:'oldscr',hs:'bart',skin:['#e8c8b0','#c49c84','#8a6650'],hair:['#d8d8d8','#a8a8a8','#6a6a6a'],eye:'#2a2018',coat:['#3a4a6a','#2a344c','#161c2a'],scarf:['#5a6a8a','#3e4a64','#222a3a'],
    pants:['#34343e','#24242c','#141418'],boot:['#2a2a30','#1a1a20','#0e0e12'],ink:true},
  warden:Object.assign({},LOOK.bran,{coat:['#3a4a7a','#2a3660','#18203e'],hair:['#3a3030','#2a2222','#181212'],scarf:['#2a3460','#1e2648','#121630']})
});
Object.assign(NPCNAME,{lena:'레나',scribe:'필경사',oldscr:'늙은 서기',warden:'추심관'});

/* ---------- 퀘스트 ---------- */
Object.assign(QUESTS,{
  q15:{name:'바랜 사본',npc:'scribe',need:{type:'item',item:'inkpg',n:15},reward:{xp:5200,coin:2400,items:[['hat5',1],['inkvial',6]]},
    start:'(눈을 들지 않는다.) …수로에서 씻겨 내려간 종이 쪼가리요. 베낄 원본이 모자라서 배급이 깎여요. 열다섯 장. 묻지 않으면 적히지 않아요.',prog:'열다섯 장이요.',done:'(눈을 들지 않은 채 모자를 내민다.) 쪽마루 서기 모자예요. 주운 거예요. 적히지 않은 일이에요.'},
  q16:{name:'수로 청소',npc:'oldscr',need:{type:'harvest',n:30},reward:{xp:6000,coin:3000,items:[['ring5',1],['bluevial',6]]},
    start:'밤마다 수로에 먹물 녹틸이 들끓어. 붓 씻는 물이 막히면 위에서 우리를 찾지. 서른 마리.',prog:'아직 물이 막혀.',done:'물이 내려가는군. …나는 아무도 못 봤다. 이건 누가 떨어뜨린 반지다.'}
});

/* ---------- 맵 ---------- */
(function(){let m;
  const rp=MAPS.rail.portals.find(p=>p.to==='rail'&&p.c===146);rp.to='inkgol';rp.label='잉크골 (8장)';rp.hidden=()=>!(S.c7&&S.c7.done);
  /* 잉크골 */
  m=mkMap('inkgol','잉크골',110,24,'inkgol');m.bright=0.3;m.safe=true;solid(m,0,0,109,1);solid(m,0,0,0,23);solid(m,109,0,109,23);solid(m,1,21,108,23);
  plat(m,14,34,15);plat(m,70,96,15);climb(m,16,15,20,'H');climb(m,92,15,20,'H');plat(m,40,64,10);climb(m,42,10,14);climb(m,62,10,14);plat(m,30,40,13);plat(m,64,72,13);
  m.portals=[{c:3,r:20,to:'rail',label:'열석길'},{c:80,r:20,to:'canal',label:'하수 덮개',hidden:()=>!S.c8.night}];
  m.npcs=[{id:'oldscr',c:6,r:20},{id:'scribe',c:28,r:20},{id:'scribe',c:36,r:20,sc:0.95},{id:'lena',c:66,r:20,show:()=>S.c8.started&&!S.c8.night},{id:'scribe',c:86,r:20}];
  m.grate={c:48,r:21};m.desks=[24,32,38,62,84,90];m.posters=[10,20,44,56,74,100];
  m.guards=[{c1:40,c2:58,r:20},{c1:72,c2:100,r:14}];MAPS.inkgol=m;
  /* 잉크 수로 */
  m=mkMap('canal','잉크 수로',130,22,'canal');m.bright=0.05;solid(m,0,0,129,1);solid(m,0,0,0,21);solid(m,129,0,129,21);solid(m,1,19,128,21);
  for(const [a,b] of [[20,30],[46,58],[76,86],[100,112]])solid(m,a,16,b,18);[[10,22,12],[34,48,13],[60,74,12],[90,104,13]].forEach(([a,b,r])=>plat(m,a,b,r));
  climb(m,12,12,17);climb(m,40,13,17);climb(m,66,12,17,'H');climb(m,94,13,17);
  m.ink=17;m.years=[[118,980],[96,979],[72,978],[48,977],[24,976],[6,975]];
  m.portals=[{c:126,r:18,to:'inkgol',label:'하수 덮개'},{c:4,r:18,to:'archive',label:'975 · 쇠사다리'}];m.start={c:124,r:18};
  m.spawns=[[110,18,'inkn'],[100,15,'pbat'],[88,18,'inkn'],[70,11,'pbat'],[64,18,'inkn'],[52,15,'inkn'],[40,11,'pbat'],[30,18,'inkn'],[16,11,'pbat'],[14,18,'inkn'],[84,11,'inkn'],[104,11,'pbat']].map(([c,r,mob])=>({c,r,mob}));
  MAPS.canal=m;
  /* 대서고 */
  m=mkMap('archive','대서고',96,22,'archive');m.bright=0.12;m.safe=true;solid(m,0,0,95,1);solid(m,0,0,0,21);solid(m,95,0,95,21);solid(m,1,19,94,21);
  plat(m,20,46,13);plat(m,56,84,13);climb(m,22,13,18,'H');climb(m,82,13,18,'H');
  m.shelves=[10,16,26,32,38,52,58,64,70,76,88];m.shelf721={c:34,r:18};m.door={c:4,r:18};
  m.portals=[{c:92,r:18,to:'canal',label:'수로'},{c:4,r:18,to:'council',label:'대서기 회의실',hidden:()=>!S.c8.door}];m.start={c:91,r:18};
  m.guards=[{c1:50,c2:80,r:18},{c1:24,c2:46,r:12},{c1:12,c2:30,r:18}];MAPS.archive=m;
  /* 대서기 회의실 */
  m=mkMap('council','대서기 회의실',26,14,'council');m.bright=0.1;m.safe=true;solid(m,0,0,25,1);solid(m,0,0,0,13);solid(m,25,0,25,13);solid(m,1,11,24,13);
  m.portals=[{c:23,r:10,to:'archive',label:'서고'}];m.start={c:21,r:10};m.cshelf={c:5,r:10};m.cledger={c:13,r:10};MAPS.council=m;
})();
/* 동행에 레나 */
const _followers0=followers;followers=function(){const l=_followers0();const c8=S.c8;
  if(c8&&c8.night&&!c8.done&&['canal','archive','council','inkgol'].includes(M.id))l.push({id:'lena',lag:22,sc:1});
  if(c8&&c8.night&&!c8.done&&['canal','archive','council'].includes(M.id)&&!l.some(f=>f.id==='goram'))l.push({id:'goram',lag:34,sc:1.25,stone:true});return l;};

/* ---------- 경비 (보지 않는 척하는 눈) ---------- */
let guards=[];
function initGuards(){guards=(M.guards||[]).map(g0=>({x:(g0.c1+g0.c2)/2*TS,y:(g0.r+1)*TS,c1:g0.c1*TS,c2:g0.c2*TS,f:1,wait:0}));}
const _loadMap3=loadMap;loadMap=function(id,from){_loadMap3(id,from);initGuards();if(S.c8)S.c8.sus=0;};
function seen(gd){const px=P.x+P.w/2,py=P.y+P.h;const dx=(px-gd.x)*gd.f;return dx>0&&dx<92&&Math.abs(py-gd.y)<26;}
function updateGuards(dt){const c8=S.c8;if(!guards.length)return;if(M.id==='inkgol'&&!c8.started)return;
  let any=false;for(const gd of guards){if(gd.wait>0){gd.wait-=dt;if(gd.wait<=0)gd.f*=-1;}else{gd.x+=gd.f*28*dt;if(gd.x>gd.c2||gd.x<gd.c1){gd.x=clamp(gd.x,gd.c1,gd.c2);gd.wait=1.6;}}
    if(seen(gd)){any=true;const moving=Math.abs(P.vx)>20||!P.onGround||P.atkT>0;c8.sus=Math.min(100,c8.sus+(moving?55:14)*dt);}}
  if(!any)c8.sus=Math.max(0,c8.sus-18*dt);
  if(c8.sus>=100&&c8.caughtT<=0){c8.caughtT=1;c8.sus=0;S.flash=0.4;toast(M.id==='inkgol'?'추심관이 공고의 얼굴을 알아봤다! 골목으로 몸을 숨겼다':'서고 야경꾼의 등잔이 이쪽을 비췄다! 서가 뒤로 물러났다',3);
    const st=M.start||visPortals()[0];P.x=st.c*TS+3;P.y=(st.r+1)*TS-P.h;P.vx=P.vy=0;}
  if(c8.caughtT>0)c8.caughtT-=dt;}
function drawGuards(cam){for(const gd of guards){const X=gd.x-cam.x,Y=gd.y-cam.y;const gr=g.createLinearGradient(X,0,X+gd.f*92,0);gr.addColorStop(0,'rgba(255,220,140,0.35)');gr.addColorStop(1,'rgba(255,220,140,0)');
  g.fillStyle=gr;g.beginPath();g.moveTo(X+gd.f*6,Y-16);g.lineTo(X+gd.f*92,Y-34);g.lineTo(X+gd.f*92,Y+2);g.lineTo(X+gd.f*6,Y-6);g.closePath();g.fill();
  const F2=frames('warden');draw(g,F2['idle'+(Math.floor(S.time*2)%4)],Math.round(X-CGX),Math.round(Y-CGY+1),gd.f<0);g.fillStyle='#ffe08a';g.fillRect(Math.round(X+gd.f*9-1),Math.round(Y-16),3,3);}}
function guardLights(cam){for(const gd of guards)light(gd.x+gd.f*30-cam.x,gd.y-14-cam.y,70,'rgba(255,210,140,A)');}

/* ---------- 장면 ---------- */
function startCh8(){const c8=S.c8;c8.started=true;c8.stage='inkgol';S.state='chcard';S.c4.cardT=0;S.c4.card={t1:'1부 「만기」 · 8장',t2:'잉크골'};
  S.c4.afterCard=()=>scene([['','',['열석길을 올라 카논 맨 아래층에 닿았다. 카논은 일곱 층이 쌓인 장부원 도시다. 가장 높은 금테에는 밤낮없이 등이 켜져 있고, 바닥의 잉크골에는 해가 한 줄기도 닿지 않는다. 필경사들이 장부를 베끼는 곳이다.','브란은 열 살 때 장부원 2급 서기였던 아버지 오웬이 빛 횡령죄로 환광형을 받은 뒤, 어머니와 이곳으로 내려왔다. 몸빛을 남김없이 거둬 가는 형벌이다. 그 뒤로 스물두 해 동안 잉크골에 오지 않았다.','이제 브란에게는 출두 명령이, 세온에게는 등잔표 천 장의 현상금이 붙어 있다.']],
    ['bran','브란','(잉크골의 냄새가 터널 안까지 밀려온다. 남색 잉크, 젖은 종이, 오래된 등잔 기름. 브란은 스물두 해 동안 잊었다고 생각했던 냄새를 단번에 알아본다.)'],
    ['oldscr','늙은 서기','(고람의 열석 꾸러미를 받아 들고 고개를 숙인다. 뒤에 선 일행은 일부러 쳐다보지 않는다. 잉크골에서는 묻지 않은 일은 기록하지 않는다. 기록이 없으면 아무 일도 없었던 셈이다.)'],
    ['goram','고람','아직도 손이 뜨겁군, 등롱급. 여기선 더 뜨거워지겠어.'],
    ['bran','브란',['(광장 벽마다 세온의 수배 공고가 붙어 있다. 현상금은 등잔표 천 장. 브란은 공고 앞을 지나며 달아오른 손을 외투 주머니 깊숙이 넣었다.)','쪽마루로 가는 계단은 다섯 군데야. 모두 추심관이 지킨다. 내 등급이면 통과할 수 있지만 지금은 출두 명령이 내려왔어.']],
    ['miru','미루','(세온의 소매를 잡고 앞서 걷는다. 동생이 형을 이끄는 모습으로 보이게.) 그럼 계단은 못 쓰겠네요.'],
    ['bran','브란','다른 길이 있지. 위층 사람들이 버린 잉크가 흐르는 수로야. 해가 질 때까지 기다려야 해.']],()=>hint('ink','등잔을 든 추심관의 불빛 안에서 움직이면 의심받는다 · 불빛이 닿을 땐 멈춰 서자 · 광장 너머로'));}
function lenaScene(){const c8=S.c8;c8.lena=true;P.cur='bran';
  scene([['','',['광장 가장자리, 필경사들이 피하는 어두운 책상. 작은 등잔 하나에 기대어 종이 더미를 정리하던 여자가 고개도 들지 않고 말한다.']],
    ['lena','???','네가 오웬의 아들이구나.'],
    ['bran','브란','오웬이라는 이름, 어디서 들었지?'],
    ['lena','???','기록에서. 차광력 975년 봄. 추심청 집행 기록 321호. 2급 서기 오웬, 등대급. 빛 횡령으로 환광형. 아내와 열 살 아들이 남았어. 아들은 브란. …내가 그 기록을 세 번 베꼈거든.'],
    ['lena','???',['(여자가 왼손을 꺼낸다. 손바닥을 가로지른 흉터에서 장부문이 끊겨 있다. 절반만 긁어 냈고 나머지 절반은 아직 희미하게 빛난다. 희년회의 방식이다.)','전에는 희년회였지. 돌아와야 할 곳이 있어서 끝까지 긁지 못했어. …공고보단 눈이 작네.']],
    ['seon','세온','세온이에요.'],['lena','레나','알아. 난 레나야.'],
    ['bran','브란','…세라핀의 동생이군. (세온을 돌아본다.) 추심청 수배 명단, 세라핀 이름 바로 아래에 있던 이름이야. 티엘에서 살아남은 두 자매.'],
    ['lena','레나',['언니는 내게 대원장의 오래된 사본을 읽게 했어. 지금 쓰는 정본에서 빠진 조항이 있더라.','내가 언니한테 읽어 줬어. 만기가 오고 원래 빌린 빛을 다 갚지 못하면, 잠들어 있던 담보를 깨워 부족한 몫을 거둔다는 내용이야. 언니는 그 말을 듣고 \'담보를 없애면 되겠네\'라고 했지.','…그날 밤 내 손을 긁다가 멈췄어.']],
    ['miru','미루','(손등을 내민다. 레나의 오른손이 닿자 미루의 빛이 잠깐 흔들린다.) 필경사 배급보다도 적어요. 다른 사람한테 빛을 나눠 준 손이에요, 아저씨. 저랑 비슷해요.'],
    ['lena','레나',['이건 780년부터 지금까지 환광형을 받은 사람들 명단이야. 누가 얼마나 빛을 빼앗겼고 그 빛이 어느 계정으로 갔는지 적고 있어. 대부분은 추심청으로 갔어. 이상한 곳으로 넘어간 것도 있어. 네 아버지처럼.','여기서는 말 못 해. 이곳 사람들은 못 본 척하면서도 다 보고 있거든. 해가 지면 수로 물이 낮아져. 그때 들어가자. 내가 길도 알고, 원본이 꽂힌 자리도 알아.','언니가 틀렸다고 말하려면, 언니가 어디까지 옳았는지 알아야 해. 언니가 세온을 없애려 하기 전에 이 아이가 뭔지도 알아야 하고.']]],
    ()=>{c8.stage='wait';toast('해가 지면 레나에게 다시 말을 걸자 · 그 전에 필경사들의 일을 도와도 된다',3.4);save();});}
function nightFall(){const c8=S.c8;c8.night=true;c8.stage='night';M.bright=0.12;lvKey=-1;
  scene([['bran','브란','(해가 지자 잉크골의 냄새가 달라진다. 젖은 종이와 아교 냄새가 사라지고, 그 밑에 숨어 있던 녹슨 쇠와 고인 물 냄새가 올라온다. 브란은 어린 시절 매일 맡던 그 냄새까지 기억하고 있었다.)'],
    ['lena','레나','(옆 골목의 하수 덮개를 들어 올린다. 소리 없이 열린다.) 경첩에 기름은 내가 발랐어. 지난 이 년 동안 한 달에 한 번씩.']],()=>{toast('골목의 하수 덮개가 열렸다',2.6);save();});}
function canalScene(){S.c8.canalSeen=true;
  scene([['lena','레나','물이 빛을 빨아들여. 사본에 쓰는 먹에는 장부원의 빛이 조금씩 섞여 있어. 글자가 오래 남도록. 필경사들이 붓을 씻으며 흘려보낸 빛이 수십 년간 여기에 쌓인 거지.'],
    ['seon','세온','(세온이 손을 담근다. 손가락을 감싸던 검은 물이 원을 그리며 뒤로 밀려난다. 그 안쪽은 돌바닥이 보일 만큼 맑다.)'],
    ['bran','브란','…이제 손 빼.'],
    ['lena','레나','서고가 해마다 남쪽으로 한 칸씩 커졌거든. 북쪽으로 갈수록 오래된 기록이 나와. 975년 표시까지 가자.']],()=>hint('canal','먹물은 빛과 발을 붙잡는다 · 세온은 먹이 물러나서 덜 느려진다 · 왼쪽(북쪽)으로, 975까지'));}
function archiveScene(){S.c8.archSeen=true;
  scene([['bran','브란','(대서고 정문에 새겨진 문구가 떠오른다. \'적힌 것은 사라지지 않는다.\' 추심관이 된 첫해, 브란은 그 문장을 믿었다. 아버지의 기록도 남아 있으니 언젠가 진실을 찾을 수 있다고.)'],
    ['miru','미루','책등 만지면 안 돼요. 몸빛이 묻으면 누가 왔는지 알아낼 수 있어요.'],
    ['lena','레나','서가 721번. 맨 아래 칸이야. 야경꾼 등잔 조심하고.']],()=>hint('arch','칠백이십일 번 서가 앞에서 ↑ · 야경꾼의 불빛 안에서는 멈추자'));}
function owenScene(){const c8=S.c8;c8.owen=true;P.cur='bran';
  scene([['lena','레나','네 손으로 찾아봐. 내가 가리키면 믿지 않을 거잖아.'],
    ['bran','브란',['(지난 열두 해 동안 수천 권을 넘긴 손이 익숙한 속도로 기록을 찾는다. 집행 280호, 290호, 300호, 310호. 손끝은 떨리지 않는다.)','"321호. 2급 서기 오웬. 등대급. 쪽마루 칠번가. 죄목 빛 횡령. 장부원이 맡긴 빛 2,400등잔분을 빼돌림. 집행 환광형. 몸빛 전량 거둠. 이후 그늘."','"거둔 빛이 넘어간 곳. …보전."']],
    ['lena','레나',['추심청 계정이 아니야. 네 아버지 빛은 보전 계정에 들어갔어. 대원장의 숫자가 안 맞을 때 모자라는 칸을 메우는 계정이야. 장부상 갚았다고 적으려고 누군가에게서 빛을 가져오는 거지.','횡령했다는 2,400등잔분은 지난 이 년 동안 찾아봤어. 위탁 장부에도, 쪽마루 빛 장부에도 빠져나간 기록이 없어. 처음부터 훔친 빛 같은 건 없었어.','아버지는 빛을 훔치지 않았어. 장부원에 빛이 모자랐고, 아버지를 빛으로 만든 거야.']],
    ['bran','브란','(보전이라는 글자 위에 손바닥을 얹는다. 장부원이 준 등롱급의 빛이 종이를 비추고, 그 아래 오웬의 이름을 희미하게 밝힌다.)'],
    ['lena','레나','보전 계정의 실제 장부는 여기 없어. 대서기 회의실에 봉인돼 있어. 서고 맨 북쪽 끝이야. 난 문 앞까지만 가 봤어. …수로에서 물이 너한테서 물러났지.']],()=>{c8.stage='door';hint('door','서고 맨 왼쪽(북쪽) 끝의 검은 판 앞에서 ↑');save();});}
function doorScene(){const c8=S.c8;P.cur='seon';
  scene([['lena','레나','대서기의 손을 대면 열려. 다른 사람의 장부문을 대면 인장이 신원과 빚을 읽고 침입자로 적지. 내 손에도 반쪽은 남아 있어서 시도할 수 없었어.'],
    ['bran','브란','(브란이 자기 손을 본다. 이미 명령을 어겼다. 침입 기록 한 줄이 더해져도 달라질 건 없다. 그가 손을 든다.)'],
    ['seon','세온','(그러나 세온이 먼저 앞으로 걸어갔다. 아무도 말릴 틈이 없었다. 숫자가 뜨지 않는 손바닥이 금빛 인장에 닿는다.)'],
    ['seon','세온','(인장이 두 번 깜박인다. 신원과 빚을 찾는 듯 빛이 손가락 둘레를 훑다가, 읽을 기록이 없자 그냥 꺼진다. 침입자로 적을 사람도 찾지 못한 것이다. 검은 문이 열린다.)'],
    ['lena','레나','장부에 없는 손은 사람으로도 세지 않아. 그래서 막지 못한 거야.']],()=>{c8.door=true;S.flash=0.4;save();});}
function minutesScene(){const c8=S.c8;c8.minutes=true;P.cur='bran';
  scene([['seon','세온','(의자 열두 개가 원형 탁자를 둘러싼 작은 돌방. 의자에 몇 달 묵은 먼지가 얇게 앉아 있다. 완전히 버려진 방은 아니다. 누군가 드나들고 있다.)'],
    ['lena','레나','780년. 대서기 회의 첫 회의록.'],
    ['bran','브란',['"대원장에 적힌 반환량과 실제로 모은 빛이 맞지 않으며, 만기가 오면 부족분이 생김을 확인한다."','"이 사실은 회의 밖으로 알리지 않는다. 부족분은 보전 계정에 숫자를 채워 장부상 숨기고, 채울 빛은 다음 회의에서 찾는다."']],
    ['miru','미루','반환량? 우리 집에선 그런 말 안 써요.'],['lena','레나','윗사람들은 반환이라고 적어. 아래에선 돌려드림이라고 부르지.'],
    ['bran','브란',['(브란이 다음 회의록을 넘긴다.) "보전 재원은 환광형으로 거두는 몸빛으로 한다. 대상은 연고가 적은 하층 사람과 장부원 내부 인원부터 고른다."','"죄목은 기록을 맞추기 위해 모두 빛 횡령으로 통일한다."','(782년의 결정이다. 오웬이 태어나기 훨씬 전이었다. 아버지의 죄목은 아버지가 태어나기도 전에 만들어져 있었다.)']],
    ['goram','고람','브란.'],['bran','브란','괜찮아.'],
    ['lena','레나','(검은 천으로 싼 마지막 책. 번호가 없고, 끈 매듭에 대서기의 밀랍 인장이 찍혀 있다. 열두 해 동안 추심 명령서마다 보던 무늬다.) 보전 계정 자체야. 봉인을 깨면 누군가 들어왔다는 기록이 남을 거야.']],()=>{hint('ledger','탁자 위의 검은 장부 앞에서 ↑');});}
function ledgerScene(){const c8=S.c8;c8.ledger=true;P.cur='bran';
  scene([['bran','브란','(브란이 망설임 없이 밀랍을 꺾는다.)'],
    ['lena','레나','만기가 되면 대원장은 빌린 해를 녹스에 갚아야 해. 그런데 모아 둔 빛이 모자라면? 그 모자란 만큼을 여기에 해마다 적어 온 거야.'],
    ['bran','브란',['(해마다 한 장씩, 숫자뿐이다. 왼쪽은 녹스에 갚아야 할 빛, 오른쪽은 실제로 모아 둔 빛, 그 사이에 커져 가는 차액. 차액은 \'실부족분\'과 \'가공분\' 두 칸으로 나뉘어 있다.)','가공분. 실제로 빌려 준 적 없는 빛이 장부에 잘못 적혔을 때 붙이는 이름이야. 지워야 하는 숫자지. 그런데 여기서는 이백이십 년 내내 지워지지 않고 쌓이고 있어.']],
    ['bran','브란',['(올해의 장. 천 번째 셈날까지 여든넷 날. 아침에 적은 먹이 아직 마르지 않았다. 마지막 줄 옆에 대서기 인장이 찍혀 있다.)','"만기 부족분 중 가공분, 백에 예순둘."']],
    ['lena','레나','모자란 빛 가운데 정말로 빌리고 못 갚은 빛은 백에 서른여덟뿐이야. 나머지 예순둘은 대서기들이 장부에 지어낸 빚이고. 그 가짜 빚까지 메우려고 사람의 몸빛을 거뒀어. 오웬도 그중 한 사람이야.'],
    ['bran','브란',['(브란이 셈을 다시 한다. 한 번, 또 한 번.)','세계를 무너뜨릴 빚의 절반 이상을 이 방에서 만들어 냈어. 그 빚을 메우려고 사람을 그늘로 보냈고. 내 아버지를. …그리고 나는 추심관으로 그 명령들을 집행했다. 서명과 죄목만 있으면 충분하다고 여기면서.']],
    ['seon','세온','아저씨는 모르고 집행한 거잖아요.'],
    ['bran','브란',['몰랐지. 하지만 내가 받은 명령이 어디서 시작됐는지 물을 수는 있었어.','(가슴의 등롱 휘장을 만진다. 떼어 내려 했지만 손가락이 움직이지 않는다. 마르지 않은 잉크로 쓴 숫자만 바라본다. 예순둘.)']]],()=>later(0.8,finishCh8));}
function finishCh8(){const c8=S.c8;c8.done=true;c8.stage='done';gainXP(9000);S.coins+=3500;addItem('inkvial',8);for(const id in C)C[id].spFree+=1;
  logMsg('8장 완료 · 광닢 3500 · 먹빛 회복약 8 · SP +1 (두 사람 모두)','#ffe08a');
  S.chEnd={t1:'1부 「만기」 · 8장',t2:'잉크골',sub:'예순둘.',info:'Lv '+S.lv+' · 천 번째 셈날까지 여든넷 · 잉크 수로에서 계속 사냥할 수 있다',btn:'계속 (Enter)',next:null};
  S.state='chend';S.c4.cardT=0;save();}

/* ---------- NPC · 상호작용 ---------- */
const _npcTalk3=npcTalk;npcTalk=function(id){const c8=S.c8;
  if(id==='lena'){if(!c8.lena){lenaScene();return;}if(!c8.night){talk('lena','레나',['해가 지면 수로로 간다. 준비됐어?'],[{label:'해가 지기를 기다린다',fn:nightFall},{label:'아직',fn:()=>{}}]);return;}}
  if(id==='scribe'&&!npcQuestState('scribe')&&M.id==='inkgol'&&M.npcs.find(n=>n.id==='scribe'&&Math.abs(n.c*TS-P.x)<30&&n.c===86)){talk('scribe','필경사',['(눈을 들지 않는다.) 좌판이요. 안 봤으면 판 적도 없는 거예요.'],[{label:'물건 사고팔기',fn:()=>{S.shopList=SHOP_INK;S.win='shop';}},{label:'그만두기',fn:()=>{}}]);return;}
  const qs=npcQuestState(id);
  if(['lena','scribe','oldscr'].includes(id)&&!qs){const L={lena:'잉크골은 눈이 너무 많아. 보지 않는 척하는 눈이 더 많이 본다는 건 너도 알 테고.',scribe:'(눈을 들지 않는다. 묻지 않으면 적히지 않는다.)',oldscr:'(소매 끝이 남색으로 물든 손이 빗장을 만진다. 아무것도 보지 않는다.)'}[id];talk(id,NPCNAME[id],[L]);return;}
  _npcTalk3(id);};
const _nearThings1=nearThings;nearThings=function(){const b=_nearThings1();const cx=P.x+P.w/2,cy=P.y+P.h/2;const opts=[];
  if(M.shelf721&&S.c8.archSeen&&!S.c8.owen)opts.push({k:'c8',a:'owen',x:M.shelf721.c*TS+8,y:M.shelf721.r*TS+8});
  if(M.door&&S.c8.owen&&!S.c8.door)opts.push({k:'c8',a:'door',x:M.door.c*TS+8,y:M.door.r*TS+8});
  if(M.cshelf&&!S.c8.minutes)opts.push({k:'c8',a:'min',x:M.cshelf.c*TS+8,y:M.cshelf.r*TS+8});
  if(M.cledger&&S.c8.minutes&&!S.c8.ledger)opts.push({k:'c8',a:'ledger',x:M.cledger.c*TS+8,y:M.cledger.r*TS+8});
  for(const o of opts){if(Math.hypot(o.x-cx,o.y-cy)<28)return o;}return b;};
const _useThing1=useThing;useThing=function(it){if(it.k==='c8'){({owen:owenScene,door:doorScene,min:minutesScene,ledger:ledgerScene})[it.a]();return;}_useThing1(it);};

function ch8Pre(dt){const c8=S.c8;if(!c8)return false;
  /* 장부 장면 뒤 0.8초 사이에 맵이 바뀌거나 그때 저장된 것을 불러오면 8장이 끝나지 않는다 → 바로 마무리 */
  if(c8.ledger&&!c8.done&&S.state==='play'&&!tq.some(q=>q.fn===finishCh8)){finishCh8();return true;}
  if(M.id==='inkgol'&&!c8.started&&S.state==='play'){startCh8();return true;}
  if(M.id==='inkgol'&&!c8.lena&&P.x>56*TS&&S.state==='play'){lenaScene();return true;}
  if(M.id==='canal'&&!c8.canalSeen&&S.state==='play'){canalScene();return true;}
  if(M.id==='archive'&&!c8.archSeen&&S.state==='play'){archiveScene();return true;}
  if(M.id==='inkgol'&&c8.night&&M.bright!==0.12){M.bright=0.12;}
  return false;}
function ch8Post(dt){const c8=S.c8;if(!c8)return;updateGuards(dt);
  if(M.ink){const inInk=P.y+P.h>M.ink*TS+4;P.inInk=inInk;if(inInk&&P.cur!=='seon'){P.vx*=Math.pow(0.35,dt*4);}}else P.inInk=false;}

/* ---------- 그리기 ---------- */
function ch8Tiles(th){return th==='inkgol'?{top:'#3a3a52',topLt:'#55557a',body:'#22222e',bodyLt:'#2c2c3c',bodyDk:'#121218'}
  :th==='canal'?{top:'#2a2a3a',topLt:'#3a3a52',body:'#16161e',bodyLt:'#1e1e28',bodyDk:'#0a0a0e'}
  :th==='archive'||th==='council'?{top:'#4a3a2a',topLt:'#6a5238',body:'#2a2018',bodyLt:'#3a2c20',bodyDk:'#16100a'}:null;}
function drawCh8BG(cam){const th=M.theme;if(!['inkgol','canal','archive','council'].includes(th))return false;
  if(th==='inkgol'){g.fillStyle='#14141e';g.fillRect(0,0,W,H);for(let i=0;i<30;i++){const X=((i*40-cam.x*0.4)%1200+1200)%1200-20;if(X>W+20)continue;g.fillStyle='#22222e';g.fillRect(Math.round(X),0,8,H);g.fillStyle='#2a2a3a';g.fillRect(Math.round(X)-20,20+(i%4)*30,50,5);}
    if(!S.c8.night)for(let i=0;i<40;i++){const t=(S.time*0.2+h2(i,1))%1;g.fillStyle=`rgba(255,230,170,${0.5*(1-t)})`;g.fillRect(Math.round(h2(i,2)*W),Math.round(t*H),2,2);}return true;}
  if(th==='canal'){g.fillStyle='#08080c';g.fillRect(0,0,W,H);for(let i=0;i<20;i++){const X=((i*60-cam.x*0.5)%1200+1200)%1200-20;g.fillStyle='#101018';g.fillRect(Math.round(X),0,14,H);}return true;}
  g.fillStyle='#120e0a';g.fillRect(0,0,W,H);for(let i=0;i<10;i++){g.fillStyle='rgba(255,230,170,0.25)';g.fillRect(Math.round(h2(i,3)*W),Math.round(10+h2(i,4)*30),2,2);}return true;}
function ch8LevelDeco(x,px){const th=M.theme;
  if(th==='inkgol'){if(M.desks)for(const c of M.desks){const X=c*TS,Y=21*TS;px('#3a2a1e',X,Y-12,30,3);px('#2a1e14',X+2,Y-9,3,9);px('#2a1e14',X+25,Y-9,3,9);px('#e8e0d0',X+4,Y-15,14,3);px('#2a2a5a',X+20,Y-15,4,3);}
    if(M.posters)for(const c of M.posters){const X=c*TS,Y=21*TS-46;px('#d8d0b8',X,Y,16,20);px('#2a2a3a',X+5,Y+4,6,7);px('#2a2a3a',X+3,Y+13,10,1);px('#2a2a3a',X+3,Y+16,8,1);px('#c8a040',X+6,Y+1,4,2);}
    if(M.grate){const X=M.grate.c*TS-24,Y=21*TS;px('#0c0c18',X,Y-1,64,3);for(let i=0;i<64;i+=6)px('#5a5a6a',X+i,Y-2,2,4);}}
  if(th==='canal'&&M.years){for(const [c,yr] of M.years){const X=c*TS,Y=8*TS;px('#2a2a36',X-2,Y-2,36,14);const s=String(yr);for(let i=0;i<s.length;i++){const d=+s[i];for(let k=0;k<5;k++)if((d+k)%3!==0)px('#6a6a8a',X+2+i*10,Y+1+k*2,6,1);}}}
  if(th==='archive'){if(M.shelves)for(const c of M.shelves){const X=c*TS,Y=19*TS;if(SceneryArt.prop(x,'shelf',X,Y))continue;px('#2a1e14',X,Y-96,32,96);for(let r=0;r<6;r++){px('#1a120c',X+2,Y-92+r*16,28,2);for(let i=0;i<28;i+=3)px(['#5a3a2a','#3a2a4a','#4a4a2a','#2a3a4a'][(c+i+r)%4],X+2+i,Y-90+r*16,2,12);px('#c8a040',X+4+((c+r)%5)*4,Y-86+r*16,2,1);}}
    if(M.door){const X=M.door.c*TS-8,Y=19*TS;if(!SceneryArt.prop(x,'door',X,Y)){px('#0a0a0e',X,Y-64,32,64);px('#c8a040',X+10,Y-44,12,14);px('#0a0a0e',X+13,Y-40,6,6);}}
    if(M.shelf721){const X=M.shelf721.c*TS,Y=19*TS;px('#c8a040',X+2,Y-6,12,2);}}
  if(th==='council'){const X=13*TS,Y=11*TS;px('#3a2a1e',X-40,Y-14,96,4);px('#2a1e14',X-30,Y-10,4,10);px('#2a1e14',X+42,Y-10,4,10);
    for(let i=0;i<12;i++){const cx=X-46+i*9;px('#4a3a2a',cx,Y-18,6,18);px('#6a5a44',cx,Y-18,6,2);}
    px('#0e0e12',X+4,Y-18,14,4);px('#c8a040',X+10,Y-19,3,2);
    const S2=5*TS;px('#2a1e14',S2-10,Y-70,36,70);for(let r=0;r<4;r++)for(let i=0;i<32;i+=4)px('#5a3a22',S2-8+i,Y-66+r*16,3,13);}}
function drawCh8Things(cam){drawGuards(cam);
  if(M.ink){const Y=M.ink*TS+6-cam.y;g.fillStyle='rgba(10,10,26,0.92)';g.fillRect(0,Math.round(Y),W,H);g.fillStyle='rgba(90,90,160,0.4)';for(let i=0;i<W;i+=8)g.fillRect(i,Math.round(Y+Math.sin((i+S.time*30)*0.05)*1),5,1);
    if(P.inInk&&P.cur==='seon'){const X=P.x+P.w/2-cam.x;g.fillStyle='rgba(120,140,160,0.55)';g.beginPath();g.ellipse(Math.round(X),Math.round(Y+4),14,4,0,0,7);g.fill();}}}
function ch8Lights(cam){guardLights(cam);if(M.id==='inkgol'&&M.desks)for(const c of M.desks)light(c*TS+14-cam.x,21*TS-20-cam.y,40,'rgba(255,210,140,A)');
  if(M.id==='archive'&&M.door&&S.c8.owen)light(M.door.c*TS+8-cam.x,19*TS-40-cam.y,40,'rgba(255,220,120,A)');
  if(M.id==='council')light(13*TS-cam.x,10*TS-cam.y,90,'rgba(255,210,140,A)');}
function drawCh8HUD(){const c8=S.c8;if(!c8)return;if(c8.sus>1&&guards.length){const x=UW/2-110,y=40;rr(x,y,220,26,8,'rgba(20,16,30,0.85)','#ffd27a');txt('의심',x+12,y+17,12,'#ffe7a8','left','900');bar(x+50,y+7,158,12,c8.sus,100,'#ffe08a','#d85a2a');}}
