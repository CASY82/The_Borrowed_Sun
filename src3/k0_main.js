/* ===== 조작 · 되풀이 · 저장 · 시작 화면 ===== */
G.inp={hold:null,aim:null,stick:null,alt:false,mark:null,slow:0,useT:0,use:false,th:null};G.ui={};G.goal=null;G.mouse={x:0,y:0,L:false,R:false,on:false};G.keys={};
/* --- 저장 --- */
let svT=0,noSave=false;
function saveNow(){if(!S||noSave)return;const h=G.hero;if(h&&G.m){if(G.m.kind==='world')S.at={map:G.m.key,x:h.x,y:h.y};else{const d=G.dg?DGN[G.dg.id]:G.m.dgn;S.at=d.id==='d_door'?null:{map:d.entrance.map,x:d.entrance.x,y:null};}S.hp=h.dead?1:h.hp/P.life;S.mp=h.mp/P.mana;}S.kilnHold=KILN.slice();S.saved=Date.now();if(!writeKey(J3_KEY,S))toast('저장하지 못했다. 설정에서 파일로 내보내 주세요',1);svT=0;}
function fixSave(d){moveSave(d);const n=newSave(),o=Object.assign({},n,d);for(const k in n){const v=o[k],w=n[k];if(v===undefined||(w!==null&&(v===null||typeof v!==typeof w||Array.isArray(v)!==Array.isArray(w))))o[k]=w;}d=o;for(const k of ['par','st','bar','merc','mat','opt','gam'])o[k]=Object.assign({},n[k],d[k]);o.par.pts=Object.assign({},n.par.pts,(d.par||{}).pts);for(const k in o.sk)if(!SK[k])delete o.sk[k];if((d.v||1)<2)gradeSave(o);o.v=n.v;return o;}
function exportSave(){saveNow();const f={format:J3_FORMAT,version:1,savedAt:new Date().toISOString(),data:S};const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(f)],{type:'application/json'}));a.download='지은해_저장_'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('파일로 내보냈다');}
function importSave(t){let f;try{f=JSON.parse(t);}catch(_){throw Error('저장 파일을 읽지 못했습니다.');}if(!f||f.format!==J3_FORMAT||!f.data||!f.data.st)throw Error('「지은 해」 저장 파일이 아닙니다.');writeKey(J3_KEY,f.data);}
function pickFile(cb){const i=el('input');i.type='file';i.accept='.json,application/json';i.onchange=()=>{const f=i.files[0];if(f)f.text().then(cb);};i.click();}
/* --- 시작 --- */
function startGame(d){S=d?fixSave(d):newSave();G.hero=null;G.merc=null;G.ui={};G.npcs=[];G.back=null;G.cut=null;KILN.length=0;if(S.kilnHold)KILN.push(...S.kilnHold);$('title').hidden=true;$('title').innerHTML='';$('hud').hidden=false;G.dirty=true;
  const st=W.meta.start,at=S.at&&REG[S.at.map]?S.at:d?{map:PLACE[S.town].map,x:PLACE[S.town].sv.fire+1.6,y:null}:{map:st.map,x:st.x,y:null};if(!d){for(const [k,n] of [['life',3],['mana',1],['life',2],['mana',1]])for(let i=0;i<n;i++)addPotion(mkPotion(k,1));const w=mkBase('poker',0,1);w.n='부엌 부지깽이';w.st=0;w.id=S.id++;S.eq.weapon=w;}
  enterWorld(at.map,at.x,at.y);calc();const h=G.hero;h.hp=P.life*CL(d&&S.hp||1,.2,1);h.mp=P.mana*CL(d&&S.mp!=null?S.mp:1,0,1);if(S.merc.down&&G.merc){G.merc.dead=true;G.merc.hp=0;}buildMenu();buildBars();G.uiQ=true;G.phaseN=['cough','half','night','morning'].indexOf(areaPhase());setGuide();resize();musVol();
  G.run=true;if(!d){banner('1부 · 저무는 해','1036년 춘분, 루센');log('화살표를 따라 <b>다래</b>에게 가 보자.');later(3,()=>toast(G.touch?'왼쪽 막대로 걷고, 「손」 단추로 말을 건다':'← → 로 걷고 Space 로 뛴다. 사람 앞에서 ↑ 를 누르면 말을 건다'));saveNow();}else banner(G.areaN||G.m.name,'');}
