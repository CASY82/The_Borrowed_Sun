/* ===== 2탄 사냥터 보강 — 사냥터 재료 · 빈 레벨 구간 새 사냥터 G11~G15 · 사냥터 주인(필드 보스) · 기록원 의뢰 =====
   레벨 구간: G01 2~4 · G02 4~8 · G11 9~12 · G03 13~17 · G12 17~20 · G04 20~23 · G05 25~27 · G06 29~33 · G07 31~36 · G13 36~40
              G08 41~46 · G14 45~49 · G09 50~52 · G15 52~55 · G10 55~58 */
/* 원본 몹 모양을 빌려 새 레벨·새 색으로 */
function g2MobLike(id,src,lv,name,o){const s=MOBS[src],v=s.vk;let vk=v;if(o&&o.ramp&&RAMPS[v]){vk=id;RAMPS[id]={base:RAMPS[v].base,ramp:o.ramp};}
  const keep={};for(const k of ['s','spd','bw','bh','fly','split','bind','two','elite','charge'])if(s[k]!=null)keep[k]=s[k];if(s.mak)keep.mak=Math.round(s.mak*(lv/s.lv));
  g2Mob(id,Object.assign(keep,{name,lv,K:s.K||1,vk,drops:[]},o||{},{ramp:undefined}));}
/* ---------- 새 사냥터 몹 ---------- */
g2MobLike('g_inkmoth','g_moth7',9,'먹물 나방',{ramp:['#0e1430','#3a5aa8','#c8d8ff'],drops:[['hp1',0.08],['mp1',0.05]]});
g2MobLike('g_inkdrop','g_drop8',11,'먹물 고임',{ramp:['#101828','#40508a','#b8c8f0'],drops:[['hp2',0.06]]});
g2MobLike('g_inkdrop12','g_drop8',12,'먹물 고임',{ramp:['#101828','#40508a','#b8c8f0'],s:1.08,drops:[['hp2',0.07]]});
g2MobLike('g_inkstore','g_store',12,'대서고 창고 고임',{ramp:['#0e1220','#38487a','#c0d0f8'],drops:[['hp2',0.5]]});
g2MobLike('g_coffmoth','g_icemoth18',18,'관 서리 나방',{ramp:['#2a3a4a','#a8c8e0','#ffffff'],drops:[['hp2',0.07],['mp1',0.05]].concat(g2gear(g2T2,0.02))});
g2MobLike('g_coffdrop','g_dropice17',19,'관 얼음 고임',{ramp:['#1a2a3a','#88b0d0','#f0f8ff'],drops:[['hp2',0.07]].concat(g2gear(g2T2,0.02))});
g2MobLike('g_coffdrop20','g_dropice17',20,'관 얼음 고임',{ramp:['#1a2a3a','#88b0d0','#f0f8ff'],s:1.08,drops:[['hp2',0.08]].concat(g2gear(g2T3,0.015))});
g2MobLike('g_coffstore','g_store22',20,'빈 관의 고임',{ramp:['#1a2430','#7a98b8','#f0f8ff'],drops:[['hp2',0.6]].concat(g2gear(g2T3,0.04))});
g2MobLike('g_sealworm','g_towerworm36',37,'도장 파먹는 고임',{ramp:['#2a1a0a','#8a6a3a','#f0d8a0'],drops:[['hp3',0.06]].concat(g2gear(g2T4,0.012))});
g2MobLike('g_sealdrop','g_portdrop33',38,'기록관 고임',{ramp:['#2a1a08','#a87a3a','#ffe8b0'],drops:[['hp3',0.06]].concat(g2gear(g2T4,0.012))});
g2MobLike('g_sealdrop40','g_portdrop33',40,'기록관 고임',{ramp:['#2a1a08','#a87a3a','#ffe8b0'],s:1.2,drops:[['hp3',0.07]].concat(g2gear(g2T5,0.01))});
g2MobLike('g_sealstore','g_portstore',39,'도장 창고 고임',{ramp:['#2a1806','#9a6a30','#ffe0a0'],drops:[['hp3',0.6]].concat(g2gear(g2T5,0.03))});
g2MobLike('g_oilsun','g_harbordrop',47,'홈통 묵은 기름',{ramp:['#2a1800','#8a6010','#f0c860'],drops:[['hp3',0.06]].concat(g2gear(g2T5,0.012))});
g2MobLike('g_oilmoth','g_cradlemoth',48,'기름 먹은 나방',{ramp:['#2a1a00','#b08020','#ffe8a0'],drops:[['hp3',0.06]].concat(g2gear(g2T5,0.012))});
g2MobLike('g_oilsun49','g_harbordrop',49,'홈통 묵은 기름',{ramp:['#2a1800','#8a6010','#f0c860'],s:1.1,drops:[['hp3',0.07]].concat(g2gear(g2T6,0.008))});
g2MobLike('g_oilstore','g_store50',48,'렌즈 탑 창고 고임',{ramp:['#2a1600','#9a6a10','#ffd880'],drops:[['hp3',0.6]].concat(g2gear(g2T6,0.03))});
g2MobLike('g_stepfire','g_saltfire',53,'계단 아래불',{drops:[['hp4',0.05]].concat(g2gear(g2T6,0.01))});
g2MobLike('g_stepbat','g_saltbat',54,'노역 갱도 박쥐',{drops:[['hp4',0.05]].concat(g2gear(g2T6,0.01))});
g2MobLike('g_stepfire55','g_saltfire',55,'계단 아래불',{s:1.15,drops:[['hp4',0.06]].concat(g2gear(g2T6,0.012))});
g2MobLike('g_stepstore','g_store50',54,'소금 창고 고임',{ramp:['#3a3028','#c8b8a0','#ffffff'],drops:[['hp4',0.6]].concat(g2gear(g2T6,0.04))});
/* ---------- 새 사냥터 맵 (G08 과 같은 3층 틀) ---------- */
function g2FieldMap(id,name,theme,mobs,back,backLabel,props){const [a,b,c,el]=mobs;
  buildMap({id,name,cols:124,rows:26,theme,bright:0.34,ground:23,
    plats:[[8,22,19],[30,46,19],[56,72,19],[82,98,19],[104,118,19],[18,34,15],[46,62,15],[74,90,15],[98,112,15],[28,42,11],[60,76,11],[90,104,11]],
    climbs:[[12,19,22],[40,15,18],[66,11,14],[94,15,18],[110,19,22]],props:props||[[6,'lamp'],[34,'rock'],[62,'lamp'],[92,'rock'],[120,'lamp']],
    spawns:[[18,22,a],[34,22,b],[50,22,c],[66,22,a],[84,22,b],[100,22,c],[14,18,b],[38,18,a],[62,18,c],[90,18,b],[24,14,a],[52,14,c],[80,14,b],[106,14,c],[34,10,a],[68,10,b],[116,22,el]],
    portals:[{c:2,r:22,to:back,label:backLabel}],start:{c:4,r:22}});}
