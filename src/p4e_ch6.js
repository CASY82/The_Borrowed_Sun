/* =====================================================================
   1부 6장 「살구등」 — 벨라 숲 · 이끼족 모모 · 살구등 마을 · 미루 · 천년목 · 세라핀
   ===================================================================== */
function newC6(){return {started:false,stage:'',mossMet:false,momoGreen:false,branBridge:false,serafin:false,done:false};}
const _reset2=reset;reset=function(){_reset2();S.c6=newC6();};

/* ---------- 아이템 ---------- */
Object.assign(ITEMS,{
  sap:{name:'저광 수액',type:'etc',icon:'crystal',color:['#c8fcff','#5ac8e0','#1e5a70'],sell:14,desc:'저광목 껍질 아래에서 흐르는 빛. 반딧 상회가 사 간다'},
  mossleaf:{name:'노래 이끼',type:'etc',icon:'herb',color:['#c8f0a0','#6ab04a','#2e5e1e'],sell:10,desc:'녹틸 등에 붙어 있던 이끼. 귀에 대면 느린 소리가 난다'},
  sapvial:{name:'저광 수액병',type:'use',icon:'potion',color:['#d8fcff','#5ac8e0','#1e5a70'],heal:{hp:260},price:140,desc:'HP를 260 회복한다'},
  hook4:{name:'저광목 갈고리',type:'equip',slot:'weapon',who:'seon',icon:'hook',stats:{atk:46,dex:4,int:2},price:5200,reqLv:14,desc:'저광목 가지를 감아 손잡이가 은은히 빛난다'},
  chain3:{name:'반딧 상회 사슬',type:'equip',slot:'weapon',who:'bran',icon:'chain',stats:{atk:48,str:4},price:5200,reqLv:14,desc:'상회 금고 문에 걸던 사슬'},
  hat3:{name:'반딧 두건',type:'equip',slot:'hat',who:'any',icon:'hat',color:['#ffd8a0','#d89a52','#7a4a1e'],stats:{def:10,hp:60,luk:3},price:2800,reqLv:13,desc:'살구빛 실로 짠 두건'},
  coat3:{name:'저광 망토',type:'equip',slot:'coat',who:'any',icon:'coat',color:['#8ae0f0','#3a8aa8','#16405a'],stats:{def:22,hp:110,int:3},price:4600,reqLv:14,desc:'밤에는 안감이 푸르게 빛난다'},
  ring3:{name:'손등 반지',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#ffe8b0','#e0a040','#7a4a10'],stats:{dex:4,luk:5},price:3000,reqLv:13,desc:'손등 인사를 할 때 빛이 한 번 더 밝아진다'}
});
const SHOP_SALGU=['hp2','mp2','sapvial','hat3','coat3','ring3','hook4','chain3'];

/* ---------- 몬스터 ---------- */
Object.assign(MV,{mossb:{b:['#3e5a4e','#26403a','#142622'],rim:'#8ad8a8',glow:'#e8ffd0',leg:'#0e1a16'},
  cyan:{b:['#2e5a7a','#1c3a54','#0e2034'],rim:'#7ae8ff',glow:'#c8fcff',leg:'#0a1624'}});
Object.assign(MOBS,{
  moth:{name:'빛나방',lv:13,hp:380,atk:40,xp:110,coin:[50,80],vk:'moth',s:1,bw:22,bh:16,spd:70,fly:true,
    drops:[['sap',0.6],['mp2',0.06],['sapvial',0.04],['hat3',0.01],['ring3',0.008]]},
  fnoct:{name:'이끼 녹틸',lv:14,hp:560,atk:46,xp:140,coin:[60,96],vk:'mossb',s:1.15,spd:44,
    drops:[['mossleaf',0.55],['sap',0.3],['hp2',0.08],['coat3',0.01],['hook4',0.008],['chain3',0.008]]},
  cnoct:{name:'저광 녹틸',lv:16,hp:820,atk:55,xp:210,coin:[80,130],vk:'cyan',s:1.3,spd:50,drain:10,
    drops:[['sap',0.7],['sapvial',0.08],['mp2',0.08],['coat3',0.014],['hook4',0.012],['chain3',0.012]]}
});
function mothFrame(kind,fi){const w=34,h=30,c=mkC(w,h),x=c.getContext('2d');const px=(col,a,b,ww,hh)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.max(1,Math.round(ww||1)),Math.max(1,Math.round(hh||1)));};
  const cx=17,cy=14,flap=kind==='bound'?0:[0,2,4,2][fi%4];const wc=['#c8f4ff','#7ad0e8','#3a7a9a'],pk='#ffb8d8';
  if(kind!=='bound'){for(const d of [-1,1]){for(let i=0;i<9;i++){const ww=9-Math.abs(i-4)*1.6;px(i<3?wc[0]:wc[1],cx+d*(3+ww/2)-ww/2,cy-8+flap+i,ww,1);}
      for(let i=0;i<6;i++){const ww=6-Math.abs(i-2.5)*1.6;px(wc[1],cx+d*(3+ww/2)-ww/2,cy+1-flap/2+i,ww,1);}px(pk,cx+d*7-1,cy-5+flap,2,2);px('#ffffff',cx+d*6-1,cy-4+flap,1,1);}}
  else{px(wc[2],cx-9,cy+6,18,3);px(wc[1],cx-8,cy+5,16,1);}
  const by=kind==='bound'?cy+3:cy-4;px('#3a3048',cx-3,by,6,10);px('#5a4a6a',cx-2,by,4,9);px('#2a2234',cx-3,by+3,6,1);px('#2a2234',cx-3,by+6,6,1);
  px('#3a3048',cx-2,by-2,1,2);px('#3a3048',cx+1,by-2,1,2);px('#c8fcff',cx-3,by-3,1,1);px('#c8fcff',cx+2,by-3,1,1);
  if(kind==='bound'){px('#ffffff',cx-2,by+2,1,1);px('#ffffff',cx+1,by+2,1,1);}else if(kind==='tele'){px('#ffffff',cx-3,by+1,2,2);px('#ffffff',cx+1,by+1,2,2);px('#141020',cx-3,by+1,2,1);px('#141020',cx+1,by+1,2,1);}
  else{px('#ffffff',cx-3,by+1,2,3);px('#ffffff',cx+1,by+1,2,3);px('#141020',cx-3,by+2,1,2);px('#141020',cx+1,by+2,1,2);}
  return outlineC(c,'#0c0a14');}
