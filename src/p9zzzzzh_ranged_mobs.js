/* ===== 원거리·마법 몬스터 (1탄·2탄 공용) =====
   규칙: 위아래로는 쏘지 않는다. 대상이 몹과 같은 줄(가로 일직선, 발 높이 차 ±14px 안)에 들어오고
   사거리 안이며 사이에 벽이 없을 때만 「기 모으기」(빛나는 예고) 뒤 가로로 공격한다. 가까이 붙으면 뒷걸음질한다.
   공격 방식 8갈래: 화살 · 3연사 · 느린 마력 구체(관통) · 광선 · 땅울림 파동 · 되돌아오는 칼날 · 지연 마법진 · 번개 줄기.
   지역 색: 사냥터 성격(bzSetFor)에 따라 이름 앞말·마법 색이 바뀌고, 서리=맞으면 잠깐 느려짐, 불씨=화상(조금씩 닳음).
   1탄: 이야기 맵이 아닌 Lv5 이상 사냥터에 약 20% 섞는다. 2탄: G01~G15 사냥터·G16~G24 들녘에만(이름·색은 2탄 전용). */
const RG_FAM={
 /* style, 사거리 px, 기 모으기 초, 재사용 초, 크기, 속도, 체력·피해 배율, 처음 나오는 레벨, 1탄/2탄 이름, 1탄/2탄 색 [어두움·몸·밝음] */
 archer:{st:'arrow',rng:270,tele:.55,cd:2.2,bw:18,bh:24,spd:40,hp:.8,dm:1,lv:5,n1:'추심 궁수',n2:'되셈 궁수',p1:['#2a1e14','#6a4a2e','#d8b890'],p2:['#14242a','#2e5a6a','#a8d8e0']},
 inkmage:{st:'orb',rng:230,tele:.75,cd:2.8,bw:18,bh:26,spd:34,hp:.85,dm:1.3,lv:5,n1:'잉크 술사',n2:'먹물 술사',p1:['#0e0e2a','#2a3a7a','#a8b8ff'],p2:['#1e0e2a','#5a2a6a','#e0b0f0']},
 crossbow:{st:'volley',rng:250,tele:.6,cd:3,bw:24,bh:18,spd:30,hp:1,dm:.55,lv:18,n1:'톱니 석궁',n2:'태엽 석궁',p1:['#1e1e24','#5a5a66','#c8c8d4'],p2:['#2a1a0e','#8a5a2a','#f0c890']},
 drummer:{st:'wave',rng:280,tele:.8,cd:3.2,bw:24,bh:24,spd:32,hp:1.15,dm:1.1,lv:18,n1:'땅울림 북쟁이',n2:'울림 북쟁이',p1:['#2a1a0a','#7a4a22','#e0b070'],p2:['#1a2a14','#4a6a2a','#c8e090']},
 reaper:{st:'boom',rng:210,tele:.5,cd:2.6,bw:18,bh:24,spd:52,hp:.85,dm:.9,lv:18,n1:'장부칼 투척꾼',n2:'셈칼 투척꾼',p1:['#140a0a','#4a1e1e','#d0a0a0'],p2:['#0a1414','#1e4a4a','#a0d0c8']},
 lens:{st:'beam',rng:310,tele:.95,cd:3.6,bw:20,bh:20,spd:30,hp:.9,dm:1.5,lv:38,n1:'렌즈 눈',n2:'고인빛 렌즈',p1:['#3a3010','#a89040','#fff4c0'],p2:['#30103a','#8a40a8','#f0c0ff'],hover:true},
 scribe:{st:'rune',rng:250,tele:.9,cd:3.4,bw:18,bh:26,spd:34,hp:.9,dm:1.6,lv:38,n1:'봉인 서기',n2:'두 글자 서기',p1:['#2a2418','#e0d8c0','#ffffff'],p2:['#24242a','#b8b8c8','#ffffff']},
 wisp:{st:'spark',rng:190,tele:.65,cd:2.4,bw:16,bh:18,spd:58,hp:.75,dm:1.2,lv:38,n1:'등불 도깨비',n2:'늦은 등 도깨비',p1:['#3a2004','#c87a1a','#ffe080'],p2:['#04203a','#1a7ac8','#a0e0ff'],hover:true}};
/* 지역 성격 → [1탄 앞말, 2탄 앞말, 마법 색, 상태] */
const RG_REG={field:['들','풀빛','#ffe08a'],forest:['숲','이끼','#8ae06a'],water:['물빛','물결','#6ac8ff'],ice:['서리','얼음','#bfe8ff','slow'],fire:['불씨','잿불','#ff7a2a','burn'],
 wind:['바람','높새','#a8fff0'],mech:['쇳빛','태엽','#ffd23a'],shadow:['그늘','밤','#b08aff'],desert:['모래','소금','#ffcf7a'],town:['골목','처마','#ffc040']};
