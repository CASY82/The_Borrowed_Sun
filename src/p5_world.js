/* ====================== 레벨 그림 ====================== */
let lvKey=-1,lvCanvas=null,bgKey=-1,skyC=null,farC=null,nearC=null;
function dith(x,y){return [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]][y&3][x&3]/16;}
function renderLevel(){const b=wb(),key=M.id+':'+Math.round(b*20);if(key===lvKey)return;lvKey=key;const p=palette(b);
  const w=M.cols*TS,h=M.rows*TS;if(!lvCanvas||lvCanvas.width!==w||lvCanvas.height!==h)lvCanvas=mkC(w,h);const x=lvCanvas.getContext('2d');x.clearRect(0,0,w,h);
  const px=(col,a,b2,ww,hh)=>{x.fillStyle=col;x.fillRect(a,b2,ww||1,hh||1);};const th=M.theme;
  const T=engTiles(th)||ch6Tiles(th)||ch7Tiles(th)||ch8Tiles(th)||(th==='orma'?{top:'#4a2428',topLt:'#6a3034',body:'#2a2022',bodyLt:'#3a2c2c',bodyDk:'#181214'}:th==='burrow'?{top:'#5a4232',topLt:'#7a5a42',body:'#3a2a20',bodyLt:'#4a3628',bodyDk:'#22160f'}
    :th==='shade'?{top:'#e8e2d2',topLt:'#ffffff',body:'#0c0c10',bodyLt:'#14141a',bodyDk:'#000000'}:th==='burnt'?{top:p.ash,topLt:p.burntLt,body:p.burnt,bodyLt:p.burntLt,bodyDk:p.burntDk}:th==='tower'?{top:p.tileLt,topLt:p.tileLt,body:p.towerIn,bodyLt:p.towerInLt,bodyDk:p.mortar}
    :th==='arena'?{top:p.tileLt,topLt:p.tileLt,body:p.tile,bodyLt:p.tileLt,bodyDk:p.tileDk}:{top:p.grass,topLt:p.grassLt,body:p.dirt,bodyLt:p.dirtLt,bodyDk:p.dirtDk});
  const sol=(c,r)=>tileAt(c,r)==='#';
  /* 집과 나무 같은 장식(뒤) */
  if(th==='town')for(const c of [3,14,37,40,50,62])VillageDetails.decor(x,5,c*TS,18*TS,46,22);
  if(th==='town')for(const [c0,wd,ht,rf] of [[6,8,5,0],[18,9,6,1],[29,8,5,0],[54,7,6,1]]){const X=c0*TS,Y=18*TS;const hh=ht*TS;
    if(VillageDetails.decor(x,Math.floor(c0/5)%4,X-8,Y,wd*TS+16,hh+32)||VillageArt.decor(x,rf?3:(c0===18?1:c0===29?2:0),X-8,Y,wd*TS+16,hh+32))continue;
    px(p.wall,X,Y-hh,wd*TS,hh);for(let i=0;i<wd*TS;i+=4)px(p.wallDk,X+i,Y-hh,1,hh);px(p.timber,X,Y-hh,wd*TS,3);px(p.timber,X,Y-hh/2,wd*TS,2);
    for(let i=0;i<=30;i++){const ww=wd*TS+16-i*(wd*TS+16)/34;px(i%6===0?p.roof:(rf?p.roofLt:p.roof),X-8+(wd*TS+16-ww)/2,Y-hh-i,ww,1);}px(p.timber,X-8,Y-hh-1,wd*TS+16,2);
    for(let k=1;k<wd-1;k+=3){const lit=b>0.3||h2(c0,k)<0.6;px(p.timber,X+k*TS-1,Y-hh+18,14,14);px(lit?'#ffd88a':'#2a3040',X+k*TS+1,Y-hh+20,10,10);px(p.timber,X+k*TS+5,Y-hh+20,1,10);}
    px(p.woodDk,X+wd*TS/2-7,Y-26,14,26);px(p.wood,X+wd*TS/2-6,Y-25,12,25);px('#e8c060',X+wd*TS/2+3,Y-14,2,2);}
  if(th==='hill'||th==='burnt'){for(let i=0;i<M.cols/5;i++){const c=Math.floor(h2(i,7)*M.cols),gr=M.rows-3-Math.floor(h2(i,9)*3);let r=0;
      for(let rr=1;rr<M.rows;rr++)if(sol(c,rr)&&!sol(c,rr-1)){r=rr;break;}if(!r)continue;const X=c*TS+8,Y=r*TS,hgt=30+h2(i,3)*26;
      if(SceneryArt.prop(x,th==='hill'?'tree':'burnt',X-8,Y))continue;
      if(th==='hill'){px(p.woodDk,X-2,Y-12,4,12);for(let k=0;k<5;k++){const ww=6+(5-k)*4;px(k%2?p.pineLt:p.pine,X-ww/2,Y-12-k*hgt/6-hgt/6,ww,hgt/6+2);}px(p.pineLt,X-1,Y-12-hgt,2,4);}
      else{px(p.burntDk,X-2,Y-hgt*0.7,4,hgt*0.7);px(p.burntDk,X-8,Y-hgt*0.55,7,2);px(p.burntDk,X+2,Y-hgt*0.45,8,2);px(p.burntDk,X-9,Y-hgt*0.55-4,2,4);}}}
  if(th==='arena')for(const c of [5,15,27,37]){if(VillageDetails.decor(x,7,c*TS-14,17*TS,54,13*TS))continue;px(p.tileDk,c*TS,4*TS,TS*1.5,13*TS);px(p.tile,c*TS+2,4*TS,TS*1.5-6,13*TS);for(let r=4;r<17;r+=2)px(p.tileDk,c*TS,r*TS,TS*1.5,1);px(p.tileLt,c*TS-4,4*TS-6,TS*1.5+8,6);}
  if(th==='tower'){for(let r=4;r<M.rows-3;r++)for(let c=1;c<M.cols-1;c++){const off=(r%2)*8;px(((c+r)%3)?p.towerIn:p.towerInLt,c*TS,r*TS,TS,TS);px(p.mortar,c*TS+off,r*TS,1,TS);px(p.mortar,c*TS,r*TS,TS,1);}
    for(const r of [8,22,34])for(const c of [6,15]){px(p.mortar,c*TS-2,r*TS-2,20,28);px(b>0.5?'#ffe7b0':'#1e3040',c*TS,r*TS,16,24);px(p.mortar,c*TS+7,r*TS,2,24);}}
  if(th==='shade')shadeLevelDeco(x,px,p);ch6LevelDeco(x,px);ch7LevelDeco(x,px);ch8LevelDeco(x,px);VillageDetails.marketProps(x);engDeco(x,px);
  /* 타일 */
  for(let r=0;r<M.rows;r++)for(let c=0;c<M.cols;c++){const t=M.grid[r][c],X=c*TS,Y=r*TS;
    if(t==='#'){const top=!sol(c,r-1)&&r>0;
      for(let yy=0;yy<TS;yy++)for(let xx=0;xx<TS;xx+=2){const d=dith(X+xx,Y+yy);const rel=(yy+(top?0:TS))/(TS*2);px(d<0.18?T.bodyLt:d>0.86?T.bodyDk:T.body,X+xx,Y+yy,2,1);}
      if(th==='tower'||th==='arena'){px(T.bodyDk,X,Y,TS,1);px(T.bodyDk,X+((r%2)?8:0),Y,1,TS);}
      if(th!=='tower'&&th!=='arena'&&h2(c,r)<0.14)px(T.bodyDk,X+4+h2(r,c)*8,Y+6,3,2);
      if(top){px(T.top,X,Y,TS,5);px(T.topLt,X,Y,TS,2);for(let i=0;i<TS;i+=3)px(T.top,X+i,Y+5,2,1+Math.floor(h2(c*3+i,r)*3));
        if(th==='hill'||th==='town'){if(h2(c,r+50)<0.25){px(p.grassLt,X+5,Y-3,1,3);px(p.grassLt,X+7,Y-2,1,2);}if(h2(c,r+90)<0.08){px('#ffe68a',X+9,Y-3,2,2);px(p.grassDk,X+9,Y-1,1,1);}}}
      if(!sol(c-1,r)&&c>0){px(T.bodyDk,X,Y,1,TS);}if(!sol(c+1,r)&&c<M.cols-1){px(T.bodyDk,X+TS-1,Y,1,TS);}}
    else if(t==='='){const L=tileAt(c-1,r)!=='='&&!isClimb(tileAt(c-1,r)),R=tileAt(c+1,r)!=='='&&!isClimb(tileAt(c+1,r));
      const top=th==='tower'?p.wood:T.top,topLt=th==='tower'?p.woodLt:T.topLt,bd=th==='tower'?p.woodDk:T.body,dk=th==='tower'?p.mortar:T.bodyDk;
      px(top,X+(L?2:0),Y,TS-(L?2:0)-(R?2:0),5);px(topLt,X+(L?3:0),Y,TS-(L?3:0)-(R?3:0),2);
      const dep=th==='tower'?3:8;for(let yy=5;yy<5+dep;yy++){const sh=L||R?Math.max(0,yy-4):0;px(yy>dep?dk:bd,X+(L?sh:0),Y+yy,TS-(L?sh:0)-(R?sh:0),1);}
      if(th!=='tower'){for(let i=0;i<TS;i+=4)if(h2(c*4+i,r)<0.5)px(top,X+i,Y+5,2,2);if(h2(c,r)<0.3)px(T.bodyLt,X+6,Y+8,2,1);}
      else{px(dk,X,Y+5,TS,1);if(c%3===0)px(p.woodDk,X+6,Y+8,3,TS*2);}}
    if((t==='H'||t==='|')&&!isClimb(tileAt(c,r-1))&&(tileAt(c-1,r)==='='||tileAt(c+1,r)==='=')){const top=th==='tower'?p.wood:T.top,topLt=th==='tower'?p.woodLt:T.topLt;px(top,X,Y,TS,5);px(topLt,X,Y,TS,2);px(th==='tower'?p.woodDk:T.body,X,Y+5,TS,th==='tower'?3:8);}
    if(t==='H'){px(p.woodDk,X+2,Y,3,TS);px(p.woodDk,X+11,Y,3,TS);px(p.wood,X+3,Y,1,TS);px(p.wood,X+12,Y,1,TS);for(const yy of [3,9,15])if(yy<TS){px(p.woodDk,X+2,Y+yy,12,2);px(p.woodLt,X+3,Y+yy,10,1);}}
    else if(t==='|'){px(p.woodDk,X+7,Y,3,TS);px(p.woodLt,X+7,Y,1,TS);for(let yy=0;yy<TS;yy+=4)px(p.wood,X+8,Y+yy+1,2,2);
      if(!isClimb(tileAt(c,r+1))){px(p.woodDk,X+6,Y+TS-4,5,4);px(p.woodLt,X+7,Y+TS-4,2,1);}}}
  if(th==='orma')ormaLevelDeco(x,px);if(th==='shade'){for(let r=0;r<M.rows;r++)for(let c=0;c<M.cols;c++){if(M.grid[r][c]!=='#')continue;const X=c*TS,Y=r*TS;for(let i=0;i<TS;i+=8){px('rgba(236,230,214,0.5)',X+i,Y,1,TS);px('rgba(236,230,214,0.5)',X,Y+i,TS,1);}}}
  /* 포털 자리 받침 */
  for(const pt of visPortals()){px(T.bodyDk,pt.c*TS-6,(pt.r+1)*TS-2,28,2);}
}
function renderSky(){const b=wb(),key=Math.round(b*20);if(key===bgKey)return;bgKey=key;const p=palette(b);
  skyC=mkC(W,H);const x=skyC.getContext('2d'),id=x.createImageData(W,H),d=id.data;const cols=p.sky.map(s=>s.match(/\d+/g).map(Number));
  for(let y=0;y<H;y++){const t=y/H*(cols.length-1);for(let X=0;X<W;X++){const tt=t+(dith(X,y)-0.5)*0.35;const i0=clamp(Math.floor(tt),0,cols.length-2),f=clamp(tt-i0,0,1);
    const ff=f<0.5?0:1;const c=cols[i0+ff];const o=(y*W+X)*4;d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255;}}x.putImageData(id,0,0);
  if(b<0.55){for(let i=0;i<70;i++){const sx=h2(i,1)*W,sy=h2(i,2)*H*0.55;x.fillStyle=`rgba(255,250,230,${(0.55-b)*1.6*(0.4+h2(i,3)*0.6)})`;x.fillRect(sx|0,sy|0,h2(i,4)<0.15?2:1,h2(i,4)<0.15?2:1);}}
  /* 해/달 */
  const disc=(cx,cy,r,col)=>{x.fillStyle=col;for(let dy=-r;dy<=r;dy++){const w=Math.floor(Math.sqrt(r*r-dy*dy+.5));x.fillRect(cx-w,cy+dy,w*2+1,1);}};
  if(b<0.6){disc(390,46,13,'rgba(255,248,220,0.18)');disc(390,46,9,'#f2ecd6');disc(394,43,7,toRGB(mixN('#0f1f33','#7f73a0',b)));}
  else{const sy=Math.round(200-(b-0.6)*300);disc(110,sy,22,'rgba(255,240,190,0.3)');disc(110,sy,15,'#fff0b8');disc(110,sy,11,'#fffbe8');}
  /* 먼 산·구름 */
  farC=mkC(W*2,H);const f=farC.getContext('2d');f.fillStyle=p.far;for(let X=0;X<W*2;X++){const hh=60+Math.sin(X*0.012)*22+Math.sin(X*0.031+1)*12+h2(X>>3,5)*4;f.fillRect(X,H-hh-40,1,hh+40);}
  f.fillStyle=p.farRim;for(let X=0;X<W*2;X++){const hh=60+Math.sin(X*0.012)*22+Math.sin(X*0.031+1)*12+h2(X>>3,5)*4;f.fillRect(X,H-hh-40,1,1);}
  f.fillStyle=p.sea;f.fillRect(0,H-52,W*2,52);f.fillStyle=p.seaLt;for(let i=0;i<60;i++)f.fillRect(h2(i,8)*W*2|0,H-50+h2(i,9)*40|0,6+h2(i,10)*10|0,1);
  f.fillStyle=p.seaHi;for(let i=0;i<20;i++)f.fillRect(h2(i,18)*W*2|0,H-50+h2(i,19)*30|0,3,1);
  nearC=mkC(W*2,H);const n=nearC.getContext('2d');
  for(let i=0;i<9;i++){const cx=h2(i,30)*W*2,cy=20+h2(i,31)*80,cw=40+h2(i,32)*50;
    for(const [ox,oy,r] of [[0,0,10],[14,-6,13],[30,0,10],[-12,3,7],[44,3,8]]){n.fillStyle=p.cloudDk;n.beginPath();n.arc(cx+ox*cw/40,cy+oy+3,r,0,7);n.fill();n.fillStyle=p.cloudLt;n.beginPath();n.arc(cx+ox*cw/40,cy+oy,r,0,7);n.fill();}}}
