/* ===== 직업 스킬의 방식들 — d0a_classes.js 의 KIT 한 줄은 여기 있는 방식 하나에 값을 넣은 것이다 =====
   외전(쿼터뷰)용. 스킬 표와 수치는 본편과 한 벌이고, 여기서는 그 수치를 평평한 땅 위의 모양(부채꼴·원·줄)으로 푼다.
   c = {id, s 스킬, a 방식의 값, v(이름) 수치, o heroHit 에 넘길 것, an 겨눈 각(땅 위), kc 밀치는 가운데, A 동작}
   fxP 의 z 는 땅에서 띄우는 높이(도트) */
/* 땅 위의 각 → 화면의 각 */
const scrA=a=>Math.atan2(SY(Math.cos(a),Math.sin(a)),SX(Math.cos(a),Math.sin(a)));
const along=(o,a,d)=>({x:o.x+Math.cos(a)*d,y:o.y+Math.sin(a)*d});
const fxP=(k,x,y,o)=>G.fx.push(Object.assign({k,x,y,t:0,T:.4},o));
/* 한 대: 갈래에 따라 재고, 방식에 적힌 곁효과(화상·언 몸·어질함·묶임…)를 건다 */
function kHit(c,m,pct,x){if(G.fx.length<160&&!(m.hmT>G.t)){m.hmT=G.t+.12;fxP('hitmark',m.x+(R()-.5)*.3,m.y,{ty:c.s.ty,T:.24,z:14});}const a=c.a,s=c.s;if(a.exec&&m.hp<m.mhp*.35)pct*=a.exec;if(c.mul)pct*=c.mul;const d=heroHit(m,s.ty,pct,Object.assign({w:s.w},c.o,a.sure?{sure:1}:null,x));sunHit(c,m,d);if(!d||m.dead)return d;
  const b=(q,p)=>heroRoll(q,pct*p/100,{w:s.w,dot:1,syn:c.o.syn}).d;
  if(a.burn)burn(m,b('fire',a.burn),3);if(a.rot){const k=1+P.M.rotT/100;rot(m,b('ash',a.rot)*k,4*k);}if(a.chill)chill(m,a.chill*(1+P.M.chillT/100));if(a.slow){m.st.slow=1.5;m.slowV=a.slow;}
  if(a.stun)stun(m,a.stun);if(a.frz){stun(m,a.frz);}if(a.root)rootMob(m,a.root);if(a.kn&&!(x&&x.nokn))knock(m,c.kc?ang(c.kc,m):c.an,a.kn);return d;}
function rootMob(m,t){if(m.boss)return;t=ccOk(m,'root',m.rank>=2?t*.5:t);if(t>0){m.st.root=Math.max(m.st.root||0,t);if(m.act&&m.act.k==='dash')m.act=null;}}
const kShake=c=>{if(c.a.shake)shake(c.a.shake);if(c.a.flash)fxP('flash',0,0,{c:c.a.flash,T:.5});};
/* 닿은 자리에서 터지기 */
function kBoom(c,x,y,r,pct,skip,x2){for(const q of nearMobs(x,y,r))if(!skip||!skip.has(q))kHit(c,q,pct,Object.assign({sec:1},x2));}
/* 내가 놓은 것은 정해진 수까지만 */
function kMax(k,n){const L=G.zones.filter(z=>z.own===k&&!z.dead);while(L.length>=n)L.shift().dead=true;}
const SHOTC={arrow:'#e6dcc8',arrow2:'#fff',iron:'#8a929c',last:'#e0503a',farrow:'#ff9a48',iarrow:'#8fd0f0',ice:'#bfe4f5',lance:'#bfe4f5',spark:'#ffb050',gale:'#dfe8f0',ember:'#ff9a48'};
function kShot(c,x,y,an,o){const a=c.a;o=o||{};const k=o.k||a.k,pct=o.pct||c.v('dmg');return shot({from:'h',k,sid:c.id,z:14,x0:x,y0:y,x:x+Math.cos(an)*.3,y:y+Math.sin(an)*.3,vx:Math.cos(an)*a.v,vy:Math.sin(an)*a.v,life:a.life,r:a.r||.3,pierce:(a.pierce||0)+(k!=='spark'&&P.F.pierce1?1:0),glow:c.s.ty,
  hit:(m,s)=>{const vn=c.vol?c.vol.get(m)||0:0;if(c.vol)c.vol.set(m,vn+1);kHit(c,m,pct*(vn?a.vol:1),{proj:a.proj?1:0,sec:o.sec});snd(c.s.ty==='cold'?'ice':c.s.ty==='fire'?'pop':'hit');spark(m.x,m.y,14,SHOTC[k]||'#fff',4,2);if(a.boom){fxP('burst',m.x,m.y,{r:a.boom,c:SHOTC[k],ty:c.s.ty,T:.3,z:8});kBoom(c,m.x,m.y,a.boom,pct*(a.bp||.6),new Set([m]));kShake(c);}if(a.cue)bossCue('slam','far');}});}
