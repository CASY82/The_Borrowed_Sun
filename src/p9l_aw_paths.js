/* ===== 각성 줄기 (원소·특수) =====
   각성마다 공격·방어·패시브 탭은 그대로. 공격 탭에는 빌드(줄기) 셋이 세로로 나란히 있고, 그중 하나만 고른다.
   빌드마다 5개(위에서 아래로): 핵심(액티브) → 보조(액티브) → 숙련(패시브) → 특성(패시브) → 궁극(액티브).
   원소 상태: 화상(지속 피해) · 냉기(둔화, 3중첩이면 빙결) · 감전(옆으로 튐) · 먹물(지속 피해 + 받는 피해 증가) · 표식(받는 피해 증가) · 기절 */

/* ---------- 줄기 정보 ---------- */
const EL={fire:{n:'화염',c:['#ffe0b0','#ff8a3a','#8a2a08'],rgb:'255,150,70'},frost:{n:'냉기',c:['#e8fbff','#7ad4f0','#1a5a7a'],rgb:'140,220,255'},
  shock:{n:'번개',c:['#fffbd0','#f0d84a','#6a5a10'],rgb:'255,240,120'},ink:{n:'먹물',c:['#d8d0f0','#6a5aa8','#1a1238'],rgb:'150,130,220'},
  shadow:{n:'그림자',c:['#d8d0e0','#6a5a7a','#1a1420'],rgb:'170,150,190'},guard:{n:'수호',c:['#f0f4ff','#a8b8e0','#3a4a7a'],rgb:'190,210,255'},
  crush:{n:'타격',c:['#f0e0c8','#b08858','#4a3018'],rgb:'220,190,150'},bind:{n:'속박',c:['#e8e8e8','#9aa4b0','#3a4048'],rgb:'200,210,220'},
  sun:{n:'태양',c:['#fff8d0','#ffc840','#8a5a08'],rgb:'255,220,120'},water:{n:'물',c:['#d8f0ff','#4a9ad8','#103a6a'],rgb:'110,180,240'},
  wind:{n:'바람',c:['#eafff6','#6ad8b0','#14584a'],rgb:'170,240,210'}};
const AW_PATHS={
 seon:{aw1:[{k:'b0',n:'섬광',el:'shock',d:'튀는 빛과 번개. 여럿을 차례로 감전시킨다'},{k:'b1',n:'등불',el:'fire',d:'심지불과 기름. 화상을 겹겹이 쌓아 태운다'},{k:'b2',n:'서리',el:'frost',d:'바다 안개와 서리. 늦추고 얼린다'}],
       aw2:[{k:'b0',n:'정오',el:'sun',d:'한낮의 빛살. 태양빛을 쌓고 다른 태양 스킬로 터뜨린다'},{k:'b1',n:'썰물',el:'water',d:'물결로 늦추고 취약하게 만들어 치명타를 노린다'},{k:'b2',n:'갯바람',el:'wind',d:'바닷바람으로 끌어모으고 기절시킨다'}],
       aw3:[{k:'b0',n:'건네는 해',el:'sun',d:'작은 해를 던지고 돌린다. 태양빛을 쌓아 크게 터뜨린다'},{k:'b1',n:'별빛',el:'shock',d:'하늘에서 떨어지는 별똥과 번개'},{k:'b2',n:'에코',el:'shadow',d:'그림자 표식과 메아리. 특수 공격'}]},
 bran:{aw1:[{k:'b0',n:'사슬',el:'bind',d:'제자리에 묶고, 다른 속박 스킬로 조여 큰 피해를 준다'},{k:'b1',n:'붉은 인장',el:'fire',d:'달군 인장으로 화상을 쌓고 터뜨린다'},{k:'b2',n:'철퇴',el:'crush',d:'무겁게 내려쳐 최대 HP를 깎는 강타를 넣는다'}],
       aw2:[{k:'b0',n:'잉크',el:'ink',d:'먹물 독을 묻히고 번지게 한다'},{k:'b1',n:'열석',el:'fire',d:'달군 돌과 쇳물. 겹겹이 쌓인 화상으로 녹인다'},{k:'b2',n:'저울',el:'guard',d:'빚을 피해로 바꿔 내려친다'}],
       aw3:[{k:'b0',n:'서리 사슬',el:'frost',d:'에이라의 얼음으로 묶고 얼린다'},{k:'b1',n:'천둥 인장',el:'shock',d:'벼락 같은 서명. 한 놈을 끝장낸다'},{k:'b2',n:'연대',el:'bind',d:'여럿을 한 사슬로 묶어 함께 갚게 한다'}]}};

/* ---------- 스킬 정의 ----------
   f: 효과 종류, m/ml: 피해 % (기본/레벨당), el: 원소, 그 밖은 종류별 값. old: 기존 효과 그대로 쓰는 스킬 */
const AWP={};
function P5(who,tab,pi,list){const path=AW_PATHS[who][tab][pi];
  list.forEach((o,i)=>{const id=o.id;const old=SKILLS[who].find(s=>s.id===id);const col=EL[o.el||path.el].c;
    const base={id,max:20,tab,branch:'atk',bk:path.k,row:i,col:pi,path:path.n,drawn:1,el:o.el||path.el,col0:col,pre:i===0?[]:[list[i-1].id],xpre:[],syn:[],
      sh:o.sh,name:o.name,ic:o.ic,active:!!o.cd,cost:o.cost||0,cd:o.cd||0,desc:o.desc};
    if(old){Object.assign(old,base,{syn:[]});old.desc=o.desc||old.desc;}
    else SKILLS[who].push(SK(base));
    AWP[id]=Object.assign({who,tab,pi,bk:path.k,slot:['core','act','mas','sig','ult'][i]},o);});}
/* 방어·패시브 탭: 자리와 선행을 직접 정한다. 새 스킬은 o.name 이 있고, 옛 스킬은 id 만 */
function PL(who,tab,branch,list){for(const o of list){const old=SKILLS[who].find(s=>s.id===o.id);
  const base={tab,branch,row:o.row,col:o.col,pre:o.pre||[],xpre:[]};
  if(old){Object.assign(old,base);delete old.path;delete old.bk;if(o.el){old.el=o.el;}continue;}
  const el=o.el||'guard';SKILLS[who].push(SK(Object.assign(base,{id:o.id,max:20,drawn:1,el,col0:EL[el].c,sh:o.sh,name:o.name,ic:o.ic,active:!!o.cd,cost:o.cost||0,cd:o.cd||0,desc:o.desc,syn:[]})));
  AWP[o.id]=Object.assign({who,tab,slot:'side'},o);}}
const pc2=v=>Math.round(v)+'%';
const OLD_AW=['s1_lens','s1_wick','s1_prism','s1_tower','s1_hone','s1_rings','s2_give','s2_reed','s2_unlent','s2_watch','s2_equinox','s2_ontime','s3_hand','s3_tag','s3_three','s3_pillar','s3_nokeep','s3_again',
  'b1_writ','b1_seal','b1_levy','b1_tag','b1_book','b1_all','b2_clear','b2_nofee','b2_offset','b2_joint','b2_settle','b2_forgive','b3_bond','b3_back','b3_cosign','b3_sign','b3_nextyr','b3_names'];
/* 옛 스킬은 모두 남긴다(갈대불만 빠짐). 공격 빌드에 들어간 옛 스킬은 효과 코드를 그대로 쓴다 */
for(const who of ['seon','bran'])SKILLS[who]=SKILLS[who].filter(s=>s.id!=='s2_reed');
/* 원소 특징 (사용자 결정 2026-12-28): 화염 중첩 · 태양 연계 폭발 · 물 둔화+취약 · 바람 끌어당김+기절 · 속박 제자리+조이기 · 타격 강타 · 먹물 독 · 그림자 따라 때리기 */
const WATER_RULE='취약 (느려지고, 치명타 확률·피해가 늘고, 회피율이 떨어진다)',WIND_RULE='끌어당김 (세 번 휩쓸리면 0.8초 기절)',BIND_RULE='제자리에 묶음 (묶인 적을 다른 속박 스킬로 맞히면 조여서 피해 +50%)',
 CRUSH_RULE='강타 (4초에 한 번 최대 HP 8%를 더 준다 · 보스에게는 그 타격의 1.5배)',INK_RULE='먹물 독 (오래 묻을수록 세진다 · 받는 피해 +10%)',SHADOW_RULE='6초 표식 (받는 피해 +15% · 때리면 그림자가 25%로 따라 때린다)';
const BURN_RULE='화상 한 겹 (다섯 겹까지 쌓인다)',SUN_RULE='태양빛 한 겹 (가득 찼을 때 다른 태양 스킬로 맞히면 폭발, 피해 2배)';
const FROST_RULE='냉기 (세 번이면 1.2초 빙결 · 얼음이 풀릴 때 그동안 받은 피해의 15%로 깨진다)',SHOCK_RULE='감전 (20% 확률로 옆의 둘에게 번개가 튄다 · 옆에 없으면 그 적에게 한 번 더)',GUARD_RULE='수호 보호막 +2% (최대 HP의 10%까지 · 보호막이 있으면 수호 스킬 피해 +10%)';
const EL_FX=el=>el==='fire'?'화상 피해':el==='sun'?'태양 폭발 추가 피해':({water:'취약 효과',wind:'바람 기절 시간',bind:'조이기 추가 피해',crush:'강타 피해',ink:'먹물 독 피해',shadow:'그림자 따라 때리기 피해',frost:'얼음 깨짐 피해',shock:'번개가 튈 확률',guard:'수호 보호막'})[el]||EL[el].n+' 효과';
const MAS=(nm,el)=>({name:nm+' 숙련',ic:'star',desc:l=>'이 줄기 스킬 피해 +'+(l*2)+'% · '+EL_FX(el)+' +'+(l*2)+'%'});

