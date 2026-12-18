/* ===== 1탄 각성 궁극기 고유 연출 18종 =====
   피해·판정·쿨타임은 그대로 두고, 그림만 더한다. 시전에 성공했을 때(쿨타임이 새로 걸렸을 때)만 연출을 띄운다.
   시간은 스킬 설명과 맞춘다(예: 하늘이 열리는 밤 3초 별똥 20개, 용광로 6초, 세 사람의 이름 8초). */
(function(){
const ULT={s1_rings:'rings',s1b_ult:'pillar',s1c_ult:'winter',s2_ontime:'noon',s2b_ult:'tide',s2w_ult:'storm',s3_again:'again',s3b_ult:'meteor',s3c_ult:'hands',
  b1_all:'slam',b1b_ult:'seals',b1c_ult:'ledger',b2a_ult:'ink',b2b_ult:'furnace',b2_forgive:'forgive',b3a_ult:'aira',b3b_ult:'thunder',b3_names:'names'};
const DUR={rings:1.5,pillar:1.3,winter:1.8,noon:2.2,tide:2.0,storm:2.0,again:6.6,meteor:3.3,hands:1.8,slam:1.5,seals:2.4,ledger:1.4,ink:1.8,furnace:6.2,forgive:2.0,aira:2.6,thunder:3.2,names:8.4};
const ULT_FX_IDS=Object.keys(ULT);
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),R=Math.round;
const VW=()=>g.canvas.width,VH=()=>g.canvas.height;

function spawn(k){const T=DUR[k];const v={k:'ufx',fx:k,t:T,T,x:P.x+P.w/2,y:P.y+P.h,face:P.face||1,seed:(Math.random()*1e9)|0,tg:[],flags:{}};
  try{v.tg=screenAll().slice().sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x)).slice(0,12).map(e=>({e,x:e.x+e.w/2,y:e.y+e.h/2,gy:e.y+e.h}));}catch(e){}
  vfx.push(v);}
const _u=useSkill;useSkill=function(slot){const ch=A(),sid=ch&&ch.keys[slot],before=sid?(ch.cd[sid]||0):0;const r=_u.apply(this,arguments);
  if(sid&&ULT[sid]&&(ch.cd[sid]||0)>before)spawn(ULT[sid]);return r;};

