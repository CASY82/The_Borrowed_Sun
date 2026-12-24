/* ===== 4차 · 5차 각성 화면 — 스킬 창(4차·5차 쪽), 책 읽기 창, 쪽지 바꾸기 창, 섞기 표시줄, 칸·책 그림 (규칙은 p9zzzzzo_awaken45) ===== */
AW45.initUI=function(){
const K=AW45,ELS=k=>EL[k]||EL.sun;
/* ---------- 칸 그림 40×40 : 바탕은 각성 색, 무늬는 칸이 하는 일. 섞기 칸은 고른 두 원소 색을 그대로 쓴다 ---------- */
const CACHE={};
function drawCell(x,c,els){const [L,M1,D]=TABCOL[c.tab],S0=40,px=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w||1,h||1);};
  const g0=x.createLinearGradient(0,0,0,S0);g0.addColorStop(0,M1);g0.addColorStop(1,D);px(D,0,0,S0,S0);x.fillStyle=g0;x.fillRect(2,2,36,36);px('rgba(255,255,255,.18)',2,2,36,2);px('rgba(0,0,0,.3)',2,34,36,4);
  const disc=(cx,cy,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();},ring=(cx,cy,r,w,col,a,b)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.arc(cx,cy,r,a||0,b==null?6.284:b);x.stroke();},line=(p,w,col)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();};
  const col=i=>els[i]?ELS(els[i]).c[1]:L,lit=i=>els[i]?ELS(els[i]).c[0]:'#fff';
  const pip=n=>{for(let i=0;i<3;i++)disc(13+i*7,34,2.2,i===n-1?'#fff':'rgba(0,0,0,.45)');};
  if(c.src){const e=c.src-1;
    if(c.key[0]==='e'){disc(13,18,5,lit(e));for(let i=0;i<3;i++)ring(13,18,9+i*5,2.4-i*.5,col(e),-.9,.9);pip(c.src);}
    if(c.key[0]==='t'){disc(12,17,6,col(e));disc(29,17,6,col(c.to-1));disc(10,15,2,'#fff');line([[14,11],[21,7],[28,11]],2,'#fff');line([[25,11],[28,11],[27,7]],2,'#fff');pip(c.src);}
    if(c.key[0]==='f'){for(let i=0;i<5;i++)line([[7+i*6.5,29],[7+i*6.5+(i%2?3:-2),27-6-(i%3)*5]],3.4-i*.3,i%2?lit(e):col(e));disc(20,10,4.5,lit(e));line([[6,30],[34,30]],2,col(e));pip(c.src);}
    return;}
  if(c.a){disc(14,20,9,col(c.a-1));disc(26,20,9,col(c.b-1));x.save();x.beginPath();x.arc(14,20,9,0,7);x.clip();disc(26,20,9,'#fff');x.restore();ring(20,20,16,1.6,L);return;}
  switch(c.key){
    case 'cap':for(let i=0;i<3;i++){line([[8+i*12,31],[8+i*12,14]],4,col(i));disc(8+i*12,11,4,lit(i));}break;
    case 'all':for(let i=0;i<3;i++){const a=i*2.094-1.571;disc(20+Math.cos(a)*9,20+Math.sin(a)*9,8.5,col(i));}disc(20,20,6.5,'#fff');for(let i=0;i<12;i++){const a=i/12*6.283;line([[20+Math.cos(a)*16.5,20+Math.sin(a)*16.5],[20+Math.cos(a)*18.5,20+Math.sin(a)*18.5]],1.6,'#fff');}break;
    case 'mix':for(let i=0;i<2;i++){x.strokeStyle=i?'#fff':L;x.lineWidth=3;x.beginPath();for(let k=0;k<=24;k++){const y=6+k*1.15,X=20+Math.sin(k*.42+i*3.14)*9;k?x.lineTo(X,y):x.moveTo(X,y);}x.stroke();}break;
    case 'deep':x.fillStyle=L;x.beginPath();x.moveTo(20,5);x.quadraticCurveTo(33,22,20,33);x.quadraticCurveTo(7,22,20,5);x.fill();disc(17,24,3,'#fff');break;
    default:{const w=c.who,k=c.key;
      if(w==='seon'&&k==='u1'||w==='seon'&&k==='v1'){ring(20,20,11,3,L,k==='u1'?-1.2:0,k==='u1'?3.9:5.4);line(k==='u1'?[[20,20],[20,12]]:[[20,20],[26,20]],2.6,'#fff');line([[20,20],[25,24]],2.2,'#fff');if(k==='v1')for(let i=0;i<3;i++)disc(20+Math.cos(i*2.09)*15,20+Math.sin(i*2.09)*15,2.4,'#ffe08a');}
      else if(k==='g1'){x.fillStyle=w==='dawn'?'#ff9a4a':L;x.beginPath();x.moveTo(20,5);x.lineTo(32,10);x.quadraticCurveTo(31,27,20,34);x.quadraticCurveTo(9,27,8,10);x.closePath();x.fill();if(w==='bran')for(let i=0;i<5;i++)disc(20+Math.cos(i*1.257-1.57)*7,18+Math.sin(i*1.257-1.57)*7,2,D);else{x.fillStyle='#fff';x.beginPath();x.moveTo(20,11);x.quadraticCurveTo(28,21,20,28);x.quadraticCurveTo(12,21,20,11);x.fill();}}
      else if(w==='seon'){line([[7,24],[15,20],[19,22]],4,L);line([[33,24],[25,20],[21,22]],4,L);disc(20,13,5,'#fff2b0');for(let i=0;i<5;i++){const a=-2.7+i*.56;line([[20+Math.cos(a)*7.5,13+Math.sin(a)*7.5],[20+Math.cos(a)*10,13+Math.sin(a)*10]],1.6,'#fff2b0');}}
      else if(w==='bran'&&k==='u1'){px(L,9,8,22,25);for(let i=0;i<4;i++)px(D,12,12+i*5,i%2?11:16,2);line([[27,6],[17,28]],3,'#ff9ab0');}
      else if(w==='bran'&&k==='v1'){line([[20,7],[20,32]],2.4,L);line([[8,12],[32,12]],2.4,L);x.fillStyle='#ffd27a';x.beginPath();x.arc(9,20,6,0,3.14);x.fill();x.beginPath();x.arc(31,24,6,0,3.14);x.fill();line([[9,12],[9,20]],1.4,L);line([[31,12],[31,24]],1.4,L);}
      else if(w==='bran'){for(let i=0;i<3;i++)ring(11+i*9,29-i*9,6,3,i===1?'#fff':L);}
      else if(k==='u1'){x.fillStyle='#ff8a3a';x.beginPath();x.moveTo(20,6);x.quadraticCurveTo(34,24,20,33);x.quadraticCurveTo(6,24,20,6);x.fill();x.fillStyle='#ffe08a';x.beginPath();x.moveTo(20,17);x.quadraticCurveTo(27,26,20,32);x.quadraticCurveTo(13,26,20,17);x.fill();}
      else if(k==='v1'){x.fillStyle='#ffb48a';x.beginPath();x.arc(20,27,10,3.14,0);x.fill();for(let i=0;i<5;i++){const a=3.5+i*.6;line([[20+Math.cos(a)*13,27+Math.sin(a)*13],[20+Math.cos(a)*17,27+Math.sin(a)*17]],2,'#ffe0c0');}line([[6,29],[34,29]],2,'#fff');}
      else{disc(20,14,6,'#ffe7a8');for(let i=0;i<3;i++){disc(9+i*11,30,3.6,L);line([[20,19],[9+i*11,27]],1.6,'#ffe7a8');}}}}}
