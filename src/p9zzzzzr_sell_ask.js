/* ===== 전설·신화 장비를 팔기 전에 한 번 더 묻는 창 (1탄·2탄 공용) =====
   · 상점 판매 탭의 「1개 판매」가 지나는 sellRow 를 맨 바깥에서 감싼다. 일괄 판매는 전설·신화를 아예 고르지 않는다(p9n_loot bulkSellable).
   · 확인 창 버튼은 목록의 판매 버튼(x 620~)과 겹치지 않는 자리에 둔다 — 두 번 연달아 눌러도 팔리지 않게. */
let sellAsk=null;
const sellAskRare=x=>{const it=ITEMS[iid(x)];return it?it.mythic?'신화':it.legend?'전설':'':'';};
/* 실제로 받는 값: 추가 능력치 하나마다 +50% (p5y_rolls sellEquip 과 같은 셈) */
function sellAskPrice(x){const v=equipmentSalePrice(x),q=(x&&x.q)||0;return v+Math.round(v*0.5*q);}
const _sellRow_ask=sellRow;sellRow=function(row,tab,all){
  if(tab==='equip'&&sellAskRare(row.id)&&salePrice(row,tab)>0&&!itemLocked(tab,row)&&S.inv.equip[row.i]===row.id){sellAsk={row:{id:row.id,i:row.i}};return;}
  return _sellRow_ask(row,tab,all);};
function sellAskYes(){const a=sellAsk;sellAsk=null;if(a)_sellRow_ask(a.row,'equip',false);}
function drawSellAsk(){const id=sellAsk.row.id,g=sellAskRare(id),my=g==='신화',x=280,y=165,w=400,h=206;
  S.hits=[];tip=null;hit(0,0,UW,UH,()=>{});
  rr(150,38,660,460,10,'rgba(20,16,30,0.55)');rr(x+3,y+4,w,h,10,'rgba(0,0,0,0.35)');rr(x,y,w,h,10,'#f6efdf',my?'#8a4ac8':'#c8402a');
  txt(g+' 장비를 팔까요?',x+w/2,y+32,18,my?'#6a2aa8':'#b0301a','center','900');
  rr(x+20,y+48,w-40,52,6,'#fff8ea','#c8b48a');drawIcon(id,x+28,y+57,2);
  txtFit(enName(id),x+72,y+70,w-104,14,'#3a2a10','800');txt('판매가 '+sellAskPrice(id).toLocaleString()+' 광닢',x+72,y+90,12,'#8a6a2a','left','700');
  txt('한 번 팔면 되찾을 수 없습니다.',x+w/2,y+126,13,'#7a4a30','center','700');
  btn(330,y+148,130,36,'판매',sellAskYes);btn(480,y+148,130,36,'팔지 않기',()=>{sellAsk=null;},true);}
{const _dps=drawPagedShop;drawPagedShop=function(){
  if(sellAsk&&(S.shopTab!=='sell'||S.sellTab!=='equip'||S.inv.equip[sellAsk.row.i]!==sellAsk.row.id))sellAsk=null;
  if(!sellAsk)return _dps();
  const m=mouse;mouse={x:-1,y:-1};try{_dps();}finally{mouse=m;}drawSellAsk();};}
/* 취소 키는 상점이 아니라 확인 창만 닫는다. 상점이 닫히면 물음도 사라진다. */
{const _st=step;step=function(dt){if(sellAsk){if(S.win!=='shop')sellAsk=null;else if(S.state==='play'&&pressed.esc){sellAsk=null;pressed.esc=false;}}return _st(dt);};}
