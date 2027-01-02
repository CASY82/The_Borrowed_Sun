/* ===== 입체 도트 연출 그림판(외전) =====
   본편의 그림판(src3/c4_fxpix.js)과 부르는 법은 같고, 조각 하나하나를 덩어리로 찍는다:
   공·연기·불꽃은 겉면 방향을 재서 빛을 입히고, 얼음·칼날은 면을 나누고, 고리는 대롱으로, 도장 그림은 두께를 준다.
   물감은 다섯 단계 사이에 반 단계를 더해 아홉. 덩어리끼리는 앞뒤(깊이)를 견주어 서로 파고든다.
   blit() 은 c0_pix.js 의 모형으로 구운 그림을 찍는다. */
const PIX=(()=>{
const hex=h=>{const n=parseInt(h.slice(1),16);return (0xff000000|(n&255)<<16|(n&0xff00)|n>>16)>>>0;};
const PAL={},REV=new Map(),EMS=new Set(['fire','hot','sun','shock']),SHN=new Set(['frost','steel','water','bind']);
function reg(p,k){p=p.map((c,i)=>{while(REV.has(c)){c=((c&0xff)?c-1:c-256)>>>0;}REV.set(c,[null,i]);return c;});for(const c of p)REV.get(c)[0]=p;const v=p.map(c=>[c&255,c>>8&255,c>>16&255]);p.q=[];for(let i=0;i<9;i++){const a=v[i>>1],b=v[Math.min(4,(i+1)>>1)];p.q.push(i&1?((255<<24)|((a[2]+b[2])>>1)<<16|((a[1]+b[1])>>1)<<8|((a[0]+b[0])>>1))>>>0:p[i>>1]);}p.em=EMS.has(k);p.sh=SHN.has(k);return p;}
for(const [k,s] of Object.entries({
 fire:'#4a1008 #c8341a #ff7a1e #ffc04a #fff4c0',frost:'#123058 #3a86cc #7ad4f0 #c4f2ff #ffffff',shock:'#4a3c08 #d09a10 #ffe030 #fff9a0 #ffffff',
 ink:'#0c0818 #32225e #6450ac #a090e8 #e6deff',wind:'#0c443c #2a9a80 #5ad8a8 #b4ffe0 #ffffff',bind:'#1c2028 #5a6470 #98a4b0 #d8e0e8 #ffffff',
 sun:'#5e3206 #e08a18 #ffc838 #ffee98 #ffffff',water:'#0a2250 #2058b8 #3a98ec #90d8ff #f0fcff',
 seal:'#300808 #a01c1c #e83c2c #ff9a80 #ffe8e0',hot:'#2a1010 #8a2418 #ff6a1e #ffc860 #fff8d0',smoke:'#1a1622 #3c364a #645c74 #948ca4 #c8c4d4',steam:'#4a4456 #a898a8 #d0c0c8 #f0e4e4 #ffffff',
 ash:'#2a2628 #645e5c #a09890 #cfc8be #f4f0e8',steel:'#1e2430 #66748a #a8b8c8 #dfe8f0 #ffffff',earth:'#2c2018 #6a4c34 #a07850 #cda878 #f0dcb4',
 paper:'#4a3a20 #b89a60 #e8d4a0 #fbf2d8 #ffffff',leaf:'#12340e #3a8a2a #74c83a #c8f080 #ffffff'}))PAL[k]=reg(s.split(' ').map(hex),k);
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],TAU=6.2832;let W=0,H=0,N=0;
let C=null,cx=null,img=null,buf=null,D=16,O=0,camX=0,camY=0,x0,y0,x1,y1;let sol,edge,zb,sq=0,KP=1,clk=0;
const clean=()=>{x0=W;y0=H;x1=-1;y1=-1;};clean();
/* 화면 크기가 바뀌면 칸을 새로 잡는다. (camX, camY) 는 디더 무늬가 땅에 붙어 있게 하는 값 */
function open(w,h,ox,oy){if(W!==w||H!==h){W=w;H=h;N=W*H;C=mkCanvas(W,H);cx=C.getContext('2d');img=cx.createImageData(W,H);buf=new Uint32Array(img.data.buffer);sol=new Uint32Array(N);zb=new Float32Array(N);edge=new Uint32Array(N);clean();}camX=ox;camY=oy;D=16;O=0;KP=1;sq=0;clk=typeof G==='object'&&G?G.t||0:0;}
/* 판을 돌리고 누르기: (tx,ty) 를 가운데로 a 만큼 돌리고 세로를 sy 배로. 인자 없이 부르면 되돌린다(쿼터뷰 외전이 쓴다) */
let tn=false,tx=0,ty=0,tc=1,ts=0,tq=1;function turn(x,y,a,sy){tn=x!=null;if(tn){tx=x;ty=y;tc=Math.cos(a||0);ts=Math.sin(a||0);tq=sy||1;}}
function px(x,y,c){if(tn){const a=x-tx,b=y-ty;dot(tx+a*tc-b*ts,ty+(a*ts+b*tc)*tq,c);if(ts>.2||ts<-.2)dot(tx+a*tc-b*ts+1,ty+(a*ts+b*tc)*tq,c);}else dot(x,y,c);}
function dot(x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H||D<16&&BAYER[(x+camX&3)+(y+camY&3)*4]>=D)return;const i=y*W+x;buf[i]=c;zb[i]=sq;sol[i]=D<16?0:O;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
/* 남길 점의 비율 0~1 */
const keep=v=>{KP=Math.max(0,Math.min(1,v));D=Math.max(0,Math.min(16,Math.round(v*16)));},line1=p=>{O=p?p[0]:0;};
/* ---------- 덩어리 ---------- */
const LX3=-.5,LY3=-.6,LZ3=.62,lv=(p,l)=>p.q[l<0?0:l>4?8:Math.round(l*2)],cof=c=>REV.get(c),TX=(x,y)=>tn?[tx+(x-tx)*tc-(y-ty)*ts,ty+((x-tx)*ts+(y-ty)*tc)*tq]:[x,y],TA=a=>tn?a+Math.atan2(ts,tc):a;
/* 흐려지는 대신 작아지다가, 거의 다 사라질 때만 성기게 */
const solidK=()=>{const k=KP;D=k<.3?Math.round(k*3.3*16):16;return .42+.58*Math.min(1,k*1.15);},unK=()=>{D=Math.round(KP*16);};
function vox(x,y,z,c,o){if(x<0||y<0||x>=W||y>=H||D<16&&BAYER[(x+camX&3)+(y+camY&3)*4]>=D)return;const i=y*W+x;if(buf[i]&&z<zb[i])return;buf[i]=c;zb[i]=z;sol[i]=D<16?0:o;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
const lit=(p,nx,ny,nz)=>{if(p.em)return .9+nz*3.1-ny*.35-nx*.25;let l=.75+Math.max(0,nx*LX3+ny*LY3+nz*LZ3)*3-ny*.35;if(p.sh&&nx*-.32+ny*-.4+nz*.86>.95)l=4;return l;};
/* 공: bi 밝기 더하기, sy 세로 눌림 */
/* soft: 연기처럼 그늘이 옅고 윤곽이 없다 */
function sph(x,y,r,p,bi,sy,rough,soft){if(r<.6||D<1)return;const ry=r*(sy||1),o=p.em||soft?0:p[0],b=bi||0;for(let j=Math.floor(y-ry);j<=y+ry;j++)for(let i=Math.floor(x-r);i<=x+r;i++){const u=(i+.5-x)/r,v=(j+.5-y)/ry,q=u*u+v*v;if(q>1)continue;const n=Math.sqrt(1-q);let l=lit(p,u,v,n);if(soft)l=1.75+(l-1.75)*.62;l+=b;if(rough)l+=Math.sin(i*1.3+x*3)*Math.sin(j*1.1+r*5)*rough;vox(i,j,sq+n*r,lv(p,l),o);}}
function ball(x,y,r,p){[x,y]=TX(x,y);r*=solidK();sq+=.5;if(p.em&&r>7)blaze(x,y,r,p,0);else sph(x,y,r,p,p.em?.3:.1);unK();}
/* 이글거리는 불덩이: 겉에 쌀알 무늬가 흐르고 왼쪽 위가 가장 밝다 */
function blaze(x,y,r,p,b){for(let j=Math.floor(y-r);j<=y+r;j++)for(let i=Math.floor(x-r);i<=x+r;i++){const u=(i+.5-x)/r,v=(j+.5-y)/r,q=u*u+v*v;if(q>1)continue;const n=Math.sqrt(1-q),a=Math.sin(u*3.4*(1.5-n*.5)+clk*2.3+r)+Math.sin(v*4.1+u*2.2-clk*3.1)+Math.sin((u-v)*5.3+clk*1.7+x*.2);vox(i,j,sq+n*r,lv(p,.75+Math.pow(n,1.25)*2.5-u*.45-v*.55+a*.34+b),0);}}
function disc(x,y,r,c){if(r<.5)return;[x,y]=TX(x,y);const e=cof(c);if(r<1.5||!e){const n=Math.ceil(r),R=r*r+r*.4;x=Math.round(x);y=Math.round(y);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++)if(i*i+j*j<=R)dot(x+i,y+j,c);return;}const k=solidK();sq+=.4;if(e[0].em&&r>7)blaze(x,y,r*k,e[0],(e[1]-3)*.7);else sph(x,y,r*k,e[0],e[0].em?e[1]-3.1:e[1]-2.1);unK();}
function puff(x,y,r,p){if(r<.8)return;[x,y]=TX(x,y);r*=solidK();sq+=.3;const h=Math.sin(x*.31+r)*9,b=.55;sph(x,y,r*.84,p,b,.9,0,1);const m=r>2.6?r<5?2:r<8?3:5:0;for(let i=0;i<m;i++){const a=h+i*TAU/m;sph(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.34-r*.1,r*(.52-.04*i),p,b+.1,1,0,1);}unK();}
function rect(x,y,w,h,c){const e=cof(c);if(w<2||h<2||!e||w>40||h>40){for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(x+i,y+j,c);return;}const [p,t]=e;w=Math.round(w);h=Math.round(h);if(tn&&w<9&&h<9){const q=TX(x+w/2,y+h/2);x=q[0]-w/2;y=q[1]-h/2;const s=tn;tn=false;for(let j=0;j<h;j++)for(let i=0;i<w;i++)dot(x+i,y+j,lv(p,t+(j===0?.9:0)+(i===0?.3:0)-(j===h-1?.9:0)-(i===w-1?.8:0)));tn=s;return;}for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(x+i,y+j,lv(p,t+(j===0?.9:0)+(i===0?.3:0)-(j===h-1?.9:0)-(i===w-1?.8:0)));}
/* 납작한 타원은 바닥 얼룩, 둥근 것은 덩어리, w>0 은 대롱 고리 */
function tube(x,y,rx,ry,w,c,on){const e=cof(c),W0=Math.max(1,w*.5+.5),n=Math.ceil((rx+ry)*4);for(let i=0;i<n;i++){const t=i/n;if(on&&!on(t))continue;const a=t*TAU,cs=Math.cos(a),sn=Math.sin(a);for(let d=-W0;d<=W0;d+=.7){const q=d/(W0+.2);px(x+cs*(rx-W0+d),y+sn*(ry-W0*.8+d*.8),e?lv(e[0],e[1]+(cs*q*LX3+sn*q*LY3)*2.4+(e[0].em?.3:0)-.2+(1-q*q)*.5):c);}}}
function ell(x,y,rx,ry,c,w){if(rx<.6||ry<.4)return;if(w>0&&rx>3){tube(x,y,rx,Math.max(1,ry),Math.max(1.4,w),c);return;}const e=cof(c);if(e&&e[1]>0&&rx<ry*1.75&&ry<rx*1.75&&rx>2){[x,y]=TX(x,y);const k=solidK();sq+=.4;sph(x,y,rx*k,e[0],e[0].em?e[1]-3.1:e[1]-2.1,ry/rx);unK();return;}x=Math.round(x);y=Math.round(y);const a=Math.ceil(rx),b=Math.ceil(ry);for(let j=-b;j<=b;j++)for(let i=-a;i<=a;i++){const o=(i*i)/(rx*rx)+(j*j)/(ry*ry);if(o>1.06)continue;px(x+i,y+j,e&&e[1]>0?lv(e[0],e[1]+(o>.72?(j<0?-.7:.6):0)-(j/ry)*.25):c);}}
function ring(x,y,r,w,c,on){if(r<1)return;if(w>1){tube(x,y,r,r,w,c,on);return;}const n=Math.ceil(r*TAU*1.15);for(let i=0;i<n;i++){if(on&&!on(i/n))continue;const a=i/n*TAU;px(x+Math.cos(a)*r,y+Math.sin(a)*r,c);}}
/* 막대: 굵기 2부터 둥근 기둥 */
function line(ax,ay,bx,by,w,c){const n=Math.max(1,Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay)))),h=(w-1)/2,steep=Math.abs(by-ay)>Math.abs(bx-ax),e=w>1&&cof(c);for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;for(let k=0;k<w;k++){const q=h?(k-h)/h:0,C2=e?lv(e[0],e[1]-q*.95+(e[0].em?(1-q*q)*.5:0)):c;steep?px(x-h+k,y,C2):px(x,y-h+k,C2);}}}
/* 끝이 뾰족한 송곳 */
function ray(x,y,an,r0,r1,w,c){const cs=Math.cos(an),sn=Math.sin(an),e=w>1.9&&cof(c),sg=(-sn*LX3+cs*LY3)>0?1:-1;for(let d=r0;d<=r1;d++){const s=Math.max(1,Math.round(w*(1-(d-r0)/(r1-r0+.01))));for(let k=0;k<s;k++){const o=k-(s-1)/2;px(x+cs*d-sn*o,y+sn*d+cs*o,e?lv(e[0],e[1]+(s>1?o/((s-1)/2)*sg*(e[0].em?.5:1.1):.3)):c);}}}
/* 도장 그림: 아래·오른쪽으로 두께를 주고 모서리에 빛 */
function sprite(rows,x,y,p,o){o=o||{};const h=rows.length,w=rows[0].length,s=o.s||1;[x,y]=TX(x,y);x=Math.round(x-w*s/2);y=Math.round(y-h*s/2);const at=(i,j)=>{if(i<0||j<0||i>=w||j>=h)return '.';return rows[o.fy?h-1-j:j][o.fx?w-1-i:i];},th=w*h<20?0:Math.min(5,s+1),T=tn;tn=false;
 if(th)for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(at(i,j)==='.')continue;if(at(i+1,j)!=='.'&&at(i,j+1)!=='.'&&at(i+1,j+1)!=='.')continue;const e=cof(p[+at(i,j)]);for(let k=th;k>0;k--)for(let a=0;a<s;a++)for(let b=0;b<s;b++)dot(x+i*s+a+k*.6,y+j*s+b+k,e?lv(e[0],Math.max(.3,e[1]-2)):p[1]);}
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ch=at(i,j);if(ch==='.')continue;const c=p[+ch],e=cof(c),up=at(i,j-1)==='.'||at(i-1,j)==='.',dn=at(i,j+1)==='.'||at(i+1,j)==='.',C2=e&&th?lv(e[0],e[1]+(up?.6:0)-(dn?.6:0)):c;for(let a=0;a<s;a++)for(let b=0;b<s;b++)dot(x+i*s+a,y+j*s+b,C2);}tn=T;}
/* 모형으로 구운 그림 찍기. o.fx 좌우 뒤집기 */
const B32=new WeakMap();
function blit(c,x,y,o){let q=B32.get(c);if(!q){const g=c.getContext('2d');if(!g.getImageData)return;q=new Uint32Array(g.getImageData(0,0,c.width,c.height).data.buffer.slice(0));B32.set(c,q);}[x,y]=TX(x,y);sq+=1;const w=c.width,h=c.height,fx=o&&o.fx,X=Math.round(x)-(fx?w-1-c.ax:c.ax),Y=Math.round(y)-c.ay,cut=o&&o.cut!=null?o.cut:1e9,T=tn;tn=false;for(let j=0;j<h;j++){if(Y+j>cut)break;for(let i=0;i<w;i++){const v=q[j*w+(fx?w-1-i:i)];if(v>>>24>127)dot(X+i,Y+j,v);}}tn=T;}
/* 구르는 공: 금이 간 겉면이 함께 돈다. hot(a,b) 가 참인 자리는 속 불빛 */
function globe(x,y,r,p,ang,dx,dy,q,cr){[x,y]=TX(x,y);r*=solidK();sq+=.5;const l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,ca=Math.cos(ang),sa=Math.sin(ang);for(let j=Math.floor(y-r);j<=y+r;j++)for(let i=Math.floor(x-r);i<=x+r;i++){const u=(i+.5-x)/r,v=(j+.5-y)/r,k=u*u+v*v;if(k>1)continue;const n=Math.sqrt(1-k),f=u*ux+v*uy,g=-u*uy+v*ux,A=f*ca-n*sa,B=f*sa+n*ca;
  const m1=Math.abs(Math.sin(A*4.1+Math.sin(g*5.3+1)*1.1)+Math.sin(B*3.7+g*2.9)*.8+Math.sin(g*6.1-A*3)*.5),h=m1<(cr||.2);vox(i,j,sq+n*r,h?lv(q,(m1<(cr||.2)*.5?3.6:2.4)*(.55+.45*n)):lv(p,lit(p,u,v,n)+Math.sin(A*9)*Math.sin(B*8+g*7)*.35),p[0]);}unK();}
