/* 서브 퀘스트 더하기 검사 (2026-12-11): 새 유형 4종(표식·흠 없이·구조·전갈) + 여러 단계 의뢰, 반복 의뢰 묶음(날마다 사냥터 바뀜·일일·주간),
   보상 굴림(주문서), 새 주문서 2종(되셈·꾸러미) — 1탄·2탄 모두.  node tools/test-quest-more.cjs */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const base=fs.readFileSync(__dirname+'/test-quest-types.cjs','utf8');
eval(base.slice(base.indexOf('const storage'),base.indexOf('const ok=')).replace(/^const /gm,'var ').replace(/^function load/m,'var load=function'));
const ok=(c,m)=>{assert.ok(c,m);console.log('✓ '+m);};
let QTEST=base.slice(base.indexOf('const QTEST=`')+13,base.indexOf('`;',base.indexOf('const QTEST=`')));
const EXTRA=`
  if(T==='mark'){go(n.map);let g=0;while(!qStepDone(id)&&g++<600){frame(1);const e=enemies.find(e=>!e.gone&&e.qtMark===id);if(!e)continue;const other=enemies.find(o=>!o.gone&&!o.qtMark&&!o.boss&&!o.temp&&!o.qtb);if(other&&g<3){const b=qSt(id).n||0;harvest(other,true);if((qSt(id).n||0)!==b)return 'unmarked counted';}harvest(e,true);}log.push('marks');}
  if(T==='nohit'){go(n.map);const kill=()=>{const e=mkMob(qtMobsOf(n.map)[0],10,10,null);enemies.push(e);harvest(e,true);};kill();kill();if((qSt(id).n||0)!==2)return 'nohit count '+qSt(id).n;
    P.inv=0;P.dashT=0;hurtPlayer(5,null,true,true);if((qSt(id).n||0)!==0)return 'hit did not reset';for(let i=0;i<qN(n);i++)kill();}
  if(T==='rescue'){go(n.map);let g=0;while(!qStepDone(id)&&g++<10){const t=qxThings().find(t=>t.id===id);if(!t)return 'no person';useThing(t);__adv();}}
  if(T==='rush'){const s=qSt(id);if(!s.carry)return 'not carrying';s.until=Date.now()-1;frame(30);if(s.carry)return 'no expire '+JSON.stringify({hs:S.hs,f:S.fadeTo,w:S.win,st:S.state});npcTalk(n.to);__adv();if(qStepDone(id))return 'late accepted';
    npcTalk(q.npc);__adv();if(!s.carry)return 'no reissue';npcTalk(n.to);__adv();}
  if(T==='count'){let g=0;while(!qStepDone(id)&&g++<30)qrwBump();}
  if(q.steps){let g=0;while(!qStepDone(id)||!qLast(id)){if(g++>8)return 'steps stuck at '+qSt(id).step;const st=qNeed(id);if(st.type==='talk'){npcTalk(st.npc);__adv();}else if(st.type==='harvest'){go(st.map);for(let i=0;i<st.n;i++){const e=mkMob(qtMobsOf(st.map)[0],10,10,null);enemies.push(e);harvest(e,true);}}}log.push('steps '+qSteps(q).length);}
  `;
QTEST=QTEST.replace("  if(!qStepDone(id))return 'not done",EXTRA+"  if(!qStepDone(id))return 'not done").replace("const n=qNeed(id);const coin0=S.coins;","const n=qNeed(id);const coin0=S.coins;const inv0=JSON.stringify(S.inv);")
  .replace("return 'ok'+","if(JSON.stringify(S.inv)===inv0)return 'no item reward';return 'ok'+");
const ADV=`globalThis.__adv=function(){let n=0;while(n++<400){if(S.state==='talk'&&S.talk){const T=S.talk;if(T.choices){let i=T.choices.findIndex(c=>c.label==='수락'||c.label==='보상 받기');chooseTalk(i>=0?i:0);}else{T.i=T.lines.length-1;T.ch=T.lines[T.i].length;advanceTalk();}continue;}
  if(S.state==='chcard'){S.state='play';const f=S.c4.afterCard;S.c4.afterCard=null;if(f)f();continue;}if(S.state==='chend'){endCard(true);continue;}break;}};`;
function suite(R,ids,label){R(QTEST);const bad=[],seen={};for(const id of ids){const r=R(`(()=>{try{S.inv.equip=[];return __qt('${id}');}catch(e){return 'ERR '+e.message+' '+(e.stack||'').split('\\n')[1];}})()`);const t=R(`QUESTS['${id}'].steps?'steps':QUESTS['${id}'].need.type`);
  seen[t]=(seen[t]||0)+(r.startsWith('ok')?1:0);if(!r.startsWith('ok'))bad.push(id+': '+r);else console.log('   '+id+' '+t+' '+r);}
  assert.deepEqual(bad,[],label+' 실패: '+bad.join(' | '));ok(true,label+' '+ids.length+'건 수락→수행→완료·아이템 보상 ('+Object.entries(seen).map(([t,n])=>t+' '+n).join(', ')+')');return seen;}
