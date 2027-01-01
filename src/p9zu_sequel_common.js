/* ===== 1탄 ↔ 2탄 「건넨 해」 공용 (두 산출물 모두에 들어감 · 기획서 v1.5 4-3 · 4-9 · 4-10) =====
   1탄 저장(borrowed-sun-maple-1 · _x)은 읽기만 한다. 이 파일이 쓰는 키는 2탄 환생 기록(_legacy)의 unlock 한 필드뿐이다.
   1탄 전용 UI(카드·메뉴·첫 등대 창)는 p9zv_sequel_link.js, 2탄 페이지 쪽은 q0 파일. */
const G2_KEY='borrowed-sun-geonnen-1',G2_LEGACY_KEY=G2_KEY+'_legacy';
const SUN1_URL_FROM_G2='../index.html',G2_URL_FROM_SUN1='geonnen/index.html';
/* 1탄 이야기 36장 순서 (1부 1~12 · 2부 1~12 · 3부 1~12) */
const SUN1_CH36=[...Array.from({length:12},(_,i)=>'c'+(i+1)),...Array.from({length:12},(_,i)=>'p2c'+(i+1)),...Array.from({length:12},(_,i)=>'p3c'+(i+1))];
function seqRead(k){try{const s=localStorage.getItem(k);if(!s)return null;const v=JSON.parse(s);return v&&typeof v==='object'?v:null;}catch(_){return null;}}
function sun1Cleared(d){return !!(d&&((d.chs&&d.chs.p3c12&&d.chs.p3c12.done)||d.clear===true));}
/* 1탄 저장 d 기준으로 끝낸 장인가. 1~3장은 4장이 시작됐으면 끝난 것으로 본다(옛 구조 저장에 장별 표시가 없다). */
function sun1ChDone(d,id){if(!d)return false;if(d.chs&&d.chs[id]&&d.chs[id].done)return true;const m=/^c([4-8])$/.exec(id);if(m){const o=d['c'+m[1]];return !!(o&&o.done);}
  if(/^c[1-3]$/.test(id))return !!(d.c4&&(d.c4.started||d.c4.done))||sun1ChDone(d,'c4');return false;}
function chLabel(id){const m=/^(?:p([23]))?c(\d+)$/.exec(id);return m?(m[1]||'1')+'부 '+m[2]+'장':id;}
/* 잠김 카드의 남은 조건: 지금 장(끝내지 않은 첫 장 다음) · 남은 장 수. 저장이 없으면 null */
function sun1Progress(d){if(!d)return null;let last=-1;SUN1_CH36.forEach((id,i)=>{if(sun1ChDone(d,id))last=i;});const left=SUN1_CH36.length-(last+1);
  return {cur:left>0?SUN1_CH36[last+1]:null,left,lv:d.lv|0,cleared:sun1Cleared(d)};}
/* 회차 서명 (4-6): 1탄 첫 접속일 + p3c12 완료 */
function sun1Sig(d,x){const day=x&&Array.isArray(x.visitDays)&&x.visitDays[0]||'?';return day+'|'+(sun1Cleared(d)?'clear':'open');}
function g2Legacy(){const o=seqRead(G2_LEGACY_KEY);const L=o||{};return Object.assign({v:1,best:{lv:0,seon:0,bran:0},last:null,sigs:[],runs:0,unlock:null},L);}
/* 해금 기록 — 없을 때만 남기고 지우지 않는다(4-10). 다른 필드는 그대로 보존 */
function g2RecordUnlock(src,sig){const raw=seqRead(G2_LEGACY_KEY);if(raw&&raw.unlock)return false;const L=g2Legacy();
  L.unlock={at:new Date().toISOString().slice(0,10),src:src||'local',sig:sig||null};try{localStorage.setItem(G2_LEGACY_KEY,JSON.stringify(L));}catch(_){return false;}return true;}
