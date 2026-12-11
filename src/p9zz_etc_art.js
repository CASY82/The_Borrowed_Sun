/* 1탄 기타 재료·기록물: 기존 ID/분류를 유지하고 아이콘만 이미지 시트로 표시한다. */
const ETC_IMAGE_MOTIFS=[
 'shard cluster pouch fish reed moss stone paper torn poster list wetpage drop glass spool knot',
 'feather broken gear spring pearl seed pile sun crane lamp script note note2 bell curtain steps',
 'burst wave wisp coin snow mushroom coral ash cloud stardust ice bone hand wick ember orb',
 'lens inkstick page bundle'
].join(' ').split(' ');
const EtcImageArt={images:[],cache:{}};
for(let n=1;n<=4;n++){
 const file='it-etc-'+n+'.png',image=new Image();
 const ready=new Promise(resolve=>{image.onload=resolve;image.onerror=()=>{GameArt.errors.push(file);resolve();};});
 image.src='./assets/'+file;EtcImageArt.images.push(image);
 GameArt.ready=Promise.all([GameArt.ready,ready]);
}
const _icon_etc_image=icon;
icon=function(id){
 const key=iid(id),item=ITEMS[key];
 if(!item||item.type!=='etc'||item.icon2)return _icon_etc_image(id);
 const motif=ETC_ART.motif(key),index=ETC_IMAGE_MOTIFS.indexOf(motif);
 if(index<0)return _icon_etc_image(id);
 const image=EtcImageArt.images[Math.floor(index/16)];
 if(!image.naturalWidth||!image.naturalHeight)return _icon_etc_image(id);
 if(EtcImageArt.cache[key])return EtcImageArt.cache[key];
 const width=image.naturalWidth/4,height=image.naturalHeight/4;
 const canvas=mkC(32,32),context=canvas.getContext('2d');
 context.drawImage(image,(index%4)*width,(Math.floor(index/4)%4)*height,width,height,0,0,32,32);
 return EtcImageArt.cache[key]=canvas;
};
