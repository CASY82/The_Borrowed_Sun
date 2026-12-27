/* ===== 2탄 · 새벽 각성 1~3차 (사용자 결정 2026-12-11: 상한 Lv250 + 1탄과 같은 각성) =====
   1탄 세온·브란과 같은 틀을 그대로 쓴다.
   - 각성마다 공격 탭에 빌드 셋(하나만 고름), 빌드마다 10칸 + 연계기: 핵심 → 보조·강화 → 연계·숙련·원소 → 특성·연계기·특성2 → 궁극
   - 방어 7칸 · 패시브 7칸 · 「동료 버프」 10칸(1탄의 소환 자리)
   - 줄 레벨 aw1 30~42 · aw2 70~86 · aw3 100~150, 시험 퀘스트를 마치고 쉬는 곳에서 각성
   2026-12-22 다시 설계(사용자 요청): 공격·방어·패시브는 모두 새벽 고유(혼자 써도 온전함), 동료를 돕는 칸(pk:'mate')은 「동료 버프」 탭에만 둔다.
   궁극기는 「타오름」(up:[초, 새벽 피해 +%])을 켠다. 각성 스킬을 쓰면 고른 동료의 빛이 다시 차오르는 것은 그대로. */
AW_NAME.seon=['','벌어진 원','매듭지기','건넨 해'];
AW_PATHS.seon={
 aw1:[{k:'b0',n:'숯 원',el:'fire',d:'손바닥의 숯 원을 던지고 태운다. 화상이 겹겹이 쌓인다'},{k:'b1',n:'반딧불',el:'shock',d:'손끝에서 흩어진 빛 알갱이. 적 사이를 튀며 감전'},{k:'b2',n:'새벽 물때',el:'water',d:'새벽녘 찬 바닷물. 느리고 취약하게 만든다'}],
 aw2:[{k:'b0',n:'렌즈 박자',el:'sun',d:'손바닥에 모은 빛을 박자에 맞춰 쏜다. 태양빛을 쌓고 다른 태양 스킬로 터뜨린다'},{k:'b1',n:'짙은 밤',el:'ink',d:'해 뜨기 바로 전, 가장 짙은 밤을 푼다. 오래 묻을수록 세지는 독'},{k:'b2',n:'새벽 바람',el:'wind',d:'해보다 먼저 부는 바람. 끌어모으고 기절시킨다'}],
 aw3:[{k:'b0',n:'건넨 해',el:'sun',d:'새벽이 키운 작은 해. 태양빛을 쌓고 다른 태양 스킬로 터뜨린다'},{k:'b1',n:'매듭 실',el:'bind',d:'풀린 손가락의 빛 실. 제자리에 묶고, 다른 속박 스킬로 조인다'},{k:'b2',n:'긴 그림자',el:'shadow',d:'해가 낮을 때 가장 긴 새벽의 그림자. 표식을 남기고 따라 때린다'}]};
const pc9=v=>Math.round(v)+'%',pf9=v=>(Math.round(v*10)/10)+'%';
const MATE9={dmg:'동료가 주는 피해',hp:'동료 최대 HP',dr:'동료가 받는 피해 −',decay:'동료 빛이 썩기까지'};
/* 동료 쪽 패시브(pk:'mate'): stat dmg·hp·dr·decay */
function g2AwMate(stat,e){let v=0;if(!g2On())return 0;for(const [d,l] of awxList(C.seon,'mate')){if(d.stat===stat)v+=d.v(l);}return v;}
const OWN_COND=(cond,nm,base,per)=>({pk:'hit',cond,v:l=>base+l*per,desc:l=>nm+' 적에게 새벽 피해 +'+pf9(base+l*per)});

