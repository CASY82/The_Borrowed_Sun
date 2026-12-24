/* ===== 장비 강화 「빛 새김」 +1~+15 (기획서 7장) — 파괴 없음, +6부터 하락, +5·+10 안전선, 2연속 실패 뒤 확정 ===== */
function iid(x){return typeof x==='string'?x:x&&x.id;}
function ien(x){return typeof x==='string'?0:(x&&x.en)||0;}
function ifc(x){return typeof x==='string'?0:(x&&x.fc)||0;}
function enMul(en){let m=0;for(let i=1;i<=en;i++)m+=i<=5?0.03:i<=10?0.04:0.06;return m;}
function enName(x){const it=ITEMS[iid(x)];return it?it.name+(ien(x)?' +'+ien(x):''):'';}
function enStats(x){const it=ITEMS[iid(x)];if(!it||!it.stats)return {};const en=ien(x);if(!en)return it.stats;const m=enMul(en),lv=it.reqLv||1,o={};
  for(const k in it.stats){const v=it.stats[k];if(k==='speed')o[k]=v;else if(k==='atk'&&it.slot==='weapon')o[k]=Math.round(v*(1+m)+en*Math.ceil(lv/20));else o[k]=Math.round(v*(1+m)*10)/10;}return o;}
const EN_P=[[95,5,0],[90,10,0],[85,15,0],[80,20,0],[75,25,0],[65,35,0],[60,30,10],[55,30,15],[50,30,20],[45,30,25],[40,30,30],[35,30,35],[30,30,40],[25,30,45],[20,30,50]];
function enCap(x){const lv=(ITEMS[iid(x)]||{}).reqLv||1;return lv<30?5:lv<70?10:15;}
function enCost(x){const n=ien(x),lv=(ITEMS[iid(x)]||{}).reqLv||1;return {coin:Math.round(10*Math.pow(lv,1.5)*Math.pow(n+1,1.3)/100)*100||100,whet:1+Math.floor(n/3),shard:n>=10?1:0};}
function enChance(x,opt){const n=ien(x);if(ifc(x)>=2)return {s:100,k:0,d:0,sure:true};let [s,k,d]=EN_P[n];if(opt&&opt.glow){const add=Math.min(10,95-s);s+=add;if(d>0){const t=Math.min(add,d);d-=t;k-=add-t;}else k-=add;}
  if(opt&&opt.bond&&n>=6){k+=d;d=0;}if(n===10){k+=d;d=0;}return {s,k:Math.max(0,k),d,sure:false};}
/* 강화 대상: 착용 중인 장비 먼저, 다음 가방 */
function enTargets(){const out=[];for(const id of ['seon','bran'])for(const [sl] of EQ_SLOTS)if(C[id].eq[sl])out.push({who:id,slot:sl});S.inv.equip.forEach((x,i)=>out.push({bag:i}));return out;}
function enGet(t){return t.bag!=null?S.inv.equip[t.bag]:C[t.who].eq[t.slot];}
function enSet(t,v){if(t.bag!=null)S.inv.equip[t.bag]=v;else{C[t.who].eq[t.slot]=v;calc(C[t.who]);}}
/* 강화 재료는 소비 탭에 있다(예전 세이브는 기타 탭일 수도 있어 둘 다 센다) */
function etcN(id){return (S.inv.use[id]||0)+(S.inv.etc[id]||0);}
function etcUse(id,n){for(const bag of [S.inv.use,S.inv.etc]){if(n<=0)break;const t=Math.min(n,bag[id]||0);if(!t)continue;bag[id]-=t;n-=t;if(bag[id]<=0)delete bag[id];}}
function enhanceTry(t){const x=enGet(t);if(!x)return;const n=ien(x);if(n>=enCap(x)){toast('이 장비는 +'+enCap(x)+'까지 새길 수 있다');return;}
  const c=enCost(x),useB=S.enOpt.bond&&n>=6&&etcN('bond')>0,useG=S.enOpt.glow&&etcN('glow')>0;
  if(S.coins<c.coin){toast('광닢이 모자라다 ('+c.coin.toLocaleString()+')');return;}if(etcN('whet')<c.whet){toast('새김 숫돌이 모자라다 ('+c.whet+'개 필요)');return;}if(etcN('shard')<c.shard){toast('빛 조각이 모자라다');return;}
  S.coins-=c.coin;etcUse('whet',c.whet);if(c.shard)etcUse('shard',c.shard);if(useB)etcUse('bond',1);if(useG)etcUse('glow',1);
  const p=enChance(x,{bond:useB,glow:useG}),r=Math.random()*100,o={id:iid(x),en:n,fc:ifc(x)};
  if(r<p.s){o.en=n+1;o.fc=0;burst(P.x+5,P.y+4,'#ffe7a8',30,110);toast('빛이 새겨졌다! '+ITEMS[o.id].name+' +'+o.en,2.6);logMsg('빛 새김 성공 · +'+o.en,'#ffe08a');}
  else if(r<p.s+p.k){o.fc++;toast('빛이 스며들지 않았다'+(o.fc>=2?' · 다음 새김은 빛 모음으로 확정':''),2.6);}
  else{o.en=n-1;o.fc++;toast('새김이 흐려졌다 (+'+o.en+')'+(o.fc>=2?' · 다음 새김 확정':''),2.6);}
  enSet(t,o.en||o.fc?o:o.id);save();}
