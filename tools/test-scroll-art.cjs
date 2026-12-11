const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('src/p9zz_scroll_art.js','utf8');
const stats=['atk','def','hp','str','dex','cdr','amp','critx','skdmg','lightRegen'];
const grades=[100,60,30];
const ITEMS={other:{icon:'other'}};
for(const stat of stats)for(const grade of grades)ITEMS[`sc_${stat}_${grade}`]={scroll:{k:stat,p:grade}};
const draws=[];
function Image(){this.naturalWidth=900;this.naturalHeight=1500;this.src='';}
const ctx={Image,ITEMS,SC_STATS:stats.map(s=>[s]),SC_GRADE:grades.map(g=>[g]),GameArt:{ready:Promise.resolve(),errors:[]},Image,
  icon:()=>({fallback:true}),mkC:(w,h)=>({width:w,height:h,getContext:()=>({drawImage:(...args)=>draws.push(args)})})};
vm.createContext(ctx);vm.runInContext(source,ctx);
for(const stat of stats)for(const grade of grades){
 const id=`sc_${stat}_${grade}`,result=ctx.icon(id);
 assert.equal(result.width,32,id);
 assert.equal(result.height,32,id);
 assert.equal(ctx.icon(id),result,'cached '+id);
}
assert.equal(draws.length,30);
assert.equal(ctx.icon('other').fallback,true);
for(let i=0;i<30;i++){
 const row=Math.floor(i/3),col=i%3,[image,sx,sy,sw,sh]=draws[i];
 assert.equal(image.src,`./assets/scroll-${row<5?'basic':'special'}.png`);
 assert.equal(sx,col*300);assert.equal(sy,(row%5)*300);assert.equal(sw,300);assert.equal(sh,300);
}
ctx.GameArt.errors.length=0;
ctx.icon('other');
console.log('PASS: 30 scroll icons use distinct atlas cells and grades; unrelated icons retain fallback');
