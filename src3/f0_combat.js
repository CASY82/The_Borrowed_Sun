/* ===== 싸움의 바탕 — 피해 · 상태 · 탄 · 예고 · 바닥 · 떨어뜨리기 ===== */
const inSafe=(x,y)=>{const L=G.m&&!G.noSafe?G.m.safe:[];for(const s of L)if(Math.abs(s.x-x)<s.r)return s;return null;};
const questDone=id=>!!(S&&S.q[id]&&S.q[id].s===2);
const ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const dirOf=a=>((Math.round(a/(Math.PI/4))%8)+8)%8;
const angD=(a,b)=>{let d=(a-b)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return Math.abs(d);};
function text(x,y,s,c,big){if(!S.opt.num&&/^[\d만억.,]+$/.test(s))return;if(G.fx.length>260)return;G.fx.push({k:'txt',x:x+R.range(-.25,.25),y,s,c,t:0,T:big?1.1:.75,big,z:26});}
function spark(x,y,z,c,n,v){if(G.fx.length>240)return;for(let i=0;i<n;i++){const a=R()*TAU,s=R.range(.4,1)*(v||2);G.fx.push({k:'p',x,y:y-.05,z,vx:Math.cos(a)*s,vy:0,vz:R.range(10,40)+Math.sin(a)*s*8,c:Array.isArray(c)?R.pick(c):c,t:0,T:R.range(.3,.65)});}}
const ring=(x,y,r,c,T)=>G.fx.push({k:'ring',x,y,r,c,t:0,T:T||.35});
const shake=n=>{if(S.opt.shake)G.shake=Math.max(G.shake||0,n);};
const TYC={phys:'#f3ead8',fire:'#ffb050',ash:'#cfc8c0',cold:'#a9dcf5'};
const nearMobs=(x,y,r)=>G.mobs.filter(m=>!m.dead&&!m.hid&&(m.x-x)*(m.x-x)+(m.y-y)*(m.y-y)<(r+m.r)*(r+m.r));
/* 내가 주는 피해 한 번 */
function heroRoll(ty,pct,o){o=o||{};const M=P.M,h=G.hero,wp=ty==='phys'||o.w;let b=wp?R.range(P.lo,P.hi):P.em*R.range(.9,1.1);
  let inc=M.allP+(o.basic?0:M.skD)+(ty==='phys'?M.wpSkP:(o.w?M.wpSkP*.4:0)+(ty==='fire'?M.fireP:ty==='ash'?M.ashP+(M.per*(h.ash||0)/10):M.coldP))+(o.proj?M.projP:0)+(h.orb||0)*3;
  if(h.bf.trophy)inc+=h.bf.trophy.n*3;let d=b*pct/100*(1+(wp?(P.wk==='bow'?P.dex:P.str):P.ene)/200)*(1+inc/100)*(1+(o.syn||0)/100)*(1+M.pdmg/100)*(o.mul||1)*(1.15+.013*S.lv);
  let cr=P.crit;if((h.sure>0||o.crit)&&!o.dot)cr=100;const crit=!o.dot&&!o.nocrit&&R()*100<cr;if(crit)d*=P.critD/100;return {d,crit,ty};}
