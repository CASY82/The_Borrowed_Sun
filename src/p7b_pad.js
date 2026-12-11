/* ===== 터치 버튼: 스킬 칸에 지금 걸린 스킬 아이콘과 칸 글자를 보여 준다 =====
   아이콘 그림이 늦게 받아지는 브라우저에서도 비지 않도록 매번 다시 그리고, 그리지 못하면 「스킬A」 글자로 돌아간다. */
(function(){const SLOT={sk1:'A',sk2:'S',sk3:'X',sk4:'C'};
  function update(){const pad=$('pad');if(!pad||typeof S==='undefined'||!S||!S.state||!pad.offsetParent)return;const ch=A();if(!ch)return;
    for(const k in SLOT){const b=pad.querySelector('[data-k="'+k+'"]');if(!b)continue;const sl=SLOT[k],sid=ch.keys&&ch.keys[sl],s=sid&&rank(ch,sid)?skDef(ch,sid):null;
      let ic=null;if(s){try{ic=skIcon(s);}catch(_){ic=null;}}
      if(!s||!ic||!ic.width){if(b.dataset.mode!=='text'){b.dataset.mode='text';b.textContent='스킬'+sl;b.title='';}continue;}
      let c=b.querySelector('canvas');if(b.dataset.mode!=='icon'||!c){b.dataset.mode='icon';b.innerHTML='';c=document.createElement('canvas');c.width=48;c.height=48;
        c.style.cssText='display:block;width:70%;max-width:36px;margin:0 auto;image-rendering:pixelated;pointer-events:none';b.appendChild(c);const t=document.createElement('span');t.className='k';b.appendChild(t);}
      const x=c.getContext('2d');x.clearRect(0,0,48,48);x.fillStyle='#2a2430';x.fillRect(0,0,48,48);x.imageSmoothingEnabled=ic.width>=48;try{x.drawImage(ic,0,0,48,48);}catch(_){}
      b.querySelector('.k').textContent=sl+' '+s.name.replace(/\s/g,'').slice(0,3);b.title=s.name;c.style.opacity=ch.cd&&ch.cd[sid]>0?'0.35':'1';}}
  setInterval(()=>{try{update();}catch(_){}},250);})();
/* 터치 버튼에 「갚기」(R)가 없어 터치로는 브란의 빚을 줄일 길이 없었다 — 칸을 하나 더 붙인다 (길게 누르면 전부 갚기, p9zc) */
(function(){const grp=document.querySelector('#pad .act');if(!grp||grp.querySelector('[data-k="repay"]'))return;
  const b=document.createElement('button');b.dataset.k='repay';b.textContent='갚기';const tag=grp.querySelector('[data-k="tag"]');grp.insertBefore(b,tag||null);
  const st=document.createElement('style');st.textContent='.pad .act{grid-template-columns:repeat(7,50px)}@media (max-width:520px){.pad .act{grid-template-columns:repeat(7,minmax(0,1fr))}}';document.head.appendChild(st);
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('on');press('repay');});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{b.classList.remove('on');release('repay');});})();