g2FieldMap('g2f_stack','G11 · 장부청 대서고 아래','g_stack',['g_inkmoth','g_inkdrop','g_inkdrop12','g_inkstore'],'g1c3hall','카논 회의장으로',[[6,'shelf'],[34,'lamp'],[62,'shelf'],[92,'lamp'],[120,'shelf']]);
g2FieldMap('g2f_coffin','G12 · 침묵의 관 얼음길','g_eira_ice',['g_coffmoth','g_coffdrop','g_coffdrop20','g_coffstore'],'g1c7bay','관의 만으로');
g2FieldMap('g2f_seal','G13 · 란 기록관 구덩이','g_archive',['g_sealworm','g_sealdrop','g_sealdrop40','g_sealstore'],'g2c4archive','기록관으로',[[6,'ruin'],[34,'lamp'],[62,'ruin'],[92,'lamp'],[120,'ruin']]);
g2FieldMap('g2f_oil','G14 · 렌즈 탑 홈통','g_lenstop',['g_oilsun','g_oilmoth','g_oilsun49','g_oilstore'],'g2c9lens','렌즈 탑으로');
g2FieldMap('g2f_steps','G15 · 노역자의 계단','g_saltplain',['g_stepfire','g_stepbat','g_stepfire55','g_stepstore'],'g3c3gordin','고르딘으로',[[6,'rock'],[34,'lamp'],[62,'rock'],[92,'lamp'],[120,'rock']]);
/* 지도(사냥터 탭)에 새 사냥터 — [맵, 장소, x, y] */
G2AT_F.push(['g2f_stack','kanon',12,12],['g2f_coffin','eira',14,10],['g2f_seal','ran',0,-16],['g2f_oil','ran',-28,-4],['g2f_steps','gordin',-12,12]);
/* ---------- 사냥터 재료 (기록원이 모으고, 준비 퀘스트가 쓴다) ---------- */
const G2_FIELDS15=[/* [맵, 번호, 재료 id, 재료 이름, 색, 기록원 자리 c, 물약] */
 ['g1c2rocks','G01','g2m_salt','갯바위 소금꽃','#f0f0e0',8,'hp1'],['g2f_canal','G02','g2m_ink','뒷수로 잉크 찌꺼기','#3a4a8a',8,'hp1'],['g2f_stack','G11','g2m_page','바랜 장부 조각','#c8b890',8,'hp2'],
 ['g2f_irene','G03','g2m_coral','이렌 산호 가루','#e0a0a0',8,'hp2'],['g2f_coffin','G12','g2m_coffice','관 얼음 조각','#c8e0f8',8,'hp2'],['g2f_gold','G04','g2m_goldchip','금테 조각','#e8c050',8,'hp2'],
 ['g2f_dock','G05','g2m_icescale','진수대 얼음 비늘','#a8d0f0',8,'hp3'],['g2f_port','G06','g2m_amber','호박 둑 껍질','#e8a030',8,'hp3'],['g2f_tower','G07','g2m_brick','탑 벽돌 가루','#c89060',8,'hp3'],
 ['g2f_seal','G13','g2m_sealclay','도장 흙','#a07a4a',8,'hp3'],['g2f_dead','G08','g2m_cord','잿빛 끈 매듭','#8a8a90',8,'hp3'],['g2f_oil','G14','g2m_oldoil','묵은 기름','#a88020',8,'hp3'],
 ['g2f_sky','G09','g2m_ash','아기해 재','#b0a8a0',8,'hp4'],['g2f_steps','G15','g2m_saltx','소금 결정','#ffffff',8,'hp4'],['g2f_echo','G10','g2m_graymem','회색 거품 막','#9098a8',8,'hp4']];
