/* 전수 검수에서 도형으로 남은 공통 아이템 35종의 전용 이미지. */
const ItemAuditArt=(()=>{
 const ids=[
  'coin','kd_ring1','ep_ring','hr_ring','as_ring','as_ear','nx_ring','nx_box',
  'forge_hat','egg_ring1','egg_ring2','egg_ring3','qx_lamp','qx_perch','qx_song','qx_stair',
  'qx_kd','qx_hr','qx_as','qx_nx','qx_last','qx_rec1','qx_rec2','qx_rec3',
  'qx_rec4','qx_rec5','hunt_ticket','mp5','mp6','mp7','mp8','mp9',
  'mp10','clr_hook','clr_chain'];
 const entries=Object.fromEntries(ids.map((id,n)=>[id,n])),images=[],cache={};
 const ready=Promise.all([1,2,3].map(n=>new Promise(resolve=>{
  const file='item-audit-'+n+'.png',im=new Image();images.push(im);
  im.onload=resolve;im.onerror=()=>{GameArt.errors.push(file);resolve();};im.src='./assets/'+file;
 })));
 const previous=icon;
 icon=function(id){
  const key=iid(id),n=entries[key];if(n===undefined)return previous(id);
  const im=images[Math.floor(n/16)];
  if(!im.naturalWidth||!im.naturalHeight)return previous(id);
  if(cache[key])return cache[key];
  const w=im.naturalWidth/4,h=im.naturalHeight/4,c=mkC(48,48),x=c.getContext('2d');
  x.imageSmoothingEnabled=true;x.drawImage(im,(n%4)*w,(Math.floor(n/4)%4)*h,w,h,0,0,48,48);
  return cache[key]=c;
 };
 GameArt.ready=Promise.all([GameArt.ready,ready]);
 return {entries,images,ready};
})();
