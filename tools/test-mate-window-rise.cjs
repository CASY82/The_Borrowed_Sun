/* 2탄 · 동료 창에서 되살리기: 값(광 30% · 엷음 +30) · 싸움 중 45초 대기 · 막힘 없음 · 편성에서 빠진 동료 · 미루가 닿지 않는 몸 */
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
run('g2ProtoNew()');run("S.talk=null;S.state='play'");run('mates[0].hpMul0=mates[1].hpMul0=1');
const calm="for(const e of enemies)e.gone=true;for(const sp of M.spawns)sp.timer=999;S.g2.combatT=0;";
const kill=(i,x)=>run(`{const m=mates[${i}];m.inv=0;m.shield=null;m.x=${x};hurtMate(m,1e7,0);}`);
/* 1) 버그 재현: 멀리 쓰러진 채 사냥을 이어 가면 저절로도, R 길게로도 못 일으킨다 → 동료 창이 일으킨다 */
run('P.x=60*TS');kill(1,'20*TS');run('S.g2.miruRevCd=1e9');
tick(40,'C.seon.hp=C.seon.st.hpMax;P.x=60*TS;mates[0].hp=mates[0].hpMax;S.g2.combatT=5');
assert.equal(run('mates[1].down'),true);assert.equal(run('g2HoldTick()'),false,'R이 닿지 않는 거리');
run('C.seon.L=Lmx(C.seon);S.g2.fade=0');const mx=run('Lmx(C.seon)');
assert.equal(run("g2WinRise('tesa')"),true);assert.equal(run('mates[1].down'),false);
assert.equal(run('mates[1].hp'),run('Math.round(mates[1].hpMax*0.3)'));assert.ok(run('Math.abs(mates[1].x-P.x)')<40);
assert.ok(Math.abs(run('C.seon.L')-mx*0.7)<1e-6);assert.equal(run('S.g2.fade'),0);
assert.equal(run("g2WinRise('tesa')"),false,'서 있는 동료는 대상이 아니다');
/* 2) 싸움 중 45초 대기, 싸움 밖에서는 바로 */
kill(1,'P.x');assert.equal(run("g2WinRise('tesa')"),false);assert.match(run('g2RiseWhy()'),/45초 뒤에/);
run(calm+"C.seon.L=Lmx(C.seon)");assert.equal(run("g2WinRise('tesa')"),true,'싸움 밖');
/* 맞은 보스가 살아 있으면 combatT가 0이어도 싸움 */
kill(1,'P.x');run("S.g2.combatT=0;globalThis.__b={x:0,y:0,w:9,h:9,hp:5,hpMax:10,g2boss:true,d:{}};enemies.push(__b)");assert.equal(run("g2WinRise('tesa')"),false);
run('__b.hp=10');assert.equal(run('g2RiseFight()'),false,'안 건드린 보스는 싸움이 아니다');run('enemies=enemies.filter(e=>e!==__b)');
/* 3) 광 0 → 엷음 +30, 엷음 100이면 막히고 쉬면 풀린다 */
run('C.seon.L=0;S.g2.fade=0');assert.equal(run("g2WinRise('tesa')"),true);assert.equal(run('S.g2.fade'),30);assert.equal(run('C.seon.L'),0);
run(calm);kill(1,'P.x+400');run('S.g2.fade=100');assert.equal(run("g2WinRise('tesa')"),false);
run('S.g2.miruRevCd=1e9');tick(30,calm+"S.g2.combatT=1;");assert.ok(run('S.g2.fade')<100);assert.equal(run('mates[1].down'),true);assert.equal(run("S.g2.riseCd=0,g2WinRise('tesa')"),true,'쉬면 다시 살릴 수 있다');
/* 4) 새벽이 쓰러져 있으면 못 쓴다 */
run(calm);kill(1,'P.x');run("S.state='dead'");assert.equal(run("g2WinRise('tesa')"),false);run("S.state='play'");
/* 5) 편성에서 빠진 동료는 10초 쉬면 일어난다 */
run("S.g2.party=['miru'];g2PartyRefresh()");assert.equal(run("G2_MSTORE.tesa.down"),true);tick(10.5,calm);assert.equal(run('G2_MSTORE.tesa.down'),false);assert.equal(run('G2_MSTORE.tesa.hp'),run('Math.round(G2_MSTORE.tesa.hpMax*0.3)'));
run("S.g2.party=['miru','tesa'];g2PartyRefresh()");
/* 6) 싸움이 끝나고 10초: 먼 몸은 새벽 곁에서 일어난다 */
run(calm);kill(1,'P.x-900');run('S.g2.miruRevCd=1e9');tick(11,calm);assert.equal(run('mates[1].down'),false);assert.ok(run('Math.abs(mates[1].x-P.x)')<330);
/* 7) 미루: 몸에 못 닿으면 8초 뒤 포기하고 다시 싸운다 */
kill(1,'P.x');run('S.g2.miruRevCd=0;mates[0].revGo=0');tick(8.5,calm+"S.g2.combatT=1;mates[0].x=5*TS;");assert.ok(run('S.g2.miruRevCd')>15);assert.equal(run('mates[1].down'),true);
/* 8) 창을 그려도 오류가 없고, 되살리기 단추가 실제로 살린다 */
run("S.g2.riseCd=0;S.g2.combatT=0;S.g2.fade=0;C.seon.L=Lmx(C.seon);S.win='g2mates';S.g2.mwTab=0;globalThis.__h=null;{const _b=btn;btn=function(x,y,w,h,l,fn,on,dis){if(l==='되살리기'&&!dis)__h=fn;return _b(x,y,w,h,l,fn,on,dis);};}drawG2Mates()");
assert.ok(run('!!__h'));run('__h()');assert.equal(run('mates[1].down'),false);
console.log('PASS: 동료 창 되살리기 — 먼 몸 · 광 30% · 엷음 +30 · 싸움 중 45초 · 막힘 없음 · 빠진 동료 · 미루 포기 · 단추');
