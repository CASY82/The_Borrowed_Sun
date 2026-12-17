/* =====================================================================
   1부 7장 「소금과 열」 — 하란 소금밭 · 거울 염호 · 노역자의 계단 · 고르딘 · 열석길
   ===================================================================== */
function newC7(){return {started:false,stage:'',lakeSeen:false,goram:false,stairSeen:false,read:{},restDone:false,gordinSeen:false,elder:false,poster:false,done:false,lightWarn:0};}
const _reset3=reset;reset=function(){_reset3();S.c7=newC7();};

/* ---------- 아이템 ---------- */
Object.assign(ITEMS,{
  saltc:{name:'소금 결정',type:'etc',icon:'crystal',color:['#ffffff','#d8e4ec','#8a9aa8'],sell:16,desc:'하란의 소금. 혀에 대면 짜고 눈에 대면 아프다'},
  heatst:{name:'열석 조각',type:'etc',icon:'crystal',color:['#ffb07a','#e0582a','#6a1a0a'],sell:22,desc:'손에 쥐면 붉게 배어 나오는 열. 빛이 아니라 열이다'},
  poster:{name:'장부원 공고',type:'etc',icon:'pouch',color:['#f0e8d0','#c8b890','#7a6a4a'],sell:0,desc:'"산 채로, 상처 없이, 카논 원장실에 인도할 것. 사례 등잔표 일천 장."'},
  rockbread:{name:'돌빵',type:'use',icon:'potion',color:['#c8b8a0','#8a7a62','#4a3e30'],heal:{hp:420},price:220,desc:'크론족이 열석 화로에 구운 빵. HP를 420 회복한다'},
  hook5:{name:'현무암 갈고리',type:'equip',slot:'weapon',who:'seon',icon:'hook',stats:{atk:60,dex:5,int:3},price:8200,reqLv:18,desc:'고르딘 대장간에서 열로 벼린 갈고리'},
  chain4:{name:'열석 사슬',type:'equip',slot:'weapon',who:'bran',icon:'chain',stats:{atk:63,str:5},price:8200,reqLv:18,desc:'고리마다 열석 가루를 녹여 넣었다'},
  hat4:{name:'소금 두건',type:'equip',slot:'hat',who:'any',icon:'hat',color:['#ffffff','#d8e4ec','#8a9aa8'],stats:{def:14,hp:90,int:2},price:4200,reqLv:17,desc:'하란의 눈부심을 가려 주는 두건'},
  coat4:{name:'현무암 조끼',type:'equip',slot:'coat',who:'any',icon:'coat',color:['#8a8a90','#5a5a62','#2a2a30'],stats:{def:30,hp:160,str:3},price:6800,reqLv:18,desc:'갈라진 틈으로 은은한 열이 비친다'},
  boots4:{name:'열석 장화',type:'equip',slot:'boots',who:'any',icon:'boot',color:['#c86a3a','#8a3a1a','#4a1a0a'],stats:{def:8,dex:4,speed:12},price:4400,reqLv:17,desc:'소금밭에서도 발이 얼지 않는다'},
  ring4:{name:'손바닥 반지',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#ffb07a','#c86a3a','#6a2a10'],stats:{str:4,int:4,hp:80},price:4800,reqLv:18,desc:'손바닥을 맞대면 열이 나뉜다'}
});
const SHOP_GORDIN=['hp2','mp2','rockbread','hat4','coat4','boots4','ring4','hook5','chain4'];

/* ---------- 몬스터 ---------- */
Object.assign(MV,{salt:{b:['#e8eef2','#b8c4cc','#7a8894'],rim:'#ffffff',glow:'#6a8aa8',leg:'#5a6874'}});
Object.assign(MOBS,{
  snoct:{name:'소금 녹틸',lv:17,hp:980,atk:62,xp:250,coin:[90,140],vk:'salt',s:1.25,spd:36,drops:[['saltc',0.6],['hp2',0.08],['hat4',0.012],['coat4',0.01],['hook5',0.007],['chain4',0.007]]},
  crab:{name:'소금게',lv:18,hp:760,atk:66,xp:270,coin:[90,150],vk:'crab',s:1,bw:26,bh:14,spd:80,drops:[['saltc',0.55],['mp2',0.08],['boots4',0.012],['ring4',0.008]]},
  enoct:{name:'열석 녹틸',lv:19,hp:1200,atk:72,xp:320,coin:[110,170],vk:'burnt',s:1.35,spd:46,drops:[['heatst',0.6],['rockbread',0.08],['coat4',0.014],['hook5',0.01],['chain4',0.01]]},
  bat:{name:'갱도 박쥐',lv:19,hp:820,atk:70,xp:300,coin:[100,160],vk:'bat',s:1,bw:22,bh:14,spd:90,fly:true,drops:[['heatst',0.5],['mp2',0.1],['ring4',0.01],['boots4',0.01]]}
});
function crabFrame(kind,fi){const w=36,h=24,c=mkC(w,h),x=c.getContext('2d');const px=(col,a,b,ww,hh)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.max(1,Math.round(ww||1)),Math.max(1,Math.round(hh||1)));};
  const G=h-2,cx=18,lie=kind==='bound',by=lie?G-4:G-8,sh=[0,1,0,-1][fi%4];const col=['#f4f4f0','#c8ccd0','#8a9098'];
  if(!lie)for(let i=0;i<3;i++){for(const d of [-1,1]){px(col[2],cx+d*(6+i*3),by+3,1,4+((i+fi)%2));px(col[2],cx+d*(7+i*3),by+6+((i+fi)%2),2,1);}}
  for(let r=-4;r<=4;r++){const ww=Math.round(9*Math.sqrt(1-r*r/20));px(r<0?col[0]:col[1],cx-ww,by+r*0.8,ww*2,1);}
  for(let i=0;i<5;i++)px('#ffffff',cx-6+i*3,by-3+(i%2),1,1);
  const cl=kind==='tele'?-3:0;for(const d of [-1,1]){px(col[1],cx+d*11-2,by-4+cl+sh*d,5,4);px(col[0],cx+d*11-2,by-4+cl+sh*d,5,1);px(col[2],cx+d*11+(d>0?2:-2),by-5+cl+sh*d,2,2);}
  if(lie){px('#1a1a22',cx-4,by-3,3,1);px('#1a1a22',cx+2,by-3,3,1);}else{px(col[2],cx-4,by-7,1,4);px(col[2],cx+3,by-7,1,4);px('#ffffff',cx-5,by-9,3,3);px('#ffffff',cx+2,by-9,3,3);px('#141020',cx-5,by-8,2,2);px('#141020',cx+2,by-8,2,2);}
  return outlineC(c,'#3a4250');}
