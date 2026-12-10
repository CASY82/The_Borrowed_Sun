/* 2탄 해금 · 저장 분리 (기획서 v1.5 12-5 test-unlock) — 두 산출물을 같은 localStorage로 vm에 올린다 */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const storage=new Map();
const mkLS=()=>({getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(String(k),String(v)),removeItem:k=>storage.delete(String(k)),clear:()=>storage.clear()});
function load(file,hash=''){
  const noop=()=>{},timers=[];
  const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const loc={hash,pathname:'/x/',search:'',href:''};
  const c={console:{log:noop,warn:noop,error:console.error},document,Image:class{},localStorage:mkLS(),performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:(f)=>timers.push(f),setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:loc,history:{replaceState:(a,b,u)=>{loc.hash='';loc.replaced=u;}},alert:m=>{c.alerts.push(m);},confirm:()=>true,alerts:[],Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);
  const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);
  const run=x=>vm.runInContext(x,c);run('this.__t=0');c.flush=()=>{while(timers.length)timers.shift()();};return {c,run,loc};}
const K1='borrowed-sun-maple-1',K1X=K1+'_x',KG='borrowed-sun-geonnen-1',KL=KG+'_legacy';
const snap=()=>JSON.stringify([...storage.entries()].filter(([k])=>k===K1||k===K1X).sort());

