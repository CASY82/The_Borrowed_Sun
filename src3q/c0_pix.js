/* ===== 도트 3D 렌더러 — 입체 모형을 놓고 깊이·겉면 방향을 재 둔 다음 빛·그림자·윤곽을 한 번에 입혀 도트로 굽는다 =====
   모형 좌표: x 앞 · y 오른쪽 · z 위. 단위는 도트. 내려다보는 각은 30도, 빛은 왼쪽 위 앞에서 온다.
   색 앞글자로 재질을 정한다: m 쇠 · g 유리/얼음 · e 스스로 빛남 · c 천(윤기 없음) · 없으면 보통 */
const RAMPS=new Map();
function ramp(c){if(Array.isArray(c))return c;let r=RAMPS.get(c);if(r)return r;const k=c[0]==='#'?'':c[0],b=hex(k?c.slice(1):c),D=k==='g'?[30,44,92]:[34,22,52],L=k==='g'?[236,252,255]:[255,234,196];
  r=(k==='m'?[mix(b,D,.82),mix(b,D,.56),mix(b,D,.26),b,mix(b,L,.38),mix(b,L,.76)]:k==='e'?[mix(b,[200,60,30],.45),mix(b,[230,90,40],.25),b,mix(b,[255,240,190],.3),mix(b,[255,246,210],.6),mix(b,[255,250,230],.88)]:[mix(b,D,.74),mix(b,D,.5),mix(b,D,.23),b,mix(b,L,.23),mix(b,L,.5)]).map(a=>a.map(v=>CL(Math.round(v),0,255)));r.k=k;RAMPS.set(c,r);return r;}
