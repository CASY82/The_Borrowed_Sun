/* 메아리 던전 처치 시간 — node tools/mecho-ttk.cjs [깊이…]
   mparty-ttk 사냥터 주인 조건과 같다(새벽·동료 무적, 1.5초마다 건넴, 새벽 기본 스킬 최고 레벨). 새벽 레벨 = 깊이 레벨, 동료 장비 6단계 한 벌.
   큰 메아리(5층)·보스(10층)·한 층 비우기(3층 · 7층). */
const src=require('fs').readFileSync(__dirname+'/test-party-smoke.cjs','utf8');
eval(src.split("const run=load(")[0]);
const LOOP=`if(S.state==='talk'){S.talk=null;S.state='play';}if(S.state==='dead')respawn();if(S.state!=='play')S.state='play';`;
function one(depth,what){const run=load('geonnen/index.html');run('g2NewGame()');run("S.talk=null;S.state='play';hurtPlayer=()=>{};toast=()=>{};save=()=>{};g2Banner=()=>{};chs('g3c12').done=true");
  return run(`(()=>{const d=${depth},L=ecDepthLv(d);S.lv=L;S.g2.rost=['miru','tesa','ina','goram','kkotdam'];S.g2.cap=3;S.g2.party=['ina','goram','kkotdam'];
    for(const id of ['ina','goram','kkotdam'])S.g2.meq[id]={mw:'g2m_'+({ina:'tidebow',goram:'hammer',kkotdam:'lensblade'})[id]+'_06',mc:'g2m_'+(id==='goram'?'h':'l')+'coat_06',mk:'g2m_kp_06'};
    for(const id in G2_MSTORE)delete G2_MSTORE[id];const ch=C.seon;ch.sk={};for(const sk of SKILLS.seon){if(sk.g2side||/^aw/.test(sk.tab))continue;const q=skReq(sk);if(q!=null&&L>=q)ch.sk[sk.id]=Math.min(sk.max||20,L-q+1);}ch.keys={A:'twolamp',S:'circle',X:'lend',C:'chaing',A2:null,S2:null,X2:null,C2:null};calc(ch);ch.L=ch.st.Lmax;ch.cd={};
    ecSt().depth=d;const fl='${what}'==='boss'?10:'${what}'==='big'?5:+'${what}'.slice(5);loadMap(ecFloorId(fl),fl===1?EC_LOBBY:ecFloorId(fl-1));S.fade=0;S.fadeTo=null;for(const m of mates){mateCalc(m);m.hp=m.hpMax;}
    let t=0;const want=()=>'${what}'==='boss'?enemies.find(e=>e.ecBoss&&!e.gone):'${what}'==='big'?enemies.find(e=>e.ecBig&&!e.gone):enemies.find(e=>!e.gone&&!e.temp);
    for(let i=0;i<120&&!want();i++){step(1/60);}
    const B=want();const hp=B?B.hpMax:0;const n0=enemies.filter(e=>!e.gone).length;let copies=0;const oc=ecCopyHit;ecCopyHit=function(e,m){copies++;return oc(e,m);};
    if('${what}'==='big')for(const x of enemies)if(x!==B&&!x.temp)x.gone=true;
    while(t<900){const e=want();if(!e)break;if(B&&'${what}'!=='floor'&&e!==B)break;
      if('${what}'!=='floor')for(const x of enemies)if(x!==e&&!x.gone&&!x.temp&&!x.ecBoss&&!x.ecBig)x.gone=true;
      const Lft=e.x<120;P.x=Lft?e.x+e.w+24:e.x-30;P.face=Lft?-1:1;P.y=e.y+e.h-P.h;P.vx=0;C.seon.hp=C.seon.st.hpMax;for(const m of mates){m.hp=m.hpMax;m.down=false;}
      if(Math.round(t*60)%90===0){S.g2.sel=(S.g2.sel+1)%mates.length;g2GiveShort({quiet:true});}if(Math.round(t*60)%15===0)for(const k of ['A','S','X','C'])if(ch.keys[k]&&rank(ch,ch.keys[k])&&!(ch.cd[ch.keys[k]]>0)){const b=ch.cd[ch.keys[k]]||0;useSkill(k);if((ch.cd[ch.keys[k]]||0)>b)break;}
      pressed.attack=true;step(1/60);for(const k in pressed)pressed[k]=false;${LOOP}t+=1/60;}
    const left=want();const X=B||{};return (left?'[hp '+Math.round(left.hp/left.hpMax*100)+'% mak '+(left.mak|0)+'/'+(left.makMax|0)+' guard '+(left.ecGuard>S.time)+' n '+enemies.filter(e=>!e.gone).length+'] ':'')+ '깊이 '+d+' (Lv'+L+') · ${what} · '+(B?B.d.name+' HP '+hp+' · ':'')+(left?'>900초':Math.round(t)+'초')+' · 따라 하기 '+copies+'회 · 처음 몹 '+n0;})()`);}
const ds=process.argv.slice(2).map(Number).filter(Boolean);for(const d of (ds.length?ds:[1,3,6]))for(const w of ['floor3','big','boss'])console.log(one(d,w));
