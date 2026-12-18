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
 const market=new Image();
 GameArt.ready=Promise.all([GameArt.ready,load(market,'./assets/soltar-market.webp')]);
 const people=[...new Map(Object.keys(CIVILIANS).map(id=>[CIVILIANS[id].role,id])).values()];
 function queue(cam){
  g.save();g.globalAlpha=.87;
  for(let i=0;i<60;i++){
   const x=(30+i*.95)*TS-cam.x+4;
   if(x<-20||x>W+20)continue;
   const id=people[(i*7+Math.floor(i/5))%people.length];
   if(id&&GameArt.has(id))GameArt.draw(g,id,x,18*TS-cam.y,'idle',0,1,23+Math.floor(h2(i,6)*7));
  }
  g.restore();
  for(const c of [86,88.5,91])paint(g,market,[0,755,624,417],Math.round(c*TS-cam.x-19),18*TS-cam.y,38,24);
 }
 function marketProps(ctx){
  if(!market.naturalWidth)return;
  const fence=(c,r,n)=>{
   for(let j=0;j<n;j++)decorRail(c+j*4,r);
  };
  function decorRail(c,r){paint(ctx,market,[631,231,621,212],c*TS,r*TS,65,22)}
  switch(M.id){
   case 'p2c3city':case 'p2c7city':{
    const x=60*TS+8,y=30*TS;
    paint(ctx,market,[0,0,626,620],x-52,y,104,104);
    ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='bold 10px sans-serif';ctx.fillStyle='#ffd689';
    ctx.fillText('시세판',x-2,y-59,44);
    ctx.fillStyle='#fff1d4';ctx.font='9px sans-serif';
    ctx.fillText('등잔 하나',x-2,y-45,46);
    ctx.fillText(M.id==='p2c3city'?'몸빛 11일':'몸빛 16일',x-2,y-33,46);
    ctx.restore();
    fence(41,30,1);fence(72,22,2);fence(87,22,1);break;
   }
   case 'p2c3gate':case 'p2c7gate':fence(10,18,4);fence(98,18,2);break;
   case 'p2c4farm':
    fence(31,21,3);fence(78,21,5);fence(121,17,3);
    paint(ctx,market,[628,645,626,551],150*TS+8-38,21*TS,76,68);
    break;
  }
 }
 return {decor,prop,tower,fence,queue,marketProps};
})();