const RG_STYLE_NAME={arrow:'화살',orb:'마력 구체',volley:'3연사',wave:'땅울림',boom:'되돌아오는 칼날',beam:'광선',rune:'지연 마법진',spark:'번개'};
let rgShots=[];
function rgIsG2(){try{return typeof G2_FIELDS15!=='undefined';}catch(_){return false;}}
function rgDef(fam,reg,lv,ref,g2){const F=RG_FAM[fam],R=RG_REG[reg],id=mobIdFor('rg_'+fam+'_'+reg+'_'+lv+(g2?'_2':''),ref);if(MOBS[id])return id;
  const r=ref||{hp:40+3.4*lv*lv,atk:5+4.75*lv,xp:10+.85*lv*lv,coin:[7*lv,10.5*lv],drops:[]};
  defMob(id,{name:(g2?R[1]:R[0])+' '+(g2?F.n2:F.n1),lv,hp:Math.max(10,Math.round(r.hp*F.hp*.8)),atk:Math.max(3,Math.round(r.atk)),xp:Math.round(r.xp*1.15),coin:(r.coin||[0,0]).slice(),
    vk:'norm',s:1,bw:F.bw,bh:F.bh,spd:F.spd,drops:(r.drops||[]).slice(),mak:r.mak?Math.round(r.mak*.5):undefined});
  const p=(g2?F.p2:F.p1);Object.assign(MOBS[id],{rg:fam,rgReg:reg,rgCol:R[2],rgSt:R[3]||'',rgPal:[p[0],p[1],p[2],R[2]]});return id;}
/* ── 배치 ── */
function rgMapLv(m){let a=999,b=0;for(const s of m.spawns||[]){const d=MOBS[s.mob];if(d&&d.lv&&!d.rg&&!d.boss&&!/boss|elite/.test(s.mob)){a=Math.min(a,d.lv);b=Math.max(b,d.lv);}}return a<999?[a,b]:null;}
function rgG2Field(id){if(/^g2f_/.test(id))return true;try{if(typeof G2_WILD_IDS!=='undefined'&&G2_WILD_IDS.has(id))return true;}catch(_){}
  try{return G2_FIELDS15.some(f=>f[0]===id);}catch(_){return false;}}
function rgEligible(id,m){if(!m||m.tower||m.safe||m.boss)return false;return rgIsG2()?rgG2Field(id):!bzStory(id)&&!/^g/.test(id);}
function rgPopulate(id){const m=MAPS[id];if(!m||m.rgDone)return;m.rgDone=true;if(!rgEligible(id,m))return;const sp=m.spawns||[];if(sp.length<4)return;
  const lv=rgMapLv(m);if(!lv)return;const mid=Math.round((lv[0]+lv[1])/2);if(mid<5)return;const g2=rgIsG2();
  const reg=RG_REG[bzSetFor(id,m.theme||'',m.name||'')]?bzSetFor(id,m.theme||'',m.name||''):'field',h=bzHash('rg'+id);
  const fams=Object.keys(RG_FAM).filter(f=>RG_FAM[f].lv<=mid);if(!fams.length)return;
  /* 맵마다 2~3갈래: 높은 레벨 갈래를 우선 하나 넣어 레벨이 오를수록 새 방식이 보이게 */
  const top=fams.filter(f=>RG_FAM[f].lv===Math.max(...fams.map(k=>RG_FAM[k].lv)));const picks=[top[h%top.length]];
  for(let i=1;picks.length<Math.min(sp.length>=14?3:2,fams.length);i++){const f=fams[(h>>>(i*3))%fams.length];if(!picks.includes(f))picks.push(f);else if(i>12)break;}
  const refOf=L=>{let best=null,bd=1e9;for(const s of sp){const d=MOBS[s.mob];if(!d||d.rg||d.boss||/boss|elite/.test(s.mob))continue;const dd=Math.abs(d.lv-L);if(dd<bd){bd=dd;best=d;}}return best;};
  const n=Math.max(2,Math.round(sp.length*.2)),base=sp.filter(s=>MOBS[s.mob]&&!MOBS[s.mob].boss&&!/boss|elite/.test(s.mob));if(!base.length)return;
  for(let i=0;i<n;i++){const src=base[(i*5+h)%base.length],fam=picks[i%picks.length],L=i%2?lv[1]:Math.max(lv[0],mid),r=refOf(L);
    const mob=rgDef(fam,reg,L,r?{hp:r.hp*(L/Math.max(1,r.lv))**2,atk:r.atk*(L/Math.max(1,r.lv)),xp:r.xp*(L/Math.max(1,r.lv))**2,coin:r.coin,drops:r.drops,mak:r.mak}:null,g2);
    const c=src.c+((i%3)-1)*3,free=((m.grid||[])[src.r]||[])[c]!=='#';sp.push(Object.assign({},src,{mob,c:free?c:src.c,timer:0}));}}
{const _lm=loadMap;loadMap=function(id,from){if(MAPS[id]&&!MAPS[id].rgDone)try{rgPopulate(id);}catch(err){console.error(err);}rgShots=[];return _lm(id,from);};}
/* ── 몹 움직임 ── */
function rgMuzzleY(e){return e.y+e.h-11;}
function rgClear(e,tx){/* 몹 입과 대상 사이 같은 줄에 벽이 있으면 못 쏜다 */const y=Math.floor(rgMuzzleY(e)/TS),a=Math.floor(Math.min(e.x+e.w/2,tx)/TS),b=Math.floor(Math.max(e.x+e.w/2,tx)/TS);
  for(let c=a;c<=b;c++)if(isSolid(c,y))return false;return true;}