function buildMenu(){const M=$('menu');M.innerHTML='';for(const [p,t,k] of [['bag','가방','I'],['char','능력치','U'],['skill','스킬','K'],['merc','길동무','O'],['quest','일','J'],['map','지도','M'],['paragon','정복자','P'],['opt','설정','Esc']]){const b=el('button','',t+'<small>'+k+'</small>');b.dataset.p=p;b.onclick=()=>openPanel(p);M.append(b);}}
/* --- 좌표 --- */
const toTile=(px,py)=>({x:(px*DPR/ZM-OXo)/U,y:(py*DPR/ZM-OYo)/U});
function pickAt(px,py){const X=px*DPR,Y=py*DPR;for(const L of G.labels||[])if(X>=L.x&&X<=L.x+L.w&&Y>=L.y&&Y<=L.y+L.h)return {drop:L.d};const x=X/ZM,y=Y/ZM,t=toTile(px,py);let b=null,bd=1e9;
  for(const m of G.mobs){if(m.dead||m.hid||!m.box||m.calm)continue;const cx=SX(m.x)+OXo,cy=SY(0,m.y)+OYo,w=m.r*26+7,top=Math.max(m.box[1]+4,cy-(m.boss?110:60));if(Math.abs(x-cx)<w&&y>top-3&&y<cy+8){const d=Math.abs(x-cx)+Math.abs(y-(cy+top)/2)*.5;if(d<bd){bd=d;b={mob:m};}}}if(b)return b;
  const on=(o,w,h)=>{const cx=SX(o.x)+OXo,cy=SY(0,o.y)+OYo;return Math.abs(x-cx)<w&&y>cy-h&&y<cy+8;};
  for(const n of G.npcs)if(on(n,13,46))return {use:{o:n,x:n.x,y:n.y,f:()=>talkNpc(n),label:n.n.name,hold:0}};
  for(const o of G.objs)if(o.label&&!o.gone&&(!o.vis||o.vis())&&on(o,18,44))return {use:{o,x:o.x,y:o.y,f:()=>o.use(o),label:o.label,hold:o.hold||0}};
  for(const p of actsOf(G.m)){if(p.gone||Math.abs(p.x-t.x)>3)continue;const l=propLabel(p),big=p.act==='dungeon'||p.act==='naru'||p.act==='way';if(l&&on(p,big?34:18,big?66:44))return {use:{o:p,x:p.x,y:p.y,f:()=>useProp(p),label:l,hold:0}};}
  for(const d of G.drops)if(dropShown(d)&&hyp(d.x-t.x,d.y-t.y)<.8)return {drop:d};return null;}
/* --- 하려는 일: 걸어가서 줍기 · 누르기 --- */
const skRange=id=>{if(id==='atk')return P.wrg+.15;const s=SK[id];return id==='hammer_swing'?P.wrg+.35:s.aim==='self'?99:(s.rg||8)*.92;};
function goTo(x,y){G.nav={x,y};}
function stopGo(){G.goal=null;G.nav=null;}
const nearestMob=(x,y,r,f)=>{let b=null,bd=r;for(const m of G.mobs){if(m.dead||m.hid||m.calm||f&&!f(m))continue;const d=hyp(m.x-x,m.y-y)-m.r;if(d<bd){bd=d;b=m;}}return b;};
function updGoal(dt){const h=G.hero,g=G.goal;if(!g||h.dead||h.act)return;const o=g.drop||g.use;g.t=(g.t||0)+dt;if(g.t>9||g.drop&&!G.drops.includes(o)||g.use&&o.o.gone||(G.keys.left||G.keys.right)){stopGo();G.inp.useT=0;return;}
  if(Math.abs(o.x-h.x)>(g.drop?.9:1.2)||Math.abs(o.y-h.y)>1.6||!h.on){if(!g.on)goTo(o.x,o.y);else stopGo();return;}G.nav=null;if(g.drop){G.goal=null;pickDrop(o);return;}
  h.a=o.x<h.x?Math.PI:0;h.face=o.x<h.x?-1:1;if(o.hold){G.inp.useT+=dt;G.use=o;g.on=true;h.an='cast';if(G.t-(h.hurtT||-9)<dt*2)G.inp.useT=0;if(G.inp.useT>=o.hold){G.inp.useT=0;G.goal=null;o.f();}}else{G.goal=null;o.f();}}
