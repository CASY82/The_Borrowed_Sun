/* ===== 2탄 M5 · 3부 「메아리」 세계 (기획서 v1.5 5-3 · 7-9 · 8-8) =====
   새벽 19세 외형 · 사람(두라 · 헤른 · 기억그늘) · 몹 Lv50~60 · 사냥터 G09(루센 하늘 입구) · G10(메아리 — 공허 입구) ·
   3부 HUD(「섬들이 닿는 날」 · 회색 손가락) · 떨어지는 아기해 받기 · 그림자 없는 이나 · 2탄 엔딩 크레딧. */
Object.assign(G2_TGT,{g3c1:51,g3c2:52,g3c3:53,g3c4:54,g3c5:55,g3c6:55,g3c7:56,g3c8:57,g3c9:58,g3c10:59,g3c11:60,g3c12:60});
/* ---------- 사람 ---------- */
defLook('dawn19',{hs:'seon',skin:['#fff2de','#f2d0ac','#c89c7a'],hair:['#fff6d6','#f2d08a','#b88c48'],eye:'#d0802a',
  coat:['#c8b08a','#a08a64','#6a5a40'],scarf:['#ffcfa0','#f2a066','#b0663a'],pants:['#5a5c70','#424456','#2c2e3e'],boot:['#9a7454','#6a4c34','#3e2a1c']});
{const _fr=frames;frames=function(id){if(id==='dawn'&&S&&S.g2&&S.g2.age19&&typeof isSun2!=='undefined'&&isSun2)return _fr('dawn19');return _fr(id);};}
defLook('dura',{hs:'braids',skin:['#c89a78','#a07858','#6a4a34'],hair:['#3a2a20','#261a12','#140e08'],coat:['#8a6a4a','#6a4e34','#3e2c1c'],scarf:['#e0a060','#b07838','#6a4418']});
defLook('hern',{hs:'bart',skin:['#b88c6a','#94684a','#5e4030'],hair:['#e8e4dc','#c0bab0','#8a847a'],coat:['#5a4a3a','#40342a','#261e16'],noBlush:true});
RAMPS['npc:mshade']={base:'mia',ramp:['#2a2e3a','#6a7080','#b8c0d0']};
RAMPS['npc:noxscribe']={base:'mia',ramp:['#1a0e10','#6a3a3a','#e8b0a0']};
Object.assign(NPCNAME,{dura:'두라',hern:'헤른',mshade:'기억그늘',noxscribe:'녹스 서기',yor:'요르크'});
/* ---------- 몹 (7-9 · Lv50~60) ---------- */
Object.assign(RAMPS,{g_ashsun:{base:'norm',ramp:['#1a1410','#7a6a5a','#e8dcc8']},g_cradlemoth:{base:'moth',ramp:['#1a1a24','#8a8aa8','#f0f0ff']},
  g_saltfire:{base:'norm',ramp:['#3a0e04','#c84a1a','#ffd0a0']},g_saltbat:{base:'bat',ramp:['#1a0c04','#8a4a24','#f0b080']},
  g_grayhand:{base:'wisp',ramp:['#101014','#5a5a64','#c8c8d0']},g_graybub:{base:'norm',ramp:['#0a0a10','#6a6a7a','#e8e8f4']},
  g_gear:{base:'norm',ramp:['#2a1a08','#a07838','#ffe0a0']},g_semtl:{base:'boss',ramp:['#1a1008','#8a6a30','#fff0c0']}});
