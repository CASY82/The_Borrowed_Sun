// 이스터 에그: 엔딩 전 엔딩 소재 비노출 · E01 E03 E04 E07 E08 E13 E15 재현 · 칭호 창
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage({viewport:{width:1100,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const bad=[];toast=()=>{};hurtPlayer=()=>{};newGame();S.state='play';
 for(const m of ['p3c12first','p3c12lusen','hf_sealed'])for(const pk of MAPS[m].picks||[])if(pk.gone&&!pk.gone())bad.push('엔딩 전 노출 '+m+' '+pk.id);
 let last=null;const T0=talk;talk=(w,n,l,c,after)=>{last={l,c};if(after)after();};
 loadMap('salgu',null);for(let i=0;i<7;i++)npcTalk('nono');if(!(S.titles||[]).includes('손등 친구'))bad.push('E01');
 for(const c of CHAPTERS){chs(c.id).started=true;chs(c.id).done=true;}S.gameClear=true;S.tagUnlocked=true;
 for(let i=0;i<1000;i++){const e=mkMob('red',5,5,null);harvest(e,true);}if(!S.titles.includes('셈날'))bad.push('E07');
 loadMap('p3c12first',null);S.state='play';for(const pk of MAPS.p3c12first.picks.filter(x=>/^pil/.test(x.id)))pk.fn();if(!S.inv.equip.some(x=>iid(x)==='egg_ring3'))bad.push('E08');
 S.coins=1000000;loadMap('town',null);npcTalk('bart');if(!S.titles.includes('배급소 주인'))bad.push('E15');
 S.aw={seon:{},bran:{1:'done',2:'done',3:'done'},prog:{}};loadMap('p3c12eira',null);const pk=MAPS.p3c12eira.picks.find(x=>x.id==='ledger4');pk.fn();last.c[0].fn();if(!S.titles.includes('네 번째 보증인'))bad.push('E13');
 loadMap('egg_desk',null);let guard=0;const L0=later;later=(t,fn)=>fn();talk=(w,n,l,c,after)=>{if(c&&guard++<10){const right=CHAPTERS.find(x=>l[0].includes(x.num+'의 제목'));const o=c.find(cc=>cc.label===right.title);o.fn();}else if(after)after();};npcTalk('scribe');
 if(!S.titles.includes('끝까지 읽은 사람'))bad.push('E04 '+guard);talk=T0;later=L0;
 loadMap('tower',null);S.state='play';P.x=TS;P.y=5*TS;keys.up=true;for(let i=0;i<60*4;i++){if(M.id==='tower'){P.x=TS*1.5;P.y=12*TS;P.vy=0;}step(1/60);}keys.up=false;for(let i=0;i<60;i++)step(1/60);if(M.id!=='egg_lens')bad.push('E03 '+M.id);
 S.win='stat';drawWin();return bad;});
console.log(r.length?r.join('\n'):'(문제 없음)');const ok=!r.length&&!errs.length;console.log(ok?'PASS':'FAIL '+[...new Set(errs)].join(' | '));await b.close();process.exit(ok?0:1);})();
