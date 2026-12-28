/* 2탄 몬스터 전용 그림. 1탄 녹틸·나방 틀을 색만 바꿔 쓰던 것을 「고임」 계열 고유 모양으로 바꾼다.
   고임 = 건네지 못하고 한자리에 고여 엉킨 빛. 지역마다 고인 것이 다르다(장부청 먹물, 이렌 얼음, 금테 창고, 란 도장, 렌즈 탑 기름, 공허 거품, 회색 손…).
   판정 상자(e.w·e.h)와 행동은 그대로, 그리기만 바꾼다. */
function g2Fam(k){
  if(MOBS[k]&&MOBS[k].g2b)return null;/* 전용 도트가 있는 보스(q35) */
  if(/semtl/.test(k))return 'semtl';
  if(/oldsun|harbordrop|oilsun|fb14|mb40/.test(k))return 'oldsun';
  if(/heart/.test(k))return 'heart';
  if(/gear/.test(k))return 'gear';
  if(/lensshard/.test(k))return 'lens';
  if(/ashsun|fb09/.test(k))return 'ash';
  if(/saltfire|stepfire|mb33/.test(k))return 'fire';
  if(/bat/.test(k))return 'bat';
  if(/grayhand|fb10|mb37/.test(k))return 'hand';
  if(/graybub|mb34|deckdrop|mb21/.test(k))return 'bubble';
  if(/bound|fb08|mb28/.test(k))return 'bound';
  if(/worm|fb07/.test(k))return 'worm';
  if(/store|towereat|fb0[3-6]|fb1[1-3]|fb15|mb03|mb06|mb12|mb22|mb27/.test(k))return 'hoard';
  if(/moth|fb01|mb07/.test(k))return 'moth';
  if(/drop|fb02/.test(k))return 'drop';
  return null;}
function g2Var(k){
  if(/ink|fb11/.test(k))return 'ink';if(/ice|coff|frost|fb12|fb05|mb07|mb12/.test(k))return 'ice';if(/gold|fb04/.test(k))return 'gold';
  if(/seal|fb13|mb27/.test(k))return 'seal';if(/oil|fb14/.test(k))return 'oil';if(/sea|mb06|fb03/.test(k))return 'sea';
  if(/port|fb06|mb22|harbor/.test(k))return 'amber';if(/deck|mb21/.test(k))return 'void';if(/cradle/.test(k))return 'cradle';
  if(/tower|fb07/.test(k))return 'stone';if(/step|fb15|mb33/.test(k))return 'salt';if(/dropd|store15|store22|mb40/.test(k))return 'dark';return 'base';}