/* 둘레의 적 수(여섯까지). 한 번 센 값을 잠깐 쓴다 */
let cwT=-1,cwN=0;const crowdN=()=>{if(Math.abs(G.t-cwT)>.2){cwT=G.t;cwN=Math.min(6,nearMobs(G.hero.x,G.hero.y,5).length);}return cwN;};
function hitChance(m){const df=(10+7*m.lv);return CL(P.ar/(P.ar+df)*2*S.lv/(S.lv+m.lv),.4,.95);}
/* 내 기술이 적 하나에 닿음 */
function heroHit(m,ty,pct,o){o=o||{};if(m.dead)return 0;const h=G.hero;if(ty==='phys'&&!o.sure&&R()>hitChance(m)){text(m.x,m.y,'빗나감','#9a948c');return 0;}
  const r=heroRoll(ty,pct,o);let d=r.d;const M=P.M;if(M.exeP&&m.hp<m.mhp*.35)d*=1+M.exeP/100;if(M.farP&&Math.abs(m.x-h.x)>5)d*=1+M.farP/100;if(M.vsCC&&(m.st.chill>0||m.st.stun>0||m.st.root>0||m.st.sleep>0))d*=1+M.vsCC/100;if(M.crowd)d*=1+M.crowd*crowdN()/100;if(P.F.vsfam&&(S.eq.off&&S.eq.off.uq===1&&m.fam==='rime_crab'||S.eq.belt&&S.eq.belt.uq===9&&m.fam==='ring_cog'))d*=1.45;if(P.F.vsname&&m.rank>=2)d*=1.2;if(P.F.vsstun&&m.st.stun>0)d*=1.25;if(h.slideT>0)d*=1.3;
  const dealt=hurtMob(m,d,ty,{crit:r.crit,src:'h',dot:o.dot,back:o.back});
  if(!o.dot){const now=G.t;if(h.lhT!==Math.floor(now)){h.lhT=Math.floor(now);h.lhN=0;}
    if(h.lhN<10&&P.M.lifeHit){h.lhN++;heal(P.M.lifeHit);}if(P.M.manaHit&&h.lhN<=10)h.mp=Math.min(P.mana,h.mp+P.M.manaHit);
    if(!o.sec){if(P.M.addFire)hurtMob(m,P.M.addFire*R.range(.8,1.2),'fire',{src:'h',q:1});if(P.M.addCold){hurtMob(m,P.M.addCold*R.range(.8,1.2),'cold',{src:'h',q:1});chill(m,2);}const B=h.bf.forge;if(B&&ty==='phys')hurtMob(m,B.v,'fire',{src:'m',q:1});}
    if(ty==='phys'&&P.M.stunC&&R()*100<P.M.stunC)stun(m,.7);
    if(r.crit&&ty==='fire')burn(m,r.d*(30+P.M.burn)/100,3);if(r.crit&&P.F.brush)h.brush=1;
    if(ty==='phys'&&h.bf.bone&&!o.echo){const x=m.x,y=m.y;h.boneHit=.3;const bv=h.bf.bone.v;later(.25,()=>{G.fx.push({k:'fist',x,y,t:0,T:.3});for(const q of nearMobs(x,y,1.6))heroHit(q,'phys',bv,{echo:1,sec:1,sure:1,syn:syn('bone_hand')});});}
    else if(ty==='phys'&&P.F.procbone&&!o.echo&&R()*100<P.F.procbone){const x=m.x,y=m.y;later(.2,()=>{G.fx.push({k:'fist',x,y,t:0,T:.3});for(const q of nearMobs(x,y,1.6))heroHit(q,'phys',60,{echo:1,sec:1,sure:1});});}}
  return dealt;}
/* 적이 피해를 입음 */
function hurtMob(m,d,ty,o){o=o||{};if(m.dead||m.inv>0||m.asleepBoss||m.boss&&!m.ag&&G.hero.safe)return 0;if(m.spawnT>0)return 0;
  let rs=(m.res[ty]||0);if(o.src==='h'&&ty!=='phys')rs-=P.M.pierce;if(m.st.cut>0)rs-=m.cutV;rs=CL(rs,-50,75);d*=1-rs/100;if(ty==='phys')d*=1;
  if(m.st.mark>0)d*=1+m.markV/100;if(m.ai==='guard'&&!o.dot&&o.src&&m.act==null&&angD(m.a,ang(m,G.hero))<1.1&&o.src==='h')d*=.55;if(m.shell>0)d*=.25;if(m.vuln)d*=m.vuln;if(m.frozenB>0)d*=.2;
  if(m.el&&m.el.includes('shared')&&m.pack){const L=G.mobs.filter(q=>q.pack===m.pack&&q!==m&&!q.dead);if(L.length&&!o.shr){const s=d*.4/L.length;d*=.6;for(const q of L)hurtMob(q,s,ty,{shr:1,q:1});}}
  if(m.quilt>0){const a=Math.min(m.quilt,d);m.quilt-=a;d-=a;}
  d=Math.max(0,d);m.hp-=d;if(o.src)m.hurtBy=o.src;m.hitT=G.t;if(!o.dot){m.flash=.09;if(m.zz){m.zz=false;}if(m.st.sleep>0){m.slD=(m.slD||0)+d;if(m.slD>m.mhp*.15)m.st.sleep=0;}}
  if(!o.q||o.crit){m.dn=(m.dn||0)+d;m.dc=m.dc||o.crit;m.dty=ty;}else m.dn=(m.dn||0)+d;
  aggro(m);if(m.onHurt)m.onHurt(d,o);
  if(m.el&&!o.dot&&!o.q&&m.el.includes('still_warm')&&(m.swT||0)<G.t){m.swT=G.t+.6;const b=R()*TAU;for(let i=0;i<4;i++)eShot(m,b+i*TAU/4,5,{dmg:m.dmg*.5,ty:'fire',life:.9,k:'ember'});}
  if(m.ai==='blink'&&!o.dot&&(m.blT||0)<G.t&&m.hp>0){m.blT=G.t+3;const a=R()*TAU,p=nearFree(G.m,m.x+(Math.cos(a)<0?-1:1)*4.5,m.y);if(p&&!inSafe(p.x,p.y)){spark(m.x,m.y,10,'#dff1f2',6);m.x=p.x;m.y=p.y-(m.fly?1:0);m.on=false;m.cd=Math.min(m.cd,.5);}}
  if(m.ai==='swarm'&&m.fam==='ash_gull'&&!o.dot){m.scat=.6;m.scA=R()*TAU;}
  if(m.ai==='martyr'&&m.hp<m.mhp*.3&&m.hp>0&&!m.mt){const q=G.mobs.filter(z=>!z.dead&&z!==m&&z.ai!=='martyr'&&dist(z,m)<6)[0];if(q){m.mt=q;m.act=null;}}
  if(m.hp<=0){if(m.boss){m.hp=0;if(bossDown(m))return d;}sleepMob(m,o.src);}return d;}
