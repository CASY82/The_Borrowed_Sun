/* 2탄 버프 지속시간 · 버프 줄 (2026-12-11 사용자 요청) — 공용 p9zzzy_buffs 위에 새벽 기술을 더한다
   손등 맞대기 6초 → 25초~2분(20레벨) · 또 와 10~15초 → 33초~1분 30초(시너지 곱함, 재사용 120초). */
const G2_BUFF_DUR={lend:l=>20+l*5,again:l=>30+l*3};
{const _gc=g2SkillCast;g2SkillCast=function(sid,ch,s,l){const m=selMate(),r=_gc.apply(this,arguments);if(!r)return r;
  if(sid==='lend'&&m){m.lendT=G2_BUFF_DUR.lend(l);m.lendT0=m.lendT;}
  if(sid==='again'){S.g2.againT=G2_BUFF_DUR.again(l)*synergyScale(ch,s);S.g2.againT0=S.g2.againT;}
  return r;};}
for(const s of DAWN_SKILLS){if(s.id==='lend'){const d0=s.desc;s.desc=l=>d0(l).replace('6초',fmtDur(G2_BUFF_DUR.lend(l)));}
  if(s.id==='again'){const d0=s.desc;s.desc=l=>d0(l).replace(/^[\d.]+초/,fmtDur(G2_BUFF_DUR.again(l)));}}
BUFF_BAR_EXTRA.push(()=>{if(!g2On())return [];const o=[],ch=C.seon,D=S.g2.dshield;
  if(D&&D.sid==='veil'&&D.t>0&&D.amt>0)o.push({k:'g2veil',name:'빛 껍질 · 남은 '+Math.round(D.amt),t:D.t,T:D.T,s:skDef(ch,'veil')});
  if(S.g2.againT>0){const s=skDef(ch,'again');o.push({k:'g2again',name:'또 와 · 건넴 비용 0',t:S.g2.againT,T:S.g2.againT0||S.g2.againT,s});}
  for(const m of mates)if(m.lendT>0&&!m.down){const s=skDef(ch,'lend');o.push({k:'g2lend_'+m.id,name:'손등 맞대기 · '+m.d.name+' 피해 +'+Math.round((m.lendP||0)*100)+'%',t:m.lendT,T:m.lendT0||m.lendT,s});}
  return o;});
/* 2탄은 새벽 HP를 뒤에서 다시 정하므로(80% 등) 생명 물약을 한 번 더 얹는다 */
{const _calc=calc;calc=function(ch){const st=_calc.apply(this,arguments);const h=pbufOn('hp');if(st&&h&&st.hpMax!==st._pbHp){st.hpMax=Math.round(st.hpMax*(1+h.pct/100));st._pbHp=st.hpMax;}return st;};}