const G2ART_DEF=['#3a2206','#c07a22','#ffe0a0'];
function g2Pal(e){const r=RAMPS[e.d.vk];return r&&r.ramp?r.ramp:G2ART_DEF;}
function gR(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)));}
function gC(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(.5,r),0,6.283);g.fill();}
function gE(x,y,rx,ry,c,rot){g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(.5,rx),Math.max(.5,ry),rot||0,0,6.283);g.fill();}
function gL(pts,c,lw){g.strokeStyle=c;g.lineWidth=lw||1;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();}
/* 엉킨 매듭 한 점 — 고임의 표식 */
function gKnot(x,y,r,c,t){g.strokeStyle=c;g.lineWidth=1;g.beginPath();for(let i=0;i<=24;i++){const a=i/24*6.283*2+t;const rr=r*(.55+.45*Math.cos(a*1.5));const X=x+Math.cos(a)*rr,Y=y+Math.sin(a)*rr*.8;i?g.lineTo(X,Y):g.moveTo(X,Y);}g.stroke();}
function gEyes(x,y,gap,face,c,sleepy){const dx=face>0?1:-1;for(const s of [-1,1]){if(sleepy)gR(x+s*gap/2+dx-1,y,3,1,c);else{gR(x+s*gap/2+dx-1,y-1,2,3,c);}}}
/* ── 방울 ── */
function g2DrawDrop(e,cx,by,t,P3,v,W2,H2){const [d,m,l]=P3,r=Math.min(W2*.52,H2*.62),sq=1+Math.sin(t*5)*.06,cy=by-r*.95/sq;
  g.save();g.translate(cx,by);g.scale(1/sq,sq);g.translate(-cx,-by);
  g.fillStyle=m;g.beginPath();g.moveTo(cx+Math.sin(t*3)*2,cy-r*1.55);g.quadraticCurveTo(cx+r*1.15,cy-r*.2,cx+r,cy+r*.35);g.arc(cx,cy+r*.1,r,.3,Math.PI-.3);g.quadraticCurveTo(cx-r*1.15,cy-r*.2,cx+Math.sin(t*3)*2,cy-r*1.55);g.fill();
  g.fillStyle=d;g.beginPath();g.ellipse(cx,cy+r*.55,r*.92,r*.45,0,0,Math.PI);g.fill();
  gE(cx-r*.38,cy-r*.45,r*.22,r*.32,l);
  if(v==='ink'){for(let i=0;i<3;i++)gR(cx-r*.6,cy-r*.15+i*r*.32,r*1.2,1,'rgba(200,210,255,0.5)');gR(cx+r*.4,by-2,2,4+Math.sin(t*4)*2,d);}
  else if(v==='ice'){g.fillStyle='rgba(255,255,255,0.75)';g.beginPath();g.moveTo(cx-r*.5,cy-r*.6);g.lineTo(cx-r*.1,cy-r*1.3);g.lineTo(cx+r*.1,cy-r*.5);g.fill();g.beginPath();g.moveTo(cx+r*.3,cy-r*.3);g.lineTo(cx+r*.75,cy-r*.9);g.lineTo(cx+r*.7,cy-r*.1);g.fill();}
  else if(v==='gold'){g.strokeStyle='#ffd25a';g.lineWidth=1.5;g.beginPath();g.ellipse(cx,cy+r*.05,r*.98,r*.32,0,0,6.283);g.stroke();}
  else if(v==='seal'){gC(cx+r*.35,cy+r*.15,r*.3,'#c8343a');gR(cx+r*.2,cy+r*.12,r*.3,1,'#ffd0c0');}
  else if(v==='amber'){gC(cx+r*.25,cy+r*.1,r*.18,'rgba(255,240,180,0.6)');gC(cx-r*.2,cy+r*.35,r*.1,'rgba(255,240,180,0.6)');gR(cx-r*.6,by-1,2,3+Math.sin(t*3)*2,m);}
  else if(v==='oil'){g.strokeStyle='rgba(140,220,255,0.6)';g.beginPath();g.arc(cx,cy,r*.7,3.6,4.6);g.stroke();g.strokeStyle='rgba(255,140,220,0.5)';g.beginPath();g.arc(cx,cy,r*.6,3.7,4.5);g.stroke();}
  else if(v==='dark'){g.fillStyle='rgba(10,6,20,0.35)';g.beginPath();g.arc(cx,cy+r*.1,r,0,6.283);g.fill();}
  else if(v==='salt'){for(let i=0;i<4;i++)gR(cx-r*.6+i*r*.4,cy-r*(.2+(i%2)*.4),2,2,'#f4f0e8');}
  gKnot(cx+r*.05,cy+r*.05,r*.32,l,t*1.5);
  g.restore();
  gEyes(cx,cy-r*.15,r*.7,e.face,d,false);}