const elsNow=()=>[1,2,3].map(n=>K.elOf(A(),n));
/* 6열 시트. 영웅별 4차 12칸, 5차 8칸, 공유 원소 조합 36칸. */
const atlas=new Image(),tiles=new Map();
const fourth=['e1','e2','e3','t1','t2','t3','f1','f2','f3','cap','u1','g1'];
const fifth=['mix','m12','m23','m13','deep','all','v1','v2'];
const pairs=[
  'bind+bind','bind+fire','bind+frost','bind+ink','bind+shock','bind+sun',
  'bind+water','bind+wind','fire+fire','fire+frost','fire+ink','fire+shock',
  'fire+sun','fire+water','fire+wind','frost+frost','frost+ink','frost+shock',
  'frost+sun','frost+water','frost+wind','ink+ink','ink+shock','ink+sun',
  'ink+water','ink+wind','shock+shock','shock+sun','shock+water','shock+wind',
  'sun+sun','sun+water','sun+wind','water+water','water+wind','wind+wind'
];
function tileFor(c,els){
  if(c.a&&els[c.a-1]&&els[c.b-1]){
    const pair=pairs.indexOf(K.pairKey(els[c.a-1],els[c.b-1]));
    if(pair>=0)return 60+pair;
  }
  const hero=['seon','bran','dawn'].indexOf(c.who),five=c.tab==='aw5';
  const keys=five?fifth:fourth,i=keys.indexOf(c.key);
  return i<0||hero<0?-1:(five?36:0)+hero*keys.length+i;
}
const src='./assets/awakening-45-v1.png';
K.iconReady=new Promise(resolve=>{
  atlas.onload=()=>resolve(atlas.naturalWidth===384&&atlas.naturalHeight===1024);
  atlas.onerror=()=>resolve(false);
  atlas.src=src;
});
const previousSkillIcon=skIcon;
skIcon=function(s){
  const c=s&&K.byId[s.id];
  if(!c)return previousSkillIcon(s);
  const els=[1,2,3].map(n=>K.elOf(C[c.char],n)),tile=tileFor(c,els);
  if(tile<0||atlas.naturalWidth!==384||atlas.naturalHeight!==1024){
    const key=c.id+els.join();
    if(!CACHE[key]){
      const cv=mkC(40,40);
      drawCell(cv.getContext('2d'),c,els);
      CACHE[key]=cv;
    }
    return CACHE[key];
  }
  const slots=c.src?[c.src,c.to]:c.a?[c.a,c.b]:['all','cap'].includes(c.key)?[1,2,3]:[];
  const colors=slots.map(n=>els[n-1]).filter(Boolean);
  const key=tile+':'+colors.join();
  if(!tiles.has(key)){
    const cv=mkC(64,64),ctx=cv.getContext('2d');
    ctx.drawImage(atlas,tile%6*64,Math.floor(tile/6)*64,64,64,0,0,64,64);
    colors.forEach((el,i)=>{
      const x=32-8*colors.length+i*16;
      ctx.fillStyle='#09091a';ctx.fillRect(x,56,16,8);
      ctx.fillStyle=ELS(el).c[1];ctx.fillRect(x+2,58,12,4);
    });
    tiles.set(key,cv);
  }
  return tiles.get(key);
};
/* 책 · 쪽지 그림: 겉장 색 = 차수, 겉장 무늬 = 줄 */
{const _ic=icon;icon=function(id){const it=ITEMS[id];if(!it||!it.aw45)return _ic(id);const key='aw45_'+id;if(IC[key])return IC[key];const cv=mkC(32,32),x=cv.getContext('2d'),px=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w,h);},[L,M1,D]=it.color;
  if(id===K.PAGE){x.translate(16,16);x.rotate(-.14);x.translate(-16,-16);px('#3a2a14',6,4,20,25);px('#f6e8c8',7,5,18,22);for(let i=0;i<6;i++)px('#f6e8c8',7+i*3,27,i%2?2:1,i%2?2:1);for(let i=0;i<5;i++)px('#a88a5a',10,9+i*3,i%2?9:12,1);px('#c8503a',19,20,4,4);return IC[key]=cv;}
  const five=K.books[id].tab==='aw5',k=it.aw45;px('#140c08',4,2,25,29);px(D,5,3,23,27);px(M1,8,3,20,24);px('#f4ead0',8,27,19,2);px('#cbb98e',8,28,19,1);px(L,9,4,18,1);px(D,10,6,16,18);px(M1,11,7,14,16);
  const disc=(cx,cy,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();};const n=+k[1];
  if(/^[etf]\d$/.test(k)){if(k[0]==='e')for(let i=0;i<2;i++){x.strokeStyle=L;x.lineWidth=1.6;x.beginPath();x.arc(14,13,3.5+i*3.5,-1,1);x.stroke();}if(k[0]==='t'){disc(14.5,13,2.6,L);disc(21.5,13,2.6,'#fff');}if(k[0]==='f')for(let i=0;i<4;i++)px(i%2?'#fff':L,13+i*3,10+(i%3)*2,2,7-(i%3)*2);for(let i=0;i<3;i++)px(i<n?'#ffe08a':D,14+i*3,19,2,2);}
  else if(/^m\d/.test(k)){disc(15,14,4,'#ffb070');disc(21,14,4,'#8ad0f0');disc(18,14,1.8,'#fff');for(const q of k.slice(1))px('#ffe08a',10+q*4,20,2,2);}
  else{const G={u1:'◆',g1:'▼',cap:'☰',mix:'∞',deep:'●',v1:'✦',v2:'♥',all:'✹'}[k];x.fillStyle='#fff6d8';x.font='900 14px '+F;x.textAlign='center';x.fillText(G,18,20);}
  if(five){px('#ffe08a',5,3,3,3);px('#ffe08a',25,3,3,3);px('#ffe08a',25,24,3,3);px('#ffe08a',5,24,3,3);}
  return IC[key]=cv;};}

