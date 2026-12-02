/* Generated art for dynamically created merchants and field recorders. */
(()=>{
 const old=GameArt,im=new Image(),entries={},rects=[[73, 12, 220, 342], [419, 5, 249, 349], [803, 10, 194, 344], [1132, 10, 239, 344], [96, 367, 185, 349], [436, 371, 210, 345], [796, 373, 194, 343], [1127, 366, 255, 350], [64, 730, 239, 350], [419, 727, 234, 353], [803, 732, 193, 348], [1141, 727, 234, 353]];
 const shops=['shop_burrow','shop_c10irene','shop_c11ern','shop_p2c5hall','shop_p2c7city','shop_p3c1kanon','shop_p3c4stair','shop_p3c6camp','shop_p3c8bay'];
 shops.forEach((id,i)=>entries[id]=[3,2,8,0,1,0,8,9,2][i]);
 for(let i=1;i<=25;i++)entries['fs'+String(i).padStart(2,'0')]=[4,5,6,7,10,11][(i-1)%6];
 let ready=false;const loaded=new Promise(resolve=>{im.onload=()=>{ready=true;resolve();};im.onerror=()=>{old.errors.push('service-npcs-v1.png');resolve();};});im.src='./assets/service-npcs-v1.png';
 for(const id in entries)old.heights[id]=38;
 old.has=(previous=>id=>entries[id]!=null?ready:previous(id))(old.has);
 old.draw=(previous=>function(ctx,id,x,y,key='idle',time=0,face=1,height){if(entries[id]==null||!ready)return previous(ctx,id,x,y,key,time,face,height);const r=rects[entries[id]],h=height||38,w=r[2]/r[3]*h;ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(face,1);ctx.imageSmoothingEnabled=false;ctx.drawImage(im,...r,-w/2,-h,w,h);ctx.restore();})(old.draw);
 old.ready=Promise.all([old.ready,loaded]);old.serviceNPCs=entries;
})();
