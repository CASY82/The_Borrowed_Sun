/* One authored scene per background theme; geometry and story state remain separate. */
window.GameArt=(()=>{
 const old=window.GameArt,groups=[
  ['orma','burrow','shade','bela','salgu','mirur','oldtree','haran','stair','gordin','rail','inkgol'],
  ['canal','archive','council','origin','burnarch','canalfire','kron_old','deepsea','irene','ern','skychain','eclyard'],
  ['eclhall','lusen_tower','lusen_dusk','lusen_night','innersea','soltar','salgu_house','deadmoss','branch','kanon_quiet','cellstair','tiel'],
  ['shadeworld','underside','nox','soltar_dark','eira_hall','lusen_dawn','kanon_open','northsea','eira_ice','underfire','void','semtl'],
  ['ashisle','cradle','firstisle','kd_town','kd_alley','kd_canal','kd_roof','kd_tower','hr_town','hr_lane','hr_reed','hr_port'],
  ['hr_hill','hr_kiln','as_town','as_garden','as_bridge','as_pend','as_tower','nx_town','nx_lane','nx_seat','nx_back','nx_stage']
 ];
 const entries={},images=[],files=groups.map((_,i)=>'world-complete-'+(i+1)+'.png');groups.forEach((ids,sheet)=>ids.forEach((id,cell)=>entries[id]={sheet,cell}));
 const ready=Promise.all(files.map((file,i)=>new Promise(resolve=>{const im=images[i]=new Image();im.onload=resolve;im.onerror=()=>{old.errors.push(file);resolve();};im.src='./assets/'+file;})));
 function hasBackground(id){const e=entries[id];return e&&images[e.sheet].naturalWidth>0||old.hasBackground(id);}
 function background(ctx,id,cam,mw,mh,bright){const e=entries[id];if(!e||!images[e.sheet].naturalWidth)return old.background(ctx,id,cam,mw,mh,bright);
  const im=images[e.sheet],cw=im.naturalWidth/3,ch=im.naturalHeight/4;
  // Cover the viewport without sampling neighbouring panels, even for tall maps.
  const sw=Math.min(cw,ch*480/270)/1.04,sh=sw*270/480;
  const px=Math.max(0,Math.min(1,cam.x/Math.max(1,mw-480))),py=Math.max(0,Math.min(1,cam.y/Math.max(1,mh-270)));
  const args=[im,e.cell%3*cw+(cw-sw)*px,Math.floor(e.cell/3)*ch+(ch-sh)*py,sw,sh,0,0,480,270];
  ctx.save();if(id.startsWith('nx_'))ctx.filter='grayscale(1)';ctx.drawImage(...args);ctx.filter='none';
  if(id.startsWith('nx_')&&typeof S!=='undefined')for(const light of S.lights||[]){if(light.until<=S.time)continue;ctx.save();ctx.beginPath();ctx.arc(light.x-cam.x,light.y-cam.y,light.r,0,Math.PI*2);ctx.clip();ctx.drawImage(...args);ctx.restore();}
  const b=Math.max(0,Math.min(1,bright||0));ctx.fillStyle=`rgba(4,10,22,${.08+.18*(1-b)})`;ctx.fillRect(0,0,480,270);ctx.restore();
 }
 return {...old,ready:Promise.all([old.ready,ready]),hasBackground,background,worldArt:{entries,files}};
})();
