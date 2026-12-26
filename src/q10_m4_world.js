/* ===== 2탄 M4 · 2부 「바깥」 세계 — 꽃담 동료 · 란 배경 · 몹 · 사냥터 G06~G08 · 2부 장치 (기획서 v1.5 5-2 · 7-8 · 7-9 · 8-8) =====
   장치: 기억 거품(공허 · 닿으면 도감) · 호박 웅덩이(밟으면 광·빛 단계가 샌다, 건네면 마름) · 몸 풀림(새벽 광 최대 감소) ·
   묶인 그림자(동료 하나를 4초 묶음, 건네면 풀림) · 매듭 칸(동료마다 매듭 — 묵은해의 당김을 막는다) · 「란에 해가 멈춘 날 N」·기둥 기울기 HUD. */
G2_TGT.g2c1=28;Object.assign(G2_TGT,{g2c2:30,g2c3:32,g2c4:34,g2c5:36,g2c6:38,g2c7:40,g2c8:42,g2c9:45,g2c10:47,g2c11:49,g2c12:50});
/* ---------- 사람 ---------- */
defLook('kkotdam',{hs:'nel',skin:['#f4eef8','#d8d0e0','#a098a8'],hair:['#ffffff','#e8e8f0','#c0c0cc'],eye:'#e0a030',coat:['#e8c890','#c8a060','#8a6a38'],
  scarf:['#ffe08a','#e0b050','#a07a28'],pants:['#c8a070','#a07c50','#6a5030'],boot:['#f4eef8','#d8d0e0','#a098a8']});
defLook('ranp',{hs:'bart',skin:['#d8a070','#b07a4a','#7a4e2a'],hair:['#3a2a1a','#261a10','#140e08'],coat:['#d8b880','#b89458','#7a6038'],scarf:['#ffd890','#d8a860','#8a6a30'],noBlush:true});
defLook('ranchild',{hs:'bob',skin:['#e0a878','#b88050','#7e5430'],hair:['#4a3020','#30201a','#1a100a'],coat:['#f0d0a0','#d0a870','#8a6a40']});
defLook('kkotmom',{hs:'braids',skin:['#e8c8a8','#c8a080','#8a6a50'],hair:['#e8e4dc','#c0bab0','#8a847a'],coat:['#c8a070','#a07c50','#6a5030'],skirt:true});
defLook('lenskeeper',{hs:'nel',skin:['#e0b088','#c08a60','#8a5a38'],hair:['#2a1a10','#1a100a','#0e0804'],coat:['#e8d0a0','#c8a870','#8a6a40'],scarf:['#ffe08a','#e0b050','#a07a28']});
defLook('g2vend4',{hs:'bart',skin:['#d8a070','#b07a4a','#7a4e2a'],hair:['#e8e4dc','#c0bab0','#8a847a'],coat:['#8a5a2a','#6a421e','#3e2610'],scarf:['#ffd890','#d8a860','#8a6a30'],noBlush:true});
Object.assign(NPCNAME,{ranp:'란 사람',ranchild:'란 아이',kkotmom:'꽃담 어머니',lenskeeper:'렌즈지기',g2vend4:'란 뼈 장인',kkotdam:'꽃담'});
/* ---------- 꽃담 · 동료 (로스터 5) ---------- */
MATES.kkotdam={name:'꽃담',role:'beat',hp:95,atk:70,range:38,cd:0.7,art:'kkotdam',col:'#ffe08a',wk:'lensblade',coat:'light',
  skill:{name:'렌즈 반 바퀴',cd:11},say:{skill:'한 바퀴의 반.',call:'새벽 씨.',low:'물약이 없어요.'}};
G2_ROLE.beat='박자 딜러';G2_SKDESC.kkotdam='3초 동안 파티 전원 박자 맞춤(박자에 맞은 공격 2배) · 꽃담은 그동안 당김을 한 번 무효 · 3타마다 박자 일격';
{const _ms=mateSkill;mateSkill=function(m,forced){if(m.d.role!=='beat')return _ms(m,forced);if(m.down||m.stage<2||m.skillCd>0)return false;
  if(!forced&&!(live().some(e=>Math.abs(e.x-m.x)<220&&(e.elite||e.gb||e.boss))||live().filter(e=>Math.abs(e.x-m.x)<200).length>=3))return false;
  S.g2.beatT=Math.max(S.g2.beatT||0,S.time+3);m.pullImm=1;g2fx.push({k:'lensR',m,t:1.2,T:1.2});g2Banner('꽃담 · 렌즈 반 바퀴 — 3초 박자 맞춤');g2SkSpend(m);S.g2.lastSk={m,role:'beat',t:S.time,e:m.tgt};return true;};}