/* 시위에 거는 화살 여럿을 부채꼴로 */
function kFan(c,n,sp,base){const h=G.hero;if(c.a.vol)c.vol=new Map();for(let i=0;i<n;i++)kShot(c,h.x,h.y,base+(i-(n-1)/2)*sp,{sec:i%3?1:0});}
/* 하늘에서 떨어지는 것 하나 */
function kFall(c,x,y,r,pct,delay,k){fxP('fall',x,y,{kind:k,T:delay,c:SHOTC[k]});later(delay,()=>{for(const m of nearMobs(x,y,r))kHit(c,m,pct,{sec:1});fxP('thud',x,y,{kind:k,r,ty:c.s.ty,T:.32});});}
/* 적의 탄 지우기 */
const wipeShots=(x,y,r)=>{for(const s of G.shots)if(s.from==='e'&&hyp(s.x-x,s.y-y)<r)s.dead=true;};
/* 끌어당기기: 작은 적만, 가운데에서 min 칸까지 */
function kDraw(m,o,d,min){if(m.boss||m.rank>=2||!(m.spd>0)||dist(m,o)<min)return;const w=ang(m,o);moveBody(G.m,m,Math.cos(w)*d,Math.sin(w)*d);}
const KF={
 swing(c){const {a,v}=c,h=G.hero,n=a.n||1,rg=P.wrg+.2+(a.rg||0),w=a.one?.75:1.1;const one=i=>{if(h.dead)return;const an=c.an,sg=i%2?-1:1;let k=0;if(!SELFSWEEP.has(c.id))fxP('slash',h.x,h.y,{z:12,a:an,r:rg+.35,flip:sg,c:a.c,c2:a.c2||'#fff',thin:n>4?1:0,T:n>4?.14:.2,tilt:a.mix?R.range(-.5,.5):0});
     for(const m of nearMobs(h.x,h.y,rg)){if(dist(h,m)>.7&&angD(ang(h,m),an)>w)continue;if(a.one&&k>=2)break;k++;kHit(c,m,v('dmg'),{sec:i>0});}
     if(a.slam){const p=along(h,an,rg*.8);fxP('crackle',p.x,p.y,{c:a.c,r:1.1});snd(k?'slam':'swing');shake(1);}else snd(k?(c.s.ty==='fire'?'sizzle':'hit'):'swing');};
   for(let i=0;i<n;i++)i?later(i*(a.gap||.13),()=>one(i)):one(0);},
 proj(c){const {a,v}=c,h=G.hero;if(a.vol)c.vol=new Map();const n=Math.min(a.nl?a.n+Math.floor(c.l/a.nl):a.n||1,a.nl?a.n+3:99);snd(c.s.ty==='cold'?'ice':a.k==='gale'?'wind':a.k==='iron'?'zap':a.k==='spark'?'fire':'bow');
   if(a.up)for(let i=0;i<n;i++)kShot(c,h.x,h.y,c.an+i/n*TAU,{sec:i%2});else kFan(c,n,a.sp||0,c.an);
   if(c.s.wp&&/arrow|iron|last/.test(a.k)){const p=along(h,c.an,.6);fxP('bowflash',p.x,p.y,{z:14,a:scrA(c.an),c:SHOTC[a.k],T:.16});}if(P.F.echoarrow&&/arrow|iron|last/.test(a.k)&&R()*100<P.F.echoarrow)later(.12,()=>kShot(c,h.x,h.y,c.an,{sec:1}));},
 /* 원 안에 고루 떨어지되, 절반 남짓은 안에 있는 적을 찾아간다. 줄이 아니라 넓이를 덮으므로 하나하나의 자리도 조금 넓다 */
 rain(c){const {a,v}=c,h=G.hero,p=a.self?h:aimSpot(c.A,a.rg);snd(a.sky?'star':a.k==='icefall'?'ice':a.k==='ashfall'?'ash':'bow');if(a.sky)fxP('nightsky',0,0,{T:a.T+.6});else fxP('spotmark',p.x,p.y,{r:a.r,c:SHOTC[a.k]||'#c9c4bd',T:a.T});
   if(!a.sky&&a.k==='arrowfall')for(let i=0;i<4;i++)later(i*.05,()=>fxP('upshot',h.x,h.y,{z:24,c:'#e6dcc8',T:.3,i}));
   for(let i=0;i<a.n;i++)later(.18+a.T*i/a.n,()=>{const w=R()*TAU,d=a.r*Math.sqrt(R());let q=along(p,w,d);if(R()<(a.seek?.75:.55)){const L=nearMobs(p.x,p.y,a.r);if(L.length){const m=R.pick(L);q={x:m.x+R.range(-.3,.3),y:m.y+R.range(-.3,.3)};}}
     kFall(c,q.x,q.y,(a.hr||1)*1.3,v('dmg'),.22,a.k);if(i%3===0)snd(a.sky?'pop':a.k==='icefall'?'ice':'step');if(a.sky&&i%6===0)shake(2);});},
 nova(c){const {a,v}=c,h=G.hero,r=a.r;c.kc={x:h.x,y:h.y};fxP('nova',h.x,h.y,{r,kind:a.k,front:a.front?1:0,a:c.an,T:.45});snd(a.k==='ice'?'ice':a.k==='ash'?'ash':a.k==='wind'?'wind':'boom');kShake(c);
   for(const m of nearMobs(h.x,h.y,r)){if(a.front&&dist(h,m)>.7&&angD(ang(h,m),c.an)>1.3)continue;kHit(c,m,v('dmg'),{sec:a.def});if(a.frz)m.frzT=G.t+a.frz;}if(a.cue){bossCue(a.cue);wipeShots(h.x,h.y,4);for(const z of G.zones)if(z.from==='e'&&z.gas&&dist(z,h)<4.5)z.dead=true;}},
 lob(c){const {a,v}=c,h=G.hero,p=aimSpot(c.A,a.rg),T=.32+dist(p,h)*.035;fxP('lob2',h.x,h.y,{z:14,x2:p.x,y2:p.y,T,c:SHOTC.farrow});snd('bow');later(T,()=>{snd('boom');shake(2);fxP('burst',p.x,p.y,{z:6,r:a.r,c:'#ff9a48',ty:'fire',T:.38});kBoom(c,p.x,p.y,a.r,v('dmg'));
     for(let i=0;i<a.n;i++){const w=(i+.5)/a.n*TAU;shot({from:'h',k:'spark',glow:'fire',x:p.x,y:p.y,vx:Math.cos(w)*8,vy:Math.sin(w)*8,life:.5,r:.35,hit:m=>kHit(c,m,v('shard'),{sec:1,proj:1})});}});},
 /* 앞(또는 앞뒤)으로 줄줄이 솟기 */
 stamps(c){const {a,v}=c,o={x:G.hero.x,y:G.hero.y},hits=new Map(),r=a.r*(a.both?1.3:1.15);snd(a.k==='icerise'?'ice':'stamp');for(const w of a.both?[c.an,c.an+Math.PI]:[c.an])for(let i=0;i<a.n;i++)later(i*a.gap,()=>{const {x,y}=along(o,w,(i+.8)*a.step);if(!walkable(G.m,x,y))return;fxP(a.k,x,y,{r,c:a.c,i,sd:Math.cos(scrA(w))<0?-1:1,T:.5});if(i%2===0)snd(a.k==='blast'?'boom':a.k==='icerise'?'ice':'stamp');if(a.shake&&i%2===0)shake(a.shake);
     for(const m of nearMobs(x,y,r)){const n=hits.get(m)||0;if(n>1)continue;hits.set(m,n+1);kHit(c,m,v('dmg')*(n?.5:1),{sec:n});}
     if(a.field)zone({from:'h',k:'firefloor',x,y,r:r*.85,T:a.field,tk:.5,n:R()*.4,hit:m=>{if((m.ffT||0)>G.t)return;m.ffT=G.t+.4;kHit(c,m,v('tick'),{sec:1,nokn:1});}});});},
 crack(c){const {a,v}=c,h=G.hero;snd('slam');shake(6);fxP('crackline',h.x,h.y,{a:c.an,len:a.len,T:.6});const z={k:'line',x:h.x,y:h.y,a:c.an,len:a.len,w:1.4};for(const m of G.mobs)if(!m.dead&&!m.hid&&inTele(z,m))kHit(c,m,v('dmg'));
   const p=along(h,c.an,.4);zone({from:'h',k:'rift',x:p.x,y:p.y,a:c.an,len:a.len,w:1.1,r:a.len,T:a.T,tk:.5,hit:m=>heroHit(m,'fire',v('tick'),Object.assign({},c.o,{w:1,sec:1}))});},
 drop(c){const {a,v}=c,p=aimSpot(c.A,a.k==='anvil'||a.k==='sun'?7:4.5);fxP('spotmark',p.x,p.y,{r:a.r,c:'#ffd070',T:a.T});fxP('bigfall',p.x,p.y,{kind:a.k,r:a.r,T:a.T});snd(a.T>.6?'roll':'swing');later(a.T,()=>{kShake(c);snd(a.k==='sun'?'boom':'slam');if(a.T>.6)later(.08,()=>snd('boom'));bossCue('slam','far');fxP('crash',p.x,p.y,{kind:a.k,r:a.r,T:a.T>.6?.9:.45});
     for(const m of nearMobs(p.x,p.y,a.r))kHit(c,m,v('dmg'));if(a.field)zone({from:'h',k:'firefloor',big:1,x:p.x,y:p.y,r:a.r*.9,T:a.field,tk:.5,hit:m=>kHit(c,m,v('tick'),{sec:1})});});},
 dash(c){const {a,v}=c,h=G.hero,T=a.dodge?.26:.3;h.act={k:'dash',id:c.id,t:0,T,v:a.len/T,a:c.an,hits:new Set(),c,x0:h.x,y0:h.y,roll:a.dodge};h.inv=Math.max(h.inv||0,T+(a.dodge?.12:.05));snd(a.dodge?'jump':'fire');if(a.dodge){buff('rolled',3,{ms:v('ms')});h.cds[c.id]-=v('cdx')*cdMul();}},
 /* 놓인 물건은 건너뛰지만 벽과 깊은 물에서는 멈춘다 */
 blink(c){const {a,v}=c,h=G.hero;fxP('blinkout',h.x,h.y,{c:'#ffd070',T:.35});let to=null;for(let d=.25;d<=a.len;d+=.25){const p=along(h,c.an,d),t=G.m.t[Math.floor(p.y)*G.m.w+Math.floor(p.x)];if(p.x<1||p.y<1||p.x>=G.m.w-1||p.y>=G.m.h-1||!(t===1||t===2||t===4||t===5))break;if(fits(G.m,p.x,p.y))to=p;}
   if(to){h.x=to.x;h.y=to.y;}h.inv=Math.max(h.inv||0,.25);h.path=null;fxP('blinkin',h.x,h.y,{c:'#ffd070',T:.35});spark(h.x,h.y,14,['#ffd070','#fff'],10,3);snd('zap');buff('blinked',2,{ms:v('ms')});h.cds[c.id]-=v('cdx')*cdMul();},
 zone(c){const {a,v}=c,p=along(G.hero,c.an,a.r*.8);snd('sizzle');kMax(c.id,2);zone({from:'h',own:c.id,k:a.k,x:p.x,y:p.y,r:a.r,T:a.T,tk:a.st,n:a.st*.8,hit:m=>kHit(c,m,v('dmg'),{sec:1})});},
 pull(c){const {a,v}=c,h=G.hero;snd('chain');fxP('chain',h.x,h.y,{z:14,a:c.an,len:a.r,c:a.c,T:.35});for(const m of nearMobs(h.x,h.y,a.r)){const d=dist(h,m),b=angD(ang(h,m),c.an);if(d>1&&(b>1.2||Math.sin(b)*d>1.9))continue;kHit(c,m,v('dmg'));if(!m.boss&&!m.dead&&m.spd>0){const go=(m.rank>=2?.5:1)*Math.max(0,d-1.3),w=ang(m,h);for(let i=0;i<8;i++)later(i*.02,()=>{if(!m.dead)moveBody(G.m,m,Math.cos(w)*go/8,Math.sin(w)*go/8);});m.act=null;m.st.slow=1;m.slowV=50;}}},
 triple(c){const {a,v}=c,h=G.hero;fxP('bigsun',h.x,h.y,{T:2.1});for(let i=0;i<3;i++)later(.25+i*.6,()=>{const r=a.r[i],x=h.x,y=h.y;c.kc={x,y};fxP('crash',x,y,{kind:'maul',r,T:.6});snd('slam');snd('boom');shake(5+i*4);if(i===2)fxP('flash',0,0,{c:'#ffd9a0',T:.5});bossCue('slam','far');for(const m of nearMobs(x,y,r))kHit(c,m,v('dmg'));if(i===2)zone({from:'h',k:'firefloor',big:1,x,y,r:4.6,T:6,tk:.5,hit:m=>kHit(c,m,v('tick'),{sec:1})});});},
 /* 나를 따라다니는 것 */
 storm(c){const {a,v}=c,h=G.hero;kMax(c.id,1);snd('wind');shake(5);buff('storm',v('dur'),null,{dr:20});zone({from:'h',own:c.id,k:'storm',c:a.c,x:h.x,y:h.y,r:a.r,T:v('dur'),tk:a.st,upd:(z,dt)=>{z.x=h.x;z.y=h.y;if(h.dead)z.dead=true;z.sT=(z.sT||0)-dt;if(z.sT<0){z.sT=.4;snd('swing');}for(const m of nearMobs(h.x,h.y,a.r))kDraw(m,h,a.pull*dt,1.1);},hit:m=>kHit(c,m,v('dmg'),{sec:1})});},
 orb(c){const {a,v}=c,p=along(G.hero,c.an,.5);snd(a.k==='frostorb'?'ice':a.k==='deadsun'?'roll':'wind');shot({from:'h',k:a.k,c:a.c,glow:c.s.ty,roll:1,x:p.x,y:p.y,vx:Math.cos(c.an)*a.v,vy:Math.sin(c.an)*a.v,life:a.life,r:a.r,thru:1,z:12,hit:()=>{},
     upd:(q,dt)=>{q.n=(q.n||0)+dt;if(a.pull)for(const m of nearMobs(q.x,q.y,a.r+1.2))kDraw(m,q,a.pull*dt,.2);if(q.n<a.st)return;q.n-=a.st;q.w=(q.w||0)+1;
       if(a.emit)for(let i=0;i<a.emit;i++){const w=q.w*.7+i/a.emit*TAU;shot({from:'h',k:'ice',glow:'cold',x:q.x,y:q.y,vx:Math.cos(w)*9,vy:Math.sin(w)*9,life:.55,r:.35,pierce:1,ghost:1,hit:m=>kHit(c,m,v('dmg'),{sec:1,proj:1})});}
       else for(const m of nearMobs(q.x,q.y,a.r))kHit(c,m,v('dmg'),{sec:1});},
     end:a.end?q=>{snd(a.k==='frostorb'?'ice':'boom');shake(4);fxP('burst',q.x,q.y,{z:10,r:a.end,c:a.c,ty:c.s.ty,T:.5});kBoom(c,q.x,q.y,a.end,v('boom'));}:null});},
 beam(c){const {a,v}=c,h=G.hero,go=()=>{if(h.dead)return;fxP('bigbeam',h.x,h.y,{z:14,a:c.an,len:a.len,w:a.w,c:a.c,kind:a.k,T:a.w>1?.8:.3});snd('zap');snd(a.w>1?'boom':'bow');kShake(c);const z={k:'line',x:h.x,y:h.y,a:c.an,len:a.len,w:a.w+.3};for(const m of G.mobs)if(!m.dead&&!m.hid&&!(m.inv>0)&&inTele(z,m))kHit(c,m,v('dmg'),{proj:1,crit:a.crit});if(a.w>1)bossCue('slam','far');};if(a.wind){fxP('charge',h.x,h.y,{T:a.wind,c:a.c});h.act={k:'cast',id:c.id,t:0,T:a.wind+.15,hit:9};h.inv=Math.max(h.inv||0,a.wind);later(a.wind,go);}else go();},
 chain(c){const {a,v}=c,h=G.hero;snd('bow');const f=along(h,c.an,4);let q=nearestMob(c.A.tx,c.A.ty,3)||nearestMob(f.x,f.y,6);if(!q){const e=along(h,c.an,7);fxP('zap',h.x,h.y,{z:14,x2:e.x,y2:e.y,c:a.c,T:.2});return;}let x=h.x,y=h.y;const used=new Set();let i=0;const hop=()=>{if(!q||i>=a.n)return;fxP('zap',x,y,{z:14,x2:q.x,y2:q.y,c:a.c,T:.22});kHit(c,q,v('dmg'),{proj:1,sec:i>0});spark(q.x,q.y,12,a.c,4,2);snd('hit');used.add(q);x=q.x;y=q.y;i++;const L=nearMobs(q.x,q.y,a.r).filter(m=>m!==q);const nx=L.filter(m=>!used.has(m)).sort((m,n)=>dist(m,q)-dist(n,q))[0]||(L.length?R.pick(L):null);if(!nx&&!q.dead&&i<a.n){/* 혼자면 한 번 되돌아 맞는다 */if(i<2){const m=q;later(.09,()=>{q=m;hop();});}return;}q=nx;later(.07,hop);};hop();},
 trap(c){const {a,v}=c,p=aimSpot(c.A,5.5);kMax(c.id,a.max);snd('wood');const go=z=>{if(z.dead||z.fired)return;z.fired=1;z.dead=true;kShake(c);c.kc={x:z.x,y:z.y};fxP(a.k==='bomb'?'burst':'spikeup',z.x,z.y,{z:a.k==='bomb'?6:0,r:a.r,c:a.k==='bomb'?'#ff9a48':'#c9c4bd',ty:c.s.ty,T:.45});snd(a.k==='bomb'?'boom':'hit');for(const m of nearMobs(z.x,z.y,a.r))kHit(c,m,v('dmg'));if(a.k==='bomb')for(const q of G.zones)if(q.own===c.id&&!q.dead&&dist(q,z)<4.5)later(.12,()=>go(q));};
   zone({from:'h',own:c.id,k:'trap_'+a.k,x:p.x,y:p.y,r:a.r,T:a.T,tk:9e9,hit:()=>{},upd:z=>{if(z.t>.3&&G.mobs.some(m=>!m.dead&&!m.hid&&!m.calm&&!(m.spawnT>0)&&dist(m,z)<.9+m.r))go(z);}});},
 turret(c){const {a,v}=c,h=G.hero,f=along(h,c.an,.9),p=walkable(G.m,f.x,f.y)?f:{x:h.x,y:h.y};kMax(c.id,a.max);snd('wood');zone({from:'h',own:c.id,k:'turret_'+a.k,x:p.x,y:p.y,r:.6,T:a.T,tk:9e9,a2:scrA(c.an),hit:()=>{},upd:(z,dt)=>{z.c=(z.c==null?.2:z.c)-dt;if(z.c>0)return;const m=nearestMob(z.x,z.y,a.rg,m=>los(G.m,z.x,z.y,m.x,m.y));if(!m){z.c=.1;return;}z.c=a.st;z.fT=G.t;const an=ang(z,m);z.a2=scrA(an);snd(a.shot==='arrow'?'bow':'flick');
     shot({from:'h',k:a.shot,sid:c.id,glow:c.s.ty,x:z.x,y:z.y,z:12,vx:Math.cos(an)*14,vy:Math.sin(an)*14,life:a.rg/14+.1,r:.35,pierce:a.shot==='arrow'?1:0,hit:q=>{kHit(c,q,v('dmg'),{sec:1,proj:1});if(a.boom){spark(q.x,q.y,12,['#ffd070','#ff9a48'],4,2);kBoom(c,q.x,q.y,1.1,v('dmg')*.5,new Set([q]));}}});}});},
 /* 둘레로 밀려 나가는 고리 물결 */
 waves(c){const {a,v}=c,o={x:G.hero.x,y:G.hero.y};for(let i=0;i<a.n;i++)later(i*a.gap,()=>{snd('ash');snd('roll');shake(5);const seen=new Set();zone({from:'x',k:'ashwave',x:o.x,y:o.y,r:.6,T:a.len/a.v,tk:9e9,upd:(z,dt)=>{z.r+=a.v*dt;for(const m of G.mobs)if(!m.dead&&!m.hid&&!seen.has(m)&&Math.abs(dist(m,z)-z.r)<.9+m.r){seen.add(m);kHit(c,m,v('dmg'),{sec:i>0});if(!m.boss)knock(m,ang(z,m),.6);}for(const s of G.shots)if(s.from==='e'&&Math.abs(dist(s,z)-z.r)<1.2)s.dead=true;}});});},
 freeze(c){const {a,v}=c,h=G.hero;snd('ice');snd('bell');shake(4);fxP('nightsky',0,0,{T:a.T+.4,cold:1});kShake(c);const f=v('frz'),L=nearMobs(h.x,h.y,a.r);const hit=()=>{for(const m of L)if(!m.dead){fxP('burst',m.x,m.y,{z:10,r:1.2,c:'#bfe4f5',ty:'cold',T:.4});kHit(c,m,v('dmg'));}};hit();for(const m of L){chill(m,f+2);if(!m.dead){if(m.boss)m.pause=Math.max(m.pause||0,f*.5);else{m.st.stun=Math.max(m.st.stun||0,f);m.act=null;}m.frzT=G.t+(m.boss?f*.5:f);}}later(f,()=>{snd('ice');snd('boom');shake(8);fxP('flash',0,0,{c:'#dff1f8',T:.35});hit();});},
 buff(c){const {a,v}=c,h=G.hero,m={};for(const k in a.m||{})m[k]=v(a.m[k]);buff(a.k,v('dur')||60,a.m?m:null,{dr:a.dr?v(a.dr):0,v:a.ex?v(a.ex):0,h:c.s.v.heal?v('heal'):0});snd(a.snd||'warm');fxP('aura',h.x,h.y,{c:a.c,T:.7});if(a.say)text(h.x,h.y,a.say,a.c,1);if(a.reset)for(const k in h.cds)if(SK[k]&&!SK[k].ult&&k!==c.id)delete h.cds[k];},
 shout(c){const {a,v}=c,h=G.hero;buff('shout',v('dur'),{defP:v('defP')});snd('roar');fxP('shoutwave',h.x,h.y,{r:a.r,c:a.c,T:.5});text(h.x,h.y,'여기다!',a.c,1);for(const m of nearMobs(h.x,h.y,a.r)){aggro(m);m.tauntA=h;m.tauntT=3;}wipeShots(h.x,h.y,4);bossCue('wind');bossCue('quilt',h);for(const z of G.zones)if(z.from==='e'&&z.gas&&dist(z,h)<4.5)z.dead=true;},
 fear(c){const {a,v}=c,h=G.hero;snd('roar');shake(4);fxP('shoutwave',h.x,h.y,{r:a.r,c:'#ff8a6a',T:.5});text(h.x,h.y,'물러서!','#ff8a6a',1);for(const m of nearMobs(h.x,h.y,a.r)){stun(m,v('stun'));m.st.weak=8;m.weakV=v('weak');}},
 mark(c){const {a,v}=c,h=G.hero;const q=G.mobs.filter(m=>!m.dead&&!m.hid&&dist(m,h)<a.r).sort((x,y)=>y.hp-x.hp)[0];snd('zap');if(!q)return;q.st.mark=v('dur');q.markV=v('mk');fxP('aim',q.x,q.y,{z:14,T:.6});text(q.x,q.y,'과녁','#ffe27a',1);},
 smoke(c){const {a,v}=c,h=G.hero;snd('ash');zone({from:'h',k:'mysmoke',x:h.x,y:h.y,r:a.r,T:v('dur'),tk:.3,hit:m=>{m.st.blind=m.boss?.4:1.2;m.st.slow=.6;m.slowV=25;},upd:z=>{if(hyp(z.x-h.x,z.y-h.y)<a.r)h.bf.smokeb={t:.2,T:.2,dodge:v('dodge')};}});},
 decoy(c){const {a,v}=c,h=G.hero,x=h.x,y=h.y;const q={kind:'chair',ghost:1,look:h.look,a:h.a,x,y,r:.4,hp:P.life*v('hp')/100,t:v('dur'),taunt:1,born:G.t};q.mhp=q.hp;let done=0;const boom=()=>{if(done)return;done=1;snd('boom');fxP('burst',x,y,{z:10,r:2.6,c:'#cfe0f0',ty:'phys',T:.4});for(const m of nearMobs(x,y,2.6))heroHit(m,'phys',v('dmg'),{w:1,sec:1,sure:1});};q.onDead=boom;later(v('dur')-.05,()=>{if(!q.dead)boom();});G.allies.push(q);for(const m of G.mobs)if(dist(m,q)<a.r){aggro(m);m.tauntT=m.rank>=2?1.5:v('dur');m.tauntA=q;}snd('cloth');fxP('blinkin',x,y,{c:'#cfe0f0',T:.35});},
 net(c){const {a,v}=c,p=aimSpot(c.A,a.rg);fxP('lob2',G.hero.x,G.hero.y,{z:14,x2:p.x,y2:p.y,T:.3,c:'#c9b48a'});snd('cloth');later(.3,()=>{fxP('netfall',p.x,p.y,{r:a.r,T:.9});snd('cloth');for(const m of nearMobs(p.x,p.y,a.r)){rootMob(m,v('root'));m.st.weak=6;m.weakV=v('weak');m.st.slow=v('root')+1;m.slowV=40;}bossCue('quilt',p);});},
 wall(c){const {a,v}=c;putWall(aimSpot(c.A,a.rg),c.an,P.life*v('hp')/100,v('dur'),{fence:1});snd('wood');},
 slowzone(c){const {a,v}=c,p=aimSpot(c.A,a.rg);snd('bell');zone({from:'h',k:'bellzone',x:p.x,y:p.y,r:a.r,T:v('dur'),tk:.2,hit:m=>{m.st.slow=.5;m.slowV=v('slow');},upd:z=>wipeShots(z.x,z.y,a.r)});},
 chan(){}};