function mossOver(c,s){const x=c.getContext('2d');const id=x.getImageData(0,0,c.width,c.height).data;
  for(let X=2;X<c.width-2;X+=2){let top=-1;for(let Y=0;Y<c.height;Y++){if(id[(Y*c.width+X)*4+3]>0){top=Y;break;}}if(top<0||top>c.height*0.7)continue;
    x.fillStyle=h2(X,3)<0.5?'#5aa86a':'#3e8a52';x.fillRect(X,top+1,2,2);if(h2(X,4)<0.3){x.fillStyle='#9ae08a';x.fillRect(X,top-1,1,2);x.fillRect(X+1,top-2,1,1);}}
  return c;}
const _blobFrame2=blobFrame;blobFrame=function(vk,kind,fi,s){if(vk==='moth')return mothFrame(kind,fi);const c=_blobFrame2(vk,kind,fi,s);return vk==='mossb'?mossOver(c,s):c;};
function updateFly(e,dt){if(!e.home){e.home={x:e.x,y:e.y};e.ph=Math.random()*6;}
  e.flash-=dt;e.hpShow=Math.max(0,e.hpShow-dt);e.cd-=dt;const cx=P.x+P.w/2,cy=P.y+P.h/2,ex=e.x+e.w/2,ey=e.y+e.h/2,dist=Math.hypot(cx-ex,cy-ey);
  if(e.stun>0){e.stun-=dt;e.vx*=0.85;e.vy*=0.85;}
  else if(e.state==='tele'){e.t-=dt;e.vx*=0.8;e.vy*=0.8;if(e.t<=0){e.state='leap';e.t=0.5;const d=Math.max(1,dist);e.vx=(cx-ex)/d*230;e.vy=(cy-ey)/d*230;}}
  else if(e.state==='leap'){e.t-=dt;if(e.t<=0||e.hitWall){e.state='walk';e.cd=2;}}
  else{const aggro=(e.hpShow>0||dist<110)&&S.state==='play';let tx,ty;
    if(aggro){tx=cx;ty=cy-24;if(dist<80&&e.cd<=0){e.state='tele';e.t=0.4;}}else{tx=e.home.x+Math.sin(S.time*0.7+e.ph)*40;ty=e.home.y+Math.sin(S.time*1.3+e.ph)*12;}
    const sp=aggro?e.d.spd:40;e.vx+=(clamp(tx-ex,-sp,sp)-e.vx)*dt*3;e.vy+=(clamp(ty-ey,-sp,sp)-e.vy)*dt*3;e.face=sign(cx-ex)||1;}
  moveX(e,e.vx*dt);const vy=e.vy;moveY(e,vy*dt,true);
  if(overlap(P,e))hurtPlayer(e.d.atk,ex);}
const _updateMob3=updateMob;updateMob=function(e,dt){if(e.d.fly&&e.state!=='bound'){updateFly(e,dt);return;}_updateMob3(e,dt);};

/* ---------- 사람들 ---------- */
Object.assign(LOOK,{
  miru:{kind:'miru',hs:'braids',skin:['#fff0e0','#f0c8a8','#b88a6a'],hair:['#ffc08a','#e8945a','#a85a30'],eye:'#4a2a18',coat:['#a8c8b8','#7a9a8a','#4a6a5a'],scarf:['#e8945a','#c86a3a','#7a3a1a'],
    pants:['#8a6a4a','#6a4e34','#3e2c1c'],boot:['#5a4030','#3e2a1e','#221610'],ink:true},
  nono:{kind:'nono',hs:'bart',skin:['#fff4d8','#f0d0a0','#b89060'],hair:['#e8c070','#b88a40','#6a4a18'],eye:'#4a3018',coat:['#d8a050','#a87028','#5a3a10'],scarf:['#f0d088','#c8a058','#7a5a20'],
    pants:['#6a5a3a','#4e4026','#2e2614'],boot:['#4a3a2a','#32261a','#1e160e'],wide:2},
  vend:{kind:'vend',hs:'nel',skin:['#e8fcff','#b8e0f0','#7aa8c0'],hair:['#4a7a9a','#305a7a','#1a3a52'],eye:'#1a3040',coat:['#5a9ab8','#3a7a98','#1e4a68'],scarf:['#8ad0e8','#5aa8c8','#2a6a8a'],
    pants:['#4a5a6a','#34404e','#1e2630'],boot:['#3a3a4a','#26262e','#16161c'],skirt:true},
  serafin:{kind:'serafin',hs:'bob',skin:['#f0d4bc','#cca088','#946a54'],hair:['#2a2830','#18161e','#0a0a10'],eye:'#1a1418',coat:['#8a8a90','#66666e','#40404a'],scarf:['#77777e','#55555c','#33333a'],
    pants:['#4a4a52','#34343a','#202026'],boot:['#2a2a30','#1a1a20','#0e0e12'],band:false}
});
Object.assign(NPCNAME,{miru:'미루',nono:'노노',vend:'수액 장수',serafin:'세라핀',momo:'모모',moss:'이끼족',par:'파르'});
const MOSS_FR={};
function mossFrames(id){const green=id==='momo'?S.c6&&S.c6.momoGreen:id!=='moss'||true;const key=id+(id==='momo'?(S.c6&&S.c6.momoGreen?'g':'b'):'');if(MOSS_FR[key])return MOSS_FR[key];
  const F={};const big=id==='momo'||id==='par';const wither=id==='momo'?!(S.c6&&S.c6.momoGreen):id==='moss';
  for(let i=0;i<4;i++){const c=mkC(CW,CH),x=c.getContext('2d');const px=(col,a,b,ww,hh)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.max(1,Math.round(ww||1)),Math.max(1,Math.round(hh||1)));};
    const disc=(cx,cy,r,col)=>{x.fillStyle=col;for(let dy=-r;dy<=r;dy++){const w=Math.floor(Math.sqrt(r*r-dy*dy+.5));x.fillRect(cx-w,cy+dy,w*2+1,1);}};
    const bob=i>=2?1:0,G=CGY,cx=CGX,r=big?8:6,hy=G-r-2+bob;
    px('#5a4a3a',cx-r+1,G-3,r*2-2,3);disc(cx,hy,r,'#6a5a48');disc(cx,hy-1,r-1,'#8a7a60');
    for(let k=0;k<r*2;k+=2){px(h2(k,i)<0.5?'#4e8a4a':'#6ab05a',cx-r+k,hy-r+1+Math.abs(k-r)/3,2,2);}
    const lc=wither?['#b08a52','#8a6a3a']:['#8ae06a','#4ea84a'];const nl=big?5:3;
    for(let k=0;k<nl;k++){const lx=cx+r-2+k%2*3,ly=hy-r-2+k*2-(i%2&&!wither?1:0);px(lc[0],lx,ly,4,2);px(lc[1],lx+1,ly+1,3,1);px(wither?'#6a4a2a':'#2e6a2a',lx-1,ly+1,1,1);}
    px('#1a1410',cx-4,hy,2,3);px('#1a1410',cx+1,hy,2,3);px('#e8f4ff',cx-4,hy,1,1);px('#e8f4ff',cx+1,hy,1,1);
    if(i===3){px('#8a7a60',cx-4,hy,2,2);px('#8a7a60',cx+1,hy,2,2);}
    F['idle'+i]=outlineC(c,'#1a140e');}
  F.cast=F.idle0;return MOSS_FR[key]=F;}
