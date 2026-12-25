/* ===== 2탄 지도 (M · 지도 버튼 · B) — 기획서 v1.5 9장 "15년 뒤 아르타 · 란 · 죽은 섬, 2부 12장 이후 공허 바다를 줄여 그린다" =====
   1탄 지도(p9zh) 그리기 틀(atSea · atBlob · atDots)을 그대로 쓰고, 2탄 모드에서만 drawAtlas를 바꾼다.
   「이야기 세계」 탭: 처음 · 란 · 녹스 · 아르타(루센 · 카논 · 에이라 · 이렌 · 고르딘) · 공허(매듭섬 · 요람섬). 장소마다 그곳에서 일어난 장 목록.
   「사냥터」 탭: G01~G10 — 몬스터 레벨, 가 본 곳은 눌러서 바로 간다(싸움 · 보스 중에는 안 됨).
   공허 바다는 진행 단계(0: 1부~2부 11장 · 1: 2부 끝 · 2: 3부 8장 · 3: 3부 11장 = 섬들이 닿음)에 따라 줄고 세계들이 가운데로 다가온다. */
const G2AT_C=[196,100];/* 공허의 가운데 */
const G2AT_PL={/* 장소: [이름, 기본 x, y, 세계] — 세계는 진행 단계마다 가운데로 끌려온다 */
  first:['처음 · 하얀 땅과 기둥',44,96,'first'],ran:['란 · 렌즈와 탑',120,44,'ran'],nox:['녹스 (하늘)',336,28,'nox'],
  lusen:['루센 · 첫 등대 · 썰물 동굴',262,146,'arta'],kanon:['카논 · 장부청 · 셈틀',306,108,'arta'],eira:['에이라 · 침묵의 관 · 마지막 등',366,154,'arta'],
  irene:['이렌 · 물에 잠긴 돔 · 종탑',358,80,'arta'],gordin:['고르딘 · 소금 평원 아래 2km',318,140,'arta'],
  void:['공허 · 항로',196,104,'void'],knot:['매듭섬 · 죽은 섬',170,128,'void'],cradle:['요람섬 · 하늘의 요람',214,76,'void'],floor:['공허의 바닥',196,100,'void']};
const G2AT_CH={g1c1:'lusen',g1c2:'lusen',g1c3:'kanon',g1c4:'kanon',g1c5:'kanon',g1c6:'irene',g1c7:'eira',g1c8:'eira',g1c9:'eira',g1c10:'kanon',g1c11:'eira',g1c12:'void',
  g2c1:'void',g2c2:'ran',g2c3:'ran',g2c4:'ran',g2c5:'ran',g2c6:'ran',g2c7:'ran',g2c8:'knot',g2c9:'ran',g2c10:'ran',g2c11:'ran',g2c12:'lusen',
  g3c1:'lusen',g3c2:'kanon',g3c3:'gordin',g3c4:'irene',g3c5:'irene',g3c6:'lusen',g3c7:'lusen',g3c8:'irene',g3c9:'void',g3c10:'floor',g3c11:'floor',g3c12:'lusen'};
const G2AT_F=[['g1c2rocks','lusen',-10,-12],['g2f_canal','kanon',-12,10],['g2f_irene','irene',-12,10],['g2f_gold','kanon',12,-12],['g2f_dock','eira',-14,-8],
  ['g2f_port','ran',-16,12],['g2f_tower','ran',16,12],['g2f_dead','knot',-12,10],['g2f_sky','lusen',14,-14],['g2f_echo','void',14,12]];
