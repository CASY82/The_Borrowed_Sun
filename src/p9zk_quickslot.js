/* ===== 물약 퀵슬롯 지정 (우클릭) =====
   인벤토리에서 물약을 우클릭하면 「1번에 등록 / 2번에 등록 / 해제」 메뉴가 뜬다.
   지정한 물약은 1·2번 키와 아래 퀵슬롯에 그대로 쓰이고, 다 떨어지면 예전처럼 알아서 고른다. */
S.qs=S.qs||{};XKEYS.push('qs');
const QS_OK=id=>{const it=ITEMS[iid(id)];return !!(it&&it.type==='use'&&it.heal&&!it.scroll);};
function qsGet(n){const q=S.qs||{},id=q['pot'+n];return id&&QS_OK(id)&&(S.inv.use[id]||0)>0?id:null;}
{const _hp=hpPick;hpPick=function(){return qsGet(1)||_hp();};}
{const _mp=mpPick;mpPick=function(){return qsGet(2)||_mp();};}

/* 이번 프레임에 그려진 아이템 칸 위치(우클릭 판정용) */
let QS_RECTS=[];
{const _di=drawIcon;drawIcon=function(id,x,y,sc){_di(id,x,y,sc);if(S.win)QS_RECTS.push({id:iid(id),x,y,s:16*(sc||1)});};}

function qsSet(n,id){S.qs=S.qs||{};for(const k of ['pot1','pot2'])if(S.qs[k]===id)delete S.qs[k];if(n)S.qs['pot'+n]=id;
  toast(n?ITEMS[id].name+' → '+n+'번 퀵슬롯':ITEMS[id].name+' 퀵슬롯 해제');S.qsMenu=null;save();}

{const _tip=itemTip;itemTip=function(id,extra){const L=_tip(id,extra);const k=iid(id);
  if(QS_OK(k)&&Array.isArray(L)){const q=S.qs||{},on=q.pot1===k?1:q.pot2===k?2:0;L.push(on?'퀵슬롯 '+on+'번에 등록됨 · 우클릭으로 변경':'우클릭: 1·2번 퀵슬롯에 등록');}return L;};}

{const _rh=renderHUD;renderHUD=function(){QS_RECTS=[];_rh();const m=S.qsMenu;if(!m)return;if(!S.win||S.state!=='play'&&S.state!=='pause'){S.qsMenu=null;return;}
  const it=ITEMS[m.id];if(!it){S.qsMenu=null;return;}
  hit(0,0,UW,UH,()=>{S.qsMenu=null;});
  let y0;const top=m.use?30:0,w=150,h=124+top,x=Math.min(UW-w-6,m.x+6),y=Math.min(UH-h-6,m.y+6),q=S.qs||{};
  rr(x+2,y+3,w,h,8,'rgba(0,0,0,0.35)');rr(x,y,w,h,8,'#f6efdf','#7a5a2a');hit(x,y,w,h,()=>{});
  txtFit(it.name+' ×'+(S.inv.use[m.id]||0),x+10,y+20,w-20,12,'#3a2a10','800');
  if(m.use)btn(x+10,y+30,w-20,24,'사용',()=>{S.qsMenu=null;QS_USE(m.id);},true);
  y0=y+top;
  btn(x+10,y0+30,w-20,24,(q.pot1===m.id?'✓ ':'')+'1번 퀵슬롯',()=>qsSet(1,m.id),q.pot1===m.id);
  btn(x+10,y0+60,w-20,24,(q.pot2===m.id?'✓ ':'')+'2번 퀵슬롯',()=>qsSet(2,m.id),q.pot2===m.id);
  btn(x+10,y0+90,w-20,24,'해제 (자동 선택)',()=>qsSet(0,m.id),false,q.pot1!==m.id&&q.pot2!==m.id);};}

hudC.addEventListener('contextmenu',e=>{e.preventDefault();if(S.state!=='play'&&S.state!=='pause')return;
  const r=hudC.getBoundingClientRect(),x=(e.clientX-r.left)*UW/r.width,y=(e.clientY-r.top)*UH/r.height;
  for(let i=QS_RECTS.length-1;i>=0;i--){const c=QS_RECTS[i],p=4;if(x>=c.x-p&&x<c.x+c.s+p&&y>=c.y-p&&y<c.y+c.s+p){
    if(QS_OK(c.id)&&(S.inv.use[c.id]||0)>0){S.qsMenu={id:c.id,x,y};return;}break;}}
  S.qsMenu=null;});

{const _dt=drawTip;drawTip=function(){if(S.qsMenu)return;return _dt.apply(this,arguments);};}

/* 모바일: 인벤토리 물약을 탭하면 바로 마시지 않고 「사용 / 1번 / 2번」 메뉴 (PC 클릭은 그대로 사용) */
let QS_TOUCH=false;
hudC.addEventListener('pointerdown',e=>{QS_TOUCH=e.pointerType==='touch';},{capture:true});
hudC.addEventListener('pointerdown',()=>{QS_TOUCH=false;});
const QS_USE=usePotion;
usePotion=function(id){if(QS_TOUCH&&S.win&&QS_OK(id)&&(S.inv.use[id]||0)>0){QS_TOUCH=false;S.qsMenu={id:iid(id),x:mouse.x,y:mouse.y,use:true};return;}return QS_USE(id);};
{const _tip2=itemTip;itemTip=function(id,extra){const L=_tip2(id,extra);if(Array.isArray(L)&&QS_OK(iid(id))&&typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches){const i=L.findIndex(t=>typeof t==='string'&&t.startsWith('우클릭'));if(i>=0)L[i]='탭: 사용·퀵슬롯 메뉴';}return L;};}
/* 터치 패드 물약1·물약2 버튼: 지금 그 칸에 걸린 물약 그림과 개수 */
(function(){function upd(){const pad=document.getElementById('pad');if(!pad||!pad.offsetParent||!S||!S.state||S.state==='title')return;
  for(const [k,n] of [['pot1',1],['pot2',2]]){const b=pad.querySelector('[data-k="'+k+'"]');if(!b)continue;const id=n===1?hpPick():mpPick(),cnt=S.inv.use[id]||0;
    let c=b.querySelector('canvas');if(!c){b.innerHTML='';c=document.createElement('canvas');c.width=48;c.height=48;c.style.cssText='display:block;width:60%;max-width:30px;margin:0 auto;image-rendering:pixelated;pointer-events:none';b.appendChild(c);const t=document.createElement('span');t.className='k';b.appendChild(t);}
    const x=c.getContext('2d');x.clearRect(0,0,48,48);const ic=icon(id);x.imageSmoothingEnabled=ic.width>=48;try{x.drawImage(ic,0,0,48,48);}catch(_){}
    c.style.opacity=cnt?'1':'0.35';b.querySelector('.k').textContent=n+' ×'+cnt;b.title=(ITEMS[id]||{}).name||'';}}
 setInterval(()=>{try{upd();}catch(_){}},300);})();