/* ---------- 공격 빌드 (빌드마다 10칸 + 연계기) ---------- */
/* [핵심, 보조, 숙련 이름, 특성, 궁극, 강화, 연계, 원소, 특성2, 연계기 이름] */
const DB9={
 aw1:[
  [{name:'숯 원 던지기',sh:'숯원',ic:'flame',cost:14,cd:0.8,f:'proj',m:230,ml:15,len:230,desc:l=>'손바닥의 숯 원을 던져 '+pc9(230+l*15)+' · '+BURN_RULE},
   {name:'불붙은 고리',sh:'고리',ic:'loop',cost:24,cd:5,f:'nova',m:180,ml:11,r:110,desc:l=>'둘레에 숯 원을 그려 '+pc9(180+l*11)+' · 화상'},'숯 원',
   {name:'식지 않는 손',ic:'flame',pk:'trait',fx:{burnHit:l=>1.6+l*0.3},desc:l=>'화상 한 겹마다 그 적에게 새벽 피해 +'+pf9(1.6+l*0.3)+' · 여덟 겹까지'},
   {name:'타오르는 원',sh:'원',ic:'sun',cost:50,cd:18,f:'field',m:200,ml:14,dur:5,tick:0.5,w:220,up:[10,25],desc:l=>'5초 동안 앞 넓은 바닥에 원이 탄다 · 0.5초마다 '+pc9(200+l*14)+' · 10초 동안 새벽 피해 +25%'},
   {name:'짙은 숯',ic:'flame',pk:'skill',v:l=>l*3,desc:l=>'숯 원 던지기·불붙은 고리 피해 +'+pf9(l*3)},
   {name:'숯 기둥',sh:'숯기둥',ic:'tower',cost:30,cd:7,f:'pillar',m:850,ml:55,w:80,dist:150,desc:l=>'앞에 숯불 기둥 '+pc9(850+l*55)+' · 화상'},
   {name:'오래 타는 숯',ic:'drop',pk:'trait',el:'fire',fx:{burnT:l=>l*0.1,burnP:l=>l*3},desc:l=>'화상 시간 +'+(l*0.1).toFixed(1)+'초 · 화상 피해 +'+pf9(l*3)},
   {name:'불씨 나눔',ic:'sun',pk:'kill',cond:'burn',what:'L',v:l=>1+Math.floor(l/7),desc:l=>'화상 입은 적이 쓰러지면 불씨가 가까운 셋에게 두 겹씩 옮겨붙는다 · 광 +'+(1+Math.floor(l/7))},'숯불 파문'],
  [{name:'반딧불 튀기기',sh:'반딧',ic:'spark',cost:14,cd:0.7,f:'chain',m:200,ml:13,n:4,desc:l=>'반딧불이 적 사이를 '+'4번 튀며 각 '+pc9(200+l*13)+' · 감전'},
   {name:'반딧불 떼',sh:'떼',ic:'orb',cost:26,cd:8,f:'summon',m:150,ml:10,dur:6,tick:0.5,desc:l=>'6초 동안 반딧불 떼가 가까운 적을 0.5초마다 '+pc9(150+l*10)+' · 감전'},'반딧불',
   {name:'반짝이는 손끝',ic:'spark',pk:'stat',stat:'crit',v:l=>l*0.6,desc:l=>'치명타 확률 +'+pf9(l*0.6)},
   {name:'밤바다 반딧불',sh:'밤바다',ic:'starfall',cost:50,cd:18,f:'rain',m:320,ml:22,n:12,dur:2,up:[10,25],desc:l=>'2초 동안 반딧불 12개가 떨어짐 · 각 '+pc9(320+l*22)+' · 10초 동안 새벽 피해 +25%'},
   {name:'밝은 꽁무니',ic:'bolt',pk:'skill',v:l=>l*3,desc:l=>'반딧불 튀기기·반딧불 떼 피해 +'+pf9(l*3)},
   {name:'반딧불 부채',sh:'부채',ic:'fan',cost:22,cd:3,f:'fan',m:190,ml:12,n:6,desc:l=>'앞으로 반딧불 6갈래 · 각 '+pc9(190+l*12)+' · 감전'},
   {name:'찌릿한 빛',ic:'spark',pk:'el',el:'shock',v:l=>l*3,desc:l=>'감전이 옆으로 튈 확률 +'+pf9(l*3)},
   {name:'감전 셈',ic:'bolt',pk:'hit',cond:'shock',v:l=>8+l*1.5,desc:l=>'감전된 적에게 새벽 피해 +'+pf9(8+l*1.5)},'반딧불 파문'],
  [{name:'새벽 물살',sh:'물살',ic:'wave',cost:14,cd:0.8,f:'proj',m:210,ml:13,len:240,kb:120,desc:l=>'앞으로 짠 물살 '+pc9(210+l*13)+' · 밀쳐 냄 · '+WATER_RULE},
   {name:'물결 고리',sh:'물결',ic:'snow',cost:24,cd:5,f:'nova',m:160,ml:10,r:110,desc:l=>'둘레 '+pc9(160+l*10)+' · 취약'},'새벽 물살',
   Object.assign({name:'차가운 물때',ic:'wave'},OWN_COND('vuln','취약한',8,1.5)),
   {name:'밀려드는 새벽 바다',sh:'새벽바다',ic:'snow',cost:50,cd:20,f:'nova',m:600,ml:40,r:200,vt:8,up:[10,25],desc:l=>'넓게 '+pc9(600+l*40)+' · 8초 취약 · 10초 동안 새벽 피해 +25%'},
   {name:'짠 물',ic:'wave',pk:'skill',v:l=>l*3,desc:l=>'새벽 물살·물결 고리 피해 +'+pf9(l*3)},
   {name:'물살 창',sh:'물살창',ic:'beam',cost:24,cd:4,f:'proj',m:420,ml:26,len:260,desc:l=>'멀리 꿰뚫는 물살 창 '+pc9(420+l*26)+' · 취약'},
   {name:'짙은 물기',ic:'snow',pk:'el',el:'water',v:l=>l*3,fx:{waterAct:l=>l},desc:l=>'취약 효과 +'+pf9(l*3)+' · 취약한 적의 공격도 '+pf9(l)+' 느려진다'},
   {name:'부서지는 물결',ic:'spark',pk:'kill',cond:'vuln',what:'cd',v:l=>0.3+l*0.02,desc:l=>'취약한 적을 쓰러뜨리면 모든 재사용 −'+(0.3+l*0.02).toFixed(2)+'초'},'물살 파문']],
 aw2:[
  [{name:'렌즈 빛살',sh:'빛살',ic:'beam',cost:20,cd:0.9,f:'proj',m:380,ml:22,len:250,desc:l=>'앞을 꿰뚫는 렌즈 빛 '+pc9(380+l*22)+' · '+SUN_RULE},
   {name:'박자 고리',sh:'박자',ic:'sun',cost:30,cd:6,f:'nova',m:300,ml:18,r:130,up:[6,30],desc:l=>'둘레 '+pc9(300+l*18)+' · 태양빛 · 6초 동안 새벽 피해 +30%'},'렌즈 박자',
   {name:'한 박자 먼저',ic:'sun',pk:'trait',fx:{sunKeep:l=>l>=10?2:1,sunP:l=>l*2},desc:l=>'태양이 폭발한 뒤에도 태양빛이 '+(l>=10?2:1)+'겹 남는다 (레벨 10부터 두 겹) · 폭발 추가 피해 +'+pf9(l*2)},
   {name:'해를 멈추는 렌즈',sh:'멈춤',ic:'tower',cost:60,cd:22,f:'screen',m:900,ml:60,up:[12,35],desc:l=>'화면 전체 '+pc9(900+l*60)+' · 태양빛 · 12초 동안 새벽 피해 +35%'},
   {name:'한낮 렌즈',ic:'sun',pk:'skill',v:l=>l*3,desc:l=>'렌즈 빛살·박자 고리 피해 +'+pf9(l*3)},
   {name:'태양 창',sh:'태양창',ic:'tower',cost:32,cd:7,f:'pillar',m:950,ml:60,w:80,dist:140,desc:l=>'앞에 빛기둥 '+pc9(950+l*60)+' · 태양빛'},
   {name:'열기',ic:'flame',pk:'trait',el:'sun',fx:{sunNext:l=>6+l*0.9},desc:l=>'태양이 폭발한 뒤 2초 동안 새벽 피해 +'+pf9(6+l*0.9)},
   {name:'그림자 없는 시간',ic:'sun',pk:'hit',cond:'boss',v:l=>10+l*1.5,desc:l=>'보스·정예에게 새벽 피해 +'+pf9(10+l*1.5)},'렌즈 파문'],
  [{name:'밤 긋기',sh:'밤긋기',ic:'drop',cost:16,cd:0.9,f:'proj',m:370,ml:22,len:200,desc:l=>'앞으로 짙은 밤을 그어 '+pc9(370+l*22)+' · '+INK_RULE},
   {name:'밤 웅덩이',sh:'웅덩이',ic:'drop',cost:26,cd:7,f:'field',m:80,ml:6,dur:5,tick:0.5,w:170,desc:l=>'5초 동안 앞 바닥에 먹물 · 0.5초마다 '+pc9(80+l*6)+' · 먹물 독'},'짙은 밤',
   {name:'밤을 걷는 손',ic:'ledgerx',pk:'kill',cond:'ink',what:'L',v:l=>1+Math.floor(l/5),desc:l=>'먹물 묻은 적을 쓰러뜨리면 광 +'+(1+Math.floor(l/5))},
   {name:'해 뜨기 바로 전',sh:'밤끝',ic:'ledgerx',cost:58,cd:22,f:'screen',m:900,ml:60,up:[10,25],desc:l=>'화면 전체에 먹물 '+pc9(900+l*60)+' · 10초 동안 새벽 피해 +25%'},
   {name:'진한 밤',ic:'drop',pk:'skill',v:l=>l*3,desc:l=>'밤 긋기·밤 웅덩이 피해 +'+pf9(l*3)},
   {name:'밤비',sh:'밤비',ic:'rain',cost:30,cd:6,f:'rain',m:300,ml:18,n:10,dur:1.5,desc:l=>'먹물 방울 10개 · 각 '+pc9(300+l*18)+' · 먹물 독'},
   {name:'스미는 밤',ic:'drop',pk:'trait',fx:{inkCap:l=>l*0.05,inkP:l=>l*2},desc:l=>'먹물 독이 '+(2+l*0.05).toFixed(2)+'배까지 세진다 · 먹물 독 피해 +'+pf9(l*2)},
   {name:'얼룩 세기',ic:'ledgerx',pk:'hit',cond:'ink',v:l=>6+l*1.5,desc:l=>'먹물 묻은 적에게 새벽 피해 +'+pf9(6+l*1.5)},'밤의 파문'],
  [{name:'새벽 바람',sh:'바람',ic:'fan',cost:18,cd:0.8,f:'proj',m:360,ml:21,len:190,h:40,desc:l=>'앞을 바람으로 갈라 '+pc9(360+l*21)+' · '+WIND_RULE},
   {name:'이른 회오리',sh:'회오리',ic:'swirl',cost:28,cd:6,f:'field',m:110,ml:8,dur:3,tick:0.3,w:140,pull:1,desc:l=>'3초 동안 회오리가 적을 끌어모으며 0.3초마다 '+pc9(110+l*8)+' · 휩쓸림'},'새벽 바람',
   Object.assign({name:'맞바람',ic:'wave'},OWN_COND('wind','바람에 휩쓸린',10,1.5)),
   {name:'바다를 건너는 바람',sh:'건너기',ic:'swirl',cost:58,cd:22,f:'screen',m:850,ml:58,pullAll:1,stun:1.5,up:[10,25],desc:l=>'화면 전체에 폭풍 '+pc9(850+l*58)+' · 끌어당김 · 1.5초 기절 · 10초 동안 새벽 피해 +25%'},
   {name:'날 선 바람',ic:'fan',pk:'skill',v:l=>l*3,desc:l=>'새벽 바람·이른 회오리 피해 +'+pf9(l*3)},
   {name:'돌풍 화살',sh:'돌풍',ic:'fan',cost:24,cd:3,f:'fan',m:220,ml:14,n:5,desc:l=>'바람 화살 5갈래 · 각 '+pc9(220+l*14)+' · 끌어당김'},
   {name:'바람길',ic:'wave',pk:'stat',stat:'spd',v:l=>l*0.5,fx:{windStun:l=>l*4},desc:l=>'바람 기절 시간 +'+pf9(l*4)+' · 이동 속도 +'+pf9(l*0.5)},
   {name:'바다 매',ic:'star',pk:'hit',cond:'stun',v:l=>8+l*1.5,desc:l=>'기절한 적에게 새벽 피해 +'+pf9(8+l*1.5)},'돌풍의 눈']],
 aw3:[
  [{name:'건네는 작은 해',sh:'작은해',ic:'orb',cost:24,cd:1.0,f:'nearest',m:600,ml:34,r:240,splash:60,desc:l=>'가까운 적에게 작은 해 '+pc9(600+l*34)+' · 둘레에 절반 · '+SUN_RULE},
   {name:'셋이 도는 해',sh:'세 해',ic:'swirl',cost:36,cd:7,f:'multi',m:480,ml:28,n:6,desc:l=>'가까운 적 6에게 해 '+pc9(480+l*28)+' · 태양빛'},'건넨 해',
   {name:'두 손에 쥔 해',ic:'sun',pk:'stat',stat:'skdmg',v:l=>l*1.5,desc:l=>'모든 스킬 피해 +'+pf9(l*1.5)},
   {name:'봄',sh:'봄',ic:'sun',cost:62,cd:26,f:'screen',m:1200,ml:80,up:[10,25],desc:l=>'화면 전체 '+pc9(1200+l*80)+' · 태양빛 · 10초 동안 새벽 피해 +25%'},
   {name:'더 큰 해',ic:'orb',pk:'skill',v:l=>l*3,desc:l=>'건네는 작은 해·셋이 도는 해 피해 +'+pf9(l*3)},
   {name:'해 그물',sh:'해그물',ic:'rain',cost:34,cd:6,f:'rain',m:380,ml:24,n:8,dur:1.2,desc:l=>'작은 해 8개가 쏟아짐 · 각 '+pc9(380+l*24)+' · 태양빛'},
   {name:'해의 열',ic:'flame',pk:'trait',el:'sun',fx:{sunLess:l=>l>=10?1:0,sunWide:l=>l*2},desc:l=>'태양 폭발 넓이 +'+pf9(l*2)+' · 레벨 10부터 태양빛이 네 겹만 쌓여도 터진다'},
   {name:'나눠 준 빛',ic:'sun',pk:'trait',fx:{sunL:l=>1+l*0.2},desc:l=>'태양 폭발이 일어나면 광 +'+(1+l*0.2).toFixed(1)+' (1초에 한 번)'},'해의 파문'],
  [{name:'매듭 실 던지기',sh:'실',ic:'loop',cost:22,cd:1.0,f:'proj',m:600,ml:34,len:170,bind:1.5,pull:1,desc:l=>'빛 실을 뻗어 '+pc9(600+l*34)+' · 끌어옴 · 1.5초 동안 '+BIND_RULE},
   {name:'묶고 당기기',sh:'묶기',ic:'chainx',cost:32,cd:6,f:'nova',m:360,ml:22,r:150,bind:3,desc:l=>'둘레 '+pc9(360+l*22)+' · 3초 묶음'},'매듭 실',
   Object.assign({name:'놓지 않는 매듭',ic:'loop'},OWN_COND('boss','보스·정예',10,1.5)),
   {name:'놓아두는 매듭',sh:'매듭',ic:'loop',cost:60,cd:24,f:'screen',m:1000,ml:65,bind:5,up:[10,25],desc:l=>'화면 전체 '+pc9(1000+l*65)+' · 5초 묶음 · 10초 동안 새벽 피해 +25%'},
   {name:'굵은 실',ic:'chainx',pk:'skill',v:l=>l*3,desc:l=>'매듭 실 던지기·묶고 당기기 피해 +'+pf9(l*3)},
   {name:'실 그물',sh:'그물',ic:'chainx',cost:30,cd:6,f:'multi',m:520,ml:30,n:6,bind:1.5,desc:l=>'가까운 적 6을 실로 묶어 '+pc9(520+l*30)+' · 1.5초 묶음'},
   {name:'조인 매듭',ic:'loop',pk:'el',el:'bind',v:l=>l*4,desc:l=>'조이기 추가 피해 +'+pf9(l*4)},
   {name:'풀린 실 감기',ic:'hammer',pk:'kill',cond:'bound',what:'hp',v:l=>1+l*0.1,desc:l=>'묶인 적을 쓰러뜨리면 HP +'+pf9(1+l*0.1)},'매듭 파문'],
  [{name:'그림자 손',sh:'그림자',ic:'shadowh',cost:20,cd:0.9,f:'proj',m:520,ml:30,len:200,mark:6,desc:l=>'앞으로 그림자 손 '+pc9(520+l*30)+' · '+SHADOW_RULE},
   {name:'따라오는 그림자',sh:'따라옴',ic:'shadowh',cost:30,cd:9,f:'summon',m:180,ml:11,dur:8,tick:0.6,desc:l=>'8초 동안 그림자가 가까운 적을 0.6초마다 '+pc9(180+l*11)+' · 표식'},'긴 그림자',
   Object.assign({name:'저무는 그림자',ic:'shadowh'},OWN_COND('low','HP 40% 아래',10,1.5)),
   {name:'해거름',sh:'해거름',ic:'shadowh',cost:60,cd:26,f:'screen',m:1000,ml:70,mark:8,pullAll:1,up:[10,25],desc:l=>'화면 안 적을 끌어와 '+pc9(1000+l*70)+' · 8초 표식 · 10초 동안 새벽 피해 +25%'},
   {name:'짙은 그림자',ic:'shadowh',pk:'skill',v:l=>l*3,desc:l=>'그림자 손·따라오는 그림자 피해 +'+pf9(l*3)},
   {name:'그림자 고리',sh:'고리',ic:'loop',cost:30,cd:5,f:'nova',m:500,ml:30,r:140,mark:6,desc:l=>'둘레 '+pc9(500+l*30)+' · 6초 표식'},
   {name:'드리운 그림자',ic:'shadowh',pk:'hit',cond:'mark',v:l=>8+l*1.5,desc:l=>'표식 남은 적에게 새벽 피해 +'+pf9(8+l*1.5)},
   {name:'그림자 거두기',ic:'bell',pk:'trait',fx:{shadowTwice:l=>10+l*1.5},desc:l=>'그림자가 '+pf9(10+l*1.5)+' 확률로 한 번 더 따라 때린다'},'그림자 파동']]};