/* ---------- 얻는 곳 ---------- */
const WHERE={};
function where(b){if(WHERE[b.id])return WHERE[b.id];const out=[],g=K.game();
  for(const r of K.DROP[g][b.id].trim().split(/\s+/)){const [mob,p]=r.split(':'),d=MOBS[mob];if(!d)continue;let map=null,boss=false;
    for(const id in MAPS){if(FIELD_BY[id]&&FIELD_BY[id].boss&&FIELD_BY[id].boss.id===mob){map=id;boss=true;break;}if(!map&&(MAPS[id].spawns||[]).some(s=>s.mob===mob))map=id;}
    out.push({name:d.name,lv:d.lv,map:map?MAPS[map].name:'',p:+p,boss});}
  out.sort((a,b)=>(b.boss?1:0)-(a.boss?1:0)||b.p-a.p);return WHERE[b.id]=out;}

/* ---------- 스킬 창 ---------- */
let page=0,pageKey='';
function drawTree(){const ch=A(),x=150,y=40,w=660,h=444,tab=S.skStage,who=K.whoOf(ch),up=K.awake(ch),[L,M1,D]=TABCOL[tab];panel(x,y,w,h,'스킬 · '+ch.name);skillStageTabs(x,y);S.skTab=tab;
  const list=SKILLS[ch.id].filter(s=>s.tab===tab),cells=list.map(s=>K.byId[s.id]),open=cells.filter(c=>K.stageOf(c.key)).length;
  rr(x+14,y+38,360,26,6,D,M1);txt(tab[2]+'차 각성 「'+K.STAGE[who][tab]+'」',x+24,y+56,13,L,'left','900');txt('연 칸 '+open+' / '+cells.length+' · 책으로만 열린다',x+364,y+56,11,'#e8dcc0','right','700');
  drawIcon(K.PAGE,x+392,y+39,1.5);txt('찢긴 쪽지 '+K.have(K.PAGE)+' / '+K.PAGE_COST,x+422,y+56,12,K.have(K.PAGE)>=K.PAGE_COST?'#a8641a':'#6a5a40','left','800');
  /* 트리 */
  rr(x+12,y+72,360,h-84,8,'#2a2420');const gy=y+82,rh=66,pos=c=>({cx:x+116+c.col*92,cy:gy+c.row*rh+22}),els=elsNow();
  K.LV[K.game()][tab].forEach((lv,r)=>txt('Lv'+lv,x+20,gy+r*rh+28,11,S.lv>=lv?'#ffd27a':'#7a6a58','left','800'));
  for(const c of cells)for(const k of c.link){const p=K.cell(ch,k);if(p.tab!==tab)continue;const a=pos(p),b=pos(c),on=K.stageOf(k)&&K.stageOf(c.key);u.strokeStyle=on?M1:'#5a4c40';u.lineWidth=2.5;u.setLineDash(on?[]:[4,4]);u.beginPath();
    if(a.cx===b.cx){u.moveTo(a.cx,a.cy+22);u.lineTo(b.cx,b.cy-22);}else{const my=b.cy-32;u.moveTo(a.cx,a.cy+22);u.lineTo(a.cx,my);u.lineTo(b.cx,my);u.lineTo(b.cx,b.cy-22);}u.stroke();}u.setLineDash([]);u.lineWidth=1;
  if(!S.skSel||!list.some(s=>s.id===S.skSel))S.skSel=list.find(s=>s.row===0).id;
  for(const s of list){const c=K.byId[s.id],{cx,cy}=pos(c),l=K.stageOf(c.key),sel=S.skSel===s.id,n=K.have(c.book),can=n&&l<K.MAX&&!K.whyNot(K.books[c.book]);
    rr(cx-23,cy-23,46,46,7,sel?'#fff0b8':l?D:'#3a342e',sel?'#ffd23a':can?'#ffe08a':l?M1:'#6a5e50');u.globalAlpha=l?(up&&!resting(ch,c)?1:.6):.3;u.imageSmoothingEnabled=true;u.drawImage(skIcon(s),cx-19,cy-19,38,38);u.imageSmoothingEnabled=false;u.globalAlpha=1;
    if(!s.active){rr(cx-23,cy-23,15,11,3,'rgba(20,30,10,0.85)');txt('P',cx-15.5,cy-14,9,'#c8f0a0','center','900');}
    const kb=SLOT_KEYS.find(k=>ch.keys[k]===s.id);if(kb){const kl=slotKey(kb);u.font='900 10px '+F;const kw=Math.max(15,u.measureText(kl).width+6);rr(cx-23,cy-23,kw,13,3,'rgba(10,12,20,0.9)');txt(kl,cx-23+kw/2,cy-13,10,'#ffffff','center','900');}
    for(let i=0;i<K.MAX;i++){u.fillStyle=i<l?'#ffe08a':'rgba(10,8,6,.75)';u.fillRect(cx-19+i*8,cy+17,6,4);}
    if(n){rr(cx+8,cy-28,20,15,7,can?'#c8432a':'#5a5048','#fff2c8');txt('+'+n,cx+18,cy-17,10,'#fff','center','900');}
    hit(cx-23,cy-23,46,46,()=>{S.skSel=s.id;},[s.name+' '+l+'/'+K.MAX,n?'가진 책 '+n+'권':l?'':'책을 읽으면 열린다'].filter(Boolean));}
  /* 고른 빌드 한 줄 */
  rr(x+20,y+408,344,20,5,'#1a1612');[1,2,3].forEach(n=>{const p=K.pathOf(ch,n),e=els[n-1],bx=x+26+(n-1)*113;if(e)u.fillStyle=ELS(e).c[1],u.beginPath(),u.arc(bx+4,y+418,4,0,7),u.fill();txtFit(n+'차 '+(p?'「'+p.n+'」 '+ELS(e).n:'안 고름'),bx+12,y+422,96,10,p?ELS(e).c[0]:'#8a7a68','700');});
  /* 상세 */
  const dx=x+384,dw=w-396,s=skDef(ch,S.skSel),c=K.byId[s.id],b=K.books[c.book],l=K.stageOf(c.key);rr(dx,y+72,dw,h-84,8,'#fff8ea','#c8b48a');
  rr(dx+12,y+84,52,52,8,D);u.imageSmoothingEnabled=true;u.drawImage(skIcon(s),dx+16,y+88,44,44);u.imageSmoothingEnabled=false;txtFit(s.name,dx+74,y+104,dw-86,16,'#3a2a10','900');
  txt((s.active?'액티브':'패시브')+' · '+l+' / '+K.MAX+'단계',dx+74,y+124,12,'#7a6a50','left','700');
  const lines=[],line=(t,col,wt)=>{for(const q of wrap(t,dw-28,12))lines.push([q,col||'#3a2a10',wt||'600']);},rest=l&&(!up?'3차 각성을 마치면 깨어난다':resting(ch,c));
  if(rest)line(rest,'#a8432a','800');
  for(const t of attach(ch,c))line(t,'#275c91','800');
  if(s.active)line('광 '+skillCost(ch,s,Math.max(1,l))+' · 재사용 '+skCdAt(ch,s,Math.max(1,l))+'초','#7a5a2a','700');
  if(l){line('지금','#a8943a','900');line(K.text(c,l));}
  if(l<K.MAX){line(l?'다음 단계':'첫 책을 읽으면','#a8943a','900');line(K.text(c,l+1),l?'#5a4a30':'#3a2a10');}
  line('얻는 곳 · 「'+b.name+'」 Lv'+K.needLv(c)+'부터','#a8943a','900');for(const r of where(b).slice(0,3))line(r.name+' · '+r.map.replace(/^Lv\d+ · /,'')+' ('+r.p+'%)','#5a4a30');line('찢긴 쪽지 '+K.PAGE_COST+'장으로도 바꿀 수 있다','#5a4a30');
  const pk=ch.id+s.id;if(pk!==pageKey){pageKey=pk;page=0;}const foot=s.active&&l?1:0,per=foot?9:12,pages=Math.max(1,Math.ceil(lines.length/per));page=Math.min(page,pages-1);
  lines.slice(page*per,(page+1)*per).forEach(([t,col,wt],i)=>txt(t,dx+14,y+156+i*17,12,col,'left',wt));
  if(pages>1){const py=y+72+(foot?238:290);btn(dx+14,py,46,20,'이전',()=>{page--;},false,!page);txt((page+1)+' / '+pages,dx+dw/2,py+15,11,'#7a6a50','center');btn(dx+dw-60,py,46,20,'다음',()=>{page++;},false,page===pages-1);}
  if(foot){txt('스킬 단축키',dx+14,y+h-98,11,'#7a6a50','left','800');if(slotPageOpen())btn(dx+dw-150,y+h-112,68,22,'묶음 '+(S.slotPage?2:1)+' ⇄',()=>swapSlotPage(),!!S.slotPage);btn(dx+dw-78,y+h-112,64,22,'키 설정',()=>toggleWin('keys'));
    const kw=(dw-40)/4;SLOT_KEYS.forEach((k,i)=>{const bx=dx+14+i*(kw+4);btn(bx,y+h-86,kw,24,'',()=>{bindKey(s.id,k);save();},ch.keys[k]===s.id);txtFit(slotKey(k),bx+5,y+h-69,kw-10,12,'#3a220a','700');});}
  const n=K.have(b.id),why=K.whyNot(b),by=y+h-52,bw=(dw-34)/2;
  btn(dx+14,by,bw,30,l>=K.MAX?'다 읽었다':n?'책 읽기 ('+n+'권)':'책 없음',()=>K.read(b.id),false,l>=K.MAX||!n||!!why);
  if(why)hit(dx+14,by,bw,30,()=>toast(why,2),[b.name,why]);
  const sw=K.swapWhy(b),armed=S._pgAsk&&S._pgAsk.id===b.id&&S.time-S._pgAsk.t<3;btn(dx+20+bw,by,bw,30,armed?'한 번 더 누르기':'쪽지로 바꾸기',()=>{if(armed){S._pgAsk=null;K.swap(b.id);}else S._pgAsk={id:b.id,t:S.time};},armed,!!sw);if(sw)hit(dx+20+bw,by,bw,30,()=>toast(sw,2),['쪽지 '+K.PAGE_COST+'장 → '+b.name,sw]);}
