/* =====================================================================
   장 엔진 — 9장부터 장은 데이터(CHAPTERS)로 정의한다
   ===================================================================== */
const CHAPTERS=[];const THEMES={};const RAMPS={};
const _reset5=reset;reset=function(){_reset5();S.ch={};};
function chs(id){if(!S.ch)S.ch={};return S.ch[id]||(S.ch[id]={started:false,b:{},done:false,flags:{}});}
function chDone(id){if(id==='c8')return !!(S.c8&&S.c8.done);if(id==='c7')return !!(S.c7&&S.c7.done);return !!(S.ch&&S.ch[id]&&S.ch[id].done);}
function bDone(ch,b){return !!chs(ch).b[b];}
/* 끝냈거나, 뒤 장으로 넘어간 장. 완료 저장에 박자 기록이 없어도 지나간 것으로 본다 */
function chPassed(id){return chDone(id)||CHAPTERS.some(c=>c.prev===id&&S.ch&&S.ch[c.id]&&(S.ch[c.id].started||chPassed(c.id)));}
/* 레벨 상한 */
const _gainXP0=gainXP;
(function(){/* gainXP 안의 60 상한을 99로 */})();

/* ---------- 색 램프로 스프라이트 바꿔 칠하기 ---------- */
function hexRGB(h){const n=parseInt(h.slice(1),16);return [(n>>16)&255,(n>>8)&255,n&255];}
function rampCanvas(c,ramp){const out=mkC(c.width,c.height),x=out.getContext('2d');x.drawImage(c,0,0);const d=x.getImageData(0,0,c.width,c.height),a=d.data;const R=ramp.map(hexRGB);
  for(let i=0;i<a.length;i+=4){if(a[i+3]===0)continue;const l=(a[i]*0.3+a[i+1]*0.59+a[i+2]*0.11);if(l>225||l<22)continue;const t=Math.min(1,Math.max(0,(l-22)/200));
    const k=t<0.5?0:1,f=t<0.5?t*2:(t-0.5)*2;const A=R[k],B=R[k+1];a[i]=A[0]+(B[0]-A[0])*f;a[i+1]=A[1]+(B[1]-A[1])*f;a[i+2]=A[2]+(B[2]-A[2])*f;}x.putImageData(d,0,0);return out;}
const _blobFrame5=blobFrame;blobFrame=function(vk,kind,fi,s){const R=RAMPS[vk];if(R){return rampCanvas(_blobFrame5(R.base,kind,fi,s),R.ramp);}return _blobFrame5(vk,kind,fi,s);};
const _frames1=frames;const FRR={};frames=function(id){const R=RAMPS['npc:'+id];if(!R){if(!LOOK[id]&&!['momo','moss','par'].includes(id))return _frames1('seon');return _frames1(id);}if(FRR[id])return FRR[id];const B=GameArt.has(R.base)?chibiFrames(R.base):_frames1(R.base),F={};for(const k in B)F[k]=rampCanvas(B[k],R.ramp);return FRR[id]=F;};

/* ---------- 장 정의 도우미 ---------- */
function defLook(kind,o){o=Object.assign({},o);if(!o.hs)o.hs=o.kind||'seon';delete o.kind;LOOK[kind]=Object.assign({kind,skin:['#f2d2b8','#d0a488','#966a52'],hair:['#4a3a32','#32261e','#1e1612'],eye:'#2a1c14',coat:['#6a6a7a','#4e4e5c','#30303a'],
  scarf:['#8a8a9a','#6a6a7a','#44444e'],pants:['#4a4a52','#34343a','#202026'],boot:['#3a2a1e','#261a12','#140e08']},o);}
function gearSet(tier,lv,names,colors){const k='t'+tier,st=(a)=>Math.round(a*(1+tier*0.28));const ids={};
  const def=[['hook','weapon','seon','hook',{atk:st(40),dex:st(3),int:st(2)}],['chain','weapon','bran','chain',{atk:st(42),str:st(3)}],['hat','hat','any','hat',{def:st(9),hp:st(55),int:st(2)}],
    ['coat','coat','any','coat',{def:st(18),hp:st(100),dex:st(2)}],['boots','boots','any','boot',{def:st(5),dex:st(3),speed:Math.min(20,6+tier)}],['ring','ring','any','ring',{luk:st(3),int:st(3),hp:st(40)}]];
  def.forEach(([key,slot,who,icon,stats],i)=>{const id=key+k;ids[key]=id;ITEMS[id]={name:names[i],type:'equip',slot,who,icon,color:colors,stats,price:Math.round(1800*Math.pow(1.35,tier)*(i<2?1.5:1)),reqLv:lv+(i<2?1:0),desc:''};});
  return ids;}
