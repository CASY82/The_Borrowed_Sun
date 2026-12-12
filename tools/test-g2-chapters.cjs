/* 2탄 M4~M5 · 2부·3부 통과 스모크 (test-g1-chapters와 같은 봇)
   (원래: 2탄 M2 · 1부 1~5장 통과 스모크 (기획서 v1.5 12-5 test-chapter-flow 일부)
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
  if(gd&&gd.go){P.x=gd.c*TS+8-P.w/2;P.vx=0;return;}
  if(gd&&gd.wait){keys.left=keys.right=false;return;}
  if(gd&&gd.beatPress){P.x=gd.c*TS+8-P.w/2;if(gd.r!=null){P.y=(gd.r+1)*TS-P.h;P.vy=0;}if(g2BeatHit()&&S.time-(globalThis.__bp||0)>0.5){globalThis.__bp=S.time;pressed.repay=true;}return;}
  if(gd&&gd.bub){P.x=gd.c*TS+8-P.w/2;P.y=(gd.r-1)*TS-P.h/2+4;P.vy=0;return;}
  if(gd&&gd.hold!=null){P.x=gd.c*TS+8-P.w/2;if(gd.r!=null){P.y=(gd.r+1)*TS-P.h;P.vy=0;}if(gd.hold){keys.repay=true;if(!__held4){__held4=1;pressed.repay=true;}}else __held4=0;return;}
  const B=enemies.find(e=>e.gb&&!e.gone);if(B&&Math.abs(B.x+B.w/2-P.x)<90){const L=B.x-200,R=B.x+200;P.x=L>3*TS?L:R;}
  const dn=mates.find(m=>m.down&&(!B||Math.abs(B.x-m.x)>110||mates.every(o=>o.down)));if(dn&&S.g2.fade<90){P.x=dn.x;P.y=dn.y;keys.repay=true;if(!__held3){__held3=1;pressed.repay=true;}return;}__held3=0;
  const t=typeof g5TrapNear==='function'&&g5Arena()?g5Traps().find(t=>t.known&&!t.freed):null;
  if(t){P.x=t.c*TS+8-P.w/2;keys.repay=true;if(__bt>0.5&&!__held){__held=1;pressed.repay=true;}return;}__held=0;
  const mk=typeof g2MakNear==='function'&&g2MakNear();if(mk&&!mates.some(m=>m.stage>0)&&C.seon.L>Lmx(C.seon)*0.3){keys.repay=true;if(!__held2){__held2=1;pressed.repay=true;}return;}__held2=0;
  if(__bt>=1.5){__bt=0;const L=mates.filter(m=>!m.down).sort((a,b)=>a.stage-b.stage);if(L[0]&&L[0].stage<3){S.g2.sel=mates.indexOf(L[0]);if(g2HoldNear())g2GiveShort({target:L[0],quiet:true});else pressed.repay=true;}
    if(C.seon.L<Lmx(C.seon)*0.3&&S.g2.knots>0)pressed.claim=true;const te=mates.find(m=>m.id==='tesa'&&m.stage>=2&&m.skillCd<=0);if(te){S.g2.sel=mates.indexOf(te);pressed.cmdOrder=true;}}
  const tg=live().sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];const near=!mates.length||S.g2.pov!=='dawn';if(tg&&Math.abs(tg.x-P.x)>(near?40:140)){keys.right=tg.x>P.x;keys.left=tg.x<P.x;}else{keys.right=keys.left=false;if(tg&&near&&!(tg.mak>0)){P.face=Math.sign(tg.x-P.x)||1;keys.attack=true;}}};
globalThis.__held=0;globalThis.__held4=0;globalThis.__held2=0;globalThis.__held3=0;`);

/* 1부 끝 상태로 바로 시작: 로스터 넷, 편성 3칸, Lv26 */
run('globalThis.G2_NOGATE=true');run('g2NewGame()');run('__adv()');
run(`(()=>{for(const id of G2_CH.filter(x=>/^g1c/.test(x))){const st=chs(id);st.done=true;st.started=true;const ch=g2ChDef(id);for(const b of ch.beats)st.b[b.id]=1;}
  for(const id of ['tesa','ina','goram'])g2Join(id);S.g2.cap=3;S.g2.party=['goram','miru','tesa'];S.g2.knotMax=3;S.lv=26;S.xp=0;S.g2.rost=['miru','tesa','ina','goram'];
  for(const id in C)calc(C[id]);C.seon.hp=C.seon.st.hpMax;C.seon.L=Lmx(C.seon);g2GoChapter(G2_CH[G2_CH.indexOf('g1c12')+1]);})()`);run('__adv()');
