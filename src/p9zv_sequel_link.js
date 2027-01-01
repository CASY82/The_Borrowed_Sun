/* ===== 1탄 쪽 「건넨 해」 연결 (1탄 index.html 에만 들어감 · 기획서 v1.5 4-9 · 4-10) =====
   타이틀 「건넨 해」 카드(잠김 · 해금 직후 · 진행 중), 클리어 뒤에만 보이는 메뉴 「다른 이야기로」와 첫 등대 바다 쪽 창,
   p3c12 완료 순간의 해금 기록, #from=sun2 도착 처리. 1탄 저장에는 손대지 않는다. */
function crossToSun2(){const has=!!g2SaveSummary();crossStory(G2_URL_FROM_SUN1+(has?'#from=sun1':''),()=>{if(S.state!=='title'&&S.state!=='dead')save();});}
function sun2CardState(){if(!g2Unlocked())return 'locked';return g2SaveSummary()?'progress':'open';}
function sun2LockedLine(){const p=sun1Progress(loadData());if(!p)return '「빌린 태양」을 처음부터';if(!p.cur)return '3부 12장 완료';return '지금 '+chLabel(p.cur)+' · 남은 장 '+p.left;}
const sun2CardMemo=seqMemo(()=>({st:sun2CardState(),line:sun2LockedLine(),sum:g2SaveSummary()}));
{const _dt=drawTitle;drawTitle=function(){_dt();sideStoryBtn('oejeon/index.html');
  const cm=sun2CardMemo(),st=cm.st,x=UW/2-190,y=336,w=380,h=60;
  if(st==='locked'){u.save();u.setLineDash([5,4]);rr(x,y,w,h,8,'rgba(14,20,34,0.82)','#7a7f94');u.restore();
    txt('「건넨 해」 · 잠김',x+14,y+24,15,'#c2c8d8','left','800');txt('3부 12장을 끝내면 열린다',x+150,y+24,12,'#9aa2b8','left','600');
    txt(cm.line,x+14,y+46,12,'#8d95aa','left','600');
    btn(x+w-112,y+30,100,24,'저장 파일로 열기',()=>g2PickUnlockFile(()=>sun2CardMemo.reset()));
    hit(x,y,w-120,h,()=>toast('「건넨 해」는 3부 12장을 끝내면 열린다',2.6));return;}
  const pr=st==='progress',s=cm.sum;
  rr(x,y,w,h,8,'rgba(28,24,14,0.85)',pr?'#c8a060':'#f2c46a');
  txt('「건넨 해」'+(pr?' · Lv '+s.lv:' · 열림'),x+14,y+26,16,'#ffe2a6','left','800');
  txt(pr?'이어서 건너가기':'바다 건너에서 누군가 부른다 · 새로 시작',x+14,y+48,12,'#e2cfa6','left','600');
  btn(x+w-104,y+16,92,30,pr?'이어하기 ▸':'건너가기 ▸',crossToSun2,!pr);};}
/* p3c12를 끝낸 순간 해금 기록 + 알림 1회(크레딧 뒤 마을로 돌아올 때) */
{const _fc=finishChapter;finishChapter=function(ch){const r=_fc(ch);try{if(ch&&ch.id==='p3c12'&&g2RecordUnlock('local',sun1Sig(seqRead(SAVE_KEY)||{clear:true,chs:{p3c12:{done:true}}},seqRead(SAVE_KEY+'_x'))))S.sun2Notice=1;}catch(_){}return r;};}
{const _lm=loadMap;loadMap=function(id,from){_lm(id,from);if(S.sun2Notice&&id==='town'&&S.state!=='credits'){S.sun2Notice=0;later(1.6,()=>toast('바다 건너에서 누군가 부른다 · 「건넨 해」가 열렸다 (타이틀 · 첫 등대 바다 쪽 창)',6));}};}
/* 첫 등대(p3c12lusen) 바다 쪽 창 — 클리어 전엔 포털째 숨김 */
MAPS.p3c12lusen.portals.push({c:64,r:20,to:'@geonnen',label:'바다 쪽 창 · 「건넨 해」',hidden:()=>!chDone('p3c12')});
{const _ut=useThing;useThing=function(it){if(it&&it.k==='portal'&&it.p.to==='@geonnen'){
    talk('','',['(바다 쪽 창 너머로 누군가를 부르는 소리가 건너온다. 열다섯 해 뒤의 루센에서.)'],[{label:'「건넨 해」로 건너가기',fn:()=>crossToSun2()},{label:'그만두기',fn:()=>{}}]);return;}
  return _ut(it);};}
/* 일시정지 메뉴 「다른 이야기로」 — 1탄 클리어 전에는 항목 자체가 없다. 안전 지대에서만 누를 수 있다 */
function storySwitchBlock(){if(S.bossActive)return '보스와 싸우는 중에는 건너갈 수 없다';if(!(M&&M.safe))return '마을이나 안전한 곳에서 건너갈 수 있다';return null;}
{const _dp=drawPauseMenu;drawPauseMenu=function(){_dp();if(!chDone('p3c12'))return;const x=270,y=58,w=420,why=storySwitchBlock();
  btn(x+22,y+332,w-44,28,'다른 이야기로 · 「건넨 해」',crossToSun2,false,!!why);
  if(why)hit(x+22,y+332,w-44,28,()=>toast(why,2.6),why);};}
/* 도착: #from=sun2 → 타이틀을 건너뛰고 바로 이어하기 */
setTimeout(()=>{if(takeArrivalHash()==='sun2'&&S.state==='title'&&loadData())continueGame();},0);
