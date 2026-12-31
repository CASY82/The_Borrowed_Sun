/* ===== 2탄 「건넨 해」 핵심 (geonnen/index.html 에만 들어감 · 기획서 v1.5 4-2 · 4-3 · 4-9 · 4-10 · 12-1) =====
   빌드 분리 1단계: 2탄 산출물은 1탄 파일을 전부 품고 있으므로, 이 파일이 모든 1탄 덧씌우기(p9*) 뒤에서
   save · continueGame · newGame · 저장 내보내기/가져오기 · 타이틀을 가장 바깥에서 가로챈다.
   원칙: 2탄 페이지는 1탄 저장 두 키(borrowed-sun-maple-1 · _x)에 setItem/removeItem을 하지 않는다. */
function isSun2(){return true;}
const SUN1_SAVE_KEYS=[SAVE_KEY,SAVE_KEY+'_x'];
const G2_SAVE_FORMAT='the-borrowed-sun-2-save',G2_SAVE_VERSION=1,G2_SAVE_KEYS=[G2_KEY,G2_LEGACY_KEY];
const G2_LV_MAX=250;/* 사용자 결정 2026-12-11: 1탄과 같은 Lv250 + 3차 각성 */
/* 안전장치: 이 페이지에서 무엇이 부르든 1탄 저장 키에는 쓰거나 지우지 못한다 */
(function(){const blocked=k=>SUN1_SAVE_KEYS.includes(String(k));const warn=(op,k)=>{try{console.warn('[건넨 해] 1탄 저장 키 '+op+' 차단: '+k);}catch(_){}};
  const SP=typeof Storage!=='undefined'&&Storage.prototype&&typeof Storage.prototype.setItem==='function'?Storage.prototype:null;
  const host=SP||localStorage,isLS=o=>!SP||o===localStorage;
  const set=host.setItem,rem=host.removeItem,clr=host.clear;
  host.setItem=function(k,v){if(isLS(this)&&blocked(k)){warn('쓰기',k);return;}return set.call(this,k,v);};
  host.removeItem=function(k){if(isLS(this)&&blocked(k)){warn('지우기',k);return;}return rem.call(this,k);};
  if(clr)host.clear=function(){if(isLS(this)){warn('전체 지우기','*');return;}return clr.call(this);};})();
/* 2탄 저장 (M0: 아직 게임 상태가 없으므로 껍데기만. 필드는 G2_FIELDS.push로 늘린다 — 1탄 XKEYS 관례) */
const G2_FIELDS=[];
function loadG2(){return seqRead(G2_KEY);}
/* 이어하기 도중(g2Continue 안쪽 합류·맵 불러오기)에는 저장하지 않는다 — 바깥 덧씌우기(각성·2탄 퀘스트·펫 …)가 아직 되살리기 전이라 빈 값으로 덮인다 */
let g2SaveHold=0;
function saveG2(){if(g2SaveHold||!S.g2||typeof g2Serialize!=='function')return;try{const o=Object.assign({v:1,story:'sun2'},g2Serialize());for(const k of G2_FIELDS)o[k]=S[k];localStorage.setItem(G2_KEY,JSON.stringify(o));}catch(_){}refreshLoad();}
save=function(){saveG2();};
/* 1탄 타이틀 처리(Enter · C)가 loadData()로 「저장이 있나」를 본다 — 2탄 페이지에서는 2탄 저장을 본다(1탄 저장만 있을 때 Enter 두 번이 2탄 저장을 덮지 않게) */
loadData=function(){return loadG2();};
refreshLoad=function(){const b=document.getElementById('b-load');if(b)b.hidden=!(g2Unlocked()&&loadG2());};
/* 게임 본체(g2NewGame · g2Continue)가 들어 있으면 준비됨. M2부터 1부 이야기로 시작한다 */
const G2_READY=typeof g2NewGame==='function';
function newGameG2(){if(!g2Unlocked()){toast('「빌린 태양」 3부 12장을 끝내면 열린다',3);return;}
  if(!G2_READY){toast('「건넨 해」 1부 1장은 준비 중이다 · 다음 업데이트에서 이어진다',3.5);return;}
  if(loadG2()&&S.state==='title'&&!S.g2NewAsk){S.g2NewAsk=S.time;toast('새로 시작하면 지금 「건넨 해」 저장을 덮는다 · 3초 안에 한 번 더',3);return;}
  if(S.g2NewAsk&&S.time-S.g2NewAsk>3){S.g2NewAsk=S.time;toast('3초 안에 한 번 더 누르면 새로 시작',3);return;}S.g2NewAsk=0;g2NewGame();}
