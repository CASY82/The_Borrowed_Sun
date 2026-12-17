/* ====================== 진행 ====================== */
function newGame(){reset();S.state='play';
  scene([['','',['천 년 전, 아르타 사람들은 녹스의 왕에게서 해를 빌렸다. 그래서 이 세상의 빛에는 전부 값이 매겨져 있다. 빌린 기한은 천 번의 셈날. 올해 동지가 바로 그 천 번째 셈날, 만기다.','사람들은 왼손바닥의 장부문으로 빛을 청구해 빌리고, 자기 몸에 담긴 빛인 몸빛으로 조금씩 갚는다. 카논의 장부원은 그 셈을 대원장이라는 천 년 된 책에 적는다.','갚지 못한 빚은 그늘이 되고, 그늘은 언젠가 모양을 얻는다. 그것이 녹틸이다. 녹틸은 빚진 사람을 찾아와 "얼마, 얼마를 빌렸지" 하고 묻고, 그만큼의 빛을 거둬 간다.','차광력 999년 가을. 해는 해마다 늦게 뜨고 일찍 진다. 배급소의 등잔표는 석 장에서 두 장으로 줄었고, 이번 달 루센 첫 등대 몫은 한 장도 나오지 않았다.','등대지기 하멜은 기금이 모자랄 때마다 자기 손바닥으로 빛을 빌리고, 그마저 막히면 몸빛을 꺼내 등대를 켰다. 그러다 오늘 오후, 렌즈 앞에서 쓰러졌다. 첫 등대의 불은 꺼졌다.','그런데 오늘 밤 넬의 아버지가 탄 어선단 열여덟 척이 열흘 만에 돌아온다. 곶 앞바다의 암초 지대 \'이빨들\' 사이를 지나려면 첫 등대의 빛줄기가 꼭 있어야 한다.','세온은 하멜이 길러 준 열여덟 살 등대 견습이다. 그의 장부문은 남들처럼 은은하게 빛나지 않는다. 열 살 때 배급소 유리판에 처음 손을 내밀었을 때도 아무 숫자가 뜨지 않았다.']],
   ['seon','세온',['할아버지가 쓰러지고 등대가 꺼졌어. 그 뒤로 언덕길까지 녹틸이 내려온대.','"네 손은 절대 쓰지 마." 할아버지는 늘 그렇게 말했지. …일단 넬한테 가 보자.']]],()=>hint('move','←→ 이동 · Space 점프 · NPC 앞에서 ↑ 말 걸기'));save();}
function respawn(){const loss=Math.round(needXP(S.lv)*0.03);S.xp=Math.max(0,S.xp-loss);
  for(const id in C){const c=C[id];c.down=false;c.out=0;c.hp=Math.ceil(c.st.hpMax*0.5);c.D=Math.min(c.D,20);c.stack=0;}
  S.bossActive=false;S.state='play';loadMap(S.c4&&S.c4.met?'burrow':S.c4&&S.c4.started?'orma1':'town',null);P.inv=1.5;toast('마을에서 다시 일어났다 · EXP -'+loss);save();}
