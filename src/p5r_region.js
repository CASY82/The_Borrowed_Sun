/* ===== 테마 지역 공통 (기획서 5.1) — 지역 테마·몹·사냥 맵·탑 층·주울 것·지역 보스 ===== */
const REGIONS={};
function regTheme(id,base,o){const B=THEMES[base];defTheme(id,Object.assign({},B,o,{tiles:Object.assign({},B.tiles,o.tiles||{})}));}
function regMob(id,o){const R=o.ramp;RAMPS[id]={base:o.vk,ramp:R};RAMPS[id+'_e']={base:o.vk,ramp:[R[0],R[1],'#fff2c8']};
  defMob(id,{name:o.name,lv:o.lv,hp:o.hp,atk:o.atk,xp:o.xp,coin:[Math.round(7*o.lv),Math.round(10.5*o.lv)],vk:id,s:o.s||1,fly:!!o.fly,spd:o.fly?40:44,drops:o.drops||[]});
  defMob(id+'_e',{name:'짙은 '+o.name,lv:o.lv,hp:o.hp*8,atk:Math.round(o.atk*1.4),xp:o.xp*6,coin:[Math.round(35*o.lv),Math.round(52*o.lv)],vk:id+'_e',s:(o.s||1)*1.35,fly:!!o.fly,spd:o.fly?40:44,drops:(o.edrops||[]).concat([['shard',0.1],['glow',0.02]])});}
/* 사냥 맵: 사냥터 템플릿(A/B/C)을 그대로 쓰고 몹 목록만 지역 것으로 */
function regField(o){const T=FIELD_T[o.type],s=o.seed||7;const d={id:o.id,name:o.name,theme:o.theme,cols:T.cols,rows:T.rows,ground:T.ground,plats:[],climbs:[],spawns:[],props:[],bright:o.bright!=null?o.bright:0.55,
    portals:(o.portals||[]).map(p=>Object.assign({r:T.ground-1},p)),npcs:o.npcs||[],start:{c:4,r:T.ground-1}};
  T.build(d,s);T.slots(d).forEach(([c,r,lay],i)=>{if(c<10)return;const mb=o.mobs[i%o.mobs.length];if(lay===2&&!MOBS[mb].fly)return;d.spawns.push([c,r,mb]);});
  for(let c=14,i=0;c<d.cols-6;c+=(o.propGap||12),i++)d.props.push([c,o.props[i%o.props.length]]);
  const m=buildMap(d);Object.assign(m,{field:o.region,lvRange:o.lv,regen:5,eliteP:o.eliteP||0.02,region:o.region,wet:o.wet?d.plats.filter((p,i)=>i%4===1):null});FIELD_BY[o.id]={no:o.region,name:o.name,type:o.type,entry:null,boss:null};return m;}
/* 탑 층: 40×22 방, 몹을 다 거두면 위층 문이 열린다 */
function regFloor(o){const d={id:o.id,name:o.name,theme:o.theme,cols:40,rows:22,ground:19,plats:[[5,15,15],[24,34,15],[13,26,11]],climbs:[[8,15,18,'H'],[31,15,18,'H'],[19,11,14,'|']],spawns:[],props:[[4,'shelf'],[20,'shelf'],[35,'shelf']],bright:o.bright||0.5,
    portals:[{c:2,r:18,to:o.down,label:o.downLabel||'아래층'}],npcs:o.npcs||[],start:{c:4,r:18},safe:!!o.safe};
  if(o.up)d.portals.push({c:37,r:18,to:o.up,label:o.upLabel||'위층',hidden:()=>enemies.some(e=>!e.gone&&!e.temp)&&!o.safe});
  (o.mobs||[]).forEach((mb,i)=>{const spots=[[10,18],[16,18],[24,18],[30,18],[8,14],[12,14],[27,14],[32,14],[16,10],[22,10]];const [c,r]=spots[i%spots.length];d.spawns.push([c,r,mb]);});
  const m=buildMap(d);Object.assign(m,{floor:o.floor,tower:o.tower,region:o.region,lvRange:o.lv,noRespawn:!o.safe,eliteOnce:o.elite,hpMul:o.hpMul||1,timer:o.timer||0,wetAll:o.wetAll});return m;}