const G2_AWID=new Set();
function g2AwAdd(tab,branch,o,ext){const s=NEWSK('seon',tab,branch,o,ext);if(o.pk)AWX[o.id]=o;G2_AWID.add(o.id);return s;}
for(const tab of ['aw1','aw2','aw3'])AW_PATHS.seon[tab].forEach((b,pi)=>{
  const [core,act,masN,sig,ult,boost,act2,elp,sig2,comboN]=DB9[tab][pi],ext={bk:b.k,path:b.n},br='atk'+pi,n=+tab[2],id=k=>'d'+n+b.k+'_'+k;
  const L={core,act,sig,ult,boost,act2,elp,sig2,mas:{name:masN+' 숙련',ic:'star',desc:l=>'이 빌드 스킬 피해 +'+(l*2)+'% · '+EL_FX(b.el)+' +'+(l*2)+'%'},
    combo:{name:comboN,sh:comboN.slice(0,3),ic:act2.ic,cost:26+(n-1)*8,cd:7,f:'nova',m:240+(n-1)*180,ml:15+(n-1)*9,r:105+(n-1)*10,desc:l=>'주변 적에게 '+pc9(240+(n-1)*180+l*(15+(n-1)*9))+' · '+EL[b.el].n+' 효과'}};
  for(const k in L){const o=Object.assign({el:b.el},L[k],{id:id(k)});if(k==='boost')o.ids=[id('core'),id('act')];g2AwAdd(tab,br,o,ext);if(!o.pk)AWP[o.id]=Object.assign(AWP[o.id],{bk:b.k,pi,slot:k==='core'||k==='act'||k==='ult'||k==='mas'||k==='sig'||k==='combo'?k:'act2'});}
  const P=(k,row,col,pre)=>place('seon',id(k),row,col,pre.map(id),Object.assign({branch:br},ext));
  P('core',0,1,[]);P('act',1,0,['core']);P('boost',1,2,['core']);P('act2',2,0,['act']);P('mas',2,1,['act','boost']);P('elp',2,2,['boost']);
  P('sig',3,0,['act2']);P('combo',3,1,['act2','mas']);P('sig2',3,2,['elp']);P('ult',4,1,['combo']);
  const S9=k=>SKD('seon',id(k));S9('core').syn=[[id('act2'),2],[id('mas'),1]];S9('act').syn=[[id('core'),3],[id('boost'),1]];S9('act2').syn=[[id('act'),3],[id('elp'),1]];
  S9('combo').syn=[[id('core'),2],[id('mas'),2]];S9('ult').syn=[[id('act2'),2],[id('combo'),2]];});

