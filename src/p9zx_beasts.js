/* 동물·원소 정령 몬스터 (1탄·2탄 공용 그림·정의). Lv70~200 사냥터에 지역 성격에 맞춰 섞어 둔다.
   빛빚 세계관: 해가 돌며 빛이 흐르는 곳마다 짐승이 살고, 고이거나 넘친 빛·물·불·바람은 정령이 되어 떠돈다.
   1탄: 기존 Lv70~200 사냥터에 동물·정령 무리를 더한다. 2탄: 이야기 뒤(Lv70~200) 새 사냥터 G16~G24에 둔다(q17_g2_wilds). */
/* ── 갈래: 크기·움직임 ── */
const BZ_FAM={
  /* 동물 */
  fox:{k:'a',bw:24,bh:14,spd:78,hp:.9},boar:{k:'a',bw:28,bh:18,spd:62,hp:1.25,charge:230},goat:{k:'a',bw:24,bh:20,spd:60,hp:1.05},
  deer:{k:'a',bw:26,bh:24,spd:70,hp:1},frog:{k:'a',bw:18,bh:12,spd:52,hp:.8},owl:{k:'a',bw:18,bh:18,spd:84,hp:.85,fly:true},
  turtle:{k:'a',bw:28,bh:15,spd:26,hp:1.5},gull:{k:'a',bw:22,bh:12,spd:96,hp:.75,fly:true},wolf:{k:'a',bw:28,bh:17,spd:84,hp:1.1},
  bear:{k:'a',bw:32,bh:24,spd:44,hp:1.6},lizard:{k:'a',bw:26,bh:10,spd:70,hp:.9},crow:{k:'a',bw:18,bh:13,spd:92,hp:.75,fly:true},
  snake:{k:'a',bw:28,bh:9,spd:48,hp:.9},rat:{k:'a',bw:18,bh:10,spd:86,hp:.7},cat:{k:'a',bw:22,bh:14,spd:90,hp:.85},
  seal:{k:'a',bw:28,bh:15,spd:40,hp:1.3},beetle:{k:'a',bw:22,bh:13,spd:46,hp:1.2},jelly:{k:'a',bw:18,bh:20,spd:40,hp:.9,fly:true},
  /* 원소 정령 */
  water:{k:'s',bw:20,bh:22,spd:50,hp:1},fire:{k:'s',bw:20,bh:24,spd:64,hp:.95},wind:{k:'s',bw:22,bh:20,spd:96,hp:.8,fly:true},
  earth:{k:'s',bw:26,bh:26,spd:34,hp:1.6},ice:{k:'s',bw:22,bh:24,spd:46,hp:1.15},light:{k:'s',bw:18,bh:18,spd:76,hp:.85,fly:true},
  spark:{k:'s',bw:18,bh:20,spd:100,hp:.8,fly:true},shadow:{k:'s',bw:20,bh:26,spd:70,hp:1},salt:{k:'s',bw:24,bh:24,spd:40,hp:1.3},
  wood:{k:'s',bw:22,bh:28,spd:38,hp:1.35},mist:{k:'s',bw:24,bh:20,spd:58,hp:.9,fly:true}};
