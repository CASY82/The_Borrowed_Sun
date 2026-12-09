/* 기존 장면과 적 배치를 유지하면서 위험한 길목만 전투로 연결한다. */
const STORY_ENCOUNTERS=[
  {id:'shadeRoad',chapter:'p2c6',map:'p2c6shade',c:78,mob:'shadeink',beat:'arrive',label:'그늘계 동쪽 길'},
  {id:'northIce',chapter:'p3c2',map:'p3c2ice',c:74,mob:'frostkin',portal:'p3c2hall',label:'에이라 빙원'},
  {id:'boneBay',chapter:'p3c5',map:'p3c5bay',c:60,mob:'ribwind',beat:'nox',label:'뼈배 만'},
  {id:'gearShore',chapter:'p3c9',map:'p3c9shore',c:24,mob:'cogn',portal:'p3c9tower',label:'셈틀 쇠의 땅'}
];
XKEYS.push('storyEncounters');
function storyEncounterDone(e){
  const st=chs(e.chapter);
  return !!(st.done||(e.beat&&st.b[e.beat])||(e.portal&&(
    e.id==='northIce'&&st.b.hall||e.id==='gearShore'&&st.b.hollow))||
    S.storyEncounters&&S.storyEncounters[e.id]);
}
function storyEncounterWarn(e){
  if(S.storyEncounterWarnAt&&S.time-S.storyEncounterWarnAt<5)return;
  S.storyEncounterWarnAt=S.time;
  toast(e.label+' · 길목의 '+MOBS[e.mob].name+'을(를) 물리치세요',3);
}
/* 포털은 화면에 남겨 둔다. 상호작용할 때 길목 전투를 안내한다. */
const _storyUseThing=useThing;
useThing=function(it){
  if(it.k==='portal'){
    const e=STORY_ENCOUNTERS.find(e=>e.map===M.id&&e.portal===it.p.to);
    if(e&&!storyEncounterDone(e)){storyEncounterWarn(e);return;}
  }
  _storyUseThing(it);
};
const _storyBeatReady=beatReady;
beatReady=function(ch,b){
  if(!_storyBeatReady(ch,b))return false;
  const e=STORY_ENCOUNTERS.find(e=>e.chapter===ch.id&&e.beat===b.id);
  if(e&&!storyEncounterDone(e)){
    if(M.id===e.map&&P.x/TS>e.c+12)storyEncounterWarn(e);
    return false;
  }
  return true;
};
const _storyHarvest=harvest;
harvest=function(enemy,full){
  const e=STORY_ENCOUNTERS.find(e=>M.id===e.map&&enemy.sp&&enemy.sp.c===e.c&&enemy.sp.mob===e.mob);
  const was=enemy.gone;
  _storyHarvest(enemy,full);
  if(e&&!was&&enemy.gone&&!storyEncounterDone(e)){
    S.storyEncounters=S.storyEncounters||{};
    S.storyEncounters[e.id]=1;
    toast(e.label+' · 길이 열렸습니다',2.5);
    save();
  }
};
const _storyEngPost=engPost;
engPost=function(dt){
  _storyEngPost(dt);
  const e=STORY_ENCOUNTERS.find(e=>e.map===M.id&&!storyEncounterDone(e));
  if(e&&Math.abs(P.x/TS-e.c)<9)storyEncounterWarn(e);
};