function continueGameG2(){if(!g2Unlocked())return;const g=loadG2();if(!g||!g.lv){newGameG2();return;}if(!G2_READY){toast('「건넨 해」 1부 1장은 준비 중이다',3);return;}g2SaveHold++;try{g2Continue(g);}finally{g2SaveHold--;}}
newGame=newGameG2;continueGame=continueGameG2;
/* 「빌린 태양」으로 — 1탄 저장이 있으면 바로 이어하기 */
function crossToSun1(){crossStory(SUN1_URL_FROM_G2+(seqRead(SAVE_KEY)?'#from=sun2':''),()=>{if(S.state!=='title'&&S.state!=='dead')save();});}
/* 2탄 전용 저장 내보내기 · 가져오기 (2탄 키 + _legacy, 해금 기록 포함) */
portableSave=function(){if(S.state!=='title'&&S.state!=='dead')save();
  const slots=Object.fromEntries(G2_SAVE_KEYS.map(k=>[k,localStorage.getItem(k)]));if(!slots[G2_KEY]&&!slots[G2_LEGACY_KEY]){alert('내보낼 「건넨 해」 저장 데이터가 없습니다.');return;}
  const blob=new Blob([JSON.stringify({format:G2_SAVE_FORMAT,version:G2_SAVE_VERSION,exportedAt:new Date().toISOString(),slots},null,2)],{type:'application/json'});
  const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download='The_Borrowed_Sun_2_save_'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);};
function validateG2Save(text){const f=JSON.parse(text);
  if(f&&f.format===SAVE_TRANSFER_FORMAT)throw Error('「빌린 태양」 저장 파일입니다. 「빌린 태양」 페이지에서 가져오거나, 잠김 화면의 「저장 파일로 열기」를 쓰세요.');
  if(!f||f.format!==G2_SAVE_FORMAT||f.version!==G2_SAVE_VERSION||!f.slots||typeof f.slots!=='object')throw Error('지원하지 않는 저장 파일입니다.');
  for(const k of G2_SAVE_KEYS){const v=f.slots[k];if(v==null)continue;if(typeof v!=='string')throw Error('저장 데이터가 올바르지 않습니다.');const o=JSON.parse(v);if(!o||typeof o!=='object'||Array.isArray(o))throw Error('저장 데이터가 올바르지 않습니다.');}
  if(f.slots[G2_KEY]==null&&f.slots[G2_LEGACY_KEY]==null)throw Error('「건넨 해」 저장 데이터가 없습니다.');return f.slots;}
