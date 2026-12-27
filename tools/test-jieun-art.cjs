const {chromium}=require('playwright');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:720}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>localStorage.setItem('borrowed-sun-geonnen-1','{"clear":true}'));
  await page.goto('file://'+path.resolve(__dirname,'../jieun/index.html'));
  await page.click('text=새로 시작');
  if(process.env.SHOTS)await page.screenshot({path:'/tmp/pick.png'});
  await page.click('#title .cls button:nth-child(1)');
  await page.click('text=떠나기');
  await page.waitForTimeout(650);
  const props=[...fs.readFileSync(path.resolve(__dirname,'../src3/c3_props.js'),'utf8').matchAll(/case'([^']+)'/g)].map(m=>m[1]);
  await page.evaluate(()=>JArt.nightmareReady);
  const result=await page.evaluate(props=>{
    const missing=[],counts={};
    function check(group,id,c){
      counts[group]=(counts[group]||0)+1;
      if(!c||!c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4!==3&&v>100))missing.push([group,id]);
    }
    for(const cls of CLS)for(const an of Object.keys(FR))check('hero',cls+an,JArt.human({id:'me_'+cls},an,0));
    for(const id of ['atk',...Object.keys(SK)])check('skill',id,JArt.skill(id));
    for(const cl of CLS)for(const w of CLASS[cl].wp)for(let t=0;t<BASE[w].n.length;t++)for(const [an,f] of [['idle',0],['walk',.2],['walk',.4],['walk',.6],['walk',.9],['atk',.1],['atk',.7],['cast',.3],['spin',.1],['spin',.4],['roll',.5],['hurt',0],['sit',0]])check('hero',[cl,w,t,an].join(),JArt.human({id:'me_'+cl,key:w+t,wp:w,wt:JArt.held({b:w,t}),off:'shield',ot:JArt.held({b:'shield',t})},an,f));
    const MATPAIR=['fine','old','clay'].map(mat=>JArt.small({mat}).url);UQ.forEach((u,i)=>{if(MATPAIR.includes(JArt.item(mkUnique(i,70)).url))missing.push(['unique-재료 그림',u[0]]);});
    for(let i=0;i<4;i++){const it=genItem(60,'set');check('drop',it.n,JArt.item(it));}
    for(const id in MERC)MERC[id].sk.forEach(([name],i)=>check('merc',name,JArt.merc(id,i)));
    RW.forEach((r,rw)=>check('words',r[0],JArt.item({b:r[2][0],rw})));
    for(const id in NPC)check('npc',id,JArt.human(lookOf(id),'idle',0));
    for(const id in LOOK)check('portrait',id,JArt.human({id},null,0,true));
    for(const kind of props)check('prop',kind,JArt.prop({kind}));
    for(const b in BASE)BASE[b].n.forEach((n,t)=>check('base',n,JArt.item({b,t})));
    UQ.forEach((u,uq)=>check('unique',u[0],JArt.item(mkUnique(uq,70))));
    SETS.forEach((s,i)=>s.p.forEach((p,j)=>check('set',p[0],JArt.item(mkSet(i,j,70)))));
    for(const k in {...POT,...POTX})for(let t=0;t<(POT[k]?.length||1);t++)check('potion',k+t,JArt.item({b:'potion',k,t}));
    for(const qi in QITEM)check('quest',qi,JArt.small({qi}));
    for(const scr of [...SCID,'re'])check('scroll',scr,JArt.small({scr}));
    for(const key of ['in','ash','all']){
      const m=worldPic(key),canvas=mkCanvas(1,1);
      drawMap(canvas,key,false);check('atlas',key,canvas);
      for(const r of m.regs){
        const [x,y]=m.P(r).map(Math.floor);
        if(m.regs[m.own[y*m.w+x]-1]?.id!==r.id)missing.push([key,r.id]);
      }
    }
    for(const mat in MATN)check('material',mat,JArt.small({mat}));
    for(const color in GEMN)for(const grade of [0,1,2])check('gem',color+grade,JArt.small({gem:color+grade}));
    RN.forEach((r,rune)=>check('rune',r[0],JArt.small({rune})));
    const scenes=new Set();
    for(const look of RIFT_LOOK){
      const m={dgn:{id:'d_rift',look},w:120};
      if(!JArt.nightmare(m,0,0))missing.push(['rift',look]);
      scenes.add(CX.getImageData(VW>>1,VH>>1,1,1).data.join());
    }
    counts.rift=RIFT_LOOK.length;
    if(scenes.size!==8||JArt.nightmare({dgn:{id:'d_tide',look:'d_tide'}},0,0))missing.push(['rift','배경 구분']);
    return {counts,missing,sheets:Object.keys(JArt.sheets).length};
  },props);
  console.log(result);
  if(process.env.SHOTS)await page.screenshot({path:'/tmp/world.png'});
  await page.evaluate(()=>{G.cut=null;openPanel('bag');openPanel('skill')});
  await page.waitForTimeout(400);
  if(process.env.SHOTS)await page.screenshot({path:'/tmp/bag.png'});
  await page.evaluate(()=>{closeAll();openPanel('map')});
  await page.waitForTimeout(300);
  if(process.env.SHOTS)await page.screenshot({path:'/tmp/map.png'});
  assert.deepEqual(errors,[]);assert.deepEqual(result.missing,[]);assert.equal(result.sheets,40);
 }finally{await browser.close()}
})();
