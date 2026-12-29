/* 요람섬 레이드 · 매듭 넷. 빈 요람 세 자리(처음·녹스·아르타)와 홀 가운데에 걸린 옛 빛이 각자 다른 모습으로 남았다.
   보스 판정·보상·저장은 p9zu_raid 그대로 쓰고, 이 파일은 고르기·외형·고유 패턴만 더한다. */
const RAID_BOSSES=[
  {k:'knot',el:'bind',hk:.94,name:'순환의 고임 · 열린 매듭',where:'홀 가운데',
    say:'세 세계를 도는 빛이 한 자리에서 엉켰다. 붙잡은 손이 너무 많아 고리가 닫히지 못한 거다.',hint:'붉게 빛나는 바닥을 피하세요 · 고리가 갈라지면 실이 휘감긴다'},
  {k:'ledger',el:'ink',name:'처음의 원본 장부 · 빚의 첫 쪽',where:'처음의 자리',
    say:'처음 빌려준 자의 장부가 아직 첫 쪽을 펴 두고 있다. 건넨 빛을 빚으로 적은 그 줄이 지워지지 않는다.',hint:'도장 그림자가 진 칸에서 벗어나세요 · 쏟아지는 여백 나방을 정리하세요'},
  {k:'mask',el:'sun',hk:.93,name:'녹스의 빌린 얼굴 · 막 없는 무대',where:'녹스의 자리',
    say:'녹스의 무대는 막이 내리지 않았다. 빌린 얼굴이 아직 관객을 찾고 있어. 빛 밖에 서 있으면 그림자로 셈해진다.',hint:'무대가 어두워지면 조명 원 안으로 들어가세요'},
  {k:'gear',el:'shock',hk:.95,name:'셈틀의 심장 · 거꾸로 도는 톱니',where:'아르타의 자리',
    say:'카논의 셈틀에서 떨어져 나온 톱니가 요람에 박혀 거꾸로 돈다. 빚을 세던 소리가 아직 멈추지 않았다.',hint:'바닥을 굴러오는 톱니를 뛰어넘으세요 · 심장이 당기면 반대로 버티세요'}];