function drawBG(cam){if(StoryArt.background(cam))return;if(GameArt.hasBackground(M.theme)){GameArt.background(g,M.theme,cam,M.cols*TS,M.rows*TS,S.bright);return;}if(drawCh4BG(cam))return;renderSky();g.drawImage(skyC,0,0);const fx=-(cam.x*0.15)%(W*2),nx=-(cam.x*0.3+S.time*3)%(W*2);
  const yo=Math.round(-cam.y*0.08);
  if(M.theme!=='tower'){g.drawImage(farC,Math.floor(fx),yo+10);g.drawImage(farC,Math.floor(fx)+W*2,yo+10);}
  g.globalAlpha=M.theme==='tower'?0.4:0.9;g.drawImage(nearC,Math.floor(nx),yo);g.drawImage(nearC,Math.floor(nx)+W*2,yo);g.globalAlpha=1;
  if(M.theme==='burnt'){g.fillStyle='rgba(60,40,40,0.18)';g.fillRect(0,0,W,H);}}

/* ====================== 엔티티 그리기 ====================== */
function charFrame(){const st=P;let k;
  if(P.hurtT>0)k='hurt';else if(P.climb)k='climb'+(((Math.floor((P.climbAnim||0)*8)%4)+4)%4);else if(P.dashT>0)k='dash';
  else if(P.atkT>0){const el=P.atkDur-P.atkT;k='a'+P.atkStep+(el<P.atkDur*0.3?'w':'s');}
  else if(P.slashT>0)k=P.slashT>0.15?'a2w':'a2s';else if(P.castT>0)k='cast';else if(!P.onGround)k=P.vy<0?'jump':'fall';else if(Math.abs(P.vx)>15)k='run'+(Math.floor(P.anim*6)%6);else k='idle'+(Math.floor(S.time*3)%4);
  return k;}