/* ---- 그리기 도구 ---- */
function glow(x,y,r,col,a){if(a<=0||r<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
function tint(col,a){if(a<=0)return;g.fillStyle=`rgba(${col},${a})`;g.fillRect(0,0,VW(),VH());}
function bolt(x0,y0,x1,y1,n,rnd,col,w,jit){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);for(let i=1;i<n;i++){const t=i/n;g.lineTo(x0+(x1-x0)*t+(rnd()-.5)*jit,y0+(y1-y0)*t+(rnd()-.5)*jit);}g.lineTo(x1,y1);g.stroke();}
function tgPos(v,i,cam){const t=v.tg[i];if(!t)return null;const e=t.e;if(e&&!e.gone){t.x=e.x+e.w/2;t.y=e.y+e.h/2;t.gy=e.y+e.h;}return {x:t.x-cam.x,y:t.y-cam.y,gy:t.gy-cam.y};}
function frontX(v,cam,d){return v.x-cam.x+v.face*d;}
function spike(x,gy,h,w,a,c1,c2){g.globalAlpha=a;g.fillStyle=c1;g.beginPath();g.moveTo(x-w,gy);g.lineTo(x,gy-h);g.lineTo(x+w,gy);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(x-w*.35,gy);g.lineTo(x,gy-h*.9);g.lineTo(x+w*.2,gy);g.closePath();g.fill();g.globalAlpha=1;}
function shake(v,key,n){if(!v.flags[key]){v.flags[key]=1;S.shake=Math.max(S.shake||0,n);}}

/* ---- 세온 ---- */
const FX={};
FX.rings=(v,el,p,cam)=>{const rnd=rng(v.seed);const px=v.x-cam.x,py=v.y-cam.y-12;const n=Math.max(6,v.tg.length);let lx=px,ly=py;
  for(let i=0;i<n;i++){const t0=i*0.085,d=el-t0;const tp=tgPos(v,i,cam)||{x:px+v.face*(30+i*16)+(rnd()-.5)*30,y:py-10+(rnd()-.5)*40};
    if(d>0&&d<0.22){g.globalCompositeOperation='lighter';bolt(lx,ly,tp.x,tp.y,6,rnd,`rgba(170,235,255,${1-d/0.22})`,2,8);bolt(lx,ly,tp.x,tp.y,6,rnd,`rgba(255,255,255,${1-d/0.22})`,1,5);g.globalCompositeOperation='source-over';}
    if(d>0&&d<0.6){const q=d/0.6;g.globalCompositeOperation='lighter';glow(tp.x,tp.y,18*(1-q)+6,'140,220,255',.8*(1-q));g.strokeStyle=`rgba(190,240,255,${1-q})`;g.lineWidth=2;g.beginPath();g.arc(tp.x,tp.y,4+20*q,0,7);g.stroke();g.beginPath();g.arc(tp.x,tp.y,2+11*q,0,7);g.stroke();g.globalCompositeOperation='source-over';}
    lx=tp.x;ly=tp.y;}g.lineWidth=1;};
FX.pillar=(v,el,p,cam)=>{const rnd=rng(v.seed),x=frontX(v,cam,44),gy=v.y-cam.y;const rise=cl(el/0.15,0,1),fade=cl((v.T-el)/0.35,0,1);const top=gy-(gy+10)*rise,W=34*(0.6+0.4*rise);
  if(el<0.12)shake(v,'a',4);g.globalCompositeOperation='lighter';
  glow(x,gy,70,'255,120,40',.45*fade);
  for(let yy=gy;yy>top;yy-=6){const k=(gy-yy)/(gy-top+1),wob=Math.sin(yy*0.21+el*28)*4*(1-k*.5),ww=W*(1-k*0.35);
    g.fillStyle=`rgba(255,90,30,${.55*fade})`;g.fillRect(R(x-ww/2+wob),R(yy-6),R(ww),6);
    g.fillStyle=`rgba(255,170,60,${.7*fade})`;g.fillRect(R(x-ww*.32+wob),R(yy-6),R(ww*.64),6);
    g.fillStyle=`rgba(255,240,180,${.85*fade})`;g.fillRect(R(x-ww*.13+wob*.5),R(yy-6),R(ww*.26),6);}
  for(let i=0;i<34;i++){const s=rnd(),life=(el*1.6+s)%1,ex=x+(rnd()-.5)*W*1.6+Math.sin(el*6+i)*6,ey=gy-life*(gy+10);g.fillStyle=`rgba(255,${180+R(rnd()*60)},80,${fade*(1-life)})`;g.fillRect(R(ex),R(ey),2,2);}
  g.globalCompositeOperation='source-over';g.globalAlpha=.5*fade;g.fillStyle='#3a1a10';g.beginPath();g.ellipse(x,gy+1,W*.9,4,0,0,7);g.fill();g.globalAlpha=1;};
FX.winter=(v,el,p,cam)=>{const rnd=rng(v.seed),px=v.x-cam.x,gy=v.y-cam.y,fade=cl((v.T-el)/0.5,0,1);tint('170,220,255',.22*fade*cl(el/0.2,0,1));
  const sw=cl(el/0.8,0,1),an=(-0.55+1.1*sw)*(v.face>0?1:-1)+(v.face>0?0:Math.PI);g.globalCompositeOperation='lighter';g.fillStyle=`rgba(220,245,255,${.35*fade})`;g.beginPath();g.moveTo(px,gy-26);g.lineTo(px+Math.cos(an-.12)*420,gy-26+Math.sin(an-.12)*420);g.lineTo(px+Math.cos(an+.12)*420,gy-26+Math.sin(an+.12)*420);g.closePath();g.fill();
  glow(px,gy-26,22,'220,245,255',.9*fade);g.globalCompositeOperation='source-over';
  for(let i=0;i<16;i++){const d=14+i*15,x=px+v.face*d+(rnd()-.5)*6,t0=0.12+i*0.035,q=cl((el-t0)/0.14,0,1);if(q<=0)continue;const h=(18+rnd()*26)*q;spike(x,gy,h,5+rnd()*4,fade,'#bfe7fb','#ffffff');spike(x+6,gy,h*.6,3,fade*.8,'#8fc7e6','#e6f8ff');}
  for(let i=0;i<40;i++){const sx=(rnd()*VW()+el*30*(rnd()+.5))%VW(),sy=(rnd()*VH()+el*40*(rnd()+.5))%VH();g.fillStyle=`rgba(255,255,255,${.7*fade})`;g.fillRect(R(sx),R(sy),2,2);}};
FX.noon=(v,el,p,cam)=>{const px=v.x-cam.x,py=v.y-cam.y-70,W=VW(),H=VH();g.globalCompositeOperation='lighter';
  if(el<1){const q=el;const r=4+20*q;for(let i=0;i<16;i++){const a=i/16*6.283+el*.8,d=(1-((el*2.2+i*.13)%1))*260;g.strokeStyle=`rgba(255,226,140,${.5*q})`;g.lineWidth=2;g.beginPath();g.moveTo(px+Math.cos(a)*d,py+Math.sin(a)*d);g.lineTo(px+Math.cos(a)*(d+18),py+Math.sin(a)*(d+18));g.stroke();}
    glow(px,py,r*3,'255,210,110',.55*q);g.fillStyle=`rgba(255,246,210,${.9*q})`;g.beginPath();g.arc(px,py,r,0,7);g.fill();}
  else{const d=el-1;shake(v,'a',6);const f=cl(1-d/0.35,0,1);g.globalCompositeOperation='source-over';tint('255,248,225',.9*f);g.globalCompositeOperation='lighter';
    const fade=cl((v.T-el)/0.5,0,1);glow(px,py,140,'255,200,90',.6*fade);g.fillStyle=`rgba(255,246,210,${fade})`;g.beginPath();g.arc(px,py,24,0,7);g.fill();
    for(let i=0;i<14;i++){const a=i/14*6.283+d*.6;g.fillStyle=`rgba(255,220,120,${.35*fade})`;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a-.05)*600,py+Math.sin(a-.05)*600);g.lineTo(px+Math.cos(a+.05)*600,py+Math.sin(a+.05)*600);g.closePath();g.fill();}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
FX.tide=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),gy=v.y-cam.y,H=VH();const fx=v.face>0?-60+p*1.35*(W+120):W+60-p*1.35*(W+120);const lvl=Math.sin(cl(p,0,1)*Math.PI);if(el<0.1)shake(v,'a',4);
  const top=gy-70*lvl;g.fillStyle=`rgba(40,120,210,${.5*lvl})`;if(v.face>0)g.fillRect(0,top,cl(fx,0,W),H-top);else g.fillRect(cl(fx,0,W),top,W,H-top);
  g.fillStyle=`rgba(120,200,255,${.45*lvl})`;for(let x=0;x<W;x+=4){const inside=v.face>0?x<fx:x>fx;if(!inside)continue;const yy=top+Math.sin(x*.07+el*9)*3;g.fillRect(x,R(yy),4,4);}
  for(let k=0;k<26;k++){const yy=gy-(k/26)*(110*lvl+20),cx=fx+Math.sin(k*.6+el*14)*6-v.face*(k*k*.06);g.fillStyle=k%3?`rgba(90,170,240,${.75*lvl})`:`rgba(235,250,255,${.9*lvl})`;g.fillRect(R(cx-6),R(yy),12,5);}
  for(let i=0;i<30;i++){const yy=gy-rnd()*120*lvl,xx=fx-v.face*rnd()*24;g.fillStyle=`rgba(255,255,255,${.8*lvl})`;g.fillRect(R(xx),R(yy),2,2);}};