function rgInLine(e,F){const pcx=P.x+P.w/2,pcy=P.y+P.h/2,dx=pcx-(e.x+e.w/2);return Math.abs(pcy-rgMuzzleY(e))<=14&&Math.abs(dx)<=F.rng&&rgClear(e,pcx);}
function rgEdgeAt(e,dir){const fx=dir>0?e.x+e.w+1:e.x-1;const c=Math.floor(fx/TS),r=Math.floor((e.y+e.h+2)/TS);return !isSolid(c,r)&&!isOneWay(c,r);}
function rgUpdate(e,dt){const F=RG_FAM[e.d.rg];
  e.flash-=dt;e.hpShow=Math.max(0,e.hpShow-dt);e.dmgStack=e.hpShow>3.6?e.dmgStack:0;e.cd-=dt;e.rec=Math.max(0,(e.rec||0)-dt);
  const dx=(P.x+P.w/2)-(e.x+e.w/2),dist=Math.abs(dx),play=S.state==='play',line=play&&rgInLine(e,F);
  if(e.stun>0){e.stun-=dt;e.vx*=0.85;if(e.state==='cast'){e.state='walk';e.cd=Math.max(e.cd,.8);}}
  else if(e.state==='cast'){e.vx=0;e.t-=dt;if(F.st==='rune'&&line)e.aimX=P.x+P.w/2;if(e.t<=0){rgFire(e,F);e.state='walk';e.cd=F.cd*(.85+Math.random()*.3);e.rec=.35;}}
  else{e.state='walk';
    if(e.rec>0)e.vx=0;
    else if(line&&e.cd<=0&&e.onGround){e.face=sign(dx)||e.face;e.state='cast';e.t=F.tele;e.tele0=F.tele;e.vx=0;e.aimX=P.x+P.w/2;rgSay(e,'tele');}
    else if(line&&dist<70){e.face=sign(dx)||e.face;const back=-e.face;e.vx=(e.onGround&&rgEdgeAt(e,back))?0:back*e.d.spd*1.25;}
    else if(line){e.face=sign(dx)||e.face;e.vx=0;}
    else{e.turnT-=dt;if(e.turnT<=0){e.turnT=2+Math.random()*4;if(Math.random()<0.35)e.idle=1+Math.random();else e.face=Math.random()<.5?-1:1;}
      if(e.idle>0){e.idle-=dt;e.vx=0;}else e.vx=e.face*e.d.spd;if(e.onGround&&rgEdgeAt(e,e.face)){e.face*=-1;e.vx=e.face*e.d.spd;}}}
  e.vy=Math.min(e.vy+1000*dt,440);moveX(e,e.vx*dt);if(e.hitWall&&e.state==='walk'&&!line)e.face*=-1;moveY(e,e.vy*dt);
  if(e.y>M.rows*TS){e.gone=true;e.dis=0;if(e.sp)e.sp.timer=5;}
  if(overlap(P,e))hurtPlayer(e.d.atk*.6,e.x+e.w/2);}
{const _um=updateMob;updateMob=function(e,dt){if(e&&e.d&&e.d.rg&&!e.gone&&e.state!=='bound'&&!e.gb&&!e.boss)return rgUpdate(e,dt);return _um(e,dt);};}
/* ── 공격 ── */
function rgShot(e,o){const s=Object.assign({src:e,col:e.d.rgCol,st:e.d.rgSt,hit:new Set(),t:0,wait:0,dmg:e.d.atk},o);rgShots.push(s);return s;}
function rgFire(e,F){const f=e.face,mx=e.x+e.w/2+f*(e.w/2+2),my=rgMuzzleY(e),a=e.d.atk*F.dm;rgSay(e,F.st);
  switch(F.st){
   case 'arrow':rgShot(e,{k:'arrow',x:mx,y:my,vx:f*380,life:F.rng/380+.15,dmg:a});break;
   case 'volley':for(let i=0;i<3;i++)rgShot(e,{k:'bolt',x:mx,y:my,vx:f*340,life:F.rng/340+.15,dmg:a,wait:i*.14});break;
   case 'orb':rgShot(e,{k:'orb',x:mx,y:my,vx:f*125,life:F.rng/125+.2,dmg:a,pierce:true});break;
   case 'wave':rgShot(e,{k:'wave',x:mx,y:e.y+e.h,vx:f*210,life:F.rng/210+.1,dmg:a});S.shake=Math.max(S.shake,1.5);break;
   case 'boom':rgShot(e,{k:'boom',x:mx,y:my,vx:f*320,dir:f,acc:320*320/(2*F.rng),life:3,dmg:a});break;
   case 'beam':{let L=F.rng;for(let d=0;d<F.rng;d+=8)if(isSolid(Math.floor((mx+f*d)/TS),Math.floor(my/TS))){L=d;break;}rgShot(e,{k:'beam',x:mx,y:my,dir:f,len:L,life:.38,dmg:a});break;}
   case 'rune':rgShot(e,{k:'rune',x:e.aimX,y:e.y+e.h,life:.42,dmg:a,arm:.08});break;
   case 'spark':{let L=F.rng;for(let d=0;d<F.rng;d+=8)if(isSolid(Math.floor((mx+f*d)/TS),Math.floor(my/TS))){L=d;break;}
     rgShot(e,{k:'spark',x:mx,y:my,dir:f,len:L,life:.28,dmg:a,seed:Math.random()*99});break;}}}
