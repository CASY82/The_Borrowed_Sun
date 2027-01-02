/* ===== 외전: 옆모습으로 만든 새벽·악몽의 바닥·꺼지지 않은 해를 평평한 땅에 맞춘다 =====
   f4 · g2 · g3 는 본편 것을 그대로 쓰고, 자리를 정하는 함수만 여기서 다시 쓴다(같은 이름의 함수는 뒤의 것이 이긴다). */
/* 새벽: 지금 있는 마을(없으면 마지막 마을)의 불가 */
function dawnSpot(m,p){const f={x:p.sv.fire,y:p.sv.firey},busy=[f,...m.props.filter(o=>o.act&&hyp(o.x-p.x,o.y-p.y)<p.r+4)];for(const id in NPC)if(NPC[id].map===m.key)busy.push({x:NPC[id].x+.5,y:NPC[id].y+.5});
 let best=f,bg=-1;for(let d=1.8;d<p.r-2;d+=.6)for(let i=0;i<16;i++){const a=Math.PI/4+(i%2?1:-1)*Math.ceil(i/2)/16*TAU,q={x:f.x+Math.cos(a)*d,y:f.y+Math.sin(a)*d};if(!fits(m,q.x,q.y))continue;const g=Math.min(...busy.map(b=>dist(b,q)));if(g>=DAWNGAP)return q;if(g>bg){bg=g;best=q;}}return best;}
function placeDawn(m){const t=dawnTown(m);if(!t)return null;const s=dawnSpot(m,t),p=fits(m,s.x,s.y)?s:nearFree(m,s.x,s.y)||s;return {kind:'dawn',town:t.id,look:Object.assign({id:'dawn',wp:'lantern'},LOOK.dawn),x:p.x,y:p.y,a:Math.PI/4,an:'idle',af:0};}
function dawnTown(m){if(m.kind!=='world')return null;const h=G.hero,L=W.towns.filter(t=>t.map===m.key);if(!L.length)return null;return h?L.sort((a,b)=>hyp(a.x-h.x,a.y-h.y)-hyp(b.x-h.x,b.y-h.y))[0]:L.find(t=>t.id===S.town)||L[0];}
function refreshDawn(){const t=dawnTown(G.m),k=G.m.key+(t?t.id:'');if(G.dawnM!==G.m||G.dawnK!==k){G.dawnM=G.m;G.dawnK=k;G.dawnAt=placeDawn(G.m);}G.dawn=dawnAway()?null:G.dawnAt;}
function updDawn(dt){if((G.dawnT=(G.dawnT||0)-dt)<=0){G.dawnT=1;refreshDawn();}const d=G.dawn;if(!d)return;d.af=(d.af+dt*.4)%1;if(dist(G.hero,d)<6)d.a=ang(d,G.hero);}
function drawDawn(){const d=G.dawn;if(!d)return;shadow(d.x,d.y,.34);d.box=blit(humanSprite(d.look,D16(d.a),d.an,d.af),d.x,d.y);d.box[1]=Math.round(SY(d.x,d.y)+OYo-44);}
/* 악몽의 바닥 */
const riftGate=t=>({map:t.map,x:t.sv.rift-.5,y:t.sv.rifty-1});
DGN.d_rift.entrance=riftGate(TOWN.t_lusen);
function enterRift(n){n=CL(Math.floor(n)||1,1,riftOpen());if(S.lv<RIFT.lv)return;DGN.d_rift.entrance=riftGate(TOWN[S.town]||TOWN.t_lusen);S.rift.sel=n;S.rift.runs=(S.rift.runs||0)+1;saveNow();
  G.rift={n,t:0,pt:0,falls:0,st:'run',look:null,mt:0};G.lastDg=null;G.dg={id:'d_rift',seed:R.int(1,999999),fl:{},mods:[]};enterDungeon('d_rift',1);G.hero.hp=P.life;G.hero.mp=P.mana;}
