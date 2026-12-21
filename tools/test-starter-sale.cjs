const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const noop=()=>{},storage=new Map(),ctx=new Proxy({drawImage:noop,measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop},querySelector:()=>el()});
const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
const c={console,document,Image:class{constructor(){this.naturalWidth=0;}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:noop,setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray};c.window=c;
for(const file of ['index.html','geonnen/index.html']){
 const game=vm.createContext({...c});
 game.window=game;game.globalThis=game;
 vm.runInContext(fs.readFileSync(file,'utf8').split('<script>\n')[1].split('</script>')[0],game);
 const run=code=>vm.runInContext(code,game);
 for(const id of ['hook0','chain0',...(file.startsWith('geonnen')?['g2_glove0']:[])]){
  for(const lv of [9,10,250])for(const mode of ['single','bulk','locked','quality']){
   const ok=lv>=10&&mode!=='locked';
   run(`S.lv=${lv};S.coins=100;S.inv.equip=[${mode==='locked'?"{id:'"+id+"',locked:true}":mode==='quality'?"{id:'"+id+"',q:2,en:3}":"'"+id+"'"}]`);
   assert.equal(run("salePrice({id:S.inv.equip[0]},'equip')"),lv>=10?1:0);
   run(mode==='bulk'?"bulkSell('eq0')":"sellRow({id:S.inv.equip[0],i:0},'equip',false)");
   assert.equal(run('S.coins'),ok?101:100,id+' '+lv+' '+mode);
   assert.equal(run('S.inv.equip.length'),ok?0:1);
  }
 }
 assert.equal(run("Object.entries(ITEMS).filter(([id,it])=>it.type==='equip'&&!it.starter&&it.price===0).every(([id])=>equipmentSalePrice(id)===0)"),true);
 console.log(file,'PASS');
}
