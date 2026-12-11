const assert=require('node:assert/strict');
const fs=require('fs'),vm=require('vm');
for(const html of ['index.html','geonnen/index.html']){
 const images=[],draws=[],noop=()=>{};const cx=new Proxy({drawImage:(...a)=>draws.push(a),measureText:()=>({width:20}),getImageData:()=>({data:new Uint8ClampedArray(16*16*4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
 const el=()=>({getContext:()=>cx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop},querySelector:()=>el()});const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
 const c={console,document,Image:class{constructor(){images.push(this);this.naturalWidth=0}},localStorage:{getItem:()=>null,setItem:noop},performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:noop,setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(html,'utf8').split('<script>\n')[1].split('</script>')[0],c);
 for(const im of images){const path=im.src.replace(/^\.\.\//,'').replace(/^\.\//,'').split('?')[0];if(!fs.existsSync(path)){console.log('MISSING_FILE',html,path);continue;}const b=fs.readFileSync(path);im.naturalWidth=im.width=b.readUInt32BE(16);im.naturalHeight=im.height=b.readUInt32BE(20);im.onload?.()}
 const ids=vm.runInContext('Object.keys(ITEMS)',c),miss=[],good=[];
 for(const id of ids){draws.length=0;try{vm.runInContext(`icon(${JSON.stringify(id)})`,c);const hit=draws.find(a=>a[0]?.src&&a[0].naturalWidth);if(hit)good.push([id,hit[0].src]);else miss.push([id,vm.runInContext(`ITEMS[${JSON.stringify(id)}].type`,c),vm.runInContext(`ITEMS[${JSON.stringify(id)}].icon`,c)]);}catch(e){miss.push([id,'ERROR',e.message])}}
 console.log('\n',html,'total',ids.length,'good',good.length,'miss',miss.length);assert.equal(miss.length,0,JSON.stringify(miss));
}
