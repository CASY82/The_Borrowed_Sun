/* Village waypoints: unlock by visiting, travel only from a settlement gate. */
const VILLAGE_IDS=Object.keys(VILLAGE_SHOPS).filter(id=>MAPS[id]);
for(const id of VILLAGE_IDS){const m=MAPS[id],origin=m.start||m.portals[0];let best=null;
 for(let c=3;c<m.cols-3;c++)for(let r=3;r<m.rows-1;r++){
  if(m.grid[r+1][c]!=='#'||m.grid[r][c]!=='.'||m.grid[r-1][c]!=='.'||nearRope(m,c,r))continue;
  if([...m.npcs,...m.portals,...m.torches].some(n=>Math.abs(n.c-c)<4&&Math.abs(n.r-r)<4))continue;
  const score=Math.abs(c-origin.c)+Math.abs(r-origin.r)*5;if(!best||score<best.score)best={c,r,score};
 }
 if(!best)throw Error('No waypoint floor: '+id);m.waypoint={c:best.c,r:best.r};
}
function markVillage(id){if(!MAPS[id]?.waypoint)return false;S.visitedVillages=S.visitedVillages||{town:true};const fresh=!S.visitedVillages[id];S.visitedVillages[id]=true;return fresh;}
const _loadMap_waypoint=loadMap;loadMap=function(id,from){_loadMap_waypoint(id,from);const fresh=markVillage(id);
 if(S.waypointTo===id&&M.waypoint){const p=M.waypoint;P.x=p.c*TS+3;P.y=(p.r+1)*TS-P.h;P.vx=P.vy=0;P.climb=false;P.onGround=true;S.lastSafe={x:P.x,y:P.y};S.cam.x=M.cols*TS<W?(M.cols*TS-W)/2:clamp(P.x-W/2,0,M.cols*TS-W);S.cam.y=clamp(P.y-H*.6,0,Math.max(0,M.rows*TS-H));}
 delete S.waypointTo;if(fresh&&S.state==='play')toast(M.name+' 이동진 등록 · 방문한 마을로 무료 이동',3);
};
// Old saves lacked a visit ledger. Recover only settlements evidenced by story progress.
const _continue_waypoint=continueGame;continueGame=function(){const d=loadData();_continue_waypoint();if(!d)return;
 if(!d.visitedVillages){
  if(S.c4.met)markVillage('burrow');
  if(S.c6.done||S.c7.started||['town','room','momo','night','done'].includes(S.c6.stage))markVillage('salgu');
  if(S.c7.gordinSeen)markVillage('gordin');
  for(const id of VILLAGE_IDS){const chap=MAPS[id].chap;if(chap&&chDone(chap))markVillage(id);}
 }
 markVillage(S.map);save();
};
function waypointNear(){const p=M.waypoint;return !!p&&Math.hypot(P.x+P.w/2-(p.c*TS+8),P.y+P.h/2-((p.r+1)*TS-14))<28;}
function waypointAvailable(){return S.state==='play'&&!S.talk&&!S.fade&&!S.bossActive&&waypointNear();}
function openWaypoints(){if(!waypointAvailable())return;markVillage(S.map);S.waypointPage=0;S.waypointFrom=S.map;S.win='waypoints';save();}
function travelVillage(id){if(S.win!=='waypoints'||S.waypointFrom!==S.map||S.state!=='play'||S.fade||S.bossActive||!VILLAGE_IDS.includes(id)||!S.visitedVillages?.[id]||id===S.map)return false;
 S.win=null;delete S.waypointFrom;S.waypointTo=id;goMap(id);return true;
}
const _nearThings_waypoint=nearThings;nearThings=function(){const near=_nearThings_waypoint();if(!M.waypoint||!waypointNear())return near;const p=M.waypoint;return {k:'waypoint',x:p.c*TS+8,y:(p.r+1)*TS-14};};
const _useThing_waypoint=useThing;useThing=function(it){if(it.k==='waypoint'){openWaypoints();return;}return _useThing_waypoint(it);};
function drawWaypoints(){const x=210,y=48,w=540,h=430;panel(x,y,w,h,'마을 이동진');
 txt('방문한 마을을 선택하면 해당 마을의 이동진으로 이동합니다.',x+18,y+55,13,'#5a4a30');
 const page=clamp(S.waypointPage||0,0,Math.ceil(VILLAGE_IDS.length/6)-1);
 VILLAGE_IDS.slice(page*6,page*6+6).forEach((id,i)=>{const yy=y+72+i*47,known=!!S.visitedVillages?.[id],here=id===S.map;
 rr(x+14,yy,w-28,41,6,here?'#e1f0e5':known?'#fff8ea':'#e1dacd','#b6a782');
 txtFit(MAPS[id].name,x+26,yy+26,w-150,15,known?'#3a2a10':'#8a8070','700');
 btn(x+w-112,yy+7,86,27,here?'현재 마을':known?'이동':'미방문',()=>travelVillage(id),false,!known||here);
 });pageControls(x+18,y+365,w-36,page,Math.ceil(VILLAGE_IDS.length/6),p=>{S.waypointPage=p;});
 txt('마을에 도착하면 자동 등록 · 미방문 마을은 이동할 수 없습니다.',x+18,y+414,12,'#7a6a50');
}
const _drawWin_waypoint=drawWin;drawWin=function(){if(S.win==='waypoints')return drawWaypoints();return _drawWin_waypoint();};
// Render the landmark in the world layer, behind people, with its generated alpha intact.
const waypointImage=new Image();let waypointImageReady=false;
waypointImage.onload=()=>{waypointImageReady=true;};
waypointImage.onerror=()=>{waypointImageReady=false;};
waypointImage.src='./assets/village-waypoint.png';
const _drawWorldThings_waypoint=drawWorldThings;drawWorldThings=function(cam){_drawWorldThings_waypoint(cam);const p=M.waypoint;if(!p||!waypointImageReady)return;
 const h=58,w=h*971/1039,x=p.c*TS+8-cam.x,y=(p.r+1)*TS-cam.y+3;
 g.save();g.imageSmoothingEnabled=false;g.drawImage(waypointImage,142,116,971,1039,Math.round(x-w/2),Math.round(y-h),w,h);g.restore();
};
const _drawWorldLabels_waypoint=drawWorldLabels;drawWorldLabels=function(cam){_drawWorldLabels_waypoint(cam);const p=M.waypoint;if(!p)return;
 const x=(p.c*TS+8-cam.x)*2,y=((p.r+1)*TS-cam.y)*2;
 otxt('마을 이동진 · '+keyOf('up'),x,y-124,13,'#ffe0a0','#201810','center','800');
};
markVillage(S.map);