function rgBox(s){switch(s.k){
  case 'arrow':case 'bolt':return {x:s.x-6,y:s.y-3,w:12,h:6};
  case 'orb':return {x:s.x-7,y:s.y-7,w:14,h:14};
  case 'wave':return {x:s.x-7,y:s.y-14,w:14,h:14};
  case 'boom':return {x:s.x-6,y:s.y-6,w:12,h:12};
  case 'beam':case 'spark':return {x:s.dir>0?s.x:s.x-s.len,y:s.y-(s.k==='beam'?6:4),w:s.len,h:s.k==='beam'?12:8};
  case 'rune':return {x:s.x-18,y:s.y-40,w:36,h:40};}}
function rgApply(s){/* 맞힌 뒤 지역 상태 */if(s.st==='slow'){P.rgSlowT=1.6;floats.push({x:P.x+P.w/2,y:P.y-14,t:'느려짐',life:.8,col:'#bfe8ff'});}
  else if(s.st==='burn'){P.rgBurn={left:3,next:S.time+1,v:Math.max(1,Math.round(s.dmg*.08))};floats.push({x:P.x+P.w/2,y:P.y-14,t:'화상',life:.8,col:'#ff9a5a'});}}
function rgHitAll(s,b){if(!s.hit.has('P')&&overlap(P,b)){s.hit.add('P');const ch=A(),hp=ch&&ch.hp;Elements.projectile({x:s.x,source:s.src},s.dmg);if(ch&&ch.hp<hp)rgApply(s);if(!s.pierce&&(s.k==='arrow'||s.k==='bolt'||s.k==='wave'))s.life=0;}
  try{if(typeof mates!=='undefined'&&typeof g2On==='function'&&g2On())for(const m of mates){if(m.down||s.hit.has(m)||!overlap(m,b))continue;s.hit.add(m);hurtMate(m,s.dmg,s.x);if(!s.pierce&&(s.k==='arrow'||s.k==='bolt'))s.life=0;}}catch(_){}}
function rgStep(dt){if(!rgShots.length&&!P.rgBurn)return;
  if(P.rgBurn&&S.time>=P.rgBurn.next){const B=P.rgBurn,ch=A();B.next=S.time+1;if(ch&&!ch.down&&ch.hp>1){const v=Math.min(B.v,ch.hp-1);ch.hp-=v;dmgs.push({x:P.x+P.w/2,y:P.y-4,v,life:.8,vy:-30,kind:'hurt'});}if(--B.left<=0)P.rgBurn=null;}
  for(const s of rgShots){if(s.wait>0){s.wait-=dt;continue;}s.t+=dt;s.life-=dt;
    if(s.k==='arrow'||s.k==='bolt'||s.k==='orb'){s.x+=s.vx*dt;if(isSolid(Math.floor(s.x/TS),Math.floor(s.y/TS))){s.life=0;rgPuff(s.x,s.y,s.col,6);continue;}}
    else if(s.k==='wave'){s.x+=s.vx*dt;const c=Math.floor(s.x/TS),r=Math.floor((s.y+2)/TS);if(isSolid(c,Math.floor((s.y-6)/TS))||(!isSolid(c,r)&&!isOneWay(c,r))){s.life=0;rgPuff(s.x,s.y-6,s.col,8);continue;}
      if(Math.random()<.5)parts.push({x:s.x+rnd(-4,4),y:s.y-2,vx:rnd(-20,20),vy:rnd(-90,-40),life:.35,col:s.col,g:1,sz:2});}
    else if(s.k==='boom'){s.vx-=s.dir*s.acc*dt;s.x+=s.vx*dt;if(!s.back&&Math.sign(s.vx)!==s.dir){s.back=true;s.hit.clear();}
      if(s.back&&(s.src.gone||Math.abs(s.x-(s.src.x+s.src.w/2))<10))s.life=0;}
    else if(s.k==='rune'){if(s.t<s.arm)continue;}
    else if((s.k==='beam'||s.k==='spark')&&s.t>.12)continue;/* 광선·번개는 켜지는 순간에만 맞는다 */
    rgHitAll(s,rgBox(s));}
  rgShots=rgShots.filter(s=>s.life>0);}