function flushDmg(m){if(m.dn>0){text(m.x,m.y,shortN(Math.max(1,m.dn)),m.dc?'#ffe27a':TYC[m.dty]||'#fff',m.dc);}m.dn=0;m.dc=false;}
const aggro=m=>{if(!m.ag){m.ag=true;for(const q of G.mobs)if(!q.ag&&!q.dead&&q.pack===m.pack&&m.pack){q.ag=true;}}};
function ccOk(m,k,t){if(m.dead)return 0;m.ccN=m.ccN||{};const c=m.ccN[k];if(c&&G.t-c.t<5){c.n++;c.t=G.t;if(c.n>=3)return 0;return t/2;}m.ccN[k]={n:1,t:G.t};return t;}
function stun(m,t){if(m.rank>=2)t*=.4;t=ccOk(m,'stun',t);if(t>0){m.st.stun=Math.max(m.st.stun||0,t);if(!m.boss)m.act=null;}}
function sleepCC(m,t){if(m.boss||m.rank>=2){m.st.slow=2;m.slowV=40;return;}t=ccOk(m,'sleep',t);if(t>0){m.st.sleep=Math.max(m.st.sleep||0,t);m.slD=0;m.act=null;}}
const chill=(m,t)=>{m.st.chill=Math.max(m.st.chill||0,t);};
const burn=(m,tot,T)=>{const dps=tot/T;if(!(m.st.burn>0)||dps>=m.burnD){m.burnD=dps;m.st.burn=T;}};
const rot=(m,tot,T)=>{const dps=tot/T;if(!(m.st.rot>0)||dps>=m.rotD){m.rotD=dps;m.st.rot=T;}};
function knock(m,a,d){if(m.boss||m.spd===0||m.family==='tower')return;if(m.rank>=2)d*=.5;const s=Math.cos(a)<0?-1:1,n=Math.ceil(d/.25);for(let i=0;i<n;i++)moveBody(G.m,m,s*.25,0);if(m.on&&d>.8&&!m.pf)jump(m,6);}
/* 재우기 */
function sleepMob(m,src){if(m.dead)return;m.dead=true;m.deadT=0;m.hp=0;flushDmg(m);const h=G.hero;S.kills++;if(m.rank>=2)S.rares++;
  spark(m.x,m.y,8,['#8f8b88','#c9c4bd','#5d5856'],m.rank>=2?18:7,2.4);snd(m.rank>=2?'sleepBig':'sleep');
  const X=gainXp(MXP(m.lv)*m.xp*m.expM,m.lv);if(m.rank>=2||S.opt.xpn)text(m.x,m.y-.4,'+'+shortN(X),'#b9a4e8');
  if(P.M.lifeKill)heal(P.M.lifeKill);if(P.M.manaKill)h.mp=Math.min(P.mana,h.mp+P.M.manaKill);if(P.F.danbi&&R()<.02){h.mp=P.mana;text(h.x,h.y,'불씨가 살아났다','#ffb050',1);}
  if(m.st.burn>0){if(P.F.burnheal)heal(P.life*.015);const sp=sl('spread_fire');if(sp&&(m.spr||0)<2){let n=0;for(const q of nearMobs(m.x,m.y,3)){if(q===m||n>=4)continue;n++;q.spr=(m.spr||0)+1;burn(q,m.burnD*3*skV('spread_fire',sp,'sp')/100,3);G.fx.push({k:'hop',x:m.x,y:m.y,x2:q.x,y2:q.y,t:0,T:.3,c:'#ff9a48'});}}}
  if(m.st.rot>0){if(sl('old_ash'))h.ash=Math.min(P.ashMax,h.ash+2);if(P.F.naruset&&(h.nsT||0)<G.t){h.nsT=G.t+.25;footStamp(m.x,m.y,180,0);}}
  if(P.F.orbit&&R()<.05){h.orb=Math.min(6,(h.orb||0)+1);h.orbT=20;}if(P.F.chisel&&m.rank>=2){const n=Math.min(10,(h.bf.trophy?h.bf.trophy.n:0)+1);buff('trophy',60,null,{n});}
  if(m.el){if(m.el.includes('frozen')){const x=m.x,y=m.y,d=m.dmg*1.4;tele('circle',x,y,{r:2.5,T:1,dmg:d,ty:'cold',chill:3});}}
  if(m.pack)for(const q of G.mobs)if(q.pack===m.pack&&!q.dead&&q.el&&q.el.includes('next_turn')&&q!==m&&(q.ntn||0)<6){q.ntn=(q.ntn||0)+1;q.dmg*=1.08;q.spd*=1.04;text(q.x,q.y,'다음 차례','#ff8a6a');}
  if(!m.noloot)dropFrom(m);mobSpecialDeath(m);onKillQuest(m);fieldKill(m);if(G.rift)riftKill(m);if(m.boss)bossGone(m);}
