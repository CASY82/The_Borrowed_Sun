/* ===== 직업 셋 — 전사 · 궁수 · 마법사 =====
   직업마다 탭 셋(공격·방어·패시브), 탭마다 세로줄 셋. 공격 탭의 세로줄 하나가 빌드 하나이고 맨 아래(Lv.60)가 궁극기다.
   먼저 익힐 것은 같은 세로줄의 바로 위 스킬, 서로 돕는 스킬(syn)은 같은 세로줄의 이웃 셋이다. */
const CLASS={
 war:{n:'전사',wp:['sword','hammer','poker'],main:'str',start:['sword','녹슨 부엌칼'],st:{str:25,dex:20,vit:25,ene:15},bar:'hammer_swing',d:'앞에 서서 휘두르고 내려찍는다. 튼튼하고, 적이 몰릴수록 강하다.',wl:'칼 · 망치 · 꼬챙이 · 방패',
  line:'나는 말없이 어깨에 멘 쇠를 고쳐 멘다.'},
 arc:{n:'궁수',wp:['bow'],main:'dex',start:['bow','휜 나뭇가지 활'],st:{str:20,dex:27,vit:22,ene:16},bar:'a_shot',d:'멀리서 쏘고, 덫을 놓고, 거리를 벌린다. 몸은 약하지만 닿기 전에 끝낸다.',wl:'활 (두 손)',
  line:'나는 활시위를 한 번 튕겨 본다. 소리가 맑다.'},
 mag:{n:'마법사',wp:['staff','poker'],main:'ene',start:['staff','금 간 등잔대'],st:{str:17,dex:18,vit:22,ene:28},bar:'ember_flick',d:'불과 재와 얼음을 다룬다. 한 번에 넓게 쓸어버리지만 온기를 많이 쓴다.',wl:'등잔대 · 꼬챙이 · 화로 · 방패',
  line:'나는 등잔대 끝에 불씨 하나를 띄워 보인다.'}};
const CLS=['war','arc','mag'];
/* 한 줄: id, 이름, 갈래, 방식(f1b_skillkit.js), 방식의 값, 수치, [온기, 레벨마다], 재사용, 설명, 수치 글, 그림
   갈래: phys 물리 · fire 불 · ash 재 · cold 추위. 앞에 w: 가 붙으면 불심 대신 무기 공격력으로 센다 */