/* ---------- 방어 · 패시브 (각성마다 7칸씩) ---------- */
const st9=(id,name,ic,stat,v,desc,el)=>({id,name,ic,pk:'stat',stat,v,desc,el:el||'guard'});
const mt9=(id,name,ic,stat,v,el)=>({id,name,ic,pk:'mate',stat,v,el:el||'guard',desc:l=>MATE9[stat]+(stat==='dr'?'':' +')+pf9(v(l))});
function side9(tab,branch,rows){for(const [o,row,col,pre] of rows){g2AwAdd(tab,branch,o);place('seon',o.id,row,col,pre||[]);}}
const aura9=(id,name,ic,o,desc)=>Object.assign({id,name,ic,sh:name.slice(0,3),el:'guard',f:'aura',m:0,ml:0,tick:1,desc},o);
side9('aw1','def',[
 [aura9('d1d_in','원 안으로','loop',{cost:24,cd:24,dur:6,dr:25,shieldP:6,shieldL:0.3},l=>'6초 동안 받는 피해 −25% · 보호막 최대 HP '+pf9(6+l*0.3)),0,1],
 [st9('d1d_hand','숯 묻은 손','guardx','hpP',l=>l,l=>'최대 HP +'+pf9(l)),1,0,['d1d_in']],
 [st9('d1d_shell','두꺼운 껍질','shield','def',l=>l*2,l=>'방어 +'+(l*2)),1,2,['d1d_in']],
 [st9('d1d_breath','숨 고르기','drop','regen',l=>l*0.03,l=>'1초마다 HP '+pf9(l*0.03)+' 회복'),2,0,['d1d_hand']],
 [st9('d1d_less','작아진 틈','loop','drp',l=>l*0.4,l=>'받는 피해 −'+pf9(l*0.4)),2,2,['d1d_shell']],
 [st9('d1d_feet','엷은 발','boot','eva',l=>l*0.4,l=>'회피율 +'+pf9(l*0.4)),3,1,['d1d_breath','d1d_less']],
 [aura9('d1d_open','벌어진 원','sun',{cost:40,cd:40,dur:8,dr:40,shieldP:10,shieldL:0.5,m:200,ml:12,r:120},l=>'8초 동안 받는 피해 −40% · 보호막 최대 HP '+pf9(10+l*0.5)+' · 1초마다 둘레 '+pc9(200+l*12)),4,1,['d1d_feet']]]);
side9('aw1','pas',[
 [st9('d1p_spark','첫 불씨','hand','skdmg',l=>l*0.6,l=>'모든 스킬 피해 +'+pf9(l*0.6),'sun'),0,1],
 [st9('d1p_eye','맑은 눈','eye','crit',l=>l*0.5,l=>'치명타 확률 +'+pf9(l*0.5),'sun'),1,0,['d1p_spark']],
 [st9('d1p_gather','빛 모으기','sun','lightRegen',l=>l*0.03,l=>'광 회복 +'+(l*0.03).toFixed(2)+'/초','sun'),1,2,['d1p_spark']],
 [{id:'d1p_sure',name:'망설임 없는 손',ic:'bolt',pk:'hit',cond:'boss',v:l=>5+l,el:'sun',desc:l=>'보스·정예에게 새벽 피해 +'+pf9(5+l)},2,1,['d1p_eye','d1p_gather']],
 [st9('d1p_step','날랜 발','wave','spd',l=>l*0.6,l=>'이동 속도 +'+pf9(l*0.6),'wind'),3,0,['d1p_sure']],
 [st9('d1p_save','숯 아끼기','flame','cdr',l=>l*0.4,l=>'모든 스킬 재사용 −'+pf9(l*0.4),'fire'),3,2,['d1p_sure']],
 [st9('d1p_first','첫 원','sun','skdmg',l=>l*0.8,l=>'모든 스킬 피해 +'+pf9(l*0.8),'sun'),4,1,['d1p_step','d1p_save']]]);