function drawPlayer(cam){const F=frames(P.cur),k=charFrame();const blink=P.inv>0&&Math.floor(S.time*20)%2&&P.hurtT<=0;
  const img=F[k+(P.hurtT>0.2?'_w':'')]||F[k];const x=P.x+P.w/2-CGX-cam.x,y=P.y+P.h-CGY-cam.y+1;
  g.fillStyle='rgba(0,0,0,0.25)';if(P.onGround||P.climb)g.fillRect(Math.round(P.x-2-cam.x),Math.round(P.y+P.h-cam.y),P.w+4,2);
  if(!blink){if(GameArt.has(P.cur))GameArt.draw(g,P.cur,P.x+P.w/2-cam.x,P.y+P.h-cam.y+1,k,S.time,P.face);else draw(g,img,x,y,P.face<0);}
  if(P.cur==='bran'&&P.atkT>0){const bx=Math.round(P.x+P.w/2+P.face*10-cam.x),by=Math.round(P.y+10-cam.y);g.strokeStyle='#e9c875';g.lineWidth=2;g.beginPath();g.arc(bx,by,9,P.face>0?-1.3:1.8,P.face>0?1.3:4.5);g.stroke();g.strokeStyle='#fff4ba';g.lineWidth=1;}
  if(P.chainT>0){const len=P.chainLen*(1-P.chainT/0.22*0.3),y0=Math.round(P.y+10-cam.y);for(let i=0;i<len;i+=4){const xx=P.face>0?P.x+P.w+i:P.x-i-3;g.fillStyle=i%8?'#8a96a8':'#d0dae4';g.fillRect(Math.round(xx-cam.x),y0+Math.round(Math.sin(i*0.2)*1),3,2);}}
  if(P.arcT>0){const r=70*(1-P.arcT/0.35*0.6),a=P.arcT/0.35;g.strokeStyle=P.bindT>0?`rgba(200,214,230,${a})`:`rgba(255,226,140,${a})`;g.lineWidth=2;g.beginPath();g.arc(Math.round(P.x+P.w/2-cam.x),Math.round(P.y+P.h/2-cam.y),r,0,7);g.stroke();g.lineWidth=1;}
  if(S.lvFx>0){const a=Math.min(1,S.lvFx);for(let i=0;i<10;i++){const xx=P.x+P.w/2-cam.x+Math.sin(i*0.63+S.time*4)*14,yy=P.y+P.h-cam.y-(2-S.lvFx)*50-i*5;g.fillStyle=`rgba(255,236,150,${a*(1-i/10)})`;g.fillRect(Math.round(xx),Math.round(yy),2,2);}}}
