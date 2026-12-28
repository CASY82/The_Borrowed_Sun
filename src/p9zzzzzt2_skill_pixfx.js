/* ===== 스킬 연출을 원소마다 다른 도트로 (사용자 요청 2026-12-28) =====
   전에는 스킬 120종이 노란 빛살·기둥·고리·회색 점선과 공용 그림 여섯 장을 함께 써서 서로 겹쳐 보였다.
   판정 코드가 남기는 공용 그림(beam·ray·ring·line·stamp·slam·slash·swirl·bow·spriteArt)은 「어디서 언제 맞았는지」만 알려 주는 신호로 쓰고,
   그림은 여기서 그 스킬의 결(THEME)로 새로 찍는다. 피해·판정·쿨타임은 건드리지 않는다.
   - THEME: 원소마다 색과 모양이 다르고, 같은 원소라도 줄기(빌드)가 다르면 모양이 다르다. head 머리 · trail 꼬리 · burst 맞는 순간 · ring 고리 · ground 바닥 · colm 기둥 · link 잇기 · fall 떨어지는 것
   - SCENE: 신호가 없거나 따로 그려야 하는 스킬(지속·방어·몇몇 기본 스킬). - AURA: 방어 스킬이 몸 둘레에 도는 그림
   - 각성 궁극기(p9zzzz_ult_fx)와 2탄 새벽 스킬(q23~q25)은 자기 그림이 따로 있으므로 공용 신호를 지우기만 한다.
   새 스킬을 더하면 THEME_OF 가 줄기 → 원소 순으로 결을 고른다. 같은 결·같은 모양이 겹치면 tools/test-skill-pixfx.cjs 가 알려 준다. */