const log=[];let simT=0;
function drive(chId,maxSec){const t0=run('S.time');let guard=0;
  while(!run(`chDone('${chId}')`)){if(guard++>4000)throw new Error(chId+' stuck at '+run(`JSON.stringify({b:chs('${chId}').b,map:M.id,state:S.state,bossOn:chs('${chId}').bossOn,boss:(enemies.find(e=>e.gb)||{}).hp,mak:(enemies.find(e=>e.gb)||{}).mak,lv:S.lv,hd:chs('${chId}').flags.hd,mates:mates.map(m=>m.id+':'+m.stage+(m.down?'D':'')).join()})`));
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

const ONLY=(process.argv[2]||'').split(',').filter(Boolean);
const P2=['g2c1','g2c2','g2c3','g2c4','g2c5','g2c6','g2c7','g2c8','g2c9','g2c10','g2c11','g2c12'],P3=['g3c1','g3c2','g3c3','g3c4','g3c5','g3c6','g3c7','g3c8','g3c9','g3c10','g3c11','g3c12'];
const have=run('JSON.stringify(G2_CH)');const ids=P2.concat(P3).filter(id=>have.includes('"'+id+'"'));
for(const id of ids){drive(id,900);console.log(log[log.length-1]);if(ONLY.length&&ONLY.includes(id))break;}
console.log(log.filter(l=>/boss|bot/.test(l)).join('\n'));
const tgt=JSON.parse(run('JSON.stringify(G2_TGT)'));
for(const id of ids){/* 목표 레벨 */}
assert.ok(run('S.lv')>=tgt[ids[ids.length-1]]-1,'level target '+run('S.lv')+' vs '+tgt[ids[ids.length-1]]);
if(ids.includes('g2c2'))assert.ok(run("S.g2.rost.includes('kkotdam')"),'kkotdam joined');
if(ids.includes('g3c12')){assert.equal(run("S.g2.clear"),true);assert.ok(run("(S.inv.equip||[]).includes('g2_myth_hand')||Object.values(C.seon.eq).includes('g2_myth_hand')||JSON.stringify(S.inv).includes('g2_myth_hand')"),'myth reward');
  assert.equal(run("S.g2.inaSolo"),true);assert.equal(run("MATES.ina.skill.name"),'또 와');assert.ok(run("Object.keys(S.g2.ret).length")>=16,'return codex');
  run("S.state='play';finishChapter(g2ChDef('g3c12'))");assert.match(run("S.chEnd.btn"),/크레딧/);run("S.chEnd.next()");assert.equal(run("S.state"),'credits');assert.equal(run("CREDITS[0][1]"),'건넨 해');run("S.state='play'");}
run('saveG2()');const sv=JSON.parse(storage.get('borrowed-sun-geonnen-1'));assert.ok(sv.ch[ids[ids.length-1]].done);
run("S.state='title';continueGame()");run('__adv()');assert.equal(run('S.state'),'play');if(ids.includes('g3c11'))assert.equal(run('S.g2.inaSolo'),true);if(ids.includes('g3c1'))assert.equal(run('S.g2.age19'),true);if(ids.includes('g2c10'))assert.equal(run("Object.keys(S.g2.mknot).length"),5);
assert.equal(JSON.parse(storage.get('borrowed-sun-maple-1')).lv,40);
console.log('test-g2-chapters OK · '+ids.length+' chapters · Lv '+run('S.lv'));