const g2T6=['g2m_lcoat_06','g2m_hcoat_06','g2m_kp_06','g2m_orb_06','g2m_ledger_06','g2m_tidebow_06','g2m_hammer_06','g2m_lensblade_06'];
g2Mob('g_ashsun',{name:'꺼진 아기해 고임',lv:50,K:2,vk:'g_ashsun',s:1.05,spd:30,mak:180,drops:[['hp4',0.05],['mp3',0.05]].concat(g2gear(g2T6,0.004))});
g2Mob('g_ashsun52',{name:'꺼진 아기해 고임',lv:52,K:2,vk:'g_ashsun',s:1.1,spd:32,mak:200,drops:[['hp4',0.05],['mp4',0.03]].concat(g2gear(g2T6,0.004))});
g2Mob('g_cradlemoth',{name:'요람 끈 나방',lv:51,K:2,vk:'g_cradlemoth',bw:20,bh:14,s:1.25,spd:76,fly:true,mak:90,drops:[['hp4',0.05]].concat(g2gear(g2T6,0.003))});
g2Mob('g_saltfire',{name:'아래불 고임',lv:52,K:2,vk:'g_saltfire',s:1.1,spd:30,mak:200,drops:[['hp4',0.05],['mp4',0.03]].concat(g2gear(g2T6,0.004))});
g2Mob('g_saltbat',{name:'갱도 박쥐',lv:53,K:2,vk:'g_saltbat',bw:18,bh:12,s:1.2,spd:84,fly:true,mak:90,drops:[['hp4',0.05]].concat(g2gear(g2T6,0.003))});
g2Mob('g_grayhand',{name:'회색 손',lv:55,K:2,vk:'g_grayhand',bw:16,bh:24,s:1.15,spd:44,bind:1,drops:[['hp4',0.06],['mp4',0.04]].concat(g2gear(g2T6,0.004))});
g2Mob('g_graybub',{name:'먹힌 소리 거품',lv:56,K:2,vk:'g_graybub',s:1.0,spd:26,mak:240,split:1,drops:[['hp4',0.06],['mp4',0.04]].concat(g2gear(g2T6,0.004))});
g2Mob('g_graybub58',{name:'먹힌 소리 거품',lv:58,K:2,vk:'g_graybub',s:1.05,spd:28,mak:260,split:1,drops:[['hp4',0.06],['mp4',0.05]].concat(g2gear(g2T6,0.005))});
g2Mob('g_gear',{name:'셈틀 톱니',lv:57,vk:'g_gear',s:0.85,spd:40,mak:60,xp:60,drops:[]});
g2Mob('g_store50',{name:'요람 밑 창고 고임',lv:52,K:2.2,vk:'g_store3',s:1.5,spd:20,mak:520,elite:true,drops:[['hp4',0.6]].concat(g2gear(g2T6,0.03))});
/* B07 거꾸로 세는 셈틀 (7-10: Lv58 · K2.0 · ×?? → HP 583,740) — 「긴 숨」 박자에만 약점 */
defMob('g_semtl',{name:'거꾸로 세는 셈틀',lv:58,hp:583740,atk:210,xp:52000,coin:[14000,18000],vk:'g_semtl',bw:34,bh:30,s:3,spd:0,charge:0,fly:true,summon:'g_gear',mak:0,drops:[['hp4',1],['mp4',1]]});
/* ---------- 배경 ---------- */
defTheme('g_grayshore',{sky:['#2a2c34','#6a6c78'],far:['#3a3c46','#4a4c58'],shape:'waves',tiles:{top:'#a8a49a',topLt:'#c8c4b8',body:'#4a4640',bodyLt:'#56524a',bodyDk:'#2a2824'},accent:'#e8e4dc',
  part:{kind:'drift',col:'#c8c8d0',sp:0.04,size:2},lightCol:'rgba(232,228,220,A)'});
defTheme('g_voidfloor',{sky:['#06060a','#14141c'],far:['#0a0a10','#101018'],shape:'none',tiles:{top:'#5a5650',topLt:'#7a766e',body:'#22201c',bodyLt:'#2a2824',bodyDk:'#121110'},accent:'#ffe8c0',
  part:{kind:'rise',col:'#fff0d0',sp:0.03,size:1},lightCol:'rgba(255,232,192,A)'});
defTheme('g_saltplain',{sky:['#0a0610','#3a1a20'],far:['#2a1418','#3a1c20'],shape:'hills',tiles:{top:'#e8e0d0',topLt:'#fff8ec',body:'#8a8070',bodyLt:'#9a9080',bodyDk:'#5a5448'},accent:'#ffb0a0',
  part:{kind:'rise',col:'#f0e8e0',sp:0.05,size:1},lightCol:'rgba(255,200,180,A)',stars:true});