const _frames0=frames;frames=function(id){if(id==='momo'||id==='moss'||id==='par')return mossFrames(id);return _frames0(id);};

/* ---------- 퀘스트 ---------- */
Object.assign(QUESTS,{
  q9:{name:'이끼족 장부',npc:'miru',need:{type:'item',item:'sap',n:15},reward:{xp:1600,coin:800,items:[['ring3',1]]},
    start:'이끼족 장부요. 제가 조금씩 갚고 있어요. 숲 나방이랑 녹틸한테서 저광 수액이 나오거든요. 열다섯 병만 모아 주면 상회에 팔아서 파르네 빚을 한 줄 지울 수 있어요.',
    prog:'열다섯 병이에요. 세는 건 제가 잘해요.',done:'한 줄 지웠어요. 파르는 이번 겨울엔 사엘에 안 불려 가요. 이건 손등 반지예요. 제 거 말고 가문 거.'},
  q10:{name:'저광목 나방',npc:'nono',need:{type:'harvest',n:25},reward:{xp:2200,coin:1400,items:[['hat3',1],['sapvial',5]]},
    start:'원래 손님이랑은 손등 인사로 값을 정하는데, 추심관이랑 같이 다니는 분한텐 빛을 보여 드릴 수가 없어요. 그러니 값 대신 일로 받을게요. 숲 나방들이 저광목 빛을 빨아먹어서 맡긴 빛이 줄어들어요. 스물다섯 마리만 거둬 줘요.',
    prog:'아직 장부가 비어요. 나방은 빛을 보면 달려들어요.',done:'저광목 장부가 맞아떨어지네. 고마워요. 손등 인사는… 저 추심관 아저씨가 안 볼 때 해요.'},
  q11:{name:'해의 노래',npc:'par',need:{type:'item',item:'mossleaf',n:10},reward:{xp:2000,coin:300,sp:1,items:[['sapvial',10]]},
    start:'노래, 이끼가, 녹틸, 등에, 붙어, 갔어. 노래를, 잊으면, 해가, 안 와. 열, 장만, 찾아, 줘.',
    prog:'느리게, 해도, 돼. 우리는, 느려.',done:'노래가, 돌아왔어. 모모가, 기뻐할, 거야.'}
});

