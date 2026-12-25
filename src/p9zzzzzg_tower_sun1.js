/* ===== 백 층 등대 — 1탄 「빌린 태양」 어댑터 (기획서 tower-100-gdd-v1 3장 · 7-4 · 7-5) =====
   · 입구: 루센 · 첫 등대 꼭대기(엔딩 뒤) → 계단참. 안내는 넬(원고에서 하멜 할아버지는 1부 1장에 돌아가셨다 — 일지는 넬이 읽어 준다)
   · 실패: 세온·브란 둘 다 쓰러지면(한 사람이 쓰러지면 자동 교대)
   · 전설 세트 「백 층 등대」(Lv200) 6종 + 신화 셋(세온 갈고리 · 브란 사슬 · 반지)
   · 진행·심지·기름은 S.tw(1탄 저장), 일지만 계정 공유 */
XKEYS.push('tw');
TW_HOOK.keeper='넬';
/* K1: tools/mtower-ttk.cjs(1탄, 무적 봇 · 권장 레벨 · 그 레벨 사냥터 장비)로 섬멸층 목표 약 95초에 맞춘 배율 */
TW_K.sun1=2.8;TW_K.boss=1.6;
addEntry('p3c12lusen',{c:60,r:8,to:TW_LOBBY,label:'백 층 등대 · 빛의 계단 (Lv100)',needLv:100,hidden:()=>!chDone('p3c12')});

/* ---------- 전설 세트 「백 층 등대」 Lv200 ---------- */
const TW1_COL=['#fff4d0','#ffb040','#5a2a08'],TW1_MY=['#fbeaff','#c890ff','#4a1a6a'];
{const w=refGear('weapon',200),ht=refGear('hat',200),co=refGear('coat',200),bo=refGear('boots',200),ri=refGear('ring',200),up=(o,f)=>scaleStats(o.stats||{},f);
  const mk=(id,o)=>{ITEMS[id]=Object.assign({type:'equip',who:'any',color:TW1_COL,reqLv:200,legend:true,set:'백 층 등대',exclusive:true,price:0,twSet:true},o);};
  mk('tw_lg_hook',{name:'백 층 등대 · 계단 갈고리',slot:'weapon',who:'seon',icon:'hook',stats:Object.assign(up(w,1.32),{sklv:2,amp:18}),desc:'「백 층 등대」 전설 · 세온 무기 · 50층/80층'});
  mk('tw_lg_chain',{name:'백 층 등대 · 계단 사슬',slot:'weapon',who:'bran',icon:'chain',stats:Object.assign(up(w,1.32),{sklv:2,amp:18}),desc:'「백 층 등대」 전설 · 브란 무기 · 50층/80층'});
  mk('tw_lg_hat',{name:'백 층 등대 · 등대지기 털모자',slot:'hat',icon:'hat',stats:Object.assign(up(ht,1.32),{dr:4,lightRegen:0.3}),desc:'「백 층 등대」 전설 · 모자 · 60층'});
  mk('tw_lg_coat',{name:'백 층 등대 · 기름 밴 외투',slot:'coat',icon:'coat',stats:Object.assign(up(co,1.32),{cdr:9}),desc:'「백 층 등대」 전설 · 옷 · 70층'});
  mk('tw_lg_boots',{name:'백 층 등대 · 이백열네 칸 장화',slot:'boots',icon:'boots',stats:Object.assign(up(bo,1.32),{amp:9,speed:25}),desc:'「백 층 등대」 전설 · 신발 · 40층'});
  mk('tw_lg_ring',{name:'백 층 등대 · 하멜의 등잔 고리',slot:'ring',icon:'ring',stats:Object.assign(up(ri,1.32),{sklv:1,cdr:8,critx:8}),desc:'「백 층 등대」 전설 · 반지 · 30층'});
  const w2=refGear('weapon',240),my=(id,o)=>{ITEMS[id]=Object.assign({type:'equip',color:TW1_MY,mythic:true,exclusive:true,price:0},o);};
  my('tw_my_hook',{name:'꼭대기 등잔 · 갈고리',slot:'weapon',who:'seon',icon:'hook',reqLv:230,myth:'twbeam',stats:Object.assign(scaleStats(w2.stats,1.15),{sklv:2,amp:12,critx:6}),desc:'【신화 능력】 기본 공격 5번째마다 등대 빛줄기가 화면 끝까지 뻗어 공격력 450% 피해, 맞은 적은 4초 동안 받는 피해 +10% · 백 층 등대 90층/100층'});
  my('tw_my_chain',{name:'꼭대기 등잔 · 사슬',slot:'weapon',who:'bran',icon:'chain',reqLv:230,myth:'twwick',stats:Object.assign(scaleStats(w2.stats,1.15),{sklv:2,amp:12,critx:6}),desc:'【신화 능력】 적을 쓰러뜨리면 심지 1(최대 5). 5가 되면 다음 스킬 끝에 둘레 600% 불꽃 · 탑 안에서는 남은 시간 +2초(층마다 최대 +20초) · 백 층 등대 90층/100층'});
  my('tw_my_ring',{name:'백 번째 계단의 고리',slot:'ring',who:'any',icon:'ring',reqLv:200,stats:{hp:2200,def:160,amp:14,sklv:1,bossdmg:10},twRing:true,desc:'【신화 능력】 보스 피해 +10%. HP가 30% 아래로 떨어지면 3초 빛 장막(피해 무효), 재사용 90초 · 백 층 등대 75층'});}
