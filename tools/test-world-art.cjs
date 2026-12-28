const fs=require('fs'),vm=require('vm');const images=[],calls=[],noop=()=>{};const ctx=new Proxy({drawImage:(...a)=>calls.push(a),measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop},querySelector:()=>el()});const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};const c={console,document,Image:class{constructor(){images.push(this);this.naturalWidth=0;}},localStorage:{getItem:()=>null,setItem:noop},performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:noop,setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync('index.html','utf8').split('<script>\n')[1].split('</script>')[0],c);

// Some preloaded images have no callback. Read dimensions in the source format.
function loadTestImage(im,data){
 const type=data.toString('ascii',12,16);
 let w,h;
 if(data.toString('ascii',1,4)==='PNG'){w=data.readUInt32BE(16);h=data.readUInt32BE(20);}
 else if(type==='VP8X'){w=data.readUIntLE(24,3)+1;h=data.readUIntLE(27,3)+1;}
 else if(type==='VP8 '){w=data.readUInt16LE(26)&16383;h=data.readUInt16LE(28)&16383;}
 else if(type==='VP8L'){const n=data.readUInt32LE(21);w=(n&16383)+1;h=((n>>>14)&16383)+1;}
 if(!(w>0&&h>0))throw Error('Unsupported image: '+im.src);
 im.width=im.naturalWidth=w;im.height=im.naturalHeight=h;im.complete=true;im.onload?.();
}
const assert=require('node:assert/strict');
const art=c.GameArt,entries=art.worldArt.entries;
assert.equal(art.hasBackground('orma'),false);
for(const im of images){const file=im.src.replace('./','').split('?')[0];assert.ok(fs.existsSync(file),file);const data=fs.readFileSync(file);loadTestImage(im,data);}
const maps=vm.runInContext('Object.values(MAPS)',c),themes=new Set(maps.map(m=>m.theme));
assert.equal(Object.keys(entries).length,72);assert.equal(new Set(Object.values(entries).map(e=>e.sheet+':'+e.cell)).size,72);
for(const m of maps){assert.ok(art.hasBackground(m.theme),m.id+':'+m.theme);for(const cam of [{x:0,y:0},{x:1e6,y:1e6},{x:-100,y:-100}]){calls.length=0;art.background(ctx,m.theme,cam,m.cols*16,m.rows*16,.5);const e=entries[m.theme];if(!e)continue;const [im,x,y,w,h]=calls[0],cw=im.width/3,ch=im.height/4,left=e.cell%3*cw,top=Math.floor(e.cell/3)*ch;assert.ok(x>=left-.001&&y>=top-.001&&x+w<=left+cw+.001&&y+h<=top+ch+.001,m.id+' crop');}}
vm.runInContext('S.time=10;S.lights=[{x:100,y:100,r:50,until:20},{x:200,y:100,r:50,until:9}]',c);calls.length=0;art.background(ctx,'nx_stage',{x:0,y:0},480,270,.5);assert.equal(calls.length,2,'one active light reveals color');
const sheet=images.find(i=>i.src.endsWith('world-complete-1.png'));sheet.naturalWidth=0;sheet.onerror();assert.equal(art.hasBackground('orma'),false);art.background(ctx,'orma',{x:0,y:0},480,270,.5);assert.ok(art.errors.includes('world-complete-1.png'));assert.equal(art.hasBackground('future_unknown'),false);
console.log('PASS:',maps.length,'actual maps,',themes.size,'themes; 72 unique new scenes, PNG paths, clamped crops, light reveal, failure fallback');
