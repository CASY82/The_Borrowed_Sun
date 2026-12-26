/* ===== R2 홍로섬 · 등잔 축제의 섬 (Lv60~105, 엔딩 후) — 기획서 5.3 ===== */
regTheme('hr_town','lusen_dusk',{sky:['#3a1a2a','#ff9a5a'],part:{kind:'rise',col:'#ffb060',sp:0.35,size:2},accent:'#ffb05a'});
regTheme('hr_lane','salgu_house',{accent:'#ffb05a',part:{kind:'rise',col:'#ffc070',sp:0.3,size:2}});
regTheme('hr_reed','tiel',{accent:'#ff7a3a',tiles:{top:'#8a5a2a',topLt:'#b07a3a'}});
regTheme('hr_port','innersea',{shape:'waves',accent:'#ffd890',part:{kind:'rise',col:'#ffe0a0',sp:0.2,size:1}});
regTheme('hr_hill','lusen_dawn',{stars:true,part:{kind:'rise',col:'#ff9ad0',sp:0.4,size:2},accent:'#ffd0f0'});
regTheme('hr_kiln','underfire',{tiles:{top:'#8a3a2a',topLt:'#a84a32',body:'#4a1a12',bodyLt:'#5a2216',bodyDk:'#2a0c08'},accent:'#ff8a4a'});
Object.assign(ITEMS,{
  hr_reed:{name:'붉은 갈대',type:'etc',icon:'crystal',color:['#ffd0b0','#d8603a','#6a2010'],sell:400,desc:'기름불보다 붉고 빨리 탄다'},
  hr_wick:{name:'물등 심지',type:'etc',icon:'crystal',color:['#fff4d0','#e0b060','#6a4a10'],sell:450,desc:'물 위에서도 꺼지지 않는 심지'},
  hr_cake:{name:'축제 떡',type:'use',icon:'potion',color:['#fff0f0','#f0a0b0','#a04050'],heal:{hp:3000},price:0,desc:'HP 3,000 회복'},
  hr_ring:{name:'연등 반지',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#fff0c0','#ff9a40','#a84a10'],stats:{luk:25,int:10},price:0,reqLv:95,desc:'첫 축제의 마지막 등'},
  hr_hat:{name:'등잔 머리장식',type:'equip',slot:'hat',who:'any',icon:'hat',color:['#ffe8c0','#ffa050','#8a4010'],stats:Object.assign({},ITEMS.hatt18.stats,{int:(ITEMS.hatt18.stats.int||0)+10}),price:0,reqLv:85,desc:'솜이 모은 장식으로 만든 머리장식'}});
for(let i=1;i<=7;i++)ITEMS['hr_p'+i]={name:'등잔 조각 '+['하나','둘','셋','넷','다섯','여섯','일곱'][i-1],type:'etc',icon:'crystal',color:['#fff0c0','#ff9a40','#7a3a10'],sell:0,desc:'축제 장식의 조각'};
const HRR=(a,b,c)=>[a,b,c];
regMob('hr_a',{name:'장난 등잔귀',lv:62,vk:'norm',hp:28150,atk:330,xp:3267,ramp:HRR('#3a1008','#e06a2a','#fff0c0'),drops:[['hp4',0.06],['mp3',0.06],['coatt16',0.012],['hatt16',0.012]],edrops:[['hr_p1',1]]});
regMob('hr_b',{name:'불꽃 나방',lv:66,vk:'moth',fly:true,hp:28990,atk:328,xp:3703,ramp:HRR('#4a1a08','#ff8a3a','#fff4c8'),drops:[['hp4',0.06],['bootst16',0.012]],edrops:[['hr_p1',1]]});
regMob('hr_c',{name:'갈대 인형 녹틸',lv:71,vk:'mossb',hp:47340,atk:365,xp:4285,ramp:HRR('#3a1a08','#c8602a','#ffd8a0'),drops:[['hr_reed',0.45],['hp4',0.06],['coatt17',0.012]],edrops:[['hr_p2',1]]});
regMob('hr_d',{name:'물등 게',lv:76,vk:'crab',hp:59480,atk:385,xp:4910,ramp:HRR('#1a1a3a','#e0a050','#fff4d0'),drops:[['hr_wick',0.35],['hp4',0.06],['mp4',0.06],['ringt17',0.012]],edrops:[['hr_p3',1]]});
regMob('hr_e',{name:'꽃불 박쥐',lv:82,vk:'bat',fly:true,hp:60270,atk:388,xp:5715,ramp:HRR('#3a0a2a','#ff6aa0','#ffe0f0'),drops:[['hp4',0.06],['hatt18',0.012]],edrops:[['hr_p3',1]]});
regMob('hr_f',{name:'폭죽 녹틸',lv:88,vk:'burnt',hp:92520,atk:432,xp:6582,ramp:HRR('#2a0a0a','#ff5a3a','#ffe8a0'),drops:[['hp4',0.06],['coatt18',0.012],['hookt18',0.008],['chaint18',0.008]],edrops:[['hr_p4',1]]});
regMob('hr_g',{name:'가마 불씨',lv:95,vk:'pbat',fly:true,hp:91300,atk:436,xp:7671,ramp:HRR('#3a0a04','#ff7a2a','#fff0b0'),drops:[['hp4',0.06],['ringt19',0.012]],edrops:[['hr_p5',1]]});
regMob('hr_h',{name:'가마 지기 녹틸',lv:100,vk:'burnt',hp:130520,atk:479,xp:8500,ramp:HRR('#2a0804','#c84a1a','#ffd890'),drops:[['hp4',0.06],['hp5',0.03],['hookt19',0.008],['chaint19',0.008],['coatt19',0.012]],edrops:[['hr_p6',1],['hr_p7',0.5]]});
RAMPS.hr_boss={base:'norm',ramp:['#3a0804','#ff7a2a','#fff8d0']};
defMob('hr_boss',{name:'꺼지지 않는 큰 등잔귀',lv:104,hp:28842000,atk:842,xp:1103280,coin:[29120,43680],vk:'hr_boss',s:3,bw:22,bh:15,spd:46,charge:260,summon:'hr_a',
  drops:[['shard',1],['shard',1],['shard',1],['shard',1],['shard',1],['bond',0.3],['glow',1],['ember',1],['hp5',1],['hp5',1],['hookt20',0.3],['chaint20',0.3],['coatt20',0.3],['hookt20v1',0.25]]});
/* 맵 */
const HRN=(id,c)=>({id,c,r:18});
buildMap({id:'hr_town',name:'홍로섬 · 연등 나루',cols:100,rows:22,theme:'hr_town',bright:0.85,safe:true,ground:19,props:[[8,'lamp'],[14,'stall'],[26,'lamp'],[38,'banner'],[50,'lamp',14],[52,'lamp'],[64,'stall'],[76,'lamp'],[90,'ship']],
  npcs:[HRN('hr_ara',12),HRN('hr_noeul',24),HRN('hr_geo',88),HRN('hr_som',34),HRN('hr_yeoul',44),HRN('hr_stall',62)],
  portals:[{c:2,r:18,to:'town',label:'뱃길 · 루센 마을로'},{c:20,r:18,to:'hr_lane',label:'연등 골목'},{c:40,r:18,to:'hr_reed',label:'갈대불 둑'},{c:70,r:18,to:'hr_port',label:'물등 포구'},{c:80,r:18,to:'hr_hill',label:'불꽃놀이 언덕'},{c:96,r:18,to:'hr_k1',label:'등잔 가마'}],start:{c:4,r:18}});
MAPS.hr_town.region='hr';
const HRB=[{c:2,to:'hr_town',label:'연등 나루로'}];
regField({id:'hr_lane',name:'연등 골목',theme:'hr_lane',type:'A',region:'hr',lv:[60,70],mobs:['hr_a','hr_b','hr_a'],props:['lamp','stall'],portals:HRB,seed:41});
regField({id:'hr_reed',name:'갈대불 둑',theme:'hr_reed',type:'C',region:'hr',lv:[68,76],mobs:['hr_c','hr_c','hr_b'],props:['rock','lamp'],portals:HRB,seed:42});
regField({id:'hr_port',name:'물등 포구',theme:'hr_port',type:'C',region:'hr',lv:[74,86],mobs:['hr_d','hr_e','hr_d'],props:['lamp','ship'],portals:HRB,seed:43,bright:0.4});
regField({id:'hr_hill',name:'불꽃놀이 언덕',theme:'hr_hill',type:'B',region:'hr',lv:[84,92],mobs:['hr_f','hr_f','hr_b'],props:['lamp'],portals:HRB,seed:44,bright:0.35});
/* 4층 마지막 자리는 짙은 가마 불씨: 등잔 조각 다섯(hr12)이 여기서만 나온다 */
for(let f=1;f<=10;f++){const rest=f===5;const mobs=rest||f===10?[]:f===4?['hr_h','hr_h','hr_h','hr_h','hr_g','hr_g','hr_g','hr_g']:f<=4?['hr_g','hr_g','hr_g','hr_g','hr_h','hr_h','hr_h','hr_h']:['hr_h','hr_h','hr_h','hr_h','hr_h','hr_h','hr_h','hr_h'];
  const m=regFloor({id:'hr_k'+f,name:'등잔 가마 '+f+'층',theme:'hr_kiln',region:'hr',tower:'hr',floor:f,lv:[94,105],mobs,safe:rest||f===10,elite:f===4||f>=6&&f<=9,
    down:f===1?'hr_town':'hr_k'+(f-1),downLabel:f===1?'연등 나루로':'아래층',up:f<10?'hr_k'+(f+1):null,upLabel:'위층 ('+(f+1)+'층)',npcs:[]});m.towerStart='hr_k1';m.heat=rest||f===10?0:f<=4?90:75;}
const _loadMap_hr=loadMap;loadMap=function(id,from){_loadMap_hr(id,from);S.heatT=M.heat||0;if(M.id==='hr_k5'){for(const k in C)C[k].hp=C[k].st.hpMax;toast('노을이 가마 온도를 낮춰 준다',2);}
  if(id==='hr_k10'&&!enemies.some(e=>e.d.id==='hr_boss'&&!e.gone))later(1.5,()=>{if(M.id==='hr_k10')regBossSpawn('hr_k10','hr_boss',22,18);});};
/* 기믹: 사냥 맵마다 연등 6개 — 다 켜면 15분 축제(EXP·드롭 +20%) · 가마 열기 · 갈대불 지대 */
const HR_FIELDS=['hr_lane','hr_reed','hr_port','hr_hill'];
for(const id of HR_FIELDS){const m=MAPS[id];const gr=m.rows-4;m.picks=[0,1,2,3,4,5].map(i=>{const c=Math.round(m.cols*(i+0.6)/6.2);return {c,r:id==='hr_hill'?100-i*16:gr,id:'lan'+i,
  gone:()=>!!(S.lan&&S.lan[id]&&S.lan[id][i]),fn:()=>{const ch=A();if(S.H>=10)S.H-=10;else if(!trySpend(ch,10))return;S.lan=S.lan||{};S.lan[id]=S.lan[id]||{};S.lan[id][i]=1;burst(c*TS+8,(m.picks[i].r)*TS,'#ffb060',24,90);qBump('light',1,{map:id});
    const n=Object.keys(S.lan[id]).length;toast('연등 '+n+'/6',1.4);if(n>=6){S.fest=S.fest||{};S.fest[id]=Date.now()+900000;qBump('festival',1,{map:id});toast('축제! 15분 동안 이 맵 EXP·드롭 +20%',3.5);}}};});
  m.props.push(...m.picks.map(p=>[p.c,'lamp',p.r]));}
const festOn=()=>S.fest&&S.fest[M.id]>Date.now();
const _gainXP_hr=gainXP;gainXP=function(n,wx,wy){if(S._hx&&festOn())n=Math.round(n*1.2);return _gainXP_hr(n,wx,wy);};
const _dropLoot_hr=dropLoot;dropLoot=function(e){_dropLoot_hr(e);if(festOn()&&Math.random()<0.2)_dropLoot_hr(Object.assign({},e,{d:Object.assign({},e.d,{coin:[0,0]})}));};
REG_TICKS.push(dt=>{if(S.fest&&S.lan&&S.fest[M.id]&&S.fest[M.id]<=Date.now()){delete S.fest[M.id];delete S.lan[M.id];toast('축제가 끝났다 · 연등이 꺼졌다',2.4);}
  if(M.picks&&S.lan&&S.lan[M.id]&&Math.random()<dt*4){const lit=Object.keys(S.lan[M.id]);const k=+lit[Math.floor(Math.random()*lit.length)];const pk=M.picks[k];if(pk)burst(pk.c*TS+8,pk.r*TS+4,'#ffc070',2,20);}
  if(M.heat&&enemies.some(e=>!e.gone&&!e.temp)){S.heatT-=dt;if(S.heatT<=0){const ch=A();ch.hp-=ch.st.hpMax*0.02*dt;if(ch.hp<=0){ch.hp=1;}if(!S.heatWarn){S.heatWarn=1;toast('가마 열기가 오른다',2);}}else S.heatWarn=0;}
  if(M.id==='hr_reed'){const c=Math.floor((P.x+P.w/2)/TS);if(P.onGround&&P.y>(M.rows-5)*TS&&(c%40)>=18&&(c%40)<26){const ch=A();ch.hp=Math.max(1,ch.hp-ch.st.hpMax*0.01*dt);if(Math.random()<dt*6)burst(P.x+5,P.y+P.h,'#ff7a3a',3,40);}}});
/* NPC */
defLook('hr_ara',Object.assign({},LOOK.ira,{coat:['#ff9a5a','#d8603a','#8a3a1a']}));defLook('hr_noeul',Object.assign({},LOOK.durma));defLook('hr_geo',Object.assign({},LOOK.captain));
defLook('hr_som',Object.assign({},LOOK.child,{coat:['#ffd0a0','#ff9a60','#a85a2a']}));defLook('hr_yeoul',Object.assign({},LOOK.elder));defLook('hr_stall',Object.assign({},LOOK.svend));
for(const k of ['hr_ara','hr_noeul','hr_geo','hr_som','hr_yeoul','hr_stall'])LOOK[k].kind=k;
Object.assign(NPCNAME,{hr_ara:'축제지기 아라',hr_noeul:'등잔 장인 노을',hr_geo:'뱃사공 게오',hr_som:'아이 솜',hr_yeoul:'갈대 엮는 할머니 여울',hr_stall:'축제 노점 주인'});
const HR_SHOP=()=>['hp4','mp4','hp5','hatt16','coatt17','bootst17','ringt18','hookt18','chaint18','hr_cake'].filter(i=>ITEMS[i]);ITEMS.hr_cake.price=500;
const HR_IDLE={hr_ara:'올해가 첫 축제예요. 무엇을 하는지 아무도 몰라서, 하나씩 정해 가는 중이에요.',hr_noeul:'가마는 오래 식어 있었어. 등잔을 구우려면 다시 데워야 하지.',hr_geo:'물등은 밤마다 다시 띄워. 꺼지라고 띄우는 게 아니야.',hr_som:'장식을 모아서 내년에도 쓸 거예요!',hr_yeoul:'갈대불은 기름불보다 붉고 빨리 타. 그래서 많이 엮어야 해.'};
const _npcTalk_hr=npcTalk;npcTalk=function(id){if(qHasTalk(id))return _npcTalk_hr(id);
  if(id==='hr_stall'&&!npcQuestState(id)){talk(id,NPCNAME[id],['축제 떡 있어요! 물약도요.'],[{label:'물건 사고팔기',fn:()=>{S.shopList=HR_SHOP();S.win='shop';}},{label:'그만두기',fn:()=>{}}]);return;}
  if(id==='hr_noeul'&&!npcQuestState(id)){talk(id,NPCNAME[id],[HR_IDLE[id]],[{label:'빛 새기기',fn:openEnhance},{label:'그만두기',fn:()=>{}}]);return;}
  if(HR_IDLE[id]&&!npcQuestState(id)){talk(id,NPCNAME[id],[HR_IDLE[id]]);return;}_npcTalk_hr(id);};
/* 퀘스트 13 */
const HQ=(o)=>Object.assign({region:'hr'},o);
Object.assign(QUESTS,{
  hr01:HQ({kind:'chain',name:'첫 축제',npc:'hr_ara',preClear:true,blurb:'큰 등 시계',steps:[{need:{type:'visit',map:'hr_town'},prog:'홍로섬에 오자'},{need:{type:'talk',npc:'hr_noeul'},prog:'등잔 장인 노을에게 축제 등잔을 물어보자',say:['축제 등잔? 가마부터 데워야 해. 아라에게 그렇게 전해.']}],
    start:['홍로섬은 해를 빌려 쓰던 섬이라 축제가 없었어요.','올해 처음 열어요. 노을 아저씨에게 등잔 이야기를 물어봐 줄래요?'],prog:'',done:['그럼 첫날은 골목에 불부터 켜요. 빌리지 않은 불로.'],reward:{xp:{k:0.15},coin:3000,items:[]}}),
  hr02:HQ({kind:'chain',name:'골목의 연등',npc:'hr_ara',pre:'hr01',blurb:'연등 골목 연등 6개',need:{type:'light',map:'hr_lane',n:6},start:['연등 골목의 연등 여섯 개를 켜 줘요. '+KT.up+'로 켜요.'],prog:'연등 골목 연등 6개 켜기',done:['골목이 밝아요!'],reward:{xp:{k:0.2},coin:0,items:[['mp2',10]]}}),
  hr03:HQ({kind:'chain',name:'갈대불 엮기',npc:'hr_yeoul',pre:'hr02',blurb:'붉은 갈대 30',need:{type:'item',item:'hr_reed',n:30},start:['갈대불로 등을 엮을 거야. 붉은 갈대 서른 단만.'],prog:'붉은 갈대 30',done:['고맙구나. 이 외투는 갈대로 엮었지.'],reward:{xp:{k:0.2},coin:0,items:[['coatt17',1]]}}),
  hr04:HQ({kind:'chain',name:'식은 가마',npc:'hr_noeul',pre:'hr03',blurb:'등잔 가마 4층',need:{type:'floor',dungeon:'hr',n:4},start:['가마를 다시 데우려면 안쪽까지 들어가야 해. 4층까지.'],prog:'등잔 가마 4층',done:['온기가 돌기 시작했어.'],reward:{xp:{k:0.25},coin:0,items:[['whet',5]]}}),
  hr05:HQ({kind:'chain',name:'물등 길',npc:'hr_geo',pre:'hr04',blurb:'물등 포구 녹틸 80',need:{type:'harvest',map:'hr_port',n:80},start:['물등을 띄울 길에 꽃불 박쥐가 몰려. 팔십 마리만.'],prog:'물등 포구 녹틸 80',done:['이제 띄울 수 있겠다.'],reward:{xp:{k:0.25},coin:8000,items:[]}}),
  hr06:HQ({kind:'chain',name:'불꽃놀이 자리',npc:'hr_ara',pre:'hr05',preLv:80,blurb:'언덕 꼭대기 · 짙은 폭죽',steps:[{need:{type:'cond',n:1,fn:()=>M.id==='hr_hill'&&P.y<6*TS},prog:'불꽃놀이 언덕 꼭대기에 오르자'},{need:{type:'elite',map:'hr_hill',n:1},prog:'언덕의 「짙은」 녹틸을 거두자'}],
    start:['불꽃놀이 쏠 자리를 폭죽 녹틸이 차지했어요.'],prog:'',done:['오늘 밤 쏠 수 있어요!'],reward:{xp:{k:0.3},coin:0,items:[['bond',2]]}}),
  hr07:HQ({kind:'chain',name:'꺼지지 않는 불',npc:'hr_noeul',pre:'hr06',blurb:'등잔 가마 9층',need:{type:'floor',dungeon:'hr',n:9},start:['가마 안쪽 불이 꺼지지 않아. 누가 불을 계속 넣고 있어. 9층까지 가 봐.'],prog:'등잔 가마 9층',done:['…위에 뭔가 있어.'],reward:{xp:{k:0.3},coin:0,items:[['glow',2]]}}),
  hr08:HQ({kind:'chain',name:'이제 쉬어도 돼',npc:'hr_ara',pre:'hr07',preLv:95,blurb:'가마 10층 보스',need:{type:'boss',mob:'hr_boss',n:1},start:['가마 꼭대기의 큰 등잔귀요. 해가 없는 동안 섬의 불을 지키던 거래요.'],prog:'「꺼지지 않는 큰 등잔귀」를 거두자',
    done:['이제 쉬어도 된다고 말해 주니까… 꺼졌어요.','큰 등 시계의 마지막 등이 켜졌어요. 첫 축제가 끝났어요.'],reward:{xp:{k:0.6},coin:0,items:[['hr_ring',1],['ember',1]],title:'첫 축제'}}),
  hr09:HQ({kind:'repeat',name:'금방 타는 갈대',npc:'hr_yeoul',pre:'hr03',repeat:{cd:14400},blurb:'붉은 갈대 40',need:{type:'item',item:'hr_reed',n:40},start:['축제는 길고 갈대는 금방 타.'],prog:'붉은 갈대 40',done:['고마워.'],reward:{xp:{k:0.03},coin:0,items:[['whet',2]]}}),
  hr10:HQ({kind:'repeat',name:'밤마다 띄우는 물등',npc:'hr_geo',pre:'hr05',repeat:{cd:21600},blurb:'물등 심지 15',need:{type:'item',item:'hr_wick',n:15},start:['물등 심지 열다섯 개.'],prog:'물등 심지 15',done:['오늘 밤도 띄운다.'],reward:{xp:{k:0.03},coin:6000,items:[]}}),
  hr11:HQ({kind:'daily',name:'오늘 밤 축제',npc:'hr_stall',pre:'hr02',repeat:'daily',dailyGroup:'region_hr',dailyCap:1,blurb:'축제 2번',need:{type:'festival',n:2},start:['오늘 밤 축제를 두 번 열어 줘요. 맵의 연등을 다 켜면 돼요.'],prog:'연등을 다 켜서 축제 2번',done:['떡 가져가요!'],reward:{xp:{k:0.10},coin:0,items:[['glow',1],['hr_cake',10]]}}),
  hr12:HQ({kind:'collect',name:'장식 모으는 아이',npc:'hr_som',pre:'hr04',blurb:'등잔 조각 7종',steps:[1,2,3,4,5,6,7].map(i=>({need:{type:'item',item:'hr_p'+i,n:1},prog:'등잔 조각 '+i+' (짙은 녹틸)'})),start:['올해 장식을 하나씩 모아서 내년에도 쓸 거예요. 짙은 녹틸들이 조각을 갖고 있대요.'],prog:'',done:['일곱 개 다! 이걸로 머리장식을 만들어 드릴게요.'],reward:{xp:{k:0.4},coin:0,items:[['hr_hat',1]],title:'장식 모으는 아이'}}),
  hr13:HQ({kind:'side',name:'다른 섬의 등대',npc:'hr_som',pre:'hr08',testPrep:()=>{S.reedLusen=1;},hidden:()=>!!S.reedLusen,blurb:'숨은 이야기',need:{type:'cond',n:1,fn:()=>!!S.reedLusen},start:['그 갈대불, 루센 첫 등대에서 피운 거예요? 거기도 불이 켜졌어요?'],prog:'솜에게 이야기하자',done:['다른 섬 등대에도 불이 켜졌구나.'],reward:{xp:{k:0.3},coin:0,items:[],title:'등잔을 건넨 사람'}})});
/* 숨은 이야기 조건: 루센 첫 등대에서 갈대불(s2_reed)을 쓴다 */
const _awEffect_hr=awEffect;awEffect=function(ch,sid,l){_awEffect_hr(ch,sid,l);if(sid==='s2_reed'&&M.id==='p3c12lusen'&&S.quests.hr08&&S.quests.hr08.st==='done')S.reedLusen=1;};
for(const k of ['lan','fest','reedLusen','floorBest','rbDay','hubSeen'])if(!XKEYS.includes(k))XKEYS.push(k);
MAPS.hr_k10.bossSpot=[22,18];
