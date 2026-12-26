/* 2탄 · 새벽 1~3차 각성 검증: 칸 수·틀·잠금·시험·빌드 고르기·모든 액티브 시전·동료 연동·저장·상한 Lv250 */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const storage=new Map();
const mkLS=()=>({getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(String(k),String(v)),removeItem:k=>storage.delete(String(k)),clear:()=>storage.clear()});
function load(file){const noop=()=>{};const ctx=new Proxy({measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const c={console:{log:noop,warn:noop,error:console.error},document,Image:class{},localStorage:mkLS(),performance:{now:()=>0},requestAnimationFrame:noop,__tq:[],setTimeout:f=>{c.__tq.push(f);return 0;},setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);return x=>vm.runInContext(x,c);}
storage.set('borrowed-sun-geonnen-1_legacy',JSON.stringify({v:1,unlock:{at:'2026-12-10',src:'local',sig:null}}));
storage.set('borrowed-sun-maple-1',JSON.stringify({map:'town',lv:40,clear:true,chs:{p3c12:{done:true}}}));
const run=load('geonnen/index.html');
/* 대사·카드·장 끝 화면을 넘기고, 고르는 말은 첫 번째(성향 창은 「그만두기」) */
run(`globalThis.__adv=function(){let n=0;while(n++<400){if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){let i=T.choices.findIndex(c=>c.good);if(i<0)i=T.choices.findIndex(c=>c.label==='그만두기');chooseTalk(i>=0?i:0);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}
  if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}if(S.state==='chend'){endCard(true);continue;}if(S.state==='dead'){respawn();continue;}break;}};
globalThis.__tick=function(n,bot){for(let i=0;i<n;i++){while(__tq.length)__tq.shift()();if(bot)bot();step(1/60);for(const k in pressed)pressed[k]=false;__adv();}};
globalThis.__at=function(c,r){P.x=c*TS+3;P.y=(r+1)*TS-P.h;P.vx=P.vy=0;for(const m of mates){m.x=P.x-10;m.y=P.y;}};
/* 사냥 봇: 1.5초마다 가장 낮은 단계 동료에게 건넴, 광이 모자라면 받기, 테사 2단이면 지금 써, 갇힌 사람 이름을 알면 그 앞에서 R 길게 */
globalThis.__bt=0;globalThis.__bot=function(god){__bt+=1/60;if(god){C.seon.hp=C.seon.st.hpMax;}if(god==='all')for(const m of mates){if(m.down)mateRise(m,1);m.hp=m.hpMax;}keys.repay=false;keys.attack=false;
  const gd=typeof g2Guide==='function'&&g2Guide();
  if(gd&&gd.mate){const m=mates.find(o=>o.id===gd.mate.id);if(m){if(m.stage<2){m.x=P.x;m.y=P.y;m.hold=null;g2GiveShort({target:m,free:true,quiet:true});}else{m.x=gd.mate.c*TS+3;m.y=P.y;m.vx=0;m.hold={x:m.x+m.w/2};}}return;}
  if(gd&&gd.hold!=null){P.x=gd.c*TS+8-P.w/2;if(gd.hold){keys.repay=true;if(!__held4){__held4=1;pressed.repay=true;}}else __held4=0;return;}
  const B=enemies.find(e=>e.gb&&!e.gone);if(B&&Math.abs(B.x+B.w/2-P.x)<90){const L=B.x-200,R=B.x+200;P.x=L>3*TS?L:R;}
  const dn=mates.find(m=>m.down&&(!B||Math.abs(B.x-m.x)>110));if(dn&&S.g2.fade<90){P.x=dn.x;P.y=dn.y;keys.repay=true;if(!__held3){__held3=1;pressed.repay=true;}return;}__held3=0;
  const t=typeof g5TrapNear==='function'&&g5Arena()?g5Traps().find(t=>t.known&&!t.freed):null;
  if(t){P.x=t.c*TS+8-P.w/2;keys.repay=true;if(__bt>0.5&&!__held){__held=1;pressed.repay=true;}return;}__held=0;
  const mk=typeof g2MakNear==='function'&&g2MakNear();if(mk&&!mates.some(m=>m.stage>0)&&C.seon.L>Lmx(C.seon)*0.3){keys.repay=true;if(!__held2){__held2=1;pressed.repay=true;}return;}__held2=0;
  if(__bt>=1.5){__bt=0;const L=mates.filter(m=>!m.down).sort((a,b)=>a.stage-b.stage);if(L[0]&&L[0].stage<3){S.g2.sel=mates.indexOf(L[0]);if(g2HoldNear())g2GiveShort({target:L[0],quiet:true});else pressed.repay=true;}
    if(C.seon.L<Lmx(C.seon)*0.3&&S.g2.knots>0)pressed.claim=true;const te=mates.find(m=>m.id==='tesa'&&m.stage>=2&&m.skillCd<=0);if(te){S.g2.sel=mates.indexOf(te);pressed.cmdOrder=true;}}
  const tg=live().sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];const near=!mates.length||S.g2.pov!=='dawn';if(tg&&Math.abs(tg.x-P.x)>(near?40:140)){keys.right=tg.x>P.x;keys.left=tg.x<P.x;}else{keys.right=keys.left=false;if(tg&&near&&!(tg.mak>0)){P.face=Math.sign(tg.x-P.x)||1;keys.attack=true;}}};
globalThis.__held=0;globalThis.__held4=0;globalThis.__held2=0;globalThis.__held3=0;`);


run('g2NewGame()');run('__adv()');
run(`for(const id of G2_CH){const st=chs(id);st.done=true;for(const b of g2ChDef(id).beats)st.b[b.id]=1;}g2Join('tesa',{cap:3});g2Join('ina');g2Join('goram');S.lv=30;calc(C.seon);C.seon.hp=C.seon.st.hpMax;C.seon.L=Lmx(C.seon);
  S.g2.party=['miru','tesa','ina'];loadMap('g1c6kanon',null);for(const e of enemies)e.gone=true;S.g2.combatT=0;`);
const T=(x)=>run(x);const results=[];const ok=(name,cond,info)=>{assert.ok(cond,name+' · '+(info||''));results.push('✓ '+name+(info?' ('+info+')':''));};
/* 1. 칸 수와 틀 */
const cnt=JSON.parse(T(`JSON.stringify((()=>{const o={};for(const s of SKILLS.seon){if(!ROWS[s.tab])continue;const k=s.tab+'/'+s.branch;o[k]=(o[k]||0)+1;}return o;})())`));
ok('각성마다 54칸 (빌드 3×10 · 방어 7 · 패시브 7 · 동료 버프 10)',['aw1','aw2','aw3'].every(t=>cnt[t+'/atk0']===10&&cnt[t+'/atk1']===10&&cnt[t+'/atk2']===10&&cnt[t+'/def']===7&&cnt[t+'/pas']===7&&cnt[t+'/sum']===10),JSON.stringify(cnt));
ok('1탄과 같은 줄 레벨',T('JSON.stringify({aw1:ROWS.aw1,aw2:ROWS.aw2,aw3:ROWS.aw3})')==='{"aw1":[30,33,36,39,42],"aw2":[70,74,78,82,86],"aw3":[100,110,120,135,150]}');
ok('칸 자리 겹치지 않음 · 선행은 같은 줄기 안, 위 줄',T(`(()=>{for(const t of ['aw1','aw2','aw3'])for(const b of ['atk0','atk1','atk2','def','pas','sum']){const L=SKILLS.seon.filter(s=>s.tab===t&&s.branch===b),pos=new Set();
  for(const s of L){const k=s.row+'.'+s.col;if(pos.has(k))return t+b+k;pos.add(k);for(const p of s.pre){const q=L.find(o=>o.id===p);if(!q||q.row>=s.row)return s.id+'<'+p;}}
  const root=L.filter(s=>!s.pre.length);if(root.length!==1)return t+b+' roots '+root.length;}return 'ok';})()`)==='ok');
ok('동료를 돕는 칸은 「동료 버프」 탭에만 · 공격·방어·패시브는 새벽 고유',T(`SKILLS.seon.filter(s=>/^aw[123]$/.test(s.tab)&&s.branch!=='sum').every(s=>!(AWX[s.id]&&AWX[s.id].pk==='mate')&&!/동료/.test(s.desc(10)))`),T(`SKILLS.seon.filter(s=>ROWS[s.tab]&&s.branch!=='sum'&&/동료/.test(s.desc(10))).map(s=>s.id).join()`));
ok('모든 칸에 설명·아이콘',T(`SKILLS.seon.filter(s=>ROWS[s.tab]).every(s=>s.name&&typeof s.desc(1)==='string'&&s.desc(1).length>4&&skIcon(s))`));
ok('각성 이름',T("AW_NAME.seon.join('/')")==='/벌어진 원/매듭지기/건넨 해');
/* 2. 잠금 · 시험 */
ok('각성 전엔 잠김',T("canLearn(C.seon,skDef(C.seon,'d1b0_core'))")==='각성 시험 필요');
ok('2차는 1차 먼저',T("awCanStart('seon',2)")==='1차 각성 먼저');
T("S.lv=29");ok('1차 시험 Lv30 필요',T("awCanStart('seon',1)")==='Lv 30 필요');T("S.lv=30");
ok('1차 시험 받을 수 있음',T("awCanStart('seon',1)")===null);
T("awStart('seon',1)");ok('시험 받기 (쉬는 곳)',T("qActive('g2aw1')"));
T("for(const m of mates){m.stage=2;m.down=false;}");
T("for(let i=0;i<40;i++){const e=mkMob('g_icedrop',30,19,null);enemies.push(e);e.hp=1;e.mak=0;e.inv=0;hitMobBy(e,999,mates[0],0);}for(let i=0;i<30;i++){while(__tq.length)__tq.shift()();step(1/60);for(const m of mates)m.stage=2;}");
ok('시험 1단계 · 동료 빛 2단 이상 처치 40 → 2단계로',T("qSt('g2aw1').step")===1);
T("S.g2.fade=0;for(const m of mates)m.stage=0;C.seon.L=Lmx(C.seon);for(let i=0;i<30;i++){S.g2.giveCd=0;C.seon.L=Lmx(C.seon);for(const m of mates){m.x=P.x;m.y=P.y;}g2GiveShort({target:mates[i%3],free:true,quiet:true});for(const m of mates)m.stage=0;}");
const n30=T("qSt('g2aw1').n");T("S.g2.fade=100;g2PartyTick(0.01);S.g2.fade=0");ok('엷어지면 건넴 세기가 처음부터',n30>=30&&T("qSt('g2aw1').n")===0,n30+'→0');
T("for(let i=0;i<60;i++){S.g2.giveCd=0;C.seon.L=Lmx(C.seon);for(const m of mates){m.x=P.x;m.y=P.y;}g2GiveShort({target:mates[i%3],free:true,quiet:true});for(const m of mates)m.stage=0;}");
ok('시험 2단계 · 건넴 60',T("qReady('g2aw1')"));
const sp0=T('C.seon.spFree');T("awFinish('seon',1)");T('__adv()');
ok('1차 각성 「벌어진 원」 · SP +3',T("awDone('seon',1)")&&T('C.seon.spFree')===sp0+3);
/* 3. 빌드 고르기 */
T("C.seon.spFree=200;S.lv=60;addSP('d1b0_core')");ok('빌드 하나 배우면 다른 빌드 잠김',/숯 원/.test(T("canLearn(C.seon,skDef(C.seon,'d1b1_core'))")));
ok('선행 줄',/선행/.test(T("canLearn(C.seon,skDef(C.seon,'d1b0_ult'))")));
/* 4. 모든 액티브 시전 (각성 단계 강제로 열고) */
T("S.lv=250;awSt().seon={1:'done',2:'done',3:'done'};loadMap('g2f_dock',null);P.x=60*TS;P.y=23*TS-P.h;for(const e of enemies)e.gone=true;");
const acts=JSON.parse(T(`JSON.stringify(SKILLS.seon.filter(s=>/^aw[123]$/.test(s.tab)&&s.active).map(s=>s.id))`));
ok('액티브 수 (각성마다 빌드 15 · 방어 2 · 동료 4)',acts.length===63,''+acts.length);
const fails=[];let dealt=0;
for(const id of acts){const r=T(`(()=>{for(const e of enemies)e.gone=true;enemies.length=0;for(let i=0;i<4;i++){const e=mkMob('g_icedrop',Math.round(P.x/TS)+2+i,22,null);e.hpMax=e.hp=1e7;e.mak=0;enemies.push(e);}
  for(const m of mates){m.down=false;m.hp=m.hpMax;m.x=P.x-3000;m.y=P.y;m.vx=0;m.hold={x:m.x};m.stage=1;}C.seon.sk['${id}']=5;C.seon.L=Lmx(C.seon);
  const h0=enemies.reduce((a,e)=>a+e.hp,0);try{awEffect(C.seon,'${id}',5);}catch(err){return 'ERR '+err.message;}for(let i=0;i<240;i++){while(__tq.length)__tq.shift()();__adv();step(1/60);for(const m of mates){m.x=P.x-3000;}}
  return enemies.reduce((a,e)=>a+(e.gone?1e7:e.hp),0)<h0?'hit':'nohit';})()`);if(/^ERR/.test(r))fails.push(id+' '+r);else if(r==='hit')dealt++;else console.log('nohit',id);}
ok('각성 액티브 전부 오류 없이 시전',!fails.length,fails.join(' | '));
const dmgN=T(`SKILLS.seon.filter(s=>ROWS[s.tab]&&s.active&&AWP[s.id]&&AWP[s.id].f&&AWP[s.id].m>0).length`);ok('피해 스킬은 동료 없이 새벽 혼자 쳐도 맞음',dealt>=dmgN,dealt+' 맞음 / 피해 스킬 '+dmgN);
/* 5. 새벽다움 */
const ratio=T(`(()=>{const s=skDef(C.seon,'d1b0_core');const a=skMult(C.seon,s,100);const o=S.g2;S.g2=null;let b;try{b=skMult(C.seon,s,100);}finally{S.g2=o;}return a/b;})()`);
ok('새벽 각성 피해 깎이지 않음 (×1)',Math.abs(ratio-1)<1e-6,ratio.toFixed(3));
T("for(const m of mates){m.stage=1;m.down=false;}S.g2.sel=0;");T("C.seon.buf={};awEffect(C.seon,'d1b0_ult',5)");ok('궁극기 · 타오름(10초 새벽 피해 +25%) · 동료 빛은 그대로',T("C.seon.buf.dawnUp.p===25&&C.seon.buf.dawnUp.t===10&&mates.every(m=>m.stage===1)"));
const hv=up=>T(`(()=>{for(const e of enemies)e.gone=true;enemies.length=0;const e=mkMob('g_icedrop',Math.round(P.x/TS)+2,22,null);e.hpMax=e.hp=1e7;e.mak=0;enemies.push(e);C.seon.buf.dawnUp=${up?'{sid:"d1b0_ult",t:5,p:25}':'null'};const R=Math.random;Math.random=()=>0.99;hitMob(e,10,0);Math.random=R;return 1e7-e.hp;})()`);
{const a=hv(true),b=hv(false);ok('타오름 · 새벽 피해 실제로 +25%',Math.abs(a/b-1.25)<0.05,(a/b).toFixed(3));}
T("delete C.seon.buf.dawnUp");
T("mates[0].decayT=1;S.g2.sel=0;awEffect(C.seon,'d1b0_core',5)");ok('각성 스킬 · 고른 동료 빛 다시 차오름',T('mates[0].decayT')===T('G2C.decay'));
T("awEffect(C.seon,'d2b0_act',5)");ok('박자 고리 · 타오름 6초 +30%',T('C.seon.buf.dawnUp.p===30'));
T("for(const m of mates)m.shield=null;awEffect(C.seon,'d1d_in',10)");ok('원 안으로 · 새벽만 감싼다',T("mates.every(m=>!m.shield)&&C.seon.buf.awAura.sid==='d1d_in'&&C.seon.buf.awAura.dr===25"));
/* 동료 쪽 패시브 */
const md=n=>T(`(()=>{const e=mkMob('g_icedrop',70,22,null);const R=Math.random;Math.random=()=>0.5;S.g2.beatT=0;const v=mateDmg(mates[1],1,e);Math.random=R;return v;})()`);
const base=md();T("C.seon.sk.d1p_hunt=10");const up=md();ok('함께 사냥 · 동료 피해 +10%',Math.abs(up/base-1.1)<0.03,(up/base).toFixed(3));T("C.seon.sk.d1p_hunt=0");
T("const m=mates[2];mateCalc(m);globalThis.__h0=m.hpMax;C.seon.sk.d1d_tog=10;mateCalc(m);");ok('같이 버티기 · 동료 HP +10%',Math.abs(T('mates[2].hpMax/__h0')-1.1)<0.01);T("C.seon.sk.d1d_tog=0;mateCalc(mates[2])");
T("C.seon.sk.d1p_hold=10;g2PartyTick(0.01)");ok('오래 쥔 빛 · 빛 썩는 시간 +20%',Math.abs(T('G2C.decay')/12-1.2)<0.01,T('G2C.decay').toFixed(2));T("C.seon.sk.d1p_hold=0;g2PartyTick(0.01)");ok('기본값 복구',T('G2C.decay')===12);
/* 동료 줄기 */
T("for(const m of mates){m.stage=0;m.down=false;}C.seon.sk.dm1_call=5");T("awEffect(C.seon,'dm1_call',5)");ok('모두 앞으로 · 동료 전원 +1단',T("mates.every(m=>m.stage===1)"));
T("awEffect(C.seon,'dm1_ult',5)");ok('셋이 켜는 등 · 빛 3단',T("mates.every(m=>m.stage===3)&&S.g2.dmLampT>0"));
T("awEffect(C.seon,'dm2_call',5)");ok('렌즈 박자 맞추기',T('S.g2.beatT>S.time'));
T("for(const m of mates){m.x=P.x+300;}awEffect(C.seon,'dm2_guard',5)");ok('뼈배에 태우기 · 곁으로 + 보호막',T("mates.every(m=>Math.abs(m.x-P.x)<80&&m.shield)"));
T("awEffect(C.seon,'dm3_guard',5)");const hm=T(`(()=>{const m=mates[0];m.inv=0;m.shield=null;const h=m.hp=m.hpMax;hurtMate(m,100);return h-m.hp;})()`);ok('남는 사람 · 동료 받는 피해 −35%',hm>0&&hm<=100*0.65*1.15,''+hm);
T("awEffect(C.seon,'dm3_ult',5)");ok('봄이 오면',T('S.g2.dmSpringT>0'));
/* 6. 저장 · 이어하기 */
T("qAccept('g2aw2');qSt('g2aw2').n=7;saveG2()");T("S.state='title';continueGame()");T('__adv()');
ok('저장 · 각성 단계와 시험 진행 유지',T("awDone('seon',3)&&qSt('g2aw2').n===7"));
/* 7. 상한 Lv250 */
T("S.lv=249;S.xp=0;gainXP(1e12)");ok('상한 Lv250',T('S.lv')===250&&T('G2_LV_MAX')===250);
/* 8. 창 그리기 */
T("S.win='skill';S.skPage='aw';for(const st of ['aw1','aw2','aw3']){S.skStage=st;for(const b of ['atk','def','pas','sum']){S.skBranch=b;S.skSel=null;renderHUD();}}S.win=null;S.skPage='base'");ok('각성 창 3단 × 4탭 그리기',true);
console.log(results.join('\n'));console.log('test-dawn-awaken OK');
