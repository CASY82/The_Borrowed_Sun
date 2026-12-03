/* ===== 재사용 대기 · 소환 유지 시간 조정 =====
   - 소환수: 찍을수록 유지 시간이 길어지고 재사용은 짧아진다. 유지 시간이 재사용보다 길어지면 소환체가 쌓인다(최대 수까지).
   - 각성 액티브 중 재사용 6초 이상인 스킬: 레벨마다 재사용이 조금씩 줄어든다(20레벨에 약 -23%). */
function skCdAt(ch,s,r){if(!s.cdL)return s.cd;r=r==null?rank(ch,s.id):r;const v=Math.max(s.cdMin||s.cd*0.55,s.cd-s.cdL*Math.max(0,r-1));return Math.round(v*10)/10;}
/* 각성 액티브: 재사용 감소 */
for(const who of ['seon','bran'])for(const s of SKILLS[who])if(/^aw/.test(s.tab)&&s.active&&s.cd>=6&&!s.cdL&&!SUMMON_SKILLS[s.id])s.cdL=+(s.cd*0.012).toFixed(3);
/* 소환수 수치 */
const SUM_T={call:l=>24+l*1.5,ult:l=>28+l*1.2,guard:l=>6+l*0.2};
const sumCap=(row,pair)=>pair?(row===2?3:2):1;
for(const [id,d] of Object.entries(SUMMON_SKILLS)){const s=SKILLS[d.who].find(x=>x.id===id);if(!s)continue;const row=+d.stage[2]-1,cap=row===2?3:2;
  if(d.kind===0){s.cd=32;s.cdL=0.6;s.cdMin=20;s.desc=l=>SUM_T.call(l).toFixed(1).replace('.0','')+'초 동안 소환 · 가까운 적 자동 공격 · 피해 '+Math.round(90+l*8)+'%'+(SUM_T.call(l)>=Math.max(20,32-0.6*(l-1))?' · 재사용보다 길어 끊김 없이 유지':'');}
  if(d.kind===1){s.cd=5;s.cdL=0.05;s.cdMin=4;}
  if(d.kind===2){s.desc=l=>'소환할 때 '+cap+'마리가 함께 나온다 · 각 소환체 피해 +'+(l*2)+'%';}
  if(d.kind===3){s.cd=18;s.cdL=0.3;s.cdMin=12;s.desc=l=>SUM_T.guard(l).toFixed(1).replace('.0','')+'초 동안 받는 피해 -'+Math.min(15,3+l*0.6).toFixed(1)+'% (소환체가 있을 때)';}
  if(d.kind===5){s.cd=45;s.cdL=0.75;s.cdMin=30;const nm=s.name;s.desc=l=>'강화된 '+nm+' 소환 · '+SUM_T.ult(l).toFixed(1).replace('.0','')+'초 · 공격 피해 '+Math.round(170+l*14)+'%';}}
summonSpawn=function(ch,data,l,strong){const row=+data.stage[2]-1,root=ch.id[0]+'sum'+(row+1),pair=rank(ch,root+'_pair'),cap=strong?1:sumCap(row,pair),n=strong?1:cap;
  const dur=strong?SUM_T.ult(l):SUM_T.call(l);
  for(let i=0;i<n;i++)SUMMON.push({who:ch.id,stage:data.stage,row,cell:data.cell,el:data.el,color:data.color,map:M.id,x:P.x+P.w/2,y:P.y-28,t:dur,cd:0.3+i*0.2,index:0,strong,base:strong?170+l*14:90+l*8,level:l});
  const mine=SUMMON.filter(c=>c.who===ch.id&&!!c.strong===!!strong);while(mine.length>cap){const old=mine.shift();SUMMON.splice(SUMMON.indexOf(old),1);}
  mine.forEach((c,i)=>c.index=strong?1:i);
  toast((data.who==='bran'?'독수리 출격':'정령 소환')+' · '+mine.length+'/'+cap,1.2);};
/* 지키기 지속 시간 */
const _awEffect_sumt=awEffect;awEffect=function(ch,sid,l){const r=_awEffect_sumt(ch,sid,l);const d=SUMMON_SKILLS[sid];if(d&&d.kind===3&&ch.buf.summonGuard)ch.buf.summonGuard.t=SUM_T.guard(l);return r;};
