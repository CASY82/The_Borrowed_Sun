/* ===== 4차(Lv150) · 5차(Lv200) 각성 (사용자 요청 2026-12-23) — 기획서 awaken-45-gdd-v1.html =====
   시험이 없다. 몬스터가 떨어뜨리는 책을 읽으면 그 칸이 열리고, 같은 책을 더 읽으면 5단계까지 오른다.
   4차 = 이미 고른 1·2·3차 빌드를 강화하는 칸(메아리·옮기기·끝자락), 5차 = 앞서 고른 원소 둘을 섞는 칸(조합기 36가지).
   1탄은 책 한 권으로 세온·브란의 같은 자리가 함께 오른다(S.awb). 2탄은 새벽 하나.
   이 파일은 두 게임이 함께 쓴다. 2탄은 새벽 스킬이 들어선 뒤(q33)에 AW45.init(2)를 부른다.
   p9zzzzzp = 화면, p9zzzzzq = 연출·소리. */
const AW45=(()=>{
const MAX=5,PAGE='bk_page',PAGE_COST=60,PAGE_BACK=20;
/* 줄마다 필요한 레벨 */
const LV={1:{aw4:[150,160,170,180,190],aw5:[200,205,210,220,230]},2:{aw4:[150,160,170,180,190],aw5:[200,202,204,207,210]}};
const STAGE={seon:{aw4:'겹등지기',aw5:'세 빛을 섞는 이'},bran:{aw4:'덧쓰는 서기',aw5:'마지막 매듭'},dawn:{aw4:'이어 매는 손',aw5:'셋이 만든 새벽'}};

/* ---------- 칸 ----------  값 v = [기본, 단계마다]. 실제 값 = 기본 + 단계 × 증가 */
const ORD=['첫','둘째','셋째'],WORD={seon:'등',bran:'고리',dawn:'매듭'},CH={seon:'seon',bran:'bran',dawn:'seon'};
const CELLS=[];
const add=(who,key,row,col,name,sh,ic,vals,desc,o)=>CELLS.push(Object.assign({id:who[0]+(row>=5?5:4)+'_'+key,key,who,char:CH[who],tab:row>=5?'aw5':'aw4',row:row%5,col,name,sh,ic,vals,desc,link:[],book:(row>=5?'bk5_':'bk4_')+key},o));
for(const who of ['seon','bran','dawn']){
  const W=WORD[who],verb={seon:'쏜다',bran:'내리친다',dawn:'푼다'}[who];
  for(let i=0;i<3;i++){const n=i+1,to=n%3+1,nm=ORD[i]+' '+W;
    add(who,'e'+n,0,i,nm+'의 메아리','울림'+n,'loop',{pow:[20,6]},n+'차 핵심기를 세 번 쓸 때마다 한 번 더 메아리친다 · 메아리 피해 {pow}% (재사용 3초 이상인 핵심기는 쓸 때마다, 절반 세기)',{src:n});
    add(who,'t'+n,1,i,nm+'의 빛 옮기기','옮김'+n,'wave',{pct:[5,1.6]},to+'차 공격 스킬에 '+n+'차 원소가 옮겨 붙는다 · 맞힌 피해의 {pct}%를 한 번 더 · 상태이상도 함께 (같은 적에게 0.3초마다)',{src:n,to,link:['e'+n]});
    add(who,'f'+n,3,i,nm+'의 끝자락','끝자락'+n,'swirl',{pow:[20,6]},n+'차 궁극기 뒤에 끝자락이 남는다 · 궁극기 피해의 {pow}%를 뒤이어 나눠 준다',{src:n,link:['t'+n]});}
  add(who,'cap',4,1,{seon:'세 등 한꺼번에',bran:'세 줄 한꺼번에',dawn:'세 매듭 한꺼번에'}[who],{seon:'세 등',bran:'세 줄',dawn:'세매듭'}[who],{seon:'tower',bran:'chainx',dawn:'loop'}[who],{pow:[40,8]},'1·2·3차 핵심기를 0.2초 사이로 모두 '+verb+' · 각각 {pow}% 세기',{active:true,cost:who==='bran'?55:60,cd:18,link:['f1','f2','f3']});
  add(who,'mix',5,1,{seon:'빛을 섞는 손',bran:'고리를 꿰는 손',dawn:'실을 꼬는 손'}[who],'섞는손','star',{win:[3,.4],dmg:[0,3]},'이어 쓰는 시간 {win}초 (처음엔 3초) · 조합기 피해 +{dmg}%');
  for(const [k,a,b,row,col,link] of [['m12',1,2,6,0,['mix']],['m23',2,3,6,2,['mix']],['m13',1,3,7,1,['m12','m23']]])
    add(who,k,row,col,{m12:'첫',m23:'둘째',m13:'셋째'}[k]+' 섞임',{m12:'첫섞임',m23:'둘섞임',m13:'셋섞임'}[k],'orb',{cd:[13,-.6]},a+'차 공격 스킬과 '+b+'차 공격 스킬을 이어 쓰면 조합기 {pair} 저절로 터진다 · {pairDesc} · 재사용 {cd}초 · 단축키가 필요 없다',{a,b,link});
  add(who,'deep',8,1,'짙은 섞임','짙음','drop',{dmg:[3,1]},'조합기가 터지면 5초 동안 모든 스킬 피해 +{dmg}% (쌓이지 않고 시간만 새로 고친다)',{link:['m13']});
  add(who,'all',9,1,{seon:'세 빛이 만난 해',bran:'세 고리가 만난 끝',dawn:'셋이 만난 새벽'}[who],{seon:'만난해',bran:'만난끝',dawn:'만남'}[who],{seon:'sun',bran:'ledgerx',dawn:'sun'}[who],{m:[700,150],cd:[46,-2]},'1·2·3차 원소를 차례로 겹쳐 화면 전체에 세 번, 각각 {m}% · 세 상태이상을 모두 남긴다'+(who==='dawn'?' · 8초 동안 「타오름」 +25%':''),{active:true,cost:who==='bran'?75:80,cd:46,link:['v1','deep','v2']});}
/* 세온: 빛 · 재사용 · 교대 */
add('seon','u1',2,0,'되감는 등','되감기','swirl',{cd:[.1,.05]},'메아리가 울릴 때마다 1·2·3차 궁극기 재사용 -{cd}초');
add('seon','g1',2,2,'빛 한 겹','한 겹','guardx',{sh:[.6,.2]},'메아리가 울릴 때마다 최대 HP {sh}% 보호막 · 5초 · 15%까지 쌓인다');
add('seon','v1',8,0,'셋이 도는 셈','도는셈','swirl',{cd:[.1,.04]},'조합기가 터질 때마다 모든 재사용 -{cd}초',{link:['m12']});
add('seon','v2',8,2,'손에서 손으로','손에서','spark',{cd:[40,-4],L:[4,2]},'교대하면 들어온 사람의 조합기 셋이 모두 다시 준비된다 · 들어온 사람 광 +{L} · {cd}초마다 (둘 중 누가 들어와도)',{link:['m23']});
/* 브란: 빚 · 거리 · 표식 */
add('bran','u1',2,0,'빚 위에 쓴 글','빚글','ledgerx',{per:[2,.6]},'빚 10마다 메아리·끝자락 피해 +{per}% (빚 100까지)');
add('bran','g1',2,2,'둘러선 고리','둘러섬','chainx',{dr:[1,.3]},'둘레 160px 안의 적 하나마다 받는 피해 -{dr}% · 다섯까지 · 보스는 혼자서 다섯으로 센다');
add('bran','v1',8,0,'모아 치르는 셈','모아셈','scale',{use:[2,1]},'조합기가 터질 때 빚을 {use}까지 던다 · 덜어 낸 빚 1마다 그 조합기 피해 +2%',{link:['m12']});
add('bran','v2',8,2,'물려 둔 고리','물림','chainx',{amp:[3,.8]},'조합기에 맞은 적은 5초 동안 세온·브란에게 받는 피해 +{amp}%',{link:['m23']});
/* 새벽: 타오름 · 동료 칸은 v2 하나뿐 */
add('dawn','u1',2,0,'잇는 숯불','숯불','flame',{t:[.3,.14]},'메아리가 울릴 때마다 「타오름」이 {t}초 길어진다 (한 번 켤 때 +6초까지) · 꺼져 있으면 4초짜리 약한 「타오름」(새벽 피해 +10%)을 켠다');
add('dawn','g1',2,2,'불을 쥔 몸','불몸','guardx',{dr:[6,2]},'「타오름」이 켜져 있는 동안 받는 피해 -{dr}%');
add('dawn','v1',8,0,'아침놀','아침놀','sun',{dmg:[10,5]},'「타오름」이 켜져 있을 때 터진 조합기는 피해 +{dmg}%',{link:['m12']});
add('dawn','v2',8,2,'셋에게 나눈 빛','나눈빛','orb',{cd:[13,-1],dmg:[5,2]},'조합기가 터지면 고른 동료의 빛 +1단 ({cd}초마다) · 5초 동안 동료 피해 +{dmg}% · 이 트리의 하나뿐인 동료 칸',{link:['m23']});

/* ---------- 조합기 36가지 ----------  m + ml × 단계 = 한 번 맞을 때 피해 %, hits = 적 하나가 맞는 횟수
   state: burn·ink 세기 배율 · chill 중첩 · shock·wind 켜기 · wet·mark·stun·freeze 초 · root·pull · shield·heal 내 최대 HP % · light 내 광 */
const PAIRS={
 'bind+bind':{name:'겹매듭',f:'nova',m:650,ml:130,r:150,hits:1,state:{stun:1.2,mark:5,pull:1},color:'#c8d0d8',desc:'둘레를 두 번 묶어 끌어당긴다 · 1.2초 기절 · 5초 표식'},
 'bind+fire':{name:'달군 고리',f:'field',m:55,ml:11,w:220,hits:8,state:{burn:1,root:1},color:'#ff9a5a',desc:'달군 사슬이 바닥에 깔린다 · 화상 · 발 묶임'},
 'bind+frost':{name:'얼음 사슬',f:'chain',m:650,ml:130,n:8,hits:1,state:{freeze:1,chill:1},color:'#a8e0f0',desc:'얼음이 사슬을 타고 적 여덟을 돈다 · 1초 빙결'},
 'bind+ink':{name:'먹줄',f:'chain',m:475,ml:95,n:8,hits:1,state:{ink:1,mark:5},color:'#8a80c0',desc:'먹 묻은 줄이 적 여덟을 잇는다 · 먹물 · 5초 표식'},
 'bind+shock':{name:'벼락 매듭',f:'chain',m:575,ml:115,n:8,hits:1,state:{shock:1,stun:0.6},color:'#f0e08a',desc:'번개가 매듭마다 튄다 · 감전 · 0.6초 기절'},
 'bind+sun':{name:'해를 맨 줄',f:'pillar',m:450,ml:90,w:100,hits:1,state:{burn:1,stun:0.8},color:'#ffd070',desc:'줄에 매단 해를 내려친다 · 화상 · 0.8초 기절'},
 'bind+water':{name:'닻 내린 물결',f:'field',m:80,ml:16,w:220,hits:8,state:{chill:1,pull:1},color:'#6ab0e0',desc:'닻이 물결을 붙들어 적을 가운데로 모은다 · 냉기'},
 'bind+wind':{name:'끊어진 매듭',f:'multi',m:750,ml:150,n:8,hits:1,state:{wind:1,mark:5},color:'#a8e0c8',desc:'매듭이 끊기며 적 여덟을 친다 · 바람 · 5초 표식'},
 'fire+fire':{name:'두 겹 불',f:'field',m:45,ml:9,w:220,hits:8,state:{burn:1.5},color:'#ff7a2a',desc:'불 위에 불을 겹친다 · 1.5배 화상'},
 'fire+frost':{name:'끓는 서리',f:'nova',m:475,ml:95,r:150,hits:1,state:{burn:1,chill:2},color:'#ffc0b0',desc:'얼음이 한꺼번에 끓어 터진다 · 화상 · 냉기 2중첩'},
 'fire+ink':{name:'타는 먹',f:'field',m:40,ml:8,w:220,hits:8,state:{burn:1,ink:1},color:'#b0604a',desc:'먹물 웅덩이에 불이 붙는다 · 화상 · 먹물'},
 'fire+shock':{name:'불꽃 벼락',f:'rain',m:75,ml:15,n:10,w:90,dur:1.5,hits:5,state:{burn:1,shock:1},color:'#ffc050',desc:'불붙은 벼락 열 줄기 · 화상 · 감전'},
 'fire+sun':{name:'한낮의 불기둥',f:'pillar',m:400,ml:80,w:100,hits:1,state:{burn:1.5},color:'#ffb040',desc:'한낮의 빛이 불기둥으로 선다 · 1.5배 화상'},
 'fire+water':{name:'뜨거운 안개',f:'field',m:50,ml:10,w:220,hits:8,state:{burn:1,chill:1,shield:5},color:'#e0b0b8',desc:'뜨거운 안개가 깔린다 · 화상 · 냉기 · 나에게 최대 HP 5% 보호막'},
 'fire+wind':{name:'들불',f:'multi',m:450,ml:90,n:8,hits:1,state:{burn:1.2,wind:1},color:'#ffa060',desc:'바람을 탄 불이 적 여덟에게 번진다 · 1.2배 화상'},
 'frost+frost':{name:'깊은 겨울',f:'nova',m:650,ml:130,r:150,hits:1,state:{freeze:2,chill:1},color:'#c8f0ff',desc:'둘레를 통째로 얼린다 · 2초 빙결'},
 'frost+ink':{name:'검은 서리',f:'rain',m:90,ml:18,n:10,w:90,dur:1.5,hits:5,state:{ink:1,chill:1},color:'#7090c0',desc:'먹빛 서리 열 줄기 · 먹물 · 냉기'},
 'frost+shock':{name:'얼음 번개',f:'chain',m:625,ml:125,n:8,hits:1,state:{shock:1,freeze:0.8},color:'#b0f0f0',desc:'언 번개가 적 여덟을 돈다 · 감전 · 0.8초 빙결'},
 'frost+sun':{name:'녹는 빛',f:'nova',m:450,ml:90,r:150,hits:1,state:{burn:1,heal:4},color:'#ffe8c8',desc:'언 빛이 녹으며 퍼진다 · 화상 · 내 HP 4% 회복'},
 'frost+water':{name:'얼어붙는 물결',f:'screen',m:700,ml:140,hits:1,state:{chill:2},color:'#90d0f0',desc:'화면 끝까지 물결이 얼어붙는다 · 냉기 2중첩'},
 'frost+wind':{name:'눈보라 길',f:'field',m:85,ml:17,w:220,hits:8,state:{chill:1,wind:1},color:'#c0f0e8',desc:'눈보라가 한자리에 머문다 · 냉기 · 바람'},
 'ink+ink':{name:'번진 글씨',f:'field',m:65,ml:13,w:220,hits:8,state:{ink:1.5},color:'#6a5ab0',desc:'글씨가 번져 바닥을 덮는다 · 1.5배 먹물'},
 'ink+shock':{name:'먹구름',f:'rain',m:80,ml:16,n:10,w:90,dur:1.5,hits:5,state:{ink:1,shock:1},color:'#9a90d0',desc:'먹구름에서 벼락 열 줄기 · 먹물 · 감전'},
 'ink+sun':{name:'해를 가린 먹',f:'nova',m:325,ml:65,r:150,hits:1,state:{ink:1,burn:1,mark:5},color:'#d09060',desc:'해가 가려졌다 한꺼번에 터진다 · 먹물 · 화상 · 5초 표식'},
 'ink+water':{name:'먹 푼 바다',f:'screen',m:500,ml:100,hits:1,state:{ink:1,chill:1},color:'#5a78b8',desc:'화면 전체에 먹물이 풀린다 · 먹물 · 냉기'},
 'ink+wind':{name:'날리는 글씨',f:'multi',m:500,ml:100,n:8,hits:1,state:{ink:1,wind:1},color:'#90a8c0',desc:'글씨가 날아가 적 여덟에게 박힌다 · 먹물 · 바람'},
 'shock+shock':{name:'겹벼락',f:'chain',m:675,ml:135,n:8,hits:1,state:{shock:1,mark:5},color:'#fff080',desc:'벼락이 벼락을 부른다 · 감전 · 5초 표식'},
 'shock+sun':{name:'번쩍이는 한낮',f:'pillar',m:475,ml:95,w:100,hits:1,state:{shock:1,burn:1},color:'#fff0a0',desc:'한낮에 벼락이 선다 · 감전 · 화상'},
 'shock+water':{name:'번개 바다',f:'screen',m:700,ml:140,hits:1,state:{wet:4,shock:1},color:'#a0d8f0',desc:'젖은 바다에 번개가 퍼진다 · 4초 젖음(번개 피해 증가) · 감전'},
 'shock+wind':{name:'번개 바람',f:'multi',m:675,ml:135,n:8,hits:1,state:{shock:1,wind:1},color:'#d0f0a0',desc:'바람이 번개를 실어 나른다 · 감전 · 바람'},
 'sun+sun':{name:'두 개의 해',f:'pillar',m:450,ml:90,w:100,hits:1,state:{burn:1.2,light:8},color:'#ffe080',desc:'해 위에 해가 뜬다 · 1.2배 화상 · 광 +8'},
 'sun+water':{name:'물 위의 해',f:'nova',m:450,ml:90,r:150,hits:1,state:{burn:1,chill:1,heal:4},color:'#f0e0b0',desc:'물에 비친 해가 퍼진다 · 화상 · 냉기 · 내 HP 4% 회복'},
 'sun+wind':{name:'햇살 바람',f:'rain',m:70,ml:14,n:10,w:90,dur:1.5,hits:5,state:{burn:1,light:6},color:'#fff0b0',desc:'바람에 날린 햇살 열 줄기 · 화상 · 광 +6'},
 'water+water':{name:'밀려오는 바다',f:'screen',m:700,ml:140,hits:1,state:{chill:2},color:'#5aa8e8',desc:'바다가 두 번 밀려온다 · 냉기 2중첩'},
 'water+wind':{name:'물보라',f:'multi',m:700,ml:140,n:8,hits:1,state:{chill:1,wind:1},color:'#90e0e0',desc:'물보라가 적 여덟을 때린다 · 냉기 · 바람'},
 'wind+wind':{name:'끝없는 바람',f:'field',m:100,ml:20,w:220,hits:8,state:{wind:1,pull:1},color:'#80e8c0',desc:'바람이 그치지 않고 적을 모은다 · 바람'}};
/* ---------- 책 ---------- */
const BOOK=(()=>{const n=(k,name)=>({key:k,name}),seq=(k,nm)=>ORD.map((o,i)=>n(k+(i+1),nm+' · '+o+' 장'));
  return [...seq('e','메아리의 책'),...seq('t','옮겨 적는 책'),n('u1','제 손의 책'),n('g1','버티는 책'),...seq('f','끝자락의 책'),n('cap','한꺼번에 넘기는 책')].map(b=>Object.assign(b,{id:'bk4_'+b.key,tab:'aw4'}))
    .concat([n('mix','섞는 손의 책'),n('m12','첫 섞임의 책'),n('m23','둘째 섞임의 책'),n('m13','셋째 섞임의 책'),n('v1','새 셈의 책'),n('deep','짙은 섞임의 책'),n('v2','손을 잇는 책'),n('all','셋이 만나는 책')].map(b=>Object.assign(b,{id:'bk5_'+b.key,tab:'aw5'})));})();
/* 드롭 「몹:확률%」. 1탄은 같은 몹의 짙은 녹틸(_e)이 10배로 준다 */
const DROP={1:{
  bk4_e1:'hb150_a:0.2 hb150_boss:10 f19a:0.2',
  bk4_e2:'hb150_b:0.2 hb150_boss:10 f19b:0.2',
  bk4_e3:'hb150_c:0.2 hb150_boss:10 f19c:0.2',
  bk4_t1:'hb160_a:0.2 hb160_boss:10 f20a:0.2 f20boss:10',
  bk4_t2:'hb160_b:0.2 hb160_boss:10 f20b:0.2 f20boss:10',
  bk4_t3:'hb160_c:0.2 hb160_boss:10 f20c:0.2 f20boss:10',
  bk4_u1:'hb170_a:0.2 hb170_c:0.1 hb170_boss:15 hb190_b:0.1 f21a:0.2 f21c:0.1',
  bk4_g1:'hb170_b:0.2 hb170_c:0.1 hb170_boss:15 hb190_c:0.1 f21b:0.2 f21c:0.1',
  bk4_f1:'hb180_a:0.2 hb180_boss:10 f22a:0.2',
  bk4_f2:'hb180_b:0.2 hb180_boss:10 f22b:0.2',
  bk4_f3:'hb180_c:0.2 hb180_boss:10 f22c:0.2',
  bk4_cap:'hb190_a:0.2 hb190_b:0.1 hb190_c:0.1 hb190_boss:30 f22boss:30',
  bk5_mix:'hb200_a:0.2 hb200_boss:10 hb210_c:0.1 hb210_boss:10 f23a:0.2',
  bk5_m12:'hb200_b:0.2 hb200_boss:10 hb210_b:0.1 hb240_b:0.1 f23b:0.2',
  bk5_m23:'hb200_c:0.2 hb200_boss:10 hb210_c:0.1 hb240_c:0.1 f23c:0.2',
  bk5_m13:'hb210_a:0.2 hb210_b:0.1 hb210_boss:20 hb240_a:0.1 f24a:0.2 f24boss:10',
  bk5_v1:'hb220_a:0.2 hb220_boss:10 hb230_a:0.1 f24b:0.2 f24boss:10',
  bk5_deep:'hb220_b:0.2 hb220_boss:10 hb230_b:0.1 hb230_boss:10 f25a:0.2',
  bk5_v2:'hb220_c:0.2 hb220_boss:10 hb230_c:0.1 f24c:0.2 f24boss:10',
  bk5_all:'hb230_a:0.1 hb230_b:0.1 hb230_c:0.1 hb230_boss:20 hb240_a:0.1 hb240_b:0.1 hb240_c:0.1 hb240_boss:30 f25b:0.2 f25c:0.2 f25boss:30'},
 2:{
  bk4_e1:'bz_crow_722_145:0.3 bz_earth_701_155:1 bz_lizard_547_159:4',
  bk4_e2:'bz_fire_620_149:0.2 bz_lizard_547_159:4',
  bk4_e3:'bz_lizard_273_153:0.4 bz_earth_701_155:1 bz_lizard_547_159:4',
  bk4_t1:'bz_rat_916_160:0.3 bz_rat_758_174:3',
  bk4_t2:'bz_spark_606_164:0.2 bz_rat_758_174:3',
  bk4_t3:'bz_cat_491_168:0.4 bz_rat_758_174:3',
  bk4_u1:'bz_fire_898_170:1 bz_rat_758_174:3 bz_beetle_366_175:0.1',
  bk4_g1:'bz_fire_898_170:1 bz_light_80_179:0.1',
  bk4_f1:'bz_beetle_366_175:0.3',
  bk4_f2:'bz_light_80_179:0.2',
  bk4_f3:'bz_crow_797_183:0.4 bz_salt_983_185:1 bz_snake_752_189:4',
  bk4_cap:'bz_crow_797_183:0.2 bz_salt_983_185:1 bz_snake_752_189:8',
  bk5_mix:'bz_wolf_363_190:0.1',
  bk5_m12:'bz_wolf_363_190:0.1',
  bk5_m23:'bz_shadow_415_194:0.08',
  bk5_m13:'bz_shadow_415_194:0.08',
  bk5_v1:'bz_crow_176_198:0.15 bz_wolf_794_204:1',
  bk5_deep:'bz_crow_176_198:0.15',
  bk5_v2:'bz_light_812_200:0.5 bz_wolf_794_204:2',
  bk5_all:'bz_light_812_200:0.5 bz_wolf_794_204:3'}};
/* 찢긴 쪽지: [확률, 장수] */
const PAGES={1:{lv:150,norm:[.008,1],elite:[.08,3],boss:[1,5]},2:{lv:145,norm:[.005,1],elite:[.03,1],boss:[1,1]}};
/* 핵심기·궁극기 가운데 1탄 처음부터 있던 것은 효과표(AWP.f)가 없다 → 메아리·끝자락이 따라 할 모양을 적어 둔다 */
const OLD_SHAPE={s3_hand:{f:'nearest',m:600,ml:34,r:240},b2_clear:{f:'proj',m:420,ml:24,len:60,h:30},b3_sign:{f:'nearest',m:1500,ml:80,r:90},
  s2_ontime:{f:'screen',m:900,ml:60},s3_again:{f:'screen',m:1200,ml:80,wait:6},b1_all:{f:'nova',m:1260,ml:90},b2_forgive:{f:'screen',m:950,ml:60},b3_names:{f:'screen',m:3900,ml:245,wait:8}};
/* 끝자락: 궁극기 모양마다 다르다. hits 번으로 나눠 준다 */
const TAIL={screen:{hits:8,dur:4,w:260},nova:{hits:8,dur:4,w:240},pillar:{hits:8,dur:4,w:180},field:{hits:1,dur:0,w:260},multi:{hits:1,dur:1,w:520},rain:{hits:6,dur:1.2,w:76}};
const ECHO_NAME={proj:'되돌아오는 길',chain:'한 바퀴 더',nearest:'둘째 표적',rain:'늦게 온 별'},TAIL_NAME={screen:'남은 하늘',nova:'식지 않는 자리',pillar:'식지 않는 자리',field:'끓어넘침',multi:'이어지는 불',rain:'늦은 비'};

/* ---------- 공통 ---------- */
let game=0,busy=0;/* busy>0 = 4·5차가 만든 피해 → 다시 메아리치거나 섞이지 않는다 */
const byId={},byWho={},books={};
for(const c of CELLS){byId[c.id]=c;(byWho[c.who]=byWho[c.who]||{})[c.key]=c;}
for(const b of BOOK)books[b.id]=b;
const whoOf=ch=>game===2?'dawn':ch.id;
const cell=(ch,key)=>byWho[whoOf(ch)][key];
const stageOf=key=>Math.min(MAX,(S&&S.awb&&S.awb[key])||0);
const awake=ch=>awDone(ch.id,3);
const rk=(ch,key)=>awake(ch)?stageOf(key):0;
const num=v=>+v.toFixed(2);
const valAt=(c,v,l)=>c.vals[v][0]+c.vals[v][1]*l;
const val=(ch,key,v)=>valAt(cell(ch,key),v,rk(ch,key));
const elKey=k=>SkillElements.normalize(k);
const pathOf=(ch,n)=>awPathOf(ch,'aw'+n);
const elOf=(ch,n)=>{const p=pathOf(ch,n);return p?elKey(p.el):null;};
function slotOf(ch,n,slot){const p=pathOf(ch,n);return p&&SKILLS[ch.id].find(s=>s.tab==='aw'+n&&s.bk===p.k&&AWP[s.id]&&AWP[s.id].slot===slot)||null;}
const shapeOf=s=>OLD_SHAPE[s.id]||AWP[s.id];
const pairKey=(a,b)=>[a,b].sort().join('+');
const pairOf=(ch,c)=>{const a=elOf(ch,c.a),b=elOf(ch,c.b);return a&&b?PAIRS[pairKey(a,b)]:null;};
const needLv=c=>LV[game][c.tab][c.row];
const iga=w=>{const k=w.charCodeAt(w.length-1)-0xAC00;return k>=0&&k<11172&&k%28?'이':'가';};
const text=(c,l)=>{const ch=C[c.char],q=c.a&&pairOf(ch,c);
  const bonus=q&&ElementMaster.reactions[ElementMaster.pair(pathOf(ch,c.a).el,pathOf(ch,c.b).el)];
  return c.desc.replace('{pair}',q?'「'+q.name+'」'+iga(q.name):'(두 차수의 빌드에 따라 다르다)가').replace('{pairDesc} · ',q?q.desc+(bonus?' · '+bonus:'')+' · ':'').replace(/\{(\w+)\}/g,(m,v)=>c.vals[v]?num(valAt(c,v,l)):m);};
const quiet=fn=>{busy++;try{return fn();}finally{busy--;}};
const after=(t,fn)=>later(t,()=>quiet(fn));
const mid=e=>({x:e.x+e.w/2,y:e.y+e.h/2});
const heavy=e=>e.boss||e.fboss||e.gb||e.g2boss||e.rboss;
const fx=(k,o)=>{if(AW45.fx)AW45.fx(k,o);};

/* 상태이상: 이미 더 센 먹물이 묻어 있으면 약한 것으로 덮지 않는다 (화상은 겹으로 쌓인다) */
let _apply=null;
function stat(e,el,m,o){const i=e.inkT>0?e.inkM:0;_apply(e,el,m,o||{});if(i>e.inkM)e.inkM=i;}
function hit(e,m,el){const hp=e.hp;hitMob(e,m,0,el);if(e.hp<hp&&!e.gone)stat(e,el,m*.5,{noArc:true});}

/* ---------- 4차: 메아리 · 끝자락 · 옮기기 ---------- */
const debtUp=ch=>whoOf(ch)==='bran'&&rk(ch,'u1')?1+Math.min(10,Math.floor((ch.D||0)/10))*val(ch,'u1','per')/100:1;
function echo(ch,s,pow){const d=shapeOf(s);if(!d)return;const l=rank(ch,s.id)+(ch.st.awlv||0),m=skMult(ch,s,d.m+d.ml*l)*pow,el=elKey(d.el||s.el),at=[];
  if(d.f==='chain'){nearest(Math.max(3,Math.ceil((d.n||4)/2)),220).forEach((e,i)=>{at.push(e);after(i*.07,()=>{if(!e.gone)hit(e,m,el);});});}
  else if(d.f==='nearest'){for(const e of nearest(3,Math.max(200,d.r||180))){at.push(e);hit(e,m,el);}}
  else if(d.f==='rain'){const t=nearest(1,240)[0];if(t){at.push(t);for(let i=0;i<(d.n||5);i++)after(Math.random()*.6,()=>{const x=mid(t).x+rnd(-90,90);for(const e of live())if(Math.abs(mid(e).x-x)<38&&Math.abs(mid(e).y-mid(t).y)<120)hit(e,m,el);});}}
  else{const hb=front(d.len||200,d.h||18);for(const e of live())if(overlap(hb,e)){at.push(e);hit(e,m,el);}}
  fx('echo',{f:ECHO_NAME[d.f]?d.f:'proj',el,at,len:d.len||200});}
/* 메아리가 울릴 때마다 켜지는 고유 칸 */
function onEcho(ch){const w=whoOf(ch);
  if(w==='seon'){
    if(rk(ch,'u1'))for(const n of [1,2,3]){const s=slotOf(ch,n,'ult');if(s&&ch.cd[s.id]>0)ch.cd[s.id]=Math.max(0,ch.cd[s.id]-val(ch,'u1','cd'));}
    if(rk(ch,'g1')){const now=ch.shieldT>S.time?ch.shield||0:0,cap=ch.st.hpMax*.15;ch.shield=Math.max(now,Math.min(cap,now+ch.st.hpMax*val(ch,'g1','sh')/100));ch.shieldT=Math.max(ch.shieldT||0,S.time+5);}}
  if(w==='dawn'&&rk(ch,'u1')){const up=ch.buf.dawnUp;
    if(up&&up.t>0){const v=Math.min(val(ch,'u1','t'),6-(up.ext||0));if(v>0){up.t+=v;up.ext=(up.ext||0)+v;}}
    else ch.buf.dawnUp={sid:cell(ch,'u1').id,t:4,p:10};}}
function tail(ch,s,n,l){const d=shapeOf(s);if(!d)return;const R=TAIL[d.f]||TAIL.screen,el=elKey(d.el||s.el);
  const total=d.f==='field'?Math.round(d.dur/d.tick):d.f==='rain'?d.n*.36:1;/* 비는 서 있는 적 하나가 맞는 몫 */
  const m=skMult(ch,s,(d.m+d.ml*l)*total)*val(ch,'f'+n,'pow')/100/R.hits*debtUp(ch),c=pc();
  const x=c.x+(d.f==='pillar'?P.face*(d.dist||150):d.f==='field'?P.face*((d.w||160)/2+10):0),y=c.y,gy=P.y+P.h;
  const wait=(d.wait||0)+(d.f==='field'||d.f==='rain'?d.dur:d.f==='multi'?1:.5);
  if(d.f==='multi'){after(wait,()=>{const L=nearest(d.n||8,260);fx('tail',{f:'multi',el,at:L,x,gy,w:R.w,dur:.6});for(const e of L)hit(e,m,el);});return;}
  if(d.f!=='rain')after(wait,()=>fx('tail',{f:d.f,el,x,gy,w:R.w,dur:R.dur||.7}));
  for(let i=0;i<R.hits;i++)after(wait+i*(R.dur/R.hits),()=>{const t=d.f==='rain'?nearest(1,260)[0]:null;if(d.f==='rain'&&!t)return;const X=t?mid(t).x:x;
    if(t)fx('tail',{f:'rain',el,x:X,gy:t.y+t.h,w:R.w,dur:.5});
    for(const e of live())if(Math.abs(mid(e).x-X)<R.w/2&&Math.abs(mid(e).y-y)<90)hit(e,m,el);});}

/* ---------- 5차: 섞기 ---------- */
const MIX=[['m12',1,2],['m23',2,3],['m13',1,3]];
let last={};/* 누가 몇 차 스킬을 언제 썼나 */
const mixWin=ch=>rk(ch,'mix')?val(ch,'mix','win'):3;
/* 섞은 빌드의 핵심기에 찍은 단계 1마다 +2% */
const syn=(ch,ns)=>1+ns.reduce((v,n)=>{const s=slotOf(ch,n,'core');return v+(s?rank(ch,s.id):0);},0)/ns.length*2/100;
function tryMix(ch,n){const T=last[ch.id]=last[ch.id]||{},win=mixWin(ch);T[n]=S.time;let best=null;
  for(const [k,a,b] of MIX){if(a!==n&&b!==n||!rk(ch,k)||ch.cd[cell(ch,k).id]>0)continue;const o=T[a===n?b:a];
    if(o==null||S.time-o>win)continue;const used=(T.done||{})[k]||-1;if(!best||used<best.used)best={k,a,b,used};}
  if(!best)return;const {k,a,b}=best,c=cell(ch,k),ea=elOf(ch,a),eb=elOf(ch,b),t=nearest(1,240)[0];if(!ea||!eb||!t)return;
  (T.done=T.done||{})[k]=S.time;const q=PAIRS[pairKey(ea,eb)],w=whoOf(ch);
  let up=1+(rk(ch,'mix')?val(ch,'mix','dmg'):0)/100;
  if(w==='bran'&&rk(ch,'v1')){const use=Math.min(Math.max(0,ch.D||0),val(ch,'v1','use'));ch.D-=use;up+=use*.02;}
  if(w==='dawn'&&rk(ch,'v1')&&ch.buf.dawnUp&&ch.buf.dawnUp.t>0)up+=val(ch,'v1','dmg')/100;
  if(w==='dawn'&&rk(ch,'v2'))handLight(ch);
  if(w==='seon'&&rk(ch,'v1'))for(const i in ch.cd)ch.cd[i]=Math.max(0,ch.cd[i]-val(ch,'v1','cd'));
  ch.cd[c.id]=val(ch,k,'cd');
  if(rk(ch,'deep'))ch.buf.deep45={sid:cell(ch,'deep').id,t:5,p:val(ch,'deep','dmg')};
  mixCast(ch,q,skMult(ch,skDef(ch,c.id),q.m+q.ml*rk(ch,k))*syn(ch,[a,b])*up,t,ea,eb,ElementMaster.pair(pathOf(ch,a).el,pathOf(ch,b).el));}
/* 새벽 「셋에게 나눈 빛」 */
function handLight(ch){S.g2.mix45T=S.time+5;S.g2.mix45P=val(ch,'v2','dmg');const id=cell(ch,'v2').id,m=selMate();if(ch.cd[id]>0||!m||m.down)return;
  ch.cd[id]=val(ch,'v2','cd');m.stage=Math.min(3,m.stage+1);m.decayT=G2C.decay;burst(m.x+m.w/2,m.y+m.h/2,'#ffe7a8',16,70);floats.push({x:m.x+m.w/2,y:m.y-10,t:'빛 +1단',life:.9,col:'#ffe7a8'});}
function mixCast(ch,q,m,t,ea,eb,combo){
  const eligible=new Set(live().filter(o=>ElementMaster.reaction(combo,o)));
  let fired=false;const c=mid(t),gy=t.y+t.h,st=q.state,many=q.hits>1,amp=whoOf(ch)==='bran'&&rk(ch,'v2')?val(ch,'v2','amp'):0;let i=0;
  const ctx={type:many?'field':'area',el:ea,scale:1/q.hits,aw:true,owner:ch};
  if(st.shield){const now=ch.shieldT>S.time?ch.shield||0:0;ch.shield=Math.max(now,ch.st.hpMax*st.shield/100);ch.shieldT=Math.max(ch.shieldT||0,S.time+5);}
  if(st.heal)ch.hp=Math.min(ch.st.hpMax,ch.hp+ch.st.hpMax*st.heal/100);
  if(st.light)ch.L=Math.min(Lmx(ch),ch.L+st.light);
  const strike=e=>SkillElements.scope(ctx,()=>{const el=i++%2?eb:ea,hp=e.hp;hitMob(e,m,0,el);if(e.gone)return;
    if(amp){e.amp45=S.time+5;e.amp45P=amp;}
    if(st.burn)stat(e,'fire',m*st.burn*(many?2:.5));if(st.ink)stat(e,'ink',m*st.ink*(many?2:.5));
    if(st.chill)stat(e,'frost',m,{stacks:st.chill});if(st.shock)stat(e,'shock',m*.3);if(st.wind)stat(e,'wind',m);
    if(st.wet)e.wetUntil=S.time+st.wet;if(st.mark)e.markT=S.time+st.mark;
    if(st.stun)stunE(e,st.stun);if(st.freeze)freezeE(e,st.freeze);
    if(!heavy(e)){if(st.root)e.rootUntil=S.time+.7;if(st.pull)e.x+=(c.x-mid(e).x)*(many?.3:.6);}
    if(!fired&&eligible.has(e)&&e.hp<hp){fired=true;ElementMaster.react(combo,e,hp-e.hp);}
  });
  const all=f=>live().filter(f).forEach(strike),near=nearest(q.n||8,260);
  fx('mix',{q,a:ea,b:eb,x:c.x,y:c.y,gy,at:near,ch});
  floats.push({x:c.x,y:t.y-26,t:q.name,life:1.2,col:q.color});
  if(q.f==='nova')after(.15,()=>all(e=>Math.hypot(mid(e).x-c.x,mid(e).y-c.y)<q.r));
  if(q.f==='pillar')after(.2,()=>all(e=>Math.abs(mid(e).x-c.x)<q.w&&Math.abs(mid(e).y-c.y)<150));
  if(q.f==='screen')after(.2,()=>screenAll().forEach(strike));
  if(q.f==='multi'||q.f==='chain')near.forEach((e,j)=>after(.12+j*.06,()=>{if(!e.gone)strike(e);}));
  if(q.f==='field')for(let j=0;j<q.hits;j++)after(.1+j*.5,()=>all(e=>Math.abs(mid(e).x-c.x)<q.w/2&&Math.abs(mid(e).y-c.y)<60));
  if(q.f==='rain')for(let j=0;j<q.n;j++)after(.1+Math.random()*q.dur,()=>{const x=(t.gone?c.x:mid(t).x)+rnd(-q.w,q.w);fx('drop',{q,a:ea,b:eb,x,gy,i:j});all(e=>Math.abs(mid(e).x-x)<45&&Math.abs(mid(e).y-c.y)<120);});}

/* ---------- 액티브 둘 ---------- */
const cores=ch=>[1,2,3].map(n=>slotOf(ch,n,'core')).filter(Boolean);
function castCap(ch){const p=val(ch,'cap','pow')/100,L=cores(ch);fx('cap',{els:L.map(s=>elKey(s.el))});
  L.forEach((s,i)=>after(.05+i*.2,()=>SkillElements.scope(SkillElements.spec(ch,s),()=>echo(ch,s,p))));}
function castAll(ch){const c=cell(ch,'all'),els=[1,2,3].map(n=>elOf(ch,n)).filter(Boolean),m=skMult(ch,skDef(ch,c.id),val(ch,'all','m'))*syn(ch,[1,2,3]);fx('all',{els});
  els.forEach((el,i)=>after(.35+i*.35,()=>{S.flash=Math.max(S.flash||0,.2);S.shake=Math.max(S.shake||0,4+i*2);
    SkillElements.scope({type:'ult',el,scale:1,aw:true,owner:ch},()=>{for(const e of screenAll())hit(e,m,el);});}));
  if(whoOf(ch)==='dawn'){const up=ch.buf.dawnUp;ch.buf.dawnUp={sid:c.id,t:Math.max(8,up&&up.t||0),p:Math.max(25,up&&up.p||0)};}}

/* ---------- 책 읽기 · 쪽지 ---------- */
const have=id=>S.inv.use[id]||0;
function take(id,n){S.inv.use[id]=have(id)-n;if(S.inv.use[id]<=0)delete S.inv.use[id];}
const heroes=()=>game===2?[C.seon]:[C.seon,C.bran];
const cellsOf=b=>heroes().map(ch=>cell(ch,b.key));
/* 못 읽는 까닭. 없으면 null */
function whyNot(b){const c=cellsOf(b)[0];if(S.lv<needLv(c))return 'Lv '+needLv(c)+'부터 읽을 수 있다';if(!heroes().some(awake))return '3차 각성을 마쳐야 글이 보인다';return null;}
function read(id){const b=books[id];if(!b||have(id)<=0)return false;const why=whyNot(b);if(why){toast(b.name+' · '+why,2.4);return false;}
  const cs=cellsOf(b),l=stageOf(b.key);take(id,1);
  if(l>=MAX){S.inv.use[PAGE]=have(PAGE)+PAGE_BACK;toast('다 아는 책이다 · 쪽지 '+PAGE_BACK+'장으로 바꿨다',2.6);save();return true;}
  S.awb=S.awb||{};S.awb[b.key]=l+1;
  heroes().forEach((ch,i)=>{const c=cs[i];if(!c.active||!awake(ch)||SLOT_KEYS.some(k=>ch.keys[k]===c.id||ch.keys[k+'2']===c.id))return;const k=SLOT_KEYS.find(k=>!ch.keys[k]);if(k){ch.keys[k]=c.id;logMsg(ch.name+' · '+c.name+' → '+slotKey(k)+' 키','#ffe08a');}});
  const nm=cs.map(c=>'「'+c.name+'」').join(' · ');
  toast(l?nm+' '+(l+1)+'단계':nm+' 자리가 열렸다',3);logMsg('책을 읽었다 · '+nm+' '+(l+1)+'단계','#ffe08a');
  S.flash=Math.max(S.flash||0,.25);fx('read',{tab:b.tab});save();return true;}
/* 쪽지 60장 → 지금 읽을 수 있는 책 한 권 */
function swapWhy(b){const why=whyNot(b);if(why)return why;if(stageOf(b.key)+have(b.id)>=MAX)return stageOf(b.key)>=MAX?'이미 5단계':'남은 단계만큼 책이 있다';if(have(PAGE)<PAGE_COST)return '쪽지 '+(PAGE_COST-have(PAGE))+'장 모자람';return null;}
function swap(id){const b=books[id];if(!b)return false;const why=swapWhy(b);if(why){toast(b.name+' · '+why,2.4);return false;}
  take(PAGE,PAGE_COST);if(!addItem(id,1)){S.inv.use[PAGE]=have(PAGE)+PAGE_COST;return false;}
  toast('쪽지 '+PAGE_COST+'장 → '+b.name,2.6);logMsg('쪽지를 엮어 '+b.name+'을 만들었다','#ffe08a');save();return true;}

/* ---------- 게임에 붙이기 ---------- */
function defItems(){for(const b of BOOK){const cs=cellsOf(b),c=cs[0];
    ITEMS[b.id]={name:b.name,type:'use',icon:'scroll',color:b.tab==='aw4'?['#e8f4e0','#6aa07a','#1e4a34']:['#ffe6f4','#c870a8','#54184a'],price:0,sell:0,aw45:b.key,
      desc:'Lv '+needLv(c)+'부터 · 읽으면 '+b.tab[2]+'차 각성 「'+c.name+'」'+(cs[1]?'(브란은 「'+cs[1].name+'」)':'')+' 자리가 열린다. 이미 열렸으면 한 단계 오른다. (5단계까지)'};}
  ITEMS[PAGE]={name:'찢긴 쪽지',type:'use',icon:'scroll',color:['#f8ecd0','#c8a870','#5a4020'],price:0,sell:0,aw45:PAGE,desc:'각성 책에서 떨어져 나온 한 장. '+PAGE_COST+'장을 모아 쓰면 갖고 싶은 책 한 권으로 바꾼다.'};}
function defDrops(){const T=DROP[game],miss=[];for(const id in T)for(const r of T[id].trim().split(/\s+/)){const [mob,p]=r.split(':'),put=(m,q)=>{MOBS[m].drops=[...(MOBS[m].drops||[]),[id,q]];};
    if(!MOBS[mob]){miss.push(mob);continue;}put(mob,+(p/100).toFixed(6));if(game===1&&MOBS[mob+'_e'])put(mob+'_e',+(p/10).toFixed(5));}
  if(miss.length)console.error('awaken45: 드롭 몹 없음',miss);}
const isElite=e=>!!(e.elite||e.d&&(e.d.elite||/_e$/.test(e.d.id||'')));
function pageOf(e){const d=e&&e.d,G=PAGES[game];if(!d||e.noReward||e.temp||d.noReward||!(d.xp>0)||(d.lv||0)<G.lv)return null;if(game===2&&!/^g2f_/.test(M.id))return null;return heavy(e)?G.boss:isElite(e)?G.elite:G.norm;}

function init(g){if(game)return;game=g;
  Object.assign(ROWS,LV[g]);AW_TABS.push(['aw4','4차 각성'],['aw5','5차 각성']);TABCOL.aw4=['#e8f4e0','#6aa07a','#1e4a34'];TABCOL.aw5=['#ffe6f4','#c870a8','#54184a'];
  for(const c of CELLS)if((g===2)===(c.who==='dawn'))SKILLS[c.char].push(SK({id:c.id,max:MAX,tab:c.tab,branch:'atk',row:c.row,col:c.col,pre:[],syn:[],active:!!c.active,cost:c.cost||0,cd:c.cd||0,name:c.name,sh:c.sh,ic:c.ic,drawn:1,el:'sun',col0:TABCOL[c.tab],desc:l=>text(c,l)}));
  AWB_RANK=(ch,id)=>{const c=byId[id];return c&&c.char===ch.id&&(c.who==='dawn')===(game===2)?rk(ch,c.key):0;};
  defItems();defDrops();
  /* 쪽지 */
  {const _dl=dropLoot;dropLoot=function(e){const r=_dl.apply(this,arguments),pg=pageOf(e);if(pg&&Math.random()<pg[0]*Math.min(2,A().st.dropMul||1))drops.push({id:PAGE,amt:pg[1],x:e.x+e.w/2-4,y:e.y,vx:rnd(-50,50),vy:-170-Math.random()*60,life:60,t:0,onGround:false,w:10,h:10,pick:.4});return r;};}
  /* SP로는 배울 수 없다 */
  {const _cl=canLearn;canLearn=function(ch,s){return byId[s.id]?rank(ch,s.id)>=MAX?'최고 레벨':'책으로만 열린다':_cl(ch,s);};}
  {const _cd=skCdAt;skCdAt=function(ch,s,r){const c=byId[s.id];return c&&c.key==='all'?valAt(c,'cd',Math.max(1,r==null?rank(ch,s.id):r)):_cd(ch,s,r);};}
  /* 초기화해도 책으로 연 칸과 그 단축키는 남는다 */
  {const _rs=resetSkills;resetSkills=function(){const ch=A(),keep=Object.entries(ch.keys).filter(([,id])=>byId[id]);const r=_rs.apply(this,arguments);
    for(const [k,id] of keep){const cur=ch.keys[k];ch.keys[k]=id;if(cur&&cur!==id){const f=SLOT_KEYS.find(x=>!ch.keys[x]);if(f)ch.keys[f]=cur;}}if(keep.length)save();return r;};}
  /* 시전 */
  {const _us=useSkill;useSkill=function(slot){const ch=A(),c=byId[ch.keys[slot]];if(!c)return _us.apply(this,arguments);
    if(!rank(ch,c.id)){toast(awake(ch)?'아직 책을 읽지 않았다':'3차 각성을 마치면 깨어난다',2);return;}
    if(!cores(ch).length&&!(ch.cd[c.id]>0)){toast('1·2·3차 공격 빌드를 하나라도 골라야 쓸 수 있다',2.4);return;}
    const old=new Set(vfx);const r=_us.apply(this,arguments);vfx=vfx.filter(v=>old.has(v)||v.k!=='spriteArt');return r;};}
  {const _ae=awEffect;awEffect=function(ch,sid,l){const c=byId[sid];if(c){if(c.key==='cap')castCap(ch);if(c.key==='all')castAll(ch);return;}
    const r=_ae.apply(this,arguments),s=skDef(ch,sid);if(busy||!s||!s.bk||game===2&&S.g2&&S.g2.pov&&S.g2.pov!=='dawn')return r;const n=+s.tab[2],d=AWP[sid];if(!(n>=1&&n<=3))return r;
    if(d&&d.slot==='core'&&rk(ch,'e'+n)){const slow=s.cd>=3,k='n'+n,T=last[ch.id]=last[ch.id]||{};T[k]=(T[k]||0)+1;
      if(slow||T[k]%3===0){const p=val(ch,'e'+n,'pow')/100*(slow?.5:1)*debtUp(ch);after(.35,()=>echo(ch,s,p));onEcho(ch);}}
    if(d&&d.slot==='ult'&&rk(ch,'f'+n))tail(ch,s,n,l);
    tryMix(ch,n);return r;};}
  /* 옮기기: 다른 차수 원소가 옮겨 붙는다 */
  _apply=applyEl;applyEl=function(e,el,m,o){const r=_apply.apply(this,arguments),cx=SkillElements.current();if(busy||!cx||!cx.tier||e.gone||e.t45>S.time)return r;
    const ch=cx.owner&&cx.owner.sk?cx.owner:A(),src=cx.tier===1?3:cx.tier-1;if(!rk(ch,'t'+src))return r;const a=elOf(ch,src),b=elOf(ch,cx.tier);if(!a||!b)return r;
    e.t45=S.time+.3;const same=a===b,p=val(ch,'t'+src,'pct')/100*(same?1.5:1);
    quiet(()=>{hitMob(e,m*p,0,a);if(!e.gone&&!same)stat(e,a,m*.5,{noArc:true});});fx('trans',{e,el:a});return r;};
  /* 짙은 섞임 · 물려 둔 고리 */
  {const _hm=hitMob;hitMob=function(e,m,kb,tag){if(e&&!e.gone&&tag!=='weaponProc'&&tag!=='weaponBurn'){const b=A().buf.deep45;if(b&&b.t>0&&SkillElements.current())m*=1+b.p/100;if(e.amp45>S.time)m*=1+e.amp45P/100;}return _hm(e,m,kb,tag);};}
  /* 받는 피해: 둘러선 고리 · 불을 쥔 몸 (동료가 맞을 때는 뺀다) */
  {const _hp=hurtPlayer;hurtPlayer=function(d,x,un,ev){const ch=A();if(!(typeof G2_HIT!=='undefined'&&G2_HIT)&&rk(ch,'g1')){const w=whoOf(ch);
      if(w==='bran'){let n=0;const c=pc();for(const e of live())if(Math.hypot(mid(e).x-c.x,mid(e).y-c.y)<160)n+=heavy(e)?5:1;d*=1-Math.min(5,n)*val(ch,'g1','dr')/100;}
      if(w==='dawn'&&ch.buf.dawnUp&&ch.buf.dawnUp.t>0)d*=1-val(ch,'g1','dr')/100;}
    return _hp.call(this,d,x,un,ev);};}
  /* 손에서 손으로 */
  if(g===1){let cur=null;const _tq=updateTQ;updateTQ=function(dt){_tq(dt);if(S.state!=='play'){cur=null;return;}if(cur&&cur!==P.cur&&rk(C.seon,'v2')&&!(C.seon.cd.s5_v2>0)){const ch=A(),v=byId.s5_v2,l=stageOf('v2');C.seon.cd.s5_v2=valAt(v,'cd',l);
      for(const [k] of MIX)delete ch.cd[cell(ch,k).id];ch.L=Math.min(Lmx(ch),ch.L+valAt(v,'L',l));floats.push({x:P.x+5,y:P.y-16,t:'손에서 손으로',life:.9,col:'#ffd0ec'});}cur=P.cur;};}
  if(g===2){const _md=mateDmg;mateDmg=function(m,mult,e){const v=_md(m,mult,e);return S.g2&&S.g2.mix45T>S.time?Math.max(1,Math.round(v*(1+S.g2.mix45P/100))):v;};}
  /* 책 쓰기 */
  {const _up=usePotion;usePotion=function(id){const it=ITEMS[id];if(!it||!it.aw45)return _up.apply(this,arguments);if(have(id)<=0)return;if(S.win==='inv')S.awbPick=id;else toast('인벤토리 소비 탭에서 책을 누르자');};}
  if(g===1)XKEYS.push('awb');
  /* 도감: 드롭 표에 없는 쪽지 · 책의 다른 길 */
  if(typeof DropSources!=='undefined'){DropSources.rules.push(
    id=>id===PAGE&&{hit:l=>l.d.xp>0&&!l.d.noReward&&(l.d.lv||0)>=PAGES[g].lv&&(g===1||/^g2f_/.test(l.map)),note:'Lv.'+PAGES[g].lv+' 이상 몬스터가 드물게 떨어뜨린다 · 보스는 반드시'},
    id=>books[id]&&{hit:()=>false,note:'「찢긴 쪽지」 '+PAGE_COST+'장으로도 바꿀 수 있다'});}
  if(AW45.initUI)AW45.initUI();if(AW45.initFx)AW45.initFx();}

return {init,CELLS,PAIRS,BOOK,DROP,PAGES,LV,STAGE,MIX,MAX,PAGE,PAGE_COST,PAGE_BACK,ECHO_NAME,TAIL_NAME,byId,books,cell,rk,val,valAt,stageOf,awake,elOf,pathOf,slotOf,shapeOf,pairKey,pairOf,needLv,text,whoOf,heroes,cellsOf,have,whyNot,read,swap,swapWhy,mixWin,cores,
  last:ch=>last[ch.id]||{},clear(){last={};},_test:{echo,tail,mixCast,tryMix,onEcho},game:()=>game};
})();
