/* ===== 2탄 메인(다음 장 준비) 퀘스트 — 보스 · 돈 내기 · 전달 처리 (q15c G2_PREP 'b' · 'p' · 't' · 'g') =====
   장 대사 · 가게 래퍼가 말을 먼저 가로채지 않게 맨 바깥(npcTalk)에서 돈 내기와 물건 가져다주기를 받는다. 말 전하기('talk')는 q18b qxTalk가 받는다. */
function g2PrepActive(){const out=[];for(const q in QUESTS){if(!/^g2p_/.test(q)||!qActive(q))continue;let n;try{n=qNeed(q);}catch(_){continue;}if(n&&!qStepDone(q))out.push([q,n]);}return out;}
{const _nt=npcTalk;npcTalk=function(id){if(g2On()&&M){for(const [q,n] of g2PrepActive()){const Q=QUESTS[q];
      if(n.type==='pay'&&n.npc===id&&(!n.at||n.at===M.id)){const have=S.coins||0;
        if(have<n.coin){talk(id,NPCNAME[id],[].concat(Q.start).slice(-1).concat(['(광닢이 모자라다 · 지금 '+have+' / '+n.coin+')']));return;}
        talk(id,NPCNAME[id],[(qStep(q).prog||Q.prog)+' · 지금 광닢 '+have],[{label:'광닢 '+n.coin+' 내기',fn:()=>{if((S.coins||0)<n.coin)return;S.coins-=n.coin;qSt(q).n=1;logMsg('광닢 '+n.coin+'을 냈다','#ffe08a');save();later(0.05,()=>npcTalk(id));}},{label:'나중에',fn:()=>{}}]);return;}
      if(n.type==='deliver'&&n.to===id&&(!n.at||n.at===M.id)){const st=qStep(q);
        if((S.inv.etc[n.item]||0)<qN(n)){talk(id,NPCNAME[id],[st.prog+' (지금 '+(S.inv.etc[n.item]||0)+' / '+qN(n)+')']);return;}
        etcTake(n.item,qN(n));qSt(q).n=qN(n);if(!qAdvance(q)&&qLast(q))toast('퀘스트 「'+Q.name+'」 전달 완료 · '+(NPCNAME[Q.npc]||Q.npc)+'에게 돌아가자',3);save();
        talk(id,NPCNAME[id],st.say||['고맙소.']);return;}}}
  return _nt(id);};}
/* 받는 사람도 그 사냥터에 보이게 (주는 사람만 보이던 q15c g2QNpcShow) */
{const _sh=g2QNpcShow;g2QNpcShow=function(npc,field){if(_sh(npc,field))return true;for(const [q,n] of g2PrepActive())if(n.at===field&&(n.npc===npc||n.to===npc))return true;return false;};}
/* 준비 창 · 메인 이야기 줄 · 안내 화살 · 「다음 목적지」 문이 함께 쓰는 정보 — 지금 단계에 맞는 사냥터와 사람 */
function g2PrepInfo(id){
  const key=g2GateQ(id),q=QUESTS[key];
  if(!q||!g2Pace()||chs(id).started||chDone(id)||g2QDone(key))return null;
  const active=qActive(key),report=active&&qReady(key),need=active?qNeed(key):q.need,who=x=>NPCNAME[x]||x;
  const go=active&&!report&&need.at&&MAPS[need.at]?need.at:q.field,field=MAPS[go];
  const npcId=report?q.npc:active?(need.type==='talk'?need.npc:need.type==='deliver'?need.to:need.type==='pay'?q.npc:null):q.npc;
  const npc=npcId?field.npcs.find(n=>n.id===npcId):null;
  let task;
  if(!active)task='「'+(q.prepKind||'준비')+'」 '+q.blurb;
  else if(need.type==='item'||need.type==='harvest')task=(need.type==='item'?ITEMS[need.item].name+' 수집':'몬스터 처치')+' '+qProgress(key)+'/'+qNeedN(key);
  else if(need.type==='boss')task='사냥터 주인 「'+g2FbName(q.field)+'」 처치 · 몹 '+Math.min(G2_FB_KILLS,(S.g2.fk||{})[q.field]||0)+'/'+G2_FB_KILLS;
  else task=qStep(key).prog||q.prog;
  return {q,key,field,npc,task,report,active,action:report?who(q.npc)+'에게 완료 보고':active?task:who(q.npc)+'에게 의뢰 받기'};
}
{const _mt=mainTarget;mainTarget=function(){const t=_mt();if(!g2On())return t;const id=g2MainCh();if(!id||chs(id).started)return t;const info=g2PrepInfo(id);
  if(info&&info.npc&&(!info.active||info.report||['talk','deliver','pay'].includes(qNeed(info.key).type))){const n=info.npc;return {maps:[info.field.id],label:info.action,pt:()=>tileP(n.c,n.r)};}
  return t;};}
/* 안내 화살: 사냥터 주인 퀘스트(몹 이름 없이 맵만) · 사냥터에 선 받는 사람 */
{const _qt=qTarget;qTarget=function(id){const q=QUESTS[id],s=q&&qSt(id);if(g2On()&&q&&s&&s.st==='on'&&!qReady(id)){let n;try{n=qNeed(id);}catch(_){n=null;}
    if(n&&n.type==='boss'&&n.map&&!n.mob&&MAPS[n.map])return {maps:[n.map],label:MAPS[n.map].name+' · 사냥터 주인',pt:spawnPt(null)};
    if(n&&n.at&&MAPS[n.at]){const who=n.type==='pay'?q.npc:n.npc||n.to;if(who)return {maps:[n.at],label:(NPCNAME[who]||who)+(n.type==='pay'?' · 광닢 내기':' · 전하기'),pt:npcPt(who)};}}
  return _qt(id);};}
{const _qg=questGuidance;questGuidance=function(id){const L=_qg(id),q=QUESTS[id],s=q&&qSt(id);if(!g2On()||!q||!s||s.st!=='on'||qReady(id))return L;let n;try{n=qNeed(id);}catch(_){return L;}
  if(n&&n.at&&MAPS[n.at])return L.filter(x=>!/^장소: /.test(x)).concat(['장소: '+MAPS[n.at].name]);
  if(n&&n.type==='pay')return L.concat(['광닢 '+n.coin+' (지금 '+(S.coins||0)+')']);return L;};}
/* 요르(1부 9장 · 에이라 어부, 손가락 셋)와 요르크(3부 · 루센 어부)는 다른 사람 — 같은 그림을 쓰지만 이름은 이야기 때에 맞춘다 */
Object.defineProperty(NPCNAME,'yor',{configurable:true,enumerable:true,get(){return typeof chDone==='function'&&S&&S.ch&&chDone('g2c12')?'요르크':'요르';},set(v){}});
/* g2scribe는 2장 카논 장부청 서기·6장 녹스 서기로 나온다 — 원고에 '되셈회 서기'는 없다 */
NPCNAME.g2scribe='서기';
