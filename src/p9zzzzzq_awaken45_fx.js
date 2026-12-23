/* ===== 4차 · 5차 각성 연출과 소리 =====
   조합기 36가지는 「원소 무늬 8가지 × 떨어지는 모양 7가지」로 그린다: 두 원소가 양옆에서 말려 들어와 부딪히고(0.15초), 그 자리에서 모양대로 터진다.
   소리도 같은 짜임: 앞 원소의 시작음 → 뒤 원소의 맞는 음, 모양마다 박자가 다르다. */
AW45.initFx=function(){
const TAU=6.2832,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),rgb=k=>(EL[k]||EL.sun).rgb,C1=k=>(EL[k]||EL.sun).c[1],C0=k=>(EL[k]||EL.sun).c[0];
function rng(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function glow(x,y,r,k,a){if(a<=0||r<=0)return;const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(${rgb(k)},${a})`);G.addColorStop(1,`rgba(${rgb(k)},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,r*2,r*2);}
/* 원소 무늬. s = 크기, sp = 돌림 */
const MOTIF={
 fire(s,t){for(const [w,c] of [[1,'#ff7a28'],[.55,'#ffe08a']]){g.fillStyle=c;g.beginPath();g.moveTo(-s*w,s*.6);g.quadraticCurveTo(-s*w*.9,-s*.3,Math.sin(t*14)*s*.3,-s*1.5*w);g.quadraticCurveTo(s*w,-s*.2,s*w,s*.6);g.closePath();g.fill();}},
 frost(s){g.strokeStyle='#dff8ff';g.lineWidth=1.4;for(let i=0;i<3;i++){const a=i*1.047;g.beginPath();g.moveTo(-Math.cos(a)*s*1.2,-Math.sin(a)*s*1.2);g.lineTo(Math.cos(a)*s*1.2,Math.sin(a)*s*1.2);g.stroke();}g.fillStyle='#7ad4f0';g.beginPath();g.moveTo(0,-s*.7);g.lineTo(s*.5,0);g.lineTo(0,s*.7);g.lineTo(-s*.5,0);g.fill();},
 shock(s,t){g.strokeStyle='#fffbd0';g.lineWidth=2;const j=Math.sin(t*40)*s*.2;g.beginPath();g.moveTo(s*.4,-s*1.4);g.lineTo(-s*.3+j,-s*.1);g.lineTo(s*.35-j,-s*.1);g.lineTo(-s*.4,s*1.4);g.stroke();},
 ink(s,t){g.fillStyle='#2a1f50';g.strokeStyle='#a898e8';g.lineWidth=1.2;g.beginPath();for(let i=0;i<=16;i++){const a=i/16*TAU,r=s*(1+.22*Math.sin(a*3+t*6));i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(r,0);}g.closePath();g.fill();g.stroke();},
 wind(s){g.strokeStyle='#c8fff0';g.lineWidth=1.6;for(let i=0;i<2;i++){g.beginPath();g.arc(0,0,s*(.7+i*.5),-.4+i,2.2+i);g.stroke();}},
 bind(s){g.strokeStyle='#e8eef4';g.lineWidth=1.8;g.beginPath();g.ellipse(-s*.5,0,s*.75,s*.45,0,0,TAU);g.stroke();g.beginPath();g.ellipse(s*.5,0,s*.75,s*.45,0,0,TAU);g.stroke();},
 sun(s,t){g.strokeStyle='#ffd860';g.lineWidth=1.5;for(let i=0;i<8;i++){const a=i*.785+t*2;g.beginPath();g.moveTo(Math.cos(a)*s*.9,Math.sin(a)*s*.9);g.lineTo(Math.cos(a)*s*1.5,Math.sin(a)*s*1.5);g.stroke();}g.fillStyle='#fff6c8';g.beginPath();g.arc(0,0,s*.7,0,TAU);g.fill();},
 water(s){g.fillStyle='#5ab0ec';g.beginPath();g.moveTo(0,-s*1.3);g.quadraticCurveTo(s,s*.2,0,s*.9);g.quadraticCurveTo(-s,s*.2,0,-s*1.3);g.fill();g.fillStyle='#dff4ff';g.fillRect(-s*.35,-s*.1,s*.3,s*.4);}};
function motif(k,x,y,s,t,a,rot){if(a<=0)return;g.save();g.globalAlpha=cl(a,0,1);g.translate(x,y);if(rot)g.rotate(rot);(MOTIF[k]||MOTIF.sun)(s,t);g.restore();}
/* 원소마다 다른 이음줄 */
function link(k,x0,y0,x1,y1,rnd,a,w){g.globalAlpha=a;g.strokeStyle=C0(k);g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);const n=k==='shock'?7:k==='bind'?1:5;for(let i=1;i<n;i++){const t=i/n,j=(k==='shock'?rnd()-.5:Math.sin(t*9)*.5)*14;g.lineTo(x0+(x1-x0)*t,y0+(y1-y0)*t+j);}g.lineTo(x1,y1);g.stroke();if(k==='bind'){const d=Math.hypot(x1-x0,y1-y0),m=Math.max(1,Math.floor(d/9)),an=Math.atan2(y1-y0,x1-x0);for(let i=0;i<m;i++){const t=(i+.5)/m;g.save();g.translate(x0+(x1-x0)*t,y0+(y1-y0)*t);g.rotate(an+(i%2?1.57:0));g.beginPath();g.ellipse(0,0,4,2.2,0,0,TAU);g.stroke();g.restore();}}g.globalAlpha=1;}
const pos=(v,i,cam)=>{const t=v.at[i];if(!t)return null;if(t.e&&!t.e.gone){t.x=t.e.x+t.e.w/2;t.y=t.e.y+t.e.h/2;}return {x:t.x-cam.x,y:t.y-cam.y};};
const snap=L=>(L||[]).slice(0,10).map(e=>({e,x:e.x+e.w/2,y:e.y+e.h/2}));