/* ===== 세온 ===== */
P5('seon','aw1',0,[
 {id:'s1_lens',name:'번쩍 고리',sh:'고리',ic:'bolt',cost:14,cd:0.7,f:'chain',m:200,ml:14,n:4,el:'shock',desc:l=>'빛 고리가 적 사이를 '+(4+Math.floor(l/10))+'번 튀며 각 '+pc2(200+l*14)+' · '+SHOCK_RULE},
 {id:'s1_prism',name:'프리즘 부채',sh:'부채',ic:'fan',cost:22,cd:2.5,f:'fan',m:170,ml:12,n:6,el:'shock',desc:l=>'앞으로 빛 6갈래 · 각 '+pc2(170+l*12)+' · 감전'},
 Object.assign({id:'s1a_mas'},MAS('섬광','shock')),
 {id:'s1a_sig',name:'잔광',ic:'spark',desc:l=>'감전된 적이 쓰러지면 옆의 2명에게 번개 '+pc2(120+l*6)+' · 보스는 번개가 여섯 번 튈 때마다 같은 벼락을 맞는다'},
 {id:'s1_rings',name:'천 개의 고리',sh:'천고리',ic:'sun',cost:48,cd:16,f:'multi',m:420,ml:30,n:12,el:'shock',desc:l=>'가까운 적부터 최대 12명에게 차례로 '+pc2(420+l*30)+' · 감전'}]);
P5('seon','aw1',1,[
 {id:'s1b_core',name:'심지불 던지기',sh:'심지',ic:'flame',cost:14,cd:0.8,f:'proj',m:240,ml:15,len:230,el:'fire',desc:l=>'앞으로 불씨를 던져 '+pc2(240+l*15)+' · '+BURN_RULE},
 {id:'s1b_act',name:'기름 웅덩이',sh:'웅덩이',ic:'drop',cost:24,cd:6,f:'field',m:60,ml:5,dur:5,tick:0.5,w:160,el:'fire',desc:l=>'5초 동안 앞 바닥이 탄다 · 0.5초마다 '+pc2(60+l*5)+' · 화상'},
 Object.assign({id:'s1b_mas'},MAS('등불','fire')),
 {id:'s1b_sig',name:'옮겨붙는 불',ic:'flame',desc:l=>'화상 입은 적이 쓰러지면 둘레 넷에게 화상이 겹째 옮겨붙는다 · 화상 피해 +'+(l*3)+'%'},
 {id:'s1b_ult',name:'등대 점화',sh:'점화',ic:'tower',cost:50,cd:18,f:'pillar',m:900,ml:60,w:90,dist:150,el:'fire',desc:l=>'앞에 불기둥 '+pc2(900+l*60)+' · 화상'}]);
P5('seon','aw1',2,[
 {id:'s1c_core',name:'물안개 화살',sh:'안개',ic:'snow',cost:14,cd:0.7,f:'proj',m:200,ml:13,len:250,el:'frost',desc:l=>'안개 화살 '+pc2(200+l*13)+' · '+FROST_RULE},
 {id:'s1c_act',name:'서리 고리',sh:'서리',ic:'snow',cost:24,cd:5,f:'nova',m:160,ml:10,r:110,stacks:2,el:'frost',desc:l=>'둘레 '+pc2(160+l*10)+' · 냉기 2중첩'},
 Object.assign({id:'s1c_mas'},MAS('서리','frost')),
 {id:'s1c_sig',name:'얼어붙은 바다',ic:'snow',desc:l=>'빙결된 적이 받는 피해 +'+(15+l)+'%'},
 {id:'s1c_ult',name:'겨울 등대',sh:'겨울',ic:'tower',cost:50,cd:20,f:'nova',m:600,ml:40,r:200,freeze:2,el:'frost',desc:l=>'넓게 '+pc2(600+l*40)+' · 맞은 적 2초 빙결'}]);
P5('seon','aw2',0,[
 {id:'s2_give',name:'정오의 빛살',sh:'빛살',ic:'beam',cost:20,cd:0.9,f:'proj',m:380,ml:22,len:250,el:'sun',desc:l=>'앞을 꿰뚫는 빛 '+pc2(380+l*22)+' · '+SUN_RULE},
 {id:'s2a_act',name:'햇무리',sh:'햇무리',ic:'sun',cost:30,cd:6,f:'nova',m:300,ml:18,r:130,el:'sun',desc:l=>'둘레 '+pc2(300+l*18)+' · 태양빛'},
 Object.assign({id:'s2a_mas'},MAS('정오','sun')),
 {id:'s2a_sig',name:'한낮',ic:'sun',desc:l=>'태양빛 한 겹마다 적이 받는 피해 +'+(2+l*0.2).toFixed(1)+'% · 다섯 겹까지'},
 {id:'s2_ontime',name:'제날에 오는 해',sh:'제날',ic:'rain',cost:60,cd:22,old:1,desc:l=>'1초 모은 뒤 화면 전체에 '+pc2(900+l*60)+' 피해 · 태양빛 · 일반 적 2초 기절'}]);
P5('seon','aw2',1,[
 {id:'s2b_core',name:'물결 밀기',sh:'물결',ic:'wave',cost:18,cd:0.9,f:'proj',m:340,ml:20,len:150,h:50,kb:260,el:'water',desc:l=>'앞으로 물결 '+pc2(340+l*20)+' · 밀쳐 냄 · '+WATER_RULE},
 {id:'s2b_act',name:'소용돌이',sh:'소용돌이',ic:'swirl',cost:28,cd:7,f:'field',m:90,ml:7,dur:4,tick:0.4,w:150,pull:1,el:'water',desc:l=>'4초 동안 적을 가운데로 끌어당기며 0.4초마다 '+pc2(90+l*7)+' · 취약'},
 Object.assign({id:'s2b_mas'},MAS('썰물','water')),
 {id:'s2b_sig',name:'이빨들',ic:'wave',desc:l=>'취약한 적이 받는 피해 +'+(10+l)+'%'},
 {id:'s2b_ult',name:'만조',sh:'만조',ic:'wave',cost:58,cd:22,f:'screen',m:800,ml:55,vt:8,el:'water',desc:l=>'화면 전체에 밀물 '+pc2(800+l*55)+' · 8초 취약'}]);
P5('seon','aw2',2,[
 {id:'s2w_core',name:'갯바람 베기',sh:'갯바람',ic:'fan',cost:18,cd:0.8,f:'proj',m:360,ml:21,len:190,h:40,el:'wind',desc:l=>'앞을 바람으로 베어 '+pc2(360+l*21)+' · '+WIND_RULE},
 {id:'s2w_act',name:'회오리',sh:'회오리',ic:'swirl',cost:28,cd:6,f:'field',m:110,ml:8,dur:3,tick:0.3,w:140,pull:1,el:'wind',desc:l=>'3초 동안 회오리가 적을 끌어모으며 0.3초마다 '+pc2(110+l*8)+' · 휩쓸림'},
 Object.assign({id:'s2w_mas'},MAS('갯바람','wind')),
 {id:'s2w_sig',name:'순풍',ic:'wave',desc:l=>'바람에 휩쓸린 적이 받는 피해 +'+(10+l)+'%'},
 {id:'s2w_ult',name:'폭풍 바다',sh:'폭풍',ic:'swirl',cost:58,cd:22,f:'screen',m:850,ml:58,pullAll:1,stun:1.5,el:'wind',desc:l=>'화면 전체에 폭풍 '+pc2(850+l*58)+' · 끌어당김 · 1.5초 기절'}]);
P5('seon','aw3',0,[
 {id:'s3_hand',name:'건네는 해',sh:'건넴',ic:'orb',cost:24,cd:1.0,old:1,desc:l=>'작은 해를 던져 '+pc2(600+l*34)+' 피해 · 주변에 그 절반 · '+SUN_RULE},
 {id:'s3_three',name:'세 세계를 도는 해',sh:'세 해',ic:'swirl',cost:36,cd:7,old:1,desc:l=>'6초 동안 해 3개가 주위를 돌며 0.4초마다 '+pc2(140+l*9)+' 피해 · 태양빛'},
 Object.assign({id:'s3a_mas'},MAS('건네는 해','sun')),
 {id:'s3a_sig',name:'작은 해',ic:'orb',desc:l=>'태양 폭발 자리에 작은 해가 남아 1.5초 동안 세 번, 폭발한 타격의 '+Math.round(8+l*0.9)+'%로 둘레를 태운다'},
 {id:'s3_again',name:'또 와',sh:'또 와',ic:'sun',cost:60,cd:30,old:1,desc:l=>'6초 동안 재사용 진행 2배 · 광 초당 +6 · 끝날 때 화면 전체 '+pc2(1200+l*80)+' 피해'}]);