/* ── 꼬임나방 ── */
function g2DrawMoth(e,cx,by,t,P3,v,W2,H2){const [d,m,l]=P3,cy=by-H2*.55,fl=Math.sin(t*14),ww=W2*.62,wh=H2*.75;
  for(const s of [-1,1]){g.save();g.translate(cx,cy);g.scale(s,1+fl*.25);
    if(v==='ink'){gR(2,-wh,ww,wh*.95,'#f2ead8');gR(2,-wh,ww,1,d);for(let i=1;i<4;i++)gR(5,-wh+i*wh*.22,ww-7,1,'#8a7a6a');gR(3,2,ww*.7,wh*.5,'#e0d6c0');}
    else if(v==='ice'){g.fillStyle=l;g.beginPath();g.moveTo(1,-1);g.lineTo(ww*.5,-wh);g.lineTo(ww,-wh*.55);g.lineTo(ww*.75,-wh*.1);g.lineTo(ww*.9,wh*.3);g.lineTo(ww*.35,wh*.5);g.closePath();g.fill();g.strokeStyle='#ffffff';g.beginPath();g.moveTo(2,0);g.lineTo(ww*.6,-wh*.6);g.moveTo(2,0);g.lineTo(ww*.6,wh*.2);g.stroke();}
    else{gE(ww*.5,-wh*.45,ww*.55,wh*.55,m,-.35);gE(ww*.4,wh*.25,ww*.38,wh*.32,d,.3);
      g.strokeStyle=v==='gold'?'#ffd25a':l;g.lineWidth=1;g.beginPath();g.ellipse(ww*.5,-wh*.45,ww*.55,wh*.55,-.35,0,6.283);g.stroke();
      gKnot(ww*.5,-wh*.45,ww*.22,l,t*2+s);
      if(v==='sea'){g.fillStyle='rgba(220,240,255,0.35)';g.beginPath();g.ellipse(ww*.5,-wh*.45,ww*.5,wh*.5,-.35,0,6.283);g.fill();}
      if(v==='oil'){g.strokeStyle='rgba(140,220,255,0.7)';g.beginPath();g.arc(ww*.5,-wh*.45,ww*.3,3.4,4.8);g.stroke();}}
    g.restore();}
  gE(cx,cy,W2*.1+1,H2*.42,d);gR(cx-1,cy-H2*.42,2,H2*.84,m);
  gL([[cx-1,cy-H2*.4],[cx-4,cy-H2*.7]],d);gL([[cx+1,cy-H2*.4],[cx+4,cy-H2*.7]],d);
  /* 꼬인 실 꼬리 */
  const tail=v==='cradle'?H2*1.4:H2*.5;g.strokeStyle=v==='cradle'?'#ffe6b0':l;g.beginPath();g.moveTo(cx,cy+H2*.4);g.quadraticCurveTo(cx+Math.sin(t*3)*6,cy+H2*.4+tail*.5,cx-Math.sin(t*3)*4,cy+H2*.4+tail);g.stroke();}
/* ── 탑·도장 파먹는 벌레 ── */
function g2DrawWorm(e,cx,by,t,P3,v,W2,H2){const [d,m,l]=P3,n=6,seg=W2/n*1.05,r=H2*.36,cy=by-H2*.55;
  for(let i=n-1;i>=0;i--){const x=cx-e.face*(i-1)*seg*.8,y=cy+Math.sin(t*6+i*.9)*2.5,rr=r*(i===0?1.1:1-i*.06);gC(x,y,rr,i%2?m:d);gR(x-rr*.7,y-rr*.15,rr*1.4,1,l);
    if(v==='seal'&&i===2)gC(x,y,rr*.5,'#c8343a');if(v==='stone'&&i%2)gR(x-1,y-rr*.8,3,2,'#b0a898');}
  const hx=cx+e.face*seg*.8,hy=cy+Math.sin(t*6-.9)*2.5;gC(hx,hy,r*1.1,d);
  gL([[hx+e.face*r*.6,hy+r*.3],[hx+e.face*r*1.4,hy+r*.6+Math.sin(t*12)*1.5]],l,1.5);gL([[hx+e.face*r*.6,hy-r*.1],[hx+e.face*r*1.4,hy-r*.3-Math.sin(t*12)*1.5]],l,1.5);
  gR(hx+e.face*r*.2-1,hy-r*.35,2,2,'#ffe6b0');}
