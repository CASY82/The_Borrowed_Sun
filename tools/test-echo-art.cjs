const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8128/geonnen/',{timeout:90000});
  const result=await page.evaluate(async()=>{
   await GameArt.ready;
   if(!(await EchoArt.ready).every(Boolean))throw Error('atlas');
   g2NewGame();step(1/60);save=()=>{};S.lv=205;chs('g3c12').done=true;
   const shots=[],scenes=[];
   for(let f=0;f<=10;f++){
    S.state='play';S.talk=null;S.win=null;S.g2.combatT=0;
    loadMap(ecFloorId(f),M?.id);S.fade=0;S.fadeTo=null;
    P.x=16*(f?25:14);P.y=19*16-P.h;renderWorld();renderHUD();
    scenes.push(EchoArt.scene(M));shots.push(document.querySelector('#game').toDataURL());
   }
   const gear=new Set([...EC_GEAR[7],...EC_GEAR[8],'g2m_ecshard','g2m_ectoken'].map(id=>icon(id).toDataURL()));
   return {shots,scenes,count:gear.size};
  });
  if(process.env.PREVIEW)result.shots.forEach((v,i)=>require('fs').writeFileSync(process.env.PREVIEW+i+'.png',Buffer.from(v.split(',')[1],'base64')));
  assert.deepEqual(result.scenes,[0,1,1,1,2,3,2,2,3,4,5]);
  assert.equal(result.count,18);assert.deepEqual(errors,[]);console.log('PASS 11 maps / 18 icons');
 }finally{await browser.close()}
})();