/* ---------- 맵 ---------- */
(function(){let m;
  MAPS.hilltop.portals.push({c:2,r:18,to:'bela1',hidden:()=>!(S.c5&&S.c5.done),label:'북쪽 · 벨라 숲 (6장)'});
  /* 벨라 숲 */
  m=mkMap('bela1','벨라 숲',120,30,'bela');m.bright=0.28;solid(m,0,0,0,29);solid(m,119,0,119,29);solid(m,1,27,118,29);
  solid(m,40,25,46,26);solid(m,80,24,88,26);
  [[22,36],[52,70],[94,112]].forEach(([a,b])=>plat(m,a,b,23));[[30,48],[64,84]].forEach(([a,b])=>plat(m,a,b,19));[[44,60],[90,104]].forEach(([a,b])=>plat(m,a,b,15));
  climb(m,24,23,26);climb(m,58,23,26,'H');climb(m,98,23,26);climb(m,34,19,22);climb(m,66,19,22);climb(m,48,15,18,'H');climb(m,94,15,22);
  m.portals=[{c:2,r:26,to:'hilltop',label:'오르마'},{c:117,r:26,to:'salgu',label:'살구등'}];
  m.npcs=[{id:'moss',c:9,r:26,sc:0.9},{id:'moss',c:11,r:26,sc:0.8},{id:'momo',c:13,r:26,show:()=>!['room','momo','night','done'].includes(S.c6.stage)},{id:'par',c:15,r:26},{id:'moss',c:17,r:26,sc:0.85}];
  m.spawns=[[30,26,'moth'],[50,24,'moth'],[66,26,'fnoct'],[76,25,'moth'],[100,26,'fnoct'],[110,26,'moth'],[28,22,'fnoct'],[60,22,'moth'],[104,22,'fnoct'],
    [38,18,'moth'],[74,18,'fnoct'],[52,14,'moth'],[96,14,'moth'],[86,23,'fnoct']].map(([c,r,mob])=>({c,r,mob}));
  m.trees=[6,20,38,62,78,92,108,116];MAPS.bela1=m;
  /* 살구등 마을 */
  m=mkMap('salgu','살구등',92,34,'salgu');m.bright=0.32;m.safe=true;solid(m,0,0,0,33);solid(m,91,0,91,33);solid(m,1,31,90,33);
  m.trunks=[[14,6],[36,7],[58,6],[78,6]];
  for(const [c,w] of m.trunks){climb(m,c-1,22,30,'H');climb(m,c+w,14,21,'H');}
  plat(m,8,86,22);plat(m,20,82,14);
  m.portals=[{c:2,r:30,to:'bela1',label:'벨라 숲'},{c:89,r:30,to:'bela2',label:'저광목 숲 깊은 곳'},{c:39,r:30,to:'miru',label:'미루의 집',hidden:()=>!['room','momo','night','done'].includes(S.c6.stage)},
    {c:80,r:13,to:'oldtree',label:'가장 밝은 쪽',hidden:()=>!['night','done'].includes(S.c6.stage)}];
  m.npcs=[{id:'nono',c:24,r:30,glow:'255,210,120'},{id:'vend',c:50,r:30,glow:'140,230,255'},{id:'miru',c:30,r:30,sc:0.82,glow:'255,190,140',show:()=>S.c6.stage==='town'||S.c6.stage==='done'},
    {id:'vend',c:66,r:21,glow:'140,230,255'}];
  m.stalls=[22,48,64];MAPS.salgu=m;
  /* 미루의 집 */
  m=mkMap('miru','미루의 집',26,14,'mirur');m.bright=0.3;m.safe=true;solid(m,0,0,25,1);solid(m,0,0,0,13);solid(m,25,0,25,13);solid(m,1,11,24,13);plat(m,15,23,7);climb(m,14,7,10,'H');
  m.portals=[{c:3,r:10,to:'salgu',label:'살구등'}];
  m.npcs=[{id:'miru',c:12,r:10,sc:0.82,glow:'255,190,140',show:()=>S.c6.stage!=='done'},{id:'momo',c:6,r:10,show:()=>['momo','night'].includes(S.c6.stage)}];MAPS.miru=m;
  /* 저광목 숲 깊은 곳 */
  m=mkMap('bela2','저광목 숲 깊은 곳',100,40,'bela');m.bright=0.24;solid(m,0,0,0,39);solid(m,99,0,99,39);solid(m,1,37,98,39);
  [[33,[[6,30],[44,70],[78,94]]],[28,[[16,40],[56,84]]],[23,[[4,24],[34,60],[70,96]]],[18,[[20,46],[60,80]]],[13,[[8,30],[40,64],[74,92]]]].forEach(([r,l])=>l.forEach(([a,b])=>plat(m,a,b,r)));
  [[10,33,36],[60,33,36,'H'],[86,33,36],[20,28,32],[66,28,32],[22,23,27,'H'],[58,23,27],[90,23,27],[40,18,22],[76,18,22,'H'],[26,13,17],[62,13,17],[78,13,17]].forEach(([c,a,b,t])=>climb(m,c,a,b,t));
  m.portals=[{c:2,r:36,to:'salgu',label:'살구등'}];
  m.spawns=[[20,36,'fnoct'],[44,36,'cnoct'],[70,36,'fnoct'],[90,36,'cnoct'],[14,32,'moth'],[56,32,'cnoct'],[84,32,'moth'],[30,27,'fnoct'],[74,27,'cnoct'],
    [12,22,'moth'],[46,22,'cnoct'],[84,22,'fnoct'],[30,17,'moth'],[70,17,'cnoct'],[18,12,'fnoct'],[52,12,'moth'],[84,12,'cnoct']].map(([c,r,mob])=>({c,r,mob}));
  m.trees=[4,18,34,52,68,84,96];MAPS.bela2=m;
  /* 천년목 빈터 */
  m=mkMap('oldtree','천년목',50,20,'oldtree');m.bright=0.3;m.safe=true;solid(m,0,0,0,19);solid(m,49,0,49,19);solid(m,1,17,48,19);plat(m,31,37,12);climb(m,30,12,16,'H');
  m.portals=[{c:2,r:16,to:'salgu',label:'살구등'}];
  m.npcs=[{id:'serafin',c:22,r:16,show:()=>S.c6.serafin}];m.oldTree={c:25,r:16};MAPS.oldtree=m;
})();

/* ---------- 장면 ---------- */
function startCh6(){const c6=S.c6;c6.started=true;c6.stage='forest';S.state='chcard';S.c4.cardT=0;S.c4.card={t1:'1부 「만기」 · 6장',t2:'살구등'};
  S.c4.afterCard=()=>scene([['','',['들개왕이 거둬진 뒤, 사르는 세온을 루센 불씨에게 넘기지 않았다. 대신 희년회에 거짓 신호를 보냈다. 아이와 추심관은 들개왕에게 당해 그늘이 됐다고.','"등불길로는 가지 마. 벨라 숲을 지나면 반딧족 장사꾼들이 다니는 옆길이 있어." 사르의 말대로, 둘은 북쪽 숲으로 들어섰다.','벨라 숲은 반딧족의 땅이다. 반딧족은 몸에 빛을 담고 사는 작은 사람들이다. 몸빛이 곧 장부라서, 누가 얼마나 가졌는지 서로의 빛을 눈으로 잰다.']],
    ['seon','세온','(벨라 숲은 해가 진 뒤에 모습을 드러냈다. 유리처럼 매끈한 줄기 안쪽에 가느다란 선이 하나씩 켜지더니 가지로 뻗어 푸른 그물을 만든다. 저광목이다. 낮 동안 햇빛을 품었다가 밤에 풀어놓는 나무.)'],
    ['bran','브란',['(외투 깃을 세운다. 제복의 남색 띠가 가려진다. 여기서는 추심관으로 불리고 싶지 않은 사람의 걸음이다.)','반딧족은 추심관을 보면 빛을 숨겨. 빚을 거두러 온 사람 앞에서 가진 걸 보여 줄 사람은 없지. 여기선 띠를 감춘다.']]],()=>hint('bela','벨라 숲에서는 반딧족이 빛을 눈으로 잰다 · 광을 많이 쓰면 빛나방 떼가 몰려온다'));}
function mossScene(){S.c6.mossMet=true;
  scene([['seon','세온','(발밑에서 노래가 흘러나온다. 나무뿌리 사이 이끼 위에, 무릎에도 닿지 않는 작은 생물들이 저광목 뿌리를 향해 잎을 펼치고 있다. 이끼족이다. 그런데 잎은 갈색으로 말라 끝이 안쪽으로 말려 있다.)'],
    ['bran','브란','못 먹어. 이끼족은 해만 먹거든. 저광목 빛은 반딧족이 맡기고 찾아 쓰는 동안 장부를 거친 빛이 됐어. 그런 빛은 이끼족한테는 그냥 밝기만 해.'],
    ['momo','모모',['사람. 해… 갖고 있어?','우리… 해가 필요해. 반딧족이… 해를 판다고 했어. 그런데 값을… 다 못 냈어. 그래서 이제… 안 준대.','남쪽 바다 너머… 사엘. 거기서 만든… 정오빛. 사촌들은 거기서 일해. 모모는 남아서… 노래해.']],
    ['bran','브란','여기서는 하지 마. 여긴 반딧족의 숲이야. 네가 여기서 등대 같은 걸 켜면 내일 아침엔 솔타르까지 소문이 퍼질 거야.'],
    ['seon','세온','(세온은 손을 쥐었다. 모모의 젖은 눈이 그 손을 따라 움직였다.)']],()=>{toast('숲 동쪽 끝에 살구등 마을이 있다',2.6);save();});}