const TW1_SET=['tw_lg_hook','tw_lg_chain','tw_lg_hat','tw_lg_coat','tw_lg_boots','tw_lg_ring'];
function tw1SetN(ch){const seen=new Set();let wpn=false;for(const sl in ch.eq){const id=iid(ch.eq[sl]),it=ITEMS[id];if(!it||!it.twSet||gearBlocked(ch,it))continue;seen.add(it.slot);if(it.slot==='weapon')wpn=true;}return {n:seen.size,wpn};}
{const _calc=calc;calc=function(ch){const st=_calc.apply(this,arguments);if(!st||!ch||!ch.eq)return st;const s=tw1SetN(ch);st.twSet=s.n;
  if(s.n>=2)st.bossdmg=(st.bossdmg||0)+6;if(s.n>=3){st.cdr=(st.cdr||0)+5;st.lightRegen=(st.lightRegen||0)+0.5;}if(s.n>=4){st.twTime=(st.twTime||0)+5;st.dr=(st.dr||0)+5;}
  if(s.n>=5&&s.wpn){st.sklv=(st.sklv||0)+1;st.amp=(st.amp||0)+8;st.twGlow=true;}for(const k in TW_STAT_CAP)if(st[k])st[k]=Math.min(TW_STAT_CAP[k],st[k]);return st;};}
TW_HOOK.onSkill=function(ch,sid){/* 5세트 「등대 불빛」: 15초마다 다음 스킬 피해 +40% */if(ch.st&&ch.st.twGlow&&S.time>=(ch.twGlowT||0)){ch.twGlowT=S.time+15;if(!twRun)twBoostOut=S.time+0.8;else twRun.boost=S.time+0.8;floats.push({x:P.x-6,y:P.y-26,t:'등대 불빛 +40%',life:0.8,col:'#ffe08a'});}
  /* 꼭대기 등잔 · 사슬: 심지 5 → 스킬 끝에 불꽃 */if(typeof mythOf==='function'&&mythOf(ch)==='twwick'&&(ch.twWick||0)>=5){ch.twWick=0;later(0.35,()=>{const c=pc();vfx.push({k:'ring',col:'255,180,80',r0:10,r1:120,t:0.4,T:0.4});burst(c.x,c.y,'#ffb040',30,140);
      for(const e of live())if(Math.hypot(e.x+e.w/2-c.x,e.y+e.h/2-c.y)<120)hitMob(e,6,0,'myth');if(M&&M.tw&&twRun&&twRun.phase==='fight'&&(twRun.wickBack||0)<20){twRun.wickBack=(twRun.wickBack||0)+2;twRun.t=Math.max(0,twRun.t-2);if(twRun.F.type==='rush')twRun.remain+=2;floats.push({x:P.x,y:P.y-30,t:'심지 불꽃 · +2초',life:1,col:'#ffd890'});}});}};