/* 해금 판정: 해금 기록이 있거나 이 기기의 1탄 저장이 클리어 상태. 후자면 기록을 남긴다 */
function g2Unlocked(){if(g2Legacy().unlock)return true;const d=seqRead(SAVE_KEY);if(sun1Cleared(d)){g2RecordUnlock('local',sun1Sig(d,seqRead(SAVE_KEY+'_x')));return true;}return false;}
function g2SaveSummary(){const g=seqRead(G2_KEY);if(!g)return null;return {lv:g.lv|0,map:g.map||null,ch:g.lastCh||null,party:g.party&&Array.isArray(g.party.slots)?g.party.slots.filter(Boolean):[]};}
/* 다른 기기에서 끝낸 1탄 내보내기 파일로 해금(4-10 · C29). 이 기기의 1탄 저장은 덮지 않는다 */
function g2UnlockFromFileText(text){const slots=validatePortableSave(text);const d=JSON.parse(slots[SAVE_KEY]);
  if(!sun1Cleared(d))throw Error('이 저장 파일은 아직 「빌린 태양」 3부 12장을 끝내지 않았습니다.');
  let x=null;try{x=slots[SAVE_KEY+'_x']?JSON.parse(slots[SAVE_KEY+'_x']):null;}catch(_){}
  g2RecordUnlock('file',sun1Sig(d,x));return {d,x};}
function g2PickUnlockFile(done){const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';inp.hidden=true;document.body.appendChild(inp);
  inp.addEventListener('change',async()=>{const f=inp.files&&inp.files[0];inp.remove();if(!f)return;
    try{if(f.size>5*1024*1024)throw Error('저장 파일이 너무 큽니다 (최대 5MB).');g2UnlockFromFileText(await f.text());toast('「건넨 해」가 열렸다',3.5);if(done)done(true);}
    catch(e){alert('저장 파일로 열지 못했습니다: '+(e instanceof SyntaxError?'JSON 파일 형식을 확인해 주세요.':e.message));if(done)done(false);}});
  inp.click();}
/* 타이틀처럼 매 프레임 그리는 곳에서 저장 읽기를 1초에 한 번으로 */
function seqMemo(fn,ms){let t=-1e9,v;const f=()=>{const n=Date.now();if(n-t>(ms||1000)){t=n;v=fn();}return v;};f.reset=()=>{t=-1e9;};return f;}
/* 건너가기: 지금 이야기 저장 → 확인 → 빛이 바다를 건너는 짧은 연출 → 링크 이동 */
let storyCross=null;
function crossStory(url,saveFn){if(storyCross)return;try{if(saveFn)saveFn();}catch(_){}storyCross={t:0,url};
  setTimeout(()=>{location.href=url;},800);}
function drawStoryCross(){if(!storyCross)return;storyCross.t+=1/60;const a=Math.min(1,storyCross.t/0.6);
  u.fillStyle='rgba(6,10,20,'+(0.85*a)+')';u.fillRect(0,0,UW,UH);const x=UW*(0.2+0.6*Math.min(1,storyCross.t/0.8));
  u.globalAlpha=a;const g=u.createRadialGradient(x,UH/2,2,x,UH/2,60);g.addColorStop(0,'rgba(255,236,180,0.95)');g.addColorStop(1,'rgba(255,200,120,0)');u.fillStyle=g;u.fillRect(x-60,UH/2-60,120,120);
  txt('빛이 바다를 건넌다',UW/2,UH/2+90,16,'#f3dcaa','center','700');u.globalAlpha=1;}
{const _rh=renderHUD;renderHUD=function(){_rh();drawStoryCross();};}
/* 도착한 페이지의 #from= 표식을 읽고 주소에서 지운다 */
function takeArrivalHash(){const m=/(?:^#|&)from=(sun1|sun2)/.exec(location.hash||'');if(!m)return null;try{history.replaceState(null,'',location.pathname+location.search);}catch(_){}return m[1];}
/* 타이틀 아래 「외전」 단추: 쿼터뷰로 걷는 「지은 해」(oejeon/). 저장이 따로이고 잠금이 없다. 1탄은 p9zv, 2탄은 q0 의 타이틀이 부른다 */
function sideStoryBtn(url){btn(UW/2-150,474,300,30,'외전 · 쿼터뷰 「지은 해」 ▸',()=>crossStory(url));}
