/* ===== 2탄 · 새벽 기본 스킬 고유 연출 17종 (q23 궁극기 연출과 같은 틀) =====
   피해·판정·쿨타임은 그대로 두고, 그림만 더한다. 시전에 성공했을 때(쿨타임이 새로 걸렸을 때)만 연출을 띄운다.
   공격 6(첫빛 던지기·빈손 치기·동트는 빛살·끌어오는 손·넓어지는 원·해돋이) · 방어 5(빛 껍질·엷어지기·매듭 실·차오르는 빛·그림자 없는 시간)는 새벽 몸에서 시작하고,
   동료 버프 6은 고른 동료(또는 빛을 받은 동료들)를 시전 순간에 붙잡아 두고 그 사람을 향해 그린다.
   또 와·빛 껍질·그림자 없는 시간은 실제 지속 시간 동안 이어진다. */
(function(){
const SK2={palm:'palm',push:'push',dayray:'dayray',sunrise:'sunrise',veil:'veil',fadeout:'fadeout',refill:'refill',noshade:'noshade',
  give1:'give',pull:'pull',chaing:'chain',lend:'lend',again:'again',share:'share',lens:'lens',thread:'thread',circle:'circle'};
const DUR={palm:0.95,push:0.5,dayray:0.75,sunrise:2.8,veil:12,fadeout:1.1,refill:5.4,noshade:10,
  give:0.75,pull:0.65,chain:1.0,lend:0.9,again:10,share:0.85,lens:0.8,thread:1.0,circle:1.15};
/* 도트로 옮길 때 쓰는 색 (PIX.PAL 이름) */
const PALS={palm:['sun'],push:['gold'],dayray:['sun'],sunrise:['fire','sun'],veil:['guard','gold'],fadeout:['guard'],refill:['leaf','sun'],noshade:['sun'],
  give:['gold'],pull:['bind','gold'],chain:['gold'],lend:['gold','fire'],again:['sun'],share:['guard','gold'],lens:['gold','frost'],thread:['bind','gold'],circle:['sun']};
const G2_SKILL_FX_IDS=Object.keys(SK2);
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),R=Math.round;
const dawnOn=()=>typeof g2On==='function'&&g2On()&&(!S.g2.pov||S.g2.pov==='dawn');

function spawn(k,pre){let T=DUR[k];if(k==='again'&&S.g2.againT>0)T=S.g2.againT+0.3;
  if(k==='noshade'&&C.seon.buf.noshade)T=C.seon.buf.noshade.t+0.3;if(k==='fadeout')T=P.inv+0.25;
  if(k==='veil'||k==='noshade')for(const o of vfx)if(o.k==='sfx2'&&o.fx===k)o.t=0;/* 다시 쓰면 앞의 것을 바꾼다 */
  const v={k:'sfx2',fx:k,t:T,T,x:P.x+P.w/2,y:P.y+P.h,face:P.face||1,seed:(Math.random()*1e9)|0,m:pre.m,got:[],tg:[],flags:{}};
  if(k==='chain')v.got=mates.filter(m=>!m.down&&(pre.st.get(m)||0)<3).slice(0,3);/* q3b 건넴 줄과 같은 순서 */
  if(k==='pull')v.tg=pre.all.filter(e=>e.g2mark>S.time+2.9);
  if(k==='palm')v.pr=proj[proj.length-1];
  if(k==='thread'||k==='circle')try{v.tg=live().filter(e=>Math.abs(e.x+e.w/2-v.x)<(k==='thread'?140:220)&&Math.abs(e.y+e.h-v.y)<90).slice(0,10);}catch(e){}
  vfx.push(v);return v;}
const _u=useSkill;useSkill=function(slot){const ch=A(),sid=ch&&ch.keys[slot],before=sid?(ch.cd[sid]||0):0,on=dawnOn()&&sid&&SK2[sid];let pre=null;
  if(on)pre={m:selMate(),st:new Map(mates.map(m=>[m,m.stage])),all:live().slice()};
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
function starAt(x,y,r,rot,col,a){g.fillStyle=`rgba(${col},${a})`;g.beginPath();for(let i=0;i<8;i++){const an=rot+i*Math.PI/4,rr=i%2?r*.32:r;const X=x+Math.cos(an)*rr,Y=y+Math.sin(an)*rr;i?g.lineTo(X,Y):g.moveTo(X,Y);}g.closePath();g.fill();}
/* 첫빛 던지기 · 손바닥이 번쩍이고, 네 갈래 별이 꼬리를 끌며 투사체를 따라 날아간다. 맞거나 사라진 자리에서 별이 갈라진다 */
FX.palm=(v,el,p,cam)=>{const d=dawnPos(cam),o=v.pr,alive=o&&proj.includes(o);v.tr=v.tr||[];if(alive){const x=o.x,y=o.y;if(!v.tr.length||v.tr[v.tr.length-1].x!==x)v.tr.push({x,y});if(v.tr.length>14)v.tr.shift();v.end=null;}else if(v.end==null)v.end=el;
  g.globalCompositeOperation='lighter';if(el<0.2){const k=el/0.2;glow(d.x+v.face*9,d.y-1,18*(1-k)+6,'255,232,170',1-k);g.strokeStyle=`rgba(255,248,220,${1-k})`;g.lineWidth=2;g.beginPath();g.ellipse(d.x+v.face*10,d.y-1,3+k*5,6+k*9,0,0,7);g.stroke();}
  const L=v.tr[v.tr.length-1];if(L){const f=alive?1:cl(1-(el-v.end)/0.3,0,1);v.tr.forEach((t,i)=>{const k=i/v.tr.length;g.fillStyle=`rgba(255,${200+R(k*50)},${120+R(k*90)},${k*.7*f})`;const w=1+k*4;g.fillRect(R(t.x-cam.x-4),R(t.y-cam.y-w/2),8,Math.max(1,R(w)));});
    const x=L.x-cam.x,y=L.y-cam.y;if(alive){glow(x,y,20,'255,222,140',.8);starAt(x,y,9,el*9,'255,250,225',1);}
    else if(f>0){glow(x,y,26*f,'255,222,140',.9*f);for(let i=0;i<6;i++){const an=i*1.047,r=(1-f)*26;starAt(x+Math.cos(an)*r,y+Math.sin(an)*r*.8,4*f+1,el*8,'255,240,190',f);}}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 빈손 치기 · 큰 빛 손바닥 자국이 0.14초 간격으로 두 번(위 · 아래) 앞을 밀어낸다 */
FX.push=(v,el,p,cam)=>{const d=dawnPos(cam),f=P.face||v.face;[0,0.14].forEach((t0,i)=>{const q=(el-t0)/0.3;if(q<=0||q>=1)return;if(!v.flags['h'+i]){v.flags['h'+i]=1;S.shake=Math.max(S.shake||0,2+i);}
    const e=1-(1-q)*(1-q),a=1-q,x=d.x+f*(12+e*30),y=d.y-4+(i?6:-5),s=1+e*.5;g.globalCompositeOperation='lighter';glow(x,y,26*s,'255,214,130',.55*a);
    g.save();g.translate(x,y);g.scale(f*s,s);g.fillStyle=`rgba(255,240,195,${.95*a})`;g.beginPath();g.ellipse(0,1,5,7,0,0,7);g.fill();for(let k=0;k<4;k++)g.fillRect(-5+k*3,R(-15+Math.abs(k-1.5)*2),2,9);g.fillRect(-8,-3,4,2);g.restore();
    g.strokeStyle=`rgba(255,226,150,${a})`;g.lineWidth=2;for(let k=0;k<2;k++){g.beginPath();g.arc(d.x+f*(4+e*30),d.y,16+k*7+e*8,f>0?-.8:Math.PI-.8,f>0?.8:Math.PI+.8);g.stroke();}
    for(let k=0;k<7;k++){const yy=y-14+k*4.5;g.fillStyle=`rgba(255,248,215,${a})`;g.fillRect(R(x+f*(8+e*(10+(k*7)%13))),R(yy),R(6*a)+1,1);}g.globalCompositeOperation='source-over';});g.lineWidth=1;};
/* 동트는 빛살 · 지평선처럼 가는 금이 먼저 그이고, 그 금이 벌어지며 240px 빛살이 두 번 쏟아진다 */
FX.dayray=(v,el,p,cam)=>{const d=dawnPos(cam),f=P.face||v.face,x0=d.x+f*8,len=240,y=P.y+11-cam.y;g.globalCompositeOperation='lighter';glow(x0,y,16,'255,214,130',.8*cl((v.T-el)/0.3,0,1));
  const line=cl(el/0.05,0,1);g.fillStyle=`rgba(255,248,220,${cl(1-el/0.6,0,1)})`;g.fillRect(R(f>0?x0:x0-len*line),R(y),R(len*line),1);
  [0.05,0.25].forEach((t0,i)=>{const q=(el-t0)/0.35;if(q<=0||q>=1)return;const w=(q<.25?q/.25:1-(q-.25)/.75)*(9+i*4),a=1-q;const gr=g.createLinearGradient(x0,0,x0+f*len,0);gr.addColorStop(0,`rgba(255,${i?170:200},100,${.75*a})`);gr.addColorStop(.7,`rgba(255,${i?140:220},${i?90:140},${.5*a})`);gr.addColorStop(1,'rgba(255,220,150,0)');
    g.fillStyle=gr;g.beginPath();g.moveTo(x0,y-w*.4);g.lineTo(x0+f*len,y-w*1.3);g.lineTo(x0+f*len,y+w*1.3);g.lineTo(x0,y+w*.4);g.closePath();g.fill();g.fillStyle=`rgba(255,253,235,${.95*a})`;g.fillRect(R(f>0?x0:x0-len),R(y-w*.22),len,Math.max(1,R(w*.44)));
    for(let k=0;k<14;k++){const z=((k*37+i*19)%100)/100;g.fillStyle=`rgba(255,236,170,${a})`;g.fillRect(R(x0+f*len*(z*.8+q*.2)),R(y+(k%2?-1:1)*(w*.6+q*14*((k*13)%7)/7)),3,1);}});
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 해돋이 · 앞 80px 바닥이 물들고 작은 해가 2초 동안 떠올라, 다 뜨는 순간(2.15초) 햇살과 함께 터진다 */
FX.sunrise=(v,el,p,cam)=>{const rnd=rng(v.seed),x=v.x-cam.x+v.face*80,gy=v.y-cam.y,up=cl(el/2.1,0,1),e=up*up*(3-2*up),boom=el-2.15;g.globalCompositeOperation='lighter';
  if(boom<0){const y=gy+6-e*62,r=15+e*5,tick=1-(el%0.25)/0.25;g.fillStyle=`rgba(255,150,70,${.22+.2*tick})`;g.beginPath();g.ellipse(x,gy,90,9,0,0,7);g.fill();g.strokeStyle=`rgba(255,220,140,${.8*tick})`;g.lineWidth=2;g.beginPath();g.ellipse(x,gy,30+60*(1-tick),3+7*(1-tick),0,0,7);g.stroke();
    g.save();g.beginPath();g.rect(x-160,gy-220,320,222);g.clip();glow(x,y,70+10*tick,'255,170,80',.7);for(let i=0;i<12;i++){const an=i/12*6.283+el*.7,l=24+e*26+((i%2)*10);g.strokeStyle=`rgba(255,226,150,${.35+.3*tick})`;g.lineWidth=2;g.beginPath();g.moveTo(x+Math.cos(an)*(r+3),y+Math.sin(an)*(r+3));g.lineTo(x+Math.cos(an)*(r+l),y+Math.sin(an)*(r+l));g.stroke();}
    const gr=g.createRadialGradient(x,y,2,x,y,r);gr.addColorStop(0,'rgba(255,255,240,1)');gr.addColorStop(.7,'rgba(255,220,130,1)');gr.addColorStop(1,'rgba(255,150,70,.95)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore();
    for(let i=0;i<18;i++){const k=(el*.9+rnd())%1;g.fillStyle=`rgba(255,220,140,${1-k})`;g.fillRect(R(x+(rnd()-.5)*170),R(gy-k*80),2,2);}}
  else{const k=cl(boom/0.6,0,1),y=gy-56,a=1-k;glow(x,y,150*(.5+k*.5),'255,214,130',a);for(let i=0;i<16;i++){const an=i/16*6.283,r0=14+k*70,r1=r0+40*a+10;g.strokeStyle=`rgba(255,244,200,${a})`;g.lineWidth=3;g.beginPath();g.moveTo(x+Math.cos(an)*r0,y+Math.sin(an)*r0);g.lineTo(x+Math.cos(an)*r1,y+Math.sin(an)*r1);g.stroke();}
    g.strokeStyle=`rgba(255,200,110,${a})`;g.lineWidth=4;g.beginPath();g.ellipse(x,gy,20+k*115,4+k*12,0,0,7);g.stroke();g.fillStyle=`rgba(255,255,240,${a*a})`;g.beginPath();g.arc(x,y,20*(1-k)+4,0,7);g.fill();}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 빛 껍질 · 조각 여섯이 모여 달걀꼴 껍질로 닫히고, 남은 두께만큼 짙다. 깨지면 조각이 흩어진다 */
FX.veil=(v,el,p,cam)=>{const D=S.g2.dshield,on=D&&D.sid==='veil'&&D.amt>0;v.mx=v.mx||(D?D.amt:1);if(!on&&v.brk==null){v.brk=el;v.t=Math.min(v.t,0.5);}
  const d=dawnPos(cam),k=cl(el/0.35,0,1),sh=on?0:cl((0.5-v.t)/0.5,0,1),th=on?cl(D.amt/v.mx,.25,1):1,a=(on?1:1-sh);if(a<=0)return;g.globalCompositeOperation='lighter';if(on)glow(d.x,d.y,26,'255,226,150',.18+.1*Math.sin(el*3));
  for(let i=0;i<6;i++){const a0=i/6*6.283+.08,a1=(i+1)/6*6.283-.08,mid=(a0+a1)/2,o=(1-k)*40+sh*34,ox=Math.cos(mid)*o,oy=Math.sin(mid)*o;g.beginPath();g.ellipse(d.x+ox,d.y+oy,17,22,0,a0,a1);g.lineTo(d.x+ox+Math.cos(mid)*9,d.y+oy+Math.sin(mid)*13);g.closePath();
    g.fillStyle=`rgba(255,232,170,${.16*th*a})`;g.fill();g.strokeStyle=`rgba(255,240,195,${(.35+.5*th)*a*(.8+.2*Math.sin(el*4+i))})`;g.lineWidth=1.5;g.stroke();}
  if(k>=1&&on){const s=(el*.6)%1;g.fillStyle='rgba(255,255,240,.9)';g.fillRect(R(d.x+Math.cos(s*6.283)*17)-1,R(d.y+Math.sin(s*6.283)*22)-1,3,3);}
  if(el>0.33&&el<0.5)glow(d.x,d.y,36,'255,246,215',1-(el-0.33)/0.17);g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 엷어지기 · 새벽이 엷은 빛 허물을 벗어 놓고 지나간다. 무적이 끝날 때까지 몸 둘레에 물안개 */
FX.fadeout=(v,el,p,cam)=>{const d=dawnPos(cam),fade=cl((v.T-el)/0.25,0,1);v.gh=v.gh||[];if(el<0.35&&(!v.gh.length||Math.abs(P.x-v.gh[v.gh.length-1].x)>10))v.gh.push({x:P.x,y:P.y,t:el});
  g.globalCompositeOperation='lighter';v.gh.forEach((o,i)=>{const a=cl(1-(el-o.t)/0.6,0,1);if(a<=0)return;const x=o.x+P.w/2-cam.x,gy=o.y+P.h-cam.y;g.fillStyle=`rgba(190,215,255,${.4*a})`;g.beginPath();g.arc(x,gy-P.h+4,4,0,7);g.fill();g.beginPath();g.moveTo(x-5,gy);g.quadraticCurveTo(x-6,gy-P.h+8,x,gy-P.h+7);g.quadraticCurveTo(x+6,gy-P.h+8,x+5,gy);g.closePath();g.fill();
    for(let j=0;j<3;j++){g.fillStyle=`rgba(230,240,255,${a})`;g.fillRect(R(x+Math.sin(i*3+j*2)*8),R(gy-6-j*7-(1-a)*18),2,2);}});
  g.strokeStyle=`rgba(210,228,255,${.6*fade})`;g.lineWidth=1;for(let i=0;i<3;i++){g.beginPath();g.ellipse(d.x,d.y+6-i*7,12+2*Math.sin(el*5+i),3,0,el*3+i,el*3+i+4);g.stroke();}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 차오르는 빛 · 발밑에 빛 물이 고여 몸 높이까지 차오르고, 5초 동안 1초마다 방울이 오른다 */
FX.refill=(v,el,p,cam)=>{const d=dawnPos(cam),q=cl(el/0.5,0,1),fade=cl((v.T-el)/0.4,0,1),big=cl(1-(el-0.5)/0.5,0,1),h=P.h*q;g.globalCompositeOperation='lighter';
  if(big>0){const gr=g.createLinearGradient(0,d.gy-h,0,d.gy);gr.addColorStop(0,`rgba(255,250,215,${.65*big})`);gr.addColorStop(1,`rgba(160,240,150,${.5*big})`);g.fillStyle=gr;g.beginPath();g.moveTo(d.x-9,d.gy);for(let i=0;i<=9;i++)g.lineTo(d.x-9+i*2,d.gy-h+Math.sin(el*12+i)*1.5);g.lineTo(d.x+9,d.gy);g.closePath();g.fill();glow(d.x,d.y,34,'200,250,170',.5*big*q);}
  g.strokeStyle=`rgba(210,250,170,${.6*fade})`;g.lineWidth=1.5;g.beginPath();g.ellipse(d.x,d.gy,15,4,0,0,7);g.stroke();
  const tk=el%1;if(el>=1&&tk<0.6){const k=tk/0.6;for(let i=0;i<5;i++){const x=d.x-10+i*5,y=d.gy-k*34-(i%2)*6;g.fillStyle=`rgba(220,255,190,${1-k})`;g.fillRect(R(x)-1,R(y)-3,2,6);g.fillRect(R(x)-3,R(y)-1,6,2);}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 그림자 없는 시간 · 정오의 해가 머리 바로 위에 떠 빛 기둥이 그림자를 지운다. 되받아친 순간(N.cd 갱신) 햇살이 튄다 */
FX.noshade=(v,el,p,cam)=>{const N=C.seon.buf.noshade,d=dawnPos(cam),inA=cl(el/0.3,0,1),fade=cl((v.T-el)/0.4,0,1)*(N&&N.t>0?1:.5),a=inA*fade,sy=d.y-52;g.globalCompositeOperation='lighter';
  const gr=g.createLinearGradient(0,sy,0,d.gy);gr.addColorStop(0,`rgba(255,248,215,${.5*a})`);gr.addColorStop(1,`rgba(255,226,140,${.12*a})`);g.fillStyle=gr;g.beginPath();g.moveTo(d.x-5,sy);g.lineTo(d.x+5,sy);g.lineTo(d.x+17,d.gy);g.lineTo(d.x-17,d.gy);g.closePath();g.fill();
  glow(d.x,sy,24,'255,236,170',.8*a);g.fillStyle=`rgba(255,254,240,${a})`;g.beginPath();g.arc(d.x,sy,5,0,7);g.fill();g.strokeStyle=`rgba(255,230,150,${.9*a})`;g.lineWidth=1.5;g.beginPath();g.ellipse(d.x,sy,12,4,0,0,7);g.stroke();
  for(let i=0;i<8;i++){const an=i*.785;g.beginPath();g.moveTo(d.x+Math.cos(an)*9,sy+Math.sin(an)*9);g.lineTo(d.x+Math.cos(an)*(13+2*Math.sin(el*4+i)),sy+Math.sin(an)*(13+2*Math.sin(el*4+i)));g.stroke();}
  g.strokeStyle=`rgba(255,250,215,${.8*a})`;g.beginPath();g.ellipse(d.x,d.gy,17,4,0,0,7);g.stroke();
  const hit=N?0.5-(N.cd-S.time):1;if(hit>=0&&hit<0.35){const k=hit/0.35;for(let i=0;i<14;i++){const an=i/14*6.283;g.strokeStyle=`rgba(255,244,200,${1-k})`;g.lineWidth=2;g.beginPath();g.moveTo(d.x+Math.cos(an)*(14+k*70),d.y+Math.sin(an)*(14+k*70));g.lineTo(d.x+Math.cos(an)*(26+k*84),d.y+Math.sin(an)*(26+k*84));g.stroke();}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 한 결 건넴 · 손바닥에서 한 줄기 빛이 고른 동료에게 휘어 건너가 머리 위에서 단이 하나 오른다 */
FX.give=(v,el,p,cam)=>{const m=v.m;if(!m)return;const d=dawnPos(cam),t=mPos(m,cam),a={x:d.x+v.face*6,y:d.y-2},c={x:t.x,y:t.top-6},b={x:(a.x+c.x)/2,y:Math.min(a.y,c.y)-30-Math.abs(c.x-a.x)*.12};
  const q=cl(el/0.3,0,1),fade=cl((v.T-el)/0.3,0,1);g.globalCompositeOperation='lighter';
  glow(a.x,a.y,12,'255,226,150',.8*(1-q*.6));ribbon(a,b,c,Math.max(0,q-.45),q,'255,210,120',4,.45*fade);ribbon(a,b,c,Math.max(0,q-.45),q,'255,248,220',1.5,.9*fade);
  const h=qpt(a,b,c,q);glow(h.x,h.y,10,'255,230,160',.9*fade);
  if(el>0.3){const k=cl((el-0.3)/0.45,0,1);g.strokeStyle=`rgba(255,226,150,${1-k})`;g.lineWidth=2;g.beginPath();g.arc(c.x,c.y,4+k*16,0,7);g.stroke();
    for(let i=0;i<6;i++){const an=i/6*6.283+el*3;g.fillStyle=`rgba(255,245,200,${1-k})`;g.fillRect(R(c.x+Math.cos(an)*(6+k*12))-1,R(c.y+Math.sin(an)*(3+k*6))-1,2,2);}}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};
/* 끌어오는 손 · 빛 손이 적마다 뻗어 쥐고 새벽 앞까지 끌어온 자국 */
FX.pull=(v,el,p,cam)=>{const d=dawnPos(cam),fade=cl((v.T-el)/0.25,0,1),L=v.tg.map(e=>e.gone?null:ePos(e,cam)).filter(Boolean);if(!L.length)L.push({x:d.x+v.face*60,y:d.y});
  L.forEach((tp,i)=>{const q=cl((el-i*0.05)/0.14,0,1),sx=d.x+v.face*(180-i*20);g.globalCompositeOperation='lighter';
    g.strokeStyle=`rgba(255,220,140,${.5*fade*q})`;g.lineWidth=3;g.beginPath();g.moveTo(sx,tp.y);g.lineTo(tp.x,tp.y);g.stroke();
    for(let j=0;j<6;j++){const k=(el*3+j/6)%1;g.fillStyle=`rgba(255,240,190,${fade*(1-k)})`;g.fillRect(R(sx+(tp.x-sx)*k),R(tp.y-3+Math.sin(j*2.3+i)*4),2,2);}
    g.strokeStyle=`rgba(255,235,170,${.8*fade})`;g.lineWidth=2;g.beginPath();g.moveTo(d.x+v.face*6,d.y);g.quadraticCurveTo((d.x+tp.x)/2,Math.min(d.y,tp.y)-10-i*6,d.x+(tp.x-d.x)*q,d.y+(tp.y-d.y)*q);g.stroke();
    glow(tp.x,tp.y,16,'255,214,120',.7*fade);g.globalCompositeOperation='source-over';hand(tp.x+v.face*6,tp.y-2,-v.face,'#ffe7a8',.9*fade);
    const k=cl((el-0.15)/0.3,0,1);g.strokeStyle=`rgba(255,226,150,${.8*fade*k})`;g.lineWidth=1.5;g.beginPath();g.ellipse(tp.x,tp.y,12,5,el*4,0,7);g.stroke();});g.lineWidth=1;};
/* 건넴 줄 · 빛이 새벽 → 동료 → 동료로 튀며 줄 마디가 이어진다 (0.15초 간격, 최대 3명) */
FX.chain=(v,el,p,cam)=>{const d=dawnPos(cam),fade=cl((v.T-el)/0.3,0,1);let prev={x:d.x,y:d.y-4};g.globalCompositeOperation='lighter';glow(prev.x,prev.y,14,'255,220,140',.6*fade);
  v.got.forEach((m,i)=>{const t=mPos(m,cam),c={x:t.x,y:t.y-6},q=cl((el-i*0.15)/0.12,0,1);if(q<=0)return;const ex=prev.x+(c.x-prev.x)*q,ey=prev.y+(c.y-prev.y)*q;
    /* 줄 마디: 작은 고리를 잇는다 */const n=Math.max(3,R(Math.hypot(ex-prev.x,ey-prev.y)/9));for(let j=0;j<n;j++){const k=j/n,x=prev.x+(ex-prev.x)*k,y=prev.y+(ey-prev.y)*k-Math.sin(k*3.14)*10;g.strokeStyle=`rgba(255,${200+(j%2)*40},120,${.85*fade})`;g.lineWidth=1.5;g.beginPath();g.ellipse(x,y,3.5,2,(j%2)*1.57,0,7);g.stroke();}
    if(q>=1){const k=cl((el-i*0.15-0.12)/0.4,0,1);glow(c.x,c.y,18*(1-k)+6,'255,220,130',.9*(1-k)*fade);g.strokeStyle=`rgba(255,240,190,${(1-k)*fade})`;g.lineWidth=2;g.beginPath();g.arc(c.x,c.y,5+k*14,0,7);g.stroke();}
    prev=c;});g.globalCompositeOperation='source-over';g.lineWidth=1;};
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
/* 넓어지는 원 · 0.3초 간격 세 겹 파동(80·140·200), 바닥에 원이 새겨진다 */
FX.circle=(v,el,p,cam)=>{const d=dawnPos(cam),gy=v.y-cam.y,fade=cl((v.T-el)/0.3,0,1);g.globalCompositeOperation='lighter';
  [80,140,200].forEach((r,i)=>{const q=cl((el-i*0.3)/0.4,0,1);if(q<=0||q>=1)return;if(!v.flags['w'+i]){v.flags['w'+i]=1;S.shake=Math.max(S.shake||0,2+i);}const rr=(r-30)+30*q+0;
    g.strokeStyle=`rgba(255,220,150,${(1-q)})`;g.lineWidth=3;g.beginPath();g.arc(d.x,d.y,rr,0,7);g.stroke();g.strokeStyle=`rgba(255,250,220,${(1-q)*.8})`;g.lineWidth=1;g.beginPath();g.arc(d.x,d.y,rr-5,0,7);g.stroke();
    g.strokeStyle=`rgba(255,210,130,${.8*(1-q)})`;g.lineWidth=2;g.beginPath();g.ellipse(d.x,gy,rr,6+i*2,0,0,7);g.stroke();
    for(let j=0;j<12;j++){const an=j/12*6.283+i;g.fillStyle=`rgba(255,240,190,${1-q})`;g.fillRect(R(d.x+Math.cos(an)*rr)-1,R(gy+Math.sin(an)*(6+i*2))-1,3,2);}});
  /* 새겨진 원 · 끝까지 남아 서서히 사라진다 */const ink=cl(el/0.9,0,1);g.strokeStyle=`rgba(255,214,130,${.35*fade})`;g.lineWidth=1;for(const r of [80,140,200]){g.beginPath();g.ellipse(d.x,gy,r,4+r/40,0,0,6.283*ink);g.stroke();}
  g.globalCompositeOperation='source-over';g.lineWidth=1;};

const _drawVFXSk2=drawVFX;
drawVFX=function(cam){_drawVFXSk2(cam);for(const v of vfx){if(v.k!=='sfx2')continue;const f=FX[v.fx];if(!f)continue;const el=Math.floor((v.T-v.t)*15)/15,p=cl(el/v.T,0,1);
  g.save();try{PIX.soft(cam,PALS[v.fx],()=>f(v,el,p,cam));}catch(e){}g.restore();}};
window.G2_SKILL_FX_IDS=G2_SKILL_FX_IDS;window.G2_SKILL_FX=FX;
})();