let twBoostOut=0;{const _hm=hitMob;hitMob=function(e,m,kb,tag){if(!(M&&M.tw)&&twBoostOut>S.time)m*=1.4;return _hm(e,m,kb,tag);};}
/* 꼭대기 등잔 · 갈고리: 기본 공격 5번째마다 빛줄기 */
{let n=0;const _sa=startAttack;startAttack=function(step){_sa(step);const ch=A();if(typeof mythOf!=='function'||mythOf(ch)!=='twbeam')return;if(++n%5)return;
  const hb=front(480,22);vfx.push({k:'beam',x:hb.x,y:hb.y,w:hb.w,h:22,t:0.35,T:0.35});burst(hb.x+hb.w/2,hb.y+11,'#fff2a0',14,110);for(const e of live())if(overlap(hb,e)){hitMob(e,4.5,P.face*40,'myth');e.twMarkT=S.time+4;}};}
{const _hv=harvest;harvest=function(e,full){const was=e&&e.gone;_hv(e,full);if(was||!e)return;const ch=A();if(typeof mythOf==='function'&&mythOf(ch)==='twwick'){ch.twWick=Math.min(5,(ch.twWick||0)+1);if(ch.twWick===5)floats.push({x:P.x-4,y:P.y-24,t:'심지 다섯',life:0.8,col:'#ffd890'});}};}
/* 백 번째 계단의 고리: HP 30% 아래 → 3초 빛 장막 (90초) */
{const _hp=hurtPlayer;hurtPlayer=function(d,fx,un,ev){const ch=A();_hp(d,fx,un,ev);if(!ch||ch.down||S.state!=='play')return;const r=ch.eq&&ITEMS[iid(ch.eq.ring)];
  if(r&&r.twRing&&ch.hp>0&&ch.hp<ch.st.hpMax*0.3&&S.time>=(ch.twRingT||0)){ch.twRingT=S.time+90;P.inv=Math.max(P.inv,3);S.flash=0.3;vfx.push({k:'ring',col:'255,240,200',r0:8,r1:40,t:0.5,T:0.5});floats.push({x:P.x-8,y:P.y-26,t:'빛 장막 3초',life:1.2,col:'#fff2c8'});}};}

/* ---------- 층 보상 장비: 고르기는 「지금 조작 중인 사람」 몫, 남은 쪽은 다음 마일스톤 ---------- */
TW_HOOK.gear=function(g){const st=twSt(),other=w=>w==='seon'?'bran':'seon',W=w=>w==='seon'?'tw_lg_hook':'tw_lg_chain',MY=w=>w==='seon'?'tw_my_hook':'tw_my_chain';let id=null;
  if(g==='tw_lg_weapon'){st.gear.w50=P.cur;id=W(P.cur);}else if(g==='tw_lg_weapon2'){id=W(other(st.gear.w50||P.cur));}
  else if(g==='tw_my_weapon'){st.gear.m90=P.cur;id=MY(P.cur);}else if(g==='tw_my_weapon2'){id=MY(other(st.gear.m90||P.cur));}
  else if(ITEMS[g])id=g;if(id)st.gear[id]=1;return id;};
TW_HOOK.shopGear=function(){const st=twSt(),U={tw_lg_ring:30,tw_lg_boots:40,tw_lg_hook:50,tw_lg_chain:50,tw_lg_hat:60,tw_lg_coat:70};return Object.keys(U).filter(id=>st.gear[id]).map(id=>[id,700,'o',1,U[id]]);};
