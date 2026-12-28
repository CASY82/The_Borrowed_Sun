/* ===== 2탄 · 새벽 각성 나머지 액티브 고유 연출 51종 (q23 궁극기 · q24 기본 스킬과 같은 틀) =====
   - 빌드 스킬 36종(9빌드 × 핵심·보조·연계·연계기): 빌드마다 「모양」(숯·반딧불·새벽 물때·렌즈·짙은 밤·새벽 바람·작은 해·매듭 실·긴 그림자)이 있고,
     스킬 판정 모양(투사·고리·기둥·튕김·소환·부채·바닥·비·한 점·여럿)에 맞춰 큰 머리·꼬리·폭발·바닥·고리를 그 빌드의 모양으로 그린다. 연계기(파문)는 두 겹 고리 + 바닥 물결.
   - 방어 6종(원 안으로·벌어진 원·빛 갑판·렌즈 껍질·새벽 바다 건너기·꺼지지 않는 해): 새벽을 감싸는 각자 다른 껍질, 실제 지속 시간 동안.
   - 「동료」 줄기 9종(모두 앞으로·한꺼번에·뒤로 물러서·렌즈 박자 맞추기·셈해 치기·뼈배에 태우기·같이 건너자·건넨 해 셋·남는 사람): 동료를 향한 각자 다른 그림.
   피해·판정·쿨타임은 그대로 두고 그림만 바꾼다(고유 연출이 뜬 시전에선 1탄 공용 스프라이트 연출을 뺀다). 시전 성공(쿨타임이 새로 걸림)·새벽 시점일 때만. 궁극기는 q23 이 맡는다. */
