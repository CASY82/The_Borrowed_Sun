/* ===== 2탄 · 새벽 각성 궁극기 고유 연출 12종 (1탄 p9zzzz_ult_fx 와 같은 틀) =====
   피해·판정·쿨타임은 그대로 두고, 그림만 더한다. 시전에 성공했을 때(쿨타임이 새로 걸렸을 때)만 연출을 띄운다.
   빌드 궁극기 9종(각성마다 3)과 「동료」 줄기 궁극기 3종. 시간은 스킬 설명과 맞춘다
   (타오르는 원 5초, 밤바다 반딧불 2초에 12개, 해를 멈추는 렌즈 6초 박자, 셋이 켜는 등·건넴 줄 셋·봄이 오면은 실제 지속 시간).
   새벽 궁극기는 모두 동료 전원 빛 +1단이라, 연출마다 새벽 → 동료로 빛이 건너가는 그림을 함께 넣는다. */
(function(){
const ULT2={d1b0_ult:'ring',d1b1_ult:'firefly',d1b2_ult:'iceSea',d2b0_ult:'lens',d2b1_ult:'ledger',d2b2_ult:'boatWind',d3b0_ult:'spring',d3b1_ult:'knot',d3b2_ult:'syllable',
  dm1_ult:'lamps',dm2_ult:'ropes',dm3_ult:'bloom'};
const DUR={ring:5.3,firefly:2.4,iceSea:2.5,lens:6.4,ledger:2.2,boatWind:2.3,spring:2.6,knot:2.4,syllable:2.2,lamps:6,ropes:8,bloom:10};
/* 「동료」 줄기 궁극기는 시전 뒤 S.g2 에 남는 실제 지속 시간을 따른다 */
const LIVE={lamps:'dmLampT',ropes:'dmRopeT',bloom:'dmSpringT'};
const G2_ULT_FX_IDS=Object.keys(ULT2);
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),R=Math.round;
const VW=()=>g.canvas.width,VH=()=>g.canvas.height;
const dawnOn=()=>typeof g2On==='function'&&g2On()&&(!S.g2.pov||S.g2.pov==='dawn');

function spawn(k){let T=DUR[k];const lk=LIVE[k];if(lk&&S.g2&&S.g2[lk]>0)T=S.g2[lk]+(k==='bloom'?0.8:0.3);
  const v={k:'ufx2',fx:k,t:T,T,x:P.x+P.w/2,y:P.y+P.h,face:P.face||1,seed:(Math.random()*1e9)|0,tg:[],flags:{}};
  try{v.tg=screenAll().slice().sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x)).slice(0,12).map(e=>({e,x:e.x+e.w/2,y:e.y+e.h/2,gy:e.y+e.h}));}catch(e){}
  vfx.push(v);return v;}
const _u=useSkill;useSkill=function(slot){const ch=A(),sid=ch&&ch.keys[slot],before=sid?(ch.cd[sid]||0):0,on=dawnOn();const r=_u.apply(this,arguments);
  if(on&&sid&&ULT2[sid]&&ch===C.seon&&(ch.cd[sid]||0)>before)spawn(ULT2[sid]);return r;};

