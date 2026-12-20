'use strict';
/* ====================== 기본 ====================== */
const W=480,H=270,TS=16;
const game=document.getElementById('game');let g=game.getContext('2d'); /* let: 몬스터 픽셀아트 변환(p9zzzzzi_pixel_mobs)이 잠시 그림판을 바꿔 그린다 */
const hudC=document.getElementById('hud'),u=hudC.getContext('2d');
g.imageSmoothingEnabled=false;
const LC=document.createElement('canvas');LC.width=W;LC.height=H;const lc=LC.getContext('2d');
const F='"Noto Sans KR",system-ui,sans-serif',FD='"Gowun Batang",serif';
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const sign=v=>v<0?-1:1;
const rnd=(a,b)=>a+Math.random()*(b-a);
function hex(c){c=c.replace('#','');return [parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)];}
function mixN(a,b,t){const A=hex(a),B=hex(b);return A.map((v,i)=>Math.round(v+(B[i]-v)*t));}
const toRGB=n=>'rgb('+n[0]+','+n[1]+','+n[2]+')';
function h2(c,r){let n=(Math.imul(c|0,374761393)+Math.imul(r|0,668265263))>>>0;n=Math.imul(n^(n>>>13),1274126177)>>>0;return (n&0xffff)/65536;}
function mkC(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function outlineC(c,col){const x=c.getContext('2d');const d=x.getImageData(0,0,c.width,c.height);const a=d.data,w=c.width,h=c.height;
  const o=new Uint8Array(w*h);for(let i=0;i<w*h;i++)o[i]=a[i*4+3]>0?1:0;const C=hex(col);
  for(let y=0;y<h;y++)for(let x2=0;x2<w;x2++){const i=y*w+x2;if(o[i])continue;
    if((x2>0&&o[i-1])||(x2<w-1&&o[i+1])||(y>0&&o[i-w])||(y<h-1&&o[i+w])){a[i*4]=C[0];a[i*4+1]=C[1];a[i*4+2]=C[2];a[i*4+3]=255;}}
  x.putImageData(d,0,0);return c;}
function whiteC(src){const c=mkC(src.width,src.height),x=c.getContext('2d');x.drawImage(src,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#ffffff';x.fillRect(0,0,c.width,c.height);return c;}
function draw(ctx,cnv,x,y,flip){x=Math.round(x);y=Math.round(y);if(!flip)ctx.drawImage(cnv,x,y);else{ctx.save();ctx.translate(x+cnv.width,y);ctx.scale(-1,1);ctx.drawImage(cnv,0,0);ctx.restore();}}

/* ====================== 팔레트(밝기에 따라) ====================== */
const PD={sky:['#060b16','#0a1424','#0f1f33','#16303f','#20404b'],sea:'#0e2a36',seaLt:'#173c4a',seaHi:'#4f8e94',far:'#101f2c',farRim:'#2c4a5c',near:'#0b1822',town:'#0a161f',
  cloudLt:'#2a3c4e',cloudDk:'#16222f',
  tile:'#4a565c',tileLt:'#71817f',tileDk:'#29323a',mortar:'#161c22',moss:'#3c7556',mossLt:'#5f9c74',wood:'#6b4a2e',woodLt:'#8f6a44',woodDk:'#3a2818',
  grass:'#2f6e4c',grassLt:'#56a06a',grassDk:'#1d4a34',dirt:'#3c2c26',dirtLt:'#5a4236',dirtDk:'#231918',pine:'#0e2622',pineLt:'#1f443a',
  burnt:'#2c2428',burntLt:'#4c3c3c',burntDk:'#181216',ash:'#5a5254',
  wall:'#2b3740',wallDk:'#1e272f',timber:'#171c21',roof:'#212b37',roofLt:'#2f3c4b',towerA:'#7d8b88',towerB:'#6a3330',towerDk:'#2b3338',towerIn:'#141b21',towerInLt:'#1c252c',
  water:'#0b2530',waterLt:'#2c6674',iron:'#2e3440',ironLt:'#4a5262'};
const PB={sky:['#45578d','#7f73a0','#cf8679','#f1ae7e','#ffe1ad'],sea:'#3b7290',seaLt:'#5a93a8',seaHi:'#d8f2ea',far:'#5d6c96',farRim:'#b2bcd6',near:'#475478',town:'#4a5470',
  cloudLt:'#fff0dc',cloudDk:'#e2a796',
  tile:'#908f86',tileLt:'#cfcfbc',tileDk:'#5c5d57',mortar:'#3d3e39',moss:'#6aa65c',mossLt:'#a8dc82',wood:'#a0744a',woodLt:'#cfa06a',woodDk:'#5e4228',
  grass:'#62b252',grassLt:'#a6e47a',grassDk:'#3c7a3a',dirt:'#94704e',dirtLt:'#b88e62',dirtDk:'#5e4632',pine:'#2e5a44',pineLt:'#4e8a62',
  burnt:'#6a5a56',burntLt:'#9a847a',burntDk:'#3e3432',ash:'#b0a8a0',
  wall:'#d3c19e',wallDk:'#ad9a74',timber:'#5e4430',roof:'#a0503e',roofLt:'#c8705a',towerA:'#f2e8d4',towerB:'#bf4a40',towerDk:'#8a8478',towerIn:'#4a4a50',towerInLt:'#5a5a60',
  water:'#3a7f95',waterLt:'#a6e0de',iron:'#4e5462',ironLt:'#7c8494'};
function palette(b){const o={};for(const k in PD){o[k]=Array.isArray(PD[k])?PD[k].map((c,i)=>toRGB(mixN(c,PB[k][i],b))):toRGB(mixN(PD[k],PB[k],b));}return o;}

/* ====================== 2등신 캐릭터 ====================== */
const LOOK={
  seon:{kind:'seon',skin:['#ffe2c4','#f2b896','#c98466'],hair:['#a8704a','#74482c','#45281a'],eye:'#5a3418',coat:['#7fcab6','#55a090','#336a60'],scarf:['#ffd673','#ef9a32','#a85c1a'],
        pants:['#5a6482','#414a66','#2a3046'],boot:['#9a6a42','#6a4226','#3e2616']},
  bran:{kind:'bran',skin:['#f6caa6','#d49a76','#9a644a'],hair:['#dfe2e6','#a8aeb6','#6c7078'],eye:'#283240',coat:['#7a8eaa','#5a6e88','#3a4a5e'],scarf:['#44546e','#2e3a50','#1e2636'],
        pants:['#3e4452','#2c313c','#1c2028'],boot:['#5a4840','#3a2e28','#201814'],hat:['#4a5a72','#2e384c','#1a2030'],brass:['#f6d27a','#b98c38']},
  nel:{kind:'nel',skin:['#f8d6b2','#dca684','#a06e52'],hair:['#f2eee6','#c8c0b4','#8e867a'],eye:'#4a3a2a',coat:['#96b882','#6e925e','#4c6a40'],scarf:['#96b882','#6e925e','#4c6a40'],
        pants:['#a88262','#82624a','#5a402c'],boot:['#6a4a32','#4a321e','#2a1a10'],apron:['#f2eada','#cfc4a6'],skirt:true},
  bart:{kind:'bart',skin:['#f4c8a2','#d29a74','#98644a'],hair:['#6a4a30','#4a321e','#2c1c10'],eye:'#3a2618',coat:['#c98a52','#a06a3a','#704626'],scarf:['#e6dcc0','#c2b496','#8a7e62'],
        pants:['#5a5048','#423a34','#2a2420'],boot:['#5a4030','#3e2a1e','#221610'],apron:['#f0e6cc','#cdbf9c'],wide:2}
};
const CW=36,CH=48,CGX=18,CGY=45;
const dkR=r=>[r[1],r[2],r[2]];
function drawChibi(L,ps){
  const c=mkC(CW,CH),x=c.getContext('2d');
  const px=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),w||1,h||1);};
  const bob=ps.bob||0,lean=ps.lean||0,hx=CGX+lean;
  const hipY=CGY-5+bob,shY=CGY-14+bob,top=CGY-29+bob;
  function limb(x0,y0,x1,y1,R,w){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);
    for(let i=0;i<=n;i++){const X=Math.round(x0+(x1-x0)*i/n),Y=Math.round(y0+(y1-y0)*i/n);for(let k=0;k<w;k++)px(k===0?R[2]:k===w-1?R[0]:R[1],X-(w>>1)+k,Y);}}
  function leg(p,back){const R=back?dkR(L.pants):L.pants,B=back?dkR(L.boot):L.boot;const sx=hx+(back?-2:1),fx=hx+p.fx,fy=CGY-(p.lift||0);
    limb(sx,hipY,fx,fy-1,R,3);px(B[1],fx-2,fy-1,5,2);px(B[0],fx-1,fy-1,3,1);px(B[2],fx-2,fy,6,1);}
  function arm(p,back){const R=back?dkR(L.coat):L.coat;const sx=hx+(back?-3:2),sy=shY+2;const hX=hx+p.hx,hY=shY+p.hy;
    limb(sx,sy,hX,hY,R,3);px(back?L.skin[1]:L.skin[0],hX-1,hY,3,3);px(L.skin[2],hX-1,hY+2,1,1);return [hX,hY];}
  function lantern(X,Y,dim){px('#2a2018',X,Y+2,1,1);px('#5c4a34',X-2,Y+3,5,1);px('#3a2c20',X-2,Y+4,1,4);px('#3a2c20',X+2,Y+4,1,4);
    px(dim?'#b08840':'#ffe39a',X-1,Y+4,3,4);px(dim?'#c89a4c':'#fffbe0',X,Y+5,1,2);px('#5c4a34',X-2,Y+8,5,1);}
  function hook(X,Y,a){const ca=Math.cos(a),sa=Math.sin(a);const ex=X+ca*13,ey=Y+sa*13;limb(X-ca*3,Y-sa*3,ex,ey,['#e0b07a','#a87a4e','#6a4a2c'],2);
    const pa=a-Math.PI/2;for(let k=0;k<5;k++){const t=k/4;px(k<2?'#f0f6fa':'#a4b0bc',ex+ca*(1-t*2.2)+Math.cos(pa)*(t*4.5),ey+sa*(1-t*2.2)+Math.sin(pa)*(t*4.5),1,1);}}
  /* 뒤 팔, 다리 */
  const hb=arm(ps.ab,true);if(ps.backItem==='lantern')lantern(hb[0],hb[1],true);
  if(!L.skirt){leg(ps.lb,true);leg(ps.lf,false);}
  /* 몸통 */
  const hem=L.skirt?CGY-1:hipY+1,wide=L.wide||0;
  for(let y=shY;y<=hem;y++){const t=(y-shY)/Math.max(1,hem-shY);const w=Math.round(9+wide+t*(L.skirt?5:2));const x0=Math.round(hx-4-wide/2-t*(L.skirt?2.5:1)+lean*(1-t)*0.3);
    for(let i=0;i<w;i++){let col=i===0?L.coat[2]:(i>=w-2?L.coat[0]:L.coat[1]);
      if(L.skirt&&y>hipY-2)col=i===0?L.pants[2]:(i>=w-2?L.pants[0]:L.pants[1]);
      if(L.apron&&y>=shY+3&&i>=w-6&&i<w-1)col=(y%3)?L.apron[0]:L.apron[1];
      px(col,x0+i,y);}
    if(y===hem)px(L.coat[2],x0,y,w,1);}
  if(!L.skirt){px(dkR(L.coat)[1],hx-4-wide/2,hipY-1,10+wide,1);}
  if(L.kind==='seon'){const s=ps.scarf||0;px(L.scarf[1],hx-5,shY-1,11,3);px(L.scarf[0],hx-1,shY-1,5,1);px(L.scarf[2],hx-5,shY+1,3,1);
    px(L.scarf[1],hx-7,shY+1+s,3,2);px(L.scarf[2],hx-9,shY+2+s,2,2);px(L.scarf[1],hx-10,shY+3+s*2,1,1);px('#5a4630',hx-3,hipY-1,3,1);}
  if(L.kind==='bran'){px(L.scarf[1],hx-5,shY-1,11,2);px(L.brass[0],hx+3,shY+3,1,1);px(L.brass[0],hx+3,shY+6,1,1);px(L.brass[1],hx-1,hipY-1,3,1);
    px('#9aa4b0',hx-6,hipY,3,2);px('#c8d2dc',hx-5,hipY+1,1,1);}
  if(L.kind==='nel'||L.shawl){px(L.coat[0],hx-5,shY-1,11,3);px(L.coat[2],hx-6,shY+1,2,4);}
  if(L.kind==='bart'||L.kind==='sar'){px(L.scarf[0],hx-4,shY-1,9,2);}
  /* 머리 */
  const x0=hx-7+(ps.headDX||0),INS=[4,2,1,1,0,0,0,0,0,0,0,1,2,4];
  for(let r=0;r<14;r++){const ins=INS[r];for(let i=ins;i<15-ins;i++)px(i<=1||r>=12?L.skin[1]:L.skin[0],x0+i,top+r,1,1);}
  px(L.skin[1],x0+3,top+7,2,3);px(L.skin[2],x0+3,top+9,1,1);
  const eyeY=top+7;
  for(const ex of [x0+7,x0+11]){if(ps.blink||L.closed){px('#2a1a14',ex,eyeY+2,2,1);}else{px('#22140e',ex,eyeY,2,3);px(L.eye,ex,eyeY+2,2,1);px('#ffffff',ex+1,eyeY,1,1);}}
  if(L.kind!=='bran'&&L.kind!=='sar'&&!L.noBlush){px('#f6a896',x0+6,eyeY+4,2,1);px('#f6a896',x0+13,eyeY+4,1,1);px('#b0604e',x0+10,eyeY+5,2,1);}
  const Hh=L.hair,HK=L.hs||L.kind;
  if(HK==='seon'){
    const rows=[[3,12],[1,14],[0,15],[-1,16],[-1,16],[-1,5]];
    rows.forEach(([a,b],k)=>{for(let i=a;i<b;i++)px(k<2&&i>3&&i<10?Hh[0]:Hh[1],x0+i,top-2+k,1,1);});
    for(let r=4;r<11;r++)px(r<9?Hh[1]:Hh[2],x0-1,top+r,r<8?4:3,1);
    [[5,1],[6,2],[8,1],[9,1],[10,2],[12,1],[13,2],[14,1],[15,1]].forEach(([i,hh])=>px(Hh[1],x0+i,top+4,1,hh));
    px(Hh[2],x0+6,top+5,1,1);px(Hh[2],x0+10,top+5,1,1);px(Hh[2],x0+13,top+5,1,1);
    [[4,-3],[7,-4],[8,-3],[11,-3],[13,-2],[2,-2]].forEach(([i,j])=>px(Hh[0],x0+i,top+j,1,1));
    px(Hh[0],x0+4,top-1,5,1);px(Hh[2],x0-1,top+10,2,1);
    px(Hh[2],x0+7,eyeY-2,2,1);px(Hh[2],x0+11,eyeY-2,2,1);}
  if(L.kind==='bran'){const T=L.hat;
    for(let r=2;r<11;r++)px(Hh[r<6?1:2],x0-1,top+r,4,1);
    for(let r=10;r<16;r++){const a=r===15?7:5;for(let i=a;i<16;i++)px(i>12?Hh[0]:Hh[1],x0+i,top+r,1,1);}px(Hh[0],x0+8,top+10,7,1);
    px(Hh[1],x0+7,eyeY-1,3,1);px(Hh[1],x0+11,eyeY-1,3,1);
    for(let r=-6;r<=0;r++){for(let i=1;i<14;i++)px(i>=10?T[0]:(i<=2?T[2]:T[1]),x0+i,top+r,1,1);}
    px(T[2],x0+1,top-1,13,1);px(L.brass[0],x0+9,top-1,3,1);px(T[0],x0+4,top-6,6,1);
    for(let i=-3;i<19;i++)px(i>13?T[0]:T[1],x0+i,top+1,1,1);px(T[2],x0-3,top+2,22,1);}
  if(HK==='nel'||HK==='bob'||HK==='braids'){
    [[2,13],[0,15],[-1,16],[-1,16],[-1,6]].forEach(([a,b],k)=>{for(let i=a;i<b;i++)px(k<2&&i>3&&i<10?Hh[0]:Hh[1],x0+i,top-1+k,1,1);});
    for(let r=4;r<10;r++)px(r<8?Hh[1]:Hh[2],x0-1,top+r,3,1);[[9,2],[10,1],[13,1],[14,2]].forEach(([i,hh])=>px(Hh[1],x0+i,top+3,1,hh));
    if(HK==='braids'){for(let r=8;r<17;r++){px(r%2?Hh[1]:Hh[0],x0-2,top+r,3,1);px(r%2?Hh[0]:Hh[1],x0+14,top+r,3,1);}px(L.scarf[0],x0-2,top+17,3,2);px(L.scarf[0],x0+14,top+17,3,2);}
    else if(HK==='bob'){for(let r=4;r<11;r++)px(Hh[2],x0+13,top+r,3,1);}else for(let dy=-3;dy<=3;dy++){const ww=Math.floor(Math.sqrt(10-dy*dy));px(dy<0?Hh[0]:Hh[1],x0+2-ww,top-4+dy,ww*2+1,1);}}
  if(HK==='scarf'){const Sc=L.scarf;[[2,13],[0,15],[-1,16],[-1,16],[-1,7]].forEach(([a,b],k)=>{for(let i=a;i<b;i++)px(k<2&&i>4&&i<10?Sc[0]:Sc[1],x0+i,top-1+k,1,1);});
    for(let r=4;r<12;r++)px(r<9?Sc[1]:Sc[2],x0-1,top+r,3,1);px(Sc[2],x0-3,top+10,3,3);px(Hh[1],x0+8,top+4,5,1);px(Sc[2],x0-1,top+3,16,1);}
  if(HK==='bart'){
    [[2,13],[0,15],[-1,16],[-1,18],[8,19]].forEach(([a,b],k)=>{for(let i=a;i<b;i++)px(k===4?Hh[2]:(k<2&&i>3&&i<10?Hh[0]:Hh[1]),x0+i,top-1+k,1,1);});
    for(let r=3;r<9;r++)px(Hh[2],x0-1,top+r,3,1);px(Hh[1],x0+8,eyeY+4,6,1);px(Hh[2],x0+8,eyeY+5,2,1);px(Hh[2],x0+12,eyeY+5,2,1);}
  /* 앞 팔과 물건 */
  const hf=arm(ps.af,false);
  if(ps.item==='lantern')lantern(hf[0],hf[1],false);
  else if(ps.item==='hook')hook(hf[0],hf[1],ps.itemA||0);
  else if(ps.item==='bow'){px('#6a4a2e',hf[0]-1,hf[1],11,2);px('#8a6a44',hf[0],hf[1],9,1);px('#9aa4b0',hf[0]+9,hf[1]-4,2,10);px('#d8d0c0',hf[0]+8,hf[1]-3,1,8);}
  else if(ps.item==='chain'){px('#c8d2dc',hf[0]-1,hf[1]-1,3,1);px('#7a8696',hf[0]+1,hf[1]+2,2,1);px('#c8d2dc',hf[0]+2,hf[1]+3,1,2);}
  if(L.band)px('#d8342a',hf[0]-1,hf[1]-2,3,2);
  if(L.cracks){for(const [a,b,l] of [[3,3,3],[12,5,2],[5,11,2],[10,1,2]])for(let i=0;i<l;i++)px('#ff6a2a',x0+a+i,top+b+(i%2),1,1);px('#ff8a3a',hf[0],hf[1]-1,2,1);}
  if(L.fists){px('#ff5a1a',hf[0]-1,hf[1]-1,4,4);px('#ffd04a',hf[0],hf[1],2,2);}
  if(L.ink){px('#3a6ad8',hf[0],hf[1],1,1);px('#c83a8a',hf[0]+1,hf[1]+1,1,1);}
  return outlineC(c,'#120c14');
}
function cpose(o){return Object.assign({bob:0,lean:0,lf:{fx:2},lb:{fx:-2},af:{hx:4,hy:7},ab:{hx:-4,hy:7},item:null,itemA:0,scarf:0},o);}
function chibiFrames(id){const L=LOOK[id],F={};const hold=L.hold||(id==='seon'||id==='nel'?'lantern':id==='bran'?'chain':null);
  for(let i=0;i<4;i++)F['idle'+i]=drawChibi(L,cpose({bob:i>=2?1:0,item:hold,scarf:i%2,blink:i===3}));
  for(let i=0;i<6;i++){const ph=i/6*Math.PI*2;const lg=(p,o)=>({fx:Math.round(Math.cos(p)*3)+o,lift:Math.max(0,Math.round(Math.sin(p)*2.4))});
    F['run'+i]=drawChibi(L,cpose({bob:(i%3===0)?1:0,lean:1,lf:lg(ph,1),lb:lg(ph+Math.PI,-1),af:{hx:Math.round(-Math.cos(ph)*4)+2,hy:6},ab:{hx:Math.round(Math.cos(ph)*4)-3,hy:6},item:hold,scarf:i%2}));}
  F.jump=drawChibi(L,cpose({lf:{fx:3,lift:3},lb:{fx:-2,lift:1},af:{hx:6,hy:1},ab:{hx:-6,hy:2},item:hold,scarf:1}));
  F.fall=drawChibi(L,cpose({lf:{fx:2},lb:{fx:-3,lift:2},af:{hx:6,hy:-2},ab:{hx:-6,hy:-1},item:hold}));
  F.dash=drawChibi(L,cpose({lean:2,lf:{fx:4,lift:1},lb:{fx:-5,lift:2},af:{hx:-3,hy:6},ab:{hx:-6,hy:5},scarf:1}));
  F.hurt=drawChibi(L,cpose({lean:-2,af:{hx:5,hy:-2},ab:{hx:-6,hy:-1},blink:true}));
  F.climb0=drawChibi(L,cpose({lf:{fx:1,lift:2},lb:{fx:-1},af:{hx:2,hy:-4},ab:{hx:-1,hy:-1}}));
  F.climb1=drawChibi(L,cpose({lf:{fx:1},lb:{fx:-1,lift:2},af:{hx:2,hy:-1},ab:{hx:-1,hy:-4}}));
  const wpn=id==='seon'?'hook':'chain',bk=id==='seon'?'lantern':null,fwd={lf:{fx:4},lb:{fx:-4}};
  F.a1w=drawChibi(L,cpose({lean:-1,af:{hx:-4,hy:-3},ab:{hx:-3,hy:7},item:wpn,itemA:-2.4,backItem:bk}));
  F.a1s=drawChibi(L,cpose(Object.assign({lean:2,af:{hx:8,hy:4},ab:{hx:-5,hy:6},item:wpn,itemA:0.35,backItem:bk,scarf:1},fwd)));
  F.a2w=drawChibi(L,cpose({af:{hx:5,hy:9},ab:{hx:-4,hy:6},item:wpn,itemA:1.1,backItem:bk}));
  F.a2s=drawChibi(L,cpose(Object.assign({lean:1,af:{hx:7,hy:-4},ab:{hx:-5,hy:6},item:wpn,itemA:-1.0,backItem:bk,scarf:1},fwd)));
  F.a3w=drawChibi(L,cpose({lean:-1,bob:-1,af:{hx:-1,hy:-7},ab:{hx:-5,hy:5},item:wpn,itemA:-1.9,backItem:bk}));
  F.a3s=drawChibi(L,cpose({lean:3,bob:1,lf:{fx:5},lb:{fx:-5},af:{hx:9,hy:3},ab:{hx:-6,hy:5},item:wpn,itemA:0.6,backItem:bk,scarf:1}));
  F.cast=drawChibi(L,cpose(Object.assign({lean:1,af:{hx:8,hy:-1},ab:{hx:-5,hy:6},item:id==='bran'?'chain':null,scarf:1},fwd)));
  for(const k in F)F[k+'_w']=whiteC(F[k]);return F;}
