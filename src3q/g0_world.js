/* ===== 세상 — 무리 놓기 · 사냥터 장치 · 던전 · 오가기 ===== */
const hero=()=>G.hero;
const isHalf=()=>areaPhase()!=='cough';
const lvTxt=L=>L[0]===L[1]?''+L[0]:L[0]+'–'+L[1];
const fLv=f=>{const L=isHalf()&&f.nightLv?f.nightLv:f.lv;return L.map(lvUp70);};
const fMobs=f=>isHalf()&&f.nightMobs&&f.nightLv?f.nightMobs:f.mobs;
const regionAt=(m,x,y)=>m.regIx[m.reg[Math.floor(y)*m.w+Math.floor(x)]||0];
function clearField(){for(const m of G.mobs)if(m.boss&&!m.rift&&!m.dead&&!m.clone&&m.hp>0&&m.hp<m.mhp)(G.bossHp=G.bossHp||{})[m.id]={hp:m.hp,t:G.t};G.mobs=[];G.shots=[];G.zones=[];G.tele=[];G.fx=[];G.drops=[];G.objs=[];G.walls=[];G.boss=null;G.hov=null;G.fld={};G.wild={};G.def=null;G.noSafe=false;LATER.length=0;G.dropMul=1;G.xpMul=1;G.goldMul=1;G.eliteMul=1;G.sightMul=1;if(G.m)for(let i=0;i<G.m.block.length;i++)if(G.m.block[i]===2)G.m.block[i]=0;if(G.hero){G.hero.carry=null;G.hero.st={};G.hero.lift=0;G.hero.lock=null;}}
function placeHero(x,y){if(!G.hero)G.hero=mkHero(x,y);const p=walkable(G.m,x,y)?{x,y}:nearFree(G.m,x,y,12)||{x,y};Object.assign(G.hero,{x:p.x,y:p.y,path:null,act:null,stag:0});G.allies=[G.hero];if(S.merc.cur){mkMerc();}G.cam={x:p.x,y:p.y};G.inp.hold=null;G.tgt=null;}
function keepRun(){const d=G.dg;if(!d||!G.m||G.m.kind!=='dungeon'||d.id==='d_door'||G.rift)return;if(d.done){G.lastDg=null;return;}const f=d.fl[G.m.floor];if(f)f.mobs=G.mobs.filter(m=>!m.dead&&!m.mom);G.lastDg={run:d,id:d.id,at:G.t};}
function enterWorld(key,x,y){keepRun();if(G.rift?.sun)G.hero.sunder=0;G.rift=null;clearField();G.m=getMap(key);G.dg=null;placeHero(x,y);G.fires=G.m.props.filter(p=>p.kind==='fire');refreshNpcs();refreshObjs();areaTick(true);reveal();G.dirty=true;bakeAll();playArea();}
/* 던전 */
const DMODS=[['어둠',{sight:1},'더 어둡다'],['많은 정예',{elite:2.2},'정예가 많다'],['두꺼운 재',{hp:1.4},'적의 생명력 +40%'],['매운 손',{dmg:1.25},'적의 피해 +25%'],['빠른 발',{spd:1.25},'적이 빠르다'],['찬물',{cold:1},'가끔 언 몸이 된다'],['숨은 불씨',{mana:1},'마나 회복이 더디다'],['꽉 찬 방',{cnt:1.5},'적이 많다']];
function dgOpen(id){if(id==='d_door')return !!S.q.m305;for(const q of W.mainQuests)if(q.unlock&&q.unlock.includes(id))return !!S.q[q.id];return true;}
const dgLv=d=>{if(d.rift)return d.lv;const L=isHalf()&&d.nightLv?d.nightLv:d.lv;return L.map(lvUp70);};
function enterDungeon(id,floor,from){const d=DGN[id];floor=floor||1;const LD=G.lastDg;if(!G.dg&&LD&&LD.id===id&&G.t-LD.at<1800&&floor===1&&!from){/* 쓰러졌거나 잠깐 나온 던전은 내려간 층부터 잇는다 */G.dg=LD.run;G.lastDg=null;floor=Math.max(...Object.keys(G.dg.fl).map(Number));toast('지난번에 내려간 '+floor+'층부터 잇는다');}if(!G.dg||G.dg.id!==id){G.dg={id,seed:R.int(1,9999),fl:{},mods:[]};const n=id==='d_bottom'?2:questDone('m310')&&id!=='d_door'?1:0;while(G.dg.mods.length<n){const k=R.pick(DMODS);if(!G.dg.mods.includes(k))G.dg.mods.push(k);}if(n)toast('이번 특성: '+G.dg.mods.map(m=>m[0]+'('+m[2]+')').join(' · '));}
  const dg=G.dg;if(G.m&&G.m.kind==='dungeon'&&dg.fl[G.m.floor])dg.fl[G.m.floor].mobs=G.mobs.filter(m=>!m.dead&&!m.mom);const keep=dg.fl[floor];clearField();dg.floor=floor;if(!keep){dg.fl[floor]={m:buildDungeon(d.rift?riftFloor():d,floor,dg.seed)};}
  G.m=dg.fl[floor].m;const st=from==='down'&&G.m.bossAt?{x:G.m.bossAt.x,y:G.m.bossAt.y+1.5}:G.m.start;const M=Object.assign({},...dg.mods.map(q=>q[1]));dg.M=M;if(M.elite)G.eliteMul=M.elite;G.dropMul=1+.2*dg.mods.length;placeHero(st.x,st.y);G.fires=[];refreshNpcs();
  if(keep){G.mobs=keep.mobs||[];for(const m of G.mobs){m.ag=false;m.act=null;}}else if(G.rift)fillRift();else fillDungeon(d,floor,M);
  refreshObjs();areaTick(true);G.dirty=true;bakeAll();playArea();banner(G.m.name,G.rift?.sun?'봉인된 제단':G.rift?'악몽의 바닥 '+G.rift.n+'단계 · '+floor+'층':'적 Lv '+lvTxt(dgLv(d)));}