/* 치유·온기 */
function heal(v,show){const h=G.hero;if(h.dead)return;if(h.st.rot>0)v*=.7;const b=h.hp;h.hp=Math.min(P.life,h.hp+v);if(show&&h.hp-b>1)text(h.x,h.y,'+'+shortN(h.hp-b),'#9ee08a');}
function buff(id,t,m,ex){const h=G.hero;h.bf[id]=Object.assign({t,T:t,m},ex||{});if(m)G.dirty=true;}
const LATER=[];const later=(t,f)=>LATER.push({t:G.t+t,f,m:G.m});
/* 나(또는 편)이 맞음 */
function hurtHero(d,ty,src,o){o=o||{};const h=G.hero;if(h.dead||h.inv>0||G.cut)return 0;if(G.god)return 0;d*=R.range(.85,1.15);
  if(src&&src.st&&src.st.weak>0)d*=1-src.weakV/100;if(h.guardHit&&!o.dot){h.guardHit=0;G.fx.push({k:'txt',x:h.x,y:h.y,s:'내가 볼게',c:'#ffe27a',t:0,T:.8,z:30});return 0;}
  if(!o.dot){let dg=P.M.dodge;for(const k in h.bf)if(h.bf[k].dodge)dg+=h.bf[k].dodge;if(dg&&R()*100<Math.min(65,dg)*(o.big?.6:1)){text(h.x,h.y,'피함','#cfe0f0');return 0;}}
  if(!o.dot&&!o.big&&ty==='phys'&&P.block&&R()*100<P.block){d*=.3;text(h.x,h.y,'막음','#c9d8e8');snd('block');if(P.F.blockms)buff('blk',2,{ms:20});if(P.F.knob&&(h.knT||0)<G.t){h.knT=G.t+4;h.inv=.5;}}
  if(ty==='phys'){const ml=src&&src.lv||G.areaLv;d*=1-Math.min(.75,(h.sunder>G.t?.5:1)*P.def/(P.def+60+10*ml));d=Math.max(d*.35,d-P.dr);}else d*=1-P.res[ty]/100;
  let red=Math.floor(h.ash/10)*1+(P.wk==='hammer'?18:P.wk==='sword'?15:P.wk==='poker'&&S.cls!=='mag'?10:P.wk==='bow'?4:0)+(P.M.red||0);/* 붙어 싸우는 무기는 맷집이 있다 */for(const k in h.bf)if(h.bf[k].dr)red+=h.bf[k].dr;if(P.F.clayset&&h.bf.clay)red+=12;if(P.F.still&&h.stillT>1)red+=15;if(P.F.ash100&&h.ash>=100)red+=12;if(P.F.turnset&&G.merc&&!G.merc.dead&&dist(h,G.merc)<6)red+=15;if(P.F.lowdef&&h.hp<P.life*.35)red+=15;d*=1-Math.min(65,red)/100;
  d=Math.max(1,d);if(o.cap!==0)d=Math.min(d,P.life*(o.dot?.12:.45));
  const tt=h.bf.turns;if(tt&&G.merc&&!G.merc.dead){const s=d*tt.v/100;d-=s;hurtMerc(s*.4,src);}
  if(h.quilt>0){const a=Math.min(h.quilt,d*.6);h.quilt-=a;d-=a;if(h.quilt<=0)spark(h.x,h.y,14,'#a8a49c',8);}
  const vl=h.bf.veil;if(vl){const s=Math.min(d*vl.v/100,h.mp/.6);h.mp-=s*.6;d-=s;}
  if(src?.sunBoss===0&&!src.dead)src.hp=Math.min(src.mhp,src.hp+Math.min(src.mhp*.01,d*2));
  if(src?.sunBoss===1&&ty==='phys'){h.sunder=G.t+5;text(h.x,h.y,'방어 효율 절반 · 5초','#ff8055',1);}
  h.hp-=d;if(h.bf.stand&&h.hp<1)h.hp=1;h.hurtT=G.t;if(!o.dot){h.flash=.12;text(h.x,h.y,shortN(d),'#ff7a6a');snd('hurt');if(d>P.life*.1&&(h.fhT||0)<G.t){h.fhT=G.t+1.5;h.stag=.35/(1+P.M.fhr/100);}
    if(P.F.bellproc&&R()*100<P.F.bellproc){ring(h.x,h.y,4,'#a9dcf5');for(const q of nearMobs(h.x,h.y,4))hurtMob(q,heroRoll('cold',250,{sec:1}).d,'cold',{src:'h'});}
    if(P.F.autovent&&h.hp<P.life*.5&&(h.avT||0)<G.t&&h.hp>0){h.avT=G.t+8;doVent(Math.max(1,sl('vent')));}}
  if(o.chill)heroSt('chill',o.chill);if(o.rot)heroSt('rot',4,o.rot);if(o.burn)heroSt('burn',3,o.burn);if(o.stun)heroSt('stun',Math.min(1,o.stun));if(o.root)heroSt('root',o.root);if(o.drain)h.mp=Math.max(0,h.mp-P.mana*o.drain);
  if(o.contact&&h.bf.clay&&src&&src.hp&&(h.clT||0)<G.t){h.clT=G.t+.5;heroHit(src,'fire',h.bf.clay.v*(P.F.clayset?3:1),{sec:1,w:S.cls==='war'});}
  if(o.contact&&src&&src.hp>0){if(h.bf.thorn&&(h.thT||0)<G.t){h.thT=G.t+.25;fxP('slash',h.x,h.y-.5,{a:ang(h,src),r:1.6,flip:1,c:'#d9c9a0',c2:'#fff',T:.16});heroHit(src,'phys',h.bf.thorn.v,{sec:1,sure:1});}if(h.bf.icecoat&&(h.icT||0)<G.t){h.icT=G.t+.5;heroHit(src,'cold',h.bf.icecoat.v,{sec:1});chill(src,3);}}
  if(h.hp<=0){if(P.F.cheat&&(h.chT||0)<G.t){h.chT=G.t+120;h.hp=P.life*.25;h.inv=1.2;text(h.x,h.y,'아직','#ffe27a',1);}else if(P.F.rabbit&&G.merc&&!G.merc.dead&&(h.rbT||0)<G.t){h.rbT=G.t+90;h.hp=P.life*.4;h.inv=1.2;text(h.x,h.y,'귀 한쪽을 다시 꿰맸다','#ffe27a',1);}else heroFall();}
  return d;}