function step(dt){S.time+=dt;
  if(S.fade>0){if(S.fadeTo){S.fade+=dt*3;if(S.fade>=1){const from=S.map;loadMap(S.fadeTo,from);S.fadeTo=null;S.fade=1;S.bossActive=false;save();toast(M.name,1.6);}}else S.fade=Math.max(0,S.fade-dt*2.5);}
  S.bright+=(S.brightT-S.bright)*Math.min(1,dt*1.2);if(Math.abs(S.brightT-S.bright)<0.004)S.bright=S.brightT;
  for(const a of [toasts,logs])for(const t of a)t.life-=dt;toasts=toasts.filter(t=>t.life>0);logs=logs.filter(t=>t.life>0);
  if(S.state==='title'){if(pressed.ok){if(loadData())continueGame();else newGame();}return true;}
  if(S.state==='dead'){S.deadT-=dt;if(S.deadT<=0&&pressed.ok)respawn();return true;}
  if(S.state==='chcard'||S.state==='chend'){ch4State(dt);fx(dt);return true;}
  if(S.state==='credits'||S.state==='recall'){postStep(dt);fx(dt);return true;}
  if(S.state==='pause'){if(pressed.pause||pressed.esc)S.state='play';return true;}
  if(S.state==='dawn'){S.dawnT+=dt;S.bright=Math.min(1,S.bright+dt*0.3);if(S.dawnT>3&&pressed.ok){S.state='play';S.ended=true;save();}fx(dt);return true;}
  if(S.state==='talk'){const T=S.talk;T.ch+=dt*45;if(pressed.ok||pressed.jump||pressed.use||pressed.up&&!T.choices)advanceTalk();
    if(T.choices&&T.i>=T.lines.length-1){if(pressed.left)T.sel=Math.max(0,T.sel-1);if(pressed.right)T.sel=Math.min(T.choices.length-1,T.sel+1);}if(pressed.esc)skipTalk();fx(dt);return true;}
  /* play */
  if(pressed.winInv)toggleWin('inv');if(pressed.winEq)toggleWin('equip');if(pressed.winStat)toggleWin('stat');if(pressed.winSkill)toggleWin('skill');if(pressed.winQuest)toggleWin('quest');if(pressed.winKeys)toggleWin('keys');
  if(pressed.winRecall){openRecall();return true;}
  if(pressed.esc){if(S.win)S.win=null;else S.state='pause';}if(pressed.pause){S.state='pause';return true;}
  if(S.hs>0){S.hs-=dt;return false;}
  if(S.fadeTo)return true;
  /* 보스 */
  if(M.boss&&!S.bossDone&&!enemies.some(e=>e.boss)){const b=mkMob('boss',M.boss.c,M.boss.r,null);enemies.push(b);}
  if(M.boss&&!S.bossDone&&!S.bossActive&&P.x>12*TS){S.bossActive=true;
    if(!S.hints.boss){S.hints.boss=1;talk('','세온',['"얼마… 얼마…" 커다란 녹틸이 등대 문을 막고 있다.','쓰러뜨리면 빛과 보상을 바로 얻는다.']);return true;}}
  ch4Pre(dt);if(S.state!=='play')return true;updatePlayer(dt);updateChars(dt);updateTQ(dt);
  for(const e of enemies){if(e.gone){e.dis-=dt;continue;}if(e.spawnFx>0){e.spawnFx-=dt;continue;}Elements.tick(e,dt);}respawnTick(dt);
  for(const p of proj){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt;if(isSolid(Math.floor(p.x/TS),Math.floor(p.y/TS)))p.life=0;
    if(!p.hostile)for(const e of enemies){if(e.gone||p.hit.has(e))continue;if(p.x>e.x-3&&p.x<e.x+e.w+3&&p.y>e.y-3&&p.y<e.y+e.h+3){p.hit.add(e);if(p.kind==='lightArrow'){e.branMarkUntil=S.time+3;}if(p.kind==='hook'){if(!e.boss&&e.state!=='bound'){e.x=P.x+P.w/2+P.face*(P.w/2+4)-(P.face>0?0:e.w);stunE(e,0.8);}SkillElements.scope(p.skill,()=>hitMob(e,p.mult,0));p.life=0;break;}SkillElements.scope(p.skill,()=>hitMob(e,p.mult,sign(p.vx)*120));burst(p.x,p.y,'#ffd25a',10,80);if(p.hit.size>=p.pierce){p.life=0;break;}}}}
  proj=proj.filter(p=>p.life>0);
  for(const w of waves){w.life-=dt;w.x+=w.vx*dt;if(isSolid(Math.floor((w.x+w.w/2)/TS),Math.floor((w.y+4)/TS)))w.life=0;if(overlap(P,w))Elements.projectile(w,18);}waves=waves.filter(w=>w.life>0);
  updateDrops(dt);ch4Post(dt);fx(dt);
  /* 카메라 */
  const tx=M.cols*TS<W?(M.cols*TS-W)/2:clamp(P.x+P.w/2-W/2+P.face*24,0,M.cols*TS-W),ty=clamp(P.y-H*0.55,0,Math.max(0,M.rows*TS-H));
  S.cam.x+=(tx-S.cam.x)*Math.min(1,dt*5);S.cam.y+=(ty-S.cam.y)*Math.min(1,dt*5);
  S.saveT+=dt;if(S.saveT>20){S.saveT=0;save();}
  if(M.safe){for(const id in C){const c=C[id];if(!c.down)c.hp=Math.min(c.st.hpMax,c.hp+dt*4);else if(id!==P.cur){c.down=false;c.hp=Math.ceil(c.st.hpMax*0.3);}}}
  return true;}