function fillDungeon(d,floor,M){const L=dgLv(d),lv=Math.round(L[0]+(L[1]-L[0])*(floor-1)/Math.max(1,d.floors-1)),ids=isHalf()&&d.nightMobs?d.nightMobs:d.mobs,m=G.m;if(d.id==='d_door')return;
  const want=wantMobs(d.id);m.rooms.forEach((r,i)=>{if(i===m.entry)return;const last=floor===d.floors&&i===0;const C={x:r.x+r.w/2,y:r.y+r.h/2};if(last)return;const n=Math.max(1,Math.round(r.w*r.h/75*(M.cnt||1)));for(let k=0;k<n;k++){const x=C.x+R.range(-r.w/3,r.w/3),y=C.y+R.range(-r.h/3,r.h/3);if(hyp(x-m.start.x,y-m.start.y)<7)continue;spawnPack(want.length&&R()<.6?want:ids,lv,x,y,{rank:i===m.eliteRoom&&!k?2:null});}});
  for(const q of G.mobs){if(M.hp){q.mhp*=M.hp;q.hp=q.mhp;}if(M.dmg)q.dmg*=M.dmg;if(M.spd)q.spd*=M.spd;}
  if(floor===d.floors)mkBoss(d.boss,Math.max(BOSS[d.boss].lv,L[1]),m.bossAt.x,m.bossAt.y);}
