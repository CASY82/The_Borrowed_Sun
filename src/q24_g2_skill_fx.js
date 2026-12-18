/* ===== 2탄 · 새벽 기본 스킬 고유 연출 10종 (q23 궁극기 연출과 같은 틀) =====
   피해·판정·쿨타임은 그대로 두고, 그림만 더한다. 시전에 성공했을 때(쿨타임이 새로 걸렸을 때)만 연출을 띄운다.
   새벽 기본 스킬은 대부분 「동료에게 건네는」 기술이라, 고른 동료(또는 빛을 받은 동료들)를 시전 순간에 붙잡아 두고 그 사람을 향해 그린다.
   또 와는 실제 지속 시간(S.g2.againT) 동안 이어진다. */
(function(){
const SK2={give1:'give',pull:'pull',chaing:'chain',twolamp:'twolamp',lend:'lend',again:'again',share:'share',lens:'lens',thread:'thread',circle:'circle'};
const DUR={give:0.75,pull:0.65,chain:1.0,twolamp:1.15,lend:0.9,again:10,share:0.85,lens:0.8,thread:1.0,circle:1.15};
const G2_SKILL_FX_IDS=Object.keys(SK2);
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),R=Math.round;
const dawnOn=()=>typeof g2On==='function'&&g2On()&&(!S.g2.pov||S.g2.pov==='dawn');

function spawn(k,pre){let T=DUR[k];if(k==='again'&&S.g2.againT>0)T=S.g2.againT+0.3;
  const v={k:'sfx2',fx:k,t:T,T,x:P.x+P.w/2,y:P.y+P.h,face:P.face||1,seed:(Math.random()*1e9)|0,m:pre.m,got:[],tg:[],flags:{}};
  if(k==='chain')v.got=mates.filter(m=>!m.down&&(pre.st.get(m)||0)<3).slice(0,3);/* q3b 건넴 줄과 같은 순서 */
  if(k==='pull'){const e=live().find(o=>o.g2mark>S.time+2.9&&!pre.mk.has(o));if(e)v.tg=[e];}
  if(k==='thread'||k==='circle')try{v.tg=live().filter(e=>Math.abs(e.x+e.w/2-v.x)<(k==='thread'?140:220)&&Math.abs(e.y+e.h-v.y)<90).slice(0,10);}catch(e){}
  vfx.push(v);return v;}
const _u=useSkill;useSkill=function(slot){const ch=A(),sid=ch&&ch.keys[slot],before=sid?(ch.cd[sid]||0):0,on=dawnOn()&&sid&&SK2[sid];let pre=null;
  if(on)pre={m:selMate(),st:new Map(mates.map(m=>[m,m.stage])),mk:new Set(live().filter(e=>e.g2mark>S.time))};
  const r=_u.apply(this,arguments);if(on&&ch===C.seon&&(ch.cd[sid]||0)>before)spawn(SK2[sid],pre);return r;};

/* ---- 그리기 도구 ---- */
function glow(x,y,r,col,a){if(a<=0||r<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
const dawnPos=cam=>({x:P.x+P.w/2-cam.x,y:P.y+P.h/2-cam.y,gy:P.y+P.h-cam.y});
const mPos=(m,cam)=>({x:m.x+m.w/2-cam.x,y:m.y+m.h/2-cam.y,gy:m.y+m.h-cam.y,top:m.y-cam.y});
const ePos=(e,cam)=>({x:e.x+e.w/2-cam.x,y:e.y+e.h/2-cam.y,gy:e.y+e.h-cam.y});
function qpt(a,b,c,t){const u=1-t;return {x:u*u*a.x+2*u*t*b.x+t*t*c.x,y:u*u*a.y+2*u*t*b.y+t*t*c.y};}
/* 빛 리본: a → c 를 b 로 휘어 t 까지 그린다 */
function ribbon(a,b,c,t0,t1,col,w,al){g.strokeStyle=`rgba(${col},${al})`;g.lineWidth=w;g.beginPath();for(let i=0;i<=16;i++){const t=t0+(t1-t0)*i/16,p=qpt(a,b,c,t);i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);}g.stroke();}
function hand(x,y,dir,col,a){g.globalAlpha=a;g.fillStyle=col;g.fillRect(R(x-4),R(y-3),8,7);for(let f=0;f<4;f++)g.fillRect(R(x+dir*4),R(y-3+f*2),R(dir*4)||1,1);g.fillRect(R(x-1),R(y-6),2,3);g.globalAlpha=1;}

const FX={};
/* 한 결 건넴 · 손바닥에서 한 줄기 빛이 고른 동료에게 휘어 건너가 머리 위에서 단이 하나 오른다 */
FX.give=(v,el,p,cam)=>{const m=v.m;if(!m)return;const d=dawnPos(cam),t=mPos(m,cam),a={x:d.x+v.face*6,y:d.y-2},c={x:t.x,y:t.top-6},b={x:(a.x+c.x)/2,y:Math.min(a.y,c.y)-30-Math.abs(c.x-a.x)*.12};
  const q=cl(el/0.3,0,1),fade=cl((v.T-el)/0.3,0,1);g.globalCompositeOperation='lighter';
  glow(a.x,a.y,12,'255,226,150',.8*(1-q*.6));ribbon(a,b,c,Math.max(0,q-.45),q,'255,210,120',4,.45*fade);ribbon(a,b,c,Math.max(0,q-.45),q,'255,248,220',1.5,.9*fade);
  const h=qpt(a,b,c,q);glow(h.x,h.y,10,'255,230,160',.9*fade);
  if(el>0.3){const k=cl((el-0.3)/0.45,0,1);g.strokeStyle=`rgba(255,226,150,${1-k})`;g.lineWidth=2;g.beginPath();g.arc(c.x,c.y,4+k*16,0,7);g.stroke();
    for(let i=0;i<6;i++){const an=i/6*6.283+el*3;g.fillStyle=`rgba(255,245,200,${1-k})`;g.fillRect(R(c.x+Math.cos(an)*(6+k*12))-1,R(c.y+Math.sin(an)*(3+k*6))-1,2,2);}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 끌어오는 손 · 빛 손이 앞으로 뻗어 작은 적을 쥐고 동료 앞까지 끌어온 자국 */
FX.pull=(v,el,p,cam)=>{const e=v.tg[0],d=dawnPos(cam);const fade=cl((v.T-el)/0.25,0,1);const tp=e&&!e.gone?ePos(e,cam):{x:d.x+v.face*120,y:d.y,gy:d.gy};
  const reach=cl(el/0.18,0,1),far=d.x+v.face*(60+120*reach);g.globalCompositeOperation='lighter';
  /* 끌려온 길: 앞쪽 먼 곳 → 지금 자리 */
  const sx=d.x+v.face*180;g.strokeStyle=`rgba(255,220,140,${.5*fade})`;g.lineWidth=3;g.beginPath();g.moveTo(sx,tp.y);g.lineTo(tp.x,tp.y);g.stroke();
  for(let i=0;i<8;i++){const k=(el*3+i/8)%1;g.fillStyle=`rgba(255,240,190,${fade*(1-k)})`;g.fillRect(R(sx+(tp.x-sx)*k),R(tp.y-3+Math.sin(i*2.3)*4),2,2);}
  if(el<0.2){g.strokeStyle='rgba(255,235,170,.8)';g.lineWidth=2;g.beginPath();g.moveTo(d.x+v.face*8,d.y);g.lineTo(far,d.y);g.stroke();}
  glow(tp.x,tp.y,16,'255,214,120',.7*fade);g.globalCompositeOperation='source-over';
  hand(tp.x-v.face*6,tp.y-2,-v.face,'#ffe7a8',.9*fade);
  /* 1초 묶음 표시 */const k=cl((el-0.15)/0.3,0,1);g.strokeStyle=`rgba(255,226,150,${.8*fade*k})`;g.lineWidth=1.5;g.beginPath();g.ellipse(tp.x,tp.y,12,5,el*4,0,7);g.stroke();g.lineWidth=1;};
/* 건넴 줄 · 빛이 새벽 → 동료 → 동료로 튀며 줄 마디가 이어진다 (0.15초 간격, 최대 3명) */
FX.chain=(v,el,p,cam)=>{const d=dawnPos(cam),fade=cl((v.T-el)/0.3,0,1);let prev={x:d.x,y:d.y-4};g.globalCompositeOperation='lighter';glow(prev.x,prev.y,14,'255,220,140',.6*fade);
  v.got.forEach((m,i)=>{const t=mPos(m,cam),c={x:t.x,y:t.y-6},q=cl((el-i*0.15)/0.12,0,1);if(q<=0)return;const ex=prev.x+(c.x-prev.x)*q,ey=prev.y+(c.y-prev.y)*q;
    /* 줄 마디: 작은 고리를 잇는다 */const n=Math.max(3,R(Math.hypot(ex-prev.x,ey-prev.y)/9));for(let j=0;j<n;j++){const k=j/n,x=prev.x+(ex-prev.x)*k,y=prev.y+(ey-prev.y)*k-Math.sin(k*3.14)*10;g.strokeStyle=`rgba(255,${200+(j%2)*40},120,${.85*fade})`;g.lineWidth=1.5;g.beginPath();g.ellipse(x,y,3.5,2,(j%2)*1.57,0,7);g.stroke();}
    if(q>=1){const k=cl((el-i*0.15-0.12)/0.4,0,1);glow(c.x,c.y,18*(1-k)+6,'255,220,130',.9*(1-k)*fade);g.strokeStyle=`rgba(255,240,190,${(1-k)*fade})`;g.lineWidth=2;g.beginPath();g.arc(c.x,c.y,5+k*14,0,7);g.stroke();}
    prev=c;});g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 둘이 켜는 등 · 새벽과 고른 동료 머리 위에 등이 하나씩 켜지고, 동료 자리에 빛 기둥이 내리꽂혀 둘레(±100)를 흔든다 */
FX.twolamp=(v,el,p,cam)=>{const m=v.m;if(!m)return;const d=dawnPos(cam),t=mPos(m,cam),fade=cl((v.T-el)/0.35,0,1);
  const lamp=(x,y,on)=>{g.fillStyle='#5a4220';g.fillRect(R(x-1),R(y-11),2,4);g.fillRect(R(x-6),R(y-7),12,2);g.fillStyle=on?'#ffe9a8':'#6a5a40';g.fillRect(R(x-5),R(y-5),10,10);g.fillStyle='#5a4220';g.fillRect(R(x-6),R(y+5),12,2);};
  const l1=cl(el/0.12,0,1),l2=cl((el-0.12)/0.12,0,1);g.globalAlpha=fade;lamp(d.x,d.y-34,l1>0);lamp(t.x,t.top-16,l2>0);g.globalAlpha=1;g.globalCompositeOperation='lighter';
  if(l1>0)glow(d.x,d.y-34,20,'255,210,110',.6*fade);if(l2>0)glow(t.x,t.top-16,20,'255,210,110',.6*fade);
  if(el<0.35){const q=cl(el/0.25,0,1);ribbon({x:d.x,y:d.y-34},{x:(d.x+t.x)/2,y:Math.min(d.y,t.y)-70},{x:t.x,y:t.top-16},0,q,'255,230,160',2,.8);}
  const drop=cl((el-0.22)/0.1,0,1);if(drop>0){if(!v.flags.a){v.flags.a=1;S.shake=Math.max(S.shake||0,4);}const top=-10,bot=t.gy,yy=top+(bot-top)*drop,w=18*(1-cl((el-0.6)/0.5,0,1)*.6);
    g.fillStyle=`rgba(255,200,110,${.45*fade})`;g.fillRect(R(t.x-w),top,R(w*2),R(yy-top));g.fillStyle=`rgba(255,250,220,${.8*fade})`;g.fillRect(R(t.x-w*.3),top,R(w*.6),R(yy-top));
    if(drop>=1){const k=cl((el-0.32)/0.6,0,1);g.strokeStyle=`rgba(255,220,140,${1-k})`;g.lineWidth=3;g.beginPath();g.ellipse(t.x,bot,10+k*100,3+k*8,0,0,7);g.stroke();
      for(let i=0;i<16;i++){const life=(el*1.4+i/16)%1;g.fillStyle=`rgba(255,235,170,${fade*(1-life)})`;g.fillRect(R(t.x+Math.sin(i*2.7)*w),R(bot-life*120),2,2);}}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 손등 맞대기 · 새벽과 동료 사이에서 두 손등이 맞닿아 불꽃이 튀고, 동료 둘레에 6초 따뜻한 기운이 붙는다(지속 표시는 q3b 가 그린다) */
FX.lend=(v,el,p,cam)=>{const m=v.m;if(!m)return;const d=dawnPos(cam),t=mPos(m,cam),mx=(d.x+t.x)/2,my=Math.min(d.y,t.y)-18,fade=cl((v.T-el)/0.3,0,1);
  const q=cl(el/0.25,0,1),e=q*q*(3-2*q),dir=t.x>d.x?1:-1;const hx1=d.x+(mx-4*dir-d.x)*e,hy1=d.y+(my-d.y)*e,hx2=t.x+(mx+4*dir-t.x)*e,hy2=t.y+(my-t.y)*e;
  hand(hx1,hy1,dir,'#ffe7a8',fade);hand(hx2,hy2,-dir,'#ffd27a',fade);g.globalCompositeOperation='lighter';
  if(el>0.25){const k=cl((el-0.25)/0.5,0,1);if(!v.flags.a){v.flags.a=1;S.shake=Math.max(S.shake||0,2);}glow(mx,my,26*(1-k)+6,'255,220,130',.95*(1-k));
    for(let i=0;i<10;i++){const an=i/10*6.283;g.fillStyle=`rgba(255,240,180,${1-k})`;g.fillRect(R(mx+Math.cos(an)*k*26),R(my+Math.sin(an)*k*16),2,2);}
    const kk=cl((el-0.35)/0.4,0,1);ribbon({x:mx,y:my},{x:(mx+t.x)/2,y:my-12},{x:t.x,y:t.y},0,kk,'255,210,122',2,.8*fade);
    if(kk>=1){g.strokeStyle=`rgba(255,210,122,${fade})`;g.lineWidth=2;g.beginPath();g.ellipse(t.x,t.y,14,6,0,0,7);g.stroke();}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 또 와 · 새벽 머리 위 작은 해가 남은 시간만큼 원을 그리고, 빛 알갱이가 동료 쪽으로 계속 흘러간다(건넴 비용 0 · 썩지 않음) */
FX.again=(v,el,p,cam)=>{const d=dawnPos(cam),fade=cl((v.T-el)/0.4,0,1),inA=cl(el/0.25,0,1);g.globalCompositeOperation='lighter';
  if(el<0.6){const k=el/0.6;g.strokeStyle=`rgba(255,214,120,${1-k})`;g.lineWidth=3;g.beginPath();g.arc(d.x,d.y,10+k*120,0,7);g.stroke();glow(d.x,d.y,60*(1-k)+10,'255,214,120',.6*(1-k));}
  const sx=d.x,sy=d.y-38+Math.sin(el*2)*2,rem=cl(1-el/(v.T-0.3),0,1);glow(sx,sy,16,'255,214,120',.7*fade*inA);g.fillStyle=`rgba(255,246,210,${fade*inA})`;g.beginPath();g.arc(sx,sy,4,0,7);g.fill();
  g.strokeStyle=`rgba(255,220,130,${.85*fade*inA})`;g.lineWidth=2;g.beginPath();g.arc(sx,sy,9,-Math.PI/2,-Math.PI/2+6.283*rem);g.stroke();
  for(let i=0;i<8;i++){const an=i/8*6.283+el*1.5;g.fillStyle=`rgba(255,230,150,${.7*fade*inA})`;g.fillRect(R(sx+Math.cos(an)*12)-1,R(sy+Math.sin(an)*12)-1,2,2);}
  mates.filter(m=>!m.down).forEach((m,i)=>{const t=mPos(m,cam),a={x:sx,y:sy},c={x:t.x,y:t.top-4},b={x:(a.x+c.x)/2,y:Math.min(a.y,c.y)-24};for(let j=0;j<3;j++){const k=(el*.8+j/3+i*.21)%1,pt=qpt(a,b,c,k);g.fillStyle=`rgba(255,236,170,${.8*fade*inA*Math.sin(k*3.14)})`;g.fillRect(R(pt.x)-1,R(pt.y)-1,2,2);}});
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 몸빛 나눔 · 새벽 가슴의 빛이 동료에게 흘러가 육각 껍질 보호막으로 닫힌다 */
FX.share=(v,el,p,cam)=>{const m=v.m;if(!m)return;const d=dawnPos(cam),t=mPos(m,cam),fade=cl((v.T-el)/0.3,0,1);g.globalCompositeOperation='lighter';
  const q=cl(el/0.35,0,1);for(let i=0;i<10;i++){const k=cl(q*1.4-i*0.04,0,1);if(k<=0||k>=1)continue;const pt=qpt({x:d.x,y:d.y-4},{x:(d.x+t.x)/2,y:Math.min(d.y,t.y)-20+Math.sin(i)*10},{x:t.x,y:t.y},k);glow(pt.x,pt.y,6,'255,226,160',.8);}
  glow(d.x,d.y-4,12,'255,230,170',.6*(1-q));
  if(el>0.3){const k=cl((el-0.3)/0.25,0,1),r=16;g.strokeStyle=`rgba(255,235,170,${.9*fade})`;g.lineWidth=2;g.beginPath();for(let i=0;i<=6;i++){const an=i/6*6.283+Math.PI/6,rr=r*(k<1?k:1);const x=t.x+Math.cos(an)*rr,y=t.y+Math.sin(an)*rr*1.1;i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();
    g.fillStyle=`rgba(255,226,150,${.18*fade})`;g.fill();if(k>=1){const s=cl((el-0.55)/0.25,0,1);g.strokeStyle=`rgba(255,250,220,${1-s})`;g.beginPath();g.arc(t.x,t.y,r+s*10,0,7);g.stroke();}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 렌즈 한 줌 · 손에 쥔 작은 렌즈가 번쩍이며 빛을 모아 고른 동료에게 한 점으로 꽂는다 (광을 쓰지 않음) */
FX.lens=(v,el,p,cam)=>{const m=v.m;if(!m)return;const d=dawnPos(cam),t=mPos(m,cam),fade=cl((v.T-el)/0.3,0,1),lx=d.x+v.face*8,ly=d.y-14;
  g.globalAlpha=fade;g.fillStyle='#8a6a2a';g.beginPath();g.arc(lx,ly,7,0,7);g.fill();g.fillStyle='rgba(210,240,255,.85)';g.beginPath();g.arc(lx,ly,5,0,7);g.fill();g.fillStyle='#fff';g.fillRect(R(lx-3),R(ly-3),2,2);g.globalAlpha=1;
  g.globalCompositeOperation='lighter';const gather=cl(el/0.25,0,1);for(let i=0;i<8;i++){const an=i/8*6.283,r=40*(1-gather);g.fillStyle=`rgba(255,240,190,${gather*(1-gather)*3})`;g.fillRect(R(lx+Math.cos(an)*r),R(ly+Math.sin(an)*r),2,2);}
  if(el>0.22){const k=cl((el-0.22)/0.1,0,1),f=cl((v.T-el)/0.4,0,1);g.fillStyle=`rgba(255,230,150,${.4*f})`;g.beginPath();g.moveTo(lx,ly-5);g.lineTo(lx+(t.x-lx)*k,ly+(t.y-ly)*k-1);g.lineTo(lx+(t.x-lx)*k,ly+(t.y-ly)*k+1);g.lineTo(lx,ly+5);g.closePath();g.fill();
    g.strokeStyle=`rgba(255,255,235,${.9*f})`;g.lineWidth=1;g.beginPath();g.moveTo(lx,ly);g.lineTo(lx+(t.x-lx)*k,ly+(t.y-ly)*k);g.stroke();if(k>=1){glow(t.x,t.y,22,'255,230,150',.9*f);g.fillStyle=`rgba(255,255,240,${f})`;g.fillRect(R(t.x)-2,R(t.y)-2,4,4);}}
  if(el<0.12){glow(lx,ly,24,'255,255,230',1-el/0.12);}g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 매듭 실 · 손의 매듭 하나가 풀리며 실이 주변 적(±120)에게 뻗어 감는다 */
FX.thread=(v,el,p,cam)=>{const rnd=rng(v.seed),d=dawnPos(cam),fade=cl((v.T-el)/0.35,0,1);const un=cl(el/0.2,0,1);
  g.globalAlpha=fade*(1-un);g.strokeStyle='#ffe8a8';g.lineWidth=2;g.beginPath();g.arc(d.x-3,d.y-2,4,0,7);g.stroke();g.beginPath();g.arc(d.x+3,d.y-2,4,0,7);g.stroke();g.globalAlpha=1;
  const L=v.tg.length?v.tg.map(e=>e.gone?null:ePos(e,cam)).filter(Boolean):[0,1,2,3].map(i=>({x:d.x+(i<2?-1:1)*(40+i%2*50),y:d.y-6+(rnd()-.5)*20}));
  g.globalCompositeOperation='lighter';L.forEach((t,i)=>{const q=cl((el-0.12-i*0.03)/0.22,0,1);if(q<=0)return;const ex=d.x+(t.x-d.x)*q,ey=d.y+(t.y-d.y)*q,w=Math.sin(el*20+i)*(1-q)*8;
    g.strokeStyle=`rgba(255,232,170,${.85*fade})`;g.lineWidth=1.2;g.beginPath();g.moveTo(d.x,d.y-2);g.quadraticCurveTo((d.x+ex)/2,(d.y+ey)/2-12+w,ex,ey);g.stroke();
    if(q>=1){const k=cl((el-0.34-i*0.03)/0.3,0,1);for(let j=0;j<3;j++){g.beginPath();g.ellipse(t.x,t.y-6+j*6,11*k+2,3,0,0,7);g.stroke();}glow(t.x,t.y,12,'255,220,140',.5*fade);}});
  if(el>0.12&&el<0.2&&!v.flags.a){v.flags.a=1;S.shake=Math.max(S.shake||0,2);}g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 넓어지는 원 · 0.3초 간격 세 겹 파동(80·140·200), 바닥에 원이 새겨지고 동료 빛 시간이 처음으로 */
FX.circle=(v,el,p,cam)=>{const d=dawnPos(cam),gy=v.y-cam.y,fade=cl((v.T-el)/0.3,0,1);g.globalCompositeOperation='lighter';
  [80,140,200].forEach((r,i)=>{const q=cl((el-i*0.3)/0.4,0,1);if(q<=0||q>=1)return;if(!v.flags['w'+i]){v.flags['w'+i]=1;S.shake=Math.max(S.shake||0,2+i);}const rr=(r-30)+30*q+0;
    g.strokeStyle=`rgba(255,220,150,${(1-q)})`;g.lineWidth=3;g.beginPath();g.arc(d.x,d.y,rr,0,7);g.stroke();g.strokeStyle=`rgba(255,250,220,${(1-q)*.8})`;g.lineWidth=1;g.beginPath();g.arc(d.x,d.y,rr-5,0,7);g.stroke();
    g.strokeStyle=`rgba(255,210,130,${.8*(1-q)})`;g.lineWidth=2;g.beginPath();g.ellipse(d.x,gy,rr,6+i*2,0,0,7);g.stroke();
    for(let j=0;j<12;j++){const an=j/12*6.283+i;g.fillStyle=`rgba(255,240,190,${1-q})`;g.fillRect(R(d.x+Math.cos(an)*rr)-1,R(gy+Math.sin(an)*(6+i*2))-1,3,2);}});
  /* 새겨진 원 · 끝까지 남아 서서히 사라진다 */const ink=cl(el/0.9,0,1);g.strokeStyle=`rgba(255,214,130,${.35*fade})`;g.lineWidth=1;for(const r of [80,140,200]){g.beginPath();g.ellipse(d.x,gy,r,4+r/40,0,0,6.283*ink);g.stroke();}
  for(const m of mates)if(!m.down&&m.stage>0){const t=mPos(m,cam),k=cl((el-0.1)/0.5,0,1);if(k>0&&k<1){g.strokeStyle=`rgba(255,235,170,${1-k})`;g.lineWidth=2;g.beginPath();g.arc(t.x,t.top-6,3+k*10,0,7);g.stroke();}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};

const _drawVFXSk2=drawVFX;
drawVFX=function(cam){_drawVFXSk2(cam);for(const v of vfx){if(v.k!=='sfx2')continue;const f=FX[v.fx];if(!f)continue;const el=v.T-v.t,p=cl(el/v.T,0,1);
  g.save();try{f(v,el,p,cam);}catch(e){}g.restore();}};
window.G2_SKILL_FX_IDS=G2_SKILL_FX_IDS;window.G2_SKILL_FX=FX;
})();