function miruScene(){const c6=S.c6;c6.stage='town';
  scene([['seon','세온','(살구등 마을에서는 나무가 곧 집이다. 장터에서 돈이 오갈 때마다 두 사람이 손등을 맞대면, 두 빛이 섞여 잠깐 더 밝아진다. 반딧족의 손등 인사다. 손을 대면 상대의 빛이 얼마나 남았는지 대강 알 수 있다.)'],
    ['seon','세온','(밝게 빛나는 사람들은 다리 한가운데를 걷고, 빛이 옅은 사람들은 가장자리로 비켜선다. 브란이 지나가자 상인들이 손을 거둔다. 깃을 세워도 어깨의 남색 띠는 다 가려지지 않았다.)'],
    ['miru','???',['추심관 아저씨! 띠 다 보여요. 깃을 세워도 어깨가 불룩해서 다 보인다고요.','살구등에 추심관 온 게 십일 년 만이에요. 추심관이 오면 다들 빛을 숨겨요. 손등 인사를 하면 얼마 가졌는지 다 보이니까, 빚 거두러 온 사람 앞에서는 아무도 안 해요.','내일 아침이면 서시장까지 소문 나요. 그럼 등잔값이 오르는 거죠.','두 분 묵을 데 있어요? 없죠? 추심관은 살구등에서 방 못 얻어요. 그러니까 제가 재워 드릴게요.']],
    ['bran','브란','얼마를 원하지?'],
    ['miru','???','돈은 안 받아요. 광닢도 없어 보이고. 대신 이 오빠랑 손등 인사 한 번만 할게요.'],
    ['seon','세온','(세온이 엉겁결에 왼손을 내민다. 손등을 위로. 반딧족 아이가 손등을 맞댄다.)'],
    ['miru','???',['(손등이 닿자 아이의 몸빛이 한꺼번에 솟구친다. 두 번, 세 번, 네 번. 아이가 놀라 손을 뗀다.) …잠깐만. 너, 대체 뭐야?','없어. 너한테 빛이 하나도 안 보여. …아니, 없는 게 아니야. 끝이 없어서 안 보이는 거야. 바다를 들여다보면 바닥이 안 보이는 것처럼.']],
    ['miru','미루','모르니까 더 궁금해졌어. 따라와요. 방은 공짜예요. 이번만요. (아이의 이름은 살구등 미루였다.)']],()=>{S.miruGlow=1.5;c6.stage='room';toast('미루의 집이 열렸다 · 장터 앞 나무 문',2.6);save();});}
function roomScene(){const c6=S.c6;c6.roomSeen=true;
  scene([['miru','미루',['남의 장부는 함부로 안 봐요. 제 장부도 보지 마세요. 추심관이 보면 골치 아파지거든요.','…덧빛을 안 받고 있어요. 살구등 가문에서 그런 건 죄예요.']],
    ['seon','세온','이끼족 장부예요? (표지마다 이름이 있다. 모모, 파르, 뉴뉴.)'],
    ['miru','미루',['상회가 이끼족한테 해를 팔아요. 사엘 빛 농원에서 모은 진짜 정오빛이요. 엄청 비싸요. 값을 못 내면 몸으로 갚으래요.','간 애들은 안 돌아와요. 그래서 제가 대신 갚아요. 조금씩. 다리 가장자리로 걸어도 상관없어요. 가운데는 너무 밝아서 눈부시거든요.']],
    ['miru','미루',['(미루가 금빛 표지의 장부를 꺼낸다. 모서리에 등잔 다섯 개가 새겨져 있다.) 이건 우리 가문 장부예요. 가져왔어요. 아저씨가 꼭 봐야 해요.','작년 봄부터 장부원이 상회한테 빛을 빌리고 있어요. 매달, 갈수록 더 많이요. 갚는 날은 전부 같은 하루예요. 천 번째 셈날. 대서기 인장만 찍혀 있고요.','카논이 비었다고들 해요. 소문인 줄 알았는데, 장부가 정말 비어 가고 있어요.']],
    ['bran','브란','(브란은 장부를 덮고, 한참 동안 그 위에 손을 얹고 있었다.)'],
    ['miru','미루','(바닥 가까이에서 문 두드리는 소리가 난다. 미루가 문을 열자 모모가 문턱에 쓰러져 있다.) …모모!']],()=>{c6.stage='momo';hint('momo','쓰러진 모모 앞에서 ↑ · 왼손을 얹자');});}
function momoHeal(){const c6=S.c6;
  scene([['momo','모모','너무 오래… 노래했어. 해 노래를… 잊으면 안 되니까.'],
    ['miru','미루','(미루가 손등을 모모의 잎에 대고 제 빛을 보낸다. 그런데 빛이 스며들지 못하고 미끄러져 흩어진다. 또, 또.) 알아요! 알아요, 안다고요. 그래서 빚을 갚아 주는 것밖에 못 했단 말이에요.'],
    ['seon','세온','(세온이 왼손을 모모의 잎 위에 얹는다. 청구하지 않았다. 그냥 바랐다. 이 작은 것이 더 노래할 수 있으면 좋겠다고.)']],()=>{c6.momoGreen=true;for(const k in MOSS_FR)if(k.startsWith('momo'))delete MOSS_FR[k];S.flash=0.3;c6.warm=2.5;
      burst(6*TS+8,10*TS,'#ffe8a0',30,60);
      scene([['seon','세온','(거대한 문이 열리는 대신 작은 창으로 햇살이 들어오는 느낌이었다. 봄 오후, 돌담 위를 데우는 부드러운 빛. 초록색이 줄기에서 잎맥으로, 잎맥에서 가장자리로 천천히 번지고, 말려 있던 잎끝이 펴진다.)'],
        ['momo','모모','해. 이건… 진짜 해야.'],
        ['miru','미루',['이끼족은 빌린 빛을 못 먹어. 장부를 거친 빛은 못 먹는다고. 그런데 방금 그건…….','…짐 싸요. 카논 가죠? 반딧족 장사길은 반딧족이 없으면 못 지나가요. 통행세 낼 광닢도 없으시잖아요.']],
        ['bran','브란','너를 데려갈 생각은 없어.'],
        ['miru','미루','그럼 제가 데려갈게요. 우리 가문이 무슨 짓을 하고 있는지, 그리고 저 오빠가 뭔지도 보고 싶어서요. 장부보다 재밌을 것 같거든요.']],()=>{c6.stage='night';
        scene([['seon','세온','(그날 밤 세온은 잠을 이루지 못했다. 살구등의 한밤중은 저녁보다 밝다. 세온은 가장 환한 빛을 따라, 장터를 지나 다리를 건너간다.)']],()=>{toast('살구등 위쪽 다리 끝에 「가장 밝은 쪽」 길이 열렸다',3);save();});});});}
