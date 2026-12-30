/* 2탄 M2 · 1부 1~5장 통과 스모크 (기획서 v1.5 12-5 test-chapter-flow 일부)
   geonnen/index.html 을 vm에 올리고, 장마다 다음 박자의 조건을 채우며(이동·말 걸기·사냥·건넴) 끝까지 간다.
   사냥 조건과 보스는 입력을 흉내 내는 간단한 봇으로 실제로 싸운다(새벽은 버티기 위해 HP만 채움). 걸린 시간·레벨을 출력한다. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const storage=new Map();
const mkLS=()=>({getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(String(k),String(v)),removeItem:k=>storage.delete(String(k)),clear:()=>storage.clear()});
function load(file){const noop=()=>{};const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const c={console:{log:noop,warn:noop,error:console.error},document,Image:class{},localStorage:mkLS(),performance:{now:()=>0},requestAnimationFrame:noop,__tq:[],setTimeout:f=>{c.__tq.push(f);return 0;},setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);return x=>vm.runInContext(x,c);}
storage.set('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));
storage.set('borrowed-sun-maple-1',JSON.stringify({map:'town',lv:40,clear:true,chs:{p3c12:{done:true}}}));
const run=load('geonnen/index.html');
/* 대사·카드·장 끝 화면을 넘기고, 고르는 말은 첫 번째(성향 창은 「그만두기」) */
run(`globalThis.__adv=function(){let n=0;while(n++<400){if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){let i=T.choices.findIndex(c=>c.good);if(i<0)i=T.choices.findIndex(c=>c.label==='그만두기');chooseTalk(i>=0?i:0);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}
  if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}if(S.state==='chend'){endCard(true);continue;}if(S.state==='dead'){respawn();continue;}break;}};
globalThis.__tick=function(n,bot){for(let i=0;i<n;i++){while(__tq.length)__tq.shift()();if(bot)bot();step(1/60);for(const k in pressed)pressed[k]=false;__adv();}};
globalThis.__at=function(c,r){P.x=c*TS+3;P.y=(r+1)*TS-P.h;P.vx=P.vy=0;for(const m of mates){m.x=P.x-10;m.y=P.y;}};
/* 사냥 봇: 1.5초마다 가장 낮은 단계 동료에게 건넴, 광이 모자라면 받기, 테사 2단이면 지금 써, 갇힌 사람 이름을 알면 그 앞에서 R 길게 */
globalThis.__bt=0;globalThis.__bot=function(god){__bt+=1/60;if(god){C.seon.hp=C.seon.st.hpMax;}if(god==='all')for(const m of mates){if(m.down)mateRise(m,1);m.hp=m.hpMax;}keys.repay=false;keys.attack=false;
  const gd=typeof g2Guide==='function'&&g2Guide();
  if(gd&&gd.mate){const m=mates.find(o=>o.id===gd.mate.id);if(m){if(m.stage<2){m.x=P.x;m.y=P.y;m.hold=null;g2GiveShort({target:m,free:true,quiet:true});}else{m.x=gd.mate.c*TS+3;m.y=P.y;m.vx=0;m.hold={x:m.x+m.w/2};}}return;}
  if(gd&&gd.hold!=null){P.x=gd.c*TS+8-P.w/2;if(gd.hold){keys.repay=true;if(!__held4){__held4=1;pressed.repay=true;}}else __held4=0;return;}
  const B=enemies.find(e=>e.gb&&!e.gone);if(B&&Math.abs(B.x+B.w/2-P.x)<90){const L=B.x-200,R=B.x+200;P.x=L>3*TS?L:R;}
  const dn=mates.find(m=>m.down&&(!B||Math.abs(B.x-m.x)>110));if(dn&&S.g2.fade<90){P.x=dn.x;P.y=dn.y;keys.repay=true;if(!__held3){__held3=1;pressed.repay=true;}return;}__held3=0;
  const t=typeof g5TrapNear==='function'&&g5Arena()?g5Traps().find(t=>t.known&&!t.freed):null;
  if(t){P.x=t.c*TS+8-P.w/2;keys.repay=true;if(__bt>0.5&&!__held){__held=1;pressed.repay=true;}return;}__held=0;
  const mk=typeof g2MakNear==='function'&&g2MakNear();if(mk&&!mates.some(m=>m.stage>0)&&C.seon.L>Lmx(C.seon)*0.3){keys.repay=true;if(!__held2){__held2=1;pressed.repay=true;}return;}__held2=0;
  if(__bt>=1.5){__bt=0;const L=mates.filter(m=>!m.down).sort((a,b)=>a.stage-b.stage);if(L[0]&&L[0].stage<3){S.g2.sel=mates.indexOf(L[0]);if(g2HoldNear())g2GiveShort({target:L[0],quiet:true});else pressed.repay=true;}
    if(C.seon.L<Lmx(C.seon)*0.3&&S.g2.knots>0)pressed.claim=true;const te=mates.find(m=>m.id==='tesa'&&m.stage>=2&&m.skillCd<=0);if(te){S.g2.sel=mates.indexOf(te);pressed.cmdOrder=true;}}
  const tg=live().sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];const near=!mates.length||S.g2.pov!=='dawn';if(tg&&Math.abs(tg.x-P.x)>(near?40:140)){keys.right=tg.x>P.x;keys.left=tg.x<P.x;}else{keys.right=keys.left=false;if(tg&&near&&!(tg.mak>0)){P.face=Math.sign(tg.x-P.x)||1;keys.attack=true;}}};
globalThis.__held=0;globalThis.__held4=0;globalThis.__held2=0;globalThis.__held3=0;`);
run('globalThis.G2_NOGATE=true');run('g2NewGame()');run('__adv()');
assert.equal(run('M.id'),'g1c1tower');assert.equal(run('mates.map(m=>m.id).join()'),'miru');assert.equal(run('C.seon.name'),'새벽');
assert.equal(run("frames('seon')===frames('dawn')"),true,'dawn body art');
const log=[];let simT=0;
function drive(chId,maxSec){const t0=run('S.time');let guard=0;
  while(!run(`chDone('${chId}')`)){if(guard++>4000)throw new Error(chId+' stuck at '+run(`JSON.stringify({b:chs('${chId}').b,map:M.id,state:S.state})`));
    const nb=run(`(()=>{const ch=CHAPTERS.find(c=>c.id==='${chId}');const st=chs(ch.id);if(st.running||st.bossOn)return JSON.stringify({wait:1});const b=ch.beats.find(b=>!st.b[b.id]);return b?JSON.stringify({id:b.id,w:b.when||{},boss:!!b.boss}):'null';})()`);
    if(nb==='null'){run('__tick(30)');continue;}const b=JSON.parse(nb);if(b.wait){run('__tick(30,()=>__bot(true))');continue;}const w=b.w;
    if(w.map&&run('M.id')!==w.map){run(`loadMap('${w.map}',null)`);const st=run(`JSON.stringify(MAPS['${w.map}'].start||{c:4,r:10})`);const s=JSON.parse(st);run(`__at(${s.c},${s.r})`);}
    if(w.at){run(`__at(${w.at.c},${w.at.r});(()=>{const it=nearThings();if(it&&it.k==='beat')useThing(it);})()`);run('__tick(2)');continue;}
    if(w.talk){run(`npcTalk('${w.talk}')`);run('__tick(2)');continue;}
    if(w.x){run(`__at(${Math.round((w.x[0]+w.x[1])/2)},Math.floor((P.y+P.h)/TS)-1)`);}
    if(w.y!=null){run(`(()=>{const m=MAPS[M.id];for(let r=1;r<=${w.y};r++){for(let c=2;c<m.cols-2;c++)if(m.grid[r][c]!=='#'&&(m.grid[r+1]||[])[c]!=='.'){P.x=c*TS+3;P.y=(r+1)*TS-P.h;return;}}})()`);}
    if(b.id==='recv'){run('C.seon.L=0;S.g2.recvCd=0;S.g2.knots=Math.max(1,S.g2.knots);pressed.claim=true');}
    run(`__tick(${b.boss?60:20},()=>__bot(true))`);
    /* 사냥·전투 조건: 봇으로 최대 maxSec 동안 */
    let k=0;while(!run(`(()=>{const ch=CHAPTERS.find(c=>c.id==='${chId}');const st=chs(ch.id);return !!st.b['${b.id}']||st.done;})()`)&&k<maxSec){if(b.id==='elitedone')run("(()=>{const e=live().find(e=>e.kind==='g_store');if(e){P.x=e.x-70;P.y=e.y+e.h-P.h;}})()");if(b.boss&&!run(`chs('${chId}').bossOn`))run(`__at(${Math.round(((w.x||[8,8])[0]+(w.x||[8,8])[1])/2)},Math.floor((P.y+P.h)/TS)-1)`);run(`__tick(60,()=>__bot(${k>300&&!b.boss?"'all'":'true'}))`);k++;}
    if(k>300&&!b.boss)log.push('  (bot needed mate god mode for '+chId+'.'+b.id+')');
    if(k>=maxSec)throw new Error(chId+'.'+b.id+' not reached in '+maxSec+'s · '+run(`JSON.stringify({map:M.id,kills:S.g2.kill,gives:S.g2.stats.gives,boss:(enemies.find(e=>e.gb)||{}).hp,mak:(enemies.find(e=>e.gb)||{}).mak,traps:chs('g1c5').flags.traps})`));
    if(b.boss)log.push(chId+' boss '+k+'s');}
  const dt=run('S.time')-t0;log.push(chId+' done · Lv '+run('S.lv')+' · '+Math.round(dt)+'s · map '+run('M.id'));}
