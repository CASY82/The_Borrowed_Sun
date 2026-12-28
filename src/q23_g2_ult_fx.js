/* ===== 2탄 · 새벽 각성 궁극기 고유 연출 12종 (1탄 p9zzzz_ult_fx 와 같은 틀) =====
   피해·판정·쿨타임은 그대로 두고, 그림만 더한다. 시전에 성공했을 때(쿨타임이 새로 걸렸을 때)만 연출을 띄운다.
   빌드 궁극기 9종(각성마다 3)과 「동료」 줄기 궁극기 3종. 시간은 스킬 설명과 맞춘다
   (타오르는 원 5초, 밤바다 반딧불 2초에 12개, 해를 멈추는 렌즈 6초, 셋이 켜는 등·건넴 줄 셋·봄이 오면은 실제 지속 시간).
   새벽 궁극기는 모두 「타오름」(새벽 피해 +%)을 켜므로, 연출마다 새벽 몸이 타오르는 그림을 함께 넣는다. */
(function(){
const ULT2={d1b0_ult:'ring',d1b1_ult:'firefly',d1b2_ult:'iceSea',d2b0_ult:'lens',d2b1_ult:'beforeDawn',d2b2_ult:'seaWind',d3b0_ult:'spring',d3b1_ult:'knot',d3b2_ult:'dusk',
  dm1_ult:'lamps',dm2_ult:'ropes',dm3_ult:'bloom'};
const DUR={ring:5.3,firefly:2.4,iceSea:2.5,lens:6.4,beforeDawn:2.2,seaWind:2.3,spring:2.6,knot:2.4,dusk:2.2,lamps:6,ropes:8,bloom:10};
/* 「동료」 줄기 궁극기는 시전 뒤 S.g2 에 남는 실제 지속 시간을 따른다 */
const LIVE={lamps:'dmLampT',ropes:'dmRopeT',bloom:'dmSpringT'};
/* 도트로 옮길 때 쓰는 색 (PIX.PAL 이름) */
const PALS={ring:['fire'],firefly:['firefly'],iceSea:['water'],lens:['sun','gold'],beforeDawn:['night'],seaWind:['wind'],spring:['sun','leaf'],knot:['bind','gold'],dusk:['shadow'],lamps:['sun','guard'],ropes:['gold','guard'],bloom:['sun','leaf']};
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
const tint=(col,a)=>PIX.wash(col,a);
function bolt(x0,y0,x1,y1,n,rnd,col,w,jit){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);for(let i=1;i<n;i++){const t=i/n;g.lineTo(x0+(x1-x0)*t+(rnd()-.5)*jit,y0+(y1-y0)*t+(rnd()-.5)*jit);}g.lineTo(x1,y1);g.stroke();}
function tgPos(v,i,cam){const t=v.tg[i];if(!t)return null;const e=t.e;if(e&&!e.gone){t.x=e.x+e.w/2;t.y=e.y+e.h/2;t.gy=e.y+e.h;}return {x:t.x-cam.x,y:t.y-cam.y,gy:t.gy-cam.y};}
function frontX(v,cam,d){return v.x-cam.x+v.face*d;}
function spike(x,gy,h,w,a,c1,c2){g.globalAlpha=a;g.fillStyle=c1;g.beginPath();g.moveTo(x-w,gy);g.lineTo(x,gy-h);g.lineTo(x+w,gy);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(x-w*.35,gy);g.lineTo(x,gy-h*.9);g.lineTo(x+w*.2,gy);g.closePath();g.fill();g.globalAlpha=1;}
function shake(v,key,n){if(!v.flags[key]){v.flags[key]=1;S.shake=Math.max(S.shake||0,n);}}
const dawnPos=cam=>({x:P.x+P.w/2-cam.x,y:P.y+P.h/2-cam.y});
const liveMates=()=>(typeof mates!=='undefined'?mates:[]).filter(m=>!m.down);
const matePos=(m,cam)=>({x:m.x+m.w/2-cam.x,y:m.y+m.h/2-cam.y,gy:m.y+m.h-cam.y});
/* 타오름 · 궁극기가 켜는 「새벽 피해 +%」. 발밑에서 빛 혀가 솟아 새벽 몸을 감싸고 고리로 퍼진다 */
function flareUp(v,el,cam,t0,col){const q=(el-t0)/0.9;if(q<=0||q>=1)return;const x=P.x+P.w/2-cam.x,gy=P.y+P.h-cam.y,f=1-q,up=cl(q*3,0,1);
  g.globalCompositeOperation='lighter';glow(x,gy-12,34,col,.6*f);for(let i=0;i<9;i++){const an=i/9*6.283+q*4,px=x+Math.cos(an)*13,h=(16+(i%3)*8)*up*(.6+.4*f);
    g.fillStyle=`rgba(${col},${.6*f})`;g.beginPath();g.moveTo(px-2.5,gy);g.lineTo(px+Math.sin(el*14+i)*2,gy-h);g.lineTo(px+2.5,gy);g.closePath();g.fill();}
  g.strokeStyle=`rgba(255,248,220,${f})`;g.lineWidth=2;g.beginPath();g.ellipse(x,gy,10+q*34,3+q*7,0,0,7);g.stroke();g.globalCompositeOperation='source-over';g.lineWidth=1;}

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
  g.globalCompositeOperation='source-over';g.lineWidth=1;flareUp(v,el,cam,0.3,'255,170,80');};
