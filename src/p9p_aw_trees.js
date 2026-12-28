/* ===== 각성 트리 확장 =====
   공격 탭: 빌드 3개 중 하나를 아래 버튼으로 골라 보고, 빌드마다 가지가 갈라지는 9칸 트리.
     Lv30  ·  핵심  ·
     Lv33 보조  ·  강화
     Lv36 연계 숙련 원소
     Lv39 특성  ·  특성2
     Lv42  ·  궁극  ·
   방어·패시브 탭도 각성마다 6~7칸으로 채운다.
   패시브 효과는 종류(pk)로 처리한다:
     skill(지정 스킬 피해 %) · el(원소 효과 세기) · hit(조건부 피해 %) · kill(처치 시 회복·광·재사용) · stat(능력치) · cd(지정 스킬 재사용 감소) */

/* ---------- 패시브 효과 계산 ---------- */
const AWX={};/* id -> 패시브 정의 */
function awxList(ch,pk){const out=[];for(const s of SKILLS[ch.id]){const d=AWX[s.id];if(!d||d.pk!==pk)continue;const l=rank(ch,s.id);if(l>0)out.push([d,l]);}return out;}
function elB(ch,el){let v=0;for(const [d,l] of awxList(ch,'el'))if(!d.el||d.el===el)v+=d.v(l)/100;return v;}
const _tabBonus_x=tabBonus;tabBonus=function(ch,s){let v=_tabBonus_x(ch,s);for(const [d,l] of awxList(ch,'skill'))if(d.ids.includes(s.id))v+=d.v(l);return v;};
const _calc_x=calc;calc=function(ch){const st=_calc_x(ch);const add={};for(const [d,l] of awxList(ch,'stat'))add[d.stat]=(add[d.stat]||0)+d.v(l);
  if(add.hpP)st.hpMax=Math.round(st.hpMax*(1+add.hpP/100));if(add.def)st.def+=Math.round(add.def);if(add.crit)st.crit=Math.min(80,st.crit+add.crit);
  if(add.eva)st.evasion=Math.min(50,st.evasion+add.eva);if(add.lightRegen)st.lightRegen+=add.lightRegen;if(add.spd)st.spd+=add.spd/100;
  if(add.skdmg)st.skdmg=(st.skdmg||0)+add.skdmg;if(add.cdr)st.cdr=(st.cdr||0)+add.cdr;st.hpRegP=add.regen||0;st.awDrp=add.drp||0;
  ch.hp=Math.min(ch.hp,st.hpMax);return st;};
/* 초당 HP 회복 */
const _updateTQ_x=updateTQ;updateTQ=function(dt){_updateTQ_x(dt);if(S.state!=='play')return;const ch=A();if(ch&&ch.st&&ch.st.hpRegP&&ch.hp>0&&ch.hp<ch.st.hpMax)ch.hp=Math.min(ch.st.hpMax,ch.hp+ch.st.hpMax*ch.st.hpRegP/100*dt);};
/* 받는 피해 감소 */
const _hurtPlayer_x=hurtPlayer;hurtPlayer=function(dmg,x,un,inner){const ch=A();if(ch&&ch.st&&ch.st.awDrp)dmg*=1-Math.min(30,ch.st.awDrp)/100;return _hurtPlayer_x(dmg,x,un,inner);};
/* 조건부 피해 */
const COND={boss:e=>e.boss||e.fboss||e.elite||e.gb,burn:e=>e.burnT>0,burn3:e=>burnN(e)>=3,chill:e=>e.chillT>0,frozen:e=>iced(e),shock:e=>e.shockT>0,ink:e=>e.inkT>0,
  mark:e=>e.markT>S.time,stun:e=>e.stun>0.2||swaying(e),bound:e=>bound(e),vuln:e=>vuln(e)>0,wind:e=>e.windT>0,low:e=>e.hp<e.hpMax*0.4,full:e=>e.hp>=e.hpMax*0.9,any:()=>true};
const _hitMob_x=hitMob;hitMob=function(e,m,kb,tag){if(e&&!e.gone){const ch=A();let a=0;for(const [d,l] of awxList(ch,'hit'))if(COND[d.cond](e))a+=d.v(l);if(a)m*=1+a/100;}return _hitMob_x(e,m,kb,tag);};
/* 처치 효과 (상태를 harvest 전에 읽는다) */
const _harvest_x=harvest;harvest=function(e,full){const was=e.gone,ch=A(),fx=was?[]:awxList(ch,'kill').filter(([d])=>COND[d.cond](e));_harvest_x(e,full);if(was||e.noReward)return;
  for(const [d,l] of fx){const v=d.v(l);if(d.what==='hp')ch.hp=Math.min(ch.st.hpMax,ch.hp+ch.st.hpMax*v/100);else if(d.what==='L')ch.L=Math.min(Lmx(ch),ch.L+v);else if(d.what==='cd')for(const k in ch.cd)ch.cd[k]=Math.max(0,ch.cd[k]-v);}};
/* 지정 스킬 재사용 감소 */
const _useSkill_x=useSkill;useSkill=function(slot){const ch=A(),sid=ch.keys[slot],b=sid?(ch.cd[sid]||0):0;_useSkill_x(slot);if(!sid||(ch.cd[sid]||0)<=b)return;
  let v=0;for(const [d,l] of awxList(ch,'cd'))if(d.ids.includes(sid))v+=d.v(l);if(v)ch.cd[sid]=Math.max(0.3,ch.cd[sid]-v);};

/* ---------- 정의 도우미 ---------- */
function NEWSK(who,tab,branch,o,extra){const el=o.el||'guard';const s=SK(Object.assign({id:o.id,max:20,tab,branch,row:0,col:0,pre:[],xpre:[],syn:[],drawn:1,el,col0:EL[el].c,sh:o.sh,name:o.name,ic:o.ic||'star',
  active:!!o.cd,cost:o.cost||0,cd:o.cd||0,desc:o.desc},extra||{}));SKILLS[who].push(s);
  if(o.fx){TRAIT[o.id]=o.fx;TRAIT_IX=null;}if(o.pk)AWX[o.id]=o;else AWP[o.id]=Object.assign({who,tab,slot:'x'},o);return s;}
const SKD=(who,id)=>SKILLS[who].find(s=>s.id===id);
function place(who,id,row,col,pre,extra){const s=SKD(who,id);if(!s)throw Error('aw tree: no skill '+id);Object.assign(s,{row,col,pre:pre||[],xpre:[]},extra||{});return s;}
const pcF=v=>(Math.round(v*10)/10)+'%';