function serafinScene(){const c6=S.c6;c6.serafin=true;P.cur='seon';
  scene([['seon','세온','(다리 끝에 천년목이 서 있다. 다른 저광목보다 작지만 껍질 자체가 빛이다. 그 뿌리에 회색 망토의 여자가 앉아 있다.)'],
    ['serafin','???',['천 년 치 햇빛이래. 반딧족은 이걸 첫 은행이라고 부른다더라. 천 년 동안 맡기기만 하고 한 번도 찾아 쓰지 않은 빛. 왜 그런 줄 알아?','담보니까. 상회가 장부원에 빛을 빌려줄 때 내세우는 게 이 나무야. 아무도 이걸 쓰지 않아. 쓰는 순간 믿음이 끝나니까.','장부도 마찬가지야. 장부는 모든 걸 적어. 딱 하나만 빼고. 자기를 받치고 있는 것. 집을 지을 때 주춧돌을 장부에 적지는 않잖아, 세온.']],
    ['seon','세온','누구세요?'],
    ['serafin','세라핀','(여자가 왼손을 들어 보인다. 해마다 다시 긁은 듯 깊은 흉터. 장부문을 긁어낸 손이다.) 세라핀. 사르가 오르마에서 나를 뭐라고 불렀겠지.'],
    ['seon','세온','(세라핀. 희년회를 이끄는 사람이다. 빈터를 둘러싼 나무 그늘 속에 활을 든 사람들이 있다. 열 명이 넘는다. 세온은 혼자 나왔다.)'],
    ['serafin','세라핀',['겁낼 건 없어. 오늘은. 모모한테 무슨 일을 했는지도 봤고.','네가 내준 건 해였어. 빌린 빛이 아니라. 너를 통해서 해가 직접 나왔어.','대원장의 사본에는 아무도 읽지 않는 조항이 하나 있어. 담보는 만기에 맞춰 깨어난다. 그리고 원금이 모자라면, 담보로 셈한다.','그 담보가 무엇인지는 사본에도 적혀 있지 않아. 그런데 만약에, 그게 사람이라면? 장부원은 그 사람을 데려다 빚을 갚겠지. 그리고 다음 천 년이 시작돼. 같은 장부로. 같은 빚으로.']]],
    ()=>{c6.branBridge=true;scene([['bran','브란','(쇠고리가 부딪히는 소리. 다리 위에 브란이 사슬을 손목에 감은 채 서 있다. 활들이 일제히 브란을 향한다.)'],
      ['serafin','세라핀',['추심관 브란. 오웬의 아들.','아버지한테 씌운 죄, 아직도 믿고 있어?']],
      ['serafin','세라핀','(세라핀이 그늘 가장자리에서 멈춰 세온을 돌아본다. 미움도 화도 연민도 없는, 오래전에 결정을 끝낸 사람의 얼굴이다.) 너는 존재해선 안 되는 사람이야, 세온.']],
      ()=>{c6.serafin=false;S.shake=2;later(1.6,finishCh6);});});}
function finishCh6(){const c6=S.c6;c6.done=true;c6.stage='done';c6.branBridge=false;gainXP(5000);S.coins+=2500;addItem('sapvial',10);for(const id in C)C[id].spFree+=1;
  logMsg('6장 완료 · 광닢 2500 · 저광 수액병 10 · SP +1 (두 사람 모두)','#ffe08a');
  S.chEnd={t1:'1부 「만기」 · 6장',t2:'살구등',sub:'천년목의 빛이 아주 조금 흔들렸다. 바람은 불지 않았다.',info:'Lv '+S.lv+' · 미루가 짐을 쌌다 · 저광목 숲 깊은 곳에서 계속 사냥할 수 있다',btn:'계속 (Enter)',next:null};
  S.state='chend';S.c4.cardT=0;save();}

/* ---------- NPC ---------- */
const _npcTalk1=npcTalk;npcTalk=function(id){const c6=S.c6;
  if(id==='momo'&&M.id==='miru'&&c6.stage==='momo'){momoHeal();return;}
  if(id==='miru'&&M.id==='miru'&&c6.stage==='room'&&!c6.roomSeen){roomScene();return;}
  if(id==='nono'&&!npcQuestState('nono')){talk('nono','노노',['반딧 상회 노점이에요. 보통은 손등 인사부터 하는데… 추심관 일행 앞에서 제 빛을 보일 순 없죠. 값은 그냥 광닢으로 받을게요.'],[{label:'물건 사고팔기',fn:()=>{S.shopList=SHOP_SALGU;S.win='shop';}},{label:'그만두기',fn:()=>{}}]);return;}
  if(id==='nono'){const qs=npcQuestState('nono');if(qs&&qs.mark==='…'){talk('nono','노노',[QUESTS[qs.q].prog],[{label:'물건 사고팔기',fn:()=>{S.shopList=SHOP_SALGU;S.win='shop';}},{label:'그만두기',fn:()=>{}}]);return;}}
  if(id==='bart'){S.shopList=SHOP;}
  const qs=npcQuestState(id);
  if(['miru','vend','serafin','momo','moss','par'].includes(id)&&!qs){const L={miru:c6.done?'카논 가는 길은 제가 알아요. 장부보다 재미있을 거예요.':'가운데는 너무 밝아서 눈부셔요.',
      vend:'저광목 수액이에요. 사시려면 손등 인사부터… (브란의 어깨 띠를 보고 손을 거둔다.) 아, 추심관 일행이시구나. 인사는 됐어요. 빚쟁이 앞에서 빛을 보여 줄 순 없으니까.',serafin:'…',momo:c6.momoGreen?'해의, 노래를, 이제, 가사까지, 기억해.':'해, 가지고, 있나.',moss:'(느린 노래. 한 음을 아주 길게 끈다.)',par:'모모는, 노래를, 너무, 오래, 해.'}[id];
    talk(id,NPCNAME[id],[L]);return;}
  _npcTalk1(id);};