/* ── 지역 성격별 무리: [갈래, 이름, 색(어두움·몸·밝음·포인트)] ── */
const BZ_SETS={
  field:{a:[['fox','들여우',['#5a2a10','#d0742a','#ffe0b0','#ffffff']],['boar','멧돼지',['#2a1a10','#6a4a2e','#a88a64','#f0e0c0']],['goat','바위 산양',['#3a3430','#a89a88','#efe6d8','#c8a060']],['deer','들사슴',['#3a2410','#a86a3a','#f0d0a0','#ffffff']]],
    s:[['earth','흙 정령',['#3a2a18','#8a6a42','#d8c090','#8ad06a']],['wind','들바람 정령',['#2a5a5a','#8ad8c8','#eaffff','#ffffff']],['wood','풀잎 정령',['#1a3a14','#4a8a2a','#bff09a','#ffe080']]]},
  forest:{a:[['deer','이끼 사슴',['#2a2414','#7a6a3a','#d8d0a0','#8ad06a']],['fox','붉은 숲여우',['#4a1a0a','#c04a1a','#ffd0a0','#ffffff']],['owl','숲 올빼미',['#2a1e14','#7a5a3a','#e0c8a0','#ffd23a']],['frog','늪 개구리',['#14300e','#4a8a2a','#c8f08a','#ffd23a']],['beetle','껍질 딱정벌레',['#14141a','#3a5a2a','#8ac06a','#ffe080']]],
    s:[['wood','뿌리 정령',['#2a1a0a','#6a4a22','#c8e08a','#8ad06a']],['water','이슬 정령',['#1a3a5a','#6ab0e0','#e8f8ff','#ffffff']],['mist','안개 정령',['#4a5a6a','#b0c0d0','#f0f6ff','#ffffff']]]},
  water:{a:[['turtle','등딱지 거북',['#14301e','#3a7a4a','#b0e0a0','#e0c080']],['gull','갯 갈매기',['#3a3a40','#e8e8ec','#ffffff','#ffb030']],['seal','물범',['#2a2e36','#6a7a8a','#c8d4e0','#1a1a1a']],['jelly','물빛 해파리',['#3a1a5a','#c08ae0','#f8e8ff','#8af0ff']],['frog','물개구리',['#0e2a30','#2a8a8a','#a8f0e0','#ffd23a']]],
    s:[['water','물 정령',['#0e2a5a','#3a8ad8','#d8f0ff','#ffffff']],['mist','물보라 정령',['#3a5a7a','#a8d0f0','#ffffff','#ffffff']],['light','윤슬 정령',['#5a4a10','#ffe080','#fffbe0','#ffffff']]]},
  ice:{a:[['wolf','흰 늑대',['#4a5462','#c8d4e0','#ffffff','#8ad0ff']],['bear','흰곰',['#5a5e66','#dce0e6','#ffffff','#1a1a1a']],['seal','얼음 물범',['#3a4a5a','#8aa0b8','#e8f0ff','#1a1a1a']],['owl','눈 올빼미',['#5a6070','#e8ecf4','#ffffff','#ffd23a']],['goat','눈 산양',['#5a5a60','#d8d8dc','#ffffff','#a8a8b0']]],
    s:[['ice','서리 정령',['#2a4a6a','#8ac8f0','#ffffff','#ffffff']],['wind','눈바람 정령',['#4a6a7a','#c8e8f0','#ffffff','#ffffff']],['water','얼음물 정령',['#1a3a5a','#6aa8d8','#e0f4ff','#ffffff']]]},
  fire:{a:[['lizard','불도마뱀',['#4a1006','#c8401a','#ffb060','#ffe080']],['crow','잿빛 까마귀',['#1a1a1e','#4a4a52','#9a9aa4','#ff6a2a']],['boar','불 멧돼지',['#2a0e06','#7a2a12','#d8703a','#ffd060']],['snake','숯 뱀',['#1a1210','#3a2a24','#8a5a3a','#ff7a2a']]],
    s:[['fire','불 정령',['#6a1004','#ff5a1a','#ffe080','#ffffff']],['earth','용암 정령',['#2a1410','#5a2a1a','#ff7a2a','#ffd060']],['light','불씨 정령',['#6a3a04','#ffb030','#fff4c0','#ffffff']]]},
  wind:{a:[['goat','구름 산양',['#4a4a52','#d0d0d8','#ffffff','#c8a060']],['gull','바람 갈매기',['#3a3a40','#e8e8ec','#ffffff','#ffb030']],['owl','사슬 올빼미',['#2a2a30','#6a6a7a','#c8c8d4','#ffd23a']],['crow','높새 까마귀',['#121218','#2e2e3a','#6a6a80','#c8d8ff']]],
    s:[['wind','바람 정령',['#2a5a6a','#8ae0e0','#f0ffff','#ffffff']],['spark','번개 정령',['#3a3a10','#f0e040','#ffffe0','#ffffff']],['mist','구름 정령',['#5a6a7a','#d8e4f0','#ffffff','#ffffff']]]},
  mech:{a:[['rat','톱니 쥐',['#2a2a30','#6a6a76','#b0b0bc','#ff6a6a']],['beetle','쇠 딱정벌레',['#1a1a20','#4a5460','#a0aab8','#ffd23a']],['crow','쇠 까마귀',['#14141a','#3a3a46','#8a8a9a','#ffd23a']],['cat','기름때 고양이',['#2a2420','#6a5a4a','#c8b8a0','#8af08a']]],
    s:[['spark','번개 정령',['#3a3a10','#f0e040','#ffffe0','#ffffff']],['fire','화로 정령',['#5a1a04','#ff7a2a','#ffe0a0','#ffffff']],['earth','쇳돌 정령',['#202024','#5a5a66','#b0b0bc','#ffd23a']]]},
  shadow:{a:[['crow','그늘 까마귀',['#0a0a10','#1e1e2a','#4a4a62','#c8a0ff']],['owl','밤 올빼미',['#14141e','#3a3a52','#8a8aa8','#ffe06a']],['wolf','그림자 늑대',['#0a0a12','#22222e','#4a4a5e','#c8a0ff']],['rat','그늘 쥐',['#121218','#2e2e3a','#5a5a6a','#ff8a8a']],['snake','검은 뱀',['#0a0a0e','#1e1e26','#4a4a56','#c8a0ff']]],
    s:[['shadow','그늘 정령',['#0a0814','#2a2040','#6a5a8a','#ffe6b0']],['light','반딧빛 정령',['#3a4a10','#d8f070','#f8ffd0','#ffffff']],['mist','밤안개 정령',['#2a2a3a','#6a6a82','#b0b0c8','#ffffff']]]},
  desert:{a:[['snake','모래 뱀',['#4a3410','#c8a050','#f8e0a0','#1a1a1a']],['lizard','모래 도마뱀',['#4a3a1a','#b8964a','#f0dca0','#ffffff']],['crow','사막 까마귀',['#1a1612','#3a322a','#8a7a64','#ffd23a']],['beetle','별가루 딱정벌레',['#1a1a3a','#3a4a8a','#a8b8ff','#fff4c0']]],
    s:[['salt','소금 정령',['#6a6a6a','#e0dcd4','#ffffff','#8ad0ff']],['fire','열기 정령',['#6a2a04','#ff8a2a','#ffe8a0','#ffffff']],['light','별빛 정령',['#2a2a5a','#a8b8ff','#ffffff','#fff4c0']]]},
  town:{a:[['rat','골목 쥐',['#2a2420','#6a5a4a','#b0a08a','#ff8a8a']],['crow','처마 까마귀',['#121216','#2a2a32','#6a6a7a','#ffd23a']],['cat','길고양이',['#2a1a10','#c07a3a','#ffe0b0','#8af08a']],['gull','지붕 갈매기',['#3a3a40','#e8e8ec','#ffffff','#ffb030']]],
    s:[['water','잉크물 정령',['#0a0a2a','#2a3a8a','#a8b8ff','#ffffff']],['light','등불 정령',['#6a3a04','#ffc040','#fff8d0','#ffffff']],['wind','종이바람 정령',['#5a5040','#efe6d0','#ffffff','#8a7a6a']]]}};