(function(){
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),R=Math.round;
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const dawnOn=()=>typeof g2On==='function'&&g2On()&&(!S.g2.pov||S.g2.pov==='dawn');
function glow(x,y,r,col,a){if(a<=0||r<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
const dawnPos=cam=>({x:P.x+P.w/2-cam.x,y:P.y+P.h/2-cam.y,gy:P.y+P.h-cam.y});
const mPos=(m,cam)=>({x:m.x+m.w/2-cam.x,y:m.y+m.h/2-cam.y,gy:m.y+m.h-cam.y,top:m.y-cam.y});
function tgPos(v,i,cam){const t=v.tg[i];if(!t)return null;const e=t.e;if(e&&!e.gone){t.x=e.x+e.w/2;t.y=e.y+e.h/2;t.gy=e.y+e.h;}return {x:t.x-cam.x,y:t.y-cam.y,gy:t.gy-cam.y};}
function shake(v,k,n){if(!v.flags[k]){v.flags[k]=1;S.shake=Math.max(S.shake||0,n);}}
const liveM=()=>mates.filter(m=>!m.down);

/* ---------- 빌드마다 모양 ----------
   col 빛 색 · hi 밝은 심 색 · mo 작은 조각(x,y,크기,알파,시간,i)
   head 날아가는 큰 머리(x,y,크기,방향,알파,시간) · burst 맞는 순간(x,y,반지름,진행 0~1,알파,씨앗)
   ground 바닥(x,바닥y,반폭,알파,시간,틱 맥박) · colm 기둥(x,바닥y,반폭,높이,알파,시간) · ring 퍼지는 고리(x,y,반지름,알파,시간) */
const TAU=Math.PI*2;
function add(fn){g.globalCompositeOperation='lighter';fn();g.globalCompositeOperation='source-over';}
function poly(c,p){g.fillStyle=c;g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.closePath();g.fill();}
function disc(c,x,y,r){g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fill();}
function oval(c,x,y,rx,ry){g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,7);g.fill();}
function hoop(c,w,x,y,rx,ry,a0,a1,rot){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot||0,a0||0,a1===undefined?7:a1);g.stroke();}
function seg(c,w,x0,y0,x1,y1){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();}
/* 불꽃 혀: 바깥 붉은 혀 + 안쪽 노란 혀 */
function tongue(x,y,w,h,t,i,a){const s=Math.sin(t*13+i*2.1)*w*.6;for(const [k,c] of [[1,'255,90,30'],[.62,'255,170,60'],[.32,'255,244,190']])poly(`rgba(${c},${a})`,[x-w*k,y,x-w*k*.6+s*.3,y-h*k*.55,x+s,y-h*k,x+w*k*.7+s*.3,y-h*k*.5,x+w*k,y]);}
/* 번개: 굵은 빛 + 흰 심 */
function zap(x0,y0,x1,y1,n,jit,seed,col,w,a){const r=rng(seed),p=[[x0,y0]],dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1;for(let i=1;i<n;i++){const k=i/n,j=(r()-.5)*jit*2;p.push([x0+dx*k-dy/L*j,y0+dy*k+dx/L*j]);}p.push([x1,y1]);
  for(const [c,ww,aa] of [[col,w*2.4,.35],[col,w*1.2,.8],['255,255,245',w*.5,1]]){g.strokeStyle=`rgba(${c},${aa*a})`;g.lineWidth=ww;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();}}
/* 얼음 조각 · 두 면이 다른 밝기 */
function shard(x,y,len,w,an,a){const c=Math.cos(an),s=Math.sin(an),tx=x+c*len,ty=y+s*len;poly(`rgba(90,170,240,${a})`,[x-s*w,y+c*w,tx,ty,x-c*w*.6,y-s*w*.6]);poly(`rgba(220,245,255,${a})`,[x+s*w,y-c*w,tx,ty,x-c*w*.6,y-s*w*.6]);}
/* 초승달 날 */
function crescent(c,x,y,r,an,fat){g.fillStyle=c;g.beginPath();g.arc(x,y,r,an-1.35,an+1.35);g.quadraticCurveTo(x+Math.cos(an)*r*(1-fat),y+Math.sin(an)*r*(1-fat),x+Math.cos(an-1.35)*r,y+Math.sin(an-1.35)*r);g.closePath();g.fill();}
/* 매듭: 엇갈린 고리 셋 */
function knotAt(x,y,s,rot,a,w){for(let k=0;k<3;k++){const an=rot+k*TAU/3;hoop(`rgba(150,100,40,${.7*a})`,(w||2)+1.5,x+Math.cos(an)*s*.55,y+Math.sin(an)*s*.55,s*.75,s*.42,0,7,an);hoop(`rgba(255,238,185,${a})`,w||2,x+Math.cos(an)*s*.55,y+Math.sin(an)*s*.55,s*.75,s*.42,0,7,an);}}
/* 그림자 손: 보랏빛 테두리를 두른 검은 손. an = 손가락이 뻗는 쪽 */
function shadeHand(x,y,s,an,a,grip){g.save();g.translate(x,y);g.rotate(an);for(const [c,o] of [[`rgba(190,120,255,${a})`,1.4],[`rgba(26,8,46,${a})`,0]]){g.fillStyle=c;g.beginPath();g.ellipse(-s*.1,0,s*.62+o,s*.55+o,0,0,7);g.fill();
    for(let f=0;f<4;f++){const yy=(f-1.5)*s*.3,l=s*(f===1||f===2?1.15:.9)*(1-(grip||0)*.55);g.beginPath();g.moveTo(s*.2,yy-s*.15-o);g.lineTo(s*.35+l+o,yy*1.25);g.lineTo(s*.2,yy+s*.15+o);g.closePath();g.fill();}
    g.beginPath();g.moveTo(-s*.2,s*.4+o);g.lineTo(s*.45+o,s*.95+o);g.lineTo(s*.25,s*.3);g.closePath();g.fill();}g.restore();}
const TH={
 /* 숯 · 불덩이와 불꽃 혀 */
 d1b0:{col:'255,120,40',hi:'255,236,170',
  mo:(x,y,s,a,t,i)=>{g.fillStyle=`rgba(255,${110+(i*37%110)},40,${a})`;g.fillRect(R(x-s*.6),R(y-s*.6),R(s*1.2)||1,R(s*1.2)||1);},
  head:(x,y,s,dir,a,t)=>{add(()=>glow(x,y,s*2.8,'255,110,30',.75*a));for(let i=0;i<7;i++){const k=i/6,yy=(k-.5)*s*1.5,l=s*(2.6-Math.abs(k-.5)*2.6)+Math.sin(t*30+i*2)*3;poly(`rgba(255,${80+i%3*40},30,${.85*a})`,[x,y+yy-s*.3,x-dir*l,y+yy*.6,x,y+yy+s*.3]);}
   disc(`rgba(255,120,40,${a})`,x,y,s);disc(`rgba(255,205,90,${a})`,x+dir*s*.15,y,s*.68);disc(`rgba(255,252,225,${a})`,x+dir*s*.3,y,s*.36);hoop(`rgba(70,22,10,${.8*a})`,1.5,x,y,s*.86,s*.86,t*9,t*9+4.4);},
  burst:(x,y,r,k,a,seed)=>{const q=1-k,e=1-q*q;add(()=>glow(x,y,r*1.5,'255,120,40',.85*q*a));for(let i=0;i<9;i++){const an=i/9*TAU+seed,rr=r*e,w=r*.24*q+1,c=Math.cos(an),s=Math.sin(an);poly(`rgba(255,${100+i%3*60},40,${q*a})`,[x+c*rr*.35-s*w,y+s*rr*.35+c*w,x+c*(rr+r*.35),y+s*(rr+r*.35),x+c*rr*.35+s*w,y+s*rr*.35-c*w]);}
   disc(`rgba(255,244,200,${q*a})`,x,y,r*.42*q);for(let i=0;i<5;i++)disc(`rgba(50,34,34,${.4*q*a})`,x+Math.cos(i*1.3+seed)*rngR(i)*r*e,y-r*.5*k-Math.abs(Math.sin(i))*r*.6*e,r*.2*(.5+k));},
  ground:(x,gy,w,a,t,p)=>{add(()=>{oval(`rgba(255,90,30,${(.3+.3*p)*a})`,x,gy,w,9);oval(`rgba(255,190,90,${.3*a})`,x,gy,w*.7,5);});const n=Math.max(8,R(w/7));for(let i=0;i<n;i++){const f=(i+.5)/n*2-1;tongue(x+f*w*.95,gy+3-Math.abs(f)*2,5,(12+(i*7%13))*(1+p*.7)*(1-Math.abs(f)*.4),t,i,.85*a);}},
  colm:(x,gy,w,h,a,t)=>{add(()=>glow(x,gy-h*.35,w*2.6,'255,110,40',.55*a));for(const [o,ww,hh] of [[-.75,.5,.62],[.8,.5,.55],[-.4,.62,.85],[.42,.6,.78],[0,.8,1],[-.95,.35,.36],[.98,.35,.4]])tongue(x+o*w,gy+2,w*ww,h*hh*(.93+.07*Math.sin(t*17+o*9)),t,R(o*7)+8,.8*a);},
  ring:(x,y,r,a,t)=>{hoop(`rgba(255,110,30,${.8*a})`,5,x,y,r,r*.5);hoop(`rgba(255,220,130,${a})`,2,x,y,r,r*.5);const n=Math.max(12,R(r/6));for(let i=0;i<n;i++){const an=i/n*TAU+t;tongue(x+Math.cos(an)*r,y+Math.sin(an)*r*.5+2,4.5,14+(i%3)*4,t,i,.9*a);}}},
 /* 반딧불 · 빛나는 날벌레와 연둣빛 번개 */
 d1b1:{col:'150,255,90',hi:'246,255,208',
  mo:(x,y,s,a,t,i)=>{const fl=.6+.4*Math.sin(t*30+i);add(()=>glow(x,y,s*3,'170,255,100',.7*a*fl));g.fillStyle=`rgba(246,255,208,${a})`;g.fillRect(R(x)-1,R(y)-1,2,2);},
  head:(x,y,s,dir,a,t)=>{const f=Math.sin(t*55)*.5+.6;add(()=>glow(x,y,s*2.8,'140,255,80',.8*a));for(const k of [-1,1]){g.fillStyle=`rgba(225,255,235,${.65*a})`;g.beginPath();g.ellipse(x-dir*s*.3,y-s*.75*f,s*.9,s*.42,k*.55,0,7);g.fill();}
   g.fillStyle=`rgba(44,52,30,${a})`;g.beginPath();g.ellipse(x+dir*s*.45,y,s*.5,s*.36,0,0,7);g.fill();g.fillStyle=`rgba(210,255,120,${a})`;g.beginPath();g.ellipse(x-dir*s*.3,y+s*.05,s*.7,s*.5,0,0,7);g.fill();disc(`rgba(255,255,235,${a})`,x-dir*s*.35,y,s*.28);zap(x-dir*s,y,x-dir*s*2.6,y+Math.sin(t*40)*s*.7,4,s*.5,(t*30)|0,'150,255,90',1.4,a);},
  burst:(x,y,r,k,a,seed)=>{const q=1-k;add(()=>glow(x,y,r*1.4,'150,255,90',.8*q*a));for(let i=0;i<6;i++){const an=i/6*TAU+seed;zap(x+Math.cos(an)*r*k*.4,y+Math.sin(an)*r*k*.4,x+Math.cos(an)*r*(.5+k*.7),y+Math.sin(an)*r*(.5+k*.7),4,r*.16,i*31+R(k*7),'150,255,90',1.8*q+.4,q*a);}disc(`rgba(250,255,225,${q*a})`,x,y,r*.3*q);},
  ground:(x,gy,w,a,t,p)=>{add(()=>oval(`rgba(120,240,80,${(.2+.2*p)*a})`,x,gy,w,8));for(let i=0;i<4;i++)zap(x-w+i*w/2,gy-2,x-w+(i+1)*w/2,gy-2,5,7,i*7+((t*12)|0),'150,255,90',1.4,a*(.5+.5*p));},
  colm:(x,gy,w,h,a,t)=>{add(()=>glow(x,gy-h*.4,w*2.4,'140,255,80',.5*a));for(let i=0;i<3;i++)zap(x+(i-1)*w*.4,gy-h,x+(i-1)*w*.2,gy,8,w*.4,i*13+((t*18)|0),'150,255,90',i===1?3:1.5,a);},
  ring:(x,y,r,a,t)=>{const n=16,f=(t*20)|0,rr=rng(f+3),p=[];for(let i=0;i<n;i++){const an=i/n*TAU,j=1+(rr()-.5)*.16;p.push([x+Math.cos(an)*r*j,y+Math.sin(an)*r*.5*j]);}for(let i=0;i<n;i++){const b=p[(i+1)%n];zap(p[i][0],p[i][1],b[0],b[1],3,4,i+f,'150,255,90',1.7,a);if(i%3===0)TH.d1b1.head(p[i][0],p[i][1]-6,4,1,a,t+i);}}},
 /* 새벽 물때 · 물결 앞머리와 얼음 조각 */
 d1b2:{col:'110,190,255',hi:'240,252,255',
  mo:(x,y,s,a,t,i)=>shard(x,y+s,s*2,s*.7,-Math.PI/2+Math.sin(i)*.5,a),
  head:(x,y,s,dir,a,t)=>{add(()=>glow(x,y,s*2.6,'100,180,255',.65*a));for(let i=0;i<3;i++){g.fillStyle=`rgba(${['50,120,210','90,180,245','200,240,255'][i]},${.85*a})`;g.beginPath();const k=1-i*.24;g.moveTo(x-dir*s*2.8*k,y+s*.8*k);g.quadraticCurveTo(x-dir*s*.6,y-s*1.7*k,x+dir*s*.9*k,y-s*.9*k);g.quadraticCurveTo(x+dir*s*1.5*k,y-s*.1,x+dir*s*.3*k,y-s*.25*k);g.quadraticCurveTo(x+dir*s*.7*k,y+s*.6*k,x+dir*s*.9*k,y+s*.8*k);g.closePath();g.fill();}
   for(let i=0;i<5;i++)disc(`rgba(245,253,255,${a})`,x+dir*s*(1-i*.35)+Math.sin(t*20+i)*2,y-s*(.95+Math.sin(t*14+i*2)*.25),1.6);},
  burst:(x,y,r,k,a,seed)=>{const q=1-k,e=1-q*q;add(()=>glow(x,y,r*1.3,'130,205,255',.7*q*a));for(let i=0;i<9;i++){const an=i/9*TAU+seed;shard(x+Math.cos(an)*r*e*.6,y+Math.sin(an)*r*e*.6,r*.55*(.4+q),r*.13*q+1,an,q*a);}hoop(`rgba(230,248,255,${q*a})`,2,x,y,r*e,r*e);},
  ground:(x,gy,w,a,t,p)=>{oval(`rgba(90,170,235,${.4*a})`,x,gy,w,8);oval(`rgba(215,242,255,${.35*a})`,x,gy,w*.75,4.5);const n=Math.max(7,R(w/9));for(let i=0;i<n;i++){const f=(i+.5)/n*2-1;shard(x+f*w*.92,gy+3,(12+(i*11%15))*(1-Math.abs(f)*.4)*(1+p*.25),4,-Math.PI/2+f*.35,.95*a);}},
  colm:(x,gy,w,h,a,t)=>{add(()=>glow(x,gy-h*.4,w*2.2,'120,200,255',.5*a));for(let i=0;i<5;i++){const f=i/2-1;shard(x+f*w*.6,gy+2,h*(1-Math.abs(f)*.5),w*.3,-Math.PI/2+f*.2,a);}},
  ring:(x,y,r,a,t)=>{hoop(`rgba(70,150,230,${.65*a})`,7,x,y+3,r,r*.5);hoop(`rgba(225,246,255,${a})`,2,x,y,r,r*.5);const n=Math.max(12,R(r/6));for(let i=0;i<n;i++){const an=i/n*TAU+.1;shard(x+Math.cos(an)*r,y+Math.sin(an)*r*.5+3,15+(i%3)*5,3.6,-Math.PI/2+Math.cos(an)*.6,a);}}},
 /* 렌즈 · 놋쇠 테 유리알과 네 갈래 빛 */
 d2b0:{col:'255,216,110',hi:'255,255,235',
  mo:(x,y,s,a,t,i)=>{g.fillStyle=`rgba(255,250,220,${a})`;g.fillRect(R(x-s*1.4),R(y),R(s*2.8),1);g.fillRect(R(x),R(y-s*1.4),1,R(s*2.8));},
  head:(x,y,s,dir,a,t)=>{add(()=>glow(x,y,s*2.8,'255,210,110',.75*a));poly(`rgba(255,238,170,${.6*a})`,[x-dir*s*4,y,x,y-s*.95,x,y+s*.95]);hoop(`rgba(130,86,26,${a})`,3,x,y,s*.62,s*1.05);hoop(`rgba(255,220,120,${a})`,1.2,x,y,s*.72,s*1.15);oval(`rgba(205,238,255,${.9*a})`,x,y,s*.52,s*.95);oval(`rgba(255,255,255,${a})`,x-s*.15,y-s*.35,s*.16,s*.3);
   const l=s*(1.8+.4*Math.sin(t*25));poly(`rgba(255,255,230,${a})`,[x-l,y,x,y-1.6,x+l,y,x,y+1.6]);poly(`rgba(255,255,230,${a})`,[x,y-l,x+1.6,y,x,y+l,x-1.6,y]);},
  burst:(x,y,r,k,a,seed)=>{const q=1-k;add(()=>{glow(x,y,r*1.4,'255,215,120',.9*q*a);for(let i=0;i<8;i++){const an=i/8*TAU+.2,l=r*(i%2?.8:1.5)*(.5+k*.7),w=(i%2?2:3.5)*q;poly(`rgba(255,246,195,${.95*q*a})`,[x-Math.sin(an)*w,y+Math.cos(an)*w,x+Math.cos(an)*l,y+Math.sin(an)*l,x+Math.sin(an)*w,y-Math.cos(an)*w]);}});hoop(`rgba(255,222,125,${q*a})`,2,x,y,r*k*1.05,r*k*1.05);disc(`rgba(255,255,245,${q*a})`,x,y,r*.28*q);},
  ground:(x,gy,w,a,t,p)=>{add(()=>oval(`rgba(255,215,110,${(.3+.25*p)*a})`,x,gy,w,8));hoop(`rgba(255,240,185,${a})`,1.5,x,gy,w,8);for(let i=0;i<8;i++){const an=i/8*TAU+t;seg(`rgba(255,240,185,${.8*a})`,1.5,x+Math.cos(an)*w*.6,gy+Math.sin(an)*5,x+Math.cos(an)*w,gy+Math.sin(an)*8);}},
  colm:(x,gy,w,h,a,t)=>{add(()=>{glow(x,gy-h*.35,w*2.6,'255,210,110',.6*a);poly(`rgba(255,205,95,${.5*a})`,[x-w*.55,gy-h,x+w*.55,gy-h,x+w*1.15,gy,x-w*1.15,gy]);poly(`rgba(255,240,185,${.75*a})`,[x-w*.3,gy-h,x+w*.3,gy-h,x+w*.6,gy,x-w*.6,gy]);});poly(`rgba(255,255,248,${.95*a})`,[x-w*.12,gy-h,x+w*.12,gy-h,x+w*.24,gy,x-w*.24,gy]);TH.d2b0.head(x,gy-h,w*.6,1,a,t);},
  ring:(x,y,r,a,t)=>{add(()=>oval(`rgba(255,215,110,${.16*a})`,x,y,r,r*.5));hoop(`rgba(140,92,28,${a})`,5,x,y,r,r*.5);hoop(`rgba(255,226,130,${a})`,2.5,x,y,r,r*.5);hoop(`rgba(255,250,220,${.8*a})`,1,x,y,r*.82,r*.41);for(let i=0;i<12;i++){const an=i/12*TAU,c=Math.cos(an),s=Math.sin(an)*.5;seg(`rgba(255,250,220,${a})`,i%3?1.5:3,x+c*r*.84,y+s*r*.84,x+c*r*(i%3?.98:1.1),y+s*r*(i%3?.98:1.1));}const h=t*7;seg(`rgba(255,255,235,${a})`,2,x,y,x+Math.cos(h)*r*.8,y+Math.sin(h)*r*.4);}},
 /* 짙은 밤 · 별이 박힌 검푸른 덩이. 어두운 배경에서도 보이게 푸른 테를 두른다 */
 d2b1:{col:'120,120,255',hi:'225,225,255',
  mo:(x,y,s,a,t,i)=>{disc(`rgba(120,125,255,${.75*a})`,x,y,s*1.3);disc(`rgba(14,12,40,${a})`,x,y,s*.9);if(i%2)g.fillStyle=`rgba(240,240,255,${a})`,g.fillRect(R(x),R(y),1,1);},
  head:(x,y,s,dir,a,t)=>{add(()=>glow(x,y,s*2.8,'95,95,255',.8*a));for(const [c,o] of [[`rgba(140,145,255,${a})`,2],[`rgba(12,10,36,${a})`,0]]){g.fillStyle=c;g.beginPath();g.moveTo(x-dir*s*3.2,y+Math.sin(t*20)*3);g.quadraticCurveTo(x-dir*s,y-s-o*1.5,x+dir*s*.4,y-s-o);g.arc(x+dir*s*.4,y,s+o,-Math.PI/2,Math.PI/2,dir<0);g.quadraticCurveTo(x-dir*s,y+s+o*1.5,x-dir*s*3.2,y+Math.sin(t*20)*3);g.closePath();g.fill();}stars(x-dir*s*.4,y,s*1.3,s*.7,7,a,t);crescent(`rgba(235,235,255,${a})`,x+dir*s*.4,y,s*.95,dir>0?0:Math.PI,.35);},
  burst:(x,y,r,k,a,seed)=>{const q=1-k,e=1-q*q;add(()=>glow(x,y,r*1.6,'100,100,255',.85*q*a));for(const [c,o] of [['140,145,255',2],['12,10,36',0]]){disc(`rgba(${c},${q*a})`,x,y,r*.62*(.5+e*.5)+o);for(let i=0;i<8;i++){const an=i/8*TAU+seed,rr=r*e*(i%2?1.1:.85);disc(`rgba(${c},${q*a})`,x+Math.cos(an)*rr,y+Math.sin(an)*rr,r*.2*(1.2-k)+o);}}stars(x,y,r*.7,r*.6,8,q*a,k*4);},
  ground:(x,gy,w,a,t,p)=>{add(()=>oval(`rgba(90,90,255,${(.35+.3*p)*a})`,x,gy,w+8,13));oval(`rgba(10,8,32,${.93*a})`,x,gy,w,9);hoop(`rgba(155,160,255,${a})`,1.5,x,gy,w,9);stars(x,gy,w*.85,5,16,a,t);for(let i=0;i<7;i++){const k=(t*.8+i/7)%1,xx=x+((i*53%100)/50-1)*w*.8;disc(`rgba(140,145,255,${(1-k)*a})`,xx,gy-k*32,5*(1-k)+1.4);disc(`rgba(12,10,36,${(1-k)*a})`,xx,gy-k*32,5*(1-k));}},
  colm:(x,gy,w,h,a,t)=>{add(()=>glow(x,gy-h*.4,w*2.6,'95,95,255',.6*a));g.fillStyle=`rgba(145,150,255,${a})`;g.fillRect(R(x-w*.7)-2,R(gy-h),R(w*1.4)+4,R(h));g.fillStyle=`rgba(12,10,36,${a})`;g.fillRect(R(x-w*.7),R(gy-h),R(w*1.4),R(h));stars(x,gy-h/2,w*.6,h*.45,14,a,t);},
  ring:(x,y,r,a,t)=>{hoop(`rgba(120,125,255,${.9*a})`,13,x,y,r,r*.5);hoop(`rgba(12,10,36,${a})`,9,x,y,r,r*.5);for(let i=0;i<26;i++){const an=i/26*TAU+t*.6;g.fillStyle=`rgba(240,240,255,${a*(.5+.5*Math.sin(t*12+i*3))})`;const z=i%5?1:2;g.fillRect(R(x+Math.cos(an)*r),R(y+Math.sin(an)*r*.5),z,z);}}},
 /* 새벽 바람 · 초승달 날과 회오리 */
 d2b2:{col:'140,245,215',hi:'245,255,250',
  mo:(x,y,s,a,t,i)=>crescent(`rgba(210,255,240,${a})`,x,y,s*1.7,t*8+i,.45),
  head:(x,y,s,dir,a,t)=>{add(()=>glow(x,y,s*2.4,'130,240,210',.5*a));const an=dir>0?0:Math.PI;for(let i=2;i>=0;i--)crescent(`rgba(${i?'110,220,195':'245,255,250'},${a*(1-i*.3)})`,x-dir*i*s*.75,y,s*1.55*(1-i*.12),an,i?.5:.38);for(let i=0;i<4;i++)seg(`rgba(200,255,240,${.7*a})`,1,x-dir*s*(1+i*.3),y+(i-1.5)*s*.7,x-dir*s*(3+i%2),y+(i-1.5)*s*.7);},
  burst:(x,y,r,k,a,seed)=>{const q=1-k;add(()=>glow(x,y,r*1.2,'130,240,210',.6*q*a));for(let i=0;i<4;i++)crescent(`rgba(${i%2?'130,235,210':'245,255,250'},${q*a})`,x,y,r*(.55+k*.6)*(i%2?1:.75),seed+i*1.57+k*3.5,.32*q+.05);},
  ground:(x,gy,w,a,t,p)=>{add(()=>oval(`rgba(130,240,210,${.28*a})`,x,gy,w,8));/* 회오리 기둥 */for(let j=0;j<16;j++){const f=j/15,rr=7+f*f*w*.5,yy=gy-f*76,sx=x+Math.sin(t*4+f*3)*5*f;hoop(`rgba(${j%2?'245,255,250':'120,225,200'},${(1-f*.25)*a})`,3.6-f*1.4,sx,yy,rr,2+rr*.2,t*(14-j)+j,t*(14-j)+j+4.2);}for(let i=0;i<8;i++){const k=(t*1.1+i/8)%1;seg(`rgba(215,255,242,${k*a})`,1.5,x+(i%2?1:-1)*w*(1-k),gy-4-i*3,x+(i%2?1:-1)*w*(1-k)*.75,gy-5-i*3);}},
  colm:(x,gy,w,h,a,t)=>{for(let j=0;j<14;j++){const f=j/13;hoop(`rgba(${j%2?'245,255,250':'120,225,200'},${a})`,2.5,x,gy-f*h,w*(.35+f*.8),3+f*4,t*12+j,t*12+j+4.2);}},
  ring:(x,y,r,a,t)=>{for(let j=0;j<3;j++)for(let i=0;i<4;i++){const a0=i*1.57+t*(5+j)+j*.5;hoop(`rgba(${j===1?'245,255,250':'120,230,205'},${a*(1-j*.2)})`,4-j,x,y,r*(1-j*.13),r*.5*(1-j*.13),a0,a0+1.05);}for(let i=0;i<8;i++){const an=i/8*TAU+t*5;crescent(`rgba(235,255,248,${a})`,x+Math.cos(an)*r,y+Math.sin(an)*r*.5,10,an,.4);}}},
 /* 작은 해 · 햇살 두른 해 */
 d3b0:{col:'255,190,80',hi:'255,250,215',
  mo:(x,y,s,a,t,i)=>{add(()=>glow(x,y,s*2.6,'255,190,90',.6*a));disc(`rgba(255,246,210,${a})`,x,y,s*.7);},
  head:(x,y,s,dir,a,t)=>{add(()=>{glow(x,y,s*3.2,'255,180,70',.85*a);for(let i=0;i<10;i++){const an=i/10*TAU+t*3,l=s*(i%2?1.5:2),w=.17;poly(`rgba(255,212,110,${.9*a})`,[x+Math.cos(an-w)*s,y+Math.sin(an-w)*s,x+Math.cos(an)*l,y+Math.sin(an)*l,x+Math.cos(an+w)*s,y+Math.sin(an+w)*s]);}});disc(`rgba(255,165,60,${a})`,x,y,s);disc(`rgba(255,225,130,${a})`,x,y,s*.78);disc(`rgba(255,254,238,${a})`,x-s*.12,y-s*.12,s*.48);},
  burst:(x,y,r,k,a,seed)=>{const q=1-k,e=1-q*q;add(()=>{glow(x,y,r*1.8,'255,185,80',.95*q*a);for(let i=0;i<14;i++){const an=i/14*TAU+seed*.3,r0=r*e*.45,r1=r*(.5+e*(i%2?.6:1)),w=.09;poly(`rgba(255,${i%2?200:236},${i%2?95:165},${q*a})`,[x+Math.cos(an-w)*r0,y+Math.sin(an-w)*r0,x+Math.cos(an)*r1,y+Math.sin(an)*r1,x+Math.cos(an+w)*r0,y+Math.sin(an+w)*r0]);}});disc(`rgba(255,252,228,${q*a})`,x,y,r*.45*q);hoop(`rgba(255,205,105,${q*a})`,3*q+.5,x,y,r*e,r*e);},
  ground:(x,gy,w,a,t,p)=>{add(()=>{oval(`rgba(255,170,60,${(.35+.25*p)*a})`,x,gy,w,10);oval(`rgba(255,242,180,${.45*a})`,x,gy,w*.6,5);});for(let i=0;i<9;i++){const an=Math.PI+(i+.5)/9*Math.PI;seg(`rgba(255,230,140,${.7*a})`,2,x+Math.cos(an)*w*.4,gy+Math.sin(an)*8,x+Math.cos(an)*w*(.7+.15*p),gy+Math.sin(an)*(24+10*p));}},
  colm:(x,gy,w,h,a,t)=>{add(()=>{glow(x,gy-h*.4,w*2.6,'255,180,80',.6*a);g.fillStyle=`rgba(255,200,95,${.6*a})`;g.fillRect(R(x-w*.7),R(gy-h),R(w*1.4),R(h));});g.fillStyle=`rgba(255,253,235,${.9*a})`;g.fillRect(R(x-w*.25),R(gy-h),R(w*.5),R(h));},
  ring:(x,y,r,a,t)=>{add(()=>{oval(`rgba(255,185,75,${.2*a})`,x,y,r,r*.5);hoop(`rgba(255,185,75,${.7*a})`,7,x,y,r,r*.5);});hoop(`rgba(255,248,210,${a})`,2.5,x,y,r,r*.5);for(let i=0;i<18;i++){const an=i/18*TAU+t,l=i%2?1.13:1.25,c=Math.cos(an),s=Math.sin(an)*.5,w=.05;poly(`rgba(255,222,125,${a})`,[x+Math.cos(an-w)*r,y+Math.sin(an-w)*r*.5,x+c*r*l,y+s*r*l,x+Math.cos(an+w)*r,y+Math.sin(an+w)*r*.5]);}for(let i=0;i<3;i++){const an=t*2+i*TAU/3;TH.d3b0.head(x+Math.cos(an)*r,y+Math.sin(an)*r*.5,5,1,a,t);}}},
 /* 매듭 실 · 굵은 금실과 세 겹 매듭 */
 d3b1:{col:'255,220,130',hi:'255,252,230',
  mo:(x,y,s,a,t,i)=>{hoop(`rgba(255,236,180,${a})`,1.5,x,y,s*1.3,s*.6,0,7,t*5+i);},
  head:(x,y,s,dir,a,t)=>{add(()=>glow(x,y,s*2.4,'255,214,120',.7*a));knotAt(x,y,s,t*8,a,2.2);disc(`rgba(255,254,236,${a})`,x,y,s*.25);for(const k of [-1,1]){g.strokeStyle=`rgba(255,232,165,${.9*a})`;g.lineWidth=1.5;g.beginPath();g.moveTo(x-dir*s*.8,y+k*3);for(let i=1;i<6;i++)g.lineTo(x-dir*s*(.8+i*.5),y+k*3+Math.sin(t*22+i*1.2)*4*k);g.stroke();}},
  burst:(x,y,r,k,a,seed)=>{const q=1-k,tight=1+Math.pow(1-Math.min(1,k*2.2),2)*1.1;add(()=>glow(x,y,r*1.3,'255,214,120',.75*q*a));for(let i=0;i<3;i++)hoop(`rgba(255,238,185,${Math.min(1,q*1.6)*a})`,2.2,x,y,r*.75*tight,r*.28*tight,0,7,i*1.047+seed+k);knotAt(x,y,r*.42*tight,seed,Math.min(1,q*1.6)*a,2);if(k>.4)for(let i=0;i<8;i++){const an=i/8*TAU;seg(`rgba(255,252,230,${q*a})`,1.5,x+Math.cos(an)*r*.8,y+Math.sin(an)*r*.8,x+Math.cos(an)*r*(.8+k*.5),y+Math.sin(an)*r*(.8+k*.5));}},
  ground:(x,gy,w,a,t,p)=>{oval(`rgba(255,214,120,${.25*a})`,x,gy,w,8);for(let i=0;i<9;i++){const f=i/4-1;seg(`rgba(255,236,180,${a})`,1.5,x+f*w*.9,gy-7*Math.sqrt(Math.max(0,1-f*f)),x-f*w*.55,gy+7*Math.sqrt(Math.max(0,1-f*f)));}hoop(`rgba(255,250,225,${a})`,2,x,gy,w,8);},
  colm:(x,gy,w,h,a,t)=>{for(let k=0;k<3;k++){g.strokeStyle=`rgba(255,${238-k*30},${185-k*40},${a})`;g.lineWidth=3;g.beginPath();for(let i=0;i<=20;i++){const y=gy-h*i/20,xx=x+Math.sin(i*.8+k*2.09+t*8)*w*.5;i?g.lineTo(xx,y):g.moveTo(xx,y);}g.stroke();}},
  ring:(x,y,r,a,t)=>{const n=18;for(let i=0;i<n;i++){const an=i/n*TAU+t*.8,X=x+Math.cos(an)*r,Y=y+Math.sin(an)*r*.5,rot=Math.atan2(Math.cos(an)*.5,-Math.sin(an));hoop(`rgba(150,100,40,${.8*a})`,4,X,Y,r*.21,i%2?3:5.5,0,7,rot);hoop(`rgba(255,${i%2?224:248},${i%2?140:210},${a})`,2,X,Y,r*.21,i%2?3:5.5,0,7,rot);}for(let i=0;i<4;i++){const an=i*1.57+t*.8;knotAt(x+Math.cos(an)*r,y+Math.sin(an)*r*.5,8,t*4,a,1.8);}}},
 /* 긴 그림자 · 보랏빛 테를 두른 검은 손과 할퀸 자국 */
 d3b2:{col:'180,110,255',hi:'240,215,255',
  mo:(x,y,s,a,t,i)=>{disc(`rgba(180,110,255,${.7*a})`,x,y,s*1.2);disc(`rgba(24,8,44,${a})`,x,y,s*.8);},
  head:(x,y,s,dir,a,t)=>{add(()=>glow(x,y,s*2.8,'165,90,255',.75*a));const an=dir>0?0:Math.PI;for(const [c,o] of [[`rgba(180,110,255,${.9*a})`,1.5],[`rgba(24,8,44,${a})`,0]])poly(c,[x-dir*s*.3,y-s*.45-o,x-dir*s*4.2,y+Math.sin(t*16)*3-1-o,x-dir*s*4.2,y+Math.sin(t*16)*3+1+o,x-dir*s*.3,y+s*.45+o]);shadeHand(x,y,s*1.25,an,a,.5+.5*Math.sin(t*18));},
  burst:(x,y,r,k,a,seed)=>{const q=1-k,e=Math.min(1,k*3);add(()=>glow(x,y,r*1.5,'165,90,255',.75*q*a));for(let i=0;i<4;i++){const o=(i-1.5)*r*.4,l=r*1.15*e;for(const [c,w] of [['190,125,255',4.5*q+1],['250,235,255',1.6*q]])poly(`rgba(${c},${q*a})`,[x+o-l*.55,y-l,x+o+w,y-w,x+o+l*.55,y+l,x+o-w,y+w]);}for(let i=0;i<6;i++){const an=i/6*TAU+seed;TH.d3b2.mo(x+Math.cos(an)*r*k*1.2,y+Math.sin(an)*r*k,3*q+1,q*a,0,i);}},
  ground:(x,gy,w,a,t,p)=>{add(()=>oval(`rgba(150,80,255,${.4*a})`,x,gy,w+7,12));oval(`rgba(20,6,38,${.93*a})`,x,gy,w,8);for(let i=0;i<6;i++){const f=(i+.5)/3-1;shadeHand(x+f*w*.85,gy-9-Math.sin(t*4+i)*5,7,-Math.PI/2+Math.sin(t*3+i)*.3,a,.3);}},
  colm:(x,gy,w,h,a,t)=>{add(()=>glow(x,gy-h*.5,w*2.4,'165,90,255',.55*a));g.fillStyle=`rgba(180,110,255,${a})`;g.fillRect(R(x-w*.35)-2,R(gy-h*.8),R(w*.7)+4,R(h*.8));g.fillStyle=`rgba(24,8,44,${a})`;g.fillRect(R(x-w*.35),R(gy-h*.8),R(w*.7),R(h*.8));shadeHand(x,gy-h*.8,w*.8,-Math.PI/2,a,0);},
  ring:(x,y,r,a,t)=>{hoop(`rgba(180,110,255,${.9*a})`,10,x,y,r,r*.5);hoop(`rgba(24,8,44,${a})`,6.5,x,y,r,r*.5);for(let i=0;i<10;i++){const an=i/10*TAU+t*.5,X=x+Math.cos(an)*r,Y=y+Math.sin(an)*r*.5;shadeHand(X,Y-5,7.5,Math.atan2(Math.sin(an)*.5-.7,Math.cos(an)),a,.2+.3*Math.sin(t*10+i));}}}};
function rngR(i){return .4+((i*7919)%100)/160;}
function stars(x,y,rx,ry,n,a,t){for(let i=0;i<n;i++){const u=((i*61)%97)/48.5-1,w=((i*37)%89)/44.5-1;if(u*u+w*w>1.1)continue;g.fillStyle=`rgba(240,242,255,${a*(.45+.55*Math.abs(Math.sin(t*5+i*1.7)))})`;const z=i%4?1:2;g.fillRect(R(x+u*rx),R(y+w*ry),z,z);}}

/* ---------- 판정 모양마다 그리기: v.d = AWP 값(len·r·n·dur·tick·w·dist) ----------
   큰 머리 → 꼬리 → 맞는 순간 폭발 순서로 읽히게 한다. 맞은 적(v.tg)마다 그 빌드의 burst 가 따로 터진다. */
const SHAPE={};
/* 꼬리: 뒤로 갈수록 가늘어지는 빛 띠 */
function tail(x0,y0,x1,y1,w,col,hi,a){const L=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/L,ny=(x1-x0)/L;add(()=>{poly(`rgba(${col},${.5*a})`,[x0,y0,x1+nx*w,y1+ny*w,x1-nx*w,y1-ny*w]);poly(`rgba(${hi},${.75*a})`,[x0+(x1-x0)*.25,y0+(y1-y0)*.25,x1+nx*w*.4,y1+ny*w*.4,x1-nx*w*.4,y1-ny*w*.4]);});}
/* 맞은 적마다 터짐: when(tp) = 맞는 시각, 아니면 null */
function hitBursts(v,el,cam,th,r,when,max){for(let i=0;i<Math.min(v.tg.length,max||12);i++){const tp=tgPos(v,i,cam);if(!tp)continue;const t0=when(tp,i);if(t0==null)continue;const k=(el-t0)/0.32;if(k>0&&k<1)th.burst(tp.x,tp.y,r,k,1,i*1.3+.4);}}
SHAPE.proj=(v,el,cam,th)=>{const d=dawnPos(cam),x0=v.x-cam.x,y=v.y-cam.y-12,f=v.face,len=v.d.len||200,big=/_act2$/.test(v.sid),s=big?11:9,q=cl(el/0.22,0,1),hx=x0+f*(8+(len-8)*q),cast=cl(1-el/0.14,0,1);
  if(cast>0)th.burst(d.x+f*10,y,13,1-cast,.8,0);
  const fade=cl(1-(el-0.22)/0.26,0,1);if(fade>0)tail(q<1?hx-f*Math.min(len*q,110):x0+f*(20+(len-20)*(1-fade)),y,hx,y,big?8:6,th.col,th.hi,fade);
  for(let i=0;i<9;i++){const k=q-(i+1)*.07;if(k>0&&fade>0)th.mo(x0+f*len*k,y+Math.sin(i*2.3+el*9)*(5+i*.7),2.4,fade*(1-i/10),el,i);}
  if(q<1)th.head(hx,y,s,f,1,el);else{const k=cl((el-0.22)/0.34,0,1);if(k<1)th.burst(hx,y,big?34:27,k,1,1);}
  if(v.d.pull&&el<0.5){const back=cl((el-0.22)/0.25,0,1),ex=q<1?hx:x0+f*len*(1-back),n=10;for(const [c,w] of [['150,100,40',3.5],['255,240,190',1.8]]){g.strokeStyle=`rgba(${c},.95)`;g.lineWidth=w;g.beginPath();for(let i=0;i<=n;i++){const xx=d.x+(ex-d.x)*i/n,yy=y+Math.sin(i*1.4+el*24)*4*(1-back);i?g.lineTo(xx,yy):g.moveTo(xx,yy);}g.stroke();}if(q>=1)th.head(ex,y,8,-f,1-back*.6,el);}
  hitBursts(v,el,cam,th,17,tp=>{const dx=(tp.x-x0)*f;return dx>0&&dx<len+14&&Math.abs(tp.gy-(v.y-cam.y))<44?0.22*dx/len:null;});};
SHAPE.nova=(v,el,cam,th)=>{const d=dawnPos(cam),r=v.d.r||110,n=v.combo?2:1;if(el<0.1)shake(v,'a',v.combo?4:2);
  for(let j=0;j<n;j++){const q=cl((el-j*0.15)/0.38,0,1);if(q<=0||q>=1&&el-j*.15>.55)continue;const e=1-(1-q)*(1-q),a=q<1?1-q*.45:cl(1-(el-j*.15-.38)/.17,0,1)*.55;add(()=>{g.save();g.translate(d.x,d.y+4);g.scale(1,.5);glow(0,0,Math.max(1,r*e),th.col,.32*a);g.restore();});th.ring(d.x,d.y+4,10+(r-10)*e*(j?.72:1),a,el+j);}
  const k=cl(el/0.3,0,1);if(k<1)th.burst(d.x,d.y,v.combo?40:30,k,.85,0);
  if(v.combo){/* 파문 · 바닥을 가르는 물결 셋 */const kk=cl(el/0.65,0,1);for(let j=0;j<3;j++){const rr=(16+kk*r*1.15)*(1-j*.18);hoop(`rgba(${th.col},${(1-kk)*(.8-j*.2)})`,2.5-j*.5,d.x,d.gy,rr,4+rr*.07);}}
  hitBursts(v,el,cam,th,18,tp=>{const dd=Math.hypot(tp.x-d.x,tp.y-d.y);return dd<r+10?0.08+0.22*dd/r:null;});};
SHAPE.pillar=(v,el,cam,th)=>{const x=v.x-cam.x+v.face*(v.d.dist||150),gy=v.y-cam.y,w=(v.d.w||80)*.36,rise=cl(el/0.12,0,1),fade=cl((v.T-el)/0.28,0,1),h=165*rise;if(el<0.12)shake(v,'a',5);
  th.ground(x,gy,w*1.9,fade*.9,el,1-cl(el/.4,0,1));th.colm(x,gy,w*(1+.12*Math.sin(el*30)),h,fade,el);
  for(let i=0;i<14;i++){const life=(el*1.8+i/14)%1;th.mo(x+Math.sin(i*2.1+el*4)*w*1.35,gy-life*150*rise,2.6+(i%3),fade*(1-life),el,i);}
  const k=cl(el/0.42,0,1);if(k<1){th.burst(x,gy-10,48,k,1,.5);hoop(`rgba(${th.hi},${1-k})`,3,x,gy,w+k*w*3,4+k*7);}
  hitBursts(v,el,cam,th,20,tp=>Math.abs(tp.x-x)<(v.d.w||80)/2+12?0.08:null);};
SHAPE.chain=(v,el,cam,th)=>{const d=dawnPos(cam);let prev={x:d.x+v.face*8,y:d.y-4};const n=Math.min(v.tg.length,(v.d.n||4)+2);if(el<.2)th.burst(prev.x,prev.y,13,el/.2,.9,0);
  for(let i=0;i<n;i++){const tp=tgPos(v,i,cam);if(!tp)break;const dd=el-i*0.07;if(dd<=0)break;const q=cl(dd/0.08,0,1),ex=prev.x+(tp.x-prev.x)*q,ey=prev.y+(tp.y-prev.y)*q,a=cl(1-(dd-.1)/.38,0,1);
    if(a>0)zap(prev.x,prev.y,ex,ey,6,8,v.seed+i+((el*22)|0),th.col,2.6*a+.3,a);if(q<1)th.head(ex,ey,8,tp.x>=prev.x?1:-1,1,el);else{const k=(dd-.08)/.36;if(k<1)th.burst(tp.x,tp.y,24,k,1,i);}prev={x:tp.x,y:tp.y};}
  if(!n&&el<.4)zap(prev.x,prev.y,prev.x+v.face*110,prev.y-6,8,10,(el*22)|0,th.col,2.2,1-el/.4);};
SHAPE.summon=(v,el,cam,th)=>{const d=dawnPos(cam),fade=cl((v.T-el)/0.4,0,1)*cl(el/0.25,0,1),tick=v.d.tick||0.5;
  if(el<.35)th.burst(d.x,d.y-8,32,el/.35,1,0);add(()=>oval(`rgba(${th.col},${.22*fade})`,d.x,d.gy,30,6));hoop(`rgba(${th.hi},${.6*fade})`,1,d.x,d.gy,30,6,el*2,el*2+4.6);
  for(let i=0;i<5;i++){const an=el*2.6+i/5*TAU,x=d.x+Math.cos(an)*31,y=d.y-10+Math.sin(an)*12;th.head(x,y,Math.sin(an)>0?5.5:4.2,Math.sin(an)>0?-1:1,fade*(Math.sin(an)>0?1:.7),el+i);}
  const c=Math.floor(el/tick),ph=(el%tick)/tick,tp=tgPos(v,c%Math.max(1,v.tg.length),cam);if(tp&&c>0){if(ph<.42){const k=ph/.42,px=u=>d.x+(tp.x-d.x)*u,py=u=>d.y-12+(tp.y-d.y+12)*u-Math.sin(u*Math.PI)*30;tail(px(Math.max(0,k-.3)),py(Math.max(0,k-.3)),px(k),py(k),4,th.col,th.hi,fade);th.head(px(k),py(k),7.5,tp.x>=d.x?1:-1,fade,el);}else th.burst(tp.x,tp.y,21,(ph-.42)/.58,fade,c);}};
SHAPE.fan=(v,el,cam,th)=>{const x0=v.x-cam.x+v.face*6,y0=v.y-cam.y-14,n=v.d.n||5,q=cl(el/0.24,0,1),k=cl((el-.24)/.28,0,1);if(el<.16)th.burst(x0+v.face*6,y0,20,el/.16,1,0);
  for(let i=0;i<n;i++){const an=(-30+60*i/(n-1))*Math.PI/180,x=u=>x0+v.face*Math.cos(an)*200*u,y=u=>y0+Math.sin(an)*200*u;if(q<1){const b=Math.max(0,q-.45);tail(x(b),y(b),x(q),y(q),5,th.col,th.hi,1);g.save();g.translate(x(q),y(q));g.rotate(an*v.face);th.head(0,0,7.5,v.face,1,el+i);g.restore();}else if(k<1){tail(x(.55+k*.4),y(.55+k*.4),x(1),y(1),4,th.col,th.hi,1-k);th.burst(x(1),y(1),17,k,1,i);}}
  hitBursts(v,el,cam,th,17,tp=>{const dx=(tp.x-x0)*v.face;return dx>0&&dx<205&&Math.abs(tp.y-y0)<dx*.62+18?0.24*dx/200:null;});};
SHAPE.field=(v,el,cam,th)=>{const w=v.d.w||160,x0=v.x-cam.x+v.face*(w/2+10),gy=v.y-cam.y,fade=cl((v.T-el)/0.4,0,1)*cl(el/0.2,0,1),tick=v.d.tick||0.5,ph=(el%tick)/tick;
  if(el<.35)th.burst(x0,gy-8,44,el/.35,1,0);th.ground(x0,gy,w/2,fade,el,1-ph);hoop(`rgba(${th.hi},${.8*(1-ph)*fade})`,2,x0,gy,w/2*(.35+.65*ph),3+6*ph);
  for(let i=0;i<10;i++){const life=(el*.9+i/10)%1;th.mo(x0+((i*37%100)/100-.5)*w,gy-3-life*46,2.4,fade*(1-life),el,i);}
  if(ph<.7)for(let i=0;i<v.tg.length;i++){const tp=tgPos(v,i,cam);if(tp&&Math.abs(tp.x-x0)<w/2+6&&Math.abs(tp.gy-gy)<40)th.burst(tp.x,tp.y,14,ph/.7,fade*.85,i+el*.1);}};
/* 비 · 실제로 떨어져 맞은 자리(v.hits, 아래 hush 가 모은다)에 큰 머리가 내리꽂힌다 */
SHAPE.rain=(v,el,cam,th)=>{const d=dawnPos(cam),gy=v.y-cam.y,dur=v.d.dur||1.2,fade=cl(el/.15,0,1)*cl((dur+.15-el)/.25,0,1);
  for(let i=0;i<14;i++){const k=(el*1.7+i*.137)%1,x=d.x+v.face*(20+(i*53%100)/100*230);seg(`rgba(${th.col},${.45*fade})`,1,x-v.face*7*(1-k),gy-190*(1-k)-16,x,gy-190*(1-k));}
  for(const h of v.hits||[]){const dd=el-h.t,x=h.x-cam.x,y=h.y-cam.y;if(dd<0)continue;if(dd<.09){const u=dd/.09,yy=y-120*(1-u);tail(x-v.face*18*(1-u)-v.face*9,yy-78,x-v.face*18*(1-u),yy-6,6,th.col,th.hi,1);g.save();g.translate(x-v.face*18*(1-u),yy-6);g.rotate(Math.PI/2);th.head(0,0,9,1,1,el);g.restore();}else{const k=(dd-.09)/.38;if(k<1){tail(x-v.face*9*(1-k),y-90*(1-k),x,y-4,5*(1-k),th.col,th.hi,1-k);th.burst(x,y-8,27,k,1,h.x);hoop(`rgba(${th.hi},${1-k})`,2,x,y,8+k*30,2+k*5);}}}};
SHAPE.nearest=(v,el,cam,th)=>{const d=dawnPos(cam),tp=tgPos(v,0,cam)||{x:d.x+v.face*120,y:d.y-6},q=cl(el/0.22,0,1),px=u=>d.x+(tp.x-d.x)*u,py=u=>d.y-14+(tp.y-d.y+14)*u-Math.sin(u*Math.PI)*42;
  if(el<.14)th.burst(d.x,d.y-14,18,el/.14,.9,0);
  if(q<1){for(let j=5;j>0;j--){const b=Math.max(0,q-j*.09);th.mo(px(b),py(b),5-j*.6,1-j/7,el,j);}tail(px(Math.max(0,q-.25)),py(Math.max(0,q-.25)),px(q),py(q),8,th.col,th.hi,1);th.head(px(q),py(q),11,tp.x>=d.x?1:-1,1,el);}
  else{shake(v,'a',4);const k=cl((el-0.22)/0.42,0,1),sp=v.d.splash||50;if(k<1){th.burst(tp.x,tp.y,sp*.85,k,1,.7);hoop(`rgba(${th.hi},${1-k})`,3*(1-k)+.5,tp.x,tp.y,sp*(.3+.7*k),sp*(.3+.7*k));}hitBursts(v,el,cam,th,15,(t,i)=>i&&Math.hypot(t.x-tp.x,t.y-tp.y)<sp+8?0.26:null);}};
SHAPE.multi=(v,el,cam,th)=>{const d=dawnPos(cam),n=Math.min(v.tg.length,v.d.n||6),up=cl(el/.12,0,1),out=cl((v.T-el)/.25,0,1),hy=d.y-14-34*up;
  for(let i=0;i<3;i++){const an=el*7+i*TAU/3;th.head(d.x+Math.cos(an)*20*up,hy+Math.sin(an)*8*up,8,1,out,el+i);}
  for(let i=0;i<n;i++){const tp=tgPos(v,i,cam);if(!tp)continue;const dd=el-.1-i*0.06;if(dd<0)continue;const q=cl(dd/0.12,0,1),x=d.x+(tp.x-d.x)*q,y=hy+(tp.y-hy)*q,k=(dd-.12)/.4;
    if(k<0){tail(d.x+(tp.x-d.x)*Math.max(0,q-.5),hy+(tp.y-hy)*Math.max(0,q-.5),x,y,5,th.col,th.hi,1);th.head(x,y,7.5,tp.x>=d.x?1:-1,1,el);}else if(k<1){tail(d.x,hy,tp.x,tp.y,3.5*(1-k),th.col,th.hi,1-k);th.burst(tp.x,tp.y,25,k,1,i);}}};
const SDUR={proj:0.6,nova:0.65,pillar:0.85,chain:0.95,fan:0.55,nearest:0.7,multi:0.95};

/* ---------- 방어 6종 · 새벽을 감싸는 껍질 (실제 지속 시간 d.dur) ---------- */
function eachBody(cam,fn){fn(dawnPos(cam),-1);}
const AURA={
 d1d_in:(v,el,cam,a)=>{/* 원 안으로 · 발밑 숯 원에서 불꽃 울타리가 서서 새벽을 감싼다 */const p=dawnPos(cam),q=cl(el/0.4,0,1),r=25;add(()=>{oval(`rgba(255,110,40,${.35*a})`,p.x,p.gy,r+4,8);glow(p.x,p.y,34,'255,120,40',.28*a);});hoop(`rgba(255,190,90,${a})`,2,p.x,p.gy,r,7,-1.57,-1.57+6.283*q);
   for(let j=0;j<14;j++){const an=j/14*TAU+el*1.4;if(j/14>q)continue;const back=Math.sin(an)<0;tongue(p.x+Math.cos(an)*r,p.gy+Math.sin(an)*7,3.6,(back?20:12)+Math.sin(el*9+j)*4,el,j,(back?.55:.9)*a);}
   if(el<.45){const k=el/.45;TH.d1b0.ring(p.x,p.gy-4,20+k*80,1-k,el);}},
 d1d_open:(v,el,cam,a)=>{/* 벌어진 원 · 끝이 벌어진 불 원이 둘레를 돌며 1초마다 불꽃 */const d=dawnPos(cam),r=v.d.r||120,tick=1-(el%1);g.strokeStyle=`rgba(255,120,40,${.65*a})`;g.lineWidth=4;g.beginPath();g.arc(d.x,d.y,r*.55,el*1.2,el*1.2+5.6);g.stroke();
   g.strokeStyle=`rgba(255,220,130,${.8*a})`;g.lineWidth=1.5;g.beginPath();g.arc(d.x,d.y,r*.55,el*1.2,el*1.2+5.6);g.stroke();g.globalCompositeOperation='lighter';glow(d.x,d.y,r*.6,'255,120,40',.2*a*tick);g.globalCompositeOperation='source-over';
   if(tick>0.75){const k=(1-tick)*4;g.strokeStyle=`rgba(255,180,90,${(1-k)*a})`;g.lineWidth=2;g.beginPath();g.arc(d.x,d.y,r*.55+k*r*.45,0,7);g.stroke();}},
 d2d_board:(v,el,cam,a)=>{/* 빛 갑판 · 발밑에 빛 갑판, 둘레를 난간이 감싼다 */eachBody(cam,(p,i)=>{const k=cl((el-0.08*(i+1))/0.25,0,1),bob=Math.sin(el*3+i)*1.5;g.globalAlpha=.85*a*k;add(()=>glow(p.x,p.gy,30,'255,214,120',.6*a*k));g.fillStyle='#ffe2a0';g.beginPath();g.moveTo(p.x-22,p.gy-2+bob);g.quadraticCurveTo(p.x,p.gy+9+bob,p.x+22,p.gy-2+bob);g.lineTo(p.x+17,p.gy+4+bob);g.lineTo(p.x-17,p.gy+4+bob);g.closePath();g.fill();
   g.strokeStyle='#ffe2a0';g.lineWidth=2;for(const s of [-1,1])for(let j=0;j<3;j++){g.beginPath();g.moveTo(p.x+s*(12-j*3),p.gy+bob);g.quadraticCurveTo(p.x+s*(16-j*3),p.gy-12,p.x+s*(10-j*3),p.gy-22+j*2);g.stroke();}g.globalAlpha=1;});},
 d2d_lens:(v,el,cam,a)=>{/* 렌즈 껍질 · 둥근 유리 껍질에 빛이 돌고 1초마다 번쩍 */const tick=1-(el%1);eachBody(cam,(p,i)=>{const r=i<0?20:15;g.fillStyle=`rgba(210,240,255,${.12*a})`;g.beginPath();g.arc(p.x,p.y,r,0,7);g.fill();g.strokeStyle=`rgba(232,192,112,${.95*a})`;g.lineWidth=3;g.beginPath();g.arc(p.x,p.y,r,0,7);g.stroke();for(let j=0;j<8;j++){const an2=j/8*TAU+el;seg(`rgba(255,240,190,${a})`,2,p.x+Math.cos(an2)*(r-1),p.y+Math.sin(an2)*(r-1),p.x+Math.cos(an2)*(r+4),p.y+Math.sin(an2)*(r+4));}crescent(`rgba(235,250,255,${.55*a})`,p.x,p.y,r-3,-2.3,.25);
   g.fillStyle=`rgba(255,255,255,${.7*a})`;const an=el*2.5+i;g.fillRect(R(p.x+Math.cos(an)*r*.6)-1,R(p.y+Math.sin(an)*r*.6)-1,3,3);if(tick>0.8){g.globalCompositeOperation='lighter';glow(p.x,p.y,r*2,'255,226,140',(tick-.8)*4*a);g.globalCompositeOperation='source-over';}});
   if(tick>0.75){const d=dawnPos(cam),k=(1-tick)*4,r=v.d.r||130;TH.d2b0.ring(d.x,d.y+4,20+k*(r-20),(1-k)*a,el);}},
 d3d_cross:(v,el,cam,a)=>{/* 새벽 바다 건너기 · 물결 띠가 새벽을 감싼다 */const p=dawnPos(cam),q=cl(el/0.3,0,1);for(let b=0;b<3;b++){const y=p.y+12-b*10,r=22-b*3;
   for(const [c,w] of [['60,140,220',6],['140,210,255',3.5],['240,252,255',1.2]]){g.strokeStyle=`rgba(${c},${.8*a*q})`;g.lineWidth=w;g.beginPath();for(let i=0;i<=20;i++){const an=i/20*6.283+el*(b%2?-2:2),x=p.x+Math.cos(an)*r*q,yy=y+Math.sin(an)*4+Math.sin(an*3+el*5)*1.5;i?g.lineTo(x,yy):g.moveTo(x,yy);}g.stroke();}}
   for(let j=0;j<8;j++){const k=(el*.7+j/8)%1,an=j*2.4+el;g.fillStyle=`rgba(200,236,255,${.8*a*(1-k)})`;g.fillRect(R(p.x+Math.cos(an)*16),R(p.gy-k*34),2,2);}},
 d3d_never:(v,el,cam,a)=>{/* 꺼지지 않는 해 · 새벽 머리 위의 해가 1초마다 둘레를 태운다 */{const q=dawnPos(cam);if(el%1<.5&&el>=1)TH.d3b0.ring(q.x,q.y+4,20+(el%1)*2*((v.d.r||120)-20),(1-(el%1)*2)*a,el);TH.d3b0.head(q.x,q.y-48+Math.sin(el*2)*2,10,1,a,el*.4);}}};

/* ---------- 「동료」 줄기 9종 ---------- */
const DMF={
 dm1_call:{T:1.0,f:(v,el,cam,a)=>{/* 모두 앞으로 · 새벽이 앞을 가리키면 동료 발밑에 화살 바람 */const d=dawnPos(cam),q=cl(el/0.2,0,1);g.fillStyle=`rgba(255,226,150,${a})`;g.beginPath();g.moveTo(d.x+v.face*(10+20*q),d.y-16);g.lineTo(d.x+v.face*(2+20*q),d.y-21);g.lineTo(d.x+v.face*(2+20*q),d.y-11);g.closePath();g.fill();
   liveM().forEach((m,i)=>{const p=mPos(m,cam),k=cl((el-0.1-i*0.06)/0.5,0,1);if(k<=0)return;for(let j=0;j<3;j++){const x=p.x-v.face*(j*8)+v.face*k*20,al=(1-k)*a;g.strokeStyle=`rgba(255,230,160,${al})`;g.lineWidth=2;g.beginPath();g.moveTo(x-v.face*6,p.gy-8+j*3);g.lineTo(x,p.gy-4+j*3);g.stroke();}
     g.strokeStyle=`rgba(255,226,150,${(1-k)*a})`;g.beginPath();g.arc(p.x,p.top-6,4+k*10,0,7);g.stroke();});}},
 dm1_strike:{T:0.8,f:(v,el,cam,a)=>{/* 한꺼번에 · 모든 동료에게서 한 표적으로 빛살이 모인다 */const tp=tgPos(v,0,cam);if(!tp)return;g.globalCompositeOperation='lighter';liveM().forEach((m,i)=>{const p=mPos(m,cam),q=cl((el-i*0.08)/0.15,0,1);if(q<=0)return;g.strokeStyle=`rgba(255,220,140,${.9*a*(1-cl((el-i*0.08-0.15)/0.4,0,1))})`;g.lineWidth=2;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+(tp.x-p.x)*q,p.y+(tp.y-p.y)*q);g.stroke();});
   const k=cl((el-0.15)/0.5,0,1);if(k>0){glow(tp.x,tp.y,24*(1-k)+6,'255,220,140',.9*(1-k));g.strokeStyle=`rgba(255,240,190,${1-k})`;g.beginPath();g.arc(tp.x,tp.y,5+k*18,0,7);g.stroke();for(let j=0;j<3;j++){g.beginPath();g.moveTo(tp.x-8,tp.y-8+j*8);g.lineTo(tp.x+8,tp.y-12+j*8);g.stroke();}}g.globalCompositeOperation='source-over';}},
 dm1_guard:{T:2.2,f:(v,el,cam,a)=>{/* 뒤로 물러서 · 2초 무적 방패 + 회복 */liveM().forEach((m,i)=>{const p=mPos(m,cam),k=cl(el/0.2,0,1),bk=cl((2-el)/0.3,0,1)*a;g.fillStyle=`rgba(255,240,190,${.25*bk})`;g.strokeStyle=`rgba(255,232,160,${.9*bk})`;g.lineWidth=2;const x=p.x-v.face*12,y=p.y;
   g.beginPath();g.moveTo(x,y-12*k);g.lineTo(x+7*k,y-7*k);g.lineTo(x+5*k,y+7*k);g.lineTo(x,y+12*k);g.lineTo(x-5*k,y+7*k);g.lineTo(x-7*k,y-7*k);g.closePath();g.fill();g.stroke();
   for(let j=0;j<3;j++){const life=(el*1.2+j/3+i*.2)%1;g.fillStyle=`rgba(156,242,154,${bk*(1-life)})`;g.fillRect(R(p.x-4+j*4),R(p.y+6-life*20),2,4);g.fillRect(R(p.x-5+j*4),R(p.y+7-life*20),4,2);}});}},
 dm2_call:{T:1.3,f:(v,el,cam,a)=>{/* 렌즈 박자 맞추기 · 새벽이 렌즈를 들어 종을 치듯 박을 맞추고 동료 발밑에 박자 고리 */const d=dawnPos(cam),lx=d.x+v.face*8,ly=d.y-26;g.globalAlpha=a;g.fillStyle='#8a6a2a';g.beginPath();g.arc(lx,ly,7,0,7);g.fill();g.fillStyle='rgba(210,240,255,.85)';g.beginPath();g.arc(lx,ly,5,0,7);g.fill();g.globalAlpha=1;
   for(let b=0;b<3;b++){const k=cl((el-b*0.35)/0.35,0,1);if(k<=0||k>=1)continue;g.strokeStyle=`rgba(255,216,120,${(1-k)*a})`;g.lineWidth=2;g.beginPath();g.arc(lx,ly,7+k*30,0,7);g.stroke();liveM().forEach(m=>{const p=mPos(m,cam);g.beginPath();g.ellipse(p.x,p.gy-1,8+k*14,3+k*2,0,0,7);g.stroke();});}}},
 dm2_strike:{T:1.0,f:(v,el,cam,a)=>{/* 셈해 치기 · 동료마다 장부 쪽이 날아가 표적에 붙고 셈 줄이 그어진다 */const tp=tgPos(v,0,cam);if(!tp)return;liveM().forEach((m,i)=>{const p=mPos(m,cam),q=cl((el-i*0.1)/0.3,0,1);if(q<=0)return;const x=p.x+(tp.x-p.x)*q,y=p.y-6+(tp.y-p.y+6)*q-Math.sin(q*3.14)*30;
   g.save();g.translate(x,y);g.rotate((1-q)*6+i);g.globalAlpha=a*(q<1?1:cl(1-(el-i*0.1-0.3)/0.4,0,1));g.fillStyle='#efe5c8';g.fillRect(-5,-4,10,8);g.fillStyle='#2a2240';g.fillRect(-4,-2,8,1);g.fillRect(-4,1,6,1);g.restore();});
   const k=cl((el-0.35)/0.5,0,1);if(k>0){g.strokeStyle=`rgba(40,30,80,${(1-k)*a})`;g.lineWidth=2;for(let j=0;j<3;j++){g.beginPath();g.moveTo(tp.x-12,tp.y-10+j*7);g.lineTo(tp.x-12+24*cl(k*3-j,0,1),tp.y-10+j*7);g.stroke();}}g.globalAlpha=1;}},
 dm2_guard:{T:1.0,f:(v,el,cam,a)=>{/* 뼈배에 태우기 · 뼈배가 미끄러져 와 동료를 새벽 곁에 내려놓는다 */const d=dawnPos(cam),q=cl(el/0.45,0,1),bx=d.x-v.face*(160*(1-q)+30),gy=d.gy,fade=cl((v.T-el)/0.3,0,1);g.save();g.translate(bx,gy-4);g.scale(v.face,1);g.globalAlpha=.85*a*fade;
   g.fillStyle='#e8e0cc';g.beginPath();g.moveTo(-50,0);g.quadraticCurveTo(0,14,52,-4);g.lineTo(44,2);g.quadraticCurveTo(0,10,-44,4);g.closePath();g.fill();g.strokeStyle='#e8e0cc';g.lineWidth=2;for(let i=0;i<6;i++){const x=-36+i*14;g.beginPath();g.moveTo(x,4);g.quadraticCurveTo(x+3,-8,x-1,-16);g.stroke();}g.restore();g.globalAlpha=1;
   for(let i=0;i<5;i++){g.strokeStyle=`rgba(230,255,250,${.5*(1-q)*a})`;g.beginPath();g.moveTo(bx-v.face*(56+i*10),gy-2+i);g.lineTo(bx-v.face*(80+i*16),gy-1+i);g.stroke();}}},
 dm3_call:{T:1.1,f:(v,el,cam,a)=>{/* 같이 건너자(동료) · 물결이 동료를 한 번씩 씻어 회복 · 빛 +1단 */liveM().forEach((m,i)=>{const p=mPos(m,cam),k=cl((el-i*0.1)/0.6,0,1);if(k<=0||k>=1)return;g.fillStyle=`rgba(120,200,250,${.55*(1-k)*a})`;g.beginPath();g.ellipse(p.x,p.gy-k*28,14,4,0,0,7);g.fill();
   g.strokeStyle=`rgba(235,250,255,${(1-k)*a})`;g.beginPath();g.ellipse(p.x,p.gy-k*28,14,4,0,0,7);g.stroke();g.fillStyle=`rgba(156,242,154,${(1-k)*a})`;g.fillRect(R(p.x)-1,R(p.top-6-k*8),2,6);g.fillRect(R(p.x)-3,R(p.top-4-k*8),6,2);});}},
 dm3_strike:{T:0.8,f:(v,el,cam,a)=>{/* 건넨 해 셋 · 동료 손에서 작은 해가 떠올라 그 자리에서 터진다(둘레 70) */g.globalCompositeOperation='lighter';liveM().forEach((m,i)=>{const p=mPos(m,cam),up=cl(el/0.2,0,1),k=cl((el-0.2)/0.5,0,1);if(k<=0){glow(p.x,p.y-up*14,12,'255,210,120',.9);g.fillStyle='#fff3c8';g.beginPath();g.arc(p.x,p.y-up*14,4,0,7);g.fill();}
   else{glow(p.x,p.y-14,40*(1-k)+8,'255,200,100',.8*(1-k));g.strokeStyle=`rgba(255,220,130,${1-k})`;g.lineWidth=2;g.beginPath();g.arc(p.x,p.y-14,6+k*64,0,7);g.stroke();for(let j=0;j<8;j++){const an=j/8*6.283;g.fillStyle=`rgba(255,240,190,${1-k})`;g.fillRect(R(p.x+Math.cos(an)*k*50),R(p.y-14+Math.sin(an)*k*30),2,2);}}});if(el>0.2)shake(v,'a',3);g.globalCompositeOperation='source-over';}},
 dm3_guard:{T:6.2,f:(v,el,cam,a)=>{/* 남는 사람 · 새벽이 뒤에 남아 동료 셋 위에 등불 그림자를 드리운다(6초 동안 동료 받는 피해 −) */const d=dawnPos(cam);g.globalCompositeOperation='lighter';glow(d.x,d.y-6,30,'255,214,140',.35*a);g.globalCompositeOperation='source-over';
   liveM().forEach((m,i)=>{const p=mPos(m,cam);g.strokeStyle=`rgba(255,214,140,${.35*a})`;g.lineWidth=1;g.setLineDash&&g.setLineDash([3,3]);g.beginPath();g.moveTo(d.x,d.y-6);g.lineTo(p.x,p.top);g.stroke();g.setLineDash&&g.setLineDash([]);
     g.strokeStyle=`rgba(255,226,160,${.7*a})`;g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,15,Math.PI*1.1,Math.PI*1.9);g.stroke();g.fillStyle=`rgba(255,240,200,${.8*a})`;g.fillRect(R(p.x)-1,R(p.y-17)-1,3,3);});}}};