function batFrame(kind,fi){const w=34,h=24,c=mkC(w,h),x=c.getContext('2d');const px=(col,a,b,ww,hh)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.max(1,Math.round(ww||1)),Math.max(1,Math.round(hh||1)));};
  const cx=17,cy=11,fl=kind==='bound'?0:[0,-3,-5,-3][fi%4];const col=['#5a3e4a','#3a2830','#1e1418'];
  if(kind!=='bound')for(const d of [-1,1]){for(let i=0;i<11;i++){const yy=cy-2+fl*(i/11)+Math.abs(i-5)*0.2;px(i%3===2?col[2]:col[1],cx+d*(3+i),yy,1,6-Math.floor(i/3));}px('#ff8a4a',cx+d*9,cy+1+fl*0.8,1,1);}
  px(col[0],cx-4,cy-3,8,8);px(col[1],cx-4,cy+3,8,2);px(col[0],cx-4,cy-6,2,3);px(col[0],cx+2,cy-6,2,3);
  if(kind==='bound'){px('#ffffff',cx-3,cy,2,1);px('#ffffff',cx+1,cy,2,1);}else{px('#ffd0a0',cx-3,cy-1,2,2);px('#ffd0a0',cx+1,cy-1,2,2);px('#1a0a0a',cx-3,cy,1,1);px('#1a0a0a',cx+2,cy,1,1);}
  px('#ffffff',cx-1,cy+3,1,1);px('#ffffff',cx+1,cy+3,1,1);return outlineC(c,'#0c0608');}
const _blobFrame3=blobFrame;blobFrame=function(vk,kind,fi,s){if(vk==='crab')return crabFrame(kind,fi);if(vk==='bat')return batFrame(kind,fi);return _blobFrame3(vk,kind,fi,s);};

/* ---------- 사람들 (크론족) ---------- */
const KRON={skin:['#8a8a90','#6a6a72','#44444c'],eye:'#e8e8e0',hair:['#5a5a62','#44444c','#2a2a30'],cracks:true,noBlush:true,wide:3};
Object.assign(LOOK,{
  goram:Object.assign({kind:'goram',coat:['#6a4a32','#4e3624','#2e2014'],scarf:['#8a6a44','#6a4e30','#3e2c1a'],pants:['#4a3e34','#342a22','#201a14'],boot:['#3a2a1e','#261a12','#140e08']},KRON),
  urdun:Object.assign({kind:'urdun',coat:['#5a5a62','#44444c','#2a2a30'],scarf:['#5a5a62','#44444c','#2a2a30'],pants:['#4a4a52','#34343a','#202026'],boot:['#3a3a40','#26262c','#16161a'],closed:true},KRON,{skin:['#7a7a80','#5a5a62','#3a3a42']}),
  haga:Object.assign({kind:'haga',coat:['#6a2a1e','#4e1e14','#2e100a'],scarf:['#8a3a24','#6a2a18','#3e180c'],pants:['#3e2a22','#2a1c16','#18100c'],boot:['#2a1a12','#1a100a','#0e0806'],fists:true},KRON),
  dolgwi:Object.assign({kind:'dolgwi',coat:['#5a5a4a','#44443a','#2a2a22'],scarf:['#7a7a62','#5a5a48','#3a3a2e'],pants:['#4a4a3e','#34342c','#20201a'],boot:['#3a3a2e','#26261e','#161610']},KRON),
  kron:Object.assign({kind:'kron',coat:['#4e5a6a','#3a4452','#222a34'],scarf:['#6a7a8a','#4e5a68','#2e3842'],pants:['#3a3e44','#2a2e32','#181a1e'],boot:['#2a2a2e','#1a1a1e','#0e0e10']},KRON),
  saltm:{kind:'saltm',hs:'scarf',skin:['#f0c8a6','#cc9a7a','#926448'],hair:['#3a2c24','#28201a','#18120e'],eye:'#2a1c14',coat:['#e8e4d8','#c4beb0','#8a8478'],scarf:['#f4f0e8','#d0c8b8','#9a9080'],
    pants:['#8a8070','#6a6254','#4a4438'],boot:['#5a4a3a','#3e3226','#221a12']}
});
Object.assign(NPCNAME,{goram:'고람',urdun:'바위목 우르둔',haga:'불주먹 하가',dolgwi:'돌귀',kron:'크론족',saltm:'소금 상인'});

/* ---------- 퀘스트 ---------- */
Object.assign(QUESTS,{
  q12:{name:'소금 수레',npc:'saltm',need:{type:'item',item:'saltc',n:15},reward:{xp:3200,coin:1500,items:[['hat4',1],['hp2',10]]},
    start:'크론족이 열석을 올려 주면 우리는 소금으로 값을 쳐요. 수레가 비었네. 소금 녹틸이랑 소금게한테서 결정이 떨어져요. 열다섯 개만.',prog:'열다섯 개요. 눈 가늘게 뜨고 다녀요.',done:'됐다. 소금값이 왜 오르는지는 저 반딧족 아가씨가 다 말해 줬죠? 이건 두건이에요. 눈부심엔 그만이죠.'},
  q13:{name:'계단의 이름',npc:'goram',need:{type:'read',n:5},reward:{xp:3000,coin:400,sp:1,items:[['rockbread',5]]},
    start:'벽의 자국은 이름이다. 손으로 읽지. 너는 못 읽겠지만 손은 대 봐라. 다섯 칸만.',prog:'손바닥을 대 봐라. 차갑겠지. 그래도.',done:'다섯 사람이 오늘 손님을 받았다. 고르딘 예의로는 그걸로 충분하다.'},
  q14:{name:'열석 나르기',npc:'kron',need:{type:'item',item:'heatst',n:20},reward:{xp:4200,coin:2200,items:[['ring4',1],['rockbread',8]]},
    start:'열석길에 녹틸이 들러붙었다. 수레가 못 간다. 열석 조각 스물. 손바닥으로 세겠다.',prog:'스물이다. 귀로 센다.',done:'(손바닥과 손바닥이 맞닿는다. 열이 섞였다가 갈라진다.) 고르딘 예의다.'}
});
const _qProg0=qProgress;qProgress=function(id){const q=QUESTS[id];if(q&&q.need.type==='read'){const s=S.quests[id];if(!s)return 0;return Math.min(q.need.n,Object.keys(S.c7.read).length);}return _qProg0(id);};

