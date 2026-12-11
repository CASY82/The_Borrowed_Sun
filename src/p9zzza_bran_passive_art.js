/* 추가된 브란 일반 패시브 5종의 전용 이미지. */
(()=>{
 const ids=['bd_auto','bd_grace','bd_thick','bd_rope','bd_brink'],cache={};
 const file='bran-passives-v1.png',image=new Image();
 const ready=new Promise(resolve=>{image.onload=resolve;image.onerror=()=>{GameArt.errors.push(file);resolve();};});
 image.src='./assets/'+file;
 const previous=skIcon;
 skIcon=function(skill){
  const n=skill?ids.indexOf(skill.id):-1;
  if(n<0||!image.naturalWidth||!image.naturalHeight)return previous(skill);
  if(cache[skill.id])return cache[skill.id];
  const c=mkC(64,64),x=c.getContext('2d'),w=image.naturalWidth/5;
  x.imageSmoothingEnabled=true;
  x.drawImage(image,n*w,0,w,image.naturalHeight,0,0,64,64);
  return cache[skill.id]=c;
 };
 GameArt.ready=Promise.all([GameArt.ready,ready]);
 GameArt.branPassiveIcons=ids;
})();
