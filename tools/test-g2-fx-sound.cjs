/* 2탄 · 새벽 스킬 연출 효과음 73종 (q26_g2_fx_sound): 연출마다 소리 · 공용 스킬음 대신 · 박자 맞춤 · 1탄 빌드엔 없음 */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const storage=new Map();
const mkLS=()=>({getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(String(k),String(v)),removeItem:k=>storage.delete(String(k)),clear:()=>storage.clear()});
function load(file){const noop=()=>{};const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const c={console:{log:noop,warn:noop,error:console.error},document,Image:class{},localStorage:mkLS(),performance:{now:()=>0},requestAnimationFrame:noop,__tq:[],setTimeout:f=>{c.__tq.push(f);return 0;},setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);return x=>vm.runInContext(x,c);}
const sun1=fs.readFileSync('index.html','utf8');
assert.ok(!sun1.includes('G2_FX_SND'),'1탄 빌드에 2탄 효과음이 들어가면 안 됨');
storage.set('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));
storage.set('borrowed-sun-maple-1',JSON.stringify({map:'town',lv:40,clear:true,chs:{p3c12:{done:true}}}));
const T=load('geonnen/index.html');const out=[];const ok=(n,c,i)=>{assert.ok(c,n+' · '+(i||''));out.push('✓ '+n+(i?' ('+i+')':''));};
T('g2NewGame()');
T(`for(const id of G2_CH){const st=chs(id);st.done=true;for(const b of g2ChDef(id).beats)st.b[b.id]=1;}g2Join('tesa',{cap:3});g2Join('ina');g2Join('goram');S.g2.party=['miru','tesa','ina'];
  S.state='play';S.talk=null;S.lv=250;awSt().seon={1:'done',2:'done',3:'done'};calc(C.seon);loadMap('g2f_dock',null);P.x=60*TS;P.y=23*TS-P.h;P.face=1;S.g2.pov='dawn';S.g2.combatT=0;
  globalThis.__rec=[];globalThis.__pl=[];GameAudio.playRecipe=(k,r,g)=>{__rec.push({k,r});};/* 공용 스킬음은 p9zd 가 playRecipe('sk_'+id) 로 낸다 → 그 기록으로 확인 */`);
const ids=JSON.parse(T('JSON.stringify(Array.from(G2_FX_SND.ids))'));
ok('효과음 대상 73종 (궁극 12 · 기본 10 · 각성 51)',ids.length===73);
const bad=[];let cnt=0;
for(const id of ids){const r=JSON.parse(T(`JSON.stringify((()=>{for(const e of enemies)e.gone=true;enemies.length=0;for(let i=0;i<5;i++){const e=mkMob('g_icedrop',Math.round(P.x/TS)+3+i*2,22,null);e.hpMax=e.hp=1e9;e.mak=0;enemies.push(e);}
  mates.forEach((m,i)=>{m.down=false;m.hp=m.hpMax;m.x=P.x-30-i*30;m.y=P.y;m.stage=1;});S.g2.sel=1;S.g2.knots=3;S.g2.fade=0;S.g2.againT=0;S.g2.dmLampT=S.g2.dmRopeT=S.g2.dmSpringT=0;
  const ch=C.seon;ch.sk['${id}']=5;ch.keys.A='${id}';ch.cd['${id}']=0;ch.L=1e6;ch.hp=ch.st.hpMax;vfx.length=0;__tq.length=0;__rec.length=0;useSkill('A');
  const now=__rec.length,notes=__rec.reduce((a,o)=>a+o.r.length,0);for(let i=0;i<60*14;i++){while(__tq.length)__tq.shift()();ch.hp=ch.st.hpMax;step(1/60);}
  const all=__rec.filter(o=>o.k.startsWith('g2s_${id}'));const bad=all.some(o=>o.r.some(n=>!(n[0]>0&&n[1]>0&&n[2]>0&&n[4]>0&&n[4]<=0.2&&(n[3]==='noise'||['sine','triangle','square','sawtooth'].includes(n[3])))));
  return {now,n:all.length,notes:all.reduce((a,o)=>a+o.r.length,0),bad,maxNow:Math.max(0,...__rec.filter(o=>o.k==='g2s_${id}').map(o=>o.r.length))};})())`));
  if(!r.now||r.bad)bad.push(id+JSON.stringify(r));if(r.maxNow>40)bad.push(id+' 한 번에 너무 많음 '+r.maxNow);cnt++;}
ok('73종 모두 시전 때 소리 · 레시피 값 정상 · 한 번에 목소리 40 이하',!bad.length,bad.join(' | '));
/* 박자: 타오르는 원 0.5초 틱 · 봄이 오면은 끝날 때 */
const ring=JSON.parse(T(`JSON.stringify(G2_FX_SND.cueOf({k:'ufx2',fx:'ring',T:5.3}).map(e=>+e[0].toFixed(2)))`));
ok('타오르는 원 · 0.5초마다 틱 (피해 박자)',ring.filter(t=>t>=0.5&&t<5.2&&Math.abs(t*2-Math.round(t*2))<1e-6).length>=9,ring.join(','));
const bl=JSON.parse(T(`JSON.stringify(G2_FX_SND.cueOf({k:'ufx2',fx:'bloom',T:11.8}).map(e=>+e[0].toFixed(2)))`));
ok('봄이 오면 · 끝나는 순간 폭발음',bl.includes(11),bl.slice(-3).join(','));
/* 공용 스킬음 대신 */
T(`{const ch=C.seon;ch.sk.d1b0_core=5;ch.keys.A='d1b0_core';ch.cd.d1b0_core=0;ch.L=1e6;__rec.length=0;useSkill('A');}`);
ok('고유 효과음이 있는 스킬엔 공용 스킬음 안 남 · 고유음은 남',T("__rec.filter(o=>o.k==='sk_d1b0_core').length")===0&&T("__rec.filter(o=>o.k==='g2s_d1b0_core').length")===1,T("__rec.map(o=>o.k).join()"));
T(`{const ch=C.seon;ch.keys.A='d1b0_core';ch.cd.d1b0_core=0;S.g2.pov='miru';__rec.length=0;useSkill('A');S.g2.pov='dawn';}`);
ok('동료 시점: 고유 효과음 없음',T("__rec.filter(o=>o.k.startsWith('g2s_')).length")===0);
console.log(out.join('\n'));console.log('test-g2-fx-sound OK');
