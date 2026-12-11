/* 2탄 콘텐츠 보강 검사 (2026-12-11): 다음 장 문턱 · 준비 퀘스트 35 · 곁이야기 12 · 기록원 의뢰 15 · 사냥터 주인 15 · 새 사냥터 G11~G15
   · 사냥 경험치 곡선 · 중간보스 12 · 저장/이어하기 · 펫 1탄↔2탄 공유
   node tools/test-g2-content.cjs */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const storage=new Map();
const mkLS=()=>({getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(String(k),String(v)),removeItem:k=>storage.delete(String(k)),clear:()=>storage.clear()});
function load(file){const noop=()=>{};const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const c={console:{log:noop,warn:noop,error:console.error},document,Image:class{},localStorage:mkLS(),performance:{now:()=>0},requestAnimationFrame:noop,__tq:[],setTimeout:f=>{c.__tq.push(f);return 0;},setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);return x=>vm.runInContext(x,c);}
const ok=(c,m)=>{assert.ok(c,m);console.log('✓ '+m);};
storage.set('borrowed-sun-maple-1',JSON.stringify({map:'town',lv:40,clear:true,chs:{p3c12:{done:true}}}));
let run=load('geonnen/index.html');
run(`globalThis.__adv=function(){let n=0;while(n++<400){if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){let i=T.choices.findIndex(c=>c.label==='수락'||c.label==='보상 받기');chooseTalk(i>=0?i:0);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}
  if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}if(S.state==='chend'){endCard(true);continue;}break;}};
globalThis.__tick=function(n){for(let i=0;i<n;i++){while(__tq.length)__tq.shift()();step(1/60);for(const k in pressed)pressed[k]=false;__adv();}};`);
run('g2NewGame()');run('__adv()');
/* 1. 표 검사 */
const T=JSON.parse(run(`JSON.stringify((()=>{const o={prep:[],side:[],rec:0,boss:0,bad:[]};for(const q in QUESTS){const Q=QUESTS[q];if(/^g2p_/.test(q))o.prep.push(q);if(/^g2s_/.test(q))o.side.push(q);if(/^g2r_/.test(q))o.rec++;if(/^g2b_/.test(q))o.boss++;
  if(/^g2[psrb]_/.test(q)){if(!MAPS[Q.field])o.bad.push(q+' field');if(!LOOK[Q.npc])o.bad.push(q+' look '+Q.npc);if(!NPCNAME[Q.npc])o.bad.push(q+' name');if(!MAPS[Q.field].npcs.some(n=>n.id===Q.npc))o.bad.push(q+' npc not placed');
    const N=Q.need;if(N.type==='item'&&!ITEMS[N.item])o.bad.push(q+' item');if(N.type==='harvest'&&N.map!==Q.field)o.bad.push(q+' kill map');if(/^g2p_/.test(q)&&Q.preCh!==g2PrevCh(Q.forCh))o.bad.push(q+' preCh');}}return o;})())`));