/* 섬 자리는 고정. 지도는 아르타만 보이다가 이야기가 닿는 만큼 넓어진다(g2AtRev 0~3) · 공허는 진행 단계(g2AtStage)마다 줄어든다 */
function g2AtC(){return G2AT_C;}
function g2AtStage(){return chDone('g3c11')?3:chDone('g3c8')?2:chDone('g2c12')?1:0;}
function g2AtSt(c){return chDone(c)||!!(chs(c)&&chs(c).started);}
function g2AtRev(){return chDone('g2c11')?3:g2AtSt('g2c2')?2:g2AtSt('g1c12')?1:0;}
function g2AtShown(k){const w=(G2AT_PL[k]||[])[3],r=g2AtRev();return w==='arta'?true:w==='void'?r>=1:w==='first'?r>=3:r>=2;}
const G2AT_VIEW=[[176,68,240],[116,46,300],[66,18,350],[0,0,416]];/* [x,y,너비] — 높이는 지도 비율(416:188)로 */
function g2AtPos(k){const p=G2AT_PL[k],s=g2AtStage();if(!p)return [0,0];let [,x,y]=p;
  /* 요람섬은 2부 끝에 루센 하늘로 */
  if(k==='cradle'&&s>=1){const l=g2AtPos('lusen');x=l[0]-12;y=l[1]-22;}
  return [x,y];}