/* ---------- 맵 ---------- */
(function(){let m;
  MAPS.bela2.portals.push({c:97,r:36,to:'haran',hidden:()=>!(S.c6&&S.c6.done),label:'동쪽 · 하란 (7장)'});
  /* 하란 소금밭 */
  m=mkMap('haran','하란 소금밭',140,30,'haran');m.bright=0.92;solid(m,0,0,0,29);solid(m,139,0,139,29);solid(m,1,27,138,29);
  solid(m,22,25,28,26);solid(m,84,24,90,26);[[6,18],[30,40],[96,110]].forEach(([a,b])=>plat(m,a,b,23));[[12,26],[100,116]].forEach(([a,b])=>plat(m,a,b,19));
  climb(m,10,23,26);climb(m,34,23,26);climb(m,104,23,26,'H');climb(m,20,19,22);climb(m,108,19,22);
  m.lake=[44,78];m.pit={c:122,r:26};
  m.portals=[{c:2,r:26,to:'bela2',label:'벨라 숲'},{c:124,r:26,to:'stair',label:'노역자의 계단',hidden:()=>!S.c7.goram}];
  m.npcs=[{id:'saltm',c:114,r:26},{id:'goram',c:120,r:26,sc:1.25,show:()=>S.c7.goram&&!S.c7.stairSeen}];m.carts=[112,117];
  m.spawns=[[14,26,'snoct'],[34,26,'crab'],[48,26,'crab'],[60,26,'snoct'],[72,26,'crab'],[92,26,'snoct'],[102,26,'crab'],[12,22,'crab'],[36,22,'snoct'],[100,22,'snoct'],
    [18,18,'crab'],[106,18,'crab'],[26,24,'snoct'],[86,23,'crab']].map(([c,r,mob])=>({c,r,mob}));MAPS.haran=m;
  /* 노역자의 계단 */
  m=mkMap('stair','노역자의 계단',40,92,'stair');m.bright=0.14;m.safe=true;solid(m,0,0,0,91);solid(m,39,0,39,91);solid(m,1,89,38,91);
  let r=6,left=true;const ledges=[];while(r<86){if(left){plat(m,1,30,r);ledges.push([r,1,30]);}else{plat(m,9,38,r);ledges.push([r,9,38]);}r+=5;left=!left;}
  climb(m,20,6,88,'H'); // Continuous return route: five-tile ledges exceed jump height.
  m.ledges=ledges;m.start={c:4,r:5};m.portals=[{c:4,r:5,to:'haran',label:'소금밭'},{c:34,r:88,to:'gordin',label:'고르딘'},{c:5,r:88,to:'haran',label:'소금밭 귀환 승강기'}];
  m.marks=[{c:18,r:10,id:'gar',name:'둥근머리 가르. 칠백십이 년. 여기서 한 해를 팠다.'},{c:22,r:20,id:'irna',name:'쇳물 이르나. 칠백십삼 년.'},{c:14,r:30,id:'nobody',name:'아무개. 이름을 안 남겼군. 칠백십사 년.'},
    {c:24,r:45,id:'m4',name:'(손바닥만 한 오목한 자국. 패인 자리가 손바닥에 꼭 맞는다. 누군가 이 자리에 오래 손을 대고 있었던 것처럼.)'},{c:16,r:60,id:'m5',name:'모래손 키르. 팔백오 년. 계단 이천 칸째.'},
    {c:22,r:75,id:'grand',name:'이천백사십 번째 칸. 고람의 할아버지.',rest:true}];
  MAPS.stair=m;
  /* 고르딘 */
  m=mkMap('gordin','고르딘',96,30,'gordin');m.bright=0.26;m.safe=true;solid(m,0,0,95,1);solid(m,0,0,0,29);solid(m,95,0,95,29);solid(m,1,27,94,29);
  m.pillars=[[10,5],[28,6],[48,5],[68,6]];for(const [c,w] of m.pillars){climb(m,c-1,18,26,'H');}plat(m,6,80,18);plat(m,22,74,10);for(const [c,w] of m.pillars)climb(m,c+w,10,17,'H');
  solid(m,84,26,94,26);m.crack={c:88,r:25};
  m.portals=[{c:3,r:26,to:'stair',label:'계단'},{c:92,r:25,to:'rail',label:'열석길',hidden:()=>!S.c7.elder}];
  m.npcs=[{id:'goram',c:16,r:26,sc:1.25,show:()=>S.c7.stairSeen&&(!S.c7.elder||qActive('q13'))},{id:'kron',c:24,r:26,sc:1.2},{id:'kron',c:40,r:17,sc:1.15},{id:'kron',c:56,r:26,sc:1.2},
    {id:'urdun',c:88,r:25,sc:1.45},{id:'haga',c:82,r:26,sc:1.2,show:()=>S.c7.elderTalk&&!S.c7.elder}];
  MAPS.gordin=m;
  /* 열석길 */
  m=mkMap('rail','열석길',150,30,'rail');m.bright=0.2;solid(m,0,0,149,2);solid(m,0,0,0,29);solid(m,149,0,149,29);solid(m,1,27,148,29);
  for(let c=1;c<149;c++){const rr=27-Math.floor(c/30);for(let k=rr;k<27;k++)m.grid[k][c]='#';}
  [[10,26,20],[36,52,19],[80,96,18],[104,124,17]].forEach(([a,b,rr])=>plat(m,a,b,rr));climb(m,14,20,25);climb(m,42,19,24);climb(m,86,18,22);climb(m,110,17,21,'H');
  m.rest=[62,74];m.portals=[{c:2,r:26,to:'gordin',label:'고르딘'},{c:146,r:21,to:'rail',label:'카논 쪽 (8장)',hidden:()=>true}];
  m.npcs=[{id:'dolgwi',c:68,r:24,sc:1.2},{id:'kron',c:72,r:24,sc:1.1}];m.rails=true;
  m.spawns=[[20,25,'enoct'],[34,25,'bat'],[48,24,'enoct'],[54,20,'bat'],[84,24,'enoct'],[90,21,'bat'],[100,23,'enoct'],[112,23,'bat'],[124,22,'enoct'],[138,22,'bat'],
    [16,19,'bat'],[44,18,'enoct'],[90,17,'enoct'],[116,16,'bat']].map(([c,r,mob])=>({c,r,mob}));
  MAPS.rail=m;
})();