P5('seon','aw3',1,[
 {id:'s3b_core',name:'별똥',sh:'별똥',ic:'starfall',cost:22,cd:1.0,f:'rain',m:260,ml:16,n:5,dur:0.6,el:'shock',desc:l=>'앞쪽에 별똥 5개 · 각 '+pc2(260+l*16)+' · '+SHOCK_RULE},
 {id:'s3b_act',name:'별자리 잇기',sh:'별자리',ic:'bolt',cost:32,cd:5,f:'chain',m:320,ml:20,n:8,el:'shock',desc:l=>'번개가 적 사이를 8번 튐 · 각 '+pc2(320+l*20)},
 Object.assign({id:'s3b_mas'},MAS('별빛','shock')),
 {id:'s3b_sig',name:'유성우',ic:'starfall',desc:l=>'별똥이 떨어지는 스킬의 별 수 +'+Math.floor(l/4)+' · 감전된 적이 쓰러지면 옆으로 번개 '+pc2(120+l*6)+' · 보스는 서른 번 맞힐 때마다 별 하나가 더 떨어진다'},
 {id:'s3b_ult',name:'하늘이 열리는 밤',sh:'열린밤',ic:'starfall',cost:62,cd:26,f:'rain',m:400,ml:25,n:20,dur:3,el:'shock',desc:l=>'3초 동안 별똥 20개 · 각 '+pc2(400+l*25)}]);
P5('seon','aw3',2,[
 {id:'s3c_core',name:'그림자 손',sh:'그림자',ic:'shadowh',cost:20,cd:0.9,f:'proj',m:520,ml:30,len:200,mark:6,el:'shadow',desc:l=>'앞으로 그림자 손 '+pc2(520+l*30)+' · '+SHADOW_RULE},
 {id:'s3c_act',name:'에코의 목소리',sh:'에코',ic:'shadowh',cost:30,cd:9,f:'summon',m:180,ml:11,dur:8,tick:0.6,el:'shadow',desc:l=>'8초 동안 에코가 가까운 적을 0.6초마다 '+pc2(180+l*11)+' · 표식'},
 Object.assign({id:'s3c_mas'},MAS('에코','shadow')),
 {id:'s3c_sig',name:'들은 말',ic:'shadowh',desc:l=>'그림자가 따라 때릴 때 광 +'+(0.3+l*0.035).toFixed(1)+' (0.5초에 한 번) · 표식 남은 적이 쓰러지면 광 +3 · 모든 재사용 -'+(0.2+l*0.02).toFixed(2)+'초'},
 {id:'s3c_ult',name:'이나의 그림자',sh:'이나',ic:'shadowh',cost:60,cd:26,f:'screen',m:1000,ml:70,mark:8,pullAll:1,el:'shadow',desc:l=>'화면 안 적을 앞으로 끌어와 '+pc2(1000+l*70)+' · 8초 표식'}]);

/* ===== 브란 ===== */
P5('bran','aw1',0,[
 {id:'b1_writ',name:'집행 사슬',sh:'집행',ic:'chainx',cost:12,cd:0.8,f:'proj',m:260,ml:16,len:120,bind:1.5,el:'bind',desc:l=>'앞 적들에게 '+pc2(260+l*16)+' · 1.5초 동안 '+BIND_RULE},
 {id:'b1_levy',name:'연쇄 징수',sh:'징수',ic:'chainx',cost:22,cd:3,old:1,desc:l=>'적 사이를 '+(5+Math.floor(l/10))+'번 튕기며 각 '+pc2(190+l*13)+' 피해 · 묶음 · 빚 1당 +0.5%'},
 Object.assign({id:'b1a_mas'},MAS('사슬','bind')),
 {id:'b1a_sig',name:'묶인 빚',ic:'chainx',desc:l=>'묶인 적이 받는 피해 +'+(10+l)+'%'},
 {id:'b1_all',name:'일괄 집행',sh:'집행',ic:'hammer',cost:46,cd:13,old:1,desc:l=>'넓은 범위를 세 번 내려쳐 각 '+pc2(420+l*30)+' 피해 · HP 30% 이하 일반 적은 즉시 처치'}]);
P5('bran','aw1',1,[
 {id:'b1b_core',name:'붉은 인장',sh:'인장',ic:'stampf',cost:12,cd:0.8,f:'nearest',m:300,ml:18,r:160,el:'fire',desc:l=>'가까운 적에게 달군 인장 '+pc2(300+l*18)+' · '+BURN_RULE},
 {id:'b1_tag',name:'압류 딱지',sh:'딱지',ic:'stampf',cost:18,cd:10,old:1,desc:l=>'6초 동안 받는 피해 +'+(15+l)+'% · 쓰러지면 주변에 '+pc2(300+l*20)+' 피해'},
 Object.assign({id:'b1b_mas'},MAS('붉은 인장','fire')),
 {id:'b1b_sig',name:'봉랍 녹이기',ic:'flame',desc:l=>'화상이 다섯 겹이 되면 터져 남은 화상 피해의 '+pc2(120+l*6)+' · 둘레에 절반 · 겹은 남는다 (같은 적 5초에 한 번)'},
 {id:'b1b_ult',name:'인장 비',sh:'인장비',ic:'stampf',cost:50,cd:18,f:'rain',m:350,ml:22,n:12,dur:2,el:'fire',desc:l=>'2초 동안 인장 12개가 떨어짐 · 각 '+pc2(350+l*22)+' · 화상'}]);
P5('bran','aw1',2,[
 {id:'b1c_core',name:'철퇴 내려치기',sh:'철퇴',ic:'mace',cost:14,cd:0.9,f:'proj',m:400,ml:24,len:70,h:40,kb:220,el:'crush',desc:l=>'바로 앞을 내려쳐 '+pc2(400+l*24)+' · '+CRUSH_RULE},
 {id:'b1c_act',name:'땅 고르기',sh:'땅',ic:'mace',cost:24,cd:6,f:'nova',m:300,ml:18,r:120,stun:1,el:'crush',desc:l=>'땅을 울려 둘레 '+pc2(300+l*18)+' · 강타 · 1초 기절'},
 Object.assign({id:'b1c_mas'},MAS('철퇴','crush')),
 {id:'b1c_sig',name:'무게',ic:'mace',desc:l=>'HP 절반 이하 적에게 피해 +'+(10+l)+'%'},
 {id:'b1c_ult',name:'장부 내려치기',sh:'장부',ic:'hammer',cost:50,cd:18,f:'pillar',m:1000,ml:65,w:110,dist:90,stun:2,el:'crush',desc:l=>'앞을 크게 내려쳐 '+pc2(1000+l*65)+' · 강타 · 2초 기절'}]);
P5('bran','aw2',0,[
 {id:'b2a_core',name:'먹물 사슬',sh:'먹물',ic:'drop',cost:16,cd:0.9,f:'proj',m:380,ml:22,len:200,el:'ink',desc:l=>'앞으로 먹물 사슬 '+pc2(380+l*22)+' · '+INK_RULE},
 {id:'b2a_act',name:'먹물 웅덩이',sh:'웅덩이',ic:'drop',cost:26,cd:7,f:'field',m:80,ml:6,dur:5,tick:0.5,w:170,el:'ink',desc:l=>'5초 동안 앞 바닥에 먹물 · 0.5초마다 '+pc2(80+l*6)+' · 먹물 독'},
 Object.assign({id:'b2a_mas'},MAS('잉크','ink')),
 {id:'b2a_sig',name:'번지는 먹',ic:'drop',desc:l=>'먹물 묻은 적이 쓰러지면 둘레에 독이 번진다 · 먹물 독 피해 +'+(l*3)+'%'},
 {id:'b2a_ult',name:'검은 장부',sh:'검은',ic:'ledgerx',cost:58,cd:22,f:'screen',m:900,ml:60,el:'ink',desc:l=>'화면 전체에 먹물 '+pc2(900+l*60)+' · 먹물'}]);
P5('bran','aw2',1,[
 {id:'b2b_core',name:'열석 던지기',sh:'열석',ic:'flame',cost:16,cd:0.9,f:'nearest',m:360,ml:20,r:220,splash:60,el:'fire',desc:l=>'가까운 적에게 달군 돌 '+pc2(360+l*20)+' · 둘레에 절반 · '+BURN_RULE},
 {id:'b2b_act',name:'달군 사슬',sh:'달군',ic:'chainx',cost:26,cd:6,f:'nova',m:260,ml:16,r:120,el:'fire',desc:l=>'사슬을 휘둘러 둘레 '+pc2(260+l*16)+' · 화상'},
 Object.assign({id:'b2b_mas'},MAS('열석','fire')),
 {id:'b2b_sig',name:'쇳물',ic:'flame',desc:l=>'화상 한 겹마다 적이 받는 피해 +'+(2+l*0.2).toFixed(1)+'% · 다섯 겹까지'},
 {id:'b2b_ult',name:'용광로',sh:'용광로',ic:'flame',cost:58,cd:22,f:'field',m:220,ml:14,dur:6,tick:0.5,w:240,el:'fire',desc:l=>'6초 동안 앞 넓은 바닥이 끓는다 · 0.5초마다 '+pc2(220+l*14)+' · 화상'}]);