function g2AtBase(){const s=g2AtStage(),rv=g2AtRev(),key='s'+s+'r'+rv+(chDone('g2c11')?'m':'');g2AtBase.c=g2AtBase.c||{};if(g2AtBase.c[key])return g2AtBase.c[key];
  const cv=mkC(AT_W,AT_H),x=cv.getContext('2d');atSea(x,17);
  /* 공허: 빛을 되돌리지 않는 회색 */
  const vr=[[74,52],[56,40],[38,28],[0,0]][s];
  if(vr[0]&&rv>=1){for(let yy=g2AtC()[1]-vr[1]-4;yy<=g2AtC()[1]+vr[1]+4;yy++)for(let xx=g2AtC()[0]-vr[0]-4;xx<=g2AtC()[0]+vr[0]+4;xx++){const a=Math.atan2(yy-g2AtC()[1],xx-g2AtC()[0]),k=1+0.12*Math.sin(a*5+1)+0.06*Math.sin(a*11),d=Math.hypot((xx-g2AtC()[0])/vr[0],(yy-g2AtC()[1])/vr[1])/k;
    if(d>1)continue;x.fillStyle=d>0.92?'#4a4c56':atRnd(xx*13+yy,5)<0.06?'#3a3c44':d<0.35?'#26272c':'#303238';x.fillRect(xx,yy,1,1);}}
  /* 처음 */
  if(rv>=3){const [cx,cy]=g2AtPos('first');atBlob(x,cx,cy,26,30,1,['#ffffff','#e8ecf4','#d8dce8','#ffffff']);x.fillStyle='#ffffff';x.fillRect(cx-1,cy-14,3,16);x.fillStyle='#b8c0d0';x.fillRect(cx+2,cy-14,1,16);
    if(!chDone('g2c11')){x.fillStyle='#e8a0a0';x.fillRect(cx+3,cy-15,1,2);}}
  /* 란: 탑과 렌즈 */
  if(rv>=2){const [cx,cy]=g2AtPos('ran');atBlob(x,cx,cy,32,22,3,['#f0d8a0','#c89a5a','#a07a40','#e8c080']);
    for(let t=0;t<16;t++){const px=Math.round(cx-24+atRnd(t,41)*48),py=Math.round(cy-10+atRnd(t+3,41)*18),h=3+Math.floor(atRnd(t+7,41)*7);if(Math.hypot((px-cx)/28,(py-cy)/18)>0.85)continue;x.fillStyle='#6a4a24';x.fillRect(px,py-h,2,h);x.fillStyle='#ffe0a0';x.fillRect(px,py-h,2,1);}
    x.fillStyle='#fff4c0';x.fillRect(cx-2,cy-19,5,5);x.fillStyle='#ffd060';x.fillRect(cx-1,cy-18,3,3);}
  /* 녹스: 하늘의 검붉은 원, 한쪽 가장자리 빛 */
  if(rv>=2){const [cx,cy]=g2AtPos('nox');for(let yy=-14;yy<=14;yy++)for(let xx=-14;xx<=14;xx++){const d=Math.hypot(xx,yy);if(d>14)continue;x.fillStyle=d>12.5&&xx>4?'#ffe0b0':d>12?'#5a1a1a':'#3a0e12';x.fillRect(cx+xx,cy+yy,1,1);}}
  /* 아르타 대륙 + 에이라 얼음 + 고르딘 소금 */
  {const [lx,ly]=g2AtPos('lusen'),[kx,ky]=g2AtPos('kanon'),[ex,ey]=g2AtPos('eira'),[ix,iy]=g2AtPos('irene'),[gx,gy]=g2AtPos('gordin');
    atBlob(x,Math.round((lx+kx+ex)/3)+4,Math.round((ly+ky+ey)/3)+2,62,32,6,['#e8d8a0','#6a8a3a','#4a6a2a','#8a6a3a']);
    atBlob(x,ex,ey,18,12,8,['#ffffff','#d8e8f8','#b8d0e8','#ffffff']);atBlob(x,gx,gy,14,8,9,['#fff8ec','#e8e0d0','#d0c8b8','#ffffff']);
    atBlob(x,ix,iy,13,10,10,s>=1?['#e8d8b0','#8ab0a0','#6a9a8a','#c8e0d8']:['#3a6a94','#2a5a84','#1c4a74','#4a7aa4']);x.fillStyle='#f0f0f0';x.fillRect(ix-1,iy-7,2,6);
    for(let t=0;t<26;t++){const px=Math.round(lx-30+atRnd(t,51)*120),py=Math.round(ky-24+atRnd(t+9,51)*50);if(Math.hypot((px-(lx+kx+ex)/3)/56,(py-(ly+ky+ey)/3)/28)<0.7)atTree(x,px,py,'#2a5a22','#4a3018');}}
  /* 죽은 섬들 · 매듭섬 · 요람섬 */
  if(s<3&&rv>=1){[[-34,-20],[36,22],[-20,30],[40,-24]].forEach(([dx,dy],i)=>{const f=[1,0.8,0.6][s];atBlob(x,Math.round(g2AtC()[0]+dx*f),Math.round(g2AtC()[1]+dy*f),5,4,20+i,['#8a8a90','#5a5a60','#4a4a50','#6a6a70']);});}
  if(rv>=1){const [cx,cy]=g2AtPos('knot');atBlob(x,cx,cy,9,6,31,['#a8a8ae','#6a6a70','#55555c','#8a8a90']);x.fillStyle='#c8c8d0';for(let i=-6;i<=6;i+=3)x.fillRect(cx+i,cy-1,2,1);}
  if(rv>=1||s>=1){const [cx,cy]=g2AtPos('cradle');atBlob(x,cx,cy,9,5,33,['#d8d0c0','#9a9080','#7a7060','#c8c0b0']);for(let i=-6;i<=6;i+=3){x.fillStyle='#e8e0d0';x.fillRect(cx+i,cy+4,1,3);x.fillRect(cx+i-1,cy+7,3,1);}}
  /* 원: 처음 → 녹스 → 란 → 아르타 (2부 11장 뒤 — 끝이 벌어진 원) · 원 밖 점에서 원까지 짧은 줄 */
  const rk=['first','nox','ran','kanon'],ring=rk.map(g2AtPos);for(let i=0;i<ring.length;i++){if(!g2AtShown(rk[i])||!g2AtShown(rk[(i+1)%4]))continue;if(!chDone('g2c11')&&(i===1||i===2))continue;if(i===ring.length-1&&chDone('g2c11'))continue;atDots(x,ring[i],ring[(i+1)%ring.length],chDone('g2c11')?'#fff0c0':'#a89a80',4);}
  if(!chDone('g2c11')&&rv>=3)atDots(x,g2AtPos('first'),g2AtPos('nox'),'#a89a80',5);
  return g2AtBase.c[key]=cv;}
