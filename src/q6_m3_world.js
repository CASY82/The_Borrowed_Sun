/* ===== 2탄 M3 · 1부 6~12장 세계 — 사람 그림 · 배경 · 몹 · 사냥터 G03~G05 · 장 장치 (기획서 v1.5 5-1 · 7-8 · 7-9 · 8-8 · 10-2) =====
   장치: 추위 장판(미루 덮개·고람 불·화롯불 곁이면 막힘) · 양면 고임 막(두 면을 2초 안에 함께 깎아야 풀림, 7-8 ③) ·
   렌즈 박자 미리보기(꽃담 시점·하제 동행 — 박자에 맞춰 치면 2.5배) · 장 안내 화살(ch.guide). */
/* ---------- 사람 ---------- */
defLook('haze',{hs:'seon',skin:['#e8b890','#c08a60','#8a5a38'],hair:['#efe0b8','#c8ae7c','#86704a'],eye:'#d08a2a',coat:['#c8a070','#a07c50','#6a5030'],
  scarf:['#e8c890','#c0a060','#806838'],pants:['#8a6a48','#6a4e34','#44301e'],boot:['#e8b890','#c08a60','#8a5a38'],noBlush:true});
defLook('kedal',{hs:'bart',hair:['#a8a4a0','#7a7672','#4a4642'],coat:['#2a3458','#1e2644','#121830'],scarf:['#e0b850','#b08a30','#6a5018'],pants:['#2a2a36','#1e1e28','#121218'],noBlush:true});
defLook('oberlin',{hs:'bart',hair:['#d8d4cc','#a8a49c','#6a6660'],coat:['#3a3a42','#2a2a30','#18181c'],scarf:['#f0ece4','#c8c4bc','#8a867e'],noBlush:true});
defLook('donma',{hs:'nel',hair:['#5a4a3a','#403428','#241c14'],coat:['#6a5a42','#4e4230','#30281c'],scarf:['#8a7a5a','#6a5c42','#423a2a'],noBlush:true});
defLook('yor',{hs:'bart',skin:['#f0d8c0','#c8a888','#8a6a50'],hair:['#c8c4bc','#9a968e','#5a5650'],coat:['#4a5a6a','#36424e','#222a32'],scarf:['#8aa0b0','#6a7e8c','#44525c'],noBlush:true});
defLook('eiramourner',{hs:'braids',hair:['#e8e4dc','#c0bab0','#8a847a'],coat:['#4a5060','#363a48','#22242e'],skirt:true,pants:['#3a3e4a','#2a2c36','#1a1c22']});
defLook('nelkid',{hs:'bob',hair:['#8a5a3a','#643e26','#3c2416'],coat:['#c88a5a','#a06a40','#6a4428']});
Object.assign(NPCNAME,{haze:'하제',kedal:'케달',oberlin:'오벌린',donma:'돈마',yor:'요르',eiramourner:'에이라 사람',nelkid:'넬의 딸',ina:'이나',echo:'에코',goram:'고람',lena:'레나',bran:'브란',kkotdam:'꽃담'});
/* ---------- 몹 색 ---------- */
Object.assign(RAMPS,{g_dropd:{base:'norm',ramp:['#3a1a04','#b0601a','#ffc870']},g_seamoth:{base:'moth',ramp:['#0e2a3a','#4a9ac0','#d8f4ff']},
  g_icemoth:{base:'moth',ramp:['#1a2a3a','#9ac0e0','#ffffff']},g_icedrop:{base:'norm',ramp:['#1a3040','#80b8d0','#f0ffff']},
  g_golddrop:{base:'norm',ramp:['#3a2a04','#d0a030','#fff0b0']},g_goldmoth:{base:'moth',ramp:['#2a1a04','#c09030','#fff0c0']},
  g_store3:{base:'boss',ramp:['#2a1a02','#c08020','#fff0a0']},g_goldheart:{base:'boss',ramp:['#1a0e02','#b07818','#fff4c0']},g_icestore:{base:'boss',ramp:['#10202e','#6aa0c8','#f0faff']}});
