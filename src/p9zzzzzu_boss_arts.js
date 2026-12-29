/* ===== 보스 고유 특수 공격 · 원소 공격 엔진 (1탄·2탄 공용, 2026-12-28 사용자 요청) =====
   예전에는 큰 적 45마리가 돌진 · 내려찍기 · 세 발 탄(updateGBoss)만 똑같이 썼다. 그 사이사이에
     · 특수 공격(ARTS): 보스마다 하나씩, 서로 다르다. 1탄은 p9zzzzzu1_boss_arts_sun1, 2탄은 q36_g2_boss_arts 에 있다.
     · 원소 공격(ELATK): 보스의 원소(머리 위 「내성」과 같은 원소)에 따라 여덟 가지.
   를 끼워 넣는다. 둘 다 반드시 예고(warn)가 먼저 보이고, 맞으면 원소마다 다른 상태가 남는다(afflict).
   체력이 절반 아래면(rage) 더 자주, 더 많이 쓴다. 그림은 스킬과 같은 도트 그림판(PIX)이다.
   레이드 보스 넷은 api.raid(p9zzzzzu2_raid_phases)가 차례를 정한다.
   1탄의 큰 녹틸(첫 보스) · 100층 탑 보스는 저마다 패턴이 따로 있어 건드리지 않는다. */