function bzSetFor(id,theme,name){const s=(id+' '+theme+' '+name).toLowerCase();
  if(/ice|eira|snow|frost|눈|얼음|서리|빙|north|innersea|거울/.test(s))return 'ice';
  if(/fire|lava|kiln|burn|ash|불|재|용암|가마|잿/.test(s))return 'fire';
  if(/sea|port|bay|irene|deep|trench|해구|산호|포구|바다|만|해안|물등|whale|tide|stillsea/.test(s))return 'water';
  if(/sky|chain|cloud|cliff|ern|bridge|구름|사슬|다리|곶|바람|kron|안개/.test(s))return 'wind';
  if(/semtl|cog|gear|as_|tower|pend|톱니|공장|역탑|추의/.test(s))return 'mech';
  if(/shade|nox|void|underside|night|nx_|그늘|공허|녹스|밤|무대|객석|분장/.test(s))return 'shadow';
  if(/salt|haran|desert|first|origin|사막|소금|별|처음/.test(s))return 'desert';
  if(/alley|kd_|ledger|archive|ink|canal|stack|hr_lane|장부|골목|서고|잉크|등/.test(s))return 'town';
  if(/forest|bela|moss|reed|tiel|garden|soltar|mush|숲|갈대|이끼|버섯|정원|온실/.test(s))return 'forest';
  return 'field';}
function bzHash(s){let h=7;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h;}
/* 이름·레벨이 같은 무리가 다른 사냥터에도 있으면 먼저 들어간 곳의 재료를 떨어뜨리던 문제 → 드롭이 다르면 따로 정의한다 */
function mobIdFor(id,ref){const key=d=>(d.drops||[]).map(r=>r[0]).sort().join();while(MOBS[id]&&ref&&key(MOBS[id])!==key(ref))id+='_b';return id;}
/* 몹 정의: 레벨 기준 몹(ref)의 수치를 따르고 갈래 크기·속도·체력 배율을 입힌다 */
function bzDef(fam,name,pal,lv,ref,tag){const F=BZ_FAM[fam],id=mobIdFor('bz_'+fam+'_'+bzHash(name)%997+'_'+lv,ref);if(MOBS[id])return id;
  const r=ref||{hp:40+3.4*lv*lv,atk:5+4.75*lv,xp:10+.85*lv*lv,coin:[7*lv,10.5*lv],drops:[]};
  defMob(id,{name,lv,hp:Math.round(r.hp*F.hp),atk:Math.round(r.atk*(F.k==='s'?1.05:1)),xp:Math.round(r.xp*F.hp),coin:(r.coin||[0,0]).slice(),vk:'norm',s:1,bw:F.bw,bh:F.bh,spd:F.spd,fly:!!F.fly,charge:F.charge,drops:(r.drops||[]).slice(),
    mak:r.mak?Math.round(r.mak*.6):undefined});
  Object.assign(MOBS[id],{bz:fam,bzPal:pal,bzTag:tag||''});return id;}
