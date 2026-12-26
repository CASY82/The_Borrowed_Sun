/* ===== 주인공(직업 셋 가운데 하나, 새벽의 길벗) — 움직임 · 스킬 · 물약 · 쓰러짐 ===== */
function mkHero(x,y){return {kind:'hero',x,y,r:.28,vx:0,vy:0,on:false,face:1,hp:1e9,mp:1e9,ash:0,st:{},bf:{},cds:{},a:0,an:'idle',af:0,path:null,act:null,swing:0,look:Object.assign({id:'me_'+S.cls},LOOK[S.cls]),patC:1,stillT:0,trail:0};}
const cdMul=()=>1-P.cdr/100;
function costOf(id){const s=SK[id],l=sl(id)||1;return s.cost?s.cost[0]+s.cost[1]*(l-1):0;}
function spend(c){const h=G.hero;if(h.mp<c){if(P.F.firstfire&&(h.ffT||0)<G.t){h.ffT=G.t+20;h.mp=Math.min(P.mana,h.mp+P.mana*.3);text(h.x,h.y,'첫불','#ffb050',1);}if(h.mp<c)return false;}h.mp-=c;h.ash=Math.min(P.ashMax,h.ash+c*.5);h.fightT=G.t;return true;}
/* 토닥이기 */
function pat(){const h=G.hero;if(h.dead||h.act)return;const mx=P.F.pat2?2:1;if(h.patC<1)return;if(h.ash<20){toast('재가 20은 쌓여야 토닥일 수 있다',1);return;}h.patC-=1;const a=h.ash;h.ash=0;const g=a*.6*(1+P.M.pat/100);h.mp=Math.min(P.mana,h.mp+g);text(h.x,h.y,'토닥토닥 +'+Math.round(g),'#ffb050');h.act={k:'pat',t:0,T:.3};h.an='cast';snd('pat');spark(h.x,h.y,8,['#8f8b88','#c9c4bd'],16,2);
  if(a>=80){h.bank=P.F.bank3?3:1;h.bankT=6;text(h.x,h.y-.5,'잘 묻은 불씨','#ffe27a',1);}if(P.F.patfcr)buff('patf',3,{fcr:P.F.patfcr});if(P.F.patburn){ring(h.x,h.y,4,'#ff9a48');for(const m of nearMobs(h.x,h.y,4))heroHit(m,'fire',P.F.patburn,{});}}
/* 물약: 4초에 나눠 */
function drink(col,merc){const h=G.hero;if(h.dead)return;const it=S.belt[col];if(!it){toast('비어 있다',1);return;}if((h.potT||0)>G.t)return;if(it.k==='mix'&&(h.mixT||0)>G.t){toast('쑥떡은 조금 뒤에',1);return;}
  if(merc){const m=G.merc;if(!m||m.dead||it.k!=='life')return;m.potv=(m.potv||0)+POT.life[it.t][3]*2;m.pott=4;}
  else if(!usePotion(it))return;h.potT=G.t+.5;const k=it.k;for(let r=0;r<4;r++)S.belt[r*4+col]=r<3?S.belt[(r+1)*4+col]:null;const e=S.bag.find(q=>q.it.b==='potion'&&q.it.k===k);if(e){for(let r=0;r<beltRows();r++)if(!S.belt[r*4+col]){S.belt[r*4+col]=e.it;bagDel(e.it);break;}}snd('drink');refreshUI();}
function usePotion(it){const h=G.hero,mu=1+P.M.potP/100+(h.bf.step?h.bf.step.pot/100:0);if(it.k==='life'||it.k==='mana'){const v=POT[it.k][it.t][3]*mu,q=h['po'+it.k]||{v:0,t:0};q.v=Math.min(q.v+v,v*2);q.t=4;h['po'+it.k]=q;if(it.k==='life')mercShare();if(P.F.noodle)buff('noodle',2,{manaReg:100});return true;}
  if(it.k==='mix'){h.mixT=G.t+12;heal(P.life*.35,1);h.mp=Math.min(P.mana,h.mp+P.mana*.35);mercShare();return true;}if(it.k==='sock'){h.st.chill=0;buff('sockb',120,{resC:25});return true;}if(it.k==='towel'){h.st.burn=h.st.rot=0;buff('towel',120,{resF:20,resA:20});return true;}
  if(it.k==='home'){if(G.rift){riftQuit();return false;}goHome();return true;}return false;}
function goHome(){const h=G.hero;if(G.m.kind==='dungeon'&&G.m.dgn.id==='d_door'){toast('여기서는 돌아갈 수 없다');return;}h.act={k:'home',t:0,T:1.5};h.an='cast';G.zones.push({x:h.x,y:h.y,r:1,k:'light',t:0,T:1.6,tk:99,n:0});}
/* 쓰러짐 */
function heroFall(){const h=G.hero;h.hp=0;h.dead=true;h.an='sit';h.act=null;snd('fall');for(const k in h.bf)delete h.bf[k];h.st={};h.quilt=0;if(G.rift){G.dirty=true;riftFall();return;}const g=Math.min(200*S.lv,Math.floor(S.gold*.05));
  if(g>0&&G.m.kind==='world'){S.corpse={map:G.m.key,x:h.x,y:h.y,gold:g};S.gold-=g;}else if(g>0){S.gold-=g;const e=G.m.dgn.entrance;S.corpse={map:e.map,x:e.x+3,y:e.y,gold:g};}G.dirty=true;showFall(g);}
