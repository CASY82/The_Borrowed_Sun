/* ===== 지도 보기(M): 픽셀로 그린 세계 지도 위에 점, 올리면 그 맵 정보 =====
   「사냥 세계」: 허브 섬 5개, 섬마다 구간 사냥 구역(입구·중턱·우두머리 터 점 3개), 던전(동굴)·축제장(깃발)
   「마을·지역」: 이야기 대륙 3덩이 + 사이드 지역 섬 4개 위에 마을 점
   점: 흰 점 = 가 본 곳 · 회색 = 아직 · 노란 고리 = 지금 레벨에 맞는 곳 · 깜빡이는 노랑 = 지금 있는 곳. 이동진에서 열면 점을 눌러 바로 이동 */
const AT_W=416,AT_H=188;
const atRnd=(i,s)=>fh(i,s);
function atBlob(x,cx,cy,rx,ry,seed,cols){/* 해변 → 땅 → 안쪽 땅, 가장자리를 들쭉날쭉하게 */
  for(let y=Math.floor(cy-ry-3);y<=cy+ry+3;y++)for(let xx=Math.floor(cx-rx-3);xx<=cx+rx+3;xx++){const a=Math.atan2((y-cy)/ry,(xx-cx)/rx),k=1+0.18*Math.sin(a*3+seed)+0.1*Math.sin(a*7+seed*2),d=Math.hypot((xx-cx)/rx,(y-cy)/ry)/k;
    if(d>1.08)continue;x.fillStyle=d>0.98?cols[0]:d>0.86?cols[1]:atRnd(xx*7+y,seed)<0.03?cols[3]:cols[2];x.fillRect(xx,y,1,1);}}
function atTree(x,px,py,c1,c2){x.fillStyle=c2;x.fillRect(px,py+2,1,2);x.fillStyle=c1;x.fillRect(px-1,py,3,2);x.fillRect(px,py-1,1,1);}
function atPeak(x,px,py,c1,c2){x.fillStyle=c1;for(let i=0;i<4;i++)x.fillRect(px-i,py+i,i*2+1,1);x.fillStyle=c2;x.fillRect(px,py,1,1);x.fillRect(px-1,py+1,1,1);}
function atSea(x,seed){x.fillStyle='#16304e';x.fillRect(0,0,AT_W,AT_H);for(let i=0;i<900;i++){const px=Math.floor(atRnd(i,seed)*AT_W),py=Math.floor(atRnd(i+3,seed)*AT_H);x.fillStyle=atRnd(i+7,seed)<0.5?'#1c3a5c':'#12283f';x.fillRect(px,py,2,1);}
  for(let i=0;i<70;i++){const px=Math.floor(atRnd(i+50,seed)*AT_W),py=Math.floor(atRnd(i+90,seed)*AT_H);x.fillStyle='#3a6a94';x.fillRect(px,py,2,1);x.fillRect(px+3,py+1,2,1);}}
function atDots(x,a,b,col,gap){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/(gap||3));x.fillStyle=col;for(let i=1;i<n;i++){if(i%2)continue;x.fillRect(Math.round(a[0]+(b[0]-a[0])*i/n),Math.round(a[1]+(b[1]-a[1])*i/n),1,1);}}
/* ---------- 사냥 세계 좌표 ---------- */
const AT_HUB_POS=[[56,118],[136,60],[210,126],[288,58],[364,120]];
const AT_HUB_COL=[['#e8d8a0','#7a9a3a','#5a7a2a','#c88a3a'],['#d8d0c0','#8a8a7a','#6a7060','#a0a090'],['#f4f8ff','#c8d8f0','#9ab0d8','#ffffff'],['#d8c8b0','#7a5a7a','#5a3a5a','#c8a060'],['#f0e0a0','#c8a050','#a07a30','#fff0b0']];
function atHuntNodes(){if(atHuntNodes.c)return atHuntNodes.c;const nodes=[];HUNT_HUBS.forEach((H,hi)=>{const [cx,cy]=AT_HUB_POS[hi],bands=HUNT_BANDS.filter(b=>hubOf(b[0])===H);
    nodes.push({id:H.id,kind:'hub',x:cx,y:cy,hub:hi});
    bands.forEach((b,j)=>{const ang=-Math.PI*0.95+j*(Math.PI*1.9/Math.max(1,bands.length-1))+(hi%2?0.3:0);for(let k=0;k<3;k++){const r=10+k*6.5;nodes.push({id:'hb'+b[0]+['','_2','_3'][k],kind:['in','mid','boss'][k],x:Math.round(cx+Math.cos(ang)*r*1.25),y:Math.round(cy+Math.sin(ang)*r*0.85),hub:hi,L:b[0],band:b,k});}});
    nodes.push({id:'hd'+(hi+1)+'_1',kind:'dun',x:cx-26,y:cy+(hi%2?22:-22),hub:hi},{id:'he'+(hi+1),kind:'evt',x:cx+26,y:cy+(hi%2?22:-22),hub:hi});});
  return atHuntNodes.c=nodes;}