/* ---------- 공격 빌드: 4칸 더 + 가지 배치 ---------- */
/* [강화(패시브), 연계(액티브), 원소(패시브), 특성2(패시브)] */
const BUILD_X={
 seon:{
  aw1:[
   [{name:'번개 갈래',ic:'bolt',pk:'skill',ids:['s1_lens','s1_prism'],v:l=>l*3,desc:l=>'번쩍 고리·프리즘 부채 피해 +'+pcF(l*3)},
    {name:'번개 구슬',sh:'구슬',ic:'orb',cost:26,cd:8,f:'summon',m:150,ml:10,dur:6,tick:0.5,desc:l=>'6초 동안 번개 구슬이 가까운 적을 0.5초마다 '+pc2(150+l*10)+' · 감전'},
    {name:'정전기',ic:'spark',pk:'trait',el:'shock',fx:{shockP:l=>l*1.5,arcP:l=>l*2},desc:l=>'번개가 튈 확률 +'+pcF(l*1.5)+' · 튄 번개 피해 +'+pcF(l*2)},
    {name:'과충전',ic:'bolt',pk:'hit',cond:'shock',v:l=>8+l*1.5,desc:l=>'감전된 적에게 피해 +'+pcF(8+l*1.5)}],
   [{name:'굵은 심지',ic:'flame',pk:'skill',ids:['s1b_core','s1b_act'],v:l=>l*3,desc:l=>'심지불 던지기·기름 웅덩이 피해 +'+pcF(l*3)},
    {name:'불꽃 회오리',sh:'회오리',ic:'swirl',cost:26,cd:5,f:'nova',m:280,ml:17,r:120,desc:l=>'둘레에 불꽃을 돌려 '+pc2(280+l*17)+' · 화상'},
    {name:'기름 먹인 천',ic:'drop',pk:'trait',el:'fire',fx:{burnT:l=>l*0.1,burnCap:l=>(l>=7)+(l>=14)+(l>=20)},desc:l=>'화상이 '+(5+(l>=7)+(l>=14)+(l>=20))+'겹까지 쌓인다 (레벨 7·14·20에 한 겹씩) · 화상 시간 +'+(l*0.1).toFixed(1)+'초'},
    {name:'타오르는 길',ic:'flame',pk:'trait',fx:{burnHit:l=>1+l*0.15},desc:l=>'화상 한 겹마다 그 적에게 피해 +'+pcF(1+l*0.15)+' · 여덟 겹까지'}],
   [{name:'날카로운 안개',ic:'snow',pk:'skill',ids:['s1c_core','s1c_act'],v:l=>l*3,desc:l=>'물안개 화살·서리 고리 피해 +'+pcF(l*3)},
    {name:'얼음 창',sh:'얼음창',ic:'beam',cost:24,cd:4,f:'proj',m:420,ml:26,len:260,stacks:2,desc:l=>'멀리 꿰뚫는 얼음 창 '+pc2(420+l*26)+' · 냉기 2중첩'},
    {name:'한기',ic:'snow',pk:'trait',el:'frost',fx:{iceBack:l=>l*0.9,iceT:l=>l*1.5},desc:l=>'얼음이 깨질 때 모인 피해를 '+pcF(l*0.9)+'p 더 돌려준다 · 빙결 시간 +'+pcF(l*1.5)},
    {name:'깨지는 얼음',ic:'spark',pk:'trait',fx:{iceShard:l=>1,iceP:l=>l*3,iceL:l=>l*0.35},desc:l=>'깨진 얼음이 튀어 둘레에 냉기 2중첩 · 깨짐 피해 +'+pcF(l*3)+' · 깨질 때마다 광 +'+(l*0.35).toFixed(1)}]],
  aw2:[
   [{name:'한낮 렌즈',ic:'sun',pk:'skill',ids:['s2_give','s2a_act'],v:l=>l*3,desc:l=>'정오의 빛살·햇무리 피해 +'+pcF(l*3)},
    {name:'태양 창',sh:'태양창',ic:'tower',cost:32,cd:7,f:'pillar',m:950,ml:60,w:80,dist:140,desc:l=>'앞에 빛기둥 '+pc2(950+l*60)+' · 태양빛'},
    {name:'열기',ic:'flame',pk:'el',el:'sun',v:l=>l*2.5,desc:l=>'태양 폭발 추가 피해 +'+pcF(l*2.5)},
    {name:'그림자 없는 시간',ic:'sun',pk:'hit',cond:'boss',v:l=>10+l*1.5,desc:l=>'보스·정예에게 피해 +'+pcF(10+l*1.5)}],
   [{name:'물때',ic:'wave',pk:'skill',ids:['s2b_core','s2b_act'],v:l=>l*3,desc:l=>'물결 밀기·소용돌이 피해 +'+pcF(l*3)},
    {name:'물기둥',sh:'물기둥',ic:'drop',cost:30,cd:6,f:'pillar',m:900,ml:55,w:90,dist:130,desc:l=>'앞에 물기둥 '+pc2(900+l*55)+' · 취약'},
    {name:'찬 물',ic:'snow',pk:'el',el:'water',v:l=>l*3,fx:{waterAct:l=>l},desc:l=>'취약 효과 +'+pcF(l*3)+' · 취약한 적의 공격도 '+pcF(l)+' 느려진다'},
    {name:'밀물의 숨',ic:'wave',pk:'kill',cond:'vuln',what:'hp',v:l=>1+l*0.1,desc:l=>'취약한 적을 쓰러뜨리면 HP +'+pcF(1+l*0.1)}],
   [{name:'날 선 바람',ic:'fan',pk:'skill',ids:['s2w_core','s2w_act'],v:l=>l*3,desc:l=>'갯바람 베기·회오리 피해 +'+pcF(l*3)},
    {name:'돌풍 화살',sh:'돌풍',ic:'fan',cost:24,cd:3,f:'fan',m:220,ml:14,n:5,desc:l=>'바람 화살 5갈래 · 각 '+pc2(220+l*14)+' · 끌어당김'},
    {name:'바람길',ic:'wave',pk:'stat',stat:'spd',v:l=>l*0.5,fx:{windStun:l=>l*4},desc:l=>'바람 기절 시간 +'+pcF(l*4)+' · 이동 속도 +'+pcF(l*0.5)},
    {name:'바다 매',ic:'star',pk:'hit',cond:'stun',v:l=>8+l*1.5,desc:l=>'기절한 적에게 피해 +'+pcF(8+l*1.5)}]],
  aw3:[
   [{name:'더 큰 해',ic:'orb',pk:'skill',ids:['s3_hand','s3_three'],v:l=>l*3,desc:l=>'건네는 해·세 세계를 도는 해 피해 +'+pcF(l*3)},
    {name:'해 그물',sh:'해그물',ic:'rain',cost:34,cd:6,f:'rain',m:380,ml:24,n:8,dur:1.2,desc:l=>'작은 해 8개가 쏟아짐 · 각 '+pc2(380+l*24)+' · 태양빛'},
    {name:'해의 열',ic:'flame',pk:'trait',el:'sun',fx:{sunLess:l=>l>=10?1:0,sunWide:l=>l*2},desc:l=>'태양 폭발 넓이 +'+pcF(l*2)+' · 레벨 10부터 태양빛이 네 겹만 쌓여도 터진다'},
    {name:'나눠 준 빛',ic:'sun',pk:'trait',fx:{sunL:l=>1+l*0.2},desc:l=>'태양 폭발이 일어나면 광 +'+(1+l*0.2).toFixed(1)+' (1초에 한 번)'}],
   [{name:'밝은 별',ic:'starfall',pk:'skill',ids:['s3b_core','s3b_act'],v:l=>l*3,desc:l=>'별똥·별자리 잇기 피해 +'+pcF(l*3)},
    {name:'북극성',sh:'북극성',ic:'star',cost:36,cd:7,f:'nearest',m:1400,ml:80,r:260,splash:70,desc:l=>'가까운 적에게 큰 별 '+pc2(1400+l*80)+' · 둘레에 절반 · 감전'},
    {name:'천둥 구름',ic:'bolt',pk:'trait',el:'shock',fx:{arcN:l=>(l>=10)+(l>=20),arcP:l=>l*2},desc:l=>'번개가 '+(2+(l>=10)+(l>=20))+'명에게 튄다 (레벨 10·20에 한 명씩) · 혼자인 적에게는 레벨 10부터 두 번 · 튄 번개 피해 +'+pcF(l*2)},
    {name:'별자리',ic:'spark',pk:'trait',fx:{link:l=>1.5+l*0.35},desc:l=>'감전된 적은 둘레의 감전된 적 하나마다 피해를 +'+pcF(1.5+l*0.35)+' 더 받는다 · 넷까지, 보스는 혼자여도 넷으로 센다'}],
   [{name:'짙은 손',ic:'shadowh',pk:'skill',ids:['s3c_core','s3c_act'],v:l=>l*3,desc:l=>'그림자 손·에코의 목소리 피해 +'+pcF(l*3)},
    {name:'메아리 고리',sh:'메아리',ic:'loop',cost:30,cd:5,f:'nova',m:500,ml:30,r:140,mark:6,desc:l=>'둘레 '+pc2(500+l*30)+' · 6초 표식'},
    {name:'긴 그림자',ic:'shadowh',pk:'hit',cond:'mark',v:l=>8+l*1.5,desc:l=>'표식 남은 적에게 피해 +'+pcF(8+l*1.5)},
    {name:'이름 부르기',ic:'bell',pk:'trait',fx:{shadowTwice:l=>10+l*1.5},desc:l=>'그림자가 '+pcF(10+l*1.5)+' 확률로 한 번 더 따라 때린다'}]]},
 bran:{
  aw1:[
   [{name:'굵은 고리',ic:'chainx',pk:'skill',ids:['b1_writ','b1_levy'],v:l=>l*3,desc:l=>'집행 사슬·연쇄 징수 피해 +'+pcF(l*3)},
    {name:'휘감기',sh:'휘감기',ic:'loop',cost:24,cd:5,f:'nova',m:320,ml:19,r:120,bind:2.5,desc:l=>'사슬을 휘둘러 둘레 '+pc2(320+l*19)+' · 2.5초 묶음'},
    {name:'조인 사슬',ic:'chainx',pk:'el',el:'bind',v:l=>l*4,desc:l=>'조이기 추가 피해 +'+pcF(l*4)},
    {name:'압류 집행',ic:'hammer',pk:'kill',cond:'bound',what:'hp',v:l=>1+l*0.1,desc:l=>'묶인 적을 쓰러뜨리면 HP +'+pcF(1+l*0.1)}],
   [{name:'달군 인두',ic:'stampf',pk:'skill',ids:['b1b_core','b1_tag'],v:l=>l*3,desc:l=>'붉은 인장·압류 딱지 피해 +'+pcF(l*3)},
    {name:'낙인 부채',sh:'낙인',ic:'fan',cost:22,cd:3,f:'fan',m:230,ml:14,n:5,desc:l=>'달군 인장 5갈래 · 각 '+pc2(230+l*14)+' · 화상'},
    {name:'봉랍',ic:'drop',pk:'el',el:'fire',v:l=>l*4,desc:l=>'화상 피해 +'+pcF(l*4)},
    {name:'불 도장',ic:'flame',pk:'hit',cond:'burn3',v:l=>8+l*1.5,desc:l=>'화상이 세 겹 이상 쌓인 적에게 피해 +'+pcF(8+l*1.5)}],
   [{name:'무거운 손잡이',ic:'mace',pk:'skill',ids:['b1c_core','b1c_act'],v:l=>l*3,desc:l=>'철퇴 내려치기·땅 고르기 피해 +'+pcF(l*3)},
    {name:'돌개 철퇴',sh:'돌개',ic:'swirl',cost:26,cd:6,f:'field',m:140,ml:9,dur:3,tick:0.3,w:120,desc:l=>'3초 동안 철퇴를 돌려 앞 0.3초마다 '+pc2(140+l*9)+' · 강타'},
    {name:'울림',ic:'bell',pk:'hit',cond:'stun',v:l=>8+l*1.5,desc:l=>'기절한 적에게 피해 +'+pcF(8+l*1.5)},
    {name:'쓰러뜨림',ic:'hammer',pk:'trait',fx:{smashCd:l=>l*0.075,smashP:l=>l*2},desc:l=>'강타 간격 -'+(l*0.075).toFixed(2)+'초 · 강타 피해 +'+pcF(l*2)}]],
  aw2:[
   [{name:'진한 먹',ic:'drop',pk:'skill',ids:['b2a_core','b2a_act'],v:l=>l*3,desc:l=>'먹물 사슬·먹물 웅덩이 피해 +'+pcF(l*3)},
    {name:'먹 비',sh:'먹비',ic:'rain',cost:30,cd:6,f:'rain',m:300,ml:18,n:10,dur:1.5,desc:l=>'먹물 방울 10개 · 각 '+pc2(300+l*18)+' · 먹물 독'},
    {name:'스미는 먹',ic:'drop',pk:'trait',fx:{inkCap:l=>l*0.05,inkP:l=>l*2},desc:l=>'먹물 독이 '+(2+l*0.05).toFixed(2)+'배까지 세진다 · 먹물 독 피해 +'+pcF(l*2)},
    {name:'얼룩',ic:'ledgerx',pk:'hit',cond:'ink',v:l=>6+l*1.5,desc:l=>'먹물 묻은 적에게 피해 +'+pcF(6+l*1.5)}],
   [{name:'쇳덩이',ic:'flame',pk:'skill',ids:['b2b_core','b2b_act'],v:l=>l*3,desc:l=>'열석 던지기·달군 사슬 피해 +'+pcF(l*3)},
    {name:'화산탄',sh:'화산탄',ic:'starfall',cost:32,cd:6,f:'multi',m:480,ml:28,n:6,desc:l=>'가까운 적 6에게 달군 돌 '+pc2(480+l*28)+' · 화상'},
    {name:'숯불',ic:'flame',pk:'trait',el:'fire',fx:{ember:l=>20+l*2.5,burnP:l=>l*2},desc:l=>'화상이 꺼져도 숯이 남아 3초 더 '+pcF(20+l*2.5)+' 세기로 탄다 · 화상 피해 +'+pcF(l*2)},
    {name:'녹는 쇠',ic:'hammer',pk:'trait',fx:{burnSplash:l=>10+l},desc:l=>'화상이 다섯 겹인 적을 화염 스킬로 맞히면 쇳물이 튀어 둘레 넷에게 그 타격의 '+pcF(10+l)+' · 둘레에 적이 없으면 그 절반을 더 준다'}],
   [{name:'정확한 눈금',ic:'scale',pk:'skill',ids:['b2_clear','b2_offset'],v:l=>l*3,desc:l=>'저울질·상계 피해 +'+pcF(l*3)},
    {name:'추 떨어뜨리기',sh:'추',ic:'hammer',cost:30,cd:7,f:'pillar',m:1000,ml:60,w:90,dist:110,stun:1,desc:l=>'앞에 무거운 추 '+pc2(1000+l*60)+' · 1초 기절'},
    {name:'공정',ic:'guardx',pk:'trait',fx:{shieldDr:l=>l*0.4,shieldUp:l=>2+l*0.5},desc:l=>'보호막이 있는 동안 받는 피해 -'+pcF(l*0.4)+' · 주는 피해 +'+pcF(2+l*0.5)},
    {name:'청산',ic:'ledgerx',pk:'trait',fx:{guardPop:l=>300+l*20},desc:l=>'수호 보호막이 가득 차면 둘레에 '+pc2(300+l*20)+' (4초에 한 번 · 보호막은 남는다)'}]],
  aw3:[
   [{name:'얼음 고리',ic:'snow',pk:'skill',ids:['b3_bond','b3a_act'],v:l=>l*3,desc:l=>'얼음 보증·눈보라 고리 피해 +'+pcF(l*3)},
    {name:'빙하 내려치기',sh:'빙하',ic:'hammer',cost:36,cd:7,f:'pillar',m:1300,ml:75,w:100,dist:100,freeze:1.5,desc:l=>'앞을 얼음으로 내려쳐 '+pc2(1300+l*75)+' · 1.5초 빙결'},
    {name:'한파',ic:'snow',pk:'trait',el:'frost',fx:{iceT:l=>l*2,iceTaken:l=>3+l*0.45},desc:l=>'빙결 시간 +'+pcF(l*2)+' · 언 적과 냉기로 흔들리는 보스가 받는 피해 +'+pcF(3+l*0.45)},
    {name:'깨진 사슬',ic:'chainx',pk:'trait',fx:{iceFlow:l=>24+l*1.6,iceHp:l=>l*0.1},desc:l=>'얼음이 깨지면 가까운 넷에게 깨짐 피해의 '+pcF(24+l*1.6)+'가 흐른다 · 혼자인 적은 그만큼 더 받는다 · 깨질 때마다 HP +'+pcF(l*0.1)}],
   [{name:'번쩍이는 서명',ic:'bolt',pk:'skill',ids:['b3_sign','b3b_act'],v:l=>l*3,desc:l=>'천둥 서명·번개 연대 피해 +'+pcF(l*3)},
    {name:'천둥 도장',sh:'도장',ic:'stampf',cost:34,cd:6,f:'nearest',m:1100,ml:65,r:240,splash:90,desc:l=>'가까운 적에게 벼락 도장 '+pc2(1100+l*65)+' · 둘레에 절반 · 감전'},
    {name:'번개 잉크',ic:'spark',pk:'trait',el:'shock',fx:{shockP:l=>l*1.2,arcCharge:l=>1+l*0.15},desc:l=>'번개가 튈 확률 +'+pcF(l*1.2)+' · 튈 때마다 하나씩 모여 (열까지) 다음 천둥 서명·천둥 도장 피해가 하나마다 +'+pcF(1+l*0.15)},
    {name:'벼락 확인',ic:'bolt',pk:'trait',fx:{shockUp:l=>4+l*0.6,shockBoss:l=>4+l*0.6},desc:l=>'감전된 적에게 피해 +'+pcF(4+l*0.6)+' · 보스·정예면 +'+pcF(4+l*0.6)+' 더'}],
   [{name:'긴 사슬',ic:'chainx',pk:'skill',ids:['b3e_core','b3_cosign'],v:l=>l*3,desc:l=>'한 줄 사슬·연대보증 피해 +'+pcF(l*3)},
    {name:'함께 끌기',sh:'끌기',ic:'loop',cost:30,cd:5,f:'chain',m:520,ml:30,n:6,bind:1.5,desc:l=>'사슬이 적 사이를 6번 튐 · 각 '+pc2(520+l*30)+' · 1.5초 묶음'},
    {name:'같이 진 짐',ic:'guardx',pk:'stat',stat:'drp',v:l=>l*0.5,desc:l=>'받는 피해 -'+pcF(l*0.5)},
    {name:'돌려받는 몫',ic:'scale',pk:'kill',cond:'bound',what:'hp',v:l=>1+l*0.1,desc:l=>'묶인 적을 쓰러뜨리면 HP +'+pcF(1+l*0.1)}]]}};