const FR={};function frames(id){if(GameArt.has(id)){
 const cacheKey='art:'+id;if(FR[cacheKey])return FR[cacheKey];
 const poses=chibiFrames(id),out={};for(const k of Object.keys(poses)){const c=document.createElement('canvas');c.width=CW;c.height=CH;const ctx=c.getContext('2d');const m=k.match(/(idle|run)(\d)/);GameArt.draw(ctx,id,CGX,CGY,k,m?Number(m[2])/(m[1]==='run'?9:3):0,1);out[k]=c;}return FR[cacheKey]=out;
 }return FR[id]||(FR[id]=chibiFrames(id));}

/* ====================== 녹틸(둥근 그림자 짐승) ====================== */
const MV={norm:{b:['#4a5a86','#2e3858','#1a2038'],rim:'#90a8e6',glow:'#dcfcff',leg:'#141a2e'},
  burnt:{b:['#5a4656','#3a2a3a','#201620'],rim:'#c08a7a',glow:'#ffd0a0',leg:'#140c14',ember:'#ff8a3a'},
  red:{b:['#8a3440','#5a1e28','#341016'],rim:'#ff8a7a',glow:'#fff0c0',leg:'#240a10'},
  tele:{b:['#7a3a52','#4e2238','#2c1222'],rim:'#ffb080',glow:'#ffd090',leg:'#200c18'},
  boss:{b:['#3e4c7a','#252e52','#121832'],rim:'#a6bcff',glow:'#e8ffff',leg:'#0c1022'},
  shadow:{b:['#56566a','#3a3a48','#222230'],rim:'#b0b0c8',glow:'#c0c6d6',leg:'#18181e'}};
