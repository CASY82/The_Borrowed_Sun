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
