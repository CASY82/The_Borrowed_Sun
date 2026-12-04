/* ===== 주문서 (능력 덧바르기) =====
   장비마다 바를 수 있는 횟수: 일반 10번, 전설·신화 20번. 성공·실패와 상관없이 한 번 바르면 한 칸을 쓴다.
   등급: 100%(조금) · 60%(보통) · 30%(크게). 능력 10가지 — 기본(공격력·방어·HP·힘·민첩) + 특수(재사용 감소·피해 증폭·치명타·스킬 피해·광 회복).
   기본 능력은 바르는 장비의 레벨에 맞춰 오르고, 특수 능력은 고정값.
   장비에 「주문서 성공 / 총 횟수」가 이름과 설명에 붙는다. */
const SC_STATS=[
 ['atk','공격력',L=>[1+Math.floor(L/40),2+Math.floor(L/20),5+Math.floor(L/10)]],
 ['def','방어',L=>[1+Math.floor(L/30),3+Math.floor(L/15),6+Math.floor(L/8)]],
 ['hp','최대 HP',L=>[Math.round(10+L/2),Math.round(25+L),Math.round(60+L*2.5)]],
 ['str','힘',L=>[1,2+Math.floor(L/80),4+Math.floor(L/40)]],
 ['dex','민첩',L=>[1,2+Math.floor(L/80),4+Math.floor(L/40)]],
 ['cdr','재사용 감소',()=>[0.3,0.7,1.5],'%'],
 ['amp','피해 증폭',()=>[0.5,1,2.5],'%'],
 ['critx','치명타',()=>[0.5,1,2.5],'%'],
 ['skdmg','스킬 피해',()=>[0.5,1.2,3],'%'],
 ['lightRegen','광 회복',()=>[0.05,0.12,0.3],'/초']];
const SC_GRADE=[[100,'100%',0,1500],[60,'60%',1,6000],[30,'30%',2,15000]];/* [확률, 이름, 값 칸, 값] */
const SC_COL={100:['#f4f8ff','#8ab0e8','#2a4a7a'],60:['#f4fff0','#7ac86a','#2a5a1a'],30:['#fff4e8','#ff9a3a','#7a3a08']};
const SC_IDS=[];
for(const [k,nm,vf,u] of SC_STATS)for(const [p,pn,vi,price] of SC_GRADE){const id='sc_'+k+'_'+p;SC_IDS.push(id);
  ITEMS[id]={name:nm+' 주문서 '+pn,type:'etc',icon:'scroll',color:SC_COL[p],price,sell:Math.round(price/5),scroll:{k,p,vi},
    desc:'장비에 '+nm+'을(를) 덧바른다 · 성공 '+pn+(u?' · +'+vf(1)[vi]+u:' · 장비 레벨에 따라 오름')+' · 상점 주인에게 「주문서 바르기」'};}
Object.assign(ITEM_STAT_NAMES,{lightRegen:ITEM_STAT_NAMES.lightRegen||'광 회복'});
/* 주문서 그림: 말린 종이 + 등급 색 봉랍 */
const _icon_sc=icon;icon=function(id){const it=ITEMS[id];if(!it||it.icon!=='scroll'||IC[id])return _icon_sc(id);const c=mkC(16,16),x=c.getContext('2d'),px=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w||1,h||1);};
  px('#8a6a3a',3,3,10,10);px('#f8ecd0',4,3,8,10);px('#e8d4a8',4,3,8,1);px('#c8a870',2,2,2,12);px('#c8a870',12,2,2,12);px('#a8885a',2,13,2,1);px('#a8885a',12,13,2,1);
  for(let i=0;i<3;i++)px('#b8a070',5,5+i*2,6,1);px(it.color[2],6,10,4,3);px(it.color[1],7,10,2,2);px('#ffffff',7,10,1,1);IC[id]=c;return c;};
