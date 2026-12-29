/* ===== 2탄 중간보스 · 사냥터 주인 공통 패턴 =====
   큰 보스(B01~B08)가 없는 장 가운데, 원고에서 싸움·위기가 있는 장면에 중간보스를 한 명씩 세운다(12곳).
   패턴(MOBS[id].midp): slam 초 — 0.9초 예고 뒤 내려찍기 · summon [몹,초,최대] · shield — HP 60%·30%에 막이 다시 부풂
                        pull 초 — 1.4초 동안 새벽을 끌어당김 · dash 초 — 새벽 쪽으로 돌진 */
function g2MidTick(e,dt){const p=e.d.midp;e.g2boss=true;e.hpShow=99;
  if(p.slam){e.slCd=(e.slCd==null?3:e.slCd)-dt;if(e.slT>0){e.slT-=dt;e.vx=0;if(e.slT<=0){const cx=e.x+e.w/2,cy=e.y+e.h,R=Math.max(70,e.w*1.6);S.shake=5;burst(cx,cy-4,'#ffb04a',26,140);
        if(Math.abs(P.x+P.w/2-cx)<R&&Math.abs(P.y+P.h-cy)<44)hurtPlayer(e.d.atk*1.2,cx);for(const m of mates)if(!m.down&&Math.abs(m.x+m.w/2-cx)<R&&Math.abs(m.y+m.h-cy)<44)hurtMate(m,e.d.atk*1.1,cx);}}
    else if(e.slCd<=0&&!(e.puT>0)&&!(e.daT>0)){e.slCd=p.slam;e.slT=0.9;}}
  if(p.summon){const [mob,cd,cap]=p.summon;e.suCd=(e.suCd==null?cd*0.5:e.suCd)-dt;if(e.suCd<=0){e.suCd=cd;const live=enemies.filter(o=>o.temp&&!o.gone&&o.from===e).length;
      for(let i=0;i<Math.min(2,Math.min(cap,2)-live);i++){const c=Math.max(2,Math.min(M.cols-3,Math.round((e.x+e.w/2)/TS)+(i?5:-5))),r=Math.floor((e.y+e.h)/TS)-1;const o=mkMob(mob,c,r,null);o.temp=true;o.from=e;o.hp=o.hpMax=Math.round(o.hpMax*0.3);if(o.mak)o.mak=o.makMax=Math.min(o.mak,20);o.noReward=false;o.hpShow=3;enemies.push(o);}
      if(cap-live>0)burst(e.x+e.w/2,e.y+e.h/2,'#ffd890',12,80);}}
  if(p.shield)for(const [k,f] of [['sh5',0.5]])if(!e[k]&&e.hp<e.hpMax*f){e[k]=1;e.makMax=e.makMax||Math.round(e.fboss?Math.min(e.hpMax*0.06,400+(e.d.lv||1)*4):e.hpMax*0.06);/* 2026-12-11: 사냥터 주인은 체력 비례만 쓰면 G16~G24 막이 수만이 되어 10분 넘게 걸림 → 상한 (이야기 중간보스는 그대로) */e.mak=e.makMax;g2Banner(e.d.name+' — 막이 다시 부푼다 (빛 1단 이상으로 깎는다)');}
  if(p.pull){e.puCd=(e.puCd==null?p.pull:e.puCd)-dt;if(e.puT>0){e.puT-=dt;const dx=(e.x+e.w/2)-(P.x+P.w/2);if(Math.abs(dx)>24)moveX(P,Math.sign(dx)*95*dt);}
    else if(e.puCd<=0&&!(e.slT>0)){e.puCd=p.pull;e.puT=1.4;g2Banner(e.d.name+'이(가) 당긴다 — 반대로 버텨라');}}
  if(p.dash){e.daCd=(e.daCd==null?p.dash:e.daCd)-dt;if(e.daT>0){e.daT-=dt;moveX(e,e.daV*dt);}else if(e.daCd<=0&&!(e.slT>0)){e.daCd=p.dash;e.daT=0.55;e.daV=Math.sign(P.x-e.x||1)*280;e.face=Math.sign(e.daV);}}}
