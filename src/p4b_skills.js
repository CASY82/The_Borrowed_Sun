/* ====================== 스킬 트리 (디아블로2식: 3갈래 · 선행 스킬 · 시너지) ====================== */
const TABS=[['atk','공격'],['def','방어'],['pas','패시브']];
let skTabLabel=k=>(TABS.find(t=>t[0]===k)||[k,k])[1],skTabCol=k=>TABCOL[k][1];
const ROW_LV=[1,3,6,9,12];
const SLOT_KEYS=['A','S','X','C'];
const pct=v=>Math.round(v)+'%';
function SK(o){return Object.assign({max:10,pre:[],syn:[],active:false,cost:0,cd:0},o);}
const SKILLS={
  seon:[
    /* 공격 */
    SK({id:'lamp',tab:'atk',row:0,col:0,ic:'orb',sh:'등불',name:'등불 던지기',active:true,cost:12,cd:0.6,syn:[['beam',8],['arc',6]],
      desc:l=>'등불을 던져 '+pct(160+l*14)+' 피해 · '+(1+Math.floor(l/5))+'명 관통'}),
    SK({id:'slash',tab:'atk',row:0,col:2,ic:'hook',sh:'베기',name:'갈고리 베기',active:true,cost:8,cd:0.5,syn:[['hookm',5],['pull',6]],
      desc:l=>'앞을 두 번 베어 각각 '+pct(110+l*10)+' 피해'}),
    SK({id:'arc',tab:'atk',row:1,col:0,ic:'arc',sh:'렌즈',name:'렌즈의 호',active:true,cost:22,cd:3,pre:['lamp'],syn:[['lamp',8]],
      desc:l=>'주변 최대 6명에게 '+pct(120+l*12)+' 피해'}),
    SK({id:'pull',tab:'atk',row:2,col:2,ic:'pull',sh:'낚기',name:'갈고리 낚기',active:true,cost:14,cd:2.5,pre:['slash'],syn:[['slash',8]],
      desc:l=>(120+l*6)+'px 앞까지 갈고리를 던져 '+pct(150+l*15)+' 피해, 끌어와서 0.8초 기절'}),
    SK({id:'beam',tab:'atk',row:3,col:0,ic:'beam',sh:'빛살',name:'빛살',active:true,cost:26,cd:4,pre:['arc'],syn:[['lamp',8],['arc',6]],
      desc:l=>'앞으로 긴 빛줄기를 쏘아 맞은 모두에게 '+pct(180+l*18)+' 피해'}),
    SK({id:'dawn',tab:'atk',row:4,col:1,ic:'rain',sh:'소나기',name:'새벽 소나기',active:true,cost:40,cd:9,pre:['beam','pull'],syn:[['arc',5],['beam',5]],
      desc:l=>'주변 적을 추적해 빛 '+(8+Math.floor(l/2))+'줄기를 내려 각각 '+pct(90+l*10)+' 피해'}),
    /* 방어 */
    SK({id:'ward',tab:'def',row:0,col:0,ic:'shield',sh:'방패',name:'등불 방패',active:true,cost:15,cd:12,
      desc:l=>'10초 동안 피해 '+(30+l*12)+'을 막는 빛 방패'}),
    SK({id:'step',tab:'def',row:0,col:2,ic:'boot',name:'고리의 발끝',desc:l=>'대시 재사용 '+(0.6-l*0.03).toFixed(2)+'초'}),
    SK({id:'flare',tab:'def',row:1,col:0,ic:'flash',sh:'눈부심',name:'눈부심',active:true,cost:12,cd:6,pre:['ward'],
      desc:l=>'주변 적을 '+(1+l*0.15).toFixed(2)+'초 기절시키고 60% 피해'}),
    SK({id:'salt',tab:'def',row:2,col:2,ic:'coat',name:'소금 외투',pre:['step'],desc:l=>'방어 +'+(l*2)+' · 최대 HP +'+(l*3)+'%'}),
    SK({id:'mend',tab:'def',row:3,col:0,ic:'heart',sh:'회복',name:'빛의 회복',active:true,cost:25,cd:8,pre:['flare'],
      desc:l=>'최대 HP의 '+(15+l*4)+'%를 회복'}),
    SK({id:'beacon',tab:'def',row:4,col:1,ic:'tower',sh:'가호',name:'등대의 가호',active:true,cost:35,cd:20,pre:['mend','salt'],
      desc:l=>'8초 동안 받는 피해 -'+(20+l*3)+'% · 광 초당 +3'}),
    /* 패시브 */
    SK({id:'hookm',tab:'pas',row:0,col:0,ic:'spark',name:'빛 두른 갈고리',desc:l=>'기본 공격 피해 +'+(l*5)+'%'}),
    SK({id:'calm',tab:'pas',row:0,col:2,ic:'bell',name:'등불의 여유',desc:l=>'광 회복 +'+(l*3)+'%'}),
    SK({id:'wick',tab:'pas',row:1,col:1,ic:'flame',name:'맑은 심지',pre:['calm'],desc:l=>'광 회복 +'+(l*6)+'%'}),
    SK({id:'keen',tab:'pas',row:2,col:0,ic:'eye',name:'예리한 눈',pre:['hookm'],desc:l=>'크리티컬 +'+(l*1.5).toFixed(1)+'%'}),
    SK({id:'free',tab:'pas',row:3,col:2,ic:'feather',name:'빌리지 않은 빛',pre:['wick'],desc:l=>'스킬을 쓸 때 '+(2+l*2)+'% 확률로 광을 쓰지 않음'}),
    SK({id:'sun',tab:'pas',row:4,col:1,ic:'sun',name:'작은 태양',pre:['keen','free'],desc:l=>'모든 스킬 피해 +'+(l*4)+'%'})],
  bran:[
    SK({id:'chain',tab:'atk',row:0,col:0,ic:'chain',sh:'사슬',name:'사슬 거둠',active:true,cost:10,cd:1.0,syn:[['bind',6],['collect',5]],
      desc:l=>'사슬로 '+(72+l*3)+'px 앞까지 '+pct(140+l*12)+' 피해, 0.8초 기절'}),
    SK({id:'strike',tab:'atk',row:0,col:2,ic:'hammer',sh:'내려치기',name:'추 내려치기',active:true,cost:9,cd:0.8,syn:[['heavy',6]],
      desc:l=>'추로 앞을 내려쳐 '+pct(190+l*16)+' 피해, 크게 밀침'}),
    SK({id:'bind',tab:'atk',row:1,col:0,ic:'loop',sh:'묶기',name:'둘러 묶기',active:true,cost:18,cd:5,pre:['chain'],syn:[['chain',6]],
      desc:l=>'주변 적을 감아 '+pct(100+l*10)+' 피해, HP '+(25+l*2)+'% 이하면 즉시 처치'}),
    SK({id:'whirl',tab:'atk',row:2,col:2,ic:'swirl',sh:'회오리',name:'사슬 회오리',active:true,cost:24,cd:5,pre:['strike'],syn:[['strike',6],['chain',4]],
      desc:l=>'사슬을 돌려 주변에 4번 '+pct(70+l*8)+' 피해'}),
    SK({id:'collect',tab:'atk',row:3,col:0,ic:'scroll',sh:'추심',name:'일괄 추심',active:true,cost:30,cd:8,pre:['bind'],syn:[['chain',6],['bind',6]],
      desc:l=>'넓은 범위 모두에게 '+pct(130+l*12)+' 피해 · 빚 1당 +1%'}),
    SK({id:'fore',tab:'atk',row:4,col:1,ic:'stamp',sh:'압류',name:'압류',active:true,cost:34,cd:10,pre:['whirl','collect'],syn:[['whirl',5],['collect',5]],
      desc:l=>'바로 앞 하나에게 '+pct(400+l*40)+' 피해, HP 35% 이하면 즉시 처치'}),
    SK({id:'guard',tab:'def',row:0,col:0,ic:'book',sh:'장부',name:'장부 방패',active:true,cost:12,cd:14,
      desc:l=>'10초 동안 방어 +'+(10+l*4)+', 밀려나지 않음'}),
    SK({id:'steady',tab:'def',row:0,col:2,ic:'hand',name:'차분한 손',desc:l=>'빚 20 이하일 때 받는 피해 -'+(l*2)+'%'}),
    SK({id:'intim',tab:'def',row:1,col:0,ic:'shout',sh:'독촉',name:'독촉',active:true,cost:10,cd:7,pre:['guard'],
      desc:l=>'주변 적을 '+(0.8+l*0.12).toFixed(2)+'초 기절시킴'}),
    SK({id:'iron',tab:'def',row:2,col:2,ic:'anvil',name:'강철 의지',pre:['steady'],desc:l=>'최대 HP +'+(l*4)+'%'}),
    SK({id:'collat',tab:'def',row:3,col:0,ic:'coin',sh:'담보',name:'담보 잡기',active:true,cost:0,cd:6,pre:['intim'],
      desc:l=>'거둔 빛 H를 최대 20 써서 H 1당 HP '+(1.5+l*0.2).toFixed(1)+' 회복 (광 소모 없음)'}),
    SK({id:'last',tab:'def',row:4,col:1,ic:'hourglass',name:'마지막 장부',pre:['iron','collat'],desc:l=>'쓰러질 피해를 받으면 HP 1로 버팀 · 재사용 '+(90-l*5)+'초'}),
    SK({id:'reap',tab:'pas',row:0,col:0,ic:'sickle',name:'정확한 거둠',desc:l=>'거둔 빛 +'+l+' · 경험치 +'+(l*2)+'%'}),
    SK({id:'ledger',tab:'pas',row:0,col:2,ic:'ledger',name:'정리된 장부',desc:l=>'덧빛이 붙기까지 '+(4+l*0.3).toFixed(1)+'초'}),
    SK({id:'interest',tab:'pas',row:1,col:1,ic:'percent',name:'이자 계산',pre:['ledger'],desc:l=>'빚 1당 모든 피해 +'+(l*0.1).toFixed(1)+'%'}),
    SK({id:'heavy',tab:'pas',row:2,col:0,ic:'weight',name:'무거운 사슬',pre:['reap'],desc:l=>'기본 공격 피해 +'+(l*5)+'%'}),
    SK({id:'credit',tab:'pas',row:3,col:2,ic:'card',name:'신용 한도',pre:['interest'],desc:l=>'빚 한도 +'+(l*2)}),
    SK({id:'settle',tab:'pas',row:4,col:1,ic:'scale',name:'청산',pre:['heavy','credit'],desc:l=>KT.repay+' 갚기 +'+(l*2)+' · 갚은 뒤 5초 동안 피해 +'+(10+l*2)+'%'})]
};
const SUPPORT_SYNERGIES={ward:{syn:[['salt',4],['mend',3]],effect:'방패 흡수량'},mend:{syn:[['ward',3],['wick',2]],effect:'회복량'},beacon:{syn:[['mend',2],['salt',2]],effect:'지속시간'},guard:{syn:[['iron',4],['steady',3]],effect:'추가 방어'},intim:{syn:[['guard',3],['ledger',2]],effect:'기절시간'},collat:{syn:[['iron',3],['reap',2]],effect:'회복량'}};
for(const list of Object.values(SKILLS))for(const s of list){const extra=SUPPORT_SYNERGIES[s.id];if(extra){s.syn=extra.syn;s.synEffect=extra.effect;}}
SKILLS.seon.find(s=>s.id==='flare').syn=[['lamp',3],['ward',4]];
function synergyScale(ch,s){return 1+synBonus(ch,s)/100;}
function synergyLines(ch,s){const out=['시너지: 직접 투자한 SP만 적용 (장비 보너스 제외)'];
 if(s.syn.length){out.push('받는 '+(s.synEffect||'피해')+' 보너스: +'+synBonus(ch,s).toFixed(1)+'%');for(const [id,p] of s.syn)out.push(skDef(ch,id).name+' '+rank(ch,id)+'점 × '+p+'% = +'+(rank(ch,id)*p)+'%');}else out.push('받는 개별 시너지 없음');
 for(const target of SKILLS[ch.id])for(const [id,p] of target.syn)if(id===s.id)out.push('투자 1점 → '+target.name+' '+(target.synEffect||'피해')+' +'+p+'%');return out;}

