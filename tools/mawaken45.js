/* 4·5차 각성 화면 · 연출 스크린숏: node tools/mawaken45.js <폴더> [1|2] [mix|ui] — 페이지 오류 0, 책 그림 21종이 서로 다른지도 본다 */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||'.',GAME=process.argv[3]||'1',WHAT=process.argv[4]||'';fs.mkdirSync(OUT,{recursive:true});const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const TYPE={'.png':'image/png','.html':'text/html'};
(async()=>{const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end();}r.setHeader('Content-Type',TYPE[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r);});await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch();try{const p=await b.newPage({viewport:{width:1280,height:760},deviceScaleFactor:2}),errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://127.0.0.1:'+srv.address().port+(GAME==='2'?'/geonnen/index.html':'/index.html'));await p.waitForFunction(()=>window.GameArt);await p.evaluate(()=>GameArt.ready);
 const shot=n=>p.screenshot({path:path.join(OUT,GAME+'-'+n+'.png')});
 await p.evaluate(two=>{const G=two?g2NewGame():newGame();if(two)for(const id of G2_CH){const st=chs(id);st.done=true;for(const x of g2ChDef(id).beats)st.b[x.id]=1;}else{for(const c of CHAPTERS){const s=chs(c.id);s.done=true;}S.tagUnlocked=true;S.lampLit=true;}
   S.state='play';S.talk=null;S.lv=232;S.awpv={seon:3,bran:3};S.aw={seon:{1:'done',2:'done',3:'done'},bran:{1:'done',2:'done',3:'done'}};S.awHint=1;
   window.build=(ch,pis)=>{pis.forEach((pi,i)=>{const P0=AW_PATHS[ch.id]['aw'+(i+1)][pi];for(const s of SKILLS[ch.id])if(s.tab==='aw'+(i+1)&&s.bk===P0.k&&AWP[s.id]&&['core','ult','act'].includes(AWP[s.id].slot))ch.sk[s.id]=12;});calc(ch);};
   build(C.seon,[0,0,2]);if(!two)build(C.bran,[1,0,0]);S.awb={};AW45.BOOK.forEach((x,i)=>S.awb[x.key]=[3,5,1,2,0,4,3,1,2,0,1,2,3,2,1,3,1,1,0,2][i]);
   S.inv.use={hp3:20,mp3:20,bk4_t2:2,bk4_g1:1,bk5_all:1,bk5_v2:3,bk_page:86};
   loadMap(two?'g2f_w24':'hb200',null);for(const id in C){calc(C[id]);C[id].hp=C[id].st.hpMax;}S.talk=null;S.state='play';toasts=[];},GAME==='2');
 await sleep(900);await p.evaluate(()=>{S.talk=null;S.state='play';toasts.length=0;});
 const same=await p.evaluate(()=>{const seen={};let dup=0;for(const id in ITEMS)if(ITEMS[id].aw45){const k=icon(id).toDataURL();if(seen[k])dup++;seen[k]=id;}return dup;});assert.equal(same,0,'같은 책 그림');
 if(WHAT!=='mix'){
  for(const who of GAME==='2'?['seon']:['seon','bran'])for(const [st,sel] of [['aw4','e1'],['aw4','cap'],['aw5','m12'],['aw5','v2']]){await p.evaluate(([who,st,sel])=>{P.cur=who;P.inv=1e9;S.win='skill';S.skPage='aw';S.skStage=st;S.skSel=AW45.cell(C[who],sel).id;},[who,st,sel]);await sleep(150);await shot('win-'+who+'-'+sel);}
  await p.evaluate(()=>{S.skPage='aw';S.skStage='aw1';S.skSel=null;});await sleep(150);await shot('win-aw1');
  await p.evaluate(()=>{P.cur='seon';S.win='inv';S.winTab='use';usePotion('bk4_t2');});await sleep(150);await shot('read');
  await p.evaluate(()=>{usePotion('bk_page');S._swapSel='bk4_u1';});await sleep(150);await shot('swap');await p.evaluate(()=>{S.win=null;S.awbPick=null;});}
 if(WHAT!=='ui'){
  const keys=await p.evaluate(()=>Object.keys(AW45.PAIRS));const AT={nova:.4,pillar:.4,multi:.42,chain:.45,screen:.42,field:1.2,rain:.9};
  const list=[...keys.map(k=>['mix',k]),['cap',''],['all',''],['echo',''],['tail','']];
  for(const [k,key] of list){if(process.argv[5]&&!(k+key).match(process.argv[5]))continue;await p.evaluate(([k,key])=>{const G=M.ground||20;for(const e of enemies)e.gone=true;enemies.length=0;vfx.length=0;tq.length=0;floats.length=0;dmgs.length=0;const ch=A();P.inv=1e9;P.face=1;S.awb={};for(const x of AW45.BOOK)S.awb[x.key]=5;
     const kind=Object.keys(MOBS).find(id=>MOBS[id].lv>=150&&!MOBS[id].fly);for(let i=0;i<5;i++){const e=mkMob(kind,3,3,null);e.x=P.x+60+i*34;e.y=P.y+P.h-e.h;e.hp=e.hpMax=1e12;e.d=Object.assign({},e.d,{spd:0,atk:0});e.mak=0;e.spawnFx=0;enemies.push(e);}
     ch.cd={};ch.L=1e6;ch.hp=ch.st.hpMax;if(k==='mix'){const [a,b]=key.split('+');AW45._test.mixCast(ch,AW45.PAIRS[key],3,enemies[2],a,b);}
     if(k==='cap'||k==='all'){ch.keys.A=AW45.cell(ch,k).id;useSkill('A');}if(k==='echo')AW45._test.echo(ch,AW45.slotOf(ch,1,'core'),.5);if(k==='tail')AW45._test.tail(ch,AW45.slotOf(ch,3,'ult'),3,10);},[k,key]);
   const at=k==='mix'?AT[await p.evaluate(k=>AW45.PAIRS[k].f,key)]:{cap:.4,all:1.1,echo:.2,tail:1.6}[k];await sleep(at*1000);
   await p.locator('canvas').first().screenshot({path:path.join(OUT,GAME+'-fx-'+k+(key?'-'+key.replace('+','_'):'')+'.png')});}}
 assert.deepEqual(errs,[],errs.join('\n'));console.log('mawaken45 OK');}finally{await b.close();srv.close();}})().catch(e=>{console.error(e);process.exit(1);});
