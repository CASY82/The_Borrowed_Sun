/* ===== 사냥터 엔진 (기획서 4장) — 템플릿 A 층계형 · B 탑형 · C 평원형, 엘리트, 필드 보스, 5초 리젠, @back, 동행 셈 ===== */
const FIELD_BY={};
function fh(i,s){const x=Math.sin(i*127.1+s*311.7)*43758.5453;return x-Math.floor(x);}
function lighten(h,f){const [r,g,b]=hexRGB(h);const k=v=>Math.max(0,Math.min(255,Math.round(f>0?v+(255-v)*f:v*(1+f))));return '#'+[k(r),k(g),k(b)].map(v=>v.toString(16).padStart(2,'0')).join('');}
/* 발판 아래쪽 표면 찾기: 열 c에서 행 r 아래로 가장 먼저 만나는 발판 행(없으면 지면) */
function surfBelow(d,c,r){let best=d.ground;for(const [a,b,pr] of d.plats)if(c>=a&&c<=b&&pr>r&&pr<best)best=pr;return best;}
const FIELD_T={
  A:{cols:140,rows:30,ground:27,build(d,s){const rows=[23,19,15,11];rows.forEach((R,fi)=>{const n=fi<2?4:3,seg=131/n;for(let i=0;i<n;i++){const len=Math.round(22-fi*2-fh(i+fi*7,s)*4),st=Math.round(5+i*seg+(seg-len)/2+(fh(i+fi*3,s+1)-0.5)*6);d.plats.push([st,Math.min(d.cols-4,st+len),R]);}});
      for(const [a,b,R] of d.plats.slice()){const c=Math.round((a+b)/2)+(fh(a,s)<0.5?-3:3);d.climbs.push([c,R,surfBelow(d,c,R)-1,fh(b,s)<0.4?'H':'|']);}},
    slots(d){const o=[];for(let i=0;i<8;i++)o.push([10+i*16,d.ground-1,0]);for(const [a,b,R] of d.plats){const n=(b-a)>17?2:1;for(let k=0;k<n;k++)o.push([Math.round(a+(b-a)*(k+1)/(n+1)),R-1,1]);}return o.slice(0,30);},bossAt:d=>[70,d.ground-1]},
  B:{cols:44,rows:112,ground:109,build(d){for(let i=0;i<17;i++){const R=104-i*6,left=i%2===0;d.plats.push(left?[5,23,R]:[21,39,R]);}d.plats.push([2,42,4]);
      for(const [,,R] of d.plats){d.climbs.push([22,R,surfBelow(d,22,R)-1,'|']);}},
    slots(d){const o=[[10,d.ground-1,0],[34,d.ground-1,0]];for(const [a,b,R] of d.plats){if(R===4)continue;o.push([a+3,R-1,1],[b-3,R-1,1]);}return o.slice(0,32);},bossAt:d=>[22,3]},
  C:{cols:200,rows:24,ground:21,build(d,s){for(let i=0;i<12;i++){const R=i%2?13:17,len=Math.round(10+fh(i,s)*6),st=Math.round(8+i*15.5+fh(i,s+2)*4);d.plats.push([st,Math.min(d.cols-4,st+len),R]);}
      let k=0;for(const [a,b,R] of d.plats.slice()){if(k++>=8&&R===13)continue;const c=Math.round((a+b)/2);d.climbs.push([c,R,surfBelow(d,c,R)-1,'H']);}},
    slots(d){const o=[];for(let i=0;i<14;i++)o.push([8+i*13.5|0,d.ground-1,0]);for(const [a,b,R] of d.plats)o.push([Math.round((a+b)/2),R-1,1],[Math.round((a+b)/2),R-4,2]);return o.slice(0,28);},bossAt:d=>[150,d.ground-1]}};
const PROP_KINDS=['lamp','crystal','ruin','bone','rock'];
function fieldMob(F,mb,i){const k=['a','b','c'][i],p=F.pal,ramp=k==='a'?p:k==='b'?[p[0],lighten(p[1],0.15),p[2]]:[lighten(p[0],-0.15),p[1],p[2]];
  RAMPS[mb.id]={base:mb.vk,ramp};RAMPS[mb.id+'_e']={base:mb.vk,ramp:[ramp[0],ramp[1],'#fff2c8']};
  const L=mb.lv,mat='mat_'+F.no.toLowerCase(),gear=fieldGear(F),pot=L>=40?['hp3','mp3']:['hp2','mp2'];
  const drops=[[mat,0.45],[pot[0],0.06],[pot[1],0.06]].concat(gear.map(g=>[g,/^(hook|chain)/.test(g)?0.008:0.012]));
  defMob(mb.id,{name:mb.name,lv:L,hp:mb.hp,atk:mb.atk,xp:mb.xp,coin:mb.coin,vk:mb.id,s:1,fly:mb.fly,spd:mb.fly?40:44,drops});
  defMob(mb.id+'_e',{name:'짙은 '+mb.name,lv:L,hp:mb.hp*8,atk:Math.round(mb.atk*1.4),xp:mb.xp*6,coin:[mb.coin[0]*5,mb.coin[1]*5],vk:mb.id+'_e',s:1.35,fly:mb.fly,spd:mb.fly?40:44,
    drops:[[mat,1],[mat,1],[pot[0],0.3],[pot[1],0.3],['glow',0.02],['shard',0.1]].concat(gear.length?[[gear[(L*7)%gear.length],1]]:[])});}