const SKPX=(()=>{
const X=PIX,Q=X.PAL,SP=X.SP,TAU=X.TAU,sin=Math.sin,cos=Math.cos,PI=Math.PI,FPS=15;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),seg=(x,a,b)=>cl((x-a)/(b-a),0,1),eo=x=>1-(1-x)*(1-x)*(1-x);
function rng(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const HIT=(k,...a)=>AW45.fxTable.HIT[k](...a),GRD=(k,...a)=>AW45.fxTable.GROUND[k](...a);
const out=(z,from)=>X.keep(1-seg(z,from,1)*.95);
/* ---------- 그림 조각 ---------- */
const S2={
 star:['....4....','....4....','...343...','4443434444'.slice(0,9),'.3344433.','..34443..','..34.43..','.33...33.','.3.....3.'],
 starS:['..4..','.343.','44444','.343.','.4.4.'],
 hook:['..333..','.3...3.','.....32','.....32','2...332','23.332.','.2222..'],
 hand:['..3.3.3..','.3434343.','.3434343.','.34343433','.34444443','344444443','334444432','.3444432.','..34432..','..22222..'],
 lantern:['...33...','..3..3..','.222222.','.234432.','.344443.','.344443.','.234432.','.222222.'],
 tower:['....4....','...333...','..34443..','..34443..','..22222..','...333...','...343...','...343...','..33433..','..34443..','..33433..','.3344433.','.2222222.'],
 stamp:['...33...','...43...','...33...','..2332..','.222222.','33333333','34444443','22222222'],
 wax:['..3333..','.344433.','34222433','34244233','33244233','33222332','.333332.','..2222..'],
 mace:['..3.3.3..','.3343333.','334443332','.34433322','334333322','.33333222','332322222','.2222222.','..2.2.2..'],
 rock:['..3333..','.344333.','34433332','34333322','33333222','.332222.','..2222..'],
 lava:['..1331..','.134431.','1344143.','.3413431','13344131','.1343311','..11111.'],
 weight:['...33...','..3..3..','..3333..','.344332.','34433322','34333322','33333222','22222222'],
 scale:['......3......','.33333433333.','.3....3....3.','3.3...3...3.3','3.3...3...3.3','44444.3.44444','.333..3..333.','......3......','....33333....'],
 page:['333333.','344443.','342243.','344443.','342233.','344443.','333333.'],
 plate:['222222222','244444332','244333332','244333332','243333332','243333322','.2433322.','..23322..','...222...'],
 heart:['.33.33.','3443443','3444443','3444443','.34443.','..343..','...3...'],
 plus:['..4..','..4..','44444','..4..','..4..'],
 coin:['.333.','34443','34243','34443','.333.'],
 lens:['..3333..','.3....3.','3..44..3','3.4....3','3......3','3......3','.3....3.','..3333..'],
 wing:['33......','.3433...','.344433.','..344443','..33444.','...3343.','....33..'],
 arrow:['3......3....','.33.....33..','222222222344','.33.....33..','3......3....'],
 oar:['..33','.344','.344','.343','.32.','.3..','.3..','.3..','.3..','.3..'],
 plume:['.33.','3443','3443','2342','2342','.32.','.22.','..1.'],
 tag:['.333333','3444443','3422243','3444443','3422243','3444443','3422443','3444443','3333333']};
S2.star[3]='444343444';S2.star[4]='.3344433.';
const spr=(k,x,y,p,o)=>X.sprite(S2[k]||SP[k],x,y,p,o);
/* 기울인 조각 */
function turn(k,x,y,an,p,s){const R=S2[k]||SP[k],h=R.length,w=R[0].length,c=cos(an),d=sin(an);s=s||1;const n=Math.ceil(Math.hypot(w,h)*s/2);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const u=Math.floor((i*c+j*d)/s+w/2),v=Math.floor((-i*d+j*c)/s+h/2);if(u<0||v<0||u>=w||v>=h)continue;const ch=R[v][u];if(ch&&ch!=='.')X.px(x+i,y+j,p[+ch]);}}
/* 화살: (x,y) = 촉 */
function arrow(x,y,an,p,l,w){const c=cos(an),s=sin(an);l=l||20;w=w||1;X.line(x-c*l,y-s*l,x-c*3,y-s*3,w+1,p[2]);X.line(x-c*l,y-s*l,x-c*3,y-s*3,1,p[4]);for(let i=0;i<7+w;i++){const k=i*.62;X.line(x-c*i-s*k,y-s*i+c*k,x-c*i+s*k,y-s*i-c*k,1,p[i<3?4:3]);}
 for(const q of [-1,1])for(let i=0;i<2;i++)X.line(x-c*(l-3+i*3),y-s*(l-3+i*3),x-c*(l+2+i*3)-s*4*q,y-s*(l+2+i*3)+c*4*q,1,p[3]);}
/* 납작한 고리 위의 점마다 */
const round=(x,y,R,n,o,fn)=>{for(let i=0;i<n;i++){const an=i/n*TAU+(o||0);fn(x+cos(an)*R,y+sin(an)*R*.5,an,i);}};
const band=(x,y,R,w,p,hi)=>{X.ell(x,y,R,R*.5,p[1],w+2);X.ell(x,y,R-1,R*.5-1,p[hi||3],w);};
const cnt=(R,g)=>Math.max(6,Math.round(R*TAU*.8/g));
/* 그림자 손: an 쪽으로 뻗는다 */
const palm=(x,y,an,p,s)=>turn('hand',x,y,an+PI/2,p,s);

/* 섬광의 꺾인 빛줄기: 세 번 꺾이고 곧게 뻗는다 */
function flashZig(ax,ay,bx,by,z){const p=Q.shock,w=z<.35?5:z<.6?3:1,m=[[0,0],[.3,-7],[.38,6],[.66,-5],[.74,7],[1,0]];for(const k of [0,1])for(let i=1;i<m.length;i++){const a=m[i-1],b=m[i];X.line(ax+(bx-ax)*a[0],ay+(by-ay)*a[0]+a[1],ax+(bx-ax)*b[0],ay+(by-ay)*b[0]+b[1],k?Math.max(1,w-2):w,p[k?4:3]);}}

/* ---------- 원소의 바탕 결 ---------- */
const EL0={
 fire:{pal:'fire',head(x,y,d,s,f){const p=Q.fire;for(let i=5;i>0;i--)X.disc(x-d*i*s*.62,y+sin(f*1.7+i)*i*.5,s*(1-i*.14),p[i>3?1:2]);X.disc(x,y,s,p[2]);X.disc(x+d*s*.15,y,s*.7,p[3]);X.disc(x+d*s*.3,y,s*.38,p[4]);},
  trail(ax,ay,bx,by,z,f,r){const n=Math.max(2,Math.abs(bx-ax)/13|0);for(let i=0;i<n;i++){const u=i/n;X.flame(ax+(bx-ax)*u,ay+(by-ay)*u+7,(5+u*11)*(1-z*.8),f+i,Q.fire);}},
  burst:(x,y,r,z,rd,f)=>HIT('fire',x,y,z,r/22,rd,f),
  ring(x,y,R,z,f){const h=(1-z*.6)*17,n=cnt(R,11);round(x,y,R,n,0,(a,b,an,i)=>X.flame(a,b+4,h*(.7+.3*sin(i*2.4+f)),f+i,Q.fire));},
  ground:(x,g,w,a,el,f,r)=>GRD('fire',x,g,w,a,el,f,r),
  colm(x,g,w,h,z,f){const k=1-seg(z,.7,1);for(let j=0;j<h;j++){const W=(w*.5+sin(j*.12-f*1.2)*4+sin(j*.05+f*.7)*3)*k*(j<12?1.5-j/24:1)*(1-j/h*.35);for(let i=-W;i<=W;i++){const d=Math.abs(i)/(W+.1);X.px(x+i,g-j,Q.fire[d<.34?4:d<.6?3:d<.85?2:1]);}}for(let i=0;i<8;i++){const u=(i/8+z*2)%1;X.flame(x+cos(u*9+i)*w*.8,g-u*h,11,f+i,Q.fire);}},
  link(ax,ay,bx,by,z,f){const n=Math.max(3,Math.hypot(bx-ax,by-ay)/9|0);for(let i=0;i<=n;i++)X.flame(ax+(bx-ax)*i/n,ay+(by-ay)*i/n+5,11*(1-z*.7),f+i,Q.fire);}},
 frost:{pal:'frost',head(x,y,d,s,f){const p=Q.frost;X.shard(x-d*s,y,d>0?0:PI,s*2.3,s*.7,p);X.sprite(SP.flakeS,x-d*s*3,y+sin(f)*3,p);},
  trail(ax,ay,bx,by,z,f,r){for(let i=0;i<11;i++){const u=r();X.sprite(i%3?SP.sparkS:SP.flakeS,ax+(bx-ax)*u,ay+(by-ay)*u+(r()-.5)*18+z*7,Q.frost);}X.keep(.6*(1-z));X.line(ax,ay,bx,by,3,Q.frost[3]);X.keep(1);},
  burst:(x,y,r,z,rd,f)=>HIT('frost',x,y,z,r/22,rd,f),
  ring(x,y,R,z,f){const p=Q.frost,h=20*(1-z*.5);X.ell(x,y+2,R,R*.5,p[2],2);round(x,y,R,cnt(R,13),.1,(a,b,an,i)=>X.spike(a,b+4,h*(i%2?.65:1),3,cos(an)*.5,p));},
  ground:(x,g,w,a,el,f,r)=>GRD('frost',x,g,w,a,el,f,r),
  colm(x,g,w,h,z,f){for(const [o,k,s] of [[-.8,.5,-.12],[.8,.55,.12],[-.4,.78,-.05],[.42,.7,.06],[0,1,0]])X.spike(x+o*w,g+2,h*k*eo(seg(z,0,.25)),w*.36,s,Q.frost);},
  link(ax,ay,bx,by,z,f){const n=Math.max(2,Math.hypot(bx-ax,by-ay)/15|0),an=Math.atan2(by-ay,bx-ax);for(let i=0;i<n;i++)X.shard(ax+(bx-ax)*(i+.5)/n,ay+(by-ay)*(i+.5)/n,an,9*(1-z*.5),2.6,Q.frost);}},
 shock:{pal:'shock',head(x,y,d,s,f){const h=rng(f*13+3);X.sprite(SP.spark,x,y,Q.shock,{s:s>9?2:1});for(let i=0;i<3;i++)X.bolt(x,y,x-d*(12+h()*12),y+(h()-.5)*26,h,Q.shock,1);},
  trail(ax,ay,bx,by,z,f,r){const h=rng(f*7+1);X.bolt(ax,ay,bx,by,h,Q.shock,z<.3?2:1);},
  burst(x,y,r,z,rd,f){const p=Q.shock,h=rng((rd()*1e6|0)+(f>>1)),o=eo(z);out(z,.45);for(let i=0;i<5;i++){const a=i*TAU/5+h()*.7,l=r*(.75+h()*.7)*(.5+o*.5);X.bolt(x+cos(a)*3,y+sin(a)*3,x+cos(a)*l,y+sin(a)*l*.85,h,p,z<.4?2:1);}if(z<.6){X.disc(x,y,r*.42*(1-z),p[3]);X.disc(x,y,r*.26*(1-z),p[4]);}for(let i=0;i<5;i++){const a=h()*TAU;X.sprite(SP.sparkS,x+cos(a)*r*(.6+o*.7),y+sin(a)*r*(.5+o*.5),p);}},
  ring(x,y,R,z,f){const h=rng(f*5+9),n=cnt(R,24);let a0=null,b0,A0,B0;round(x,y,R,n,0,(a,b)=>{b+=(h()-.5)*9;if(a0===null){A0=a;B0=b;}else X.bolt(a0,b0,a,b,h,Q.shock,z<.5?2:1);a0=a;b0=b;});X.bolt(a0,b0,A0,B0,h,Q.shock,z<.5?2:1);},
  ground:(x,g,w,a,el,f,r)=>GRD('shock',x,g,w,a,el,f,r),
  colm(x,g,w,h,z,f){const r=rng(f*7+3);for(let i=0;i<3;i++)X.bolt(x+(r()-.5)*w,g-h,x+(i-1)*w*.3,g,r,Q.shock,i===1?4:1,true);},
  link(ax,ay,bx,by,z,f){X.bolt(ax,ay,bx,by,rng((f>>1)*11+(ax|0)),Q.shock,z<.3?2:1);}},
 ink:{pal:'ink',head(x,y,d,s,f){const p=Q.ink;X.ball(x,y,s,p);for(let i=1;i<5;i++)X.disc(x-d*i*s*.9,y+sin(f+i*2)*4,s*(.7-i*.12),p[1]);},
  trail(ax,ay,bx,by,z,f,r){const p=Q.ink,n=Math.abs(bx-ax);for(let i=0;i<n;i+=1){const u=i/n,k=(2.6+sin(i*.21)*1.6)*(1-z*.7);X.rect(ax+(bx-ax)*u,ay+(by-ay)*u-k,1,k*2,p[1]);X.px(ax+(bx-ax)*u,ay+(by-ay)*u-k+1,p[3]);}for(let i=0;i<8;i++){const u=r(),l=r()*20*z;X.rect(ax+(bx-ax)*u,ay+(by-ay)*u,2,l,p[1]);X.disc(ax+(bx-ax)*u,ay+(by-ay)*u+l,1.6,p[2]);}},
  burst:(x,y,r,z,rd,f)=>HIT('ink',x,y,z,r/22,rd,f),
  ring(x,y,R,z,f){const p=Q.ink;X.ell(x,y,R,R*.5,p[1],7*(1-z*.5));X.ell(x,y-1,R-2,R*.5-2,p[2],2);round(x,y,R,cnt(R,17),.2,(a,b,an,i)=>{X.disc(a,b,(3+i%3*1.5)*(1-z*.4),p[1]);X.px(a-1,b-2,p[4]);});},
  ground:(x,g,w,a,el,f,r)=>GRD('ink',x,g,w,a,el,f,r),
  colm(x,g,w,h,z,f){const p=Q.ink;for(let j=0;j<h;j++){const k=w*.4*(1+.2*sin(j*.13+f));X.rect(x-k,g-j,k*2,1,p[1]);X.rect(x-k*.7,g-j,3,1,p[3]);}X.splat(x,g,w*.7,rng(3),p);},
  link(ax,ay,bx,by,z,f,r){EL0.ink.trail(ax,ay,bx,by,z,f,r);}},
 wind:{pal:'wind',head(x,y,d,s,f){for(let i=2;i>=0;i--)X.crescent(x-d*i*s*.9,y,s*(1.7-i*.3),d>0?PI:0,.42,Q.wind);},
  trail(ax,ay,bx,by,z,f,r){const p=Q.wind;for(let i=0;i<9;i++){const u=r()*.8,l=.1+r()*.16,y=ay+(i-4)*4;X.line(ax+(bx-ax)*cl(u+z*.3,0,1),y,ax+(bx-ax)*cl(u+l+z*.3,0,1),y,1,p[i%2?3:2]);}},
  burst:(x,y,r,z,rd,f)=>HIT('wind',x,y,z,r/22,rd,f),
  ring(x,y,R,z,f){const p=Q.wind;for(let j=0;j<3;j++){const rr=R*(1-j*.16),n=Math.ceil(rr*TAU);for(let i=0;i<n;i++){const u=i/n;if((u*4+f*.17*(j+1)+j*.3)%1>.52)continue;const an=u*TAU;X.px(x+cos(an)*rr,y+sin(an)*rr*.5,p[j?2:4]);X.px(x+cos(an)*rr,y+sin(an)*rr*.5+1,p[j?1:3]);X.px(x+cos(an)*(rr-1),y+sin(an)*(rr-1)*.5,p[2]);}}round(x,y,R,5,f*.35,(a,b,an)=>X.crescent(a,b,8,an+PI,.4,p));},
  ground:(x,g,w,a,el,f,r)=>GRD('wind',x,g,w,a,el,f,r),
  colm(x,g,w,h,z,f){X.twister(x,g,h*.8,w*.8,f,Q.wind);},
  link(ax,ay,bx,by,z,f){const an=Math.atan2(by-ay,bx-ax),n=3;for(let i=0;i<n;i++){const u=cl(z*1.6-i*.16,0,1);X.crescent(ax+(bx-ax)*u,ay+(by-ay)*u,9-i*2,an+PI,.42,Q.wind);}}},
 bind:{pal:'bind',head(x,y,d,s,f){spr('hook',x,y,Q.bind,{s:s>9?2:1,fx:d<0});},
  trail(ax,ay,bx,by,z,f){X.chain(ax,ay,bx,by,Q.bind,z*9);},
  burst:(x,y,r,z,rd,f)=>HIT('bind',x,y,z,r/22,rd,f),
  ring(x,y,R,z,f){const p=Q.bind,n=cnt(R,8);round(x,y,R,n,f*.06,(a,b,an,i)=>X.oval(a,b,4.4,2.5,Math.atan2(cos(an)*.5,-sin(an))+(i%2?.7:0),p[3],p[1]));},
  ground:(x,g,w,a,el,f,r)=>GRD('bind',x,g,w,a,el,f,r),
  colm(x,g,w,h,z,f){for(const o of [-1,0,1])X.chain(x+o*w*.5,g-h,x+o*w*.35,g,Q.bind,0);},
  link(ax,ay,bx,by,z,f){X.chain(ax,ay,bx,by,Q.bind,(1-z)*7);}},
 sun:{pal:'sun',head(x,y,d,s,f){const p=Q.sun;for(let i=0;i<5;i++)X.line(x-d*(s+i*5),y+(i-2)*2,x-d*(s*2+i*8),y+(i-2)*2.6,1,p[3]);X.ray(x-d*3,y,d>0?0:PI,0,s*2.6,s*.9,p[4]);X.sun(x-d*3,y,s*.6,f,p,8);},
  trail(ax,ay,bx,by,z,f){const p=Q.sun,w=7*(1-z);for(const [k,c] of [[1,1],[.72,2],[.45,3],[.2,4]]){const h=Math.max(1,Math.round(w*k*2));X.line(ax,ay,bx,by,h,p[c]);}},
  burst:(x,y,r,z,rd,f)=>HIT('sun',x,y,z,r/24,rd,f),
  ring(x,y,R,z,f){const p=Q.sun;band(x,y,R,2,p);round(x,y,R,cnt(R,17),f*.05,(a,b,an,i)=>{const l=(i%2?7:13)*(1-z*.5);X.ray(a,b,Math.atan2(sin(an)*.5,cos(an)),0,l,5,p[i%2?3:4]);});},
  ground:(x,g,w,a,el,f,r)=>GRD('sun',x,g,w,a,el,f,r),
  colm(x,g,w,h,z,f){const p=Q.sun,k=1-seg(z,.6,1);for(let j=0;j<h;j++){const s=(.45+.55*(1-j/h))*k;X.rect(x-w*s,g-j,2*w*s+1,1,p[2]);X.rect(x-w*s*.68,g-j,1.36*w*s+1,1,p[3]);X.rect(x-w*s*.36,g-j,.72*w*s+1,1,p[4]);}X.ell(x,g,w*(1.3+z),4+z*4,p[4],2);},
  link(ax,ay,bx,by,z,f){const w=Math.round(5*(1-z))+1;X.line(ax,ay,bx,by,w+2,Q.sun[2]);X.line(ax,ay,bx,by,w,Q.sun[4]);}},
 water:{pal:'water',head(x,y,d,s,f){const p=Q.water;for(let i=0;i<s*2.6;i++){const u=i/(s*2.6),h=s*1.9*Math.pow(u,1.4);for(let j=0;j<h+3;j++)X.px(x-d*(s*2.6-i),y+s-j,p[j>h?4:j>h*.6?3:j>h*.25?2:1]);}X.disc(x-d*1,y-s*.9,s*.42,p[4]);X.disc(x+d*2,y-s*.4,s*.3,p[4]);},
  trail(ax,ay,bx,by,z,f){const a=Math.min(ax,bx),b=Math.max(ax,bx);X.wave(a,b,ay+13,20*(1-z),f*3,Q.water,30);},
  burst:(x,y,r,z,rd,f)=>HIT('water',x,y,z,r/22,rd,f),
  ring(x,y,R,z,f){const p=Q.water;X.ell(x,y+2,R,R*.5,p[1],6);X.ell(x,y+1,R-1,R*.5-1,p[2],4);X.ell(x,y,R,R*.5,p[4],1.4);round(x,y,R,cnt(R,15),f*.03,(a,b,an,i)=>{const h=sin(cl(z*1.3+i%3*.12,0,1)*PI)*(12+i%3*6);X.sprite(i%2?SP.drop:SP.dropS,a,b-h,p);});},
  ground(x,g,w,a,el,f,r){const p=Q.water;for(let j=3;j>=0;j--){const k=(j+1)/4;X.ell(x,g,w/2*k*a,6*k+1,p[j%2?1:2],0);}for(let j=0;j<3;j++){const rr=w/2*(1-j*.26)*a,n=Math.ceil(rr*5);for(let i=0;i<n;i++){const u=i/n;if((u*2-f*.09*(j+1))%1<-.5||((u*2+f*.09*(j+1))%1)>.45)continue;X.px(x+cos(u*TAU)*rr,g+sin(u*TAU)*(6-j*1.4),p[4]);}}for(let i=0;i<5;i++){const z=(el*1.2+i/5)%1;X.sprite(SP.dropS,x+cos(i*2+el*5)*w*.4*(1-z),g-4-sin(z*PI)*22,p);}},
  colm(x,g,w,h,z,f){const p=Q.water,H1=h*sin(cl(z*1.15,0,1)*PI);for(let j=0;j<H1;j++){const k=w*.55*(1-j/h*.3)+sin(j*.3+f*2)*2;for(let i=-k;i<=k;i++){const d=(i/k+1)/2;X.px(x+i,g-j,p[d<.12?4:d<.4?3:(j+f*4+(i|0)*2)%13<3?3:d<.8?2:1]);}}for(let i=0;i<9;i++){const an=-PI*(i+.5)/9,l=w*(1+z);X.disc(x+cos(an)*l*.8,g-H1+sin(an)*8,3.5,p[4]);X.sprite(SP.drop,x+cos(an)*l*1.6,g-H1*.8+sin(an)*20+z*40,p);}},
  link(ax,ay,bx,by,z,f){const p=Q.water,n=Math.hypot(bx-ax,by-ay);for(let i=0;i<n;i+=1){const u=i/n,y=ay+(by-ay)*u+sin(i*.18+f)*3;X.rect(ax+(bx-ax)*u,y-2*(1-z),1,4*(1-z)+1,p[2]);X.px(ax+(bx-ax)*u,y-2*(1-z),p[4]);}}},
 shadow:{pal:'shadow',head(x,y,d,s,f){palm(x,y,d>0?0:PI,Q.shadow,s>9?2:1.4);},
  trail(ax,ay,bx,by,z,f){const p=Q.shadow,n=Math.abs(bx-ax);for(let i=0;i<n;i++){const u=i/n,k=(1+u*3.4)*(1-z*.8),y=ay+(by-ay)*u+sin(i*.07+f*.8)*3;X.rect(ax+(bx-ax)*u,y-k,1,k*2+1,p[1]);X.px(ax+(bx-ax)*u,y-k,p[3]);}},
  burst(x,y,r,z,rd,f){const p=Q.shadow,e=eo(seg(z,0,.35));X.line1(p);out(z,.55);for(let i=0;i<4;i++){const o=(i-1.5)*r*.42,l=r*1.05*e;X.line(x+o-l*.5,y-l,x+o+l*.5,y+l,4,p[1]);X.line(x+o-l*.5,y-l,x+o+l*.5,y+l,2,p[i%2?3:4]);}for(let i=0;i<5;i++)X.disc(x+cos(i*1.3)*r*z*1.3,y+sin(i*1.3)*r*z,2.5*(1-z),p[2]);},
  ring(x,y,R,z,f){const p=Q.shadow;band(x,y,R,3,p,2);round(x,y,R,cnt(R,30),f*.04,(a,b,an)=>palm(a,b-5,-PI/2+cos(an)*.4,p,1));},
  ground(x,g,w,a,el,f){const p=Q.shadow;X.ell(x,g,w/2*a,6,p[1],0);X.ell(x,g,w/2*a,6,p[3],1.3);for(let i=0;i<5;i++)palm(x+(i-2)*w*.19,g-8-sin(el*4+i)*5,-PI/2+sin(el*3+i)*.3,p,1);},
  colm(x,g,w,h,z,f){const p=Q.shadow;X.rect(x-w*.3,g-h*.8,w*.6,h*.8,p[1]);palm(x,g-h*.8,-PI/2,p,3);},
  link(ax,ay,bx,by,z,f){EL0.shadow.trail(ax,ay,bx,by,z,f);palm(bx,by,Math.atan2(by-ay,bx-ax),Q.shadow,1.2);}},
 guard:{pal:'guard',head(x,y,d,s,f){const p=Q.guard;spr('plate',x,y,p,{s:s>9?2:1});X.crescent(x-d*3,y,s*1.4,d>0?PI:0,.2,p);},
  trail(ax,ay,bx,by,z,f){const p=Q.guard,n=Math.max(2,Math.abs(bx-ax)/17|0);for(let i=0;i<n;i++){const u=(i+.5)/n;X.crescent(ax+(bx-ax)*u,ay,(5+u*6)*(1-z*.5),bx>ax?PI:0,.24,p);}},
  burst(x,y,r,z,rd,f){const p=Q.guard,e=eo(z);X.line1(p);out(z,.6);for(let i=0;i<6;i++){const a=i*TAU/6+.52,b=a+TAU/6,R=r*(.4+e*.7);X.line(x+cos(a)*R,y+sin(a)*R,x+cos(b)*R,y+sin(b)*R,2,p[3]);X.line(x+cos(a)*R*.6,y+sin(a)*R*.6,x+cos(a)*R,y+sin(a)*R,1,p[4]);}if(z<.4)X.disc(x,y,r*.4*(1-z*2),p[4]);},
  ring(x,y,R,z,f){const p=Q.guard;band(x,y,R,1.5,p);round(x,y,R,cnt(R,19),0,(a,b)=>spr('plate',a,b-3,p));},
  ground(x,g,w,a,el,f){const p=Q.guard;X.ell(x,g,w/2*a,6,p[3],2);for(let i=0;i<5;i++)spr('plate',x+(i-2)*w*.2,g-7-sin(el*4+i)*3,p);},
  colm(x,g,w,h,z,f){const p=Q.guard;spr('weight',x,g-h*(1-eo(seg(z,0,.25)))-13,p,{s:4});},
  link(ax,ay,bx,by,z,f){const p=Q.guard;X.line(ax,ay,bx,by,3,p[2]);X.line(ax,ay,bx,by,1,p[4]);spr('plate',bx,by,p);}},
 crush:{pal:'crush',head(x,y,d,s,f){turn('mace',x,y,f*.8,Q.crush,s>9?2:1.5);},
  trail(ax,ay,bx,by,z,f,r){const p=Q.crush;for(let i=0;i<14;i++){const u=r();X.sprite(['23','12'],ax+(bx-ax)*u,ay+8-r()*16*(1-z)+z*8,p);}X.line(ax,ay+9,bx,by+9,2,p[2]);},
  burst(x,y,r,z,rd,f){const p=Q.crush,e=eo(z);X.line1(p);out(z,.6);for(let i=0;i<7;i++)X.ray(x,y,i*TAU/7+.3,r*(.2+e*.4),r*(.6+e*.7),4*(1-z)+1,p[i%2?3:4]);for(let i=0;i<6;i++){const a=-PI*(i+.5)/6;X.sprite(['.33.','3432','2322','.22.'],x+cos(a)*r*e*1.2,y+sin(a)*r*e+z*z*16,p);}},
  ring(x,y,R,z,f){const p=Q.crush;X.ell(x,y+4,R,R*.5,p[1],5);X.ell(x,y+4,R,R*.5,p[4],1.4);round(x,y+4,R,cnt(R,20),.3,(a,b,an,i)=>spr('rock',a,b-sin(z*PI)*(13+i%3*5),p,{fx:i%2}));},
  ground(x,g,w,a,el,f){const p=Q.crush;X.ell(x,g,w/2*a,5,p[1],2);const an=el*11;for(let k=0;k<2;k++){const q=an+k*PI,xx=x+cos(q)*w*.38,yy=g-14+sin(q)*7;X.chain(x,g-14,xx,yy,Q.bind);turn('mace',xx,yy,q,p,1.5);}for(let i=0;i<6;i++)X.sprite(['.33.','3432','.22.'],x+cos(i*2.1+el*7)*w*.45,g-3-Math.abs(sin(el*8+i))*13,p);},
  colm(x,g,w,h,z,f){const p=Q.crush,q=eo(seg(z,0,.2));turn('mace',x,g-h*(1-q)-14,0,p,4);},
  link(ax,ay,bx,by,z,f){X.chain(ax,ay,bx,by,Q.crush,0);turn('mace',bx,by,f*.6,Q.crush,1.3);}}};
/* 떨어지는 것: 따로 없으면 머리를 아래로 */
const drop0=(T,x,y,f)=>T.head(x,y,1,7,f);
const mk=(base,o)=>Object.assign({fall:null},EL0[base],{el:base},o);
/* 같은 모양을 다른 팔레트로: 색만이 아니라 조각도 바꾸는 줄기가 쓴다 */
const over=(name,k,fn)=>(...a)=>{const s=Q[k];Q[k]=Q[name];try{return fn(...a);}finally{Q[k]=s;}};
const tint=(base,name,o)=>{const r=mk(base,{});for(const k of ['head','trail','burst','ring','ground','colm','link'])r[k]=over(name,base,r[k]);r.pal=name;return Object.assign(r,o);};
Q.dusk=PIX_PAL('#5a1410 #d8482c #ff9048 #ffd07c #fffbe8');Q.star=PIX_PAL('#141a50 #4458d8 #86acff #ffe97a #ffffff');Q.thunder=PIX_PAL('#1c1040 #5a3cc0 #a88cff #fff27a #ffffff');Q.berg=PIX_PAL('#08303c #1c7c90 #48c0c8 #a8f4ec #ffffff');Q.rope=PIX_PAL('#3a2410 #8a5c28 #c89848 #f4d890 #fffbe4');Q.heal=PIX_PAL('#0c3a20 #2c9a50 #6ce07c #c8ffb0 #ffffff');
function PIX_PAL(s){return s.split(' ').map(h=>{const n=parseInt(h.slice(1),16);return (0xff000000|(n&255)<<16|(n&0xff00)|n>>16)>>>0;});}
const st=(x,y,p,big)=>spr(big?'star':'starS',x,y,p);
const rope=(ax,ay,bx,by,p,sag)=>{const n=Math.max(2,Math.hypot(bx-ax,by-ay)|0);for(let i=0;i<=n;i++){const u=i/n,x=ax+(bx-ax)*u,y=ay+(by-ay)*u+sin(u*PI)*(sag||0);X.rect(x,y-1,1,4,p[2]);if((i%5)<2)X.rect(x,y-1+(i%5),1,2,p[4]);else X.px(x,y+2,p[1]);}};

/* ---------- 줄기(빌드)의 결 ---------- */
const THEME={
 /* 세온 */
 flash:mk('shock',{/* 섬광: 꺾이는 빛줄기와 십자로 번쩍이는 빛 */
  head(x,y,d,s,f){const p=Q.shock;for(let i=0;i<4;i++)X.ray(x,y,i*PI/2+(f%2)*.4,2,s*(i%2?1.2:2),3,p[4]);X.disc(x,y,s*.5,p[4]);},
  trail(ax,ay,bx,by,z,f){flashZig(ax,ay,bx,by,z);},
  link(ax,ay,bx,by,z,f){flashZig(ax,ay,bx,by,z);},
  burst(x,y,r,z,rd,f){const p=Q.shock,o=eo(z);out(z,.45);for(let i=0;i<4;i++)X.ray(x,y,i*PI/2,2,r*(i%2?1:1.7)*(.5+o*.5),6*(1-z)+1,p[4]);for(let i=0;i<4;i++)X.ray(x,y,i*PI/2+PI/4,3,r*.75*o,3,p[3]);if(z<.35)X.disc(x,y,r*.4*(1-z*2),p[4]);for(let i=0;i<6;i++){const a=rd()*TAU,q=r*(.5+rd()*.8)*o;X.sprite(SP.sparkS,x+cos(a)*q,y+sin(a)*q*.8,p);}}}),
 lamp:mk('fire',{/* 등불: 등과 심지 */
  head(x,y,d,s,f){EL0.fire.head(x,y,d,s*.8,f);spr('lantern',x,y,Q.fire,{s:s>9?2:1});}}),
 mist:mk('frost',{/* 서리: 눈송이와 안개 */
  ring(x,y,R,z,f){const p=Q.frost;X.keep(.45);X.ell(x,y+3,R,R*.5,p[3],9);X.keep(1);round(x,y,R,cnt(R,21),f*.05,(a,b,an,i)=>X.sprite(i%2?SP.flakeS:SP.flake,a,b,p));}}),
 noon:mk('sun',{}),/* 정오: 곧은 빛살 */
 ebb:mk('water',{}),/* 썰물: 물결 */
 gale:mk('wind',{}),/* 갯바람: 초승달 바람 */
 orb:tint('sun','dusk',{/* 건네는 해: 둥근 작은 해 */
  head(x,y,d,s,f){const p=Q.dusk;for(let i=4;i>0;i--)X.disc(x-d*i*s*.8,y,s*(.8-i*.14),p[i>2?1:2]);X.sun(x,y,s*.85,f,p,10);},
  trail(ax,ay,bx,by,z,f){const p=Q.dusk,n=Math.max(2,Math.hypot(bx-ax,by-ay)/10|0);for(let i=0;i<n;i++)X.disc(ax+(bx-ax)*i/n,ay+(by-ay)*i/n,(1+i/n*4)*(1-z),p[i%2?3:2]);},
  ring(x,y,R,z,f){const p=Q.dusk;band(x,y,R,3,p,2);round(x,y,R,6,f*.12,(a,b)=>X.sun(a,b,5,f,p,8));},
  fall(x,y,f){X.sun(x,y,7,f,Q.dusk,8);X.line(x,y-10,x,y-34,3,Q.dusk[2]);X.line(x,y-10,x,y-26,1,Q.dusk[4]);}}),
 star:tint('shock','star',{/* 별빛: 별똥과 별자리 */
  head(x,y,d,s,f){const p=Q.star;for(let i=1;i<7;i++)X.disc(x-d*i*5,y-i*.6,3.6-i*.5,p[i>3?1:2]);st(x,y,p,1);},
  burst(x,y,r,z,rd,f){const p=Q.star,e=eo(z);X.line1(p);out(z,.6);if(z<.55)spr('star',x,y,p,{s:z<.3?3:2});for(let i=0;i<8;i++){const a=i*TAU/8+rd();st(x+cos(a)*r*e*1.4,y+sin(a)*r*e*1.1,p);}},
  ring(x,y,R,z,f){const p=Q.star,L=[];round(x,y,R,cnt(R,34),f*.03,(a,b,an,i)=>L.push([a,b+(i%2?8:-6)]));L.forEach((q,i)=>{const n=L[(i+1)%L.length];X.keep(.6);X.line(q[0],q[1],n[0],n[1],1,p[2]);X.keep(1);st(q[0],q[1],p,1);});},
  link(ax,ay,bx,by,z,f){const p=Q.star;X.line(ax,ay,bx,by,3,p[1]);X.line(ax,ay,bx,by,1,p[4]);st(ax,ay,p,1);st(bx,by,p,1);for(let i=1;i<4;i++)st(ax+(bx-ax)*i/4,ay+(by-ay)*i/4+(i%2?-4:4),p);},
  fall(x,y,f){const p=Q.star;for(let i=1;i<9;i++)X.disc(x+i*3,y-i*8,4-i*.4,p[i>5?1:i>2?2:3]);spr('star',x,y,p,{s:2});}}),
 echo:mk('shadow',{}),/* 에코: 그림자 손 */
 /* 브란 */
 irons:mk('bind',{/* 포박궁: 사슬 달린 화살 */
  head(x,y,d,s,f){arrow(x,y,d>0?0:PI,Q.bind,18,2);}}),
 wax:tint('fire','seal',{/* 홍염 화살: 달군 봉랍 인장 */
  head(x,y,d,s,f){arrow(x,y,d>0?0:PI,Q.seal,20,1);spr('wax',x-d*8,y,Q.seal);},
  burst(x,y,r,z,rd,f){const p=Q.seal;X.line1(p);out(z,.6);const k=z<.15?3:2;spr('wax',x,y,p,{s:r>16?k:1});for(let i=0;i<10;i++){const a=i*TAU/10;X.ray(x,y,a,r*(.6+z*.5),r*(.8+z*.9),2,p[i%2?3:2]);}for(let i=0;i<5;i++)X.rect(x+(i-2)*5,y+8,2,z*12+i%3*3,p[2]);},
  ring(x,y,R,z,f){const p=Q.seal;X.ell(x,y+2,R,R*.5,p[2],2);round(x,y,R,cnt(R,19),f*.03,(a,b)=>spr('wax',a,b-2,p));},
  link(ax,ay,bx,by,z,f){const u=seg(z,0,.4),an=Math.atan2(by-ay,bx-ax);if(u<1)arrow(ax+(bx-ax)*u,ay+(by-ay)*u,an,Q.seal,20,1);else THEME.wax.burst(bx,by,17,seg(z,.4,1),rng(5),f);},
  fall(x,y,f){spr('stamp',x,y-8,Q.seal,{s:2});}}),
 iron:mk('crush',{/* 철갑 사격: 철퇴 */
  head(x,y,d,s,f){arrow(x+d*6,y,d>0?0:PI,Q.crush,22,3);turn('mace',x-d*2,y,f*.7,Q.crush,1.3);}}),
 blot:mk('ink',{/* 먹물 사격 */
  head(x,y,d,s,f){arrow(x+d*5,y,d>0?0:PI,Q.ink,18,1);EL0.ink.head(x-d*7,y,d,s*.6,f);},
  fall(x,y,f){const p=Q.ink;X.ball(x,y,5,p);X.line(x,y-6,x,y-24,3,p[1]);X.line(x-1,y-6,x-1,y-20,1,p[3]);},
  ring(x,y,R,z,f){EL0.ink.ring(x,y,R,z,f);round(x,y,R*.7,7,-f*.05,(a,b,an,i)=>X.glyph(i,a,b,Q.ink[4]));}}),
 magma:tint('fire','hot',{/* 열석 화살: 갈라진 달군 돌 */
  head(x,y,d,s,f){const p=Q.hot;for(let i=4;i>0;i--)X.disc(x-d*i*6,y-i,4.4-i*.8,p[i>2?1:2]);turn('lava',x,y,f*.6,p,1.8);},
  burst(x,y,r,z,rd,f){const p=Q.hot,e=eo(z);X.line1(p);out(z,.62);if(z<.45){X.disc(x,y,r*.7*(1-z),p[2]);X.disc(x,y,r*.45*(1-z),p[4]);}for(let i=0;i<8;i++){const a=-PI*(i+.5)/8+(rd()-.5)*.3,l=r*1.5*e;turn('lava',x+cos(a)*l,y+sin(a)*l+z*z*30,z*9+i,p,i%2?.8:1.2);}X.ell(x,y+r*.4,r*(.6+z),4,p[2],2);},
  ring(x,y,R,z,f){const p=Q.hot;X.ell(x,y+2,R,R*.5,p[1],8);X.ell(x,y+2,R-1,R*.5-1,p[3],3);round(x,y,R,cnt(R,22),.2,(a,b,an,i)=>turn('lava',a,b-sin(z*PI)*(10+i%3*5),f*.3+i,p,1.2));},
  link(ax,ay,bx,by,z,f){const p=Q.hot,u=seg(z,0,.42);if(u<1){const y=ay+(by-ay)*u-sin(u*PI)*24;THEME.magma.head(ax+(bx-ax)*u,y,bx>ax?1:-1,8,f);}else THEME.magma.burst(bx,by,20,seg(z,.42,1),rng(9),f);},
  fall(x,y,f){const p=Q.hot;X.line(x,y-6,x+7,y-34,4,p[1]);X.line(x,y-6,x+5,y-24,2,p[3]);turn('lava',x,y,f,p,1.8);}}),
 scale:mk('guard',{/* 저울 조준: 추와 저울 */
  head(x,y,d,s,f){arrow(x+d*5,y,d>0?0:PI,Q.guard,20,2);spr('coin',x-d*8,y,Q.gold);},
  trail(ax,ay,bx,by,z,f){const n=Math.max(3,Math.abs(bx-ax)/12|0);X.line(ax,ay,bx,by,2,Q.guard[3]);for(let i=0;i<n;i++)spr('coin',ax+(bx-ax)*(i+.5)/n,ay+sin(i*2+f)*5+z*z*20,Q.gold);},
  ring(x,y,R,z,f){const p=Q.guard;band(x,y,R,1.5,p);round(x,y,R,cnt(R,27),f*.02,(a,b,an,i)=>i%2?spr('weight',a,b-4,p):spr('coin',a,b,Q.gold));}}),
 glacier:tint('frost','berg',{/* 서리 화살: 빙산 조각 */
  head(x,y,d,s,f){const p=Q.berg;arrow(x+d*8,y,d>0?0:PI,p,22,2);X.shard(x-d*4,y-4,d>0?.3:PI-.3,9,3,p);X.shard(x-d*4,y+4,d>0?-.3:PI+.3,9,3,p);},
  ring(x,y,R,z,f){const p=Q.berg;round(x,y,R,cnt(R,19),0,(a,b,an,i)=>{X.shard(a,b-3,-PI/2+cos(an)*.9,15*(1-z*.4),5,p);});}}),
 thunder:tint('shock','thunder',{/* 천둥 화살: 하늘에서 꽂히는 굵은 벼락 */
  head(x,y,d,s,f){arrow(x+d*5,y,d>0?0:PI,Q.thunder,20,1);const h=rng(f*3+1);X.bolt(x,y,x-d*26,y+(h()-.5)*20,h,Q.thunder,1);},
  burst(x,y,r,z,rd,f){const p=Q.thunder,h=rng(f*9+(x|0));X.line1(p);out(z,.65);if(z<.55)X.bolt(x+(h()-.5)*22,y-120,x,y+8,h,p,z<.3?4:2,true);X.ell(x,y+9,r*(.4+z),3+z*3,p[3],1.6);for(let i=0;i<5;i++)X.sprite(SP.sparkS,x+(h()-.5)*r*2.4,y+(h()-.5)*r*1.4,p);},
  ring(x,y,R,z,f){const p=Q.thunder,h=rng(f*5+2);X.ell(x,y+3,R,R*.5,p[2],2);round(x,y+3,R,8,f*.02,(a,b)=>X.bolt(a+(h()-.5)*16,b-44,a,b,h,p,z<.4?2:1));},
  fall:null,sky:1}),
 oath:tint('bind','rope',{/* 연대 사격: 꼰 밧줄과 매듭 */
  head(x,y,d,s,f){arrow(x+d*5,y,d>0?0:PI,Q.rope,18,1);X.sprite(SP.knot,x-d*9,y,Q.rope);},
  trail(ax,ay,bx,by,z,f){rope(ax,ay,bx,by,Q.rope,z*10);},link(ax,ay,bx,by,z,f){rope(ax,ay,bx,by,Q.rope,(1-z)*9);X.sprite(SP.knot,bx,by,Q.rope);},
  burst(x,y,r,z,rd,f){const p=Q.rope,o=1-eo(seg(z,0,.35));X.line1(p);out(z,.7);for(let i=-1;i<2;i++)X.ell(x,y+i*8,r*(.7+o),4+o*3,p[3+(i&1)],2.4);X.sprite(SP.knot,x,y,p);},
  ring(x,y,R,z,f){const p=Q.rope;X.ell(x,y,R,R*.5,p[1],5);const n=Math.ceil(R*TAU);for(let i=0;i<n;i++){const an=i/n*TAU,k=(i+f*2)%7;if(k<3)X.px(x+cos(an)*(R-1-k),y+sin(an)*(R-1-k)*.5,p[4]);else X.px(x+cos(an)*(R-2),y+sin(an)*(R-2)*.5,p[2]);}round(x,y,R,6,f*.03,(a,b)=>X.sprite(SP.knot,a,b,p));}}),
 /* 기본 스킬이 쓰는 결: 원소 그대로 */
 fire:mk('fire',{}),frost:mk('frost',{}),shock:mk('shock',{}),ink:mk('ink',{}),wind:mk('wind',{}),bind:mk('bind',{}),sun:mk('sun',{}),water:mk('water',{}),shadow:mk('shadow',{}),guard:mk('guard',{}),crush:mk('crush',{}),
 light:tint('sun','gold',{head(x,y,d,s,f){arrow(x+d*5,y,d>0?0:PI,Q.gold,20,1);},link(ax,ay,bx,by,z,f){const u=seg(z,0,.5),an=Math.atan2(by-ay,bx-ax);if(u<1){X.keep(.5);X.line(ax,ay,ax+(bx-ax)*u,ay+(by-ay)*u,1,Q.gold[3]);X.keep(1);arrow(ax+(bx-ax)*u,ay+(by-ay)*u,an,Q.gold,20,1);}else THEME.light.burst(bx,by,15,seg(z,.5,1),rng(3),f);}}),
 heal:tint('sun','heal',{})};
/* 화살을 쏘는 브란의 잇기: 원소 촉이 날아가 박힌다 */
for(const k of ['irons','iron','blot','scale','glacier']){const T=THEME[k];T.shot=(ax,ay,bx,by,z,f)=>{const u=seg(z,0,.42);if(u<1)arrow(ax+(bx-ax)*u,ay+(by-ay)*u,Math.atan2(by-ay,bx-ax),Q[T.pal],20,k==='iron'?3:1);else T.burst(bx,by,17,seg(z,.42,1),rng(5),f);};}
for(const k of ['wax','magma','light'])THEME[k].shot=THEME[k].link;
const BUILD={seon:{aw1:['flash','lamp','mist'],aw2:['noon','ebb','gale'],aw3:['orb','star','echo']},bran:{aw1:['irons','wax','iron'],aw2:['blot','magma','scale'],aw3:['glacier','thunder','oath']}};
/* 줄기 밖(기본·방어·소환) 스킬의 결 */
const ONE={lamp:'lamp',slash:'gale',arc:'noon',pull:'bind',beam:'noon',dawn:'shock',ward:'lamp',flare:'light',mend:'heal',beacon:'noon',s1_tower:'noon',s2_watch:'lamp',s3_pillar:'orb',s1d_veil:'mist',s2c_core:'guard',s2c_ult:'guard',s3d_hug:'orb',s1d_wall:'guard',s3d_never:'noon',
 ssum1_:'noon',ssum3_:'orb',bsum2_:'thunder',bsum3_:'glacier',
 chain:'light',strike:'crush',bind:'irons',whirl:'wind',collect:'shock',fore:'light',guard:'guard',intim:'light',collat:'heal',b2_joint:'oath',b3c_core:'guard',b1d_coat:'crush',b2c_act:'scale',b1d_shield:'guard',b2d_scale:'scale',b3d_last:'oath',b1_tag:'wax'};
const themeOf=(who,s)=>{if(!s)return 'sun';const dawn=typeof G2_DAWN!=='undefined';if(!dawn&&s.bk&&BUILD[who]&&BUILD[who][s.tab])return BUILD[who][s.tab][+s.bk[1]];const o=!dawn&&(ONE[s.id]||ONE[s.id.replace(/(sum\d_).*/,'$1')]);if(o)return o;return THEME[s.el]?s.el:'light';};

/* ---------- 방어 스킬이 몸 둘레에 도는 그림: [조각, 개수, 팔레트, 껍질 모양] ---------- */
const AURA={s1d_veil:['flake',5,'frost','mist'],s2c_ult:['tower',2,'guard','night'],s3d_hug:['sun',3,'dusk','arms'],s1d_wall:['plate',4,'guard','wall'],s3d_never:['sun',1,'sun','halo'],
 b1d_coat:['plate',6,'crush','coat'],b2c_act:['page',5,'paper','pages'],b1d_shield:['plate',2,'bind','book'],b2d_scale:['scale',1,'gold','scale'],b3d_last:['knot',4,'rope','rope']};
const me=cam=>({x:P.x+P.w/2-cam.x,y:P.y+P.h/2-cam.y,g:P.y+P.h-cam.y});
function aura(v,el,cam){const [k,n,pn,sh]=AURA[v.sid],p=Q[pn],c=me(cam),f=Math.floor(el*FPS),a=Math.min(seg(el,0,.3),seg(v.T-el,0,.35));X.line1(p);X.keep(a);const at=(an,R)=>[c.x+cos(an)*R,c.y+sin(an)*R*.42];
 if(sh==='mist'){for(let i=0;i<7;i++){const q=el*.7+i*.9;X.keep(.42*a);X.disc(c.x+cos(q)*21,c.y+9+sin(q*1.7)*5,7,p[3]);}X.keep(a);}
 if(sh==='night'){X.ell(c.x,c.g,34,6,p[2],2);for(const d of [-1,1]){const q=el*1.4*d;for(let j=8;j<46;j++){const w=j*.13;X.keep(.4*a);X.rect(c.x+cos(q)*j,c.y-22+sin(q)*j*.3-w,1,w*2,p[4]);}}X.keep(a);spr('tower',c.x,c.y-28,p);}
 if(sh==='arms')for(const d of [-1,1])X.crescent(c.x,c.y,21,d>0?PI:0,.16,p);
 if(sh==='wall'){for(const d of [-1,1])for(let j=0;j<5;j++)X.rect(c.x+d*20-3,c.g-6-j*6,6,5,p[j%2?2:3]);}
 if(sh==='halo'){X.sun(c.x,c.y-28,5,f,p,8);X.ell(c.x,c.g,18,4,p[3],1.4);for(let i=0;i<5;i++){const z=(el*.8+i/5)%1;X.sprite(SP.sparkS,c.x+sin(i*4)*14,c.g-z*36,p);}}
 if(sh==='book'){spr('tag',c.x+P.face*16,c.y,p,{s:2});X.line(c.x+P.face*8,c.y-9,c.x+P.face*8,c.y+9,2,p[3]);}
 if(sh==='scale'){const t=sin(el*2)*3;spr('scale',c.x,c.y-28,p,{s:1});spr('weight',c.x-20,c.y+2+t,Q.guard);spr('weight',c.x+20,c.y+2-t,Q.guard);X.ell(c.x,c.g,20,4,p[3],1.4);}
 if(sh==='rope'){X.ell(c.x,c.y+4,19,6,p[3],2.4);X.ell(c.x,c.y-6,16,5,p[2],2);}
 if(!['halo','night','scale','book'].includes(sh))for(let i=0;i<n;i++){const [x,y]=at(el*2.1+i*TAU/n,sh==='coat'?15:23);if(k==='sun')X.sun(x,y,4,f,p,8);else spr(k,x,y,p);}
 X.keep(1);}

/* ---------- 신호가 없는 스킬 · 따로 그리는 스킬 ---------- */
const DUR={arc:.45,ward:.7,mend:.9,beacon:.8,collat:.8,guard:.6,strike:.42,bind:.5,s1_tower:10.3,s2_watch:.8,s3_hand:.75,s3_three:6,flare:.55,b2_joint:.8,intim:.55,b1_tag:.8,b3_sign:.75,b2_clear:.6,strikeS:.4,guardS:.6,callS:.6};
const SCENE={
 arc(v,el,z,c,f){const p=Q.sun,R=20+eo(seg(z,0,.6))*50;out(z,.5);for(let k=0;k<3;k++){const n=Math.ceil((R-k*3)*PI);for(let i=0;i<=n;i++){const a=-PI/2+(i/n-.5)*PI*1.25*1;X.px(c.x+cos(a)*(R-k*3)*1,c.y+8+sin(a)*(R-k*3)*.9,p[4-k]);X.px(c.x+cos(a)*(R-k*3-1),c.y+8+sin(a)*(R-k*3-1)*.9,p[3-k]);}}for(let i=0;i<5;i++){const a=-PI/2+(i-2)*.52;spr('lens',c.x+cos(a)*R,c.y+8+sin(a)*R*.9,p);X.ray(c.x,c.y,a,10,R-6,3,p[3]);}},
 ward(v,el,z,c,f){const p=Q.fire,o=1-eo(seg(z,0,.4));out(z,.7);for(let i=0;i<4;i++){const a=i*TAU/4+z*3;spr('lantern',c.x+cos(a)*(20+o*30),c.y+sin(a)*(12+o*16),p);}X.ell(c.x,c.y,18+o*8,20+o*8,p[3],1.5);},
 mend(v,el,z,c,f){const p=Q.heal;out(z,.7);for(let i=0;i<9;i++){const u=cl(z*1.5-i*.06,0,1),x=c.x+sin(i*2.4)*17;if(u>0&&u<1)spr(i%3?'plus':'heart',x,c.g-u*46,p);}X.ell(c.x,c.g,10+z*20,3+z*3,p[3],2);},
 beacon(v,el,z,c,f){const p=Q.sun;out(z,.75);spr('tower',c.x,c.y-34,p,{s:2});for(const d of [-1,1])for(let j=6;j<70*eo(z);j++){const w=j*.16;X.keep(.5);X.rect(c.x+d*j,c.y-41-w,1,w*2,p[3]);X.keep(1);X.px(c.x+d*j,c.y-41,p[4]);}},
 collat(v,el,z,c,f){out(z,.75);for(let i=0;i<8;i++){const a=i*TAU/8+z*5,R=36*(1-eo(z))+3;spr('coin',c.x+cos(a)*R,c.y+sin(a)*R*.7,Q.gold);}if(z>.4)spr('heart',c.x,c.y-20-z*8,Q.heal,{s:2});},
 guard(v,el,z,c,f){const p=Q.guard,o=1-eo(seg(z,0,.35));out(z,.7);for(let i=0;i<3;i++)for(let j=0;j<3;j++)spr('plate',c.x+(i-1)*10*(1+o*2),c.y+(j-1)*11*(1+o*2),p);},
 strike(v,el,z,c,f){const p=Q.crush,x=c.x+v.face*22;out(z,.55);X.crescent(c.x+v.face*8,c.y,24,v.face>0?PI:0,.3,p);THEME.crush.burst(x+v.face*6,c.y+6,17,z,rng(v.seed),f);},
 s1_tower(v,el,z,c,f,cam){const p=Q.sun,x=v.x-cam.x,g=v.g-cam.y,a=Math.min(seg(el,0,.4),seg(v.T-el,0,.4)),q=el*1.9;X.keep(a);spr('tower',x,g-25,p,{s:4});const d=cos(q),w=Math.abs(d);for(let j=8;j<100*w;j++){const k=2+j*.15;X.keep(.45*a);X.rect(x+Math.sign(d)*j,g-44-k+j*.2,1,k*2,p[3]);X.keep(a);X.px(x+Math.sign(d)*j,g-44+j*.2,p[4]);}const t=el%1;if(t<.45&&el>.5){X.keep(1-t*2);X.ell(x,g,20+t*180,6+t*20,p[3],2);}},
 s2_watch(v,el,z,c,f){const p=Q.fire;out(z,.75);for(const d of [-1,1]){X.line(c.x+d*20,c.g,c.x+d*20,c.g-32*eo(seg(z,0,.4)),2,p[1]);spr('lantern',c.x+d*20,c.g-34*eo(seg(z,0,.4)),p,{s:2});}X.ell(c.x,c.g,22+z*14,5,p[3],2);},
 s3_hand(v,el,z,c,f,cam){const T=THEME.orb,t=v.at[0],x1=t?t.x-cam.x:c.x+v.face*120,y1=t?t.y-cam.y:c.y,x0=v.x-cam.x+v.face*8,y0=v.y-cam.y,u=seg(el,0,.2);if(u<1){T.trail(x0,y0,x0+(x1-x0)*u,y0+(y1-y0)*u-sin(u*PI)*16,.1,f);T.head(x0+(x1-x0)*u,y0+(y1-y0)*u-sin(u*PI)*16,v.face,10,f);}else T.burst(x1,y1,44,seg(el,.2,v.T),rng(v.seed),f);},
 s3_three(v,el,z,c,f){const a=Math.min(seg(el,0,.3),seg(v.T-el,0,.3)),p=Q.dusk;X.keep(.5*a);X.ell(c.x,c.y,56,28,p[2],1.4);X.keep(a);for(let i=0;i<3;i++){const q=el*3.4+i*TAU/3;for(let j=5;j>0;j--)X.disc(c.x+cos(q-j*.13)*56,c.y+sin(q-j*.13)*28,5-j*.8,p[j>3?1:2]);X.sun(c.x+cos(q)*56,c.y+sin(q)*28,7,f+i,p,8);}},
 flare(v,el,z,c,f){const p=Q.gold,o=eo(z);out(z,.4);for(let i=0;i<8;i++)X.ray(c.x,c.y,i*TAU/8,8,(i%2?46:88)*o,i%2?4:8*(1-z)+1,p[i%2?3:4]);for(let i=0;i<8;i++)X.sprite(SP.spark,c.x+cos(i*TAU/8+.4)*70*o,c.y+sin(i*TAU/8+.4)*42*o,p);if(z<.4)X.disc(c.x,c.y,18*(1-z*2),p[4]);},
 intim(v,el,z,c,f){const p=Q.seal,o=eo(z);out(z,.5);spr('eye',c.x,c.y-30,p,{s:2});for(let i=0;i<3;i++)X.ell(c.x,c.y,90*o*(1-i*.22),40*o*(1-i*.22),p[i?2:3],2);},
 b2_joint(v,el,z,c,f){const p=Q.rope,o=1-eo(seg(z,0,.4));out(z,.75);spr('page',c.x-13-o*22,c.y-22,Q.paper,{s:2});spr('page',c.x+15+o*22,c.y-22,Q.paper,{s:2});if(z>.3)X.sprite(SP.knot,c.x,c.y-22,p);X.ell(c.x,c.y+4,22,7,p[3],2.4);},
 b1_tag(v,el,z,c,f,cam){const t=v.at[0];if(!t)return;const x=t.x-cam.x,y=t.y-cam.y,q=eo(seg(z,0,.25));out(z,.8);spr('tag',x,y-(1-q)*44,Q.paper,{s:2});if(q>=1){spr('wax',x+6,y+6,Q.seal);if(z<.6)for(let i=0;i<8;i++)X.ray(x,y,i*TAU/8,14+z*14,20+z*26,2,Q.seal[2]);}},
 b3_sign(v,el,z,c,f,cam){const t=v.at[0];if(!t)return;const x=t.x-cam.x,y=t.y-cam.y,p=Q.thunder,h=rng(f*7+v.seed%99);if(z<.6)X.bolt(x+(h()-.5)*30,-8,x,y+10,h,p,6,true);out(z,.75);/* 허공에 휘갈긴 서명 */const n=Math.floor(60*seg(z,.05,.45));let px,py;for(let i=0;i<n;i++){const u=i/60,a=x-34+u*68,b=y-30+sin(u*15)*11*(1-u*.5);if(i)X.line(px,py,a,b,3,p[i%9<2?4:3]);px=a;py=b;}},
 b2_clear(v,el,z,c,f){const p=Q.guard,q=eo(seg(z,0,.3)),x=c.x+v.face*34;out(z,.7);spr('weight',x,c.g-15-(1-q)*60,p,{s:3});if(q>=1){X.ell(x,c.g,20+z*30,4+z*4,p[3],2);for(let i=0;i<6;i++)spr('coin',x+(i-2.5)*13,c.g-8-sin(z*PI)*(18+i%2*9),Q.gold);}},
 callS(v,el,z,c,f){const T=THEME[v.th];T.burst(c.x,c.y-26,30,z,rng(v.seed),f);if(/ult$/.test(v.id)){X.keep(1-seg(z,.6,1)*.95);T.colm(c.x,c.g,20,150*eo(seg(z,0,.25)),z,f);T.ring(c.x,c.g-4,20+eo(z)*90,z,f,rng(v.seed));}},
 strikeS(v,el,z,c,f,cam){const T=THEME[v.th];for(const t of v.at){const x=t.x-cam.x,y=t.y-cam.y;T.trail(x-46,y-44,x,y,z,f,rng(v.seed));T.burst(x,y,24,z,rng(v.seed),f);}},
 guardS(v,el,z,c,f){const T=THEME[v.th],p=Q[T.pal];out(z,.6);for(const d of [-1,1])spr(v.who==='bran'?'wing':'plume',c.x+d*(17+(1-eo(z))*20),c.y-4,p,{s:2,fx:d<0});X.ell(c.x,c.y,24,25,p[3],1.5);}};
const SUMK={0:'callS',5:'callS',1:'strikeS',3:'guardS'};

/* ---------- 신호 → 그림 ---------- */
const GEN=new Set(['beam','ray','ring','line','stamp','slam','slash','swirl','bow','spriteArt']);
const LIFE={beam:.42,ray:.46,line:.36,ring:.46,stamp:.5,slam:.4,slash:.26,swirl:.3,spriteArt:.32};
let TAG=null;const isG2=()=>typeof g2On==='function'&&g2On();
const ultOwn=sid=>typeof ULT_FX_IDS!=='undefined'&&ULT_FX_IDS.includes(sid);
const near2=(e,x,y)=>Math.hypot(e.x+e.w/2-x,e.y+e.h/2-y);
const RGB={};for(const k in EL)RGB[EL[k].rgb]=k;
/* 스킬 밖에서 생긴 고리·선: 색이 원소 색이면 그 원소로 */
const elOf=v=>v.el||RGB[v.col]||(v.k==='line'?'shock':'light');
const pick=(L,n)=>L.slice(0,n||8).map(e=>({x:e.x+e.w/2,y:e.y+e.h/2}));
function conv(v){const o=v.bowk||v.k,C0=v.sk&&!v.tr?v.sk:null;
 if(C0&&(C0.own&&!(o==='spriteArt'&&C0.who==='bran'&&!isG2())||SKIP[C0.sid]&&SKIP[C0.sid].includes(o))){v.k='hushed';v.bowk=null;return;}
 const s=C0&&C0.s,d=C0&&AWP[C0.sid]||{},c=pc();v.k='spx';v.o=o;v.fk=d.f;v.bowk=null;v.th=C0?C0.th:elOf(v);v.bran=C0?C0.who==='bran':0;v.f=v.f||v.face||P.face||1;v.seed=(Math.random()*1e6)|0;v.x0=c.x;v.y0=c.y;v.at=[];v.id=C0&&C0.sid;
 if(o==='beam')v.at=pick(live().filter(e=>overlap({x:v.x,y:v.y,w:v.w,h:Math.max(v.h,18)},e)));
 if(o==='ring')v.at=(v.r1||0)>=70&&C0&&!v.quiet?pick(live().filter(e=>near2(e,c.x,c.y)<v.r1)):[];
 if(o==='line'){if(!C0&&!v.tr){let m=null,b=70;for(const q of SUMMON){const h=Math.hypot(q.x-v.x,q.y-v.y);if(h<b){b=h;m=q;}}if(m){v.x0=m.x;v.y0=m.y;v.th=m.el;v.summon=1;}}
  /* 튕기는 스킬은 앞에 맞은 적에서 이어진다 */
  else if(C0&&(d.f==='chain'||/^(s1_lens|b1_levy)$/.test(C0.sid))){const p=C0.last;if(p){v.x0=p.x;v.y0=p.y;}C0.last={x:v.x,y:v.y};v.hop=1;}
  if(v.tr&&v.from){v.x0=v.from.x;v.y0=v.from.y;}}
 const L=LIFE[o]||.4;v.T=o==='ray'&&d.f==='pillar'?.75:C0&&C0.sid==='s3_pillar'&&o==='ray'?.8:o==='ring'&&d.f==='pulse'?.44:L;v.t=v.T;}
/* 장면을 따로 그리는 스킬에서 지울 신호 */
const ALL=[...GEN],SKIP={s3_three:['ring','spriteArt'],s1_tower:['ring','spriteArt'],b1_tag:ALL,b3_sign:ALL,b2_clear:ALL,b2_joint:ALL,ward:ALL,mend:ALL,beacon:ALL,collat:ALL,guard:ALL,flare:ALL,intim:ALL,s2_watch:ALL,s3_hand:ALL,arc:ALL,strike:ALL};
for(const k in AURA)SKIP[k]=['spriteArt','ring'];
/* 활: 원소 색 도트 활이 휘었다 펴진다 */
function bow(x,y,d,z,p){const b=sin(Math.min(1,z*2.4)*PI)*5,n=15;for(let i=-n;i<=n;i++){const u=i/n,xx=x+d*(10*(1-u*u)+b*(1-u*u));X.rect(xx,y+i,3,1,p[2]);X.px(xx+(d>0?2:0),y+i,p[4]);}const s=z<.4?z*20:0;X.line(x,y-n,x-d*s,y,1,p[4]);X.line(x-d*s,y,x,y+n,1,p[4]);}
const DRAW={
 /* 앞으로 나가는 것: 머리가 날아가며 적마다 터진다 */
 beam(v,T,el,z,f,cam,r){const d=v.f,xa=(d>0?v.x:v.x+v.w)-cam.x,xb=(d>0?v.x+v.w:v.x)-cam.x,y=v.y+Math.min(v.h||16,18)/2-cam.y,u=seg(el,0,.16),x=xa+(xb-xa)*u,q=seg(el,.16,v.T),big=/act2$|ult$/.test(v.id||'');
  X.keep(1-seg(q,.3,1)*.9);if(T.trail)T.trail(xa,y,x,y,q,f,r);X.keep(1);if(u<1)T.head(x,y,d,big?11:8,f);else if(q<.9)T.burst(xb,y,big?24:17,q,r,f);
  for(const a of v.at){const ax=a.x-cam.x,t=.16*Math.abs(ax-xa)/(v.w||1),k=seg(el,t,t+.28);if(k>0&&k<1){T.burst(ax,a.y-cam.y,big?19:15,k,rng(v.seed+(a.x|0)),f);X.keep(1);}}},
 ring(v,T,el,z,f,cam,r){const c=me(cam),R1=v.r1||60,e=eo(z);if(R1<70){X.keep(1-z*.8);X.ell(c.x,c.y,v.r0+(R1-v.r0)*e,(v.r0+(R1-v.r0)*e)*.8,Q[T.pal][3],2);return;}
  const R=(v.r0||8)+(R1-(v.r0||8))*e;out(z,.55);T.ring(c.x,c.y+7,R,z,f,r);
  /* 연계기는 고리가 겹으로 퍼진다. 새 각성 연계 보조(act2)는 한가운데가 한 번 더 터진다 */
  if(/combo$/.test(v.id||'')&&R>40)T.ring(c.x,c.y+7,R*.6,z,f+3,r);
  if(/act2$/.test(v.id||'')){X.keep(1);T.burst(c.x,c.y,30,z,r,f);}X.keep(1);
  for(const a of v.at){const t=.22*Math.hypot(a.x-c.x-cam.x,a.y-c.y-cam.y)/R1,k=seg(el,t,t+.24);if(k>0&&k<1)T.burst(a.x-cam.x,a.y-cam.y,14,k,rng(v.seed+(a.x|0)),f);X.keep(1);}},
 /* 위에서 내려오는 것: 기둥이거나 떨어지는 것 */
 ray(v,T,el,z,f,cam,r){const x=v.x-cam.x,g=v.y-cam.y;if(v.fk==='pillar'||v.id==='s3_pillar'){X.keep(1-seg(z,.8,1)*.9);T.colm(x,g,24,150*eo(seg(z,0,.16)),z,f);X.keep(1);if(z<.6)T.burst(x,g-8,34,z/.6,r,f);return;}
  if(T.sky){T.burst(x,g-8,18,z,r,f);return;}const u=seg(el,0,.15);if(u<1){const y=g-120*(1-u)-8;T.fall?T.fall(x+(T===THEME.star?(1-u)*44:0),y,f):drop0(T,x,y,f);}else T.burst(x,g-10,19,seg(el,.15,v.T),r,f);},
 line(v,T,el,z,f,cam,r){const x0=v.x0-cam.x,y0=v.y0-cam.y,x=v.x-cam.x,y=v.y-cam.y;
  if(v.fk==='fan'||v.id==='whirl'){const u=seg(el,0,.18);if(u<1){X.keep(.8);T.trail(x0,y0,x0+(x-x0)*u,y0+(y-y0)*u,.35,f,r);X.keep(1);if(Math.abs(y-y0)<24&&!v.bran)T.head(x0+(x-x0)*u,y0+(y-y0)*u,v.f,7,f);else if(v.bran)arrow(x0+(x-x0)*u,y0+(y-y0)*u,Math.atan2(y-y0,x-x0),Q[T.pal],18,1);else T.head(x0+(x-x0)*u,y0+(y-y0)*u,v.f,6,f);}else T.burst(x,y,13,seg(el,.18,v.T),r,f);return;}
  if(v.bran&&!v.hop&&T.shot){T.shot(x0,y0,x,y,z,f);return;}
  X.keep(1-seg(z,.45,1)*.9);if(v.tr&&T.pal==='shock')X.bolt(x0,y0,x,y,rng(f*11+(x0|0)),Q.shock,1);else T.link(x0,y0,x,y,z,f,r);X.keep(1);if(z<.95)T.burst(x,y,v.tr||v.summon?11:16,z,r,f);},
 stamp(v,T,el,z,f,cam,r){const x=v.x-cam.x,y=v.y-cam.y+10,x0=v.x0-cam.x,y0=v.y0-cam.y,u=seg(el,0,.16);if(T.sky||T===THEME.star){DRAW.ray({x:v.x,y:v.y+30,T:v.T,id:v.id},T,el,z,f,cam,r);return;}if(u<1){if(T.shot)T.shot(x0,y0,x,y,u*.41,f);else T.head(x0+(x-x0)*u,y0+(y-y0)*u,v.f,9,f);}else T.burst(x,y,26,seg(el,.16,v.T),r,f);},
 slam(v,T,el,z,f,cam,r){T.burst(v.x-cam.x,v.y-cam.y-8,24,z,r,f);},
 slash(v,T,el,z,f,cam,r){const p=Q[T.pal],x=(v.f>0?v.x:v.x+v.w)-cam.x,y=v.y+13-cam.y;out(z,.5);X.crescent(x+v.f*(8+z*16),y+(v.k2?3:-3),19,(v.f>0?PI:0)+(v.k2?-.6:.6)*v.f,.34,p);for(let i=0;i<4;i++)X.line(x+v.f*(6+i*5),y-10+i*6,x+v.f*(20+i*6+z*12),y-10+i*6,1,p[3]);},
 swirl(v,T,el,z,f,cam,r){const c=me(cam);T.ring(c.x,c.y+4,50,z,f,r);},
 /* 손끝에서 나오는 짧은 시전 표시. 브란은 활 */
 spriteArt(v,T,el,z,f,cam,r){const c=me(cam),p=Q[T.pal],d=v.f;if(v.bran){out(z,.6);bow(c.x+d*9,c.y,d,z,p);return;}out(z,.4);const x=c.x+d*13,y=c.y-2;for(let i=0;i<6;i++)X.ray(x,y,i*TAU/6+.3,4+z*9,8+z*13,2,p[i%2?3:4]);X.ell(x,y,4+z*9,6+z*10,p[2],1.4);},
 field(v,T,el,z,f,cam,r){const a=Math.min(eo(seg(el,0,.3)),seg(v.T-el,0,.35));X.keep(Math.min(1,a+.15));T.ground(v.x-cam.x,v.g-cam.y,v.w,a,el,f,r);X.keep(1);},
 aura(v,T,el,z,f,cam){aura(v,el,cam);},
 scene(v,T,el,z,f,cam,r){SCENE[v.sc](v,el,z,me(cam),f,cam);}};
function drawAll(cam){let on=false,n=0;for(const v of vfx){if(GEN.has(v.k)&&!(v.k==='spriteArt'&&isG2()&&!v.sk))conv(v);if(v.k!=='spx'||v.t<=0)continue;if(++n>70)continue;if(!on){X.open(cam);on=true;}
  const el=Math.floor((v.T-v.t)*FPS+.001)/FPS,z=cl(el/v.T,0,1),T=THEME[v.th]||THEME.light;X.line1(Q[T.pal]);X.keep(1);
  try{DRAW[v.o](v,T,el,z,Math.floor((v.T-v.t)*FPS)+(v.seed&15),cam,rng(v.seed));}catch(e){SKPX.err=v.o+' '+v.id+' '+e.message;}X.keep(1);}
 const ch=A();if(ch&&ch.buf&&!isG2()&&buffs(ch,cam,on))on=true;if(on)X.flush();}
/* 켜 둔 방어·연계기: 몸 둘레 표시 */
function buffs(ch,cam,on){const B=ch.buf;let k=on;const go=()=>{if(!k){X.open(cam);k=true;}},c=me(cam),t=S.time,f=Math.floor(t*FPS);
 if(B.ward){go();const p=Q.fire;X.line1(p);X.keep(.7);X.ell(c.x,c.y,14,17,p[3],1.2);X.keep(1);spr('lantern',c.x+cos(t*2)*14,c.y+sin(t*2)*8,p);}
 if(B.guard){go();const p=Q.guard;X.line1(p);for(const d of [-1,1])spr('plate',c.x+d*13,c.y+sin(t*3)*1.5,p);}
 if(B.beacon){go();const p=Q.sun;X.line1(p);for(let i=0;i<5;i++)X.sprite(SP.sparkS,c.x+cos(t*3+i)*13,c.y+12-((t*30+i*7)%30),p);}
 for(const q in B)if(/^pulse_/.test(q)&&B[q].t>0){go();const s=skDef(ch,q.slice(6)),T=THEME[themeOf(ch.id,s)],p=Q[T.pal],R=((AWP[q.slice(6)]||{}).r||110)*.8;X.line1(p);X.keep(.55);const n=Math.ceil(R*5);for(let i=0;i<n;i++)if((i*24/n+f*.4)%2<1)X.px(c.x+cos(i/n*TAU)*R,c.g-2+sin(i/n*TAU)*R*.3,p[3]);X.keep(1);break;}
 return k;}

/* ---------- 신호에 스킬 이름표 붙이기 ---------- */
function tagged(cast,fn,self,args){const old=new Set(vfx),keep=TAG;TAG=cast;try{return fn.apply(self,args||[]);}finally{TAG=keep;for(const v of vfx)if(!old.has(v)&&GEN.has(v.k)&&!v.sk)v.sk=cast;}}
{const _l=later;later=function(t,fn){const c=TAG;return _l(t,c?()=>tagged(c,fn):fn);};}
function scene(o){const v=Object.assign({k:'spx',o:'scene',x:P.x+P.w/2,y:P.y+P.h/2,g:P.y+P.h,face:P.face||1,f:P.face||1,seed:(Math.random()*1e6)|0,at:[]},o);v.t=v.T;vfx.push(v);return v;}
{const _u=useSkill;useSkill=function(slot){const ch=A(),sid=ch&&ch.keys[slot],s=sid&&skDef(ch,sid);if(!s)return _u.apply(this,arguments);
  const g2=isG2(),own=ultOwn(sid)||g2,cast={sid,s,who:ch.id,th:themeOf(ch.id,s),own},b=ch.cd[sid]||0,tg=nearest(1,/tag|sign/.test(sid)?90:240),sum=SUMMON_SKILLS[sid],tg2=sum&&sum.kind===1?SUMMON.filter(c=>c.who===ch.id).map(c=>live().sort((a,q)=>near2(a,c.x,c.y)-near2(q,c.x,c.y))[0]).filter(Boolean):null;
  const at=pick(tg),r=tagged(cast,_u,this,arguments);if(own||(ch.cd[sid]||0)<=b)return r;const d=AWP[sid]||{},base={sid,id:sid,th:cast.th,who:ch.id};
  if(sum){const k=SUMK[sum.kind];if(k)scene(Object.assign(base,{sc:k,T:DUR[k],at:tg2?pick(tg2):[]}));}
  else if(AURA[sid]&&d.f==='aura')scene(Object.assign(base,{o:'aura',T:d.dur}));
  else if(d.f==='field'){const w=d.w||160;scene(Object.assign(base,{o:'field',x:P.x+P.w/2+P.face*(w/2+10),w,T:d.dur}));}
  else if(SCENE[sid])scene(Object.assign(base,{sc:sid,T:sid==='s3_three'?6:DUR[sid],at}));
  return r;};}
{const _dv=drawVFX;drawVFX=function(cam){drawAll(cam);_dv(cam);};}
/* 날아가는 투사체 (p5_world 의 투사체 그리기가 먼저 부른다): 그렸으면 true */
function proj1(p,cam){if(p.hostile)return false;const s=p.skill,x=p.x-cam.x,y=p.y-cam.y,an=Math.atan2(p.vy||0,p.vx),d=p.vx<0?-1:1,f=Math.floor(S.time*FPS);if(isG2()&&p.kind!=='lightArrow'&&p.kind!=='hook')return !!(s&&s.sid==='palm');
 X.open(cam);const T=s&&s.owner&&s.owner.sk&&THEME[themeOf(s.owner.id,skDef(s.owner,s.sid))];
 if(p.kind==='lightArrow'){const k=T&&s.sid!=='chain'?Q[T.pal]:Q.gold;X.line1(k);X.keep(.5);X.line(x-cos(an)*20,y-sin(an)*20,x-cos(an)*44,y-sin(an)*44,2,k[2]);X.keep(1);arrow(x+cos(an)*8,y+sin(an)*8,an,k,20,1);}
 else if(p.kind==='hook'){X.line1(Q.bind);X.chain(P.x+P.w/2-cam.x,P.y+8-cam.y,x,y,Q.bind);spr('hook',x+d*2,y,Q.bind,{fx:d<0,s:2});}
 else if(T){X.line1(Q[T.pal]);T.head(x,y,d,8,f);}else return false;X.flush();return true;}
/* 어두운 맵: 연출 둘레가 원소 색으로 밝아진다 */
{const _e=engLights;engLights=function(cam){_e(cam);let n=0;for(const v of vfx)if(v.k==='spx'&&v.o!=='spriteArt'&&++n<12){const p=Q[(THEME[v.th]||THEME.light).pal][3],c=(p&255)+','+(p>>8&255)+','+(p>>16&255),me1=v.o==='ring'||v.o==='aura';light((me1?P.x+P.w/2:v.x+(v.o==='beam'?v.w/2:0))-cam.x,(me1?P.y:v.y)-20-cam.y,v.o==='beam'?v.w*.7:me1?100:70,'rgba('+c+',A)');}};}
return {THEME,SCENE,AURA,ONE,BUILD,SKIP,themeOf,proj:proj1,DRAW,GEN,err:null,draw:drawAll};
})();
