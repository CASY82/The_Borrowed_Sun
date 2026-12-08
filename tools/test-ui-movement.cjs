const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const hud=fs.readFileSync('src/p6_hud.js','utf8'),logic=fs.readFileSync('src/p4_logic.js','utf8'),state=fs.readFileSync('src/p3_state.js','utf8');
// Exercise the actual panel registration and reverse-order pointer dispatch.
const c={S:{hits:[],win:'inv',keyCap:'jump'},u:{fillRect(){}},rr(){},txt(){},mouse:{},tip:null,handler:null,hudC:{getBoundingClientRect:()=>({left:20,top:30,width:1440,height:810}),addEventListener:(name,fn)=>{if(name==='pointerdown')c.handler=fn}},UW:960,UH:540};
c.hit=(x,y,w,h,fn,tp)=>c.S.hits.push({x,y,w,h,fn,tp});c.btn=(x,y,w,h,label,fn)=>c.hit(x,y,w,h,fn);vm.createContext(c);
vm.runInContext(hud.slice(hud.indexOf('function panel('),hud.indexOf('function itemTip(')),c);
vm.runInContext(hud.slice(hud.indexOf("hudC.addEventListener('pointerdown'")),c);
for(const win of ['inv','skill','equip','stat','quest','keys']){c.S.hits=[];c.S.win=win;c.S.keyCap='jump';c.panel(100,80,400,300,'test');c.handler({clientX:20+480*1.5,clientY:30+95*1.5,preventDefault(){}});assert.equal(c.S.win,null,win);assert.equal(c.S.keyCap,null);}
c.S.hits=[];c.S.win='inv';c.panel(100,80,400,300,'test');c.handler({clientX:20+200*1.5,clientY:30+200*1.5,preventDefault(){}});assert.equal(c.S.win,'inv','panel body remains a click shield');
// Run the game's collision code and ladder block at different update rates.
const p={TS:16,M:{cols:10,rows:20,grid:Array.from({length:20},()=>Array(10).fill('.'))},P:{x:51,y:0,w:10,h:22,vy:0},keys:{up:true},pressed:{},mv:0};
for(let r=5;r<=14;r++)p.M.grid[r][3]='H';p.M.grid[15].fill('#');vm.createContext(p);
vm.runInContext(state.slice(state.indexOf('function tileAt'),state.indexOf('function overlap')),p);
const ladder=logic.slice(logic.indexOf('  if(P.climb){const vy='),logic.indexOf('  if(P.dashT>0)'));
vm.runInContext('function ropeSafeActs(){}function A(){return {out:0};}function climbStep(dt){const cx=3;'+ladder+'}',p);
for(const dt of [1/60,1/120]){Object.assign(p.P,{y:15*16-22,climb:true,anim:0,onGround:true});for(let i=0;i<600&&p.P.climb;i++)p.climbStep(dt);assert.equal(p.P.y+p.P.h,80);assert.equal(p.P.onGround,true);assert.equal(p.P.climb,false);p.moveY(p.P,1000*dt*dt,false);assert.equal(p.P.y+p.P.h,80,'does not fall through ladder top');}
// Discrete integration using the actual jump impulse; 4-tile platform must be reachable.
const impulse=Number(logic.match(/else P.vy=-(\d+); \/\/ Held jump/)[1]);let y=0,vy=-impulse,min=0;for(let i=0;i<90;i++){y+=vy/60;min=Math.min(min,y);vy+=1000/60;}assert.ok(-min>64&&-min<80,`jump height ${-min}`);
console.log('PASS: six close buttons at scaled canvas coordinates, click shielding, ladder top landing at 60/120Hz, four-tile jump');
