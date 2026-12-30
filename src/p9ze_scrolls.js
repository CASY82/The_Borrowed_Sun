/* ===== 주문서 (능력 덧바르기) =====
   장비마다 바를 수 있는 횟수: 일반 10번, 전설·신화 20번. 성공·실패와 상관없이 한 번 바르면 한 칸을 쓴다.
   등급: 100%(조금) · 60%(보통) · 30%(크게). 능력 10가지 — 기본(공격력·방어·HP·힘·민첩) + 특수(재사용 감소·전체 피해·치명타·스킬 피해·광 회복).
   기본 능력은 바르는 장비의 레벨에 맞춰 오르고, 특수 능력은 고정값.
   장비에 「주문서 성공 / 총 횟수」가 이름과 설명에 붙는다.
   바르기: 인벤토리 「소비」 탭에서 주문서 클릭 → 지금 캐릭터가 착용한 장비 중 하나 선택. */
const SC_STATS=[
 ['atk','공격력',L=>[1+Math.floor(L/40),2+Math.floor(L/20),5+Math.floor(L/10)]],
 ['def','방어',L=>[1+Math.floor(L/30),3+Math.floor(L/15),6+Math.floor(L/8)]],
 ['hp','최대 HP',L=>[Math.round(10+L/2),Math.round(25+L),Math.round(60+L*2.5)]],
 ['str','힘',L=>[1,2+Math.floor(L/80),4+Math.floor(L/40)]],
 ['dex','민첩',L=>[1,2+Math.floor(L/80),4+Math.floor(L/40)]],
 ['cdr','재사용 감소',()=>[0.3,0.7,1.5],'%'],
 ['amp','전체 피해',()=>[0.5,1,2.5],'%'],
 ['critx','치명타',()=>[0.5,1,2.5],'%'],
 ['skdmg','스킬 피해',()=>[0.5,1.2,3],'%'],
 ['lightRegen','광 회복',()=>[0.05,0.12,0.3],'/초']];
const SC_GRADE=[[100,'100%',0,1500],[60,'60%',1,6000],[30,'30%',2,15000]];/* [확률, 이름, 값 칸, 값] */
const SC_COL={100:['#f4f8ff','#8ab0e8','#2a4a7a'],60:['#f4fff0','#7ac86a','#2a5a1a'],30:['#fff4e8','#ff9a3a','#7a3a08']};
const SC_IDS=[];
for(const [k,nm,vf,u] of SC_STATS)for(const [p,pn,vi,price] of SC_GRADE){const id='sc_'+k+'_'+p;SC_IDS.push(id);
  ITEMS[id]={name:nm+' 주문서 '+pn,type:'use',icon:'scroll',color:SC_COL[p],price,sell:Math.round(price/5),scroll:{k,p,vi},
    desc:'장비에 '+nm+'을(를) 덧바른다 · 성공 '+pn+(u?' · +'+vf(1)[vi]+u:' · 장비 레벨에 따라 오름')+' · 인벤토리 「소비」에서 클릭해 착용 장비에 바른다'};}
/* (상점 대화 선택지는 쓰지 않는다) */
Object.assign(ITEM_STAT_NAMES,{lightRegen:ITEM_STAT_NAMES.lightRegen||'광 회복',int:ITEM_STAT_NAMES.int||'지능',luk:ITEM_STAT_NAMES.luk||'운'});
/* 주문서 그림: 말린 종이 + 등급 색 봉랍 */
const _icon_sc=icon;icon=function(id){const it=ITEMS[id];if(!it||it.icon!=='scroll'||IC[id])return _icon_sc(id);const c=mkC(16,16),x=c.getContext('2d'),px=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w||1,h||1);};
  px('#8a6a3a',3,3,10,10);px('#f8ecd0',4,3,8,10);px('#e8d4a8',4,3,8,1);px('#c8a870',2,2,2,12);px('#c8a870',12,2,2,12);px('#a8885a',2,13,2,1);px('#a8885a',12,13,2,1);
  for(let i=0;i<3;i++)px('#b8a070',5,5+i*2,6,1);px(it.color[2],6,10,4,3);px(it.color[1],7,10,2,2);px('#ffffff',7,10,1,1);IC[id]=c;return c;};
