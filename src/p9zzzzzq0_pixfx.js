/* ===== 도트 연출 그림판 (4차 · 5차 각성 연출용) =====
   게임 화면과 같은 480×270 칸에 한 칸씩 직접 찍는다: 반투명 번짐·매끈한 원이 없고, 색은 원소마다 다섯 단계뿐이며,
   사라질 때는 흐려지지 않고 점이 성기게 빠진다(디더). 한 프레임에 찍은 것 전체에 어두운 테두리를 한 번 두른다. */
const PIX=(()=>{
const hex=h=>{const n=parseInt(h.slice(1),16);return (0xff000000|(n&255)<<16|(n&0xff00)|n>>16)>>>0;};
const PAL={};for(const [k,s] of Object.entries({
 fire:'#4a1008 #c8341a #ff7a1e #ffc04a #fff4c0',frost:'#123058 #3a86cc #7ad4f0 #c4f2ff #ffffff',shock:'#4a3c08 #d09a10 #ffe030 #fff9a0 #ffffff',
 ink:'#0c0818 #32225e #6450ac #a090e8 #e6deff',wind:'#0c443c #2a9a80 #5ad8a8 #b4ffe0 #ffffff',bind:'#1c2028 #5a6470 #98a4b0 #d8e0e8 #ffffff',
 sun:'#5e3206 #e08a18 #ffc838 #ffee98 #ffffff',water:'#0a2250 #2058b8 #3a98ec #90d8ff #f0fcff',
 seal:'#300808 #a01c1c #e83c2c #ff9a80 #ffe8e0',hot:'#2a1010 #8a2418 #ff6a1e #ffc860 #fff8d0',foam:'#0a2250 #90d8ff #c8ecff #f0fcff #ffffff',smoke:'#1a1622 #3c364a #645c74 #948ca4 #c8c4d4',steam:'#4a4456 #a898a8 #d0c0c8 #f0e4e4 #ffffff',
 shadow:'#14061e #4a1c78 #8a44d0 #c890ff #f6e6ff',guard:'#1c2c50 #5878b8 #98b8f0 #d0e0ff #ffffff',crush:'#2c1c10 #7a5630 #b88c50 #e4c890 #fff4dc',
 firefly:'#14300c #3c8a20 #86d83c #d0ff80 #faffe0',night:'#080820 #20245c #4c54b0 #98a0f0 #e8ecff',gold:'#4a2c08 #a86c1c #e8b440 #ffe490 #fffbe0',
 paper:'#4a3a20 #b89a60 #e8d4a0 #fbf2d8 #ffffff',leaf:'#12340e #3a8a2a #74c83a #c8f080 #ffffff'}))PAL[k]=s.split(' ').map(hex);
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],N=W*H,TAU=6.2832;
let C=null,cx=null,img=null,buf=null,D=16,O=0,camX=0,camY=0,x0,y0,x1,y1;const sol=new Uint32Array(N),edge=new Uint32Array(N);
const clean=()=>{x0=W;y0=H;x1=-1;y1=-1;};clean();
function open(cam){if(!buf){C=mkC(W,H);cx=C.getContext('2d');img=cx.createImageData(W,H);if(!img||!img.data)img={data:new Uint8ClampedArray(N*4)};buf=new Uint32Array(img.data.buffer);}camX=Math.round(cam.x);camY=Math.round(cam.y);D=16;O=0;}
function px(x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H||D<16&&BAYER[(x+camX&3)+(y+camY&3)*4]>=D)return;const i=y*W+x;buf[i]=c;sol[i]=D<16?0:O;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
/* 남길 점의 비율 0~1 */
const keep=v=>{D=Math.max(0,Math.min(16,Math.round(v*16)));},line1=p=>{O=p?p[0]:0;};
function rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(x+i,y+j,c);}
function disc(x,y,r,c){if(r<.5)return;x=Math.round(x);y=Math.round(y);const n=Math.ceil(r),R=r*r+r*.4;for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++)if(i*i+j*j<=R)px(x+i,y+j,c);}
/* 납작한 타원. w>0 이면 속이 빈 고리 */
function ell(x,y,rx,ry,c,w){if(rx<.6||ry<.4)return;x=Math.round(x);y=Math.round(y);const a=Math.ceil(rx),b=Math.ceil(ry),ix=rx-w,iy=ry-w;for(let j=-b;j<=b;j++)for(let i=-a;i<=a;i++){const o=(i*i)/(rx*rx)+(j*j)/(ry*ry);if(o>1.06)continue;if(w&&ix>0&&iy>0&&(i*i)/(ix*ix)+(j*j)/(iy*iy)<1)continue;px(x+i,y+j,c);}}
/* 점선 고리: gap(각도 0~1) 이 참인 자리만 */
function ring(x,y,r,w,c,on){if(r<1)return;const n=Math.ceil(r*TAU*1.15);for(let i=0;i<n;i++){if(on&&!on(i/n))continue;const a=i/n*TAU;for(let k=0;k<w;k++)px(x+Math.cos(a)*(r-k),y+Math.sin(a)*(r-k),c);}}
function line(ax,ay,bx,by,w,c){const n=Math.max(1,Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay)))),h=(w-1)/2,steep=Math.abs(by-ay)>Math.abs(bx-ax);for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;for(let k=0;k<w;k++)steep?px(x-h+k,y,c):px(x,y-h+k,c);}}
/* 끝이 뾰족한 살 */
function ray(x,y,an,r0,r1,w,c){const cs=Math.cos(an),sn=Math.sin(an);for(let d=r0;d<=r1;d++){const s=Math.max(1,Math.round(w*(1-(d-r0)/(r1-r0+.01))));for(let k=0;k<s;k++){const o=k-(s-1)/2;px(x+cs*d-sn*o,y+sn*d+cs*o,c);}}}
function sprite(rows,x,y,p,o){o=o||{};const h=rows.length,w=rows[0].length,s=o.s||1;x=Math.round(x-w*s/2);y=Math.round(y-h*s/2);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ch=rows[j][o.fx?w-1-i:i];if(ch==='.')continue;for(let a=0;a<s;a++)for(let b=0;b<s;b++)px(x+i*s+a,y+(o.fy?h-1-j:j)*s+b,p[+ch]);}}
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
/* 불꽃 한 송이: 아래 가운데가 (x,yb). 큰 불꽃은 곁가지 둘이 따로 흔들린다 */
function lick(x,yb,h,w0,ph,p){for(let j=0;j<h;j++){const z=j/h,w=w0*(z<.22?.72+z*1.27:Math.pow(1-(z-.22)/.78,.85)),o=Math.sin(ph+z*3.6)*h*.15*z;for(let i=-Math.ceil(w);i<=w;i++){const d=Math.abs(i)/(w+.01)+z*.75;px(x+i+o,yb-j,p[d<.4?4:d<.78?3:d<1.2?2:1]);}}}
function flame(x,yb,h,ph,p){if(h<2)return;if(h>11){lick(x-h*.2,yb,h*.55,h*.15,ph+2,p);lick(x+h*.2,yb,h*.62,h*.15,-ph*.8,p);}lick(x,yb,h,h*.25,ph,p);if(h>18&&Math.sin(ph*1.7)>.2)rect(x+Math.sin(ph+3)*h*.22,yb-h*1.12,2,2,p[3]);}
/* 얼음 기둥: 왼쪽은 밝고 오른쪽은 어둡다. an = 기울기 */
function spike(x,yb,h,w,an,p,dn){for(let j=0;j<h;j++){const k=Math.max(.5,w*(j<h*.18&&!dn?.75+j/h:1-j/h)),o=j*an;for(let i=-Math.floor(k);i<=k;i++)px(x+i+o,yb+(dn?j:-j),p[i<=-k+1?4:i<0?3:i<k-1?2:1]);}}
function shard(x,y,an,l,w,p){const cs=Math.cos(an),sn=Math.sin(an);for(let d=-l;d<=l;d+=.7){const k=w*(1-Math.abs(d)/l);for(let o=-k;o<=k;o+=.7)px(x+cs*d-sn*o,y+sn*d+cs*o,p[o<-k*.3?4:o<k*.4?3:1]);}}
function ball(x,y,r,p){disc(x,y,r,p[1]);disc(x-r*.12,y-r*.14,r*.84,p[2]);disc(x-r*.24,y-r*.28,r*.55,p[3]);if(r>3)disc(x-r*.32,y-r*.38,r*.25,p[4]);}
function puff(x,y,r,p){disc(x,y,r,p[1]);disc(x-r*.1,y-r*.2,r*.82,p[2]);disc(x-r*.25,y-r*.4,r*.5,p[3]);}
function sun(x,y,r,f,p,n){n=n||8;for(let i=0;i<n;i++){const an=i*TAU/n+f*.09,l=i%2?r*.45:r*.85;ray(x,y,an,r+2,r+2+l,Math.max(2,r*.3),p[i%2?2:3]);}disc(x,y,r,p[2]);disc(x,y,r*.8,p[3]);disc(x-r*.15,y-r*.15,r*.55,p[4]);}
/* 꺾인 번개 */
function bolt(ax,ay,bx,by,r,p,w,fork){const n=Math.max(2,Math.round(Math.hypot(bx-ax,by-ay)/11)),L=Math.hypot(bx-ax,by-ay)||1,nx=-(by-ay)/L,ny=(bx-ax)/L,pt=[[ax,ay]];for(let i=1;i<n;i++){const t=i/n,j=(r()-.5)*13;pt.push([ax+(bx-ax)*t+nx*j,ay+(by-ay)*t+ny*j]);}pt.push([bx,by]);
 for(const [k,c] of [[w+2,p[2]],[w,p[4]]])for(let i=1;i<pt.length;i++)line(pt[i-1][0],pt[i-1][1],pt[i][0],pt[i][1],k,c);
 if(fork)for(let i=1;i<pt.length-1;i+=2){const s=r()<.5?-1:1,l=8+r()*10;line(pt[i][0],pt[i][1],pt[i][0]+nx*s*l*.6+(bx-ax)/L*l*.6,pt[i][1]+ny*s*l*.6+(by-ay)/L*l*.6,1,p[3]);}return pt;}
