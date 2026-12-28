/* (머리: test-g2-content와 같은 틀) 2탄 콘텐츠 보강 검사 (2026-12-11): 다음 장 문턱 · 준비 퀘스트 35 · 곁이야기 12 · 기록원 의뢰 15 · 사냥터 주인 15 · 새 사냥터 G11~G15
   · 사냥 경험치 곡선 · 중간보스 12 · 저장/이어하기 · 펫 1탄↔2탄 공유
   node tools/test-g2-content.cjs */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const storage=new Map();
const mkLS=()=>({getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(String(k),String(v)),removeItem:k=>storage.delete(String(k)),clear:()=>storage.clear()});
function load(file){const noop=()=>{};const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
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
/* G16~G24: 재료 · 기록원(자리·그림 별칭) · 기록 의뢰 · 일일 주인 의뢰 · 사냥터 주인(60마리 뒤 등장, 쓰러뜨리면 재료·새벽 장비·의뢰 진행) */
const W=JSON.parse(run(`JSON.stringify(G2_WILDS.map(w=>w[0]))`));ok(W.length===9,'G16~G24 9곳');
const bad=[];
for(const id of W){const r=JSON.parse(run(`JSON.stringify((()=>{const id='${id}',o=[];const no='G'+MAPS[id].name.slice(1,3),rec='g2rec'+no.slice(1);
  const fm=G2_FMAT[id];if(!fm||!ITEMS[fm[0]])o.push('mat');if(!QUESTS['g2r_'+no]||QUESTS['g2r_'+no].npc!==rec)o.push('rec quest');if(!QUESTS['g2b_'+no])o.push('boss quest');
  const fb=G2_FBOSS[id];if(!fb||!MOBS[fb[0]]||!MOBS[fb[0]].midp)o.push('fboss def');
  for(const q in S.quests)if(/^g2[rb]_/.test(q))delete S.quests[q];S.lv=Math.max(70,MOBS[fb[0]].lv-10);S.state='play';S.win=null;S.bossActive=false;S.g2.combatT=0;loadMap(id,null);
  if(!visNPCs().some(n=>n.id===rec))o.push('rec not visible');if(npcQuestState(rec)?.mark!=='!')o.push('no ! on rec');
  const sp=M.spawns.map(s=>s.mob);if(sp.some(m=>!MOBS[m]))o.push('spawn mob');
  drops.length=0;S.g2.fk={};S.g2.fbT={};qAccept('g2b_'+no);
  for(let i=0;i<62;i++){const e=live().find(e=>!e.fboss)||(()=>{const x=mkMob(sp[0],20,22,null);enemies.push(x);return x;})();harvest(e,true);}
  if(!drops.some(d=>d.id===fm[0]))o.push('no mat drop');
  const b=enemies.find(e=>e.fboss&&!e.gone);if(!b){o.push('fboss not spawned');return o;}
  if(b.kind!==fb[0])o.push('wrong fboss '+b.kind);for(let i=0;i<120;i++){P.inv=9;updateMob(b,1/60);}if(!isFinite(b.x+b.y))o.push('fboss NaN');
  try{drawMob(b,S.cam);renderHUD();}catch(e){o.push('draw '+e.message);}
  const eq0=S.inv.equip.length,d0=drops.filter(d=>d.id===fm[0]).length;harvest(b,true);
  if(qProgress('g2b_'+no)<1)o.push('daily not progressed');if(drops.filter(d=>d.id===fm[0]).length<d0+4)o.push('no mat handful');if(S.inv.equip.length<eq0+1&&!(S.inv.mail||[]).length)o.push('no dawn gear');
  S.inv.etc[fm[0]]=20;qAccept('g2r_'+no);completeQuest('g2r_'+no);if(S.quests['g2r_'+no].st!=='done')o.push('rec quest not done');
  return o;})())`));if(r.length)bad.push(id+': '+r.join(', '));}
assert.deepEqual(bad,[]);ok(true,'G16~G24 모두: 재료 드롭 · 기록원 「!」 · 60마리 뒤 사냥터 주인 · 패턴 2초 이상 정상 · 쓰러뜨리면 재료 한 움큼·새벽 장비·일일 진행 · 기록 의뢰 완료');
console.log('PASS: G16~G24 사냥터 재료·기록원·사냥터 주인');