/* ---------- 스킬 → 연출 ---------- */
function plan(sid){if(DMF[sid])return {kind:'dm',T:DMF[sid].T};if(AURA[sid]){const d=AWP[sid]||{};return {kind:'aura',T:(d.dur||6)+0.3};}
  const m=/^(d[123]b[012])_(core|act|act2|combo)$/.exec(sid);if(!m)return null;const d=AWP[sid];if(!d||!d.f||!SHAPE[d.f])return null;
  const T=d.f==='field'||d.f==='summon'?(d.dur||3)+0.3:d.f==='rain'?(d.dur||1.2)+0.6:(m[2]==='combo'?0.75:SDUR[d.f]||0.6);return {kind:'shape',th:m[1],f:d.f,combo:m[2]==='combo',T};}
const G2_AW_FX_IDS=(SKILLS.seon||[]).filter(s=>ROWS[s.tab]&&s.active&&!/_ult$/.test(s.id)&&plan(s.id)).map(s=>s.id);
function spawn(sid){const p=plan(sid);if(!p)return null;const d=AWP[sid]||{};const v={k:'afx2',sid,kind:p.kind,th:p.th,f:p.f,combo:p.combo,d,t:p.T,T:p.T,x:P.x+P.w/2,y:P.y+P.h,face:P.face||1,seed:(Math.random()*1e9)|0,tg:[],flags:{}};
  try{let L=live().slice().sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x));if(/_strike$/.test(sid)&&S.g2.focus&&S.g2.focus.e&&!S.g2.focus.e.gone)L=[S.g2.focus.e].concat(L.filter(e=>e!==S.g2.focus.e));
    v.tg=L.slice(0,12).map(e=>({e,x:e.x+e.w/2,y:e.y+e.h/2,gy:e.y+e.h}));}catch(e){}
  vfx.push(v);return v;}
