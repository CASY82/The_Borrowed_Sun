/* ====================== 빛과 빚 ====================== */
const CLAIM_DEBT=5;/* 브란: 청구 한 번에 빚 +5 (광은 최대 20) */
function trySpend(ch,cost){const b=Math.max(0,cost-ch.L);
  if(b>0&&ch.debtless){toast('광이 모자랍니다 · '+KT.claim+'로 청구하거나 '+KT.pot2+'로 빛병');return false;}
  /* 빚은 청구할 때만 는다: 광이 모자라면 스킬이 나가지 않는다 */
  if(b>0){toast('광이 모자라다 · '+KT.claim+' 청구로 광을 빌리자');return false;}
  ch.L=Math.max(0,ch.L-cost);return true;}
function blackout(ch,act){ch.L=0;ch.D=0;ch.stack=0;ch.stackT=0;ch.out=2.5;
  if(act){S.shake=5;toast('소등! 2.5초 동안 스킬·청구 봉인',2.6);
    if(!S.shadowUsed&&!M.safe){S.shadowUsed=true;const e=mkMob('shadow',Math.floor(P.x/TS),Math.floor((P.y+P.h-1)/TS),null);e.temp=true;e.noReward=true;e.x=P.x-P.face*30;enemies.push(e);}}
  else toast(ch.name+'이 대기 중에 소등됐다');}
function lightRecoveryRate(ch,active=true){if(ch.down||ch.out>0)return 0;return ((active?(2+4*wb()):(1.5+1.5*wb()))+(ch.st.lightRegen||0))*(1-0.1*ch.stack)*ch.st.regen;}
function updateChars(dt){for(const id of ['seon','bran']){const ch=C[id],act=id===P.cur;
  updateBuffs(ch,dt);if(ch.buf.guard||ch._g){const g=!!ch.buf.guard;if(g!==ch._g){ch._g=g;calc(ch);}}
  ch.claimCD=Math.max(0,ch.claimCD-dt);for(const k in ch.cd)ch.cd[k]=Math.max(0,ch.cd[k]-dt);
  if(ch.down)continue;if(ch.out>0){ch.out-=dt;continue;}
  let reg=lightRecoveryRate(ch,act)*dt;
  /* 브란의 빚은 저절로 줄지 않는다 · R 갚기와 D 청구로 직접 조절 */
  ch.L=Math.min(Lmx(ch),ch.L+reg);if(ch.D===0){ch.stack=0;ch.stackT=0;}
  if(!ch.debtless){const lim=4+rank(ch,'ledger')*0.3+rank(ch,'b2_nofee')*0.1;if(ch.D>=60+rank(ch,'b2_nofee')+rank(ch,'bd_grace')*2){ch.stackT+=dt;if(ch.stackT>=lim){ch.stackT-=lim;ch.D+=2;ch.stack=Math.min(5,ch.stack+1);
      if(act)toast('덧빛 +1 · 빚 '+Math.round(ch.D)+' · 회복 -'+ch.stack*10+'%');if(ch.D>ch.limit)blackout(ch,act);}}else ch.stackT=0;}
  if(!act&&ch.hp<ch.st.hpMax)ch.hp=Math.min(ch.st.hpMax,ch.hp+dt*1.5);}}

/* ====================== 성장 ====================== */
function gainXP(n,wx,wy){if(n<=0)return;S.xp+=n;floats.push({x:wx==null?P.x+P.w/2:wx,y:wy==null?P.y-8:wy,t:'+'+n+' EXP',life:1.1,col:'#c8f0ff'});
  while(S.xp>=needXP(S.lv)&&S.lv<LV_MAX){S.xp-=needXP(S.lv);S.lv++;const spUp=3;
    for(const id in C){const ch=C[id];ch.apFree+=5;ch.spFree+=spUp;calc(ch);ch.hp=ch.st.hpMax;ch.L=Math.max(ch.L,40);ch.down=false;}
    S.lvFx=2;burst(P.x+5,P.y+8,'#ffe9a8',40,130);toast('레벨 업! Lv '+S.lv+' · AP +5 · SP +'+spUp+' ('+KT.winStat+' 능력치, '+KT.winSkill+' 스킬)',3.4);}
  if(S.lv>=LV_MAX)S.xp=Math.min(S.xp,needXP(S.lv)-1);}
function lvMul(dl){return dl<=-6?1.2:dl<=5?1:dl<=10?0.7:dl<=20?0.3:0.1;}
const Lmx=ch=>(ch.st&&ch.st.Lmax)||60;
function addItem(id,n){const it=ITEMS[id];n=n||1;
  if(it.type==='equip'){for(let i=0;i<n;i++){if(S.inv.equip.length>=240){toast('장비 칸이 가득 찼다');return false;}S.inv.equip.push(id);}}
  else{const b=S.inv[it.type];b[id]=(b[id]||0)+n;}return true;}
function qActive(id){return S.quests[id]&&S.quests[id].st==='on';}
function qProgress(id){const q=QUESTS[id],s=S.quests[id];if(!q||!s)return 0;if(q.need.type==='torch'){const ids=new Set(Object.values(MAPS).flatMap(m=>(m.torches||[]).map(t=>t.id)));return Math.min(q.need.n,[...ids].filter(id=>S.torches?.[id]).length);}if(q.need.type==='lamp')return S.lampLit?q.need.n:0;if(q.need.type==='item')return Math.min(q.need.n,S.inv.etc[q.need.item]||0);return Math.min(q.need.n,s.n||0);}
function qGoMsg(q){return q.kind==='awaken'?'마을에서 '+KT.winSkill+' 스킬 창 → 각성 페이지에서 각성하자':(NPCNAME[q.npc]||'의뢰인')+'에게 가자';}
function qBump(type,n){for(const id in QUESTS){const q=QUESTS[id];if(qActive(id)&&q.need.type===type){S.quests[id].n=(S.quests[id].n||0)+(n||1);if(qProgress(id)>=q.need.n)toast('퀘스트 「'+q.name+'」 완료 조건 달성 · '+qGoMsg(q),3);}}}