/* 움직임은 단순하게(1탄 보스 돌진·탄막 대신 위 패턴만): 새벽 쪽으로 천천히, 나는 것은 머리 위에서 맴돈다 */
{const _um=updateMob;updateMob=function(e,dt){if(!(g2On()&&e.d&&e.d.midp&&!e.gone))return _um(e,dt);g2MidTick(e,dt);e.flash=(e.flash||0)-dt;e.hpShow=99;
  const dx=(P.x+P.w/2)-(e.x+e.w/2),D=e.d;
  if(D.fly){const ty=P.y-26-e.h/2,dy=ty-(e.y+e.h/2);if(!(e.daT>0)){e.face=Math.sign(dx)||1;moveX(e,(Math.abs(dx)>24?e.face*(D.spd||60)*0.6:0)*dt);}moveY(e,Math.max(-60,Math.min(60,dy*2))*dt);}
  else{if(!(e.slT>0)&&!(e.daT>0)){e.face=Math.sign(dx)||1;e.vx=Math.abs(dx)>30?e.face*Math.max(18,(D.spd||30)*0.7):0;moveX(e,e.vx*dt);}else e.vx=0;e.vy=Math.min((e.vy||0)+1000*dt,520);moveY(e,e.vy*dt);}
  if(overlap(P,e))hurtPlayer(D.atk*(e.daT>0?1.3:1),e.x+e.w/2);elStatusTick(e,dt,e.x);};}
/* 예고 그리기 · 사냥터 주인 HP 막대 */
{const _dd=drawDrops;drawDrops=function(cam){_dd(cam);if(!g2On())return;for(const e of enemies){if(e.gone||!e.d||!e.d.midp)continue;
    if(e.slT>0){const cx=e.x+e.w/2-cam.x,cy=e.y+e.h-cam.y,R=Math.max(70,e.w*1.6),a=0.18+0.25*(1-e.slT/0.9);g.save();g.globalAlpha=a;g.fillStyle='#ff5a3a';g.beginPath();g.ellipse(Math.round(cx),Math.round(cy),R,10,0,0,Math.PI*2);g.fill();g.restore();}
    if(e.puT>0){g.save();g.globalAlpha=0.5;g.strokeStyle='#c8d0e0';g.setLineDash([3,3]);g.beginPath();g.moveTo(Math.round(e.x+e.w/2-cam.x),Math.round(e.y+e.h/2-cam.y));g.lineTo(Math.round(P.x+P.w/2-cam.x),Math.round(P.y+P.h/2-cam.y));g.stroke();g.restore();}}};}
{const _rh=renderHUD;renderHUD=function(){_rh();if(!g2On()||S.bossActive||S.state!=='play'||S.win)return;const e=enemies.find(o=>o.fboss&&!o.gone);if(!e)return;const x=196,y=8,w=520;
  rr(x-4,y-2,w+8,30,6,'rgba(24,14,6,0.85)','#e8b060');txt('사냥터 주인 · Lv.'+e.d.lv+' '+e.d.name,x+4,y+12,12,'#fff0d0','left','700');bar(x+170,y+3,w-176,14,e.hp,e.hpMax,'#ffb04a','#a05a10');};}