function heroRise(){const t=PLACE[S.town];const h=G.hero;h.dead=false;h.st={};h.inv=2;S.merc.down=false;enterWorld(t.map,t.sv.fire+1.5,t.y);calc();h.hp=P.life;h.mp=P.mana;h.ash=0;h.an='idle';G.zones=[];G.tele=[];G.shots=[];saveNow();}
/* ===== 시전 ===== */
/* 몸이 겹친 적은 보던 쪽으로 곧게 친다. 땅에 서서 땅속을 겨누지는 않는다 */
const aimA=t=>{const h=G.hero,dx=t.x-h.x,dy=t.y-h.y,f=Math.abs(dx)>.05?dx:h.face||1;if(Math.abs(dx)<.8&&Math.abs(dy)<.8||dy>0&&h.on&&!h.pf&&dy<1.5)return f<0?Math.PI:0;return Math.atan2(dy,dx);};
/* 직업 무기가 있어야 쓰는 기술인가 */
const needWp=id=>{const s=SK[id];return !!(s&&s.w&&!CLASS[S.cls].wp.includes(P.wk));};
function canCast(id){const h=G.hero;if(id==='atk')return true;const s=SK[id];if(!s||!sl(id)||needWp(id))return false;if((h.cds[id]||0)>G.t)return false;if(h.lock===id)return false;if(id==='ash_quilt'&&h.ash<20)return false;return true;}
/* 쓰면 true. t = 겨눈 자리 */
function cast(id,t){const h=G.hero;if(h.dead||h.act||h.stag>0||h.st.stun>0||G.cut)return false;if(!canCast(id)){if(needWp(id))toast({war:'칼이나 망치가',arc:'활이',mag:'등잔대가'}[S.cls]+' 있어야 한다',1);if(id==='ash_quilt'&&(h.cds[id]||0)<=G.t)toast('재가 20은 있어야 덮을 수 있다',1);return false;}
  const s=SK[id],wp=id==='atk'||s.wp,l=sl(id);const c=id==='atk'?0:costOf(id);if(id==='bellows'||s&&s.k==='chan'){h.act={k:'chan',id,t:0,n:0,T:1e9};h.a=aimA(t);return true;}
  if(c&&!spend(c)){if((h.nmT||0)<G.t){h.nmT=G.t+1.2;toast('온기가 모자라다',1);snd('no');}return false;}
  h.a=aimA(t);if(Math.abs(t.x-h.x)>.05)h.face=t.x<h.x?-1:1;h.stillT=0;const slow=h.st.chill>0?1.3:1;const T=Math.max(.18,(wp?P.wsp/(1+P.ias/100):.6/(1+P.fcr/100))*slow*(s&&s.a&&s.a.slow&&s.k==='proj'&&s.a.sure?s.a.slow:1));
  h.lastSk={id,x:t.x,y:t.y,at:G.t};h.act={k:wp?'atk':'cast',id,t:0,T,hit:wp?.42:.45,tx:t.x,ty:t.y,done:false};
  if(id!=='atk'){h.cds[id]=G.t+Math.max(0,(s.cd-(id==='vent'?.1*(S.sk.steady_breath||0):0)-(id==='anvil_drop'&&P.F.nail?2:0))*cdMul());if(s.give)onGive();}
  if(id==='anvil_drop'){const f=t.x<h.x?-1:1,ex=CL(h.x+f*Math.min(6,Math.max(1.5,Math.abs(t.x-h.x))),1.5,G.m.w-1.5),ey=floorOf(G.m,ex,CL(t.y,h.y-4.5,h.y+9)-.6).y;h.on=false;h.pf=null;h.vy=0;h.act={k:'leap',id,t:0,T:.42,sx:h.x,sy:h.y,ex,ey};h.inv=Math.max(h.inv||0,.42);snd('jump');}
  h.fightT=G.t;return true;}
