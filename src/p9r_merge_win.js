/* ===== 인벤토리 · 장비 창 통합 (설정) =====
   켜면 인벤토리나 장비 창 중 하나만 열어도 두 창이 나란히 열리고, 함께 닫힌다.
   설정은 키 설정 창 아래, 그리고 두 창의 제목줄 버튼에서 켜고 끈다. 브라우저에 따로 저장. */
const OPT_KEY='borrowed_sun_opts';
const OPTS=(()=>{try{return JSON.parse(localStorage.getItem(OPT_KEY)||'{}')||{};}catch(_){return {};}})();
function saveOpts(){try{localStorage.setItem(OPT_KEY,JSON.stringify(OPTS));}catch(_){}}
function toggleMergeInv(){OPTS.mergeInv=!OPTS.mergeInv;saveOpts();toast('인벤토리·장비 창 통합 '+(OPTS.mergeInv?'켜짐':'꺼짐'),1.8);}
const isBagWin=w=>w==='inv'||w==='equip';
const _toggleWin_m=toggleWin;toggleWin=function(w){if(OPTS.mergeInv&&isBagWin(w)&&isBagWin(S.win)&&(S.state==='play'||S.state==='pause')){S.win=null;S.winSel=null;S.keyCap=null;return;}return _toggleWin_m(w);};
const _drawWin_m=drawWin;drawWin=function(){
  if(!isBagWin(S.win))return _drawWin_m();
  const w0=S.win;
  if(OPTS.mergeInv){S.win='equip';_drawWin_m();S.win='inv';_drawWin_m();S.win=w0;}else _drawWin_m();
  /* 제목줄 토글 버튼 */
  const lab='통합 '+(OPTS.mergeInv?'켜짐':'꺼짐');
  if(OPTS.mergeInv||w0==='inv')btn(540+330-120,48+3,86,26,lab,toggleMergeInv,OPTS.mergeInv);
  if(OPTS.mergeInv||w0==='equip')btn(120+300-120,70+3,86,26,lab,toggleMergeInv,OPTS.mergeInv);};
const _drawKeysWin_m=drawKeysWin;drawKeysWin=function(){_drawKeysWin_m();const x=70,y=34,h=450;
  txt('설정',x+18,y+h-21,12,'#a8743a','left','900');
  btn(x+56,y+h-40,260,28,'인벤토리·장비 창 통합: '+(OPTS.mergeInv?'켜짐':'꺼짐'),toggleMergeInv,OPTS.mergeInv);};