function oval(x,y,a,b,an,c1,c2){const cs=Math.cos(an),sn=Math.sin(an),n=Math.ceil((a+b)*5);for(let i=0;i<n;i++){const t=i/n*TAU,u=Math.cos(t)*a,v=Math.sin(t)*b,X=x+cs*u-sn*v,Y=y+sn*u+cs*v;px(X,Y+1,c2);px(X,Y,c1);}}
/* 사슬: 누운 고리와 선 고리가 번갈아 이어진다. p2 = 달군 고리 색, hot(i) 가 참인 고리에 쓴다 */
function chain(ax,ay,bx,by,p,sag,hot,p2){const L=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.round(L/6));for(let i=0;i<n;i++){const t=(i+.5)/n,s=(sag||0)*Math.sin(t*Math.PI),an=Math.atan2(by-ay+(sag||0)*Math.cos(t*Math.PI)*Math.PI,bx-ax),x=ax+(bx-ax)*t,y=ay+(by-ay)*t+s,q=hot&&hot(i)?p2:p;if(i%2)line(x-Math.cos(an)*4,y-Math.sin(an)*4,x+Math.cos(an)*4,y+Math.sin(an)*4,2,q[2]);else oval(x,y,4.4,2.4,an,q[3],q[1]);}}
/* 물결 한 줄: h = 높이, top 은 거품 */
function wave(xa,xb,yb,h,ph,p,len,cut){len=len||34;for(let x=Math.round(xa);x<=xb;x++){const z=((x+ph)/len%1+1)%1,c=z<.62?Math.pow(z/.62,1.7):Math.pow(1-(z-.62)/.38,.7),k=Math.round(h*(.42+.58*c)*(cut?cut(x):1));for(let j=0;j<k;j++)px(x,yb-j,p[j>=k-2?4:j>=k-5?3:j>k*.35?2:1]);}}
/* 회오리: 띠마다 앞쪽 반만 밝다 */
function twister(x,yb,h,w,f,p,p2){for(let j=0;j<h;j++){const z=j/h,r=w*(.16+.84*Math.pow(z,1.3)),o=Math.sin(f*.5+z*5)*w*.14*(z+.2),n=Math.floor(r);for(let i=-n;i<=n;i++){const t=Math.asin(i/(r+.01))/Math.PI,u=j*.085+t*.7-f*.16,k=u-Math.floor(u);if(k>.62)continue;const c=(Math.floor(u)&1&&p2)||p;px(x+o+i,yb-j+Math.sqrt(1-i*i/(r*r+.1))*r*.16,c[k>.5?1:k>.34?2:Math.abs(t+.18)<.12?4:3]);}}
 const o=Math.sin(f*.5+5)*w*.168;ell(x+o,yb-h,w,Math.max(1.5,w*.17),p[2],1.3);}