P5('bran','aw2',2,[
 {id:'b2_clear',name:'저울질',sh:'저울',ic:'scale',cost:16,cd:0.9,old:1,desc:l=>'앞을 내려쳐 '+pc2(420+l*24)+' 피해 · 빚이 있으면 빚 -2 · '+GUARD_RULE},
 {id:'b2_offset',name:'상계',sh:'상계',ic:'scale',cost:0,cd:8,old:1,desc:l=>'빚을 최대 30 덜어 앞에 빚 1당 '+pc2(25+l*2)+' 피해'},
 Object.assign({id:'b2c_mas'},MAS('저울','guard')),
 {id:'b2c_sig',name:'균형',ic:'scale',desc:l=>'빚 10마다 이 줄기 스킬 피해 +'+(1+l*0.1).toFixed(1)+'%'},
 {id:'b2_forgive',name:'장부 탕감',sh:'탕감',ic:'ledgerx',cost:50,cd:22,old:1,desc:l=>'화면 전체에 '+pc2(950+l*60)+' 피해 · 빚·덧빛 0 · 3초 동안 받는 피해 -30%'}]);
P5('bran','aw3',0,[
 {id:'b3_bond',name:'얼음 보증',sh:'얼음',ic:'chainx',cost:22,cd:1.0,f:'proj',m:650,ml:36,len:170,pull:1,el:'frost',desc:l=>'얼음 사슬을 뻗어 '+pc2(650+l*36)+' · 끌어옴 · '+FROST_RULE},
 {id:'b3a_act',name:'눈보라 고리',sh:'눈보라',ic:'snow',cost:32,cd:6,f:'nova',m:360,ml:22,r:150,stacks:2,el:'frost',desc:l=>'둘레 '+pc2(360+l*22)+' · 냉기 2중첩'},
 Object.assign({id:'b3a_mas'},MAS('서리 사슬','frost')),
 {id:'b3a_sig',name:'영구 동토',ic:'snow',desc:l=>'빙결된 적이 받는 피해 +'+(15+l)+'%'},
 {id:'b3a_ult',name:'에이라의 밤',sh:'에이라',ic:'snow',cost:62,cd:26,f:'screen',m:1100,ml:75,freeze:2.5,el:'frost',desc:l=>'화면 전체 '+pc2(1100+l*75)+' · 2.5초 빙결'}]);
P5('bran','aw3',1,[
 {id:'b3_sign',name:'천둥 서명',sh:'서명',ic:'bolt',cost:40,cd:8,old:1,desc:l=>'바로 앞 하나에 '+pc2(1500+l*80)+' 피해 · 보스에게 +20% · '+SHOCK_RULE},
 {id:'b3b_act',name:'번개 연대',sh:'연대',ic:'bolt',cost:30,cd:5,f:'chain',m:400,ml:25,n:8,el:'shock',desc:l=>'번개가 적 사이를 8번 튐 · 각 '+pc2(400+l*25)},
 Object.assign({id:'b3b_mas'},MAS('천둥 인장','shock')),
 {id:'b3b_sig',name:'잔뢰',ic:'spark',desc:l=>'감전된 적이 쓰러지면 옆의 2명에게 번개 '+pc2(150+l*8)+' · 보스는 감전이 5초 이어질 때마다 벼락 세 번'},
 {id:'b3b_ult',name:'뇌우',sh:'뇌우',ic:'starfall',cost:62,cd:26,f:'rain',m:380,ml:24,n:20,dur:3,el:'shock',desc:l=>'3초 동안 벼락 20번 · 각 '+pc2(380+l*24)}]);
P5('bran','aw3',2,[
 {id:'b3e_core',name:'한 줄 사슬',sh:'한줄',ic:'chainx',cost:20,cd:1.0,f:'proj',m:600,ml:34,len:200,bind:1.5,pull:1,el:'bind',desc:l=>'앞 적들을 한 사슬로 꿰어 '+pc2(600+l*34)+' · 끌어옴 · 1.5초 동안 '+BIND_RULE},
 {id:'b3_cosign',name:'연대보증',sh:'연대',ic:'loop',cost:34,cd:8,old:1,desc:l=>'주변 적 최대 10을 4초 묶어 '+pc2(300+l*18)+' 피해 · 받은 피해의 '+(20+l)+'%를 나눠 줌 · 묶음'},
 Object.assign({id:'b3c_mas'},MAS('연대','bind')),
 {id:'b3c_sig',name:'함께 진 빚',ic:'chainx',desc:l=>'묶인 적을 조이면 둘레의 다른 묶인 적도 그 피해의 '+(20+l*2)+'%를 함께 받는다'},
 {id:'b3_names',name:'세 사람의 이름',sh:'세 이름',ic:'scale',cost:60,cd:30,old:1,desc:l=>'8초 동안 0.8초마다 화면 안 최대 12명에게 '+pc2(260+l*16)+' · 끝에 '+pc2(1300+l*85)+' 피해'}]);

/* ===== 방어 · 패시브 탭 ===== */
PL('seon','aw1','def',[{id:'s1_tower',row:0,col:1},
 {id:'s1d_veil',row:2,col:0,pre:['s1_tower'],name:'안개 장막',sh:'장막',ic:'snow',cost:26,cd:20,f:'aura',m:80,ml:6,dur:8,tick:1,r:110,dr:20,el:'frost',desc:l=>'8초 동안 받는 피해 -20% · 1초마다 둘레 '+pc2(80+l*6)+' · 냉기'},
 {id:'s1d_lens',row:2,col:2,pre:['s1_tower'],name:'단단한 렌즈',ic:'guardx',drp:0.75,desc:l=>'받는 피해 -'+(l*0.75).toFixed(1)+'%'}]);
PL('seon','aw1','pas',[{id:'s1_wick',row:0,col:1},{id:'s1_hone',row:2,col:1,pre:['s1_wick']}]);
PL('seon','aw2','def',[{id:'s2c_core',row:0,col:1,name:'파수 빛살',sh:'파수',ic:'guardx',cost:16,cd:0.9,f:'proj',m:330,ml:20,len:200,shield:5,el:'guard',desc:l=>'빛살 '+pc2(330+l*20)+' · 3초 동안 최대 HP 5% 보호막'},
 {id:'s2_watch',row:1,col:0,pre:['s2c_core']},
 {id:'s2c_sig',row:2,col:2,pre:['s2c_core'],name:'되돌려 줌',ic:'guardx',el:'guard',desc:l=>'맞을 때 '+(15+l)+'% 확률로 둘레에 반격 '+pc2(200+l*10)},
 {id:'s2c_ult',row:4,col:1,pre:['s2_watch','s2c_sig'],name:'등대지기의 밤',sh:'밤',ic:'tower',cost:55,cd:28,f:'aura',m:200,ml:12,dur:10,tick:1,r:130,dr:30,el:'guard',desc:l=>'10초 동안 받는 피해 -30% · 1초마다 둘레 '+pc2(200+l*12)}]);
PL('seon','aw2','pas',[{id:'s2_unlent',row:0,col:1},{id:'s2_equinox',row:2,col:1,pre:['s2_unlent']}]);
PL('seon','aw3','def',[{id:'s3_tag',row:0,col:1},{id:'s3_pillar',row:2,col:0,pre:['s3_tag']},
 {id:'s3d_hug',row:3,col:2,pre:['s3_tag'],name:'해의 품',sh:'해품',ic:'sun',cost:40,cd:30,f:'aura',m:150,ml:10,dur:10,tick:1,r:120,dr:25,heal:2,el:'sun',desc:l=>'10초 동안 받는 피해 -25% · 1초마다 HP 2% 회복 · 둘레 '+pc2(150+l*10)}]);
PL('seon','aw3','pas',[{id:'s3_nokeep',row:0,col:1}]);
PL('bran','aw1','def',[{id:'b1_seal',row:0,col:1},
 {id:'b1d_coat',row:2,col:0,pre:['b1_seal'],name:'철갑 외투',sh:'철갑',ic:'guardx',cost:22,cd:20,f:'aura',m:0,ml:0,dur:8,tick:0,dr:30,el:'guard',desc:l=>'8초 동안 받는 피해 -'+(30+Math.floor(l/2))+'%'},
 {id:'b1d_hold',row:2,col:2,pre:['b1_seal'],name:'버티는 셈',ic:'scale',drp:0.75,desc:l=>'받는 피해 -'+(l*0.75).toFixed(1)+'%'}]);
PL('bran','aw1','pas',[{id:'b1_book',row:0,col:1}]);
PL('bran','aw2','def',[{id:'b2_joint',row:0,col:1},
 {id:'b2c_act',row:2,col:1,pre:['b2_joint'],name:'반사 장부',sh:'반사',ic:'guardx',cost:24,cd:14,f:'aura',m:0,ml:0,dur:6,tick:0,dr:20,reflect:60,el:'guard',desc:l=>'6초 동안 받는 피해 -20% · 맞으면 둘레에 받은 피해의 '+(60+l*3)+'%를 되돌림'}]);