const skDef=(ch,id)=>SKILLS[ch.id].find(s=>s.id===id);
const ROWS={aw1:[30,33,36,39,42],aw2:[70,74,78,82,86],aw3:[100,110,120,135,150]};
const AW_TABS=[['aw1','1차 각성'],['aw2','2차 각성'],['aw3','3차 각성']];
const skReq=s=>(ROWS[s.tab]||ROW_LV)[s.row];
const awOpen=(ch,tab)=>!ROWS[tab]||((S.aw&&S.aw[ch.id]&&S.aw[ch.id][tab[2]])==='done');
function synBonus(ch,s){let b=0;for(const [id,p] of s.syn)b+=rank(ch,id)*p;return b;}
function tabBonus(ch,s){const R=id=>rank(ch,id);if(ch.id==='seon'){if(s.tab==='aw1')return R('s1_hone')*1.5+R('s2_equinox');if(s.tab==='aw2')return R('s2_equinox')*2;if(s.tab==='aw3')return R('s3_nokeep')*2.5;return R('s1_hone')*0.5;}
  if(s.tab==='aw1')return R('b1_book')*1.5+R('b2_settle');if(s.tab==='aw2')return R('b2_settle')*2;if(s.tab==='aw3')return R('b3_nextyr')*2.5;return 0;}