/* ---------- 조합기: 모양 7가지 ---------- */
const MEET=.15,SHAPE={
 nova(v,q,x,y,gy,rnd,t){const r=v.q.r*(1-Math.pow(1-q,3)),f=1-q;for(const [k,o,w] of [[v.a,0,5],[v.b,-9,3]]){g.globalAlpha=f;g.strokeStyle=C1(k);g.lineWidth=w*f+1;g.beginPath();g.arc(x,y,Math.max(1,r+o),0,TAU);g.stroke();}
  for(let i=0;i<14;i++){const an=i/14*TAU+q*.9,k=i%2?v.a:v.b;motif(k,x+Math.cos(an)*r*.86,y+Math.sin(an)*r*.86,6+rnd()*3,t,f*1.4,an+1.57);}glow(x,y,r*.7+20,v.b,.6*f);},
 pillar(v,q,x,y,gy,rnd,t){const f=1-q,w=v.q.w*(.35+.65*cl(q*5,0,1)),h=190*cl(q*6,0,1);for(const [k,s] of [[v.a,1],[v.b,.5]]){const G=g.createLinearGradient(x-w*s,0,x+w*s,0);G.addColorStop(0,`rgba(${rgb(k)},0)`);G.addColorStop(.5,`rgba(${rgb(k)},${.75*f})`);G.addColorStop(1,`rgba(${rgb(k)},0)`);g.fillStyle=G;g.fillRect(x-w*s,gy-h,w*2*s,h);}
  g.fillStyle=`rgba(255,255,245,${f})`;g.fillRect(x-5*f,gy-h,10*f,h);for(let i=0;i<16;i++){const z=(i/16+q*.9)%1,an=z*9+i*3.14;motif(i%2?v.a:v.b,x+Math.cos(an)*w*.5,gy-z*170,6,t,f*1.3);}
  g.strokeStyle=C1(v.b);g.globalAlpha=f;g.lineWidth=3;g.beginPath();g.ellipse(x,gy,w*(.5+q*.6),8+q*6,0,0,TAU);g.stroke();},
 multi(v,q,x,y,gy,rnd,t,cam,el){v.at.forEach((_,i)=>{const p=pos(v,i,cam),z=cl((el-MEET-i*.06)/.34,0,1);if(!p||z<=0||z>=1)return;const f=1-z,d=cl(z*4,0,1),sx=p.x+(i%2?60:-60)*(1-d),sy=p.y-90*(1-d);link(v.a,sx,sy,p.x,p.y,rnd,f,2.5);if(d>=1){glow(p.x,p.y,34,v.b,.8*f);for(let k=0;k<5;k++){const an=k*1.257+i;motif(v.b,p.x+Math.cos(an)*z*26,p.y+Math.sin(an)*z*26,5,t,f*1.5,an);}}else motif(v.a,sx,sy,8,t,1);});},
 chain(v,q,x,y,gy,rnd,t,cam,el){let pr={x,y};v.at.forEach((_,i)=>{const p=pos(v,i,cam),z=cl((el-MEET-i*.06)/.5,0,1);if(!p)return;if(z>0&&z<1){const f=1-z;link(v.a,pr.x,pr.y,p.x,p.y,rnd,f,4);link(v.b,pr.x,pr.y,p.x,p.y,rnd,f,1.8);glow(p.x,p.y,26,i%2?v.a:v.b,.8*f);motif(i%2?v.a:v.b,p.x,p.y,8+z*5,t,f*1.4,z*3);}pr=p;});},
 screen(v,q,x,y,gy,rnd,t){const W=g.canvas.width,H=g.canvas.height,f=1-q,sp=q*W;g.fillStyle=`rgba(${rgb(v.b)},${.22*f})`;g.fillRect(0,0,W,H);
  for(const d of [-1,1])for(let j=0;j<9;j++){const yy=H*(j+.5)/9,xx=x+d*(sp+Math.sin(j*1.3+t*5)*16);glow(xx,yy,40,v.a,.55*f);motif(j%2?v.a:v.b,xx,yy,9,t,f*1.6,d*q);link(v.b,xx-d*46,yy,xx,yy,rnd,f*.8,2);}
  for(let i=0;i<22;i++)motif(i%2?v.a:v.b,rnd()*W,H*(.1+rnd()*.85)-q*24,4+rnd()*4,t,f*(Math.abs(rnd()*W-x)<sp?1.2:.5));},
 field(v,q,x,y,gy,rnd,t,cam,el){const w=v.q.w/2,a=cl((el-MEET)/.3,0,1)*cl((v.T-el)/.5,0,1),tick=((el-.1)%.5)/.5,pu=1-tick;g.save();g.translate(x,gy);g.scale(1,.2);const G=g.createRadialGradient(0,0,0,0,0,w);G.addColorStop(0,`rgba(${rgb(v.b)},${.75*a})`);G.addColorStop(.7,`rgba(${rgb(v.a)},${.5*a})`);G.addColorStop(1,`rgba(${rgb(v.a)},0)`);g.fillStyle=G;g.beginPath();g.arc(0,0,w,0,TAU);g.fill();g.strokeStyle=`rgba(255,255,255,${.5*a*pu})`;g.lineWidth=6;g.beginPath();g.arc(0,0,w*(.3+tick*.7),0,TAU);g.stroke();g.restore();
  for(let i=0;i<20;i++){const u0=rnd(),z=(el*(.5+rnd()*.5)+u0)%1,xx=x+(rnd()-.5)*w*1.8+Math.sin(t*3+i)*4;motif(i%2?v.a:v.b,xx,gy-4-z*84*(.7+pu*.4),6+rnd()*5,t,a*(1-z)*1.6);}},
 rain(v,q,x,y,gy,rnd,t,cam,el){const a=cl(el/.25,0,1)*cl((v.T-el)/.4,0,1),w=v.q.w+30;for(let i=0;i<9;i++){const xx=x-w+i*w*2/8+Math.sin(t*2+i)*5,yy=gy-150+Math.cos(i*2.1)*7;glow(xx,yy,30,i%2?v.a:v.b,.5*a);g.fillStyle=`rgba(40,36,60,${.5*a})`;g.beginPath();g.ellipse(xx,yy,20,9,0,0,TAU);g.fill();}}};
