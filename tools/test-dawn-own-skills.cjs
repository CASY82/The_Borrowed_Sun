/* 2탄 · 새벽 고유 스킬(2026-12-22 다시 설계): 동료 없이 새벽 혼자 공격·방어·패시브가 실제로 듣는지 · 네 탭 · 초기화 · 옛 저장 SP 반환 */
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
const T=load('geonnen/index.html');const out=[];const ok=(n,c,i)=>{assert.ok(c,n+' · '+(i??''));out.push('✓ '+n+(i!=null&&i!==''?' ('+i+')':''));};
T('g2NewGame()');
ok('새로 시작 · 첫빛 던지기를 쥐고 시작',T("C.seon.sk.palm===1&&C.seon.keys.A==='palm'"));
/* 1. 네 탭 구성 */
const tab=t=>JSON.parse(T(`JSON.stringify(SKILLS.seon.filter(s=>s.tab==='${t}').map(s=>({id:s.id,active:!!s.active,name:s.name,desc:s.desc(10)})))`));
ok('공격 6 · 방어 6 · 패시브 6 · 동료 버프 10',tab('atk').length===6&&tab('def').length===6&&tab('pas').length===6&&tab('sum').length===10);
ok('공격은 전부 액티브 · 패시브는 전부 패시브',tab('atk').every(s=>s.active)&&tab('pas').every(s=>!s.active));
ok('공격·방어·패시브 설명에 동료가 없음',![...tab('atk'),...tab('def'),...tab('pas')].some(s=>/동료/.test(s.desc)));
ok('칸마다 다른 아이콘',T("new Set(DAWN_SKILLS.filter(s=>!ROWS[s.tab]).map(s=>s.ic)).size")===28);
/* 2. 동료 없이 새벽 혼자 */
T(`for(const id of G2_CH){const st=chs(id);st.done=true;for(const b of g2ChDef(id).beats)st.b[b.id]=1;}S.state='play';S.talk=null;S.lv=40;calc(C.seon);loadMap('g2f_dock',null);P.x=60*TS;P.y=23*TS-P.h;P.face=1;S.g2.pov='dawn';S.g2.combatT=0;S.g2.party=[];Math.random=()=>0.99;/* 무기 원소 터짐·치명타 없이 */
  globalThis.__set=(n,o)=>{o=o||{};mates=[];for(const e of enemies)e.gone=true;enemies.length=0;proj.length=0;for(const s of M.spawns||[])s.timer=999;P.x=60*TS;P.y=23*TS-P.h;P.vx=P.vy=0;P.face=1;P.inv=0;P.dashT=0;P.castT=0;S.g2.fade=0;S.g2.dshield=null;const ch=C.seon;ch.buf={};ch.cd={};ch.hp=ch.st.hpMax;ch.L=Lmx(ch);
    for(let i=0;i<n;i++){const e=mkMob('g_icedrop',63+i*(o.gap||2),22,null);e.hpMax=e.hp=1e7;e.mak=o.mak||0;e.makMax=e.mak;e.d=Object.assign({},e.d,{spd:0,atk:0});enemies.push(e);}};
  globalThis.__run=s=>{const n=Math.round(s*60);for(let i=0;i<n;i++){while(__tq.length)__tq.shift()();step(1/60);S.state='play';S.talk=null;}};
  globalThis.__cast=(id,l)=>{const ch=C.seon;ch.sk[id]=l||5;ch.keys.A=id;ch.cd[id]=0;useSkill('A');return ch.cd[id]>0;};
  globalThis.__dmg=()=>enemies.reduce((a,e)=>a+(e.hpMax-e.hp),0);globalThis.__hits=()=>enemies.filter(e=>e.hp<e.hpMax).length;`);