function drawNPCs(cam){for(const n of visNPCs()){const F=frames(n.id);const img=F['idle'+(Math.floor(S.time*2+n.c)%4)];
  const x=n.c*TS+8-CGX-cam.x,y=(n.r+1)*TS-CGY-cam.y+1;if(GameArt.has(n.id)){GameArt.draw(g,n.id,n.c*TS+8-cam.x,(n.r+1)*TS-cam.y+1,'idle',S.time,P.x<n.c*TS?-1:1,GameArt.heights[n.id]*(n.sc||1));}else if(n.sc){const sc=n.sc;g.save();g.translate(Math.round(n.c*TS+8-cam.x),Math.round((n.r+1)*TS-cam.y+1));if(P.x<n.c*TS)g.scale(-1,1);g.drawImage(img,-CGX*sc,-CGY*sc,CW*sc,CH*sc);g.restore();}else draw(g,img,x,y,P.x<n.c*TS);
  g.fillStyle='rgba(0,0,0,0.25)';g.fillRect(Math.round(n.c*TS+2-cam.x),Math.round((n.r+1)*TS-cam.y),12,2);}}
function mobKind(e){if(e.state==='bound')return 'bound';if(e.state==='tele'||e.state==='teleC'||e.state==='teleS'||e.state==='summon')return 'tele';if(e.state==='leap'||e.state==='slam'||!e.onGround)return 'leap';return 'walk';}
/* 기술 준비(tele) 때 붉은 녹틸 그림으로 바꾸는 것은 동그란 녹틸 몸일 때만. 들개·게·새 모양 등은 자기 모양의 준비 동작을 쓴다 */
function isBlobVk(vk){let v=vk,n=0;while(RAMPS[v]&&RAMPS[v].base&&RAMPS[v].base!==v&&n++<5)v=RAMPS[v].base;return !!MV[v]&&v!=='tele';}
function drawMob(e,cam){const s=e.d.s,kind=mobKind(e),fi=Math.floor(S.time*(Math.abs(e.vx)>5?8:3))%4;
  const vk=(e.state==='tele'||e.state==='teleC'||e.state==='teleS')&&isBlobVk(e.d.vk)?(e.boss?'boss':'tele'):e.d.vk;const img=mob(vk,kind,kind==='walk'?fi:0,s,e.flash>0);
  let x=e.x+e.w/2-img.width/2-cam.x,y=e.y+e.h-img.height+2-cam.y;if(e.state==='tele'||e.state==='teleC')x+=Math.round(Math.sin(S.time*60)*1);
  let a=1;if(e.gone)a=Math.max(0,e.dis/0.6);if(e.spawnFx>0)a=1-e.spawnFx/0.5;g.globalAlpha=a;
  g.fillStyle='rgba(0,0,0,0.22)';g.fillRect(Math.round(e.x-cam.x),Math.round(e.y+e.h-cam.y),e.w,2);
  draw(g,img,x,y,e.face>0);g.globalAlpha=1;
  if(e.state==='bound'&&!e.gone){const r=Math.hypot(e.x+e.w/2-P.x-P.w/2,e.y-P.y)<(e.boss?56:36);g.fillStyle=`rgba(255,231,168,${0.5+Math.sin(S.time*8)*0.3})`;g.fillRect(Math.round(e.x+e.w/2-1-cam.x),Math.round(y-6),2,4);
    if(r){g.fillStyle='#ffe7a8';g.fillRect(Math.round(e.x+e.w/2-4-cam.x),Math.round(y-14),8,7);g.fillStyle='#3a2a10';g.font='bold 7px '+F;g.textAlign='center';g.fillText('F',Math.round(e.x+e.w/2-cam.x),Math.round(y-8));g.textAlign='left';}}}