/* ── 쌓인 창고 고임 ── */
function g2DrawHoard(e,cx,by,t,P3,v,W2,H2){const [d,m,l]=P3,rw=W2*.58,rh=H2*1.05+Math.sin(t*2.5)*1.5;
  g.fillStyle=m;g.beginPath();g.moveTo(cx-rw,by);g.bezierCurveTo(cx-rw*1.05,by-rh*.7,cx-rw*.5,by-rh*1.05,cx,by-rh);g.bezierCurveTo(cx+rw*.5,by-rh*1.05,cx+rw*1.05,by-rh*.7,cx+rw,by);g.fill();
  g.fillStyle=d;g.beginPath();g.moveTo(cx-rw,by);g.bezierCurveTo(cx-rw,by-rh*.35,cx+rw,by-rh*.35,cx+rw,by);g.fill();
  /* 고여 박힌 것들 */
  const R=(i)=>((Math.sin(i*91.7+e.breath*13)+1)/2);
  for(let i=0;i<7;i++){const x=cx-rw*.7+R(i)*rw*1.4,y=by-rh*(.15+R(i+9)*.6);
    if(v==='ink')gR(x-3,y-2,6,4,'#efe6d0'),gR(x-2,y-1,4,1,'#6a5a4a');
    else if(v==='ice')g.fillStyle='rgba(230,248,255,0.9)',g.beginPath(),g.moveTo(x,y-5),g.lineTo(x+3,y+2),g.lineTo(x-3,y+2),g.fill();
    else if(v==='seal')gC(x,y,2.5,'#c8343a');
    else if(v==='gold')gC(x,y,2,'#ffd25a'),gR(x-1,y-1,1,1,'#fff6d0');
    else if(v==='salt')gR(x-2,y-2,4,4,'#f4f0e8');
    else if(v==='oil')gE(x,y,3,1.5,'rgba(20,16,10,0.8)');
    else gC(x,y,2,l);}
  for(let i=0;i<3;i++)gKnot(cx-rw*.45+i*rw*.45,by-rh*(.45+(i%2)*.2),rw*.14,l,t*1.2+i);
  const ey=by-rh*.62;gE(cx-rw*.22+e.face*2,ey,2.5,3.5,'#ffe7a8');gE(cx+rw*.22+e.face*2,ey,2.5,3.5,'#ffe7a8');gR(cx-rw*.22+e.face*2-.5,ey-1,1.5,2.5,d);gR(cx+rw*.22+e.face*2-.5,ey-1,1.5,2.5,d);
  for(let i=0;i<4;i++){const x=cx-rw*.8+i*rw*.53;gR(x,by-2,2,2+((t*6+i*3)%5),m);}}
/* ── 창고 심장 ── */
function g2DrawHeart(e,cx,by,t,P3,v,W2,H2){const [d,m,l]=P3,p=1+Math.max(0,Math.sin(t*4))*.12,s=Math.min(W2,H2)*.5*p,cy=by-H2*.75;
  for(let i=-2;i<=2;i++)gL([[cx+i*s*.3,cy+s*.5],[cx+i*s*.7+Math.sin(t*2+i)*3,by]],d,2);
  g.fillStyle=m;g.beginPath();g.moveTo(cx,cy+s*1.05);g.bezierCurveTo(cx-s*1.4,cy+s*.1,cx-s*.9,cy-s*1.1,cx,cy-s*.35);g.bezierCurveTo(cx+s*.9,cy-s*1.1,cx+s*1.4,cy+s*.1,cx,cy+s*1.05);g.fill();
  g.strokeStyle=v==='gold'?'#ffd25a':l;g.lineWidth=1;for(let i=0;i<4;i++){g.beginPath();g.moveTo(cx,cy-s*.2);g.quadraticCurveTo(cx+(i-1.5)*s*.6,cy+s*.2,cx+(i-1.5)*s*.4,cy+s*.8);g.stroke();}
  gKnot(cx,cy,s*.35,'#fff6d8',t*2);gE(cx-s*.35,cy-s*.4,s*.18,s*.12,l);}
