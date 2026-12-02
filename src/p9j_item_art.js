/* Item-specific consumables and equipment families. Never cache an unloaded image. */
(()=>{
 const legacy=icon,cache={},sheets=[{file:'consumables-v2.png',cols:5,rows:4},{file:'equipment-variety-v1.png',cols:6,rows:4}];
 const consumables=['hp1','hp2','mp1','mp2','reedtea','sapvial','rockbread','inkvial','bluevial','hp3','mp3','hp4','hp5','hp6','mp4','ret1','blank','hr_cake','dongji'];
 const entries=Object.fromEntries(consumables.map((id,cell)=>[id,{sheet:0,cell}]));
 const kinds=['hook','chain','hat','coat','boot','ring'];
 for(const [id,it] of Object.entries(ITEMS)){if(it.type!=='equip'||!kinds.includes(it.icon))continue;
  // Leave authored special items on their existing art; vary normal equipment by progression.
  if(!/^(hook|chain|hat|coat|boots|ring)(\d+|t\d+(v[123])?)$/.test(id))continue;
  const lv=it.reqLv||1,row=lv<9?0:lv<18?1:lv<55?2:3;entries[id]={sheet:1,cell:row*6+kinds.indexOf(it.icon),level:lv,variant:(id.match(/v([123])$/)||[])[1]};
 }
 const ready=Promise.all(sheets.map(sheet=>new Promise(resolve=>{let attempt=0;
  const load=()=>{const im=sheet.image=new Image();sheet.loaded=false;
   im.onload=()=>{sheet.loaded=im.naturalWidth>0&&im.naturalHeight>0;if(sheet.loaded){for(const k in cache)delete cache[k];resolve();}else fail();};
   const fail=()=>{if(++attempt<3)setTimeout(load,attempt*700);else{GameArt.errors.push(sheet.file);resolve();}};im.onerror=fail;
   im.src='./assets/'+sheet.file+'?v=2'+(attempt?'&retry='+attempt:'');};load();
 })));
 icon=function(id){id=iid(id);const e=entries[id];if(!e)return legacy(id);const sheet=sheets[e.sheet],im=sheet.image;
  if(!sheet.loaded||!im.naturalWidth||!im.naturalHeight)return legacy(id);
  if(cache[id])return cache[id];const out=mkC(64,64),ctx=out.getContext('2d'),cw=im.naturalWidth/sheet.cols,ch=im.naturalHeight/sheet.rows;
  ctx.imageSmoothingEnabled=true;ctx.drawImage(im,e.cell%sheet.cols*cw,Math.floor(e.cell/sheet.cols)*ch,cw,ch,0,0,64,64);
  if(e.level){const label=String(e.level);ctx.font='bold 15px sans-serif';ctx.fillStyle='rgba(10,16,26,.92)';ctx.fillRect(0,0,ctx.measureText(label).width+7,18);ctx.fillStyle='#fff0bb';ctx.fillText(label,3,14);
   if(e.variant){ctx.fillStyle=['','#79dfff','#ed92ff','#ffdc76'][+e.variant];ctx.fillRect(51,0,13,18);ctx.fillStyle='#172235';ctx.fillText(e.variant,53,14);}}
  return cache[id]=out;
 };
 GameArt.itemIcons={entries,files:sheets.map(s=>s.file)};GameArt.ready=Promise.all([GameArt.ready,ready]);
})();
