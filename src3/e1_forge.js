/* ===== 장비 키우기 — 등급 올리기(노멀·익셉셔널·엘리트) · 빛 새김(+1~+15) · 주문서 =====
   빛 새김과 주문서는 1·2탄(src/p5m_enhance.js, src/p9ze_scrolls.js)의 확률·횟수를 그대로 쓰고, 오르는 값만 3탄 수치에 맞췄다.
   물건에 붙는 기록: en 새김 수, fc 연달아 실패한 수, scN 바른 횟수, scOk 성공한 횟수, sc {능력: 값} */
const KEEP=['en','fc','scN','scOk','sc'];
const keepWork=(a,b)=>{for(const k of KEEP)if(a[k]!=null)b[k]=a[k];return b;};
const worked=it=>!!(it.en||it.scN);
const canWork=it=>isEq(it)&&BASE[it.b].sl!=='charm';
const itN=it=>it.n+(it.en?' +'+it.en:'');
const isJewel=it=>['neck','ring'].includes(BASE[it.b].sl);
/* 등급: 0 노멀 · 1 익셉셔널 · 2 엘리트. 등급이 없는 장신구는 null */
const gradeOf=it=>BASE[it.b].n.length===TIER_LV.length?Math.floor(it.t/3):null;
/* 새김 한도와 주문서 값에 쓰는 등급. 장신구는 요구 레벨로 정한다 */
const workG=it=>{const g=gradeOf(it);return g!=null?g:it.rq<TIER_LV[3]?0:it.rq<TIER_LV[6]?1:2;};
/* --- 등급 올리기 --- */
function setTier(it,t){const B=BASE[it.b],il=Math.max(it.il,TIER_LV[t]),n=mkBase(it.b,t,il),sup=it.sup?1.12:1;
  /* 방어는 처음 굴린 만큼(90~110%)을 이어받는다 */
  if(it.df){const r=CL(it.df/(B.df*(4+1.5*baseT(it))),.9,1.1*sup);n.df=Math.round(B.df*(4+1.5*baseT(n))*r);}
  for(const k of ['lo','hi','em'])if(n[k])it[k]=n[k]*sup;if(n.df)it.df=Math.max(it.df,n.df);
  if(it.q==='normal'||it.q==='magic')it.n=it.n.replace(B.n[it.t],B.n[t]);
  it.t=t;it.il=il;if(it.st)it.st=n.st;it.rq=Math.max(it.rq,TIER_LV[t]);return it;}
const canGrade=(it,g)=>gradeOf(it)===g&&it.rw==null;
function gradeTxt(it){const a=Object.assign({},it),v=x=>x.lo?'공격력 '+Math.round(x.lo)+'–'+Math.round(x.hi)+' · 불심 '+Math.round(x.em):'방어 '+x.df+(x.em?' · 불심 +'+Math.round(x.em):'');setTier(a,it.t+3);
  return BASE[it.b].n[it.t]+' → <b>'+BASE[it.b].n[a.t]+'</b><br>'+v(it)+' → '+v(a)+'<br>요구 레벨 '+a.rq+' · 손힘 '+a.st+' · 옵션·새김·주문서·소켓은 그대로';}