/* 밤바다 반딧불 · 2초 동안 반딧불 12개가 떨어진다 */
FX.firefly=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),gy=v.y-cam.y,fade=cl((v.T-el)/0.4,0,1)*cl(el/0.25,0,1);tint('8,18,40',.5*fade);
  g.globalCompositeOperation='lighter';for(let x=0;x<W;x+=4){const y=H-22+Math.sin(x*.05+el*3)*3;g.fillStyle=`rgba(60,120,190,${.25*fade})`;g.fillRect(x,R(y),4,2);}
  for(let i=0;i<40;i++){const x=(rnd()*W+Math.sin(el*1.3+i)*8)%W,y=rnd()*H*.75+Math.cos(el*1.7+i)*6,tw=.5+.5*Math.sin(el*5+i*1.7);g.fillStyle=`rgba(200,255,140,${.55*tw*fade})`;g.fillRect(R(x),R(y),2,2);}
  for(let i=0;i<12;i++){const t0=0.2+i*0.16,d=el-t0,tp=tgPos(v,i%Math.max(1,v.tg.length),cam);const tx=(tp?tp.x:frontX(v,cam,30+rnd()*220))+(rnd()-.5)*24,ty=tp?tp.y:gy-14;const sx=tx+(rnd()-.5)*120,sy=-10;
    if(d>0&&d<0.35){const q=d/0.35,ease=q*q,hx=sx+(tx-sx)*ease+Math.sin(q*12+i)*8,hy=sy+(ty-sy)*ease;for(let k=1;k<6;k++){const qq=Math.max(0,q-k*0.04),e2=qq*qq;g.fillStyle=`rgba(190,255,120,${.5*(1-k/6)})`;g.fillRect(R(sx+(tx-sx)*e2+Math.sin(qq*12+i)*8),R(sy+(ty-sy)*e2),2,2);}
      glow(hx,hy,12,'200,255,120',.9);g.fillStyle='#f6ffd0';g.fillRect(R(hx)-1,R(hy)-1,3,3);}
    else if(d>=0.35&&d<0.75){const q=(d-.35)/.4;glow(tx,ty,26*(1-q)+4,'180,255,120',.9*(1-q));const r2=rng(v.seed+i*7);for(let k=0;k<3;k++)bolt(tx,ty,tx+(r2()-.5)*44,ty+(r2()-.5)*30,4,r2,`rgba(230,255,170,${1-q})`,1,6);if(d<0.38)S.shake=Math.max(S.shake||0,2);}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;flareUp(v,el,cam,0.15,'200,255,130');};