PL('bran','aw2','pas',[{id:'b2_nofee',row:0,col:1},{id:'b2_settle',row:2,col:1,pre:['b2_nofee']}]);
PL('bran','aw3','def',[{id:'b3_back',row:0,col:1},
 {id:'b3c_core',row:2,col:1,pre:['b3_back'],name:'보증의 사슬',sh:'보증',ic:'chainx',cost:20,cd:1.0,f:'proj',m:600,ml:34,len:170,shield:6,el:'guard',desc:l=>'사슬 '+pc2(600+l*34)+' · 3초 동안 최대 HP 6% 보호막'}]);
PL('bran','aw3','pas',[{id:'b3_nextyr',row:0,col:1}]);
/* 철갑 외투: 레벨에 따라 감소율 */
AWP.b1d_coat.drL=0.5;
/* 다른 스킬의 시너지 목록에서 없어진 스킬 지우기 */
for(const who of ['seon','bran'])for(const s of SKILLS[who])s.syn=(s.syn||[]).filter(([id])=>SKILLS[who].some(o=>o.id===id));
/* 옛 효과를 그대로 쓰지만 새 속성을 입힌 스킬: 원소 상태만 덧붙임 */
for(const id of ['s1_lens','s1_prism','s1_rings','s2_give','b1_writ','b3_bond'])AWP[id].remap=1;

/* ---------- 빌드 고르기: 각성마다 공격 탭에서 한 빌드만 ---------- */
function awPathOf(ch,tab){for(const p of AW_PATHS[ch.id][tab]){if(SKILLS[ch.id].some(s=>s.tab===tab&&s.bk===p.k&&rank(ch,s.id)>0))return p;}return null;}
const _canLearn_p=canLearn;canLearn=function(ch,s){if(s.bk){const p=awPathOf(ch,s.tab);if(p&&p.k!==s.bk)return '「'+p.n+'」 빌드를 골랐다 · 스킬 초기화로 바꿀 수 있다';}return _canLearn_p(ch,s);};
/* 옛 각성 보너스(렌즈 연마·춘분·결산 등) + 빌드 숙련 */
const _tabBonus_old=tabBonus;tabBonus=function(ch,s){let v=_tabBonus_old(ch,s);if(s.bk){const mas=SKILLS[ch.id].find(o=>o.tab===s.tab&&o.bk===s.bk&&AWP[o.id]&&AWP[o.id].slot==='mas');if(mas)v+=rank(ch,mas.id)*2;}return v;};
const masOf=(ch,el)=>{let v=0;for(const s of SKILLS[ch.id])if(s.bk&&AWP[s.id]&&AWP[s.id].slot==='mas'&&s.el===el)v=Math.max(v,rank(ch,s.id));return v+trait(ch,'elAmp')/2;};/* 숙련 레벨 (모든 원소 효과 %는 레벨로 바꿔 더한다) */
const sigR=id=>Math.max(rank(C.seon,id)||0,rank(C.bran,id)||0);

/* ---------- 원소 특징을 바꾸는 패시브 ---------- */
/* TRAIT[스킬 id]={이름:레벨=>값}. trait 는 지금 쓰는 캐릭터, traitAll 은 쉬는 사람까지 본 값 */
const TRAIT={b3c_sig:{tightShare:l=>20+l*2},s3c_sig:{shadowL:l=>0.3+l*0.035},b1b_sig:{burnPop:l=>120+l*6},b2b_sig:{burnTaken:l=>2+l*0.2},s2a_sig:{sunTaken:l=>2+l*0.2},s3a_sig:{sunLeft:l=>8+l*0.9}};
let TRAIT_IX=null;/* 이름 → [[스킬 id, 값]] · NEWSK 가 패시브를 더하면 다시 만든다 */
function trait(ch,k){if(!TRAIT_IX){TRAIT_IX={};for(const id in TRAIT)for(const n in TRAIT[id])(TRAIT_IX[n]=TRAIT_IX[n]||[]).push([id,TRAIT[id][n]]);}
  let v=0;for(const [id,f] of TRAIT_IX[k]||[]){const l=rank(ch,id);if(l>0)v+=f(l);}return v;}
const traitAll=k=>Math.max(C.seon?trait(C.seon,k):0,C.bran?trait(C.bran,k):0);

/* ---------- 원소 상태 ---------- */
/* 화염: 맞힐 때마다 화상이 한 겹씩 쌓인다. 겹마다 세기와 남은 시간을 따로 가진다.
   burns=[{t 남은 시간, m 0.5초 피해, em 꺼진 뒤 숯 세기}] · burnT·burnM 은 겹을 모은 값 (다른 파일은 이것만 읽는다)
   옆으로 옮겨붙는 것은 기본 효과가 아니라 패시브(s1b_sig·d1b0_sig2)를 찍어야 나온다. */
const BURN={max:5,t:4,pow:0.03};
const burnN=e=>e.burnT>0&&e.burns?e.burns.length:0;
const burnCap=ch=>BURN.max+Math.floor(trait(ch,'burnCap'))+(ElementMaster.gear(ch,'fire')?3:0);
function burnSum(e){let t=0,m=0;for(const b of e.burns||[]){t=Math.max(t,b.t);m+=b.m;}for(const b of e.embers||[]){t=Math.max(t,b.t);m+=b.m;}e.burnT=t;e.burnM=m;}
function burnAdd(e,m,t,em,ch){const L=e.burns=e.burns||[],cap=burnCap(ch||A());
  if(L.length<cap)L.push({t,m,em});
  else{let w=L[0];for(const b of L)if(b.m*b.t<w.m*w.t)w=b;if(m*t>=w.m*w.t)Object.assign(w,{t,m,em});}
  e.burnTick=e.burnTick||0.5;burnSum(e);}
function burnTickDown(e,dt){for(const b of e.burns||[]){b.t-=dt;if(b.t<=0&&b.em>0)(e.embers=e.embers||[]).push({t:3,m:b.m*b.em});}
  if(e.burns)e.burns=e.burns.filter(b=>b.t>0);if(e.embers){for(const b of e.embers)b.t-=dt;e.embers=e.embers.filter(b=>b.t>0).slice(-BURN.max);}}
/* 화염 스킬이 맞은 뒤: 봉랍 녹이기(꽉 찬 화상이 터짐) · 녹는 쇠(쇳물이 튐) */
function burnFull(e,m,ch){if(e.gone||burnN(e)<BURN.max)return;const x=e.x+e.w/2,y=e.y+e.h/2,near=r=>live().filter(o=>o!==e&&Math.hypot(o.x+o.w/2-x,o.y+o.h/2-y)<r);
  const pop=trait(ch,'burnPop')/100;if(pop&&!(e.burnPopAt>S.time)){e.popFrame=S.time;e.burnPopAt=S.time+5;let left=0;for(const b of e.burns)left+=b.m*Math.ceil(b.t/0.5);
    vfx.push({k:'ring',tr:1,col:EL.fire.rgb,r0:6,r1:70,t:0.35,T:0.35});burst(x,y,'#ff8a3a',16,100);for(const o of near(70))dotHit(o,left*pop/2);dotHit(e,left*pop);}
  const sp=trait(ch,'burnSplash')/100;if(sp&&!e.gone){const L=near(70).slice(0,4);burst(x,y,'#ffb060',5,70);if(L.length)for(const o of L)dotHit(o,m*sp);else dotHit(e,m*sp/2);}}
function applyEl(e,el,m,o){if(e.gone)return;const ch=A(),dur=1+trait(ch,'statT')/100,mas=masOf(ch,el)*2/100+(typeof elB==='function'?elB(ch,el):0);o=o||{};
  if(el==='fire')burnAdd(e,m*BURN.pow*(1+mas+(sigR('s1b_sig')*3)/100+trait(ch,'burnP')/100),(BURN.t+trait(ch,'burnT'))*dur,trait(ch,'ember')/100,ch);
  if(el==='water'){e.vulnT=S.time+(o.vt||4)*dur;e.vulnK=1+mas;e.vulnAct=trait(ch,'waterAct')/100;}
  if(el==='frost'){e.chill=(e.chill||0)+(o.stacks||1);e.chillT=2.5*dur;if(e.chill>=3){e.chill=0;freezeE(e,1.2);}}
  if(el==='shock'){e.shockT=2*dur;if(!o.noArc)shockArc(e,m,ch,mas);}
  /* 먹물 독: 겹치지 않고 8초 간다. 묻은 채로 1초가 지날 때마다 10%씩 세진다 (2배까지). 다시 묻히면 시간만 새로, 세기는 더 센 쪽 */
  if(el==='ink'){const v=m*0.06*(1+mas+(sigR('b2a_sig')*3+trait(ch,'inkP'))/100);if(!(e.inkT>0)){e.inkAge=0;e.inkReal=0;e.inkM=0;}e.inkT=8*dur;e.inkM=Math.max(e.inkM||0,v);e.inkCap=2+trait(ch,'inkCap');e.inkTick=e.inkTick||0.5;}
  /* 바람: 나에게 끌려오고, 세 번 휩쓸리면 기절 */
  if(el==='wind'){e.windT=2.5*dur;if(!o.noPull&&!bigE(e)){const d=pc().x+P.face*20-(e.x+e.w/2);e.x+=clamp(d*0.35,-30,30);}
    if(!(e.windLock>S.time)&&(e.windN=(e.windN||0)+1)>=3){const t=0.8*(1+mas+trait(ch,'windStun')/100);e.windN=0;e.windLock=S.time+t+1;stunE(e,t);
      if(ElementMaster.has(ch,'wind')){e.vortex=S.time+1;e.vortexX=midE(e).x;e.windOwner=ch;ElementMaster.pulse(e,'회오리눈','#96efd0');}}}
  if(el==='bind')bindE(e,o.bind||1.5);
  if(el==='fire'&&!o.noArc)burnFull(e,m,ch);
  if(o.mark)e.markT=S.time+o.mark*dur;
  if(o.stun)stunE(e,o.stun);if(o.freeze)freezeE(e,o.freeze);}
