/* ===== 몬스터 픽셀아트 통일 =====
   녹틸·들개·나방 같은 원래 몬스터는 한 칸씩 찍은 도트 그림이다. 뒤에 붙은 동물·정령(BZ_DRAW), 원거리·마법 몬스터(RG_DRAW), 레이드 보스(RAID_DRAW),
   2탄 고임 계열(G2DRAW)은 원·곡선·그라데이션으로 매끈하게 그려서 화면에서 따로 놀았다.
   그 몬스터들만 작은 그림판에 먼저 그린 뒤 도트 규칙으로 다시 찍는다:
     1) 반투명 가장자리 없애기(알파 문턱) 2) 그 몬스터 고유 색 몇 개로 줄이기(녹틸처럼 3~4단 명암 + 눈·포인트 색)
     3) 녹틸과 같은 어두운 1칸 테두리 4) 몸 한쪽 위에 1칸 밝은 결, 아래쪽에 1칸 그늘(도트식 입체감)
   판정 상자·행동·색(RAMPS 팔레트)은 그대로. 움직임은 2π초를 48장으로 끊어 도트 애니메이션처럼 돌리고, 장마다 한 번만 변환해 둔다.
   2탄은 q16(고임 그림)이 이 뒤에 drawMob 을 다시 덮으므로 q31_pixel_mobs.js 에서 한 번 더 감싼다. */
const PXM={busy:false,cache:new Map(),px:0,LOOP:Math.PI*2,N:48,MAXPX:9e6,on:true,scratch:null};
function pxmVector(e){if(!e||!e.d)return false;
  if(e.rb&&typeof RAID_DRAW!=='undefined'&&RAID_DRAW[e.rb])return true;
  if(e.d.bz&&typeof BZ_DRAW!=='undefined'&&BZ_DRAW[e.d.bz])return true;
  if(e.d.rg&&typeof RG_DRAW!=='undefined'&&RG_DRAW[e.d.rg])return true;/* 원거리·마법 몬스터(#65) */
  if(/^g_/.test(e.kind||'')&&typeof G2DRAW!=='undefined'&&typeof g2Fam==='function'){if(e.g2f===undefined){e.g2f=g2Fam(e.kind);e.g2v=g2Var(e.kind);}return !!(e.g2f&&G2DRAW[e.g2f]);}
  return false;}
/* 색 거리(사람 눈 가중) */
function pxmD(r1,g1,b1,r2,g2,b2){const dr=r1-r2,dg=g1-g2,db=b1-b2;return dr*dr*3+dg*dg*4+db*db*2;}
/* 그린 그림(ImageData)을 도트로: 알파 문턱 → 색 줄이기 → 결·그늘 → 테두리. 자른 캔버스와 기준점을 돌려준다 */
function pxmProcess(src,W,H,OX,OY){const a=src.data,n=W*H,solid=new Uint8Array(n);
  let x0=W,y0=H,x1=-1,y1=-1;const bins=new Map();
  for(let p=0;p<n;p++){const i=p*4;if(a[i+3]<110)continue;solid[p]=1;const x=p%W,y=(p/W)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
    const k=(a[i]>>4)<<8|(a[i+1]>>4)<<4|(a[i+2]>>4);let b=bins.get(k);if(!b){b=[0,0,0,0];bins.set(k,b);}b[0]++;b[1]+=a[i];b[2]+=a[i+1];b[3]+=a[i+2];}
  if(x1<0)return null;
  /* 팔레트: 많이 쓰인 색부터, 이미 고른 색과 충분히 다를 때만 넣는다(눈·불씨 같은 작은 포인트 색도 살아남게) */
  const order=[...bins.values()].sort((p,q)=>q[0]-p[0]),pal=[];
  for(const b of order){if(pal.length>=10)break;const r=b[1]/b[0],gg=b[2]/b[0],bl=b[3]/b[0];
    if(b[0]<2&&pal.length>=3)continue;if(pal.every(c=>pxmD(r,gg,bl,c[0],c[1],c[2])>2400))pal.push([r,gg,bl,b[0]]);}
  for(const b of order){const r=b[1]/b[0],gg=b[2]/b[0],bl=b[3]/b[0];let bi=0,bd=1e9;for(let j=0;j<pal.length;j++){const d=pxmD(r,gg,bl,pal[j][0],pal[j][1],pal[j][2]);if(d<bd){bd=d;bi=j;}}b.pi=bi;}
  const lum=c=>c[0]*.3+c[1]*.59+c[2]*.11;
  /* 밝기 순 줄: 결(한 단 밝게)·그늘(한 단 어둡게)에 쓴다 */
  const byL=pal.map((c,j)=>j).sort((p,q)=>lum(pal[p])-lum(pal[q])),rank=new Array(pal.length);byL.forEach((j,r)=>rank[j]=r);
  const dk=pal[byL[0]],oc=[Math.round(dk[0]*.32+6),Math.round(dk[1]*.28+5),Math.round(dk[2]*.36+12)];
  const PW=x1-x0+3,PH=y1-y0+3,c=mkC(PW,PH),cx=c.getContext('2d'),out=cx.createImageData(PW,PH),o=out.data,idx=new Int16Array(PW*PH).fill(-1);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const p=y*W+x;if(!solid[p])continue;const i=p*4,k=(a[i]>>4)<<8|(a[i+1]>>4)<<4|(a[i+2]>>4);idx[(y-y0+1)*PW+(x-x0+1)]=bins.get(k).pi;}
  const at=(x,y)=>x<0||y<0||x>=PW||y>=PH?-1:idx[y*PW+x];
  for(let y=0;y<PH;y++)for(let x=0;x<PW;x++){const q=y*PW+x,j=idx[q],i=q*4;
    if(j<0){if(at(x-1,y)>=0||at(x+1,y)>=0||at(x,y-1)>=0||at(x,y+1)>=0){o[i]=oc[0];o[i+1]=oc[1];o[i+2]=oc[2];o[i+3]=255;}continue;}
    let jj=j;const r=rank[j];
    /* 위가 비면 한 단 밝게(빛은 위에서), 아래가 비면 한 단 어둡게. 가장 밝은·가장 어두운 색과 작은 포인트 색은 그대로 */
    if(pal[j][3]>6){if(at(x,y-1)<0&&r<byL.length-1&&r>0)jj=byL[r+1];else if(at(x,y+1)<0&&r>0&&r<byL.length-1)jj=byL[r-1];}
    const C=pal[jj];o[i]=C[0];o[i+1]=C[1];o[i+2]=C[2];o[i+3]=255;}
  cx.putImageData(out,0,0);return {c,ox:OX-(x0-1),oy:OY-(y0-1),px:PW*PH};}
