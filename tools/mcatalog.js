/* 아이템 도감 「떨어뜨리는 몬스터」 화면 · 사용: node tools/mcatalog.js 출력폴더 */
const {chromium}=require('playwright'),path=require('path'),out=process.argv[2]||'/tmp';
(async()=>{const b=await chromium.launch();
const shots=[['index.html','mat_f05','1',0],['index.html','hatt16','2',0],['index.html','my_s2','3',0],['index.html','lg4_coat','4',1],['geonnen/index.html','g2_d5_coat','5',0],['geonnen/index.html','hookt20','6',0]];
await Promise.all(shots.map(async([p,id,n,phone])=>{const pg=await b.newPage({viewport:phone?{width:390,height:760}:{width:1100,height:640},deviceScaleFactor:2});
 await pg.goto('file://'+path.resolve(__dirname,'..',p));
 await pg.evaluate(async([g2,id])=>{await GameArt.ready;g2?g2NewGame():newGame();step(1/60);S.state='play';S.talk=null;S.win=null;S.lv=g2?42:63;ItemCatalog.open();
  const i=document.querySelector('#catalog input');i.value=id;i.oninput();[...document.querySelectorAll('#catalog article button')].find(x=>x.textContent.includes(ITEMS[id].name)).click();},[p[0]==='g',id]);
 await pg.screenshot({path:out+'/cat'+n+'.png'});}));await b.close();})();