const XSLOT=['boost','act2','elp','sig2'];
for(const who of ['seon','bran'])for(const tab of ['aw1','aw2','aw3'])AW_PATHS[who][tab].forEach((b,pi)=>{
  const ids={};for(const [id,d] of Object.entries(AWP))if(d.who===who&&d.tab===tab&&d.bk===b.k&&d.slot)ids[d.slot]=id;
  const br='atk'+pi,ext={branch:br,bk:b.k,path:b.n};
  BUILD_X[who][tab][pi].forEach((o,i)=>{const id=who[0]+tab[2]+b.k+'_'+XSLOT[i];o.id=id;NEWSK(who,tab,br,Object.assign({el:b.el},o),ext);if(!o.pk)AWP[id]=Object.assign(AWP[id],{bk:b.k,pi,slot:'act2'});ids[XSLOT[i]]=id;});
  place(who,ids.core,0,1,[],ext);
  place(who,ids.act,1,0,[ids.core],ext);place(who,ids.boost,1,2,[ids.core],ext);
  place(who,ids.act2,2,0,[ids.act],ext);place(who,ids.mas,2,1,[ids.act,ids.boost],ext);place(who,ids.elp,2,2,[ids.boost],ext);
  place(who,ids.sig,3,0,[ids.act2],ext);place(who,ids.sig2,3,2,[ids.elp],ext);
  place(who,ids.ult,4,1,[ids.mas],ext);});