/* ====================== 플레이어 ====================== */
function tryEvade(ch,unavoidable){if(unavoidable||Math.random()*100>=ch.st.evasion)return false;P.inv=.35;floats.push({x:P.x+P.w/2,y:P.y-12,t:'회피!',life:.7,col:'#b6efff'});return true;}
function hurtPlayer(d,fx,unavoidable=false,evasionChecked=false){if(P.inv>0||P.dashT>0||S.state!=='play')return;const ch=A();
  if(!evasionChecked&&tryEvade(ch,unavoidable))return;
  let dmg=Math.max(1,Math.round(d*rnd(0.9,1.1)-ch.st.def*0.6));if(ch.id==='bran'&&ch.D<=20)dmg=Math.round(dmg*(1-0.02*rank(ch,'steady')));if(ch.buf.beacon)dmg=Math.max(1,Math.round(dmg*(1-ch.buf.beacon.red/100)));
  if(!unavoidable)dmg=Elements.incoming(ch,dmg);
  if(ch.buf.ward){const ab=Math.min(ch.buf.ward.amt,dmg);ch.buf.ward.amt-=ab;dmg-=ab;if(ch.buf.ward.amt<=0)delete ch.buf.ward;if(ab)floats.push({x:P.x+5,y:P.y-14,t:'방패 -'+ab,life:0.7,col:'#ffe7a8'});if(dmg<=0){P.inv=0.6;return;}}
  if(ch.hp-dmg<=0&&rank(ch,'last')&&!(ch.buf.lastCD>0)){dmg=ch.hp-1;ch.buf.lastCD=90-rank(ch,'last')*5;toast('마지막 장부 · HP 1로 버텼다',2.4);S.flash=0.3;}
  if(ch.hp-dmg<=0&&typeof awRise==='function')dmg=awRise(ch,dmg);
  ch.hp-=dmg;dmgs.push({x:P.x+P.w/2,y:P.y-4,v:dmg,life:1,vy:-30,kind:'hurt'});
  P.inv=1.0;P.hurtT=0.3;if(!ch.buf.guard){P.vx=(P.x+P.w/2<fx?-1:1)*150;P.vy=-180;P.climb=false;}S.shake=3;S.hs=0.05;
  if(ch.hp<=0){ch.hp=0;ch.down=true;const o=C[other()];
    if(S.tagUnlocked&&!o.down){P.cur=other();P.inv=1.4;toast(ch.name+'이 쓰러졌다 · '+o.name+'로 교대');}
    else{S.state='dead';S.deadT=2.2;}}}
function roll(ch,mult){const st=ch.st;let v=rnd(st.min,st.max)*mult;const crit=Math.random()*100<st.crit;if(crit)v*=1.5;return {v:Math.max(1,Math.round(v)),crit};}
function hitMob(e,mult,kb,tag){if(e.gone)return;const ch=SkillElements.current()?.owner||A();
  if(e.state==='bound'){defeatEnemy(e);return;}
  const direct=tag!=='dot'&&tag!=='myth'&&tag!=='weaponProc'&&tag!=='weaponBurn'&&!Elements.isSecondary();
  const wet=direct&&vuln(e)>0;
  const r=tag==='weaponProc'||tag==='weaponBurn'?{v:Math.max(1,Math.round(mult)),crit:false}:roll(ch,mult*(P.tagBuff>0?1.2:1)*(ch.id==='bran'?(typeof DEBT_HI==='function'&&ch.D>=DEBT_HI(ch)?1+rank(ch,'interest')*0.005:1)*(ch.buf.settle?1+ch.buf.settle.pct/100:1):1));if(tag!=='dot'&&tag!=='myth')r.v=Elements.damage(e,r.v,ch,tag);
  const skill=SkillElements.current();
  if(direct&&skill?.own==='frost'&&e.boss&&ElementMaster.gear(ch,'frost'))r.v=Math.round(r.v*1.35);
  if(direct)e.emDirect=r.v;
  if(wet&&r.crit&&ElementMaster.has(ch,'water')&&!(e.spoutAt>S.time)){
    e.spoutAt=S.time+3;ElementMaster.pulse(e,'용솟음','#76d8ff');
    vfx.push({k:'ray',tr:1,el:'water',x:e.x+e.w/2,y:e.y+e.h,t:.32,T:.32});
    r.v+=Math.round(r.v*.4);
  }
  e.hp-=r.v;e.flash=0.1;e.hpShow=4;S.hs=Math.max(S.hs,0.04);
  dmgs.push({x:e.x+e.w/2,y:e.y-6,v:r.v,crit:r.crit,life:1.1,vy:-34,kind:'deal',stack:(e.dmgStack=(e.dmgStack||0)+1)});
  if(e.d.pack)for(const o of enemies)if(o!==e&&!o.gone&&o.d.vk===e.d.vk&&Math.abs(o.x-e.x)<150)o.hpShow=Math.max(o.hpShow,3);
  if(!e.boss){e.stun=0.25;e.vx=kb;}else e.vx+=kb*0.05;
  burst(e.x+e.w/2,e.y+e.h/2,r.crit?'#ffd07a':'#e6f2ff',r.crit?10:6,90);
  if(tag!=='dot'&&tag!=='myth')Elements.proc(e,ch,r.v);if(e.hp<=0)defeatEnemy(e);}
// Keep the existing reward/quest/boss hook chain, always at the former full reward rate.
function defeatEnemy(e){if(e.gone)return;e.hp=0;ElementMaster.death(e,A());e.vx=0;e.state='dead';harvest(e,true);}
function harvest(e,full){if(e.gone)return;e.gone=true;e.dis=0.6;const d=e.d;
  let gain=e.noReward?0:(P.cur==='bran'?30:20)+(P.cur==='bran'?rank(C.bran,'reap'):0);
  S.H=Math.min(60,S.H+gain);burst(e.x+e.w/2,e.y+e.h/2,'#ffe7a8',e.boss?60:20,e.boss?140:90);
  if(!e.noReward){const xpm=1+(P.cur==='bran'?rank(C.bran,'reap')*0.02:0);gainXP(Math.round(d.xp*xpm*(d.lv?lvMul(S.lv-d.lv):1)),e.x+e.w/2,e.y-10);
    S.killCount[e.kind]=(S.killCount[e.kind]||0)+1;qBump('harvest',1);dropLoot(e);
    if(gain)floats.push({x:e.x+e.w/2,y:e.y+2,t:'H +'+gain,life:0.9,col:'#ffe7a8'});}
  else toast('소등 그늘을 거뒀다 · 보상 없음');
  if(e.sp)e.sp.timer=e.boss?0:7;
  if(e.boss){S.flash=0.7;S.bossDone=true;S.brightT=Math.min(1,S.brightT+0.15);S.shake=7;for(const o of enemies)if(o.summon&&!o.gone){o.gone=true;o.dis=0.6;}
    setTimeout(()=>talk('seon','세온',['(얼마, 얼마 하던 한숨이 멎었다. 어두운 바다 쪽에서 뿔피리 소리가 들려왔다. 뿌우우—. 등대 꼭대기로 올라가야 한다.)']),400);save();}}
