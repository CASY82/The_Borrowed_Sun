const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
 try{
 for(const file of ['index.html','geonnen/index.html']){
  const p=await browser.newPage({hasTouch:true,isMobile:true});
  await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
  await p.goto('file://'+path.resolve(file));
  /* 스킬 칸 묶음 버튼(1차 각성 뒤)이 숨은 때와 보이는 때 모두 */
  for(const open of [0,1]){if(open){await p.evaluate(()=>{awSt().seon[1]='done';});await p.waitForFunction(()=>!document.querySelector('[data-k="slotPage"]').hidden);}
  for(const [width,height] of [[320,568],[360,800],[390,844],[430,932],[540,900],[550,330],[568,320],[600,400],[667,375],[844,390],[932,430],[1024,768]]){
   await p.setViewportSize({width,height});
   const result=await p.evaluate(()=>{
    const pad=document.querySelector('#pad'),list=[...pad.querySelectorAll('button')].filter(b=>!b.hidden);
    const rect=k=>pad.querySelector('[data-k="'+k+'"]').getBoundingClientRect();
    const [d,j,a]=['dash','jump','attack'].map(rect);
    const overlap=list.some((b,i)=>{const r=b.getBoundingClientRect();return list.slice(i+1).some(t=>{const q=t.getBoundingClientRect();return q.left<r.right&&q.right>r.left&&q.top<r.bottom&&q.bottom>r.top})});
    return {overlap,width:pad.scrollWidth-pad.clientWidth,aligned:d.y===j.y&&j.y===a.y&&j.left-d.right<=6&&a.left-j.right<=6&&a.width>j.width*1.9&&d.width>=39&&a.bottom===pad.getBoundingClientRect().bottom,buttons:list.length,span:pad.getBoundingClientRect().bottom-document.querySelector('.stage').getBoundingClientRect().top};
   });
   assert.ok(!result.overlap&&result.width===0&&result.aligned&&result.buttons===(file.startsWith('geo')?22:17)+open&&result.span<=height+1,JSON.stringify({file,open,viewport:width,...result}));
  }}
  await p.setViewportSize({width:390,height:844});
  for(const k of ['attack','jump','dash']){
   const b=p.locator('#pad [data-k="'+k+'"]');await b.scrollIntoViewIfNeeded();
   const r=await b.boundingBox();await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();
   assert.ok(await p.evaluate(k=>keys[k],k),k);await p.mouse.up();assert.ok(!await p.evaluate(k=>keys[k],k));
  }
  const client=await p.context().newCDPSession(p);
  const points=await p.evaluate(()=>['left','attack','jump'].map((k,id)=>{
   const r=document.querySelector('#pad [data-k="'+k+'"]').getBoundingClientRect();
   return {x:r.x+r.width/2,y:r.y+r.height/2,id};
  }));
  const touch=(type,touchPoints)=>client.send('Input.dispatchTouchEvent',{type,touchPoints});
  for(let n=1;n<=3;n++)await touch('touchStart',points.slice(0,n));
  assert.ok(await p.evaluate(()=>keys.left&&keys.attack&&keys.jump));
  await touch('touchEnd',[]);
  assert.ok(await p.evaluate(()=>!keys.left&&!keys.attack&&!keys.jump));
  console.log(file,'PASS');await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