const KIT=[
 /* ---- 전사 · 칼바람 ---- */
 ['w_double','되받아 베기','w:phys','swing',{rg:.35,n:2,c:'#dfe8f0'},{dmg:[72,5.4]},[4,.15],0,'올려 베고 곧바로 내려 벤다.','공격력 {dmg}%씩 두 번','sword:-.6 arc:.4:#dfe8f0'],
 ['w_spin','팽이 돌기','w:phys','chan',{r:2.2,st:.25,mv:.95,k:'spin'},{dmg:[46,3.6]},[2.2,.09],0,'누르고 있는 동안 돌면서 움직인다. 둘레를 모두 벤다.','0.25초마다 공격력 {dmg}%','sword:1.2 ring:0:#dfe8f0'],
 ['w_gale','칼바람','w:phys','proj',{v:13,life:.75,r:.75,pierce:99,k:'gale'},{dmg:[165,14]},[10,.3],1.4,'휘두른 바람이 날아가며 줄지어 선 적을 벤다.','공격력 {dmg}% · 모두 꿰뚫음','arc:0:#bfe4f5 arc:.5:#dfe8f0 arc:1:#fff'],
 ['w_vortex','돌개바람','w:phys','orb',{v:3.2,life:3.2,r:1.7,st:.25,pull:2.2,k:'vortex',c:'#cfe0f0'},{dmg:[48,4.2]},[20,.5],8,'돌개바람을 풀어놓는다. 가까운 적을 빨아들이며 나아간다.','0.25초마다 공격력 {dmg}% · 3초','vort:0:#cfe0f0'],
 ['w_flurry','백 번 베기','w:phys','swing',{rg:.9,n:10,gap:.085,c:'#fff0c8',mix:1},{dmg:[62,5.2]},[26,.6],9,'눈 깜짝할 사이에 앞을 열 번 벤다.','공격력 {dmg}%씩 열 번','sword:-1 sword:0 sword:1'],
 ['w_eye','태풍의 눈','w:phys','storm',{r:4.6,st:.25,k:'storm',pull:1.4,c:'#dfe8f0'},{dmg:[78,7],dur:[8,.1]},[50,1],42,'내가 태풍의 눈이 된다. 칼바람이 나를 따라다니며 둘레를 갈아 낸다. 도는 동안 덜 맞는다.','0.25초마다 공격력 {dmg}% · {dur}초 · 받는 피해 −20%','vort:0:#ffd070 sword:-.6'],
 /* ---- 전사 · 모루 ---- */
 ['w_smash','내려찍기','w:phys','swing',{rg:.1,n:1,one:1.15,kn:.5,c:'#ffd9a0',slam:1},{dmg:[128,9.5]},[3,.1],0,'한 곳을 무겁게 내려찍는다. 좁지만 아프다.','공격력 {dmg}%','hammer:.7 crack:0'],
 ['w_quake','땅 울리기','w:phys','stamps',{n:5,step:1.7,r:1.25,both:1,gap:.09,stun:.5,k:'rise',c:'#a98a68'},{dmg:[150,13.5]},[14,.4],3.2,'땅을 쳐서 양쪽으로 돌기둥을 솟게 한다. 맞은 적은 잠깐 어질하다.','공격력 {dmg}% · 어질함 0.5초','rock:-8 rock:0 rock:8'],
 ['w_nail','못 박기','w:phys','drop',{r:1.5,T:.3,k:'nail',stun:1.2,shake:5},{dmg:[430,38]},[22,.5],7,'커다란 못을 한 자리에 박아 넣는다. 우두머리에게 좋다.','공격력 {dmg}% · 어질함 1.2초','nail:0'],
 ['w_crack','땅 가르기','w:phys','crack',{len:9,w:.9,T:4},{dmg:[260,24],tick:[42,3.6]},[24,.6],8,'앞의 땅을 길게 가른다. 갈라진 틈에서 불길이 올라와 한동안 탄다.','공격력 {dmg}% · 0.5초마다 {tick}% · 4초','crack:0 flame:.5'],
 ['w_sky','하늘 모루','w:phys','drop',{r:5,T:.95,k:'anvil',stun:3,shake:12,flash:'#fff0c8'},{dmg:[1900,175]},[50,1],42,'하늘에서 집채만 한 모루가 떨어진다. 모든 것이 납작해진다.','공격력 {dmg}% · 어질함 3초','anvil:0 star:0'],
 /* ---- 전사 · 달군 쇠 ---- */
 ['w_brand','달군 날','w:fire','swing',{rg:.3,n:1,burn:40,c:'#ff9a48',c2:'#ffe09a'},{dmg:[105,7.6]},[4,.12],0,'벌겋게 달군 날로 벤다. 맞은 적은 화상을 입는다.','공격력 {dmg}% 불 · 3초에 그 40% 화상','sword:.5:#ff9a48 flame:.5'],
 ['w_sparks','불똥 튀기기','w:fire','proj',{n:6,sp:.17,v:11,life:.5,r:.35,k:'spark',vol:.55},{dmg:[52,4.4]},[7,.2],0,'쇠를 세게 쳐서 불똥 여섯을 앞으로 뿌린다. 붙어서 쓰면 여러 개가 맞는다.','불똥마다 공격력 {dmg}% 불 · 같은 적에게 겹치면 55%','hammer:-.4 star:.6'],
 ['w_rush','불길 돌진','w:fire','dash',{len:6.5,r:1.1,trail:2.2,inv:1,c:'#ff9a48'},{dmg:[150,13],tick:[22,2]},[10,.3],4,'불길을 끌며 돌진한다. 지나는 동안 다치지 않고, 지난 길은 탄다.','공격력 {dmg}% 불 · 길 0.5초마다 {tick}%','flame:-1 flame:0 arrow:0'],
 ['w_pour','쇳물 쏟기','w:fire','zone',{r:2.6,T:5,st:.5,k:'molten',slow:35},{dmg:[50,4.4]},[16,.4],5,'발 앞에 쇳물을 쏟는다. 밟은 적은 타고 느려진다.','0.5초마다 공격력 {dmg}% 불 · 5초','drip:0'],
 ['w_chain','달군 사슬','w:fire','pull',{r:8,c:'#ff9a48'},{dmg:[190,17]},[15,.4],5,'벌건 사슬을 던져 앞의 적을 모두 끌어당긴다.','공격력 {dmg}% 불 · 끌어당김','chain:0:#ff9a48'],
 ['w_burst','가마 터뜨리기','w:fire','nova',{r:4.2,k:'fire',kn:1.2,shake:4},{dmg:[330,30]},[24,.6],6,'몸에 모은 열을 한꺼번에 터뜨린다.','공격력 {dmg}% 불 · 둘레 4칸','ring:0:#ff9a48 flame:1'],
 ['w_sunset','해지기의 메','w:fire','triple',{r:[3.4,4.4,6]},{dmg:[430,41],tick:[60,5.6]},[50,1],42,'해를 두드리던 메를 불러 세 번 내려친다. 칠 때마다 넓어지고, 마지막 자리는 가마가 된다.','공격력 {dmg}% 불씩 세 번 · 가마 0.5초마다 {tick}% 6초','sun:0 hammer:.6'],
 /* ---- 전사 방어 ---- */
 ['w_guard','막아서기','','buff',{k:'guard',dr:'dr',c:'#c9d8e8',snd:'block'},{dr:[24,1.2],dur:[4,.12]},[8,.2],10,'무릎을 낮추고 버틴다. 받는 피해가 크게 준다.','받는 피해 −{dr}% · {dur}초','shield:0'],
 ['w_thorn','되받아치기','','buff',{k:'thorn',ex:'dmg',c:'#d9c9a0',snd:'block'},{dmg:[90,9],dur:[8,.2]},[14,.3],16,'붙어서 때리는 적에게 그대로 돌려준다.','맞을 때마다 공격력 {dmg}% · {dur}초','shield:0 arrow:3.14'],
 ['w_stand','무릎 꿇지 않기','','buff',{k:'stand',c:'#ffe27a',snd:'call',say:'아직이다'},{dur:[3,.12],heal:[12,.9]},[24,.4],75,'잠깐 동안 생기가 1 아래로 내려가지 않는다. 끝나면 생기가 조금 찬다.','{dur}초 버팀 · 끝날 때 {heal}% 회복','man:0 star:0'],
 ['w_shout','고함','','shout',{r:7,c:'#ffe27a'},{defP:[20,2.6],dur:[18,.6]},[10,.2],14,'크게 외쳐 눈길을 끌고 몸을 굳힌다. 연기와 날아오던 것도 흩어진다.','방어 +{defP}% · {dur}초','mouth:0 wave:0'],
 ['w_song','싸움 노래','','buff',{k:'song',m:{allP:'allP',ias:'ias'},c:'#ffb050',snd:'bell',say:'하나, 둘!'},{allP:[10,1.1],ias:[8,.6],dur:[20,.7]},[18,.4],26,'박자를 맞춰 부른다. 피해와 손이 함께 오른다.','모든 피해 +{allP}% · 공격 속도 +{ias}% · {dur}초','note:0'],
 ['w_fear','호통','','fear',{r:6},{weak:[18,1.1],stun:[1,.05]},[20,.4],15,'둘레의 적이 얼어붙고, 풀린 뒤에도 겁을 먹어 약해진다.','어질함 {stun}초 · 적의 피해 −{weak}% 8초','mouth:0 star:.5'],
 /* ---- 궁수 · 화살비 ---- */
 ['a_shot','빠른 화살','w:phys','proj',{v:17,life:.62,r:.3,k:'arrow',proj:1},{dmg:[96,7]},[2,.08],0,'재빨리 한 발. 언제 쏴도 좋다.','공격력 {dmg}%','arrow:0'],
 ['a_multi','갈래 화살','w:phys','proj',{n:3,nl:5,sp:.11,v:16,life:.58,r:.3,k:'arrow',proj:1,vol:.35},{dmg:[76,5.6]},[5,.2],0,'여러 발을 한꺼번에 건다. 다섯 레벨마다 한 발씩 는다.','화살마다 공격력 {dmg}% · 세 발부터 여섯 발 · 같은 적에게 겹치면 35%','arrow:-.35 arrow:0 arrow:.35'],
 ['a_rapid','이어 쏘기','w:phys','chan',{st:.17,mv:.55,k:'rapid'},{dmg:[32,2.4]},[1.5,.06],0,'누르고 있는 동안 쉬지 않고 쏜다. 천천히 걸으며 쏠 수 있다.','0.17초마다 공격력 {dmg}%','arrow:-.1 arrow:0:#ffd070 arrow:.1'],
 ['a_rain','화살비','w:phys','rain',{n:16,r:2.8,T:1.6,rg:9,k:'arrowfall',hr:.85},{dmg:[66,5.8]},[16,.4],4,'겨눈 자리에 화살을 쏟아붓는다.','화살마다 공격력 {dmg}% · 열여섯 발','fall:-8 fall:0 fall:8'],
 ['a_bounce','튀는 화살','w:phys','chain',{n:6,r:5,k:'arrow',c:'#ffe9b8'},{dmg:[110,10]},[12,.3],1.2,'맞은 적에게서 다음 적에게로 여섯 번까지 튄다.','공격력 {dmg}% · 여섯 번','zig:0:#ffe9b8'],
 ['a_fan','부챗살','w:phys','proj',{n:15,sp:.22,v:15,life:.6,r:.34,k:'arrow',pierce:2,proj:1,up:1,vol:.4},{dmg:[135,12]},[24,.6],5.5,'몸을 돌리며 사방으로 열다섯 발을 뿌린다. 둘러싸였을 때 좋다.','화살마다 공격력 {dmg}% · 둘을 꿰뚫음 · 같은 적에게 겹치면 40%','fan:0'],
 ['a_stars','별이 쏟아지는 밤','w:phys','rain',{n:60,r:10,T:6,self:1,k:'starfall',hr:1.5,seek:1,sky:1},{dmg:[105,10]},[50,1],42,'하늘에 쏘아 올린 화살이 별이 되어 쏟아진다. 여섯 초 동안 둘레의 적을 찾아 떨어진다.','별마다 공격력 {dmg}% · 예순 개','star:-1 star:0 star:1 fall:0'],
 /* ---- 궁수 · 저격 ---- */
 ['a_aim','겨눠 쏘기','w:phys','proj',{v:22,life:.62,r:.32,pierce:1,k:'arrow2',proj:1,slow:1.35,sure:1},{dmg:[150,11.5]},[4,.12],0,'숨을 고르고 한 발. 빗나가지 않고 한 명을 꿰뚫는다.','공격력 {dmg}%','arrow:0:#fff aim:0'],
 ['a_pierce','꿰뚫는 화살','w:phys','proj',{v:20,life:.72,r:.4,pierce:99,k:'arrow2',proj:1},{dmg:[92,7.8]},[8,.25],0,'줄지어 선 적을 모두 꿰뚫는다.','공격력 {dmg}% · 모두 꿰뚫음','arrow:0:#bfe4f5 bar:-6 bar:6'],
 ['a_mark','과녁 찍기','','mark',{r:11},{mk:[14,1.1],dur:[8,.2]},[8,.2],8,'가장 튼튼한 적에게 과녁을 찍는다. 누가 때려도 더 아프다.','받는 피해 +{mk}% · {dur}초','aim:0 aim:1'],
 ['a_iron','무쇠 촉','w:phys','proj',{v:19,life:.7,r:.5,k:'iron',proj:1,kn:1.6,stun:.8,boom:1.5,shake:3,cue:1},{dmg:[300,26]},[14,.4],3,'주먹만 한 무쇠 촉을 단 화살. 밀치고 어질하게 하며 껍질도 깬다.','공격력 {dmg}% · 어질함 0.8초','arrow:0:#8a929c rock:6'],
 ['a_breath','숨 멈추고 쏘기','w:phys','beam',{len:15,w:.6,crit:1,k:'snipe',c:'#ffe9b8',shake:3},{dmg:[430,39]},[24,.5],8,'화면 끝까지 닿는 한 발. 반드시 치명으로 들어간다.','공격력 {dmg}% · 반드시 치명','beam:0:#ffe9b8 aim:0'],
 ['a_last','마지막 한 발','w:phys','proj',{v:21,life:.7,r:.4,k:'last',proj:1,exec:2.5,sure:1},{dmg:[330,30]},[18,.5],4.5,'생기가 35% 아래인 적에게 두 배 반으로 들어간다.','공격력 {dmg}% · 35% 아래면 2.5배','arrow:0:#e0503a skull:0'],
 ['a_sun','해를 꿰는 화살','w:phys','beam',{len:22,w:1.7,both:0,k:'sunbeam',c:'#ffd070',shake:12,wind:.55,flash:'#fff0c8',stun:2},{dmg:[2100,200]},[50,1],42,'해를 꿰었다던 화살. 앞에 있는 모든 것을 지운다.','공격력 {dmg}% · 어질함 2초','sun:0 beam:0:#fff'],
 /* ---- 궁수 · 덫과 불 ---- */
 ['a_fire','불화살','w:fire','proj',{v:15,life:.62,r:.3,k:'farrow',boom:1.3,bp:.6,proj:1,burn:25},{dmg:[92,7]},[4,.14],0,'맞은 자리에서 터지며 옆까지 태운다.','공격력 {dmg}% 불 · 둘레 60%','arrow:0:#ff9a48 flame:.5'],
 ['a_trap','가시 덫','w:phys','trap',{max:3,T:18,r:1.7,k:'spikes',root:2},{dmg:[290,26]},[9,.25],1.2,'밟으면 솟는 가시. 걸린 적은 두 초 동안 묶인다. 셋까지 놓는다.','공격력 {dmg}% · 묶임 2초','spike:0'],
 ['a_frost','서리 화살','w:cold','proj',{v:15,life:.62,r:.32,k:'iarrow',boom:1.7,bp:.7,proj:1,chill:3},{dmg:[100,8.2]},[7,.2],0,'맞은 자리가 얼어붙어 둘레의 적까지 느려진다.','공격력 {dmg}% 추위 · 언 몸 3초','arrow:0:#8fd0f0 ice:.6'],
 ['a_bomb','화약 덫','w:fire','trap',{max:3,T:18,r:2.8,k:'bomb',kn:1.2,shake:4,burn:20},{dmg:[460,42]},[16,.4],2.5,'밟으면 크게 터진다. 셋까지 놓고, 하나가 터지면 옆의 것도 터진다.','공격력 {dmg}% 불','bomb:0'],
 ['a_cluster','흩어지는 불화살','w:fire','lob',{r:2.1,n:9,k:'fire',rg:9},{dmg:[170,15],shard:[26,2.3]},[15,.4],2,'하늘로 쏜 불화살이 떨어지며 아홉 조각으로 흩어진다.','폭발 공격력 {dmg}% 불 · 조각 {shard}%','fall:0:#ff9a48 star:.6'],
 ['a_turret','쇠뇌 세우기','w:phys','turret',{max:2,T:12,st:.5,rg:9,k:'ballista',shot:'arrow'},{dmg:[62,5.6]},[22,.5],6,'저 혼자 쏘는 쇠뇌를 세운다. 둘까지 세울 수 있다.','0.5초마다 공격력 {dmg}% · 12초','bow:0 bar:12'],
 ['a_sea','불바다','w:fire','stamps',{n:9,step:1.35,r:1.7,both:1,gap:.11,k:'blast',c:'#ff9a48',field:5,shake:4},{dmg:[820,75],tick:[70,6.4]},[50,1],42,'미리 묻어 둔 화약이 양쪽으로 줄줄이 터지고, 땅이 불바다가 된다.','폭발마다 공격력 {dmg}% 불 · 0.5초마다 {tick}% 5초','flame:-1 flame:0 flame:1 bomb:0'],
 /* ---- 궁수 방어 ---- */
 ['a_roll','구르기','','dash',{len:4.6,inv:1,dodge:1,c:'#d8c8a8'},{ms:[14,1.4],cdx:[0,.1]},[6,.05],5,'보는 쪽으로 구른다. 구르는 동안 다치지 않고, 일어나면 잠깐 빨라진다.','이동 +{ms}% 3초 · 재사용 −{cdx}초','man:0 arrow:0'],
 ['a_smoke','연막','','smoke',{r:3.2},{dodge:[25,1.3],dur:[5,.15]},[12,.3],15,'연막 안에 있으면 피하기 쉽고, 들어온 적은 눈이 먼다.','피할 확률 +{dodge}% · {dur}초','puff:0'],
 ['a_wind','바람 걸음','','buff',{k:'windw',m:{ms:'ms',dodge:'dodge'},c:'#cfe0f0',snd:'wind'},{ms:[15,1],dodge:[8,.7],dur:[12,.5]},[14,.3],20,'발이 가벼워진다. 빨라지고 잘 피한다.','이동 +{ms}% · 피할 확률 +{dodge}% · {dur}초','boot:0 wave:0'],
 ['a_ghost','허깨비','','decoy',{r:7},{hp:[70,9],dur:[6,.2],dmg:[200,20]},[20,.4],18,'나와 똑같은 허깨비를 세워 적을 속인다. 사라질 때 터진다.','생기 내 {hp}% · {dur}초 · 터질 때 공격력 {dmg}%','man:-7 man:7'],
 ['a_net','그물 던지기','','net',{r:2.6,rg:8},{root:[2,.08],weak:[10,.8]},[10,.2],10,'그물에 걸린 적은 묶이고 힘이 빠진다.','묶임 {root}초 · 적의 피해 −{weak}% 6초','net:0'],
 ['a_kick','밀어 차기','w:phys','nova',{r:3,k:'wind',kn:3.2,cue:'wind',front:1,stun:.4,def:1},{dmg:[90,8]},[8,.2],7,'다가온 적을 걷어차 멀리 민다. 바람에 연기와 탄도 흩어진다.','공격력 {dmg}% · 멀리 밀침','boot:0 star:.8'],
 ['a_fence','나무 울타리','','wall',{rg:7},{hp:[45,7],dur:[6,.25]},[14,.3],13,'울타리를 세워 길을 막는다. 내 화살은 틈으로 지난다.','울타리 생기 내 {hp}% · {dur}초','fence:0'],
 ['a_hawk','매의 눈','','buff',{k:'hawk',m:{crit:'crit',pierce:'per',projP:'pp'},c:'#ffe27a',snd:'zap',say:'보인다'},{crit:[8,.7],per:[5,.5],pp:[10,1.2],dur:[15,.5]},[22,.4],30,'멀리 있는 것까지 또렷하게 보인다.','치명 +{crit}% · 저항 관통 {per}%p · 투사체 +{pp}% · {dur}초','eye:0'],
 /* ---- 마법사 · 불 ---- */
 ['m_jars','불씨 항아리 셋','fire','turret',{max:3,T:14,st:.7,rg:8,k:'jar',shot:'ember',boom:1},{dmg:[54,4.8]},[22,.5],4,'불씨 항아리를 세워 두면 저 혼자 불씨를 쏜다. 셋까지 놓는다.','0.7초마다 불심 {dmg}%','jar:-9 jar:0 jar:9'],
 ['m_sun','작은 해','fire','drop',{r:5.5,T:1.1,k:'sun',shake:12,flash:'#ffe0a0',burn:30,field:5},{dmg:[1900,175],tick:[80,7.2]},[55,1.2],42,'구워 둔 작은 해를 떨어뜨린다. 떨어진 자리는 한동안 한낮이다.','불심 {dmg}% · 0.5초마다 {tick}% 5초','sun:0 flame:0'],
 /* ---- 마법사 · 재 ---- */
 ['m_ring','재 고리','ash','nova',{r:3.6,k:'ash',rot:120,slow:30},{dmg:[140,12.5]},[10,.3],1.6,'재가 고리로 번지며 둘레를 삭힌다.','불심 {dmg}% · 4초에 그 120% 삭임','ring:0:#c9c4bd puff:0'],
 ['m_twist','재 회오리','ash','orb',{v:2.6,life:4,r:1.8,st:.25,pull:2.4,k:'vortex',c:'#a8a098',slow:30},{dmg:[42,3.9]},[20,.5],6,'재 회오리가 적을 빨아들이며 천천히 나아간다.','0.25초마다 불심 {dmg}% · 4초','vort:0:#a8a098'],
 ['m_bury','재에 묻기','ash','rain',{n:12,r:2.6,T:1.4,rg:9,k:'ashfall',hr:1.2,rot:60},{dmg:[105,9.6]},[22,.5],5,'하늘에서 잿더미가 쏟아져 적을 묻는다.','덩이마다 불심 {dmg}% · 열두 덩이','fall:0:#a59f98 puff:0'],
 ['m_dead','꺼진 해','ash','orb',{v:2.2,life:3.2,r:1.5,st:.25,k:'deadsun',end:3.4,pull:1.2,c:'#6b6468'},{dmg:[50,4.6],boom:[420,40]},[28,.7],9,'다 타고 식은 해를 굴린다. 끝에서 무너지며 크게 터진다.','0.25초마다 불심 {dmg}% · 무너질 때 {boom}%','sun:0:#6b6468'],
 ['m_wave','재의 바다','ash','waves',{n:4,gap:.7,v:9,len:13,c:'#c9c4bd',rot:60,slow:50},{dmg:[560,52]},[55,1.2],42,'재의 바다가 네 번 밀려온다. 휩쓸린 적은 삭고 느려진다.','물결마다 불심 {dmg}% · 네 번','wave:-8 wave:0 wave:8'],
 /* ---- 마법사 · 얼음 ---- */
 ['m_ice','얼음 조각','cold','proj',{v:14,life:.62,r:.3,k:'ice',chill:2.5,pierce:1,proj:1},{dmg:[88,7.8]},[3,.13],0,'얼음 조각을 쏜다. 한 명을 꿰뚫고 몸을 얼린다.','불심 {dmg}% 추위 · 언 몸 2.5초','ice:0'],
 ['m_spikes','서릿발','cold','stamps',{n:6,step:1.25,r:1,gap:.06,k:'icerise',c:'#bfe4f5',chill:3},{dmg:[88,8]},[8,.25],.8,'앞쪽 땅에서 서릿발이 줄지어 솟는다.','불심 {dmg}% 추위','ice:-8:.6 ice:0:.8 ice:8'],
 ['m_nova','얼음 고리','cold','nova',{r:4,k:'ice',chill:4,frz:1.1},{dmg:[200,18]},[15,.4],5,'둘레를 한꺼번에 얼린다. 약한 적은 꼼짝 못 한다.','불심 {dmg}% 추위 · 얼어붙음 1.1초','ring:0:#8fd0f0 ice:.7'],
 ['m_lance','고드름 창','cold','proj',{v:20,life:.7,r:.5,k:'lance',pierce:99,proj:1,chill:2},{dmg:[230,20]},[14,.4],1.6,'집채만 한 고드름을 던져 줄지어 선 적을 꿰뚫는다.','불심 {dmg}% 추위 · 모두 꿰뚫음','lance:0'],
 ['m_blizz','눈보라','cold','rain',{n:22,r:3.4,T:3.2,rg:9,k:'icefall',hr:1.2,chill:2},{dmg:[95,8.6]},[24,.6],6,'겨눈 자리에 얼음덩이가 섞인 눈보라가 몰아친다.','덩이마다 불심 {dmg}% 추위 · 3초','snow:0 fall:0:#8fd0f0'],
 ['m_orb','언 구슬','cold','orb',{v:4,life:2.4,r:1.1,st:.25,k:'frostorb',emit:3,end:2.6,chill:2,c:'#8fd0f0'},{dmg:[42,3.9],boom:[260,24]},[26,.6],5,'구르며 사방으로 얼음 조각을 뿌리는 구슬. 끝에서 깨진다.','조각마다 불심 {dmg}% · 깨질 때 {boom}%','orb:0:#8fd0f0'],
 ['m_night','긴 밤','cold','freeze',{r:13,T:3.2,k:'night',flash:'#cfe9f5'},{dmg:[1050,100],frz:[2.6,.06]},[55,1.2],42,'가장 긴 밤을 불러온다. 보이는 모든 것이 얼어붙었다가 한꺼번에 깨진다.','얼어붙음 {frz}초 · 깨질 때 불심 {dmg}% 추위 두 번','moon:0 ice:.7'],
 /* ---- 마법사 방어 ---- */
 ['m_veil','온기 막','','buff',{k:'veil',ex:'sh',c:'#ffd9a0',snd:'warm'},{sh:[25,1.6],dur:[30,2]},[10,.2],8,'온기로 막을 두른다. 받는 피해의 일부를 생기 대신 온기로 갚는다.','피해의 {sh}%를 온기로 · {dur}초','ring:0:#ffd9a0 man:0'],
 ['m_dream','꿈에서 깨기','','buff',{k:'dream',m:{fcr:'fcr',cdr:'cdr'},c:'#d9b8ff',snd:'call',say:'다시 한 번',reset:1},{fcr:[12,1.4],cdr:[5,.5],dur:[8,.3]},[30,.5],70,'방금까지의 일을 꿈으로 돌린다. 궁극기가 아닌 스킬이 모두 다시 준비된다.','모두 다시 준비 · 시전 속도 +{fcr}% · 재사용 −{cdr}% · {dur}초','moon:0 star:0'],
 ['m_blink','건너뛰기','','blink',{len:6.5},{ms:[10,1],cdx:[0,.09]},[10,-.15],4,'불빛이 되어 건너뛴다. 적을 지나칠 수 있다.','6칸 · 이동 +{ms}% 2초 · 재사용 −{cdx}초','man:-8 star:.8'],
 ['m_icecoat','얼음 옷','','buff',{k:'icecoat',m:{defP:'def'},ex:'dmg',c:'#bfe4f5',snd:'bell'},{def:[30,4],dmg:[60,7]},[18,.4],3,'60초 동안 얼음을 입는다. 붙어서 때린 적은 다치고 언다.','방어 +{def}% · 불심 {dmg}% 추위 · 60초','man:0 ice:.8'],
 ['m_bell','느린 종','','slowzone',{r:4,rg:8},{slow:[40,1.4],dur:[5,.18]},[22,.4],18,'종소리가 고인 자리에서는 모든 것이 느리다. 적의 탄은 사라진다.','느림 {slow}% · {dur}초','bell:0']];
