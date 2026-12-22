/* ===== 장비·소모품 확장 (Phase 2: 강화 재료만. 고레벨 장비는 이후 Phase) ===== */
Object.assign(ITEMS,{
  whet:{name:'새김 숫돌',type:'etc',icon:'crystal',color:['#e8eef4','#9aa8b8','#4a5868'],sell:20,desc:'빛 새김의 기본 재료. 고르게 갈린 돌'},
  bond:{name:'보증서',type:'etc',icon:'crystal',color:['#fff6dc','#e8c870','#8a6a20'],sell:200,desc:'+6 이상 새김에서 하락을 한 번 막는다. 보증인의 이름이 적힌 종이'},
  glow:{name:'새김 촉진제',type:'etc',icon:'crystal',color:['#fff0f0','#ffa0a0','#a84040'],sell:150,desc:'새김 성공률 +10%p (최대 95%)'}});
/* 아이템 그림은 기존 아이콘 렌더러를 그대로 쓴다 */
/* 고레벨 장비 T15~T34 (기획서 4.8) — 세트 이름·색은 기획서 표 */
const GEAR_SETS={"15": ["서리 협곡", ["#e0f0ff", "#7a9ab8", "#22364a"]], "16": ["아래불", ["#ffc890", "#c8642a", "#4a1e0a"]], "17": ["뼈배", ["#f0e8d8", "#a89a80", "#3e362a"]], "18": ["씨앗 들판", ["#d8f0a8", "#7a9a4a", "#283a18"]], "19": ["뒷면 장부", ["#e8e8f0", "#5a5a6a", "#121218"]], "20": ["태엽", ["#e0e0e8", "#8a8a96", "#2e2e36"]], "21": ["잿빛 매듭", ["#d8d0c8", "#7a7068", "#2a2420"]], "22": ["빈 요람", ["#f0e0f0", "#a07aa0", "#3a2440"]], "23": ["공허 항로", ["#c8d0e8", "#4a5478", "#10142a"]], "24": ["끊어진 사슬", ["#d8e0ec", "#6a7a8e", "#1e2836"]], "25": ["불 꺼진 서고", ["#f0d8b0", "#8a6a3a", "#2a1a0a"]], "26": ["대장부", ["#e8dcc0", "#9a8a60", "#3a301a"]], "27": ["해구", ["#a8e0f0", "#2a7a9a", "#0a2a3a"]], "28": ["기억 갈대", ["#f0c8a0", "#b8703a", "#4a2410"]], "29": ["봉인 서고", ["#f4ecd8", "#a8946a", "#3a2e1a"]], "30": ["처음의 섬", ["#fff0c0", "#e0a840", "#6a4010"]], "31": ["멈춘 볕", ["#fff8e0", "#f0c060", "#8a5a10"]], "32": ["빛의 기둥", ["#ffffff", "#ffe090", "#b07a20"]], "33": ["돌아가는 장부", ["#f8f0e0", "#c8a870", "#5a4020"]], "34": ["제때의 해", ["#fff4d8", "#ffb070", "#a04a10"]]};
const GHI={};for(const t in GEAR_SETS){const [nm,col]=GEAR_SETS[t],T=+t,lv=55+(T-15)*10;GHI[T]=gearSet(T,lv,[nm+' 갈고리',nm+' 사슬',nm+' 두건',nm+' 외투',nm+' 장화',nm+' 반지'],col);
  for(const k of ['hook','chain','hat','coat','boots','ring']){const id=k+'t'+T,it=ITEMS[id];it.price=Math.round(20*Math.pow(it.reqLv,2.2)/100)*100*(k==='hook'||k==='chain'?1.5:1);}
  /* 변형: 무기·반지마다 빛남(skdmg)·짙음(critx)·셈(awlv) */
  for(const k of ['hook','chain','ring'])[['v1','빛나는 ',{skdmg:4+Math.floor(T/5)}],['v2','짙은 ',{critx:3+Math.floor(T/5)}],['v3','셈 새긴 ',{awlv:1}]].forEach(([v,pre,add])=>{const b=ITEMS[k+'t'+T];ITEMS[k+'t'+T+v]=Object.assign({},b,{name:pre+b.name,stats:Object.assign({},b.stats,add),price:Math.round(b.price*1.1)});});}
Object.assign(ITEMS,{
  hp4:{name:'고래기름 약',type:'use',icon:'potion',color:['#fff0d0','#e0a050','#7a4a10'],heal:{hp:2500},price:1200,desc:'HP 2,500 회복'},
  hp5:{name:'요람섬 꿀',type:'use',icon:'potion',color:['#fff8c0','#f0c040','#8a6010'],heal:{hp:6000},price:3200,desc:'HP 6,000 회복'},
  hp6:{name:'처음의 이슬',type:'use',icon:'potion',color:['#ffffff','#c8e8ff','#4a7aa8'],heal:{hp:14000},price:8000,desc:'HP 14,000 회복'},
  mp4:{name:'등대 기름',type:'use',icon:'potion',color:['#fffbe0','#ffd860','#a87a10'],heal:{L:100},price:900,desc:'광 100 (빚을 먼저 갚음)'},
  ret1:{name:'귀환 쪽지',type:'use',icon:'potion',color:['#f4f0e8','#c8b48a','#6a5a3a'],heal:{},price:400,desc:'사냥터에서는 들어온 곳으로, 엔딩 뒤에는 루센 마을로 돌아간다'},
  blank:{name:'백지 장부',type:'use',icon:'potion',color:['#ffffff','#e8e8e8','#8a8a8a'],heal:{},price:0,desc:'스킬 초기화 안내 · '+KT.winSkill+' 창에서 언제든 무료 초기화 (소모하지 않음)'}});