function fieldGear(F){const out=[];for(const t of F.tiers)for(const k of ['hook','chain','hat','coat','boots','ring'])if(ITEMS[k+'t'+t])out.push(k+'t'+t);return out;}
function fieldOpen(F){if(F.no>='F09')return chDone('p3c12');const m=F.entry&&F.entry[0];if(m==='inkgol')return !!(S.c8&&(S.c8.started||S.c8.done));const ch=CHAPTERS.find(c=>c.maps.some(x=>x.id===m));return !!(ch&&(chs(ch.id).started||chDone(ch.id)));}
function buildField(F){const T=FIELD_T[F.type],s=parseInt(F.no.slice(1));const d={id:F.id,name:F.name,theme:F.theme,cols:T.cols,rows:T.rows,ground:T.ground,plats:[],climbs:[],spawns:[],props:[],bright:0.5,
    portals:[{c:2,r:T.ground-1,to:'@back',label:'돌아가기'}],npcs:[{id:'fs'+F.no.slice(1),c:6,r:T.ground-1}],start:{c:4,r:T.ground-1}};
  T.build(d,s);const W=[3,2,2];
  T.slots(d).forEach(([c,r,lay],i)=>{let pick=Math.floor(fh(i,s+5)*7);pick=pick<3?0:pick<5?1:2;const mb=F.mobs[pick];if(lay===2&&!mb.fly)return;if(c<10)return;d.spawns.push([c,r,mb.id]);});
  for(let c=12,i=0;c<d.cols-6;c+=12,i++)d.props.push([c,PROP_KINDS[(i+s)%3+(s%2)]]);
  const m=buildMap(d);Object.assign(m,{field:F.no,lvRange:F.lv,regen:5,eliteP:0.02,region:'f'+F.no.slice(1)});FIELD_BY[F.id]=F;return m;}
const MAT_NAMES={};
for(const F of FIELDS){const mat='mat_'+F.no.toLowerCase(),L=F.mobs[1].lv;ITEMS[mat]={name:F.mat,type:'etc',icon:'crystal',color:[lighten(F.pal[2],0.2),F.pal[1],F.pal[0]],sell:Math.max(10,Math.round(5*L)),desc:F.name+'에서 모은 재료. 사냥터 기록원이 모은다'};
  F.mobs.forEach((mb,i)=>fieldMob(F,mb,i));
  if(F.boss){const B=F.boss;RAMPS[B.id]={base:B.vk,ramp:[F.pal[0],F.pal[1],'#fff2c8']};const gear=fieldGear(F);
    defMob(B.id,{name:B.name,lv:B.lv,hp:B.hp,atk:B.atk,xp:B.xp,coin:B.coin,vk:B.id,s:B.s,bw:22,bh:15,spd:46,charge:260,summon:F.mobs[0].id,
      drops:[['mat_'+F.no.toLowerCase(),1],['mat_'+F.no.toLowerCase(),1],['shard',1],['shard',1],['bond',0.05],['glow',0.25],['hp3',1],['mp3',1]].concat(gear.slice(0,6).map((g,i)=>[g,i<2?1:0.2]))});}
  buildField(F);const nid='fs'+F.no.slice(1);LOOK[nid]=LOOK.scribe;NPCNAME[nid]='사냥터 기록원';
  if(F.entry)addEntry(F.entry[0],{c:F.entry[1],r:F.entry[2],to:F.id,label:'사냥터 · '+F.name,hidden:()=>!fieldOpen(F)});
  /* 사냥터 퀘스트 2개: 조사(반복 4시간) · 소탕(일일) */
  const q=F.no.toLowerCase();
  QUESTS[q+'_c']={kind:'field',name:F.name+' 조사',npc:nid,repeat:{cd:14400},need:{type:'item',item:mat,n:25},blurb:F.mat+' 25개',
    start:[F.name+'에 대한 기록을 모으고 있어요.',F.mat+' 25개를 가져다줄래요? 어디서 무엇이 나는지 장부에 적어 두려고요.'],startAgain:'다시 '+F.mat+' 25개를 모아 줄래요? 기록은 쌓일수록 좋아요.',
    prog:F.mat+' 25개를 모으자',done:['고마워요. 이 장은 당신 덕에 채워졌어요.'],reward:{xp:{k:0.2},coin:0,items:[],fn:()=>{const g=fieldGear(F).filter(x=>!/^(hook|chain)/.test(x));if(g.length)addItem(g[Math.floor(Math.random()*g.length)],1);}},again:{xp:{k:0.03},coin:0,items:[['whet',1]]}};
  QUESTS[q+'_d']={kind:'daily',name:F.name+' 소탕',npc:nid,repeat:'daily',dailyGroup:'field',dailyCap:3,blurb:F.target+' 외 200 · 짙은 것 1',
    steps:[{need:{type:'harvest',map:F.id,n:200},prog:F.name+'에서 녹틸 200마리를 처치하자'},{need:{type:'elite',map:F.id,n:1},prog:'「짙은」 녹틸을 하나 처치하자'}],
    start:['오늘 '+F.name+'이 시끄러워요. '+F.target+' 무리를 200마리 거두고, 짙은 것도 하나 거둬 줘요.'],prog:'소탕 중',done:['오늘 몫은 끝났어요. 내일 또 와요.'],
    reward:{xp:{k:0.25},coin:0,items:[['bond',1]]},again:{xp:{k:0.03},coin:()=>40*S.lv,items:[]}};}
