/* ===== 펫 =====
   상점의 「펫」 탭에서 산다(가장 싼 것 5천만 광닢). 데리고 다니면 맵에 떨어진 아이템과 광닢을 알아서 주워 온다.
   비쌀수록 줍는 범위가 넓고 빠르다. 여러 마리를 사 둘 수 있고, 한 번에 한 마리만 데리고 다닌다. */
const PETS=[
 {id:'pet_mote',name:'반딧불 꼬마',price:50000000,range:150,speed:170,col:'#ffe27a',col2:'#fff8d0',desc:'작은 빛 알갱이. 가까운 것부터 하나씩 주워 온다.'},
 {id:'pet_owl',name:'등불 부엉이',price:150000000,range:240,speed:240,col:'#c89a5a',col2:'#ffd98a',desc:'밤눈이 밝다. 조금 먼 것까지 날아가 줍는다.'},
 {id:'pet_fox',name:'볕여우',price:400000000,range:360,speed:330,col:'#ff9a4a',col2:'#fff0c8',desc:'재빠르다. 화면 절반 거리까지 단숨에 달려간다.'},
 {id:'pet_whale',name:'하늘고래 새끼',price:1000000000,range:620,speed:460,col:'#7ac8ff',col2:'#e8f8ff',desc:'화면 끝까지 헤엄쳐 가서 한 번에 두 개씩 물어 온다.',two:true},
];
const PET_BY={};for(const p of PETS)PET_BY[p.id]=p;
XKEYS.push('pets','pet');
const petsL=()=>Array.isArray(S.pets)?S.pets:(S.pets=[]);

/* ── 펫 그림 (16×16 픽셀) ── */
const PET_ART=(()=>{const cache={};
 function draw(id,f){const k=id+':'+f;if(cache[k])return cache[k];const c=mkC(16,16),x=c.getContext('2d'),P=PET_BY[id];const R=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w||1,h||1);};const O='#2a1e14';
  if(id==='pet_mote'){R(P.col2,6,6,4,4);R(P.col,5,7,6,2);R(P.col,7,5,2,6);R('#ffffff',7,7,1,1);const w=f?1:0;R('#ffffffaa',2,5-w,3,2);R('#ffffffaa',11,5-w,3,2);R(O,7,9,1,1);R(O,9,9,0,0);}
  else if(id==='pet_owl'){R(O,4,3,8,11);R(P.col,5,4,6,9);R(P.col2,6,8,4,4);R('#ffffff',5,5,2,2);R('#ffffff',9,5,2,2);R(O,6,6,1,1);R(O,10,6,1,1);R('#e8a030',7,7,2,1);R(O,4,2,1,2);R(O,11,2,1,2);
    const w=f?2:0;R(P.col,2,7+w,2,4-w);R(P.col,12,7+w,2,4-w);R('#e8a030',6,14,1,1);R('#e8a030',9,14,1,1);}
  else if(id==='pet_fox'){R(O,3,6,9,7);R(P.col,4,7,7,5);R(P.col2,5,10,4,2);R(O,10,3,5,6);R(P.col,11,4,3,4);R(O,10,2,1,2);R(O,13,2,1,2);R(P.col,10,3,1,1);R(P.col,13,3,1,1);R(O,12,5,1,1);R(O,14,6,1,1);
    R(P.col,1,5+(f?1:0),3,3);R(P.col2,0,5+(f?1:0),2,2);R(O,4,13,1,2);R(O,9,13,1,2);R(O,5+(f?1:0),13,1,2);R(O,10-(f?1:0),13,1,2);}
  else{R(O,1,5,13,7);R(P.col,2,6,11,5);R(P.col2,3,9,9,2);R(O,10,7,1,1);R('#ffffff',3,7,1,1);R(O,14,4+(f?1:0),2,3);R(P.col,14,5+(f?1:0),1,2);R(O,0,6,1,1);R('#bfeaff',5,3-(f?1:0),1,2);R('#bfeaff',4,2-(f?1:0),1,1);R('#bfeaff',6,2-(f?1:0),1,1);}
  return cache[k]=c;}
 return {draw};})();

