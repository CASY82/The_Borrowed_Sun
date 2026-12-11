const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=['g2-miru-v1.png','g2-tesa-v1.png','g2-system-icons-v1.png'];for(const file of files){const d=fs.readFileSync('assets/'+file);assert.equal(d.subarray(1,4).toString(),'PNG');assert.ok(d.readUInt32BE(16)>=384);}
const imgs=[],calls=[],old={ready:Promise.resolve(),errors:[],heights:{miru:35,ina:38},has:id=>id==='miru'||id==='ina',draw:(ctx,id)=>calls.push('old:'+id)};
const MATES={miru:{art:'miru'},tesa:{art:'ina'}},c={window:{GameArt:old},MATES,Image:class{constructor(){imgs.push(this);this.naturalWidth=0;this.naturalHeight=0;}set src(s){this._src=s;}get src(){return this._src;}}};
vm.createContext(c);vm.runInContext(fs.readFileSync('src/q5_party_art.js','utf8'),c);const art=c.window.GameArt;
assert.deepEqual(imgs.map(i=>i.src).sort(),files.map(f=>'../assets/'+f).sort());assert.equal(MATES.tesa.art,'ina');
const ctx={save(){},restore(){},translate(){},scale(){},drawImage(){calls.push('image');},globalAlpha:1};
for(const i of imgs){const d=fs.readFileSync('assets/'+i.src.split('/').at(-1));i.naturalWidth=d.readUInt32BE(16);i.naturalHeight=d.readUInt32BE(20);i.onload();}
assert.equal(MATES.miru.art,'g2_miru');assert.equal(MATES.tesa.art,'g2_tesa');assert.ok(art.has('g2_miru')&&art.has('g2_tesa'));
art.draw(ctx,'g2_miru',0,0);art.draw(ctx,'g2_tesa',0,0);art.draw(ctx,'miru',0,0);assert.deepEqual(calls,['image','image','old:miru']);
assert.equal(vm.runInContext('G2Art.icon',c)(ctx,8,0,0,18),true);assert.equal(vm.runInContext('G2Art.portrait',c)(ctx,'tesa',0,0),true);
const sun2=fs.readFileSync('geonnen/index.html','utf8'),sun1=fs.readFileSync('index.html','utf8');for(const f of files)assert.ok(sun2.includes(f)&&!sun1.includes(f));
console.log('PASS: both companion sprites and 9 system icons load only in the sequel');
