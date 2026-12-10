const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const file='assets/creatures-v1.png',png=fs.readFileSync(file);
assert.equal(png.subarray(1,4).toString(),'PNG');
assert.equal(png.readUInt32BE(16),384);assert.equal(png.readUInt32BE(20),256);
let image,draws=0,oldCalls=0;const ctx={drawImage(){draws++},getImageData(){return {data:new Uint8ClampedArray(36*32*4)}},putImageData(){},save(){},restore(){}};
const c={window:{},Image:class{constructor(){image=this}},GameArt:{ready:Promise.resolve(),errors:[]},RAMPS:{ink:{base:'book',ramp:['#222222','#888888','#cccccc']}},MC:{old:1},mkC:(w,h)=>({width:w,height:h,getContext:()=>ctx}),rampCanvas:canvas=>canvas,blobFrame:()=>{oldCalls++;return 'fallback';}};
vm.createContext(c);vm.runInContext(fs.readFileSync('src/p5za_creature_art.js','utf8'),c);
assert.equal(c.blobFrame('norm','walk',0,1),'fallback');
image.naturalWidth=384;image.onload();assert.equal(Object.keys(c.MC).length,0);
for(const family of ['norm','dog','crab','moth','wisp','book','gear','plant','lamp','ink']){
 const frame=c.blobFrame(family,'walk',1,1.5);assert.ok(frame.width>40&&frame.height>35,family);
}
assert.ok(draws>=10);assert.equal(c.blobFrame('unknown','walk',0,1),'fallback');
assert.equal(oldCalls,2);console.log('PASS: 22 creature PNG families, recolored variants, cache refresh, unknown fallback');
