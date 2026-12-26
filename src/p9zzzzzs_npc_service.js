/* ===== 퀘스트 중에도 NPC의 일(던전 입장 · 승강기 · 빛 새기기 · 스킬 초기화)을 고를 수 있게 =====
   이 NPC들은 자기 퀘스트가 걸리면 원래 하던 일을 숨긴다. 던전지기는 주간 의뢰를 받는 순간 그 던전에 못 들어갔다.
   퀘스트 대화가 뜬 뒤에 선택지만 덧붙인다 — 이야기 박자 · 전달 · 완료 보고 대화는 건드리지 않는다.
   npcTalk 래퍼 가운데 가장 바깥이어야 해서, 2탄은 q34_g2_npc_service 가 맨 끝에서 한 번 더 두른다 (두 번 둘러도 선택지는 하나). */
const NPC_SVC={
  as_lift:()=>(S.floorBest&&S.floorBest.as||0)>=60&&'승강기 타기',
  as_mora:()=>'빛 새기기',
  hr_noeul:()=>'빛 새기기',
  goram:()=>M.id==='gordin'&&cleared()&&'빛 새기기',
  nel:()=>'스킬 초기화 (무료)'};
for(const H of HUNT_HUBS)if(H.ids&&H.ids.dun)NPC_SVC[H.ids.dun]=()=>'던전 들어가기';
let svcMask=null;
{const _qs=npcQuestState;npcQuestState=function(id){return svcMask===id?null:_qs(id);};}
function svcRun(id){svcMask=id;try{npcTalk(id);}finally{svcMask=null;}}
function npcSvcInstall(){const _nt=npcTalk;npcTalk=function(id){const label=svcMask!==id&&NPC_SVC[id]&&NPC_SVC[id]();if(!label||qHasTalk(id))return _nt(id);
  const ch=chOf(M.id);if(ch&&ch.beats.some(b=>(b.when||{}).talk===id&&beatReady(ch,b)))return _nt(id);
  const qs=npcQuestState(id);if(!qs||qs.mark==='?')return _nt(id);
  _nt(id);const t=S.talk;if(S.state!=='talk'||!t||t.npc!==id||t.after)return;
  const c=t.choices,run={label,fn:()=>later(0.05,()=>svcRun(id))};
  if(!c){if(qs.mark==='…')t.choices=[run,{label:'그만두기',fn:()=>{}}];return;}
  if(c.some(o=>o.label===label))return;
  if(c.length>1&&/^(거절|그만두기)$/.test(c[c.length-1].label))t.choices=c.slice(0,-1).concat([run],c.slice(-1));};}
npcSvcInstall();