side9('aw2','def',[
 [aura9('d2d_board','빛 갑판','tower',{cost:28,cd:26,dur:6,dr:30,shieldP:8,shieldL:0.4},l=>'6초 동안 받는 피해 −30% · 보호막 최대 HP '+pf9(8+l*0.4)),0,1],
 [st9('d2d_salt','소금 갑옷','guardx','def',l=>l*3,l=>'방어 +'+(l*3)),1,0,['d2d_board']],
 [st9('d2d_firm','굳은 매듭','loop','drp',l=>l*0.4,l=>'받는 피해 −'+pf9(l*0.4)),1,2,['d2d_board']],
 [st9('d2d_eye','밤 눈','eye','eva',l=>l*0.4,l=>'회피율 +'+pf9(l*0.4)),2,0,['d2d_salt']],
 [st9('d2d_body','밀물 같은 몸','heart','hpP',l=>l,l=>'최대 HP +'+pf9(l)),2,2,['d2d_firm']],
 [{id:'d2d_keep',name:'파수꾼의 끈기',ic:'bell',pk:'kill',cond:'any',what:'hp',v:l=>0.3+l*0.03,el:'guard',desc:l=>'적을 쓰러뜨리면 HP +'+pf9(0.3+l*0.03)},3,1,['d2d_eye','d2d_body']],
 [aura9('d2d_lens','렌즈 껍질','sun',{cost:44,cd:40,dur:8,dr:45,shieldP:12,shieldL:0.5,m:300,ml:18,r:130},l=>'8초 동안 받는 피해 −45% · 보호막 최대 HP '+pf9(12+l*0.5)+' · 1초마다 둘레 '+pc9(300+l*18)),4,1,['d2d_keep']]]);
side9('aw2','pas',[
 [st9('d2p_dawn','동트는 힘','beam','skdmg',l=>l*0.8,l=>'모든 스킬 피해 +'+pf9(l*0.8),'sun'),0,1],
 [st9('d2p_tide','조수 읽기','wave','crit',l=>l*0.5,l=>'치명타 확률 +'+pf9(l*0.5),'water'),1,0,['d2p_dawn']],
 [st9('d2p_air','새벽 공기','sun','lightRegen',l=>l*0.03,l=>'광 회복 +'+(l*0.03).toFixed(2)+'/초','sun'),1,2,['d2p_dawn']],
 [{id:'d2p_edge',name:'끝까지 비추기',ic:'star',pk:'hit',cond:'low',v:l=>8+l,el:'sun',desc:l=>'HP 40% 아래 적에게 새벽 피해 +'+pf9(8+l)},2,1,['d2p_tide','d2p_air']],
 [st9('d2p_noon','한낮의 눈','eye','eva',l=>l*0.4,l=>'회피율 +'+pf9(l*0.4),'sun'),3,0,['d2p_edge']],
 [st9('d2p_bell','제때 울리는 종','bell','cdr',l=>l*0.4,l=>'모든 스킬 재사용 −'+pf9(l*0.4),'sun'),3,2,['d2p_edge']],
 [st9('d2p_day','긴 낮','sun','skdmg',l=>l*0.8,l=>'모든 스킬 피해 +'+pf9(l*0.8),'sun'),4,1,['d2p_noon','d2p_bell']]]);
side9('aw3','def',[
 [aura9('d3d_cross','새벽 바다 건너기','wave',{cost:32,cd:28,dur:6,dr:35,shieldP:10,shieldL:0.5},l=>'6초 동안 받는 피해 −35% · 보호막 최대 HP '+pf9(10+l*0.5)),0,1],
 [st9('d3d_hold','손 맞잡기','guardx','hpP',l=>l,l=>'최대 HP +'+pf9(l)),1,0,['d3d_cross']],
 [st9('d3d_warm','따뜻한 빛','sun','regen',l=>l*0.03,l=>'1초마다 HP '+pf9(l*0.03)+' 회복','sun'),1,2,['d3d_cross']],
 [st9('d3d_full','가득 찬 손','hand','def',l=>l*5,l=>'방어 +'+(l*5)),2,0,['d3d_hold']],
 [st9('d3d_armor','해의 갑옷','guardx','drp',l=>l*0.5,l=>'받는 피해 −'+pf9(l*0.5),'sun'),2,2,['d3d_warm']],
 [{id:'d3d_rise',name:'다시 뜨는 빛',ic:'sun',pk:'kill',cond:'any',what:'hp',v:l=>0.4+l*0.04,el:'sun',desc:l=>'적을 쓰러뜨리면 HP +'+pf9(0.4+l*0.04)},3,1,['d3d_full','d3d_armor']],
 [aura9('d3d_never','꺼지지 않는 해','sun',{cost:50,cd:45,dur:6,dr:50,shieldP:12,shieldL:0.5,m:300,ml:18,r:120,el:'sun'},l=>'6초 동안 받는 피해 −50% · 보호막 최대 HP '+pf9(12+l*0.5)+' · 1초마다 둘레 '+pc9(300+l*18)),4,1,['d3d_rise']]]);
side9('aw3','pas',[
 [st9('d3p_self','제 이름으로','star','skdmg',l=>l,l=>'모든 스킬 피해 +'+pf9(l),'sun'),0,1],
 [st9('d3p_eye','세 세계의 눈','eye','crit',l=>l*0.5,l=>'치명타 확률 +'+pf9(l*0.5),'sun'),1,0,['d3p_self']],
 [st9('d3p_flow','흐르는 빛','sun','lightRegen',l=>l*0.04,l=>'광 회복 +'+(l*0.04).toFixed(2)+'/초','sun'),1,2,['d3p_self']],
 [{id:'d3p_every',name:'고른 빛',ic:'sun',pk:'hit',cond:'any',v:l=>5+l*0.5,el:'sun',desc:l=>'모든 적에게 새벽 피해 +'+pf9(5+l*0.5)},2,1,['d3p_eye','d3p_flow']],
 [st9('d3p_step','가벼운 걸음','wave','spd',l=>l*0.6,l=>'이동 속도 +'+pf9(l*0.6),'wind'),3,0,['d3p_every']],
 [st9('d3p_turn','다시 도는 해','swirl','cdr',l=>l*0.5,l=>'모든 스킬 재사용 −'+pf9(l*0.5),'sun'),3,2,['d3p_every']],
 [st9('d3p_mine','내 것인 빛','sun','skdmg',l=>l,l=>'모든 스킬 피해 +'+pf9(l),'sun'),4,1,['d3p_step','d3p_turn']]]);