/* 스킬 피해 비율 전체 상향 (2026-12-11 사용자 요청: 시너지를 다 줘도 스킬이 약하다) — 1탄 세온·브란, 2탄 새벽 스킬(각성 포함)이 모두 여기를 지난다 */
const SKILL_DMG_UP=1.5;
function skMult(ch,s,basePct){const sun=ch.id==='seon'?rank(ch,'sun')*4:0;const aw=ROWS[s.tab];return basePct/100*(1+(synBonus(ch,s)+sun+tabBonus(ch,s)+(ch.st.skdmg||0)+(ch.tagFirst&&ch.tagFirst>S.time?ch.tagFirstP:0))/100)*(aw?ch.st.aw:ch.st.magic)*SKILL_DMG_UP;}
// 오래된 저장의 중간 단계가 비어 있어도 다른 상위 기술로 우회할 수 없다.
function missingPrerequisite(ch,s){
  for(const id of [...(s.xpre||[]),...s.pre]){
    const parent=skDef(ch,id);
    if(!parent||!(rank(ch,id)>0))return id;
    const missing=missingPrerequisite(ch,parent);if(missing)return missing;
  }
  return null;
}
function repairSkillTree(ch){
  let refund=0;
  for(const skill of SKILLS[ch.id]){
    const id=skill.id,points=rank(ch,id);
    if(!(points>0)||!missingPrerequisite(ch,skill))continue;
    refund+=points;delete ch.sk[id];
    for(const slot of Object.keys(ch.keys||{}))if(ch.keys[slot]===id)ch.keys[slot]=null;
  }
  if(refund){ch.spFree+=refund;toast(ch.name+' · 선행 기술 미습득으로 '+refund+' SP 반환',6);}
  return refund;
}
function canLearn(ch,s){const r=rank(ch,s.id);if(r>=s.max)return '최고 레벨';if(!awOpen(ch,s.tab))return '각성 시험 필요';if(S.lv<skReq(s))return 'Lv '+skReq(s)+' 필요';const missing=missingPrerequisite(ch,s);
  if(missing)return '선행: '+(skDef(ch,missing)?.name||missing);if(r>=S.lv-skReq(s)+1)return 'Lv '+(skReq(s)+r)+'에 다음 단계';if(ch.spFree<=0)return 'SP 없음';return null;}
// 직접 투자한 SP만 반환한다. 책으로 배운 각성과 장비 보너스는 제외한다.
function refundSP(id){
  const ch=A(),s=skDef(ch,id),n=ch.sk[id]||0;
  if(!s||!Number.isInteger(n)||n<1||/^aw[45]$/.test(s.tab))return false;
  if(n===1){
    const base=ch.id==='bran'?'chain':skDef(ch,'palm')?'palm':'lamp';
    if(id===base){toast('기본 스킬은 1레벨을 유지합니다');return false;}
    const child=SKILLS[ch.id].find(t=>ch.sk[t.id]>0&&(t.pre.includes(id)||t.xpre?.includes(id)));
    if(child){toast('「'+child.name+'」부터 회수하세요');return false;}
  }
  keepResourceRatio(ch,()=>{
    if(n>1)ch.sk[id]=n-1;
    else{
      delete ch.sk[id];
      for(const k in ch.keys)if(ch.keys[k]===id)ch.keys[k]=null;
    }
    ch.spFree++;
    // 재사용 대기시간과 다른 기술의 효과는 유지한다.
    const key={s2_watch:'watch',s3_again:'again',b2_forgive:'forgive'}[id]||id;
    for(const k in ch.buf)if(k===key||ch.buf[k]?.sid===id)delete ch.buf[k];
    if(id==='b2_joint')for(const c of Object.values(C))delete c.buf.joint;
    if(id==='lend'&&typeof mates!=='undefined')for(const m of mates)m.lendT=0;
    const pet=SUMMON_SKILLS[id];
    if(pet&&[0,2,5].includes(pet.kind))for(let i=SUMMON.length-1;i>=0;i--){
      const m=SUMMON[i];
      if(m.who===ch.id&&m.stage===pet.stage&&!!m.strong===(pet.kind===5))SUMMON.splice(i,1);
    }
  });
  save();toast(s.name+' · 1 SP 회수',1);return true;
}
function addSP(sid){const ch=A(),s=skDef(ch,sid);const why=canLearn(ch,s);if(why){toast(s.name+' · '+why);return;}
  const first=!rank(ch,sid);keepResourceRatio(ch,()=>{ch.sk[sid]=rank(ch,sid)+1;ch.spFree--;});
  if(first&&s.active&&!SLOT_KEYS.some(k=>ch.keys[k]===sid)){const k=SLOT_KEYS.find(k=>!ch.keys[k]);if(k){ch.keys[k]=sid;toast(s.name+' → '+slotKey(k)+' 키');}}
  save();}