/* ---------- 동행 (미루 · 고람) ---------- */
let phist=[];
function updateFollow(){phist.push({x:P.x,y:P.y,f:P.face,g:P.onGround,c:P.climb});if(phist.length>80)phist.shift();}
function followers(){const l=[];if(S.c6&&S.c6.done)l.push({id:'miru',lag:14,sc:0.82,glow:'255,190,140'});
  if(S.c7&&S.c7.goram&&!S.c7.done&&['stair','gordin','rail'].includes(M.id)&&!(M.id==='gordin'&&!S.c7.elder&&S.c7.stairSeen))l.push({id:'goram',lag:30,sc:1.25,stone:true});return l;}
function drawFollowers(cam){if(M.shade||M.kingin||S.state==='title')return;for(const f of followers()){const h=phist[Math.max(0,phist.length-1-f.lag)];if(!h)continue;
  const F2=frames(f.id);const moving=phist.length>f.lag+2&&Math.abs(h.x-phist[Math.max(0,phist.length-2-f.lag)].x)>0.3;const k=moving?'run'+(Math.floor(S.time*8)%6):'idle'+(Math.floor(S.time*3)%4);
  const img=F2[k]||F2.idle0;const X=h.x+P.w/2-cam.x-h.f*6,Y=h.y+P.h-cam.y+1;g.save();g.translate(Math.round(X),Math.round(Y));if(h.f<0)g.scale(-1,1);g.drawImage(img,-CGX*f.sc,-CGY*f.sc,CW*f.sc,CH*f.sc);g.restore();
  if(f.stone){g.fillStyle=`rgba(255,120,60,${0.7+0.2*Math.sin(S.time*5)})`;g.fillRect(Math.round(X+h.f*8-2),Math.round(Y-24),4,4);}}}
function followerLights(cam){for(const f of followers()){const h=phist[Math.max(0,phist.length-1-f.lag)];if(!h)continue;const X=h.x+P.w/2-cam.x,Y=h.y-cam.y+8;
  if(f.stone)light(X,Y,150,'rgba(255,140,80,A)');else if(f.glow)light(X,Y,34,`rgba(${f.glow},A)`);}}

/* ---------- 장면 ---------- */
function startCh7(){const c7=S.c7;c7.started=true;c7.stage='salt';S.state='chcard';S.c4.cardT=0;S.c4.card={t1:'1부 「만기」 · 7장',t2:'소금과 열'};
  S.c4.afterCard=()=>scene([['','',['살구등의 반딧족 아이 미루가 짐을 싸서 따라나섰다. 셋이 된 일행은 벨라 숲에서 동쪽으로 사흘을 걸어 하란 소금밭에 닿았다.','카논은 고원 위에 있고, 정문으로 가는 길은 장부원 추심관들이 지킨다. 그런데 하란 소금밭 아래에는 땅속으로 카논까지 이어지는 다른 길이 있다고 했다.']],
    ['seon','세온','(하란이 가까워질수록 발밑의 색이 바뀌었다. 땅을 덮은 건 소금이다. 약한 햇빛을 땅이 몇 번씩 되비춰서, 세온은 눈을 가늘게 뜨고 걸었다.)'],
    ['miru','미루',['돈 주고 빛을 살 필요가 없겠어요. 여기선 공짜로 너무 많이 줘서 머리가 아프네요.','(브란을 흘끔 본다.) 그런데 아저씨, 카논 잡용 서기 월급이 등잔표 몇 장인지 알아요?']],
    ['bran','브란','잡용 서기가 아니라 5급 서기야.']],()=>hint('haran','동쪽으로 · 거울 염호를 지나 소금밭 한가운데의 검은 구멍'));}
function lakeScene(){S.c7.lakeSeen=true;
  scene([['seon','세온','(거울 염호다. 발목도 잠기지 않는 얕은 물이 하늘을 통째로 비춘다. 발밑의 뒤집힌 하늘 북쪽 끝에, 오르마에서 본 그 둥근 형체가 어렴풋이 보인다.)'],
    ['miru','미루',['크론족은 이 호수를 하늘의 눈물이라고 불러요. 처음 해가 떴을 때 얼음이 울었다는 이야기, 들어 봤어요?','그럼 크론족이 해를 \'손님\'이라고 부르는 것도요?']],
    ['bran','브란','(브란은 대답하지 않았다. 미루도 더 캐묻지 않았다.)']]);}
function goramScene(){S.c7.goram=true;
  scene([['goram','???',['(소금밭 가운데 네모난 구멍에서 누군가 올라온다. 브란보다 머리 하나는 크고, 현무암처럼 거친 회색 피부의 갈라진 틈마다 숯불 같은 붉은 빛이 비친다. 크론족이다.)','추심관이 왔군. 남의 빛을 오래 만지는 사람들은 손끝이 뜨거워. 너는 요즘 더 뜨거워졌고, 등롱급.']],
    ['goram','???','반딧족도 있네. 몸빛이 왜 그렇게 약해졌어? …(세온 앞에서 웃음이 멈춘다.) 이상한데. 뜨겁지도 차갑지도 않아. 아니, 열이 있기는 해. 그런데 이건 땅에서 올라오는 열이 아니군.'],
    ['miru','미루','(세온의 소매를 당기며 속삭인다.) 크론족이에요. 소금밭 밑 땅속 도시 고르딘에 살아요. 시력이 약한 대신 열이랑 발소리로 상대를 알아본대요. 빛을 빌리지 않아서 장부에도 없는 사람들이에요.'],
    ['goram','고람','(웃음소리가 소금밭을 울린다.) 장로님께 보여 드려야겠어. 예순 해 만에 이런 손님은 처음이네. 난 고람이다. 고르딘에서 열석을 나르고 돌을 깨지. 따라와. 계단이 꽤 길어.']],()=>{toast('노역자의 계단이 열렸다',2.6);save();});}
