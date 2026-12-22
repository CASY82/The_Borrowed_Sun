/* ====================== 키 설정 ====================== */
KEYMAP.KeyL='winKeys';KEYMAP.KeyN='winRecall';
KEYMAP.Digit0='winCatalog';
const KEY_DEFAULT=Object.assign({},KEYMAP);
const KEYS_SAVE='borrowed-sun-keys-1';
const KEY_ACTIONS=[
  ['이동',[['left','왼쪽으로'],['right','오른쪽으로'],['up','위 · 말 걸기 · 포털'],['down','아래 · 발판 내려가기'],['jump','점프'],['dash','대시']]],
  ['전투',[['attack','기본 공격'],['sk1','스킬 칸 1'],['sk2','스킬 칸 2'],['sk3','스킬 칸 3'],['sk4','스킬 칸 4'],['claim','빛 청구'],['repay','갚기'],['tag','교대']]],
  ['물건',[['pot1','HP 물약'],['pot2','빛병'],['use','조사하기'],['winCatalog','아이템 도감']]],
  ['창',[['winInv','인벤토리'],['winEq','장비'],['winStat','능력치'],['winSkill','스킬'],['winQuest','퀘스트'],['winPet','펫 관리'],['travelWorld','이야기 ↔ 사냥 세계'],['winKeys','키 설정'],['winRecall','회상 (엔딩 후)'],['pause','일시정지']]]];
const KEY_FIXED={Enter:'ok',Escape:'esc'};
const KEY_NAMES={ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Space:'Space',ShiftLeft:'Shift',ShiftRight:'R-Shift',ControlLeft:'Ctrl',ControlRight:'R-Ctrl',
  AltLeft:'Alt',AltRight:'R-Alt',Tab:'Tab',Backquote:'`',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',
  Insert:'Ins',Delete:'Del',Home:'Home',End:'End',PageUp:'PgUp',PageDown:'PgDn',CapsLock:'Caps'};
function keyName(code){if(!code)return '—';if(KEY_NAMES[code])return KEY_NAMES[code];if(code.startsWith('Key'))return code.slice(3);if(code.startsWith('Digit'))return code.slice(5);
  if(code.startsWith('Numpad'))return 'N'+code.slice(6);if(/^F\d+$/.test(code))return code;return code;}
function codesFor(a){return Object.keys(KEYMAP).filter(c=>KEYMAP[c]===a);}
function keyOf(a){const c=codesFor(a);return c.length?keyName(c[0]):'—';}
const SLOT_ACT={A:'sk1',S:'sk2',X:'sk3',C:'sk4'};
const slotKey=slot=>keyOf(SLOT_ACT[slot]);
function loadKeys(){try{const s=localStorage.getItem(KEYS_SAVE);if(!s)return;const m=JSON.parse(s);if(!m||typeof m!=='object')return;
  for(const c in KEYMAP)delete KEYMAP[c];Object.assign(KEYMAP,m);for(const code in KEYMAP)if(KEYMAP[code]==='harvest')delete KEYMAP[code];if(!codesFor('winKeys').length&&!KEYMAP.KeyL)KEYMAP.KeyL='winKeys';if(!codesFor('winRecall').length&&!KEYMAP.KeyN)KEYMAP.KeyN='winRecall';}catch(_){}}
function saveKeys(){try{localStorage.setItem(KEYS_SAVE,JSON.stringify(KEYMAP));}catch(_){}}
function resetKeys(){for(const c in KEYMAP)delete KEYMAP[c];Object.assign(KEYMAP,KEY_DEFAULT);saveKeys();toast('키를 처음 설정으로 되돌렸다');}
function actName(a){for(const [,l] of KEY_ACTIONS)for(const [id,n] of l)if(id===a)return n;return a;}
function bindCode(a,code){if(KEY_FIXED[code]){toast(keyName(code)+'는 확인·닫기 전용이라 바꿀 수 없다');return;}
  const prev=KEYMAP[code];for(const c of codesFor(a))delete KEYMAP[c];KEYMAP[code]=a;for(const k in keys)keys[k]=false;
  if(prev&&prev!==a&&!codesFor(prev).length)toast(actName(prev)+'의 키가 비었다 · 다시 지정해 두자',3);else toast(actName(a)+' → '+keyName(code));saveKeys();}
