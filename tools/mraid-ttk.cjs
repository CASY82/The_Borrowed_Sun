/* 1탄 레이드(요람섬) 처치 시간·받는 피해 측정 — LV=200 [BOSS=knot,ledger,mask,gear] [B4=5 B5=5] node tools/mraid-ttk.cjs --real
   조건은 tools/mboss-ttk.cjs --real 과 같다(그 레벨 사냥터 장비 강화 0, 그 레벨 SP, 가동 70%). B4·B5 = 4·5차 각성 단계. 목표: 세온·브란 평균 약 420초. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const REAL=process.argv.includes('--real'),UP=REAL?0.7:1,TMAX=1200;
const file=process.argv.find((a,i)=>i>1&&a.endsWith('.html'))||'index.html',REFILL=process.argv.includes('--refill');
function load(file){const noop=()=>{};const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const st=new Map(),c={console:{log:noop,warn:noop,error:noop},document,Image:class{},localStorage:{getItem:k=>st.has(k)?st.get(k):null,setItem:(k,v)=>st.set(k,String(v)),removeItem:k=>st.delete(k),clear:()=>st.clear()},performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:()=>0,setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');let js=s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>'));vm.runInContext(js,c);return x=>vm.runInContext(x,c);}
const run=load(path.resolve(file));
run(`const BIS=${JSON.stringify(process.env.BIS||'')},LVX=${+process.env.LV||0},BK4=${JSON.stringify(process.env.B4||'0')},BK5=${JSON.stringify(process.env.B5||'0')},ONLYK=${JSON.stringify((process.env.K||'').split(',').filter(Boolean))},BI=${+process.env.BI||0},KEYS=${JSON.stringify(process.env.KEYS||'mix')};const REAL=${REAL},TMAX=${TMAX},UP=${UP};toast=()=>{};const _hp=hurtPlayer;hurtPlayer=()=>{};save=()=>{};
function ttkSetup(fid,who,raid){const F=FIELD_BY[fid],bd=MOBS[F.boss.id];newGame();S.state='play';S.talk=null;S.win=null;
  const lv=LVX||bd.lv;S.lv=lv;S.awpv={seon:3,bran:3};S.aw={seon:{},bran:{}};for(const w of ['seon','bran'])for(const n of [1,2,3])if(lv>=[30,70,100][n-1])S.aw[w][n]='done';
  if(P.cur!==who){P.cur=who;}const ch=C[who];let t=F.tiers?Math.max(...F.tiers):0;if(!t){for(let k=1;k<=60;k++)if(ITEMS['hatt'+k]&&ITEMS['hatt'+k].reqLv<=lv)t=k;}
  const gear={weapon:who==='seon'?'hookt'+t:'chaint'+t,hat:'hatt'+t,coat:'coatt'+t,boots:'bootst'+t,ring:'ringt'+t};ch.eq={};
  let dex=4;for(const id of Object.values(gear)){const it=ITEMS[id];if(!it)continue;dex=Math.max(dex,gearRequirements(it).dex||4);}
  const ap=5*(lv-1);ch.ap={str:Math.max(0,ap-(dex-4)),dex:dex-4,light:0,health:0};ch.apFree=0;
  for(const id of Object.values(gear)){const it=ITEMS[id];if(it)ch.eq[it.slot]=id;}
  ch.sk={};const can=s=>!/^aw[45]$/.test(s.tab)&&awOpen(ch,s.tab)&&skReq(s)!=null&&lv>=skReq(s);
  if(!REAL){for(const s of SKILLS[who])if(can(s))ch.sk[s.id]=Math.min(s.max||20,lv-skReq(s)+1);}
  else{/* 그 레벨에 가진 SP만큼: 기본 공격 줄 + 각성마다 첫 공격 갈래(atk0) + 소환 하나. 방어·패시브·다른 갈래는 안 찍음 */
    const pick=SKILLS[who].filter(s=>can(s)&&(ROWS[s.tab]?(s.branch==='atk'+(BIS?BIS[+s.tab[2]-1]:BI)):s.tab==='atk'));
    let sp=3*(lv-1)+Math.round(36*Math.min(1,lv/60));const cap=s=>Math.min(s.max||20,lv-skReq(s)+1);
    for(const s of pick){ch.sk[s.id]=1;sp--;}
    for(let guard=0;sp>0&&guard<5000;guard++){let any=false;for(const s of pick.slice().sort((a,b)=>skReq(b)-skReq(a))){if(sp<=0)break;if(ch.sk[s.id]<cap(s)){ch.sk[s.id]++;sp--;any=true;}}if(!any)break;}}
  S.awb={};for(const c of SKILLS[who])if(/^aw[45]$/.test(c.tab)){const n=c.tab==='aw4'?+BK4:+BK5;if(n)S.awb[c.id.replace(/^.*?_/,'')]=n;}AW45.clear();
  calc(ch);ch.hp=ch.st.hpMax;ch.L=ch.st.Lmax;ch.cd={};ch.buf={};
  const acts=SKILLS[who].filter(s=>s.active&&rank(ch,s.id)&&!/^(ward|mend|beacon|guard|collat|intim|flare)$/.test(s.id)&&!(s.branch&&/^(def|pas)/.test(s.branch))).sort((a,b)=>skReq(b)-skReq(a));
  const K=['A','S','X','C','A2','S2','X2','C2'];ch.keys={};K.forEach((k,i)=>ch.keys[k]=acts[i]?acts[i].id:null);
  if(KEYS==='mix'){const f=(n,sl)=>{const s=SKILLS[who].find(s=>s.tab==='aw'+n&&s.branch==='atk'+(BIS?BIS[+s.tab[2]-1]:BI)&&AWP[s.id]&&AWP[s.id].slot===sl);return s&&rank(ch,s.id)?s.id:null;};
   const L=[];const c5=SKILLS[who].find(s=>s.tab==='aw5'&&s.active).id,c4=SKILLS[who].find(s=>s.tab==='aw4'&&s.active).id;if(rank(ch,c5))L.push(c5);if(rank(ch,c4))L.push(c4);L.push(f(3,'ult'),f(2,'ult'),f(1,'ult'),f(3,'core'),f(2,'core'),f(1,'core'),f(3,'act2'),f(2,'act2'));L.filter(Boolean).slice(0,8).forEach((id,i)=>ch.keys[K[i]]=id);}
  if(raid){S.raid={clears:0,week:'',best:0,pending:[],pick:raid,pickWeek:raidWeek()};loadMap('raid_circuit');enemies.length=0;proj.length=0;S.fade=0;S.fadeTo=null;raidSpawn();const e=raidRun.boss;return {e,ch,F,lv,K,eqOk:0,acts:acts.slice(0,8).map(s=>s.id)};}
  loadMap(fid);enemies.length=0;proj.length=0;S.fade=0;S.fadeTo=null;const [c,r]=M.bossSpot||FIELD_T[F.type].bossAt(M);const e=mkMob(F.boss.id,c,r,null);e.boss=true;e.gb={field:fid,home:e.x,phase:0};e.face=-1;enemies.push(e);
  return {e,ch,F,lv,K,eqOk:Object.values(gear).filter(id=>ITEMS[id]&&ch.eq[ITEMS[id].slot]===id&&!gearBlocked(ch,ITEMS[id])).length,acts:acts.slice(0,8).map(s=>s.id)};}
