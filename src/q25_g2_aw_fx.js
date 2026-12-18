/* ===== 2탄 · 새벽 각성 나머지 액티브 고유 연출 51종 (q23 궁극기 · q24 기본 스킬과 같은 틀) =====
   - 빌드 스킬 36종(9빌드 × 핵심·보조·연계·연계기): 빌드마다 「모양」(숯·반딧불·소금 물살·렌즈·먹·뼈배 바람·작은 해·매듭 실·에코)이 있고,
     스킬 판정 모양(투사·고리·기둥·튕김·소환·부채·바닥·비·한 점·여럿)에 맞춰 그 빌드의 모양으로 그린다. 연계기(파문)는 두 겹 고리 + 바닥 물결.
   - 방어 6종(원 안으로·벌어진 원·뼈배에 오르기·렌즈 껍질·같이 건너자·꺼지지 않는 해): 새벽과 동료 전원을 감싸는 각자 다른 껍질, 실제 지속 시간 동안.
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

/* ---------- 빌드마다 모양: col(빛 색) · mo(작은 조각 그리기 x,y,크기,알파,시간,i) ---------- */
const TH={
 d1b0:{col:'255,120,40',mo:(x,y,s,a,t,i)=>{g.fillStyle=`rgba(60,20,10,${a})`;g.fillRect(R(x-s),R(y-s),R(s*2),R(s*2));g.fillStyle=`rgba(255,${110+(i*37%90)},40,${a})`;g.fillRect(R(x-s*.6),R(y-s*.6),R(s*1.2)||1,R(s*1.2)||1);glow(x,y,s*3,'255,120,40',.45*a);}},
 d1b1:{col:'190,255,120',mo:(x,y,s,a,t,i)=>{const fl=.6+.4*Math.sin(t*30+i);glow(x,y,s*3.2,'190,255,120',.7*a*fl);g.fillStyle=`rgba(246,255,208,${a})`;g.fillRect(R(x)-1,R(y)-1,2,2);g.fillStyle=`rgba(220,255,240,${.5*a})`;g.fillRect(R(x-s),R(y-s*.8),R(s*.8)||1,1);g.fillRect(R(x+s*.3),R(y-s*.8),R(s*.8)||1,1);}},
 d1b2:{col:'140,210,255',mo:(x,y,s,a,t,i)=>{g.fillStyle=`rgba(120,200,250,${.8*a})`;g.beginPath();g.moveTo(x,y-s*1.4);g.lineTo(x+s,y+s*.4);g.lineTo(x-s,y+s*.4);g.closePath();g.fill();g.fillStyle=`rgba(240,252,255,${a})`;g.fillRect(R(x-s*.3),R(y-s*.6),2,2);}},
 d2b0:{col:'255,226,140',mo:(x,y,s,a,t,i)=>{glow(x,y,s*3,'255,226,140',.6*a);g.fillStyle=`rgba(255,250,220,${a})`;g.fillRect(R(x-s*1.4),R(y)-1,R(s*2.8),2);g.fillRect(R(x)-1,R(y-s*1.4),2,R(s*2.8));}},
 d2b1:{col:'70,60,140',mo:(x,y,s,a,t,i)=>{g.fillStyle=`rgba(21,18,42,${.9*a})`;g.beginPath();g.arc(x,y,s*1.2,0,7);g.fill();g.beginPath();g.arc(x+s,y+s*.6,s*.45,0,7);g.fill();g.fillStyle=`rgba(80,70,150,${a})`;g.fillRect(R(x-s*.5),R(y-s*.5),2,2);}},
 d2b2:{col:'210,255,240',mo:(x,y,s,a,t,i)=>{g.strokeStyle=`rgba(220,255,245,${.85*a})`;g.lineWidth=1.5;g.beginPath();g.arc(x,y,s*1.6,Math.PI*.9+t*6,Math.PI*1.9+t*6);g.stroke();g.lineWidth=1;}},
 d3b0:{col:'255,200,100',mo:(x,y,s,a,t,i)=>{glow(x,y,s*3.4,'255,200,100',.6*a);g.fillStyle=`rgba(255,246,210,${a})`;g.beginPath();g.arc(x,y,s*.9,0,7);g.fill();g.fillStyle=`rgba(255,210,120,${a})`;for(let k=0;k<4;k++){const an=k*1.57+t*4;g.fillRect(R(x+Math.cos(an)*s*1.8)-1,R(y+Math.sin(an)*s*1.8)-1,2,2);}}},
 d3b1:{col:'255,232,170',mo:(x,y,s,a,t,i)=>{g.strokeStyle=`rgba(255,236,180,${a})`;g.lineWidth=1.5;g.beginPath();g.ellipse(x,y,s*1.4,s*.6,t*5+i,0,7);g.stroke();g.beginPath();g.ellipse(x,y,s*1.4,s*.6,t*5+i+1.57,0,7);g.stroke();g.lineWidth=1;}},
 d3b2:{col:'190,130,255',mo:(x,y,s,a,t,i)=>{g.fillStyle=`rgba(40,16,64,${.9*a})`;g.fillRect(R(x-s),R(y-s*.4),R(s*2),R(s*1.4));for(let f=0;f<4;f++)g.fillRect(R(x-s+f*s*.55),R(y-s*1.2),1,R(s*.8));g.fillStyle=`rgba(200,150,255,${a})`;g.fillRect(R(x-s*.2),R(y),2,2);glow(x,y,s*2.4,'170,100,255',.35*a);}}};

