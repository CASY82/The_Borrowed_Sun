/* 1탄 백 층 등대 층별 처치 시간 — node tools/mtower-ttk.cjs [index.html] [--real] [--floors=1,2,10] [--json=파일]
   조건은 mboss-ttk와 같다(그 레벨 장비 · 무적 봇 · 가장 가까운 목표에 붙어서 스킬/기본 공격). 층 레벨 = 캐릭터 레벨.
   (원래 머리말) 1탄 필드 보스(사냥터 F01~F25 · 지역 사냥터 · 사냥 구역 맨 끝 hb*_3) 처치 시간 측정 — node tools/mboss-ttk.cjs [index.html] [--refill] [--only=맵id,맵id] [--json=파일]
   조건: 보스 레벨 = 캐릭터 레벨, 그 사냥터 장비(가장 높은 단계 6부위, 강화 0), AP는 장비 조건만큼 민첩 · 나머지 힘,
   배울 수 있는 스킬 전부 최고 레벨(= 시너지 전부), 레벨에 맞는 각성 완료, 공격 액티브 8칸(높은 줄 우선),
   무적 · 보스에 붙어서 재사용 끝난 스킬을 0.25초에 하나씩(사람 손 빠르기) 쓰고 남는 틈엔 기본 공격. 다른 몹은 치운다.
   --real 이면 실제 플레이에 가까운 조건: 그 레벨 SP(레벨당 3 + 장 보상 36)만큼만 기본 공격 줄·각성 첫 갈래·소환에 찍고, 10초 중 3초는 피하고 물약 먹느라 공격 못 함(가동 70%),
   광이 절반 아래면 등대 기름(광 +100, 2초에 한 병)과 청구, 빚이 한도 60% 넘으면 갚기, 보스가 부른 졸개는 남겨 둠(거둔 빛). 시간 상한 1200초.
   --refill 이면 광/빚을 매 프레임 채움(자원 무시 최댓값). 기본은 실제 자원 규칙. 600초 넘으면 '>600'. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const REAL=process.argv.includes('--real'),UP=REAL?0.7:1,TMAX=REAL?1200:600;
const file=process.argv.find((a,i)=>i>1&&a.endsWith('.html'))||'index.html',REFILL=process.argv.includes('--refill');
function load(file){const noop=()=>{};const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const st=new Map(),c={console:{log:noop,warn:noop,error:noop},document,Image:class{},localStorage:{getItem:k=>st.has(k)?st.get(k):null,setItem:(k,v)=>st.set(k,String(v)),removeItem:k=>st.delete(k),clear:()=>st.clear()},performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:()=>0,setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);return x=>vm.runInContext(x,c);}
const run=load(path.resolve(file));
run(`const REAL=${REAL},TMAX=${TMAX},UP=${UP},NOWALK=${process.argv.includes('--teleport')},SPD=${(process.argv.find(a=>a.startsWith('--spd='))||'--spd=130').slice(6)};toast=()=>{};save=()=>{};
`+"function ttkSetup(lv,who){newGame();S.state='play';S.talk=null;S.win=null;\n  const F={};S.lv=lv;S.awpv={seon:3,bran:3};S.aw={seon:{},bran:{}};for(const w of ['seon','bran'])for(const n of [1,2,3])if(lv>=[30,70,100][n-1])S.aw[w][n]='done';\n  if(P.cur!==who){P.cur=who;}const ch=C[who];let t=F.tiers?Math.max(...F.tiers):0;if(!t){for(let k=1;k<=60;k++)if(ITEMS['hatt'+k]&&ITEMS['hatt'+k].reqLv<=lv)t=k;}\n  const gear={weapon:who==='seon'?'hookt'+t:'chaint'+t,hat:'hatt'+t,coat:'coatt'+t,boots:'bootst'+t,ring:'ringt'+t};ch.eq={};\n  let dex=4;for(const id of Object.values(gear)){const it=ITEMS[id];if(!it)continue;dex=Math.max(dex,gearRequirements(it).dex||4);}\n  const ap=5*(lv-1);ch.ap={str:Math.max(0,ap-(dex-4)),dex:dex-4,light:0,health:0};ch.apFree=0;\n  for(const id of Object.values(gear)){const it=ITEMS[id];if(it)ch.eq[it.slot]=id;}\n  ch.sk={};const can=s=>awOpen(ch,s.tab)&&skReq(s)!=null&&lv>=skReq(s);\n  if(!REAL){for(const s of SKILLS[who])if(can(s))ch.sk[s.id]=Math.min(s.max||20,lv-skReq(s)+1);}\n  else{/* \uadf8 \ub808\ubca8\uc5d0 \uac00\uc9c4 SP\ub9cc\ud07c: \uae30\ubcf8 \uacf5\uaca9 \uc904 + \uac01\uc131\ub9c8\ub2e4 \uccab \uacf5\uaca9 \uac08\ub798(atk0) + \uc18c\ud658 \ud558\ub098. \ubc29\uc5b4\u00b7\ud328\uc2dc\ube0c\u00b7\ub2e4\ub978 \uac08\ub798\ub294 \uc548 \ucc0d\uc74c */\n    const pick=SKILLS[who].filter(s=>can(s)&&(ROWS[s.tab]?(s.branch==='atk0'):s.tab==='atk'));\n    let sp=3*(lv-1)+Math.round(36*Math.min(1,lv/60));const cap=s=>Math.min(s.max||20,lv-skReq(s)+1);\n    for(const s of pick){ch.sk[s.id]=1;sp--;}\n    for(let guard=0;sp>0&&guard<5000;guard++){let any=false;for(const s of pick.slice().sort((a,b)=>skReq(b)-skReq(a))){if(sp<=0)break;if(ch.sk[s.id]<cap(s)){ch.sk[s.id]++;sp--;any=true;}}if(!any)break;}}\n  calc(ch);ch.hp=ch.st.hpMax;ch.L=ch.st.Lmax;ch.cd={};ch.buf={};\n  const acts=SKILLS[who].filter(s=>s.active&&rank(ch,s.id)&&!/^(ward|mend|beacon|guard|collat|intim|flare)$/.test(s.id)&&!(s.branch&&/^(def|pas)/.test(s.branch))).sort((a,b)=>skReq(b)-skReq(a));\n  const K=['A','S','X','C','A2','S2','X2','C2'];ch.keys={};K.forEach((k,i)=>ch.keys[k]=acts[i]?acts[i].id:null);\n  return {ch,K,lv};}\n"+`
function twTtk(f,who){const F0=twFloor(f);const o=ttkSetup(F0.lv,who),ch=o.ch;S.flags=S.flags||{};S.ch=S.ch||{};S.ch.p3c12={done:true};
  twRun=null;twStart(Math.floor((f-1)/10),'first',f);if(twRun)twRun.fEnd=f;S.fade=0;S.fadeTo=null;loadMap(twMapOf(Math.floor((f-1)/10)),null);
  let t=0,gcd=0,potT=0;const R=twRun;R.cT=0;
  while(t<TMAX&&R.phase!=='done'&&R.phase!=='fail'){const on=(t%10)<10*UP;ch.hp=ch.st.hpMax;ch.out=0;ch.down=false;if(S.state!=='play')S.state='play';S.win=null;
    let tg=null;if(R.shard){const dx=R.shard.x-P.w/2-P.x,dy=R.shard.y-P.h/2+4-P.y,d=Math.abs(dx)+Math.abs(dy)*1.5;if(d>8&&!NOWALK){const s=Math.min(1,SPD/60/d);P.x+=dx*s;P.y+=dy*s;}else{P.x+=dx;P.y+=dy;}}
    else{let best=1e9;for(const e of enemies){if(e.gone||!e.twMob||e.twDecoy||e.twFake&&false)continue;const d=Math.abs(e.x-P.x)+Math.abs(e.y-P.y);if(d<best){best=d;tg=e;}}
      if(tg){P.face=tg.x>P.x?1:-1;const tx=tg.x+(P.face>0?-P.w+2:tg.w-2),ty=tg.y+tg.h-P.h,dx=tx-P.x,dy=ty-P.y,d=Math.abs(dx)+Math.abs(dy)*1.5;if(d>36&&!NOWALK){const s=Math.min(1,SPD/60/d);P.x+=dx*s;P.y+=dy*s;if(Math.hypot(tg.x-P.x,tg.y-P.y)>60)tg=null;}else{P.x=tx;P.y=ty;}}}
    if(R.boss&&R.boss.twStamp){const s=R.boss.twStamp,[c,r]=s.pts[s.n];P.x=c*TS+8-P.w/2;P.y=(r+1)*TS-P.h;}
    P.vx=P.vy=0;P.onGround=true;
    if(REAL){potT-=1/60;if(ch.L<ch.st.Lmax*0.5&&potT<=0){S.inv.use.mp4=99;usePotion('mp4');potT=2;}if(ch.L<ch.st.Lmax*0.5&&(ch.debtless||ch.D+CLAIM_DEBT<=ch.limit))pressed.claim=true;if(ch.D>ch.limit*0.6)pressed.repay=true;}
    else{ch.L=ch.st.Lmax;if('D' in ch)ch.D=0;}
    gcd-=1/60;if(on&&gcd<=0&&tg)for(const k of o.K)if(ch.keys[k]&&!(ch.cd[ch.keys[k]]>0)){const b=ch.cd[ch.keys[k]]||0;try{useSkill(k);}catch(err){}if((ch.cd[ch.keys[k]]||0)>b){gcd=0.25;break;}}
    pressed.attack=on&&!!tg;step(1/60);for(const k in pressed)pressed[k]=false;if(S.state==='talk'){S.talk=null;S.state='play';}t+=1/60;}
  return {f,lv:F0.lv,type:F0.type,t:R.phase==='done'?Math.round(R.t):'>'+Math.round(R.t),ok:R.phase==='done',limit:Math.round(R.limit),kills:R.kills};}
`);
const FL=((process.argv.find(a=>a.startsWith('--floors='))||'').slice(9)||'1,2,3,4,5,6,7,8,9,10').split(',').map(Number);
const rows=[];for(const f of FL){const r={f};for(const who of ['seon','bran']){const x=JSON.parse(run(`JSON.stringify(twTtk(${f},'${who}'))`));Object.assign(r,{lv:x.lv,type:x.type,limit:x.limit});r[who]=x.t;}
  rows.push(r);console.log([String(f).padStart(3)+'층',r.type.padEnd(8),'Lv'+r.lv,'제한 '+r.limit+'s','세온 '+r.seon+'s','브란 '+r.bran+'s'].join('  '));}
const J=(process.argv.find(a=>a.startsWith('--json='))||'').slice(7);if(J)fs.writeFileSync(J,JSON.stringify(rows));
