/* ===== 2탄 진행 속도 (사용자 요청 2026-12-11: "퀘스트·스토리만 죽죽 밀다 보니 콘텐츠가 부족") =====
   1) 사냥 경험치 곡선: 레벨마다 약 G2P_KPL 마리면 한 레벨 — 레벨이 높아져도 사냥 시간이 비슷하게 든다.
   2) 장 보상 경험치: 다음 목표까지 모자란 몫의 G2P_CHX 만 채워 준다(예전엔 전부).
   3) 다음 장 문턱: 앞 장 목표 레벨 + 그 장의 「준비」 퀘스트(모아오기·처치). 못 채우면 「다음 장 준비」 창이 열린다.
   테스트·시험판은 globalThis.G2_NOGATE=true 로 예전 흐름(문턱 없음, 경험치 그대로). */
const G2P_KPL=45,G2P_CHX=0.4;
function g2Pace(){return g2On()&&!globalThis.G2_NOGATE;}
function g2XpMul(lv){if(!lv)return 1;const mx=10+0.85*lv*lv;return Math.max(0.08,Math.min(2.5,needXP(lv)/(G2P_KPL*mx)));}
/* 몹 거둠: 경험치 곡선 + 사냥터 재료(필드 맵에서만) — e.d 를 얕게 덧씌워 원래 harvest 가 그대로 쓰게 한다 */
const G2_FMAT={};/* 맵 id → [재료 id, 확률] (q15b) */
{const _hv=harvest;harvest=function(e,full){if(!e.gone&&g2On()&&e.d&&!e.noReward){const d=e.d,o=Object.assign(Object.create(Object.getPrototypeOf(d)),d);let ch=false;
    if(g2Pace()&&d.xp){o.xp=Math.max(1,Math.round(d.xp*g2XpMul(d.lv)));ch=true;}
    const fm=G2_FMAT[M.id];if(fm&&!e.temp){o.drops=(d.drops||[]).concat([[fm[0],e.fboss?1:e.elite?Math.min(1,fm[1]*2.5):fm[1]]]).concat(e.fboss?[[fm[0],1],[fm[0],1],[fm[0],1],[fm[0],1]]:[]);ch=true;}
    if(ch)e.d=o;}
  return _hv(e,full);};}
{const _cx=chapterXP;chapterXP=function(ch){const v=_cx(ch);if(!g2Pace()||!ch||!ch.g2)return v;return Math.round(Math.max(needXP(S.lv)*0.12,v*G2P_CHX));};}

/* ---------- 다음 장 문턱 ---------- */
function g2PrevCh(id){const i=G2_CH.indexOf(id);return i>0?G2_CH[i-1]:null;}
function g2GateLv(id){const p=g2PrevCh(id);return p?(G2_TGT[p]||1):1;}
function g2GateQ(id){const q='g2p_'+id;return QUESTS[q]?q:null;}
function g2QDone(q){return !!(S.quests[q]&&(S.quests[q].st==='done'||S.quests[q].cnt));}
function g2GateOk(id){if(!g2Pace())return true;const p=g2PrevCh(id);if(!p||chs(id).started||chDone(id))return true;
  const q=g2GateQ(id);return chDone(p)&&S.lv>=g2GateLv(id)&&(!q||g2QDone(q));}
{const _go=g2GoChapter;g2GoChapter=function(id){if(!g2GateOk(id)){const prev=g2PrevCh(id);if(prev&&!chDone(prev)){toast('앞 장을 먼저 완료하세요',2);return;}S.g2.readyFor=id;S.win='g2ready';if(S.state==='chend')S.state='play';return;}S.g2.readyFor=null;return _go(id);};}
/* 문(포털)으로 다음 장 첫 맵에 걸어 들어가면 장이 저절로 시작돼 문턱을 건너뛰었다(1부 4·5장, 2부 3장, 3부 1장 — G09 입구 문이 3부 1장 첫 맵) → 문 앞에서 준비 창 */
{const _gm=goMap;goMap=function(id){if(g2Pace()){const ch=chOf(id),b0=ch&&ch.g2&&ch.beats[0];
    if(b0&&b0.when&&b0.when.map===id&&!chs(ch.id).started&&!chDone(ch.id)&&!g2GateOk(ch.id)){if(!chDone(g2PrevCh(ch.id))){toast('앞 장을 먼저 완료하세요',2);return;}S.g2.readyFor=ch.id;S.win='g2ready';return;}}
  return _gm.apply(this,arguments);};}
{const _fc=finishChapter;finishChapter=function(ch){_fc(ch);if(!ch||!ch.g2||!S.chEnd||!g2Pace())return;const nx=g2NextCh(ch.id);if(nx&&!g2GateOk(nx)){const n=g2ChDef(nx),q=g2GateQ(nx);
    S.chEnd.btn='다음 장 준비 (Enter)';S.chEnd.info+=' · 다음 장 「'+n.title+'」: Lv '+g2GateLv(nx)+(q?' + 「'+QUESTS[q].name+'」':'');}};}
/* 준비 퀘스트가 열리는 사냥터: 퀘스트에 field 가 적혀 있다. 받기 전에도 그 사냥터로 갈 수 있게 연다 */
function g2FieldGo(id){if(!MAPS[id])return;S.g2.fvis=S.g2.fvis||{};S.g2.fvis[id]=1;if(typeof g2AtGo==='function')g2AtGo(id);}
function g2BestField(){const list=(typeof G2AT_F!=='undefined'?G2AT_F:[]).map(a=>a[0]).filter(id=>MAPS[id]&&g2FieldLv(id));let best=null,bd=1e9;
  for(const id of list){const [a,b]=g2FieldLv(id),d=S.lv<a?(a-S.lv)*2:S.lv>b+2?S.lv-b:0;if(d<bd||(d===bd&&best&&g2FieldLv(best)[0]<a)){bd=d;best=id;}}return best;}
