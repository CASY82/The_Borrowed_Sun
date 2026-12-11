/* 동물·원소 정령 몬스터 (1탄 Lv70~200 사냥터 + 2탄 G16~G24) 검사: node tools/test-beasts.cjs */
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
/* ── 1탄 ── */
const one=load('index.html');
const R1=JSON.parse(one(`JSON.stringify((()=>{const maps=[];for(const id in MAPS){const before=(MAPS[id].spawns||[]).length;bzPopulate(id);const sp=MAPS[id].spawns||[];const add=sp.filter(s=>MOBS[s.mob]&&MOBS[s.mob].bz);if(add.length)maps.push([id,before,add.length,[...new Set(add.map(s=>MOBS[s.mob].bz))].join('+'),Math.min(...add.map(s=>MOBS[s.mob].lv)),Math.max(...add.map(s=>MOBS[s.mob].lv))]);}
  const ids=Object.keys(MOBS).filter(k=>MOBS[k].bz);const fam=new Set(ids.map(k=>MOBS[k].bz));const an=[...fam].filter(f=>BZ_FAM[f].k==='a'),sp=[...fam].filter(f=>BZ_FAM[f].k==='s');
  const lvBad=ids.filter(k=>MOBS[k].lv<70||MOBS[k].lv>200);const story=maps.filter(m=>bzStory(m[0]));
  const err=[];for(const k of ids){const e=mkMob(k,10,10,null);for(const st of ['walk','tele','bound']){e.state=st;e.vx=st==='walk'?40:0;e.flash=st==='tele'?.1:0;try{drawMob(e,{x:0,y:0});}catch(x){err.push(k+':'+x.message);}}}
  const names=new Set(ids.map(k=>MOBS[k].name));
  return {maps,n:ids.length,an,sp,lvBad,story:story.length,err,names:names.size};})())`));
console.log('  1탄 배치 예:',R1.maps.slice(0,6).map(m=>m.join(' ')).join(' / '));
ok(R1.an.length>=10,'1탄 동물 갈래 '+R1.an.length+'종: '+R1.an.join(','));
ok(R1.sp.length>=10,'1탄 원소 정령 갈래 '+R1.sp.length+'종: '+R1.sp.join(','));
ok(R1.maps.length>=60,'1탄 Lv70~200 사냥터 '+R1.maps.length+'곳에 배치, 새 몬스터 '+R1.n+'종(이름 '+R1.names+'가지)');
ok(R1.lvBad.length===0&&R1.story===0,'새 몬스터는 모두 Lv70~200, 이야기 장 맵에는 넣지 않음');
ok(R1.err.length===0,'모든 동물·정령 그리기 (걷기·준비·묶임) 오류 없음 '+R1.err.slice(0,3));
one('S.state="play";chs("p3c12").done=true;S.lv=100');const live1=one(`(()=>{const id=Object.keys(MAPS).find(i=>/^hb100$/.test(i));loadMap(id,null);return enemies.filter(e=>e.d.bz&&!e.gone).length;})()`);
ok(live1>=4,'hb100(잉크 습지)에 들어가면 동물·정령 '+live1+'마리가 나온다');
one(`(()=>{const e=enemies.find(e=>e.d.bz);harvest(e,true);for(let i=0;i<60*20;i++){respawnTick(1/60);}})()`);ok(one(`enemies.filter(e=>e.d.bz&&!e.gone).length`)>=live1,'잡으면 다시 살아난다');
ok(one(`MAPS.p3c9tower.spawns.every(s=>!MOBS[s.mob].bz)`)&&one(`MAPS.hill1.spawns.every(s=>!MOBS[s.mob].bz)`),'Lv70 미만 사냥터·이야기 맵은 그대로');
/* ── 2탄 ── */
run('g2NewGame()');run('__adv()');
const R2=JSON.parse(run(`JSON.stringify((()=>{const out=[];for(const w of G2_WILDS){const m=MAPS[w[0]];const ks=[...new Set(m.spawns.map(s=>s.mob))];out.push([w[0],ks.map(k=>MOBS[k].bz).join('+'),g2FieldLv(w[0]).join('~')]);}
  const ids=Object.keys(MOBS).filter(k=>MOBS[k].bz&&G2_WILDS.some(w=>MAPS[w[0]].spawns.some(s=>s.mob===k)));const fam=new Set(ids.map(k=>MOBS[k].bz));
  return {out,an:[...fam].filter(f=>BZ_FAM[f].k==='a'),sp:[...fam].filter(f=>BZ_FAM[f].k==='s'),lv:ids.map(k=>MOBS[k].lv)};})())`));
console.log('  2탄:',R2.out.map(x=>x.join(' ')).join(' / '));
ok(R2.out.length===9&&Math.min(...R2.lv)>=70&&Math.max(...R2.lv)<=200,'2탄 이야기 뒤 사냥터 G16~G24 9곳, 몬스터 Lv'+Math.min(...R2.lv)+'~'+Math.max(...R2.lv));
ok(R2.an.length>=10&&R2.sp.length>=8,'2탄 동물 '+R2.an.length+'종 · 정령 '+R2.sp.length+'종');
ok(!run(`g2FieldOpen('g2f_w16')`),'이야기 중(Lv낮음)에는 닫혀 있다');
run(`S.lv=72;S.g2.combatT=0;for(const e of enemies)e.gone=true;g2AtGo('g2f_w16')`);ok(run('M.id')==='g2f_w16'&&run(`enemies.filter(e=>e.d.bz).length`)>=10,'Lv65 이상이면 지도에서 바로 이동, 동물·정령이 나온다');
run('S.state="play";for(let i=0;i<60*5;i++){while(__tq.length)__tq.shift()();step(1/60);}');ok(true,'2탄 새 사냥터 5초 진행 오류 없음');
run('drawAtlas()');ok(true,'지도 사냥터 탭 그리기');
console.log('test-beasts OK');
