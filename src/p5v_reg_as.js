/* ===== R3 아스텔 · 거꾸로 흐르는 시계탑 (Lv100~165, 엔딩 후 · 2차 각성) — 기획서 5.4 ===== */
regTheme('as_town','semtl',{sky:['#e8d8f0','#a8c8e8'],far:['#d8d0e8','#c0d0e8'],accent:'#c8a050',part:{kind:'drift',col:'#ffffff',sp:0.15,size:1}});
regTheme('as_garden','semtl',{accent:'#c8a050',tiles:{top:'#c8a050',topLt:'#e8c878'}});
regTheme('as_bridge','skychain',{sky:['#c8d8f0','#8aa8d0'],accent:'#e8d8a0',stars:false});
regTheme('as_pend','eclyard',{accent:'#c8a050'});
regTheme('as_tower','semtl',{sky:['#141a30','#3a4a6a'],accent:'#ffe0a0'});
Object.assign(ITEMS,{
  as_spring:{name:'멈춘 태엽',type:'etc',icon:'crystal',color:['#f0e0b0','#c8a050','#5a4010'],sell:700,desc:'더는 감기지 않는 태엽'},
  as_core:{name:'추의 심',type:'etc',icon:'crystal',color:['#fff4d0','#d8b060','#6a4a10'],sell:0,desc:'거꾸로 흔들리던 추의 심'},
  as_ring:{name:'거꾸로 가는 시계',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#fff4e0','#c8a050','#5a4010'],stats:{critx:4,dex:20,int:20},price:0,reqLv:150,desc:'이번엔 앞으로 천천히 간다'},
  as_ear:{name:'시계 숫자 귀걸이',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#ffffff','#d8c8a0','#6a5a3a'],stats:{luk:30,int:15,hp:400},price:0,reqLv:120,desc:'열두 숫자를 다 찾은 사람의 귀걸이'}});
const ASR=(a,b,c)=>[a,b,c];
regMob('as_a',{name:'태엽 인형 녹틸',lv:103,vk:'norm',hp:140740,atk:491,xp:9018,ramp:ASR('#2a2010','#c8a050','#fff4d0'),drops:[['as_spring',0.35],['hp5',0.06],['mp4',0.06],['bootst20',0.012]]});
regMob('as_b',{name:'주판알 박쥐',lv:108,vk:'bat',fly:true,hp:126700,atk:485,xp:9914,ramp:ASR('#2a1a0a','#8a6a3a','#f0e0c0'),drops:[['hp5',0.06],['hatt20',0.012]]});
regMob('as_c',{name:'톱니 오리',lv:114,vk:'crab',hp:180520,atk:534,xp:11047,ramp:ASR('#1a1a20','#a8a8b8','#f8f8ff'),drops:[['as_spring',0.25],['hp5',0.06],['coatt21',0.012]]});
regMob('as_d',{name:'뻐꾸기 녹틸',lv:121,vk:'moth',fly:true,hp:166140,atk:534,xp:12445,ramp:ASR('#2a1a10','#a87a4a','#fff0d8'),drops:[['hp5',0.06],['ringt21',0.012]]});
regMob('as_e',{name:'추 흔드는 들개',lv:128,vk:'dogp',hp:236190,atk:589,xp:13926,ramp:ASR('#1a1408','#9a7a3a','#f8e8c0'),drops:[['hp5',0.06],['hookt22',0.008],['chaint22',0.008]],edrops:[['as_core',1]]});
regMob('as_f',{name:'모래시계 녹틸',lv:136,vk:'salt',hp:270470,atk:620,xp:15722,ramp:ASR('#2a2010','#e0c080','#fffbe8'),drops:[['hp5',0.06],['coatt23',0.012],['ringt23',0.012]]});
regMob('as_g',{name:'되감긴 그림자',lv:145,vk:'pbat',fly:true,hp:248910,atk:623,xp:17871,ramp:ASR('#0a0a18','#4a4a7a','#d0d0f8'),drops:[['hp5',0.06],['hatt24',0.012]]});
regMob('as_h',{name:'멈춘 초침 녹틸',lv:155,vk:'norm',hp:358950,atk:695,xp:20421,ramp:ASR('#141418','#6a6a7a','#f0f0ff'),drops:[['hp5',0.06],['hookt25',0.008],['chaint25',0.008],['coatt25',0.012]]});
RAMPS.as_boss={base:'norm',ramp:['#141410','#c8a050','#fffbe8']};
defMob('as_boss',{name:'거꾸로 세는 시계지기',lv:160,hp:76778000,atk:1216,xp:2611200,coin:[44800,67200],vk:'as_boss',s:3.2,bw:22,bh:15,spd:46,charge:260,summon:'as_h',drops:[['shard',1],['shard',1],['shard',1],['shard',1],['shard',1],['bond',0.3],['glow',1],['hp5',1],['hookt26',0.3],['chaint26',0.3],['coatt26',0.3],['hookt26v3',0.25]]});
const ASN=(id,c)=>({id,c,r:22});
buildMap({id:'as_town',name:'아스텔 · 바늘 아래 마을',cols:90,rows:26,theme:'as_town',bright:0.9,safe:true,ground:23,props:[[10,'crystal'],[22,'pillar'],[30,'crystal'],[46,'pillar'],[60,'crystal'],[74,'pillar']],
  npcs:[ASN('as_tick',12),ASN('as_mora',26),ASN('as_bead',38),ASN('as_deng',50),ASN('as_scribe',64),ASN('as_lift',82)],
  portals:[{c:2,r:22,to:'town',label:'뱃길 · 루센 마을로'},{c:18,r:22,to:'as_garden',label:'톱니 정원'},{c:44,r:22,to:'as_bridge',label:'바늘 다리'},{c:58,r:22,to:'as_pend',label:'추의 방'},{c:87,r:22,to:'as_s1',label:'역탑 100층'}],start:{c:4,r:22}});
MAPS.as_town.region='as';MAPS.as_town.picks=[[8,'시계 1'],[34,'시계 2'],[70,'시계 3']].map(([c,l],i)=>({c,r:22,id:'clk'+i,gone:()=>!qActive('as01')||(qSt('as01').got||[]).includes('clk'+i),fn:()=>{const s=qSt('as01');s.got=s.got||[];s.got.push('clk'+i);toast(l+' · '+['3시 41분','11시 2분','6시 58분'][i]+' — 모두 다르다',2);}}));
const ASB=[{c:2,to:'as_town',label:'바늘 아래 마을로'}];
regField({id:'as_garden',name:'톱니 정원',theme:'as_garden',type:'A',region:'as',lv:[100,115],mobs:['as_a','as_b','as_a'],props:['crystal','pillar'],portals:ASB,seed:51});
regField({id:'as_bridge',name:'바늘 다리',theme:'as_bridge',type:'C',region:'as',lv:[112,124],mobs:['as_c','as_d','as_c'],props:['pillar','crystal'],portals:ASB,seed:52});
regField({id:'as_pend',name:'추의 방',theme:'as_pend',type:'B',region:'as',lv:[124,132],mobs:['as_e','as_e','as_d'],props:['lamp'],portals:ASB,seed:53});
for(let i=1;i<=20;i++){const hi=101-5*(i-1)-1,lo=hi-4,rest=i===5,boss=i===20;const mobs=rest||boss?[]:i<=4?['as_e','as_f','as_e','as_f','as_f','as_e','as_f','as_f']:i<=12?Array(8).fill('as_f'):i<=19?['as_g','as_h','as_g','as_h','as_h','as_g','as_h','as_h']:[];
  const m=regFloor({id:'as_s'+i,name:'역탑 '+hi+'~'+lo+'층',theme:'as_tower',region:'as',tower:'as',floor:5*i,lv:[130,165],mobs,safe:rest||boss,elite:i%4===0&&!rest&&!boss,
    down:i===1?'as_town':'as_s'+(i-1),downLabel:i===1?'바늘 아래 마을로':'위 구간',up:i<20?'as_s'+(i+1):null,upLabel:'아래 구간 ('+(lo-1)+'층)',npcs:[]});
  m.towerStart=i>12?'as_s12':'as_s1';m.bells=rest?[]:i>=13?[{c:10,r:18},{c:28,r:18}]:i>=6?[{c:10,r:18},{c:28,r:18}]:[{c:20,r:18}];m.bellGap=i>=13?15:20;
  if(i<=12)m.picks=[{c:[6,34,22,11,33,14,26,6,34,26,14,33][i-1],r:[18,18,10,14,14,18,18,10,10,14,18,14][i-1],id:'num'+i,gone:()=>!qActive('as13')||(qSt('as13').got||[]).includes('num'+i),fn:()=>{const s=qSt('as13');s.got=s.got||[];s.got.push('num'+i);toast('시계 숫자 '+i+' · '+s.got.length+'/12',1.8);}}];}
for(const id of ['as_garden','as_bridge','as_pend']){const m=MAPS[id],r=m.rows-4;m.bells=[30,m.cols-30].map(c=>({c:offRope(m,c,r),r}));}
const _loadMap_as=loadMap;loadMap=function(id,from){_loadMap_as(id,from);S.bellT=0;S.bellStop={};if(M.bells)M.picks=(M.picks||[]).filter(p=>!p.bell).concat(M.bells.map((b,i)=>({c:b.c,r:b.r,bell:1,id:'bell'+i,fn:()=>{S.bellStop[i]=S.time+40;qBump('bell',1);toast('종을 쳤다 · 40초 멈춤',1.6);}})));
  if(M.bells&&!M._bellProps){M._bellProps=1;M.props.push(...M.bells.map(b=>[b.c,'lamp',b.r]));lvKey=-1;}
  if(id==='as_s20'&&!enemies.some(e=>e.d.id==='as_boss'&&!e.gone))later(1.5,()=>{if(M.id==='as_s20')regBossSpawn('as_s20','as_boss',22,18);});};
REG_TICKS.push(dt=>{if(!M.bells||!M.bells.length)return;S.bellT=(S.bellT||0)+dt;if(S.bellT<(M.bellGap||20))return;S.bellT=0;const live0=enemies.filter(e=>!e.gone&&!e.temp);if(!live0.length)return;
  const ringing=M.bells.some((b,i)=>!(S.bellStop[i]>S.time));if(!ringing)return;for(const e of live0){if(e.rboss)continue;e.hp=Math.min(e.hpMax,e.hp+e.hpMax*0.3);}S.bellRang=(S.bellRang||0)+1;vfx.push({k:'ring',col:'255,230,170',r0:10,r1:240,t:0.6,T:0.6});toast('되감기 종이 울렸다 · 녹틸 HP 30% 되감김',1.8);});
/* 보스: 75·50·25%에서 종을 울려 10% 회복 (종을 쳐 두면 막힌다) */
const _hitMob_as=hitMob;hitMob=function(e,m,kb,tag){const r=_hitMob_as(e,m,kb,tag);if(e.d&&e.d.id==='as_boss'&&!e.gone){e.bellMarks=e.bellMarks||{};for(const t of [0.75,0.5,0.25])if(e.hp<e.hpMax*t&&!e.bellMarks[t]){e.bellMarks[t]=1;
  if(M.bells&&M.bells.some((b,i)=>!(S.bellStop[i]>S.time))){e.hp=Math.min(e.hpMax,e.hp+e.hpMax*0.1);toast('시계지기가 종을 울렸다 · HP 10% 되감김',2);}else toast('종이 멈춰 있다 · 되감기 실패',1.6);}}return r;};
/* 구간 클리어 기록(반복·일일 퀘스트) */
const _harvest_as=harvest;harvest=function(e,full){const was=e.gone;_harvest_as(e,full);if(!was&&M.tower==='as'&&!M.safe&&!enemies.some(o=>!o.gone&&!o.temp&&o!==e)){qBump('floorclear',1,{dungeon:'as'});if(!S.bellRang)qBump('quietclear',1,{dungeon:'as'});}};
const _loadMap_as2=loadMap;loadMap=function(id,from){_loadMap_as2(id,from);S.bellRang=0;};
defLook('as_tick',Object.assign({},LOOK.child,{coat:['#e8d8f0','#a890c8','#5a4a7a']}));defLook('as_mora',Object.assign({},LOOK.dag));defLook('as_bead',Object.assign({},LOOK.svend));defLook('as_deng',Object.assign({},LOOK.aurg));defLook('as_scribe',Object.assign({},LOOK.noxw));defLook('as_lift',Object.assign({},LOOK.porter));
for(const k of ['as_tick','as_mora','as_bead','as_deng','as_scribe','as_lift'])LOOK[k].kind=k;
Object.assign(NPCNAME,{as_tick:'시계지기 견습 틱',as_mora:'태엽공 모라',as_bead:'주판 상인 알',as_deng:'고장 난 인형 뎅',as_scribe:'원을 그리던 늙은 서기',as_lift:'엘리베이터 턱'});
const AS_SHOP=()=>['hp5','mp4','bootst20','hatt21','coatt21','ringt22','hookt22','chaint22'].filter(i=>ITEMS[i]);
const AS_IDLE={as_tick:'100층이 입구고 꼭대기는 1층이에요. 저도 처음엔 헷갈렸어요.',as_mora:'태엽은 감으면 돌고, 놓으면 풀려. 거꾸로 감긴 건 처음 봐.',as_scribe:'돌아오는 것을 적는 글자가 없었지. 그래서… 원을 그렸다.'};
const _npcTalk_as=npcTalk;npcTalk=function(id){if(qHasTalk(id))return _npcTalk_as(id);
  if(id==='as_deng'){S.dengN=(S.dengN||0)+1;if(S.dengN===7&&qAvail('as14')){S.dengLaugh=1;}if(!npcQuestState(id)){talk(id,NPCNAME[id],[S.dengN>=7?'뎅… 뎅. (종 대신 웃는다.)':'뎅.']);return;}}
  if(id==='as_bead'&&!npcQuestState(id)){talk(id,NPCNAME[id],['주판으로 셈해 보면 늘 모자라.'],[{label:'물건 사고팔기',fn:()=>{S.shopList=AS_SHOP();S.win='shop';}},{label:'그만두기',fn:()=>{}}]);return;}
  if(id==='as_mora'&&!npcQuestState(id)){talk(id,NPCNAME[id],[AS_IDLE.as_mora],[{label:'빛 새기기',fn:openEnhance},{label:'그만두기',fn:()=>{}}]);return;}
  if(id==='as_lift'&&!npcQuestState(id)){const ok=(S.floorBest&&S.floorBest.as||0)>=60;talk(id,NPCNAME[id],[ok?'41층까지 바로 데려다주지. 거꾸로.':'41층까지 내려가 본 사람만 태워 준다.'],ok?[{label:'역탑 45~41층으로',fn:()=>goMap('as_s12')},{label:'그만두기',fn:()=>{}}]:null);return;}
  if(AS_IDLE[id]&&!npcQuestState(id)){talk(id,NPCNAME[id],[AS_IDLE[id]]);return;}_npcTalk_as(id);};
const AQ=o=>Object.assign({region:'as'},o);
Object.assign(QUESTS,{
  as01:AQ({kind:'chain',name:'다른 시각',npc:'as_tick',preClear:true,open:()=>awLv2()>=2,blurb:'마을 시계 3곳',need:{type:'collect',set:['clk0','clk1','clk2']},start:['마을 시계가 모두 다른 시각을 가리켜요. 세 곳을 읽어 봐 줄래요? ('+KT.up+')'],prog:'마을의 시계 3곳 읽기',done:['거꾸로 가는 정도가 다 달라요.'],reward:{xp:{k:0.15},coin:5000,items:[]}}),
  as02:AQ({kind:'chain',name:'되감는 인형',npc:'as_mora',pre:'as01',blurb:'톱니 정원 녹틸 100',need:{type:'harvest',map:'as_garden',n:100},start:['태엽 인형이 정원을 돌며 시간을 되감아. 백 마리.'],prog:'톱니 정원 녹틸 100',done:['이 장화, 태엽으로 감겨 있어.'],reward:{xp:{k:0.2},coin:0,items:[['bootst20',1]]}}),
  as03:AQ({kind:'chain',name:'종을 멈추는 법',npc:'as_mora',pre:'as02',blurb:'멈춘 태엽 20 · 종 5번',steps:[{need:{type:'item',item:'as_spring',n:20},prog:'멈춘 태엽 20'},{need:{type:'bell',n:5},prog:'되감기 종을 5번 치자 ('+KT.up+')'}],start:['종을 치면 잠깐 멈춰. 영원히 멈추는 법은 탑 아래에 있겠지.'],prog:'',done:['잠깐이라도 멈추면 숨이 쉬어지지.'],reward:{xp:{k:0.2},coin:0,items:[['whet',6]]}}),
  as04:AQ({kind:'chain',name:'뻐꾸기',npc:'as_tick',pre:'as03',blurb:'바늘 다리 짙은 녹틸 2',need:{type:'elite',map:'as_bridge',n:2},start:['바늘 다리가 자리를 바꿀 때마다 뻐꾸기가 울어요.'],prog:'바늘 다리 「짙은」 녹틸 2',done:['조용해졌어요.'],reward:{xp:{k:0.25},coin:0,items:[['bond',2]]}}),
  as05:AQ({kind:'chain',name:'입구는 100층',npc:'as_tick',pre:'as04',blurb:'역탑 81층',need:{type:'floor',dungeon:'as',n:20},start:['역탑 81층까지 가 봐요. 100층이 입구예요.'],prog:'역탑 81층까지',done:['헷갈리죠? 저도 그랬어요.'],reward:{xp:{k:0.25},coin:15000,items:[]}}),
  as06:AQ({kind:'chain',name:'거꾸로 흔들리는 추',npc:'as_mora',pre:'as05',preLv:120,blurb:'추의 방 꼭대기 · 추의 심',steps:[{need:{type:'cond',n:1,fn:()=>M.id==='as_pend'&&P.y<6*TS},prog:'추의 방 꼭대기에 오르자'},{need:{type:'item',item:'as_core',n:1},prog:'추의 심 1 (짙은 녹틸)'}],start:['추가 거꾸로 흔들리면 탑 전체가 되감겨.'],prog:'',done:['이 심으로 반지를 만들었어.'],reward:{xp:{k:0.3},coin:0,items:[['ringt22',1]]}}),
  as07:AQ({kind:'chain',name:'남은 날',npc:'as_tick',pre:'as06',blurb:'역탑 41층',need:{type:'floor',dungeon:'as',n:60},start:['41층에 "남은 날"을 세던 계수판이 있대요.'],prog:'역탑 41층까지',done:['숫자가… 늘고 있었어요?'],reward:{xp:{k:0.3},coin:0,items:[['glow',3]]}}),
  as08:AQ({kind:'chain',name:'원을 그린 사람',npc:'as_scribe',pre:'as07',preLv:140,blurb:'역탑 6층',need:{type:'floor',dungeon:'as',n:95},start:['나는 장부에 원을 하나 그렸다. 돌아오는 것을 적는 글자가 없어서.','6층까지 내려와 보게.'],prog:'역탑 6층까지',done:['여기까지 왔군.'],reward:{xp:{k:0.3},coin:0,items:[],title:'원을 그린 사람'}}),
  as09:AQ({kind:'chain',name:'셀 것이 없는 시계',npc:'as_scribe',pre:'as08',preLv:150,blurb:'역탑 1층 보스',need:{type:'boss',mob:'as_boss',n:1},start:['시계지기는 셀 것이 없어 거꾸로 세고 있다.'],prog:'「거꾸로 세는 시계지기」를 거두자',done:['계수판에 원을 그렸다. 바늘이 멈추고… 이번엔 앞으로 천천히 간다.'],reward:{xp:{k:0.6},coin:0,items:[['as_ring',1]],title:'셀 것이 없는 시계'}}),
  as10:AQ({kind:'repeat',name:'늘 모자란 태엽',npc:'as_bead',pre:'as02',repeat:{cd:14400},blurb:'멈춘 태엽 30',need:{type:'item',item:'as_spring',n:30},start:['멈춘 태엽 서른.'],prog:'멈춘 태엽 30',done:['셈이 맞는군.'],reward:{xp:{k:0.03},coin:0,items:[['whet',3]]}}),
  as11:AQ({kind:'repeat',name:'종이 울리기 전에',npc:'as_mora',pre:'as06',repeat:{cd:28800},blurb:'종 없이 구간 비우기',need:{type:'quietclear',dungeon:'as',n:1},start:['역탑 한 구간을 종이 한 번도 울리지 않게 비워 봐.'],prog:'종이 울리기 전에 구간 하나를 비우자',done:['그게 기술이지.'],reward:{xp:{k:0.05},coin:0,items:[['bond',1]]}}),
  as12:AQ({kind:'daily',name:'거꾸로 가는 엘리베이터',npc:'as_lift',pre:'as05',repeat:'daily',dailyGroup:'region_as',dailyCap:1,blurb:'역탑 3구간 비우기',need:{type:'floorclear',dungeon:'as',n:3},start:['오늘도 엘리베이터는 거꾸로 가. 세 구간만 비워.'],prog:'역탑 구간 3개 비우기',done:['내일 또.'],reward:{xp:{k:0.10},coin:0,items:[['glow',1]]}}),
  as13:AQ({kind:'collect',name:'열두 시',npc:'as_tick',pre:'as03',blurb:'시계 숫자 12',need:{type:'collect',set:Array.from({length:12},(_,i)=>'num'+(i+1))},start:['시계판 숫자가 탑 여기저기에 떨어졌어요. 구간마다 하나씩!'],prog:'역탑 1~12구간의 시계 숫자 ('+KT.up+')',done:['열두 시!'],reward:{xp:{k:0.4},coin:0,items:[['as_ear',1]],title:'열두 시'}}),
  as14:AQ({kind:'side',name:'뎅',npc:'as_deng',pre:'as09',hidden:()=>!!S.dengLaugh,testPrep:()=>{S.dengLaugh=1;},blurb:'숨은 이야기',need:{type:'cond',n:1,fn:()=>!!S.dengLaugh},start:['뎅… (일곱 번째에, 종 대신 웃는다.)'],prog:'',done:['(뎅이 태엽 열쇠를 건넨다.)'],reward:{xp:{k:0.3},coin:0,items:[],title:'뎅'}})});
const _qMatch_as=qMatch;qMatch=function(need,ctx){if(need.type==='floorclear'||need.type==='quietclear')return need.dungeon===(ctx||{}).dungeon;return _qMatch_as(need,ctx);};
for(const k of ['dengN','dengLaugh'])if(!XKEYS.includes(k))XKEYS.push(k);
MAPS.as_s20.bossSpot=[22,18];
