/* =====================================================================
   1부 4장 「긁힌 손의 언덕」 — 오르마 들판 · 굴마을 · 횃대 언덕 · 그늘계
   ===================================================================== */
function newC4(){return {started:false,met:false,burrowSeen:false,stage:'',fire:false,king:0,kingT:0,G:0,carry:false,fails:0,done:false,found:0,lungeT:2,branT:1.2,whisperT:1.5,cardT:0};}
const _reset0=reset;reset=function(){_reset0();S.c4=newC4();};
function wb(){return M&&M.bright!=null?M.bright:S.bright;}

/* ---------- 아이템 ---------- */
Object.assign(ITEMS,{
  fish:{name:'말린 생선',type:'etc',icon:'fish',color:['#e8d2a0','#b08a52','#6a4a22'],sell:0,desc:'루센에서 가져온 마지막 말린 생선'},
  reed:{name:'붉은 갈대',type:'etc',icon:'reed',color:['#e8786a','#a83a3a','#5a1a20'],sell:8,desc:'해를 먹고 자란 갈대. 꺾으면 끈적한 것이 묻는다'},
  reedtea:{name:'갈대 뿌리차',type:'use',icon:'potion',color:['#efe0b0','#b08e4a','#5a4420'],heal:{hp:150},price:60,desc:'쓴맛이 난다. HP를 150 회복한다'},
  coat2:{name:'갈대 외투',type:'equip',slot:'coat',who:'any',icon:'coat',color:['#c8786a','#8a4a40','#4e2622'],stats:{def:16,hp:70,dex:2},price:2400,reqLv:9,desc:'붉은 갈대를 엮어 덧댄 외투'},
  boots2:{name:'굴마을 짚신',type:'equip',slot:'boots',who:'any',icon:'boot',color:['#d8c08a','#a08a5a','#5e4e30'],stats:{def:5,dex:3,speed:10},price:1600,reqLv:9,desc:'흙 굴에서 소리 없이 걷는 신'},
  hook3:{name:'쇠뇌 갈고리',type:'equip',slot:'weapon',who:'seon',icon:'hook',stats:{atk:34,dex:3},price:3600,reqLv:11,desc:'사르가 쇠뇌 쇠로 다시 벼린 갈고리'},
  chain2:{name:'갈대 감은 사슬',type:'equip',slot:'weapon',who:'bran',icon:'chain',stats:{atk:36,str:3},price:3600,reqLv:11,desc:'손잡이에 붉은 갈대를 감았다'}
});

/* ---------- 몬스터 ---------- */
Object.assign(MOBS,{
  dog:{name:'들개',lv:9,hp:300,atk:30,xp:64,coin:[30,52],vk:'dog',s:1,bw:26,bh:16,spd:58,
    drops:[['reed',0.55],['hp2',0.06],['mp1',0.08],['reedtea',0.05],['coat2',0.012],['hook3',0.008],['chain2',0.008]]},
  dogp:{name:'무리 들개',lv:11,hp:420,atk:38,xp:92,coin:[40,66],vk:'dogp',s:1.1,bw:26,bh:16,spd:66,pack:true,
    drops:[['reed',0.6],['hp2',0.08],['mp2',0.04],['boots2',0.012],['hook3',0.01],['chain2',0.01]]},
  sdog:{name:'들개',lv:0,hp:99999,atk:0,xp:0,coin:[0,0],vk:'sdog',s:1,bw:26,bh:16,spd:70,drops:[],shade:true,noLabel:true},
  rdog:{name:'들개',lv:0,hp:99999,atk:0,xp:0,coin:[0,0],vk:'rdog',s:1,bw:26,bh:16,spd:70,drops:[],shade:true,noLabel:true}
});
const DOGC={dog:{b:['#3a3046','#241c2e','#14101c'],rim:'#c87a8a',ear:'#5a3a4a',glow:'#ffd0c8'},
  dogp:{b:['#4a3436','#2e2022','#181012'],rim:'#e09a7a',ear:'#6a4436',glow:'#ffe0b0'},
  sdog:{b:['#9a9a9e','#7a7a80','#5a5a62'],rim:'#d8d8dc',ear:'#6a6a72',glow:'#2a2a30',letters:true},
  rdog:{b:['#9a9a9e','#7a7a80','#5a5a62'],rim:'#d8d8dc',ear:'#6a6a72',glow:'#2a2a30',letters:true,cloth:true}};
function dogFrame(vk,kind,fi,s){const V=DOGC[vk];const w=Math.ceil(42*s),h=Math.ceil(30*s),c=mkC(w,h),x=c.getContext('2d');
  const px=(col,a,b,ww,hh)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.max(1,Math.round(ww||1)),Math.max(1,Math.round(hh||1)));};
  const disc=(cx,cy,rx,ry,col)=>{x.fillStyle=col;for(let dy=-ry;dy<=ry;dy++){const ww=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/(ry*ry))));x.fillRect(Math.round(cx-ww),Math.round(cy+dy),ww*2+1,1);}};
  const G=h-2,cx=w/2+2*s;const lie=kind==='bound',crouch=kind==='tele',leap=kind==='leap';
  const by=lie?G-5*s:crouch?G-8*s:G-10*s;
  /* 다리 */
  if(!lie){const ph=[0,1,2,3].map(i=>Math.sin((fi+i*1.5)*Math.PI/2));const lx=[cx-8*s,cx-4*s,cx+5*s,cx+9*s];
    lx.forEach((lx0,i)=>{const back=i%2===1;const lift=leap?(i<2?-2*s:2*s):Math.max(0,ph[i])*2*s;const len=(crouch?4:7)*s;
      px(back?V.b[2]:V.b[1],lx0-1.5*s+(leap?(i<2?-2*s:2*s):0),by+3*s,3*s,len-lift+1);px(V.b[2],lx0-2*s+(leap?(i<2?-2*s:2*s):0),by+3*s+len-lift,4*s,1.2*s);});}
  /* 꼬리 */
  const tw=Math.sin(fi*1.6)*s;px(V.b[1],cx+12*s,by-3*s+tw,3*s,3*s);px(V.b[1],cx+14*s,by-6*s+tw,2.4*s,4*s);px(V.rim,cx+15*s,by-7*s+tw,1.5*s,1.5*s);
  /* 몸통 */
  disc(cx+1*s,by,13*s,(lie?4:6)*s,V.b[1]);disc(cx+2*s,by-1.5*s,10*s,(lie?2.5:4)*s,V.b[0]);px(V.rim,cx-6*s,by-(lie?4:6)*s,10*s,1*s);
  /* 머리 */
  const hx=cx-12*s,hy=by-(lie?2:crouch?3:6)*s;disc(hx,hy,6.5*s,5.5*s,V.b[1]);disc(hx+0.5*s,hy-1*s,5*s,4*s,V.b[0]);
  disc(hx-6*s,hy+2*s,3*s,2.2*s,V.b[1]);px('#141018',hx-9*s,hy+1*s,2*s,1.6*s);
  px(V.ear,hx-3*s,hy-8*s,2.6*s,4*s);px(V.ear,hx+2*s,hy-8.5*s,2.6*s,4.5*s);px(V.rim,hx-3*s,hy-8*s,1*s,1*s);px(V.rim,hx+2*s,hy-8.5*s,1*s,1*s);
  /* 눈 */
  const ew=Math.max(3,Math.round(3*s)),eh=Math.max(4,Math.round(4*s));
  for(const ex of [hx-4.5*s,hx+0.2*s]){const E=Math.round(ex),Y=Math.round(hy-2.5*s);
    if(lie){px('#ffffff',E,Y+eh/2,ew,1);}else if(crouch){px('#ffffff',E,Y+1,ew,eh-1);px('#141020',E,Y+1,ew,Math.max(1,s));px('#141020',E+1,Y+2,ew-1,eh-3);}
    else{px('#ffffff',E,Y,ew,eh);px(V.letters?'#1a1a22':'#141020',E,Y+eh-3,ew-1,3);px('#ffffff',E,Y+eh-3,1,1);}}
  /* 글자 얼룩 / 빚 눈금 */
  if(V.letters){for(let i=0;i<16;i++){const a=h2(i,vk.length)*20*s-8*s,b=h2(i,7)*6*s-4*s;px(i%3?'#3a3a42':'#24242a',cx+a,by+b,Math.max(1,s*(i%2?2:1)),Math.max(1,s));}}
  else{for(let i=0;i<3;i++)px(V.glow,cx+3*s+i*2*s,by-3*s,Math.max(1,s*0.8),3*s);px(V.glow,cx+2*s,by-1*s,7*s,Math.max(1,s*0.8));}
  if(V.cloth){px('#e03a3a',cx-9*s,by+4*s,4*s,2*s);px('#ff7a6a',cx-9*s,by+4*s,4*s,1);px('#b02a2a',cx-11*s,by+5*s,2*s,3*s);}
  return outlineC(c,'#0a080e');}