/* ---------- 그림 조각 ---------- */
const SP={
 flake:['.....4.....','...4.4.4...','.4..343..4.','..4.232.4..','...32223...','44432223444','...32223...','..4.232.4..','.4..343..4.','...4.4.4...','.....4.....'],
 flakeS:['..4..','.3.3.','4.2.4','.3.3.','..4..'],
 spark:['...4...','...4...','..343..','4443444','..343..','...4...','...4...'],sparkS:['.4.','444','.4.'],
 drop:['..3..','..3..','.232.','.243.','22432','22232','.222.'],dropS:['.3.','.2.','242','.2.'],
 link:['.33333.','3344433','33...22','33...22','2222222','.11111.'],
 anchor:['......333......','.....3...2.....','.....3...2.....','......332......','.......3.......','...33333332....','...22222221....','......432......','......432......','......432......','3.....432.....3','33....432....22','332...432...221','.332..432..221.','..33324322221..','...332222211...','.....22111.....'],
 seal:['.222222222.','23333333332','23222222232','23233333232','23222223232','23233323232','23232223232','23233333232','23222222232','23333333332','.222222222.'],
 feather:['......33.','....3443.','...34432.','..34432..','.234322..','.23322...','.2322....','12.......','1........'],
 petal:['.33.','3442','2322','.21.'],paper:['3333333','3444443','3433343','3444443','3433443','3444443','3433343','3444443','2222222'],
 knot:['..333...333..','.34443.34443.','344.4434.4432','344..443.4432','344.2443.4432','.344443444322','..2344444322.','.334443443322','344.3443.4432','344.443..4432','344.443.44432','.34443.34432.','..222...222..'],
 eye:['..33333..','.3444443.','344000443','344040443','344000443','.3444443.','..33333..'],
 lantern:['...333...','..3...3..','.2222222.','.3444443.','344444443','344444443','344444443','.3444443.','.2222222.','...222...']};