/* 꽃담 기본 공격: 3타째는 박자 일격(×2) */
{const _md=mateDmg;mateDmg=function(m,mult,e){let v=_md(m,mult,e);if(m&&m.id==='kkotdam'){m.combo=((m.combo||0)+1)%3;if(m.combo===0){v*=2;if(e)floats.push({x:e.x+e.w/2,y:e.y-22,t:'박자',life:0.6,col:'#ffe08a'});}}return v;};}
/* 꽃담 스킬 트리 (q8 형식) */
G2_TREE.kkotdam=[
  [{n:'반 바퀴 더',d:'렌즈 반 바퀴 3초 → 4.5초',fx:{beatT:1.5}},{n:'물가에 서기',d:'꽃담이 받는 피해 −25%',fx:{dr:0.75}}],
  [{n:'올라가는 음',d:'박자 일격 ×2 → ×2.6',fx:{beatHit:1.3}},{n:'가슴 빛',d:'꽃담 최대 HP +20%',fx:{hp:1.2}}],
  [{n:'여섯 음',d:'렌즈 반 바퀴 재사용 −30%',fx:{cd:0.7}},{n:'당김 끊기',d:'당김 무효가 두 번',fx:{pull2:1}}],
  [{n:'열두 음',d:'박자 맞춤 동안 동료 전원 공격 빈도 +25%',fx:{aspd:1}},{n:'엄마의 칸',d:'꽃담이 쓰러지면 한 번 HP 40%로 일어남 (전투마다)',fx:{rise:1}}]];
{const _ms=mateSkill;mateSkill=function(m,forced){const ok=_ms(m,forced);if(ok&&m.id==='kkotdam'){S.g2.beatT+=g2TV('kkotdam','beatT',0);if(g2TV('kkotdam','pull2',0))m.pullImm=2;}return ok;};}
{const _hm=hurtMate;hurtMate=function(m,d,fx){if(m&&m.id==='kkotdam')d*=g2TV('kkotdam','dr',1);_hm(m,d,fx);if(m&&m.id==='kkotdam'&&m.down&&g2TV('kkotdam','rise',0)&&!m.rose){m.rose=1;mateRise(m,0.4);}};}
{const _pt=g2PartyTick;g2PartyTick=function(dt){_pt(dt);if(!S.g2)return;if(S.g2.combatT<=0)for(const m of mates)m.rose=0;
  if(S.g2.beatT>S.time&&g2TV('kkotdam','aspd',0)&&mates.some(m=>m.id==='kkotdam'&&!m.down))for(const m of mates)if(!m.down)m.atkCd-=dt*0.25;};}
G2_NGLY.kkotdam=['hour','shield','arrow','heart','loop','tie','star','heart'];
/* ---------- 용병 장비 4~6단계 (란 · 매듭섬 · 메아리) ---------- */
Object.assign(G2M_TIER,{4:{lv:30,nm:'란',atk:38,hp:40,def:11,price:16000},5:{lv:40,nm:'매듭섬',atk:52,hp:54,def:14,price:30000},6:{lv:50,nm:'메아리',atk:68,hp:70,def:18,price:52000}});
Object.assign(G2M_SETNM,{4:'란 렌즈지기',5:'매듭섬 그물',6:'소리배'});
Object.assign(G2M_SETFX,{4:{2:[{atk:6},'공격 +6%'],3:[{decayUp:2},'빛이 썩는 시간 +2초']},5:{2:[{def:5},'받는 피해 −5%'],3:[{hold:20},'쓰러질 피해에 HP 20%로 버팀 (60초마다)']},
  6:{2:[{atk:8},'공격 +8%'],3:[{echoHit:60},'기본 공격 4번째마다 메아리 — 피해 +60%']}});
for(const t of [4,5,6]){const T=G2M_TIER[t],tt='0'+t;
  for(const k in G2M_WK)ITEMS['g2m_'+k+'_'+tt]={name:T.nm+' '+G2M_WK[k].nm,type:'mgear',who:'mate',mslot:'mw',kind:k,tier:t,reqLv:T.lv,stats:{atk:T.atk},price:Math.round(T.price*1.5),desc:G2M_WK[k].nm+' — '+({miru:'미루',tesa:'테사',ina:'이나·에코',goram:'고람',kkotdam:'꽃담'})[G2M_WK[k].who]+' 전용'};
  ITEMS['g2m_lcoat_'+tt]={name:T.nm+' 가벼운 옷',type:'mgear',who:'mate',mslot:'mc',kind:'light',tier:t,reqLv:T.lv,stats:{hp:T.hp,def:T.def},price:T.price,desc:'가벼운 옷 — 미루·테사·이나·꽃담'};
  ITEMS['g2m_hcoat_'+tt]={name:T.nm+' 무거운 옷',type:'mgear',who:'mate',mslot:'mc',kind:'heavy',tier:t,reqLv:T.lv,stats:{hp:Math.round(T.hp*1.4),def:T.def+3},price:T.price,desc:'무거운 옷 — 고람'};
  ITEMS['g2m_kp_'+tt]={name:T.nm+' 정표',type:'mgear',who:'mate',mslot:'mk',kind:'kp',tier:t,reqLv:T.lv,stats:{atk:Math.round(T.atk*0.4),hp:Math.round(T.hp*0.4)},price:T.price,desc:'공용 정표 — 누구나'};}