const _blobFrame0=blobFrame;blobFrame=function(vk,kind,fi,s){return DOGC[vk]?dogFrame(vk,kind,fi,s):_blobFrame0(vk,kind,fi,s);};

/* ---------- 사람들 ---------- */
Object.assign(LOOK,{
  sar:{kind:'sar',hs:'bart',skin:['#e8b894','#c48c6a','#8a5a40'],hair:['#5a5452','#3e3a38','#242120'],eye:'#2a2018',coat:['#7a6a58','#5a4c40','#3a3028'],scarf:['#8a7a62','#6a5a44','#4a3e2e'],
       pants:['#4a4440','#34302c','#201c1a'],boot:['#4a3a2a','#32261a','#1e160e'],band:true,hold:'bow'},
  granny:{kind:'granny',hs:'nel',skin:['#eec8a8','#cc9e80','#946a52'],hair:['#ece8e0','#c4beb4','#8a8478'],eye:'#3a2a20',coat:['#8a7a6a','#6a5a4c','#4a3e32'],scarf:['#a8907a','#84705c','#5c4c3c'],
       pants:['#6a5a4a','#4e4236','#322a22'],boot:['#4a3a2a','#32261a','#1e160e'],skirt:true,shawl:true},
  mia:{kind:'mia',hs:'bob',skin:['#f8d4b4','#dca686','#a06e54'],hair:['#4a3a32','#32261e','#1e1612'],eye:'#3a2418',coat:['#8a8a72','#6a6a56','#4a4a3a'],scarf:['#8a8a72','#6a6a56','#4a4a3a'],
       pants:['#6a5444','#4e3c30','#322620'],boot:['#5a4030','#3e2a1e','#221610'],wide:2},
  mother:{kind:'mother',hs:'scarf',skin:['#f0c8a6','#cc9a7a','#926448'],hair:['#3a2c24','#28201a','#18120e'],eye:'#2a1c14',coat:['#6a7a6a','#4e5c4e','#344034'],scarf:['#b06a4a','#8a4a32','#5a3020'],
       pants:['#7a6650','#5a4a3a','#3a3026'],boot:['#4a3a2a','#32261a','#1e160e'],skirt:true}
});
Object.assign(NPCNAME,{sar:'사르',granny:'노파',mia:'미아',mother:'미아 어머니'});

/* ---------- 퀘스트 ---------- */
Object.assign(QUESTS,{
  q5:{name:'마지막 생선',npc:'granny',need:{type:'item',item:'fish',n:1},reward:{xp:300,coin:120,items:[['reedtea',8]]},
     start:'쓴맛이 나지? 갈대 뿌리다. 굴에서는 이것밖에 없어. …품에 든 게 생선 냄새구나.',
     prog:'애들이 냄새를 맡았어. 굳이 주지 않아도 된다.',done:'노파가 생선을 반으로, 또 반으로, 또 반으로 찢어 아이들에게 나눠 주었다. 루센의 맛이 오르마 아이들 입속으로 들어갔다.'},
  q6:{name:'붉은 갈대 한 줌',npc:'sar',need:{type:'item',item:'reed',n:12},reward:{xp:900,coin:600,items:[['coat2',1]]},
     start:'횃대에 올릴 붉은 갈대가 모자란다. 갈대밭은 밤이면 들개들 차지다. 들개를 쫓아내면서 갈대를 꺾어 와라. 열두 줄기.',
     prog:'열두 줄기다. 겨울엔 굴을 데우는 데도 써야 하니까.',done:'됐다. …이건 아내가 엮던 갈대 외투다. 가져가라. 나한텐 작다.'},
  q7:{name:'굴 입구의 발자국',npc:'mother',need:{type:'harvest',mob:'any',n:20},reward:{xp:1200,coin:900,items:[['boots2',1],['hp2',10]]},
     start:'…굴 입구에 발자국이 늘었어요. 애들이 잠든 동안만이라도. 들개 스무 마리만 거둬 주세요.',
     prog:'아직 발자국 소리가 나요.',done:'여자가 흉터 있는 왼손을 가슴에 얹었다가 떼었다. 그러고는 짚신 한 켤레를 내밀었다.'},
  q8:{name:'언덕의 횃대',npc:'sar',pre:'q6',need:{type:'c4',n:1},reward:{xp:2400,coin:1500,sp:1,items:[['mp2',8],['hp2',8]]},
     start:'한밤중이다. 갈대를 태우러 올라간다. 언덕은 굴 위쪽, 긁힌 손의 언덕 꼭대기다. 따라올 테냐.',
     prog:'꼭대기 횃대에서 기다리마. 언덕은 들판 동쪽 끝에서 오른다.',done:''}
});