const RAID_BY=Object.fromEntries(RAID_BOSSES.map(b=>[b.k,b]));
defMob('raid_page',{name:'빚의 여백 나방',lv:100,hp:9000,atk:150,xp:0,coin:[0,0],vk:'paperw',bw:22,bh:16,spd:90,fly:true,drops:[]});
defMob('raid_shade',{name:'무대 뒤 그림자',lv:100,hp:11000,atk:160,xp:0,coin:[0,0],vk:'shadeink',s:1.3,spd:60,drops:[]});
/* 이번 주 매듭은 주마다 돌고, 고람에게 말하면 다른 매듭으로 바꿀 수 있다 */
function raidWeekBoss(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return RAID_BOSSES[Math.floor(d.getTime()/604800000)%RAID_BOSSES.length].k;}
/* 고람에게 고른 매듭은 그 주에만 걸린다 — 주가 바뀌면 다시 이번 주 매듭으로 돈다 (예전 저장의 pickWeek 없는 고름도 순환으로 돌아감) */
function raidPick(){const R=raidState();return RAID_BY[R.pick]&&R.pickWeek===raidWeek()?R.pick:raidWeekBoss();}
let raidFx={stamps:[],cogs:[],lights:null,dark:0,pull:0,lash:null,t:0};
function raidFxReset(){raidFx={stamps:[],cogs:[],lights:null,dark:0,pull:0,lash:null,t:0,next:3,next2:6};}
raidFxReset();
{const _sp=raidSpawn;raidSpawn=function(){const b=RAID_BY[raidPick()];MOBS[RAID_ID].name=b.name;raidFxReset();_sp();const e=raidRun.boss;if(!e)return;e.rb=b.k;
  /* 졸개도 보스를 따라 자란다 — 같은 레벨 일반 몬스터쯤 */
  for(const [id,hk,ak] of [['raid_page',.004,.45],['raid_shade',.006,.5]]){const m=MOBS[id];m.lv=e.d.lv;m.hp=Math.round(e.hpMax*hk);m.atk=Math.round(e.d.atk*ak);}
  /* 원소가 저마다 달라 약점 · 내성만큼 처치 시간이 갈린다: hk 로 넷을 다시 약 7분에 맞춘다 */
  e.hpMax=e.hp=Math.round(e.hpMax*(b.hk||1));e.d=Object.assign({},e.d,{element:b.el,hp:e.hpMax});
  if(b.k==='mask'){e.d=Object.assign({},e.d,{charge:0});}
  if(b.k==='gear'){e.d=Object.assign({},e.d,{spd:26});}
  toast(b.name+' · '+b.hint,3.4);};}
{const _ld=loadMap;loadMap=function(id,from){_ld(id,from);if(id!=='raid_circuit')raidFxReset();};}
/* 고람: 지금 걸린 매듭 + 바꾸기 */
{const _tk=npcTalk;npcTalk=function(id){if(M.id!=='raid_cradle'||id!=='goram')return _tk(id);
  raidClaim();const R=raidState(),weekly=R.week===raidWeek(),cur=RAID_BY[raidPick()],wk=RAID_BY[raidWeekBoss()];
  const others=RAID_BOSSES.filter(b=>b.k!==cur.k);
  talk('goram','고람',[
    '해가 다시 도는데, 요람섬의 빈 자리 셋에 아직 옛 빛이 걸려 있다. 누군가 해를 훔친 게 아니다. 너무 오래 붙잡힌 매듭이다.',
    '이번 주에 가장 세게 울리는 건 '+wk.where+'의 「'+wk.name+'」이다. 하지만 어느 매듭이든 풀면 같은 값을 쳐 주마.',
    '지금 홀에 걸린 매듭: 「'+cur.name+'」 ('+cur.where+'). '+cur.say,
    '돌기둥 셋의 빛을 건드린 뒤 홀로 들어가라. '+cur.hint+'.',
    '매듭은 세 번 버틴다. 남은 힘이 셋 중 둘, 셋 중 하나가 될 때마다 모습이 바뀌고 새 공격을 꺼낸다. 바뀌는 동안에는 때려도 소용없으니 숨을 골라라.',
    '완료 '+R.clears+'회 · 이번 주 추가 보상 '+(weekly?'수령 완료':'받을 수 있음')+(R.best?' · 최단 '+R.best+'초':'')+' · 다른 매듭으로 바꾸려면 고르세요 (이번 주만 · Esc는 그대로)'],
    others.map(b=>b.k===wk.k?{label:'이번 주 매듭으로 · '+b.name.split(' · ')[0],fn:()=>{R.pick=null;R.pickWeek=null;save();toast('홀에 이번 주 매듭이 다시 걸렸다 · '+b.name,2.6);}}
      :{label:b.name.split(' · ')[0],fn:()=>{R.pick=b.k;R.pickWeek=raidWeek();save();toast('이번 주 홀에 걸린 매듭이 바뀌었다 · '+b.name+' (다음 주엔 다시 돈다)',2.6);}}));};}