function pickDrop(d){const ok=takeDrop(d);if(ok!==false)G.drops=G.drops.filter(q=>q!==d);G.uiQ=true;return ok!==false;}
/* 글쇠와 단추로 칠 때의 겨냥: 보고 있는 쪽의 가까운 적. 앞이 비었으면 등 뒤를 돌아본다 */
function aimKey(){const h=G.hero,f=h.face||1,mv=G.keys.left||G.keys.right||G.inp.stick&&Math.abs(G.inp.stick.x)>.3;const see=q=>Math.abs(q.y-h.y)<6.5;const m=nearestMob(h.x,h.y,9.5,q=>(q.x-h.x)*f>-.4&&see(q))||(!mv||G.touch?nearestMob(h.x,h.y,G.touch?9:6,see):null);return m?{x:m.x,y:m.y,m}:{x:h.x+f*4,y:h.y};}
const aimMouse=()=>{const q=G.hov&&G.hov.isMob&&!G.hov.dead?G.hov:null;return q?{x:q.x,y:q.y,m:q}:toTile(G.mouse.x,G.mouse.y);};
function updInput(dt){const h=G.hero,I=G.inp,K=G.keys;let held=null,ms=false;
  if(I.th!=null)held=barId(I.th)||(I.th==='L'?'atk':null);else if(K.L)held=S.bar.L||'atk';else if(K.R)held=S.bar.R;for(let i=0;i<6;i++)if(K[i+1]&&S.bar.k[i])held=S.bar.k[i];const left=I.th==='L'||K.L;
  if(!held&&(G.mouse.L||G.mouse.R)){held=G.mouse.R?S.bar.R:S.bar.L||'atk';ms=true;}
  I.hold=held;if(held){const a=I.aim=ms?aimMouse():aimKey();stopGo();if((left||G.mouse.L)&&held!=='atk'&&(!canCast(held)||h.mp<costOf(held)))held='atk';if(!h.act)cast(held,a);}
  /* 누르고 있기 */
  if(!(G.goal&&G.goal.on)){const u=nearUse();if(u&&G.use&&u.o===G.use.o&&I.use&&u.hold){I.useT+=dt;if(h.stillT<.05||G.t-(h.hurtT||-9)<dt*2)I.useT=0;if(I.useT>=u.hold){I.useT=0;I.use=false;u.f();}}else I.useT=0;G.use=u;if(u&&I.use&&!u.hold&&h.on){if(!u.drop)I.use=false;u.f();}}
  /* 스스로 줍기: 단추·물약·재료 */
  pkT-=dt;if(pkT<=0&&!h.dead){pkT=.12;for(const d of G.drops.slice())if(d.t>.35&&!(d.it&&isEq(d.it))&&Math.abs(d.x-h.x)<1.5&&Math.abs(d.y-h.y)<2&&!(d.it&&!canTakePotion(d.it)))pickDrop(d);}}
