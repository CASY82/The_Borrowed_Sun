/* ===== R1 카르덴 · 장부로 지은 도시 (Lv32~58, 2부 3장부터) — 기획서 5.2 ===== */
function giveTitle(id){S.titles=S.titles||[];if(S.titles.includes(id))return;S.titles.push(id);toast('칭호 「'+id+'」',3);logMsg('칭호 「'+id+'」','#ffe08a');}
regTheme('kd_town','eclhall',{sky:['#f4ecd8','#c8b48a'],far:['#e8dcc0','#d4c4a0'],shape:'city',part:{kind:'fall',col:'#ffffff',sp:0.3,size:2},accent:'#3a4a6a'});
regTheme('kd_alley','branch',{sky:['#e8dcc0','#b8a480'],far:['#d8c8a4','#c4b08c'],accent:'#3a4a6a',tiles:{top:'#d8ccb0',topLt:'#efe6d0',body:'#8a7a5a',bodyLt:'#9a8a6a',bodyDk:'#5a4a32'},part:{kind:'fall',col:'#ffffff',sp:0.25,size:2}});
regTheme('kd_canal','canalfire',{sky:['#0a1030','#18204a'],far:['#141c40','#1c2650'],accent:'#8ab0ff',part:{kind:'drift',col:'#c8d8ff',sp:0.15,size:1},lightCol:'rgba(160,190,255,A)'});
regTheme('kd_roof','skychain',{sky:['#f0e4c8','#c8b088'],far:['#e0d0b0','#d0bc98'],accent:'#6a4a2a',part:{kind:'fall',col:'#fffaf0',sp:0.3,size:2},stars:false});
regTheme('kd_tower','eclhall',{sky:['#3a3020','#1e180e'],far:['#4a3c28','#2a2216'],shape:'city',accent:'#ffd8a0',tiles:{top:'#8a7050',topLt:'#a88a64',body:'#4a3a26',bodyLt:'#5a4830',bodyDk:'#2a2014'},lightCol:'rgba(255,210,150,A)'});
Object.assign(ITEMS,{
  kd_sheet:{name:'젖은 낱장',type:'etc',icon:'crystal',color:['#f4f0e8','#c8c0b0','#6a6458'],sell:180,desc:'잉크비에 젖은 장부 낱장. 말리면 다시 꽂을 수 있다'},
  kd_crane:{name:'종이학',type:'etc',icon:'crystal',color:['#ffffff','#e8e0d0','#a89a80'],sell:150,desc:'카르덴 아이들이 접은 학'},
  kd_list:{name:'폐기 명단',type:'etc',icon:'crystal',color:['#fff0e0','#c8a080','#6a4020'],sell:0,desc:'주민들의 이름이 "폐기 예정"으로 적힌 목록'},
  kd_rcrane:{name:'거꾸로 접힌 학',type:'etc',icon:'crystal',color:['#e8f0ff','#a8b8d8','#4a5a7a'],sell:0,desc:'날지 못하지만 떨어지지도 않는다'},
  kd_ring1:{name:'첫 줄 반지',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#fff4d0','#e0b860','#7a5a20'],stats:{int:12,luk:12,skdmg:4},price:0,reqLv:50,desc:'지워지지 않는 첫 줄 아래에 새 줄을 쓰기로 한 날의 반지'},
  kd_ring2:{name:'거꾸로 접힌 학',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#e8f0ff','#a8b8d8','#4a5a7a'],stats:{dex:15},price:0,reqLv:45,desc:'날지 못하지만 떨어지지도 않는다'}});
const KDR=[['#1a1a2a','#5a6a8a','#f4f0e8'],['#2a2010','#8a7050','#f8f0e0']];
regMob('kd_a',{name:'종이학 녹틸',lv:34,vk:'moth',fly:true,hp:3140,atk:154,xp:983,ramp:['#4a4a5a','#c8c8d8','#ffffff'],drops:[['kd_crane',0.3],['kd_sheet',0.15],['kd_rcrane',0.001],['hp2',0.06],['mp2',0.06]]});
regMob('kd_b',{name:'괘선 기는 먹',lv:37,vk:'ink',hp:4650,atk:176,xp:1164,ramp:KDR[0],drops:[['kd_sheet',0.15],['hp2',0.06],['mp2',0.06],['hatt10',0.012]]});
regMob('kd_c',{name:'종이배 녹틸',lv:41,vk:'crab',hp:5720,atk:195,xp:1429,ramp:['#2a2a3a','#d8d0c0','#ffffff'],drops:[['kd_sheet',0.2],['hp3',0.06],['mp3',0.06],['coatt10',0.012]]});
regMob('kd_d',{name:'젖은 낱장',lv:44,vk:'pbat',fly:true,hp:5260,atk:199,xp:1646,ramp:['#1a2040','#8a94b8','#f0f0f8'],drops:[['kd_sheet',0.45],['hp3',0.06],['mp3',0.06]]});
regMob('kd_e',{name:'접힌 지붕 들개',lv:47,vk:'dog',hp:7510,atk:223,xp:1878,ramp:['#3a2a18','#a88a60','#f4e8d0'],drops:[['kd_sheet',0.15],['hp3',0.06],['bootst11',0.012],['hatt11',0.012]]});
regMob('kd_f',{name:'폐기 도장 녹틸',lv:51,vk:'norm',hp:9860,atk:242,xp:2211,ramp:['#2a0a0a','#a83a2a','#f8d8c8'],drops:[['kd_sheet',0.15],['hp3',0.06],['mp3',0.06],['ringt12',0.012],['coatt12',0.012]]});
regMob('kd_g',{name:'책등 박쥐',lv:54,vk:'bat',fly:true,hp:11400,atk:283,xp:2479,ramp:['#2a1a0a','#8a6a3a','#f0dcb0'],drops:[['kd_sheet',0.15],['hp3',0.06],['mp3',0.06]]});
regMob('kd_h',{name:'서가 지기 녹틸',lv:56,vk:'salt',hp:17430,atk:306,xp:2666,ramp:['#2a2010','#7a6040','#f4e4c0'],drops:[['kd_sheet',0.15],['hp3',0.06],['hookt12',0.008],['chaint12',0.008]]});
RAMPS.kd_boss={base:'ink',ramp:['#0a0a10','#3a3a4a','#fff4d8']};
defMob('kd_boss',{name:'지워지지 않는 첫 줄',lv:58,hp:1248600,atk:534,xp:114360,coin:[6000,9000],vk:'kd_boss',s:2.8,bw:22,bh:15,spd:46,charge:260,summon:'kd_h',drops:[['shard',1],['shard',1],['shard',1],['shard',1],['shard',1],['bond',0.3],['glow',1],['hp3',1],['mp3',1],['hookt13',0.3],['chaint13',0.3],['coatt13',0.3]]});
/* 맵 */
const KD_N=(id,c)=>({id,c,r:18});
buildMap({id:'kd_town',name:'카르덴 · 쪽수 광장',cols:90,rows:22,theme:'kd_town',bright:0.9,safe:true,ground:19,props:[[8,'shelf'],[16,'lamp'],[30,'stall'],[44,'shelf'],[52,'lamp'],[66,'house'],[78,'shelf']],
  npcs:[KD_N('kd_pei',12),KD_N('kd_orten',24),KD_N('kd_hanui',36),KD_N('kd_maru',48),KD_N('kd_dor',60),KD_N('kd_lib',80)],
  portals:[{c:2,r:18,to:'p2c3gate',label:'솔타르 부두로'},{c:18,r:18,to:'kd_alley',label:'1권 · 괘선 골목'},{c:42,r:18,to:'kd_canal',label:'4권 · 잉크 운하 갑문'},{c:56,r:18,to:'kd_roof',label:'9권 · 접힌 지붕들'},
    {c:70,r:18,to:'kd_dump',label:'0권 · 폐기 장부 매립지'},{c:86,r:18,to:'kd_tw1',label:'서른여섯 권의 서가탑'}],start:{c:4,r:18}});
Object.assign(MAPS.kd_town,{region:'kd'});
const KDB=[{c:2,to:'kd_town',label:'쪽수 광장으로'}];
regField({id:'kd_alley',name:'1권 · 괘선 골목',theme:'kd_alley',type:'A',region:'kd',lv:[32,40],mobs:['kd_a','kd_b','kd_b'],props:['shelf','lamp'],portals:KDB,wet:true,seed:31});
regField({id:'kd_canal',name:'4권 · 잉크 운하 갑문',theme:'kd_canal',type:'C',region:'kd',lv:[39,46],mobs:['kd_c','kd_d','kd_c'],props:['lamp','rock'],portals:KDB,wet:true,seed:32,bright:0.35});
regField({id:'kd_roof',name:'9권 · 접힌 지붕들',theme:'kd_roof',type:'B',region:'kd',lv:[45,50],mobs:['kd_e','kd_e','kd_a'],props:['shelf'],portals:KDB,seed:33});
regField({id:'kd_dump',name:'0권 · 폐기 장부 매립지',theme:'kd_alley',type:'A',region:'kd',lv:[49,55],mobs:['kd_f','kd_f','kd_a'],props:['shelf','bone','rock'],portals:KDB,wet:true,seed:34,bright:0.35,eliteP:0.04});
for(let f=1;f<=12;f++){const rest=f===3||f===6||f===9,hp=f>=4&&f<=6?1.2:1;const mobs=rest?[]:f<=6?['kd_g','kd_g','kd_g','kd_g','kd_h','kd_h','kd_h','kd_h']:f<=9?['kd_h','kd_h','kd_h','kd_h','kd_h','kd_h','kd_h']:f<=11?['kd_h','kd_h','kd_h','kd_h','kd_h','kd_h','kd_h','kd_h','kd_h']:[];
  const m=regFloor({id:'kd_tw'+f,name:'서가탑 '+f+'층 · '+(f*3-2)+'~'+(f*3)+'권',theme:'kd_tower',region:'kd',tower:'kd',floor:f,lv:[50,58],mobs,safe:rest||f===12,hpMul:hp,elite:f>=7&&f<=11,timer:f>=10&&f<=11?120:0,wetAll:f===6,
    down:f===1?'kd_town':'kd_tw'+(f-1),downLabel:f===1?'쪽수 광장으로':'아래층',up:f<12?'kd_tw'+(f+1):null,upLabel:'위층 ('+(f+1)+'층)',npcs:f===1?[{id:'kd_lib2',c:11,r:18}]:[]});
  m.towerStart='kd_tw1';if(f===6){const P0=m.portals.find(p=>p.to==='kd_tw7');const h0=P0.hidden;P0.hidden=()=>!(chs('p2c6').started||chDone('p2c6'))||h0();}
  m.picks=[0,1,2].map(i=>({c:[6,22,34][i],r:[18,10,14][i],id:'bm'+f+'_'+i,gone:()=>!qActive('kd11')||(qSt('kd11').got||[]).includes('bm'+f+'_'+i),fn:()=>{const s=qSt('kd11');s.got=s.got||[];s.got.push('bm'+f+'_'+i);toast('책갈피 '+s.got.length+'/36',1.6);}}));}
MAPS.kd_tw12.bossSpot=[20,18];
const _loadMap_kd=loadMap;loadMap=function(id,from){_loadMap_kd(id,from);if(id==='kd_tw12'&&!enemies.some(e=>e.d.id==='kd_boss'&&!e.gone))later(1.5,()=>{if(M.id==='kd_tw12')regBossSpawn('kd_tw12','kd_boss',22,18);});};
addEntry('p2c3gate',{c:54,r:17,to:'kd_town',label:'장부선 선착장 · 카르덴',hidden:()=>!(chs('p2c3').started||chDone('p2c3'))});
/* 잉크비: 사냥 맵에서 90초마다 10초 — 젖은 발판이 1초 깜빡이고 4초 사라진다 */
REG_TICKS.push(dt=>{if(!(M.wet||M.wetAll))return;S.inkT=(S.inkT||0)+dt;const t=M.wetAll?(S.inkT%10)+80:S.inkT%90;const list=M.wet||[[13,26,11]];
  const off=t>=81&&t<85;if(off!==!!M._wetOff){setPlats(list,!off);M._wetOff=off;if(off)toast('잉크비 · 젖은 낱장 발판이 사라졌다',1.6);}if(t>=80&&t<81&&!M._wetWarn){M._wetWarn=1;toast('잉크비가 내린다',1.4);}if(t<80)M._wetWarn=0;});
const _hitMob_kd=hitMob;hitMob=function(e,m,kb,tag){if((M.wet||M.wetAll)&&(S.inkT%90)>=80&&RAMPS[e.d.vk]&&RAMPS[e.d.vk].base==='ink')m*=1.2;return _hitMob_kd(e,m,kb,tag);};
/* NPC */
defLook('kd_pei',Object.assign({},LOOK.scribe,{coat:['#3a4a6a','#2a3450','#1a2034']}));defLook('kd_orten',Object.assign({},LOOK.lscribe));defLook('kd_hanui',Object.assign({},LOOK.child,{coat:['#f4f0e8','#d8d0c0','#a89a80']}));
defLook('kd_maru',Object.assign({},LOOK.carter));defLook('kd_dor',Object.assign({},LOOK.porter));defLook('kd_lib',Object.assign({},LOOK.warden));LOOK.kd_lib2=LOOK.kd_lib;
for(const k of ['kd_pei','kd_orten','kd_hanui','kd_maru','kd_dor','kd_lib','kd_lib2'])LOOK[k].kind=k;
Object.assign(NPCNAME,{kd_pei:'쪽수 안내원 페이',kd_orten:'폐기 담당 서기 오르텐',kd_hanui:'종이접기 아이 하늬',kd_maru:'장부 수선공 마루',kd_dor:'갑문지기 도르',kd_lib:'서가탑 문지기',kd_lib2:'서가탑 문지기'});
const KD_SHOP=['hp2','mp2','hp3','mp3','hatt10','coatt10','bootst11','ringt11','hookt11','chaint11'].filter(i=>ITEMS[i]);
const KD_IDLE={kd_pei:'카르덴에서는 길을 권·쪽·줄로 불러요. 3권 41쪽 7줄이 수선집이죠.',kd_orten:'버리라고 쌓아 둔 건데… 버릴 수가 없어요. 다 누군가 적은 거잖아요.',kd_hanui:'낱장을 접으면 녹틸이 조용해져요. 학이 제일 잘 돼요.',kd_dor:'갑문은 잉크가 넘칠 때만 열어. 요즘은 자주 넘치지.',kd_lib:'서른여섯 권이 층마다 세 권씩. 층을 비워야 위로 갈 수 있소.',kd_lib2:'위층 문은 그 층을 다 비워야 열리오.'};
const _npcTalk_kd=npcTalk;npcTalk=function(id){if(qHasTalk(id))return _npcTalk_kd(id);if(id==='kd_maru'&&!npcQuestState(id)){talk(id,NPCNAME[id],['찢어진 장부든 무뎌진 갈고리든 고쳐 드려요.'],[{label:'물건 사고팔기',fn:()=>{S.shopList=KD_SHOP;S.win='shop';}},{label:'그만두기',fn:()=>{}}]);return;}
  if(KD_IDLE[id]&&!npcQuestState(id)){talk(id,NPCNAME[id],[KD_IDLE[id]]);return;}_npcTalk_kd(id);};
/* 퀘스트 12 */
const KD_K=k=>({k});
Object.assign(QUESTS,{
  kd01:{kind:'chain',region:'kd',name:'권·쪽·줄',npc:'kd_pei',preCh:null,open:()=>chs('p2c3').started||chDone('p2c3'),blurb:'카르덴에서 길 찾기',
    steps:[{need:{type:'visit',map:'kd_alley'},prog:'1권 괘선 골목에 가 보자'},{need:{type:'visit',map:'kd_canal'},prog:'4권 잉크 운하 갑문에 가 보자'},{need:{type:'visit',map:'kd_tw1'},prog:'서가탑 1층에 가 보자'}],
    start:['처음 오셨죠? 쪽수를 못 읽어서 다들 길을 잃어요.','괘선 골목, 운하 갑문, 서가탑 1층. 세 곳만 다녀오면 길이 보일 거예요.'],prog:'',done:['이제 권·쪽·줄로 길을 찾을 수 있겠네요.'],reward:{xp:KD_K(0.15),coin:1500,items:[]}},
  kd02:{kind:'chain',region:'kd',name:'지워지는 주소',npc:'kd_pei',pre:'kd01',blurb:'괘선 골목 녹틸 30',need:{type:'harvest',map:'kd_alley',n:30},
    start:['괘선 위로 먹이 기어 나와서 주소가 지워지고 있어요. 골목의 녹틸을 서른 마리만 거둬 줄래요?'],prog:'괘선 골목에서 녹틸 30마리',done:['주소가 다시 읽혀요. 이 두건, 괘선 위를 걸을 때 쓰세요.'],reward:{xp:KD_K(0.2),coin:0,items:[['hatt10',1]]}},
  kd03:{kind:'chain',region:'kd',name:'버리지 못하는 서기',npc:'kd_orten',pre:'kd02',blurb:'젖은 낱장 15',need:{type:'item',item:'kd_sheet',n:15},
    start:['저는 폐기 담당인데… 아무것도 못 버려요.','젖은 낱장 열다섯 장만 모아 줄래요? 말려서 다시 꽂을 거예요.'],prog:'젖은 낱장 15장',done:['고마워요. 다 누군가 적은 거니까요.'],reward:{xp:KD_K(0.2),coin:0,items:[['whet',3]]}},
  kd04:{kind:'chain',region:'kd',name:'갑문 열쇠',npc:'kd_dor',pre:'kd03',blurb:'운하의 짙은 종이배',need:{type:'elite',map:'kd_canal',n:1},
    start:['4권 갑문이 잠긴 지 오래야. 열쇠는 짙은 종이배가 삼켰지.','운하에서 「짙은」 녹틸을 하나 거둬 와.'],prog:'잉크 운하 갑문에서 「짙은」 녹틸 하나',done:['그래, 이 열쇠야. 갑문이 다시 숨을 쉬겠군.'],reward:{xp:KD_K(0.25),coin:3000,items:[]}},
  kd05:{kind:'chain',region:'kd',name:'비를 그치게 하는 학',npc:'kd_hanui',pre:'kd04',blurb:'지붕 꼭대기 · 종이학 7',
    steps:[{need:{type:'item',item:'kd_crane',n:7},prog:'종이학 7마리를 모으자'},{need:{type:'cond',n:1,fn:()=>M.id==='kd_roof'&&P.y<6*TS},prog:'9권 접힌 지붕들 꼭대기에 올라가자'}],
    start:['지붕 꼭대기에 종이학을 일곱 마리 놓으면 잉크비가 그친대요.','진짜예요. 할머니가 그랬어요.'],prog:'',done:['…비가 조금 약해진 것 같아요! 이 장화, 접힌 지붕에서 미끄러지지 않아요.'],reward:{xp:KD_K(0.25),coin:0,items:[['bootst11',1]]}},
  kd06:{kind:'chain',region:'kd',name:'폐기 예정',npc:'kd_orten',pre:'kd05',blurb:'폐기 명단을 페이에게',onAccept:()=>addItem('kd_list',1),
    need:{type:'deliver',item:'kd_list',to:'kd_pei',n:1},start:['매립지 장부 목록에서 이걸 찾았어요. 카르덴 사람들 이름이… "폐기 예정"으로 적혀 있어요.','페이에게 전해 줄래요? 저는 무서워서.'],prog:'폐기 명단을 페이에게 전하자',done:['페이가 받았군요. 이제 어떻게 해야 할지…'],reward:{xp:KD_K(0.2),coin:0,items:[['bond',1]]}},
  kd07:{kind:'chain',region:'kd',name:'원본 장부',npc:'kd_lib',pre:'kd06',blurb:'서가탑 6층',need:{type:'floor',dungeon:'kd',n:6},
    start:['명단을 지우려면 탑 꼭대기의 원본 장부를 고쳐야 하오.','우선 6층까지 올라가 보시오.'],prog:'서가탑 6층에 오르자',done:['6층까지 갔구려. 위는 아직 닫혀 있소. 때가 되면 열리지.'],reward:{xp:KD_K(0.3),coin:5000,items:[]}},
  kd08:{kind:'chain',region:'kd',name:'지워지지 않는 첫 줄',npc:'kd_lib',pre:'kd07',preCh:'p2c6',blurb:'서가탑 12층 보스',need:{type:'boss',mob:'kd_boss',n:1},
    start:['위층이 열렸소. 12층에 원본 장부가 있소. 그 첫 줄은… 지워지지 않는다고들 하오.'],prog:'서가탑 12층의 「지워지지 않는 첫 줄」을 거두자',
    done:['첫 줄은 지워지지 않았소. 장부는 자기를 받치는 것을 적지 않으니까.','그래서 주민들이 첫 줄 아래에 새 줄을 쓰기로 했소. 폐기 예정 대신, 살고 있음.'],reward:{xp:KD_K(0.6),coin:0,items:[['kd_ring1',1]],title:'쪽수를 읽는 사람'}},
  kd09:{kind:'repeat',region:'kd',name:'매일 젖는 낱장',npc:'kd_orten',pre:'kd03',repeat:{cd:14400},blurb:'젖은 낱장 20',need:{type:'item',item:'kd_sheet',n:20},
    start:['낱장은 매일 젖어요. 스무 장만 더 모아 줄래요?'],prog:'젖은 낱장 20장',done:['오늘 몫이에요. 고마워요.'],reward:{xp:KD_K(0.03),coin:0,items:[['whet',2]]}},
  kd10:{kind:'daily',region:'kd',name:'오늘의 쪽수 정리',npc:'kd_lib',pre:'kd07',repeat:'daily',dailyGroup:'region_kd',dailyCap:1,blurb:'카르덴 녹틸 150',need:{type:'harvest',region:'kd',n:150},
    start:['오늘의 쪽수 정리요. 카르덴 어디서든 녹틸 백오십.'],prog:'카르덴에서 녹틸 150마리',done:['정리됐소. 내일 또.'],reward:{xp:KD_K(0.10),coin:0,items:[['glow',1]]}},
  kd11:{kind:'collect',region:'kd',name:'서른여섯 개의 책갈피',npc:'kd_hanui',pre:'kd05',blurb:'서가탑 책갈피 36',need:{type:'collect',set:Array.from({length:36},(_,i)=>'bm'+(Math.floor(i/3)+1)+'_'+(i%3))},
    start:['한 권에 책갈피 하나씩 끼우고 싶어요. 서가탑에 서른여섯 권이 있대요.','층마다 숨어 있는 책갈피 세 개씩, 찾아 줄래요?'],prog:'서가탑 층마다 책갈피 3개 ('+KT.up+'로 줍기)',done:['서른여섯 개! 이제 어느 권을 펴도 어디까지 읽었는지 알 수 있어요.'],reward:{xp:KD_K(0.4),coin:0,items:[],title:'서른여섯 개의 책갈피'}},
  kd12:{kind:'side',region:'kd',name:'거꾸로 접힌 학',npc:'kd_hanui',pre:'kd11',hidden:()=>(S.inv.etc.kd_rcrane||0)>0,blurb:'숨은 이야기',need:{type:'item',item:'kd_rcrane',n:1},
    start:['어? 그 학… 거꾸로 접혔어요!','거꾸로 접은 학은 날지 못하지만 떨어지지도 않아요. 저한테 보여 줄래요?'],prog:'거꾸로 접힌 학을 하늬에게',done:['이거, 반지로 만들어 드릴게요. 떨어지지 말라고.'],reward:{xp:KD_K(0.3),coin:0,items:[['kd_ring2',1]]}}});
/* 카르덴 몹은 지역 'kd'로 센다 */
for(const id of ['kd_town','kd_tw1','kd_tw2','kd_tw3','kd_tw4','kd_tw5','kd_tw6','kd_tw7','kd_tw8','kd_tw9','kd_tw10','kd_tw11','kd_tw12'])MAPS[id].region='kd';
