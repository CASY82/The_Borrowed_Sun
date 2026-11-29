// 엔딩 후 허브: 뱃길 목록·이동·귀환 쪽지·덧붙인 장 1·시험 장소(처음의 그림자, 등 지키기)·부활 위치·바르트 고레벨 상점·고레벨 장비 정의
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage({viewport:{width:1100,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const bad=[];toast=()=>{};hurtPlayer=()=>{};newGame();for(const c of CHAPTERS){chs(c.id).started=true;chs(c.id).done=true;}S.gameClear=true;S.tagUnlocked=true;S.lv=120;S.coins=1e7;for(const id in C)calc(C[id]);
 for(const T of [15,20,34])for(const k of ['hook','chain','hat','coat','boots','ring'])if(!ITEMS[k+'t'+T])bad.push('장비 없음 '+k+T);if(!ITEMS.hookt20v3)bad.push('변형 없음');
 const steps=n=>{for(let i=0;i<n;i++)step(1/60);};loadMap('town',null);S.state='play';steps(30);
 for(const id of ['miru','ina'])if(!visNPCs().some(n=>n.id===id))bad.push('허브 NPC '+id);
 const L=ferryList();if(L.length<8)bad.push('뱃길 '+L.length);let lastTalk=null;talk=(w,n,l,c,after)=>{lastTalk={l,c};if(after)after();};
 npcTalk('ina');if(!lastTalk||!lastTalk.c||lastTalk.c.length<3)bad.push('이나 뱃길 대화');
 const f9=L.find(o=>o.to==='hf_lavastair');f9&&lastTalk.c.find(c=>c.label===f9.label)?0:0;goMap('hf_lavastair');steps(60);if(M.id!=='hf_lavastair')bad.push('뱃길 이동 '+M.id);
 S.inv.use.ret1=1;usePotion('ret1');steps(60);if(M.id!=='town')bad.push('귀환 쪽지 → '+M.id);
 qAccept('ep01');for(const n of ['nel','bart','ina'])npcTalk(n);if(!qReady('ep01'))bad.push('ep01');completeQuest('ep01');
 S.aw={seon:{1:'done',2:'done'},bran:{1:'done',2:'done'},prog:{}};qAccept('aw3s');goMap('aw_pillar');steps(60*3);if(M.id!=='aw_pillar')bad.push('pillar 이동 '+M.id+' '+S.state);const bs=enemies.find(e=>e.d.id==='awshadow');if(!bs)bad.push('그림자 없음');else{bs.hp=0;harvest(bs,true);steps(20);if(!qReady('aw3s'))bad.push('aw3s 진행');}
 qAccept('aw3b');goMap('aw_ledger');steps(60);for(let i=0;i<62;i++)steps(60);if(!qReady('aw3b'))bad.push('aw3b 진행 '+S.guardT);
 loadMap('hf_lavastair',null);S.state='dead';respawn();if(M.id!=='town')bad.push('부활 위치 '+M.id);
 S.shopList=HUB_SHOP();if(!S.shopList.includes('hp4'))bad.push('바르트 hp4');
 return bad;});
console.log(r.length?r.join('\n'):'(문제 없음)');const ok=!r.length&&!errs.length;console.log(ok?'PASS':'FAIL '+[...new Set(errs)].join(' | '));await b.close();process.exit(ok?0:1);})();
