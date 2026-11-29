const {chromium}=require('playwright');
const CH=process.argv[3];const OUT=process.argv[4]||CH;
(async()=>{const b=await chromium.launch((process.env.CHROME?{executablePath:process.env.CHROME}:{}));const p=await b.newPage({viewport:{width:1100,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('Failed to load'))errs.push('CONSOLE '+m.text().slice(0,300));});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(600);
const k=async(key,ms)=>{await p.keyboard.down(key);await p.waitForTimeout(ms||60);await p.keyboard.up(key);await p.waitForTimeout(30);};
const ev=(f,a)=>p.evaluate(f,a);const st=()=>ev(()=>__bs.S.state);
const shot=async n=>{await p.locator('.stage').screenshot({path:'ms/'+OUT+'-'+n+'.png'});};
await k('Enter');await p.waitForTimeout(300);for(let i=0;i<10;i++)await k('Enter');
const info=await ev((CH)=>{const S=__bs.S;S.aw={seon:{1:'done'},bran:{1:'done'},prog:{}};S.lampLit=true;S.bossDone=true;S.tagUnlocked=true;Object.assign(S.c4,{started:true,met:true,burrowSeen:true,done:true,stage:'done',kingT:10});Object.assign(S.c5,{started:true,done:true,phase:'done'});
  Object.assign(S.c6,{started:true,done:true,stage:'done',mossMet:true,momoGreen:true});Object.assign(S.c7,{started:true,done:true,goram:true,stairSeen:true,gordinSeen:true,elder:true,elderTalk:true,poster:true,lakeSeen:true});
  Object.assign(S.c8,{started:true,done:true,lena:true,night:true,canalSeen:true,archSeen:true,owen:true,door:true,minutes:true,ledger:true});
  for(const c of CHAPTERS){if(c.id===CH)break;chs(c.id).started=true;chs(c.id).done=true;for(const bb of c.beats)chs(c.id).b[bb.id]=1;}
  const ch=CHAPTERS.find(c=>c.id===CH);__bs.gainXP(needXP(1)*0+ (ch.testXP||300000));for(const id in __bs.C){__bs.C[id].hp=99999;}
  let e=null;for(const m in MAPS)for(const pt of MAPS[m].portals)if(pt.to===ch.maps[0].id&&!MAPS[pt.to].chap!==undefined&&MAPS[m].chap!==CH)e={m,pt};
  if(e){__bs.loadMap(e.m,null);const P=__bs.P;P.x=e.pt.c*16+3;P.y=(e.pt.r+1)*16-P.h;}return e?e.m+'->'+e.pt.to:'noentry';},CH);
console.log('entry',info);await p.waitForTimeout(300);await k('ArrowUp');await p.waitForTimeout(1300);await shot('00');
let n=1;
for(let it=0;it<400;it++){
  const s=await st();
  if(s==='chend'){await p.waitForTimeout(2300);await shot('end');break;}
  if(s==='talk'||s==='chcard'){await k('Enter');await p.waitForTimeout(25);continue;}
  if(s==='dead'){await p.waitForTimeout(2300);await k('Enter');continue;}
  const act=await ev((CH)=>{const ch=CHAPTERS.find(c=>c.id===CH);const st=chs(ch.id);if(st.done)return 'done';
    for(const C2 in __bs.C)__bs.C[C2].hp=Math.max(__bs.C[C2].hp,__bs.C[C2].st.hpMax);
    if(st.bossOn){const e=__bs.enemies.find(o=>o.gb&&!o.gone);if(!e)return 'noboss';if(e.state!=='bound'){__bs.hitMob(e,9999,0);return 'hitboss';}__bs.harvest(e,true);return 'harvest';}
    const b=ch.beats.find(bb=>beatReady(ch,bb));if(!b)return 'nobeat';const w=b.when||{};const map=w.map||ch.maps[0].id;
    if(__bs.S.map!==map){__bs.loadMap(map,null);return 'load '+map;}
    const P=__bs.P;
    if(w.at){P.x=w.at.c*16+3;P.y=(w.at.r+1)*16-P.h;P.vy=0;return 'at '+b.id;}
    if(w.talk){const n=MAPS[map].npcs.find(n=>n.id===w.talk);P.x=n.c*16+3;P.y=(n.r+1)*16-P.h;return 'talk '+b.id;}
    if(w.y!=null&&!w.x){P.y=(w.y-1)*16;P.vy=0;return 'x '+b.id;}
    if(w.x){const c=Math.round((w.x[0]+Math.min(w.x[1],MAPS[map].cols-3))/2);let r=MAPS[map].rows-4;for(let rr=1;rr<MAPS[map].rows;rr++)if(MAPS[map].grid[rr][c]==='#'&&MAPS[map].grid[rr-1][c]==='.'){r=rr-1;break;}P.x=c*16+3;P.y=(r+1)*16-P.h;return 'x '+b.id;}
    return 'wait '+b.id;},CH);
  if(act==='done')continue;
  if(act.startsWith('at')||act.startsWith('talk')){await p.waitForTimeout(250);await shot(String(n++).padStart(2,'0'));await k('ArrowUp');await p.waitForTimeout(200);}
  else{await p.waitForTimeout(act.startsWith('load')?700:250);if(act.startsWith('load')||act.startsWith('x'))await shot(String(n++).padStart(2,'0'));}
  if(it%40===39)console.log('it',it,act);
}
console.log('result',await ev((CH)=>[__bs.S.state,chs(CH).done,__bs.S.lv,__bs.S.map],CH));
console.log(errs.join('\n')||'no page errors');await b.close();})();