const mulBank=()=>{const h=G.hero;if(h.bank>0){h.bank--;h.sureUse=1;return 1.3;}return 1;};
/* 옆으로 휘두르기: 앞쪽, 키 높이 안 */
const inSwing=(h,m,a,rg)=>{const f=Math.cos(a)<0?-1:1,dx=(m.x-h.x)*f,dy=m.y-h.y;return dx>-.35&&dx<rg+m.r&&dy>-2.2&&dy<1.9+(m.boss?1.5:0);};
function release(A){const h=G.hero,id=A.id,l=sl(id),s=SK[id],o={syn:id==='atk'?0:syn(id),basic:id==='atk'},a=h.a,fa=Math.cos(h.a)<0?Math.PI:0,v=k=>skV(id,l,k);if(id!=='atk'&&s.tab==='atk'&&s.k!=='chan')o.mul=mulBank();
  let ch=1;for(const q of G.allies)if(q.kind==='chair'&&P.F.chairaura&&dist(q,h)<4)ch=1.2;if(h.bf.morn)ch*=1.1;if(P.F.turnset&&G.merc&&!G.merc.dead&&dist(h,G.merc)<6)ch*=1.25;o.mul=(o.mul||1)*ch;if(h.sure>0&&(id==='atk'||s.tab==='atk'))later(.01,()=>{h.sure--;});
  if(id!=='atk'&&s.k!=='chan')sigFx(id,Math.cos(a)<0?-1:1,a);
  if(s&&s.k){KF[s.k]({id,s,a:s.a,v,l,A,o,dir:Math.cos(a)<0?-1:1,fa,an:a});return;}
  switch(id){
  case 'atk':if(P.wk==='bow'){shot({from:'h',k:'arrow',z:14,x0:h.x,x:h.x+Math.cos(a)*.3,y:h.y+Math.sin(a)*.3,vx:Math.cos(a)*16,vy:Math.sin(a)*16,life:.58,r:.3,pierce:P.F.pierce1?1:0,hit:m=>{const d=heroHit(m,'phys',100,Object.assign({proj:1},o));snd('hit');if(d)h.mp=Math.min(P.mana,h.mp+3);}});snd('bow');break;}
  /* falls through */
  case 'hammer_swing':{const pct=id==='atk'?100:v('dmg'),big=id!=='atk',rg=P.wrg+.15+(big?.2:0);h.sw=(h.sw||0)+(big?1:0);const th=big&&h.sw%3===0;let n=0;
    if(!big||th)fxP('slash',h.x,h.y-.55,{a:fa,r:rg+.4,c:th?'#ff9a48':'#dfe8f0',thin:big?0:1,T:.18});for(const m of nearMobs(h.x,h.y-.4,rg+.7)){if(!inSwing(h,m,a,rg)&&dist(h,m)>.7)continue;if(!big&&n)break;n++;const d=heroHit(m,'phys',pct*(th?1.6:1),o);if(d&&th)knock(m,a,.5);if(d&&id==='atk')h.mp=Math.min(P.mana,h.mp+3);}
    if(th){text(h.x,h.y,'하나, 둘!','#ffb050');shake(1.5);}snd(n?'hit':'swing');break;}
  case 'ember_flick':{const go=(da,mu)=>{const w=a+da;shot({from:'h',k:'ember',x:h.x+Math.cos(w)*.05,y:h.y+Math.sin(w)*.05,vx:Math.cos(w)*11,vy:Math.sin(w)*11,life:9/11,r:.3,pierce:P.F.pierce1?1:0,hit:m=>{heroHit(m,'fire',v('dmg')*mu,Object.assign({proj:1},o));snd('pop');if(l>=5){ring(m.x,m.y,1,'#ff9a48',.2);for(const q of nearMobs(m.x,m.y,1))if(q!==m)heroHit(q,'fire',v('dmg')*mu*.5,Object.assign({sec:1,proj:1},o));}spark(m.x,m.y,12,['#ffd070','#ff9a48','#fff'],5,2);}});};
    go(0,1);if(P.F.split&&R()*100<P.F.split){go(.2,1);}if(P.F.tri&&R()*100<P.F.tri){go(.22,1);go(-.22,1);}snd('flick');break;}
  case 'ash_handful':{snd('ash');for(const m of nearMobs(h.x,h.y,4)){if(angD(ang(h,m),a)>.56&&dist(h,m)>.7)continue;heroHit(m,'ash',v('dmg'),o);m.st.blind=m.boss?1.5:3;const r=heroRoll('ash',v('rot'),Object.assign({dot:1},o));rot(m,r.d*(1+P.M.rotT/100),4*(1+P.M.rotT/100));if(P.F.pullash)knock(m,ang(m,h),1.2);}break;}
  case 'coal_furrow':{const L=G.zones.filter(z=>z.furrow);if(L.length>=3)L[0].dead=true;zone({from:'h',k:'furrow',furrow:1,x:h.x+Math.cos(fa)*.4,y:floorY(G.m,h.x,h.y),a:fa,len:7,w:.8,r:7,T:4,tk:.5,n:.35,boost:1,hit:(m,z)=>{if((m.furT||0)>G.t)return;m.furT=G.t+.45;heroHit(m,'fire',v('dmg')*z.boost,Object.assign({},o,{sec:1,nocrit:false}));}});snd('fire');break;}
  case 'pot_burst':{const p=aimSpot(A,8),tx=p.x,ty=p.y,d=hyp(tx-h.x,ty-h.y),T=.3+d*.04;G.fx.push({k:'potlob',x:h.x,y:h.y,x2:tx,y2:ty,t:0,T});later(T,()=>{snd('boom');shake(2);G.fx.push({k:'potburst',x:tx,y:ty,r:2.4,c:'#ff9a48',t:0,T:.35});for(const m of nearMobs(tx,ty,2.4))heroHit(m,'fire',v('dmg'),o);const cnt=new Map();for(let i=0;i<8;i++){const w=-Math.PI*(i+.5)/8;shot({from:'h',k:'ember',x:tx,y:ty,vx:Math.cos(w)*10,vy:Math.sin(w)*10,life:.5,r:.3,hit:m=>{const c=cnt.get(m)||0;if(c>1)return;cnt.set(m,c+1);heroHit(m,'fire',v('shard'),Object.assign({sec:1,proj:1},o));}});}});break;}
  case 'giant_steps':{const n=P.F.seven?7:5,hits=new Map();for(let i=0;i<n;i++){const d=8/n*(i+.6),x=h.x+Math.cos(fa)*d,y=h.y;later(.25*i,()=>footStamp(x,floorY(G.m,x,y),v('dmg'),o.syn,fa,i%2,hits,o.mul));}break;}
  case 'bone_hand':buff('bone',v('dur'),null,{v:v('dmg')});snd('bone');break;
  case 'roll_sun':{const S0=shot({from:'h',k:'sunball',roll:1,x:h.x+Math.cos(fa)*.2,y:h.y,vx:Math.cos(fa)*4,vy:0,life:3,r:1,thru:1,z:8,g:1,hit:()=>{},upd:(q,dt)=>{q.n=(q.n||0)+dt;if(q.n>.25){q.n-=.25;for(const m of nearMobs(q.x,q.y,1.05)){heroHit(m,'fire',v('dmg')*q.g,Object.assign({sec:1},o));if(!q.hs)q.hs=new Set();if(!q.hs.has(m)){q.hs.add(m);q.g=Math.min(2,q.g+.04);}}}},end:q=>{snd('boom');shake(4);G.fx.push({k:'boom',x:q.x,y:q.y,r:3,c:'#ffb050',t:0,T:.5});for(const m of nearMobs(q.x,q.y,3))heroHit(m,'fire',v('boom')*q.g,o);}});S0.k='sunball';snd('roll');break;}
  case 'ash_quilt':{const a0=h.ash;h.ash=0;h.quilt=P.life*a0*v('q')/100*(1+(S.sk.bank_ember||0)/100);h.quiltM=h.quilt;h.quiltT=12;snd('cloth');text(h.x,h.y,'재 이불','#c9c4bd');break;}
  case 'rub_hands':{const k=1+(o.syn+(P.F.salt||0))/100;heal(P.life*v('heal')/100*k,1);buff('hot',4,null,{v:P.life*v('hot')/100*k/4});h.st.chill=0;const m=G.merc;if(m){if(m.dead&&dist(m,h)<3){m.rev=(m.rev||0)+1;text(m.x,m.y,m.rev+'/6','#ffe27a');if(m.rev>=6)mercRise(.4);}else if(!m.dead&&dist(m,h)<5)m.hp=Math.min(m.mhp,m.hp+m.mhp*(v('heal')+v('hot'))/100*k);}snd('warm');spark(h.x,h.y,16,['#ff9a48','#fff'],8,1);break;}
  case 'watch_chair':{const p=aimSpot(A,8);const c={kind:'chair',x:p.x,y:p.y,r:.4,hp:P.life*v('hp')/100*(1+o.syn/100),t:v('dur'),taunt:1,born:G.t};c.mhp=c.hp;c.onDead=()=>{if(P.F.chairaura){G.fx.push({k:'boom',x:c.x,y:c.y,r:3,c:'#a8a098',t:0,T:.4});for(const m of nearMobs(c.x,c.y,3))heroHit(m,'ash',200,{sec:1});}};G.allies.push(c);for(const m of G.mobs)if(dist(m,c)<6){aggro(m);m.tauntT=m.rank>=2?1.5:v('dur');m.tauntA=c;}snd('wood');break;}
  case 'brick_wall':{const p=aimSpot(A,8);G.walls=G.walls||[];const mine=G.walls.filter(w=>!w.foe);if(mine.length>=2)dropWall(mine[0]);const w={hp:P.life*v('hp')/100*(1+o.syn/100),t:v('dur'),x:p.x,y:p.y,h:3.4};G.walls.push(w);snd('wood');break;}
  case 'name_call':{ring(h.x,h.y,5,'#ffe9b8',.5);snd('call');text(h.x,h.y,'네 차례는 끝났어','#ffe9b8',1);for(const m of nearMobs(h.x,h.y,5)){m.st.weak=6+(S.sk.tuck_in||0)*.1;m.weakV=v('weak');m.st.slow=6;m.slowV=v('slow');G.fx.push({k:'glyph',x:m.x,y:m.y,t:0,T:1,v:R.int(0,7)});if(m.rank<2&&/ash_|open_hand|whisper/.test(m.fam)&&R()*100<v('sleep'))sleepCC(m,3);}bossCue('name');break;}
  case 'vent':doVent(l);break;
  case 'tuck_in':{const p=aimSpot(A,8);G.zones.push({k:'quilt',x:p.x,y:p.y,r:2.5,t:0,T:v('sleep')+.2,tk:99,n:0});snd('cloth');const L=nearMobs(p.x,p.y,2.5);for(const m of L)sleepCC(m,v('sleep'));later(v('sleep'),()=>{for(const m of nearMobs(p.x,p.y,2.5))heroHit(m,'ash',v('dmg'),o);});bossCue('quilt',p);break;}
  case 'clay_coat':buff('clay',60,{defP:v('def')+(S.sk.callus||0)},{v:v('dmg')});snd('clay');break;
  case 'take_turns':{const has=G.merc&&!G.merc.dead;buff('turns',v('dur')+(S.sk.ring_watch||0)*.1,null,has?{v:v('sh')}:{v:0,dr:v('sh')/2});text(h.x,h.y,'네가 봐','#ffe9b8',1);if(has){later(.4,()=>text(G.merc.x,G.merc.y,'내가 볼게','#ffe9b8',1));for(const m of nearMobs(h.x,h.y,9)){m.tauntA=G.merc;m.tauntT=v('dur');}}snd('call');break;}
  case 'ring_watch':{const T=v('dur')+(S.sk.rub_hands||0)*.1,z={k:'ringwatch',x:h.x,y:h.y,r:4,t:0,T,tk:99,n:0,g:0,upd:(z,dt)=>{const inn=dist(z,h)<4;if(inn){h.bf.rw={t:.2,T:.2,dr:v('dr')};h.mp=Math.min(P.mana,h.mp+P.mana*v('mana')/100*dt);}z.g+=dt;if(z.g>2){z.g=0;if(inn)h.guardHit=1;if(G.merc&&dist(z,G.merc)<4)G.merc.guardHit=1;}}};G.zones.push(z);snd('call');break;}
  }}