function openEnhance(){S.enOpt=S.enOpt||{bond:false,glow:false};S.enSel=0;S.win='enhance';}
/* 긴 장비 이름: 글자를 줄여 보고, 그래도 길면 이름만 줄이고 새김 수치(+N)·주문서 수는 남긴다 */
function enNameFit(e,x,y,mw,size,min,weight){const nm=enName(e);u.font=weight+' '+size+'px '+F;while(size>min&&u.measureText(nm).width>mw){size--;u.font=weight+' '+size+'px '+F;}
  if(!(u.measureText(nm).width>mw)){txt(nm,x,y,size,'#3a2a10','left',weight);return;}
  const m=nm.match(/^(.*?)((?: \+\d+)?(?: \[[^\]]*\])?)$/),tail=m[2];let h=m[1];while(h&&u.measureText(h+'…'+tail).width>mw)h=h.slice(0,-1);txt(h+'…'+tail,x,y,size,'#3a2a10','left',weight);}
/* 오른쪽 제목은 두 줄까지 */
function enTitle(e,x,y,mw){const nm=enName(e);u.font='900 15px '+F;if(!(u.measureText(nm).width>mw)){txt(nm,x,y,15,'#3a2a10','left','900');return;}
  const ws=nm.split(' ');let a='',i=0;u.font='900 14px '+F;for(;i<ws.length;i++){const t=a?a+' '+ws[i]:ws[i];if(a&&u.measureText(t).width>mw)break;a=t;}
  txtFit(a,x,y-9,mw,14,'#3a2a10','900');if(i<ws.length)txtFit(ws.slice(i).join(' '),x,y+7,mw,14,'#3a2a10','900');}