/* 초승달 칼바람 */
function crescent(x,y,r,an,th,p){const n=Math.ceil(r),ox=Math.cos(an)*r*th,oy=Math.sin(an)*r*th;for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d=Math.hypot(i,j);if(d>r)continue;const e=Math.hypot(i+ox,j+oy);if(e<r)continue;px(x+i,y+j,p[d>r-1.6?4:d>r-3.4?3:2]);}}
function splat(x,y,r,rd,p,n){n=n||9;for(let i=0;i<n;i++){const an=i/n*TAU+rd()*.5,l=r*(1.15+rd()*.9);ray(x,y,an,r*.5,l,Math.max(2,r*.4),p[1]);disc(x+Math.cos(an)*l,y+Math.sin(an)*l,Math.max(1,r*.2*(rd()+.5)),p[1]);}disc(x,y,r,p[1]);disc(x-r*.12,y-r*.16,r*.72,p[2]);ell(x-r*.3,y-r*.42,r*.26,r*.16,p[4],0);}
function flush(){if(x1<0||!buf){clean();return;}const a=Math.max(0,x0-1),b=Math.min(W-1,x1+1),c=Math.max(0,y0-1),d=Math.min(H-1,y1+1);let n=0;
 for(let y=c;y<=d;y++)for(let x=a,i=y*W+a;x<=b;x++,i++)if(!buf[i]){const o=x>0&&sol[i-1]||x<W-1&&sol[i+1]||y>0&&sol[i-W]||y<H-1&&sol[i+W];if(o){edge[n++]=i;edge[n++]=o;}if(n>=N-2)break;}
 for(let k=0;k<n;k+=2)buf[edge[k]]=edge[k+1];
 const w=b-a+1,h=d-c+1;if(cx.putImageData){cx.putImageData(img,0,0,a,c,w,h);const s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;g.globalAlpha=1;g.drawImage(C,a,c,w,h,a,c,w,h);g.imageSmoothingEnabled=s;}
 if(PIX.tap)PIX.tap(buf);for(let y=c;y<=d;y++){buf.fill(0,y*W+a,y*W+b+1);sol.fill(0,y*W+a,y*W+b+1);}clean();}
