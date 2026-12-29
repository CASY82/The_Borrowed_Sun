/* ===== 1탄 요람섬 레이드 보스 넷의 1 · 2 · 3페이즈 (2026-12-29 사용자 요청) =====
   예전 페이즈는 원래 패턴이 조금 빨라질 뿐이었다. 이제 체력 2/3 · 1/3 에서
     · 전환(raidShift): 체력이 그 자리에 멈추고, 보스가 홀 가운데로 돌아가 2.6초 동안 모습을 바꾼다. 그동안은 서로 피해가 없다.
       한 방이 아무리 세도 페이즈를 건너뛰지 못한다(defeatEnemy 도 여기서 막는다).
     · 특수 공격이 하나씩 는다: n페이즈 = ACTS[보스] 의 앞 n 개를 돌려 쓰고, 새로 얻은 것부터 쓴다.
     · 원소 공격(공용 ELATK)과 특수 공격의 간격이 짧아진다(GAP).
   p9zw_raid_bosses 의 원래 패턴은 그대로 돌고, 특수 · 원소 공격을 쓰는 동안만 쉰다. */
const RAID_PHASE={
 knot:[['엉킨 고리','실이 뻗는 길에서 벗어나세요'],['갈라진 고리','퍼졌다가 돌아오는 고리를 두 번 뛰어넘으세요'],['풀리는 매듭','도는 실에서 멀어지거나 대시로 지나가세요']],
 ledger:[['펼친 첫 쪽','날아간 쪽은 되돌아온다'],['번지는 빚','도장이 찍히지 않는 빈칸으로 옮기세요'],['전부 청구','큰 도장을 피하고 바닥 물결을 뛰어넘으세요']],
 mask:[['빌린 얼굴','얼굴이 덮치기 전에 옆으로 비키세요'],['내려오는 막','초록빛 틈으로 들어가세요'],['깨진 가면','사라지면 멈추지 말고 움직이세요']],
 gear:[['거꾸로 도는 톱니','튀는 톱니 사이로 빠져나가세요'],['맞물린 톱니','한 박자마다 옆의 빈자리로 옮기세요'],['과열된 심장','심장이 터지기 전에 멀리 달아나세요']]};
