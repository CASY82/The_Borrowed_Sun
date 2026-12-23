/* ===== 2탄 · 새벽 4차 · 5차 각성 켜기 — 규칙은 p9zzzzzo_awaken45, 저장만 여기서 잇는다 ===== */
AW45.init(2);
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();o.awb=S.awb||null;return o;};}
/* 1탄 각성 트리 이관(p9l·p9p)이 2탄에도 돌아, 이어하기를 할 때마다 새벽의 각성 스킬이 SP로 되돌아갔다.
   새벽 트리는 처음부터 새 트리라 이관할 것이 없으므로, 이어하면 이관을 마친 것으로 표시한다 */
{const _ct=g2Continue;g2Continue=function(o){const r=_ct(o);if(o&&o.awb)S.awb=o.awb;S.awpv={seon:3,bran:3};return r;};}