function dropLoot(e){const d=e.d,st=A().st;const n=Math.round(rnd(d.coin[0],d.coin[1])*st.coinMul);
  const spawn=(id,amt)=>{drops.push({id,amt,x:e.x+e.w/2-4,y:e.y,vx:rnd(-50,50),vy:-170-Math.random()*60,life:60,t:0,onGround:false,w:10,h:10,pick:0.4});};
  if(n>0)spawn('coin',n);for(const [id,p] of d.drops){if(Math.random()<p*st.dropMul)spawn(id,1);}}
function startAttack(step){P.atkStep=step;P.atkDur=step===3?0.36:0.27;P.atkT=P.atkDur;P.atkHit.clear();P.atkShot=false;P.comboT=0;P.atkQ=false;}
function usePotion(id){const n=S.inv.use[id]||0;if(!n){toast(ITEMS[id].name+'이 없다 · 바르트 잡화점');return;}const it=ITEMS[id],ch=A();
  if(!it.heal){toast(it.desc||(it.name+'은(는) 여기서 쓸 수 없다'),3);return;}
  if(it.heal.L&&!it.heal.hp&&ch.L>=Lmx(ch)){toast('광이 가득하다');return;}
  if(it.heal.hp){if(ch.hp>=ch.st.hpMax){toast('HP가 가득하다');return;}ch.hp=Math.min(ch.st.hpMax,ch.hp+it.heal.hp);floats.push({x:P.x+5,y:P.y-8,t:'+'+it.heal.hp+' HP',life:0.9,col:'#9cf29a'});}
  if(it.heal.L){const add=Math.round(it.heal.L*(typeof awLightGain==='function'?awLightGain(ch):1));ch.L=Math.min(Lmx(ch),ch.L+add);floats.push({x:P.x+5,y:P.y-8,t:'+'+add+' 광',life:0.9,col:'#ffe08a'});}
  S.inv.use[id]=n-1;if(S.inv.use[id]<=0)delete S.inv.use[id];}
function nearThings(){const cx=P.x+P.w/2,cy=P.y+P.h/2,l=[];
  for(const n of visNPCs())l.push({k:'npc',id:n.id,x:n.c*TS+8,y:(n.r+1)*TS-14});
  for(const t of M.torches)if(!S.torches[t.id])l.push({k:'torch',id:t.id,x:t.c*TS+8,y:t.r*TS+8});
  for(const p of visPortals())l.push({k:'portal',p,x:p.c*TS+8,y:(p.r+1)*TS-14});
  if(M.lamp&&!S.lampLit)l.push({k:'lamp',x:M.lamp.c*TS+8,y:M.lamp.r*TS+8});
  let best=null,bd=24;for(const it of l){const d=Math.hypot(it.x-cx,it.y-cy);if(d<bd){bd=d;best=it;}}return best;}
function useThing(it){
  if(it.k==='npc')npcTalk(it.id);
  else if(it.k==='portal'){if(it.p.needBoss&&!S.bossDone){toast('큰 녹틸이 문을 막고 있다');return;}if(it.p.needLv&&S.lv<it.p.needLv){toast('Lv'+it.p.needLv+'부터 들어갈 수 있다 (지금 Lv'+S.lv+')',2.4);return;}goMap(it.p.to);}
  else if(it.k==='torch'){if(S.H>=10)S.H-=10;else if(!trySpend(A(),10))return;S.torches[it.id]=true;S.brightT=Math.min(1,S.brightT+0.15);
    burst(it.x,it.y-10,'#ffc46a',30,100);S.shake=2;gainXP(40,it.x,it.y-20);qBump('torch',1);toast('횃대에 불이 붙었다 · 루센 밝기 +15%',2.6);save();}
  else if(it.k==='lamp'){scene([['seon','세온','(뿔피리 소리가 다시 들려왔다. 넬의 얼굴이 떠올랐다. 세온의 시선이 놋쇠판으로 향했다. \'네 손은 절대 쓰지 마라.\')'],
    ['seon','세온','(왼손바닥을 놋쇠판 위에 꾹 갖다 댔다. 차가웠다. 그 순간, 손바닥 아래에서 거대한 문이 활짝 열렸다. 그 흐름은 멈추지 않았다.)'],
    ['seon','세온','(렌즈가 눈이 시리도록 하얗게 타올랐다. 거대한 빛이 바다를 대낮처럼 갈랐다. 어선 열여덟 척이 암초를 비껴 들어왔고, 항구에서 환호성이 터졌다.)'],
    ['seon','세온','(날카로운 종소리가 밤공기를 찢었다. 붉은 종이었다. 이어 깊은 바닷속에서 또 다른 종이 울렸다. \'이렌의 종소리가 들리면 빚쟁이가 찾아온다.\')'],
    ['bran','브란','오늘 밤 등대에 빛을 청구한 게 너 맞지. 손 내밀어. …\'이름 세온. 청구 없음. 상환 없음.\' 대체 얼마나 청구한 거냐.'],
    ['seon','세온','저도 모르겠어요. 멈추질 않았어요. 한도에 차면 알아서 멈출 줄 알았는데.'],
    ['bran','브란','장부가 모르는 빛은 존재할 수 없어. 장부원 규정 제3조다. 그런데 네 청구는 장부에 한 글자도 적히지 않았어.'],
    ['hamel','하멜','…세온아. 결국 네 손을 썼구나. 배들은….'],
    ['seon','세온','무사히 다 들어왔어요. 열여덟 척 전부 다요.'],
    ['hamel','하멜','열여덟 해 전, 동짓날 새벽이었다. 썰물 동굴의 뼈배 안에 네가 있었어. 갓난아기 손바닥에 이미 장부문이 새겨져 있었지. 그래서 옛말로 새벽, 세온이라고 지었다.'],
    ['hamel','하멜','내가 보증을 섰는데도, 장부는 너를 단 한 번도 기록하지 않더구나. …딱 하나만 기억해 둬라. 너는…… 빚을 갚으려고 태어난 게 아니다.'],
    ['seon','세온','(그 한마디를 마지막으로 하멜 할아버지는 조용히 눈을 감았다. 브란이 말없이 다가와, 그 가슴 위에 왼손을 펼쳐 얹었다.)'],
    ['bran','브란','빌려 온 빛 돌려드립니다. 데운 빛도 다 돌려드립니다. 남은 그늘은 우리가 집니다. …다 갚고 가셨습니다.'],
    ['seon','세온','(반딧불이 한 마리만 한 빛이 피어올랐다. 브란은 거울을 보여 주지 않고 뒤집었다. 거기 무엇이 적혀 있었는지 알게 된 것은 훨씬 먼 훗날의 일이었다.)'],
    ['bran','브란','붉은 종을 울린 청구자는 카논으로 데려가 조사한다. 날이 밝는 대로 출발한다. 해가 뜰 때까지는 어르신 곁을 지켜라. 아래쪽 문은 내가 지키고 있겠다.'],
    ['nel','넬','세온 오빠! …오빠를 데려가는 거예요? 오빠가 우리 아버지를 살렸어요! 열여덟 척을 전부 다 살려 냈다고요!'],
    ['bran','브란','사람을 살린 일과 빛을 빌린 일은 장부에 따로 적는다.'],
    ['','긁은 손의 여자','(손바닥의 장부문을 긁어낸 여자가 안개 속에서 나타났다.) 긁은 손의 여자: 추심관. 그 아이를 이쪽으로 넘겨라. 장부가 기록하지 못하는 아이다. 그러니 우리 것이다.'],
    ['bran','브란','희년회다. 문을 잠그고 아래로 내려가. 창고 밑에 썰물 동굴로 이어지는 사다리가 있을 거다.'],
    ['seon','세온','(거대한 갈비뼈 같은 뼈배가 어둠 속에 솟아 있었다. 바로 여기였다. 두 사람은 뼈배를 스쳐 지나, 등불길 밖으로 이어지는 남쪽 비탈로 나섰다.)'],
    ['seon','세온','추심관은 왜 하시는 거예요?'],
    ['bran','브란','장부가 맞아야 해가 뜨니까. …카논에는 대원장이 있다. 사본이 적지 못하는 것도 원본에는 적혀 있을 거다.'],
    ['seon','세온','그럼 가 볼게요.'],
    ['bran','브란','네가 가고 싶다고 가는 게 아니다. 넌 연행자야.'],
    ['seon','세온','알아요. 그래도 제 발로 가 볼게요.']],()=>{S.lampLit=true;S.brightT=1;S.state='dawn';S.dawnT=0;qBump('lamp',1);});}}
