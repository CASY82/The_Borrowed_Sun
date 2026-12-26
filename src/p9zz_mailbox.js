/* ====================== 편지함 (1탄·2탄 공용) ======================
   가방이 가득 차서 못 받은 보상(퀘스트·장 보상·보스·레이드·신화 무기 등)을 사라지게 두지 않고 편지함에 맡긴다.
   · 저장: S.inv.mail = [{id,n,from,t,rq}] — S.inv 안이라 1탄 저장·2탄 저장(inv)·저장 내보내기에 그대로 실린다
   · 맡기지 않는 곳: 바닥에 떨어진 물건 줍기(updateDrops·펫 줍기)는 바닥에 남고, 상점 구매(buy·buyN)는 값을 받지 않는다
   · 받기: 편지함 창(Y · 버튼 · 마을 편지함 ↑)에서 하나씩 또는 모두 받기. 가방이 차 있으면 편지함에 그대로 남는다
   · 그림: 편지함(1탄 바다빛 몸·빌린 해 무늬 / 2탄 새벽 자주 몸·건넨 매듭 무늬, 편지가 있으면 깃발이 서고 편지가 삐져나옴)과 봉투를 이 파일에서 직접 칠한다. 마을 편지함은 같은 그림을 줄여 쓴다 */
const MAIL_MAX=120;let MAIL_OFF=0,MAIL_FROM=null;
function mailBox(){if(!S.inv)return [];if(!Array.isArray(S.inv.mail))S.inv.mail=[];return S.inv.mail;}
function mailCount(){return S.inv&&Array.isArray(S.inv.mail)?S.inv.mail.length:0;}
function mailG2(){return typeof g2On==='function'&&g2On();}
function mailPut(id,n,from){const it=ITEMS[id];if(!it||!S.inv)return false;const L=mailBox();n=Math.max(1,n|0||1);from=from||'가방이 가득 차 맡겨 둔 물건';
  if(it.type!=='equip'){const o=L.find(m=>m.id===id&&m.from===from);if(o){o.n+=n;o.t=Date.now();return true;}}
  const k=it.type==='equip'?n:1;if(L.length+k>MAIL_MAX)return false;
  if(it.type==='equip')for(let i=0;i<n;i++)L.push({id,n:1,from,t:Date.now(),rq:S._rq||0});else L.push({id,n,from,t:Date.now()});
  return true;}
/* 맨 바깥 addItem: 실패하면 편지함으로 (q5의 동료 장비 래퍼는 이 뒤에 오지만 mgear만 따로 처리하고 나머지는 이리로 넘긴다) */
{const _ai=addItem;addItem=function(id,n){const r=_ai(id,n);if(r!==false||MAIL_OFF>0)return r;
  if(!ITEMS[id]||!S.inv||S.state==='title')return r;const it=ITEMS[id];if(it.type==='mgear')return r;
  if(!mailPut(id,n||1,MAIL_FROM)){toast('편지함도 가득 찼다 — 편지함에서 물건을 먼저 받자',2.6);return false;}
  S.mailFx=2.4;logMsg('가방이 가득 차 '+it.name+((n||1)>1?' '+n+'개':'')+'을(를) 편지함에 맡겼다 · '+keyOf('winMail')+' 편지함','#ffd9a0');
  toast('가방이 가득 — 「'+it.name+'」 편지함에 보관 ('+keyOf('winMail')+')',2.6);if(typeof GameAudio!=='undefined'&&GameAudio.play)try{GameAudio.play('pickup');}catch(_){}
  return true;};}
/* 맡기지 않는 곳: 줍기·사기 */
function mailOff(fn){return function(...a){MAIL_OFF++;try{return fn.apply(this,a);}finally{MAIL_OFF--;}};}
updateDrops=mailOff(updateDrops);buy=mailOff(buy);
if(typeof buyN==='function')buyN=mailOff(buyN);if(typeof petGrab==='function')petGrab=mailOff(petGrab);
/* 누가 보냈는지 적는다: 퀘스트 이름·장 이름 */
function mailFrom(label,fn){return function(...a){const was=MAIL_FROM;MAIL_FROM=label(...a)||was;try{return fn.apply(this,a);}finally{MAIL_FROM=was;}};}
completeQuest=mailFrom(qid=>QUESTS[qid]?'퀘스트 「'+QUESTS[qid].name+'」 보상':null,completeQuest);
if(typeof finishChapter==='function')finishChapter=mailFrom(ch=>ch&&ch.title?'「'+ch.title+'」 장 보상':'이야기 보상',finishChapter);
if(typeof applyBeat==='function')applyBeat=mailFrom(()=>'이야기 중에 받은 물건',applyBeat);
/* 받기 */
function mailTake(i){const L=mailBox(),m=L[i];if(!m)return false;MAIL_OFF++;let ok;const rq=S._rq;try{S._rq=m.rq||0;ok=addItem(m.id,m.n);}finally{MAIL_OFF--;S._rq=rq;}
  if(!ok)return false;L.splice(i,1);logMsg('편지함에서 '+ITEMS[m.id].name+(m.n>1?' '+m.n+'개':'')+'을(를) 받았다','#ffe08a');return true;}