/* 1) 저장 없음 → 잠김, 아무 키도 쓰지 않음 */
let s1=load('index.html'),s2=load('geonnen/index.html');
assert.equal(s1.run('sun2CardState()'),'locked');assert.equal(s2.run('g2Unlocked()'),false);
assert.equal(s1.run('sun2LockedLine()'),'「빌린 태양」을 처음부터');
s2.run('newGame()');s2.run('continueGame()');assert.equal(storage.size,0,'locked sun2 page wrote nothing');
/* 메뉴 · 첫 등대 창: 클리어 전엔 없음 */
s1.run('newGame();save()');
assert.equal(s1.run("MAPS.p3c12lusen.portals.filter(p=>p.to==='@geonnen'&&!(p.hidden&&p.hidden())).length"),0);
/* 2) 남은 장 계산 — 2부 7장 진행 중이면 남은 장 18 */
s1.run("for(const id of SUN1_CH36.slice(0,18))S.ch[id]={done:true};S.c4.done=S.c5.done=S.c6.done=S.c7.done=S.c8.done=true;save()");
assert.equal(s1.run('sun2LockedLine()'),'지금 2부 7장 · 남은 장 18');
assert.equal(s1.run('sun2CardState()'),'locked');assert.equal(storage.has(KL),false);
/* 3) 2탄 페이지는 1탄 키에 쓰지도 지우지도 못한다 */
let before=snap();
s2.run(`save();localStorage.setItem(SAVE_KEY,'{}');localStorage.removeItem(SAVE_KEY+'_x');localStorage.removeItem(SAVE_KEY);localStorage.clear()`);
assert.equal(snap(),before,'sun2 page must not touch sun1 keys');
/* 4) p3c12 완료 순간 해금 기록 1회 */
s1.run("const ch=CHAPTERS.find(c=>c.id==='p3c12');S.ch.p3c12=S.ch.p3c12||{};S.ch.p3c12.done=true;save();finishChapter(ch)");
const L=JSON.parse(storage.get(KL));assert.equal(L.unlock.src,'local');assert.ok(L.unlock.at);
assert.equal(s1.run('S.sun2Notice'),1);
const L1=storage.get(KL);s1.run("finishChapter(CHAPTERS.find(c=>c.id==='p3c12'))");assert.equal(storage.get(KL),L1,'unlock recorded once');
assert.equal(s1.run('sun2CardState()'),'open');
assert.equal(s1.run("MAPS.p3c12lusen.portals.filter(p=>p.to==='@geonnen'&&!(p.hidden&&p.hidden())).length"),1);
/* 5) 1탄 저장이 사라져도(초기화·삭제) 해금 유지 */
storage.delete(K1);storage.delete(K1X);
s1=load('index.html');s2=load('geonnen/index.html');
assert.equal(s1.run('sun2CardState()'),'open');assert.equal(s2.run('g2Unlocked()'),true);
/* 6) clear만 참인 저장도 해금 (기록 없이 판정) */
storage.clear();storage.set(K1,JSON.stringify({map:'town',lv:60,clear:true,chs:{}}));
assert.equal(load('geonnen/index.html').run('g2Unlocked()'),true);assert.equal(JSON.parse(storage.get(KL)).unlock.src,'local');
/* 7) 파일로 해금: 클리어 파일 → src:'file', 1탄 키 바이트 불변 · 미클리어/깨진 파일 거절 */
storage.clear();s1=load('index.html');s1.run("newGame();S.lv=12;save()");before=snap();
const mk=d=>JSON.stringify({format:'the-borrowed-sun-save',version:1,slots:{[K1]:JSON.stringify(d),[K1X]:JSON.stringify({visitDays:['2026-01-02']})}});
const base=JSON.parse(storage.get(K1));
s2=load('geonnen/index.html');
assert.throws(()=>s2.run('g2UnlockFromFileText('+JSON.stringify(mk(base))+')'),/3부 12장/);
assert.throws(()=>s2.run('g2UnlockFromFileText("{oops")'));
assert.equal(storage.has(KL),false);
s2.run('g2UnlockFromFileText('+JSON.stringify(mk(Object.assign({},base,{chs:{p3c12:{done:true}}})))+')');
const LF=JSON.parse(storage.get(KL));assert.equal(LF.unlock.src,'file');assert.equal(LF.unlock.sig,'2026-01-02|clear');
assert.equal(snap(),before,'file unlock leaves sun1 save untouched');
/* 8) 옛 1탄 내보내기 가져오기 뒤에도 2탄 저장 · 해금 유지 */
storage.set(KG,JSON.stringify({v:1,story:'sun2',lv:7}));
const oldFile=JSON.stringify({format:'the-borrowed-sun-save',version:1,slots:{[K1]:storage.get(K1)}});
s1=load('index.html');s1.c.file={size:oldFile.length,text:async()=>oldFile};
(async()=>{await s1.run('importPortableSave(file)');
  assert.ok(storage.get(KL)&&JSON.parse(storage.get(KL)).unlock,'legacy unlock kept after sun1 import');assert.equal(JSON.parse(storage.get(KG)).lv,7,'sun2 save kept after sun1 import');
  assert.equal(s1.run('sun2CardState()'),'progress');
  /* 9) 2탄 가져오기: 파일에 없는 키는 유지, 해금 기록은 사라지지 않음, 1탄 파일은 거절 */
  s2=load('geonnen/index.html');before=snap();
  const g2file=JSON.stringify({format:'the-borrowed-sun-2-save',version:1,slots:{[KG]:JSON.stringify({v:1,story:'sun2',lv:9}),[KL]:JSON.stringify({v:1,unlock:null})}});
  s2.c.file={size:g2file.length,text:async()=>g2file};await s2.run('importPortableSave(file)');
  assert.equal(JSON.parse(storage.get(KG)).lv,9);assert.ok(JSON.parse(storage.get(KL)).unlock,'unlock survives sun2 import');assert.equal(snap(),before);
  s2.c.file={size:oldFile.length,text:async()=>oldFile};await s2.run('importPortableSave(file)');assert.match(s2.c.alerts.pop(),/「빌린 태양」 저장 파일/);assert.equal(snap(),before);
  /* 10) 도착 해시: #from=sun2 → 1탄 이어하기, 주소에서 해시 지움 */
  const a=load('index.html','#from=sun2');a.c.flush();assert.equal(a.run('S.state'),'play');assert.equal(a.loc.hash,'');
  const b=load('geonnen/index.html','#from=sun1');b.c.flush();assert.equal(b.loc.hash,'');assert.equal(b.run('S.state'),'play');assert.equal(b.run('S.lv'),9);assert.equal(b.run('M.id'),'g1c1tower');
  console.log('PASS: locked/remaining chapters, sun1 keys immutable from sun2 page, unlock once at p3c12 and kept after reset, clear-only, file unlock, imports keep sun2/unlock, arrival hash');
})().catch(e=>{console.error(e);process.exitCode=1;});