function bindKey(sid,k){const ch=A();for(const kk of SLOT_KEYS)if(ch.keys[kk]===sid)ch.keys[kk]=null;ch.keys[k]=sid;}
function resetSkills(){const ch=A();keepResourceRatio(ch,()=>{
  const n=Object.values(ch.sk).reduce((a,b)=>a+b,0),base=ch.id==='seon'?'lamp':'chain';ch.sk={[base]:1};ch.spFree+=n-1;
  ch.keys={A:base,S:null,X:null,C:null,A2:null,S2:null,X2:null,C2:null};
  // Keep cooldowns, but remove effects granted by refunded skills.
  ch.buf=ch.buf.lastCD?{lastCD:ch.buf.lastCD}:{};
 });S.skSel=ch.id==='seon'?'lamp':'chain';S.skPage='base';S.skTab='atk';toast('무료 초기화 · 투자 SP 반환 (기본 스킬 1 유지)');save();}

/* ====================== 시간차 동작·효과 ====================== */
let tq=[],vfx=[];
function later(t,fn){tq.push({t,fn:SkillElements.capture(fn)});}
function updateTQ(dt){for(const q of tq){q.t-=dt;if(q.t<=0){q.done=true;try{q.fn();}catch(e){console.error(e);}}}tq=tq.filter(q=>!q.done);
  for(const v of vfx)v.t-=dt;vfx=vfx.filter(v=>v.t>0);}
const pc=()=>({x:P.x+P.w/2,y:P.y+P.h/2});
function inRange(e,r,ry){const c=pc(),dx=(e.x+e.w/2)-c.x,dy=(e.y+e.h/2)-c.y;return ry?Math.abs(dx)<r&&Math.abs(dy)<ry:dx*dx+dy*dy<r*r;}
function live(){return enemies.filter(e=>!e.gone&&!(e.spawnFx>0));}
function stunE(e,t){if(e.boss||e.state==='bound')return;e.stun=Math.max(e.stun,t);e.vx=0;floats.push({x:e.x+e.w/2,y:e.y-6,t:'기절',life:0.6,col:'#c8e0ff'});}

