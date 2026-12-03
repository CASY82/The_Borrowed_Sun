/* Distinct artwork for eight legendary sets and eight mythic weapons.
   The rarity border stays in drawIcon (p9q), after the image is drawn. */
(()=>{
 const sheets=[{file:'legendary-sets-v1.png',cols:5,rows:8},{file:'mythic-weapons-v1.png',cols:4,rows:2}],entries={},cache={},fallback=icon;
 for(let set=1;set<=8;set++)['hook','chain','coat','boots','ring'].forEach((slot,col)=>entries['lg'+set+'_'+slot]={sheet:0,cell:(set-1)*5+col});
 ['my_s1','my_s2','my_s3','my_s4','my_b1','my_b2','my_b3','my_b4'].forEach((id,cell)=>entries[id]={sheet:1,cell});
 const ready=Promise.all(sheets.map(sheet=>new Promise(resolve=>{let attempt=0;
  function load(){const im=sheet.image=new Image();sheet.loaded=false;
   im.onload=()=>{sheet.loaded=im.naturalWidth>0&&im.naturalHeight>0;if(sheet.loaded)resolve();else retry();};
   im.onerror=retry;im.src='./assets/'+sheet.file+'?v=1'+(attempt?'&retry='+attempt:'');}
  function retry(){if(++attempt<3)setTimeout(load,attempt*700);else{GameArt.errors.push(sheet.file);resolve();}}
  load();
 })));
 icon=function(id){id=iid(id);const entry=entries[id];if(!entry)return fallback(id);
  const sheet=sheets[entry.sheet],im=sheet.image;if(!sheet.loaded||!im.naturalWidth||!im.naturalHeight)return fallback(id);
  if(cache[id])return cache[id];const c=mkC(64,64),ctx=c.getContext('2d'),w=im.naturalWidth/sheet.cols,h=im.naturalHeight/sheet.rows;
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(im,entry.cell%sheet.cols*w,Math.floor(entry.cell/sheet.cols)*h,w,h,0,0,64,64);
  return cache[id]=c;
 };
 GameArt.rareItemIcons={entries,files:sheets.map(s=>s.file)};GameArt.ready=Promise.all([GameArt.ready,ready]);
})();