/* ── 펫 움직임 ── */
const PET={x:0,y:0,vx:0,t:0,tgt:null,map:null,face:1};
function petInfo(){return S.pet&&PET_BY[S.pet]&&petsL().includes(S.pet)?PET_BY[S.pet]:null;}
function petGrab(d){if(!d||d.life<=0)return;if(d.id==='coin'){S.coins+=d.amt;logMsg('펫이 광닢 '+d.amt+'개를 주워 왔다','#ffe08a');d.life=0;}
  else if((S._rq=d.rq||0,addItem(d.id,1))){const it=ITEMS[d.id];logMsg('펫이 '+(it.type==='equip'&&S._lastRoll?enName(S._lastRoll):it.name)+'을(를) 주워 왔다',it.type==='equip'?'#a8e0ff':'#f4efe2');d.life=0;}
  else d.petSkip=S.time+8; /* 가방이 가득 — 잠시 무시 */
  if(d.life<=0)burst(d.x+5,d.y+5,'#fff2c8',6,50);}
function updatePet(dt){const pi=petInfo();if(!pi||S.state!=='play')return;PET.t+=dt;
  const px=P.x+P.w/2,py=P.y-6;
  if(PET.map!==M.id||Math.hypot(PET.x-px,PET.y-py)>900){PET.map=M.id;PET.x=px-P.face*18;PET.y=py-8;PET.tgt=null;}
  if(PET.tgt&&(PET.tgt.life<=0||!drops.includes(PET.tgt)))PET.tgt=null;
  if(!PET.tgt){let best=null,bd=1e9;for(const d of drops){if(d.life<=0||d.pick>0||(d.petSkip&&d.petSkip>S.time))continue;const dd=Math.hypot(d.x+5-px,d.y+5-(P.y+P.h/2));if(dd<=pi.range&&dd<bd){bd=dd;best=d;}}PET.tgt=best;}
  let tx,ty,sp=pi.speed;
  if(PET.tgt){tx=PET.tgt.x+5;ty=PET.tgt.y+2;}else{tx=px-P.face*20;ty=py-10+Math.sin(PET.t*3)*3;sp=Math.max(140,Math.abs(P.vx)+60);}
  const dx=tx-PET.x,dy=ty-PET.y,dist=Math.hypot(dx,dy);
  if(dist>1){const step=Math.min(dist,sp*dt*(PET.tgt?1:Math.min(1,dist/40+0.2)));PET.x+=dx/dist*step;PET.y+=dy/dist*step;if(Math.abs(dx)>2)PET.face=dx>0?1:-1;}
  if(PET.tgt&&Math.hypot(PET.tgt.x+5-PET.x,PET.tgt.y+2-PET.y)<12){petGrab(PET.tgt);
    if(pi.two){const near=drops.find(d=>d!==PET.tgt&&d.life>0&&d.pick<=0&&!(d.petSkip>S.time)&&Math.hypot(d.x+5-PET.x,d.y+5-PET.y)<40);if(near)petGrab(near);}
    PET.tgt=null;}}
{const _ud=updateDrops;updateDrops=function(dt){try{updatePet(dt);}catch(e){}_ud(dt);};}
{const _dd=drawDrops;drawDrops=function(cam){_dd(cam);const pi=petInfo();if(!pi||PET.map!==M.id)return;const c=PET_ART.draw(pi.id,Math.floor(PET.t*6)%2),X=Math.round(PET.x-cam.x),Y=Math.round(PET.y-cam.y+Math.sin(PET.t*4)*1.5);
  g.save();g.globalAlpha=0.28;g.fillStyle=pi.col;g.beginPath();g.arc(X,Y,12,0,Math.PI*2);g.fill();g.restore();
  g.save();g.translate(X,Y);if(PET.face<0)g.scale(-1,1);g.imageSmoothingEnabled=false;g.drawImage(c,-11,-11,22,22);g.restore();
  if(PET.tgt){g.save();g.globalAlpha=0.35;g.strokeStyle=pi.col2;g.setLineDash([2,3]);g.beginPath();g.moveTo(X,Y);g.lineTo(Math.round(PET.tgt.x+5-cam.x),Math.round(PET.tgt.y+5-cam.y));g.stroke();g.restore();}};}