/* ---------- 장비에 붙는 기록 ---------- */
const scMax=x=>{const it=ITEMS[iid(x)];return it&&(it.legend||it.mythic)?20:10;};
const scN=x=>x&&typeof x==='object'?x.scN||0:0,scOk=x=>x&&typeof x==='object'?x.scOk||0:0;
const _enStats_sc=enStats;enStats=function(x){const o=_enStats_sc(x);if(!x||typeof x!=='object'||!x.sc)return o;const r=Object.assign({},o);for(const k in x.sc)r[k]=Math.round(((r[k]||0)+x.sc[k])*100)/100;return r;};
const _enSet_sc=enSet;enSet=function(t,v){const old=enGet(t);if(old&&typeof old==='object'&&old.scN){v=typeof v==='string'?{id:v,en:0,fc:0}:v;v.sc=old.sc;v.scN=old.scN;v.scOk=old.scOk;}return _enSet_sc(t,v);};
const _enName_sc=enName;enName=function(x){const n=_enName_sc(x);return x&&typeof x==='object'&&x.scN?n+' ['+scOk(x)+'/'+scMax(x)+']':n;};
const _itemTip_sc=itemTip;itemTip=function(id0,extra=[]){const l=_itemTip_sc(id0,extra);const it=ITEMS[iid(id0)];if(!it||it.type!=='equip')return l;
  const line='주문서 성공 '+scOk(id0)+' / '+scMax(id0)+' (남은 '+(scMax(id0)-scN(id0))+'번)';const i=1+((l.itemCard&&l.itemCard.stats.length)||0);l.splice(i,0,line);if(l.itemCard)l.itemCard.stats.push(line);return l;};
/* ---------- 바르기 ---------- */
function scrollApply(t,sid){const x0=enGet(t),sc=ITEMS[sid]&&ITEMS[sid].scroll;if(!x0||!sc)return;if(etcN(sid)<=0){toast('주문서가 없다');return;}
  const max=scMax(x0);if(scN(x0)>=max){toast('더 바를 수 없다 ('+max+'번 모두 썼다)');return;}
  const it=ITEMS[iid(x0)],def=SC_STATS.find(s=>s[0]===sc.k),val=def[2](it.reqLv||1)[sc.vi];
  const x=typeof x0==='string'?{id:x0,en:0,fc:0}:Object.assign({},x0,{sc:Object.assign({},x0.sc||{})});etcUse(sid,1);x.scN=(x.scN||0)+1;
  if(Math.random()*100<sc.p){x.sc=x.sc||{};x.sc[sc.k]=Math.round(((x.sc[sc.k]||0)+val)*100)/100;x.scOk=(x.scOk||0)+1;burst(P.x+5,P.y+4,SC_COL[sc.p][1],24,100);toast('주문서 성공 · '+def[1]+' +'+val+(def[3]||'')+' ['+x.scOk+'/'+max+']',2.4);logMsg('주문서 성공 · '+it.name+' '+def[1]+' +'+val,'#a8e0ff');}
  else{toast('주문서가 타 버렸다 · 남은 '+(max-x.scN)+'번',2.4);}
  const old=enGet(t);if(old&&typeof old==='object'){if(old.r)x.r=old.r;if(old.ax){x.ax=old.ax;x.q=old.q;}}
  if(t.bag!=null)S.inv.equip[t.bag]=x;else{C[t.who].eq[t.slot]=x;calc(C[t.who]);}save();}
