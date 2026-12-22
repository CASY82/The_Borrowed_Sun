/* 2탄 M2 · 1부 1~5장 통과 스모크 (기획서 v1.5 12-5 test-chapter-flow 일부)
   geonnen/index.html 을 vm에 올리고, 장마다 다음 박자의 조건을 채우며(이동·말 걸기·사냥·건넴) 끝까지 간다.
   사냥 조건과 보스는 입력을 흉내 내는 간단한 봇으로 실제로 싸운다(새벽은 버티기 위해 HP만 채움). 걸린 시간·레벨을 출력한다. */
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

/* 2탄 · 동료 고유 기술 · 스킬 트리 · 손님 · 사이드 기술 검증 (기술마다 실제 수치를 확인) */
run('g2NewGame()');run('__adv()');
run(`for(const id of G2_CH){const st=chs(id);st.done=true;for(const b of g2ChDef(id).beats)st.b[b.id]=1;}g2Join('tesa',{cap:3});g2Join('ina');g2Join('goram');S.lv=30;calc(C.seon);C.seon.hp=C.seon.st.hpMax;C.seon.L=Lmx(C.seon);
  S.g2.party=['miru','tesa','ina'];loadMap('g2f_dock',null);P.x=60*TS;P.y=(22+1)*TS-P.h;for(const e of enemies)e.gone=true;S.g2.combatT=0;`);
