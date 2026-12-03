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
 const combo={file:'awakening-combo-v1.png',loaded:false};
 for(const who of ['seon','bran'])for(const stage of stages){
  const paths=AW_PATHS[who][stage];for(let pi=0;pi<paths.length;pi++){
   const s=SKILLS[who].find(s=>s.tab===stage&&s.bk===paths[pi].k&&s.id.endsWith('_combo'));
   if(!s)throw Error('Missing awakening combo icon mapping: '+who+' '+stage+' '+pi);
   lookup[s.id]={key:'combo',cell:(who==='seon'?0:9)+(+stage[2]-1)*3+pi};
  }
 }
 const ready=Promise.all([...Object.values(sheets),combo].map(sheet=>new Promise(resolve=>{
  let retries=0;
  function load(){const im=sheet.im=new Image();sheet.loaded=false;
   im.onload=()=>{sheet.loaded=im.complete&&im.naturalWidth>0&&im.naturalHeight>0;resolve();};
   im.onerror=()=>{if(++retries<3){setTimeout(load,retries*1000);return;}GameArt.errors.push(sheet.file);resolve();};
   im.src='./assets/'+sheet.file+'?v='+(sheet===combo?'1':'3')+(retries?'&retry='+retries:'');
  }load();
 })));
 skIcon=function(s){const e=lookup[s.id];if(!e)return previous(s);
  const sheet=e.key==='combo'?combo:sheets[e.key],im=sheet.im;if(!sheet.loaded)return previous(s);
  if(cache[s.id])return cache[s.id];
  const cols=sheet===combo?6:7,rows=sheet===combo?3:6,col=e.cell%cols,row=Math.floor(e.cell/cols),w=im.naturalWidth/cols,h=im.naturalHeight/rows;
  const c=mkC(64,64),ctx=c.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  const inset=sheet===combo?0:3;ctx.drawImage(im,col*w+inset,row*h+inset,w-2*inset,h-2*inset,0,0,64,64);
  return cache[s.id]=c;
 };
 GameArt.ready=Promise.all([GameArt.ready,ready]);
 GameArt.awakeningIcons={ids:Object.keys(lookup),lookup,sheets,combo};
})();
