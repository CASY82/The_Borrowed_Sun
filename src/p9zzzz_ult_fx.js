/* ===== 1탄 각성 궁극기 고유 연출 18종 =====
   피해·판정·쿨타임은 그대로 두고, 그림만 더한다. 시전에 성공했을 때(쿨타임이 새로 걸렸을 때)만 연출을 띄운다.
   시간은 스킬 설명과 맞춘다(예: 하늘이 열리는 밤 3초 별똥 20개, 용광로 6초, 세 사람의 이름 8초). */
(function(){
const ULT={s1_rings:'rings',s1b_ult:'pillar',s1c_ult:'winter',s2_ontime:'noon',s2b_ult:'tide',s2w_ult:'storm',s3_again:'again',s3b_ult:'meteor',s3c_ult:'hands',
  b1_all:'slam',b1b_ult:'seals',b1c_ult:'ledger',b2a_ult:'ink',b2b_ult:'furnace',b2_forgive:'forgive',b3a_ult:'aira',b3b_ult:'thunder',b3_names:'names'};
const DUR={rings:1.5,pillar:1.3,winter:1.8,noon:2.2,tide:2.0,storm:2.0,again:6.6,meteor:3.3,hands:1.8,slam:1.5,seals:2.4,ledger:1.4,ink:1.8,furnace:6.2,forgive:2.0,aira:2.6,thunder:3.2,names:8.4};
/* 도트로 옮길 때 쓰는 색 (PIX.PAL 이름): 첫 이름의 가장 어두운 색이 테두리 */
const PALS={rings:['shock'],pillar:['fire'],winter:['frost'],noon:['sun'],tide:['water'],storm:['wind'],again:['sun'],meteor:['night','shock'],hands:['shadow'],
  slam:['bind','gold'],seals:['seal','fire'],ledger:['crush','paper'],ink:['ink'],furnace:['fire'],forgive:['guard','paper','gold'],aira:['frost','wind'],thunder:['shock','smoke'],names:['bind','gold']};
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
const tint=(col,a)=>PIX.wash(col,a);
function tgPos(v,i,cam){const t=v.tg[i];if(!t)return null;const e=t.e;if(e&&!e.gone){t.x=e.x+e.w/2;t.y=e.y+e.h/2;t.gy=e.y+e.h;}return {x:t.x-cam.x,y:t.y-cam.y,gy:t.gy-cam.y};}
function frontX(v,cam,d){return v.x-cam.x+v.face*d;}
function spike(x,gy,h,w,a,c1,c2){g.globalAlpha=a;g.fillStyle=c1;g.beginPath();g.moveTo(x-w,gy);g.lineTo(x,gy-h);g.lineTo(x+w,gy);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(x-w*.35,gy);g.lineTo(x,gy-h*.9);g.lineTo(x+w*.2,gy);g.closePath();g.fill();g.globalAlpha=1;}
function shake(v,key,n){if(!v.flags[key]){v.flags[key]=1;S.shake=Math.max(S.shake||0,n);}}

/* ---- 세온 ---- */
const FX={};
FX.pillar=(v,el,p,cam)=>{const rnd=rng(v.seed),x=frontX(v,cam,44),gy=v.y-cam.y;const rise=cl(el/0.15,0,1),fade=cl((v.T-el)/0.35,0,1);const top=gy-(gy+10)*rise,W=34*(0.6+0.4*rise);
  if(el<0.12)shake(v,'a',4);g.globalCompositeOperation='lighter';
  glow(x,gy,70,'255,120,40',.45*fade);
  for(let yy=gy;yy>top;yy-=6){const k=(gy-yy)/(gy-top+1),wob=Math.sin(yy*0.21+el*28)*4*(1-k*.5),ww=W*(1-k*0.35);
    g.fillStyle=`rgba(255,90,30,${.55*fade})`;g.fillRect(R(x-ww/2+wob),R(yy-6),R(ww),6);
    g.fillStyle=`rgba(255,170,60,${.7*fade})`;g.fillRect(R(x-ww*.32+wob),R(yy-6),R(ww*.64),6);
    g.fillStyle=`rgba(255,240,180,${.85*fade})`;g.fillRect(R(x-ww*.13+wob*.5),R(yy-6),R(ww*.26),6);}
  for(let i=0;i<34;i++){const s=rnd(),life=(el*1.6+s)%1,ex=x+(rnd()-.5)*W*1.6+Math.sin(el*6+i)*6,ey=gy-life*(gy+10);g.fillStyle=`rgba(255,${180+R(rnd()*60)},80,${fade*(1-life)})`;g.fillRect(R(ex),R(ey),2,2);}
  g.globalCompositeOperation='source-over';g.globalAlpha=.5*fade;g.fillStyle='#3a1a10';g.beginPath();g.ellipse(x,gy+1,W*.9,4,0,0,7);g.fill();g.globalAlpha=1;};
/* ---- 브란 ---- */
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
/* ---- 처음부터 도트로 그리는 궁극기: PIX 그림판에 바로 찍는다 (v, 지난 시간, 진행도, cam, 도구, 팔레트, 그림 번호) ---- */
const eo=z=>1-(1-z)*(1-z),TAU=Math.PI*2,NAT={
 /* 튕기는 섬광 고리: 적마다 십자 빛과 고리 */
 rings(v,el,p,cam,X,Q,f){const q=Q.shock,rnd=rng(v.seed),px=v.x-cam.x,py=v.y-cam.y-12,n=Math.max(6,v.tg.length);let lx=px,ly=py;for(let i=0;i<n;i++){const d=el-i*.085,tp=tgPos(v,i,cam)||{x:px+v.face*(30+i*16)+(rnd()-.5)*30,y:py-10+(rnd()-.5)*40};
   if(d>0&&d<.24){X.keep(1-d*2);X.line(lx,ly,tp.x,tp.y,d<.1?5:3,q[3]);X.line(lx,ly,tp.x,tp.y,d<.1?3:1,q[4]);}
   if(d>0&&d<.6){const z=d/.6;X.keep(z<.4?1:1.4*(1-z));X.ring(tp.x,tp.y,6+24*eo(z),3,q[3]);X.ring(tp.x,tp.y,3+13*eo(z),2,q[4]);for(let k=0;k<4;k++)X.ray(tp.x,tp.y,k*TAU/4+z,2,(k%2?14:26)*(1-z*.6),6*(1-z)+1,q[4]);}lx=tp.x;ly=tp.y;}},
 /* 겨울 빛: 비추는 등불 줄기가 훑고 간 자리마다 얼음 기둥이 선다 */
 winter(v,el,p,cam,X,Q,f){const q=Q.frost,rnd=rng(v.seed),px=v.x-cam.x,gy=v.y-cam.y,fade=cl((v.T-el)/.45,0,1);tint('170,220,255',.2*fade*cl(el/.2,0,1));
   const sw=cl(el/.8,0,1),an=(v.face>0?-.5+.62*sw:Math.PI+.5-.62*sw);if(sw<1){for(let d=14;d<330;d+=1){const w=2+d*.07;X.keep(.34);for(let k=-w;k<=w;k+=1)X.px(px+Math.cos(an)*d-Math.sin(an)*k,gy-26+Math.sin(an)*d+Math.cos(an)*k,q[3]);X.keep(1);X.px(px+Math.cos(an)*d,gy-26+Math.sin(an)*d,q[4]);}}
   X.keep(fade);for(let i=0;i<17;i++){const x=px+v.face*(16+i*16)+(rnd()-.5)*8,h=20+rnd()*34,w=5+rnd()*4,t=cl((el-.12-i*.035)/.14,0,1);if(t<=0)continue;X.spike(x,gy+1,h*eo(t),w,(rnd()-.5)*.3,q);X.spike(x+7*v.face,gy+1,h*.5*t,4,.25*v.face,q);if(t>=1&&i%3===0)X.sprite(X.SP.sparkS,x,gy-h-3-(f+i)%4,q);}
   X.keep(fade);for(let i=0;i<20;i++){const x=(rnd()*480+el*30)%480,y=(rnd()*270+el*50)%270;X.sprite(i%4?X.SP.flakeS:X.SP.flake,x,y,q);}},
 /* 정오: 살이 빨려 들어 해가 되고, 터지며 온 하늘에 빛살을 편다 */
 noon(v,el,p,cam,X,Q,f){const q=Q.sun,px=v.x-cam.x,py=v.y-cam.y-70;if(el<1){for(let i=0;i<18;i++){const a=i/18*TAU+el*.8,d=(1-((el*2.2+i*.13)%1))*210+16;X.ray(px+Math.cos(a)*(d+22),py+Math.sin(a)*(d+22),a+Math.PI,0,22,4,q[i%2?3:4]);}X.sun(px,py,4+el*15,f,q,12);return;}
   const d=el-1,fade=cl((v.T-el)/.5,0,1);shake(v,'a',6);tint('255,248,225',.8*cl(1-d/.3,0,1));for(let i=0;i<16;i++){const a=i/16*TAU+d*.5,L=(i%2?150:330)*eo(cl(d/.25,0,1));X.keep(.55*fade);for(let t=30;t<L;t++){const w=1+t*(i%2?.03:.05);for(let k=-w;k<=w;k++)X.px(px+Math.cos(a)*t-Math.sin(a)*k,py+Math.sin(a)*t+Math.cos(a)*k,q[Math.abs(k)<w*.5?4:3]);}}
   X.keep(fade);X.sun(px,py,24,f,q,16);const z=cl(d/.7,0,1);if(z<1){X.keep(1-z);X.ring(px,py,28+eo(z)*230,5,q[3]);}},
 /* 밀물: 말린 물마루가 화면을 가로지르고 뒤로 물결이 겹겹이 찬다 */
 tide(v,el,p,cam,X,Q,f){const q=Q.water,rnd=rng(v.seed),W=480,gy=v.y-cam.y+6,d=v.face,lvl=Math.min(1,p*6,cl((1-p)*3.2,0,1)),fx=d>0?-60+p*1.45*(W+120):W+60-p*1.45*(W+120);if(el<.1)shake(v,'a',4);if(lvl<=0)return;
   const H=92*lvl,a=d>0?0:Math.max(0,fx),b=d>0?Math.min(W,fx):W;X.keep(.72);if(b>a)X.wave(a,b,gy,H*.62,-d*f*7,q,64);X.keep(1);if(b>a)X.wave(a,b,gy,H*.36,-d*f*11+20,q,40);
   /* 물마루: 뒤로 완만하고 앞으로 말려 넘어가는 벽 */for(let u=0;u<96;u++){const x=fx-d*u,h=H*(.4+.72*Math.exp(-Math.max(0,u-12)/30))*(u<12?.62+u*.032:1);for(let j=0;j<h;j++)X.px(x,gy-j,q[j>h-3?4:j>h-9?3:(j+u*.8+f*3)%22<3&&j>8?3:j>h*.3?2:1]);}
   const r=25*(.4+.6*lvl),lx=fx-d*9,ly=gy-H*.92;for(let i=0;i<=30;i++){const t=i/30*2.7,x=lx+d*Math.sin(t)*r,y=ly-Math.cos(t)*r*.8+r*.55,w=9*(1-i/38);X.disc(x,y,w,q[2]);X.disc(x-d,y-w*.35,w*.55,q[3]);}
   for(let i=0;i<10;i++){const t=i/9*2.5;X.puff(lx+d*Math.sin(t)*(r+4),ly-Math.cos(t)*(r+4)*.8+r*.55,3+(i+f)%3,Q.foam);}
   for(let i=0;i<20;i++){const t=((f*.07+rnd())%1),x=fx-d*(rnd()*60-30)+d*t*26,y=gy-H*(.7+rnd()*.5)-Math.sin(t*Math.PI)*22;X.sprite(i%3?X.SP.dropS:X.SP.drop,x,y,q);}},
 /* 폭풍: 적마다 회오리가 서고 칼바람이 화면을 가른다 */
 storm(v,el,p,cam,X,Q,f){const q=Q.wind,rnd=rng(v.seed),fade=cl((v.T-el)/.4,0,1)*cl(el/.2,0,1),gy=v.y-cam.y;tint('60,90,90',.25*fade);X.keep(.7*fade);for(let i=0;i<26;i++){const sp=420+rnd()*300,y=rnd()*250,l=22+rnd()*40;let x=(rnd()*480+el*sp)%560-40;if(v.face<0)x=480-x;X.line(x,y,x-v.face*l,y-l*.2,i%4?1:2,q[i%3?3:4]);}
   const n=Math.max(3,Math.min(4,v.tg.length)),r=eo(cl(el/.4,0,1));for(let k=0;k<n;k++){const tp=tgPos(v,k,cam)||{x:(k+1)*480/(n+1),gy};X.keep(fade*.92);X.twister(tp.x,tp.gy+2,(78+k%2*26)*r,(24+k%2*7)*r,f+k*5,q);}
   X.keep(fade);for(let i=0;i<5;i++){const z=(el*1.1+i*.2)%1,x=v.face>0?z*560-40:520-z*560;X.crescent(x,gy-24-(i*37)%110,15,v.face>0?Math.PI:0,.36,q);}},
 /* 하늘이 열리는 밤: 별자리가 켜지고 별똥 스무 개가 떨어진다 */
 meteor(v,el,p,cam,X,Q,f){const q=Q.shock,b=Q.night,rnd=rng(v.seed),gy=v.y-cam.y,fade=cl((v.T-el)/.4,0,1)*cl(el/.3,0,1);tint('10,14,40',.45*fade);X.keep(fade);let px=0,py=0;for(let i=0;i<9;i++){const x=28+i*53+(rnd()-.5)*22,y=22+rnd()*58;if(i&&el>i*.05){X.keep(.5*fade);X.line(px,py,x,y,1,b[4]);X.keep(fade);}if(el>i*.05)X.sprite((f+i)%5?X.SP.sparkS:X.SP.spark,x,y,q);px=x;py=y;}for(let i=0;i<30;i++)X.px(rnd()*480,rnd()*130,(f+i)%7?b[3]:q[4]);
   for(let i=0;i<20;i++){const d=el-.15-i*.14,tp=tgPos(v,i%Math.max(1,v.tg.length),cam),tx=(tp?tp.x:48+rnd()*384)+(rnd()-.5)*30,ty=tp?tp.gy:gy;if(d<=0||d>.86)continue;if(d<.32){const z=d/.32,x=tx+110*(1-z),y=-30+(ty+30)*z,L=Math.hypot(110,ty+30),ux=110/L,uy=-(ty+30)/L;X.keep(1);for(let k=13;k>0;k--)X.disc(x+ux*k*5,y+uy*k*5,5.5-k*.38,b[k>8?2:k>4?3:4]);X.ball(x,y,7,q);for(let k=0;k<5;k++)X.ray(x,y,k*TAU/5+f*.5,4,12,4,q[4]);}
    else{const z=(d-.32)/.54;if(d<.36)S.shake=Math.max(S.shake||0,2);X.keep(z<.4?1:1.5*(1-z));for(let k=0;k<5;k++)X.ray(tx,ty-6,k*TAU/5-Math.PI/2,2,30*eo(z)+4,8*(1-z)+1,q[k%2?3:4]);X.ell(tx,ty,8+z*30,3+z*5,b[3],2);for(let k=0;k<6;k++)X.sprite(X.SP.sparkS,tx+Math.cos(k+i)*z*32,ty-8-Math.sin(k*.9)*z*26,q);}}},
 /* 먹 붓질: 굵은 붓 한 획이 화면을 긋고, 적마다 먹이 튀어 흘러내린다 */
 ink(v,el,p,cam,X,Q,f){const q=Q.ink,rnd=rng(v.seed),gy=v.y-cam.y,d=v.face,fade=cl((v.T-el)/.6,0,1),z=cl(el/.32,0,1);if(el<.1)shake(v,'a',4);const w0=cl((1.15-el)/.6,0,1);if(w0>0){const x0=d>0?-20:500,L=540*eo(z);X.keep(w0);for(let k=-19;k<=19;k++){const hair=(k*k*7+k*13&15)/15,s=rnd()*24,e=L-hair*46-Math.abs(k)*1.4;for(let i=s;i<e;i++){const t=i/540;if(i>e-60&&hair>.55&&(i/5|0)%2)continue;X.px(x0+d*i,gy-34+Math.sin(t*4.6)*24+k,q[Math.abs(k)>16?1:k<-11?4:k<-6?3:2]);}}}
   for(let i=0;i<14;i++){const t=el-.1-i*.045,tp=i<v.tg.length?tgPos(v,i,cam):null,x=tp?tp.x:rnd()*480,y=tp?tp.y:gy-14-rnd()*100,r=5+rnd()*8;if(t<0){rnd();continue;}X.keep(fade);const a=eo(cl(t/.14,0,1));X.splat(x,y,r*a,rng(v.seed+i),q,8);for(const o of [-r*.5,r*.3]){const l=Math.min(34,t*40);X.rect(x+o,y,2,l,q[2]);X.disc(x+o+.5,y+l,2,q[1]);}}},
 /* 그림자 손: 땅에서 솟아 움켜쥐고 끌어당긴다 */
 hands(v,el,p,cam,X,Q,f){const q=Q.shadow,px=v.x-cam.x,gy=v.y-cam.y,fade=cl((v.T-el)/.4,0,1),n=Math.max(4,v.tg.length);tint('40,10,60',.3*fade*cl(el/.2,0,1));X.keep(fade);for(let i=0;i<n;i++){const tp=tgPos(v,i,cam)||{x:px+v.face*(40+i*22),gy},d=el-i*.05;if(d<=0)continue;const r=eo(cl(d/.25,0,1)),pull=cl((d-.45)/.5,0,1),x=tp.x+(px+v.face*18-tp.x)*pull*.85,y=tp.gy,h=40*r,grip=cl((d-.25)/.12,0,1);X.ell(x,y,13,3,q[1],0);
    for(let j=0;j<h;j++){const o=Math.sin(j*.16+f*.4)*2,w=5-j*.04;X.rect(x+o-w,y-j,w*2,1,q[2]);X.px(x+o-w,y-j,q[3]);}const hx=x+Math.sin(h*.16+f*.4)*2,hy=y-h;X.disc(hx,hy,8,q[2]);X.disc(hx-1,hy-1,5,q[3]);for(let k=0;k<5;k++){const a=-Math.PI/2+(k-2)*.5,l=13-Math.abs(k-2)*1.5,cx=hx+Math.cos(a)*l,cy=hy+Math.sin(a)*l;X.line(hx+Math.cos(a)*6,hy+Math.sin(a)*6,cx,cy,4,q[3]);X.line(cx,cy,cx-Math.cos(a)*grip*4-(k-2)*grip,cy-7+grip*9,3,q[4]);}
    if(pull>0&&pull<1){X.keep(.6);X.line(hx,hy,px,gy-10,2,q[3]);X.keep(fade);}}if(el>1.1&&el<1.4){shake(v,'a',4);tint('180,110,255',.3*(1-(el-1.1)/.3));}},
 /* 낙뢰: 먹구름 아래로 굵은 벼락 스무 줄기 */
 thunder(v,el,p,cam,X,Q,f){const q=Q.shock,s=Q.smoke,rnd=rng(v.seed),gy=v.y-cam.y,fade=cl((v.T-el)/.4,0,1)*cl(el/.25,0,1);tint('20,20,40',.35*fade);X.keep(fade);for(let i=0;i<25;i++)X.puff(i*20,6+Math.sin(i*1.9+f*.1)*4,13+(i*7%6),s);
   for(let i=0;i<20;i++){const d=el-.15-i*.14,tp=tgPos(v,i%Math.max(1,v.tg.length),cam),x=tp?tp.x+(rnd()-.5)*10:frontX(v,cam,20+rnd()*200),y=tp?tp.gy:gy;if(d<0||d>.4)continue;const z=d/.4,h=rng(v.seed+i*9+(d<.12?0:1));if(z<.7){X.keep(z<.35?1:.6);X.bolt(x+(h()-.5)*50,16,x,y,h,q,z<.35?6:2,true);}X.keep(1-z);for(let k=0;k<7;k++)X.ray(x,y-2,Math.PI+k*Math.PI/6,4+z*10,14+z*26,4,q[k%2?3:4]);X.ell(x,y,8+z*24,3+z*4,q[3],2);if(d<.05){tint('240,240,255',.3);S.shake=Math.max(S.shake||0,3);}}},
 /* 다시, 처음부터: 작은 해 셋이 돌며 여섯 칸을 채우고, 차면 큰 해가 떨어진다 */
 again(v,el,p,cam,X,Q,f){const q=Q.sun,px=P.x+P.w/2-cam.x,py=P.y+P.h/2-cam.y;if(el<6){const a=cl(el/.3,0,1);X.keep(.6*a);X.ell(px,py,34,14,q[2],2);X.keep(a);for(let i=0;i<3;i++){const n=el*3.2+i*TAU/3;for(let j=5;j>0;j--)X.disc(px+Math.cos(n-j*.16)*34,py+Math.sin(n-j*.16)*14,4.5-j*.7,q[j>3?1:2]);X.sun(px+Math.cos(n)*34,py+Math.sin(n)*14,6,f+i,q,8);}
    for(let i=0;i<6;i++){const n=-Math.PI/2+(i-2.5)*.42,on=el>=i+1;X.disc(px+Math.cos(n)*30,py-14+Math.sin(n)*24,on?4:3,q[on?3:1]);if(on)X.sprite(X.SP.sparkS,px+Math.cos(n)*30,py-14+Math.sin(n)*24,q);}return;}
   const d=el-6,z=cl(d/.6,0,1),sy=-40+(py+30)*cl(d/.15,0,1);shake(v,'a',7);tint('255,246,220',.7*(1-z));X.keep(z<.4?1:1.6*(1-z));for(let i=0;i<14;i++)X.ray(px,sy,i*TAU/14+z*.4,30,40+eo(z)*190,12*(1-z)+2,q[i%2?3:4]);X.sun(px,sy,32,f,q,14);X.ell(px,py+14,40+eo(z)*220,10+z*26,q[3],4);},
 /* 전액 청구: 사슬에 매단 커다란 추가 세 번 떨어진다 */
 slam(v,el,p,cam,X,Q,f){const q=Q.bind,o=Q.gold,rnd=rng(v.seed),gy=v.y-cam.y;for(let k=0;k<3;k++){const d=el-k*.35;if(d<0||d>.62)continue;const x=frontX(v,cam,70+(k-1)*46),z=cl(d/.14,0,1),y=-50+(gy+50)*z*z,a=cl(1-(d-.36)/.24,0,1);X.keep(a);X.chain(x,-12,x,y-46,o);X.oval(x,y-42,6,6,0,o[3],o[1]);
    for(let j=0;j<36;j++){const w=11+j*.36;X.rect(x-w,y-36+j,w*2,1,q[j<3?3:j>31?1:2]);X.rect(x-w,y-36+j,3,1,q[4]);X.rect(x+w-4,y-36+j,4,1,q[1]);}for(const j of [-28,-8])X.rect(x-14,y+j,28,3,o[3]);X.sprite(X.SP.seal,x,y-17,o);
    if(z>=1){shake(v,'s'+k,4);const e=cl((d-.14)/.45,0,1);X.keep(1-e);X.ell(x,gy,24+e*66,4+e*6,o[3],3);for(let i=0;i<9;i++){const n=-.3-i*.31;X.ray(x,gy,n,24+e*20,38+e*34,5,q[i%2?3:4]);}for(let i=0;i<6;i++)X.ball(x+(i-2.5)*16*(1+e),gy-Math.sin(e*Math.PI)*(16+rnd()*22),3,Q.smoke);}}},
 /* 세 사람의 이름: 이름 매듭 셋이 밧줄로 이어져 돌고, 박자마다 밧줄이 적을 때린다 */
 names(v,el,p,cam,X,Q,f){const q=Q.rope||Q.gold,px=P.x+P.w/2-cam.x,py=P.y+P.h/2-cam.y,a=cl(el/.3,0,1)*cl((v.T-el)/.3,0,1);if(el<8){const N=[0,1,2].map(k=>{const n=el*1.8+k*TAU/3;return [px+Math.cos(n)*38,py-2+Math.sin(n)*15];});X.keep(a);for(let k=0;k<3;k++){const A=N[k],B=N[(k+1)%3];for(let t=0;t<=1;t+=.02){const x=A[0]+(B[0]-A[0])*t,y=A[1]+(B[1]-A[1])*t+Math.sin(t*Math.PI)*7;X.rect(x-1,y-1,3,3,q[((t*50+f)|0)%4<2?3:2]);}}for(let k=0;k<3;k++){X.sprite(X.SP.knot,N[k][0],N[k][1],[Q.seal,Q.gold,Q.water][k]);}
    const c=el%.8;if(c<.25&&el>.2){const z=c/.25,n=Math.max(1,v.tg.length);for(let i=0;i<n;i++){const tp=tgPos(v,i,cam);if(!tp)continue;X.keep(1-z*.8);let lx=px,ly=py;for(let j=1;j<=16;j++){const t=j/16*cl(z*2.4,0,1),x=px+(tp.x-px)*t,y=py+(tp.y-py)*t-Math.sin(t*Math.PI)*34;X.line(lx,ly,x,y,3,q[j%2?3:2]);lx=x;ly=y;}if(z>.4)for(let k=0;k<6;k++)X.ray(tp.x,tp.y,k*TAU/6,3,9+z*12,4,q[k%2?3:4]);}}return;}
   const z=cl((el-8)/.4,0,1);shake(v,'a',7);tint('255,230,160',.45*(1-z));X.keep(1-z);for(let k=0;k<3;k++){const c=[Q.seal,Q.gold,Q.water][k],x=px+(k-1)*64;X.sprite(X.SP.knot,x,py-12,c,{s:3});X.ring(x,py-12,22+eo(z)*50,4,c[3]);}}
};

const _drawVFXUlt=drawVFX;
drawVFX=function(cam){_drawVFXUlt(cam);for(const v of vfx){if(v.k!=='ufx')continue;const f=FX[v.fx];if(!f&&!NAT[v.fx])continue;const el=Math.floor((v.T-v.t)*15)/15,p=cl(el/v.T,0,1);
  g.save();try{if(NAT[v.fx]){PIX.open(cam);PIX.line1(PIX.PAL[PALS[v.fx][0]]);NAT[v.fx](v,el,p,cam,PIX,PIX.PAL,Math.floor((v.T-v.t)*15));PIX.keep(1);PIX.flush();}else PIX.soft(cam,PALS[v.fx],()=>f(v,el,p,cam));}catch(e){if(typeof SKPX!=='undefined')SKPX.err='ult '+v.fx+' '+e.message;}g.restore();}};
window.ULT_FX_IDS=ULT_FX_IDS;
})();