/* ---------- 판정 모양마다 그리기: v.d = AWP 값(len·r·n·dur·tick·w·dist) ---------- */
const SHAPE={};
SHAPE.proj=(v,el,cam,th)=>{const d=dawnPos(cam),len=v.d.len||200,q=cl(el/0.22,0,1),hx=d.x+v.face*len*q,y=d.y-2+(v.d.h?0:0),fade=cl((v.T-el)/0.25,0,1);
  for(let i=0;i<10;i++){const k=q-i*0.06;if(k<=0)continue;th.mo(d.x+v.face*len*k,y+Math.sin(k*14+i)*3,3-i*0.2,fade*(1-i/10),el,i);}
  if(q>=1){const k=cl((el-0.22)/0.3,0,1);for(let i=0;i<8;i++){const an=i/8*6.283;th.mo(hx+Math.cos(an)*k*22,y+Math.sin(an)*k*12,2.5,(1-k)*fade,el,i);}}
  else{g.globalCompositeOperation='lighter';glow(hx,y,14,th.col,.8);g.globalCompositeOperation='source-over';}
  /* 연계(창): 긴 날 하나가 앞장선다 · 끌어오는 실(d.pull): 새벽 손에서 머리까지 실이 이어지고 끝나면 감긴다 */
  if(/_act2$/.test(v.sid)&&q<1){g.strokeStyle=`rgba(${th.col},.9)`;g.lineWidth=4;g.beginPath();g.moveTo(hx-v.face*36,y);g.lineTo(hx,y);g.stroke();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.5;g.beginPath();g.moveTo(hx-v.face*30,y);g.lineTo(hx+v.face*4,y);g.stroke();}
  if(v.d.pull){const back=cl((el-0.22)/0.25,0,1),ex=q<1?hx:d.x+v.face*len*(1-back);g.strokeStyle=`rgba(${th.col},${.8*fade})`;g.lineWidth=1.5;g.beginPath();g.moveTo(d.x+v.face*6,d.y-4);g.quadraticCurveTo((d.x+ex)/2,y+10,ex,y);g.stroke();}
  g.lineWidth=1;};
SHAPE.nova=(v,el,cam,th)=>{const d=dawnPos(cam),r=v.d.r||110,q=cl(el/0.35,0,1),fade=cl((v.T-el)/0.25,0,1),n=v.combo?20:14;
  for(let ring=0;ring<(v.combo?2:1);ring++){const qq=cl((el-ring*0.15)/0.35,0,1);if(qq<=0||qq>=1&&ring)continue;const rr=8+(r-8)*qq;
    for(let i=0;i<n;i++){const an=i/n*6.283+ring*.2+el*.8;th.mo(d.x+Math.cos(an)*rr,d.y+Math.sin(an)*rr*.55,3,(1-qq*.6)*fade,el,i);}
    g.strokeStyle=`rgba(${th.col},${.5*(1-qq)*fade})`;g.lineWidth=2;g.beginPath();g.ellipse(d.x,d.y,rr,rr*.55,0,0,7);g.stroke();}
  if(v.combo){/* 파문 · 바닥 물결 */const k=cl(el/0.6,0,1);g.strokeStyle=`rgba(${th.col},${.7*(1-k)})`;g.lineWidth=2;for(let j=0;j<3;j++){g.beginPath();g.ellipse(d.x,d.gy,10+k*r*(1-j*.2),3+j,0,0,7);g.stroke();}if(el<0.1)shake(v,'c',3);}
  g.lineWidth=1;};