/* 얼어붙은 새벽 바다 · 넓게(반경 200) · 2초 빙결 */
FX.iceSea=(v,el,p,cam)=>{const rnd=rng(v.seed),px=v.x-cam.x,gy=v.y-cam.y,fade=cl((v.T-el)/0.45,0,1);const sp=cl(el/0.35,0,1),r=200*sp;tint('150,210,255',.25*fade*cl(el/0.15,0,1));
  if(el<0.1)shake(v,'a',5);
  g.fillStyle=`rgba(190,230,250,${.45*fade})`;g.beginPath();g.ellipse(px,gy,r,10*sp+2,0,0,7);g.fill();g.strokeStyle=`rgba(240,252,255,${.9*fade})`;g.lineWidth=2;g.beginPath();g.ellipse(px,gy,r,10*sp+2,0,0,7);g.stroke();
  g.strokeStyle=`rgba(120,190,230,${.6*fade})`;g.lineWidth=1;for(let i=0;i<10;i++){const an=rnd()*3.14+(rnd()<.5?0:3.14);g.beginPath();g.moveTo(px,gy);let x=px,y=gy;for(let k=0;k<4;k++){x+=Math.cos(an)*r*.22+(rnd()-.5)*6;y+=Math.sin(an)*2+(rnd()-.5)*2;g.lineTo(x,y);}g.stroke();}
  if(el<0.5){const q=el/0.5;g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(220,248,255,${1-q})`;g.lineWidth=3;g.beginPath();g.arc(px,gy-20,20+q*220,0,7);g.stroke();g.globalCompositeOperation='source-over';}
  for(let i=0;i<22;i++){const d=(i/22-0.5)*2*200,x=px+d,t0=Math.abs(d)/200*0.35,q=cl((el-t0)/0.12,0,1);if(q<=0)continue;spike(x,gy,(10+rnd()*22)*q,3+rnd()*3,fade,'#a9dcf5','#ffffff');}
  /* 얼어붙은 적 · 2초 동안 얼음 덩이에 갇힌다 */
  for(let i=0;i<v.tg.length;i++){const tp=tgPos(v,i,cam);if(!tp)continue;const q=cl((el-0.3)/0.15,0,1),f=cl((2.3-el)/0.3,0,1)*fade;if(q<=0||f<=0)continue;g.globalAlpha=.55*f;g.fillStyle='#bfe7fb';g.fillRect(R(tp.x-12),R(tp.gy-26*q),24,R(26*q));g.globalAlpha=.9*f;g.strokeStyle='#ffffff';g.strokeRect(R(tp.x-12)+.5,R(tp.gy-26*q)+.5,24,R(26*q));g.fillStyle='#ffffff';g.fillRect(R(tp.x-8),R(tp.gy-22*q),3,8);g.globalAlpha=1;}
  for(let i=0;i<30;i++){const sx=(rnd()*VW()+el*20)%VW(),sy=(rnd()*VH()+el*35)%VH();g.fillStyle=`rgba(255,255,255,${.7*fade})`;g.fillRect(R(sx),R(sy),2,2);}
  g.lineWidth=1;flareUp(v,el,cam,0.2,'190,235,255');};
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
  /* 박자 · 6초 동안 렌즈가 박마다 빛을 떨군다 */
  if(el>0.6){const ph=typeof g2BeatPh==='function'?g2BeatPh():(el*2)%1,b=1-ph;g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,216,120,${(.25+.6*b)*fade})`;g.lineWidth=2;g.beginPath();g.arc(cx,ly,34+ph*30,0,7);g.stroke();
    for(const m of liveMates()){const mp=matePos(m,cam);g.strokeStyle=`rgba(255,226,140,${.35*b*fade})`;g.beginPath();g.moveTo(cx,ly+30);g.lineTo(mp.x,mp.y-12);g.stroke();}
    g.fillStyle=`rgba(255,240,190,${fade})`;const n=Math.min(6,Math.floor(el-0.6)+1);for(let i=0;i<6;i++){g.globalAlpha=(i<n?1:.25)*fade;g.fillRect(R(cx-26+i*10),R(ly+38),6,3);}g.globalAlpha=1;g.globalCompositeOperation='source-over';}
  g.lineWidth=1;flareUp(v,el,cam,0.5,'255,220,120');};