/* ---------- 배경 ---------- */
defTheme('g_irene',{sky:['#0a1a26','#2a4a5a'],far:['#12303e','#1c4252'],shape:'spires',tiles:{top:'#4a7a80',topLt:'#6aa0a6',body:'#1e3a40',bodyLt:'#28484e',bodyDk:'#10242a'},accent:'#8ae0ff',
  part:{kind:'rise',col:'#a8e8ff',sp:0.1,size:1},lightCol:'rgba(150,220,255,A)',stars:true});
defTheme('g_iresea',{sky:['#1a3446','#7aa0b0'],far:['#24485a','#2e5668'],shape:'waves',tiles:{top:'#5a7a7a',topLt:'#7a9c9c',body:'#2a3e3e',bodyLt:'#344a4a',bodyDk:'#182626'},accent:'#ffc870',
  part:{kind:'drift',col:'#d8f0ff',sp:0.12,size:1},lightCol:'rgba(255,200,120,A)'});
defTheme('g_eira_hall',{sky:['#0c0e1c','#1e2236'],far:['#161a2c','#20253a'],shape:'cave',tiles:{top:'#8a94aa',topLt:'#b8c2d6',body:'#3a4054',bodyLt:'#464e64',bodyDk:'#22263a'},accent:'#ffe0a0',
  part:{kind:'fall',col:'#e8f0ff',sp:0.05,size:1},lightCol:'rgba(255,226,170,A)'});
defTheme('g_eira_ice',{sky:['#5a6a86','#d8e0ec'],far:['#8a9ab4','#aab6c8'],shape:'ice',tiles:{top:'#e8f0f8',topLt:'#ffffff',body:'#9aaabe',bodyLt:'#b0bed0',bodyDk:'#6a7a90'},accent:'#ffd8a0',
  part:{kind:'fall',col:'#ffffff',sp:0.12,size:1},lightCol:'rgba(255,220,170,A)',sun:'#f6f2e6'});
defTheme('g_gold',{sky:['#08080e','#1c1a24'],far:['#14121a','#201c26'],shape:'city',tiles:{top:'#8a7448',topLt:'#b8985a',body:'#2e2618',bodyLt:'#3a301e',bodyDk:'#18140c'},accent:'#ffd060',
  part:{kind:'drift',col:'#ffd890',sp:0.05,size:1},lightCol:'rgba(255,210,120,A)',stars:true});
defTheme('g_cellar',{sky:['#140a02','#2a1804'],far:['#201004','#2e1a06'],shape:'cave',tiles:{top:'#9a7a3a',topLt:'#c8a04a',body:'#3a2a12',bodyLt:'#4a3618',bodyDk:'#1e1408'},accent:'#ffc040',
  part:{kind:'rise',col:'#ffc860',sp:0.16,size:1},lightCol:'rgba(255,190,90,A)'});
defTheme('g_dock',{sky:['#283450','#e0b090'],far:['#4a5670','#5e6a84'],shape:'ice',tiles:{top:'#d8e2ee',topLt:'#f4f8fc',body:'#8a98ae',bodyLt:'#9eacc0',bodyDk:'#5e6a80'},accent:'#ffc080',
  part:{kind:'fall',col:'#ffffff',sp:0.08,size:1},lightCol:'rgba(255,200,140,A)',sun:'#ffd8a0'});
defTheme('g_voidedge',{sky:['#02030a','#0e1020'],far:['#06081a','#0c0e22'],shape:'waves',tiles:{top:'#c8b48a',topLt:'#e8d8b0',body:'#5a4a32',bodyLt:'#6a583c',bodyDk:'#2e2418'},accent:'#ffe8b0',
  part:{kind:'drift',col:'#fff2d0',sp:0.04,size:1},lightCol:'rgba(255,236,190,A)',stars:true});