function rgPuff(x,y,col,n){for(let i=0;i<n;i++)parts.push({x,y,vx:rnd(-70,70),vy:rnd(-70,40),life:.3+Math.random()*.2,col,sz:2});}
{const _ud=updateDrops;updateDrops=function(dt){_ud(dt);if(S.state==='play')try{rgStep(dt);}catch(err){console.error(err);}};}
/* 서리 느려짐: 이번 프레임 가로 이동을 줄인다 */
{const _up=updatePlayer;updatePlayer=function(dt){if(!(P.rgSlowT>0))return _up(dt);P.rgSlowT-=dt;const x0=P.x;const r=_up(dt);if(!P.dashT)P.x=x0+(P.x-x0)*.55;return r;};}
/* ── 소리 ── */
const RG_SND={tele:[[300,900,.4,'sine',.035],[600,1800,.35,'sine',.02,.05]],
 arrow:[[1800,500,.12,'noise',.06,0,3],[900,300,.08,'triangle',.05]],volley:[[1600,600,.06,'square',.04],[1600,600,.06,'square',.04,.14],[1600,600,.06,'square',.04,.28]],
 orb:[[220,440,.35,'sine',.07],[330,660,.3,'triangle',.04,.05]],wave:[[90,50,.35,'sawtooth',.08],[400,100,.3,'noise',.06,0,1.2]],
 boom:[[700,1100,.25,'sawtooth',.03],[1100,700,.25,'sawtooth',.03,.25]],beam:[[1200,1200,.38,'sawtooth',.04],[2400,2400,.38,'sine',.03]],
 rune:[[520,1040,.2,'triangle',.05],[180,60,.3,'noise',.08,.08,1.5]],spark:[[2400,600,.1,'square',.05],[6000,2500,.12,'noise',.07,0,3]]};