function aimSpot(A,rg){const h=G.hero,x=CL(h.x+CL(A.tx-h.x,-rg,rg),1.2,G.m.w-1.2);return {x,y:floorOf(G.m,x,CL(A.ty,h.y-5,h.y+9)-.6).y};}
function footStamp(x,y,pct,sy,a,left,hits,mul){G.zones.push({k:'foot',x,y,a:a||0,left,r:1.5,t:0,T:3,tk:.3,n:0,from:'h',hit:m=>{m.st.slow=.5;m.slowV=30;}});snd('stamp');shake(1.5);for(const m of nearMobs(x,y,1.5)){if(hits){const n=hits.get(m)||0;if(n>1)continue;hits.set(m,n+1);}heroHit(m,'ash',pct,{syn:sy||0,mul:mul||1,sec:!!hits&&hits.get(m)>1});}}
function doVent(l){const h=G.hero,v=k=>skV('vent',l,k);ring(h.x,h.y,3.5,'#f4efe6',.35);snd('wind');for(const m of nearMobs(h.x,h.y,3.5)){heroHit(m,'fire',v('dmg'),{sec:1});knock(m,ang(h,m),3);if(m.ai==='aura')stun(m,1);}for(const s of G.shots)if(s.from==='e'&&dist(s,h)<4)s.dead=true;h.st={};buff('ventb',2,{ms:0},{dr:v('dr')});buff('venta',1,{ms:50});bossCue('wind');for(const z of G.zones)if(z.from==='e'&&z.gas&&dist(z,h)<4.5)z.dead=true;}
function dropWall(w){if(w.gone)return;w.gone=true;G.walls=G.walls.filter(q=>q!==w);spark(w.x,w.y,8,'#bd8560',10,2);}
/* ===== 매 순간 ===== */
function updHero(dt){const h=G.hero;if(!(h.act&&h.act.k==='leap')){const w=h.on;fall(G.m,h,dt);if(!w&&h.on)snd('step');}for(const k of ['inv','stag','flash','bankT','quiltT','slideT','boneHit'])if(h[k]>0)h[k]-=dt;if(h.bankT<=0)h.bank=0;if(h.quiltT<=0)h.quilt=0;if(h.orb&&(h.orbT-=dt)<=0){h.orb=0;}
  for(const k in h.bf){h.bf[k].t-=dt;if(h.bf[k].t<=0){const m=h.bf[k].m;if(k==='stand')heal(P.life*h.bf[k].h/100,1);delete h.bf[k];if(m)G.dirty=true;}}
  if(h.dead)return;const cu=h.brush>0?2:1;if(h.brush>0){h.brush-=dt;for(const k in h.cds)h.cds[k]-=dt;}
  const mx=P.F.pat2?2:1;if(h.patC<mx)h.patC=Math.min(mx,h.patC+dt/((6-(P.F.patcd||0))*cdMul()));
  const fight=G.t-(h.fightT||-9)<5||G.t-(h.hurtT||-9)<5;h.fight=fight;if(!fight&&h.ash>0)h.ash=Math.max(0,h.ash-2*dt);
  const w=G.mobs.some(m=>!m.dead&&m.el&&m.el.includes('whispering')&&dist(m,h)<5)||h.nomp>0;h.nomp=Math.max(0,(h.nomp||0)-dt);h.mp=Math.min(P.mana,h.mp+P.mana*.04*(S.cls==='mag'?1:1.25)*(1+P.M.manaReg/100)*(1-.05*Math.min(10,h.ash/10))*(w?.4:1)*dt);
  let rg=P.life*(.004+P.M.lifeRegP/100)+P.M.lifeReg;if(h.bf.hot)rg+=h.bf.hot.v;if(!fight)rg+=P.life*.01;const sf=inSafe(h.x,h.y);h.safe=sf;if(sf){rg+=P.life*.05;h.mp=Math.min(P.mana,h.mp+P.mana*.05*dt);}if(h.st.rot>0)rg*=.7;h.hp=Math.min(P.life,h.hp+rg*dt);
  for(const k of ['life','mana']){const q=h['po'+k];if(q&&q.t>0){const d=Math.min(dt,q.t),v=q.v*d/q.t;q.v-=v;q.t-=d;if(k==='life')h.hp=Math.min(P.life,h.hp+v);else h.mp=Math.min(P.mana,h.mp+v);}}
  for(const k in h.st)if(h.st[k]>0){h.st[k]-=dt;if((k==='burn'||k==='rot')&&h[k+'D']){h.dtk=(h.dtk||0)+dt;if(h.dtk>.5){h.dtk=0;hurtHero(h[k+'D']*.5,k==='burn'?'fire':'ash',null,{dot:1});}}}
  if(P.F.wet&&h.st.burn>0)h.st.burn=0;
  if(h.dead||h.stag>0||h.st.stun>0){h.an='hurt';h.af=0;return;}
  /* 동작 */
  if(h.act){const A=h.act;A.t+=dt;h.af=CL(A.t/A.T,0,.99);
    if(A.k==='leap'){const u=CL(A.t/A.T,0,1);h.x=LERP(A.sx,A.ex,u);h.y=LERP(A.sy,A.ey,u);h.y-=Math.sin(u*Math.PI)*2.4;h.an='atk';if(u>=1){settle(G.m,h);h.act=null;const l=sl('anvil_drop'),o={syn:syn('anvil_drop'),mul:mulBank()};snd('slam');shake(4);sigFx('anvil_drop',1);for(const m of nearMobs(h.x,h.y,2.2)){heroHit(m,'phys',skV('anvil_drop',l,'dmg'),o);stun(m,skV('anvil_drop',l,'stun'));}bossCue('slam');}return;}
    if(A.k==='dash'){dashTick(A,dt);return;}
    if(A.k==='chan'&&A.id!=='bellows'){const s=SK[A.id];h.an=s.a.k==='spin'?'spin':'atk';h.af=s.a.k==='spin'?(G.t*3.2)%1:(G.t*5)%1;if(G.inp.hold!==A.id||h.st.stun>0||needWp(A.id)){h.act=null;return;}const t=G.inp.aim;if(t){const f=aimA(t);h.a=f;}A.n+=dt;const st=s.a.st/(1+P.ias/100);if(A.n>=st){A.n-=st;if(!chanTick(A)){h.act=null;toast('온기가 모자라다',1);return;}}const mx=G.keys.left||G.keys.right||G.inp.stick&&Math.abs(G.inp.stick.x)>.25,an=h.an,af=h.af,a0=h.a;if(!mx&&s.a.k==='spin'&&t&&t.m&&Math.abs(t.x-h.x)>.6)G.nav={x:t.x,y:h.y};heroMove(dt,s.a.mv);if(!mx)G.nav=null;h.an=an;h.af=af;h.a=a0;return;}
    if(A.k==='chan'){h.an='cast';h.af=(G.t*3)%1;const hold=G.inp.hold===A.id;if(!hold||h.st.stun>0){h.act=null;h.cds.bellows=G.t+.1;return;}const t=G.inp.aim;if(t)h.a=aimA(t);A.n+=dt;const st=.25/(1+P.fcr/100);if(A.n>=st){A.n-=st;if(!spend(costOf('bellows'))){h.act=null;toast('온기가 모자라다',1);return;}const l=sl('bellows');snd('blow');sigFx('bellows',Math.cos(h.a)<0?-1:1,h.a);G.fx.push({k:'flame',x:h.x,y:h.y,a:h.a,r:5,w:.4,t:0,T:.3});for(const m of nearMobs(h.x,h.y,5))if(angD(ang(h,m),h.a)<.42||dist(h,m)<.6)heroHit(m,'fire',skV('bellows',l,'dmg'),{syn:syn('bellows'),sec:1});for(const z of G.zones)if(z.furrow&&angD(ang(h,{x:z.x+Math.cos(z.a)*2,y:z.y+Math.sin(z.a)*2}),h.a)<.9&&hyp(z.x-h.x,z.y-h.y)<7){z.t=0;z.boost=1.5;}}
      heroMove(dt,.5);return;}
    if(A.k==='home'){h.an='cast';if(G.t-(h.hurtT||-9)<.2){h.act=null;toast('맞아서 문이 닫혔다');return;}if(A.t>=A.T){h.act=null;travelHome();}return;}
    if(A.k==='pat'){h.an='cast';if(A.t>=A.T)h.act=null;return;}
    h.an=A.k==='atk'?'atk':'cast';if(!A.done&&A.t>=A.T*A.hit){A.done=true;release(A);}if(A.t>=A.T&&h.act===A)h.act=null;return;}
  heroMove(dt,1);}