ITEMS.g2m_ex_kkot1={name:'꽃담의 첫 쪽지',type:'mgear',who:'mate',mslot:'mk',kind:'ex',owner:'kkotdam',tier:4,reqLv:30,stats:{atk:16,hp:16,skcd:8},price:0,desc:'이름 정표 · 2부 2장 — "돌려주러 올게요. 봄이 오면."'};
ITEMS.g2m_ex_miru2={name:'미루의 매듭장부',type:'mgear',who:'mate',mslot:'mk',kind:'ex',owner:'miru',tier:5,reqLv:42,stats:{atk:14,hp:30,skcd:10},price:0,desc:'이름 정표 · 2부 8장 — 누가 누구에게 이름을 걸었는지만 적는 장부'};
ITEMS.g2m_ex_tesa3={name:'테사의 「건넬 빛」 칸',type:'mgear',who:'mate',mslot:'mk',kind:'ex',owner:'tesa',tier:5,reqLv:40,stats:{atk:22,hp:18,skcd:10},price:0,desc:'이름 정표 · 2부 7장 — 괄호를 지운 칸'};
g2mSetDesc([4,5,6]);
/* 꽃담이 로스터에 있으면 렌즈 날도 판다 (q5 g2MateShop과 같은 말 고르기 가게) */
function g2MateShop(tier,who){const ks=['orb','ledger','tidebow','hammer'];if((S.g2.rost||[]).includes('kkotdam'))ks.push('lensblade');const L=ks.map(k=>'g2m_'+k+'_0'+tier);L.push('g2m_lcoat_0'+tier,'g2m_hcoat_0'+tier,'g2m_kp_0'+tier);
  const ch=L.filter(id=>ITEMS[id]).map(id=>({label:ITEMS[id].name+' · '+ITEMS[id].price+' 광닢',fn:()=>{if(S.coins<ITEMS[id].price){toast('광닢이 모자라다',1.4);}else if(addItem(id,1)){S.coins-=ITEMS[id].price;toast(ITEMS[id].name+' · 동료 가방',1.6);save();}g2MateShop(tier,who);}}));
  ch.push({label:'그만두기',fn:()=>{}});talk(who||'','동료 장비',['(가진 광닢 '+S.coins+') 동료 장비는 '+KT.g2Mates+' 동료 관리 창 「장비」 탭에서 입힌다.'],ch);}
/* ---------- 몹 색 · 배경 ---------- */
Object.assign(RAMPS,{g_deckdrop:{base:'norm',ramp:['#0a0a1a','#6a5aa0','#e8dcff']},g_portdrop:{base:'norm',ramp:['#3a1a02','#e08a20','#fff0a0']},
  g_towerworm:{base:'moth',ramp:['#2a1404','#c07028','#ffd890']},g_bound:{base:'wisp',ramp:['#0a0a10','#4a4a5a','#a8a8b8']},
  g_lensshard:{base:'norm',ramp:['#4a2a02','#ffb030','#fff8d0']},g_oldsun:{base:'boss',ramp:['#1a0c02','#8a5414','#e8c070']}});
defTheme('g_voiddeck',{sky:['#000108','#0a0c1c'],far:['#04061a','#080a20'],shape:'waves',tiles:{top:'#d8c8a0',topLt:'#f0e4c4',body:'#6a5a3e',bodyLt:'#7a6a4a',bodyDk:'#3a301e'},accent:'#fff0c0',
  part:{kind:'rise',col:'#e8dcff',sp:0.05,size:2},lightCol:'rgba(255,240,200,A)',stars:true});
defTheme('g_ranport',{sky:['#6a2a0a','#ffb060'],far:['#8a4214','#a8561e'],shape:'city',tiles:{top:'#e0c088',topLt:'#f8e0b0',body:'#8a6438',bodyLt:'#9a7444',bodyDk:'#5a3e1e'},accent:'#ffd060',
  part:{kind:'rise',col:'#ffd890',sp:0.12,size:1},lightCol:'rgba(255,200,110,A)',sun:'#fff0b0'});
defTheme('g_rantower',{sky:['#2a1404','#5a2e0c'],far:['#3a1c08','#4a240a'],shape:'cave',tiles:{top:'#c89a5a',topLt:'#e8c080',body:'#5a3c1c',bodyLt:'#6a4824',bodyDk:'#30200c'},accent:'#ffd890',
  part:{kind:'rise',col:'#ffe0a0',sp:0.08,size:1},lightCol:'rgba(255,214,140,A)'});
defTheme('g_archive',{sky:['#140c04','#2a1a0a'],far:['#1e1408','#2a1c0c'],shape:'cave',tiles:{top:'#a8885a',topLt:'#c8a874',body:'#3e2c18',bodyLt:'#4a3620',bodyDk:'#22180c'},accent:'#ffe0a0',
  part:{kind:'drift',col:'#ffe8c0',sp:0.03,size:1},lightCol:'rgba(255,220,160,A)'});
defTheme('g_origin',{sky:['#e8ecf4','#ffffff'],far:['#d8dce8','#e8ecf4'],shape:'none',tiles:{top:'#f4f4f8',topLt:'#ffffff',body:'#c8ccd8',bodyLt:'#d8dce6',bodyDk:'#a8acb8'},accent:'#ffffff',
  part:{kind:'drift',col:'#ffffff',sp:0.05,size:2},lightCol:'rgba(255,255,255,A)'});
defTheme('g_shadow',{sky:['#02040c','#0a1022'],far:['#060a18','#0a1022'],shape:'waves',tiles:{top:'#3a4a6a',topLt:'#5a6a8a',body:'#141c2e',bodyLt:'#1a2438',bodyDk:'#0a0e1a'},accent:'#c8d8ff',
  part:{kind:'drift',col:'#c8d8ff',sp:0.06,size:1},lightCol:'rgba(200,216,255,A)',stars:true});
defTheme('g_ashisle',{sky:['#1a1a1e','#4a4a52'],far:['#2a2a30','#363640'],shape:'hills',tiles:{top:'#7a7a82',topLt:'#9a9aa2',body:'#3a3a40',bodyLt:'#46464c',bodyDk:'#222226'},accent:'#e8e0d0',
  part:{kind:'fall',col:'#c8c8cc',sp:0.06,size:1},lightCol:'rgba(230,224,210,A)'});
