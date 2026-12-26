/* 2탄 동료 세트 효과 검사 — node tools/test-mate-sets.cjs
   이름이 있는 세트는 모두 효과가 있고(2셋·3셋), 그 효과가 실제 싸움 계산에서 듣는지 본다. */
const src=require('fs').readFileSync(__dirname+'/test-party-smoke.cjs','utf8');eval(src.split("const run=load(")[0]);
const A=require('node:assert/strict'),ok=(c,m)=>{A.ok(c,m);console.log('✓ '+m);};
const run=load('geonnen/index.html');run('g2NewGame()');run("S.talk=null;S.state='play';save=()=>{};toast=()=>{};S.lv=60;S.g2.rost=['miru','tesa','ina','goram','kkotdam'];S.g2.cap=3;S.g2.party=['ina','goram','kkotdam'];loadMap('g1c6kanon',null);S.fade=0;S.fadeTo=null;S.state='play';S.talk=null;g2SyncParty(['ina','goram','kkotdam']);Math.random=()=>0.5");
run(`globalThis.__set=(t,n)=>{const p=['g2m_tidebow_0'+t,'g2m_lcoat_0'+t,'g2m_kp_0'+t];S.g2.meq.ina={mw:n>0?p[0]:null,mc:n>1?p[1]:null,mk:n>2?p[2]:null};globalThis.__m=mates.find(m=>m.id==='ina');mateCalc(__m);__m.down=false;__m.inv=0;__m.shield=null;__m.hp=__m.hpMax;return g2mStats('ina');}`);
const names=JSON.parse(run('JSON.stringify(Object.keys(G2M_SETNM))'));
for(const t of names){
  ok(run(`[2,3].every(n=>G2M_SETFX[${t}][n]&&Object.keys(G2M_SETFX[${t}][n][0]).length&&G2M_SETFX[${t}][n][1])`),run(`G2M_SETNM[${t}]`)+': 2셋·3셋 효과가 있다 — '+run(`g2mSetTxt(${t})`));
  ok(run(`Object.keys(ITEMS).filter(id=>ITEMS[id].type==='mgear'&&ITEMS[id].tier===${t}).every(id=>ITEMS[id].desc.includes('세트')&&ITEMS[id].desc.split('2셋').length===2)`),'  아이템 설명에 세트 글이 한 번씩');}
/* 2셋: 능력치가 정말 더해지는가 (낀 물건의 합과 비교) */
const sum=(t,n,k)=>run(`['tidebow','lcoat','kp'].slice(0,${n}).reduce((a,x)=>a+(ITEMS['g2m_'+x+'_0${t}'].stats.${k}||0),0)`);
for(const [t,k,v] of [[4,'atk',6],[5,'def',5],[6,'atk',8]]){ok(run(`__set(${t},1).${k}`)===sum(t,1,k),t+'단계 하나만 끼면 덤 없음');ok(run(`__set(${t},2).${k}`)===sum(t,2,k)+v,t+'단계 2셋: '+k+' +'+v);}
/* 긴 밤 2셋: 물약 */
const pot=n=>run(`(()=>{__set(3,${n});S.inv.use={hp3:5};__m.hp=1;__m.potCd=0;S.g2.potWindow=0;__m.tgt=null;const h=__m.hp;updateMate(__m,0);return __m.hp-h;})()`);
{const a=pot(1),b=pot(2);ok(a>0&&Math.abs(b/a-1.15)<0.01,'긴 밤 배급 2셋: 물약 '+a+' → '+b.toFixed(1));}
/* 란 3셋: 썩는 시간 */
const dec=(t,n)=>run(`(()=>{__set(${t},${n});for(const e of enemies)e.gone=true;enemies.length=0;__m.stage=1;__m.decayT=G2C.decay;__m.tgt=null;let s=0;while(__m.stage>0&&s<40){g2PartyTick(1/60);s+=1/60;}return s;})()`);
{const a=dec(4,2),b=dec(4,3);ok(Math.abs(b-a-2)<0.15,'란 렌즈지기 3셋: 빛 한 단이 '+a.toFixed(1)+'초 → '+b.toFixed(1)+'초');}
/* 매듭섬 3셋: 버티기 */
run('__set(5,2);hurtMate(__m,1e7,0)');ok(run('__m.down'),'매듭섬 2셋: 큰 피해에 쓰러진다');
run('__set(5,3);hurtMate(__m,1e7,0)');ok(run('!__m.down&&__m.hp===Math.round(__m.hpMax*0.2)'),'매듭섬 그물 3셋: HP 20%로 버틴다');
run('__m.inv=0;hurtMate(__m,1e7,0)');ok(run('__m.down'),'  60초 안에 다시 맞으면 쓰러진다');
run('S.time+=61;__set(5,3);hurtMate(__m,1e7,0)');ok(run('!__m.down'),'  60초 뒤에는 다시 버틴다');
/* 소리배 3셋: 네 번째마다 */
const hits=n=>JSON.parse(run(`(()=>{__set(6,${n});__m.echoN=0;__m.stage=0;G2_MATE_BASIC=true;const a=[];for(let i=0;i<8;i++)a.push(mateDmg(__m,1,null));G2_MATE_BASIC=false;return JSON.stringify(a);})()`));
{const h=hits(3);ok(h.every((v,i)=>i%4===3?Math.abs(v/h[0]-1.6)<0.02:v===h[0]),'소리배 3셋: 4번째 기본 공격만 +60% ('+h.slice(0,4).join(', ')+')');ok(new Set(hits(2)).size===1,'소리배 2셋: 메아리 없음');}
ok(run("(()=>{G2_MATE_BASIC=false;__set(6,3);const a=[];for(let i=0;i<8;i++)a.push(mateDmg(__m,1,null));return new Set(a).size===1;})()"),'  고유 기술에는 붙지 않는다');
/* 그리기 */
for(const t of names){run(`__set(${t},3);S.win='g2mates';S.g2.mwTab=1;S.g2.mwSel=2;drawG2Mates();S.win=null`);}ok(true,'동료 창 장비 탭 그리기 오류 없음');
console.log('모두 통과');
