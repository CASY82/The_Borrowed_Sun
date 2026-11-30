/* ===== 터치 버튼: 스킬 칸에 지금 걸린 스킬 아이콘·이름을 보여 준다 (모바일에서 무슨 스킬인지 안 보이던 문제) ===== */
(function(){const SLOT={sk1:'A',sk2:'S',sk3:'X',sk4:'C'},last={};
  function update(){const pad=$('pad');if(!pad||typeof S==='undefined'||!S||!S.state)return;const ch=A();if(!ch)return;
    for(const k in SLOT){const b=pad.querySelector('[data-k="'+k+'"]');if(!b)continue;const sl=SLOT[k],sid=ch.keys&&ch.keys[sl],s=sid&&rank(ch,sid)?skDef(ch,sid):null;
      let ic=null;if(s){try{ic=skIcon(s);}catch(_){}}const key=P.cur+'|'+sid+'|'+(ic?ic.width:0);
      if(last[k]!==key){last[k]=key;if(s&&ic){b.innerHTML='';const c=document.createElement('canvas');c.width=48;c.height=48;const x=c.getContext('2d');x.imageSmoothingEnabled=ic.width>=48;x.drawImage(ic,0,0,48,48);
          c.style.cssText='display:block;width:70%;max-width:36px;margin:0 auto;image-rendering:pixelated;pointer-events:none';b.appendChild(c);const t=document.createElement('span');t.className='k';t.textContent=sl;b.appendChild(t);b.title=s.name;}
        else{b.textContent='스킬'+sl;b.title='';}}
      const cv=b.querySelector('canvas');if(cv)cv.style.opacity=sid&&ch.cd&&ch.cd[sid]>0?'0.35':'1';}}
  setInterval(()=>{try{update();}catch(_){}},250);})();