/* ---------- 맵 ---------- */
(function(){
  let m;
  MAPS.town.portals.push({c:2,r:17,to:'orma1',hidden:()=>!S.lampLit,label:'오르마 (4장)'});
  /* 오르마 들판 */
  m=mkMap('orma1','오르마 들판',140,30,'orma');m.bright=0.16;solid(m,0,0,0,29);solid(m,139,0,139,29);solid(m,1,27,138,29);
  solid(m,30,25,38,26);solid(m,92,24,100,26);
  [[8,24],[44,62],[76,90],[110,128]].forEach(([a,b])=>plat(m,a,b,23));
  [[16,34],[54,72],[96,116]].forEach(([a,b])=>plat(m,a,b,19));
  [[28,46],[80,100]].forEach(([a,b])=>plat(m,a,b,15));
  climb(m,14,23,26);climb(m,50,23,26,'H');climb(m,82,23,26);climb(m,120,23,26);climb(m,22,19,22);climb(m,60,19,22);climb(m,104,19,22,'H');climb(m,36,15,18);climb(m,90,15,18);
  m.portals=[{c:2,r:26,to:'town'},{c:137,r:26,to:'orma2'},{c:67,r:26,to:'burrow',hidden:()=>!S.c4.met,label:'갈대 구멍'}];
  m.spawns=[[20,26,'dog'],[44,26,'dog'],[76,26,'dog'],[108,26,'dog'],[126,26,'dogp'],[12,22,'dog'],[56,22,'dog'],[86,22,'dog'],[122,22,'dogp'],
    [26,18,'dog'],[66,18,'dog'],[106,18,'dogp'],[36,14,'dog'],[94,14,'dog'],[34,24,'dog'],[96,23,'dogp']].map(([c,r,mob])=>({c,r,mob}));
  MAPS.orma1=m;
  /* 굴마을 */
  m=mkMap('burrow','굴마을',56,18,'burrow');m.bright=0.1;m.safe=true;solid(m,0,0,55,2);solid(m,0,0,0,17);solid(m,55,0,55,17);solid(m,1,15,54,17);
  solid(m,1,3,6,5);solid(m,48,3,54,6);plat(m,40,50,11);climb(m,44,11,14,'H');
  m.npcs=[{id:'sar',c:22,r:14,show:()=>!(S.c4.stage==='climb'||S.c4.stage==='mia')},{id:'granny',c:28,r:14},{id:'mia',c:33,r:14,sc:0.82,show:()=>S.c4.stage!=='mia'},{id:'mother',c:37,r:14}];
  m.portals=[{c:3,r:14,to:'orma1',label:'흙 계단'}];m.start={c:6,r:14};m.brazier={c:30,r:14};MAPS.burrow=m;
  /* 긁힌 손의 언덕 */
  m=mkMap('orma2','긁힌 손의 언덕',80,44,'orma');m.bright=0.2;solid(m,0,0,0,43);solid(m,79,0,79,43);solid(m,1,41,78,43);
  [[37,[[4,30],[48,76]]],[33,[[18,44],[56,74]]],[29,[[6,26],[34,60]]],[25,[[20,48],[56,76]]],[21,[[6,30],[40,64]]],[17,[[20,44],[52,72]]],[13,[[30,56]]],[9,[[34,48]]]]
    .forEach(([r,l])=>l.forEach(([a,b])=>plat(m,a,b,r)));
  [[10,37,40],[60,37,40,'H'],[24,33,36],[64,33,36],[20,29,32],[40,29,32,'H'],[24,25,28],[58,25,28],[26,21,24],[60,21,24,'H'],[24,17,20],[56,17,20],[34,13,16],[54,13,16],[40,9,12,'H']]
    .forEach(([c,a,b,t])=>climb(m,c,a,b,t));
  m.portals=[{c:2,r:40,to:'orma1'},{c:45,r:8,to:'hilltop',label:'언덕 꼭대기'}];
  m.spawns=[[16,40,'dog'],[40,40,'dog'],[66,40,'dogp'],[14,36,'dog'],[66,36,'dog'],[30,32,'dogp'],[66,32,'dog'],[14,28,'dog'],[48,28,'dogp'],
    [34,24,'dog'],[70,24,'dogp'],[18,20,'dogp'],[52,20,'dog'],[30,16,'dog'],[64,16,'dogp'],[44,12,'dogp']].map(([c,r,mob])=>({c,r,mob}));
  MAPS.orma2=m;
  /* 언덕 꼭대기 */
  m=mkMap('hilltop','언덕 꼭대기',50,22,'orma');m.bright=0.22;m.safe=true;m.hilltop=true;solid(m,0,0,0,21);solid(m,49,0,49,21);
  solid(m,1,19,9,21);solid(m,10,17,40,21);solid(m,41,19,48,21);plat(m,21,24,11);climb(m,22,11,16,'H');
  m.npcs=[{id:'sar',c:19,r:16,show:()=>S.c4.stage==='climb'||S.c4.stage==='after'||S.c4.done&&!(S.c5&&S.c5.phase==='approach')},{id:'mia',c:4,r:18,sc:0.82,show:()=>S.c4.stage==='mia'}];
  m.portals=[{c:46,r:18,to:'orma2',label:'언덕길',hidden:()=>S.c5&&S.c5.started&&!S.c5.done}];m.bigTorch={c:25,r:17};MAPS.hilltop=m;
  /* 그늘계 */
  m=mkMap('shade','그늘계',92,20,'shade');m.bright=1;m.shade=true;m.safe=true;solid(m,0,0,0,19);solid(m,91,0,91,19);solid(m,1,17,90,19);
  solid(m,20,16,24,16);solid(m,44,16,47,16);solid(m,66,16,71,16);solid(m,83,16,90,16);
  m.start={c:4,r:16};m.exitC=87;MAPS.shade=m;
})();
const visNPCs=()=>M.npcs.filter(n=>{
  if(n.show&&!n.show())return false;
  if(n.id!=='bran'||!S.tagUnlocked||npcQuestState('bran'))return true;
  const ch=chOf(M.id);return !!(ch&&!chs(ch.id).done&&ch.beats.some(b=>b.when?.talk==='bran'&&(!b.when.map||b.when.map===M.id)&&beatReady(ch,b)));
});
const visPortals=()=>M.portals.filter(p=>!(p.hidden&&p.hidden()));

/* ---------- 장면 연출 ---------- */
function scene(list,after){const go=i=>{if(i>=list.length){if(after)after();return;}const [npc,who,lines]=list[i];talk(npc,who,Array.isArray(lines)?lines:[lines],null,()=>go(i+1));};go(0);}
function startCh4(){S.c4.started=true;if(!S.tagUnlocked){S.tagUnlocked=true;calc(C.bran);C.bran.hp=C.bran.st.hpMax;}
  if(!S.inv.etc.fish&&!(S.quests.q5&&S.quests.q5.st==='done'))addItem('fish',1);
  S.state='chcard';S.c4.cardT=0;S.c4.card={t1:'1부 「만기」 · 4장',t2:'긁힌 손의 언덕'};
  S.c4.afterCard=()=>scene([['','',['루센을 떠난 지 이틀. 카논까지는 장부원이 세운 등불길을 따라 열이레가 걸린다. 등불이 닿는 곳에는 녹틸이 오지 않는다고 했다.','그런데 등불길 쉼터마다 희년회가 사람을 심어 두었다. 장부문을 스스로 긁어 내고 장부원과 맞서는 사람들이다. 그들은 \'장부에 기록되지 않는 아이\'를 찾고 있었다.','브란은 등불길을 벗어나 오르마를 가로지르기로 했다. 차광력 945년 칙령으로 장부원이 등불을 거둬 간 땅이다. 장부원 지도에서 오르마는 빈칸이다. 배급도, 청구 기록도, 갚은 기록도 없다.']],
    ['seon','세온',['(지난밤 북쪽 하늘에서 붉은 불빛이 깜박였다. 짧게 세 번, 길게 두 번. 희년회가 쓰는 열석 신호였다.)','(오르마 들판에는 거리를 가늠할 만한 게 없었다. 나무도 집도 길도 없이, 똑같은 높이의 횃대만 사방에 솟아 있다. 언덕 위에서 타는 불은 아무리 걸어도 가까워지지 않았다.)']],
    ['bran','브란',['불은 켜지 마. 빛을 들고 걸으면 멀리서도 보여. 희년회한테도, 녹틸한테도.','저 언덕까지 가자. 저기만 불이 켜져 있어. 누군가 아직 저기 산다는 뜻이야.']]],()=>hint('orma','오르마에서 광을 많이 쓰면 들개 무리가 몰려온다 · 동쪽으로 걸어가 보자'));}