const canTakePotion=it=>S.belt.some((q,i)=>i<beltRows()*4&&!q);
let pkT=0;
/* 스킬 칸 글쇠 */
const KSLOT={KeyZ:'L',KeyX:'R',KeyA:1,KeyS:2,KeyD:3,KeyF:4,KeyC:5,KeyV:6};const KNAME={L:'Z',R:'X',0:'A',1:'S',2:'D',3:'F',4:'C',5:'V'};
/* --- 이벤트 --- */
function bindInput(){const c=CV;c.addEventListener('contextmenu',e=>e.preventDefault());$('hud').addEventListener('contextmenu',e=>e.preventDefault());
  c.addEventListener('pointerdown',e=>{audioOn();if(!G.run)return;if(e.pointerType==='touch'&&!G.touch)setTouch();if(!$('tip').hidden)hideTip();if(G.cut)return;const M=G.mouse;M.x=e.clientX;M.y=e.clientY;if(e.pointerType!=='touch')M.on=true;if(e.button===2){M.R=true;return;}if(e.button)return;const t=pickAt(e.clientX,e.clientY);if(t&&(t.use||t.drop)){G.nav=null;G.goal=t;G.inp.useT=0;return;}if(e.pointerType==='touch')return;
    M.L=true;try{c.setPointerCapture(e.pointerId);}catch(_){}});
  addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;G.mouse.x=e.clientX;G.mouse.y=e.clientY;G.mouse.on=e.target===CV||G.mouse.L||G.mouse.R;});
  const up=e=>{if(e.pointerType==='touch')return;if(e.button===2)G.mouse.R=false;else G.mouse.L=false;};addEventListener('pointerup',up);addEventListener('pointercancel',up);
  addEventListener('blur',()=>{G.keys={};G.mouse.L=G.mouse.R=false;G.inp.alt=false;G.inp.use=false;});
  addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT'||!G.run)return;audioOn();const k=e.code;if(k==='Tab'||k==='Space'||k.startsWith('Arrow')||k.startsWith('Alt')||k==='Digit1'&&e.ctrlKey)e.preventDefault();if(e.ctrlKey||e.metaKey)return;if(k.startsWith('Alt')){G.inp.alt=true;return;}if(k.startsWith('Shift')){G.keys.shift=true;return;}if(e.repeat)return;if(k==='ArrowLeft')G.keys.left=true;else if(k==='ArrowRight')G.keys.right=true;else if(k==='ArrowDown')G.keys.down=true;
    if(G.cut){if(k==='Space'||k==='Enter'||k==='ArrowUp'||k==='KeyZ')talkNext();return;}if(G.fading)return;const dg=/^(Digit|Numpad)([1-6])$/.exec(k);if(dg){G.keys[dg[2]]=true;return;}if(KSLOT[k]!=null){G.keys[KSLOT[k]]=true;return;}
    const pi=['KeyQ','KeyW','KeyE','KeyR'].indexOf(k);if(pi>=0){drink(pi,e.shiftKey);return;}switch(k){case 'Space':jumpHero();break;case 'ArrowDown':if(G.hero.on&&!G.hero.act)dropDown(G.hero);break;case 'ArrowUp':G.inp.use=true;break;case 'KeyG':pat();break;case 'KeyT':goHomeKey();break;case 'KeyI':openPanel('bag');break;case 'KeyU':openPanel('char');break;case 'KeyK':openPanel('skill');break;case 'KeyO':openPanel('merc');break;case 'KeyJ':openPanel('quest');break;case 'KeyM':case 'Tab':openPanel('map');break;case 'KeyP':if(S.lv>=LV_MAX)openPanel('paragon');break;case 'Escape':if(anyPanel()||!$('tip').hidden)closeAll();else openPanel('opt');break;}});
  addEventListener('keyup',e=>{const k=e.code;if(k.startsWith('Alt'))G.inp.alt=false;else if(k.startsWith('Shift'))G.keys.shift=false;else if(k==='ArrowUp')G.inp.use=false;else if(k==='ArrowLeft')G.keys.left=false;else if(k==='ArrowRight')G.keys.right=false;else if(k==='ArrowDown')G.keys.down=false;else if(k==='Space')cutJump();if(KSLOT[k]!=null)G.keys[KSLOT[k]]=false;const dg=/^(Digit|Numpad)([1-6])$/.exec(k);if(dg)G.keys[dg[2]]=false;});
  addEventListener('resize',()=>{resize();});document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.run)saveNow();lastT=0;});addEventListener('pagehide',()=>{if(G.run)saveNow();});
  /* 막대 */
  const st=$('stick'),kn=st.children[0];let id=null;const mv=e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2),l=hyp(x,y),q=l>1?1/l:1;kn.style.transform='translate('+x*q*44+'px,'+y*q*44+'px)';G.inp.stick=l<.18?{x:0,y:0}:{x:x*q,y:y*q};};st.onpointerdown=e=>{e.preventDefault();audioOn();id=e.pointerId;try{st.setPointerCapture(id);}catch(_){}mv(e);};st.onpointermove=e=>{if(e.pointerId===id)mv(e);};st.onpointerup=st.onpointercancel=()=>{id=null;G.inp.stick=null;kn.style.transform='';};}
