const fs0=require('fs');
eval(fs0.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c);
for(const [lv,hp,atk] of [[49,1,1],[50,1.12,1.05],[99,1.12,1.05],[100,1.24,1.10],[150,1.36,1.15],[200,1.48,1.2],[250,1.6,1.25]]){
 const f=run('HuntBalance.factors('+lv+')');assert.ok(Math.abs(f.hp-hp)<1e-9);assert.ok(Math.abs(f.atk-atk)<1e-9);
}
for(let lv=2;lv<=250;lv++){assert.ok(run('needXP('+lv+')')>run('needXP('+(lv-1)+')'));assert.equal(run('needXP('+lv+')'),Math.round(run('baseNeedXP('+lv+')')*(1+.0005*(lv-1))));}
const before=run('JSON.stringify(MOBS)');run('HuntBalance.apply()');assert.equal(run('JSON.stringify(MOBS)'),before,'idempotent, no compound scaling');
const list=run('Object.entries(MOBS).filter(([id,d])=>d.balanceV1)');
for(const [id,d] of list){const b=d.balanceV1;assert.equal(d.xp,Math.max(1,Math.round(b.xp*.95)));assert.ok(d.hp>=b.hp||(d.fbHpMul&&d.fbHp0>=b.hp));assert.ok(d.atk>=b.atk);}
assert.ok(run('CHAPTERS.every(ch=>ch.beats.every(b=>!b.boss||MOBS[b.boss.mob].balanceV1.type==="boss"))'));
assert.ok(run('FIELDS.every(f=>!f.boss||MOBS[f.boss.id].balanceV1.type==="boss")'));
run('M=MAPS.town');
for(const type of ['normal','elite','boss']){
 const entry=list.find(([id,d])=>d.balanceV1.type===type&&d.lv>=70);assert.ok(entry,type+' exists');c.balanceKind=entry[0];
 const e=run('mkMob(balanceKind,8,8,null)');assert.equal(e.hpMax,entry[1].hp);assert.equal(e.hp,e.hpMax);
 // Equal DPS and defense should require more hits; improved gear/DPS directly offsets HP without a level gate.
 const oldHits=entry[1].balanceV1.hp/1000,newHits=e.hpMax/1000;assert.ok(newHits>oldHits);
}
const high=run('HuntBalance.factors(70,"boss")');assert.ok(Math.abs(high.hp-1.512)<1e-9);assert.ok(Math.abs(high.atk-1.2075)<1e-9);
console.log('PASS: 50-level boundaries, all chapter/field bosses, elite scaling, spawn HP, XP -5%, idempotence ('+list.length+' definitions)');
`);