/* ---- 그리기 도구 ---- */
function glow(x,y,r,col,a){if(a<=0||r<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
function tint(col,a){if(a<=0)return;g.fillStyle=`rgba(${col},${a})`;g.fillRect(0,0,VW(),VH());}
function bolt(x0,y0,x1,y1,n,rnd,col,w,jit){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);for(let i=1;i<n;i++){const t=i/n;g.lineTo(x0+(x1-x0)*t+(rnd()-.5)*jit,y0+(y1-y0)*t+(rnd()-.5)*jit);}g.lineTo(x1,y1);g.stroke();}
function tgPos(v,i,cam){const t=v.tg[i];if(!t)return null;const e=t.e;if(e&&!e.gone){t.x=e.x+e.w/2;t.y=e.y+e.h/2;t.gy=e.y+e.h;}return {x:t.x-cam.x,y:t.y-cam.y,gy:t.gy-cam.y};}
function frontX(v,cam,d){return v.x-cam.x+v.face*d;}
function spike(x,gy,h,w,a,c1,c2){g.globalAlpha=a;g.fillStyle=c1;g.beginPath();g.moveTo(x-w,gy);g.lineTo(x,gy-h);g.lineTo(x+w,gy);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(x-w*.35,gy);g.lineTo(x,gy-h*.9);g.lineTo(x+w*.2,gy);g.closePath();g.fill();g.globalAlpha=1;}
function shake(v,key,n){if(!v.flags[key]){v.flags[key]=1;S.shake=Math.max(S.shake||0,n);}}
const dawnPos=cam=>({x:P.x+P.w/2-cam.x,y:P.y+P.h/2-cam.y});
const liveMates=()=>(typeof mates!=='undefined'?mates:[]).filter(m=>!m.down);
const matePos=(m,cam)=>({x:m.x+m.w/2-cam.x,y:m.y+m.h/2-cam.y,gy:m.y+m.h-cam.y});
/* 새벽 → 동료: 빛 한 줄기가 건너가 동료 머리 위에서 터진다 (궁극기 = 동료 전원 빛 +1단) */
function giveArc(v,el,cam,t0,col){const d=dawnPos(cam);liveMates().forEach((m,i)=>{const q=cl((el-t0-i*0.08)/0.35,0,1);if(q<=0||q>=1.6)return;const p=matePos(m,cam),k=Math.min(q,1);
  const mx=(d.x+p.x)/2,my=Math.min(d.y,p.y)-40,hx=(1-k)*(1-k)*d.x+2*(1-k)*k*mx+k*k*p.x,hy=(1-k)*(1-k)*d.y+2*(1-k)*k*my+k*k*(p.y-14);
  g.globalCompositeOperation='lighter';if(q<1){glow(hx,hy,10,col,.9);g.fillStyle='#fff8dc';g.fillRect(R(hx)-1,R(hy)-1,3,3);}
  else{const f=1-(q-1)/0.6;glow(p.x,p.y-14,20,col,.8*f);g.strokeStyle=`rgba(${col},${f})`;g.lineWidth=2;g.beginPath();g.arc(p.x,p.y-14,6+(1-f)*14,0,7);g.stroke();}
  g.globalCompositeOperation='source-over';});g.lineWidth=1;}

const FX={};
/* ---- 1차 「벌어진 원」 ---- */
/* 타오르는 원 · 5초 동안 앞 넓은 바닥(폭 220)에 숯 원이 탄다 */
FX.ring=(v,el,p,cam)=>{const rnd=rng(v.seed),cx=frontX(v,cam,120),gy=v.y-cam.y,a=cl(el/0.35,0,1)*cl((v.T-el)/0.5,0,1);const draw=cl(el/0.5,0,1);
  if(el<0.5){const s=frontX(v,cam,10);g.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const q=cl(el/0.3-i*0.08,0,1);g.fillStyle=`rgba(255,140,50,${1-q})`;g.fillRect(R(s+(cx-s)*q),R(gy-40+Math.sin(q*3.14)*-30),4,4);}g.globalCompositeOperation='source-over';}
  if(el>0.25&&el<0.4)shake(v,'a',4);
  g.globalCompositeOperation='lighter';const pulse=.8+.2*Math.sin(el*7);
  g.strokeStyle=`rgba(255,110,30,${.75*a*pulse})`;g.lineWidth=5;g.beginPath();g.ellipse(cx,gy,110,14,0,-Math.PI/2,-Math.PI/2+6.283*draw);g.stroke();
  g.strokeStyle=`rgba(255,210,110,${.8*a*pulse})`;g.lineWidth=2;g.beginPath();g.ellipse(cx,gy,110,14,0,-Math.PI/2,-Math.PI/2+6.283*draw);g.stroke();
  g.strokeStyle=`rgba(255,150,60,${.45*a})`;g.beginPath();g.ellipse(cx,gy,70,9,0,0,6.283*draw);g.stroke();
  glow(cx,gy,120,'255,110,40',.28*a*pulse);
  /* 원 둘레의 불꽃 혀 · 0.5초마다 한 번씩 확 일어난다(피해 틱과 같은 박자) */
  const tick=(el%0.5)/0.5,flare=1-tick;for(let i=0;i<22;i++){const an=i/22*6.283+el*.6;if(an%6.283>6.283*draw&&el<0.5)continue;const x=cx+Math.cos(an)*110,y=gy+Math.sin(an)*14,h=(8+rnd()*10)*(1+flare*.8);
    g.fillStyle=`rgba(255,${120+R(rnd()*80)},40,${.75*a})`;g.beginPath();g.moveTo(x-3,y);g.lineTo(x+Math.sin(el*12+i)*2,y-h);g.lineTo(x+3,y);g.closePath();g.fill();}
  for(let i=0;i<30;i++){const life=(el*.8+rnd())%1,x=cx+(rnd()-.5)*200;g.fillStyle=`rgba(255,${170+R(rnd()*70)},90,${a*(1-life)})`;g.fillRect(R(x),R(gy-4-life*70),2,2);}
  g.globalCompositeOperation='source-over';g.lineWidth=1;giveArc(v,el,cam,0.3,'255,170,80');};