/* 해 뜨기 바로 전 · 가장 짙은 밤이 내려와 적마다 어둠이 터지고(0.45초부터), 1.25초에 지평선이 갈라지며 첫 빛이 쏟아진다 */
FX.beforeDawn=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),gy=v.y-cam.y,fade=cl((v.T-el)/0.5,0,1),dk=cl(el/0.3,0,1)*cl((1.5-el)/0.3,0,1);
  tint('4,4,26',.78*dk);
  /* 별과 가는 달 */
  for(let i=0;i<70;i++){const x=rnd()*W,y=rnd()*(gy-10),z=rnd()<.15?2:1;g.fillStyle=`rgba(225,228,255,${dk*(.35+.65*Math.abs(Math.sin(el*4+i)))})`;g.fillRect(R(x),R(y),z,z);}
  /* 위에서 드리우는 밤 장막 */
  for(let i=0;i<9;i++){const x=W*(i+.5)/9,h=(50+rnd()*60)*dk;for(const [c,o] of [['120,120,255',2],['8,6,34',0]]){g.fillStyle=`rgba(${c},${(o?.7:.95)*dk})`;g.beginPath();g.moveTo(x-W/14-o,-2);g.quadraticCurveTo(x+Math.sin(el*3+i)*6,h*.5,x+Math.sin(el*3+i)*8,h+o*1.5);g.quadraticCurveTo(x+W/20,h*.4,x+W/14+o,-2);g.closePath();g.fill();}}
  /* 적마다 어둠이 모였다가 터진다 */
  for(let i=0;i<Math.max(6,v.tg.length);i++){const t0=0.45+i*0.06,d=el-t0,rx=rnd()*W,ry=gy-20-rnd()*60;if(d<-.25||d>.75)continue;const tp=tgPos(v,i,cam);if(!tp&&v.tg.length)continue;const tx=tp?tp.x:rx,ty=tp?tp.y:ry;
    if(d<0){const q=1+d/.25;for(let k=0;k<8;k++){const an=k/8*6.283+i,r=46*(1-q)+6;g.strokeStyle=`rgba(150,150,255,${q})`;g.lineWidth=2;g.beginPath();g.moveTo(tx+Math.cos(an)*r,ty+Math.sin(an)*r);g.lineTo(tx+Math.cos(an)*(r+14*(1-q)+4),ty+Math.sin(an)*(r+14*(1-q)+4));g.stroke();}continue;}
    if(d<.05)S.shake=Math.max(S.shake||0,3);const k=d/.75,q=1-k,r=24*(1-Math.pow(1-Math.min(1,k*2),2));g.globalCompositeOperation='lighter';glow(tx,ty,r*2.4,'110,105,255',.8*q);g.globalCompositeOperation='source-over';
    for(const [c,o] of [['150,150,255',2],['8,6,32',0]]){g.fillStyle=`rgba(${c},${q})`;for(let j=0;j<10;j++){const an=j/10*6.283+i,l=r*(j%2?1.75:1.2);g.beginPath();g.moveTo(tx+Math.cos(an-.3)*r*.7,ty+Math.sin(an-.3)*r*.7);g.lineTo(tx+Math.cos(an)*(l+o*2),ty+Math.sin(an)*(l+o*2));g.lineTo(tx+Math.cos(an+.3)*r*.7,ty+Math.sin(an+.3)*r*.7);g.closePath();g.fill();}g.beginPath();g.arc(tx,ty,r*.8+o,0,7);g.fill();}
    for(let j=0;j<5;j++){g.fillStyle=`rgba(240,240,255,${q})`;g.fillRect(R(tx+Math.cos(j*2.5)*r*.5),R(ty+Math.sin(j*2.5)*r*.5),j%2?1:2,j%2?1:2);}}
  /* 지평선이 갈라지며 첫 빛 */
  if(el>1.2){const t=el-1.2,q=cl(t/0.25,0,1),a=fade*cl(t/.08,0,1);shake(v,'d',6);g.globalCompositeOperation='lighter';const hy=gy-4,gr=g.createLinearGradient(0,hy-120*q,0,hy+14);gr.addColorStop(0,'rgba(255,140,120,0)');gr.addColorStop(.6,`rgba(255,160,110,${.4*a})`);gr.addColorStop(1,`rgba(255,226,150,${.8*a})`);g.fillStyle=gr;g.fillRect(0,hy-120*q,W,120*q+14);
    const sx=dawnPos(cam).x;for(let i=0;i<13;i++){const an=-Math.PI+(i+.5)/13*Math.PI+Math.sin(t*2+i)*.03,l=300*q,w=.035+.02*(i%3);g.fillStyle=`rgba(255,226,150,${.4*a})`;g.beginPath();g.moveTo(sx,hy);g.lineTo(sx+Math.cos(an-w)*l,hy+Math.sin(an-w)*l);g.lineTo(sx+Math.cos(an+w)*l,hy+Math.sin(an+w)*l);g.closePath();g.fill();}
    g.fillStyle=`rgba(255,253,235,${a})`;const lw=W*q;g.fillRect(R(sx-lw),R(hy-1),R(lw*2),3);glow(sx,hy,70*q,'255,226,150',.8*a);g.globalCompositeOperation='source-over';}
  g.globalAlpha=1;g.lineWidth=1;flareUp(v,el,cam,1.2,'255,210,140');};