function meetSar(){S.c4.met=true;
  scene([['sar','???','거기서 멈춰. 불도 안 켜고 오르마를 지나가는 사람은 둘 중 하나지. 겁을 잃었거나, 불빛에 얼굴을 보이면 곤란하거나. 당신들은 어느 쪽이야?'],
    ['bran','브란','장부원 3급 추심관 브란. 등롱급입니다. 여기서 빚을 거둘 생각은 없어요. 지나가기만 하면 됩니다.'],
    ['sar','???',['오르마엔 지나가는 길이 없어. 사십 년 전에 당신들 장부원이 다 끊었거든.','(사내의 시선이 브란의 어깨 너머, 세온의 왼손에서 멈춘다.) …루센 등대에 불을 붙였다는 아이가 너구나.','새벽에 루센 쪽에서 열석 신호가 왔어. 짧게 세 번, 길게 두 번. 루센 불씨, 그러니까 루센에 숨어 사는 희년회가 보낸 거다. 장부에 기록되지 않는 아이가 추심관과 함께 등불길을 벗어났으니, 발견하면 붙잡아 두라고.']],
    ['bran','브란','그래서 우릴 붙잡을 겁니까?'],
    ['sar','???','그건 내가 정해. 루센 사람들이 정하는 게 아니고. (사내가 마침내 쇠뇌를 내린다.) 해가 졌으면 손님을 들판에 세워 두지 않아. 추심관이라도 마찬가지야. 들개들이 움직이기 전에 따라와.'],
    ['','','(사내는 자신을 사르라고 소개했다.)']],
    ()=>{toast('갈대 구멍이 열렸다 · 사르를 따라 굴마을로',3);goMap('burrow');save();});}
function burrowIntro(){S.c4.burrowSeen=true;
  scene([['sar','사르',['굴마을이야. 땅 위에 집을 지으면 열이 다 날아가. 땅속에서는 조금 더 버틸 수 있지. 크론족에게 배운 방식이야.']],
    ['mia','미아','(아이가 기어 와 세온의 외투를 만지더니, 왼손을 잡아 뒤집어 본다. 아이의 손바닥에도 거의 꺼진 장부문이 새겨져 있다.)'],
    ['seon','세온','(세온은 굴마을 사람들의 손을 살폈다. 어른들의 손바닥에는 대개 거칠게 아문 흉터가 있었다. 장부문을 긁어 낸 자리다. 아이들의 손바닥에는 흐린 장부문이 남아 있었다.)'],
    ['sar','사르',['아이들 손은 안 긁어. 자기 빚을 어떻게 다룰지는 스스로 정해야지. 열여섯이 되면 선택하게 해.']],
    ['seon','세온','긁지 않으면 어떻게 돼요?'],
    ['sar','사르',['부모에게서 넘어온 빚이 아이 장부에 남아. 이름을 올리는 순간부터 오르마의 빚을 나눠 갖는 거야.','그렇다고 문양을 긁으면 빚이 없어지는 것도 아냐. 빛을 더는 빌릴 수 없을 뿐이지. 어느 쪽이든 캄캄해. 그래도 스스로 거부한 쪽이 덜 억울하겠지.']],
    ['sar','사르','오늘 밤은 여기서 묵어. 굴 사람들 일이나 좀 거들면서. 한밤중에 횃대에 올라갈 거야.']],()=>hint('burrow','NPC 머리 위 ! 를 찾아 말을 걸어 보자'));}
function hilltopFire(){S.c4.fire=true;
  scene([['sar','사르','(사르가 사다리를 올라가 붉은 갈대를 쏟는다. 마른 가지가 터지는 소리와 함께 새 불길이 오른다. 노란빛과 붉은빛이 섞인 불이 위로 갈수록 하얘지고, 불똥은 별처럼 높이 날아올라 사라진다.)'],
    ['sar','사르',['이 갈대는 햇빛을 먹고 자랐어. 해 자체가 빌려 온 거니까 갈대가 품은 빛도 빌린 거지.','한 철 동안 갈대 속에 쌓인 빛을 태워서 되돌려 보내는 거야. 저 하얀 불똥이 그거고.']],
    ['seon','세온','빛을 돌려주는 거군요.'],
    ['bran','브란','장부원은 그걸 갚은 것으로 기록하지 않습니다. 장부문을 거친 빛만 갚은 빛으로 인정하니까요.'],
    ['sar','사르',['장부원은 그렇겠지. 하지만 해가 응답해. 다른 곳보다 이 언덕에 햇빛이 반 시각 더 오래 머물거든. 여기 갈대만 붉게 자라는 것도 그 뒤부터야.','밤마다 태우는 건 한 줌뿐이야. 지금 속도로 오르마 사람들 빚을 전부 갚으려면 삼천 년은 걸려. 직접 계산해 봤어.']],
    ['seon','세온','그런데도 매일 올라오세요?'],
    ['sar','사르',['(사르가 왼손목에 두른 낡은 붉은 천을 만진다. 풀린 실밥 아래로 장부문을 긁어 낸 흉터가 보인다.)','원래 아내가 하던 일이거든. 아내는 문양을 긁지 않았어. 자기 빚을 그대로 지고 매일 밤 갈대 한 줌을 태웠지. 없는 척하는 것보다 조금씩이라도 갚는 게 낫다면서.','난 그런 아내가 바보 같다고 했어. …지금도 그렇게 생각해.']],
    ['sar','사르','루센 등대를 켠 게 너라며? 얼마나 빌렸어?'],['seon','세온','저도 몰라요.'],
    ['sar','사르',['루센 사람들은 너로 장부원과 거래할 수 있다고 믿겠지. 장부에 없는 아이니까 마음대로 빌리고 갚지 않아도 된다고.','하지만 나는 다르게 봐. 빌려 가고 돌려주지 않는 자들은 이미 장부원에 충분해.','(브란의 어깨가 굳는다.)','날이 밝으면 정할게. 너희를 루센에 넘길지, 그냥 보내 줄지.','한 가지는 기억해. 밤에 불을 켜는 곳은 오르마에서 여기뿐이야. 다른 데서 불을 밝히면 들개가 와. 이 불만은 피하지. 왜 그런지는 나도 몰라.']],
    ['seon','세온','(하얀 불똥이 솟을 때마다 왼손에 간지러운 온기가 스친다. 어두운 장부문 가장자리가 눈 한 번 깜빡일 새보다 짧게 희어졌다 돌아온다. 세온은 손을 꽉 쥐었다. 아무에게도 말하지 않았다.)'],
    ['bran','브란','(몸을 낮추고 손을 들어 둘을 멈춰 세운다.) …갈대 소리가 바람과 반대로 움직여. 언덕을 둥글게 둘러싸고 있어.'],
    ['sar','사르',['십삼 년 동안 이 불 근처에는 온 적이 없는데. (세온을 흘끗 보고는 시선을 돌린다.)','…굴마을 입구 쪽이야. 안에는 불도 없어. 놈들이 굴로 들어갈 이유가…….']]],
    ()=>{S.c4.stage='mia';S.shake=3;toast('미아가 갈대 구멍에서 기어 나왔다! 왼쪽 비탈 아래로',3.4);save();});}