/* ---------- 3부 HUD: 섬들이 닿는 날 · 회색 손가락 ---------- */
{const _rh=renderHUD;renderHUD=function(){_rh();if(!g2On()||S.state==='title'||S.state==='credits'||S.win)return;const ch=chOf(M.id);if(!ch||!ch.g2||!/^g3c/.test(ch.id))return;const G=S.g2;
  if(G.meet==null&&!G.grayF)return;rr(UW-176,130,166,G.grayF?40:24,6,'rgba(14,14,20,0.8)','#8a8a9a');
  txt(G.meet==null?'섬들이 닿는 날 — 아직 세지 않음':G.meet===0?'섬들이 닿는 날 — (빈 칸)':'섬들이 닿는 날 — '+G.meet,UW-93,146,11,'#e8e4dc','center','800');
  if(G.grayF)txt('회색 · 손가락 '+G.grayF,UW-93,162,11,'#c8c8d0','center','700');};}
{const _in=g2InitState;g2InitState=function(o){_in(o);o=o||{};S.g2.meet=o.meet!=null?o.meet:null;S.g2.grayF=o.grayF||0;S.g2.age19=!!o.age19;S.g2.inaSolo=!!o.inaSolo;S.g2.ret=o.ret||{};S.g2.clear=!!o.clear;};}
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();Object.assign(o,{meet:S.g2.meet,grayF:S.g2.grayF,age19:S.g2.age19,inaSolo:S.g2.inaSolo,ret:S.g2.ret,clear:S.g2.clear});return o;};}
/* 돌려보내기 도감 (3부 2장 · 9장): 이름 → 받는 곳 */
function g2Return(name,to){S.g2.ret=S.g2.ret||{};if(S.g2.ret[name])return;S.g2.ret[name]=to||1;const n=Object.keys(S.g2.ret).length;g2Banner('돌려보냄 · '+name+(to?' → '+to:'')+' ('+n+')');}
/* ---------- 흑백 회상 겹 (3부 6장): 장 정의에 recall:true인 맵은 배경을 바랜 빛으로 ---------- */
function g2RecallOn(){const md=MAPS[M.id];return !!(md&&md.recall);}
{const _bm=buildMap;buildMap=function(d){const m=_bm(d);if(d.recall)m.recall=1;return m;};}
{const _dw=drawWorldThings;drawWorldThings=function(cam){if(g2On()&&g2RecallOn()){g.save();g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,UW,UH);g.restore();
  g.fillStyle='rgba(60,46,30,0.18)';g.fillRect(0,0,UW,UH);}_dw(cam);};}
/* ---------- 떨어지는 아기해 받기 (3부 1장): ch.falls = {map, every, need} — 새벽이나 동료가 떨어지는 자리 가까이 있으면 받는다 ---------- */
let G2_FALL=[];
function g2FallTick(dt,cfg){const f=chs(cfg.ch).flags;f.fallT=(f.fallT||0)+dt;if(f.fallT>=cfg.every&&G2_FALL.length<4){f.fallT=0;const md=MAPS[M.id];G2_FALL.push({x:(6+Math.random()*(md.cols-12))*TS,y:-20,vy:30+Math.random()*20});}
  const gy=(MAPS[M.id].ground||18)*TS;for(const o of G2_FALL){o.y+=o.vy*dt;o.vy=Math.min(90,o.vy+8*dt);if(o.y>=gy-12){o.gone=true;
    const who=[{x:P.x+P.w/2,n:'새벽'}].concat(mates.filter(m=>!m.down).map(m=>({x:m.x+m.w/2,n:m.d.name}))).find(w=>Math.abs(w.x-o.x)<26);
    if(who){f.caught=(f.caught||0)+1;burst(o.x,gy-14,'#ffd890',14,70);floats.push({x:o.x,y:gy-34,t:who.n+' · 받았다 ('+f.caught+')',life:1.2,col:'#ffe2a6'});}
    else{f.missed=(f.missed||0)+1;burst(o.x,gy-10,'#e8a060',6,40);floats.push({x:o.x,y:gy-30,t:'(엷은 호박빛 한 번)',life:1,col:'#c8a070'});}}}
  G2_FALL=G2_FALL.filter(o=>!o.gone);}
