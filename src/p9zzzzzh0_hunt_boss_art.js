/* ===== 사냥 구역 우두머리 22마리 전용 도트 (1탄 전용, 2026-12-28 사용자 요청: 「필드 보스들 생긴 게 왜 다 똑같음」) =====
   예전에는 그 구역 첫 일반 몹 그림을 키워 써서 녹틸 9 · 나방 6 · 게 2 마리가 서로 같았다.
   여기서는 우두머리마다 vk 를 'hbb30' 처럼 따로 두고 blobFrame 이 도트를 찍어 준다(걷기 4장 · 공격 준비 tele · 뛰기 leap · 속박 bound).
   판정 상자 · 체력 · 공격 · 약점 원소 · 소리는 그대로다. 그림은 왼쪽을 보게 그린다(draw 가 오른쪽을 뒤집는다).
   도구: HbPix = 한 칸씩 찍는 그림판. 부품(타원 · 다각형 · 마디)마다 빛 방향(왼쪽 위)으로 4단 명암을 주고 어두운 테두리를 두른다. */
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
const HBB={
 /* Lv40 늪을 삼킨 갈대왕: 이끼 진흙 더미 + 부들 왕관 + 큰 입 */
 30(p){const X=HBB_X,G=HBB_G,M=['#0c1208','#24331a','#3b5226','#5c7a36','#8aa852'],R=['#1a1408','#5a4a1e','#8a7430','#bca24a','#e8d488'],T=['#140c06','#3a2212','#5e3a1e','#86562e','#b07c46'];
  const sw=p.s*1.5;for(const [x,h,b] of [[-20,30,-6],[-11,40,-3],[0,47,0],[11,40,4],[20,29,7]]){p.L([[X+x,G-46,1.6],[X+x+b+sw,G-46-h*.8,1]],R);p.L([[X+x+b+sw,G-42-h*.78,2.6],[X+x+b*1.2+sw,G-46-h,2.4]],T);p.D(X+x+b*1.2+sw,G-51-h,1,4,'#e8d488');}
  for(const d of [-1,1]){const lift=p.r*16;p.L([[X+d*30,G-34,6],[X+d*41,G-24-lift+p.s*d,5],[X+d*43,G-9-lift*1.9+p.s*d,6]],M,{v:d>0?-.1:0});for(let i=-1;i<2;i++)p.L([[X+d*43+i*4,G-6-lift*1.9+p.s*d,1.8],[X+d*43+i*5,G-2-lift*1.9+p.s*d,1.2]],R);}
  p.P([[X-36,G],[X-35,G-24],[X-27,G-44],[X-12,G-54+p.c],[X+10,G-54+p.c],[X+27,G-43],[X+35,G-22],[X+38,G]],M).X('#24331a',.05).X('#8aa852',.05,3);
  for(let i=0;i<9;i++)p.L([[X-34+i*8.6,G-6,2.4],[X-36+i*9+sw*.5,G-1,1.4]],M,{v:-.15});
  for(const [x,y] of [[-24,-44],[-6,-53],[16,-49],[28,-34]])p.L([[X+x,G+y,1.4],[X+x-3+sw,G+y+13,1]],R);
  p.eye(X-22,G-41,9,9,'#f4f0c8','#2a3010');p.eye(X-4,G-41,9,9,'#f4f0c8','#2a3010');
  const mo=p.tele?15:8;p.E(X-8,G-19,19,mo,['#0a0a06','#120c08','#1c100a','#28140c','#3a1c10']);for(let i=0;i<6;i++)p.P([[X-23+i*6,G-19-mo*.72],[X-18+i*6,G-19-mo*.72],[X-20.5+i*6,G-14-mo*.55]],R,{v:.3});for(let i=0;i<4;i++)p.D(X-18+i*7,G-20+mo*.6,3,3,'#bca24a');},
 /* Lv50 꺼진 렌즈를 진 게: 등대 렌즈를 등딱지 대신 진 큰 게 */
 40(p){const X=HBB_X,G=HBB_G,C=['#200c10','#6a2422','#a03e30','#cc6844','#f0a070'],B=['#1a1206','#5a4214','#947024','#ccA23c'.toLowerCase(),'#f4d878'],L=['#0a1018','#1c2c3c','#2c465a','#4a6c80','#8cb4c0'],b=p.c;
  for(const d of [1,-1])for(let i=0;i<3;i++){const st=p.s*(i%2?1:-1)*2;p.L([[X+d*(18+i*4),G-19,3],[X+d*(32+i*6),G-25+i*5+st*.5,2.6],[X+d*(36+i*7)+st,G-2,1.3]],C,{v:-.12});}
  /* 렌즈 */p.B(X-19,G-41+b,42,6,B);p.E(X+2,G-60+b,20,23,L,{d:.05});for(const r of [15,9])p.K(Array.from({length:25},(_,i)=>[X+2+Math.cos(i*Math.PI/12)*r,G-60+b+Math.sin(i*Math.PI/12)*r*1.15]),'#4a6c80');
  p.K([[X-6,G-84+b],[X-1,G-70+b],[X-9,G-62+b],[X+1,G-52+b],[X-3,G-40+b]],'#0a1018',2);p.K([[X-1,G-70+b],[X+12,G-74+b],[X+22,G-68+b]],'#0a1018');p.D(X-11,G-73+b,3,7,'#d8f0f4').D(X-8,G-76+b,3,3,'#d8f0f4');if(p.tele)p.E(X+2,G-60+b,6,7,['#6a2a08','#ff7a2a','#ffb040','#ffe07a','#ffffff'],{noO:1});
  for(const x of [-19,21])p.B(X+x,G-78+b,3,38,B);p.P([[X-22,G-78+b],[X+2,G-90+b],[X+27,G-78+b]],B);p.E(X+2,G-92+b,3,3,B);
  p.E(X,G-24+b,31,14,C).X('#6a2422',.05).X('#f0a070',.04,2);p.K([[X-26,G-22+b],[X-10,G-29+b],[X+10,G-29+b],[X+26,G-22+b]],'#6a2422');
  for(const x of [-16,-5]){p.L([[X+x,G-32+b,1.6],[X+x-1,G-41+b,1.6]],C);p.eye(X+x-4,G-47+b,6,7);}
  p.D(X-16,G-18+b,12,2,'#200c10');for(let i=0;i<3;i++)p.D(X-14+i*4,G-16+b,1,3,'#200c10');
  const u=p.r*20;p.L([[X+25,G-26,4],[X+38,G-32-u*.4,4]],C);p.E(X+42,G-40-u*.6,9,7,C,{rot:-.7});p.P([[X+36,G-45-u*.6],[X+38,G-60-u*.6],[X+44,G-47-u*.6]],C);p.P([[X+46,G-43-u*.6],[X+53,G-57-u*.6],[X+51,G-37-u*.6]],C);
  p.L([[X-25,G-24,5],[X-38,G-28-u*.4,5]],C);p.E(X-43,G-37-u,13,10,C,{rot:.6});p.P([[X-54,G-38-u],[X-55,G-60-u],[X-44,G-46-u]],C);p.P([[X-42,G-45-u],[X-33,G-62-u],[X-31,G-36-u]],C);for(let i=0;i<3;i++)p.D(X-51+i*2,G-52+i*4-u,2,2,'#f8e8d8');},
 /* Lv60 고원의 흰 들개왕: 우뚝 선 흰 늑대 + 얼음 뿔 왕관 */
 50(p){const X=HBB_X,G=HBB_G,W=['#26344a','#7f97b4','#b4c8dc','#e0ecf6','#ffffff'],I=['#143050','#3a80b8','#6ab8e4','#b0e4fa','#ffffff'],h=p.c+p.r*4;
  p.L([[X+30,G-42,7],[X+44,G-50+p.s*2,9],[X+50,G-66+p.s*3,6],[X+46,G-78+p.s*3,2]],W);
  hbbLegs(p,[[X-14,1],[X+28,1]],G-32,W,26,6);p.E(X+8,G-42,30,15,W);hbbLegs(p,[[X-22,0],[X+20,0]],G-32,W,26,7);
  for(const [x,y,s] of [[24,-55,9],[12,-58,11],[0,-60,13]])p.P([[X+x-5,G+y+6],[X+x+3,G+y-s],[X+x+7,G+y+6]],I);
  p.P([[X-2,G-68+h],[X+10,G-56],[X+4,G-32],[X-8,G-22],[X-18,G-15],[X-22,G-24],[X-32,G-26],[X-31,G-44+h],[X-24,G-66+h]],W).X('#b4c8dc',.07);
  p.E(X-24,G-65+h,15,13,W);p.P([[X-32,G-68+h],[X-50,G-61+h],[X-50,G-56+h],[X-34,G-54+h]],W);p.D(X-52,G-62+h,4,4,'#26344a');if(p.tele)p.P([[X-34,G-54+h],[X-48,G-53+h],[X-44,G-46+h],[X-32,G-48+h]],['#26344a','#7a2030','#a03040','#c04050','#e06070']);p.W([[X-48,G-55+h],[X-36,G-54+h]],'#26344a');for(const x of [-46,-41])p.D(X+x,G-54+h,2,3,'#ffffff');
  p.P([[X-24,G-74+h],[X-22,G-90+h],[X-13,G-75+h]],W);p.P([[X-16,G-73+h],[X-8,G-88+h],[X-6,G-70+h]],W,{v:-.12});
  for(const [x,s] of [[-36,8],[-31,14],[-26,19],[-19,15],[-13,9]])p.P([[X+x-2,G-74+h],[X+x,G-76-s+h],[X+x+3,G-74+h]],I);
  p.glow(X-35,G-68+h,6,4,'#2a90e0','#d0f4ff');p.D(X-36,G-70+h,8,1,'#26344a');},
 /* Lv70 달군 돌산 녹틸: 화산을 등에 진 녹틸 */
 60(p){const X=HBB_X,G=HBB_G,K=['#120c0c','#2e2426','#4c3c3c','#6e5854','#988078'],F=['#5a1404','#d8400c','#ff7a1c','#ffb83c','#fff0a0'],b=p.c;
  for(let i=0;i<4;i++){const t=(i+p.fi*.5)%4;p.E(X+7+Math.sin(t*2)*4,G-86-t*7,5.5-t,4.5-t*.8,['#2a2226','#4a4046','#665a60','#84787c','#a89c9e'],{noO:t>1});}
  for(const [x,f] of [[-24,0],[-6,1],[12,0],[28,1]])p.E(X+x,G-5-(f?Math.max(0,p.s):Math.max(0,-p.s))*2,8,6,K,{v:-.1});
  p.P([[X-40,G-6],[X-43,G-24+b],[X-32,G-40+b],[X-20,G-46+b],[X-10,G-64+b],[X-4,G-82+b],[X+17,G-82+b],[X+24,G-62+b],[X+34,G-44+b],[X+44,G-22+b],[X+42,G-6]],K).X('#2e2426',.08).X('#988078',.04,5);
  const cr=p.tele?'#fff0a0':'#ff9a2c';for(const q of [[[X+4,G-80],[X+1,G-66],[X+9,G-56],[X+5,G-42],[X+16,G-30],[X+13,G-14]],[[X+9,G-56],[X+22,G-46],[X+27,G-32],[X+38,G-22]],[[X+5,G-42],[X-8,G-46],[X-16,G-52]],[[X+16,G-30],[X+26,G-14]]]){const w=q.map(([x,y])=>[x,y+b]);p.K(w.map(([x,y])=>[x-1,y]),'#a02a08',3);p.K(w,cr,1);}
  p.E(X+6,G-82+b,11,4,F);for(const [x,l] of [[-3,12],[6,18+p.s*3],[14,9]])p.L([[X+x,G-81+b,2.4],[X+x,G-81+l+b,1.8]],F);
  if(p.tele)for(const [x,y] of [[-10,-98],[4,-106],[20,-100],[30,-90],[-18,-88]])p.E(X+x,G+y,2.4,2.4,F);
  p.eye(X-33,G-33+b,11,12);p.eye(X-15,G-33+b,11,12);p.D(X-28,G-14+b,16,2,'#120c0c');if(p.tele)p.E(X-20,G-12+b,9,5,F);
  for(let i=0;i<4;i++)p.D(X+22+i*4,G-26+b,1,9,'#fff0a0');p.W([[X+19,G-20+b],[X+36,G-24+b]],'#fff0a0');},
 /* Lv80 동굴을 덮은 큰 버섯 */
 70(p){const X=HBB_X,G=HBB_G,S=['#2a2014','#8a7650','#b8a274','#dccb9c','#f8eecc'],C=['#0c1e2c','#1c5064','#2a7e8c','#48b4b0','#98ecd4'],Y=['#1a4a4a','#58c8b8','#98f0d8','#d0fff0','#ffffff'],b=p.c*1.5-p.r*4;
  for(const [x,h,r] of [[-38,18,9],[36,24,11],[47,11,6]]){p.L([[X+x,G-1,2.4],[X+x+p.s*.6,G-h,2]],S);p.P([[X+x-r,G-h+1],[X+x-r*.6,G-h-r*.7],[X+x+r*.4,G-h-r*.8],[X+x+r,G-h+1]],C);p.D(X+x-2,G-h-4,2,2,'#d0fff0');}
  for(const d of [-1,1]){p.E(X+d*13,G-4-Math.max(0,d*p.s)*2,9,5,S,{v:-.15});}
  p.P([[X-20,G-4],[X-18,G-26],[X-15,G-50+b],[X+15,G-50+b],[X+18,G-26],[X+21,G-4]],S).X('#8a7650',.04);
  p.L([[X-17,G-28,3.5],[X-29,G-22-p.r*18+p.s,3.5]],S);p.L([[X+18,G-28,3.5],[X+29,G-22-p.r*18-p.s,3.5]],S,{v:-.1});
  p.E(X,G-48+b,40,7,['#0c1e2c','#143c4c','#1c5064','#2a6a78','#3a8a90']);for(let i=-6;i<7;i++)p.W([[X+i*3,G-52+b],[X+i*6,G-43+b]],'#0f3040');
  p.P([[X-48,G-49+b],[X-45,G-63+b],[X-34,G-78+b],[X-16,G-89+b],[X+6,G-91+b],[X+26,G-83+b],[X+41,G-68+b],[X+48,G-50+b],[X+30,G-54+b],[X+10,G-51+b],[X-12,G-54+b],[X-30,G-51+b]],C);
  for(const [x,y,r] of [[-30,-65,6],[-9,-77,8],[15,-68,7],[33,-61,4],[-14,-60,3],[21,-81,3.5]])p.E(X+x,G+y+b,r,r*.8,Y);
  for(let i=0;i<5;i++)p.D(X-36+i*17,G-42+b+((i*7+p.fi*4)%22),2,2,'#98ecd4');
  p.eye(X-13,G-38+b*.5,8,9);p.eye(X+2,G-38+b*.5,8,9);p.E(X-3,G-20,p.tele?7:4,p.tele?6:2.5,['#2a2014','#4a1c1c','#6a2a28','#8a3a34','#b05048']);for(const x of [-17,11])p.D(X+x,G-26,4,2,'#e8a088');},
 /* Lv90 협곡을 가린 안개덩이: 소용돌이 구름 얼굴 */
 80(p){const X=HBB_X,G=HBB_G,A=['#3a4456','#6e7c94','#98a8bc','#c4d0de','#f4f8ff'],Dk=['#1c2230','#39435a','#505d78','#6e7c94','#98a8bc'],f=p.s*2;
  for(const [x,y,l] of [[-20,-12,-1],[2,-9,1],[22,-13,1]])p.L([[X+x,G+y-12,9],[X+x+l*4+f,G+y,5],[X+x+l*12+f,G+y+6,2]],Dk);
  for(const [x,y,r] of [[30,-40,16],[36,-58,12],[18,-68,17],[-6,-74,18],[-28,-62,15],[-34,-42,15],[-22,-28,15],[4,-24,18],[24,-26,14]])p.E(X+x+f*.4*(y%3?1:-1),G+y+p.c,r,r*.86,A);
  p.E(X-2,G-46+p.c,34,26,A,{noO:1,v:.04});
  p.W(Array.from({length:34},(_,i)=>{const t=i*.36,r=3+i*.5;return [X+22+Math.cos(t)*r,G-56+p.c+Math.sin(t)*r*.8];}),'#6e7c94');
  for(const [x,w] of [[-26,13],[-4,13]]){p.E(X+x+4,G-49+p.c,w*.55,8,['#1c2230','#1c2230','#222a3c','#2a3448','#39435a']);if(!p.bound)p.D(X+x+1,G-51+p.c,4,5,p.tele?'#ff7a3a':'#bfeaff').D(X+x+2,G-50+p.c,2,2,'#ffffff');}
  p.E(X-10,G-30+p.c,p.tele?14:9,p.tele?10:4,['#1c2230','#1c2230','#222a3c','#2a3448','#39435a']);
  for(const d of [-1,1]){const u=p.r*18;p.L([[X+d*38,G-38,7],[X+d*48,G-30-u+f*d,6],[X+d*52,G-18-u*1.6+f*d,7]],A,{v:d>0?-.1:0});for(let i=-1;i<2;i++)p.L([[X+d*52+i*4,G-15-u*1.6+f*d,2.6],[X+d*51+i*5,G-8-u*1.6+f*d,1.2]],A);}
  for(let i=0;i<4;i++)p.D(X-46+i*28+p.s*2,G-84+(i%2)*12,7,2,'#c4d0de');},
 /* Lv100 멈춘 큰 톱니: 외눈 톱니 기관 */
 90(p){const X=HBB_X,G=HBB_G,I=['#14141a','#3c4048','#5e646e','#8a929c','#c4ccd4'],U=['#200e04','#6a3414','#a05a22','#cc8440','#f0b878'],an=(p.fi*.13)+(p.tele?.2:0),cy=G-52+p.c*.8;
  const gear=(cx,cy,r,n,a,R,sk)=>{for(let i=0;i<n;i++){if(i===sk)continue;const t=a+i*2*Math.PI/n,c=Math.cos(t),s=Math.sin(t),w=r*.2;p.P([[cx+c*r*.86-s*w,cy+s*r*.86+c*w],[cx+c*r*1.24-s*w*.7,cy+s*r*1.24+c*w*.7],[cx+c*r*1.24+s*w*.7,cy+s*r*1.24-c*w*.7],[cx+c*r*.86+s*w,cy+s*r*.86-c*w]],R);}p.E(cx,cy,r,r,R);};
  for(const [x,h] of [[28,96],[37,86]]){p.B(X+x,G-h,6,40,U);p.B(X+x-1,G-h-3,8,4,I);const k=p.fi;p.E(X+x+3,G-h-9-k,3+k*.5,3,['#5a5a60','#8a8a92','#aaaab2','#cacad0','#ececf0'],{noO:1});}
  for(const d of [-1,1]){const st=p.s*d*3;p.L([[X+d*14,G-22,4.5],[X+d*20+st,G-12,3.5],[X+d*19+st,G-4,4]],I);p.B(X+d*19+st-9,G-6,17,5,U);}
  gear(X+34,G-34,12,8,-an*2,U);gear(X-2,cy,31,10,an,I,1);
  p.E(X-2,cy,25,25,I,{v:-.14});p.K(Array.from({length:40},(_,i)=>[X-2+Math.cos(i*.16)*21,cy+Math.sin(i*.16)*21]),'#3c4048');for(let i=0;i<8;i++)p.E(X-2+Math.cos(i*.785+.3)*21,cy+Math.sin(i*.785+.3)*21,1.8,1.8,U);
  p.K([[X+8,cy-24],[X+4,cy-14],[X+13,cy-8]],'#14141a',2);
  p.E(X-5,cy,15,p.bound?4:13,['#14141a','#d8d4c0','#ece8d8','#f8f6ec','#ffffff']);if(!p.bound){p.E(X-9,cy,7,8,p.tele?['#5a1404','#d8400c','#ff7a1c','#ffb83c','#fff0a0']:['#3a1804','#a05a10','#d08820','#f0b840','#ffe890']);p.D(X-11,cy-3,4,6,'#14141a').D(X-13,cy-5,2,2,'#ffffff');}
  p.P([[X-23,cy-15],[X+10,cy-19],[X+10,cy-14],[X-23,cy-9]],U);
  const u=p.r*22;p.L([[X-31,cy+4,4],[X-43,cy+10-u*.6,4],[X-46,cy+20-u*1.7,3.5]],I);p.P([[X-55,cy+30-u*1.9],[X-54,cy+19-u*1.9],[X-49,cy+24-u*1.9],[X-44,cy+24-u*1.9],[X-39,cy+18-u*1.9],[X-39,cy+31-u*1.9],[X-47,cy+35-u*1.9]],U);},
 /* Lv110 습지 바닥의 먹구름: 먹물을 흘리는 뇌운 */
 100(p){const X=HBB_X,G=HBB_G,K=['#04040c','#12142c','#1e2448','#323e70','#5a6ca8'],N=['#02020a','#080816','#10122a','#1c2244','#4a5a98'],b=p.c*1.5-p.r*3;
  p.E(X,G-3,38+p.s*2,3.5,N);p.E(X-40,G-2,6,2,N);
  for(const [x,l,q] of [[-29,24,0],[-17,34,1],[-4,28,2],[9,36,3],[21,27,0],[31,20,2]]){const e=(q+p.fi)%4;p.L([[X+x,G-44+b,5.5],[X+x+p.s*(q%2?1:-1),G-44+l*.6+b,3.4],[X+x+1,G-44+l+b+e,3]],N);p.D(X+x-1,G-44+l+b+e-2,1,3,'#5a6ca8');}
  for(const [x,y,r] of [[34,-54,14],[22,-68,16],[2,-78,19],[-20,-68,17],[-36,-54,14]])p.E(X+x,G+y+b,r,r*.85,K);p.E(X,G-52+b,43,14,K,{v:-.08});p.E(X-2,G-60+b,30,16,K,{noO:1});
  p.eye(X-26,G-62+b,11,10,'#e8ecff','#2a3a8a');p.eye(X-6,G-62+b,11,10,'#e8ecff','#2a3a8a');p.P([[X-28,G-67+b],[X-14,G-62+b],[X-14,G-65+b],[X-27,G-71+b]],N);p.P([[X+7,G-68+b],[X-7,G-62+b],[X-7,G-65+b],[X+5,G-72+b]],N);
  {const m=p.tele?8:4;p.E(X-10,G-45+b,14,m,N);for(let i=0;i<5;i++){p.P([[X-21+i*5,G-46-m*.55+b],[X-17+i*5,G-46-m*.55+b],[X-19+i*5,G-46-m*.55+4+b]],['#04040c','#c8d0ff','#e8ecff','#ffffff','#ffffff']);if(p.tele&&i<4)p.D(X-18+i*5,G-42+m*.4+b,2,3,'#e8ecff');}}
  if(p.tele||p.fi===2)for(const d of [-1,1])p.W([[X+d*38,G-44],[X+d*33,G-34],[X+d*40,G-32],[X+d*34,G-18]],p.tele?'#fff0a0':'#8a9cff',2);},
 /* Lv120 해구의 산호 거북 */
 110(p){const X=HBB_X,G=HBB_G,S=['#0a201e','#1c5448','#2e7e64','#58ac84','#a4dcae'],H=['#1a1420','#3c3450','#5a5078','#8478a4','#b8b0d4'],C=['#3a0c1c','#b02c44','#e0525c','#ff8c80','#ffd0bc'],Y=['#4a2a08','#c07820','#eca838','#ffd468','#fff4b8'],b=p.c*.8,q=p.leap?-4:0;
  for(const [x,i,v] of [[-16,0,-.2],[28,1,-.2]])p.L([[X+x,G-16,7],[X+x+p.s*(i?-3:3),G-5+q,6]],S,{v});
  p.L([[X+38,G-16,4],[X+49,G-10+p.s,1.4]],S);
  const co=(x,y,R,n,s)=>{p.L([[x,y,3],[x+n*2,y-12*s,2.6],[x+n*5,y-22*s,2]],R);p.L([[x+n*1.4,y-8*s,2.2],[x-n*6,y-17*s,1.8]],R);p.L([[x+n*3,y-14*s,2],[x+n*11,y-19*s,1.7]],R);};
  co(X+24,G-50+b,C,1,.9);co(X-10,G-56+b,C,-1,1);co(X+8,G-60+b,Y,1,1.2);co(X-1,G-58+b,C,-.5,1.5);
  p.P([[X-31,G-18+b],[X-29,G-34+b],[X-18,G-50+b],[X,G-59+b],[X+18,G-57+b],[X+34,G-44+b],[X+42,G-26+b],[X+42,G-17+b]],H);
  for(const w of [[[X-18,G-49],[X-9,G-37],[X-14,G-18]],[[X-9,G-37],[X+13,G-39],[X+18,G-56]],[[X+13,G-39],[X+18,G-18]],[[X+13,G-39],[X+30,G-32],[X+42,G-34]]])p.K(w.map(([x,y])=>[x,y+b]),'#1a1420',2);
  p.E(X-20,G-29+b,4,3,Y);p.E(X+26,G-24+b,4,4,C);p.E(X+3,G-29+b,3,3,Y);p.L([[X-32,G-17+b,3.2],[X+5,G-14+b,3.6],[X+43,G-17+b,3]],['#1a1420','#8a7a4c','#b8a468','#dccc90','#fff4c8']);
  for(const [x,i] of [[-22,1],[20,0]]){p.L([[X+x,G-14,8],[X+x+p.s*(i?-3:3),G-5+q,7]],S);for(let k=-1;k<2;k++)p.D(X+x+p.s*(i?-3:3)+k*4-2,G-3+q,2,2,'#f4ecc8');}
  const hy=G-30-p.r*5+p.s;p.L([[X-28,G-20+b,8],[X-38,hy+3,8]],S);p.E(X-43,hy,12,10,S);p.P([[X-52,hy-2],[X-58,hy+5],[X-50,hy+(p.tele?6:8)],[X-42,hy+5]],Y);if(p.tele)p.P([[X-50,hy+9],[X-55,hy+14],[X-42,hy+12]],Y);p.eye(X-48,hy-5,6,6);p.D(X-40,hy+3,3,2,'#ff8c80');},
 /* Lv130 재를 두른 들개왕: 머리를 낮춘 숯 늑대, 불씨 갈기와 연기 */
 120(p){const X=HBB_X,G=HBB_G,K=['#0a0808','#221c1c','#383030','#544a48','#7c706c'],A=['#2a2626','#6a6260','#8e8682','#b4aca8','#dcd6d0'],F=['#5a1404','#d8400c','#ff7a1c','#ffb83c','#fff0a0'],h=p.s-p.r*3;
  p.L([[X+32,G-34,5],[X+44,G-32+p.s,6],[X+52,G-22+p.s*2,4],[X+56,G-14+p.s*2,1.4]],A);for(let i=0;i<3;i++)p.D(X+44+i*5,G-44+((i*5+p.fi*3)%11),2,2,i%2?'#ff7a1c':'#ffb83c');
  hbbLegs(p,[[X-14,1],[X+26,1]],G-24,K,20,5.5);p.P([[X-24,G-20],[X-22,G-40],[X-8,G-50],[X+10,G-42],[X+30,G-42],[X+40,G-32],[X+36,G-20],[X+10,G-16]],K).X('#ff7a1c',.02);
  p.K([[X+2,G-20],[X+8,G-28],[X+4,G-34],[X+14,G-40]],'#ff7a1c');p.K([[X+22,G-20],[X+26,G-30],[X+34,G-34]],'#ff7a1c');
  hbbLegs(p,[[X-22,0],[X+30,0]],G-24,K,20,6.5);
  for(let i=0;i<8;i++){const x=X+22-i*6.4,l=13+(i%3)*5+(p.fi+i)%3*2;p.P([[x-5,G-40-Math.min(i,4)],[x+6+l*.4,G-44-l-Math.min(i,4)],[x+6,G-40-Math.min(i,4)]],i%2?F:A);}
  p.P([[X-10,G-52],[X+6,G-44],[X+2,G-26],[X-12,G-16],[X-28,G-20],[X-34,G-36+h]],A).X('#6a6260',.12);
  p.E(X-34,G-34+h,13,11,K);p.P([[X-40,G-38+h],[X-57,G-30+h],[X-56,G-25+h],[X-40,G-24+h]],K);p.D(X-58,G-31+h,3,3,'#0a0808');
  p.P([[X-40,G-24+h],[X-55,G-22+h],[X-50,G-14+h+(p.tele?3:-1)],[X-36,G-18+h]],p.tele?F:['#0a0808','#4a1008','#6a1a0c','#8a2810','#c04018']);for(let i=0;i<4;i++)p.D(X-54+i*4,G-25+h,2,4,'#f4ece0');
  p.P([[X-36,G-42+h],[X-26,G-58+h],[X-24,G-42+h]],K);p.P([[X-28,G-42+h],[X-14,G-54+h],[X-18,G-38+h]],K,{v:-.1});p.glow(X-44,G-38+h,7,4,'#ff7a1c','#fff0a0');},
 /* Lv140 다리를 끊은 구름 사슬: 쇠사슬 몸의 구름 용 */
 130(p){const X=HBB_X,G=HBB_G,C=['#3a4870','#7c8cb8','#a8b8dc','#d4e0f4','#ffffff'],I=['#14161e','#484e5c','#707888','#a0a8b8','#dce4ee'],Y=['#4a2a08','#a87420','#dca43c','#fcd068','#fff4b8'];
  /* 꼬리(오른쪽 아래)에서 목(왼쪽 위)까지 S 자로 이어지는 고리: 둥근 고리와 옆으로 선 고리를 번갈아 */
  const mid=[[47,-13],[34,-8],[20,-13],[14,-26],[22,-38],[17,-50],[3,-56],[-12,-55],[-24,-56]],pt=t=>{const k=Math.max(0,Math.min(mid.length-1.001,t)),n=Math.floor(k),f=k-n,[ax,ay]=mid[n],[bx,by]=mid[n+1];return [X+ax+(bx-ax)*f,G+ay+(by-ay)*f+Math.sin(t*1.2+p.fi*Math.PI/2)*2];};
  {const [x,y]=pt(0);p.P([[x-3,y-4],[x+7,y-15+p.s*2],[x+6,y-4],[x+13,y+1+p.s],[x+4,y+5],[x-3,y+4]],C);}
  const N=13;for(const pass of [0,1])for(let i=0;i<N;i++){if(i%2!==pass)continue;const t=i*7.9/(N-1),[x,y]=pt(t),[nx,ny]=pt(t+.35),[qx,qy]=pt(t-.35),a=Math.atan2(ny-qy,nx-qx);
    if(pass)p.L([[x-Math.cos(a)*5,y-Math.sin(a)*5,2.4],[x+Math.cos(a)*5,y+Math.sin(a)*5,2.4]],I,{v:.12});else{p.E(x,y,8,6,I,{rot:a});for(const k of HBB.hole(x,y,a))p.set(k[0],k[1],'#14161e');}}
  for(const t of [1.6,3.9,6]){const [x,y]=pt(t);for(const [a,b,r] of [[-6,2,5],[6,2,5.5],[0,-3,6.5]])p.E(x+a,y+b,r,r*.78,C);}
  const hx=X-34,hy=G-58+p.c*2-p.r*6;for(const [x,y,r] of [[16,2,11],[10,-11,10],[20,-8,8],[8,11,9]])p.E(hx+x,hy+y,r,r*.85,C);
  p.L([[hx+7,hy-13,2.6],[hx+15,hy-25,2.2],[hx+25,hy-30,1.2]],Y);p.L([[hx,hy-13,2.6],[hx+3,hy-26,2.2],[hx+11,hy-35,1.2]],Y);
  p.E(hx,hy,15,13,C);p.P([[hx-8,hy-5],[hx-24,hy+1],[hx-25,hy+7],[hx-6,hy+9]],C);p.P([[hx-6,hy+9],[hx-21,hy+10],[hx-17,hy+14+p.r*6],[hx-2,hy+12+p.r*3]],p.tele?['#3a4870','#7a2030','#a03040','#c04050','#e06070']:C,{v:-.15});
  for(let i=0;i<3;i++)p.D(hx-21+i*5,hy+8,2,3,'#ffffff');p.D(hx-24,hy+2,2,2,'#3a4870');p.L([[hx-16,hy+8,1.2],[hx-22,hy+19+p.s,1],[hx-17,hy+27+p.s,.8]],Y);p.eye(hx-9,hy-6,7,7,'#fff8d0','#2a3a8a');p.W([[hx-12,hy-9],[hx-1,hy-7]],'#3a4870',2);
  /* 끊긴 고리 */for(const [x,y,q] of [[38,-66,.8],[47,-76,-.5]]){p.E(X+x,G+y+p.s,7,5,I,{rot:q});for(const k of HBB.hole(X+x,G+y+p.s,q))p.set(k[0],k[1],'#14161e');}},
 /* Lv150 별을 삼킨 모래 들개: 귀 큰 사막 자칼, 배 속에 밤하늘 */
 140(p){const X=HBB_X,G=HBB_G,S=['#3a2410','#a07436','#cc9e54','#ecc880','#fff0c0'],N=['#0c0a24','#161440','#24206a','#3c3498','#6a5cd0'],h=p.c-p.r*5;
  p.L([[X+26,G-42,4],[X+40,G-46,5],[X+48,G-60+p.s,6],[X+42,G-74+p.s,5],[X+32,G-74+p.s,3],[X+31,G-67+p.s,1.6]],S);p.E(X+31,G-66+p.s,3,3,['#4a3a08','#ffd84a','#ffe88a','#fff8d0','#ffffff']);
  hbbLegs(p,[[X-14,1],[X+22,1]],G-34,S,30,4.5);p.P([[X-24,G-34],[X-22,G-54],[X-6,G-54],[X+14,G-50],[X+30,G-48],[X+32,G-34],[X+18,G-32],[X,G-24],[X-16,G-24]],S).X('#a07436',.05);
  hbbLegs(p,[[X-20,0],[X+26,0]],G-34,S,30,5);
  p.E(X-1,G-36,18,10,N,{rot:-.08});const tw=p.fi;[[-12,-38],[-4,-42],[5,-39],[10,-34],[-6,-31],[2,-33],[12,-40],[-10,-33]].forEach(([x,y],i)=>p.D(X+x,G+y,(i+tw)%4?1:2,(i+tw)%4?1:2,i%3?'#ffffff':'#ffe88a'));p.D(X-1,G-39,1,5,'#ffe88a').D(X-3,G-37,5,1,'#ffe88a');
  p.P([[X-32,G-66+h],[X-16,G-62+h],[X-8,G-48],[X-14,G-32],[X-26,G-36]],S);
  p.P([[X-32,G-72+h],[X-36,G-102+h],[X-20,G-78+h]],S);p.P([[X-31,G-76+h],[X-33,G-94+h],[X-25,G-79+h]],['#7a3a2a','#a85a48','#c87a60','#e09a7c','#f0b89a'],{noO:1});p.P([[X-23,G-72+h],[X-8,G-98+h],[X-12,G-68+h]],S,{v:-.1});
  p.E(X-28,G-68+h,12,10,S);p.P([[X-34,G-73+h],[X-55,G-63+h],[X-54,G-59+h],[X-32,G-59+h]],S);p.D(X-57,G-64+h,3,3,'#3a2410');if(p.tele)p.P([[X-33,G-58+h],[X-49,G-57+h],[X-44,G-50+h],[X-31,G-53+h]],N);p.W([[X-53,G-59+h],[X-38,G-58+h]],'#3a2410');
  p.glow(X-38,G-71+h,6,4,'#5a48d8','#fff8d0');p.D(X-39,G-73+h,8,1,'#3a2410');p.D(X-28,G-77+h,1,5,'#ffe88a').D(X-30,G-75+h,5,1,'#ffe88a');
  for(const [x,y] of [[-20,-52],[-17,-46],[-22,-46]])p.D(X+x,G+y,2,2,'#4a3cb0');},
 /* Lv160 호수에 비친 얼음 왕: 얼음 망토 왕, 거울 방패와 고드름 창 */
 150(p){const X=HBB_X,G=HBB_G,I=['#123050','#2f6ea6','#5aa6d8','#a0d8f4','#f0fcff'],Dk=['#0c1e3a','#1a3c68','#28588e','#3f7ab2','#74aede'],S=['#1e2c44','#8094b0','#b0c2d6','#dce8f2','#ffffff'],b=p.c,u=p.r*13;
  p.P([[X-22,G-68+b],[X+22,G-68+b],[X+34,G-30],[X+40+p.s*2,G],[X+28+p.s,G-5],[X+20,G],[X+10,G-5],[X-2,G],[X-12,G-5],[X-22,G],[X-34+p.s*2,G-3],[X-29,G-32]],Dk);p.K([[X+18,G-60],[X+24,G-30],[X+30,G-4]],'#74aede');p.K([[X-19,G-56],[X-22,G-30],[X-25,G-5]],'#74aede');
  p.P([[X-15,G-64+b],[X+13,G-64+b],[X+17,G-34],[X+20+p.s,G-2],[X+8+p.s*2,G-6],[X-2+p.s*2,G-1],[X-12+p.s*2,G-6],[X-20+p.s,G-2],[X-17,G-34]],I);p.K([[X-2,G-60],[X-6,G-40],[X-1,G-22],[X-4,G-4]],'#f0fcff');p.K([[X+10,G-46],[X+6,G-26],[X+12,G-8]],'#2f6ea6');p.B(X-17,G-40,35,4,S);p.E(X-1,G-38,4,4,['#0c1e3a','#2a90e0','#5ab8f8','#a8e4ff','#ffffff']);
  for(const d of [-1,1]){p.P([[X+d*13,G-60+b],[X+d*31,G-62+b],[X+d*37,G-76+b],[X+d*26,G-70+b],[X+d*22,G-82+b],[X+d*14,G-70+b]],I,{v:d>0?-.1:.05});}
  p.L([[X+22,G-60+b,5],[X+34,G-46-u*.5,4.5],[X+38,G-42-u,4]],Dk);p.L([[X+40,G-4-u,1.6],[X+38,G-84-u*.6,1.6]],S);p.P([[X+31,G-82-u*.6],[X+38,G-104-u*.2],[X+45,G-82-u*.6],[X+38,G-76-u*.6]],I);p.E(X+39,G-43-u,4,4,S);
  p.E(X-1,G-76+b,12,13,S);p.P([[X-13,G-73+b],[X+10,G-73+b],[X+6,G-56+b],[X+1,G-48+b],[X-4,G-54+b],[X-8,G-49+b]],I,{v:.1});
  p.P([[X-15,G-83+b],[X-18,G-98+b],[X-9,G-91+b],[X-6,G-106+b],[X,G-93+b],[X+6,G-105+b],[X+8,G-91+b],[X+16,G-97+b],[X+13,G-82+b]],I);p.D(X-7,G-90+b,3,4,'#2a90e0').D(X+3,G-90+b,3,4,'#2a90e0');
  p.glow(X-10,G-79+b,5,4,'#1a78d0','#c8f4ff');p.glow(X+1,G-79+b,5,4,'#1a78d0','#c8f4ff');
  p.L([[X-22,G-58+b,5],[X-32,G-46-u*.3,4.5]],Dk);p.E(X-38,G-42-u*.5,14,20,S);p.E(X-38,G-42-u*.5,10.5,16,p.tele?['#1a78d0','#8ad8ff','#c0f0ff','#ffffff','#ffffff']:['#123050','#3f86c0','#74bce4','#b4e4f8','#ffffff'],{d:.02});p.K([[X-46,G-34-u*.5],[X-32,G-52-u*.5]],'#ffffff',2);p.K([[X-42,G-29-u*.5],[X-30,G-42-u*.5]],'#ffffff');p.P([[X-42,G-61-u*.5],[X-38,G-70-u*.5],[X-34,G-61-u*.5]],I);},
 /* Lv170 잠든 뼈 고래: 갈비뼈가 드러난 고래 뼈대 */
 160(p){const X=HBB_X,G=HBB_G,B=['#2c2824','#8a8070','#b8ae98','#e0d8c4','#fffcf0'],Dk=['#1a1816','#5a5248','#7c7264','#9c927e','#beb49e'],V=['#0a1a2a','#1a4a6a','#2a7a9a','#5ac0d8','#c8f8ff'],b=p.c*1.6,sp=t=>[X-6+t*52,G-60+b+Math.sin(t*2.4)*5+(t>.6?-(t-.6)*30:0)+p.s*t*3];
  for(let i=0;i<6;i++){const t=.02+i*.13,[x,y]=sp(t),l=34-i*4.4;p.L([[x+4,y,2.2],[x+11,y+l*.5,2],[x+6,y+l,1.4]],Dk);}
  p.E(X+14,G-46+b,12,8,V,{noO:1});p.X('#5ac0d8',.12);if(p.tele)p.E(X+12,G-46+b,8,6,['#ffffff','#5ac0d8','#a0ecf8','#e0ffff','#ffffff'],{noO:1});
  for(let i=0;i<6;i++){const t=.02+i*.13,[x,y]=sp(t),l=36-i*4.6;p.L([[x-1,y,2.6],[x+5,y+l*.5,2.4],[x-3,y+l,1.5]],B);}
  for(let i=0;i<10;i++){const [x,y]=sp(i*.107);p.E(x,y,5-i*.28,4.4-i*.24,B);p.P([[x-2,y-3],[x+2,y-10+i*.6],[x+3,y-3]],B);}
  {const [x,y]=sp(1.04);p.P([[x-2,y-2],[x+3,y-19+p.s*2],[x+11,y-23+p.s*2],[x+8,y-8],[x+14,y+1+p.s],[x+5,y+4]],B);}
  /* 머리뼈 · 아래턱 */const j=p.tele?11:p.bound?0:3+p.s;p.P([[X-8,G-38+b],[X-22,G-31+b+j],[X-46,G-30+b+j],[X-57,G-37+b+j],[X-46,G-36+b+j],[X-24,G-39+b+j],[X-8,G-48+b]],Dk,{v:.12});
  for(let i=0;i<6;i++)p.D(X-50+i*6,G-41+b+j,2,4,'#fffcf0');
  p.P([[X+2,G-52+b],[X-2,G-70+b],[X-14,G-79+b],[X-28,G-76+b],[X-44,G-62+b],[X-60,G-50+b],[X-58,G-45+b],[X-36,G-46+b],[X-16,G-42+b],[X-2,G-42+b]],B).X('#b8ae98',.05);
  p.K([[X-18,G-78+b],[X-14,G-68+b],[X-20,G-60+b]],'#8a8070');p.K([[X-54,G-51+b],[X-36,G-58+b],[X-28,G-68+b]],'#8a8070');for(let i=0;i<6;i++)p.D(X-51+i*6,G-46+b,2,5,'#fffcf0');
  p.E(X-17,G-57+b,8,7,['#1a1816','#0a1018','#0e1620','#122030','#1a3040']);if(p.bound)p.D(X-22,G-55+b,9,1,'#5ac0d8');else p.glow(X-21,G-60+b,6,6,'#2a9ac0','#c8f8ff');
  p.L([[X-2,G-40+b,3],[X+2,G-25+b+p.s*2,2.6]],B);for(let i=-1;i<2;i++)p.L([[X+2,G-25+b+p.s*2,1.8],[X+i*7+6,G-9+b+p.s*3,1.2]],B);
  p.L([[X-30,G-77+b,1],[X-32,G-87+b-p.fi,1.6]],V,{noO:1});p.D(X-37,G-92+b-p.fi,3,2,'#5ac0d8').D(X-29,G-93+b-p.fi,3,2,'#c8f8ff');},
 /* Lv180 값을 매기는 그림자: 두건 쓴 상인, 천칭과 금화 */
 170(p){const X=HBB_X,G=HBB_G,V=['#0a0412','#241434','#3a2254','#58387a','#8a60ac'],Dk=['#04020a','#0c0616','#160c26','#22143a','#301e50'],Y=['#3a2208','#a06a1a','#dca030','#ffd45c','#fff6b8'],b=p.c,u=p.r*10;
  p.P([[X-20,G-66+b],[X+18,G-66+b],[X+30,G-34],[X+42,G-4+p.s],[X+32,G-7],[X+26,G],[X+14,G-6],[X+4,G],[X-8,G-6],[X-18,G],[X-26,G-7],[X-38,G-2-p.s],[X-29,G-34]],V).X('#241434',.05);
  p.P([[X-8,G-62+b],[X+6,G-62+b],[X+12,G-6],[X+4,G-2],[X-8,G-7],[X-14,G-6]],Dk);p.K([[X-1,G-60],[X,G-8]],'#58387a');
  for(let i=0;i<3;i++)p.E(X-2,G-48+i*12,2.4,2.4,Y);p.L([[X-22,G-34,1.4],[X-4,G-29,1.4],[X+20,G-34,1.4]],Y);p.E(X+16,G-26,7,8,['#1c1006','#5a3a1c','#7e5630','#a47a48','#c8a068']);p.D(X+12,G-34,8,2,'#ffd45c');
  p.P([[X-24,G-64+b],[X-22,G-84+b],[X-10,G-97+b],[X+4,G-100+b],[X+20,G-94+b],[X+15,G-86+b],[X+20,G-68+b],[X+10,G-60+b],[X-14,G-59+b]],V);p.E(X-5,G-76+b,13,13,Dk,{d:0});
  p.glow(X-14,G-79+b,6,4,'#ffc83c','#fff6b8');p.glow(X-1,G-79+b,6,4,'#ffc83c','#fff6b8');p.W(p.tele?[[X-13,G-70+b],[X-9,G-67+b],[X-1,G-67+b],[X+4,G-70+b]]:[[X-11,G-69+b],[X-7,G-68+b],[X+1,G-70+b]],'#ffc83c',p.tele?2:1);
  /* 천칭 */const tl=p.tele?9:p.s*2,bx=X-38,by=G-72-u;p.L([[X-21,G-58+b,5],[X-32,G-54-u*.5,4.5],[X-38,G-60-u,4]],V);p.L([[bx,by+16,1.5],[bx,by-6,1.5]],Y);p.L([[bx-16,by-4+tl,1.3],[bx,by-6,1.8],[bx+16,by-4-tl,1.3]],Y);p.E(bx,by-9,3,3,Y);
  for(const d of [-1,1]){const x=bx+d*16,y=by-4-d*tl;p.W([[x,y],[x-5,y+13]],'#dca030');p.W([[x,y],[x+5,y+13]],'#dca030');p.P([[x-8,y+13],[x+8,y+13],[x+4,y+18],[x-4,y+18]],Y);if(d<0){p.E(x,y+10,4,3,Dk);p.D(x-2,y+9,1,1,'#ffc83c').D(x+1,y+9,1,1,'#ffc83c');}else p.E(x,y+10,3,2.5,Y);}
  p.L([[X+20,G-58+b,5],[X+34,G-46+p.s,4.5],[X+41,G-54+p.s-u,3.5]],V);p.E(X+43,G-58+p.s-u,4,3.4,Dk);[[0,0],[1,1],[2,0]].forEach(([k],i)=>{const y=G-68-u-((p.fi+i*1.3)%4)*4;p.E(X+38+i*5,y-i*3,2.6,p.fi%2===i%2?2.6:1.4,Y);});},
 /* Lv190 끝없는 서고의 사서: 펼친 책이 머리인 긴 옷의 사서 */
 180(p){const X=HBB_X,G=HBB_G,V=['#1a0a0c','#4c1a20','#742a2e','#a04440','#cc7460'],W=['#3a2c1c','#c4b088','#e0d0a8','#f4e8cc','#fffaf0'],Br=['#1c1006','#4e3218','#744e28','#a07440','#d0a468'],Y=['#3a2208','#a06a1a','#dca030','#ffd45c','#fff6b8'],b=p.c*1.4,u=p.r*12;
  /* 책 더미 */const st=[['#1e3a5a',20],['#5a1e2a',24],['#2a5a3a',19],['#6a4a1a',22]];st.forEach(([c,w],i)=>{const y=G-7-i*7,x=X+20+(i%2)*4;p.B(x,y,w,6,[ '#120c08',c,c,c,'#e8d8b0'],{v:-.1,d:0});p.D(x+w-3,y+1,2,4,'#f4e8cc');});
  p.P([[X-14,G-62],[X+10,G-62],[X+17,G-34],[X+24,G],[X+12,G-3],[X,G],[X-12,G-3],[X-25,G],[X-20,G-32]],V);p.P([[X-7,G-60],[X+3,G-60],[X+5,G-2],[X-9,G-2]],Br);for(let i=0;i<5;i++)p.D(X-5,G-54+i*11,7,2,'#ffd45c');p.K([[X-1,G-60],[X-1,G-2]],'#1c1006');
  p.P([[X-20,G-58],[X-2,G-67],[X+17,G-58],[X+12,G-51],[X-2,G-56],[X-15,G-51]],Y);
  p.L([[X-2,G-64,3],[X-2,G-70+b,3]],W);
  /* 머리 = 펼친 책 */const hy=G-84+b,o=p.tele?5:0;p.P([[X-33,hy-15-o],[X-2,hy-10],[X+29,hy-15-o],[X+29,hy+14-o],[X-2,hy+19],[X-33,hy+14-o]],Br);p.P([[X-30,hy-17-o],[X-15,hy-18-o*.6],[X-2,hy-11],[X-2,hy+15],[X-15,hy+9-o*.6],[X-30,hy+11-o]],W);p.P([[X-1,hy-11],[X+12,hy-18-o*.6],[X+26,hy-17-o],[X+26,hy+11-o],[X+12,hy+9-o*.6],[X-1,hy+15]],W,{v:-.08});
  for(let i=0;i<2;i++)for(const x of [-27,3])p.W([[X+x,hy-13+i*3],[X+x+20-i*5,hy-12+i*3]],'#a08a60');for(const x of [-25,5])p.W([[X+x,hy+7],[X+x+14,hy+7]],'#a08a60');
  for(const x of [-23,6]){p.E(X+x+6,hy-1,8,7,Y);p.E(X+x+6,hy-1,6,5,['#1c1006','#f4f8ff','#f4f8ff','#ffffff','#ffffff']);p.eye(X+x+3,hy-3,5,5);}p.D(X-9,hy-2,7,1,'#a06a1a');
  p.D(X-2,hy+17,2,13,'#c83a3a').D(X-3,hy+28,4,3,'#c83a3a');
  p.L([[X-14,G-56,5],[X-28,G-46-u*.5+p.s,4.5],[X-37,G-54-u+p.s,4]],V);p.E(X-39,G-57-u+p.s,3.6,3.6,W);p.L([[X-38,G-50-u+p.s,1],[X-45,G-68-u+p.s,1]],W);p.P([[X-42,G-60-u+p.s],[X-55,G-78-u+p.s],[X-47,G-81-u+p.s],[X-41,G-72-u+p.s]],['#101c30','#2a4a7a','#4470a8','#78a4d4','#c0dcf4']);
  p.L([[X+13,G-56,5],[X+24,G-44,4.5],[X+28,G-38,4]],V);p.E(X+29,G-36,3.6,3.6,W);
  for(let i=0;i<3;i++){const y=G-88+i*17+Math.sin(p.fi*1.57+i*2)*3,x=X+38+(i%2)*9;p.P([[x-5,y-3],[x+4,y-6],[x+6,y+4],[x-3,y+7]],W);p.W([[x-2,y],[x+3,y-2]],'#a08a60');}},
 /* Lv200 정원을 멈춘 시계지기: 덩굴 감긴 괘종시계 골렘 */
 190(p){const X=HBB_X,G=HBB_G,B=['#1a0e06','#4c2c14','#744822','#a06c38','#d09c5c'],Y=['#3a2208','#a06a1a','#dca030','#ffd45c','#fff6b8'],V=['#0c2008','#245a1c','#3c8a2c','#68ba48','#b8ec84'],W=['#3a3020','#d8ccac','#ece2c8','#faf4e4','#ffffff'],b=p.c*.7,u=p.r*20;
  for(const d of [-1,1]){const st=p.s*d*3;p.L([[X+d*12,G-18,5],[X+d*14+st,G-6,4.5]],B);p.B(X+d*14+st-10,G-6,19,6,B);}
  p.P([[X-19,G-14+b],[X-18,G-58+b],[X+18,G-58+b],[X+19,G-14+b],[X+24,G-8+b],[X-24,G-8+b]],B);p.P([[X-12,G-18+b],[X-12,G-53+b],[X+12,G-53+b],[X+12,G-18+b]],['#d09c5c','#0e0a14','#18122a','#221a3c','#322858'],{d:0});
  const pw=p.bound?0:p.s*6;p.L([[X,G-53+b,1],[X+pw,G-30+b,1]],Y);p.E(X+pw,G-28+b,6,6,Y);
  p.P([[X-27,G-58+b],[X-27,G-91+b],[X-15,G-101+b],[X,G-106+b],[X+15,G-101+b],[X+27,G-91+b],[X+27,G-58+b]],B);p.E(X,G-107+b,4,4,Y);for(const x of [-25,25])p.E(X+x,G-94+b,3,3,Y);
  p.E(X-1,G-77+b,20,19,Y);p.E(X-1,G-77+b,17,16,W,{d:.03});for(let i=0;i<12;i++){const a=i*Math.PI/6;p.D(X-2+Math.cos(a)*14,G-78+b+Math.sin(a)*13,2,i%3?1:3,'#3a3020');}
  p.eye(X-12,G-82+b,7,7);p.eye(X+3,G-82+b,7,7);/* 시곗바늘 수염 */const ha=p.tele?[-.5,.5]:[.18,-.12];p.W([[X-1,G-71+b],[X-12,G-71+b+ha[0]*16]],'#3a2208',2);p.W([[X,G-71+b],[X+9,G-71+b+ha[1]*16]],'#3a2208',2);p.E(X-1,G-71+b,2.4,2.4,Y);
  for(const [d,w] of [[1,3],[-1,3]]){const y1=G-40-u*.7+p.s*d,y2=G-26-u*1.8+p.s*d;p.L([[X+d*24,G-56+b,5],[X+d*37,y1,4],[X+d*41,y2,4]],B,{v:d>0?-.1:0});if(d<0)p.P([[X-44,y2-2],[X-38,y2-2],[X-37,y2+15],[X-41,y2+26],[X-46,y2+15]],Y);else{p.E(X+42,y2+5,7,7,Y);p.E(X+42,y2+5,4,4,B);}}
  p.L([[X-20,G-10,2],[X-14,G-26,2],[X-21,G-42,2],[X-18,G-58,1.8],[X-29,G-68,1.6],[X-27,G-84,1.2]].map(([x,y,r])=>[x,y+b,r]),V);p.L([[X+22,G-12+b,1.8],[X+15,G-24+b,1.8],[X+20,G-36+b,1.4]],V);
  for(const [x,y] of [[-12,-22],[-23,-36],[-15,-48],[-32,-64],[-23,-76],[-30,-88],[12,-28],[23,-20],[22,-40]])p.E(X+x,G+y+b,3.4,2.2,V,{rot:x%2?.6:-.6});for(const [x,y] of [[-24,-54],[-31,-79],[17,-16]]){p.E(X+x,G+y+b,3.2,3.2,['#5a1a3a','#d85a90','#f088b0','#ffb8d0','#ffe8f0']);p.D(X+x,G+y+b,1,1,'#ffd45c');}},
 /* Lv210 공허를 쥔 산호초: 공허 구슬을 움켜쥔 산호 손 */
 200(p){const X=HBB_X,G=HBB_G,R=['#180828','#44186a','#702c98','#a454c4','#e09cf0'],K=['#0a0616','#20143c','#342258','#4e3880','#7c62b4'],T=['#062028','#126a74','#24a0a0','#60d8c8','#c8fff0'],b=p.c*1.5-p.r*3,cl=p.r*5;
  p.P([[X-42,G],[X-36,G-10],[X-22,G-18],[X+2,G-22],[X+24,G-18],[X+37,G-9],[X+44,G]],K).X('#7c62b4',.05);
  for(const [x,h,n] of [[-34,20,-1],[34,24,1]]){p.L([[X+x,G-6,3],[X+x+n*3,G-h,2.4],[X+x+n*8+p.s,G-h-10,1.8]],T);p.L([[X+x+n*2,G-h*.7,2],[X+x-n*5,G-h-3,1.6]],T);}
  for(const [x,y] of [[-24,-6],[8,-7],[25,-5]]){p.E(X+x,G+y,4,3,T);p.D(X+x-1,G+y-1,2,2,'#062028');}
  /* 뒤 손가락 */for(const [x,mx,my,tx,ty] of [[-10,-32,-68,-16+cl,-99],[12,30,-72,13-cl,-101]])p.L([[X+x,G-22,7],[X+mx,G+my*.72,6],[X+mx*1.05,G+my-6,5],[X+tx,G+ty,2.6]],K);
  /* 공허 구슬 */p.E(X-1,G-60+b,23,22,['#e09cf0','#04020c','#080416','#100828','#1c0e40'],{d:.06});p.W(Array.from({length:44},(_,i)=>{const t=i*.3+p.fi*.4,r=i*.43;return [X-1+Math.cos(t)*r,G-60+b+Math.sin(t)*r*.9];}),'#5a2a90');[[-12,-70],[10,-72],[14,-54],[-14,-52],[2,-76],[4,-46]].forEach(([x,y],i)=>p.D(X+x,G+y+b,(i+p.fi)%3?1:2,(i+p.fi)%3?1:2,'#e8d8ff'));
  if(p.bound)p.D(X-13,G-59+b,20,2,'#e09cf0');else{p.E(X-4,G-60+b,13,9,['#2a0a44','#e8d0ff','#f4e8ff','#ffffff','#ffffff']);p.E(X-8,G-60+b,6,7,p.tele?['#5a1404','#d8400c','#ff7a1c','#ffb83c','#fff0a0']:T);p.D(X-9,G-65+b,3,10,'#0a0616').D(X-12,G-64+b,2,2,'#ffffff');}
  /* 앞 손가락 */for(const [x,mx,my,tx,ty] of [[-20,-41,-36,-29+cl,-72],[-4,-12,-32,-8,-43],[14,20,-32,17,-46],[24,42,-38,31-cl,-76]]){p.L([[X+x,G-13,7.5],[X+mx,G+my,6],[X+(mx+tx)/2+Math.sign(mx)*4,G+(my+ty)/2,4.6],[X+tx,G+ty+p.s*.6,2.4]],R).X('#e09cf0',.05);p.L([[X+mx,G+my,2.4],[X+mx*1.24,G+my-9,1.8]],R);p.D(X+mx-1,G+my-1,2,2,'#c8fff0');}},
 /* Lv220 첫 빛을 지키던 거인: 가슴에 빛을 품은 돌 거인, 부러진 기둥 */
 210(p){const X=HBB_X,G=HBB_G,S=['#241c12','#665640','#8e7c5e','#b8a682','#e4d8b8'],Dk=['#1a140c','#483c2c','#665640','#847254','#a89470'],Y=['#6a3c08','#f0a020','#ffc84a','#ffe894','#ffffff'],M=['#142008','#3c5a1c','#5a8230','#84ac4c','#b8d87c'],b=p.c,u=p.r*24;
  p.L([[X+30,G-68+b,9],[X+42,G-50+p.s,8],[X+41,G-34-u*.3+p.s,8]],Dk);p.E(X+41,G-26-u*.3+p.s,9,8,Dk);
  for(const d of [1,-1]){const st=p.s*d*3,R=d>0?Dk:S;p.P([[X+d*12-9,G-32],[X+d*12+9,G-32],[X+d*15+10+st,G-4],[X+d*15-10+st,G-4]],R);p.B(X+d*15-12+st,G-7,23,7,R);}
  p.P([[X-18,G-28+b],[X-34,G-58+b],[X-37,G-76+b],[X-22,G-86+b],[X+20,G-86+b],[X+37,G-76+b],[X+33,G-56+b],[X+18,G-28+b]],S).X('#8e7c5e',.06);
  p.K([[X-30,G-60+b],[X-14,G-54+b],[X-10,G-42+b],[X-14,G-29+b]],'#241c12');p.K([[X+30,G-62+b],[X+15,G-55+b],[X+11,G-40+b],[X+14,G-29+b]],'#241c12');
  p.E(X-1,G-60+b,12,12,Dk);p.E(X-1,G-60+b,8+(p.tele?2:p.fi%2),8+(p.tele?2:p.fi%2),Y);for(let i=0;i<8;i++){const a=i*Math.PI/4,r=p.tele?20:16;p.W([[X-1+Math.cos(a)*12.5,G-60+b+Math.sin(a)*12.5],[X-1+Math.cos(a)*r,G-60+b+Math.sin(a)*r]],'#ffc84a');}
  p.P([[X-14,G-82+b],[X-15,G-97+b],[X-8,G-104+b],[X+7,G-104+b],[X+13,G-97+b],[X+12,G-82+b],[X+4,G-78+b],[X-8,G-78+b]],S);p.B(X-15,G-97+b,28,4,Dk);p.glow(X-11,G-92+b,6,4,'#ffb030','#ffffff');p.glow(X+1,G-92+b,6,4,'#ffb030','#ffffff');p.D(X-7,G-84+b,9,1,'#241c12');
  for(const d of [-1,1])p.P([[X+d*19,G-88+b],[X+d*33,G-88+b],[X+d*44,G-77+b],[X+d*42,G-64+b],[X+d*27,G-68+b]],d>0?Dk:S);p.P([[X-42,G-78+b],[X-32,G-89+b],[X-20,G-89+b],[X-24,G-82+b],[X-34,G-76+b]],M);p.P([[X+20,G-89+b],[X+32,G-88+b],[X+28,G-81+b]],M);p.L([[X-34,G-78+b,1.6],[X-35,G-66+b,1]],M);p.P([[X-8,G-106+b],[X+4,G-107+b],[X+9,G-102+b],[X-5,G-101+b]],M);
  /* 기둥 몽둥이 */const hx=X-45,hy=G-36-u+p.s;p.P([[hx-7,hy+28],[hx-7,hy-34],[hx-3,hy-31],[hx+1,hy-37],[hx+7,hy-32],[hx+7,hy+28]],['#3a3428','#a89c84','#ccc0a8','#e8e0cc','#fffaf0']);for(const x of [-4,0,4])p.K([[hx+x,hy-30],[hx+x,hy+28]],'#a89c84');p.B(hx-9,hy+26,18,5,['#3a3428','#a89c84','#ccc0a8','#e8e0cc','#fffaf0']);
  p.L([[X-34,G-68+b,9],[X-42,G-52-u*.5+p.s,8],[hx,hy+2,8]],S);p.E(hx,hy+3,10,7,S);for(let i=0;i<3;i++)p.D(hx-6+i*5,hy+2,1,5,'#241c12');},
 /* Lv230 해를 붙잡은 들개왕: 햇살 갈기, 사슬로 묶은 해를 등에 멘 붉은 들개 */
 220(p){const X=HBB_X,G=HBB_G,R=['#2c0c08','#7e2c14','#b04c1e','#dc7c34','#ffbc6c'],Y=['#7a3404','#f08a18','#ffb830','#ffe068','#ffffff'],M=['#6a2404','#d05a10','#f08a20','#ffb840','#fff09a'],I=['#1c1414','#5a4c48','#847470','#b0a09a','#e4d8d0'],h=p.c-p.r*5;
  /* 해 */const sx=X+18,sy=G-72+p.c;for(let i=0;i<12;i++){const a=i*Math.PI/6+p.fi*.13,l=i%2?31:26;p.P([[sx+Math.cos(a-.15)*18,sy+Math.sin(a-.15)*18],[sx+Math.cos(a)*(l+(p.tele?4:0)),sy+Math.sin(a)*(l+(p.tele?4:0))],[sx+Math.cos(a+.15)*18,sy+Math.sin(a+.15)*18]],M);}
  p.E(sx,sy,20,20,Y);p.K([[sx-9,sy-2],[sx-5,sy-4],[sx-2,sy-2]],'#c05a08',2);p.K([[sx+4,sy-2],[sx+8,sy-4],[sx+11,sy-2]],'#c05a08',2);p.K([[sx-4,sy+8],[sx+1,sy+6],[sx+6,sy+8]],'#c05a08',2);
  for(const q of [[[-19,-9],[19,12]],[[-17,12],[18,-12]]]){const [[ax,ay],[bx,by]]=q;for(let i=0;i<7;i++){const t=i/6;p.E(sx+ax+(bx-ax)*t,sy+ay+(by-ay)*t,3.3,2.2,I,{rot:i%2?.9:-.3});}}
  p.L([[X+30,G-38,4],[X+42,G-40+p.s,3.4],[X+50,G-50+p.s*2,2.6]],R);p.P([[X+46,G-48+p.s*2],[X+47,G-62+p.s*2],[X+52,G-56+p.s*2],[X+59,G-61+p.s*2],[X+56,G-48+p.s*2]],M);
  hbbLegs(p,[[X-12,1],[X+26,1]],G-28,R,24,6);p.P([[X-24,G-26],[X-22,G-48],[X-4,G-52],[X+18,G-47],[X+35,G-46],[X+38,G-30],[X+24,G-22],[X-6,G-19]],R).X('#7e2c14',.04);for(let i=0;i<4;i++)p.K([[X+6+i*8,G-48],[X+4+i*8,G-36]],'#7e2c14',2);
  hbbLegs(p,[[X-20,0],[X+30,0]],G-28,R,24,7);
  for(let i=0;i<11;i++){const a=i*Math.PI*2/11+.2,l=(i%2?29:24)+(p.tele?4:0)+((p.fi+i)%2);p.P([[X-26+Math.cos(a-.3)*14,G-56+h+Math.sin(a-.3)*14],[X-26+Math.cos(a)*l,G-56+h+Math.sin(a)*l],[X-26+Math.cos(a+.3)*14,G-56+h+Math.sin(a+.3)*14]],M);}
  p.E(X-26,G-56+h,18,18,M);p.P([[X-31,G-66+h],[X-30,G-80+h],[X-20,G-68+h]],R);p.P([[X-22,G-66+h],[X-13,G-78+h],[X-12,G-62+h]],R,{v:-.1});p.E(X-29,G-57+h,13,12,R);p.P([[X-36,G-60+h],[X-53,G-53+h],[X-53,G-48+h],[X-36,G-46+h]],R,{v:.08});p.D(X-55,G-54+h,4,4,'#2c0c08');
  if(p.tele)p.P([[X-36,G-46+h],[X-50,G-45+h],[X-46,G-37+h],[X-33,G-40+h]],Y);p.W([[X-51,G-47+h],[X-38,G-46+h]],'#2c0c08');for(const x of [-49,-43])p.D(X+x,G-46+h,2,3,'#ffffff');p.glow(X-39,G-61+h,6,4,'#ffc030','#ffffff');p.D(X-41,G-63+h,9,2,'#2c0c08');},
 /* Lv240 마지막 등불의 문지기: 등불 머리 갑옷 기사, 문짝 방패와 도끼창 */
 230(p){const X=HBB_X,G=HBB_G,A=['#0c0e14','#282c38','#424a5a','#687488','#a4b2c4'],Y=['#3a2208','#8a5a1a','#c08a30','#ecc05c','#fff0b0'],F=['#8a3a08','#ff9a20','#ffc84a','#fff09a','#ffffff'],V=['#1a0810','#4a1424','#741e34','#a03448','#cc5c68'],Br=['#1a0e06','#44280f','#68401e','#8e6030','#b88850'],b=p.c*.8,u=p.r*5;
  p.P([[X-10,G-68+b],[X+20,G-68+b],[X+34,G-30+p.s*2],[X+42,G-4+p.s*2],[X+30,G-8+p.s],[X+20,G-3],[X+4,G-10]],V);
  /* 도끼창 */const hx=X+36,hy=G-44-u+p.s;p.L([[hx,G-2-u*.6,1.6],[hx,hy-54,1.6]],Br);p.P([[hx-3,hy-52],[hx+1,hy-66],[hx+4,hy-52]],A,{v:.2});p.P([[hx+2,hy-50],[hx+16,hy-54],[hx+19,hy-42],[hx+16,hy-31],[hx+2,hy-36]],A,{v:.15});p.P([[hx-2,hy-46],[hx-11,hy-42],[hx-2,hy-38]],A);
  for(const d of [1,-1]){const st=p.s*d*3;p.L([[X+d*8,G-32,6.5],[X+d*10+st,G-10,5.5]],A,{v:d>0?-.12:0});p.P([[X+d*10+st-10,G-1],[X+d*10+st-7,G-8],[X+d*10+st+7,G-8],[X+d*10+st+8,G-1]],A);p.E(X+d*9+st*.5,G-20,4,4,Y);}
  p.P([[X-20,G-66+b],[X+20,G-66+b],[X+15,G-42+b],[X+19,G-26+b],[X-19,G-26+b],[X-15,G-42+b]],A);p.P([[X-8,G-62+b],[X+8,G-62+b],[X+5,G-46+b],[X,G-41+b],[X-5,G-46+b]],Y);p.B(X-17,G-40+b,34,4,Y);for(const x of [-13,-4,5])p.B(X+x,G-34+b,8,11,A);
  p.L([[X+22,G-62+b,6],[X+34,G-52-u*.5,5],[hx,hy,4.6]],A,{v:-.08});for(const d of [-1,1]){p.E(X+d*23,G-66+b,10,8,A);p.P([[X+d*20,G-72+b],[X+d*30,G-82+b],[X+d*29,G-69+b]],Y);}
  /* 등불 머리 */const y=G-72+b;p.B(X-11,y-4,22,5,Y);p.B(X-9,y-25,18,21,F,{v:.1});p.L([[X,y-7,4.5],[X-1+p.s,y-15,3.6],[X+p.s*1.6,y-22-p.r*2,1.4]],['#ff9a20','#ffc84a','#fff09a','#ffffff','#ffffff'],{noO:1});if(!p.bound)p.D(X-7,y-16,3,6,p.tele?'#c81c0c':'#4a1a04').D(X+2,y-16,3,6,p.tele?'#c81c0c':'#4a1a04');else p.D(X-8,y-11,5,1,'#4a1a04').D(X+2,y-11,5,1,'#4a1a04');
  for(const x of [-11,8])p.B(X+x,y-26,3,23,Y);p.P([[X-15,y-26],[X-8,y-34],[X+8,y-34],[X+15,y-26]],Y);p.E(X,y-36,3,2.6,Y);
  /* 문짝 방패 */const dx=X-36,dy=G-60-u*.4+p.s;p.P([[dx-16,dy+54],[dx-16,dy+8],[dx-9,dy-3],[dx,dy-7],[dx+9,dy-3],[dx+15,dy+8],[dx+15,dy+54]],Br);for(const x of [-8,0,8])p.K([[dx+x,dy-6],[dx+x,dy+54]],'#1a0e06');for(const q of [10,41]){p.B(dx-17,dy+q,33,4,A);for(let i=0;i<4;i++)p.D(dx-14+i*8,dy+q+1,2,2,'#a4b2c4');}p.E(dx,dy+28,6,6,Y);p.E(dx,dy+28,3,3,Br);p.P([[dx-1,dy+27],[dx+2,dy+27],[dx+3,dy+34],[dx-2,dy+34]],['#0c0e14','#0c0e14','#0c0e14','#0c0e14','#0c0e14']);},
 /* Lv250 장부를 덮는 자: 이빨 달린 거대한 장부, 사슬과 먹물 혀 */
 240(p){const X=HBB_X,G=HBB_G,C=['#08060e','#1c1830','#2e284c','#484070','#7468a4'],W=['#3a2c1c','#b8a47c','#dccca4','#f4e8cc','#fffaf0'],Y=['#3a2208','#a06a1a','#dca030','#ffd45c','#fff6b8'],R=['#2a0410','#7a1028','#aa1c38','#d84450','#ff8c84'],N=['#020208','#0a0a1a','#141430','#24244e','#5050a0'],I=['#14161e','#484e5c','#707888','#a0a8b8','#dce4ee'],b=p.c*.8,o=p.tele?.62:p.bound?.03:.3+p.s*.04;
  for(let i=0;i<3;i++){const a=p.fi*1.57+i*2,x=X-30+i*30,y=G-100+Math.sin(a)*3+(i%2)*6;p.P([[x-5,y-3],[x+4,y-5],[x+5,y+4],[x-4,y+5]],W);p.D(x-2,y-1,4,1,'#b8a47c');}
  /* 책등(오른쪽)을 축으로 위아래 표지가 입처럼 벌어진다 */const hx=X+38,hy=G-36+b,rot=(x,y,a)=>[hx+x*Math.cos(a)-y*Math.sin(a),hy+x*Math.sin(a)+y*Math.cos(a)],q=(pts,a)=>pts.map(([x,y])=>rot(x,y,a));
  for(const [x,d] of [[-24,1],[-4,-1],[22,1]])p.L([[X+x,G-18,5],[X+x+p.s*d*3-2,G-4-Math.max(0,p.s*d)*2,4.5]],C,{v:-.1});for(const [x,d] of [[-24,1],[-4,-1],[22,1]])for(let i=0;i<3;i++)p.D(X+x+p.s*d*3-7+i*4,G-3-Math.max(0,p.s*d)*2,2,2,'#ffd45c');
  p.P(q([[2,2],[-74,2],[-82,-3],[-82,12],[4,14]],-.04),W,{v:-.1});p.P(q([[6,10],[-84,8],[-86,17],[8,20]],-.04),C);
  p.P([[hx-2,hy-6],[hx-66,hy-3-o*28],[hx-70,hy+3],[hx-2,hy+6]],['#08060e','#180410','#240818','#340c20','#4a1028'],{d:.05});
  if(!p.bound){p.L([[hx-24,hy,5],[hx-50,hy-1,5.5],[hx-74,hy+4+p.s*2,5],[hx-84,hy+18+p.s*3+p.r*4,4],[hx-80,hy+27+p.s*3+p.r*4,2.4]],R);p.K([[hx-26,hy-1],[hx-72,hy+2]],'#7a1028');for(let i=0;i<2;i++)p.E(hx-88+i*9,hy+27+((p.fi+i*2)%4)*2,1.8,2.4,N);}
  for(let i=0;i<8;i++){const t=q([[-76+i*9,2],[-70+i*9,2],[-73+i*9,-7-(i%2)*3]],-.04);p.P(t,W,{v:.25});}
  p.P(q([[2,-3],[-76,-3],[-82,-2],[-82,-18],[2,-20]],o),W);for(let i=0;i<4;i++)p.K(q([[-80,-6-i*3],[0,-6-i*3]],o),'#b8a47c');
  for(let i=0;i<8;i++){const t=q([[-79+i*9,-3],[-72+i*9,-3],[-75.5+i*9,7+(i%2)*3]],o);p.P(t,W,{v:.25});}
  p.P(q([[8,-17],[-86,-15],[-88,-24],[-60,-33],[-10,-34],[10,-28]],o),C);p.P(q([[-80,-19],[-86,-16],[-88,-24],[-78,-28]],o),Y);p.P(q([[-4,-31],[8,-28],[7,-18],[-3,-19]],o),Y);
  {const [x,y]=rot(-62,-25,o);p.eye(x-5,y-6,11,9,'#fff6b8','#7a1028');const [x2,y2]=rot(-38,-27,o);p.eye(x2-5,y2-6,11,9,'#fff6b8','#7a1028');}
  {const [x,y]=rot(-17,-26,o);p.E(x,y,5,5,Y);p.E(x,y,2.6,2.6,R);}
  p.L([[hx+3,hy-22,5],[hx+7,hy-4,6],[hx+4,hy+15,5]],C);for(const y of [-16,-4,9])p.B(hx,hy+y,12,3,Y);
  /* 끊긴 사슬 */for(let i=0;i<5;i++)p.E(hx+13+Math.sin(i+p.fi*.5)*2,hy-22+i*7,i%2?1.8:3,3.6,I);}
};
/* 고리 구멍(구름 사슬) */
HBB.hole=(x,y,a)=>{const o=[];for(let i=-4;i<=4;i++)for(let j=-2;j<=2;j++)if((i*i)/20+(j*j)/6<=1)o.push([x+i*Math.cos(a)-j*Math.sin(a),y+i*Math.sin(a)+j*Math.cos(a)]);return o;};
const HBB_BASE_S=2.4;
/* 확대가 안 먹던 게·나방·박쥐 그림: 큰 적(2배 이상)일 때만 도트째 키운다. 「소금 절벽의 큰 게」가 일반 게 크기로 나오던 문제 */
function hbbScale(c,s){const w=Math.round(c.width*s),h=Math.round(c.height*s),o=mkC(w,h),x=o.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,w,h);return o;}
{const _bf=blobFrame;blobFrame=function(vk,kind,fi,s){const m=/^hbb(\d+)$/.exec(vk);
  if(m&&HBB[m[1]]){const p=new HbPix(kind,fi||0);HBB[m[1]](p);const c=p.done();return Math.abs((s||HBB_BASE_S)-HBB_BASE_S)<.05?c:hbbScale(c,s/HBB_BASE_S);}
  const base=RAMPS[vk]?RAMPS[vk].base:vk;const c=_bf(vk,kind,fi,s);return s>=2&&(base==='crab'||base==='moth'||base==='bat')&&c.width<40?hbbScale(c,s):c;};}
for(const [L] of HUNT_BANDS){const d=MOBS['hb'+L+'_boss'];if(!d||!HBB[L])continue;
  /* 약점 원소가 옛 그림 종류(vk)로 정해지던 것을 지금 값으로 고정한 뒤 그림만 바꾼다 */
  d.element=Elements.profile({d,kind:d.id}).el;d.vk='hbb'+L;}