const FX={
 mix(v,el,cam){const x=v.x-cam.x,y=v.y-cam.y,gy=v.gy-cam.y,rnd=rng(v.seed),t=S.time;
  if(el<MEET+.08){const z=cl(el/MEET,0,1);for(const [k,s] of [[v.a,1],[v.b,-1]]){const an=(1-z)*4*s,r=(1-z)*70,xx=x+Math.cos(an)*r*s,yy=y+Math.sin(an)*r-(1-z)*20;glow(xx,yy,26,k,.8);motif(k,xx,yy,11,t,1,an);}if(z>=1){glow(x,y,60,v.a,1);glow(x,y,34,v.b,1);}}
  if(el>MEET||v.q.f==='field'||v.q.f==='rain'){const q=cl((el-MEET)/(v.T-MEET),0,.999);SHAPE[v.q.f](v,q,x,y,gy,rnd,t,cam,el);}},
 drop(v,el,cam){const x=v.x-cam.x,gy=v.gy-cam.y,z=el/v.T,k=v.i%2?v.b:v.a,o=v.i%2?v.a:v.b,t=S.time;if(z<.4){const yy=gy-150*(1-z/.4);link(k,x,yy-26,x,yy,rng(v.seed),.9,3);motif(k,x,yy,9,t,1);}else{const q=(z-.4)/.6,f=1-q;glow(x,gy-6,40,o,.8*f);g.strokeStyle=C1(k);g.globalAlpha=f;g.lineWidth=2;g.beginPath();g.ellipse(x,gy,8+q*34,2+q*6,0,0,TAU);g.stroke();for(let i=0;i<4;i++)motif(o,x+(i-1.5)*q*22,gy-10-Math.sin(q*3.1)*18,4,t,f*1.4);}},
 /* 메아리: 시전자 뒤에서 겹겹이 퍼지는 울림 + 핵심기 모양을 따라가는 옅은 자국 */
 echo(v,el,cam){const x=v.x-cam.x,y=v.y-cam.y,q=el/v.T,f=1-q,t=S.time,rnd=rng(v.seed);for(let i=0;i<3;i++){const z=cl(q*1.5-i*.17,0,1);if(z<=0||z>=1)continue;g.globalAlpha=(1-z)*.9;g.strokeStyle=i%2?'#fff':C1(v.el);g.lineWidth=2.4-i*.5;for(const s of [0,Math.PI]){g.beginPath();g.arc(x,y,12+z*30,s-.7,s+.7);g.stroke();}}
  if(v.f==='proj'){const L=v.len,z=1-cl(q*1.6,0,1),xx=x+v.face*L*z;g.globalAlpha=f*.6;g.fillStyle=C1(v.el);g.fillRect(Math.min(xx,x+v.face*L),y-2,Math.abs(x+v.face*L-xx),4);motif(v.el,xx,y,8,t,f*1.5);}
  else v.at.forEach((_,i)=>{const p=pos(v,i,cam);if(!p)return;if(v.f==='chain'){const o=i?pos(v,i-1,cam):{x,y};if(o)link(v.el,o.x,o.y,p.x,p.y,rnd,f*.8,2);}else{const yy=p.y-60*(1-cl(q*3,0,1));link(v.el,p.x,yy-30,p.x,yy,rnd,f*.7,2);}glow(p.x,p.y,24,v.el,.6*f);motif(v.el,p.x,p.y,7,t,f*1.2,q*4);});},
 /* 끝자락: 궁극기가 선 자리에 남는 불씨 바닥 */
 tail(v,el,cam){const x=v.x-cam.x,gy=v.gy-cam.y,t=S.time,rnd=rng(v.seed),a=cl(el/.2,0,1)*cl((v.T-el)/.5,0,1),w=v.w/2;
  if(v.f==='field'){const q=el/v.T,f=1-q;glow(x,gy-20,40+q*90,v.el,.9*f);for(let i=0;i<16;i++){const an=-Math.PI*(i+.5)/16,r=q*w;motif(v.el,x+Math.cos(an)*r,gy+Math.sin(an)*r*.8,8,t,f*1.4,an);}return;}
  if(v.f==='multi'){const f=1-el/v.T;v.at.forEach((_,i)=>{const p=pos(v,i,cam);if(!p)return;glow(p.x,p.y,34,v.el,.8*f);for(let k=0;k<4;k++)motif(v.el,p.x+Math.cos(k*1.57+el*5)*18,p.y+Math.sin(k*1.57+el*5)*18,6,t,f*1.4);});return;}
  if(v.f==='rain'){const z=el/v.T,f=1-z,yy=gy-130*(1-cl(z*2.5,0,1));link(v.el,x,yy-34,x,yy,rnd,f,3);motif(v.el,x,yy,9,t,f*1.4);return;}
  g.save();g.translate(x,gy);g.scale(1,.12);const G=g.createRadialGradient(0,0,w*.2,0,0,w);G.addColorStop(0,`rgba(${rgb(v.el)},${.6*a})`);G.addColorStop(1,`rgba(${rgb(v.el)},0)`);g.fillStyle=G;g.beginPath();g.arc(0,0,w,0,TAU);g.fill();g.restore();
  for(let i=0;i<12;i++){const z=(el*.7+rnd())%1;motif(v.el,x+(rnd()-.5)*w*1.8,gy-3-z*30,4+rnd()*3,t,a*(1-z));}},
 trans(v,el,cam){const p=pos(v,0,cam);if(!p)return;const f=1-el/v.T;motif(v.el,p.x,p.y-8-el*26,6,S.time,f*1.3);},
 cap(v,el,cam){const x=P.x+P.w/2-cam.x,y=P.y+P.h/2-cam.y,t=S.time;v.els.forEach((k,i)=>{const z=cl((el-.05-i*.2)/.45,0,1);if(z>=1)return;const an=-1.571+(i-1)*.9,r=z>0?28+z*20:28;glow(x+Math.cos(an)*r,y+Math.sin(an)*r,22+z*30,k,.9*(1-z));motif(k,x+Math.cos(an)*r,y+Math.sin(an)*r,10+z*6,t,(1-z)*1.5,z*4);if(z>0){g.globalAlpha=1-z;g.strokeStyle=C1(k);g.lineWidth=3;g.beginPath();g.arc(x,y,14+z*44,0,TAU);g.stroke();}});},
 /* 5차 궁극: 세 원소가 차례로 하늘의 해에 겹친다 */
 all(v,el,cam){const W=g.canvas.width,H=g.canvas.height,cx=W/2,cy=H*.3,t=S.time,out=cl((v.T-el)/.5,0,1),n=v.els.length;g.fillStyle=`rgba(8,6,20,${.55*cl(el/.25,0,1)*out})`;g.fillRect(0,0,W,H);
  v.els.forEach((k,i)=>{const z=el-.05-i*.35;if(z<0)return;const j=cl(z/.3,0,1),r=(26+i*17)*j,f=cl(1-(z-.3)/.7,0,1),an=i*TAU/3+t*.6;glow(cx,cy,r*2.4,k,.7*out);g.globalAlpha=out;g.strokeStyle=C1(k);g.lineWidth=5-i;g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke();for(let q=0;q<10;q++){const a=an*(i%2?-1:1)+q*.628;motif(k,cx+Math.cos(a)*(r+9),cy+Math.sin(a)*(r+9),6,t,out,a+1.57);}
   if(z>.3&&f>0){for(let q=0;q<12;q++){const xx=W*(q+.5)/12+Math.sin(q*5+i)*12,G=g.createLinearGradient(cx,cy,xx,H);G.addColorStop(0,`rgba(${rgb(k)},${.8*f})`);G.addColorStop(1,`rgba(${rgb(k)},0)`);g.strokeStyle=G;g.globalAlpha=1;g.lineWidth=3+f*5;g.beginPath();g.moveTo(cx,cy);g.lineTo(xx,H);g.stroke();motif(k,cx+(xx-cx)*(1-f*.5),cy+(H-cy)*(1-f*.5),8,t,f*1.5);}g.globalAlpha=1;g.strokeStyle=`rgba(${rgb(k)},${f})`;g.lineWidth=4;g.beginPath();g.arc(cx,cy,r+(1-f)*W*.6,0,TAU);g.stroke();}});
  if(el>.05+n*.35){const f=out;g.globalAlpha=f;g.fillStyle='#fffbe8';g.beginPath();g.arc(cx,cy,16+Math.sin(t*10)*1.5,0,TAU);g.fill();}},
 /* 책을 읽으면 쪽이 넘어가며 둘레를 돈다 */
 read(v,el,cam){const x=P.x+P.w/2-cam.x,y=P.y+P.h/2-cam.y,q=el/v.T,f=1-q,c=TABCOL[v.tab];glow(x,y,30+q*50,'sun',.6*f);for(let i=0;i<9;i++){const an=i*.698+q*7,r=16+q*36;g.save();g.globalAlpha=f;g.translate(x+Math.cos(an)*r,y+Math.sin(an)*r*.6-q*26);g.rotate(an);g.scale(Math.cos(el*12+i),1);g.fillStyle=i%3?'#fbf2d8':c[1];g.fillRect(-4,-5,8,10);g.restore();}g.globalAlpha=f;g.strokeStyle=c[1];g.lineWidth=3;g.beginPath();g.arc(x,y,10+q*46,0,TAU);g.stroke();}};
