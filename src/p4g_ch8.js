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
  S.c4.afterCard=()=>scene([['','',['열석길을 올라 카논에 닿았다. 고원 위의 장부원 도시다. 위쪽 쪽마루에는 대서고와 원장실이, 아래쪽 잉크골에는 장부를 베끼는 필경사들이 산다. / 브란은 잉크골에서 태어났다. 열 살 때, 장부원 2급 서기였던 아버지 오웬이 빛을 훔쳤다는 죄로 환광형을 받았다. 몸빛을 남김없이 거둬 가는 형벌이다. 그 뒤로 스물두 해 동안 브란은 이곳에 오지 않았다. / 이제 브란에게는 출두 명령이, 세온에게는 등잔표 천 장의 현상금이 붙어 있다.']],
    ['bran','브란','(잉크골은 냄새로 먼저 알아볼 수 있었다. 묽은 남색 잉크, 젖은 종이, 오래된 등잔 기름. 브란은 스물두 해 만에 이 냄새를 맡는다. 어깨가 굳고 턱에 힘이 들어간다.)'],
    ['oldscr','늙은 서기','(고람에게서 열석 꾸러미를 받아 들고 고개를 숙인다. 뒤에 선 세 사람은 보지 않는다. 보지 않으려고 애쓰는 눈이다.)'],
    ['goram','고람','아직도 손이 뜨겁군, 등롱급. 여기선 더 뜨거워지겠어.'],
    ['bran','브란',['(벽마다 같은 공고가 붙어 있다. 너무 큰 눈과 너무 가는 턱, 세온의 얼굴. 현상금 등잔표 일천 장.) / 쪽마루로 올라가는 계단은 다섯 군데야. 전부 추심관이 지켜. 나는 등롱급이고, 출두 명령을 받았어.']],
    ['miru','미루','(세온의 소매를 쥐고 앞서 걷는다. 반딧족 아이가 형을 데리고 다니는 것처럼 보이게.) 그럼 못 올라가네요.'],
    ['bran','브란','계단으로는.']],()=>hint('ink','등잔을 든 추심관의 불빛 안에서 움직이면 의심받는다 · 불빛이 닿을 땐 멈춰 서자 · 광장 너머로'));}
function lenaScene(){const c8=S.c8;c8.lena=true;P.cur='bran';
  scene([['','',['필경사 골목 끝, 사본 더미에 파묻힌 책상. 펜을 든 젊은 여자가 고개도 들지 않고 말한다.']],
    ['lena','???','오웬의 아들.'],
    ['bran','브란','오웬이라는 이름, 어디서 들었지?'],
    ['lena','???','적힌 데서. 차광력 975년 봄. 카논 추심청 집행 기록 제321호. 2급 서기 오웬, 등대급. 죄목 빛 횡령. 환광형. 유족은 아내와 아들 하나, 열 살. 아들의 이름은 브란. …내가 직접 베꼈어. 세 번.'],
    ['lena','???',['(레나가 책상 아래에서 왼손을 꺼내 펼친다. 장부문이 있다. 절반만. 칼끝으로 긁은 흉터가 손바닥 절반에서 멈췄다. 희년회처럼 다 긁어내지 못한 것이다.) / 긁기 시작한 날 희년회에서 나왔어. 절반까지 긁었을 때. 더 긁으면 돌아올 데가 없어지는데, 나는 돌아와야 할 데가 있었거든. …공고 그림보다는 눈이 작네.']],
    ['seon','세온','세온이에요.'],['lena','레나','알아. 난 레나야.'],
    ['bran','브란','…세라핀의 동생이군. (세온을 돌아본다.) 세라핀은 희년회를 이끄는 여자야. 장부문을 다 긁어낸 손으로 장부원과 싸우지.'],
    ['lena','레나',['언니가 나한테 시킨 일이 뭔지 알아? 대원장의 사본을 읽는 거. 정본에서 지워진 조항이 있었어. / 해를 빌릴 때 녹스에 맡긴 담보가 있대. 그 조항을 언니한테 읽어 준 게 나야. 담보는 만기에 맞춰 깨어난다. 원광이 모자라면 담보로 셈한다. 언니는 말했지. 그럼 담보를 없애면 되겠네. …나는 그날 밤 손바닥을 긁다가 멈췄어. / 장부가 적지 못하는 아이가 첫 등대에서 나타났다는 소식이 왔을 때, 언니는 그게 담보라고 확신했어. 너 말이야, 세온.']],
    ['miru','미루','(손등을 내민다. 레나가 손등을 맞댄다.) 얼마 안 가졌네요. 필경사 배급보다도 적어요. 남한테 다 주는 사람의 빛이에요, 아저씨. 저랑 비슷해요.'],
    ['lena','레나',['나는 필경사야. 대원장 사본을 베끼는 일을 해. 그러면서 몰래 차광력 780년부터 지금까지의 환광형 명단을 베끼고 있었어. 대부분은 추심청 계정으로 가. 그런데 어떤 건 이상한 계정으로 가. 네 아버지 것도. / 여기서는 말 못 해. 잉크골은 보는 눈이 너무 많아. 해가 지면 잉크 수로의 물이 줄어. 그때 들어갈 수 있어. / 언니가 틀렸다고 말하려면, 언니가 옳았던 것부터 전부 알아야 하거든. 그리고 언니가 저 아이를 없애기 전에 저 아이가 뭔지도.']]],
    ()=>{c8.stage='wait';toast('해가 지면 레나에게 다시 말을 걸자 · 그 전에 필경사들의 일을 도와도 된다',3.4);save();});}