/* ====================== 스킬 사용 ====================== */
function skillCost(ch,s,r=rank(ch,s.id)){return s.cost>0?Math.ceil(s.cost*(1+.08*Math.max(0,r-1))):0;}
function useSkill(slot){const ch=A();const sid=ch.keys[slot];if(!sid){toast(slotKey(slot)+' 칸에 스킬이 없다 · 스킬 창에서 지정');return;}
  if(ch.out>0){toast('소등 중 · 스킬 봉인');return;}const s=skDef(ch,sid),l=rank(ch,sid);if(!l)return;if((ch.cd[sid]||0)>0)return;
  if(sid==='collat'){if(S.H<1){toast('거둔 빛이 없다');return;}}
  let cost=skillCost(ch,s);if(ch.id==='seon'&&cost>0&&Math.random()*100<Math.min(30,2+rank(ch,'free')*2+rank(ch,'s2_unlent')*0.5)){cost=0;floats.push({x:P.x+5,y:P.y-14,t:'빌리지 않은 빛!',life:0.8,col:'#fff2c8'});}
  if(cost>0&&!trySpend(ch,cost))return;ch.cd[sid]=skCdAt(ch,s);P.castT=0.24;const f=P.face,c=pc();
  const M2=b=>skMult(ch,s,b);
  switch(sid){
    case 'chain':case 'strike':case 'bind':case 'whirl':case 'collect':case 'fore':
      if(ch.id==='bran'){branBowSkill(sid,ch,s,l,M2,f,c);break;}
    case 'lamp':proj.push({skill:SkillElements.current(),x:c.x+f*8,y:P.y+8,vx:f*250,vy:-20,life:0.9,mult:M2(160+l*14),hit:new Set(),pierce:1+Math.floor(l/5)});break;
    case 'slash':P.slashT=0.3;for(const k of [0,0.13])later(k,()=>{const hb={x:f>0?P.x+P.w-4:P.x-38,y:P.y-4,w:42,h:28};vfx.push({k:'slash',x:hb.x,y:hb.y,w:42,f,t:0.16,k2:k});
      for(const e of live())if(overlap(hb,e))hitMob(e,M2(110+l*10),f*70);});break;
    case 'arc':P.arcT=0.35;{let n=0;for(const e of live()){if(n>=6)break;if(inRange(e,70)){hitMob(e,M2(120+l*12),sign(e.x-P.x)*120);n++;}}}S.shake=2;break;
    case 'pull':proj.push({skill:SkillElements.current(),kind:'hook',x:c.x+f*8,y:P.y+8,vx:f*380,vy:0,life:(120+l*6)/380,mult:M2(150+l*15),hit:new Set(),pierce:1,ox:c.x,oy:P.y+8});break;
    case 'beam':{const len=200,hb={x:f>0?c.x:c.x-len,y:P.y+2,w:len,h:16};vfx.push({k:'beam',x:hb.x,y:hb.y,w:len,h:16,t:0.35,T:0.35});
      for(const e of live())if(overlap(hb,e))hitMob(e,M2(180+l*18),f*90);S.shake=3;break;}
    case 'dawn':{const n=8+Math.floor(l/2),origin={x:c.x,y:c.y},map=M.id;let previous=null;
      for(let i=0;i<n;i++)later(i*0.11,()=>{if(M.id!==map)return;
        const targets=live().filter(e=>Math.abs(e.x+e.w/2-origin.x)<=240&&Math.abs(e.y+e.h/2-origin.y)<=140).sort((a,b)=>Math.hypot(a.x-origin.x,a.y-origin.y)-Math.hypot(b.x-origin.x,b.y-origin.y));
        const target=targets.find(e=>e!==previous)||targets[0];if(!target)return;previous=target;
        const x=target.x+target.w/2,gy=target.y+target.h;
        vfx.push({k:'ray',x,y:gy,t:0.3,T:0.3});burst(x,gy-2,'#ffe7a8',6,70);
        for(const e of live())if(Math.abs(e.x+e.w/2-x)<24&&Math.abs(e.y+e.h-gy)<36)hitMob(e,M2(90+l*10),0);
      });S.shake=2;break;}
    case 'ward':ch.buf.ward={t:10,amt:Math.round((30+l*12)*synergyScale(ch,s))};vfx.push({k:'ring',col:'255,230,150',r0:8,r1:30,t:0.4,T:0.4});break;
    case 'flare':S.flash=0.25;vfx.push({k:'ring',col:'255,255,240',r0:10,r1:84,t:0.35,T:0.35});for(const e of live())if(inRange(e,84,50)){hitMob(e,M2(60),0);stunE(e,1+l*0.15);}break;
    case 'mend':{const h=Math.round(ch.st.hpMax*(15+l*4)/100*synergyScale(ch,s));ch.hp=Math.min(ch.st.hpMax,ch.hp+h);floats.push({x:c.x,y:P.y-10,t:'+'+h+' HP',life:1,col:'#9cf29a'});burst(c.x,c.y,'#c8ffb0',18,60);break;}
    case 'beacon':ch.buf.beacon={t:8*synergyScale(ch,s),red:20+l*3};vfx.push({k:'ring',col:'255,210,120',r0:6,r1:60,t:0.5,T:0.5});toast('등대의 가호 · '+(8*synergyScale(ch,s)).toFixed(1)+'초');break;
    case 'chain':{const len=72+l*3;P.chainT=0.22;P.chainLen=len;const hb={x:f>0?P.x+P.w:P.x-len,y:P.y+5,w:len,h:12};for(const e of live())if(overlap(hb,e)){hitMob(e,M2(140+l*12),-f*80);stunE(e,0.8);}break;}
    case 'strike':{P.slashT=0.3;const hb={x:f>0?P.x+P.w-4:P.x-34,y:P.y-2,w:38,h:26};S.shake=3;burst(c.x+f*20,P.y+P.h-2,'#b8aa98',12,90);vfx.push({k:'slam',x:c.x+f*20,y:P.y+P.h,t:0.3,T:0.3});
      for(const e of live())if(overlap(hb,e))hitMob(e,M2(190+l*16),f*240);break;}
    case 'bind':P.arcT=0.35;P.bindT=0.4;for(const e of live()){if(e.state==='bound'||!inRange(e,64))continue;
      if(!e.boss&&e.hp<=e.hpMax*(0.25+l*0.02)){defeatEnemy(e);e.flash=0.1;floats.push({x:e.x+e.w/2,y:e.y-8,t:'처치!',life:0.8,col:'#ffe7a8'});}
      else{hitMob(e,M2(100+l*10),sign(e.x-P.x)*40);stunE(e,1.2);}}break;
    case 'whirl':for(let i=0;i<4;i++)later(i*0.2,()=>{vfx.push({k:'swirl',t:0.22,T:0.22,a:i});for(const e of live())if(inRange(e,62))hitMob(e,M2(70+l*8),sign(e.x-P.x)*60);});break;
    case 'collect':{const ts=live().filter(e=>inRange(e,230,90));const m=M2(130+l*12)*(1+ch.D/100);for(const e of ts){hitMob(e,m,0);vfx.push({k:'line',x:e.x+e.w/2,y:e.y+e.h/2,t:0.3,T:0.3});}
      if(!ts.length)toast('추심할 녹틸이 없다');S.shake=3;break;}
    case 'fore':{let tg=null,bd=80;for(const e of live()){const dx=(e.x+e.w/2-c.x)*f;if(dx>-6&&dx<bd&&Math.abs(e.y+e.h-(P.y+P.h))<40){bd=dx;tg=e;}}
      if(!tg){toast('압류할 대상이 앞에 없다');ch.cd[sid]=1;break;}vfx.push({k:'stamp',x:tg.x+tg.w/2,y:tg.y,t:0.5,T:0.5});S.shake=6;S.hs=0.1;
      if(!tg.boss&&tg.state!=='bound'&&tg.hp<=tg.hpMax*0.35){defeatEnemy(tg);floats.push({x:tg.x+tg.w/2,y:tg.y-10,t:'압류!',life:1,col:'#ffe7a8'});}
      else hitMob(tg,M2(400+l*40),f*200);break;}
    case 'guard':ch.buf.guard={t:10,def:Math.round((10+l*4)*synergyScale(ch,s))};vfx.push({k:'ring',col:'160,200,255',r0:8,r1:30,t:0.4,T:0.4});break;
    case 'intim':vfx.push({k:'ring',col:'255,140,120',r0:10,r1:90,t:0.4,T:0.4});S.shake=3;for(const e of live())if(inRange(e,90,50))stunE(e,(0.8+l*0.12)*synergyScale(ch,s));break;
    case 'collat':{const use=Math.min(20,S.H);S.H-=use;const h=Math.round(use*(1.5+l*0.2)*synergyScale(ch,s));ch.hp=Math.min(ch.st.hpMax,ch.hp+h);floats.push({x:c.x,y:P.y-10,t:'담보 +'+h+' HP',life:1,col:'#9cf29a'});burst(c.x,c.y,'#ffe7a8',14,60);break;}
  }}
function updateBuffs(ch,dt){for(const k in ch.buf){const b=ch.buf[k];if(typeof b==='object'){b.t-=dt;if(b.t<=0)delete ch.buf[k];}}if(ch.buf.lastCD>0)ch.buf.lastCD-=dt;
  if(ch.buf.beacon&&!ch.out)ch.L=Math.min(Lmx(ch),ch.L+3*dt);}

