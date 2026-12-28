/* ===== 보스 고유 특수 공격 · 원소 공격 (1탄 전용, 2026-12-28 사용자 요청) =====
   예전에는 큰 적 45마리가 돌진 · 내려찍기 · 세 발 탄(updateGBoss)만 똑같이 썼다. 그 사이사이에
     · 특수 공격(ARTS): 보스마다 하나씩, 서로 다르다.
     · 원소 공격(ELATK): 보스의 원소(머리 위 「내성」과 같은 원소)에 따라 여덟 가지.
   를 끼워 넣는다. 둘 다 반드시 예고(warn)가 먼저 보이고, 맞으면 원소마다 다른 상태가 남는다(afflict).
   체력이 절반 아래면(rage) 더 자주, 더 많이 쓴다. 그림은 스킬과 같은 도트 그림판(PIX)이다.
   큰 녹틸(첫 보스) · 레이드 · 100층 탑 보스는 저마다 패턴이 따로 있어 건드리지 않는다. */
const BossArts=(()=>{
const TAU=Math.PI*2,EM={sun:'태양',fire:'화염',frost:'냉기',shock:'번개',ink:'먹물',bind:'속박',water:'물',wind:'바람'};
/* 이름 · 생김새와 원소가 어긋나던 보스. 약점과 내성도 같이 따라간다 */
const FIX={hb50_boss:'frost',hb70_boss:'ink',hb100_boss:'ink',hb120_boss:'fire',hb140_boss:'sun',hb180_boss:'ink',f06boss:'bind',hd1_boss:'fire',hd3_boss:'sun',hr_boss:'fire',nx_boss:'sun'};
const WEAK={fire:'water',frost:'fire',wind:'frost',bind:'wind',shock:'bind',water:'shock',sun:'ink',ink:'sun'};
for(const id in FIX){const d=MOBS[id],el=FIX[id];if(!d)continue;d.element=el;Object.assign(Elements.profile({d,kind:id}),{el,weak:WEAK[el],res:el});}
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
  Elements.projectile({x:h.x,source:h.src},h.src.d.atk*h.k*(P.baWet>0?1.15:1));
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
const ARTS={
 /* ── 사냥 구역 22 ── */
 hb30_boss:['늪 삼키기',.7,2.2,e=>{const f=dirP(e);e.face=f;show(e,{x:mx(e)+f*20,y:my(e),life:1.7,draw(h,x,y,p){for(let i=0;i<12;i++){const q=1-(h.t*1.4+rd(h.sd,i))%1,yy=(rd(h.sd,i+20)-.5)*70*q;PIX.line(x+f*q*170,y+yy,x+f*(q*170+14),y+yy*1.1,2,p[2+i%3]);}},tick(h,dt){if(Math.abs(pcx()-mx(e))<230&&Math.abs(P.y+P.h-foot(e))<90)pull(mx(e)+f*26,72+rage(e)*22,dt);}});
   col(e,mx(e)+f*42,{wait:1.55,life:.3,w:80,h:58,k:1.4,draw(h,x,y,p,k){const X=PIX,o=22*(1-Math.min(1,h.t*9));for(let i=-3;i<=3;i++){X.spike(x+i*11,y-52-o,20,5,0,p,true);X.spike(x+i*11+5,y+o*.4,20,5,0,p);}}});}],
 hb40_boss:['깨진 렌즈 광선',.7,2.1,e=>{const f=dirP(e);for(const d of rage(e)?[f,-f]:[f])beam(e,{x:mx(e),y:e.y-16,an:d>0?-1.5:Math.PI+1.5,spin:d*1.75,wait:.5+(d===f?0:.45),life:1.2,len:260,w:12,k:1.2});}],
 hb50_boss:['흰 무리 돌진',.7,1.6,e=>{for(let i=0;i<3+rage(e)*2;i++){const d=i%2?-1:1;imgRun(e,edge(pcx()-d*215),d,{wait:.55+i*.42,spd:330,life:1.4,sc:.55,w:30,h:24});}}],
 hb60_boss:['달군 바위 굴리기',.6,1.3,e=>{const f=dirP(e);for(let i=0;i<3+rage(e);i++)shot(e,{y:e.y,wait:.25+i*.4,vx:f*(95+i*38),vy:-240,grav:620,r:10,bounce:5,life:3.4,k:1.2,end:h=>boom(e,h.x,h.y,22),draw(h,x,y,p){PIX.ball(x,y,h.r,PIX.PAL.crush);for(let j=0;j<3;j++){const a=h.x*.09+j*2.1;PIX.line(x,y,x+Math.cos(a)*h.r*.8,y+Math.sin(a)*h.r*.8,2,p[3]);}PIX.flame(x-Math.sign(h.vx)*8,y,10,h.t*16,p);}});}],
 hb70_boss:['포자 구름',.8,1.4,e=>{const m=6+rage(e)*2;for(let i=0;i<m;i++){const a=-Math.PI*(i+.5)/m;shot(e,{y:e.y+4,wait:.3+i*.07,vx:Math.cos(a)*62,vy:Math.sin(a)*34,grav:14,r:5,ghost:true,life:4,k:.9,upd(h,dt){fly(h,dt);h.r=Math.min(18,5+h.t*7);h.vx*=1-dt*.35;h.y=Math.min(h.y,foot(e)-h.r*.6);},draw(h,x,y,p,k){PIX.keep(k>.8?.45:.85);PIX.puff(x,y,h.r,PIX.PAL.leaf);PIX.keep(1);for(let j=0;j<4;j++)PIX.disc(x+Math.cos(h.t*2+j*1.6)*h.r*.7,y+Math.sin(h.t*2.6+j*1.6)*h.r*.6,1.6,p[3]);}});}}],
 hb80_boss:['안개 속으로',.6,2,e=>{const fog=(x,y,w)=>show(e,{x,y,wait:w,life:.9,warn:WARN.none,draw(h,X0,Y0,p,k){PIX.keep(1-k*.8);for(let i=0;i<7;i++)PIX.puff(X0+(rd(h.sd,i)-.5)*70,Y0-rd(h.sd,i+7)*34-k*10,11*(1-k*.4),PIX.PAL.smoke);}});
   fog(mx(e),foot(e),0);e.baHide=1.05;for(let q=0;q<1+rage(e);q++)at(e,.95+q*.75,()=>{const d=P.face||1;hop(e,pcx()-d*46,foot(e))||hop(e,pcx()+d*46,foot(e));e.face=dirP(e);fog(mx(e),foot(e),0);
     add(e,{x:mx(e),y:my(e),wait:.42,life:.35,k:1.25,r:58,warn:(h,x,y,p,k)=>PIX.ring(x,y,58*k,2,p[3]),test:h=>h.t<.2&&Math.hypot(pcx()-h.x,pcy()-h.y)<62,draw(h,x,y,p,k){PIX.keep(1-k*.7);for(let i=0;i<4;i++)PIX.crescent(x,y,26+k*34,i*TAU/4+h.t*9,.16,p);}});});}],
 hb90_boss:['튕기는 큰 톱니',.7,1.2,e=>{for(const d of [-1,1])for(let i=0;i<1+rage(e);i++)run(e,mx(e)+d*24,d,{wait:.3+i*.6,spd:200,w:24,h:26,r:12,life:3.6,k:1.1,x0:mx(e),tick(h){if(Math.abs(h.x-h.x0)>190&&!h.back){h.back=1;h.dir*=-1;}},draw:DRAW.gear});}],
 hb100_boss:['따라오는 먹비',.7,1,e=>{const cy=()=>pFloor()-118;add(e,{x:pcx(),y:cy(),wait:.6,life:3+rage(e),warn:(h,x,y,p,k)=>PIX.puff(x,y,20*k,p),tick(h,dt){h.x+=clamp(pcx()-h.x,-74*dt,74*dt);h.y+=(cy()-h.y)*dt*2;h.dr=(h.dr||0)-dt;if(h.dr<=0){h.dr=.055;shot(e,{x:h.x+rnd(-30,30),y:h.y+10,vy:210,grav:300,r:4,ghost:true,life:.42,k:.8,draw(q,x,y,p){PIX.sprite(PIX.SP.drop,x,y,p);}});}},
   draw(h,x,y,p){for(const [a,b,r] of [[-22,3,11],[22,3,11],[-9,-4,14],[10,-5,14],[0,5,13]])PIX.puff(x+a+Math.sin(h.t*3+a)*1.5,y+b,r,p);}});}],
 hb110_boss:['등딱지 회전',.8,2.6,e=>{e.baV=dirP(e)*250;e.baX0=e.x;e.baW=0;},(e,dt)=>{e.artK='leap';e.vx=e.baV;e.face=Math.floor(S.time*13)%2?1:-1;if(e.hitWall||Math.abs(e.x-e.baX0)>200&&Math.sign(e.x-e.baX0)===Math.sign(e.baV)){e.baV*=-1;e.x+=Math.sign(e.baV)*2;e.baX0=e.x;S.shake=3;boom(e,mx(e),foot(e)-8,24,{test:null});}
   if((e.baW=(e.baW||0)-dt)<=0){e.baW=.07;show(e,{x:mx(e),y:foot(e)-14,life:.18,draw(h,x,y,p,k){PIX.ring(x,y,26-k*8,3,p[3],q=>((q*4+S.time*4)%1)<.6);PIX.disc(x+(rd(h.sd,1)-.5)*48,y+8,2,p[4]);}});}}],
 hb120_boss:['재 발자국',.6,3,e=>{e.baN=3+rage(e);e.baW=0;},(e,dt)=>{e.artK='leap';if(e.air2){if(e.onGround&&e.vy>=0){e.air2=0;e.vx=0;e.baW=.3;S.shake=4;for(const o of [-34,0,34])col(e,mx(e)+o,{wait:.42,life:.45,w:32,h:52,k:1.1,draw:DRAW.flame});}}
   else if((e.baW-=dt)<=0&&e.baN>0){e.baN--;e.vy=-360;e.vx=clamp((pcx()-mx(e))*1.35,-270,270);e.air2=1;}}],
 hb130_boss:['사슬 감옥',.8,2,e=>{const X0=pcx();for(const d of [-1,1])col(e,X0+d*78,{wait:.55,life:2.3,w:12,h:72,k:1.1,tick(h,dt){h.x=inX(h.x-d*30*dt);},draw(h,x,y,p,k){PIX.keep(k>.9?.4:1);for(const o of [-4,4])PIX.chain(x+o,y-h.h,x+o,y,p,Math.sin(h.t*8)*2);PIX.sprite(PIX.SP.knot,x,y-h.h,p);}});
   col(e,X0,{wait:2.5,life:.35,w:56,h:70,k:1.3,draw:DRAW.spike});}],
 hb140_boss:['별똥별',.7,1.8,e=>{for(let i=0;i<7+rage(e)*3;i++){const tx=inX(pcx()+(i%3?rnd(-120,120):rnd(-12,12))),ty=gnd(e,tx),d=dirP(e);add(e,{x:tx-d*110,y:ty-220,wait:.5+i*.21,life:.55,r:8,ty,test:h=>near(h,7),warn(h,x,y,p,k){if(h.wait<.6)WARN.col({w:30,h:16,wait:h.wait},x+d*110,y+220,p,1-h.wait/.6);},upd(h,dt){h.x+=d*200*dt;h.y+=400*dt;},end:h=>boom(e,tx,ty-6,22),
   draw(h,x,y,p){for(let j=5;j>0;j--)PIX.disc(x-d*j*6,y-j*12,5-j*.7,p[j>3?1:2]);PIX.sun(x,y,6,h.t*9,p,5);}});}}],
 hb150_boss:['거울 속의 왕',.7,1.8,e=>{const X0=pcx(),y=gnd(e,X0);[-1,1].concat(rage(e)?[-1,1]:[]).forEach((d,i)=>{const x=edge(X0-d*170);show(e,{x,y:floorAt(x,y-4),wait:i*.5,life:.95,warn:WARN.none,draw(h,a,b,p,k){PIX.keep(k>.8?.4:1);PIX.ell(a,b-32,20,34,p[3],3);PIX.ell(a,b-32,17,31,p[1]);PIX.line(a-9,b-20,a+7,b-50,2,p[4]);PIX.line(a-3,b-14,a+11,b-40,1,p[3]);}});
   imgRun(e,x,d,{wait:.75+i*.5,spd:290,life:1.3,k:1.15,h:40});});}],
 hb160_boss:['솟는 갈비뼈',.8,1.5,e=>{for(let r=0;r<2+rage(e);r++)for(const d of [-1,1])for(let i=0;i<5;i++)col(e,mx(e)+d*(40+i*46+(r%2)*23),{y:floorAt(inX(mx(e)+d*(40+i*46+(r%2)*23)),foot(e)-20),wait:.7+r*.62+i*.05,life:.4,w:20,h:58,draw(h,x,y,p,k){const q=PIX.PAL.paper,z=Math.min(1,h.t*10)*(k>.75?(1-k)*4:1);for(let j=0;j<h.h*z;j+=1){const u=j/h.h;PIX.rect(x+d*(Math.sin(u*2.4)*12-6)-2,y-j,Math.max(2,6-u*4),1,q[u>.8?4:j%9<2?2:3]);}}});}],
 hb170_boss:['값 매기기',.7,2,e=>{for(let i=0;i<5+rage(e)*2;i++)col(e,pcx(),{wait:.5+i*.45,life:.34,w:32,h:50,track(h){if(h.wait>.42){h.x=pcx();h.y=gnd(e,h.x);}},warn(h,x,y,p,k){if(h.wait>.45)return;const q=PIX.PAL.gold;WARN.col(h,x,y,p,1-h.wait/.45);PIX.disc(x,y-58,7,q[1]);PIX.disc(x-1,y-59,5,q[3]);PIX.rect(x-1,y-62,2,7,q[0]);},
   draw(h,x,y,p,k){const z=Math.min(1,h.t*9),X=PIX;for(let j=-2;j<=2;j++){const a=-1.57+j*.38;X.line(x+j*3,y-22*z,x+j*8+Math.cos(a)*4,y-(38+(2-Math.abs(j))*6)*z,4,p[1]);X.disc(x+j*8+Math.cos(a)*4,y-(38+(2-Math.abs(j))*6)*z,2.4,p[3]);}X.disc(x,y-20*z,12*z,p[1]);X.line(x,y,x,y-18*z,9,p[1]);X.disc(x-3,y-22*z,6*z,p[2]);}});}],
 hb180_boss:['책장 넘기기',.7,2.2,e=>{const f=dirP(e),y=gnd(e,pcx());for(let i=0;i<6+rage(e)*3;i++)shot(e,{x:mx(e)+f*10,y:y-(i%2?50:12),wait:.4+i*.36,vx:f*215,r:8,ghost:true,life:1.9,draw:DRAW.book});}],
 hb190_boss:['멈춘 시곗바늘',.8,3.1,e=>{const y=foot(e)-72;show(e,{x:mx(e),y,life:3.1,draw(h,a,b,p){PIX.ring(a,b,34,2,p[2]);for(let i=0;i<12;i++){const q=i*TAU/12;PIX.rect(a+Math.cos(q)*30-1,b+Math.sin(q)*30-1,3,3,p[i%3?2:4]);}}});
   beam(e,{x:mx(e),y,an:-1.57,spin:1.5+rage(e)*.35,wait:.55,life:2.5,len:210,w:8});beam(e,{x:mx(e),y,an:-1.57,spin:-1-rage(e)*.35,wait:.55,life:2.5,len:150,w:12});}],
 hb200_boss:['공허 구멍',.8,2.4,e=>{const x=(pcx()+mx(e))/2,y=gnd(e,x)-34;show(e,{x,y,life:2.2,draw(h,a,b,p){const r=8+h.t*10;PIX.disc(a,b,r,p[0]);PIX.ring(a,b,r+2,2,p[3]);for(let i=0;i<10;i++){const q=1-(h.t+rd(h.sd,i))%1,an=i*TAU/10+h.t*4;PIX.line(a+Math.cos(an)*(r+q*70),b+Math.sin(an)*(r+q*70),a+Math.cos(an+.12)*(r+q*70+8),b+Math.sin(an+.12)*(r+q*70+8),2,p[2+i%2]);}},
   tick(h,dt){if(Math.hypot(pcx()-x,pcy()-y)<210)pull(x,64+rage(e)*20,dt);}});add(e,{x,y,r:66,wait:2.1,life:.4,k:1.45,warn:(h,a,b,p,k)=>PIX.ring(a,b,66,2,p[k>.6?4:2],q=>((q*16)|0)%2===0),test:h=>h.t<.25&&Math.hypot(pcx()-x,pcy()-y)<h.r+4,draw:DRAW.boom});}],
 hb210_boss:['첫 빛의 주먹',.8,1.9,e=>{for(let q=0;q<1+rage(e);q++)col(e,pcx(),{wait:1.05+q*.9,life:.5,w:82,h:120,k:1.5,track(h){if(h.wait>.7){h.x=inX(pcx());h.y=gnd(e,h.x);}},test:h=>h.t<.2&&inCol(h),warn(h,x,y,p,k){if(h.wait<1){WARN.col(h,x,y,p,1-h.wait);fist(x,y-190+k*30,p);}},
   start(h){S.shake=8;for(const d of [-1,1])run(e,h.x+d*30,d,{y:h.y,spd:210,life:.9,w:16,h:20,k:.8,draw:(w,x,y,p)=>{for(let i=0;i<3;i++)PIX.spike(x-d*i*7,y,20-i*5,4,d*.2,p);}});},draw(h,x,y,p,k){PIX.keep(k>.6?1-(k-.6)*2:1);fist(x,y-24-(1-Math.min(1,h.t*14))*120,p);PIX.ell(x,y,50*k+20,6,p[3],3);}});}],
 hb220_boss:['해 떨구기',.8,2.4,e=>{const tx=inX(pcx()),ty=gnd(e,tx),sx=mx(e),sy=e.y-62;add(e,{x:sx,y:sy,r:24,wait:.95,life:1.35,k:1.5,test:h=>Math.hypot(pcx()-h.x,pcy()-h.y)<h.r+5,warn:(h,x,y,p,k)=>PIX.sun(x,y,24*k,k*9,p,10),upd(h){const q=h.t/1.35;h.x=sx+(tx-sx)*q;h.y=sy+(ty-20-sy)*q*q;},
   draw(h,x,y,p){WARN.col({w:150,h:20,wait:h.life},tx-h.x+x,ty-h.y+y,p,h.t/1.35);PIX.sun(x,y,24,h.t*7,p,12);},end:()=>{S.shake=8;boom(e,tx,ty-14,76,{k:1.5});if(rage(e))for(let i=0;i<7;i++){const a=-Math.PI*(i+.5)/7;shot(e,{x:tx,y:ty-16,vx:Math.cos(a)*150,vy:Math.sin(a)*190,grav:360,r:5,ghost:true,life:1.3,k:.8,draw:DRAW.orb});}}});}],
 hb230_boss:['문 닫기',.8,2.2,e=>{const f=dirP(e);for(let i=0;i<3+rage(e);i++){const lo=i%2===0,d=i%2?-f:f;run(e,edge(pcx()-d*200),d,{wait:.6+i*.85,spd:235,life:1.7,w:14,h:lo?26:150,k:1.15,test:h=>Math.abs(pcx()-h.x)<11&&(lo?P.y+P.h>h.y-26&&P.y<h.y:P.y<h.y-34&&P.y>h.y-160),
   draw(h,x,y,p){const q=PIX.PAL.crush,a=lo?0:34,b=lo?26:130;PIX.rect(x-8,y-b,16,b-a,q[1]);for(const o of [-5,0,5])PIX.rect(x+o,y-b,1,b-a,q[0]);for(const j of lo?[7,20]:[42,80,122])PIX.rect(x-9,y-j,18,3,p[2]);PIX.rect(x+h.dir*8,y-b,2,b-a,p[4]);}});}}],
 hb240_boss:['장부 덮기',.8,2.2,e=>{for(let q=0;q<1+rage(e);q++)at(e,q*1.75,()=>{const X0=pcx(),y=gnd(e,X0),s=(Math.random()<.5?-1:1)*rnd(44,88);add(e,{x:X0,y,pal:'shadow',wait:1.35,life:.45,k:1.5,test:h=>h.t<.2&&Math.abs(pcx()-X0)<150&&Math.abs(pcx()-X0-s)>19&&P.y+P.h>y-84&&P.y<y+2,start(){S.shake=8;},
   warn(h,x,b,p,k){const X=PIX,z=X.PAL.paper;for(let i=-150;i<=150;i+=12)if(Math.abs(i-s)>22){X.keep(.3+k*.4);X.rect(x+i-5,b-84,10,2,z[2]);X.rect(x+i-5,b-3,10,3,p[k>.6?3:2]);X.keep(1);}X.rect(x+s-19,b-3,38,3,X.PAL.leaf[3]);for(const o of [-19,18])for(let j=4;j<70;j+=6)X.rect(x+s+o,b-j,1,3,X.PAL.leaf[3]);X.line(x+s-6,b-34,x+s,b-26,2,X.PAL.leaf[4]);X.line(x+s,b-26,x+s+6,b-34,2,X.PAL.leaf[4]);},
   draw(h,x,b,p,k){const X=PIX,z=X.PAL.paper,o=(1-Math.min(1,h.t*11))*70;X.keep(k>.6?1-(k-.6)*2:1);for(const [a,c] of [[-150,s-20],[s+20,150]]){X.rect(x+a,b-40-o,c-a,36,z[3]);X.rect(x+a,b-46-o,c-a,7,p[1]);X.rect(x+a,b-6-o*.2,c-a,6,p[1]);for(let j=0;j<4;j++)X.rect(x+a+5,b-34-o+j*7,c-a-10,1,z[1]);}}});});}],
 /* ── 사냥터 주인 12 ── */
 f03boss:['집게 찍기',.7,1.3,e=>{const f=dirP(e);for(let i=0;i<4+rage(e)*2;i++)col(e,mx(e)+f*(42+i*40),{wait:.4+i*.26,life:.35,w:36,h:44,draw(h,x,y,p){const o=Math.max(0,1-h.t*9)*30,X=PIX,q=X.PAL.seal;X.disc(x,y-30-o,13,q[1]);X.disc(x-3,y-33-o,9,q[2]);X.spike(x-8,y-24-o,24,5,.12,q,true);X.spike(x+8,y-24-o,24,5,-.12,q,true);}});}],
 f06boss:['가시덩굴',.7,1.4,e=>{for(let i=0;i<4+rage(e)*2;i++)col(e,pcx(),{wait:.6+i*.42,life:1.7,w:20,h:46,track(h){if(h.wait>.5){h.x=pcx();h.y=gnd(e,h.x);}},warn(h,x,y,p,k){if(h.wait<.55)WARN.col(h,x,y,p,1-h.wait/.55);},draw(h,x,y,p,k){const q=PIX.PAL.leaf,z=Math.min(1,h.t*7)*(k>.85?(1-k)/.15:1);for(const d of [-1,1])for(let j=0;j<h.h*z;j++){const a=x+d*Math.sin(j*.16+h.sd)*7;PIX.rect(a-1,y-j,3,1,q[j%4?2:1]);if(j%9===4)PIX.line(a,y-j,a+d*5,y-j-4,1,q[4]);}}});}],
 f08boss:['눈덩이 굴리기',.7,1.5,e=>{for(let i=0;i<3+rage(e)*2;i++){const d=i%2?1:-1;run(e,edge(pcx()-d*220),d,{wait:.4+i*.6,spd:150,life:3.2,w:16,h:16,r:8,k:1.1,tick(h,dt){h.r=Math.min(17,8+h.t*4);h.w=h.r*1.7;h.h=h.r*1.8;h.spd+=26*dt;},draw(h,x,y,p){PIX.ball(x,y-h.r,h.r,p);for(let j=0;j<4;j++){const a=h.x*.06+j*1.57;PIX.disc(x+Math.cos(a)*h.r*.6,y-h.r+Math.sin(a)*h.r*.6,1.6,p[2]);}}});}}],
 f10boss:['고래 물뿜기',.7,1.7,e=>{show(e,{x:mx(e),y:e.y+4,life:1.3,draw(h,x,y,p){const z=Math.min(1,h.t*4)*76;PIX.rect(x-5,y-z,10,z,p[2]);PIX.rect(x-2,y-z,4,z,p[4]);for(let i=0;i<6;i++)PIX.disc(x+Math.cos(i*1.05+h.t*8)*15,y-z+Math.sin(i*2+h.t*9)*5,5,p[3]);}});
   for(let i=0;i<9+rage(e)*4;i++)shot(e,{x:mx(e),y:e.y-66,wait:.3+i*.1,vx:rnd(-190,190),vy:rnd(-170,-60),grav:430,r:6,life:3,warn:WARN.none,end:h=>col(e,h.x,{wait:.12,life:.45,w:16,h:24,k:.8,draw:DRAW.spike}),draw:(h,x,y,p)=>PIX.shard(x,y,h.t*7,8,4,p)});}],
 f12boss:['이자 붙는 빛',.8,1.1,e=>{for(let i=0;i<1+rage(e);i++)add(e,{x:mx(e),y:e.y-10,wait:.3+i*.7,life:4.6,r:6,k:1.2,warn:WARN.dot,test:h=>Math.hypot(pcx()-h.x,pcy()-h.y)<h.r+5,upd(h,dt){const a=Math.atan2(pcy()-h.y,pcx()-h.x),s=60;h.x+=Math.cos(a)*s*dt;h.y+=Math.sin(a)*s*dt;h.r=6+h.t*4.4;const n=Math.floor(h.t);if(n>(h.n||0)){h.n=n;floats.push({x:h.x,y:h.y-h.r-4,t:'이자 +'+n*10+'%',life:.7,col:'#ffe07a'});}},end:h=>{S.shake=5;boom(e,h.x,h.y,46,{k:1.3});},draw:DRAW.orb});}],
 f14boss:['매듭 조이기',.6,2,e=>{for(let i=0;i<1+rage(e);i++)at(e,i*1.25,()=>{const x=pcx(),y=pcy();add(e,{x,y,wait:.55,life:.95,k:1.35,R:96,warn:(h,a,b,p,k)=>PIX.ring(a,b,96,2,p[3],q=>((q*20)|0)%2===0),upd(h){h.R=96*(1-h.t/.95);},test:h=>{const d=Math.hypot(pcx()-x,pcy()-y);return h.R<22?d<30:Math.abs(d-h.R)<8;},
   draw(h,a,b,p){const n=16;for(let j=0;j<n;j++){const q=j*TAU/n+h.t*2,q2=(j+1)*TAU/n+h.t*2;PIX.chain(a+Math.cos(q)*h.R,b+Math.sin(q)*h.R,a+Math.cos(q2)*h.R,b+Math.sin(q2)*h.R,p);}if(h.R<30)PIX.sprite(PIX.SP.knot,a,b,p,{s:2});}});});}],
 f16boss:['항로 지우기',.8,2.2,e=>{const y=pFloor();for(let i=0;i<3+rage(e)*2;i++)beam(e,{x:pcx()-240,y:y-(i%2?46:10),an:0,len:480,w:i%2?26:16,wait:.75+i*.62,life:.32,k:1.2,draw(h,x,b,p,k){PIX.keep(1-k*.6);const w=h.w*(1-k*.5);PIX.rect(x,b-w/2,480,w,p[0]);PIX.rect(x,b-w/2,480,2,p[3]);PIX.rect(x,b+w/2-2,480,2,p[3]);for(let j=0;j<12;j++)PIX.disc(x+rd(h.sd,j)*480,b+(rd(h.sd,j+5)-.5)*w*1.6,2,p[4]);}});}],
 f18boss:['봉인 도장',.8,2.3,e=>{const m=4+rage(e)*2;for(let i=0;i<m;i++){const x=inX(pcx()+(i-(m-1)/2)*58+rnd(-10,10));col(e,x,{wait:.55+i*.2,life:.25,w:36,h:44,k:1.05,start(){S.shake=3;},draw(h,a,b,p){const q=PIX.PAL.seal,o=Math.max(0,1-h.t*10)*50;PIX.rect(a-5,b-40-o,10,20,q[1]);PIX.rect(a-16,b-20-o,32,14,q[2]);PIX.rect(a-16,b-8-o,32,4,q[1]);}});
   col(e,x,{wait:2.5,life:.4,w:46,h:60,k:1.15,warn(h,a,b,p,k){if(h.wait<1.7){PIX.sprite(PIX.SP.seal,a,b-5,PIX.PAL.seal,{s:1});if(h.wait<.6)WARN.col(h,a,b,PIX.PAL.seal,1-h.wait/.6);}},draw(h,a,b,p,k){PIX.keep(1-k*.7);PIX.sprite(PIX.SP.seal,a,b-26,PIX.PAL.seal,{s:3});PIX.ell(a,b,24+k*8,5,PIX.PAL.seal[3],2);}});}}],
 f20boss:['눈먼 메아리',.8,2.1,e=>{for(let i=0;i<3+rage(e);i++)add(e,{x:mx(e),y:foot(e),wait:.5+i*.62,life:1.45,warn(h,x,y,p,k){PIX.ell(x,y-4,30*(1-k)+4,9*(1-k)+2,p[3],2);},test:h=>Math.abs(Math.abs(pcx()-h.x)-(20+h.t*175))<9&&P.y+P.h>h.y-16&&P.y<h.y+4,draw(h,x,y,p,k){const r=20+h.t*175;PIX.keep(k>.8?.5:1);PIX.ell(x,y-2,r,r*.16,p[2],3);PIX.ell(x,y-3,r-3,r*.15,p[4],1.4);for(const d of [-1,1]){PIX.spike(x+d*r,y,17,5,-d*.25,p);PIX.spike(x+d*(r-8),y,10,4,-d*.2,p);}}});}],
 f22boss:['붉은 줄 긋기',.7,2.1,e=>{[-.75,.32,-.3,.8,0,1.2].slice(0,4+rage(e)*2).forEach((a,i)=>at(e,i*.34,()=>beam(e,{x:pcx()-Math.cos(a)*200,y:pcy()-Math.sin(a)*200,an:a,len:400,w:9,wait:.72,life:.24,pal:'seal',warn(h,x,y,p,k){PIX.line(x,y,x+Math.cos(a)*400*Math.min(1,k*1.8),y+Math.sin(a)*400*Math.min(1,k*1.8),1,p[2]);}})));}],
 f24boss:['멈춘 빛살',.8,2.2,e=>{for(let q=0;q<1+rage(e);q++)at(e,q*1.5,()=>{const m=13,gap=Math.floor(Math.random()*m),x=pcx(),y=pcy()-4;for(let i=0;i<m-3;i++){const a=(gap+i)*TAU/m;shot(e,{x:x+Math.cos(a)*92,y:y+Math.sin(a)*92,wait:1.15,vx:-Math.cos(a)*210,vy:-Math.sin(a)*210,r:6,ghost:true,life:.85,k:1.1,warn(h,X0,Y0,p,k){PIX.shard(X0,Y0,a,7*Math.min(1,k*3),3.4,PIX.PAL.sun);if(k>.7)PIX.sprite(PIX.SP.sparkS,X0,Y0,p);},draw:(h,X0,Y0)=>PIX.shard(X0,Y0,a,10,4,PIX.PAL.sun)});}
   show(e,{x,y,life:1.1,draw(h,X0,Y0,p,k){PIX.keep(.6);PIX.ring(X0,Y0,14,2,p[3]);PIX.line(X0,Y0,X0,Y0-9,2,p[4]);PIX.line(X0,Y0,X0+6,Y0,2,p[4]);}});});}],
 f25boss:['천 번째 셈',.8,2.6,e=>{const f=dirP(e),X0=pcx();for(let r=0;r<1+rage(e);r++)for(let i=0;i<14;i++){if(i%5===4)continue;const d=r?-f:f;col(e,X0+d*(i-7)*27,{wait:.6+i*.12+r*1.4,life:.36,w:16,h:92,draw(h,x,y,p,k){const z=Math.min(1,h.t*10);PIX.keep(1-k*.5);PIX.line(x-3,y-92,x-3+5*z,y-92+92*z,8,p[1]);PIX.line(x-3,y-92,x-3+5*z,y-92+92*z,4,p[3]);}});}}],
 /* ── 이야기 · 던전 · 지역 ── */
 gyeop:['겹쳐 덮치기',.7,1.8,e=>{[0,-62,62].concat(rage(e)?[0]:[]).forEach((o,i)=>col(e,pcx()+o,{wait:.7+i*.4,life:.35,w:42,h:46,sc:.85,track(h){if(o===0&&h.wait>.6){h.x=pcx();h.y=gnd(e,h.x);}},start(){S.shake=4;},img(h,x,y,p,k){if(h.wait>0)return;DRAW.image(e,-1)(h,x,y-Math.max(0,1-h.t*9)*70,p,k);},draw(h,x,y,p,k){PIX.ell(x,y,22+k*20,5,p[3],2);}}));}],
 hd1_boss:['모닥불 앞발',.8,1.5,e=>{const f=dirP(e);S.shake=6;for(const d of rage(e)?[f,-f]:[f])for(let i=0;i<7;i++)col(e,mx(e)+d*(36+i*30),{wait:.35+i*.11,life:.75,w:30,h:38+i*7,k:1.15,draw(h,x,y,p,k){DRAW.flame(h,x,y,p,k);if(h.t<.16)for(const q of [-7,0,7])PIX.line(x+q-d*8,y-46,x+q+d*8,y-4,2,p[4]);}});}],
 hd2_boss:['우는 칼바람',.7,1.7,e=>{const y=gnd(e,pcx()),f=dirP(e);for(let i=0;i<4+rage(e)*2;i++)shot(e,{y:y-(i%2?48:13),wait:.35+i*.32,vx:(i%3===2?-f:f)*330,r:11,ghost:true,life:2.2,upd(h,dt){h.vx-=(h.a0||(h.a0=Math.sign(h.vx)*330))*dt;h.x+=h.vx*dt;},draw(h,x,b,p){PIX.crescent(x,b,14,h.t*16,.45,p);}});}],
 hd3_boss:['별 우물',.9,2.2,e=>{const X0=pcx();for(let r=0;r<2+rage(e);r++)for(let i=-4;i<=4;i++)if((i+r)%2===0)col(e,X0+i*38,{wait:.85+r*.75,life:.42,w:30,h:150,k:1.1,draw(h,x,y,p,k){const w=11*(1-k*.6);PIX.keep(1-k*.5);PIX.rect(x-w,y-h.h,w*2,h.h,p[2]);PIX.rect(x-w*.5,y-h.h,w,h.h,p[4]);PIX.ell(x,y,17,4,p[3],2);PIX.sprite(PIX.SP.spark,x,y-20-k*90,p,{s:2});}});}],
 hd4_boss:['맴도는 금서',.8,2.7,e=>{const m=5+rage(e)*2;for(let i=0;i<m;i++)add(e,{x:mx(e),y:my(e),wait:.4,life:3.2,r:9,k:1.05,test:h=>near(h,7),warn:WARN.none,upd(h){const a=i*TAU/m+h.t*2.5,r=28+h.t*46;h.x=mx(e)+Math.cos(a)*r;h.y=my(e)-6+Math.sin(a)*r*.8;},draw(h,x,y,p){DRAW.book(h,x,y,p);PIX.sprite(PIX.SP.sparkS,x,y-10,p);}});}],
 hd5_boss:['밑바닥 무너짐',.8,2.6,e=>{for(let i=0;i<2+rage(e);i++)col(e,pcx(),{wait:1.1+i*1.05,life:.5,w:140,h:54,k:1.45,track(h){if(h.wait>1){h.x=pcx();h.y=gnd(e,h.x);}},warn(h,x,y,p,k){if(h.wait>1.02)return;const q=1-h.wait/1.02;WARN.col(h,x,y,p,q);for(let j=0;j<7;j++)PIX.line(x+(j-3)*20,y+2,x+(j-3)*20+rd(h.sd,j)*14-7,y+2+9*q,2,p[0]);},start(){S.shake=8;},draw(h,x,y,p,k){PIX.keep(1-k*.6);for(let j=-3;j<=3;j++){const o=rd(h.sd,j+4);PIX.shard(x+j*20,y-(20+o*40)*Math.sin(k*Math.PI),o*6+h.t*8,12+o*8,7,PIX.PAL.smoke);}PIX.ell(x,y,72,7,p[0]);PIX.ell(x,y,72,7,p[3],2);}});}],
 kd_boss:['지워지지 않는 줄',.8,1.6,e=>{const f=dirP(e);col(e,pcx()-f*110,{wait:.7,life:3.3+rage(e),w:14,h:230,k:1.15,tick(h,dt){h.x+=clamp(pcx()-h.x,-1,1)*Math.min(70,30+h.t*16)*dt;h.y=gnd(e,h.x);},draw(h,x,y,p,k){PIX.keep(k>.9?.5:1);for(let j=0;j<230;j+=2){const o=Math.sin(j*.11+h.t*13)*2;PIX.rect(x-6+o,y-j,12,2,p[1]);PIX.rect(x-2+o,y-j,5,2,p[3]);}PIX.splat(x,y-2,8,()=>rd(h.sd,Math.floor(h.t*9)),p,7);}});}],
 hr_boss:['등잔불 던지기',.7,1.4,e=>{const m=4+rage(e)*2;for(let i=0;i<m;i++){const tx=inX(pcx()+(i-(m-1)/2)*48),ty=gnd(e,tx),sx=mx(e),sy=e.y,T=.9;add(e,{x:sx,y:sy,wait:.2+i*.18,life:T,test:h=>near(h,6),warn:WARN.none,upd(h){const q=1-h.life/T;h.x=sx+(tx-sx)*q;h.y=sy+(ty-sy)*q-Math.sin(q*Math.PI)*100;},end:()=>{boom(e,tx,ty-8,20,{test:null});col(e,tx,{y:ty,wait:0,life:2.4,w:38,h:17,k:.85,draw:DRAW.flame});},
   draw(h,x,y,p){PIX.ell(tx-h.x+x,ty-h.y+y,18,3,p[3],1.4);PIX.sprite(PIX.SP.lantern,x,y,p,{s:1});PIX.flame(x,y-5,9,h.t*18,p);}});}}],
 as_boss:['되감기',.8,2.2,e=>{const t=trail.slice(-9);t.forEach((q,i)=>add(e,{x:q.x,y:q.y,wait:.85+(t.length-i)*.16,life:.32,r:20,k:1.15,test:h=>h.t<.18&&Math.hypot(pcx()-h.x,pcy()-h.y)<24,warn(h,x,y,p,k){PIX.ring(x,y,11,1,p[2]);const a=-h.wait*8;PIX.line(x,y,x+Math.cos(a)*8,y+Math.sin(a)*8,2,p[4]);PIX.line(x,y,x+Math.cos(a*.3)*5,y+Math.sin(a*.3)*5,2,p[3]);if(k>.7)PIX.ring(x,y,20,2,p[3]);},draw:DRAW.boom}));
   if(rage(e))for(let i=0;i<3;i++)col(e,pcx()+(i-1)*50,{wait:2.5,life:.35,w:30,draw:DRAW.spike});}],
 nx_boss:['조명 큐',.8,2.6,e=>{for(let i=0;i<3+rage(e);i++)col(e,pcx()+(i-1)*110,{wait:1.3+i*.55,life:.4,w:44,h:230,k:1.25,track(h,dt){if(h.wait>.4){h.x+=clamp(pcx()-h.x,-150*dt,150*dt);h.y=gnd(e,h.x);}},warn(h,x,y,p,k){const l=h.wait<.4;PIX.keep(l?.55:.22);for(let j=0;j<230;j+=2){const w=22*(1-j/300);PIX.rect(x-w,y-j,w*2,1,p[3]);}PIX.keep(1);PIX.ell(x,y,22,4,p[l?4:3],2);},draw(h,x,y,p,k){PIX.keep(1-k*.6);PIX.rect(x-15,y-230,30,230,p[3]);PIX.rect(x-8,y-230,16,230,p[4]);PIX.ell(x,y,26+k*10,6,p[3],2);for(let j=0;j<6;j++)PIX.sprite(PIX.SP.petal,x+(rd(h.sd,j)-.5)*50,y-30*rd(h.sd,j+3)-k*30,PIX.PAL.seal);}});}],
 awshadow:['그림자 베기',.7,2.6,e=>{for(let i=0;i<3+rage(e);i++)at(e,i*.72,()=>{const d=i%2?-1:1;hop(e,pcx()+d*52,foot(e));e.face=dirP(e);const x=pcx(),y=pcy();for(const a of [.7,Math.PI-.7])beam(e,{x:x-Math.cos(a)*62,y:y-Math.sin(a)*62,an:a,len:124,w:10,wait:.5,life:.22,k:1.2});});}]};
function fist(x,y,p){const X=PIX;X.rect(x-20,y-60,40,46,p[1]);X.rect(x-14,y-60,14,46,p[2]);X.disc(x,y,31,p[1]);X.disc(x-3,y-3,27,p[2]);for(let i=0;i<4;i++){X.disc(x-21+i*14,y+15,9,p[1]);X.disc(x-22+i*14,y+13,7,p[3]);}X.line(x+8,y-4,x+27,y+3,9,p[1]);X.line(x+8,y-5,x+25,y+1,6,p[3]);X.rect(x-20,y-24,40,5,p[4]);}

/* ---------- 소리 ---------- */
const SND={fire:[[300,1100,.5,'noise',.09,0,1.2],[90,60,.4,'sawtooth',.05]],frost:[[2600,3600,.3,'sine',.04],[5000,1800,.4,'noise',.05,0,4]],shock:[[2400,500,.16,'square',.05],[6000,1800,.25,'noise',.08,0,3]],ink:[[420,130,.4,'sine',.08],[500,200,.35,'noise',.05,0,1]],
 bind:[[1250,900,.18,'square',.03],[2700,2400,.2,'sine',.03,.08],[1300,950,.18,'square',.03,.16]],sun:[[520,1040,.5,'triangle',.06],[780,1560,.5,'sine',.04,.06]],water:[[250,800,.6,'noise',.08,0,.9],[160,80,.5,'sine',.06]],wind:[[300,1700,.7,'noise',.08,0,2.4]]};
const cry=(e,sp)=>{try{const s=SND[elOf(e)];mobSay(e,'ba_'+(sp?'s_':'e_')+elOf(e),sp?s.concat([[70,45,.6,'sawtooth',.07]]):s,.2);}catch(_){}};

/* ---------- 보스 움직임 사이에 끼우기 ---------- */
function begin(e,sp){const a=sp?ARTS[e.d.id]:ELATK[elOf(e)];e.state='art';e.vx=0;e.face=dirP(e);e.artK='tele';e.baHide=0;e.art={sp,name:a[0],t:sp?a[1]:.35,go:false};
  floats.push({x:mx(e),y:e.y-26,t:sp?'「'+a[0]+'」':EM[elOf(e)]+' · '+a[0],life:1.5,col:sp?'#ffd27a':(EL[elOf(e)].c?EL[elOf(e)].c[1]:'#ffffff')});if(sp)cry(e,true);}
function tier(e){return e.d.lv>=160?2:e.d.lv>=80?1:0;}
function tick(e,dt){const a=e.art,A0=a.sp?ARTS[e.d.id]:ELATK[elOf(e)];e.cd=1;e.flash-=dt;e.hpShow=4;a.t-=dt;e.vx=a.go&&a.sp&&A0[4]?e.vx:0;
  if(!a.go){if(a.t<=0){a.go=true;a.t=a.sp?A0[2]:1.1;if(a.sp)A0[3](e);else{A0[1](e,tier(e));cry(e);}}}
  else{if(a.sp&&A0[4])A0[4](e,dt);if(a.t<=0&&(e.onGround||a.t<-1.5))finish(e);}
  e.vy=Math.min(e.vy+1000*dt,520);moveX(e,e.vx*dt);moveY(e,e.vy*dt);
  if(!(e.baHide>0)&&overlap(P,e))hurtPlayer(e.d.atk*(a.go&&a.sp&&A0[4]?1.25:1),mx(e));}
function finish(e){e.state='walk';e.cd=1.1;e.vx=0;e.art=null;e.artK=null;e.baHide=0;e.air2=0;}
const own=e=>!!(e&&e.gb&&!e.twBoss&&!e.rb&&!e.gb.raid&&e.d&&ARTS[e.d.id]);
{const _um=updateMob;updateMob=function(e,dt){if(!own(e)||e.gone||e.state==='bound')return _um(e,dt);
  if(e.baS==null){e.baS=5.5;e.baE=2;}e.baS-=dt;e.baE-=dt;if(e.baHide>0)e.baHide-=dt;
  if(e.state==='walk'&&e.cd<=dt&&S.state==='play'&&Math.abs(pcx()-mx(e))<330&&Math.abs(P.y+P.h-foot(e))<200){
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
    if(h.test&&P.inv<=0&&P.dashT<=0&&S.state==='play'&&h.test(h))strike(h);}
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
const api={ARTS,ELATK,FIX,own,begin,strike,afflict,clear:()=>{list=[];clearP();},list:()=>list,err:null};
{const _rw=renderWorld;renderWorld=function(){_rw();try{paint();}catch(err){if(!api.err){api.err=err;console.error(err);}g.globalAlpha=1;}};}
return api;})();
