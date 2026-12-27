/* ===== 악몽의 바닥(디아블로 3식 대균열) — 만렙 뒤의 끝없는 단계 도전 =====
   마을의 「잠든 해」에서 단계를 골라 들어간다. 층마다 겉모습·방·적이 새로 섞이고, 적을 재워 게이지를 채우면
   악몽(수호자)이 나온다. 제한 시간 안에 재우면 다음 단계가 열린다. 던전 코드(g0)를 d_rift 라는 던전으로 빌려 쓴다. */
const RIFT={T:600,need:230,lv:70,maxOpen:3,
 hp:n=>Math.pow(1.13,n-1),dmg:n=>Math.pow(1.065,n-1),bossHp:2.2,
 xp:n=>PNEED(1)*.4*Math.pow(1.06,n-1),
 fall:k=>Math.min(30,10*k)};/* 쓰러질 때마다 잃는 시간 */
/* 이야기에서만 쓰는 것과 방 가운데 자리가 꼭 필요한 것은 뺀다 */
const RIFT_BOSS=W.bosses.map(b=>b.id).filter(id=>!['b_beodeul','b_doze','b_blacksun'].includes(id));
/* 겉모습: 던전 열넷 + 지역마다 하나 */
const RIFT_LOOK=Object.keys(DTONE).filter(k=>k!=='d_door');
for(const r of W.regions){DTONE[r.id]={c:r.palette,k:KIND[r.id],props:SCATTER[KIND[r.id]].map(q=>q[0])};RIFT_LOOK.push(r.id);}
DGN.d_rift={id:'d_rift',rift:1,name:'악몽의 바닥',floors:999,lv:[RIFT.lv,RIFT.lv],nightLv:null,mobs:[],boss:null,rooms:[6,8],entrance:{map:TOWN.t_lusen.map,x:TOWN.t_lusen.sv.rift,y:null}};
const riftOpen=()=>Math.max(1,S.rift.open|0);
const riftTime=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
function enterRift(n){n=CL(Math.floor(n)||1,1,riftOpen());if(S.lv<RIFT.lv)return;const t=TOWN[S.town]||TOWN.t_lusen;DGN.d_rift.entrance={map:t.map,x:t.sv.rift+1.6,y:null};S.rift.sel=n;S.rift.runs=(S.rift.runs||0)+1;saveNow();
  G.rift={n,t:0,pt:0,falls:0,st:'run',look:null,mt:0};G.lastDg=null;G.dg={id:'d_rift',seed:R.int(1,999999),fl:{},mods:[]};enterDungeon('d_rift',1);G.hero.hp=P.life;G.hero.mp=P.mana;}
/* 한 층: 겉모습 하나와 적 서너 갈래를 새로 뽑는다. 안 움직이는 것·부르는 것은 하나까지만 */
function riftFloor(){if(G.rift.sun)return {...DGN.d_rift,name:'꺼지지 않은 해',floors:1,rooms:[1,1],look:'d_tide'};const r=G.rift;let look=r.look;while(look===r.look)look=R.pick(RIFT_LOOK);r.look=look;const ids=[];for(let g=0;g<60&&ids.length<4;g++){const m=R.pick(W.mobs),odd=q=>q.spd<.4||q.ai==='summon'||q.ai==='buff'||q.ai==='sleeper';if(ids.includes(m.id)||odd(m)&&ids.some(k=>odd(MOB[k])))continue;ids.push(m.id);}
  return Object.assign({},DGN.d_rift,{look,mobs:ids,name:'꿈속의 '+(DGN[look]||REG[look]).name});}
function fillRift(){if(G.rift.sun){G.m.props=G.m.props.filter(p=>!p.act||p.act==='up');G.m.acts=null;return;}const m=G.m,ids=m.dgn.mobs;m.props=m.props.filter(p=>p.act!=='chest');m.acts=null;G.eliteMul=1.7;
  let sum=0;const put=(x,rank)=>{for(const q of spawnPack(ids,RIFT.lv,x,anyY(m,x),{rank})){q.rfp=[1,4,12,1.5][q.rank]*(q.rank===2?1:.5+.5*q.def.hp);sum+=q.rfp;}};
  m.rooms.forEach((r,i)=>{if(i===m.entry)return;const n=Math.max(2,Math.round(r.w/7.5));for(let k=0;k<n;k++)put(r.x+r.w*(k+R.range(.25,.75))/n,i===m.eliteRoom&&!k?2:null);});
  /* 방이 작거나 약한 적만 뽑힌 층은 모자란 만큼 더 채운다 */
  const rs=m.rooms.filter((r,i)=>i!==m.entry);for(let g=0;g<40&&sum<95;g++){const r=R.pick(rs);put(r.x+r.w*R.range(.15,.85),null);}}
