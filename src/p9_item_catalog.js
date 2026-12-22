/* 소지품과 독립된 아이템 원형 목록. */
const ItemCatalog=(()=>{
  let box, search, category, order, list, detail, count, selected;
  const labels=new Map([['equip','장비'],...EQ_SLOTS,['tide','세트'],['relic','유니크'],['use','소비'],['etc','기타']]);
  const isOpen=()=>!!box?.open;
  function clearInput(){
    for(const state of [keys,pressed])for(const k in state)state[k]=false;
  }
  function node(tag,parent,text){
    const el=document.createElement(tag);
    if(text!=null)el.textContent=typeof text==='string'?keyText(text):text;
    parent.appendChild(el);
    return el;
  }
  function picture(parent,id){
    const canvas=node('canvas',parent);
    canvas.width=canvas.height=48;
    const ctx=canvas.getContext('2d');
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(icon(id),0,0,48,48);
  }
  function select(id,button){
    list.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    selected=id;
    const it=ITEMS[id],card=itemTip(id).itemCard;
    detail.replaceChildren();
    picture(detail,id);
    node('small',detail,[labels.get(it.slot)||labels.get(it.type)||'기타',it.tide?'세트':it.relic?'유니크':it.myth?'신화':it.legend?'전설':''].filter(Boolean).join(' · '));
    node('h2',detail,it.name);
    for(const line of [...card.stats,card.description,...card.requirements,...card.extra])
      if(line&&!line.startsWith('착용 불가'))node('p',detail,line);
    detail.scrollTop=0;
  }
  function refresh(){
    const term=search.value.trim().toLowerCase(),filter=category.value;
    const rows=Object.entries(ITEMS).filter(([id,it])=>{
      const type=['equip','use'].includes(it.type)?it.type:'etc';
      return (!filter||type===filter||it.slot===filter||(filter==='tide'&&it.tide)||(filter==='relic'&&it.relic))
        &&(it.name+' '+id).toLowerCase().includes(term);
    });
    rows.sort(([a,x],[b,y])=>((x.reqLv||0)-(y.reqLv||0)||a.localeCompare(b,'en',{numeric:true}))*Number(order.value));
    count.textContent=rows.length+'종';
    list.replaceChildren();
    detail.replaceChildren();
    if(!rows.length){node('p',list,'검색 결과가 없습니다.');return;}
    if(!rows.some(([id])=>id===selected))selected=rows[0][0];
    for(const [id,it] of rows){
      const btn=node('button',list);
      picture(btn,id);
      node('span',btn,(it.reqLv?'Lv.'+it.reqLv+' · ':'')+it.name);
      btn.onclick=()=>select(id,btn);
      if(id===selected)select(id,btn);
    }
    list.scrollTop=list.querySelector("[aria-pressed=true]").offsetTop-list.offsetTop-10;
  }
  function init(){
    box=node('dialog',document.getElementById('stage'));
    box.id='catalog';
    box.setAttribute('aria-label','아이템 도감');
    box.innerHTML=`<style>
    #catalog{width:min(900px,95vw);height:min(585px,91dvh);padding:0;border:2px solid #ac9059;border-radius:12px;background:#f6efd9;color:#382b18;font:14px/1.5 sans-serif;touch-action:auto}
    #catalog::backdrop{background:#0b1021b8}
    #catalog[open]{display:flex;flex-direction:column}
    #catalog header,#catalog nav{display:flex;align-items:center;gap:8px;padding:7px 10px}
    #catalog header{background:#53698f;color:white;font-size:17px}
    #catalog output{font-size:13px;color:#ffe597}
    #catalog button,#catalog input,#catalog select{font:inherit;color:inherit;border:1px solid #cbb991;background:#fffaf0;padding:6px;border-radius:6px;min-width:0}
    #catalog header button{margin-left:auto;background:#ffca61;color:#30250e;padding:3px 14px}
    #catalog input{flex:1;user-select:text;font-size:16px}
    #catalog section{display:grid;grid-template-columns:55% 45%;min-height:0;flex:1}
    #catalog article,#catalog aside{overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;padding:9px}
    #catalog article{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(155px,100%),1fr));gap:5px;align-content:start}
    #catalog article button{display:flex;align-items:center;text-align:left;gap:6px;cursor:pointer}
    #catalog article button:hover,#catalog [aria-pressed=true]{background:#ffe59d;border-color:#a46711}
    #catalog aside{background:#fffaf0;padding:14px;overflow-wrap:anywhere}
    #catalog canvas{position:static;width:34px;height:34px;flex:none;image-rendering:pixelated}
    #catalog aside canvas{float:left;width:48px;height:48px;margin-right:10px}
    #catalog h2{font-size:18px;margin:0 0 14px}
    #catalog p{margin:5px 0;clear:both}
    @media(max-width:540px){#catalog section{grid-template-columns:44% 56%}#catalog article,#catalog aside{padding:5px;font-size:13px}#catalog article button{flex-direction:column;text-align:center}#catalog nav{gap:3px}}
    </style><header><strong>아이템 도감</strong><output></output><button>닫기</button></header>
    <nav><input type="search" placeholder="이름 검색" aria-label="아이템 검색"><select aria-label="분류"><option value="">전체</option></select>
    <select aria-label="정렬"><option value="1">레벨 ↑</option><option value="-1">레벨 ↓</option></select></nav>
    <section><article></article><aside></aside></section>`;
    [search,category,order]=box.querySelectorAll('input,select');
    [count,list,detail]=box.querySelectorAll('output,article,aside');
    for(const [key,label] of labels)node('option',category,label).value=key;
    search.oninput=category.onchange=order.onchange=refresh;
    box.querySelector('button').onclick=()=>box.close();
    box.onclose=clearInput;
  }
  function open(){
    if(!S||S.state!=='play'||S.keyCap||isOpen())return;
    if(!box)init();
    clearInput();
    refresh();
    box.showModal();
    list.querySelector("[aria-pressed=true]")?.scrollIntoView({block:"nearest"});
  }
  addEventListener('keydown',e=>{
    const hot=KEYMAP[e.code]==='winCatalog';
    if(isOpen()){
      e.stopImmediatePropagation();
      if(!e.isComposing&&(e.code==='Escape'||(hot&&e.target!==search))){
        e.preventDefault();
        if(!e.repeat)box.close();
      }
    }else if(hot&&S?.state==='play'&&!S.keyCap){
      e.preventDefault();e.stopImmediatePropagation();
      if(!e.repeat)open();
    }
  },true);
  document.getElementById('b-catalog')?.addEventListener('click',open);
  return {open,isOpen};
})();