function enterShade(){S.c4.carry=true;S.c4.G=0;S.c4.lungeT=2.5;S.c4.branT=1.4;P.cur='seon';S.flash=1;S.shake=4;S.win=null;
  loadMap('shade',null);S.c4.inShade=true;
  if(!S.c4.shadeSeen){S.c4.shadeSeen=true;scene([['seon','세온',['(굴에서 나온 미아를 쫓아 비탈을 내려가다, 횃대 빛이 끊기는 경계를 넘었다. 세상이 뒤집혔다.)','(하늘은 오래된 종이처럼 바랜 흰색이고, 먹물을 쏟은 듯한 땅에는 반듯한 흰 선이 칸을 긋고 있다. 장부의 괘선이다. 여기서는 땅이 장부의 한 페이지였다. 발밑의 그림자가 사람의 것이라기엔 너무 크고 깊게, 비탈을 따라 끝도 없이 퍼져 있다. 몸 곳곳에서 느리게 빛이 빠져나간다.)']],
    ['mia','미아','세온 형.'],
    ['seon','세온',['(아이 뒤에 들개들이 서 있다. 흰 하늘 아래에서 개들의 털은 회색으로 보였다. 농가에서 키우던 양치기 개 같았다. 몸에는 작은 글씨들이 빽빽하게 얼룩져 있다. 장부 안쪽에서는 잃어버린 옛 모습으로 돌아오는지도 몰랐다.)','(맨 앞에 선 개의 앞다리에 붉은 천 조각이 묶여 있다. 색을 잃은 세상에서 그것만 또렷하게 빨갰다.)','(개들이 세온의 그림자 웅덩이 앞에서 맴돌며 숨을 쉰다. 그 숨결 사이로 숨어 있던 목소리가 들린다. "얼마. 다 주면 돌아갈 수 있어. 얼마. 배가 고파. 얼마. 집에 가고 싶어.")']],
    ['seon','세온','(하얀 하늘을 가르며 사슬이 날아온다. 여기서 브란의 쇠사슬은 땅의 괘선과 똑같은 흰 줄이다. 사슬이 개 한 마리를 감자 몸에 적힌 글자가 하나씩 떨어져 사슬을 거슬러 올라가고, 마지막 글자까지 사라지자 개도 흔적 없이 없어진다.)'],
    ['bran','브란','(언덕 위, 횃대 빛이 닿는 경계에서) 발밑을 봐! 그림자가 다리에 붙기 전에 걸어서 이리 와! 손을 뻗지 말고, 한 걸음씩!']],()=>hint('shade','오른쪽 하얀 구멍까지 걸어가자 · 멈추거나 뛰면 그늘이 차오른다 · 미아를 안고 있어서 싸울 수 없다'));}
  else toast('다시, 걸어서 하얀 구멍까지',2);}
function failShade(){S.c4.fails++;toast('그늘이 발에 붙었다… 처음부터 다시 걷자',2.6);S.flash=0.6;enterShade();}
function leaveShade(){S.c4.carry=false;S.c4.inShade=false;S.flash=1;S.c4.stage='after';loadMap('hilltop',null);P.x=12*TS;P.y=17*TS-P.h;S.cam.x=0;
  for(const id in C){C[id].hp=Math.max(C[id].hp,Math.ceil(C[id].st.hpMax*0.4));}
  scene([['bran','브란',['그늘계야. 빚이 무거운 땅에서 빛까지 끊기면 그쪽으로 떨어져. 추심관은 거기서 움직이는 훈련을 받아. 하지만 넌 아니잖아.','…네 그림자를 봤어. 추심관으로 십이 년을 일하면서 그림자가 발밑에 붙어 있지 않은 사람은 처음 봤다.','그늘의 크기는 진 빚의 크기야. 네 빚이 그만큼 크다는 뜻이지.']],
    ['seon','세온','하지만 장부에는 아무것도…….'],['bran','브란','장부에는 없지. 그늘에는 있어.'],
    ['sar','사르','미아. (아이를 받아 안는다. 달래지도 등을 두드리지도 않고, 장부문이 있는 아이의 왼손을 제 손으로 감싼 채 오래 안고 있다.)'],
    ['mother','미아 어머니','(미아를 받아 안고 세온을 본다. 무언가 말하려다 그만두고, 흉터 있는 왼손을 가슴에 댔다가 내린다. 장례식에서 보던 인사다. 이곳에서는 고마움을 전할 때도 쓰는 모양이었다.)'],
    ['sar','사르','그늘에 들어갔지? 거기서 개들도 봤어?'],
    ['seon','세온','개 한 마리가 앞다리에 빨간 천을 묶고 있었어요.'],
    ['sar','사르','(사르가 굳었다. 바람이 갈대를 한꺼번에 기울이고, 그의 손목에 감긴 붉은 천에서도 풀린 실밥이 나부낀다. 아무도 묻지 않았고, 아무도 대답하지 않았다.)'],
    ['bran','브란','…소리가 끊겼어.']],kingRises);}
/* 들개왕 장면은 later로 이어진다 — 그 사이 맵을 옮기거나(loadMap이 tq를 비운다) 저장 후 다시 불러오면 4장이 'after'에 멈춘다 → 언덕에서 다시 잇는다 */
let C4_KQ=null;const c4KingPending=()=>!!(C4_KQ&&tq.includes(C4_KQ));
function kingRises(){S.c4.kingT=0.001;S.shake=3;toast('남쪽에서 개 울음이 하나, 둘, 스물…',3);
  C4_KQ={t:4.5,fn:()=>scene([['sar','사르','올 게 왔네. 저 아이가 오르마에 들어왔을 때부터 예상했어.'],
    ['sar','사르',['체불의 들개왕. 오르마에서는 그렇게 불러. 십삼 년 전부터 해마다 셈날쯤 나타나 사람을 한 명씩 데려갔어.','셈날은 동짓날, 온 아르타가 등불을 끄고 한 해 장부를 맞추는 날이야.']],
    ['seon','세온','데려가요? 먹는 게 아니라?'],['sar','사르','먹지는 않아. 데려가. 우리는 그 둘의 차이를 알아. …그런데 올해는 아직 셈날도 안 됐는데.'],
    ['seon','세온',['(남쪽 지평선에서 검은 형체가 몸을 일으킨다. 낮은 언덕인 줄 알았던 그것은 수백 마리 들개가 서로 엉겨 붙은 거대한 개였다. 사람 키 세 배인 횃대가 그 앞다리 무릎에도 못 미친다. 얼마. 얼마. 얼마.)','(머리를 이루는 개들이 일제히 같은 곳을 향한다. 불빛 아래 세 사람 중에서도 세온이다. 왼손의 장부문이 하얗게 타오른다. 등 뒤에 숨겨도 빛이 손가락 사이로 새어 나온다.)','(모든 개가 숨을 멈춘다. 늘 반복하던 \'얼마\'가 끊기고, 세온은 처음으로 그늘계 밖에서 녹틸의 말을 분명하게 알아들었다.)']],
    ['','','찾았다.']],
    ()=>{S.c4.found=0.001;S.shake=6;S.flash=0.5;C4_KQ={t:3,fn:()=>{if(qActive('q8'))S.quests.q8.n=1;completeQuest('q8');S.c4.done=true;S.c4.stage='done';S.chEnd={t1:'1부 「만기」 · 4장',t2:'긁힌 손의 언덕',sub:'들개왕이 세온을 찾았다.',info:'Lv '+S.lv+' · 그늘계 재시도 '+S.c4.fails+'번',btn:'5장 「들개왕」 시작 (Enter)',next:startCh5,alt:'잠시 사냥하기'};S.state='chend';S.c4.cardT=0;save();}};tq.push(C4_KQ);})};tq.push(C4_KQ);}

