/* Existing saves resume from the title; new players see the start action. */
drawTitle=function(){u.fillStyle='rgba(8,10,24,0.55)';u.fillRect(0,0,UW,UH);otxt('빌린 태양',UW/2,190,64,'#ffe08a','#3a1a00','center','900');
  txt('THE BORROWED SUN · 루센 편',UW/2,226,15,'#d8e4ff','center','700');
  const has=!!loadData();
  if(has)btn(UW/2-110,282,220,46,'이어하기 (Enter)',continueGame);
  else btn(UW/2-110,282,220,46,'처음부터 (Enter)',newGame);
  txt('←→ 이동 · Space 점프(공중에서 한 번 더) · ↑↓ 줄·사다리 · Z 공격 · A/S 스킬 · D 청구 · R 갚기 · Q 교대',UW/2,420,13,'#c8d4ec','center','500');
  txt('1/2 물약 · I 인벤 · U 장비 · O 능력치 · K 스킬 · J 퀘스트 · M 지도 · ↑ NPC·포털·횃대',UW/2,442,13,'#c8d4ec','center','500');};