/* ── 고유 패턴 ── */
function raidHit(x0,x1,dmg){const cx=P.x+P.w/2;if(cx>x0&&cx<x1)hurtPlayer(dmg,(x0+x1)/2,true);}
const RAID_FLOOR=21*TS;
REG_TICKS.push(dt=>{if(M.id!=='raid_circuit'||S.state!=='play')return;const e=raidRun.boss;if(!e||e.gone||!e.rb)return;
  const F=raidFx,ph=raidRun.phase||1,atk=e.d.atk,k=e.rb;F.t+=dt;
  if(k!=='knot'){raidRun.lastWarn=raidRun.clock;/* 바닥 경고는 열린 매듭만 */
    for(const o of toasts)if(/고리 · 바닥의 빛|바닥에 빛이 모인다/.test(o.t))o.t=o.t.replace(/ · 바닥의 빛을 피하세요| · 바닥에 빛이 모인다.*/,'').replace('바닥에 빛이 모인다 · 옆으로 피하세요','');
    for(let i=toasts.length-1;i>=0;i--)if(!toasts[i].t)toasts.splice(i,1);
    }
  if(e.rbShift>0)return;
  /* 도장(장부): 그림자 1.1초 뒤에 내려찍는다 */
  for(const s of F.stamps){s.t-=dt;if(s.t<=0&&!s.hit){s.hit=true;s.fall=.25;raidHit(s.x-s.w/2,s.x+s.w/2,atk*.8);S.shake=Math.max(S.shake,3);burst(s.x,RAID_FLOOR-4,'#c8343a',10,60);}if(s.hit)s.fall-=dt;}
  F.stamps=F.stamps.filter(s=>!s.hit||s.fall>0);
  /* 톱니(셈틀): 바닥을 굴러온다 — 뛰어넘기 */
  for(const c of F.cogs){c.x+=c.vx*dt;c.a+=c.vx*dt/9;const hb={x:c.x-9,y:RAID_FLOOR-18,w:18,h:18};if(!c.hit&&overlap(P,hb)){c.hit=true;hurtPlayer(atk*.7,c.x);}}
  F.cogs=F.cogs.filter(c=>c.x>-40&&c.x<M.cols*TS+40);
  if(!raidBusy(e)){F.next-=dt;F.next2-=dt;}/* 특수 · 원소 공격을 쓰는 동안에는 새 패턴을 겹치지 않는다 */
  if(k==='knot'){/* 실 휘감기: 3페이즈부터 보스 쪽으로 끌어당기는 실 */
    if(ph>=2&&F.next2<=0){F.next2=ph===3?7:10;F.lash={t:1.6};toast('고리가 갈라진다 · 실이 당긴다',1.3);}
    if(F.lash){F.lash.t-=dt;const dir=Math.sign(e.x+e.w/2-P.x-P.w/2);if(Math.abs(e.x+e.w/2-P.x-P.w/2)>30)moveX(P,dir*70*dt);if(F.lash.t<=0)F.lash=null;}}
  else if(k==='ledger'){
    if(F.next<=0){F.next=ph===3?2.6:ph===2?3.4:4.4;const n=ph===3?3:2,base=P.x+P.w/2;
      for(let i=0;i<n;i++){const x=Math.max(4*TS,Math.min((M.cols-4)*TS,base+(i-(n-1)/2)*5.5*TS+(i?0:(Math.random()-.5)*TS)));F.stamps.push({x,w:4*TS,t:1.1,T:1.1});}
      toast('장부가 도장을 든다',1);}
    if(F.next2<=0){F.next2=ph===3?9:13;/* 긴 싸움에 쌓이지 않게 한 번에 넷까지 */
      if(enemies.filter(o=>o.kind==='raid_page'&&!o.gone).length<=2)for(const off of [-70,70]){const a=mkMob('raid_page',Math.floor((e.x+e.w/2+off)/TS),15,null);a.temp=true;a.noReward=true;a.hpShow=3;enemies.push(a);}toast('첫 쪽에서 여백이 떨어져 나온다',1.4);}}
  else if(k==='mask'){
    if(!F.lights&&F.next<=0){const xs=[];const n=ph===3?1:2;for(let i=0;i<n;i++)xs.push((8+Math.random()*(M.cols-16))*TS);F.lights={xs,r:ph===3?42:48,t:2.2,on:4.2};toast('조명이 꺼진다 · 빛 안으로 들어가세요',1.6);}
    if(F.lights){const L=F.lights;L.t-=dt;F.dark=Math.min(1,F.dark+dt*2);
      if(L.t<=0){L.on-=dt;L.tick=(L.tick||0)-dt;if(L.tick<=0){L.tick=.7;const cx=P.x+P.w/2;if(!L.xs.some(x=>Math.abs(x-cx)<L.r))hurtPlayer(atk*.45,cx,true);}
        if(L.on<=0){F.lights=null;F.next=ph===3?7:ph===2?9:11;}}}
    else F.dark=Math.max(0,F.dark-dt*1.5);
    if(F.next2<=0){F.next2=ph===3?6:9;/* 무대 반대편으로 순간 이동 */
      const to=P.x+P.w/2<M.cols*TS/2?P.x+150:P.x-150;burst(e.x+e.w/2,e.y+e.h/2,'#e8e0f0',16,70);e.x=Math.max(3*TS,Math.min((M.cols-3)*TS-e.w,to));e.state='walk';e.cd=1;burst(e.x+e.w/2,e.y+e.h/2,'#e8e0f0',16,70);
      if(ph>=2&&!enemies.some(o=>o.kind==='raid_shade'&&!o.gone)){const a=mkMob('raid_shade',Math.floor((P.x-60)/TS),20,null);a.temp=true;a.noReward=true;a.hpShow=3;enemies.push(a);}}}
  else if(k==='gear'){
    if(F.next<=0){F.next=ph===3?2.4:ph===2?3.2:4.2;const sides=ph===3&&Math.random()<.5?[-1,1]:[Math.random()<.5?-1:1];
      for(const s of sides)F.cogs.push({x:s<0?S.cam.x-20:S.cam.x+W+20,vx:-s*(ph===3?170:140),a:0});toast('톱니가 굴러온다 · 뛰어넘으세요',.9);}
    if(ph>=2&&F.next2<=0){F.next2=ph===3?8:11;F.pull=1.8;toast('심장이 거꾸로 돈다 · 끌려가지 마세요',1.4);}
    if(F.pull>0){F.pull-=dt;const dir=Math.sign(e.x+e.w/2-P.x-P.w/2);if(Math.abs(e.x+e.w/2-P.x-P.w/2)>24)moveX(P,dir*85*dt);
      if(Math.abs(e.x+e.w/2-P.x-P.w/2)<e.w/2+14&&!F.pullHit){F.pullHit=true;hurtPlayer(atk*.6,e.x+e.w/2);}if(F.pull<=0)F.pullHit=false;}}
});
/* ── 외형 ── */
function raidPx(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
function raidDrawKnot(e,cx,by,t,fl){/* 세 갈래 빛실이 엉킨 고리, 가운데 어두운 고임 */
  const cy=by-34,R=28,ph=raidRun.phase||1;g.save();g.lineCap='round';
  if(ph>=2){/* 갈라진 바깥 고리: 2페이즈 두 토막, 3페이즈 네 토막 */const n=ph===3?4:2;g.lineWidth=ph===3?4:3;for(let i=0;i<n;i++){const a=t*(ph===3?-1:1)+i*6.283/n;g.strokeStyle=fl?'#fff':ph===3?'#ff6a5a':'#b8a0e8';g.beginPath();g.arc(cx,cy,R+13,a,a+(ph===3?.9:2.2));g.stroke();}}
  for(let s=0;s<3;s++){const col=fl?'#ffffff':['#ffd88a','#b8a0e8','#8fe0e8'][s];g.strokeStyle=col;g.lineWidth=3;g.beginPath();
    for(let i=0;i<=48;i++){const a=i/48*6.283,r=R+Math.sin(a*3+t*2+s*2.1)*5,x=cx+Math.cos(a+t*.4*(s%2?-1:1))*r,y=cy+Math.sin(a+t*.4*(s%2?-1:1))*r*.82;i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  /* 끊긴 고리 틈 */
  const gap=t*.9;g.strokeStyle='rgba(20,12,30,0.9)';g.lineWidth=6;g.beginPath();g.arc(cx,cy,R,gap,gap+.45);g.stroke();
  const gr=g.createRadialGradient(cx,cy,2,cx,cy,18);gr.addColorStop(0,fl?'#fff':ph===3?'#d8303a':'#3a2450');gr.addColorStop(1,'rgba(20,10,30,0.95)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,17,0,7);g.fill();
  /* 매듭 눈 */
  g.fillStyle='#ffe7a8';g.beginPath();g.ellipse(cx+(e.face>0?3:-3),cy-1,5,3+Math.sin(t*3)*1,0,0,7);g.fill();raidPx(cx+(e.face>0?3:-3)-1,cy-2,2,3,'#3a1a10');
  /* 바닥으로 늘어진 실 */
  for(let i=-2;i<=2;i++){g.strokeStyle=['#ffd88a','#b8a0e8','#8fe0e8'][(i+3)%3];g.lineWidth=1.5;g.beginPath();g.moveTo(cx+i*8,cy+R*.7);g.quadraticCurveTo(cx+i*12+Math.sin(t*2+i)*4,by-8,cx+i*15,by);g.stroke();}
  g.restore();}
function raidDrawLedger(e,cx,by,t,fl){/* 펼친 거대한 장부, 첫 쪽 붉은 도장, 흩날리는 쪽 */
  const ph=raidRun.phase||1,cy=by-30-(ph-1)*5+Math.sin(t*1.6)*3,W2=34,H2=26;g.save();
  if(ph===3){/* 붉게 타는 테두리 */for(let i=0;i<11;i++){const x=cx-W2-2+i*7,h=9+Math.sin(t*3+i*2.3)*5;g.fillStyle=i%2?'#ff7a3a':'#c8343a';g.beginPath();g.moveTo(x-4,cy-H2/2);g.lineTo(x,cy-H2/2-h);g.lineTo(x+4,cy-H2/2);g.fill();}}
  g.fillStyle='rgba(0,0,0,0.25)';g.beginPath();g.ellipse(cx,by-1,30,3,0,0,7);g.fill();
  /* 표지 */
  raidPx(cx-W2-3,cy-H2/2-3,W2*2+6,H2+8,fl?'#fff':'#4a2a1a');raidPx(cx-W2-3,cy+H2/2+1,W2*2+6,3,'#2a160c');
  /* 두 쪽 */
  for(const s of [-1,1]){const x0=s<0?cx-W2:cx+1;g.fillStyle=fl?'#fff':'#efe4c8';g.beginPath();g.moveTo(x0,cy-H2/2);g.lineTo(x0+W2-1,cy-H2/2+(s<0?3:0));g.lineTo(x0+W2-1,cy+H2/2);g.lineTo(x0,cy+H2/2-(s<0?0:3));g.fill();
    for(let i=0;i<6;i++)raidPx(x0+4,cy-H2/2+5+i*3.6,W2-9-(i%3)*4,1,'#8a6a4a');}
  raidPx(cx-1,cy-H2/2,2,H2,'#6a4a2a');
  /* 첫 줄: 지워지지 않는 붉은 줄 */
  raidPx(cx-W2+4,cy-H2/2+5,W2-8,2,'#c8343a');
  /* 도장 */
  g.fillStyle='rgba(200,52,58,0.85)';g.beginPath();g.arc(cx+W2/2+1,cy+3,7,0,7);g.fill();raidPx(cx+W2/2-3,cy+1,8,1,'#ffd0c0');raidPx(cx+W2/2-1,cy-2,1,9,'#ffd0c0');
  if(ph>=2){/* 쪽마다 번진 붉은 줄과 도장 */for(let i=0;i<ph;i++)raidPx(cx-W2+4,cy-H2/2+11+i*5,W2-10,2,'#c8343a');g.fillStyle='#c8343a';g.beginPath();g.arc(cx-W2/2,cy+7,5,0,7);g.fill();}
  /* 날리는 쪽 */
  for(let i=0;i<3+ph*2;i++){const a=t*1.3+i*1.26,x=cx+Math.cos(a)*(46+i*3),y=cy-8+Math.sin(a*1.4)*20;g.save();g.translate(x,y);g.rotate(Math.sin(a*2)*.6);raidPx(-4,-3,8,6,'#f6eedc');raidPx(-3,-1,6,1,'#a88a6a');g.restore();}
  /* 아래로 흐르는 잉크 */
  for(let i=0;i<4;i++){const x=cx-20+i*13,l=8+((t*20+i*7)%14);raidPx(x,cy+H2/2+4,2,l,'#2a1830');}
  g.restore();}
function raidDrawMask(e,cx,by,t,fl){/* 하얀 가면 + 검은 망토 + 금 간 자국, 무대 커튼 */
  const ph=raidRun.phase||1,cy=by-46+Math.sin(t*2)*4;g.save();
  if(ph>=2)for(let i=0;i<(ph===3?4:2);i++){/* 뒤에서 맴도는 다른 얼굴 */const a=t+i*6.283/(ph===3?4:2),x=cx+Math.cos(a)*36,y=cy-8+Math.sin(a)*15;g.fillStyle=ph===3?'#c8a0a8':'#cfc8d8';g.beginPath();g.ellipse(x,y,7,9,0,0,7);g.fill();raidPx(x-4,y-3,3,2,'#0a0810');raidPx(x+1,y-3,3,2,'#0a0810');raidPx(x-2,y+3,4,1,'#0a0810');}
  /* 망토 */
  g.fillStyle=fl?'#fff':'#14101c';g.beginPath();g.moveTo(cx-14,cy+6);for(let i=0;i<=8;i++){const x=cx-30+i*7.5,y=by-2+Math.sin(t*4+i)*3;g.lineTo(x,y);}g.lineTo(cx+14,cy+6);g.fill();
  g.strokeStyle='#5a2a3a';g.lineWidth=1;for(let i=0;i<4;i++){g.beginPath();g.moveTo(cx-8+i*5,cy+10);g.lineTo(cx-18+i*12,by-4);g.stroke();}
  /* 커튼 조각 */
  for(const s of [-1,1]){g.fillStyle='#7a1a2a';g.beginPath();g.moveTo(cx+s*22,cy-26);g.quadraticCurveTo(cx+s*40,cy-6+Math.sin(t*2)*3,cx+s*30,cy+18);g.lineTo(cx+s*24,cy+12);g.quadraticCurveTo(cx+s*30,cy-6,cx+s*16,cy-22);g.fill();raidPx(cx+s*22-(s<0?0:14),cy-28,14,3,'#c8a050');}
  /* 가면 */
  g.fillStyle=fl?'#fff':'#f2eee6';g.beginPath();g.ellipse(cx,cy-6,14,18,0,0,7);g.fill();
  g.fillStyle='#d8d0c4';g.beginPath();g.ellipse(cx+4,cy-2,8,13,0,0,7);g.fill();
  /* 눈구멍 · 웃는 입 (빌린 얼굴) */
  g.fillStyle='#0a0810';g.beginPath();g.ellipse(cx-5,cy-10,3.5,2.2,-.3,0,7);g.ellipse(cx+5,cy-10,3.5,2.2,.3,0,7);g.fill();
  g.strokeStyle='#0a0810';g.lineWidth=1.5;g.beginPath();g.arc(cx,cy+1,6,.2,2.9);g.stroke();
  /* 금 간 자국 */
  g.strokeStyle='#c8a050';g.lineWidth=1;g.beginPath();g.moveTo(cx+2,cy-24);g.lineTo(cx-1,cy-14);g.lineTo(cx+3,cy-6);g.lineTo(cx,cy+6);g.stroke();
  if(ph===3){/* 반이 깨져 나간 가면: 안쪽은 어둠과 붉은 눈 */g.fillStyle='#14101c';g.beginPath();g.moveTo(cx+1,cy-25);g.lineTo(cx-2,cy-12);g.lineTo(cx+4,cy-5);g.lineTo(cx,cy+4);g.lineTo(cx+3,cy+13);g.lineTo(cx+15,cy+4);g.lineTo(cx+15,cy-18);g.fill();raidPx(cx+5,cy-12,5,4,'#ff3a4a');raidPx(cx+6,cy-11,2,2,'#ffe0c0');}
  /* 눈빛 */
  const blink=Math.sin(t*1.7)>.95;if(!blink){raidPx(cx-6,cy-11,2,2,'#ff8a9a');raidPx(cx+4,cy-11,2,2,'#ff8a9a');}
  g.restore();}
function raidDrawGear(e,cx,by,t,fl){/* 쇠 몸통에 박힌 거꾸로 도는 큰 톱니, 셈 눈금 */
  const ph=raidRun.phase||1,cy=by-30,R=24,a=-t*(ph===3?3:ph===2?2:1);g.save();
  if(ph>=2)for(const d of ph===3?[-1,1,0]:[-1,1]){/* 맞물려 도는 작은 톱니 */const x=cx+d*35,y=d?cy-14:cy-40;g.save();g.translate(x,y);g.rotate(-a*2+d);g.fillStyle=ph===3?'#a8452e':'#5a5a68';for(let i=0;i<8;i++){g.save();g.rotate(i/8*6.283);g.fillRect(-2,-13,4,5);g.restore();}g.beginPath();g.arc(0,0,10,0,7);g.fill();g.fillStyle='#e0d8c0';g.beginPath();g.arc(0,0,4,0,7);g.fill();g.restore();}
  g.fillStyle='rgba(0,0,0,0.3)';g.beginPath();g.ellipse(cx,by-1,32,3,0,0,7);g.fill();
  /* 다리 받침 */
  raidPx(cx-30,by-12,14,12,'#3a3a44');raidPx(cx+16,by-12,14,12,'#3a3a44');raidPx(cx-28,by-12,10,2,'#6a6a78');raidPx(cx+18,by-12,10,2,'#6a6a78');
  /* 톱니 */
  g.save();g.translate(cx,cy);g.rotate(a);g.fillStyle=fl?'#fff':ph===3?'#c8482e':'#5a5a68';
  for(let i=0;i<12;i++){g.save();g.rotate(i/12*6.283);g.fillRect(-3.5,-R-6,7,8);g.restore();}
  g.beginPath();g.arc(0,0,R,0,7);g.fill();g.fillStyle=ph===3?'#b87a5a':'#8a8a98';g.beginPath();g.arc(0,0,R-4,0,7);g.fill();
  g.fillStyle='#3a3a46';for(let i=0;i<6;i++){g.save();g.rotate(i/6*6.283);g.fillRect(-2,-R+6,4,8);g.restore();}
  /* 셈 눈금 */
  g.fillStyle='#e0d8c0';for(let i=0;i<24;i++){g.save();g.rotate(i/24*6.283);g.fillRect(-.5,-R+1,1,i%6?2:4);g.restore();}
  g.restore();
  /* 심장: 붉은 빛 */
  const p=.6+Math.sin(t*5)*.4,gr=g.createRadialGradient(cx,cy,1,cx,cy,10);gr.addColorStop(0,`rgba(255,${120+p*80},90,1)`);gr.addColorStop(1,'rgba(120,30,30,0.9)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,7+ph*2,0,7);g.fill();
  /* 거꾸로 화살표 */
  g.strokeStyle='#ffd25a';g.lineWidth=1.5;g.beginPath();g.arc(cx,cy,R+10,-1.9-t*.9,-1.1-t*.9);g.stroke();
  g.restore();}
const RAID_DRAW={knot:raidDrawKnot,ledger:raidDrawLedger,mask:raidDrawMask,gear:raidDrawGear};
{const _dm=drawMob;drawMob=function(e,cam){if(!e.rb||!RAID_DRAW[e.rb])return _dm(e,cam);
  let a=1;if(e.gone)a=Math.max(0,e.dis/0.6);if(e.spawnFx>0)a=1-e.spawnFx/0.5;g.globalAlpha=a;
  let cx=e.x+e.w/2-cam.x;const by=e.y+e.h-cam.y+1;if(e.state==='tele'||e.state==='teleC'||e.state==='teleS'||e.state==='teleP')cx+=Math.round(Math.sin(S.time*60));
  RAID_DRAW[e.rb](e,cx,by,S.time,e.flash>0);g.globalAlpha=1;};}
/* 도장 그림자 · 톱니 · 조명 · 실 */
{const _rw=renderWorld;renderWorld=function(){_rw();if(M.id!=='raid_circuit')return;const cam=S.cam,F=raidFx,y=RAID_FLOOR-cam.y;
  for(const s of F.stamps){const x=s.x-cam.x;if(!s.hit){const p=1-s.t/s.T;g.fillStyle=`rgba(200,52,58,${.18+.25*p})`;g.fillRect(Math.round(x-s.w/2),Math.round(y-4),s.w,4);
      g.fillStyle='rgba(40,20,20,0.35)';g.beginPath();g.ellipse(x,y-1,s.w/2*p,3,0,0,7);g.fill();
      const sy=y-90+p*40;raidPx(x-9,sy,18,12,'#3a2a1a');raidPx(x-13,sy+12,26,6,'#c8343a');raidPx(x-11,sy+13,22,2,'#ff8a7a');}
    else{const sy=y-18;raidPx(x-13,sy,26,14,'#3a2a1a');raidPx(x-s.w/2,y-4,s.w,4,'#c8343a');}}
  for(const c of F.cogs){const x=c.x-cam.x,cy=y-9;g.save();g.translate(x,cy);g.rotate(c.a);g.fillStyle='#6a6a78';for(let i=0;i<8;i++){g.save();g.rotate(i/8*6.283);g.fillRect(-2,-11,4,4);g.restore();}
    g.beginPath();g.arc(0,0,8,0,7);g.fill();g.fillStyle='#a8a8b8';g.beginPath();g.arc(0,0,5,0,7);g.fill();g.fillStyle='#3a3a46';g.fillRect(-1,-1,2,2);g.restore();}
  const e=raidRun.boss;
  if((F.lash||F.pull>0)&&e&&!e.gone){const x0=e.x+e.w/2-cam.x,y0=e.y+e.h/2-cam.y,x1=P.x+P.w/2-cam.x,y1=P.y+P.h/2-cam.y;g.strokeStyle=F.lash?'rgba(255,216,138,0.8)':'rgba(255,120,90,0.7)';g.lineWidth=1.5;
    g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2,Math.min(y0,y1)-20+Math.sin(S.time*20)*4,x1,y1);g.stroke();g.lineWidth=1;}
  if(F.dark>0){const L=F.lights;g.save();g.fillStyle=`rgba(4,2,10,${.72*F.dark})`;g.beginPath();g.rect(0,0,W,H);
    if(L)for(const lx of L.xs){g.moveTo(lx-cam.x+L.r,y-30);g.ellipse(lx-cam.x,y-30,L.r,60,0,0,7,true);}g.fill('evenodd');
    if(L)for(const lx of L.xs){const X=lx-cam.x,on=L.t<=0;g.fillStyle=on?'rgba(255,240,190,0.16)':'rgba(255,240,190,0.08)';g.beginPath();g.moveTo(X-6,0);g.lineTo(X+6,0);g.lineTo(X+L.r,y);g.lineTo(X-L.r,y);g.fill();
      g.strokeStyle=on?'rgba(255,230,160,0.8)':`rgba(255,230,160,${.3+.3*Math.sin(S.time*10)})`;g.beginPath();g.ellipse(X,y-1,L.r,4,0,0,7);g.stroke();}
    g.restore();}};}
{const _hud=drawCh4HUD;drawCh4HUD=function(){_hud();if(M.id==='raid_cradle'){const b=RAID_BY[raidPick()];txt('홀에 걸린 매듭 · '+b.name,UW/2,90,12,'#e8d8ff','center','700');}
  else if(M.id==='raid_circuit'&&raidRun.boss&&raidRun.boss.rb)txt(raidPhaseLabel(raidRun.boss),UW/2,90,12,'#e8d8ff','center','700');};}