function atHuntBase(){if(atHuntBase.c)return atHuntBase.c;const cv=mkC(AT_W,AT_H),x=cv.getContext('2d');atSea(x,3);
  for(let i=0;i<4;i++)atDots(x,AT_HUB_POS[i],AT_HUB_POS[i+1],'#c8e0ff',4);/* 뱃길 */
  AT_HUB_POS.forEach(([cx,cy],i)=>{atBlob(x,cx,cy,37,29,i*1.7+1,AT_HUB_COL[i]);const C=AT_HUB_COL[i];
    for(let t=0;t<14;t++){const px=Math.round(cx+(atRnd(t,i+20)-0.5)*70),py=Math.round(cy+(atRnd(t+5,i+20)-0.5)*48);if(Math.hypot((px-cx)/40,(py-cy)/30)>0.8)continue;
      if(i===1||i===4)atPeak(x,px,py,i===4?'#b08a40':'#7a7a70','#ffffff');else if(i===2)atTree(x,px,py,'#ffffff','#c8d8f0');else if(i===3){x.fillStyle='#4a2a4a';x.fillRect(px,py,2,4);x.fillStyle='#c8a060';x.fillRect(px,py,2,1);}else atTree(x,px,py,'#3a6a2a','#5a3a1a');}});
  const N=atHuntNodes();for(const n of N){if(n.kind==='in'||n.kind==='dun'||n.kind==='evt'){const h=N.find(o=>o.kind==='hub'&&o.hub===n.hub);atDots(x,[h.x,h.y],[n.x,n.y],'#fff4d0',2);}if(n.kind==='mid'||n.kind==='boss'){const p=N.find(o=>o.band===n.band&&o.k===n.k-1);atDots(x,[p.x,p.y],[n.x,n.y],'#fff4d0',2);}}
  return atHuntBase.c=cv;}
/* ---------- 이야기 세계 좌표 ---------- */
const AT_STORY=[['town',40,122],['burrow',62,100],['salgu',86,116],['gordin',104,88],['inkgol',128,108],['c10irene',150,84],['c11ern',170,110],
  ['p2c3city',214,70],['p2c5hall',236,96],['p2c7city',258,62],['p3c1kanon',300,84],['p3c4stair',322,112],['p3c6camp',348,94],['p3c8bay',372,70],
  ['kd_town',232,140],['hr_town',190,154],['as_town',286,150],['nx_town',334,158]];