/* 스킬·물약·청구·갚기: 땅에서도 줄·사다리 위에서도 쓴다 */
function ropeSafeActs(ch,out){
  if(pressed.sk1)useSkill('A');if(pressed.sk2)useSkill('S');if(pressed.sk3)useSkill('X');if(pressed.sk4)useSkill('C');
  if(pressed.pot1)usePotion(hpPick());if(pressed.pot2)usePotion(typeof mpPick==='function'?mpPick():('mp1'in S.inv.use||!S.inv.use.mp2?'mp1':'mp2'));
  if(pressed.claim){if(out)toast('소등 중 · 청구 봉인');else if(ch.claimCD>0.05)toast('청구 대기 '+ch.claimCD.toFixed(1)+'초');else{const a=Math.min(20*(typeof awLightGain==='function'?awLightGain(ch):1),Lmx(ch)-ch.L);
    if(a<=0)toast('광이 가득 찼다');else if(!ch.debtless&&ch.D+CLAIM_DEBT>ch.limit)toast('청구 거부 · 빚 한도 '+ch.limit+' 초과');
    else{ch.L+=a;if(!ch.debtless)ch.D+=CLAIM_DEBT;ch.claimCD=ch.debtless?6-rank(ch,'s1_wick')*0.1:1.5-rank(ch,'bd_auto')*0.1;burst(P.x+5,P.y+6,'#fff2c8',18,70);floats.push({x:P.x+5,y:P.y-8,t:'청구 +'+Math.round(a)+(ch.debtless?'':' · 빚 '+Math.round(ch.D)),life:1,col:'#ffe08a'});}}}
  if(pressed.repay){const _o=C[ch.id==='seon'?'bran':'seon'];if(S.H<=0&&!(ch.D>0&&ch.L>0))toast(ch.D>0||(_o&&_o.D>0)?'갚을 빛이 없다 · 녹틸을 쓰러뜨려 빛을 거두자':'거둔 빛이 없다');else if(P.repayCD<=0){
    /* 빚이 있으면 거둔 빛으로 갚는다: 짧게 누르면 20, 길게 누르면 전부(지금 캐릭터 → 없으면 대기 중인 동료). 빚이 없으면 일부를 광으로 바꾼다 */
    const other=C[ch.id==='seon'?'bran':'seon'],who=ch.D>0?ch:(other&&other.D>0?other:null);
    if(ch.id==='bran'&&rank(ch,'settle'))ch.buf.settle={t:5,pct:10+rank(ch,'settle')*2};
    if(who){const cap=S._repayAll?1e9:20;const fromH=Math.min(who.D,S.H,cap);S.H-=fromH;who.D-=fromH;const fromL=who===ch?Math.min(who.D,Math.max(0,ch.L),cap-fromH):0;ch.L-=fromL;who.D-=fromL;const pay=fromH+fromL;if(who.D<0.001){who.D=0;who.stack=0;who.stackT=0;}
      floats.push({x:P.x+5,y:P.y-8,t:'갚음 · '+(who===ch?'':who.name+' ')+'빚 -'+Math.round(pay)+(who.D>0?' (남은 빚 '+Math.round(who.D)+')':' · 다 갚았다'),life:1.2,col:'#ffe7a8'});}
    else{const amt=Math.min(20+(ch.id==='bran'?rank(ch,'settle')*2:0),S.H);S.H-=amt;ch.L=Math.min(Lmx(ch),ch.L+amt);floats.push({x:P.x+5,y:P.y-8,t:'갚을 빚이 없다 · 광 +'+Math.round(amt),life:1.2,col:'#ffe7a8'});}
    P.repayCD=S._repayAll?1:0.25;}}
}
function updatePlayer(dt){
  const ch=A(),out=ch.out>0;
  for(const k of ['inv','dashCD','tagCD','tagBuff','chainT','repayCD','dropT','comboT','hurtT','castT','backCD','arcT','bindT','slashT'])P[k]=Math.max(0,(P[k]||0)-dt);
  const mv=(keys.right?1:0)-(keys.left?1:0),cx=Math.floor((P.x+P.w/2)/TS);
  const feetT=tileAt(cx,Math.floor((P.y+P.h-1)/TS)),midT=tileAt(cx,Math.floor((P.y+P.h/2)/TS)),belowT=tileAt(cx,Math.floor((P.y+P.h+1)/TS));
  const near=nearThings();
  if(!P.climb&&P.atkT<=0){
    if(keys.up&&(isClimb(midT)||isClimb(feetT))&&!(near&&pressed.up)){P.climb=true;}
    else if(keys.down&&isClimb(belowT)&&P.onGround){P.climb=true;P.y+=2;}
    if(P.climb){P.x=cx*TS+TS/2-P.w/2;P.vx=0;P.vy=0;}}
  if(P.climb){const vy=((keys.down?1:0)-(keys.up?1:0))*85;
    let top=Math.floor((P.y+P.h-1)/TS);while(top>=0&&isClimb(tileAt(cx,top)))top--;top++;
    const oldFeet=P.y+P.h;if(vy){P.anim+=dt;P.climbAnim=(P.climbAnim||0)+(vy<0?dt:-dt);}moveY(P,vy*dt,true);
    if(vy<0&&oldFeet>=top*TS&&P.y+P.h<=top*TS+1){P.y=top*TS-P.h;P.vy=0;P.climb=false;P.onGround=true;P.coyote=0.1;return;}
    const ft=tileAt(cx,Math.floor((P.y+P.h-1)/TS));
    if(!isClimb(ft)){P.climb=false;if(vy<0){const r=Math.floor((P.y+P.h)/TS);if(isClimb(tileAt(cx,r))){P.y=r*TS-P.h;P.onGround=true;}}}
    if(P.onGround&&vy>0)P.climb=false;
    if(pressed.jump&&mv){P.climb=false;P.vy=-240;P.vx=mv*100;}
    if(P.climb){ropeSafeActs(A(),A().out>0);return;}}
  if(P.dashT>0){P.dashT-=dt;P.vx=P.face*270;P.vy=0;if(Math.random()<.6)parts.push({x:P.x+5,y:P.y+8+Math.random()*12,vx:0,vy:0,life:.25,col:P.cur==='seon'?'#ffd98a':'#9fb4cf',g:false});}
  else{const maxv=112*ch.st.spd*(out?0.8:1)*(M.shade?0.8:1);const tv=mv*maxv*(P.atkT>0&&P.onGround?0.3:1);const acc=(mv?(P.onGround?1500:1000):(P.onGround?1800:500))*dt;
    P.vx=P.vx<tv?Math.min(tv,P.vx+acc):Math.max(tv,P.vx-acc);if(mv&&P.atkT<=0)P.face=mv;
    P.vy=Math.min(P.vy+1000*dt*(!keys.jump&&P.vy<0?2:1),440);}
  if(P.onGround)P.coyote=0.1;else P.coyote-=dt;if(pressed.jump)P.jbuf=0.12;else P.jbuf-=dt;
  if(P.jbuf>0&&P.coyote>0){const fr=Math.floor((P.y+P.h+1)/TS);let ow=false;for(let c=Math.floor(P.x/TS);c<=Math.floor((P.x+P.w-1)/TS);c++)if(isOneWay(c,fr)&&!isSolid(c,fr))ow=true;
    if(keys.down&&ow){P.dropT=0.25;P.y+=1;}else P.vy=-385; // Held jump clears four-tile (64px) steps with a small margin.
    P.jbuf=0;P.coyote=0;}
  /* 더블 점프: 공중에서 점프를 한 번 더 (땅·사다리·줄에 닿으면 다시 충전) */
  if(P.onGround||P.climb)P.air2=0;
  else if(pressed.jump&&P.vy!==-385&&!P.air2&&P.dashT<=0&&!(P.bindT>0)){P.air2=1;P.vy=-330;P.jbuf=0;const mv2=(keys.right?1:0)-(keys.left?1:0);if(mv2)P.vx=mv2*Math.max(Math.abs(P.vx),130);
    const col=P.cur==='seon'?'#ffd98a':'#9fd0ff';for(let i=0;i<10;i++){const a=i/10*Math.PI*2;parts.push({x:P.x+P.w/2+Math.cos(a)*7,y:P.y+P.h-2,vx:Math.cos(a)*70,vy:Math.sin(a)*18+12,life:.32,col,g:false});}
    try{GameAudio.playRecipe&&GameAudio.playRecipe('djump',[[520,880,.12,'triangle',.07,0],[780,1240,.1,'sine',.04,.03]]);}catch(e){}}
  if(pressed.dash&&P.dashCD<=0){P.dashT=0.18;P.dashCD=P.cur==='seon'?0.6-rank(C.seon,'step')*0.03:0.6;P.inv=Math.max(P.inv,0.2);}
  const vyB=P.vy;moveX(P,P.vx*dt);moveY(P,P.vy*dt,P.dropT>0);
  if(P.onGround&&!P.wasG&&vyB>220)for(let i=0;i<6;i++)parts.push({x:P.x+P.w/2+(i-2.5)*2,y:P.y+P.h-1,vx:(i-2.5)*14,vy:-8-Math.random()*10,life:0.35,col:'#a89a88',g:false,dust:true});
  P.wasG=P.onGround;
  if(P.onGround){const r=Math.floor((P.y+P.h+1)/TS);if(isSolid(Math.floor((P.x+P.w/2)/TS),r))S.lastSafe={x:P.x,y:P.y};}
  if(P.y>M.rows*TS){P.x=S.lastSafe.x;P.y=S.lastSafe.y;P.vx=P.vy=0;}
  /* 공격 */
  if(pressed.attack){if(P.atkT<=0)startAttack(P.comboT>0?(P.atkStep%3)+1:1);else P.atkQ=true;}
  if(P.atkT>0){P.atkT-=dt;const el=P.atkDur-P.atkT;
    if(el>P.atkDur*0.3&&el<P.atkDur*0.78){const w=P.atkStep===3?32:28,hb={x:P.face>0?P.x+P.w-4:P.x-w+4,y:P.y-2,w,h:24};
      const mult=[1,1,1.6][P.atkStep-1]*(P.cur==='seon'?1+rank(C.seon,'hookm')*0.05:1+rank(C.bran,'heavy')*0.05);
      if(P.cur==='bran'){if(!P.atkShot){P.atkShot=true;const close=enemies.filter(e=>!e.gone&&overlap(hb,e));
        if(close.length){for(const e of close){P.atkHit.add(e);hitMob(e,mult*1.15,P.face*120);e.branMarkUntil=S.time+3;}P.slashT=0.16;}
        else branArrow(mult*(P.atkStep===3?1.45:1),0,1);}}
      else for(const e of enemies){if(e.gone||P.atkHit.has(e))continue;if(overlap(hb,e)){P.atkHit.add(e);hitMob(e,mult,P.face*(P.atkStep===3?170:90));}}}
    if(P.atkT<=0){P.comboT=0.35;if(P.atkQ)startAttack(P.atkStep%3+1);}}
  ropeSafeActs(ch,out);
  if(pressed.tag){if(!S.tagUnlocked)toast('아직 함께할 동료가 없다 · 마을의 브란');else if(P.tagCD<=0){const o=C[other()];
    if(o.down)toast(o.name+'이 쓰러져 있다 · 마을에서 쉬자');else{P.tagCD=out?3:1.5-rank(C.seon,'s3_tag')*0.03;P.cur=other();P.inv=Math.max(P.inv,0.3);P.tagBuff=1;burst(P.x+5,P.y+12,'#ffd76a',16,80);}}}
  if(pressed.use||(pressed.up&&near&&!P.climb)){if(near)useThing(near);}
  if(P.onGround&&Math.abs(P.vx)>10)P.anim+=dt*Math.abs(P.vx)/100;
}

