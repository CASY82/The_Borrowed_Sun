/* ====================== 아이템 ====================== */
const ITEMS={
  coin:{name:'광닢',type:'coin',icon:'coin'},
  hp1:{name:'붉은 약초 차',type:'use',icon:'potion',color:['#ff7a6a','#d23a3a','#7a1a22'],heal:{hp:60},price:30,desc:'HP를 60 회복한다'},
  hp2:{name:'흰 약초 묶음',type:'use',icon:'herb',heal:{hp:200},price:90,desc:'HP를 200 회복한다'},
  mp1:{name:'작은 빛병',type:'use',icon:'potion',color:['#fff2a0','#f2b832','#9a6a10'],heal:{L:25},price:35,desc:'광을 25 채운다(빚을 먼저 갚는다)'},
  mp2:{name:'큰 빛병',type:'use',icon:'potion',color:['#ffffff','#ffe070','#c08a20'],heal:{L:60},price:110,desc:'광을 60 채운다(빚을 먼저 갚는다)'},
  breath:{name:'녹틸 숨결 조각',type:'etc',icon:'crystal',color:['#e8fbff','#8ac8e0','#3a6a8a'],sell:6,desc:'녹틸이 흩어지며 남긴 차가운 숨'},
  soot:{name:'그을음 주머니',type:'etc',icon:'pouch',color:['#4a4048','#2a2228','#140e12'],sell:12,desc:'그을린 녹틸에게서 떨어진 그을음'},
  shard:{name:'빛 조각',type:'etc',icon:'crystal',color:['#fff4c0','#f2b840','#a06a10'],sell:60,desc:'큰 녹틸이 쥐고 있던 빛'},
  hat1:{name:'털모자',type:'equip',slot:'hat',who:'any',icon:'hat',color:['#c89a6a','#8a5a36','#5a3a22'],stats:{def:4,hp:20},price:260,reqLv:3,desc:'바닷바람을 막아 주는 털모자'},
  hat2:{name:'추심관 모자',type:'equip',slot:'hat',who:'bran',icon:'hat',color:['#6a7a96','#3a4660','#1e2638'],stats:{def:8,str:2},price:700,reqLv:8,desc:'챙이 넓은 낡은 모자'},
  coat1:{name:'등대지기 외투',type:'equip',slot:'coat',who:'any',icon:'coat',color:['#8ad6c2','#4f968a','#2e5f5a'],stats:{def:10,hp:40,int:2},price:1200,reqLv:6,desc:'소금기 밴 청록 외투'},
  boots1:{name:'가죽 장화',type:'equip',slot:'boots',who:'any',icon:'boot',color:['#b07a4c','#7a4e2c','#4a2e18'],stats:{def:3,dex:2,speed:6},price:420,reqLv:4,desc:'발이 가벼워진다'},
  ring1:{name:'놋쇠 반지',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#ffe08a','#c89a3a','#7a5a1a'],stats:{luk:3,int:1},price:500,reqLv:5,desc:'배급소에서 쓰던 표식 반지'},
  hook0:{name:'등실 갈고리',type:'equip',slot:'weapon',who:'seon',icon:'hook',stats:{atk:10},starter:true,price:0,desc:'등실 벽에 걸려 있던 쇠갈고리'},
  hook1:{name:'쇠 갈고리',type:'equip',slot:'weapon',who:'seon',icon:'hook',stats:{atk:18,dex:1},price:900,reqLv:5,desc:'날을 새로 세운 갈고리'},
  hook2:{name:'빛 두른 갈고리',type:'equip',slot:'weapon',who:'seon',icon:'hook',stats:{atk:28,int:3},price:2600,reqLv:10,desc:'끝에 등불빛이 맺힌다'},
  chain0:{name:'추심관의 사슬',type:'equip',slot:'weapon',who:'bran',icon:'chain',stats:{atk:13},starter:true,price:0,desc:'오래 쓴 거둠 사슬'},
  chain1:{name:'무거운 사슬 추',type:'equip',slot:'weapon',who:'bran',icon:'chain',stats:{atk:22,str:2},price:1000,reqLv:5,desc:'끝에 추를 단 사슬'}
};
const SHOP=['hp1','mp1','hp2','mp2','hat1','boots1','ring1','hook1','chain1'];
const EQ_SLOTS=[['weapon','무기'],['hat','모자'],['coat','옷'],['boots','신발'],['ring','반지']];

/* ====================== 몬스터 ====================== */
const MOBS={
  noct:{name:'녹틸',lv:2,hp:44,atk:9,xp:12,coin:[6,14],vk:'norm',s:1,spd:30,drops:[['breath',0.45],['hp1',0.07],['mp1',0.06],['hat1',0.015]]},
  burnt:{name:'그을린 녹틸',lv:6,hp:130,atk:18,xp:36,coin:[18,34],vk:'burnt',s:1.2,spd:36,drops:[['soot',0.55],['hp1',0.08],['mp1',0.07],['boots1',0.02],['hook1',0.012],['chain1',0.012],['ring1',0.01]]},
  red:{name:'붉은 녹틸',lv:5,hp:90,atk:15,xp:26,coin:[14,26],vk:'red',s:1.1,spd:52,drops:[['breath',0.5],['mp1',0.1]]},
  tower:{name:'등대 녹틸',lv:8,hp:170,atk:22,xp:48,coin:[26,44],vk:'norm',s:1.25,spd:38,drops:[['breath',0.5],['hp2',0.05],['mp2',0.03],['hat2',0.015],['hook2',0.006]]},
  boss:{name:'큰 녹틸',lv:10,hp:1600,atk:26,xp:700,coin:[380,460],vk:'boss',s:2.4,spd:40,drops:[['coat1',1],['shard',1],['shard',0.6],['hp2',1],['mp2',1]]},
  shadow:{name:'소등 그늘',lv:1,hp:30,atk:8,xp:0,coin:[0,0],vk:'shadow',s:1,spd:40,drops:[]}
};

/* ====================== 퀘스트 ====================== */
const QUESTS={
  q1:{name:'넬의 부탁',npc:'nel',need:{type:'harvest',mob:'any',n:8},reward:{xp:160,coin:300,items:[['hp1',10]]},
     start:'오빠, 녹틸이 언덕길을 타고 마을까지 내려왔어! 여덟 마리만 쫓아 줄래? 쓰러뜨리면 빛과 보상이 나오고, 떨어진 건 가까이 가면 주울 수 있어.',
     prog:'조심해, 오빠. 언덕길에 녹틸이 아직 많아.',done:'고마워, 오빠! 이건 배급소에서 겨우 받아 온 약초 차야. 가져가.'},
  q2:{name:'언덕의 횃대',npc:'nel',pre:'q1',need:{type:'torch',n:3},reward:{xp:420,coin:500,sp:1,items:[['hat1',1]]},
     start:'언덕길과 그을린 비탈에 꺼진 횃대가 세 곳 있어. 불을 붙이면 루센이 조금은 밝아질 거야. 횃대 앞에서 '+KT.up+'.',
     prog:'횃대는 언덕 높은 곳에 있어. 줄을 타고 올라가 봐.',done:'창밖이 밝아졌어. 이 털모자 써. 바람이 차.'},
  q3:{name:'추심관의 셈',npc:'bran',need:{type:'item',item:'soot',n:10},reward:{xp:520,coin:700,items:[['ring1',1]]},
     start:'그을린 비탈의 녹틸은 그을음을 품고 있다. 그을음 주머니 열 개. 셈은 정확하게.',
     prog:'열 개다. 아홉은 열이 아니야.',done:'정확하군. 배급소 표식 반지다. 운이 좀 붙을 거다.'},
  q4:{name:'꺼진 등대',npc:'nel',pre:'q1',need:{type:'lamp',n:1},reward:{xp:900,coin:1000,sp:1,items:[['mp2',5]]},
     start:'오늘 밤에 아버지 배가 들어온단 말이야. 어선단 전부 다 같이. 그런데 등대가 꺼졌어…! 등대 아래에 커다란 녹틸이 버티고 있대. 그걸 쫓고 꼭대기에 불을 켜야 해.',
     prog:'등대는 그을린 비탈 너머야.',done:'오빠가 우리 아버지를 살렸어! 어선 열여덟 척을 전부 다!'}
};

/* ====================== 맵 ====================== */
function mkMap(id,name,cols,rows,theme){const grid=[];for(let r=0;r<rows;r++)grid.push(new Array(cols).fill('.'));
  return {id,name,cols,rows,theme,grid,spawns:[],portals:[],torches:[],npcs:[],deco:[],safe:false,lamp:null,boss:null};}
function solid(m,c0,r0,c1,r1){for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)if(r>=0&&r<m.rows&&c>=0&&c<m.cols)m.grid[r][c]='#';}
function plat(m,c0,c1,r){for(let c=c0;c<=c1;c++)if(m.grid[r][c]==='.')m.grid[r][c]='=';}
function climb(m,c,r0,r1,ch){for(let r=r0;r<=r1;r++)m.grid[r][c]=ch||'|';}
/* 칸 (c,r)에 세운 문 · 사람 · 물건이 줄·사다리와 겹치는가. ↑ 를 함께 쓰므로 바로 옆 칸도 겹친 것으로 본다 */
function nearRope(m,c,r){for(let y=r-1;y<=r+1;y++)for(let x=c-1;x<=c+1;x++){const t=m.grid[y]&&m.grid[y][x];if(t==='|'||t==='H')return true;}return false;}
/* 바닥 높이가 같은 가장 가까운, 줄과 겹치지 않는 칸 */
function offRope(m,c,r){const ok=x=>x>2&&x<m.cols-3&&m.grid[r][x]==='.'&&'#='.includes(m.grid[r+1][x])&&!nearRope(m,x,r);
  for(let d=0;d<12;d++)for(const x of [c-d,c+d])if(ok(x))return x;return c;}
