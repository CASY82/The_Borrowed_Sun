/* 2탄 보스 처치 시간 — node tools/mparty-ttk.cjs
   (1) 시험 심장(g2p_arena): PLAN.md M1 측정 조건 — Lv5 무적 새벽, 미루·테사, (가) 입력 없음 (나) 1.5초마다 건넴(R).
   (2) 사냥터 주인: 보스 레벨 = 새벽 레벨, 편성 이나·고람·꽃담(딜러 셋), 새벽·동료 무적, 1.5초마다 건넴(동료 돌아가며), 새벽 기본 스킬 전부 최고 레벨(각성 제외)로 공격 다섯(해돋이·넓어지는 원·동트는 빛살·끌어오는 손·첫빛 던지기)과 손등 맞대기·건넴 줄을 재사용마다, 나머지는 기본 공격.
       끝에 새벽이 준 피해 몫(%)을 함께 적는다. --solo = 동료 없이 새벽 혼자. --atk=배율 = G2_DAWN.atkMult 를 바꿔 재 본다.
   --real = 실제 플레이에 가깝게: 그 레벨 SP(레벨당 3)만큼만 고르게 찍고, 동료는 레벨에 맞는 장비 한 벌, 새벽은 10초 중 3초 못 친다. 각성은 뺐으니 각성한 새벽은 더 빠르다.
   --dps = 체력을 아주 크게 두고 45초 동안 준 피해로 초당 피해만 잰다(사냥터 주인 체력 표 G2_FB_HP 를 정할 때).
   ONLY=사냥터 맵 id 또는 중간보스·이야기 보스 몹 id(쉼표) · MATES=편성.
   600초(심장 300초) 넘으면 '>'. */
const src=require('fs').readFileSync(__dirname+'/test-party-smoke.cjs','utf8');
eval(src.split("const run=load(")[0]);
const SOLO=process.argv.includes('--solo'),ATK=+(process.argv.find(a=>a.startsWith('--atk='))||'').slice(6)||0;
const REAL=process.argv.includes('--real'),DPS=process.argv.includes('--dps'),MATES=(process.env.MATES||'ina,goram,kkotdam').split(',');
const LOOP=`if(S.state==='talk'){S.talk=null;S.state='play';}if(S.state==='dead')respawn();if(S.state!=='play')S.state='play';`;
function arena(give){const run=load('geonnen/index.html');run('g2ProtoNew()');run("S.talk=null;S.state='play';hurtPlayer=()=>{};toast=()=>{};save=()=>{}");
  run("loadMap('g2p_arena');S.fade=0;S.fadeTo=null");
  for(let i=0;i<600&&!run("enemies.some(e=>e.kind==='g2_heart')");i++)run('step(1/60)');
  return run(`(()=>{let t=0;const e=enemies.find(e=>e.kind==='g2_heart');if(!e)return 'no boss';const hp=e.hpMax;
    while(t<300&&!e.gone&&e.hp>0){P.x=e.x-30;P.y=e.y+e.h-P.h;P.vx=0;C.seon.hp=C.seon.st.hpMax;
      if(${give}&&Math.round(t*60)%90===0)pressed.repay=true;step(1/60);for(const k in pressed)pressed[k]=false;${LOOP}t+=1/60;}
    return (e.gone||e.hp<=0?Math.round(t)+'초':'>300초')+' (HP '+hp+')';})()`);}