function defMob(id,o){MOBS[id]=Object.assign({id,s:1,spd:46,drops:[]},o);}
function defTheme(id,o){THEMES[id]=o;}

/* ---------- 지도 만들기 ---------- */
function buildMap(d){const m=mkMap(d.id,d.name,d.cols,d.rows,d.theme);m.bright=d.bright!=null?d.bright:0.3;m.safe=!!d.safe;m.chap=d.chap;
  if(!d.noWalls){solid(m,0,0,0,d.rows-1);solid(m,d.cols-1,0,d.cols-1,d.rows-1);}if(d.ceil)solid(m,0,0,d.cols-1,d.ceil-1);
  const gr=d.ground!=null?d.ground:d.rows-3;solid(m,1,gr,d.cols-2,d.rows-1);
  for(const s of d.solids||[])solid(m,s[0],s[1],s[2],s[3]);for(const p of d.plats||[])plat(m,p[0],p[1],p[2]);for(const c of d.climbs||[])climb(m,c[0],c[1],c[2],c[3]);
  m.portals=(d.portals||[]).map(p=>Object.assign({},p,{hidden:p.need||p.needCh?()=>!((p.need?bDone(d.chap,p.need)||chPassed(d.chap):true)&&(p.needCh?chDone(p.needCh):true)):p.hidden}));
  m.npcs=(d.npcs||[]).map(n=>Object.assign({},n,{show:n.after||n.before||n.showIf?()=>(!n.after||bDone(d.chap,n.after))&&(!n.before||!bDone(d.chap,n.before))&&(!n.showIf||n.showIf()):n.show}));
  m.spawns=(d.spawns||[]).map(([c,r,mob])=>({c,r,mob}));m.props=d.props||[];m.marks2=d.marks||[];if(d.start)m.start=d.start;if(d.guards)m.guards=d.guards;if(d.ink)m.ink=d.ink;
  Object.assign(m,d.extra||{});MAPS[d.id]=m;return m;}
function addEntry(fromMap,portal){MAPS[fromMap].portals.push(portal);}

/* ---------- 장 등록 ---------- */
function chapter(def){CHAPTERS.push(def);for(const md of def.maps||[]){md.chap=def.id;buildMap(md);}
  if(def.entry){const e=def.entry;addEntry(e.from,{c:e.c,r:e.r,to:e.to,label:e.label,hidden:()=>!chDone(def.prev)});}
  for(const q in def.quests||{})QUESTS[q]=def.quests[q];def.byId={};def.beats.forEach((b,i)=>{b.i=i;def.byId[b.id]=b;});}
const chOf=mapId=>{const m=MAPS[mapId];return m&&m.chap?CHAPTERS.find(c=>c.id===m.chap):null;};

/* ---------- 박자(beat) 진행 ---------- */
function beatReady(ch,b){const st=chs(ch.id);if(st.b[b.id])return false;if(b.free)return true;const prev=ch.beats[b.i-1];return !prev||st.b[prev.id];}
function runBeat(ch,b){const st=chs(ch.id);if(st.running)return;st.running=b.id;
  const done=()=>{st.running=null;st.b[b.id]=1;applyBeat(ch,b);save();};
  if(b.card){st.started=true;S.state='chcard';S.c4.cardT=0;S.c4.card={t1:ch.num,t2:ch.title};S.c4.afterCard=()=>{if(b.scene)scene(b.scene,done);else done();};return;}
  if(b.cur)P.cur=b.cur;if(b.boss){const pre=()=>{spawnGBoss(ch,b);st.running=null;};if(b.scene)scene(b.scene,pre);else pre();return;}
  if(b.scene)scene(b.scene,done);else done();}
