/* 외전 악몽의 바닥 난이도 재기: 자동 플레이로 단계를 돌아 걸린 시간·쓰러진 횟수를 적는다.
   쓰는 법: node tools/oejeon-rift.cjs <갈래,갈래…> <장비 0|1|2> <단계,단계…> [단계마다 몇 번]
   장비 0 = 갓 70(희귀) · 1 = 고유·세트 +8 · 2 = 고유·세트 +15, 주문서 다 바름, 정복자 100 */
const path=require('path');const {chromium}=require('playwright');
const [modes='war0',kit='0',stages='1',rep='1']=process.argv.slice(2);
(async()=>{const b=await chromium.launch();await Promise.all(modes.split(',').map(async mode=>{const p=await (await b.newContext({viewport:{width:960,height:540}})).newPage();p.on('pageerror',e=>console.log(mode,'오류',(e.stack||e.message).slice(0,300)));
 await p.addInitScript(()=>localStorage.setItem('borrowed-sun-geonnen-1',JSON.stringify({clear:true})));await p.goto('file://'+path.join(__dirname,'..','oejeon','index.html'));await p.waitForTimeout(500);
 await p.evaluate(m=>{startGame(null,m.slice(0,3));G.run=false;S.opt.snd=0;S.opt.mus=0;},mode);await p.addScriptTag({path:path.join(__dirname,'oejeon-bot-page.js')});
 const st=await p.evaluate(([mode,kit])=>{BOT.setMode(mode);G.cut=null;S.lv=70;S.sp=210;S.pp=69*5;S.gold=1e6;if(kit===2){S.par.lv=100;}
  const val=()=>{calc();const k=SK[Object.keys(S.sk).find(k=>SK[k].tab==='atk')];return Math.pow(P.life,.35)*Math.pow(1+P.resAll||1,.1);};
  const work=it=>{if(!canWork(it))return;if(kit){it.en=Math.min(enCap(it),kit===2?15:8);if(kit===2){const n=scMax(it)*.5,ks=BASE[it.b].sl==='weapon'?['atkF','allP']:['allP','life'];it.sc=it.sc||{};for(const k of ks)it.sc[k]=(it.sc[k]||0)+scVal(it,k+'_30')*n/2;it.scN=scMax(it);it.scOk=Math.round(n);}}};
  BOT.spend();calc();for(let i=0;i<[60,250,900][kit];i++){const q=kit?R.pick(['unique','set','rare']):'rare',it=genItem(kit?70:67,q);if(it.rq>70)continue;work(it);S.bag.length=0;bagAdd(it);BOT.gear();}
  S.merc.have=['dura'];S.merc.cur='dura';S.merc.eq.dura={};mkMerc();BOT.spend();calc();try{fillBelt();}catch(e){}return JSON.stringify({life:Math.round(P.life),lo:Math.round(P.lo),em:Math.round(P.em),res:P.res,eq:Object.values(S.eq).filter(Boolean).map(i=>i.q[0]+i.il+'+'+(i.en||0)).join(' ')});},[mode,+kit]);console.log(mode,'장비'+kit,st);
 for(const n of stages.split(',').map(Number))for(let k=0;k<+rep;k++){const r=await p.evaluate(n=>{BOT.deaths=0;BOT.L.length=0;for(let c=0;c<16;c++)S.belt[c]=c<8?mkPotion(c%2?'mana':'life',70):null;S.rift.open=Math.max(n,S.rift.open);G.drops=[];enterRift(n);const r=G.rift;let tb=0,s=0;const t0=performance.now();while(r.st!=='done'&&r.t<1500&&performance.now()-t0<100000){BOT.run(5);if(r.st==='boss'&&!tb)tb=r.t;}
   const o={n,t:Math.round(r.t),boss:Math.round(tb),st:r.st,falls:r.falls,fl:G.m.floor,pt:Math.round(r.pt),guard:S.rift.last,xp:Math.round(RIFT.xp(n)),items:G.drops.filter(d=>d.it&&isEq(d.it)).map(d=>d.it.q[0]).join('')};for(let i=0;i<4;i++)tick(.05);G.cut=null;leaveDungeon();return o;},n);console.log(mode,'장비'+kit,n+'단계',r.st==='done'?(r.t<=600?'성공':'늦음'):'못 깸',r.t+'초','게이지 '+r.boss+'초','쓰러짐 '+r.falls,r.fl+'층',r.guard,r.items);}}));await b.close();})();