function leaveDungeon(){const d=G.dg?DGN[G.dg.id]:G.m.dgn;const e=d.id==='d_door'?{map:TOWN.t_lusen.map,x:TOWN.t_lusen.x+2,y:TOWN.t_lusen.y+3}:d.entrance;enterWorld(e.map,e.x+.5,e.y+2.8);}
function useStairs(k){if(G.rift&&riftStairs(k))return;if(k==='down')enterDungeon(G.dg.id,G.m.floor+1);else if(G.m.floor>1)enterDungeon(G.dg.id,G.m.floor-1,'down');else leaveDungeon();}
/* 오가기 */
function travelTo(id){const p=PLACE[id];if(!p)return;fade(()=>{enterWorld(p.map,p.x+.5,p.y+2.4);if(TOWN[id])S.town=id;saveNow();banner(p.name,p.desc);});snd('boat');}
function travelHome(){const h=G.hero;const bk={map:G.m.kind==='world'?G.m.key:null,x:h.x,y:h.y,dg:G.dg?{id:G.dg.id,floor:G.m.floor}:null};fade(()=>{const dg=G.dg;if(dg&&G.m.kind==='dungeon')dg.fl[G.m.floor].mobs=G.mobs.filter(m=>!m.dead&&!m.mom);const t=PLACE[S.town];enterWorld(t.map,t.x+1.5,t.y+2.5);G.back=Object.assign(bk,{run:dg});refreshObjs();banner(t.name,'돌아왔다');});}
function goBack(){const b=G.back;if(!b)return;G.back=null;fade(()=>{if(b.dg){G.dg=b.run;G.m=null;enterDungeon(b.dg.id,b.dg.floor);}else enterWorld(b.map,b.x,b.y);});}
/* ===== 동적으로 놓이는 것(누를 수 있는 것) ===== */
function addObj(o){const p=nearFree(G.m,o.x,o.y,5);if(p&&!o.exact){o.x=p.x;o.y=p.y;}const q=Object.assign({kind:'urn',v:0,label:'',hold:0},o);G.objs.push(q);return q;}
function chestAt(x,y,lv,o){return addObj(Object.assign({x,y,kind:'chest',label:'상자',light:1.6,use:q=>{q.gone=true;snd('chest');G.fx.push({k:'beam',x:q.x,y:q.y,c:'#ffe9b8',t:0,T:.8});loot(q.x,q.y,lv,'chest');if(o&&o.big){loot(q.x,q.y,lv,'chest');dropAt(q.x,q.y,{it:genItem(lv,'rare')});}}},o||{}));}
/* 사냥터 장치 */
const inField=(f,p,e)=>hyp(p.x-f.x,p.y-f.y)<f.r+(e||0);
const GPT={/* 점을 누르는 것: 개수, 그림, 이름, 누르는 시간, 하나마다, 다 하면 */
 push:{k:'saltpillar',l:'밀어 넘기기',h:.6,each:(F,o)=>{shake(4);snd('boom');G.fx.push({k:'boom',x:o.x,y:o.y,r:3.6,c:'#d8cfbd',t:0,T:.4});for(const m of nearMobs(o.x,o.y,3.8)){hurtMob(m,MH(m.lv)*(m.rank>1?1.5:2),'phys',{src:'h'});stun(m,2);}}},
 lamps:{k:'lamp',l:'등 켜기',h:.5,time:60,each:(F,o)=>{o.light=4;},done:F=>{toast('숲이 환해졌다. 희귀한 무리가 나온다');spawnPack(fMobs(F.f),fLv(F.f)[1],F.f.x,F.f.y,{rank:2});gChest(F);}},
 sweep:{k:'nameslab',l:'재 쓸기',h:.5,done:F=>{spawnPack(fMobs(F.f),fLv(F.f)[1],F.f.x,F.f.y,{rank:2});gChest(F);}},
 trace:{k:'sunpiece',l:'홈 잇기',h:.5,done:F=>gChest(F)},
 climb:{k:'crate',l:'한 단 오르기',h:.6,each:F=>{F.mul=(F.mul||1)+.1;spawnPack(fMobs(F.f),fLv(F.f)[1],F.f.x+R.range(-4,4),F.f.y+R.range(-4,4),{rank:R()<.45?1:0});toast('여기서 나오는 것 +'+Math.round((F.mul-1)*100)+'%');},done:F=>gChest(F,1)},
 stack:{k:'shrine',l:'더 걸기',h:.7,each:F=>{F.mul=(F.mul||1)+.25;F.pow=(F.pow||0)+1;for(const m of G.mobs)if(!m.dead&&inField(F.f,m,3)){m.dmg*=1.1;m.mhp*=1.2;m.hp=m.mhp;}spawnPack(fMobs(F.f),fLv(F.f)[1]+F.pow,F.f.x+R.range(-4,4),F.f.y+R.range(-4,4),{rank:F.pow>2?2:1});toast('적이 강해졌다 · 나오는 것 +'+Math.round((F.mul-1)*100)+'%');},done:F=>gChest(F,1)},
 carry:{k:'heatstone',l:'들기',h:.3,carry:'lampdead',done:F=>{if(F.f.gimmick.n[0]<5){buff('warmed',600,{resC:20});toast('10분 동안 추위 저항 +20%');gChest(F);}else gChest(F,1);}},
 answer:{k:'standbone',l:'손바닥 대기',h:1,done:F=>{hero().kimm=G.t+600;toast('10분 동안 밀쳐지지도, 어질하지도 않는다');gChest(F);}},
 match:{k:'handwall',l:'손 대어 보기',h:.8,one:1,each:(F,o)=>{if(o.i===F.key){buff('hand',600,{allP:10,cdr:5});toast('꼭 맞았다. 10분 동안 피해 +10%, 재사용 대기시간 −5%');gChest(F);F.fin=true;}else toast('조금 크다');}},
 knock:{k:'wallbit',l:'두 번 두드리기',h:.7,each:(F,o)=>{snd('knock');later(.9,()=>{const q=R();if(q<.35)chestAt(o.x,o.y+1,fLv(F.f)[1]);else if(q<.72)spawnPack(fMobs(F.f),fLv(F.f)[1],o.x,o.y+1,{rank:R()<.4?2:1});else toast('빈 방이다');});}},
 dig:{k:'ashmound',l:'파 보기',h:.9,each:(F,o)=>{const L=fLv(F.f)[1];if(R()<.125){dropAt(o.x,o.y,{it:genItem(L,'set')});toast('옛 그릇 조각이다');}else if(R()<.5)loot(o.x,o.y,L,'box');else spawnPack(fMobs(F.f),L,o.x,o.y,{n:2,rank:0});}},
 bell:{k:'anvil',l:'종 치기',h:.6,each:F=>{snd('bell');ring(F.f.x,F.f.y,8,'#a9dcf5',.8);F.xp=20;toast('20초 동안 경험치 +60%. 몰려온다');for(let i=0;i<3;i++)later(i*4,()=>{for(const m of spawnPack(fMobs(F.f),fLv(F.f)[1],F.f.x+R.range(-5,5),F.f.y+R.range(-5,5),{}))m.ag=true;});}},
 guard:{k:'fire',l:'불씨 놓고 지키기',h:.8,each:(F,o)=>holdStart(F,o)},
 reflect:{k:'lens',l:'돌리기',h:.6,done:F=>{for(const m of G.mobs)if(!m.dead&&inField(F.f,m,3)){m.vuln=1.6;m.vulnT=20;m.refl=0;}toast('빛이 한데 모였다. 20초 동안 피해 +60%');gChest(F);}},
 quiet:{k:'shoes',l:'짝 맞추기',h:.4,each:F=>{for(const m of nearMobs(hero().x,hero().y,6))sleepCC(m,4);},done:F=>gChest(F)},
 names2:{k:'seedpod',l:'이름 읽기',h:.6,done:F=>{toast('씨앗들이 편을 든다 (60초 피해 +20%)');buff('seed',60,{allP:20});for(const m of G.mobs)if(!m.dead&&inField(F.f,m,3))sleepCC(m,4);}},
 shardbreak:{k:'sunpiece',l:'깨뜨리기',h:.5,each:(F,o)=>{shake(4);snd('boom');for(const m of nearMobs(o.x,o.y,4))hurtMob(m,MH(m.lv)*1.2,'phys',{src:'h'});for(const m of spawnPack(fMobs(F.f),fLv(F.f)[0],o.x,o.y,{rank:0})){m.hp*=.5;m.st.stun=1.5;}},done:F=>gChest(F)}};