defTheme('g_lenstop',{sky:['#8a3a0a','#ffd080'],far:['#a8561e','#c06a28'],shape:'spires',tiles:{top:'#f0d8a0',topLt:'#fff0c8',body:'#a07a40',bodyLt:'#b08a4c',bodyDk:'#6a4e24'},accent:'#fff4c0',
  part:{kind:'rise',col:'#fff0b0',sp:0.14,size:1},lightCol:'rgba(255,226,150,A)',sun:'#fff8d0'});
defTheme('g_harbor',{sky:['#1a0a02','#4a2008'],far:['#2a1204','#3a1a06'],shape:'waves',tiles:{top:'#b08048',topLt:'#d0a060',body:'#4a2e12',bodyLt:'#58381a',bodyDk:'#2a1a08'},accent:'#ffb040',
  part:{kind:'rise',col:'#ffb860',sp:0.1,size:2},lightCol:'rgba(255,180,90,A)'});
defTheme('g_inside',{sky:['#2a1a08','#6a4a1e'],far:['#3a2610','#4a3014'],shape:'cave',tiles:{top:'#d8b880',topLt:'#f0d8a0',body:'#6a5030',bodyLt:'#7a5c38',bodyDk:'#3a2c18'},accent:'#fff0c8',
  part:{kind:'drift',col:'#fff0c8',sp:0.04,size:2},lightCol:'rgba(255,236,190,A)'});
/* ---------- 몹 (7-9) ---------- */
const g2T4=['g2m_lcoat_04','g2m_hcoat_04','g2m_kp_04','g2m_orb_04','g2m_ledger_04','g2m_tidebow_04','g2m_hammer_04','g2m_lensblade_04'],g2T5=g2T4.map(id=>id.replace('_04','_05'));
g2Mob('g_deckdrop',{name:'공허 거품 고임',lv:27,K:2,vk:'g_deckdrop',s:1.05,spd:34,mak:100,drops:[['hp3',0.06],['mp3',0.04]].concat(g2gear(g2T3,0.004))});
g2Mob('g_portdrop',{name:'항구 고임',lv:29,K:2,vk:'g_portdrop',s:1.1,spd:30,mak:110,split:1,drops:[['hp3',0.06],['mp3',0.05]].concat(g2gear(g2T4,0.004))});
g2Mob('g_portdrop33',{name:'항구 고임',lv:33,K:2,vk:'g_portdrop',s:1.15,spd:32,mak:130,split:1,drops:[['hp3',0.06],['mp3',0.05]].concat(g2gear(g2T4,0.004))});
g2Mob('g_portstore',{name:'호박 창고 고임',lv:32,K:2.2,vk:'g_store3',s:1.5,spd:20,mak:420,elite:true,drops:[['hp3',0.6],['g2m_ex_kkot1',0.05]].concat(g2gear(g2T4,0.03))});
g2Mob('g_towerworm',{name:'탑 파먹는 고임',lv:31,K:2,vk:'g_towerworm',bw:20,bh:14,s:1.2,spd:70,fly:true,mak:80,drops:[['hp3',0.06]].concat(g2gear(g2T4,0.003))});
g2Mob('g_towerworm36',{name:'탑 파먹는 고임',lv:36,K:2,vk:'g_towerworm',bw:20,bh:14,s:1.25,spd:74,fly:true,mak:100,drops:[['hp3',0.06],['mp3',0.05]].concat(g2gear(g2T4,0.003))});
g2Mob('g_bound',{name:'묶인 그림자',lv:41,K:2,vk:'g_bound',bw:16,bh:24,s:1.1,spd:46,bind:1,drops:[['hp3',0.07],['mp3',0.05]].concat(g2gear(g2T5,0.004))});
g2Mob('g_bound45',{name:'묶인 그림자',lv:45,K:2,vk:'g_bound',bw:16,bh:24,s:1.15,spd:50,bind:1,drops:[['hp4',0.05],['mp3',0.06]].concat(g2gear(g2T5,0.004))});
g2Mob('g_harbordrop',{name:'묵은 고임 방울',lv:46,K:2,vk:'g_oldsun',s:1,spd:34,mak:160,drops:[['hp4',0.05]].concat(g2gear(g2T5,0.004))});
g2Mob('g_lensshard',{name:'렌즈 넘침 조각',lv:44,vk:'g_lensshard',s:0.7,spd:0,mak:20,xp:30,drops:[]});
/* B05 묵은해 (7-10: Lv47 · K2 · 부 마지막 ×18 → HP 271,820 · 막 600) */
defMob('g_oldsun',{name:'묵은해',lv:47,hp:271820,atk:180,xp:38000,coin:[9000,12000],vk:'g_oldsun',s:3,spd:0,charge:0,mak:600,drops:[['hp4',1],['g2m_ex_miru2',0.4]]});
/* 항구 고임: 풀리면 둘로 나뉜다 */
{const _hv=harvest;harvest=function(e,full){const was=e.gone;_hv(e,full);if(!g2On()||was||!MOBS[e.kind]||!MOBS[e.kind].split||e.temp)return;
  for(const dc of [-1,1]){const c=Math.max(2,Math.min(M.cols-3,Math.round((e.x+e.w/2)/TS)+dc)),r=Math.floor((e.y+e.h)/TS)-1;const o=mkMob('g_deckdrop',c,r,null);o.temp=true;o.hp=o.hpMax=Math.round(e.hpMax*0.25);o.mak=o.makMax=30;o.hpShow=3;enemies.push(o);}};}
