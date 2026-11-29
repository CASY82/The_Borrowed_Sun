// 사냥터 25곳: 로드·스폰·몹 정의·사다리 규칙·Lv20~250 빈틈·필드 보스 출현/거둠·@back 왕복·엘리트·5초 리젠. 스크린샷은 ms/field-<id>.png
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await b.newPage({viewport:{width:1100,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(async()=>{const bad=[],info=[];toast=()=>{};hurtPlayer=()=>{};newGame();S.state='play';
 const cover=new Array(251).fill(0);for(const F of FIELDS)for(let l=F.lv[0];l<=F.lv[1];l++)cover[l]++;for(let l=20;l<=250;l++)if(!cover[l])bad.push('빈 레벨 '+l);
 for(const F of FIELDS){const m=MAPS[F.id];if(!m){bad.push('맵 없음 '+F.id);continue;}
  for(const sp of m.spawns)if(!MOBS[sp.mob])bad.push(F.no+' 몹 없음 '+sp.mob);
  // 사다리: 맨 위 칸은 발판 행(양옆에 발판), 아래 끝 바로 밑은 밟을 수 있는 칸
  const G=m.grid,isC=t=>t==='|'||t==='H';let segs=0;
  for(let c=0;c<m.cols;c++)for(let r=0;r<m.rows;r++){if(!isC(G[r][c])||isC(G[r-1]&&G[r-1][c]))continue;let e=r;while(isC(G[e+1]&&G[e+1][c]))e++;segs++;
    if(!(G[r][c-1]==='='||G[r][c+1]==='='))bad.push(F.no+' 사다리 위 '+c+':'+r);const u=G[e+1]&&G[e+1][c];if(!(u==='#'||u==='='))bad.push(F.no+' 사다리 아래 '+c+':'+e+' '+u);}
  info.push(F.no+' '+F.type+' spawns '+m.spawns.length+' ladders '+segs);
  loadMap(F.id,null);for(let i=0;i<120;i++)step(1/60);
  if(enemies.length<m.spawns.length*0.8)bad.push(F.no+' 몹 수 '+enemies.length);}
 // 필드 보스: F03
 const F3=FIELDS.find(f=>f.no==='F03');S.fb={};loadMap(F3.id,'c11ern');S.state='play';S.talk=null;info.push('state '+S.state+' tq '+tq.length);S.fieldRet={map:'c11ern'};for(let i=0;i<60*4;i++)step(1/60);info.push('after '+S.state+' tq '+tq.length+' fade '+S.fade+' '+S.fadeTo+' map '+M.id+' talk '+(S.talk&&S.talk.lines[0]));const bs=enemies.find(e=>e.d.id===F3.boss.id);if(!bs)bad.push('필드 보스 미출현');
 else{bs.hp=0;harvest(bs,true);for(let i=0;i<30;i++)step(1/60);if(!(S.fb[F3.id]>Date.now()))bad.push('보스 재출현 시각');if(S.bossActive)bad.push('bossActive 남음');}
 // 엘리트 강제
 const e0=enemies.find(e=>!e.gone&&!e.boss);const sp=e0.sp;const pE=M.eliteP;M.eliteP=1;e0.hp=0;harvest(e0,true);if(Math.abs(sp.timer-5)>0.01)bad.push('리젠 '+sp.timer);sp.timer=0.01;P.x=0;for(let i=0;i<10;i++)step(1/60);
 if(!enemies.some(e=>e.elite&&!e.gone))bad.push('엘리트 미생성');M.eliteP=pE;
 // @back
 useThing({k:'portal',p:{to:'@back'}});for(let i=0;i<60;i++)step(1/60);if(M.id!=='c11ern')bad.push('@back → '+M.id);
 // 입구 숨김: 새 게임에서는 F01 입구가 숨어 있어야
 newGame();const ent=MAPS.inkgol.portals.find(q=>q.to==='hf_inkback');if(!ent||!ent.hidden())bad.push('F01 입구 노출');
 return {bad,info};});
console.log(r.info.join('\n'));
for(const id of ['hf_inkback','hf_erncliff','hf_reednorth']){await p.evaluate(id=>{loadMap(id,null);S.state='play';P.x=40*TS;P.y=(M.rows-6)*TS;},id);await p.waitForTimeout(700);await p.screenshot({path:'ms/field-'+id+'.png'});}
console.log(r.bad.length?r.bad.join('\n'):'(문제 없음)');const ok=!r.bad.length&&!errs.length;console.log(ok?'PASS':'FAIL '+[...new Set(errs)].join(' | '));await b.close();process.exit(ok?0:1);})();
