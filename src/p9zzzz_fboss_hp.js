/* 사냥맵 맨 끝 필드 보스 체력 조정 (2026-12-11 사용자 요청: 「필드보스 잡기가 너무 힘듦 · 5분쯤」)
   사냥터 F10~F25 주인, 사냥 구역 hb60~hb240 셋째 맵 우두머리만 체력을 낮춘다. 일반 몹·정예·이야기 보스·던전·레이드는 그대로.
   배율은 tools/mboss-ttk.cjs --real(그 레벨 SP · 가동 70% · 청구/갚기) 기준 세온·브란 평균 약 5분이 되게 맞췄다. 원래 체력은 d.fbHp0. */
const FBOSS_HP_MUL={f14boss:0.419,f16boss:0.581,f18boss:0.718,f20boss:0.703,f22boss:0.495,f24boss:0.615,f25boss:0.542,hb90_boss:0.782,hb100_boss:0.739,hb110_boss:0.743,hb120_boss:0.778,hb130_boss:0.706,hb140_boss:0.676,hb150_boss:0.666,hb160_boss:0.658,hb170_boss:0.673,hb180_boss:0.687,hb190_boss:0.644,hb200_boss:0.644,hb210_boss:0.632,hb220_boss:0.613,hb230_boss:0.589,hb240_boss:0.532};
for(const [id,k] of Object.entries(FBOSS_HP_MUL)){const d=MOBS[id];if(!d||d.fbHp0)continue;d.fbHp0=d.hp;d.fbHpMul=k;d.hp=Math.max(1,Math.round(d.hp*k));}
for(const e of enemies){const d=e.d;if(d&&d.fbHpMul&&e.hpMax>d.hp){const r=e.hp/e.hpMax;e.hpMax=d.hp;e.hp=Math.round(d.hp*r);}}