/* ====================== 스킬 아이콘 (16×16 픽셀) ====================== */
const TABCOL={atk:['#ffe2a0','#f29a32','#8a3e10'],def:['#cfe8ff','#5a9ae0','#1e3e72'],pas:['#d8f4b0','#74b852','#2e5e1e']};
const SKI={};
function skIcon(s){const key=s.ic+s.tab;if(SKI[key])return SKI[key];const c=mkC(16,16),x=c.getContext('2d');const [L,M1,D]=TABCOL[s.tab];
  const px=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w||1,h||1);};const disc=(cx,cy,r,col)=>{x.fillStyle=col;for(let dy=-r;dy<=r;dy++){const w=Math.floor(Math.sqrt(r*r-dy*dy+.5));x.fillRect(cx-w,cy+dy,w*2+1,1);}};
  const line=(x0,y0,x1,y1,col,w)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++)px(col,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w||1,w||1);};
  const ring=(cx,cy,r,col)=>{for(let a=0;a<64;a++)px(col,Math.round(cx+Math.cos(a/64*6.283)*r),Math.round(cy+Math.sin(a/64*6.283)*r));};
  switch(s.ic){
    case 'orb':disc(8,8,4,M1);disc(7,7,2,L);px('#fff',6,6);line(2,12,5,10,D,1);line(1,10,4,9,M1);break;
    case 'hook':line(3,13,10,6,D,2);ring(11,5,3,L);x.clearRect(8,5,3,4);px(L,13,7,1,2);break;
    case 'arc':ring(8,10,6,M1);ring(8,10,4,L);x.clearRect(0,10,16,6);disc(8,10,1,'#fff');break;
    case 'pull':line(2,8,12,8,D,1);ring(12,6,2,L);px(M1,3,6,2,1);px(M1,3,10,2,1);px(M1,2,7);px(M1,2,9);break;
    case 'beam':px(D,1,6,14,5);px(M1,1,7,14,3);px(L,1,8,14,1);disc(3,8,3,L);break;
    case 'rain':for(const [a,b] of [[3,2],[7,4],[11,1],[5,9],[10,8],[13,11]]){px(L,a,b,1,4);px('#fff',a,b+3);}px(M1,1,14,14,1);break;
    case 'shield':px(D,3,2,10,8);px(M1,4,3,8,7);for(let i=0;i<5;i++)px(i<3?M1:D,4+i,10+i,8-2*i,1);px(L,5,4,2,4);break;
    case 'boot':px(D,5,2,5,9);px(D,5,10,8,3);px(M1,6,3,3,8);px(L,6,11,6,1);break;
    case 'flash':line(8,1,8,15,L);line(1,8,15,8,L);line(3,3,13,13,M1);line(13,3,3,13,M1);disc(8,8,2,'#fff');break;
    case 'coat':px(D,4,3,8,11);px(M1,5,3,6,10);px(D,2,4,3,7);px(D,11,4,3,7);px(L,7,4,1,9);break;
    case 'heart':disc(5,6,3,M1);disc(11,6,3,M1);for(let i=0;i<6;i++)px(M1,2+i,8+i,12-2*i,1);px(L,4,5,2,2);break;
    case 'tower':px(D,6,4,4,10);px(L,6,6,4,2);px(L,6,10,4,2);px(M1,5,2,6,2);px('#fff',7,1,2,1);px(D,4,14,8,1);line(1,3,4,3,L);line(12,3,15,3,L);break;
    case 'spark':line(3,13,10,6,D,2);ring(11,5,3,M1);for(const [a,b] of [[13,1],[2,3],[14,10]])px(L,a,b,1,1);px(L,12,2);break;
    case 'bell':disc(8,8,4,M1);x.clearRect(3,10,10,6);px(M1,3,10,10,2);px(D,7,12,2,2);px(L,6,6,2,2);px(D,7,2,2,2);break;
    case 'flame':disc(8,10,4,M1);line(8,2,6,8,M1,2);disc(8,11,2,L);px(D,7,14,2,2);break;
    case 'eye':disc(8,8,5,L);x.clearRect(0,0,16,4);x.clearRect(0,12,16,4);px(D,2,4,12,1);px(D,2,11,12,1);disc(8,8,2,D);px('#fff',7,7);break;
    case 'feather':line(3,13,12,3,D);for(let i=0;i<7;i++){px(M1,5+i,9-i,3,1);px(L,4+i,11-i,1,2);}break;
    case 'sun':disc(8,8,4,M1);disc(8,8,2,L);for(let a=0;a<8;a++){const r=6.5,aa=a/8*6.283;px(L,Math.round(8+Math.cos(aa)*r),Math.round(8+Math.sin(aa)*r),1,1);}break;
    case 'chain':for(let i=0;i<5;i++){ring(3+i*2.5,12-i*2.5,1.5,i%2?M1:L);}break;
    case 'hammer':line(3,13,9,7,D,2);px(M1,8,2,6,6);px(L,9,3,4,2);px(D,8,7,6,1);break;
    case 'loop':ring(8,8,5,M1);ring(8,8,3,L);px(D,12,11,3,3);break;
    case 'swirl':for(let i=0;i<40;i++){const a=i*0.35,r=1+i*0.15;px(i%4<2?M1:L,Math.round(8+Math.cos(a)*r),Math.round(8+Math.sin(a)*r));}break;
    case 'scroll':px(L,3,3,10,10);px(M1,2,2,12,2);px(M1,2,12,12,2);for(let i=0;i<3;i++)px(D,5,6+i*2,6,1);break;
    case 'stamp':px(D,6,2,4,5);px(M1,3,7,10,3);px(D,2,10,12,2);px(L,4,13,8,2);break;
    case 'book':px(D,3,2,10,12);px(M1,4,2,8,11);px(L,5,4,6,1);px(L,5,6,6,1);px(D,3,13,10,1);break;
    case 'hand':px(M1,4,7,8,7);for(let i=0;i<4;i++)px(M1,4+i*2,3+(i===0?2:0),1,5);px(L,5,8,5,2);px(M1,12,8,2,3);break;
    case 'shout':for(const r of [3,5,7]){ring(4,8,r,r===3?L:M1);}x.clearRect(0,0,5,16);px(D,1,6,3,4);break;
    case 'anvil':px(D,3,5,10,3);px(M1,4,5,8,2);px(D,6,8,4,4);px(D,4,12,8,2);px(L,4,5,3,1);break;
    case 'coin':disc(8,8,5,M1);disc(8,8,3,L);px(D,7,5,2,6);break;
    case 'hourglass':px(D,3,1,10,2);px(D,3,13,10,2);for(let i=0;i<5;i++){px(L,4+i,3+i,8-2*i,1);px(M1,4+i,12-i,8-2*i,1);}break;
    case 'sickle':ring(8,8,5,L);x.clearRect(0,8,16,8);x.clearRect(8,0,8,8);line(8,8,4,14,D,2);break;
    case 'ledger':px(D,3,2,10,12);px(L,4,3,8,10);for(let i=0;i<4;i++)px(M1,5,5+i*2,6,1);break;
    case 'percent':disc(4,4,2,M1);disc(12,12,2,M1);line(12,2,4,14,L,2);break;
    case 'weight':px(D,5,2,6,2);px(M1,3,5,10,9);px(L,4,6,3,3);px(D,3,13,10,1);break;
    case 'card':px(D,2,4,12,9);px(M1,3,5,10,7);px(L,3,6,10,1);px(D,10,9,2,2);break;
    case 'scale':px(D,7,2,2,11);px(D,2,4,12,1);line(2,4,1,9,M1);line(2,4,4,9,M1);line(13,4,12,9,M1);line(13,4,15,9,M1);px(L,1,9,4,1);px(L,11,9,5,1);px(D,4,13,8,2);break;
    default:disc(8,8,4,M1);}
  outlineC(c,'#120c06');return SKI[key]=c;}