const jumpHero=()=>{const h=G.hero;if(h.dead||h.stag>0||h.st.stun>0||h.st.root>0||G.cut||h.act&&h.act.k!=='atk'&&h.act.k!=='cast')return;h.jb=.12;};
function heroMove(dt,k){const h=G.hero,I=G.inp;let mx=0;if(h.st.root>0){h.an='idle';h.af=(G.t*.8)%1;h.stillT+=dt;G.nav=null;return;}
  let sp=P.ms*1.15*k*(h.st.chill>0?.7:1)*(h.st.slow>0?.6:1)*(h.carry?.65:1)*(P.F.nightms&&(G.dark>.4||G.m.kind==='dungeon')?1.1:1);if(h.safe)sp=Math.max(sp,6.6*k);
  const st=I.stick;if(G.keys.left)mx-=1;if(G.keys.right)mx+=1;if(st&&Math.abs(st.x)>.25)mx=CL(st.x*1.4,-1,1);
  if(mx)G.nav=null;else if(G.nav&&k===1){const v=navTo(G.m,h,G.nav.x,G.nav.y),d=v.x-h.x;if(Math.abs(d)>.12)mx=CL(d*2.5,-1,1);if(v.jump&&h.on&&jump(h,v.jump))snd('jump');if(v.drop)dropDown(h);}
  if(h.jb>0){h.jb-=dt;if(h.on){h.jb=0;if((G.keys.down||st&&st.y>.6)&&dropDown(h));else if(jump(h))snd('jump');}}
  if(mx){h.mvx=Math.sign(mx);h.mvy=0;sp*=Math.abs(mx)*fieldSpeed(h);const ox=h.x;moveBody(G.m,h,Math.sign(mx)*sp*dt,0);if(k===1){h.face=Math.sign(mx);h.a=mx<0?Math.PI:0;}const mv=Math.abs(h.x-ox);if(k===1){h.an=h.on?'walk':'jump';h.af=(h.af+mv*.36)%1;}h.stillT=0;h.walkT=(h.walkT||0)+dt;
    if(P.F.walkq&&h.walkT>5){h.walkT=0;h.quilt=Math.max(h.quilt||0,P.life*.08);h.quiltT=12;}
    h.trail+=mv;if(h.trail>1.2){h.trail=0;if(P.F.trail)zone({from:'h',k:'ember0',x:h.x,y:floorY(G.m,h.x,h.y),r:.8,T:2,hit:m=>heroHit(m,'fire',P.F.trail/2,{sec:1})});else if(P.F.sock){h.sk2=!h.sk2;const f=h.sk2;zone({from:'h',k:f?'ember0':'ash0',x:h.x,y:h.y,r:.7,T:1.6,hit:m=>heroHit(m,f?'fire':'ash',22,{sec:1})});}if(h.fogT!==Math.floor(h.x/8)){h.fogT=Math.floor(h.x/8);reveal();}
      if(mv&&h.on)snd('step');}}
  else{if(k===1){h.an=!h.on?'jump':h.sitT>0?'sit':'idle';h.af=(h.af+dt*.45)%1;}h.stillT+=dt;h.walkT=0;h.mvx=h.mvy=0;}}