/* 묶인 그림자: 닿은 동료를 4초 묶는다. 그 동료에게 건네면 풀린다 */
{const _um=updateMob;updateMob=function(e,dt){_um(e,dt);if(!g2On()||e.gone||!MOBS[e.kind]||!MOBS[e.kind].bind)return;e.bindCd=(e.bindCd||0)-dt;
  if(e.bindCd>0)return;const m=mates.find(o=>!o.down&&!(o.bound>0)&&Math.abs(o.x-e.x)<20&&Math.abs(o.y-e.y)<30);if(m){m.bound=4;e.bindCd=6;floats.push({x:m.x+5,y:m.y-22,t:'묶였다 · 건네면 풀린다',life:1.4,col:'#a8a8b8'});}};}
{const _mm=mateMove;mateMove=function(m,tx,ty,dt,sp){if(m.bound>0){m.vx=0;return;}return _mm(m,tx,ty,dt,sp);};}
{const _gs=g2GiveShort;g2GiveShort=function(o){const m=(o&&o.target)||selMate(),b=m&&m.bound>0;const r=_gs(o);if(r&&b){m.bound=0;floats.push({x:m.x+5,y:m.y-26,t:'그림자가 풀려 사라진다',life:1.2,col:'#e8e0d0'});}return r;};}
{const _pt=g2PartyTick;g2PartyTick=function(dt){_pt(dt);for(const m of mates)if(m.bound>0)m.bound-=dt;};}
/* buildMap은 정해진 칸만 옮긴다 → 2부 장치 칸(pools · bubbles · ground)도 옮긴다 */
{const _bm=buildMap;buildMap=function(d){const m=_bm(d);if(d.pools)m.pools=d.pools;if(d.bubbles)m.bubbles=d.bubbles;if(d.ground!=null)m.ground=d.ground;return m;};}
/* ---------- 매듭 칸 (2부 10장 · 7-6): 동료마다 하나, 묵은해의 당김을 막는다 ---------- */
function g2Knotted(id){return !!(S.g2.mknot&&S.g2.mknot[id]);}
function g2TieKnot(id){S.g2.mknot=S.g2.mknot||{};if(S.g2.mknot[id])return;S.g2.mknot[id]=1;S.g2.knotMax=Math.min(5,Math.max(S.g2.knotMax,Object.keys(S.g2.mknot).length));
  const m=mates.find(o=>o.id===id);if(m)burst(m.x+m.w/2,m.y+6,'#fff2c8',14,70);floats.push({x:P.x+5,y:P.y-26,t:(MATES[id]?MATES[id].name:id)+' 매듭',life:1.4,col:'#fff2c8'});}
{const _in=g2InitState;g2InitState=function(o){_in(o);o=o||{};S.g2.mknot=o.mknot||{};S.g2.bubbles=o.bubbles||{};S.g2.dayN=o.dayN||0;S.g2.tilt=o.tilt||0;S.g2.unravel=o.unravel||0;};}
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();Object.assign(o,{mknot:S.g2.mknot,bubbles:S.g2.bubbles,dayN:S.g2.dayN,tilt:S.g2.tilt,unravel:S.g2.unravel});return o;};}
/* ---------- 몸 풀림 (2부 5장): 새벽 광 최대 −(15·단계)% ---------- */
{const _cl=calc;calc=function(ch){const r=_cl(ch);if(g2On()&&ch===C.seon&&ch.st&&S.g2&&S.g2.unravel){ch.st.Lmax=Math.max(10,Math.round((ch.st.Lmax||60)*(1-0.15*S.g2.unravel)));ch.L=Math.min(ch.L,ch.st.Lmax);}return r;};}
/* ---------- 기억 거품 (2부 1장 · R6) ---------- */
const G2_BUB=[
 {id:'b_wave',nm:'파도 소리',say:'(쏴아 — 누구의 바다인지 모르는 소리)'},{id:'b_bell',nm:'종소리',say:'(멀리서 한 번, 이렌의 종)'},{id:'b_child',nm:'아이 웃음',say:'(하, 하하 — 이름 없는 웃음)'},
 {id:'b_oar',nm:'노 젓는 소리',say:'(삐걱, 삐걱 — 돛 있던 시절의 배)'},{id:'b_rain',nm:'빗소리',say:'(아르타의 비. 긴 밤 전의)'},{id:'b_song',nm:'자장가 네 음',say:'(란 노래의 처음 네 음 — 꽃담이 기억하던 데까지)'},
 {id:'b_door',nm:'문 두드리는 소리',say:'(똑, 똑. 대답이 없다)'},{id:'b_count',nm:'세는 소리',say:'(하나, 둘, 셋… 누군가 빚을 센다)'},{id:'b_wind',nm:'바람 소리',say:'(녹스 씨앗 들판을 지나는 바람)'},
 {id:'b_name',nm:'이름 부르는 소리',say:'(누군가를 부른다. 이름은 이미 먹혔다)'},{id:'b_fire',nm:'불 튀는 소리',say:'(크론족 화로. 고람이 고개를 든다)'},{id:'b_cry',nm:'우는 소리',say:'(오래된 울음. 주인이 없다)'},
 {id:'s_lamp',nm:'첫 등대의 손',seon:1,say:'(기침하는 노인의 데인 손. "왔구나." 두 손 사이의 불)'},
 {id:'s_cave',nm:'어둠 속 아이 손',seon:1,say:'(차갑고 작은 손. "나 놓으면 안 돼.")'},
 {id:'s_sand',nm:'모래 원 밖의 점',seon:1,say:'(모래에 그린 원. 원 밖의 점에 줄을 긋는 아이 손)'}];
