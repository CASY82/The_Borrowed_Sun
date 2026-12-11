const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('src/p9zz_etc_art.js','utf8');
const table=fs.readFileSync('src/p9zj_etc_icons.js','utf8');
const entries=[...table.matchAll(/^  ([a-z][a-z0-9_]*):\['([a-z0-9]+)',C\(/gm)].map(m=>[m[1],m[2]]);
const motifs=new Map(entries);
const ITEMS=Object.fromEntries(entries.map(([id])=>[id,{type:'etc'}]));
ITEMS.unknown={type:'etc'};ITEMS.special={type:'etc',icon2:'existing'};
const draws=[];
function Image(){this.naturalWidth=1024;this.naturalHeight=1024;}
const ctx={Image,ITEMS,GameArt:{ready:Promise.resolve(),errors:[]},ETC_ART:{motif:id=>motifs.get(id)||'shard'},iid:id=>id,icon:()=>({fallback:true}),mkC:()=>({getContext:()=>({drawImage:(...args)=>draws.push(args)})})};
vm.createContext(ctx);vm.runInContext(source,ctx);
for(const [id] of entries)assert.equal(ctx.icon(id).fallback,undefined,id);
assert.equal(ctx.icon('unknown').fallback,undefined);
assert.equal(ctx.icon('special').fallback,true);
assert.equal(draws.length,entries.length+1);
console.log(`PASS: ${entries.length} explicit 1탄 기타 IDs plus unknown fallback use image atlas; icon2 preserved`);
