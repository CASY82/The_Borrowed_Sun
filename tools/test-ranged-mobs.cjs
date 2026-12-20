/* 원거리·마법 몬스터 검사: node tools/test-ranged-mobs.cjs */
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
const STY=['arrow','orb','volley','wave','boom','beam','rune','spark'];
/* 한 판 사격 시험: 몹 하나만 두고 대상 위치를 바꿔 가며 쏘는지 본다 */
const DUEL=`globalThis.__duel=function(fam,dy,dist){if(!MAPS.rgtest){const m=mkMap('rgtest','시험장',80,20,'field');solid(m,0,0,0,19);solid(m,79,0,79,19);solid(m,1,18,78,19);m.start={c:40,r:17};MAPS.rgtest=m;}
  const kind=Object.keys(MOBS).find(k=>MOBS[k].rg===fam);loadMap('rgtest',null);S.state='play';S.win=null;S.fade=0;S.fadeTo=null;P.inv=0;P.dashT=0;const ch=A();ch.down=false;calc(ch);ch.hp=ch.st.hpMax;
  try{if(typeof mates!=='undefined')for(const m of mates){m.x=2*TS;m.y=17*TS-m.h;if(globalThis.__matesDown)m.down=true;}}catch(_){}
  const ex=mkMob(kind,10,17,null);enemies=[ex];rgShots=[];ex.face=1;ex.cd=0;ex.hp=ex.hpMax=1e9;
  let cast=0,kinds=new Set(),dmg=0;
  for(let i=0;i<60*4;i++){P.x=ex.x+ex.w/2+dist-P.w/2;P.y=18*TS-P.h-dy;P.vx=P.vy=0;P.inv=0;ex.x=10*TS;ex.hp=1e9;ch.down=false;ch.hp=ch.st.hpMax;const h0=ch.hp;
    if(ex.state==='cast')cast++;for(const s of rgShots)kinds.add(s.k);
    while(__tq.length)__tq.shift()();step(1/60);for(const k in pressed)pressed[k]=false;if(S.state!=='play')S.state='play';dmg+=Math.max(0,h0-ch.hp);}
  return JSON.stringify({cast,kinds:[...kinds],dmg});};`;
/* ── 1탄 ── */
const one=load('index.html');
one(`globalThis.__tick=function(){};`+DUEL);
const R1=JSON.parse(one(`JSON.stringify((()=>{const maps=[];for(const id in MAPS){rgPopulate(id);const add=(MAPS[id].spawns||[]).filter(s=>MOBS[s.mob]&&MOBS[s.mob].rg);if(add.length)maps.push([id,add.length,[...new Set(add.map(s=>MOBS[s.mob].rg))].join('+'),Math.min(...add.map(s=>MOBS[s.mob].lv))]);}
  const ids=Object.keys(MOBS).filter(k=>MOBS[k].rg);const fam=[...new Set(ids.map(k=>MOBS[k].rg))];const story=maps.filter(m=>bzStory(m[0])||MAPS[m[0]].safe||MAPS[m[0]].tower);
  const early=ids.filter(k=>MOBS[k].lv<RG_FAM[MOBS[k].rg].lv-30);
  const err=[];for(const k of ids){const e=mkMob(k,10,10,null);for(const st of ['walk','cast','bound']){e.state=st;e.t=.2;e.tele0=.5;e.vx=st==='walk'?40:0;e.aimX=200;try{drawMob(e,{x:0,y:0});if(st==='cast')rgDrawTele(e,{x:0,y:0});}catch(x){err.push(k+':'+x.message);}}}
  const regs=new Set(ids.map(k=>MOBS[k].rgReg));return {maps,n:ids.length,fam,story:story.length,err,regs:[...regs],names:new Set(ids.map(k=>MOBS[k].name)).size,early:early.length};})())`));
console.log('  1탄 배치 예:',R1.maps.slice(0,8).map(m=>m.join(' ')).join(' / '));
ok(R1.fam.length===8,'1탄 원거리·마법 갈래 8종 모두 나온다: '+R1.fam.join(','));
ok(R1.maps.length>=40,'1탄 사냥터 '+R1.maps.length+'곳에 배치, 새 몬스터 '+R1.n+'종(이름 '+R1.names+'가지, 지역 색 '+R1.regs.length+'가지)');
ok(R1.story===0,'이야기 장·마을·탑 맵에는 넣지 않음');
ok(R1.err.length===0,'모든 원거리 몹 그리기(걷기·기 모으기·묶임) 오류 없음 '+R1.err.slice(0,3));
ok(one(`MAPS.hill1?MAPS.hill1.spawns.every(s=>!MOBS[s.mob].rg):true`),'첫 언덕(Lv5 미만)은 그대로');
/* 그리기: 탄 8종 */
one(`for(const k of ['arrow','bolt','orb','wave','boom','beam','spark','rune'])rgDrawShot({k,x:100,y:100,vx:100,t:.05,life:.2,col:'#fff',len:80,dir:1,seed:1},{x:0,y:0})`);ok(true,'탄 8종 그리기 오류 없음');
/* 사격 규칙 */
one(`S.lv=200;S.state='play';`);
const famMap=JSON.parse(one(`JSON.stringify((()=>{const o={};for(const id in MAPS){const m=MAPS[id];if(!m.rgDone)continue;for(const s of m.spawns){const d=MOBS[s.mob];if(d&&d.rg&&!o[d.rg])o[d.rg]=id;}}return o;})())`));
for(const fam of Object.keys(famMap)){
  const sty=one(`RG_FAM['${fam}'].st`),rng=one(`RG_FAM['${fam}'].rng`);
  const a=JSON.parse(one(`__duel('${fam}',0,${Math.round(rng*0.6)})`));
  const b=JSON.parse(one(`__duel('${fam}',48,${Math.round(rng*0.6)})`));
  const c=JSON.parse(one(`__duel('${fam}',0,${rng+60})`));
  ok(a.cast>0&&a.dmg>0,`${fam}(${sty}) 같은 줄·사거리 안 → 기 모으고 쏴서 맞힘 (피해 ${a.dmg}, 탄 ${a.kinds.join('/')})`);
  ok(b.cast===0&&b.dmg===0,`${fam} 대상이 위 칸(48px 위)에 있으면 쏘지 않음`);
  ok(c.cast===0&&c.dmg===0,`${fam} 사거리(${rng}px) 밖이면 쏘지 않음`);}