/* ====================== 적 ====================== */
function edgeAhead(e){const fx=e.face>0?e.x+e.w+1:e.x-1;const c=Math.floor(fx/TS),r=Math.floor((e.y+e.h+2)/TS);return !isSolid(c,r)&&!isOneWay(c,r);}
/* Lv30 이상 녹틸은 먼저 덤빈다: 가까이(같은 높이 160px) 오면 쫓아오고, 벗어나도 3초는 따라온다 */
const AGGRO_LV=30,AGGRO_R=160;
function mobSense(e,dist,same,dt){if((e.d.lv||0)<AGGRO_LV)return false;if(same&&dist<AGGRO_R)e.agT=3;else if(e.agT>0)e.agT-=dt;return e.agT>0;}
function updateMob(e,dt){if(e.d.shade){updateShadeDog(e,dt);return;}
  if(e.state==='bound'){defeatEnemy(e);return;}
  e.flash-=dt;e.hpShow=Math.max(0,e.hpShow-dt);e.dmgStack=e.hpShow>3.6?e.dmgStack:0;e.breath-=dt;if(e.breath<=0){e.breath=4+Math.random()*4;e.say=1.2;}if(e.say>0)e.say-=dt;
  const dx=(P.x+P.w/2)-(e.x+e.w/2),dist=Math.abs(dx),same=Math.abs((P.y+P.h)-(e.y+e.h))<30,aggro=e.hpShow>0||e.kind==='red'||e.kind==='burnt'&&dist<90||(e.d.vk==='dog'||e.d.vk==='dogp')&&dist<130||mobSense(e,dist,same,dt);
  e.cd-=dt;
  if(e.boss){updateBoss(e,dt,dx);return;}
  if(e.stun>0){e.stun-=dt;e.vx*=0.85;}
  else if(e.state==='tele'){e.t-=dt;e.vx=0;if(e.t<=0){e.state='leap';e.vx=e.face*170;e.vy=-210;}}
  else if(e.state==='leap'){if(e.onGround&&e.vy>=0){e.state='walk';e.cd=1.8;}}
  else{const chase=aggro&&same&&dist<200&&S.state==='play';e.turnT-=dt;
    if(chase){e.face=sign(dx);e.vx=e.face*e.d.spd*1.6;if(dist<70&&e.cd<=0&&e.onGround){e.state='tele';e.t=0.45;}}
    else{if(e.turnT<=0){e.turnT=2+Math.random()*4;if(Math.random()<0.35){e.idle=1+Math.random();}else e.face=Math.random()<.5?-1:1;}
      if(e.idle>0){e.idle-=dt;e.vx=0;}else e.vx=e.face*e.d.spd;}
    if(e.onGround&&edgeAhead(e)){if(chase)e.vx=0;else{e.face*=-1;e.vx=e.face*e.d.spd;}}}
  e.vy=Math.min(e.vy+1000*dt,440);moveX(e,e.vx*dt);if(e.hitWall&&e.state==='walk')e.face*=-1;moveY(e,e.vy*dt);
  if(e.y>M.rows*TS){e.gone=true;e.dis=0;if(e.sp)e.sp.timer=5;}
  if(overlap(P,e))hurtPlayer(e.d.atk,e.x+e.w/2);}