function openScroll(){S.enSel=S.enSel||0;S.scPage=0;S.win='scroll';}
function drawScrollWin(){const x=100,y=36,w=560,h=448;panel(x,y,w,h,'주문서 바르기');const T=enTargets();if(S.enSel>=T.length)S.enSel=0;
  txt('장비',x+16,y+52,13,'#3a2a10','left','900');
  const per=9,top=Math.max(0,Math.min((S.enSel||0)-4,T.length-per));
  for(let i=0;i<per&&top+i<T.length;i++){const t=T[top+i],e=enGet(t),cy=y+60+i*38,on=top+i===S.enSel;rr(x+12,cy,262,34,5,on?'#fff0b8':'#fff8ea',on?'#ffd23a':'#c8b48a');drawIcon(iid(e),x+16,cy+1,2);
    txtFit(enName(e),x+54,cy+15,214,12,'#3a2a10','800');txt((t.bag!=null?'가방':'착용 · '+C[t.who].name)+' · 주문서 '+scOk(e)+'/'+scMax(e),x+54,cy+29,10,'#8a6a2a','left','600');hit(x+12,cy,262,34,()=>{S.enSel=top+i;});}
  if(T.length>per){btn(x+16,y+h-40,60,22,'▲',()=>{S.enSel=Math.max(0,S.enSel-1);});btn(x+82,y+h-40,60,22,'▼',()=>{S.enSel=Math.min(T.length-1,S.enSel+1);});}
  const dx=x+290,t=T[S.enSel];if(!t){txt('바를 장비가 없다',dx+10,y+80,12,'#a89a80','left','500');return;}
  const e=enGet(t),it=ITEMS[iid(e)],max=scMax(e),left=max-scN(e);drawIcon(iid(e),dx+6,y+48,3);txtFit(enName(e),dx+64,y+66,190,15,'#3a2a10','900');
  txt('주문서 성공 '+scOk(e)+' / '+max+' · 남은 '+left+'번',dx+64,y+84,11,left?'#3a6a8a':'#a8432a','left','800');
  const add=e&&typeof e==='object'&&e.sc?Object.entries(e.sc).map(([k,v])=>(SC_STATS.find(s=>s[0]===k)||[k,k])[1]+' +'+v).join(' · '):'';
  txtFit(add?'덧바른 능력: '+add:'아직 덧바른 능력이 없다',dx+8,y+110,250,11,'#5a4a30','700');
  const own=SC_IDS.filter(id=>etcN(id)>0),pp=6,pages=Math.max(1,Math.ceil(own.length/pp));S.scPage=Math.min(S.scPage||0,pages-1);
  txt('가진 주문서',dx+8,y+134,12,'#3a2a10','left','900');
  if(!own.length)txt('주문서가 없다 · 상점에서 100% 주문서를 판다',dx+8,y+156,11,'#a89a80','left','600');
  own.slice(S.scPage*pp,S.scPage*pp+pp).forEach((id,i)=>{const sc=ITEMS[id].scroll,def=SC_STATS.find(s=>s[0]===sc.k),val=def[2](it.reqLv||1)[sc.vi],cy=y+142+i*40;
    rr(dx+4,cy,256,36,5,'#fff8ea','#c8b48a');drawIcon(id,dx+8,cy+2,2);txtFit(ITEMS[id].name+' ×'+etcN(id),dx+44,cy+15,150,12,'#3a2a10','800');txt('성공 시 '+def[1]+' +'+val+(def[3]||''),dx+44,cy+30,10,'#6a5a40','left','600');
    btn(dx+196,cy+6,58,24,'바르기',()=>scrollApply(t,id),false,!left);});
  if(pages>1){btn(dx+8,y+h-62,60,22,'◀',()=>{S.scPage=Math.max(0,S.scPage-1);});txt((S.scPage+1)+' / '+pages,dx+132,y+h-46,11,'#5a4a30','center','800');btn(dx+196,y+h-62,60,22,'▶',()=>{S.scPage=Math.min(pages-1,S.scPage+1);});}
  txt('바를 때마다 한 칸 · 일반 10칸, 전설·신화 20칸',dx+8,y+h-20,10,'#8a7a62','left','600');}
const _drawWin_sc=drawWin;drawWin=function(){_drawWin_sc();if(S.win==='scroll')drawScrollWin();};
/* 상점·대장장이: 「빛 새기기」 옆에 「주문서 바르기」 */
const _talk_sc=talk;talk=function(npc,who,lines,choices,after){
  /* 상점 주인(사고팔기)·대장장이(빛 새기기) 대화에 붙인다. 상점은 안쪽 래퍼가 빛 새기기를 나중에 넣으므로 마지막(그만두기) 앞에 넣는다 */
  if(choices&&choices.some(c=>c.label==='빛 새기기'||/사고팔기|상점/.test(c.label))&&!choices.some(c=>c.label==='주문서 바르기')){const j=choices.findIndex(c=>c.label==='빛 새기기'),i=j>=0?j+1:choices.length-1;choices=choices.slice(0,i).concat([{label:'주문서 바르기',fn:openScroll}],choices.slice(i));}
  return _talk_sc(npc,who,lines,choices,after);};
/* 상점은 100% 주문서를 판다 */
const _tradeRows_sc=tradeRows;tradeRows=function(tab){const rows=_tradeRows_sc(tab);if(tab!=='buy'||S.win!=='shop')return rows;const have=new Set(rows.map(r=>r.id));for(const id of SC_IDS)if(ITEMS[id].scroll.p===100&&!have.has(id))rows.push({id});return rows;};
/* 드롭: Lv10 이상 몬스터 60% 0.4% · 30% 0.12% (짙은 녹틸 5배) · 보스는 60% 50% · 30% 30% */
const _harvest_sc=harvest;harvest=function(e,full){const was=e.gone,boss=!!(e.boss||e.fboss||e.rboss||(e.gb&&e.gb.ch));_harvest_sc(e,full);if(was||e.noReward||!e.d||(e.d.lv||0)<10)return;
  const mul=/_e$/.test(e.d.id||'')?5:1,pick=p=>{const l=SC_IDS.filter(id=>ITEMS[id].scroll.p===p);return l[Math.floor(Math.random()*l.length)];};
  const give=id=>{addItem(id,1);floats.push({x:e.x+e.w/2,y:e.y-26,t:ITEMS[id].name,life:1.3,col:SC_COL[ITEMS[id].scroll.p][1]});};
  if(boss){if(Math.random()<0.5)give(pick(60));if(Math.random()<0.3)give(pick(30));return;}
  if(Math.random()<0.004*mul)give(pick(60));if(Math.random()<0.0012*mul)give(pick(30));};