/* 붓으로 그린 그림(반투명 번짐·매끈한 원)을 도트로 옮긴다: fn 이 작은 그림판에 그린 것을 읽어, 색은 names 팔레트에서 가장 가까운 것으로,
   아주 옅은 번짐은 버리고 중간은 성긴 점으로 찍는다. 시간을 15장으로 끊는 일은 부르는 쪽이 맡는다. 그림판을 읽을 수 없으면(시험용 가짜 화면) 그대로 그린다. */
let SC=null,G0=null,sx=null,softBad=false;const LUT={};
function lut(names){const key=names.join();if(LUT[key])return LUT[key];const cs=[];for(const n of names)for(const c of PAL[n])if(!cs.includes(c))cs.push(c);const t=new Uint32Array(32768);
 for(let i=0;i<32768;i++){const r=(i>>10)*8.23,g1=(i>>5&31)*8.23,b=(i&31)*8.23;let best=0,bd=1e9;for(const c of cs){const R=c&255,G=c>>8&255,B=c>>16&255,d=(R-r)*(R-r)*.35+(G-g1)*(G-g1)*.5+(B-b)*(B-b)*.25;if(d<bd){bd=d;best=c;}}t[i]=best;}
 return LUT[key]=t;}
function soft(cam,names,fn){if(!SC){SC=mkC(W,H);sx=SC.getContext('2d',{willReadFrequently:true});}
 if(softBad){fn();return;}
 const g0=G0=g;sx.setTransform(1,0,0,1,0,0);sx.globalAlpha=1;sx.globalCompositeOperation='source-over';sx.clearRect(0,0,W,H);g=sx;try{sx.save();fn();}finally{sx.restore();g=g0;G0=null;}
 const im=sx.getImageData(0,0,W,H);if(!im.data||im.data.length<N*4){softBad=true;fn();return;}
 open(cam);const d=new Uint32Array(im.data.buffer),t=lut(names),p0=PAL[names[0]][0];
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){const c=d[i];const a=c>>>24;if(a<92)continue;/* 옅은 번짐은 버리고, 중간은 네 점에 하나·바둑판으로만 */if(a<185&&((x+camX&1)||(y+camY&1))&&(a<135||(x+camX+y+camY&1)))continue;
  buf[i]=t[(c&248)<<7|(c>>11&31)<<5|c>>19&31];sol[i]=a>=185?p0:0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 flush();}
/* 화면 전체를 물들이는 색은 점으로 바꾸지 않고 판판하게 깐다 */
function wash(col,a){if(a<=0)return;const t=G0||g;t.save();t.globalCompositeOperation='source-over';t.globalAlpha=1;t.fillStyle='rgba('+col+','+Math.round(a*12)/12+')';t.fillRect(0,0,W,H);t.restore();}
return {PAL,SP,TAU,soft,wash,open,flush,px,keep,line1,rect,disc,ell,ring,line,ray,sprite,glyph,flame,spike,shard,ball,puff,sun,bolt,oval,chain,wave,twister,crescent,splat,tap:null};
})();
