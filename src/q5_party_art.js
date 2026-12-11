/* 2탄 전용 동료와 파티 시스템 그림. 1탄의 미루와 이나는 그대로 유지한다. */
const G2Art=(()=>{const old=window.GameArt,images={},ids=['miru','tesa'],files={miru:'g2-miru-v1.png',tesa:'g2-tesa-v1.png'},icons=new Image();
 const ready=Promise.all(ids.map(id=>new Promise(resolve=>{const im=images[id]=new Image();im.onload=()=>{MATES[id].art='g2_'+id;resolve();};im.onerror=()=>{old.errors.push(files[id]);resolve();};im.src='../assets/'+files[id];})).concat([new Promise(resolve=>{icons.onload=resolve;icons.onerror=()=>{old.errors.push('g2-system-icons-v1.png');resolve();};icons.src='../assets/g2-system-icons-v1.png';})]));
 window.GameArt={...old,ready:Promise.all([old.ready,ready]),heights:{...old.heights,g2_miru:40,g2_tesa:38},
  has(id){if(id==='g2_miru'||id==='g2_tesa')return !!images[id.slice(3)]?.naturalWidth;return old.has(id);},
  draw(ctx,id,x,y,key='idle',time=0,face=1,height){if(id!=='g2_miru'&&id!=='g2_tesa')return old.draw(ctx,id,x,y,key,time,face,height);
   const im=images[id.slice(3)];if(!im?.naturalWidth)return;const h=height||this.heights[id],w=h*im.naturalWidth/im.naturalHeight,bob=key.startsWith('run')?Math.sin(time*12)*.7:Math.sin(time*3)*.25;
   ctx.save();ctx.translate(Math.round(x),Math.round(y+bob));ctx.scale(face,1);ctx.imageSmoothingEnabled=false;ctx.drawImage(im,-w/2,-h,w,h);ctx.restore();}
 };
 function icon(ctx,i,x,y,size,alpha=1){if(!icons.naturalWidth)return false;const cw=icons.naturalWidth/3,ch=icons.naturalHeight/3;ctx.save();ctx.globalAlpha*=alpha;ctx.imageSmoothingEnabled=false;ctx.drawImage(icons,i%3*cw,Math.floor(i/3)*ch,cw,ch,x,y,size,size);ctx.restore();return true;}
 function portrait(ctx,id,x,y,w=26,h=28){const im=images[id];if(!im?.naturalWidth)return false;ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(im,0,0,im.naturalWidth,im.naturalHeight*.48,x,y,w,h);ctx.restore();return true;}
 return {icon,portrait,files:[...Object.values(files),'g2-system-icons-v1.png']};
})();
