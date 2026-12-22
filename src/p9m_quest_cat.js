/* ===== 퀘스트 창: 메인 / 서브 구분 =====
   메인: 이야기 진행(지금 장의 목표) + 이야기에 필요한 퀘스트 + 덧붙인 장. 서브: 마을·지역 의뢰. 반복: 일일·반복. 각성: 각성 시험 */
const MAIN_Q=['q1','q2','q4','q8'];
function qCat(id){if(id==='__main')return 'main';const q=QUESTS[id];if(!q)return 'sub';if(q.kind==='main'||MAIN_Q.includes(id))return 'main';if(q.kind==='awaken')return 'aw';if(q.kind==='daily'||q.kind==='repeat'||q.repeat)return 'rep';return 'sub';}
const QCAT={main:{n:'메인',bg:'#ffe9b8',bd:'#c8962a',tag:'#b8701a'},sub:{n:'서브',bg:'#eef4ff',bd:'#8aa0c8',tag:'#4a6aa8'},rep:{n:'반복',bg:'#eefae8',bd:'#8ab878',tag:'#4a8a3a'},aw:{n:'각성',bg:'#f6ecff',bd:'#a88ac8',tag:'#7a4ab0'}};
const OLD_CH=[['c4','1부 「만기」 · 4장','긁힌 손의 언덕'],['c5','1부 「만기」 · 5장','들개왕'],['c6','1부 「만기」 · 6장','살구등'],['c7','1부 「만기」 · 7장','하란'],['c8','1부 「만기」 · 8장','잉크골']];
/* 지금 이야기의 목표 */
function mainStory(){
  if(!S.lampLit)return {t:'서장 · 루센',lines:['현재 목표: 넬을 돕고 첫 등대를 다시 켜자','루센 마을 사람들에게 '+KT.up+'로 말을 걸어 퀘스트를 받자 (넬의 부탁 → 꺼진 등대).']};
  for(const [k,num,title] of OLD_CH){const st=S[k];if(!st||!st.done)return {t:num+' · '+title,lines:[st&&st.started?'이야기 진행 중':'다음 장','화면 아래쪽 안내와 대화를 따라가자.',k==='c4'&&!(st&&st.started)?'루센 마을 왼쪽 끝 · 오르마로 가는 길':'']};}
  for(const ch of CHAPTERS){const st=chs(ch.id);if(st.done)continue;
    if(!st.started)return {t:ch.num+' · '+ch.title,lines:['다음 장','앞 장이 끝난 자리에서 이어진다.',ch.short?'('+ch.short+')':'']};
    const b=ch.beats.find(b=>!st.b[b.id]&&beatReady(ch,b))||ch.beats.find(b=>!st.b[b.id]);
    return {t:ch.num+' · '+ch.title,lines:['현재 목표: '+((b&&b.hint)||'대화를 이어 가자'),b&&b.when&&b.when.map&&MAPS[b.when.map]?'장소: '+MAPS[b.when.map].name:'']};}
  return {t:'이야기 완결',lines:['모든 장을 마쳤다. 덧붙인 장과 사냥터가 열려 있다.']};}