/* 밤바다 반딧불 · 2초 동안 반딧불 12개가 떨어진다 */
FX.firefly=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),gy=v.y-cam.y,fade=cl((v.T-el)/0.4,0,1)*cl(el/0.25,0,1);tint('8,18,40',.5*fade);
  g.globalCompositeOperation='lighter';for(let x=0;x<W;x+=4){const y=H-22+Math.sin(x*.05+el*3)*3;g.fillStyle=`rgba(60,120,190,${.25*fade})`;g.fillRect(x,R(y),4,2);}
  for(let i=0;i<40;i++){const x=(rnd()*W+Math.sin(el*1.3+i)*8)%W,y=rnd()*H*.75+Math.cos(el*1.7+i)*6,tw=.5+.5*Math.sin(el*5+i*1.7);g.fillStyle=`rgba(200,255,140,${.55*tw*fade})`;g.fillRect(R(x),R(y),2,2);}
  for(let i=0;i<12;i++){const t0=0.2+i*0.16,d=el-t0,tp=tgPos(v,i%Math.max(1,v.tg.length),cam);const tx=(tp?tp.x:frontX(v,cam,30+rnd()*220))+(rnd()-.5)*24,ty=tp?tp.y:gy-14;const sx=tx+(rnd()-.5)*120,sy=-10;
    if(d>0&&d<0.35){const q=d/0.35,ease=q*q,hx=sx+(tx-sx)*ease+Math.sin(q*12+i)*8,hy=sy+(ty-sy)*ease;for(let k=1;k<6;k++){const qq=Math.max(0,q-k*0.04),e2=qq*qq;g.fillStyle=`rgba(190,255,120,${.5*(1-k/6)})`;g.fillRect(R(sx+(tx-sx)*e2+Math.sin(qq*12+i)*8),R(sy+(ty-sy)*e2),2,2);}
      glow(hx,hy,12,'200,255,120',.9);g.fillStyle='#f6ffd0';g.fillRect(R(hx)-1,R(hy)-1,3,3);}
    else if(d>=0.35&&d<0.75){const q=(d-.35)/.4;glow(tx,ty,26*(1-q)+4,'180,255,120',.9*(1-q));const r2=rng(v.seed+i*7);for(let k=0;k<3;k++)bolt(tx,ty,tx+(r2()-.5)*44,ty+(r2()-.5)*30,4,r2,`rgba(230,255,170,${1-q})`,1,6);if(d<0.38)S.shake=Math.max(S.shake||0,2);}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;giveArc(v,el,cam,0.15,'200,255,130');};
/* 에이라 얼음 바다 · 넓게(반경 200) · 2초 빙결 */
FX.iceSea=(v,el,p,cam)=>{const rnd=rng(v.seed),px=v.x-cam.x,gy=v.y-cam.y,fade=cl((v.T-el)/0.45,0,1);const sp=cl(el/0.35,0,1),r=200*sp;tint('150,210,255',.25*fade*cl(el/0.15,0,1));
  if(el<0.1)shake(v,'a',5);
  g.fillStyle=`rgba(190,230,250,${.45*fade})`;g.beginPath();g.ellipse(px,gy,r,10*sp+2,0,0,7);g.fill();g.strokeStyle=`rgba(240,252,255,${.9*fade})`;g.lineWidth=2;g.beginPath();g.ellipse(px,gy,r,10*sp+2,0,0,7);g.stroke();
  g.strokeStyle=`rgba(120,190,230,${.6*fade})`;g.lineWidth=1;for(let i=0;i<10;i++){const an=rnd()*3.14+(rnd()<.5?0:3.14);g.beginPath();g.moveTo(px,gy);let x=px,y=gy;for(let k=0;k<4;k++){x+=Math.cos(an)*r*.22+(rnd()-.5)*6;y+=Math.sin(an)*2+(rnd()-.5)*2;g.lineTo(x,y);}g.stroke();}
  if(el<0.5){const q=el/0.5;g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(220,248,255,${1-q})`;g.lineWidth=3;g.beginPath();g.arc(px,gy-20,20+q*220,0,7);g.stroke();g.globalCompositeOperation='source-over';}
  for(let i=0;i<22;i++){const d=(i/22-0.5)*2*200,x=px+d,t0=Math.abs(d)/200*0.35,q=cl((el-t0)/0.12,0,1);if(q<=0)continue;spike(x,gy,(10+rnd()*22)*q,3+rnd()*3,fade,'#a9dcf5','#ffffff');}
  /* 얼어붙은 적 · 2초 동안 얼음 덩이에 갇힌다 */
  for(let i=0;i<v.tg.length;i++){const tp=tgPos(v,i,cam);if(!tp)continue;const q=cl((el-0.3)/0.15,0,1),f=cl((2.3-el)/0.3,0,1)*fade;if(q<=0||f<=0)continue;g.globalAlpha=.55*f;g.fillStyle='#bfe7fb';g.fillRect(R(tp.x-12),R(tp.gy-26*q),24,R(26*q));g.globalAlpha=.9*f;g.strokeStyle='#ffffff';g.strokeRect(R(tp.x-12)+.5,R(tp.gy-26*q)+.5,24,R(26*q));g.fillStyle='#ffffff';g.fillRect(R(tp.x-8),R(tp.gy-22*q),3,8);g.globalAlpha=1;}
  for(let i=0;i<30;i++){const sx=(rnd()*VW()+el*20)%VW(),sy=(rnd()*VH()+el*35)%VH();g.fillStyle=`rgba(255,255,255,${.7*fade})`;g.fillRect(R(sx),R(sy),2,2);}
  g.lineWidth=1;giveArc(v,el,cam,0.2,'190,235,255');};
/* ---- 2차 「매듭지기」 ---- */
/* 해를 멈추는 렌즈 · 화면 전체 + 6초 렌즈 박자 */
FX.lens=(v,el,p,cam)=>{const W=VW(),H=VH(),cx=W/2,cy=46,fade=cl((v.T-el)/0.5,0,1);const drop=cl(el/0.4,0,1),ly=-40+(cy+40)*drop;
  g.globalCompositeOperation='lighter';
  if(el<1.2){const a=cl((el-0.35)/0.15,0,1)*cl((1.2-el)/0.4,0,1);for(let i=0;i<12;i++){const tp=tgPos(v,i,cam);const tx=tp?tp.x:W*(i+.5)/12,ty=tp?tp.gy:v.y-cam.y;g.fillStyle=`rgba(255,226,140,${.35*a})`;g.beginPath();g.moveTo(cx-6,ly+10);g.lineTo(tx-5,ty);g.lineTo(tx+5,ty);g.lineTo(cx+6,ly+10);g.closePath();g.fill();glow(tx,ty-4,16,'255,220,120',.8*a);}}
  if(el>0.45&&el<0.65){g.globalCompositeOperation='source-over';tint('255,248,220',.7*(1-(el-.45)/.2));g.globalCompositeOperation='lighter';shake(v,'a',6);}
  glow(cx,ly,70,'255,220,130',.45*fade);g.globalCompositeOperation='source-over';
  /* 렌즈 · 놋쇠 테 + 유리 */
  g.globalAlpha=fade;g.fillStyle='#8a6a2a';g.beginPath();g.arc(cx,ly,30,0,7);g.fill();g.fillStyle='rgba(210,240,255,.75)';g.beginPath();g.arc(cx,ly,25,0,7);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(cx-8,ly-8,6,0,7);g.fill();
  g.strokeStyle='#e8c070';g.lineWidth=2;g.beginPath();g.arc(cx,ly,30,0,7);g.stroke();for(let i=0;i<8;i++){const an=i/8*6.283+el*.4;g.fillStyle='#e8c070';g.fillRect(R(cx+Math.cos(an)*30)-2,R(ly+Math.sin(an)*30)-2,4,4);}g.globalAlpha=1;
  /* 박자 · 6초 동안 렌즈가 박마다 빛을 떨군다(동료 아래 고리는 q8 이 그린다) */
  if(el>0.6){const ph=typeof g2BeatPh==='function'?g2BeatPh():(el*2)%1,b=1-ph;g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,216,120,${(.25+.6*b)*fade})`;g.lineWidth=2;g.beginPath();g.arc(cx,ly,34+ph*30,0,7);g.stroke();
    for(const m of liveMates()){const mp=matePos(m,cam);g.strokeStyle=`rgba(255,226,140,${.35*b*fade})`;g.beginPath();g.moveTo(cx,ly+30);g.lineTo(mp.x,mp.y-12);g.stroke();}
    g.fillStyle=`rgba(255,240,190,${fade})`;const n=Math.min(6,Math.floor(el-0.6)+1);for(let i=0;i<6;i++){g.globalAlpha=(i<n?1:.25)*fade;g.fillRect(R(cx-26+i*10),R(ly+38),6,3);}g.globalAlpha=1;g.globalCompositeOperation='source-over';}
  g.lineWidth=1;giveArc(v,el,cam,0.5,'255,220,120');};