/* 적을 만들 때 단계만큼 세게(f2 mkMob, f3 mkBoss 가 부른다) */
function riftScale(m){const n=G.rift.n;m.mhp*=RIFT.hp(n)*(m.boss?RIFT.bossHp:1);m.dk=RIFT.dmg(n);/* 생기에 견줘 빼앗아 채우는 것은 단계가 오르면 못 이길 벽이 되므로 줄인다 */m.lkM=.4/RIFT.hp(n);m.dmg*=m.dk;m.expM*=Math.pow(1.03,n-1);if(m.boss)m.rift=1;}
function riftKill(m){const r=G.rift;if(r.st!=='run'||!m.rfp)return;r.pt+=m.rfp;m.rfp=0;}
/* 안에서는 단추와 물약만. 장비는 악몽을 재우면 한꺼번에 나온다 */
function riftDrop(m){if(m.boss)return;const el=m.rank===1||m.rank===2;if(R()<(el?.8:.12))dropAt(m.x,m.y,{gold:Math.round(goldOf(m.lv)*(el?3:1)*(1+P.gold/100))});if(R()<(m.rank===2?1:el?.3:.07))dropAt(m.x,m.y,{it:mkPotion(R()<.6?'life':'mana',S.lv)});}
/* 수호자 */
function riftBoss(){const r=G.rift,h=G.hero,m=G.m;r.st='boss';for(const q of G.mobs)if(!q.dead){q.gone=true;spark(q.x,q.y,8,['#b9a4e8','#8f8b88'],5,2);}G.tele=[];G.shots=G.shots.filter(s=>s.from!=='e');G.zones=G.zones.filter(z=>z.from!=='e');
  const s=h.x+9>m.w-3?-1:h.x-9<3?1:h.face||1,x=CL(h.x+s*8,3,m.w-3),id=R.pick(RIFT_BOSS.filter(k=>k!==S.rift.last));S.rift.last=id;const b=mkBoss(id,RIFT.lv,x,gY(m,x),{name:'악몽 · '+BOSS[id].name});G.fx.push({k:'beam',x:b.x,y:b.y,c:'#b9a4e8',t:0,T:1.4});shake(6);startBoss(b);banner(b.name,'꿈의 주인이 깨어났다');}
function riftClear(b){const r=G.rift;if(!r||r.st!=='boss')return;if(r.sun)return sunClear(b);const n=r.n,ok=r.t<=RIFT.T,V=S.rift;r.st='done';r.ok=ok;const L=['악몽의 바닥 '+n+'단계를 '+riftTime(r.t)+' 만에 재웠다.'];
  if(ok){const left=1-r.t/RIFT.T;r.up=left>=.6?3:left>=.4?2:1;const nw=n>V.best;V.best=Math.max(V.best,n);const old=V.rec[n];if(!old||r.t<old)V.rec[n]=Math.round(r.t*10)/10;V.open=Math.max(riftOpen(),n+r.up);if(nw)L.push('최고 단계 기록이다!');if(r.up>1)L.push('시간이 많이 남아 '+r.up+'단계 위까지 열렸다.');}
  else L.push('시간이 지나 다음 단계는 열리지 않고 보상도 줄었다.');
  const xp=gainXp(RIFT.xp(n)*(ok?1:.4));L.push('경험치 +'+shortN(xp)+'.');riftLoot(b.x,b.y,n,ok);r.txt=L.join(' ');snd('level');banner(ok?'악몽의 바닥 '+n+'단계를 재웠다':'늦었지만 재웠다',riftTime(r.t)+(ok&&n===V.best?' · 최고 단계':''));log(L.join(' '));
  const x=b.x+(b.x+5>G.m.w-3?-4.5:4.5);addObj({x,y:gY(G.m,CL(x,2,G.m.w-2)),kind:'thedoor',label:'꿈에서 나가기',light:4,use:riftDoor});saveNow();}
function riftLoot(x,y,n,ok){const D=d=>dropAt(x+R.range(-1.5,1.5),y,d),il=Math.min(85,RIFT.lv+Math.floor(n/3)),k=ok?1:.4;const it=q=>{const i=genItem(il,q);D({it:i});if(i.q==='set'&&R()<.4){const s=genMercSet(il);if(s)D({it:s});}};
  if(ok){
   sunPart(2,.05);
   if(R()<Math.min(.45,.2+n*.005))D({rune:R.pick(dreamRunes)});
   if(n>=5&&((S.rift.gift||0)<5||R()<Math.min(.18,.05+n*.002)))D({it:fin(mkUnique(R.pick(dreamUniques),il))});
  }
  const c=Math.max(1,Math.round((3+Math.min(5,Math.floor(n/6)))*k)),mf=1+P.mf/600,u=Math.min(.3,.05+.007*n)*mf,s=Math.min(.3,.07+.008*n)*mf;for(let i=0;i<c;i++){const q=R();it(q<u?'unique':q<u+s?'set':'rare');}
  for(let i=0;i<4;i++)D({gold:Math.round(goldOf(70)*4*(1+.06*n)*k*(1+P.gold/100))});
  const m=(id,q)=>{q=Math.floor(q*k+R());if(q>0)D({mat:id,n:q});};m('whet',3+n*.2);m('shard',1+n*.08);m('old',2+n*.1);m('glow',.4+n*.03);m('bond',.25+n*.02);m('clay',.25+n*.01);
  for(let i=Math.floor((1+n*.05)*k+R());i>0;i--)D({scr:rollScroll(60)});for(let i=Math.floor((.4+n*.03)*k+R());i>0;i--)D({scr:R()<.15?'re':rollScroll(30)});if(R()<(.5+n*.01)*k)D({rune:rollRune(il)});if(R()<.6*k)D({gem:R.pick(['r','b','a','c'])+(R()<.35?2:1)});
  /* 다섯 단계마다 처음 한 번은 고유나 세트 하나를 꼭 준다(건너뛴 것도 챙겨 준다) */
  while(ok&&(S.rift.gift||0)+5<=S.rift.best){S.rift.gift=(S.rift.gift||0)+5;it(R()<.5?'unique':'set');toast(S.rift.gift+'단계 첫 보상이 나왔다');}}