/* 공격 줄기마다 한 번 더 직접 사용할 수 있는 연계기. 5 액티브 / 5 패시브. */
const AW_COMBO_NAMES={seon:[['잔광 폭발','불씨 파동','서리 폭발'],['정오의 파문','포말 폭발','돌풍의 눈'],['해의 파문','별무리','그림자 파동']],
 bran:[['사슬 파문','달군 파문','진동파'],['먹물 파문','용암 파동','저울 파문'],['빙하 파문','낙뢰 파문','서약 파문']]};
for(const who of ['seon','bran'])for(const tab of ['aw1','aw2','aw3'])AW_PATHS[who][tab].forEach((b,pi)=>{
  const list=SKILLS[who].filter(s=>s.tab===tab&&s.bk===b.k&&s.branch==='atk'+pi),at=(row,col)=>list.find(s=>s.row===row&&s.col===col);
  const core=at(0,1),mas=at(2,1),act2=at(2,0),elp=at(2,2),ult=at(4,1);
  const name=AW_COMBO_NAMES[who][+tab[2]-1][pi],id=who[0]+tab[2]+b.k+'_combo';
  const combo=NEWSK(who,tab,'atk'+pi,{id,name,sh:name.slice(0,3),ic:act2.ic,el:b.el,cost:26+(+tab[2]-1)*8,cd:7,
    f:'nova',m:240+(+tab[2]-1)*180,ml:15+(+tab[2]-1)*9,r:105+(+tab[2]-1)*10,
    desc:l=>'주변 적에게 '+pc2(240+(+tab[2]-1)*180+l*(15+(+tab[2]-1)*9))+' 피해 · '+EL[b.el].n+' 효과'},
    {bk:b.k,path:b.n});place(who,id,3,1,[act2.id,mas.id],{bk:b.k,path:b.n});
  ult.pre=[combo.id];
  AWP[id].slot='combo';AWP[id].bk=b.k;AWP[id].pi=pi;
  core.syn=[[act2.id,2],[mas.id,1]];
  const act=at(1,0);act.syn=[[core.id,3],[at(1,2).id,1]];
  act2.syn=[[act.id,3],[elp.id,1]];
  combo.syn=[[core.id,2],[mas.id,2]];
  ult.syn=[[act2.id,2],[combo.id,2]];
});