function drawDrops(cam){for(const d of drops){const ic=icon(d.id);const bob=d.onGround?Math.round(Math.sin(d.t*4)*1.5):0;let a=d.life<4?(Math.floor(d.life*6)%2?0.4:1):1;g.globalAlpha=a;
  const dx=Math.round(d.x+d.w/2-8-cam.x),dy=Math.round(d.y+d.h-14-cam.y+bob);
  if(ic.width===16)draw(g,ic,dx,dy);else{const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=true;g.drawImage(ic,dx,dy,16,16);g.imageSmoothingEnabled=sm;}g.globalAlpha=1;}}
function drawWorldThings(cam){
  drawCh4Things(cam);
  for(const pt of visPortals()){const X=pt.c*TS+8-cam.x,Y=(pt.r+1)*TS-cam.y;const lock=pt.needBoss&&!S.bossDone||!!(pt.locked&&pt.locked());
    if(SceneryArt.interact(g,lock?'locked':'portal',X,Y,38,46))continue;
    for(let i=0;i<14;i++){const a=S.time*3+i*0.45,rr=6+(i%4)*2;const xx=X+Math.cos(a)*rr,yy=Y-16+Math.sin(a)*rr*1.6;g.fillStyle=lock?(i%2?'#7a5a6a':'#3a2a34'):(i%3?'#8fe4ff':'#e8fbff');g.fillRect(Math.round(xx),Math.round(yy),2,2);}
    g.fillStyle=lock?'rgba(120,80,100,0.25)':'rgba(140,220,255,0.25)';g.beginPath();g.ellipse(X,Y-16,9,15,0,0,7);g.fill();}
  for(const t of M.torches){const X=t.c*TS-cam.x,Y=t.r*TS-cam.y,lit=S.torches[t.id];if(SceneryArt.interact(g,lit?'torch':'torchOff',X+8,Y+16,18,27))continue;g.fillStyle='#3a2818';g.fillRect(X+7,Y+4,3,12);g.fillStyle='#6a4a2e';g.fillRect(X+4,Y+2,9,3);
    if(lit){const f=Math.floor(S.time*10)%3;g.fillStyle='#ff8a2a';g.fillRect(X+5,Y-4-f,7,6+f);g.fillStyle='#ffd25a';g.fillRect(X+6,Y-2-f,5,4+f);g.fillStyle='#fff6c8';g.fillRect(X+7,Y,3,2);}
    else{g.fillStyle='#2a2422';g.fillRect(X+5,Y-1,7,3);if(Math.floor(S.time*2)%2){g.fillStyle='#ffe7a8';g.fillRect(X+8,Y-10,1,4);g.fillRect(X+8,Y-5,1,1);}}}
  if(M.lamp){const X=M.lamp.c*TS-cam.x,Y=M.lamp.r*TS-cam.y,lit=S.lampLit;if(!SceneryArt.interact(g,'lighthouse',X+8,Y+16,42,52)){g.fillStyle='#4a5262';g.fillRect(X-10,Y+6,36,10);g.fillStyle='#2e3440';g.fillRect(X-6,Y-18,28,24);
    g.fillStyle=lit?'#fff4c0':'#33404c';g.fillRect(X-3,Y-15,22,18);g.fillStyle=lit?'#ffd25a':'#24303a';for(let i=0;i<4;i++)g.fillRect(X-3,Y-13+i*4,22,1);g.fillStyle='#c8343a';g.fillRect(X-8,Y-24,32,6);g.fillRect(X+6,Y-30,4,6);}}
  for(const w of waves){g.fillStyle='#a6bcff';g.fillRect(Math.round(w.x-cam.x),Math.round(w.y-cam.y+4),w.w,6);g.fillStyle='#e8ffff';g.fillRect(Math.round(w.x-cam.x+2),Math.round(w.y-cam.y+2),w.w-4,3);}
  for(const p of proj){const X=Math.round(p.x-cam.x),Y=Math.round(p.y-cam.y);
    if(p.kind==='lightArrow'){if(typeof drawArrowG==='function')drawArrowG(X+sign(p.vx)*6,Y,Math.atan2(p.vy||0,p.vx),18,p.col||['#fff8d0','#ffd25a','#7a5a10'],1,true,30);else{g.strokeStyle='#fff4b0';g.lineWidth=2;g.beginPath();g.moveTo(X-sign(p.vx)*12,Y);g.lineTo(X+sign(p.vx)*4,Y);g.stroke();}continue;}
    if(p.kind==='hook'){const sx=P.x+P.w/2-cam.x,sy=P.y+8-cam.y,n=Math.max(1,Math.floor(Math.abs(X-sx)/4));for(let i=0;i<n;i++){g.fillStyle=i%2?'#8a6a44':'#c8a070';g.fillRect(Math.round(sx+(X-sx)*i/n),Math.round(sy+(Y-sy)*i/n),2,2);}
      g.fillStyle='#e0e8f0';g.fillRect(X-2,Y-3,4,2);g.fillRect(X+(p.vx>0?1:-3),Y-3,2,6);g.fillRect(X+(p.vx>0?-2:0),Y+2,4,1);continue;}
    g.fillStyle='rgba(255,220,120,0.35)';g.fillRect(X-5,Y-5,10,10);g.fillStyle='#ffd25a';g.fillRect(X-3,Y-3,6,6);g.fillStyle='#fff8d8';g.fillRect(X-1,Y-2,3,3);}}