/* 패시브: id, 이름, 수치(능력 이름 그대로 더해진다), 설명, 수치 글, 그림 */
const KITP=[
 ['w_arm','큰 팔',{ias:[4,1.1],wpSkP:[3,1.8]},'팔이 굵어진다. 빠르고 세게 친다.','공격 속도 +{ias}% · 무기 피해 +{wpSkP}%','arm:0'],
 ['w_end','끝맺음',{exeP:[12,2.4],critD:[5,2]},'다 쓰러져 가는 적을 놓치지 않는다.','생기 35% 아래인 적에게 +{exeP}% · 치명 피해 +{critD}%','sword:0 skull:0'],
 ['w_tough','밥심',{lifeP:[4,1.2]},'잘 먹고 잘 버틴다.','생기 최대 +{lifeP}%','bowl:0'],
 ['w_crowd','여럿 속으로',{crowd:[1.5,.25]},'둘러싸일수록 신이 난다. 둘레의 적 하나마다 세진다(여섯까지).','적 하나마다 모든 피해 +{crowd}%','man:-8 man:0 man:8'],
 ['w_mend','질긴 목숨',{lifeRegP:[.15,.03],lifeHit:[1,.9]},'가만히 있어도 낫고, 때리면 더 낫는다.','초당 생기 {lifeRegP}% · 맞힐 때 생기 +{lifeHit}','heart:0'],
 ['w_iron','무너지지 않는 벽',{red:[4,.5],maxRes:[.5,.13]},'어떤 피해든 덜 받는다.','받는 모든 피해 −{red}% · 최대 저항 +{maxRes}%','wall:0'],
 ['w_heat','달아오른 쇠',{fireP:[6,2.8],burn:[1,.6]},'손에 쥔 쇠가 식지 않는다.','불 피해 +{fireP}% · 화상 +{burn}%p','flame:0 bar:10'],
 ['w_melt','녹는점',{pierce:[2,.7],addFire:[5,9]},'무엇이든 녹는 데가 있다.','저항 관통 {pierce}%p · 고정 불 피해 +{addFire}','drip:0 star:.6'],
 ['a_hand','가벼운 손',{ias:[6,1.4]},'시위에 거는 손이 빨라진다.','공격 속도 +{ias}%','hand:0'],
 ['a_habit','활 버릇',{wpSkP:[5,2.6],arP:[10,4]},'몸이 먼저 겨눈다.','무기 피해 +{wpSkP}% · 명중 +{arP}%','bow:0'],
 ['a_quiver','마르지 않는 화살통',{manaHit:[.6,.12],projP:[4,1.6]},'맞힐 때마다 온기가 돌아온다.','맞힐 때 온기 +{manaHit} · 투사체 피해 +{projP}%','quiver:0'],
 ['a_tempo','쉼 없는 시위',{allP:[4,1.7],cdr:[2,.4]},'손이 멈추지 않는다.','모든 피해 +{allP}% · 재사용 −{cdr}%','arrow:-.2 arrow:.2 ring:0:#ffd070'],
 ['a_eye','밝은 눈',{crit:[3,.6]},'빈틈이 보인다.','치명 확률 +{crit}%','eye:0'],
 ['a_vital','급소',{critD:[8,3.4]},'어디가 아픈지 안다.','치명 피해 +{critD}%','aim:0:#e0503a'],
 ['a_far','거리 재기',{farP:[8,1.8]},'다섯 칸 넘게 떨어진 적에게 세다.','먼 적에게 +{farP}%','bar:0 arrow:0'],
 ['a_dead','어김없는 한 발',{pierce:[3,.8],exeP:[8,1.8]},'저항도 갑옷도 비켜 간다.','저항 관통 {pierce}%p · 35% 아래인 적에게 +{exeP}%','skull:0 aim:0'],
 ['a_craft','덫 손질',{fireP:[5,2.4],coldP:[5,2.4]},'촉에 바르는 것과 덫에 넣는 것이 독해진다.','불·추위 피해 +{fireP}%','spike:0 flame:.4'],
 ['a_trick','약은 꾀',{dodge:[3,.5],ms:[3,.5]},'맞지 않는 게 제일이다.','피할 확률 +{dodge}% · 이동 +{ms}%','fox:0'],
 ['a_cold','언 데를 노리기',{vsCC:[10,2]},'얼거나 묶이거나 어질한 적에게 더 세다.','꼼짝 못 하는 적에게 +{vsCC}%','ice:0 aim:0'],
 ['m_cold','찬 숨',{coldP:[5,3],chillT:[5,3]},'추위 피해가 늘고 오래 언다.','추위 피해 +{coldP}% · 언 몸 시간 +{chillT}%','ice:0'],
 ['m_break','얼음 깨기',{vsCC:[10,2.1],critD:[5,1.8]},'언 것은 잘 깨진다.','얼거나 묶이거나 어질한 적에게 +{vsCC}% · 치명 피해 +{critD}%','ice:0 star:0'],
 ['m_core','한가운데의 열',{fireP:[4,1.8],critD:[6,2],crit:[2,.25]},'불의 한가운데를 겨눌 줄 안다.','불 피해 +{fireP}% · 치명 +{crit}% · 치명 피해 +{critD}%','flame:0 aim:0'],
 ['m_deep','깊은 숨',{manaP:[6,2.2],manaKill:[1,.45]},'온기를 많이 담는다. 재울 때마다 조금 돌아온다.','온기 최대 +{manaP}% · 재울 때 온기 +{manaKill}','drop:0'],
 ['m_layers','켜켜이',{ashP:[4,2],red:[2,.35]},'재가 쌓이듯 두꺼워진다.','재 피해 +{ashP}% · 받는 모든 피해 −{red}%','puff:0 wall:0']];