const gType=f=>f.id==='f_seed'?'names2':f.id==='f_shard'?'shardbreak':f.gimmick.type;
function gChest(F,big){const f=F.f;F.fin=true;snd('quest');chestAt(f.x,f.y+1,fLv(f)[1],{big});}
function gimInit(F){const f=F.f,ty=gType(f),D=GPT[ty];F.ty=ty;F.pts=[];F.n=0;F.key=R.int(0,5);if(F.fin)return;if(D){const n=f.gimmick.type==='guard'||ty==='bell'?1:ty==='stack'||ty==='climb'?f.gimmick.n[0]:Math.min(12,f.gimmick.n[0]||4);const S1=ty==='stack'||ty==='bell'||ty==='guard';const cnt=S1?1:n;F.need=n;const off=R()*TAU;
    for(let i=0;i<cnt;i++){const a=off+i/cnt*TAU,d=S1?0:f.r*(.45+(i%2)*.3);F.pts.push(addObj({x:f.x+Math.cos(a)*d,y:f.y+Math.sin(a)*d,kind:D.k,v:i%4,label:D.l,hold:D.h,F,i,gim:1,use:o=>gimUse(F,D,o)}));}
    if(D.carry)for(let i=0;i<cnt;i++){const a=off+.5+i/cnt*TAU;addObj({x:f.x+Math.cos(a)*f.r*.3,y:f.y+Math.sin(a)*f.r*.3,kind:'lampdead',label:'화덕에 넣기',hold:.4,F,i,gim:1,slot:1,vis:()=>hero().carry===F,use:o=>{hero().carry=null;o.gone=true;o.light=3;F.n++;snd('fire');G.objs.push({x:o.x,y:o.y,kind:'fire',light:3.5,label:''});toast(F.n+' / '+F.need);if(F.n>=F.need){D.done(F);F.fin=true;}}});}}
  if(ty==='tide'){F.cyc=0;F.on=false;}if(ty==='names'){F.glyph=0;}if(ty==='shadow'){F.sx=f.x-8;F.sy=f.y;}}
function gimUse(F,D,o){if(F.fin&&!D.one)return;if(D.carry){if(hero().carry){toast('이미 하나 들고 있다');return;}hero().carry=F;o.gone=true;toast('무겁다. 화덕까지 옮기자');return;}
  if(D.time){if(!F.t0||G.t-F.t0>D.time){F.t0=G.t;F.n=0;for(const p of F.pts)if(p!==o){p.gone=false;p.light=0;if(!G.objs.includes(p))G.objs.push(p);}}}
  F.n++;snd('light');if(F.ty==='stack'){if(F.n>=F.need)o.gone=true;}else if(D.time){o.used=true;o.label='';}else o.gone=true;if(D.each)D.each(F,o);if(!D.one&&F.need>1&&!D.each)toast(o.label?D.l+' '+F.n+' / '+F.need:F.n+' / '+F.need);if(F.n>=F.need&&!F.fin){if(D.done)D.done(F);F.fin=true;}}