function ttk(fid,who,refill,raid){const o=ttkSetup(fid,who,raid),e=o.e,ch=o.ch;let t=0,gcd=0,potT=0;const hp0=e.hpMax;
  while(t<TMAX&&!e.gone&&e.hp>0){S.spawnT=99;for(const x of enemies)if(x!==e&&!x.gone&&!(REAL&&x.temp)){x.gone=true;}const on=(t%10)<10*UP;
    P.face=e.x>P.x?1:-1;P.x=e.x+(P.face>0?-P.w+2:e.w-2);P.y=e.y+e.h-P.h;P.vx=P.vy=0;P.onGround=true;
    if(refill){ch.L=ch.st.Lmax;if('D' in ch)ch.D=0;}ch.hp=ch.st.hpMax;ch.out=0;
    if(REAL){potT-=1/60;if(ch.L<ch.st.Lmax*0.5&&potT<=0){S.inv.use.mp4=99;usePotion('mp4');potT=2;}if(ch.L<ch.st.Lmax*0.5&&(ch.debtless||ch.D+CLAIM_DEBT<=ch.limit))pressed.claim=true;if(ch.D>ch.limit*0.6)pressed.repay=true;}
    gcd-=1/60;if(on&&gcd<=0)for(const k of o.K)if(ch.keys[k]&&!(ch.cd[ch.keys[k]]>0)){const b=ch.cd[ch.keys[k]]||0;try{useSkill(k);}catch(err){}if((ch.cd[ch.keys[k]]||0)>b){gcd=0.25;break;}}
    pressed.attack=on;step(1/60);for(const k in pressed)pressed[k]=false;if(S.state==='talk'){S.talk=null;S.state='play';}if(S.state!=='play')S.state='play';t+=1/60;}
  return {hpMax:ch.st.hpMax,def:ch.st.def,atk:e.d.atk,t:e.gone||e.hp<=0?Math.round(t):'>'+TMAX,hp:hp0,lv:o.lv,eq:o.eqOk,acts:o.acts};}
`);


const lv=+process.env.LV||100;
const fid=run(`Object.keys(FIELD_BY).filter(id=>FIELD_BY[id].boss&&MAPS[id]&&MOBS[FIELD_BY[id].boss.id]&&MOBS[FIELD_BY[id].boss.id].lv<=${lv}).sort((a,b)=>MOBS[FIELD_BY[b].boss.id].lv-MOBS[FIELD_BY[a].boss.id].lv)[0]`);
for(const k of (process.env.BOSS||'knot').split(',')){const o={};let last;
  for(const who of ['seon','bran']){last=JSON.parse(run(`JSON.stringify(ttk('${fid}','${who}',false,'${k}'))`));o[who]=last.t;}
  const hurt=run(`(()=>{const o=ttkSetup('${fid}','seon','${k}'),ch=o.ch,a=o.e.d.atk;return [1,.8,.7,.45].map(m=>{let s=0,n=0;for(let i=0;i<200;i++){S.state='play';P.inv=0;P.dashT=0;P.x=100;ch.buf={};ch.hp=ch.st.hpMax;_hp(a*m,0,true);const d=ch.st.hpMax-ch.hp;if(d>0){s+=d;n++;}}return Math.round(s/n/ch.st.hpMax*100)+'%';}).join('/')})()`);
  console.log(`Lv${lv} ${k}  HP ${last.hp}  공격 ${last.atk}  세온 ${o.seon}초  브란 ${o.bran}초  평균 ${Math.round((+o.seon+ +o.bran)/2)}초  한 대 피해(부딪힘/도장/바닥·톱니/조명) ${hurt}`);}
