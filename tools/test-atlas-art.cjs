/* 지도 배경 이미지와 기존 마커·툴팁의 분리, 1탄/2탄 아르타 그림 공유 */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const draws=[];const noop=()=>{};
function load(file){draws.length=0;const ctx=new Proxy({drawImage:(...a)=>draws.push(a),measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const ls={getItem:()=>null,setItem:noop,removeItem:noop,clear:noop};const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const c={console:{log:noop,warn:noop,error:console.error},document,Image:class{},localStorage:ls,performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:noop,setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);return q=>vm.runInContext(q,c);}
let run=load('index.html');assert.equal(run('AtlasArt.arta.src'),'./assets/atlas-arta-v1.png');
run('AtlasArt.arta.naturalWidth=1860;AtlasArt.arta.naturalHeight=846;atStoryBase()');assert.ok(draws.some(a=>a[0].src==='./assets/atlas-arta-v1.png'));
run('AtlasArt.hunt.naturalWidth=1860;atHuntBase()');assert.ok(draws.some(a=>a[0].src==='./assets/atlas-hunt-v1.png'));
run('AtlasArt.arta.naturalWidth=0');assert.ok(run('atStoryBase()'),'이미지 실패 시 기존 지도');
run=load('geonnen/index.html');assert.equal(run('AtlasArt.arta.src'),'../assets/atlas-arta-v1.png');
run('AtlasArt.arta.naturalWidth=1860;AtlasArt.arta.naturalHeight=846;AtlasArt.expanded.naturalWidth=1859;g2AtBase()');
assert.ok(draws.some(a=>a[0].src==='../assets/atlas-expanded-v1.png'),'2탄 확장 배경');
assert.ok(draws.some(a=>a[0].src==='../assets/atlas-arta-v1.png'),'1탄 아르타 원본을 2탄에서 재사용');
const p=fs.readFileSync('src/p9zh_atlas_map.js','utf8'),q=fs.readFileSync('src/q14_atlas2.js','utf8');
assert.match(p,/hit\(X-r-4,Y-r-4/);assert.match(q,/hit\(X-r-4,Y-r-4/);assert.match(q,/g2AtHere\(\)/);
console.log('PASS: shared Arta image, hunting/expanded backgrounds, image fallback, live location and tooltip overlays');
