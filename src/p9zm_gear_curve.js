/* ===== 장비 능력치 곡선 다시 맞추기 =====
   문제: 단계별 장비 능력치가 (1+0.28×단계)로 직선이라, Lv55 이후에는 10레벨에 +4~5%밖에 오르지 않았다.
   그런데 떨어지는 장비는 ±15%로 굴려져서, Lv65 장비가 Lv55 장비보다 약하게 나오는 일이 잦았다.
   · 단계 장비: 단계마다 +8% (Lv22~47 구간은 지금과 거의 같고, Lv55 단계에서 +12% 한 번 뛴다)
   · 굴림 폭: ±15% → -2%~+5% 로 좁혔다가, 사용자 요청으로 다시 -12%~+15% (p5y_rolls) — 옛 저장을 옮길 때는 좁은 폭을 쓴다
   · 전설·신화·전용·이벤트 장비도 같은 레벨의 단계 장비가 오른 비율만큼 함께 올린다
   · %·확률·레벨 능력치(재사용 감소, 피해 증폭, 치명, 스킬 피해, 스킬 레벨, 이동 속도 등)는 그대로
   · 이미 가진(굴려진) 장비도 불러올 때 새 곡선·새 굴림 폭으로 옮긴다 */
const GC_FLAT=new Set(['speed','awlv','sklv','critx','skdmg','amp','cdr','dropP','coinP','lightRegen','light','health']);
const GC_OLD={};for(const [id,it] of Object.entries(ITEMS))if(it&&it.type==='equip'&&it.stats)GC_OLD[id]={...it.stats};
/* 갈고리 단계 공격력으로 옛 곡선과 새 곡선을 만든다 (레벨 → 공격력) */
const GC_PTS=(()=>{const pts=[];let prev=null;for(let T=6;T<=40;T++){const it=ITEMS['hookt'+T];if(!it)continue;const old=it.stats.atk,lv=it.reqLv;
   let nw;if(T<=14)nw=ITEMS.hookt6.stats.atk*Math.pow(1.08,T-6);else nw=prev.nw*(T===15?1.12:1.08);pts.push({lv,old,nw,f:nw/old});prev={nw};}return pts;})();
function gcFactor(L){const P=GC_PTS;if(!P.length||L<P[0].lv)return 1;if(L>=P[P.length-1].lv)return P[P.length-1].f;
  for(let i=1;i<P.length;i++)if(L<P[i].lv){const a=P[i-1],b=P[i],t=(L-a.lv)/(b.lv-a.lv);return a.f+(b.f-a.f)*t;}return 1;}
const gcRound=(v,f)=>Math.abs(v)>=1?Math.max(1,Math.round(v*f)):Math.round(v*f*100)/100;
for(const [id,it] of Object.entries(ITEMS)){if(!GC_OLD[id])continue;const L=it.reqLv||0,f=gcFactor(L);if(Math.abs(f-1)<0.005)continue;
  for(const k in it.stats){const v=it.stats[k];if(GC_FLAT.has(k)||typeof v!=='number'||!v)continue;it.stats[k]=gcRound(v,f);}}
/* 같은 단계 안에서 한 단계 위가 아래보다 낮아지지 않았는지 (부위별) */
GameArt.gearCurve={factor:gcFactor,points:GC_PTS};

/* 이미 굴려진 장비 옮기기: 옛 기본값 대비 굴림 비율(0.85~1.15)을 새 폭(0.98~1.05)으로 옮겨 새 기본값에 곱한다 */
function gcMigrateInst(x){if(!x||typeof x!=='object'||typeof x.id!=='string'||!x.r||x.gc>=1)return 0;const it=ITEMS[x.id],old=GC_OLD[x.id];if(!it||!old){x.gc=1;return 0;}
  for(const k in x.r){const nb=it.stats[k],ob=old[k],v=x.r[k];if(typeof v!=='number'||typeof nb!=='number'||typeof ob!=='number'||!ob||GC_FLAT.has(k))continue;
    const fo=Math.min(1.15,Math.max(0.85,v/ob)),fn=0.98+(fo-0.85)/0.3*0.07;x.r[k]=gcRound(nb,fn);}
  x.gc=1;return 1;}
function gcMigrateAll(){let n=0;const seen=new Set();const walk=(o,d)=>{if(!o||typeof o!=='object'||seen.has(o)||d>5)return;seen.add(o);if(typeof o.id==='string'&&o.r){n+=gcMigrateInst(o);return;}
   for(const k in o)walk(o[k],d+1);};walk(S.inv,0);for(const id in C)walk(C[id].eq,0);if(S.stash)walk(S.stash,0);
  if(n){for(const id in C)try{calc(C[id]);}catch(_){}}return n;}
/* 새 곡선으로 굴린 장비는 옮김 표시를 달고 나온다 — 표시가 없으면 불러올 때마다 옛 값으로 보고 한 번 더 올려 버린다 */
{const _re=rollEquip;rollEquip=function(id,ctx){const o=_re(id,ctx);if(o&&typeof o==='object'&&o.r)o.gc=1;return o;};}
{const _es=enSet;enSet=function(t,v){const old=enGet(t);if(old&&typeof old==='object'&&old.gc&&v){v=typeof v==='string'?{id:v,en:0,fc:0}:v;v.gc=old.gc;}return _es(t,v);};}
{const _c=continueGame;continueGame=function(){_c();try{const n=gcMigrateAll();if(n){save();logMsg('장비 능력치 곡선이 바뀌어 가진 장비 '+n+'개의 능력치를 새로 맞췄다','#ffe08a');}}catch(e){}};}