function fboss(map){const run=load('geonnen/index.html');run('g2NewGame()');run("S.talk=null;S.state='play';hurtPlayer=()=>{};toast=()=>{};save=()=>{};g2Banner=()=>{}");
  return run(`(()=>{const fb=G2_FBOSS['${map}'],bid=fb?fb[0]:'${map}',where=fb?'${map}':(G2_MIDS.find(x=>x[3]===bid)||[0,0,(CHAPTERS.flatMap(c=>c.beats.map(b=>[c,b])).find(([c,b])=>b.boss&&b.boss.mob===bid)||[{maps:[{}]}])[0].maps.at(-1).id])[2];const lv=MOBS[bid].lv;S.lv=lv;S.g2.rost=['miru','tesa','ina','goram','kkotdam'];S.g2.cap=3;S.g2.party=${SOLO}?[]:${JSON.stringify(MATES)};if(${ATK})G2_DAWN.atkMult=${ATK};
    for(const id in G2_MSTORE)delete G2_MSTORE[id];const ch=C.seon;ch.sk={};for(const sk of SKILLS.seon){if(sk.g2side||/^aw/.test(sk.tab))continue;const q=skReq(sk);if(q!=null&&lv>=q)ch.sk[sk.id]=Math.min(sk.max||20,lv-q+1);}if(${REAL}){const cap=Object.assign({},ch.sk);let sp=3*(lv-1),any=true;ch.sk={};while(sp>0&&any){any=false;for(const id in cap)if(sp>0&&(ch.sk[id]||0)<cap[id]){ch.sk[id]=(ch.sk[id]||0)+1;sp--;any=true;}}
      for(const m of S.g2.party){const q={mw:null,mc:null,mk:null},W={miru:'orb',tesa:'ledger',ina:'tidebow',goram:'hammer',kkotdam:'lensblade'}[m];for(const id in ITEMS){const it=ITEMS[id];if(!/^g2m_[a-z]+_\\d\\d$/.test(id)||it.reqLv>lv||![W,'kp',m==='goram'?'heavy':'light'].includes(it.kind))continue;if(!q[it.mslot]||ITEMS[q[it.mslot]].reqLv<it.reqLv)q[it.mslot]=id;}S.g2.meq[m]=q;}}
    ch.keys={A:'sunrise',S:'circle',X:'dayray',C:'pull',A2:'lend',S2:'chaing',X2:'palm',C2:null};calc(ch);ch.L=ch.st.Lmax;ch.cd={};loadMap(where);S.fade=0;S.fadeTo=null;if(${SOLO})mates=[];for(const m of mates){mateCalc(m);m.hp=m.hpMax;}
    enemies.length=0;const c=Math.round((P.x+P.w/2)/TS)+6,r=Math.floor((P.y+P.h)/TS)-1;const e=mkMob(bid,c,r,null);if(fb)e.fboss=true;else{e.boss=true;e.gb={home:e.x,phase:0};const _hv=harvest;harvest=(o,f)=>{if(o===e){o.gone=true;return;}return _hv(o,f);};}e.g2boss=true;e.face=-1;enemies.push(e);if(${DPS})e.hp=e.hpMax=1e9;const hp=e.hpMax;
    let t=0;while(t<${DPS?45:600}&&!e.gone&&e.hp>0){for(const x of enemies)if(x!==e&&!x.gone&&!x.temp)x.gone=true;for(const x of M.spawns||[])x.timer=99;
      const L=e.x<120;P.x=L?e.x+e.w+24:e.x-30;P.face=L?-1:1;P.y=e.y+e.h-P.h;P.vx=0;C.seon.hp=C.seon.st.hpMax;for(const m of mates){m.hp=m.hpMax;m.down=false;}
      if(mates.length&&Math.round(t*60)%90===0){S.g2.sel=(S.g2.sel+1)%mates.length;g2GiveShort({quiet:true});}if(Math.round(t*60)%15===0&&!(${REAL}&&t%10>=7))for(const k of ['A2','S2','A','S','X','C','X2'])if(ch.keys[k]&&rank(ch,ch.keys[k])&&!(ch.cd[ch.keys[k]]>0)){const b=ch.cd[ch.keys[k]]||0;useSkill(k);if((ch.cd[ch.keys[k]]||0)>b)break;}pressed.attack=true;if(${REAL}&&t%10>=7)for(const k in pressed)pressed[k]=false;step(1/60);for(const k in pressed)pressed[k]=false;${LOOP}t+=1/60;}
    if(${DPS})return MOBS[bid].name+' Lv'+lv+' HP '+MOBS[bid].hp+' · 초당 '+Math.round((hp-e.hp)/t)+' · '+(S.g2.meq[S.g2.party[0]]||{}).mw;
    return MOBS[bid].name+' Lv'+lv+' HP '+hp+' · '+(e.gone||e.hp<=0?Math.round(t)+'초':'>600초 (남은 '+Math.round(e.hp/hp*100)+'%)')+' · 편성 '+(mates.map(m=>m.id).join('/')||'새벽 혼자')+(e.g2dmg?' · 새벽 몫 '+Math.round((e.g2dmg.dawn||0)/Math.max(1,Object.values(e.g2dmg).reduce((a,b)=>a+b,0))*100)+'%':'');})()`);}
if(!process.env.ONLY)console.log('시험 심장 · 건넴 없음: '+arena(false));
if(!process.env.ONLY)console.log('시험 심장 · 1.5초마다 건넴: '+arena(true));
const maps=process.env.ONLY?process.env.ONLY.split(','):JSON.parse(load('geonnen/index.html')('JSON.stringify(Object.keys(G2_FBOSS))'));
for(const map of maps)console.log('사냥터 주인 · '+fboss(map));