/* ---------- 「동료 버프」 줄기 (1탄 소환 자리, 각성마다 10칸 = 줄기 6 + 동료 패시브 4) ---------- */
const DM9={
 1:[['모두 앞으로','loop',l=>'동료 전원 빛 +1단 (광을 쓰지 않음) · 4초 동안 동료 이동 속도 +'+(20+l)+'%',{cost:0,cd:Math.max(14,20)}],
    ['한꺼번에','hand',l=>'동료 전원이 집중 표적(없으면 가까운 적)을 바로 한 번 친다 · 각 동료 공격 ×'+(2+l*0.1).toFixed(1),{cost:16,cd:8}],
    ['손에 손','heart',l=>'동료끼리 120px 안에 있으면 동료 피해 +'+pf9(l)],
    ['뒤로 물러서','shield',l=>'동료 전원 2초 무적 + 최대 HP '+pf9(10+l*0.5)+' 회복',{cost:20,cd:18}],
    ['같은 곳을 보다','eye',l=>KT.cmdFocus+' 집중 표적에게 동료 피해 +'+pf9(l*1.5)],
    ['셋이 켜는 등','tower',l=>'동료 전원 빛 3단 · '+(6+Math.floor(l/5))+'초 동안 빛이 썩지 않고 고유 기술 재사용 2배 빠르게',{cost:50,cd:60}]],
 2:[['렌즈 박자 맞추기','bell',l=>(6+Math.floor(l/4))+'초 동안 렌즈 박자 — 박자에 맞은 동료 공격 2배',{cost:24,cd:30}],
    ['셈해 치기','ledger',l=>'집중 표적(없으면 가까운 적)을 동료 전원이 읽어 친다 · 각 ×'+(3+l*0.15).toFixed(1)+' · 6초 읽힘',{cost:20,cd:9}],
    ['장부 나눠 들기','book',l=>'동료가 받는 피해 −'+pf9(l*0.6)],
    ['뼈배에 태우기','tower',l=>'동료 전원을 새벽 곁으로 불러 보호막 최대 HP '+pf9(15+l*0.5),{cost:22,cd:20}],
    ['이름 불러 주기','bell',l=>'쓰러진 동료를 일으키면 빛 2단으로 돌아오고 HP +'+pf9(l)],
    ['건넴 줄 셋','chain',l=>(8+Math.floor(l/4))+'초 동안 동료 빛이 썩지 않고 동료 공격 빈도 +'+(30+l)+'%',{cost:52,cd:60}]],
 3:[['같이 건너자','wave',l=>'동료 전원 HP '+pf9(25+l)+' 회복 · 빛 +1단',{cost:20,cd:24}],
    ['건넨 해 셋','sun',l=>'동료마다 그 자리에 작은 해 폭발 · 각 둘레에 '+pc9(600+l*34)+' (새벽 각성 피해)',{cost:30,cd:10}],
    ['서로의 이름','heart',l=>'동료 피해 +'+pf9(l*1.5)],
    ['남는 사람','shield',l=>'6초 동안 동료 전원 받는 피해 −'+(30+l)+'%',{cost:26,cd:22}],
    ['끝이 벌어진 원','loop',l=>'동료가 적을 쓰러뜨리면 새벽 광 +'+(1+Math.floor(l/10))],
    ['봄이 오면','sun',l=>(10+Math.floor(l/4))+'초 동안 동료 공격 ×1.5 · 빛 3단 고정 · 끝날 때 화면 전체 '+pc9(1400+l*90),{cost:60,cd:70}]]};
const DM_KEYS=['call','strike','pair','guard','focus','ult'],DM_SPOTS=[[0,1],[1,0],[1,2],[2,1],[3,1],[4,1]];
const G2_DM={};
for(const n of [1,2,3])DM9[n].forEach(([name,ic,desc,act],k)=>{const id='dm'+n+'_'+DM_KEYS[k],tab='aw'+n,root='dm'+n+'_';
  const pre=k===0?[]:k===1||k===2?[root+'call']:k===3?[root+'strike',root+'pair']:k===4?[root+'guard']:[root+'focus'];
  const syn=k===1?[[root+'call',3],[root+'focus',2]]:k===5?[[root+'strike',2],[root+'focus',2]]:[];
  const s=SK({id,tab,branch:'sum',row:DM_SPOTS[k][0],col:DM_SPOTS[k][1],ic,sh:name.slice(0,3),name,active:!!act,cost:act?act.cost:0,cd:act?act.cd:0,max:20,pre,syn,drawn:1,el:'guard',col0:['#f4e8ff','#a66cce','#48205c'],desc});
  SKILLS.seon.push(s);G2_DM[id]={n,k};G2_AWID.add(id);});
/* 방어·패시브 탭에 있던 동료 칸 12개를 이 탭의 빈 자리로 모았다(각성마다 4) */
side9('aw1','sum',[
 [mt9('d1d_tog','같이 버티기','heart','hp',l=>l),2,0,['dm1_strike']],
 [mt9('d1d_knot','매듭 방패','shield','dr',l=>l*0.5),2,2,['dm1_pair']],
 [mt9('d1p_hunt','함께 사냥','hand','dmg',l=>l,'sun'),3,0,['dm1_guard']],
 [mt9('d1p_hold','오래 쥔 빛','bell','decay',l=>l*2,'sun'),3,2,['dm1_guard']]]);
side9('aw2','sum',[
 [mt9('d2d_ledger','넉넉한 품','book','hp',l=>l*1.5),2,0,['dm2_strike']],
 [mt9('d2d_rope','밧줄 묶기','loop','dr',l=>l*0.5),2,2,['dm2_pair']],
 [mt9('d2p_beat','박자 세기','bell','dmg',l=>l*1.2,'sun'),3,0,['dm2_guard']],
 [mt9('d2p_long','긴 빛','sun','decay',l=>l*2.5,'sun'),3,2,['dm2_guard']]]);
side9('aw3','sum',[
 [mt9('d3d_names','이름을 아는 사이','heart','hp',l=>l*2),2,0,['dm3_strike']],
 [mt9('d3d_stay','곁에 남기','shield','dr',l=>l*0.6),2,2,['dm3_pair']],
 [mt9('d3p_give','건넨 것은','hand','dmg',l=>l*1.5,'sun'),3,0,['dm3_guard']],
 [mt9('d3p_spring','오지 않은 봄','sun','decay',l=>l*3,'sun'),3,2,['dm3_guard']]]);
for(const id of G2_AWID)G2_SKID.delete(id);