const cast=(id,n,sec,o)=>JSON.parse(T(`JSON.stringify((()=>{__set(${n},${JSON.stringify(o||{})});const x0=enemies.map(e=>e.x),L0=C.seon.L,c=__cast('${id}');const cost=L0-C.seon.L;__run(${sec});return {c,cost,dmg:__dmg(),hits:__hits(),mates:mates.length,dx:enemies.map((e,i)=>Math.round(e.x-x0[i])),stun:enemies.map(e=>+(e.stun||0).toFixed(2)),mak:enemies.map(e=>e.mak)};})())`));
const R={};for(const [id,n,sec] of [['palm',3,1],['push',2,0.6],['dayray',4,0.7],['pull',4,0.1],['circle',3,1],['sunrise',3,2.6]]){const r=R[id]=cast(id,n,sec);ok(id+' · 동료 없이 혼자 써서 피해',r.c&&r.cost>0&&r.dmg>0&&r.mates===0,'적 '+r.hits+'명 '+r.dmg);}
ok('첫빛 던지기 · 5레벨이면 2명 관통',R.palm.hits===2);ok('동트는 빛살 · 앞줄 모두',R.dayray.hits===4);ok('끌어오는 손 · 셋까지 · 새벽 쪽으로',R.pull.hits===3&&R.pull.dx.slice(1,3).every(d=>d<0)&&R.pull.stun[0]>0,R.pull.dx.join());
/* 고임 막: 스킬은 깎고 맨손 기본 공격은 튕긴다 */
{const r=cast('palm',1,1,{mak:40});ok('고임 막 · 새벽 빛 스킬이 깎는다',r.mak[0]===32&&r.dmg===0,'40→'+r.mak[0]);
 ok('고임 막 · 맨손 기본 공격은 튕긴다',T(`(()=>{__set(1,{mak:40});hitMob(enemies[0],1,0);return enemies[0].mak;})()`)===40);}
/* 3. 방어 */
const hurt=(pre,d)=>T(`(()=>{const R=Math.random;Math.random=()=>0.99;try{P.inv=0;P.dashT=0;P.iframe=0;S.state='play';const ch=C.seon;ch.hp=ch.st.hpMax;const h=ch.hp;${pre||''};hurtPlayer(${d||60},P.x+50);const v=h-ch.hp;P.inv=0;return v;}finally{Math.random=R;}})()`);
T('__set(0)');const h0=hurt();ok('맞으면 아프다(기준)',h0>0,h0);
{const r=T(`(()=>{__set(0);__cast('veil',10);const a=S.g2.dshield.amt;return a/C.seon.st.hpMax;})()`);ok('빛 껍질 · 최대 HP 30%',Math.abs(r-0.3)<0.01,r.toFixed(3));const a0=T('S.g2.dshield.amt');const lost=hurt('',10);ok('빛 껍질 · 피해를 대신 막음',lost===0&&T('S.g2.dshield.amt')<a0,a0+'→'+T('S.g2.dshield.amt'));
 T('__run(12.3)');ok('빛 껍질 · 12초 뒤 사라짐',!T('S.g2.dshield'));}
{const r=cast('fadeout',2,0.6,{gap:1});ok('엷어지기 · 스친 적에게 피해',r.dmg>0,r.dmg);T("__set(0);__cast('fadeout',10)");ok('엷어지기 · 1.1초 무적',Math.abs(T('P.inv')-1.1)<0.02,T('P.inv'));}
{const r=cast('thread',2,0.2);ok('매듭 실 · 묶고 피해',r.dmg>0&&r.stun[0]>1.5,r.stun.join());}
{const r=T(`(()=>{__set(0);const ch=C.seon;ch.hp=1;S.g2.fade=60;__cast('refill',10);const a=ch.hp/ch.st.hpMax;__run(5.3);return JSON.stringify([a,ch.hp/ch.st.hpMax]);})()`);const [a,b]=JSON.parse(r);ok('차오르는 빛 · 바로 22%+ 이어서 10%',a>=0.22&&b-a>=0.09,a.toFixed(2)+' → '+b.toFixed(2));ok('차오르는 빛 · 엷음도 줄어듦',T('S.g2.fade')<=30);}
{T("__set(1,{gap:1});enemies[0].x=P.x+40;__cast('noshade',10)");const a=hurt();ok('그림자 없는 시간 · 받는 피해 −30%',Math.abs(a/h0-0.7)<0.06,(a/h0).toFixed(2));ok('그림자 없는 시간 · 되받아치는 빛',T('__dmg()')>0,T('__dmg()'));
 const d1=T('__dmg()');hurt();ok('되받아치기는 0.5초에 한 번',T('__dmg()')===d1);T('__run(C.seon.buf.noshade.t+3)');ok('그림자 없는 시간 · 끝남',!T('C.seon.buf.noshade&&C.seon.buf.noshade.t>0'));}