/* --- 빛 새김 --- */
const EN_MAX=[5,10,15];const enCap=it=>EN_MAX[workG(it)];
const enMul=n=>{let m=0;for(let i=1;i<=n;i++)m+=i<=5?.03:i<=10?.04:.06;return m;};
const enM=it=>1+enMul(it.en||0);
/* 장신구는 바탕 수치가 없어 생기와 온기가 오른다 */
const enJewel=(it,n)=>{const v=enMul(n==null?it.en||0:n)*(20+1.2*it.rq);return {life:Math.round(v),mana:Math.round(v/2)};};
/* [성공, 그대로, 하락] */
const EN_P=[[95,5,0],[90,10,0],[85,15,0],[80,20,0],[75,25,0],[65,35,0],[60,30,10],[55,30,15],[50,30,20],[45,30,25],[40,30,30],[35,30,35],[30,30,40],[25,30,45],[20,30,50]];
const EN_MATN={whet:'새김 숫돌',shard:'빛 조각',bond:'보증서',glow:'새김 촉진제'};
const enCost=it=>{const n=it.en||0;return {gold:Math.max(10,Math.round(.3*Math.pow(it.rq,1.5)*Math.pow(n+1,1.3))*10),mat:Object.assign({whet:1+Math.floor(n/3)},n>=10?{shard:1}:{})};};
function enChance(it,o){const n=it.en||0;if((it.fc||0)>=2)return {s:100,k:0,d:0,sure:true};let [s,k,d]=EN_P[n];
  if(o.glow){const a=Math.min(10,95-s);s+=a;const t=Math.min(a,d);d-=t;k-=a-t;}if(o.bond&&n>=6||n===10){k+=d;d=0;}return {s,k:Math.max(0,k),d};}
const whetPrice=()=>60+12*S.lv;
/* 이번에 실제로 쓸 보조 재료 */
const enUse=it=>{const o=S.enOpt||{};return {bond:!!o.bond&&(it.en||0)>=6&&(it.en||0)!==10&&S.mat.bond>0&&(it.fc||0)<2,glow:!!o.glow&&S.mat.glow>0&&(it.fc||0)<2};};
function enhanceTry(it){const n=it.en||0;if(!canWork(it)||n>=enCap(it))return;const c=enCost(it),u=enUse(it);
  if(S.gold<c.gold){toast('단추가 모자라다');snd('no');return;}if(!need(c.mat)){toast('재료가 모자란다');snd('no');return;}
  const p=enChance(it,u),r=R()*100;S.gold-=c.gold;need(c.mat,1);if(u.bond)S.mat.bond--;if(u.glow)S.mat.glow--;
  if(r<p.s){it.en=n+1;it.fc=0;snd('unique');toast('빛이 새겨졌다! <b>'+esc(itN(it))+'</b>');}
  else{it.fc=(it.fc||0)+1;if(r>=p.s+p.k)it.en=n-1;snd('no');toast((it.en<n?'새김이 흐려졌다 (+'+it.en+')':'빛이 스며들지 않았다')+(it.fc>=2?' · 다음 새김은 꼭 된다':''));}
  worksDone();}
function worksDone(){G.dirty=true;calc();mercRefresh();refreshUI();saveNow();}
/* --- 주문서 --- */
/* 능력: [이름, 노멀 [100%,60%,30%], 익셉셔널, 엘리트] */
const SCS={atkF:['공격력',[.1,.3,.6],[.2,.5,1.1],[.5,1,2]],def0:['방어',[1,1,2],[1,2,4],[1,3,7]],life:['생기',[1,2,4],[1,3,8],[2,5,13]],str:['손힘',[.2,.5,1],[.3,.7,1.5],[.5,1,2]],dex:['손끝',[.2,.5,1],[.3,.7,1.5],[.5,1,2]],
 cdr:['재사용 감소',[.1,.2,.5]],allP:['피해 증폭',[.25,.5,1.2]],crit:['치명',[.1,.25,.6]],skD:['스킬 피해',[.3,.6,1.5]],manaReg:['온기 회복',[.5,1,2.5]]};