/* 쓰러진 적의 불을 겹째 옮긴다 (가장 센 겹부터 n겹) */
function burnSpread(e,to,n){const L=(e.burns||[]).slice().sort((a,b)=>b.m-a.m).slice(0,n);for(const o of to)for(const b of L)burnAdd(o,b.m,BURN.t+trait(A(),'burnT'),b.em,A());}
/* 끌려오거나 묶이지 않는 큰 적 */
const bigE=e=>!!(e.boss||e.fboss||e.gb||e.g2boss||e.rboss);
/* 속박: 자리에서 움직이지 못할 뿐 공격은 한다 (p9zzzb Elements.tick 이 rootUntil 동안 가로 위치를 잡아 둔다). 큰 적은 묶임 표시만 남아 조이기가 듣는다 */
function bindE(e,t){if(e.gone||e.state==='bound')return;if(ElementMaster.gear(A(),'bind')&&!e.release)e.release={ch:A(),v:0};
  e.bindT=Math.max(e.bindT||0,S.time+t);if(!bigE(e))e.rootUntil=Math.max(e.rootUntil||0,S.time+t);}
const bound=e=>e.bindT>S.time;
/* 기절에 면역인 보스는 대신 3초 흔들린다: 받는 피해 +10%, 「기절한 적」 조건이 듣는다. 끝나고 3초는 다시 걸리지 않는다 */
const swaying=e=>e.swayT>S.time;
{const _st=stunE;stunE=function(e,t){t*=1+trait(A(),'stunP')/100;if(e.boss&&e.state!=='bound'&&!e.gone){if(!(e.swayAt>S.time)){e.swayT=S.time+3+trait(A(),'swayT');e.swayAt=e.swayT+3;floats.push({x:e.x+e.w/2,y:e.y-6,t:'흔들림',life:0.8,col:'#ffd8a0'});}return;}return _st(e,t);};}
/* 물: 취약한 적 */
const vuln=e=>e&&e.vulnT>S.time?e.vulnK||1:0;
const VULN={slow:0.45,crit:10,critD:25,dodge:20};
/* 냉기: 얼어 있는 동안 받은 피해를 모았다가 풀릴 때 깨진다 (iceBreak, p9zzzzzt0). 기절하지 않는 보스는 3초 흔들리는 동안 모은다 */
const iced=e=>e.iceT>S.time;
function freezeE(e,t){if(e.gone||e.state==='bound')return;const ch=A();
  if(e.boss){if(e.iceAt>S.time)return;stunE(e,t);t=3;e.iceAt=S.time+t+3;}
  else{t*=(1+trait(ch,'iceT')/100)*(1+trait(ch,'stunP')/100);e.frozenT=S.time+t;stunE(e,t/(1+trait(ch,'stunP')/100));}
  if(e.iceM==null)e.iceM=0;e.iceT=Math.max(e.iceT||0,S.time+t);burst(e.x+e.w/2,e.y+e.h/2,'#c8f0ff',8,60);}
function dotHit(e,m){if(e.gone)return;const st=e.stun,vx=e.vx;hitMob(e,m,0,'dot');if(!e.gone){e.stun=st;e.vx=vx;}}
function vfxLine(a,b,rgb){vfx.push({k:'line',tr:1,col:rgb,from:midE(a),x:b.x+b.w/2,y:b.y+b.h/2,t:0.25,T:0.25});burst(b.x+b.w/2,b.y+b.h/2,'rgb('+rgb+')',5,60);}
/* 상태 진행 · 둔화 */
const _updateMob_el=updateMob;updateMob=function(e,dt){const x0=e.x;_updateMob_el(e,dt);elStatusTick(e,dt,x0);};
/* 제 움직임을 따로 도는 적(2탄 사냥터 주인 · 중간보스 …)도 이것은 불러야 화상 · 중독 · 얼음이 듣는다. x0 = 움직이기 전 자리(둔화) */
function elStatusTick(e,dt,x0){if(e.gone)return;ElementMaster.tick(e,dt);
  if(vuln(e)){if(!e.boss)e.x=x0+(e.x-x0)*(1-VULN.slow);if(e.vulnAct>0)e.cd+=dt*e.vulnAct;if(Math.random()<dt*3)burst(e.x+e.w/2,e.y+4,'#7ac8ff',1,20);}
  if(e.chillT>0){e.chillT-=dt;if(!e.boss)e.x=x0+(e.x-x0)*0.55;if(e.chillT<=0)e.chill=0;if(Math.random()<dt*3)burst(e.x+e.w/2,e.y+4,'#c8f0ff',1,20);}
  if(e.burnT>0){e.burnTick-=dt;if(e.burnTick<=0){e.burnTick=0.5;burnSum(e);dotHit(e,e.burnM);burst(e.x+e.w/2,e.y+e.h/2,'#ff9a4a',2+burnN(e),40);if(e.gone)return;}burnTickDown(e,dt);burnSum(e);}
  if(e.inkT>0){e.inkT-=dt;e.inkReal=(e.inkReal||0)+dt;e.inkAge=(e.inkAge||0)+dt*(ElementMaster.gear(A(),'ink')?2:1);e.inkTick-=dt;if(e.inkTick<=0){e.inkTick=0.5;dotHit(e,e.inkM*Math.min(e.inkCap||2,1+(e.inkAge||0)*0.1));if(e.gone)return;burst(e.x+e.w/2,e.y+e.h/2,'#7a6ab8',3,30);}}
  if(e.shockT>0){e.shockT-=dt;shockHold(e,dt);if(e.gone)return;}else e.shockRun=0;if(e.windT>0)e.windT-=dt;if(e.iceM!=null&&!iced(e))iceBreak(e);}
/* 받는 피해 증가 */
const _hitMob_el=hitMob;hitMob=function(e,m,kb,tag){if(e&&!e.gone){let a=0;const now=S.time;
  if(iced(e))a+=traitAll('iceTaken')+Math.max(sigR('s1c_sig')?15+sigR('s1c_sig'):0,sigR('b3a_sig')?15+sigR('b3a_sig'):0);
  if(e.burnT>0)a+=Math.min(BURN.max,burnN(e))*traitAll('burnTaken')+Math.min(8,burnN(e))*trait(A(),'burnHit');
  if(e.sunN>0&&e.sunT>now)a+=e.sunN*traitAll('sunTaken');
  if(vuln(e)&&sigR('s2b_sig'))a+=10+sigR('s2b_sig');
  if(e.inkT>0)a+=10;if(e.markT>now)a+=15;
  if(e.windT>0&&sigR('s2w_sig'))a+=10+sigR('s2w_sig');
  if(swaying(e))a+=10;if(swaying(e)||e.stun>.3)a+=traitAll('swayP');
  if(bound(e)&&sigR('b1a_sig'))a+=10+sigR('b1a_sig');
  if(e.hp<e.hpMax*0.5&&rank(A(),'b1c_sig'))a+=10+rank(A(),'b1c_sig');
  if(a)m*=1+a/100;}return _hitMob_el(e,m,kb,tag);};
/* 쓰러질 때: 옮겨붙는 불, 잔광·잔뢰, 봉랍, 번지는 먹, 들은 말 */
const _harvest_el=harvest;harvest=function(e,full){const was=e.gone;_harvest_el(e,full);if(was)return;const x=e.x+e.w/2,y=e.y+e.h/2;
  const near=(r,n)=>live().filter(o=>Math.hypot(o.x+o.w/2-x,o.y+o.h/2-y)<r).slice(0,n||99);
  if(e.burnT>0&&sigR('s1b_sig'))burnSpread(e,near(80,4),BURN.max);
  else if(e.burnT>0&&rank(A(),'d1b0_sig2'))burnSpread(e,near(90,3),2);
  if(e.shockT>0){const v=Math.max(sigR('s1a_sig')?120+sigR('s1a_sig')*6:0,sigR('s3b_sig')?120+sigR('s3b_sig')*6:0,sigR('b3b_sig')?150+sigR('b3b_sig')*8:0);if(v)for(const o of near(130,2)){vfxLine(e,o,EL.shock.rgb);dotHit(o,v/100*(A().st.aw||1));}}
  if(e.inkT>0&&sigR('b2a_sig'))for(const o of near(80,4)){o.inkT=8;o.inkM=Math.max(o.inkT>0?o.inkM||0:0,e.inkM);o.inkAge=Math.max(o.inkAge||0,e.inkAge||0);o.inkCap=e.inkCap;o.inkTick=0.5;}
  if(e.markT>S.time&&rank(C.seon,'s3c_sig')){const ch=C.seon,l=rank(ch,'s3c_sig');ch.L=Math.min(Lmx(ch),ch.L+3);for(const k in ch.cd)ch.cd[k]=Math.max(0,ch.cd[k]-(0.2+l*0.02));}};