function drawVFX(cam){const cx=P.x+P.w/2-cam.x,cy=P.y+P.h/2-cam.y;
  for(const v of vfx){const a=v.T?v.t/v.T:1;
    if(v.k==='beam'){const X=Math.round(v.x-cam.x),Y=Math.round(v.y-cam.y);g.fillStyle=`rgba(255,220,120,${0.35*a})`;g.fillRect(X,Y-3,v.w,v.h+6);g.fillStyle=`rgba(255,244,200,${0.9*a})`;g.fillRect(X,Y+3,v.w,v.h-6);g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(X,Y+7,v.w,2);}
    else if(v.k==='ray'){const X=Math.round(v.x-cam.x),Y=Math.round(v.y-cam.y),top=Y-120*(1-a*0.3);g.fillStyle=`rgba(255,232,160,${0.5*a})`;g.fillRect(X-4,top,8,Y-top);g.fillStyle=`rgba(255,255,240,${a})`;g.fillRect(X-1,top,3,Y-top);g.fillRect(X-6,Y-2,12,2);}
    else if(v.k==='ring'){const r=v.r1-(v.r1-v.r0)*a;g.strokeStyle=`rgba(${v.col},${a})`;g.lineWidth=2;g.beginPath();g.arc(Math.round(cx),Math.round(cy),r,0,7);g.stroke();g.lineWidth=1;}
    else if(v.k==='swirl'){for(let i=0;i<18;i++){const an=i/18*6.283+S.time*14+v.a,r=40+((i*7)%20);g.fillStyle=i%2?'#c8d2dc':'#7a8696';g.globalAlpha=a;g.fillRect(Math.round(cx+Math.cos(an)*r),Math.round(cy+Math.sin(an)*r*0.55),3,3);}g.globalAlpha=1;}
    else if(v.k==='wline'){const X0=v.x0-cam.x,Y0=v.y0-cam.y,X=v.x-cam.x,Y=v.y-cam.y;g.strokeStyle=`rgba(255,255,255,${a})`;g.lineWidth=2;g.beginPath();g.moveTo(X0,Y0);g.quadraticCurveTo((X0+X)/2,Math.min(Y0,Y)-40,X,Y);g.stroke();g.strokeStyle=`rgba(40,40,50,${a*0.6})`;g.lineWidth=1;g.stroke();}
    else if(v.k==='line'){const X=v.x-cam.x,Y=v.y-cam.y,n=Math.max(1,Math.floor(Math.hypot(X-cx,Y-cy)/5));g.globalAlpha=a;for(let i=0;i<n;i++){g.fillStyle=i%2?'#8a96a8':'#d0dae4';g.fillRect(Math.round(cx+(X-cx)*i/n),Math.round(cy+(Y-cy)*i/n),2,2);}g.globalAlpha=1;}
    else if(v.k==='stamp'){const X=Math.round(v.x-cam.x),Y=Math.round(v.y-cam.y)-20-Math.round(a*14);g.globalAlpha=Math.min(1,a*2);g.fillStyle='#3a2a1a';g.fillRect(X-4,Y-10,8,10);g.fillStyle='#c8343a';g.fillRect(X-10,Y,20,7);g.fillStyle='#ff8a7a';g.fillRect(X-8,Y+1,16,2);g.globalAlpha=1;}
    else if(v.k==='slam'){const X=Math.round(v.x-cam.x),Y=Math.round(v.y-cam.y);g.fillStyle=`rgba(230,220,200,${a})`;g.fillRect(X-14*(1.3-a),Y-2,28*(1.3-a),2);}
    else if(v.k==='slash'){const X=Math.round(v.x-cam.x),Y=Math.round(v.y-cam.y);g.strokeStyle=`rgba(255,240,200,${a})`;g.lineWidth=2;g.beginPath();
      if(v.f>0)g.arc(X,Y+14,22,v.k2?0.4:-1.2,v.k2?1.4:0.2);else g.arc(X+v.w,Y+14,22,Math.PI-(v.k2?1.4:0.2),Math.PI-(v.k2?0.4:-1.2));g.stroke();g.lineWidth=1;}}
  const ch=A(),t=S.time;
  if(ch.buf.ward){g.strokeStyle=`rgba(255,230,150,${0.5+Math.sin(t*6)*0.2})`;g.beginPath();g.ellipse(Math.round(cx),Math.round(cy),14,17,0,0,7);g.stroke();}
  if(ch.buf.guard){g.strokeStyle='rgba(160,200,255,0.7)';g.strokeRect(Math.round(cx-11),Math.round(cy-14),22,28);}
  if(ch.buf.beacon){for(let i=0;i<6;i++){const an=t*3+i;g.fillStyle='rgba(255,220,130,0.8)';g.fillRect(Math.round(cx+Math.cos(an)*13),Math.round(cy+12-((t*30+i*7)%30)),2,2);}}
  if(ch.buf.settle){g.fillStyle='rgba(255,230,150,0.8)';g.fillRect(Math.round(cx-1),Math.round(P.y-cam.y-8+Math.sin(t*8)*1),2,3);}}
