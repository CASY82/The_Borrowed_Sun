/* 퀘스트 유형 확장 검사 (2026-12-11): 호위·방어·제한 시간·채집·조사·관찰·생포·현상금·순서·배달·선택 11종, 1탄·2탄 의뢰 게시판
   node tools/test-quest-types.cjs */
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

/* 한 판 안에서 의뢰 하나를 수락 → 수행 → 완료까지 돌리는 루틴 (1탄·2탄 공용) */
const QTEST=`globalThis.__qt=function(id){const q=QUESTS[id],n0=q.need,T=n0.type,log=[];S.state='play';S.lv=Math.max(q.preLv||1,q.need.type==='bounty'?S.lv:1);
  const frame=k=>{for(let i=0;i<k;i++){while(__tq.length)__tq.shift()();P.inv=1;S.state==='dead'&&(S.state='play');step(1/60);for(const kk in pressed)pressed[kk]=false;__adv();S.state='play';}};
  const go=m=>{if(typeof S.g2==='object'&&S.g2)S.g2.combatT=0;loadMap(m,null);S.state='play';};
  if(!qAvail(id))return 'not available';qAccept(id);__adv();const n=qNeed(id);const coin0=S.coins;
  const things=k=>qtThings().filter(t=>t.k===k);
  if(T==='escort'){go(n.map);if(!QT.esc)return 'no escort';const E=QT.esc;let t=0;while(qActive(id)&&!qStepDone(id)&&t<60*90){for(const e of enemies)e.gone=true;P.x=E.x-P.w/2;P.y=E.y-P.h;frame(1);t++;}log.push('escort '+(t/60|0)+'s');}
  if(T==='defend'){go(n.map);if(!QT.def)return 'no lantern';useThing(things('qtDef')[0]);frame(60*3);const sp=enemies.filter(e=>e.qtDef).length;if(!sp)return 'no waves';
    QT.def.hp=0;frame(2);if(QT.def.on)return 'no fail';useThing(things('qtDef')[0]);QT.def.hpMax=QT.def.hp=1e9;frame(60*(n.sec+1));log.push('waves '+sp);}
  if(T==='timed'){go(n.map);useThing(things('qtTim')[0]);for(let i=0;i<n.n;i++){const e=mkMob(qtMobsOf(n.map)[0],10,10,null);enemies.push(e);harvest(e,true);}frame(2);}
  if(T==='gather'){go(n.map);let g=0;while(!qStepDone(id)&&g++<40){const t=things('qtGat')[0];if(!t){for(const k in QT.nodes)QT.nodes[k]=0;continue;}useThing(t);}}
  if(T==='investigate'){for(const [m] of n.spots){go(m);for(const t of things('qtInv').filter(t=>t.id===id)){useThing(t);__adv();}}}
  if(T==='observe'){go(n.map);const e=enemies.find(e=>!e.gone&&qtObsMatch(e,n));if(!e)return 'no target';let t=0;while(!qStepDone(id)&&t<60*(n.n+15)){if(e.gone){return 'target gone';}e.vx=0;P.x=e.x;P.y=e.y;frame(1);t++;}
    log.push('observe '+(t/60|0)+'s');}
  if(T==='capture'){go(n.map);let g=0;while(!qStepDone(id)&&g++<60){const e=enemies.find(e=>!e.gone&&!e.boss&&!e.temp&&!e.qtb&&!e.spawnFx);if(!e){frame(60);continue;}e.hp=e.hpMax*.2;const t=things('qtCap').find(t=>t.e===e);useThing(t);}}
  if(T==='order'){go(n.map);const O=QT.ord;useThing(things('qtOrd').find(t=>t.i===n.seq[1]));if(O.lit.length)return 'wrong order accepted';for(const i of n.seq)useThing(things('qtOrd').find(t=>t.i===i));}
  if(T==='fragile'){const s=qSt(id);if(!s.jar)return 'no jar';for(let i=0;i<n.hits;i++){P.inv=0;P.dashT=0;hurtPlayer(1,null,true,true);}if(s.jar)return 'jar not broken';npcTalk(q.npc);__adv();if(!s.jar)return 'no reissue';npcTalk(n.to);__adv();}
  if(T==='choice'){npcTalk(n.npc);const T2=S.talk;if(!T2||!T2.choices)return 'no choices';T2.i=T2.lines.length-1;chooseTalk(1);frame(2);if(qSt(id).pick!==1)return 'pick';}
  if(T==='bounty'){go(n.map);const e=enemies.find(e=>e.qtb===id);if(!e)return 'no bounty mob';harvest(e,true);}
  if(!qStepDone(id))return 'not done: n='+(qSt(id).n||0)+'/'+qN(qNeed(id));
  completeQuest(id);__adv();if(qSt(id).st!=='done')return 'not completed';if(!(S.coins>coin0))return 'no coin';return 'ok'+(log.length?' ('+log.join(',')+')':'');};`;