function updateBoss(e,dt,dx){
  if(!S.bossActive){e.vx=0;e.vy=Math.min(e.vy+1000*dt,440);moveY(e,e.vy*dt);return;}
  switch(e.state){
    case 'walk':e.face=sign(dx);e.vx=e.face*40;if(e.cd<=0){if(e.hp<e.hpMax*0.5&&!e.summoned){e.state='summon';e.t=0.9;e.vx=0;}else if(Math.random()<0.5){e.state='teleC';e.t=0.7;e.vx=0;}else{e.state='teleS';e.t=0.55;e.vx=0;}}break;
    case 'teleC':e.t-=dt;e.vx=0;if(e.t<=0){e.state='charge';e.vx=e.face*270;}break;
    case 'charge':e.vx=e.face*270;if(e.hitWall){e.state='dazed';e.t=1.0;e.vx=0;S.shake=5;}break;
    case 'dazed':e.t-=dt;e.vx=0;if(e.t<=0){e.state='walk';e.cd=1.3;}break;
    case 'teleS':e.t-=dt;e.vx=0;if(e.t<=0){e.state='slam';e.vy=-380;e.vx=clamp(dx*1.1,-200,200);e.air=true;}break;
    case 'slam':if(e.onGround&&e.vy>=0&&e.air){e.air=false;e.state='walk';e.cd=1.7;S.shake=6;for(const d of [-1,1])waves.push({source:e,x:e.x+e.w/2-6+d*24,y:e.y+e.h-10,w:12,h:10,vx:d*150,life:2.2});}break;
    case 'summon':e.t-=dt;e.vx=0;if(e.t<=0){e.summoned=true;e.state='walk';e.cd=1.5;toast('큰 녹틸이 녹틸을 불러냈다');for(const c of [8,34]){const m=mkMob('noct',c,16,null);m.summon=true;m.temp=true;m.hpShow=3;enemies.push(m);}}break;
    default:e.state='walk';}
  if(e.stun>0)e.stun=0;e.vy=Math.min(e.vy+1000*dt,520);moveX(e,e.vx*dt);moveY(e,e.vy*dt);
  if(overlap(P,e))hurtPlayer(e.state==='charge'?e.d.atk*1.4:e.d.atk,e.x+e.w/2);}
function respawnTick(dt){for(const sp of M.spawns){if(sp.timer>0){sp.timer-=dt;if(sp.timer<=0){const alive=enemies.some(e=>e.sp===sp&&!e.gone);
  if(!alive){if(enemies.filter(e=>!e.gone).length>=100){sp.timer=1;continue;}if(Math.abs(P.x-sp.c*TS)<40&&Math.abs(P.y-sp.r*TS)<40){sp.timer=1.5;continue;}const e=mkMob(sp.mob,sp.c,sp.r,sp);e.spawnFx=0.5;enemies.push(e);}}}}
  enemies=enemies.filter(e=>!e.gone||e.dis>0);}