function blobFrame(vk,kind,fi,s){
  const V=MV[vk],w=Math.round(34*s)+2,h=Math.round(28*s)+2,c=mkC(w,h),x=c.getContext('2d');
  const px=(col,a,b,ww,hh)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.max(1,Math.round(ww||1)),Math.max(1,Math.round(hh||1)));};
  const G=h-2;let rx=11*s,ry=8*s,cx=w/2;
  const k=[0,1,0,-1][fi%4];
  if(kind==='walk'){ry-=k*0.7*s;rx+=k*0.7*s;}
  if(kind==='tele'){ry*=0.78;rx*=1.14;}if(kind==='leap'){ry*=1.16;rx*=0.88;}if(kind==='bound'){ry*=0.62;rx*=1.16;}
  const legH=kind==='bound'?1*s:kind==='leap'?4*s:3*s;let cy=G-legH-ry+2*s;
  /* 다리 */
  if(kind!=='bound')[-7,-3,3,7].forEach((o,i)=>{const lift=kind==='walk'&&((i+fi)%2)?1*s:0;const lx=cx+o*s;px(V.leg,lx-1.5*s,cy+ry*0.6,3*s,G-(cy+ry*0.6)-lift+1);px(V.rim,lx-1.5*s,G-lift,3*s,1);});
  /* 몸 마스크 */
  const M=new Uint8Array(w*h);const bumps=[];for(let i=0;i<7;i++){const a=Math.PI*(1.08+i*0.14);bumps.push([cx+Math.cos(a)*rx*0.82,cy+Math.sin(a)*ry*0.8,(2.4+h2(i,fi)*1.2)*s]);}
  bumps.push([cx+rx*0.7,cy-ry*0.9,2.2*s]);
  for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++){const on=((X+.5-cx)/rx)**2+((Y+.5-cy)/ry)**2<=1||bumps.some(([bx,by,br])=>(X+.5-bx)**2+(Y+.5-by)**2<=br*br);if(on)M[Y*w+X]=1;}
  const topY=cy-ry-3*s;
  for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++){if(!M[Y*w+X])continue;const rel=(Y-topY)/(ry*2+3*s),d=((X+Y)&1)?0.05:-0.05;
    let col=rel+d<0.36?V.b[0]:rel+d<0.74?V.b[1]:V.b[2];if(Y===0||!M[(Y-1)*w+X])col=V.rim;
    if(V.ember&&h2(X,Y)<0.025&&rel>0.3)col=V.ember;px(col,X,Y,1,1);}
  /* 볼 아래 그림자 */
  for(let X=0;X<w;X++){for(let Y=h-1;Y>=0;Y--){if(M[Y*w+X]){if(Y>cy)px(V.b[2],X,Y,1,1);break;}}}
  /* 목 자리의 연기 */
  for(let i=0;i<4;i++){const sx=cx+rx*0.62+Math.sin(i*1.3+fi)*1.2*s,sy=cy-ry-1*s-i*1.6*s;px(i<2?V.b[0]:V.rim,sx,sy,(i<2?2:1)*s,s);}
  /* 빚을 세는 금 */
  /* 등에 새긴 작은 빚 눈금 */
  const ts=Math.max(1,Math.round(s));const tg=vk==='boss'?[[cx+3*s,cy-5*s],[cx+7*s,cy-2*s]]:[[cx+4*s,cy-4*s]];
  for(const [gx,gy] of tg){for(let i=0;i<4;i++)px(V.glow,gx+i*2*ts,gy,ts,4*ts);for(let i=0;i<8*ts;i++)px(V.glow,gx-ts+i,gy+4*ts-1-Math.floor(i*4*ts/(8*ts)),1,1);}
  /* 큰 눈(왼쪽을 본다) */
  const ex=[cx-8.5*s,cx-2.8*s],ey=cy-2.5*s,ew=Math.max(4,Math.round(4*s)),eh=Math.max(5,Math.round(5*s));
  if(kind==='bound'){for(const e of ex){for(let i=0;i<ew;i++){px('#ffffff',e+i,ey+eh/2-Math.abs(i-ew/2+0.5)*0.7,1,1);}}}
  else if(kind==='tele'){for(const e of ex){px('#ffffff',e,ey+1*s,ew,eh-1*s);px('#1a0a10',e,ey+1*s,ew,Math.max(1,s));px('#1a0a10',e+ew*0.2,ey+2*s,ew*0.6,eh-2.4*s);}}
  else for(const e of ex){const E=Math.round(e),Y0=Math.round(ey);px('#ffffff',E+1,Y0,ew-2,eh);px('#ffffff',E,Y0+1,ew,eh-2);const ph=Math.max(3,Math.round(eh*0.6));px('#141020',E+1,Y0+eh-ph,ew-2,ph-1);px('#ffffff',E+1,Y0+eh-ph,1,1);}
  if(kind!=='bound'&&kind!=='tele'){px('#ff9aae',ex[0]-2*s,ey+eh+0.5*s,2*s,1*s);px('#ff9aae',ex[1]+ew+0.6*s,ey+eh+0.5*s,2*s,1*s);px(V.b[2],ex[0]+ew+0.3*s,ey+eh+1.4*s,2*s,Math.max(1,s*0.8));}
  outlineC(c,'#05060c');return c;}
