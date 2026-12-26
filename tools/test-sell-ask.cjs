/* 전설·신화 판매 확인 창: node tools/test-sell-ask.cjs (화면 저장: SHOT=폴더) */
const assert=require('node:assert/strict'),path=require('node:path');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),root=path.resolve(__dirname,'..');
 for(const [name,file] of [['1탄','index.html'],['2탄','geonnen/index.html']]){
  const p=await b.newPage({viewport:{width:1100,height:700},deviceScaleFactor:process.env.SHOT?2:1}),errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+path.join(root,file));await p.waitForTimeout(800);
  const ids=await p.evaluate(()=>{requestAnimationFrame=()=>0;const pick=f=>Object.keys(ITEMS).find(k=>ITEMS[k].type==='equip'&&ITEMS[k].price>0&&!ITEMS[k].starter&&f(ITEMS[k]));
   return {leg:pick(i=>i.legend),my:pick(i=>i.mythic),nor:pick(i=>!i.legend&&!i.mythic)};});
  assert.ok(ids.leg&&ids.my&&ids.nor);
  await p.evaluate(()=>{window.T={open(eq){S.state='play';S.talk=null;S.lv=250;S.coins=0;S.inv.equip=eq;S.win='shop';S.shopList=['hp1'];S.shopTab='sell';S.sellTab='equip';S.tradePages={};sellAsk=null;renderHUD();},
    n:()=>S.inv.equip.length,esc(){pressed.esc=true;step(0.016);pressed.esc=false;renderHUD();},at(x,y){for(let i=S.hits.length-1;i>=0;i--){const h=S.hits[i];if(x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h){if(h.fn)h.fn();break;}}renderHUD();}};});
  const T=(k,...a)=>p.evaluate(([k,a])=>T[k](...a),[k,a]),ask=()=>p.evaluate(()=>!!sellAsk),coins=()=>p.evaluate(()=>S.coins);
  const rowAt=i=>[660,38+78+6+43*i+13],YES=[395,331],NO=[545,331];
  /* 목록은 레벨순으로 섞이므로 물건으로 줄을 찾는다 */
  const rowOf=async id=>rowAt(await p.evaluate(id=>bagRows('equip').findIndex(r=>iid(r.id)===id),id));
  for(const g of ['leg','my']){const R=ids[g];
   await T('open',[{id:ids[g],q:1,en:3},ids.nor]);
   await T('at',...await rowOf(R));assert.equal(await ask(),true,name+g+' 물음');assert.equal(await T('n'),2);
   if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'/'+name+'-'+g+'.png'});
   await T('at',...await rowOf(ids.nor));assert.equal(await T('n'),2,'뒤 목록은 눌리지 않는다');assert.equal(await ask(),true);
   await T('at',...NO);assert.equal(await ask(),false);assert.equal(await T('n'),2);
   await T('at',...await rowOf(R));await T('esc');assert.equal(await ask(),false);assert.equal(await p.evaluate(()=>S.win),'shop','취소 키는 물음만 닫는다');assert.equal(await T('n'),2);
   await T('at',...await rowOf(R));const v=await p.evaluate(()=>sellAskPrice(S.inv.equip[0]));await T('at',...YES);assert.equal(await T('n'),1);assert.equal(await coins(),v,'적힌 값만큼 받는다');
   await T('at',...await rowOf(ids.nor));assert.equal(await T('n'),0,'일반 장비는 바로 팔린다');
   await T('open',[{id:ids[g],locked:true}]);await T('at',...await rowOf(R));assert.equal(await ask(),false,'잠긴 장비는 묻지도 팔지도 않는다');assert.equal(await T('n'),1);
   await T('open',[ids[g],ids.nor]);await p.evaluate(()=>{bulkSell('eq0');bulkSell('eq1');});assert.equal(await p.evaluate(()=>S.inv.equip.join()),ids[g],'일괄 판매에서 빠진다');
   await T('open',[ids[g]]);await T('at',...await rowOf(R));await p.evaluate(()=>{S.win=null;step(0.016);});assert.equal(await ask(),false,'상점이 닫히면 물음도 닫힌다');
  }
  assert.deepEqual(errs,[]);console.log(name,'PASS',ids.leg,ids.my);await p.close();}
 await b.close();})().catch(e=>{console.error(e);process.exit(1);});
