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

/* ── 펫 그림 (20×20 도트, 녹틸처럼 어두운 테두리 + 3단 명암). 글자 하나 = 한 칸, '.' = 빈칸. 오른쪽을 보고 그린다 ── */
const PET_PIX={"pet_mote": {"pal": {"O": "#5a3a10", "D": "#e0a020", "M": "#ffd84a", "L": "#fff4a0", "W": "#ffffff", "E": "#3a2408", "w": "#d8f4ff", "v": "#9ad0f0", "A": "#ff9a7a"}, "f": [["....................", "....................", "..ww.....OO.....ww..", ".wvvw...O..O...wvvw.", ".wvvvw..O......wvvvw", "..wvvw..OOOO..wvvw..", "...ww.OODMMDOO.ww...", ".....ODMMLLMMDO.....", "....ODMLLWWLLMDO....", "....OMLLWWWLLLMO....", "....OMLEWLLEWLMO....", "....OMLEELLEELMO....", "....OMALLLLLLAMO....", "....ODMLLEELLMDO....", ".....ODMLLLLMDO.....", "......OODMMDOO......", "........OOOO........", "....................", "....................", "...................."],
  ["....................", "....................", ".........OO.........", "........O..O........", "........O...........", "........OOOO........", ".ww...OODMMDOO...ww.", "wvvw.ODMMLLMMDO.wvvw", "wvvvwDMLLWWLLMDwvvvw", ".wwwOMLLWWWLLLMOwww.", "....OMLEWLLEWLMO....", "....OMLEELLEELMO....", "....OMALLLLLLAMO....", "....ODMLLEELLMDO....", ".....ODMLLLLMDO.....", "......OODMMDOO......", "........OOOO........", "....................", "....................", "...................."]]}, "pet_owl": {"pal": {"O": "#2a1a0e", "D": "#7a5228", "M": "#b07c40", "L": "#d8a868", "W": "#fff0d0", "E": "#1a1008", "Y": "#ffd23a", "B": "#e8902a", "w": "#f4e0b8"}, "f": [["....................", "....OO........OO....", "....ODO......ODO....", "....ODMOOOOOOMDO....", "...ODMMMMMMMMMMDO...", "...OMWWWMMMMWWWMO...", "..OMWWEEWMMWEEWWMO..", "..OMWWEYWMMWEYWWMO..", "..OMMWWWMBBMWWWMMO..", ".ODOMMMMMBBMMMMMODO.", "OMDOMLwwLMMLwwLMODMO", "OMDOMwLwwLLwwLwMODMO", ".ODOMLwwLwwLwwLMODO.", "..OOMMwLwwwwLwMMOO..", "....OMMLwwwwLMMO....", "....ODMMMMMMMMDO....", ".....OOBOOOOBOO.....", "......BB....BB......", "....................", "...................."],
  ["....................", "....OO........OO....", "....ODO......ODO....", "....ODMOOOOOOMDO....", "...ODMMMMMMMMMMDO...", "...OMWWWMMMMWWWMO...", "..OMWWEEWMMWEEWWMO..", "..OMWWEYWMMWEYWWMO..", "OOOMMWWWMBBMWWWMMOOO", "OMOOMMMMMBBMMMMMOOMO", ".OOOMLwwLMMLwwLMOOO.", "...OMwLwwLLwwLwMO...", "...OMLwwLwwLwwLMO...", "..OOMMwLwwwwLwMMOO..", "....OMMLwwwwLMMO....", "....ODMMMMMMMMDO....", ".....OOBOOOOBOO.....", "......BB....BB......", "....................", "...................."]]}, "pet_fox": {"pal": {"O": "#2a140a", "D": "#b8501a", "M": "#f07a2a", "L": "#ffa850", "W": "#fff4e0", "E": "#1a0c06", "K": "#4a2a1a"}, "f": [["....................", "....................", "....................", "............OO..OO..", "...........OMO.OMO..", "...........OMMOMKO..", "...........OMMMMMO..", "..OOO.....OMMEMMMLO.", ".OLMMO....OMMMMWWWEO", "OWLMMDO...ODMMWWWOO.", "OWWLMMDOOOODMMWWO...", ".OWLLMMMMMMMMMMWO...", "..OOLMMMMMMMMMWWO...", "....OMMMMMMMMWWWO...", "....ODMMMMMMDWWO....", "....ODDOOOOODDO.....", "....OKO....OKO......", "....OKO.....OKO.....", "....OO......OO......", "...................."],
  ["....................", "....................", "....................", "............OO..OO..", "...........OMO.OMO..", "...........OMMOMKO..", "..OO.......OMMMMMO..", ".OLMO.....OMMEMMMLO.", "OWLMDO....OMMMMWWWEO", "OWLMMDO..OODMMWWWOO.", "OWWLMMDOOOODMMWWO...", ".OWLLMMMMMMMMMMWO...", "..OOLMMMMMMMMMWWO...", "....OMMMMMMMMWWWO...", "....ODMMMMMMDWWO....", "....ODDOOOOODDO.....", "....OKO.....OKO.....", ".....OKO...OKO......", ".....OO....OO.......", "...................."]]}, "pet_whale": {"pal": {"O": "#122a48", "D": "#3a78b8", "M": "#62a8e8", "L": "#9ad4ff", "W": "#eef8ff", "E": "#0a1830", "A": "#ffb0c0", "s": "#c8ecff"}, "f": [["....................", "......s..s..........", ".......ss...........", "........s...........", ".......OOOOOO.......", ".....OOMMLLLMOO.....", "....OMMLLLLLLLMO....", "...OMMLLLLLLLLLMO...", "..OMMMLLLLLLLLLLMO.O", "..OMMMLLLWLLEWLLMOOO", ".OMMMMMLLLLLEELLMODO", ".OMMMMMMLLLLLLAMMODO", ".ODMWWMWMWWMWWMMMOOO", "..ODWWWWWWWWWWWMMO.O", "...ODWWWWWWWWWMDO...", "....OODDMMMDDDOO....", ".....OMDO..OMDO.....", "......OO....OO......", "....................", "...................."],
  ["....................", ".....s....s.........", "......s..s..........", "........s...........", ".......OOOOOO.......", ".....OOMMLLLMOO.....", "....OMMLLLLLLLMO....", "...OMMLLLLLLLLLMO.OO", "..OMMMLLLLLLLLLLMODO", "..OMMMLLLWLLEWLLMOO.", ".OMMMMMLLLLLEELLMOO.", ".OMMMMMMLLLLLLAMMOO.", ".ODMWWMWMWWMWWMMMO..", "..ODWWWWWWWWWWWMMO..", "...ODWWWWWWWWWMDO...", "....OODDMMMDDDOO....", ".....OMDO..OMDO.....", "......OO....OO......", "....................", "...................."]]}};