/* ---------- NPC 대화 ---------- */
const _npcTalk0=npcTalk;npcTalk=function(id){
  if(id==='sar'&&M.id==='hilltop'&&S.c4.done&&S.c5&&!S.c5.started){talk('sar','사르',['들개왕이 언덕 아래서 기다리고 있어. 올해는 셈날도 오기 전에 왔어.'],[{label:'5장 「들개왕」 시작',fn:startCh5},{label:'아직',fn:()=>{}}]);return;}
  if(id==='sar'&&M.id==='hilltop'&&S.c5&&S.c5.started&&!S.c5.done)return;
  if(id==='sar'&&M.id==='hilltop'){if(S.c4.stage==='climb'&&!S.c4.fire){hilltopFire();return;}if(S.c4.stage==='mia'){toast('미아에게 먼저!');return;}}
  if(id==='mia'&&S.c4.stage==='mia'){toast('미아가 비탈을 내려간다 · 뒤따라 왼쪽으로!');return;}
  const qs=npcQuestState(id);
  if(['sar','granny','mia','mother'].includes(id)&&!qs){const L={sar:S.c4.done?'들개왕이 아직 언덕 아래에 있다. 올해는 셈날 전에 왔다.':'해가 지면 손님을 밖에 두지 않는다. 그게 손님이 추심관이라도.',
      granny:'쓴맛이 나지? 그래도 뜨겁다.',mia:S.c4.done?'세온 형, 손 또 하얘졌어?':'세온 형, 손 보여 줘.',mother:'(여자는 흉터 있는 왼손을 소매 안으로 감췄다.)'}[id];
    talk(id,NPCNAME[id],[L]);return;}
  _npcTalk0(id);};
const _qBump0=qBump;
function acceptHook(qid){if(qid==='q8'){S.c4.stage='climb';toast('언덕 꼭대기 횃대에서 사르가 기다린다 · 들판 동쪽 → 긁힌 손의 언덕',3.4);}}

/* ---------- 매 프레임 ---------- */
function ch4Pre(dt){if(ch5Pre(dt))return;if(ch6Pre(dt))return;if(ch7Pre(dt))return;if(ch8Pre(dt))return;if(engPre(dt))return;
  if(M.shade){for(const k of ['attack','sk1','sk2','sk3','sk4','claim','harvest','repay','tag','pot1','pot2'])pressed[k]=false;P.cur='seon';}
  if(M.id==='orma1'&&!S.c4.started){startCh4();return;}
  if(M.id==='orma1'&&!S.c4.met&&P.x>56*TS&&S.state==='play'){meetSar();return;}
  if(M.id==='burrow'&&!S.c4.burrowSeen&&S.state==='play'){burrowIntro();return;}
  if(M.id==='hilltop'&&S.c4.stage==='after'&&!S.c4.done&&S.state==='play'&&!c4KingPending()){kingRises();return;}
  if(M.id==='hilltop'&&S.c4.stage==='mia'&&P.x<7*TS&&S.state==='play'){toast('"세온!" 브란이 이름을 불렀다. 두 번.',2);enterShade();return;}}
function ch4Post(dt){ch5Post(dt);ch6Post(dt);ch7Post(dt);ch8Post(dt);engPost(dt);const c4=S.c4;
  if(c4.kingT>0)c4.kingT+=dt;if(c4.found>0)c4.found+=dt;
  if(!M.shade)return;
  /* 한 칸 턱은 걸어서 오른다 */
  const dir=(keys.right?1:0)-(keys.left?1:0);if(P.hitWall&&dir&&P.onGround){const c=Math.floor((dir>0?P.x+P.w+1:P.x-1)/TS),rf=Math.floor((P.y+P.h-1)/TS);
    if(isSolid(c,rf)&&!isSolid(c,rf-1)&&!isSolid(c,rf-2)){P.y=rf*TS-P.h-0.5;P.x+=dir*2;}}
  const moving=P.onGround&&Math.abs(P.vx)>20&&!P.dashT;
  let d=2;if(!P.onGround)d+=16;else if(moving)d-=12;else d+=7;if(pressed.jump)c4.G+=8;if(pressed.dash)c4.G+=12;
  c4.G=clamp(c4.G+d*dt,0,100);const ch=A();ch.L=Math.max(0,ch.L-2*dt);
  if(c4.G>=100){failShade();return;}
  /* 브란의 하얀 줄 */
  c4.branT-=dt;if(c4.branT<=0){c4.branT=2.2;let tg=null,bd=90;for(const e of enemies){if(e.gone||e.kind!=='sdog')continue;const dd=Math.abs(e.x+e.w/2-P.x-P.w/2);if(dd<bd){bd=dd;tg=e;}}
    if(tg){tg.gone=true;tg.dis=0.6;const bx=M.exitC*TS-6,by=16*TS-30;vfx.push({k:'wline',x0:bx,y0:by,x:tg.x+tg.w/2,y:tg.y+tg.h/2,t:0.5,T:0.5});
      for(let i=0;i<18;i++)parts.push({x:tg.x+Math.random()*tg.w,y:tg.y+Math.random()*tg.h,vx:(bx-tg.x)*0.8*(0.6+Math.random()*0.5),vy:(by-tg.y)*0.8*(0.6+Math.random()*0.5),life:0.6+Math.random()*0.4,col:'#2a2a32',g:false});}}
  /* 속삭임 */
  c4.whisperT-=dt;if(c4.whisperT<=0){c4.whisperT=2+Math.random()*2;const l=enemies.filter(e=>!e.gone&&e.d.shade);if(l.length){const e=l[Math.floor(Math.random()*l.length)];
    const W=['얼마.','얼마. 다 주면 돌아갈 수 있어.','얼마. 배가 고파.','얼마. 집에 가고 싶어.','얼마.'];floats.push({x:e.x+e.w/2,y:e.y-6,t:W[Math.floor(Math.random()*W.length)],life:1.6,col:'#3a3a44'});}}
  c4.lungeT-=dt;
  if(P.x>=M.exitC*TS-4)leaveShade();}
function updateShadeDog(e,dt){const c4=S.c4;if(e.ph==null){e.ph=Math.random()*6;e.off=(Math.random()<0.5?-1:1)*(50+Math.random()*50);if(e.kind==='rdog')e.off=-80;}
  const px=P.x+P.w/2;
  if(e.state==='tele'){e.t-=dt;e.vx=0;if(e.t<=0){e.state='leap';e.vx=sign(px-(e.x+e.w/2))*190;e.vy=-210;}}
  else if(e.state==='leap'){if(e.onGround&&e.vy>=0){e.state='walk';}
    if(overlap(P,e)&&P.inv<=0){P.inv=0.9;c4.G=Math.min(100,c4.G+18);const ch=A();ch.hp=Math.max(1,ch.hp-8);dmgs.push({x:P.x+P.w/2,y:P.y-4,v:8,life:1,vy:-30,kind:'hurt'});P.vx=sign(P.x-e.x)*120;P.vy=-120;floats.push({x:px,y:P.y-16,t:'그늘 +18',life:0.9,col:'#2a2a32'});}}
  else{const tx=px+e.off+Math.sin(S.time*1.3+e.ph)*14,dx=tx-(e.x+e.w/2);e.vx=Math.abs(dx)>6?sign(dx)*Math.min(e.d.spd,Math.abs(dx)*2):0;e.face=sign(px-(e.x+e.w/2))||1;
    if(e.kind==='sdog'&&c4.lungeT<=0&&Math.abs(px-(e.x+e.w/2))<120&&e.onGround){c4.lungeT=2.6+Math.random()*1.6;e.state='tele';e.t=0.5;}}
  e.vy=Math.min(e.vy+1000*dt,440);moveX(e,e.vx*dt);moveY(e,e.vy*dt);}