/* 리젠·엘리트 */
const _mkMob_f=mkMob;mkMob=function(kind,c,r,sp){if(sp&&M&&M.field&&MOBS[kind+'_e']&&!enemies.some(e=>e.elite&&!e.gone)&&Math.random()<(M.eliteP||0.02)){const e=_mkMob_f(kind+'_e',c,r,sp);e.elite=true;e.hpShow=99;later(0.05,()=>toast(e.d.name+'이(가) 나타났다',2.4));return e;}return _mkMob_f(kind,c,r,sp);};
/* 거둠: 필드 보스 분기 · 5초 리젠 · 동행 셈 */
const _harvest_f=harvest;harvest=function(e,full){if(e.gone)return;const fb=e.gb&&e.gb.field;if(fb){e.fboss=true;delete e.gb;e.boss=false;}
  if(M.field&&!e.noReward){const now=S.time;if(S.combo&&S.combo.who!==P.cur&&now-S.combo.t<8){S.combo.lv=Math.min(3,S.combo.lv+1);S.combo.until=now+15;if(S.combo.lv>0)floats.push({x:P.x+5,y:P.y-22,t:'동행 셈 '+S.combo.lv+'단계',life:1,col:'#c8f0ff'});}S.combo=Object.assign(S.combo||{lv:0,until:0},{who:P.cur,t:now});}
  S._hx=true;try{_harvest_f(e,full);}finally{S._hx=false;}
  if(M.field&&e.sp)e.sp.timer=M.regen||5;
  if(fb){S.bossActive=false;S.fb=S.fb||{};const F=FIELD_BY[fb];S.fb[fb]=Date.now()+((F&&F.boss&&F.boss.re)||1200)*1000;toast(e.d.name+'을(를) 거뒀다 · 다음 출현까지 '+Math.round(((F&&F.boss.re)||1200)/60)+'분',3);for(const o of enemies)if(o.temp&&!o.gone){o.gone=true;o.dis=0.5;}save();}};
const _gainXP_f=gainXP;gainXP=function(n,wx,wy){if(S._hx&&S.combo&&S.combo.lv>0&&S.time<S.combo.until)n=Math.round(n*(1+0.1*S.combo.lv));return _gainXP_f(n,wx,wy);};
/* 들어갈 때: 돌아갈 곳 기억, 필드 보스 출현 */
const _loadMap_f=loadMap;loadMap=function(id,from){const prev=M&&M.id;_loadMap_f(id,from);
  if(M.field){S.fieldSeen=S.fieldSeen||{};S.fieldSeen[id]=1;if(prev&&MAPS[prev]&&!MAPS[prev].field)S.fieldRet={map:prev};
    const F=FIELD_BY[id];if(F&&F.boss){S.fb=S.fb||{};if(!(S.fb[id]>Date.now()))later(3,()=>{if(M.id!==id||enemies.some(e=>e.d.id===F.boss.id&&!e.gone))return;const [c,r]=FIELD_T[F.type].bossAt(M);
      const e=mkMob(F.boss.id,c,r,null);e.boss=true;e.gb={field:id,home:e.x,phase:0};e.face=-1;enemies.push(e);S.bossActive=true;toast(F.boss.name+'이(가) 나타났다!',3);});}}};
MOBS_ID_FIX:{for(const k in MOBS)if(!MOBS[k].id)MOBS[k].id=k;}
const _useThing_f=useThing;useThing=function(it){if(it.k==='portal'&&it.p.to==='@back'){const r=S.fieldRet&&MAPS[S.fieldRet.map]?S.fieldRet.map:chDone('p3c12')?'town':fieldHome();goMap(r);return;}_useThing_f(it);};
function fieldHome(){const F=FIELD_BY[M.id];return F&&F.entry?F.entry[0]:'town';}
/* 대기 캐릭터 회복: 사냥터에서는 초당 최대 HP의 1% */
const _updateTQ_f=updateTQ;updateTQ=function(dt){_updateTQ_f(dt);if(M&&M.field&&S.tagUnlocked){const o=C[P.cur==='seon'?'bran':'seon'];if(o&&o.st&&!o.down)o.hp=Math.min(o.st.hpMax,o.hp+o.st.hpMax*0.01*dt);}};