function fx(dt){S.shake=Math.max(0,S.shake-dt*20);S.flash=Math.max(0,S.flash-dt*1.5);S.lvFx=Math.max(0,S.lvFx-dt);
  for(const p of parts){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g)p.vy+=200*dt;}parts=parts.filter(p=>p.life>0);if(parts.length>500)parts.splice(0,parts.length-500);
  for(const d of dmgs){d.life-=dt;d.y+=d.vy*dt;d.vy*=0.92;}dmgs=dmgs.filter(d=>d.life>0);
  for(const f of floats){f.life-=dt;f.y-=22*dt;}floats=floats.filter(f=>f.life>0);}

/* ====================== 루프 ====================== */
let last=performance.now(),acc=0;
function frame(now){requestAnimationFrame(frame);/* 다음 프레임을 먼저 걸어 둔다: step 예외 한 번에 루프 전체가 멈추지 않게 */const dt=Math.min(0.1,(now-last)/1000);last=now;acc+=dt;
  while(acc>=1/60){acc-=1/60;let ok;try{ok=step(1/60);}catch(err){for(const k in pressed)pressed[k]=false;throw err;}if(ok)for(const k in pressed)pressed[k]=false;}
  try{renderWorld();renderHUD();}catch(err){console.error(err);}}
addEventListener('keydown',e=>{if(e.code==='KeyC'&&S&&S.state==='title'&&loadData())continueGame();});
reset();refreshLoad();requestAnimationFrame(frame);
window.__bs={get S(){return S},get P(){return P},get C(){return C},get M(){return M},get enemies(){return enemies},get drops(){return drops},press,release,step,newGame,continueGame,loadMap,gainXP,addItem,npcTalk,defeatEnemy,hitMob,toggleWin};

/* ====================== 바깥 버튼·터치 ====================== */
const $=id=>document.getElementById(id);
$('b-load').addEventListener('click',e=>{e.currentTarget.blur();continueGame();});
for(const [id,w] of [['b-inv','inv'],['b-eq','equip'],['b-stat','stat'],['b-skill','skill'],['b-quest','quest'],['b-keys','keys']])$(id).addEventListener('click',e=>{e.currentTarget.blur();toggleWin(w);});
$('b-pause').addEventListener('click',e=>{e.currentTarget.blur();if(S.state==='play')S.state='pause';else if(S.state==='pause')S.state='play';});
$('b-full').addEventListener('click',e=>{e.currentTarget.blur();const st=$('stage');try{const r=st.requestFullscreen?st.requestFullscreen():null;if(r&&r.catch)r.catch(()=>{});}catch(_){}});
$('b-pad').addEventListener('click',e=>{e.currentTarget.blur();$('pad').classList.toggle('show');});
for(const b of document.querySelectorAll('#pad button')){const k=b.dataset.k;
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');press(k);});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');release(k);});}