/* 빌드를 안 골라 쉬는 칸 */
function resting(ch,c){const no=[c.src,c.to,c.a,c.b].filter(Boolean).filter(n=>!K.elOf(ch,n));if(no.length)return no.join('·')+'차 공격 빌드를 고르면 켜진다';if(c.src&&c.key[0]!=='t'){const slot=c.key[0]==='e'?'core':'ult',s=K.slotOf(ch,c.src,slot);if(!s||!rank(ch,s.id))return c.src+'차 '+(slot==='core'?'핵심기':'궁극기')+'를 배우면 켜진다';}if((c.key==='cap'||c.key==='all')&&!K.cores(ch).length)return '1·2·3차 공격 빌드를 고르면 쓸 수 있다';return null;}
/* 지금 어디에 붙어 무엇이 되는지 */
function attach(ch,c){const nm=(n,slot)=>{const s=K.slotOf(ch,n,slot);return s?'「'+s.name+'」':'';};
  if(c.key[0]==='e'&&c.src){const s=K.slotOf(ch,c.src,'core');return s?['붙은 스킬 '+nm(c.src,'core')+' · '+(K.ECHO_NAME[K.shapeOf(s).f]||K.ECHO_NAME.proj)]:[];}
  if(c.key[0]==='f'&&c.src){const s=K.slotOf(ch,c.src,'ult');return s?['붙은 스킬 '+nm(c.src,'ult')+' · '+(K.TAIL_NAME[K.shapeOf(s).f]||K.TAIL_NAME.screen)]:[];}
  if(c.key[0]==='t'&&c.src){const a=K.elOf(ch,c.src),b=K.elOf(ch,c.to);return a&&b?[ELS(a).n+' → '+c.to+'차 스킬'+(a===b?' (같은 원소 · 피해 1.5배)':'')]:[];}
  if(c.a){const q=K.pairOf(ch,c);return q?[ELS(K.elOf(ch,c.a)).n+' + '+ELS(K.elOf(ch,c.b)).n+' = 「'+q.name+'」']:[];}
  return [];}
{const _dw=drawSkillWin;drawSkillWin=function(){if(S.skPage==='aw'&&/^aw[45]$/.test(S.skStage||''))return drawTree();return _dw.apply(this,arguments);};}