/* ── 묵은해 ── */
function g2DrawOldsun(e,cx,by,t,P3,v,W2,H2){const [d,m,l]=P3,R=Math.min(W2*.5,H2*.62),cy=by-R-(e.d.fly?4+Math.sin(t*2)*3:0);
  for(let i=0;i<12;i++){const a=i/12*6.283+t*.15,len=R*(.35+.25*Math.sin(t*2+i));gL([[cx+Math.cos(a)*R,cy+Math.sin(a)*R],[cx+Math.cos(a)*(R+len),cy+Math.sin(a)*(R+len)+len*.6]],v==='oil'?'#5a4a2a':m,1.5);}
  const gr=g.createRadialGradient(cx-R*.3,cy-R*.3,1,cx,cy,R);gr.addColorStop(0,l);gr.addColorStop(.6,m);gr.addColorStop(1,d);g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R,0,6.283);g.fill();
  g.strokeStyle=d;g.lineWidth=1;for(let i=0;i<4;i++){g.beginPath();g.arc(cx,cy+R*.1,R*(.4+i*.15),3.6+i*.1,5.6-i*.1);g.stroke();}
  for(let i=0;i<5;i++)gC(cx+Math.cos(i*2.1)*R*.6,cy+Math.sin(i*2.1)*R*.55,R*.1,v==='oil'?'rgba(20,14,6,0.7)':'rgba(60,40,20,0.5)');
  gEyes(cx,cy+R*.05,R*.7,e.face,d,true);gR(cx-R*.2,cy+R*.4,R*.4,1,d);}
/* ── 거꾸로 세는 셈틀 ── */
function g2DrawSemtl(e,cx,by,t,P3,v,W2,H2){const [d,m,l]=P3,w=W2*1.05,h=H2*1.3,y0=by-h-(4+Math.sin(t*1.5)*3);
  gR(cx-w/2,y0,w,h,'#3a3a46');gR(cx-w/2+2,y0+2,w-4,h-4,'#5a5a68');
  const R=Math.min(w,h)*.36,cy=y0+h*.45;gC(cx,cy,R,'#e8e0c8');gC(cx,cy,R-2,'#f6f0dc');
  for(let i=0;i<12;i++){const a=i/12*6.283;gR(cx+Math.cos(a)*(R-4)-.5,cy+Math.sin(a)*(R-4)-.5,1.5,1.5,'#3a3a46');}
  const a1=-t*2.2,a2=-t*.3;gL([[cx,cy],[cx+Math.cos(a1)*R*.8,cy+Math.sin(a1)*R*.8]],'#c8343a',1.5);gL([[cx,cy],[cx+Math.cos(a2)*R*.55,cy+Math.sin(a2)*R*.55]],'#2a2a34',2);
  for(const s of [-1,1]){g.save();g.translate(cx+s*w*.5,y0+h*.8);g.rotate(s*t*1.5);g.fillStyle='#8a8a98';for(let i=0;i<8;i++){g.save();g.rotate(i/8*6.283);g.fillRect(-1.5,-R*.55,3,4);g.restore();}g.beginPath();g.arc(0,0,R*.42,0,6.283);g.fill();g.restore();}
  /* 셈 띠 */
  const tl=(t*20)%10;gR(cx-w*.3,y0+h-3,w*.6,8+tl,'#efe6d0');for(let i=0;i<3;i++)gR(cx-w*.25,y0+h+1+i*3,w*.5,1,'#8a7a6a');}
