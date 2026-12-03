/* Six dedicated 7x6 sheets: one cell for every awakening skill, including new paths. */
(()=>{
 const stages=['aw1','aw2','aw3'],sheets={},lookup={},cache={},previous=skIcon;
 for(const who of ['seon','bran'])for(const stage of stages){
  const key=who+'-'+stage,file='awakening-'+key+'-v3.png';
  // The three new combo skills reuse their branch icon. Keep existing atlas cells stable.
  const ids=SKILLS[who].filter(s=>s.tab===stage&&!s.id.endsWith('_combo')).map(s=>s.id);
  if(ids.length!==41)throw Error('Awakening atlas expected 41 skills: '+key+' has '+ids.length);
  ids.forEach((id,cell)=>{if(lookup[id])throw Error('Duplicate awakening icon '+id);lookup[id]={key,cell};});
  sheets[key]={file,loaded:false};
 }
 const ready=Promise.all(Object.values(sheets).map(sheet=>new Promise(resolve=>{
  let retries=0;
  function load(){const im=sheet.im=new Image();sheet.loaded=false;
   im.onload=()=>{sheet.loaded=im.complete&&im.naturalWidth>0&&im.naturalHeight>0;resolve();};
   im.onerror=()=>{if(++retries<3){setTimeout(load,retries*1000);return;}GameArt.errors.push(sheet.file);resolve();};
   im.src='./assets/'+sheet.file+'?v=3'+(retries?'&retry='+retries:'');
  }load();
 })));
 skIcon=function(s){const e=lookup[s.id];if(!e)return previous(s);
  const sheet=sheets[e.key],im=sheet.im;if(!sheet.loaded)return previous(s);
  if(cache[s.id])return cache[s.id];
  const col=e.cell%7,row=Math.floor(e.cell/7),w=im.naturalWidth/7,h=im.naturalHeight/6;
  const c=mkC(64,64),ctx=c.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.drawImage(im,col*w+3,row*h+3,w-6,h-6,0,0,64,64);
  return cache[s.id]=c;
 };
 GameArt.ready=Promise.all([GameArt.ready,ready]);
 GameArt.awakeningIcons={ids:Object.keys(lookup),lookup,sheets};
})();
