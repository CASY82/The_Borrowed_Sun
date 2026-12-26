// Story art is keyed by location, independent of the terrain and battle theme.
const StoryArt=(()=>{
 const maps=['g2c12home','g3c6r1','g3c6r3','g3c4sea','g2c5pillar','g2p_arena','g3c8bell','g1c6irene','kingin',
 'p3c2ship','p3c3cave','p2c5cell','p3c6camp','g1c4stair','g1c3store','g3c3stairs','g1c5stack','g2c3shore'];
 const files=['a','b','props','relics'],images=files.map(()=>new Image());
 GameArt.ready=Promise.all([GameArt.ready,...images.map((im,i)=>new Promise(resolve=>{
   im.onload=()=>{lvKey=-1;resolve()};
   im.onerror=()=>{GameArt.errors.push(im.src);resolve()};
   im.src='./assets/story-'+files[i]+'.webp';
 }))]);
 function background(cam){
  const n=maps.indexOf(M.id);
  if(n<0)return false;
  const im=images[Math.floor(n/9)];
  if(!im.naturalWidth)return false;
  const px=Math.max(0,Math.min(1,cam.x/Math.max(1,M.cols*TS-W)));
  const py=Math.max(0,Math.min(1,cam.y/Math.max(1,M.rows*TS-H)));
  const x=Math.round(n%3*im.naturalWidth/3),y=Math.round((Math.floor(n/3)%3)*im.naturalHeight/3);
  g.drawImage(im,x+6+Math.round(32*px),y+5+Math.round(14*py),512,288,0,0,W,H);
  return true;
 }
 const crops=[
 [24,12,267,295],[362,0,219,306],[641,0,290,304],[960,76,275,228],
 [0,380,309,202],[314,378,313,190],[700,307,170,318],[1010,307,170,318],
 [0,663,320,238],[429,626,75,311],[643,632,277,306],[976,632,246,304],
 [60,938,190,316],[357,940,221,314],[631,1018,304,200],[938,940,316,314],
 [13,83,1510,410],[85,548,340,425],[520,590,505,345],[1160,595,265,354]];
 const [lectern,lens,bed,table,cot,ice,dark,light,book,chain,stone,altar,tower,amber,seeds,gear,boat,marker,city,bud]=crops.map((rect,i)=>
  (x,y,w,h,alpha=1)=>{
   const im=images[i<16?2:3];
   if(!im.naturalWidth||x+w/2<0||x-w/2>W||y<0||y-h>H)return;
   g.save();g.globalAlpha*=alpha;g.imageSmoothingEnabled=true;
   g.drawImage(im,...rect,Math.round(x-w/2),Math.round(y-h),Math.round(w),Math.round(h));g.restore();
  });
 const people=[...new Map(Object.keys(CIVILIANS).map(id=>[CIVILIANS[id].role,id])).values()];
 function person(i,x,y,h,opacity=.85){
  const id=people[(i*7+Math.floor(i/5))%people.length];
  if(x<-22||x>W+22||!id||!GameArt.has(id))return;
  g.save();g.globalAlpha*=opacity;GameArt.draw(g,id,x,y,'idle',0,i%3?1:-1,h);g.restore();
 }
 function fire(x,y){SceneryArt.prop(g,'fire',x-8,y)}
 return {background,maps,lectern,lens,bed,table,cot,ice,dark,light,book,chain,stone,altar,tower,amber,seeds,gear,boat,marker,city,bud,person,fire};
})();