/* ---------- 몹 (7-9 공식, g2Mob) ---------- */
const g2T2=['g2m_lcoat_02','g2m_hcoat_02','g2m_kp_02','g2m_orb_02','g2m_ledger_02','g2m_tidebow_02','g2m_hammer_02'],g2T3=g2T2.map(id=>id.replace('_02','_03'));
const g2gear=(L,p)=>L.map(id=>[id,p]);
g2Mob('g_dropd',{name:'짙은 고임 방울',lv:13,vk:'g_dropd',s:1,spd:26,mak:50,drops:[['hp2',0.08],['mp1',0.06]].concat(g2gear(g2T2,0.004))});
g2Mob('g_dropd16',{name:'짙은 고임 방울',lv:16,vk:'g_dropd',s:1.05,spd:28,mak:60,drops:[['hp2',0.08],['mp2',0.05]].concat(g2gear(g2T2,0.004))});
g2Mob('g_seamoth',{name:'물안개 나방',lv:14,vk:'g_seamoth',bw:20,bh:14,s:1.1,spd:76,fly:true,drops:[['hp2',0.07],['mp1',0.06]].concat(g2gear(g2T2,0.003))});
g2Mob('g_seamoth17',{name:'물안개 나방',lv:17,vk:'g_seamoth',bw:20,bh:14,s:1.15,spd:80,fly:true,drops:[['hp2',0.07],['mp2',0.05]].concat(g2gear(g2T2,0.003))});
g2Mob('g_store15',{name:'짙은 웅덩이',lv:15,K:1.5,vk:'g_store',s:1.4,spd:20,mak:260,elite:true,drops:[['hp2',0.6],['g2m_ex_ina1',0.08]].concat(g2gear(g2T2,0.03))});
g2Mob('g_icemoth',{name:'서리 나방',lv:15,vk:'g_icemoth',bw:20,bh:14,s:1.1,spd:78,fly:true,drops:[['hp2',0.07]]});
g2Mob('g_icemoth18',{name:'서리 나방',lv:18,vk:'g_icemoth',bw:20,bh:14,s:1.15,spd:82,fly:true,drops:[['hp2',0.07],['mp2',0.05]].concat(g2gear(g2T3,0.003))});
g2Mob('g_dropice17',{name:'얼음 고임 방울',lv:17,vk:'g_icedrop',s:1,spd:24,mak:60,drops:[['hp2',0.08]].concat(g2gear(g2T3,0.004))});
g2Mob('g_drop20',{name:'금테 고임 방울',lv:20,vk:'g_golddrop',s:1.05,spd:28,mak:70,drops:[['hp2',0.08],['mp2',0.06]].concat(g2gear(g2T3,0.004))});
g2Mob('g_drop23',{name:'금테 고임 방울',lv:23,vk:'g_golddrop',s:1.1,spd:30,mak:80,drops:[['hp3',0.05],['mp2',0.06]].concat(g2gear(g2T3,0.004))});
g2Mob('g_goldmoth',{name:'금테 나방',lv:21,vk:'g_goldmoth',bw:20,bh:14,s:1.15,spd:82,fly:true,drops:[['hp2',0.07],['mp2',0.05]].concat(g2gear(g2T3,0.003))});
g2Mob('g_store22',{name:'짙은 창고 고임',lv:22,K:1.5,vk:'g_store3',s:1.45,spd:20,mak:320,elite:true,drops:[['hp3',0.5]].concat(g2gear(g2T3,0.03))});
g2Mob('g_store20',{name:'금테 창고 고임',lv:20,K:1.2,vk:'g_store3',s:1.4,spd:0,mak:240,elite:true,two:true,drops:[['hp2',1]]});
g2Mob('g_icedrop',{name:'얼음 고임 방울',lv:25,vk:'g_icedrop',s:1.05,spd:30,mak:90,drops:[['hp3',0.06],['mp2',0.06]].concat(g2gear(g2T3,0.004))});
g2Mob('g_icedrop28',{name:'얼음 고임 방울',lv:27,vk:'g_icedrop',s:1.1,spd:32,mak:100,drops:[['hp3',0.06],['mp3',0.04]].concat(g2gear(g2T3,0.004))});
g2Mob('g_icemoth26',{name:'서리 나방',lv:26,vk:'g_icemoth',bw:20,bh:14,s:1.2,spd:86,fly:true,drops:[['hp3',0.05]].concat(g2gear(g2T3,0.003))});
g2Mob('g_store26',{name:'얼음 창고 고임',lv:26,K:1.5,vk:'g_icestore',s:1.45,spd:20,mak:360,elite:true,drops:[['hp3',0.6]].concat(g2gear(g2T3,0.03))});
/* 1부 12장 방어: 뼈배 등잔으로만 굴러가는 방울 */
g2Mob('g_lampdrop',{name:'등잔에 꼬이는 방울',lv:24,xp:40,vk:'g_icedrop',s:0.95,spd:40,mak:40,drops:[['hp2',0.05]]});
/* B02 금테 창고의 고임 (7-10: Lv23 · HP 25,740 · 막 450 양면) */
defMob('g_goldheart',{name:'금테 창고의 고임',lv:23,hp:25740,atk:118,xp:2600,coin:[1600,2000],vk:'g_goldheart',s:2.2,spd:0,charge:0,mak:450,two:true,drops:[['hp3',1],['g2m_ex_tesa2',1]]});
{const _mk=mkMob;mkMob=function(kind,c,r,sp){const e=_mk(kind,c,r,sp);const d=MOBS[kind];if(d&&d.two&&e.mak>0){const h=Math.round(e.mak/2);e.two={L:h,R:h,max:h};}return e;};}
/* ---------- 양면 고임 막 (7-8 ③) ---------- */
{const _mh=g2MakHit;g2MakHit=function(e,amt,src){if(!e||!e.two||!(e.mak>0)||e.gone)return _mh(e,amt,src);const T=e.two,cx=e.x+e.w/2;
  const sx=src==='dawn'?P.x+P.w/2:src&&typeof src==='object'&&src.x!=null?src.x+src.w/2:null,sides=sx==null?['L','R']:[sx<cx?'L':'R'];
  for(const s of sides){if(T[s]<=0)continue;T[s]=Math.max(0,T[s]-amt/sides.length);if(T[s]<=0){T['t'+s]=S.time;floats.push({x:cx+(s==='L'?-20:20),y:e.y-20,t:(s==='L'?'왼쪽':'오른쪽')+' 면이 풀렸다 · 2초 안에 반대쪽도',life:1.4,col:'#fff2c8'});}}
  e.makT=S.time;e.hpShow=4;if(S.time-(e.makFt||0)>0.25){e.makFt=S.time;floats.push({x:cx,y:e.y-10,t:'막 −'+Math.round(amt),life:0.7,col:'#ffc860'});}
  if(T.L<=0&&T.R<=0){e.mak=0;T.broken=S.time;burst(cx,e.y+e.h/2,'#ffe0a0',30,110);floats.push({x:cx,y:e.y-28,t:'두 면이 함께 풀렸다',life:1.6,col:'#fff2c8'});if(e.onTwo)e.onTwo(e);}else e.mak=T.L+T.R;};}