function g2FallDraw(cam){for(const o of G2_FALL){const X=Math.round(o.x-cam.x),Y=Math.round(o.y-cam.y);g.fillStyle='#7a7470';g.beginPath();g.arc(X,Y,7,0,7);g.fill();g.fillStyle='#a8a098';g.fillRect(X-3,Y-4,3,2);
  g.strokeStyle='rgba(255,200,120,0.5)';g.beginPath();g.moveTo(X-4,Y+1);g.lineTo(X+4,Y-1);g.stroke();const gy=(MAPS[M.id].ground||18)*TS-cam.y;g.fillStyle='rgba(255,200,120,0.25)';g.fillRect(X-8,gy-2,16,2);}}
function g2FallNext(){return G2_FALL.slice().sort((a,b)=>b.y-a.y)[0]||null;}
{const _lm=loadMap;loadMap=function(id,from){G2_FALL=[];return _lm(id,from);};}
/* ---------- 그림자 없는 이나 (3부 11장 이후): 「또 와」 — 쓰러진 동료가 있으면 50%로 일으키고, 없으면 셋에게 물살 ---------- */
{const _ms=mateSkill;mateSkill=function(m,forced){if(!(m&&m.id==='ina'&&S.g2&&S.g2.inaSolo))return _ms(m,forced);if(m.down||m.stage<2||m.skillCd>0)return false;
  const dn=mates.find(o=>o.down&&Math.abs(o.x-m.x)<300);if(dn){mateRise(dn,0.5);g2SkSpend(m);g2Banner('이나 · 또 와 — '+dn.d.name+'이(가) 돌아왔다');g2fx.push({k:'lensR',m:dn,t:1,T:1});return true;}
  if(!forced&&live().filter(e=>Math.abs(e.x-m.x)<m.d.range+60).length<2)return false;const ok=g2Volley(m,3,1.6);if(ok){g2SkSpend(m);g2Banner('이나 · 또 와 — 물살 셋');}return ok;};}
{const _pt=g2PartyTick;g2PartyTick=function(dt){_pt(dt);if(S.g2&&S.g2.inaSolo&&MATES.ina.name!=='이나'){MATES.ina.name='이나';MATES.ina.skill.name='또 와';G2_SKDESC.ina='쓰러진 동료가 있으면 HP 50%로 일으킨다 · 없으면 셋에게 물살 ×1.6 (그림자 없는 이나)';}};}
/* ---------- 신화 「건넨 손」 (2탄 클리어 보상) ---------- */
{const w=refGear('weapon',60);ITEMS.g2_myth_hand={name:'건넨 손',type:'equip',slot:'weapon',who:'seon',icon:'pouch',color:MY_COL,stats:Object.assign(scaleStats(w.stats,1.6),{sklv:2,amp:15,critx:7}),
  price:0,reqLv:60,myth:'given',mythic:true,exclusive:true,desc:'【신화 능력】 건넨 동료는 6초 동안 주는 피해 +20% · 2탄 클리어 보상 — 한 바퀴 감고 끝을 한 마디 벌려 둔 매듭. 받는 쪽이 쥔다'};}
{const _gs=g2GiveShort;g2GiveShort=function(o){const m=(o&&o.target)||selMate();const r=_gs(o);if(r&&m&&mythOf(C.seon)==='given')m.mythT=S.time+6;return r;};}
{const _md=mateDmg;mateDmg=function(m,mult,e){const v=_md(m,mult,e);return m&&m.mythT>S.time?v*1.2:v;};}
/* ---------- 사냥터 G09 · G10 ---------- */
buildMap({id:'g2f_sky',name:'G09 · 루센 하늘 입구 (요람 밑)',cols:124,rows:26,theme:'lusen_dusk',bright:0.34,ground:23,
  plats:[[8,22,19],[30,46,19],[56,72,19],[82,98,19],[104,118,19],[18,34,15],[46,62,15],[74,90,15],[98,112,15],[28,42,11],[60,76,11],[90,104,11]],
  climbs:[[12,19,22],[40,15,18],[66,11,14],[94,15,18],[110,19,22]],props:[[6,'lamp'],[30,'rock'],[58,'bone'],[88,'rock'],[120,'lamp']],
  spawns:[[18,22,'g_ashsun'],[34,22,'g_ashsun'],[50,22,'g_ashsun52'],[66,22,'g_cradlemoth'],[84,22,'g_ashsun52'],[100,22,'g_cradlemoth'],[14,18,'g_cradlemoth'],[38,18,'g_ashsun52'],[62,18,'g_ashsun'],[90,18,'g_cradlemoth'],
    [24,14,'g_cradlemoth'],[52,14,'g_ashsun52'],[80,14,'g_cradlemoth'],[106,14,'g_ashsun52'],[34,10,'g_cradlemoth'],[68,10,'g_ashsun52'],[116,22,'g_store50']],
  portals:[{c:2,r:22,to:'g3c1lusen',label:'루센으로'}],start:{c:4,r:22}});
