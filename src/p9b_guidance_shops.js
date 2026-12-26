/* Quest detail guidance, ten-page bags and paged village trading. */
const BAG_PAGE_SIZE=24,BAG_PAGES=10,BAG_CAPACITY=BAG_PAGE_SIZE*BAG_PAGES;
function bagSortDirection(tab){return S.inv.sortOrder?.[tab]||S.inv.sortLevel?.[tab]||1;}
function bagRows(tab){const rows=tab==='equip'?S.inv.equip.map((id,i)=>({id,i})):Object.entries(S.inv[tab]||{}).filter(([,n])=>n>0).map(([id,n])=>({id,n}));
 const direction=bagSortDirection(tab);
 return rows.sort((a,b)=>tab==='equip'?direction*((Number(ITEMS[iid(a.id)]?.reqLv)||0)-(Number(ITEMS[iid(b.id)]?.reqLv)||0))||(ITEMS[iid(a.id)]?.name||'').localeCompare(ITEMS[iid(b.id)]?.name||'ko')||(a.i??0)-(b.i??0):direction*String(a.id).localeCompare(String(b.id),'en',{numeric:true}));}
function setBagSort(tab,direction){S.inv.sortOrder=S.inv.sortOrder||{};S.inv.sortOrder[tab]=direction;S.bagPages[tab]=0;save();}
const _addItem_capacity=addItem;addItem=function(id,n=1){const it=ITEMS[id];if(!it)return false;const used=bagRows(it.type).length,extra=it.type==='equip'?n:(S.inv[it.type][id]?0:1);if(used+extra>BAG_CAPACITY){S._rq=0;toast('인벤토리 '+(it.type==='equip'?'장비':it.type==='use'?'소비':'기타')+' 240칸이 가득 찼다');return false;}return _addItem_capacity(id,n);};
function pageControls(x,y,w,page,pages,set){btn(x,y,58,25,'이전',()=>set(page-1),false,page<=0);txt((page+1)+' / '+pages,x+w/2,y+18,14,'#5a4a30','center','700');btn(x+w-58,y,58,25,'다음',()=>set(page+1),false,page>=pages-1);}
function drawPagedBag(){const x=540,y=48,w=330,h=400;panel(x,y,w,h,'인벤토리 · '+A().name);S.bagPages=S.bagPages||{};if(!['equip','use','etc'].includes(S.winTab))S.winTab='equip';
 [['equip','장비'],['use','소비'],['etc','기타']].forEach(([k,n],i)=>btn(x+14+i*100,y+38,94,28,n,()=>{S.winTab=k;S.bagPages[k]=0;},S.winTab===k));
 const tab=S.winTab,list=bagRows(tab),pages=Math.max(BAG_PAGES,Math.ceil(list.length/BAG_PAGE_SIZE)),page=S.bagPages[tab]=clamp(S.bagPages[tab]||0,0,pages-1);
 for(let i=0;i<BAG_PAGE_SIZE;i++){const cx=x+20+i%6*48,cy=y+80+Math.floor(i/6)*48,row=list[page*BAG_PAGE_SIZE+i];slotBox(cx,cy,44);if(!row)continue;drawIcon(row.id,cx+6,cy+5,2);if(row.n)otxt(String(row.n),cx+40,cy+40,11,'#fff','#000','right','800');hit(cx,cy,44,44,tab==='equip'?()=>{equipItem(row.i);save();}:tab==='use'?()=>{usePotion(row.id);save();}:null,itemTip(row.id,tab==='equip'?['클릭: 장착']:tab==='use'?['클릭: 사용']:['상점 판매 탭에서 판매']));const locked=itemLocked(tab,row);rr(cx+19,cy+2,24,16,3,locked?'#de983a':'#3d5266','#f5dfa8');txt(locked?'해제':'잠금',cx+31,cy+14,9,'#fff','center','800');hit(cx+19,cy+2,24,16,()=>toggleItemLock(tab,row),[locked?'판매 잠금 해제':'판매 잠금']);}
 pageControls(x+20,y+282,w-40,page,pages,p=>{S.bagPages[tab]=p;});txt(list.length+' / '+BAG_CAPACITY+'칸',x+20,y+333,14,'#7a6a50','left','600');const order=bagSortDirection(tab),label=tab==='equip'?'레벨':'ID';btn(x+133,y+310,86,28,label+' 오름',()=>setBagSort(tab,1),order===1);btn(x+224,y+310,86,28,label+' 내림',()=>setBagSort(tab,-1),order===-1);txt(S.coins.toLocaleString()+' 광닢',x+20,y+360,15,'#6a4a10','left','800');}