ok(T.prep.length===35&&T.prep.every(q=>run(`G2_CH.includes('${q.slice(4)}')`)),'준비 퀘스트 35개 (1부 2장 ~ 3부 12장 각 1개)');
ok(T.side.length===12&&T.rec===24&&T.boss===24,'곁이야기 12 · 기록원 의뢰 24 · 사냥터 주인 일일 24 (G16~G24 포함)');
assert.deepEqual(T.bad,[]);ok(true,'퀘스트마다 사냥터·주는 사람(그림·이름·자리)·재료·선행 장이 맞다');
const F=JSON.parse(run(`JSON.stringify(G2AT_F.filter(a=>!(typeof G2_WILD_IDS!=="undefined"&&G2_WILD_IDS.has(a[0]))).map(a=>[a[0],g2FieldLv(a[0]),!!G2_FMAT[a[0]],!!G2_FBOSS[a[0]],MOBS[(G2_FBOSS[a[0]]||[])[0]]?.lv]))`));
ok(F.length===15&&F.every(f=>f[1]&&f[2]&&f[3]&&f[4]>f[1][1]),'사냥터 15곳 — 재료·사냥터 주인(최고 레벨+1) 모두');
const lv=F.map(f=>f[1]).sort((a,b)=>a[0]-b[0]);let gap=0;for(let i=1;i<lv.length;i++)gap=Math.max(gap,lv[i][0]-lv[i-1][1]);
ok(gap<=2,'몹 레벨 구간이 2~58까지 끊기지 않는다 (가장 큰 틈 '+gap+')');
ok(run(`['g2f_stack','g2f_coffin','g2f_seal','g2f_oil','g2f_steps'].every(id=>MAPS[id]&&MAPS[id].spawns.length===17&&MAPS[id].spawns.every(s=>MOBS[s.mob]))`),'새 사냥터 G11~G15 맵·몹');
ok(run(`Object.keys(G2_MIDBEAT).length===12&&G2_MIDS.every(m=>g2ChDef(m[0]).beats.some(b=>b.id==='mid'&&b.boss.mob===m[3])&&MOBS[m[3]].midp)`),'중간보스 12곳이 원고 장면 앞에 들어갔다');
/* 2. 경험치 곡선 */
const xp=JSON.parse(run(`JSON.stringify([10,30,50,58].map(L=>Math.round(needXP(L)/Math.round((10+0.85*L*L)*g2XpMul(L)))))`));
ok(xp.every(k=>k>=18&&k<=60),'한 레벨 = 몹 약 '+xp.join('/')+'마리 (Lv10/30/50/58)');
/* 3. 문턱: 1부 1장을 끝낸 뒤 2장은 Lv3 + 「이름 거는 날 준비」 */
run(`(()=>{const st=chs('g1c1');st.done=true;st.started=true;for(const b of g2ChDef('g1c1').beats)st.b[b.id]=1;S.lv=2;})()`);
run(`loadMap('g1c1alley',null);g2GoChapter('g1c2')`);
ok(run(`S.win==='g2ready'&&M.id==='g1c1alley'&&!chs('g1c2').started`),'문턱 못 넘으면 장 대신 「다음 장 준비」 창');
ok(run(`(()=>{try{drawG2Ready();return true;}catch(e){return e.message;}})()`)===true,'준비 창 그리기');
run(`S.win=null;g2FieldGo('g1c2rocks')`);ok(run(`M.id==='g1c2rocks'&&S.g2.fvis.g1c2rocks===1`),'「퀘스트 받으러」 → 그 사냥터로 이동');
ok(run(`visNPCs().some(n=>n.id==='nel')&&npcQuestState('nel').q==='g2p_g1c2'`),'사냥터 입구에 넬 · 준비 퀘스트 「!」');
run(`npcTalk('nel')`);run('__adv()');ok(run(`qActive('g2p_g1c2')`),'준비 퀘스트 받기');
/* 사냥: 갯바위 몹을 쓰러뜨려 소금꽃을 모은다(드롭 줍기 대신 거둠마다 확률 → 직접 넣어 확인) */
const before=run(`S.xp`);run(`(()=>{for(let i=0;i<60;i++){const e=live()[0]||(()=>{const o=mkMob('g_moth4',20,23,null);enemies.push(o);return o;})();harvest(e,true);}})()`);
ok(run(`S.xp`)>before,'사냥 경험치');ok(run(`drops.some(d=>d.id==='g2m_salt')`),'갯바위에서 「갯바위 소금꽃」이 떨어진다');
ok(run(`enemies.some(e=>e.fboss&&!e.gone)`),'60마리 뒤 사냥터 주인 등장');
run(`(()=>{QUESTS['g2b_G01']&&qAccept('g2b_G01');const b=enemies.find(e=>e.fboss);harvest(b,true);})()`);
ok(run(`qProgress('g2b_G01')>=1&&drops.filter(d=>d.id==='g2m_salt').length>=5`),'사냥터 주인: 일일 의뢰 진행 + 재료 한 움큼');
run(`S.inv.etc.g2m_salt=8;__tick(40)`);ok(run(`npcQuestState('nel').mark==='?'`),'재료 8개 → 넬에게 「?」');
run(`npcTalk('nel')`);run('__adv()');ok(run(`S.quests.g2p_g1c2.st==='done'`),'준비 퀘스트 완료');
run('S.lv=2');ok(run(`!g2GateOk('g1c2')`),'레벨이 모자라면 아직 못 간다');
run(`S.lv=3;g2GoChapter('g1c2');__adv()`);ok(run(`chs('g1c2').started||M.id==='g1c2square'`),'Lv3 + 준비 끝 → 1부 2장 시작');
/* 4. 장 보상 경험치는 모자란 몫의 40% */
ok(run(`(()=>{S.lv=10;S.xp=0;const a=chapterXP(g2ChDef('g1c6'));globalThis.G2_NOGATE=true;const b=chapterXP(g2ChDef('g1c6'));globalThis.G2_NOGATE=false;return a<b*0.5&&a>0;})()`),'장 보상 경험치가 줄었다(사냥으로 채움)');
/* 5. 중간보스 패턴 한 번씩 */
run(`loadMap('g2f_canal',null);P.x=40*TS;P.y=22*TS;`);
const pat=run(`JSON.stringify(G2_MIDS.map(m=>{const e=mkMob(m[3],44,22,null);enemies.push(e);for(let i=0;i<600;i++)updateMob(e,1/60);const ok=!e.gone&&e.hp>0;e.gone=true;return ok;}))`);
ok(!pat.includes('false'),'중간보스 12종 10초씩 움직여도 오류 없음');
/* 6. 저장 · 이어하기: 퀘스트 · 펫 */
run(`S.pets=['pet_mote'];S.pet='pet_mote';S.state='play';petShareSync();save()`);
ok(JSON.parse(storage.get('borrowed-sun-pets')).pets.includes('pet_mote'),'2탄에서 산 펫 → 공유 키에 남는다');
const g2=JSON.parse(storage.get('borrowed-sun-geonnen-1'));ok(g2.q2&&g2.q2.g2p_g1c2&&g2.pets.includes('pet_mote'),'2탄 저장: 퀘스트 · 펫');
assert.equal(storage.get('borrowed-sun-maple-1').includes('pet_mote'),false);ok(true,'1탄 저장 키는 건드리지 않는다');
run=load('geonnen/index.html');run(`continueGame()`);ok(run(`S.quests.g2p_g1c2&&S.quests.g2p_g1c2.st==='done'&&S.pet==='pet_mote'`),'2탄 이어하기: 퀘스트 · 데리고 다니는 펫');
/* 7. 1탄 쪽: 공유 키의 펫이 들어온다, 1탄에서 산 펫은 공유 키로 */
const r1=load('index.html');r1(`newGame()`);r1(`S.state='play';petShareSync()`);ok(r1(`S.pets.includes('pet_mote')`),'1탄: 2탄에서 산 펫이 보인다');
r1(`S.pets.push('pet_owl');petShareSync()`);run(`S.state='play';petShareSync()`);ok(run(`S.pets.includes('pet_owl')`),'2탄: 1탄에서 산 펫이 보인다');
ok(r1(`typeof G2_MIDS==='undefined'&&typeof g2Pace==='undefined'`),'1탄 산출물에는 2탄 콘텐츠 코드가 없다');
console.log('test-g2-content OK');