function suite(R,ids,label){R(QTEST);const bad=[];const seen={};for(const id of ids){const r=R(`(()=>{try{return __qt('${id}');}catch(e){return 'ERR '+e.message+' '+(e.stack||'').split('\\n')[1];}})()`);const t=R(`QUESTS['${id}'].need.type`);seen[t]=(seen[t]||0)+(r.startsWith('ok')?1:0);if(!r.startsWith('ok'))bad.push(id+': '+r);else console.log('   '+id+' '+t+' '+r);}
  assert.deepEqual(bad,[],label+' 실패: '+bad.join(' | '));const types=Object.keys(seen);ok(types.length===11&&types.every(t=>seen[t]>=2||t==='bounty'&&seen[t]>=1),label+' '+ids.length+'건 모두 수락→수행→완료 (유형 '+types.length+'종: '+types.map(t=>t+' '+seen[t]).join(', ')+')');}
/* ── 2탄 ── */
const ids2=JSON.parse(run(`JSON.stringify(Object.keys(QUESTS).filter(k=>/^g2t_/.test(k)&&!/^g2t_(mrk|noh|res|rsh|chn)/.test(k)))`));
ok(ids2.length>=23&&run(`MAPS.g1c2rocks.npcs.some(n=>n.id==='g2qclerk')&&!!LOOK.g2qclerk`),'2탄 의뢰 서기가 G01 루센 갯바위에 있고 의뢰 '+ids2.length+'건');
run(`S.lv=3;S.state='play';loadMap('g1c2rocks',null);npcTalk('g2qclerk')`);ok(run(`S.state==='talk'&&!!S.talk`),'2탄 서기에게 말 걸면 의뢰가 뜬다');run('__adv()');
ok(run(`new Set(['g2t_bty1','g2t_bty2','g2t_bty3'].map(i=>QUESTS[i].need.map)).size>=1&&['g2t_bty1','g2t_bty2','g2t_bty3'].every(i=>MAPS[QUESTS[i].need.map]&&g2FieldOpen(QUESTS[i].need.map))`),'현상금 3건이 오늘 열린 사냥터로 배정');
run(`for(const f of G2AT_F){S.g2.fvis=S.g2.fvis||{};S.g2.fvis[f[0]]=1;}`);
suite(run,ids2,'2탄');
ok(run(`qSt('g2t_cho1').pick===1&&qSt('g2t_bty1').st==='done'`),'선택 결과와 현상금 완료가 저장 상태에 남는다');
run('save()');ok(/g2t_esc1/.test(JSON.stringify([...storage.values()].join(''))),'2탄 저장에 의뢰 진행이 들어간다');
run(`S.state='play';loadMap('g2f_canal',null);for(let i=0;i<60*3;i++){while(__tq.length)__tq.shift()();step(1/60);}drawCh4HUD();renderWorld();`);ok(true,'2탄 그리기·진행 오류 없음');
/* ── 1탄 ── */
const one=load('index.html');
one(`globalThis.__adv=function(){let n=0;while(n++<400){if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){let i=T.choices.findIndex(c=>c.label==='수락'||c.label==='보상 받기');chooseTalk(i>=0?i:0);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}
  if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}if(S.state==='chend'){endCard(true);continue;}break;}};
globalThis.__tick=function(n){for(let i=0;i<n;i++){while(__tq.length)__tq.shift()();step(1/60);for(const k in pressed)pressed[k]=false;__adv();}};`);
one(`S.state='play';chs('p3c12').done=true;S.lv=10;loadMap('town',null)`);
const ids1=JSON.parse(one(`JSON.stringify(Object.keys(QUESTS).filter(k=>/^qt_/.test(k)&&!/^qt_(mrk|noh|res|rsh|chn)/.test(k)))`));
ok(ids1.length>=24&&one(`MAPS.town.npcs.some(n=>n.id==='qclerk')`),'1탄 의뢰 게시판 서기가 루센 마을에 있고 의뢰 '+ids1.length+'건');
one(`npcTalk('qclerk')`);ok(one(`S.state==='talk'`),'1탄 서기에게 말 걸면 의뢰가 뜬다');one('__adv()');
suite(one,ids1,'1탄');
one(`S.state='play';loadMap('hb30_2',null);for(let i=0;i<60*3;i++){while(__tq.length)__tq.shift()();step(1/60);}drawCh4HUD();renderWorld();`);ok(true,'1탄 그리기·진행 오류 없음');
/* 산출물 분리 */
const js1=fs.readFileSync('index.html','utf8'),js2=fs.readFileSync('geonnen/index.html','utf8');
ok(!/g2t_|g2qclerk/.test(js1)&&!/qt_esc1|qclerk'/.test(js2.replace(/g2qclerk/g,'')),'1탄 산출물엔 2탄 의뢰가, 2탄 산출물엔 1탄 의뢰가 없다');
console.log('PASS: quest types');