const PET_ART=(()=>{const cache={};
 function draw(id,f){const k=id+':'+f;if(cache[k])return cache[k];const c=mkC(20,20),x=c.getContext('2d'),D=PET_PIX[id]||PET_PIX.pet_mote,rows=D.f[f?1:0];
  for(let y=0;y<20;y++)for(let i=0;i<20;i++){const ch=rows[y][i];if(ch==='.')continue;x.fillStyle=D.pal[ch]||'#ff00ff';x.fillRect(i,y,1,1);}
  return cache[k]=c;}
 /* 바닥에 깔리는 은은한 빛: 매끈한 원 대신 계단진 도트 원 */
 const halo={};function glow(col){if(halo[col])return halo[col];const c=mkC(25,25),x=c.getContext('2d');x.fillStyle=col;for(let y=0;y<25;y++)for(let i=0;i<25;i++){const d=Math.hypot(i-12,y-12);if(d<=12.2&&(d<8.5||(i+y)%2===0))x.fillRect(i,y,1,1);}return halo[col]=c;}
 return {draw,glow};})();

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
  g.save();g.globalAlpha=0.22;g.imageSmoothingEnabled=false;g.drawImage(PET_ART.glow(pi.col),X-12,Y-12);g.restore();
  g.save();g.translate(X,Y);if(PET.face<0)g.scale(-1,1);g.imageSmoothingEnabled=false;g.drawImage(c,-10,-10);g.restore();
  if(PET.tgt){const tx=Math.round(PET.tgt.x+5-cam.x),ty=Math.round(PET.tgt.y+5-cam.y),n=Math.floor(Math.hypot(tx-X,ty-Y)/5);g.save();g.globalAlpha=0.45;g.fillStyle=pi.col2;for(let k=1;k<n;k++)g.fillRect(Math.round(X+(tx-X)*k/n),Math.round(Y+(ty-Y)*k/n),2,2);g.restore();}};}