/* 검은 장부 · 화면 전체에 먹물 */
FX.ledger=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),gy=v.y-cam.y,fade=cl((v.T-el)/0.5,0,1);const cx=W/2,cy=60,open=cl((el-0.1)/0.3,0,1);
  tint('10,8,24',.4*fade*cl(el/0.2,0,1));
  /* 하늘에 펼쳐지는 큰 장부 */
  g.globalAlpha=fade;g.fillStyle='#1c1630';g.fillRect(R(cx-6-70*open),R(cy-26),R(12+140*open),52);g.fillStyle='#e9dfc4';g.fillRect(R(cx-64*open),R(cy-22),R(60*open),44);g.fillRect(R(cx+4),R(cy-22),R(60*open),44);
  g.fillStyle='#2a2240';for(let i=0;i<6;i++){const w=R(52*open*cl((el-0.4-i*0.08)/0.2,0,1));g.fillRect(R(cx-60*open),R(cy-16+i*6),w,2);g.fillRect(R(cx+8),R(cy-16+i*6),w,2);}g.globalAlpha=1;
  /* 장부에서 흘러내리는 먹줄 → 적마다 먹물 */
  for(let i=0;i<Math.max(6,v.tg.length);i++){const t0=0.45+i*0.06,d=el-t0;if(d<0)continue;const tp=tgPos(v,i%Math.max(1,v.tg.length),cam);const tx=tp?tp.x:rnd()*W,ty=tp?tp.y:gy-20-rnd()*60;const q=cl(d/0.18,0,1);
    g.strokeStyle=`rgba(20,16,40,${.85*fade})`;g.lineWidth=3;g.beginPath();g.moveTo(cx,cy+24);g.quadraticCurveTo((cx+tx)/2,cy+40,cx+(tx-cx)*q,cy+24+(ty-cy-24)*q);g.stroke();
    if(q>=1){if(d<0.22)S.shake=Math.max(S.shake||0,2);const r=(10+rnd()*8)*cl((d-0.18)/0.1,0,1);g.globalAlpha=.9*fade;g.fillStyle='#15122a';g.beginPath();g.arc(tx,ty,r,0,7);g.fill();for(let k=0;k<5;k++){const a=rnd()*6.283;g.beginPath();g.arc(tx+Math.cos(a)*r*1.2,ty+Math.sin(a)*r*1.2,r*.3,0,7);g.fill();}
      g.fillRect(R(tx-1),R(ty),2,R(r+(d-.18)*24));g.fillStyle='#3a3470';g.beginPath();g.arc(tx-r*.3,ty-r*.3,r*.25,0,7);g.fill();g.globalAlpha=1;}}
  /* 흩날리는 장부 쪽 */
  for(let i=0;i<16;i++){const life=(el*.7+rnd())%1,x=cx+(rnd()-.5)*W*life*1.2,y=cy+life*H*.7;g.save();g.translate(x,y);g.rotate(el*5+i);g.globalAlpha=fade*(1-life);g.fillStyle='#efe5c8';g.fillRect(-4,-3,8,6);g.fillStyle='#2a2240';g.fillRect(-3,-1,6,1);g.restore();}
  g.globalAlpha=1;g.lineWidth=1;giveArc(v,el,cam,0.6,'190,170,255');};