SHAPE.pillar=(v,el,cam,th)=>{const d=dawnPos(cam),x=d.x+v.face*(v.d.dist||150),gy=d.gy,w=(v.d.w||80)*.35,rise=cl(el/0.15,0,1),fade=cl((v.T-el)/0.3,0,1);if(el<0.1)shake(v,'a',3);
  g.globalCompositeOperation='lighter';glow(x,gy-40,w*2,th.col,.35*fade);g.fillStyle=`rgba(${th.col},${.3*fade})`;g.fillRect(R(x-w*.5),R(gy-130*rise),R(w),R(130*rise));g.globalCompositeOperation='source-over';
  for(let i=0;i<18;i++){const life=(el*1.6+i/18)%1;th.mo(x+Math.sin(i*2.1+el*4)*w*.6,gy-life*130*rise,2.5+(i%3),fade*(1-life*.7),el,i);}
  const k=cl(el/0.5,0,1);g.strokeStyle=`rgba(${th.col},${(1-k)*fade})`;g.lineWidth=2;g.beginPath();g.ellipse(x,gy,w+k*w*1.5,4,0,0,7);g.stroke();g.lineWidth=1;};
SHAPE.chain=(v,el,cam,th)=>{const d=dawnPos(cam),fade=cl((v.T-el)/0.3,0,1);let prev={x:d.x+v.face*8,y:d.y-4};const n=Math.min(v.tg.length,(v.d.n||4)+2);
  for(let i=0;i<n;i++){const tp=tgPos(v,i,cam);if(!tp)break;const q=cl((el-i*0.07)/0.08,0,1);if(q<=0)break;const ex=prev.x+(tp.x-prev.x)*q,ey=prev.y+(tp.y-prev.y)*q;
    const r2=rng(v.seed+i);g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(${th.col},${.8*fade})`;g.lineWidth=1.5;g.beginPath();g.moveTo(prev.x,prev.y);for(let k=1;k<5;k++){const t=k/5;g.lineTo(prev.x+(ex-prev.x)*t+(r2()-.5)*10,prev.y+(ey-prev.y)*t+(r2()-.5)*10);}g.lineTo(ex,ey);g.stroke();g.globalCompositeOperation='source-over';
    for(let k=1;k<4;k++)th.mo(prev.x+(ex-prev.x)*k/4,prev.y+(ey-prev.y)*k/4,2,fade*.8,el,k+i);if(q>=1)th.mo(tp.x,tp.y,4,fade*cl(1-(el-i*0.07-0.08)/0.4,0,1),el,i);prev={x:tp.x,y:tp.y};}g.lineWidth=1;};
SHAPE.summon=(v,el,cam,th)=>{const d=dawnPos(cam),fade=cl((v.T-el)/0.4,0,1)*cl(el/0.25,0,1),tick=v.d.tick||0.5;
  for(let i=0;i<7;i++){const an=el*3+i/7*6.283;th.mo(d.x+Math.cos(an)*22,d.y-8+Math.sin(an)*9,2.5,fade,el,i);}
  const ph=(el%tick)/tick;if(ph<0.5){const tp=tgPos(v,Math.floor(el/tick)%Math.max(1,v.tg.length),cam);if(tp){const k=ph/0.5;th.mo(d.x+(tp.x-d.x)*k,d.y-8+(tp.y-d.y+8)*k-Math.sin(k*3.14)*24,3.5,fade,el,1);if(k>0.8)th.mo(tp.x,tp.y,5,fade*(1-k)*5,el,2);}}};
SHAPE.fan=(v,el,cam,th)=>{const d=dawnPos(cam),n=v.d.n||5,q=cl(el/0.25,0,1),fade=cl((v.T-el)/0.25,0,1);for(let i=0;i<n;i++){const an=(-30+60*i/(n-1))*Math.PI/180;
  for(let j=0;j<4;j++){const k=q-j*0.08;if(k<=0)continue;th.mo(d.x+v.face*Math.cos(an)*200*k,d.y+Math.sin(an)*200*k,3-j*.5,fade*(1-j/4),el,i+j);}}};
SHAPE.field=(v,el,cam,th)=>{const d=dawnPos(cam),w=v.d.w||160,x0=d.x+v.face*(w/2+10),gy=d.gy,fade=cl((v.T-el)/0.4,0,1)*cl(el/0.25,0,1),tick=v.d.tick||0.5,pulse=1-((el%tick)/tick);
  g.globalCompositeOperation='lighter';g.fillStyle=`rgba(${th.col},${(.15+.15*pulse)*fade})`;g.beginPath();g.ellipse(x0,gy,w/2,8,0,0,7);g.fill();g.globalCompositeOperation='source-over';
  g.strokeStyle=`rgba(${th.col},${.6*fade})`;g.lineWidth=1.5;g.beginPath();g.ellipse(x0,gy,w/2,8,0,0,7);g.stroke();
  if(v.d.pull){for(let i=0;i<14;i++){const an=el*6+i/14*6.283,r=(1-((el*.8+i/14)%1))*w/2;th.mo(x0+Math.cos(an)*r,gy-10+Math.sin(an)*r*.2-i,2.5,fade,el,i);}}
  else for(let i=0;i<16;i++){const life=(el*.9+i/16)%1;th.mo(x0+((i*37%100)/100-.5)*w,gy-3-life*40,2.5,fade*(1-life)*(.6+.4*pulse),el,i);}g.lineWidth=1;};
SHAPE.rain=(v,el,cam,th)=>{const d=dawnPos(cam),n=v.d.n||8,dur=v.d.dur||1.2,r=rng(v.seed),fade=cl((v.T-el)/0.3,0,1);for(let i=0;i<n;i++){const t0=r()*dur,x=d.x+v.face*(30+r()*210),gy=d.gy,dd=el-t0;
  if(dd>0&&dd<0.25){const q=dd/0.25;for(let j=0;j<4;j++)th.mo(x,-10+(gy+10)*Math.max(0,q-j*.06),3-j*.5,fade*(1-j/4),el,i+j);}else if(dd>=0.25&&dd<0.6){const k=(dd-.25)/.35;for(let j=0;j<6;j++){const an=Math.PI+j/5*Math.PI;th.mo(x+Math.cos(an)*k*16,gy-2+Math.sin(an)*k*10,2,(1-k)*fade,el,j);}}}};
SHAPE.nearest=(v,el,cam,th)=>{const d=dawnPos(cam),tp=tgPos(v,0,cam)||{x:d.x+v.face*120,y:d.y-6},fade=cl((v.T-el)/0.3,0,1),q=cl(el/0.22,0,1);
  if(q<1){const x=d.x+(tp.x-d.x)*q,y=d.y-10+(tp.y-d.y+10)*q-Math.sin(q*3.14)*40;th.mo(x,y,5,1,el,0);for(let j=1;j<5;j++){const k=Math.max(0,q-j*.07);th.mo(d.x+(tp.x-d.x)*k,d.y-10+(tp.y-d.y+10)*k-Math.sin(k*3.14)*40,4-j*.6,(1-j/5),el,j);}}
  else{shake(v,'a',3);const k=cl((el-0.22)/0.4,0,1),sp=v.d.splash||50;g.strokeStyle=`rgba(${th.col},${(1-k)*fade})`;g.lineWidth=2;g.beginPath();g.arc(tp.x,tp.y,6+k*sp,0,7);g.stroke();g.lineWidth=1;for(let i=0;i<10;i++){const an=i/10*6.283;th.mo(tp.x+Math.cos(an)*k*sp,tp.y+Math.sin(an)*k*sp*.6,3,(1-k)*fade,el,i);}}};
SHAPE.multi=(v,el,cam,th)=>{const d=dawnPos(cam),n=Math.min(v.tg.length,v.d.n||6),fade=cl((v.T-el)/0.3,0,1);for(let i=0;i<n;i++){const tp=tgPos(v,i,cam);if(!tp)continue;const dd=el-i*0.06;if(dd<0)continue;
  const q=cl(dd/0.15,0,1);if(q<1){th.mo(d.x+(tp.x-d.x)*q,d.y-60+(tp.y-d.y+60)*q,4,1,el,i);}else{const k=cl((dd-.15)/.35,0,1);g.strokeStyle=`rgba(${th.col},${(1-k)*fade})`;g.lineWidth=1.5;g.beginPath();g.moveTo(d.x,d.y-60);g.lineTo(tp.x,tp.y);g.stroke();th.mo(tp.x,tp.y,5*(1-k)+2,(1-k)*fade,el,i);}}
  const k=cl(el/0.3,0,1);th.mo(d.x,d.y-60,5,(1-k*.5)*fade,el,0);g.lineWidth=1;};
const SDUR={proj:0.55,nova:0.6,pillar:0.75,chain:0.9,fan:0.5,nearest:0.65,multi:0.85};

/* ---------- 방어 6종 · 새벽과 동료를 감싸는 껍질 (실제 지속 시간 d.dur) ---------- */
function eachBody(cam,fn){fn(dawnPos(cam),-1);liveM().forEach((m,i)=>fn(mPos(m,cam),i));}
const AURA={
 d1d_in:(v,el,cam,a)=>{/* 원 안으로 · 숯 원이 발밑에 그려지고 모두 그 안으로 */eachBody(cam,(p,i)=>{const k=cl((el-0.1*(i+1))/0.3,0,1);g.strokeStyle=`rgba(255,150,60,${.75*a*k})`;g.lineWidth=2;g.beginPath();g.ellipse(p.x,p.gy,14,4,0,0,6.283*k);g.stroke();
   for(let j=0;j<4;j++){const an=el*2+j*1.57;g.fillStyle=`rgba(255,${140+j*20},60,${a*k})`;g.fillRect(R(p.x+Math.cos(an)*14)-1,R(p.gy+Math.sin(an)*4)-2,2,2);}});
   const d=dawnPos(cam),q=cl(el/0.4,0,1);g.strokeStyle=`rgba(255,170,80,${(1-q)*a})`;g.lineWidth=3;g.beginPath();g.ellipse(d.x,d.gy,20+q*120,4+q*8,0,0,7);g.stroke();},
 d1d_open:(v,el,cam,a)=>{/* 벌어진 원 · 끝이 벌어진 불 원이 둘레를 돌며 1초마다 불꽃 */const d=dawnPos(cam),r=v.d.r||120,tick=1-(el%1);g.strokeStyle=`rgba(255,120,40,${.65*a})`;g.lineWidth=4;g.beginPath();g.arc(d.x,d.y,r*.55,el*1.2,el*1.2+5.6);g.stroke();
   g.strokeStyle=`rgba(255,220,130,${.8*a})`;g.lineWidth=1.5;g.beginPath();g.arc(d.x,d.y,r*.55,el*1.2,el*1.2+5.6);g.stroke();g.globalCompositeOperation='lighter';glow(d.x,d.y,r*.6,'255,120,40',.2*a*tick);g.globalCompositeOperation='source-over';
   if(tick>0.75){const k=(1-tick)*4;g.strokeStyle=`rgba(255,180,90,${(1-k)*a})`;g.lineWidth=2;g.beginPath();g.arc(d.x,d.y,r*.55+k*r*.45,0,7);g.stroke();}
   eachBody(cam,(p,i)=>{if(i<0)return;g.strokeStyle=`rgba(255,160,70,${.5*a})`;g.lineWidth=1.5;g.beginPath();g.arc(p.x,p.y,13,el*2,el*2+5.2);g.stroke();});},
 d2d_board:(v,el,cam,a)=>{/* 뼈배에 오르기 · 발밑에 뼈배 갑판, 둘레를 늑재가 감싼다 */eachBody(cam,(p,i)=>{const k=cl((el-0.08*(i+1))/0.25,0,1),bob=Math.sin(el*3+i)*1.5;g.globalAlpha=.85*a*k;g.fillStyle='#e8e0cc';g.beginPath();g.moveTo(p.x-16,p.gy+bob);g.quadraticCurveTo(p.x,p.gy+8+bob,p.x+16,p.gy+bob);g.lineTo(p.x+13,p.gy+3+bob);g.lineTo(p.x-13,p.gy+3+bob);g.closePath();g.fill();
   g.strokeStyle='#e8e0cc';g.lineWidth=1.5;for(const s of [-1,1])for(let j=0;j<3;j++){g.beginPath();g.moveTo(p.x+s*(12-j*3),p.gy+bob);g.quadraticCurveTo(p.x+s*(16-j*3),p.gy-12,p.x+s*(10-j*3),p.gy-22+j*2);g.stroke();}g.globalAlpha=1;});},
 d2d_lens:(v,el,cam,a)=>{/* 렌즈 껍질 · 둥근 유리 껍질에 빛이 돌고 1초마다 번쩍 */const tick=1-(el%1);eachBody(cam,(p,i)=>{const r=i<0?20:15;g.fillStyle=`rgba(210,240,255,${.12*a})`;g.beginPath();g.arc(p.x,p.y,r,0,7);g.fill();g.strokeStyle=`rgba(232,192,112,${.8*a})`;g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,r,0,7);g.stroke();
   g.fillStyle=`rgba(255,255,255,${.7*a})`;const an=el*2.5+i;g.fillRect(R(p.x+Math.cos(an)*r*.6)-1,R(p.y+Math.sin(an)*r*.6)-1,3,3);if(tick>0.8){g.globalCompositeOperation='lighter';glow(p.x,p.y,r*2,'255,226,140',(tick-.8)*4*a);g.globalCompositeOperation='source-over';}});
   if(tick>0.75){const d=dawnPos(cam),k=(1-tick)*4,r=v.d.r||130;g.strokeStyle=`rgba(255,226,140,${(1-k)*a})`;g.lineWidth=2;g.beginPath();g.arc(d.x,d.y,20+k*(r-20),0,7);g.stroke();}},
 d3d_cross:(v,el,cam,a)=>{/* 같이 건너자 · 모두의 손이 물결 띠로 이어진다 */const pts=[];eachBody(cam,p=>pts.push(p));pts.sort((p,q)=>p.x-q.x);g.strokeStyle=`rgba(140,210,255,${.6*a})`;g.lineWidth=3;g.beginPath();pts.forEach((p,i)=>{const y=p.y+2+Math.sin(el*4+i)*2;i?g.lineTo(p.x,y):g.moveTo(p.x,y);});g.stroke();
   g.strokeStyle=`rgba(235,250,255,${.8*a})`;g.lineWidth=1;g.stroke();pts.forEach((p,i)=>{for(let j=0;j<3;j++){const yy=p.gy-2+Math.sin(el*5+j+i)*1.5;g.fillStyle=`rgba(120,200,250,${.6*a})`;g.fillRect(R(p.x-10+j*7),R(yy),5,2);}});},
 d3d_never:(v,el,cam,a)=>{/* 꺼지지 않는 해 · 새벽 머리 위의 해가 모두에게 빛을 내려 준다 */const d=dawnPos(cam),sx=d.x,sy=d.y-48+Math.sin(el*2)*2,tick=1-(el%1);g.globalCompositeOperation='lighter';glow(sx,sy,26+6*tick,'255,200,100',.75*a);g.fillStyle=`rgba(255,246,210,${a})`;g.beginPath();g.arc(sx,sy,7,0,7);g.fill();
   for(let k=0;k<10;k++){const an=k/10*6.283+el;g.fillStyle=`rgba(255,220,130,${.8*a})`;g.fillRect(R(sx+Math.cos(an)*12)-1,R(sy+Math.sin(an)*12)-1,2,2);}
   eachBody(cam,(p,i)=>{if(i<0)return;g.fillStyle=`rgba(255,220,130,${.16*a})`;g.beginPath();g.moveTo(sx-3,sy);g.lineTo(p.x-10,p.gy);g.lineTo(p.x+10,p.gy);g.lineTo(sx+3,sy);g.closePath();g.fill();});
   if(tick>0.75){const k=(1-tick)*4,r=v.d.r||120;g.strokeStyle=`rgba(255,210,120,${(1-k)*a})`;g.lineWidth=2;g.beginPath();g.arc(d.x,d.y,20+k*(r-20),0,7);g.stroke();}g.globalCompositeOperation='source-over';}};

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
function drawOne(v,cam){const el=v.T-v.t;if(v.kind==='shape')SHAPE[v.f](v,el,cam,TH[v.th]);
  else if(v.kind==='aura'){const a=cl(el/0.3,0,1)*cl((v.T-el)/0.4,0,1);AURA[v.sid](v,el,cam,a);}
  else{const a=cl((v.T-el)/0.3,0,1);DMF[v.sid].f(v,el,cam,a);}g.lineWidth=1;g.globalAlpha=1;g.globalCompositeOperation='source-over';}
const _dv=drawVFX;drawVFX=function(cam){_dv(cam);for(const v of vfx){if(v.k!=='afx2')continue;g.save();try{drawOne(v,cam);}catch(e){}g.restore();}};
window.G2_AW_FX_IDS=G2_AW_FX_IDS;window.G2_AW_FX={draw:drawOne,plan,spawn};
})();