function nightFall(){const c8=S.c8;c8.night=true;c8.stage='night';M.bright=0.12;lvKey=-1;
  scene([['bran','브란','(해가 지자 잉크골의 냄새가 바뀐다. 녹슨 쇠와 고인 물, 그리고 아주 오래 마르지 않은 먹 냄새. 열 살 때 브란은 그 냄새를 맡으며 잠들었다.)'],
    ['lena','레나','(옆 골목의 하수 덮개를 들어 올린다. 소리 없이 열린다.) 경첩에 기름은 내가 발랐어. 지난 이 년 동안 한 달에 한 번씩.']],()=>{toast('골목의 하수 덮개가 열렸다',2.6);save();});}
function canalScene(){S.c8.canalSeen=true;
  scene([['lena','레나','먹이 빛을 먹어. 서고의 필경사들이 붓을 씻는 물이야. 대원장 사본을 쓰는 먹에는 장부원의 빛이 섞여 있거든. 씻겨 나온 빛이 여기 고이다 보니, 이제는 물이 빛을 받아먹는 버릇이 들었어.'],
    ['seon','세온','(손을 물에 넣는다. 물이 손가락을 감쌌다가 물러선다. 손바닥만 한 원 안에서만 물이 맑아진다. 바닥의 돌이 보인다.)'],
    ['bran','브란','손 빼.'],
    ['lena','레나','서고는 해마다 한 칸씩 남쪽으로 늘어났어. 북쪽으로 갈수록 오래된 칸이야. 975에서부터 올라가.']],()=>hint('canal','먹물은 빛과 발을 붙잡는다 · 세온은 먹이 물러나서 덜 느려진다 · 왼쪽(북쪽)으로, 975까지'));}
function archiveScene(){S.c8.archSeen=true;
  scene([['bran','브란','(대서고 정문 위에 한 줄이 새겨져 있다. \'적힌 것은 사라지지 않는다.\' 추심관 첫해, 브란은 그 문장을 보고 가슴이 뜨거웠다. 그게 정의라고 생각했다.)'],
    ['miru','미루','만지면 안 돼요. 몸빛이 묻어요.'],
    ['lena','레나','서가 721번. 맨 아래 칸이야. 야경꾼 등잔 조심하고.']],()=>hint('arch','칠백이십일 번 서가 앞에서 ↑ · 야경꾼의 불빛 안에서는 멈추자'));}
function owenScene(){const c8=S.c8;c8.owen=true;P.cur='bran';
  scene([['lena','레나','찾아봐. 네가 찾아야 해. 내가 찾아 주면 넌 믿지 않을 테니까.'],
    ['bran','브란',['(브란의 손이 떨리지 않는다. 그게 브란 자신을 놀라게 한다. 서고의 칸 번호가 지나간다. 280, 290, 300, 310.) / "321호. 2급 서기 오웬. 등대급. 쪽마루 칠번가. 죄목 빛 횡령. 장부원 위탁 빛 2,400등잔분을 사사로이 빼돌림. 집행 환광형. 몸빛 전량 거둠. 이후 그늘." / "거둔 빛 행방. …보전."']],
    ['lena','레나',['추심청 계정이 아니야. 네 아버지 빛은 보전 계정으로 갔어. 대원장의 셈이 맞지 않을 때 그 구멍을 메우는 계정이야. / 횡령했다는 2,400등잔분은 찾아봤어. 이 년 동안. 그 빛이 빠져나간 기록은 어디에도 없어. 네 아버지가 빼돌렸다는 빛은 처음부터 없었던 거야. / 네 아버지는 빛을 훔친 게 아니야. 누군가에게 빛이 필요했던 거야. 그래서 네 아버지가 빛이 됐어.']],
    ['bran','브란','(보전이라는 두 글자 위에 손바닥을 얹는다. 등롱급의 빛이 종이 위에서, 아주 희미하게, 아버지의 이름을 비춘다.)'],
    ['lena','레나','하나 더 있어. 보전 계정의 장부는 대서기 회의실에 있어. 봉인된 방이야. 서고 맨 북쪽 끝. …아까 수로에서 물이 너한테서 물러났지.']],()=>{c8.stage='door';hint('door','서고 맨 왼쪽(북쪽) 끝의 검은 판 앞에서 ↑');save();});}