/* 바다를 건너는 바람 · 화면 전체에 폭풍 · 뼈배가 화면을 가로지른다 */
FX.boatWind=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),gy=v.y-cam.y,fade=cl((v.T-el)/0.4,0,1)*cl(el/0.2,0,1);tint('40,70,80',.3*fade);
  for(let i=0;i<80;i++){const sp=500+rnd()*360,y=rnd()*H,len=20+rnd()*34;let x=(rnd()*W+el*sp)%(W+60)-30;if(v.face<0)x=W-x;g.strokeStyle=`rgba(220,250,240,${(.3+rnd()*.45)*fade})`;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x-v.face*len,y+Math.sin(el*4+i)*3);g.stroke();}
  /* 뼈배 그림자 · 갈비뼈 같은 늑재와 돛 없는 돛대 */
  const q=cl((el-0.15)/1.5,0,1),bx=v.face>0?-140+q*(W+280):W+140-q*(W+280),by=gy-44+Math.sin(el*5)*4;g.save();g.translate(bx,by);g.scale(v.face,1);g.globalAlpha=.85*fade;
  g.fillStyle='#e8e0cc';g.beginPath();g.moveTo(-70,0);g.quadraticCurveTo(0,26,74,-6);g.lineTo(60,4);g.quadraticCurveTo(0,18,-60,6);g.closePath();g.fill();
  g.strokeStyle='#e8e0cc';g.lineWidth=3;for(let i=0;i<7;i++){const x=-50+i*16;g.beginPath();g.moveTo(x,8);g.quadraticCurveTo(x+4,-10,x-2,-22);g.stroke();}g.lineWidth=2;g.beginPath();g.moveTo(4,0);g.lineTo(4,-60);g.stroke();
  g.fillStyle='rgba(200,240,230,.35)';g.beginPath();g.moveTo(6,-58);g.quadraticCurveTo(40,-36,6,-8);g.closePath();g.fill();g.restore();g.globalAlpha=1;
  if(q>0&&q<1){g.strokeStyle=`rgba(230,255,250,${.6*fade})`;g.lineWidth=2;for(let k=0;k<3;k++){g.beginPath();g.moveTo(bx-v.face*80,by+10+k*6);g.lineTo(bx-v.face*(160+k*40),by+12+k*8);g.stroke();}}
  /* 적마다 회오리 */
  for(let i=0;i<v.tg.length;i++){const tp=tgPos(v,i,cam);if(!tp)continue;const a=cl((el-0.3-Math.abs((tp.x-bx)/W))*3,0,1)*fade;if(a<=0)continue;for(let j=0;j<16;j++){const an=j/16*6.283+el*14+i,r=4+j*1.4;g.fillStyle=`rgba(210,255,240,${.7*a})`;g.fillRect(R(tp.x+Math.cos(an)*r),R(tp.y+Math.sin(an)*r*.45-j),2,2);}}
  if(el>0.2&&el<0.3)shake(v,'a',5);g.lineWidth=1;giveArc(v,el,cam,0.4,'200,255,235');};
/* ---- 3차 「건넨 해」 ---- */
/* 봄 · 화면 전체 해 · 화상. 작은 해가 떠올라 터지고 꽃잎이 번진다 */
FX.spring=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),d=dawnPos(cam),fade=cl((v.T-el)/0.5,0,1);const rise=cl(el/0.6,0,1),sx=d.x,sy=d.y-20-80*rise;
  g.globalCompositeOperation='lighter';
  if(el<0.7){glow(sx,sy,30+40*rise,'255,210,110',.7);g.fillStyle='#fff3c8';g.beginPath();g.arc(sx,sy,6+8*rise,0,7);g.fill();for(let i=0;i<10;i++){const an=i/10*6.283+el*2;g.fillStyle='rgba(255,230,150,.8)';g.fillRect(R(sx+Math.cos(an)*(18+10*rise)),R(sy+Math.sin(an)*(18+10*rise)),2,2);}}
  else{const t=el-0.7;shake(v,'a',7);g.globalCompositeOperation='source-over';tint('255,246,220',.8*cl(1-t/0.35,0,1));tint('255,220,170',.18*fade);g.globalCompositeOperation='lighter';
    const q=cl(t/0.9,0,1);g.strokeStyle=`rgba(255,220,140,${1-q})`;g.lineWidth=4;g.beginPath();g.arc(sx,sy,20+q*Math.max(W,H),0,7);g.stroke();glow(sx,sy,120*(1-q*.5),'255,200,100',.6*fade);
    for(let i=0;i<v.tg.length;i++){const tp=tgPos(v,i,cam);if(!tp)continue;const qq=cl((t-0.1-i*0.04)/0.5,0,1);if(qq<=0||qq>=1)continue;glow(tp.x,tp.y,22*(1-qq)+6,'255,180,90',.9*(1-qq));
      for(let k=0;k<5;k++){const an=k/5*6.283;g.fillStyle=`rgba(255,${170+k*12},${150+k*10},${1-qq})`;g.beginPath();g.ellipse(tp.x+Math.cos(an)*qq*14,tp.y+Math.sin(an)*qq*14,4,2,an,0,7);g.fill();}}}
  g.globalCompositeOperation='source-over';
  /* 꽃잎 바람 */
  for(let i=0;i<44;i++){const life=(el*.5+rnd())%1,x=(rnd()*W+el*(40+rnd()*40)*v.face+W)%W,y=(rnd()*H*.3+life*H)%H;g.save();g.translate(x,y);g.rotate(el*3+i);g.globalAlpha=fade*cl((el-0.6)/0.3,0,1);g.fillStyle=i%3?'#ffc6d6':'#fff0b8';g.beginPath();g.ellipse(0,0,3,1.6,0,0,7);g.fill();g.restore();}
  g.globalAlpha=1;g.lineWidth=1;giveArc(v,el,cam,0.7,'255,210,140');};
