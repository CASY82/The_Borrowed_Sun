/* ===== 도트 렌더러 — 공·막대·상자·원기둥을 작은 입체로 놓고 깊이를 재서 도트로 굽는다 =====
   모형 좌표: x,y 바닥(칸 방향과 같음) · z 위. 단위는 도트. 빛은 왼쪽 위에서 온다. */
const RAMPS=new Map();
function ramp(c){if(Array.isArray(c))return c;let r=RAMPS.get(c);if(r)return r;const b=hex(c),D=[34,24,46],L=[255,236,200];
  r=[mix(b,D,.72),mix(b,D,.46),mix(b,D,.2),b,mix(b,L,.24),mix(b,L,.52)].map(a=>a.map(v=>CL(Math.round(v),0,255)));RAMPS.set(c,r);return r;}
const BAY=[0,.5,.75,.25];/* 보는 쪽: 옆에서(살짝 앞으로 돌려) 거의 눈높이로 본다. +x = 화면 오른쪽, +y = 보는 사람 쪽 */
const A1=.94,A2=.342,SE=.2,CZ=.98,AT=A2/A1;
class Pix{
  constructor(w,h,ax,ay){this.w=w;this.h=h;this.ax=ax;this.ay=ay;this.d=new Uint8ClampedArray(w*h*4);this.z=new Float32Array(w*h).fill(-1e9);this.yaw=0;this.sc=1;this.noout=null;}
  rot(x,y,z){const c=Math.cos(this.yaw),s=Math.sin(this.yaw),k=this.sc;return [(x*c-y*s)*k,(x*s+y*c)*k,z*k];}
  pj(p){const d=p[0]*A2+p[1]*A1;return [this.ax+p[0]*A1-p[1]*A2,this.ay+d*SE-p[2]*CZ,d*CZ+p[2]*SE];}
  put(x,y,z,c,a){if(x<0||y<0||x>=this.w||y>=this.h)return;const i=y*this.w+x;if(z<this.z[i])return;this.z[i]=z;const j=i*4;this.d[j]=c[0];this.d[j+1]=c[1];this.d[j+2]=c[2];this.d[j+3]=a==null?255:a;}
  tone(R,l,x,y){const v=l*5.2+(BAY[(x&1)+(y&1)*2]-.4)*.5;return R[CL(Math.round(v),0,5)];}
  /* 공: ky 는 세로 눌림 */
  ball(x,y,z,r,col,ky,em){const R=ramp(col),p=this.pj(this.rot(x,y,z)),k=this.sc;r*=k;ky=ky||1;const rx=r,ry=r*ky;
    for(let j=Math.floor(p[1]-ry);j<=p[1]+ry;j++)for(let i=Math.floor(p[0]-rx);i<=p[0]+rx;i++){const u=(i+.5-p[0])/rx,v=(j+.5-p[1])/ry,q=u*u+v*v;if(q>1)continue;const n=Math.sqrt(1-q);this.put(i,j,p[2]+n*r,em?R[CL(Math.round(3+n*2.4),0,5)]:this.tone(R,CL(.46-u*.3-v*.42+n*.14,0,1),i,j));}return this;}
  /* 막대: 양 끝 굵기가 다를 수 있다 */
  cap(x1,y1,z1,x2,y2,z2,r1,r2,col,em){const R=ramp(col),a=this.pj(this.rot(x1,y1,z1)),b=this.pj(this.rot(x2,y2,z2)),k=this.sc;r1*=k;r2=(r2==null?r1/k:r2)*k;const m=Math.max(r1,r2)+.5,dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1e-6;
    for(let j=Math.floor(Math.min(a[1],b[1])-m);j<=Math.max(a[1],b[1])+m;j++)for(let i=Math.floor(Math.min(a[0],b[0])-m);i<=Math.max(a[0],b[0])+m;i++){const px=i+.5,py=j+.5,t=CL(((px-a[0])*dx+(py-a[1])*dy)/L,0,1),r=r1+(r2-r1)*t,ux=(px-a[0]-dx*t)/Math.max(r,.5),uy=(py-a[1]-dy*t)/Math.max(r,.5),q=ux*ux+uy*uy;if(q>1)continue;const n=Math.sqrt(1-q);this.put(i,j,a[2]+(b[2]-a[2])*t+n*r,em?R[CL(Math.round(3+n*2),0,5)]:this.tone(R,CL(.46-ux*.34-uy*.36+n*.12,0,1),i,j));}return this;}
  dot(x,y,z,c,s,bias){const p=this.pj(this.rot(x,y,z));s=s||1;const C=typeof c==='string'?hex(c):c;const x0=Math.round(p[0]-s/2),y0=Math.round(p[1]-s/2);for(let j=0;j<s;j++)for(let i=0;i<s;i++)this.put(x0+i,y0+j,p[2]+(bias==null?1.5:bias),C);return this;}
  /* 세계 축에 맞춘 상자. tex(face,u,v) → 밝기 더하기 */
  box(x0,y0,z0,x1,y1,z1,col,tex){const R=ramp(col),K=this.sc;if(K!==1){x0*=K;y0*=K;z0*=K;x1*=K;y1*=K;z1*=K;const t0=tex;tex=t0&&((f,u,v)=>t0(f,u/K,v/K));}const c=[[x0,y0,z0],[x1,y0,z0],[x0,y1,z0],[x1,y1,z0],[x0,y0,z1],[x1,y0,z1],[x0,y1,z1],[x1,y1,z1]].map(q=>this.pj(q));let a=1e9,b=-1e9,e=1e9,f=-1e9;for(const q of c){a=Math.min(a,q[0]);b=Math.max(b,q[0]);e=Math.min(e,q[1]);f=Math.max(f,q[1]);}
    for(let j=Math.floor(e);j<=f;j++)for(let i=Math.floor(a);i<=b;i++){const A=i+.5-this.ax,Y=j+.5-this.ay;
      let d=(Y+z1*CZ)/SE,wx=A*A1+d*A2,wy=d*A1-A*A2;if(wx>=x0&&wx<=x1&&wy>=y0&&wy<=y1){this.face(R,.74,tex,0,wx-x0,wy-y0,i,j,d*CZ+z1*SE);continue;}
      wx=x1;wy=(x1*A1-A)/A2;d=wx*A2+wy*A1;let z=(d*SE-Y)/CZ;if(wy>=y0&&wy<=y1&&z>=z0&&z<=z1){this.face(R,.3,tex,1,wy-y0,z-z0,i,j,d*CZ+z*SE);continue;}
      wy=y1;wx=(A+y1*A2)/A1;d=wx*A2+wy*A1;z=(d*SE-Y)/CZ;if(wx>=x0&&wx<=x1&&z>=z0&&z<=z1)this.face(R,.52,tex,2,wx-x0,z-z0,i,j,d*CZ+z*SE);}return this;}
  face(R,l,tex,f,u,v,i,j,z){let q=tex?tex(f,u,v):0;if(q===null)return;if(Array.isArray(q)){this.put(i,j,z,q);return;}this.put(i,j,z,this.tone(R,CL(l+q,0,1),i,j));}
  /* 맞배 지붕: 마루가 x 방향 */
  roof(x0,y0,x1,y1,z0,h,col,tex){const k=this.sc;if(k!==1){x0*=k;y0*=k;x1*=k;y1*=k;z0*=k;h*=k;const t0=tex;tex=t0&&((f,u,v)=>t0(f,u/k,v/k));}const R=ramp(col),ym=(y0+y1)/2,B=h/(ym-y0);const C=[[x0,y1,z0],[x1,y1,z0],[x0,ym,z0+h],[x1,ym,z0+h],[x1,y0,z0]].map(q=>this.pj(q));let a=1e9,b=-1e9,e=1e9,f=-1e9;for(const q of C){a=Math.min(a,q[0]);b=Math.max(b,q[0]);e=Math.min(e,q[1]);f=Math.max(f,q[1]);}
    for(let j=Math.floor(e);j<=f+1;j++)for(let i=Math.floor(a);i<=b;i++){const A=i+.5-this.ax,Y=j+.5-this.ay;const K=z0+B*y1;let wy=(Y-A*AT*SE+K*CZ)/(SE/A1+B*CZ),wx=(A+wy*A2)/A1;
      if(wy>=ym&&wy<=y1&&wx>=x0&&wx<=x1){const z=K-B*wy;this.face(R,.6,tex,2,wx-x0,(y1-wy)*1.4,i,j,(wx*A2+wy*A1)*CZ+z*SE);}
      wx=x1-1.5;wy=(wx*A1-A)/A2;const d=wx*A2+wy*A1,z=(d*SE-Y)/CZ;if(wy>=y0&&wy<=y1&&z>=z0&&z<=z0+h-Math.abs(wy-ym)*B)this.face(R,.26,null,1,wy-y0,z-z0,i,j,d*CZ+z*SE);}return this;}
  /* 세워진 원기둥·고깔 */
  cyl(x,y,z0,z1,r0,r1,col,tex){const R=ramp(col),k=this.sc,q=this.rot(x,y,0);z0*=k;z1*=k;r0*=k;r1*=k;const dd=q[0]*A2+q[1]*A1,cx=this.ax+q[0]*A1-q[1]*A2,cy=this.ay+dd*SE,dp=dd*CZ,m=Math.max(r0,r1);
    for(let j=Math.floor(cy-z1*CZ-r1*SE);j<=cy-z0*CZ+m*SE+1;j++)for(let i=Math.floor(cx-m);i<=cx+m;i++){const ux=i+.5-cx,Y=j+.5;
      const ty=(Y-(cy-z1*CZ))/SE;if(ux*ux+ty*ty<=r1*r1){this.face(R,.72,tex,0,ux,ty,i,j,dp+z1*SE+ty*.9);continue;}
      let z=(z0+z1)/2,n=0,r=0,ok=true;for(let g=0;g<5;g++){r=r0+(r1-r0)*CL((z-z0)/(z1-z0||1),0,1);const u=ux/r;if(Math.abs(u)>1){ok=false;break;}n=Math.sqrt(1-u*u);z=(cy+SE*r*n-Y)/CZ;}
      if(!ok||z<z0||z>z1)continue;const u=ux/r;this.face(R,CL(.5-u*.42+n*.1,0,1),tex,1,Math.asin(u)*r,z-z0,i,j,dp+n*r*CZ+z*SE);}return this;}
  /* 평평한 세모(날개·천) */
  tri(a,b,c,col,l){const R=ramp(col),p=[a,b,c].map(q=>this.pj(this.rot(q[0],q[1],q[2])));const D=(p[1][1]-p[2][1])*(p[0][0]-p[2][0])+(p[2][0]-p[1][0])*(p[0][1]-p[2][1]);if(Math.abs(D)<.01)return this;
    for(let j=Math.floor(Math.min(p[0][1],p[1][1],p[2][1]));j<=Math.max(p[0][1],p[1][1],p[2][1]);j++)for(let i=Math.floor(Math.min(p[0][0],p[1][0],p[2][0]));i<=Math.max(p[0][0],p[1][0],p[2][0]);i++){const x=i+.5,y=j+.5,u=((p[1][1]-p[2][1])*(x-p[2][0])+(p[2][0]-p[1][0])*(y-p[2][1]))/D,v=((p[2][1]-p[0][1])*(x-p[2][0])+(p[0][0]-p[2][0])*(y-p[2][1]))/D,w=1-u-v;if(u<-.02||v<-.02||w<-.02)continue;this.put(i,j,p[0][2]*u+p[1][2]*v+p[2][2]*w,this.tone(R,CL((l==null?.55:l)+(u-.4)*.25,0,1),i,j));}return this;}
  outline(k){const {w,h,d}=this,o=new Uint8ClampedArray(d);k=k==null?.3:k;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3])continue;let s=-1;if(x>0&&d[i-4+3]>200)s=i-4;else if(x<w-1&&d[i+4+3]>200)s=i+4;else if(y>0&&d[i-w*4+3]>200)s=i-w*4;else if(y<h-1&&d[i+w*4+3]>200)s=i+w*4;if(s<0)continue;o[i]=d[s]*k+8;o[i+1]=d[s+1]*k+5;o[i+2]=d[s+2]*k+14;o[i+3]=255;}this.d=o;return this;}
  done(out){if(out!==false)this.outline();const c=mkCanvas(this.w,this.h);const g=c.getContext('2d'),im=g.createImageData(this.w,this.h);im.data.set(this.d);g.putImageData(im,0,0);c.ax=this.ax;c.ay=this.ay;return c;}
}
/* 구운 그림 창고 */
const ART=new Map();let ART_N=0;
function art(key,w,h,ax,ay,fn){let c=ART.get(key);if(c)return c;const p=new Pix(w,h,ax,ay);const o=fn(p);c=p.done(o===0?false:undefined);ART.set(key,c);ART_N++;if(ART.size>5200){let n=0;for(const k of ART.keys()){ART.delete(k);if(++n>900)break;}}return c;}
/* 하얗게 번쩍·언 색 */
const TINT=new Map();function tinted(c,key,col,a){const k=key+col;let t=TINT.get(k);if(t)return t;t=mkCanvas(c.width,c.height);t.ax=c.ax;t.ay=c.ay;const g=t.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,c.width,c.height);TINT.set(k,t);if(TINT.size>500)TINT.clear();return t;}