function g2TwoReset(e,amt){const h=Math.round(amt/2);e.two={L:h,R:h,max:h};e.mak=amt;e.makMax=amt;}
{const _um=updateMob;updateMob=function(e,dt){_um(e,dt);if(!e.two||e.gone||!(e.mak>0))return;const T=e.two;
  for(const s of ['L','R'])if(T[s]<=0&&S.time-T['t'+s]>2){T[s]=T.max;floats.push({x:e.x+e.w/2,y:e.y-20,t:(s==='L'?'왼쪽':'오른쪽')+' 면이 다시 찼다 — 반대쪽에 한 사람을 세워 두라 ('+KT.cmdHold+' 대기)',life:1.8,col:'#e0a050'});}
  e.mak=T.L+T.R;};}
/* ---------- 추위 장판 (1부 8장) ---------- */
function g2Warm(){if(S.g2.warmT>S.time)return true;const md=MAPS[M.id];for(const [c,k] of md.props||[])if(k==='fire'&&Math.abs(c*TS+8-(P.x+P.w/2))<70)return true;return false;}
{const _pt=g2PartyTick;g2PartyTick=function(dt){_pt(dt);const md=MAPS[M.id];if(!md||!md.cold||S.state!=='play')return;S.g2.coldOn=!g2Warm();if(!S.g2.coldOn)return;
  const ch=C.seon;ch.hp=Math.max(1,ch.hp-ch.st.hpMax*0.012*dt);for(const m of mates)if(!m.down&&!m.d.guest)m.hp=Math.max(1,m.hp-m.hpMax*0.01*dt);
  if(!S.g2.coldHint){S.g2.coldHint=1;hint('g2cold','추위 — 미루에게 빛 2단 → 「몸빛 덮개」('+KT.cmdOrder+')가 6초 동안 막는다 · 화롯불 곁도 따뜻하다');}};}