/* ---------- 효과 실행 ---------- */
const awRgb=el=>EL[el].rgb;
function awCast(ch,s,d,l){const M2=b=>skMult(ch,s,b)*(ch.id==='bran'&&s.bk==='b2'&&s.tab==='aw2'&&rank(ch,'b2c_sig')?1+Math.floor((ch.D||0)/10)*(1+rank(ch,'b2c_sig')*0.1)/100:1);
  const m=M2(d.m+d.ml*l),f=P.face,c=pc(),el=d.el||s.el,o={stacks:d.stacks,mark:d.mark,stun:d.stun,freeze:d.freeze,bind:d.bind,vt:d.vt,noPull:d.f==='field'&&d.pull},rgb=awRgb(el),col=EL[el].c[1];
  const hit=(e,mm,kb)=>{if(el==='wind')kb=0;const hp=e.hp;hitMob(e,mm,kb||0,el);if(e.hp>=hp)return;if(d.pull&&!e.boss&&!e.fboss&&!e.gb)e.x+=(c.x+f*24-e.x)*0.6;applyEl(e,el,mm,o);};
  switch(d.f){
    case 'proj':{const hb=front(d.len||200,d.h||18);vfx.push({k:'beam',x:hb.x,y:hb.y,w:hb.w,h:Math.min(hb.h,18),t:0.25,T:0.25});for(let i=0;i<6;i++)burst(hb.x+Math.random()*hb.w,hb.y+hb.h/2,col,2,50);
      for(const e of live())if(overlap(hb,e))hit(e,m,f*(d.kb||40));
      if(d.shield){ch.shield=Math.max(ch.shield||0,ch.st.hpMax*d.shield/100);ch.shieldT=S.time+3;}break;}
    case 'chain':{const n=(d.n||4)+Math.floor(l/10);let cur=nearest(1,220)[0];const seen=new Set();for(let i=0;i<n&&cur;i++){const e=cur;seen.add(e);later(i*0.07,()=>{if(!e.gone){hit(e,m,0);vfx.push({k:'line',x:e.x+e.w/2,y:e.y+e.h/2,t:0.25,T:0.25});burst(e.x+e.w/2,e.y+e.h/2,col,4,60);}});
      cur=live().filter(x=>!seen.has(x)).map(x=>({x,d:Math.hypot(x.x-e.x,x.y-e.y)})).filter(x=>x.d<150).sort((a,b)=>a.d-b.d)[0];cur=cur&&cur.x;}break;}
    case 'fan':{const n=d.n||5,cnt=new Map();for(let i=0;i<n;i++){const a=(-30+60*i/(n-1))*Math.PI/180;later(i*0.03,()=>{vfx.push({k:'line',x:c.x+f*Math.cos(a)*200,y:c.y+Math.sin(a)*200,t:0.2,T:0.2});
      for(const e of live()){const k=cnt.get(e)||0;if(k>=2)continue;const dx=(e.x+e.w/2-c.x)*f,dy=e.y+e.h/2-c.y;if(dx>0&&dx<210&&Math.abs(Math.atan2(dy,dx)-a)<0.12){hit(e,m,f*40);cnt.set(e,k+1);}}});}break;}
    case 'nova':{vfx.push({k:'ring',col:rgb,r0:8,r1:d.r||110,t:0.4,T:0.4});burst(c.x,c.y,col,16,d.r||110);for(const e of live())if(Math.hypot(e.x+e.w/2-c.x,e.y+e.h/2-c.y)<(d.r||110))hit(e,m,0);break;}
    case 'pillar':{const x=c.x+f*(d.dist||150),gy=P.y+P.h;vfx.push({k:'ray',x,y:gy,t:0.5,T:0.5});burst(x,gy-30,col,24,120);S.shake=4;for(const e of live())if(Math.abs(e.x+e.w/2-x)<(d.w||80)&&Math.abs(e.y+e.h-gy)<90)hit(e,m,0);break;}
    case 'field':{const x0=c.x+f*((d.w||160)/2+10),gy=P.y+P.h,w=d.w||160,n=Math.round(d.dur/d.tick);for(let i=0;i<n;i++)later(i*d.tick,()=>{burst(x0+rnd(-w/2,w/2),gy-3,col,5,40);
      for(const e of live())if(Math.abs(e.x+e.w/2-x0)<w/2&&Math.abs(e.y+e.h-gy)<40){hit(e,m,0);if(d.pull&&!e.boss&&!e.fboss&&!e.gb)e.x+=(x0-(e.x+e.w/2))*0.25;}});break;}
    case 'nearest':{const t=nearest(1,d.r||180)[0];if(!t)break;const x=t.x+t.w/2,y=t.y+t.h/2;hit(t,m,f*60);vfx.push({k:'stamp',x,y:t.y,t:0.4,T:0.4});burst(x,y,col,16,90);
      if(d.splash)for(const e of live())if(e!==t&&Math.hypot(e.x+e.w/2-x,e.y+e.h/2-y)<d.splash)hit(e,m/2,0);break;}
    case 'multi':{nearest(d.n||8,260).forEach((e,i)=>later(i*0.06,()=>{if(!e.gone){hit(e,m,0);vfx.push({k:'ray',x:e.x+e.w/2,y:e.y+e.h,t:0.3,T:0.3});}}));S.flash=0.12;break;}
    case 'rain':{const n=(d.n||5)+(s.id.startsWith('s3b')?Math.floor(rank(C.seon,'s3b_sig')/4):0),gy=P.y+P.h;for(let i=0;i<n;i++)later(Math.random()*(d.dur||1),()=>{const x=pc().x+P.face*rnd(30,240);vfx.push({k:'ray',x,y:gy,t:0.35,T:0.35});burst(x,gy-10,col,8,70);
      for(const e of live())if(Math.abs(e.x+e.w/2-x)<38&&Math.abs(e.y+e.h-gy)<70)hit(e,m,0);});break;}
    case 'screen':{S.flash=0.35;S.shake=5;for(const e of screenAll()){if(d.pullAll&&!e.boss&&!e.fboss&&!e.gb)e.x+=(c.x+f*60-e.x)*0.5;hit(e,m,0);burst(e.x+e.w/2,e.y+e.h/2,col,6,60);}break;}
    case 'summon':{const n=Math.round(d.dur/d.tick);for(let i=0;i<n;i++)later(i*d.tick,()=>{const t=nearest(1,220)[0];if(!t)return;hit(t,m,0);vfx.push({k:'line',x:t.x+t.w/2,y:t.y+t.h/2,t:0.25,T:0.25});burst(t.x+t.w/2,t.y+t.h/2,col,6,50);});toast(s.name,1);break;}
    case 'aura':{ch.buf.awAura={sid:s.id,t:d.dur,dr:(d.dr||0)+(d.drL?Math.floor(l*d.drL):0),reflect:d.reflect?d.reflect+l*3:0,m,el};if(d.shieldP){ch.shield=Math.max(ch.shield||0,ch.st.hpMax*(d.shieldP+(d.shieldL||0)*l)/100);ch.shieldT=S.time+d.dur;}vfx.push({k:'ring',col:rgb,r0:8,r1:50,t:0.5,T:0.5});
      if(d.tick){const n=Math.round(d.dur/d.tick);for(let i=1;i<=n;i++)later(i*d.tick,()=>{if(!ch.buf.awAura)return;if(d.heal){ch.hp=Math.min(ch.st.hpMax,ch.hp+ch.st.hpMax*d.heal/100);}const cc=pc();vfx.push({k:'ring',col:rgb,r0:10,r1:d.r||120,t:0.35,T:0.35});for(const e of live())if(Math.hypot(e.x+e.w/2-cc.x,e.y+e.h/2-cc.y)<(d.r||120))hit(e,m,0);});}
      toast(s.name,1.2);break;}
  }
}
/* 옛 효과 스킬에도 원소 상태를 입힌다 (맞은 적에게) */
const _awEffect_p=awEffect;awEffect=function(ch,sid,l){const d=AWP[sid],s=skDef(ch,sid);if(d&&d.f&&!d.remap)return awCast(ch,s,d,l);
  if(d&&d.remap){return awCast(ch,s,d,l);}
  const el=d&&s&&s.el;if(el){const before=new Map(live().map(e=>[e,e.hp]));_awEffect_p(ch,sid,l);later(0.05,()=>{for(const [e,hp] of before)if(!e.gone&&e.hp<hp)applyEl(e,el,skMult(ch,s,100),{});});return;}
  return _awEffect_p(ch,sid,l);};