function npcPlaces(id){return Object.values(MAPS).filter(m=>(m.npcs||[]).some(n=>n.id===id)).map(m=>m.name);}
function questGuidance(id){const q=QUESTS[id],s=qSt(id),up=keyOf('up');if(!q)return [];
 if(s&&s.st==='done')return ['완료한 퀘스트야.',q.done||q.prog||''];
 if(q.kind==='awaken'){if(!s)return ['각성 시험 받기','마을(쉬는 곳)에서 '+KT.winSkill+' 스킬 창 → 각성 페이지 → 시험 받기'];if(qReady(id))return ['현재 목표: 각성하기','마을(쉬는 곳)에서 '+KT.winSkill+' 스킬 창 → 각성 페이지 → 「각성하기」 버튼'];return ['현재 목표: '+(qStep(id).prog||q.name),'진행: '+qProgress(id)+' / '+qNeedN(id),'조건을 채우면 마을에서 '+KT.winSkill+' 스킬 창 → 각성 페이지에서 각성한다'];}
 if(!s)return ['퀘스트 받기',...(npcPlaces(q.npc).slice(0,3).map(n=>'장소: '+n)),(NPCNAME[q.npc]||q.npc)+' 옆에서 '+up+' · 대화에서 수락',...[].concat(q.start||q.prog||'')];
 if(id==='q8'){if(S.c4.inShade)return ['현재 목표: 미아와 그늘계 탈출','오른쪽 끝의 하얀 출구까지 계속 걸어가세요.','점프·대시·정지는 그늘 게이지를 높입니다. 그늘이 차면 구간을 다시 시작합니다.'];
 if(S.c4.stage==='mia')return ['현재 목표: 미아 따라가기','언덕 꼭대기에서 왼쪽 비탈 끝으로 이동하세요. 미아가 있는 쪽으로 계속 걸으면 다음 구간이 시작됩니다.'];
 if(S.c4.stage==='after'||S.c4.done)return ['현재 목표: 이어지는 대화 마치기','Enter로 대화를 끝내면 장 종료와 함께 퀘스트가 완료됩니다.'];
 return ['현재 목표: 언덕 꼭대기의 사르와 대화','오르마 들판 동쪽 → 긁힌 손의 언덕 → 오른쪽 위 출구 → 언덕 꼭대기','횃대 왼쪽 사르 옆에서 '+up+'를 누르세요. 횃대에 직접 불을 붙이는 단계가 아닙니다.','대화가 끝나면 이 안내를 다시 확인하세요.'];}
 const need=qNeed(id),lines=[];if(qReady(id))return ['현재 목표: 보상 받기',...(npcPlaces(q.npc).slice(0,3).map(n=>'장소: '+n)),(NPCNAME[q.npc]||q.npc)+' 옆에서 '+up+' · 보상 받기를 선택하세요.'];
 lines.push('현재 목표: '+(qStep(id).prog||q.prog||q.name));if(need.map&&MAPS[need.map])lines.push('목적지: '+MAPS[need.map].name);
 if(need.type==='talk'||need.type==='deliver'){const who=need.npc||need.to;lines.push((NPCNAME[who]||who)+' 옆에서 '+up+'로 대화',...npcPlaces(who).slice(0,3).map(n=>'장소: '+n));}
 if(need.type==='item')lines.push((ITEMS[need.item]?.name||need.item)+' '+qProgress(id)+' / '+qNeedN(id)+'개 수집 후 의뢰인에게 돌아가세요.');
 if(need.type==='harvest')lines.push('적을 처치하면 즉시 횟수가 올라갑니다. 별도의 마무리 조작은 필요하지 않습니다.');
 if(need.type==='torch'||need.type==='lamp')lines.push('대상 옆에서 '+up+'로 상호작용하세요.');
 lines.push('진행: '+qProgress(id)+' / '+qNeedN(id),'의뢰인: '+(NPCNAME[q.npc]||q.npc));return lines;}
