/* Modest hunting rebalance. Authored stats remain the baseline; no player-level damage gate. */
const HuntBalance={
  bossKinds:new Set(['boss',...CHAPTERS.flatMap(ch=>ch.beats.filter(b=>b.boss).map(b=>b.boss.mob)),...FIELDS.filter(f=>f.boss).map(f=>f.boss.id)]),
  factors(lv,type='normal'){
    const band=Math.floor(Math.max(1,lv)/50);
    let hp=1+band*.12,atk=1+band*.05;
    if(type==='elite'){hp*=1.25;atk*=1.10;}
    if(type==='boss'){hp*=lv>=70?1.35:1.15;atk*=lv>=70?1.15:1.08;}
    return {hp,atk,xp:.95};
  },
  apply(){
    for(const [id,d] of Object.entries(MOBS)){
      if(d.dynamicStats||d.balanceV1||d.noReward||!(d.xp>0))continue;
      const type=this.bossKinds.has(id)||/boss/i.test(id)||d.charge?'boss':/_e$/.test(id)?'elite':'normal';
      const f=this.factors(d.lv||1,type);
      d.balanceV1={hp:d.hp,atk:d.atk,xp:d.xp,type};
      d.hp=Math.round(d.hp*f.hp);d.atk=Math.round(d.atk*f.atk);d.xp=Math.max(1,Math.round(d.xp*f.xp));
    }
  }
};
HuntBalance.apply();
// The boot/reset before this late module can already have spawned an encounter.
for(const e of enemies){const b=e.d.balanceV1;if(b){const ratio=e.hp/e.hpMax;e.hpMax=Math.round(e.hpMax*e.d.hp/b.hp);e.hp=Math.round(e.hpMax*ratio);}}
