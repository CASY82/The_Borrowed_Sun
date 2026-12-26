/* ===== 2탄 · 새벽 4차 · 5차 각성 켜기 — 규칙은 p9zzzzzo_awaken45, 저장만 여기서 잇는다 ===== */
AW45.init(2);
{const _sz=g2Serialize;g2Serialize=function(){const o=_sz();o.awb=S.awb||null;return o;};}
/* 1탄 각성 트리 이관(p9l·p9p)이 2탄에도 돌아, 이어하기를 할 때마다 새벽의 각성 스킬이 SP로 되돌아갔다.
   새벽 트리는 처음부터 새 트리라 이관할 것이 없으므로, 이어하면 이관을 마친 것으로 표시한다 */
{const _ct=g2Continue;g2Continue=function(o){const r=_ct(o);if(o&&o.awb)S.awb=o.awb;S.awpv={seon:3,bran:3};return r;};}
/* 2탄 저장에 빠져 있던 화면 설정: 1·2번 물약 칸 · 퀘스트 패널 접힘 · 따라가는 퀘스트 (1탄은 XKEYS 로 남는다) */
const G2_UI_KEEP=['qs','questTrackerCollapsed','qTrack'];G2_FIELDS.push(...G2_UI_KEEP);
{const _ct=g2Continue;g2Continue=function(o){const r=_ct(o);for(const k of G2_UI_KEEP)if(o&&o[k]!=null)S[k]=o[k];return r;};}