function updAllies(dt){for(const a of G.allies)if(a.kind==='chair'){a.t-=dt;if(a.flash>0)a.flash-=dt;if(a.t<=0)a.dead=true;}G.allies=G.allies.filter(a=>a.kind==='hero'||a.kind==='merc'||!a.dead);for(const w of (G.walls||[]).slice()){w.t-=dt;if(w.flash>0)w.flash-=dt;if(w.t<=0||w.hp<=0)dropWall(w);}}
/* ===== 길동무 ===== */
const mercW={hammer:1.45,poker:1,staff:.55,gloves:1};
function mercStats(){const c=S.merc.cur,D=MERC[c],E=S.merc.eq[c]=S.merc.eq[c]||{},L=S.lv;const M={};for(const k in E){const it=E[k];if(!it||L<it.rq)continue;const m=itemMods(it).M;for(const q in m)M[q]=(M[q]||0)+m[q];}
  const F={},sc=mercSets();for(const i in sc)for(const n in SETS[i].b)if(sc[i]>=n){const b=SETS[i].b[n];for(const q in b[0])M[q]=(M[q]||0)+b[0][q];for(const q in b[2]||{})F[q]=(F[q]||0)+b[2][q];}
  const g=k=>M[k]||0;const wp=E.weapon;
  const std=80+14*L+.1*L*L,par=1+S.par.lv*.005,mp=1+P.M.mercP/100;let df=0;for(const k in E)if(E[k])df+=itemDef(E[k]);
  let base=WPN(L)*D.w*(.5+.012*L+.0007*L*L)*1.25;if(wp&&wp.lo){const w=(wp.lo+wp.hi)/2*enM(wp)+g('atkF'),e=wp.em*enM(wp)+g('atkF');base*=.7+.55*Math.max(w/(WPN(L)*1.2),e/WPN(L))*(1+g('wpnP')/100)/1.15;}base*=(1+(g('allP')+g('skD')+Math.max(g('fireP'),g('ashP'),g('wpSkP')))/100)*par*mp*1.6;
  return {mhp:Math.round((std*D.hp+g('life')*2)*(1+g('lifeP')/100)*par*mp*(1+Math.min(1.5,df/(60+10*L)))),atk:base,mf:g('mf')/2,M,F,sets:sc};}
/* 「한솥밥」 넷: 새벽이 먹을 때 길동무도 */
function mercShare(){const m=G.merc;if(!m||m.dead||!m.F.mshare)return;m.hp=Math.min(m.mhp,m.hp+m.mhp*m.F.mshare/100);text(m.x,m.y,'같이 먹자','#9ee08a');}
function mkMerc(){const c=S.merc.cur;if(!c){G.merc=null;return;}const h=G.hero,s=mercStats(),p=nearFree(G.m,h.x-1.2*(h.face||1),h.y);const lk=lookOf(c==='ina'?'ina_i':c==='haje'?'haje_y':c+'_l');const D=MERC[c];lk.pr=null;lk.wp=D.wt==='gloves'?null:D.wt;if(c==='jaetu')lk.s=1.35;lk.key='merc'+(lk.wp||'');
  const old=G.merc&&G.merc.c===c?G.merc:null;G.merc=Object.assign({kind:'merc',c,x:p.x,y:p.y,r:.3,a:0,an:'idle',af:0,st:{},cds:[0,3,5,0],hp:s.mhp},old?{hp:Math.min(old.hp,s.mhp),dead:old.dead,rev:old.rev,downT:old.downT,holdT:old.holdT}:{},s,{look:lk,x:p.x,y:p.y});if(S.merc.down&&!old){G.merc.dead=true;G.merc.downT=0;}G.merc.on=false;G.allies=G.allies.filter(a=>a.kind!=='merc');G.allies.push(G.merc);}
