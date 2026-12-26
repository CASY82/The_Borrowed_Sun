const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME});
 try{
  const page=await browser.newPage();
  await page.goto('file://'+path.resolve(__dirname,'../jieun/index.html'));
  console.log(await page.evaluate(async()=>{
   await JArt.ready;
   fade=f=>f();startGame(null,'war','검사');G.run=false;G.cut=null;S.lv=70;calc();
   const check=(v,m)=>{if(!v)throw Error(m);};
   check(UQ.length===107&&RN.length===24&&RW.length===52,'count');
   check(dreamUniques.length===8&&dreamRunes.length===4,'exclusive');
   const images=new Set();
   for(let i=39;i<UQ.length;i++){
    const it=mkUnique(i,70);
    images.add(JArt.item(it).url);
    check(it.n===UQ[i][0]&&!itemHTML(it,false).includes('undefined'),it.n);
    for(const [k] of it.af)check(MODT[k],k);
   }
   for(const rune of dreamRunes)images.add(JArt.small({rune}).url);
   for(let i=16;i<RW.length;i++){
    const [name,seq,[b],lv]=RW[i],it=mkBase(b,8,70);
    check(seq.length<=BASE[b].soc,name);
    it.soc=seq.length;it.q='normal';it.echo=1;
    for(const s of seq){
     const k=RN.findIndex(r=>r[0]===s);
     check(k>=0&&RN[k][1]<=lv,name);
     S.runes[k]=1;socketIn(it,'r'+k);
    }
    check(it.rw===i&&itemHTML(it,false).includes(name)&&itemMods(it).M.resAll===(itemMods({...it,echo:0}).M.resAll||0)-5,name);
    images.add(JArt.small({word:i}).url);
   }
   check(images.size===108,'art '+images.size);
   let echo=0,peak=0;S.opt.filt=2;
   for(let i=0;i<10000;i++){
    check(!dreamUniques.includes(genItem(70,'unique').uq)&&rollRune(85)<20,'exclusive leaked');
    if(i>=1000)continue;
    const it=genItem(70,'normal',{b:'sword'}),m=genItem(70,'magic',{b:'body'}),r=genItem(70,'rare',{b:'bow'});
    if(it.echo){echo++;check(!it.sup&&dropShown({it})&&itemMods(it).M.wpnP===20,'echo');}
    const a=m.af.find(x=>x[4]);
    if(a){peak++;check(dropShown({it:m})&&a[1]>AFX[a[2]].t[a[3]][1],'magic');}
    check(scMax(m)===10&&scMax(r)===20&&r.af.some(x=>x[4]&&x[1]===AFX[x[2]].t[x[3]][1]),'rare');
   }
   check(echo&&peak&&!runeUp(19),'generation');
   let out=[];dropAt=(x,y,d)=>out.push(d);
   S.rift.best=5;S.rift.gift=0;
   const exclusive=d=>dreamUniques.includes(d.it?.uq);
   riftLoot(1,1,5,false);check(!out.some(d=>exclusive(d)||d.rune>=20),'late');
   out=[];riftLoot(1,1,5,true);check(out.filter(exclusive).length===1&&S.rift.gift===5,'first');
   S.runes[23]=4;S.bag=[fin(mkUnique(106,70))];
   const restored=fixSave(JSON.parse(JSON.stringify(S)));
   check(restored.runes[23]===4&&restored.bag[0].uq===106,'save');
   return {images:images.size,recipes:36,rolls:10000,echo,peak};
  }));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
