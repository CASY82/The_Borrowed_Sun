// Serve repository root locally on port 8128.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined});
 try{
  const page=await browser.newPage();
  await page.goto('http://127.0.0.1:8128/');
  const result=await page.evaluate(async()=>{
   await GameArt.ready;
   newGame();S.state='play';S.talk=null;S.win=null;S.lv=250;
   const orig=g.drawImage,shots={},errors=[...GameArt.errors];
   let frame;
   g.drawImage=function(im,x,y,w,h,...rest){
    if(im.src?.includes('/beacon-')){
     if(x<0||y<0||x+w>im.width||y+h>im.height)errors.push('crop');
     frame=[im.src.endsWith('upper.webp')?6:0,Math.floor(x/687),Math.floor((y+h/2)/381)];
    }
    return orig.apply(this,arguments);
   };
   for(let f=0;f<=100;f++){
    if(!f)loadMap(TW_LOBBY);
    else{twTrialStart(f);S.fade=0;S.fadeTo=null;loadMap(twMapOf(Math.floor((f-1)/10)))}
    const wanted=f===100?11:Math.ceil(f/10);
    for(const frac of [0,.5,1]){
     const cam={x:Math.round(frac*(M.cols*TS-W)),y:Math.round(frac*(M.rows*TS-H))};
     frame=null;drawBG(cam);
     if(!frame||frame[0]+frame[1]+frame[2]*2!==wanted)errors.push([f,frac,frame]);
     if(frac===.5&&!shots[wanted]){
      renderLevel();g.drawImage(lvCanvas,-cam.x,-cam.y);drawWorldThings(cam);
      shots[wanted]=g.canvas.toDataURL('image/webp',.92).split(',')[1];
     }
    }
   }
   loadMap('town');frame=null;drawBG({x:0,y:0});if(frame)errors.push('town');
   return {errors,shots};
  });
  assert.deepEqual(result.errors,[]);assert.equal(Object.keys(result.shots).length,12);
  if(process.env.SHOTS)for(const [i,data] of Object.entries(result.shots))
   require('fs').writeFileSync(process.env.SHOTS+'/'+i.padStart(2,'0')+'.webp',Buffer.from(data,'base64'));
  console.log('PASS lobby, floors 1–100, three camera positions and return to town');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