/* ---------- 효과 ---------- */
const g2DmR=(n,k)=>rank(C.seon,'dm'+n+'_'+DM_KEYS[k]);
function g2DmTarget(){const F=S.g2.focus;if(F&&F.e&&!F.e.gone)return F.e;const c=pc();return live().filter(e=>Math.abs(e.x-c.x)<420&&Math.abs(e.y-c.y)<200).sort((a,b)=>Math.abs(a.x-c.x)-Math.abs(b.x-c.x))[0];}
function g2DmCast(ch,sid,l){const {n,k}=G2_DM[sid],L=mates.filter(m=>!m.down),G=S.g2,c=pc();
  if(!L.length){toast('함께할 동료가 없다',1.2);return;}
  const up=m=>{if(m.stage<3){m.stage++;m.decayT=G2C.decay;g2fx.push({k:'beam',to:m,t:0.4,T:0.4});}};
  if(n===1){if(k===0){L.forEach(up);G.dmRunT=4;G.dmRunP=(20+l)/100;g2Banner('모두 앞으로');}
    if(k===1){const t=g2DmTarget();if(!t){toast('칠 적이 없다',1.2);return;}L.forEach((m,i)=>later(i*0.08,()=>{if(t.gone||m.down)return;hitMobBy(t,mateDmg(m,2+l*0.1,t),m,(t.x>m.x?1:-1)*40);g2fx.push({k:'beam',to:m,t:0.25,T:0.25});}));}
    if(k===3){for(const m of L){m.inv=Math.max(m.inv,2);m.hp=Math.min(m.hpMax,m.hp+m.hpMax*(10+l*0.5)/100);}g2Banner('뒤로 물러서');}
    if(k===5){for(const m of L){m.stage=3;m.decayT=G2C.decay;}G.dmLampT=6+Math.floor(l/5);g2Banner('셋이 켜는 등');S.flash=0.3;}}
  if(n===2){if(k===0){G.beatT=Math.max(G.beatT||0,S.time+6+Math.floor(l/4));g2Banner('렌즈 박자');}
    if(k===1){const t=g2DmTarget();if(!t){toast('칠 적이 없다',1.2);return;}t.g2read=S.time+6;L.forEach((m,i)=>later(i*0.1,()=>{if(t.gone||m.down)return;hitMobBy(t,mateDmg(m,3+l*0.15,t),m,0);g2fx.push({k:'page',x0:m.x+m.w/2,y0:m.y+6,e:t,t:0.5,T:0.5});}));}
    if(k===3){L.forEach((m,i)=>{m.x=P.x-(i+1)*18*P.face;m.y=P.y;m.vx=0;m.hold=null;m.shield={amt:Math.round(m.hpMax*(15+l*0.5)/100),t:6};g2fx.push({k:'cover',to:m,t:0.6,T:0.6});});g2Banner('뼈배에 태우기');}
    if(k===5){G.dmRopeT=8+Math.floor(l/4);G.dmRopeA=(30+l)/100;L.forEach(up);g2Banner('건넴 줄 셋');}}
  if(n===3){if(k===0){for(const m of L){m.hp=Math.min(m.hpMax,m.hp+m.hpMax*(25+l)/100);up(m);}g2Banner('같이 건너자');}
    if(k===1){const s=skDef(ch,sid),dm=skMult(ch,s,600+l*34);for(const m of L){const X=m.x+m.w/2,Y=m.y+m.h/2;vfx.push({k:'ring',col:'255,210,120',r0:6,r1:70,t:0.45,T:0.45});burst(X,Y,'#ffcf6a',16,90);
      for(const e of live())if(Math.hypot(e.x+e.w/2-X,e.y+e.h/2-Y)<70){const hp=e.hp;hitMob(e,dm,0,'sun');if(e.hp<hp)applyEl(e,'sun',dm,{});}}}
    if(k===3){G.dmStayT=6;G.dmStayP=(30+l)/100;g2Banner('남는 사람');}
    if(k===5){G.dmSpringT=10+Math.floor(l/4);G.dmSpringM=skMult(ch,skDef(ch,sid),1400+l*90);for(const m of L){m.stage=3;m.decayT=G2C.decay;}g2Banner('봄이 오면');S.flash=0.4;}}}
{const _ae=awEffect;awEffect=function(ch,sid,l){if(!(g2On()&&ch===C.seon))return _ae(ch,sid,l);if(S.g2.pov&&S.g2.pov!=='dawn')return;
  if(G2_DM[sid])return g2DmCast(ch,sid,l);const r=_ae(ch,sid,l),d=AWP[sid];
  const m=selMate();if(m&&!m.down&&m.stage>0)m.decayT=G2C.decay;/* 새벽다움: 각성 스킬을 쓰면 고른 동료의 빛이 다시 차오른다 */
  if(d&&d.up){const u0=ch.buf.dawnUp;if(!(u0&&u0.t>0&&u0.p>d.up[1]))ch.buf.dawnUp={sid,t:d.up[0],p:d.up[1]};}/* 타오름: 새벽 피해 +% (q3b hitMob) */
  return r;};}
/* 동료 쪽 패시브 · 「동료」 줄기 */
{const _md=mateDmg;mateDmg=function(m,mult,e){let v=_md(m,mult,e);if(!g2On())return v;const G=S.g2;let a=g2AwMate('dmg',e);
  if(g2DmR(1,2)&&mates.some(o=>o!==m&&!o.down&&Math.abs(o.x-m.x)<120))a+=g2DmR(1,2);
  if(g2DmR(1,4)&&e&&G.focus&&G.focus.e===e)a+=g2DmR(1,4)*1.5;
  if(g2DmR(3,2))a+=g2DmR(3,2)*1.5;
  if(a)v*=1+a/100;if(G.dmSpringT>0)v*=1.5;return Math.max(1,Math.round(v));};}
{const _mc=mateCalc;mateCalc=function(m){_mc(m);if(!g2On())return;const a=g2AwMate('hp');if(a){const r=m.hpMax?m.hp/m.hpMax:1;m.hpMax=Math.round(m.hpMax*(1+a/100));if(m.hp>0)m.hp=Math.round(m.hpMax*r);}};}
{const _hm=hurtMate;hurtMate=function(m,d,fx){if(g2On()){const G=S.g2;let r=g2AwMate('dr')+g2DmR(2,2)*0.6;if(G.dmStayT>0)r+=G.dmStayP*100;if(r)d*=Math.max(0.3,1-r/100);}return _hm(m,d,fx);};}
{const _mr=mateRise;mateRise=function(m,pct){const l=g2On()?g2DmR(2,4):0;_mr(m,pct+(l?l/100:0));if(l&&!m.down){m.stage=Math.max(m.stage,2);m.decayT=G2C.decay;}};}
{const _pt=g2PartyTick;g2PartyTick=function(dt){const G=S.g2;_pt(dt);if(!G)return;const dec=g2AwMate('decay');if(dec)G2C.decay=G2C.decay*(1+dec/100);
  if(G.dmRunT>0){G.dmRunT-=dt;for(const m of mates)if(!m.down&&m.vx)m.x+=m.vx*dt*(G.dmRunP||0);}
  if(G.dmLampT>0){G.dmLampT-=dt;for(const m of mates)if(!m.down){if(m.stage>0)m.decayT=G2C.decay;m.skillCd-=dt;}}
  if(G.dmRopeT>0){G.dmRopeT-=dt;for(const m of mates)if(!m.down){if(m.stage>0)m.decayT=G2C.decay;m.atkCd-=dt*(G.dmRopeA||0);}}
  if(G.dmStayT>0)G.dmStayT-=dt;
  if(G.dmSpringT>0){G.dmSpringT-=dt;for(const m of mates)if(!m.down){m.stage=3;m.decayT=G2C.decay;}if(G.dmSpringT<=0){S.flash=0.4;S.shake=5;for(const e of screenAll())SkillElements.scope({type:'ult',aw:true,el:'sun'},()=>hitMob(e,G.dmSpringM||0,0));g2Banner('봄');}}};}
{const _hb=hitMobBy;hitMobBy=function(e,dmg,src,kb){const was=e&&e.gone;_hb(e,dmg,src,kb);const l=g2On()?g2DmR(3,4):0;if(l&&!was&&e&&e.gone&&src&&src.id&&MATES[src.id]){const ch=C.seon;ch.L=Math.min(Lmx(ch),ch.L+1+Math.floor(l/10));}};}