const BAY=[0,.5,.75,.25];const CA=.7071,CB=.3536,CZ=.866;
const LGT=[-.5,-.6,.62],V3={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add:(a,b,k)=>{k=k==null?1:k;return [a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];},mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(a[0],a[1],a[2]),nrm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l];},mix:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
class Pix{
  constructor(w,h,ax,ay){this.w=w;this.h=h;this.ax=ax;this.ay=ay;const n=w*h;this.z=new Float32Array(n).fill(-1e9);this.N=new Float32Array(n*3);this.b=new Float32Array(n);this.m=new Uint16Array(n);this.id=new Uint16Array(n);this.mats=[null];this.mi=new Map();this.pid=0;this.yaw=0;this.sc=1;}
  rot(x,y,z){const c=Math.cos(this.yaw),s=Math.sin(this.yaw),k=this.sc;return [(x*c-y*s)*k,(x*s+y*c)*k,z*k];}
  pj(p){return [this.ax+(p[0]-p[1])*CA,this.ay+(p[0]+p[1])*CB-p[2]*CZ,(p[0]+p[1])*CA*.866+p[2]*.5];}
  /* 모형 안 점 → 화면 [x, y, 깊이] */
  P(p){return this.pj(this.rot(p[0],p[1],p[2]));}
  /* 모형 안 방향 → 보는 쪽 방향(크기 그대로) */
  D(v){const p=this.rot(v[0],v[1],v[2]);return [(p[0]-p[1])*CA,(p[0]+p[1])*CB-p[2]*CZ,(p[0]+p[1])*CA*.866+p[2]*.5];}
  mat(c){let i=this.mi.get(c);if(i)return i;i=this.mats.length;this.mats.push(typeof c==='string'?ramp(c):c);this.mi.set(c,i);return i;}
  /* 한 점: mi 재질, n 방향, b 밝기 더하기(-9 이면 단색) */
  px(x,y,z,mi,nx,ny,nz,b){if(x<0||y<0||x>=this.w||y>=this.h)return;const i=y*this.w+x;if(z<this.z[i])return;this.z[i]=z;this.m[i]=mi;this.id[i]=this.pid;this.b[i]=b;const j=i*3;this.N[j]=nx;this.N[j+1]=ny;this.N[j+2]=nz;}
  solid(c){const C=typeof c==='string'?hex(c[0]==='#'?c:c.slice(1)):c,k='#'+C.join();let i=this.mi.get(k);if(!i){i=this.mats.length;this.mats.push([C]);this.mi.set(k,i);}return i;}
  /* 공: ky 는 세로 눌림 */
  ball(x,y,z,r,col,ky,em){this.pid++;const M=this.mat(em?'e'+col.replace(/^[a-z]/,''):col),p=this.pj(this.rot(x,y,z));r*=this.sc;const ry=r*(ky||1);
    for(let j=Math.floor(p[1]-ry);j<=p[1]+ry;j++)for(let i=Math.floor(p[0]-r);i<=p[0]+r;i++){const u=(i+.5-p[0])/r,v=(j+.5-p[1])/ry,q=u*u+v*v;if(q>1)continue;const n=Math.sqrt(1-q);this.px(i,j,p[2]+n*r,M,u,v,n,0);}return this;}
  /* 타원체: c 가운데, X·Y·Z 서로 직각인 반지름 벡터 */
  ell3(c,X,Y,Z,col,b){this.pid++;const M=this.mat(col),p=this.P(c),k=this.sc,A=[X,Y,Z].map(a=>{const l=V3.dot(a,a)*k*k||1e-6;return V3.mul(this.D(a),1/l);});
    const ex=Math.hypot(...[X,Y,Z].map(a=>this.D(a)[0])),ey=Math.hypot(...[X,Y,Z].map(a=>this.D(a)[1]));const qa=A[0][2]**2+A[1][2]**2+A[2][2]**2;
    for(let j=Math.floor(p[1]-ey);j<=p[1]+ey;j++)for(let i=Math.floor(p[0]-ex);i<=p[0]+ex;i++){const dx=i+.5-p[0],dy=j+.5-p[1];let qb=0,qc=-1;const e=[];for(let t=0;t<3;t++){const o=A[t][0]*dx+A[t][1]*dy;e[t]=o;qb+=o*A[t][2];qc+=o*o;}const ds=qb*qb-qa*qc;if(ds<0)continue;const dz=(-qb+Math.sqrt(ds))/qa;let nx=0,ny=0,nz=0;for(let t=0;t<3;t++){const o=e[t]+A[t][2]*dz;nx+=A[t][0]*o;ny+=A[t][1]*o;nz+=A[t][2]*o;}const l=Math.hypot(nx,ny,nz)||1;this.px(i,j,p[2]+dz,M,nx/l,ny/l,nz/l,b||0);}return this;}
  /* 축에 맞춘 타원체. pt 앞으로 숙임, yw 옆으로 돌림 */
  ell(x,y,z,rx,ry,rz,col,pt,yw,b){const c=Math.cos(pt||0),s=Math.sin(pt||0),cy=Math.cos(yw||0),sy=Math.sin(yw||0),R=(a,d,e)=>{const u=a*c+e*s,w=e*c-a*s;return [u*cy-d*sy,u*sy+d*cy,w];};return this.ell3([x,y,z],R(rx,0,0),R(0,ry,0),R(0,0,rz),col,b);}
  /* 막대: 양 끝 굵기가 다를 수 있다 */
  cap(x1,y1,z1,x2,y2,z2,r1,r2,col,em){this.pid++;const M=this.mat(em?'e'+col.replace(/^[a-z]/,''):col),a=this.pj(this.rot(x1,y1,z1)),b=this.pj(this.rot(x2,y2,z2)),k=this.sc;r1*=k;r2=(r2==null?r1/k:r2)*k;const m=Math.max(r1,r2)+.5,dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1e-6;
    for(let j=Math.floor(Math.min(a[1],b[1])-m);j<=Math.max(a[1],b[1])+m;j++)for(let i=Math.floor(Math.min(a[0],b[0])-m);i<=Math.max(a[0],b[0])+m;i++){const px=i+.5,py=j+.5,t=CL(((px-a[0])*dx+(py-a[1])*dy)/L,0,1),r=Math.max(.5,r1+(r2-r1)*t),ux=(px-a[0]-dx*t)/r,uy=(py-a[1]-dy*t)/r,q=ux*ux+uy*uy;if(q>1)continue;const n=Math.sqrt(1-q);this.px(i,j,a[2]+(b[2]-a[2])*t+n*r,M,ux,uy,n,0);}return this;}
  seg(a,b,r1,r2,col,em){return this.cap(a[0],a[1],a[2],b[0],b[1],b[2],r1,r2,col,em);}
  dot(x,y,z,c,s,bias){const p=this.pj(this.rot(x,y,z)),M=this.solid(c);s=s||1;const x0=Math.round(p[0]-s/2),y0=Math.round(p[1]-s/2);for(let j=0;j<s;j++)for(let i=0;i<s;i++)this.px(x0+i,y0+j,p[2]+(bias==null?1.5:bias),M,0,0,1,-9);return this;}
  /* 눈·단추처럼 겉에 찍는 점: w×h, n 이 보는 쪽을 향할 때만 */
  eye(p,c,w,h,n,bias){if(n&&this.D(n)[2]<.12)return this;const q=this.P(p),M=this.solid(c),x0=Math.round(q[0]-w/2),y0=Math.round(q[1]-h/2);for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.px(x0+i,y0+j,q[2]+(bias==null?2.2:bias),M,0,0,1,-9);return this;}
  /* 세모: 꼭짓점마다 방향(na…)을 주면 둥글게, 안 주면 각지게 */
  tri3(a,b,c,M,na,nb,nc,bi){const A=this.P(a),B=this.P(b),C=this.P(c);let n=null;if(!na){n=V3.nrm(V3.cross(V3.sub(B,A),V3.sub(C,A)));if(n[2]<0)n=V3.mul(n,-1);}else{na=V3.nrm(this.D(na));nb=V3.nrm(this.D(nb));nc=V3.nrm(this.D(nc));const g=V3.cross(V3.sub(B,A),V3.sub(C,A)),m=V3.add(V3.add(na,nb),nc),f=(g[2]<0?-1:1);if(V3.dot(V3.mul(g,f),m)<0){na=V3.mul(na,-1);nb=V3.mul(nb,-1);nc=V3.mul(nc,-1);}}
    const D=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]);if(Math.abs(D)<.01)return;const E=-.004;
    const x0=Math.max(0,Math.floor(Math.min(A[0],B[0],C[0]))),x1=Math.min(this.w-1,Math.max(A[0],B[0],C[0])),y0=Math.max(0,Math.floor(Math.min(A[1],B[1],C[1]))),y1=Math.min(this.h-1,Math.max(A[1],B[1],C[1]));
    for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const x=i+.5,y=j+.5,u=((B[1]-C[1])*(x-C[0])+(C[0]-B[0])*(y-C[1]))/D,v=((C[1]-A[1])*(x-C[0])+(A[0]-C[0])*(y-C[1]))/D,w=1-u-v;if(u<E||v<E||w<E)continue;const z=A[2]*u+B[2]*v+C[2]*w;if(n)this.px(i,j,z,M,n[0],n[1],n[2],bi||0);else{const X=na[0]*u+nb[0]*v+nc[0]*w,Y=na[1]*u+nb[1]*v+nc[1]*w,Z=na[2]*u+nb[2]*v+nc[2]*w,l=Math.hypot(X,Y,Z)||1;this.px(i,j,z,M,X/l,Y/l,Z/l,bi||0);}}}
  tri(a,b,c,col,l){this.pid++;this.tri3(a,b,c,this.mat(col),null,null,null,l==null?0:(l-.55)*.4);return this;}
  /* 납작한 여러모꼴 판 */
  flat(L,col,b){this.pid++;const M=this.mat(col);for(let i=2;i<L.length;i++)this.tri3(L[0],L[i-1],L[i],M,null,null,null,b);return this;}
  /* 굽은 겉면: f(u,v) → 점. 천·치마·날개 */
  surf(f,nu,nv,col,b){this.pid++;const M=this.mat(col),G=[],N=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)G.push(f(i/nu,j/nv));const g=(i,j)=>G[j*(nu+1)+i];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)N.push(V3.cross(V3.sub(g(Math.min(nu,i+1),j),g(Math.max(0,i-1),j)),V3.sub(g(i,Math.min(nv,j+1)),g(i,Math.max(0,j-1)))));
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,c=a+1,d=a+nu+1,e=d+1;this.tri3(G[a],G[c],G[d],M,N[a],N[c],N[d],b);this.tri3(G[c],G[e],G[d],M,N[c],N[e],N[d],b);}return this;}
  /* 각진 기둥·송곳: a 에서 b 로, 반지름 r0→r1, 모 n 개. 얼음·뿔·바위·벽돌 */
  gem(a,b,r0,r1,n,col,tw,fl){this.pid++;const M=this.mat(col),d=V3.nrm(V3.sub(b,a)),u=V3.nrm(Math.abs(d[2])<.9?V3.cross(d,[0,0,1]):V3.cross(d,[0,1,0])),v=V3.cross(d,u),q=fl||1,at=(c,r,i)=>{const t=(tw||0)+i/n*TAU;return V3.add(V3.add(c,u,Math.cos(t)*r),v,Math.sin(t)*r*q);};
    for(let i=0;i<n;i++){const p=at(a,r0,i),s=at(a,r0,i+1),t=at(b,r1,i),w=at(b,r1,i+1);if(r1>.01){this.tri3(p,s,t,M);this.tri3(s,w,t,M);this.tri3(b,t,w,M);}else this.tri3(p,s,b,M);this.tri3(a,p,s,M);}return this;}
  /* 놓인 방향이 자유로운 상자: 가운데와 반쪽 벡터 셋. tex(면,u,v) → 밝기 더하기 */
  obx(c,X,Y,Z,col){this.pid++;const M=this.mat(col),q=(i,j,k)=>V3.add(V3.add(V3.add(c,X,i),Y,j),Z,k),F=(a,b,d,e)=>{this.tri3(a,b,d,M);this.tri3(a,d,e,M);};for(const s of [-1,1]){F(q(s,-1,-1),q(s,1,-1),q(s,1,1),q(s,-1,1));F(q(-1,s,-1),q(1,s,-1),q(1,s,1),q(-1,s,1));F(q(-1,-1,s),q(1,-1,s),q(1,1,s),q(-1,1,s));}return this;}
  /* 칼날: 마름모 단면. s 는 날이 선 쪽(너비 방향) */
  blade(a,b,s,w,t,col,tip){this.pid++;const M=this.mat(col),d=V3.nrm(V3.sub(b,a));s=V3.nrm(V3.sub(s,V3.mul(d,V3.dot(s,d))));const n=V3.cross(d,s),e=V3.add(b,d,-(tip==null?w*2:tip)),R=[[s,w],[n,t],[s,-w],[n,-t]].map(q=>[V3.add(a,q[0],q[1]),V3.add(e,q[0],q[1]*.86)]);for(let i=0;i<4;i++){const p=R[i],q=R[(i+1)%4];this.tri3(p[0],q[0],p[1],M);this.tri3(q[0],q[1],p[1],M);this.tri3(p[1],q[1],b,M);}return this;}
  /* 고리 */
  torus(c,n,R,r,col,cnt,f0,f1){n=V3.nrm(n);const u=V3.nrm(Math.abs(n[2])<.9?V3.cross(n,[0,0,1]):[1,0,0]),v=V3.cross(n,u),N=cnt||14,A=(f0||0)*TAU,B=(f1==null?1:f1)*TAU;let p=null;this.pid++;const id=this.pid;for(let i=0;i<=N;i++){const t=A+(B-A)*i/N,q=V3.add(V3.add(c,u,Math.cos(t)*R),v,Math.sin(t)*R);if(p){this.seg(p,q,r,r,col);this.pid=id;}p=q;}return this;}
  /* 세계 축에 맞춘 상자(돌지 않는다). tex(face,u,v) → 밝기 더하기 */
  box(x0,y0,z0,x1,y1,z1,col,tex){this.pid++;const M=this.mat(col),K=this.sc;if(K!==1){x0*=K;y0*=K;z0*=K;x1*=K;y1*=K;z1*=K;const t0=tex;tex=t0&&((f,u,v)=>t0(f,u/K,v/K));}const c=[[x0,y0,z0],[x1,y0,z0],[x0,y1,z0],[x1,y1,z0],[x0,y0,z1],[x1,y0,z1],[x0,y1,z1],[x1,y1,z1]].map(q=>this.pj(q));let a=1e9,b=-1e9,e=1e9,f=-1e9;for(const q of c){a=Math.min(a,q[0]);b=Math.max(b,q[0]);e=Math.min(e,q[1]);f=Math.max(f,q[1]);}
    for(let j=Math.floor(e);j<=f;j++)for(let i=Math.floor(a);i<=b;i++){const A=(i+.5-this.ax)/CA,Y=j+.5-this.ay;
      let s=(Y+z1*CZ)/CB,wx=(s+A)/2,wy=(s-A)/2;if(wx>=x0&&wx<=x1&&wy>=y0&&wy<=y1){this.face(M,0,tex,0,wx-x0,wy-y0,i,j,(wx+wy)*CA*.866+z1*.5);continue;}
      wx=x1;wy=wx-A;let z=((wx+wy)*CB-Y)/CZ;if(wy>=y0&&wy<=y1&&z>=z0&&z<=z1){this.face(M,1,tex,1,wy-y0,z-z0,i,j,(wx+wy)*CA*.866+z*.5);continue;}
      wy=y1;wx=wy+A;z=((wx+wy)*CB-Y)/CZ;if(wx>=x0&&wx<=x1&&z>=z0&&z<=z1)this.face(M,2,tex,2,wx-x0,z-z0,i,j,(wx+wy)*CA*.866+z*.5);}return this;}
  /* 면 방향: 0 위 · 1 앞 오른쪽 · 2 앞 왼쪽 · 3 지붕 앞 · 4 지붕 뒤, 또는 [nx,ny,nz] */
  face(M,n,tex,f,u,v,i,j,z){let q=tex?tex(f,u,v):0;if(q===null)return;const N=Array.isArray(n)?n:FN[n];if(Array.isArray(q)){this.px(i,j,z,this.solid(q),0,0,1,-9);return;}this.px(i,j,z,M,N[0],N[1],N[2],q);}
  /* 맞배 지붕: 마루가 x 방향 */
  roof(x0,y0,x1,y1,z0,h,col,tex){this.pid++;const M=this.mat(col),ym=(y0+y1)/2,B=h/(ym-y0);const a=this.pj([x0,y1,z0]),b=this.pj([x1,y0,z0]),t=this.pj([x0,ym,z0+h]),f=this.pj([x1,y1,z0]);
    for(let j=Math.floor(Math.min(t[1],this.pj([x0,y0,z0])[1]));j<=f[1]+1;j++)for(let i=Math.floor(a[0]);i<=b[0];i++){const A=(i+.5-this.ax)/CA,Y=j+.5-this.ay;
      let K=z0+B*y1,wy=(Y-CB*A+CZ*K)/(2*CB+CZ*B),wx=A+wy;if(wy>=ym&&wy<=y1&&wx>=x0&&wx<=x1){const z=K-B*wy;this.face(M,3,tex,2,wx-x0,(y1-wy)*1.4,i,j,(wx+wy)*CA*.866+z*.5);}
      const den=2*CB-CZ*B;if(Math.abs(den)>.02){K=z0-B*y0;wy=(Y-CB*A+CZ*K)/den;wx=A+wy;if(wy>=y0&&wy<=ym&&wx>=x0&&wx<=x1){const z=K+B*wy;this.face(M,4,tex,0,wx-x0,(wy-y0)*1.4,i,j,(wx+wy)*CA*.866+z*.5);}}
      wx=x1-1.5;wy=wx-A;const z=((wx+wy)*CB-Y)/CZ;if(wy>=y0&&wy<=y1&&z>=z0&&z<=z0+h-Math.abs(wy-ym)*B)this.face(M,1,null,1,wy-y0,z-z0,i,j,(wx+wy)*CA*.866+z*.5);}return this;}
  /* 세워진 원기둥·고깔 */
  cyl(x,y,z0,z1,r0,r1,col,tex){this.pid++;const M=this.mat(col),k=this.sc,q=this.rot(x,y,0);z0*=k;z1*=k;r0*=k;r1*=k;const cx=this.ax+(q[0]-q[1])*CA,cy=this.ay+(q[0]+q[1])*CB,dp=(q[0]+q[1])*CA*.866,m=Math.max(r0,r1);
    for(let j=Math.floor(cy-z1*CZ-r1*.5);j<=cy-z0*CZ+m*.5+1;j++)for(let i=Math.floor(cx-m);i<=cx+m;i++){const ux=i+.5-cx,Y=j+.5;
      const ty=(Y-(cy-z1*CZ))*2;if(ux*ux+ty*ty<=r1*r1){this.face(M,0,tex,0,ux,ty,i,j,dp+z1*.5+ty*.4);continue;}
      let z=(z0+z1)/2,n=0,r=0,ok=true;for(let g=0;g<5;g++){r=r0+(r1-r0)*CL((z-z0)/(z1-z0||1),0,1);const u=ux/r;if(Math.abs(u)>1){ok=false;break;}n=Math.sqrt(1-u*u);z=(cy+.5*r*n-Y)/CZ;}
      if(!ok||z<z0||z>z1)continue;const u=ux/r;this.face(M,[u,n*.5,n*.866],tex,1,Math.asin(u)*r,z-z0,i,j,dp+n*r*.866+z*.5);}return this;}
  /* 빛 입히기: 그림자 · 구석 어둠 · 윤기 · 안쪽 윤곽 */
  shade(){const {w,h,z,N,b,m,id,mats}=this,d=new Uint8ClampedArray(w*h*4),T=2.3;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,mi=m[i];if(!mi)continue;const R=mats[mi],o=i*4,z0=z[i];d[o+3]=255;if(b[i]===-9){const c=R[0];d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];continue;}
      const nx=N[i*3],ny=N[i*3+1],nz=N[i*3+2],kd=R.k||'';let l;
      if(kd==='e')l=.42+nz*.5+b[i];
      else{const nl=nx*LGT[0]+ny*LGT[1]+nz*LGT[2];l=.2+Math.max(0,nl)*.66-ny*.09;
        if(nl>.05){let sh=0;for(let s=2;s<=15;s+=s<6?2:3){const sx=Math.round(x+LGT[0]*s*1.1),sy=Math.round(y+LGT[1]*s*1.1);if(sx<0||sy<0||sx>=w||sy>=h)break;const q=z[sy*w+sx]-z0-LGT[2]*s*1.1;if(q>.9&&q<16){sh=1;break;}}if(sh)l-=.19;}
        let ao=0;for(let s=0;s<4;s++){const sx=x+(s===0?-2:s===1?2:0),sy=y+(s===2?-2:s===3?2:0);if(sx<0||sy<0||sx>=w||sy>=h)continue;const j=sy*w+sx,q=z[j]-z0-1.2;if(q>0&&q<14)ao+=Math.min(1,q/4);}l-=ao*.055;
        if(kd==='m'||kd==='g'){const H=nx*-.28+ny*-.33+nz*.9;if(H>.94)l+=kd==='g'?.5:.42;else if(kd==='g')l+=.1+(1-nz)*.16;}else if(kd==='c')l=.12+l*.82;
        if(nx>.55&&(x+1>=w||!m[i+1]||z0-z[i+1]>5))l+=.13;l+=b[i];}
      let t=Math.round(CL(l,0,1)*5.3-.15);
      for(let s=0;s<4;s++){const sx=x+(s===0?-1:s===1?1:0),sy=y+(s===2?-1:s===3?1:0);if(sx<0||sy<0||sx>=w||sy>=h)continue;const j=sy*w+sx;if(m[j]&&id[j]!==id[i]&&z[j]-z0>T){t-=kd==='e'?1:2;break;}}
      const c=R[CL(t,0,5)];d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];}this.d=d;return this;}
  outline(k){const {w,h,d}=this,o=new Uint8ClampedArray(d);k=k==null?.26:k;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3])continue;let s=-1;if(x>0&&d[i-4+3]>200)s=i-4;else if(x<w-1&&d[i+4+3]>200)s=i+4;else if(y>0&&d[i-w*4+3]>200)s=i-w*4;else if(y<h-1&&d[i+w*4+3]>200)s=i+w*4;if(s<0)continue;o[i]=d[s]*k+8;o[i+1]=d[s+1]*k+5;o[i+2]=d[s+2]*k+14;o[i+3]=255;}this.d=o;return this;}
  /* 빈 둘레를 잘라 내고 캔버스로 */
  done(out){this.shade();if(out!==false)this.outline();const {w,h,d}=this;let x0=w,x1=-1,y0=h,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}if(x1<0){x0=y0=0;x1=y1=0;}
    const W=x1-x0+1,H=y1-y0+1,c=mkCanvas(W,H),g=c.getContext('2d'),im=g.createImageData(W,H);for(let y=0;y<H;y++)im.data.set(d.subarray(((y+y0)*w+x0)*4,((y+y0)*w+x0+W)*4),y*W*4);g.putImageData(im,0,0);c.ax=this.ax-x0;c.ay=this.ay-y0;return c;}
}
/* 상자 면 방향을 보는 쪽으로 옮긴 것 */
const FN=[[0,-.866,.5],[.707,.354,.612],[-.707,.354,.612],[-.5,-.36,.79],[.4,-.9,.2]];
/* 구운 그림 창고 */
const ART=new Map();let ART_N=0;
function art(key,w,h,ax,ay,fn){let c=ART.get(key);if(c)return c;const p=new Pix(Math.ceil(w),Math.ceil(h),Math.round(ax),Math.round(ay));const o=fn(p);c=p.done(o===0?false:undefined);c.key=key;ART.set(key,c);ART_N++;if(ART.size>9000){let n=0;for(const k of ART.keys()){ART.delete(k);if(++n>1500)break;}}return c;}
/* 하얗게 번쩍·언 색 */
const TINT=new Map();function tinted(c,key,col,a){const k=key+col;let t=TINT.get(k);if(t&&t.of===c)return t;t=mkCanvas(c.width,c.height);t.of=c;t.ax=c.ax;t.ay=c.ay;const g=t.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,c.width,c.height);TINT.set(k,t);if(TINT.size>500)TINT.clear();return t;}