/* ---------- 중간보스 (원고 장면 기준) ---------- */
function g2Mid(id,src,lv,name,pat,ramp){g2MobLike(id,src,lv,name,{K:lv<=16?3.5:4,atk:Math.round((5+4.75*lv)*0.65),s:(MOBS[src].s||1)*1.7,elite:false,split:0,xp:Math.round((10+0.85*lv*lv)*10),coin:[lv*60,lv*90],ramp:ramp||null,drops:[[lv<20?'hp2':lv<45?'hp3':'hp4',1]]});MOBS[id].midp=pat;const d=MOBS[id];if(d.mak)d.mak=lv<10?0:Math.min(d.mak,Math.round(d.hp*0.08));}
g2Mid('g_mb03','g_store',7,'창고 문틈 고임',{summon:['g_drop',12,2]},['#3a1a04','#c87a2a','#ffe0a0']);
g2Mid('g_mb06','g_store15',14,'이렌 앞바다 웅덩이 주인',{slam:6,summon:['g_dropd',8,3]});
g2Mid('g_mb07','g_icemoth18',16,'서리 나방 어미',{dash:5},['#2a3a50','#b8d8f0','#ffffff']);
g2Mid('g_mb12','g_store26',26,'진수대를 덮친 얼음 고임',{slam:5,summon:['g_icedrop',7,3]});
g2Mid('g_mb21','g_deckdrop',28,'주인 없는 거품 덩이',{summon:['g_deckdrop',8,2]});
g2Mid('g_mb22','g_portstore',30,'홈통 끝 호박 덩이',{slam:6,summon:['g_portdrop',7,3]},['#3a1a02','#f09a30','#fff0b0']);
g2Mid('g_mb27','g_sealstore',39,'기록관 바닥 고임',{shield:1,slam:5});
g2Mid('g_mb28','g_bound45',42,'끈이 풀린 큰 그림자',{pull:6,summon:['g_bound',8,3]});
g2Mid('g_mb33','g_saltfire',53,'아래 바다에서 솟은 소금 고임',{slam:4,shield:1});
g2Mid('g_mb34','g_graybub58',54,'산호 바닥 회색 거품',{summon:['g_graybub',7,3],pull:7});
g2Mid('g_mb37','g_grayhand',56,'물가로 기어오른 회색 손',{pull:5,slam:5});
g2Mid('g_mb40','g_harbordrop',59,'바닥 켜의 묵은 고임',{slam:4,shield:1,summon:['g_graybub58',8,2]});
const G2_MIDS=[/* [장, 앞에 끼울 박자, 맵, 몹, 앞 장면, 뒤 장면] */
 ['g1c3','clear','g1c3store','g_mb03',[['dawn','새벽','(창고 문틈에서 호박빛이 부풀었다. 방울들이 서로 붙어 하나가 된다.)'],['miru','미루','크다. …혼자 때리지 마. 건네. 나한테.']],[['miru','미루','문틈으로 새던 거야. 위에 더 큰 게 있어. 냄새가 같아.']]],
 ['g1c6','gear','g1c6irene','g_mb06',[['dawn','새벽','(이렌 앞바다 웅덩이가 일어선다. 물이 아니라 고인 빛이다.)'],['miru','미루','해가 늦으니까 여기도 고여. 녹스 쪽 바다까지.']],[['miru','미루','…봤지. 쏟은 건 고이고, 건넨 건 풀려. 바다도 똑같아.']]],
 ['g1c7','ice','g1c7bay','g_mb07',[['kkotdam','꽃담','(서리 나방들이 한데 모여 날개 하나가 된다. 등의 빛을 쫓아온다.)'],['haze','하제','박자. 고리가 가장 작을 때.']],[['kkotdam','꽃담','…가르쳐 준 적 없는데, 알아요. 박자를.']]],
 ['g1c12','lusen','g1c12dock','g_mb12',[['goram','고람','(진수대 얼음이 갈라지며 고인 것이 솟는다.) 등잔 앞에 서라. 큰 게 온다.']],[['goram','고람','됐다. 배는 혼자 간다. 이제 아무도 밀 필요 없다.']]],
 ['g2c1','cross','g2c1deck','g_mb21',[['goram','고람','(뱃전에 터지지 않은 거품들이 뭉친다.) 주인 없는 것들이 하나로 붙었다.'],['ina','이나','먹은 소리를 내쉬는 거야. …받아 줘. 쏟지 말고.']],[['dawn','새벽','(거품이 터지며 소리가 흩어진다. 아무 이름도 아니었다. 공허는 그걸 다시 삼키지 않았다.)']]],
 ['g2c2','haze','g2c2port','g_mb22',[['miru','미루','(홈통 끝에 고인 호박빛이 일어선다.) 붓지 마. 받아 줘야 해.'],['dawn','새벽','둘로 나뉘면 작은 쪽까지.']],[['dawn','새벽','(판자가 따뜻하다. 부두 끝에 맨발의 남자가 판을 긁고 있다.)']]],
 ['g2c7','board','g2c7count','g_mb27',[['tesa','테사','(맨 아래 벽 앞. 구덩이에 고인 것이 일어나 도장들을 덮는다.) 세지 마, 가지려고는. …치워야 읽어.']],[['tesa','테사','벽이 보여. 끝이 벌어진 원. 그 위에 그은 줄.']]],
 ['g2c8','chase','g2c8knot','g_mb28',[['miru','미루','(끈 끝이 풀린 그림자 하나가 다른 그림자들을 끌어당긴다.) 저건 묶인 게 아니야. 붙잡고 있는 거야.']],[['goram','고람','(그물 바늘을 쥔 손등이 회색이다.) 매듭은 당기는 게 아니다. 놓아두는 거다.']]],
 ['g3c3','council','g3c3gordin','g_mb33',[['goram','고람','(아래 바다가 바닥 틈으로 빨려 들어가다 소금 고임 하나를 토해 낸다. 뜨거움.)'],['dura','두라','할아버지! 미지근하지 않아요, 이건.']],[['goram','고람','식은 게 아니다. …건넸다. 우리 말에는 아직 없는 말이다.']]],
 ['g3c4','arrive','g3c4sea','g_mb34',[['ina','이나','(산호 바닥에서 회색 거품이 부푼다.) 에코가 저쪽을 봐. …가고 싶어 해.']],[['dawn','새벽','(거품이 터지며 아이 웃음이 한 번 들렸다. 이렌의 종탑이 보인다.)']]],
 ['g3c7','tesa','g3c7shore','g_mb37',[['miru','미루','(회색 손 하나가 물가로 기어오른다. 밤에만 보이는 두 글자 쪽으로.) 안 돼. 그건 네 거 아니야.']],[['miru','미루','…거기 차가워. 알아. 올라갈게.']]],
 ['g3c10','cradle','g3c10floor','g_mb40',[['goram','고람','(바닥 켜 사이에서 묵은 것이 일어선다. 천 년 쌓인 것. 맨 아래보다 조금 위.)']],[['goram','고람','(바닥을 손바닥으로 읽는다.) 아래가 뜨겁다. 해다.']]]];
