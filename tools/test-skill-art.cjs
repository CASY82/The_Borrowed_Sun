const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('src/p6d_skill_art.js','utf8');
const ids=[...fs.readFileSync('src/p4b_skills.js','utf8').matchAll(/SK\(\{id:'([^']+)'/g),...fs.readFileSync('src/p5q_awaken.js','utf8').matchAll(/AWK\('([^']+)'/g)].map(m=>m[1]);
function setup(){const pending=[],calls=[],art={ready:Promise.resolve(),errors:[]},c={window:{GameArt:art},Image:class{constructor(){this.naturalWidth=0;pending.push(this)}},skIcon:s=>'fallback:'+s.id,mkC:()=>({getContext:()=>({drawImage(...args){calls.push(args)}})})};vm.createContext(c);vm.runInContext(source,c);return {c,pending,calls,art};}
const {c,pending,calls,art}=setup();assert.equal(ids.length,72);assert.deepEqual([...art.skillIcons.ids].sort(),ids.sort());assert.equal(new Set(Object.values(art.skillIcons.entries).map(e=>e.sheet+':'+e.cell)).size,72);
assert.equal(c.skIcon({id:'lamp'}),'fallback:lamp');for(const im of pending){im.naturalWidth=im.naturalHeight=1254;im.onload();}
const icons=ids.map(id=>c.skIcon({id}));assert.equal(new Set(icons).size,72);assert.equal(c.skIcon({id:'lamp'}),icons[ids.indexOf('lamp')]);assert.equal(calls.length,72);for(const [im,x,y,w,h] of calls){assert.ok(x>=0&&y>=0&&x+w<=im.naturalWidth+.001&&y+h<=im.naturalHeight+.001);}
assert.equal(c.skIcon({id:'future_skill'}),'fallback:future_skill');const fail=setup();fail.pending.forEach(im=>im.onerror());assert.equal(fail.art.errors.length,2);assert.equal(fail.c.skIcon({id:'lamp'}),'fallback:lamp');
Promise.all([art.ready,fail.art.ready]).then(()=>console.log('PASS: 72 unique skill icons; complete actual skill-ID coverage; bounded crops; per-ID cache; loading/error/unknown fallback'));