// Detail is opened only by clicking a quest. Text is wrapped and paged, never truncated.
drawQuestWin=function(){const x=65,y=42,w=830,h=456;panel(x,y,w,h,'퀘스트 · 항목을 클릭하면 가이드');S.qTab=S.qTab||'on';
 [['on','진행'],['can','받을 수 있음'],['done','완료']].forEach(([k,n],i)=>btn(x+14+i*104,y+39,98,28,n,()=>{S.qTab=k;S.qPage=0;S.qGuide=null;S.qGuidePage=0;},S.qTab===k));
 const ids=Object.keys(QUESTS).filter(id=>S.qTab==='on'?qActive(id):S.qTab==='done'?qSt(id)?.st==='done':qAvail(id)&&!QUESTS[id].hidden),pages=Math.max(1,Math.ceil(ids.length/4));S.qPage=clamp(S.qPage||0,0,pages-1);
 ids.slice(S.qPage*4,S.qPage*4+4).forEach((id,i)=>{const yy=y+80+i*75;rr(x+14,yy,308,66,6,S.qGuide===id?'#ffe5a3':'#fff8ea','#c8b48a');txtFit(QUESTS[id].name,x+25,yy+25,285,15,'#3a2a10','800');txt(qSt(id)?.st==='done'?'완료':qActive(id)?'진행 '+qProgress(id)+' / '+qNeedN(id):'수락 가능',x+25,yy+49,14,'#7a6a50','left','600');hit(x+14,yy,308,66,()=>{S.qGuide=id;S.qGuidePage=0;});});
 pageControls(x+14,y+402,308,S.qPage,pages,p=>{S.qPage=p;});if(!ids.length)txt('해당 퀘스트가 없습니다.',x+25,y+110,14,'#7a6a50');
 rr(x+338,y+39,478,395,8,'#fff8ea','#c8b48a');const id=ids.includes(S.qGuide)?S.qGuide:null;if(!id){txt('왼쪽 퀘스트를 클릭하세요.',x+358,y+85,16,'#7a6a50');return;}
 txtFit(QUESTS[id].name,x+358,y+68,436,18,'#3a2a10','800');const lines=questGuidance(id).flatMap(t=>wrap(String(t),430,15).concat([''])),dp=Math.max(1,Math.ceil(lines.length/15));S.qGuidePage=clamp(S.qGuidePage||0,0,dp-1);lines.slice(S.qGuidePage*15,S.qGuidePage*15+15).forEach((t,i)=>txt(t,x+358,y+102+i*19,15,'#5a4a30','left','500'));pageControls(x+358,y+402,438,S.qGuidePage,dp,p=>{S.qGuidePage=p;});};
function tradeRows(tab){if(tab==='buy')return (S.shopList||SHOP).filter(id=>ITEMS[id]&&Number.isFinite(ITEMS[id].price)).map(id=>({id}));return bagRows(S.sellTab||'equip');}
function salePrice(row,tab){const it=ITEMS[iid(row.id)];return tab==='equip'?equipmentSalePrice(row.id):(it.sell||0);}
function sellRow(row,tab,all){const it=ITEMS[iid(row.id)],price=salePrice(row,tab);if(price<=0)return;if(itemLocked(tab,row)){toast('잠긴 아이템은 판매할 수 없다');return;}
 if(tab==='equip'){if(S.inv.equip[row.i]!==row.id)return;sellEquip(row.i);}else{const count=S.inv[tab][row.id]||0,n=all?count:Math.min(1,count);if(!n)return;S.inv[tab][row.id]-=n;if(!S.inv[tab][row.id])delete S.inv[tab][row.id];S.coins+=price*n;logMsg(it.name+' '+n+'개 판매 · 광닢 +'+price*n,'#ffe08a');}save();}
