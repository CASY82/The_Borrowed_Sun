/* 버프 검사 (2026-12-11): 버프 기술 지속시간 · 버프 물약 6종(사용·스탯·만료·상점·드랍·그림) · 버프 줄 그리기 · 2탄 손등 맞대기/또 와 */
const assert=require('node:assert/strict');
const src=require('fs').readFileSync(__dirname+'/test-party-smoke.cjs','utf8');
eval(src.split("const run=load(")[0]);
const ok=(c,m)=>{assert.ok(c,m);console.log('✓ '+m);};
for(const f of ['index.html','geonnen/index.html']){const run=load(f);
  ok(run('BUFF_POT_IDS.length===6&&BUFF_POT_IDS.every(id=>ITEMS[id]&&ITEMS[id].type==="use"&&ITEMS[id].buff)'),f+' 버프 물약 6종');
  run("newGame();S.state='play';S.talk=null;S.lv=80;toast=()=>{};const ch=A();calc(ch);ch.hp=ch.st.hpMax;globalThis.__b={min:ch.st.min,hp:ch.st.hpMax,def:ch.st.def}");
  run("S.inv.use.pb_atk1=2;S.inv.use.pb_hp2=1;S.inv.use.pb_def1=1;usePotion('pb_atk1');usePotion('pb_hp2');usePotion('pb_def1')");
  ok(run('A().st.min>=Math.round(__b.min*1.2)-1&&A().st.hpMax===Math.round(__b.hp*1.5)&&A().st.def>__b.def'),f+' 물약: 공격력 +20% · 최대 HP +50% · 방어력 오름');
  ok(run('S.inv.use.pb_atk1===1&&!S.inv.use.pb_hp2&&S.pbuf.atk.t===180&&S.pbuf.hp.t===300'),f+' 물약 하나씩 쓰고 3분/5분');
  run("usePotion('pb_atk1')");ok(run('S.inv.use.pb_atk1===1||S.pbuf.atk.pct===20'),f+' 같은 세기는 시간만 새로');
  ok(run('buffList().filter(o=>o.item).length===3'),f+' 버프 줄에 물약 3개');
  run("S.pbuf.atk.t=0.5;S.pbuf.def.t=0.5;for(let i=0;i<60;i++){S.state='play';S.talk=null;step(1/60);}");ok(run('!S.pbuf.atk&&!S.pbuf.def&&!!S.pbuf.hp&&Math.abs(A().st.min-__b.min)<=1'),f+' 시간이 다 되면 힘·단단함 끝, 생명은 남음');
  run("S.shopList=['hp1','hp2','mp1'];S.win='shop';step(1/60)");ok(run("S.shopList.includes('pb_atk1')&&S.shopList.includes('pb_hp2')"),f+' 물약 가게에 버프 물약 (Lv60+ 큰 것)');
  run("S.win=null;Math.random=()=>0.01;globalThis.__e={x:10,y:10,w:20,h:20,d:{coin:[0,0],drops:[],lv:80},boss:true};drops.length=0;dropLoot(__e)");ok(run("drops.some(d=>/^pb_/.test(d.id))"),f+' 보스가 버프 물약을 떨군다');
  ok(run('(()=>{try{renderHUD();return true;}catch(e){return e.message;}})()')===true,f+' 버프 줄 그리기');
}
/* 1탄 버프 기술 */
const run=load('index.html');
run("newGame();S.state='play';S.talk=null;S.lv=200;toast=()=>{};S.awpv={seon:3,bran:3};S.aw={seon:{1:'done',2:'done',3:'done'},bran:{1:'done',2:'done',3:'done'}};const ch=C.seon;ch.sk={lamp:1,ward:10,beacon:10,mend:1,salt:1,s2_watch:20};ch.keys={A:'ward',S:'beacon',X:'s2_watch',C:null,A2:null,S2:null,X2:null,C2:null};calc(ch);ch.L=999;ch.cd={};useSkill('A');useSkill('S');useSkill('X')");
ok(run('C.seon.buf.ward.t===180&&C.seon.buf.watch.t===180&&C.seon.buf.beacon.t>=180'),'등불 방패·파수 3분, 가호 3분×시너지');
ok(run("/^3분/.test(skDef(C.seon,'ward').desc(10))&&/^3분/.test(skDef(C.seon,'s2_watch').desc(20))"),'설명에도 새 시간');
ok(run('SUM_T.call(20)===180&&SUM_T.ult(20)===180&&SUM_T.guard(20)===120'),'소환 3분 · 지키기 2분');
ok(run("buffList().some(o=>o.k==='ward'&&o.s&&o.s.id==='ward')"),'버프 줄에 기술 아이콘');
/* 모든 기술 버프는 글자 대신 쓴 기술 아이콘으로 (연계 파동 pulse_·오라·청산·연대 장부 포함) */
run("const pid=Object.keys(AWP).find(id=>AWP[id].f==='pulse'),aid=Object.keys(AWP).find(id=>AWP[id].f==='aura');C.seon.buf={};C.bran.buf={};const pw=SKILLS.seon.some(x=>x.id===pid)?'seon':'bran';C[pw].buf['pulse_'+pid]={sid:pid,t:8};C.seon.buf.joint={t:15};C.seon.buf.forgive={t:3};C.seon.buf.watch={t:15};globalThis.__pw=pw;globalThis.__pid=pid");
ok(run("(()=>{const sw=P.cur;const out=[];for(const w of ['seon','bran']){P.cur=w;out.push(...buffList());}P.cur=sw;return out.length>=4&&out.every(o=>o.item||o.s);})()"),'버프 줄: 파동·연대 장부·탕감 모두 기술 아이콘');
ok(run("(()=>{const ch=C.bran;ch.buf={pulse_x:{t:5},settle:{t:5}};const sw=P.cur;P.cur='bran';const L=buffList();P.cur=sw;return L.find(o=>o.k==='settle').s&&L.find(o=>o.k==='settle').s.id==='settle';})()"),'청산 버프도 기술 아이콘');
/* 2탄 */
const g2=load('geonnen/index.html');g2('g2ProtoNew()');g2("S.talk=null;S.state='play';toast=()=>{};const ch=C.seon;ch.sk={give1:1,pull:1,chaing:1,twolamp:1,lend:20,again:20};ch.keys={A:'lend',S:'again',X:null,C:null,A2:null,S2:null,X2:null,C2:null};ch.L=999;ch.cd={};S.g2.sel=0;mates[0].x=P.x+20;useSkill('A');useSkill('S')");
ok(g2('mates[0].lendT===120&&S.g2.againT>=90'),'2탄 손등 맞대기 2분 · 또 와 1분 30초 이상');
ok(g2("buffList().some(o=>o.k==='g2again')&&buffList().some(o=>o.k.startsWith('g2lend'))"),'2탄 버프 줄');
console.log('test-buffs OK');
