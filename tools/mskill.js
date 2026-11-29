// 스킬 72개: desc NaN 없음 · 각성 잠금 · 시험 흐름(aw1s/aw1b) · 1부 12장 문 · 각성 스킬 전부 시전 · 묶음 전환 · 저장 왕복
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage({viewport:{width:1100,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const bad=[];toast=()=>{};hurtPlayer=()=>{};newGame();
 for(const who of ['seon','bran'])for(const s of SKILLS[who])for(let l=1;l<=s.max;l++){const t=s.desc(l);if(/NaN|undefined/.test(t))bad.push(who+' '+s.id+' l'+l+' '+t);}
 if(SKILLS.seon.length!==36||SKILLS.bran.length!==36)bad.push('스킬 수 '+SKILLS.seon.length+'/'+SKILLS.bran.length);
 S.lv=45;S.tagUnlocked=true;for(const id in C){calc(C[id]);C[id].spFree=50;}chs('c10').done=true;
 if(canLearn(C.seon,skDef(C.seon,'s1_lens'))!=='각성 시험 필요')bad.push('잠금 '+canLearn(C.seon,skDef(C.seon,'s1_lens')));
 // 문 막힘
 loadMap('c11yard',null);S.state='play';let talked=false;const _t=talk;talk=(...a)=>{talked=true;};useThing({k:'portal',p:{to:'c12hall'}});talk=_t;if(!talked||S.fadeTo)bad.push('문 막힘 실패');
 // 시험 aw1s
 loadMap('town',null);S.state='play';awStart('seon',1);if(!qActive('aw1s'))bad.push('aw1s 시작');P.cur='seon';
 for(let i=0;i<40;i++){QCTX=null;qBump('harvest',1,{who:'seon',mob:'x',map:'town'});}if(qSt('aw1s').step!==1)bad.push('aw1s 단계 '+qSt('aw1s').step);
 S.spent=0;for(let i=0;i<30;i++){C.seon.L=60;trySpend(C.seon,10);}S.spent=0;step(1/60);for(let i=0;i<40;i++)step(1/60);if(!qReady('aw1s'))bad.push('aw1s 준비 '+S.aw.prog.aw1s_l);
 talk=(w,n,l,c,after)=>{after&&after();};awFinish('seon',1);if(!awDone('seon',1))bad.push('aw1s 각성');
 awStart('bran',1);P.cur='bran';C.bran.D=35;for(let i=0;i<20;i++)qBump('awk',1,{key:'b_debt'});if(qSt('aw1b').step!==1)bad.push('aw1b 단계');
 for(let i=0;i<20;i++){C.bran.D=20;step(1/60);C.bran.D=10;step(1/60);}for(let i=0;i<40;i++)step(1/60);if(!qReady('aw1b'))bad.push('aw1b 준비 '+S.aw.prog.aw1b_r);awFinish('bran',1);if(!awDone('bran',1))bad.push('aw1b 각성');
 talk=_t;if(canLearn(C.seon,skDef(C.seon,'s1_lens'))==='각성 시험 필요')bad.push('잠금 해제');
 // 각성 스킬 모두 시전
 for(const who of ['seon','bran'])S.aw[who]={1:'done',2:'done',3:'done'};S.lv=200;
 loadMap('hf_lineplain',null);S.state='play';for(let i=0;i<30;i++)step(1/60);
 for(const who of ['seon','bran']){P.cur=who;const ch=C[who];for(const s of SKILLS[who])ch.sk[s.id]=s.max;calc(ch);
   for(const s of SKILLS[who]){if(!s.active)continue;ch.keys.A=s.id;ch.cd[s.id]=0;ch.L=200;ch.D=25;S.H=40;ch.out=0;try{useSkill('A');}catch(e){bad.push('시전 '+s.id+' '+e.message);}for(let i=0;i<20;i++)step(1/60);}}
 for(let i=0;i<60*9;i++)step(1/60);
 // 묶음
 C.seon.keys={A:'lamp',S:null,X:null,C:null,A2:'s1_lens'};swapSlotPage();if(C.seon.keys.A!=='s1_lens'||C.seon.keys.A2!=='lamp')bad.push('묶음 전환');
 save();S.aw={};continueGame();if(!awDone('seon',3))bad.push('저장 aw');
 S.state='play';S.win='skill';S.skPage='aw';S.skTab='aw2';S.aw.seon[2]=null;drawWin();
 return bad;});
await p.waitForTimeout(300);await p.screenshot({path:'ms/skill-aw.png'});
console.log(r.length?r.join('\n'):'(문제 없음)');const ok=!r.length&&!errs.length;console.log(ok?'PASS':'FAIL '+[...new Set(errs)].join(' | '));await b.close();process.exit(ok?0:1);})();