/* 놓아두는 매듭 · 화면 전체 · 2초 기절. 빛 실이 모든 적을 묶고 매듭을 지었다가 놓는다 */
FX.knot=(v,el,p,cam)=>{const rnd=rng(v.seed),d=dawnPos(cam),fade=cl((v.T-el)/0.4,0,1);tint('30,20,50',.25*fade*cl(el/0.2,0,1));const n=Math.max(4,v.tg.length);
  g.globalCompositeOperation='lighter';glow(d.x,d.y,26,'255,230,170',.6*fade);
  for(let i=0;i<n;i++){const tp=tgPos(v,i,cam)||{x:d.x+v.face*(50+i*30),y:d.y-10+(rnd()-.5)*40,gy:d.y+10};const t0=i*0.04,q=cl((el-t0)/0.3,0,1);if(q<=0)continue;
    const tight=cl((el-0.45)/0.15,0,1),slack=cl((el-1.9)/0.4,0,1),sag=(1-tight)*24+slack*30;const ex=d.x+(tp.x-d.x)*q,ey=d.y+(tp.y-d.y)*q;
    g.strokeStyle=`rgba(255,230,170,${.8*fade*(1-slack*.7)})`;g.lineWidth=1.5;g.beginPath();g.moveTo(d.x,d.y);g.quadraticCurveTo((d.x+ex)/2,(d.y+ey)/2+sag,ex,ey);g.stroke();
    if(q>=1){/* 묶인 자리의 매듭 · 2초 동안 돈다 */const a=tight*(1-slack);if(a>0){g.strokeStyle=`rgba(255,240,190,${a*fade})`;g.lineWidth=2;g.beginPath();g.ellipse(tp.x,tp.y,12,5,el*3,0,7);g.stroke();g.beginPath();g.ellipse(tp.x,tp.y,12,5,el*3+1.57,0,7);g.stroke();glow(tp.x,tp.y,14,'255,220,140',.6*a*fade);
      for(let k=0;k<3;k++){const an=el*6+k*2.094;g.fillStyle=`rgba(255,250,200,${a*fade})`;g.fillRect(R(tp.x+Math.cos(an)*9)-1,R(tp.y-16+Math.sin(an)*3)-1,3,3);}}
      if(el>0.45&&el<0.6)S.shake=Math.max(S.shake||0,3);}}
  g.globalCompositeOperation='source-over';
  /* 다 놓은 뒤 · 매듭 하나가 새벽 손에 남는다 */
  if(el>1.9){const a=cl((el-1.9)/0.2,0,1)*fade;g.globalAlpha=a;g.strokeStyle='#ffe8a8';g.lineWidth=2;g.beginPath();g.arc(d.x+v.face*8-3,d.y-2,4,0,7);g.stroke();g.beginPath();g.arc(d.x+v.face*8+3,d.y-2,4,0,7);g.stroke();g.globalAlpha=1;}
  g.lineWidth=1;giveArc(v,el,cam,0.6,'255,230,170');};
