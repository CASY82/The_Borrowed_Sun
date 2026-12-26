// Run with a static server at repository root on port 8128.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8128/geonnen/',{timeout:90000});
  const counts=await page.evaluate(async()=>{
   await Promise.all([GameArt.ready,G2ExpansionArt.ready]);
   g2NewGame();step(1/60);S.state='play';S.talk=null;S.win='skill';S.skTab='atk';
   const {skillIndex,mateCells,files}=G2ExpansionArt;
   const image=new Image();image.src='../assets/'+files.skills;await image.decode();
   const refs=new Set(),pixels=new Set(),canvas=mkC(64,64),ctx=canvas.getContext('2d');
   function verify(n,actual,id){
    if(!Number.isInteger(n)||refs.has(n))throw Error(id+' missing/duplicate');
    ctx.drawImage(image,n%16*64,Math.floor(n/16)*64,64,64,0,0,64,64);
    const expected=canvas.toDataURL();
    if(pixels.has(expected)||actual!==expected)throw Error(id+' wrong image');
    refs.add(n);pixels.add(expected);
   }
   /* 4·5차 칸은 시트가 아니라 p9zzzzzp가 직접 그린다 → tools/mawaken45.js 가 겹침을 본다 */
   const sheet=SKILLS.seon.filter(s=>!/^aw[45]$/.test(s.tab));
   for(const s of sheet)verify(skillIndex[s.id],skIcon(s).toDataURL(),s.id);
   const old=u.drawImage;
   try{
    for(const [id,tree] of Object.entries(G2_TREE))for(let k=-1;k<tree.flat().length;k++){
     let tile;
     u.drawImage=(im,x,y,w,h)=>{ctx.drawImage(im,x,y,w,h,0,0,64,64);tile=canvas.toDataURL()};
     g2NodeIcon(id,k,0,0);verify(mateCells[id]+k+1,tile,id+k);
    }
   }finally{u.drawImage=old}
   renderHUD();
   return [sheet.length,refs.size];
  });
  console.log(counts);assert.deepEqual(counts,[190,235]);assert.deepEqual(errors,[]);
  if(process.env.PREVIEW)await page.locator('#hud').screenshot({path:process.env.PREVIEW});
 }finally{await browser.close()}
})();