function stairScene(){S.c7.stairSeen=true;
  scene([['goram','고람',['빌린 빛은 넣어 둬. 이 계단에서만큼은.','(허리에서 주먹만 한 검은 돌을 꺼내 두 손으로 감싼다. 틈새가 붉게 빛난다. 열석이다. 등잔만큼 밝지는 않아도 몇 걸음 밖에서 온기가 느껴진다.)','벽에 새겨진 건 전부 이름이야. 우리는 눈보다 손으로 글을 읽거든. 여기는 둥근머리 가르, 차광력 712년. 이 한 칸을 파는 데 일 년을 썼어.']],
    ['goram','고람','412년부터 871년까지 팠다. 장부원은 우리를 계약 밖 사람이라 불렀어. 일곱 등지기의 피가 없으니까 빚도 없고, 장부에 이름도 없고, 따라서 권리도 없다는 거지. 이름을 적어 주지 않으니 여기에 직접 새겼어. 계단 삼천 칸에.'],
    ['bran','브란','…그게 장부원 법이었어. 계약 밖 존재는 장부의 권리를 가질 수 없다. 서기 시험 첫 문제야.'],
    ['goram','고람','우리도 그 문장 외워. 사백오십구 년 동안 들었거든. 여기 적힌 사람들은 빛을 빌린 적이 없어. 그 빛을 들고 이 길을 지나는 게 실례라는 뜻이다.']],()=>hint('stair','벽의 자국 앞에서 ↑ · 손을 대 보자 · 이 계단에서는 스킬과 청구를 쓸 수 없다'));}
function readMark(mk){const c7=S.c7;if(mk.rest){if(c7.restDone){talk('goram','고람',['우리 할아버지 이름은 이천백사십 번째 칸에 있어. 할아버지는 쉬는 걸 좋아하셨다는데, 계단 파는 일을 하면서 그랬으니 얼마나 힘드셨겠어.']);return;}c7.restDone=true;c7.read[mk.id]=1;
    scene([['goram','고람','(이천백사십 번째 칸의 자국에 이마를 대고 한참 서 있다. 소리 없는 인사가 길게 이어진다.)'],
      ['goram','고람',['우리 할아버지들은 해를 손님이라고 했어. 어느 날 손님이 찾아와 얼음으로 된 지붕을 녹였대. 지상 사람들에게는 빛을 빌려줬지만 우리에게는 주지 않았지. 지붕만 가져갔어.','그래도 손님은 손님이니까, 오면 맞이하고 떠나면 함께 슬퍼하는 게 고르딘 예의야.']],
      ['seon','세온','떠난다고요? 해가?'],['goram','고람','너희 말로도 만기가 오잖아.']],()=>{for(const id in C){C[id].hp=C[id].st.hpMax;}toast('쉬었다 · HP 회복',2);});return;}
  if(!c7.read[mk.id]){c7.read[mk.id]=1;if(qActive('q13')&&qProgress('q13')>=5)toast('퀘스트 「계단의 이름」 완료 조건 달성 · 고람에게 가자',3);}
  talk('seon','세온',['(손바닥을 대 본다. 차갑다.)',(mk.id==='m4'?'':'고람이 대신 읽는다. "')+mk.name+(mk.id==='m4'?'':'"')]);}
function gordinScene(){S.c7.gordinSeen=true;
  scene([['seon','세온','(계단 삼천 칸이 끝나자 거대한 붉은 동굴이 펼쳐진다. 바닥에서 솟은 돌기둥마다 집이 파여 있고, 창에서는 열석의 붉은 빛이 흐른다. 동굴 전체가 수천 개의 화로로 숨 쉬는 것 같다. 이마에 땀이 맺힌다.)'],
    ['miru','미루','여긴 빛을 세는 사람이 없네요. 이렇게 밝은데도.'],
    ['goram','고람','빛이 아니라 열이니까. 열은 세지 않아. 나누지. 장로님 집은 동굴 가장 안쪽, 지열이 솟는 틈 위에 있어.']],()=>hint('gordin','고르딘에서는 광이 빨리 찬다 · 동굴 오른쪽 끝의 장로에게'));}
function elderScene(){const c7=S.c7;c7.elderTalk=true;P.cur='seon';
  scene([['goram','고람','바위목 우르둔 장로님이야. 노역자의 계단을 마지막으로 판 분이지. 871년에 마지막 칸을 팠고, 지금 이백여든 살이야.'],
    ['urdun','바위목 우르둔',['(뜨거운 손이 이마와 뺨, 목을 차례로 더듬다가 세온의 왼손 위에 겹친다.)','얼음 지붕이 녹던 날을 우리 조상들은 기억해. 그날의 열이 손에서 손으로 전해졌다. 땅속에서 나는 열과 달랐지. 위에서 내려와 얼음을 녹인 열이었어. …네 안에 그 열이 있다.']],
    ['urdun','바위목 우르둔','이 아이에게는 손님이 천 년 전에 처음 왔을 때의 열이 남아 있어. 지금 해는 지치고 늙었지만, 이건 빛을 빌려주기 전의 해와 같아.'],
    ['miru','미루','빌려주기 전의 해라니요?'],
    ['urdun','바위목 우르둔','장부를 거쳐 빌린 빛은 아주 조금씩 식어. 천 년이 쌓이니 지상의 빛도 예전보다 차가워졌지. 그런데 이 아이의 열은 장부를 지나지 않았어. 마치 손님이 직접 건넨 것처럼.'],
    ['haga','불주먹 하가',['그렇다면 손님에게 돌려주면 되겠군.','해가 사라지면 얼음이 다시 지상까지 내려와. 빚진 사람들은 사라지고 빈 땅이 남겠지. 우리는 사백오십구 년 동안 그 땅으로 이어지는 계단을 팠어. 이제 우리가 올라갈 차례 아닌가?']],
    ['urdun','바위목 우르둔','하가.'],
    ['haga','불주먹 하가','저 추심관과 빛을 먹고사는 반딧족, 거기다 해의 열을 가진 아이까지. 만기에 무슨 일이 벌어지든 빛을 빌린 사람들이 갚을 일이다. 고르딘은 빚이 없으니 끼어들 이유도 없어.'],
    ['urdun','바위목 우르둔','빚이 없다고 영향을 받지 않는 건 아니야. 처음 얼음이 녹을 때도 우리는 아무것도 빌리지 않았지만 지붕을 잃었지. 이번에도 함께 겪게 될 거야. …고람. 열석길을 안내해. 카논 바로 밑까지 데려다줘.'],
    ['haga','불주먹 하가','(하가가 입을 열려다 장로의 침묵 앞에서 돌아선다. 달아오른 주먹이 문간 바위를 스쳐 검게 그을린 자국을 남긴다.)'],
    ['goram','고람','처음 봤을 땐 재미있는 손님 정도로 생각했어. 내 예상보다 훨씬 큰일이군.']],()=>{c7.elder=true;c7.scorch=true;toast('열석길이 열렸다 · 동굴 북쪽 벽',2.6);save();});}