function spawnShadeDogs(){const xs=[14,22,30,38,48,56,64,74,80];for(const c of xs){const e=mkMob('sdog',c,16,null);enemies.push(e);}const r=mkMob('rdog',2,16,null);enemies.push(r);}

/* ---------- 장 시작 카드 · 끝 카드 ---------- */
function ch4State(dt){const c4=S.c4;c4.cardT+=dt;
  if(S.state==='chcard'){if(c4.cardT>3.2||(c4.cardT>0.8&&pressed.ok)){S.state='play';const f=c4.afterCard;c4.afterCard=null;if(f)f();}}
  else if(S.state==='chend'){if(c4.cardT>2&&pressed.ok)endCard(true);}}
function endCard(go){const E=S.chEnd||{};S.state='play';save();if(go&&E.next)E.next();else if(!go&&E.next)toast('언덕 꼭대기의 사르에게 말을 걸면 다음 장이 시작된다',3.4);}
function drawCh4HUD(){const c4=S.c4;if(!c4)return;
  if(M.shade&&S.state!=='chend'){const x=UW/2-160,y=40;rr(x,y,320,30,8,'rgba(250,248,240,0.92)','#1a1a20');txt('그늘',x+14,y+20,13,'#1a1a20','left','900');
    bar(x+52,y+9,214,13,c4.G,100,'#3a3a44','#0a0a10');txt(Math.floor(c4.G)+'%',x+306,y+20,12,'#1a1a20','right','800');
    txt('걸어라 · 멈추거나 뛰면 그늘이 붙는다',UW/2,y+46,12,'#2a2a32','center','700');}
  if(S.state==='chcard'){const a=Math.min(1,c4.cardT*1.5,Math.max(0,(3.2-c4.cardT)*2));u.fillStyle=`rgba(6,6,12,${0.85*a})`;u.fillRect(0,0,UW,UH);u.globalAlpha=a;
    txt(c4.card.t1,UW/2,UH/2-30,18,'#c8b48a','center','700');otxt(c4.card.t2,UW/2,UH/2+20,44,'#fff0d0','#3a1a10','center','900');u.globalAlpha=1;}
  if(c4.found>0&&!c4.done&&S.state!=='chend'){const a=Math.min(1,c4.found);u.globalAlpha=a;otxt('찾았다.',UW/2,UH/2-40,54,'#f4f0e8','#0a0a10','center','900');u.globalAlpha=1;}
  drawCh5HUD();drawCh8HUD();engHUD();
  if(S.state==='chend'){const E=S.chEnd||{t1:'1부 「만기」 · 4장',t2:'긁힌 손의 언덕',sub:'',info:'',btn:'계속 (Enter)'};const a=Math.min(1,c4.cardT);u.fillStyle=`rgba(6,6,12,${0.8*a})`;u.fillRect(0,0,UW,UH);u.globalAlpha=a;
    rr(UW/2-280,140,560,240,14,'rgba(251,245,230,0.96)','#a8743a');txt(E.t1,UW/2,186,15,'#8a6a3a','center','700');
    otxt(E.t2,UW/2,230,36,'#c8341a','#3a1a00','center','900');txt(E.sub,UW/2,266,15,'#3a2a10','center','700');txt(E.info,UW/2,292,13,'#7a6a50','center','600');
    if(c4.cardT>2){if(E.alt){btn(UW/2-200,318,220,32,E.btn,()=>endCard(true));btn(UW/2+30,318,170,32,E.alt,()=>endCard(false));}else btn(UW/2-100,318,200,32,E.btn,()=>endCard(true));}u.globalAlpha=1;}}

/* ---------- 그리기 ---------- */
let kingC=null;
function buildKing(){const w=300,h=190,c=mkC(w,h),x=c.getContext('2d');const inside=(X,Y)=>{
    const e=(X-160)**2/100**2+(Y-92)**2/40**2<1,leg=[[70,96],[110,92],[190,96],[226,92]].some(([lx,ly])=>X>lx-14&&X<lx+14&&Y>ly&&Y<h-2),
      head=(X-52)**2+(Y-56)**2<34**2,snout=X>4&&X<40&&Y>58&&Y<80,ear=(X>30&&X<50&&Y>8&&Y<40&&(X-30)>(40-Y)*0.4)||(X>62&&X<82&&Y>4&&Y<38&&(X-62)>(38-Y)*0.4),
      tail=X>250&&X<290&&Y>40&&Y<70&&Y>40+(X-250)*0.2;return e||leg||head||snout||ear||tail;};
  x.fillStyle='#0a0a10';for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++)if(inside(X,Y))x.fillRect(X,Y,1,1);
  for(let i=0;i<520;i++){const X=Math.floor(h2(i,3)*w),Y=Math.floor(h2(i,4)*h);if(!inside(X,Y))continue;const f=h2(i,5)<0.5;
    x.fillStyle=h2(i,6)<0.5?'#16141c':'#201c26';x.fillRect(X-4,Y-2,8,4);x.fillRect(X+(f?-6:4),Y-4,3,3);x.fillStyle='#2c2632';x.fillRect(X+(f?-6:5),Y-5,1,1);
    if(h2(i,8)<0.08){x.fillStyle='#e8d8c8';x.fillRect(X+(f?-5:5),Y-3,1,1);}}
  return c;}
function drawCh4BG(cam){if(engBG(cam))return true;if(drawCh8BG(cam))return true;if(drawCh7BG(cam))return true;if(drawCh6BG(cam))return true;if(drawCh5BG(cam))return true;if(M.theme==='shade'){g.fillStyle='#ece6d6';g.fillRect(0,0,W,H);g.fillStyle='rgba(180,170,150,0.25)';for(let i=0;i<40;i++){const y=(h2(i,2)*H)|0;g.fillRect(0,y,W,1);}
    for(let i=0;i<30;i++){g.fillStyle='rgba(150,140,120,0.18)';g.fillRect((h2(i,9)*W)|0,(h2(i,10)*H)|0,(10+h2(i,11)*40)|0,1);}return true;}
  if(M.theme==='burrow'){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#120c0a');gr.addColorStop(1,'#24180f');g.fillStyle=gr;g.fillRect(0,0,W,H);
    g.fillStyle='#2e2016';for(let i=0;i<24;i++){const x=((h2(i,1)*W*2-cam.x*0.4)%(W+40)+W+40)%(W+40)-20;g.fillRect(x|0,0,1+(i%2),(20+h2(i,2)*60)|0);}return true;}
  if(M.theme==='orma'){renderSky();g.drawImage(skyC,0,0);const yo=Math.round(-cam.y*0.08);
    drawRing();if(M.hilltop)drawKingBG(yo);
    g.fillStyle='#120e14';g.fillRect(0,H-46+yo,W,60);g.fillStyle='#1e161c';g.fillRect(0,H-46+yo,W,1);
    for(let i=0;i<40;i++){const X=((i*64-cam.x*0.25)%2560+2560)%2560-32;if(X>W+32)continue;const Y=H-46+yo;g.fillStyle='#0a080c';g.fillRect(Math.round(X),Y-22,2,22);g.fillRect(Math.round(X)-3,Y-25,8,3);
      if(bgTorchLit(i)){g.fillStyle='rgba(255,250,230,0.25)';g.fillRect(Math.round(X)-6,Y-34,14,10);g.fillStyle='#fff8e0';g.fillRect(Math.round(X)-2,Y-30,6,5);g.fillStyle='#ffb04a';g.fillRect(Math.round(X)-1,Y-27,4,2);}
      else if(h2(i,3)<0.6){g.fillStyle=`rgba(255,120,70,${0.35+0.25*Math.sin(S.time*2+i)})`;g.fillRect(Math.round(X)-1,Y-26,4,1);}}
    return true;}
  return false;}
