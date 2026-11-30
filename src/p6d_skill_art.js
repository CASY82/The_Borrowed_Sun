/* Unique painted icons for every basic, passive and awakened skill. */
(()=>{
 const groups=[
  ['lamp','slash','arc','pull','beam','dawn','ward','step','flare','salt','mend','beacon','hookm','calm','wick','keen','free','sun','s1_lens','s1_wick','s1_prism','s1_tower','s1_hone','s1_rings','s2_give','s2_reed','s2_unlent','s2_watch','s2_equinox','s2_ontime','s3_hand','s3_tag','s3_three','s3_pillar','s3_nokeep','s3_again'],
  ['chain','strike','bind','whirl','collect','fore','guard','steady','intim','iron','collat','last','reap','ledger','interest','heavy','credit','settle','b1_writ','b1_seal','b1_levy','b1_tag','b1_book','b1_all','b2_clear','b2_nofee','b2_offset','b2_joint','b2_settle','b2_forgive','b3_bond','b3_back','b3_cosign','b3_sign','b3_nextyr','b3_names']
 ];
 // Seon's generated sheet has a 38px bottom margin; exclude it from row slicing.
 const sheets=[{file:'skills-seon.png',height:1216/1254},{file:'skills-bran.png',height:1}],entries={},cache={};
 groups.forEach((ids,sheet)=>ids.forEach((id,cell)=>entries[id]={sheet,cell}));
 const art=window.GameArt,legacy=skIcon;
 const ready=Promise.all(sheets.map(sheet=>new Promise(resolve=>{
  let attempts=0;
  function load(){const im=sheet.image=new Image();sheet.loaded=false;
   im.onload=()=>{sheet.loaded=im.complete&&im.naturalWidth>0&&im.naturalHeight>0;resolve();};
   im.onerror=()=>{if(++attempts<3){setTimeout(load,attempts*1000);return;}art.errors.push(sheet.file);resolve();};
   im.src='./assets/'+sheet.file+'?v=skill-icons-2'+(attempts?'&retry='+attempts:'');
  }load();
 })));
 skIcon=function(s){const e=entries[s.id];if(!e)return legacy(s);const sheet=sheets[e.sheet],im=sheet.image;if(!sheet.loaded)return legacy(s);if(cache[s.id])return cache[s.id];
  const col=e.cell%6,row=Math.floor(e.cell/6),w=im.naturalWidth/6,h=im.naturalHeight*sheet.height/6,c=mkC(64,64),ctx=c.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(im,col*w,row*h,w,h,0,0,64,64);return cache[s.id]=c;
 };
 art.ready=Promise.all([art.ready,ready]);
 art.skillIcons={ids:Object.keys(entries),entries};
})();