function rgSay(e,k){try{if(typeof mobSay==='function')mobSay(e,'rg_'+k,RG_SND[k],.12);}catch(_){}}
/* ── 그리기: 몸 ── */
const RG_DRAW={
 archer(w,h,t,[d,m,l,a],mv,c){const st=mv?Math.sin(t*12)*1.5:0;bzR(-4,-5,3,5+st,d);bzR(1,-5,3,5-st,d);
  bzP([[-w*.32,-3],[-w*.2,-h*.72],[w*.18,-h*.72],[w*.3,-3]],m);bzE(0,-h*.78,w*.26,h*.17,d);bzE(w*.06,-h*.77,w*.15,h*.1,'#0a0a10');bzR(w*.02,-h*.8,2,1,a);bzR(w*.14,-h*.8,2,1,a);
  const bx=w*.3,by=-h*.48,br=h*.3;bzL([[bx+Math.cos(-1.1)*br,by+Math.sin(-1.1)*br],[bx+br*.92,by],[bx+Math.cos(1.1)*br,by+Math.sin(1.1)*br]],l,2);
  const pull=c*6;bzL([[bx+Math.cos(-1.1)*br,by+Math.sin(-1.1)*br],[bx-pull,by],[bx+Math.cos(1.1)*br,by+Math.sin(1.1)*br]],'rgba(255,255,255,.7)',1);
  if(c>0){bzR(bx-pull,by-.5,12,1.5,l);bzR(bx-pull+11,by-1.5,3,3,a);}},
 inkmage(w,h,t,[d,m,l,a],mv,c){const sw=Math.sin(t*3)*1.5;bzP([[-w*.38,0],[-w*.16,-h*.7],[w*.16,-h*.7],[w*.38,0]],m);bzP([[-w*.38,0],[-w*.1,-h*.25],[w*.38,0]],d);
  bzP([[-w*.2,-h*.66],[w*.02+sw,-h*1.12],[w*.22,-h*.66]],m);bzE(w*.04,-h*.7,w*.18,h*.1,'#0a0a14');bzR(w*.02,-h*.72,2,2,a);bzR(w*.12,-h*.72,2,2,a);
  bzL([[w*.36,-1],[w*.36,-h*.86]],d,2);const r=2.5+c*4+Math.sin(t*8)*.6;bzE(w*.36,-h*.9,r+1.5,r+1.5,'rgba(255,255,255,.25)');bzE(w*.36,-h*.9,r,r,a);
  for(let i=0;i<3;i++){const k=(t*.7+i/3)%1;bzR(-w*.3+i*w*.3,-k*h*.5,2,2,l);}},
 crossbow(w,h,t,[d,m,l,a],mv,c){const st=mv?Math.sin(t*16):0;for(const x of [-w*.35,-w*.12,w*.12,w*.35])bzL([[x,-h*.35],[x+(x>0?3:-3),0+st*(x>0?1:-1)]],d,2);
  bzE(0,-h*.45,w*.38,h*.24,m);bzE(-w*.1,-h*.55,w*.14,h*.08,l);bzR(w*.22,-h*.58,3,3,a);
  const k=c*4;bzR(w*.1,-h*.66,w*.42,3,d);bzL([[w*.46,-h*.95],[w*.5,-h*.64],[w*.46,-h*.33]],l,2);bzL([[w*.46,-h*.95],[w*.3-k,-h*.64],[w*.46,-h*.33]],'rgba(255,255,255,.6)',1);
  const gr=t*(c>0?14:3);for(let i=0;i<6;i++){const an=gr+i*1.047;bzR(-w*.2+Math.cos(an)*4-1,-h*.45+Math.sin(an)*4-1,2,2,d);}},
 drummer(w,h,t,[d,m,l,a],mv,c){const st=mv?Math.sin(t*10)*1.5:0;bzR(-w*.25,-6,4,6+st,d);bzR(w*.1,-6,4,6-st,d);bzE(0,-h*.42,w*.36,h*.3,m);bzE(-w*.05,-h*.5,w*.2,h*.12,l);
  bzE(w*.06,-h*.78,w*.2,h*.15,m);bzR(w*.1,-h*.82,2,2,'#1a1008');bzR(w*.2,-h*.82,2,2,'#1a1008');bzP([[-w*.08,-h*.9],[w*.02,-h*1.12],[w*.12,-h*.9]],a);
  bzE(w*.38,-h*.38,w*.18,h*.16,d);bzE(w*.38,-h*.38,w*.14,h*.12,l);const lift=c>0?-Math.abs(Math.sin(t*18))*8:0;bzL([[w*.12,-h*.55],[w*.36,-h*.62+lift]],d,2);bzE(w*.36,-h*.63+lift,2,2,a);},
 reaper(w,h,t,[d,m,l,a],mv,c){const st=mv?Math.sin(t*14)*2:0;bzL([[-3,-h*.32],[-3+st,0]],d,2);bzL([[3,-h*.32],[3-st,0]],d,2);bzP([[-w*.28,-h*.25],[-w*.16,-h*.78],[w*.16,-h*.78],[w*.26,-h*.25]],m);
  bzE(0,-h*.84,w*.22,h*.14,d);bzR(-w*.08,-h*.86,w*.3,2,a);
  const sp=c>0?t*30:0;g.save();g.translate(w*.34,-h*.62);g.rotate(sp);bzP([[0,-7],[5,-2],[2,0],[5,2],[0,7],[-1,0]],l);bzE(0,0,1.5,1.5,a);g.restore();},
 lens(w,h,t,[d,m,l,a],mv,c){const y=-h*.6+Math.sin(t*2.5)*2.5;bzE(0,-1,w*.3,2,'rgba(0,0,0,.18)');
  for(let i=0;i<4;i++){const an=t*1.5+i*1.571;bzL([[Math.cos(an)*w*.42,y+Math.sin(an)*h*.42],[Math.cos(an)*w*.58,y+Math.sin(an)*h*.58]],m,2);}
  bzE(0,y,w*.42,h*.42,d);bzE(0,y,w*.34,h*.34,m);bzE(0,y,w*.22,h*.22,l);const pr=2+c*3;bzE(w*.08,y,pr+1,pr+1,'#ffffff');bzE(w*.08,y,pr,pr,a);bzE(w*.02,y-h*.12,2,1.4,'#ffffff');},
 scribe(w,h,t,[d,m,l,a],mv,c){const st=mv?Math.sin(t*10)*1.4:0;bzP([[-w*.3,0],[-w*.18,-h*.7],[w*.18,-h*.7],[w*.3,0]],d);bzP([[-w*.2,-h*.1],[-w*.12,-h*.66],[w*.12,-h*.66],[w*.2,-h*.1]],m);
  bzE(0,-h*.8,w*.18,h*.13,m);bzR(-w*.12,-h*.82,w*.3,3,'#1a1a1a');bzR(w*.04,-h*.81,2,1,a);bzR(-w*.06,-h*.81,2,1,a);
  bzR(w*.16,-h*.6+st,w*.34,h*.3,l);bzR(w*.16,-h*.6+st,2,h*.3,d);for(let i=0;i<3;i++)bzR(w*.22,-h*.55+st+i*4,w*.22*(c>0?(Math.sin(t*20+i)>0?1:.5):1),1,d);
  if(c>0)for(let i=0;i<4;i++){const an=t*4+i*1.571;bzR(w*.33+Math.cos(an)*9,-h*.45+Math.sin(an)*9,2,2,a);}},
 wisp(w,h,t,[d,m,l,a],mv,c){const y=-h*.62+Math.sin(t*4)*2.5;bzE(0,-1,w*.3,2,'rgba(0,0,0,.18)');bzE(0,y+h*.22,w*.18,h*.12,d);
  const r=w*.36+Math.sin(t*9)*1;bzE(0,y,r+3,r+3,'rgba(255,255,255,.15)');bzE(0,y,r,r*1.1,m);bzE(0,y-2,r*.6,r*.6,l);bzP([[-r*.5,y-r*.7],[0,y-r*1.7-c*4],[r*.5,y-r*.7]],a);
  bzR(-3,y,2,2,d);bzR(2,y,2,2,d);if(c>0)for(let i=0;i<3;i++){const an=Math.random()*6.28;bzL([[0,y],[Math.cos(an)*r*1.6,y+Math.sin(an)*r*1.6]],a,1);}}};
{const _dm=drawMob;drawMob=function(e,cam){const F=e.d&&e.d.rg;if(!F||!RG_DRAW[F])return _dm(e,cam);
  let al=1;if(e.gone)al=Math.max(0,e.dis/0.6);if(e.spawnFx>0)al=1-e.spawnFx/0.5;if(al<=0)return;
  const cast=e.state==='cast'?Math.min(1,1-e.t/(e.tele0||1)):0,shake=cast>.6?Math.sin(S.time*70)*.8:0;
  const cx=e.x+e.w/2-cam.x+shake,by=e.y+e.h-cam.y+1,mv=Math.abs(e.vx)>5,t=S.time+(e.breath||0);
  g.save();g.globalAlpha=al;if(!RG_FAM[F].hover)bzR(e.x-cam.x,e.y+e.h-cam.y,e.w,2,'rgba(0,0,0,0.22)');g.translate(Math.round(cx),Math.round(by));if(e.face<0)g.scale(-1,1);
  let pal=e.d.rgPal;if(e.flash>0)pal=['#ffffff','#ffffff','#ffffff','#ffffff'];if(e.state==='bound')g.globalAlpha=al*.8;
  RG_DRAW[F](e.w,e.h,t,pal,mv,cast);g.restore();};}