function atStoryBase(){if(atStoryBase.c)return atStoryBase.c;const cv=mkC(AT_W,AT_H),x=cv.getContext('2d');atSea(x,9);
  atBlob(x,105,104,88,40,2,['#e8d8a0','#6a8a3a','#4a6a2a','#8a6a3a']);atBlob(x,236,80,40,30,4,['#e0d8c8','#8a8070','#6a6458','#a89a80']);atBlob(x,336,90,52,36,6,['#f0e8d8','#9a8a6a','#7a6a4a','#c8b890']);
  [[232,140,16,10,['#f4ecd8','#c8b48a','#a89060','#ffffff']],[190,154,15,9,['#ffe0c0','#e07a4a','#a84a2a','#ffd060']],[286,150,15,9,['#e8e8f0','#9aa0b8','#6a7088','#d8d8e8']],[334,158,15,9,['#d8c8e8','#5a3a6a','#3a2448','#a080c0']]].forEach(([cx,cy,rx,ry,c],i)=>atBlob(x,cx,cy,rx,ry,i+11,c));
  for(let t=0;t<40;t++){const px=Math.round(20+atRnd(t,31)*170),py=Math.round(70+atRnd(t+9,31)*65);if(Math.hypot((px-105)/80,(py-104)/36)<0.85)atTree(x,px,py,'#2a5a22','#4a3018');}
  for(let t=0;t<10;t++){const px=Math.round(300+atRnd(t,33)*80),py=Math.round(64+atRnd(t+4,33)*50);if(Math.hypot((px-336)/46,(py-90)/30)<0.8)atPeak(x,px,py,'#8a7a5a','#ffffff');}
  for(let i=0;i<13;i++)atDots(x,AT_STORY[i].slice(1),AT_STORY[i+1].slice(1),'#fff4d0',2);
  return atStoryBase.c=cv;}
/* ---------- 점 정보 ---------- */
function atInfo(n){const m=MAPS[n.id];if(!m)return ['?'];const vis=(S.visitedVillages||{})[n.id],lines=[m.name];
  if(n.kind==='hub'){const H=HUNT_HUBS[n.hub];lines.push('허브 마을 · Lv'+H.lv[0]+'~'+H.lv[1],'상점 · 빛 새기기 · 던전지기 · 축제지기');}
  else if(n.band){const B=HUNT_BAND_BY['hb'+n.L],q=['_1','_2','_3'].filter(s=>qSt('hb'+n.L+s)&&qSt('hb'+n.L+s).st==='done').length;
    lines.push('Lv'+n.L+'~'+(n.L+9)+' · '+['입구','중턱','우두머리 터'][n.k]);lines.push('몬스터: '+n.band[5].map(a=>a[0]).join(', '));
    if(n.k===2)lines.push('필드 보스: '+B.bossName+(qSt('hb'+n.L+'_3')&&qSt('hb'+n.L+'_3').st==='done'?' (처치함)':''));if(n.k===0)lines.push('사냥 의뢰인 · 전용 퀘스트 '+q+'/3');}
  else if(n.kind==='dun'){const D=HUNT_DUN['hd'+(n.hub+1)];lines.push('던전 · 10층 · 최고 '+(((S.floorBest||{})['hd'+(n.hub+1)])||0)+'층','10층 주인: '+MOBS[D.boss].name,'허브의 던전지기에게 말을 걸어 들어간다');}
  else if(n.kind==='evt'){const ev=evtToday();lines.push('사냥 축제장 · 입장권 1장 · 5분','오늘: '+ev[0]+' — '+ev[1],'허브의 축제지기에게 말을 걸어 들어간다');}
  else{const lv=typeof villageMobLv==='function'?villageMobLv(n.id):null;lines.push('마을'+(lv?' · 주변 몬스터 Lv'+lv:''));}
  if(m.waypoint)lines.push(vis?'이동진 등록됨':'이동진 미등록');
  if(n.id===S.map)lines.push('▶ 지금 여기');return lines;}