for(const id of ['g1c1','g1c2','g1c3','g1c4','g1c5'])drive(id,600);
console.log(log.join('\n'));
assert.equal(run("S.g2.party.join()"),'miru,tesa');assert.equal(run('S.g2.knotMax'),3);assert.ok(run('S.lv')>=12,'level target after 1-5');
/* M3: 1부 6~12장 */
for(const id of ['g1c6','g1c7','g1c8','g1c9','g1c10','g1c11','g1c12'])drive(id,900);
console.log(log.slice(6).join('\n'));
assert.equal(run('S.g2.cap'),3);assert.equal(run("S.g2.rost.slice().sort().join()"),'goram,ina,miru,tesa');assert.equal(run('S.g2.party.length'),3);assert.equal(run('S.g2.party[0]'),'goram');
assert.ok(run('S.lv')>=24,'level target after part 1');assert.ok(run("(S.inv.mate||[]).length+Object.values(S.g2.meq).filter(q=>q.mk).length")>=3,'mate gear collected');
/* 동료 장비 입히기 · 편성 바꾸기 */
run("loadMap('g1c6kanon',null)");assert.equal(run("g2mWear('miru',S.inv.mate.find(x=>iid(x)==='g2m_lcoat_02'))"),true);assert.ok(run("g2mStats('miru').hp")>=18*.88);
assert.equal(run("g2mOk('miru','g2m_hammer_01')")!==null,true);run("S.g2.combatT=0;g2PartyToggle('ina')");assert.equal(run("S.g2.party.includes('ina')"),false);run("g2PartyToggle('tesa');g2PartyToggle('ina')");
run("S.win='g2mates';for(let t=0;t<3;t++){S.g2.mwTab=t;renderHUD();}S.win=null");
/* 저장 → 이어하기 */
run('saveG2()');const sv=JSON.parse(storage.get('borrowed-sun-geonnen-1'));assert.ok(sv.ch&&sv.ch.g1c12&&sv.ch.g1c12.done,'chapter progress saved');
run("S.state='title';continueGame()");run('__adv()');assert.equal(run('S.state'),'play');assert.equal(run("mates.map(m=>m.id).join()"),run("S.g2.party.join()"));assert.equal(run('S.lv'),sv.lv);assert.equal(run('S.g2.cap'),3);assert.ok(run("iid(S.g2.meq.miru.mc)")==='g2m_lcoat_02');
/* 1탄 키는 2탄에서 건드리지 않는다 */
assert.equal(JSON.parse(storage.get('borrowed-sun-maple-1')).lv,40);
/* 새벽 스킬: 1장 뒤 「한 결 건넴」은 배울 수 있고, 2부 기술은 잠김 */
assert.equal(run("canLearn(C.seon,skDef(C.seon,'give1'))===null||canLearn(C.seon,skDef(C.seon,'give1'))==='SP 없음'"),true);
assert.match(run("canLearn(C.seon,skDef(C.seon,'thread'))"),/선행|Lv/);
console.log('test-g1-chapters OK');
