/* ===== 2탄 엔딩 뒤 「메아리 던전 · 공허의 바닥」 (기획서 v1.5 R7 · 메아리 던전을 Lv250 상한에 맞춰 다시 잡음) =====
   3부 11장 「메아리」의 바닥 — 같은 이름을 셀 수 없이 불러 돌이 그 소리 모양대로 패인 곳. 에코처럼 「들은 것만 되돌려 주는」 메아리가 산다.
   · 입구: G24 공허 가장자리 오른쪽 끝 → 「메아리 나루」(쉼터) · 이야기를 끝내고 Lv200부터
   · 깊이 6단계(Lv200·210·220·230·240·250) × 10층. 층을 다 비워야 아래층 문이 열린다. 5층 큰 메아리, 9층 150초, 10층 「처음보다 오래된 메아리」
   · 핵심 기믹 「따라 하기」: 오래된 메아리는 직전에 맞은 동료 기술을 기억한다. 같은 동료 기술을 연달아 쓰면 그 기술을 따라 해 파티를 치고
     4초 동안 단단해진다(받는 피해 −50%). 다른 동료 기술이면 「엇박」 — 4초 동안 받는 피해 +30%. 머리 위 색 점이 기억한 동료다.
   · 보상: 바닥의 메아리 조각(교환) · 처음 부른 소리(보스 증표) · 동료 장비 7단계 「가라앉은 이름」 · 전설 동료 세트 「바닥의 빛」
   · 주간 의뢰 「메아리 던전 돌파」 · 깊이마다 최고 기록 */