function applyBeat(ch,b){if(b.items)for(const [id,n] of b.items){addItem(id,n);logMsg(ITEMS[id].name+(n>1?' '+n+'개':'')+'을(를) 받았다','#ffe08a');}
  if(b.toast)toast(b.toast,3);if(b.hint)hint(ch.id+b.id,b.hint);if(b.flash)S.flash=b.flash;if(b.shake)S.shake=b.shake;if(b.heal)for(const id in C)C[id].hp=C[id].st.hpMax;
  if(b.bright!=null&&b.brightMap){MAPS[b.brightMap].bright=b.bright;lvKey=-1;}
  if(b.go){loadMap(b.go.map,null);if(b.go.c!=null){P.x=b.go.c*TS+3;P.y=(b.go.r+1)*TS-P.h;}}
  if(b.fn)b.fn();if(b.finish){const q={t:0.8,fn:()=>finishChapter(ch)};tq.push(q);CH_FIN[ch.id]=q;}}
/* 끝 박자 뒤 0.8초 사이에 맵이 바뀌거나(죽음·포털 — loadMap이 tq를 비운다) 저장 후 다시 불러오면 장이 끝나지 않고 멈춘다 → 장 맵에서 다시 마무리 */
const CH_FIN={};function chFinPending(id){const q=CH_FIN[id];return !!(q&&!q.done&&tq.includes(q));}
let CH_T=null;
function chTarget(ch){if(!CH_T){CH_T={};const lv=CHAPTERS.map(c=>{let m=0;for(const md of c.maps){const M=MAPS[md.id];for(const s of (M&&M.spawns)||[]){const id=Array.isArray(s)?s[2]:(s.mob||s.id);const d=MOBS[id];if(d)m=Math.max(m,d.lv);}}for(const b of c.beats)if(b.boss&&MOBS[b.boss.mob])m=Math.max(m,MOBS[b.boss.mob].lv-1);return m;});
  let prev=21,pi=-1;for(let i=0;i<=lv.length;i++){if(i===lv.length||lv[i]){const nv=i===lv.length?prev+(i-pi):lv[i];for(let j=pi+1;j<i;j++)lv[j]=prev+(nv-prev)*(j-pi)/(i-pi);if(i<lv.length){prev=lv[i];pi=i;}}}
  let mx=0;CHAPTERS.forEach((c,i)=>{mx=Math.max(mx,Math.round(lv[i])+1);CH_T[c.id]=Math.min(98,mx);});}return CH_T[ch.id]||S.lv;}
function chBase(ch){const i=CHAPTERS.indexOf(ch),t=chTarget(ch),t0=i>0?chTarget(CHAPTERS[i-1]):21;let x=0;for(let l=t0;l<t;l++)x+=needXP(l);return Math.max(x,needXP(t)*0.5);}
function chapterXP(ch){const t=chTarget(ch);let need=-S.xp;for(let l=S.lv;l<t;l++)need+=needXP(l);return Math.round(Math.max(need,chBase(ch)*0.6,needXP(S.lv)*0.3));}
function finishChapter(ch){const st=chs(ch.id);st.done=true;const f=ch.finish||{};const gx=chapterXP(ch);gainXP(gx);S.coins+=f.coin||2000;for(const [id,n] of f.items||[])addItem(id,n);for(const id in C)C[id].spFree+=1;
  logMsg(ch.short+' 완료 · EXP '+gx+' · 광닢 '+(f.coin||2000)+' · SP +1 (두 사람 모두)','#ffe08a');
  S.chEnd={t1:ch.num,t2:ch.title,sub:f.sub||'',info:'Lv '+S.lv+(f.info?' · '+f.info:''),btn:'계속 (Enter)',next:null};S.state='chend';S.c4.cardT=0;save();}

/* ---------- 큰 적 (장별 보스) ---------- */
function spawnGBoss(ch,b){const B=b.boss;const e=mkMob(B.mob,B.c,B.r,null);e.boss=true;e.gb={ch:ch.id,beat:b.id,home:e.x,phase:0};e.face=-1;enemies.push(e);S.bossActive=true;chs(ch.id).bossOn=b.id;
  if(B.adds)for(const [mk,c,r] of B.adds){const a=mkMob(mk,c,r,null);a.temp=true;a.hpShow=3;enemies.push(a);}toast(MOBS[B.mob].name+'!',2);}