/* 겨눈 쪽을 가로막는 다섯 칸 담. 둘까지 */
function putWall(p,an,hp,t,o){G.walls=G.walls||[];if(G.walls.length>=2)dropWall(G.walls[0]);const h=G.hero,w=Object.assign({hp,t,cells:[],x:p.x,y:p.y},o);
  for(let i=-2;i<=2;i+=.5){const x=Math.floor(p.x-Math.sin(an)*i),y=Math.floor(p.y+Math.cos(an)*i),c=y*G.m.w+x;if(walkT(G.m,x,y)&&!G.allies.some(q=>Math.abs(q.x-x-.5)<.8&&Math.abs(q.y-y-.5)<.8)&&!w.cells.includes(c)){G.m.block[c]=2;w.cells.push(c);}}G.walls.push(w);return w;}
/* 누르고 있는 동안 되풀이되는 것 한 번. 온기가 모자라면 false */
function chanTick(A){const h=G.hero,id=A.id,s=SK[id],l=sl(id),v=k=>skV(id,l,k),a=s.a;if(!spend(costOf(id)))return false;const t=G.inp.aim||h,c={id,s,a,v,l,A:{tx:t.x,ty:t.y},o:{syn:syn(id)},an:h.a};
  if(a.k==='spin'){snd('swing');fxP('spin',h.x,h.y,{z:14,r:a.r,T:.26,n:A.sp=(A.sp||0)+1});for(const m of nearMobs(h.x,h.y,a.r))kHit(c,m,v('dmg'),{sec:1});}
  else{snd('bow');sigFx(id,1,h.a);const wob=((A.sp=(A.sp||0)+1)%3-1)*.035;kShot(Object.assign({},c,{a:Object.assign({},a,{v:18,life:.55,r:.32,k:'arrow',proj:1})}),h.x,h.y,h.a+wob,{k:'arrow',sec:A.sp%2});}return true;}