const MAPS={};
(function(){
  /* 루센 마을 */
  let m=mkMap('town','루센 마을',64,22,'town');m.safe=true;solid(m,0,0,0,21);solid(m,63,0,63,21);solid(m,1,18,62,21);
  solid(m,40,16,52,17);plat(m,44,48,13);climb(m,46,13,15,'H');
  m.npcs=[{id:'nel',c:12,r:17},{id:'bart',c:24,r:17},{id:'bran',c:36,r:17}];
  m.portals=[{c:61,r:17,to:'hill1'}];m.start={c:4,r:17};MAPS.town=m;
  /* 루센 언덕길 */
  m=mkMap('hill1','루센 언덕길',100,30,'hill');solid(m,0,0,0,29);solid(m,99,0,99,29);solid(m,1,27,98,29);
  [[6,22],[30,48],[58,74],[82,96]].forEach(([a,b])=>plat(m,a,b,23));
  [[12,28],[40,56],[66,84]].forEach(([a,b])=>plat(m,a,b,19));
  [[4,16],[26,44],[54,70],[80,94]].forEach(([a,b])=>plat(m,a,b,15));
  plat(m,34,60,11);
  climb(m,10,23,26);climb(m,40,23,26,'H');climb(m,88,23,26);climb(m,16,19,22);climb(m,46,19,22);climb(m,70,19,22,'H');
  climb(m,27,15,18);climb(m,55,15,18);climb(m,82,15,18);climb(m,40,11,14,'H');climb(m,58,11,14);
  m.portals=[{c:2,r:26,to:'town'},{c:97,r:26,to:'hill2'}];
  m.torches=[{id:'t1',c:47,r:10}];
  m.spawns=[[20,26],[35,26],[62,26],[78,26],[14,22],[44,22],[66,22],[92,22],[20,18],[50,18],[76,18],[10,14],[36,14],[62,14],[88,14],[42,10],[54,10]].map(([c,r])=>({c,r,mob:'noct'}));
  MAPS.hill1=m;
  /* 그을린 비탈 */
  m=mkMap('hill2','그을린 비탈',100,34,'burnt');solid(m,0,0,0,33);solid(m,99,0,99,33);solid(m,1,31,98,33);
  [[4,20],[28,44],[52,70],[78,95]].forEach(([a,b])=>plat(m,a,b,27));
  [[10,30],[38,60],[68,90]].forEach(([a,b])=>plat(m,a,b,23));
  [[4,24],[32,50],[58,76],[84,96]].forEach(([a,b])=>plat(m,a,b,19));
  [[20,40],[60,86]].forEach(([a,b])=>plat(m,a,b,15));
  climb(m,8,27,30);climb(m,36,27,30,'H');climb(m,60,27,30);climb(m,86,27,30);climb(m,14,23,26);climb(m,42,23,26);climb(m,88,23,26,'H');
  climb(m,20,19,22);climb(m,48,19,22);climb(m,72,19,22);climb(m,22,15,18,'H');climb(m,70,15,18);
  m.portals=[{c:2,r:30,to:'hill1'},{c:97,r:30,to:'arena'}];
  m.torches=[{id:'t2',c:30,r:14},{id:'t3',c:80,r:14}];
  m.spawns=[[15,30,'burnt'],[40,30,'noct'],[65,30,'burnt'],[85,30,'burnt'],[12,26,'noct'],[36,26,'burnt'],[60,26,'burnt'],[90,26,'noct'],
    [20,22,'burnt'],[50,22,'burnt'],[80,22,'burnt'],[12,18,'burnt'],[40,18,'burnt'],[66,18,'burnt'],[90,18,'noct'],[28,14,'burnt'],[74,14,'burnt']].map(([c,r,mob])=>({c,r,mob}));
  MAPS.hill2=m;
  /* 등대 아래 */
  m=mkMap('arena','등대 아래',42,20,'arena');solid(m,0,0,0,19);solid(m,41,0,41,19);solid(m,1,17,40,19);
  plat(m,6,12,14);plat(m,29,35,14);
  m.portals=[{c:2,r:16,to:'hill2'},{c:39,r:16,to:'tower',needBoss:true}];m.boss={c:26,r:16};MAPS.arena=m;
  /* 등대 */
  m=mkMap('tower','등대',22,46,'tower');solid(m,0,0,0,45);solid(m,21,0,21,45);solid(m,1,43,20,45);solid(m,1,0,20,3);
  [37,31,25,19,13].forEach(r=>plat(m,1,20,r));
  climb(m,4,37,42,'H');climb(m,17,31,36,'H');climb(m,4,25,30,'H');climb(m,17,19,24,'H');climb(m,4,13,18,'H');
  m.portals=[{c:9,r:42,to:'arena'}];m.lamp={c:12,r:12};
  m.spawns=[[14,36,'tower'],[8,30,'tower'],[14,24,'tower'],[8,18,'tower']].map(([c,r,mob])=>({c,r,mob}));
  MAPS.tower=m;
})();
