/* ===== R4 녹스 밤시장 · 그늘 극장 (Lv160~225, 엔딩 후 · 3차 각성) — 기획서 5.5 ===== */
regTheme('nx_town','nox',{stars:true,accent:'#ffd890'});regTheme('nx_lane','shadeworld',{accent:'#ffffff'});regTheme('nx_seat','underside',{accent:'#c83a3a'});
regTheme('nx_back','soltar_dark',{accent:'#ffd0a0'});regTheme('nx_stage','eclyard',{accent:'#c83a3a',sky:['#0a0a0e','#1a1418']});
Object.assign(ITEMS,{
  nx_script:{name:'찢긴 대본',type:'etc',icon:'crystal',color:['#f4f0e8','#c8c0b0','#3a3a3a'],sell:900,desc:'연극 「빌린 해」의 찢긴 대본'},
  nx_ring:{name:'막 반지',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#ffd0d0','#c83a3a','#4a0a0a'],stats:{str:20,dex:20,int:20,luk:20,def:40},price:0,reqLv:210,desc:'막을 내린 날의 반지'},
  nx_box:{name:'소리 상자',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#f0f0f0','#8a8a8a','#2a2a2a'],stats:{luk:40,int:20},price:0,reqLv:190,desc:'아직 들어 보지 못한 소리를 담은 상자'}});
const SNDS=['웃음','박수','발소리','속삭임','숨','막 오르는 소리','커튼 소리','먼 종','작은 노래'];SNDS.forEach((n,i)=>ITEMS['nx_snd'+(i+1)]={name:'소리 · '+n,type:'etc',icon:'crystal',color:['#ffffff','#a8a8a8','#2a2a2a'],sell:0,desc:'그늘이 사고파는 소리'});
const NXR=['#0a0a0a','#6a6a6a','#ffffff'];
const NXM=[['nx_a','소리 파는 그늘',163,'pbat',true,319350,691,22584],['nx_b','가면 녹틸',170,'norm',false,435870,754,24565],['nx_c','막간 들개',178,'dog',false,479480,786,26931],['nx_d','조명 나방',186,'moth',true,419920,776,29407],
  ['nx_e','소품 상자 녹틸',194,'crab',false,572140,848,31991],['nx_f','대사 먹는 먹',203,'ink',false,627510,884,35028],['nx_g','박수 박쥐',212,'bat',true,548180,873,38202],['nx_h','커튼 그늘',219,'salt',false,731760,947,40767]];
const NXG=[['hatt27','bootst27'],['coatt27','ringt28'],['hookt28','chaint28'],['coatt29','hatt29'],['ringt30','bootst30'],['hookt31','chaint31'],['coatt32','ringt32'],['hookt33','chaint33']];
NXM.forEach(([id,name,lv,vk,fly,hp,atk,xp],i)=>regMob(id,{name,lv,vk,fly,hp,atk,xp,ramp:NXR,drops:[['nx_script',i===5?0.35:0.15],['hp6',0.04],['hp5',0.06],['mp4',0.06],['nx_snd'+(i+1),0.005]].concat(NXG[i].map(g=>[g,0.01]))}));
RAMPS.nx_boss={base:'norm',ramp:['#0a0a0a','#c83a3a','#ffffff']};
defMob('nx_boss',{name:'막을 내리지 않는 감독',lv:222,hp:150430000,atk:1629,xp:5026920,coin:[62160,93240],vk:'nx_boss',s:3.4,bw:22,bh:15,spd:46,charge:260,summon:'nx_h',drops:[['shard',1],['shard',1],['shard',1],['shard',1],['shard',1],['bond',0.3],['glow',1],['hp6',1],['nx_snd9',1],['hookt33',0.3],['chaint33',0.3],['coatt33',0.3],['hookt33v1',0.25]]});
const NXN=(id,c)=>({id,c,r:18});
buildMap({id:'nx_town',name:'밤시장 어귀',cols:110,rows:22,theme:'nx_town',bright:0.4,safe:true,ground:19,props:[[8,'stall'],[20,'lamp'],[32,'stall'],[46,'banner'],[58,'stall'],[72,'lamp'],[86,'stall'],[100,'door']],
  npcs:[NXN('nx_mask',12),NXN('nx_voice',28),NXN('nx_light',42),NXN('nx_prompt',56),NXN('nx_ticket',96),NXN('nx_child',76)],
  portals:[{c:2,r:18,to:'town',label:'뱃길 · 루센 마을로'},{c:18,r:18,to:'nx_lane',label:'밤시장 골목'},{c:50,r:18,to:'nx_seat',label:'객석 아래'},{c:66,r:18,to:'nx_back',label:'분장실 복도'},{c:106,r:18,to:'nx_s1',label:'무대 아래 1막'}],start:{c:4,r:18}});
MAPS.nx_town.region='nx';
const NXB=[{c:2,to:'nx_town',label:'밤시장 어귀로'}];
regField({id:'nx_lane',name:'밤시장 골목',theme:'nx_lane',type:'A',region:'nx',lv:[160,175],mobs:['nx_a','nx_b','nx_b'],props:['stall','lamp'],portals:NXB,seed:61,bright:0.25});
regField({id:'nx_seat',name:'객석 아래',theme:'nx_seat',type:'C',region:'nx',lv:[174,190],mobs:['nx_c','nx_d','nx_c'],props:['ruin'],portals:NXB,seed:62,bright:0.25});
regField({id:'nx_back',name:'분장실 복도',theme:'nx_back',type:'B',region:'nx',lv:[188,200],mobs:['nx_e','nx_e','nx_d'],props:['door'],portals:NXB,seed:63,bright:0.25});
const LINES=['해는 빌린 것이다.','빌린 것은 갚아야 한다.','그런데 누가 빌려주었지?','장부에는 그 이름이 없다.','처음은 잊혔다.','그래서 공허는 먹는다.','(대본에 없는 장면)','(대본에 없는 장면)','(대본에 없는 장면)','(대본에 없는 장면)','(대본에 없는 장면)','막.'];
for(let i=1;i<=12;i++){const boss=i===12;const mobs=boss?[]:i<=6?Array(8).fill('nx_f'):['nx_g','nx_h','nx_g','nx_h','nx_h','nx_g','nx_h','nx_h'];
  const m=regFloor({id:'nx_s'+i,name:'무대 아래 '+i+'막',theme:'nx_stage',region:'nx',tower:'nx',floor:i,lv:[200,225],mobs,safe:boss,elite:i>=7&&!boss,bright:0.2,
    down:i===1?'nx_town':'nx_s'+(i-1),downLabel:i===1?'밤시장 어귀로':'앞 막',up:i<12?'nx_s'+(i+1):null,upLabel:(i+1)+'막',npcs:[]});m.towerStart='nx_s1';m.line=LINES[i-1];m.lightDur=i>=7?20:30;
  if(i===6){const P0=m.portals.find(p=>p.to==='nx_s7');const h0=P0.hidden;P0.hidden=()=>awLv2()<3||h0();}}
/* 조명: 조명 원 안에서만 제 피해. 조명대(↑) 반경 120px·30초, 세온이 맞힌 자리에 3초 작은 조명 */
const NX_POSTS={nx_lane:8,nx_seat:6,nx_back:6};for(const k in NX_POSTS){const m=MAPS[k];m.lightRule=true;m.lightDur=30;m.posts=Array.from({length:NX_POSTS[k]},(_,i)=>k==='nx_back'?{c:i%2?34:10,r:100-i*16}:{c:offRope(m,Math.round(m.cols*(i+0.5)/NX_POSTS[k]),m.rows-4),r:m.rows-4});}
for(let i=1;i<=12;i++){const m=MAPS['nx_s'+i];m.lightRule=true;m.posts=i===12?[{c:6,r:18},{c:16,r:18},{c:26,r:18},{c:36,r:18}]:i>=7?[{c:20,r:18}]:[{c:10,r:18},{c:28,r:18}];}
const _loadMap_nx=loadMap;loadMap=function(id,from){_loadMap_nx(id,from);S.lights=[];if(M.posts){M.picks=(M.picks||[]).filter(p=>!p.post).concat(M.posts.map((p,i)=>({c:p.c,r:p.r,post:1,id:'post'+i,fn:()=>{S.lights.push({x:p.c*TS+8,y:p.r*TS,r:120,until:S.time+(M.lightDur||30)});qBump('light',1,{map:M.id});toast('조명이 켜졌다',1.2);}})));
    if(!M._postProps){M._postProps=1;M.props.push(...M.posts.map(p=>[p.c,'lamp',p.r]));lvKey=-1;}}
  if(M.line)later(0.6,()=>toast('「'+M.line+'」',3));if(id==='nx_s12'&&!enemies.some(e=>e.d.id==='nx_boss'&&!e.gone))later(1.5,()=>{if(M.id==='nx_s12')regBossSpawn('nx_s12','nx_boss',22,18);});};
function inLight(e){const x=e.x+e.w/2,y=e.y+e.h/2;return (S.lights||[]).some(l=>l.until>S.time&&Math.hypot(x-l.x,y-l.y)<l.r);}
const _hitMob_nx=hitMob;hitMob=function(e,m,kb,tag){if(M.lightRule&&!e.gone){const lit=inLight(e);if(!lit){m*=0.1;if(Math.random()<0.05)floats.push({x:e.x+e.w/2,y:e.y-12,t:'그늘이 웃는다',life:0.8,col:'#c8c8c8'});}
    if(P.cur==='seon')S.lights.push({x:e.x+e.w/2,y:e.y+e.h/2,r:40,until:S.time+3});}return _hitMob_nx(e,m,kb,tag);};
const _harvest_nx=harvest;harvest=function(e,full){const was=e.gone,lit=M.lightRule&&inLight(e);_harvest_nx(e,full);if(!was&&lit)qBump('litkill',1,{map:M.id});if(!was&&M.tower==='nx'&&!M.safe&&!enemies.some(o=>!o.gone&&!o.temp&&o!==e))qBump('floorclear',1,{dungeon:'nx'});};
REG_TICKS.push(dt=>{if(!M.lightRule)return;S.lights=(S.lights||[]).filter(l=>l.until>S.time);for(const l of S.lights)if(l.r>60&&Math.random()<dt*8)burst(l.x+rnd(-l.r,l.r)*0.6,l.y-rnd(0,40),'#fff8d8',1,10);
  if(M.id==='nx_seat'&&S.litRun!=null&&!S.lights.some(l=>l.r>60))S.litRun=0;});
defLook('nx_mask',Object.assign({},LOOK.noxf));defLook('nx_voice',Object.assign({},LOOK.noxw));defLook('nx_light',Object.assign({},LOOK.porter));defLook('nx_prompt',Object.assign({},LOOK.lscribe));defLook('nx_ticket',Object.assign({},LOOK.tclerk));
defLook('nx_child',Object.assign({},LOOK.child,{coat:['#8a8a8a','#5a5a5a','#2a2a2a'],hair:['#3a3a3a','#2a2a2a','#1a1a1a']}));for(const k of ['nx_mask','nx_voice','nx_light','nx_prompt','nx_ticket','nx_child'])LOOK[k].kind=k;
Object.assign(NPCNAME,{nx_mask:'가면 장수',nx_voice:'소리 파는 그늘',nx_light:'조명 담당',nx_prompt:'프롬프터',nx_ticket:'매표원',nx_child:'객석 맨 앞의 작은 그늘'});
const NX_IDLE={nx_mask:'밤시장은 불을 켜야 물건이 보여. 우리는 그게 불편하지 않지만.',nx_light:'조명이 자꾸 꺼져.',nx_prompt:'대사가 빠지면 배우가 멈춰. 멈추면 연극이 끝나지 않아.',nx_ticket:'오늘 밤 공연도 「빌린 해」.',nx_child:'(작은 그늘이 무대를 본다.)'};
const _npcTalk_nx=npcTalk;npcTalk=function(id){if(qHasTalk(id))return _npcTalk_nx(id);
  if(id==='nx_voice'&&!npcQuestState(id)){talk(id,NPCNAME[id],['소리를 사고팔아. 물약도 있지.'],[{label:'물건 사고팔기',fn:()=>{S.shopList=['hp5','hp6','mp4','ret1'];S.win='shop';}},{label:'빛 새기기',fn:openEnhance},{label:'그만두기',fn:()=>{}}]);return;}
  if(NX_IDLE[id]&&!npcQuestState(id)){talk(id,NPCNAME[id],[NX_IDLE[id]]);return;}_npcTalk_nx(id);};
const _qMatch_nx=qMatch;qMatch=function(need,ctx){if(need.type==='litkill')return need.map===(ctx||{}).map;return _qMatch_nx(need,ctx);};
const NQ=o=>Object.assign({region:'nx'},o);
Object.assign(QUESTS,{
  nx01:NQ({kind:'chain',name:'불을 켜야 보이는 시장',npc:'nx_mask',preClear:true,open:()=>awLv2()>=3,blurb:'골목 조명대 8',need:{type:'light',map:'nx_lane',n:8},start:['밤시장은 불을 켜야 물건이 보여. 골목 조명대 여덟 개를 켜 줘. ('+KT.up+')'],prog:'밤시장 골목 조명대 8개',done:['보이네. 우리는 그게 불편하지 않지만.'],reward:{xp:{k:0.15},coin:12000,items:[]}}),
  nx02:NQ({kind:'chain',name:'끊긴 조명줄',npc:'nx_light',pre:'nx01',blurb:'조명 안에서 150',need:{type:'litkill',map:'nx_lane',n:150},start:['조명이 자꾸 꺼져. 조명 안에서 녹틸 백오십.'],prog:'밤시장 골목 조명 안에서 녹틸 150',done:['이 장화, 조명 아래서 잘 보여.'],reward:{xp:{k:0.2},coin:0,items:[['bootst27',1]]}}),
  nx03:NQ({kind:'chain',name:'빠진 대사',npc:'nx_prompt',pre:'nx02',blurb:'찢긴 대본 25',need:{type:'item',item:'nx_script',n:25},start:['「빌린 해」 대본이 찢겼어. 스물다섯 장.'],prog:'찢긴 대본 25',done:['대사가 돌아왔어.'],reward:{xp:{k:0.2},coin:0,items:[['whet',8]]}}),
  nx04:NQ({kind:'chain',name:'무대 아래',npc:'nx_prompt',pre:'nx03',blurb:'무대 아래 3막',need:{type:'floor',dungeon:'nx',n:3},start:['빠진 대사는 무대 아래에 떨어졌어. 3막까지.'],prog:'무대 아래 3막',done:['찾았구나.'],reward:{xp:{k:0.25},coin:0,items:[['bond',2]]}}),
  nx05:NQ({kind:'chain',name:'가면을 벗지 않는 배우',npc:'nx_ticket',pre:'nx04',preLv:180,blurb:'분장실 꼭대기 · 짙은 녹틸 2',steps:[{need:{type:'cond',n:1,fn:()=>M.id==='nx_back'&&P.y<6*TS},prog:'분장실 복도 꼭대기에 오르자'},{need:{type:'elite',map:'nx_back',n:2},prog:'분장실 「짙은」 녹틸 2'}],start:['배우 하나가 가면을 벗지 않고 분장실에 숨었어.'],prog:'',done:['다음 공연엔 나올 거야.'],reward:{xp:{k:0.25},coin:30000,items:[]}}),
  nx06:NQ({kind:'chain',name:'대본에 없는 장면',npc:'nx_prompt',pre:'nx05',blurb:'무대 아래 7막',need:{type:'floor',dungeon:'nx',n:7},start:['7막부터 대본에 없는 장면이 상연돼. 연극이 끝나지 않아.'],prog:'무대 아래 7막',done:['끝이 없는 연극이야.'],reward:{xp:{k:0.3},coin:0,items:[['glow',3]]}}),
  nx07:NQ({kind:'chain',name:'막',npc:'nx_mask',pre:'nx06',preLv:210,blurb:'12막 보스',need:{type:'boss',mob:'nx_boss',n:1},start:['감독은 해가 돌아온 뒤에도 같은 연극을 올려. 끝을 몰라서.'],prog:'「막을 내리지 않는 감독」을 거두자',done:['막이 내렸어.','(객석의 그늘들이 처음으로 박수를 친다.)'],reward:{xp:{k:0.6},coin:0,items:[['nx_ring',1]],title:'막을 내린 사람'}}),
  nx08:NQ({kind:'repeat',name:'소리로 사는 대사',npc:'nx_voice',pre:'nx03',repeat:{cd:14400},blurb:'찢긴 대본 30',need:{type:'item',item:'nx_script',n:30},start:['대사를 소리로 사 가지. 서른 장.'],prog:'찢긴 대본 30',done:['좋은 소리야.'],reward:{xp:{k:0.03},coin:0,items:[['whet',4]]}}),
  nx09:NQ({kind:'repeat',name:'조명 리허설',npc:'nx_light',pre:'nx06',repeat:{cd:28800},blurb:'객석 아래 조명 안 100',need:{type:'litkill',map:'nx_seat',n:100},start:['객석 아래에서 조명 안에서만 백 마리.'],prog:'객석 아래 조명 안에서 녹틸 100',done:['리허설 끝.'],reward:{xp:{k:0.05},coin:0,items:[['bond',1]]}}),
  nx10:NQ({kind:'daily',name:'오늘 밤 공연',npc:'nx_ticket',pre:'nx04',repeat:'daily',dailyGroup:'region_nx',dailyCap:1,blurb:'막 3개 비우기',need:{type:'floorclear',dungeon:'nx',n:3},start:['오늘 밤 공연. 막 세 개만 비워 줘.'],prog:'무대 아래 막 3개 비우기',done:['공연 끝.'],reward:{xp:{k:0.10},coin:0,items:[['glow',1]]}}),
  nx11:NQ({kind:'collect',name:'소리를 모은 사람',npc:'nx_voice',pre:'nx04',blurb:'소리 9종',steps:SNDS.map((n,i)=>({need:{type:'item',item:'nx_snd'+(i+1),n:1},prog:'소리 · '+n})),start:['아직 들어 보지 못한 소리를 모아. 아홉 가지.'],prog:'',done:['이 상자에 담아 줄게.'],reward:{xp:{k:0.4},coin:0,items:[['nx_box',1]],title:'소리를 모은 사람'}}),
  nx12:NQ({kind:'side',name:'객석 맨 앞',npc:'nx_child',pre:'nx07',hidden:()=>!!S.recallSeen,testPrep:()=>{S.recallSeen=1;},blurb:'숨은 이야기',need:{type:'cond',n:1,fn:()=>!!S.recallSeen},start:['연극 말고, 진짜 이야기가 듣고 싶어.'],prog:'',done:['(작은 그늘이 끝까지 듣는다.)'],reward:{xp:{k:0.3},coin:0,items:[],title:'객석 맨 앞'}})});
const _qMatch_nx2=qMatch;qMatch=function(need,ctx){if(need.type==='floorclear')return need.dungeon===(ctx||{}).dungeon;return _qMatch_nx2(need,ctx);};
const _playRecall_nx=playRecall;playRecall=function(ch){S.recallSeen=1;return _playRecall_nx(ch);};
for(const k of ['recallSeen'])if(!XKEYS.includes(k))XKEYS.push(k);
MAPS.nx_s12.bossSpot=[22,18];