function fillRift(){if(G.rift.sun){G.m.props=G.m.props.filter(p=>!p.act||p.act==='up');return;}const m=G.m,ids=m.dgn.mobs;for(const p of m.props.filter(p=>p.act==='chest')){p.gone=true;freeProp(p);}m.props=m.props.filter(p=>p.act!=='chest');G.eliteMul=1.7;
  let sum=0;const put=(r,rank)=>{const p=nearFree(m,r.x+r.w*R.range(.18,.82),r.y+r.h*R.range(.18,.82));if(!p||hyp(p.x-G.hero.x,p.y-G.hero.y)<7)return;for(const q of spawnPack(ids,RIFT.lv,p.x,p.y,{rank})){q.rfp=[1,4,12,1.5][q.rank]*(q.rank===2?1:.5+.5*q.def.hp);sum+=q.rfp;}};
  m.rooms.forEach((r,i)=>{if(i===m.entry)return;const n=Math.max(2,Math.round(r.w*r.h/42));for(let k=0;k<n;k++)put(r,i===m.eliteRoom&&!k?2:null);});
  const rs=m.rooms.filter((r,i)=>i!==m.entry);for(let g=0;g<60&&sum<95;g++)put(R.pick(rs),null);}
/* 수호자와 문은 눈앞의 빈 땅에 */
function openSpot(o,d){for(let k=0;k<3;k++)for(let i=0,b=R()*TAU;i<16;i++){const p={x:o.x+Math.cos(b+i/16*TAU)*(d-k*1.5),y:o.y+Math.sin(b+i/16*TAU)*(d-k*1.5)};if(d-k*1.5>1&&fits(G.m,p.x,p.y)&&clearWalk(G.m,o.x,o.y,p.x,p.y))return p;}return nearFree(G.m,o.x+1.5,o.y)||{x:o.x,y:o.y};}
function riftBoss(){const r=G.rift,h=G.hero;r.st='boss';for(const q of G.mobs)if(!q.dead){q.gone=true;spark(q.x,q.y,8,['#b9a4e8','#8f8b88'],5,2);}G.tele=[];G.shots=G.shots.filter(s=>s.from!=='e');G.zones=G.zones.filter(z=>z.from!=='e');
  const p=openSpot(h,6.5),id=R.pick(RIFT_BOSS.filter(k=>k!==S.rift.last));S.rift.last=id;const b=mkBoss(id,RIFT.lv,p.x,p.y,{name:'악몽 · '+BOSS[id].name});G.fx.push({k:'beam',x:b.x,y:b.y,c:'#b9a4e8',t:0,T:1.4});shake(6);startBoss(b);banner(b.name,'꿈의 주인이 깨어났다');}
function riftFloor(){if(G.rift.sun)return {...DGN.d_rift,name:'꺼지지 않은 해',floors:1,rooms:[1,1],look:'d_tide',floorSize:[32,32]};const r=G.rift;let look=r.look;while(look===r.look)look=R.pick(RIFT_LOOK);r.look=look;const ids=[];for(let g=0;g<60&&ids.length<4;g++){const m=R.pick(W.mobs),odd=q=>q.spd<.4||q.ai==='summon'||q.ai==='buff'||q.ai==='sleeper';if(ids.includes(m.id)||odd(m)&&ids.some(k=>odd(MOB[k])))continue;ids.push(m.id);}
  return Object.assign({},DGN.d_rift,{look,mobs:ids,name:'꿈속의 '+(DGN[look]||REG[look]).name});}