function goHomeKey(){const i=S.belt.findIndex(q=>q&&q.k==='home');if(i>=0){if(!G.hero.dead&&!G.hero.act){S.belt[i]=null;buildBelt();goHome();}return;}const e=S.bag.find(e=>e.it.k==='home');if(e&&!G.hero.act){bagDel(e.it);goHome();return;}toast('귀향 종이가 없다. 가게에서 판다');}
function setTouch(){G.touch=true;document.body.classList.add('touch');$('touch').hidden=false;if(S)buildBars();}
/* --- 되풀이 --- */
let lastT=0,gdT=0,arT=0,rvT=0;
function tick(dt){const h=G.hero;G.t+=dt;S.time+=dt;if(G.dirty)calc();for(let i=LATER.length-1;i>=0;i--)if(LATER[i].t<=G.t){const q=LATER.splice(i,1)[0];if(q.m===G.m)q.f();}
  updInput(dt);updGoal(dt);if(G.cut||G.fading)return;updHero(dt);if(G.merc)updMerc(dt);updAllies(dt);updMobs(dt);updShots(dt);updZones(dt);updTele(dt);
  for(const f of G.fx){f.t+=dt;if(f.vx!=null){f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;f.vz-=60*dt;if(f.z<0){f.z=0;f.vz*=-.3;f.vx*=.5;f.vy*=.5;}}}G.fx=G.fx.filter(f=>f.t<f.T);if(G.fx.length>420)G.fx.splice(0,G.fx.length-420);for(const d of G.drops)d.t+=dt;if(G.drops.length>140)G.drops.splice(0,G.drops.length-140);
  updSpawns(dt);updDefend(dt);updQuest(dt);arT-=dt;if(arT<=0){arT=.4;areaTick();playArea();}rvT-=dt;if(rvT<=0){rvT=.5;reveal();}gdT-=dt;if(gdT<=0){gdT=.7;setGuide();}svT+=dt;if(svT>30)saveNow();}
function setGuide(){const t=questTarget();G.guide=t&&t.p?guideTo(t.p):null;}
/* 짧게 누르면 낮게 뛴다 */
function cutJump(){const h=G.hero;if(h&&!h.on&&h.vy<-9)h.vy=-9;}
function camera(dt){const h=G.hero,c=G.cam,k=1-Math.pow(.004,dt),hw=VW/2/U,w=G.m.w;let tx=h.x+(h.face||1)*1.4;tx=w<hw*2?w/2:CL(tx,hw,w-hw);const ty=h.on||h.y>c.y+1?h.y:Math.min(c.y,h.y+3);if(Math.abs(tx-c.x)>16){c.x=tx;c.y=h.y;}c.x+=(tx-c.x)*k;c.y+=(ty-c.y)*(1-Math.pow(.02,dt));if(G.shake>0)G.shake=Math.max(0,G.shake-dt*14);}
function hover(){if(G.touch||!G.mouse.on||G.cut){G.hov=null;CV.style.cursor='';return;}const t=pickAt(G.mouse.x,G.mouse.y);G.hov=t?t.mob||(t.drop||t.use.o):null;CV.style.cursor=t?(t.mob?'crosshair':'pointer'):'';}
function frame(now){requestAnimationFrame(frame);if(!G.run)return;let dt=lastT?(now-lastT)/1000:0;lastT=now;dt=Math.min(.1,dt);if(!G.cut&&!G.fading&&dt>0){const n=Math.ceil(dt/.034);for(let i=0;i<n&&!G.cut&&!G.fading;i++)tick(dt/n);}camera(dt);render();if((G.fr||0)%2===0)hover();hud(dt);musTick();}
/* --- 시작 화면 --- */
function titleArt(c){const w=c.width=480,h=c.height=270,g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,h);[['#1d1a2c',0],['#4a2c3c',.35],['#a4503a',.58],['#e89048',.7],['#3a2430',.705],['#1a1520',1]].forEach(q=>gr.addColorStop(q[1],q[0]));for(let y=0;y<h;y+=3){g.fillStyle=gr;g.fillRect(0,y,w,3);}const x0=240,y0=188,R0=46;for(let y=-R0;y<=0;y+=1){const r=Math.floor(Math.sqrt(R0*R0-y*y));for(let x=-r;x<r;x+=2){const n=fbm((x+90)/9,(y+90)/9,5),d=hyp(x+12,y+16)/R0;g.fillStyle=n>.62?'#fff0b0':d<.5?'#ffd27a':d<.85?'#ffb050':'#d9683a';g.fillRect(x0+x,y0+y,2,1);}}/* 구운 이음매 */g.fillStyle='#a4452c';for(let i=0;i<60;i++){const t=i/60;g.fillRect(x0-34+t*60|0,y0-14-Math.sin(t*5)*9|0,2,1);g.fillRect(x0+8+Math.sin(t*6)*5|0,y0-44+t*43|0,1,1);}
  for(let i=0;i<150;i++){const x=hash2(i,1,2)*w,y=190+hash2(i,2,2)*70;g.fillStyle=hash2(i,3,2)<.4?'#e8904888':'#c9604866';g.fillRect(x0+(x-x0)*(.3+(y-190)/70)|0,y|0,6+hash2(i,4,2)*16|0,1);}for(let i=0;i<70;i++){g.fillStyle='rgba(230,214,196,'+(.12+hash2(i,8,1)*.3)+')';g.fillRect(hash2(i,5,1)*w|0,hash2(i,6,1)*185|0,1,1);}
  const y=226;g.fillStyle='#120e16';for(let x=0;x<w;x++){const q=y+14-Math.pow(1-Math.abs(x-240)/240,.6)*16+vnoise(x/12,1,3)*4;g.fillRect(x,q|0,1,h);}const pp=(id,x,d,s)=>{try{const p=humanSprite(typeof id==='string'?(id==='dawn'?Object.assign({id:'dawn'},LOOK.dawn):lookOf(id)):id,d,'idle',0);const t=tintedDark(p);g.drawImage(t,Math.round(x-p.ax),Math.round(y+13-p.ay));}catch(_){}};pp('miru_l',88,0);pp('dawn',114,0);pp('jaetu_l',142,0);pp('ina_i',168,0);const f=g.createRadialGradient(128,234,0,128,222,60);f.addColorStop(0,'rgba(255,176,80,.4)');f.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=f;g.fillRect(60,150,140,120);}
