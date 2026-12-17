/* 2탄 2부·3부·출시 뒤 콘텐츠 감사 회귀 검사 (2026-12-11): 준비 퀘스트 받기(실제 말 걸기) · 문턱 우회 · 의뢰 사냥터 열기 · 중간보스 물러나기
   node tools/test-audit-g2content.cjs */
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
const fresh=()=>{const r=load('geonnen/index.html');
  r(`globalThis.__adv=function(){let n=0;while(n++<400){if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){let i=T.choices.findIndex(c=>c.label==='수락'||c.label==='보상 받기');chooseTalk(i>=0?i:0);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}
    if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}if(S.state==='chend'){endCard(true);continue;}if(S.state==='dead'){respawn();continue;}break;}};
  globalThis.__tick=function(n){for(let i=0;i<n;i++){while(__tq.length)__tq.shift()();step(1/60);for(const k in pressed)pressed[k]=false;__adv();}};
  globalThis.__upTo=function(ch){for(const c of G2_CH){if(c===ch)break;const st=chs(c);st.done=true;st.started=true;for(const b of g2ChDef(c).beats)st.b[b.id]=1;}};
  /* 실제 조작처럼: 그 NPC 발밑에 서서 가장 가까운 것(nearThings)에 말을 건다. 고르는 창이면 그 퀘스트 이름을 고른다 */
  globalThis.__useNpc=function(id,qname){const n=visNPCs().find(x=>x.id===id);if(!n)return 'invisible';for(const e of enemies)e.gone=true;S.g2.combatT=0;P.x=n.c*TS+8-P.w/2;P.y=(n.r+1)*TS-P.h;P.vx=P.vy=0;__tick(40);/* 바닥에 내려선 뒤 */
    const it=nearThings();if(!it||it.id!==id)return 'not reachable (nearest '+(it&&(it.id||it.k))+')';useThing(it);
    for(let k=0;k<4&&S.state==='talk';k++){const T=S.talk;if(T.choices){const i=T.choices.findIndex(c=>c.label.includes(qname));if(i>=0){chooseTalk(i);__tick(10);continue;}}__adv();__tick(5);}return 'ok';};`);
  r('g2NewGame()');r('__adv()');return r;};
let run=fresh();
/* 1. 장마다 문턱: 준비 창 → 퀘스트 사냥터 → 주는 사람에게 실제로 말 걸어 받기 → 채우기 → 보상 → 장 시작 */
const chl=JSON.parse(run('JSON.stringify(G2_CH)')),bad=[];
for(const ch of chl.slice(1)){const r=run(`(()=>{try{const ch='${ch}',log=[];__upTo(ch);S.lv=Math.max(1,g2GateLv(ch)-1);S.state='play';S.win=null;S.g2.combatT=0;S.bossActive=false;
    g2GoChapter(ch);if(S.win!=='g2ready')log.push('no ready');drawG2Ready();const q=g2GateQ(ch),Q=QUESTS[q];S.win=null;g2FieldGo(Q.field);if(M.id!==Q.field)log.push('fieldGo');
    const u=__useNpc(Q.npc,Q.name);if(u!=='ok'||!qActive(q))log.push('accept '+u);
    const original=Math.random;
    try{
      Math.random=()=>0.001;
      /* 단계마다 실제로 채운다: 모으기·처치(몹 거두기) · 사냥터 주인(나타난 주인을 거두기) · 돈 내기(광닢 들고 말 걸기) · 전하기·가져다주기(받는 사람에게 말 걸기) */
      const go=m=>{S.g2.combatT=0;S.bossActive=false;S.win=null;S.state='play';if(M.id!==m)g2FieldGo(m);if(M.id!==m)log.push('go '+m);};
      for(let g=0;g<6&&qActive(q)&&!qReady(q);g++){const n=qNeed(q);
        if(n.type==='item'||n.type==='harvest'){go(Q.field);const spawn=M.spawns.find(s=>MOBS[s.mob]?.xp>0);if(!spawn)throw Error('no spawn');
          for(let i=0;i<qNeedN(q)*3&&!qStepDone(q);i++){drops=[];const e=mkMob(spawn.mob,spawn.c,spawn.r,null);harvest(e,true);for(const d of drops)if(d.id===n.item)addItem(d.id,1);}__tick(40);}
        else if(n.type==='boss'){go(n.map);const b=mkMob(G2_FBOSS[n.map][0],10,M.start.r,null);b.fboss=true;enemies.push(b);harvest(b,true);}
        else if(n.type==='pay'){go(n.at||Q.field);S.coins=(S.coins||0)+n.coin;const c0=S.coins;const u=__useNpc(Q.npc,'광닢');if(u!=='ok'||S.coins!==c0-n.coin)log.push('pay '+u);}
        else if(n.type==='talk'||n.type==='deliver'){go(n.at);if(n.type==='deliver'&&(S.inv.etc[n.item]||0)<qN(n))log.push('deliver items');const u=__useNpc(n.npc||n.to,'');if(u!=='ok')log.push(n.type+' '+u);}
        else{log.push('type '+n.type);break;}}
      if(qActive(q)&&!qReady(q))log.push('progress '+qProgress(q)+'/'+qNeedN(q)+' '+qNeed(q).type);
      go(Q.field);
    }finally{Math.random=original;drops=[];}
    if(S.quests[q].st!=='done'&&__useNpc(Q.npc,Q.name)!=='ok'||S.quests[q].st!=='done')log.push('turn in');__tick(40);S.lv=g2GateLv(ch);S.win=null;g2GoChapter(ch);__adv();
    if(!chs(ch).started&&chOf(M.id)?.id!==ch)log.push('start');return log.join(';');}catch(e){return 'EXC '+e.message;}})()`);if(r)bad.push(ch+': '+r);}
