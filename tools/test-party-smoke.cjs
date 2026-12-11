/* 2탄 M1 파티 스모크 (기획서 v1.5 12-5 test-party-smoke · test-mate-autohunt 일부 · test-give-rules 일부)
   geonnen/index.html 을 vm에 올려 시험 사냥터에서 입력 없이 돌리고, 건넴·썩음·일으키기·명령 규칙을 확인한다. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const storage=new Map();
const mkLS=()=>({getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(String(k),String(v)),removeItem:k=>storage.delete(String(k)),clear:()=>storage.clear()});
function load(file){const noop=()=>{};const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const c={console:{log:noop,warn:noop,error:console.error},document,Image:class{},localStorage:mkLS(),performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:f=>0,setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);return x=>vm.runInContext(x,c);}
storage.set('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));
const sun1=JSON.stringify({map:'town',lv:40,clear:true,chs:{p3c12:{done:true}}});storage.set('borrowed-sun-maple-1',sun1);
const run=load('geonnen/index.html');
const tick=(sec,pre)=>run(`(()=>{for(let i=0;i<${Math.round(sec*60)};i++){${pre||''};step(1/60);for(const k in pressed)pressed[k]=false;if(S.state==='talk'){S.talk=null;S.state='play';}if(S.state==='dead')respawn();}})()`);
run('g2ProtoNew()');run("S.talk=null;S.state='play'");
assert.equal(run('M.id'),'g2p_flat');assert.equal(run('mates.length'),2);assert.equal(run('C.seon.name'),'새벽');
/* 새벽 HP 80% */
assert.equal(run('C.seon.st.hpMax'),Math.round(78*0.8));
/* 1) 무입력 자동 사냥: 새벽이 사냥터 가운데 서 있기만 해도 동료가 처치한다 */
run('P.x=40*TS;P.y=15*TS');const k0=run('Object.values(S.killCount).reduce((a,b)=>a+b,0)');
tick(90);const k1=run('Object.values(S.killCount).reduce((a,b)=>a+b,0)');
assert.ok(k1-k0>=3,'mates should auto-hunt without input (kills='+(k1-k0)+')');
assert.ok(run('mates.every(m=>m.x>0&&m.x<M.cols*TS&&m.y<M.rows*TS)'),'mates stay inside the map');
/* 2) 건넴: 광 20% 소모, 단계 +1, 연타 간격, 3단 상한, 12초 썩음 */
run("for(const e of enemies){e.gone=true;}for(const sp of M.spawns)sp.timer=999;mates.forEach(m=>{m.x=P.x-20;m.y=P.y;m.stage=0;m.down=false;m.hp=m.hpMax;});C.seon.L=Lmx(C.seon);S.g2.sel=0;S.g2.giveCd=0");
const L0=run('C.seon.L'),mx=run('Lmx(C.seon)');run('g2GiveShort()');
assert.equal(run('mates[0].stage'),1);assert.equal(Math.round(L0-run('C.seon.L')),Math.round(Math.max(12,mx*0.2)));
run('g2GiveShort()');assert.equal(run('mates[0].stage'),1,'give gap 0.35s');
run('for(let i=0;i<3;i++){S.g2.giveCd=0;C.seon.L=Lmx(C.seon);g2GiveShort();}');assert.equal(run('mates[0].stage'),3);
tick(12.2);assert.ok(run('mates[0].stage')<=2,'stage decays after 12s');
/* 3) 광이 25% 아래면 제 빛(엷음 +15) */
run('S.g2.giveCd=0;C.seon.L=1;mates[1].x=P.x;mates[1].y=P.y;if(mates[1].down)mateRise(mates[1],1);mates[1].stage=0;S.g2.sel=1;S.g2.fade=0;g2GiveShort()');assert.equal(run('mates[1].stage'),1);assert.equal(run('S.g2.fade'),15);
/* 4) 받기: 매듭 하나 → 광 +30%, 재사용 6초 */
run('S.g2.knots=2;S.g2.recvCd=0;C.seon.L=0;g2Receive()');assert.equal(run('S.g2.knots'),1);assert.equal(Math.round(run('C.seon.L')),Math.round(mx*0.3));
run('g2Receive()');assert.equal(run('S.g2.knots'),1,'receive cooldown');
/* 5) 꺼짐 → R 길게 2초로 일으킴(HP 40%) */
run('const m=mates[1];hurtMate(m,99999,0);');assert.equal(run('mates[1].down'),true);
run('mates[1].x=P.x+10;mates[1].y=P.y;S.g2.miruRevCd=99;C.seon.L=Lmx(C.seon);S.g2.fade=0');
tick(2.6,'keys.repay=true;if(i===0)pressed.repay=true;');run('keys.repay=false');
assert.equal(run('mates[1].down'),false,'revived by long R');assert.equal(run('mates[1].hp'),run('Math.round(mates[1].hpMax*0.4)'));
/* 6) 명령: 집중 · 모여 · 대기 · 지금 써 */
run("for(const sp of M.spawns)sp.timer=0.01");tick(1);
run('g2CmdFocus()');assert.ok(run('S.g2.focus&&mates.every(m=>m.tgt===S.g2.focus.e)'));
run('g2CmdRally(false)');assert.ok(run('S.g2.rallyT')>3.9);run('g2CmdRally(true)');assert.equal(run('S.g2.nearMode'),true);run('g2CmdRally(true)');
run('S.g2.sel=0;g2CmdHold()');assert.ok(run('!!mates[0].hold'));run('g2CmdHold()');
run('mates[1].stage=2;mates[1].skillCd=0;S.g2.sel=1;mates[1].tgt=live()[0];g2CmdOrder()');assert.equal(run('mates[1].stage'),1);
/* 7) 몹이 동료를 노릴 수 있다(위협도) */
tick(20);assert.ok(run('S.g2.stats.t')>100);
/* 8) 시험 심장 방: 보스가 나오고, 2탄 저장이 생기며 1탄 저장은 그대로 */
run("goMap('g2p_arena')");tick(3);assert.ok(run("enemies.some(e=>e.kind==='g2_heart')"),'boss spawns');
run('save()');const g=JSON.parse(storage.get('borrowed-sun-geonnen-1'));assert.equal(g.story,'sun2');assert.deepEqual(g.party.slots,['miru','tesa']);
assert.equal(storage.get('borrowed-sun-maple-1'),sun1,'sun1 save untouched');assert.equal(storage.has('borrowed-sun-maple-1_x'),false);
/* 9) 이어하기 */
const run2=load('geonnen/index.html');run2('continueGame()');assert.equal(run2('S.state'),'play');assert.equal(run2('mates.length'),2);assert.equal(run2('S.lv'),g.lv);
console.log('PASS: auto-hunt kills '+(k1-k0)+' in 90s with no input, give cost/gap/cap/decay, self-light fade, receive knot/cooldown, long-R revive, focus/rally/near/hold/order, boss spawn, sun2 save + continue, sun1 untouched');