const DUR={drop:.55,echo:.55,trans:.4,cap:1,all:2.1,read:1.2};
const MIXT={nova:.7,pillar:.8,multi:1.05,chain:1.15,screen:.9,field:4.3,rain:1.9};

/* ---------- 소리 : [시작Hz, 끝Hz, 길이, 파형, 크기, 늦춤, Q] ---------- */
const N=(a,b,d,w,v,dl,q)=>[a,b,d,w,v,dl||0,q],shift=(r,t,k,vk)=>r.map(n=>[n[0]*(k||1),n[1]*(k||1),n[2],n[3],n[4]*(vk||1),(n[5]||0)+t,n[6]]);
const TONE={fire:{go:[N(700,260,.16,'noise',.07,0,1.1)],hit:[N(1300,220,.3,'noise',.1,0,.9),N(150,60,.2,'triangle',.09)]},
 frost:{go:[N(2200,2900,.12,'sine',.04)],hit:[N(3100,2100,.18,'noise',.06,0,8),N(2637,2637,.16,'triangle',.035,.03)]},
 shock:{go:[N(2400,900,.07,'square',.035)],hit:[N(1900,300,.12,'square',.05),N(5200,1600,.1,'noise',.06,0,3)]},
 ink:{go:[N(420,180,.14,'noise',.06,0,1.6)],hit:[N(280,85,.28,'noise',.11,0,1.3),N(190,75,.22,'sine',.08)]},
 wind:{go:[N(500,2200,.2,'noise',.07,0,5)],hit:[N(2600,500,.26,'noise',.08,0,4)]},
 bind:{go:[N(1500,1500,.03,'square',.03),N(1250,1250,.03,'square',.03,.05)],hit:[N(1760,1700,.05,'square',.045),N(240,110,.18,'triangle',.09)]},
 sun:{go:[N(784,1175,.16,'sine',.05)],hit:[N(587,587,.32,'sine',.06),N(880,880,.32,'sine',.045,.02),N(1175,1175,.26,'triangle',.025,.04)]},
 water:{go:[N(900,420,.16,'sine',.05)],hit:[N(1500,350,.34,'noise',.09,0,1.8),N(420,240,.2,'sine',.06)]}};