function heroSt(k,t,v){const h=G.hero;if(k==='chill'&&P.F.nochill||k==='burn'&&P.F.noburn||k==='rot'&&P.F.norot||k==='stun'&&(P.F.ears||h.kimm>G.t))return;if(k==='chill')t*=1-Math.min(.6,P.M.unch/100);h.st[k]=Math.max(h.st[k]||0,t);if(v!=null)h[k+'D']=v;}
function hurtMerc(d,src){const m=G.merc;if(!m||m.dead)return;if(src&&src.st&&src.st.weak>0)d*=1-src.weakV/100;if(P.F.mercdr)d*=.75;if(P.F.turnset)d*=.85;if(m.F.mdr)d*=1-m.F.mdr/100;if(m.brace>0)d*=.5;if(G.hero.bf.turns)d*=.4;if(m.guardHit){m.guardHit=0;return;}m.hp-=d*.55;m.flash=.1;m.hurtT=G.t;if(m.hp<=0){if(m.F.mhold&&(m.holdT||0)<=G.t){m.holdT=G.t+60;m.hp=m.mhp*m.F.mhold/100;text(m.x,m.y,'뒤는 네가 봐','#ffe27a',1);}else mercFall();}}
/* 편(나·길동무·의자·모닥불)이 맞음 */
function hurtAlly(a,d,ty,src,o){if(a.kind==='hero')return hurtHero(d,ty,src,o);if(a.kind==='merc')return hurtMerc(d,src);if(a.hp!=null){a.hp-=d;a.flash=.1;if(a.hp<=0&&!a.dead){a.dead=true;a.onDead&&a.onDead();}}}
/* 예고 있는 공격: circle(r) cone(r,a,w=반각) line(len,w,a) ring(r,r2) */
/* 동그라미는 바닥에 붙은 반원이 된다. 뛰어넘을 수 있다 */
function tele(k,x,y,o){if(k==='circle'||k==='ring'){x=CL(x,1,G.m.w-1);y=floorY(G.m,x,y);}const z=Object.assign({k,x,y,t:0,T:.8,ty:'phys',dmg:0},o);G.tele.push(z);return z;}
function inTele(z,p){const dx=p.x-z.x,dy=p.y-z.y,d=hyp(dx,dy),r=p.kind==='hero'?.12:.25;if(z.k==='circle')return d<z.r+r;if(z.k==='ring')return d<z.r2&&d>z.r;if(z.k==='cone')return d<z.r+r&&angD(Math.atan2(dy,dx),z.a)<z.w;if(z.k==='line'){const c=Math.cos(z.a),s=Math.sin(z.a),u=dx*c+dy*s,v=-dx*s+dy*c;return u>-.3&&u<z.len+r&&Math.abs(v)<z.w+r;}return false;}
function updTele(dt){for(const z of G.tele){z.t+=dt;if(z.follow&&z.t<z.T-.35){z.x=z.follow.x;z.y=floorY(G.m,z.follow.x,z.follow.y);}if(z.t>=z.T&&!z.done){z.done=true;if(z.src&&(z.src.dead||z.src.st&&(z.src.st.stun>0||z.src.st.sleep>0)&&!z.src.boss)&&!z.keep)continue;
      if(z.dmg)for(const a of G.allies){if(a.dead||!inTele(z,a))continue;const safe=z.safe&&z.safe.some(s=>dist(s,a)<s.r);if(safe)continue;hurtAlly(a,z.dmg,z.ty,z.src,{chill:z.chill,burn:z.burn,rot:z.rot,stun:z.stun,root:z.root,big:z.big,contact:z.melee});if(z.push&&a.kind==='hero'&&!P.F.noknock&&!(G.hero.kimm>G.t)){const an=z.k==='line'||z.k==='cone'?z.a:ang(z,a);{const s=(Math.cos(an)<0?-1:1)*Math.sign(z.push);for(let i=0;i<Math.abs(z.push)*4;i++)moveBody(G.m,a,s*.25,0);}}}
      if(z.fx!==0){if(z.k==='circle'){ring(z.x,z.y,z.r,TYC[z.ty],.25);spark(z.x,z.y,2,z.ty==='cold'?'#cfe9f5':z.ty==='fire'?['#ff9a48','#ffd070']:'#a59c92',z.big?14:6,z.r*1.4);}if(z.big)shake(3);}
      if(z.on)z.on(z);}}
  G.tele=G.tele.filter(z=>z.t<z.T+.12);}
