/* Generated artwork is presentation only: map geometry, gates and combat stay authoritative. */
window.GameArt=(()=>{
 const old=window.GameArt,images={},files={world:'world-expansion.png',cast:'cast-regions.png',items:'items-expansion.png',fx:'skill-effects.png'};
 const loading=Promise.all(Object.entries(files).map(([id,file])=>new Promise(resolve=>{const im=images[id]=new Image();im.onload=resolve;im.onerror=()=>{old.errors.push(file);resolve();};im.src='./assets/'+file;})));
 const themes={};
 const groups=[['kd_town','kd_alley','kd_roof'],['hr_town','hr_lane','hr_port'],['as_town','as_garden','as_bridge'],['nx_town','nx_lane'],['kd_canal','kd_tower'],['hr_reed','hr_hill','hr_kiln'],['as_pend','as_tower'],['nx_seat','nx_back','nx_stage','nox'],['forest','deadmoss','branch','ern'],['soltar','soltar_dark','salgu_house','semtl'],['deepsea','innersea','irene'],['northsea','eira_ice','eira_hall'],['origin','tiel','lusen_dawn','lusen_dusk','lusen_night','kanon_quiet','kanon_open'],['skychain','eclyard','eclhall','kron_old'],['ashisle','cradle','firstisle','underfire','burnarch','canalfire'],['void','shadeworld','underside','aw_pillar_t']];
 groups.forEach((list,cell)=>list.forEach(id=>themes[id]=cell));
 const cast=['kd_pei','kd_orten','kd_hanui','kd_maru','kd_dor','kd_lib','hr_ara','hr_noeul','hr_geo','hr_som','hr_yeoul','hr_stall','as_tick','as_mora','as_bead','as_deng','as_scribe','as_lift','nx_mask','nx_voice','nx_light','nx_prompt','nx_ticket','nx_child'];
 const cells=Object.fromEntries(cast.map((id,i)=>[id,i]));cells.kd_lib2=5;
 const heights={...old.heights};cast.forEach(id=>heights[id]=/hanui|som|tick|deng|child/.test(id)?29:38);heights.kd_lib2=38;
 function rect(im,n,cols,rows){const x=Math.round(n%cols*im.width/cols),y=Math.round(Math.floor(n/cols)*im.height/rows);return [x,y,Math.round((n%cols+1)*im.width/cols)-x,Math.round((Math.floor(n/cols)+1)*im.height/rows)-y];}
 const bounds={};
 function spriteRect(n){if(bounds[n])return bounds[n];const r=rect(images.cast,n,6,4),c=document.createElement('canvas');c.width=r[2];c.height=r[3];const x=c.getContext('2d');x.drawImage(images.cast,...r,0,0,c.width,c.height);let data;try{data=x.getImageData(0,0,c.width,c.height).data;}catch(_){return bounds[n]=r;}let l=c.width,t=c.height,b=0,right=0;
  for(let y=0;y<c.height;y++)for(let k=0;k<c.width;k++)if(data[(y*c.width+k)*4+3]>48){l=Math.min(l,k);t=Math.min(t,y);right=Math.max(right,k);b=Math.max(b,y);}
  return bounds[n]=l>right?r:[r[0]+l,r[1]+t,right-l+1,b-t+1];}
 function draw(ctx,id,x,y,key='idle',time=0,face=1,height){if(cells[id]===undefined||!images.cast.naturalWidth)return old.draw(ctx,id,x,y,key,time,face,height);const r=spriteRect(cells[id]),h=height||heights[id],w=r[2]/r[3]*h;ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(face,1);ctx.imageSmoothingEnabled=false;ctx.drawImage(images.cast,...r,-w/2,-h+Math.sin(time*2)*.3,w,h);ctx.restore();}
 function background(ctx,id,cam,mw,mh,bright){if(themes[id]===undefined||!images.world.naturalWidth)return old.background(ctx,id,cam,mw,mh,bright);const r=rect(images.world,themes[id],4,4),sw=r[2]/1.06,sh=sw*270/480,px=Math.max(0,Math.min(1,cam.x/Math.max(1,mw-480))),py=Math.max(0,Math.min(1,cam.y/Math.max(1,mh-270))),args=[images.world,r[0]+(r[2]-sw)*px,r[1]+(r[3]-sh)*(.3+.5*py),sw,sh,0,0,480,270];
  ctx.save();if(id.startsWith('nx_'))ctx.filter='grayscale(1)';ctx.drawImage(...args);ctx.filter='none';
  if(id.startsWith('nx_')&&typeof S!=='undefined')for(const l of S.lights||[]){if(l.until<=S.time)continue;ctx.save();ctx.beginPath();ctx.arc(l.x-cam.x,l.y-cam.y,l.r,0,Math.PI*2);ctx.clip();ctx.drawImage(...args);ctx.restore();}
  ctx.fillStyle=`rgba(4,10,22,${.12+.16*(1-(bright||0))})`;ctx.fillRect(0,0,480,270);ctx.restore();}
 const iconCache={};
 function itemCell(n){if(!images.items.naturalWidth)return null;if(iconCache[n])return iconCache[n];const c=document.createElement('canvas');c.width=c.height=48;const ctx=c.getContext('2d');ctx.drawImage(images.items,...rect(images.items,n,4,4),0,0,48,48);return iconCache[n]=c;}
 function effect(ctx,row,progress,x,y,w,h,face=1,alpha=1){if(!images.fx.naturalWidth)return;const n=row*6+Math.min(5,Math.max(0,Math.floor(progress*6)));ctx.save();ctx.translate(x,y);ctx.scale(face,1);ctx.globalAlpha=alpha;ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=false;ctx.drawImage(images.fx,...rect(images.fx,n,6,6),-w/2,-h/2,w,h);ctx.restore();}
 return {...old,ready:Promise.all([old.ready,loading]),heights,draw,background,has:id=>(cells[id]!==undefined&&!!images.cast.naturalWidth)||old.has(id),hasBackground:id=>(themes[id]!==undefined&&!!images.world.naturalWidth)||old.hasBackground(id),itemCell,effect,expansion:{cast,themes,files},effectsReady:()=>!!images.fx.naturalWidth};
})();