for(const [map,no,mat,nm,col,c,pot] of G2_FIELDS15){const L=(g2FieldLv(map)||[10,10])[1];
  ITEMS[mat]={name:nm,type:'etc',icon:'crystal',color:[col,col,'#ffffff'],sell:Math.max(10,Math.round(6*L)),desc:MAPS[map].name+'에서 나는 재료. 기록원과 준비 퀘스트가 찾는다'};
  G2_FMAT[map]=[mat,0.38];
  const nid='g2rec'+no.slice(1);LOOK[nid]=LOOK.scribe||LOOK.g2scribe;NPCNAME[nid]='사냥터 기록원';const md=MAPS[map];md.npcs.push({id:nid,c,r:md.ground!=null?md.ground-1:(md.start?md.start.r:20)});
  const k=0.3,n=20;
  QUESTS['g2r_'+no]={kind:'field',name:md.name.split(' · ')[1]+' 기록',npc:nid,field:map,repeat:{cd:3600},need:{type:'item',item:mat,n},blurb:nm+' '+n+'개',
    start:['여긴 처음 와 보는 사람이 많아요. 무엇이 나고 무엇이 고이는지 장부에 적어 둬요.',nm+' '+n+'개만 모아다 줄래요? 세려는 게 아니라, 다음 사람이 덜 헤매라고요.'],
    startAgain:'또 '+nm+' '+n+'개 부탁해요. 장부는 쌓일수록 길이 돼요.',prog:nm+' '+n+'개를 모으자',done:['고마워요. 이 장은 당신 이름으로 적을게요.'],
    reward:{xp:{k},coin:()=>S.lv*40,items:[[pot,3]]},again:{xp:{k:0.12},coin:()=>S.lv*25,items:[[pot,2]]}};
  QUESTS['g2b_'+no]={kind:'daily',name:md.name.split(' · ')[1]+'의 주인',npc:nid,field:map,repeat:'daily',dailyGroup:'g2boss',dailyCap:5,need:{type:'boss',map,n:1},blurb:'사냥터 주인 1',
    start:['여기서 오래 사냥하면 큰 게 하나 올라와요. 사냥터 주인이라고 불러요.','쓰러뜨리면 재료를 한 움큼 남겨요. 오늘 한 번만 부탁해요.'],prog:'사냥터에서 오래 사냥하면 주인이 나온다 (약 60마리)',done:['봤어요. 오늘 장은 이걸로 됐어요.'],
    reward:{xp:{k:0.5},coin:()=>S.lv*80,items:[[pot,4]]}};}