/* ---------- 방어 · 패시브 탭 채우기 ---------- */
const HP=l=>l*1,REG=l=>l*0.03,DEF=l=>l*3;
function SIDE(who,tab,branch,rows){/* rows: [id or def, row, col, pre] */
  for(const [o,row,col,pre] of rows){let id=o;if(typeof o==='object'){id=o.id;if(!SKD(who,id))NEWSK(who,tab,branch,o);}place(who,id,row,col,pre||[]);}}
const stP=(id,name,ic,stat,v,desc,el)=>({id,name,ic,pk:'stat',stat,v,desc,el:el||'guard'});
/* ---------- 방어·패시브 탭 효과 목록 (1탄·2탄 함께 씀) ----------
   한 캐릭터 안에서 같은 효과가 두 번 나오지 않게 고른다. fx 의 뜻은 p9zzzzzt0_aw_passives.js 에 있다 */
const FXP=(()=>{const n=(a,b)=>l=>a+l*b,s1=v=>(Math.round(v*10)/10),p2=v=>(Math.round(v*100)/100)+'%';
 return {
  critD:k=>({fx:{critD:n(0,k)},d:l=>'치명타 피해 +'+pcF(l*k)}),
  all:(a,b)=>({fx:{allUp:n(a,b)},d:l=>'모든 피해 +'+pcF(a+l*b)+' (다른 스킬 피해 %와 따로 곱한다)'}),
  cross:(a,b)=>({fx:{crossUp:n(a,b)},d:l=>'다른 차수의 스킬로 바꿔 쓰면 4초 동안 피해 +'+pcF(a+l*b)}),
  fresh:()=>({fx:{freshUp:n(10,1.25)},d:l=>'HP가 90% 넘게 남은 적에게 피해 +'+pcF(10+l*1.25)+' · 보스는 싸움을 시작하고 15초 동안'}),
  far:()=>({fx:{farUp:n(4,.7)},d:l=>'멀리 떨어진 적에게 피해 +'+pcF(4+l*.7)}),
  lone:()=>({fx:{loneUp:n(5,.5)},d:l=>'둘레에 다른 적이 없는 적에게 피해 +'+pcF(5+l*.5)}),
  two:(a,b)=>({fx:{twoUp:n(a,b)},d:l=>'상태이상이 두 가지 이상 걸린 적에게 피해 +'+pcF(a+l*b)}),
  status:(t,a,b)=>({fx:{statT:n(0,t),statUp:n(a,b)},d:l=>'상태이상 시간 +'+pcF(l*t)+' · 상태이상 걸린 적에게 피해 +'+pcF(a+l*b)}),
  stun:k=>({fx:{stunP:n(0,1.5),swayT:n(0,.05),swayP:n(2,k)},d:l=>'기절·빙결 시간 +'+pcF(l*1.5)+' · 보스 흔들림 +'+(l*.05).toFixed(1)+'초 · 기절하거나 흔들리는 적이 받는 피해 +'+pcF(2+l*k)}),
  bell:()=>({fx:{bellUp:n(30,3)},d:l=>'6초마다 종이 울려 다음 스킬 피해 +'+pcF(30+l*3)}),
  nine:()=>({fx:{nineUp:n(30,3)},d:l=>'스킬을 여섯 번 쓰면 다음 스킬 피해 +'+pcF(30+l*3)}),
  heavy:()=>({fx:{heavyUp:n(5,.65)},d:l=>'재사용이 5초 넘는 무거운 스킬의 피해 +'+pcF(5+l*.65)}),
  combo:()=>({fx:{comboUp:n(.3,.05)},d:l=>'같은 적을 이어서 맞힐 때마다 피해 +'+p2(.3+l*.05)+' · 여덟 번까지 (3초 쉬면 사라짐)'}),
  dash:()=>({fx:{dashUp:n(3,.65)},d:l=>'대시한 뒤 4초 동안 피해 +'+pcF(3+l*.65)}),
  bright:()=>({fx:{brightUp:n(5,.85)},d:l=>'광을 많이 쥐고 있을수록 피해가 오른다 · 가득 차면 +'+pcF(5+l*.85)}),
  react:()=>({fx:{reactUp:n(2.5,.525),reactP:n(0,1)},d:l=>'원소 반응이 일어나면 5초 동안 피해 +'+pcF(2.5+l*.525)+' · 반응 피해 +'+pcF(l)}),
  repay:()=>({fx:{repayUp:n(2.5,.475)},d:l=>'빚을 갚거나 덜어 낸 뒤 6초 동안 피해 +'+pcF(2.5+l*.475)}),
  elAmp:()=>({fx:{elAmp:n(5,1)},d:l=>'모든 원소 효과 +'+pcF(5+l)+' (숙련과 더한다)'}),
  ultCd:()=>({fx:{ultCd:n(0,1)},d:l=>'궁극기 재사용 -'+pcF(l)}),
  claim:()=>({fx:{claimP:n(0,1.5)},d:l=>'광 물약과 청구로 얻는 광 +'+pcF(l*1.5)}),
  hitL:()=>({fx:{hitL:n(.2,.03),claimP:n(0,1)},d:l=>'평타가 맞을 때마다 광 +'+(.2+l*.03).toFixed(1)+' · 광 물약으로 얻는 광 +'+pcF(l)}),
  bossHp:(a,b)=>({fx:{killHp:n(a,b)},d:l=>'적을 쓰러뜨리거나 보스를 열다섯 번 맞힐 때마다 HP +'+p2(a+l*b)}),
  bossL:()=>({fx:{killL:n(2,.3)},d:l=>'적을 쓰러뜨리거나 보스를 열 번 맞힐 때마다 광 +'+s1(2+l*.3)}),
  calm:()=>({fx:{calmHp:n(.5,.1),regHp:n(0,.02)},d:l=>'4초 동안 맞지 않으면 1초마다 HP '+pcF(.5+l*.1)+' 회복 · 맞는 중에는 '+p2(l*.02)}),
  lowHeal:()=>({fx:{lowHeal:n(10,.9)},d:l=>'HP가 40% 아래로 떨어지면 3초 동안 HP '+pcF(10+l*.9)+' 회복 (45초에 한 번)'}),
  debtHeal:()=>({fx:{debtHeal:n(10,1)},d:l=>'HP가 35% 아래로 떨어지면 빚 10을 지고 HP '+pcF(10+l)+' 회복 (45초에 한 번)'}),
  repayHp:()=>({fx:{repayHp:n(.05,.01)},d:l=>'갚거나 덜어 낸 빚 1마다 HP +'+(.05+l*.01).toFixed(2)+'%'}),
  spendHp:()=>({fx:{spendHp:n(1,.2)},d:l=>'광을 100 쓸 때마다 HP +'+pcF(1+l*.2)}),
  ultRegen:()=>({fx:{ultRegen:n(.5,.1)},d:l=>'궁극기를 쓰면 5초 동안 1초마다 HP '+pcF(.5+l*.1)+' 회복'}),
  rise:()=>({fx:{riseHp:n(10,1)},d:l=>'쓰러질 피해를 받으면 쓰러지지 않고 HP '+pcF(10+l)+'로 일어선다 (150초에 한 번)'}),
  swapShield:()=>({fx:{swapShield:n(5,.6)},d:l=>'교대해 들어오면 5초 동안 최대 HP '+pcF(5+l*.6)+' 보호막 (10초에 한 번)'}),
  halfShield:()=>({fx:{halfShield:n(6,.6)},d:l=>'광이 절반 아래로 떨어지면 6초 동안 최대 HP '+pcF(6+l*.6)+' 보호막 (15초에 한 번)'}),
  debtShield:()=>({fx:{debtShield:n(6,.6)},d:l=>'빚이 40을 넘으면 6초 동안 최대 HP '+pcF(6+l*.6)+' 보호막 (15초에 한 번)'}),
  burnUpShield:()=>({fx:{upShield:n(6,.6)},d:l=>'「타오름」이 켜지면 6초 동안 최대 HP '+pcF(6+l*.6)+' 보호막'}),
  upLong:()=>({fx:{upT:n(0,.15),upP:n(0,.4)},d:l=>'「타오름」 시간 +'+(l*.15).toFixed(1)+'초 · 「타오름」의 피해 증가 +'+pcF(l*.4)+'p'}),
  evade:w=>({fx:{evadeL:n(2,.3),[w==='dr'?'evadeDr':'evadeUp']:n(2,w==='dr'?.4:.5)},d:l=>'회피율 +'+pcF(l*.3)+' · 공격을 피하면 광 +'+s1(2+l*.3)+', 3초 동안 '+(w==='dr'?'받는 피해 -'+pcF(2+l*.4):'피해 +'+pcF(2+l*.5))}),
  afterHit:(a,b)=>({fx:{hitDr:n(a,b)},d:l=>'맞은 뒤 3초 동안 받는 피해 -'+pcF(a+l*b)}),
  callus:()=>({fx:{callusDr:n(1,.1)},d:l=>'맞을 때마다 6초 동안 받는 피해 -'+pcF(1+l*.1)+' · 네 번까지 쌓인다'}),
  bossDr:k=>({fx:{bossDr:n(0,k)},d:l=>'보스·정예에게 받는 피해 -'+pcF(l*k)}),
  farDr:()=>({fx:{farDr:n(2,.4)},d:l=>'멀리 떨어진 적에게 받는 피해 -'+pcF(2+l*.4)}),
  shotDr:()=>({fx:{shotDr:n(3,.6)},d:l=>'날아오는 공격에 받는 피해 -'+pcF(3+l*.6)}),
  statDr:(a,b)=>({fx:{statDr:n(a,b)},d:l=>'상태이상 걸린 적에게 받는 피해 -'+pcF(a+l*b)}),
  lowDr:()=>({fx:{lowDr:n(3,.45)},d:l=>'HP가 절반 아래면 받는 피해 -'+pcF(3+l*.45)}),
  dashDr:()=>({fx:{dashDr:n(3,.45)},d:l=>'대시한 뒤 3초 동안 받는 피해 -'+pcF(3+l*.45)}),
  swapDr:()=>({fx:{swapDr:n(4,.6)},d:l=>'교대하면 들어온 사람이 5초 동안 받는 피해 -'+pcF(4+l*.6)}),
  debtDr:()=>({fx:{debtDr:n(.4,.055)},d:l=>'빚 10마다 받는 피해 -'+p2(.4+l*.055)+' · 빚 100까지'}),
  lightDr:()=>({fx:{lightDr:n(2,.4)},d:l=>'광이 절반 넘게 차 있으면 받는 피해 -'+pcF(2+l*.4)}),
  nearDr:()=>({fx:{nearDr:n(2,.4)},d:l=>'가까이 붙은 적에게 받는 피해 -'+pcF(2+l*.4)}),
  counter:()=>({fx:{counter:n(250,20)},d:l=>'맞으면 둘레에 반격 '+pc2(250+l*20)+' · 반격에 맞은 적에게 4초 표식 (2초에 한 번)'})};})();