/* ====================== 드롭 ====================== */
function updateDrops(dt){for(const d of drops){d.t+=dt;d.life-=dt;d.pick=Math.max(0,d.pick-dt);if(!d.onGround){d.vy=Math.min(d.vy+800*dt,400);moveX(d,d.vx*dt);moveY(d,d.vy*dt);if(d.onGround){d.vx=0;}}
  if(d.pick<=0&&Math.abs(d.x+5-(P.x+P.w/2))<16&&Math.abs(d.y+5-(P.y+P.h/2))<20){
    if(d.id==='coin'){S.coins+=d.amt;logMsg('광닢을 '+d.amt+'개 얻었다','#ffe08a');d.life=0;}
    else if((S._rq=d.rq||0,addItem(d.id,1))){logMsg((ITEMS[d.id].type==='equip'&&S._lastRoll?enName(S._lastRoll):ITEMS[d.id].name)+'을(를) 얻었다',ITEMS[d.id].type==='equip'?'#a8e0ff':'#f4efe2');d.life=0;if(ITEMS[d.id].type==='equip')hint('equip','장비를 얻었다! '+KT.winInv+' 인벤토리에서 눌러 장착');}
    if(d.life<=0)burst(d.x+5,d.y+5,'#fff2c8',6,50);}}
  drops=drops.filter(d=>d.life>0);}

/* ====================== 대화·퀘스트·상점 ====================== */
function talk(npc,who,lines,choices,after){S.talk={npc,who,lines,i:0,ch:0,choices:choices||null,sel:0,after};S.state='talk';}
const NPCNAME={nel:'넬',bart:'바르트',bran:'브란'};
function npcQuestState(id){for(const qid in QUESTS){const q=QUESTS[qid];if(q.npc!==id)continue;const s=S.quests[qid];
  if(s&&s.st==='on'&&qProgress(qid)>=q.need.n)return {q:qid,mark:'?'};}
  for(const qid in QUESTS){const q=QUESTS[qid];if(q.npc!==id)continue;const s=S.quests[qid];if(!s&&(!q.pre||(S.quests[q.pre]&&S.quests[q.pre].st==='done'))&&(id!=='bran'||S.tagUnlocked))return {q:qid,mark:'!'};}
  for(const qid in QUESTS){const q=QUESTS[qid];if(q.npc===id&&S.quests[qid]&&S.quests[qid].st==='on')return {q:qid,mark:'…'};}return null;}
function npcTalk(id){const n=NPCNAME[id];
  if(id==='bart'){talk('bart',n,['어서 와. 배급소 문은 닫혔어도 잡화는 남았지. 광닢만 있으면 돼.'],[{label:'물건 사고팔기',fn:()=>{S.win='shop';}},{label:'그만두기',fn:()=>{}}]);return;}
  if(id==='bran'&&!S.tagUnlocked){scene([['','녹틸','녹틸: 얼마… 얼마….'],
    ['bran','브란','거둔다.'],
    ['seon','세온','(날카로운 사슬 소리가 어둠을 갈랐다. 쇠사슬이 녹틸을 묶어 재로 흩었다. 남색 띠를 어깨에 두른 추심관이 비탈길 위로 올라섰다.)']],()=>talk('bran',n,['장부원 3급 추심관, 브란. 등롱 등급이다. 이놈들은 네 빛을 추적해 온 거다. 문 안으로 들어가.'],
    [{label:'같이 가요',fn:()=>{S.tagUnlocked=true;calc(C.bran);C.bran.hp=C.bran.st.hpMax;toast('브란이 동료가 됐다 · '+KT.tag+'로 교대',3);
      scene([['seon','세온','등대를 켜야 해요. 할아버지가 쓰러지셨고, 어선단이 돌아오고 있어요. 저도 같이 갈게요.'],
      ['bran','브란','…뒤에 붙어라. 나는 빛을 빌려 쓴 만큼 빚이 쌓인다. 한도를 넘긴 채 오래 두면 이자(덧빛)가 붙지. 거둔 빛은 그때그때 갚는다.']]);}},{label:'나중에',fn:()=>{}}]));return;}
  const qs=npcQuestState(id);
  if(qs&&qs.mark==='?'){const q=QUESTS[qs.q];talk(id,n,[q.done],[{label:'보상 받기',fn:()=>completeQuest(qs.q)}]);return;}
  if(qs&&qs.mark==='!'){const q=QUESTS[qs.q];talk(id,n,[q.start],[{label:'수락',fn:()=>{S.quests[qs.q]={st:'on',n:0};acceptHook(qs.q);S.quests[qs.q].n=qProgress(qs.q);save();toast('퀘스트 「'+q.name+'」 시작 · '+KT.winQuest+' 퀘스트',2.6);}},{label:'거절',fn:()=>{}}]);return;}
  if(id==='nel'){talk(id,n,[qs&&qs.mark==='…'?QUESTS[qs.q].prog:S.lampLit?'새벽이야. 이제 등잔표 없이도 창이 밝아.':'몸조심해. 언덕길은 밤이 길어.'],[{label:'스킬 초기화 (무료)',fn:()=>talk('nel',n,[A().name+'의 스킬을 모두 되돌릴까? 배운 만큼 SP로 돌려줄게.'],[{label:'되돌리기',fn:resetSkills},{label:'그만두기',fn:()=>{}}])},{label:'그냥 인사',fn:()=>{}}]);return;}
  if(qs&&qs.mark==='…'){talk(id,n,[QUESTS[qs.q].prog]);return;}
  talk(id,n,['장부가 맞아야 해가 뜬다. 녹틸은 아직 많다.']);}
function completeQuest(qid){const q=QUESTS[qid];if(!q||!qActive(qid)||qProgress(qid)<q.need.n)return;if(q.need.type==='item'){S.inv.etc[q.need.item]-=q.need.n;if(S.inv.etc[q.need.item]<=0)delete S.inv.etc[q.need.item];}
  S.quests[qid].st='done';S.coins+=q.reward.coin;if(q.reward.sp){for(const id in C)C[id].spFree+=q.reward.sp;logMsg('SP +'+q.reward.sp+' (두 사람 모두)','#c8f0a0');}for(const [id,n] of q.reward.items)addItem(id,n);gainXP(q.reward.xp);
  logMsg('퀘스트 완료 · 광닢 '+q.reward.coin+' · '+q.reward.items.map(([i,n])=>ITEMS[i].name+(n>1?' '+n+'개':'')).join(', '),'#ffe08a');toast('퀘스트 「'+q.name+'」 완료!',2.8);save();}

/* ====================== 창 동작 ====================== */
function equipItem(idx){const id=S.inv.equip[idx],it=ITEMS[iid(id)],ch=A();if(it.who!=='any'&&it.who!==ch.id){toast(it.who==='seon'?'세온만 쓸 수 있다':'브란만 쓸 수 있다');return;}
  const why=gearBlocked(ch,it);if(why){toast(why);return;}
  const old=ch.eq[it.slot];S.inv.equip.splice(idx,1);if(old&&ITEMS[iid(old)].price!==0)S.inv.equip.push(old);else if(old)S.inv.equip.push(old);ch.eq[it.slot]=id;calc(ch);toast(ch.name+' · '+it.name+' 착용');}