/* 두 음절 · 화면 안 적을 끌어와 8초 표식. 에코가 두 번 부르고, 두 번째 소리에 적이 끌려온다 */
FX.syllable=(v,el,p,cam)=>{const d=dawnPos(cam),W=VW(),fade=cl((v.T-el)/0.4,0,1);tint('30,10,50',.32*fade*cl(el/0.2,0,1));
  /* 새벽 뒤의 에코 그림자 */
  const ex=d.x-v.face*26,ey=d.y-4;g.globalAlpha=.7*fade;g.fillStyle='#2a1440';g.fillRect(R(ex-6),R(ey-14),12,26);g.fillRect(R(ex-5),R(ey-22),10,9);g.fillStyle='#c79cff';g.fillRect(R(ex-3+v.face*2),R(ey-19),2,2);g.fillRect(R(ex+1+v.face*2),R(ey-19),2,2);g.globalAlpha=1;
  g.globalCompositeOperation='lighter';
  for(let k=0;k<2;k++){const t0=k*0.55,q=cl((el-t0)/0.6,0,1);if(q<=0||q>=1)continue;const r=k?W*(1-q):20+q*W;/* 첫 음절은 퍼지고, 둘째 음절은 안으로 당긴다 */
    g.strokeStyle=`rgba(200,150,255,${(k?q:1-q)*fade})`;g.lineWidth=k?3:2;g.beginPath();g.arc(ex,ey,Math.max(4,r),0,7);g.stroke();g.strokeStyle=`rgba(255,230,255,${.5*(k?q:1-q)*fade})`;g.lineWidth=1;g.beginPath();g.arc(ex,ey,Math.max(2,r-6),0,7);g.stroke();
    if(q<0.15&&!v.flags['s'+k]){v.flags['s'+k]=1;S.shake=Math.max(S.shake||0,k?6:3);}}
  /* 끌려오는 잔상 → 표식 */
  for(let i=0;i<v.tg.length;i++){const tp=tgPos(v,i,cam);if(!tp)continue;const q=cl((el-0.6)/0.4,0,1);if(q>0&&q<1){g.strokeStyle=`rgba(170,110,255,${.6*(1-q)*fade})`;g.lineWidth=2;g.beginPath();g.moveTo(tp.x,tp.y);g.lineTo(tp.x+(tp.x>d.x?1:-1)*40*(1-q),tp.y);g.stroke();}
    if(el>0.7){const a=cl((el-0.7)/0.15,0,1)*fade;g.strokeStyle=`rgba(210,160,255,${a})`;g.lineWidth=1.5;g.beginPath();g.arc(tp.x,tp.y-18,5,0,7);g.stroke();g.fillStyle=`rgba(240,210,255,${a})`;g.fillRect(R(tp.x)-1,R(tp.y-18)-1,3,3);glow(tp.x,tp.y-18,10,'190,130,255',.5*a);}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;giveArc(v,el,cam,0.6,'210,170,255');};
/* ---- 「동료」 줄기 ---- */
/* 셋이 켜는 등 · 동료 빛 3단 · 지속 시간 동안 동료 머리 위에 등이 켜져 있다 */
FX.lamps=(v,el,p,cam)=>{const d=dawnPos(cam),a=cl(el/0.3,0,1)*cl((v.T-el)/0.4,0,1);const L=liveMates();if(el<0.5)tint('255,236,190',.18*(1-el/0.5));
  L.forEach((m,i)=>{const mp=matePos(m,cam),lx=mp.x,ly=mp.y-48+Math.sin(el*3+i)*2,lit=cl((el-0.15-i*0.15)/0.2,0,1);
    if(el<0.8&&lit<1){const q=cl((el-i*0.15)/0.2,0,1);g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,220,140,${q})`;g.lineWidth=2;g.beginPath();g.moveTo(d.x,d.y-10);g.lineTo(d.x+(lx-d.x)*q,d.y-10+(ly-d.y+10)*q);g.stroke();g.globalCompositeOperation='source-over';}
    g.globalAlpha=a;g.fillStyle='#5a4220';g.fillRect(R(lx-1),R(ly-15),2,6);g.fillRect(R(lx-8),R(ly-9),16,3);g.fillStyle=lit?'#ffe9a8':'#6a5a40';g.fillRect(R(lx-6),R(ly-6),12,13);if(lit){g.fillStyle='#fff8dc';g.fillRect(R(lx-2),R(ly-3),4,7);}g.fillStyle='#5a4220';g.fillRect(R(lx-8),R(ly+7),16,3);g.fillRect(R(lx-1),R(ly-6),2,13);g.globalAlpha=1;
    if(lit>0){g.globalCompositeOperation='lighter';const fl=.85+.15*Math.sin(el*11+i*2);glow(lx,ly,34*fl,'255,210,110',.6*lit*a);if(lit<1){g.strokeStyle=`rgba(255,240,190,${1-lit})`;g.lineWidth=2;g.beginPath();g.arc(lx,ly,6+lit*20,0,7);g.stroke();}g.globalCompositeOperation='source-over';
      for(let k=0;k<3;k++){const life=(el*.9+k/3+i*.2)%1;g.fillStyle=`rgba(255,230,160,${a*(1-life)})`;g.fillRect(R(lx+Math.sin(life*9+k)*5),R(ly+8+life*14),2,2);}}});
  g.lineWidth=1;};
/* 건넴 줄 셋 · 지속 시간 동안 새벽과 동료를 잇는 빛 줄 · 줄을 따라 빛이 흐른다 */
FX.ropes=(v,el,p,cam)=>{const d=dawnPos(cam),a=cl(el/0.3,0,1)*cl((v.T-el)/0.5,0,1);const L=liveMates();
  if(el<0.4){g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,220,150,${1-el/0.4})`;g.lineWidth=2;g.beginPath();g.arc(d.x,d.y,8+el*80,0,7);g.stroke();g.globalCompositeOperation='source-over';}
  L.forEach((m,i)=>{const mp=matePos(m,cam),q=cl((el-i*0.1)/0.25,0,1);if(q<=0)return;const ex=d.x+(mp.x-d.x)*q,ey=d.y+(mp.y-d.y)*q,mx=(d.x+ex)/2,my=(d.y+ey)/2+10+Math.sin(el*4+i)*4;
    g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,200,110,${.45*a})`;g.lineWidth=4;g.beginPath();g.moveTo(d.x,d.y);g.quadraticCurveTo(mx,my,ex,ey);g.stroke();g.strokeStyle=`rgba(255,245,210,${.8*a})`;g.lineWidth=1.5;g.stroke();
    /* 줄을 따라 흐르는 빛 덩이 (동료 공격이 빨라지는 동안) */
    for(let k=0;k<3;k++){const t=(el*1.2+k/3+i*.13)%1;const bx=(1-t)*(1-t)*d.x+2*(1-t)*t*mx+t*t*ex,by=(1-t)*(1-t)*d.y+2*(1-t)*t*my+t*t*ey;glow(bx,by,7,'255,220,140',.9*a);g.fillStyle=`rgba(255,250,220,${a})`;g.fillRect(R(bx)-1,R(by)-1,2,2);}
    if(q>=1){g.strokeStyle=`rgba(255,220,140,${.6*a})`;g.lineWidth=1;g.beginPath();g.ellipse(mp.x,mp.gy-1,10,3,0,0,7);g.stroke();}
    g.globalCompositeOperation='source-over';});g.lineWidth=1;};
/* 봄이 오면 · 지속 시간 동안 동료 둘레에 봄빛, 끝나는 순간 화면 전체에 꽃이 터진다(피해는 q9 가 끝날 때 준다) */
FX.bloom=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),d=dawnPos(cam),end=v.T-0.8,fade=cl(el/0.4,0,1);const L=liveMates();
  if(el<end){const left=end-el,warn=left<1.5?(1-left/1.5):0;tint('255,220,170',(.08+.12*warn)*fade);
    L.concat([null]).forEach((m,i)=>{const mp=m?matePos(m,cam):{x:d.x,y:d.y,gy:P.y+P.h-cam.y};g.globalCompositeOperation='lighter';glow(mp.x,mp.y,24+warn*10,'255,200,150',.35*fade);g.globalCompositeOperation='source-over';
      for(let k=0;k<6;k++){const an=el*1.6+k/6*6.283+i,r=16+Math.sin(el*2+k)*3;g.save();g.translate(mp.x+Math.cos(an)*r,mp.y+Math.sin(an)*r*.5);g.rotate(an);g.globalAlpha=.85*fade;g.fillStyle=k%2?'#ffc6d6':'#fff0b8';g.beginPath();g.ellipse(0,0,3,1.6,0,0,7);g.fill();g.restore();}});
    g.globalAlpha=1;/* 남은 시간 · 새벽 머리 위 봉오리가 점점 벌어진다 */
    const bud=cl(el/end,0,1),bx=d.x,by=d.y-30;g.fillStyle='#4a8a3a';g.fillRect(R(bx)-1,R(by),2,8);for(let k=0;k<5;k++){const an=k/5*6.283-1.57,o=2+bud*5;g.fillStyle=k%2?'#ffb3c8':'#ffd6e0';g.beginPath();g.ellipse(bx+Math.cos(an)*o,by+Math.sin(an)*o,2+bud*2,1.4+bud,an,0,7);g.fill();}g.fillStyle='#ffe28a';g.fillRect(R(bx)-1,R(by)-1,3,3);}
  else{const t=el-end,q=cl(t/0.8,0,1);shake(v,'b',6);g.globalCompositeOperation='source-over';tint('255,240,225',.7*(1-q));g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,200,170,${1-q})`;g.lineWidth=4;g.beginPath();g.arc(d.x,d.y,20+q*Math.max(W,H),0,7);g.stroke();g.globalCompositeOperation='source-over';
    for(let i=0;i<v.tg.length;i++){const tp=tgPos(v,i,cam);if(!tp)continue;for(let k=0;k<6;k++){const an=k/6*6.283;g.globalAlpha=1-q;g.fillStyle=k%2?'#ffb3c8':'#fff0b8';g.beginPath();g.ellipse(tp.x+Math.cos(an)*(4+q*18),tp.y+Math.sin(an)*(4+q*18),4,2,an,0,7);g.fill();}}
    for(let i=0;i<60;i++){const an=rnd()*6.283,sp=60+rnd()*260;g.globalAlpha=1-q;g.fillStyle=i%3?'#ffc6d6':'#fff0b8';g.fillRect(R(d.x+Math.cos(an)*sp*q),R(d.y+Math.sin(an)*sp*q*.7),3,2);}g.globalAlpha=1;}
  g.lineWidth=1;};

const _drawVFXUlt2=drawVFX;
drawVFX=function(cam){_drawVFXUlt2(cam);for(const v of vfx){if(v.k!=='ufx2')continue;const f=FX[v.fx];if(!f)continue;const el=v.T-v.t,p=cl(el/v.T,0,1);
  g.save();try{f(v,el,p,cam);}catch(e){}g.restore();}};
window.G2_ULT_FX_IDS=G2_ULT_FX_IDS;window.G2_ULT_FX=FX;
})();