function common(R,label,P,npc){
  /* 새 주문서 */
  ok(R(`ITEMS.sc_redo.type==='use'&&ITEMS.sc_pack.type==='use'&&icon('sc_redo').width===32&&icon('sc_pack').width===32`),label+' 새 주문서 2종(되셈·꾸러미)과 전용 그림');
  R(`S.inv.use={};addItem('sc_pack',1);usePotion('sc_pack')`);ok(R(`!S.inv.use.sc_pack&&Object.keys(S.inv.use).filter(k=>/^sc_/.test(k)).reduce((a,k)=>a+S.inv.use[k],0)>=3`),label+' 꾸러미를 열면 주문서 3장 이상');
  R(`S.inv.equip=[];const w=A().eq.weapon||'hook1';A().eq.weapon={id:iid(w),en:0,fc:0,scN:5,scOk:2,sc:{atk:3}};calc(A());S.inv.use={sc_redo:30};S.win='inv';usePotion('sc_redo');`);
  ok(R(`S.scPick&&S.scPick.sid==='sc_redo'`),label+' 되셈 주문서 클릭 → 장비 고르기 창');R(`drawWin()`);
  R(`for(let i=0;i<30&&A().eq.weapon.scN>2;i++)qxRedoApply({who:A().id,slot:'weapon'})`);ok(R(`A().eq.weapon.scN===2&&A().eq.weapon.scOk===2&&A().eq.weapon.sc.atk===3`),label+' 되셈은 탄 칸만 되돌리고 성공한 능력은 그대로');
  R(`const n0=S.inv.use.sc_redo;qxRedoApply({who:A().id,slot:'weapon'});globalThis.__n0=n0`);ok(R(`S.inv.use.sc_redo===__n0`),label+' 탄 칸이 없으면 되셈 주문서를 쓰지 않는다');R(`S.win=null;S.scPick=null`);
  /* 보상 미리보기 */
  R(`S.state='play';offerQuest('${npc}','${P}_gat')`);ok(R(`S.talk&&S.talk.lines.some(l=>/^보상 · .*주문서/.test(l))`),label+' 수락 창에 주문서 보상이 보인다');R(`S.state='play';S.talk=null`);
  /* 날마다 사냥터 바뀜 */
  R(`qxRepeatRefresh('${P}')`);const m1=R(`QX_RSET['${P}'].ids.filter(i=>QUESTS[i].need.map).map(i=>QUESTS[i].need.map).join(',')`);
  ok(m1.split(',').filter(Boolean).length>=8&&new Set(m1.split(',')).size>=2,label+' 반복 의뢰 사냥터 배정 ('+m1+')');
  /* 하루끼리는 우연히 같을 수 있어 여러 날을 본다 */
  R(`globalThis.__dk=dayKey`);const days=[1,2,3,4,5,6].map(d=>{R(`dayKey=()=>'2099-1-${d}';qxRepeatRefresh('${P}')`);return R(`QX_RSET['${P}'].ids.filter(i=>QUESTS[i].need.map).map(i=>QUESTS[i].need.map).join(',')`);});R(`dayKey=__dk;qxRepeatRefresh('${P}')`);
  ok(days.some(m=>m!==m1),label+' 다른 날엔 다른 사냥터');}
function repeatSuite(R,label,P){const ids=JSON.parse(R(`JSON.stringify(QX_RSET['${P}'].ids.concat(['${P}_day','${P}_wk']))`));
  R(`S.qrw={};qxRepeatRefresh('${P}')`);const before=R(`qrwDay()`);suite(R,ids,label+' 반복 의뢰');ok(R(`qrwDay()`)>=before+9,label+' 묶음 의뢰를 끝낼 때마다 오늘·이번 주 장부가 센다');
  /* 다시 받기: 쿨이 끝나면 또 받고, 다시 받아도 아이템 보상 */
  R(`for(const id of QX_RSET['${P}'].ids){const s=qSt(id);s.t=0;s.day='x';}qxRepeatRefresh('${P}')`);ok(R(`QX_RSET['${P}'].ids.every(id=>qAvail(id))`),label+' 쿨이 지나면 9종 모두 다시 받을 수 있다');
  ok(R(`(()=>{const r=__qt('${P}_mrk');return r;})()`).startsWith('ok'),label+' 두 번째 완료도 아이템 보상');
  ok(R(`qSt('${P}_wk').st==='done'&&!qAvail('${P}_wk')&&qSt('${P}_day').st==='done'&&!qAvail('${P}_day')`),label+' 일일·주간 장부는 완료 뒤 바로 다시 받을 수 없다');}