/* ── 상점 「펫」 탭 ── */
function petBuy(id){const p=PET_BY[id];if(petsL().includes(id))return;if(S.coins<p.price){toast('광닢이 모자라다 ('+p.price.toLocaleString()+' 광닢)');return;}
  S.coins-=p.price;petsL().push(id);S.pet=id;PET.map=null;logMsg(p.name+'을(를) 데려왔다 · 광닢 -'+p.price.toLocaleString(),'#ffe08a');toast(p.name+' · 떨어진 물건을 주워 온다');save();}
function equipPet(id){if(!petsL().includes(id)||!PET_BY[id])return false;S.pet=S.pet===id?null:id;PET.map=null;PET.tgt=null;
  toast(S.pet?PET_BY[id].name+'와(과) 함께한다':PET_BY[id].name+'을(를) 쉬게 한다');save();return true;}
function drawPetShop(){const x=150,y=38,w=660,h=460;panel(x,y,w,h,(M.shop?.name||M.name+' 상점'));
  PET_TABS(x,y);
  txt('펫은 떨어진 아이템과 광닢을 알아서 주워 옵니다. 한 번에 한 마리만 데리고 다닙니다.',x+20,y+88,12,'#7a6a50','left','700');
  PETS.forEach((p,i)=>{const yy=y+100+i*68,own=petsL().includes(p.id),on=S.pet===p.id;rr(x+14,yy,w-28,62,6,on?'#fff2cc':'#fff8ea',on?'#d8a040':'#c8b48a');
    rr(x+22,yy+7,48,48,6,'#2a2440');u.imageSmoothingEnabled=false;u.drawImage(PET_ART.draw(p.id,Math.floor(performance.now()/300)%2),x+26,yy+11,40,40);
    txt(p.name,x+82,yy+22,15,'#3a2a10','left','900');if(on)txt('함께하는 중',x+82+u.measureText(p.name).width+16,yy+22,11,'#b8701a','left','800');
    txtFit(p.desc,x+82,yy+40,330,11,'#6a5a40','600');txt('줍는 범위 '+p.range+' · 속도 '+p.speed+(p.two?' · 한 번에 2개':''),x+82,yy+55,11,'#3a6a8a','left','700');
    if(!own){txt(p.price.toLocaleString()+' 광닢',x+w-120,yy+24,13,S.coins>=p.price?'#6a4a10':'#b04a3a','right','900');btn(x+w-110,yy+16,92,30,'구매',()=>petBuy(p.id),false,S.coins<p.price);}
    else btn(x+w-130,yy+16,112,30,on?'쉬게 하기':'데리고 다니기',()=>equipPet(p.id),on);
    hit(x+14,yy,w-150,62,null,[p.name,p.desc,'줍는 범위 '+p.range+' · 속도 '+p.speed+(p.two?' · 한 번에 2개 줍기':''),own?(on?'지금 함께하는 중':'가지고 있음'):'가격 '+p.price.toLocaleString()+' 광닢']);});
  txt(S.coins.toLocaleString()+' 광닢',x+20,y+410,15,'#6a4a10','left','800');txt('가방이 가득 차면 펫도 줍지 못합니다.',x+20,y+440,13,'#7a6a50');}