function updateGBoss(e,dt){const dx=(P.x+P.w/2)-(e.x+e.w/2),D=e.d;e.cd-=dt;e.flash-=dt;e.hpShow=4;
  switch(e.state){
    case 'walk':e.face=sign(dx)||1;e.vx=e.face*(D.spd||40);if(e.cd<=0){const r=Math.random();if(D.summon&&e.hp<e.hpMax*0.6&&!e.summoned){e.state='summon';e.t=0.9;}
      else if(r<0.4){e.state='teleC';e.t=0.6;}else if(r<0.75){e.state='teleS';e.t=0.5;}else{e.state='teleP';e.t=0.5;}e.vx=0;}break;
    case 'teleC':e.t-=dt;e.vx=0;if(e.t<=0){e.state='charge';e.vx=e.face*(D.charge||260);e.t=1.4;}break;
    case 'charge':e.t-=dt;e.vx=e.face*(D.charge||260);if(e.hitWall||e.t<=0){e.state='dazed';e.t=0.9;e.vx=0;S.shake=4;}break;
    case 'dazed':e.t-=dt;e.vx=0;if(e.t<=0){e.state='walk';e.cd=1.2;}break;
    case 'teleS':e.t-=dt;e.vx=0;if(e.t<=0){e.state='slam';e.vy=-380;e.vx=clamp(dx*1.1,-200,200);e.air=true;}break;
    case 'slam':if(e.onGround&&e.vy>=0&&e.air){e.air=false;e.state='walk';e.cd=1.5;S.shake=5;for(const d of [-1,1])waves.push({source:e,x:e.x+e.w/2-6+d*24,y:e.y+e.h-10,w:12,h:10,vx:d*160,life:2.2});}break;
    case 'teleP':e.t-=dt;e.vx=0;if(e.t<=0){e.state='walk';e.cd=1.6;for(let i=-1;i<=1;i++)proj.push({x:e.x+e.w/2,y:e.y+8,vx:sign(dx)*190,vy:i*70-40,life:1.6,mult:0,hit:new Set(),pierce:1,hostile:true,source:e,dmg:D.atk*0.8});}break;
    case 'summon':e.t-=dt;e.vx=0;if(e.t<=0){e.summoned=true;e.state='walk';e.cd=1.3;for(const off of [-90,90]){const a=mkMob(D.summon,Math.floor((e.x+off)/TS),Math.floor(e.y/TS),null);a.temp=true;a.hpShow=3;enemies.push(a);}toast(D.name+'이(가) 부하를 불렀다');}break;
    default:e.state='walk';}
  e.vy=Math.min(e.vy+1000*dt,520);moveX(e,e.vx*dt);moveY(e,e.vy*dt);if(overlap(P,e))hurtPlayer(e.state==='charge'?D.atk*1.3:D.atk,e.x+e.w/2);}
const _updateMob4=updateMob;updateMob=function(e,dt){if(e.gb&&e.state!=='bound'){updateGBoss(e,dt);return;}_updateMob4(e,dt);};
const _harvest1=harvest;harvest=function(e,full){if(e.gone)return;if(e.gb){const g0=e.gb;e.boss=false;_harvest1(e,full);S.bossActive=false;S.flash=0.6;S.shake=6;const ch=CHAPTERS.find(c=>c.id===g0.ch);const b=ch.byId[g0.beat];
    for(const o of enemies)if(o.temp&&!o.gone){o.gone=true;o.dis=0.5;}chs(ch.id).bossOn='after';setTimeout(()=>{const fin=()=>{const s2=chs(ch.id);s2.bossOn=null;s2.running=null;s2.b[b.id]=1;applyBeat(ch,b);save();};if(b.after)scene(b.after,fin);else fin();},500);return;}
  _harvest1(e,full);};
/* 적 탄 (보스 투사체) */
const _projHostile=()=>{for(const p of proj){if(!p.hostile)continue;if(overlap(P,{x:p.x-3,y:p.y-3,w:6,h:6})){Elements.projectile(p,p.dmg);p.life=0;}}};

/* ---------- 매 프레임 ---------- */
function engPre(dt){if(S.state!=='play')return false;const ch=chOf(M.id);if(!ch)return false;if(ch.prev&&!chDone(ch.prev))return false;const st=chs(ch.id);if(st.done||st.running||st.bossOn)return false;
  {const fin=ch.beats.filter(b=>b.finish);if(fin.length&&fin.every(b=>st.b[b.id])&&!chFinPending(ch.id)){finishChapter(ch);return true;}}
  for(const b of ch.beats){if(!beatReady(ch,b))continue;const w=b.when||{};
    if(w.map&&w.map!==M.id)continue;if(!w.map&&!w.talk&&!w.at&&M.id!==ch.maps[0].id)continue;
    if(w.talk||w.at)continue;
    if(w.x){const c=P.x/TS;if(c<w.x[0]||c>w.x[1])continue;}
    if(w.y!=null&&P.y/TS>w.y)continue;
    if(w.cond&&!w.cond())continue;
    runBeat(ch,b);return true;}
  return false;}
