const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=['g2-world-a-v1.png','g2-world-b-v1.png','g2-item-icons-v1.png','g2-skill-icons-v1.png','g2-terrain-v1.png'];
for(const f of files){const d=fs.readFileSync('assets/'+f);assert.equal(d.subarray(1,4).toString(),'PNG');assert.ok(d.readUInt32BE(16)>=768);}
const images=[],draws=[],old={ready:Promise.resolve(),errors:[],hasBackground:id=>id==='eira_hall',background:(ctx,id)=>draws.push('old:'+id)};
const item={g2_glove0:{},g2_myth_hand:{},g2m_orb_01:{kind:'orb'},g2m_hcoat_01:{kind:'heavy',mslot:'mc'},hp1:{}};
const skill={id:'give1',ic:'hand'};
const c={window:{GameArt:old},Image:class{constructor(){images.push(this);this.naturalWidth=0;}set src(v){this._src=v;}get src(){return this._src;}},
  mkC:(w,h)=>({width:w,height:h,getContext:()=>({drawImage(){}})}),iid:id=>id,ITEMS:item,SKILLS:{seon:[skill]},
  icon:id=>'old:'+id,skIcon:s=>'old:'+s.id,g2NodeIcon:()=>draws.push('old:node'),u:{drawImage(){draws.push('node')}},
  lvKey:0,lvCanvas:{getContext:()=>({save(){},restore(){},drawImage(){draws.push('tile')}})},
  g2On:()=>true,M:{theme:'g_eira_ice',cols:2,rows:2,grid:['H.','#=']},TS:16};
c.renderLevel=()=>{c.lvKey=1};
vm.createContext(c);vm.runInContext(fs.readFileSync('src/q15_expansion_art.js','utf8'),c);
const art=vm.runInContext('G2ExpansionArt',c),ids=new Set([...Object.keys(art.lookup),...Object.keys(art.reuse)]);
const source=fs.readdirSync('src').filter(f=>/^q.*\.js$/.test(f)).map(f=>fs.readFileSync('src/'+f,'utf8')).join('\n');
for(const [,theme] of source.matchAll(/theme:'([^']+)'/g))if(theme.startsWith('g_'))assert.ok(ids.has(theme),'missing background '+theme);
const props=new Set([...source.matchAll(/\[\d+,'([a-z]+)'/g)].map(x=>x[1]));
for(const p of props)assert.ok(['tree','burnt','rock','banner','house','stall','ruin','bone','shelf','ship','door','fire','lamp','crystal','pillar','cart'].includes(p),'missing structure image '+p);
assert.equal(c.icon('g2_glove0'),'old:g2_glove0');assert.equal(c.skIcon(skill),'old:give1');
for(const im of images){const d=fs.readFileSync('assets/'+im.src.split('/').at(-1));im.naturalWidth=d.readUInt32BE(16);im.naturalHeight=d.readUInt32BE(20);im.onload();}
const ctx={save(){},restore(){},drawImage(){draws.push('new')},fillRect(){}};
art.ready.then(()=>{});assert.ok(c.window.GameArt.hasBackground('g_archive'));assert.ok(c.window.GameArt.hasBackground('g_eira_hall'));
c.window.GameArt.background(ctx,'g_archive',{x:0,y:0},1500,500,.2);c.window.GameArt.background(ctx,'g_eira_hall',{x:0,y:0},1500,500,.2);
assert.deepEqual(draws,['new','old:eira_hall']);assert.equal(c.icon('hp1'),'old:hp1');
for(const id of ['g2_glove0','g2_myth_hand','g2m_orb_01','g2m_hcoat_01'])assert.equal(c.icon(id).width,48);
assert.equal(c.skIcon(skill).width,64);assert.equal(c.skIcon({id:'first_game',ic:'hand'}),'old:first_game');
vm.runInContext("g2NodeIcon('miru',0,0,0)",c);assert.equal(draws.at(-1),'node');
vm.runInContext('renderLevel()',c);assert.equal(draws.filter(x=>x==='tile').length,3);
const sequel=fs.readFileSync('geonnen/index.html','utf8'),first=fs.readFileSync('index.html','utf8');
for(const f of files)assert.ok(sequel.includes(f)&&!first.includes(f));
console.log('PASS: sequel backgrounds, existing-region reuse, props, new gear and skill icons; first game isolated');