/* ---------- 렌즈 박자 미리보기 (꽃담 시점 · 하제 동행) ---------- */
const G2_BEAT=0.8;function g2BeatOn(){return g2On()&&(S.g2.pov==='kkotdam'||mates.some(m=>m.id==='haze'));}
function g2BeatPh(){return (S.time%G2_BEAT)/G2_BEAT;}
{const _hm=hitMob;hitMob=function(e,mult,kb,tag){if(g2BeatOn()&&S.g2.pov==='kkotdam'&&!(e&&e.mak>0)){const p=g2BeatPh();if(p<0.16||p>0.9){mult*=2.5;if(S.time-(S.g2.beatFt||0)>0.3){S.g2.beatFt=S.time;floats.push({x:e.x+e.w/2,y:e.y-16,t:'박자!',life:0.7,col:'#ffe08a'});}}}return _hm(e,mult,kb,tag);};}
{const _rh=renderHUD;renderHUD=function(){_rh();if(!g2On()||S.state!=='play'||S.win)return;
  if(g2BeatOn()){const p=g2BeatPh(),r=10+(1-p)*8;u.strokeStyle='rgba(255,216,120,'+(0.35+0.6*(1-p))+')';u.lineWidth=2;u.beginPath();u.arc(UW/2,128,r,0,Math.PI*2);u.stroke();u.fillStyle='#ffd878';u.beginPath();u.arc(UW/2,128,4,0,Math.PI*2);u.fill();
    txt('렌즈 박자',UW/2,156,11,'#ffe2a6','center','700');}
  const md=MAPS[M.id];if(md&&md.cold){rr(UW-150,104,140,22,5,'rgba(12,18,30,0.8)',S.g2.coldOn?'#9ac8ff':'#ffd27a');txt(S.g2.coldOn?'추위 · HP가 언다':'따뜻함',UW-80,119,11,S.g2.coldOn?'#cfe6ff':'#ffe2a6','center','800');}};}
/* ---------- 장 안내 화살 (ch.guide → {c, r?, label}) ---------- */
function g2Guide(){const ch=chOf(M.id);if(!ch||!ch.g2||!ch.guide||chDone(ch.id))return null;try{return ch.guide(chs(ch.id));}catch(e){return null;}}
{const _dw=drawWorldThings;drawWorldThings=function(cam){_dw(cam);if(!g2On()||S.state!=='play')return;const G=g2Guide();if(!G||G.c==null)return;
  const X=Math.round(G.c*TS+8-cam.x),Y=Math.round((G.r!=null?(G.r+1)*TS:P.y+P.h)-cam.y-46+Math.sin(S.time*4)*3);g.fillStyle='rgba(255,226,140,0.95)';
  g.beginPath();g.moveTo(X-5,Y);g.lineTo(X+5,Y);g.lineTo(X,Y+6);g.closePath();g.fill();if(G.label){g.font='bold 8px '+F;g.textAlign='center';g.fillStyle='#fff2c8';g.fillText(G.label,X,Y-4);g.textAlign='left';}};}