/* ---------- 책 읽기 · 쪽지 바꾸기 (인벤토리에서) ---------- */
function drawPick(){const id=S.awbPick;if(S.win!=='inv'||!K.have(id)){S.awbPick=null;return;}
  if(id===K.PAGE)return drawSwap();const b=K.books[id],cs=K.cellsOf(b),l=K.stageOf(b.key),why=K.whyNot(b),x=150,y=80,w=376,h=150+cs.length*64;panel(x,y,w,h,'책 읽기');btn(x+w-32,y+3,28,26,'×',()=>{S.awbPick=null;});hit(x,y+30,w,h-30,()=>{});
  drawIcon(id,x+14,y+40,2);txtFit(b.name+' ×'+K.have(id),x+56,y+56,300,14,'#3a2a10','900');txt(b.tab[2]+'차 각성 · Lv'+K.needLv(cs[0])+'부터 · '+(l>=K.MAX?'이미 5단계 (쪽지 '+K.PAGE_BACK+'장으로 바뀐다)':l?'지금 '+l+'단계 → '+(l+1)+'단계':'처음 읽는 책'),x+56,y+74,11,'#7a6a50','left','700');
  cs.forEach((c,i)=>{const ch=C[c.char],cy=y+88+i*64;rr(x+12,cy,w-24,58,6,'#fff8ea','#c8b48a');u.imageSmoothingEnabled=true;u.drawImage(skIcon(skDef(ch,c.id)),x+18,cy+9,40,40);u.imageSmoothingEnabled=false;txtFit(ch.name+' · '+c.name+(K.awake(ch)?'':' (3차 각성 뒤에 깨어난다)'),x+66,cy+17,w-90,12,'#3a2a10','900');wrap(K.text(c,Math.min(K.MAX,l+1)),w-92,10).slice(0,3).forEach((t,k)=>txt(t,x+66,cy+31+k*12,10,'#5a4a30','left','600'));});
  const by=y+h-42;btn(x+14,by,130,30,l>=K.MAX?'쪽지로 바꾸기':'읽기',()=>{K.read(id);},false,!!why);if(why)txtFit(why,x+154,by+20,w-170,12,'#a8432a','800');}