/* ── 그리기 ── */
function bzR(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)));}
function bzE(x,y,rx,ry,c,rot){g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(.5,rx),Math.max(.5,ry),rot||0,0,6.283);g.fill();}
function bzP(pts,c){g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();}
function bzL(pts,c,w){g.strokeStyle=c;g.lineWidth=w||1;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();}
function bzLegs(xs,y,len,c,t,mv,w){xs.forEach((x,i)=>{const sw=mv?Math.sin(t*12+i*Math.PI)*2.2:0;bzL([[x,y],[x+sw,y+len]],c,w||2);});}
const BZ_DRAW={
  fox(w,h,t,[d,m,l,a],mv){const y=-h*.55;bzLegs([-w*.3,-w*.15,w*.18,w*.32],y+2,h*.42,d,t,mv);bzE(0,y,w*.34,h*.24,m);
    bzP([[-w*.32,y-2],[-w*.72,y-h*.35+Math.sin(t*4)*2],[-w*.6,y+3]],m);bzR(-w*.7,y-h*.36+Math.sin(t*4)*2,4,3,a);
    bzE(w*.34,y-h*.2,h*.22,h*.18,m);bzP([[w*.3,y-h*.32],[w*.33,y-h*.56],[w*.42,y-h*.34]],m);bzP([[w*.4,y-h*.32],[w*.48,y-h*.54],[w*.52,y-h*.3]],m);
    bzP([[w*.45,y-h*.24],[w*.62,y-h*.12],[w*.45,y-h*.08]],l);bzR(w*.62,y-h*.14,2,2,d);bzR(w*.38,y-h*.26,2,2,d);bzE(-w*.05,y+h*.06,w*.2,h*.1,l);},
  boar(w,h,t,[d,m,l,a],mv){const y=-h*.55;bzLegs([-w*.28,-w*.12,w*.14,w*.28],y+h*.1,h*.36,d,t,mv,3);bzE(0,y,w*.4,h*.32,m);
    for(let i=0;i<5;i++)bzP([[-w*.25+i*w*.1,y-h*.28],[-w*.2+i*w*.1,y-h*.46],[-w*.15+i*w*.1,y-h*.28]],d);
    bzE(w*.36,y+h*.02,h*.26,h*.22,m);bzE(w*.52,y+h*.08,h*.12,h*.1,l);bzR(w*.55,y+h*.04,1,2,d);bzR(w*.5,y+h*.06,1,2,d);
    bzL([[w*.44,y+h*.16],[w*.56,y-h*.02]],a,2);bzR(w*.36,y-h*.1,2,2,d);bzR(-w*.42,y-h*.05,3,2,d);},
  goat(w,h,t,[d,m,l,a],mv){const y=-h*.5;bzLegs([-w*.28,-w*.14,w*.12,w*.26],y+h*.1,h*.4,d,t,mv);bzE(0,y,w*.36,h*.24,l);bzE(0,y+h*.06,w*.3,h*.16,m);
    bzE(w*.34,y-h*.24,h*.16,h*.14,l);bzR(w*.4,y-h*.12,3,h*.14,m);bzL([[w*.28,y-h*.34],[w*.18,y-h*.58],[w*.3,y-h*.66]],a,2);bzL([[w*.36,y-h*.34],[w*.3,y-h*.6],[w*.42,y-h*.64]],a,2);bzR(w*.38,y-h*.28,2,2,d);},
  deer(w,h,t,[d,m,l,a],mv){const y=-h*.48;bzLegs([-w*.26,-w*.14,w*.12,w*.24],y+h*.08,h*.42,d,t,mv,1.6);bzE(0,y,w*.32,h*.16,m);for(let i=0;i<4;i++)bzR(-w*.18+i*w*.1,y-h*.06+(i%2),2,2,l);
    bzL([[w*.24,y-h*.04],[w*.34,y-h*.3]],m,4);bzE(w*.4,y-h*.32,h*.1,h*.08,m);bzR(w*.47,y-h*.33,2,2,d);
    bzL([[w*.36,y-h*.4],[w*.3,y-h*.62],[w*.22,y-h*.7]],a,1.5);bzL([[w*.31,y-h*.56],[w*.38,y-h*.7]],a,1.5);bzL([[w*.42,y-h*.4],[w*.48,y-h*.64]],a,1.5);bzR(-w*.34,y-h*.08,3,3,l);},
  frog(w,h,t,[d,m,l,a],mv){const hop=mv?Math.abs(Math.sin(t*6))*h*.4:0,y=-h*.5-hop;bzE(-w*.2,y+h*.3,w*.22,h*.18,d);bzE(0,y,w*.4,h*.42,m);bzE(w*.05,y+h*.18,w*.28,h*.2,l);
    bzE(w*.12,y-h*.42,h*.2,h*.2,m);bzE(w*.32,y-h*.38,h*.2,h*.2,m);bzE(w*.12,y-h*.44,h*.12,h*.12,a);bzE(w*.32,y-h*.4,h*.12,h*.12,a);bzR(w*.12,y-h*.46,1.5,2,d);bzR(w*.32,y-h*.42,1.5,2,d);bzL([[w*.1,y-h*.05],[w*.38,y-h*.1]],d,1);},
  owl(w,h,t,[d,m,l,a],mv){const y=-h*.55,f=Math.sin(t*12);bzP([[-w*.2,y-h*.05],[-w*.62,y-h*.25*f],[-w*.32,y+h*.25]],d);bzP([[w*.2,y-h*.05],[w*.62,y-h*.25*f],[w*.32,y+h*.25]],d);
    bzE(0,y,w*.3,h*.42,m);bzE(0,y+h*.12,w*.2,h*.24,l);bzE(-w*.12,y-h*.18,w*.12,w*.12,l);bzE(w*.12,y-h*.18,w*.12,w*.12,l);bzE(-w*.12,y-h*.18,w*.06,w*.06,a);bzE(w*.12,y-h*.18,w*.06,w*.06,a);
    bzR(-w*.13,y-h*.2,1.5,2,d);bzR(w*.11,y-h*.2,1.5,2,d);bzP([[-1.5,y-h*.08],[1.5,y-h*.08],[0,y-h*.0]],a);bzP([[-w*.22,y-h*.36],[-w*.16,y-h*.52],[-w*.08,y-h*.36]],m);bzP([[w*.22,y-h*.36],[w*.16,y-h*.52],[w*.08,y-h*.36]],m);},
  turtle(w,h,t,[d,m,l,a],mv){const y=-h*.45;bzLegs([-w*.28,w*.22],y+h*.1,h*.35,d,t,mv,4);bzE(w*.42,y+h*.05,h*.2,h*.18,l);bzR(w*.5,y,2,2,d);
    g.fillStyle=m;g.beginPath();g.ellipse(0,y,w*.38,h*.5,0,Math.PI,0);g.fill();bzR(-w*.38,y,w*.76,h*.12,d);
    for(let i=0;i<3;i++)bzE(-w*.2+i*w*.2,y-h*.22,w*.08,h*.14,l);bzL([[-w*.3,y-h*.1],[w*.3,y-h*.1]],a,1);},
  gull(w,h,t,[d,m,l,a],mv){const y=-h*.7,f=Math.sin(t*10);bzP([[-w*.05,y],[-w*.6,y-h*.6*f],[-w*.3,y+h*.1]],l);bzP([[w*.05,y],[w*.5,y-h*.55*f],[w*.25,y+h*.1]],m);
    bzR(-w*.6,y-h*.6*f-1,4,2,d);bzE(0,y+h*.1,w*.26,h*.28,l);bzE(w*.24,y-h*.05,h*.22,h*.2,l);bzP([[w*.34,y-h*.04],[w*.52,y+h*.02],[w*.34,y+h*.06]],a);bzR(w*.27,y-h*.12,1.5,1.5,d);bzP([[-w*.26,y+h*.05],[-w*.42,y-h*.05],[-w*.42,y+h*.25]],m);},
  wolf(w,h,t,[d,m,l,a],mv){const y=-h*.58;bzLegs([-w*.3,-w*.16,w*.14,w*.28],y+2,h*.45,d,t,mv,2.4);bzE(0,y,w*.36,h*.26,m);bzE(-w*.05,y-h*.06,w*.24,h*.24,l);
    bzP([[-w*.34,y-h*.05],[-w*.62,y+h*.2+Math.sin(t*5)*2],[-w*.34,y+h*.12]],m);bzE(w*.36,y-h*.16,h*.22,h*.2,m);bzP([[w*.44,y-h*.2],[w*.66,y-h*.08],[w*.46,y+h*.02]],m);
    bzP([[w*.3,y-h*.32],[w*.32,y-h*.58],[w*.4,y-h*.34]],m);bzP([[w*.38,y-h*.32],[w*.44,y-h*.56],[w*.48,y-h*.3]],m);bzR(w*.4,y-h*.22,2.5,2,a);bzR(w*.64,y-h*.1,2,2,d);},
  bear(w,h,t,[d,m,l,a],mv){const y=-h*.55;bzLegs([-w*.26,-w*.1,w*.12,w*.26],y+h*.1,h*.36,m,t,mv,5);bzE(0,y,w*.42,h*.36,m);bzE(-w*.05,y-h*.12,w*.3,h*.22,l);
    bzE(w*.36,y-h*.18,h*.26,h*.24,m);bzE(w*.26,y-h*.4,h*.08,h*.08,m);bzE(w*.44,y-h*.4,h*.08,h*.08,m);bzE(w*.5,y-h*.12,h*.12,h*.1,l);bzR(w*.56,y-h*.16,2.5,2,a);bzR(w*.38,y-h*.24,2,2,a);},
  lizard(w,h,t,[d,m,l,a],mv){const y=-h*.5;const s=mv?Math.sin(t*12):0;bzL([[-w*.2,y],[-w*.45,y+s*2],[-w*.62,y-1-s*2]],m,3);
    bzE(0,y,w*.26,h*.4,m);for(let i=0;i<4;i++)bzR(-w*.18+i*w*.1,y-h*.42,2,2,a);bzE(w*.3,y,w*.14,h*.32,m);bzR(w*.36,y-h*.15,2,2,d);
    [[-w*.15,1],[w*.12,-1]].forEach(([x,k])=>{bzL([[x,y+h*.2],[x+k*s*2-2,y+h*.5]],d,2);bzL([[x,y+h*.2],[x-k*s*2+2,y+h*.5]],d,2);});bzE(0,y+h*.1,w*.2,h*.18,l);},
  crow(w,h,t,[d,m,l,a],mv){const y=-h*.65,f=Math.sin(t*11);bzP([[-w*.05,y],[-w*.55,y-h*.7*f],[-w*.25,y+h*.2]],m);bzP([[w*.05,y],[w*.45,y-h*.6*f],[w*.2,y+h*.2]],d);
    bzE(0,y+h*.1,w*.22,h*.3,d);bzE(w*.22,y-h*.08,h*.24,h*.22,d);bzP([[w*.32,y-h*.12],[w*.5,y-h*.02],[w*.32,y+h*.02]],l);bzR(w*.26,y-h*.16,2,2,a);bzP([[-w*.2,y+h*.15],[-w*.42,y+h*.05],[-w*.4,y+h*.35]],d);},
  snake(w,h,t,[d,m,l,a],mv){const y=-h*.5;g.strokeStyle=m;g.lineWidth=h*.55;g.lineCap='round';g.beginPath();for(let i=0;i<=12;i++){const x=-w*.5+i*w*.07,yy=y+Math.sin(i*.9-(mv?t*8:t*2))*h*.3;i?g.lineTo(x,yy):g.moveTo(x,yy);}g.stroke();
    g.strokeStyle=l;g.lineWidth=1;g.stroke();g.lineCap='butt';const hy=y+Math.sin(12*.9-(mv?t*8:t*2))*h*.3;bzE(w*.36,hy-h*.2,h*.5,h*.4,m);bzR(w*.4,hy-h*.4,2,2,a);
    if(Math.sin(t*3)>.4)bzL([[w*.52,hy-h*.15],[w*.62,hy-h*.1],[w*.66,hy-h*.2]],'#e0304a',1);},
  rat(w,h,t,[d,m,l,a],mv){const y=-h*.45;bzLegs([-w*.15,w*.12],y+h*.2,h*.28,d,t,mv,1.5);bzL([[-w*.25,y],[-w*.5,y-h*.2],[-w*.66,y+h*.1+Math.sin(t*6)*2]],a,1);
    bzE(0,y,w*.3,h*.38,m);bzP([[w*.2,y-h*.25],[w*.55,y+h*.05],[w*.2,y+h*.25]],m);bzE(w*.18,y-h*.36,h*.18,h*.18,l);bzR(w*.32,y-h*.14,2,2,d);bzR(w*.53,y,2,2,a);},
  cat(w,h,t,[d,m,l,a],mv){const y=-h*.55;bzLegs([-w*.26,-w*.12,w*.12,w*.24],y+2,h*.42,m,t,mv,2);bzE(0,y,w*.32,h*.24,m);for(let i=0;i<3;i++)bzR(-w*.18+i*w*.12,y-h*.2,2,h*.3,d);
    bzL([[-w*.3,y],[-w*.48,y-h*.3],[-w*.4,y-h*.62+Math.sin(t*3)*2]],m,2.5);bzE(w*.32,y-h*.22,h*.24,h*.22,m);bzP([[w*.2,y-h*.34],[w*.24,y-h*.62],[w*.34,y-h*.38]],m);bzP([[w*.36,y-h*.38],[w*.44,y-h*.62],[w*.48,y-h*.32]],m);
    bzR(w*.28,y-h*.26,2,2,a);bzR(w*.4,y-h*.26,2,2,a);bzR(w*.34,y-h*.16,1.5,1,l);},
  seal(w,h,t,[d,m,l,a],mv){const y=-h*.45,b=mv?Math.sin(t*6)*1.5:0;g.fillStyle=m;g.beginPath();g.moveTo(-w*.5,y+h*.4);g.quadraticCurveTo(-w*.4,y-h*.3+b,w*.1,y-h*.4+b);g.quadraticCurveTo(w*.4,y-h*.45,w*.42,y-h*.1);g.quadraticCurveTo(w*.3,y+h*.45,-w*.5,y+h*.45);g.fill();
    bzE(-w*.1,y+h*.25,w*.3,h*.15,l);bzP([[-w*.45,y+h*.35],[-w*.62,y+h*.1],[-w*.62,y+h*.5]],d);bzE(w*.05,y+h*.42,w*.1,h*.08,d,-.5);bzR(w*.3,y-h*.25,2,2,a);bzR(w*.4,y-h*.12,2,1,a);},
  beetle(w,h,t,[d,m,l,a],mv){const y=-h*.5;bzLegs([-w*.25,-w*.05,w*.15],y+h*.15,h*.38,d,t,mv,1.5);bzE(0,y,w*.4,h*.44,m);bzL([[0,y-h*.44],[0,y+h*.44]],d,1);
    bzE(-w*.15,y-h*.15,w*.1,h*.12,l);bzE(w*.4,y,h*.22,h*.22,d);bzL([[w*.5,y-h*.1],[w*.66,y-h*.4]],d,1.5);bzR(w*.46,y-h*.08,2,2,a);},
  jelly(w,h,t,[d,m,l,a]){const y=-h*.6+Math.sin(t*3)*2,p=1+Math.sin(t*4)*.12;g.globalAlpha*=.9;g.fillStyle=m;g.beginPath();g.ellipse(0,y,w*.42*p,h*.32/p,0,Math.PI,0);g.fill();bzE(0,y-h*.1,w*.2,h*.12,l);
    for(let i=0;i<5;i++){const x=-w*.3+i*w*.15;bzL([[x,y],[x+Math.sin(t*4+i)*3,y+h*.3],[x-Math.sin(t*4+i)*2,y+h*.6]],i%2?a:m,1.2);}},
  /* ── 정령: 빛을 머금은 핵 + 원소의 몸 ── */
  water(w,h,t,[d,m,l,a]){const y=-h*.5;g.globalAlpha*=.92;g.fillStyle=m;g.beginPath();g.moveTo(0,y-h*.5);for(let i=0;i<=16;i++){const k=i/16,an=Math.PI*.5+k*Math.PI*2,r=w*.42*(1+Math.sin(t*4+k*12)*.08);g.lineTo(Math.cos(an)*r*(k<.5?1:1),y+Math.sin(an)*h*.42+(k>.4&&k<.6?0:0));}g.fill();
    bzP([[-w*.42,y+h*.2],[-w*.2,y+h*.5],[w*.2,y+h*.5],[w*.42,y+h*.2]],m);for(let i=0;i<3;i++){const k=((t*.7+i/3)%1);bzL([[-w*.3+i*w*.2,y+h*.5-k*h*.8],[-w*.3+i*w*.2+2,y+h*.5-k*h*.8-3]],l,1);}
    bzE(0,y-h*.05,w*.14,h*.14,l);bzE(-w*.14,y-h*.15,2,2.5,d);bzE(w*.1,y-h*.15,2,2.5,d);bzE(-w*.22,y-h*.3,w*.08,h*.06,'rgba(255,255,255,0.8)');},
  fire(w,h,t,[d,m,l,a]){const y=-h*.4;for(let i=0;i<3;i++){const s=1-i*.28,c=[d,m,l][i];g.fillStyle=c;g.beginPath();g.moveTo(-w*.42*s,y+h*.35);
      for(let j=0;j<=6;j++){const x=-w*.42*s+j*w*.14*s,top=y-h*.55*s-(j%2?0:h*.18*s)*(1+Math.sin(t*14+j+i)*.4);g.lineTo(x,j===0||j===6?y:top);}g.lineTo(w*.42*s,y+h*.35);g.quadraticCurveTo(0,y+h*.55,-w*.42*s,y+h*.35);g.fill();}
    bzR(-w*.14,y-h*.08,2.5,3,d);bzR(w*.08,y-h*.08,2.5,3,d);for(let i=0;i<3;i++){const k=(t*1.3+i*.33)%1;bzR(Math.sin(i*2.3+t)*w*.3,y-h*.6-k*h*.5,1.5,1.5,a);}},
  wind(w,h,t,[d,m,l,a]){const y=-h*.55;g.lineCap='round';for(let i=0;i<4;i++){const r=w*(.15+i*.1),an=t*(5-i)+i;g.strokeStyle=i%2?l:m;g.lineWidth=2.2-i*.3;g.beginPath();g.arc(0,y,r,an,an+4.2);g.stroke();}
    g.lineCap='butt';bzE(0,y,w*.13,w*.13,l);bzR(-3,y-1,2,2,d);bzR(1,y-1,2,2,d);for(let i=0;i<3;i++)bzR(-w*.5-((t*30+i*9)%14),y-h*.2+i*h*.2,5,1,'rgba(255,255,255,0.7)');},
  earth(w,h,t,[d,m,l,a],mv){const y=-h*.5,b=mv?Math.sin(t*8)*1:0;bzP([[-w*.46,0],[-w*.4,y-h*.1+b],[-w*.12,y-h*.45+b],[w*.2,y-h*.42+b],[w*.44,y-h*.05+b],[w*.46,0]],m);
    bzP([[-w*.46,0],[-w*.3,y+h*.1],[w*.3,y+h*.15],[w*.46,0]],d);bzP([[-w*.2,y-h*.3+b],[-w*.05,y-h*.4+b],[0,y-h*.2+b]],l);bzP([[w*.12,y-h*.32+b],[w*.3,y-h*.15+b],[w*.14,y-h*.12+b]],l);
    bzR(-w*.5,y-h*.0,w*.12,h*.25,m);bzR(w*.38,y-h*.0,w*.12,h*.25,m);for(let i=0;i<3;i++)bzR(-w*.25+i*w*.22,y-h*.5+b-2,3,3,a);bzR(-w*.1,y-h*.15+b,3,3,'#ffe080');bzR(w*.08,y-h*.15+b,3,3,'#ffe080');},
  ice(w,h,t,[d,m,l,a]){const y=-h*.5;bzP([[0,y-h*.55],[w*.3,y-h*.1],[w*.22,y+h*.45],[-w*.22,y+h*.45],[-w*.3,y-h*.1]],m);bzP([[0,y-h*.55],[w*.08,y-h*.05],[0,y+h*.45],[-w*.1,y-h*.05]],l);
    for(const s of [-1,1])bzP([[s*w*.26,y-h*.05],[s*w*.52,y-h*.32+Math.sin(t*3)*2],[s*w*.34,y+h*.12]],l);bzR(-w*.12,y-h*.05,2,3,d);bzR(w*.06,y-h*.05,2,3,d);
    for(let i=0;i<4;i++){const an=t*2+i*1.57;bzR(Math.cos(an)*w*.5,y+Math.sin(an)*h*.3,2,2,'#ffffff');}},
  light(w,h,t,[d,m,l,a]){const y=-h*.55,p=1+Math.sin(t*5)*.15;const gr=g.createRadialGradient(0,y,1,0,y,w*.6*p);gr.addColorStop(0,'rgba(255,255,240,0.95)');gr.addColorStop(.4,m);gr.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=gr;g.beginPath();g.arc(0,y,w*.6*p,0,6.283);g.fill();
    for(let i=0;i<8;i++){const an=i/8*6.283+t;bzL([[Math.cos(an)*w*.25,y+Math.sin(an)*w*.25],[Math.cos(an)*w*.45*p,y+Math.sin(an)*w*.45*p]],l,1);}bzE(0,y,w*.18,w*.18,'#ffffff');bzR(-3,y-1,1.5,2,d);bzR(1.5,y-1,1.5,2,d);},
  spark(w,h,t,[d,m,l,a]){const y=-h*.55;const j=()=>(Math.random()-.5)*4;bzP([[-w*.1,y-h*.5],[w*.22,y-h*.5],[w*.02,y-h*.05],[w*.25,y-h*.05],[-w*.18,y+h*.5],[-w*.02,y+h*.02],[-w*.25,y+h*.02]],m);
    bzP([[-w*.02,y-h*.4],[w*.1,y-h*.4],[-w*.02,y-h*.1],[w*.1,y-h*.1],[-w*.1,y+h*.3]],l);for(let i=0;i<3;i++)if(Math.sin(t*20+i*2)>.3)bzL([[0,y],[w*.6*Math.cos(i*2.1+t)+j(),y+h*.4*Math.sin(i*2.1+t)+j()]],l,1);bzR(-2,y-h*.25,2,2,d);bzR(2,y-h*.25,2,2,d);},
  shadow(w,h,t,[d,m,l,a],mv){const y=-h*.5;g.fillStyle=m;g.beginPath();g.moveTo(-w*.4,0);for(let i=0;i<=6;i++)g.lineTo(-w*.4+i*w*.8/6,-(i%2?3:0)-Math.sin(t*6+i)*1.5);g.lineTo(w*.32,y-h*.2);g.quadraticCurveTo(0,y-h*.7,-w*.32,y-h*.2);g.fill();
    bzE(0,y-h*.22,w*.26,h*.22,d);bzE(-w*.1,y-h*.24,2.5,1.5,a);bzE(w*.1,y-h*.24,2.5,1.5,a);for(let i=0;i<3;i++){const k=(t*.6+i/3)%1;bzR(-w*.3+i*w*.3,y-h*.3-k*h*.6,2,2,`rgba(120,100,160,${1-k})`);}},
  salt(w,h,t,[d,m,l,a]){const y=-h*.5;for(const [x,yy,s] of [[-w*.25,0,.7],[w*.22,0,.65],[0,0,1]]){bzP([[x-w*.18*s,yy],[x-w*.14*s,yy-h*.6*s],[x,yy-h*.95*s],[x+w*.14*s,yy-h*.6*s],[x+w*.18*s,yy]],x?m:l);}
    bzL([[-w*.05,y-h*.1],[w*.05,y+h*.3]],d,1);bzR(-4,y-h*.1,2,2,d);bzR(2,y-h*.1,2,2,d);bzR(-1,y-h*.42,2,2,a);if(Math.sin(t*4)>.6)bzR(w*.1,y-h*.45,1,1,'#ffffff');},
  wood(w,h,t,[d,m,l,a],mv){const y=-h*.5,sw=Math.sin(t*2)*2;bzP([[-w*.2,0],[-w*.16,y-h*.2],[w*.16,y-h*.2],[w*.2,0]],d);bzL([[-w*.2,0],[-w*.36,4]],d,2);bzL([[w*.2,0],[w*.36,4]],d,2);
    for(const [x,yy,r] of [[-w*.22,y-h*.32,.28],[w*.22,y-h*.3,.26],[sw,y-h*.5,.32]])bzE(x,yy,w*r,h*.18,m);bzE(sw-w*.1,y-h*.55,w*.1,h*.06,l);bzR(-4,y,2,2,a);bzR(2,y,2,2,a);
    for(let i=0;i<2;i++){const k=(t*.5+i*.5)%1;bzE(-w*.3+i*w*.6+Math.sin(t+i)*3,y-h*.2+k*h*.6,2,1,l,.6);}},
  mist(w,h,t,[d,m,l,a]){const y=-h*.55;g.globalAlpha*=.8;for(let i=0;i<5;i++){const x=Math.cos(t*1.2+i*1.3)*w*.25,yy=y+Math.sin(t*1.5+i)*h*.15;bzE(x,yy,w*.25,h*.22,i%2?m:l);}
    bzE(-w*.1,y-h*.05,2,2.5,d);bzE(w*.1,y-h*.05,2,2.5,d);bzE(0,y+h*.1,3,1.5,d);}};
{const _dm=drawMob;drawMob=function(e,cam){const F=e.d&&e.d.bz;if(!F||!BZ_DRAW[F])return _dm(e,cam);
  let a=1;if(e.gone)a=Math.max(0,e.dis/0.6);if(e.spawnFx>0)a=1-e.spawnFx/0.5;if(a<=0)return;
  const tele=e.state==='tele'||e.state==='teleC'||e.state==='teleS'||e.state==='teleP';
  const cx=e.x+e.w/2-cam.x+(tele?Math.sin(S.time*60):0),by=e.y+e.h-cam.y+1,mv=Math.abs(e.vx)>5,t=S.time+(e.breath||0);
  g.save();g.globalAlpha=a;bzR(e.x-cam.x,e.y+e.h-cam.y,e.w,2,'rgba(0,0,0,0.22)');g.translate(Math.round(cx),Math.round(by));if(e.face<0)g.scale(-1,1);
  let pal=e.d.bzPal;if(e.flash>0)pal=['#ffffff','#ffffff','#ffffff','#ffffff'];else if(tele)pal=[pal[0],'#e0503a',pal[2],pal[3]];
  if(e.state==='bound')g.globalAlpha=a*.8;
  BZ_DRAW[F](e.w,e.h,t,pal,mv);g.restore();};}
