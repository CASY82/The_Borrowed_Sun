/* 2탄 · 새벽 기본 스킬 고유 연출 17종 (q24_g2_skill_fx): 시전 성공 때만 뜸 · 대상 붙잡기 · 오류 없이 그려짐 · 1탄 빌드엔 없음 */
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
assert.ok(!sun1.includes('G2_SKILL_FX'),'1탄 빌드에 2탄 기본 스킬 연출이 들어가면 안 됨');
storage.set('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));
storage.set('borrowed-sun-maple-1',JSON.stringify({map:'town',lv:40,clear:true,chs:{p3c12:{done:true}}}));
const T=load('geonnen/index.html');const out=[];const ok=(n,c,i)=>{assert.ok(c,n+' · '+(i||''));out.push('✓ '+n+(i?' ('+i+')':''));};
T('g2NewGame()');
T(`for(const id of G2_CH){const st=chs(id);st.done=true;for(const b of g2ChDef(id).beats)st.b[b.id]=1;}g2Join('tesa',{cap:3});g2Join('ina');g2Join('goram');S.g2.party=['miru','tesa','ina'];
  S.state='play';S.talk=null;S.lv=60;calc(C.seon);loadMap('g2f_dock',null);P.x=60*TS;P.y=23*TS-P.h;P.face=1;S.g2.pov='dawn';S.g2.combatT=0;`);
const ids=JSON.parse(T('JSON.stringify(G2_SKILL_FX_IDS)'));
const acts=JSON.parse(T('JSON.stringify(DAWN_SKILLS.filter(s=>s.active&&!ROWS[s.tab]).map(s=>s.id))'));
ok('새벽 기본 액티브 스킬 전부에 연출',acts.length===17&&acts.every(id=>ids.includes(id))&&ids.length===acts.length,acts.join(','));
const res=[];
for(const id of ids){const r=JSON.parse(T(`JSON.stringify((()=>{for(const e of enemies)e.gone=true;enemies.length=0;for(let i=0;i<4;i++){const e=mkMob('g_icedrop',Math.round(P.x/TS)+3+i*2,22,null);e.hpMax=e.hp=1e7;e.mak=0;enemies.push(e);}
  mates.forEach((m,i)=>{m.down=false;m.hp=m.hpMax;m.x=P.x-30-i*30;m.y=P.y;m.stage=1;});S.g2.sel=1;S.g2.knots=3;S.g2.fade=0;S.g2.againT=0;
  const ch=C.seon;ch.sk['${id}']=5;ch.keys.A='${id}';ch.cd['${id}']=0;ch.L=1e6;vfx.length=0;proj.length=0;useSkill('A');
  const v=vfx.find(o=>o.k==='sfx2');const n1=vfx.filter(o=>o.k==='sfx2').length;useSkill('A');const n2=vfx.filter(o=>o.k==='sfx2').length;
  return {fx:v&&v.fx,T:v&&v.T,m:v&&v.m?v.m.id:null,sel:mates[1].id,got:v?v.got.length:0,tg:v?v.tg.length:0,again:n2-n1,aT:S.g2.againT,pr:!!(v&&v.pr),nT:ch.buf.noshade?ch.buf.noshade.t:0,inv:P.inv};})())`));
  assert.ok(r.fx,id+' 연출이 뜨지 않음');assert.equal(r.again,0,id+' 쿨타임 중 재시전에도 연출이 뜸');assert.equal(r.m,r.sel,id+' 고른 동료를 붙잡지 않음');
  if(r.fx==='chain')assert.equal(r.got,3,'건넴 줄 · 빛 받을 동료 3');if(r.fx==='pull')assert.equal(r.tg,3,'끌어오는 손 · 끌려온 적 셋');if(r.fx==='palm')assert.ok(r.pr,'첫빛 던지기 · 별이 투사체를 따라감');if(r.fx==='noshade')assert.ok(Math.abs(r.T-(r.nT+0.3))<1e-6,'그림자 없는 시간 지속 시간');if(r.fx==='fadeout')assert.ok(Math.abs(r.T-(r.inv+0.25))<1e-6,'엷어지기 무적 시간');if(r.fx==='thread')assert.ok(r.tg>0,'매듭 실 · 묶인 적');
  if(r.fx==='again')assert.ok(Math.abs(r.T-(r.aT+0.3))<1e-6,'또 와 지속 시간');res.push(id+'→'+r.fx+' '+r.T.toFixed(2)+'s');}
ok('17종 모두 시전 때 연출 · 쿨타임 중엔 안 뜸 · 고른 동료/끌린 적/묶인 적 붙잡음',res.length===17,res.join(', '));
T(`{const ch=C.seon;ch.keys.A='give1';ch.cd.give1=0;vfx.length=0;S.g2.sel=0;mates[0].down=true;useSkill('A');globalThis.__n=vfx.filter(o=>o.k==='sfx2').length;mates[0].down=false;}`);
ok('실패한 시전(꺼진 동료)엔 연출 없음',T('__n')===0);
T(`{const ch=C.seon;ch.keys.A='circle';ch.cd.circle=0;vfx.length=0;S.g2.pov='miru';useSkill('A');globalThis.__n=vfx.filter(o=>o.k==='sfx2').length;S.g2.pov='dawn';}`);
ok('동료 시점일 땐 연출 없음',T('__n')===0);
const err=T(`(()=>{const cam={x:P.x-480,y:P.y-300};for(const k in G2_SKILL_FX){for(const face of [1,-1])for(const withT of [1,0]){const v={k:'sfx2',fx:k,t:0,T:({again:10,sunrise:2.8,veil:12,noshade:10,refill:5.4})[k]||1.2,x:P.x,y:P.y+P.h,face,seed:7,flags:{},m:withT?mates[1]:mates[0],got:withT?mates.slice():[],tg:withT?enemies.slice(0,3):[]};
  for(let el=0;el<=v.T;el+=1/30){v.t=v.T-el;try{G2_SKILL_FX[k](v,el,el/v.T,cam);}catch(e){return k+' @'+el.toFixed(2)+' '+e.message;}}}
  const v={k:'sfx2',fx:k,t:1,T:1,x:P.x,y:P.y,face:1,seed:1,flags:{},m:null,got:[],tg:[]};try{G2_SKILL_FX[k](v,0.5,0.5,cam);}catch(e){return k+' 동료 없음 '+e.message;}}return '';})()`);
ok('연출 17종 처음부터 끝까지 오류 없음 (양방향·대상 있음/없음)',!err,err);
T(`{for(const e of enemies)e.gone=true;vfx.length=0;const ch=C.seon;ch.keys.A='push';ch.cd.push=0;ch.L=1e6;useSkill('A');for(let i=0;i<120;i++){while(__tq.length)__tq.shift()();ch.hp=ch.st.hpMax;step(1/60);}}`);
ok('빈손 치기 연출은 끝나면 사라짐',T("vfx.filter(o=>o.k==='sfx2').length")===0);
T(`{vfx.length=0;const ch=C.seon;ch.sk.veil=5;ch.keys.A='veil';ch.cd.veil=0;ch.L=1e6;S.g2.dshield=null;useSkill('A');const v=vfx.find(o=>o.k==='sfx2');for(let i=0;i<60;i++)step(1/60);globalThis.__v1=vfx.includes(v);S.g2.dshield=null;G2_SKILL_FX.veil(v,v.T-v.t,0,{x:0,y:0});for(let i=0;i<60;i++)step(1/60);globalThis.__v2=vfx.includes(v);}`);
ok('빛 껍질 연출은 껍질이 남아 있는 동안 · 깨지면 곧 사라짐',T('__v1')===true&&T('__v2')===false);
console.log(out.join('\n'));console.log('test-g2-skill-fx OK');
