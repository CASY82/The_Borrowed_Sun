/* ===== 시작 화면: 「처음부터」 잘못 누르기 방지 =====
   저장이 있으면 가운데 큰 버튼과 Enter는 「이어하기」. 새로 시작은 오른쪽 위 「초기화하기」로 옮기고,
   3초 안에 한 번 더 눌러야 저장을 지우고 처음부터 시작한다. 저장이 없으면 가운데 버튼이 바로 「처음부터」. */
let RESET_ARM=0;
function askReset(el){if(!loadData()){newGame();return;}const now=performance.now();
  if(RESET_ARM&&now-RESET_ARM<3000){RESET_ARM=0;if(el)el.textContent='초기화하기';newGame();return;}
  RESET_ARM=now;if(el){el.textContent='한 번 더 누르면 초기화';setTimeout(()=>{if(performance.now()-RESET_ARM>=2990){el.textContent='초기화하기';}},3000);}
  else if(S.state!=='title')toast('한 번 더 누르면 저장을 지우고 처음부터 시작',2.6);}
drawTitle=function(){u.fillStyle='rgba(8,10,24,0.55)';u.fillRect(0,0,UW,UH);otxt('빌린 태양',UW/2,190,64,'#ffe08a','#3a1a00','center','900');
  txt('THE BORROWED SUN · 루센 편',UW/2,226,15,'#d8e4ff','center','700');
  const has=!!loadData();
  if(has){btn(UW/2-110,282,220,46,'이어하기 (Enter)',continueGame);
    const armed=RESET_ARM&&performance.now()-RESET_ARM<3000;
    btn(UW-150,16,134,30,armed?'한 번 더 누르면 초기화':'초기화하기',()=>askReset(null),armed);
    if(armed)txt('저장을 지우고 처음부터 시작합니다',UW-16,64,12,'#ffd0c0','right','700');}
  else btn(UW/2-110,282,220,46,'처음부터 (Enter)',newGame);
  txt('←→ 이동 · Space 점프(공중에서 한 번 더) · ↑↓ 줄·사다리 · Z 공격 · A/S 스킬 · D 청구 · R 갚기 · Q 교대',UW/2,420,13,'#c8d4ec','center','500');
  txt('1/2 물약 · I 인벤 · U 장비 · O 능력치 · K 스킬 · J 퀘스트 · M 지도 · ↑ NPC·포털·횃대',UW/2,442,13,'#c8d4ec','center','500');};