function g2AtSun(){if(g2AtRev()<1)return g2AtPos('kanon').map((v,i)=>v+(i?-24:0));/* 해: 1부 끝~2부 11장은 란 위에 멈춤, 그 뒤 녹스 쪽 */const [x,y]=chDone('g2c11')?g2AtPos('nox'):chDone('g1c12')?g2AtPos('ran'):g2AtPos('kanon');return [x+(chDone('g2c11')?-18:0),y-(chDone('g2c11')?2:24)];}
function g2AtHere(){const ch=chOf(M.id);if(ch&&G2AT_CH[ch.id])return G2AT_CH[ch.id];const f=G2AT_F.find(a=>a[0]===M.id);return f?f[1]:null;}
function g2FieldLv(id){const m=MAPS[id];let a=999,b=0;for(const s of (m&&m.spawns)||[]){const d=MOBS[s.mob];if(d&&d.lv){a=Math.min(a,d.lv);b=Math.max(b,d.lv);}}return a<999?[a,b]:null;}
function g2FieldOpen(id){if(id==='g1c2rocks')return chDone('g1c1')||!!(S.g2.fvis||{})[id];return !!(S.g2.fvis||{})[id];}
{const _lm=loadMap;loadMap=function(id,from){_lm(id,from);if(g2On()&&S.g2&&G2AT_F.some(a=>a[0]===id)){S.g2.fvis=S.g2.fvis||{};S.g2.fvis[id]=1;}};}
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();o.fvis=S.g2.fvis||{};o.atSeen=S.g2.atSeen;return o;};}
{const _in=g2InitState;g2InitState=function(o){_in(o);S.g2.fvis=(o&&o.fvis)||{};S.g2.atSeen=o&&o.atSeen!=null?o.atSeen:null;g2AtBase.v=null;};}
function g2AtGo(id){if(S.bossActive||S.g2.combatT>0){toast('싸움이 끝난 뒤에 이동할 수 있다',1.6);return false;}const ch=chOf(M.id);if(ch&&ch.g2&&!chDone(ch.id)&&(chs(ch.id).running||chs(ch.id).bossOn)){toast('장면이 끝난 뒤에',1.4);return false;}
  S.win=null;loadMap(id,null);const md=MAPS[id];if(md&&md.start){P.x=md.start.c*TS+3;P.y=(md.start.r+1)*TS-P.h;P.vx=P.vy=0;for(const m of mates){m.x=P.x-12;m.y=P.y;}}toast(md.name,1.6);save();return true;}
