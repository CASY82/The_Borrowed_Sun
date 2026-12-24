/* 2차 각성·전설 드랍 규칙 검증: 사냥터 주인 3마리 셈 · 동료가 쓰러지면 1씩 감소 · 불씨 안내와 실제 보스 자리 · 전설은 없는 부위부터 */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const load=eval('(()=>{'+fs.readFileSync('tools/test-party-smoke.cjs','utf8').split('const run=load(')[0]+';return load;})()');

/* 2탄: 매듭지기의 시험 */
{const run=load('geonnen/index.html');run('g2NewGame()');
 run(`S.talk=null;S.state='play';save=()=>{};hurtPlayer=()=>{};S.lv=72;S.g2.rost=['miru','ina','goram'];S.g2.cap=3;S.g2.party=['miru','ina','goram'];loadMap('g2f_w16');S.fade=0;
  S.quests.g2aw2={st:'on',step:0,n:0};globalThis.N=()=>qSt('g2aw2').n||0;
  globalThis.kill=(id,o)=>{const e=Object.assign(mkMob(id,20,20,null),o);enemies.push(e);harvest(e,true);};
  globalThis.tEL=M.spawns.find(s=>MOBS[s.mob].elite).mob;globalThis.tNM=M.spawns.find(s=>!MOBS[s.mob].elite).mob;`);
 assert.equal(run('mates.length'),3);
 run('kill(tNM,{})');assert.equal(run('N()'),0,'보통 고임은 세지 않는다');
 run('kill(tEL,{})');assert.equal(run('N()'),1,'정예 1');
 run('kill(G2_FBOSS.g2f_w16[0],{fboss:true,g2boss:true})');assert.equal(run('N()'),4,'사냥터 주인은 3마리로 센다');
 run('g2PartyTick(1/60);mates[0].down=true;g2PartyTick(1/60)');assert.equal(run('N()'),3,'쓰러지면 1 줄어든다');
 run('for(let i=0;i<30;i++)g2PartyTick(1/60)');assert.equal(run('N()'),3,'누워 있는 동안 계속 줄지 않는다');
 run('mates[0].down=false;g2PartyTick(1/60);mates[0].down=true;g2PartyTick(1/60)');assert.equal(run('N()'),2,'다시 쓰러지면 또 1');
 run('mates[1].down=true;g2PartyTick(1/60);mates[2].down=true;g2PartyTick(1/60)');assert.equal(run('N()'),2,'잇따라 쓰러져도 한 번으로 센다');
 run("qSt('g2aw2').n=0");
 run('for(const m of mates)m.down=false;g2PartyTick(1/60);mates[0].down=true;g2PartyTick(1/60)');assert.equal(run('N()'),0,'0 아래로 내려가지 않는다');
 run(`for(const m of mates)m.down=false;g2PartyTick(1/60);qSt('g2aw2').n=14;kill(tEL,{});`);assert.equal(run("qReady('g2aw2')"),true,'15에서 완료');
 run('mates[0].down=true;g2PartyTick(1/60)');assert.equal(run("qReady('g2aw2')"),true,'완료한 뒤에는 줄지 않는다');}

/* 1탄: 불씨 안내 · 전설 부위 */
{const run=load('index.html');run("newGame();S.state='play';S.talk=null;save=()=>{};");
 const maps=['hf_lavastair','hf_whalebone','hf_seedfield'];
 assert.deepEqual(maps.filter(m=>run(`!!FIELD_BY['${m}'].boss`)),['hf_whalebone'],'불씨 사냥터 중 보스가 있는 곳은 안내대로 고래뼈 해안뿐');
 run("globalThis.G=[];rollDrop=id=>{G.push(id);S.inv.equip.push({id});};globalThis.PARTS=['coat','boots','ring','hook'];S.inv.equip.length=0;const _rnd=Math.random;Math.random=()=>0.0001;P.cur='seon';");
 run("globalThis.B={d:{lv:72}};Math.random=(()=>{let i=0;return()=>i++%2?_rnd():0;})();for(let i=0;i<4;i++)bossDrop(B,{field:true});");
 assert.deepEqual(Array.from(run('[...G].sort()')),['lg2_boots','lg2_coat','lg2_hook','lg2_ring'],'네 번이면 네 부위가 겹치지 않는다');
 run('bossDrop(B,{field:true})');assert.equal(run('G.length'),5,'다 모은 뒤에도 전설은 나온다');
 run("S.inv.equip.length=0;C.bran.eq=C.bran.eq||{};C.bran.eq.ring={id:'lg2_ring'};");
 assert.equal(run("(()=>{for(let i=0;i<200;i++)if(legendPick(2,PARTS)==='lg2_ring')return false;return true;})()"),true,'다른 캐릭터가 낀 것도 가진 것으로 본다');}
console.log('2차 각성 셈 · 불씨 안내 · 전설 부위 우선: PASS');
