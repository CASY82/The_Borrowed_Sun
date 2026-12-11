/* Population grows with active time in the current hunting map; reset on entry. */
const HuntDensity=(()=>{
 let elapsed=0,tick=0;
 function templates(){return (M.spawns||[]).filter(sp=>{const d=MOBS[sp.mob];return d&&d.xp>0&&!/boss|_e$/.test(sp.mob)&&!d.noReward&&!d.elite&&!d.boss;/* 엘리트(2탄 g_store 등 이름에 _e가 없는 것)는 늘리지 않는다 — 장 목표 엘리트가 수십 마리로 불어나던 문제 */});}
 function localKind(){const ts=templates();if(!ts.length)return null;return ts[Math.floor(Math.random()*ts.length)].mob;}
 const oldLoad=loadMap;loadMap=function(...args){elapsed=0;tick=0;return oldLoad(...args);};
 const oldTick=respawnTick;respawnTick=function(dt){oldTick(dt);
  if(S.state!=='play'||M.safe||M.noRespawn||M.boss||S.bossActive)return;
  const ts=templates();if(!ts.length)return;elapsed+=dt;tick+=dt;if(tick<5)return;tick=0;
  const target=Math.min(100,ts.length+10+Math.floor(elapsed/15)*10),count=enemies.filter(e=>!e.gone).length;
  for(let i=0;i<Math.min(10,target-count);i++){const sp=ts[Math.floor(Math.random()*ts.length)],c=clamp(sp.c+Math.floor(Math.random()*7)-3,2,M.cols-3);let r=sp.r;
   if(!MOBS[sp.mob].fly){let found=false;for(let rr=Math.max(1,r-3);rr<Math.min(M.rows-1,r+5);rr++)if(!isSolid(c,rr)&&(isSolid(c,rr+1)||isOneWay(c,rr+1))){r=rr;found=true;break;}if(!found)continue;}
   if(Math.abs(P.x-c*TS)<48&&Math.abs(P.y-r*TS)<48)continue;
   const e=mkMob(sp.mob,c,r,null);e.spawnFx=.7;e.huntExtra=true;enemies.push(e);
  }
 };
 return {localKind,templates};
})();
