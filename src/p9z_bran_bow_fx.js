/* ===== 브란 스킬 이펙트를 화살로 =====
   브란이 스킬을 쓰는 동안(나중에 터지는 효과 포함) 만들어진 빛줄기·기둥·고리·사슬선 이펙트를
   화살 연출로 바꿔 그린다. 피해 판정은 그대로, 그림만 바뀐다.
     beam  → 화살 세 발이 일직선으로 날아감        ray   → 하늘에서 화살이 꽂힘
     line  → 브란에게서 대상까지 화살이 날아감      ring  → 화살이 사방으로 퍼짐
     stamp → 큰 화살이 대상 위에 박힘              slam  → 땅에 꽂힌 화살 충격
   spriteArt(사슬·인장 그림) → 활시위를 당겨 쏘는 빛 활 */
let BOW_DEPTH=0,BOW_COL=null;
function bowScope(col,fn){const n0=vfx.length,prevCol=BOW_COL;BOW_DEPTH++;BOW_COL=col||BOW_COL;
  try{return fn();}finally{BOW_DEPTH--;const c=pc();
    for(let i=n0;i<vfx.length;i++){const v=vfx[i];if(v.k==='bow'||v.bowk||!['beam','ray','line','stamp','slam','ring','spriteArt'].includes(v.k))continue;if(v.k==='ring'&&(v.r1||0)<70)continue;
      v.bowk=v.k;if(v.k!=='spriteArt')v.k='bow';v.f=P.face;v.sx=c.x;v.sy=c.y;v.col=BOW_COL||['#fff8d0','#ffe08a','#7a5a10'];}
    BOW_COL=prevCol;}}
/* 나중에 터지는 효과도 같은 화살 연출로 */
const _later_bow=later;later=function(t,fn){if(BOW_DEPTH>0){const col=BOW_COL;return _later_bow(t,()=>bowScope(col,fn));}return _later_bow(t,fn);};
const _useSkill_bow=useSkill;useSkill=function(slot){if(P.cur!=='bran')return _useSkill_bow(slot);const ch=A(),s=skDef(ch,ch.keys[slot]);
  const col=s&&s.el&&EL[s.el]?EL[s.el].c:null;return bowScope(col,()=>_useSkill_bow(slot));};
/* 화살 하나 그리기 (X,Y = 화살촉) */
function drawArrowG(X,Y,ang,len,col,alpha,glow){const dx=Math.cos(ang),dy=Math.sin(ang),tx=X-dx*len,ty=Y-dy*len;g.save();g.globalAlpha=alpha;
  if(glow){g.strokeStyle=col[1];g.globalAlpha=alpha*0.4;g.lineWidth=7;g.beginPath();g.moveTo(tx,ty);g.lineTo(X,Y);g.stroke();g.globalAlpha=alpha;}
  g.strokeStyle=col[0];g.lineWidth=2.5;g.beginPath();g.moveTo(tx,ty);g.lineTo(X,Y);g.stroke();
  g.fillStyle='#ffffff';g.beginPath();g.moveTo(X+dx*5,Y+dy*5);g.lineTo(X-dx*3-dy*4,Y-dy*3+dx*4);g.lineTo(X-dx*3+dy*4,Y-dy*3-dx*4);g.closePath();g.fill();
  g.strokeStyle=col[1];g.lineWidth=1.5;for(const sgn of [-1,1]){g.beginPath();g.moveTo(tx+dx*3,ty+dy*3);g.lineTo(tx-dx*1+sgn*dy*3,ty-dy*1-sgn*dx*3);g.stroke();}
  g.restore();}