function mercRefresh(){if(!G.merc)return;const s=mercStats(),r=G.merc.hp/G.merc.mhp;Object.assign(G.merc,s);G.merc.hp=Math.min(G.merc.mhp,Math.max(1,G.merc.mhp*r));}
function mercFall(){const m=G.merc;m.hp=0;m.dead=true;m.rev=0;m.downT=0;m.an='sit';S.merc.down=true;log(MERC[m.c].n+'이(가) 무릎을 꿇었다. 「손 비벼 대기」를 곁에서 여섯 번, 또는 30초쯤 싸움을 멈추면 일어난다.'.replace('이(가)',josa(MERC[m.c].n,'이','가').slice(MERC[m.c].n.length)));}
function mercRise(r){const m=G.merc;m.dead=false;m.hp=m.mhp*r;S.merc.down=false;m.an='idle';text(m.x,m.y,'다시 섰다','#9ee08a',1);}
const mL=i=>{const need=[1,15,30,50][i];return S.lv<need?0:Math.min(15,1+Math.floor((S.lv-need)/4));};const m3=(l,a,b,c)=>l<=8?LERP(a,b,(l-1)/7):LERP(b,c,(l-8)/7);
function mHit(q,pct,ty){const m=G.merc;const c=R()<.08+(m.F.mcrit||0)/100+(G.hero.bf.mcrit?.05:0);hurtMob(q,m.atk*pct/100*R.range(.9,1.1)*(c?1.6:1),ty,{src:'m',crit:c});}
function updMerc(dt){const m=G.merc,h=G.hero;if(!m)return;fall(G.m,m,dt);if(m.flash>0)m.flash-=dt;if(m.pott>0){const d=Math.min(dt,m.pott),v=m.potv*d/m.pott;m.potv-=v;m.pott-=d;if(!m.dead)m.hp=Math.min(m.mhp,m.hp+v);}
  if(m.dead){m.an='sit';m.af=0;if(!h.fight&&!G.boss){m.downT=(m.downT||0)+dt;if(m.downT>30)mercRise(.3);}return;}
  if(m.brace>0)m.brace-=dt;const l4=mL(3);const near=dist(m,h)<6;if(l4&&near&&!h.dead){const id='aura_'+m.c;const A={dura:{defP:m3(l4,25,40,60),dr:m3(l4,4,6,8)},seori:{crit:m3(l4,4,6,8)},ina:{manaReg:m3(l4,25,40,55),cdr:m3(l4,3,4,6)},haje:{resAll:m3(l4,8,12,16)},pori:{mf:m3(l4,15,25,35)+m.mf,gold:m3(l4,20,35,50)},jaetu:{fireP:m3(l4,10,15,20),ashP:m3(l4,10,15,20)}}[m.c];const au=m.F.maura||0;if(!h.bf[id]||h.bf[id].au!==au){if(au)for(const k in A)A[k]*=1+au/100;buff(id,3,A,{au});}else h.bf[id].t=3;}
  m.hp=Math.min(m.mhp,m.hp+m.mhp*(h.fight?.01:.05)*dt);for(let i=0;i<4;i++)m.cds[i]-=i?dt/(1-(m.F.mcdr||0)/100):dt;const d=dist(m,h);m.offT=Math.abs(m.y-h.y)>2&&h.on?(m.offT||0)+dt:0;if(d>16||m.offT>4&&!h.fight){const p=nearFree(G.m,h.x-h.face,h.y);m.x=p.x;m.y=p.y;m.on=false;m.offT=0;}
  if(m.act){m.act.t+=dt;m.af=CL(m.act.t/m.act.T,0,.99);if(!m.act.done&&m.act.t>m.act.T*.45){m.act.done=true;m.act.f();}if(m.act.t>=m.act.T)m.act=null;return;}
  /* 표적 */
  let tg=null,bs=1e9;const lead=S.merc.st===0?9:S.merc.st===2?5:7;if(!h.dead)for(const q of G.mobs){if(q.dead||q.hid||q.asleepBoss||q.inv>0)continue;const dh=dist(q,h);if(dh>lead+3)continue;if(!q.ag&&!(S.merc.st===0&&dh<6))continue;let s=dist(q,m)-(q.tg===h?3:0)-(q.hurtBy==='h'?2:0);if(s<bs){bs=s;tg=q;}}
  const rgd={pori:1.8,seori:8,dura:1.8,ina:7,haje:6.5,jaetu:2}[m.c];const go=(f,an,T)=>{m.act={t:0,T:T||.5,f,done:false};m.an=an||'atk';if(tg)m.a=ang(m,tg);};
  const l1=mL(0),l2=mL(1),l3=mL(2);const fightNow=tg&&dist(tg,m)<10;
  /* 돕는 기술 */
  if(l2&&m.cds[1]<=0&&fightNow){const c=m.c;if(c==='dura'&&(m.hp<m.mhp*.7||tg.rank>=2)){m.cds[1]=18;m.brace=6;text(m.x,m.y,'버티고 서기','#d9c9a0');}
    else if(c==='seori'){m.cds[1]=12;const q=G.mobs.filter(z=>!z.dead&&dist(z,m)<9).sort((a,b)=>b.hp-a.hp)[0];if(q){q.st.mark=8;q.markV=m3(l2,10,14,18);text(q.x,q.y,'저기요','#ffe27a');}}
    else if(c==='ina'&&nearMobs(m.x,m.y,4).length>2){m.cds[1]=20;go(()=>{ring(m.x,m.y,4,'#bfeef6',.5);snd('bell');for(const q of nearMobs(m.x,m.y,4))sleepCC(q,m3(l2,2,2.6,3.2));},'cast');return;}
    else if(c==='haje'){m.cds[1]=12;const x=tg.x,y=tg.y;go(()=>{ring(x,y,2.5,'#bfeef6',.5);for(const q of nearMobs(x,y,2.5)){q.st.cut=6;q.cutV=m3(l2,8,12,16);}},'cast');return;}
    else if(c==='pori'&&h.hp<P.life*.35){m.cds[1]=25;h.quilt=Math.max(h.quilt||0,P.life*m3(l2,15,22,30)/100);h.quiltT=12;h.quiltM=h.quilt;text(m.x,m.y,'두고 안 가요','#ffe9b8',1);}
    else if(c==='jaetu'&&dist(tg,m)<4){m.cds[1]=9;const a=ang(m,tg);go(()=>{},'cast',2);for(let i=0;i<8;i++)later(i*.25,()=>{if(m.dead)return;G.fx.push({k:'flame',x:m.x,y:m.y,a,r:4,w:.45,t:0,T:.3});for(const q of nearMobs(m.x,m.y,4))if(angD(ang(m,q),a)<.5)mHit(q,m3(l2,45,65,85),'fire');for(const z of G.zones)if(z.furrow&&dist(z,m)<6){z.t=0;z.boost=1.5;}});return;}}
  if(l3&&m.cds[2]<=0&&fightNow){const c=m.c;if(c==='dura'){m.cds[2]=20;buff('forge',8,null,{v:m.atk*m3(l3,40,60,80)/100});text(m.x,m.y,'쇠 두드리기','#ff9a48');snd('hit');}else if(c==='seori'){m.cds[2]=14;const x=tg.x,y=tg.y;go(()=>{G.fx.push({k:'lob',x:m.x,y:m.y,x2:x,y2:y,t:0,T:.4,c:'#b5653f',s:3});later(.4,()=>{snd('boom');G.fx.push({k:'boom',x,y,r:2,c:'#ff9a48',t:0,T:.35});for(const q of nearMobs(x,y,2))mHit(q,m3(l3,200,280,360),'fire');});},'cast');return;}
    else if(c==='ina'){m.cds[2]=18;buff('beat',8,{ias:m3(l3,12,18,24),fcr:m3(l3,12,18,24)});text(m.x,m.y,'하나, 둘','#bfeef6',1);snd('bell');}else if(c==='haje'){m.cds[2]=26;h.sure=3;text(m.x,m.y,'세지 말고 봐','#bfeef6',1);}else if(c==='pori'){m.cds[2]=25;buff('step',10,{ms:m3(l3,12,16,20)},{pot:m3(l3,20,30,40)});text(m.x,m.y,'걸음 셋!','#ffe9b8');}else if(c==='jaetu'&&h.mp<P.mana*.5){m.cds[2]=25;h.mp=Math.min(P.mana,h.mp+P.mana*m3(l3,20,28,36)/100);text(m.x,m.y,'나눠 줘도 안 줄어','#ffb050',1);snd('warm');}}
  if(tg){const dd=dist(tg,m)-tg.r;if(dd<rgd&&(rgd<3||los(G.m,m.x,m.y,tg.x,tg.y))){if(m.cds[0]<=0){const a=ang(m,tg),t0=tg;m.a=a;const c=m.c;
          if(c==='dura'){m.cds[0]=1.9;go(()=>{snd('hit');G.fx.push({k:'arc',x:m.x,y:m.y,a,r:2,w:1,c:'#e8e2d8',t:0,T:.2});for(const q of nearMobs(m.x,m.y,2.1))if(angD(ang(m,q),a)<1.1){mHit(q,m3(l1,140,200,260)*.62,'phys');q.tauntA=m;q.tauntT=1.5;}});}
          else if(c==='seori'){m.cds[0]=1;go(()=>shot({from:'m',k:'needle',x:m.x,y:m.y,vx:Math.cos(a)*13,vy:Math.sin(a)*13,life:.75,r:.25,pierce:1,hit:q=>mHit(q,m3(l1,110,160,210),'phys')}),'atk',.4);}
          else if(c==='ina'){m.cds[0]=1.6;go(()=>{snd('bell');let q=t0;const S1=new Set();for(let i=0;i<3&&q;i++){S1.add(q);mHit(q,m3(l1,90,130,170),'phys');ring(q.x,q.y,.8,'#bfeef6',.25);q=G.mobs.find(z=>!z.dead&&!S1.has(z)&&dist(z,t0)<4);}},'cast');}
          else if(c==='haje'){m.cds[0]=1.8;go(()=>{G.fx.push({k:'beamline',x:m.x,y:m.y,a,len:7,c:'#ffe9b8',t:0,T:.25});snd('zap');for(const q of G.mobs)if(!q.dead&&inTele({k:'line',x:m.x,y:m.y,a,len:7,w:.6},q))mHit(q,m3(l1,150,215,280),'fire');},'cast');}
          else if(c==='pori'){m.cds[0]=1.1;go(()=>{G.fx.push({k:'arc',x:m.x,y:m.y,a,r:1.8,w:.9,c:'#ffc15e',t:0,T:.2});snd('swing');for(const q of nearMobs(m.x,m.y,1.9))if(angD(ang(m,q),a)<1)mHit(q,m3(l1,120,170,220)*.8,'fire');});}
          else{m.cds[0]=3.5;const x=t0.x,y=t0.y;go(()=>{m.x=LERP(m.x,x,.6);m.y=floorY(G.m,m.x,Math.min(m.y,y));m.on=false;snd('slam');shake(2);G.fx.push({k:'boom',x,y,r:2,c:'#ff9a48',t:0,T:.35});for(const q of nearMobs(x,y,2.1))mHit(q,m3(l1,180,250,320),'fire');});}return;}
        m.an='idle';m.af=(m.af+dt*.4)%1;if(rgd>3&&dd<2.5)step(m,-Math.cos(ang(m,tg)),0,dt,3);return;}
    chase(m,tg.x,tg.y,dt,4.6);return;}
  const keep=S.merc.st===0?1.5:S.merc.st===2?3.2:2.2;if(d>keep)chase(m,h.x,h.y,dt,d>5?Math.max(7,P.ms*1.4):Math.max(4,P.ms*1.12));else{m.an='idle';m.af=(m.af+dt*.4)%1;}}