function posterScene(){const c7=S.c7;c7.poster=true;
  scene([['','',['열석길 중간 쉼터. 크론족이 삼백 년에 걸쳐 직접 판 장삿길이다. 고르딘의 열석은 이 길로 올라가 카논 아래 동네, 잉크골에서 서기들에게 넘어간다. 카논에서 막 내려온 크론족 짐꾼 돌귀가 쉬고 있다.']],
    ['dolgwi','돌귀','(공기를 맡더니 브란 쪽에서 얼굴을 찌푸리고, 세온 앞에서 한참 멈춘다.) ……소문 속 아이가 얘야?'],
    ['dolgwi','돌귀','잉크골 벽마다 붙어 있었어. 난 글을 못 읽지만 사람들이 등잔표 천 장이라고 떠들더군. 혹시나 해서 한 장 떼어 왔지.'],
    ['seon','세온',['(공고 위쪽에 펼친 장부와 일곱 개의 등잔, 장부원 문장이 찍혀 있다. 그 아래 눈은 지나치게 크고 턱은 가는 얼굴. 한참 보고서야 세온은 자기 얼굴이라는 걸 알았다.)','"장부원 공고. 차광력 999년 가을. 루센 첫 등대에서 붉은 종을 울린 청구자: 세온, 열여덟 살. 장부 이상 거래자."','"살아 있는 상태로, 상처 없이 카논 원장실에 인도할 것. 사례금은 등잔표 일천 장. 동행 중인 3급 추심관 브란의 연행 임무는 해제한다. 발견 즉시 카논 추심청에 출두할 것. — 장부원 대서기"']],
    ['miru','미루','천 장이면 살구등 마을 전체가 열흘은 쓰겠어요.'],
    ['goram','고람','고르딘이 열석을 한 해 팔아 버는 돈이야. 세온, 너 정말 비싸구나.'],
    ['bran','브란',['공고 날짜는 언제지?','…돌귀 말로는 붙은 지 나흘. 우리가 오르마를 벗어난 다음 날이야. 사르가 \'아이와 추심관이 그늘이 됐다\'는 신호를 보낸 다음 날. 카논도 그 신호를 읽었겠지. 그런데도 살아 있는 채로 데려오라는 공고를 냈어. 신호를 믿지 않은 건지, 애초에 믿을 필요가 없었던 건지.']],
    ['bran','브란','내가 열두 해 동안 사람들을 데려간 곳은 언제나 추심청이었어. 환광형을 받을 사람도 거길 거쳐. 그런데 원장실에는 죄수든 손님이든 사람을 들이지 않아. 대서기와 대원장만 있는 곳이야. …그 방에 들어가는 건 장부뿐이야.'],
    ['seon','세온','(세온은 공고를 원래 접힌 선대로 접어 품에 넣었다. 사르가 준 붉은 갈대 옆이었다.)']],()=>{addItem('poster',1);later(1,finishCh7);});}
function finishCh7(){const c7=S.c7;c7.done=true;c7.stage='done';gainXP(7000);S.coins+=3000;addItem('rockbread',10);for(const id in C)C[id].spFree+=1;
  logMsg('7장 완료 · 광닢 3000 · 돌빵 10 · SP +1 (두 사람 모두)','#ffe08a');
  S.chEnd={t1:'1부 「만기」 · 7장',t2:'소금과 열',sub:'천 번째 동지까지 여든다섯 날. 열석길의 끝, 머리 위 어딘가에 카논이 있었다.',info:'Lv '+S.lv+' · 장부원 공고를 품에 넣었다 · 열석길에서 계속 사냥할 수 있다',btn:'계속 (Enter)',next:null};
  S.state='chend';S.c4.cardT=0;save();}

/* ---------- NPC · 상호작용 ---------- */
const _npcTalk2=npcTalk;npcTalk=function(id){const c7=S.c7;
  if(id==='urdun'&&!c7.elderTalk){elderScene();return;}
  if(id==='kron'&&M.id==='gordin'&&!npcQuestState('kron')){talk('kron','크론족',['(손바닥을 내민다. 맞대자 열이 섞였다가 갈라진다. 차가운 쪽이 조금 더 따뜻해진다.)'],[{label:'열석 상점',fn:()=>{S.shopList=SHOP_GORDIN;S.win='shop';}},{label:'그만두기',fn:()=>{}}]);return;}
  const qs=npcQuestState(id);
  if(['goram','urdun','haga','dolgwi','kron','saltm'].includes(id)&&!qs){const L={goram:'계단 파는 사람이 쉬는 걸 좋아하면 얼마나 괴로웠겠냐.',urdun:'(돌이 된 눈꺼풀. 틈에서 올라오는 열이 장로를 붉게 물들인다.)',haga:'우리는 빚이 없다.',
      dolgwi:'카논에서 어제 밤에 내려왔다. 서기들은 열석이 어디서 오는지 묻지 않는다.',kron:'(바닥에 침을 뱉는다. 브란 쪽을 향해.)',saltm:'소금값이 오르는 이유요? 저 반딧족 아가씨한테 물어봐요.'}[id];talk(id,NPCNAME[id],[L]);return;}
  _npcTalk2(id);};