/* 보호막 · 오라(받는 피해 감소·되돌림) · 되돌려 줌 */
const _hurtPlayer_p=hurtPlayer;hurtPlayer=function(dmg,x,unavoidable,inner){if(P.inv>0||P.dashT>0||S.state!=='play')return _hurtPlayer_p(dmg,x,unavoidable,inner);const ch=A();
  {let drp=0;for(const sk of SKILLS[ch.id]){const a=AWP[sk.id];if(a&&a.drp)drp+=rank(ch,sk.id)*a.drp;}if(drp)dmg*=1-Math.min(30,drp)/100;}
  const au=ch.buf.awAura;if(au){if(au.dr)dmg*=1-au.dr/100;if(au.reflect){const v=dmg*au.reflect/100,cc=pc();for(const e of live())if(Math.hypot(e.x+e.w/2-cc.x,e.y+e.h/2-cc.y)<110){e.hp-=v;e.hpShow=3;if(e.hp<=0)defeatEnemy(e);}}}
  if(ch.shield>0&&ch.shieldT>S.time){const a=Math.min(ch.shield,dmg);ch.shield-=a;dmg-=a;if(dmg<=0){floats.push({x:P.x+5,y:P.y-6,t:'보호막',life:0.5,col:'#c8d8ff'});return;}}
  if(P.cur==='seon'&&rank(C.seon,'s2c_sig')&&Math.random()<(15+rank(C.seon,'s2c_sig'))/100){const l=rank(C.seon,'s2c_sig'),cc=pc(),s=skDef(C.seon,'s2c_sig');vfx.push({k:'ring',col:EL.guard.rgb,r0:8,r1:90,t:0.3,T:0.3});for(const e of live())if(Math.hypot(e.x+e.w/2-cc.x,e.y+e.h/2-cc.y)<90)hitMob(e,skMult(C.seon,s,200+l*10),0);}
  return _hurtPlayer_p(dmg,x,unavoidable,inner);};

/* ---------- 옛 각성 스킬 점수 돌려주기 (한 번) ---------- */
XKEYS.push('awpv','qTrack');
function awPathMigrate(){if(S.state==='title')return;S.awpv=S.awpv||{};for(const id of ['seon','bran']){const ch=C[id];if(!ch||S.awpv[id]>=2)continue;let n=0;
  const aw=new Set(SKILLS[id].filter(s=>/^aw/.test(s.tab)).map(s=>s.id)),known=new Set(SKILLS[id].map(s=>s.id));
  for(const k of Object.keys(ch.sk))if(aw.has(k)||(!known.has(k)&&/^[sb][123]/.test(k))){n+=ch.sk[k];delete ch.sk[k];}
  for(const k of Object.keys(ch.keys||{}))if(ch.keys[k]&&(aw.has(ch.keys[k])||!known.has(ch.keys[k])))ch.keys[k]=null;
  ch.spFree+=n;S.awpv[id]=2;if(n)logMsg(ch.name+' · 각성 트리가 공격 빌드 3갈래로 바뀌어 SP '+n+'을 돌려받았다','#ffe08a');}}
const _updateTQ_p=updateTQ;updateTQ=function(dt){awPathMigrate();_updateTQ_p(dt);};

/* ---------- 각성 공격 탭: 빌드 이름 (열 아래) ---------- */
const _drawSkillWin_p=drawSkillWin;drawSkillWin=function(){_drawSkillWin_p();if(S.skPage!=='aw'||(S.skBranch||'atk')!=='atk')return;const ch=A(),tab=S.skStage||'aw1';
  const x=150,y=40,p=awPathOf(ch,tab);
  (AW_PATHS[ch.id][tab]||[]).forEach((b,i)=>{const cx=x+56+i*92+50,on=p&&p.k===b.k,off=p&&!on;
    rr(cx-44,y+411,88,18,5,on?EL[b.el].c[1]:'rgba(20,16,12,0.85)',on?'#ffe08a':'#6a5a48');
    txt('「'+b.n+'」',cx,y+424,11,on?'#1a1208':off?'#6a5a48':EL[b.el].c[0],'center','900');
    hit(cx-44,y+411,88,18,null,['「'+b.n+'」 빌드 · '+EL[b.el].n,b.d,p?(on?'고른 빌드':'다른 빌드는 스킬 초기화 뒤에'):'첫 점수를 넣는 빌드 하나만 배울 수 있다']);});};
/* ---------- 간단한 아이콘 (원소 색) ---------- */
const _skIcon_p=skIcon;skIcon=function(s){if(!s.drawn||(GameArt.skillIcons&&GameArt.skillIcons.ids.includes(s.id)&&!AWP[s.id].f))return _skIcon_p(s);
  const key='p_'+s.id;if(SKI[key])return SKI[key];const c=mkC(16,16),x=c.getContext('2d'),[L,M1,D]=s.col0;
  const px=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w||1,h||1);};const disc=(cx,cy,r,col)=>{x.fillStyle=col;for(let dy=-r;dy<=r;dy++){const w=Math.floor(Math.sqrt(r*r-dy*dy+.5));x.fillRect(cx-w,cy+dy,w*2+1,1);}};
  const line=(x0,y0,x1,y1,col,w)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let i=0;i<=n;i++)px(col,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w||1,w||1);};
  px(D,0,0,16,16);px(M1,1,1,14,14);px(D,2,2,12,12);
  switch(s.ic){
    case 'bolt':line(9,2,5,8,L,2);line(5,8,10,8,L,2);line(10,8,6,14,L,2);break;
    case 'fan':for(const a of [-0.5,-0.25,0,0.25,0.5])line(3,8,3+Math.round(Math.cos(a)*10),8+Math.round(Math.sin(a)*10),L);disc(3,8,1,'#fff');break;
    case 'flame':disc(8,10,3,M1);line(8,3,6,9,L,2);disc(8,11,1,L);break;
    case 'drop':disc(8,10,3,L);line(8,3,6,8,L,1);line(8,3,10,8,L,1);px(D,7,9,1,1);break;
    case 'snow':line(8,3,8,13,L);line(3,8,13,8,L);line(4,4,12,12,L);line(12,4,4,12,L);px('#fff',7,7,2,2);break;
    case 'wave':for(let i=0;i<12;i++){px(L,2+i,8+Math.round(Math.sin(i/1.9)*2));px(M1,2+i,11+Math.round(Math.sin(i/1.9+1)*2));}break;
    case 'swirl':for(let i=0;i<28;i++){const a=i/4,r=1+i/5;px(L,8+Math.round(Math.cos(a)*r),8+Math.round(Math.sin(a)*r));}break;
    case 'sun':disc(8,8,3,L);for(let i=0;i<8;i++){const a=i*Math.PI/4;px(L,8+Math.round(Math.cos(a)*5.5),8+Math.round(Math.sin(a)*5.5));}break;
    case 'tower':px(L,7,4,2,9);px(M1,5,12,6,2);disc(8,4,2,'#fff');break;
    case 'starfall':for(const [a,b] of [[11,3],[6,6],[10,9]]){line(a-3,b-3,a,b,M1);px(L,a,b,2,2);}px(L,4,12,2,2);break;
    case 'shadowh':disc(8,9,4,M1);px(D,6,7,1,2);px(D,9,7,1,2);line(5,13,4,15,M1);line(11,13,12,15,M1);break;
    case 'chainx':for(let i=0;i<4;i++){const cx=4+i*3,cy=12-i*3;px(L,cx-1,cy-1,3,1);px(L,cx-1,cy+1,3,1);px(L,cx-1,cy,1,1);px(L,cx+1,cy,1,1);}break;
    case 'stampf':px(L,5,3,6,3);px(M1,7,6,2,4);px(L,4,10,8,3);px('#fff',6,11,4,1);break;
    case 'mace':line(4,13,9,8,M1,2);disc(10,6,3,L);px(D,10,6,1,1);break;
    case 'hammer':px(L,4,4,8,4);line(8,8,8,14,M1,2);break;
    case 'guardx':px(L,4,3,8,7);line(4,10,8,14,L);line(12,10,8,14,L);px(M1,6,5,4,4);break;
    case 'scale':line(8,3,8,13,L);line(3,6,13,6,L);px(M1,2,8,4,2);px(M1,10,8,4,2);break;
    case 'ledgerx':px(L,4,3,8,10);px(D,6,5,4,1);px(D,6,7,4,1);px(D,6,9,3,1);break;
    case 'loop':for(let i=0;i<24;i++){const a=i/24*6.283;px(L,8+Math.round(Math.cos(a)*4),8+Math.round(Math.sin(a)*4));}break;
    case 'orb':disc(8,8,4,L);px('#fff',6,6,2,1);break;
    case 'beam':line(2,8,14,8,L,2);px('#fff',3,8,10,1);break;
    case 'rain':for(const [a,b] of [[3,2],[7,4],[11,1],[5,9],[10,8]])px(L,a,b,1,4);break;
    case 'bell':disc(8,8,4,L);px(L,4,9,9,3);px(D,7,13,2,1);break;
    case 'spark':for(const [a,b] of [[8,3],[4,8],[12,8],[8,13]])line(8,8,a,b,L);px('#fff',7,7,2,2);break;
    case 'star':line(8,3,8,13,L);line(3,8,13,8,L);px('#fff',7,7,2,2);px(L,5,5);px(L,11,5);px(L,5,11);px(L,11,11);break;
    default:disc(8,8,4,L);}
  return SKI[key]=c;};
