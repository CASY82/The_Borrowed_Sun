/* Main-story cast, including chapter-four aliases and story-dependent appearances. */
window.GameArt=(()=>{
 const old=window.GameArt,images=[],bounds={},groups=[
 ['granny','mother','miru','nono','vend','serafin','momo','moss','par','goram','urdun','haga','dolgwi','kron','saltm','lena','scribe','oldscr','warden','orban','inkgirl','echo','aur','ina'],
 ['dag','kai','lusenfolk','child','ira','tclerk','porter','sguard','svend','ruu','mossg','osa','herang','carter','bors','lscribe','sera_young','aurg','noxw','nogi','noxf','elder','captain','eirafolk','seventh','ukron','durma','ranw','kkotdam','momo_green']];
 const entries={};groups.forEach((ids,sheet)=>ids.forEach((id,cell)=>entries[id]={sheet,cell}));const aliases={sar:'sarr',kai2:'kai'};
 const heights={...old.heights};Object.keys(entries).forEach(id=>heights[id]=/^(child|sera_young|inkgirl|moss)$/.test(id)?28:/^(momo|momo_green|par|urdun|goram|haga|porter|ukron)$/.test(id)?43:38);heights.sar=old.heights.sarr;heights.kai2=heights.kai;
 const ready=Promise.all(groups.map((_,i)=>new Promise(resolve=>{const im=images[i]=new Image(),file='cast-story-'+(i+1)+'.png';im.onload=resolve;im.onerror=()=>{old.errors.push(file);resolve();};im.src='./assets/'+file;})));
 const resolveId=id=>id==='momo'&&typeof S!=='undefined'&&S.c6&&S.c6.momoGreen?'momo_green':aliases[id]||id;
 function rect(id){if(bounds[id])return bounds[id];const {sheet,cell}=entries[id],im=images[sheet],rows=groups[sheet].length/6,x=Math.round(cell%6*im.width/6),y=Math.round(Math.floor(cell/6)*im.height/rows),w=Math.round((cell%6+1)*im.width/6)-x,h=Math.round((Math.floor(cell/6)+1)*im.height/rows)-y,r=[x,y,w,h];
  const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');ctx.drawImage(im,...r,0,0,w,h);try{const d=ctx.getImageData(0,0,w,h).data;let l=w,t=h,right=-1,bottom=-1;for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++)if(d[(yy*w+xx)*4+3]>48){l=Math.min(l,xx);t=Math.min(t,yy);right=Math.max(right,xx);bottom=Math.max(bottom,yy);}if(right>=0)return bounds[id]=[x+l,y+t,right-l+1,bottom-t+1];}catch(_){}return bounds[id]=r;}
 function has(id){id=resolveId(id);return entries[id]?!!images[entries[id].sheet].naturalWidth:old.has(id);}
 function draw(ctx,id,x,y,key='idle',time=0,face=1,height){const resolved=resolveId(id),entry=entries[resolved];if(!entry||!images[entry.sheet].naturalWidth)return old.draw(ctx,resolved,x,y,key,time,face,height);const r=rect(resolved),h=height||heights[resolved],w=r[2]/r[3]*h,bob=key.startsWith('run')?Math.sin(time*9)*.7:Math.sin(time*2)*.25;ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(face,1);ctx.imageSmoothingEnabled=false;ctx.drawImage(images[entry.sheet],...r,-w/2,-h+bob,w,h);ctx.restore();}
 return {...old,ready:Promise.all([old.ready,ready]),heights,has,draw,storyCast:{ids:Object.keys(entries).concat(Object.keys(aliases)),resolveId}};
})();