function g2BubbleGet(b){S.g2.bubbles=S.g2.bubbles||{};if(S.g2.bubbles[b.id])return;S.g2.bubbles[b.id]=1;const n=Object.keys(S.g2.bubbles).length;
  g2Banner((b.seon?'새벽에게만 온 거품 · ':'기억 거품 · ')+b.nm+' ('+n+'/'+G2_BUB.length+')');floats.push({x:P.x+5,y:P.y-30,t:b.say,life:2.4,col:b.seon?'#fff2c8':'#c8d8ff'});
  const ec=mates.find(m=>m.id==='ina');if(ec&&!b.seon)mateSay(ec,'(에코가 흉내 낸다) '+b.say.replace(/[()]/g,''),2.2);}
/* 맵 정의에 bubbles:[[c,r,id],...] 를 두면 떠오르는 거품을 그리고 닿으면 줍는다 */
function g2BubList(){const md=MAPS[M.id];return md&&md.bubbles?md.bubbles:[];}
{const _pt=g2PartyTick;g2PartyTick=function(dt){_pt(dt);if(!g2On()||S.state!=='play')return;for(const [c,r,id] of g2BubList()){if(S.g2.bubbles&&S.g2.bubbles[id])continue;
  const x=c*TS+8,y=r*TS+Math.sin(S.time*1.5+c)*6;if(Math.abs(P.x+P.w/2-x)<18&&Math.abs(P.y+P.h/2-y)<28){const b=G2_BUB.find(o=>o.id===id);if(b)g2BubbleGet(b);}}};}
{const _dw=drawWorldThings;drawWorldThings=function(cam){_dw(cam);if(!g2On())return;for(const [c,r,id] of g2BubList()){if(S.g2.bubbles&&S.g2.bubbles[id])continue;const b=G2_BUB.find(o=>o.id===id);
  const X=Math.round(c*TS+8-cam.x),Y=Math.round(r*TS+Math.sin(S.time*1.5+c)*6-cam.y),R=b&&b.seon?9:6;g.strokeStyle=b&&b.seon?'rgba(255,240,200,0.9)':'rgba(200,216,255,0.8)';g.lineWidth=1;
  g.beginPath();g.arc(X,Y,R,0,7);g.stroke();g.fillStyle=b&&b.seon?'rgba(255,240,200,0.25)':'rgba(200,216,255,0.18)';g.fill();g.fillStyle='#ffffff';g.fillRect(X-R/2,Y-R/2,2,2);}};}
/* ---------- 호박 웅덩이 (2부 2장~): 맵의 pools:[[c0,c1],...] — 밟으면 광 −3%/초, 동료 빛 썩음 빨라짐. R 길게(웅덩이 위) 로 말린다 ---------- */
function g2PoolF(){const ch=chOf(M.id);if(ch&&ch.g2)return chs(ch.id).flags;S.g2.poolF=S.g2.poolF||{};return S.g2.poolF[M.id]=S.g2.poolF[M.id]||{};}
function g2PoolAt(x){const md=MAPS[M.id];if(!md||!md.pools)return null;const dry=g2PoolF().dry||{};
  return md.pools.find((p,i)=>!dry[i]&&x>=p[0]*TS&&x<=(p[1]+1)*TS)||null;}
{const _pt=g2PartyTick;g2PartyTick=function(dt){_pt(dt);if(!g2On()||S.state!=='play')return;const md=MAPS[M.id];if(!md||!md.pools)return;
  if(g2PoolAt(P.x+P.w/2)&&P.onGround){const ch=C.seon;ch.L=Math.max(0,ch.L-Lmx(ch)*0.03*dt);if(!S.g2.poolHint){S.g2.poolHint=1;hint('g2pool','호박 웅덩이 — 광이 샌다. 위에서 '+KT.repay+' 길게 = 건네서 말린다');}}
  for(const m of mates)if(!m.down&&m.stage>0&&g2PoolAt(m.x+m.w/2))m.decayT-=dt;};}
G2_HOLD.unshift({near:()=>!!(MAPS[M.id]&&MAPS[M.id].pools&&g2PoolAt(P.x+P.w/2)),tick:()=>{const md=MAPS[M.id],i=md.pools.indexOf(g2PoolAt(P.x+P.w/2)),f=g2PoolF();
  f.dryP=f.dryP||{};f.dryP[i]=(f.dryP[i]||0)+G2C.holdTick;const c=Lmx(C.seon)*G2C.holdCost;if(C.seon.L>=c)C.seon.L-=c;else S.g2.fade=Math.min(100,S.g2.fade+G2C.fadeHold);burst(P.x+P.w/2,P.y+P.h,'#ffd890',6,40);
  if(f.dryP[i]>=1.5){f.dry=f.dry||{};f.dry[i]=1;f.dryN=(f.dryN||0)+1;g2Banner('웅덩이가 말랐다 — 받는 쪽이 생기면 고임은 풀린다');}}});
{const _dw=drawWorldThings;drawWorldThings=function(cam){_dw(cam);if(!g2On())return;const md=MAPS[M.id];if(!md||!md.pools)return;const dry=g2PoolF().dry||{};
  md.pools.forEach((p,i)=>{if(dry[i])return;const gy=(md.ground!=null?md.ground:18)*TS;const X0=Math.round(p[0]*TS-cam.x),W=(p[1]-p[0]+1)*TS,Y=Math.round(gy-cam.y);
    g.fillStyle='rgba(255,176,60,'+(0.45+0.15*Math.sin(S.time*3+i))+')';g.fillRect(X0,Y-3,W,4);g.fillStyle='rgba(255,230,160,0.5)';for(let k=0;k<W;k+=9)g.fillRect(X0+k+((S.time*20+k)%9|0)%9,Y-4,2,1);});};}
