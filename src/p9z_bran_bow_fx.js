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
/* 화살 하나 그리기 (X,Y = 화살촉). trail = 뒤로 남는 빛 꼬리 길이 */
function drawArrowG(X,Y,ang,len,col,alpha,glow,trail){const dx=Math.cos(ang),dy=Math.sin(ang),tx=X-dx*len,ty=Y-dy*len;g.save();
  if(trail){const gr=g.createLinearGradient(tx-dx*trail,ty-dy*trail,X,Y);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,col[1]);g.globalAlpha=alpha*0.55;g.strokeStyle=gr;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(tx-dx*trail,ty-dy*trail);g.lineTo(X,Y);g.stroke();}
  if(glow){g.globalCompositeOperation='lighter';g.globalAlpha=alpha*0.45;g.fillStyle=col[1];g.beginPath();g.arc(X,Y,6,0,7);g.fill();g.globalAlpha=alpha*0.3;g.strokeStyle=col[1];g.lineWidth=8;g.beginPath();g.moveTo(tx,ty);g.lineTo(X,Y);g.stroke();g.globalCompositeOperation='source-over';}
  g.globalAlpha=alpha;g.lineCap='butt';g.strokeStyle=col[2]||'#5a3a10';g.lineWidth=3.5;g.beginPath();g.moveTo(tx,ty);g.lineTo(X-dx*3,Y-dy*3);g.stroke();
  g.strokeStyle=col[0];g.lineWidth=2;g.beginPath();g.moveTo(tx,ty);g.lineTo(X-dx*3,Y-dy*3);g.stroke();
  g.fillStyle='#ffffff';g.strokeStyle=col[2]||'#5a3a10';g.lineWidth=1;g.beginPath();g.moveTo(X+dx*5,Y+dy*5);g.lineTo(X-dx*4-dy*4.5,Y-dy*4+dx*4.5);g.lineTo(X-dx*2,Y-dy*2);g.lineTo(X-dx*4+dy*4.5,Y-dy*4-dx*4.5);g.closePath();g.fill();g.stroke();
  g.fillStyle=col[1];for(const sgn of [-1,1]){g.beginPath();g.moveTo(tx+dx*6,ty+dy*6);g.lineTo(tx-dx*1+sgn*dy*4.5,ty-dy*1-sgn*dx*4.5);g.lineTo(tx+dx*1,ty+dy*1);g.closePath();g.fill();}
  g.restore();}
/* 화살이 닿는 순간 한 번 반짝 */
function bowImpact(v,x,y){if(v.hitFx)return;v.hitFx=1;burst(x,y,v.col[1],8,80);burst(x,y,'#ffffff',3,40);}
function drawBowVfx(v,cam){const a=v.T?v.t/v.T:1,p=1-a,col=v.col;
  switch(v.bowk){
    case 'beam':{const x0=v.f>0?v.x:v.x+v.w,x1=v.f>0?v.x+v.w:v.x,Y=v.y+Math.min(v.h,18)/2-cam.y;
      g.save();g.globalAlpha=0.35*a;g.strokeStyle=col[1];g.lineWidth=2;g.beginPath();g.moveTo(x0-cam.x,Y);g.lineTo(x0+(x1-x0)*Math.min(1,p*1.4)-cam.x,Y);g.stroke();g.restore();
      [-7,-2,3,8,0].forEach((o,i)=>{const q=Math.min(1,p*1.6-i*0.1);if(q<=0)return;drawArrowG(x0+(x1-x0)*q-cam.x,Y+o,v.f>0?0:Math.PI,20,col,Math.min(1,a*1.6),i===1,40);if(q>=0.98&&i===1)bowImpact(v,x1,v.y+9);});break;}
    case 'ray':{const X=v.x-cam.x,Yg=v.y-cam.y,q=Math.min(1,p*2.2),Y=Yg-110+110*q;
      if(q<1)drawArrowG(X+(1-q)*8*v.f,Y,Math.PI/2+0.08*v.f,22,col,1,true,50);
      else{bowImpact(v,v.x,v.y-4);drawArrowG(X,Yg-2,Math.PI/2,12,col,a*1.4,false);g.save();g.globalAlpha=a;g.strokeStyle=col[0];g.beginPath();g.arc(X,Yg,10*(1.3-a),Math.PI,0);g.stroke();g.restore();}break;}
    case 'line':{const sx=v.sx-cam.x,sy=v.sy-cam.y,X=v.x-cam.x,Y=v.y-cam.y,q=Math.min(1,p*2.5),ang=Math.atan2(Y-sy,X-sx);
      g.save();g.globalAlpha=0.3*a;g.strokeStyle=col[1];g.lineWidth=1;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+(X-sx)*q,sy+(Y-sy)*q);g.stroke();g.restore();
      drawArrowG(sx+(X-sx)*q,sy+(Y-sy)*q,ang,20,col,Math.min(1,a*1.8),true,36);if(q>=1)bowImpact(v,v.x,v.y);break;}
    case 'stamp':{const X=v.x-cam.x,Y=v.y-cam.y,q=Math.min(1,p*3),top=Y-60+52*q;drawArrowG(X,top,Math.PI/2,30,col,Math.min(1,a*1.5),true,q<1?60:0);if(q>=1)bowImpact(v,v.x,v.y);
      if(q>=1){g.save();g.globalAlpha=a;g.strokeStyle=col[0];g.lineWidth=2;g.beginPath();g.arc(X,top,8+12*(p-0.33),0,7);g.stroke();g.restore();}break;}
    case 'slam':{const X=v.x-cam.x,Y=v.y-cam.y;drawArrowG(X,Y,Math.PI/2,12,col,a,false);g.save();g.globalAlpha=a;g.fillStyle=col[1];g.fillRect(X-14*(1.3-a),Y-1,28*(1.3-a),2);g.restore();break;}
    case 'spriteArt':{/* 빛 활: 활대가 휘었다 펴지며 화살이 떠난다 */const X=v.x-cam.x,Y=v.y-cam.y,f=v.face||v.f,bend=Math.sin(Math.min(1,p*2)*Math.PI)*6;
      g.save();g.globalAlpha=Math.min(1,a*2);g.strokeStyle=col[1];g.lineWidth=3;g.beginPath();g.moveTo(X-f*4,Y-18);g.quadraticCurveTo(X+f*(10+bend),Y,X-f*4,Y+18);g.stroke();
      g.strokeStyle='#fffbe8';g.lineWidth=1;g.beginPath();g.moveTo(X-f*4,Y-18);g.lineTo(X-f*(4+(p<0.35?12*(p/0.35):0)),Y);g.lineTo(X-f*4,Y+18);g.stroke();
      g.globalAlpha=Math.max(0,a*1.5-0.3);g.fillStyle=col[0];g.beginPath();g.arc(X+f*14,Y,6+10*p,0,7);g.fill();g.restore();
      if(p>0.3)drawArrowG(X+f*(14+(p-0.3)*260),Y,f>0?0:Math.PI,24,col,Math.min(1,a*1.6),true,60);break;}
    case 'ring':{const cx=v.sx-cam.x,cy=v.sy-cam.y,r=v.r0+(v.r1-v.r0)*p,n=10;for(let i=0;i<n;i++){const an=i/n*Math.PI*2+0.3;drawArrowG(cx+Math.cos(an)*r,cy+Math.sin(an)*r*0.7,Math.atan2(Math.sin(an)*0.7,Math.cos(an)),16,col,a,i%2===0,22);}break;}}}