/* 바다를 건너는 바람 · 화면보다 큰 바람 날 셋이 바다를 밀고 지나간다(0.2 · 0.55 · 0.9초). 바닥엔 물마루와 물보라 */
FX.seaWind=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),gy=v.y-cam.y,f=v.face,fade=cl((v.T-el)/0.4,0,1)*cl(el/0.2,0,1);tint('10,50,64',.4*fade);
  for(let i=0;i<70;i++){const sp=520+rnd()*380,y=rnd()*H,len=26+rnd()*46;let x=(rnd()*W+el*sp)%(W+80)-40;if(f<0)x=W-x;g.strokeStyle=`rgba(215,250,242,${(.25+rnd()*.45)*fade})`;g.lineWidth=rnd()<.2?2:1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-f*len*.5,y+Math.sin(el*5+i)*5,x-f*len,y);g.stroke();}
  /* 바람 날 · 겹친 초승달 */
  const waveX=k=>{const q=(el-.2-k*.35)/.75;return q<0||q>1?null:(f>0?-60+q*(W+160):W+60-q*(W+160));};
  for(let k=0;k<3;k++){const x=waveX(k);if(x==null)continue;if(!v.flags['w'+k]){v.flags['w'+k]=1;S.shake=Math.max(S.shake||0,4);}const cy=gy-62-k*8,rr=78+k*12;
    for(let j=3;j>=0;j--){const rj=rr*(1-j*.1),c=['248,255,252','150,245,222','80,200,190','40,130,150'][j];g.fillStyle=`rgba(${c},${(.95-j*.18)*fade})`;g.beginPath();g.moveTo(x-f*(j*16+22),cy-rj);g.quadraticCurveTo(x+f*(rj*.75-j*12),cy,x-f*(j*16+22),cy+rj);g.quadraticCurveTo(x+f*(rj*.75-j*12-(14-j*2)),cy,x-f*(j*16+22),cy-rj);g.closePath();g.fill();}
    g.globalCompositeOperation='lighter';glow(x+f*10,cy,70,'120,240,215',.35*fade);g.globalCompositeOperation='source-over';
    /* 날이 지난 바닥의 물마루 */for(let j=0;j<9;j++){const xx=x-f*j*13,h=(30-j*3)*(.8+.2*Math.sin(el*20+j));g.fillStyle=`rgba(${j%2?'90,190,215':'200,245,250'},${(1-j/9)*.9*fade})`;g.beginPath();g.moveTo(xx-9,gy+3);g.quadraticCurveTo(xx-2*f,gy-h*.7,xx+f*7,gy-h);g.quadraticCurveTo(xx+f*4,gy-h*.4,xx+9,gy+3);g.closePath();g.fill();}
    for(let j=0;j<14;j++){const an=rnd()*2.4+.4,l=(rnd()*60)*(.4+.6*((el*3+j*.13)%1));g.fillStyle=`rgba(235,253,255,${.9*fade})`;g.fillRect(R(x-f*Math.cos(an)*l),R(gy-Math.sin(an)*l),2,2);}}
  /* 날이 스친 적 · 엇갈려 베인 자국 */
  for(let i=0;i<v.tg.length;i++){const tp=tgPos(v,i,cam);if(!tp)continue;for(let k=0;k<3;k++){const t0=.2+k*.35+.75*cl(((f>0?tp.x:W-tp.x)+60)/(W+160),0,1),d=(el-t0)/.3;if(d<0||d>1)continue;const l=26*Math.min(1,d*4),s=k%2?1:-1;for(const [c,w] of [['110,230,205',5],['250,255,253',2]]){g.fillStyle=`rgba(${c},${(1-d)})`;g.beginPath();g.moveTo(tp.x-l,tp.y-s*l*.7);g.lineTo(tp.x+s*w*.5,tp.y-w*.5);g.lineTo(tp.x+l,tp.y+s*l*.7);g.lineTo(tp.x-s*w*.5,tp.y+w*.5);g.closePath();g.fill();}}}
  g.lineWidth=1;flareUp(v,el,cam,0.4,'200,255,235');};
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
  g.globalAlpha=1;g.lineWidth=1;flareUp(v,el,cam,0.7,'255,210,140');};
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
  g.lineWidth=1;flareUp(v,el,cam,0.6,'255,230,170');};