/* 지키기(공용) */
function holdStart(F,o){const f=F.f;startDefend({x:o.x,y:o.y,n:f.gimmick.n[0],mobs:fMobs(f),lv:fLv(f)[1],name:'불',on:ok=>{if(ok){gChest(F,1);}else{F.fin=true;toast('불이 꺼졌다. 다음에 다시');}}});}
function startDefend(o){if(G.def)return;const p=nearFree(G.m,o.x,o.y,4)||o;const a={kind:'fire',x:p.x,y:p.y,r:.5,hp:60+PSTD(o.lv)*(o.q?7:4),look:1};a.mhp=a.hp;a.onDead=()=>endDefend(false);G.allies.push(a);G.mobs=G.mobs.filter(m=>m.boss||m.dead||m.rank===4||hyp(m.x-p.x,m.y-p.y)>17);G.def=Object.assign({t:0,a,wv:1.5,x:p.x,y:p.y},o);if(inSafe(p.x,p.y)){G.defSafe=G.m.safe;G.m.safe=G.m.safe.filter(s=>hyp(s.x-p.x,s.y-p.y)>=s.r);}banner(o.name+'을(를) 지킨다'.replace('을(를)',josa(o.name,'을','를').slice(o.name.length)),o.n+'초');}
const PSTD=L=>80+14*L+.1*L*L;
function endDefend(ok){const D=G.def;if(!D)return;G.def=null;D.a.dead=true;if(G.defSafe){G.m.safe=G.defSafe;G.defSafe=null;}for(const m of G.mobs)if(m.defm&&!m.dead){m.noloot=true;later(R(),()=>{if(!m.dead)sleepMob(m,'e');});}if(ok){snd('quest');banner('지켜 냈다','');}else{banner('불이 꺼졌다','다시 할 수 있다');}D.on(ok);}
function updDefend(dt){const D=G.def;if(!D)return;const h=G.hero;D.t+=dt;if(h.dead){endDefend(false);return;}if(dist(h,D.a)<6)D.a.hp=Math.min(D.a.mhp,D.a.hp+D.a.mhp*.012*dt);/* 곁에 있으면 불이 살아난다 */if(dist(h,D.a)>14){D.far=(D.far||0)+dt;if(D.far>8){endDefend(false);return;}}else D.far=0;
  D.wv-=dt;if(D.wv<=0&&D.t<D.n-4){D.wv=D.mode==='hide'||D.mode==='sit'?8:6.5;const n=G.mobs.filter(m=>m.defm&&!m.dead).length;if(n<14){const a=R()*TAU;for(const m of spawnPack(D.mobs,D.lv,D.x+Math.cos(a)*7.5,D.y+Math.sin(a)*7.5,{rank:!D.q&&R()<.12?1:0,n:3})){m.ag=true;m.defm=1;m.spawnT=.5;if(m.hid)m.hid=false;m.xp*=.6;}}}
  if(D.mode==='hide'){D.hd=(D.hd||0)+dt;if(D.hd>10){D.hd=0;text(h.x,h.y,'언덕이 지나간다. 가만히!','#ffe27a',1);later(1.8,()=>{if(G.def===D&&h.stillT<.6)hurtHero(MD(D.lv)*3,'phys',null,{big:1});});}}
  if(D.mode==='sit'){D.ht=(D.ht||0)+dt;if(D.ht>1){D.ht=0;hurtHero(MD(D.lv)*.18*(h.ash>40?.4:1),'fire',null,{dot:1});}}
  if(D.t>=D.n)endDefend(true);}
function updRunner(m,dt){const h=G.hero;if(!m.ag){m.an='idle';if(dist(m,h)<6){m.ag=true;m.rt=20;text(m.x,m.y,'짐꾸러미다! 잡아라','#ffe27a',1);}return;}m.rt-=dt;if(m.rt<=0){m.gone=true;toast('짐꾸러미를 놓쳤다');return;}const a=ang(h,m)+Math.sin(G.t*1.7+m.y)*.7;const sp=dist(m,h)<9?P.ms*.93:2.5;if(!step(m,Math.cos(a),Math.sin(a),dt,sp)){const b=a+(R()<.5?1.3:-1.3);step(m,Math.cos(b),Math.sin(b),dt,sp);}m.a=a;}
/* 매 순간 */
function gimTick(F,dt){const f=F.f,h=G.hero,inn=inField(f,h),ty=F.ty,n=f.gimmick.n||[];if(F.xp>0)F.xp-=dt;
  if(ty==='tide'){F.cyc+=dt;const on=F.cyc%(n[0]+n[1])>n[0]*.35;if(on!==F.on){F.on=on;if(inn)toast(f.id==='f_tar'?(on?'물이 들어와 유리가 식는다. 유리 갈래 피해 두 배':'다시 뜨거워진다'):(on?'물이 빠졌다. 웅덩이가 드러났다':'물이 다시 찬다'));if(f.id==='f_tar'){for(const m of G.mobs)if(inField(f,m,3)&&/glass|slag/.test(m.id)){m.vuln=on?2:0;m.vulnT=on?n[1]:0;}}else if(on&&(F.ch||0)<3){for(let i=0;i<3&&F.ch!==3;i++){const a=i/3*TAU+.6;const c=chestAt(f.x+Math.cos(a)*f.r*.6,f.y+Math.sin(a)*f.r*.6,fLv(f)[1],{label:'게 웅덩이'});c.tide=F;}F.ch=3;}else if(!on)for(const o of G.objs)if(o.tide===F)o.gone=true;}}
  if(!inn)return;
  if(ty==='wind'){F.w=(F.w||0)+dt;if(F.w>n[0]){F.w=0;F.dir=(F.dir||0)+1;text(h.x,h.y,'기운다','#cfc7c4');}G.windA=(F.dir||0)%2?-.6:2.5;G.windOn=.2;}
  if(ty==='dark'){G.sightMul=.7;G.gloom=.3;}
  if(ty==='shadow'){F.sx+=dt*1.1;if(F.sx>f.x+f.r+3)F.sx=f.x-f.r-3;F.sy=f.y+Math.sin(G.t*.2)*3;F.ra=(F.ra||0)+dt;const ins=hyp(h.x-F.sx,h.y-F.sy)<3.2;if(F.ra>2.6&&!h.dead){F.ra=0;if(!ins)tele('circle',h.x+R.range(-1,1),h.y+R.range(-1,1),{r:1.2,T:1,dmg:MD(fLv(f)[0])*.9,ty:'ash'});}G.shadowAt={x:F.sx,y:F.sy,r:3.2,t:.2};}
  if(ty==='hide'){F.hd=(F.hd||0)+dt;if(F.hd>18){F.hd=0;text(h.x,h.y,'언덕이 지나간다. 가만히!','#ffe27a',1);shake(3);snd('roar');later(2,()=>{if(!inField(f,G.hero))return;if(G.hero.stillT<.7)hurtHero(MD(fLv(f)[1])*2.6,'phys',null,{big:1});else{toast('등에서 보따리가 떨어졌다');loot(G.hero.x+1,G.hero.y,fLv(f)[1],'chest');}});}}
  if(ty==='slide'){if(h.an==='walk'){F.mv=Math.min(1,(F.mv||0)+dt);F.va=[h.mvx,h.mvy];}else if(F.mv>.35&&F.va&&!h.act){F.mv-=dt*2;moveBody(G.m,h,F.va[0]*4*dt,F.va[1]*4*dt);if(nearMobs(h.x,h.y,1.2).length&&!(h.slideT>0)){h.slideT=3;text(h.x,h.y,'미끄러져 치기','#bfeef6');}}}
  if(ty==='sleepers'||ty==='stealth'){if(!F.fin&&!F.arm){F.arm=1;const a=ang(h,f);const c=chestAt(f.x+Math.cos(a)*f.r*.8,f.y+Math.sin(a)*f.r*.8,fLv(f)[1],{big:1,label:'조용한 상자'});F.c=c;const u=c.use;c.use=o=>{const w=G.mobs.some(m=>!m.dead&&m.ag&&inField(f,m,2));if(w){toast('깨어 있는 것이 있으면 열리지 않는다');return;}u(o);F.fin=true;};}}
  if(ty==='gaze'){const n=G.mobs.filter(m=>!m.dead&&m.ag&&dist(m,h)<9&&angD(h.a,ang(h,m))>1.6).length;F.mul=n>=3?2:1;}
  if(ty==='order'&&!F.od){const s=G.mobs.find(m=>!m.dead&&m.id==='turn_singer'&&inField(f,m,3));if(s)F.sing=s;}
  if(ty==='runner'&&!F.rn){F.rn=1;const m=spawnMob('drifting_oar',fLv(f)[1],f.x+R.range(-3,3),f.y+R.range(-3,3),0,{runner:1,name:'짐꾸러미',noloot:true,ai:'melee'});if(m){m.mhp*=2.5;m.hp=m.mhp;m.runR=F;}}
  if(ty==='names'&&!F.gl){F.gl=1;const L=G.mobs.filter(m=>!m.dead&&inField(f,m,3)&&!m.glyph);for(let i=0;i<Math.min(n[0],L.length);i++)L[i].glyph=1+i;F.gn=0;F.need=Math.min(n[0],L.length);}}
