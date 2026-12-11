/* 10가지 능력 × 3가지 성공 확률 주문서. 기본·특수 시트의 각 칸을 아이콘으로 사용한다. */
const ScrollArt={images:[],cache:{}};
for(const file of ['scroll-basic.png','scroll-special.png']){
  const image=new Image();
  const ready=new Promise(resolve=>{image.onload=resolve;image.onerror=()=>{
    if(typeof GameArt!=='undefined')GameArt.errors.push(file);resolve();
  };});
  image.src='./assets/'+file;
  ScrollArt.images.push(image);
  if(typeof GameArt!=='undefined')GameArt.ready=Promise.all([GameArt.ready,ready]);
}
const _icon_scroll_art=icon;
icon=function(id){
  const item=ITEMS[id];
  if(!item||!item.scroll)return _icon_scroll_art(id);
  const row=SC_STATS.findIndex(stat=>stat[0]===item.scroll.k);
  const col=SC_GRADE.findIndex(grade=>grade[0]===item.scroll.p);
  if(row<0||col<0)return _icon_scroll_art(id);
  const image=ScrollArt.images[Math.floor(row/5)];
  if(!image.naturalWidth||!image.naturalHeight)return _icon_scroll_art(id);
  if(ScrollArt.cache[id])return ScrollArt.cache[id];
  const canvas=mkC(32,32),context=canvas.getContext('2d');
  const width=image.naturalWidth/3,height=image.naturalHeight/5;
  context.drawImage(image,col*width,(row%5)*height,width,height,0,0,32,32);
  return ScrollArt.cache[id]=canvas;
};