const trP=(id,name,ic,f,el,more)=>Object.assign({id,name,ic,pk:'trait',fx:f.fx,desc:f.d,el:el||'guard'},more||{});
/* 옛 각성 패시브 가운데 효과를 바꾼 칸: 옛 피해 % 는 tabBonus(p4b)에서 뺐다 */
function reFx(who,id,f){TRAIT[id]=f.fx;TRAIT_IX=null;SKD(who,id).desc=f.d;}
reFx('seon','s1_hone',FXP.critD(2));reFx('seon','s2_equinox',FXP.cross(3,.65));reFx('bran','b2_settle',FXP.repay());
SKD('bran','b1_seal').desc=l=>'적을 쓰러뜨리거나 보스를 열다섯 번 맞힐 때마다 브란의 HP +'+(1+l*0.1).toFixed(1)+'%';
{const f=FXP.debtDr();reFx('bran','b1d_hold',f);delete AWP.b1d_hold.drp;}
/* 세온 1차 */
SIDE('seon','aw1','def',[['s1_tower',0,1],
 [stP('s1d_skin','빛 비늘','guardx','hpP',HP,l=>'최대 HP +'+pcF(HP(l))),1,0,['s1_tower']],
 [trP('s1d_breath','숨 고르기','drop',FXP.calm()),1,2,['s1_tower']],
 ['s1d_veil',2,0,['s1d_skin']],['s1d_lens',2,2,['s1d_breath']],
 [trP('s1d_feet','흔들림 없는 발','star',FXP.afterHit(4,0.4)),3,1,['s1d_veil','s1d_lens']],
 [{id:'s1d_wall',name:'등대의 장벽',sh:'장벽',ic:'tower',cost:30,cd:30,f:'aura',m:0,ml:0,dur:6,tick:1,heal:1,dr:35,shieldP:8,shieldL:0.4,el:'guard',desc:l=>'6초 동안 받는 피해 -35% · 보호막 최대 HP '+pcF(8+l*0.4)+' · 1초마다 HP 1% 회복'},4,1,['s1d_feet']]]);