function fieldSpeed(h){let k=1;if(G.windOn>0&&(h.mvx||h.mvy)){const c=Math.cos(G.windA)*h.mvx+Math.sin(G.windA)*h.mvy;k*=1+c*.3;}return k;}
function fieldKill(m){const F=G.curF;if(m.runner){for(let i=0;i<6;i++)dropAt(m.x,m.y,{gold:Math.round(goldOf(m.lv)*1.8)});loot(m.x,m.y,m.lv,1);snd('quest');return;}if(!F||!inField(F.f,m,3))return;
  if(m.glyph){if(m.glyph===(F.gn||0)+1){F.gn++;text(m.x,m.y,'무늬 '+F.gn+' / '+F.need,'#ffe9b8',1);if(F.gn>=F.need)gChest(F,1);}else if(F.gn){F.gn=0;toast('짝이 어긋났다');}}
  if(F.sing===m){F.od=1;for(const q of nearMobs(m.x,m.y,9)){q.st.stun=5;}toast('노래가 「잘 자」로 바뀌었다');}
  if(F.ty==='rhythm'){F.rh=(F.rh||0)+1;if(F.rh%4===0){text(m.x,m.y,'넷!','#ffb050',1);ring(m.x,m.y,4,'#ffb050');for(const q of nearMobs(m.x,m.y,4))if(q!==m)later(.1,()=>{if(!q.dead)hurtMob(q,MH(q.lv)*.5,'phys',{src:'h'});});}}}
