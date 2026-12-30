/* 2탄 메아리 던전 검사 (2026-12-18) — node tools/test-g2-echo-dungeon.cjs
   입구 해금 · 메아리지기 · 깊이 고르기 · 층 몹 교체 · 층 비우기→아래층 문 · 따라 하기/엇박 · 5층 큰 메아리 · 10층 보스 · 보상·주간 의뢰 · 세트 효과 · 그림 · 저장 */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const storage=new Map();let drawCalls=[];
const mkLS=()=>({getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(String(k),String(v)),removeItem:k=>storage.delete(String(k)),clear:()=>storage.clear()});
function load(file){const noop=()=>{};const ctx=new Proxy({drawImage:(...a)=>drawCalls.push(a),measureText:()=>({width:10}),getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop,set:(o,k,v)=>(o[k]=v,true)});
  const el=()=>({getContext:()=>ctx,style:{},addEventListener:noop,appendChild:noop,append:noop,setAttribute:noop,remove:noop,click:noop,getBoundingClientRect:()=>({width:960,height:540}),classList:{add:noop,remove:noop,toggle:noop},querySelector:()=>el(),parentNode:{replaceChild:noop},cloneNode(){return el();}});
  const document={getElementById:()=>el(),createElement:()=>el(),addEventListener:noop,querySelector:()=>el(),querySelectorAll:()=>[],body:el()};
  const c={console:{log:noop,warn:noop,error:console.error},document,Image:class{constructor(){this.naturalWidth=640;this.naturalHeight=800;}},localStorage:mkLS(),performance:{now:()=>0},requestAnimationFrame:noop,__tq:[],setTimeout:f=>{c.__tq.push(f);return 0;},setInterval:noop,addEventListener:noop,devicePixelRatio:1,innerWidth:1000,innerHeight:800,Uint8Array,Uint8ClampedArray,
    location:{hash:'',pathname:'/',search:''},history:{replaceState:noop},alert:noop,confirm:()=>true,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
  c.window=c;vm.createContext(c);const s=fs.readFileSync(file,'utf8');vm.runInContext(s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>')),c);return x=>vm.runInContext(x,c);}
const ok=(c,m)=>{assert.ok(c,m);console.log('✓ '+m);};
storage.set('borrowed-sun-maple-1',JSON.stringify({map:'town',lv:40,clear:true,chs:{p3c12:{done:true}}}));
const run=load('geonnen/index.html');
run(`globalThis.__adv=function(){let n=0;while(n++<400){if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){chooseTalk(T.choices.findIndex(c=>c.label!=='그만두기'));}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}break;}};
globalThis.__tick=function(n){for(let i=0;i<n;i++){while(__tq.length)__tq.shift()();step(1/60);for(const k in pressed)pressed[k]=false;}};
globalThis.__ch=function(i){let n=0;while(S.talk&&!S.talk.choices&&n++<20){const T=S.talk;T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}chooseTalk(i);};
globalThis.__go=function(id){S.state='play';S.win=null;S.talk=null;S.g2.combatT=0;loadMap(id,M&&M.id);S.fade=0;S.fadeTo=null;};`);
run('g2NewGame()');run("S.talk=null;S.state='play';save=()=>{}");

/* 입구 */
run("S.lv=150;__go('g2f_w24')");
const ent=()=>run("(()=>{const p=M.portals.find(p=>p.to===EC_LOBBY);return !!p&&!(p.hidden&&p.hidden());})()");
ok(!ent(),'이야기 전·Lv150: G24 입구 숨김');
run("chs('g3c12').done=true;S.lv=205");ok(ent(),'이야기 끝·Lv205: G24 입구 보임');
ok(run("M.portals.find(p=>p.to===EC_LOBBY).c<M.cols"),'입구가 맵 안');

/* 나루 · 메아리지기 */
run("__go(EC_LOBBY)");ok(run("visNPCs().some(n=>n.id===EC_KEEP)"),'나루에 메아리지기');ok(run("GameArt.has(EC_KEEP)"),'메아리지기 그림');
ok(run("npcQuestState(EC_KEEP)?.mark==='!'"),'메아리지기 주간 의뢰 「!」');
run("qAccept('g2w_echo')");ok(run("qActive('g2w_echo')"),'주간 의뢰 수락');
run("npcTalk(EC_KEEP)");ok(run("S.state==='talk'&&S.talk.choices.map(c=>c.label).join('|').includes('내려가기')&&S.talk.choices.some(c=>c.label.includes('교환'))&&S.talk.choices.some(c=>c.label.includes('주간 의뢰'))"),'메아리지기 말: 내려가기·교환·주간 의뢰');
run("__ch(0)");ok(run("S.talk&&S.talk.choices.length===7"),'깊이 고르기 6단계');
ok(run("/필요/.test(S.talk.choices[1].label)&&!/필요/.test(S.talk.choices[0].label)"),'Lv205: 깊이 1만 열림');
run("__ch(0)");ok(run("S.fadeTo==='g2f_ecd1'&&ecSt().depth===1"),'깊이 1 → 1층으로');

/* 층 몹 교체 · 비우기 */
run("S.lv=235;ecSt().depth=4;__go('g2f_ecd1')");
const kinds=JSON.parse(run("JSON.stringify([...new Set(enemies.filter(e=>!e.gone).map(e=>e.kind))])"));
ok(kinds.length>=2&&kinds.every(k=>/^g_ec(old|name|bub)4$/.test(k)),'깊이 4 몹으로 교체 ('+kinds.join(',')+')');
ok(run("enemies.every(e=>e.d.lv>=230&&e.d.lv<=236)"),'몹 레벨 Lv230대');
const down=()=>run("(()=>{const p=M.portals.find(p=>p.to==='g2f_ecd2');return !(p.hidden&&p.hidden());})()");
ok(!down(),'몹 남음: 아래층 문 숨김');
run("for(const e of enemies.slice())harvest(e,true)");ok(down(),'다 비움: 아래층 문 열림');
ok(run("S.floorBest[EC_TOWER]>=1"),'층 기록');
let bad=[];for(const k of kinds){drawCalls=[];try{run(`(()=>{const e=mkMob('${k}',10,18,null);drawMob(e,S.cam);})()`);}catch(e){bad.push(k+' '+e.message);}}
for(const k of ['g_ecbig4','g_ecfirst4']){try{run(`(()=>{const e=mkMob('${k}',10,18,null);e.hp=e.hpMax*0.2;drawMob(e,S.cam);})()`);}catch(e){bad.push(k+' '+e.message);}}
assert.deepEqual(bad,[]);ok(true,'메아리 몹 5종 그리기 오류 없음');
ok(run("!/^g_ec/.test(String(MOBS.g_ecold4.vk))||RAMPS.g_ecold"),'고유 색');

/* 따라 하기 · 엇박 */
run("__go('g2f_ecd2');for(const e of enemies)e.gone=true;enemies.length=0;S.g2.rost=['miru','tesa','ina','goram','kkotdam'];S.g2.cap=3;S.g2.party=['ina','goram','kkotdam'];loadMap('g2f_ecd2','g2f_ecd1');S.fade=0;S.fadeTo=null");
run("globalThis.__e=mkMob('g_ecold4',20,18,null);enemies.push(__e);__e.spawnFx=0;globalThis.__m=mates.find(m=>m.id==='ina');__m.x=__e.x-60;__m.y=__e.y;");
ok(run("mates.length===3&&!!__m"),'편성 동료 3명');
run("ecOnSkill(__m)");ok(run("__e.ecLast==='ina'&&__e.ecOff>S.time&&!__e.ecCopy"),'처음 맞은 기술: 기억 + 엇박');
const d0=run("(()=>{__e.ecOff=0;__e.ecGuard=0;G2_MATE_BASIC=true;const a=[];for(let i=0;i<40;i++)a.push(mateDmg(__m,1,__e));return a.reduce((x,y)=>x+y)})()");
const d1=run("(()=>{__e.ecOff=S.time+4;const a=[];for(let i=0;i<40;i++)a.push(mateDmg(__m,1,__e));return a.reduce((x,y)=>x+y)})()");
ok(d1/d0>1.2,'엇박: 받는 피해 +30% ('+(d1/d0).toFixed(2)+')');
run("ecOnSkill(mates.find(m=>m.id==='goram'))");ok(run("__e.ecLast==='goram'&&!__e.ecCopy"),'다른 동료 기술: 따라 하지 않고 기억만 바뀜');
run("ecOnSkill(mates.find(m=>m.id==='goram'))");ok(run("!!__e.ecCopy&&__e.ecCopy.mid==='goram'"),'같은 동료 기술 연달아: 따라 하기 예고');
run("globalThis.__hp=mates.map(m=>m.hp);for(const m of mates){m.x=__e.x+4;m.y=__e.y+__e.h-m.h;m.shield=null;}S.g2.dshield=null;for(let i=0;i<60;i++){for(const f of REG_TICKS)f(1/60);}");
ok(run("!__e.ecCopy&&__e.ecGuard>S.time"),'따라 하기 발동 → 4초 단단해짐');
ok(run("mates.some((m,i)=>m.hp<__hp[i])"),'따라 하기가 곁의 동료를 친다');
const d2=run("(()=>{__e.ecOff=0;const a=[];for(let i=0;i<40;i++)a.push(mateDmg(__m,1,__e));return a.reduce((x,y)=>x+y)})()");run("G2_MATE_BASIC=false");
ok(d2/d0<0.6,'단단해짐: 받는 피해 −50% ('+(d2/d0).toFixed(2)+')');
ok(run("(()=>{let n=0;const _m=mateSkill;const m=__m;m.stage=3;m.skillCd=0;m.down=false;m.tgt=__e;__e.ecLast=null;__e.ecCopy=null;mateSkill(m,true);return __e.ecLast==='ina';})()"),'실제 동료 기술(mateSkill)도 기억됨');

/* 5층 큰 메아리 · 10층 보스 */
run("__go('g2f_ecd5')");ok(run("enemies.some(e=>e.ecBig&&e.kind==='g_ecbig4'&&!e.gone)"),'5층 큰 메아리');
ok(run("!!MOBS.g_ecbig4.midp&&!!MOBS.g_ecfirst4.midp"),'큰 메아리·보스 패턴');
run("__go('g2f_ecd10');__tick(100)");const B=()=>run("enemies.find(e=>e.ecBoss&&!e.gone)");
ok(run("enemies.some(e=>e.ecBoss&&!e.gone&&e.kind==='g_ecfirst4')"),'10층 보스 등장 (깊이 4)');
ok(!run("(()=>{const p=M.portals.find(p=>p.to===EC_LAST||p.label.includes('돌아가기'));return !(p.hidden&&p.hidden());})()"),'보스 살아 있음: 돌아가는 문 숨김');
run("(()=>{const e=enemies.find(e=>e.ecBoss);P.inv=9;for(let i=0;i<240;i++){updateMob(e,1/60);for(const f of REG_TICKS)f(1/60);}})()");
ok(run("(()=>{const e=enemies.find(e=>e.ecBoss);return isFinite(e.x+e.y)})()"),'보스 4초 움직임 정상');
try{run("renderHUD()");ok(true,'보스 HP 막대 그리기');}catch(e){assert.fail('HUD '+e.message);}
run("S.inv.etc.g2m_ecshard=0;S.inv.etc.g2m_ectoken=0;S.inv.mate=[];globalThis.__c0=S.coins;harvest(enemies.find(e=>e.ecBoss),true);__tick(80)");
ok(run("ecRun.won&&(S.inv.etc.g2m_ecshard||0)>=28&&S.inv.etc.g2m_ectoken===2"),'첫 돌파 보상: 조각 '+run("S.inv.etc.g2m_ecshard")+' · 증표 2');
ok(run("S.inv.mate.some(x=>/_07$/.test(iid(x)))"),'첫 돌파: 「가라앉은 이름」 한 벌');
ok(run("ecSt().bestT[4]>0&&ecSt().wkDepth[4]===1"),'깊이 기록');
ok(run("(()=>{const p=M.portals.find(p=>p.label.includes('돌아가기'));return !(p.hidden&&p.hidden());})()"),'보스 뒤: 돌아가는 문 열림');
const qs=run("JSON.stringify(S.quests.g2w_echo)");ok(/"step":1|"n":1/.test(qs)||run("qStepDone('g2w_echo')"),'주간 의뢰 진행 '+qs);
run("S.inv.etc.g2m_ecshard=0;harvest((()=>{const e=mkMob('g_ecfirst4',30,18,null);e.ecBoss=true;enemies.push(e);return e;})(),true);__tick(80)");
ok(run("S.inv.etc.g2m_ecshard>0&&S.inv.etc.g2m_ecshard<28"),'같은 주 두 번째: 반복 보상 (조각 '+run("S.inv.etc.g2m_ecshard")+')');

/* 교환 · 세트 효과 */
run("S.inv.etc.g2m_ecshard=1000;S.inv.etc.g2m_ectoken=50;S.inv.mate=[];__go(EC_LOBBY);ecShop(7)");run("__ch(0)");
ok(run("S.inv.mate.length===1&&S.inv.etc.g2m_ecshard===940"),'교환: 가라앉은 이름 = 조각 60');
run("S.talk=null;S.state='play';ecShop(8);__ch(3)");ok(run("S.inv.mate.some(x=>/_08$/.test(iid(x)))&&S.inv.etc.g2m_ectoken===40"),'교환: 전설 바닥의 빛 = 조각 150 + 증표 10');
run("S.lv=240;S.g2.meq.ina={mw:'g2m_tidebow_07',mc:'g2m_lcoat_07',mk:'g2m_kp_07'};S.g2.meq.goram={mw:'g2m_hammer_08',mc:'g2m_hcoat_08',mk:'g2m_kp_08'}");
ok(run("(()=>{const f=g2mStats('ina');return f.skcd>=8&&f.skup===15})()"),'가라앉은 이름 3셋: 재사용 −8% · 위력 +15%');
ok(run("(()=>{const f=g2mStats('goram');return f.skcd>=10&&f.grace===6})()"),'바닥의 빛 3셋: 재사용 −10% · 6초 유예');
run("(()=>{const m=mates.find(m=>m.id==='goram');m.stage=2;m.decayT=0.01;m.ecGraceUsed=false;m.ecSt0=2;g2PartyTick(1/60);globalThis.__gr=m.decayT;})()");ok(run("__gr>5"),'유예 실제 동작 (썩기 직전 +6초)');

/* 그림 */
const miss=JSON.parse(run("JSON.stringify(Object.keys(ITEMS).filter(id=>/^g2m_(ec|\\w+_0[78]$)/.test(id)))")).filter(id=>{drawCalls=[];run(`for(const k in IC)if(k===${JSON.stringify(id)})delete IC[k];icon(${JSON.stringify(id)})`);return !drawCalls.some(a=>/g2-echo-gear-v2/.test(a[0]?.src||''));});
assert.deepEqual(miss,[]);ok(true,'새 아이템 18종 그림 (g2-echo-gear-v2.png)');
ok(fs.existsSync('assets/g2-echo-gear-v2.png'),'그림 파일');

/* 저장 */
const sv=run("JSON.stringify(g2Serialize().ec)");run("g2InitState(JSON.parse(JSON.stringify(g2Serialize())))");ok(run("JSON.stringify(S.g2.ec)")===sv&&run("ecSt().clears")===2,'저장·불러오기: 기록 유지');
ok(run("BGM.MAPSONG.g2f_ecd3==='g2_echodeep'&&!!BGM.SONGS.g2_echodeep"),'던전 배경음');
console.log('PASS: 2탄 메아리 던전');
/* 재검토 추가: 다시 들어가면 층 몹이 다시 차고, 동료 가방이 차도 보상은 편지함으로, 중간 저장 뒤 깊이 유지 */
run("ecSt().depth=2;__go(EC_LOBBY);__go('g2f_ecd1');for(const e of enemies.slice())harvest(e,true);__go(EC_LOBBY);__go('g2f_ecd1')");
ok(run("enemies.filter(e=>!e.gone).length>=6&&enemies.every(e=>/2$/.test(e.kind))"),'다시 들어가면 1층 몹이 다시 참 (깊이 2)');
run("S.inv.mate=Array(48).fill('g2m_kp_06');S.inv.mail=[];ecGive('g2m_orb_07',1)");ok(run("S.inv.mail.some(m=>m.id==='g2m_orb_07')"),'동료 가방 가득: 보상은 편지함');
run("ecSt().depth=5;ecRun.depth=1;__go('g2f_ecd6')");ok(run("ecRun.depth===5&&enemies.some(e=>/5$/.test(e.kind))"),'이어하기로 중간 층에서 시작해도 깊이 유지');
console.log('PASS: 재검토 추가 항목');