/* 4. 패시브 */
const one=pre=>T(`(()=>{const R=Math.random;Math.random=()=>0.99;try{__set(1);C.seon.sk={};S.g2.knots=S.g2.knotMax=3;${pre}calc(C.seon);const s=skDef(C.seon,'palm'),v=skMult(C.seon,s,100);hitMob(enemies[0],v*10,0);return __dmg();}finally{Math.random=R;}})()`);
{const b=one('');const d=one("C.seon.sk.dayself=20;");ok('내 빛 20 · 스킬 피해 +60%',Math.abs(d/b-1.6)<0.06,(d/b).toFixed(2));const k=one("C.seon.sk.knot=20;");ok('매듭 묶기 20 · 매듭 셋이면 피해 +12%',Math.abs(k/b-1.12)<0.04,(k/b).toFixed(2));}
{T("C.seon.sk={};calc(C.seon)");const c0=T('C.seon.st.crit'),e0=T('C.seon.st.evasion');T("C.seon.sk.keen=10;C.seon.sk.step2=10;calc(C.seon)");ok('새벽별 10 · 치명타 +15%',Math.abs(T('C.seon.st.crit')-c0-15)<0.01);ok('엷은 걸음 10 · 회피 +4%',Math.abs(T('C.seon.st.evasion')-e0-4)<0.01);}
{const f=l=>T(`(()=>{__set(0);__run(0.8);__set(1,{gap:1});enemies[0].x=P.x+18;C.seon.sk={hookm:${l}};calc(C.seon);C.seon.L=0;const r0=C.seon.st.lightRegen;let n=0;pressed.attack=true;for(let i=0;i<30;i++){while(__tq.length)__tq.shift()();C.seon.hp=C.seon.st.hpMax;step(1/60);pressed.attack=false;}return JSON.stringify([__dmg(),C.seon.L]);})()`);const a=JSON.parse(f(0)),b=JSON.parse(f(20));ok('맨손 20 · 기본 공격 피해·광 회복 늘어남',a[0]>0&&b[0]>a[0]*1.4&&b[1]>a[1]+1.5,a.map(v=>v.toFixed(1))+' → '+b.map(v=>v.toFixed(1)));}
/* 5. 창 그리기 · 초기화 · 옛 저장 */
T("S.win='skill';S.skPage='base';for(const t of ['atk','def','pas','sum']){S.skTab=t;for(const s of [null,...SKILLS.seon.filter(x=>x.tab===t).map(x=>x.id)]){S.skSel=s;renderHUD();}}S.win=null");ok('스킬 창 네 탭 · 모든 칸 고른 채 그리기',T("TABS.map(t=>t[0]).join()")==='atk,def,pas',T("TABS.map(t=>t[0]).join()"));
T("C.seon.sk={palm:5,circle:3,give1:4};C.seon.spFree=2;resetSkills()");ok('무료 초기화 · 첫빛 던지기 1만 남고 SP 반환',T("JSON.stringify(C.seon.sk)")==='{"palm":1}'&&T('C.seon.spFree')===2+11,T('C.seon.spFree'));
T("C.seon.sk={palm:3,dayray:2};C.seon.spFree=1;C.seon.keys.S='dayray';saveG2()");const KEY='borrowed-sun-geonnen-1',now=storage.get(KEY);
T("S.state='title';continueGame()");ok('새 저장 · 그대로 이어짐',T("C.seon.sk.palm===3&&C.seon.sk.dayray===2&&C.seon.spFree===1&&C.seon.keys.S==='dayray'"));
{const o=JSON.parse(now);delete o.skv;o.dawn.sk={give1:10,twolamp:7,circle:3,d1b0_core:5};o.dawn.keys={A:'give1',S:'twolamp',X:null,C:null,A2:null,S2:null,X2:null,C2:null};o.dawn.spFree=4;storage.set(KEY,JSON.stringify(o));
 T("S.state='title';continueGame()");ok('옛 저장 · 쓴 SP 25 전부 반환',T('C.seon.spFree')===4+25&&T("JSON.stringify(C.seon.sk)")==='{"palm":1}'&&T('C.seon.keys.A')==='palm',T('C.seon.spFree'));
 T('saveG2()');T("S.state='title';continueGame()");ok('반환은 한 번만',T('C.seon.spFree')===29&&JSON.parse(storage.get(KEY)).skv===2);}
console.log(out.join('\n'));console.log('test-dawn-own-skills OK');