/* ── 셈틀 톱니 ── */
function g2DrawGear(e,cx,by,t,P3,v,W2,H2){const R=Math.min(W2,H2)*.55,cy=by-R,a=-(e.x/R);g.save();g.translate(cx,cy);g.rotate(a);g.fillStyle='#6a6a78';
  for(let i=0;i<10;i++){g.save();g.rotate(i/10*6.283);g.fillRect(-2,-R-3,4,5);g.restore();}g.beginPath();g.arc(0,0,R,0,6.283);g.fill();g.fillStyle='#9a9aa8';g.beginPath();g.arc(0,0,R*.7,0,6.283);g.fill();g.restore();
  gC(cx,cy,R*.32,'#c8343a');gR(cx+e.face*R*.1-1,cy-1,2,2,'#ffe6b0');}
/* ── 렌즈 넘침 조각 ── */
function g2DrawLens(e,cx,by,t,P3,v,W2,H2){const s=Math.min(W2,H2)*.75,cy=by-s*.8+Math.sin(t*4)*1.5;
  g.fillStyle='rgba(200,235,255,0.85)';g.beginPath();g.moveTo(cx,cy-s);g.lineTo(cx+s*.6,cy);g.lineTo(cx,cy+s*.7);g.lineTo(cx-s*.6,cy);g.fill();
  g.strokeStyle='#ffffff';g.beginPath();g.moveTo(cx,cy-s);g.lineTo(cx+s*.6,cy);g.lineTo(cx,cy+s*.7);g.lineTo(cx-s*.6,cy);g.closePath();g.stroke();
  const k=(t*1.5)%1;gR(cx-s*.5+k*s,cy-1,2,2,'#fffbe0');['#ff8a8a','#ffd25a','#8aff9a','#8ab8ff'].forEach((c,i)=>gR(cx+s*.55+i*2,cy+2+i,2,1,c));}
/* ── 꺼진 아기해 ── */
function g2DrawAsh(e,cx,by,t,P3,v,W2,H2){const R=Math.min(W2*.48,H2*.6),cy=by-R;gC(cx,cy,R,'#6a5a50');gC(cx,cy,R*.75,'#8a6a50');
  const p=.4+.3*Math.sin(t*3+e.breath);gC(cx,cy,R*.4,`rgba(255,150,80,${p})`);
  for(let i=0;i<6;i++){const a=i*1.05+e.breath;gR(cx+Math.cos(a)*R*.7-1.5,cy+Math.sin(a)*R*.7-1.5,3,3,'#b0a8a0');}
  for(let i=0;i<3;i++){const y=cy-R-((t*12+i*7)%14);gR(cx-3+i*3,y,1,1,'rgba(200,190,180,0.8)');}
  gEyes(cx,cy,R*.6,e.face,'#2a201a',true);}
/* ── 아래불 ── */
function g2DrawFire(e,cx,by,t,P3,v,W2,H2){const [d,m,l]=P3,w=W2*.55;
  g.fillStyle='#e8e2d4';g.beginPath();g.moveTo(cx-w,by);g.lineTo(cx-w*.7,by-H2*.45);g.lineTo(cx-w*.2,by-H2*.55);g.lineTo(cx+w*.3,by-H2*.5);g.lineTo(cx+w*.8,by-H2*.4);g.lineTo(cx+w,by);g.fill();
  gR(cx-w*.6,by-H2*.3,w*1.2,1,'#b8b0a0');
  for(let i=0;i<3;i++){const x=cx-w*.4+i*w*.4,f=Math.sin(t*12+i*2)*2,hh=H2*(.7+.25*Math.sin(t*8+i));
    g.fillStyle=m;g.beginPath();g.moveTo(x-5,by-H2*.45);g.quadraticCurveTo(x-4,by-H2*.45-hh*.6,x+f,by-H2*.45-hh);g.quadraticCurveTo(x+4,by-H2*.45-hh*.6,x+5,by-H2*.45);g.fill();
    g.fillStyle=l;g.beginPath();g.moveTo(x-2,by-H2*.45);g.quadraticCurveTo(x,by-H2*.45-hh*.5,x+f*.5,by-H2*.45-hh*.6);g.quadraticCurveTo(x+1,by-H2*.45-hh*.3,x+2,by-H2*.45);g.fill();}
  gEyes(cx,by-H2*.3,w*.6,e.face,'#3a3028',false);}
