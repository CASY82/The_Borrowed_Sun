/* 각성 빌드별 피해 재기 (원소 특징·빌드 세기 맞춤용)
   node tools/melem-balance.cjs seon|bran|dawn [레벨=69,99,200] [빚=0] [패시브 id 하나 빼기]
   같은 번호의 빌드를 세 각성에서 골라 다 찍고 30초 동안 쓴다. boss = 죽지 않는 보스 하나, pack = 사냥터 적 여섯 */
const h=require('./lib-headless.cjs');
const LAB=function(g){const r=h(g,{storage:h.unlock()});r.c.__reseed=n=>{let seed=n|0;r.c.__rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};r('Math.random=__rnd');};
r(`var DEBT0=0;toast=()=>{};logMsg=()=>{};save=()=>{};const G=${g};
const HURT0=hurtPlayer;
/* 치명은 기대값으로 (흔들림 줄이기) */
const realRoll=roll;roll=function(ch,mult){const st=ch.st,k=typeof VULN_NOW!=="undefined"?VULN_NOW:0;return {v:Math.max(1,(st.min+st.max)/2*mult*(1+Math.max(0,Math.min(100,st.crit+10*k))/100*(.5+.25*k+(typeof awAmp!=="undefined"?trait(ch,"critD")/100*(1+k/2):0)))),crit:false};};
function LSET(who,lv,bi,off,opt){opt=opt||{};const cid=who==='dawn'?'seon':who;
  if(G===1)newGame();else g2NewGame();S.state='play';S.talk=null;S.win=null;S.lv=lv;S.awpv={seon:3,bran:3};S.tagUnlocked=false;S.aw={seon:{},bran:{}};
  for(const w of ['seon','bran'])for(const n of [1,2,3])if(lv>=[30,70,100][n-1])S.aw[w][n]='done';
  P.cur=cid;const ch=C[cid];if(G===2){S.g2.party=opt.party?['miru']:[];mates=[];}
  let t=0;for(let k=1;k<=60;k++)if(ITEMS['hatt'+k]&&ITEMS['hatt'+k].reqLv<=lv)t=k;
  ch.eq={};let dex=4;const gear=[(cid==='seon'?'hookt':'chaint')+t,'hatt'+t,'coatt'+t,'bootst'+t,'ringt'+t];
  for(const id of gear)if(ITEMS[id])dex=Math.max(dex,gearRequirements(ITEMS[id]).dex||4);
  const ap=5*(lv-1),hpA=Math.round(ap*(opt.health||0));ch.ap={str:Math.max(0,ap-hpA-(dex-4)),dex:dex-4,light:0,health:hpA};ch.apFree=0;for(const id of gear)if(ITEMS[id])ch.eq[ITEMS[id].slot]=id;
  if(cid==='bran')C.seon.sk={lamp:1};else if(C.bran)C.bran.sk={chain:1};
  ch.sk={};for(const s of SKILLS[cid]){if(/^aw[45]$/.test(s.tab)||s.g2side||s.branch==='sum'||s.tab==='sum')continue;const q=skReq(s);if(q==null||lv<q)continue;
    if(ROWS[s.tab]&&/^atk/.test(s.branch)&&s.branch!=='atk'+bi[+s.tab[2]-1])continue;
    if(opt.only&&!opt.only(s))continue;
    ch.sk[s.id]=Math.min(s.max||20,lv-q+1);}
  if(off)delete ch.sk[off];
  calc(ch);ch.hp=ch.st.hpMax;ch.L=ch.st.Lmax;ch.cd={};ch.buf={};
  const acts=SKILLS[cid].filter(s=>s.active&&rank(ch,s.id)&&(lv<30||ROWS[s.tab]&&/^atk/.test(s.branch))).sort((a,b)=>skReq(b)-skReq(a));
  /* 여덟 칸: 각성마다 궁극·연계기·연계·보조·핵심을 높은 줄부터 */
  const K=['A','S','X','C','A2','S2','X2','C2'];ch.keys={};K.forEach((k,i)=>ch.keys[k]=acts[i]?acts[i].id:null);return {ch,K,acts:acts.map(s=>s.id)};}
let MAPID=null;
function LRUN(who,lv,bi,off,mode,T,refill,opt){const o=LSET(who,lv,bi,off,opt),ch=o.ch,K=o.K;const field=opt?.field,expectedRoll=roll;
 if(field)roll=realRoll;else hurtPlayer=()=>{};
  if(!MAPID)MAPID=G===1?'hb200_3':Object.keys(G2_FBOSS)[0];loadMap(MAPID);S.fade=0;S.fadeTo=null;enemies.length=0;proj.length=0;for(const s of M.spawns||[])s.timer=1e9;if(G===2&&!opt?.party)mates=[];
  const kind=Object.keys(MOBS).filter(k=>MOBS[k].lv&&!/boss|_fb|_mb/.test(k)&&!MOBS[k].boss&&MOBS[k].hp>20&&!MOBS[k].pack).sort((a,b)=>Math.abs(MOBS[a].lv-lv)-Math.abs(MOBS[b].lv-lv))[0];
  const sp=[];const X0=P.x,Y0=P.y,pos=mode==='boss'?[26]:[-60,26,48,80,120,165];
  const mk=i=>{const e=mkMob(kind,5,5,null);e.mak=0;if(mode==='boss'){e.boss=true;e.hpMax=1e12;}e.i=i;e.noReward=false;e.X=X0+pos[i];e.x=e.X;e.y=P.y+P.h-e.h;enemies.push(e);return e;};
  for(let i=0;i<pos.length;i++)sp.push(mk(i));
  let dmg=0,kills=0,t=0,gcd=0,uses=0,starve=0,stunT=0,potT=0,pots=0,N=Math.round(T*60);const wait=sp.map(()=>0);
  let risk=0,out=0,first=null,dead=false,damage10=0,claims=0,repays=0;
  for(let n=0;n<N;n++){if(field&&S.state==='dead'){dead=true;break;}
    if(field){
      if(ch.out>0)out++;
      if(ch.id==='bran'){
        if(ch.D>=DEBT_HI(ch)&&ch.D<=ch.limit&&ch.out<=0)risk++;
        if(ch.D>ch.limit-6&&P.repayCD<=0){pressed.repay=true;repays++;}
        else if(ch.L<ch.st.Lmax-20&&ch.claimCD<=0){pressed.claim=true;claims++;}
      }
      keys.left=n%240<20;keys.right=n%240>=20&&n%240<40;
    }
    S.spawnT=99;S.state='play';S.talk=null;if(!field){P.x=X0;P.y=Y0;P.vx=P.vy=0;P.onGround=true;P.face=1;ch.hp=ch.st.hpMax;ch.out=0;if('D' in ch){ch.D=DEBT0;ch.stack=0;}}else P.face=1;
    if(refill===true)ch.L=ch.st.Lmax;else if(refill==='pot'){potT-=1/60;if(ch.L<ch.st.Lmax*.5&&potT<=0){ch.L=Math.min(ch.st.Lmax,ch.L+100);potT=2;pots++;}}if(G===2&&S.g2){S.g2.fade=0;}
    const before=sp.map((e,i)=>{if(!e||e.gone)return 0;if(mode==='boss')e.hp=e.hpMax*(1-(t%60)/60*.98);if(!field){e.x=e.X;e.y=Y0+P.h-e.h;e.vx=0;e.cd=9;}return e.hp;});
    gcd-=1/60;if(gcd<=0)for(const k of K)if(ch.keys[k]&&!(ch.cd[ch.keys[k]]>0)){const b=ch.cd[ch.keys[k]]||0;if(ch.L<skillCost(ch,skDef(ch,ch.keys[k]))){starve++;continue;}try{useSkill(k);}catch(err){throw err;}if((ch.cd[ch.keys[k]]||0)>b){gcd=.25;uses++;break;}}
    pressed.attack=true;step(1/60);for(const k in pressed)pressed[k]=false;
    sp.forEach((e,i)=>{if(!e)return;const d=before[i]-Math.max(0,e.hp);if(d>0)dmg+=d;if(e.stun>.3)stunT+=1/60;if((e.gone||e.hp<=0)){if(before[i]>0){kills++;if(first===null)first=t;}wait[i]+=1/60;if(wait[i]>1){wait[i]=0;const j=enemies.indexOf(e);if(j>=0)enemies.splice(j,1);sp[i]=mk(i);}}});
    t+=1/60;if(n===599)damage10=dmg;}
  hurtPlayer=HURT0;roll=expectedRoll;return {first,dead,damage10,risk:risk/N,out:out/60,claims,repays,pots,dps:dmg/T,kpm:kills/T*60,uses,starve,stun:stunT/T,crit:ch.st.crit,kind,mhp:MOBS[kind].hp,atk:MOBS[kind].atk,cdr:ch.st.cdr||0,def:ch.st.def,hpMax:ch.st.hpMax,eva:ch.st.evasion,skdmg:ch.st.skdmg,lr:lightRecoveryRate(ch,true)};}

`);return r;};
// --field bran 012 10 30 200  /  경로 all 은 27개, mate 는 새벽 동료 포함
if(process.argv[2]==='--field'){
 const [hero='bran',paths='012',runs='10',seconds='30',level='200',party='solo']=process.argv.slice(3);
 if(!['seon','bran','dawn'].includes(hero)||!/^([012]{3}|all)$/.test(paths))throw Error('hero / paths');
 for(const seq of paths==='all'?Array.from({length:27},(_,i)=>i.toString(3).padStart(3,'0')):[paths]){
  for(const mode of ['pack','boss'])for(let seed=1;seed<=Number(runs);seed++){
   const r=LAB(hero==='dawn'?2:1);r.c.__reseed(seed);
   const args=[hero,Number(level),seq.split('').map(Number),null,mode,Number(seconds),'pot',{field:true,party:party==='mate'}];
   const result=r.J('LRUN(...'+JSON.stringify(args)+')');
   if(r.errs.length)throw Error(r.errs[0]);
   console.log(JSON.stringify({hero,seq,mode,seed,party,...result}));
  }
 }
 process.exitCode=0;
}else{
const [who='seon',lvs='69,99,200',debt='0',off='']=process.argv.slice(2),r=LAB(who==='dawn'?2:1);r('DEBT0='+(+debt));
for(const lv of lvs.split(',').map(Number))for(const b of [0,1,2]){const v=mode=>[11,22].map(s=>{r.c.__reseed(s);return r.J(`LRUN('${who}',${lv},[${b},${b},${b}],${off?`'${off}'`:'null'},'${mode}',30,'pot')`).dps;}).reduce((a,x)=>a+x)/2;
 const B=v('boss'),P=v('pack');console.log(who,'Lv'+lv,'빌드'+b,'보스',Math.round(B),'여섯',Math.round(P),'평균',Math.round(Math.sqrt(B*P)));}
if(r.errs.length)console.log(r.errs.slice(0,3));

}