const RE_P=70,SCP=[100,60,30],SCC={100:'#8ab0e8',60:'#7ac86a',30:'#ff9a3a',re:'#d9b8ff'};
const SCID=Object.keys(SCS).flatMap(k=>SCP.map(p=>k+'_'+p));/* 주문서 이름표: 능력_확률. 're'는 되셈 주문서 */
const scOf=id=>{const [k,p]=id.split('_');return {k,p:+p};};
const scName=id=>id==='re'?'되셈 주문서':SCS[scOf(id).k][0]+' 주문서 '+scOf(id).p+'%';
const scCol=id=>SCC[id==='re'?'re':scOf(id).p];
const scMax=it=>it.q==='unique'||it.q==='set'||it.q==='rare'?20:10;
const scVal=(it,id)=>{const {k,p}=scOf(id),v=SCS[k];return v[Math.min(v.length-1,1+workG(it))][SCP.indexOf(p)];};
const scPrice=()=>200+60*S.lv;
const rollScroll=p=>R.pick(Object.keys(SCS))+'_'+p;
const giveScroll=(id,n)=>{S.scr[id]=(S.scr[id]||0)+(n||1);};
function scWhy(it,id){const n=it.scN||0;if(!canWork(it))return '바를 수 없는 물건이다';if(id==='re')return n>(it.scOk||0)?'':'타 버린 칸이 없다';return n<scMax(it)?'':'더 바를 칸이 없다';}
function scrollApply(it,id){if(!(S.scr[id]>0))return;const why=scWhy(it,id);if(why){toast(why);snd('no');return;}S.scr[id]--;if(!S.scr[id])delete S.scr[id];
  if(id==='re'){if(R()*100<RE_P){it.scN--;snd('rune');toast('타 버린 칸 하나가 돌아왔다');}else{snd('no');toast('되셈이 셈을 놓쳤다 · 장비는 그대로');}}
  else{const {k,p}=scOf(id),v=scVal(it,id);it.scN=(it.scN||0)+1;if(R()*100<p){it.sc=it.sc||{};it.sc[k]=Math.round(((it.sc[k]||0)+v)*100)/100;it.scOk=(it.scOk||0)+1;snd('unique');toast('주문서 성공 · '+modLine(k,v));}else{snd('no');toast('주문서가 타 버렸다 · 남은 칸 '+(scMax(it)-it.scN));}}
  worksDone();}
const scOwned=()=>['re',...SCID].filter(id=>S.scr[id]>0);
/* 떨어지는 길: [숫돌, 촉진제, 빛 조각, 보증서, 60% 주문서, 30% 주문서] */
const WDROP={0:[.012,.0006,0,0,.004,.0012],3:[.015,.001,0,0,.005,.0015],1:[.05,.01,.01,0,.02,.006],2:[.35,.08,.15,.02,.15,.05],4:[.6,.15,.4,.05,.25,.1],5:[1,.4,1,.25,.5,.3],box:[.01,0,0,0,.004,.001],chest:[.3,.08,.05,.01,.12,.04]};
function lootWork(x,y,lv,tb,mul){const w=WDROP[tb];if(!w)return;const hit=(i,m)=>R()<w[i]*(m||1)*mul;if(hit(0,lv<30?.5:1))dropAt(x,y,{mat:'whet',n:tb===5?2:1});if(hit(1))dropAt(x,y,{mat:'glow'});if(lv>=30&&hit(2))dropAt(x,y,{mat:'shard'});if(lv>=20&&hit(3))dropAt(x,y,{mat:'bond'});
  if(lv<10)return;if(hit(4))dropAt(x,y,{scr:rollScroll(60)});if(hit(5))dropAt(x,y,{scr:R()<.15?'re':rollScroll(30)});}
/* --- 예전 저장: 바탕이 7단계이던 때의 번호를 9단계 번호로 --- */
function gradeSave(o){const f=it=>{if(it&&BASE[it.b]&&BASE[it.b].n.length===TIER_LV.length&&OLD_T[it.t]!=null)it.t=OLD_T[it.t];};
  for(const k in o.eq||{})f(o.eq[k]);for(const e of o.bag||[])f(e&&e.it);for(const p of o.stash||[])for(const e of p||[])f(e&&e.it);for(const c in (o.merc||{}).eq||{})for(const k in o.merc.eq[c]||{})f(o.merc.eq[c][k]);for(const it of o.kilnHold||[])f(it);}