function drawEnhanceWin(){const x=100,y=36,w=560,h=448;panel(x,y,w,h,'빛 새김');const T=enTargets();if(S.enSel>=T.length)S.enSel=0;
  txt('장비',x+16,y+52,13,'#3a2a10','left','900');
  const per=9,top=Math.max(0,Math.min((S.enSel||0)-4,T.length-per));
  for(let i=0;i<per&&top+i<T.length;i++){const t=T[top+i],e=enGet(t),cy=y+60+i*38,on=top+i===S.enSel;rr(x+12,cy,262,34,5,on?'#fff0b8':'#fff8ea',on?'#ffd23a':'#c8b48a');drawIcon(iid(e),x+16,cy+1,2);
    enNameFit(e,x+54,cy+15,214,12,10,'800');txt(t.bag!=null?'가방':'착용 · '+C[t.who].name,x+54,cy+29,10,'#8a6a2a','left','600');hit(x+12,cy,262,34,()=>{S.enSel=top+i;});}
  if(T.length>per){btn(x+16,y+h-40,60,22,'▲',()=>{S.enSel=Math.max(0,S.enSel-1);});btn(x+82,y+h-40,60,22,'▼',()=>{S.enSel=Math.min(T.length-1,S.enSel+1);});}
  const dx=x+290,t=T[S.enSel];if(!t){txt('새길 장비가 없다',dx+10,y+80,12,'#a89a80','left','500');return;}
  const e=enGet(t),it=ITEMS[iid(e)],n=ien(e),cap=enCap(e);drawIcon(iid(e),dx+6,y+48,3);enTitle(e,dx+64,y+66,196);txt('최대 +'+cap+(it.reqLv?' · 착용 Lv'+it.reqLv:''),dx+64,y+88,11,'#7a6a50','left','700');
  let ly=y+114;const L=(t2,col,b)=>{txt(t2,dx+8,ly,12,col||'#3a2a10','left',b||'700');ly+=19;};
  const cur=enStats(e),nx=n<cap?enStats(typeof e==='object'?Object.assign({},e,{en:n+1}):{id:iid(e),en:n+1}):null,NM={atk:'공격력',def:'방어',hp:'최대 HP',str:'힘',dex:'민첩',light:'광',health:'체력',speed:'이동 속도'};
  const PCT={cdr:1,amp:1,critx:1,skdmg:1,dropP:1,coinP:1},fv=(k,v)=>(v==null?0:Math.round(v*100)/100)+(PCT[k]?'%':'');
  for(const k in cur)L((NM[k]||ITEM_STAT_NAMES[k]||k)+' '+fv(k,cur[k])+(nx?'  →  '+fv(k,nx[k]):''),nx&&nx[k]!==cur[k]?'#3a6a8a':'#3a2a10');
  if(n>=cap){L('최고 단계에 닿았다','#5a7a3a','800');btn(dx+8,y+h-52,246,22,'새김 숫돌 1개 사기 (300 광닢)',()=>buy('whet'),false,S.coins<300);return;}
  const p=enChance(e,{bond:S.enOpt.bond&&etcN('bond')>0,glow:S.enOpt.glow&&etcN('glow')>0}),c=enCost(e);ly+=4;
  if(p.sure)L('빛 모음 · 다음 새김 확정 성공','#a86a10','900');
  L('성공 '+p.s+'%   유지 '+p.k+'%   하락 '+p.d+'%',p.d?'#a8432a':'#5a7a3a','800');
  L('광닢 '+c.coin.toLocaleString()+' (보유 '+S.coins.toLocaleString()+')',S.coins>=c.coin?'#3a2a10':'#a8432a');
  L('새김 숫돌 '+c.whet+' (보유 '+etcN('whet')+')',etcN('whet')>=c.whet?'#3a2a10':'#a8432a');
  if(c.shard)L('빛 조각 '+c.shard+' (보유 '+etcN('shard')+')',etcN('shard')>=c.shard?'#3a2a10':'#a8432a');
  ly+=4;btn(dx+8,ly,120,24,'보증서 '+(S.enOpt.bond?'사용':'안 씀')+' ('+etcN('bond')+')',()=>{S.enOpt.bond=!S.enOpt.bond;},S.enOpt.bond,n<6||!etcN('bond'));
  btn(dx+134,ly,120,24,'촉진제 '+(S.enOpt.glow?'사용':'안 씀')+' ('+etcN('glow')+')',()=>{S.enOpt.glow=!S.enOpt.glow;},S.enOpt.glow,!etcN('glow'));ly+=34;
  btn(dx+8,ly,246,30,'새기기',()=>enhanceTry(t),false,S.coins<c.coin||etcN('whet')<c.whet||etcN('shard')<c.shard);
  btn(dx+8,y+h-52,246,22,'새김 숫돌 1개 사기 (300 광닢)',()=>buy('whet'),false,S.coins<300);
  txt('+5·+10에 닿으면 그 아래로 내려가지 않는다 · 파괴 없음',dx+8,y+h-20,10,'#8a7a62','left','600');}
const _drawWin_en=drawWin;drawWin=function(){_drawWin_en();if(S.win==='enhance')drawEnhanceWin();};
/* 상점 NPC 대화에 「빛 새기기」 선택지 · 상점에서 새김 숫돌 판매 */
const _talk_en=talk;talk=function(npc,who,lines,choices,after){if(choices&&choices.some(c=>/사고팔기|상점|구매|판매|가게|물건 보기/.test(c.label))&&!choices.some(c=>c.label==='빛 새기기')){const i=choices.length-1;choices=choices.slice(0,i).concat([{label:'빛 새기기',fn:openEnhance}],choices.slice(i));}return _talk_en(npc,who,lines,choices,after);};
ITEMS.whet.price=300;
/* 몹이 숫돌을 떨어뜨린다: Lv30 이상 1.5%, 그 아래 0.6% */
const _harvest_en=harvest;harvest=function(e,full){const was=e.gone;_harvest_en(e,full);if(was||e.noReward||!e.d)return;const lv=e.d.lv||1;if(Math.random()<(lv>=30?0.015:0.006)){addItem('whet',1);floats.push({x:e.x+e.w/2,y:e.y-20,t:'새김 숫돌',life:1,col:'#c8d8e8'});}};

/* 강화 소비재(새김 숫돌·빛 조각·보증서·새김 촉진제)는 소비 탭으로 */
const EN_MATS=['whet','shard','bond','glow'];for(const id of EN_MATS)if(ITEMS[id]){ITEMS[id].type='use';ITEMS[id].desc=(ITEMS[id].desc||'')+' · 상점 주인의 「빛 새기기」에서 쓴다';}
const _usePotion_en=usePotion;usePotion=function(id){if(EN_MATS.includes(id)){toast('상점 주인에게 말을 걸어 「빛 새기기」에서 쓰자');return;}return _usePotion_en(id);};
const _updateTQ_enm=updateTQ;updateTQ=function(dt){_updateTQ_enm(dt);if(S.state==='play'&&S.inv&&S.inv.etc)for(const id of EN_MATS)if(S.inv.etc[id]){S.inv.use[id]=(S.inv.use[id]||0)+S.inv.etc[id];delete S.inv.etc[id];}};