const _nearThings0=nearThings;nearThings=function(){const b=_nearThings0();if(M.marks){const cx=P.x+P.w/2,cy=P.y+P.h/2;for(const mk of M.marks){const d=Math.hypot(mk.c*TS+8-cx,mk.r*TS+8-cy);if(d<26&&(!b||d<Math.hypot(b.x-cx,b.y-cy)))return {k:'mark',mk,x:mk.c*TS+8,y:mk.r*TS+8};}}return b;};
const _useThing0=useThing;useThing=function(it){if(it.k==='mark'){readMark(it.mk);return;}_useThing0(it);};

function ch7Pre(dt){const c7=S.c7;if(!c7)return false;updateFollow();
  /* 포스터 장면 뒤 1초 사이에 맵이 바뀌거나 그때 저장된 것을 불러오면 7장이 끝나지 않는다 → 바로 마무리 */
  if(c7.poster&&!c7.done&&S.state==='play'&&!tq.some(q=>q.fn===finishCh7)){finishCh7();return true;}
  if(M.id==='stair'&&!c7.done){for(const k of ['sk1','sk2','sk3','sk4','claim'])if(pressed[k]){pressed[k]=false;if(c7.lightWarn<=0){toast('"여기선 빌린 빛 켜지 마라. 계단이 싫어한다."',2.2);c7.lightWarn=2.5;}}}
  if(M.id==='haran'&&!c7.started&&S.state==='play'){startCh7();return true;}
  if(M.id==='haran'&&!c7.lakeSeen&&P.x>M.lake[0]*TS&&P.x<M.lake[1]*TS&&S.state==='play'){lakeScene();return true;}
  if(M.id==='haran'&&!c7.goram&&P.x>110*TS&&S.state==='play'){goramScene();return true;}
  if(M.id==='stair'&&!c7.stairSeen&&S.state==='play'){stairScene();return true;}
  if(M.id==='gordin'&&!c7.gordinSeen&&S.state==='play'){gordinScene();return true;}
  if(M.id==='gordin'&&!c7.elderTalk&&P.x>80*TS&&S.state==='play'){elderScene();return true;}
  if(M.id==='rail'&&!c7.poster&&P.x>M.rest[0]*TS&&S.state==='play'){posterScene();return true;}
  return false;}
function ch7Post(dt){const c7=S.c7;if(!c7)return;if(c7.lightWarn>0)c7.lightWarn-=dt;
  if(M.id==='gordin'){for(const id in C){const ch=C[id];if(ch.D>0)ch.D=Math.max(0,ch.D-4*dt);else ch.L=Math.min(Lmx(ch),ch.L+4*dt);}}
  if(M.id==='rail'&&M.rest)for(const e of enemies)if(!e.gone&&e.x>M.rest[0]*TS-20&&e.x<M.rest[1]*TS+20&&e.state!=='bound'){e.x=e.x<(M.rest[0]+M.rest[1])/2*TS?M.rest[0]*TS-24:M.rest[1]*TS+24;}}

/* ---------- 그리기 ---------- */
function ch7Tiles(th){return th==='haran'?{top:'#ffffff',topLt:'#ffffff',body:'#e4e8ec',bodyLt:'#f4f6f8',bodyDk:'#b8c0c8'}
  :th==='stair'?{top:'#5a5a62',topLt:'#7a7a84',body:'#2e2e34',bodyLt:'#3a3a42',bodyDk:'#18181c'}
  :th==='gordin'||th==='rail'?{top:'#6a4a3e',topLt:'#8a6050',body:'#3a2a26',bodyLt:'#4a3630',bodyDk:'#1e1412'}:null;}
function drawCh7BG(cam){const th=M.theme;if(!['haran','stair','gordin','rail'].includes(th))return false;
  if(th==='haran'){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#c8d8e8');gr.addColorStop(0.7,'#f0f4f8');gr.addColorStop(1,'#ffffff');g.fillStyle=gr;g.fillRect(0,0,W,H);
    g.fillStyle='#fffbe8';g.beginPath();g.arc(110,60,14,0,7);g.fill();g.fillStyle='rgba(255,255,255,0.5)';g.beginPath();g.arc(110,60,26,0,7);g.fill();
    g.strokeStyle='rgba(200,170,90,0.6)';g.beginPath();g.arc(W*0.72,38,14,0,7);g.stroke();
    g.fillStyle='#dce4ea';const yo=Math.round(-cam.y*0.08);for(let X=0;X<W;X++){const hh=10+Math.sin((X+cam.x*0.1)*0.02)*4;g.fillRect(X,H-40+yo-hh,1,hh);}return true;}
  if(th==='stair'){g.fillStyle='#0c0c10';g.fillRect(0,0,W,H);const t=Math.min(1,cam.y/(M.rows*TS-H));g.fillStyle=`rgba(255,255,255,${0.5*(1-t)})`;g.fillRect(W/2-6+(1-t)*0,6,12*(1-t)+1,8*(1-t)+1);
    g.fillStyle=`rgba(255,80,40,${0.3*t})`;g.fillRect(W/2-20,H-10,40,10);return true;}
  const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1a0c08');gr.addColorStop(1,'#3a1a10');g.fillStyle=gr;g.fillRect(0,0,W,H);
  if(th==='gordin'){for(let i=0;i<14;i++){const X=((i*90-cam.x*0.3)%1260+1260)%1260-40;if(X>W+40)continue;const w2=26+h2(i,1)*20;g.fillStyle='#2a1810';g.fillRect(Math.round(X),0,w2,H);
      for(let k=0;k<6;k++){if(h2(i,k)<0.4)continue;g.fillStyle=`rgba(255,${90+k*10},40,${0.5+0.3*Math.sin(S.time*1.5+i+k)})`;g.fillRect(Math.round(X+6),Math.round(20+k*38),6,8);}}}
  else{for(let i=0;i<30;i++){const X=((i*48-cam.x*0.5)%1440+1440)%1440-20;if(X>W+20)continue;g.fillStyle='#24140e';g.fillRect(Math.round(X),0,6,H);}}
  return true;}