function drawSwap(){const x=150,y=48,w=376,h=430,n=K.have(K.PAGE);panel(x,y,w,h,'쪽지 엮기');btn(x+w-32,y+3,28,26,'×',()=>{S.awbPick=null;});hit(x,y+30,w,h-30,()=>{});
  drawIcon(K.PAGE,x+14,y+36,1.6);txt('찢긴 쪽지 '+n+'장 · '+K.PAGE_COST+'장으로 책 한 권',x+46,y+54,12,'#3a2a10','left','800');
  K.BOOK.forEach((b,i)=>{const col=i<12?0:1,r=i<12?i:i-12,bx=x+12+col*178,by=y+68+r*26,why=K.swapWhy(b),sel=S._swapSel===b.id;rr(bx,by,174,24,5,sel?'#fff0b8':why?'#e6dcc8':'#fff8ea',sel?'#e0a020':'#c8b48a');u.globalAlpha=why?.55:1;drawIcon(b.id,bx+3,by+3,1.1);u.globalAlpha=1;txtFit(b.name,bx+24,by+16,116,11,why?'#9a8c74':'#3a2a10','800');txt(K.stageOf(b.key)+'/5',bx+168,by+16,10,'#7a6a50','right','800');hit(bx,by,174,24,()=>{S._swapSel=b.id;},[b.name,why||'고를 수 있다','Lv '+K.needLv(K.cellsOf(b)[0])+'부터']);});
  const b=K.books[S._swapSel],why=b&&K.swapWhy(b);btn(x+14,y+h-40,150,28,'이 책으로 바꾸기',()=>K.swap(b.id),false,!b||!!why);txtFit(b?why||b.name:'갖고 싶은 책을 고르자',x+174,y+h-21,w-188,12,why?'#a8432a':'#5a4a30','800');}
{const _dw=drawWin;drawWin=function(){_dw.apply(this,arguments);if(S.awbPick)drawPick();};}
/* 소비 칸에서 고른 책 테두리 */
{const _db=drawPagedBag;drawPagedBag=function(){_db();if(S.winTab!=='use'||!S.awbPick)return;const list=bagRows('use'),pg=(S.bagPages||{}).use||0;for(let i=0;i<BAG_PAGE_SIZE;i++){const row=list[pg*BAG_PAGE_SIZE+i];if(row&&row.id===S.awbPick){const cx=560+i%6*48,cy=128+Math.floor(i/6)*48;u.save();u.strokeStyle='#ffd23a';u.lineWidth=2;u.strokeRect(cx+1,cy+1,42,42);u.restore();}}};}