const T=k=>TONE[k]||TONE.sun;
function mixSound(q,a,b){const A0=T(a),B=T(b),r=[...A0.go,...shift(B.go,.04)],f=q.f;
 if(f==='nova')r.push(...shift(A0.hit,.15,.9),...shift(B.hit,.2));
 if(f==='pillar')r.push(N(130,48,.36,'triangle',.11,.16),...shift(A0.hit,.18),...shift(B.hit,.26,1.12));
 if(f==='multi'||f==='chain')for(let i=0;i<4;i++)r.push(...shift((i%2?B:A0).hit.slice(0,1),.14+i*(f==='chain'?.07:.1),1+i*.09,.75));
 if(f==='screen')r.push(N(300,1500,.4,'noise',.07,.1,1),...shift(A0.hit,.24,.8),...shift(B.hit,.34,1.1));
 if(f==='field')r.push(...shift(A0.hit,.14,.8,.8),...shift(B.go,.6,.9,.7));
 if(f==='rain')r.push(N(200,120,.5,'noise',.05,.05,.8));
 return r;}
const play=(k,r,gap)=>{if(typeof GameAudio!=='undefined'&&GameAudio.playRecipe)GameAudio.playRecipe('aw45_'+k,r,gap);};
const SND={mix:o=>play('mix_'+o.a+o.b,mixSound(o.q,o.a,o.b),.1),drop:o=>play('drop',shift(T(o.i%2?o.b:o.a).hit.slice(0,1),.2,1+o.i*.03,.6),.08),
 echo:o=>play('echo',[...shift(T(o.el).go,0,1.2,.6),...shift(T(o.el).hit.slice(0,1),.05,1.15,.45),...shift(T(o.el).hit.slice(0,1),.2,1.15,.2)],.12),
 tail:o=>play('tail',o.f==='rain'?shift(T(o.el).hit.slice(0,1),.1,1,.5):[...shift(T(o.el).hit,0,.75,.7),...shift(T(o.el).go,.3,.8,.4)],.1),
 cap:o=>o.els.forEach((k,i)=>play('cap'+i,shift([...T(k).go,...T(k).hit.slice(0,1)],.05+i*.2,1+i*.12,.9),.05)),
 all:o=>o.els.forEach((k,i)=>play('all'+i,[N(220*Math.pow(1.335,i),220*Math.pow(1.335,i),.7,'sine',.06,.05+i*.35),N(330*Math.pow(1.335,i),330*Math.pow(1.335,i),.6,'triangle',.035,.07+i*.35),N(110,42,.4,'triangle',.11,.35+i*.35),...shift(T(k).hit,.35+i*.35)],.05)),
 read:()=>play('read',[N(2400,900,.12,'noise',.05,0,1.2),N(2000,800,.12,'noise',.05,.12,1.2),N(659,659,.3,'sine',.05,.22),N(988,988,.36,'sine',.045,.32),N(1319,1319,.5,'sine',.04,.42)],.1)};

AW45.fx=function(k,o){if(!FX[k])return;if(vfx.filter(v=>v.k==='aw45').length>=60&&k!=='mix'&&k!=='all')return;const T0=k==='mix'?MIXT[o.q.f]:k==='tail'?o.dur+.3:DUR[k];
  const v=Object.assign({x:P.x+P.w/2,y:P.y+P.h/2,face:P.face||1},o,{k:'aw45',fx:k,t:T0,T:T0,seed:(Math.random()*1e9)|0,at:snap(k==='trans'?[o.e]:o.at)});delete v.e;delete v.ch;vfx.push(v);if(SND[k])SND[k](o);};
const _dv=drawVFX;drawVFX=function(cam){_dv(cam);for(const v of vfx)if(v.k==='aw45'){g.save();try{FX[v.fx](v,v.T-v.t,cam);}catch(e){}g.restore();}};
AW45.fxTable={FX,SHAPE,MOTIF,mixSound,SND};
};
/* 1탄은 여기서 바로 켠다. 2탄은 새벽 스킬이 들어선 뒤 q33 이 켠다 */
if(typeof g2Serialize!=='function')AW45.init(1);
