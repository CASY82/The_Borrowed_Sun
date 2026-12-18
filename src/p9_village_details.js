// Shared foreground scenery. Coordinates are source pixels, anchors are ground level.
const VillageDetails=(()=>{
 const sheet=new Image(), towers=new Image();
 const rects=[[4,5,297,311],[321,4,292,312],[631,10,300,306],[950,4,300,310],
 [5,429,300,164],[318,430,294,155],[630,355,302,255],[995,329,197,294]];
 function load(im,url){
  return new Promise(resolve=>{
   im.onload=()=>{lvKey=-1;resolve()};
   im.onerror=()=>{GameArt.errors.push(url);resolve()};
   im.src=url;
  });
 }
 GameArt.ready=Promise.all([GameArt.ready,load(sheet,'./assets/village-details.webp'),load(towers,'./assets/tower-homes.webp')]);
 function paint(ctx,im,rect,x,y,w,h){
  if(!im.naturalWidth)return false;
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.drawImage(im,...rect,Math.round(x),y-h,w,h);ctx.restore();return true;
 }
 function decor(ctx,n,x,y,w,h){return paint(ctx,sheet,rects[n],x,y,w,h)}
 function tower(ctx,stone,x,y,w){return paint(ctx,towers,stone?[575,0,363,1532]:[71,0,365,1532],x,y,w,y)}
 function prop(ctx,kind,x,y){
  if(kind==='stall')return decor(ctx,6,x-25,y,66,55);
  if(kind!=='house')return false;
  const c=x/TS;
  let w=M.id==='c11ern'?128:104;
  for(const [other,k] of M.props||[])if(k==='house'&&other!==c)w=Math.min(w,Math.max(72,Math.abs(other-c)*TS-4));
  return decor(ctx,(Math.floor(c/3)+M.id.length)%4,x+8-w/2,y,w,Math.round(w*.94));
 }
 function fence(ctx,c,r){
  if(!sheet.naturalWidth)return false;
  let start=c;
  while(start>0&&M.grid[r][start-1]==='=')start--;
  if((c-start)%3===0){
   let count=1;
   while(count<3&&M.grid[r][c+count]==='=')count++;
   decor(ctx,4,c*TS,r*TS,count*TS,16);
  }
  return true;
 }
 const keys=['coin','hp1','hp2','mp1','mp2','breath','soot','shard'],cache=[],old=icon;
 icon=function(id){
  const i=keys.indexOf(iid(id));
  if(i<0||!sheet.naturalWidth)return old(id);
  if(!cache[i]){
   const canvas=mkC(32,32),ctx=canvas.getContext('2d');
   ctx.drawImage(sheet,313*(i%4)+4,i<4?630:930,305,i<4?295:322,0,0,32,32);
   cache[i]=canvas;
  }
  return cache[i];
 };
 return {decor,prop,tower,fence};
})();