/* 바닥에 남는 것: from 'h' 나 · 'e' 적 */
function zone(o){const z=Object.assign({t:0,T:3,tk:.5,n:0,r:1.5,k:'fire'},o);G.zones.push(z);return z;}
const inZone=(z,p,e)=>z.len?inTele({k:'line',x:z.x,y:z.y,a:z.a,len:z.len,w:z.w},p):hyp(p.x-z.x,p.y-z.y)<z.r+(e||0);
function updZones(dt){for(const z of G.zones){z.t+=dt;if(z.upd)z.upd(z,dt);z.n+=dt;if(z.n>=z.tk){z.n-=z.tk;
      if(z.from==='h'||z.from==='m'){for(const m of G.mobs){if(m.dead||m.hid||!inZone(z,m,m.r*.6))continue;z.hit(m,z);}}
      else if(z.from==='e'){for(const a of G.allies)if(!a.dead&&inZone(z,a)){if(z.dmg)hurtAlly(a,z.dmg,z.ty||'fire',z.src,{dot:1});if(a.kind==='hero'){if(z.slow)heroSt('slow',.7);if(z.hit)z.hit(a,z);}}}}}
  G.zones=G.zones.filter(z=>z.t<z.T&&!z.dead);}
/* 탄 */
function shot(o){const s=Object.assign({t:0,life:1.2,r:.35,z:12,from:'e',hits:new Set()},o);if(G.shots.length<220)G.shots.push(s);return s;}
function eShot(m,a,v,o){return shot(Object.assign({x:m.x+Math.cos(a)*.5,y:m.y+Math.sin(a)*.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,src:m,ty:'ash',dmg:m.dmg*.8,k:'ashball',life:2},o));}
function updShots(dt){for(const s of G.shots){s.t+=dt;if(s.home){const a=ang(s,s.home),c=Math.atan2(s.vy,s.vx);let d=a-c;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;const v=hyp(s.vx,s.vy),n=c+CL(d,-s.turn*dt,s.turn*dt);s.vx=Math.cos(n)*v;s.vy=Math.sin(n)*v;}const px=s.x0!=null?s.x0:s.x;s.x0=null;s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.upd)s.upd(s,dt);
    if(s.t>s.life){s.dead=true;if(s.end)s.end(s);continue;}
    if(s.x<.5||s.x>G.m.w-.5||s.y<0){s.dead=true;if(s.end)s.end(s);continue;}
    const g=gY(G.m,s.x);if(s.roll){s.y=floorOf(G.m,s.x,s.y-1).y;s.y=Math.max(s.y,(s.py||0));s.py=0;}else if(s.y>g+.05&&!s.ghost){/* 땅을 스치면 땅을 따라가고, 내리꽂히면 사라진다 */if(Math.abs(s.vy)<Math.abs(s.vx)*1.3)s.y=g;else{s.dead=true;if(s.end)s.end(s);spark(s.x,g,6,'#a59c92',2,1);continue;}}
    const w=!s.ghost&&G.walls&&G.walls.find(w=>!w.gone&&!!w.foe===(s.from!=='e')&&Math.abs(s.x-w.x)<.4&&s.y>w.y-w.h&&s.y<w.y+1);if(w){w.hp-=s.dmg||MH(S.lv)*.25;w.flash=.1;s.dead=true;if(s.end)s.end(s);spark(s.x,s.y,10,'#a59c92',2,1);continue;}
    if(s.from==='e'){for(const a of G.allies){if(a.dead||a.kind==='hero'&&G.hero.inv>0)continue;if(Math.abs(a.x-s.x)<s.r+.3&&Math.abs(a.y-s.y)<s.r+.55){if(s.src&&s.src.st&&s.src.st.blind>0&&R()<.3){s.dead=true;text(a.x,a.y,'빗나감','#9a948c');break;}hurtAlly(a,s.dmg,s.ty,s.src,s.o||{});s.dead=true;if(s.end)s.end(s);break;}}}
    else{for(const m of G.mobs){if(m.dead||m.hid||s.hits.has(m)||/* 빠른 탄이 코앞의 적을 건너뛰지 않게 지나온 길까지 본다 */m.x<Math.min(px,s.x)-s.r-m.r||m.x>Math.max(px,s.x)+s.r+m.r||s.y<m.y-(m.boss?3.4:1.5)-s.r||s.y>m.y+.6+s.r)continue;if(m.refl>0&&!s.ghost){s.from='e';s.src=m;s.vx*=-1;s.vy*=-1;s.dmg=m.dmg*.7;s.ty='phys';s.t=0;s.life=1;s.o={};s.end=null;text(m.x,m.y,'되쏨','#bfeef6');break;}s.hits.add(m);s.hit(m,s);if(s.pierce>0){s.pierce--;continue;}if(!s.thru){s.dead=true;if(s.end)s.end(s);break;}}}}
  G.shots=G.shots.filter(s=>!s.dead);}
