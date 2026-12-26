/* Existing saves resume from the title; new players see the start action. */
drawTitle=function(){u.fillStyle='rgba(8,10,24,0.55)';u.fillRect(0,0,UW,UH);otxt('빌린 태양',UW/2,190,64,'#ffe08a','#3a1a00','center','900');
  txt('THE BORROWED SUN · 루센 편',UW/2,226,15,'#d8e4ff','center','700');
  const has=!!loadData();
  if(has)btn(UW/2-110,282,220,46,'이어하기 (Enter)',continueGame);
  else btn(UW/2-110,282,220,46,'처음부터 (Enter)',newGame);
  txt(KT.left+KT.right+' 이동 · '+KT.jump+' 점프(공중에서 한 번 더) · '+KT.up+KT.down+' 줄·사다리 · '+KT.attack+' 공격 · '+KT.sk1+'/'+KT.sk2+' 스킬 · '+KT.claim+' 청구 · '+KT.repay+' 갚기 · '+KT.tag+' 교대',UW/2,420,13,'#c8d4ec','center','500');
  txt(KT.pot1+'/'+KT.pot2+' 물약 · '+KT.winInv+' 인벤 · '+KT.winEq+' 장비 · '+KT.winStat+' 능력치 · '+KT.winSkill+' 스킬 · '+KT.winQuest+' 퀘스트 · '+KT.winMap+' 지도 · '+KT.up+' NPC·포털·횃대',UW/2,442,13,'#c8d4ec','center','500');};