function unequip(slot){const ch=A();const id=ch.eq[slot];if(!id)return;if(slot==='weapon'){toast('무기는 다른 무기로 바꿔야 한다');return;}if(S.inv.equip.length>=240){toast('장비 칸이 가득 찼다');return;}
  S.inv.equip.push(id);delete ch.eq[slot];calc(ch);}
function keepResourceRatio(ch,fn){const hp=ch.hp/ch.st.hpMax,L=ch.L/ch.st.Lmax;fn();calc(ch);ch.hp=Math.max(0,hp*ch.st.hpMax);ch.L=Math.max(0,L*ch.st.Lmax);}
function addAP(stat,amount=1){if(!['str','dex','light','health'].includes(stat)||![1,5,10].includes(amount))return;const ch=A();if(ch.apFree<amount){toast('AP가 '+amount+'점 필요하다');return;}
  keepResourceRatio(ch,()=>{ch.ap[stat]+=amount;ch.apFree-=amount;});save();}
function autoAP(){const ch=A(),weights={str:2,dex:1,light:1,health:1},keys=Object.keys(weights);
  keepResourceRatio(ch,()=>{while(ch.apFree>0){const k=keys.reduce((a,b)=>ch.ap[a]/weights[a]<=ch.ap[b]/weights[b]?a:b);ch.ap[k]++;ch.apFree--;}});
  toast('힘 2 : 민첩 1 : 광 1 : 체력 1 비율로 배분');save();}
function resetAP(){const ch=A();keepResourceRatio(ch,()=>{ch.apFree+=Object.values(ch.ap).reduce((a,b)=>a+b,0);ch.ap={str:0,dex:0,light:0,health:0};});
  toast('무료 초기화 · AP 반환 · 조건 미달 장비는 효과 비활성',4);save();}
function buy(id){const it=ITEMS[id];if(S.coins<it.price){toast('광닢이 모자라다');return;}if(!addItem(id,1))return;S.coins-=it.price;logMsg(it.name+' 구입 · 광닢 -'+it.price,'#ffe08a');}
function equipmentSalePrice(id){
  const it=ITEMS[iid(id)];
  if(it.starter)return S.lv>=10?1:0;
  if(it.price===0)return 0;
  const base=Math.max(1,Math.round((it.price||100)*0.25*(1+0.1*ien(id))));
  // 상점 목록, 판매 확인, 지급과 기록에 같은 옵션 할증을 쓴다.
  return base+Math.round(base*0.5*(id.q||0));
}
function sellEquip(idx){const id=S.inv.equip[idx],v=equipmentSalePrice(id);if(!v)return;S.inv.equip.splice(idx,1);S.coins+=v;logMsg(enName(id)+' 판매 · 광닢 +'+v,'#ffe08a');}
function sellEtc(id){const it=ITEMS[id];const n=S.inv.etc[id];if(!n)return;const v=it.sell*n;delete S.inv.etc[id];S.coins+=v;logMsg(it.name+' '+n+'개 판매 · 광닢 +'+v,'#ffe08a');}

/* ====================== 저장 ====================== */
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify({map:S.map,visitedVillages:S.visitedVillages,bright:S.brightT,H:S.H,lv:S.lv,xp:S.xp,coins:S.coins,inv:S.inv,torches:S.torches,
  boss:S.bossDone,lamp:S.lampLit,c4:S.c4,c5:S.c5,c6:S.c6,c7:S.c7,c8:S.c8,chs:S.ch,clear:!!S.gameClear,tag:S.tagUnlocked,quests:S.quests,hints:S.hints,cur:P.cur,
  ch:Object.fromEntries(['seon','bran'].map(id=>{const c=C[id];return [id,{spVersion:c.spVersion,statVersion:c.statVersion,statRespec:c.statRespec,ap:c.ap,apFree:c.apFree,spFree:c.spFree,sk:c.sk,keys:c.keys,eq:c.eq,hp:c.hp,L:c.L,D:c.D}];}))}));}catch(_){}refreshLoad();}
function loadData(){try{const s=localStorage.getItem(SAVE_KEY);return s?JSON.parse(s):null;}catch(_){return null;}}
function refreshLoad(){const b=document.getElementById('b-load');if(b)b.hidden=!loadData();}
function continueGame(){const d=loadData();if(!d){newGame();return;}reset();
  Object.assign(S,{visitedVillages:d.visitedVillages||{town:true},bright:d.bright,brightT:d.bright,H:d.H,lv:d.lv,xp:d.xp,coins:d.coins,inv:d.inv,torches:d.torches,bossDone:d.boss,lampLit:d.lamp,c4:Object.assign(newC4(),d.c4||{},{carry:false,inShade:false}),c5:Object.assign(newC5(),d.c5||{}),c6:Object.assign(newC6(),d.c6||{},{serafin:false,branBridge:false}),c7:Object.assign(newC7(),d.c7||{}),c8:Object.assign(newC8(),d.c8||{},{sus:0}),ch:d.chs||recoverChs(d),gameClear:!!d.clear,tagUnlocked:d.tag,quests:d.quests,hints:d.hints||{}});
  let statsMigrated=false;for(const id of ['seon','bran']){Object.assign(C[id],d.ch[id]);C[id].spVersion=d.ch[id].spVersion||1;migrateSkillPoints(C[id]);repairSkillTree(C[id]);C[id].statVersion=d.ch[id].statVersion||1;statsMigrated=migrateStats(C[id])||statsMigrated;C[id].buf={};if(!C[id].keys)C[id].keys={A:id==='seon'?'lamp':'chain',S:null,X:null,C:null};}for(const id in C){const hp=C[id].hp;calc(C[id]);C[id].hp=Math.max(1,Math.min(hp,C[id].st.hpMax));}
  if(S.c5.started&&!S.c5.done){S.c5=newC5();d.map='hilltop';}if(S.c6.stage==='night'&&!S.c6.done)S.c6.sceneDone=false;P.cur=d.cur;loadMap(d.map==='shade'||d.map==='kingin'?'hilltop':d.map,null);if(S.c4.stage==='mia'&&d.map==='shade')P.x=12*TS;S.state='play';if(statsMigrated){toast('능력치 개편: INT·LUK AP 반환 · '+KT.winStat+'에서 체력·광에 재투자하세요',6);S.statsMigrated=true;}else toast('이어서 합니다');}

function hpPick(){const u=S.inv.use;return u.hp1?'hp1':u.hp2?'hp2':u.reedtea?'reedtea':'hp1';}