/* ── 갱도 박쥐 ── */
function g2DrawBat(e,cx,by,t,P3,v,W2,H2){const [d,m,l]=P3,cy=by-H2*.55,fl=Math.sin(t*16);
  for(const s of [-1,1]){g.fillStyle=d;g.beginPath();g.moveTo(cx+s*3,cy);g.lineTo(cx+s*W2*.6,cy-H2*.5*fl-2);g.lineTo(cx+s*W2*.45,cy+2);g.lineTo(cx+s*W2*.3,cy-1);g.lineTo(cx+s*W2*.2,cy+3);g.fill();
    gR(cx+s*W2*.42-1,cy-H2*.3*fl-2,3,3,'#f4f0e8');}
  gE(cx,cy,W2*.14,H2*.32,m);gR(cx-3,cy-H2*.38,2,3,m);gR(cx+1,cy-H2*.38,2,3,m);gR(cx-2,cy-2,1,1,l);gR(cx+1,cy-2,1,1,l);}
/* ── 회색 손 ── */
function g2DrawHand(e,cx,by,t,P3,v,W2,H2){const w=W2*.5,h=H2*1.15;gE(cx,by-1,w*1.2,3,'rgba(90,90,100,0.8)');
  g.fillStyle='#8a8a92';g.beginPath();g.moveTo(cx-w*.45,by);g.lineTo(cx-w*.5,by-h*.5);g.lineTo(cx+w*.5,by-h*.5);g.lineTo(cx+w*.45,by);g.fill();
  for(let i=0;i<4;i++){const x=cx-w*.42+i*w*.28,len=h*(.38+(i===1||i===2?.12:0))+Math.sin(t*5+i)*2;gR(x,by-h*.5-len,w*.2,len+1,'#9a9aa2');gR(x,by-h*.5-len,w*.2,2,'#c0c0c6');}
  const tx=cx+e.face*w*.55;gL([[cx+e.face*w*.4,by-h*.4],[tx+e.face*3,by-h*.62+Math.sin(t*4)*2]],'#9a9aa2',w*.2);
  g.strokeStyle='rgba(60,60,70,0.6)';g.beginPath();g.moveTo(cx-w*.3,by-h*.3);g.lineTo(cx+w*.3,by-h*.28);g.stroke();}
/* ── 먹힌 소리 거품 / 공허 거품 ── */
function g2DrawBubble(e,cx,by,t,P3,v,W2,H2){const R=Math.min(W2*.5,H2*.62)*(1+Math.sin(t*3)*.05),cy=by-R;const vd=v==='void';
  g.fillStyle=vd?'rgba(60,40,90,0.55)':'rgba(150,150,160,0.5)';g.beginPath();g.arc(cx,cy,R,0,6.283);g.fill();
  g.strokeStyle=vd?'#b8a0e8':'#d0d0d8';g.lineWidth=1;g.beginPath();g.arc(cx,cy,R,0,6.283);g.stroke();
  for(let i=0;i<3;i++){const k=((t*.8+i/3)%1);g.strokeStyle=`rgba(${vd?'200,180,255':'230,230,240'},${.6*(1-k)})`;g.beginPath();g.arc(cx,cy,R*k,0,6.283);g.stroke();}
  gE(cx,cy+R*.15,R*.22,R*.3*(.6+.4*Math.abs(Math.sin(t*4))),vd?'#1a1028':'#3a3a44');gE(cx-R*.4,cy-R*.45,R*.18,R*.1,'rgba(255,255,255,0.7)',-.5);}
