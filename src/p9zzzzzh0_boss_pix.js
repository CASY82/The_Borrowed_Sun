/* ===== 보스 전용 도트 그림판 (1탄·2탄 공통) =====
   HbPix = 한 칸씩 찍는 그림판. 부품(타원 · 다각형 · 마디)마다 빛 방향(왼쪽 위)으로 4단 명암을 주고 어두운 테두리를 두른다.
   HBB[이름](p) 에 그림을 넣고 MOBS[…].vk='hbb이름' 으로 두면 blobFrame 이 찍어 준다(걷기 4장 · 공격 준비 tele · 뛰기 leap · 속박 bound).
   그림은 왼쪽을 보게 그린다(draw 가 오른쪽을 뒤집는다). 1탄 그림은 p9zzzzzh0_hunt_boss_art, 2탄 그림은 q35_g2_boss_art. */
const HBB_W=124,HBB_H=112,HBB_G=HBB_H-2;
const HBB_BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
class HbPix{
  constructor(kind,fi){this.a=new Array(HBB_W*HBB_H).fill(null);this.last=[];this.kind=kind;this.tele=kind==='tele';this.bound=kind==='bound';this.leap=kind==='leap';
    this.s=[0,1,0,-1][fi%4];this.c=[1,0,-1,0][fi%4];this.fi=fi%4;this.r=this.tele?1:0;}
  set(x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=HBB_W||y>HBB_G-1)return;this.a[y*HBB_W+x]=c;}
  /* 부품 하나: inside(x,y) → 명암 값(0~1) 또는 null. R=[테두리, 어두움, 중간, 밝음, 가장 밝음] */
  part(x0,y0,x1,y1,inside,R,o){o=o||{};const m=new Map(),dv=o.v||0;x0=Math.floor(x0);y0=Math.floor(y0);x1=Math.ceil(x1);y1=Math.ceil(y1);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const v=inside(x,y);if(v===null)continue;
      const t=Math.max(0,Math.min(.999,v+dv+(HBB_BAYER[(y&3)*4+(x&3)]/16-.47)*(o.d??.1)));m.set(x+y*1000,R[1+Math.floor(t*4)]);}
    if(!o.noO)for(const k of m.keys()){const x=k%1000,y=(k-x)/1000;for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]])if(!m.has(x+i+(y+j)*1000))this.set(x+i,y+j,R[0]);}
    for(const [k,c] of m){const x=k%1000;this.set(x,(k-x)/1000,c);}
    this.last=[...m.keys()];return this;}
  E(cx,cy,rx,ry,R,o){const rot=o&&o.rot||0,C=Math.cos(rot),S=Math.sin(rot),m=Math.max(rx,ry)+1;
    return this.part(cx-m,cy-m,cx+m,cy+m,(x,y)=>{const dx=x-cx,dy=y-cy,u=(dx*C+dy*S)/rx,w=(-dx*S+dy*C)/ry;return u*u+w*w>1?null:.52-.24*dx/m-.42*dy/m*(m/Math.max(4,Math.min(rx,ry)*.5+m*.5));},R,o);}
  P(pts,R,o){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [x,y] of pts){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
    const cx=(x0+x1)/2,cy=(y0+y1)/2,hw=Math.max(1,(x1-x0)/2),hh=Math.max(1,(y1-y0)/2);
    return this.part(x0,y0,x1,y1,(x,y)=>{let c=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [ax,ay]=pts[i],[bx,by]=pts[j];if((ay>y+.01)!==(by>y+.01)&&x<(bx-ax)*(y+.01-ay)/(by-ay)+ax+.01)c=!c;}
      return c?.52-.2*(x-cx)/hw-.28*(y-cy)/hh:null;},R,o);}
  /* 마디 이은 팔다리 · 꼬리: pts=[[x,y,반지름]…] */
  L(pts,R,o){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [x,y,r] of pts){x0=Math.min(x0,x-r);x1=Math.max(x1,x+r);y0=Math.min(y0,y-r);y1=Math.max(y1,y+r);}
    return this.part(x0,y0,x1,y1,(x,y)=>{let best=2,bv=null;for(let i=0;i<Math.max(1,pts.length-1);i++){const [ax,ay,ar]=pts[i],[bx,by,br]=pts[i+1]||pts[i],dx=bx-ax,dy=by-ay,q=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/q)),r=ar+(br-ar)*t,ex=x-ax-dx*t,ey=y-ay-dy*t,D=Math.hypot(ex,ey)/Math.max(.6,r);
      if(D<=1&&D<best){best=D;bv=.52-.22*ex/r-.34*ey/r;}}return bv;},R,o);}
  B(x,y,w,h,R,o){return this.P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],R,o);}
  D(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.set(x+i,y+j,c);return this;}
  /* 가는 줄 */
  W(pts,c,w){for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],n=Math.max(1,Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay))));for(let k=0;k<=n;k++)this.D(Math.round(ax+(bx-ax)*k/n),Math.round(ay+(by-ay)*k/n),w||1,w||1,c);}return this;}
  /* 마지막 부품 위에만 점무늬 */
  X(c,p,seed){for(const k of this.last){const x=k%1000,y=(k-x)/1000;const h=Math.sin(x*12.9898+y*78.233+(seed||1)*37.7)*43758.5453;if(h-Math.floor(h)<p)this.set(x,y,c);}return this;}
  /* 마지막 부품 위에만 줄 긋기 (금 · 무늬) */
  K(pts,c,w){const keep=new Set(this.last),st=this.set;this.set=(x,y,q)=>{x=Math.round(x);y=Math.round(y);if(keep.has(x+y*1000))st.call(this,x,y,q);};this.W(pts,c,w);delete this.set;return this;}
  /* 눈: 평소 흰자+눈동자, 공격 준비 때 붉게 빛나고 속박 때 감는다 */
  eye(x,y,w,h,wh,pu){if(this.bound)return this.D(x-1,y+h-1,w+2,1,'#0a0a12').D(x,y+h-2,w,1,wh||'#ffffff');
    this.D(x-1,y,w+2,h,'#0a0a12').D(x,y-1,w,h+2,'#0a0a12');if(this.tele)return this.D(x,y,w,h,'#ff5a2a').D(x,y+Math.floor(h/3),Math.max(1,w-1),Math.max(1,h-2),'#ffe07a');
    this.D(x,y,w,h,wh||'#ffffff');return this.D(x,y+Math.max(0,h-Math.ceil(h*.6)-1),Math.max(1,Math.ceil(w*.5)),Math.ceil(h*.6),pu||'#141020');}
  /* 빛나는 눈 (흰자 없음) */
  glow(x,y,w,h,c,c2){if(this.bound)return this.D(x,y+h-1,w,1,c);const q=this.tele?'#ff5a2a':c,q2=this.tele?'#ffe07a':(c2||'#ffffff');return this.D(x,y,w,h,q).D(x+(w>2?1:0),y+(h>2?1:0),Math.max(1,w-2),Math.max(1,h-2),q2);}
  done(){const c=mkC(HBB_W,HBB_H),x=c.getContext('2d'),I=x.createImageData(HBB_W,HBB_H),d=I.data,sq=this.bound?.8:1;
    for(let y=0;y<HBB_H;y++){const sy=Math.round(HBB_G-1-(HBB_G-1-y)/sq);if(sy<0||sy>=HBB_H)continue;for(let q=0;q<HBB_W;q++){const v=this.a[sy*HBB_W+q];if(!v)continue;const n=parseInt(v.slice(1),16),i=(y*HBB_W+q)*4;d[i]=n>>16;d[i+1]=n>>8&255;d[i+2]=n&255;d[i+3]=255;}}
    x.putImageData(I,0,0);return c;}}
