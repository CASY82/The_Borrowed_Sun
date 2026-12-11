/* ===== 기타 아이템 픽셀 아이콘 =====
   기타(etc) 아이템이 거의 다 같은 결정(crystal) 그림이던 것을, 이름에 맞는 16×16 픽셀 그림으로 바꾼다.
   모양(motif) + 색(palette) 조합. 그린 뒤 바깥 테두리를 자동으로 두른다. */
const ETC_ART=(()=>{
 const W=16;
 function mk(draw,pal,opt){opt=opt||{};const c=mkC(W,W),x=c.getContext('2d');
  const R=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w||1,h||1);};
  const P=(col,a,b)=>R(col,a,b,1,1);
  const D=(col,cx,cy,r)=>{x.fillStyle=col;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*0.6)x.fillRect(cx+i,cy+j,1,1);};
  const E=(a,b,w,h)=>x.clearRect(a,b,w||1,h||1);
  const ED=(cx,cy,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*0.6)x.clearRect(cx+i,cy+j,1,1);};
  const L=(col,x0,y0,x1,y1)=>{x.fillStyle=col;let dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy;for(let k=0;k<64;k++){x.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx;}if(e2<=dx){e+=dx;y0+=sy;}}};
  const G=(col,pts)=>{x.fillStyle=col;for(let j=0;j<W;j++)for(let i=0;i<W;i++){const px=i+.5,py=j+.5;let ins=false;for(let a=0,b=pts.length-1;a<pts.length;b=a++){const [xa,ya]=pts[a],[xb,yb]=pts[b];if((ya>py)!==(yb>py)&&px<(xb-xa)*(py-ya)/(yb-ya)+xa)ins=!ins;}if(ins)x.fillRect(i,j,1,1);}};
  const post=draw({R,P,D,E,ED,L,G},pal);
  /* 바깥 테두리 */
  const im=x.getImageData(0,0,W,W),d=im.data,op=i=>d[i*4+3]>40,out=[];
  for(let j=0;j<W;j++)for(let i=0;i<W;i++){const k=j*W+i;if(op(k))continue;if((i>0&&op(k-1))||(i<W-1&&op(k+1))||(j>0&&op(k-W))||(j<W-1&&op(k+W)))out.push(k);}
  const oc=pal.o||'#24180f',r=parseInt(oc.slice(1,3),16),g=parseInt(oc.slice(3,5),16),b=parseInt(oc.slice(5,7),16);
  for(const k of out){d[k*4]=r;d[k*4+1]=g;d[k*4+2]=b;d[k*4+3]=255;}x.putImageData(im,0,0);if(typeof post==='function')post(R);
  if(opt.flip){const f=mkC(W,W),fx=f.getContext('2d');fx.translate(0,W);fx.scale(1,-1);fx.drawImage(c,0,0);return f;}
  return c;}

 /* 모양들 · p={a:밝음,b:중간,c:어두움,d:강조,e:강조2} */
 const M={
  shard:({R,P,G},p)=>{G(p.b,[[8,1],[12,6],[10,14],[6,14],[4,6]]);G(p.a,[[8,1],[8,14],[6,14],[4,6]]);R(p.c,9,7,1,6);P(p.e||'#ffffff',6,4);P(p.e||'#ffffff',6,5);G(p.b,[[12,9],[14,12],[12,14],[11,12]]);},
  cluster:({R,P,G},p)=>{G(p.b,[[5,4],[8,8],[7,14],[3,14],[2,8]]);G(p.a,[[10,2],[13,7],[12,14],[8,14],[8,7]]);R(p.c,11,8,1,5);P('#ffffff',9,5);P('#ffffff',4,8);},
  pouch:({R,P,D},p)=>{D(p.b,8,10,5);R(p.b,6,4,4,3);R(p.d,5,6,6,1);R(p.b,5,2,2,2);R(p.b,9,2,2,2);R(p.a,5,8,2,3);R(p.c,10,10,2,3);P(p.c,8,12);},
  fish:({R,P},p)=>{R(p.b,3,6,9,5);R(p.b,2,7,11,3);R(p.b,12,7,2,3);R(p.b,13,5,2,2);R(p.b,13,10,2,2);R(p.a,4,9,7,1);R(p.c,7,5,3,1);R(p.c,8,6,1,4);R(p.c,10,6,1,4);P('#1a1410',4,7);},
  reed:({R,L},p)=>{L(p.c,4,14,6,5);L(p.c,8,14,8,3);L(p.c,12,14,10,6);R(p.d,5,2,2,4);R(p.d,7,1,2,4);R(p.d,10,3,2,4);R(p.e||p.a,5,2,1,2);R(p.e||p.a,7,1,1,2);R(p.e||p.a,10,3,1,2);L(p.b,9,10,12,8);},
  moss:({R,P,D},p)=>{D(p.b,6,10,4);D(p.b,10,9,4);D(p.a,7,8,2);D(p.a,11,7,1);R(p.c,3,13,10,1);P(p.d,5,10);P(p.d,9,11);P(p.d,12,9);P(p.d,7,12);},
  stone:({G,L,P},p)=>{G(p.b,[[2,9],[5,4],[10,3],[14,7],[13,12],[8,14],[3,13]]);G(p.a,[[2,9],[5,4],[10,3],[7,7],[4,10]]);G(p.c,[[14,7],[13,12],[8,14],[10,10]]);L(p.d,6,6,8,9);L(p.d,8,9,7,11);L(p.d,8,9,11,10);P(p.e||p.d,8,9);},
  paper:({R,P,G},p)=>{R(p.a,3,2,10,12);G(p.b,[[10,2],[13,5],[10,5]]);E0(R,p);},
  torn:({R,E,P},p)=>{R(p.a,3,2,10,12);R(p.c,5,5,6,1);R(p.c,5,7,5,1);R(p.c,5,9,6,1);for(let i=3;i<13;i+=2)E(i,13,1,1);E(12,2,1,3);E(11,2,1,1);P(p.d,10,11);},
  poster:({R,D},p)=>{R(p.a,3,2,10,12);R(p.c,5,4,6,1);R(p.c,5,6,4,1);R(p.c,5,8,5,1);D(p.d,10,11,2);R(p.b,3,2,10,1);},
  list:({R,L},p)=>{R(p.a,3,2,10,12);for(let i=0;i<4;i++){R(p.c,5,4+i*2+i,5,1);L(p.d,11,3+i*3,12,4+i*3);L(p.d,12,3+i*3,11,4+i*3);}},
  wetpage:({R,P,D},p)=>{R(p.a,3,2,10,11);R(p.c,5,4,6,1);R(p.c,5,6,5,1);R(p.c,5,8,6,1);R(p.b,3,10,10,3);R(p.d,6,13,1,2);R(p.d,10,13,1,1);D(p.d,10,7,1);},
  drop:({R,P,D},p)=>{P(p.b,8,1);R(p.b,7,2,2,2);R(p.b,6,4,4,2);D(p.b,8,10,4);R(p.a,6,8,1,3);P(p.a,7,7);R(p.c,10,11,1,2);P(p.e||'#ffffff',6,9);},
  glass:({G,L,P},p)=>{G(p.b,[[4,2],[12,4],[10,14],[3,10]]);G(p.a,[[4,2],[8,3],[5,9],[3,10]]);L(p.c,8,6,10,12);P('#ffffff',5,4);},
  spool:({R,L},p)=>{R(p.c,3,2,10,2);R(p.c,3,12,10,2);R(p.b,4,4,8,8);R(p.a,4,5,8,1);R(p.a,4,8,8,1);R(p.d,4,10,8,1);L(p.b,12,9,14,14);},
  knot:({R,D,ED,L},p)=>{D(p.b,6,7,3);ED(6,7,1);D(p.b,10,9,3);ED(10,9,1);L(p.a,2,13,6,10);L(p.a,10,6,14,2);R(p.c,7,8,2,1);},
  feather:({G,L},p)=>{G(p.b,[[12,1],[14,3],[6,12],[3,12],[4,9]]);G(p.a,[[12,1],[13,2],[5,11],[4,9]]);L(p.c,3,14,13,2);L(p.d,9,5,11,7);L(p.d,7,8,8,9);},
  broken:({D,ED,E,R},p)=>{D(p.b,8,8,5);ED(8,8,3);E(11,3,3,3);R(p.a,4,5,1,3);R(p.c,8,12,3,1);R(p.b,12,1,2,2);},
  gear:({R,D,ED,P},p)=>{for(const [a,b] of [[7,1],[7,13],[1,7],[13,7]])R(p.b,a,b,2,2);for(const [a,b] of [[2,2],[12,2],[2,12],[12,12]])R(p.b,a,b,2,2);D(p.b,8,8,5);D(p.a,7,7,2);ED(8,8,1);R(p.c,10,11,2,1);P(p.d,4,9);P(p.d,11,5);},
  spring:({L,R},p)=>{for(let i=0;i<5;i++){L(p.b,4,3+i*2,12,4+i*2);L(p.c,12,4+i*2,4,5+i*2);}R(p.a,4,3,2,1);L(p.d,12,13,14,14);},
  pearl:({G,D,R,P},p)=>{G(p.b,[[2,12],[8,4],[14,12]]);R(p.c,3,12,11,2);for(let i=4;i<13;i+=3)R(p.c,i,9,1,3);D(p.a,8,10,2);P('#ffffff',7,9);},
  seed:({G,L,P},p)=>{G(p.b,[[8,5],[12,10],[8,14],[4,10]]);G(p.a,[[8,5],[8,14],[4,10]]);L(p.d,8,5,8,2);L(p.d,8,3,11,1);L(p.d,8,3,5,1);P(p.c,9,10);},
  pile:({G,P},p)=>{G(p.b,[[1,14],[8,6],[15,14]]);G(p.a,[[1,14],[8,6],[7,14]]);for(const [a,b] of [[6,11],[9,12],[11,10],[4,13],[8,9]])P(p.c,a,b);P(p.d,9,11);P(p.d,5,12);},
  sun:({D,ED,E,L,R},p)=>{D(p.b,5,11,5);D(p.a,4,12,3);E(0,0,16,5);E(11,0,5,16);L(p.d,9,4,10,2);L(p.d,11,7,13,6);L(p.d,6,4,6,2);R(p.e||p.d,11,10,2,1);},
  crane:({G,L,P},p)=>{G(p.b,[[2,10],[8,6],[14,9],[8,12]]);G(p.a,[[8,6],[11,1],[10,8]]);G(p.c,[[8,12],[9,9],[13,9]]);L(p.b,3,10,3,5);P(p.d,3,4);},
  lamp:({G,R,P},p,n)=>{G(p.b,[[3,4],[12,2],[13,10],[5,13]]);G(p.a,[[3,4],[8,3],[6,9]]);R(p.d,7,7,3,3);P('#fff6c0',8,8);for(let i=0;i<n;i++)P(p.e||p.c,3+i,14);},
  script:({R,E,P},p)=>{R(p.a,4,3,8,10);R(p.c,2,2,2,12);R(p.c,12,2,2,12);R(p.b,5,5,6,1);R(p.b,5,7,4,1);R(p.b,5,9,5,1);E(8,11,1,2);E(9,12,1,1);E(7,12,1,1);P(p.d,10,4);},
  note:({R,D,L},p)=>{R(p.b,9,2,1,9);L(p.b,9,2,12,5);L(p.b,10,2,12,4);D(p.b,7,11,2);R(p.a,6,10,1,1);},
  note2:({R,D},p)=>{R(p.b,6,3,1,8);R(p.b,12,2,1,8);R(p.b,6,2,7,2);D(p.b,5,11,2);D(p.b,11,10,2);R(p.a,4,10,1,1);R(p.a,10,9,1,1);},
  bell:({G,R,D,L},p)=>{G(p.b,[[4,12],[6,4],[10,4],[12,12]]);R(p.b,3,11,10,2);R(p.a,6,5,1,6);R(p.c,7,2,2,2);D(p.d,8,14,1);L(p.e||p.a,13,4,14,3);L(p.e||p.a,2,4,1,3);},
  curtain:({R},p)=>{R(p.c,1,2,14,2);for(let i=0;i<6;i++)R(i%2?p.b:p.a,2+i*2,4,2,10);R(p.d,1,13,14,1);R(p.d,7,4,2,9);},
  steps:({D,R},p)=>{D(p.b,5,11,2);R(p.b,4,7,3,2);D(p.b,11,6,2);R(p.b,10,2,3,2);R(p.a,4,10,1,2);R(p.a,10,5,1,2);},
  burst:({L,P,D},p)=>{D(p.b,8,8,2);for(const [a,b] of [[8,1],[8,15],[1,8],[15,8],[3,3],[13,3],[3,13],[13,13]])L(p.a,8,8,a,b);D(p.d,8,8,1);P('#ffffff',8,8);},
  wave:({L},p)=>{for(let r=0;r<3;r++){const y=4+r*4;L(p.b,2,y+1,5,y-1);L(p.b,5,y-1,8,y+1);L(p.b,8,y+1,11,y-1);L(p.b,11,y-1,14,y+1);}L(p.a,2,5,5,3);},
  wisp:({L,P},p)=>{L(p.b,3,12,6,8);L(p.b,6,8,10,7);L(p.b,10,7,12,9);L(p.b,12,9,10,11);L(p.b,10,11,8,10);L(p.a,8,10,8,9);L(p.a,4,5,8,3);L(p.a,8,3,12,4);P(p.d,13,3);},
  coin:({D,R,P},p)=>{D(p.b,8,8,5);D(p.a,7,7,3);R(p.c,7,5,2,6);R(p.c,5,7,6,2);R(p.d,8,6,1,4);P('#ffffff',6,5);},
  snow:({L,P},p)=>{L(p.b,8,1,8,15);L(p.b,2,4,14,12);L(p.b,2,12,14,4);for(const [a,b] of [[7,2],[9,2],[7,14],[9,14]])P(p.a,a,b);P('#ffffff',8,8);},
  mushroom:({G,R,P},p)=>{G(p.b,[[2,8],[5,3],[11,3],[14,8]]);R(p.a,6,9,4,5);R(p.c,9,9,1,5);P(p.d,6,5);P(p.d,10,4);P(p.d,12,7);P(p.d,4,7);R(p.e||p.a,5,4,2,1);},
  coral:({L,R},p)=>{L(p.b,8,14,8,6);L(p.b,8,10,4,6);L(p.b,4,6,4,2);L(p.b,8,8,12,4);L(p.b,12,4,12,2);L(p.b,8,6,7,3);L(p.b,4,8,2,7);R(p.c,5,13,6,2);R(p.a,4,2,1,1);R(p.a,12,2,1,1);R(p.a,7,3,1,1);},
  ash:({R,P},p)=>{R(p.b,3,7,10,6);R(p.b,4,6,8,8);R(p.c,4,12,8,2);R(p.a,5,7,3,2);P(p.d,8,10);P(p.d,10,8);P(p.d,6,11);P(p.e||p.d,11,11);},
  cloud:({D,L},p)=>{D(p.a,5,8,3);D(p.a,9,6,3);D(p.a,11,9,3);D(p.b,8,10,2);L(p.d,12,12,14,15);L(p.c,4,11,12,11);},
  stardust:({G,P},p)=>{G(p.b,[[1,14],[8,8],[15,14]]);G(p.a,[[1,14],[8,8],[7,14]]);P(p.a,6,12);P(p.a,10,13);P('#ffffff',9,11);return (R2)=>{for(const [a,b] of [[4,4],[11,3],[8,5]]){R2(p.d,a-1,b,3,1);R2(p.d,a,b-1,1,3);R2('#ffffff',a,b,1,1);}};},
  ice:({G,P,L},p)=>{G(p.a,[[3,5],[8,2],[13,5],[8,8]]);G(p.b,[[3,5],[8,8],[8,14],[3,11]]);G(p.c,[[8,8],[13,5],[13,11],[8,14]]);L('#ffffff',5,6,7,4);P('#ffffff',10,9);},
  bone:({R,D,L},p)=>{L(p.b,4,11,11,4);L(p.b,4,12,12,4);L(p.b,5,12,12,5);D(p.b,3,12,1);D(p.b,4,13,1);D(p.b,12,3,1);D(p.b,13,4,1);L(p.a,5,10,10,5);},
  hand:({G,D,R},p)=>{G(p.b,[[3,13],[11,4],[13,2],[12,6],[4,14]]);G(p.a,[[10,3],[14,1],[13,5]]);D(p.d,4,12,2);R(p.c,4,12,1,1);},
  wick:({R,G,P},p)=>{R(p.a,5,7,6,7);R(p.b,9,7,2,7);R(p.c,4,13,8,1);R(p.c,8,5,1,2);G(p.d,[[8,0],[10,4],[8,6],[6,4]]);P('#fff6c0',8,4);},
  ember:({G,P},p)=>{G(p.d,[[8,1],[13,9],[11,14],[5,14],[3,9]]);G(p.b,[[8,5],[11,10],[10,13],[6,13],[5,10]]);G(p.a,[[8,8],[9,11],[8,13],[7,11]]);P('#ffffff',8,11);},
  orb:({D,L,R,P},p)=>{L(p.c,8,1,8,5);D(p.b,8,10,4);D(p.a,7,9,2);R(p.d,3,10,10,1);P('#ffffff',6,8);},
  lens:({D,ED,L,P},p)=>{D(p.c,8,8,6);ED(8,8,4);D(p.a,8,8,4);L(p.b,6,5,10,11);L(p.b,9,6,11,8);P('#ffffff',6,7);},
  inkstick:({R,D,P},p)=>{R(p.b,5,2,6,12);R(p.c,9,2,2,12);R(p.a,5,2,1,12);D(p.d,8,8,2);P(p.e||'#ffffff',8,8);R(p.c,5,13,6,1);},
  page:({R,G,P},p)=>{R(p.a,3,2,10,12);R(p.d,3,2,1,12);R(p.d,12,2,1,12);R(p.c,5,5,6,1);R(p.c,5,7,6,1);R(p.c,5,9,4,1);G(p.b,[[10,11],[13,14],[10,14]]);P(p.d,7,11);},
  bundle:({R,L,P},p)=>{R(p.b,3,4,10,8);R(p.a,3,4,10,2);R(p.c,3,10,10,2);R(p.d,7,3,2,10);L(p.d,5,14,7,12);L(p.d,11,14,9,12);P(p.a,8,7);},
 };
 function E0(R,p){R(p.c,5,6,6,1);R(p.c,5,8,5,1);R(p.c,5,10,6,1);}

 const C=(a,b,c,d,e,o)=>({a,b,c,d,e,o});
 /* id → [모양, 색, 옵션] */
 const T={
  breath:['wisp',C('#e8f6ff','#9ccbe8','#5a7a98','#ffffff')],
  soot:['pouch',C('#8a8580','#5a5550','#33302c','#c8a060')],
  fish:['fish',C('#f0dcb0','#c89a5a','#7a5a30')],
  reed:['reed',C('#ffb0a0','#9a7a40','#6a5a2a','#d0382a')],
  reedgift:['reed',C('#ffd0a0','#c8a040','#6a5a2a','#e04a2a','#ffe070')],
  sap:['drop',C('#fff0b0','#e8a838','#9a6418','#ffffff','#fffbe0')],
  mossleaf:['moss',C('#b8e890','#6aa848','#3a6a2a','#e8f0a0')],
  saltc:['cluster',C('#ffffff','#dfe6ee','#a0aab8')],
  heatst:['stone',C('#c88a70','#8a4a38','#5a2a20','#ff8a3a','#ffd060')],
  poster:['poster',C('#f4e8c8','#d8c8a0','#5a4a30','#b8322a')],
  inkpg:['torn',C('#efe4c8','#cbb890','#4a3c2a','#2a2a4a')],
  mat_f01:['drop',C('#8a8ab8','#3a3a6a','#1a1a3a','#ffffff')],
  mat_f02:['pile',C('#c89a80','#9a6a58','#5a3a2a','#ff9a5a')],
  mat_f03:['cluster',C('#ffffff','#e0dcd0','#a8a090')],
  mat_f04:['reed',C('#e0f4ff','#a8c8d8','#6a8a9a','#c8e8ff','#ffffff')],
  mat_f05:['moss',C('#a8d8a8','#4a8a6a','#2a5a48','#bfe8ff')],
  mat_f06:['glass',C('#dcffe8','#9ad8b0','#4a8a68')],
  mat_f07:['spool',C('#ffffff','#e8e8f0','#8a7a60','#c0c0d8')],
  mat_f08:['shard',C('#f4fcff','#a8dcf4','#5a9ac0')],
  mat_f09:['stone',C('#ffb870','#c8582a','#7a2a18','#ffe070','#fff4c0')],
  mat_f10:['bone',C('#fffaf0','#e0d4b8','#9a8a6a')],
  mat_f11:['seed',C('#c8a8e8','#8a6ab8','#4a3a6a','#9ad870')],
  mat_f12:['pile',C('#d8d4cc','#a8a49c','#6a6660','#ffffff')],
  mat_f13:['spring',C('#ffe8a0','#c8a050','#7a5a20','#c8a050')],
  mat_f14:['knot',C('#d8d8d8','#8a8a8a','#4a4a4a')],
  mat_f15:['feather',C('#fff8ec','#d8c8b0','#7a6a50','#b8a888')],
  mat_f16:['drop',C('#e0c8ff','#8a5ad0','#4a2a7a','#ffffff')],
  mat_f17:['broken',C('#e8e8f0','#9a9ab0','#4a4a5a')],
  mat_f18:['torn',C('#d8c8a0','#a88a60','#3a2a18','#1a120a')],
  mat_f19:['wetpage',C('#e8eef4','#a8c0d8','#4a5a6a','#5a8ac8')],
  mat_f20:['pearl',C('#f4f8ff','#6a8ab8','#2a3a5a')],
  mat_f21:['reed',C('#f8f0d8','#c8b890','#7a6a48','#e8d8a8','#ffffff')],
  mat_f22:['inkstick',C('#4a4a5a','#24242e','#101018','#c8a040','#ffe070')],
  mat_f23:['pile',C('#fff4d0','#e8d098','#a8905a','#ffffff')],
  mat_f24:['sun',C('#fff8c0','#ffd040','#c08a10','#ffe070','#ffffff')],
  mat_f25:['drop',C('#5a5a6a','#1e1e28','#0a0a10','#e8c050','#ffe070')],
  ember:['ember',C('#fff0a0','#ff9a2a','#a8401a','#e8401a')],
  kd_sheet:['wetpage',C('#f0ece0','#b8c8d8','#3a3a4a','#2a2a5a')],
  kd_crane:['crane',C('#ffffff','#f0e6d0','#c0b090','#d84a3a')],
  kd_list:['list',C('#f4ecd8','#d8c8a0','#5a4a30','#c8322a')],
  kd_rcrane:['crane',C('#f4f0ff','#c8c0e0','#8a80a8','#6a5ab8'),{flip:1}],
  hr_reed:['reed',C('#ffb8a0','#a84a2a','#5a2a18','#ff4a2a','#ffd060')],
  hr_wick:['wick',C('#f8f4ff','#a8c0e8','#4a5a8a','#6ab0ff')],
  as_spring:['spring',C('#e0e0e8','#9a9aa8','#5a5a68','#7a7a88')],
  as_core:['orb',C('#ffe8a0','#c89a3a','#6a4a1a','#8a6a2a')],
  nx_script:['script',C('#f4e8d0','#7a6a50','#5a2a2a','#b8322a')],
  nx_snd1:['note',C('#fff4a0','#e8b830','#7a5a10')],
  nx_snd2:['burst',C('#ffe8c0','#ff9a5a','#8a4a20','#ffd060')],
  nx_snd3:['steps',C('#d8c8b0','#8a7058','#4a3a2a')],
  nx_snd4:['wave',C('#e8e0ff','#a898d8','#5a4a8a')],
  nx_snd5:['wisp',C('#f0f8ff','#b8d0e8','#6a8098','#ffffff')],
  nx_snd6:['curtain',C('#ff8a7a','#c8322a','#5a1a1a','#ffd060')],
  nx_snd7:['curtain',C('#b8a0e8','#6a4ab0','#2a1a5a','#c8a8ff')],
  nx_snd8:['bell',C('#ffe8a0','#c89a3a','#6a4a1a','#8a6a2a','#a8d8ff')],
  nx_snd9:['note2',C('#c8f0d0','#5ab878','#2a6a40')],
  hm_30:['reed',C('#c8e8a0','#5a8a3a','#3a5a2a','#8aa84a','#e0f0b0')],
  hm_40:['lens',C('#e0f4ff','#a8c8e0','#4a5a6a')],
  hm_50:['snow',C('#ffffff','#a8d8f8','#4a8ab8')],
  hm_60:['pile',C('#ffc890','#d8703a','#7a3a1a','#ffe070')],
  hm_70:['mushroom',C('#fff0c8','#4ac8b8','#2a6a6a','#e8fff8','#b8fff0')],
  hm_80:['drop',C('#f4f4f8','#c0c4d0','#7a7e8a','#ffffff')],
  hm_90:['gear',C('#d8a070','#9a5a30','#5a3018','#c87a3a')],
  hm_100:['drop',C('#6a6aa0','#2a2a58','#12122a','#a8a8ff')],
  hm_110:['coral',C('#ffc0b0','#e8503a','#8a2a1a')],
  hm_120:['ash',C('#b0aca8','#7a7672','#4a4642','#ff8a3a','#ffd060')],
  hm_130:['cloud',C('#ffffff','#d8e4f0','#a0b0c8','#c8d8ec')],
  hm_140:['stardust',C('#fff4d0','#e8c070','#9a7a30','#fff6a0')],
  hm_150:['ice',C('#ffffff','#c8eaff','#7ab0d8')],
  hm_160:['bone',C('#fffaf0','#d8d0c0','#8a8270')],
  hm_170:['coin',C('#a898c8','#5a4a8a','#2a2048','#c8b8ff')],
  hm_180:['torn',C('#f4ead0','#d0c098','#5a4a30','#8a6a3a')],
  hm_190:['hand',C('#fff0b0','#c8a040','#6a5018','#5a4a3a')],
  hm_200:['coral',C('#e8d0ff','#8a5ad8','#3a2a6a')],
  hm_210:['stone',C('#fff8d8','#c8b88a','#7a6a4a','#ffe060','#ffffff')],
  hm_220:['sun',C('#fff4b0','#ffb830','#a8600a','#ffd060','#fff4c0')],
  hm_230:['wick',C('#fff8e0','#e8d8b0','#8a7a5a','#ffb030')],
  hm_240:['page',C('#fff8e8','#e8d8a8','#5a4a30','#d8a830')],
 };
 for(let n=1;n<=7;n++){const hue=[['#ffe0a0','#e89a3a','#8a4a18','#ffd060','#ffd060'],['#ffd0c0','#e8604a','#8a2a1a','#ffd060','#ffd060'],['#fff0b0','#e8c040','#8a6a18','#ffe8a0','#ffe8a0'],['#d0f0c0','#6ab85a','#2a6a2a','#e8ffb0','#e8ffb0'],['#c8e8ff','#4a9ae8','#1a4a8a','#ffe8a0','#ffe8a0'],['#e0d0ff','#8a6ae8','#3a2a8a','#ffe0ff','#ffe0ff'],['#ffd0f0','#e85ab8','#8a1a5a','#fff0a0','#fff0a0']][n-1];T['hr_p'+n]=['lamp',C(...hue),{n}];}

 const cache={};
 function get(id){if(cache[id])return cache[id];const t=T[id];if(!t)return null;const [m,pal,opt]=t;const fn=M[m];if(!fn)return null;
  return cache[id]=mk((h,p)=>fn(h,p,opt&&opt.n||0),pal,opt);}
 /* 표에 없는 기타 아이템도 같은 결정 하나로 뭉치지 않게: 이름으로 모양을 고른다 */
 const GUESS=[[/갈대/,'reed'],[/이끼|잎/,'moss'],[/소금|결정/,'cluster'],[/돌|석/,'stone'],[/종이|낱장|장부|책/,'torn'],[/명단|목록/,'list'],[/잉크|먹|물방울|방울|수액/,'drop'],[/유리|렌즈/,'glass'],[/실|매듭/,'spool'],[/깃털/,'feather'],[/고리|사슬/,'broken'],[/톱니/,'gear'],[/태엽/,'spring'],[/진주/,'pearl'],[/씨앗/,'seed'],[/모래|가루/,'pile'],[/볕|햇빛|해/,'sun'],[/학/,'crane'],[/등잔|등불/,'lamp'],[/대본|두루마리/,'script'],[/소리|노래/,'note'],[/동전|주화/,'coin'],[/눈송이|서리|눈/,'snow'],[/버섯/,'mushroom'],[/산호/,'coral'],[/재/,'ash'],[/구름/,'cloud'],[/별/,'stardust'],[/얼음/,'ice'],[/뼈/,'bone'],[/바늘|시계/,'hand'],[/심지|초/,'wick'],[/불씨|불꽃/,'ember'],[/주머니/,'pouch'],[/생선|물고기/,'fish'],[/숨/,'wisp']];
 const PALS=[C('#fff0c0','#e8b048','#8a5a18','#ffd060'),C('#d8f0ff','#6aa8e0','#2a5a8a','#ffffff'),C('#e8d8ff','#9a7ae0','#4a3a8a','#ffe0ff'),C('#d8f8d0','#6ac070','#2a6a30','#fff0a0'),C('#ffd8d0','#e0605a','#7a2a2a','#ffd060')];
 function guess(id){if(cache[id])return cache[id];const it=ITEMS[id];if(!it||it.type!=='etc')return null;const g=GUESS.find(([re])=>re.test(it.name||''));const m=g?g[1]:'shard';
  let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))|0;const pal=PALS[Math.abs(h)%PALS.length];return cache[id]=mk((hh,p)=>M[m](hh,p,3),pal);}
 return {get,guess,table:T,motifs:M,motif:id=>T[id]?.[0]||GUESS.find(([re])=>re.test(ITEMS[id]?.name||''))?.[1]||'shard'};
})();
{const _icon_etc=icon;icon=function(id){const k=iid(id),it=ITEMS[k];if(it&&it.type==='etc'&&!it.icon2){const c=ETC_ART.get(k)||ETC_ART.guess(k);if(c)return c;}return _icon_etc(id);};}
GameArt.etcIcons=ETC_ART;