/* ── 1탄: Lv70~200 사냥터에 동물·정령 무리 더하기 ── */
const BZ_LV=[70,200];
function bzMapLv(m){let a=999,b=0;for(const s of m.spawns||[]){const d=MOBS[s.mob];if(d&&d.lv&&!d.bz){a=Math.min(a,d.lv);b=Math.max(b,d.lv);}}return a<999?[a,b]:null;}
function bzStory(id){return /^(p\dc\d|c\d|g\dc\d|g2c|g3c|egg_|raid_|aw_|tut)/.test(id);}
function bzPopulate(id){const m=MAPS[id];if(!m||m.bzDone||bzStory(id)||m.tower)return;/* 탑·던전 층은 비워야 문이 열리고 마지막 자리가 「짙은」 몹이라 더하지 않는다 */m.bzDone=true;const sp=m.spawns||[];if(sp.length<6)return;
  const lv=bzMapLv(m);if(!lv)return;const mid=Math.round((lv[0]+lv[1])/2);if(mid<BZ_LV[0]||mid>BZ_LV[1])return;
  const set=BZ_SETS[bzSetFor(id,m.theme||'',m.name||'')],h=bzHash(id);
  const refOf=L=>{let best=null,bd=1e9;for(const s of sp){const d=MOBS[s.mob];if(!d||d.bz||d.boss||/boss|elite/.test(s.mob))continue;const dd=Math.abs(d.lv-L);if(dd<bd){bd=dd;best=d;}}return best;};
  const picks=[set.a[h%set.a.length],set.s[(h>>>4)%set.s.length]];if(sp.length>=16){picks.push(set.a[(h>>>8)%set.a.length]===picks[0]?set.a[(h+1)%set.a.length]:set.a[(h>>>8)%set.a.length]);picks.push(set.s[((h>>>12)+1)%set.s.length]===picks[1]?set.s[((h>>>12)+2)%set.s.length]:set.s[((h>>>12)+1)%set.s.length]);}
  const n=Math.max(4,Math.round(sp.length*.4)),base=sp.slice();
  for(let i=0;i<n;i++){const src=base[(i*7+h)%base.length],[fam,name,pal]=picks[i%picks.length],L=Math.min(BZ_LV[1],Math.max(BZ_LV[0],i%2?lv[1]:Math.max(lv[0],mid)));const r=refOf(L);
    const mob=bzDef(fam,name,pal,L,r?{hp:r.hp*(L/Math.max(1,r.lv))**2,atk:r.atk*(L/Math.max(1,r.lv)),xp:r.xp*(L/Math.max(1,r.lv))**2,coin:r.coin,drops:r.drops,mak:r.mak}:null);
    const e=Object.assign({},src,{mob,c:src.c+((i%3)-1)*2,timer:0});sp.push(e);}}
{const _lm=loadMap;loadMap=function(id,from){if(MAPS[id]&&!MAPS[id].bzDone)bzPopulate(id);return _lm(id,from);};}