for(const [id,n,ty,k,a,v,cost,cd,d,s,ic] of KIT){const w=ty.startsWith('w:');SK[id]={n,tab:'atk',ty:ty.replace('w:','')||undefined,wp:w&&!a.def?1:0,w:w?1:0,k,a,v,cost,cd,d,s,ic,aim:k,rg:a.rg||a.len||(k==='proj'?a.v*a.life:null)||(k==='chan'?a.k==='rapid'?9:a.r:null)||a.r||8,give:k==='buff'?1:0};}
for(const [id,n,v,d,s,ic] of KITP)SK[id]={n,tab:'pas',v,d,s,ic};
/* 나무: 직업 → 탭 → 세로줄 [이름, [여는 레벨, id]…] */
const COMDEF=['함께',[1,'rub_hands'],[6,'ash_quilt'],[24,'name_call'],[42,'take_turns'],[60,'ring_watch']];
const TREE={
 war:{atk:[['칼바람',[1,'hammer_swing'],[6,'w_double'],[18,'w_spin'],[30,'w_gale'],[42,'w_vortex'],[54,'w_flurry'],[60,'w_eye']],['모루',[1,'w_smash'],[12,'anvil_drop'],[24,'bone_hand'],[36,'w_quake'],[48,'w_nail'],[54,'w_crack'],[60,'w_sky']],['달군 쇠',[1,'w_brand'],[12,'w_sparks'],[18,'w_rush'],[30,'w_pour'],[36,'w_chain'],[48,'w_burst'],[60,'w_sunset']]],
  def:[['버티기',[1,'w_guard'],[12,'brick_wall'],[30,'w_thorn'],[48,'w_stand']],['외침',[6,'w_shout'],[18,'clay_coat'],[36,'w_song'],[54,'w_fear']],COMDEF],
  pas:[['무기',[1,'hammer_habit'],[18,'w_arm'],[36,'w_crowd'],[54,'w_end']],['몸',[1,'callus'],[12,'w_tough'],[24,'know_cold'],[42,'w_mend'],[60,'w_iron']],['불씨',[6,'bank_ember'],[18,'w_heat'],[30,'w_melt'],[48,'own_fire']]]},
 arc:{atk:[['화살비',[1,'a_shot'],[6,'a_multi'],[18,'a_rapid'],[30,'a_rain'],[42,'a_bounce'],[54,'a_fan'],[60,'a_stars']],['저격',[1,'a_aim'],[12,'a_pierce'],[24,'a_mark'],[36,'a_iron'],[48,'a_breath'],[54,'a_last'],[60,'a_sun']],['덫과 불',[1,'a_fire'],[12,'a_trap'],[18,'a_frost'],[30,'a_bomb'],[36,'a_cluster'],[48,'a_turret'],[60,'a_sea']]],
  def:[['몸놀림',[1,'a_roll'],[12,'a_smoke'],[30,'a_wind'],[48,'a_ghost']],['거리',[6,'a_net'],[18,'a_kick'],[36,'a_fence'],[54,'a_hawk']],COMDEF],
  pas:[['손',[1,'a_hand'],[18,'a_habit'],[36,'a_quiver'],[54,'a_tempo']],['눈',[1,'a_eye'],[24,'a_vital'],[42,'a_far'],[60,'a_dead']],['꾀',[6,'bank_ember'],[12,'a_craft'],[30,'a_trick'],[36,'know_cold'],[48,'a_cold']]]},
 mag:{atk:[['불',[1,'ember_flick'],[6,'coal_furrow'],[12,'bellows'],[18,'pot_burst'],[30,'roll_sun'],[48,'m_jars'],[60,'m_sun']],['재',[1,'ash_handful'],[12,'m_ring'],[18,'giant_steps'],[36,'m_twist'],[42,'m_bury'],[54,'m_dead'],[60,'m_wave']],['얼음',[1,'m_ice'],[6,'m_spikes'],[24,'m_nova'],[30,'m_lance'],[36,'m_blizz'],[48,'m_orb'],[60,'m_night']]],
  def:[['이불',[1,'m_veil'],[12,'watch_chair'],[30,'tuck_in'],[48,'m_dream']],['바람',[6,'m_blink'],[18,'vent'],[36,'m_icecoat'],[54,'m_bell']],COMDEF],
  pas:[['불',[1,'dry_wood'],[18,'steady_breath'],[36,'spread_fire'],[54,'m_core']],['재',[1,'bank_ember'],[6,'fine_ash'],[24,'old_ash'],[42,'m_deep'],[54,'m_layers']],['얼음',[1,'m_cold'],[12,'callus'],[30,'know_cold'],[48,'m_break'],[60,'own_fire']]]}};
