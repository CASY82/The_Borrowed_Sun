/* ===== 스킬 칸 묶음 1 · 2 — 키 하나로 네 칸을 통째로 바꾼다 (1차 각성 뒤) =====
   바꾸기와 저장은 p5q_awaken(swapSlotPage · keys2), 여기는 키 설정 항목 · 화면 표시 · 터치 버튼.
   기본 키: 1탄 W(p9zzzzzm_slot_key_sun1), 2탄 Tab(q3_dawn — 2탄의 W 는 「지금 써」). */
KEY_ACTIONS.find(g=>g[0]==='전투')[1].splice(6,0,['slotPage','스킬 칸 묶음 바꾸기']);
/* 아래 칸 왼쪽: 지금 묶음 번호와 키 — 눌러도 바뀐다 */
{const _db=drawBottom;drawBottom=function(){_db.apply(this,arguments);if(!slotPageOpen())return;const x=340,y=496,w=26,h=34,n=S.slotPage?2:1;
  rr(x,y,w,h,5,n===2?'#6a4a8a':'#454e66',n===2?'#c8a0f0':'#7a88a8');otxt(String(n),x+w/2,y+28,15,'#ffffff','#1a1208','center','900');
  const kl=keyOf('slotPage');let fs=9;for(;fs>6;fs--){u.font='800 '+fs+'px '+F;if(u.measureText(kl).width<=w-4)break;}txt(kl,x+w/2,y+10,fs,'#ffe08a','center','800');
  hit(x,y,w,h,()=>swapSlotPage(),['스킬 칸 묶음 '+n,KT.slotPage+' 키로 묶음 '+(3-n)+'로 바꾼다']);};}
/* 처음 열렸을 때 한 번 알려 준다 (이미 각성한 저장도) */
REG_TICKS.push(()=>{if(S.state==='play'&&!S.hints.slotPage&&slotPageOpen())hint('slotPage','스킬 칸 묶음 2가 열렸다 · '+KT.slotPage+' 키로 스킬 네 칸을 통째로 바꾼다');});
/* 터치 버튼 */
(function(){if(typeof document==='undefined'||!document.querySelector)return;const grp=document.querySelector('#pad .act');if(!grp||!grp.insertBefore||!document.createElement||grp.querySelector('[data-k="slotPage"]'))return;
  const b=document.createElement('button');b.type='button';b.dataset.k='slotPage';b.hidden=true;b.textContent='묶음 1';const c=grp.querySelector('[data-k="claim"]');grp.insertBefore(b,c||null);
  b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(_){}b.classList.add('on');press('slotPage');});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');release('slotPage');});
  setInterval(()=>{if(!S||!C)return;const open=slotPageOpen(),t='묶음 '+(S.slotPage?2:1);if(b.hidden===open){b.hidden=!open;if(open){const pad=grp.closest('#pad');if(pad)pad.classList.add('party-pad');}/* 두 줄은 이미 꽉 차 있다 → 세 줄 */}if(b.textContent!==t)b.textContent=t;},250);})();
