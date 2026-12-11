/* 엔딩 뒤 콘텐츠 점검 회귀 (2026-12 감사): node tools/test-audit-post1.cjs
   탑 층 동물·정령 · 의뢰 게시판 넘기기 · 방어/생포/배달/호위 경계 · 현상금 수배지 · 화덕 모자 불러오기 */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const noop=()=>{};
function boot(file,store){store=store||new Map();const errs=[];
  const ctx=new Proxy({measureText:()=>({width:12}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const c={console:{log:noop,warn:noop,error:(...a)=>errs.push(a.join(' '))},document:{getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()},Image:class{},
    localStorage:{getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},performance:{now:()=>0},requestAnimationFrame:noop,__tq:[],setTimeout:f=>{c.__tq.push(f);return 0;},setInterval:noop,addEventListener:noop,
    devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);const run=x=>vm.runInContext(x,c);run.errs=errs;return run;}
const ok=(c,m)=>{assert.ok(c,m);console.log('✓ '+m);};
const store=new Map();const run=boot('index.html',store);
run('newGame();S.state="play";for(const c of CHAPTERS){chs(c.id).started=true;chs(c.id).done=true;}Object.assign(S.c8,{done:true});S.lv=150;loadMap("town",null)');
/* 1. 탑·던전 층: 동물·정령을 더하지 않고 「짙은」 몹이 그대로 나온다 */
for(const id of ['hr_k6','as_s4','hd2_3']){const r=JSON.parse(run(`loadMap('${id}',null);JSON.stringify({bz:enemies.filter(e=>e.d.bz).length,el:enemies.filter(e=>e.elite&&!e.gone).length})`));
  ok(r.bz===0&&r.el===1,id+' 탑 층: 동물·정령 0 · 짙은 몹 '+r.el);}
ok(run(`loadMap('hb100',null);enemies.filter(e=>e.d.bz).length`)>=4,'hb100 사냥터에는 동물·정령이 그대로 나온다');
/* 2. 의뢰 게시판: 받을 의뢰가 4개를 넘으면 넘겨 보며 모두 고를 수 있다 */
run('S.lv=100;loadMap("town",null);npcTalk("qclerk")');
const avail=run('qAvailList("qclerk").length');
const seen=run(`(()=>{let n=0;const pages=Math.ceil(qAvailList('qclerk').length/3);for(let p=0;p<pages;p++){qtBoard('qclerk',p);n+=S.talk.choices.filter(c=>c.label.startsWith('「')).length;}return n;})()`);
ok(avail>4&&seen===avail,'의뢰 게시판 '+avail+'건 모두 고를 수 있다 (현상금 포함)');
ok(run('npcTalk("qclerk");S.talk.choices.some(c=>c.label==="다음 ▶")'),'게시판 첫 화면에 「다음 ▶」');run('S.talk=null;S.state="play"');
/* 3. 방어: 끝낸 뒤에는 등불을 다시 켜지 않는다 */
run(`S.lv=40;qAccept('qt_def1');loadMap('hb40',null);useThing({k:'qtDef',x:0,y:0});QT.def.t=0;for(let i=0;i<3;i++)updateTQ(1/60)`);
ok(run(`qStepDone('qt_def1')&&!qtThings().some(t=>t.k==='qtDef')`),'방어 완료 뒤 등불(F)이 사라진다');
/* 4. 생포: 잡아 묶은 자리도 다시 몹이 난다 */
const cap=JSON.parse(run(`S.lv=60;qAccept('qt_cap1');loadMap('hb60',null);(()=>{const e=enemies.find(o=>!o.gone&&o.sp&&!o.boss);e.hp=1;const t=qtThings().find(t=>t.k==='qtCap'&&t.e===e);useThing(t);const sp=e.sp;P.x=0;for(let i=0;i<60*12;i++)respawnTick(1/60);return JSON.stringify({n:qSt('qt_cap1').n,back:enemies.some(o=>o.sp===sp&&!o.gone)});})()`));
ok(cap.n===1&&cap.back,'생포 1마리 · 그 자리에 다시 몹이 난다');
/* 5. 배달: 회피(MISS)는 금이 가지 않는다 */
run(`S.lv=40;loadMap('town',null);qAccept('qt_fra1');P.inv=0;P.dashT=0;A().st.evasion=100;hurtPlayer(50,P.x);A().st.evasion=0;`);
ok(run(`(qSt('qt_fra1').hits||0)===0&&qSt('qt_fra1').jar`),'회피한 공격에는 빛병이 금 가지 않는다');
run(`P.inv=0;P.dashT=0;hurtPlayer(50,P.x,true)`);ok(run(`qSt('qt_fra1').hits===1`),'맞으면 금이 간다 1/3');
/* 6. 호위: 의뢰인은 이어진 바닥 위를 걷는다 */
for(const [q,lv] of [['qt_esc1',30],['qt_esc2',90]]){const gaps=run(`S.lv=${lv};qAccept('${q}');loadMap(QUESTS['${q}'].need.map,null);(()=>{const E=QT.esc,r=Math.round(E.y/TS);let n=0;for(let c=Math.floor(Math.min(E.x,E.tx)/TS);c<=Math.floor(Math.max(E.x,E.tx)/TS);c++)if(!'#=|H'.includes(M.grid[r][c]))n++;return n+(Math.abs(E.tx-E.x)>20*TS?0:100);})()`);
  ok(gaps===0,q+' 호위 길에 빈칸 없음');}
/* 7. 현상금 수배지에는 탑·던전 층이 없다 */
ok(run(`[60,100,150,190].every(l=>{S.lv=l;return qt1Fields().every(m=>!MAPS[m].tower);})`),'현상금 수배지 후보에 탑 층 없음');
/* 8. 화덕 모자(E): 불러온 뒤에도 정의가 남는다 */
run(`S.lv=120;loadMap('gordin',null);A().eq.hat=null;eg().hat=0;npcTalk('goram');S.talk=null;S.state='play';save()`);
const r2=boot('index.html',store);r2('continueGame()');
ok(r2('!!ITEMS.forge_hat&&ITEMS.forge_hat.reqLv===S.egg.hatLv'),'화덕 모자: 이어하기 뒤에도 아이템 정의가 있다');
r2(`S.win='inv';S.state='play';renderWorld();renderHUD();S.win=null`);ok(true,'가방 그리기 오류 없음');
/* 9. 장 끝 박자 뒤 0.8초 안에 맵이 바뀌어도(죽음·포털) 장이 마무리된다 · 보상은 한 번 */
{const c=boot('index.html');c(`{newGame();S.state='play';Object.assign(S.c8,{started:true,done:true});const ch=CHAPTERS.find(x=>x.id==='c9');const st=chs('c9');st.started=true;for(const b of ch.beats)if(b.id!=='pincer')st.b[b.id]=1;
  loadMap('c9canal',null);runBeat(ch,ch.byId.pincer);S.talk=null;S.state='play';st.running=null;st.b.pincer=1;applyBeat(ch,ch.byId.pincer);globalThis.__c0=S.coins;loadMap('c9canal',null);
  for(let i=0;i<120;i++){while(__tq.length)__tq.shift()();if(S.state==='chend')endCard(true);if(S.state==='talk'){S.talk=null;S.state='play';}step(1/60);}}`);
 ok(c(`chDone('c9')&&S.coins-__c0===(CHAPTERS.find(x=>x.id==='c9').finish.coin||2000)`),'끝 박자 직후 맵이 바뀌어도 9장이 끝나고 보상은 한 번');
 c(`{const ch=CHAPTERS.find(x=>x.id==='c10');const st=chs('c10');globalThis.__c1=S.coins;st.started=true;const last=ch.beats.filter(b=>b.finish)[0];for(const b of ch.beats)st.b[b.id]=1;st.b[last.id]=0;delete st.b[last.id];
  applyBeat(ch,last);st.b[last.id]=1;loadMap(ch.maps[0].id,null);for(let i=0;i<120;i++){while(__tq.length)__tq.shift()();if(S.state==='chend')endCard(true);if(S.state==='talk'){S.talk=null;S.state='play';}step(1/60);}}`);
 ok(c(`chDone('c10')&&S.coins-__c1===(CHAPTERS.find(x=>x.id==='c10').finish.coin||2000)`),'10장도 같은 방식으로 한 번만 마무리');
 const d=boot('index.html');d(`newGame();S.state='play';Object.assign(S.c8,{started:true,done:true});const ch=CHAPTERS.find(x=>x.id==='c9');const st=chs('c9');st.started=true;for(const b of ch.beats)st.b[b.id]=1;loadMap('c9canal',null);globalThis.__c0=S.coins;
  applyBeat(ch,ch.byId.pincer);for(let i=0;i<120;i++){while(__tq.length)__tq.shift()();if(S.state==='chend')endCard(true);if(S.state==='talk'){S.talk=null;S.state='play';}step(1/60);}`);
 ok(d(`chDone('c9')&&S.coins-__c0===(CHAPTERS.find(x=>x.id==='c9').finish.coin||2000)`),'평소 흐름(0.8초 기다림)에서도 보상은 한 번');}
/* 10. 사냥 던전 9층 제한 시간: 시간이 다 되면 정말 1층으로 */
{const h=boot('index.html');h(`newGame();S.state='play';S.lv=120;loadMap('hd2_9',null);S.floorT=0.01;for(let i=0;i<120;i++){step(1/60);for(const id in C)C[id].hp=C[id].st.hpMax;}`);ok(h('M.id')==='hd2_1','hd2_9 제한 시간이 끝나면 hd2_1로 돌아간다');}
/* 11. 4~8장 끝 장면이 later로 이어지는 사이 맵을 옮기거나(죽음·포털) 저장 후 다시 불러와도 장이 끝난다 */
{const adv=`(()=>{let n=0;while(n++<200){if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){chooseTalk(0);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}break;}})()`;
 const tick=(r,n)=>r(`for(let i=0;i<${n};i++){while(__tq.length)__tq.shift()();step(1/60);for(const k in pressed)pressed[k]=false;${adv};for(const id in C)C[id].hp=C[id].st.hpMax;}`);
 const base=`newGame();${adv};S.state='play';S.tagUnlocked=true;Object.assign(S.c4,{started:true,met:true,burrowSeen:true,fire:true});`;
 const c4done=`Object.assign(S.c4,{stage:'done',done:true,kingT:10});`,c5done=`Object.assign(S.c5,{started:true,done:true,phase:'done'});`,c6done=`Object.assign(S.c6,{started:true,done:true,stage:'done',mossMet:true});`,c7done=`Object.assign(S.c7,{started:true,done:true,stage:'done'});`;
 const cases=[
  ['4장 들개왕 (저장 후 불러오기)',`Object.assign(S.c4,{stage:'mia'});loadMap('hilltop',null);leaveShade();`,'hilltop','S.c4','reload'],
  ['4장 들개왕 (맵 이동)',`Object.assign(S.c4,{stage:'mia'});loadMap('hilltop',null);leaveShade();`,'hilltop','S.c4','leave'],
  ['5장 레아 걷기 (맵 이동)',c4done+`S.c5.started=true;S.c5.phase='unravel0';loadMap('hilltop',null);later(0.6,unravel);`,'hilltop','S.c5','leave','leawalk'],
  ['6장 세라핀 (맵 이동)',c4done+c5done+`Object.assign(S.c6,{started:true,stage:'night',sceneDone:true});loadMap('oldtree',null);serafinScene();`,'oldtree','S.c6','leave'],
  ['7장 포스터 (저장 후 불러오기)',c4done+c5done+c6done+`Object.assign(S.c7,{started:true,goram:true,stairSeen:true,gordinSeen:true,elder:true,elderTalk:true,lakeSeen:true,stage:'rail'});loadMap('rail',null);posterScene();`,'rail','S.c7','reload'],
  ['8장 장부 (맵 이동)',c4done+c5done+c6done+c7done+`Object.assign(S.c8,{started:true,lena:true,night:true,canalSeen:true,archSeen:true,owen:true,door:true,minutes:true});loadMap('council',null);ledgerScene();`,'council','S.c8','leave']];
 for(const [name,setup,map,obj,how,phase] of cases){const st=new Map();let r=boot('index.html',st);r(base+setup+adv);
   if(phase){let k=0;while(k++<3000&&!(r('S.c5.phase')===phase&&r('S.state')==='play'))tick(r,1);}else tick(r,6);
   if(how==='leave'){r(`loadMap('town',null)`);tick(r,30);r(`loadMap('${map}',null)`);}else{r('save()');r=boot('index.html',st);r('continueGame()');r(adv);}
   let k=0;while(k++<30&&!r(obj+'.done'))tick(r,60);ok(r(obj+'.done'),name+' → 장이 끝난다');}}
/* 2탄 게시판·호위도 같은 엔진 */
const g=boot('geonnen/index.html');g('g2NewGame()');g('S.lv=100;S.state="play"');const ga=g('qAvailList("g2qclerk").length');
ok(ga<=4||g(`(()=>{let n=0;const pages=Math.ceil(qAvailList('g2qclerk').length/3);for(let p=0;p<pages;p++){qtBoard('g2qclerk',p);n+=S.talk.choices.filter(c=>c.label.startsWith('「')).length;}return n;})()`)===ga,'2탄 게시판 '+ga+'건도 넘겨 보며 모두 고를 수 있다');
g(`loadMap('g1c5deep',null)`);ok(g(`!HuntDensity.templates().some(sp=>MOBS[sp.mob].elite)`)&&g(`HuntDensity.templates().length>0`),'사냥 밀도는 엘리트(2탄 g_store)를 늘리지 않는다 — 1부 5장 창고 고임이 불어나지 않음');
g(`S.state='play';for(let i=0;i<60*120;i++){step(1/60);for(const k in pressed)pressed[k]=false;C.seon.hp=C.seon.st.hpMax;if(S.state!=='play'){S.state='play';S.talk=null;}}`);ok(g(`enemies.filter(e=>e.kind==='g_store'&&!e.gone).length`)<=1,'2분 뒤에도 g1c5deep 창고 고임은 하나');
ok(run.errs.length===0&&r2.errs.length===0&&g.errs.length===0,'콘솔 오류 없음 '+run.errs.concat(r2.errs,g.errs).slice(0,3));
console.log('PASS: audit post1');
