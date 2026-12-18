/* 2탄 · 새벽 각성 궁극기 고유 연출 12종 (q23_g2_ult_fx): 시전 성공 때만 뜸 · 오류 없이 그려짐 · 지속 시간 · 1탄 빌드엔 없음 */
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
assert.ok(!sun1.includes('G2_ULT_FX'),'1탄 빌드에 2탄 궁극기 연출이 들어가면 안 됨');
storage.set('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));
storage.set('borrowed-sun-maple-1',JSON.stringify({map:'town',lv:40,clear:true,chs:{p3c12:{done:true}}}));
const T=load('geonnen/index.html');const out=[];const ok=(n,c,i)=>{assert.ok(c,n+' · '+(i||''));out.push('✓ '+n+(i?' ('+i+')':''));};
T('g2NewGame()');
T(`for(const id of G2_CH){const st=chs(id);st.done=true;for(const b of g2ChDef(id).beats)st.b[b.id]=1;}g2Join('tesa',{cap:3});g2Join('ina');g2Join('goram');S.g2.party=['miru','tesa','ina'];
  S.state='play';S.talk=null;S.lv=250;awSt().seon={1:'done',2:'done',3:'done'};calc(C.seon);loadMap('g2f_dock',null);P.x=60*TS;P.y=23*TS-P.h;S.g2.pov='dawn';S.g2.combatT=0;`);
const ids=JSON.parse(T('JSON.stringify(G2_ULT_FX_IDS)'));
ok('궁극기 12종 (빌드 9 · 동료 3)',ids.length===12&&ids.filter(i=>/^d\db\d_ult$/.test(i)).length===9&&ids.filter(i=>/^dm\d_ult$/.test(i)).length===3);
ok('모든 id 가 실제 새벽 스킬',T(`G2_ULT_FX_IDS.every(id=>skDef(C.seon,id)&&skDef(C.seon,id).active)`));
ok('1탄 궁극기 연출은 2탄 빌드에 없음',T('typeof ULT_FX_IDS')==='undefined');
const spawned=[];
for(const id of ids){const r=JSON.parse(T(`JSON.stringify((()=>{for(const e of enemies)e.gone=true;enemies.length=0;for(let i=0;i<5;i++){const e=mkMob('g_icedrop',Math.round(P.x/TS)+2+i,22,null);e.hpMax=e.hp=1e7;e.mak=0;enemies.push(e);}
  for(const m of mates){m.down=false;m.hp=m.hpMax;m.x=P.x-30;m.y=P.y;m.stage=1;}S.g2.dmLampT=S.g2.dmRopeT=S.g2.dmSpringT=0;
  const ch=C.seon;ch.sk['${id}']=5;ch.keys.A='${id}';ch.cd['${id}']=0;ch.L=1e6;ch.out=0;vfx.length=0;useSkill('A');
  const v=vfx.find(o=>o.k==='ufx2');const n1=vfx.filter(o=>o.k==='ufx2').length;useSkill('A');const n2=vfx.filter(o=>o.k==='ufx2').length;
  return {fx:v&&v.fx,T:v&&v.T,tg:v&&v.tg.length,again:n2-n1,live:{lamps:S.g2.dmLampT,ropes:S.g2.dmRopeT,bloom:S.g2.dmSpringT}};})())`));
  assert.ok(r.fx,id+' 연출이 뜨지 않음');assert.equal(r.again,0,id+' 쿨타임 중 재시전에도 연출이 뜸');
  if(r.live[r.fx]!==undefined)assert.ok(Math.abs(r.T-(r.live[r.fx]+(r.fx==='bloom'?0.8:0.3)))<1e-6,id+' 지속 시간 '+r.T+' vs '+r.live[r.fx]);
  spawned.push(id+'→'+r.fx+' '+r.T.toFixed(1)+'s 적'+r.tg);}
ok('12종 모두 시전 때 연출 · 쿨타임 중엔 안 뜸',spawned.length===12,spawned.join(', '));
ok('동료 궁극기 연출 시간 = 실제 지속 시간',true);
/* 모든 연출을 0→끝까지 직접 그려 본다 (drawVFX 의 try 없이) */
const err=T(`(()=>{const cam={x:P.x-480,y:P.y-300};for(const k in G2_ULT_FX){const v={k:'ufx2',fx:k,t:0,T:k==='lamps'?6:k==='ropes'?8:k==='bloom'?10:6.4,x:P.x,y:P.y+P.h,face:1,seed:7,flags:{},tg:enemies.slice(0,5).map(e=>({e,x:e.x,y:e.y,gy:e.y+e.h}))};
  for(let el=0;el<=v.T;el+=1/30){v.t=v.T-el;try{G2_ULT_FX[k](v,el,el/v.T,cam);}catch(e){return k+' @'+el.toFixed(2)+' '+e.message;}}
  v.face=-1;v.tg=[];for(let el=0;el<=v.T;el+=0.25){try{G2_ULT_FX[k](v,el,el/v.T,cam);}catch(e){return k+' 적 없음 @'+el.toFixed(2)+' '+e.message;}}}return '';})()`);
ok('연출 12종 처음부터 끝까지 오류 없음 (적 있음·없음, 양쪽 방향)',!err,err);
T(`{const ch=C.seon;ch.keys.A='d1b0_ult';ch.cd.d1b0_ult=0;ch.L=1e6;vfx.length=0;S.g2.pov='miru';useSkill('A');globalThis.__n=vfx.filter(o=>o.k==='ufx2').length;S.g2.pov='dawn';}`);
ok('동료 시점일 땐 연출 없음',T('__n')===0);
T(`{vfx.length=0;const ch=C.seon;ch.cd.d1b0_ult=0;ch.L=1e6;useSkill('A');for(const e of enemies)e.gone=true;for(let i=0;i<60*6;i++){while(__tq.length)__tq.shift()();ch.hp=ch.st.hpMax;step(1/60);}}`);
ok('타오르는 원 연출은 끝나면 사라짐',T("vfx.filter(o=>o.k==='ufx2').length")===0);
console.log(out.join('\n'));console.log('test-g2-ult-fx OK');