function mailTakeAll(){const L=mailBox();let got=0,left=0;for(let i=0;i<L.length;){if(mailTake(i))got++;else{i++;left++;}}
  if(got)toast('편지함에서 '+got+'건 받았다'+(left?' · 가방이 차서 '+left+'건은 그대로 둠':''),2.4);else if(left)toast('가방이 가득 찼다 — 칸을 비우고 다시 받자',2.2);save();}
function openMail(){if(S.state!=='play'&&S.state!=='pause')return;S.mailPage=0;toggleWin('mail');}

/* ---------- 그림 ---------- */
const MailArt=(()=>{const cache={};
  const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  /* 마을 편지함: 큰 그림을 한 번 그려 두고 맵에 줄여 놓는다 (칠한 NPC 그림과 같은 결) */
  function sprite(v,flag){const key=v+(flag?1:0);if(cache[key])return cache[key];const c=mk(132,150);painted(c.getContext('2d'),4,0,1,v,flag?1:0);cache[key]=c;return c;}
  /* 큰 그림 (창 머리) — 빛 칠: 둥근 몸·놋쇠 테·삐져나온 편지·햇살 */
  function painted(ctx,X,Y,s,v,n){ctx.save();ctx.translate(X,Y);ctx.scale(s,s);
    const g2=v==='g2',body=g2?['#4b3160','#7d5a92','#2e1e3c']:['#1f5660','#3f9099','#123238'],brass=g2?['#f3c49a','#b06d4a']:['#f6d27a','#a8742a'];
    /* 햇살 */
    const halo=ctx.createRadialGradient(60,52,6,60,52,70);halo.addColorStop(0,g2?'rgba(255,190,150,0.55)':'rgba(255,226,140,0.55)');halo.addColorStop(1,'rgba(255,226,140,0)');ctx.fillStyle=halo;ctx.fillRect(-10,-20,140,140);
    /* 기둥 */
    let gr=ctx.createLinearGradient(52,0,68,0);gr.addColorStop(0,'#4a2e18');gr.addColorStop(.45,'#8f5f36');gr.addColorStop(1,'#3a2414');ctx.fillStyle=gr;ctx.fillRect(53,80,14,58);
    ctx.fillStyle='#2a1a10';ctx.beginPath();ctx.ellipse(60,140,26,6,0,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(255,220,170,0.25)';ctx.lineWidth=1;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(56+i*2,84+i*9);ctx.lineTo(57+i*2,92+i*9);ctx.stroke();}
    /* 몸 */
    const path=()=>{ctx.beginPath();ctx.moveTo(16,84);ctx.lineTo(16,44);ctx.bezierCurveTo(16,14,104,14,104,44);ctx.lineTo(104,84);ctx.closePath();};
    gr=ctx.createLinearGradient(16,20,104,84);gr.addColorStop(0,body[1]);gr.addColorStop(.55,body[0]);gr.addColorStop(1,body[2]);ctx.fillStyle=gr;path();ctx.fill();
    ctx.save();path();ctx.clip();ctx.fillStyle='rgba(255,255,255,0.16)';ctx.beginPath();ctx.ellipse(36,38,10,26,-0.35,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fillRect(86,20,20,70);ctx.restore();
    ctx.lineWidth=3;ctx.strokeStyle=brass[1];path();ctx.stroke();ctx.lineWidth=1.2;ctx.strokeStyle=brass[0];ctx.beginPath();ctx.moveTo(20,82);ctx.lineTo(20,45);ctx.bezierCurveTo(20,19,100,19,100,45);ctx.stroke();
    gr=ctx.createLinearGradient(0,82,0,90);gr.addColorStop(0,brass[0]);gr.addColorStop(1,brass[1]);ctx.fillStyle=gr;ctx.fillRect(12,82,96,8);
    /* 투입구 · 삐져나온 편지 */
    ctx.fillStyle='#120a0e';ctx.fillRect(38,40,44,6);ctx.fillStyle=brass[0];ctx.fillRect(35,37,50,3);ctx.fillStyle=brass[1];ctx.fillRect(35,46,50,2);
    if(n>0){ctx.save();ctx.translate(50,40);ctx.rotate(-0.12);ctx.fillStyle='#f4ead2';ctx.fillRect(0,-12,24,13);ctx.strokeStyle='#b49a6a';ctx.strokeRect(0,-12,24,13);
      ctx.beginPath();ctx.moveTo(0,-12);ctx.lineTo(12,-5);ctx.lineTo(24,-12);ctx.stroke();ctx.fillStyle='#c8402e';ctx.beginPath();ctx.arc(12,-5,2.6,0,Math.PI*2);ctx.fill();ctx.restore();}
    /* 무늬: 1탄 빌린 해 · 2탄 건넨 매듭 */
    ctx.save();ctx.translate(60,64);
    if(g2){ctx.strokeStyle=brass[0];ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(-5,0,8,5,0.6,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.ellipse(5,0,8,5,-0.6,0,Math.PI*2);ctx.stroke();
      ctx.fillStyle='#ffe6c6';ctx.beginPath();ctx.arc(0,0,2.2,0,Math.PI*2);ctx.fill();}
    else{ctx.fillStyle=brass[0];for(let i=0;i<10;i++){ctx.save();ctx.rotate(i*Math.PI/5);ctx.fillRect(-1.2,-13,2.4,5);ctx.restore();}
      gr=ctx.createRadialGradient(-2,-2,1,0,0,7);gr.addColorStop(0,'#fff3c0');gr.addColorStop(1,brass[0]);ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fill();}
    ctx.restore();
    /* 깃발 */
    ctx.fillStyle='#2a2a2a';ctx.fillRect(106,36,3,40);
    ctx.save();ctx.translate(107,n>0?20:58);gr=ctx.createLinearGradient(0,0,20,0);gr.addColorStop(0,'#e8604a');gr.addColorStop(1,'#a8301e');ctx.fillStyle=gr;
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(18,0);ctx.quadraticCurveTo(14,7,18,14);ctx.lineTo(0,14);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,0.25)';ctx.fillRect(1,1,15,3);ctx.restore();
    ctx.restore();}
  /* 봉투 (HUD 알림·칸 표시) */
  function envelope(ctx,X,Y,w,v){const h=w*0.68,g2=v==='g2';ctx.save();ctx.translate(X,Y);
    let gr=ctx.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#fbf3de');gr.addColorStop(1,'#e2d2a8');ctx.fillStyle=gr;ctx.strokeStyle='#8a6a3a';ctx.lineWidth=1.2;
    ctx.beginPath();ctx.rect(0,0,w,h);ctx.fill();ctx.stroke();
    ctx.fillStyle='rgba(120,90,40,0.18)';ctx.beginPath();ctx.moveTo(0,h);ctx.lineTo(w/2,h*0.45);ctx.lineTo(w,h);ctx.fill();
    ctx.fillStyle='#efe2c0';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(w/2,h*0.58);ctx.lineTo(w,0);ctx.closePath();ctx.fill();ctx.stroke();
    gr=ctx.createRadialGradient(w/2-1,h*0.55-1,0.5,w/2,h*0.58,w*0.16);gr.addColorStop(0,g2?'#f0a0c0':'#ff8a6a');gr.addColorStop(1,g2?'#7a3a6a':'#a8301e');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(w/2,h*0.58,w*0.15,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=g2?'#ffd6e8':'#ffe28a';ctx.beginPath();ctx.arc(w/2,h*0.58,w*0.05,0,Math.PI*2);ctx.fill();ctx.restore();}
  return {sprite,painted,envelope};})();

/* ---------- 마을 편지함 자리 ---------- */
const MAIL_SPOTS={g1c2rocks:24};
function mailSpotFor(m){if(!m||!m.grid)return null;if(m.mailbox!==undefined)return m.mailbox;let base=null,r0=null;
  if(m.waypoint){base=m.waypoint.c+3;r0=m.waypoint.r;}else if(MAIL_SPOTS[m.id]!=null&&mailG2())base=MAIL_SPOTS[m.id];
  if(base==null){m.mailbox=null;return null;}
  const near=(o,c,r,n)=>Math.abs(o.c-c)<n&&Math.abs((o.r!=null?o.r:r)-r)<4;
  const busy=(c,r,n)=>(m.npcs||[]).some(o=>near(o,c,r,n))||(m.portals||[]).some(o=>near(o,c,r,3))||(m.picks||[]).some(o=>near(o,c,r,2))||(m.waypoint&&near(m.waypoint,c,r,3))||nearRope(m,c,r);
  const floor=c=>{for(let r=(r0!=null?Math.max(0,r0-3):0);r<m.rows-1;r++)if(m.grid[r+1][c]==='#'&&m.grid[r][c]!=='#')return r;return null;};
  /* 사람과 세 칸 떨어진 가까운 자리를 먼저 찾고, 없으면 두 칸까지 좁힌다 */
  for(const [n,far] of [[3,5],[2,12]])for(let i=0;i<=far*2;i++){const d=i%2?(i+1)/2:-i/2,c=base+d;if(c<1||c>=m.cols-1)continue;const r=floor(c);if(r!=null&&!busy(c,r,n)){m.mailbox={c,r};return m.mailbox;}}
  m.mailbox=null;return null;}
function mailNear(){const b=mailSpotFor(M);return !!b&&Math.hypot(P.x+P.w/2-(b.c*TS+8),P.y+P.h/2-((b.r+1)*TS-14))<26;}
{const _n=nearThings;nearThings=function(){const old=_n();const b=mailSpotFor(M);if(!b||!mailNear())return old;const x=b.c*TS+8,y=(b.r+1)*TS-14,cx=P.x+P.w/2,cy=P.y+P.h/2;
  if(old&&Math.hypot(old.x-cx,old.y-cy)<Math.hypot(x-cx,y-cy))return old;return {k:'mailbox',x,y};};}
{const _u=useThing;useThing=function(it){if(it&&it.k==='mailbox'){openMail();return;}return _u(it);};}
{const _d=drawWorldThings;drawWorldThings=function(cam){_d(cam);const b=mailSpotFor(M);if(!b)return;const n=mailCount(),img=MailArt.sprite(mailG2()?'g2':'g1',n>0);
  const SW=31,SH=35,X=Math.round(b.c*TS+8-SW*62/132-cam.x),Y=Math.round((b.r+1)*TS-SH+1-cam.y);
  if(n>0){const a=0.18+0.12*Math.sin(S.time*3);g.fillStyle='rgba(255,226,140,'+a+')';g.beginPath();g.arc(X+SW*0.47,Y+SH*0.3,13,0,Math.PI*2);g.fill();}
  const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=true;g.drawImage(img,X,Y,SW,SH);g.imageSmoothingEnabled=sm;};}
{const _l=drawWorldLabels;drawWorldLabels=function(cam){_l(cam);const b=mailSpotFor(M);if(!b)return;const X=(b.c*TS+8-cam.x)*2,Y=((b.r+1)*TS-cam.y)*2,n=mailCount();
  const nm='편지함'+(n?' · '+n:'');u.font='700 12px '+F;const w=u.measureText(nm).width+12;rr(X-w/2,Y+4,w,18,4,'rgba(20,24,40,0.8)');txt(nm,X,Y+17,12,n?'#ffd9a0':'#d8e4f0','center','700');
  if(mailNear())otxt(KT.up+' 편지함 열기',X,Y-70,12,'#c8f0ff','#0a1420','center','700');};}

/* ---------- 창 ---------- */
function drawMailWindow(){const x=170,y=40,w=620,h=450,L=mailBox(),v=mailG2()?'g2':'g1';panel(x,y,w,h,'편지함 · 맡겨 둔 물건');
  rr(x+14,y+40,150,h-54,8,v==='g2'?'#efe4f2':'#e8f1ef','#b8a888');MailArt.painted(u,x+22,y+54,1.12,v,L.length);
  txt(L.length?L.length+'건 보관 중':'비어 있다',x+89,y+232,14,'#5a4a30','center','800');
  ['가방이 가득 차서 못 받은','보상은 사라지지 않고','여기에 맡겨진다.','',' 칸을 비우고 받자.'].forEach((s,i)=>txt(s,x+89,y+262+i*18,12,'#7a6a50','center','600'));
  txt('최대 '+MAIL_MAX+'건',x+89,y+h-26,11,'#9a8a70','center','600');
  const per=7,pages=Math.max(1,Math.ceil(L.length/per)),pg=clamp(S.mailPage||0,0,pages-1);S.mailPage=pg;const lx=x+176,lw=w-190;
  if(!L.length){txt('맡겨 둔 물건이 없다.',lx+lw/2,y+200,15,'#8a7a60','center','700');MailArt.envelope(u,lx+lw/2-28,y+225,56,v);}
  L.slice(pg*per,pg*per+per).forEach((m,k)=>{const i=pg*per+k,it=ITEMS[m.id],yy=y+42+k*52;rr(lx,yy,lw,46,6,k%2?'#f1e6cc':'#f6edd8','#c8b48a');
    MailArt.envelope(u,lx+8,yy+10,30,v);if(it){rr(lx+44,yy+7,34,34,5,'#2a2430');drawIcon(m.id,lx+45,yy+8,2);}
    txtFit((it?it.name:m.id)+(m.n>1?' ×'+m.n:''),lx+86,yy+20,lw-190,14,it&&it.legend?'#b05a10':'#3a2a10','800');
    txtFit(m.from,lx+86,yy+38,lw-190,11,'#7a6a50','600');
    btn(lx+lw-86,yy+10,76,26,'받기',()=>{if(!mailTake(i))toast('가방이 가득 찼다 — 칸을 비우고 받자',2);else save();});});
  if(pages>1)pageControls(lx,y+h-46,200,pg,pages,p=>{S.mailPage=clamp(p,0,pages-1);});
  btn(x+w-150,y+h-46,136,30,'모두 받기',()=>mailTakeAll(),false,!L.length);}
{const _dw=drawWin;drawWin=function(){if(S.win==='mail')return drawMailWindow();return _dw();};}

/* ---------- HUD 알림: 편지가 있으면 봉투 · 클릭하면 열기 ---------- */
{const _rh=renderHUD;renderHUD=function(){_rh();if(S.state!=='play'&&S.state!=='pause')return;const n=mailCount();if(!n||S.win==='mail')return;
  const fx=S.mailFx>0?S.mailFx:0,bob=fx?Math.sin(S.time*14)*3*Math.min(1,fx):0,x=UW-66,y=52+bob;
  rr(x-6,y-6,62,40,8,'rgba(20,24,40,0.78)',fx?'#ffd27a':'#5a5040');MailArt.envelope(u,x,y,34,mailG2()?'g2':'g1');
  rr(x+36,y-2,18,18,9,'#c8402e','#fff0d8');txt(String(Math.min(99,n)),x+45,y+11,11,'#ffffff','center','900');
  txt(keyOf('winMail'),x+44,y+29,10,'#ffe08a','center','700');hit(x-6,y-6,62,40,()=>openMail(),'편지함 · 가방이 가득 차서 맡겨 둔 물건 '+n+'건');};}
{const _st=step;step=function(dt){if(S.mailFx>0)S.mailFx-=dt;if(S.state==='play'&&pressed.winMail)openMail();return _st(dt);};}

/* ---------- 키 · 버튼 ---------- */
KEY_ACTIONS.forEach(gp=>{if(gp[0]==='창'&&!gp[1].some(a=>a[0]==='winMail'))gp[1].splice(6,0,['winMail','편지함']);});
KEY_DEFAULT.KeyY='winMail';if(!codesFor('winMail').length&&!KEYMAP.KeyY)KEYMAP.KeyY='winMail';
(function(){try{const pet=document.getElementById('b-pet');if(!pet||!pet.parentNode||document.getElementById('b-mail'))return;const b=document.createElement('button');b.id='b-mail';b.type='button';b.textContent='편지함 ('+keyOf('winMail')+')';
  b.addEventListener('click',e=>{if(e&&e.currentTarget&&e.currentTarget.blur)e.currentTarget.blur();openMail();});pet.parentNode.insertBefore(b,pet.nextSibling);
  setInterval(()=>{try{const n=mailCount();b.textContent='편지함 ('+keyOf('winMail')+')'+(n?' · '+n:'');}catch(_){}},500);}catch(_){}})();