/* 돌진: updHero 가 매 순간 부른다 */
function dashTick(A,dt){const h=G.hero,c=A.c,a=c.a,ox=h.x,oy=h.y;moveBody(G.m,h,Math.cos(A.a)*A.v*dt,Math.sin(A.a)*A.v*dt);h.a=A.a;h.an=A.roll?'roll':'walk';h.af=A.roll?CL(A.t/A.T,0,.99):(h.af+dt*4)%1;if(!A.roll){fxP('dashfire',h.x,h.y,{c:a.c,T:.3});for(const m of nearMobs(h.x,h.y,a.r))if(!A.hits.has(m)){A.hits.add(m);kHit(c,m,c.v('dmg'));snd('hit');}}
  if(A.t>=A.T||hyp(h.x-ox,h.y-oy)<A.v*dt*.2&&A.t>.08){h.act=null;if(a.trail){const o={x:A.x0,y:A.y0},L=dist(o,h),w=ang(o,h);for(let q=0;q<L;q+=1.2){const p=along(o,w,q);zone({from:'h',k:'ember0',x:p.x,y:p.y,r:.85,T:a.trail,tk:.5,n:R()*.3,hit:m=>{if((m.ffT||0)>G.t)return;m.ffT=G.t+.4;kHit(c,m,c.v('tick'),{sec:1});}});}}}}
