const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
 for(const sequel of [false,true]){
  const page=await browser.newPage();
  page.setDefaultTimeout(30000);
  const errors=[];
  page.on('pageerror',e=>{if(!errors.length)console.error(e);errors.push(e.message)});
  await page.goto('http://127.0.0.1:8128/'+(sequel?'geonnen/':''));
  const total=await page.evaluate(async seq=>{
   await GameArt.ready;
   seq?g2NewGame():newGame();
   step(1/60);S.state='play';S.talk=null;S.win=null;
   return Object.keys(ITEMS).length;
  },sequel);
  await page.keyboard.press('0');
  await page.keyboard.press("0");assert.equal(await page.locator("#catalog[open]").count(),0);await page.keyboard.press("0");
  const buttons=page.locator('#catalog article button');
  assert.equal(await buttons.count(),total);
  await page.evaluate(()=>document.querySelectorAll('#catalog article button').forEach(b=>b.click()));
  await page.locator('#catalog input').fill('없는물건000');
  assert.equal(await buttons.count(),0);
  await page.keyboard.press('Escape');
  const hud=await page.locator('#hud').boundingBox();
  await page.mouse.click(hud.x+hud.width*935/960,hud.y+hud.height*510/540);
  await page.waitForSelector('#catalog[open]');
  await page.setViewportSize({width:390,height:760});
  await page.locator('#catalog input').fill('');
  await page.locator('#catalog select').first().selectOption('weapon');
  assert.ok(await buttons.count()>0);
  await buttons.first().click();
  await page.locator('#catalog header button').click();
  assert.deepEqual(errors,[]);
  console.log(sequel?'II':'I',total);
  await page.close();
 }
 }finally{await browser.close()}
})()