/* 걷기 공용: 땅에 붙은 것은 좌우로만, 나는 것은 아무 데로나 */
function step(e,vx,vy,dt,sp){const ox=e.x,oy=e.y;if(!e.fly){vx=Math.abs(vx)<.08?0:vx<0?-1:1;vy=0;if(!vx){e.an='idle';return true;}}moveBody(G.m,e,vx*sp*dt,vy*sp*dt);const mv=hyp(e.x-ox,e.y-oy);e.an='walk';e.af=(e.af+mv*.4)%1;return mv>sp*dt*.3;}
function chase(e,tx,ty,dt,sp){if(e.fly){const d=hyp(tx-e.x,ty-.3-e.y)||1;e.a=Math.atan2(ty-e.y,tx-e.x);step(e,(tx-e.x)/d,(ty-.3-e.y)/d,dt,sp);return;}
  const v=navTo(G.m,e,tx,ty),d=v.x-e.x;if(v.jump&&e.on&&(e.jpT||0)<G.t){e.jpT=G.t+(e.kind==='merc'?.3:1.1);jump(e,v.jump);}if(v.drop&&(e.jpT||0)<G.t){e.jpT=G.t+.6;dropDown(e);}
  if(Math.abs(d)<.12){e.an='idle';return;}e.a=d<0?Math.PI:0;step(e,d,0,dt,sp);}
