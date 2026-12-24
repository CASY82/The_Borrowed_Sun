/* 4차(Lv150) · 5차(Lv200) 각성: 책 · 쪽지 · 드롭 · 저장 · 초기화 · 메아리 · 옮기기 · 끝자락 · 조합기 36가지 · 화면 · 연출 */
const harness=require('fs').readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
for(const file of ['index.html','geonnen/index.html'])eval(harness.replace("'index.html'",JSON.stringify(file))+`
 const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c),two=file.includes('geonnen'),ok=(n,v)=>{assert.ok(v,file+' · '+n);console.log('ok',two?'2탄':'1탄',n);};
 run(two?'g2NewGame()':'newGame()');run("S.state='play';S.talk=null;S.awpv={seon:3,bran:3}");
 run(\`var K=AW45;save=()=>{};
  function aw(who,m){S.aw=S.aw||{};S.aw[who]={1:'done',2:'done',3:'done'};if(m===0)S.aw[who]={};}
  /* 빌드 고르기: 각성마다 pi 번째 빌드의 핵심기와 궁극기를 10까지 */
  function build(ch,pis){for(const k of Object.keys(ch.sk))if(ROWS[(skDef(ch,k)||{}).tab])delete ch.sk[k];pis.forEach((pi,i)=>{const p=AW_PATHS[ch.id]['aw'+(i+1)][pi];for(const s of SKILLS[ch.id])if(s.tab==='aw'+(i+1)&&s.bk===p.k&&AWP[s.id]&&['core','ult'].includes(AWP[s.id].slot))ch.sk[s.id]=10;});calc(ch);}
  function dummies(n){enemies=[];for(let i=0;i<n;i++){const e=mkMob('slime' in MOBS?'slime':Object.keys(MOBS)[0],3,3,null);e.x=P.x+30+i*14;e.y=P.y+P.h-e.h;e.hp=e.hpMax=1e12;e.gone=false;e.spawnFx=0;enemies.push(e);}}
  function all(l){S.awb={};for(const b of K.BOOK)S.awb[b.key]=l;}
  function fire(ch,id){ch.cd={};ch.L=1e6;ch.hp=ch.st.hpMax;ch.out=0;ch.keys.A=id;useSkill('A');}
  function run4(t){for(let i=0;i<t*20;i++){S.time+=.05;updateTQ(.05);for(const id in C)for(const k in C[id].cd)C[id].cd[k]=Math.max(0,C[id].cd[k]-.05);}}\`);
 const heroes=two?['seon']:['seon','bran'];

 /* ---- 자료 ---- */
 ok('칸 20개씩 · 조합기 36 · 책 20',run("(K.CELLS.length===60&&Object.keys(K.PAIRS).length===36&&K.BOOK.length===20)"));
 ok('책마다 칸이 있다',run("K.BOOK.every(b=>K.cellsOf(b).every(c=>c&&c.book===b.id&&skDef(C[c.char],c.id)))"));
 ok('원소 8가지의 모든 짝',run("(()=>{const E=['bind','fire','frost','ink','shock','sun','water','wind'];return E.every((a,i)=>E.slice(i).every(b=>K.PAIRS[K.pairKey(a,b)]))})()"));
 ok('책 20종 모두 드롭 몹이 있고 그 몹이 게임에 있다',run("K.BOOK.every(b=>Object.values(MOBS).some(d=>(d.drops||[]).some(r=>r[0]===b.id&&r[1]>0)))"));
 ok('드롭 표의 몹이 전부 있다',run("Object.values(K.DROP[K.game()]).every(s=>s.trim().split(/\\\\s+/).every(r=>MOBS[r.split(':')[0]]))"));
 ok('얻는 곳을 맵 이름으로 알려 준다',run("K.BOOK.every(b=>AW45.ui.where(b).some(r=>r.map))"));

 /* ---- 책 읽기 ---- */
 run("S.lv=149;aw('seon');aw('bran');S.inv.use={bk4_e1:9,bk5_all:1,bk_page:0}");
 ok('레벨이 모자라면 책이 남는다',run("(!K.read('bk4_e1')&&S.inv.use.bk4_e1===9)"));
 ok('3차 각성 전에는 못 읽는다',run("(()=>{S.lv=150;aw('seon',0);aw('bran',0);const r=K.read('bk4_e1');aw('seon');return !r&&S.inv.use.bk4_e1===9})()"));
 ok('한 권에 한 단계 · SP 는 그대로',run("(()=>{const sp=C.seon.spFree,n=Object.keys(C.seon.sk).length;K.read('bk4_e1');K.read('bk4_e1');return K.stageOf('e1')===2&&S.inv.use.bk4_e1===7&&C.seon.spFree===sp&&Object.keys(C.seon.sk).length===n&&rank(C.seon,K.cell(C.seon,'e1').id)===2})()"));
 if(!two)ok('브란은 3차 각성 전이면 잠들어 있다가 깨어난다',run("(()=>{const a=rank(C.bran,'b4_e1');aw('bran');return a===0&&rank(C.bran,'b4_e1')===2})()"));
 ok('5단계 뒤에는 쪽지 20장으로 바뀐다',run("(()=>{for(let i=0;i<4;i++)K.read('bk4_e1');return K.stageOf('e1')===5&&S.inv.use.bk4_e1===3&&S.inv.use.bk_page===20})()"));
 ok('쪽지 60장으로 읽을 수 있는 책만 바꾼다',run("(()=>{S.inv.use.bk_page=125;const bad=K.swap('bk5_all'),max=K.swap('bk4_e1'),good=K.swap('bk4_e2');return !bad&&!max&&good&&S.inv.use.bk4_e2===1&&S.inv.use.bk_page===65})()"));
 ok('SP 로는 배울 수 없다',run("(()=>{const ch=C.seon,s=skDef(ch,K.cell(ch,'e2').id);S.lv=250;ch.spFree=50;return canLearn(ch,s)==='책으로만 열린다'&&(addSP(s.id),ch.spFree===50&&!ch.sk[s.id])})()"));
 ok('팔 수 없다',run("K.BOOK.every(b=>!(ITEMS[b.id].sell>0))&&(()=>{const n=S.inv.use.bk_page;bulkSell('use');return S.inv.use.bk_page===n})()"));
 ok('인벤토리 밖에서 눌러도 사라지지 않고, 안에서는 창이 뜬다',run("(()=>{const n=S.inv.use.bk4_e2;S.win=null;usePotion('bk4_e2');const a=!S.awbPick&&S.inv.use.bk4_e2===n;S.win='inv';usePotion('bk4_e2');const b=S.awbPick==='bk4_e2';S.win=null;S.awbPick=null;return a&&b})()"));

 /* ---- 초기화 · 저장 ---- */
 ok('초기화해도 단계와 단축키가 남고 SP 로 돌려받지 않는다',run("(()=>{all(5);const ch=A(),id=K.cell(ch,'cap').id;ch.sk={[Object.keys(ch.sk)[0]]:1};ch.spFree=7;ch.keys={A:Object.keys(ch.sk)[0],S:null,X:id,C:null};resetSkills();return rank(ch,id)===5&&ch.keys.X===id&&ch.spFree<=8})()"));
 ok('저장하고 이어 하면 그대로',two?run("(()=>{S.awb={e1:3,all:2};const o=JSON.parse(JSON.stringify(g2Serialize()));S.awb=null;g2Continue(o);S.state='play';return S.awb.e1===3&&S.awb.all===2})()"):run("XKEYS.includes('awb')"));
 ok('책 기록이 없는 옛 저장',two?run("(()=>{const o=JSON.parse(JSON.stringify(g2Serialize()));delete o.awb;S.awb=null;g2Continue(o);S.state='play';return K.stageOf('e1')===0&&rank(C.seon,'d4_e1')===0})()"):run("(()=>{delete S.awb;return rank(C.seon,'s4_e1')===0})()"));

 if(two)ok('이어하기를 해도 새벽의 1·2·3차 각성 스킬이 남는다',run("(()=>{aw('seon');for(const s of SKILLS.seon)if(!K.byId[s.id])C.seon.sk[s.id]=1;const n=Object.values(C.seon.sk).reduce((a,b)=>a+b,0);g2Continue(JSON.parse(JSON.stringify(g2Serialize())));S.state='play';updateTQ(.01);return Object.values(C.seon.sk).reduce((a,b)=>a+b,0)===n})()"));

 /* ---- 전투 ---- */
 run("S.awpv={seon:3,bran:3};S.lv=230;aw('seon');aw('bran');for(const id in C)calc(C[id]);S.talk=null;S.state='play'");
 for(const who of heroes){
  run("P.cur='"+who+"';var ch=C['"+who+"']");const nm=run("K.whoOf(ch)");
  for(const pis of [[0,0,0],[1,1,1],[2,2,2]]){
   c.pis=pis;run("build(ch,pis);all(5);K.clear();dummies(5)");
   for(const n of [1,2,3]){c.n=n;
    ok(nm+' '+pis+' · '+n+'차 핵심기 메아리가 피해를 준다',run("(()=>{const s=K.slotOf(ch,n,'core');dummies(5);const h=enemies.map(e=>e.hp);Math.random=()=>.5;ch.D=0;SkillElements.scope(SkillElements.spec(ch,s),()=>K._test.echo(ch,s,.5));run4(1.5);return enemies.some((e,i)=>e.hp<h[i])})()"));
    ok(nm+' '+pis+' · '+n+'차 궁극기 끝자락이 피해를 준다',run("(()=>{const s=K.slotOf(ch,n,'ult');dummies(9);enemies.forEach((e,i)=>e.x=P.x+i*25);const h=enemies.map(e=>e.hp);K._test.tail(ch,s,n,10);run4(16);return enemies.some((e,i)=>e.hp<h[i])})()"));}
   ok(nm+' '+pis+' · 1차 다음 2차를 쓰면 조합기가 터지고 재사용이 돈다',run("(()=>{K.clear();dummies(5);floats=[];fire(ch,K.slotOf(ch,1,'core').id);const a=floats.some(f=>f.t===K.pairOf(ch,K.cell(ch,'m12')).name);S.time+=.5;fire(ch,K.slotOf(ch,2,'core').id);return !a&&floats.some(f=>f.t===K.pairOf(ch,K.cell(ch,'m12')).name)&&ch.cd[K.cell(ch,'m12').id]===10&&ch.buf.deep45.p===8})()"));
   ok(nm+' '+pis+' · 시간이 지나면 안 터진다',run("(()=>{K.clear();dummies(5);fire(ch,K.slotOf(ch,1,'core').id);S.time+=6;floats=[];fire(ch,K.slotOf(ch,2,'core').id);return !floats.some(f=>f.t===K.pairOf(ch,K.cell(ch,'m12')).name)})()"));
   ok(nm+' '+pis+' · 가까운 적이 없으면 재사용도 안 돈다',run("(()=>{K.clear();enemies=[];fire(ch,K.slotOf(ch,1,'core').id);fire(ch,K.slotOf(ch,2,'core').id);return !(ch.cd[K.cell(ch,'m12').id]>0)})()"));}
  ok(nm+' · 옮기기는 0.3초마다, 메아리·조합기에는 붙지 않는다',run("(()=>{build(ch,[0,0,0]);all(5);dummies(1);tq=[];const e=enemies[0],s=K.slotOf(ch,2,'core');let n=0;const old=hitMob;hitMob=function(){n++;return old.apply(this,arguments);};e.t45=0;const ctx=SkillElements.spec(ch,s);SkillElements.scope(ctx,()=>{applyEl(e,'fire',1,{});applyEl(e,'fire',1,{});});const a=n;hitMob=old;return ctx.tier===2&&a>=1&&a<=2&&e.t45>S.time})()"));
  ok(nm+' · 4차 액티브와 5차 액티브',run("(()=>{const o=[];for(const k of ['cap','all']){dummies(5);const h=enemies.map(e=>e.hp),id=K.cell(ch,k).id;fire(ch,id);const cd=ch.cd[id];run4(3);o.push(enemies.some((e,i)=>e.hp<h[i])&&cd>0);}return o.every(Boolean)&&skCdAt(ch,skDef(ch,K.cell(ch,'all').id))===36})()"));
  ok(nm+' · 빌드가 없으면 4·5차 액티브가 헛나가지 않는다',run("(()=>{const k=ch.sk;ch.sk={};const id=K.cell(ch,'all').id;fire(ch,id);const r=!(ch.cd[id]>0);ch.sk=k;return r})()"));
  ok(nm+' · 장비 스킬 레벨은 책 단계를 넘기지 않는다',run("(()=>{const o=ch.st.awlv;ch.st.awlv=7;const v=K.val(ch,'cap','pow');ch.st.awlv=o;return v===80})()"));
 }
 if(!two){
  ok('세온 되감는 등 · 빛 한 겹(15%까지)',run("(()=>{P.cur='seon';const ch=C.seon;build(ch,[0,0,0]);all(5);const u=K.slotOf(ch,1,'ult').id;ch.cd={[u]:10};ch.shield=0;ch.shieldT=0;for(let i=0;i<20;i++)K._test.onEcho(ch);return Math.abs(ch.cd[u]-3)<1e-6&&Math.abs(ch.shield-ch.st.hpMax*.15)<1})()"));
  ok('세온·브란 교대하면 조합기 재사용이 돌아오고 20초 쉰다',run("(()=>{P.cur='seon';updateTQ(.01);C.bran.cd={b5_m12:9};C.seon.cd={};C.bran.L=0;P.cur='bran';updateTQ(.01);return !C.bran.cd.b5_m12&&C.seon.cd.s5_v2===20&&C.bran.L>=14})()"));
  ok('브란 둘러선 고리: 보스 하나 = 다섯',run("(()=>{P.cur='bran';const ch=C.bran;all(5);Math.random=()=>.99;const take=()=>{ch.hp=ch.st.hpMax=1e7;P.inv=0;ch.shield=0;hurtPlayer(1e6,0,true);return 1e7-ch.hp;};enemies=[];const a=take();dummies(1);enemies[0].fboss=true;const b=take();return Math.abs(b/a-.875)<.02})()"));
  ok('브란 모아 치르는 셈은 빚을 7 던다',run("(()=>{const ch=C.bran;build(ch,[0,0,0]);K.clear();dummies(3);ch.cd={};ch.D=50;K._test.tryMix(ch,1);K._test.tryMix(ch,2);return Math.abs(ch.D-43)<1e-6})()"));
 }else{
  ok('새벽 잇는 숯불: 켜 둔 타오름은 6초까지만 길어진다',run("(()=>{const ch=C.seon;all(5);ch.buf.dawnUp={t:5,p:30};for(let i=0;i<30;i++)K._test.onEcho(ch);const a=ch.buf.dawnUp.t;delete ch.buf.dawnUp;K._test.onEcho(ch);return Math.abs(a-11)<1e-6&&ch.buf.dawnUp.t===4&&ch.buf.dawnUp.p===10})()"));
  ok('새벽 불을 쥔 몸 -16%',run("(()=>{const ch=C.seon;Math.random=()=>.99;S.g2.fade=0;const take=()=>{ch.hp=ch.st.hpMax=1e7;P.inv=0;ch.shield=0;hurtPlayer(1e6,0,true);return 1e7-ch.hp;};enemies=[];delete ch.buf.dawnUp;const a=take();ch.buf.dawnUp={t:9,p:10};const b=take();return Math.abs(b/a-.84)<.02})()"));
  ok('새벽 셋에게 나눈 빛: 동료 빛 +1단',run("(()=>{const ch=C.seon;if(!mates.length)return true;const m=selMate();m.down=false;m.stage=0;build(ch,[0,0,0]);K.clear();dummies(3);ch.cd={};K._test.tryMix(ch,1);K._test.tryMix(ch,2);return m.stage===1&&S.g2.mix45T>S.time})()"));
 }
 ok('조합기 36가지가 모두 적을 때리고 상태가 남는다',run("(()=>{const ch=A(),bad=[];Math.random=()=>.5;for(const k in K.PAIRS){const q=K.PAIRS[k],[a,b]=k.split('+');dummies(4);const h=enemies.map(e=>e.hp);ch.hp=ch.st.hpMax/2;const hp0=ch.hp;K._test.mixCast(ch,q,5,enemies[0],a,b);run4(4.5);const hits=enemies.some((e,i)=>e.hp<h[i]),st=(!q.state.burn||enemies.some(e=>e.burnT>0))&&(!q.state.ink||enemies.some(e=>e.inkT>0))&&(!q.state.heal||ch.hp>hp0)&&(!q.state.mark||enemies.some(e=>e.markT>0));if(!hits||!st)bad.push(k);}if(bad.length)console.log('안 됨',bad);return !bad.length})()"));
 ok('쪽지는 레벨이 되는 몹만 떨어뜨린다',run("(()=>{Math.random=()=>0;const m=M;if(K.game()===2)M=MAPS.g2f_w24||M;const drop=lv=>{drops=[];dropLoot({x:0,y:0,w:8,h:8,d:{lv,xp:1,drops:[],coin:[0,0]}});return drops.some(d=>d.id==='bk_page');};const r=drop(200)&&!drop(100);M=m;return r})()"));

 /* ---- 화면 · 연출 · 소리: 오류를 삼키지 않게 직접 부른다 ---- */
 run("Math.random=()=>.4;S.inv.use={bk4_e1:3,bk5_all:1,bk_page:200}");
 for(const who of heroes)for(const l of [0,3,5]){c.l=l;run("P.cur='"+who+"';build(A(),[0,1,2]);all(l);S.win='skill';S.skPage='aw'");for(const t of ['aw4','aw5'])run("S.skStage='"+t+"';for(const s of SKILLS[A().id].filter(s=>s.tab==='"+t+"')){S.hits=[];S.skSel=s.id;drawSkillWin();}");}
 ok('스킬 창 4차·5차 쪽이 모든 칸을 그린다',true);
 ok('다른 차수로 갈아타는 단추 6개',run("(()=>{S.hits=[];S.skStage='aw1';drawSkillWin();return AW_TABS.length===5})()"));
 run("S.win='inv';S.winTab='use';for(const id of ['bk4_e1','bk5_all','bk_page']){S.awbPick=id;S._swapSel='bk4_e1';S.hits=[];AW45.ui.drawPick();}S.win=null;S.awbPick=null;all(5);AW45.ui.drawMixBar();");
 ok('책 읽기 · 쪽지 창 · 섞기 표시줄',true);
 run("(()=>{PIX.open({x:0,y:0});const F=AW45.fxTable.FX,at=[{x:20,y:20,e:null},{x:60,y:20,e:null}];for(const k in K.PAIRS){const q=K.PAIRS[k],[a,b]=k.split('+');for(const el of [0,.1,.3,.6,1])F.mix({q,a,b,x:9,y:9,gy:20,at,seed:1,T:1.2},el,{x:0,y:0});AW45.fxTable.mixSound(q,a,b).forEach(n=>{if(n.length!==7||!(n[2]>0)||!(n[4]>0))throw Error('소리 '+k);});F.drop({q,a,b,x:9,gy:20,i:1,seed:1,T:.5},.3,{x:0,y:0});}for(const f of ['proj','chain','nearest','rain'])F.echo({f,el:'sun',at,x:9,y:9,face:1,len:200,seed:1,T:.5},.2,{x:0,y:0});for(const f of ['screen','nova','pillar','field','multi','rain'])F.tail({f,el:'ink',at,x:9,gy:20,w:200,seed:1,T:1},.4,{x:0,y:0});for(const el of [.1,.6,1.4,2])F.all({els:['sun','ink','wind'],T:2.1},el,{x:0,y:0});F.cap({els:['sun','ink','wind'],T:1},.4,{x:0,y:0});F.read({tab:'aw4',T:1},.4,{x:0,y:0});F.trans({el:'fire',at,T:.4},.1,{x:0,y:0});PIX.flush();})()");
 ok('연출과 소리가 오류 없이 그려진다',true);
 /* 도트 연출: 실제로 찍힌 점을 꺼내 본다 */
 run("(()=>{const T=AW45.fxTable,cam={x:0,y:0},at=[0,1,2,3].map(i=>({x:170+i*40,y:213,e:null}));globalThis.shotPx=(k,v,el)=>{let r=null;PIX.tap=b=>{r=b.slice();};PIX.open(cam);T.FX[k](Object.assign({x:240,y:213,gy:226,w:200,len:200,face:1,seed:7,at},v),el,cam);PIX.flush();PIX.tap=null;return r||new Uint32Array(1);};})()");
 ok('조합기 36가지는 저마다 다른 장면이다',run("(()=>{const T=AW45.fxTable,seen=new Set();for(const k in K.PAIRS){const q=K.PAIRS[k],[a,b]=k.split('+');if(!(q.f==='rain'?T.RAINFX:T.MIXFX)[k])return false;const D=T.MIXT[q.f],v={q,a,b,T:D},p=shotPx('mix',v,D*.5),r=shotPx('mix',Object.assign({},v,{a:b,b:a}),D*.5);let n=0,h='';for(let i=0;i<p.length;i++)if(p[i]){n++;if(i%7===0)h+=i+':'+p[i]+',';}if(n<150||seen.has(h)||p.some((c,i)=>c!==r[i]))return false;seen.add(h);}return seen.size===36})()"));
 ok('도트는 불투명한 색만 쓴다',run("(()=>{const q=K.PAIRS['fire+water'];return shotPx('mix',{q,a:'fire',b:'water',T:4.3},2).every(c=>c===0||c>>>24===255)})()"));
 ok('원소 8종의 맞는 그림·바닥 그림이 모두 다르다',run("(()=>{const T=AW45.fxTable,els=Object.keys(T.HIT),one=(k,v,el)=>new Set(els.map(e=>shotPx(k,Object.assign({el:e,T:1},v),el).join())).size;return els.length===8&&Object.keys(T.GROUND).length===8&&one('echo',{f:'proj'},.4)===8&&one('tail',{f:'nova'},.5)===8&&one('tail',{f:'multi'},.7)===8&&one('tail',{f:'rain'},.6)===8})()"));
`);
console.log('PASS');