const EC_DEPTH=[200,210,220,230,240,250],EC_LOBBY='g2f_ecd0',EC_TOWER='g2ecd',EC_LAST='g2f_ecd10',EC_KEEP='g2eckeep';
const ecFloorId=f=>'g2f_ecd'+f;
function ecSt(){S.g2.ec=S.g2.ec||{depth:1,best:{},week:'',clears:0,bestT:{}};return S.g2.ec;}
function ecOpen(){return chDone('g3c12')&&S.lv>=EC_DEPTH[0];}
function ecWeek(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function ecDepthLv(d){return EC_DEPTH[Math.max(1,Math.min(6,d))-1];}

/* ---------- 재료 · 증표 ---------- */
Object.assign(ITEMS,{
  g2m_ecshard:{name:'바닥의 메아리 조각',type:'etc',icon:'crystal',color:['#d8f0ff','#4a5a82','#ffffff'],sell:900,desc:'공허의 바닥에서 소리가 깎아 낸 돌 부스러기. 메아리지기가 「가라앉은 이름」 장비와 바꿔 준다'},
  g2m_ectoken:{name:'처음 부른 소리',type:'etc',icon:'crystal',color:['#fff4c8','#f0c060','#6a4a1a'],sell:0,desc:'「처음보다 오래된 메아리」가 흩어질 때 남는 한 마디. 메아리지기가 전설 「바닥의 빛」과 바꿔 준다'}});

/* ---------- 동료 장비 7단계 「가라앉은 이름」 · 전설 「바닥의 빛」(8) ---------- */
Object.assign(G2M_TIER,{7:{lv:200,nm:'가라앉은 이름',atk:92,hp:96,def:22,price:0},8:{lv:230,nm:'바닥의 빛',atk:112,hp:116,def:26,price:0}});
Object.assign(G2M_SETNM,{7:'가라앉은 이름',8:'바닥의 빛(전설)'});
const EC_SETDESC={7:'2셋 고유 기술 재사용 −8% · 3셋 고유 기술 위력 +15%',8:'2셋 고유 기술 재사용 −10% · 3셋 빛 단계가 썩을 때 한 번 6초 유예'};
const EC_GEAR={7:[],8:[]};
for(const t of [7,8]){const T=G2M_TIER[t],tt='0'+t,leg=t===8,tag=leg?'【전설】 ':'';
  for(const k in G2M_WK){const id='g2m_'+k+'_'+tt;ITEMS[id]={name:T.nm+' '+G2M_WK[k].nm,type:'mgear',who:'mate',mslot:'mw',kind:k,tier:t,reqLv:T.lv,stats:{atk:T.atk},price:T.price,legend:leg,
    desc:tag+G2M_WK[k].nm+' — '+({miru:'미루',tesa:'테사',ina:'이나·에코',goram:'고람',kkotdam:'꽃담'})[G2M_WK[k].who]+' 전용 · 메아리 던전 · 세트 '+EC_SETDESC[t]};EC_GEAR[t].push(id);}
  ITEMS['g2m_lcoat_'+tt]={name:T.nm+' 가벼운 옷',type:'mgear',who:'mate',mslot:'mc',kind:'light',tier:t,reqLv:T.lv,stats:{hp:T.hp,def:T.def},price:T.price,legend:leg,desc:tag+'가벼운 옷 — 미루·테사·이나·꽃담 · 세트 '+EC_SETDESC[t]};
  ITEMS['g2m_hcoat_'+tt]={name:T.nm+' 무거운 옷',type:'mgear',who:'mate',mslot:'mc',kind:'heavy',tier:t,reqLv:T.lv,stats:{hp:Math.round(T.hp*1.4),def:T.def+3},price:T.price,legend:leg,desc:tag+'무거운 옷 — 고람 · 세트 '+EC_SETDESC[t]};
  ITEMS['g2m_kp_'+tt]={name:T.nm+' 정표',type:'mgear',who:'mate',mslot:'mk',kind:'kp',tier:t,reqLv:T.lv,stats:{atk:Math.round(T.atk*0.4),hp:Math.round(T.hp*0.4)},price:T.price,legend:leg,desc:tag+'공용 정표 — 누구나 · 세트 '+EC_SETDESC[t]};
  EC_GEAR[t].push('g2m_lcoat_'+tt,'g2m_hcoat_'+tt,'g2m_kp_'+tt);}
/* 세트 효과: q5 g2mStats가 단계(tier)마다 낀 개수를 sets에 남긴다 */
{const _st=g2mStats;g2mStats=function(mid){const o=_st(mid),t=o.sets||{};
  if((t[7]||0)>=2)o.skcd+=8;if((t[7]||0)>=3)o.skup=(o.skup||0)+15;if((t[8]||0)>=2)o.skcd+=10;if((t[8]||0)>=3)o.grace=6;return o;};}
{const _md=mateDmg;mateDmg=function(m,mult,e){let v=_md(m,mult,e);if(!G2_MATE_BASIC&&m&&m.d&&!m.d.guest){const f=g2mStats(m.id);if(f.skup)v*=1+f.skup/100;}
  if(e&&e.ecGuard>S.time)v*=0.5;if(e&&e.ecOff>S.time)v*=1.3;return Math.max(1,Math.round(v));};}
{const _hm=hitMob;hitMob=function(e,mult,kb,tag){if(e&&!e.gone&&g2On()){if(e.ecGuard>S.time)mult*=0.5;if(e.ecOff>S.time)mult*=1.3;}return _hm(e,mult,kb,tag);};}
/* 「바닥의 빛」 3셋: 빛 단계가 썩기 직전에 한 번 6초 유예 (빛을 새로 받으면 다시 생긴다) */
{const _pt=g2PartyTick;g2PartyTick=function(dt){if(g2On()&&S.g2)for(const m of mates){if(m.d.guest||m.down)continue;
    if(m.stage>(m.ecSt0||0))m.ecGraceUsed=false;m.ecSt0=m.stage;
    if(m.stage>0&&m.decayT>0&&m.decayT<=dt*1.5&&!m.ecGraceUsed){const f=g2mStats(m.id);if(f.grace){m.decayT+=f.grace;m.ecGraceUsed=true;floats.push({x:m.x+5,y:m.y-20,t:'바닥의 빛 · 유예',life:1,col:'#ffe0a0'});}}}
  _pt(dt);};}
/* 그림: assets/g2-echo-gear-v2.png (4×5 · tools/gen-g2-echo-gear.py) */
{const im=new Image(),cache={},KO=['orb','ledger','tidebow','hammer','lensblade','lcoat','hcoat','kp'];im.onerror=()=>GameArt.errors&&GameArt.errors.push('g2-echo-gear-v2.png');im.src='./assets/g2-echo-gear-v2.png';
  const cellOf=k=>{if(k==='g2m_ecshard')return 16;if(k==='g2m_ectoken')return 17;const m=/^g2m_(\w+)_0([78])$/.exec(k);if(!m)return -1;const n=KO.indexOf(m[1]);return n<0?-1:n+(m[2]==='8'?8:0);};
  const _ic=icon;icon=function(id){const key=typeof iid==='function'?iid(id):id,n=cellOf(key);if(n<0||!im.naturalWidth)return _ic(id);if(cache[key])return cache[key];
    const c=mkC(32,32),x=c.getContext('2d'),sw=im.naturalWidth/4,sh=im.naturalHeight/5;x.imageSmoothingEnabled=true;x.drawImage(im,n%4*sw,Math.floor(n/4)*sh,sw,sh,0,0,32,32);return cache[key]=c;};}

/* ---------- 몬스터: 깊이마다 넷 + 큰 메아리 + 보스 ---------- */
RAMPS.g_ecold={base:'wisp',ramp:['#0c1020','#4a5a82','#d8f0ff']};RAMPS.g_ecname={base:'wisp',ramp:['#141418','#6a6a78','#e8e0c8']};RAMPS.g_ecbub={base:'norm',ramp:['#0a0c18','#5a6a9a','#e8f4ff']};
RAMPS.g_ecbig={base:'boss',ramp:['#0a0c1a','#3a4a7a','#c8e0ff']};RAMPS.g_ecfirst={base:'boss',ramp:['#0a0806','#6a5a8a','#fff0c8']};
const EC_MOB={};
for(let d=1;d<=6;d++){const L=ecDepthLv(d),pot=[['hp4',0.08],['mp4',0.06]],gear=typeof G2_DGEAR_ID!=='undefined'&&G2_DGEAR_ID[6]?G2_DGEAR_ID[6].map(x=>[x,0.004]):[];
  const base=lv=>({atk:Math.round(5+4.75*lv),xp:Math.round((10+0.85*lv*lv)*1.15),coin:[Math.round(8*lv),Math.round(12*lv)]});
  const o={old:'g_ecold'+d,name:'g_ecname'+d,bub:'g_ecbub'+d,big:'g_ecbig'+d,first:'g_ecfirst'+d};EC_MOB[d]=o;
  g2Mob(o.old,Object.assign(base(L+1),{name:'오래된 메아리',lv:L+1,K:2.2,vk:'g_ecold',bw:16,bh:24,s:1.2,spd:44,ecMimic:1,drops:pot.concat([['g2m_ecshard',0.22]],gear)}));
  g2Mob(o.name,Object.assign(base(L),{name:'가라앉은 이름',lv:L,K:1.8,vk:'g_ecname',bw:18,bh:20,s:1.1,spd:30,fly:true,drops:pot.concat([['g2m_ecshard',0.16]],gear)}));
  g2Mob(o.bub,Object.assign(base(L),{name:'메아리 거품',lv:L,K:1.3,vk:'g_ecbub',bw:14,bh:14,s:1,spd:34,drops:pot.concat([['g2m_ecshard',0.12]])}));
  g2Mob(o.big,Object.assign(base(L+3),{name:'큰 메아리',lv:L+3,K:6,vk:'g_ecbig',bw:24,bh:30,s:1.6,spd:34,ecMimic:2,elite:false,xp:Math.round((10+0.85*(L+3)*(L+3))*8),coin:[(L+3)*60,(L+3)*90],
    drops:[['hp4',1],['g2m_ecshard',1],['g2m_ecshard',0.6],['g2m_ecshard',0.6]].concat(gear.map(([x,p])=>[x,p*8]))}));
  MOBS[o.big].midp={slam:5,summon:[o.bub,9,3],shield:1};
  g2Mob(o.first,Object.assign(base(L+5),{name:'처음보다 오래된 메아리',lv:L+5,K:14,vk:'g_ecfirst',bw:30,bh:38,s:1.9,spd:30,ecMimic:3,elite:false,xp:Math.round((10+0.85*(L+5)*(L+5))*40),coin:[(L+5)*150,(L+5)*220],
    drops:[['hp4',1],['mp4',1]].concat(gear.map(([x,p])=>[x,p*20]))}));
  MOBS[o.first].atk=Math.round(MOBS[o.first].atk*1.25);MOBS[o.first].midp={slam:4.5,pull:8,summon:[o.old,11,2],shield:1};}

/* ---------- 맵: 메아리 나루(쉼터) + 10층 ---------- */
const EC_LAYOUT=[
  {plats:[[6,18,15],[22,32,15],[36,46,15],[14,26,11],[30,40,11]],climbs:[[10,15,18],[42,15,18],[20,11,14],[34,11,14]]},
  {plats:[[4,14,15],[18,34,13],[38,48,15],[10,20,10],[32,42,10]],climbs:[[8,15,18],[44,15,18],[26,13,18],[16,10,12],[36,10,12]]},
  {plats:[[6,22,14],[28,46,14],[16,36,10]],climbs:[[12,14,18],[40,14,18],[20,10,13],[32,10,13]]}];
const EC_SPOTS=[[12,18],[18,18],[26,18],[32,18],[38,18],[44,18],[10,14],[16,14],[26,14],[38,14],[20,10],[34,10]];
buildMap({id:EC_LOBBY,name:'공허의 바닥 · 메아리 나루',cols:48,rows:22,theme:'g_voidedge',bright:0.4,ground:19,safe:true,
  plats:[[30,40,15]],climbs:[[34,15,18]],props:[[6,'lamp'],[22,'rock'],[42,'lamp']],npcs:[{id:EC_KEEP,c:18,r:18}],start:{c:6,r:18},
  portals:[{c:2,r:18,to:'g2f_w24',label:'G24 · 공허 가장자리로'},{c:45,r:18,to:ecFloorId(1),label:'메아리 던전 1층으로 (깊이는 메아리지기에게)'}]});
for(let f=1;f<=10;f++){const Lo=EC_LAYOUT[(f-1)%3],last=f===10;
  const spawns=last?[]:EC_SPOTS.slice(0,Math.min(EC_SPOTS.length,6+Math.floor(f/2))).map(([c,r])=>[c,r,'g_ecold1']);
  const m=buildMap({id:ecFloorId(f),name:'메아리 던전 · '+f+'층',cols:52,rows:22,theme:f%2?'g_voidedge':'g_grayshore',bright:Math.max(0.18,0.36-f*0.015),ground:19,
    plats:Lo.plats,climbs:Lo.climbs,props:[[4,'rock'],[26,'lamp'],[48,'rock']],spawns,start:{c:4,r:18},
    portals:[{c:2,r:18,to:EC_LOBBY,label:'메아리 나루로 나가기'},
      last?{c:49,r:18,to:EC_LOBBY,label:'메아리 나루로 돌아가기',hidden:()=>enemies.some(e=>!e.gone&&e.ecBoss)||!ecRun.won}
          :{c:49,r:18,to:ecFloorId(f+1),label:'아래층 ('+(f+1)+'층)',hidden:()=>enemies.some(e=>!e.gone&&!e.temp)}]});
  Object.assign(m,{floor:f,tower:EC_TOWER,towerStart:EC_LOBBY,noRespawn:true,hpMul:1+f*0.05,timer:f===9?150:0,ecd:true});}
addEntry('g2f_w24',{c:121,r:22,to:EC_LOBBY,label:'공허의 바닥 · 메아리 던전 (Lv200)',hidden:()=>!ecOpen()});
/* 메아리 나루와 지하 전용 배경. 로딩 중에는 기존 테마와 요르를 사용한다. */
LOOK[EC_KEEP]=LOOK.yor||LOOK.g2scribe||LOOK.scribe;NPCNAME[EC_KEEP]='메아리지기';
const EchoArt=(()=>{
  const sheets={},ga=GameArt;
  const ready=Promise.all(['halls.webp','depths.webp','keeper.png'].map(file=>new Promise(resolve=>{
    const im=sheets[file.split('.')[0]]=new Image();
    im.onload=()=>{if(M?.id===EC_LOBBY||M?.ecd)lvKey=-1;resolve(true)};
    im.onerror=()=>{ga.errors?.push('g2-echo-'+file);resolve(false)};
    im.src='./assets/g2-echo-'+file;
  })));
  const scene=m=>m?.id===EC_LOBBY?0:!m?.ecd?-1:m.floor===10?5:m.floor===9?4:m.floor===5||m.floor===8?3:m.floor<=3?1:2;
  const oldBG=drawBG;
  drawBG=function(cam){
    const n=scene(M),im=n<4?sheets.halls:sheets.depths;
    if(n<0||!im.naturalWidth)return oldBG(cam);
    const x=n<4?n%2*640:0,y=n<4?Math.floor(n/2)*360:(n-4)*360;
    const scroll=clamp(cam.x/Math.max(1,M.cols*TS-W),0,1);
    g.drawImage(im,x+2+Math.round(60*scroll),y+17,576,324,0,0,W,H);
    g.fillStyle=n?'rgba(5,8,23,.28)':'rgba(5,8,23,.12)';g.fillRect(0,0,W,H);
  };
  const im=sheets.keeper,has=ga.has.bind(ga),draw=ga.draw.bind(ga);
  ga.heights[EC_KEEP]=42;
  ga.has=id=>id===EC_KEEP?!!im.naturalWidth||has('yor'):has(id);
  ga.draw=function(ctx,id,...a){
    if(id!==EC_KEEP||!im.naturalWidth)return draw(ctx,id===EC_KEEP?'yor':id,...a);
    const [x,y,,,face,h=42]=a;
    ctx.save();ctx.translate(Math.round(x),Math.round(y));if(face<0)ctx.scale(-1,1);
    ctx.drawImage(im,0,0,128,128,-h/2,-h,h,h);ctx.restore();return true;
  };
  const prop=VillageDetails.prop;
  VillageDetails.prop=function(ctx,kind,x,y){
    if(scene(M)<0||!im.naturalWidth||!['lamp','rock'].includes(kind))return prop.apply(this,arguments);
    const lamp=kind==='lamp',size=lamp?40:24;
    ctx.drawImage(im,lamp?128:256,0,128,128,x+8-size/2,y-size+(lamp?0:2),size,size);
    return true;
  };
  return {ready,scene};
})();

/* ---------- 한 번의 도전 ---------- */
let ecRun={depth:1,t:0,won:false,boss:null,startT:0};
{const _lm=loadMap;loadMap=function(id,from){const md=MAPS[id];
  if(md&&md.ecd){const St=ecSt(),d=St.depth||1,o=EC_MOB[d];if(md.floor===1&&from!==ecFloorId(2)||ecRun.depth!==d){ecRun={depth:d,t:0,won:false,boss:null,startT:S.time};}
    /* 층마다 깊이에 맞는 몹으로: 앞층은 거품·이름이 많고, 깊을수록 오래된 메아리 */
    const f=md.floor;md.spawns.forEach((s,i)=>{const r=(i*7+f*3)%10;s.mob=f>=7?(r<5?o.old:r<8?o.name:o.bub):f>=4?(r<4?o.old:r<7?o.name:o.bub):(r<2?o.old:r<6?o.name:o.bub);});
    md.lvRange=[ecDepthLv(d),ecDepthLv(d)+5];md.name='메아리 던전 · 깊이 '+d+' · '+f+'층';}
  _lm(id,from);
  if(md&&md.ecd){const o=EC_MOB[ecRun.depth]||EC_MOB[1];
    if(md.floor===5){const c=40,r=18,e=mkMob(o.big,c,r,null);e.g2boss=true;e.hpShow=99;e.face=-1;e.ecBig=true;e.makMax=Math.round(1500+e.d.lv*10);/* q15d 막: 체력 6%면 수만이라 못 깎음 → 상한 */enemies.push(e);later(0.3,()=>g2Banner('큰 메아리 — 같은 동료 기술을 연달아 쓰면 따라 한다'));}
    if(md.floor===10){ecRun.won=false;later(1.2,()=>{if(M.id!==EC_LAST||enemies.some(e=>e.ecBoss&&!e.gone)||ecRun.won)return;
      const e=mkMob(o.first,34,18,null);e.ecBoss=true;e.g2boss=true;e.hpShow=99;e.face=-1;e.makMax=Math.round(3000+e.d.lv*20);enemies.push(e);ecRun.boss=e;S.shake=6;g2Banner('처음보다 오래된 메아리 — 처음 부른 소리보다 먼저 있던 것');});}
    if(md.floor===1&&from===EC_LOBBY)toast('깊이 '+ecRun.depth+' (Lv'+ecDepthLv(ecRun.depth)+') · 층을 다 비워야 아래층 문이 열린다',3);}};}
/* 1탄 탑 규칙(p5r): 층을 비우면 「위층 문이 열렸다」 — 메아리 던전은 아래로 내려간다 */
{const _t=toast;toast=function(m,s){if(M&&M.ecd&&m==='층을 비웠다 · 위층 문이 열렸다')m='층을 비웠다 · 아래층 문이 열렸다';return _t(m,s);};}

/* ---------- 따라 하기 ---------- */
const EC_FX=[];
function ecSkName(mid){const d=MATES[mid];return d&&d.skill?d.skill.name:'기술';}
function ecOnSkill(m){if(!M||!M.ecd||!m)return;const cx=m.x+m.w/2;
  for(const e of live()){const k=e.d&&e.d.ecMimic;if(!k||e.ecCopy)continue;const R=k===3?9999:k===2?420:340;if(Math.abs(e.x+e.w/2-cx)>R||Math.abs(e.y-m.y)>(k===3?999:140))continue;
    if(e.ecLast===m.id&&S.time-(e.ecLastT||0)<20){e.ecCopy={t:0.7,T:0.7,mid:m.id};e.ecLastT=S.time;floats.push({x:e.x+e.w/2-20,y:e.y-22,t:'「'+ecSkName(m.id)+'」 따라 한다!',life:1.2,col:'#ff9a8a'});
      if(k>=2)g2Banner(e.d.name+'이(가) 「'+ecSkName(m.id)+'」을(를) 따라 한다 — 다른 동료 기술로 엇박을 내라');}
    else{e.ecLast=m.id;e.ecLastT=S.time;e.ecOff=S.time+4;e.ecGuard=0;floats.push({x:e.x+e.w/2-8,y:e.y-18,t:'엇박',life:0.9,col:'#c8e8ff'});EC_FX.push({k:'off',x:e.x+e.w/2,y:e.y+e.h/2,t:0.5,T:0.5});}}}
{const _ms=mateSkill;mateSkill=function(m,forced){const ok=_ms(m,forced);if(ok)ecOnSkill(m);return ok;};}
function ecCopyHit(e,mid){const cx=e.x+e.w/2,cy=e.y+e.h,k=e.d.ecMimic,R=k===3?240:k===2?180:140,col=(MATES[mid]||{}).col||'#c8d8ff',a=e.d.atk*(k===3?1.3:1.5);
  EC_FX.push({k:'copy',x:cx,y:cy-e.h/2,t:0.6,T:0.6,R,col});S.shake=Math.max(S.shake||0,k===3?5:3);burst(cx,cy-e.h/2,col,k===3?28:16,120);
  if(Math.abs(P.x+P.w/2-cx)<R&&Math.abs(P.y+P.h-cy)<90)hurtPlayer(a*0.8,cx);
  for(const o of mates)if(!o.down&&Math.abs(o.x+o.w/2-cx)<R&&Math.abs(o.y+o.h-cy)<90)hurtMate(o,a*(o.id===mid?1.3:1),cx);
  e.ecGuard=S.time+(k===3?5:4);e.ecOff=0;}
REG_TICKS.push(dt=>{for(let i=EC_FX.length-1;i>=0;i--){EC_FX[i].t-=dt;if(EC_FX[i].t<=0)EC_FX.splice(i,1);}
  if(!M||!M.ecd||S.state!=='play')return;ecRun.t+=dt;
  for(const e of enemies){if(e.gone||!e.ecCopy)continue;e.ecCopy.t-=dt;if(e.ecCopy.t<=0){const mid=e.ecCopy.mid;e.ecCopy=null;ecCopyHit(e,mid);}}});
/* 예고 · 효과 그리기 (세계 좌표) */
{const _dd=drawDrops;drawDrops=function(cam){_dd(cam);if(!M||!M.ecd)return;
  for(const e of enemies){if(e.gone)continue;const cx=e.x+e.w/2-cam.x,cy=e.y+e.h-cam.y;
    if(e.ecCopy){const k=e.d.ecMimic,R=k===3?240:k===2?180:140,p=1-e.ecCopy.t/e.ecCopy.T,col=(MATES[e.ecCopy.mid]||{}).col||'#c8d8ff';g.save();g.globalAlpha=0.15+0.3*p;g.fillStyle=col;g.beginPath();g.ellipse(Math.round(cx),Math.round(cy),R,12,0,0,6.283);g.fill();
      g.globalAlpha=0.7;g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.ellipse(Math.round(cx),Math.round(cy),R*p,10*p+2,0,0,6.283);g.stroke();g.restore();}
    if(e.d&&e.d.ecMimic&&e.ecLast&&S.time-(e.ecLastT||0)<20){/* 머리 위: 기억한 동료 색 점 + 첫 글자 */const col=(MATES[e.ecLast]||{}).col||'#fff',y=e.y-cam.y-10;
      g.save();g.globalAlpha=0.9;g.fillStyle='rgba(10,12,24,0.75)';g.fillRect(Math.round(cx-9),Math.round(y-8),18,10);g.fillStyle=col;g.fillRect(Math.round(cx-7),Math.round(y-6),6,6);
      g.fillStyle='#fff';g.font='bold 7px '+F;g.textAlign='left';g.fillText((MATES[e.ecLast]||{name:'?'}).name[0],Math.round(cx+1),Math.round(y));g.restore();}
    if(e.ecGuard>S.time){g.save();g.globalAlpha=0.5;g.strokeStyle='#ff9a8a';g.lineWidth=2;g.strokeRect(Math.round(e.x-cam.x-3),Math.round(e.y-cam.y-3),e.w+6,e.h+6);g.restore();}
    else if(e.ecOff>S.time){g.save();g.globalAlpha=0.35+0.25*Math.sin(S.time*14);g.strokeStyle='#c8e8ff';g.setLineDash([3,3]);g.strokeRect(Math.round(e.x-cam.x-3),Math.round(e.y-cam.y-3),e.w+6,e.h+6);g.restore();}}
  for(const f of EC_FX){const p=1-f.t/f.T,x=f.x-cam.x,y=f.y-cam.y;g.save();g.globalAlpha=(1-p)*0.8;g.strokeStyle=f.k==='copy'?f.col:'#c8e8ff';g.lineWidth=f.k==='copy'?3:1;
    for(let i=0;i<(f.k==='copy'?3:2);i++){const r=(f.k==='copy'?f.R:30)*Math.min(1,p+i*0.18);g.beginPath();g.ellipse(Math.round(x),Math.round(y),r,r*0.45,0,0,6.283);g.stroke();}g.restore();}};}

/* ---------- 몬스터 그림 (2탄 고유 — 소리가 깎아 낸 돌 · 되돌아오는 동심원) ---------- */
const EC_DRAW={
  old(e,cx,by,t,P3,w,h){/* 속이 빈 사람 꼴 — 입 자리만 둥글게 패였다 */const sway=Math.sin(t*2)*1.5,top=by-h-2;
    gE(cx,by-2,w*0.6,3,'rgba(0,0,0,0.25)');
    g.save();g.globalAlpha*=0.85;gE(cx+sway*0.3,by-h*0.42,w*0.5,h*0.46,P3[1]);gE(cx+sway*0.5,top+h*0.26,w*0.4,h*0.24,P3[1]);g.restore();
    gE(cx+sway*0.5,top+h*0.26,w*0.26,h*0.16,P3[0]);gE(cx+sway*0.5,top+h*0.3,w*0.12,h*0.08,'#000');
    for(let i=0;i<3;i++){const r=((t*0.8+i/3)%1),a=0.5*(1-r);g.save();g.globalAlpha*=a;gL(Array.from({length:9},(_,k)=>{const q=-0.9+k*0.225;return [cx+sway*0.5+Math.cos(q)*(w*0.4+r*w),top+h*0.3+Math.sin(q)*(h*0.2+r*h*0.4)];}),P3[2],1);g.restore();}
    gR(cx-w*0.32,by-h*0.22,w*0.64,1,P3[2]);gR(cx-w*0.22,by-h*0.12,w*0.44,1,P3[2]);},
  name(e,cx,by,t,P3,w,h){/* 떠 있는 패인 돌판 — 글자가 아니라 소리 자국 */const y0=by-h-4+Math.sin(t*1.6)*3;
    gR(cx-w*0.5,y0,w,h*0.9,P3[0]);gR(cx-w*0.5+1,y0+1,w-2,h*0.9-2,P3[1]);
    for(let i=0;i<4;i++){const yy=y0+3+i*(h*0.2);g.save();g.globalAlpha*=0.8;gL([[cx-w*0.36,yy+2],[cx-w*0.1,yy],[cx+w*0.14,yy+2],[cx+w*0.34,yy+1]],P3[0],1.5);g.restore();}
    const glow=0.4+0.4*Math.sin(t*3+e.x);g.save();g.globalAlpha*=glow;gL([[cx-w*0.36,y0+h*0.5],[cx+w*0.34,y0+h*0.5]],P3[2],1);g.restore();
    g.save();g.globalAlpha*=0.4;gE(cx,by-1,w*0.4,2,'#000');g.restore();},
  bub(e,cx,by,t,P3,w,h){const r=Math.min(w,h)*0.55+Math.sin(t*4)*0.8,y=by-r-1;g.save();g.globalAlpha*=0.55;gC(cx,y,r,P3[1]);g.restore();
    g.strokeStyle=P3[2];g.lineWidth=1;g.beginPath();g.arc(cx,y,r,0,6.283);g.stroke();gC(cx-r*0.35,y-r*0.35,r*0.2,'#ffffff');
    gL(Array.from({length:7},(_,k)=>[cx-r*0.6+k*r*0.2,y+Math.sin(t*9+k)*r*0.25]),P3[2],1);},
  big(e,cx,by,t,P3,w,h){/* 겹쳐 선 메아리 셋 — 같은 모양이 조금씩 늦게 따라 선다 */
    for(let i=2;i>=0;i--){const dx=(i-1)*w*0.22+Math.sin(t*1.5-i*0.6)*2;g.save();g.globalAlpha*=i===1?1:0.45;EC_DRAW.old(e,cx+dx,by,t-i*0.25,P3,w*0.8,h*(i===1?1:0.92));g.restore();}},
  first(e,cx,by,t,P3,w,h){/* 처음보다 오래된 메아리: 바닥에 패인 둥근 자국(돌 테)이 일어선 것 — 가운데 빈 입, 둘레를 도는 가라앉은 이름 조각들 */
    const ph=e.hp<e.hpMax*0.33?3:e.hp<e.hpMax*0.66?2:1,cy=by-h*0.55,col=ph===3?'#fff0c8':P3[2],R=w*0.34;
    gE(cx,by-2,w*0.8,4,'rgba(0,0,0,0.35)');
    /* 되돌아 퍼지는 소리 고리 */
    for(let i=0;i<4;i++){const r=((t*0.5+i/4)%1),a=0.45*(1-r);g.save();g.globalAlpha*=a;g.strokeStyle=col;g.lineWidth=1.5;g.beginPath();g.ellipse(cx,cy,R+r*w*0.5,(R+r*w*0.5)*1.15,0,0,6.283);g.stroke();g.restore();}
    /* 돌 테: 소리가 깎아 낸 홈 */
    gE(cx,cy,R+5,(R+5)*1.15,P3[0]);gE(cx,cy,R+3,(R+3)*1.15,P3[1]);
    for(let i=0;i<14;i++){const a=i/14*6.283+Math.sin(t*0.3)*0.05;gL([[cx+Math.cos(a)*(R-1),cy+Math.sin(a)*(R-1)*1.15],[cx+Math.cos(a)*(R+4),cy+Math.sin(a)*(R+4)*1.15]],P3[0],1);}
    gE(cx,cy,R-1,(R-1)*1.15,P3[0]);gE(cx,cy,R*0.78,R*0.9,'#05040a');
    /* 빈 입 안쪽: 한 박자 늦게 깜빡이는 두 점, 3단계에선 새벽빛이 스민다 */
    const bl=0.5+0.5*Math.sin(t*2.2);g.save();g.globalAlpha*=0.4+0.5*bl;gC(cx-R*0.22,cy-R*0.18,1.6,col);gC(cx+R*0.22,cy-R*0.18,1.6,col);g.restore();
    {const mo=R*(0.14+0.05*Math.abs(Math.sin(t*3))*ph);g.save();g.globalAlpha*=0.8;g.strokeStyle=col;g.lineWidth=1.5;g.beginPath();g.ellipse(cx,cy+R*0.28,mo*1.4,mo,0,0,6.283);g.stroke();g.restore();}
    if(ph===3){g.save();g.globalAlpha*=0.25+0.15*Math.sin(t*4);gE(cx,cy,R*0.6,R*0.7,'#ffd890');g.restore();}
    /* 둘레를 도는 가라앉은 이름 조각 */
    const n=4+ph*2;for(let i=0;i<n;i++){const a=t*(0.5+ph*0.15)+i*6.283/n,x=cx+Math.cos(a)*w*0.62,y=cy+Math.sin(a)*w*0.5;
      gR(x-3,y-4,6,8,P3[0]);gR(x-2,y-3,4,6,P3[1]);gR(x-1.5,y-1,3,1,col);}
    gR(cx-w*0.5,by-3,w,2,P3[1]);}};
/* q16 2탄 몹 그림 틀에 「echo」 갈래로 끼운다 (그림자·번쩍임·예고 색은 q16이 맡는다) */
{const KIND=k=>/^g_ecold/.test(k)?'old':/^g_ecname/.test(k)?'name':/^g_ecbub/.test(k)?'bub':/^g_ecbig/.test(k)?'big':/^g_ecfirst/.test(k)?'first':null;
  const _f=g2Fam;g2Fam=k=>KIND(k||'')?'echo':_f(k);
  G2DRAW.echo=(e,cx,by,t,P3,v,w,h)=>{if(e.slT>0)P3=[P3[0],'#e0503a',P3[2]];EC_DRAW[KIND(e.kind)](e,cx,by,t,P3,w,h);};}
/* ---------- 보스 HP 막대 · 층 표시 ---------- */
{const _rh=renderHUD;renderHUD=function(){_rh();if(!M||!M.ecd||S.state!=='play'||S.win)return;
  const tx='메아리 던전 · 깊이 '+ecRun.depth+' (Lv'+ecDepthLv(ecRun.depth)+') · '+M.floor+'층 · '+Math.floor(ecRun.t/60)+'분 '+String(Math.floor(ecRun.t%60)).padStart(2,'0')+'초';
  txt(tx,UW/2,52,12,'#d8f0ff','center','700');
  const e=enemies.find(o=>(o.ecBoss||o.ecBig)&&!o.gone);if(!e)return;const x=196,y=8,w=520;
  rr(x-4,y-2,w+8,30,6,'rgba(8,10,24,0.88)','#a8c0e8');txt('Lv.'+e.d.lv+' '+e.d.name,x+4,y+12,12,'#e8f4ff','left','700');bar(x+190,y+3,w-196,14,e.hp,e.hpMax,'#a8c0e8','#3a4a7a');};}

/* ---------- 보스 처치 · 보상 ---------- */
function ecGive(id,n){/* 동료 가방이 차면(q5는 편지함으로 안 넘김) 편지함에 맡긴다 */for(let i=0;i<n;i++)if(!addItem(id,1)&&typeof mailPut==='function')mailPut(id,1,'메아리 던전 보상');}
{const _hv=harvest;harvest=function(e,full){const was=e.gone,boss=e.ecBoss;_hv(e,full);if(was||!boss||!g2On())return;
  for(const o of enemies)if(o.temp&&!o.gone){o.gone=true;o.dis=0.5;}
  const St=ecSt(),d=ecRun.depth,wk=ecWeek(),first=St.week!==wk||!(St.wkDepth||{})[d],L=ecDepthLv(d);ecRun.won=true;ecRun.boss=null;
  St.clears=(St.clears||0)+1;St.best[d]=Math.max(St.best[d]||0,10);const sec=Math.round(ecRun.t);St.bestT[d]=St.bestT[d]?Math.min(St.bestT[d],sec):sec;
  if(St.week!==wk){St.week=wk;St.wkDepth={};}St.wkDepth[d]=1;
  qBump('boss',1,{mob:e.kind,map:M.id,dungeon:EC_TOWER});
  const shard=first?12+d*4:5+d*2,tok=first?2:1;ecGive('g2m_ecshard',shard);ecGive('g2m_ectoken',tok);S.coins+=first?L*400:L*120;
  const got=[];if(first){const id=EC_GEAR[7][Math.floor(Math.random()*EC_GEAR[7].length)];ecGive(id,1);got.push(ITEMS[id].name);}
  const legP=(first?0.06:0.015)+0.01*d;if(S.lv>=G2M_TIER[8].lv&&Math.random()<legP){const id=EC_GEAR[8][Math.floor(Math.random()*EC_GEAR[8].length)];ecGive(id,1);got.push('【전설】 '+ITEMS[id].name);}
  save();later(0.8,()=>{if(M.id!==EC_LAST)return;talk('','공허의 바닥',[
    '메아리가 흩어진다. 마지막에 들린 건 누가 처음 불렀는지 모를 이름 한 마디였다. 바닥의 패인 자리가 조금 얕아졌다.',
    '깊이 '+d+' 돌파 · '+Math.floor(sec/60)+'분 '+(sec%60)+'초'+(St.bestT[d]===sec?' (최고 기록)':''),
    (first?'이번 주 첫 돌파 보상: ':'반복 보상: ')+'바닥의 메아리 조각 '+shard+' · 처음 부른 소리 '+tok+' · 광닢 '+(first?L*400:L*120)+(got.length?' · '+got.join(' · '):'')]);});};}

/* ---------- 메아리지기: 깊이 고르기 · 교환 · 설명 ---------- */
function ecEnterMenu(){const St=ecSt(),ch=[];for(let d=1;d<=6;d++){const L=ecDepthLv(d),ok=S.lv>=L;
    ch.push({label:'깊이 '+d+' · Lv'+L+(ok?'':' (Lv'+L+' 필요)')+(St.bestT[d]?' · 최고 '+Math.floor(St.bestT[d]/60)+'분 '+(St.bestT[d]%60)+'초':''),fn:()=>{if(!ok){toast('Lv'+L+'부터 내려갈 수 있다',1.6);return;}St.depth=d;save();goMap(ecFloorId(1));}});}
  ch.push({label:'그만두기',fn:()=>{}});talk(EC_KEEP,NPCNAME[EC_KEEP],['어느 깊이까지 내려갈래요? 깊을수록 오래된 소리가 남아 있어요.'],ch);}
function ecShop(page){const St=ecSt(),sh=S.inv.etc.g2m_ecshard||0,tk=S.inv.etc.g2m_ectoken||0,leg=page===8,list=EC_GEAR[leg?8:7],cs=leg?150:60,ct=leg?10:0;
  const ch=list.map(id=>({label:ITEMS[id].name+' · 조각 '+cs+(ct?' · 처음 부른 소리 '+ct:''),fn:()=>{
    if(sh<cs||tk<ct){toast('재료가 모자라다',1.4);}else if(addItem(id,1)){etcTake('g2m_ecshard',cs);if(ct)etcTake('g2m_ectoken',ct);toast(ITEMS[id].name+' · 동료 가방',1.8);save();}ecShop(page);}}));
  ch.push({label:leg?'「가라앉은 이름」 보기':'【전설】 「바닥의 빛」 보기',fn:()=>ecShop(leg?7:8)},{label:'그만두기',fn:()=>{}});
  talk(EC_KEEP,NPCNAME[EC_KEEP],['(바닥의 메아리 조각 '+sh+' · 처음 부른 소리 '+tk+')',leg?'바닥의 빛 — 바닥에 스며든 새벽 빛으로 엮은 거예요. 세트 '+EC_SETDESC[8]+'. Lv230부터 입어요.':'가라앉은 이름 — 소리가 깎은 돌로 만든 동료 장비예요. 세트 '+EC_SETDESC[7]+'. Lv200부터 입어요.'],ch);}
{const _nt=npcTalk;npcTalk=function(id){if(id!==EC_KEEP)return _nt(id);
  const qs=typeof npcQuestState==='function'?npcQuestState(id):null,qm=qs&&qs.mark;
  if(qm==='!'&&!S.g2.ecTalked){S.g2.ecTalked=1;return _nt(id);}/* 처음엔 의뢰부터 */
  const St=ecSt();talk(EC_KEEP,NPCNAME[EC_KEEP],[
    '여기 바닥은 같은 이름을 셀 수 없이 불러서 패인 자리예요. 부르던 소리는 끊겼는데, 메아리만 남아서 들은 걸 되돌려 줘요.',
    '오래된 메아리는 방금 맞은 동료 기술을 기억해요. 머리 위 색 점이 그 동료예요. 같은 동료 기술을 연달아 쓰면 그걸 따라 해서 되돌려 치고 단단해져요.',
    '다른 동료 기술을 섞으면 엇박이 나서 잘 깨져요. H 창 「행동 설정」으로 기술을 아껴 두게 하면 순서를 짤 수 있어요.',
    '돌파 '+(St.clears||0)+'회 · 이번 주 돌파한 깊이: '+(St.week===ecWeek()?Object.keys(St.wkDepth||{}).join('·')||'없음':'없음')],
    [{label:'내려가기 (깊이 고르기)',fn:ecEnterMenu},{label:'교환하기',fn:()=>ecShop(7)}].concat(qm?[{label:'주간 의뢰 「메아리 던전 돌파」'+(qm==='!'?' (받기)':qm==='?'?' (보상)':''),fn:()=>_nt(id)}]:[]).concat([{label:'그만두기',fn:()=>{}}]));};}
/* 주간 의뢰 */
QUESTS.g2w_echo={kind:'repeat',name:'메아리 던전 돌파',npc:EC_KEEP,repeat:{cd:604800},preCh:'g3c12',preLv:EC_DEPTH[0],blurb:'10층 · 주간',
  steps:[{need:{type:'floor',dungeon:EC_TOWER,n:10},prog:'메아리 던전 10층까지 내려가자'},{need:{type:'boss',map:EC_LAST,n:1},prog:'「처음보다 오래된 메아리」를 흩어 놓자'}],
  start:['바닥까지 내려가서 제일 오래된 메아리를 흩어 줄래요? 그게 남아 있으면 새로 부르는 이름이 다 묻혀요.','깊이는 상관없어요. 이번 주에 한 번이면 돼요.'],prog:'',done:['조용해졌네요. 이번 주엔 새 이름이 좀 들리겠어요.'],
  reward:{xp:{k:0.6},coin:()=>S.lv*900,items:[['g2m_ecshard',20],['g2m_ectoken',2],['hp4',5]]}};

/* ---------- 저장 ---------- */
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();o.ec=S.g2.ec||null;return o;};}
{const _in=g2InitState;g2InitState=function(o){_in(o);S.g2.ec=o&&o.ec?o.ec:null;};}