const MC={};function mob(vk,kind,fi,s,white){const key=vk+kind+fi+s+(white?'w':'');if(!MC[key])MC[key]=white?whiteC(mob(vk,kind,fi,s,false)):blobFrame(vk,kind,fi,s);return MC[key];}

/* ====================== 아이템 아이콘 ====================== */
const IC={};
function icon(id){if(IC[id])return IC[id];const it=ITEMS[id]||{icon:'coin'};const c=mkC(16,16),x=c.getContext('2d');const px=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w||1,h||1);};
  const disc=(cx,cy,r,col)=>{x.fillStyle=col;for(let dy=-r;dy<=r;dy++){const w=Math.floor(Math.sqrt(r*r-dy*dy+.5));x.fillRect(cx-w,cy+dy,w*2+1,1);}};
  const k=it.icon,col=it.color||['#ff6a5a','#c8343a','#7a1a22'];
  if(k==='coin'){disc(8,8,5,'#a8701c');disc(8,8,4,'#ffd24a');px('#fff2a8',6,5,2,1);px('#fff2a8',5,6,1,2);px('#a8701c',7,7,3,3);px('#ffe58a',8,8,1,1);}
  else if(k==='potion'){px('#8a5a32',6,2,4,2);px('#d8e6ee',6,4,4,2);disc(8,10,4,'#d8e6ee');disc(8,10,3,col[1]);px(col[0],6,8,2,2);px('#ffffff',6,8,1,1);px(col[2],8,12,3,1);}
  else if(k==='herb'){for(let i=0;i<4;i++){px('#3a7a3a',4+i*2,6+((i*3)%4),2,6);px('#7ac86a',4+i*2,6+((i*3)%4),1,3);}px('#ffffff',5,4,2,2);px('#ffffff',10,5,2,2);px('#f4e48a',5,4,1,1);px('#8a6a3a',5,12,6,2);}
  else if(k==='pouch'){disc(8,10,4,col[1]);px(col[0],6,8,2,2);px(col[2],5,5,6,2);px('#c8a46a',6,6,4,1);px(col[2],7,3,2,2);}
  else if(k==='crystal'){x.beginPath();x.moveTo(8,2);x.lineTo(12,8);x.lineTo(8,14);x.lineTo(4,8);x.closePath();x.fillStyle=col[1];x.fill();
    x.beginPath();x.moveTo(8,2);x.lineTo(8,14);x.lineTo(4,8);x.closePath();x.fillStyle=col[0];x.fill();px('#ffffff',7,5,1,2);}
  else if(k==='hat'){disc(8,9,5,col[1]);x.clearRect(0,10,16,6);px(col[2],2,10,12,3);px(col[0],4,5,4,2);px(col[0],3,10,10,1);}
  else if(k==='coat'){px(col[1],4,3,8,11);px(col[2],2,4,3,7);px(col[2],11,4,3,7);px(col[0],5,3,2,10);px(col[2],8,4,1,9);px('#e8c060',9,6,1,1);px('#e8c060',9,9,1,1);}
  else if(k==='boot'){px(col[1],5,2,5,9);px(col[1],5,10,8,3);px(col[0],6,3,2,7);px(col[2],5,13,9,1);px(col[2],5,6,5,1);}
  else if(k==='hook'){for(let i=0;i<10;i++)px(i<2?'#5a3c22':'#b48250',3+i,12-i,2,2);px('#e0e8f0',12,2,2,1);px('#e0e8f0',13,3,1,3);px('#a0acb8',11,5,2,1);}
  else if(k==='chain'){for(let i=0;i<5;i++){px(i%2?'#7a8696':'#c8d2dc',3+i*2,11-i*2,2,2);}disc(12,4,2,'#5a6070');px('#9aa4b0',11,3,1,1);}
  else if(k==='ring'){disc(8,9,4,col[1]);disc(8,9,2,'rgba(0,0,0,0)');x.clearRect(7,8,3,3);px(col[0],6,6,2,1);disc(8,4,2,'#9fd8ff');px('#ffffff',7,3,1,1);}
  else if(k==='fish'){disc(8,9,4,col[1]);px(col[1],3,8,9,3);px(col[0],5,8,6,1);px(col[2],12,7,2,1);px(col[2],12,11,2,1);px(col[1],13,8,2,3);px('#1a1010',5,8,1,1);for(let i=0;i<3;i++)px(col[2],7+i*2,10,1,1);}
  else if(k==='reed'){for(let i=0;i<3;i++){px(col[2],5+i*3,4+i,1,11-i);px(col[1],6+i*3,2+i,1,6);px(col[0],6+i*3,2+i,1,2);}px('#6a4a2a',4,13,9,1);}
  outlineC(c,'#120c14');IC[id]=c;return c;}
