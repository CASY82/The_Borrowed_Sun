/* 1탄 사냥터 주인(필드 보스) 처치 시간 측정 — node tools/mboss-ttk.cjs [index.html] [--refill]
   조건: 보스 레벨 = 캐릭터 레벨, 그 사냥터 장비(가장 높은 단계 6부위, 강화 0), AP는 장비 조건만큼 민첩 · 나머지 힘,
   배울 수 있는 스킬 전부 최고 레벨(= 시너지 전부), 레벨에 맞는 각성 완료, 공격 액티브 8칸(높은 줄 우선),
   무적 · 보스에 붙어서 재사용 끝난 스킬을 0.25초에 하나씩(사람 손 빠르기) 쓰고 남는 틈엔 기본 공격. 다른 몹은 치운다.
   --refill 이면 광/빚을 매 프레임 채움(자원 무시 최댓값). 기본은 실제 자원 규칙. 600초 넘으면 '>600'. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const file=process.argv.find((a,i)=>i>1&&a.endsWith('.html'))||'index.html',REFILL=process.argv.includes('--refill');
function load(file){const noop=()=>{};const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const st=new Map(),c={console:{log:noop,warn:noop,error:noop},document,Image:class{},localStorage:{getItem:k=>st.has(k)?st.get(k):null,setItem:(k,v)=>st.set(k,String(v)),removeItem:k=>st.delete(k),clear:()=>st.clear()},performance:{now:()=>0},requestAnimationFrame:noop,setTimeout:()=>0,setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);return x=>vm.runInContext(x,c);}
const run=load(path.resolve(file));
run(`toast=()=>{};hurtPlayer=()=>{};save=()=>{};
function ttkSetup(fid,who){const F=FIELD_BY[fid],bd=MOBS[F.boss.id];newGame();S.state='play';S.talk=null;S.win=null;
  const lv=bd.lv;S.lv=lv;S.awpv={seon:3,bran:3};S.aw={seon:{},bran:{}};for(const w of ['seon','bran'])for(const n of [1,2,3])if(lv>=[30,70,100][n-1])S.aw[w][n]='done';
  if(P.cur!==who){P.cur=who;}const ch=C[who];const t=Math.max(...F.tiers);
  const gear={weapon:who==='seon'?'hookt'+t:'chaint'+t,hat:'hatt'+t,coat:'coatt'+t,boots:'bootst'+t,ring:'ringt'+t};ch.eq={};
  let dex=4;for(const id of Object.values(gear)){const it=ITEMS[id];if(!it)continue;dex=Math.max(dex,gearRequirements(it).dex||4);}
  const ap=5*(lv-1);ch.ap={str:Math.max(0,ap-(dex-4)),dex:dex-4,light:0,health:0};ch.apFree=0;
  for(const id of Object.values(gear)){const it=ITEMS[id];if(it)ch.eq[it.slot]=id;}
  ch.sk={};for(const s of SKILLS[who]){if(!awOpen(ch,s.tab))continue;const req=skReq(s);if(req==null||lv<req)continue;ch.sk[s.id]=Math.min(s.max||20,lv-req+1);}
  calc(ch);ch.hp=ch.st.hpMax;ch.L=ch.st.Lmax;ch.cd={};ch.buf={};
  const acts=SKILLS[who].filter(s=>s.active&&rank(ch,s.id)&&!/^(ward|mend|beacon|guard|collat|intim|flare)$/.test(s.id)&&!(s.branch&&/^(def|pas)/.test(s.branch))).sort((a,b)=>skReq(b)-skReq(a));
  const K=['A','S','X','C','A2','S2','X2','C2'];ch.keys={};K.forEach((k,i)=>ch.keys[k]=acts[i]?acts[i].id:null);
  loadMap(fid);enemies.length=0;proj.length=0;S.fade=0;S.fadeTo=null;const [c,r]=FIELD_T[F.type].bossAt(M);const e=mkMob(F.boss.id,c,r,null);e.boss=true;e.gb={field:fid,home:e.x,phase:0};e.face=-1;enemies.push(e);
  return {e,ch,F,lv,K,eqOk:Object.values(gear).filter(id=>ITEMS[id]&&ch.eq[ITEMS[id].slot]===id&&!gearBlocked(ch,ITEMS[id])).length,acts:acts.slice(0,8).map(s=>s.id)};}
function ttk(fid,who,refill){const o=ttkSetup(fid,who),e=o.e,ch=o.ch;let t=0,gcd=0;const hp0=e.hpMax;
  while(t<600&&!e.gone&&e.hp>0){S.spawnT=99;for(const x of enemies)if(x!==e&&!x.gone){x.gone=true;}
    P.face=e.x>P.x?1:-1;P.x=e.x+(P.face>0?-P.w+2:e.w-2);P.y=e.y+e.h-P.h;P.vx=P.vy=0;P.onGround=true;
    if(refill){ch.L=ch.st.Lmax;if('D' in ch)ch.D=0;}ch.hp=ch.st.hpMax;ch.out=0;
    gcd-=1/60;if(gcd<=0)for(const k of o.K)if(ch.keys[k]&&!(ch.cd[ch.keys[k]]>0)){const b=ch.cd[ch.keys[k]]||0;try{useSkill(k);}catch(err){}if((ch.cd[ch.keys[k]]||0)>b){gcd=0.25;break;}}
    pressed.attack=true;step(1/60);for(const k in pressed)pressed[k]=false;if(S.state==='talk'){S.talk=null;S.state='play';}if(S.state!=='play')S.state='play';t+=1/60;}
  return {t:e.gone||e.hp<=0?Math.round(t):'>600',hp:hp0,lv:o.lv,eq:o.eqOk,acts:o.acts};}
`);
const fields=run('FIELDS.filter(f=>f.boss).map(f=>f.id)');
const rows=[];
for(const fid of fields){const r={fid};for(const who of ['seon','bran']){const x=JSON.parse(run(`JSON.stringify(ttk(${JSON.stringify(fid)},${JSON.stringify(who)},${REFILL}))`));r.lv=x.lv;r.hp=x.hp;r[who]=x.t;r[who+'eq']=x.eq;}
  const name=run(`FIELD_BY[${JSON.stringify(fid)}].no+' '+FIELD_BY[${JSON.stringify(fid)}].boss.name`);r.name=name;rows.push(r);
  console.log([name.padEnd(22),'Lv'+r.lv,'HP '+r.hp,'세온 '+r.seon+'s','브란 '+r.bran+'s','(장비 '+r.seoneq+'/'+r.braneq+')'].join('  '));}
const num=rows.flatMap(r=>[r.seon,r.bran]).filter(v=>typeof v==='number');
console.log('평균 '+(num.reduce((a,b)=>a+b,0)/num.length).toFixed(1)+'s · 600초 초과 '+rows.flatMap(r=>[r.seon,r.bran]).filter(v=>v==='>600').length+'건'+(REFILL?' (자원 채움)':''));