/* 해거름 · 등 뒤에 낮은 해가 걸리고 새벽의 그림자가 바닥으로 길게 뻗는다(0초). 0.55초에 그림자가 접히며 적을 끌어오고 표식을 남긴다 */
FX.dusk=(v,el,p,cam)=>{const d=dawnPos(cam),W=VW(),gy=v.y-cam.y,f=v.face,fade=cl((v.T-el)/0.4,0,1),a=fade*cl(el/.2,0,1);
  tint('52,14,60',.42*a);const gr=g.createLinearGradient(0,gy-150,0,gy);gr.addColorStop(0,'rgba(255,110,80,0)');gr.addColorStop(1,`rgba(255,120,80,${.4*a})`);g.fillStyle=gr;g.fillRect(0,gy-150,W,150);
  /* 낮게 걸린 해 */
  const sx=d.x-f*70,sy=gy-34+cl(el/1.6,0,1)*14;g.save();g.beginPath();g.rect(0,0,W,gy);g.clip();g.globalCompositeOperation='lighter';glow(sx,sy,120,'255,120,70',.8*a);g.globalCompositeOperation='source-over';for(const [r,c] of [[34,'255,96,64'],[28,'255,150,80'],[19,'255,214,130']]){g.fillStyle=`rgba(${c},${a})`;g.beginPath();g.arc(sx,sy,r,0,7);g.fill();}g.beginPath();g.arc(sx,sy,34,0,7);g.clip();for(let i=0;i<4;i++){g.fillStyle=`rgba(70,20,70,${.5*a})`;g.fillRect(R(sx-36),R(sy+4+i*7),72,2+i*.5);}g.restore();
  /* 해 반대쪽 바닥으로 길게 뻗는 새벽의 그림자 · 두 다리 → 몸 → 벌린 두 팔과 손가락 → 머리 */
  const out=cl(el/.4,0,1),back=cl((el-.55)/.35,0,1),L=W*.6*(1-Math.pow(1-out,3))*(1-back*.8),sa=a*(1-cl((el-1.2)/.4,0,1));
  if(L>8&&sa>0){const X=u=>d.x+f*L*u,w=u=>Math.sin(el*8+u*8)*1.2;for(const [c,o] of [['190,115,255',1.6],['20,5,38',0]]){g.fillStyle=`rgba(${c},${sa})`;
    const shape=(...q)=>{g.beginPath();for(let k=0;k<q.length;k+=2)k?g.lineTo(X(q[k]),gy+q[k+1]+w(q[k])):g.moveTo(X(q[k]),gy+q[k+1]+w(q[k]));g.closePath();g.fill();};
    shape(0,-4-o,.48,-5-o,.48,1+o,0,-1+o);shape(0,1-o,.48,0-o,.48,6+o,0,4+o);/* 다리 */
    shape(.44,-6-o,.6,-8-o,.8,-12-o,.84,-5-o,.84,5+o,.8,12+o,.6,8+o,.44,6+o);/* 몸 */
    for(const s of [-1,1]){shape(.74,s*(6-o),.79,s*(12+o),1.0,s*(23+o),1.02,s*(18-o));for(let k=0;k<3;k++)shape(.98,s*(18+k*2)-1.5-o,1.08+k*.015,s*(14+k*7),1.0,s*(18+k*2)+1.5+o);}/* 팔·손가락 */
    g.beginPath();g.ellipse(X(.91),gy+w(.9),L*.055+o,7+o,0,0,7);g.fill();}}
  if(el<.1)shake(v,'s0',3);if(el>=.55)shake(v,'s1',6);
  /* 끌려오는 줄 → 표식 */
  for(let i=0;i<v.tg.length;i++){const tp=tgPos(v,i,cam);if(!tp)continue;const q=cl((el-.35)/.2,0,1),pull=cl((el-.55)/.4,0,1),sd=tp.x>d.x?1:-1;
    if(q>0&&pull<1){/* 그림자 손아귀 */for(const [c,o] of [['200,120,255',2],['22,6,40',0]]){g.fillStyle=`rgba(${c},${a*(1-pull)})`;for(let k=0;k<4;k++){const bx=tp.x-12+k*8,h=26*q;g.beginPath();g.moveTo(bx-3-o,tp.gy+2);g.quadraticCurveTo(bx-5-o,tp.gy-h*.6,bx+(k<2?5:-5),tp.gy-h-o);g.quadraticCurveTo(bx+2,tp.gy-h*.5,bx+3+o,tp.gy+2);g.closePath();g.fill();}}
      for(let k=0;k<3;k++){g.strokeStyle=`rgba(210,150,255,${.8*(1-pull)*pull*3})`;g.lineWidth=2;g.beginPath();g.moveTo(tp.x+sd*8,tp.y-6+k*6);g.lineTo(tp.x+sd*(20+50*(1-pull)),tp.y-6+k*6);g.stroke();}}
    if(el>.8){const m=cl((el-.8)/.15,0,1)*fade,r=6+10*(1-cl((el-.8)/.15,0,1));g.globalCompositeOperation='lighter';glow(tp.x,tp.y-24,16,'190,120,255',.7*m);g.globalCompositeOperation='source-over';g.strokeStyle=`rgba(225,180,255,${m})`;g.lineWidth=2;g.beginPath();g.arc(tp.x,tp.y-24,r,0,7);g.stroke();g.fillStyle=`rgba(255,150,100,${m})`;g.beginPath();g.arc(tp.x,tp.y-24,3,Math.PI,0);g.fill();g.fillRect(R(tp.x-5),R(tp.y-24),10,1);}}
  /* 접힐 때 안으로 모이는 고리 */
  if(back>0&&back<1){g.strokeStyle=`rgba(210,150,255,${back*fade})`;g.lineWidth=3;g.beginPath();g.ellipse(d.x,gy,W*.6*(1-back)+6,26*(1-back)+3,0,0,7);g.stroke();}
  g.lineWidth=1;flareUp(v,el,cam,0.6,'255,150,120');};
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
drawVFX=function(cam){_drawVFXUlt2(cam);for(const v of vfx){if(v.k!=='ufx2')continue;const f=FX[v.fx];if(!f)continue;const el=Math.floor((v.T-v.t)*15)/15,p=cl(el/v.T,0,1);
  g.save();try{PIX.soft(cam,PALS[v.fx],()=>f(v,el,p,cam));}catch(e){}g.restore();}};
window.G2_ULT_FX_IDS=G2_ULT_FX_IDS;window.G2_ULT_FX=FX;
})();
