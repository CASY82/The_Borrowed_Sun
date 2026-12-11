/* 2탄 전용 주인공 새벽. 엔진 상태는 C.seon/P.cur='seon'을 재사용하지만 화면에는 별도 그림을 쓴다. */
window.GameArt=(()=>{const old=window.GameArt,im=new Image();
 const ready=new Promise(resolve=>{im.onload=resolve;im.onerror=()=>{old.errors.push('dawn-player-sprites-v2.png');resolve();};im.src='../assets/dawn-player-sprites-v2.png';});
 return {...old,ready:Promise.all([old.ready,ready]),has:id=>id==='seon'&&g2On()&&im.naturalWidth>0?true:old.has(id),
  draw(ctx,id,x,y,key='idle',time=0,face=1,height){if(id!=='seon'||!g2On()||!im.naturalWidth)return old.draw(ctx,id,x,y,key,time,face,height);
   const [pose,n]=old.pose(key,time),row={idle:0,walk:1,attack:2}[pose]||0,col=n%4;
   const sw=im.naturalWidth/4,sh=im.naturalHeight/3,h=height||38,w=h*sw/sh;
   ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(face,1);ctx.imageSmoothingEnabled=false;
   ctx.globalAlpha*=1-Math.min(100,S.g2?.fade||0)*.005;
   ctx.drawImage(im,col*sw,row*sh,sw,sh,-w/2,-h,w,h);ctx.restore();}
 };
})();
