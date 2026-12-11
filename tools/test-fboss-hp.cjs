/* 사냥맵 맨 끝 필드 보스 체력 조정 검사 (2026-12-11): F10~F25 주인 · hb90~hb240 우두머리만 낮아지고 일반 몹·던전·이야기 보스는 그대로, 2탄 사냥터 주인 막 상한 */
const assert=require('node:assert/strict');
const src=require('fs').readFileSync(__dirname+'/test-party-smoke.cjs','utf8');
eval(src.split("const run=load(")[0]);
const run=load('index.html');
const ids=run('JSON.stringify(Object.keys(FBOSS_HP_MUL))'),list=JSON.parse(ids);
assert.ok(list.length>=20,'조정된 보스 '+list.length);
for(const id of list){const d=JSON.parse(run(`JSON.stringify(MOBS['${id}'])`));assert.ok(d.fbHp0>d.hp&&d.fbHpMul>0.3&&d.fbHpMul<1,id);
  assert.ok(run(`Object.values(FIELD_BY).some(F=>F.boss&&F.boss.id==='${id}')`),id+' 는 필드 보스');}
assert.equal(run('Object.values(MOBS).filter(d=>d.fbHpMul).length'),list.length,'다른 몹은 그대로');
assert.ok(run('!MOBS.hd1_boss.fbHpMul&&!MOBS.hb30_boss.fbHpMul&&!MOBS.f03boss.fbHpMul'),'던전·낮은 보스 그대로');
run("newGame();S.state='play';loadMap('hb200_3');globalThis.__e=mkMob('hb200_boss',10,10,null)");
assert.equal(run('__e.hpMax'),run('MOBS.hb200_boss.hp'),'나오는 보스 체력 = 조정값');
const g2=load('geonnen/index.html');g2('g2NewGame()');g2("S.talk=null;S.state='play';loadMap('g2f_w19');S.fade=0;S.fadeTo=null");
const mak=g2(`(()=>{const id=G2_FBOSS.g2f_w19[0];const e=mkMob(id,20,10,null);e.fboss=true;e.g2boss=true;enemies.length=0;enemies.push(e);e.hp=e.hpMax*0.45;step(1/60);return [e.makMax,e.hpMax,MOBS[id].lv];})()`);
assert.ok(mak[0]>0&&mak[0]<=400+mak[2]*4,'2탄 사냥터 주인 막 상한 '+mak.join('/'));
console.log('PASS: 필드 보스 '+list.length+'마리 체력 조정, 다른 몹 그대로, 생성 체력 반영, 2탄 사냥터 주인 막 상한 ('+mak[0]+')');