/* ── 그리기: 예고·탄 (빛 덮개 위에 그려 어둠 속에서도 보이게) ── */
function rgGlow(x,y,r,col,a){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.283);g.fill();g.globalAlpha=1;}
function rgZig(x0,y,len,dir,seed,amp){const pts=[[x0,y]],n=Math.max(3,Math.round(len/14));for(let i=1;i<=n;i++){const k=Math.sin(seed*7.1+i*12.9)*43758.5;pts.push([x0+dir*len*i/n,y+(i===n?0:((k-Math.floor(k))-.5)*amp*2)]);}return pts;}
function rgDrawTele(e,cam){const F=RG_FAM[e.d.rg],k=Math.min(1,1-e.t/(e.tele0||1)),f=e.face,mx=e.x+e.w/2+f*(e.w/2+2)-cam.x,my=rgMuzzleY(e)-cam.y,col=e.d.rgCol;
  rgGlow(mx,my,6+k*10,col,.35+k*.5);
  if(F.st==='beam'){g.globalAlpha=.25+.35*k*(Math.sin(S.time*40)*.5+.5);g.fillStyle=col;let L=F.rng;for(let d=0;d<F.rng;d+=8)if(isSolid(Math.floor((mx+cam.x+f*d)/TS),Math.floor((my+cam.y)/TS))){L=d;break;}
    g.fillRect(f>0?mx:mx-L,my-.5,L,1);g.globalAlpha=1;}
  else if(F.st==='rune'&&e.aimX!=null){const x=e.aimX-cam.x,y=e.y+e.h-cam.y-1;g.save();g.translate(x,y);g.scale(1,.32);g.globalAlpha=.4+.5*k;g.strokeStyle=col;g.lineWidth=2;
    g.beginPath();g.arc(0,0,18*k+4,0,6.283);g.stroke();g.rotate(S.time*3);g.beginPath();for(let i=0;i<5;i++){const an=i*2.513;g[i?'lineTo':'moveTo'](Math.cos(an)*(18*k+4),Math.sin(an)*(18*k+4));}g.closePath();g.stroke();g.restore();g.globalAlpha=1;}
  else if(F.st==='spark'&&Math.random()<.6){bzL(rgZig(mx,my,10+k*14,f,Math.random()*9,4),col,1);}
  else if(F.st==='wave'&&k>.5){rgGlow(e.x+e.w/2-cam.x,e.y+e.h-cam.y,14+k*8,col,.3);}}