/* 글씨: 먹으로 쓴 낱자 */
const GLYPH=['3333333/......3/......3/.....33/....33./...33../.......','3....../3....../3....../3....../3333333/......./.......','3333333/3.....3/3.....3/3.....3/3.....3/3333333/.......','...3.../...3.../..3.3../.33.33./33...33/......./.......','..333../.3...3./3.....3/3.....3/.3...3./..333../.......','3333333/...3.../..333../.33.33./33...33/......./.......','...3.../3333333/..333../.3...3./.3...3./..333../.......','3333333/......3/3333333/3....../3333333/......./.......'].map(s=>s.split('/'));
const glyph=(i,x,y,c,s)=>{sprite(GLYPH[i%GLYPH.length],x,y,[c,c,c,c,c],{s:s||1});};
/* 불꽃 한 송이: 가운데는 뜨겁고 둘레로 갈수록 식는 속이 찬 혀. 아래 가운데가 (x,yb) */
function lick(x,yb,h,w0,ph,p){const H0=Math.ceil(h);for(let j=0;j<H0;j++){const z=j/h,w=w0*(z<.24?.62+z*1.58:Math.pow(1-(z-.24)/.76,.8)),o=Math.sin(ph+z*3.6)*h*.16*z,X=x+o,a=Math.ceil(w);for(let i=-a;i<=a;i++){const q=i/(w+.3);if(q*q>1)continue;const n=Math.sqrt(1-q*q),l=.7+n*3.6-z*2.9+Math.sin(i*.8+ph*1.9)*Math.sin(j*.42-ph*2.3)*.75-q*.35;if(l<.55&&z>.3)continue;vox(Math.round(X+i),Math.round(yb-j),sq+n*w,lv(p,l),p.em?0:p[0]);}}}
function flame(x,yb,h,ph,p){if(h<2)return;[x,yb]=TX(x,yb);h*=solidK();sq+=.6;if(h>9){lick(x-h*.19,yb,h*.58,h*.17,ph+2,p);lick(x+h*.2,yb+1,h*.66,h*.17,-ph*.8,p);}lick(x,yb,h,h*.27,ph,p);if(h>13){const q=((ph*.13+x*.07)%1+1)%1,a=Math.round(x+Math.sin(ph+3)*h*.3),b=Math.round(yb-h*(.8+q*.6));vox(a,b,1e6,p[4],0);vox(a+1,b,1e6,p[3],0);vox(a,b+1,1e6,p[2],0);vox(a+1,b+1,1e6,p[1],0);}unK();}
/* 모난 기둥(얼음·바위·쇠 송곳): 세 면과 잘린 머리 */
function spike(x,yb,h,w,an,p,dn){[x,yb]=TX(x,yb);const k0=solidK();h*=k0;if(h<1)return unK();sq+=1;const cutz=w<2?0:.52,n=Math.ceil(h),o=p[0];for(let j=0;j<n;j++){const z=j/h,k=Math.max(.5,w*(z<cutz?.86+z*.27:Math.pow((1-z)/(1-cutz),.9))),X=x+j*an,tp=z>=cutz,r1=-.38+(tp?(z-cutz)*.5:0),r2=.42-(tp?(z-cutz)*.7:0);for(let i=-Math.round(k);i<=Math.round(k);i++){const q=i/(k+.4);let l=q<r1?3.1:q<r2?2.35:1.15;if(tp)l+=.75;if(k>1.6&&Math.abs(q-r1)<.5/k+.06)l=4;else if(p.sh&&((i*3+j)%13===0))l+=.6;l-=(1-z)*.45;vox(Math.round(X+i),Math.round(yb+(dn?j:-j)),sq+k*(1-Math.abs(q)),lv(p,l),o);}}unK();}
/* 제 축으로 도는 여덟 면 조각 */
function shard(x,y,an,l,w,p){[x,y]=TX(x,y);an=TA(an);const k0=solidK();l*=k0;w=Math.max(1.2,w*1.15*k0);sq+=1;const cs=Math.cos(an),sn=Math.sin(an),t=((clk*1.1+an*1.3+l*.17)%1+1)%1,rd=-.75+1.5*t,LD=cs*LX3+sn*LY3,sg=(-sn*LX3+cs*LY3)>0?1:-1;for(let d=-l;d<=l;d+=.6){const k=w*(d>-l*.2?(l-d)/(l*1.2):(l+d)/(l*.8));for(let o=-k;o<=k;o+=.6){const s=o*sg/(k+.01),a=s>rd;let v=a?3.1-.7*t*0+.5*(1-t):1.5+.9*(1-t);if(!a)v=1.2+1.3*t;v+=(d>-l*.2?1:-1)*LD*.9;if(Math.abs(s-rd)<.6/(k+.3))v+=1.1;vox(Math.round(x+cs*d-sn*o),Math.round(y+sn*d+cs*o),sq+k*(1-Math.abs(s)),lv(p,v),p.em?0:p[0]);}}unK();}
/* 해: 공 둘레에 뿔이 입체로 돌아간다 */
function sun(x,y,r,f,p,n){[x,y]=TX(x,y);n=n||8;const k0=solidK();r*=k0;const L=[];for(let i=0;i<n*1.6;i++){const a=i*2.4+f*.05,z=1-2*(i+.5)/(n*1.6),q=Math.sqrt(1-z*z),X=Math.cos(a)*q,Y=z*.9+Math.sin(a)*q*.3,Z=Math.sin(a)*q;L.push([X,Y,Z,(i%2?.55:.95)*(1+.12*Math.sin(f+i*2))]);}L.sort((a,b)=>a[2]-b[2]);const T=tn;tn=false;let done=false;const core=()=>{sq+=1;sph(x,y,r,p,.35);done=true;};for(const [X,Y,Z,l] of L){if(!done&&Z>0)core();const q=Math.hypot(X,Y);if(q<.15)continue;sq+=.01;ray(x+X*r*.8,y+Y*r*.8,Math.atan2(Y,X),0,r*(.25+l)*q,Math.max(2,r*.42),p[Z>0?3:2]);}if(!done)core();else if(r>4){sq+=r;sph(x,y,r*.86,p,.5);}tn=T;unK();}
/* 꺾인 번개 */
function bolt(ax,ay,bx,by,r,p,w,fork){const n=Math.max(2,Math.round(Math.hypot(bx-ax,by-ay)/11)),L=Math.hypot(bx-ax,by-ay)||1,nx=-(by-ay)/L,ny=(bx-ax)/L,pt=[[ax,ay]];for(let i=1;i<n;i++){const t=i/n,j=(r()-.5)*13;pt.push([ax+(bx-ax)*t+nx*j,ay+(by-ay)*t+ny*j]);}pt.push([bx,by]);
 for(const [k,c] of [[w+2,p[2]],[w,p[4]]])for(let i=1;i<pt.length;i++)line(pt[i-1][0],pt[i-1][1],pt[i][0],pt[i][1],k,c);
 if(fork)for(let i=1;i<pt.length-1;i+=2){const s=r()<.5?-1:1,l=8+r()*10;line(pt[i][0],pt[i][1],pt[i][0]+nx*s*l*.6+(bx-ax)/L*l*.6,pt[i][1]+ny*s*l*.6+(by-ay)/L*l*.6,1,p[3]);}return pt;}