function engPost(dt){_projHostile();const ch=chOf(M.id);if(ch&&ch.post)ch.post(dt);}
const _npcTalk4=npcTalk;npcTalk=function(id){const ch=chOf(M.id);if(ch&&(!ch.prev||chDone(ch.prev))){const st=chs(ch.id);
    if(!st.done)for(const b of ch.beats){const w=b.when||{};if(w.talk===id&&(!w.map||w.map===M.id)&&beatReady(ch,b)){runBeat(ch,b);return;}}
    if(ch.shops&&ch.shops[id]&&!npcQuestState(id)){talk(id,NPCNAME[id],[ch.shops[id].line||'물건 보고 가요.'],[{label:'물건 사고팔기',fn:()=>{S.shopList=ch.shops[id].list;S.win='shop';}},{label:'그만두기',fn:()=>{}}]);return;}
    if(ch.idle&&ch.idle[id]&&!npcQuestState(id)){const L=ch.idle[id];talk(id,NPCNAME[id],[typeof L==='function'?L():L]);return;}}
  _npcTalk4(id);};
const _nearThings2=nearThings;nearThings=function(){const b=_nearThings2();const ch=chOf(M.id);if(!ch)return b;const cx=P.x+P.w/2,cy=P.y+P.h/2;
  for(const bt of ch.beats){const w=bt.when||{};if(!w.at||(w.map&&w.map!==M.id)||!beatReady(ch,bt))continue;const x=w.at.c*TS+8,y=w.at.r*TS+8;if(Math.hypot(x-cx,y-cy)<28)return {k:'beat',ch,bt,x,y};}return b;};
const _useThing2=useThing;useThing=function(it){if(it.k==='beat'){runBeat(it.ch,it.bt);return;}_useThing2(it);};
/* 동행 */
const _followers1=followers;followers=function(){const l=_followers1();const ch=chOf(M.id);const party=ch&&ch.party?ch.party(chs(ch.id)):null;
  if(party)for(const f of party)if(!l.some(o=>o.id===f.id))l.push(Object.assign({lag:14+l.length*9,sc:1},f));return l;};

