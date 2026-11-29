/* ===== 장비·소모품 확장 (Phase 2: 강화 재료만. 고레벨 장비는 이후 Phase) ===== */
Object.assign(ITEMS,{
  whet:{name:'새김 숫돌',type:'etc',icon:'crystal',color:['#e8eef4','#9aa8b8','#4a5868'],sell:20,desc:'빛 새김의 기본 재료. 고르게 갈린 돌'},
  bond:{name:'보증서',type:'etc',icon:'crystal',color:['#fff6dc','#e8c870','#8a6a20'],sell:200,desc:'+6 이상 새김에서 하락을 한 번 막는다. 보증인의 이름이 적힌 종이'},
  glow:{name:'새김 촉진제',type:'etc',icon:'crystal',color:['#fff0f0','#ffa0a0','#a84040'],sell:150,desc:'새김 성공률 +10%p (최대 95%)'}});
/* 아이템 그림은 기존 아이콘 렌더러를 그대로 쓴다 */