function pxmKey(e,fi){const ph=typeof raidRun!=='undefined'&&e.rb?raidRun.phase||1:0;
  return e.kind+'|'+(e.rb||'')+'|'+e.d.vk+'|'+(e.face<0?-1:1)+'|'+e.state+'|'+(e.flash>0?1:0)+'|'+(Math.abs(e.vx)>5?1:0)+'|'+(e.onGround?1:0)+'|'+ph+'|'+(e.hpMax?Math.ceil(4*e.hp/e.hpMax):0)+'|'+e.w+'x'+e.h+'|'+(e.state==='cast'?1+Math.min(3,Math.floor(4*Math.max(0,1-e.t/(e.tele0||1)))):0)+'|'+fi;}
function pxmFrame(inner,e){const per=PXM.LOOP/PXM.N,tt=(S.time||0)+(e.breath||0),fi=Math.floor((((tt%PXM.LOOP)+PXM.LOOP)%PXM.LOOP)/per)%PXM.N,key=pxmKey(e,fi);
  let it=PXM.cache.get(key);if(it!==undefined)return it;
  const side=Math.max(96,Math.min(480,Math.ceil(Math.max(e.w,e.h)*5+40))),OX=side>>1,OY=Math.round(side*.78);
  if(!PXM.scratch||PXM.scratch.width<side){PXM.scratch=mkC(side,side);}
  const sc=PXM.scratch,ctx=sc.getContext('2d',{willReadFrequently:true});ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,sc.width,sc.height);ctx.imageSmoothingEnabled=false;
  const sv=[g,S.time,e.breath,e.spawnFx,e.gone,e.dis];
  /* gone+dis=0.6 → 투명도 1, 묶임 「F」 안내는 안 그림(아래에서 따로 그린다) */
  g=ctx;S.time=fi*per;e.breath=0;e.spawnFx=0;e.gone=true;e.dis=0.6;PXM.busy=true;
  try{ctx.save();inner(e,{x:e.x+e.w/2-OX,y:e.y+e.h+1-OY});ctx.restore();}
  finally{g=sv[0];S.time=sv[1];e.breath=sv[2];e.spawnFx=sv[3];e.gone=sv[4];e.dis=sv[5];PXM.busy=false;}
  it=pxmProcess(ctx.getImageData(0,0,side,side),side,side,OX,OY);
  if(PXM.px>PXM.MAXPX){PXM.cache.clear();PXM.px=0;}
  PXM.cache.set(key,it);PXM.px+=it?it.px:1;return it;}
function pxmBoundHint(e,cam){if(e.state!=='bound'||e.gone)return;const y=e.y-cam.y-4,near=Math.hypot(e.x+e.w/2-P.x-P.w/2,e.y-P.y)<(e.boss?56:36);
  g.fillStyle=`rgba(255,231,168,${0.5+Math.sin(S.time*8)*0.3})`;g.fillRect(Math.round(e.x+e.w/2-1-cam.x),Math.round(y-6),2,4);
  if(near){g.fillStyle='#ffe7a8';g.fillRect(Math.round(e.x+e.w/2-4-cam.x),Math.round(y-14),8,7);g.fillStyle='#3a2a10';g.font='bold 7px '+F;g.textAlign='center';g.fillText('F',Math.round(e.x+e.w/2-cam.x),Math.round(y-8));g.textAlign='left';}}
function pxmInstall(){const inner=drawMob;drawMob=function(e,cam){if(PXM.busy||!PXM.on||!pxmVector(e))return inner(e,cam);
  let a=1;if(e.gone)a=Math.max(0,e.dis/0.6);if(e.spawnFx>0)a=1-e.spawnFx/0.5;if(a<=0)return;
  let it;try{it=pxmFrame(inner,e);}catch(err){PXM.busy=false;return inner(e,cam);}
  g.save();g.globalAlpha=a*(e.state==='bound'?.85:1);g.fillStyle='rgba(0,0,0,0.22)';g.fillRect(Math.round(e.x-cam.x),Math.round(e.y+e.h-cam.y),e.w,2);
  if(it){g.imageSmoothingEnabled=false;g.drawImage(it.c,Math.round(e.x+e.w/2-cam.x)-it.ox,Math.round(e.y+e.h+1-cam.y)-it.oy);}
  g.restore();pxmBoundHint(e,cam);};}
pxmInstall();