function drawBowVfx(v,cam){const a=v.T?v.t/v.T:1,p=1-a,col=v.col;
  switch(v.bowk){
    case 'beam':{const x0=v.f>0?v.x:v.x+v.w,x1=v.f>0?v.x+v.w:v.x,Y=v.y+Math.min(v.h,18)/2-cam.y;
      g.save();g.globalAlpha=0.35*a;g.strokeStyle=col[1];g.lineWidth=2;g.beginPath();g.moveTo(x0-cam.x,Y);g.lineTo(x0+(x1-x0)*Math.min(1,p*1.4)-cam.x,Y);g.stroke();g.restore();
      [-4,0,4].forEach((o,i)=>{const q=Math.min(1,p*1.6-i*0.12);if(q<=0)return;drawArrowG(x0+(x1-x0)*q-cam.x,Y+o,v.f>0?0:Math.PI,20,col,Math.min(1,a*1.6),i===1);});break;}
    case 'ray':{const X=v.x-cam.x,Yg=v.y-cam.y,q=Math.min(1,p*2.2),Y=Yg-110+110*q;
      if(q<1)drawArrowG(X+(1-q)*8*v.f,Y,Math.PI/2+0.08*v.f,22,col,1,true);
      else{drawArrowG(X,Yg-2,Math.PI/2,12,col,a*1.4,false);g.save();g.globalAlpha=a;g.strokeStyle=col[0];g.beginPath();g.arc(X,Yg,10*(1.3-a),Math.PI,0);g.stroke();g.restore();}break;}
    case 'line':{const sx=v.sx-cam.x,sy=v.sy-cam.y,X=v.x-cam.x,Y=v.y-cam.y,q=Math.min(1,p*2.5),ang=Math.atan2(Y-sy,X-sx);
      g.save();g.globalAlpha=0.3*a;g.strokeStyle=col[1];g.lineWidth=1;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+(X-sx)*q,sy+(Y-sy)*q);g.stroke();g.restore();
      drawArrowG(sx+(X-sx)*q,sy+(Y-sy)*q,ang,20,col,Math.min(1,a*1.8),true);break;}
    case 'stamp':{const X=v.x-cam.x,Y=v.y-cam.y,q=Math.min(1,p*3),top=Y-60+52*q;drawArrowG(X,top,Math.PI/2,30,col,Math.min(1,a*1.5),true);
      if(q>=1){g.save();g.globalAlpha=a;g.strokeStyle=col[0];g.lineWidth=2;g.beginPath();g.arc(X,top,8+12*(p-0.33),0,7);g.stroke();g.restore();}break;}
    case 'slam':{const X=v.x-cam.x,Y=v.y-cam.y;drawArrowG(X,Y,Math.PI/2,12,col,a,false);g.save();g.globalAlpha=a;g.fillStyle=col[1];g.fillRect(X-14*(1.3-a),Y-1,28*(1.3-a),2);g.restore();break;}
    case 'spriteArt':{/* 빛 활: 활대가 휘었다 펴지며 화살이 떠난다 */const X=v.x-cam.x,Y=v.y-cam.y,f=v.face||v.f,bend=Math.sin(Math.min(1,p*2)*Math.PI)*6;
      g.save();g.globalAlpha=Math.min(1,a*2);g.strokeStyle=col[1];g.lineWidth=3;g.beginPath();g.moveTo(X-f*4,Y-18);g.quadraticCurveTo(X+f*(10+bend),Y,X-f*4,Y+18);g.stroke();
      g.strokeStyle='#fffbe8';g.lineWidth=1;g.beginPath();g.moveTo(X-f*4,Y-18);g.lineTo(X-f*(4+(p<0.35?12*(p/0.35):0)),Y);g.lineTo(X-f*4,Y+18);g.stroke();
      g.globalAlpha=Math.max(0,a*1.5-0.3);g.fillStyle=col[0];g.beginPath();g.arc(X+f*14,Y,6+10*p,0,7);g.fill();g.restore();
      if(p>0.3)drawArrowG(X+f*(14+(p-0.3)*260),Y,f>0?0:Math.PI,24,col,Math.min(1,a*1.6),true);break;}
    case 'ring':{const cx=v.sx-cam.x,cy=v.sy-cam.y,r=v.r0+(v.r1-v.r0)*p,n=10;for(let i=0;i<n;i++){const an=i/n*Math.PI*2+0.3;drawArrowG(cx+Math.cos(an)*r,cy+Math.sin(an)*r*0.7,Math.atan2(Math.sin(an)*0.7,Math.cos(an)),16,col,a,i%2===0);}break;}}}
const _drawVFX_bow=drawVFX;drawVFX=function(cam){_drawVFX_bow(cam);for(const v of vfx)if(v.k==='bow'||v.bowk==='spriteArt')drawBowVfx(v,cam);};