function drawCh4Things(cam){drawCh5Things(cam);drawCh6Things(cam);drawCh7Things(cam);drawCh8Things(cam);engThings(cam);
  if(M.brazier){const X=M.brazier.c*TS+8-cam.x,Y=(M.brazier.r+1)*TS-cam.y;if(!SceneryArt.interact(g,'brazier',X,Y,48,38)){g.fillStyle='#3a2a20';g.fillRect(X-14,Y-8,28,8);g.fillStyle='#1e140e';g.fillRect(X-12,Y-10,24,3);
    for(let i=0;i<6;i++){g.fillStyle=`rgba(${200+i*8},${70+i*10},40,${0.4+0.4*Math.sin(S.time*1.5+i*1.7)})`;g.fillRect(Math.round(X-9+i*3.4),Y-11,2,2);}
    g.fillStyle='rgba(30,22,18,0.95)';for(const [ox,hh] of [[-40,14],[-30,12],[-22,15],[24,13],[33,15],[42,12],[-50,11],[52,12]]){g.beginPath();g.ellipse(X+ox,Y-hh/2,6,hh/2,0,0,7);g.fill();g.beginPath();g.arc(X+ox+(ox<0?2:-2),Y-hh-3,4,0,7);g.fill();}}}
  if(M.bigTorch){const X=M.bigTorch.c*TS+8-cam.x,Y=M.bigTorch.r*TS-cam.y;const lit=!!(S.c4.fire||S.c4.done);if(SceneryArt.interact(g,lit?'beacon':'beaconOff',X,Y,60,145)){if(lit&&Math.random()<0.4)parts.push({x:M.bigTorch.c*TS+8+rnd(-8,8),y:M.bigTorch.r*TS-140,vx:rnd(-6,6),vy:-30-Math.random()*20,life:2.5,col:'#fff8e8',g:false,spark:true});}else{g.fillStyle='#3a3438';g.fillRect(X-6,Y-100,12,100);g.fillStyle='#4e464a';g.fillRect(X-6,Y-100,3,100);
    for(let r=0;r<100;r+=14){g.fillStyle='#2a2428';g.fillRect(X-6,Y-r-1,12,1);}
    g.fillStyle='#24242a';g.fillRect(X-18,Y-112,36,12);for(let i=0;i<6;i++)g.fillRect(X-18+i*7,Y-120,2,8);
    if(S.c4.fire||S.c4.done||S.c4.stage==='climb'){const lit=S.c4.fire||S.c4.done;const f=Math.floor(S.time*10)%3;
      if(lit){g.fillStyle='#d8702a';g.fillRect(X-15,Y-130-f,30,20+f);g.fillStyle='#f0b04a';g.fillRect(X-11,Y-136-f,22,24+f);g.fillStyle='#fff0c0';g.fillRect(X-6,Y-140-f*2,12,22);g.fillStyle='#ffffff';g.fillRect(X-2,Y-146-f*2,4,10);
        if(Math.random()<0.4)parts.push({x:M.bigTorch.c*TS+8+rnd(-8,8),y:M.bigTorch.r*TS-140,vx:rnd(-6,6),vy:-30-Math.random()*20,life:2.5,col:'#fff8e8',g:false,spark:true});}
      else{g.fillStyle='#a83a2a';g.fillRect(X-12,Y-114,24,2);}}}}
  if(M.shade){const X=M.exitC*TS+8-cam.x,Y=16*TS-cam.y;for(let r=60;r>0;r-=6){g.fillStyle=`rgba(255,255,250,${0.12+(60-r)/60*0.5})`;g.beginPath();g.ellipse(X+10,Y-30,r*0.55,r,0,0,7);g.fill();}
    g.fillStyle='#ffffff';g.beginPath();g.ellipse(X+10,Y-30,16,30,0,0,7);g.fill();
    const F2=frames('bran');draw(g,F2['idle'+(Math.floor(S.time*2)%4)],X-30-CGX,Y-CGY+1,true);
    const L=[];for(const p of parts)if(p.spark)L.push(p);}}
function drawShadeUnder(cam){if(!M.shade)return;const G=S.c4.G,X=P.x+P.w/2-cam.x,Y=P.y+P.h-cam.y;const w=14+G*1.6;g.fillStyle='#000000';g.beginPath();g.ellipse(Math.round(X),Math.round(Y),w,3+G*0.04,0,0,7);g.fill();
  /* 땅 위 괘선이 웅덩이 위로 다시 지나간다 */
  if(G>55){const hh=Math.round((G-55)/45*10);g.fillStyle='#000';g.fillRect(Math.round(X-6),Math.round(Y-hh),12,hh);}}
function drawShadeOver(cam){if(M.hilltop&&!S.c4.done&&(S.c4.found>0||S.c4.kingT>6)){const X=P.x+P.w/2-cam.x+P.face*5,Y=P.y+14-cam.y,a=0.6+Math.sin(S.time*9)*0.3;
    g.fillStyle=`rgba(255,255,255,${a*0.35})`;g.fillRect(Math.round(X-5),Math.round(Y-5),10,10);g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(Math.round(X-2),Math.round(Y-2),4,4);
    for(let i=0;i<4;i++){const an=S.time*3+i*1.57;g.fillRect(Math.round(X+Math.cos(an)*7),Math.round(Y+Math.sin(an)*7),1,1);}}
  if(!M.shade||!S.c4.carry)return;const F2=frames('mia'),img=F2.idle0;const X=P.x+P.w/2-cam.x+P.face*4,Y=P.y-cam.y+4;
  g.save();g.translate(Math.round(X),Math.round(Y));if(P.face<0)g.scale(-1,1);g.drawImage(img,-14,-12,img.width*0.62,img.height*0.62);g.restore();}
function shadeLevelDeco(x,px,p){/* 그늘계 기둥과 괘선 */
  for(let c=1;c<M.cols-1;c+=5){if(M.kingin||h2(c,4)<0.45)continue;const X=c*TS+(h2(c,5)*8|0),hh=40+(h2(c,6)*50|0);px('#08080c',X,17*TS-hh,5,hh);px('#1a1a20',X,17*TS-hh,1,hh);}
  for(let r=0;r<M.rows;r++)for(let c=0;c<M.cols;c++){if(M.grid[r][c]!=='#')continue;const X=c*TS,Y=r*TS;for(let i=0;i<TS;i+=8){px('rgba(236,230,214,0.55)',X+i,Y,1,TS);px('rgba(236,230,214,0.55)',X,Y+i,TS,1);}}}
function ormaLevelDeco(x,px){for(let r=1;r<M.rows;r++)for(let c=0;c<M.cols;c++){const t=M.grid[r][c],up=M.grid[r-1][c];if((t==='#'||t==='=')&&up==='.'){
  const X=c*TS,Y=r*TS;for(let i=0;i<TS;i+=3){if(h2(c*5+i,r)<0.55){const hh=3+(h2(c+i,r*3)*7|0);px(h2(i,c)<0.5?'#5a2228':'#7a3236',X+i,Y-hh,1,hh);px('#a8484a',X+i,Y-hh,1,1);}}}}}
const _loadMap0=loadMap;loadMap=function(id,from){_loadMap0(id,from);if(M.shade)spawnShadeDogs();};
