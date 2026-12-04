/* Environmental object sprites. Terrain, ladders, and all water remain in their original render paths. */
const SceneryArt=(()=>{
 const files=[{name:'scenery-props-v1.png',cols:4,rows:4},{name:'scenery-interact-v1.png',cols:4,rows:2}];
 const dimensions={house:[56,48],tree:[40,58],rock:[28,20],banner:[26,50],stall:[48,38],ruin:[38,52],bone:[42,32],shelf:[34,80],ship:[80,65],door:[30,50],fire:[22,25],lamp:[20,34],crystal:[30,35],pillar:[30,52],cart:[34,24],burnt:[42,58]};
 const kinds={tree:0,burnt:1,rock:2,banner:3,house:4,stall:5,ruin:6,bone:7,shelf:8,ship:9,door:10,fire:11,lamp:12,crystal:13,pillar:14,cart:15};
 const ready=Promise.all(files.map(sheet=>new Promise(resolve=>{let attempts=0;
  function load(){const im=sheet.image=new Image();sheet.ok=false;
   im.onload=()=>{sheet.ok=im.naturalWidth>0&&im.naturalHeight>0;if(sheet.ok){lvKey=-1;resolve();}else fail();};
   im.onerror=fail;im.src='./assets/'+sheet.name+'?v=1'+(attempts?'&retry='+attempts:'');}
  function fail(){if(++attempts<3)setTimeout(load,attempts*700);else{GameArt.errors.push(sheet.name);resolve();}}
  load();
 })));
 function cell(ctx,sheetIndex,index,x,y,w,h){const sheet=files[sheetIndex],im=sheet.image;if(!sheet.ok||!im.naturalWidth||!im.naturalHeight)return false;
  const cw=im.naturalWidth/sheet.cols,ch=im.naturalHeight/sheet.rows;
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(im,(index%sheet.cols)*cw,Math.floor(index/sheet.cols)*ch,cw,ch,Math.round(x-w/2),Math.round(y-h),w,h);ctx.restore();return true;
 }
 function prop(ctx,kind,x,ground){if(!(kind in kinds))return false;const [baseW,baseH]=dimensions[kind],scale=kind==='house'&&M.id==='c11ern'?2:1;return cell(ctx,0,kinds[kind],x+8,ground,baseW*scale,baseH*scale);}
 function interact(ctx,kind,x,ground,w,h){const cellId={portal:0,locked:1,torch:2,torchOff:3,beacon:4,beaconOff:5,brazier:6,lighthouse:7}[kind];return cellId!=null&&cell(ctx,1,cellId,x,ground,w,h);}
 GameArt.ready=Promise.all([GameArt.ready,ready]);return {prop,interact,kinds,dimensions,files};
})();
