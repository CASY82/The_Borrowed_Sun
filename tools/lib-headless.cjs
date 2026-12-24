/* 화면 없이 게임을 vm에 올리는 공용 하네스 (씨앗 있는 난수 · 그린 글자 엿보기). audit-fuzz · audit-disrupt · test-hidden-bugs 가 쓴다 */
const fs=require('fs'),vm=require('vm');
module.exports=function(g,opt={}){const file=(opt.root||require('path').resolve(__dirname,'..'))+(g===2?'/geonnen/index.html':'/index.html');
 const storage=opt.storage||new Map();const errs=[];const timers=[];const noop=()=>{};
 const LS={getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>{storage.set(String(k),String(v));},removeItem:k=>{storage.delete(String(k));},clear:()=>storage.clear(),key:i=>[...storage.keys()][i],get length(){return storage.size;}};
 const texts=opt.texts;
 const W=t=>{t=String(t);let w=0;for(const c of t)w+=c.charCodeAt(0)>255?1:.55;return w;};
 const mkctx=()=>{const st={font:'12px x'};return new Proxy(st,{get:(o,k)=>k==='measureText'?(t=>({width:W(t)*(+(/(\d+)px/.exec(o.font)||[0,12])[1])})):k==='getImageData'?((x,y,w,h)=>({data:new Uint8ClampedArray((w*h*4)|0||4),width:w,height:h})):k==='createImageData'?((w,h)=>({data:new Uint8ClampedArray(w*h*4)})):/^create.*Gradient$/.test(k)?(()=>({addColorStop:noop})):k==='fillText'&&texts?((t)=>{texts(String(t));}):k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});};
 const ctx=mkctx();const lst={};
 const el=()=>({getContext:()=>ctx,style:{},dataset:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,getAttribute:()=>null,remove:noop,click:noop,focus:noop,blur:noop,showModal:noop,close:noop,insertBefore:noop,getBoundingClientRect:()=>({left:0,top:0,width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},querySelector:()=>el(),querySelectorAll:()=>[],parentNode:{replaceChild:noop,insertBefore:noop},cloneNode(){return el();}});
 const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
 const c={console:{log:noop,warn:noop,info:noop,error:(...a)=>errs.push('console.error '+a.map(x=>x&&x.stack||String(x)).join(' ').slice(0,300))},document,Image:class{},localStorage:LS,performance:{now:()=>0},requestAnimationFrame:noop,
  setTimeout:(f,ms)=>{timers.push({f,ms:ms||0});return timers.length;},clearTimeout:noop,setInterval:noop,clearInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop},structuredClone};
 c.window=c;vm.createContext(c);let seed=opt.seed||1;vm.runInContext('Math.random',c);c.__rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};vm.runInContext('Math.random=__rnd',c);
 const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c,{filename:'g'+g+'.js'});
 const run=x=>vm.runInContext(x,c,{filename:'q'});run.storage=storage;run.errs=errs;run.timers=timers;run.c=c;run.flush=()=>{const L=timers.splice(0);for(const t of L)t.f();};
 run.J=x=>JSON.parse(run('JSON.stringify('+x+')')??'null');return run;};
module.exports.unlock=()=>new Map([['borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}})],['borrowed-sun-maple-1',JSON.stringify({map:'town',lv:40,clear:true,chs:{p3c12:{done:true}}})]]);