/* 서리 느려짐·불씨 화상 */
one(`P.rgSlowT=0;P.rgBurn=null;rgApply({st:'slow',dmg:100});rgApply({st:'burn',dmg:100})`);ok(one('P.rgSlowT>0&&!!P.rgBurn'),'서리 = 느려짐, 불씨 = 화상 상태가 걸린다');
/* ── 2탄 ── */
let run=load('geonnen/index.html');
run(`globalThis.__adv=function(){let n=0;while(n++<400){if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){let i=T.choices.findIndex(c=>c.label==='수락'||c.label==='보상 받기');chooseTalk(i>=0?i:0);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}
  if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}if(S.state==='chend'){endCard(true);continue;}break;}};`+DUEL);
run('g2NewGame()');run('__adv()');
const R2=JSON.parse(run(`JSON.stringify((()=>{const maps=[];for(const id in MAPS){rgPopulate(id);const add=(MAPS[id].spawns||[]).filter(s=>MOBS[s.mob]&&MOBS[s.mob].rg);if(add.length)maps.push([id,add.length,[...new Set(add.map(s=>MOBS[s.mob].rg))].join('+'),Math.min(...add.map(s=>MOBS[s.mob].lv))]);}
  const ids=Object.keys(MOBS).filter(k=>MOBS[k].rg&&maps.some(m=>MAPS[m[0]].spawns.some(s=>s.mob===k)));const bad=maps.filter(m=>!rgG2Field(m[0]));
  const n1=Object.values(RG_FAM).map(f=>f.n1);const same=ids.filter(k=>n1.some(n=>MOBS[k].name.endsWith(n)));
  return {maps,fam:[...new Set(ids.map(k=>MOBS[k].rg))],bad:bad.length,same:same.length,names:[...new Set(ids.map(k=>MOBS[k].name))].slice(0,6)};})())`));
console.log('  2탄 배치:',R2.maps.map(m=>m.join(' ')).join(' / '));
ok(R2.maps.length>=15&&R2.bad===0,'2탄 사냥터 '+R2.maps.length+'곳에만 배치(이야기 맵 제외)');
ok(R2.fam.length>=6,'2탄 원거리 갈래 '+R2.fam.length+'종: '+R2.fam.join(','));
ok(R2.same===0,'2탄 이름은 1탄과 다르다: '+R2.names.join(', '));
/* 2탄: 동료도 맞을 수 있고 진행 오류가 없다 */
const f2=R2.maps.find(m=>m[2].includes('archer')||m[2].includes('inkmage'));
run(`S.g2.combatT=0;S.state='play'`);
const fam2=f2[2].split('+')[0],rng2=run(`RG_FAM['${fam2}'].rng`);
run('globalThis.__matesDown=true');const d2=JSON.parse(run(`__duel('${fam2}',0,${Math.round(rng2*0.6)})`));run('globalThis.__matesDown=false;for(const m of mates){m.down=false;m.hp=m.hpMax||m.hp;}');
ok(d2.cast>0&&d2.dmg>0,`2탄 ${fam2} 같은 줄이면 쏴서 새벽을 맞힘 (탄 ${d2.kinds.join('/')}, 피해 ${d2.dmg})`);
const mh=run(`(()=>{const m=mates.find(m=>!m.down);if(!m)return -1;m.inv=0;const h=m.hp;const e=mkMob(Object.keys(MOBS).find(k=>MOBS[k].rg==='${fam2}'),10,17,null);rgShots=[{k:'arrow',src:e,x:m.x+m.w/2,y:m.y+m.h/2,vx:0,life:.1,hit:new Set(),t:0,wait:0,dmg:50,col:'#fff'}];rgStep(1/60);return h-m.hp;})()`);
ok(mh>0,'2탄 동료도 원거리 탄에 맞는다 (피해 '+mh+')');
run(`loadMap('${f2[0]}',null);S.state='play';for(let i=0;i<60*8;i++){while(__tq.length)__tq.shift()();step(1/60);for(const k in pressed)pressed[k]=false;__adv();if(S.state!=='play')S.state='play';}`);ok(true,'2탄 사냥터 8초 진행 오류 없음');
console.log('test-ranged-mobs OK');