/* ---------- 2부 HUD: 란에 해가 멈춘 날 · 기둥 기울기 ---------- */
{const _rh=renderHUD;renderHUD=function(){_rh();if(!g2On()||S.state==='title'||S.state==='credits'||S.win)return;const ch=chOf(M.id);if(!ch||!ch.g2||!/^g2c/.test(ch.id))return;
  const G=S.g2;if(!G.dayN&&!G.tilt)return;rr(UW-176,130,166,40,6,'rgba(26,14,4,0.78)','#a8783a');txt('란에 해가 멈춘 날 '+(G.dayN||0),UW-93,146,11,'#ffe2a6','center','800');
  txt('처음의 기둥 · 손가락 '+(G.tilt||0),UW-93,162,11,G.tilt>=2?'#ffb0a0':'#e8dcc0','center','700');if(G.unravel)txt('몸 풀림 '+G.unravel+' · 광 최대 −'+(15*G.unravel)+'%',UW-93,184,10,'#ffb0a0','center','700');};}
/* ---------- 사냥터 G06 · G07 · G08 ---------- */
buildMap({id:'g2f_port',name:'G06 · 란 항구 호박 둑',cols:124,rows:26,theme:'g_ranport',bright:0.55,ground:23,
  plats:[[8,22,19],[30,46,19],[56,72,19],[82,98,19],[104,118,19],[18,34,15],[46,62,15],[74,90,15],[98,112,15],[28,42,11],[60,76,11],[90,104,11]],
  climbs:[[12,19,22],[40,15,18],[66,11,14],[94,15,18],[110,19,22]],props:[[6,'lamp'],[26,'ship'],[58,'pillar'],[88,'stall'],[120,'lamp']],pools:[[48,52],[96,100]],
  spawns:[[18,22,'g_portdrop'],[34,22,'g_portdrop'],[58,22,'g_portdrop'],[70,22,'g_portdrop33'],[86,22,'g_portdrop'],[104,22,'g_portdrop33'],[14,18,'g_portdrop'],[38,18,'g_portdrop33'],[62,18,'g_portdrop'],[90,18,'g_portdrop33'],
    [24,14,'g_portdrop'],[52,14,'g_portdrop33'],[80,14,'g_portdrop'],[106,14,'g_portdrop33'],[34,10,'g_portdrop33'],[68,10,'g_portdrop'],[116,22,'g_portstore']],
  portals:[{c:2,r:22,to:'g2c2port',label:'란 항구로'}],start:{c:4,r:22}});
buildMap({id:'g2f_tower',name:'G07 · 바닷가 탑 아래층',cols:124,rows:26,theme:'g_rantower',bright:0.4,ground:23,
  plats:[[8,22,19],[30,46,19],[56,72,19],[82,98,19],[104,118,19],[18,34,15],[46,62,15],[74,90,15],[98,112,15],[28,42,11],[60,76,11],[90,104,11]],
  climbs:[[12,19,22],[40,15,18],[66,11,14],[94,15,18],[110,19,22]],props:[[6,'pillar'],[30,'shelf'],[58,'pillar'],[88,'shelf'],[120,'pillar']],
  spawns:[[18,22,'g_towerworm'],[34,22,'g_portdrop33'],[50,22,'g_towerworm'],[66,22,'g_portdrop33'],[84,22,'g_towerworm36'],[100,22,'g_portdrop33'],[14,18,'g_towerworm'],[38,18,'g_towerworm36'],[62,18,'g_portdrop33'],[90,18,'g_towerworm36'],
    [24,14,'g_towerworm36'],[52,14,'g_portdrop33'],[80,14,'g_towerworm36'],[106,14,'g_towerworm36'],[34,10,'g_towerworm36'],[68,10,'g_towerworm36'],[116,22,'g_portstore']],
  portals:[{c:2,r:22,to:'g2c2port',label:'란 항구로'}],start:{c:4,r:22}});
buildMap({id:'g2f_dead',name:'G08 · 죽은 섬 잿빛 해안',cols:124,rows:26,theme:'g_ashisle',bright:0.34,ground:23,
  plats:[[8,22,19],[30,46,19],[56,72,19],[82,98,19],[104,118,19],[18,34,15],[46,62,15],[74,90,15],[98,112,15],[28,42,11],[60,76,11],[90,104,11]],
  climbs:[[12,19,22],[40,15,18],[66,11,14],[94,15,18],[110,19,22]],props:[[6,'ruin'],[30,'bone'],[58,'ruin'],[88,'bone'],[120,'ruin']],
  spawns:[[18,22,'g_bound'],[34,22,'g_bound'],[50,22,'g_bound45'],[66,22,'g_bound'],[84,22,'g_bound45'],[100,22,'g_bound45'],[14,18,'g_bound'],[38,18,'g_bound45'],[62,18,'g_bound'],[90,18,'g_bound45'],
    [24,14,'g_bound45'],[52,14,'g_bound'],[80,14,'g_bound45'],[106,14,'g_bound45'],[34,10,'g_bound45'],[68,10,'g_bound45'],[116,22,'g_harbordrop']],
  portals:[{c:2,r:22,to:'g2c8knot',label:'매듭섬으로'}],start:{c:4,r:22}});
