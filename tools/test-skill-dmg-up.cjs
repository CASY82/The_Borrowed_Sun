/* 스킬 피해 비율 상향 검사 (2026-12-11): 1탄·2탄 skMult ×1.5, 2탄 동료 기술 ×1.5 · 동료 기본 공격은 그대로 */
const assert=require('node:assert/strict');
const src=require('fs').readFileSync(__dirname+'/test-party-smoke.cjs','utf8');
eval(src.split("const run=load(")[0]);
for(const f of ['index.html','geonnen/index.html']){const run=load(f);
  assert.equal(run('SKILL_DMG_UP'),1.5,f+' SKILL_DMG_UP');
  run("newGame();S.state='play';const ch=C.seon;ch.sk={};calc(ch);globalThis.__s={tab:'atk',syn:[]};");
  assert.ok(Math.abs(run('skMult(C.seon,__s,100)')-1.5)<1e-9,f+' 100% 스킬 = 1.5배');}
const run=load('geonnen/index.html');run('g2ProtoNew()');run("S.talk=null;S.state='play';Math.random=()=>0.5");
const m=run('mates[0].id');
const sk=run('mateDmg(mates[0],1,null)'),bs=run('G2_MATE_BASIC=true;const v=mateDmg(mates[0],1,null);G2_MATE_BASIC=false;v');
assert.ok(Math.abs(sk/bs-1.5)<0.05,'동료 기술 ×1.5 ('+sk+' / 기본 '+bs+')');
assert.equal(run('G2_MATE_BASIC'),false);
console.log('PASS: skMult ×1.5 (1탄·2탄), 동료 기술 ×1.5 · 기본 공격 그대로 ('+m+' '+bs+'→'+sk+')');