function drawParts(cam){for(const p of parts){g.fillStyle=p.col;g.globalAlpha=Math.min(1,p.life*3);g.fillRect(Math.round(p.x-cam.x),Math.round(p.y-cam.y),p.dust?2:2,2);}g.globalAlpha=1;}

/* ====================== 빛 ====================== */
function light(x,y,r,col){const gr=lc.createRadialGradient(x,y,0,x,y,r);const steps=[[0,1],[0.35,0.75],[0.6,0.4],[0.8,0.15],[1,0]];
  for(const [t,a] of steps){gr.addColorStop(t,col.replace('A',a));gr.addColorStop(Math.min(1,t+0.001),col.replace('A',a));}lc.fillStyle=gr;lc.fillRect(x-r,y-r,r*2,r*2);}
function drawLight(cam){const b=wb();if(b>=0.98||M.shade)return;const amb=mixN('#4a5478','#ffffff',Math.pow(b,0.8));
  lc.globalCompositeOperation='source-over';const gr=lc.createLinearGradient(0,0,0,H);gr.addColorStop(0,toRGB(amb.map(v=>Math.min(255,v+40))));gr.addColorStop(1,toRGB(amb));lc.fillStyle=gr;lc.fillRect(0,0,W,H);
  lc.globalCompositeOperation='lighter';const px=P.x+P.w/2-cam.x,py=P.y+8-cam.y,ch=A();
  light(px,py,(70+ch.L*0.9)*(P.inInk?0.5:1)*(M.noLamp?0.25:1)*(M.bigLamp?1.6:1),'rgba(255,200,120,A)');
  for(const t of M.torches)if(S.torches[t.id])light(t.c*TS+8-cam.x,t.r*TS-cam.y,110,'rgba(255,170,90,A)');
  ch6Lights(cam);ch7Lights(cam);ch8Lights(cam);engLights(cam);followerLights(cam);
  if(M.brazier)light(M.brazier.c*TS+8-cam.x,(M.brazier.r+1)*TS-10-cam.y,90,'rgba(255,140,80,A)');
  if(M.bigTorch&&(S.c4.fire||S.c4.done))light(M.bigTorch.c*TS+8-cam.x,M.bigTorch.r*TS-130-cam.y,240,'rgba(255,210,140,A)');
  for(const pt of visPortals())light(pt.c*TS+8-cam.x,(pt.r+1)*TS-16-cam.y,46,'rgba(110,200,255,A)');
  for(const p of proj)light(p.x-cam.x,p.y-cam.y,40,'rgba(255,210,120,A)');
  for(const v of vfx){if(v.k==='beam')light(v.x+v.w/2-cam.x,v.y-cam.y,v.w*0.7,'rgba(255,220,140,A)');if(v.k==='ray')light(v.x-cam.x,v.y-30-cam.y,50,'rgba(255,230,160,A)');}
  for(const e of enemies)if(e.state==='bound'&&!e.gone)light(e.x+e.w/2-cam.x,e.y-cam.y,30,'rgba(255,230,160,A)');
  if(M.id==='town')for(const [c,r] of [[9,15],[21,14],[32,15],[57,14]])light(c*TS-cam.x,r*TS-cam.y,60,'rgba(255,200,120,A)');
  if(M.lamp&&S.lampLit)light(M.lamp.c*TS+8-cam.x,M.lamp.r*TS-cam.y,220,'rgba(255,240,180,A)');
  lc.globalCompositeOperation='source-over';g.globalCompositeOperation='multiply';g.drawImage(LC,0,0);g.globalCompositeOperation='source-over';}

function renderWorld(){const cam=S.cam;let sx=0,sy=0;if(S.shake>0){sx=Math.round(rnd(-S.shake,S.shake));sy=Math.round(rnd(-S.shake,S.shake));}
  const cx={x:Math.round(cam.x+sx),y:Math.round(cam.y+sy)};
  g.setTransform(1,0,0,1,0,0);drawBG(cx);renderLevel();g.drawImage(lvCanvas,-cx.x,-cx.y);
  drawWorldThings(cx);drawNPCs(cx);drawDrops(cx);for(const e of enemies)drawMob(e,cx);drawFollowers(cx);drawShadeUnder(cx);drawPlayer(cx);drawShadeOver(cx);drawVFX(cx);drawParts(cx);
  drawLight(cx);
  if(S.flash>0){g.fillStyle=`rgba(255,248,220,${Math.min(1,S.flash)})`;g.fillRect(0,0,W,H);}}
