/* 2탄 · 새벽 각성 나머지 액티브 연출 51종 (q25_g2_aw_fx): 전부 덮음 · 서로 다름 · 시전 성공 때만 · 오류 없이 그려짐 · 1탄 빌드엔 없음 */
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
assert.ok(!sun1.includes('G2_AW_FX'),'1탄 빌드에 2탄 각성 스킬 연출이 들어가면 안 됨');
storage.set('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));
storage.set('borrowed-sun-maple-1',JSON.stringify({map:'town',lv:40,clear:true,chs:{p3c12:{done:true}}}));
const T=load('geonnen/index.html');const out=[];const ok=(n,c,i)=>{assert.ok(c,n+' · '+(i||''));out.push('✓ '+n+(i?' ('+i+')':''));};
T('g2NewGame()');
T(`for(const id of G2_CH){const st=chs(id);st.done=true;for(const b of g2ChDef(id).beats)st.b[b.id]=1;}g2Join('tesa',{cap:3});g2Join('ina');g2Join('goram');S.g2.party=['miru','tesa','ina'];
  S.state='play';S.talk=null;S.lv=250;awSt().seon={1:'done',2:'done',3:'done'};calc(C.seon);loadMap('g2f_dock',null);P.x=60*TS;P.y=23*TS-P.h;P.face=1;S.g2.pov='dawn';S.g2.combatT=0;`);
const ids=JSON.parse(T('JSON.stringify(G2_AW_FX_IDS)'));
const want=JSON.parse(T(`JSON.stringify(SKILLS.seon.filter(s=>/^aw[123]$/.test(s.tab)&&s.active&&!/_ult$/.test(s.id)).map(s=>s.id))`));
ok('각성 액티브(궁극기 빼고) 전부에 연출',want.length===51&&want.every(id=>ids.includes(id)),want.length+'종');
ok('궁극기는 이 파일이 맡지 않음 (q23)',!ids.some(id=>/_ult$/.test(id)));
/* 빌드 안에서 같은 그림이 겹치지 않음: 모양(빌드) × 판정 모양 × 연계기/창/실 구분 */
const sig=JSON.parse(T(`JSON.stringify(G2_AW_FX_IDS.map(id=>{const p=G2_AW_FX.plan(id),d=AWP[id]||{};return id+'|'+(p.kind==='shape'?p.th+'/'+p.f+'/'+(p.combo?'c':/_act2$/.test(id)?'s':'')+(d.pull?'p':''):id);}))`));
const seen=new Map();for(const x of sig){const [id,k]=x.split('|');if(seen.has(k))assert.fail('같은 연출: '+seen.get(k)+' = '+id);seen.set(k,id);}
ok('51종 모두 서로 다른 연출 조합',seen.size===51);
const res=[];let n=0;
for(const id of ids){const r=JSON.parse(T(`JSON.stringify((()=>{for(const e of enemies)e.gone=true;enemies.length=0;for(let i=0;i<5;i++){const e=mkMob('g_icedrop',Math.round(P.x/TS)+3+i*2,22,null);e.hpMax=e.hp=1e9;e.mak=0;enemies.push(e);}
  mates.forEach((m,i)=>{m.down=false;m.hp=m.hpMax;m.x=P.x-30-i*30;m.y=P.y;m.stage=1;});S.g2.sel=1;S.g2.fade=0;
  const ch=C.seon;ch.sk['${id}']=5;ch.keys.A='${id}';ch.cd['${id}']=0;ch.L=1e6;ch.hp=ch.st.hpMax;vfx.length=0;useSkill('A');
  const v=vfx.find(o=>o.k==='afx2');const n1=vfx.filter(o=>o.k==='afx2').length;useSkill('A');const n2=vfx.filter(o=>o.k==='afx2').length;
  return {ok:!!v,kind:v&&v.kind,T:v&&v.T,tg:v?v.tg.length:0,again:n2-n1,dur:(AWP['${id}']||{}).dur||0};})())`));
  assert.ok(r.ok,id+' 연출이 뜨지 않음');assert.equal(r.again,0,id+' 쿨타임 중 재시전에도 연출이 뜸');if(r.kind==='aura')assert.ok(Math.abs(r.T-(r.dur+0.3))<1e-6,id+' 방어 연출 = 지속 시간');n++;}
ok('51종 모두 시전 때 연출 · 쿨타임 중엔 안 뜸 · 방어는 지속 시간만큼',n===51);
T(`{const ch=C.seon;ch.keys.A='d1b0_core';ch.cd.d1b0_core=0;vfx.length=0;S.g2.pov='miru';useSkill('A');globalThis.__n=vfx.filter(o=>o.k==='afx2').length;S.g2.pov='dawn';}`);
ok('동료 시점일 땐 연출 없음',T('__n')===0);
T(`{const ch=C.seon;ch.sk.d1b0_ult=5;ch.keys.A='d1b0_ult';ch.cd.d1b0_ult=0;ch.L=1e6;vfx.length=0;useSkill('A');globalThis.__n=[vfx.filter(o=>o.k==='afx2').length,vfx.filter(o=>o.k==='ufx2').length];}`);
ok('궁극기를 쓰면 궁극기 연출만',T('__n.join()')==='0,1');
T(`{for(const e of enemies)e.gone=true;const ch=C.seon;globalThis.__sp=[];for(const id of ['give1','d1b0_core','d1b0_ult','d1d_in']){ch.sk[id]=5;ch.keys.A=id;ch.cd[id]=0;ch.L=1e6;vfx.length=0;useSkill('A');__sp.push(vfx.filter(o=>o.k==='spriteArt').length);}}`);
ok('고유 연출이 뜬 시전엔 1탄 공용 스프라이트 연출 없음 (기본·각성·궁극·방어)',T('__sp.join()')==='0,0,0,0',T('__sp.join()'));
const err=T(`(()=>{const cam={x:P.x-480,y:P.y-300};for(const id of G2_AW_FX_IDS){for(const face of [1,-1])for(const withT of [1,0]){P.face=face;const v=G2_AW_FX.spawn(id);vfx.length=0;if(!withT)v.tg=[];if(v.f==='rain'&&withT)v.hits=[.1,.5,1].map((t,i)=>({x:P.x+60+i*40,y:P.y+P.h,t}));
  for(let el=0;el<=v.T;el+=1/30){v.t=v.T-el;v.flags={};try{G2_AW_FX.draw(v,cam);}catch(e){return id+' @'+el.toFixed(2)+' '+e.message;}}}}P.face=1;return '';})()`);
ok('연출 51종 처음부터 끝까지 오류 없음 (양방향·적 있음/없음)',!err,err);
T(`{for(const e of enemies)e.gone=true;vfx.length=0;const ch=C.seon;ch.keys.A='d1b0_core';ch.cd.d1b0_core=0;ch.L=1e6;useSkill('A');for(let i=0;i<90;i++){while(__tq.length)__tq.shift()();ch.hp=ch.st.hpMax;step(1/60);}}`);
ok('연출은 끝나면 사라짐',T("vfx.filter(o=>o.k==='afx2').length")===0);
T(`{const cam={x:P.x-480,y:P.y-300},left=()=>vfx.filter(o=>o.k==='ring'||o.k==='ray'||o.k==='beam').length;for(const e of enemies)e.gone=true;enemies.length=0;for(let i=0;i<4;i++){const e=mkMob('g_icedrop',Math.round(P.x/TS)+3+i*2,22,null);e.hpMax=e.hp=1e9;e.mak=0;enemies.push(e);}
  globalThis.__h=[];const ch=C.seon;for(const id of ['d1b0_core','d1b0_act','d1b0_act2']){ch.sk[id]=5;ch.keys.A=id;ch.cd[id]=0;ch.L=1e6;vfx.length=0;useSkill('A');const own=skDef(ch,id),a=left();drawVFX(cam);__h.push(a>0&&left()===0?1:id+':'+a+'>'+left());}
  const v=G2_AW_FX.spawn('d2b1_act2');vfx.push({k:'ray',x:P.x+50,y:P.y+P.h,t:.35,T:.35});drawVFX(cam);__h.push(v.hits&&v.hits.length===1&&left()===0?1:'rain');
  vfx.length=0;vfx.push({k:'ring',col:'1,2,3',r0:1,r1:2,t:.3,T:.3},{k:'ray',x:P.x,y:P.y,t:.3,T:.3});drawVFX(cam);__h.push(left()===0&&vfx.filter(o=>o.k==='spx'&&(o.o==='ring'||o.o==='ray')).length===2?1:'keep');vfx.length=0;}`);
ok('1탄 공용 고리·기둥·빛살은 고유 연출 밑에서 빠지고, 비는 떨어진 자리를 모으며, 평소엔 원소 도트로 그림',T('__h.join()')==='1,1,1,1,1',T('__h.join()'));
console.log(out.join('\n'));console.log('test-g2-aw-fx OK');