/* ── 1탄 ── */
storage.set('borrowed-sun-maple-1',JSON.stringify({map:'town',lv:40,clear:true,chs:{p3c12:{done:true}}}));
const one=load('index.html');one(ADV);
one(`S.state='play';chs('p3c12').done=true;S.lv=60;S.visitedVillages={town:true,kd_town:true,hr_town:true,as_town:true,nx_town:true};loadMap('town',null)`);
ok(one(`MAPS.town.npcs.some(n=>n.id==='qrepeat')&&!!NPCNAME.qrepeat`),'1탄 루센 마을에 등지기 조합장');
ok(one(`(()=>{const a=MAPS.town.npcs.find(n=>n.id==='qrepeat');return MAPS.town.npcs.every(n=>n===a||Math.abs(n.c-a.c)>=3);})()`),'조합장이 다른 NPC와 겹치지 않는다');
common(one,'1탄','qr','qrepeat');
one(`S.lv=60;npcTalk('qrepeat')`);ok(one(`S.state==='talk'`),'1탄 조합장에게 말 걸면 반복 의뢰가 뜬다');one('__adv()');one(`S.state='play'`);
const new1=JSON.parse(one(`JSON.stringify(Object.keys(QUESTS).filter(k=>/^qt_(mrk|noh|res|rsh|chn)/.test(k)))`));
ok(new1.length===12,'1탄 게시판 새 의뢰 '+new1.length+'건');
suite(one,new1,'1탄 새 의뢰');
ok(one(`Object.keys(QUESTS).filter(k=>/^qt_/.test(k)).every(k=>QUESTS[k].reward.roll)`),'1탄 게시판 의뢰 전부에 주문서 보상');
repeatSuite(one,'1탄','qr');
one('save()');ok(/"qrw"/.test(storage.get('borrowed-sun-maple-1_x')||''),'1탄 저장에 장부 셈이 들어간다');
one(`S.state='play';S.lv=60;acceptHook=null;qAccept('qt_mrk2');loadMap('kd_canal',null);for(let i=0;i<60*2;i++){while(__tq.length)__tq.shift()();step(1/60);}drawCh4HUD();renderWorld();`);ok(one(`enemies.some(e=>e.qtMark==='qt_mrk2')`),'1탄 표식 그리기·진행 오류 없음');

/* ── 2탄 ── */
const run=load('geonnen/index.html');run(ADV);run('g2NewGame()');run('__adv()');
run(`globalThis.G2_NOGATE=true;S.lv=60;S.state='play';for(const f of G2AT_F){S.g2.fvis=S.g2.fvis||{};S.g2.fvis[f[0]]=1;}loadMap('g1c2rocks',null)`);
ok(run(`MAPS.g1c2rocks.npcs.some(n=>n.id==='g2qrepeat')&&(()=>{const a=MAPS.g1c2rocks.npcs.find(n=>n.id==='g2qrepeat');return MAPS.g1c2rocks.npcs.every(n=>n===a||Math.abs(n.c-a.c)>=3);})()`),'2탄 G01 루센 갯바위에 반복 장부지기 (겹치지 않음)');
common(run,'2탄','g2u','g2qrepeat');
const new2=JSON.parse(run(`JSON.stringify(Object.keys(QUESTS).filter(k=>/^g2t_(mrk|noh|res|rsh|chn)/.test(k)))`));
ok(new2.length===11,'2탄 게시판 새 의뢰 '+new2.length+'건');
run(`for(const id of ${JSON.stringify(new2)})S.g2.fvis=S.g2.fvis||{};`);
suite(run,new2,'2탄 새 의뢰');
ok(run(`Object.keys(QUESTS).filter(k=>/^g2t_/.test(k)).every(k=>QUESTS[k].reward.roll)`),'2탄 게시판 의뢰 전부에 주문서 보상');
repeatSuite(run,'2탄','g2u');
run('save()');const sv=[...storage.entries()].find(([k,v])=>/"story":"sun2"/.test(v));ok(sv&&/"qrw":\{/.test(sv[1])&&/g2u_mrk/.test(sv[1]),'2탄 저장에 반복 의뢰·장부 셈이 들어간다');
run(`g2Continue(JSON.parse(${JSON.stringify(JSON.stringify(sv?JSON.parse(sv[1]):{}))}));`);ok(run(`S.qrw&&S.qrw.wn>=9&&qSt('g2u_mrk').cnt>=2`),'2탄 이어하기에서 장부 셈·반복 기록 복원');
console.log('\n모두 통과');