const HBB_X=HBB_W/2;
/* 네 발 짐승 뼈대: 우두머리 들개 넷이 같이 쓰되 크기 · 자세 · 갈기 · 꼬리는 각자 다르다 */
function hbbLegs(p,xs,y,R,len,w){const G=HBB_G-1;xs.forEach(([x,far],i)=>{const st=p.leap?(i%2?7:-7):p.s*(i%2?1:-1)*4,up=p.leap?-4:Math.max(0,p.s*(i%2?-1:1))*2;
  p.L([[x,y,w],[x+st*.4+2,G-len*.45+up,w*.62],[x+st,G-2+up,w*.55]],R,{v:far?-.24:0});p.L([[x+st-3,G-1.5+up,1.8],[x+st,G-1.5+up,2]],R,{v:far?-.24:0});});}
const HBB={};
/* 고리 구멍(구름 사슬) */
HBB.hole=(x,y,a)=>{const o=[];for(let i=-4;i<=4;i++)for(let j=-2;j<=2;j++)if((i*i)/20+(j*j)/6<=1)o.push([x+i*Math.cos(a)-j*Math.sin(a),y+i*Math.sin(a)+j*Math.cos(a)]);return o;};
const HBB_BASE_S=2.4;
function hbbScale(c,s){const w=Math.round(c.width*s),h=Math.round(c.height*s),o=mkC(w,h),x=o.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,w,h);return o;}
{const _bf=blobFrame;blobFrame=function(vk,kind,fi,s){const m=/^hbb(\w+)$/.exec(vk);
  if(!m||!HBB[m[1]])return _bf(vk,kind,fi,s);
  const p=new HbPix(kind,fi||0);HBB[m[1]](p);const c=p.done();return Math.abs((s||HBB_BASE_S)-HBB_BASE_S)<.05?c:hbbScale(c,s/HBB_BASE_S);};}