/* 키 입력을 가로채는 캡처(다른 리스너보다 먼저 등록되도록 capture 단계) */
addEventListener('keydown',e=>{if(!S||!S.keyCap)return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
  const a=S.keyCap;S.keyCap=null;if(e.code==='Escape'){toast('키 바꾸기를 취소했다');return;}bindCode(a,e.code);},true);
loadKeys();
if(!codesFor('winCatalog').length&&!KEYMAP.Digit0)KEYMAP.Digit0='winCatalog';

function drawKeysWin(){const x=70,y=34,w=820,h=450;panel(x,y,w,h,'키 설정');
  txt('바꿀 항목을 누르고 새 키를 누르세요. 이미 쓰는 키면 그 항목에서 빠집니다. Esc 취소 · Enter와 Esc는 고정',x+16,y+50,12,'#7a6a50','left','600');
  let cx=x+14,cy=y+64;const nCol=Math.max(4,KEY_ACTIONS.length),colW=(w-28-7*(nCol-1))/nCol;let col=0;/* 2탄은 「지휘」 열이 하나 더 — 칸을 나눠 창 안에 둔다 */
  for(const [grp,list] of KEY_ACTIONS){cx=x+14+col*(colW+7);cy=y+64;col++;
    txt(grp,cx+4,cy+15,12,'#a8743a','left','900');cy+=22;
    for(const [a,nm] of list){const cap=S.keyCap===a,codes=codesFor(a);const hov=mouse.x>=cx&&mouse.x<cx+colW&&mouse.y>=cy&&mouse.y<cy+25;
      rr(cx,cy,colW,25,5,cap?'#ffe8a8':hov?'#fff2d4':'#fff8ea',cap?'#e8a020':'#d8c8a4');
      const lab=cap?'키를 누르세요…':codes.length?codes.map(keyName).join(' / '):'비어 있음';u.font='800 12px '+F;const lw=Math.min(colW*.62,u.measureText(lab).width+14);txtFit(nm,cx+10,cy+17,colW-lw-22,12,'#3a2a10','700');
      rr(cx+colW-lw-6,cy+4,lw,17,4,cap?'#e8a020':codes.length?'#3a4258':'#c8543a');txtFit(lab,cx+colW-lw,cy+17,lw-12,12,'#ffffff','800');
      hit(cx,cy,colW,25,()=>{S.keyCap=cap?null:a;},[nm,lab]);cy+=28;}
    cy+=8;}
  btn(x+w-170,y+h-40,150,28,'처음 설정으로',resetKeys);btn(x+w-330,y+h-40,150,28,'닫기',()=>{S.win=null;S.keyCap=null;});}
/* 캔버스 밖(위쪽 버튼 · 조작법 안내)의 키 이름: <span data-key="동작">. 키 지도가 바뀌었을 때만 다시 쓴다 (불러오기·가져오기·되돌리기 모두) */
let _keyDomSig='';
function syncKeyDom(force){if(typeof document==='undefined'||!document.querySelectorAll)return;const sig=JSON.stringify(KEYMAP);if(!force&&sig===_keyDomSig)return;_keyDomSig=sig;
  for(const el of document.querySelectorAll('[data-key]')){const a=el.getAttribute('data-key'),L=codesFor(a).map(keyName),t=!L.length?'미지정':el.hasAttribute('data-key-all')?L.join(' / '):L[0];if(el.textContent!==t)el.textContent=t;}}
if(typeof setInterval==='function')setInterval(syncKeyDom,300);
