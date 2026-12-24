// Serve repository root on 8128. CHROME may point at a local Chromium.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  for(const sequel of [false,true]){
   const page=await browser.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8128/'+(sequel?'geonnen/':''),{timeout:90000});
   const result=await page.evaluate(async two=>{
    if(!await AW45.iconReady)throw Error('missing atlas');
    two?g2NewGame():newGame();
    step(1/60);S.state='play';S.talk=null;S.lv=220;S.win='skill';S.skPage='aw';
    S.awb=Object.fromEntries(AW45.BOOK.map(b=>[b.key,5]));
    const base=new Set(),pairs=new Set(),old=awPathOf;
    const image=s=>{
     const cv=skIcon(s);
     if(cv.width!==64)throw Error('fallback '+s.id);
     const data=cv.getContext('2d').getImageData(0,0,64,56).data;
     if(!data.some((v,i)=>i%4!==3&&v>180))throw Error('empty '+s.id);
     return data.join(',');
    };
    for(const id of two?['seon']:['seon','bran']){
     P.cur=id;
     const skills=SKILLS[id].filter(s=>/^aw[45]$/.test(s.tab));
     try{
      awPathOf=()=>null;
      for(const s of skills)base.add(image(s));
      const mix=skills.find(s=>AW45.byId[s.id].key==='m12');
      for(const key of Object.keys(AW45.PAIRS)){
       const [a,b]=key.split('+');
       awPathOf=(_,tab)=>({el:tab==='aw1'?a:b});
       const tile=image(mix);pairs.add(tile);
       awPathOf=(_,tab)=>({el:tab==='aw1'?b:a});
       if(image(mix)!==tile)throw Error(key);
      }
     }finally{awPathOf=old}
     for(const s of skills){S.skStage=s.tab;S.skSel=s.id;S.hits=[];drawSkillWin()}
    }
    return [base.size,pairs.size];
   },sequel);
   console.log(sequel,result);assert.deepEqual(result,[sequel?20:40,36]);assert.deepEqual(errors,[]);
   await page.close();
  }
 }finally{await browser.close()}
})();
