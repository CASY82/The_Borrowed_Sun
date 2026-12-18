/* ===== 대사 앞뒤 맥락 보강 =====
   소설 대사가 앞뒤 설명 없이 튀어나오지 않도록, 장마다 배경 설명(해설·인물의 말)을 끼워 넣는다.
   ctxFix(장id, 박자id, [[종류, 기준, 값], ...])
   · ['pre', 기준문구|0, [줄...]]  기준 문구가 든 줄 앞에 (0이면 박자 맨 앞)
   · ['post', 기준문구, [줄...]]   기준 문구가 든 줄 뒤에
   · ['rep', 옛문구, 새문구]        문구 바꾸기 */
const CTX_MISS=[];
const NA=(...t)=>['','',t];
function ctxFix(chId,beatId,ops){const ch=CHAPTERS.find(c=>c.id===chId);const b=ch&&ch.byId[beatId];if(!b){CTX_MISS.push(chId+'/'+beatId);return;}
  const txt=e=>Array.isArray(e[2])?e[2].join('\n'):String(e[2]);
  for(const [k,a,v] of ops){
    if(k==='rep'){let hit=0;for(const nm of ['scene','after'])for(const e of b[nm]||[]){if(Array.isArray(e[2]))e[2]=e[2].map(t=>t.includes(a)?(hit++,t.replace(a,v)):t);else if(String(e[2]).includes(a)){hit++;e[2]=String(e[2]).replace(a,v);}}
      if(!hit)CTX_MISS.push(chId+'/'+beatId+' rep '+a.slice(0,20));continue;}
    if(a===0){(b.scene=b.scene||[]).unshift(...v);continue;}
    let arr=null,idx=-1;for(const nm of ['scene','after']){const A=b[nm];if(!A)continue;const i=A.findIndex(e=>txt(e).includes(a));if(i>=0){arr=A;idx=i;break;}}
    if(idx<0){CTX_MISS.push(chId+'/'+beatId+' '+k+' '+a.slice(0,20));continue;}
    arr.splice(k==='pre'?idx:idx+1,0,...v);}}

/* 2026-12-18 장별 대사 재작성본(이해하기 쉽게 고친 전체 대사집)으로 모든 장 대사를 바꾸면서, 옛 대사에 기대어 끼우던 해설(pre/post)도 모두 걷어 냈다.
   새 대사는 장마다 해설이 이미 들어 있다. 앞으로 끼울 게 생기면 ctxFix(...)를 여기 다시 쓴다. */