function ch6Pre(dt){const c6=S.c6;if(!c6)return;
  /* 세라핀 장면이 다 끝난 뒤(sceneDone) 1.6초 사이에 맵이 바뀌면 6장이 끝나지 않는다 → 바로 마무리 (불러오기는 장면을 다시 튼다) */
  if(c6.sceneDone&&!c6.done&&!c6.serafin&&S.state==='play'&&!tq.some(q=>q.fn===finishCh6)){finishCh6();return true;}
  if(M.id==='bela1'&&!c6.started&&S.state==='play'){startCh6();return true;}
  if(M.id==='bela1'&&!c6.mossMet&&P.x<20*TS&&S.state==='play'&&c6.started){mossScene();return true;}
  if(M.id==='salgu'&&c6.stage==='forest'&&S.state==='play'){miruScene();return true;}
  if(M.id==='miru'&&c6.stage==='room'&&!c6.roomSeen&&S.state==='play'){roomScene();return true;}
  if(M.id==='oldtree'&&c6.stage==='night'&&!c6.sceneDone&&P.x>12*TS&&S.state==='play'){c6.sceneDone=true;serafinScene();return true;}
  return false;}
function ch6Post(dt){if(S.c6&&S.c6.warm>0)S.c6.warm-=dt;if(S.miruGlow>0)S.miruGlow-=dt;}

/* ---------- 그리기 ---------- */
function drawCh6BG(cam){const th=M.theme;if(!['bela','salgu','oldtree','mirur'].includes(th))return false;
  if(th==='mirur'){g.fillStyle='#2a1e14';g.fillRect(0,0,W,H);return true;}
  const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#06101c');gr.addColorStop(0.6,'#0c2230');gr.addColorStop(1,'#123a40');g.fillStyle=gr;g.fillRect(0,0,W,H);
  for(let i=0;i<50;i++){g.fillStyle=`rgba(220,250,255,${0.2+0.3*h2(i,2)})`;g.fillRect((h2(i,1)*W)|0,(h2(i,3)*H*0.4)|0,1,1);}
  for(let layer=0;layer<2;layer++){const par=0.15+layer*0.15;for(let i=0;i<20;i++){const X=((i*70+layer*31-cam.x*par)%1400+1400)%1400-40;if(X>W+40)continue;const hh=120+h2(i,layer+5)*80;
      g.fillStyle=layer?'#0e2a34':'#0a1e28';g.fillRect(Math.round(X),Math.round(H-hh),10+layer*4,hh);
      g.fillStyle=`rgba(120,230,255,${0.25+layer*0.15})`;for(let k=0;k<6;k++)g.fillRect(Math.round(X+3+((k*3)%(8+layer*4))),Math.round(H-hh+k*18+h2(i,k)*10),1,10);}}
  for(let i=0;i<24;i++){const t=S.time*0.3+i;g.fillStyle=`rgba(200,255,200,${0.4+0.4*Math.sin(t*3)})`;g.fillRect(Math.round((h2(i,9)*W+Math.sin(t)*20)%W),Math.round(H*0.3+h2(i,10)*H*0.6+Math.cos(t*1.3)*10),1,1);}
  return true;}
function ch6LevelDeco(x,px){const th=M.theme;
  if(M.trees)for(const c of M.trees){const X=c*TS,top=(M.rows-3)*TS;let gr=0;for(let r=1;r<M.rows;r++)if(M.grid[r][c]==='#'&&M.grid[r-1][c]!=='#'){gr=r*TS;break;}
    if(SceneryArt.prop(x,'tree',X,gr))continue;const hh=gr-20;px('#16303a',X,gr-hh,12,hh);px('#22485a',X+2,gr-hh,3,hh);for(let k=0;k<hh;k+=7){px('#7ae8ff',X+4+((k/7)%3)*2,gr-hh+k,1,5);px('#bdf6ff',X+5,gr-hh+k+2,1,1);}
    for(let b=0;b<5;b++){const by=gr-hh+20+b*28;px('#16303a',X-14+(b%2)*26,by,16,3);px('#7ae8ff',X-12+(b%2)*26,by+1,10,1);}}
  if(M.trunks)for(const [c,w] of M.trunks){const X=c*TS,Wd=w*TS,gr=31*TS;if(VillageDetails.tower(x,false,X,gr,Wd))continue;px('#3a2c22',X,0,Wd,gr);px('#4e3c2e',X+4,0,6,gr);for(let k=0;k<gr;k+=9)px('#2a2018',X+((k*7)%(Wd-4)),k,3,5);
    for(let k=0;k<gr;k+=24)px('rgba(120,230,255,0.5)',X+Wd-10,k+4,2,12);
    px('#1a120c',X+Wd/2-10,gr-28,20,28);px('#5a3e2a',X+Wd/2-9,gr-27,18,27);px('#e8b060',X+Wd/2+5,gr-14,2,2);
    for(const wy of [gr-70,gr-140,gr-210,gr-290,gr-360])if(wy>8){px('#1a120c',X+12,wy,14,14);px('#8ae8ff',X+14,wy+2,10,10);px('#1a120c',X+18,wy+2,2,10);px('#1a120c',X+Wd-26,wy+6,14,14);px('#ffd8a0',X+Wd-24,wy+8,10,10);}}
  if(M.stalls)for(const c of M.stalls){const X=c*TS,gr=31*TS;if(VillageDetails.decor(x,6,X,gr,60,50)||VillageArt.decor(x,7,X,gr,48))continue;px('#5a3e2a',X,gr-30,3,30);px('#5a3e2a',X+45,gr-30,3,30);for(let i=0;i<48;i+=6)px(i%12?'#e8945a':'#ffd8a0',X+i,gr-34,6,6);px('#4e3424',X,gr-14,48,4);
    px('#8ae8ff',X+6,gr-20,4,6);px('#ffd25a',X+16,gr-20,4,6);px('#c8fcff',X+28,gr-18,8,4);}
  if(th==='salgu'){for(let r=0;r<M.rows;r++)for(let c=0;c<M.cols;c++)if(M.grid[r][c]==='='){const X=c*TS,Y=r*TS;if(VillageDetails.fence(x,c,r))continue;px('#c8a070',X,Y-9,TS,1);if(c%4===0){px('#6a4a2e',X+7,Y-10,2,10);}for(let i=0;i<TS;i+=4)px('#8a6a44',X+i,Y-8+Math.abs(Math.sin((c*TS+i)/22))*2,1,8);}}
  if(th==='mirur'){for(let r=3;r<11;r+=2)for(let c=1;c<25;c++){if(h2(c,r)<0.18)continue;const X=c*TS,Y=r*TS;px('#3a2a1a',X,Y+12,TS,2);for(let i=0;i<TS;i+=3)px(['#8a3a2a','#3a5a7a','#7a6a3a','#5a3a5a','#c8a050'][(c*7+i+r)%5],X+i,Y+3+(h2(c+i,r)*3|0),2,9-(h2(c+i,r)*3|0));}
    px('#c8a050',20*TS,9*TS+2,12,10);px('#ffe08a',20*TS+1,9*TS+3,10,2);}
  if(th==='oldtree'){const X=25*TS,gr=17*TS;for(let k=0;k<6;k++)px('#2a1e14',X-40+k*16,gr-2,10,3);}}
