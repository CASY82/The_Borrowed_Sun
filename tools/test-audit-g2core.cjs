/* 2탄 핵심·1부 감사 회귀 검사 (2026-12-11): 키 창 · 키 되돌리기 · 메인 이야기 안내 · 이어하기 저장 보존 · 처치 수/힌트 저장 · 게임 중 가져오기 · 쓰러짐 창 · 터치 버튼
   geonnen/index.html 을 vm에 올려 빠르게 본다. node tools/test-audit-g2core.cjs */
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
const html=fs.readFileSync('geonnen/index.html','utf8');
const run=load('geonnen/index.html');const ok=[];
run('globalThis.G2_NOGATE=true;g2NewGame();S.talk=null;S.state="play"');
/* 1) 키 설정 창: 「지휘」 열까지 창(x 70~890) 안에 그려진다 */
run("S.win='keys';renderHUD()");
assert.ok(run("S.hits.length>40"),'keys window hits');
assert.equal(run("S.hits.filter(h=>h.y>=34&&h.y<34+450&&(h.x+h.w>70+820+1||h.x<70)).length"),0,'every key row inside the keys panel');
assert.ok(run("S.hits.some(h=>Array.isArray(h.tp)&&h.tp[0]==='동료 관리 창')"),'command column drawn');ok.push('keys window 5 columns fit');
/* 2) 「처음 설정으로」 뒤에도 2탄 지휘 키 · 지도 키가 남는다 */
run('resetKeys()');
for(const [a,k] of [['cmdOrder','KeyW'],['cmdFocus','KeyF'],['cmdRally','KeyG'],['cmdHold','KeyT'],['g2Mates','KeyH'],['mate1','Digit3'],['winMap','KeyM']])assert.equal(run(`codesFor('${a}').join()`),k,a+' after reset');
assert.match(storage.get('borrowed-sun-keys-1'),/cmdFocus/);assert.equal(run("actName('repay')"),'건네기 (길게: 일으키기)');ok.push('reset keeps sun2 keys');
/* 3) 퀘스트 창 메인 이야기 · 안내 화살: 1탄 서장(넬 · 꺼진 등대) 대신 2탄 장 */
const ms=JSON.parse(run('JSON.stringify(mainStory())'));assert.match(ms.t,/늦은 해/);assert.doesNotMatch(JSON.stringify(ms),/서장|넬을 돕/);
assert.deepEqual(JSON.parse(run('JSON.stringify(mainTarget().maps)')),['g1c1tower']);
run("chs('g1c1').done=true;chs('g1c1').started=true");assert.match(run('mainStory().t'),/2장/);assert.equal(run('mainTarget().maps[0]'),run("g2ChDef('g1c2').maps[0].id"));
run("chs('g1c1').done=false");ok.push('main story follows sun2 chapters');
/* 3b) T 대기: 새벽이 멀리 가도(420px+) 대기 자리를 지킨다 — 순간이동으로 끌려왔다 다시 걸어가는 왕복이 없다 */
run("loadMap('g2f_canal',null);S.talk=null;S.state='play';for(const e of enemies)e.gone=true;for(const sp of M.spawns)sp.timer=999;const m=mates[0];m.x=P.x;m.y=P.y;S.g2.sel=0;g2CmdHold();P.x+=700;");
run("for(let i=0;i<60*8;i++){step(1/60);for(const k in pressed)pressed[k]=false;if(S.state!=='play'){S.talk=null;S.state='play';}}");
assert.ok(run('Math.abs(mates[0].x+mates[0].w/2-mates[0].hold.x)<40'),'held mate stays at its post');ok.push('hold vs far teleport');
/* 4) 쓰러짐 창: 2탄은 「마을로」가 아니다 */
run("S.state='dead';S.deadT=0;renderHUD()");assert.ok(run("S.hits.some(h=>h.fn===respawn)"));run("respawn()");assert.equal(run('S.state'),'play');ok.push('dead window');
/* 5) 처치 수 · 받기 횟수 · 힌트가 저장에 남는다 */
run("S.g2.kill={g_moth:5,'@g1c1alley':5};S.g2.recvN=2;S.hints.g2cold=1;S.lv=30;S.aw={seon:{n:1}};S.quests.g2p_g1c2={st:'done'};S.pets=['cat'];saveG2()");
/* 6) 이어하기 도중에 저장이 반쯤 빈 값으로 덮이지 않는다(각성 · 2탄 퀘스트 · 펫) */
const before=storage.get('borrowed-sun-geonnen-1');
const run2=load('geonnen/index.html');run2('globalThis.G2_NOGATE=true;continueGame()');
const after=JSON.parse(storage.get('borrowed-sun-geonnen-1'));assert.equal(storage.get('borrowed-sun-geonnen-1'),before,'continue does not rewrite the save');
assert.deepEqual(after.aw,{seon:{n:1}});assert.ok(after.q2.g2p_g1c2);assert.deepEqual(after.pets,['cat']);
assert.equal(run2("g2KillsIn('g1c1alley')"),5);assert.equal(run2('S.g2.recvN'),2);assert.equal(run2('S.hints.g2cold'),1);
run2('saveG2()');const re=JSON.parse(storage.get('borrowed-sun-geonnen-1'));assert.equal(re.kill.g_moth,5);assert.ok(re.aw&&re.q2.g2p_g1c2);ok.push('continue keeps aw/q2/pets, kills+hints saved');
/* 7) 게임 도중(일시정지) 가져오기 → 가져온 저장으로 이어 간다 (다음 자동 저장이 덮지 않게) */
const imp=JSON.parse(before);imp.lv=77;imp.coins=4321;
const file={size:100,text:async()=>JSON.stringify({format:'the-borrowed-sun-2-save',version:1,slots:{'borrowed-sun-geonnen-1':JSON.stringify(imp)}})};
run2("S.lv=12;S.coins=5;S.state='pause'");
(async()=>{await run2('importPortableSave')(file);
  assert.equal(run2('S.lv'),77,'imported save loaded into the running game');assert.equal(run2('S.coins'),4321);run2('save()');assert.equal(JSON.parse(storage.get('borrowed-sun-geonnen-1')).lv,77,'autosave keeps the import');ok.push('import mid-game');
  /* 8) 터치 버튼: 2탄 줄(건네기 · 명령 · 동료 창)이 붙는다 */
  assert.match(html,/\['repay','건네기'\],\['cmdOrder','지금 써'\]/);assert.match(html,/b-g2mates/);ok.push('touch pad row');
  /* 9) 「빌린 태양」 저장 없이(파일로 해금) 2탄 저장만 있을 때 타이틀 Enter = 이어하기 (두 번 눌러도 새로 시작으로 덮지 않음) */
  storage.delete('borrowed-sun-maple-1');const keep=storage.get('borrowed-sun-geonnen-1');const run3=load('geonnen/index.html');
  run3("S.state='title';for(let i=0;i<2;i++){pressed.ok=true;step(1/60);for(const k in pressed)pressed[k]=false;if(S.state!=='title')break;}");
  assert.equal(run3('S.lv'),77,'title Enter continues the sun2 save');assert.equal(storage.get('borrowed-sun-geonnen-1'),keep);storage.set('borrowed-sun-maple-1',sun1);ok.push('title Enter without sun1 save');
  assert.equal(storage.get('borrowed-sun-maple-1'),sun1,'sun1 save untouched');
  console.log('PASS: '+ok.join(' · '));})().catch(e=>{console.error(e);process.exitCode=1;});