buildMap({id:'g2f_echo',name:'G10 · 메아리 (공허 입구)',cols:124,rows:26,theme:'g_grayshore',bright:0.3,ground:23,
  plats:[[8,22,19],[30,46,19],[56,72,19],[82,98,19],[104,118,19],[18,34,15],[46,62,15],[74,90,15],[98,112,15],[28,42,11],[60,76,11],[90,104,11]],
  climbs:[[12,19,22],[40,15,18],[66,11,14],[94,15,18],[110,19,22]],props:[[6,'bone'],[30,'ruin'],[58,'bone'],[88,'ruin'],[120,'bone']],
  spawns:[[18,22,'g_graybub'],[34,22,'g_grayhand'],[50,22,'g_graybub58'],[66,22,'g_grayhand'],[84,22,'g_graybub58'],[100,22,'g_grayhand'],[14,18,'g_graybub'],[38,18,'g_graybub58'],[62,18,'g_grayhand'],[90,18,'g_graybub58'],
    [24,14,'g_grayhand'],[52,14,'g_graybub58'],[80,14,'g_grayhand'],[106,14,'g_graybub58'],[34,10,'g_grayhand'],[68,10,'g_graybub58']],
  portals:[{c:2,r:22,to:'g3c8bell',label:'이렌 종탑으로'}],start:{c:4,r:22}});
/* ---------- 2탄 엔딩 크레딧 ---------- */
const G2_CREDITS=[['t','건넨 해'],['g'],['s','「빌린 해」 그 뒤, 열다섯 해'],['g'],
  ['h','1부 「늦은 해」'],['l','해가 늦은 해, 손바닥의 숯 원'],['g'],['h','2부 「바깥」'],['l','원 밖의 점, 란이 처음에게 건넨다'],['g'],['h','3부 「메아리」'],['l','받는 사람은 이름보다 먼저 오는 걸 부른다'],['g'],
  ['h','함께 간 사람들'],['l','새벽'],['l','미루'],['l','테사'],['l','이나 · 에코'],['l','고람'],['l','꽃담'],['g'],
  ['h','기다린 사람들'],['l','넬과 세 딸 · 레나 · 세라핀 · 하제 · 두라'],['g'],['h','다 건네고 간 사람'],['l','브란'],['g'],['h','처음'],['l','온'],['g'],['g'],['t','지금 해가 오고 있어.'],['g'],['s','Enter · 계속 탐험 (Lv 250까지)']];
{const _fc=finishChapter;finishChapter=function(ch){_fc(ch);if(ch&&ch.id==='g3c12'&&S.chEnd){S.chEnd.next=()=>{CREDITS.length=0;for(const c of G2_CREDITS)CREDITS.push(c);startCredits();};S.chEnd.btn='엔딩 크레딧 (Enter)';}};}