/* ---------- 각성 시험 (2탄) ---------- */
AW_TRIAL.seon={1:'g2aw1',2:'g2aw2',3:'g2aw3'};
Object.assign(QUESTS,{
 g2aw1:{kind:'awaken',name:'벌어진 원의 시험',npc:'@seon',who:'seon',lvl:1,preLv:30,preCh:'g1c12',blurb:'새벽 1차 각성',
  steps:[{need:{type:'awk',key:'g2a_full',n:40},prog:'동료 셋을 데리고, 동료가 빛 2단 이상인 채로 고임 40마리를 쓰러뜨리자'},
         {need:{type:'awk',key:'g2a_give',n:60},prog:'엷어지지 않고 건넴 60번 (엷음이 가득 차면 처음부터)'}],
  start:'(손바닥의 숯 원은 끝이 벌어져 있다. 닫히면 안 돌아올 것 같아서.)',prog:'',
  done:['(끝이 벌어진 원 안으로 빛이 한 줌 들어왔다가, 벌어진 틈으로 동료들에게 나간다.)','받은 만큼이 아니라, 건넨 만큼. 원은 닫지 않는다.'],reward:{xp:0,coin:0,items:[]}},
 g2aw2:{kind:'awaken',name:'매듭지기의 시험',npc:'@seon',who:'seon',lvl:2,preLv:70,preCh:'g3c12',blurb:'새벽 2차 각성',
  steps:[{need:{type:'awk',key:'g2a_safe',n:15},prog:'정예·보스 고임 15마리 (사냥터 주인은 3마리로 셈 · 동료가 쓰러질 때마다 1마리 줄어듦)'}],
  start:'매듭은 당기는 게 아니고 놓아두는 거다.',prog:'',done:['매듭은 당기는 게 아니고 놓아두는 거다.','(풀린 손가락 끝의 실이 동료 셋에게 하나씩 매어진다. 당기지 않아도 거기 있다.)'],reward:{xp:0,coin:0,items:[]}},
 g2aw3:{kind:'awaken',name:'건넨 해의 시험',npc:'@seon',who:'seon',lvl:3,preLv:100,blurb:'새벽 3차 각성',
  steps:[{need:{type:'awk',key:'g2a_again',n:100},prog:'「또 와」가 켜져 있는 동안 고임 100마리를 쓰러뜨리자'}],
  start:'해는 빌리는 게 아니라 건네는 거야.',prog:'',done:['(새벽이 손바닥을 해 쪽으로 든다. 란의 인사. 빈 손바닥.)','건넨 것은 가져오지 않는다. 그래도 돌아온다 — 봄이 오면.'],reward:{xp:0,coin:0,items:[]}}});
{const _cs=awCanStart;awCanStart=function(who,n){if(!(g2On()&&who==='seon'))return _cs(who,n);const q=QUESTS[AW_TRIAL[who][n]];
  if(awDone(who,n))return '이미 각성했다';if(!awPre(who,n))return (n-1)+'차 각성 먼저';if(S.lv<q.preLv)return 'Lv '+q.preLv+' 필요';
  if(q.preCh&&!chDone(q.preCh))return q.preCh==='g1c12'?'1부 12장을 마친 뒤':'이야기를 끝까지 본 뒤';return null;};}
let g2AwGiveN=0;
let g2AwDown=false;/* 쓰러진 동료가 있는 중인가: 잇따라 쓰러져도 한 번으로 센다 */
{const _hv=harvest;harvest=function(e,full){const was=e.gone;_hv(e,full);if(was||e.noReward||!g2On())return;
  if(qActive('g2aw1')&&qSt('g2aw1').step===0&&mates.length>=3&&mates.every(m=>!m.down&&m.stage>=2))qBump('awk',1,{key:'g2a_full'});
  /* 사냥터 주인(fboss)은 boss 표시가 없다. 60마리를 잡아야 나오므로 3마리로 센다 */
  if(qActive('g2aw2')&&(e.fboss||e.elite||e.gb||e.boss))qBump('awk',e.fboss?3:1,{key:'g2a_safe'});
  if(qActive('g2aw3')&&S.g2.againT>0)qBump('awk',1,{key:'g2a_again'});};}
{const _gs=g2GiveShort;g2GiveShort=function(o){const n0=S.g2.stats.gives,r=_gs(o);if(g2On()&&qActive('g2aw1')&&qSt('g2aw1').step===1&&S.g2.stats.gives>n0)qBump('awk',1,{key:'g2a_give'});return r;};}
{const _pt=g2PartyTick;g2PartyTick=function(dt){_pt(dt);const G=S.g2;if(!G)return;
  if(qActive('g2aw1')&&qSt('g2aw1').step===1&&G.fade>=100&&qSt('g2aw1').n){qSt('g2aw1').n=0;toast('엷어졌다 · 건넴 60번이 처음부터',2.4);}
  const dn=mates.some(m=>m.down),fell=dn&&!g2AwDown;g2AwDown=dn;
  if(fell&&qActive('g2aw2')&&!qReady('g2aw2')&&qSt('g2aw2').n){const s=qSt('g2aw2');s.n--;toast('동료가 쓰러졌다 · 매듭지기의 시험 −1 ('+s.n+' / 15)',2.4);}};}
/* 저장: 각성 단계·시험 진행 (2탄 저장칸) */
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();o.aw=S.aw||null;o.awq={};for(const n of [1,2,3]){const id='g2aw'+n;if(S.quests[id])o.awq[id]=S.quests[id];}o.slotPage=S.slotPage||0;return o;};}
{const _ct=g2Continue;g2Continue=function(o){_ct(o);if(o&&o.aw)S.aw=o.aw;if(o&&o.awq)Object.assign(S.quests,o.awq);if(o&&o.slotPage)S.slotPage=o.slotPage;calc(C.seon);};}
/* 각성 창 안내 한 줄 */
{const _dw=drawSkillWin;drawSkillWin=function(){_dw();if(!g2On()||S.skPage!=='aw')return;const x=150,y=40;
  txtFit('각성 스킬을 쓰면 고른 동료의 빛도 다시 차오른다',x+392,y+440,250,10,'#7a5a2a','700');};}
/* 1탄 「소환」 자리는 2탄에선 「동료 버프」 */
{const _push=TABS.push;TABS.push=function(...a){return _push.apply(this,a.map(t=>t&&t[0]==='sum'?['sum','동료 버프']:t));};}
