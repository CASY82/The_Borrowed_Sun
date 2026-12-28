const h=require('./lib-headless.cjs'),assert=require('node:assert/strict');
for(const game of [1,2]){
 const r=h(game,{storage:h.unlock()});
 r(`${game===1?'newGame()':'g2NewGame()'};S.state='play';S.lv=250;S.talk=null;save=()=>{};toast=()=>{};
 const EM=ElementMaster,emMobKind=Object.keys(MOBS).find(k=>MOBS[k].lv>=5&&!MOBS[k].boss&&!MOBS[k].pack&&MOBS[k].hp>20);
 const emDummy=x=>{const e=mkMob(emMobKind,5,5,null);Object.assign(e,{x:P.x+x,y:P.y,hp:1e8,hpMax:1e8});enemies.push(e);return e;};
 function prepEM(w){P.cur=w;const ch=A();ch.sk={};ch.eq={};ch.ap.dex=400;ch.ap.str=400;calc(ch);return ch;}
 function emPack(){enemies.length=0;floats.length=0;tq=[];return [emDummy(20),emDummy(45),emDummy(60)];}
 function emAdvance(t){for(let i=0;i<Math.ceil(t*60);i++){S.time+=1/60;updateTQ(1/60);}}
 `);
 for(const hero of game===1?['seon','bran']:['seon']){
  const ids=r(`prepEM('${hero}');SKILLS[A().id].filter(s=>s.id.endsWith('_mas')&&s.el!=='guard').map(s=>s.id)`);
  assert(ids.length>=8);
  for(const id of ids){
   assert(r(`(()=>{const ch=A(),id='${id}',s=skDef(ch,id);ch.sk[id]=19;ch.st.awlv=10;
    if(EM.has(ch,s.el))return false;ch.sk[id]=20;
    return EM.has(ch,s.el)&&EM.hint(ch,s)&&refundSP(id)&&!EM.has(ch,s.el)})()`),id);
  }
  assert(r(`(()=>{const ch=A(),keys=['fire','sun','ink','shock','shadow','bind','frost'];
   for(const k of keys){const id='element_ring_'+k;ch.eq.ring=id;calc(ch);
    if(!EM.gear(ch,k)||!OddRelics.pool(ITEMS[id].reqLv).includes(id)||!itemTip(id).join().includes(ITEMS[id].name))return false;
    if(k==='fire'&&burnCap(ch)!==8||k==='sun'&&sunNeed(ch)!==4)return false;
    delete ch.eq.ring;calc(ch);if(EM.gear(ch,k))return false;}
   return true;})()`),'equipment '+hero);
  console.log(game,hero,ids.length,'master nodes, 7 rings');
  assert.equal(r(`(()=>{
   const ch=prepEM('${hero}');let count=0;
   for(let n=0;n<27;n++){
    ch.sk={};
    for(let j=1;j<=3;j++){
     const branch='atk'+(Math.floor(n/3**(j-1))%3);
     const s=SKILLS[ch.id].find(s=>s.tab==='aw'+j&&s.branch===branch&&s.bk);
     if(!s)return -j;ch.sk[s.id]=1;
    }
    for(const [key] of AW45.MIX){
     const c=AW45.cell(ch,key);
     if(!AW45.pairOf(ch,c)||/undefined|NaN/.test(AW45.text(c,1)))return -4;
    }
    count++;
   }return count;
  })()`),27);
 }
 for(const combo of r('Object.keys(EM.reactions)')){
  for(const primed of [false,true]){
   const count=r(`(()=>{const ch=prepEM('seon'),[e,o,p]=emPack(),k='${combo}',[a,b]=k.split('+').map(SkillElements.normalize);
    if(${primed})for(const x of [e,o,p]){x.markT=x.iceT=x.bindT=x.vulnT=S.time+5;x.vulnK=1;for(let i=0;i<3;i++)burnAdd(x,.03,4,0,ch);}
    AW45._test.mixCast(ch,AW45.PAIRS[AW45.pairKey(a,b)],1,e,a,b,k);emAdvance(2);
    return floats.filter(x=>x.t===EM.reactions[k].split(' ·')[0]).length;})()`);
   assert.equal(count,+primed,combo+' '+primed);
  }
 }
 assert(r(`(()=>{const ch=prepEM('seon'),[e,o]=emPack();
 for(const s of SKILLS.seon)if(s.id.endsWith('_mas'))ch.sk[s.id]=20;
 ch.st.crit=100;e.vulnT=S.time+5;e.vulnK=1;
 hitMob(e,1,0);hitMob(e,1,0);if(floats.filter(x=>x.t==='용솟음').length!==1)return false;
 const hp=e.hp;for(let i=0;i<3;i++)EM.solar(ch,e,100);emAdvance(.5);if(hp-e.hp!==35)return false;
 for(let i=0;i<3;i++)applyEl(e,'wind',1);const x=o.x;EM.tick(e,.05);if(o.x===x)return false;
 e.emDirect=100;for(let i=0;i<3;i++)shadowFollow(e,ch,1);emAdvance(.6);
 if(!floats.some(f=>f.t==='잔상'))return false;
 const h0=o.hp;for(let i=0;i<5;i++)burnAdd(e,1,4,0,ch);defeatEnemy(e);return o.hp<h0&&floats.some(f=>f.t==='잔불 폭발');})()`),'events');
 if(game===1)assert(r(`(()=>{const ch=prepEM('bran'),[e,o]=emPack();ch.sk.b1c_mas=20;e.boss=true;
 const hp=e.hp;smash(e,ch,100);return hp-e.hp===150&&1e8-o.hp===45;})()`));
 assert.deepEqual(r.errs,[]);console.log('PASS',game);
}
