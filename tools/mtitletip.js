// 칭호 효과 상자: 능력치 창 칭호 칸에 커서/터치 → 효과·얻은 곳 상자 · 네 번째 보증인 교대 회복 · 1탄·2탄
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const out=process.env.SHOT||'';let bad=[],errs=[];
for(const [g,file] of [['sun1','../index.html'],['sun2','../geonnen/index.html']]){const p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:out?2:1});p.on('pageerror',e=>errs.push(g+': '+e.message));
 await p.goto('file://'+path.resolve(__dirname,file));await p.waitForTimeout(900);
 const r=await p.evaluate(()=>{const bad=[];toast=()=>{};newGame();S.state='play';
  for(const t of ['장부를 덮은 사람','셈날','등대 중턱','네 번째 보증인'])giveTitle(t);S.title='장부를 덮은 사람';for(const id in C)calc(C[id]);
  if(TITLE_FX['등대 중턱'])bad.push('등대 칭호 효과칸에 얻은 곳이 섞임');if(titleHow('셈날')!=='몬스터 1,000마리를 거둔다')bad.push('얻은 곳');
  // 네 번째 보증인: 교대 회복
  S.title='네 번째 보증인';S.tagUnlocked=true;const ids=Object.keys(C);const o=ids.find(i=>i!==P.cur);if(o){C[o].hp=1;updateTQ(1/60);P.cur=o;updateTQ(1/60);if(!(C[o].hp>1))bad.push('교대 회복 없음 '+C[o].hp);}
  S.title='장부를 덮은 사람';S.win='stat';return bad;});
 bad=bad.concat(r.map(x=>g+': '+x));
 const R=await p.evaluate(()=>{const r=hudC.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height};});const mv=(x,y)=>p.mouse.move(R.x+x*R.w/960,R.y+y*R.h/540);
 await mv(460,110);await p.waitForTimeout(300);
 const shown=await p.evaluate(()=>{let hit=false;const o=drawTitleTip;drawTitleTip=function(){hit=true;return o.apply(this,arguments);};drawWin();drawTitleTip=o;return hit;});if(!shown)bad.push(g+': 커서 올려도 상자 없음');
 if(out)await p.screenshot({path:out+'-'+g+'-hover.png'});
 await mv(200,300);await p.waitForTimeout(200);
 const hidden=await p.evaluate(()=>{let hit=false;const o=drawTitleTip;drawTitleTip=function(){hit=true;};drawWin();drawTitleTip=o;return !hit;});if(!hidden)bad.push(g+': 커서 치워도 상자 남음');
 await p.evaluate(()=>{S.title='셈날';});await mv(460,110);await p.waitForTimeout(300);if(out)await p.screenshot({path:out+'-'+g+'-noeffect.png'});
 await p.close();}
console.log(bad.length?bad.join('\n'):'(문제 없음)');const ok=!bad.length&&!errs.length;console.log(ok?'PASS':'FAIL '+[...new Set(errs)].join(' | '));await b.close();process.exit(ok?0:1);})();
