/* 1탄 · 각성 궁극기 18종 맞춤 효과음 (p9zzzz2_ult_sound): 연출 뜰 때만 · 공용 스킬음 대신 · 박자 · 2탄 빌드엔 없음 */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const storage=new Map();
const mkLS=()=>({getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(String(k),String(v)),removeItem:k=>storage.delete(String(k)),clear:()=>storage.clear()});
function load(file){const noop=()=>{};const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const c={console:{log:noop,warn:noop,error:console.error},document,Image:class{},localStorage:mkLS(),performance:{now:()=>0},requestAnimationFrame:noop,__tq:[],setTimeout:f=>{c.__tq.push(f);return 0;},setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);return x=>vm.runInContext(x,c);}
const sun2=fs.readFileSync('geonnen/index.html','utf8');
assert.ok(!sun2.includes('ULT_SND'),'2탄 빌드에 1탄 궁극기 효과음이 들어가면 안 됨');
const T=load('index.html');const out=[];const ok=(n,c,i)=>{assert.ok(c,n+' · '+(i||''));out.push('✓ '+n+(i?' ('+i+')':''));};
T(`newGame();S.state='play';S.talk=null;S.lv=200;S.awpv={seon:3,bran:3};for(const w of ['seon','bran']){awSt()[w]={1:'done',2:'done',3:'done'};calc(C[w]);}
  globalThis.__rec=[];GameAudio.playRecipe=(k,r)=>{__rec.push({k,r});};`);
const ids=JSON.parse(T('JSON.stringify(ULT_FX_IDS)'));ok('궁극기 18종',ids.length===18);
const res=[],bad=[];
for(const id of ids){const who=/^b/.test(id)?'bran':'seon';const r=JSON.parse(T(`JSON.stringify((()=>{P.cur='${who}';const ch=A();for(const e of enemies)e.gone=true;enemies.length=0;
  for(let i=0;i<4;i++){const e=mkMob(Object.keys(MOBS)[0],Math.round(P.x/TS)+3+i*2,Math.round((P.y+P.h)/TS)-1,null);e.hpMax=e.hp=1e9;enemies.push(e);}
  ch.sk['${id}']=5;ch.keys.A='${id}';ch.cd['${id}']=0;ch.L=1e6;ch.D=0;ch.out=0;ch.hp=ch.st.hpMax;vfx.length=0;__tq.length=0;__rec.length=0;useSkill('A');
  const fx=vfx.some(v=>v.k==='ufx'),now=__rec.filter(o=>o.k==='ult1_${id}').length,gen=__rec.filter(o=>o.k==='sk_${id}').length;
  for(let i=0;i<60*9;i++){while(__tq.length)__tq.shift()();ch.hp=ch.st.hpMax;step(1/60);}
  const mine=__rec.filter(o=>o.k.startsWith('ult1_${id}'));const badv=mine.some(o=>o.r.some(n=>!(n[0]>0&&n[1]>0&&n[2]>0&&n[4]>0&&n[4]<=0.2)));
  return {fx,now,gen,n:mine.length,badv,max:Math.max(0,...mine.map(o=>o.r.length))};})())`));
  if(!r.fx||!r.now||r.gen||r.badv||r.max>44)bad.push(id+JSON.stringify(r));res.push(id+':'+r.n);}
ok('18종 모두 연출과 함께 맞춤 소리 · 공용 스킬음 없음 · 값 정상 · 한 번에 목소리 44 이하',!bad.length,bad.join(' | ')||res.join(' '));
const ag=JSON.parse(T(`JSON.stringify(ULT_SND.cue.again().map(e=>e[0]))`));ok('또 와 · 6초에 해가 뜨는 소리',ag.includes(6));
const fu=JSON.parse(T(`JSON.stringify(ULT_SND.cue.furnace().map(e=>e[0]))`));ok('용광로 · 0.5초마다 6초까지',fu.filter(t=>t>0).length===11,fu.join(','));
const nm=JSON.parse(T(`JSON.stringify(ULT_SND.cue.names().map(e=>+e[0].toFixed(1)))`));ok('세 사람의 이름 · 0.8초마다 부르고 8초에 함께',nm.includes(8)&&nm.filter(t=>t>0&&t<8).length===9&&nm.filter(t=>t===8).length===1,nm.join(','));
T(`{P.cur='seon';const ch=A();ch.sk.s1_lens=5;ch.keys.A='s1_lens';ch.cd.s1_lens=0;ch.L=1e6;__rec.length=0;useSkill('A');}`);
ok('궁극기 아닌 스킬은 그대로 공용 스킬음',T("__rec.filter(o=>o.k==='sk_s1_lens').length")===1&&T("__rec.filter(o=>o.k.startsWith('ult1_')).length")===0);
console.log(out.join('\n'));console.log('test-ult-sound OK');