/* 전면 교체: 고유 연출(q23 궁극기 · q24 기본 · 여기)이 뜬 시전에서는 1탄 공용 스프라이트 연출(p6b spriteArt)을 빼서 그 그림이 가리지 않게 한다 */
const OWN=new Set(['afx2','ufx2','sfx2']);
const _u=useSkill;useSkill=function(slot){const ch=A(),sid=ch&&ch.keys[slot],before=sid?(ch.cd[sid]||0):0,g2=dawnOn()&&!!sid,on=g2&&!/_ult$/.test(sid),old=g2?new Set(vfx):null;const r=_u.apply(this,arguments);
  if(on&&ch===C.seon&&(ch.cd[sid]||0)>before)spawn(sid);
  if(old){const fresh=vfx.filter(v=>!old.has(v));if(fresh.some(v=>OWN.has(v.k)))for(let i=vfx.length-1;i>=0;i--)if(vfx[i].k==='spriteArt'&&!old.has(vfx[i]))vfx.splice(i,1);}
  return r;};
/* 1탄 공용 판정 그림(하얀 기둥 ray · 가는 고리 ring · 네모 빛살 beam)을 이 연출들 밑에서 뺀다. 나중에 따로 생기는 것(비·방어 틱)은 그릴 때 걸러 내고,
   비는 실제로 떨어진 자리(ray)를 v.hits 에 모아 그 자리에 그린다. */