const BossArts=(()=>{
const TAU=Math.PI*2,EM={sun:'태양',fire:'화염',frost:'냉기',shock:'번개',ink:'먹물',bind:'속박',water:'물',wind:'바람'};
/* 이름 · 생김새와 원소가 어긋나는 보스: 표 {보스 id: 원소}. 약점과 내성도 같이 따라간다 */
const FIX={},WEAK={fire:'water',frost:'fire',wind:'frost',bind:'wind',shock:'bind',water:'shock',sun:'ink',ink:'sun'};
function fixEl(T){for(const id in T){const d=MOBS[id],el=T[id];if(!d)continue;FIX[id]=d.element=el;Object.assign(Elements.profile({d,kind:id}),{el,weak:WEAK[el],res:el});}}
const elOf=e=>Elements.profile(e).el;

/* ---------- 자리 재기 ---------- */
const pcx=()=>P.x+P.w/2,pcy=()=>P.y+P.h/2,mx=e=>e.x+e.w/2,my=e=>e.y+e.h/2,foot=e=>e.y+e.h,dirP=e=>pcx()<mx(e)?-1:1,rage=e=>e.hp<e.hpMax*.5?1:0;
const inX=x=>clamp(x,TS*1.5,(M.cols-1.5)*TS);
/* (x,y) 아래 첫 바닥의 높이. 벽 속이면 위로 빠져나온다 */
function floorAt(x,y){const c=clamp(Math.floor(x/TS),0,M.cols-1);let r=clamp(Math.floor(y/TS),0,M.rows-1);while(r>0&&isSolid(c,r))r--;while(r<M.rows-1&&!isSolid(c,r)&&!isOneWay(c,r))r++;return r*TS;}
const pFloor=()=>floorAt(pcx(),P.y+P.h-2);
/* 주인공이 발판 위에 있으면 그 발판, 아니면 보스가 선 땅 */
const gnd=(e,x)=>floorAt(x,Math.min(P.y+P.h-2,foot(e)-2));

/* 주인공 쪽에서 x 까지, 바닥 높이가 이어지는 데까지만 (언덕 너머에서 나타나면 중간에 막힌다) */
function edge(x){const x0=pcx(),d=Math.sign(x-x0)||1;let y=pFloor(),q=x0;x=inX(x);while((x-q)*d>8){const f=floorAt(q+d*8,y-4);if(Math.abs(f-y)>18)break;y=f;q+=d*8;}return q;}

/* ---------- 위험 자리(hazard) ----------
   wait 동안은 예고(warn)만 보이고, 그 뒤 life 동안 test 가 참이면 맞는다. k = 공격력 배율 */
let list=[],trail=[],trailT=0;
function add(e,o){const h=Object.assign({src:e,el:elOf(e),wait:0,t:0,life:1,k:1,x:0,y:0,sd:Math.random()*99},o);h.w0=h.wait;h.l0=h.life;list.push(h);return h;}
const at=(e,wait,fn)=>add(e,{wait,life:0,start:fn});
const near=(h,rx,ry)=>Math.abs(pcx()-h.x)<rx+P.w/2&&Math.abs(pcy()-h.y)<(ry??rx)+P.h/2;
const inCol=h=>Math.abs(pcx()-h.x)<h.w/2+P.w/2-2&&P.y+P.h>h.y-h.h&&P.y<h.y+2;
/* 땅에서 솟거나 땅으로 떨어지는 기둥 */
function col(e,x,o){x=inX(x);return add(e,Object.assign({x,y:gnd(e,x),w:28,h:80,wait:.8,life:.4,test:inCol,warn:WARN.col},o));}
/* 날아가는 것. bounce = 튕기는 횟수, ghost = 벽을 지나간다 */
function shot(e,o){return add(e,Object.assign({x:mx(e),y:my(e),vx:0,vy:0,grav:0,r:6,life:4,warn:WARN.dot,test:h=>near(h,h.r*.75),upd:fly},o));}
function fly(h,dt){h.vy+=h.grav*dt;const nx=h.x+h.vx*dt,ny=h.y+h.vy*dt;if(h.ghost){h.x=nx;h.y=ny;return;}
  const c=v=>Math.floor(v/TS);let bump=false;
  if(isSolid(c(nx+Math.sign(h.vx)*h.r),c(h.y))){h.vx*=-1;bump=true;}else h.x=nx;
  const by=ny+h.r,r=c(by);if(h.vy>0&&(isSolid(c(h.x),r)||isOneWay(c(h.x),r)&&h.y+h.r<=r*TS+1)){h.y=r*TS-h.r;h.vy*=-.55;if(h.vy>-60)h.vy=0;bump=true;}else if(h.vy<0&&isSolid(c(h.x),c(ny-h.r))){h.vy*=-.5;bump=true;}else h.y=ny;
  if(bump&&(h.bounce=(h.bounce||0)-1)<0){h.life=0;}}
/* 바닥을 타고 달리는 것. 높은 벽을 만나면 멈춘다 */
function run(e,x,dir,o){x=inX(x);return add(e,Object.assign({x,y:gnd(e,x),dir,spd:180,w:20,h:24,life:3,test:inCol,warn:WARN.run,upd(h,dt){h.x+=h.dir*h.spd*dt;if(h.x<TS||h.x>(M.cols-1)*TS){h.life=0;return;}const y=floorAt(h.x,h.y-3);if(h.y-y>40){h.life=0;return;}h.y=y>h.y?Math.min(y,h.y+260*dt):y;}},o));}
/* 곧은 줄기: an 방향으로 len, spin 이면 돈다 */
function beam(e,o){return add(e,Object.assign({len:300,w:10,an:0,wait:.8,life:.3,spin:0,warn:WARN.beam,draw:DRAW.beam,upd:(h,dt)=>{h.an+=h.spin*dt;},
  test:h=>{const cs=Math.cos(h.an),sn=Math.sin(h.an);for(const q of [.15,.5,.85]){const dx=pcx()-h.x,dy=P.y+P.h*q-h.y,d=dx*cs+dy*sn;if(d>0&&d<h.len&&Math.abs(dy*cs-dx*sn)<h.w/2+4)return true;}return false;}},o));}
/* 한 점에서 터지는 것 */
const boom=(e,x,y,r,o)=>add(e,Object.assign({x,y,r,life:.35,test:h=>h.t<.2&&Math.hypot(pcx()-h.x,pcy()-h.y)<h.r+6,draw:DRAW.boom},o));
/* 피해 없는 그림만 */
const show=(e,o)=>add(e,o);
/* 주인공 끌기: 땅이든 공중이든 천천히 */
function pull(x,sp,dt){if(P.dashT>0||P.climb)return;const d=x-pcx();if(Math.abs(d)>6)moveX(P,Math.sign(d)*Math.min(sp*dt,Math.abs(d)));}

/* ---------- 맞았을 때 ---------- */
const say=(t,c)=>floats.push({x:P.x+P.w/2,y:P.y-14,t,life:.9,col:c});
function strike(h){const ch=A(),hp=ch&&ch.hp;if(!ch||ch.down)return;
  Elements.projectile({x:h.x,source:h.src},h.src.d.atk*h.k*(h.src.baK||1)*(P.baWet>0?1.15:1));
  const cur=A();if(cur!==ch||ch.down||!(ch.hp<hp))return;/* 피했거나 막혔거나 쓰러졌으면 상태도 없다 */
  if(!h.pure)afflict(h.el,h.src,hp-ch.hp);}
function bleed(v){const ch=A();if(!ch||ch.down||ch.hp<=1)return;v=Math.min(Math.max(1,Math.round(v)),Math.ceil(ch.hp)-1);if(v<=0)return;ch.hp-=v;dmgs.push({x:P.x+P.w/2,y:P.y-4,v,life:.8,vy:-30,kind:'hurt'});}
/* 우리 스킬의 원소 특징을 뒤집은 것. 남는 피해로는 쓰러지지 않는다 */
function afflict(el,e,lost){const c=EL[el].c?EL[el].c[1]:'#ffffff';
  if(el==='fire'){const b=P.baFire;P.baFire={n:Math.min(3,(b?b.n:0)+1),t:4,next:1,v:lost*.06};say('화상 '+P.baFire.n+'겹','#ff9a5a');}
  else if(el==='frost'){if(P.baCold>0&&!(P.baFree>0)&&!P.climb){P.baHold=.6;P.baIce=true;P.baFree=5;P.baCold=0;say('얼어붙음',c);}else{P.baCold=3;say('느려짐',c);}}
  else if(el==='shock'){say('감전',c);col(e,pcx(),{wait:.75,life:.25,w:20,h:150,k:.45,pure:true,draw:DRAW.bolt,track:h=>{if(h.wait>.35){h.x=pcx();h.y=pFloor();}}});}
  else if(el==='ink'){P.baInk={t:5,next:1,n:0,v:lost*.04};say('중독',c);}
  else if(el==='bind'){if(!(P.baFree>0)&&!P.climb){P.baHold=1.1;P.baIce=false;P.baFree=5;say('묶임 · '+KT.dash+' 대시로 끊기',c);}}
  else if(el==='sun'){if(P.baSun>0){P.baSun=0;bleed(lost*.35);say('태양빛 폭발',c);boom(e,pcx(),pcy(),30,{test:null});}else{P.baSun=5;say('태양빛이 묻었다',c);}}
  else if(el==='water'){P.baWet=4;say('젖음 · 받는 피해 증가',c);}
  else if(el==='wind'){P.vy=-330;P.vx=Math.sign(mx(e)-pcx())*210;P.onGround=false;say('휘말림',c);}}
function clearP(){P.baFire=P.baInk=null;P.baCold=P.baHold=P.baSun=P.baWet=P.baFree=0;}
function tickP(dt){for(const k of ['baCold','baHold','baSun','baWet','baFree'])if(P[k]>0)P[k]-=dt;const ch=A();if(!ch||ch.down){clearP();return;}
  const F=P.baFire;if(F){F.t-=dt;if((F.next-=dt)<=0){F.next=1;bleed(F.v*F.n);}if(F.t<=0)P.baFire=null;}
  const I=P.baInk;if(I){I.t-=dt;if((I.next-=dt)<=0){I.next=1;bleed(I.v*(1+I.n++*.4));}if(I.t<=0)P.baInk=null;}}

/* ---------- 그림: x · y 는 화면 좌표, p = 다섯 단계 색, k = 0~1 진행 ---------- */
const rd=(s,i)=>{const v=Math.sin(s*91.7+i*37.3)*43758.5;return v-Math.floor(v);};
const WARN={
 col(h,x,y,p,k){const X=PIX,w=h.w/2,on=Math.sin(h.wait*(14+k*22))>-.3;X.ell(x,y,w,3.4,p[on?3:2],1.4);X.ell(x,y,w*k,2.4,p[2]);X.keep(.35);const hh=Math.min(h.h,46+k*30);for(let j=4;j<hh;j+=5){X.rect(x-w,y-j,1,3,p[3]);X.rect(x+w,y-j,1,3,p[3]);}X.keep(1);},
 dot(h,x,y,p,k){PIX.ball(x,y,Math.max(2,h.r*k),p);},
 run(h,x,y,p,k){const X=PIX;for(let i=0;i<3;i++){const q=x+h.dir*(i*9+((k*4)%1)*9);X.line(q,y-14,q+h.dir*5,y-9,2,p[3]);X.line(q+h.dir*5,y-9,q,y-4,2,p[3]);}},
 beam(h,x,y,p,k){const X=PIX,cs=Math.cos(h.an),sn=Math.sin(h.an);for(let d=(S.time*60)%10;d<h.len;d+=10)X.line(x+cs*d,y+sn*d,x+cs*(d+5),y+sn*(d+5),k>.7?2:1,p[k>.7?4:3]);X.ball(x,y,2+k*4,p);},
 none(){}};
const DRAW={
 boom(h,x,y,p,k){const X=PIX;X.keep(1-k*k*.8);X.ring(x,y,h.r*(.35+k*.75),4,p[3]);X.ring(x,y,h.r*(.2+k*.6),3,p[2]);if(k<.5)X.sun(x,y,h.r*(.5-k*.5),h.sd,p,9);for(let i=0;i<8;i++){const a=i*TAU/8+h.sd;X.disc(x+Math.cos(a)*h.r*(.4+k*.8),y+Math.sin(a)*h.r*(.4+k*.8),3*(1-k),p[4]);}},
 beam(h,x,y,p,k){const X=PIX,cs=Math.cos(h.an),sn=Math.sin(h.an),w=h.w*(h.spin?1:1-k*.6),x2=x+cs*h.len,y2=y+sn*h.len;X.line(x,y,x2,y2,Math.round(w)+2,p[2]);X.line(x,y,x2,y2,Math.max(2,Math.round(w*.6)),p[3]);X.line(x,y,x2,y2,Math.max(1,Math.round(w*.25)),p[4]);X.ball(x,y,w*.8,p);for(let d=12;d<h.len;d+=26)X.disc(x+cs*d-sn*Math.sin(d+S.time*30)*w*.8,y+sn*d+cs*Math.sin(d+S.time*30)*w*.8,1.5,p[4]);},
 bolt(h,x,y,p,k){const X=PIX;X.keep(1-k*.7);let n=0;const q=h.sd+Math.floor(h.t*22);X.bolt(x+rd(q,99)*6-3,y-h.h,x,y,()=>rd(q,n++),p,4,true);X.ell(x,y,h.w*.7*(.5+k),4,p[3],2);X.sprite(X.SP.spark,x,y-3,p);},
 flame(h,x,y,p,k){const X=PIX,z=Math.min(1,h.t*9)*(k>.7?(1-k)/.3:1),n=Math.max(1,Math.round(h.w/22));for(let i=0;i<n;i++)X.flame(x+(i-(n-1)/2)*h.w/n,y,h.h*z*(.75+rd(h.sd,i)*.3),h.t*14+i*2,p);},
 spike(h,x,y,p,k){const X=PIX,z=Math.min(1,h.t*12)*(k>.75?(1-k)*4:1);X.spike(x,y,h.h*z,h.w*.36,.04,p);X.spike(x-h.w*.34,y,h.h*.55*z,h.w*.2,-.22,p);X.spike(x+h.w*.34,y,h.h*.6*z,h.w*.2,.22,p);},
 orb(h,x,y,p){const X=PIX;X.ball(x,y,h.r,p);for(let i=0;i<3;i++){const a=h.t*7+i*TAU/3;X.disc(x+Math.cos(a)*(h.r+4),y+Math.sin(a)*(h.r+4),1.5,p[4]);}},
 pool(h,x,y,p,k){const X=PIX;X.keep(k>.7?1-(k-.7)*2.6:1);X.ell(x,y,h.w/2,4,p[1]);X.ell(x-2,y-1,h.w/2-4,2.4,p[2]);for(let i=0;i<4;i++){const q=(h.t*1.3+rd(h.sd,i))%1;X.disc(x+(rd(h.sd,i+9)-.5)*h.w*.8,y-q*10,2.4*(1-q),p[3]);}},
 image(e,f,kind){return (h,x,y,p,k)=>{const im=mob(e.d.vk,kind||'leap',Math.floor(h.t*10)%4,e.d.s*(h.sc||1),false);g.globalAlpha=h.wait>0?.35:.72;draw(g,im,Math.round(x-im.width/2),Math.round(y-im.height+2),f>0);g.globalAlpha=1;};},
 gear(h,x,y,p){const X=PIX,r=h.r||12,cy=y-r;for(let i=0;i<8;i++){const a=i*TAU/8+h.t*9*(h.dir||1);X.line(x+Math.cos(a)*r*.6,cy+Math.sin(a)*r*.6,x+Math.cos(a)*(r+3),cy+Math.sin(a)*(r+3),4,p[2]);}X.disc(x,cy,r*.82,p[2]);X.disc(x-1,cy-1,r*.62,p[3]);X.disc(x,cy,r*.3,p[0]);},
 book(h,x,y,p){const X=PIX,q=X.PAL.paper,f=Math.sin(h.t*16+h.sd)*6;for(const d of [-1,1]){for(let i=0;i<15;i++){const yy=y-f*i/14-Math.sin(i/14*Math.PI)*3;X.rect(x+d*i-(d<0?1:0),yy-3,2,4,q[i%5===0?2:3]);X.rect(x+d*i-(d<0?1:0),yy+1,2,3,p[i>12?3:1]);}X.rect(x+d*7-2,y-f*.5-5,5,1,q[0]);}X.rect(x-1,y-3,2,7,p[2]);}};

/* ---------- 원소 공격 여덟 가지 (n = 0 · 1 · 2, 레벨 80 · 160 에서 는다) ---------- */
const ELATK={
 /* 불기둥이 보스에게서 주인공 쪽으로 차례로 치솟는다 */
 fire:['불기둥',(e,n)=>{const f=dirP(e);for(let i=0;i<4+n;i++)col(e,mx(e)+f*(44+i*40),{wait:.65+i*.17,life:.5,w:28,h:72,draw:DRAW.flame});}],
 /* 고드름이 머리 위에서 떨어진다 */
 frost:['고드름 비',(e,n)=>{for(let i=0;i<4+n*2;i++){const x=inX(pcx()+(i?(i%2?1:-1)*Math.ceil(i/2)*34+rnd(-8,8):0)),y=gnd(e,x);shot(e,{x,y:y-150,wait:.6+i*.14,vy:40,grav:900,r:6,life:2,ty:y,warn(h,X0,Y0,p,k){WARN.col({w:22,h:20,wait:h.wait},X0,Y0+150,p,k);PIX.spike(X0,Y0-10,18*k,4,0,p,true);},
   upd(h,dt){h.vy+=h.grav*dt;h.y+=h.vy*dt;if(h.y>=h.ty-6){h.life=0;}},end:h=>boom(e,h.x,h.ty-6,13,{test:null}),draw:(h,X0,Y0,p)=>PIX.spike(X0,Y0-16,26,5,0,p,true)});}}],
 /* 번개가 주인공을 뒤쫓으며 내리친다 */
 shock:['뒤쫓는 번개',(e,n)=>{for(let i=0;i<3+n;i++)col(e,pcx(),{wait:.75+i*.42,life:.24,w:24,h:190,draw:DRAW.bolt,track(h){if(h.wait>.45){h.x=pcx();h.y=gnd(e,h.x);}},warn(h,x,y,p,k){if(h.wait<.5)WARN.col(h,x,y,p,1-h.wait/.5);}});}],
 /* 먹물 방울을 던지고, 떨어진 자리에 먹 웅덩이가 남는다 */
 ink:['먹물 뿌리기',(e,n)=>{const m=3+n;for(let i=0;i<m;i++){const tx=inX(pcx()+(i-(m-1)/2)*52),ty=gnd(e,tx),T=.95,sx=mx(e),sy=e.y;add(e,{x:sx,y:sy,wait:.3+i*.1,life:T,r:6,test:h=>near(h,5),warn:WARN.dot,
   upd(h){const q=1-h.life/T;h.x=sx+(tx-sx)*q;h.y=sy+(ty-sy)*q-Math.sin(q*Math.PI)*80;},end:()=>col(e,tx,{y:ty,wait:0,life:2.6,w:42,h:9,k:.75,draw:DRAW.pool}),
   draw(h,x,y,p){PIX.ell(tx-h.x+x,ty-h.y+y,20,3,p[2],1.3);PIX.ball(x,y,6,p);PIX.disc(x-(tx-sx)*.02,y-7,2,p[2]);}});}}],
 /* 땅을 훑는 사슬. 뛰어넘는다 */
 bind:['훑는 사슬',(e,n)=>{const f=dirP(e);for(let i=0;i<1+Math.min(1,n)+(n>1?1:0);i++){const d=i%2?-f:f;add(e,{x:mx(e),y:foot(e),wait:.75+i*.55,life:.75,test:h=>{const L=h.len||0,a=(pcx()-h.x)*d;return a>0&&a<L&&P.y+P.h>h.y-14&&P.y<h.y;},upd(h){h.len=240*Math.min(1,h.t*3);},
   warn(h,x,y,p,k){for(let q=14;q<240;q+=16)PIX.rect(x+d*q-4,y-2,8,2,p[k>.6?4:2]);},draw(h,x,y,p,k){PIX.keep(k>.75?.5:1);PIX.chain(x,y-8,x+d*h.len,y-7,p,Math.sin(h.t*20)*3);PIX.sprite(PIX.SP.anchor,x+d*h.len,y-10,p,{fx:d<0});}});}}],
 /* 햇살 구슬이 사방으로 퍼진다 */
 sun:['햇살 구슬',(e,n)=>{const m=8+n*2,o=Math.random();for(let j=0;j<1+(n>1?1:0);j++)for(let i=0;i<m;i++){const a=(i+o+j*.5)*TAU/m;shot(e,{y:my(e)-6,wait:.7+j*.5,vx:Math.cos(a)*120,vy:Math.sin(a)*120,r:6,ghost:true,life:2.1,draw:(h,x,y,p)=>PIX.sun(x,y,5,h.t*8,p,6),warn(h,x,y,p,k){PIX.sun(x+Math.cos(a)*22*k,y+Math.sin(a)*22*k,1+3*k,k*6,p,6);}});}}],
 /* 양쪽으로 밀려가는 파도. 뛰어넘는다 */
 water:['밀려오는 파도',(e,n)=>{for(let j=0;j<1+(n>0?1:0);j++)for(const d of [-1,1])run(e,mx(e)+d*20,d,{wait:.7+j*.75,spd:165+n*15,w:34,h:26,life:2.4,draw(h,x,y,p){const X=PIX;for(let q=0;q<40;q++){const z=q/40,hh=h.h*Math.sin(z*Math.PI*.72+.25);const X0=x+d*(z*34-20);X.line(X0,y,X0,y-hh,1,p[1]);X.line(X0,y-hh*.55,X0,y-hh,1,p[2]);X.rect(X0,y-hh,1,3,p[4]);}for(let i=0;i<4;i++)X.disc(x+d*(12+rd(i,Math.floor(h.t*12))*8),y-h.h-rd(i+3,Math.floor(h.t*12))*9,1.6,p[3]);}});}],
 /* 회오리가 천천히 다가오며 끌어당긴다 */
 wind:['끌어당기는 회오리',(e,n)=>{const f=dirP(e);for(const d of n>0?[f,-f]:[f])run(e,mx(e)+d*40,d,{wait:.7,spd:62+n*10,w:26,h:74,life:3.4,sky:1,draw(h,x,y,p,k){PIX.keep(k>.85?.5:1);PIX.twister(x,y,h.h,18,h.t*30,p);},
   tick(h,dt){if(Math.abs(pcx()-h.x)<120&&Math.abs(P.y+P.h-h.y)<80)pull(h.x,46,dt);}});}]};

/* ---------- 보스마다 하나씩인 특수 공격: id → [이름, 준비 초, 머무는 초, 시작, 머무는 동안(없으면 가만히), 색] ---------- */
const imgRun=(e,x,d,o)=>run(e,x,d,Object.assign({w:e.w*.7,h:34,img:DRAW.image(e,d,'walk')},o));
function hop(e,x,y){/* 보스를 x 로 옮긴다: 벽 속 · 다른 층이면 그대로 */x=clamp(x,TS*2+e.w/2,(M.cols-2)*TS-e.w/2);const f=floorAt(x,y-4);if(Math.abs(f-y)>40)return false;
  const x0=e.x,y0=e.y;e.x=x-e.w/2;e.y=f-e.h-.01;for(let c=Math.floor(e.x/TS);c<=Math.floor((e.x+e.w)/TS);c++)for(let r=Math.floor(e.y/TS);r<=Math.floor((e.y+e.h-1)/TS);r++)if(isSolid(c,r)){e.x=x0;e.y=y0;return false;}e.vy=0;return true;}
const ARTS={};/* 1탄: p9zzzzzu1_boss_arts_sun1 · 2탄: q36_g2_boss_arts 가 채운다 */

/* ---------- 소리 ---------- */
const SND={fire:[[300,1100,.5,'noise',.09,0,1.2],[90,60,.4,'sawtooth',.05]],frost:[[2600,3600,.3,'sine',.04],[5000,1800,.4,'noise',.05,0,4]],shock:[[2400,500,.16,'square',.05],[6000,1800,.25,'noise',.08,0,3]],ink:[[420,130,.4,'sine',.08],[500,200,.35,'noise',.05,0,1]],
 bind:[[1250,900,.18,'square',.03],[2700,2400,.2,'sine',.03,.08],[1300,950,.18,'square',.03,.16]],sun:[[520,1040,.5,'triangle',.06],[780,1560,.5,'sine',.04,.06]],water:[[250,800,.6,'noise',.08,0,.9],[160,80,.5,'sine',.06]],wind:[[300,1700,.7,'noise',.08,0,2.4]]};
const cry=(e,sp)=>{try{const s=SND[elOf(e)];mobSay(e,'ba_'+(sp?'s_':'e_')+elOf(e),sp?s.concat([[70,45,.6,'sawtooth',.07]]):s,.2);}catch(_){}};

/* ---------- 보스 움직임 사이에 끼우기 ---------- */
function begin(e,sp,def){const a=def||(sp?ARTS[e.d.id]:ELATK[elOf(e)]);e.state='art';e.vx=0;e.face=dirP(e);e.artK='tele';e.baHide=0;e.art={sp,def:a,name:a[0],t:sp?a[1]:.35,go:false};
  floats.push({x:mx(e),y:e.y-26,t:sp?'「'+a[0]+'」':EM[elOf(e)]+' · '+a[0],life:1.5,col:sp?'#ffd27a':(EL[elOf(e)].c?EL[elOf(e)].c[1]:'#ffffff')});if(sp)cry(e,true);}
function tier(e){return e.d.lv>=160?2:e.d.lv>=80?1:0;}
function tick(e,dt){const a=e.art,A0=a.def;e.cd=1;e.flash-=dt;e.hpShow=4;a.t-=dt;e.vx=a.go&&a.sp&&A0[4]?e.vx:0;
  if(!a.go){if(a.t<=0){a.go=true;a.t=a.sp?A0[2]:1.1;if(a.sp)A0[3](e);else{A0[1](e,tier(e));cry(e);}}}
  else{if(a.sp&&A0[4])A0[4](e,dt);if(a.t<=0&&(e.onGround||a.t<-1.5))finish(e);}
  e.vy=Math.min(e.vy+1000*dt,520);moveX(e,e.vx*dt);moveY(e,e.vy*dt);
  if(!(e.baHide>0)&&!e.noTouch&&overlap(P,e))hurtPlayer(e.d.atk*(a.go&&a.sp&&A0[4]?1.25:1),mx(e));}
function finish(e){e.state='walk';e.cd=1.1;e.vx=0;e.art=null;e.artK=null;e.baHide=0;e.air2=0;}
const own=e=>!!(e&&e.gb&&!e.twBoss&&!e.rb&&!e.gb.raid&&e.d&&ARTS[e.d.id]);
{const _um=updateMob;updateMob=function(e,dt){const rd=e.rb&&api.raid;if(api.ext||!(rd||own(e))||e.gone||e.state==='bound')return _um(e,dt);
  if(e.baS==null){e.baS=5.5;e.baE=2;}e.baS-=dt;e.baE-=dt;if(e.baHide>0)e.baHide-=dt;
  if(rd){if(e.state==='walk'&&e.cd<=dt&&S.state==='play')rd(e);}
  else if(e.state==='walk'&&e.cd<=dt&&S.state==='play'&&Math.abs(pcx()-mx(e))<330&&Math.abs(P.y+P.h-foot(e))<200){
    if(e.baS<=0){e.baS=rage(e)?8.5:11;e.baE=Math.max(e.baE,3);begin(e,true);}else if(e.baE<=0){e.baE=rage(e)?5:6.5;begin(e,false);}}
  if(e.state!=='art')return _um(e,dt);
  /* 원소 상태(화상 · 먹물 …)는 원래 updateMob 안에서 돈다: 움직임만 바꿔 끼운다 */
  const g0=e.gb;e.baArt=true;try{_um(e,dt);}finally{e.baArt=false;}};}
{const _ug=updateGBoss;updateGBoss=function(e,dt){if(e.baArt)return tick(e,dt);return _ug(e,dt);};}
{const _mk=mobKind;mobKind=function(e){return e.state==='art'?e.artK||'tele':_mk(e);};}
{const _dm=drawMob;drawMob=function(e,cam){if(e.baHide>0&&!e.gone&&e.state==='art')return;return _dm(e,cam);};}

/* ---------- 매 프레임 ---------- */
function step(dt){tickP(dt);
  if(S.bossActive){trailT-=dt;if(trailT<=0){trailT=.28;trail.push({x:pcx(),y:pcy()});if(trail.length>14)trail.shift();}}else if(trail.length)trail=[];
  if(!list.length)return;
  for(const h of list){if(h.src.gone||h.src.state==='bound'){h.dead=true;continue;}
    if(h.wait>0){h.wait-=dt;if(h.track)h.track(h,dt);if(h.wait>0)continue;}
    if(!h.on){h.on=true;if(h.start)h.start(h);if(h.life<=0){h.dead=true;continue;}}
    h.t+=dt;h.life-=dt;if(h.upd)h.upd(h,dt);if(h.tick)h.tick(h,dt);
    if(h.life<=0){h.dead=true;if(h.end)h.end(h);continue;}
    if(h.test&&P.inv<=0&&P.dashT<=0&&S.state==='play'&&h.test(h))strike(h);
    if(h.test&&api.mates)api.mates(h);}
  list=list.filter(h=>!h.dead);}
{const _ud=updateDrops;updateDrops=function(dt){_ud(dt);if(S.state==='play')step(dt);};}
{const _lm=loadMap;loadMap=function(id,from){list=[];trail=[];clearP();return _lm(id,from);};}
/* 느려짐 · 묶임 · 얼어붙음. 묶임은 대시로 끊는다 */
{const _up=updatePlayer;updatePlayer=function(dt){
  if(P.baHold>0){if(!P.baIce&&pressed.dash&&P.dashCD<=0){P.baHold=0;return _up(dt);}
    const x0=P.x,k={left:keys.left,right:keys.right,up:keys.up},p={jump:pressed.jump,dash:pressed.dash};keys.left=keys.right=keys.up=false;pressed.jump=false;pressed.dash=false;P.jbuf=0;try{_up(dt);}finally{Object.assign(keys,k);Object.assign(pressed,p);}P.x=x0;P.vx=0;return;}
  const s=(P.baCold>0?.6:1)*(P.baWet>0?.85:1);if(s===1||P.dashT>0||P.climb)return _up(dt);const x0=P.x,r=_up(dt);if(!(P.dashT>0))P.x=x0+(P.x-x0)*s;return r;};}

/* ---------- 그리기: 빛 덮개 위라 어둠 속에서도 예고가 보인다 ---------- */
function paint(){const cam={x:Math.round(S.cam.x),y:Math.round(S.cam.y)},busy=P.baFire||P.baInk||P.baCold>0||P.baHold>0||P.baSun>0||P.baWet>0;if(!list.length&&!busy)return;
  const vis=h=>h.x>cam.x-520&&h.x<cam.x+W+520;
  for(const h of list)if(h.img&&vis(h)){const k=h.wait>0?1-h.wait/h.w0:1-h.life/h.l0;if(h.wait<=0||h.wait<.5)h.img(h,h.x-cam.x,h.y-cam.y,null,k);}
  PIX.open(cam);
  for(const h of list){if(!vis(h))continue;const p=PIX.PAL[h.pal||h.el]||PIX.PAL.sun,x=h.x-cam.x,y=h.y-cam.y,f=h.wait>0?h.warn:h.draw;if(!f)continue;PIX.keep(1);PIX.line1(p);f(h,x,y,p,h.wait>0?clamp(1-h.wait/(h.w0||1),0,1):clamp(1-h.life/(h.l0||1),0,1));}
  if(busy){PIX.keep(1);const x=pcx()-cam.x,y=P.y+P.h-cam.y,t=S.time,on=(n,q)=>{const p=PIX.PAL[n];PIX.line1(p);q(p);};
    if(P.baFire)on('fire',p=>{for(let i=0;i<P.baFire.n;i++)PIX.flame(x-7+i*7,y,9,t*13+i*2,p);});
    if(P.baInk)on('ink',p=>{for(let i=0;i<3;i++){const q=(t*1.1+i/3)%1;PIX.disc(x-7+i*7,y-6-q*16,2.4*(1-q),p[2]);}});
    if(P.baHold>0)on(P.baIce?'frost':'bind',p=>{if(P.baIce){PIX.keep(.6);PIX.spike(x,y,34,10,0,p);PIX.keep(1);PIX.spike(x-9,y,15,4,-.2,p);PIX.spike(x+9,y,17,4,.2,p);}else for(const o of [6,14])PIX.chain(x-11,y-o,x+11,y-o,p,3);});
    else if(P.baCold>0)on('frost',p=>{for(let i=0;i<2;i++)PIX.sprite(PIX.SP.flakeS,x+Math.cos(t*2+i*3.1)*11,y-12+Math.sin(t*2+i*3.1)*7,p);});
    if(P.baSun>0)on('sun',p=>PIX.sun(x,y-34,3,t*5,p,6));
    if(P.baWet>0)on('water',p=>{for(let i=0;i<2;i++)PIX.sprite(PIX.SP.dropS,x-8+i*16,y-22+((t*26+i*9)%18),p);});}
  PIX.flush();}
/* 특수 공격을 적는 파일이 쓰는 도구 */
const kit={TAU,inCol,elOf,pcx,pcy,mx,my,foot,dirP,rage,inX,floorAt,pFloor,gnd,edge,add,at,near,col,shot,fly,run,beam,boom,show,pull,rd,WARN,DRAW,imgRun,hop,trail:()=>trail};
const api={kit,fixEl,tick,ext:false,mates:null,raid:null,ARTS,ELATK,FIX,own,begin,strike,afflict,clear:()=>{list=[];clearP();},list:()=>list,err:null};
{const _rw=renderWorld;renderWorld=function(){_rw();try{paint();}catch(err){if(!api.err){api.err=err;console.error(err);}g.globalAlpha=1;}};}
return api;})();