function drawPagedShop(){const x=150,y=38,w=660,h=460;panel(x,y,w,h,(M.shop?.name||M.name+' 상점'));S.shopTab=S.shopTab||'buy';S.tradePages=S.tradePages||{};S.sellTab=S.sellTab||'equip';
 ['buy','sell'].forEach((k,i)=>btn(x+16+i*120,y+38,112,28,k==='buy'?'구매':'판매',()=>{S.shopTab=k;},S.shopTab===k));
 if(S.shopTab==='sell')[['equip','장비'],['use','소비'],['etc','기타']].forEach(([k,n],i)=>btn(x+380+i*90,y+38,84,28,n,()=>{S.sellTab=k;},S.sellTab===k));
 const tab=S.shopTab,key=tab==='buy'?'buy':S.sellTab,rows=tradeRows(tab),pages=Math.max(1,Math.ceil(rows.length/7)),page=S.tradePages[key]=clamp(S.tradePages[key]||0,0,pages-1);
 rows.slice(page*7,page*7+7).forEach((row,i)=>{const yy=y+78+i*43,it=ITEMS[iid(row.id)],price=tab==='buy'?it.price:salePrice(row,S.sellTab),locked=tab==='sell'&&itemLocked(S.sellTab,row);rr(x+14,yy,w-28,39,5,'#fff8ea','#c8b48a');drawIcon(row.id,x+20,yy+3,2);txtFit((S.sellTab==='equip'&&tab==='sell'?enName(row.id):it.name)+(row.n?' ×'+row.n:''),x+62,yy+17,360,14,'#3a2a10','800');txt(locked?'잠금 · 판매 불가':price>0?price+' 광닢 / 개':tab==='sell'&&it.starter?'레벨 10부터 판매 가능 · 1광닢':'판매 불가',x+62,yy+33,12,locked?'#a05b24':'#8a6a2a');hit(x+14,yy,430,39,null,itemTip(row.id));
 if(tab==='buy')btn(x+w-104,yy+6,86,27,'구매',()=>{buy(row.id);save();},false,S.coins<price);else{btn(x+w-190,yy+6,80,27,'1개 판매',()=>sellRow(row,S.sellTab,false),false,price<=0||locked);if(S.sellTab!=='equip')btn(x+w-104,yy+6,86,27,'전체 판매',()=>sellRow(row,S.sellTab,true),false,price<=0||locked);}});
 if(!rows.length)txt('목록이 비어 있습니다.',x+24,y+110,15,'#7a6a50');pageControls(x+210,y+390,420,page,pages,p=>{S.tradePages[key]=p;});txt(S.coins.toLocaleString()+' 광닢',x+20,y+410,15,'#6a4a10','left','800');txt('판매 불가 물품은 보관됩니다.',x+20,y+440,13,'#7a6a50');}
const _drawWin_comfort=drawWin;drawWin=function(){if(S.win==='inv')return drawPagedBag();if(S.win==='shop')return drawPagedShop();return _drawWin_comfort();};
// Explicit settlement registry; story arenas, memories and dungeons do not get shops.
const VILLAGE_SHOPS={town:'bart',burrow:null,salgu:'nono',gordin:'kron',inkgol:'scribe',c10irene:null,c11ern:null,p2c3city:'svend',p2c7city:null,p2c5hall:null,p3c1kanon:null,p3c4stair:null,p3c6camp:null,p3c8bay:null,kd_town:'kd_maru',hr_town:'hr_stall',as_town:'as_bead',nx_town:'nx_voice'};
for(const [map,id0] of Object.entries(VILLAGE_SHOPS)){const m=MAPS[map];if(!m)continue;let id=id0;if(!id){id='shop_'+map;let spot=null;const occupied=c=>(m.npcs||[]).some(n=>Math.abs(n.c-c)<3)||(m.portals||[]).some(n=>Math.abs(n.c-c)<3);for(let c=8;c<m.cols-3&&!spot;c++){if(occupied(c))continue;for(let r=m.rows-2;r>=3;r--)if(m.grid[r][c]==='#'&&m.grid[r-1][c]==='.'&&m.grid[r-2][c]==='.') {spot={c,r:r-1};break;}}if(!spot)throw Error('No shop floor: '+map);m.npcs.push({id,...spot});LOOK[id]={...LOOK.bart};NPCNAME[id]='잡화 상인';}
 m.shop={npc:id,c:map==='inkgol'?86:m.npcs.find(n=>n.id===id).c,name:m.name+' 잡화점'};}