const T=(x)=>run(x);
T('globalThis.__E=[]');const spawn=(kind,dc)=>T(`(()=>{const e=mkMob('${kind}',Math.round(P.x/TS)+${dc},22,null);enemies.push(e);__E.push(e);return __E.length-1;})()`);
const prep=`for(const m of mates){m.x=P.x-20;m.y=P.y;m.stage=2;m.skillCd=0;m.hp=m.hpMax;m.down=false;}S.g2.lastSk=null;`;
const results=[];const ok=(name,cond,info)=>{assert.ok(cond,name+' · '+(info||''));results.push('✓ '+name+(info?' ('+info+')':''));};
/* 미루 · 몸빛 덮개 */
T(prep);spawn('g_icedrop',4);T("for(const m of mates)m.hp=m.hpMax*0.4;C.seon.hp=C.seon.st.hpMax*0.4");
T("mateSkill(mates.find(m=>m.id==='miru'),true)");
ok('미루 몸빛 덮개 · 동료 전원 보호막 20%',T("mates.every(m=>m.shield&&Math.abs(m.shield.amt-Math.round(m.hpMax*0.2))<=1)"),T("mates.map(m=>m.shield.amt+'/'+m.hpMax).join(' ')"));
ok('미루 몸빛 덮개 · 새벽도 감쌈',T("!!(S.g2.dshield&&S.g2.dshield.amt>0)"));
const hp0=T('C.seon.hp');T('P.inv=0;hurtPlayer(30,P.x+20)');ok('새벽 덮개가 피해를 먼저 받음',T('C.seon.hp')===hp0&&T('S.g2.dshield.amt')<T('Math.round(C.seon.st.hpMax*0.2)'));
ok('미루 · 빛 단계 1 소모 + 재사용',T("(()=>{const m=mates.find(m=>m.id==='miru');return m.stage===1&&m.skillCd>7;})()"));
/* 테사 · 이름 읽기 */
T(prep+"for(const e of enemies)e.gone=true;");const ti=spawn('g_store26',3);T(`mates.find(m=>m.id==='tesa').tgt=__E[${ti}]`);const mk0=T(`__E[${ti}].mak`);
T("mateSkill(mates.find(m=>m.id==='tesa'),true)");const mk1=T(`__E[${ti}].mak`);
ok('테사 이름 읽기 · 막 −30%',Math.abs(mk1-mk0*0.7)<2,mk0+'→'+Math.round(mk1));ok('테사 · 읽힌 표시',T(`__E[${ti}].g2read>S.time`));
/* 이나·에코 · 따라 하기 (테사 직후) */
T("const ina=mates.find(m=>m.id==='ina');ina.stage=2;ina.skillCd=0;ina.tgt=enemies["+ti+"];");const mk2=T(`__E[${ti}].mak`);
T("mateSkill(mates.find(m=>m.id==='ina'),true)");ok('이나·에코 따라 하기 · 테사 기술을 60%로 (막 −18%)',T(`__E[${ti}].mak`)<mk2-mk2*0.17,Math.round(mk2)+'→'+Math.round(T(`__E[${ti}].mak`)));
ok('따라 하기 연출',T("g2fx.some(f=>f.k==='echoW')"));
/* 이나 · 물살 화살 다섯 발 (따라 할 기술 없음) */
T(prep+"for(const e of enemies)e.gone=true;");const ai=spawn('g_icemoth26',5);T(`mates.find(m=>m.id==='ina').tgt=__E[${ai}];S.g2.lastSk=null;`);
const ah=T(`__E[${ai}].hp`);T("mateSkill(mates.find(m=>m.id==='ina'),true)");T('__tick(90)');const arrows=T("g2fx.filter(f=>f.k==='arrow').length");
ok('이나 물살 화살 · 피해',T(`__E[${ai}].hp<${ah}||__E[${ai}].gone`),'HP '+ah+'→'+Math.round(T(`__E[${ai}].hp`)));
/* 고람 · 불을 나누자 */
T("S.g2.party=['goram','miru','ina'];g2SyncParty(g2WantParty());"+prep+"for(const e of enemies)e.gone=true;");for(const dc of [3,4,5])spawn('g_icemoth26',dc);
T("mateSkill(mates.find(m=>m.id==='goram'),true)");ok('고람 도발 · 주변 적이 고람을 노림',T("live().every(e=>e.g2tgt&&e.g2tgt.id==='goram')"));
const gm='mates.find(m=>m.id==="goram")';const gh=T(gm+'.hp');T(`(()=>{const m=${gm};m.inv=0;m.vx=0;hurtMate(m,100,m.x+50);})()`);
ok('고람 버팀 · 받는 피해 −40%, 밀리지 않음',T(gm+'.hp')>=gh-100*0.6*1.1-1&&Math.abs(T(gm+'.vx'))<1,'−'+Math.round(gh-T(gm+'.hp')));
T("for(const e of enemies)e.gone=true;");const gi=spawn('g_store26',2);const gk=T(`__E[${gi}].mak`);T(`(()=>{const m=${gm};m.stage=3;hitMobBy(__E[${gi}],500,m,10);})()`);ok('고람 · 고임 막은 못 깎음',T(`__E[${gi}].mak`)===gk);
/* 손님 */
T("S.g2.party=['miru'];mates=[];g2SyncParty(['miru','haze','serafin']);"+prep+"for(const e of enemies)e.gone=true;");for(const dc of [3,4,6])spawn('g_icedrop',dc);
T("mateSkill(mates.find(m=>m.id==='haze'),true)");ok('하제 렌즈 박자 · 5초',T('S.g2.beatT-S.time')>4.9);
const bt=T("(()=>{const m=mates.find(m=>m.id==='miru'),e=live()[0];S.time=Math.ceil(S.time/G2_BEAT)*G2_BEAT+0.02;const R0=Math.random;Math.random=()=>0.5;const on=mateDmg(m,1,e);S.time+=G2_BEAT*0.5;const off=mateDmg(m,1,e);Math.random=R0;return on/off;})()");
ok('박자에 맞은 동료 공격 2배',bt>1.6,bt.toFixed(2)+'배');
T("(()=>{const m=mates.find(m=>m.id==='serafin');m.tgt=live()[0];})()");T("mateSkill(mates.find(m=>m.id==='serafin'),true)");ok('세라핀 흘림꾼 명단 · 최대 3에 표식',T("live().filter(e=>e.g2mark2>S.time).length")===3);
/* 스킬 트리 */
T("S.g2.combatT=0;g2TreePick('miru',0,0);g2TreePick('goram',0,1);g2TreePick('goram',1,1);g2TreePick('goram',2,1);g2TreePick('tesa',0,1);g2TreePick('ina',0,0)");
ok('트리 · 미루 넓은 덮개 → 28%',Math.abs(T("g2TV('miru','shield',1)")-1.4)<1e-9);ok('트리 · 고람 뼈배 장인 HP +20%',T("(()=>{const m=G2_MSTORE.goram;mateCalc(m);return m.hpMul;})()")>1.19);
ok('트리 · 테사 깊이 읽기 −45%',T("g2TV('tesa','cut',0.3)")===0.45);ok('트리 · 이나 물살 일곱',T("g2TV('ina','volley',5)")===7);ok('트리 · 고람 단단한 뼈',T("g2TV('goram','armor',0.6)")===0.45);
T("S.lv=12;");ok('트리 · 단계 잠김 (Lv16 미만이면 2단 효과 없음)',T("g2TreePick('miru',1,0),g2TreeOf('miru')[1]")===undefined);T('S.lv=30');
T("S.g2.combatT=3;g2TreePick('miru',0,1)");ok('트리 · 싸움 중엔 못 바꿈',T("g2TreeOf('miru')[0]")===0);T('S.g2.combatT=0');
/* 사이드 기술 */
ok('렌즈 한 줌 · 사이드 전엔 잠김',/렌즈지기의 손/.test(T("canLearn(C.seon,skDef(C.seon,'lens'))")));
T("loadMap('g1c6irene',null);npcTalk('noxlens')");T('__adv()');ok('「렌즈지기의 손」 → 배울 수 있음',T("S.g2.side.lens")===1&&T("canLearn(C.seon,skDef(C.seon,'lens'))")===null);
T("C.seon.sk.lens=1;loadMap('g2f_dock',null);S.g2.party=['miru'];g2SyncParty(['miru']);"+prep+"mates[0].stage=0;S.g2.sel=0;C.seon.L=5;C.seon.cd.lens=0;C.seon.keys.A='lens';");const L0=T('C.seon.L');T("useSkill('A')");
ok('렌즈 한 줌 · 광 없이 빛 +1단',T('mates[0].stage')===1&&T('C.seon.L')===L0&&T('S.g2.fade')===0);
T("loadMap('g1c11eira',null);npcTalk('lena2')");T('__adv()');ok('「보증인의 눈」(레나) → 집행 표식',T('S.g2.side.exec')===1);
T("C.seon.sk.exec=1;loadMap('g2f_dock',null);g2SyncParty(['miru']);for(const e of enemies)e.gone=true;");const xi=spawn('g_icemoth26',3);T('P.face=1;g2CmdFocus()');
ok('집행 표식 · F 집중 표적 +10%',T(`__E[${xi}].g2exec>S.time`)&&T(`(()=>{const e=__E[${xi}],m=mates[0];S.g2.beatT=0;const R0=Math.random;Math.random=()=>0.5;const a=mateDmg(m,1,e);e.g2exec=0;const b=mateDmg(m,1,e);Math.random=R0;return a/b;})()`)>1.05);
/* 저장 */
T('saveG2()');const sv=JSON.parse(storage.get('borrowed-sun-geonnen-1'));ok('저장 · 트리·사이드',sv.mtree&&sv.mtree.goram&&sv.mtree.goram[2]===1&&sv.side.lens===1);
T("S.state='title';continueGame()");T('__adv()');ok('이어하기 · 트리 유지',T("g2TV('goram','hp',1)")===1.2);
/* 새벽 스킬 트리 · 1탄 세온·브란과 같은 틀(탭마다 6개, 선행 줄, 줄 레벨) */
ok('새벽 · 탭마다 6개(공격·방어·패시브) · 동료 버프 10',T(`SKILLS.seon.filter(s=>s.tab==='sum').length`)===10&&['atk','def','pas'].every(t=>T(`SKILLS.seon.filter(s=>s.tab==='${t}').length`)===6));
ok('새벽 · 모든 칸이 맨 아래 하나로 이어짐',['atk','def','pas'].every(t=>T(`(()=>{const L=SKILLS.seon.filter(s=>s.tab==='${t}'),last=L.find(s=>s.row===4);const seen=new Set();const go=id=>{if(seen.has(id))return;seen.add(id);for(const p of skDef(C.seon,id).pre)go(p);};go(last.id);return seen.size===6&&last.pre.length===2;})()`)));
ok('새벽 · 줄 레벨 1탄과 같음(1·3·6·9·12)',T('ROW_LV.join()')==='1,3,6,9,12');
T("S.lv=30;C.seon.sk={};C.seon.spFree=50;S.g2.side={lens:1,exec:1}");
ok('선행 없이 못 배움',/선행/.test(T("canLearn(C.seon,skDef(C.seon,'chaing'))")));
T("addSP('give1')");ok('선행 배우면 열림',T("canLearn(C.seon,skDef(C.seon,'chaing'))")===null);
ok('줄 레벨 잠김(Lv10에 맨 아래 Lv12)',/Lv 12/.test(T("S.lv=10;C.seon.sk.lend=1;C.seon.sk.echo=1;const r=canLearn(C.seon,skDef(C.seon,'again'));S.lv=30;r")));
T("loadMap('g2f_dock',null);S.g2.party=['miru','tesa'];g2SyncParty(['miru','tesa']);"+prep+"S.g2.sel=1;C.seon.L=Lmx(C.seon);C.seon.cd.lend=0;C.seon.keys.A='lend';C.seon.sk.lend=10");
T("useSkill('A')");ok('손등 맞대기 · 고른 동료 강화 (2026-12-11부터 20+레벨×5초)',T('mates[1].lendT')===T("G2_BUFF_DUR.lend(rank(C.seon,'lend'))")&&Math.abs(T('mates[1].lendP')-0.35)<0.02);
ok('손등 맞대기 · 피해 증가',T(`(()=>{const m=mates[1],e=__E[0]||live()[0];const R0=Math.random;Math.random=()=>0.5;const a=mateDmg(m,1,e);m.lendT=0;const b=mateDmg(m,1,e);m.lendT=6;Math.random=R0;return a/b;})()`)>1.3);
T("C.seon.sk.carry=10;C.seon.sk.warmhand=10;C.seon.sk.remain=10;g2PartyTick(0.01)");
ok('멀리 닿는 빛 · 건넴 사거리 +80',T('G2C.giveRange')===260+80);ok('따뜻한 손 · 받기 재사용 −15%',Math.abs(T('G2C.recvCd')-6*0.85)<1e-9);
T("mates[0].hp=0;mates[0].down=true;mateRise(mates[0],0.3)");ok('남은 불 · 일으키면 HP 더, 빛 1단',T('mates[0].stage')===1&&Math.abs(T('mates[0].hp/mates[0].hpMax')-0.45)<0.01);
T("C.seon.sk.carry=0;C.seon.sk.warmhand=0;C.seon.sk.remain=0;g2PartyTick(0.01)");ok('기본값 복구',T('G2C.giveRange')===260&&T('G2C.recvCd')===6);
T("S.win='skill';for(const t of ['atk','def','pas','sum']){S.skTab=t;S.skSel=null;renderHUD();}S.win=null");ok('새벽 스킬 창 4탭 그리기',true);
/* 창 그리기 (오류 없이) */
T("S.win='g2mates';for(let t=0;t<4;t++){S.g2.mwTab=t;for(let k=0;k<4;k++){S.g2.mwSel=k;renderHUD();}}S.win=null");ok('동료 관리 창 4탭 그리기',true);
console.log(results.join('\n'));console.log('test-mate-skills OK');