const G2_MIDBEAT={};
for(const [ch,before,map,mob,pre,post] of G2_MIDS){const def=g2ChDef(ch);if(!def)continue;const i=def.beats.findIndex(b=>b.id===before);if(i<0){console.warn('midboss: no beat',ch,before);continue;}
  const b={id:'mid',when:{map},boss:{mob,get c(){return Math.max(8,Math.min((MAPS[map].cols||80)-8,Math.round((P.x+P.w/2)/TS)+(P.face>=0?11:-11)));},get r(){return Math.floor((P.y+P.h)/TS)-1;}},
    scene:pre,after:post,hint:'중간보스 · '+MOBS[mob].name,toast:MOBS[mob].name+'이(가) 풀렸다'};
  def.beats.splice(i,0,b);def.byId={};def.beats.forEach((x,k)=>{x.i=k;def.byId[x.id]=x;});G2_MIDBEAT[ch]=before;}
/* 이미 그 장을 지나간 저장: 끼운 박자 뒤가 끝났으면 중간보스도 끝난 것으로 */
{const _ct=g2Continue;g2Continue=function(o){_ct(o);for(const ch in G2_MIDBEAT){const st=chs(ch);if(st.done||st.b[G2_MIDBEAT[ch]])st.b.mid=1;}};}
/* 중간보스 싸움 중에는 장 안내(화살·자리)를 멈춘다 — 싸움이 먼저 */
{const _gg=g2Guide;g2Guide=function(){const ch=chOf(M.id);if(ch&&ch.g2&&chs(ch.id).bossOn==='mid')return null;return _gg();};}
/* 중간보스가 나오면 그 맵의 일반 몹은 물러나고, 싸움 동안 다시 나오지 않는다(1탄 보스 방과 같은 약속) */
function g2MidOn(){const ch=chOf(M.id);return !!(ch&&ch.g2&&chs(ch.id).bossOn==='mid');}
{const _sb=spawnGBoss;spawnGBoss=function(ch,b){_sb(ch,b);if(g2On()&&b.id==='mid')for(const o of enemies)if(!o.gb&&!o.gone){o.gone=true;o.dis=0.5;o.noReward=true;}};}
{const _rt=respawnTick;respawnTick=function(dt){if(g2On()&&g2MidOn())return;return _rt(dt);};}
/* 중간보스는 쓰러져도 같은 맵에서 다시 일어나 곧바로 다시 붙는다. 출구 문이 없는 맵(2부 1·7·8장, 3부 3·4·7·10장 등)에선 S.bossActive 때문에 지도 이동도 막혀
   레벨이 모자라면 빠져나갈 길이 없었다 → 싸움에서 떨어져 있으면(combatT 0) 지도로 물러날 수 있다. 다음에 그 맵에 오면 다시 나온다 */
{const _ag=g2AtGo;g2AtGo=function(id){const ch=g2On()&&g2MidOn()&&!(S.g2.combatT>0)?chOf(M.id):null;if(!ch)return _ag(id);
  const st=chs(ch.id),ba=S.bossActive;st.bossOn=null;S.bossActive=false;const ok=_ag(id);if(!ok){st.bossOn='mid';S.bossActive=ba;}else toast('중간보스에게서 물러났다 · 그 맵에 다시 가면 또 나온다',2.4);return ok;};}