function doorScene(){const c8=S.c8;P.cur='seon';
  scene([['lena','레나','손바닥을 대면 열려. 대서기의 손바닥이면. 다른 손바닥을 대면 인장이 그 손의 장부를 읽어. 그리고 그 사람을 기록하지. 침입자로.'],
    ['bran','브란','(브란이 자기 손을 본다. 등롱급의 장부문. 그리고 그 손을 문의 인장으로 가져간다.)'],
    ['seon','세온','(세온이 먼저였다. 아무에게도 묻지 않고, 장부에 아무것도 적히지 않은 손을 판 위에 댄다.)'],
    ['seon','세온','(문의 금빛 인장이 깜박인다. 한 번, 두 번. 그런데 읽을 게 없다. 세온의 장부에는 아무것도 적혀 있지 않으니까. 백지 한 장을 받아 든 서기처럼, 인장은 아무것도 적지 못한 채 물러난다. 문이 열린다.)'],
    ['lena','레나','인장은 장부가 없는 손을 사람으로 세지 않아. 그러니까 막을 이유도 없는 거야.']],()=>{c8.door=true;S.flash=0.4;save();});}
function minutesScene(){const c8=S.c8;c8.minutes=true;P.cur='bran';
  scene([['seon','세온','(봉인된 대서기 회의실. 둥근 돌방에 둥근 탁자와 의자 열두 개. 손가락으로 쓸면 몇 달 치 먼지가 얇게 묻어난다. 아주 오래 비어 있던 방은 아니다. 누군가 드나들고 있다.)'],
    ['lena','레나','차광력 780년. 대서기 회의 첫 번째 기록.'],
    ['bran','브란',['"대원장 정본과 반환 집계를 대조한 결과, 만기 시점에 예상 부족분이 발생함을 확인한다. 부족분은 현행 거둠 체계로 충당할 수 없다." / "본 회의는 다음과 같이 의결한다. 부족분의 존재는 대서기 회의 밖으로 공개하지 않는다. 부족분은 보전 계정을 통해 장부상 해소한다."']],
    ['miru','미루','반환. 장부원 말이네요. 우리 집 장부에도 그 말은 안 써요.'],['lena','레나','높은 데서는 그 말을 써. 아래에서는 돌려드림이라고 하고.'],
    ['bran','브란',['(레나가 다음 장을 넘긴다. 손이 떨린다.) "보전 재원으로 환광형의 거둠분을 지정한다. 환광형의 대상은 장부원 내부 및 하층 거주자 가운데 연고가 적은 자를 우선한다." / "죄목은 기록의 정합성을 위해 빛 횡령으로 통일한다." / (782년의 회의록이다. 브란의 아버지 오웬이 태어나기 백오십 년도 더 전에, 아버지의 죄목은 이미 정해져 있었다. 빛을 훔친 죄가 아니었다. 모자란 빛을 메우려고 고른 사람이었던 것이다.)']],
    ['goram','고람','브란.'],['bran','브란','괜찮아.'],
    ['lena','레나','(검은 천으로 싸고 인장 밀랍으로 봉한 장부가 있다. 레나가 숨을 멈춘다.) 이건 회의록이 아니야. 장부야. 보전 계정 자체.']],()=>{hint('ledger','탁자 위의 검은 장부 앞에서 ↑');});}
function ledgerScene(){const c8=S.c8;c8.ledger=true;P.cur='bran';
  scene([['bran','브란','(밀랍을 깬다. 적힌 것은 사라지지 않는다. 오늘 밤 누군가 이 방에 들어왔다는 것도 남을 것이다.)'],
    ['lena','레나','만기가 되면 대원장은 빌린 해를 녹스에 갚아야 해. 그런데 모아 둔 빛이 모자라면? 그 모자란 만큼을 여기에 해마다 적어 온 거야.'],
    ['bran','브란',['(숫자뿐이다. 해마다 한 장. 왼쪽에는 대원장이 녹스에 지고 있는 빛의 총량. 오른쪽에는 실제로 쌓인 빛. 그 사이의 틈.) / "부족분 중 실부족분." "부족분 중 가공분." …가공분. 장부에 적혔지만 실제로는 빌려 간 적이 없는 빛. 쓰다가 틀린 줄. 지워야 할 줄.']],
    ['bran','브란',['(올해의 장. 맨 위에 \'여든넷\'이라고 적혀 있다. 만기까지 남은 날이다. 먹이 아직 다 마르지 않았다. 그 아래 대서기의 인장 옆에 단 한 줄.) / "만기 부족분 중 가공분, 백에 예순둘."']],
    ['lena','레나','모자란 빛 백 가운데 예순둘은 실제로 빌려 간 적도 없는, 장부에만 적힌 숫자라는 거야. 그런데 대서기들은 이 가짜 빚까지 갚아야 한다며 사람들의 몸빛을 거뒀어. 오웬도 그중 한 사람이고.'],
    ['bran','브란',['(브란이 처음부터 다시 셈한다. 한 번, 또 한 번.) / 백에 서른여덟은 진짜 빛이었어. 나머지는 잉크였고. 그 잉크를 메우려고 사람을 그늘로 보냈어. 내 아버지를. …그리고 나는 그 명령서에 서명했다.']],
    ['seon','세온','아저씨.'],
    ['bran','브란',['(가슴의 등롱 휘장에 손을 얹는다. 떼지 못한다. 등잔불이 흔들릴 때마다 아직 마르지 않은 먹이 빛난다.)']]],()=>later(0.8,finishCh8));}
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