/* id → {직업들, 직업마다 세로줄·먼저 익힐 것} */
for(const id in SK)Object.assign(SK[id],{id,cls:{}});
for(const c of CLS)for(const t in TREE[c])TREE[c][t].forEach((L,col)=>L.slice(1).forEach(([req,id],i,A)=>{const s=SK[id];s.tab=t;s.cls[c]={col,req,pre:i?A[i-1][1]:null};if(t==='atk'){s.wp=s.wp||0;if(req===60)s.ult=1;/* 서로 돕기: 바로 위아래 이웃 셋 */const q=[i-1,i+1,i-2,i+2,i-3,i+3].filter(j=>j>=0&&j<A.length&&A[j][0]<60).slice(0,3);s.syn={};for(const j of q)s.syn[A[j][1]]=1.7;}}));
for(const id of ['hammer_swing','anvil_drop','bone_hand'])SK[id].w=1;/* 손에 쥔 무기가 있어야 하는 옛 기술 */
Object.assign(SK.hammer_swing,{n:'크게 휘두르기',d:'앞을 넓게 휘두른다. 세 번째마다 1.6배로 치고 밀친다.'});SK.anvil_drop.syn.callus=1;
SK.brick_wall.syn={clay_coat:4};SK.watch_chair.syn={tuck_in:3};SK.tuck_in.syn={ash_quilt:2.5};SK.rub_hands.syn={ring_watch:1.5};SK.vent.syn={};SK.clay_coat.syn={callus:1};SK.ash_quilt.syn={bank_ember:1};SK.name_call.syn=SK.take_turns.syn=SK.ring_watch.syn={};
/* 점수가 레벨마다 세 점이라 셋을 함께 키운다. 그만큼 공격 스킬 하나하나의 피해를 낮춰 둔다(전체 난이도 손잡이) */
const ATK_K=.67;for(const id in SK){const s=SK[id];if(s.tab!=='atk')continue;for(const k of ['dmg','tick','boom','shard'])if(s.v&&s.v[k])s.v[k]=s.v[k].map(x=>Math.round(x*ATK_K*100)/100);/* 전사와 궁수는 온기 그릇이 작아 절반만 쓴다 */if(s.w&&s.ic&&s.cost)s.cost=s.cost.map(x=>x*.5);}
const inCls=(id,c)=>!!(SK[id]&&SK[id].cls[c||S.cls]);
const preOf=id=>{const e=SK[id].cls[S.cls];return e?e.pre:null;};
const reqOf=id=>{const e=SK[id].cls[S.cls]||Object.values(SK[id].cls)[0];return e?e.req:1;};
const clsOf=id=>Object.keys(SK[id].cls);
const SP_LV=3;/* 레벨마다 스킬 점수 */
