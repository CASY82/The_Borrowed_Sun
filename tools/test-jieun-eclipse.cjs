const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME});
 try{
  const p=await browser.newPage({viewport:{width:1280,height:720}});
  p.on('pageerror',e=>console.error(e.message));
  await p.goto('file://'+path.resolve(__dirname,'../jieun/index.html'));
  console.log(await p.evaluate(async()=>{
   await JArt.nightmareReady;fade=f=>f();startGame(null,'war','검사');G.run=false;G.cut=null;
   const ok=(v,n)=>{if(!v)throw Error(n)};
   S.lv=70;G.god=true;S.bag=[];calc();
   const icons=new Set(),tabs=new Set();
   for(let i=0;i<36;i++)icons.add(JArt.small({sun:i}).url);
   ok(icons.size===36,'icons '+icons.size);
   for(let i=0;i<5000;i++){
    const it=rollCharm('charm3',70);
    if(it.school)tabs.add(it.school+it.branch);
    ok(!it.af.some(a=>a[0].startsWith('sk')),'shared skill');
   }
   ok(tabs.size===9,'tabs');
   const a=rollCharm('charm3',70);Object.assign(a,{school:'war',branch:'atk',plus:1});
   S.sk.w_double=1;calc();const base=sl('w_double');bagAdd(a);calc();
   ok(sl('w_double')===base+1&&S.bag[0].y===2,'active');
   a.school='mag';calc();ok(sl('w_double')===base,'class');
   const q=sunCharm(0);q.school='mag';bagAdd(q);bagAdd(sunCharm(0));calc();
   ok(activeCharms().length===2&&itemMods(q).M.all&&!itemMods(q).M.skAll,'duplicate');
   ok(!REC.some(r=>r[1]([q])||r[1]([q,q,q])),'unique recipe');
   const giant=rollCharm('charm3',70);
   const recipe=REC.find(r=>r[0]==='거대 참 다시 굽기');
   S.gems.r2=2;S.gems.a2=1;
   ok(recipe[1]([giant])&&recipe[4](true)&&!S.gems.r2&&!S.gems.a2&&recipe[5]([giant])[0].b==='charm3','reroll');
   for(let i=0;i<12;i++){
    const it=mkUnique(sunStart+i,70);
    ok(itemMods(it).F['sun'+i]&&itemHTML(it,false).includes(SK[SUN_GEAR[i][2]].n),'skill '+i);
   }
   const s=sunState();s.parts=[2,2,2,2];forgeSun();forgeSun();forgeSun();ok(s.stones===2,'forge');
   openPanel('stash');const btn=()=>document.querySelector('#pl details button');
   btn().click();ok(readKey(J3_SHARED).length===1,'send');btn().click();ok(!readKey(J3_SHARED).length,'take');closeAll();
   openPanel('rift');ok(document.querySelector('#pl details'),'altar');closeAll();
   const old=S.rift.best;
   enterSun();ok(s.stones===1&&G.boss.sunBoss===0,'begin');
   for(let i=0;i<3;i++){
    const b=G.boss;ok(b.sunBoss===i,'boss '+i);
    for(const [,cast] of SUN_BP[i])cast(b);
    for(let j=0;j<140;j++)tick(.03);
    camera(.1);render();hud(.2);
    hurtMob(b,b.mhp*100,'phys',{src:'h'});
    if(i<2)riftTick(3);
   }
   ok(s.wins===1&&s.prizes[0].sunCharm!=null&&old===S.rift.best,'clear');
   riftDoor();ok(!G.rift,'exit');
   const sv=fixSave(JSON.parse(JSON.stringify(S)));ok(sv.sun.prizes.length,'save');
   openPanel('rift');const claim=Array.from(document.querySelectorAll('#pl details button')).find(b=>b.textContent.includes('받기'));claim.click();closeAll();
   ok(S.bag.some(e=>e.it===q)&&s.prizes.length===sv.sun.prizes.length-1,'claim');
   enterSun();for(let i=0;i<3;i++)heroFall();
   ok(!G.rift&&!G.hero.dead&&s.wins===1&&s.stones===0,'failure');
   S.q.m309={s:2};enterSun(true);ok(G.boss.id==='b_knew','replay');sleepMob(G.boss,'h');riftDoor();
   ok(!G.rift&&s.wins===1,'replay reward');
   return {icons:icons.size,tabs:tabs.size,wins:s.wins,gear:SUN_GEAR.length};
  }));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
