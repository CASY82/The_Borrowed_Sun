const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const url=require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'../oejeon/index.html')).href;
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    for(const mobile of [false,true])for(const cls of ['war','arc','mag']){
      const page=await b.newPage({hasTouch:mobile,viewport:mobile?{width:740,height:360}:{width:1100,height:640}});
      await page.goto(url);
      await page.waitForFunction(()=>typeof CX!=='undefined'&&!!CX);
      const r=await page.evaluate(c=>{
        startGame(null,c);G.run=false;G.cut=null;LATER.length=0;S.lv=70;calc();openPanel('char');
        const panel=$('pl');
        return {text:panel.innerText,overflow:panel.scrollWidth-panel.clientWidth,
          labels:Object.values(MODT).join(' ')+Object.keys(SK).filter(inCls).map(id=>skHTML(id).replace(/<h4>.*?<\/h4>/g,'')).join(' ')+itemHTML(S.eq.weapon,false)};
      },cls);
      for(const label of ['힘','민첩','활력','지능','생명력','마나','주문력','치명타 확률','치명타 피해'])assert.ok(r.text.includes(label),label);
      assert.equal(r.text.includes('활 피해'),cls==='arc');
      const stale=(r.text+r.labels).match(/.{0,10}(불심|손힘|생기(?!는|며)|온기|NaN|undefined).{0,12}/g);
      assert.deepEqual(stale,null);
      assert.ok(r.overflow<=1,'overflow '+r.overflow);
      console.log(cls,mobile?'mobile':'desktop','OK');
      await page.close();
    }
  }finally{await b.close();}
})();