function raidPhaseLabel(e){const ph=raidRun.phase||1;return ph+'페이즈 / 3 · '+RAID_PHASE[e.rb][ph-1][0];}
const RaidPhases=(()=>{
const {TAU,pcx,pcy,mx,my,foot,dirP,inX,gnd,add,at,col,shot,run,beam,boom,show,pull,rd,WARN,DRAW,hop}=BossArts.kit;
const SHIFT=2.6,GAP_S=[13,11,8.5],GAP_E=[8,7,5.5];
const COL={knot:['#ffd88a','255,190,110'],ledger:['#ff8a7a','200,52,58'],mask:['#ffc8d8','150,40,90'],gear:['#ffb07a','255,110,50']};
const p3=()=>raidRun.phase===3?1:0;
/* 떨어지는 도장 · 하얀 가면 */
function stamp(x,y,w,o){const X=PIX,q=X.PAL.seal;X.rect(x-w*.16,y-w*.95-o,w*.32,w*.5,X.PAL.crush[1]);X.rect(x-w/2,y-w*.45-o,w,w*.3,q[2]);X.rect(x-w/2,y-w*.16-o,w,w*.16,q[1]);X.rect(x-w/2+3,y-w*.42-o,w-6,2,q[4]);}
function face(x,y,r,p){const X=PIX,q=X.PAL.paper;X.ell(x,y,r*.8,r,q[3]);X.ell(x+r*.2,y+1,r*.5,r*.75,q[2]);for(const d of [-1,1])X.rect(x+d*r*.35-2,y-r*.35,4,3,p[0]);X.line(x-r*.35,y+r*.35,x+r*.35,y+r*.35,2,p[0]);}
const acts={
 knot:[
  ['세 갈래 실',.7,1.9,e=>{for(let i=0;i<3+p3();i++)at(e,i*.45,()=>{const a=Math.atan2(pcy()-my(e),pcx()-mx(e));beam(e,{x:mx(e),y:my(e),an:a,len:460,w:9,wait:.7,life:.3,pal:['sun','bind','frost','fire'][i]});});}],
  ['돌아오는 고리',.8,2.9,e=>{for(let i=0;i<1+p3();i++)add(e,{x:mx(e),y:foot(e),wait:.7+i*.75,life:2.5,k:1.1,R:20,upd(h){h.R=20+270*Math.sin(h.t/2.5*Math.PI);},test:h=>Math.abs(Math.abs(pcx()-h.x)-h.R)<9&&P.y+P.h>h.y-16&&P.y<h.y+4,
    warn:(h,x,y,p,k)=>PIX.ell(x,y-3,30*(1-k)+8,8*(1-k)+3,p[3],2),
    draw(h,x,y,p){PIX.ell(x,y-2,h.R,h.R*.12,p[2],2);for(const d of [-1,1]){PIX.sprite(PIX.SP.knot,x+d*h.R,y-8,p,{s:1});PIX.chain(x+d*h.R,y-3,x+d*Math.max(0,h.R-46),y-2,p,2);}}});}],
  ['매듭 풀기',.9,4.6,e=>{const y=foot(e)-58;for(let i=0;i<3;i++)beam(e,{x:mx(e),y,an:-Math.PI/2+i*TAU/3,spin:.95,wait:1,life:3.5,len:235,w:9,k:1.1,pal:['sun','bind','frost'][i]});}]],
 ledger:[
  ['되돌아오는 쪽',.7,1.9,e=>{const f=dirP(e);for(let i=0;i<4+p3()*2;i++)shot(e,{x:mx(e)+f*12,y:foot(e)-(i%2?50:12),wait:.35+i*.32,vx:f*330,r:9,ghost:true,life:2.6,k:.9,upd(h,dt){h.vx-=f*255*dt;h.x+=h.vx*dt;},draw:DRAW.book});}],
  ['빈칸 채우기',.8,2.8,e=>{const X0=pcx();for(let r=0;r<2+p3();r++)at(e,r*1.15,()=>{for(let i=-5;i<=5;i++){if((i+r+99)%2)continue;const x=X0+i*56;if(x<TS*2||x>(M.cols-2)*TS)continue;
    col(e,x,{wait:1.05,life:.3,w:50,h:46,k:1.15,start(){S.shake=4;},warn(h,a,b,p,k){const q=PIX.PAL.seal;PIX.keep(.25+k*.4);PIX.rect(a-25,b-3,50,3,q[k>.6?3:2]);PIX.keep(1);for(let j=0;j<40;j+=6){PIX.rect(a-25,b-j,1,3,q[3]);PIX.rect(a+24,b-j,1,3,q[3]);}PIX.keep(.3+k*.5);stamp(a,b-54+k*8,34,0);PIX.keep(1);},draw(h,a,b){stamp(a,b,48,Math.max(0,1-h.t*11)*46);}});}});}],
  ['전부 청구',.9,3.9,e=>{for(let q=0;q<3;q++)col(e,pcx(),{wait:1.15+q*1.2,life:.4,w:96,h:90,k:1.35,track(h){if(h.wait>.7){h.x=inX(pcx());h.y=gnd(e,h.x);}},warn(h,x,y,p,k){if(h.wait>1.1)return;const z=1-h.wait/1.1;WARN.col(h,x,y,PIX.PAL.seal,z);PIX.keep(.35+z*.5);stamp(x,y-96+z*20,72,0);PIX.keep(1);},
    start(h){S.shake=8;for(const d of [-1,1])run(e,h.x+d*46,d,{spd:195,life:1.1,w:18,h:18,k:.8,draw(w,x,y,p){for(let i=0;i<3;i++)PIX.flame(x-d*i*7,y,18-i*4,w.t*14+i,PIX.PAL.seal);}});},draw(h,x,y,p,k){PIX.keep(k>.7?.5:1);stamp(x,y,92,Math.max(0,1-h.t*11)*70);PIX.ell(x,y,48+k*14,6,PIX.PAL.seal[3],2);}});}]],
 mask:[
  ['덮치는 얼굴',.7,2.3,e=>{const m=4+p3()*2;for(let i=0;i<m;i++)shot(e,{x:mx(e)+(i-(m-1)/2)*34,y:e.y-34-Math.sin((i+.5)/m*Math.PI)*22,wait:.6+i*.36,r:9,ghost:true,life:1.5,k:.9,start(h){const a=Math.atan2(pcy()-h.y,pcx()-h.x);h.vx=Math.cos(a)*285;h.vy=Math.sin(a)*285;},warn(h,x,y,p,k){face(x,y,4+6*Math.min(1,k*3),p);if(h.wait<.35)PIX.ring(x,y,15,1,p[4]);},
    draw(h,x,y,p){for(let j=3;j>0;j--)PIX.disc(x-h.vx*.02*j,y-h.vy*.02*j,7-j*1.6,p[j>1?1:2]);face(x,y,10,p);}});}],
  ['막 내리기',.8,3.4,e=>{for(let r=0;r<2;r++)at(e,r*1.75,()=>{const X0=pcx(),y=gnd(e,X0),g1=-rnd(50,96),g2=rnd(50,96),gap=x=>Math.abs(x-g1)<21||Math.abs(x-g2)<21;
    add(e,{x:X0,y,pal:'seal',wait:1.4,life:.55,k:1.3,start(){S.shake=6;},test:h=>{const x=pcx()-X0;return h.t<.25&&Math.abs(x)<290&&!gap(x);},
     warn(h,x,b,p,k){for(let i=-288;i<=288;i+=12)if(!gap(i)){PIX.keep(.3+k*.45);PIX.rect(x+i-5,b-190,10,18+k*70,p[(i/12&1)?1:2]);PIX.rect(x+i-5,b-190+18+k*70,10,3,PIX.PAL.gold[3]);PIX.keep(1);PIX.rect(x+i-5,b-3,10,3,p[k>.6?3:2]);}
      for(const s of [g1,g2]){PIX.rect(x+s-20,b-3,40,3,PIX.PAL.leaf[3]);for(const o of [-20,19])for(let j=4;j<80;j+=6)PIX.rect(x+s+o,b-j,1,3,PIX.PAL.leaf[3]);}},
     draw(h,x,b,p,k){const z=Math.min(1,h.t*9);PIX.keep(k>.7?1-(k-.7)*2.6:1);for(let i=-288;i<=288;i+=8)if(!gap(i)){const w=Math.sin(i*.09)*4;PIX.rect(x+i-4,b-190,8,190*z-6+w*(1-z),p[(i>>3)%3===0?1:2]);PIX.rect(x+i-4,b-190+190*z-7,8,5,PIX.PAL.gold[3]);}}});});}],
  ['앙코르',.7,3.7,e=>{e.baHide=2.75;show(e,{x:mx(e),y:my(e),life:.7,draw(h,x,y,p,k){PIX.keep(1-k*.8);for(let i=0;i<8;i++)PIX.sprite(PIX.SP.petal,x+(rd(h.sd,i)-.5)*80*(k+.3),y+(rd(h.sd,i+9)-.5)*60-k*20,PIX.PAL.seal);}});
    for(let i=0;i<3;i++)col(e,pcx(),{wait:.95+i*.6,life:.35,w:44,h:70,k:1.1,track(h){if(h.wait>.5){h.x=inX(pcx());h.y=gnd(e,h.x);}},warn(h,x,y,p,k){if(h.wait>1)return;WARN.col(h,x,y,p,1-h.wait);face(x,y-104,11,p);},draw(h,x,y,p,k){const o=Math.max(0,1-h.t*10)*70;PIX.keep(k>.6?.6:1);PIX.spike(x,y-o,44,13,0,PIX.PAL.shadow);face(x,y-46-o,14,p);PIX.ell(x,y,20+k*16,5,p[3],2);}});
    at(e,2.7,()=>{const d=P.face||1;hop(e,pcx()-d*60,foot(e))||hop(e,pcx()+d*60,foot(e));e.face=dirP(e);boom(e,mx(e),my(e),70,{wait:.6,k:1.25,warn:(h,x,y,p,k)=>{PIX.ring(x,y,70,2,p[k>.6?4:2],q=>((q*18)|0)%2===0);PIX.ring(x,y,70*k,2,p[3]);}});});}]],
 gear:[
  ['튀는 톱니',.7,1.7,e=>{const f=dirP(e);for(let i=0;i<3+p3()*2;i++){const d=i>2?-f:f;shot(e,{y:e.y,wait:.3+i*.38,vx:d*(95+(i%3)*48),vy:-250,grav:640,r:10,bounce:5,life:3.6,upd(h,dt){h.dir=Math.sign(h.vx)||1;const v=h.vy;BossArts.kit.fly(h,dt);if(v>60&&h.vy<=0)h.vy=-235;},draw(h,x,y,p){DRAW.gear(h,x,y+h.r,p);}});}}],
  ['피스톤 박자',.8,4.4,e=>{const X0=pcx(),o=Math.floor(Math.random()*3),d=Math.random()<.5?1:-1;for(let b=0;b<4;b++)at(e,b*1.05,()=>{for(let i=-6;i<=6;i++){if((i+o+d*b+99)%3===0)continue;const x=X0+i*52;if(x<TS*2||x>(M.cols-2)*TS)continue;
    col(e,x,{wait:.95,life:.28,w:46,h:60,k:1.05,start(){S.shake=3;},warn(h,a,y,p,k){const q=PIX.PAL.crush;PIX.keep(.35+k*.45);PIX.rect(a-20,y-2,40,2,p[k>.6?4:2]);PIX.rect(a-5,y-170,10,80+k*10,q[2]);PIX.rect(a-20,y-90+k*10,40,12,q[1]);PIX.keep(1);},draw(h,a,y,p,k){const q=PIX.PAL.crush,z=(1-Math.min(1,h.t*12))*80+(k>.7?(k-.7)*200:0);PIX.rect(a-5,y-170,10,150-z,q[2]);PIX.rect(a-21,y-24-z,42,24,q[1]);PIX.rect(a-21,y-24-z,42,4,q[3]);PIX.rect(a-21,y-5-z,42,3,p[3]);}});}});}],
  ['과열',.9,3.3,e=>{const x=mx(e),y=my(e);show(e,{x,y,life:2.5,pal:'fire',draw(h,a,b,p){PIX.ring(a,b,126-((h.t*70)%100),2,p[2]);for(let i=0;i<10;i++){const q=1-(h.t*.9+rd(h.sd,i))%1,an=i*TAU/10+h.t;PIX.line(a+Math.cos(an)*(24+q*110),b+Math.sin(an)*(24+q*110),a+Math.cos(an)*(34+q*110),b+Math.sin(an)*(34+q*110),2,p[3]);}},tick(h,dt){if(Math.abs(pcx()-x)<250&&Math.abs(pcx()-x)>e.w*.5+16)pull(x,52,dt);}});
    for(let r=0;r<2;r++){const o=Math.random();for(let i=0;i<9;i++){const a=(i+o)*TAU/9;shot(e,{x,y,wait:.6+r*.8,vx:Math.cos(a)*150,vy:Math.sin(a)*150,r:5,ghost:true,life:1.7,k:.75,draw:DRAW.orb,warn:WARN.none});}}
    boom(e,x,y,126,{wait:2.55,life:.45,k:1.45,pal:'fire',start(){S.shake=10;S.flash=Math.max(S.flash||0,.15);},warn(h,a,b,p,k){PIX.ring(a,b,126,2,p[k>.6?4:2],q=>((q*24)|0)%2===0);PIX.ball(a,b,6+k*10,p);}});}]]};

/* 차례: 새로 얻은 특수 공격부터 돌려 쓴다 */
BossArts.raid=e=>{const ph=raidRun.phase||1;
  if(e.baS<=0){const n=e.rbN=(e.rbN||0)+1;e.baS=GAP_S[ph-1];e.baE=Math.max(e.baE,2.6);BossArts.begin(e,true,acts[e.rb][ph-1-(n-1)%ph]);}
  else if(e.baE<=0){e.baE=GAP_E[ph-1];BossArts.begin(e,false);}};
/* 맞은 세기는 보스 공격력의 3/4 을 기준으로 k 를 곱한다 */
const hold=e=>e.hpMax*RAID_CUT[raidRun.phase-1];
let banner=null;
function shift(e){if(e.rbShift>0||e.gone||raidRun.phase>=3)return;raidRun.phase++;const ph=raidRun.phase;e.rbShift=SHIFT;e.hp=hold(e);e.state='shift';e.vx=e.vy=0;e.air=false;e.art=null;e.artK=null;e.baHide=0;e.stun=0;e.rbN=0;
  BossArts.clear();waves.length=0;for(const p of proj)if(p.hostile)p.life=0;raidFxReset();raidRun.warning=null;raidRun.lastWarn=raidRun.clock+SHIFT;
  toasts.length=0;S.shake=8;S.flash=Math.max(S.flash||0,.25);banner={k:e.rb,ph,t:SHIFT+.9,T:SHIFT+.9};burst(mx(e),my(e),COL[e.rb][0],40,150);}
function shiftTick(e,dt){e.rbShift-=dt;e.flash=0;e.hpShow=4;e.hp=hold(e);const x=M.cols*TS/2-e.w/2,d=x-e.x;moveX(e,clamp(d,-190*dt,190*dt));e.vy=Math.min((e.vy||0)+1000*dt,520);moveY(e,e.vy*dt);e.face=dirP(e);
  if((e.rbP=(e.rbP||0)-dt)<=0){e.rbP=.12;burst(mx(e)+rnd(-26,26),my(e)+rnd(-24,20),COL[e.rb][0],4,60);}
  if(e.rbShift<=0){e.rbShift=0;e.state='walk';e.cd=.5;e.baS=.4;e.baE=5;S.shake=6;burst(mx(e),my(e),COL[e.rb][0],50,190);}}
{const _um=updateMob;updateMob=function(e,dt){if(e.rb&&!e.gone){e.baK=.75;if(e.rbShift>0)return shiftTick(e,dt);}return _um(e,dt);};}
{const _hm=hitMob;hitMob=function(e,m,kb,tag){if(e&&e.rbShift>0&&!e.gone){if(!(e.rbSay>S.time)){e.rbSay=S.time+.5;floats.push({x:mx(e),y:e.y-14,t:'모습을 바꾸는 중',life:.7,col:COL[e.rb][0]});}return;}return _hm(e,m,kb,tag);};}
{const _de=defeatEnemy;defeatEnemy=function(e){if(e&&e.rb&&!e.gone&&raidRun.boss===e){if(e.rbShift>0){e.hp=hold(e);return;}if(raidRun.phase<3){if(!raidRun.phase)raidRun.phase=1;return shift(e);}}return _de(e);};}
{const _lm=loadMap;loadMap=function(id,from){banner=null;return _lm(id,from);};}
/* 화면: 가장자리 빛 · 체력 막대의 두 금 · 페이즈 이름 */
{const _rw=renderWorld;renderWorld=function(){_rw();const e=raidRun.boss;if(M.id!=='raid_circuit'||!e||e.gone||raidRun.phase<2)return;const a=(raidRun.phase===3?.3+.07*Math.sin(S.time*4):.17),c=COL[e.rb][1];
  for(const [x0,x1] of [[0,W*.26],[W,W*.74]]){const G=g.createLinearGradient(x0,0,x1,0);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(Math.min(x0,x1),0,W*.26,H);}};}
{const _bb=drawBossBar;drawBossBar=function(){_bb();const e=raidRun.boss;if(M.id!=='raid_circuit'||!e||e.gone||!S.bossActive)return;
  for(const [i,c] of [[1,RAID_CUT[1]],[2,RAID_CUT[2]]]){const x=Math.round(200+512*c);u.fillStyle='#140c18';u.fillRect(x-2,29,4,16);u.fillStyle=raidRun.phase>i?'#8a8a98':'#ffe7a8';u.fillRect(x-1,30,2,14);}};}
{const _hud=drawCh4HUD;drawCh4HUD=function(){_hud();if(!banner||M.id!=='raid_circuit')return;const b=banner,q=Math.min(1,(b.T-b.t)*4,b.t*2),R=RAID_PHASE[b.k][b.ph-1];
  u.save();u.globalAlpha=Math.max(0,q);u.fillStyle='rgba(10,6,18,0.72)';u.fillRect(0,150,UW,92);u.fillStyle=COL[b.k][0];u.fillRect(0,150,UW,2);u.fillRect(0,240,UW,2);
  txt(b.ph+'페이즈 · '+R[0],UW/2,192,30,COL[b.k][0],'center','900');txt(R[1],UW/2,222,15,'#fff0d8','center','700');u.restore();};}
REG_TICKS.push(dt=>{if(banner&&(banner.t-=dt)<=0)banner=null;});
return {acts,shift,SHIFT};})();
function raidShift(e){RaidPhases.shift(e);}