/* 탑 층은 다시 생기지 않는다(문을 열기 위해 비워야 하므로) · 층 도달 퀘스트 · 제한 시간 */
const _harvest_rg=harvest;harvest=function(e,full){const was=e.gone;_harvest_rg(e,full);if(!was&&M.noRespawn&&e.sp)e.sp.timer=1e9;if(!was&&M.noRespawn&&!enemies.some(o=>!o.gone&&!o.temp&&o!==e))toast('층을 비웠다 · 위층 문이 열렸다',2.2);};
const _mkMob_rg=mkMob;mkMob=function(kind,c,r,sp){const e=_mkMob_rg(kind,c,r,sp);if(M&&M.hpMul&&M.hpMul!==1&&!e.boss){e.hp=e.hpMax=Math.round(e.hpMax*M.hpMul);}return e;};
const _loadMap_rg=loadMap;loadMap=function(id,from){_loadMap_rg(id,from);if(M.floor){qBump('floor',M.floor,{dungeon:M.tower});S.floorBest=S.floorBest||{};S.floorBest[M.tower]=Math.max(S.floorBest[M.tower]||0,M.floor);
    if(M.eliteOnce){const sp=M.spawns[M.spawns.length-1];if(sp){const e=enemies.find(x=>x.sp===sp);if(e&&MOBS[e.d.id+'_e']){const k=enemies.indexOf(e);const ne=_mkMob_rg(e.d.id+'_e',sp.c,sp.r,sp);ne.elite=true;ne.hpShow=99;enemies[k]=ne;}}}
    S.floorT=M.timer?M.timer:0;}
  if(M.wet||M.wetAll)S.inkT=0;};
/* 주울 것(책갈피 등): M.picks=[{c,r,id,label,fn}] · ↑로 줍기 */
const _nearThings_rg=nearThings;nearThings=function(){const b=_nearThings_rg();if(!M.picks)return b;const cx=P.x+P.w/2,cy=P.y+P.h/2;for(const pk of M.picks){if(pk.gone&&pk.gone())continue;const x=pk.c*TS+8,y=pk.r*TS+8,d=Math.hypot(x-cx,y-cy);if(d<24&&(!b||d<Math.hypot(b.x-cx,b.y-cy)))return {k:'pick',pk,x,y};}return b;};
const _useThing_rg=useThing;useThing=function(it){if(it.k==='pick'){it.pk.fn();return;}_useThing_rg(it);};
/* 지역 보스: 맵에 들어가면 나타난다(하루 한 번 보상) */
function regBossSpawn(id,mob,c,r){const e=mkMob(mob,c,r,null);e.boss=true;e.rboss=true;e.gb={field:id,home:e.x,phase:0,region:true};e.face=-1;enemies.push(e);S.bossActive=true;toast(MOBS[mob].name+'!',2.4);}
const _harvest_rg2=harvest;harvest=function(e,full){const rb=e.rboss&&!e.gone;if(rb){S.rbDay=S.rbDay||{};const k=e.d.id,today=dayKey();const first=S.rbDay[k]!==today;S.rbDay[k]=today;if(!first){e.noReward=false;e.d=Object.assign({},e.d,{drops:[],xp:Math.round(e.d.xp*0.1)});}}
  _harvest_rg2(e,full);if(rb){S.bossActive=false;if(S.fb)delete S.fb[M.id];}};
/* 제한 시간 층 · 잉크비 같은 지역 기믹은 지역 파일에서 regTick에 등록 */
const REG_TICKS=[];const _updateTQ_rg=updateTQ;updateTQ=function(dt){_updateTQ_rg(dt);for(const f of REG_TICKS)f(dt);
  if(M.timer&&S.floorT>0&&enemies.some(e=>!e.gone&&!e.temp)){S.floorT-=dt;if(S.floorT<=0){toast('시간이 다 됐다 · 1층부터 다시',3);goMap(M.towerStart||(MAPS[M.tower+'_1']?M.tower+'_1':M.portals[0].to));/* 사냥 던전(hd*)은 towerStart가 없다 */}}};
function setPlats(list,on){for(const [a,b,r] of list)for(let c=a;c<=b;c++){const t=M.grid[r][c];if(on&&t==='.')M.grid[r][c]='=';if(!on&&t==='=')M.grid[r][c]='.';}lvKey=-1;}