FX.storm=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),fade=cl((v.T-el)/0.5,0,1)*cl(el/0.2,0,1);tint('60,90,90',.28*fade);
  for(let i=0;i<70;i++){const sp=420+rnd()*300,y=rnd()*H,len=18+rnd()*30;let x=(rnd()*W+el*sp)%(W+60)-30;if(v.face<0)x=W-x;g.strokeStyle=`rgba(210,250,235,${(.35+rnd()*.45)*fade})`;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x-v.face*len,y-len*.25);g.stroke();}
  for(let i=0;i<50;i++){const x=(rnd()*W+el*140)%W,y=(rnd()*H+el*520)%H;g.fillStyle=`rgba(190,220,255,${.5*fade})`;g.fillRect(R(x),R(y),1,5);}
  const n=Math.max(3,Math.min(5,v.tg.length));for(let k=0;k<n;k++){const tp=tgPos(v,k,cam)||{x:(k+1)*W/(n+1),y:v.y-cam.y-20};for(let j=0;j<14;j++){const a=j/14*6.283+el*12+k,r=6+j*1.6;g.fillStyle=`rgba(200,255,230,${.7*fade})`;g.fillRect(R(tp.x+Math.cos(a)*r),R(tp.y+Math.sin(a)*r*.5),2,2);}}
  if(((el*3)%1)<0.06)tint('230,255,245',.35*fade);};