SIDE('seon','aw1','pas',[['s1_wick',0,1],
 [stP('s1p_eye','맑은 눈','eye','crit',l=>l*0.75,l=>'치명타 확률 +'+pcF(l*0.75),'sun'),1,0,['s1_wick']],
 [stP('s1p_gather','빛 모으기','sun','lightRegen',l=>l*0.06,l=>'광 회복 +'+(l*0.06).toFixed(2)+'/초','sun'),1,2,['s1_wick']],
 ['s1_hone',2,1,['s1p_eye','s1p_gather']],
 [stP('s1p_feet','날랜 발','wave','spd',l=>l*0.6,l=>'이동 속도 +'+pcF(l*0.6),'wind'),3,0,['s1_hone']],
 [trP('s1p_save','심지 아끼기','flame',FXP.ultCd(),'fire'),3,2,['s1_hone']],
 [trP('s1p_first','첫 등불','tower',FXP.fresh(),'sun'),4,1,['s1p_feet','s1p_save']]]);
/* 세온 2차 */
SIDE('seon','aw2','def',[['s2c_core',0,1],['s2_watch',1,0,['s2c_core']],
 [stP('s2d_salt','소금 갑옷','guardx','def',l=>l*5,l=>'방어 +'+l*5),1,2,['s2c_core']],
 [trP('s2d_eye','밤 눈','eye',FXP.evade('dr'),null,{pk:'stat',stat:'eva',v:l=>l*0.3}),2,0,['s2_watch']],
 ['s2c_sig',2,2,['s2d_salt']],
 [trP('s2d_keep','파수꾼의 끈기','bell',FXP.bossHp(0.5,0.05)),3,1,['s2d_eye','s2c_sig']],
 ['s2c_ult',4,1,['s2d_keep']]]);
SIDE('seon','aw2','pas',[['s2_unlent',0,1],
 [trP('s2p_tide','조수 읽기','wave',FXP.status(1.5,2,0.4),'water'),1,0,['s2_unlent']],
 [trP('s2p_dawn','새벽 공기','sun',FXP.claim(),'sun'),1,2,['s2_unlent']],
 ['s2_equinox',2,1,['s2p_tide','s2p_dawn']],
 [trP('s2p_noon','한낮의 눈','eye',FXP.stun(0.5),'sun'),3,0,['s2_equinox']],
 [trP('s2p_bell','제때 울리는 종','bell',FXP.bell(),'sun'),3,2,['s2_equinox']],
 [trP('s2p_long','긴 낮','sun',FXP.all(2,0.6),'sun'),4,1,['s2p_noon','s2p_bell']]]);
/* 세온 3차 */
SIDE('seon','aw3','def',[['s3_tag',0,1],
 [trP('s3d_hand','손 맞잡기','guardx',FXP.swapShield()),1,0,['s3_tag']],
 [trP('s3d_warm','따뜻한 빛','sun',FXP.lowHeal(),'sun'),1,2,['s3_tag']],
 ['s3_pillar',2,0,['s3d_hand']],
 [trP('s3d_armor','해의 갑옷','guardx',FXP.bossDr(0.5),'sun'),2,2,['s3d_warm']],
 ['s3d_hug',3,1,['s3_pillar','s3d_armor']],
 [{id:'s3d_never',name:'꺼지지 않는 해',sh:'꺼짐X',ic:'sun',cost:50,cd:45,f:'aura',m:300,ml:18,dur:6,tick:1,r:120,dr:50,shieldP:12,shieldL:0.5,el:'sun',desc:l=>'6초 동안 받는 피해 -50% · 보호막 최대 HP '+pcF(12+l*0.5)+' · 1초마다 둘레 '+pc2(300+l*18)},4,1,['s3d_hug']]]);
SIDE('seon','aw3','pas',[['s3_nokeep',0,1],
 [trP('s3p_eye','세 세계의 눈','eye',FXP.elAmp(),'sun'),1,0,['s3_nokeep']],
 [trP('s3p_flow','흐르는 빛','sun',FXP.react(),'sun'),1,2,['s3_nokeep']],
 [trP('s3p_step','가벼운 걸음','wave',FXP.dash(),'wind'),2,0,['s3p_eye']],
 [trP('s3p_body','빌리지 않은 몸','guardx',FXP.halfShield(),'sun'),2,2,['s3p_flow']],
 [stP('s3p_turn','다시 도는 해','swirl','cdr',l=>l*0.5,l=>'모든 스킬 재사용 -'+pcF(l*0.5),'sun'),3,1,['s3p_step','s3p_body']],
 [trP('s3p_mine','내 것인 빛','sun',FXP.bright(),'sun'),4,1,['s3p_turn']]]);
/* 브란 1차 */
SIDE('bran','aw1','def',[['b1_seal',0,1],
 [stP('b1d_hide','두꺼운 가죽','guardx','hpP',HP,l=>'최대 HP +'+pcF(HP(l))),1,0,['b1_seal']],
 [trP('b1d_breath','빚진 숨','drop',FXP.repayHp()),1,2,['b1_seal']],
 ['b1d_coat',2,0,['b1d_hide']],['b1d_hold',2,2,['b1d_breath']],
 [stP('b1d_legs','버티는 다리','hammer','def',l=>l*4,l=>'방어 +'+l*4),3,1,['b1d_coat','b1d_hold']],
 [{id:'b1d_shield',name:'쇠 장부 방패',sh:'방패',ic:'ledgerx',cost:28,cd:30,f:'aura',m:0,ml:0,dur:6,tick:0,dr:20,shieldP:15,shieldL:0.5,el:'guard',desc:l=>'6초 동안 받는 피해 -20% · 보호막 최대 HP '+pcF(15+l*0.5)},4,1,['b1d_legs']]]);
SIDE('bran','aw1','pas',[['b1_book',0,1],
 [stP('b1p_eye','집행관의 눈','eye','crit',l=>l*0.75,l=>'치명타 확률 +'+pcF(l*0.75),'bind'),1,0,['b1_book']],
 [trP('b1p_arm','팔 힘','hammer',FXP.far(),'crush'),1,2,['b1_book']],
 [trP('b1p_body','튼튼한 몸','guardx',FXP.dashDr(),'crush'),2,1,['b1p_eye','b1p_arm']],
 [stP('b1p_walk','징수 걸음','wave','spd',l=>l*0.6,l=>'이동 속도 +'+pcF(l*0.6),'bind'),3,0,['b1p_body']],
 [stP('b1p_quick','빠른 집행','loop','cdr',l=>l*0.4,l=>'모든 스킬 재사용 -'+pcF(l*0.4),'bind'),3,2,['b1p_body']],
 [trP('b1p_debt','받을 빚','ledgerx',FXP.bossL(),'bind'),4,1,['b1p_walk','b1p_quick']]]);
/* 브란 2차 */
SIDE('bran','aw2','def',[['b2_joint',0,1],
 [trP('b2d_callus','굳은살','hammer',FXP.callus()),1,0,['b2_joint']],
 [trP('b2d_fee','덧빛 방패','guardx',FXP.debtShield()),1,2,['b2_joint']],
 ['b2c_act',2,1,['b2d_callus','b2d_fee']],
 [trP('b2d_back','되갚는 손','scale',FXP.counter()),3,0,['b2c_act']],
 [trP('b2d_breath','장부 숨','drop',FXP.debtHeal()),3,2,['b2c_act']],
 [{id:'b2d_scale',name:'무거운 저울',sh:'저울',ic:'scale',cost:36,cd:30,f:'aura',m:200,ml:12,dur:8,tick:1,r:110,dr:35,reflect:40,el:'guard',desc:l=>'8초 동안 받는 피해 -35% · 맞으면 받은 피해 '+(40+l*3)+'% 되돌림 · 1초마다 둘레 '+pc2(200+l*12)},4,1,['b2d_back','b2d_breath']]]);