/* ---------- 배경음: 바닥 — 느리게 되돌아오는 종소리, 보스는 2탄 마지막 보스 곡을 빌린다 ---------- */
if(typeof BGM!=='undefined'&&BGM.def){
  BGM.def({g2_echodeep:{n:'메아리 던전 · 공허의 바닥 — 한 박자 늦게 되돌아오는 소리',key:62,bpm:58,mode:'loc',A:'1 7 6 7 1 2 1 7',B:'4 3 4 5 6 5 4 5',gen:'sparse',lead:'glass',lead2:'voice',acc:null,pad:'pdark',bass:'bdrone',bp:'drone',dr:'heart',room:5,wet:.6,echo:.6,fx:['waves']}});
  if(BGM.GAIN)BGM.GAIN.g2_echodeep=0.4;
  for(let f=0;f<=10;f++)BGM.MAPSONG[ecFloorId(f)]='g2_echodeep';
  BGM.stateHooks.unshift(()=>{if(!M||!M.ecd||(S.state!=='play'&&S.state!=='talk'))return null;if(enemies.some(o=>o.ecBoss&&!o.gone))return [BGM.SONGS.g2boss_final?'g2boss_final':'g2boss_mid',3];
    if(enemies.some(o=>o.ecBig&&!o.gone))return ['g2boss_mid',3];return null;});}