/* 떨어뜨리기 */
const DROPT={0:[.4,1,.12,.09,1,.005,.015,.006,'fine',.06],1:[.7,1,.2,.35,1,.02,.05,.02,'fine',.3],3:[.5,1,.14,.14,1,.008,.02,.008,'fine',.12],2:[1,3,2,1,3,.08,.2,.06,'old',.4],4:[1,5,2,1,4,.15,.35,.1,'old',1],5:[1,10,3,1,6,.4,1,.2,'clay',.25],box:[.35,1,.15,.06,1,.003,.01,0,'fine',.04],chest:[1,3,1,1,2,.05,.15,.03,'old',.3]};
const QT={n:[400,300,22,3],e:[160,130,9,1.7],r:[80,65,3.5,1],b:[40,35,2,1]};
function rollQ(tb,mf){const M=(P.mf||0)+(mf||0),f=(b,e)=>R()<(1+e/100)/b;const T=QT[tb];if(f(T[0],250*M/(M+250)))return 'unique';if(f(T[1],500*M/(M+500)))return 'set';if(f(T[2],600*M/(M+600)))return 'rare';if(f(T[3],M))return 'magic';return 'normal';}
const goldOf=lv=>R.range(.7,1.3)*(4+1.0*lv+.03*lv*lv);
const rollRune=lv=>{const L=RN.map((r,i)=>[i,r[1]<=lv?r[5]:0]).filter(a=>a[1]);return L.length?pickW(L):0;};
function dropAt(x,y,d){const a=R()*TAU,r=R.range(.3,1.2);let px=CL(x+Math.cos(a)*r*1.4,1,G.m.w-1),py=floorY(G.m,px,y);const o=Object.assign({x:px,y:py,t:0,id:R(),z:18},d);G.drops.push(o);if(G.drops.length>160)G.drops.splice(G.drops.findIndex(q=>!q.it||q.it.q==='normal'||q.it.q==='magic')||0,1);
  if(o.it&&(o.it.q==='unique'||o.it.q==='set')){snd('unique');G.fx.push({k:'beam',x:px,y:py,c:QC[o.it.q],t:0,T:2.2});}else if(o.rune!=null){snd('rune');}else if(o.it)snd('drop');return o;}
function loot(x,y,lv,tb,mul){const T=DROPT[tb];mul=mul||1;const qk=tb===5?'b':tb===2||tb===4||tb==='chest'?'r':tb===1?'e':'n';
  if(R()<T[0])dropAt(x,y,{gold:Math.round(goldOf(lv)*T[1]*(1+P.gold/100)*(G.goldMul||1))});
  let n=T[2]>=1?T[2]:R()<T[2]?1:0;for(let i=0;i<n;i++){const q=R();dropAt(x,y,{it:mkPotion(q<.06?'mix':q<.56?'life':'mana',lv)});}
  n=T[3]>=1?T[4]:R()<Math.min(.9,T[3]*mul)?1:0;for(let i=0;i<n;i++){const q=rollQ(qk,0);const it=genItem(lv,q);if(q==='set'&&R()<.5){const ms=genMercSet(lv);if(ms)dropAt(x,y,{it:ms});}if(P.F.sockluck&&it.q==='normal'&&!it.soc&&BASE[it.b].soc&&R()<.35)it.soc=1;dropAt(x,y,{it});}
  if(R()<T[5]*mul)dropAt(x,y,{rune:rollRune(lv)});if(R()<T[6]*mul){const g=lv<25?0:lv<50?(R()<.35?1:0):R()<.35?2:1;dropAt(x,y,{gem:R.pick(['r','b','a','c'])+g});}if(R()<T[7]*mul)dropAt(x,y,{it:genCharm(lv)});if(R()<T[9]*mul)dropAt(x,y,{mat:T[8]});if((tb===2||tb===4)&&R()<.5)dropAt(x,y,{mat:'fine',n:2});if(tb===5){dropAt(x,y,{mat:'old',n:2});}lootWork(x,y,lv,tb,mul);}