function g2AtStory(){const id=S.g2.lastCh&&!chDone(S.g2.lastCh)?S.g2.lastCh:G2_CH.find(c=>!chDone(c))||S.g2.lastCh;return id;}
{const _da=drawAtlas;drawAtlas=function(){if(!g2On())return _da();const x=50,y=30,w=860,h=460,mx=x+14,my=y+70,SC=2;panel(x,y,w,h,'지도 · 현재 '+(M?M.name:''));
  if(S.atlasTab!=='g2hunt')S.atlasTab='g2story';
  [['g2story','이야기 세계'],['g2hunt','사냥터']].forEach(([k,n],i)=>btn(x+14+i*110,y+38,104,26,n,()=>{S.atlasTab=k;},S.atlasTab===k));
  const st=g2AtStage(),rv=g2AtRev();txt((st?['','공허가 좁아졌다 (2부 끝)','공허가 더 좁아졌다 (소리배)','공허가 사라졌다 · 바다가 이어졌다'][st]:['아르타','공허 항로가 열렸다','바깥 — 란과 녹스','원 전체 — 처음까지'][rv])+' · 노란 고리 = 지금 이야기',x+250,y+56,11,'#6a5a40','left','700');
  const cur=g2AtStory();if(cur&&g2ChDef(cur)&&(g2ResumeMap(g2ChDef(cur)).id!==M.id||!g2GateOk(cur))){
    const n=g2ChDef(cur);btn(x+w-190,y+38,176,26,(g2GateOk(cur)?'지금 장으로 · ':'다음 장 준비 · ')+n.short,()=>{if(S.bossActive||S.g2.combatT>0){toast('싸움이 끝난 뒤에',1.4);return;}const active=chOf(M.id);
    if(active?.g2&&(chs(active.id).running||chs(active.id).bossOn)){toast('장면이 끝난 뒤에 이동하세요',1.4);return;}
    S.win=null;g2GoChapter(cur);},false);}
  /* 보는 범위: 새로 넓어졌으면 예전 범위에서 천천히 펼친다 */
  const T=G2AT_VIEW[rv];if(S.g2.atSeen==null)S.g2.atSeen=rv;
  if(!g2AtBase.v||S.g2.atSeen<rv){g2AtBase.v=G2AT_VIEW[Math.min(S.g2.atSeen,rv)].slice();if(S.g2.atSeen<rv){S.g2.atSeen=rv;toast('지도가 넓어졌다',1.8);}}
  const V=g2AtBase.v,nt=performance.now(),dt=Math.min(0.1,((nt-(g2AtBase.t||nt))/1000));g2AtBase.t=nt;for(let i=0;i<3;i++)V[i]+=(T[i]-V[i])*Math.min(1,dt*2.2);
  const OUT=(X,Y)=>X<mx||Y<my||X>mx+AT_W*SC||Y>my+AT_H*SC,VH=V[2]*AT_H/AT_W,Z=AT_W*SC/V[2],SX=px=>mx+(px-V[0])*Z,SY=py=>my+(py-V[1])*Z;
  u.save();u.imageSmoothingEnabled=false;u.drawImage(g2AtBase(),V[0],V[1],V[2],VH,mx,my,AT_W*SC,AT_H*SC);u.restore();
  u.save();u.beginPath();u.rect(mx,my,AT_W*SC,AT_H*SC);u.clip();u.strokeStyle='#5a3a1a';u.lineWidth=3;u.strokeRect(mx-1,my-1,AT_W*SC+2,AT_H*SC+2);
  {const [sx,sy]=g2AtSun();u.fillStyle='rgba(255,220,120,0.35)';u.beginPath();u.arc(SX(sx),SY(sy),12,0,7);u.fill();u.fillStyle='#ffe08a';u.beginPath();u.arc(SX(sx),SY(sy),6,0,7);u.fill();}
  for(const [k,cx,cy] of [['first',0,-34],['ran',0,-28],['nox',0,-19],['kanon',10,62],['void',0,-6]]){if((k==='void'&&st>=3)||!g2AtShown(k))continue;const [px,py]=g2AtPos(k);
    otxt({first:'처음',ran:'란',nox:'녹스',kanon:'아르타',void:'공허'}[k],SX(px+cx/SC*2),SY(py+cy/SC*2),11,'#fff4d0','#1a1208','center','900');}
  const here=g2AtHere(),blink=Math.floor(S.time*3)%2===0;let youAt=null;
  if(S.atlasTab==='g2story'){const curPl=cur&&G2AT_CH[cur];
    for(const k in G2AT_PL){if((k==='floor'&&!chDone('g3c9'))||(k==='void'&&st>=3)||!g2AtShown(k))continue;const chs2=Object.keys(G2AT_CH).filter(c=>G2AT_CH[c]===k&&G2_CH.includes(c));if(!chs2.length)continue;
      const [px,py]=g2AtPos(k),X=SX(px),Y=SY(py),out=OUT(X,Y),known=chs2.some(c=>chDone(c)||chs(c).started),r=5;
      if(out)continue;if(curPl===k){u.strokeStyle='#ffd23a';u.lineWidth=2;u.beginPath();u.arc(X,Y,r+5,0,7);u.stroke();}
      u.fillStyle='#1a1208';u.fillRect(X-r-1,Y-r-1,(r+1)*2,(r+1)*2);u.fillStyle=here===k?(blink?'#ffe23a':'#fff8c8'):known?'#ffffff':'#8a8a8a';u.fillRect(X-r,Y-r,r*2,r*2);u.fillStyle=here===k?'#a86a10':'#5a6e9a';u.fillRect(X-2,Y-2,4,4);
      if(here===k)youAt=[X,Y,r];
      const tip=[G2AT_PL[k][0]].concat(chs2.map(c=>{const d=g2ChDef(c);return (chDone(c)?'✓ ':c===cur?'▶ ':'· ')+d.short+' 「'+d.title+'」';}).slice(0,9));if(here===k)tip.push('▶ 지금 여기');hit(X-r-4,Y-r-4,(r+4)*2,(r+4)*2,null,tip);}}
  else{for(const [id,k,dx,dy] of G2AT_F){if(!MAPS[id]||!g2AtShown(k))continue;const [px,py]=g2AtPos(k),X=SX(px+dx*SC/Z),Y=SY(py+dy*SC/Z),out=OUT(X,Y),open=g2FieldOpen(id),lv=g2FieldLv(id),r=5,on=M.id===id;
      if(out)continue;if(lv&&S.lv>=lv[0]-2&&S.lv<=lv[1]+3){u.strokeStyle='#ffd23a';u.lineWidth=2;u.beginPath();u.arc(X,Y,r+5,0,7);u.stroke();}
      u.fillStyle='#1a1208';u.fillRect(X-r-1,Y-r-1,(r+1)*2,(r+1)*2);u.fillStyle=on?(blink?'#ffe23a':'#fff8c8'):open?'#ff9a6a':'#6a5a58';u.fillRect(X-r,Y-r,r*2,r*2);if(on)youAt=[X,Y,r];
      const nm=MAPS[id].name,g=nm.split(' · ')[0];otxt(g,X,Y+16,10,open?'#fff4d0':'#a89a8a','#1a1208','center','800');
      const tip=[nm,lv?'몬스터 Lv'+lv[0]+'~'+lv[1]:'',open?(on?'▶ 지금 여기':'클릭: 바로 이동'):'아직 가 보지 않았다 — 이야기에서 입구가 열린다'].filter(Boolean);
      hit(X-r-4,Y-r-4,(r+4)*2,(r+4)*2,open&&!on?()=>g2AtGo(id):null,tip);}}
  /* 사냥터 탭인데 지금 사냥터가 아니면: 지금 있는 이야기 장소 자리에 표시 · 지도에 없는 맵이면 길로 이어진 가장 가까운 장소 */
  let nearNm=null;if(!youAt){let k=S.atlasTab==='g2story'?null:here;if(!k&&here==null){const nid=atNearest(M.id,id=>{const c=chOf(id);return !!(c&&G2AT_CH[c.id])||G2AT_F.some(a=>a[0]===id);});
      if(nid){const c=chOf(nid);k=c&&G2AT_CH[c.id]?G2AT_CH[c.id]:G2AT_F.find(a=>a[0]===nid)[1];nearNm=MAPS[nid].name;}}
    if(k&&G2AT_PL[k]){const [px,py]=g2AtPos(k),X=SX(px),Y=SY(py);if(!OUT(X,Y))youAt=[X,Y,5];}}
  if(youAt)atYouMark(youAt[0],youAt[1],youAt[2],nearNm?'근처':'지금 여기');
  u.restore();u.strokeStyle='#5a3a1a';u.lineWidth=3;u.strokeRect(mx-1,my-1,AT_W*SC+2,AT_H*SC+2);
  if(nearNm)txt('지금: '+M.name+' · 「'+nearNm+'」 근처',x+14,y+h-3,10,'#7a5a3a','left','700');
  else if(!youAt)txt('지금 있는 맵은 지도에 점이 없다 · '+M.name,x+14,y+h-3,10,'#7a5a3a','left','700');};}
/* B: 2탄에서는 1탄 사냥 세계로 가지 않고 지도의 「사냥터」 탭을 연다 */
{const _tw=travelWorldPrompt;travelWorldPrompt=function(){if(!g2On())return _tw();if(!S||!['play','pause'].includes(S.state))return;S.win=S.win==='atlas'?null:'atlas';S.atlasTab='g2hunt';};}