function rgDrawShot(s,cam){if(s.wait>0)return;const x=s.x-cam.x,y=s.y-cam.y,c=s.col;
  switch(s.k){
   case 'arrow':{const f=Math.sign(s.vx);g.globalAlpha=.4;g.fillStyle=c;g.fillRect(f>0?x-22:x,y-.5,22,1);g.globalAlpha=1;bzR(x-(f>0?8:0),y-1,8,2,'#e8dcc0');bzP([[x+f*3,y-3],[x+f*7,y],[x+f*3,y+3]],c);rgGlow(x,y,6,c,.5);break;}
   case 'bolt':{const f=Math.sign(s.vx);bzR(x-(f>0?7:0),y-1.5,7,3,c);bzR(x-(f>0?7:0),y-.5,7,1,'#ffffff');rgGlow(x,y,7,c,.45);break;}
   case 'orb':{const r=6+Math.sin(s.t*12)*1.2;rgGlow(x,y,r*2.4,c,.55);bzE(x,y,r,r,c);bzE(x-1.5,y-1.5,r*.45,r*.45,'#ffffff');
     for(let i=0;i<3;i++){const an=s.t*8+i*2.09;bzR(x+Math.cos(an)*(r+4)-1,y+Math.sin(an)*(r+4)-1,2,2,c);}if(Math.random()<.4)parts.push({x:s.x,y:s.y,vx:-Math.sign(s.vx)*30,vy:rnd(-15,15),life:.35,col:c,sz:2});break;}
   case 'wave':{for(let i=0;i<3;i++){const hh=8+((i+Math.floor(s.t*20))%3)*3;bzP([[x-7+i*5,y],[x-4.5+i*5,y-hh],[x-2+i*5,y]],c);}rgGlow(x,y-5,12,c,.35);break;}
   case 'boom':{g.save();g.translate(x,y);g.rotate(s.t*22);bzP([[0,-7],[5,-2],[2,0],[5,2],[0,7],[-1,0]],'#f0f0f0');bzP([[0,-7],[-5,-2],[-2,0],[-5,2],[0,7]],c);g.restore();rgGlow(x,y,9,c,.35);break;}
   case 'beam':{const k=s.life/.38,x0=s.dir>0?x:x-s.len,w=7*k+2;rgGlow(x,y,14,c,.7*k);g.globalAlpha=.45*k;g.fillStyle=c;g.fillRect(x0,y-w,s.len,w*2);g.globalAlpha=Math.min(1,k*1.4);g.fillStyle='#ffffff';g.fillRect(x0,y-w*.35,s.len,w*.7);g.globalAlpha=1;
     if(Math.random()<.5)parts.push({x:s.x+s.dir*Math.random()*s.len,y:s.y+rnd(-4,4),vx:rnd(-20,20),vy:rnd(-40,-10),life:.3,col:c,sz:2});break;}
   case 'rune':{const k=Math.min(1,s.t/.12),fade=Math.min(1,s.life/.2);g.globalAlpha=.6*fade;g.fillStyle=c;g.fillRect(x-12,y-40*k,24,40*k);g.globalAlpha=.9*fade;g.fillStyle='#ffffff';g.fillRect(x-4,y-40*k,8,40*k);g.globalAlpha=1;
     g.save();g.translate(x,y-1);g.scale(1,.32);g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.arc(0,0,22,0,6.283);g.stroke();g.restore();if(s.t<.05)rgPuff(s.x,s.y-8,c,10);break;}
   case 'spark':{const k=s.life/.28;g.globalAlpha=k;const pts=rgZig(x,y,s.len,s.dir,s.seed+Math.floor(s.t*30),6);bzL(pts,c,3);bzL(pts,'#ffffff',1);g.globalAlpha=1;rgGlow(x+s.dir*s.len,y,12,c,.6*k);break;}}}
{const _rw=renderWorld;renderWorld=function(){_rw();if(!enemies)return;const cam={x:Math.round(S.cam.x),y:Math.round(S.cam.y)};
  try{for(const e of enemies)if(e.d&&e.d.rg&&e.state==='cast'&&!e.gone)rgDrawTele(e,cam);for(const s of rgShots)rgDrawShot(s,cam);}catch(err){console.error(err);}g.globalAlpha=1;};}
