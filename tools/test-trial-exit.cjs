const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
 try{
 const page=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
 await page.goto('file://'+path.resolve('geonnen/index.html'));
 await page.evaluate(()=>GameArt.ready);
 assert.ok(await page.locator('#b-map').isVisible());
 await page.evaluate(()=>{
  localStorage.setItem('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));
  g2NewGame();S.state='play';S.talk=null;
  loadMap('g2p_arena',null);S.coins=8765;saveG2();
  continueGame();
 });
 assert.equal(await page.evaluate(()=>M.id),'g2p_arena');
 await page.locator('#b-map').tap();assert.equal(await page.evaluate(()=>S.win),'atlas');
 await page.locator('#b-map').tap();
 for(const id of ['g2p_arena','g2p_flat','g2p_tiers','g2p_vert']){
  const data=await page.evaluate(id=>{
   if(M.id!==id)loadMap(id,null);
   S.state='play';S.talk=null;S.win=null;S.g2.combatT=3;
   const gate=visPortals().find(p=>p.trialExit);
   P.x=gate.c*TS+8-P.w/2;P.y=(gate.r+1)*TS-P.h;
   const it=nearThings();if(!it?.p?.trialExit)throw Error('unreachable '+id);
   pressed.up=true;step(1/60);pressed.up=false;
   return [M.id,loadG2().map,S.coins];
  },id);
  assert.deepEqual(data,['g1c1tower','g1c1tower',8765]);
 }
 console.log('PASS trial exits, mobile map, continue and save');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