importPortableSave=async function(file){if(!file)return;
  try{if(file.size>5*1024*1024)throw Error('저장 파일이 너무 큽니다 (최대 5MB).');const slots=validateG2Save(await file.text());
    if(!confirm('이 PC의 「건넨 해」 저장을 가져온 파일로 덮어씁니다. 「빌린 태양」 저장은 그대로입니다. 계속할까요?'))return;
    /* 파일에 없는 키는 지우지 않고 그대로 둔다. 해금 기록은 한 번 생기면 유지(4-10) */
    const cur=seqRead(G2_LEGACY_KEY);
    for(const k of G2_SAVE_KEYS){const v=slots[k];if(v==null)continue;
      if(k===G2_LEGACY_KEY&&cur&&cur.unlock){const o=JSON.parse(v);if(!o.unlock){o.unlock=cur.unlock;localStorage.setItem(k,JSON.stringify(o));continue;}}
      localStorage.setItem(k,v);}
    g2TitleMemo.reset();refreshLoad();
    /* 게임 도중(일시정지 메뉴)에 가져왔으면 바로 그 저장으로 이어 간다 — 지금 판이 다음 자동 저장으로 가져온 저장을 덮지 않게 */
    if(S.state!=='title'&&loadG2()&&loadG2().lv)continueGame();toast('「건넨 해」 저장을 가져왔다',3);
  }catch(e){alert('저장 데이터를 가져오지 못했습니다: '+(e instanceof SyntaxError?'JSON 파일 형식을 확인해 주세요.':e.message));}};
{const b=document.getElementById('b-save-export');if(b&&b.parentNode&&b.cloneNode){const nb=b.cloneNode(true);b.parentNode.replaceChild(nb,b);nb.addEventListener('click',()=>portableSave());}}
{const b=document.getElementById('b-sun1');if(b&&b.addEventListener)b.addEventListener('click',e=>{if(e&&e.currentTarget&&e.currentTarget.blur)e.currentTarget.blur();crossToSun1();});}
/* 타이틀 — 해금 전: 잠김 안내 화면(직접 주소 진입) / 해금 뒤: 「건넨 해」 타이틀 */
const g2TitleMemo=seqMemo(()=>({open:g2Unlocked(),p:sun1Progress(seqRead(SAVE_KEY)),s:g2SaveSummary()}));
drawTitle=function(){u.fillStyle='rgba(6,10,20,0.78)';u.fillRect(0,0,UW,UH);const tm=g2TitleMemo();
  if(!tm.open){otxt('건넨 해',UW/2,170,56,'#a9b0c4','#101420','center','900');
    txt('THE BORROWED SUN II',UW/2,204,14,'#7f889e','center','700');
    txt('「빌린 태양」 3부 12장을 끝내면 열린다',UW/2,262,18,'#d6dbe8','center','700');
    const p=tm.p;txt(p?(p.cur?'지금 '+chLabel(p.cur)+' · 남은 장 '+p.left:'3부 12장 완료'):'이 브라우저에 「빌린 태양」 기록이 없다',UW/2,290,13,'#9aa2b8','center','600');
    btn(UW/2-200,322,190,40,'「빌린 태양」으로 가기',crossToSun1,true);
    btn(UW/2+10,322,190,40,'저장 파일로 열기',()=>g2PickUnlockFile(()=>{g2TitleMemo.reset();refreshLoad();}));
    txt('다른 기기에서 끝냈다면 그 기기의 「빌린 태양」 저장 내보내기 파일로 열 수 있다. 이 기기의 「빌린 태양」 저장은 덮지 않는다.',UW/2,396,12,'#8790a6','center','500');
    return;}
  otxt('건넨 해',UW/2,170,64,'#ffe2a6','#2a1606','center','900');
  txt('THE BORROWED SUN II · 열다섯 해 뒤의 루센',UW/2,206,15,'#e8d8b8','center','700');
  const s=tm.s;
  if(s){btn(UW/2-110,262,220,44,'이어하기 · Lv '+s.lv+' (Enter)',continueGame,true);btn(UW/2-110,314,220,34,'새로 시작',newGame);}
  else btn(UW/2-110,270,220,46,'새로 시작 (Enter)',newGame,true);
  btn(UW/2-110,368,220,34,'「빌린 태양」으로',crossToSun1);
  txt(G2_READY?'1부 「늦은 해」부터 3부까지 · 새벽과 동료들':'지금은 길만 열려 있다 · 이야기는 곧 이어진다',UW/2,436,13,'#c8b48c','center','600');};
/* 도착: #from=sun1 → 해시를 지우고 이어하기(저장이 있고 준비되었을 때) */
setTimeout(()=>{const from=takeArrivalHash();refreshLoad();if(from==='sun1'&&S.state==='title'&&g2Unlocked()&&loadG2()&&G2_READY)continueGame();},0);
{const _dt=drawTitle;drawTitle=function(){_dt();sideStoryBtn('../oejeon/index.html');};}