function dropFrom(m){sunDrop(m);if(G.rift){riftDrop(m);return;}const tb=m.boss?5:m.rank;loot(m.x,m.y,m.lv,tb,(m.dropM||1)*(G.dropMul||1));
  if(m.rank===2&&!S.q._firstRare&&S.lv<=8){S.q._firstRare={s:9};dropAt(m.x,m.y,{it:genItem(Math.max(3,m.lv),'rare',{b:CLASS[S.cls].wp[0]})});}
  if(m.boss){const id=m.def.id;if(!S.bossK[id]){dropAt(m.x,m.y,{it:genItem(m.lv,R()<.5?'unique':'set')});const ms=R()<.35&&genMercSet(m.lv);if(ms)dropAt(m.x,m.y,{it:ms});}const nm=(m.def.drop||'').match(/(신발|장갑|머리|투구|모자|허리띠|무기|망치|꼬챙이|등잔대|방패|화로|목걸이|반지|몸|갑옷|옷)[^·(]*·희귀/);if(nm){const b={신발:'boots',장갑:'gloves',머리:'head',투구:'head',모자:'head',허리띠:'belt',무기:CLASS[S.cls].wp[0],망치:S.cls==='war'?'hammer':CLASS[S.cls].wp[0],꼬챙이:S.cls==='arc'?'bow':'poker',등잔대:S.cls==='mag'?'staff':CLASS[S.cls].wp[0],방패:S.cls==='arc'?'gloves':'shield',화로:S.cls==='mag'?'pot':S.cls==='war'?'shield':'gloves',목걸이:'amulet',반지:'ring',몸:'body',갑옷:'body',옷:'body'}[nm[1]];const it=genItem(m.lv,'rare',{b});it.n=m.def.drop.split('(')[0].trim();dropAt(m.x,m.y,{it});}}}
const MATN={fine:'고운 재',old:'묵은 재',clay:'첫 가마 흙',...EN_MATN};
const dropName=d=>d.gold?fmt(d.gold)+' 단추':d.it?itN(d.it):d.scr?scName(d.scr):d.rune!=null?'글돌 「'+RN[d.rune][0]+'」':d.gem?GEMG[d.gem[1]]+' '+GEMN[d.gem[0]]+' 열석':d.mat?MATN[d.mat]+(d.n>1?' '+d.n:''):d.qi?d.qi:'';
const dropCol=d=>d.gold?'#d8c48a':d.it?(d.it.b==='potion'?'#d8a0a0':d.it.q==='normal'&&(d.it.soc||d.it.sup)?'#e4e4e0':QC[d.it.q]):d.scr?scCol(d.scr):d.rune!=null?'#ff9a48':d.gem?GEMC[d.gem[0]]:d.mat?'#b9aea2':'#ffe9b8';
const dropShown=d=>{if(d.gold||d.rune!=null||d.gem||d.mat||d.scr||d.qi)return true;const it=d.it;if(it.echo||it.af?.some(a=>a[4]==='초월'))return true;if(it.b==='potion')return S.opt.filt<2;if(S.opt.filt>=1&&it.q==='normal'&&!it.soc)return false;if(S.opt.filt>=2&&(it.q==='normal'||it.q==='magic')&&BASE[it.b].sl!=='charm')return false;return true;};
function takeDrop(d){if(d.gold){S.gold+=d.gold;text(G.hero.x,G.hero.y,'+'+fmt(d.gold),'#d8c48a');snd('gold');}
  else if(d.it){if(d.it.b==='potion'){if(!addPotion(d.it)){toast('가방에 자리가 없다');return false;}}else{if(!bagAdd(d.it)){if((G.fullT||0)<G.t){G.fullT=G.t+2;toast('가방에 자리가 없다. I 키로 가방을 정리하자');snd('no');}return false;}if(d.it.uq!=null)S.uq[d.it.uq]=1;if(d.it.q==='unique'||d.it.q==='set')log(QN[d.it.q]+' <b style="color:'+QC[d.it.q]+'">'+esc(d.it.n)+'</b>');}snd('pick');}
  else if(d.scr){giveScroll(d.scr);log('<b style="color:'+scCol(d.scr)+'">'+scName(d.scr)+'</b>');snd('rune');}else if(d.rune!=null){S.runes[d.rune]=(S.runes[d.rune]||0)+1;log('글돌 <b style="color:#ff9a48">「'+RN[d.rune][0]+'」</b>');snd('rune');}else if(d.gem){S.gems[d.gem]=(S.gems[d.gem]||0)+1;snd('pick');}else if(d.mat){S.mat[d.mat]+=d.n||1;snd('pick');}
  d.dead=true;G.drops=G.drops.filter(q=>!q.dead);refreshUI();return true;}