/* 주문서는 소비 탭에 둔다 */
const scHave=id=>S.inv.use[id]||0,scUse=id=>{S.inv.use[id]-=1;if(S.inv.use[id]<=0)delete S.inv.use[id];};
/* ---------- 장비에 붙는 기록 ---------- */
const scMax=x=>{const it=ITEMS[iid(x)];return it&&(it.mythic||it.tide?.crown)?30:it&&it.legend?20:10;};
const scN=x=>x&&typeof x==='object'?x.scN||0:0,scOk=x=>x&&typeof x==='object'?x.scOk||0:0;
const _enStats_sc=enStats;enStats=function(x){const o=_enStats_sc(x);if(!x||typeof x!=='object'||!x.sc)return o;const r=Object.assign({},o);for(const k in x.sc)r[k]=Math.round(((r[k]||0)+x.sc[k])*100)/100;return r;};
const _enSet_sc=enSet;enSet=function(t,v){const old=enGet(t);if(old&&typeof old==='object'&&old.scN){v=typeof v==='string'?{id:v,en:0,fc:0}:v;if(old.tideScroll)v.tideScroll=old.tideScroll;v.sc=old.sc;v.scN=old.scN;v.scOk=old.scOk;}return _enSet_sc(t,v);};
const _enName_sc=enName;enName=function(x){const n=_enName_sc(x);return x&&typeof x==='object'&&x.scN?n+' ['+scOk(x)+'/'+scMax(x)+']':n;};
const _itemTip_sc=itemTip;itemTip=function(id0,extra=[]){const l=_itemTip_sc(id0,extra);const it=ITEMS[iid(id0)];if(!it||it.type!=='equip')return l;
  const line='주문서 성공 '+scOk(id0)+' / '+scMax(id0)+' (남은 '+(scMax(id0)-scN(id0))+'번)';const i=1+((l.itemCard&&l.itemCard.stats.length)||0);l.splice(i,0,line);if(l.itemCard)l.itemCard.stats.push(line);return l;};
/* ---------- 바르기 ---------- */
function scrollApply(t,sid){const x0=enGet(t),sc=ITEMS[sid]&&ITEMS[sid].scroll;if(!x0||!sc)return;if(scHave(sid)<=0){toast('주문서가 없다');return;}
  const max=scMax(x0);if(scN(x0)>=max){toast('더 바를 수 없다 ('+max+'번 모두 썼다)');return;}
  const it=ITEMS[iid(x0)],def=SC_STATS.find(s=>s[0]===sc.k),val=def[2](it.reqLv||1)[sc.vi];
  const x=typeof x0==='string'?{id:x0,en:0,fc:0}:Object.assign({},x0,{sc:Object.assign({},x0.sc||{})});scUse(sid);x.scN=(x.scN||0)+1;
  if(Math.random()*100<sc.p){x.sc=x.sc||{};x.sc[sc.k]=Math.round(((x.sc[sc.k]||0)+val)*100)/100;x.scOk=(x.scOk||0)+1;
    if(it.tide&&!it.tide.crown){
      const diff=def[2](ITEMS[it.tide.refID].reqLv)[sc.vi]-val;
      if(diff)x.tideScroll={...x.tideScroll,[sc.k]:(x.tideScroll?.[sc.k]||0)+diff};
    }burst(P.x+5,P.y+4,SC_COL[sc.p][1],24,100);toast('주문서 성공 · '+def[1]+' +'+val+(def[3]||'')+' ['+x.scOk+'/'+max+']',2.4);logMsg('주문서 성공 · '+it.name+' '+def[1]+' +'+val,'#a8e0ff');}
  else{toast('주문서가 타 버렸다 · 남은 '+(max-x.scN)+'번',2.4);}
  const old=enGet(t);if(old&&typeof old==='object'){if(old.r)x.r=old.r;if(old.ax){x.ax=old.ax;x.q=old.q;}for(const k of ['el','ek','rm','axv'])if(old[k])x[k]=old[k];}
  if(t.bag!=null)S.inv.equip[t.bag]=x;else{C[t.who].eq[t.slot]=x;calc(C[t.who]);}save();}
