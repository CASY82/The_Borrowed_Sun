// 대화 표시: 모든 장 장면을 talk로 흘려 쪽 수·해설 분리·상자 넘침(5줄) 검사, 장면 스크린샷 ms/talk-*.png
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage({viewport:{width:1100,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{const bad=[];let pages=0,narr=0,speech=0;newGame();
 for(const c of CHAPTERS)for(const bt of c.beats)for(const sc of (bt.scene||[]).concat(bt.after||[])){let done=false;const L=Array.isArray(sc[2])?sc[2]:[sc[2]];talk(sc[0],sc[1],L,null,()=>{done=true;});let guard=0;
   while(S.talk&&guard++<200){const T=S.talk;for(const l of T.lines){pages++;if(T.npc===NARR)narr++;else speech++;const W=T.npc===NARR?630:510;if(wrap(l,W,15).length>5)bad.push(c.id+' '+bt.id+' 넘침 '+l.slice(0,30));if(T.npc!==NARR&&/^\(/.test(l)&&/\)$/.test(l))bad.push(c.id+' 괄호 남음 '+l.slice(0,30));}
     const a=T.after;S.talk=null;S.state='play';if(a)a();}if(!done)bad.push(c.id+' '+bt.id+' 끝나지 않음');}
 return {bad,pages,narr,speech};});
await p.evaluate(()=>{S.state='play';const c=CHAPTERS.find(c=>c.id==='p3c11');const e=c.beats.find(b=>b.scene&&b.scene.length).scene[0];talk(e[0],e[1],[e[2]]);});await p.waitForTimeout(2500);await p.screenshot({path:'ms/talk-narr.png'});
await p.evaluate(()=>{advanceTalk();advanceTalk();advanceTalk();});await p.waitForTimeout(2500);await p.screenshot({path:'ms/talk-speech.png'});
console.log('쪽 '+r.pages+' (해설 '+r.narr+' · 대사 '+r.speech+')');console.log(r.bad.length?r.bad.slice(0,20).join('\n'):'(문제 없음)');const ok=!r.bad.length&&!errs.length;console.log(ok?'PASS':'FAIL '+[...new Set(errs)].join(' | '));await b.close();process.exit(ok?0:1);})();