function fieldChain(m){const F=G.curF;if(!F||F.ty!=='chain')return;if(G.t-(F.ct||-9)<1.2)F.cn=(F.cn||0)+1;else F.cn=1;F.ct=G.t;if(F.cn>1){text(m.x,m.y,'연쇄 '+F.cn,'#ff9a48',1);G.goldMul=1+Math.min(3,F.cn-1)*.5;dropAt(m.x,m.y,{gold:Math.round(goldOf(m.lv)*G.goldMul)});G.goldMul=1;if(F.f.id==='f_half'&&F.cn>=9&&!F.fin)gChest(F);}}
/* ===== 무리 놓기 ===== */
const wantMobs=mk=>{const L=[];for(const [q,o,i] of actObjs()){if(!o.at)continue;const same=mk&&typeof mk==='string'?o.at.map===mk:false;if(same){if(o.type==='kill')L.push(o.target);if(o.type==='collect'&&o.from)L.push(...o.from);}}return [...new Set(L)].filter(x=>MOB[x]);};
function wantIn(f){const L=[];let lv=null;for(const [q,o] of actObjs()){if(!o.at||o.at.map!==(f.map||REG[f.region].map)||hyp(o.at.x-f.x,o.at.y-f.y)>f.r+4)continue;if(o.type==='kill')L.push(o.target);if(o.type==='collect'&&o.from)L.push(...o.from);if(o.spawnLv)lv=o.spawnLv;}return {L:[...new Set(L)].filter(x=>MOB[x]),lv:Array.isArray(lv)?lv:lv?[lv,lv+1]:null};}
function fillField(F){const f=F.f,w=wantIn(f),L=w.lv?w.lv:fLv(f),ids=fMobs(f);let n=0;const max=Math.round(f.count*1.25);for(let g=0;g<14&&n<max;g++){const a=R()*TAU,d=Math.sqrt(R())*f.r;const x=f.x+Math.cos(a)*d,y=f.y+Math.sin(a)*d;if(dist(G.hero,{x,y})<7&&!F.first)continue;const use=w.L.length&&(g<2||R()<.55)?w.L:ids;const out=spawnPack(use,R.int(L[0],L[1]),x,y,{src:F});n+=out.length;}
  const nm=W.named.find(q=>q.field===f.id);S.nm=S.nm||{};if(nm&&(S.nm[nm.id]||-1e9)+nm.respawnMin*60<S.time&&S.lv>=L[0]-4&&!G.mobs.some(m=>m.nm===nm.id)){const o=spawnPack([nm.mob],L[1],f.x+R.range(-3,3),f.y+R.range(-3,3),{rank:4,name:nm.name,src:F});if(o[0])o[0].nm=nm.id;}
  const b=S.bounty.find(q=>q.on&&q.type==='elite'&&q.field===f.id&&!q.ok);if(b&&!G.mobs.some(m=>m.bt)){const o=spawnPack([b.mob],L[1],f.x+R.range(-3,3),f.y+R.range(-3,3),{rank:4,name:'이름 붙은 '+MOB[b.mob].name,src:F});if(o[0])o[0].bt=b.id;}
  F.at=G.t;}
function updSpawns(dt){const h=G.hero,m=G.m;G.noSafe=!!(G.boss&&!G.boss.dead&&!h.dead&&dist(G.boss,h)<16);/* 우두머리와 싸우는 동안은 마을 안도 쉬는 곳이 아니다 */if(m.kind!=='world'){if(m.dgn.id==='d_door'&&!G.mobs.some(q=>q.id==='b_doze')&&actObjs().some(([q,o])=>o.type==='boss'&&o.target==='b_doze'))mkBoss('b_doze',56,14.5,14.5);return;}G.curF=null;
  for(const f of W.fields){const mp=f.map||REG[f.region].map;if(mp!==m.key)continue;const d=hyp(f.x-h.x,f.y-h.y);let F=G.fld[f.id];if(d<f.r+17){if(!F){F=G.fld[f.id]={f,first:1};const old=(G.fdone||{})[f.id];if(old&&G.t-old<480)F.fin=true;fillField(F);gimInit(F);F.first=0;}
      const al=G.mobs.filter(q=>q.src===F&&!q.dead).length;if(!G.boss&&!G.def&&al<f.count*.45&&G.t-F.at>(d<f.r?16:8)){const L=fLv(f);const w=wantIn(f);const a=R()*TAU,x=f.x+Math.cos(a)*f.r*.8,y=f.y+Math.sin(a)*f.r*.8;F.at=G.t;if(hyp(x-h.x,y-h.y)>6.5)for(const q of spawnPack(w.L.length&&R()<.6?w.L:fMobs(f),R.int(...(w.lv?w.lv:L)),x,y,{src:F}))q.spawnT=.5;}
      if(d<f.r+1){G.curF=F;if(!F.hi){F.hi=1;hintField(F);}}gimTick(F,dt);if(F.fin&&!F.fa){F.fa=1;(G.fdone=G.fdone||{})[f.id]=G.t;}}
    else if(F&&d>f.r+34){G.mobs=G.mobs.filter(q=>q.src!==F);G.objs=G.objs.filter(o=>o.F!==F);if(hero().carry===F)hero().carry=null;delete G.fld[f.id];}}
  if(G.windOn>0)G.windOn-=dt;G.dropMul=G.curF&&G.curF.mul||1;G.xpMul=G.curF&&G.curF.xp>0?1.6:1;if(!G.curF||G.curF.ty!=='dark'){G.sightMul=1;G.gloom=0;}
  /* 사냥터 밖의 들판: 드문드문 */
  const C=20,cx=Math.floor(h.x/C),cy=Math.floor(h.y/C);for(let yy=-2;yy<=2;yy++)for(let xx=-2;xx<=2;xx++){const X=cx+xx,Y=cy+yy,k=X+','+Y;if(G.wild[k])continue;const x=X*C+C/2+R.range(-6,6),y=Y*C+C/2+R.range(-6,6);if(x<3||y<3||x>=m.w-3||y>=m.h-3||hyp(x-h.x,y-h.y)<17)continue;G.wild[k]={t:G.t};if(R()<.42||!walkable(m,x,y))continue;const r=regionAt(m,x,y);if(!r)continue;if(m.safe.some(s=>hyp(s.x-x,s.y-y)<s.r+(TOWN[s.id]?17:9))||W.fields.some(f=>(f.map||REG[f.region].map)===m.key&&hyp(f.x-x,f.y-y)<f.r+5))continue;
      const fs=W.fields.filter(f=>f.region===r.id);if(!fs.length)continue;const f=fs.sort((a,b)=>hyp(a.x-x,a.y-y)-hyp(b.x-x,b.y-y))[0],L=fLv(f);spawnPack(fMobs(f),L[0],x,y,{src:k});if(R()<.12)chestAt(x+1,y,L[0]);else if(R()<.25)for(let i=0;i<2;i++)addObj({x:x+R.range(-2,2),y:y+R.range(-2,2),kind:'urn',v:i,label:'항아리',use:o=>breakUrn(o,L[0])});}
  for(const k in G.wild){const [X,Y]=k.split(',').map(Number);if(Math.abs(X-cx)>3||Math.abs(Y-cy)>3||G.t-G.wild[k].t>420&&(Math.abs(X-cx)>1||Math.abs(Y-cy)>1)){G.mobs=G.mobs.filter(q=>q.src!==k);delete G.wild[k];}}
  /* 들판의 큰 사윔 · 이야기 우두머리 */
  for(const b of W.bosses){if(!b.at||b.at.map!==m.key||G.mobs.some(q=>q.id===b.id))continue;const d=hyp(b.at.x-h.x,b.at.y-h.y);if(d>20)continue;if(b.kind==='world'){if(S.time-((S.bossT||{})[b.id]||-1e9)<1200||S.lv<b.lv-5||G.def||actObjs().some(([q,o])=>o.at&&o.at.map===m.key&&hyp(o.at.x-b.at.x,o.at.y-b.at.y)<16))continue;mkBoss(b.id,lvUp70(b.lv),b.at.x,b.at.y);}
    else if(actObjs().some(([q,o])=>o.type==='boss'&&o.target===b.id))mkBoss(b.id,b.lv,b.at.x,b.at.y);}}