/* ---------- 바르는 곳: 인벤토리 「소비」에서 주문서를 클릭 → 지금 캐릭터가 착용한 장비 중 하나를 고른다 ---------- */
function openScrollPick(sid){S.scPick={sid};}
function drawScrollPick(){const pk=S.scPick;if(!pk)return;if(S.win!=='inv'||scHave(pk.sid)<=0){S.scPick=null;return;}
  const ch=A(),sc=ITEMS[pk.sid].scroll,def=SC_STATS.find(s=>s[0]===sc.k),slots=EQ_SLOTS.filter(([sl])=>ch.eq[sl]);
  const x=150,y=80,w=370,h=88+Math.max(1,slots.length)*54;panel(x,y,w,h,'주문서 바르기 · '+ch.name);btn(x+w-32,y+3,28,26,'×',()=>{S.scPick=null;});
  drawIcon(pk.sid,x+14,y+40,2);txtFit(ITEMS[pk.sid].name+' ×'+scHave(pk.sid),x+52,y+56,300,13,'#3a2a10','900');txt('착용 중인 장비를 고르자 · 성공 '+sc.p+'%',x+52,y+72,10,'#7a6a50','left','700');
  if(!slots.length)txt('착용한 장비가 없다',x+20,y+110,12,'#a89a80','left','600');
  slots.forEach(([sl,sn],i)=>{const e=ch.eq[sl],it=ITEMS[iid(e)],max=scMax(e),left=max-scN(e),val=def[2](it.reqLv||1)[sc.vi],cy=y+84+i*54,t={who:ch.id,slot:sl};
    rr(x+12,cy,w-24,48,6,left?'#fff8ea':'#efe6d6',left?'#c8b48a':'#b8a890');drawIcon(iid(e),x+18,cy+8,2);
    txtFit(enName(e),x+56,cy+20,200,12,'#3a2a10','800');txt(sn+' · 남은 '+left+'칸 · 성공 시 '+def[1]+' +'+val+(def[3]||''),x+56,cy+37,10,left?'#5a4a30':'#a8432a','left','600');
    btn(x+w-86,cy+12,70,26,left?'바르기':'칸 없음',()=>scrollApply(t,pk.sid),false,!left);});}
const _drawWin_sc=drawWin;drawWin=function(){_drawWin_sc();if(S.scPick)drawScrollPick();};
/* 인벤토리 소비 칸의 주문서를 클릭하면 바를 장비 고르기 */
const _usePotion_sc=usePotion;usePotion=function(id){if(ITEMS[id]&&ITEMS[id].scroll){if(S.win==='inv')openScrollPick(id);else toast('인벤토리 소비 탭에서 주문서를 클릭하자');return;}return _usePotion_sc(id);};
const _drawPagedBag_sc=drawPagedBag;drawPagedBag=function(){_drawPagedBag_sc();if(S.winTab!=='use'||!S.scPick)return;const x=540,y=48,list=bagRows('use'),page=(S.bagPages||{}).use||0;
  for(let i=0;i<BAG_PAGE_SIZE;i++){const row=list[page*BAG_PAGE_SIZE+i];if(row&&row.id===S.scPick.sid){const cx=x+20+i%6*48,cy=y+80+Math.floor(i/6)*48;u.save();u.strokeStyle='#ffd23a';u.lineWidth=2;u.strokeRect(cx+1,cy+1,42,42);u.restore();}}};
/* 예전 세이브: 기타에 있던 주문서를 소비로 옮긴다 */
const _updateTQ_sc=updateTQ;updateTQ=function(dt){_updateTQ_sc(dt);if(S.state==='play'&&S.inv&&S.inv.etc)for(const id of SC_IDS)if(S.inv.etc[id]){S.inv.use[id]=(S.inv.use[id]||0)+S.inv.etc[id];delete S.inv.etc[id];}};
/* 상점은 100% 주문서를 판다 */
const _tradeRows_sc=tradeRows;tradeRows=function(tab){const rows=_tradeRows_sc(tab);if(tab!=='buy'||S.win!=='shop')return rows;const have=new Set(rows.map(r=>r.id));for(const id of SC_IDS)if(ITEMS[id].scroll.p===100&&!have.has(id))rows.push({id});return rows;};
/* 드롭: Lv10 이상 몬스터 60% 0.4% · 30% 0.12% (짙은 녹틸 5배) · 보스는 60% 50% · 30% 30% */
const _harvest_sc=harvest;harvest=function(e,full){const was=e.gone,boss=!!(e.boss||e.fboss||e.rboss||(e.gb&&e.gb.ch));_harvest_sc(e,full);if(was||e.noReward||!e.d||(e.d.lv||0)<10)return;
  const mul=/_e$/.test(e.d.id||'')?5:1,pick=p=>{const l=SC_IDS.filter(id=>ITEMS[id].scroll.p===p);return l[Math.floor(Math.random()*l.length)];};
  const give=id=>{addItem(id,1);floats.push({x:e.x+e.w/2,y:e.y-26,t:ITEMS[id].name,life:1.3,col:SC_COL[ITEMS[id].scroll.p][1]});};
  if(boss){if(Math.random()<0.5)give(pick(60));if(Math.random()<0.3)give(pick(30));return;}
  if(Math.random()<0.004*mul)give(pick(60));if(Math.random()<0.0012*mul)give(pick(30));};
