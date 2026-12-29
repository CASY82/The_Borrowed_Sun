/* 2탄 몬스터 그림·새벽 장비·2탄 물약·상점 창 검사: node tools/test-g2-items-art.cjs */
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
const R=JSON.parse(run(`JSON.stringify((()=>{const used=new Set();for(const id in MAPS){if(!/^g/.test(id))continue;for(const s of (MAPS[id].spawns||[]))used.add(s.mob);}
  const all=Object.keys(MOBS).filter(k=>/^g_/.test(k));const F=k=>MOBS[k].g2b?'boss':g2Fam(k);/* 보스는 한 마리씩 전용 그림(q35) */const nofam=all.filter(k=>!F(k));const fams={};for(const k of all)fams[F(k)]=(fams[F(k)]||0)+1;
  let drawErr=[];for(const k of all){const e=mkMob(k,10,20,null);for(const st of ['walk','tele','bound']){e.state=st;e.flash=st==='tele'?0.1:0;try{drawMob(e,{x:0,y:0});}catch(err){drawErr.push(k+':'+err.message);}}}
  return {used:[...used].filter(k=>MOBS[k]&&/^g_/.test(k)).length,nofam,fams,drawErr};})())`));
ok(R.nofam.length===0,'2탄 몬스터 '+Object.values(R.fams).reduce((a,b)=>a+b,0)+'종 모두 전용 그림 갈래가 있다 '+JSON.stringify(R.fams));
ok(Object.keys(R.fams).length>=14,'전용 모양 '+Object.keys(R.fams).length+'갈래 (1탄 기본 틀 재사용 없음)');
ok(R.drawErr.length===0,'모든 2탄 몬스터 그리기 (걷기·준비·묶임) 오류 없음 '+R.drawErr.slice(0,3));
const G=JSON.parse(run(`JSON.stringify((()=>{const ids=Object.keys(ITEMS).filter(k=>/^g2_d[1-6]_/.test(k));const bad=ids.filter(k=>{const it=ITEMS[k];return it.type!=='equip'||it.who!=='seon'||!EQ_SLOTS.some(s=>s[0]===it.slot)||!Object.keys(it.stats||{}).length||!it.reqLv;});
  const dropMobs=Object.keys(MOBS).filter(k=>/^g_/.test(k)&&(MOBS[k].drops||[]).some(d=>/^g2_d/.test(d[0]))).length;
  const t6=ITEMS.g2_d6_weapon.stats.atk,t1=ITEMS.g2_d1_weapon.stats.atk;return {n:ids.length,bad,dropMobs,t1,t6,names:new Set(ids.map(k=>ITEMS[k].name)).size};})())`));
ok(G.n===30&&G.bad.length===0&&G.names===30,'새벽 장비 6단계 × 5부위 = 30종, 모두 새벽(who seon) 전용, 이름 겹침 없음');
ok(G.t6>G.t1,'단계가 오를수록 강해진다 (장갑 공격 '+G.t1+' → '+G.t6+')');
ok(G.dropMobs>=80,'2탄 몬스터 '+G.dropMobs+'종이 자기 레벨 단계의 새벽 장비를 떨어뜨린다');
run(`S.lv=12;const e=mkMob('g_inkdrop',20,22,null);C.seon.eq=C.seon.eq||{};addItem('g2_d2_hat',1)`);
const eq=run(`(()=>{const b=S.inv.equip;const i=b.findIndex(x=>(x.id||x)==='g2_d2_hat');if(i<0)return 'none';if(typeof equipItem==='function'){equipItem(i);}return C.seon.eq.hat?iid(C.seon.eq.hat):'?';})()`);
ok(eq==='g2_d2_hat','새벽이 레벨만 맞으면 새벽 장비를 입는다');
/* 물약 */
ok(run(`ITEMS.hp1.name`)==='등대 보리차'&&run(`ITEMS.mp4.name`)==='처음의 빛 한 줌'&&run('ITEMS.hp4.heal.hp')===2500,'2탄 물약 이름·빛깔 전용 (회복량은 그대로)');
const one=load('index.html');ok(one('ITEMS.hp1.name')==='붉은 약초 차'&&!one(`typeof G2_DGEAR`).includes('object'),'1탄 물약 이름·장비는 그대로');
/* 상점 */
run(`S.lv=42;S.coins=1e7;S.g2.rost=['ina','goram'];g2MateShop(5,'g2vend4')`);
const L=JSON.parse(run('JSON.stringify(S.shopList)'));ok(run('S.win')==='shop'&&L.some(i=>/^g2m_/.test(i))&&L.some(i=>/^g2_d[56]_/.test(i))&&L.includes('hp3'),'동료 장비 상인이 상점 창으로 열린다: 물약 + 새벽 장비 + 동료 장비 ('+L.length+'개)');
run(`buy('g2_d5_ring');buy('${L.find(i=>/^g2m_/.test(i))}');buy('hp3')`);
ok(run(`JSON.stringify(S.inv).includes('g2_d5_ring')`)&&run(`JSON.stringify(S.inv).includes('${L.find(i=>/^g2m_/.test(i))}')`),'상점 창에서 새벽 장비·동료 장비 구입');
run('drawWin()');ok(true,'상점 창 그리기 오류 없음');
/* 사냥터 주인 → 새벽 장비 1개 */
run(`S.lv=33;S.g2.combatT=0;g2AtGo('g2f_port');S.inv.equip=[];const b=mkMob('g_fb06',20,22,null);b.fboss=true;enemies.push(b);harvest(b,true)`);
ok(run(`S.inv.equip.some(x=>/^g2_d/.test(x.id||x))`),'사냥터 주인은 새벽 장비 1개를 꼭 남긴다');
const one2=fs.readFileSync('index.html','utf8');ok(!one2.includes('g2DrawMoth')&&!one2.includes('G2_DGEAR'),'1탄 산출물에는 들어가지 않는다');
console.log('test-g2-items-art OK');