function villageStock(){switch(M.id){case 'town':return cleared()?HUB_SHOP():SHOP;case 'salgu':return SHOP_SALGU;case 'gordin':return SHOP_GORDIN;case 'inkgol':return SHOP_INK;case 'kd_town':return KD_SHOP;case 'hr_town':return HR_SHOP();case 'as_town':return AS_SHOP();case 'nx_town':return ['hp5','hp6','mp4','ret1'];case 'p2c3city':case 'p2c7city':return ['hp2','hp3','mp2','mp3',G10.hook,G10.chain,G10.coat];default:return HUB_SHOP();}}
const _npcTalk_comfort=npcTalk;npcTalk=function(id){if(M.shop?.npc!==id||Math.abs(P.x-M.shop.c*TS)>48)return _npcTalk_comfort(id);const options=[{label:'구매 · 판매',fn:()=>{S.shopList=villageStock();S.shopTab='buy';S.tradePages={};S.win='shop';}}];if(!id.startsWith('shop_'))options.push({label:'대화 · 퀘스트',fn:()=>_npcTalk_comfort(id)});options.push({label:'그만두기',fn:()=>{}});talk(id,NPCNAME[id],['필요한 물건을 사거나, 가방의 물건을 팔 수 있어요.'],options);};
function openQuestGuide(id){
  S.qTab=qSt(id)?.st==='done'?'done':qActive(id)||trialOffer(id)?'on':'can';
  S.qCat='all';S.qGuide=id;S.qGuidePage=0;
  S.qPage=Math.max(0,Math.floor(questRows(S.qTab,S.qCat).indexOf(id)/4));S.win='quest';
}
drawQuestTracker=function(){const ids=Object.keys(QUESTS).filter(id=>qActive(id)||QUESTS[id].kind==='awaken'&&trialOffer(id));
  const priority=id=>id===S.qTrack?0:QUESTS[id].kind==='awaken'?1:2;
  ids.sort((a,b)=>priority(a)-priority(b));if(!ids.length)return;
  const closed=!!S.questTrackerCollapsed,w=closed?170:252,x=UW-w-8,y=46,h=closed?30:30+Math.min(3,ids.length)*48;
  rr(x,y,w,h,6,'rgba(12,16,30,0.82)','#5a6a8a');
  txt('퀘스트 ('+ids.length+')',x+10,y+20,13,'#ffd23a','left','800');
  rr(x+w-67,y+4,61,22,3,'#f6c25a','#8a5a1a');
  txt(closed?'펼치기':'접기',x+w-36.5,y+19,11,'#3a220a','center','700');
  hit(x+w-67,y+4,61,22,()=>{S.questTrackerCollapsed=!S.questTrackerCollapsed;save();});
  if(closed)return;
  ids.slice(0,3).forEach((id,i)=>{const yy=y+30+i*48;txtFit(QUESTS[id].name,x+10,yy+17,232,14,'#fff','700');txtFit(questGuidance(id)[0],x+10,yy+36,232,12,'#c8d4ec','500');hit(x,yy,252,48,()=>openQuestGuide(id));});};
const _worldLabels_shop=drawWorldLabels;drawWorldLabels=function(cam){_worldLabels_shop(cam);if(!M.shop)return;for(const n of visNPCs().filter(n=>n.id===M.shop.npc&&n.c===M.shop.c)){const x=(n.c*TS+8-cam.x)*2,y=((n.r+1)*TS-cam.y)*2;otxt('상점 · '+keyOf('up'),x,y-108,13,'#ffd76a','#161020','center','800');}};
// Older saves could finish chapter four without the quest counter being set.
const _updateTQ_q8repair=updateTQ;updateTQ=function(dt){_updateTQ_q8repair(dt);if(S.c4.done&&qActive('q8')){S.quests.q8.n=1;completeQuest('q8');}};