/* ---------- 사냥터 G03 · G04 · G05 (8-8) ---------- */
buildMap({id:'g2f_irene',name:'G03 · 이렌 앞바다 웅덩이',cols:124,rows:26,theme:'g_iresea',bright:0.42,ground:23,
  plats:[[8,22,19],[30,46,19],[56,72,19],[82,98,19],[104,118,19],[18,34,15],[46,62,15],[74,90,15],[98,112,15],[28,42,11],[60,76,11],[90,104,11]],
  climbs:[[12,19,22],[40,15,18],[66,11,14],[94,15,18],[110,19,22]],props:[[6,'rock'],[48,'ship'],[78,'rock'],[120,'lamp']],
  spawns:[[18,22,'g_dropd'],[34,22,'g_seamoth'],[50,22,'g_dropd'],[66,22,'g_seamoth'],[84,22,'g_dropd16'],[100,22,'g_seamoth17'],[14,18,'g_seamoth'],[38,18,'g_dropd'],[62,18,'g_dropd16'],[90,18,'g_seamoth17'],
    [24,14,'g_dropd'],[52,14,'g_seamoth'],[80,14,'g_dropd16'],[106,14,'g_seamoth17'],[34,10,'g_dropd16'],[68,10,'g_seamoth17'],[116,22,'g_store15']],
  portals:[{c:2,r:22,to:'g1c6irene',label:'잠긴 돔으로'}],start:{c:4,r:22}});
buildMap({id:'g2f_gold',name:'G04 · 금테 창고 골목',cols:124,rows:26,theme:'g_gold',bright:0.3,ground:23,
  plats:[[8,22,19],[30,46,19],[56,72,19],[82,98,19],[104,118,19],[18,34,15],[46,62,15],[74,90,15],[98,112,15],[28,42,11],[60,76,11],[90,104,11]],
  climbs:[[12,19,22],[40,15,18],[66,11,14],[94,15,18],[110,19,22]],props:[[6,'lamp'],[26,'house'],[58,'door'],[88,'house'],[120,'lamp']],
  spawns:[[18,22,'g_drop20'],[34,22,'g_goldmoth'],[50,22,'g_drop20'],[66,22,'g_goldmoth'],[84,22,'g_drop23'],[100,22,'g_goldmoth'],[14,18,'g_drop20'],[38,18,'g_goldmoth'],[62,18,'g_drop23'],[90,18,'g_goldmoth'],
    [24,14,'g_drop23'],[52,14,'g_goldmoth'],[80,14,'g_drop23'],[106,14,'g_goldmoth'],[34,10,'g_drop23'],[68,10,'g_goldmoth'],[116,22,'g_store22']],
  portals:[{c:2,r:22,to:'g1c10gold',label:'금테 거리로'}],start:{c:4,r:22}});
buildMap({id:'g2f_dock',name:'G05 · 에이라 진수대 얼음 만',cols:124,rows:26,theme:'g_dock',bright:0.48,ground:23,
  plats:[[8,22,19],[30,46,19],[56,72,19],[82,98,19],[104,118,19],[18,34,15],[46,62,15],[74,90,15],[98,112,15],[28,42,11],[60,76,11],[90,104,11]],
  climbs:[[12,19,22],[40,15,18],[66,11,14],[94,15,18],[110,19,22]],props:[[6,'fire'],[36,'bone'],[64,'ship'],[96,'bone'],[120,'fire']],
  spawns:[[18,22,'g_icedrop'],[34,22,'g_icemoth26'],[50,22,'g_icedrop'],[66,22,'g_icemoth26'],[84,22,'g_icedrop28'],[100,22,'g_icemoth26'],[14,18,'g_icedrop'],[38,18,'g_icemoth26'],[62,18,'g_icedrop28'],[90,18,'g_icemoth26'],
    [24,14,'g_icedrop28'],[52,14,'g_icemoth26'],[80,14,'g_icedrop28'],[106,14,'g_icemoth26'],[34,10,'g_icedrop28'],[68,10,'g_icemoth26'],[116,22,'g_store26']],
  portals:[{c:2,r:22,to:'g1c12dock',label:'진수대로'}],start:{c:4,r:22}});
/* 길게 건네기는 양면 고임을 먼저 노린다 (곁에 붙은 방울보다) */
{const _mn=g2MakNear;g2MakNear=function(){const t=live().find(e=>e.two&&e.mak>0&&Math.abs(e.x+e.w/2-P.x-P.w/2)<110+e.w/2&&Math.abs(e.y+e.h/2-P.y-P.h/2)<120);return t||_mn();};}