function breakUrn(o,lv){o.gone=true;snd('pop');spark(o.x,o.y,8,['#b5653f','#8a5a42'],8,2);loot(o.x,o.y,lv,'box');}
function hintField(F){const f=F.f,L=fLv(f);banner(f.name,'적 Lv '+lvTxt(L)+(F.fin?'':' · '+f.gimmick.text));}
/* ===== 지금 있는 곳 ===== */
function areaTick(force){const h=G.hero,m=G.m;let lv=1,nm=m.name,sub='';if(m.kind==='dungeon'){lv=dgLv(m.dgn)[1];G.areaN=nm;}else{const r=regionAt(m,h.x,h.y),s=inSafe(h.x,h.y);if(r){const L=isHalf()&&r.nightLv?r.nightLv:r.lv;lv=G.curF?fLv(G.curF.f)[1]:L[0];nm=r.name;const sg=m.segs.filter(q=>q.rid===r.id).sort((a,b)=>hyp(a.x-h.x,a.y-h.y)-hyp(b.x-h.x,b.y-h.y))[0];G.areaS=sg?sg.n:'';}else lv=G.areaLv;if(s){nm=PLACE[s.id].name;if(!S.naru[s.id]){S.naru[s.id]=1;if(!force)toast('나루가 열렸다: '+nm);snd('quest');}if(TOWN[s.id])S.town=s.id;lv=Math.min(lv,20);}
    if(nm!==G.areaN){if(!force&&!G.curF)banner(nm,s?(PLACE[s.id].desc||''):r?r.desc:'');G.areaN=nm;playArea();}}
  if(lv!==G.areaLv){G.areaLv=lv;G.dirty=true;}}
/* 지도 밝히기: 8칸 묶음마다 한 자리 */
function reveal(){const m=G.m,h=G.hero;if(m.kind!=='world'){m.seen=m.seen||new Uint8Array(Math.ceil(m.w/4)*Math.ceil(m.h/4));const w=Math.ceil(m.w/4);for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++){const X=Math.floor(h.x/4)+x,Y=Math.floor(h.y/4)+y;if(X>=0&&Y>=0&&X<w&&Y<Math.ceil(m.h/4)&&x*x+y*y<10)m.seen[Y*w+X]=1;}return;}
  const w=Math.ceil(m.w/8);let s=S.fog[m.key];if(!s)s=S.fog[m.key]='0'.repeat(w*Math.ceil(m.h/8));const a=s.split('');let ch=false;for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++){if(x*x+y*y>10)continue;const X=Math.floor(h.x/8)+x,Y=Math.floor(h.y/8)+y;if(X<0||Y<0||X>=w||Y>=Math.ceil(m.h/8))continue;if(a[Y*w+X]!=='1'){a[Y*w+X]='1';ch=true;}}if(ch){S.fog[m.key]=a.join('');G.mapDirty=true;}}