function riftClear(b){const r=G.rift;if(!r||r.st!=='boss')return;if(r.sun)return sunClear(b);const n=r.n,ok=r.t<=RIFT.T,V=S.rift;r.st='done';r.ok=ok;const L=['악몽의 바닥 '+n+'단계를 '+riftTime(r.t)+' 만에 재웠다.'];
  if(ok){const left=1-r.t/RIFT.T;r.up=left>=.6?3:left>=.4?2:1;const nw=n>V.best;V.best=Math.max(V.best,n);const old=V.rec[n];if(!old||r.t<old)V.rec[n]=Math.round(r.t*10)/10;V.open=Math.max(riftOpen(),n+r.up);if(nw)L.push('최고 단계 기록이다!');if(r.up>1)L.push('시간이 많이 남아 '+r.up+'단계 위까지 열렸다.');}
  else L.push('시간이 지나 다음 단계는 열리지 않고 보상도 줄었다.');
  const xp=gainXp(RIFT.xp(n)*(ok?1:.4));L.push('경험치 +'+shortN(xp)+'.');riftLoot(b.x,b.y,n,ok);r.txt=L.join(' ');snd('level');banner(ok?'악몽의 바닥 '+n+'단계를 재웠다':'늦었지만 재웠다',riftTime(r.t)+(ok&&n===V.best?' · 최고 단계':''));log(L.join(' '));
  const p=openSpot(b,3.2);addObj({x:p.x,y:p.y,kind:'thedoor',label:'꿈에서 나가기',light:4,use:riftDoor});saveNow();}
/* 꺼지지 않은 해 */
function enterSun(replay=false){
 const s=sunState();
 if(G.rift||G.m.kind!=='world'||S.lv<70||(replay?!questDone('m309'):!s.stones))return;
 const t=TOWN[S.town]||TOWN.t_lusen;
 DGN.d_rift.entrance=riftGate(t);
 if(!replay){s.stones--;if(!saveNow()){s.stones++;return;}}
 G.rift={sun:true,replay,n:replay?1:3,t:0,pt:0,falls:0,stage:0,st:'boss',mt:0};
 G.lastDg=null;G.dg={id:'d_rift',seed:R.int(1,999999),fl:{},mods:[]};
 enterDungeon('d_rift',1);G.hero.hp=P.life;G.hero.mp=P.mana;sunSpawn();
}
function sunSpawn(){
 const r=G.rift,i=r.stage;
 r.n=r.replay?1:[3,7,11][i];
 const {x,y}=openSpot(G.hero,7);
 const m=mkBoss(r.replay?'b_knew':['b_ink','b_gulp','b_chisel'][i],70,x,y,
 {name:r.replay?'기억 속의 그럴 줄 알았지':SUN_NAMES[i],sunBoss:r.replay?null:i,r:1.15});
 if(r.replay)m.xp=0;
 G.fx.push({k:'beam',x,y:m.y,c:'#ffb653',t:0,T:1.4});shake(5);startBoss(m);
 banner(m.name,r.replay?'기억의 결투':(i+1)+' / 3 · '+['분신과 흡혈','불길을 피해 방어를 지키자','빛나는 원 안에서 일식을 피하자'][i]);
}
function sunClear(m){
 const r=G.rift,s=sunState();
 if(r.st!=='boss'||!m.dead)return;
 if(!r.replay&&r.stage<2){
  r.stage++;r.st='wait';r.delay=2.5;
  banner(m.name+' 격파','다음 상대 · '+SUN_NAMES[r.stage]);return;
 }
 r.st='done';
 if(r.replay){sunPart(3,.05);r.txt='기억의 결투를 마쳤다.';}
 else{
  s.wins++;
  const c=sunCharm(R.int(0,2));s.prizes.push(c);
  if(R()<.25)s.prizes.push(fin(mkUnique(sunStart+R.int(0,11),70)));
  if(!s.crown&&R()<.01){s.crown=true;s.wear=true;toast('외형 · 일식의 관');}
  r.txt=c.n+' 획득 · 잠든 해 제단에서 보상 수령';
  if(s.wins===1)r.txt+=' · 칭호 「해를 돌려준 자」';
 }
 banner('봉인 완료',r.txt);saveNow();
 const p=openSpot(m,2.6);
 addObj({x:p.x,y:p.y,kind:'thedoor',label:'마을로',light:4,use:riftDoor});
}
SUN_BP[2][2][1]=m=>{const p=openSpot(G.hero,4.5);safeBlast(m,3.5,P.life*50,[{x:p.x,y:p.y,r:2.4}],'ash').r=50;return 3.8;};