function g2PrepInfo(id){
  const key=g2GateQ(id),q=QUESTS[key];
  if(!q||!g2Pace()||chs(id).started||chDone(id)||g2QDone(key))return null;
  const active=qActive(key),report=active&&qReady(key),field=MAPS[q.field];
  const npc=field.npcs.find(n=>n.id===q.npc&&(!n.show||n.show()));
  const count=active?qProgress(key):q.need.type==='item'?Math.min(q.need.n,S.inv.etc[q.need.item]||0):0,goal=q.need.type==='item'?ITEMS[q.need.item].name+' 수집':'몬스터 처치';
  const task=goal+' '+count+'/'+q.need.n;
  const who=NPCNAME[q.npc]||q.npc;
  return {q,key,field,npc,task,report,active,action:report?who+'에게 완료 보고':active?task:who+'에게 의뢰 받기'};
}
function drawG2Ready(){const id=S.g2.readyFor||g2AtStory();const n=g2ChDef(id);if(!n){S.win=null;return;}const x=230,y=90,w=500,h=330;panel(x,y,w,h,'다음 장 준비');
  txt(n.num+' 「'+n.title+'」',x+20,y+58,16,'#3a2a10','left','900');
  const info=g2PrepInfo(id);
  txtFit(info?info.field.name+' · '+info.action:'준비 조건을 채우면 다음 장을 시작할 수 있습니다.',x+20,y+82,w-40,12,'#7a6a50','700');
  const lv=g2GateLv(id),okL=S.lv>=lv,q=g2GateQ(id),Q=q&&QUESTS[q],okQ=!q||g2QDone(q);let yy=y+118;
  const row=(ok,t1,t2)=>{rr(x+18,yy-18,w-36,46,6,ok?'#eef6dc':'#fff4e0',ok?'#8ab060':'#d8a860');txt(ok?'✓':'○',x+34,yy+4,18,ok?'#4a8a2a':'#b07a20','center','900');txt(t1,x+52,yy,13,'#3a2a10','left','800');txtFit(t2,x+52,yy+18,w-80,11,'#7a6040','600');yy+=56;};
  const bf=g2BestField(),bl=bf&&g2FieldLv(bf);
  row(okL,'레벨 '+lv+' 이상 (지금 Lv '+S.lv+')',okL?'됐다':'추천 사냥터 '+(bf?MAPS[bf].name+' (몹 Lv'+bl[0]+'~'+bl[1]+')':'—'));
  if(Q){const st=S.quests[q],on=st&&st.st==='on',where=Q.field&&MAPS[Q.field]?MAPS[Q.field].name:'',giver=NPCNAME[Q.npc]||'';
    row(okQ,'준비 퀘스트 「'+Q.name+'」',okQ?'끝냈다':on?(qStep(q).prog||Q.prog)+' · '+qProgress(q)+'/'+qNeedN(q):where+'의 '+giver+'에게서 받는다');}
  const ok=g2GateOk(id);let bx=x+20;const by=y+h-52;
  if(!ok&&Q&&!okQ&&Q.field){btn(bx,by,150,32,(info?.report?'완료 보고하러':S.quests[q]?'퀘스트 사냥터로':'퀘스트 받으러'),()=>{S.win=null;g2FieldGo((info&&info.field.id)||Q.field);},false);bx+=160;}
  if(!okL&&bf){btn(bx,by,150,32,'추천 사냥터로',()=>{S.win=null;g2FieldGo(bf);},false);bx+=160;}
  btn(x+w-170,by,150,32,ok?'장 시작 (Enter)':'아직',()=>{if(!ok)return;S.win=null;g2GoChapter(id);},ok,!ok);
  if(ok&&pressed.ok){S.win=null;g2GoChapter(id);}}
{const _dw=drawWin;drawWin=function(){if(S.win==='g2ready'&&g2On())return drawG2Ready();return _dw();};}
/* 2탄 퀘스트만 보이게(1탄 퀘스트 목록은 2탄 쪽에서 숨김) · 저장 */
{const _qa=qAvail;qAvail=function(id){
  if(g2On()){
    if(!/^g2/.test(id))return false;
    // 현지 기록원 반복 의뢰만 제한한다. 사냥터를 여는 장 준비·게시판 의뢰는 유지한다.
    if(/^g2[rb]_G/.test(id)&&!g2FieldOpen(QUESTS[id].field))return false;
  }
  return _qa(id);};}
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();o.q2={};for(const k in S.quests)if(/^g2/.test(k))o.q2[k]=S.quests[k];o.pets=Array.isArray(S.pets)?S.pets.slice():[];o.pet=S.pet||null;o.readyFor=S.g2.readyFor||null;o.fbT=S.g2.fbT||{};return o;};}
{const _ct=g2Continue;g2Continue=function(o){_ct(o);if(o&&o.q2)Object.assign(S.quests,o.q2);if(o&&Array.isArray(o.pets)){S.pets=o.pets.slice();S.pet=o.pet||null;}S.g2.fbT=(o&&o.fbT)||{};if(typeof petShareSync==='function')petShareSync();};}
{const _ng=g2NewGame;g2NewGame=function(){_ng();if(typeof petShareSync==='function')petShareSync();};}