function tintedDark(p){const c=mkCanvas(p.width,p.height),g=c.getContext('2d');g.drawImage(p,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(26,16,26,.5)';g.fillRect(0,0,c.width,c.height);return c;}
function title(){const T=$('title');T.hidden=false;T.innerHTML='';const I=el('div','in'),c=mkCanvas(1,1);titleArt(c);I.append(c);const ok=j3Unlocked(),sv=ok&&readKey(J3_KEY);const H=el('div','hd','<h1>지은 해</h1><div class="sub">빌린 태양 세 번째 이야기</div>'),D=el('div');I.append(H);const err=el('p','no','');const say=f=>t=>{try{f(t);title();}catch(e){err.textContent=e instanceof SyntaxError?'저장 파일을 읽지 못했습니다.':e.message;}};
  if(ok){const b=el('div','bt');if(sv&&sv.st)b.append(btn('이어하기 · Lv '+sv.lv+(sv.par&&sv.par.lv?' · 정복자 '+sv.par.lv:'')+' · '+PLACE[sv.town].name,()=>{audioOn();startGame(sv);},'go'));let sure=false;const nb=btn('새로 시작',()=>{audioOn();if(sv&&!sure){sure=true;nb.textContent='지금 저장이 지워집니다. 한 번 더 누르면 시작';return;}startGame(null);},sv?'':'go');b.append(nb,btn('저장 파일 불러오기',()=>pickFile(say(importSave))));D.append(b);}
  else{const k=el('div','lk','<p>「건넨 해」(2탄)를 끝까지 마친 사람만 들어올 수 있습니다.</p><p class="dim">이 브라우저에서 2탄 3부 12장을 마쳤다면 저절로 열립니다. 다른 기기에서 마쳤다면 2탄의 「저장 내보내기」 파일을 올려 주세요. 파일은 확인만 하고 2탄 저장은 건드리지 않습니다.</p>');k.append(row(btn('2탄 저장 파일로 열기',()=>pickFile(say(unlockFromText)),'go'),btn('다시 확인',()=>title())));k.lastChild.style.justifyContent='center';D.append(k);}
  D.append(err);I.append(D);T.append(I);}
function boot(){CV=$('cv');CX=CV.getContext('2d',{alpha:false});OV=$('ov');OX=OV.getContext('2d');LM=mkCanvas(4,4);LX=LM.getContext('2d');bindInput();resize();if(matchMedia('(pointer:coarse)').matches&&!matchMedia('(pointer:fine)').matches)setTouch();title();requestAnimationFrame(frame);}
JArt.ready.then(boot);