/* ---------- 사냥터 주인 (필드 보스) — 원고의 그 땅에 고인 것 ---------- */
const G2_FBOSS={/* 맵: [id, 모양 원본, 이름, 패턴] */
 g1c2rocks:['g_fb01','g_moth4','갯바위 큰나방',{dash:4}],g2f_canal:['g_fb02','g_drop8','수로를 막은 고임',{summon:['g_drop',7,4],slam:6}],
 g2f_stack:['g_fb11','g_inkstore','대서고 먹물 그늘',{summon:['g_inkmoth',8,4],shield:1}],g2f_irene:['g_fb03','g_store15','산호에 붙은 웅덩이',{slam:6,shield:1}],
 g2f_coffin:['g_fb12','g_coffstore','빈 관을 채운 얼음',{slam:5,summon:['g_coffmoth',9,3]}],g2f_gold:['g_fb04','g_store22','금테 창고 주인 고임',{summon:['g_drop20',7,4],shield:1}],
 g2f_dock:['g_fb05','g_store26','진수대 얼음 고래 고임',{slam:5,dash:7}],g2f_port:['g_fb06','g_portstore','둑 넘친 호박 고임',{summon:['g_portdrop',7,4],slam:6}],
 g2f_tower:['g_fb07','g_towerworm36','탑 아래층 큰 벌레',{dash:4,summon:['g_towerworm',9,3]}],g2f_seal:['g_fb13','g_sealstore','도장 먹는 고임',{shield:1,slam:5}],
 g2f_dead:['g_fb08','g_bound45','끊긴 끈의 그림자',{pull:7,summon:['g_bound',8,3]}],g2f_oil:['g_fb14','g_oilstore','홈통 묵은해 조각',{pull:6,slam:5}],
 g2f_sky:['g_fb09','g_store50','꺼진 아기해 무리',{summon:['g_ashsun',6,4],slam:6}],g2f_steps:['g_fb15','g_stepstore','삼천 단 소금 고임',{slam:4,shield:1}],
 g2f_echo:['g_fb10','g_grayhand','먹힌 소리의 손',{pull:5,slam:5,summon:['g_graybub',8,3]}]};
for(const map in G2_FBOSS){const [id,src,name,pat]=G2_FBOSS[map];const lv=(g2FieldLv(map)||[5,5])[1]+1,s=MOBS[src];
  g2MobLike(id,src,lv,name,{K:9,atk:Math.round((5+4.75*lv)*0.8),s:(s.s||1)*1.75,elite:false,split:0,xp:Math.round((10+0.85*lv*lv)*12),coin:[lv*70,lv*100],ramp:RAMPS[s.vk]?[RAMPS[s.vk].ramp[0],RAMPS[s.vk].ramp[1],'#fff2c8']:null,drops:[['hp3',1]]});MOBS[id].midp=pat;MOBS[id].fbossOf=map;}
const G2_FB_KILLS=60,G2_FB_CD=300;
{const _hv=harvest;harvest=function(e,full){const was=e.gone;_hv(e,full);if(was||!g2On()||e.noReward||e.temp||e.fboss)return;const map=M.id;if(!G2_FBOSS[map])return;
  S.g2.fk=S.g2.fk||{};S.g2.fk[map]=(S.g2.fk[map]||0)+1;S.g2.fbT=S.g2.fbT||{};
  if(S.g2.fk[map]>=G2_FB_KILLS&&!enemies.some(o=>o.fboss&&!o.gone)&&(Date.now()-(S.g2.fbT[map]||0))/1000>G2_FB_CD){S.g2.fk[map]=0;
    const c=Math.max(6,Math.min(M.cols-6,Math.round((P.x+P.w/2)/TS)+(P.face>0?10:-10))),r=Math.floor((P.y+P.h)/TS)-1;const b=mkMob(G2_FBOSS[map][0],c,r,null);
    b.fboss=true;b.g2boss=true;b.face=-1;b.hpShow=99;enemies.push(b);S.g2.fbT[map]=Date.now();g2Banner('사냥터 주인 — '+b.d.name);S.shake=4;}};}
{const _hv=harvest;harvest=function(e,full){const was=e.gone,fb=e.fboss;_hv(e,full);if(!was&&fb&&g2On()){for(const o of enemies)if(o.temp&&!o.gone){o.gone=true;o.dis=0.5;}toast('사냥터 주인을 쓰러뜨렸다 · 재료를 한 움큼 남겼다',2.6);save();}};}