function atReco(n){return n.band?S.lv>=n.L&&S.lv<n.L+10:n.kind==='hub'?S.lv>=HUNT_HUBS[n.hub].lv[0]&&S.lv<=HUNT_HUBS[n.hub].lv[1]:false;}
/* ---------- 그리기 ---------- */
drawAtlas=function(){const x=50,y=30,w=860,h=460,mx=x+14,my=y+70,SC=2;panel(x,y,w,h,'지도 · 현재 '+(M?M.name:''));S.atlasTab=S.atlasTab||'hunt';
  [['hunt','사냥 세계'],['world','마을·지역']].forEach(([k,n],i)=>btn(x+14+i*110,y+38,104,26,n,()=>{S.atlasTab=k;},S.atlasTab===k));
  const near=typeof waypointAvailable==='function'&&waypointAvailable();
  txt('점에 올리면 정보 · '+(near?'점을 누르면 이동(이동진 등록한 곳)':'이동은 마을 이동진 앞에서')+' · 노란 고리 = Lv'+S.lv+'에 맞는 곳',x+250,y+56,11,'#6a5a40','left','700');
  const hunt=S.atlasTab==='hunt',base=hunt?atHuntBase():atStoryBase();u.save();u.imageSmoothingEnabled=false;u.drawImage(base,mx,my,AT_W*SC,AT_H*SC);u.restore();
  u.strokeStyle='#5a3a1a';u.lineWidth=3;u.strokeRect(mx-1,my-1,AT_W*SC+2,AT_H*SC+2);
  /* 섬 이름 */
  if(hunt)HUNT_HUBS.forEach((H,i)=>{const [cx,cy]=AT_HUB_POS[i];otxt(H.name.split(' · ')[0]+' Lv'+H.lv[0]+'~',mx+cx*SC,my+(cy+(i%2?-35:39))*SC,11,'#fff4d0','#1a1208','center','900');});
  else{[['1부 · 만기의 땅',105,60],['2부 · 긴 밤의 바다',236,46],['3부 · 북쪽',336,50],['카르덴',232,126],['홍로섬',190,140],['아스텔',286,136],['밤시장',334,144]].forEach(([t,cx,cy])=>otxt(t,mx+cx*SC,my+cy*SC,11,'#fff4d0','#1a1208','center','900'));}
  const nodes=hunt?atHuntNodes():AT_STORY.filter(([id])=>MAPS[id]).map(([id,px,py])=>({id,kind:'village',x:px,y:py}));
  const vis=S.visitedVillages||{},blink=Math.floor(S.time*3)%2===0;let youAt=null;
  for(const n of nodes){const X=mx+n.x*SC,Y=my+n.y*SC,here=n.id===S.map||(n.kind==='dun'&&M&&M.tower==='hd'+(n.hub+1))||(n.kind==='evt'&&M&&M.evt===n.hub),known=vis[n.id]||here||(n.band&&vis['hb'+n.L])||((n.kind==='dun'||n.kind==='evt')&&vis[HUNT_HUBS[n.hub].id]),r=n.kind==='hub'||n.kind==='village'?5:n.kind==='boss'?4:3;
    if(atReco(n)){u.strokeStyle='#ffd23a';u.lineWidth=2;u.beginPath();u.arc(X,Y,r+4,0,7);u.stroke();}
    if(n.kind==='dun'){u.fillStyle='#2a1a10';u.fillRect(X-6,Y-5,12,10);u.fillStyle='#8a6a4a';u.fillRect(X-6,Y-5,12,2);u.fillStyle='#000';u.fillRect(X-3,Y-1,6,6);}
    else if(n.kind==='evt'){u.fillStyle='#6a4a2a';u.fillRect(X-1,Y-7,2,14);u.fillStyle='#ff6a3a';u.fillRect(X+1,Y-7,8,5);u.fillStyle='#ffd060';u.fillRect(X+1,Y-7,8,1);}
    else{u.fillStyle='#1a1208';u.fillRect(X-r-1,Y-r-1,(r+1)*2,(r+1)*2);u.fillStyle=here?(blink?'#ffe23a':'#fff8c8'):n.kind==='boss'?(known?'#ff8a6a':'#8a5a50'):known?'#ffffff':'#8a8a8a';u.fillRect(X-r,Y-r,r*2,r*2);
      if(n.kind==='hub'||n.kind==='village'){u.fillStyle=here?'#a86a10':'#5a6e9a';u.fillRect(X-2,Y-2,4,4);}}
    if(here)youAt=[X,Y,r];
    const can=near&&MAPS[n.id]&&MAPS[n.id].waypoint&&vis[n.id]&&n.id!==S.map,tip=atInfo(n).concat(can?['클릭: 이동']:[]);
    hit(X-r-4,Y-r-4,(r+4)*2,(r+4)*2,can?()=>{if(travelVillage(n.id))S.win=null;}:null,tip);}
  /* 지금 있는 곳: 점이 없는 맵(이야기 길·사냥터 안쪽)이면 길로 이어진 가장 가까운 점에 「근처」로 표시한다 */
  let near2=null;if(!youAt&&M){const ids=new Set(nodes.map(n=>n.id)),nid=atNearest(S.map,id=>ids.has(id));const n=nid&&nodes.find(o=>o.id===nid);if(n){youAt=[mx+n.x*SC,my+n.y*SC,n.kind==='hub'||n.kind==='village'?5:3];near2=MAPS[nid].name;}}
  if(youAt)atYouMark(youAt[0],youAt[1],youAt[2],near2?'근처':'지금 여기');
  const other=hunt?AT_STORY.some(([id])=>id===S.map)||atNearest(S.map,id=>AT_STORY.some(a=>a[0]===id)):atHuntNodes().some(n=>n.id===S.map);
  if(M&&near2)txt('지금: '+M.name+' · 「'+near2+'」 근처',x+14,y+h-3,10,'#7a5a3a','left','700');
  else if(M&&!youAt)txt('지금 있는 곳('+M.name+')은 '+(other?'「'+(hunt?'마을·지역':'사냥 세계')+'」 탭에 있다':'지도에 점이 없다'),x+14,y+h-3,10,'#7a5a3a','left','700');};