function riftDoor(){if(G.rift?.sun)return sunExit();const r=G.rift;if(!r||r.st!=='done')return;const nx=Math.min(riftOpen(),r.ok?r.n+r.up:r.n),left=G.drops.some(d=>d.it&&isEq(d.it)&&dropShown(d));const go=n=>()=>fade(()=>enterRift(n)),O=[[nx===r.n?nx+'단계 다시 하기':nx+'단계로 이어서 가기',go(nx)]];if(nx!==r.n+1&&r.ok)O.push([(r.n+1)+'단계로 가기',go(r.n+1)]);O.push([josa(PLACE[S.town].name,'으로','로')+' 돌아가기',()=>fade(leaveDungeon)],['조금 더 있기',()=>{}]);
  talk([['지문',r.txt+(left?' 바닥에 아직 줍지 않은 장비가 있다.':'')]],null,O);}
/* 그만두기 */
function riftQuit(){if(G.rift?.sun)return sunExit();const r=G.rift;if(r&&r.st==='done'){riftDoor();return;}talk([['지문','지금 나가면 이번 도전은 없던 일이 된다.']],null,[['계속한다',()=>{}],['악몽의 바닥에서 나간다',()=>fade(leaveDungeon)]]);}
/* 쓰러짐: 돈은 잃지 않고 시간을 잃는다. 그 자리에서 다시 일어난다 */
function riftFall(){if(G.rift.sun){closeAll();return sunFall();}const r=G.rift;closeAll();if(r.st!=='done')r.falls++;const c=r.st==='done'?0:RIFT.fall(r.falls);setTimeout(()=>{if(!G.hero.dead||G.rift!==r)return;talk([['지문','꿈속에서 넘어졌다. 누가 등을 밀어 일으킨다.'+(c?' 남은 시간이 '+c+'초 줄어든다.':'')]],null,[['다시 일어나기',()=>{r.t+=c;riftRise();}],['악몽의 바닥에서 나간다',()=>fade(heroRise)]]);},900);}
function riftRise(){const h=G.hero;h.dead=false;h.st={};h.an='idle';h.act=null;h.inv=3;calc();h.hp=P.life;h.mp=P.mana;h.ash=0;G.tele=[];G.shots=G.shots.filter(s=>s.from!=='e');G.zones=G.zones.filter(z=>z.from!=='e'&&z.k!=='wave');if(G.merc&&G.merc.dead)mercRise(1);ring(h.x,h.y,3,'#ffd070',.6);}
function riftTick(dt){if(G.rift.sun){const s=G.rift;if(s.st==='wait'&&(s.delay-=dt)<=0){s.st='boss';sunSpawn();}return;}const r=G.rift,a=RIFT.T-r.t;if(r.st!=='done'){r.t+=dt;const b=RIFT.T-r.t;if(a>60&&b<=60)toast('1분 남았다');if(a>0&&b<=0){toast('시간이 다 됐다. 끝까지 하면 줄어든 보상은 받는다');snd('bell');}}
  if(r.st==='run'&&r.pt>=RIFT.need&&!G.hero.dead)riftBoss();if(G.merc&&G.merc.dead){r.mt+=dt;if(r.mt>20){r.mt=0;mercRise(.6);}}else r.mt=0;}
/* 층 사이: 악몽이 깨어나면 다른 층으로 갈 수 없다 */
function riftStairs(k){if(G.rift.sun){sunExit();return true;}const r=G.rift;if(r.st==='boss'){toast('악몽을 재우기 전에는 움직일 수 없다');snd('no');return true;}if(r.st==='done'||k==='up'&&G.m.floor===1){riftQuit();return true;}return false;}
/* 길잡이: 악몽 → 나가는 문 → 거의 비운 층이면 아래층 계단 */
function riftGuide(){const r=G.rift;if(r.st==='boss')return G.boss&&!G.boss.dead?{x:G.boss.x,y:G.boss.y}:null;if(r.st==='done'){const o=G.objs.find(o=>o.use===riftDoor);return o?{x:o.x,y:o.y}:null;}const n=G.mobs.filter(m=>!m.dead&&m.rfp).length;G.m.rn=Math.max(G.m.rn||0,n);if(n>G.m.rn*.2)return null;const d=G.m.props.find(p=>p.act==='down');return d?{x:d.x,y:d.y,lb:'아래층 '}:null;}