/* ── 상점 「펫」 탭 ── */
function petBuy(id){const p=PET_BY[id];if(petsL().includes(id))return;if(S.coins<p.price){toast('광닢이 모자라다 ('+p.price.toLocaleString()+' 광닢)');return;}
  S.coins-=p.price;petsL().push(id);S.pet=id;PET.map=null;logMsg(p.name+'을(를) 데려왔다 · 광닢 -'+p.price.toLocaleString(),'#ffe08a');toast(p.name+' · 떨어진 물건을 주워 온다');save();}
function drawPetShop(){const x=150,y=38,w=660,h=460;panel(x,y,w,h,(M.shop?.name||M.name+' 상점'));
  PET_TABS(x,y);
  txt('펫은 떨어진 아이템과 광닢을 알아서 주워 옵니다. 한 번에 한 마리만 데리고 다닙니다.',x+20,y+88,12,'#7a6a50','left','700');
  PETS.forEach((p,i)=>{const yy=y+100+i*68,own=petsL().includes(p.id),on=S.pet===p.id;rr(x+14,yy,w-28,62,6,on?'#fff2cc':'#fff8ea',on?'#d8a040':'#c8b48a');
    rr(x+22,yy+7,48,48,6,'#2a2440');u.imageSmoothingEnabled=false;u.drawImage(PET_ART.draw(p.id,Math.floor(performance.now()/300)%2),x+26,yy+11,40,40);
    txt(p.name,x+82,yy+22,15,'#3a2a10','left','900');if(on)txt('함께하는 중',x+82+u.measureText(p.name).width+16,yy+22,11,'#b8701a','left','800');
    txtFit(p.desc,x+82,yy+40,330,11,'#6a5a40','600');txt('줍는 범위 '+p.range+' · 속도 '+p.speed+(p.two?' · 한 번에 2개':''),x+82,yy+55,11,'#3a6a8a','left','700');
    if(!own){txt(p.price.toLocaleString()+' 광닢',x+w-120,yy+24,13,S.coins>=p.price?'#6a4a10':'#b04a3a','right','900');btn(x+w-110,yy+16,92,30,'구매',()=>petBuy(p.id),false,S.coins<p.price);}
    else btn(x+w-130,yy+16,112,30,on?'쉬게 하기':'데리고 다니기',()=>{S.pet=on?null:p.id;PET.map=null;save();},on);
    hit(x+14,yy,w-150,62,null,[p.name,p.desc,'줍는 범위 '+p.range+' · 속도 '+p.speed+(p.two?' · 한 번에 2개 줍기':''),own?(on?'지금 함께하는 중':'가지고 있음'):'가격 '+p.price.toLocaleString()+' 광닢']);});
  txt(S.coins.toLocaleString()+' 광닢',x+20,y+410,15,'#6a4a10','left','800');txt('가방이 가득 차면 펫도 줍지 못합니다.',x+20,y+440,13,'#7a6a50');}
function PET_TABS(x,y){['buy','sell','pet'].forEach((k,i)=>btn(x+16+i*120,y+38,112,28,k==='buy'?'구매':k==='sell'?'판매':'펫',()=>{S.shopTab=k;},S.shopTab===k));}
{const _dps=drawPagedShop;drawPagedShop=function(){if(S.shopTab==='pet')return drawPetShop();_dps();PET_TABS(150,38);};}