// 퀘스트 목록·추적기·가이드에서 같은 각성 단계와 수락 조건을 사용한다.
function currentTrial(id){
  const q=QUESTS[id];
  return q?.kind==='awaken' && AW_TRIAL[q.who]?.[q.lvl]===id &&
    !(typeof g2On==='function' && g2On() && q.who==='bran');
}
function trialOffer(id){
  const q=QUESTS[id];
  return currentTrial(id) && !qSt(id) && !awCanStart(q.who,q.lvl);
}
function trialProgress(id){
  if(id==='aw1b' && qSt(id)?.step===1)
    return '갚은 빚 '+Math.min(100,Math.floor(S.aw?.prog?.aw1b_r||0))+' / 100';
  return qProgress(id)+' / '+qNeedN(id);
}
function questRows(tab,cat){
  let ids=Object.keys(QUESTS).filter(id=>{
    if(tab==='done')return qSt(id)?.st==='done';
    if(QUESTS[id].kind==='awaken')return trialOffer(id)||(tab==='on'&&qActive(id));
    return tab==='on'?qActive(id):qAvail(id)&&!QUESTS[id].hidden;
  });
  if(tab==='on')ids.unshift('__main');
  if(cat!=='all')ids=ids.filter(id=>qCat(id)===cat || (cat==='sub'&&currentTrial(id)));
  const rank=id=>id==='__main'?0:currentTrial(id)?1:qCat(id)==='main'?2:qCat(id)==='rep'?4:3;
  return ids.sort((a,b)=>rank(a)-rank(b));
}
function trialGuide(id){
  const q=QUESTS[id], step=qSt(id)?.step||0, steps=qSteps(q);
  const where='쉬는 곳에서 퀘스트 창 또는 '+keyOf('winSkill')+' 스킬 → '+q.blurb;
  if(!qActive(id))return [q.blurb+' · 시험 받기',where+' → 시험 받기',...steps.map((s,i)=>(i+1)+'. '+s.prog)];
  if(qReady(id))return [q.blurb+' · 각성하기',where+' → 각성하기'];
  const lines=[q.blurb+' · '+trialProgress(id),'현재 목표 ('+(step+1)+'/'+steps.length+') · '+qStep(id).prog];
  if(steps[step+1])lines.push('다음 · '+steps[step+1].prog);
  if(id==='aw3s'||id==='aw3b')lines.push('이나의 뱃길에서 시험 목적지를 선택하세요.');
  return [...lines,'완료 후 '+where+' → 각성하기'];
}
const _questGuidance_c=questGuidance;questGuidance=function(id){if(id==='__main'){const m=mainStory();return [m.t,...m.lines.filter(Boolean)];}if(currentTrial(id)&&qSt(id)?.st!=='done')return trialGuide(id);return _questGuidance_c(id);};
drawQuestWin=function(){const x=65,y=42,w=830,h=456;panel(x,y,w,h,'퀘스트 · 항목을 클릭하면 가이드');S.qTab=S.qTab||'on';S.qCat=S.qCat||'all';
  [['on','진행'],['can','받을 수 있음'],['done','완료']].forEach(([k,n],i)=>btn(x+14+i*104,y+39,98,28,n,()=>{S.qTab=k;S.qPage=0;S.qGuide=null;S.qGuidePage=0;},S.qTab===k));
  [['all','전체'],['main','메인'],['sub','서브'],['rep','반복'],['aw','각성']].forEach(([k,n],i)=>{const bx=x+14+i*62,on=S.qCat===k,c=QCAT[k];rr(bx,y+72,58,22,5,on?(c?c.tag:'#6a512c'):'#efe4cc',c?c.bd:'#a89060');txt(n,bx+29,y+88,12,on?'#ffffff':(c?c.tag:'#5a4a30'),'center','800');hit(bx,y+72,58,22,()=>{S.qCat=k;S.qPage=0;S.qGuide=null;S.qGuidePage=0;});});
  const ids=questRows(S.qTab,S.qCat);
  const per=4,pages=Math.max(1,Math.ceil(ids.length/per));S.qPage=clamp(S.qPage||0,0,pages-1);
  ids.slice(S.qPage*per,S.qPage*per+per).forEach((id,i)=>{const yy=y+102+i*72,cat=qCat(id),c=QCAT[cat],sel=S.qGuide===id;
    rr(x+14,yy,308,66,6,sel?'#ffe5a3':c.bg,sel?'#c8962a':c.bd);rr(x+20,yy+8,40,18,4,c.tag);txt(c.n,x+40,yy+21,11,'#ffffff','center','900');
    const name=id==='__main'?'메인 이야기 · '+mainStory().t:QUESTS[id].name;txtFit(name,x+66,yy+22,250,14,'#3a2a10','800');
    const sub=currentTrial(id)?QUESTS[id].blurb+' · '+(qSt(id)?.st==='done'?'완료':qReady(id)?'각성 가능':qActive(id)?trialProgress(id):'시험 받기'):id==='__main'?(mainStory().lines[0]||''):qSt(id)?.st==='done'?'완료':qActive(id)?'진행 '+qProgress(id)+' / '+qNeedN(id):'수락 가능';
    txtFit(sub,x+24,yy+50,S.qTrack===id?200:290,13,'#7a6a50','600');if(S.qTrack===id){rr(x+232,yy+38,84,20,5,'#ffd23a','#6a3a08');txt('➤ 가이던스',x+274,yy+52,11,'#3a2008','center','900');}hit(x+14,yy,308,66,()=>{S.qGuide=id;S.qGuidePage=0;});});
  pageControls(x+14,y+402,308,S.qPage,pages,p=>{S.qPage=p;});if(!ids.length)txt('해당 퀘스트가 없습니다.',x+25,y+130,14,'#7a6a50');
  rr(x+338,y+39,478,395,8,'#fff8ea','#c8b48a');const id=ids.includes(S.qGuide)?S.qGuide:null;if(!id){txt('왼쪽 퀘스트를 클릭하세요.',x+358,y+85,16,'#7a6a50');return;}
  const c=QCAT[qCat(id)];rr(x+358,y+52,40,20,4,c.tag);txt(c.n,x+378,y+67,11,'#ffffff','center','900');
  txtFit(id==='__main'?'메인 이야기':QUESTS[id].name,x+406,y+68,276,18,'#3a2a10','800');
  if(currentTrial(id)&&(trialOffer(id)||qReady(id))){
    const q=QUESTS[id],ready=qReady(id);
    btn(x+358,y+374,192,25,ready?'각성하기':'시험 받기',()=>{
      if(!M.safe){S.qTrack=id;qArrowCache.key='';toast('쉬는 곳에서 진행하세요 · 가이던스 켜짐');return;}
      if(ready && qReady(id)){S.win=null;awFinish(q.who,q.lvl);}
      else if(trialOffer(id)){awStart(q.who,q.lvl);S.qTrack=id;qArrowCache.key='';openQuestGuide(id);}
    },true);
  }
  const lines=questGuidance(id).flatMap(t=>wrap(String(t),430,15).concat([''])),dp=Math.max(1,Math.ceil(lines.length/15));S.qGuidePage=clamp(S.qGuidePage||0,0,dp-1);
  lines.slice(S.qGuidePage*15,S.qGuidePage*15+15).forEach((t,i)=>txt(t,x+358,y+102+i*19,15,'#5a4a30','left','500'));pageControls(x+358,y+402,438,S.qGuidePage,dp,p=>{S.qGuidePage=p;});};