/* ── 묶인 그림자 ── */
function g2DrawBound(e,cx,by,t,P3,v,W2,H2){const [d,m,l]=P3,h=H2*1.5,w=W2*.45,top=by-h+Math.sin(t*2)*2;
  g.fillStyle='rgba(16,14,28,0.85)';g.beginPath();g.moveTo(cx-w,by);for(let i=0;i<=6;i++)g.lineTo(cx-w+i*w/3,by-((i%2)?4:0)-Math.sin(t*5+i)*1.5);g.lineTo(cx+w*.7,top+h*.35);g.quadraticCurveTo(cx,top-h*.1,cx-w*.7,top+h*.35);g.fill();
  gC(cx,top+h*.22,w*.55,'rgba(16,14,28,0.95)');gR(cx+e.face*w*.2-1,top+h*.2,2,2,'#ffe6b0');gR(cx+e.face*w*.2-5,top+h*.2,2,2,'#ffe6b0');
  for(let i=0;i<3;i++){const y=top+h*(.4+i*.17);g.strokeStyle=l;g.lineWidth=1.2;g.beginPath();g.moveTo(cx-w*.9,y+3);g.quadraticCurveTo(cx,y-3+Math.sin(t*3+i),cx+w*.9,y+2);g.stroke();}
  gL([[cx+w*.9,top+h*.45],[cx+w*1.5+Math.sin(t*3)*3,top+h*.75],[cx+w*1.6,by]],l,1);}
const G2DRAW={drop:g2DrawDrop,moth:g2DrawMoth,worm:g2DrawWorm,hoard:g2DrawHoard,heart:g2DrawHeart,oldsun:g2DrawOldsun,semtl:g2DrawSemtl,gear:g2DrawGear,lens:g2DrawLens,ash:g2DrawAsh,fire:g2DrawFire,bat:g2DrawBat,hand:g2DrawHand,bubble:g2DrawBubble,bound:g2DrawBound};
{const _dm=drawMob;drawMob=function(e,cam){const k=e.kind;if(!/^g_/.test(k||''))return _dm(e,cam);
  if(e.g2f===undefined){e.g2f=g2Fam(k);e.g2v=g2Var(k);}if(!e.g2f||!G2DRAW[e.g2f])return _dm(e,cam);
  let a=1;if(e.gone)a=Math.max(0,e.dis/0.6);if(e.spawnFx>0)a=1-e.spawnFx/0.5;if(a<=0)return;
  let cx=e.x+e.w/2-cam.x;const by=e.y+e.h-cam.y+1,tele=e.state==='tele'||e.state==='teleC'||e.state==='teleS'||e.state==='teleP';if(tele)cx+=Math.round(Math.sin(S.time*60));
  g.save();g.globalAlpha=a;gR(e.x-cam.x,e.y+e.h-cam.y,e.w,2,'rgba(0,0,0,0.22)');
  let P3=g2Pal(e);if(e.flash>0)P3=['#ffffff','#ffffff','#ffffff'];else if(tele)P3=[P3[0],'#e0503a',P3[2]];
  if(e.state==='bound')g.globalAlpha=a*.85;
  G2DRAW[e.g2f](e,cx,by,S.time+(e.breath||0),P3,e.g2v,e.w,e.h);
  if(e.flash>0){g.globalCompositeOperation='source-atop';}
  g.restore();
  if(e.state==='bound'&&!e.gone){const y=e.y-cam.y-4,near=Math.hypot(e.x+e.w/2-P.x-P.w/2,e.y-P.y)<(e.boss?56:36);gR(e.x+e.w/2-1-cam.x,y-6,2,4,`rgba(255,231,168,${0.5+Math.sin(S.time*8)*0.3})`);
    if(near){gR(e.x+e.w/2-4-cam.x,y-14,8,7,'#ffe7a8');g.fillStyle='#3a2a10';g.font='bold 7px '+F;g.textAlign='center';g.fillText('F',Math.round(e.x+e.w/2-cam.x),Math.round(y-8));g.textAlign='left';}}};}