function oval(x,y,a,b,an,c1,c2){const cs=Math.cos(an),sn=Math.sin(an),n=Math.ceil((a+b)*5);for(let i=0;i<n;i++){const t=i/n*TAU,u=Math.cos(t)*a,v=Math.sin(t)*b,X=x+cs*u-sn*v,Y=y+sn*u+cs*v,bk=Math.cos(t)<0&&a<b;px(X+1,Y+1,c2);px(X,Y,bk?c2:c1);px(X+1,Y,c2);}}
/* 사슬: 누운 고리와 선 고리가 번갈아 이어진다. p2 = 달군 고리 색, hot(i) 가 참인 고리에 쓴다 */
function chain(ax,ay,bx,by,p,sag,hot,p2){const L=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.round(L/6));for(let i=0;i<n;i++){const t=(i+.5)/n,s=(sag||0)*Math.sin(t*Math.PI),an=Math.atan2(by-ay+(sag||0)*Math.cos(t*Math.PI)*Math.PI,bx-ax),x=ax+(bx-ax)*t,y=ay+(by-ay)*t+s,q=hot&&hot(i)?p2:p;if(i%2)line(x-Math.cos(an)*4,y-Math.sin(an)*4,x+Math.cos(an)*4,y+Math.sin(an)*4,2,q[2]);else oval(x,y,4.4,2.4,an,q[3],q[1]);}}
/* 물결 한 줄: h = 높이, top 은 거품 */
function wave(xa,xb,yb,h,ph,p,len,cut){len=len||34;for(let x=Math.round(xa);x<=xb;x++){const z=((x+ph)/len%1+1)%1,c=z<.62?Math.pow(z/.62,1.7):Math.pow(1-(z-.62)/.38,.7),k=Math.round(h*(.42+.58*c)*(cut?cut(x):1));for(let j=0;j<k;j++)px(x,yb-j,p[j>=k-2?4:j>=k-5?3:j>k*.35?2:1]);}}
/* 회오리: 안이 들여다보이는 깔때기. 뒤쪽 띠를 먼저 어둡게, 앞쪽 띠는 둥글게 빛을 입힌다 */
function twister(x,yb,h,w,f,p,p2){[x,yb]=TX(x,yb);const T=tn;tn=false;h=Math.ceil(h);for(const bk of [1,0])for(let j=0;j<h;j++){const z=j/h,r=w*(.16+.84*Math.pow(z,1.3)),o=Math.sin(f*.25+z*5)*w*.14*(z+.2),n=Math.floor(r);for(let i=-n;i<=n;i++){const q=i/(r+.01),s=Math.sqrt(1-q*q),t=(bk?Math.PI-Math.asin(q):Math.asin(q))/TAU,u=j*.085+t*2-f*.16,k=u-Math.floor(u);if(k>.56)continue;const c=(Math.floor(u)&1&&p2)||p,e=k<.1?1.1:k>.44?-.9:0;dot(x+o+i,yb-j+(bk?-1:1)*s*r*.3,lv(c,bk?.9+e*.4:lit(c,q,0,s)+.1+e));}}tn=T;}
/* 초승달 칼바람 */
function crescent(x,y,r,an,th,p){[x,y]=TX(x,y);an=TA(an);r*=.6+.4*KP;const n=Math.ceil(r),ox=Math.cos(an)*r*th,oy=Math.sin(an)*r*th,T=tn;tn=false;for(const e of [3,0])for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d=Math.hypot(i,j);if(d>r)continue;const q=Math.hypot(i+ox,j+oy);if(q<r)continue;if(e){dot(x+i+1,y+j+e,p[1]);dot(x+i,y+j+e-1,p[1]);continue;}const w=Math.max(1,(q-r)+(r-d)),s=(r-d)/w;dot(x+i,y+j,lv(p,s<.16?4:s<.42?3.5-(j/r)*.5:s<.5?4:2.2-(j/r)*.6-s*.6));}tn=T;}
function splat(x,y,r,rd,p,n){n=n||9;for(let i=0;i<n;i++){const an=i/n*TAU+rd()*.5,l=r*(1.15+rd()*.9);ray(x,y,an,r*.5,l,Math.max(2,r*.4),p[1]);disc(x+Math.cos(an)*l,y+Math.sin(an)*l,Math.max(1,r*.2*(rd()+.5)),p[1]);}disc(x,y,r,p[1]);disc(x-r*.12,y-r*.16,r*.72,p[2]);ell(x-r*.3,y-r*.42,r*.26,r*.16,p[4],0);}
/* 색 하나로 다섯 단계 물감 만들기: 0 테두리 · 1 그늘 · 2 바탕 · 3 밝은 곳 · 4 가장 밝은 곳 */
const RP=new Map(),pk=c=>((255<<24)|(c[2]&255)<<16|(c[1]&255)<<8|(c[0]&255))>>>0;
function ramp(c){let p=RP.get(c);if(p)return p;if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));p=[mix(v,[18,12,24],.78),mix(v,[34,22,44],.45),v,mix(v,[255,255,255],.42),mix(v,[255,255,255],.86)].map(pk);p=reg(p);p.em=v[0]>225&&v[1]>90&&v[2]<120;RP.set(c,p);return p;}
function flush(g){if(x1<0||!buf){clean();return;}const a=Math.max(0,x0-1),b=Math.min(W-1,x1+1),c=Math.max(0,y0-1),d=Math.min(H-1,y1+1);let n=0;
 for(let y=c;y<=d;y++)for(let x=a,i=y*W+a;x<=b;x++,i++)if(!buf[i]){const o=x>0&&sol[i-1]||x<W-1&&sol[i+1]||y>0&&sol[i-W]||y<H-1&&sol[i+W];if(o){edge[n++]=i;edge[n++]=o;}if(n>=N-2)break;}
 for(let k=0;k<n;k+=2)buf[edge[k]]=edge[k+1];
 const w=b-a+1,h=d-c+1;if(cx.putImageData){cx.putImageData(img,0,0,a,c,w,h);g.globalAlpha=1;g.drawImage(C,a,c,w,h,a,c,w,h);}
 for(let y=c;y<=d;y++){buf.fill(0,y*W+a,y*W+b+1);sol.fill(0,y*W+a,y*W+b+1);}clean();}
return {PAL,SP,TAU,open,flush,px,turn,keep,line1,rect,disc,ell,ring,line,ray,sprite,glyph,blit,globe,tube,blaze(x,y,r,p,b){[x,y]=TX(x,y);r*=solidK();sq+=.5;if(r>.8)blaze(x,y,r,p,b||0);unK();},lv,of:cof,turnA:()=>tn?Math.atan2(ts,tc):0,keepV:()=>KP,flame,spike,shard,ball,puff,sun,bolt,oval,chain,wave,twister,crescent,splat,ramp};
})();