assert.deepEqual(bad,[]);ok(true,'준비 퀘스트 '+(chl.length-1)+'개: 주는 사람이 바닥에 서 있고, 말을 걸면(장 대사·가게가 가로채지 않고) 받고·내고, 장이 시작된다');
/* 2. 곁이야기 12 · 기록원 15 · 사냥터 주인 15 — 실제로 말 걸어 받기 */
run=fresh();ok(run(`(()=>{__upTo('zz');S.lv=80;const o=[];for(const q in QUESTS){if(!/^g2[sbr]_/.test(q))continue;const Q=QUESTS[q];S.win=null;S.state='play';loadMap(Q.field,null);const u=__useNpc(Q.npc,Q.name);if(!qActive(q))o.push(q+' '+u);}return o.length?o.join(','):true;})()`)===true,'곁이야기·기록원·사냥터 주인 의뢰 42건 모두 말 걸어 받는다');
/* 3. 문으로 다음 장 첫 맵에 들어가도 문턱을 건너뛰지 않는다 */
run=fresh();const leak=run(`JSON.stringify([['g1c4','g1c4lamp'],['g1c5','g1c5deep'],['g2c3','g2c3tower'],['g3c1','g3c1lusen']].map(([ch,mp])=>{__upTo(ch);S.lv=1;S.win=null;S.state='play';const m0=M.id;goMap(mp);__tick(60);return S.win==='g2ready'&&!chs(ch).started&&M.id===m0;}))`);
ok(!leak.includes('false'),'1부 4·5장 · 2부 3장 · 3부 1장: 문으로 걸어 들어가면 준비 창 (장이 저절로 시작되지 않음)');
run(`S.lv=99;S.quests.g2p_g3c1={st:'done'};S.win=null;goMap('g3c1lusen');__tick(60)`);ok(run(`chs('g3c1').started&&M.id==='g3c1lusen'`),'문턱을 채우면 문으로 들어가 장이 시작된다');
/* 4. 의뢰 게시판: 받은 의뢰의 사냥터가 지도에 열린다 (문이 없는 G07·G11·G13) */
run=fresh();run(`S.g2.fvis={};S.lv=31;qAccept('g2t_ord1');S.lv=9;qAccept('g2t_tim1');S.lv=37;qAccept('g2t_inv1')`);
ok(run(`['g2f_tower','g2f_stack','g2f_seal'].every(g2FieldOpen)`),'의뢰를 받으면 그 사냥터로 지도 이동이 열린다');
/* 5. 중간보스: 싸움에서 떨어져 있으면 지도로 물러날 수 있고, 다시 오면 또 나온다 */
run=fresh();run(`globalThis.G2_NOGATE=true;__upTo('g2c7');const st=chs('g2c7');st.started=true;for(const b of g2ChDef('g2c7').beats){if(b.id==='mid')break;st.b[b.id]=1;}S.lv=40;S.state='play';loadMap('g2c7count',null);
  for(let i=0;i<900&&!enemies.some(e=>e.gb&&!e.gone);i++)__tick(1);`);
ok(run(`chs('g2c7').bossOn==='mid'&&S.bossActive`),'중간보스 등장 (출구 문 없는 맵)');
run(`S.g2.combatT=0;S.g2.fvis.g2f_seal=1;g2AtGo('g2f_seal')`);ok(run(`M.id==='g2f_seal'&&!S.bossActive&&!chs('g2c7').b.mid`),'지도로 물러나기 (중간보스 박자는 안 끝난 채)');
run(`loadMap('g2c7count',null);for(let i=0;i<900&&!enemies.some(e=>e.gb&&!e.gone);i++)__tick(1);`);ok(run(`chs('g2c7').bossOn==='mid'`),'다시 오면 중간보스가 또 나온다');
/* 1부 5장 창고 심장: 50%·40% 고비를 넘긴 뒤 다시 불러와 심장이 가득 찬 채 다시 나오면, 막 재생·엷음 위기가 다시 나온다 */
run=fresh();
ok(run(`(()=>{const f=chs('g1c5').flags;f.re50=1;f.fade40=1;loadMap('g1c5stack',null);let e=g5Boss();if(!e){e=mkMob('g_heart',30,16,null);enemies.push(e);}S.state='play';
const ch=g2ChDef('g1c5');ch.post(1/60);const reset=!f.re50&&!f.fade40;e.hp=e.hpMax*0.45;ch.post(1/60);const re=f.re50===1&&e.mak===150;e.hp=e.hpMax*0.35;ch.post(1/60);return reset&&re&&f.fade40===1;})()`),'1부 5장 심장: 다시 나오면 50% 막·40% 엷음 연출이 다시 나온다');
console.log('test-audit-g2content OK');