SIDE('bran','aw2','pas',[['b2_nofee',0,1],
 [trP('b2p_eye','먹 읽기','eye',FXP.two(2.5,0.475),'ink'),1,0,['b2_nofee']],
 [trP('b2p_hand','계산 빠른 손','loop',FXP.combo(),'ink'),1,2,['b2_nofee']],
 ['b2_settle',2,1,['b2p_eye','b2p_hand']],
 [trP('b2p_body','장부 무게','guardx',FXP.heavy(),'guard'),3,0,['b2_settle']],
 [stP('b2p_light','이자 없는 빛','sun','lightRegen',l=>l*0.06,l=>'광 회복 +'+(l*0.06).toFixed(2)+'/초','sun'),3,2,['b2_settle']],
 [trP('b2p_power','결산의 힘','scale',FXP.all(2,0.5),'guard'),4,1,['b2p_body','b2p_light']]]);
/* 브란 3차 */
SIDE('bran','aw3','def',[['b3_back',0,1],
 [trP('b3d_body','보증인의 몸','guardx',FXP.farDr()),1,0,['b3_back']],
 [trP('b3d_sign','단단한 서명','stampf',FXP.statDr(1,0.3)),1,2,['b3_back']],
 ['b3c_core',2,1,['b3d_body','b3d_sign']],
 [trP('b3d_bear','함께 버팀','guardx',FXP.swapDr()),3,0,['b3c_core']],
 [trP('b3d_breath','숨은 힘','drop',FXP.ultRegen()),3,2,['b3c_core']],
 [{id:'b3d_last',name:'끝까지 선 자',sh:'끝까지',ic:'guardx',cost:50,cd:45,f:'aura',m:0,ml:0,dur:6,tick:1,heal:2,dr:50,shieldP:10,shieldL:0.5,el:'guard',desc:l=>'6초 동안 받는 피해 -50% · 보호막 최대 HP '+pcF(10+l*0.5)+' · 1초마다 HP 2% 회복'},4,1,['b3d_bear','b3d_breath']]]);
SIDE('bran','aw3','pas',[['b3_nextyr',0,1],
 [trP('b3p_eye','보증인의 눈','eye',FXP.critD(1.6),'bind'),1,0,['b3_nextyr']],
 [trP('b3p_light','다음 해의 빛','sun',FXP.elAmp(),'sun'),1,2,['b3_nextyr']],
 [trP('b3p_walk','먼 길','wave',FXP.status(2,2,0.3),'bind'),2,0,['b3p_eye']],
 [trP('b3p_names','세 이름의 무게','scale',FXP.stun(0.35),'guard'),2,2,['b3p_light']],
 [trP('b3p_quick','미리 쓴 서명','stampf',FXP.nine(),'bind'),3,1,['b3p_walk','b3p_names']],
 [trP('b3p_power','갚을 수 있는 힘','hammer',FXP.lone(),'bind'),4,1,['b3p_quick']]]);
/* 새 패시브에도 그림 아이콘 · 방어/패시브 탭의 옛 스킬은 그대로 */
for(const who of ['seon','bran'])for(const s of SKILLS[who])if(AWX[s.id]){s.drawn=1;s.col0=EL[s.el||'guard'].c;}
/* 선행이 끊긴 스킬 정리 */
for(const who of ['seon','bran'])for(const s of SKILLS[who])s.pre=s.pre.filter(p=>SKD(who,p));

/* ---------- 고른 빌드 판정: atk0~2 가지 ---------- */
awPathOf=function(ch,tab){for(const p of AW_PATHS[ch.id][tab]){if(SKILLS[ch.id].some(s=>s.tab===tab&&s.bk===p.k&&rank(ch,s.id)>0))return p;}return null;};

/* ---------- 트리 갈아엎음: 각성 SP 한 번 더 돌려줌 ---------- */
function awTreeMigrate(){if(S.state==='title')return;S.awpv=S.awpv||{};for(const id of ['seon','bran']){const ch=C[id];if(!ch||S.awpv[id]>=3)continue;if(S.awpv[id]!==2)continue;let n=0;
  const aw=new Set(SKILLS[id].filter(s=>/^aw/.test(s.tab)).map(s=>s.id));for(const k of Object.keys(ch.sk))if(aw.has(k)){n+=ch.sk[k];delete ch.sk[k];}
  for(const k of Object.keys(ch.keys||{}))if(ch.keys[k]&&aw.has(ch.keys[k]))ch.keys[k]=null;ch.spFree+=n;S.awpv[id]=3;calc(ch);if(n)logMsg(ch.name+' · 각성 트리가 넓어져 각성 SP '+n+'을 돌려받았다','#ffe08a');}}
const _updateTQ_t=updateTQ;updateTQ=function(dt){_updateTQ_t(dt);awTreeMigrate();};
/* 새 게임·옛 세이브(v1 이전)는 v2 이관 뒤 바로 v3 표시 */

/* ---------- 스킬 창: 공격 탭은 빌드 하나씩 ---------- */
const _drawSkillWin_t=drawSkillWin;drawSkillWin=function(){
  const atk=S.skPage==='aw'&&(S.skBranch||'atk')==='atk';if(!atk)return _drawSkillWin_t();
  const ch=A(),tab=S.skStage||'aw1',builds=AW_PATHS[ch.id][tab]||[],chosen=awPathOf(ch,tab);
  if(S.skBuildFor!==ch.id+tab){S.skBuildFor=ch.id+tab;S.skBuild=chosen?builds.indexOf(chosen):0;}
  const bi=clamp(S.skBuild||0,0,builds.length-1);S.skBranch='atk'+bi;try{_drawSkillWin_t();}finally{S.skBranch='atk';}
  const x=150,y=40;rr(x+14,y+38,90,26,6,skTabCol('atk'),'#7a5a2a');txt(skTabLabel('atk'),x+59,y+56,13,'#ffffff','center','800');
  builds.forEach((b,i)=>{const bx=x+20+i*116,on=i===bi,mine=chosen&&chosen.k===b.k,lock=chosen&&!mine;
    rr(bx,y+410,110,20,5,on?EL[b.el].c[1]:'rgba(20,16,12,0.9)',mine?'#ffe08a':on?'#fff2c8':'#6a5a48');
    txt((mine?'✓ ':lock?'🔒 ':'')+'「'+b.n+'」',bx+55,y+424,11,on?'#1a1208':lock?'#8a7a62':EL[b.el].c[0],'center','900');
    hit(bx,y+410,110,20,()=>{S.skBuild=i;S.skSel=null;},['「'+b.n+'」 빌드 · '+EL[b.el].n,b.d,mine?'고른 빌드':lock?'다른 빌드를 골랐다 · 스킬 초기화로 바꿀 수 있다':'첫 점수를 넣는 빌드 하나만 배울 수 있다']);});};