FX.again=(v,el,p,cam)=>{const px=P.x+P.w/2-cam.x,py=P.y+P.h/2-cam.y;g.globalCompositeOperation='lighter';
  if(el<6){const a=cl(el/0.3,0,1);glow(px,py,34,'255,210,110',.35*a);for(let i=0;i<3;i++){const an=el*3.2+i*2.094;const sx=px+Math.cos(an)*22,sy=py+Math.sin(an)*9;glow(sx,sy,9,'255,220,120',.8*a);g.fillStyle='#fff3c8';g.fillRect(R(sx)-2,R(sy)-2,4,4);}
    g.strokeStyle=`rgba(255,220,120,${.8*a})`;g.lineWidth=2;g.beginPath();g.arc(px,py-30,9,-Math.PI/2,-Math.PI/2+6.283*(el/6));g.stroke();
    for(let i=0;i<8;i++){const life=(el*1.2+i/8)%1;g.fillStyle=`rgba(255,240,190,${1-life})`;g.fillRect(R(px+Math.sin(i*7.1)*16),R(py+12-life*36),2,2);}}
  else{const d=el-6,q=cl(d/0.6,0,1);shake(v,'a',7);g.globalCompositeOperation='source-over';tint('255,246,220',.85*(1-q));g.globalCompositeOperation='lighter';const sy=-30+(py-10+30)*cl(d/0.15,0,1);glow(px,sy,160*(1-q*.4),'255,200,90',.7*(1-q));g.fillStyle=`rgba(255,248,215,${1-q})`;g.beginPath();g.arc(px,sy,30*(1-q*.3),0,7);g.fill();
    g.strokeStyle=`rgba(255,230,150,${1-q})`;g.lineWidth=3;g.beginPath();g.arc(px,sy,30+q*260,0,7);g.stroke();}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
FX.meteor=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),gy=v.y-cam.y,fade=cl((v.T-el)/0.4,0,1)*cl(el/0.3,0,1);tint('10,14,40',.45*fade);
  for(let i=0;i<30;i++){g.fillStyle=`rgba(255,255,255,${(.4+.6*Math.abs(Math.sin(el*3+i)))*fade})`;g.fillRect(R(rnd()*W),R(rnd()*H*.5),1,1);}
  g.globalCompositeOperation='lighter';
  for(let i=0;i<20;i++){const t0=0.15+i*0.14,d=el-t0,tp=tgPos(v,i%Math.max(1,v.tg.length),cam);const tx=(tp?tp.x:W*.1+rnd()*W*.8)+(rnd()-.5)*30,ty=tp?tp.gy:gy;const sx=tx+v.face*-1*(-120)+60*(rnd()-.5),sy=-30;
    if(d>0&&d<0.32){const q=d/0.32,hx=sx+(tx-sx)*q,hy=sy+(ty-sy)*q;g.strokeStyle='rgba(180,220,255,.55)';g.lineWidth=4;g.beginPath();g.moveTo(sx+(tx-sx)*Math.max(0,q-.35),sy+(ty-sy)*Math.max(0,q-.35));g.lineTo(hx,hy);g.stroke();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.5;g.stroke();glow(hx,hy,10,'200,230,255',.9);}
    else if(d>=0.32&&d<0.8){const q=(d-.32)/.48;glow(tx,ty-4,24*(1-q)+4,'170,210,255',.9*(1-q));for(let k=0;k<8;k++){const a=k/8*6.283;g.fillStyle=`rgba(255,255,255,${1-q})`;g.fillRect(R(tx+Math.cos(a)*q*18),R(ty-4+Math.sin(a)*q*10),2,2);}if(d<0.36)S.shake=Math.max(S.shake||0,2);}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
FX.hands=(v,el,p,cam)=>{const px=v.x-cam.x,gy=v.y-cam.y,fade=cl((v.T-el)/0.4,0,1);tint('40,10,60',.3*fade*cl(el/0.2,0,1));const n=Math.max(4,v.tg.length);
  for(let i=0;i<n;i++){const tp=tgPos(v,i,cam)||{x:px+v.face*(40+i*22),gy};const t0=i*0.05,d=el-t0;if(d<=0)continue;const rise=cl(d/0.25,0,1),pull=cl((d-0.45)/0.5,0,1);const hx=tp.x+(px+v.face*18-tp.x)*pull*.85,hy=tp.gy;const h=26*rise;
    g.fillStyle=`rgba(30,10,45,${.9*fade})`;g.fillRect(R(hx-4),R(hy-h),8,R(h));for(let f=0;f<4;f++){g.fillRect(R(hx-6+f*4),R(hy-h-6-(f%3)*2),2,7);}
    g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(190,120,255,${.8*fade})`;g.strokeRect(R(hx-5)+.5,R(hy-h)+.5,10,R(h));glow(hx,hy-h,12,'170,90,255',.6*fade);g.globalCompositeOperation='source-over';
    if(pull>0&&pull<1){g.strokeStyle=`rgba(170,100,240,${.6*fade})`;g.beginPath();g.moveTo(hx,hy-h);g.lineTo(px,gy-10);g.stroke();}}
  if(el>1.1&&el<1.4){shake(v,'a',4);tint('180,110,255',.35*(1-(el-1.1)/.3));}};
/* ---- 브란 ---- */
FX.slam=(v,el,p,cam)=>{const rnd=rng(v.seed),gy=v.y-cam.y;for(let k=0;k<3;k++){const t0=k*0.35,d=el-t0;if(d<0)continue;const x=frontX(v,cam,70+(k-1)*36);const fall=cl(d/0.14,0,1),y=-40+(gy-14+40)*fall;
    if(d<0.6){const a=cl(1-(d-0.3)/0.3,0,1);g.globalAlpha=a;for(let yy=-40;yy<y-14;yy+=6){g.fillStyle=(R(yy/6)%2)?'#c9a55a':'#8a6a2a';g.fillRect(R(x)-2,R(yy),4,5);}
      g.fillStyle='#2e2a30';g.fillRect(R(x-14),R(y-14),28,28);g.fillStyle='#e8c070';g.fillRect(R(x-10),R(y-10),20,3);g.fillRect(R(x-10),R(y+7),20,3);g.fillRect(R(x-2),R(y-6),4,12);g.globalAlpha=1;}
    if(fall>=1){shake(v,'s'+k,4);const q=cl((d-0.14)/0.45,0,1);g.strokeStyle=`rgba(240,200,110,${1-q})`;g.lineWidth=2;g.beginPath();g.ellipse(x,gy,8+q*70,3+q*6,0,0,7);g.stroke();
      for(let i=0;i<10;i++){const a=rnd()*3.14;g.fillStyle=`rgba(200,180,140,${1-q})`;g.fillRect(R(x+Math.cos(a)*q*40*(rnd()+.5)),R(gy-Math.sin(a)*q*24),3,3);}}}g.lineWidth=1;};
FX.seals=(v,el,p,cam)=>{const rnd=rng(v.seed),gy=v.y-cam.y,W=VW();for(let i=0;i<12;i++){const t0=0.05+i*0.16,d=el-t0;if(d<0)continue;const tp=tgPos(v,i%Math.max(1,v.tg.length),cam);const x=(tp?tp.x:frontX(v,cam,30+rnd()*160))+(rnd()-.5)*24,ty=tp?tp.gy:gy;
    if(d<0.2){const q=d/0.2,y=-20+(ty-8+20)*q;g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,120,40,.5)';g.fillRect(R(x)-3,R(y-26),6,24);g.globalCompositeOperation='source-over';
      g.fillStyle='#b8321e';g.beginPath();g.arc(x,y,8,0,7);g.fill();g.fillStyle='#ffd27a';g.fillRect(R(x)-4,R(y)-4,8,8);g.fillStyle='#b8321e';g.fillRect(R(x)-2,R(y)-2,4,4);}
    else if(d<1.0){const q=(d-0.2)/0.8;if(d<0.25)S.shake=Math.max(S.shake||0,2);g.globalCompositeOperation='lighter';glow(x,ty-2,18*(1-q)+6,'255,110,40',.9*(1-q));
      g.strokeStyle=`rgba(255,190,90,${1-q})`;g.lineWidth=2;g.beginPath();g.ellipse(x,ty-1,10+q*6,3,0,0,7);g.stroke();g.strokeRect(R(x)-4+.5,R(ty)-6+.5,8,4);
      for(let k=0;k<6;k++){g.fillStyle=`rgba(255,${150+k*15},60,${1-q})`;g.fillRect(R(x+(k-2.5)*5*q*2),R(ty-4-q*16*(1+(k%2))),2,2);}g.globalCompositeOperation='source-over';}}g.lineWidth=1;};
FX.ledger=(v,el,p,cam)=>{const rnd=rng(v.seed),gy=v.y-cam.y,x=frontX(v,cam,58);const fall=cl(el/0.35,0,1);const fade=cl((v.T-el)/0.4,0,1);
  if(fall<1){const y=-50+(gy-12+50)*fall*fall;const ang=(1-fall)*0.8*v.face;g.save();g.translate(x,y);g.rotate(ang);g.fillStyle='#5a3418';g.fillRect(-34,-12,68,24);g.fillStyle='#efe2c0';g.fillRect(-31,-10,30,20);g.fillRect(1,-10,30,20);g.fillStyle='#7a4a24';g.fillRect(-1,-12,2,24);g.fillStyle='#b08a50';for(let i=0;i<4;i++){g.fillRect(-27,-6+i*4,22,1);g.fillRect(5,-6+i*4,22,1);}g.restore();}
  else{shake(v,'a',7);const d=el-0.35,q=cl(d/0.7,0,1);g.globalAlpha=fade;g.fillStyle='#5a3418';g.fillRect(R(x-36),R(gy-8),72,8);g.fillStyle='#efe2c0';g.fillRect(R(x-33),R(gy-10),66,3);g.globalAlpha=1;
    g.strokeStyle=`rgba(230,210,170,${1-q})`;g.lineWidth=3;g.beginPath();g.ellipse(x,gy,20+q*110,4+q*8,0,0,7);g.stroke();
    g.strokeStyle=`rgba(40,30,20,${fade})`;g.lineWidth=1;for(let i=0;i<6;i++){g.beginPath();g.moveTo(x,gy);let cx=x,cy=gy;for(let k=0;k<4;k++){cx+=(i<3?-1:1)*(8+rnd()*10);cy+=(rnd()-.5)*3;g.lineTo(cx,cy);}g.stroke();}
    for(let i=0;i<14;i++){const a=-0.2-rnd()*2.7,sp=60+rnd()*80;const sx=x+Math.cos(a)*sp*d,sy=gy-10+Math.sin(a)*sp*d+60*d*d;g.save();g.translate(sx,sy);g.rotate(d*8+i);g.fillStyle=`rgba(245,236,210,${fade})`;g.fillRect(-4,-3,8,6);g.fillStyle=`rgba(150,120,80,${fade})`;g.fillRect(-3,-1,6,1);g.restore();}}g.lineWidth=1;};
FX.ink=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),gy=v.y-cam.y,fade=cl((v.T-el)/0.6,0,1);
  const wx=v.face>0?-80+cl(el/0.35,0,1)*(W+160):W+80-cl(el/0.35,0,1)*(W+160);if(el<0.45){g.fillStyle='rgba(12,10,30,.75)';g.fillRect(R(wx-40),0,80,H);}if(el<0.1)shake(v,'a',4);
  for(let i=0;i<16;i++){const t0=0.08+i*0.045,d=el-t0;if(d<0)continue;const tp=tgPos(v,i%Math.max(1,v.tg.length),cam);const x=tp&&i<v.tg.length*1?tp.x:rnd()*W,y=tp&&i<v.tg.length?tp.y:gy-rnd()*120;const r=(6+rnd()*14)*cl(d/0.12,0,1);
    g.globalAlpha=.85*fade;g.fillStyle='#15122a';g.beginPath();g.arc(x,y,r,0,7);g.fill();for(let k=0;k<5;k++){const a=rnd()*6.283;g.beginPath();g.arc(x+Math.cos(a)*r*1.2,y+Math.sin(a)*r*1.2,r*.3,0,7);g.fill();}
    g.fillRect(R(x-1),R(y),2,R(r+d*30));g.fillStyle='#3a3470';g.beginPath();g.arc(x-r*.3,y-r*.3,r*.25,0,7);g.fill();g.globalAlpha=1;}};
FX.furnace=(v,el,p,cam)=>{const rnd=rng(v.seed),gy=v.y-cam.y,x0=frontX(v,cam,14),x1=frontX(v,cam,210),a=cl(el/0.3,0,1)*cl((v.T-el)/0.5,0,1);const L=Math.min(x0,x1),Rr=Math.max(x0,x1),pulse=.75+.25*Math.max(0,Math.cos(el*Math.PI*4));
  g.globalCompositeOperation='lighter';for(let x=L;x<Rr;x+=4){const h=4+Math.sin(x*.15+el*5)*2;g.fillStyle=`rgba(255,90,20,${.65*a*pulse})`;g.fillRect(R(x),R(gy-h),4,R(h)+2);g.fillStyle=`rgba(255,190,70,${.6*a*pulse})`;g.fillRect(R(x),R(gy-h*.5),4,2);}
  glow((L+Rr)/2,gy,(Rr-L)*.6,'255,100,30',.35*a*pulse);
  for(let i=0;i<14;i++){const life=(el*.9+i/14)%1,x=L+(i*37%100)/100*(Rr-L);g.fillStyle=`rgba(255,220,120,${a*(1-life)})`;g.beginPath();g.arc(x,gy-3-life*3,1+life*4,0,7);g.fill();}
  for(let i=0;i<40;i++){const life=(el*.6+rnd())%1,x=L+rnd()*(Rr-L)+Math.sin(el*3+i)*4;g.fillStyle=`rgba(255,${140+R(rnd()*80)},60,${a*(1-life)})`;g.fillRect(R(x),R(gy-life*80),2,2);}
  g.globalCompositeOperation='source-over';for(let i=0;i<6;i++){const x=L+(i+.5)/6*(Rr-L);g.strokeStyle=`rgba(255,200,150,${.12*a})`;g.beginPath();for(let y=0;y<60;y+=4)g.lineTo(x+Math.sin(y*.2+el*6+i)*3,gy-6-y);g.stroke();}};
FX.forgive=(v,el,p,cam)=>{const rnd=rng(v.seed),px=P.x+P.w/2-cam.x,py=P.y+P.h/2-cam.y,fade=cl((v.T-el)/0.5,0,1);if(el<0.1)shake(v,'a',4);g.globalCompositeOperation='lighter';
  for(let k=0;k<3;k++){const q=cl((el-k*0.15)/0.9,0,1);if(q<=0||q>=1)continue;g.strokeStyle=`rgba(255,215,120,${1-q})`;g.lineWidth=3;g.beginPath();g.arc(px,py,10+q*300,0,7);g.stroke();}
  g.strokeStyle=`rgba(255,225,140,${.8*fade})`;g.lineWidth=2;g.beginPath();g.arc(px,py+8,24,Math.PI,0);g.stroke();glow(px,py,30,'255,215,120',.35*fade);
  const sq=cl(el/0.3,0,1);g.fillStyle=`rgba(255,226,150,${fade*sq})`;const sy=py-38;g.fillRect(R(px-1),R(sy-8),2,14);g.fillRect(R(px-14),R(sy-8),28,2);const tilt=Math.sin(el*3)*3*(1-p);g.fillRect(R(px-16),R(sy-2+tilt),8,2);g.fillRect(R(px+8),R(sy-2-tilt),8,2);
  g.globalCompositeOperation='source-over';for(let i=0;i<22;i++){const a=rnd()*6.283,sp=40+rnd()*90,d=el;const sx=px+Math.cos(a)*sp*d,sy2=py+Math.sin(a)*sp*d*.6-30*d;g.save();g.translate(sx,sy2);g.rotate(d*6+i);g.globalAlpha=fade;g.fillStyle='#f3ead2';g.fillRect(-4,-3,8,6);g.fillStyle=i%2?'#c43a2a':'#8a7a60';g.fillRect(-3,-1,6,1);g.restore();}g.globalAlpha=1;g.lineWidth=1;};
FX.aira=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),gy=v.y-cam.y,px=v.x-cam.x,fade=cl((v.T-el)/0.5,0,1)*cl(el/0.25,0,1);tint('20,40,90',.45*fade);
  g.globalCompositeOperation='lighter';for(let x=0;x<W;x+=3){const y=26+Math.sin(x*.03+el*2)*10+Math.sin(x*.011)*8;g.fillStyle=`rgba(90,255,200,${.25*fade})`;g.fillRect(x,R(y),3,10);g.fillStyle=`rgba(120,180,255,${.18*fade})`;g.fillRect(x,R(y+10),3,8);}g.globalCompositeOperation='source-over';
  for(let i=0;i<90;i++){const x=(rnd()*W+el*(60+rnd()*60)*-v.face+W)%W,y=(rnd()*H+el*(80+rnd()*60))%H;g.fillStyle=`rgba(255,255,255,${.85*fade})`;g.fillRect(R(x),R(y),2,2);}
  for(let i=0;i<34;i++){const x=(i+.5)/34*W+(rnd()-.5)*8,t0=0.15+Math.abs(x-px)/W*0.6,q=cl((el-t0)/0.12,0,1);if(q<=0)continue;spike(x,gy,(16+rnd()*30)*q,4+rnd()*4,fade,'#a9dcf5','#f2fbff');}
  if(el>0.15&&el<0.2)shake(v,'a',5);};
FX.thunder=(v,el,p,cam)=>{const rnd=rng(v.seed),W=VW(),H=VH(),gy=v.y-cam.y,fade=cl((v.T-el)/0.4,0,1)*cl(el/0.25,0,1);tint('20,20,40',.35*fade);
  for(let x=0;x<W;x+=6){const h=14+Math.sin(x*.09+el*1.5)*5+Math.sin(x*.031)*6;g.fillStyle=`rgba(50,52,70,${.95*fade})`;g.fillRect(x,0,6,R(h));g.fillStyle=`rgba(80,84,105,${.9*fade})`;g.fillRect(x,R(h-4),6,4);}
  for(let i=0;i<20;i++){const t0=0.15+i*0.14,d=el-t0;if(d<0||d>0.22)continue;const tp=tgPos(v,i%Math.max(1,v.tg.length),cam);const x=tp?tp.x+(rnd()-.5)*10:frontX(v,cam,20+rnd()*200),y1=tp?tp.gy:gy;const r2=rng(v.seed+i);
    g.globalCompositeOperation='lighter';bolt(x+(r2()-.5)*30,16,x,y1,9,r2,`rgba(255,250,170,${1-d/0.22})`,3,12);const r3=rng(v.seed+i);bolt(x+(r3()-.5)*30,16,x,y1,9,r3,`rgba(255,255,255,${1-d/0.22})`,1,12);glow(x,y1,20,'255,240,160',(1-d/0.22));g.globalCompositeOperation='source-over';
    if(d<0.05){tint('240,240,255',.3);S.shake=Math.max(S.shake||0,3);}}g.lineWidth=1;};
FX.names=(v,el,p,cam)=>{const px=P.x+P.w/2-cam.x,py=P.y+P.h/2-cam.y;const a=cl(el/0.3,0,1)*cl((v.T-el)/0.3,0,1);
  if(el<8){for(let k=0;k<3;k++){const ph=el*2+k*2.094;g.globalCompositeOperation='lighter';for(let j=0;j<20;j++){const t=j/20*6.283;const x=px+Math.cos(t+ph)*(20+k*5),y=py+Math.sin(t+ph)*(8+k*2)*Math.cos(ph*.5);g.fillStyle=j%2?`rgba(240,200,110,${.9*a})`:`rgba(160,120,60,${.9*a})`;g.fillRect(R(x)-1,R(y)-1,3,3);}g.globalCompositeOperation='source-over';}
    const tick=el%0.8;if(tick<0.25&&el>0.2){const q=tick/0.25;const n=Math.max(1,v.tg.length);for(let i=0;i<n;i++){const tp=tgPos(v,i,cam);if(!tp)continue;g.strokeStyle=`rgba(255,215,120,${.9*(1-q)})`;g.lineWidth=2;g.beginPath();g.moveTo(px,py);g.quadraticCurveTo((px+tp.x)/2,Math.min(py,tp.y)-30,tp.x,tp.y);g.stroke();
      g.globalCompositeOperation='lighter';glow(tp.x,tp.y,10,'255,210,110',.8*(1-q));g.globalCompositeOperation='source-over';}}}
  else{const d=el-8,q=cl(d/0.4,0,1);shake(v,'a',7);g.globalCompositeOperation='lighter';tint('255,230,160',.5*(1-q));for(let k=0;k<3;k++){const x=px+(k-1)*60,y=py-10;g.strokeStyle=`rgba(255,215,120,${1-q})`;g.lineWidth=3;g.beginPath();g.arc(x,y,14+q*40,0,7);g.stroke();g.strokeRect(R(x-8),R(y-8),16,16);glow(x,y,40,'255,210,110',.7*(1-q));}g.globalCompositeOperation='source-over';}
  g.lineWidth=1;};

const _drawVFXUlt=drawVFX;
drawVFX=function(cam){_drawVFXUlt(cam);for(const v of vfx){if(v.k!=='ufx')continue;const f=FX[v.fx];if(!f)continue;const el=v.T-v.t,p=cl(el/v.T,0,1);
  g.save();try{f(v,el,p,cam);}catch(e){}g.restore();}};
window.ULT_FX_IDS=ULT_FX_IDS;
})();