/* ====================== 스킬 창 ====================== */
let skillDetailPage=0,skillDetailKey="";
/* 일반 · 1차 · 2차 … 각성 갈아타기. 4·5차가 붙어도 제목 옆 한 줄에 들어간다 */
function skillStageTabs(x,y){const stages=[['base','일반'],...AW_TABS],stage=S.skPage==='aw'?(S.skStage||'aw1'):'base',six=stages.length>4,step=six?80:104;
  stages.forEach(([id,label],i)=>btn(x+(six?138:180)+i*step,y+3,step-6,26,label,()=>{S.skPage=id==='base'?'base':'aw';S.skStage=id;S.skTab=id==='base'?'atk':id;S.skBranch='atk';S.skSel=null;},stage===id));
  return stage;}
/* 선행 → 다음 스킬 선이 지나는 점. 선마다 나가고 들어오는 자리를 따로 두어 어떤 두 선도 닿지 않는다(닿으면 선행이 아닌 스킬과 이어져 보인다).
   바로 아래 줄이면 곧은 선·비스듬한 선, 두 줄 넘게 내려가면 선행 바로 아래에서 꺾어 사이 칸을 피한다. 검사: tools/test-skill-wires.cjs */
function skillWire(a,b,rh){const d=Math.sign(b.cx-a.cx)*15,p=[a.cx+d,a.cy+23],q=[b.cx-d,b.cy-23];if(!d||b.cy-a.cy<rh*1.5)return [p,q];const my=a.cy+rh/2;return [p,[p[0],my],[q[0],my],q];}
function drawSkillWin(){const ch=A(),x=150,y=40,w=660,h=444;panel(x,y,w,h,'스킬 · '+ch.name);
  btn(x+526,y+38,120,26,'스킬 초기화',resetSkills);
  const stage=skillStageTabs(x,y);
  if(S.skPage==='aw')S.skTab=stage;else if(!TABS.some(t=>t[0]===S.skTab))S.skTab='atk';
  const branch=S.skPage==='aw'?(S.skBranch||'atk'):S.skTab;
  TABS.forEach(([k,nm],i)=>{const bx=x+14+i*94,on=branch===k;rr(bx,y+38,90,26,6,on?skTabCol(k):'#d8ccb0','#7a5a2a');txt(skTabLabel(k),bx+45,y+56,13,on?'#ffffff':'#4a3a20','center','800');hit(bx,y+38,90,26,()=>{if(S.skPage==='aw')S.skBranch=k;else S.skTab=k;S.skSel=null;});});
  rr(x+390,y+38,70,26,6,'#3a2a10');txt('SP '+ch.spFree,x+425,y+56,13,ch.spFree?'#ffd23a':'#a89a80','center','900');
  /* 트리 */
  const gx=x+56,gy=y+82,cw=92,rh=70,list=SKILLS[ch.id].filter(s=>s.tab===S.skTab&&(S.skPage!=='aw'||s.branch===branch));rr(x+12,y+72,360,h-84,8,'#2a2420');
  (ROWS[S.skTab]||ROW_LV).forEach((lv,r)=>{txt('Lv'+lv,x+20,gy+r*rh+28,11,S.lv>=lv?'#ffd27a':'#7a6a58','left','800');});
  const pos=s=>({cx:gx+s.col*cw+50,cy:gy+s.row*rh+22});
  for(const s of list)for(const p of s.pre.filter(id=>list.some(n=>n.id===id))){const a=pos(skDef(ch,p)),b=pos(s);const ok=rank(ch,p)>0&&!missingPrerequisite(ch,skDef(ch,p));u.strokeStyle=ok?'#ffd27a':'#6a5a48';u.lineWidth=3;u.beginPath();skillWire(a,b,rh).forEach(([px,py],i)=>i?u.lineTo(px,py):u.moveTo(px,py));u.stroke();
    u.fillStyle=ok?'#ffd27a':'#6a5a48';{const w=skillWire(a,b,rh),[ex,ey]=w[w.length-1],[fx,fy]=w[w.length-2],an=Math.atan2(ey-fy,ex-fx),c=Math.cos(an),n=Math.sin(an);u.beginPath();u.moveTo(ex+c*2,ey+n*2);u.lineTo(ex-c*7-n*5,ey-n*7+c*5);u.lineTo(ex-c*7+n*5,ey-n*7-c*5);u.fill();}u.lineWidth=1;}
  for(const s of list){const {cx,cy}=pos(s),r=rank(ch,s.id),why=canLearn(ch,s),sel=S.skSel===s.id;const avail=!why;
    const lockHard=!awOpen(ch,s.tab)||S.lv<skReq(s)||!!missingPrerequisite(ch,s);
    rr(cx-23,cy-23,46,46,7,sel?'#fff0b8':lockHard?'#3a342e':'#5a4c3c',sel?'#ffd23a':avail?'#ffd27a':'#8a7a62');
    u.globalAlpha=lockHard&&!r?0.35:1;u.imageSmoothingEnabled=false;u.drawImage(skIcon(s),cx-19,cy-19,38,38);u.globalAlpha=1;
    if(!s.active){rr(cx-23,cy-23,15,11,3,'rgba(20,30,10,0.85)');txt('P',cx-15.5,cy-14,9,'#c8f0a0','center','900');}
    const kb=SLOT_KEYS.find(k=>ch.keys[k]===s.id);if(kb){const kl=slotKey(kb);u.font='900 10px '+F;const kw=Math.max(15,u.measureText(kl).width+6);rr(cx-23,cy-23,kw,13,3,'rgba(10,12,20,0.9)');txt(kl,cx-23+kw/2,cy-13,10,'#ffffff','center','900');}
    else{const k2=slotPageOpen()&&SLOT_KEYS.find(k=>ch.keys[k+'2']===s.id);if(k2){/* 지금 안 쓰는 묶음에 있는 스킬 */const kl='묶음'+(S.slotPage?1:2)+' '+slotKey(k2);u.font='800 9px '+F;const kw=u.measureText(kl).width+6;rr(cx-23,cy-23,kw,13,3,'rgba(80,60,110,0.92)');txt(kl,cx-23+kw/2,cy-13,9,'#e8dcff','center','800');}}
    rr(cx+8,cy+10,20,16,4,r?'#1a1208':'rgba(26,18,8,0.6)','#c8a050');txt(String(r),cx+18,cy+23,11,r?'#ffe08a':'#8a7a62','center','900');
    hit(cx-23,cy-23,46,46,()=>{if(S.skSel===s.id&&avail)addSP(s.id);else S.skSel=s.id;},[s.name+' '+r+'/'+s.max,why?why:'한 번 더 누르면 +1']);}
  /* 상세 */
  const dx=x+384,dw=w-396;rr(dx,y+72,dw,h-84,8,'#fff8ea','#c8b48a');
  let s=S.skSel&&skDef(ch,S.skSel);if(!s||!list.includes(s))s=list[0];S.skSel=s.id;const r=rank(ch,s.id),why=canLearn(ch,s);
  rr(dx+12,y+84,52,52,8,TABCOL[s.tab][2]);u.drawImage(skIcon(s),dx+16,y+88,44,44);
  txtFit(s.name,dx+74,y+104,dw-86,16,'#3a2a10','900');
  txtFit((s.active?'액티브':'패시브')+' · '+TABS.concat(AW_TABS).find(t=>t[0]===s.tab)[1]+(s.path?' · 「'+s.path+'」':s.branch?' · '+TABS.find(t=>t[0]===s.branch)[1]:'')+' · 레벨 '+r+'/'+s.max,dx+14,y+151,dw-28,12,'#7a6a50','700');
  const detail=[];const line=(t,col,b)=>{for(const l of wrap(t,dw-28,12))detail.push([l,col||'#3a2a10',b||'600']);};
  const elementInfo=SkillElements.text(ch,s);if(elementInfo)line(elementInfo,'#275c91','800');
  line('필요 레벨 '+skReq(s)+(s.pre.concat(s.xpre||[]).length?' · 선행: '+s.pre.concat(s.xpre||[]).map(p=>skDef(ch,p).name+(rank(ch,p)?' ✓':'')).join(', '):''),S.lv>=skReq(s)?'#5a7a3a':'#a8432a','700');
  if(s.active&&s.cost&&rank(ch,s.id)<s.max)line('다음 단계 광 '+skillCost(ch,s,rank(ch,s.id)+1),'#7a5a2a');
  if(s.active){const r=Math.min(40,(ch.st&&ch.st.cdr)||0),cdT=r?+(skCdAt(ch,s)*(1-r/100)).toFixed(2)+'초 (재사용 감소 '+(+r.toFixed(1))+'%)':skCdAt(ch,s)+'초';line(s.cost?('광 '+skillCost(ch,s)+' · 재사용 '+cdT):('재사용 '+cdT),'#7a5a2a','700');}
  if(s.syn.length)line('시너지 '+(s.synEffect||'피해')+' +'+synBonus(ch,s).toFixed(1)+'%','#3a6a8a','800');
  line('현재','#a8943a','900');line(r?s.desc(r):'아직 배우지 않음',r?'#3a2a10':'#a89a80');
  if(r<s.max){line('다음 레벨','#a8943a','900');line(s.desc(r+1),'#5a4a30');}
  line('시너지','#a8943a','900');for(const t of synergyLines(ch,s))line(t,'#3a6a8a');
  if(ch.id==='seon'&&s.active&&rank(ch,'sun')&&s.tab==='atk')line('작은 태양 +'+rank(ch,'sun')*4+'%','#a86a10');
  const detailKey=ch.id+':'+s.id+':'+r;if(skillDetailKey!==detailKey){skillDetailKey=detailKey;skillDetailPage=0;}
  const pageSize=8,pages=Math.max(1,Math.ceil(detail.length/pageSize));skillDetailPage=Math.min(skillDetailPage,pages-1);
  detail.slice(skillDetailPage*pageSize,(skillDetailPage+1)*pageSize).forEach(([t,col,b],i)=>txt(t,dx+14,y+170+i*18,12,col,'left',b));
  if(pages>1){btn(dx+14,y+306,46,20,'이전',()=>{skillDetailPage--;},false,!skillDetailPage);txt((skillDetailPage+1)+' / '+pages,dx+dw/2,y+321,11,'#7a6a50','center');btn(dx+dw-60,y+306,46,20,'다음',()=>{skillDetailPage++;},false,skillDetailPage===pages-1);}
  // Keep key binding and learning controls in their own fixed footer.
  if(s.active&&r){txt('스킬 단축키',dx+14,y+h-92,11,'#7a6a50','left','800');if(slotPageOpen())btn(dx+dw-150,y+h-108,68,22,'묶음 '+(S.slotPage?2:1)+' ⇄',()=>swapSlotPage(),!!S.slotPage);btn(dx+dw-78,y+h-108,64,22,'키 설정',()=>toggleWin('keys'));
    const keyW=(dw-40)/4;SLOT_KEYS.forEach((k,i)=>{const bx=dx+14+i*(keyW+4);btn(bx,y+h-82,keyW,24,'',()=>bindKey(s.id,k),ch.keys[k]===s.id);txtFit(slotKey(k),bx+5,y+h-65,keyW-10,12,'#3a220a','700');});}
  const by=y+h-48;
  btn(dx+14,by,78,28,r?'+1 올리기':'배우기',()=>addSP(s.id),false,!!why);
  btn(dx+98,by,76,28,'−1 회수',()=>refundSP(s.id),false,!ch.sk[s.id]);
  if(why){txtFit(why,dx+180,by+19,dw-190,11,'#a8432a','700');hit(dx+180,by,dw-190,28,null,why);}
}