const elRgb=v=>{const s=skDef(C.seon,v.sid),e=EL[(v.d&&v.d.el)||(s&&s.el)];return e&&e.rgb;};
function hush(){const rainy=vfx.filter(v=>(v.k==='afx2'&&v.f==='rain'||v.k==='ufx2'&&v.fx==='firefly')&&v.t>0),own=vfx.filter(v=>v.k==='afx2'&&v.kind!=='dm'&&v.t>0),multi=own.some(v=>v.f==='multi'||v.f==='pillar');if(!rainy.length&&!own.length)return;
  for(const o of vfx){if(o.k==='ray'&&rainy.length){const v=rainy[rainy.length-1];(v.hits=v.hits||[]).push({x:o.x,y:o.y,t:v.T-v.t});o.k='hushed';}
    else if(o.k==='ray'&&multi)o.k='hushed';
    else if((o.k==='ring'||o.k==='beam')&&own.some(v=>o.k==='beam'||o.col===elRgb(v)))o.k='hushed';}}
/* 도트로 옮길 때 쓰는 색 (PIX.PAL 이름): 빌드마다 자기 원소 색, 방어·동료 줄기는 수호 색 */
const TH_PAL={d1b0:['fire'],d1b1:['firefly'],d1b2:['water'],d2b0:['sun','gold'],d2b1:['night'],d2b2:['wind'],d3b0:['sun'],d3b1:['bind','gold'],d3b2:['shadow']};
const palsOf=v=>v.kind==='shape'?TH_PAL[v.th]:v.sid==='d3d_never'?['sun']:v.sid==='dm2_strike'?['ink','paper']:v.sid==='d3d_cross'||v.sid==='dm3_call'?['water','gold']:v.sid==='d2d_board'||v.sid==='dm2_guard'?['guard','paper','gold']:['guard','gold'];
function drawOne(v,cam,at){const el=at==null?v.T-v.t:at;if(v.kind==='shape')SHAPE[v.f](v,el,cam,TH[v.th]);
  else if(v.kind==='aura'){const a=cl(el/0.3,0,1)*cl((v.T-el)/0.4,0,1);AURA[v.sid](v,el,cam,a);}
  else{const a=cl((v.T-el)/0.3,0,1);DMF[v.sid].f(v,el,cam,a);}g.lineWidth=1;g.globalAlpha=1;g.globalCompositeOperation='source-over';}
const _dv=drawVFX;drawVFX=function(cam){if(typeof g2On==='function'&&g2On())hush();_dv(cam);for(const v of vfx){if(v.k!=='afx2')continue;g.save();try{PIX.soft(cam,palsOf(v),()=>drawOne(v,cam,Math.floor((v.T-v.t)*15)/15));}catch(e){}g.restore();}};
window.G2_AW_FX_IDS=G2_AW_FX_IDS;window.G2_AW_FX={draw:drawOne,plan,spawn};
})();