function ch7LevelDeco(x,px){const th=M.theme;
  if(th==='haran'){for(let r=1;r<M.rows;r++)for(let c=0;c<M.cols;c++){if(M.grid[r][c]==='#'&&M.grid[r-1][c]!=='#'){const X=c*TS,Y=r*TS;for(let i=0;i<TS;i+=3)if(h2(c*3+i,r)<0.35)px('#f8fbff',X+i,Y-1-(h2(i,c)*2|0),2,1+(h2(i,c)*2|0));}}
    if(M.lake){const Y=27*TS;for(let c=M.lake[0];c<M.lake[1];c++){const X=c*TS;px('#b8d0e4',X,Y-2,TS,4);px('#d8e8f4',X,Y-2,TS,1);if(c%4===0)px('#ffffff',X+4,Y,6,1);}}
    if(M.pit){const X=M.pit.c*TS,Y=27*TS;px('#1a1a20',X-6,Y,30,10);px('#30303a',X-6,Y,30,2);}
    if(M.carts)for(const c of M.carts){const X=c*TS,Y=27*TS;if(SceneryArt.prop(x,'cart',X,Y))continue;px('#6a4a30',X,Y-14,28,10);px('#8a6a44',X,Y-14,28,2);px('#2a1e14',X+4,Y-5,6,6);px('#2a1e14',X+18,Y-5,6,6);px('#ffffff',X+2,Y-18,24,4);}}
  if(th==='stair'&&M.marks){for(let r=0;r<M.rows;r++)for(let c=1;c<M.cols-1;c++){if(M.grid[r][c]!=='.'||h2(c,r)>0.06)continue;px('#24242a',c*TS+4,r*TS+4,6+(h2(r,c)*4|0),2);px('#3a3a42',c*TS+4,r*TS+4,1,2);}
    for(const mk of M.marks){const X=mk.c*TS,Y=mk.r*TS;px('#18181c',X+2,Y+2,12,10);px('#3a3a44',X+3,Y+3,10,8);px('#18181c',X+5,Y+5,6,4);}}
  if(th==='gordin'){if(M.pillars)for(const [c,w] of M.pillars){const X=c*TS,Wd=w*TS,gr=27*TS;px('#3a2a24',X,0,Wd,gr);px('#4e3830',X+4,0,5,gr);
      for(const wy of [gr-60,gr-130,gr-200,gr-280,gr-340])if(wy>20){px('#160c08',X+12,wy,14,12);px('#ff8a3a',X+14,wy+2,10,8);px('#160c08',X+Wd-26,wy+8,14,12);px('#ffb04a',X+Wd-24,wy+10,10,8);}
      px('#160c08',X+Wd/2-9,gr-26,18,26);px('#ff7a2a',X+Wd/2-7,gr-24,14,24);}
    if(M.crack){const X=M.crack.c*TS,Y=(M.crack.r+1)*TS;for(let i=0;i<40;i++)px(i%3?'#ff5a1a':'#ffb04a',X-20+i,Y-1+(i%5===0?1:0),1,2);}
    if(S.c7&&S.c7.scorch)px('#0e0806',84*TS+4,24*TS+2,8,10);}
  if(th==='rail'){for(let r=1;r<M.rows;r++)for(let c=0;c<M.cols;c++){if(M.grid[r][c]==='#'&&M.grid[r-1][c]!=='#'){const X=c*TS,Y=r*TS;px('#8a8a90',X,Y-2,TS,1);px('#8a8a90',X,Y-5,TS,1);if(c%2===0)px('#4a3220',X+2,Y-6,4,6);}}
    for(let i=0;i<6;i++){const c=12+i*24,r=27-Math.floor(c/30);const X=c*TS,Y=r*TS;if(SceneryArt.prop(x,'cart',X,Y))continue;px('#5a3a26',X,Y-22,30,14);px('#ff7a3a',X+3,Y-24,24,4);px('#2a1a10',X+4,Y-9,6,6);px('#2a1a10',X+20,Y-9,6,6);}
    if(M.rest){const X=M.rest[0]*TS,Y=(27-2)*TS;px('#2a1a12',X,Y-60,(M.rest[1]-M.rest[0])*TS,4);px('#ff8a3a',(M.rest[0]+6)*TS,Y-14,10,6);}}}
function drawCh7Things(cam){if(M.lake){const X0=M.lake[0]*TS-cam.x,Y=27*TS-cam.y,Wd=(M.lake[1]-M.lake[0])*TS;g.fillStyle='rgba(200,170,90,0.5)';g.beginPath();g.ellipse(W*0.72*1+0,Y+8,6,2,0,0,7);
    const rx=W*0.72;if(rx>X0&&rx<X0+Wd){g.strokeStyle='rgba(200,170,90,0.7)';g.beginPath();g.ellipse(rx,Y+1,10,1.5,0,0,7);g.stroke();}}}
function ch7Lights(cam){if(M.id==='gordin'){if(M.pillars)for(const [c,w] of M.pillars)for(const k of [1,2,3])light(c*TS+w*TS/2-cam.x,(27-k*5)*TS-cam.y,80,'rgba(255,120,60,A)');if(M.crack)light(M.crack.c*TS-cam.x,M.crack.r*TS-cam.y,120,'rgba(255,110,50,A)');}
  if(M.id==='rail'){for(let i=0;i<6;i++){const c=12+i*24,r=27-Math.floor(c/30);light(c*TS+15-cam.x,r*TS-24-cam.y,70,'rgba(255,130,60,A)');}if(M.rest)light((M.rest[0]+6)*TS-cam.x,24*TS-cam.y,120,'rgba(255,140,70,A)');}
  if(M.id==='stair'&&M.marks)for(const mk of M.marks)if(S.c7.read[mk.id])light(mk.c*TS+8-cam.x,mk.r*TS+8-cam.y,26,'rgba(255,150,90,A)');}
