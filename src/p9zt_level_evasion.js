/* A level gap is a fixed dodge chance, independent of player stats.
   Damage-over-time ticks keep their existing behavior after an effect lands. */
function levelDodgeChance(enemyLevel,playerLevel){const gap=enemyLevel-playerLevel;
 return gap>=15?0.8:gap>=10?0.4:0;
}
const _hitMob_levelDodge=hitMob;
hitMob=function(e,mult,kb,tag){
 const chance=e&&!e.gone&&tag!=='weaponBurn'&&tag!=='dot'?levelDodgeChance(e.d?.lv||0,S.lv):0;
 if(chance&&Math.random()<chance){
  floats.push({x:e.x+e.w/2,y:e.y-9,t:'회피',life:.7,col:'#c7e7ff'});
  return;
 }
 return _hitMob_levelDodge(e,mult,kb,tag);
};
