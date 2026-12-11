/* 2탄 플레이어·NPC·배경·아이템 이미지 경로 검증 (몬스터 제외). */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
let drawCalls=[];const noop=()=>{};
function load(){const ctx=new Proxy({drawImage:(...args)=>drawCalls.push(args),measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const c={console:{log:noop,warn:noop,error:console.error},document,Image:class{constructor(){this.naturalWidth=1248;this.naturalHeight=1248;this.width=1248;this.height=1248;}},localStorage:{getItem:()=>null,setItem:noop,removeItem:noop,clear:noop},performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:noop,setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync('geonnen/index.html','utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);return q=>vm.runInContext(q,c);}
const run=load();run('g2NewGame()');
const npcs=JSON.parse(run("JSON.stringify([...new Set(Object.values(MAPS).filter(m=>/^g[123]c|^g2f_/.test(m.id)).flatMap(m=>(m.npcs||[]).map(n=>n.id)))])"));
const missing=npcs.filter(id=>!run(`GameArt.has(${JSON.stringify(id)})`));assert.deepEqual(missing,[],'2탄 배치 NPC 이미지 누락');
assert.ok(run("Object.values(MAPS).filter(m=>/^g[123]c|^g2f_/.test(m.id)).every(m=>GameArt.hasBackground(m.theme))"),'2탄 맵 배경 누락');
const propKinds=JSON.parse(run("JSON.stringify([...new Set(Object.values(MAPS).filter(m=>/^g[123]c|^g2f_/.test(m.id)).flatMap(m=>(m.props||[]).map(p=>p[1])))])"));
assert.deepEqual(propKinds.filter(k=>!(k in run('SceneryArt.kinds'))),[],'2탄 맵 구조물 이미지 누락');
assert.equal(run('G2Visual.materials.length'),15);assert.equal(run('G2Visual.potions.length'),8);
drawCalls=[];run("GameArt.draw({save(){},restore(){},translate(){},scale(){},drawImage(...a){globalThis.__sprite=a;}},'seon',0,0,'idle0',0,1,38)");const idle=run('__sprite.slice(1,3).join(\",\")');
run("GameArt.draw({save(){},restore(){},translate(){},scale(){},drawImage(...a){globalThis.__sprite=a;}},'seon',0,0,'run0',0,1,38)");const walk=run('__sprite.slice(1,3).join(\",\")');
run("GameArt.draw({save(){},restore(){},translate(){},scale(){},drawImage(...a){globalThis.__sprite=a;}},'seon',0,0,'a1w',0,1,38)");const attack=run('__sprite.slice(1,3).join(\",\")');
assert.notEqual(idle,walk);assert.notEqual(walk,attack);assert.equal(run('__sprite[0].src'),'../assets/dawn-player-sprites-v2.png');
const missingItems=JSON.parse(run("JSON.stringify(Object.keys(ITEMS).filter(id=>/^g2/.test(id)))")).filter(id=>{drawCalls=[];run(`icon(${JSON.stringify(id)})`);return !drawCalls.some(a=>/^..\/assets\/g2-/.test(a[0]?.src||''));});assert.deepEqual(missingItems,[],'2탄 전용 아이템 이미지 누락');
for(const id of ['pori','serafin','g2rec15','goram','kkotdam','dawn','tesa']){
  drawCalls=[];run(`GameArt.draw({save(){},restore(){},translate(){},scale(){},drawImage(...a){globalThis.__npc=a;}},${JSON.stringify(id)},0,0,'idle',0,1,38)`);
  assert.ok(/g2-npc-[ab]-v1|dawn-player-sprites-v2|g2-tesa-v1/.test(run('__npc[0].src')),id+' NPC 셀');}
run("S.g2.pov='tesa';GameArt.draw({save(){},restore(){},translate(){},scale(){},drawImage(...a){globalThis.__npc=a;}},'seon',0,0,'idle',0,1,38)");
assert.equal(run('__npc[0].src'),'../assets/g2-tesa-v1.png','테사 시점에서는 새벽 대신 테사가 보인다');
console.log(`PASS: 2탄 NPC ${npcs.length}종, 맵 배경, 새벽 3동작, 신규 장비·재료·물약 이미지`);