/* 길(포털)을 따라 가장 가까운 지도 점 맵을 찾는다 */
function atNearest(start,ok,maxD){if(!start||!MAPS[start])return null;if(ok(start))return start;const seen=new Set([start]);let q=[start];
  for(let d=0;d<(maxD||8)&&q.length;d++){const nq=[];for(const id of q){for(const p of (MAPS[id]&&MAPS[id].portals)||[]){const t=p.to;if(!t||seen.has(t)||!MAPS[t])continue;if(ok(t))return t;seen.add(t);nq.push(t);}}q=nq;}return null;}
/* 지금 위치 표시: 그림 지도 위에서도 잘 보이게 — 숨 쉬는 고리 + 크게 흔들리는 핀 + 이름표 */
function atYouMark(X,Y,r,label){const t=S.time||0,p=(t*1.6)%1,bob=Math.sin(t*5)*2;
  u.save();u.lineWidth=2;u.strokeStyle='rgba(255,226,58,'+(1-p).toFixed(2)+')';u.beginPath();u.arc(X,Y,r+4+p*14,0,7);u.stroke();
  u.lineWidth=3;u.strokeStyle='#1a1208';u.beginPath();u.arc(X,Y,r+5,0,7);u.stroke();u.lineWidth=2;u.strokeStyle='#ffe23a';u.beginPath();u.arc(X,Y,r+5,0,7);u.stroke();
  const ty=Y-r-8+bob;u.fillStyle='#1a1208';u.beginPath();u.moveTo(X,ty+2);u.lineTo(X-9,ty-12);u.lineTo(X+9,ty-12);u.closePath();u.fill();
  u.fillStyle='#ffe23a';u.beginPath();u.moveTo(X,ty-1);u.lineTo(X-6,ty-10);u.lineTo(X+6,ty-10);u.closePath();u.fill();
  if(label){u.font='900 11px '+F;const w=u.measureText(label).width+12;rr(X-w/2,ty-30,w,17,4,'rgba(26,18,8,0.9)','#ffe23a');txt(label,X,ty-17,11,'#ffe23a','center','900');}
  u.restore();}
/* 위쪽 버튼 줄(모바일에서도 보이는 줄)의 지도 버튼 */
{const b=typeof document!=='undefined'&&document.getElementById&&document.getElementById('b-map');
 if(b&&b.addEventListener)b.addEventListener('click',e=>{e.currentTarget.blur();if(S.state!=='play'&&S.state!=='pause')return;S.win=S.win==='atlas'?null:'atlas';S.atlasTab=S.atlasTab||'hunt';S.winSel=null;});}