const _drawVFX_bow=drawVFX;drawVFX=function(cam){_drawVFX_bow(cam);for(const v of vfx)if(v.k==='bow'||v.bowk==='spriteArt')drawBowVfx(v,cam);};

/* ===== 브란: 빚은 직접 조절, 빚이 힘이 된다 =====
   빚은 저절로 줄지 않는다(p4_logic). D 청구로 빌리고 R 갚기로 갚는다.
   청구 한 번에 빚 +5(광 최대 +20), 맞을 때마다 빚 +1, 갚기로 줄인다. 빚 60부터 덧빛(이자)이 붙어 저절로 늘고, 한도 100을 넘으면 소등.
   세기(사용자 결정 2026-12-28): 세온과 같은 기준에서, 평소에는 조금 약하고 줄타기 구간(이자가 붙기 시작하는 선 ~ 한도)에서만 세온보다 세다.
   구간에 들어서면 +20%, 한도에 가까울수록 +30%까지. 패시브 「이자 계산」·「줄타기」도 이 구간에서만 듣는다. */
const branDebtUp=ch=>{const hi=DEBT_HI(ch),D=ch.D||0;return D<hi?0:20+10*Math.min(1,(D-hi)/Math.max(1,ch.limit-hi));};
const _hitMob_debt=hitMob;hitMob=function(e,m,kb,tag){if(P.cur==='bran'){m*=1.29*(1+branDebtUp(C.bran)/100);}return _hitMob_debt(e,m,kb,tag);};
const _updateTQ_debtTip=updateTQ;updateTQ=function(dt){_updateTQ_debtTip(dt);if(S.state==='play'&&P.cur==='bran'&&!S.debtTip3){S.debtTip3=1;toast('브란 · '+KT.claim+' 청구: 광 +20 · 빚 +5 / 맞으면 빚 +1 · '+KT.repay+' 갚기: 빚을 줄인다 · 빚 60부터 줄타기: 피해가 크게 늘지만 이자(덧빛)가 붙는다 · 100 넘으면 소등',7);}};
XKEYS.push('debtTip3');
/* 브란 기본 화살도 원소·빚에 따라 색이 바뀐다 */
const _branArrow_c=branArrow;branArrow=function(mult,spread,pierce,mark){const p=_branArrow_c(mult,spread,pierce,mark);const D=C.bran.D||0;p.col=D>=60?['#ffe0d0','#ff7a4a','#5a1a08']:D>0?['#fff0c8','#ffb040','#6a3a08']:['#fff8d0','#ffe08a','#7a5a10'];return p;};
/* 브란이 맞을 때마다 빚 +1 (한도를 넘으면 소등) */
const _hurtPlayer_debt=hurtPlayer;hurtPlayer=function(dmg,x,un,inner){const ch=A(),hp0=ch&&ch.hp;const r=_hurtPlayer_debt(dmg,x,un,inner);
  if(ch&&ch.id==='bran'&&ch.hp<hp0&&!ch.down&&!(ch.out>0)){ch.D+=1;if(ch.D>ch.limit)blackout(ch,true);}return r;};