function PET_TABS(x,y){['buy','sell','pet'].forEach((k,i)=>btn(x+16+i*120,y+38,112,28,k==='buy'?'구매':k==='sell'?'판매':'펫',()=>{S.shopTab=k;},S.shopTab===k));}
{const _dps=drawPagedShop;drawPagedShop=function(){if(S.shopTab==='pet')return drawPetShop();_dps();PET_TABS(150,38);};}

/* ── 펫 관리: 보유 목록과 현재 동행 펫 ── */
function drawPetWindow(){const x=150,y=38,w=660,h=460,active=petInfo(),owned=petsL();panel(x,y,w,h,'펫 관리 · '+owned.length+'/'+PETS.length+'마리');
  rr(x+14,y+40,w-28,88,7,'#e9e1ce','#c8b48a');
  if(active){rr(x+24,y+49,70,70,6,'#29364a');u.imageSmoothingEnabled=false;u.drawImage(PET_ART.draw(active.id,Math.floor(S.time*6)%2),x+29,y+54,60,60);
    txt('현재 함께하는 펫',x+108,y+66,12,'#7a6a50','left','700');txt(active.name,x+108,y+90,18,'#3a2a10','left','900');
    txt('줍는 범위 '+active.range+' · 속도 '+active.speed+(active.two?' · 한 번에 2개':''),x+108,y+113,12,'#3a6a8a','left','700');
    btn(x+w-132,y+70,104,30,'쉬게 하기',()=>equipPet(active.id));}
  else{txt('현재 동행 중인 펫 없음',x+28,y+78,17,'#3a2a10','left','800');txt('아래에서 보유한 펫을 선택하세요.',x+28,y+106,12,'#7a6a50','left','600');}
  txt('모은 펫 · 한 번에 한 마리만 동행할 수 있어요',x+18,y+151,13,'#5a4a30','left','800');
  PETS.forEach((p,i)=>{const yy=y+160+i*65,has=owned.includes(p.id),on=S.pet===p.id&&has;
    rr(x+14,yy,w-28,59,6,on?'#fff1c7':has?'#fff8ea':'#e3ded4',on?'#d8a040':'#c8b48a');rr(x+22,yy+6,47,47,5,has?'#29364a':'#707070');
    if(has){u.imageSmoothingEnabled=false;u.drawImage(PET_ART.draw(p.id,Math.floor(S.time*6)%2),x+25,yy+9,40,40);}else txt('?',x+45,yy+38,25,'#c7c7c7','center','900');
    txt(p.name,x+80,yy+23,15,has?'#3a2a10':'#8a8070','left','900');txtFit(has?p.desc:'아직 만나지 못함 · 상점의 펫 탭에서 구매',x+80,yy+43,410,11,has?'#6a5a40':'#8a8070','600');
    if(has)btn(x+w-131,yy+14,110,30,on?'해제':'동행하기',()=>equipPet(p.id),on);
    else txt('미보유',x+w-45,yy+35,12,'#8a8070','right','700');});
  txt(KT.winPet+': 열기/닫기 · 상점에서 구매한 펫은 여기에 모입니다.',x+18,y+h-13,11,'#7a6a50','left','600');}
const _drawWin_pets=drawWin;drawWin=function(){if(S.win==='pet')return drawPetWindow();return _drawWin_pets();};
if(!codesFor('winPet').length&&!KEYMAP.KeyV)KEYMAP.KeyV='winPet'; // 기존 사용자 키 설정에도 새 단축키 제공
const _step_pets=step;step=function(dt){if(S.state==='play'&&pressed.winPet)toggleWin('pet');return _step_pets(dt);};
document.getElementById('b-pet').addEventListener('click',e=>{e.currentTarget.blur();toggleWin('pet');});
