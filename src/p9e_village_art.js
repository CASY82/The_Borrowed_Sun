/* Village-only decoration art. Tile geometry and ladder drawing stay in renderLevel. */
const VillageArt=(()=>{
 const props=new Image(),climb=new Image();let propsReady=false,climbReady=false;
 props.onload=()=>{propsReady=true;lvKey=-1;};climb.onload=()=>{climbReady=true;};
 props.onerror=()=>{propsReady=false;lvKey=-1;};climb.onerror=()=>{climbReady=false;};
 props.src='./assets/village-props-v1.png';climb.src='./assets/climbing-v1.png';
 const rects=[[45, 82, 355, 370], [468, 63, 380, 391], [910, 68, 414, 383], [1399, 16, 307, 441], [141, 511, 163, 344], [486, 604, 321, 239], [912, 602, 377, 249], [1348, 540, 372, 307]];
 function isVillage(){return !!VILLAGE_SHOPS[M.id];}
 function decor(ctx,cell,x,y,w,h){if(!propsReady||!isVillage())return false;
  const [sx,sy,sw,sh]=rects[cell];h=h||w*sh/sw;ctx.save();ctx.imageSmoothingEnabled=false;
  ctx.drawImage(props,sx,sy,sw,sh,Math.round(x),Math.round(y-h),w,h);ctx.restore();return true;
 }
 function prop(ctx,kind,x,y){const spec={house:[Math.abs(Math.floor(x/16))%4,x-20,56],stall:[7,x,48],lamp:[4,x+1,18] }[kind];return !!spec&&decor(ctx,spec[0],spec[1],y,spec[2]);}
 const oldDraw=GameArt.draw;
 GameArt.draw=function(ctx,id,x,y,key='idle',time=0,face=1,height){
  if(!climbReady||!['seon','bran'].includes(id)||!/^climb[0-3]$/.test(key))return oldDraw(ctx,id,x,y,key,time,face,height);
  const i=Number(key.slice(-1)),row=id==='bran'?1:0,cw=climb.naturalWidth/4,ch=climb.naturalHeight/2,h=(height||GameArt.heights[id])+7,scale=h/425;
  ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(i>=2?-1:1,1);ctx.imageSmoothingEnabled=false;
  ctx.drawImage(climb,i*cw,row*ch,cw,ch,-cw*scale/2,-430*scale,cw*scale,ch*scale);ctx.restore();
 };
 return {decor,prop,isVillage};
})();