function ch6Tiles(th){return th==='bela'||th==='oldtree'?{top:'#2e5a4a',topLt:'#4a8a6a',body:'#1a2a2e',bodyLt:'#22363a',bodyDk:'#0e1618'}
  :th==='salgu'?{top:'#6a4a2e',topLt:'#8a6a44',body:'#2a2420',bodyLt:'#3a302a',bodyDk:'#16120e'}:th==='mirur'?{top:'#6a4a2e',topLt:'#8a6a44',body:'#3a2a1e',bodyLt:'#4a3628',bodyDk:'#22160f'}:null;}
function drawCh6Things(cam){const c6=S.c6;if(!c6)return;
  if(M.oldTree){const X=M.oldTree.c*TS+8-cam.x,Y=(M.oldTree.r+1)*TS-cam.y;const fl=1+Math.sin(S.time*1.3)*0.04;
    for(let r=80;r>0;r-=8){g.fillStyle=`rgba(255,255,245,${0.05+(80-r)/80*0.12})`;g.beginPath();g.ellipse(X,Y-70,r*fl,r*1.2,0,0,7);g.fill();}
    g.fillStyle='#fffdf0';g.fillRect(X-6,Y-90,12,90);for(const [bx,by,bw] of [[-30,-80,30],[4,-96,34],[-24,-110,22],[6,-120,20],[-10,-130,14]]){g.fillRect(X+bx,Y+by,bw,4);}
    g.fillStyle='#e8f8ff';for(let i=0;i<30;i++)g.fillRect(Math.round(X-30+h2(i,1)*60),Math.round(Y-140+h2(i,2)*60),3,3);
    if(c6.stage==='night'&&!c6.done&&c6.sceneDone){for(const c of [5,9,13,40,44,47]){const ax=c*TS-cam.x,ay=17*TS-cam.y;g.fillStyle='#24303a';g.fillRect(Math.round(ax-3),Math.round(ay-20),7,20);g.beginPath();g.arc(Math.round(ax),Math.round(ay-23),4,0,7);g.fill();g.fillStyle='rgba(140,220,255,0.5)';g.fillRect(Math.round(ax-3),Math.round(ay-20),1,20);
      g.strokeStyle='#5a6a78';g.beginPath();g.arc(Math.round(ax+5),Math.round(ay-12),7,-1.2,1.2);g.stroke();}}
    if(c6.branBridge){const F2=frames('bran');draw(g,F2['idle'+(Math.floor(S.time*2)%4)],34*TS+8-CGX-cam.x,12*TS-CGY+1-cam.y,true);}}
  if(M.npcs)for(const n of visNPCs()){if(!n.glow)continue;const X=n.c*TS+8-cam.x,Y=(n.r+1)*TS-14-cam.y,p=0.25+0.15*Math.sin(S.time*2+n.c);
    const boost=n.id==='miru'&&S.miruGlow>0?Math.min(1,S.miruGlow)*0.6:0;g.fillStyle=`rgba(${n.glow},${p+boost})`;g.beginPath();g.ellipse(Math.round(X),Math.round(Y),9+boost*14,13+boost*14,0,0,7);g.fill();}
  if(c6.warm>0&&M.id==='miru'){g.fillStyle=`rgba(255,230,150,${Math.min(0.5,c6.warm*0.2)})`;g.beginPath();g.ellipse(6*TS+8-cam.x,10*TS+8-cam.y,30,20,0,0,7);g.fill();}}
function ch6Lights(cam){if(M.trees)for(const c of M.trees)light(c*TS+6-cam.x,(M.rows-6)*TS-cam.y-60,90,'rgba(110,230,255,A)');
  if(M.trunks)for(const [c,w] of M.trunks){for(const k of [1,2,3])light(c*TS+w*TS/2-cam.x,(31-k*5)*TS-cam.y,70,'rgba(140,230,255,A)');}
  if(M.oldTree)light(M.oldTree.c*TS+8-cam.x,(M.oldTree.r-4)*TS-cam.y,260,'rgba(255,255,240,A)');
  if(M.npcs)for(const n of visNPCs())if(n.glow)light(n.c*TS+8-cam.x,(n.r+1)*TS-14-cam.y,44,`rgba(${n.glow},A)`);
  if(M.id==='miru'){light(20*TS-cam.x,9*TS-cam.y,90,'rgba(255,200,130,A)');if(S.c6.warm>0||S.c6.momoGreen)light(6*TS+8-cam.x,10*TS-cam.y,70,'rgba(255,230,150,A)');}}