/* ---------- 그리기: 범용 테마 ---------- */
function engTiles(th){const T=THEMES[th];return T?T.tiles:null;}
function engBG(cam){const T=THEMES[M.theme];if(!T)return false;const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,T.sky[0]);gr.addColorStop(1,T.sky[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
  if(T.stars)for(let i=0;i<60;i++){g.fillStyle=`rgba(255,255,240,${0.2+0.5*h2(i,7)})`;g.fillRect((h2(i,1)*W)|0,(h2(i,2)*H*0.5)|0,1,1);}
  if(T.sun){g.fillStyle=T.sun;g.beginPath();g.arc(W*0.2,50,14,0,7);g.fill();}
  if(T.ring&&S.c5&&S.c5.done){g.strokeStyle='rgba(220,190,110,0.7)';g.beginPath();g.arc(W*0.72,40,T.ring,0,7);g.stroke();}
  const yo=Math.round(-cam.y*0.08);
  for(let L=0;L<2;L++){const par=0.15+L*0.15,col=T.far[L],sh=T.shape;for(let X=0;X<W;X+=2){const wx=X+cam.x*par;let h;
      if(sh==='hills')h=50+Math.sin(wx*0.012+L)*18+Math.sin(wx*0.031)*8;else if(sh==='spires')h=30+(h2(Math.floor(wx/24),L)*90)*(Math.floor(wx/12)%2?1:0.6);
      else if(sh==='city')h=40+h2(Math.floor(wx/30),L+3)*80;else if(sh==='ice')h=40+Math.abs(((wx*0.03+L)%2)-1)*70;else if(sh==='waves')h=20+Math.sin(wx*0.05+S.time*(L+1))*3;
      else if(sh==='cave')h=0;else if(sh==='trees')h=70+h2(Math.floor(wx/14),L)*60;else h=30;
      g.fillStyle=col;if(sh==='cave'){const t=30+Math.sin(wx*0.04+L)*14+h2(Math.floor(wx/10),L)*10;g.fillRect(X,0,2,t*(L+1)*0.7);g.fillRect(X,H-t*(L+1)*0.5+yo,2,H);}else g.fillRect(X,H-h*(1+L*0.3)-30+yo+L*16,2,H);}}
  if(T.part){const P2=T.part;for(let i=0;i<40;i++){const t=(S.time*P2.sp+h2(i,3))%1;let x=h2(i,4)*W,y;if(P2.kind==='fall'){y=t*H;x+=Math.sin(S.time+i)*8;}else if(P2.kind==='rise'){y=H-t*H;}else{y=h2(i,5)*H+Math.sin(S.time*0.7+i)*10;x=(x+S.time*8)%W;}
    g.fillStyle=P2.col;g.globalAlpha=P2.kind==='drift'?0.5+0.4*Math.sin(S.time*2+i):0.8;g.fillRect(Math.round(x),Math.round(y),P2.size||1,P2.size||1);}g.globalAlpha=1;}
  return true;}
function propDraw(px,kind,X,Y,T){const a=T.accent||'#ffd27a',dk=T.tiles.bodyDk,md=T.tiles.body,lt=T.tiles.topLt;
  if(kind==='lamp'){px(dk,X+7,Y-34,2,34);px(dk,X+3,Y-38,10,4);px(a,X+5,Y-36,6,3);}
  else if(kind==='pillar'){px(md,X,Y-80,14,80);px(lt,X+2,Y-80,3,80);px(dk,X-2,Y-84,18,4);}
  else if(kind==='crystal'){for(let i=0;i<4;i++){px(a,X+i*4,Y-14-i*5,3,14+i*5);px('#ffffff',X+i*4,Y-14-i*5,1,4);}}
  else if(kind==='house'){px(md,X-16,Y-40,48,40);px(dk,X-20,Y-46,56,6);px(dk,X+4,Y-22,10,22);px(a,X-10,Y-32,8,8);px(a,X+20,Y-32,8,8);}
  else if(kind==='tree'){px(dk,X+5,Y-40,6,40);for(let i=0;i<4;i++)px(i%2?md:lt,X-8+i*2,Y-56+i*8,32-i*4,10);}
  else if(kind==='rock'){px(md,X-6,Y-12,26,12);px(lt,X-4,Y-12,10,3);}
  else if(kind==='banner'){px(dk,X+7,Y-50,2,50);px(a,X+9,Y-48,14,20);px(dk,X+9,Y-30,14,2);}
  else if(kind==='stall'){px(dk,X,Y-30,3,30);px(dk,X+45,Y-30,3,30);for(let i=0;i<48;i+=6)px(i%12?a:lt,X+i,Y-34,6,6);px(md,X,Y-14,48,4);}
  else if(kind==='ruin'){px(md,X,Y-50,12,50);px(md,X+18,Y-30,12,30);px(dk,X-4,Y-52,20,4);px(lt,X+2,Y-46,2,40);}
  else if(kind==='bone'){for(let i=0;i<6;i++)px('#e8e0d0',X+i*6,Y-30+Math.abs(i-2.5)*6,3,30-Math.abs(i-2.5)*6);px('#e8e0d0',X-2,Y-4,40,3);}
  else if(kind==='shelf'){px(dk,X,Y-80,32,80);for(let r=0;r<5;r++)for(let i=0;i<28;i+=3)px(['#5a3a2a','#3a2a4a','#4a4a2a'][(i+r)%3],X+2+i,Y-76+r*16,2,12);}
  else if(kind==='ship'){px(md,X-30,Y-18,80,14);px(dk,X-26,Y-6,72,6);px(dk,X+8,Y-70,3,52);px(lt,X+11,Y-64,26,30);}
  else if(kind==='door'){px(dk,X-4,Y-48,24,48);px(a,X+2,Y-40,12,10);}
  else if(kind==='fire'){px(dk,X,Y-6,16,6);const f=Math.floor(S.time*8)%3;px('#ff8a3a',X+3,Y-14-f,10,8+f);px('#ffe08a',X+5,Y-10-f,6,5);}}
function engDeco(x,px){const T=THEMES[M.theme];for(const [c,kind,r] of M.props||[]){let gy=(r!=null?r+1:0)*TS;if(r==null){for(let rr=1;rr<M.rows;rr++)if(M.grid[rr][c]==='#'&&M.grid[rr-1][c]!=='#'){gy=rr*TS;break;}}if(kind!=='fire'&&!VillageDetails.prop(x,kind,c*TS,gy)&&!VillageArt.prop(x,kind,c*TS,gy)&&!SceneryArt.prop(x,kind,c*TS,gy)&&T)propDraw(px,kind,c*TS,gy,T);}
  if(T?.grass)for(let r=1;r<M.rows;r++)for(let c=0;c<M.cols;c++){if((M.grid[r][c]==='#'||M.grid[r][c]==='=')&&M.grid[r-1][c]==='.'){for(let i=0;i<TS;i+=3)if(h2(c*5+i,r)<0.4)px(T.grass,c*TS+i,r*TS-2-(h2(c+i,r)*3|0),1,2+(h2(c+i,r)*3|0));}}}
function engThings(cam){const T=THEMES[M.theme];if(!T)return;
  for(const [c,kind,r] of M.props||[]){if(kind!=='fire')continue;let gy=(r!=null?r+1:0)*TS;if(r==null){for(let rr=1;rr<M.rows;rr++)if(M.grid[rr][c]==='#'&&M.grid[rr-1][c]!=='#'){gy=rr*TS;break;}}
    const X=c*TS-cam.x,Y=gy-cam.y,f=Math.floor(S.time*8)%3;if(SceneryArt.prop(g,'fire',X,Y))continue;g.fillStyle='#3a2a1e';g.fillRect(X,Y-6,16,6);g.fillStyle='#ff8a3a';g.fillRect(X+3,Y-14-f,10,8+f);g.fillStyle='#ffe08a';g.fillRect(X+5,Y-10-f,6,5);}
  const ch=chOf(M.id);if(!ch)return;if(ch.things)ch.things(cam);for(const bt of ch.beats){const w=bt.when||{};if(!w.at||(w.map&&w.map!==M.id)||!beatReady(ch,bt))continue;const X=w.at.c*TS+8-cam.x,Y=w.at.r*TS-cam.y,a=0.6+0.4*Math.sin(S.time*5);
    g.fillStyle=`rgba(255,240,190,${a})`;g.fillRect(Math.round(X-1),Math.round(Y-6),3,8);g.fillRect(Math.round(X-4),Math.round(Y-3),9,2);}}
function engLabels(cam){const ch=chOf(M.id);if(!ch)return;for(const bt of ch.beats){const w=bt.when||{};if(!w.at||(w.map&&w.map!==M.id)||!beatReady(ch,bt))continue;
  if(Math.hypot(w.at.c*TS-P.x,w.at.r*TS-P.y)<90)otxt(KT.up+' '+(w.at.label||'살펴보기'),(w.at.c*TS+8-cam.x)*2,(w.at.r*TS-cam.y)*2-24,13,'#fff0c8','#201008','center','800');}}
function engLights(cam){const T=THEMES[M.theme];if(!T)return;for(const [c,kind,r] of M.props||[]){if(kind!=='lamp'&&kind!=='fire'&&kind!=='crystal')continue;let gy=(r!=null?r+1:0)*TS;if(r==null){for(let rr=1;rr<M.rows;rr++)if(M.grid[rr][c]==='#'&&M.grid[rr-1][c]!=='#'){gy=rr*TS;break;}}
  light(c*TS+8-cam.x,gy-30-cam.y,kind==='fire'?90:60,T.lightCol||'rgba(255,200,130,A)');}
  const ch=chOf(M.id);if(ch&&ch.lights)ch.lights(cam);}
function engHUD(){const ch=chOf(M.id);if(ch&&ch.hud)ch.hud();}
const _loadMap5=loadMap;loadMap=function(id,from){_loadMap5(id,from);for(const k in S.ch||{}){S.ch[k].bossOn=null;S.ch[k].running=null;}};
respawn=function(){const loss=Math.round(needXP(S.lv)*0.03);S.xp=Math.max(0,S.xp-loss);
  for(const id in C){const c=C[id];c.down=false;c.out=0;c.hp=Math.ceil(c.st.hpMax*0.5);c.D=Math.min(c.D,20);c.stack=0;}
  S.bossActive=false;S.state='play';let home=null;for(const ch of CHAPTERS)if(chs(ch.id).started&&ch.home)home=ch.home;
  loadMap(home||(S.c8&&S.c8.started?'inkgol':S.c7&&S.c7.gordinSeen?'gordin':S.c6&&S.c6.started?'salgu':S.c4&&S.c4.met?'burrow':S.c4&&S.c4.started?'orma1':'town'),null);P.inv=1.5;toast('쉬는 곳에서 다시 일어났다 · EXP -'+loss);save();};