/* ---------- 장의 「R 길게 자리」 (2·3부 공용): ch.spots(st) → [{id,c,r,sec,label,cost,map,done(f)}] ----------
   깨우기 · 이름 부르기 · 밸브 · 돌려보내기 같은 '받는 쪽이 있는 건넴'. 다 채우면 st.flags.hd[id]=1, hdN 증가. */
function g2Spots(){const ch=chOf(M.id);if(!ch||!ch.g2||!ch.spots||chDone(ch.id))return [];const st=chs(ch.id),hd=st.flags.hd||{};
  let L=[];try{L=ch.spots(st)||[];}catch(e){L=[];}return L.filter(s=>!hd[s.id]&&(!s.map||s.map===M.id));}
function g2SpotY(s){const md=MAPS[M.id];return s.r!=null?(s.r+1)*TS:((md&&md.ground!=null?md.ground:18))*TS;}
function g2SpotNear(){const cx=P.x+P.w/2,by=P.y+P.h;return g2Spots().find(s=>Math.abs(s.c*TS+8-cx)<30&&Math.abs(g2SpotY(s)-by)<34&&(!s.gate||s.gate()));}
G2_HOLD.unshift({near:()=>!!g2SpotNear(),tick:()=>{const s=g2SpotNear(),ch=chOf(M.id),f=chs(ch.id).flags;f.hp=f.hp||{};
  if(s.beat&&!(g2BeatPh()<0.2||g2BeatPh()>0.85)){if(S.time-(f.beatMiss||0)>0.8){f.beatMiss=S.time;floats.push({x:P.x+5,y:P.y-22,t:'박자가 아니다',life:0.6,col:'#ffb0a0'});}f.hp[s.id]=0;return;}
  f.hp[s.id]=(f.hp[s.id]||0)+G2C.holdTick;const c=Lmx(C.seon)*G2C.holdCost*(s.cost==null?1:s.cost)*g2GiveCostMul();if(C.seon.L>=c)C.seon.L-=c;else S.g2.fade=Math.min(100,S.g2.fade+G2C.fadeHold);
  S.g2.lastGive=S.time;burst(s.c*TS+8,g2SpotY(s)-14,s.col||'#ffe2a6',6,40);
  if(f.hp[s.id]>=(s.sec||1)){f.hd=f.hd||{};f.hd[s.id]=1;f.hdN=(f.hdN||0)+1;burst(s.c*TS+8,g2SpotY(s)-14,s.col||'#fff2c8',16,80);if(s.say)floats.push({x:s.c*TS+8,y:g2SpotY(s)-34,t:s.say,life:1.8,col:s.col||'#fff2c8'});if(s.done)s.done(f);}}});
{const _dw=drawWorldThings;drawWorldThings=function(cam){_dw(cam);if(!g2On())return;const ch=chOf(M.id);const f=ch?chs(ch.id).flags:{};
  for(const s of g2Spots()){const X=Math.round(s.c*TS+8-cam.x),Y=Math.round(g2SpotY(s)-14-cam.y),p=Math.min(1,((f.hp||{})[s.id]||0)/(s.sec||1)),col=s.col||'#ffe2a6';
    g.strokeStyle='rgba(255,236,190,'+(0.35+0.25*Math.sin(S.time*4+s.c))+')';g.lineWidth=1;g.beginPath();g.arc(X,Y,9,0.3,Math.PI*2-0.1);g.stroke();
    if(p>0){g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.arc(X,Y,9,-Math.PI/2,-Math.PI/2+p*Math.PI*2);g.stroke();}
    if(s.beat){const ph=g2BeatPh();g.fillStyle=ph<0.2||ph>0.85?'#ffe08a':'rgba(255,224,138,0.3)';g.fillRect(X-1,Y-1,3,3);}
    if(s.label&&Math.abs(X-(P.x+P.w/2-cam.x))<120){g.font='bold 8px '+F;g.textAlign='center';g.fillStyle='#000000';g.fillText(s.label,X+1,Y-13);g.fillStyle=col;g.fillText(s.label,X,Y-14);}}};}
function g2SpotGuide(st){const s=g2Spots()[0];return s?{c:s.c,r:s.r,hold:true,label:s.label||KT.repay+' 길게'}:null;}
/* 거품 길잡이: 아직 안 주운 거품 (seon 우선) */
function g2BubGuide(seonFirst){const L=g2BubList().filter(([c,r,id])=>!(S.g2.bubbles||{})[id]);if(!L.length)return null;const pick=(seonFirst&&L.find(b=>(G2_BUB.find(o=>o.id===b[2])||{}).seon))||L[0];return {c:pick[0],r:pick[1]+2,bub:true,label:'거품'};}
function g2BubN(seon){return G2_BUB.filter(b=>!!b.seon===!!seon&&(S.g2.bubbles||{})[b.id]).length;}
/* 2부부터는 사냥이 길어 장 보상이 목표를 넘기기 쉽다 → 이미 목표 레벨이면 장 보상 EXP는 다음 레벨의 25%만 */
{const _cx=chapterXP;chapterXP=function(ch){if(!ch||!ch.g2||!/^g[23]c/.test(ch.id))return _cx(ch);const t=chTarget(ch);let need=-S.xp;for(let l=S.lv;l<t;l++)need+=needXP(l);return Math.round(Math.max(need,needXP(S.lv)*0.25));};}