/* ---------- 섞기 표시줄: 방금 쓴 차수(남은 시간)와 조합기 재사용 ---------- */
function drawMixBar(){if(S.state!=='play'||S.win)return;const ch=A();if(!K.MIX.some(([k])=>K.rk(ch,k))||game2Pov())return;const T=K.last(ch),win=K.mixWin(ch),x=114,y=458;rr(x-6,y-5,206,28,7,'rgba(16,14,24,.78)','#6a5a80');
  [1,2,3].forEach((n,i)=>{const e=K.elOf(ch,n),cx=x+9+i*22,cy=y+9,left=T[n]==null?0:Math.max(0,1-(S.time-T[n])/win);u.beginPath();u.arc(cx,cy,8,0,7);u.fillStyle=e?ELS(e).c[2]:'#2a2830';u.fill();if(left>0&&e){u.beginPath();u.moveTo(cx,cy);u.arc(cx,cy,8,-1.571,-1.571+6.283*left);u.closePath();u.fillStyle=ELS(e).c[1];u.fill();}u.lineWidth=1.5;u.strokeStyle=left>0?'#fff':'#5a5468';u.beginPath();u.arc(cx,cy,8,0,7);u.stroke();u.lineWidth=1;txt(String(n),cx,cy+4,10,left>0?'#1a1208':'#a8a0b8','center','900');});
  K.MIX.forEach(([k,a,b],i)=>{const c=K.cell(ch,k),cx=x+72+i*42,on=K.rk(ch,k),q=on&&K.pairOf(ch,c),cd=ch.cd[c.id]||0,full=K.valAt(c,'cd',on||1);rr(cx,y-1,38,20,5,q?cd>0?'#2a2632':'#f0e0b0':'#1e1c26',q&&!(cd>0)?'#ffe08a':'#4a4458');if(q&&cd>0){u.fillStyle=q.color;u.globalAlpha=.55;u.fillRect(cx+2,y+15,34*(1-Math.min(1,cd/full)),2);u.globalAlpha=1;}
    if(q){for(const [j,n] of [[0,a],[1,b]]){u.fillStyle=ELS(K.elOf(ch,n)).c[1];u.beginPath();u.arc(cx+8+j*7,y+8,4.5,0,7);u.fill();}txt(cd>0?String(Math.ceil(cd)):'✦',cx+28,y+13,10,cd>0?'#c8c0d8':'#8a4a10','center','900');}else txt('–',cx+19,y+13,10,'#6a6478','center','800');
    hit(cx,y-1,38,20,null,q?['조합기 「'+q.name+'」',a+'차 + '+b+'차 공격 스킬을 '+num1(win)+'초 안에 이어 쓰기',q.desc]:[a+'차 + '+b+'차 · 아직 닫힘']);});}
const num1=v=>+v.toFixed(1),game2Pov=()=>K.game()===2&&S.g2&&S.g2.pov&&S.g2.pov!=='dawn';
{const _db=drawBottom;drawBottom=function(){_db.apply(this,arguments);try{drawMixBar();}catch(e){}};}
AW45.ui={drawTree,drawPick,drawMixBar,where,resting,attach};
};
