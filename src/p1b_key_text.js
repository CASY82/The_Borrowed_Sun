/* ====================== 화면 글의 키 이름 (키 설정과 연동) ======================
   안내 글에 'K 스킬 창'처럼 키 글자를 직접 쓰지 않고 KT.winSkill+' 스킬 창'으로 쓴다.
   KT.동작 은 눈에 안 보이는 표식 글자 하나이고, 화면에 그리거나 폭을 잴 때 지금 설정된 키 이름으로 바뀐다
   → 이미 떠 있는 안내·저장된 글·대사도 키를 바꾸는 즉시 따라간다. 한 글자라 줄바꿈·타자 효과에 잘리지 않는다.
   HTML 쪽은 <span data-key="동작"> 을 쓰고, 캔버스가 아닌 곳에 글을 넣을 때는 keyText(글) 로 바꿔 넣는다.
   Enter · Esc 는 고정 키라 그대로 쓴다. 저장된 글에 표식이 남을 수 있으니 목록은 뒤에만 덧붙인다(순서 바꾸지 않기). */
const KT={},KT_ACT={};
['left','right','up','down','jump','dash','attack','sk1','sk2','sk3','sk4','claim','repay','tag','use','pot1','pot2',
 'winInv','winEq','winStat','winSkill','winQuest','winPet','winMap','winMail','winKeys','winRecall','winCatalog','travelWorld','pause',
 'mate1','mate2','mate3','cmdOrder','cmdFocus','cmdRally','cmdHold','g2Mates','slotPage'].forEach((a,i)=>{const c=String.fromCharCode(0xE100+i);KT[a]=c;KT_ACT[c]=a;});
const KT_ANY=/[\uE100-\uE1FF]/,KT_ALL=/([\uE100-\uE1FF])(?:(으로|로|을|를|은|는|이|가)(?![가-힣]))?/g;
/* 키 이름을 소리 내어 읽었을 때의 끝소리: 0 받침 없음 · 1 ㄹ · 2 다른 받침 → 조사 고르기 */
function keyTail(nm){if(nm==='미지정')return 2;const w={Ctrl:1,'R-Ctrl':1,Tab:2,Home:2,PgUp:2,PgDn:2,F10:2}[nm];if(w!=null)return w;
  if(/^(.|N\d|F\d+)$/.test(nm))return {L:1,R:1,M:2,N:2,0:2,1:1,3:2,6:2,7:1,8:1}[nm.slice(-1)]||0;return 0;}
function keyJosa(nm,j){const t=keyTail(nm);if(j==='로'||j==='으로')return t===2?'으로':'로';
  for(const [a,b] of [['을','를'],['은','는'],['이','가']])if(j===a||j===b)return t?a:b;return j;}
function keyText(t){if(typeof t!=='string'||!KT_ANY.test(t))return t;
  return t.replace(KT_ALL,(m,c,j)=>{const a=KT_ACT[c];if(!a)return m;const nm=codesFor(a).length?keyOf(a):'미지정';return nm+(j?keyJosa(nm,j):'');});}
if(typeof CanvasRenderingContext2D!=='undefined')for(const k of ['fillText','strokeText','measureText']){const f=CanvasRenderingContext2D.prototype[k];
  CanvasRenderingContext2D.prototype[k]=function(t,...a){return f.call(this,keyText(t),...a);};}
